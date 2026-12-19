# IV Anwendungen der Differential- und Integralrechnung

In diesem Lernbereich werden die Werkzeuge aus der 11. und 12. Klasse (Ableitungsregeln, Kurvendiskussion) mit der Integralrechnung aus Kapitel I zusammengeführt.

---

## 1 Verknüpfte Funktionen untersuchen

**Aufgabe 1.1**
Gegeben ist $f(x) = x\cdot e^{-x}$, $x \in \mathbb R$.
a) Bestimme die Nullstelle und das Verhalten für $x \to \pm\infty$.
b) Bestimme Extrem- und Wendepunkte.
c) Zeige, dass $F(x) = -(x + 1)\,e^{-x}$ eine Stammfunktion von $f$ ist.
d) Berechne den Inhalt der Fläche zwischen dem Graphen und der positiven x-Achse (sie reicht bis ins Unendliche).

**Lösung**
**Idee:** „Verknüpft“ heißt, dass die Funktion aus einfacheren Bausteinen zusammengesetzt ist – hier ein **Produkt** aus $x$ und $e^{-x}$. Für die Ableitungen braucht man deshalb **Produkt- und Kettenregel**. Den Graphen sieht man unten.
![Graph von f(x) = x·e^(−x)](Q13/img/IV_x_exp.svg)

a) **Nullstelle:** Ein Produkt ist 0, wenn ein Faktor 0 ist. Da $e^{-x} > 0$ immer gilt, bleibt nur $x = 0$.
**Verhalten im Unendlichen:**
- $x \to \infty$: $x \to \infty$, aber $e^{-x} \to 0$. Die Exponentialfunktion „gewinnt“ immer gegen Potenzen → $f(x) \to 0$. Die x-Achse ist waagrechte Asymptote.
- $x \to -\infty$: $x \to -\infty$ und $e^{-x} \to \infty$ → $f(x) \to -\infty$.

b) **Ableitungen** (Produktregel $(uv)' = u'v + uv'$ mit $u = x$, $v = e^{-x}$, $v' = -e^{-x}$ nach Kettenregel):
$f'(x) = 1\cdot e^{-x} + x\cdot(-e^{-x}) = (1 - x)\,e^{-x}$
$f''(x) = -1\cdot e^{-x} + (1 - x)\cdot(-e^{-x}) = (x - 2)\,e^{-x}$
**Extremum:** $f'(x) = 0 \Leftrightarrow 1 - x = 0 \Leftrightarrow x = 1$ (der Faktor $e^{-x}$ ist nie 0). $f''(1) = -e^{-1} < 0$ → Hochpunkt $H\left(1\,\big|\,\tfrac1e\right) \approx H(1\,|\,0{,}37)$.
**Wendepunkt:** $f''(x) = 0 \Leftrightarrow x = 2$; $(x - 2)$ wechselt dort das Vorzeichen → $W\left(2\,\big|\,\tfrac{2}{e^2}\right) \approx W(2\,|\,0{,}27)$.

c) **Stammfunktion prüfen = ableiten** (Produktregel mit $u = -(x + 1)$, $v = e^{-x}$):
$F'(x) = -1\cdot e^{-x} + \big(-(x + 1)\big)\cdot(-e^{-x}) = -e^{-x} + (x + 1)e^{-x} = x\,e^{-x} = f(x)$ ✓

d) Für $x > 0$ ist $f(x) > 0$, die Fläche liegt oberhalb der x-Achse. Uneigentliches Integral (vgl. Kapitel I, Abschnitt 6):
$\displaystyle\int_0^b x\,e^{-x}\,dx = F(b) - F(0) = -(b + 1)e^{-b} + 1$
Für $b \to \infty$ geht $(b + 1)e^{-b} \to 0$ (Exponentialfunktion gewinnt) → $A = 1$.
Bemerkenswert: Die unendlich lange Fläche hat den Inhalt genau 1.

---

## 2 Funktionen mit Parametern (Funktionenscharen)

**Aufgabe 2.1**
Gegeben ist die Schar $f_a(x) = x^3 - a\,x$ mit $a > 0$.
a) Untersuche die Symmetrie und bestimme die Nullstellen in Abhängigkeit von $a$.
b) Bestimme Lage und Art der Extrempunkte.
c) Zeige, dass alle Graphen der Schar denselben Wendepunkt haben, und dass dies der einzige gemeinsame Punkt ist.
d) Für welches $a$ schließen der Graph und die x-Achse insgesamt eine Fläche vom Inhalt 8 ein?

**Lösung**
**Idee:** $a$ ist ein **Parameter** – eine feste, aber beliebige Zahl. Für jedes $a$ erhält man eine eigene Funktion; alle zusammen heißen **Schar**. Man rechnet genau wie sonst, behandelt $a$ aber wie eine Zahl. Die Ergebnisse hängen dann von $a$ ab.
![Graphen der Schar für a = 1, 2, 4](Q13/img/IV_schar.svg)

a) $f_a(-x) = -x^3 + ax = -f_a(x)$ → **punktsymmetrisch zum Ursprung** (nur ungerade Exponenten).
$x^3 - ax = x(x^2 - a) = 0 \Rightarrow x = 0 \ \lor\ x = \pm\sqrt a$ (reell, da $a > 0$).

b) $f_a'(x) = 3x^2 - a = 0 \Rightarrow x = \pm\sqrt{\tfrac a3}$; $\ f_a''(x) = 6x$.
$f_a''\left(\sqrt{\tfrac a3}\right) > 0$ → Tiefpunkt; $f_a''\left(-\sqrt{\tfrac a3}\right) < 0$ → Hochpunkt.
$y$-Wert: $f_a\left(\sqrt{\tfrac a3}\right) = \sqrt{\tfrac a3}\left(\tfrac a3 - a\right) = -\tfrac{2a}{3}\sqrt{\tfrac a3}$
$T\left(\sqrt{\tfrac a3}\,\Big|\,-\tfrac{2a}{3}\sqrt{\tfrac a3}\right)$, $\ H\left(-\sqrt{\tfrac a3}\,\Big|\,\tfrac{2a}{3}\sqrt{\tfrac a3}\right)$ (wegen der Punktsymmetrie)
Beispiel $a = 3$: $T(1\,|\,-2)$, $H(-1\,|\,2)$. Je größer $a$, desto weiter außen und ausgeprägter sind die Extrema (siehe Abbildung).

c) $f_a''(x) = 6x = 0 \Rightarrow x = 0$ (mit Vorzeichenwechsel), $f_a(0) = 0$ → $W(0\,|\,0)$ – **unabhängig von $a$**.
Gemeinsame Punkte zweier Graphen ($a \ne b$): $x^3 - ax = x^3 - bx \Leftrightarrow (b - a)x = 0 \Leftrightarrow x = 0$. Also ist der Ursprung der **einzige** gemeinsame Punkt aller Graphen.

d) Wegen der Punktsymmetrie sind die beiden Teilflächen gleich groß. Fläche von $-\sqrt a$ bis 0 (Graph oberhalb):
$\displaystyle\int_{-\sqrt a}^{0} (x^3 - ax)\,dx = \left[\tfrac14x^4 - \tfrac a2x^2\right]_{-\sqrt a}^{0} = 0 - \left(\tfrac{a^2}{4} - \tfrac{a^2}{2}\right) = \tfrac{a^2}{4}$
Gesamtfläche $A(a) = 2\cdot\tfrac{a^2}{4} = \tfrac{a^2}{2}$
$\tfrac{a^2}{2} = 8 \Rightarrow a^2 = 16 \Rightarrow a = 4$ (da $a > 0$) – das ist der rote Graph in der Abbildung.

---

## 3 Parameterwerte aus Bedingungen bestimmen

**Aufgabe 3.1 (Steckbriefaufgabe)**
Der Graph einer ganzrationalen Funktion dritten Grades ist punktsymmetrisch zum Ursprung und hat den Tiefpunkt $T(1\,|\,-2)$. Bestimme den Funktionsterm.

**Lösung**
**Vorgehen:**
1. Allgemeinen Ansatz aufschreiben (so wenige Parameter wie möglich).
2. Jede Information im Text in eine **Gleichung** übersetzen.
3. Gleichungssystem lösen und das Ergebnis **überprüfen**.

1. Grad 3: $f(x) = ax^3 + bx^2 + cx + d$. **Punktsymmetrie zum Ursprung** heißt: nur ungerade Exponenten → $b = d = 0$:
$f(x) = ax^3 + cx$
2. „$T(1\,|\,-2)$“ enthält **zwei** Informationen:
- Punkt liegt auf dem Graphen: $f(1) = -2 \Rightarrow a + c = -2$
- Waagrechte Tangente: $f'(1) = 0 \Rightarrow 3a + c = 0$
3. Subtrahieren: $2a = 2 \Rightarrow a = 1$, $c = -3$ → $f(x) = x^3 - 3x$
**Überprüfung** (wichtig – $f'(1) = 0$ allein garantiert keinen Tiefpunkt!): $f''(x) = 6x$, $f''(1) = 6 > 0$ ✓ Tiefpunkt.
(Das ist $f_3$ aus Aufgabe 2.1 – dort hatten wir $T(1\,|\,-2)$ für $a = 3$ erhalten ✓.)

**Aufgabe 3.2 (Wachstum)**
Eine Bakterienkultur wächst exponentiell nach $N(t) = N_0\cdot e^{kt}$ ($t$ in Stunden). Zu Beginn sind es 200 Bakterien, nach 5 Stunden 400.
a) Bestimme $N_0$ und $k$.
b) Wann sind es 1000 Bakterien?
c) Wie schnell wächst die Kultur nach 5 Stunden?

**Lösung**
a) $N(0) = N_0\cdot e^0 = N_0 = 200$.
$N(5) = 200\,e^{5k} = 400 \Rightarrow e^{5k} = 2 \Rightarrow 5k = \ln2 \Rightarrow k = \tfrac{\ln2}{5} \approx 0{,}139$
(Die Verdopplungszeit beträgt also 5 Stunden – das steckt direkt in der Angabe.)
b) $200\,e^{kt} = 1000 \Rightarrow e^{kt} = 5 \Rightarrow t = \dfrac{\ln5}{k} = \dfrac{5\ln5}{\ln2} \approx 11{,}6$ Stunden
c) Die Wachstumsgeschwindigkeit ist die **Ableitung**: $N'(t) = k\cdot N(t)$
$N'(5) = 0{,}139\cdot400 \approx 55$ Bakterien pro Stunde
(Typisch für exponentielles Wachstum: Die Zunahme ist proportional zum aktuellen Bestand.)

---

## 4 Extremwertprobleme

**Aufgabe 4.1 (innermathematisch)**
Dem Flächenstück zwischen der Parabel $f(x) = 9 - x^2$ und der x-Achse soll ein achsenparalleles Rechteck einbeschrieben werden, dessen untere Seite auf der x-Achse liegt. Wie groß ist der maximale Flächeninhalt?

**Lösung**
**Vorgehen bei Extremwertaufgaben:**
1. **Zielfunktion** aufstellen: Welche Größe soll maximal/minimal werden?
2. Hat sie mehrere Variablen, mit einer **Nebenbedingung** auf eine Variable reduzieren.
3. **Definitionsbereich** festlegen (was ist sinnvoll?).
4. Ableitung null setzen, Art des Extremums prüfen, **Randwerte** vergleichen.

1./2. Wegen der Symmetrie hat das Rechteck die Ecken $(\pm u\,|\,0)$ und $(\pm u\,|\,f(u))$: Breite $2u$, Höhe $f(u) = 9 - u^2$ (die Nebenbedingung „Ecke liegt auf der Parabel“ steckt schon drin).
$A(u) = 2u\,(9 - u^2) = 18u - 2u^3$
3. $0 < u < 3$ (bei $u = 3$ wäre die Höhe 0).
4. $A'(u) = 18 - 6u^2 = 0 \Rightarrow u^2 = 3 \Rightarrow u = \sqrt3$ (nur der positive Wert liegt im Definitionsbereich)
$A''(u) = -12u$, $A''(\sqrt3) < 0$ → Maximum. Randwerte: $A(0) = A(3) = 0$ – kleiner.
$A_{\max} = A(\sqrt3) = 2\sqrt3\cdot6 = 12\sqrt3 \approx 20{,}8$ FE (Breite $\approx 3{,}46$, Höhe 6)

**Aufgabe 4.2 (Sachzusammenhang)**
Eine zylinderförmige Konservendose soll 1 Liter fassen. Bei welchen Maßen wird am wenigsten Blech verbraucht? Beurteile das Ergebnis.

**Lösung**
1. Blechverbrauch = Oberfläche (Boden + Deckel + Mantel): $O = 2\pi r^2 + 2\pi rh$ – zwei Variablen.
2. Nebenbedingung Volumen: $V = \pi r^2h = 1000\,\text{cm}^3 \Rightarrow h = \dfrac{1000}{\pi r^2}$. Einsetzen:
$O(r) = 2\pi r^2 + 2\pi r\cdot\dfrac{1000}{\pi r^2} = 2\pi r^2 + \dfrac{2000}{r}$
3. $r > 0$.
4. $O'(r) = 4\pi r - \dfrac{2000}{r^2} = 0 \Rightarrow 4\pi r^3 = 2000 \Rightarrow r^3 = \dfrac{500}{\pi} \Rightarrow r = \sqrt[3]{\dfrac{500}{\pi}} \approx 5{,}42\,\text{cm}$
$O''(r) = 4\pi + \dfrac{4000}{r^3} > 0$ → Minimum. (Für $r \to 0$ und $r \to \infty$ geht $O \to \infty$, also ist es das globale Minimum.)
$h = \dfrac{1000}{\pi r^2} \approx 10{,}84\,\text{cm}$, $\ O \approx 554\,\text{cm}^2$
**Auffällig:** $h = 2r$ – die Dose ist genau so hoch wie breit. (Allgemein: $h = \tfrac{1000}{\pi r^2} = \tfrac{1000\,r}{\pi r^3} = \tfrac{1000\,r}{500} = 2r$.)
**Beurteilung:** Viele Konservendosen haben tatsächlich etwa diese Form. Getränkedosen sind dagegen schlanker – dort zählen auch andere Kriterien (gut in der Hand liegen, Stabilität, dickerer Deckel). Ein mathematisches Optimum ist nur so gut wie die Zielfunktion.

---

## 5 Anwendungen in Sachzusammenhängen – Ergebnisse deuten und überprüfen

**Aufgabe 5.1 (Medikamentenkonzentration)**
Nach Einnahme einer Tablette wird die Konzentration des Wirkstoffs im Blut beschrieben durch
$c(t) = 10\,t\,e^{-0{,}5t}$ ($t$ in Stunden, $c$ in mg/l).
a) Wann ist die Konzentration maximal und wie groß ist sie?
b) Wann nimmt die Konzentration am stärksten ab? Wie groß ist die Abnahmerate dann?
c) Das Medikament wirkt ab 5 mg/l. Bestimme den Wirkzeitraum.
d) Zeige, dass $C(t) = -(20t + 40)\,e^{-0{,}5t}$ eine Stammfunktion von $c$ ist, und berechne die mittlere Konzentration in den ersten 6 Stunden.
e) Beurteile, ob das Modell die Wirklichkeit sinnvoll beschreibt.

**Lösung**
a) Produkt- und Kettenregel: $c'(t) = 10\,e^{-0{,}5t} + 10t\cdot(-0{,}5)\,e^{-0{,}5t} = 10\,e^{-0{,}5t}\,(1 - 0{,}5t)$
$c'(t) = 0 \Leftrightarrow t = 2$; Vorzeichenwechsel von + nach − → Maximum.
$c(2) = 20\,e^{-1} \approx 7{,}36$ mg/l nach 2 Stunden.

b) „Am stärksten abnehmen“ = $c'$ ist **minimal** → Extremstelle von $c'$ → Wendestelle von $c$:
$c''(t) = 10\left[-0{,}5\,e^{-0{,}5t}(1 - 0{,}5t) + e^{-0{,}5t}\cdot(-0{,}5)\right] = 10\,e^{-0{,}5t}\,(0{,}25t - 1)$
$c''(t) = 0 \Leftrightarrow t = 4$ (mit Vorzeichenwechsel).
$c'(4) = 10\,e^{-2}\cdot(-1) \approx -1{,}35$ → Nach 4 Stunden sinkt die Konzentration am schnellsten, um etwa 1,35 mg/l pro Stunde.

c) Gesucht sind die Lösungen von $10\,t\,e^{-0{,}5t} = 5$.
Diese Gleichung lässt sich **nicht algebraisch** nach $t$ auflösen ($t$ steht sowohl als Faktor als auch im Exponenten). Man löst sie **numerisch** – mit dem Taschenrechner (Solve-Funktion), einer Mathematiksoftware oder durch systematisches Probieren:
$t_1 \approx 0{,}71$ h und $t_2 \approx 4{,}31$ h → Wirkdauer etwa $4{,}31 - 0{,}71 = 3{,}6$ Stunden.
Die Abbildung bestätigt alle bisherigen Ergebnisse:
![Konzentration c(t)](Q13/img/IV_konzentration.svg)

d) Ableiten mit Produktregel:
$C'(t) = -20\,e^{-0{,}5t} + \big(-(20t + 40)\big)\cdot(-0{,}5)\,e^{-0{,}5t} = (-20 + 10t + 20)\,e^{-0{,}5t} = 10t\,e^{-0{,}5t} = c(t)$ ✓
**Mittelwert einer Funktion** auf $[a;b]$: $\bar c = \dfrac{1}{b - a}\displaystyle\int_a^b c(t)\,dt$ (die Fläche wird in ein Rechteck gleicher Breite „umgeschichtet“).
$\displaystyle\int_0^6 c(t)\,dt = C(6) - C(0) = -160\,e^{-3} + 40 \approx 32{,}03$
$\bar c = \tfrac{32{,}03}{6} \approx 5{,}34$ mg/l

e) **Was passt:**
- $c(0) = 0$: Direkt nach der Einnahme ist noch kein Wirkstoff im Blut ✓
- Schneller Anstieg, dann langsamer Abbau – typisch für Medikamente ✓
- $c(t) \to 0$ für $t \to \infty$: Der Wirkstoff wird vollständig abgebaut ✓
**Grenzen des Modells:**
- Rechnerisch ist $c(t)$ nie genau 0 – in Wirklichkeit ist der Wirkstoff irgendwann nicht mehr nachweisbar.
- Das Modell gilt nur für **eine** Tablette. Bei einer zweiten Einnahme (sinnvoll etwa nach 4 Stunden, wenn die Wirkschwelle unterschritten wird) überlagern sich zwei solche Kurven.
- Die Werte sind für einen „Durchschnittsmenschen“; Körpergewicht oder Stoffwechsel verändern die Kurve.
