from art import text, decal, numbers, Image
import moderngl as gl, numpy as np, math, sys, os, time, subprocess, pathlib
from functools import lru_cache
from math import sin, cos, exp, pi


def clamp(x):
    return min(1, max(0, x))


def phase(t, a, b):
    x = clamp((t - a) / (b - a))
    return x * x * (3 - 2 * x)


def expo(t, a, b):
    x = clamp((t - a) / (b - a))
    return 1 - (1 - x) ** 4


def edge(t, a, b):
    x = clamp((t - a) / (b - a))
    return (2 * x) ** 4 * 0.5 if x < 0.5 else 1 - (2 - 2 * x) ** 4 * 0.5


def smooth(t, a, b):
    x = clamp((t - a) / (b - a))
    return (1 - cos(pi * x)) * 0.5


def rgb(color):
    return tuple(v / 255 for v in bytes.fromhex(color))


def mix(x, y, a):
    if type(x) == tuple:
        return tuple(mix(i, j, a) for i, j in zip(x, y))
    return x + (y - x) * a


WHITE = (1.06, 1.05, 1.015)
PAPER = (1.08, 1.09, 1.13)
DARK = rgb("0a0a0c")
RED = (1.18, 0.271, 0.062)
BLUE = rgb("2549ff")
ICE = rgb("cbc9ff")
import json

titles = [
    r["id"]
    for r in json.loads(
        (
            pathlib.Path(__file__).resolve().parents[2]
            / "skills"
            / "hype-cuts"
            / "effects.json"
        ).read_text()
    )
]
lengths = [180, 150, 180, 180, 180, 150, 210, 150, 150, 180, 180, 180]
poster = [76, 83, 26, 45, 107, 79, 102, 75, 100, 72, 85, 81]


def shot(i, f):
    t = f / 60
    z = clamp(f / lengths[i])
    a = sin(z * pi)
    s = dict(
        t=t,
        kind=i,
        attitude=(0.27, 0.28, 0.18),
        size=4.6,
        focus=(0.0, 0.0, 0.0),
        spread=0.0,
        phase=1.9 * t,
        lighting=0.0,
        move=(0.0, 0.0),
        paper=RED,
        ink=WHITE,
        typebox=(0.0, 0.0, 1.58, 0.458),
        typealpha=0.0,
        word="PULSE",
    )
    if i == 0:
        k = phase(f, 30, 38) - phase(f, 153, 169)
        fade = phase(f, 27, 40) - phase(f, 149, 166)
        attitude = mix(
            (0.39, -0.49, -0.19),
            (0.22 + 0.11 * sin(z * 6.28), 0.93 - 0.86 * z, 0.42 - 0.52 * z),
            fade,
        )
        span = (
            1.56
            - 0.32 * a
            + 3.13 * k
            - 0.16 * exp(-abs(f - 39) / 7) * sin((f - 37) * 0.33)
        )
        s.update(
            phase=2 * pi * (z + 0.32 * (sin(z * pi) ** 2)),
            focus=mix((-0.44, -0.13, 0.42), (0.0, 0.0, 0.0), fade),
            size=span,
            attitude=attitude,
            typebox=(0.0, 0.0, 1.58 + 0.09 * (1 - k), 0.445 + 0.05 * z),
            typealpha=fade,
        )
    elif i == 1:
        steps = [
            (0, 38, "BREAK", BLUE, WHITE),
            (38, 67, "THE", WHITE, DARK),
            (67, 150, "SILENCE", DARK, WHITE),
        ]
        for x, y, word, bg, col in steps:
            if f < y:
                break
        v = f - x
        entry = expo(v, 0, 14)
        leave = phase(f, y - 9, y)
        width = [1.48, 0.99, 1.63][[0, 38, 67].index(x)]
        h = 0.43 if word != "THE" else 0.58
        if word == "BREAK":
            w = width * (0.95 + 0.10 * v / 38)
            dx = (entry - 1) * 1.6
            dy = leave * 0.93
        elif word == "THE":
            w = width * (1.28 - 0.28 * entry + 0.05 * v / 30)
            dx = -1.65 * leave
            dy = (entry - 1) * 0.91
        else:
            w = width * (0.98 + 0.05 * v / 83)
            dx = (1 - entry) * 1.85
            dy = 0.0
            h *= 1.0 + 0.12 * exp(-v * 0.07) * sin(0.40 * v)
        s.update(word=word, typealpha=1.0, typebox=(dx, dy, w, h), paper=bg, ink=col)
    elif i == 2:
        p = 0.095 * z + phase(f, 44, 64) * 0.43 + phase(f, 127, 148) * 0.475
        s.update(
            phase=p,
            size=3.32 - 0.38 * sin(z * pi) ** 2,
            attitude=(
                0.54 + 0.35 * sin(2 * pi * z),
                p * 4 * pi + 0.27,
                2 * pi * p + 0.18,
            ),
            paper=(0.04, 0.025, 0.105),
        )
    elif i == 3:
        if f < 61:
            s.update(
                kind=3, size=0.22 + 0.113 * expo(f, 0, 58), paper=ICE, phase=z * 7.0
            )
        else:
            p = phase(f, 74, 116)
            s.update(
                kind=0,
                size=mix(1.93, 4.84, p),
                phase=7.0 * z,
                focus=mix((-0.44, -0.13, 0.5), (0.0, 0.0, 0.0), p),
                attitude=mix((0.0, 0.0, 0.0), (-0.28, 0.40, 0.33), p),
                paper=ICE,
            )
    elif i == 4:
        p = phase(f, 52, 74)
        if f < 63:
            s.update(
                kind=4,
                paper=BLUE,
                word="READY",
                typealpha=1.0,
                typebox=(-2.14 * p + 0.024, 0.0, 1.41 + 0.12 * z, 0.43),
            )
        else:
            s.update(
                kind=0,
                paper=RED,
                typealpha=0.0,
                move=(2.0 * (1.0 - p), 0.0),
                size=5.04 - 0.43 * z,
                attitude=(-0.43 + 0.48 * z, 0.92 - 0.86 * z, -0.65 + 0.48 * z),
            )
    elif i == 5:
        delta = max(0, f - 56)
        x = clamp(f / 56)
        y = 0.218 * (1 - x**6) - 0.124 * math.sin(delta * 0.184) * math.exp(
            -delta * 0.085
        )
        theta = 1.16 * (1 - x) + 0.24 * sin(delta * 0.2) * exp(-0.05 * delta)
        s.update(
            move=(0.0, y),
            size=2.93
            + 3.4 * (1.0 - x)
            + 0.24 * exp(-delta * 0.125) * sin(delta * 0.36),
            attitude=(theta, 0.21 + 0.65 * theta, -theta),
            paper=DARK if int(f) == 56 else PAPER,
            lighting=2.0 if int(f) == 56 else phase(f, 56, 86) * 0.999,
        )
    elif i == 6:
        u = phase(f, 27, 80) - phase(f, 129, 151)
        s.update(
            spread=u * 1.19,
            size=4.56 + u * 1.64,
            move=(0.08 * u, 0.038 * u),
            attitude=(0.26 + 0.23 * u, 0.35 + u * 0.61, -0.31 + 0.45 * z),
            paper=(0.67, 0.59, 1.12),
            phase=0.6 * t,
        )
    elif i == 7:
        s.update(
            paper=(0.026, 0.031, 0.041),
            typebox=(0.193, 0.0, 1.066, 0.307),
            typealpha=0.0,
            ink=WHITE,
        )
    elif i == 8:
        shots = [
            ((-0.44, -0.13, 0.46), (0.35, -0.69, -0.38), 1.5),
            ((-0.31, 0.816, 0.3), (-0.15, 0.44, 0.065), 1.16),
            ((0.52, -1.05, 0.44), (0.75, 0.21, 0.16), 1.5),
            ((0.0, 0.0, 0.0), (0.24, -0.39, -0.22), 4.54),
        ]
        j = min(3, int(f // 30))
        focus, attitude, span = shots[j]
        h = (f - 30 * j) / (60 if j == 3 else 30)
        s.update(
            focus=focus,
            attitude=(attitude[0] + 0.07 * h, attitude[1] + 0.12 * h, attitude[2]),
            size=span * (1.02 - 0.09 * h),
            paper=[PAPER, RED, DARK, RED][j],
        )
    elif i == 9:
        s.update(
            paper=DARK,
            typebox=(0.0, 0.0, 1.55, 0.505),
            word="LOUD",
            attitude=(0.65 * z, 0.59 * sin(2 * pi * z), z * 2 * pi),
            size=1.18,
            focus=(0.0, 0.92, 0.0),
        )
    elif i == 10:
        if f < 119:
            s.update(spread=(f / 119) ** 2, phase=(z**3) * 22 + 0.07 * z)
        else:
            q = expo(f, 119, 133)
            s.update(
                kind=1,
                word="NOW",
                typealpha=1.0,
                typebox=(0.0, 0.0, 1.21 + 1.3 * (1 - q), 0.42 + 0.67 * (1 - q)),
                paper=PAPER,
                ink=DARK,
            )
    elif i == 11:
        s.update(
            size=4.45 - 0.28 * a,
            attitude=(0.18, 0.38 - 0.6 * z, -0.175),
            paper=(0.018, 0.021, 0.03),
            lighting=-2.45 + 4.9 * phase(f, 18, 153),
            phase=0.44 * t,
        )
    return s


@lru_cache(maxsize=12)
def makeTex(s):
    img = (
        decal()
        if s == "label"
        else numbers()
        if s == "screen"
        else text(s, 690, -0.057)
    )
    tex = ctx.texture(img.size, 1, img.tobytes())
    tex.repeat_x = False
    tex.repeat_y = False
    tex.build_mipmaps()
    return tex


def init(w, h):
    global ctx, prog, fb, vao, W, H
    W = w
    H = h
    ctx = gl.create_standalone_context(backend="egl", require=430)
    prog = ctx.program(
        vertex_shader="#version 430\nvoid main(){gl_Position=vec4(vec2((gl_VertexID<<1)&2,gl_VertexID&2)*2.-1.,0.,1.);}",
        fragment_shader=open("studio.frag").read(),
    )
    fb = ctx.simple_framebuffer((w, h), components=4)
    fb.use()
    vao = ctx.vertex_array(prog, [])
    for j, (name, img) in enumerate(
        [("label", "label"), ("display", "screen"), ("word", "PULSE")]
    ):
        makeTex(img).use(j)
        prog[name].value = j
    prog["res"].value = (w, h)


def draw(i, f):
    args = shot(i, f)
    makeTex(args.pop("word")).use(2)
    for k, v in args.items():
        prog[k].value = v
    vao.render(mode=gl.TRIANGLES, vertices=3)
    return fb.read(components=3, alignment=1)


def img(i, f):
    return Image.frombytes("RGB", (W, H), draw(i, f))


def gallery():
    init(768, 432)
    root = Image.new("RGB", (1536, 6 * 432))
    for i in range(12):
        a = img(i, poster[i])
        root.paste(a, (768 * (i % 2), 432 * (i // 2)))
    root.save("review.jpg", quality=92)


def sequence():
    init(448, 252)
    for j in range(3):
        root = Image.new("RGB", (448 * 5, 252 * 4))
        for k in range(4):
            i = j * 4 + k
            for n, t in enumerate([0.08, 0.25, 0.41, 0.62, 0.84]):
                root.paste(img(i, int(t * lengths[i])), (448 * n, 252 * k))
        root.save("seq" + str(j) + ".jpg", quality=90)


if __name__ == "__main__":
    globals()[sys.argv[1]]()
