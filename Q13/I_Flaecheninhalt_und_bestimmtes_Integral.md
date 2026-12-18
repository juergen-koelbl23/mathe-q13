# I Flächeninhalt und bestimmtes Integral

---

## 1 Das bestimmte Integral

**Aufgabe 1.1**
Gegeben ist $f(x) = x^2$ auf dem Intervall $[0;2]$.
a) Berechne die Untersumme $U_4$ und die Obersumme $O_4$ (4 gleich breite Streifen).
b) Gib den exakten Flächeninhalt an und vergleiche.

**Lösung**
**Idee:** Die Fläche unter einer Kurve kann man nicht direkt mit Rechteck- oder Dreiecksformeln berechnen. Man nähert sie daher durch schmale **Rechtecke** an:
- **Untersumme $U_n$:** Die Rechteckhöhe ist der kleinste Funktionswert im Streifen → Rechtecke liegen unter dem Graphen → Wert ist zu klein.
- **Obersumme $O_n$:** Die Rechteckhöhe ist der größte Funktionswert im Streifen → Rechtecke ragen über den Graphen → Wert ist zu groß.

Die gesuchte Fläche liegt immer dazwischen. Je mehr Streifen, desto genauer. Der gemeinsame Grenzwert für $n\to\infty$ heißt **bestimmtes Integral** $\int_a^b f(x)\,dx$.

a) Streifenbreite $\Delta x = \dfrac{2 - 0}{4} = 0{,}5$, Teilungspunkte $0;\ 0{,}5;\ 1;\ 1{,}5;\ 2$.
Da $f(x) = x^2$ auf $[0;2]$ **steigt**, liegt der kleinste Wert jedes Streifens am linken Rand, der größte am rechten.
Funktionswerte: $f(0) = 0$, $f(0{,}5) = 0{,}25$, $f(1) = 1$, $f(1{,}5) = 2{,}25$, $f(2) = 4$

$U_4 = 0{,}5\cdot\big(f(0) + f(0{,}5) + f(1) + f(1{,}5)\big) = 0{,}5\cdot(0 + 0{,}25 + 1 + 2{,}25) = 1{,}75$
$O_4 = 0{,}5\cdot\big(f(0{,}5) + f(1) + f(1{,}5) + f(2)\big) = 0{,}5\cdot(0{,}25 + 1 + 2{,}25 + 4) = 3{,}75$
(Breite mal Höhe für jedes Rechteck, die gemeinsame Breite $0{,}5$ ausgeklammert.)

b) Mit dem Hauptsatz (siehe Abschnitt 3): $\displaystyle\int_0^2 x^2\,dx = \left[\tfrac13x^3\right]_0^2 = \tfrac83 - 0 = \tfrac83 \approx 2{,}67$
Es gilt $U_4 = 1{,}75 < 2{,}67 < 3{,}75 = O_4$ ✓. Bei 4 Streifen ist die Abweichung noch groß; mit $n = 100$ Streifen läge man schon sehr nahe an $\tfrac83$.

---

## 2 Das bestimmte Integral als Flächenbilanz und die Integralfunktion

**Aufgabe 2.1**
Gegeben ist $f(x) = x - 1$.
a) Berechne $\displaystyle\int_0^3 f(x)\,dx$ und deute das Ergebnis geometrisch.
b) Bestimme die Integralfunktion $I_0(x) = \displaystyle\int_0^x f(t)\,dt$ und ihre Nullstellen. Deute sie.

**Lösung**
**Idee „Flächenbilanz“:** Das Integral zählt Flächen **oberhalb** der x-Achse positiv und Flächen **unterhalb** negativ. Es ist also eine Bilanz (wie Einnahmen minus Ausgaben), nicht unbedingt der Flächeninhalt.

a) $\displaystyle\int_0^3 (x-1)\,dx = \left[\tfrac12x^2 - x\right]_0^3 = \left(\tfrac92 - 3\right) - 0 = 1{,}5$
Geometrische Kontrolle: Der Graph ist eine Gerade mit Nullstelle $x = 1$.
- Von 0 bis 1: Dreieck **unterhalb** der x-Achse mit Grundseite 1 und Höhe 1 → Fläche $\tfrac12$, zählt als $-\tfrac12$.
- Von 1 bis 3: Dreieck **oberhalb** mit Grundseite 2 und Höhe 2 → Fläche $2$, zählt als $+2$.
Bilanz: $2 - 0{,}5 = 1{,}5$ ✓ (Der tatsächliche Flächeninhalt wäre $2 + 0{,}5 = 2{,}5$.)

b) **Integralfunktion:** Die untere Grenze ist fest (hier 0), die obere Grenze $x$ ist variabel. $I_0(x)$ gibt also für jedes $x$ die Flächenbilanz von 0 bis $x$ an. (Die Integrationsvariable heißt $t$, damit sie nicht mit der Grenze $x$ verwechselt wird.)
$I_0(x) = \left[\tfrac12t^2 - t\right]_0^x = \tfrac12x^2 - x$
Nullstellen: $\tfrac12x^2 - x = x\left(\tfrac12x - 1\right) = 0 \Rightarrow x = 0 \ \lor\ x = 2$
Deutung:
- $x = 0$: Jede Integralfunktion $I_a$ hat bei der unteren Grenze $a$ eine Nullstelle (Integral über ein Intervall der Breite 0).
- $x = 2$: Die negative Fläche von 0 bis 1 ($-\tfrac12$) und die positive Fläche von 1 bis 2 ($+\tfrac12$) heben sich genau auf.

---

## 3 Der Hauptsatz der Differential- und Integralrechnung

**Aufgabe 3.1**
Berechne $\displaystyle\int_1^3 (3x^2 - 2x + 1)\,dx$.

**Lösung**
**Der Hauptsatz** verbindet Ableiten und Integrieren. Er besagt:
1. Die Integralfunktion ist eine Stammfunktion: $I_a'(x) = f(x)$.
2. Daraus folgt die Rechenregel: Ist $F$ **irgendeine** Stammfunktion von $f$ (also $F' = f$), dann gilt
$$\int_a^b f(x)\,dx = \big[F(x)\big]_a^b = F(b) - F(a)$$
Statt mühsam Ober- und Untersummen zu berechnen, sucht man also eine Funktion, deren Ableitung $f$ ist.

Schritt 1 – Stammfunktion (Potenzregel rückwärts: Exponent um 1 erhöhen, durch den neuen Exponenten teilen):
$3x^2 \to x^3$, $\ -2x \to -x^2$, $\ 1 \to x$, also $F(x) = x^3 - x^2 + x$
(Kontrolle durch Ableiten: $F'(x) = 3x^2 - 2x + 1$ ✓)
Schritt 2 – Grenzen einsetzen, „obere minus untere“:
$F(3) = 27 - 9 + 3 = 21$, $F(1) = 1 - 1 + 1 = 1$
$\displaystyle\int_1^3 (3x^2 - 2x + 1)\,dx = 21 - 1 = 20$
(Eine Konstante $+C$ ist unnötig – sie fällt bei $F(b) - F(a)$ immer weg.)

**Aufgabe 3.2**
Gegeben ist $F(x) = \displaystyle\int_2^x \sqrt{t^2 + 5}\,dt$. Bestimme $F(2)$ und $F'(2)$.

**Lösung**
**Idee:** Für $\sqrt{t^2+5}$ findet man mit Schulmitteln keine Stammfunktion. Trotzdem lässt sich die Ableitung sofort angeben – genau das ist Teil 1 des Hauptsatzes.
$F(2) = \displaystyle\int_2^2 \sqrt{t^2+5}\,dt = 0$, da obere und untere Grenze gleich sind (Streifen der Breite 0).
Hauptsatz: Die Ableitung einer Integralfunktion ist der Integrand an der oberen Grenze:
$F'(x) = \sqrt{x^2 + 5}$, also $F'(2) = \sqrt{4 + 5} = 3$
Bedeutung: Der Graph von $F$ verläuft durch $(2\,|\,0)$ und hat dort die Steigung 3.

---

## 4 Stammfunktionen und Integrale

**Aufgabe 4.1** Bestimme jeweils eine Stammfunktion.
a) $f(x) = 4x^3 - 6x + 2$  b) $f(x) = \dfrac{1}{x^2}$  c) $f(x) = e^{2x} + \cos x$  d) $f(x) = \dfrac{1}{x}$ ($x>0$)  e) $f(x) = (2x+1)^4$

**Lösung**
**Grundgedanke:** Eine Stammfunktion $F$ ist eine Funktion mit $F' = f$. Man „denkt die Ableitungsregeln rückwärts“. Jede Lösung lässt sich durch **Ableiten kontrollieren**.

Wichtige Regeln:
| $f(x)$ | $F(x)$ | Bemerkung |
|---|---|---|
| $x^n$ ($n\ne-1$) | $\dfrac{1}{n+1}x^{n+1}$ | Exponent +1, durch neuen Exponenten teilen |
| $\dfrac1x$ | $\ln\lvert x\rvert$ | der Sonderfall $n = -1$ |
| $e^x$ | $e^x$ | |
| $\sin x$ / $\cos x$ | $-\cos x$ / $\sin x$ | |
| $g(ax+b)$ | $\dfrac1a G(ax+b)$ | lineare Verkettung: durch innere Ableitung $a$ teilen |

a) Summandenweise mit Potenzregel: $4x^3 \to x^4$, $\ -6x \to -3x^2$, $\ 2 \to 2x$
$F(x) = x^4 - 3x^2 + 2x$ (Kontrolle: $F'(x) = 4x^3 - 6x + 2$ ✓)

b) Erst als Potenz schreiben: $\dfrac1{x^2} = x^{-2}$. Potenzregel mit $n = -2$: $\dfrac{1}{-1}x^{-1}$
$F(x) = -\dfrac1x$ (Kontrolle: $\left(-x^{-1}\right)' = x^{-2}$ ✓)

c) $e^{2x}$ ist eine lineare Verkettung mit innerer Ableitung 2 → durch 2 teilen. $\cos x$ ist die Ableitung von $\sin x$.
$F(x) = \tfrac12e^{2x} + \sin x$ (Kontrolle: $\tfrac12\cdot e^{2x}\cdot2 + \cos x$ ✓)

d) Hier versagt die Potenzregel ($n = -1$ würde durch 0 teilen). Man muss wissen: $(\ln x)' = \tfrac1x$.
$F(x) = \ln x$

e) Ausmultiplizieren wäre mühsam. Besser: lineare Verkettung, äußere Funktion $u^4 \to \tfrac15u^5$, innere Ableitung 2.
$F(x) = \dfrac15\cdot\dfrac12\cdot(2x+1)^5 = \dfrac{(2x+1)^5}{10}$ (Kontrolle mit Kettenregel: $\tfrac{5(2x+1)^4\cdot2}{10} = (2x+1)^4$ ✓)

**Aufgabe 4.2**
Bestimme die Stammfunktion von $f(x) = 2x + 3$, deren Graph durch $P(1\,|\,5)$ verläuft.

**Lösung**
**Idee:** Eine Funktion hat unendlich viele Stammfunktionen, die sich nur um eine Konstante $C$ unterscheiden (Konstanten fallen beim Ableiten weg). Ihre Graphen sind in y-Richtung verschoben. Die Bedingung „durch $P$“ legt genau eine davon fest.
$F(x) = x^2 + 3x + C$
Punkt einsetzen: $F(1) = 1 + 3 + C = 5 \Rightarrow C = 1$
$F(x) = x^2 + 3x + 1$

---

## 5 Flächeninhaltsberechnungen mit dem Integral

**Aufgabe 5.1**
Berechne den Inhalt der Fläche, die der Graph von $f(x) = x^2 - 4$ mit der x-Achse einschließt.

**Lösung**
**Vorgehen:**
1. Nullstellen bestimmen – sie sind die Integrationsgrenzen (und mögliche Vorzeichenwechsel).
2. Zwischen benachbarten Nullstellen integrieren.
3. Beträge der Teilintegrale addieren (Flächen sind nie negativ).

1. $x^2 - 4 = 0 \Rightarrow x = -2 \ \lor\ x = 2$
2. $\displaystyle\int_{-2}^{2} (x^2 - 4)\,dx = \left[\tfrac13x^3 - 4x\right]_{-2}^{2} = \left(\tfrac83 - 8\right) - \left(-\tfrac83 + 8\right) = -\tfrac{16}{3} - \tfrac{16}{3} = -\tfrac{32}{3}$
3. Das negative Vorzeichen zeigt: Die Fläche liegt unterhalb der x-Achse (nach oben geöffnete Parabel mit Scheitel bei $(0\,|\,-4)$).
$A = \left|-\tfrac{32}{3}\right| = \tfrac{32}{3} \approx 10{,}67$ FE

**Aufgabe 5.2**
Berechne $\displaystyle\int_{-1}^{1} (x^3 - x)\,dx$ sowie den Inhalt der Fläche zwischen Graph und x-Achse auf $[-1;1]$.

**Lösung**
**Diese Aufgabe zeigt den wichtigsten Unterschied:** Integral = Flächen**bilanz**, Flächeninhalt = Summe der **Beträge**.

Integral: $\left[\tfrac14x^4 - \tfrac12x^2\right]_{-1}^{1} = \left(\tfrac14 - \tfrac12\right) - \left(\tfrac14 - \tfrac12\right) = 0$
Das Ergebnis 0 bedeutet nicht, dass keine Fläche da ist! Der Graph ist punktsymmetrisch zum Ursprung; die Fläche oberhalb und die unterhalb sind gleich groß und heben sich in der Bilanz auf.

Fläche: Nullstellen $x^3 - x = x(x-1)(x+1) = 0 \Rightarrow x \in \{-1;\ 0;\ 1\}$ → zwei Teilflächen:
$\displaystyle\int_{-1}^{0}(x^3 - x)\,dx = 0 - \left(\tfrac14 - \tfrac12\right) = \tfrac14$ (oberhalb)
$\displaystyle\int_{0}^{1}(x^3 - x)\,dx = \left(\tfrac14 - \tfrac12\right) - 0 = -\tfrac14$ (unterhalb)
$A = \tfrac14 + \left|-\tfrac14\right| = \tfrac12$ FE

**Aufgabe 5.3 (Fläche zwischen zwei Graphen)**
Berechne die Fläche zwischen $f(x) = x^2$ und $g(x) = x + 2$.

**Lösung**
**Idee:** Die Fläche zwischen zwei Graphen ist das Integral der **Differenz** „oberer minus unterer Graph“. Wo die Graphen relativ zur x-Achse liegen, spielt dabei keine Rolle – nur die Schnittstellen zählen.

1. Schnittstellen (= Grenzen): $x^2 = x + 2 \Leftrightarrow x^2 - x - 2 = 0 \Leftrightarrow (x-2)(x+1) = 0 \Rightarrow x = -1 \ \lor\ x = 2$
2. Wer liegt oben? Testwert $x = 0$: $g(0) = 2 > f(0) = 0$ → die Gerade liegt oben.
3. $A = \displaystyle\int_{-1}^{2} \big(g(x) - f(x)\big)\,dx = \int_{-1}^{2} (x + 2 - x^2)\,dx = \left[\tfrac12x^2 + 2x - \tfrac13x^3\right]_{-1}^{2}$
Obere Grenze: $2 + 4 - \tfrac83 = \tfrac{10}{3}$; untere Grenze: $\tfrac12 - 2 + \tfrac13 = -\tfrac76$
$A = \tfrac{10}{3} - \left(-\tfrac76\right) = \tfrac{20}{6} + \tfrac76 = \tfrac{27}{6} = 4{,}5$ FE
(Hätte man versehentlich $f - g$ integriert, käme $-4{,}5$ heraus – der Betrag stimmt trotzdem.)

---

## 6 Uneigentliche Integrale

**Aufgabe 6.1** Untersuche, ob die Integrale existieren, und berechne sie gegebenenfalls.
a) $\displaystyle\int_1^\infty \frac{1}{x^2}\,dx$  b) $\displaystyle\int_1^\infty \frac{1}{x}\,dx$  c) $\displaystyle\int_0^1 \frac{1}{\sqrt{x}}\,dx$  d) $\displaystyle\int_0^\infty e^{-x}\,dx$

**Lösung**
**Idee:** „Uneigentlich“ heißt, dass eine Grenze unendlich ist (a, b, d) oder der Integrand an einer Grenze nicht definiert ist und dort gegen unendlich geht (c). Man kann dann nicht direkt einsetzen.
**Vorgehen:** Die problematische Grenze durch eine Variable ($b$ bzw. $a$) ersetzen, normal integrieren und dann den **Grenzwert** bilden. Ist er endlich, „existiert“ das Integral (konvergent), sonst nicht (divergent).

a) $\displaystyle\int_1^b x^{-2}\,dx = \left[-\tfrac1x\right]_1^b = -\tfrac1b + 1$
Für $b\to\infty$ geht $\tfrac1b \to 0$ → Grenzwert $= 1$. Das Integral existiert und hat den Wert **1**.

b) $\displaystyle\int_1^b \tfrac1x\,dx = \left[\ln x\right]_1^b = \ln b - \ln 1 = \ln b$
Für $b\to\infty$ wächst $\ln b$ unbeschränkt → **divergent**, das Integral existiert nicht.

c) Bei $x = 0$ ist $\tfrac1{\sqrt x}$ nicht definiert → untere Grenze durch $a > 0$ ersetzen. Stammfunktion: $x^{-1/2} \to \tfrac{1}{1/2}x^{1/2} = 2\sqrt x$
$\displaystyle\int_a^1 x^{-1/2}\,dx = \left[2\sqrt x\right]_a^1 = 2 - 2\sqrt a \ \xrightarrow{a\to0}\ 2$ → existiert, Wert **2**.

d) $\displaystyle\int_0^b e^{-x}\,dx = \left[-e^{-x}\right]_0^b = -e^{-b} + 1 \ \xrightarrow{b\to\infty}\ 1$ (da $e^{-b}\to0$) → Wert **1**.

**Vergleich a) und b):** Beide Graphen nähern sich der x-Achse. Aber $\tfrac1{x^2}$ fällt **schnell genug**, sodass die unendlich lange Fläche trotzdem endlich bleibt; $\tfrac1x$ fällt zu langsam.

---

## 7 Das Integral als Gesamtänderung einer Größe

**Aufgabe 7.1**
In ein Becken, das zu Beginn $10\,\text{m}^3$ Wasser enthält, fließt Wasser mit der Zuflussrate
$r(t) = -0{,}5t^2 + 4t$ ($t$ in Stunden, $r$ in $\text{m}^3/\text{h}$, $0 \le t \le 8$).
a) Wann ist die Zuflussrate maximal und wie groß ist sie dann?
b) Wie viel Wasser fließt in den 8 Stunden zu?
c) Wie viel Wasser ist nach 8 Stunden im Becken?

**Lösung**
**Idee:** Ist $r(t)$ eine **Änderungsrate** (z. B. Liter pro Stunde, km pro Stunde), dann liefert das Integral von $r$ die **Gesamtänderung** der Größe im Zeitraum:
$$\text{Gesamtänderung} = \int_{t_1}^{t_2} r(t)\,dt,\qquad \text{Bestand}(t_2) = \text{Anfangsbestand} + \int_{t_1}^{t_2} r(t)\,dt$$
Begründung: In einem kurzen Zeitraum $\Delta t$ fließt etwa $r(t)\cdot\Delta t$ zu (Rate mal Zeit) – das sind genau die Rechtecke der Ober-/Untersummen. Auch die Einheiten passen: $\tfrac{\text{m}^3}{\text{h}}\cdot\text{h} = \text{m}^3$.

a) Extremwertaufgabe – Ableitung null setzen:
$r'(t) = -t + 4 = 0 \Rightarrow t = 4$; $r''(t) = -1 < 0$ → Maximum.
Ränder prüfen: $r(0) = 0$, $r(8) = -32 + 32 = 0$, $r(4) = -8 + 16 = 8$.
Nach 4 Stunden ist der Zufluss maximal mit $8\,\text{m}^3/\text{h}$.

b) $\displaystyle\int_0^8 (-0{,}5t^2 + 4t)\,dt = \left[-\tfrac16t^3 + 2t^2\right]_0^8 = -\tfrac{512}{6} + 128 = \tfrac{-256 + 384}{3} = \tfrac{128}{3} \approx 42{,}7\ \text{m}^3$

c) Anfangsbestand + Zufluss: $V(8) = 10 + \tfrac{128}{3} = \tfrac{158}{3} \approx 52{,}7\ \text{m}^3$
(Typischer Fehler: den Anfangsbestand vergessen – das Integral liefert nur die **Änderung**.)

---

## 8 Volumen von Rotationskörpern

**Aufgabe 8.1**
Der Graph von $f(x) = \sqrt{x}$, $0 \le x \le 4$, rotiert um die x-Achse. Berechne das Volumen.

**Lösung**
**Idee:** Lässt man den Graphen um die x-Achse rotieren, entsteht ein Körper. Schneidet man ihn senkrecht zur x-Achse in dünne Scheiben, ist jede Scheibe ein flacher **Zylinder** mit Radius $f(x)$ und Dicke $\Delta x$:
Scheibenvolumen $= \pi\cdot f(x)^2\cdot\Delta x$ (Kreisfläche mal Höhe)
Addiert man alle Scheiben und lässt $\Delta x\to0$ gehen, wird daraus ein Integral:
$$V = \pi\int_a^b \big(f(x)\big)^2\,dx$$
(Wichtig: $f(x)$ wird **quadriert**, und $\pi$ steht davor.)

$f(x)^2 = (\sqrt x)^2 = x$
$V = \pi\displaystyle\int_0^4 x\,dx = \pi\left[\tfrac12x^2\right]_0^4 = \pi\cdot8 = 8\pi \approx 25{,}13$ VE
Der Körper sieht aus wie ein liegender, nach rechts offener Kelch (Paraboloid).

**Aufgabe 8.2**
Leite mithilfe eines Rotationskörpers die Formel für das Kegelvolumen her (Radius $r$, Höhe $h$).

**Lösung**
**Idee:** Ein Kegel entsteht, wenn eine Ursprungsgerade um die x-Achse rotiert. Die Gerade muss bei $x = h$ die Höhe $r$ haben → Steigung $\tfrac rh$, also $f(x) = \tfrac{r}{h}x$ auf $[0;h]$.
$V = \pi\displaystyle\int_0^h \left(\frac rh x\right)^2 dx = \pi\frac{r^2}{h^2}\int_0^h x^2\,dx = \pi\frac{r^2}{h^2}\cdot\left[\tfrac13x^3\right]_0^h = \pi\frac{r^2}{h^2}\cdot\frac{h^3}{3} = \frac13\pi r^2h$
Das ist die bekannte Formel „ein Drittel Grundfläche mal Höhe“ – jetzt bewiesen.

---

## Exkursion: Partielle Integration

**Aufgabe E.1** Berechne
a) $\displaystyle\int x\,e^x\,dx$  b) $\displaystyle\int_0^\pi x\sin x\,dx$  c) $\displaystyle\int_1^e \ln x\,dx$

**Lösung**
**Idee:** Für Produkte von Funktionen gibt es keine einfache Stammfunktionsregel. Die partielle Integration ist die **Produktregel rückwärts**:
Aus $(u\cdot v)' = u'v + uv'$ folgt durch Integrieren und Umstellen
$$\int u(x)\,v'(x)\,dx = u(x)\,v(x) - \int u'(x)\,v(x)\,dx$$
**Strategie:** Wähle $u$ und $v'$ so, dass das neue Integral $\int u'v\,dx$ **einfacher** wird als das alte. Faustregel: $u$ = der Faktor, der beim Ableiten einfacher wird (z. B. $x$ → 1, $\ln x$ → $\tfrac1x$); $v'$ = der Faktor, den man leicht integrieren kann (z. B. $e^x$, $\sin x$).

a) $u = x \Rightarrow u' = 1$; $\ v' = e^x \Rightarrow v = e^x$
$\displaystyle\int xe^x\,dx = x\,e^x - \int 1\cdot e^x\,dx = xe^x - e^x + C = (x - 1)e^x + C$
Kontrolle mit Produktregel: $\big((x-1)e^x\big)' = e^x + (x-1)e^x = xe^x$ ✓
(Die andere Wahl $u = e^x$, $v' = x$ würde zu $\int \tfrac12x^2e^x\,dx$ führen – schwieriger statt einfacher.)

b) $u = x \Rightarrow u' = 1$; $\ v' = \sin x \Rightarrow v = -\cos x$
$\displaystyle\int_0^\pi x\sin x\,dx = \left[-x\cos x\right]_0^\pi - \int_0^\pi 1\cdot(-\cos x)\,dx = \left[-x\cos x\right]_0^\pi + \int_0^\pi \cos x\,dx$
$\left[-x\cos x\right]_0^\pi = -\pi\cdot(-1) - 0 = \pi$; $\ \left[\sin x\right]_0^\pi = 0 - 0 = 0$
Ergebnis: $\pi$

c) **Trick:** Für $\ln x$ allein kennt man keine Stammfunktion, aber man kann $\ln x = 1\cdot\ln x$ schreiben.
$u = \ln x \Rightarrow u' = \tfrac1x$; $\ v' = 1 \Rightarrow v = x$
$\displaystyle\int_1^e \ln x\,dx = \left[x\ln x\right]_1^e - \int_1^e \tfrac1x\cdot x\,dx = \left[x\ln x\right]_1^e - \int_1^e 1\,dx$
$= (e\cdot1 - 1\cdot0) - (e - 1) = 1$
Nebenbei erhält man die Stammfunktion $\int\ln x\,dx = x\ln x - x + C$.
