from PIL import Image, ImageDraw, ImageFont
from functools import lru_cache
import math


@lru_cache
def face(size=100, mono=False):
    return ImageFont.truetype("mono.ttf" if mono else "display.ttf", size)


def text(s, sz=220, spacing=-0.055, mono=False):
    f = face(sz, mono)
    dx = 0
    layer = Image.new("L", (int((len(s) + 1) * sz * 1.4), sz * 2))
    pen = ImageDraw.Draw(layer)
    for ch in s:
        pen.text((dx + sz // 4, sz // 4), ch, 255, font=f)
        dx += f.getlength(ch) + spacing * sz
    return layer.crop(layer.getbbox())


def decal():
    w, h = 1584, 1896
    pic = Image.new("L", (w, h))
    d = ImageDraw.Draw(pic)

    def label(s, x, y, height, m=True, tracking=0):
        img = text(s, 140, tracking, m)
        img = img.resize(
            (int(img.width * height / img.height), height), Image.Resampling.LANCZOS
        )
        pic.paste(img, (round(x - img.width / 2), round(y - img.height / 2)))

    label("PULSE", 319, 150, 104, False, -0.06)
    label("SOUND SYSTEMS", 686, 157, 22, True, 0.09)
    label("P–01", 1275, 143, 44, False, -0.015)
    label("STEREO", 1276, 201, 18, True, 0.12)
    d.line((95, 247, 1490, 247), 192, 4)
    label("OUTPUT", 1306, 649, 20, True, 0.18)
    label("VOL.", 196, 639, 18, True, 0.02)
    label("TEMPO", 800, 639, 18, True, 0.12)
    for i in range(61):
        ang = (123 + i * 4.9) * math.pi / 180
        r1 = 424
        r2 = 450 if i % 5 == 0 else 438
        d.line(
            (
                528 + math.cos(ang) * r1,
                1026 + math.sin(ang) * r1,
                528 + math.cos(ang) * r2,
                1026 + math.sin(ang) * r2,
            ),
            255,
            7 if i % 5 == 0 else 3,
        )
    label("JOG", 530, 1410, 20, True, 0.18)
    for x, s in [(1073, "LOOP"), (1356, "SYNC")]:
        label(s, x, 1019, 19, True, 0.08)
    for x, s in [(1073, "FX"), (1356, "CUE")]:
        label(s, x, 1343, 19, True, 0.11)
    for i in range(4):
        label(["01", "02", "03", "04"][i], 252 + i * 360, 1822, 20, True, 0.13)
    return pic


def numbers():
    s = Image.new("L", (1024, 380))
    im = text("128", 170, -0.062, False)
    s.paste(im, (18, 61))
    im = text("BPM", 45, 0.02, True)
    s.paste(im, (25, 245))
    im = text("A     01", 44, 0.06, True)
    s.paste(im, (350, 43))
    im = text("LIVE", 44, 0.04, True)
    s.paste(im, (855, 43))
    return s
