# Synthesises all sound effects + ambience and mixes them to sfx_bed.wav (stereo, 44.1k)
import numpy as np, wave, sys
SR = 44100; D = 68.83
rng = np.random.default_rng(7)
N = int(D * SR) + SR
bus = np.zeros((N, 2))
def env(n, a=.005, r=.2):
    t = np.arange(n) / SR; e = np.minimum(1, t / max(a, 1e-4)) * np.exp(-t / max(r, 1e-4)); return e
def lp(x, a):  # one-pole lowpass, a in (0,1) or array
    y = np.zeros_like(x); s = 0.0; aa = np.broadcast_to(a, x.shape)
    for i in range(len(x)): s += aa[i] * (x[i] - s); y[i] = s
    return y
def hp(x, a): return x - lp(x, a)
def sweep(f0, f1, n): return np.sin(2 * np.pi * np.cumsum(np.geomspace(f0, f1, n)) / SR)
def place(sig, t, g=1.0, pan=0.0):
    i = int(t * SR); sig = sig[: max(0, N - i)]
    if i < 0 or len(sig) == 0: return
    l, r = np.sqrt((1 - pan) / 2), np.sqrt((1 + pan) / 2)
    bus[i:i + len(sig), 0] += sig * g * l * 1.41; bus[i:i + len(sig), 1] += sig * g * r * 1.41
def norm(x): m = np.max(np.abs(x)) or 1; return x / m
# ---- sounds
def whoosh(d=.45, up=True):
    n = int(d * SR); x = rng.standard_normal(n); k = np.linspace(0, 1, n)
    a = (0.02 + 0.25 * (k if up else 1 - k)); y = lp(x, a); e = np.sin(np.pi * k) ** 1.5
    return norm(y * e)
def pop(f=700):
    n = int(.09 * SR); return norm(sweep(f, f * .35, n) * env(n, .001, .03))
def thud(): n = int(.6 * SR); s = sweep(140, 38, n) * env(n, .002, .16); s += lp(rng.standard_normal(n), .08) * env(n, .001, .03) * .8; return norm(s)
def stamp(): n = int(.35 * SR); s = sweep(220, 70, n) * env(n, .001, .07) + hp(rng.standard_normal(n), .3) * env(n, .001, .012) * .9; return norm(s)
def paper(d=.4):
    n = int(d * SR); x = hp(rng.standard_normal(n), .25); m = np.zeros(n)
    for _ in range(int(d * 60)): i = rng.integers(0, n - 800); m[i:i + 800] += np.exp(-np.arange(800) / 120) * rng.uniform(.3, 1)
    return norm(x * (m + .1) * np.sin(np.pi * np.linspace(0, 1, n)))
def crack():
    n = int(.5 * SR); s = np.zeros(n)
    for _ in range(9): i = rng.integers(0, n - 2000); s[i:i + 2000] += hp(rng.standard_normal(2000), .5) * np.exp(-np.arange(2000) / 150)
    return norm(s + sweep(3000, 900, n) * env(n, .001, .05) * .3)
def lick():
    n = int(.16 * SR); k = np.linspace(0, 1, n); x = rng.standard_normal(n)
    b = lp(hp(x, .12), .35) * np.sin(np.pi * k) * (1 + .6 * np.sin(2 * np.pi * 38 * k))
    return norm(b + sweep(260, 520, n) * np.sin(np.pi * k) * .35)
def ding():
    n = int(.7 * SR); t = np.arange(n) / SR
    return norm((np.sin(2 * np.pi * 1318 * t) + .5 * np.sin(2 * np.pi * 1976 * t) + .2 * np.sin(2 * np.pi * 2637 * t)) * env(n, .002, .18))
def ting(f=2093): n = int(.5 * SR); t = np.arange(n) / SR; return norm((np.sin(2 * np.pi * f * t) + .3 * np.sin(2 * np.pi * f * 2.76 * t)) * env(n, .001, .12))
def glitch():
    n = int(.25 * SR); t = np.arange(n) / SR; s = np.sign(np.sin(2 * np.pi * 180 * t)) * .5 + rng.standard_normal(n) * .3
    s = np.round(s * 4) / 4; gate = (np.floor(t * 40) % 2); return norm(s * gate * env(n, .001, .1))
def slap():
    n = int(.3 * SR); s = hp(rng.standard_normal(n), .45) * env(n, .0005, .02) * 1.2 + sweep(180, 60, n) * env(n, .001, .05)
    return norm(s)
def horn():
    n = int(.7 * SR); t = np.arange(n) / SR; f = 520 + 40 * np.sin(2 * np.pi * 7 * t); ph = np.cumsum(f) / SR
    saw = 2 * (ph % 1) - 1; s = lp(saw, .3) * np.minimum(1, t / .03) * np.exp(-np.maximum(0, t - .45) / .08); return norm(s)
def tick(): n = int(.03 * SR); return norm(hp(rng.standard_normal(n), .5) * env(n, .0003, .004))
def beep(): n = int(.12 * SR); t = np.arange(n) / SR; return norm(np.sign(np.sin(2 * np.pi * 2000 * t)) * (t < .1)) * .6
def creak():
    n = int(.8 * SR); t = np.arange(n) / SR; f = 180 + 120 * np.sin(2 * np.pi * .7 * t); ph = np.cumsum(f) / SR
    s = (2 * (ph % 1) - 1) * (0.5 + 0.5 * np.sign(np.sin(2 * np.pi * 23 * t))); return norm(lp(s, .2) * np.sin(np.pi * t / t[-1]))
def shimmer(d=1.0):
    n = int(d * SR); s = np.zeros(n)
    for j, f in enumerate([1046, 1318, 1568, 2093, 2637]):
        i = int(j * .07 * SR); m = n - i; tt = np.arange(m) / SR; s[i:] += np.sin(2 * np.pi * f * tt) * np.exp(-tt / .35)
    return norm(s)
def shh(): n = int(.7 * SR); return norm(lp(hp(rng.standard_normal(n), .4), .6) * np.sin(np.pi * np.linspace(0, 1, n)) ** .5)
def heartbeat(): n = int(.5 * SR); t = np.arange(n) / SR; s = np.sin(2 * np.pi * 55 * t) * (np.exp(-t / .05) + .7 * np.exp(-np.maximum(0, t - .18) / .05) * (t > .18)); return norm(s)
def slashs(): n = int(.35 * SR); return norm(hp(rng.standard_normal(n), .3) * env(n, .002, .06) + sweep(4000, 800, n) * env(n, .001, .05) * .4)
def drip(): n = int(.12 * SR); return norm(sweep(900, 1800, n) * env(n, .001, .03))
def boing(): n = int(.5 * SR); t = np.arange(n) / SR; f = 220 + 160 * np.sin(2 * np.pi * 9 * t) * np.exp(-t / .2); return norm(np.sin(2 * np.pi * np.cumsum(f) / SR) * env(n, .002, .2))
def sizzle(): n = int(.6 * SR); return norm(hp(rng.standard_normal(n), .6) * np.linspace(1, 0, n) * (rng.random(n) > .6))
# ---- ambience: arctic wind 0-41.9, room tone 41.9-end
n = int(41.9 * SR); x = rng.standard_normal(n); t = np.arange(n) / SR
mod = .55 + .45 * np.sin(2 * np.pi * .13 * t) * np.sin(2 * np.pi * .07 * t + 1)
wind = lp(x, .015 + .02 * mod) * mod; wind = norm(wind) * np.minimum(1, t / 1.0) * np.minimum(1, (41.9 - t) / 1.0)
place(wind, 0, .09, -.2); place(norm(lp(rng.standard_normal(n), .02)) * np.minimum(1, (41.9 - t) / 1.0), 0, .05, .3)
n2 = int((D - 41.9) * SR); t2 = np.arange(n2) / SR
room = norm(lp(rng.standard_normal(n2), .006)) * np.minimum(1, t2 / .5); place(room, 41.9, .05)
# ---- music bed: dark pad (A minor) + soft pulse
nb = int(D * SR); tb = np.arange(nb) / SR
pad = sum(np.sin(2 * np.pi * f * tb + np.sin(2 * np.pi * .1 * tb + f) * .6) for f in [55, 82.4, 110, 130.8, 164.8]) / 5
pad *= .7 + .3 * np.sin(2 * np.pi * .25 * tb)
fade = np.minimum(1, tb / 1.5) * np.minimum(1, (D - tb) / 1.5)
place(norm(pad) * fade, 0, .07)
pulse_t = np.arange(0, D, 60 / 92)
for pt in pulse_t:
    if 27.4 < pt < 38.9 or 46.9 < pt < 53.2: place(heartbeat(), pt, .16)
# ---- events
SC = [4.30, 6.0, 11.1, 13.7, 18.0, 21.3, 25.4, 27.45, 31.5, 36.2, 38.9, 41.9, 46.9, 50.95, 53.2, 58.8, 62.4, 64.9]
for i, s in enumerate(SC): place(whoosh(.42, i % 2 == 0), s - .2, .32, (-1) ** i * .4)
for s in [6.0, 13.7, 18.0, 38.9, 58.8]: place(paper(.45), s - .05, .35)
def tiles_sfx(t0, n, g=.18):
    for i in range(min(n, 8)): place(pop(600 + 90 * (i % 4)), t0 + i * .03 + .05, g, (i - 4) / 6)
E = []
def ev(t, s, g=.5, pan=0): E.append((t, s, g, pan))
for t0, n in [(.05, 7), (4.95, 11), (10.26, 10), (13.77, 5), (16.07, 7), (18.29, 7), (20.27, 5), (24.92, 11), (26.81, 5), (29.96, 5), (34.1, 8), (53.28, 8), (59.14, 12), (63.51, 8), (63.98, 8), (67.49, 3)]: tiles_sfx(t0, n)
ev(.5, whoosh(.3), .3, .5); ev(1.87, pop(500), .5); ev(2.25, slashs(), .35, -.4); ev(2.49, pop(560), .5); ev(3.0, slashs(), .35, .4)
ev(3.42, whoosh(.25), .45); ev(3.66, thud(), .9); ev(3.66, ting(2600), .25)
ev(4.6, paper(.3), .2); ev(5.52, stamp(), .8)
for k in range(28): ev(6.05 + k * .06, tick(), .25)
ev(7.7, ting(1568), .3); ev(7.3, pop(380), .5); ev(7.99, paper(.5), .25); ev(8.55, stamp(), .7); ev(10.26, shh(), .35)
ev(11.4, lp(rng.standard_normal(int(.4 * SR)), .05) * np.sin(np.pi * np.linspace(0, 1, int(.4 * SR))) * 3, .5)
ev(12.3, whoosh(.25), .4); ev(12.44, thud(), .7); ev(12.44, crack(), .55); ev(13.0, crack(), .35); ev(13.28, whoosh(.3), .3)
ev(14.04, pop(800), .4); ev(14.82, stamp(), .8); ev(14.82, ding(), .15); ev(15.0, boing(), .35); ev(16.2, pop(400), .4); ev(16.6, ting(2400), .35); ev(16.88, paper(.4), .2)
for d in [18.29, 18.96, 19.43, 19.97]: ev(d - .05, lp(rng.standard_normal(int(.3 * SR)), .06) * np.sin(np.pi * np.linspace(0, 1, int(.3 * SR))) * 3, .45); ev(d + .2, crack(), .25); ev(d + .18, pop(900), .35)
ev(20.47, shimmer(1.0), .4); ev(20.47, thud(), .4)
ev(21.98, pop(1000), .35); ev(22.78, whoosh(.22), .5); ev(22.98, thud(), .9); ev(22.98, crack(), .4)
for k in range(6): ev(23.6 + k * .2, lp(hp(rng.standard_normal(3000), .2), .4) * np.exp(-np.arange(3000) / 600), .35, .3)
ev(24.85, ting(1760), .4); ev(24.9, sizzle(), .2); ev(24.58, whoosh(.3), .25)
ev(25.49, lp(rng.standard_normal(int(1.2 * SR)), .01) * 0, 0); ev(25.6, ting(3000), .12)
for k in range(4): ev(25.8 + k * .25, lp(hp(rng.standard_normal(int(.15 * SR)), .2), .3) * np.sin(np.pi * np.linspace(0, 1, int(.15 * SR))), .45, -.3)
for k in range(6): ev(26.6 + k * .14, lp(hp(rng.standard_normal(2500), .2), .3) * np.exp(-np.arange(2500) / 500), .3, -.5)
# licks: 15 rad/s (period .42) 27.1-31.5; 16 rad/s 31.5-35.24; 30 rad/s after
def lick_times(a, b, w):
    t = a; out = []
    while t < b: out.append(t); t += 2 * np.pi / w
    return out
for lt in lick_times(27.15, 31.5, 15): ev(lt, lick(), .32, .2)
for lt in lick_times(31.55, 35.24, 16): ev(lt, lick(), .26, .2)
for lt in lick_times(35.24, 36.2, 30): ev(lt, lick(), .3, .2)
for lt in lick_times(36.3, 38.9, 30): ev(lt, lick(), .12, .2)
ev(27.52, ding(), .2); ev(27.52, thud(), .45); ev(27.87, pop(700), .4); ev(28.22, pop(500), .5)
ev(28.57, sizzle(), .3); ev(29.96, slashs(), .8); ev(29.96, thud(), .5)
for k in range(6): ev(30.1 + k * .35, drip(), .3)
ev(30.43, crack(), .3); ev(30.43, ting(2800), .3); ev(31.01, stamp(), .7)
ev(31.6, pop(400), .4); ev(31.9, slashs(), .3); ev(34.1, horn(), .55); ev(34.1, pop(900), .4); ev(35.24, whoosh(.5), .55); ev(35.24, thud(), .5)
for tt in [36.34, 36.64, 37.04]: ev(tt, stamp(), .45); ev(tt, tick(), .5)
ev(37.53, beep(), .3); ev(38.03, sweep(300, 1200, int(.35 * SR)) * env(int(.35 * SR), .3, .3), .3); ev(38.13, thud(), .5); ev(38.13, ding(), .25)
for k in range(5): ev(39.3 + k * .22, lp(hp(rng.standard_normal(3000), .2), .4) * np.exp(-np.arange(3000) / 600), .3, .4)
ev(41.33, stamp(), .8); ev(41.33, ting(2093), .25)
ev(41.95, glitch(), .35); ev(42.43, beep(), .4); ev(42.68, beep(), .4); ev(42.43, thud(), .5)
ev(43.44, paper(.6), .2); ev(45.33, pop(600), .35); ev(46.11, pop(800), .3)
for k in range(20): ev(47.1 + k * .042, tick(), .3)
ev(47.95, ding(), .35); ev(48.38, creak(), .4, -.6); ev(48.93, heartbeat(), .3)
ev(50.1, thud(), .6); ev(50.1, glitch(), .3); ev(50.45, whoosh(.4), .45, -.5); ev(50.85, slap(), 1.0); ev(50.85, boing(), .35)
for k, tt in enumerate([51.05, 51.16, 51.4, 51.63]): ev(tt, ding(), .32, (k - 1.5) / 2); ev(tt, pop(600 + 100 * k), .3)
ev(51.2, glitch(), .2); ev(52.22, shimmer(1.2), .45); ev(52.69, ting(2637), .3)
for k in range(5): ev(53.4 + k * .35 + .3, drip(), .4)
ev(54.9, stamp(), .7)
for tt in [56.23, 57.09, 57.87]: ev(tt, whoosh(.5), .4, .6); ev(tt, pop(500), .35)
ev(58.1, paper(.7), .45)
ev(60.68, boing(), .25); ev(61.12, thud(), .7); ev(61.53, stamp(), .5)
for k in range(5): ev(61.0 + k * .16, lp(hp(rng.standard_normal(2500), .2), .3) * np.exp(-np.arange(2500) / 500), .3, -.4)
ev(62.47, shh(), .2); ev(63.05, pop(350), .3); ev(63.98, thud(), .55); ev(64.0, glitch(), .25)
ev(65.12, paper(.4), .15); ev(67.49, pop(500), .5); ev(67.75, thud(), .5); ev(67.75, ting(1568), .3); ev(67.9, boing(), .25)
for t0, s, g, p in E:
    if g > 0: place(np.asarray(s, float), t0, g, p)
# master
out = bus[: int(D * SR)]
out = np.tanh(out * 1.2) / np.tanh(1.2)
pk = np.max(np.abs(out)); out = out / pk * .7
w = wave.open(sys.argv[1], "wb"); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
w.writeframes((out * 32767).astype(np.int16).tobytes()); w.close(); print("sfx ok", pk)
