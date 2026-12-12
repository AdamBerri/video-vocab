# Rebuild the clips

Use a Linux host with an EGL context supporting OpenGL 4.3, Python 3, FFmpeg with libx264, Node and npm. Run these commands from this directory. The web build uses the checked-in video assets directly.

~~~sh
python3 -m venv .venv
.venv/bin/pip install moderngl==5.13.0 Pillow numpy scipy fonttools brotli
npm install --no-save --ignore-scripts @fontsource-variable/dm-sans@5.3.1 @fontsource/ibm-plex-mono@5.3.2
.venv/bin/python fonts.py
.venv/bin/python output.py review
.venv/bin/python output.py encode
.venv/bin/python fx.py
~~~

Inspect `changes.jpg` for timing before encoding. Check the exports in `media/` before replacing the files in `../media/`. The encoder renders at 2560×1440, downsamples to 1920×1080, and writes H.264 at 60 fps. The last script adds the synchronized stereo sound effects. No third-party video or music downloads are needed.

The order of the shots in `film.py` matches the order of `skills/hype-cuts/effects.json`. Preserve that order if you change the index. The typography uses DM Sans and IBM Plex Mono. Font licenses are under `../fonts/`.
