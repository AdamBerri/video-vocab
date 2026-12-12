from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont


def store(path, out, w=0):
    f = TTFont("node_modules/" + path)
    if w:
        f = instantiateVariableFont(f, {"wght": w})
    f.flavor = None
    f.save(out + ".ttf")


store(
    "@fontsource-variable/dm-sans/files/dm-sans-latin-wght-normal.woff2",
    "display",
    1000,
)
store("@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-500-normal.woff", "mono")
