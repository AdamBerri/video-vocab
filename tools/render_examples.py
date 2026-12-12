"""Rebuild the original comparison GIFs and the two sound demos. Requires Pillow and ffmpeg."""
import json
import math
import os
import struct
import subprocess
import tempfile
import wave
from functools import lru_cache
from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter, ImageFont

SKILL = Path(__file__).resolve().parents[1] / "skills" / "video-vocab"
GROUPS = json.loads((SKILL / "references/catalog.json").read_text())["comparisons"]
ASSETS = SKILL / "assets"
PAPER, INK, TEAL, CORAL = "#f6f2e9", "#162d32", "#006e69", "#a13e29"
NIGHT, CREAM, MINT, SUN = "#173c47", "#fff2d2", "#8ce2c6", "#ffab70"
PW, PH = 376, 168
FPS, FRAMES = 20, 56


@lru_cache(maxsize=None)
def font(size, bold=False):
    name = "DejaVuSans-Bold.ttf" if bold else "DejaVuSans.ttf"
    try:
        return ImageFont.truetype(name, size)
    except OSError:
        mac = "/System/Library/Fonts/Supplemental/Arial" + (" Bold" if bold else "") + ".ttf"
        if os.path.isfile(mac):
            return ImageFont.truetype(mac, size)
        return ImageFont.load_default(size=size)


def txt(d, pos, label, size, fill, bold=False, anchor="la"):
    d.text(pos, label, font=font(size, bold), fill=fill, anchor=anchor)


def clamp(v):
    return min(1, max(0, v))


def lerp(a, b, t):
    return a + (b - a) * t


def shape_train(d, x):
    y = 77
    d.rounded_rectangle((x-52,y,x+52,y+34), 10, fill="#ee8b60", outline=NIGHT, width=2)
    for offset in (-34,-15,4,23):
        d.rounded_rectangle((x+offset,y+7,x+offset+12,y+18), 2, fill=NIGHT)
    d.line((x-45,y+24,x+48,y+24), fill=CREAM, width=3)
    for offset in (-34,32):
        d.ellipse((x+offset-5,y+29,x+offset+5,y+39),fill=NIGHT)


def station(t=0.5):
    im = Image.new("RGB",(PW,PH),"#dae4d6")
    d = ImageDraw.Draw(im)
    d.ellipse((266,14,312,60),fill=SUN)
    for x,h in ((4,23),(34,44),(60,29),(94,61),(146,29),(188,43),(230,30),(274,51),(333,42)):
        d.rectangle((x,90-h,x+27,90),fill="#8daaa3")
    d.rectangle((0,91,PW,PH),fill="#b8c2af")
    for x in range(-20,PW,24):
        d.line((x,123,x-16,150),fill="#9c9c83",width=5)
    d.rectangle((0,113,PW,117),fill=NIGHT)
    d.rectangle((0,135,PW,138),fill=NIGHT)
    shape_train(d, 66+235*t)
    return im


def shore():
    im = Image.new("RGB",(PW,PH),"#f7cd9b")
    d = ImageDraw.Draw(im)
    d.ellipse((68,19,115,66),fill="#e47745")
    d.polygon([(0,91),(87,54),(119,80),(175,63),(231,89),(302,39),(376,69),(376,118),(0,118)],fill="#749a8c")
    d.polygon([(0,96),(102,85),(153,96),(243,67),(317,91),(376,78),(376,118),(0,118)], fill="#497c73")
    d.rectangle((0,100,PW,PH),fill="#378c87")
    for row in range(3):
        for x in range(-6+row*17,PW,51):
            d.arc((x,103+row*17,x+28,109+row*17),0,160,fill="#add7bb",width=2)
    d.polygon([(198,168),(247,148),(312,144),(366,121),(376,122),(376,168)],fill=CREAM)
    return im


def badge(d, x, y, label):
    width = d.textlength(label,font=font(12,True)) + 20
    d.rounded_rectangle((x,y,x+width,y+22),radius=11,fill=NIGHT)
    txt(d,(x+10,y+11),label,12,CREAM,True,"lm")


def zoom_scene(t, moving):
    im = Image.new("RGB",(PW,PH),"#edd3a8")
    d = ImageDraw.Draw(im)
    cx,cy=PW/2,PH*.57
    def xy(x,y,z):
        k=1/(1-0.27*t/z) if moving else 1/(1-0.27*t)
        return (cx+(x-cx)*k,cy+(y-cy)*k)
    def box(x1,y1,x2,y2,z):
        return (*xy(x1,y1,z),*xy(x2,y2,z))
    d.ellipse(box(246,17,294,65,3),fill="#dd7950")
    for z,color,peaks in [(3,"#8ca68e",[(-40,123),(43,77),(86,95),(150,40),(213,91),(274,63),(420,129)]),
                          (1.9,"#588b7b",[(-40,111),(28,101),(96,68),(168,111),(233,78),(329,103),(426,73)])]:
        d.polygon([xy(x,y,z) for x,y in peaks+[(430,235),(-40,235)]],fill=color)
    d.rectangle(box(-100,117,476,235,1.5),fill="#31746d")
    d.ellipse(box(158,62,218,122,1),outline=CREAM,width=7+int(t*2))
    for x in (66,310):
        d.ellipse(box(x-34,87,x+34,155,.63),outline=NIGHT,width=9+int(t*4))
    return im


def tripod_scene(t, tilt):
    # Sampling a longitude/latitude panorama illustrates rotation about a fixed viewpoint.
    shift_x=0 if tilt else 104*t
    shift_y=74*(1-t) if tilt else 74
    world=Image.new("RGB",(500,250),"#f5c58f")
    d=ImageDraw.Draw(world)
    d.ellipse((304,16,362,74),fill="#d56d4d")
    for x,y in ((42,61),(145,44),(241,70),(408,29)):
        d.rounded_rectangle((x,y,x+39,y+6),3,fill=CREAM)
    d.polygon([(0,136),(78,79),(141,115),(226,63),(298,106),(383,68),(500,126),(500,184),(0,184)],fill="#628f7c")
    d.rectangle((0,148,500,250),fill="#318783")
    for y in (157,178,205,232):
        for x in range(0,500,61):
            d.line((x+(y%21),y,x+24+(y%21),y),fill="#acd5bc",width=3)
    return world.crop((int(shift_x),int(shift_y),int(shift_x)+PW,int(shift_y)+PH))


def draw_split(idx,t):
    im=(station(.4) if t < .5 else shore())
    d=ImageDraw.Draw(im)
    cut = .35 if idx==0 else .65
    for i,(label,when) in enumerate([("PICTURE",.5),("SOUND",cut)]):
        y=115+i*25
        d.rectangle((7,y-2,368,y+20),fill=NIGHT)
        txt(d,(13,y+8),label,10,CREAM,True,"lm")
        left,right=91,358
        mid=lerp(left,right,when)
        d.rectangle((left,y+2,mid,y+16),fill="#e69970")
        d.rectangle((mid,y+2,right,y+16),fill="#83c6b0")
        txt(d,(left+5,y+9),"Station",10,NIGHT,False,"lm")
        txt(d,(mid+5,y+9),"Beach",10,NIGHT,False,"lm")
        x=lerp(left,right,t)
        d.line((x,y,x,y+18),fill="white",width=3)
    return im


def gain(t,idx):
    if idx==0:
        return 1-.76*clamp((t-.26)/.10)+.76*clamp((t-.68)/.12)
    return 1-clamp((t-.26)/.28)


def product_parallax(t, layered):
    motion = math.sin(math.pi * clamp((t - .1) / .8)) * 52
    far, middle, near = (motion * .28, motion, motion * 2) if layered else (motion,) * 3
    im = Image.new("RGB", (PW, PH), "#e9cfae")
    d = ImageDraw.Draw(im)
    x = 284 - far
    d.ellipse((x - 40, 22, x + 40, 102), fill="#f6e7c8")
    d.rectangle((0, 121, PW, PH), fill="#ba8873")
    x = 234 - middle
    d.ellipse((x - 67, 136, x + 67, 153), fill="#8e6255")
    d.rounded_rectangle((x - 36, 55, x + 36, 145), 12, fill="#f0a170", outline=NIGHT, width=2)
    d.rounded_rectangle((x - 24, 39, x + 24, 63), 4, fill=NIGHT)
    d.rectangle((x - 26, 88, x + 26, 118), fill=CREAM)
    txt(d, (x, 104), "FIELD", 11, NIGHT, True, "mm")
    x = 102 - near
    d.line((x - 39, 167, x + 30, 72), fill="#1b6564", width=5)
    for dx, y in ((3, 115), (20, 95), (-8, 133), (-27, 145)):
        d.ellipse((x + dx - 30, y - 7, x + dx + 28, y + 8), fill="#247776")
    return im


def transition_scene(second, offset=0):
    im = Image.new("RGB", (PW, PH), "#df9b76" if second else "#96bcb0")
    d = ImageDraw.Draw(im)
    for x in range(-PW, PW * 2, 54):
        d.line((x + offset, 0, x - 80 + offset, PH), fill="#b97358" if second else "#6e9c91", width=4)
    x = PW / 2 + offset
    d.rounded_rectangle((x - 49, 44, x + 49, 120), 17, fill=CREAM, outline=NIGHT, width=3)
    txt(d, (x, 82), "RESULT" if second else "SETUP", 15, NIGHT, True, "mm")
    return im


def hidden_cut(t, whip):
    if whip:
        distance = max(0, 1 - abs(t - .5) / .14) ** 3
        offset = int(distance * PW * (-1 if t < .5 else 1))
        im = transition_scene(t >= .5, offset)
        blur = int(distance * 12)
        return im.filter(ImageFilter.BoxBlur(blur)) if blur else im

    im = transition_scene(t >= .5)
    d = ImageDraw.Draw(im)
    x = lerp(PW + 340, -350, clamp((t - .23) / .54))
    d.rectangle((x - 205, 0, x + 205, PH), fill=NIGHT)
    d.rectangle((x + 173, 0, x + 189, PH), fill="#275662")
    return im


def panel(group,idx,t):
    key=group["id"]
    if key == "flat-pan-parallax":
        return product_parallax(t, idx == 1)
    if key == "hidden-cut":
        return hidden_cut(t, idx == 1)
    phase=clamp((t-.12)/.68)
    if key=="closer":
        return zoom_scene(phase,idx==1)
    if key=="look-around":
        return tripod_scene(phase,idx==1)
    if key=="split-edit":
        return draw_split(idx,t)
    if key=="visual-transition":
        a,b=station(.35),shore()
        blend=clamp((t-.26)/.48)
        if idx==0:
            return Image.blend(a,b,blend)
        black=Image.new("RGB",a.size,"black")
        return Image.blend(a,black,blend*2) if blend<.5 else Image.blend(black,b,blend*2-1)
    if key=="cover-cut":
        if idx==1 and .35<=t<.64:
            im=Image.new("RGB",(PW,PH),"#c2cbb6")
            d=ImageDraw.Draw(im)
            d.ellipse((122,16,254,148),fill=CREAM,outline=NIGHT,width=7)
            for h in range(12):
                a=h*math.pi/6
                d.line((188+50*math.sin(a),82-50*math.cos(a),188+56*math.sin(a),82-56*math.cos(a)),fill=NIGHT,width=3)
            d.line((171,62,188,82,214,70),fill=NIGHT,width=5)
            return im
        return station(.05+.42*t+(.48 if t>=.47 else 0))
    im=Image.new("RGB",(PW,PH),NIGHT)
    d=ImageDraw.Draw(im)
    if key=="title-motion":
        stop_y=76
        for x in range(14,PW-13,11):
            d.line((x,stop_y+24,x+4,stop_y+24),fill="#749191")
        if idx==0:
            pos=1-(1-phase)**3
        else:
            q=phase-1
            pos=1+4.1*q**3+3.1*q**2
        y=stop_y+88*(1-pos)
        txt(d,(PW/2,y),"Play.",68,CREAM,True,"mm")
        # A trajectory makes the difference readable even when a chat freezes the first frame.
        for j in range(87):
            u=j/86
            q=u-1
            v=1-q**2*(-q) if idx==0 else 1+4.1*q**3+3.1*q**2
            xx=15+j
            yy=147-v*15
            d.point((xx,int(yy)),fill=MINT)
        return im
    if key=="caption-reveal":
        text="Take it slow"
        if idx==0:
            shown=text[:int(phase*len(text))]
        else:
            shown=" ".join(text.split()[:int(phase*3)])
        x=(PW-d.textlength(text,font=font(46,True)))/2
        txt(d,(x,83),shown,46,CREAM,True,"lm")
        return im
    if key=="moment":
        center=.40
        short=clamp((t-center)/.29)*.29
        x=clamp(t-short*(.75 if idx==0 else 1))
        d.line((14,119,362,119),fill="#82a6a5",width=2)
        mark=25+center*327
        d.line((mark,22,mark,135),fill="#8cafaa",width=2)
        txt(d,(mark,147),"mark",12,MINT,False,"mm")
        cx=25+327*x
        cy=93-29*math.sin(math.pi*x)
        d.ellipse((cx-16,cy-16,cx+16,cy+16),fill=SUN)
        return im
    if key=="music-level":
        x0,x1=23,PW-23
        d.rectangle((lerp(x0,x1,.36),17,lerp(x0,x1,.68),138),fill="#2b5057")
        txt(d,(PW/2,34),"FOREGROUND CUE",12,CREAM,True,"mm")
        pts=[(lerp(x0,x1,i/120),123-64*gain(i/120,idx)) for i in range(121)]
        d.line(pts,fill=MINT,width=4)
        cx=lerp(x0,x1,t); cy=123-64*gain(t,idx)
        d.line((cx,47,cx,137),fill=SUN,width=2)
        d.ellipse((cx-5,cy-5,cx+5,cy+5),fill=SUN)
        txt(d,(23,150),"Music level",12,CREAM,False,"lm")
        return im
    raise ValueError(key)


def comparison(group,t):
    im=Image.new("RGB",(800,312),PAPER)
    d=ImageDraw.Draw(im)
    txt(d,(18,13),group["example"],27,INK,True)
    for idx,term in enumerate(group["terms"]):
        x=18+idx*388
        accent=(TEAL,CORAL)[idx]
        d.rounded_rectangle((x,59,x+24,83),6,fill=accent)
        txt(d,(x+12,71),"AB"[idx],14,"white",True,"mm")
        txt(d,(x+34,70),term["label"],17,INK,True,"lm")
        im.paste(panel(group,idx,t),(x,94))
        txt(d,(x,279),term["name"],15,accent,True,"lm")
    return im


def audio_demo(group,folder):
    # Present A followed by B so a listener can compare two mono mixes on any speaker.
    raw=folder/"clip.rgb"
    wav=folder/"audio.wav"
    with raw.open("wb") as out:
        for idx,term in enumerate(group["terms"]):
            for frame in range(FRAMES):
                t=frame/(FRAMES-1)
                im=Image.new("RGB",(400,250),PAPER)
                d=ImageDraw.Draw(im)
                txt(d,(12,10),"AB"[idx]+"   "+term["name"],22,INK,True)
                im.paste(panel(group,idx,t),(12,47))
                txt(d,(12,231),term["label"],15,TEAL,True,"lm")
                out.write(im.tobytes())
    rate=22050
    duration=FRAMES/FPS
    samples=bytearray()
    for i in range(round(2*duration*rate)):
        secs=i/rate
        idx=int(secs>=duration)
        local=secs-idx*duration
        t=local/duration
        def sine(hz):
            return math.sin(2*math.pi*hz*local)
        if group["id"]=="split-edit":
            # Two original sound textures: repeated station bell and rolling surf.
            bell=.42*max(0,math.exp(-8*(local%.49)))*(sine(640)+.23*sine(1280))
            noise=sum(math.sin(2*math.pi*h*local + .3*math.sin(local*18+h)) for h in (371,677,887,1259,1507,1663,2027,2357))/8
            surf=.52*(.68+.32*math.sin(local*7))*noise
            mix=clamp((t-(.35 if idx==0 else .65))/.008)
            val=lerp(bell,surf,mix)
        else:
            music=.29*(sine(196)+.45*sine(247)+.32*sine(294))*(.84+.16*math.cos(2*math.pi*2*local))
            cue=.30*(sine(660)+.15*sine(990))*clamp((t-.36)/.015)*clamp((.68-t)/.015)*(.8+.2*math.cos(2*math.pi*4*local))
            val=music*gain(t,idx)+cue
        edge=clamp(local/.02)*clamp((duration-local)/.02)
        samples.extend(struct.pack("<h",int(32767*max(-1,min(1,val*edge)))))
    with wave.open(str(wav),"wb") as out:
        out.setparams((1,2,rate,0,"NONE","not compressed"))
        out.writeframes(samples)
    subprocess.run(["ffmpeg","-hide_banner","-loglevel","error","-y","-f","rawvideo","-pix_fmt","rgb24","-s","400x250","-r",str(FPS),"-i",str(raw),"-i",str(wav),"-c:v","libx264","-threads","1","-pix_fmt","yuv420p","-c:a","aac","-movflags","+faststart",str(ASSETS/(group["id"]+".mp4"))],check=True)


def main():
    ASSETS.mkdir(parents=True,exist_ok=True)
    card_media = SKILL.parents[1] / "mcp" / "media"
    card_media.mkdir(parents=True, exist_ok=True)
    for group in GROUPS:
        frames=[comparison(group, f/(FRAMES-1)) for f in range(FRAMES)]
        frames[0].save(ASSETS/(group["id"]+".gif"),save_all=True,append_images=frames[1:],duration=1000//FPS,loop=0,optimize=True,disposal=1)
        # Keep the two panes synchronized in one player. The card supplies accessible labels.
        render_card_preview(
            ASSETS / (group["id"] + ".gif"),
            card_media / (group["id"] + ".mp4"),
            group.get("poster_seconds", 1.35),
        )
        if "listen" in group:
            with tempfile.TemporaryDirectory() as tmp:
                audio_demo(group,Path(tmp))


def render_card_preview(source, target, poster_seconds=1.35):
    subprocess.run([
        "ffmpeg", "-v", "error", "-y", "-ignore_loop", "1", "-i", str(source),
        "-vf", "crop=764:168:18:94,fps=20", "-an", "-c:v", "libx264",
        "-pix_fmt", "yuv420p", "-threads", "1", "-movflags", "+faststart", str(target)
    ], check=True)
    subprocess.run([
        "ffmpeg", "-v", "error", "-y", "-ss", str(poster_seconds), "-i", str(target),
        "-frames:v", "1", "-q:v", "4", str(target.with_suffix(".jpg"))
    ], check=True)


if __name__=="__main__":
    main()
