/* ============================================================================
   Fragenkatalog für das Quiz – einfach zu erweitern!

   Format (ein Block pro Frage, Blöcke durch eine Leerzeile getrennt):
     # <Lernbereich 1-4> | <Thema>
     ? <Frage>
     + <richtige Antwort>
     - <falsche Antwort>      (beliebig viele, empfohlen: 3)
     = <Erklärung>

   Formeln wie in den Aufgabendateien mit $...$ (LaTeX).
   Achtung: Innerhalb dieses Textes keine Backticks und nie "$" direkt vor "{"
   schreiben (also $x^{2}$ ist ok, aber nicht ${...}).
   Die Reihenfolge der Antworten wird beim Spielen zufällig gemischt.
   ========================================================================== */

const FRAGEN_TEXT = String.raw`
# 1 | Flächenbilanz
? Welchen Wert hat $\int_{-1}^{1} x^3\,dx$?
+ $0$
- $\tfrac12$
- $\tfrac14$
- $2$
= Der Graph von $x^3$ ist punktsymmetrisch zum Ursprung. Die Fläche unterhalb der x-Achse (links) und oberhalb (rechts) sind gleich groß und heben sich in der **Flächenbilanz** auf. Der Flächeninhalt wäre dagegen $\tfrac12$.

# 1 | Flächenbilanz
? Wie groß ist der **Flächeninhalt** zwischen dem Graphen von $f(x) = x^2 - 1$ und der x-Achse?
+ $\tfrac43$
- $-\tfrac43$
- $\tfrac23$
- $0$
= Nullstellen $\pm1$. $\int_{-1}^{1}(x^2 - 1)\,dx = \left[\tfrac13x^3 - x\right]_{-1}^{1} = -\tfrac43$. Die Fläche liegt unterhalb der x-Achse; ein Flächeninhalt ist nie negativ, also $A = \tfrac43$.

# 1 | Ober- und Untersumme
? $f$ ist auf $[a;b]$ streng monoton **steigend**. Welche Funktionswerte verwendet man für die **Untersumme**?
+ die Werte am linken Rand jedes Streifens
- die Werte am rechten Rand jedes Streifens
- die Werte in der Mitte jedes Streifens
- immer den größten Wert $f(b)$
= Bei steigendem $f$ ist der kleinste Wert eines Streifens am linken Rand. Die Rechtecke liegen dann unterhalb des Graphen.

# 1 | Integralfunktion
? $f$ ist auf $]1;3[$ positiv und auf $]3;5[$ negativ. Was hat die Integralfunktion $I_1(x) = \int_1^x f(t)\,dt$ bei $x = 3$?
+ einen Hochpunkt
- einen Tiefpunkt
- einen Wendepunkt
- eine Polstelle
= Es gilt $I_1' = f$. $f$ wechselt bei 3 das Vorzeichen von + nach − – also wechselt $I_1$ von steigend zu fallend: Hochpunkt.

# 1 | Integralfunktion
? Eine **Extremstelle** von $f$ ist für die Integralfunktion $I_a$ …
+ eine Wendestelle
- eine Extremstelle
- eine Nullstelle
- eine Definitionslücke
= $I_a'' = f'$. Wo $f'$ das Vorzeichen wechselt (Extremstelle von $f$), wechselt $I_a''$ das Vorzeichen – das ist eine Wendestelle von $I_a$.

# 1 | Integralfunktion
? Welche Aussage ist richtig?
+ Jede Integralfunktion ist eine Stammfunktion, aber nicht jede Stammfunktion ist eine Integralfunktion.
- Jede Stammfunktion ist eine Integralfunktion.
- Integralfunktionen und Stammfunktionen sind dasselbe.
- Eine Integralfunktion ist niemals eine Stammfunktion.
= Nach dem Hauptsatz gilt $I_a' = f$. Aber $I_a(a) = 0$ – jede Integralfunktion hat eine Nullstelle. Z. B. $F(x) = x^2 + 5$ ist Stammfunktion von $2x$, hat aber keine Nullstelle und ist daher keine Integralfunktion.

# 1 | Hauptsatz
? $F(x) = \int_1^x \sqrt{t^3 + 1}\,dt$. Wie groß ist $F'(2)$?
+ $3$
- $0$
- $\sqrt2$
- $9$
= Hauptsatz: $F'(x) = \sqrt{x^3 + 1}$, also $F'(2) = \sqrt{9} = 3$. Eine Stammfunktion muss man dafür gar nicht kennen.

# 1 | Hauptsatz
? Welchen Wert hat $\int_0^2 (3x^2 + 1)\,dx$?
+ $10$
- $13$
- $8$
- $12$
= Stammfunktion $F(x) = x^3 + x$. $F(2) - F(0) = 8 + 2 - 0 = 10$.

# 1 | Stammfunktionen
? Welche Funktion ist eine Stammfunktion von $f(x) = \dfrac{1}{x^2}$?
+ $F(x) = -\dfrac1x$
- $F(x) = \dfrac1x$
- $F(x) = \ln(x^2)$
- $F(x) = -\dfrac{2}{x^3}$
= $\tfrac1{x^2} = x^{-2}$, Potenzregel: $\tfrac{1}{-1}x^{-1} = -\tfrac1x$. Kontrolle: $\left(-x^{-1}\right)' = x^{-2}$ ✓. ($-\tfrac2{x^3}$ ist die **Ableitung**, nicht die Stammfunktion.)

# 1 | Stammfunktionen
? Welche Funktion ist eine Stammfunktion von $f(x) = e^{3x}$?
+ $\tfrac13 e^{3x}$
- $3e^{3x}$
- $e^{3x}$
- $\tfrac{1}{3x}e^{3x}$
= Lineare Verkettung: durch die innere Ableitung 3 teilen. Kontrolle: $\left(\tfrac13e^{3x}\right)' = \tfrac13\cdot3e^{3x} = e^{3x}$ ✓

# 1 | Integrationsregeln
? Welche Funktion ist eine Stammfunktion von $f(x) = \dfrac{2x}{x^2 + 4}$?
+ $\ln(x^2 + 4)$
- $\dfrac{1}{x^2 + 4}$
- $2\ln(x^2 + 4)$
- $x^2\ln(x^2 + 4)$
= Im Zähler steht die Ableitung des Nenners: $\int\frac{g'(x)}{g(x)}\,dx = \ln|g(x)|$. Hier $g(x) = x^2 + 4 > 0$.

# 1 | Integrationsregeln
? Welche Funktion ist eine Stammfunktion von $f(x) = 2x\,e^{x^2}$?
+ $e^{x^2}$
- $x^2e^{x^2}$
- $2e^{x^2}$
- $e^{2x}$
= Vor dem $e$ steht die Ableitung des Exponenten: $\int g'(x)\,e^{g(x)}\,dx = e^{g(x)}$. Kontrolle mit Kettenregel: $\left(e^{x^2}\right)' = 2x\,e^{x^2}$ ✓

# 1 | Flächen zwischen Graphen
? Wie groß ist die Fläche zwischen $f(x) = x$ und $g(x) = x^2$ im Intervall $[0;1]$?
+ $\tfrac16$
- $\tfrac12$
- $\tfrac13$
- $\tfrac56$
= Auf $[0;1]$ liegt $x$ oberhalb von $x^2$. $A = \int_0^1 (x - x^2)\,dx = \tfrac12 - \tfrac13 = \tfrac16$. Merke: „oberer minus unterer Graph“.

# 1 | Uneigentliche Integrale
? Welchen Wert hat $\int_1^\infty \dfrac{1}{x^3}\,dx$?
+ $\tfrac12$
- $1$
- $\tfrac13$
- Das Integral existiert nicht.
= $\int_1^b x^{-3}\,dx = \left[-\tfrac{1}{2x^2}\right]_1^b = -\tfrac{1}{2b^2} + \tfrac12 \to \tfrac12$ für $b \to \infty$.

# 1 | Uneigentliche Integrale
? Was gilt für $\int_1^\infty \dfrac1x\,dx$?
+ Es existiert nicht (divergent), weil $\ln b \to \infty$.
- Es hat den Wert 1.
- Es hat den Wert 0.
- Es hat den Wert $e$.
= $\int_1^b \tfrac1x\,dx = \ln b$, und $\ln b$ wächst für $b \to \infty$ unbeschränkt. $\tfrac1x$ fällt „zu langsam“.

# 1 | Gesamtänderung
? $r(t)$ ist die Zuflussrate in ein Becken (in Liter pro Minute). Was gibt $\int_0^{10} r(t)\,dt$ an?
+ die in den ersten 10 Minuten insgesamt zugeflossene Wassermenge
- die Wassermenge im Becken nach 10 Minuten
- die mittlere Zuflussrate in den ersten 10 Minuten
- die maximale Zuflussrate
= Das Integral einer Änderungsrate ist die **Gesamtänderung**. Für den Bestand nach 10 Minuten muss man noch den Anfangsbestand addieren.

# 1 | Rotationskörper
? Der Graph von $f(x) = x$ auf $[0;3]$ rotiert um die x-Achse. Wie groß ist das Volumen?
+ $9\pi$
- $3\pi$
- $27\pi$
- $\tfrac92\pi$
= $V = \pi\int_0^3 x^2\,dx = \pi\cdot\tfrac{27}{3} = 9\pi$. Es ist ein Kegel mit $r = h = 3$: $\tfrac13\pi\cdot9\cdot3 = 9\pi$ ✓

# 1 | Rotationskörper
? Wie lautet die Formel für das Volumen bei Rotation des Graphen von $f$ um die x-Achse?
+ $V = \pi\int_a^b \big(f(x)\big)^2\,dx$
- $V = \pi\int_a^b f(x)\,dx$
- $V = 2\pi\int_a^b f(x)\,dx$
- $V = \int_a^b \pi\,f'(x)\,dx$
= Jede dünne Scheibe ist ein Zylinder mit Radius $f(x)$: Volumen $\pi f(x)^2\,\Delta x$. Summieren ergibt das Integral.

# 2 | Zufallsgrößen
? Welche Zufallsgröße ist **stetig**?
+ die Körpergröße einer zufällig ausgewählten Person
- die Augenzahl beim Würfeln
- die Anzahl „Kopf“ bei 10 Münzwürfen
- die Anzahl der Geschwister einer Person
= Stetige Größen können jeden Wert eines Intervalls annehmen (Längen, Zeiten, Gewichte). Die anderen sind Anzahlen – also diskret.

# 2 | Zufallsgrößen
? $X$ ist eine stetige Zufallsgröße. Wie groß ist $P(X = 2)$?
+ $0$
- $\tfrac12$
- Das hängt von der Dichtefunktion ab.
- $1$
= Bei stetigen Größen ist die Wahrscheinlichkeit eine Fläche. Über einem einzelnen Punkt hat der „Streifen“ die Breite 0 – also ist die Wahrscheinlichkeit immer 0.

# 2 | Dichtefunktion
? Die Dichtefunktion ist $f(x) = k$ für $0 \le x \le 4$ und sonst 0. Welchen Wert muss $k$ haben?
+ $\tfrac14$
- $4$
- $1$
- $\tfrac12$
= Die Gesamtfläche unter einer Dichte muss 1 sein: Rechteck $4\cdot k = 1 \Rightarrow k = \tfrac14$.

# 2 | Verteilungsfunktion
? Welcher Zusammenhang besteht zwischen Dichtefunktion $f$ und Verteilungsfunktion $F$ einer stetigen Zufallsgröße?
+ $F' = f$
- $f' = F$
- $F = f^2$
- $F(x) = 1 - f(x)$
= $F(x) = \int_{-\infty}^x f(t)\,dt$ ist eine Integralfunktion der Dichte. Nach dem Hauptsatz ist $F' = f$.

# 2 | Verteilungsfunktion
? $X$ ist **diskret** mit Werten $0, 1, 2, \ldots$ und Verteilungsfunktion $F$. Wie berechnet man $P(2 \le X \le 5)$?
+ $F(5) - F(1)$
- $F(5) - F(2)$
- $F(5) + F(2)$
- $F(4) - F(2)$
= $F(5)$ enthält die Werte 0 bis 5; abziehen muss man „höchstens 1“, damit der Wert 2 erhalten bleibt.

# 2 | Bedeutung der Normalverteilung
? Warum sind viele Messwerte (z. B. Körpergrößen) annähernd normalverteilt?
+ Viele kleine, unabhängige Einflüsse addieren sich und heben sich teilweise auf.
- Weil die Natur immer symmetrisch ist.
- Weil Messgeräte nur ganze Zahlen anzeigen.
- Weil alle Menschen gleich groß sein sollten.
= Werte nahe am Mittelwert entstehen auf viele Arten, extreme Werte nur, wenn fast alle Einflüsse in dieselbe Richtung wirken. Hintergrund ist der zentrale Grenzwertsatz.

# 2 | Glockenfunktion
? Wo liegen die Wendestellen der Glockenkurve $\varphi_{\mu;\sigma}$?
+ bei $\mu - \sigma$ und $\mu + \sigma$
- bei $\mu - 2\sigma$ und $\mu + 2\sigma$
- bei $\mu$
- Die Glockenkurve hat keine Wendestellen.
= Für die Standardnormalverteilung gilt $\varphi''(x) = (x^2 - 1)\varphi(x) = 0$ bei $x = \pm1$. Allgemein verschiebt und streckt man: $\mu \pm \sigma$.

# 2 | Glockenfunktion
? Welche Werte haben $\mu$ und $\sigma$ bei $f(x) = \dfrac{1}{4\sqrt{2\pi}}\,e^{-\frac{(x - 7)^2}{32}}$?
+ $\mu = 7$, $\sigma = 4$
- $\mu = -7$, $\sigma = 4$
- $\mu = 7$, $\sigma = 16$
- $\mu = 7$, $\sigma = 32$
= Vergleich mit $\frac{1}{\sigma\sqrt{2\pi}}e^{-\frac{(x-\mu)^2}{2\sigma^2}}$: $\mu = 7$; $2\sigma^2 = 32 \Rightarrow \sigma = 4$. Der Vorfaktor $\tfrac{1}{4\sqrt{2\pi}}$ bestätigt $\sigma = 4$.

# 2 | Glockenfunktion
? Was passiert mit der Glockenkurve, wenn $\sigma$ größer wird (bei gleichem $\mu$)?
+ Sie wird flacher und breiter.
- Sie wird höher und schmaler.
- Sie verschiebt sich nach rechts.
- Sie bleibt gleich, nur die Fläche wird größer.
= Die Höhe des Maximums ist $\tfrac{1}{\sigma\sqrt{2\pi}}$ – sie sinkt. Weil die Fläche immer 1 bleibt, muss die Kurve breiter werden.

# 2 | Verteilungsfunktion
? Welchen Wert hat $\Phi(0)$ bei der Standardnormalverteilung?
+ $0{,}5$
- $0$
- $1$
- $0{,}399$
= Die Glocke ist symmetrisch zur y-Achse; links von 0 liegt genau die halbe Fläche. ($0{,}399$ ist $\varphi(0)$, die Höhe der Glocke.)

# 2 | Verteilungsfunktion
? Welche Formel gilt wegen der Symmetrie der Glockenkurve?
+ $\Phi(-z) = 1 - \Phi(z)$
- $\Phi(-z) = -\Phi(z)$
- $\Phi(-z) = \Phi(z)$
- $\Phi(-z) = \Phi(z) - 1$
= Die Fläche links von $-z$ ist so groß wie die Fläche rechts von $z$, und die ist $1 - \Phi(z)$.

# 2 | Standardisierung
? $X$ ist normalverteilt mit $\mu = 80$ und $\sigma = 4$. Welchen z-Wert hat $x = 74$?
+ $-1{,}5$
- $1{,}5$
- $-6$
- $-0{,}75$
= $z = \frac{x - \mu}{\sigma} = \frac{74 - 80}{4} = -1{,}5$: 74 liegt 1,5 Standardabweichungen unter dem Mittelwert.

# 2 | Normalverteilung
? $X$ ist normalverteilt mit $\mu = 100$ und $\sigma = 15$. Wie groß ist etwa $P(X \le 115)$?
+ $0{,}841$
- $0{,}5$
- $0{,}159$
- $0{,}683$
= $z = \frac{115 - 100}{15} = 1$, also $P(X \le 115) = \Phi(1) \approx 0{,}841$.

# 2 | Sigma-Regeln
? Wie viel Prozent der Werte einer Normalverteilung liegen etwa im Intervall $[\mu - \sigma;\ \mu + \sigma]$?
+ $68{,}3\,\%$
- $50\,\%$
- $95{,}4\,\%$
- $99{,}7\,\%$
= 1σ-Regel: $\Phi(1) - \Phi(-1) \approx 0{,}683$. Für 2σ sind es ca. 95,4 %, für 3σ ca. 99,7 %.

# 2 | Sigma-Regeln
? Welches symmetrische Intervall enthält **genau 95 %** der Werte?
+ $[\mu - 1{,}96\sigma;\ \mu + 1{,}96\sigma]$
- $[\mu - 2\sigma;\ \mu + 2\sigma]$
- $[\mu - 1{,}64\sigma;\ \mu + 1{,}64\sigma]$
- $[\mu - 2{,}58\sigma;\ \mu + 2{,}58\sigma]$
= $\pm2\sigma$ ergibt 95,4 % – knapp daneben. Für 90 % braucht man $1{,}64\sigma$, für 99 % $2{,}58\sigma$.

# 2 | Sigma-Regeln
? Eine Münze wird 100-mal geworfen. Wie groß ist die Standardabweichung der Anzahl „Kopf“?
+ $5$
- $25$
- $50$
- $10$
= $\sigma = \sqrt{n\,p\,(1-p)} = \sqrt{100\cdot0{,}5\cdot0{,}5} = \sqrt{25} = 5$. (25 ist die Varianz.)

# 2 | Sigma-Regeln
? Wann darf man die Sigma-Regeln auf eine Binomialverteilung anwenden (Faustregel)?
+ wenn $\sigma > 3$ ist
- wenn $n > 3$ ist
- wenn $p = 0{,}5$ ist
- immer
= Laplace-Bedingung $\sigma > 3$: Dann ist das Histogramm ausreichend glockenförmig.

# 3 | Lineare Abhängigkeit
? Drei Vektoren im Raum sind linear abhängig. Was bedeutet das geometrisch?
+ Sie liegen (im selben Punkt angesetzt) in einer Ebene.
- Sie stehen paarweise senkrecht aufeinander.
- Sie sind alle gleich lang.
- Sie spannen den ganzen Raum auf.
= Linear abhängig heißt: Einer lässt sich als Kombination der anderen schreiben – er bringt keine neue Richtung, also bleibt alles in einer Ebene.

# 3 | Lineare Abhängigkeit
? Sind $\vec a = (1, 2, 3)$ und $\vec b = (-2, -4, -6)$ linear abhängig?
+ Ja, denn $\vec b = -2\vec a$.
- Nein, weil sie in entgegengesetzte Richtungen zeigen.
- Nein, weil sie verschieden lang sind.
- Das kann man ohne dritten Vektor nicht sagen.
= Zwei Vektoren sind linear abhängig, wenn einer ein Vielfaches des anderen ist (parallel bzw. antiparallel).

# 3 | Geraden
? Welcher Vektor ist ein Richtungsvektor der Geraden durch $A(1\,|\,0\,|\,2)$ und $B(3\,|\,1\,|\,0)$?
+ $(2, 1, -2)$
- $(4, 1, 2)$
- $(1, 0, 2)$
- $(-2, 1, 2)$
= Richtungsvektor $\vec{AB} = \vec B - \vec A = (3-1,\ 1-0,\ 0-2) = (2, 1, -2)$.

# 3 | Geraden
? Liegt $P(3\,|\,2\,|\,1)$ auf $g:\ \vec X = (1, 0, 1) + \lambda\,(1, 1, 0)$?
+ Ja, für $\lambda = 2$.
- Nein, die dritte Koordinate passt nicht.
- Ja, für $\lambda = 3$.
- Nein, weil $\lambda$ nicht eindeutig ist.
= $1 + \lambda = 3 \Rightarrow \lambda = 2$; $0 + 2 = 2$ ✓; $1 + 0 = 1$ ✓. Alle drei Koordinaten passen.

# 3 | Lage von Geraden
? Zwei Geraden haben **nicht parallele** Richtungsvektoren und **keinen** Schnittpunkt. Wie liegen sie zueinander?
+ windschief
- echt parallel
- identisch
- senkrecht
= Nicht parallel + kein Schnittpunkt = windschief. Das gibt es nur im Raum, nicht in der Ebene.

# 3 | Ebenen
? Welcher Vektor ist ein Normalenvektor der Ebene $E:\ 2x_1 - x_2 + 5x_3 = 7$?
+ $(2, -1, 5)$
- $(2, -1, 7)$
- $(7, 2, -1)$
- $(-1, 5, 7)$
= In der Koordinatenform $n_1x_1 + n_2x_2 + n_3x_3 = d$ stehen links die Koordinaten des Normalenvektors.

# 3 | Ebenen
? Wie liegt die Ebene $E:\ x_1 + x_2 = 3$ im Koordinatensystem?
+ parallel zur $x_3$-Achse
- parallel zur $x_1x_2$-Ebene
- durch den Ursprung
- senkrecht zur $x_3$-Achse
= $x_3$ kommt nicht vor, darf also beliebig sein – die Ebene ist eine „senkrechte Wand“ parallel zur $x_3$-Achse.

# 3 | Ebenen
? Was erkennt man sofort an der Ebene $E:\ 3x_1 - 2x_2 + x_3 = 0$?
+ Sie enthält den Ursprung.
- Sie ist parallel zur $x_1$-Achse.
- Sie ist parallel zur $x_1x_2$-Ebene.
- Sie hat keine Spurpunkte.
= Rechte Seite $d = 0$: Der Punkt $(0\,|\,0\,|\,0)$ erfüllt die Gleichung.

# 3 | Gerade und Ebene
? Für Richtungsvektor $\vec u$ einer Geraden und Normalenvektor $\vec n$ einer Ebene gilt $\vec u\cdot\vec n = 0$. Was folgt?
+ Die Gerade ist parallel zur Ebene oder liegt in ihr.
- Die Gerade schneidet die Ebene senkrecht.
- Die Gerade schneidet die Ebene in genau einem Punkt.
- Die Gerade und die Ebene sind windschief.
= $\vec u \perp \vec n$ heißt: Die Gerade verläuft „in Ebenenrichtung“. Ob sie echt parallel ist oder in der Ebene liegt, entscheidet die Punktprobe.

# 3 | Lage von Ebenen
? Wie liegen $E:\ 2x_1 + 4x_2 - 2x_3 = 6$ und $F:\ x_1 + 2x_2 - x_3 = 3$ zueinander?
+ identisch
- echt parallel
- Sie schneiden sich in einer Geraden.
- senkrecht zueinander
= $E$ ist genau das Doppelte von $F$ – auch die rechte Seite ($6 = 2\cdot3$). Also beschreiben beide dieselbe Ebene.

# 3 | Abstände
? Wie groß ist der Abstand von $P(1\,|\,2\,|\,3)$ zur Ebene $E:\ 2x_1 + x_2 + 2x_3 = 1$?
+ $3$
- $9$
- $\tfrac{10}{3}$
- $1$
= Hesse'sche Normalform mit $|\vec n| = \sqrt{4+1+4} = 3$: $d = \frac{|2 + 2 + 6 - 1|}{3} = \frac93 = 3$.

# 3 | Abstände
? Wie bestimmt man den Abstand zweier **paralleler** Geraden?
+ Man berechnet den Abstand eines beliebigen Punktes der einen Geraden zur anderen Geraden.
- Man berechnet den Abstand der beiden Richtungsvektoren.
- Man setzt die Geraden gleich und löst das Gleichungssystem.
- Parallele Geraden haben immer den Abstand 0.
= Parallele Geraden haben überall denselben Abstand – die Aufgabe wird zu einer Punkt-Gerade-Abstandsaufgabe.

# 3 | Schnittwinkel
? Für den Winkel zwischen einer **Geraden und einer Ebene** verwendet man …
+ den Sinus, weil man mit dem Normalenvektor rechnet
- den Kosinus wie bei zwei Geraden
- den Tangens
- immer 90° minus den Winkel zwischen den Normalenvektoren
= Der Winkel zwischen $\vec u$ und $\vec n$ ist der Ergänzungswinkel zu 90°. Wegen $\cos(90° - \alpha) = \sin\alpha$ gilt $\sin\alpha = \frac{|\vec u\cdot\vec n|}{|\vec u|\,|\vec n|}$.

# 3 | Schnittwinkel
? Welchen Winkel schließen die Vektoren $(1, 0, 0)$ und $(1, 1, 0)$ ein?
+ $45°$
- $30°$
- $60°$
- $90°$
= $\cos\alpha = \frac{1}{1\cdot\sqrt2} = \frac{1}{\sqrt2} \Rightarrow \alpha = 45°$.

# 3 | Kugeln
? Welchen Mittelpunkt und Radius hat $K:\ (x_1 - 2)^2 + (x_2 + 1)^2 + x_3^2 = 16$?
+ $M(2\,|\,-1\,|\,0)$, $r = 4$
- $M(-2\,|\,1\,|\,0)$, $r = 4$
- $M(2\,|\,-1\,|\,0)$, $r = 16$
- $M(2\,|\,1\,|\,0)$, $r = 4$
= $(x_2 + 1)^2 = (x_2 - (-1))^2 \Rightarrow m_2 = -1$. Rechts steht $r^2 = 16$, also $r = 4$.

# 3 | Kugeln
? Wann schneidet eine Ebene eine Kugel (Mittelpunkt $M$, Radius $r$) in einem Kreis?
+ wenn der Abstand von $M$ zur Ebene kleiner als $r$ ist
- wenn der Abstand von $M$ zur Ebene gleich $r$ ist
- wenn der Abstand von $M$ zur Ebene größer als $r$ ist
- immer
= $d < r$: Schnittkreis; $d = r$: Berührpunkt (Tangentialebene); $d > r$: kein gemeinsamer Punkt.

# 3 | Kugeln
? Welcher Vektor ist Normalenvektor der Tangentialebene an eine Kugel im Berührpunkt $P$?
+ $\vec{MP}$ (vom Mittelpunkt zum Berührpunkt)
- der Ortsvektor von $P$
- der Ortsvektor von $M$
- ein beliebiger Vektor durch $P$
= Die Tangentialebene steht senkrecht auf dem Radius zum Berührpunkt.

# 4 | Verknüpfte Funktionen
? Wie lautet die Ableitung von $f(x) = x\,e^{-x}$?
+ $(1 - x)\,e^{-x}$
- $-e^{-x}$
- $(x - 1)\,e^{-x}$
- $e^{-x}$
= Produktregel: $1\cdot e^{-x} + x\cdot(-e^{-x}) = (1 - x)e^{-x}$. Die innere Ableitung von $-x$ liefert das Minus.

# 4 | Verknüpfte Funktionen
? Welchen Grenzwert hat $x^2\,e^{-x}$ für $x \to \infty$?
+ $0$
- $\infty$
- $1$
- Der Grenzwert existiert nicht.
= Die Exponentialfunktion wächst schneller als jede Potenz – $e^{-x}$ „gewinnt“ gegen $x^2$.

# 4 | Verknüpfte Funktionen
? Welche Ableitung hat $f(x) = \ln(x^2 + 1)$?
+ $\dfrac{2x}{x^2 + 1}$
- $\dfrac{1}{x^2 + 1}$
- $\dfrac{1}{2x}$
- $2x\ln(x^2 + 1)$
= Kettenregel: äußere Ableitung $\frac{1}{x^2+1}$, innere Ableitung $2x$.

# 4 | Funktionenscharen
? Wo liegt der Scheitel der Parabel $f_a(x) = x^2 - a\,x$?
+ bei $x = \tfrac a2$
- bei $x = a$
- bei $x = -\tfrac a2$
- bei $x = 0$
= $f_a'(x) = 2x - a = 0 \Rightarrow x = \tfrac a2$. Der Parameter $a$ wird beim Rechnen wie eine Zahl behandelt.

# 4 | Funktionenscharen
? Welche Punkte haben **alle** Graphen der Schar $f_a(x) = a\,x^2 + x$ gemeinsam?
+ nur den Ursprung $(0\,|\,0)$
- keine
- $(1\,|\,1)$ und $(0\,|\,0)$
- alle Punkte der Geraden $y = x$
= $f_a(x) = f_b(x) \Leftrightarrow (a - b)\,x^2 = 0 \Leftrightarrow x = 0$ (für $a \ne b$). Also nur $(0\,|\,0)$.

# 4 | Parameter bestimmen
? Ein Graph soll den **Tiefpunkt** $T(2\,|\,-1)$ haben. Welche Gleichungen ergeben sich daraus?
+ $f(2) = -1$ und $f'(2) = 0$
- nur $f(2) = -1$
- nur $f'(2) = 0$
- $f'(2) = -1$ und $f''(2) = 0$
= Ein Extrempunkt enthält zwei Informationen: Der Punkt liegt auf dem Graphen, und die Tangente ist waagrecht. Am Ende mit $f''(2) > 0$ überprüfen!

# 4 | Parameter bestimmen
? Der Graph einer ganzrationalen Funktion ist **punktsymmetrisch zum Ursprung**. Was folgt für den Funktionsterm?
+ Er enthält nur ungerade Exponenten.
- Er enthält nur gerade Exponenten.
- Er hat kein absolutes Glied, sonst nichts.
- Der Leitkoeffizient ist 1.
= Nur ungerade Potenzen erfüllen $f(-x) = -f(x)$. Dadurch spart man Parameter beim Ansatz.

# 4 | Parameter bestimmen
? Ein Bestand wächst nach $N(t) = N_0\,e^{kt}$ und verdoppelt sich alle 3 Stunden. Wie groß ist $k$?
+ $\dfrac{\ln2}{3}$
- $\dfrac23$
- $3\ln2$
- $\dfrac{3}{\ln2}$
= $e^{3k} = 2 \Rightarrow 3k = \ln2 \Rightarrow k = \frac{\ln2}{3} \approx 0{,}231$.

# 4 | Extremwertprobleme
? Wozu dient bei einer Extremwertaufgabe die **Nebenbedingung**?
+ um die Zielfunktion auf eine Variable zu reduzieren
- um die Ableitung zu vereinfachen
- um zu prüfen, ob ein Maximum oder Minimum vorliegt
- um die Einheiten umzurechnen
= Die Zielfunktion hängt oft von zwei Größen ab (z. B. $r$ und $h$). Die Nebenbedingung (z. B. festes Volumen) liefert eine Beziehung, mit der man eine Größe ersetzt.

# 4 | Extremwertprobleme
? Warum muss man bei Extremwertaufgaben auch die **Randwerte** des Definitionsbereichs prüfen?
+ Das gesuchte globale Extremum kann am Rand liegen.
- Weil die Ableitung am Rand immer 0 ist.
- Weil am Rand immer ein Wendepunkt liegt.
- Das muss man nicht – es reicht $f'(x) = 0$.
= $f'(x) = 0$ findet nur lokale Extrema im Inneren. Ein größerer oder kleinerer Wert am Rand wäre das eigentliche Optimum.

# 4 | Extremwertprobleme
? Eine zylinderförmige Dose mit festem Volumen soll möglichst wenig Material verbrauchen. Welche Form ergibt sich?
+ Höhe = Durchmesser ($h = 2r$)
- Höhe = Radius ($h = r$)
- Höhe = halber Radius
- möglichst hoch und schmal
= Aus $O(r) = 2\pi r^2 + \frac{2V}{r}$ und $O'(r) = 0$ folgt $r^3 = \frac{V}{2\pi}$ und damit $h = \frac{V}{\pi r^2} = 2r$.

# 4 | Sachzusammenhänge
? Eine Konzentration $c(t)$ nimmt „am stärksten ab“. Was gilt an dieser Stelle?
+ $c'$ ist minimal, also hat $c$ dort eine Wendestelle.
- $c'(t) = 0$
- $c$ hat dort ein Minimum.
- $c(t) = 0$
= Die Abnahmerate ist $c'$. Ihr Minimum findet man mit $c'' = 0$ – das ist eine Wendestelle von $c$.

# 4 | Sachzusammenhänge
? Wie berechnet man den **Mittelwert** einer Funktion $f$ auf dem Intervall $[a;b]$?
+ $\dfrac{1}{b - a}\displaystyle\int_a^b f(x)\,dx$
- $\dfrac{f(a) + f(b)}{2}$
- $\displaystyle\int_a^b f(x)\,dx$
- $\dfrac{f(b) - f(a)}{b - a}$
= Die Fläche unter dem Graphen wird in ein Rechteck gleicher Breite umgeschichtet; seine Höhe ist der Mittelwert. ($\frac{f(b)-f(a)}{b-a}$ ist die mittlere **Änderungsrate**.)

# 4 | Sachzusammenhänge
? Wie löst man die Gleichung $10\,t\,e^{-0{,}5t} = 5$?
+ numerisch, z. B. mit dem Taschenrechner, weil sie algebraisch nicht lösbar ist
- durch Logarithmieren beider Seiten
- durch Ausklammern von $t$
- mit der Mitternachtsformel
= $t$ steht als Faktor **und** im Exponenten. Logarithmieren führt zu $\ln t - 0{,}5t = \ln 0{,}5$ – auch das lässt sich nicht nach $t$ auflösen.

# 4 | Sachzusammenhänge
? Was bedeutet es, ein Ergebnis zu **validieren**?
+ das Ergebnis im Sachzusammenhang auf Plausibilität und Grenzen des Modells zu prüfen
- das Ergebnis auf zwei Nachkommastellen zu runden
- die Rechnung ein zweites Mal genau gleich durchzuführen
- das Ergebnis in eine Tabelle einzutragen
= Beispiel: Passt eine berechnete Dosenform zu echten Dosen? Gilt das Medikamentenmodell auch bei einer zweiten Tablette? Ein mathematisches Ergebnis ist nur so gut wie das Modell.
`;

/* ---- Parser: wandelt den Text in eine Liste von Fragen um ---------------- */
function parseFragen(text) {
  const hash = s => { let h = 0; for (const c of s) h = (h * 31 + c.charCodeAt(0)) | 0; return (h >>> 0).toString(36); };
  return text.split(/\n\s*\n/).map(b => b.trim()).filter(Boolean).map(block => {
    const q = { lb: 0, thema: "", frage: "", richtig: "", falsch: [], erklaerung: "" };
    for (const line of block.split("\n")) {
      const tag = line[0], val = line.slice(1).trim();
      if (tag === "#") { const [lb, thema] = val.split("|"); q.lb = parseInt(lb); q.thema = (thema || "").trim(); }
      else if (tag === "?") q.frage = val;
      else if (tag === "+") q.richtig = val;
      else if (tag === "-") q.falsch.push(val);
      else if (tag === "=") q.erklaerung = val;
    }
    q.id = q.lb + "-" + hash(q.frage);
    return q;
  }).filter(q => q.lb && q.frage && q.richtig);
}

const FRAGEN = parseFragen(FRAGEN_TEXT);
