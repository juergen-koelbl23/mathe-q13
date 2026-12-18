# II Normalverteilung

---

## 1 Diskrete und stetige Zufallsgrößen

**Aufgabe 1.1 (diskret)**
$X$ sei die Augenzahl beim Wurf eines fairen Würfels. Berechne Erwartungswert, Varianz und Standardabweichung.

**Lösung**
**Diskret** heißt: $X$ kann nur einzelne, abzählbare Werte annehmen (hier 1 bis 6), jeder mit einer bestimmten Wahrscheinlichkeit (hier je $\tfrac16$).

**Erwartungswert** = Mittelwert, den man bei sehr vielen Würfen erwartet: Jeder Wert wird mit seiner Wahrscheinlichkeit gewichtet.
$E(X) = \sum x_i\cdot P(X = x_i) = 1\cdot\tfrac16 + 2\cdot\tfrac16 + \ldots + 6\cdot\tfrac16 = \tfrac{21}{6} = 3{,}5$
(3,5 kann nie gewürfelt werden – der Erwartungswert ist ein Durchschnitt, kein möglicher Wert.)

**Varianz** = mittlere quadratische Abweichung vom Erwartungswert, also ein Maß für die Streuung:
$\mathrm{Var}(X) = \sum (x_i - \mu)^2\cdot P(X = x_i)$
Abweichungen $-2{,}5;\ -1{,}5;\ -0{,}5;\ 0{,}5;\ 1{,}5;\ 2{,}5$, quadriert $6{,}25;\ 2{,}25;\ 0{,}25;\ 0{,}25;\ 2{,}25;\ 6{,}25$
$\mathrm{Var}(X) = \tfrac16\cdot17{,}5 = \tfrac{35}{12} \approx 2{,}92$
(Man quadriert, damit sich positive und negative Abweichungen nicht gegenseitig aufheben.)

**Standardabweichung** = Wurzel der Varianz, damit die Streuung wieder dieselbe Einheit wie $X$ hat:
$\sigma = \sqrt{\tfrac{35}{12}} \approx 1{,}71$ → typische Abweichung vom Mittelwert 3,5 etwa 1,7 Augen.

**Aufgabe 1.2 (stetig)**
Eine stetige Zufallsgröße $X$ hat die Dichtefunktion $f(x) = k\cdot x$ für $0 \le x \le 2$ und $f(x) = 0$ sonst.
a) Bestimme $k$.  b) Berechne $P(X \le 1)$ und $P(X = 1)$.  c) Berechne $E(X)$ und $\mathrm{Var}(X)$.

**Lösung**
**Stetig** heißt: $X$ kann jeden Wert eines Intervalls annehmen (z. B. Zeiten, Längen, Gewichte). Wahrscheinlichkeiten gehören dann nicht zu einzelnen Werten, sondern zu **Intervallen** und werden als **Flächen unter der Dichtefunktion** berechnet:
$$P(a \le X \le b) = \int_a^b f(x)\,dx$$
Vergleich: Bei diskreten Größen addiert man Wahrscheinlichkeiten ($\Sigma$), bei stetigen integriert man ($\int$). Die Formeln für Erwartungswert und Varianz übertragen sich entsprechend.

a) Eine Dichtefunktion muss $f(x) \ge 0$ erfüllen und die **Gesamtfläche 1** haben (die Wahrscheinlichkeit, dass irgendein Wert eintritt, ist 100 %):
$\displaystyle\int_0^2 kx\,dx = k\left[\tfrac12x^2\right]_0^2 = 2k = 1 \Rightarrow k = \tfrac12$

b) $P(X \le 1) = \displaystyle\int_0^1 \tfrac12x\,dx = \left[\tfrac14x^2\right]_0^1 = \tfrac14$
$P(X = 1) = \displaystyle\int_1^1 \tfrac12x\,dx = 0$
Bei stetigen Zufallsgrößen ist die Wahrscheinlichkeit für einen **einzelnen** exakten Wert immer 0 (Fläche eines Streifens der Breite 0). Deshalb gilt auch $P(X \le 1) = P(X < 1)$.

c) Erwartungswert (wie bei diskret, aber $\Sigma\to\int$ und $P\to f(x)\,dx$):
$E(X) = \displaystyle\int_0^2 x\cdot f(x)\,dx = \int_0^2 \tfrac12x^2\,dx = \left[\tfrac16x^3\right]_0^2 = \tfrac86 = \tfrac43 \approx 1{,}33$
(Der Erwartungswert liegt rechts von der Intervallmitte 1, weil die Dichte nach rechts ansteigt – größere Werte sind wahrscheinlicher.)
Varianz am einfachsten über den **Verschiebungssatz** $\mathrm{Var}(X) = E(X^2) - \big(E(X)\big)^2$:
$E(X^2) = \displaystyle\int_0^2 x^2\cdot\tfrac12x\,dx = \left[\tfrac18x^4\right]_0^2 = 2$
$\mathrm{Var}(X) = 2 - \left(\tfrac43\right)^2 = \tfrac{18}{9} - \tfrac{16}{9} = \tfrac29$, $\ \sigma = \tfrac{\sqrt2}{3} \approx 0{,}47$

---

## 2 Die Analysis der Gauß'schen Glockenfunktion

**Aufgabe 2.1**
Untersuche $\varphi(x) = \dfrac{1}{\sqrt{2\pi}}\,e^{-\frac12x^2}$ auf Symmetrie, Verhalten für $x\to\pm\infty$, Extrem- und Wendepunkte.

**Lösung**
**Hintergrund:** $\varphi$ ist die Dichtefunktion der **Standardnormalverteilung** ($\mu = 0$, $\sigma = 1$). Die Untersuchung ist eine ganz normale Kurvendiskussion; der Vorfaktor $\tfrac1{\sqrt{2\pi}}$ sorgt nur dafür, dass die Fläche unter der Kurve genau 1 ist.

**Symmetrie:** $\varphi(-x) = \tfrac1{\sqrt{2\pi}}e^{-\frac12(-x)^2} = \tfrac1{\sqrt{2\pi}}e^{-\frac12x^2} = \varphi(x)$ → achsensymmetrisch zur y-Achse.

**Verhalten im Unendlichen:** Für $x\to\pm\infty$ geht $-\tfrac12x^2\to-\infty$, also $e^{-\frac12x^2}\to0$ → die x-Achse ist waagrechte Asymptote. Da $e^{\ldots} > 0$, liegt der Graph immer **oberhalb** der x-Achse.

**Ableitungen** (Kettenregel: äußere Ableitung $e^{\ldots}$, innere Ableitung von $-\tfrac12x^2$ ist $-x$):
$\varphi'(x) = \tfrac1{\sqrt{2\pi}}e^{-\frac12x^2}\cdot(-x) = -x\cdot\varphi(x)$
$\varphi''(x)$ mit Produktregel aus $-x\cdot\varphi(x)$: $\ \varphi''(x) = -\varphi(x) + (-x)\cdot\varphi'(x) = -\varphi(x) + x^2\varphi(x) = (x^2 - 1)\,\varphi(x)$

**Extrempunkte:** Da $\varphi(x) > 0$, gilt $\varphi'(x) = 0 \Leftrightarrow x = 0$. Vorzeichen von $\varphi'$: links von 0 positiv, rechts negativ → **Hochpunkt** $H\left(0\,\big|\,\tfrac{1}{\sqrt{2\pi}}\right) \approx H(0\,|\,0{,}399)$

**Wendepunkte:** $\varphi''(x) = 0 \Leftrightarrow x^2 - 1 = 0 \Leftrightarrow x = \pm1$. Der Faktor $(x^2 - 1)$ wechselt dort das Vorzeichen → Wendepunkte $W_{1,2}\left(\pm1\,\big|\,\tfrac1{\sqrt{2\pi e}}\right) \approx (\pm1\,|\,0{,}242)$
Bedeutung: Die Wendestellen liegen genau bei $\mu\pm\sigma$. Dort geht die Glocke von „rechtsgekrümmt“ (oben) zu „linksgekrümmt“ (Ausläufer) über.

**Aufgabe 2.2**
Gib für die Glockenfunktion $\varphi_{\mu;\sigma}(x) = \dfrac{1}{\sigma\sqrt{2\pi}}e^{-\frac12\left(\frac{x-\mu}{\sigma}\right)^2}$ mit $\mu = 5$, $\sigma = 2$ Hochpunkt und Wendestellen an.

**Lösung**
**Idee:** $\varphi_{\mu;\sigma}$ entsteht aus $\varphi$ durch
- Verschiebung um $\mu$ nach rechts (wegen $x - \mu$),
- Streckung in x-Richtung um den Faktor $\sigma$ (wegen $\tfrac{\ldots}{\sigma}$),
- Stauchung in y-Richtung um den Faktor $\tfrac1\sigma$ (Vorfaktor), damit die Fläche weiterhin 1 bleibt.
Daher übertragen sich die Ergebnisse aus 2.1 direkt: Hochpunkt bei $x = \mu$, Wendestellen bei $\mu\pm\sigma$.

Hochpunkt bei $x = 5$, Höhe $\varphi_{5;2}(5) = \tfrac{1}{2\sqrt{2\pi}}\cdot e^0 \approx 0{,}199$ (halb so hoch wie bei $\sigma = 1$)
Wendestellen: $x = 5 - 2 = 3$ und $x = 5 + 2 = 7$
Merke: Größeres $\sigma$ → flachere, breitere Glocke; kleineres $\sigma$ → schmale, hohe Glocke.

---

## 3 Normalverteilung

**Aufgabe 3.1**
Das Gewicht $X$ von Brezen einer Bäckerei ist normalverteilt mit $\mu = 80\,\text{g}$ und $\sigma = 4\,\text{g}$.
a) Mit welcher Wahrscheinlichkeit wiegt eine Breze weniger als 75 g?
b) Mit welcher Wahrscheinlichkeit wiegt sie zwischen 76 g und 86 g?
c) Welches Gewicht wird nur von 2 % der Brezen unterschritten?
d) Wie klein müsste $\sigma$ sein, damit höchstens 5 % der Brezen unter 75 g wiegen?

**Lösung**
**Idee:** Wahrscheinlichkeiten sind Flächen unter der Glockenkurve. Diese Flächen lassen sich nicht mit einer Stammfunktion berechnen; man verwendet die Tabelle (oder den Taschenrechner) der **Standardnormalverteilung** $\Phi$. Dazu rechnet man jeden Wert in einen **z-Wert** um („Wie viele Standardabweichungen liegt $x$ vom Mittelwert entfernt?“):
$$z = \frac{x - \mu}{\sigma},\qquad P(X \le x) = \Phi(z)$$
Nützliche Regeln:
- $P(a \le X \le b) = \Phi(z_b) - \Phi(z_a)$ (große Fläche minus kleine Fläche)
- $P(X \ge x) = 1 - \Phi(z)$ (Gegenwahrscheinlichkeit)
- $\Phi(-z) = 1 - \Phi(z)$ (Symmetrie – die Tabelle enthält oft nur positive $z$)

a) $z = \dfrac{75 - 80}{4} = -1{,}25$ → 75 g liegt 1,25 Standardabweichungen unter dem Mittelwert.
$P(X < 75) = \Phi(-1{,}25) = 1 - \Phi(1{,}25) \approx 1 - 0{,}8944 = 0{,}1056 \approx 10{,}6\,\%$

b) $z_1 = \dfrac{76 - 80}{4} = -1$, $\ z_2 = \dfrac{86 - 80}{4} = 1{,}5$
$P(76 \le X \le 86) = \Phi(1{,}5) - \Phi(-1) \approx 0{,}9332 - (1 - 0{,}8413) = 0{,}9332 - 0{,}1587 = 0{,}7745 \approx 77{,}5\,\%$

c) **Umgekehrte Fragestellung:** Jetzt ist die Wahrscheinlichkeit gegeben und der Wert gesucht. Man sucht in der Tabelle den z-Wert mit $\Phi(z) = 0{,}02$ (rückwärts lesen, bzw. „invNorm“ am Taschenrechner):
$\Phi(z) = 0{,}02 \Rightarrow z \approx -2{,}054$ (negativ, da unter 50 %)
Zurückrechnen: $x = \mu + z\cdot\sigma = 80 - 2{,}054\cdot4 \approx 71{,}8\,\text{g}$

d) Jetzt ist $\sigma$ unbekannt. Die Bedingung lautet $P(X < 75) \le 0{,}05$:
$\Phi\left(\dfrac{75 - 80}{\sigma}\right) \le 0{,}05$. Aus der Tabelle: $\Phi(z) = 0{,}05$ für $z \approx -1{,}645$
$\Rightarrow -\dfrac{5}{\sigma} \le -1{,}645 \Rightarrow \dfrac5\sigma \ge 1{,}645 \Rightarrow \sigma \le \dfrac{5}{1{,}645} \approx 3{,}04\,\text{g}$
(Beim Multiplizieren mit $-1$ dreht sich das Ungleichheitszeichen um!)
Deutung: Die Bäckerei muss gleichmäßiger produzieren – die Streuung muss von 4 g auf etwa 3 g sinken.

**Aufgabe 3.2**
Die Körpergröße erwachsener Männer sei normalverteilt mit $\mu = 178\,\text{cm}$, $\sigma = 7\,\text{cm}$. Berechne $P(X \le 185)$ und $P(170 \le X \le 190)$.

**Lösung**
Gleiches Verfahren wie in 3.1:
$P(X \le 185)$: $z = \tfrac{185 - 178}{7} = 1$ → $\Phi(1) \approx 0{,}841$ (84 % sind höchstens 1,85 m groß)
$P(170 \le X \le 190)$: $z_1 = \tfrac{170 - 178}{7} \approx -1{,}143$, $z_2 = \tfrac{190 - 178}{7} \approx 1{,}714$
$\Phi(1{,}714) - \Phi(-1{,}143) \approx 0{,}9568 - (1 - 0{,}8735) = 0{,}9568 - 0{,}1265 \approx 0{,}830$

---

## 4 Die Sigma-Regeln

**Aufgabe 4.1**
Ein fairer Würfel wird 600-mal geworfen; $X$ = Anzahl der Sechsen. In welchem Bereich liegt $X$ mit etwa 95 % Wahrscheinlichkeit?

**Lösung**
**Idee der Sigma-Regeln:** Bei jeder Normalverteilung liegt – unabhängig von $\mu$ und $\sigma$ – immer derselbe Anteil der Werte in einem Bereich von „so und so vielen $\sigma$“ um den Mittelwert. Man kann diese Werte also einmal mit $\Phi$ berechnen und auswendig lernen:

| Intervall | Wahrscheinlichkeit | | Wahrscheinlichkeit | Intervall |
|---|---|---|---|---|
| $[\mu - \sigma;\ \mu + \sigma]$ | ≈ 68,3 % | | 90 % | $[\mu - 1{,}64\sigma;\ \mu + 1{,}64\sigma]$ |
| $[\mu - 2\sigma;\ \mu + 2\sigma]$ | ≈ 95,4 % | | 95 % | $[\mu - 1{,}96\sigma;\ \mu + 1{,}96\sigma]$ |
| $[\mu - 3\sigma;\ \mu + 3\sigma]$ | ≈ 99,7 % | | 99 % | $[\mu - 2{,}58\sigma;\ \mu + 2{,}58\sigma]$ |

Herkunft z. B. der ersten Zeile: $\Phi(1) - \Phi(-1) = 0{,}8413 - 0{,}1587 = 0{,}6826$.
Die Regeln gelten **näherungsweise auch für Binomialverteilungen**, wenn $\sigma > 3$ ist (Laplace-Bedingung), denn dann ist das Histogramm der Binomialverteilung annähernd glockenförmig. Dabei ist $\mu = n\cdot p$ und $\sigma = \sqrt{n\cdot p\cdot(1-p)}$.

$X$ ist binomialverteilt mit $n = 600$, $p = \tfrac16$:
$\mu = 600\cdot\tfrac16 = 100$, $\ \sigma = \sqrt{600\cdot\tfrac16\cdot\tfrac56} = \sqrt{83{,}3} \approx 9{,}13$
Laplace-Bedingung: $9{,}13 > 3$ ✓ → Sigma-Regeln anwendbar.
95 % → Faktor 1,96: $[100 - 1{,}96\cdot9{,}13;\ 100 + 1{,}96\cdot9{,}13] \approx [82{,}1;\ 117{,}9]$
$X$ ist ganzzahlig → man nimmt die ganzen Zahlen innerhalb: $83 \le X \le 117$.
(Kontrolle mit der exakten Binomialverteilung: $P(83 \le X \le 117) \approx 94{,}5\,\%$ – die Näherung ist gut.)

**Aufgabe 4.2**
Eine Münze wird 1000-mal geworfen, es fällt 550-mal „Kopf“. Ist das mit einer fairen Münze verträglich? (3σ-Regel)

**Lösung**
**Idee:** Man nimmt an, die Münze sei fair, und prüft, ob das Ergebnis dazu „passt“. Liegt es außerhalb des Bereichs, in dem 99,7 % aller Ergebnisse liegen, ist es bei einer fairen Münze extrem selten – man bezweifelt dann die Annahme. (Das ist die Grundidee eines **Hypothesentests**.)

Annahme fair: $n = 1000$, $p = 0{,}5$
$\mu = 500$, $\ \sigma = \sqrt{1000\cdot0{,}5\cdot0{,}5} = \sqrt{250} \approx 15{,}81$ ($> 3$ ✓)
3σ-Umgebung: $[500 - 3\cdot15{,}81;\ 500 + 3\cdot15{,}81] \approx [452{,}6;\ 547{,}4]$
550 liegt **außerhalb** → So ein Ergebnis tritt bei einer fairen Münze mit weniger als 0,3 % Wahrscheinlichkeit auf. Es ist daher ein starkes Indiz, dass die Münze **nicht fair** ist.
(Beweisen kann man es nicht – auch eine faire Münze kann zufällig 550-mal Kopf zeigen, nur sehr selten.)

**Aufgabe 4.3**
Eine Maschine füllt Flaschen mit normalverteilter Füllmenge, $\mu = 500\,\text{ml}$, $\sigma = 5\,\text{ml}$. In welchem symmetrischen Bereich liegen ca. 95,4 % aller Füllmengen?

**Lösung**
95,4 % entspricht laut Tabelle der **2σ-Regel**:
$[\mu - 2\sigma;\ \mu + 2\sigma] = [500 - 10;\ 500 + 10] = [490\,\text{ml};\ 510\,\text{ml}]$
Umgekehrt: Etwa 4,6 % der Flaschen liegen außerhalb, davon wegen der Symmetrie die Hälfte (≈ 2,3 %) unter 490 ml.

---

## Exkursion: Der Satz von de Moivre-Laplace

**Aufgabe E.1**
Eine faire Münze wird 100-mal geworfen. Schätze $P(X \le 55)$ für die Anzahl $X$ von „Kopf“ ab – mit und ohne Stetigkeitskorrektur – und vergleiche mit dem exakten Wert $0{,}8644$.

**Lösung**
**Aussage des Satzes:** Für großes $n$ (Faustregel $\sigma > 3$) sieht das Histogramm einer Binomialverteilung $B(n;p)$ fast aus wie die Glockenkurve mit $\mu = np$ und $\sigma = \sqrt{np(1-p)}$. Man kann Binomialwahrscheinlichkeiten deshalb mit $\Phi$ annähern – früher sehr wichtig, weil Summen wie $\sum_{k=0}^{55}\binom{100}{k}0{,}5^{100}$ ohne Computer kaum zu berechnen waren.

**Warum Stetigkeitskorrektur?** Im Histogramm ist der Wert $k$ ein Balken von $k - 0{,}5$ bis $k + 0{,}5$. Für $P(X \le 55)$ muss also auch der **ganze** Balken bei 55 mitgezählt werden – die Fläche unter der Glocke muss bis $55{,}5$ reichen:
$$P(X \le k) \approx \Phi\left(\frac{k + 0{,}5 - \mu}{\sigma}\right)$$

$\mu = 100\cdot0{,}5 = 50$, $\ \sigma = \sqrt{100\cdot0{,}5\cdot0{,}5} = 5$
Mit Korrektur: $\Phi\left(\tfrac{55{,}5 - 50}{5}\right) = \Phi(1{,}1) \approx 0{,}8643$ → Abweichung vom exakten Wert nur $0{,}0001$!
Ohne Korrektur: $\Phi\left(\tfrac{55 - 50}{5}\right) = \Phi(1) \approx 0{,}8413$ → um etwa 2,3 Prozentpunkte zu klein, weil der halbe Balken bei 55 fehlt.
