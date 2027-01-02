#!/usr/bin/env python3
"""Synthesize all original audio for THE LAST TRAIN: NIGHTMARE EXPRESS.

Every sound is generated from maths (numpy) - no samples, no third-party
audio.  Output: 16-bit PCM WAV in Audio/.
Usage:  python Tools/generate_audio.py
"""
import os
import wave

import numpy as np

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "Audio")
os.makedirs(OUT, exist_ok=True)
SR = 22050
RNG = np.random.default_rng(1913)


def T(dur):
    return np.arange(int(dur * SR), dtype=np.float64) / SR


def noise(n):
    return RNG.standard_normal(n)


def fft_filter(x, lo=None, hi=None, slope=0.25):
    """Zero-phase smooth band filter using FFT."""
    n = len(x)
    spec = np.fft.rfft(x)
    f = np.fft.rfftfreq(n, 1.0 / SR)
    g = np.ones_like(f)
    if lo is not None:
        g *= 1.0 / (1.0 + (lo / np.maximum(f, 1e-3)) ** (2.0 / slope))
    if hi is not None:
        g *= 1.0 / (1.0 + (f / hi) ** (2.0 / slope))
    return np.fft.irfft(spec * g, n)


def sine(freq, dur, phase=0.0):
    t = T(dur)
    return np.sin(2 * np.pi * freq * t + phase)


def saw(freq, dur, detune=0.0, harmonics=12):
    t = T(dur)
    out = np.zeros_like(t)
    for k in range(1, harmonics + 1):
        out += np.sin(2 * np.pi * freq * k * t * (1 + detune) + k * 0.3) / k
    return out * 0.6


def env(n, a=0.01, d=0.2, s=0.0, r=0.2, hold=0.0):
    """Simple ADSR envelope of total length n samples."""
    e = np.zeros(n)
    na, nd, nr = int(a * SR), int(d * SR), int(r * SR)
    nh = max(0, n - na - nd - nr)
    idx = 0
    if na > 0:
        k = min(na, n)
        e[:k] = np.linspace(0, 1, k)
        idx = k
    if nd > 0 and idx < n:
        k = min(nd, n - idx)
        e[idx:idx + k] = np.linspace(1, s, k)
        idx += k
    if nh > 0 and idx < n:
        k = min(nh, n - idx)
        e[idx:idx + k] = s
        idx += k
    if nr > 0 and idx < n:
        k = n - idx
        e[idx:] = np.linspace(e[idx - 1] if idx > 0 else s, 0, k)
    return e


def fade(x, fi=0.005, fo=0.01):
    n = len(x)
    ni, no = min(int(fi * SR), n // 2), min(int(fo * SR), n // 2)
    y = x.copy()
    if ni > 0:
        y[:ni] *= np.linspace(0, 1, ni)
    if no > 0:
        y[-no:] *= np.linspace(1, 0, no)
    return y


def reverb(x, taps=((0.031, 0.45), (0.067, 0.32), (0.113, 0.24), (0.179, 0.16), (0.251, 0.1))):
    out = np.zeros(len(x) + int(taps[-1][0] * SR) + 1)
    out[:len(x)] += x
    for delay, gain in taps:
        d = int(delay * SR)
        out[d:d + len(x)] += x * gain
    return out[:len(x)]


def normalize(x, peak=0.86):
    m = np.max(np.abs(x))
    return x * (peak / m) if m > 1e-9 else x


def make_loop(x, xfade=0.6):
    x = np.asarray(x, dtype=np.float64)
    k = int(xfade * SR)
    a, b = x[:k].copy(), x[-k:].copy()
    w = np.linspace(0, 1, k)
    x = x[:-k].copy()
    x[:k] = b * (1 - w) + a * w
    return x


def write(name, data, stereo=False, peak=0.86):
    data = np.asarray(data, dtype=np.float64)
    if stereo and data.ndim == 1:
        data = np.stack([data, data], axis=1)
    data = normalize(data, peak)
    pcm = np.int16(np.clip(data, -1, 1) * 32767)
    ch = 2 if (pcm.ndim == 2) else 1
    with wave.open(os.path.join(OUT, name), "wb") as w:
        w.setnchannels(ch)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes(pcm.tobytes())
    print("audio", name, round(len(pcm) / SR, 2), "s")


# ------------------------------------------------------------------ ambience
def amb_train():
    dur = 24.0
    n = int(dur * SR)
    t = np.arange(n) / SR
    rumble = fft_filter(noise(n), 22, 90, 0.5) * 5.0
    rumble *= 1.0 + 0.25 * np.sin(2 * np.pi * t * (1 / 6.0))
    body = fft_filter(noise(n), 90, 400, 0.5) * 1.6
    hiss = fft_filter(noise(n), 1500, 5000, 0.4) * 0.25
    # wheel clack-clack every 0.6 s (two hits), periodic over the loop
    clack = np.zeros(n)
    period = 0.6
    k = 0
    while k * period < dur - 0.2:
        for off, gain in ((0.0, 1.0), (0.11, 0.8)):
            i = int((k * period + off) * SR)
            ln = int(0.07 * SR)
            if i + ln < n:
                hit = fft_filter(noise(ln), 500, 2600, 0.5) * env(ln, 0.001, 0.06, 0.0, 0.01) * gain
                hit += np.sin(2 * np.pi * 95 * np.arange(ln) / SR) * env(ln, 0.001, 0.04) * 0.5 * gain
                clack[i:i + ln] += hit
        k += 1
    squeak = np.zeros(n)
    for start in (5.2, 13.4, 19.1):
        m = int(1.1 * SR)
        i = int(start * SR)
        tt = np.arange(m) / SR
        f = 1500 + 500 * np.sin(2 * np.pi * 2.3 * tt + 1.0)
        sq = np.sin(2 * np.pi * np.cumsum(f) / SR) * env(m, 0.15, 0.5, 0.25, 0.4) * 0.05
        squeak[i:i + m] += sq
    x = rumble + body + hiss + clack * 0.55 + squeak
    write("amb_train_loop.wav", make_loop(x, 0.8), stereo=True, peak=0.7)


def amb_rain():
    dur = 12.0
    n = int(dur * SR)
    t = np.arange(n) / SR
    rain = fft_filter(noise(n), 900, 6500, 0.5) * (0.8 + 0.2 * np.sin(2 * np.pi * t / 3.0))
    wind = fft_filter(noise(n), 80, 500, 0.5) * (0.9 + 0.6 * np.sin(2 * np.pi * t / 6.0 + 0.4))
    drops = np.zeros(n)
    for _ in range(140):
        i = RNG.integers(0, n - 400)
        drops[i:i + 120] += noise(120) * np.exp(-np.arange(120) / 18.0) * RNG.uniform(0.2, 0.7)
    x = rain * 0.55 + wind * 1.8 + fft_filter(drops, 2000, 7000, 0.4) * 0.9
    write("amb_rain_loop.wav", make_loop(x, 0.8), stereo=True, peak=0.55)


def amb_dark():
    dur = 16.0
    t = T(dur)
    x = np.sin(2 * np.pi * 46.25 * t) * 0.5 + np.sin(2 * np.pi * 49.0 * t) * 0.35
    x *= 0.6 + 0.4 * np.sin(2 * np.pi * t / 8.0)
    x += fft_filter(noise(len(t)), 30, 140, 0.5) * 1.2
    # breathy swells
    for start in (2.0, 7.5, 12.2):
        m = int(2.4 * SR)
        i = int(start * SR)
        sw = fft_filter(noise(m), 500, 1600, 0.5) * np.hanning(m) * 0.35
        x[i:i + m] += sw
    write("amb_dark_loop.wav", make_loop(x, 1.0), stereo=True, peak=0.55)


def amb_final():
    dur = 16.0
    t = T(dur)
    x = np.zeros(len(t))
    for f, g in ((110.0, 0.5), (164.81, 0.35), (220.0, 0.3), (261.63, 0.22), (329.63, 0.14)):
        x += np.sin(2 * np.pi * f * t * (1 + 0.002 * np.sin(2 * np.pi * 0.25 * t))) * g
    x *= 0.6 + 0.4 * np.sin(2 * np.pi * t / 8.0 + 1.2)
    x += fft_filter(noise(len(t)), 200, 900, 0.5) * 0.5
    write("amb_final_loop.wav", make_loop(x, 1.0), stereo=True, peak=0.5)


# ----------------------------------------------------------------------- sfx
def sfx_thunder(name, dur=3.4, seed=0):
    n = int(dur * SR)
    t = np.arange(n) / SR
    x = fft_filter(noise(n), 18, 180, 0.5) * np.exp(-t * 1.2) * 2.5
    crack = fft_filter(noise(n), 400, 3500, 0.5) * np.exp(-t * 9.0) * 1.3
    x += crack
    x *= 0.6 + 0.4 * (0.5 + 0.5 * np.sin(2 * np.pi * (3 + seed) * t + seed))
    write(name, fade(x, 0.005, 0.6), peak=0.75)


def sfx_horn():
    dur = 2.8
    t = T(dur)
    x = np.zeros(len(t))
    for f, g in ((110.0, 1.0), (138.6, 0.8), (164.8, 0.6), (220.0, 0.4)):
        vib = f * (1 + 0.004 * np.sin(2 * np.pi * 5.0 * t))
        x += np.sin(2 * np.pi * np.cumsum(vib) / SR) * g
    x = np.tanh(x * 1.6) * env(len(t), 0.25, 0.2, 0.85, 0.9)
    x = fft_filter(x, 90, 1400, 0.5)
    x = reverb(x)
    write("horn.wav", x, peak=0.8)


def sfx_footsteps():
    for i in range(4):
        dur = 0.22
        n = int(dur * SR)
        t = np.arange(n) / SR
        thump = np.sin(2 * np.pi * (90 - 120 * t) * t) * np.exp(-t * 36.0)
        scuff = fft_filter(noise(n), 400, 2200, 0.5) * np.exp(-t * 55.0) * 0.55
        x = thump + scuff
        write(f"footstep_{i + 1}.wav", fade(x, 0.002, 0.03), peak=0.6)


def sfx_creak():
    dur = 1.25
    t = T(dur)
    f = 170 + 210 * t + 60 * np.sin(2 * np.pi * 3.0 * t)
    x = np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) * 0.25
    x = fft_filter(x, 250, 2100, 0.5) * (0.25 + 0.75 * np.abs(np.sin(2 * np.pi * 1.3 * t + 0.4)) ** 2)
    x += fft_filter(noise(len(t)), 300, 1500, 0.5) * 0.2 * np.sin(2 * np.pi * 2 * t) ** 2
    write("door_creak.wav", fade(x, 0.02, 0.2), peak=0.55)


def sfx_slide():
    dur = 0.55
    t = T(dur)
    x = fft_filter(noise(len(t)), 150, 1100, 0.5) * env(len(t), 0.05, 0.2, 0.5, 0.2)
    x += np.sin(2 * np.pi * 70 * t) * env(len(t), 0.02, 0.3, 0.2, 0.2) * 0.6
    write("door_slide.wav", fade(x, 0.01, 0.05), peak=0.5)


def sfx_tone(name, freq, dur=0.35, harm=0.0, dec=6.0):
    t = T(dur)
    x = np.sin(2 * np.pi * freq * t) + harm * np.sin(2 * np.pi * freq * 2 * t)
    x *= np.exp(-t * dec)
    write(name, fade(x, 0.004, 0.03), peak=0.55)


def sfx_clunk(name, dur=0.5, base=120.0, noise_gain=0.6, seed=0):
    n = int(dur * SR)
    t = np.arange(n) / SR
    x = np.sin(2 * np.pi * base * t) * np.exp(-t * 18.0)
    x += np.sin(2 * np.pi * base * 2.7 * t) * np.exp(-t * 30.0) * 0.5
    x += fft_filter(noise(n), 700, 4200, 0.5) * np.exp(-t * 45.0) * noise_gain
    write(name, fade(x, 0.001, 0.05), peak=0.7)


def sfx_whisper(name, dur=2.0, seed=0):
    n = int(dur * SR)
    x = fft_filter(noise(n), 900, 3600, 0.5)
    t = np.arange(n) / SR
    mod = (0.5 + 0.5 * np.sin(2 * np.pi * (3.1 + seed) * t + seed)) ** 2
    mod *= (0.5 + 0.5 * np.sin(2 * np.pi * 0.7 * t))
    x = x * mod * env(n, 0.3, 0.4, 0.7, 0.8)
    write(name, x, peak=0.45)


def sfx_sting(name, freqs, dur, rise=0.0, dec=2.0):
    n = int(dur * SR)
    t = np.arange(n) / SR
    x = np.zeros(n)
    for i, f in enumerate(freqs):
        ff = f * (1 + rise * t / dur)
        x += np.sin(2 * np.pi * np.cumsum(ff) / SR + i) * (1.0 - 0.15 * i)
    x += fft_filter(noise(n), 1800, 5200, 0.5) * 0.35
    x *= np.exp(-t * dec) * (1 - np.exp(-t * 60.0))
    write(name, reverb(x), peak=0.7)


def sfx_heartbeat():
    dur = 0.9
    t = T(dur)
    x = np.zeros(len(t))
    for start, gain in ((0.0, 1.0), (0.26, 0.75)):
        m = t >= start
        tt = t[m] - start
        x[m] += np.sin(2 * np.pi * 52 * tt) * np.exp(-tt * 16.0) * gain
    write("heartbeat.wav", fade(x, 0.005, 0.1), peak=0.8)


def sfx_growl(name, dur=1.5, base=58.0, seed=0):
    n = int(dur * SR)
    t = np.arange(n) / SR
    f = base + 14 * np.sin(2 * np.pi * 2.2 * t + seed) + 6 * np.sin(2 * np.pi * 9.0 * t)
    raw = np.sin(2 * np.pi * np.cumsum(f) / SR) + 0.5 * np.sin(2 * np.pi * np.cumsum(f * 1.5) / SR)
    x = fft_filter(raw + noise(n) * 1.4, 40, 700, 0.5)
    x *= env(n, 0.12, 0.4, 0.6, 0.6) * (0.65 + 0.35 * np.abs(np.sin(2 * np.pi * (6 + seed) * t)))
    x = reverb(np.tanh(x * 2.0) * 0.6)
    write(name, x, peak=0.75)


def sfx_zap():
    dur = 0.65
    t = T(dur)
    x = fft_filter(noise(len(t)), 1500, 7000, 0.5) * (0.4 + 0.6 * (np.sin(2 * np.pi * 55 * t) > 0))
    x += np.sin(2 * np.pi * 120 * t) * 0.5 * np.sign(np.sin(2 * np.pi * 30 * t))
    write("electric_zap.wav", fade(x * env(len(t), 0.005, 0.25, 0.3, 0.3), 0.002, 0.05), peak=0.65)


def sfx_static(name, dur=0.9):
    n = int(dur * SR)
    t = np.arange(n) / SR
    x = fft_filter(noise(n), 600, 5000, 0.5) * (0.5 + 0.5 * np.sign(np.sin(2 * np.pi * 13 * t)))
    x += np.sin(2 * np.pi * 1000 * t) * 0.08 * np.sin(2 * np.pi * 4 * t)
    write(name, fade(x, 0.02, 0.1), peak=0.5)


def sfx_chime():
    dur = 1.7
    t = T(dur)
    x = np.zeros(len(t))
    for start, f in ((0.0, 659.25), (0.42, 523.25), (0.42, 392.0)):
        m = t >= start
        tt = t[m] - start
        x[m] += (np.sin(2 * np.pi * f * tt) + 0.3 * np.sin(2 * np.pi * f * 2.01 * tt)) * np.exp(-tt * 3.2)
    write("announcement_chime.wav", reverb(x, taps=((0.05, 0.4), (0.13, 0.28), (0.21, 0.18))), peak=0.6)


def sfx_pickup():
    dur = 0.32
    t = T(dur)
    x = np.zeros(len(t))
    for start, f in ((0.0, 880.0), (0.07, 1320.0)):
        m = t >= start
        tt = t[m] - start
        x[m] += np.sin(2 * np.pi * f * tt) * np.exp(-tt * 22.0)
    x += fft_filter(noise(len(t)), 2000, 6000, 0.5) * np.exp(-t * 40.0) * 0.3
    write("pickup.wav", fade(x, 0.002, 0.03), peak=0.5)


def sfx_ui(name, f1, f2, dur=0.14):
    t = T(dur)
    x = np.sin(2 * np.pi * f1 * t) * np.exp(-t * 30.0) + 0.5 * np.sin(2 * np.pi * f2 * t) * np.exp(-t * 40.0)
    write(name, fade(x, 0.002, 0.02), peak=0.4)


def sfx_wrong():
    dur = 0.4
    t = T(dur)
    x = np.sign(np.sin(2 * np.pi * 110 * t)) + np.sign(np.sin(2 * np.pi * 116 * t))
    x = fft_filter(x, 80, 700, 0.5) * env(len(t), 0.01, 0.1, 0.5, 0.15)
    write("wrong.wav", fade(x, 0.004, 0.04), peak=0.5)


def sfx_paper():
    dur = 0.35
    n = int(dur * SR)
    t = np.arange(n) / SR
    x = fft_filter(noise(n), 1500, 6500, 0.5) * (0.3 + 0.7 * np.abs(np.sin(2 * np.pi * 14 * t))) * env(n, 0.02, 0.12, 0.3, 0.14)
    write("page.wav", fade(x, 0.005, 0.03), peak=0.4)


def sfx_flicker():
    dur = 0.12
    n = int(dur * SR)
    t = np.arange(n) / SR
    x = fft_filter(noise(n), 2500, 7000, 0.5) * np.exp(-t * 60.0) + np.sin(2 * np.pi * 100 * t) * np.exp(-t * 45.0) * 0.6
    write("light_flicker.wav", fade(x, 0.001, 0.01), peak=0.4)


def sfx_attack():
    dur = 0.55
    n = int(dur * SR)
    t = np.arange(n) / SR
    x = fft_filter(noise(n), 100, 1900, 0.5) * np.exp(-t * 9.0) * 1.6
    x += np.sin(2 * np.pi * 64 * (1 - 0.3 * t) * t) * np.exp(-t * 7.0)
    write("attack.wav", reverb(x, taps=((0.04, 0.3), (0.09, 0.2))), peak=0.8)


def sfx_steam():
    dur = 1.4
    n = int(dur * SR)
    t = np.arange(n) / SR
    x = fft_filter(noise(n), 1800, 6500, 0.5) * env(n, 0.08, 0.3, 0.6, 0.7) * (0.7 + 0.3 * np.sin(2 * np.pi * 7 * t))
    write("steam.wav", x, peak=0.45)


def sfx_stinger_mystery():
    dur = 3.2
    t = T(dur)
    x = np.zeros(len(t))
    for f, g in ((146.83, 0.6), (220.0, 0.4), (293.66, 0.35), (440.0, 0.2), (698.46, 0.12)):
        x += np.sin(2 * np.pi * f * t) * g * (0.4 + 0.6 * np.exp(-t * 1.1))
    x += np.sin(2 * np.pi * 880 * t) * np.exp(-t * 2.5) * 0.25
    x *= 1 - np.exp(-t * 8.0)
    write("stinger_mystery.wav", reverb(x), peak=0.6)


# --------------------------------------------------------------------- music
def pad_chord(freqs, dur, attack=2.5, release=3.0, gain=0.2, bright=900.0):
    n = int(dur * SR)
    t = np.arange(n) / SR
    x = np.zeros(n)
    for i, f in enumerate(freqs):
        for det in (-0.004, 0.0, 0.004):
            ph = RNG.uniform(0, 6.28)
            x += np.sin(2 * np.pi * f * (1 + det) * t + ph + 0.002 * np.sin(2 * np.pi * 0.21 * t + i)) * gain / 3.0
    x = fft_filter(x, 30, bright, 0.5)
    e = np.ones(n)
    na, nr = int(attack * SR), int(release * SR)
    na, nr = min(na, n // 2), min(nr, n // 2)
    e[:na] = np.linspace(0, 1, na) ** 1.5
    e[-nr:] = np.linspace(1, 0, nr) ** 1.5
    return x * e


def bell(freq, dur=3.0, gain=0.22):
    n = int(dur * SR)
    t = np.arange(n) / SR
    x = (np.sin(2 * np.pi * freq * t) + 0.45 * np.sin(2 * np.pi * freq * 2.76 * t) + 0.25 * np.sin(2 * np.pi * freq * 5.4 * t)) * np.exp(-t * 1.9)
    x *= np.minimum(1, t * 200)
    return x * gain


def place(buf, x, start):
    i = int(start * SR)
    if i < 0:
        return
    k = min(len(x), len(buf) - i)
    if k > 0:
        buf[i:i + k] += x[:k]


def music_menu():
    dur = 32.0
    n = int(dur * SR)
    t = np.arange(n) / SR
    x = np.zeros(n)
    chords = [
        ((73.42, 110.0, 146.83, 174.61, 220.0), 0.0, 8.0),     # Dm
        ((58.27, 87.31, 116.54, 146.83, 174.61), 8.0, 8.0),    # Bb
        ((49.0, 73.42, 98.0, 116.54, 146.83), 16.0, 8.0),      # G
        ((55.0, 82.41, 110.0, 130.81, 164.81), 24.0, 8.0),     # A (open, unresolved -> loops)
    ]
    for freqs, st, ln in chords:
        place(x, pad_chord(freqs, ln + 2.0, 2.2, 3.0, 0.22, 1100.0), st)
    # sparse music-box motif (D minor)
    motif = [(1.0, 587.33), (2.5, 698.46), (4.0, 880.0), (5.5, 698.46), (7.0, 587.33),
             (9.5, 466.16), (12.0, 440.0), (13.5, 349.23),
             (17.0, 392.0), (18.5, 466.16), (20.0, 587.33), (21.5, 466.16),
             (25.0, 440.0), (26.5, 523.25), (28.5, 659.25), (30.0, 587.33)]
    for st, f in motif:
        place(x, bell(f, 3.2, 0.16), st)
    x += fft_filter(noise(n), 25, 110, 0.5) * 1.2 * (0.7 + 0.3 * np.sin(2 * np.pi * t / 8.0))
    x = reverb(x)
    write("music_menu_loop.wav", make_loop(x, 1.2), stereo=True, peak=0.62)


def music_ambient():
    dur = 24.0
    t = T(dur)
    x = np.zeros(len(t))
    x += pad_chord((36.71, 73.42, 87.31, 110.0), dur + 2, 3.0, 3.0, 0.22, 420.0)[:len(t)]
    x += np.sin(2 * np.pi * 36.71 * t) * 0.25 * (0.6 + 0.4 * np.sin(2 * np.pi * t / 6.0))
    for st, f in ((3.0, 440.0), (8.5, 523.25), (15.0, 392.0), (20.0, 587.33)):
        place(x, bell(f, 4.0, 0.07), st)
    x = reverb(x)
    write("music_ambient_loop.wav", make_loop(x, 1.5), stereo=True, peak=0.5)


def music_chase():
    dur = 16.0
    t = T(dur)
    x = np.zeros(len(t))
    beat = 60.0 / 132.0
    # driving bass pulse
    k = 0
    while k * beat < dur - 0.1:
        m = int(beat * 0.9 * SR)
        tt = np.arange(m) / SR
        f = 55.0 if k % 4 != 3 else 49.0
        pulse = np.tanh((np.sin(2 * np.pi * f * tt) + 0.6 * np.sin(2 * np.pi * f * 2 * tt)) * 2.2) * np.exp(-tt * 5.0)
        place(x, pulse * 0.5, k * beat)
        if k % 2 == 1:
            m2 = int(0.09 * SR)
            hit = fft_filter(noise(m2), 800, 5000, 0.5) * np.exp(-np.arange(m2) / (0.02 * SR))
            place(x, hit * 0.35, k * beat)
        k += 1
    # tense string clusters rising
    for st, root in ((0.0, 146.83), (8.0, 155.56)):
        for i, mult in enumerate((1.0, 1.059, 1.498, 2.0, 2.378)):
            m = int(8.0 * SR)
            tt = np.arange(m) / SR
            f = root * mult * (1 + 0.012 * tt / 8.0)
            s = np.sin(2 * np.pi * np.cumsum(f) / SR) * (0.4 + 0.6 * (tt / 8.0) ** 2)
            s *= np.minimum(1, tt * 2) * np.minimum(1, (8.0 - tt) * 4)
            place(x, s * 0.07, st)
    # heartbeat sub
    x += np.sin(2 * np.pi * 40 * t) * 0.22
    x *= 1.0
    write("music_chase_loop.wav", make_loop(x, 0.25), stereo=True, peak=0.72)


def music_final():
    dur = 24.0
    t = T(dur)
    x = np.zeros(len(t))
    x += pad_chord((55.0, 82.41, 110.0, 130.81, 164.81), dur + 2, 2.5, 3.0, 0.24, 900.0)[:len(t)]
    x += pad_chord((69.3, 103.83, 138.59, 207.65), dur + 2, 4.0, 4.0, 0.10, 1400.0)[:len(t)]
    for st, f in ((0.0, 220.0), (4.0, 261.63), (8.0, 329.63), (12.0, 220.0), (16.0, 174.61), (20.0, 207.65)):
        place(x, bell(f * 2, 3.6, 0.09), st)
    # choir-like vibrato formant
    vib = np.sin(2 * np.pi * 82.41 * t * (1 + 0.006 * np.sin(2 * np.pi * 5.1 * t)))
    x += fft_filter(vib, 250, 1100, 0.5) * 0.12 * (0.5 + 0.5 * np.sin(2 * np.pi * t / 12.0))
    x = reverb(x)
    write("music_final_loop.wav", make_loop(x, 1.5), stereo=True, peak=0.6)


def music_ending():
    dur = 28.0
    t = T(dur)
    x = np.zeros(len(t))
    place(x, pad_chord((65.41, 130.81, 196.0, 261.63, 329.63), 9.0, 3.0, 3.5, 0.22, 1500.0), 0.0)
    place(x, pad_chord((43.65, 87.31, 130.81, 174.61, 220.0), 9.0, 3.0, 3.5, 0.22, 1500.0), 7.5)
    place(x, pad_chord((98.0, 146.83, 196.0, 246.94, 293.66), 9.0, 3.0, 3.5, 0.22, 1500.0), 15.0)
    place(x, pad_chord((55.0, 110.0, 164.81, 220.0, 263.70, 329.63), 9.0, 3.0, 4.0, 0.22, 1700.0), 22.2)
    for st, f in ((1.0, 523.25), (3.0, 659.25), (5.0, 783.99), (9.0, 587.33), (11.0, 523.25), (17.0, 493.88), (19.0, 587.33), (23.0, 659.25), (25.0, 783.99)):
        place(x, bell(f, 3.4, 0.13), st)
    x = reverb(x)
    write("music_ending_loop.wav", make_loop(x, 1.5), stereo=True, peak=0.58)


def main():
    amb_train(); amb_rain(); amb_dark(); amb_final()
    sfx_thunder("thunder_1.wav", 3.6, 0); sfx_thunder("thunder_2.wav", 2.8, 1)
    sfx_horn(); sfx_footsteps(); sfx_creak(); sfx_slide()
    sfx_tone("gram_low.wav", 196.0, 0.7, 0.2, 4.0)
    sfx_tone("gram_mid.wav", 329.63, 0.7, 0.2, 4.0)
    sfx_tone("gram_high.wav", 493.88, 0.7, 0.2, 4.0)
    sfx_clunk("lock_open.wav", 0.6, 140.0, 0.7)
    sfx_clunk("combo_beep.wav", 0.12, 320.0, 0.1)
    sfx_clunk("switch_click.wav", 0.16, 260.0, 0.35)
    sfx_whisper("whisper_1.wav", 2.2, 0); sfx_whisper("whisper_2.wav", 1.8, 2)
    sfx_sting("shadow_sting.wav", (740.0, 784.0, 1108.0, 1174.0), 1.8, 0.18, 1.6)
    sfx_sting("detected.wav", (440.0, 466.16, 659.25, 932.33), 1.0, 0.06, 2.6)
    sfx_sting("stinger_reveal.wav", (73.42, 110.0, 146.83, 233.08), 2.8, 0.02, 0.9)
    sfx_heartbeat(); sfx_growl("monster_growl_1.wav", 1.6, 56.0, 0); sfx_growl("monster_growl_2.wav", 1.3, 68.0, 1)
    sfx_growl("entity_roar.wav", 2.6, 44.0, 2)
    sfx_zap(); sfx_static("radio_noise.wav", 0.9); sfx_chime(); sfx_pickup()
    sfx_ui("ui_click.wav", 520.0, 780.0, 0.11)
    sfx_ui("ui_back.wav", 420.0, 300.0, 0.12)
    sfx_ui("ui_hover.wav", 900.0, 1200.0, 0.05)
    sfx_wrong(); sfx_paper(); sfx_flicker(); sfx_attack(); sfx_steam()
    sfx_stinger_mystery()
    music_menu(); music_ambient(); music_chase(); music_final(); music_ending()
    print("done")


if __name__ == "__main__":
    main()
