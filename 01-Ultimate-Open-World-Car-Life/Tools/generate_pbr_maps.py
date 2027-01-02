#!/usr/bin/env python3
"""Generate PBR (normal + roughness) maps for Game 01 textures."""
import os, numpy as np
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TEX = os.path.join(ROOT, "Assets", "textures")
os.makedirs(TEX, exist_ok=True)

ROUGHNESS = {
    "asphalt": 0.92,
    "concrete": 0.88,
    "grass": 0.97,
    "roof": 0.85,
    "facade_office": 0.75,
    "facade_commercial": 0.72,
    "facade_residential": 0.78,
}

def load(name):
    return np.asarray(Image.open(os.path.join(TEX, name + ".png")).convert("RGB"), dtype=np.float32) / 255.0

def to_gray(a):
    return 0.2126*a[...,0] + 0.7152*a[...,1] + 0.0722*a[...,2]

def normal_map(gray, strength=2.0):
    # Sobel gradients
    gx = np.roll(gray, -1, axis=1) - np.roll(gray, 1, axis=1)
    gy = np.roll(gray, -1, axis=0) - np.roll(gray, 1, axis=0)
    nx = -gx * strength
    ny = -gy * strength
    nz = np.ones_like(gray)
    n = np.stack([nx, ny, nz], axis=-1)
    L = np.linalg.norm(n, axis=-1, keepdims=True)
    n = n / np.maximum(L, 1e-6)
    # encode to 0..1
    out = (n * 0.5 + 0.5) * 255.0
    return out.astype(np.uint8)

def roughness_map(gray, base):
    # slight variation around base using gray
    var = (gray - gray.mean()) * 0.15
    r = np.clip(base + var, 0.05, 1.0)
    out = (r * 255.0).astype(np.uint8)
    return np.stack([out, out, out], axis=-1)

for name, base in ROUGHNESS.items():
    try:
        a = load(name)
    except FileNotFoundError:
        print("skip (missing)", name)
        continue
    g = to_gray(a)
    nm = normal_map(g)
    Image.fromarray(nm, "RGB").save(os.path.join(TEX, name + "_normal.png"), optimize=True)
    rm = roughness_map(g, base)
    Image.fromarray(rm, "RGB").save(os.path.join(TEX, name + "_roughness.png"), optimize=True)
    print("generated", name)

print("done")
