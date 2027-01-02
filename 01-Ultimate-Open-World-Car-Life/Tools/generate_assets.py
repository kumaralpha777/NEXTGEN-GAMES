#!/usr/bin/env python3
"""NEXTGEN GAMES - asset generator for Game 01.

Creates procedural textures, launcher icons and original synthesized audio.
Run:  python3 Tools/generate_assets.py
"""
import math
import os
import wave

import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TEX = os.path.join(ROOT, "Assets", "textures")
ICO = os.path.join(ROOT, "Assets", "icons")
FONT = os.path.join(ROOT, "Assets", "fonts")
AUD = os.path.join(ROOT, "Audio")
for d in (TEX, ICO, AUD):
    os.makedirs(d, exist_ok=True)

RNG = np.random.default_rng(20261230)

# ----------------------------------------------------------------------------
# Textures
# ----------------------------------------------------------------------------
def save_tex(name, arr):
    img = Image.fromarray(np.clip(arr, 0, 255).astype(np.uint8), "RGB")
    img.save(os.path.join(TEX, name))


def noise(shape, scale=1.0):
    return RNG.normal(0.0, scale, shape)


def tex_asphalt():
    h = w = 256
    base = np.full((h, w, 3), 0.0)
    n = noise((h, w))
    n = n + noise((h, w), 2.0) * 0.4
    for c, v in enumerate((54, 56, 60)):
        base[:, :, c] = v + n * 6
    # aggregate specks
    r = RNG.random((h, w))
    base[r > 0.985] += 34
    base[r < 0.012] -= 18
    # subtle patch seams
    base[0:2, :, :] -= 10
    base[:, 0:2, :] -= 10
    save_tex("asphalt.png", base)


def tex_concrete():
    h = w = 256
    base = np.zeros((h, w, 3))
    n = noise((h, w), 5.0)
    for c, v in enumerate((168, 168, 164)):
        base[:, :, c] = v + n
    for k in range(0, 256, 64):
        base[k:k + 2, :, :] -= 16
        base[:, k:k + 2, :] -= 16
    save_tex("concrete.png", base)


def tex_grass():
    h = w = 256
    n1 = noise((h, w), 10.0)
    n2 = noise((h, w), 4.0)
    base = np.zeros((h, w, 3))
    base[:, :, 0] = 62 + n1 * 0.5 + n2
    base[:, :, 1] = 112 + n1 + n2
    base[:, :, 2] = 48 + n1 * 0.4 + n2 * 0.5
    # dirt patches
    patch = noise((h // 16, w // 16), 1.0)
    patch = np.kron(patch, np.ones((16, 16)))
    mask = patch > 1.25
    base[mask] = base[mask] * 0.5 + np.array([120, 104, 70]) * 0.5
    save_tex("grass.png", base)


def tex_roof():
    h = w = 128
    base = np.zeros((h, w, 3))
    n = noise((h, w), 6.0)
    for c, v in enumerate((92, 94, 98)):
        base[:, :, c] = v + n
    for k in range(0, 128, 32):
        base[k:k + 2, :, :] -= 14
    save_tex("roof.png", base)


def facade(kind):
    """Returns (albedo, emission) 256x256 arrays in 0..255."""
    h = w = 256
    alb = np.zeros((h, w, 3))
    emi = np.zeros((h, w, 3))
    if kind == "office":
        cols, rows = 4, 4
        wall = (56, 62, 72)
        frame = (26, 30, 38)
        grass_col = (70, 130, 160)
    elif kind == "commercial":
        cols, rows = 4, 3
        wall = (178, 170, 154)
        frame = (88, 84, 78)
        glass = (44, 62, 84)
    else:  # residential
        cols, rows = 3, 3
        wall = (158, 104, 78)
        frame = (232, 226, 214)
        glass = (40, 54, 74)
    alb[:, :] = wall
    if kind == "residential":
        # brick mortar lines
        for y in range(0, h, 8):
            alb[y:y + 1, :, :] -= 18
        for y in range(0, h, 8):
            off = 0 if (y // 8) % 2 == 0 else 8
            for x in range(off, w, 16):
                alb[y:y + 8, x:x + 1, :] -= 12
    elif kind == "commercial":
        n = noise((h, w), 5.0)
        alb += n[:, :, None]
    cw = w / cols
    ch = h / rows
    win_w = cw * (0.86 if kind == "office" else 0.56)
    win_h = ch * (0.84 if kind == "office" else 0.5)
    for r in range(rows):
        for c in range(cols):
            x0 = int(c * cw + (cw - win_w) / 2)
            y0 = int(r * ch + (ch - win_h) / 2)
            x1 = int(x0 + win_w)
            y1 = int(y0 + win_h)
            # frame
            alb[y0 - 2:y1 + 2, x0 - 2:x1 + 2] = frame
            # glass gradient
            gy = np.linspace(0, 1, y1 - y0)[:, None]
            gx = np.linspace(0, 1, x1 - x0)[None, :]
            if kind == "office":
                base = np.array(grass_col, dtype=float)
                grad = (0.65 + 0.5 * (1 - gy)) * (0.85 + 0.3 * gx)
                glass_col = base[None, None, :] * grad[:, :, None]
            else:
                glass_col = np.zeros((y1 - y0, x1 - x0, 3)) + np.array(glass)
                glass_col *= (0.7 + 0.55 * (1 - gy))[:, :, None]
            alb[y0:y1, x0:x1] = glass_col
            # emission: lit windows at night
            if kind == "office":
                lit = RNG.random() < 0.72
            else:
                lit = RNG.random() < 0.55
            if lit:
                warmth = RNG.uniform(0.75, 1.0)
                col = np.array([255, 214, 150]) * warmth if RNG.random() < 0.75 else np.array([180, 220, 255]) * warmth
                emi[y0:y1, x0:x1] = col * (0.5 + 0.5 * (1 - gy))[:, :, None]
            # mullion for office
            if kind == "office":
                mx = (x0 + x1) // 2
                alb[y0:y1, mx:mx + 2] = frame
    if kind == "office":
        # spandrel bands between floors
        for r in range(rows):
            y = int(r * ch)
            alb[y:y + 3, :, :] = (34, 38, 46)
    save_tex("facade_%s.png" % kind, alb)
    save_tex("facade_%s_emit.png" % kind, emi)


# ----------------------------------------------------------------------------
# Icons
# ----------------------------------------------------------------------------
def radial(size, inner, outer, power=1.0):
    y, x = np.mgrid[0:size, 0:size].astype(float)
    cx = cy = (size - 1) / 2.0
    d = np.sqrt((x - cx) ** 2 + (y - cy) ** 2) / (size / 2.0)
    t = np.clip(d, 0, 1) ** power
    return np.array(inner)[None, None, :] * (1 - t)[:, :, None] + np.array(outer)[None, None, :] * t[:, :, None]


def draw_car(draw, ox, oy, s, body=(240, 120, 20), accent=(40, 220, 255)):
    """Stylized side-view sports car. s = scale (1.0 ~ 330px wide)."""
    def p(x, y):
        return (ox + x * s, oy + y * s)

    # shadow
    draw.ellipse([p(18, 196), p(316, 214)], fill=(0, 0, 0, 120))
    # body lower
    draw.polygon([p(10, 168), p(26, 132), p(96, 118), p(140, 70), p(212, 64), p(262, 112), p(320, 126), p(330, 156), p(316, 176), p(24, 180)], fill=body)
    # windshield / windows
    draw.polygon([p(148, 78), p(204, 73), p(240, 110), p(132, 112)], fill=(22, 34, 52))
    draw.polygon([p(158, 84), p(196, 80), p(222, 104), p(150, 105)], fill=(70, 130, 170))
    # side stripe
    draw.polygon([p(30, 160), p(318, 150), p(320, 160), p(28, 170)], fill=(20, 20, 26))
    # accent line
    draw.line([p(30, 146), p(310, 136)], fill=accent, width=max(2, int(4 * s)))
    # wheels
    for wx in (84, 262):
        draw.ellipse([p(wx - 38, 158), p(wx + 38, 226)], fill=(14, 16, 20))
        draw.ellipse([p(wx - 20, 176), p(wx + 20, 210)], fill=(150, 156, 168))
        draw.ellipse([p(wx - 8, 186), p(wx + 8, 202)], fill=(30, 34, 42))
    # headlight
    draw.ellipse([p(300, 132), p(324, 146)], fill=(255, 245, 190))


def make_icon():
    S = 512
    bg = radial(S, (36, 20, 86), (8, 10, 26), 1.2)
    # sunset glow
    sun = radial(S, (255, 170, 70), (255, 90, 60), 2.2)
    yy, xx = np.mgrid[0:S, 0:S].astype(float)
    dist = np.sqrt((xx - S / 2) ** 2 + (yy - 250) ** 2) / 200.0
    m = np.clip(1.0 - dist, 0, 1) ** 1.5
    bg = bg * (1 - m[:, :, None] * 0.9) + sun * (m[:, :, None] * 0.9)
    # horizon strip + skyline
    img = Image.fromarray(np.clip(bg, 0, 255).astype(np.uint8), "RGB").convert("RGBA")
    d = ImageDraw.Draw(img)
    for i, (x, w, h) in enumerate([(0, 30, 70), (32, 22, 110), (58, 34, 60), (96, 26, 140), (126, 40, 90),
                                   (350, 30, 100), (384, 26, 150), (414, 34, 70), (452, 30, 120), (486, 26, 80)]):
        d.rectangle([x, 300 - h, x + w, 320], fill=(18, 16, 40, 255))
    # road
    d.polygon([(S / 2 - 26, 300), (S / 2 + 26, 300), (S + 40, S), (-40, S)], fill=(28, 30, 38, 255))
    for i in range(5):
        t = i / 5.0
        y0 = 300 + (t ** 1.7) * 200
        y1 = y0 + 10 + t * 24
        w0 = 2 + t * 8
        w1 = w0 + 2 + t * 8
        d.polygon([(S / 2 - w0, y0), (S / 2 + w0, y0), (S / 2 + w1, y1), (S / 2 - w1, y1)], fill=(250, 200, 70, 255))
    # car
    ox, oy, sc = 84, 196, 1.06
    # underglow
    glow = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    gd = ImageDraw.Draw(glow)
    gd.ellipse([ox + 30 * sc, oy + 200 * sc, ox + 310 * sc, oy + 232 * sc], fill=(40, 220, 255, 150))
    glow = glow.filter(ImageFilter.GaussianBlur(9))
    img.alpha_composite(glow)
    d = ImageDraw.Draw(img)
    draw_car(d, ox, oy, sc)
    # title text
    try:
        f_big = ImageFont.truetype(os.path.join(FONT, "Orbitron.ttf"), 54)
        f_small = ImageFont.truetype(os.path.join(FONT, "Rajdhani-Bold.ttf"), 30)
        d.text((S / 2, 54), "NEXTGEN", font=f_big, fill=(255, 255, 255, 255), anchor="mm")
        d.text((S / 2, 100), "CAR LIFE", font=f_small, fill=(60, 225, 255, 255), anchor="mm")
    except Exception as e:  # pragma: no cover
        print("font err", e)
    # rounded corners
    mask = Image.new("L", (S, S), 0)
    ImageDraw.Draw(mask).rounded_rectangle([0, 0, S, S], radius=96, fill=255)
    out = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    out.paste(img, (0, 0), mask)
    out.save(os.path.join(ROOT, "Assets", "icon.png"))

    # adaptive foreground (transparent, content inside 66% safe circle)
    fg = Image.new("RGBA", (432, 432), (0, 0, 0, 0))
    draw_car(ImageDraw.Draw(fg), 46, 150, 1.02)
    fg.save(os.path.join(ICO, "adaptive_foreground_432x432.png"))
    # adaptive background
    bgm = Image.new("RGBA", (432, 432), (0, 0, 0, 255))
    bga = radial(432, (40, 24, 96), (8, 10, 26), 1.2)
    yy, xx = np.mgrid[0:432, 0:432].astype(float)
    dist = np.sqrt((xx - 216) ** 2 + (yy - 230) ** 2) / 180.0
    m2 = np.clip(1.0 - dist, 0, 1) ** 1.5
    sunn = radial(432, (255, 170, 70), (255, 90, 60), 2.2)
    bga = bga * (1 - m2[:, :, None] * 0.85) + sunn * (m2[:, :, None] * 0.85)
    bgm = Image.fromarray(np.clip(bga, 0, 255).astype(np.uint8), "RGB").convert("RGBA")
    bgm.save(os.path.join(ICO, "adaptive_background_432x432.png"))
    # launcher 192
    out.resize((192, 192), Image.LANCZOS).save(os.path.join(ICO, "launcher_192x192.png"))


# ----------------------------------------------------------------------------
# Audio synthesis
# ----------------------------------------------------------------------------
SR = 22050


def write_wav(name, mono):
    mono = np.clip(mono, -1.0, 1.0)
    data = (mono * 32767.0).astype("<i2")
    with wave.open(os.path.join(AUD, name), "wb") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes(data.tobytes())
    print("wrote", name, "%.2fs" % (len(mono) / SR))


def t_axis(dur):
    return np.arange(int(dur * SR)) / SR


def env_adsr(n, a=0.01, d=0.05, s=0.7, r=0.1):
    a_n, d_n, r_n = int(a * SR), int(d * SR), int(r * SR)
    s_n = max(0, n - a_n - d_n - r_n)
    e = np.concatenate([np.linspace(0, 1, max(1, a_n)), np.linspace(1, s, max(1, d_n)), np.full(s_n, s), np.linspace(s, 0, max(1, r_n))])
    if len(e) < n:
        e = np.pad(e, (0, n - len(e)))
    return e[:n]


def lowpass(x, alpha):
    """One pole low-pass, vectorised with cumulative trick (approx)."""
    y = np.empty_like(x)
    acc = 0.0
    for i in range(len(x)):
        acc += alpha * (x[i] - acc)
        y[i] = acc
    return y


def fft_filter(x, lo=None, hi=None):
    X = np.fft.rfft(x)
    f = np.fft.rfftfreq(len(x), 1.0 / SR)
    if lo is not None:
        X[f < lo] *= np.linspace(0, 1, np.sum(f < lo))
    if hi is not None:
        X[f > hi] *= np.linspace(1, 0, np.sum(f > hi))
    return np.fft.irfft(X, len(x))


def audio_engine_loop():
    # Periodic 1.2 s loop: every component has an integer number of cycles.
    dur = 1.2
    t = t_axis(dur)
    n = len(t)
    f0 = 50.0
    sig = np.zeros(n)
    for k, amp in enumerate([1.0, 0.55, 0.35, 0.22, 0.12, 0.08]):
        sig += amp * np.sin(2 * np.pi * f0 * (k + 1) * t + RNG.uniform(0, 0.4))
    # modulation
    sig *= 0.8 + 0.2 * np.sin(2 * np.pi * (1 / dur) * 6 * t)
    # exhaust noise (periodic-ish -> filtered noise with crossfade)
    nz = RNG.normal(0, 0.25, n)
    nz = fft_filter(nz, 30, 900)
    sig = sig * 0.55 + nz * 0.5
    sig *= env_adsr(n, a=0.001, d=0.001, s=1.0, r=0.001)
    write_wav("engine_loop.wav", sig * 0.55)


def audio_horn():
    dur = 0.5
    t = t_axis(dur)
    sig = 0.5 * np.sin(2 * np.pi * 415 * t) + 0.45 * np.sin(2 * np.pi * 523 * t) + 0.2 * np.sign(np.sin(2 * np.pi * 415 * t))
    sig = fft_filter(sig, 200, 3500)
    e = np.minimum(1.0, t / 0.02) * np.minimum(1.0, (dur - t) / 0.06)
    write_wav("horn.wav", sig * e * 0.5)


def audio_crash():
    dur = 0.55
    t = t_axis(dur)
    nz = RNG.normal(0, 1, len(t))
    nz = fft_filter(nz, 80, 5000)
    e = np.exp(-t * 9.0)
    thump = np.sin(2 * np.pi * 70 * t * np.exp(-t * 2.5)) * np.exp(-t * 12)
    metal = (np.sin(2 * np.pi * 880 * t) + np.sin(2 * np.pi * 1320 * t) * 0.6) * np.exp(-t * 16) * 0.2
    write_wav("crash.wav", (nz * e * 0.8 + thump * 0.9 + metal) * 0.6)


def audio_skid():
    dur = 1.0
    t = t_axis(dur)
    nz = RNG.normal(0, 1, len(t))
    nz = fft_filter(nz, 900, 3200)
    mod = 0.75 + 0.25 * np.sin(2 * np.pi * 12 * t)
    e = np.minimum(1.0, t / 0.03) * np.minimum(1.0, (dur - t) / 0.06)
    write_wav("skid.wav", nz * mod * e * 0.45)


def audio_rain():
    dur = 2.5
    t = t_axis(dur)
    nz = RNG.normal(0, 1, len(t))
    nz = fft_filter(nz, 500, 9000)
    nz2 = RNG.normal(0, 1, len(t))
    nz2 = fft_filter(nz2, 100, 700) * 0.6
    mod = 0.85 + 0.15 * np.sin(2 * np.pi * 0.4 * t)
    e = np.minimum(1.0, t / 0.2) * np.minimum(1.0, (dur - t) / 0.2)
    write_wav("rain_loop.wav", (nz * 0.5 + nz2) * mod * e * 0.5)


def audio_ambient():
    dur = 6.0
    t = t_axis(dur)
    n = len(t)
    nz = RNG.normal(0, 1, n)
    nz = fft_filter(nz, 40, 450)
    hum = 0.3 * np.sin(2 * np.pi * 60 * t) + 0.15 * np.sin(2 * np.pi * 120 * t + 0.5)
    mod = 0.8 + 0.2 * np.sin(2 * np.pi * (1 / dur) * 2 * t)
    e = np.minimum(1.0, t / 0.3) * np.minimum(1.0, (dur - t) / 0.3)
    write_wav("ambient_loop.wav", (nz * 0.8 + hum * 0.35) * mod * e * 0.4)


def note(freq, dur, wave_type="saw", vol=0.3, attack=0.005, release=0.08, vib=0.0):
    t = t_axis(dur)
    ph = 2 * np.pi * freq * t
    if vib > 0:
        ph = ph + vib * np.sin(2 * np.pi * 5.0 * t)
    if wave_type == "saw":
        s = 2 * ((freq * t + vib * 0) % 1.0) - 1
        s = np.zeros_like(t)
        for k in range(1, 8):
            s += np.sin(ph * k) / k
        s *= 0.6
    elif wave_type == "square":
        s = np.sign(np.sin(ph)) * 0.5
    elif wave_type == "tri":
        s = 2 * np.abs(2 * ((freq * t) % 1.0) - 1) - 1
    else:
        s = np.sin(ph)
    e = env_adsr(len(t), a=attack, d=0.04, s=0.8, r=release)
    return s * e * vol


def midi(n):
    return 440.0 * (2 ** ((n - 69) / 12.0))


def mix_into(buf, start, sig):
    end = min(len(buf), start + len(sig))
    buf[start:end] += sig[:end - start]


def audio_music(name, bpm, prog, bars, lead_oct=12, drums=True, bright=1.0):
    beat = 60.0 / bpm
    bar = beat * 4
    total = bar * bars
    buf = np.zeros(int(total * SR) + SR // 2)
    rng = np.random.default_rng(7 if name.endswith("menu.wav") else 11)
    for b in range(bars):
        chord = prog[b % len(prog)]
        t0 = b * bar
        # pad chord (soft saw)
        for k, nn in enumerate(chord):
            s = note(midi(nn), bar, "saw", 0.055, attack=0.25, release=0.4)
            s = fft_filter(np.pad(s, (0, len(buf)))[:0] if False else s, 100, 1200 * bright)
            mix_into(buf, int(t0 * SR), s)
        # bass: root, eighth notes
        root = chord[0] - 12
        for i in range(8):
            nt = chord[0] - 24 if i % 2 == 0 else chord[0] - 24 + 7
            if i == 7 and b % 2 == 1:
                nt = chord[0] - 24 + 12
            s = note(midi(nt), beat * 0.45, "square", 0.16, attack=0.004, release=0.06)
            s = fft_filter(s, 40, 700)
            mix_into(buf, int((t0 + i * beat * 0.5) * SR), s)
        # arpeggio
        for i in range(16):
            nn = chord[i % len(chord)] + lead_oct + (12 if (i // 4) % 2 == 1 else 0)
            s = note(midi(nn), beat * 0.24, "tri", 0.085, attack=0.003, release=0.05)
            s = fft_filter(s, 200, 5000 * bright)
            pan_off = 0
            mix_into(buf, int((t0 + i * beat * 0.25) * SR) + pan_off, s)
        if drums:
            for i in range(4):
                # kick
                tk = t_axis(0.18)
                kick = np.sin(2 * np.pi * (110 * np.exp(-tk * 22) + 42) * tk) * np.exp(-tk * 18) * 0.42
                mix_into(buf, int((t0 + i * beat) * SR), kick)
                # hat
                if i % 2 == 1 or (name.endswith("drive.wav") and i % 1 == 0):
                    th = t_axis(0.05)
                    hat = fft_filter(rng.normal(0, 1, len(th)), 5000, 10000) * np.exp(-th * 70) * 0.12
                    mix_into(buf, int((t0 + i * beat + beat * 0.5) * SR), hat)
                if i in (1,) and name.endswith("drive.wav"):
                    ts = t_axis(0.14)
                    snare = fft_filter(rng.normal(0, 1, len(ts)), 900, 5000) * np.exp(-ts * 26) * 0.22
                    mix_into(buf, int((t0 + beat) * SR), snare)
    out = buf[:int(total * SR)]
    # seam fade to avoid clicks
    fade = int(0.03 * SR)
    out[:fade] *= np.linspace(0, 1, fade)
    out[-fade:] *= np.linspace(1, 0, fade)
    peak = np.max(np.abs(out)) + 1e-9
    out = out / peak * 0.82
    write_wav(name, out)


def blip(freqs, dur, wave_type="sine", gap=0.0, vol=0.5):
    total = dur * len(freqs) + gap * (len(freqs) - 1)
    buf = np.zeros(int(total * SR))
    pos = 0
    for f in freqs:
        s = note(f, dur, wave_type, vol, attack=0.003, release=0.03)
        mix_into(buf, int(pos * SR), s)
        pos += dur + gap
    return buf


def audio_ui():
    write_wav("ui_click.wav", blip([900], 0.06, "tri", vol=0.4))
    write_wav("ui_back.wav", blip([600, 420], 0.06, "tri", gap=0.01, vol=0.4))
    write_wav("ui_open.wav", blip([520, 780], 0.07, "sine", gap=0.01, vol=0.4))
    write_wav("checkpoint.wav", blip([880, 1320], 0.08, "sine", gap=0.01, vol=0.5))
    write_wav("cash.wav", blip([1568, 2093], 0.09, "sine", gap=0.0, vol=0.45))
    write_wav("success.wav", blip([523, 659, 784, 1047], 0.13, "tri", gap=0.01, vol=0.45))
    write_wav("fail.wav", blip([440, 330, 247], 0.16, "saw", gap=0.02, vol=0.3))
    write_wav("engine_start.wav", blip([80, 110, 150], 0.12, "saw", gap=0.0, vol=0.35))


def main():
    tex_asphalt()
    tex_concrete()
    tex_grass()
    tex_roof()
    for k in ("office", "commercial", "residential"):
        facade(k)
    make_icon()
    audio_engine_loop()
    audio_horn()
    audio_crash()
    audio_skid()
    audio_rain()
    audio_ambient()
    audio_ui()
    # Am F C G  /  Em C G D
    audio_music("music_menu.wav", 92, [(45, 48, 52, 57), (41, 45, 48, 53), (48, 52, 55, 60), (43, 47, 50, 55)], 16, lead_oct=24, drums=True, bright=0.8)
    audio_music("music_drive.wav", 118, [(40, 47, 52, 55), (36, 43, 48, 52), (43, 50, 55, 59), (38, 45, 50, 54)], 16, lead_oct=24, drums=True, bright=1.1)
    print("Assets generated.")


if __name__ == "__main__":
    main()
