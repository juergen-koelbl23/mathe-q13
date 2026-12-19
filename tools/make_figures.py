"""Erzeugt die SVG-Grafiken für die Aufgaben (Ausgabe: Q13/img/).

Aufruf aus dem Projektordner:  python tools/make_figures.py
Keine externen Bibliotheken nötig.
"""
import math
import os
from statistics import NormalDist

OUT = os.path.join(os.path.dirname(__file__), "..", "Q13", "img")
os.makedirs(OUT, exist_ok=True)

BLUE, RED, GREEN, ORANGE, GRAY = "#1f5fbf", "#c62828", "#2e7d32", "#e8a33d", "#888"


def fmt(v):
    """Zahl mit deutschem Dezimalkomma, ohne überflüssige Nullen."""
    s = f"{v:.2f}".rstrip("0").rstrip(".")
    return s.replace(".", ",").replace("-", "−")


class Plot:
    def __init__(self, xmin, xmax, ymin, ymax, w=520, h=320, xstep=1, ystep=1,
                 xlabel="x", ylabel="y", ticks=True, yaxis_x=None):
        self.xmin, self.xmax, self.ymin, self.ymax = xmin, xmax, ymin, ymax
        self.w, self.h, self.m = w, h, 34
        self.xstep, self.ystep, self.xlabel, self.ylabel = xstep, ystep, xlabel, ylabel
        self.ticks = ticks
        self.yaxis_x = yaxis_x
        self.el = []
        self.top = []  # Elemente ohne Clipping (Beschriftungen)
        self._axes()

    def sx(self, x):
        return self.m + (x - self.xmin) / (self.xmax - self.xmin) * (self.w - 2 * self.m)

    def sy(self, y):
        return self.h - self.m - (y - self.ymin) / (self.ymax - self.ymin) * (self.h - 2 * self.m)

    def _range(self, a, b, step):
        k = math.ceil(a / step - 1e-9)
        while k * step <= b + 1e-9:
            yield round(k * step, 10)
            k += 1

    def _axes(self):
        g = []
        for x in self._range(self.xmin, self.xmax, self.xstep):
            g.append(f'<line x1="{self.sx(x):.1f}" y1="{self.sy(self.ymin):.1f}" x2="{self.sx(x):.1f}" '
                     f'y2="{self.sy(self.ymax):.1f}" stroke="#e6e6e6"/>')
        for y in self._range(self.ymin, self.ymax, self.ystep):
            g.append(f'<line x1="{self.sx(self.xmin):.1f}" y1="{self.sy(y):.1f}" x2="{self.sx(self.xmax):.1f}" '
                     f'y2="{self.sy(y):.1f}" stroke="#e6e6e6"/>')
        y0 = min(max(0, self.ymin), self.ymax)
        x0 = min(max(0, self.xmin), self.xmax) if self.yaxis_x is None else self.yaxis_x
        X0, Y0 = self.sx(x0), self.sy(y0)
        g.append(f'<line x1="{self.sx(self.xmin)-8:.1f}" y1="{Y0:.1f}" x2="{self.sx(self.xmax)+12:.1f}" y2="{Y0:.1f}" '
                 f'stroke="#333" stroke-width="1.3" marker-end="url(#arr)"/>')
        g.append(f'<line x1="{X0:.1f}" y1="{self.sy(self.ymin)+8:.1f}" x2="{X0:.1f}" y2="{self.sy(self.ymax)-12:.1f}" '
                 f'stroke="#333" stroke-width="1.3" marker-end="url(#arr)"/>')
        g.append(f'<text x="{self.sx(self.xmax)+10:.1f}" y="{Y0+16:.1f}" class="lab">{self.xlabel}</text>')
        g.append(f'<text x="{X0+8:.1f}" y="{self.sy(self.ymax)-6:.1f}" class="lab">{self.ylabel}</text>')
        if self.ticks:
            for x in self._range(self.xmin, self.xmax, self.xstep):
                if abs(x - x0) > 1e-9:
                    g.append(f'<text x="{self.sx(x):.1f}" y="{Y0+15:.1f}" class="tick" text-anchor="middle">{fmt(x)}</text>')
            for y in self._range(self.ymin, self.ymax, self.ystep):
                if abs(y - y0) > 1e-9:
                    g.append(f'<text x="{X0-5:.1f}" y="{self.sy(y)+4:.1f}" class="tick" text-anchor="end">{fmt(y)}</text>')
        self.axes = g

    # ---- Zeichenelemente -------------------------------------------------
    def curve(self, f, a=None, b=None, color=BLUE, width=2.5, dash=None, n=500):
        a = self.xmin if a is None else a
        b = self.xmax if b is None else b
        pts = []
        for i in range(n + 1):
            x = a + (b - a) * i / n
            y = f(x)
            y = max(min(y, self.ymax + 50), self.ymin - 50)
            pts.append(f"{self.sx(x):.1f},{self.sy(y):.1f}")
        d = f' stroke-dasharray="{dash}"' if dash else ""
        self.el.append(f'<polyline points="{" ".join(pts)}" fill="none" stroke="{color}" stroke-width="{width}"{d}/>')

    def fill(self, f, a, b, g=lambda x: 0, color=BLUE, opacity=0.2, n=300):
        up = [(a + (b - a) * i / n) for i in range(n + 1)]
        pts = [f"{self.sx(x):.1f},{self.sy(f(x)):.1f}" for x in up]
        pts += [f"{self.sx(x):.1f},{self.sy(g(x)):.1f}" for x in reversed(up)]
        self.el.append(f'<polygon points="{" ".join(pts)}" fill="{color}" fill-opacity="{opacity}" stroke="none"/>')

    def bar(self, x, height, width=1, color=BLUE, opacity=0.55):
        X1, X2 = self.sx(x - width / 2), self.sx(x + width / 2)
        Y1, Y0 = self.sy(height), self.sy(0)
        self.el.append(f'<rect x="{X1:.1f}" y="{Y1:.1f}" width="{X2-X1:.1f}" height="{Y0-Y1:.1f}" '
                       f'fill="{color}" fill-opacity="{opacity}" stroke="{color}"/>')

    def seg(self, x1, y1, x2, y2, color=GRAY, width=1.5, dash=None):
        d = f' stroke-dasharray="{dash}"' if dash else ""
        self.el.append(f'<line x1="{self.sx(x1):.1f}" y1="{self.sy(y1):.1f}" x2="{self.sx(x2):.1f}" '
                       f'y2="{self.sy(y2):.1f}" stroke="{color}" stroke-width="{width}"{d}/>')

    def dot(self, x, y, color=RED, r=4, hollow=False):
        fillc = "#fff" if hollow else color
        self.top.append(f'<circle cx="{self.sx(x):.1f}" cy="{self.sy(y):.1f}" r="{r}" fill="{fillc}" '
                        f'stroke="{color}" stroke-width="1.8"/>')

    def text(self, x, y, s, color="#222", anchor="start", dx=0, dy=0, size=13):
        self.top.append(f'<text x="{self.sx(x)+dx:.1f}" y="{self.sy(y)+dy:.1f}" fill="{color}" '
                        f'font-size="{size}" text-anchor="{anchor}">{s}</text>')

    def save(self, name):
        W, H, m = self.w, self.h, self.m
        clip = (f'<clipPath id="c"><rect x="{m}" y="{m}" width="{W-2*m}" height="{H-2*m}"/></clipPath>')
        svg = (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W+20} {H}" width="{W+20}" height="{H}" '
               f'font-family="Segoe UI, Arial, sans-serif">'
               f'<defs><marker id="arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" '
               f'orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#333"/></marker>{clip}</defs>'
               f'<style>.tick{{font-size:11px;fill:#555}} .lab{{font-size:14px;font-style:italic;fill:#222}}</style>'
               f'<rect width="100%" height="100%" fill="#fff"/>'
               + "".join(self.axes)
               + f'<g clip-path="url(#c)">' + "".join(self.el) + "</g>"
               + "".join(self.top) + "</svg>")
        with open(os.path.join(OUT, name), "w", encoding="utf-8") as fh:
            fh.write(svg)
        print("geschrieben:", name)


# ======================= I Integral =======================================
f = lambda x: x**2 - 4*x + 3
I0 = lambda x: x * (x - 3)**2 / 3

p = Plot(-0.5, 4.5, -1.5, 4, xstep=0.5, ystep=1)
p.curve(f, color=BLUE)
p.text(4.05, 3.3, "G<tspan font-size='10' dy='3'>f</tspan>", BLUE)
p.save("I_integralfunktion_aufgabe.svg")

p = Plot(-0.5, 4.5, -2.2, 4, xstep=0.5, ystep=1)
p.curve(f, color=GRAY, width=1.6, dash="6 4")
p.curve(I0, color=RED)
p.dot(1, 4/3); p.text(1, 4/3, "H(1 | 4/3)", RED, "middle", dy=-10)
p.dot(3, 0);   p.text(3, 0, "T(3 | 0)", RED, "start", dx=8, dy=-8)
p.dot(2, 2/3); p.text(2, 2/3, "W(2 | 2/3)", RED, "start", dx=8, dy=-4)
p.text(4.05, 3.3, "G<tspan font-size='10' dy='3'>f</tspan>", GRAY)
p.text(4.2, 2.5, "G<tspan font-size='10' dy='3'>I₀</tspan>", RED)
p.save("I_integralfunktion_loesung.svg")

g = lambda x: 1.5 + 0.6*x - 0.07*x**2
p = Plot(0, 7, 0, 3.5, xstep=1, ystep=1, ticks=False)
p.fill(g, 1, 4, color=BLUE, opacity=0.18)
p.fill(lambda x: g(4), 4, 4.6, color=ORANGE, opacity=0.6)
p.fill(g, 4, 4.6, color=ORANGE, opacity=0.25)
p.curve(g, color=BLUE)
for xv in (1, 4, 4.6):
    p.seg(xv, 0, xv, g(xv), GRAY, 1, "4 3")
p.text(1, 0, "a", "#222", "middle", dy=16)
p.text(4, 0, "x", "#222", "middle", dy=16)
p.text(4.6, 0, "x+h", "#222", "start", dx=2, dy=16)
p.text(2.5, 1.0, "I<tspan font-size='10' dy='3'>a</tspan><tspan dy='-3'>(x)</tspan>", BLUE, "middle")
p.text(4.3, g(4) + 0.15, "≈ f(x)·h", "#9a5b00", "middle", dy=-6)
p.text(6.3, g(6.3) + 0.2, "G<tspan font-size='10' dy='3'>f</tspan>", BLUE)
p.save("I_hauptsatz_streifen.svg")

# ======================= II Normalverteilung ==============================
probs = [1/16, 4/16, 6/16, 4/16, 1/16]
p = Plot(-0.8, 4.8, 0, 0.45, xstep=1, ystep=0.1, xlabel="k", ylabel="P(X = k)", yaxis_x=-0.8)
for k, pk in enumerate(probs):
    p.bar(k, pk)
    p.text(k, pk, f"{round(pk*16)}/16", "#222", "middle", dy=-6, size=12)
p.save("II_histogramm_binomial.svg")

cum = [sum(probs[:k+1]) for k in range(5)]
p = Plot(-1.5, 5.5, 0, 1.1, xstep=1, ystep=0.25, xlabel="x", ylabel="F(x)")
p.seg(-1.5, 0, 0, 0, BLUE, 2.5)
for k in range(5):
    p.seg(k, cum[k], k + 1 if k < 4 else 5.5, cum[k], BLUE, 2.5)
    p.dot(k, cum[k], BLUE)
    p.dot(k, cum[k-1] if k else 0, BLUE, hollow=True)
    p.text(k, cum[k], f"{round(cum[k]*16)}/16", BLUE, "start", dx=6, dy=-6, size=12)
p.save("II_verteilungsfunktion_diskret.svg")

p = Plot(-0.5, 2.6, 0, 1.15, xstep=0.5, ystep=0.25, ylabel="")
dens = lambda x: x/2 if 0 <= x <= 2 else 0
Fst = lambda x: 0 if x < 0 else (x*x/4 if x <= 2 else 1)
p.fill(dens, 0.5, 1.5, color=BLUE, opacity=0.2)
p.seg(-0.5, 0, 0, 0, BLUE, 2.5); p.seg(0, 0, 2, 1, BLUE, 2.5); p.seg(2, 1, 2, 0, BLUE, 1.2, "4 3")
p.seg(2, 0, 2.6, 0, BLUE, 2.5)
p.curve(Fst, color=RED)
p.text(0.45, 0.4, "f (Dichte)", BLUE, "middle")
p.text(2.05, 1.04, "F (Verteilungsfunktion)", RED, "start", dx=-80, dy=-6)
p.text(1, 0.03, "P(0,5 ≤ X ≤ 1,5)", BLUE, "middle", size=11)
p.save("II_stetig_dichte_verteilung.svg")

n, pp = 50, 0.4
mu, sg = n*pp, math.sqrt(n*pp*(1-pp))
p = Plot(5, 35, 0, 0.13, xstep=5, ystep=0.02, xlabel="k", ylabel="")
for k in range(5, 36):
    p.bar(k, math.comb(n, k) * pp**k * (1-pp)**(n-k), color=BLUE, opacity=0.4)
p.curve(NormalDist(mu, sg).pdf, color=RED)
p.text(27, 0.10, "Glockenkurve", RED)
p.text(27, 0.085, "μ = 20, σ ≈ 3,46", RED, size=12)
p.save("II_histogramm_glocke.svg")

p = Plot(30, 70, 0, 0.09, xstep=5, ystep=0.02, ylabel="")
p.curve(NormalDist(50, 5).pdf, color=BLUE)
p.save("II_glocke_ablesen.svg")

Phi = NormalDist().cdf
p = Plot(-3.5, 3.5, 0, 1.1, xstep=1, ystep=0.25, xlabel="z", ylabel="Φ(z)")
p.curve(Phi, color=RED)
p.seg(-3.5, 0.5, 0, 0.5, GRAY, 1.2, "4 3"); p.dot(0, 0.5)
p.seg(1, 0, 1, Phi(1), GRAY, 1.2, "4 3"); p.seg(-3.5, Phi(1), 1, Phi(1), GRAY, 1.2, "4 3"); p.dot(1, Phi(1))
p.seg(-1, 0, -1, Phi(-1), GRAY, 1.2, "4 3"); p.dot(-1, Phi(-1))
p.text(1, Phi(1), "(1 | 0,841)", RED, "start", dx=8, dy=12)
p.text(-1, Phi(-1), "(−1 | 0,159)", RED, "start", dx=8, dy=4)
p.text(0, 0.5, "(0 | 0,5)", RED, "start", dx=8, dy=14)
p.save("II_phi.svg")

# ======================= III Geometrie (Schrägbild) =======================
def proj(x1, x2, x3, s=22, ox=110, oy=200):
    k = 0.5 * math.sqrt(0.5)
    return ox + s * (x2 - k * x1), oy - s * (x3 - k * x1)

A, B, C, D, S = (0, 0, 0), (8, 0, 0), (8, 8, 0), (0, 8, 0), (4, 4, 6)
lines = []
def L(P, Q, dash=False, color="#222", w=2):
    (x1, y1), (x2, y2) = proj(*P), proj(*Q)
    d = ' stroke-dasharray="6 4"' if dash else ""
    lines.append(f'<line x1="{x1:.1f}" y1="{y1:.1f}" x2="{x2:.1f}" y2="{y2:.1f}" stroke="{color}" stroke-width="{w}"{d}/>')
# Achsen
for P, Q, lab in [((0, 0, 0), (11.5, 0, 0), "x₁"), ((0, 0, 0), (0, 11, 0), "x₂"), ((0, 0, 0), (0, 0, 8.5), "x₃")]:
    (x1, y1), (x2, y2) = proj(*P), proj(*Q)
    lines.append(f'<line x1="{x1:.1f}" y1="{y1:.1f}" x2="{x2:.1f}" y2="{y2:.1f}" stroke="#999" '
                 f'stroke-width="1.2" marker-end="url(#arr)"/>')
    lines.append(f'<text x="{x2+6:.1f}" y="{y2+4:.1f}" font-style="italic" fill="#555">{lab}</text>')
L(A, B, True); L(A, D, True); L(A, S, True)
L(B, C); L(C, D); L(B, S); L(C, S); L(D, S)
(fx, fy) = proj(4, 4, 0)
L((4, 4, 0), S, True, GRAY, 1.2)
labels = []
for name, P, dx, dy in [("A", A, -16, 6), ("B", B, -14, 16), ("C", C, 6, 16), ("D", D, 6, -6), ("S", S, 6, -6)]:
    x, y = proj(*P)
    labels.append(f'<circle cx="{x:.1f}" cy="{y:.1f}" r="3.5" fill="{RED}"/>'
                  f'<text x="{x+dx:.1f}" y="{y+dy:.1f}" font-weight="600">{name}</text>')
labels.append(f'<text x="{fx+5:.1f}" y="{fy-50:.1f}" fill="#777" font-size="12">h = 6</text>')
svg = ('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 300" width="420" height="300" '
       'font-family="Segoe UI, Arial, sans-serif" font-size="14">'
       '<defs><marker id="arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">'
       '<path d="M0,0 L10,5 L0,10 z" fill="#999"/></marker></defs><rect width="100%" height="100%" fill="#fff"/>'
       + "".join(lines) + "".join(labels) + "</svg>")
with open(os.path.join(OUT, "III_pyramide.svg"), "w", encoding="utf-8") as fh:
    fh.write(svg)
print("geschrieben: III_pyramide.svg")

# ======================= IV Anwendungen ===================================
h = lambda x: x * math.exp(-x)
p = Plot(-0.6, 7, -1, 0.5, xstep=1, ystep=0.25)
p.fill(h, 0, 7, color=BLUE, opacity=0.15)
p.curve(h, color=BLUE)
p.dot(1, 1/math.e); p.text(1, 1/math.e, "H(1 | 1/e)", RED, "middle", dy=-10)
p.dot(2, 2/math.e**2); p.text(2, 2/math.e**2, "W(2 | 2/e²)", RED, "start", dx=8, dy=-4)
p.text(2.2, 0.03, "A = 1", BLUE, "middle")
p.save("IV_x_exp.svg")

p = Plot(-2.5, 2.5, -4, 4, xstep=0.5, ystep=1)
for a, col in [(1, GREEN), (2, BLUE), (4, RED)]:
    p.curve(lambda x, a=a: x**3 - a*x, color=col)
p.text(1.75, -2.4, "a = 1", GREEN); p.text(1.75, -3.0, "a = 2", BLUE); p.text(1.75, -3.6, "a = 4", RED)
p.save("IV_schar.svg")

c = lambda t: 10 * t * math.exp(-0.5 * t)
p = Plot(0, 12, 0, 8.5, xstep=1, ystep=1, xlabel="t in h", ylabel="c in mg/l")
p.seg(0, 5, 12, 5, GRAY, 1.3, "6 4"); p.text(11.9, 5, "Wirkschwelle 5 mg/l", "#555", "end", dy=-6, size=12)
p.curve(c, color=BLUE)
p.dot(2, c(2)); p.text(2, c(2), "Maximum", RED, "start", dx=8, dy=-6)
p.dot(4, c(4), ORANGE); p.text(4, c(4), "stärkste Abnahme", "#9a5b00", "start", dx=8, dy=-4)
p.save("IV_konzentration.svg")
