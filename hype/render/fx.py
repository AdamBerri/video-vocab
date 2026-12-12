import numpy as np
from scipy import signal
from scipy.io.wavfile import write
from film import lengths, titles
from pathlib import Path
import subprocess as sp, shutil

SR = 48000
rng = np.random.default_rng(1229)
media = Path("media")
media.mkdir(exist_ok=True)


def place(s, time, gain, p=0):
    pos = round(time * SR)
    end = min(len(audio), pos + len(s))
    start = max(pos, 0)
    if start >= end:
        return
    if type(p) in (int, float):
        p = np.full(len(s), p)
    audio[start:end] += (
        gain * s[:, None] * np.column_stack([np.sqrt(1 - p), np.sqrt(1 + p)])
    )[start - pos : end - pos]


def t(d):
    return np.arange(round(SR * d)) / SR


def filtered(a, hz, btype="low", order=2):
    return signal.sosfilt(signal.butter(order, hz, btype, fs=SR, output="sos"), a)


def noise(x):
    return rng.normal(0, 1, len(x))


def slam(at, g=1, p=0, f=50):
    x = t(0.85)
    phase = (
        2 * np.pi * (x * f + 2.6 * (1 - np.exp(-82 * x)) + 0.8 * (1 - np.exp(-12 * x)))
    )
    tail = np.exp(-x * 6) * (1 - np.exp(-390 * x))
    s = (
        np.sin(phase)
        + 0.34 * np.sin(2 * phase) * np.exp(-11 * x)
        + 0.16 * np.sin(4 * phase) * np.exp(-25 * x)
    )
    s = (
        1.25 * np.tanh(1.28 * s) * tail
        + filtered(noise(x), 680) * np.exp(-22 * x) * 0.9
    )
    s += 0.24 * filtered(noise(x), 3100) * np.exp(-96 * x)
    place(s, at, g, p)


def tick(at, g=0.25, p=0, f=1100):
    x = t(0.19)
    wave = filtered(noise(x), [810, 7600], "band") * np.exp(-138 * x)
    for r, level in [(1, 0.9), (2.13, 0.35), (4.2, 0.14)]:
        wave += np.sin(x * 6.28318 * f * r) * level * np.exp(-(68 + 6 * r) * x)
    place(wave, at, g, p)


def hiss(at, d, g, pan=0, reverse=False):
    x = t(d)
    u = x / d
    sweep = 0.22 + 0.78 * u
    n = noise(x)
    hi = filtered(n, [740, 13000], "band") * 0.17 * sweep**3
    mid = filtered(n, [160, 1660], "band") * 0.58 * sweep
    lo = filtered(n, 340) * 1.2
    s = (hi + mid + lo) * np.sin(u * np.pi) ** 2.6
    if reverse:
        s = s[::-1]
    place(s, at, g, (u * 2 - 1) * pan)


def glide(at, d, g, low, high, pan=0):
    x = t(d)
    u = x / d
    f = low * (high / low) ** u
    osc = np.cumsum(f / SR) * 2 * np.pi
    wave = (
        np.sin(osc) + 0.34 * np.sin(osc * 2.001) + 0.085 * np.sin(osc * 4.02)
    ) * np.sin(u * np.pi) ** 2
    place(wave, at, g, (u * 2 - 1) * pan)


def clicks(start, d, count, fwd=True, g=0.14):
    for j in range(count):
        q = j / count
        v = q**1.8 if fwd else 1 - (1 - q) ** 1.8
        tick(
            start + d * v,
            g * (0.37 + 0.62 * np.sin(np.pi * q)),
            0.3 * (q - 0.5),
            840 + 210 * q,
        )


def snd(i):
    global audio
    d = lengths[i] / 60
    audio = np.zeros((round(d * SR), 2))
    if i == 0:
        clicks(0.02, 0.45, 7, False, 0.23)
        hiss(0.24, 0.62, 0.8, 0.7, True)
        glide(0.32, 0.37, 0.34, 360, 39)
        slam(38 / 60, 0.96)
        tick(0.64, 0.25, 0, 1540)
        clicks(1.32, 0.84, 7, True, 0.085)
        hiss(2.36, 0.57, 0.5, -0.4)
        glide(2.38, 0.55, 0.14, 68, 322)
    if i == 1:
        for j, k in enumerate([0.085, 0.72, 1.21]):
            hiss(k - 0.145, 0.26, 0.7, (-1) ** j * 0.7)
            slam(k, [0.65, 0.43, 0.92][j], 0, [82, 111, 53][j])
            tick(k, 0.38, 0.16 * j - 0.2, 675 + 315 * j)
    if i == 2:
        for a in [0.88, 2.29]:
            hiss(a - 0.38, 0.75, 0.78, 0.93)
            glide(a - 0.37, 0.7, 0.18, 258, 52, 0.76)
            clicks(a - 0.15, 0.26, 7, True, 0.07)
    if i == 3:
        x = t(1.018)
        s = filtered(noise(x), 3500) * 0.033
        place(s, 0, 1.0)
        clicks(0.08, 0.52, 4, True, 0.13)
        glide(0.50, 0.51, 0.18, 170, 470, -0.6)
        tick(61 / 60, 0.57, 0.1, 852)
        slam(61 / 60, 0.79)
        hiss(1.18, 0.84, 0.4, 0.55)
        tick(1.78, 0.18, 0, 922)
    if i == 4:
        tick(0.02, 0.32, -0.34)
        hiss(0.62, 0.81, 1.2, 0.97, True)
        glide(0.78, 0.56, 0.16, 360, 47, 0.74)
        slam(1.23, 0.87, 0, 65)
    if i == 5:
        glide(0.04, 0.89, 0.18, 640, 54)
        hiss(0.54, 0.52, 0.48, 0, True)
        slam(56 / 60, 1.04)
        tick(56 / 60, 0.46, 0, 466)
        slam(73 / 60, 0.22, 0, 98)
        tick(1.57, 0.07)
    if i == 6:
        tick(0.46, 0.49, 0, 530)
        hiss(0.49, 1.05, 0.45, -0.72)
        glide(0.45, 0.79, 0.1, 74, 430)
        for j in range(5):
            tick(0.71 + 0.103 * j, 0.16, (j - 2) * 0.28, 690 + 270 * j)
        hiss(1.96, 0.63, 0.79, 0.6, True)
        clicks(2.13, 0.36, 9, False, 0.24)
        slam(151 / 60, 0.87)
        tick(151 / 60, 0.49)
    if i == 7:
        for j in range(5):
            tick(0.107 + 0.052 * j, 0.24, (j - 2) * 0.22, 773 + 126 * j)
        hiss(0.41, 0.61, 0.44, 0.64)
        slam(0.83, 0.6, 0, 74)
        tick(0.84, 0.15, 0, 1810)
    if i == 8:
        for j in range(4):
            at = 0.5 * j
            slam(at, [0.67, 0.42, 0.52, 0.88][j], 0, [86, 149, 99, 49][j])
            tick(at, 0.39, [-0.18, 0.34, -0.21, 0.11][j], 552 + j * 305)
            if j < 3:
                hiss(at + 0.295, 0.26, 0.31, (-1) ** j * 0.47)
    if i == 9:
        for j in range(3):
            at = j * 0.89
            hiss(at, 0.91, 0.42, 0.79, j % 2 == 0)
            glide(at, 0.92, 0.09, 170 - 31 * j, 43, 0.37)
    if i == 10:
        x = t(1.90)
        u = x / 1.90
        freq = 124 * 17**u
        phase = np.cumsum(freq / SR) * 2 * np.pi
        src = noise(x)
        out = 0.0
        for j in range(10):
            f = 150 * 1.47**j
            out += (
                filtered(src, [f * 0.68, f * 1.49], "band")
                * np.exp(-(((u - j / 10) / 0.145) ** 2))
                / np.sqrt(f / 480)
            )
        place(
            ((np.sin(phase) + 0.31 * np.sin(phase * 1.019)) * 0.097 + out * 0.61)
            * u**1.37,
            0,
            0.92,
        )
        hiss(0.92, 1.0, 0.55, 0.8)
        slam(119 / 60, 0.94)
        tick(119 / 60, 0.32, 0, 535)
    if i == 11:
        hiss(0.23, 2.52, 0.52, 0.88)
        glide(0.37, 2.22, 0.085, 115, 597, 0.62)
        tick(1.39, 0.15, 0.17, 2510)
        tick(1.69, 0.075, 0.28, 2960)
    dry = audio.copy()
    for dt, vol in [(0.038, 0.11), (0.066, 0.067), (0.103, 0.04), (0.152, 0.03)]:
        a = int(dt * SR)
        audio[a:] += dry[:-a, ::-1] * vol
    for j in [0, 1]:
        audio[:, j] = filtered(audio[:, j], 33, "high")
    audio[:160] *= np.linspace(0, 1, 160)[:, None]
    audio[-1800:] *= np.linspace(1, 0, 1800)[:, None]
    audio = np.tanh(audio * 0.164 / (np.sqrt(np.mean(audio**2)) + 0.0002)) * 0.79
    write("video/fx%d.wav" % i, SR, (audio * 32767).astype(np.int16))
    print(
        i,
        round(20 * np.log10(np.mean(audio**2) ** 0.5), 2),
        round(20 * np.log10(np.max(abs(audio))), 2),
    )
    path = titles[i]
    sp.run(
        [
            "ffmpeg",
            "-v",
            "error",
            "-y",
            "-i",
            f"video/{path}.mp4",
            "-i",
            f"video/fx{i}.wav",
            "-c:v",
            "copy",
            "-c:a",
            "aac",
            "-b:a",
            "192k",
            "-movflags",
            "faststart",
            str(media / (path + ".mp4")),
        ],
        check=True,
    )
    shutil.copy(f"video/{path}.webp", media)


if __name__ == "__main__":
    for i in range(12):
        snd(i)
