#!/usr/bin/env python3
"""Generate original textures, item icons and launcher icons for
THE LAST TRAIN: NIGHTMARE EXPRESS.

All output is procedural (numpy + Pillow) and released with the game.
Usage:  python Tools/generate_assets.py
"""
import math
import os
import random

import numpy as np
from PIL import Image, ImageDraw, ImageFilter

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TEX = os.path.join(ROOT, "Assets", "textures")
ICO = os.path.join(ROOT, "Assets", "icons")
os.makedirs(TEX, exist_ok=True)
os.makedirs(ICO, exist_ok=True)

S = 512


def periodic_noise(size, sigma, seed):
    rng = np.random.default_rng(seed)
    f = np.fft.fft2(rng.standard_normal((size, size)))
    ky = np.fft.fftfreq(size)[:, None]
    kx = np.fft.fftfreq(size)[None, :]
    g = np.exp(-2.0 * (np.pi * sigma) ** 2 * (kx ** 2 + ky ** 2))
    n = np.real(np.fft.ifft2(f * g))
    n -= n.min()
    n /= max(n.max(), 1e-9)
    return n


def colour(shape, rgb):
    a = np.zeros(shape + (3,), dtype=np.float32)
    a[..., 0], a[..., 1], a[..., 2] = rgb
    return a


def save(arr, name):
    arr = np.clip(arr, 0, 255).astype(np.uint8)
    Image.fromarray(arr, "RGB").save(os.path.join(TEX, name), optimize=True)
    print("texture", name)


def tex_carpet():
    n1 = periodic_noise(S, 1.2, 1)
    n2 = periodic_noise(S, 24, 2)
    base = colour((S, S), (92, 20, 26))
    # diamond lattice
    yy, xx = np.mgrid[0:S, 0:S]
    cell = 64
    dx = np.abs(((xx + cell // 2) % cell) - cell // 2)
    dy = np.abs(((yy + cell // 2) % cell) - cell // 2)
    diamond = (dx + dy) < 26
    inner = (dx + dy) < 16
    base[diamond] = base[diamond] * 0.72 + np.array([30, 8, 10])
    base[inner] = base[inner] * 0.6 + np.array([120, 86, 40]) * 0.45
    base *= (0.72 + 0.5 * n1[..., None]) * (0.7 + 0.45 * n2[..., None])
    save(base, "floor_carpet.png")


def tex_wood(name, c1, c2, plank=64, seed=3, vertical=False):
    n = periodic_noise(S, 1.5, seed)
    n2 = periodic_noise(S, 14, seed + 1)
    base = colour((S, S), c1)
    yy, xx = np.mgrid[0:S, 0:S]
    if vertical:
        xx, yy = yy, xx
    # grain: stretched noise along planks
    grain = 0.5 + 0.5 * np.sin((yy * 0.09 + n2 * 9.0))
    base *= (0.72 + 0.32 * grain[..., None]) * (0.75 + 0.4 * n[..., None])
    # plank gaps and per-plank tone shift
    rng = random.Random(seed)
    for i in range(S // plank):
        y0 = i * plank
        tone = 0.82 + rng.random() * 0.3
        base[y0:y0 + plank] *= tone
        gap = slice(y0, y0 + 2)
        if vertical:
            base[:, gap] *= 0.25
        else:
            base[gap, :] *= 0.25
        base[y0 + 2:y0 + 4] *= 1.25
    save(base, name)


def tex_wall_panel():
    n1 = periodic_noise(S, 1.0, 11)
    n2 = periodic_noise(S, 30, 12)
    base = colour((S, S), (36, 66, 58))
    yy, xx = np.mgrid[0:S, 0:S]
    panel = 128
    px = (xx % panel)
    py = (yy % panel)
    # leather panel with brass border
    border = (px < 6) | (px > panel - 7) | (py < 6) | (py > panel - 7)
    inner = (px >= 14) & (px <= panel - 15) & (py >= 14) & (py <= panel - 15)
    base[inner] *= 0.82
    base[border] = np.array([128, 96, 44])
    base[~border & ((px < 10) | (px > panel - 11) | (py < 10) | (py > panel - 11))] *= 0.45
    for cx in (64,):
        for cy in (64,):
            d = np.hypot((px - cx) + (xx // panel) * 0, (py - cy))
            stud = d < 5
            base[stud] = np.array([168, 130, 62])
    base *= (0.72 + 0.45 * n1[..., None]) * (0.72 + 0.42 * n2[..., None])
    save(base, "wall_panel.png")


def tex_wall_cream():
    n1 = periodic_noise(S, 1.4, 21)
    n2 = periodic_noise(S, 34, 22)
    n3 = periodic_noise(S, 7, 23)
    base = colour((S, S), (150, 132, 104))
    yy, xx = np.mgrid[0:S, 0:S]
    stripe = ((yy // 8) % 2).astype(np.float32)
    base *= (0.86 + 0.1 * stripe[..., None])
    stains = np.clip((n2 - 0.55) * 3.0, 0, 1)
    base = base * (1 - stains[..., None] * 0.45) + np.array([52, 38, 24]) * stains[..., None] * 0.45
    cracks = np.abs(n3 - 0.5) < 0.012
    base[cracks] *= 0.35
    base *= (0.78 + 0.34 * n1[..., None])
    save(base, "wall_cream.png")


def tex_ceiling():
    n1 = periodic_noise(S, 1.2, 31)
    n2 = periodic_noise(S, 20, 32)
    base = colour((S, S), (54, 50, 46))
    yy, xx = np.mgrid[0:S, 0:S]
    cell = 64
    px = xx % cell
    py = yy % cell
    seam = (px < 3) | (py < 3)
    base[seam] *= 0.35
    d = np.maximum(np.abs(px - 32), np.abs(py - 32))
    ring = (d > 20) & (d < 24)
    base[ring] = base[ring] * 0.7 + np.array([70, 62, 50]) * 0.3
    centre = d < 6
    base[centre] += np.array([50, 44, 34])
    base *= (0.7 + 0.5 * n1[..., None]) * (0.72 + 0.4 * n2[..., None])
    save(base, "ceiling_metal.png")


def tex_metal(name, base_rgb, rust, seed):
    n1 = periodic_noise(S, 0.8, seed)
    n2 = periodic_noise(S, 22, seed + 1)
    n3 = periodic_noise(S, 6, seed + 2)
    base = colour((S, S), base_rgb)
    yy, xx = np.mgrid[0:S, 0:S]
    brush = 0.5 + 0.5 * np.sin(yy * 0.7 + n3 * 14.0)
    base *= (0.78 + 0.22 * brush[..., None]) * (0.7 + 0.42 * n1[..., None])
    rmask = np.clip((n2 - 0.48) * 2.6, 0, 1) * np.clip((n3 - 0.3) * 1.8, 0, 1)
    base = base * (1 - rmask[..., None]) + np.array(rust) * rmask[..., None] * (0.6 + 0.5 * n1[..., None])
    # rivets
    for gy in range(32, S, 128):
        for gx in range(32, S, 128):
            d = np.hypot(xx - gx, yy - gy)
            base[d < 5] = base[d < 5] * 0.55 + np.array([95, 88, 78]) * 0.45
            base[(d >= 5) & (d < 7)] *= 0.5
    save(base, name)


def tex_fabric():
    n1 = periodic_noise(S, 0.9, 41)
    n2 = periodic_noise(S, 18, 42)
    base = colour((S, S), (74, 28, 34))
    yy, xx = np.mgrid[0:S, 0:S]
    weave = 0.5 + 0.25 * np.sin(xx * 1.6) + 0.25 * np.sin(yy * 1.6)
    base *= (0.66 + 0.42 * weave[..., None]) * (0.75 + 0.35 * n2[..., None])
    d = ((xx + yy) % 64)
    stripe = d < 5
    base[stripe] = base[stripe] * 0.85 + np.array([96, 70, 32]) * 0.25
    base *= (0.82 + 0.25 * n1[..., None])
    save(base, "fabric_seat.png")


def tex_linen():
    n1 = periodic_noise(S, 1.0, 51)
    n2 = periodic_noise(S, 26, 52)
    base = colour((S, S), (168, 158, 136))
    yy, xx = np.mgrid[0:S, 0:S]
    weave = 0.5 + 0.25 * np.sin(xx * 1.9) + 0.25 * np.sin(yy * 1.9)
    base *= (0.84 + 0.16 * weave[..., None])
    stains = np.clip((n2 - 0.55) * 2.5, 0, 1) * 0.4
    base = base * (1 - stains[..., None]) + np.array([86, 66, 40]) * stains[..., None]
    base *= (0.85 + 0.2 * n1[..., None])
    save(base, "linen.png")


def tex_tile():
    n1 = periodic_noise(S, 1.0, 61)
    n2 = periodic_noise(S, 20, 62)
    base = colour((S, S), (142, 140, 128))
    yy, xx = np.mgrid[0:S, 0:S]
    cell = 64
    px, py = xx % cell, yy % cell
    grout = (px < 3) | (py < 3)
    base *= (0.86 + 0.12 * np.sin(px * 0.1) * np.sin(py * 0.1))[..., None]
    base[grout] *= 0.38
    rng = random.Random(7)
    for gy in range(0, S, cell):
        for gx in range(0, S, cell):
            tone = 0.8 + rng.random() * 0.3
            region = base[gy:gy + cell, gx:gx + cell]
            region[~grout[gy:gy + cell, gx:gx + cell]] *= tone
    dirt = np.clip((n2 - 0.52) * 2.5, 0, 1) * 0.5
    base = base * (1 - dirt[..., None]) + np.array([60, 52, 34]) * dirt[..., None]
    base *= (0.82 + 0.26 * n1[..., None])
    save(base, "tile_white.png")


def tex_wall_final():
    n1 = periodic_noise(S, 1.0, 71)
    n2 = periodic_noise(S, 26, 72)
    base = colour((S, S), (26, 18, 22))
    yy, xx = np.mgrid[0:S, 0:S]
    # damask-like diamond with gold lines
    cell = 128
    dx = np.abs(((xx + cell // 2) % cell) - cell // 2)
    dy = np.abs(((yy + cell // 2) % cell) - cell // 2)
    d1 = dx + dy
    line = (np.abs(d1 - 40) < 3) | (np.abs(d1 - 22) < 2)
    base[line] = np.array([118, 88, 40])
    leaf = (dx < 5) & (dy < 24) | (dy < 5) & (dx < 24)
    base[leaf] = base[leaf] * 0.6 + np.array([96, 70, 32]) * 0.5
    base *= (0.75 + 0.4 * n1[..., None]) * (0.78 + 0.32 * n2[..., None])
    save(base, "wall_final.png")


def tex_curtain():
    n1 = periodic_noise(S, 1.2, 81)
    base = colour((S, S), (58, 16, 20))
    yy, xx = np.mgrid[0:S, 0:S]
    folds = 0.55 + 0.45 * np.sin(xx * 0.24 + np.sin(yy * 0.02) * 2.0)
    base *= (0.55 + 0.6 * folds[..., None]) * (0.8 + 0.3 * n1[..., None])
    save(base, "curtain.png")


def tex_noise_alpha():
    pass


# ---------------------------------------------------------------- item icons
GOLD = (214, 172, 92, 255)
PALE = (222, 208, 178, 255)
DARK = (28, 20, 20, 255)
RED = (168, 34, 34, 255)
STEEL = (150, 156, 164, 255)
BROWN = (122, 82, 46, 255)
GREEN = (70, 130, 84, 255)


def _icon_canvas():
    img = Image.new("RGBA", (128, 128), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    d.rounded_rectangle((4, 4, 124, 124), 18, fill=(22, 16, 18, 235), outline=(96, 70, 38, 255), width=3)
    return img, d


def icon_key(d, col=GOLD):
    d.ellipse((24, 44, 58, 78), outline=col, width=8)
    d.line((54, 66, 104, 66), fill=col, width=8)
    d.line((86, 66, 86, 84), fill=col, width=8)
    d.line((98, 66, 98, 80), fill=col, width=8)


def save_icon(name, fn):
    img, d = _icon_canvas()
    fn(d)
    img = img.resize((128, 128), Image.LANCZOS)
    img.save(os.path.join(ICO, name + ".png"))
    print("icon", name)


def ic_ticket(d):
    d.polygon([(22, 38), (104, 30), (108, 92), (26, 100)], fill=PALE, outline=GOLD)
    for i in range(4):
        d.line((36, 52 + i * 11, 94, 48 + i * 11), fill=DARK, width=2)
    d.line((88, 36, 92, 94), fill=RED, width=2)


def ic_note(d):
    d.polygon([(30, 22), (92, 26), (98, 98), (34, 104)], fill=PALE)
    for i in range(5):
        d.line((42, 44 + i * 11, 88, 46 + i * 11), fill=(70, 50, 40, 255), width=3)
    d.polygon([(30, 22), (48, 24), (44, 40)], fill=(180, 164, 132, 255))


def ic_photo(d):
    d.rectangle((24, 28, 104, 100), fill=(226, 214, 188, 255), outline=(110, 84, 48, 255), width=3)
    d.rectangle((32, 36, 96, 86), fill=(40, 46, 58, 255))
    d.ellipse((70, 48, 82, 60), fill=PALE)
    d.polygon([(64, 84), (70, 64), (84, 84)], fill=(20, 20, 26, 255))
    d.polygon([(40, 84), (48, 68), (58, 84)], fill=(20, 20, 26, 255))


def ic_battery(d):
    d.rounded_rectangle((40, 30, 88, 102), 6, fill=STEEL, outline=(60, 60, 66, 255), width=3)
    d.rectangle((52, 20, 76, 32), fill=(80, 80, 86, 255))
    d.rectangle((46, 44, 82, 70), fill=RED)
    d.polygon([(68, 46), (56, 66), (66, 66), (60, 84), (76, 60), (65, 60)], fill=PALE)


def ic_medkit(d):
    d.rounded_rectangle((22, 40, 106, 102), 10, fill=PALE, outline=(110, 84, 48, 255), width=3)
    d.rectangle((52, 28, 76, 44), outline=(110, 84, 48, 255), width=5)
    d.rectangle((58, 52, 70, 90), fill=RED)
    d.rectangle((42, 65, 86, 77), fill=RED)


def ic_fuse(d):
    d.rectangle((32, 44, 96, 84), fill=(190, 176, 150, 255), outline=GOLD, width=3)
    d.rectangle((24, 50, 36, 78), fill=STEEL)
    d.rectangle((92, 50, 104, 78), fill=STEEL)
    d.line((36, 64, 92, 64), fill=(200, 80, 40, 255), width=4)
    d.ellipse((56, 50, 72, 78), outline=(220, 160, 60, 255), width=3)


def ic_gear(d):
    d.ellipse((34, 34, 94, 94), fill=GOLD)
    for k in range(8):
        a = k * math.pi / 4
        x, y = 64 + math.cos(a) * 36, 64 + math.sin(a) * 36
        x2, y2 = 64 + math.cos(a) * 46, 64 + math.sin(a) * 46
        d.line((x, y, x2, y2), fill=GOLD, width=12)
    d.ellipse((50, 50, 78, 78), fill=(22, 16, 18, 255))


def ic_lantern(d):
    d.rectangle((44, 44, 84, 94), fill=(230, 170, 70, 255), outline=GOLD, width=4)
    d.rectangle((40, 34, 88, 46), fill=(80, 70, 60, 255))
    d.rectangle((40, 92, 88, 102), fill=(80, 70, 60, 255))
    d.arc((46, 16, 82, 52), 180, 360, fill=GOLD, width=5)
    d.ellipse((56, 56, 72, 84), fill=(255, 236, 170, 255))


def ic_lever(d):
    d.rectangle((52, 76, 76, 104), fill=(70, 66, 66, 255), outline=STEEL, width=3)
    d.line((64, 84, 92, 28), fill=STEEL, width=10)
    d.ellipse((82, 18, 104, 40), fill=RED, outline=PALE, width=3)


def ic_medallion(d):
    d.ellipse((30, 30, 98, 98), fill=GOLD, outline=(110, 84, 48, 255), width=4)
    d.ellipse((42, 42, 86, 86), fill=(44, 28, 26, 255))
    d.polygon([(64, 48), (72, 64), (64, 80), (56, 64)], fill=GOLD)
    d.rectangle((58, 20, 70, 36), fill=(110, 84, 48, 255))


def ic_crank(d):
    d.line((34, 60, 34, 96), fill=STEEL, width=12)
    d.line((34, 60, 84, 44), fill=STEEL, width=12)
    d.rectangle((80, 30, 104, 96), fill=(110, 84, 48, 255), outline=GOLD, width=3)


def ic_knife(d):
    d.polygon([(24, 82), (78, 28), (96, 40), (42, 94)], fill=STEEL, outline=PALE)
    d.line((42, 94, 64, 108), fill=BROWN, width=12)
    d.line((48, 84, 70, 98), fill=BROWN, width=10)


def ic_ledger(d):
    d.rectangle((28, 24, 100, 104), fill=(86, 34, 34, 255), outline=GOLD, width=4)
    d.line((40, 24, 40, 104), fill=(40, 22, 22, 255), width=5)
    d.rectangle((54, 44, 88, 66), fill=PALE)
    d.line((58, 76, 86, 76), fill=GOLD, width=3)
    d.line((58, 86, 80, 86), fill=GOLD, width=3)


def ic_valve(d):
    d.ellipse((22, 22, 106, 106), outline=STEEL, width=14)
    for k in range(3):
        a = k * math.pi / 3
        d.line((64 - math.cos(a) * 40, 64 - math.sin(a) * 40, 64 + math.cos(a) * 40, 64 + math.sin(a) * 40), fill=STEEL, width=9)
    d.ellipse((52, 52, 76, 76), fill=RED, outline=PALE, width=3)


def ic_seal(d):
    d.polygon([(64, 18), (96, 40), (104, 82), (64, 110), (24, 82), (32, 40)], fill=RED, outline=GOLD)
    d.ellipse((44, 42, 84, 82), outline=GOLD, width=4)
    d.line((50, 62, 78, 62), fill=GOLD, width=4)
    d.line((64, 48, 64, 78), fill=GOLD, width=4)


def ic_page(d):
    d.polygon([(34, 22), (90, 20), (98, 100), (28, 104)], fill=(220, 204, 170, 255), outline=(120, 96, 60, 255))
    for i in range(6):
        d.line((42, 40 + i * 10, 88, 38 + i * 10), fill=(80, 56, 44, 255), width=2)
    d.ellipse((74, 80, 92, 98), fill=RED)


def ic_crowbar(d):
    d.line((30, 96, 84, 36), fill=STEEL, width=11)
    d.arc((62, 20, 106, 64), 180, 330, fill=RED, width=11)
    d.line((30, 96, 22, 104), fill=(40, 40, 44, 255), width=13)


ICON_FUNCS = {
    "ticket": ic_ticket, "note": ic_note, "photo": ic_photo, "battery": ic_battery,
    "medkit": ic_medkit, "fuse": ic_fuse, "gear": ic_gear, "lantern": ic_lantern,
    "lever": ic_lever, "medallion": ic_medallion, "crank": ic_crank, "knife": ic_knife,
    "ledger": ic_ledger, "valve": ic_valve, "seal": ic_seal, "page": ic_page,
    "crowbar": ic_crowbar,
}


def font(px, name="Barlow-Bold.ttf"):
    from PIL import ImageFont
    return ImageFont.truetype(os.path.join(ROOT, "Assets", "fonts", name), px)


def poster(name, bg, fg, accent, lines, seal=None):
    """256x384 in-world poster. lines = [(text, px, fontname, colour), ...]."""
    W, H = 256, 384
    img = Image.new("RGB", (W, H), bg)
    d = ImageDraw.Draw(img)
    d.rectangle((8, 8, W - 9, H - 9), outline=accent, width=3)
    d.rectangle((14, 14, W - 15, H - 15), outline=accent, width=1)
    y = 28
    for text, px, fname, col in lines:
        f = font(px, fname)
        for part in text.split("\n"):
            w = d.textlength(part, font=f)
            d.text(((W - w) / 2, y), part, font=f, fill=col)
            y += int(px * 1.28)
    if seal:
        d.ellipse((W // 2 - 30, H - 84, W // 2 + 30, H - 24), outline=accent, width=4)
        d.ellipse((W // 2 - 22, H - 76, W // 2 + 22, H - 32), outline=seal, width=3)
    # aged speckle
    arr = np.asarray(img).astype(np.float32)
    n2 = periodic_noise(512, 22, 940 + len(name))[:H, :256]
    arr *= (0.80 + 0.32 * n2[..., None])
    Image.fromarray(np.clip(arr, 0, 255).astype(np.uint8), "RGB").save(os.path.join(TEX, name), optimize=True)
    print("poster", name)


def posters():
    poster("poster_line.png", (22, 44, 40), (226, 208, 172), (196, 154, 78), [
        ("NIGHTMARE", 36, "CinzelDecorative-Bold.ttf", (226, 208, 172)),
        ("LINE", 24, "CinzelDecorative-Regular.ttf", (196, 154, 78)),
        ("EST. 1913", 26, "CinzelDecorative-Bold.ttf", (226, 208, 172)),
        ("ASHGROVE  -  WREN'S HOLLOW", 14, "Barlow-SemiBold.ttf", (200, 184, 150)),
        ("THE FASTEST NIGHT TRAIN", 15, "Barlow-Medium.ttf", (200, 184, 150)),
        ("IN THE COUNTY", 15, "Barlow-Medium.ttf", (200, 184, 150)),
        ("23:40  EVERY NIGHT", 17, "Barlow-Bold.ttf", (196, 154, 78)),
    ], seal=(150, 40, 36))
    poster("poster_rule.png", (34, 26, 24), (226, 208, 172), (160, 40, 36), [
        ("CONDUCTOR'S NOTICE", 19, "CinzelDecorative-Bold.ttf", (196, 154, 78)),
        ("PASSENGERS MUST REMAIN", 15, "Barlow-SemiBold.ttf", (226, 208, 172)),
        ("INSIDE THE TRAIN", 15, "Barlow-SemiBold.ttf", (226, 208, 172)),
        ("THE LAST STATION", 19, "CinzelDecorative-Bold.ttf", (200, 60, 52)),
        ("IS NOT FOR THE LIVING", 19, "CinzelDecorative-Bold.ttf", (200, 60, 52)),
        ("- BY ORDER OF THE COMPANY -", 11, "Barlow-Medium.ttf", (170, 150, 120)),
    ])
    poster("poster_passengers.png", (40, 34, 28), (220, 204, 170), (120, 92, 50), [
        ("PASSENGER NOTICE", 22, "CinzelDecorative-Bold.ttf", (196, 154, 78)),
        ("SLEEPING CAR BERTHS", 15, "Barlow-SemiBold.ttf", (220, 204, 170)),
        ("BERTH 1   EYE", 17, "Barlow-Bold.ttf", (220, 204, 170)),
        ("BERTH 2   BELL", 17, "Barlow-Bold.ttf", (220, 204, 170)),
        ("BERTH 3   MOON", 17, "Barlow-Bold.ttf", (220, 204, 170)),
        ("BERTH 4   CROW", 17, "Barlow-Bold.ttf", (200, 60, 52)),
        ("(NO TICKET - DO NOT DISTURB)", 12, "Barlow-Medium.ttf", (170, 150, 120)),
    ], seal=(150, 40, 36))


ICON_FUNCS["brass_key"] = lambda d: icon_key(d, GOLD)
ICON_FUNCS["iron_key"] = lambda d: icon_key(d, STEEL)
ICON_FUNCS["master_key"] = lambda d: (icon_key(d, GOLD), d.ellipse((26, 46, 48, 68), fill=RED))


# ------------------------------------------------------------ launcher icons
def launcher(size, path, foreground=False, background=False, pad=0.0):
    img = Image.new("RGBA", (size, size), (8, 7, 9, 255) if not foreground else (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    u = size / 100.0
    if background:
        for i in range(0, 100, 4):
            shade = 10 + int(8 * math.sin(i * 0.6)) + int((i // 4) % 2) * 3
            d.rectangle((0, i * u, size, (i + 4) * u + 1), fill=(shade + 8, 6, 8, 255))
        d.rectangle((0, 62 * u, size, 100 * u), fill=(18, 8, 9, 255))
    sc = 1.0 - pad * 2
    off = 50.0 * pad

    def P(x, y):
        return ((off + x * sc) * u, (off + y * sc) * u)

    # moon + fog halo
    d.ellipse((*P(64, 8), *P(92, 36)), fill=(150, 140, 120, 70) if not foreground else (0, 0, 0, 0))
    d.ellipse((*P(68, 12), *P(86, 30)), fill=(196, 184, 150, 255))
    # rails
    d.line((*P(50, 70), *P(16, 98)), fill=(120, 96, 54, 255), width=max(2, int(1.2 * u)))
    d.line((*P(50, 70), *P(84, 98)), fill=(120, 96, 54, 255), width=max(2, int(1.2 * u)))
    # headlight beam
    d.polygon([P(50, 56), P(26, 98), P(74, 98)], fill=(200, 40, 36, 60))
    # train body
    d.rounded_rectangle((*P(33, 38), *P(67, 88)), radius=3 * u, fill=(34, 24, 22, 255), outline=(176, 134, 66, 255), width=max(2, int(1.4 * u)))
    d.rectangle((*P(33, 62), *P(67, 66)), fill=(140, 106, 52, 255))
    d.rounded_rectangle((*P(39, 44), *P(61, 56)), radius=2 * u, fill=(210, 160, 70, 255))
    d.rectangle((*P(47, 66), *P(53, 72)), fill=(140, 106, 52, 255))
    # headlight
    d.ellipse((*P(44, 76), *P(56, 88)), fill=(255, 226, 150, 255))
    d.ellipse((*P(47, 79), *P(53, 85)), fill=(255, 250, 230, 255))
    # wheels / base
    d.rectangle((*P(30, 88), *P(70, 93)), fill=(24, 18, 16, 255))
    if not foreground and not background:
        d.rounded_rectangle((1.5 * u, 1.5 * u, size - 1.5 * u, size - 1.5 * u), radius=16 * u, outline=(120, 88, 44, 255), width=max(2, int(1.2 * u)))
    if not foreground:
        img = img.filter(ImageFilter.GaussianBlur(0.3 * u / 5.0))
    img.save(path)
    print("launcher", os.path.basename(path))


def main():
    tex_carpet()
    tex_wood("floor_wood.png", (82, 50, 28), (40, 24, 14), plank=48, seed=5)
    tex_wood("wood_dark.png", (66, 34, 22), (30, 16, 10), plank=512, seed=9, vertical=True)
    tex_wood("door_wood.png", (74, 38, 24), (34, 16, 10), plank=512, seed=13, vertical=True)
    tex_wall_panel()
    tex_wall_cream()
    tex_ceiling()
    tex_metal("metal_rust.png", (72, 56, 44), (128, 62, 26), 101)
    tex_metal("metal_dark.png", (48, 50, 54), (92, 56, 34), 111)
    tex_fabric()
    tex_linen()
    tex_tile()
    tex_wall_final()
    tex_curtain()
    posters()
    for name, fn in ICON_FUNCS.items():
        save_icon(name, fn)
    launcher(512, os.path.join(ICO, "icon.png"))
    launcher(192, os.path.join(ICO, "launcher_192x192.png"))
    launcher(432, os.path.join(ICO, "adaptive_foreground_432x432.png"), foreground=True, pad=0.18)
    launcher(432, os.path.join(ICO, "adaptive_background_432x432.png"), background=True)


if __name__ == "__main__":
    main()
