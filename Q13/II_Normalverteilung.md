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

**Aufgabe 1.3 (Histogramm und Verteilungsfunktion – diskret)**
Eine faire Münze wird viermal geworfen; $X$ ist die Anzahl von „Kopf“. Die Abbildung zeigt das Histogramm der Verteilung.
![Histogramm der Binomialverteilung n = 4, p = 0,5](Q13/img/II_histogramm_binomial.svg)
a) Erläutere, wie die Werte im Histogramm zustande kommen und wie man Wahrscheinlichkeiten abliest.
b) Bestimme die kumulative Verteilungsfunktion $F(x) = P(X \le x)$ und skizziere ihren Graphen.
c) Berechne $P(1 \le X \le 3)$ mithilfe von $F$.

**Lösung**
a) Jeder der $2^4 = 16$ möglichen Wurfverläufe (z. B. KZKK) hat die Wahrscheinlichkeit $\tfrac1{16}$. Für $X = k$ gibt es $\binom4k$ Verläufe, also $P(X = k) = \binom4k\cdot\tfrac1{16}$:
$P(X=0) = \tfrac1{16}$, $P(X=1) = \tfrac4{16}$, $P(X=2) = \tfrac6{16}$, $P(X=3) = \tfrac4{16}$, $P(X=4) = \tfrac1{16}$
Im **Histogramm** steht über jedem Wert $k$ ein Balken der Breite 1. Seine Höhe – und damit auch seine **Fläche** – ist $P(X = k)$. Alle Balken zusammen haben die Fläche 1. Die Vorstellung „Wahrscheinlichkeit = Fläche“ ist genau die Brücke zu den stetigen Zufallsgrößen.

b) **Kumulieren** heißt aufsummieren: $F(x)$ ist die Wahrscheinlichkeit für „höchstens $x$“.
$F(0) = \tfrac1{16}$, $\ F(1) = \tfrac1{16} + \tfrac4{16} = \tfrac5{16}$, $\ F(2) = \tfrac{11}{16}$, $\ F(3) = \tfrac{15}{16}$, $\ F(4) = 1$
Zwischen den ganzen Zahlen kommt nichts hinzu – $F$ bleibt konstant. An jeder Stelle $k$ springt $F$ um $P(X = k)$ nach oben. Es entsteht eine **Treppenfunktion** (für $x < 0$ ist $F(x) = 0$, für $x \ge 4$ ist $F(x) = 1$):
![Treppenfunktion F](Q13/img/II_verteilungsfunktion_diskret.svg)
(Gefüllter Punkt: Dieser Wert gehört dazu; leerer Punkt: gehört nicht dazu.)

c) „Höchstens 3“ minus „höchstens 0“ lässt genau die Werte 1, 2, 3 übrig:
$P(1 \le X \le 3) = F(3) - F(0) = \tfrac{15}{16} - \tfrac1{16} = \tfrac{14}{16} = \tfrac78$
Kontrolle direkt: $\tfrac{4 + 6 + 4}{16} = \tfrac{14}{16}$ ✓
**Typischer Fehler:** $F(3) - F(1)$ – damit würde der Wert 1 fehlen. Bei diskreten Größen gilt $P(a \le X \le b) = F(b) - F(a - 1)$.

**Aufgabe 1.4 (Verteilungsfunktion – stetig)**
Betrachte wieder die Zufallsgröße $X$ aus Aufgabe 1.2 mit der Dichte $f(x) = \tfrac12x$ auf $[0;2]$.
a) Bestimme die Verteilungsfunktion $F(x) = P(X \le x)$.
b) Berechne $P(0{,}5 \le X \le 1{,}5)$ mithilfe von $F$.
c) Bestimme den Median $m$, also den Wert mit $P(X \le m) = 0{,}5$.
d) Beschreibe den Zusammenhang zwischen den Graphen von $f$ und $F$.

**Lösung**
**Idee:** Bei stetigen Größen ist $F(x)$ die **Fläche unter der Dichte links von $x$**:
$$F(x) = P(X \le x) = \int_{-\infty}^{x} f(t)\,dt$$
$F$ ist also eine **Integralfunktion** der Dichte – hier trifft Kapitel I auf Kapitel II.

a) Für $x < 0$: noch keine Fläche → $F(x) = 0$.
Für $0 \le x \le 2$: $F(x) = \displaystyle\int_0^x \tfrac12t\,dt = \left[\tfrac14t^2\right]_0^x = \tfrac14x^2$
Für $x > 2$: die ganze Fläche → $F(x) = 1$.

b) $P(0{,}5 \le X \le 1{,}5) = F(1{,}5) - F(0{,}5) = \tfrac{2{,}25}{4} - \tfrac{0{,}25}{4} = 0{,}5$
Bei stetigen Größen ist $P(X = 0{,}5) = 0$, deshalb gilt hier einfach $F(b) - F(a)$ (anders als in 1.3c).

c) $\tfrac14m^2 = 0{,}5 \Rightarrow m^2 = 2 \Rightarrow m = \sqrt2 \approx 1{,}41$
Die Hälfte aller Werte ist kleiner als 1,41. Der Median ist hier etwas größer als der Erwartungswert $\tfrac43 \approx 1{,}33$, weil die Verteilung nicht symmetrisch ist.

d)
![Dichte f und Verteilungsfunktion F](Q13/img/II_stetig_dichte_verteilung.svg)
- Nach dem Hauptsatz gilt $F' = f$: Die Dichte ist die **Steigung** der Verteilungsfunktion.
- $F$ steigt von 0 auf 1 und fällt nie (Flächen kommen nur hinzu).
- Wo $f$ groß ist, steigt $F$ steil (viele Werte in diesem Bereich); wo $f = 0$ ist, bleibt $F$ waagrecht.
- Anders als im diskreten Fall hat $F$ **keine Sprünge**, weil einzelne Werte die Wahrscheinlichkeit 0 haben.
- Die blaue Fläche in der Abbildung ist $P(0{,}5 \le X \le 1{,}5) = 0{,}5$ – an $F$ liest man denselben Wert als Höhenunterschied ab.

---

## 2 Die Analysis der Gauß'schen Glockenfunktion

**Aufgabe 2.1 (Warum ist die Normalverteilung so wichtig?)**
a) Misst man die Körpergröße vieler Personen, das Gewicht vieler Brezen oder wiederholt dieselbe Länge mit einem Maßband, ergeben sich fast immer **glockenförmige** Histogramme. Gib dafür eine plausible Erklärung.
b) Die Abbildung zeigt das Histogramm der Binomialverteilung mit $n = 50$, $p = 0{,}4$ und eine Glockenkurve. Bestimme $\mu$ und $\sigma$ und beschreibe, was du beobachtest.
![Histogramm B(50; 0,4) mit Glockenkurve](Q13/img/II_histogramm_glocke.svg)

**Lösung**
a) Solche Messwerte werden von **vielen kleinen, voneinander unabhängigen Zufallseinflüssen** bestimmt, die sich addieren:
- Körpergröße: viele Gene, Ernährung, Schlaf, Krankheiten, …
- Brezengewicht: Teigportion, Feuchtigkeit, Backzeit, Ofenposition, …
- Messfehler: Ablesen, Anlegen des Maßbands, Temperatur, …
Die meisten Einflüsse heben sich teilweise gegenseitig auf → Werte nahe am Mittelwert sind **am häufigsten**. Dass fast alle Einflüsse in dieselbe Richtung wirken, ist selten → **extreme Werte sind selten**. Weil Abweichungen nach oben und unten etwa gleich wahrscheinlich sind, ist das Histogramm **symmetrisch**. Zusammen ergibt das die Glockenform.
(Mathematisch steckt der *zentrale Grenzwertsatz* dahinter: Eine Summe vieler unabhängiger Zufallsgrößen ist annähernd normalverteilt.)

b) $\mu = n\cdot p = 50\cdot0{,}4 = 20$, $\ \sigma = \sqrt{n\cdot p\cdot(1 - p)} = \sqrt{50\cdot0{,}4\cdot0{,}6} = \sqrt{12} \approx 3{,}46$
Beobachtung: Das Histogramm passt sehr gut unter die Glockenkurve mit denselben Werten $\mu$ und $\sigma$. Das ist kein Zufall: Die Trefferzahl $X$ ist selbst eine **Summe** von 50 unabhängigen Einzelversuchen (jeweils 0 oder 1 Treffer) – genau die Situation aus a).
Die Glockenkurve hat ihr Maximum bei $\mu = 20$ und Wendestellen bei $\mu \pm \sigma \approx 16{,}5$ und $23{,}5$.

**Aufgabe 2.2**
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

**Aufgabe 2.3**
Gib für die Glockenfunktion $\varphi_{\mu;\sigma}(x) = \dfrac{1}{\sigma\sqrt{2\pi}}e^{-\frac12\left(\frac{x-\mu}{\sigma}\right)^2}$ mit $\mu = 5$, $\sigma = 2$ Hochpunkt und Wendestellen an.

**Lösung**
**Idee:** $\varphi_{\mu;\sigma}$ entsteht aus $\varphi$ durch
- Verschiebung um $\mu$ nach rechts (wegen $x - \mu$),
- Streckung in x-Richtung um den Faktor $\sigma$ (wegen $\tfrac{\ldots}{\sigma}$),
- Stauchung in y-Richtung um den Faktor $\tfrac1\sigma$ (Vorfaktor), damit die Fläche weiterhin 1 bleibt.
Daher übertragen sich die Ergebnisse aus 2.2 direkt: Hochpunkt bei $x = \mu$, Wendestellen bei $\mu\pm\sigma$.

Hochpunkt bei $x = 5$, Höhe $\varphi_{5;2}(5) = \tfrac{1}{2\sqrt{2\pi}}\cdot e^0 \approx 0{,}199$ (halb so hoch wie bei $\sigma = 1$)
Wendestellen: $x = 5 - 2 = 3$ und $x = 5 + 2 = 7$
Merke: Größeres $\sigma$ → flachere, breitere Glocke; kleineres $\sigma$ → schmale, hohe Glocke.

**Aufgabe 2.4 (Erwartungswert und Standardabweichung ablesen)**
Gib jeweils $\mu$ und $\sigma$ der zugehörigen Normalverteilung an.
a) $f(x) = \dfrac{1}{3\sqrt{2\pi}}\,e^{-\frac{(x - 10)^2}{18}}$  b) $g(x) = \dfrac{1}{\sqrt{8\pi}}\,e^{-\frac{(x + 2)^2}{8}}$  c) die Dichtefunktion in der Abbildung:
![Glockenkurve zum Ablesen](Q13/img/II_glocke_ablesen.svg)

**Lösung**
**Vergleich mit der allgemeinen Form:** Die Dichte lässt sich auch so schreiben (wegen $\tfrac12\left(\tfrac{x-\mu}{\sigma}\right)^2 = \tfrac{(x-\mu)^2}{2\sigma^2}$):
$$\varphi_{\mu;\sigma}(x) = \frac{1}{\sigma\sqrt{2\pi}}\,e^{-\frac{(x - \mu)^2}{2\sigma^2}}$$
- $\mu$ ist die Zahl, die **von $x$ abgezogen** wird.
- $\sigma$ steckt zweimal im Term: im Nenner des Exponenten ($2\sigma^2$) und im Vorfaktor. Beide müssen zusammenpassen – eine gute Kontrolle.

a) $x - 10$ → $\mu = 10$. $\ 2\sigma^2 = 18 \Rightarrow \sigma^2 = 9 \Rightarrow \sigma = 3$. Kontrolle Vorfaktor: $\tfrac{1}{3\sqrt{2\pi}}$ ✓

b) $x + 2 = x - (-2)$ → $\mu = -2$ (**Vorzeichen beachten!**). $\ 2\sigma^2 = 8 \Rightarrow \sigma = 2$.
Kontrolle Vorfaktor: $\tfrac{1}{2\sqrt{2\pi}} = \tfrac{1}{\sqrt{4\cdot2\pi}} = \tfrac{1}{\sqrt{8\pi}}$ ✓

c) Das Maximum liegt bei $x = 50$ → $\mu = 50$.
Für $\sigma$ gibt es zwei Wege:
- **Wendestellen** liegen bei $\mu \pm \sigma$. Am Graphen wechselt die Krümmung etwa bei 45 und 55 → $\sigma = 5$.
- **Maximalwert** $\tfrac{1}{\sigma\sqrt{2\pi}}$: abgelesen etwa $0{,}08$ → $\sigma \approx \tfrac{1}{0{,}08\cdot\sqrt{2\pi}} \approx \tfrac{1}{0{,}08\cdot2{,}507} \approx 5$ ✓
Der zweite Weg ist meist genauer, weil man Wendestellen schlecht ablesen kann.

**Aufgabe 2.5 (Eigenschaften der Verteilungsfunktion)**
Die Abbildung zeigt die Verteilungsfunktion $\Phi(z) = P(Z \le z)$ der Standardnormalverteilung.
![Verteilungsfunktion Phi](Q13/img/II_phi.svg)
a) Begründe, dass $\Phi$ streng monoton steigt und nur Werte zwischen 0 und 1 annimmt. Gib die Grenzwerte für $z \to \pm\infty$ an.
b) Begründe, dass $\Phi(0) = 0{,}5$ gilt und $\Phi$ bei $z = 0$ eine Wendestelle hat.
c) Begründe die Formel $\Phi(-z) = 1 - \Phi(z)$ und berechne damit $\Phi(-1)$.
d) Bestimme mithilfe der Abbildung $P(-1 \le Z \le 1)$.

**Lösung**
**Grundlage:** $\Phi(z) = \displaystyle\int_{-\infty}^z \varphi(t)\,dt$ ist die **Fläche unter der Glocke links von $z$**. Nach dem Hauptsatz gilt $\Phi' = \varphi$.

a) Da $\varphi(z) > 0$ für alle $z$, ist $\Phi'(z) > 0$ → streng monoton steigend.
$\Phi(z)$ ist eine Wahrscheinlichkeit, liegt also zwischen 0 und 1:
$\lim\limits_{z\to-\infty}\Phi(z) = 0$ (links ist keine Fläche mehr), $\ \lim\limits_{z\to\infty}\Phi(z) = 1$ (ganze Fläche).

b) Die Glocke ist symmetrisch zur y-Achse → links von 0 liegt genau die Hälfte der Gesamtfläche: $\Phi(0) = 0{,}5$.
Wendestelle: $\Phi'' = \varphi'$, und $\varphi'(0) = 0$ mit Vorzeichenwechsel (Hochpunkt der Glocke). Bei $z = 0$ ist $\Phi$ also **am steilsten** – dort liegen die meisten Werte.

c) Wegen der Symmetrie ist die Fläche **links von $-z$** genauso groß wie die Fläche **rechts von $z$**. Die Fläche rechts von $z$ ist „Gesamtfläche minus Fläche links“ $= 1 - \Phi(z)$. Also $\Phi(-z) = 1 - \Phi(z)$.
$\Phi(-1) = 1 - \Phi(1) \approx 1 - 0{,}841 = 0{,}159$ ✓ (passt zur Abbildung)
Deshalb enthalten Tabellen meist nur positive $z$-Werte.

d) $P(-1 \le Z \le 1) = \Phi(1) - \Phi(-1) \approx 0{,}841 - 0{,}159 = 0{,}682$ – das ist die **1σ-Regel** (≈ 68,3 %).

**Für beliebige Normalverteilungen** gilt $P(X \le x) = \Phi\left(\tfrac{x - \mu}{\sigma}\right)$. Die Verteilungsfunktion ist dieselbe S-Kurve, nur um $\mu$ verschoben und um $\sigma$ gestreckt – das ist der Grund, warum die Standardisierung in Abschnitt 3 funktioniert.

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

> ➕ **Zusatz – über den Lehrplan hinaus:** Der Satz von de Moivre-Laplace und die Stetigkeitskorrektur stehen nicht im LehrplanPLUS für die 13. Klasse (im Buch eine Exkursion). Die Grundidee – Binomialverteilungen sehen für großes $n$ glockenförmig aus – kommt aber in Aufgabe 2.1 vor.

**Aufgabe E.1**
Eine faire Münze wird 100-mal geworfen. Schätze $P(X \le 55)$ für die Anzahl $X$ von „Kopf“ ab – mit und ohne Stetigkeitskorrektur – und vergleiche mit dem exakten Wert $0{,}8644$.

**Lösung**
**Aussage des Satzes:** Für großes $n$ (Faustregel $\sigma > 3$) sieht das Histogramm einer Binomialverteilung $B(n;p)$ fast aus wie die Glockenkurve mit $\mu = np$ und $\sigma = \sqrt{np(1-p)}$. Man kann Binomialwahrscheinlichkeiten deshalb mit $\Phi$ annähern – früher sehr wichtig, weil Summen wie $\sum_{k=0}^{55}\binom{100}{k}0{,}5^{100}$ ohne Computer kaum zu berechnen waren.

**Warum Stetigkeitskorrektur?** Im Histogramm ist der Wert $k$ ein Balken von $k - 0{,}5$ bis $k + 0{,}5$. Für $P(X \le 55)$ muss also auch der **ganze** Balken bei 55 mitgezählt werden – die Fläche unter der Glocke muss bis $55{,}5$ reichen:
$$P(X \le k) \approx \Phi\left(\frac{k + 0{,}5 - \mu}{\sigma}\right)$$

$\mu = 100\cdot0{,}5 = 50$, $\ \sigma = \sqrt{100\cdot0{,}5\cdot0{,}5} = 5$
Mit Korrektur: $\Phi\left(\tfrac{55{,}5 - 50}{5}\right) = \Phi(1{,}1) \approx 0{,}8643$ → Abweichung vom exakten Wert nur $0{,}0001$!
Ohne Korrektur: $\Phi\left(\tfrac{55 - 50}{5}\right) = \Phi(1) \approx 0{,}8413$ → um etwa 2,3 Prozentpunkte zu klein, weil der halbe Balken bei 55 fehlt.
