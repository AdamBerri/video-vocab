from film import (
    gl,
    init,
    shot,
    makeTex,
    titles,
    lengths,
    poster,
    exp,
    Image,
    pathlib,
    time,
    subprocess,
    sys,
)
import film

vert = "#version 430\nvoid main(){gl_Position=vec4(vec2((gl_VertexID<<1)&2,gl_VertexID&2)*2.-1.,0.,1.);}"


def load(w, h):
    global post, plate, vao2, frame, fb
    init(w, h)
    ctx = film.ctx
    frame = ctx.texture((w, h), 4)
    frame.repeat_x = False
    frame.repeat_y = False
    frame.use(3)
    fb = ctx.framebuffer([frame])
    plate = film.fb
    post = ctx.program(vertex_shader=vert, fragment_shader=open("blur.frag").read())
    post["frame"].value = 3
    post["res"].value = (w, h)
    vao2 = ctx.vertex_array(post, [])


def frameAt(i, f):
    fb.use()
    args = shot(i, f)
    makeTex(args.pop("word")).use(2)
    for k, v in args.items():
        film.prog[k].value = v
    film.vao.render(mode=gl.TRIANGLES, vertices=3)
    plate.use()
    gauss = lambda j, d: exp(-(((f - j) / d) ** 2))
    pulse, spin, x, y = 0.0, 0.0, 0.0, 0.0
    if i == 0:
        pulse = 0.31 * gauss(34, 2.7) + 0.17 * gauss(160, 4.6)
    if i == 1:
        x = 0.12 * gauss(3, 3) + 0.19 * gauss(63, 3) + 0.15 * gauss(70, 3)
        y = 0.12 * gauss(33, 2) + 0.12 * gauss(40, 3)
    if i == 2:
        spin = 0.17 * (gauss(54, 6.0) + gauss(138, 6.0))
    if i == 4:
        x = 0.27 * gauss(63, 5.0)
    if i == 5 and f < 56:
        y = 0.064 * gauss(53, 5.0)
    if i == 6:
        x = 0.038 * gauss(141, 6)
    if i == 10 and f < 119:
        pulse = 0.21 * (f / 119) ** 2
    post["blade"].value = (x, y)
    post["pulse"].value = pulse
    post["spin"].value = spin
    vao2.render(mode=gl.TRIANGLES, vertices=3)
    return plate.read(components=3, alignment=1)


def review():
    w, h = 512, 288
    load(w, h)
    root = Image.new("RGB", (3 * w, 4 * h))
    for j, (i, f) in enumerate(
        [
            (0, 34),
            (0, 71),
            (2, 69),
            (3, 60),
            (3, 61),
            (4, 66),
            (5, 10),
            (5, 56),
            (5, 64),
            (6, 111),
            (7, 42),
            (11, 49),
        ]
    ):
        root.paste(
            Image.frombytes("RGB", (w, h), frameAt(i, f)), (w * (j % 3), h * (j // 3))
        )
    root.save("changes.jpg", quality=91)


if __name__ == "__main__" and sys.argv[1] == "review":
    review()


def render(which):
    w, h = 2560, 1440
    load(w, h)
    pathlib.Path("video").mkdir(exist_ok=True)
    for i in which:
        now = time.time()
        p = subprocess.Popen(
            [
                "ffmpeg",
                "-loglevel",
                "error",
                "-y",
                "-f",
                "rawvideo",
                "-pix_fmt",
                "rgb24",
                "-r",
                "60",
                "-s",
                f"{w}x{h}",
                "-i",
                "pipe:0",
                "-vf",
                "scale=1920:1080:flags=lanczos:out_color_matrix=bt709,format=yuv420p",
                "-c:v",
                "libx264",
                "-crf",
                "17",
                "-preset",
                "veryfast",
                "-threads",
                "5",
                "-colorspace",
                "bt709",
                "-color_primaries",
                "bt709",
                "-color_trc",
                "bt709",
                "-g",
                "30",
                "-movflags",
                "+faststart",
                "video/" + titles[i] + ".mp4",
            ],
            stdin=subprocess.PIPE,
        )
        for f in range(lengths[i]):
            data = frameAt(i, f)
            p.stdin.write(data)
            if f == poster[i]:
                Image.frombytes("RGB", (w, h), data).resize(
                    (1440, 810), Image.Resampling.LANCZOS
                ).save("video/" + titles[i] + ".webp", quality=92)
        p.stdin.close()
        assert p.wait() == 0
        print(i, titles[i], round(time.time() - now, 2), flush=True)


if __name__ == "__main__" and sys.argv[1] == "encode":
    render([int(v) for v in sys.argv[2:]] or range(12))
