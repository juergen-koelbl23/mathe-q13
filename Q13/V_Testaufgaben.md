# V Testaufgaben

Fünf Aufgaben im Stil der Tests aus dem Schulbuch (sinngemäß wiedergegeben, Grafiken neu gezeichnet). Alle drehen sich um die Integralrechnung aus Kapitel I und verbinden sie mit Funktionenscharen und Sachzusammenhängen aus Kapitel IV. Die Buchnummer steht jeweils in Klammern.

---

## 1 Fläche zwischen Parabel und Tangente (Test 2, Nr. 17)

**Aufgabe 1**
Der Graph $G_f$ ist eine Parabel mit dem Scheitel $S(3\,|\,1)$, die durch $P(5\,|\,1{,}5)$ verläuft. Die Gerade $t$ ist die Tangente an $G_f$ im Punkt $P$; sie hat die Steigung $m = f'(5) = 0{,}5$. Berechne den Inhalt der gefärbten Fläche zwischen $G_f$, $t$ und der y-Achse.
![Parabel mit Tangente](Q13/img/V_17_parabel_tangente.svg)

**Lösung**
**Plan:** Für eine Fläche zwischen zwei Graphen braucht man beide Funktionsterme und die Grenzen. Gegeben sind aber nur Punkte und eine Steigung – also müssen die Terme zuerst aus den Angaben aufgestellt werden (Parameter aus Bedingungen bestimmen, vgl. Kapitel IV, Abschnitt 3).

**Schritt 1 – Parabelgleichung:** Bei bekanntem Scheitel $S(x_S\,|\,y_S)$ verwendet man die **Scheitelform** $f(x) = a(x - x_S)^2 + y_S$:
$f(x) = a(x - 3)^2 + 1$
$P$ einsetzen: $f(5) = a\cdot2^2 + 1 = 1{,}5 \Rightarrow 4a = 0{,}5 \Rightarrow a = \tfrac18$
$f(x) = \tfrac18(x - 3)^2 + 1$
Kontrolle mit der angegebenen Steigung: $f'(x) = \tfrac14(x - 3)$, $f'(5) = \tfrac14\cdot2 = 0{,}5$ ✓

**Schritt 2 – Tangentengleichung:** Gerade durch $P(5\,|\,1{,}5)$ mit Steigung $0{,}5$ (Punkt-Steigungs-Form):
$t(x) = 0{,}5\,(x - 5) + 1{,}5 = 0{,}5x - 1$
(Kontrolle am Bild: $t$ schneidet die y-Achse bei $-1$ und die x-Achse bei $2$ ✓)

**Schritt 3 – Grenzen und „oben/unten“:** Die Fläche reicht von der y-Achse ($x = 0$) bis zum Berührpunkt ($x = 5$). Eine Tangente an eine nach oben geöffnete Parabel liegt **unterhalb** der Parabel, also ist $G_f$ der obere Graph.

**Schritt 4 – Integral der Differenz:**
$f(x) - t(x) = \tfrac18(x^2 - 6x + 9) + 1 - 0{,}5x + 1 = \tfrac18(x^2 - 6x + 9 + 16 - 4x) = \tfrac18(x^2 - 10x + 25) = \tfrac18(x - 5)^2$
Schön: Die Differenz ist ein Quadrat mit **doppelter Nullstelle bei 5** – genau das kennzeichnet einen Berührpunkt.
$A = \displaystyle\int_0^5 \tfrac18(x - 5)^2\,dx = \left[\tfrac{1}{24}(x - 5)^3\right]_0^5 = 0 - \tfrac{1}{24}\cdot(-125) = \tfrac{125}{24} \approx 5{,}21$ FE
(Stammfunktion von $(x - 5)^2$ mit der Regel für lineare Verkettung: $\tfrac13(x - 5)^3$.)

**Wichtig:** Dass $t$ zwischen 0 und 2 unterhalb der x-Achse verläuft, spielt keine Rolle. Bei der Fläche **zwischen zwei Graphen** zählt nur „oberer minus unterer Graph“, nicht die Lage zur x-Achse.

---

## 2 Fläche bei einer Funktionenschar (Test 2, Nr. 18)

**Aufgabe 2**
Für $t > 0$ ist die Schar $h_t(x) = x^2 - t^2$ gegeben. Jeder Graph schließt mit der x-Achse eine Fläche ein.
a) Bestimme ihren Inhalt $A(t)$ in Abhängigkeit von $t$.
b) Für welches $t$ beträgt der Flächeninhalt 36?

**Lösung**
**Idee:** Man rechnet wie bei einer normalen Funktion; $t$ wird wie eine feste Zahl behandelt. Das Ergebnis ist dann ein **Term in $t$**.
![Graphen der Schar für t = 1, 2, 3](Q13/img/V_18_schar.svg)

a) **Grenzen = Nullstellen:** $x^2 - t^2 = (x - t)(x + t) = 0 \Rightarrow x = -t \ \lor\ x = t$
Zwischen den Nullstellen liegt die nach oben geöffnete Parabel **unterhalb** der x-Achse (z. B. $h_t(0) = -t^2 < 0$).
$\displaystyle\int_{-t}^{t}(x^2 - t^2)\,dx = \left[\tfrac13x^3 - t^2x\right]_{-t}^{t} = \left(\tfrac13t^3 - t^3\right) - \left(-\tfrac13t^3 + t^3\right) = -\tfrac23t^3 - \tfrac23t^3 = -\tfrac43t^3$
Achtung beim Integrieren: Die Integrationsvariable ist $x$; $t^2$ ist eine **Konstante**, ihre Stammfunktion ist $t^2x$.
Der Flächeninhalt ist der Betrag: $A(t) = \tfrac43t^3$
(Alternative über die Symmetrie: $A(t) = 2\cdot\left|\int_0^t (x^2 - t^2)\,dx\right| = 2\cdot\tfrac23t^3$.)

b) $\tfrac43t^3 = 36 \Rightarrow t^3 = 27 \Rightarrow t = 3$
Kontrolle: $A(3) = \tfrac43\cdot27 = 36$ ✓ (rote Fläche in der Abbildung)

---

## 3 Segelflugzeug (Test 1, Nr. 10)

**Aufgabe 3**
Die Vertikalgeschwindigkeit eines Segelflugzeugs (in $\tfrac{\text{m}}{\text{s}}$, $t$ in Sekunden) wird für $0 \le t \le 90$ beschrieben durch
$v(t) = 7\cdot10^{-5}\cdot t\,(t - 40)\,(t - 90)$.
Zu Beginn ($t = 0$) fliegt das Flugzeug in 400 m Höhe. Bei $v(t) > 0$ steigt es.
![Graph der Vertikalgeschwindigkeit](Q13/img/V_10_geschwindigkeit.svg)
a) Berechne die Flughöhe nach 30 Sekunden und nach einer Minute.
b) Wann erreicht das Flugzeug im Beobachtungszeitraum seine größte Höhe? Wie hoch ist es dann?
c) Begründe, dass es sich 80 Sekunden nach Beginn in etwa 370 m Höhe befindet.
d) Wann erreicht es erstmals wieder die Ausgangshöhe?

**Lösung**
**Idee:** $v(t)$ ist die **Änderungsrate** der Höhe. Das Integral liefert die Höhenänderung, also gilt (vgl. Kapitel I, Abschnitt 7):
$$H(x) = \underbrace{400}_{\text{Anfangshöhe}} + \underbrace{\int_0^x v(t)\,dt}_{\text{Höhenänderung}}$$

**Stammfunktion vorbereiten:** Produkte kann man nicht direkt integrieren – erst ausmultiplizieren:
$t\,(t - 40)(t - 90) = t\,(t^2 - 130t + 3600) = t^3 - 130t^2 + 3600t$
$\displaystyle\int_0^x v(t)\,dt = 7\cdot10^{-5}\left[\tfrac14t^4 - \tfrac{130}{3}t^3 + 1800t^2\right]_0^x$
Damit: $H(x) = 400 + 7\cdot10^{-5}\left(\tfrac14x^4 - \tfrac{130}{3}x^3 + 1800x^2\right)$

a) $x = 30$: Klammer $= 202\,500 - 1\,170\,000 + 1\,620\,000 = 652\,500$
$H(30) = 400 + 7\cdot10^{-5}\cdot652\,500 \approx 400 + 45{,}7 = 445{,}7\,\text{m}$
$x = 60$: Klammer $= 3\,240\,000 - 9\,360\,000 + 6\,480\,000 = 360\,000$
$H(60) = 400 + 25{,}2 = 425{,}2\,\text{m}$
Plausibel: Bis $t = 40$ steigt das Flugzeug, danach sinkt es – nach 60 s ist es schon wieder tiefer als nach 30 s.

b) **Maximale Höhe** dort, wo $H' = v$ das Vorzeichen von + nach − wechselt. Nullstellen von $v$: $t = 0;\ 40;\ 90$. Laut Graph ist $v > 0$ auf $]0;40[$ und $v < 0$ auf $]40;90[$ → Maximum bei $t = 40$.
Klammer bei $x = 40$: $640\,000 - 2\,773\,333{,}3 + 2\,880\,000 = 746\,666{,}7$
$H(40) = 400 + 52{,}3 \approx 452{,}3\,\text{m}$
(Randwerte: $H(0) = 400$, $H(90) \approx 357$ – beide kleiner.)

c) Klammer bei $x = 80$: $10\,240\,000 - 22\,186\,666{,}7 + 11\,520\,000 = -426\,666{,}7$
$H(80) = 400 + 7\cdot10^{-5}\cdot(-426\,666{,}7) \approx 400 - 29{,}9 = 370{,}1\,\text{m} \approx 370\,\text{m}$ ✓
**Anschaulich:** Die Fläche zwischen $G_v$ und t-Achse von 40 bis 80 (unterhalb) ist größer als die von 0 bis 40 (oberhalb). Die Bilanz ist negativ – das Flugzeug ist tiefer als am Start.

d) **Ausgangshöhe** heißt $H(x) = 400$, also Höhenänderung 0:
$\tfrac14x^4 - \tfrac{130}{3}x^3 + 1800x^2 = 0 \Leftrightarrow x^2\left(\tfrac14x^2 - \tfrac{130}{3}x + 1800\right) = 0$
$x = 0$ ist der Start. Sonst (mal 12): $3x^2 - 520x + 21\,600 = 0$
$x = \dfrac{520 \pm\sqrt{520^2 - 4\cdot3\cdot21\,600}}{6} = \dfrac{520 \pm\sqrt{11\,200}}{6}$ → $x_1 \approx 69{,}0$, $x_2 \approx 104{,}3$
$x_2$ liegt außerhalb des Modellzeitraums. Nach etwa **69 Sekunden** ist das Flugzeug wieder in 400 m Höhe.
Kontrolle: $H(60) \approx 425 > 400$ und $H(80) \approx 370 < 400$ – der Wert 69 liegt dazwischen ✓
![Flughöhe H(t)](Q13/img/V_10_hoehe.svg)

---

## 4 Zwei Autos auf der Teststrecke (Test 2, Nr. 20)

**Aufgabe 4**
Auto A startet auf einer Teststrecke, Auto B 20 Sekunden später von derselben Startlinie. Die Geschwindigkeiten (in $\tfrac{\text{m}}{\text{s}}$, $t$ in Sekunden ab dem Start von A) sind
$v_A(t) = 50\left(1 - e^{-0{,}03t}\right)$ und $v_B(t) = 70\left(1 - e^{-0{,}09(t - 20)}\right)$ für $t \ge 20$.
a) Skizziere beide Geschwindigkeitsverläufe in einem t-v-Diagramm.
b) Welche Strecke hat Auto A zurückgelegt, wenn Auto B startet?
c) Bestimme den Geschwindigkeitsunterschied 20 Sekunden nach dem Start von B und den Abstand der Autos zu diesem Zeitpunkt.
d) Deute $\int_0^x v_A(t)\,dt - \int_{20}^x v_B(t)\,dt$ im Sachzusammenhang. Begründe, dass Auto A zum Zeitpunkt $t = z$ mit $\int_0^z v_A(t)\,dt - \int_{20}^z v_B(t)\,dt = 0$ von B überholt wird.
e) Bestimme mit einer dynamischen Mathematiksoftware (oder dem Taschenrechner) den größten Abstand der Autos und den Zeitpunkt $z$ aus d).

**Lösung**
a) **Eigenschaften ablesen:**
- $v_A(0) = 50(1 - 1) = 0$: A startet aus dem Stand. Für $t \to \infty$ geht $e^{-0{,}03t} \to 0$, also $v_A \to 50$: A nähert sich der Höchstgeschwindigkeit $50\,\tfrac{\text{m}}{\text{s}}$ (180 km/h).
- $v_B(20) = 0$, $v_B \to 70\,\tfrac{\text{m}}{\text{s}}$ (252 km/h). Der größere Faktor $0{,}09$ im Exponenten bedeutet: B beschleunigt **schneller**.
- Beide Graphen steigen streng monoton und sind rechtsgekrümmt (Beschleunigung nimmt ab).
![Geschwindigkeiten beider Autos](Q13/img/V_20_geschwindigkeiten.svg)

b) **Weg = Integral der Geschwindigkeit:**
Stammfunktion von $e^{-0{,}03t}$ ist $\tfrac{1}{-0{,}03}e^{-0{,}03t}$ (lineare Verkettung), also
$s_A(x) = \displaystyle\int_0^x 50\left(1 - e^{-0{,}03t}\right)dt = 50\left[t + \tfrac{1}{0{,}03}e^{-0{,}03t}\right]_0^x = 50\left(x + \tfrac{e^{-0{,}03x} - 1}{0{,}03}\right)$
$s_A(20) = 50\left(20 + \tfrac{e^{-0{,}6} - 1}{0{,}03}\right) \approx 50\cdot(20 - 15{,}04) \approx 248\,\text{m}$

c) 20 s nach dem Start von B ist $t = 40$:
$v_A(40) = 50(1 - e^{-1{,}2}) \approx 34{,}9\,\tfrac{\text{m}}{\text{s}}$, $\ v_B(40) = 70(1 - e^{-1{,}8}) \approx 58{,}4\,\tfrac{\text{m}}{\text{s}}$
Unterschied: B ist um etwa $23{,}5\,\tfrac{\text{m}}{\text{s}}$ (≈ 85 km/h) schneller.
Abstand = Weg von A minus Weg von B:
$s_A(40) = 50\left(40 + \tfrac{e^{-1{,}2} - 1}{0{,}03}\right) \approx 835{,}3\,\text{m}$
$s_B(40) = \displaystyle\int_{20}^{40} 70\left(1 - e^{-0{,}09(t - 20)}\right)dt = 70\left[t + \tfrac{1}{0{,}09}e^{-0{,}09(t - 20)}\right]_{20}^{40} = 70\left(20 + \tfrac{e^{-1{,}8} - 1}{0{,}09}\right) \approx 750{,}8\,\text{m}$
Abstand $\approx 835{,}3 - 750{,}8 \approx 84{,}5\,\text{m}$ – A liegt noch vorne, aber B holt schnell auf.

d) **Deutung:**
- $\int_0^x v_A(t)\,dt$ = Strecke, die A bis zum Zeitpunkt $x$ zurückgelegt hat.
- $\int_{20}^x v_B(t)\,dt$ = Strecke von B bis zum Zeitpunkt $x$ (B fährt erst ab $t = 20$, daher die untere Grenze 20).
- Die Differenz ist der **Vorsprung von A** zum Zeitpunkt $x$ (gleiche Startlinie!). Positiv: A vorne, negativ: B vorne.
**Überholen bei $z$:** Ist die Differenz 0, sind beide **an derselben Stelle**. Zu diesem Zeitpunkt ist B schneller ($v_B(z) > v_A(z)$, siehe e). Der Vorsprung von A nimmt also weiter ab und wird negativ – B zieht an A vorbei.

e) **Größter Abstand:** $D(x) = \int_0^x v_A\,dt - \int_{20}^x v_B\,dt$ ist maximal, wenn $D'(x) = v_A(x) - v_B(x) = 0$ ist (Hauptsatz!) – also wenn beide **gleich schnell** sind. Vorher ist A schneller (Abstand wächst), danach B (Abstand schrumpft).
Die Gleichung $50(1 - e^{-0{,}03t}) = 70(1 - e^{-0{,}09(t - 20)})$ ist nicht algebraisch lösbar → numerisch:
$t \approx 25{,}3\,\text{s}$, größter Abstand $D(25{,}3) \approx 303\,\text{m}$
**Überholzeitpunkt:** $D(z) = 0$ numerisch → $z \approx 43{,}5\,\text{s}$ (nach etwa 959 m; dann ist $v_A \approx 36{,}4$ und $v_B \approx 61{,}5\,\tfrac{\text{m}}{\text{s}}$).
![Abstand der Autos D(t)](Q13/img/V_20_abstand.svg)
In GeoGebra z. B.: `D(x) = Integral(vA, 0, x) - Integral(vB, 20, x)`, dann `Extremum(D, 20, 40)` und `Nullstelle(D, 30, 60)`.

---

## 5 Glasschale als Rotationskörper (Test 2, Nr. 13)

**Aufgabe 5**
Die Fläche zwischen den Graphen von $f(x) = 0{,}5x + 1$ und $g(x) = 1{,}5\sqrt{x - 1}$ und der x-Achse über $[0;4]$ (in der Abbildung $A_1$ und $A_2$) rotiert um die x-Achse. So entsteht der Glaskörper einer kleinen Schale (Angaben in cm).
![Querschnitt der Schale](Q13/img/V_13_schale.svg)
a) Wie viel passt in die Schale?
b) Das Glas hat die Dichte $2{,}5\,\tfrac{\text{g}}{\text{cm}^3}$. Bestimme die Masse der Schale.
c) Deute $f(4) - g(4)$ im Sachzusammenhang.
d) Die Schale wird mit 20 ml Wasser gefüllt, mit einem ebenen Deckel verschlossen und kopfüber auf den Deckel gestellt. Wie hoch steht das Wasser jetzt?

**Lösung**
**Die Form verstehen:** Die Schale liegt „auf der Seite“; ihre Symmetrieachse ist die x-Achse, die Öffnung ist bei $x = 4$.
- $G_f$ beschreibt die **Außenwand**, $G_g$ die **Innenwand**.
- Von $x = 0$ bis $x = 1$ (Fläche $A_1$) ist alles Glas – das ist der 1 cm dicke **Boden**.
- Der **Hohlraum** entsteht durch Rotation der Fläche unter $G_g$ von 1 bis 4.

a) **Fassungsvermögen = Volumen des Hohlraums** ($V = \pi\int g(x)^2\,dx$):
$g(x)^2 = 2{,}25\,(x - 1)$ – die Wurzel verschwindet durchs Quadrieren.
$V_{\text{innen}} = \pi\displaystyle\int_1^4 2{,}25\,(x - 1)\,dx = 2{,}25\pi\left[\tfrac12(x - 1)^2\right]_1^4 = 2{,}25\pi\cdot4{,}5 = 10{,}125\pi \approx 31{,}8\,\text{cm}^3$
In die Schale passen also etwa 31,8 ml.

b) **Glasvolumen = Außenkörper minus Hohlraum:**
$V_{\text{außen}} = \pi\displaystyle\int_0^4 (0{,}5x + 1)^2\,dx = \pi\int_0^4 (0{,}25x^2 + x + 1)\,dx = \pi\left[\tfrac{1}{12}x^3 + \tfrac12x^2 + x\right]_0^4 = \pi\left(\tfrac{16}{3} + 8 + 4\right) = \tfrac{52}{3}\pi \approx 54{,}5\,\text{cm}^3$
(Typischer Fehler: $(0{,}5x + 1)^2 = 0{,}25x^2 + 1$ – die binomische Formel liefert auch den Mittelterm $x$!)
$V_{\text{Glas}} = \tfrac{52}{3}\pi - \tfrac{81}{8}\pi = \tfrac{416 - 243}{24}\pi = \tfrac{173}{24}\pi \approx 22{,}6\,\text{cm}^3$
Masse = Dichte · Volumen: $m \approx 2{,}5\,\tfrac{\text{g}}{\text{cm}^3}\cdot22{,}65\,\text{cm}^3 \approx 56{,}6\,\text{g}$

c) $f(4) - g(4) = 3 - 1{,}5\sqrt3 \approx 3 - 2{,}60 = 0{,}40$
$f(4)$ ist der äußere, $g(4)$ der innere Radius am oberen Rand. Die Differenz ist die **Wandstärke am Rand** der Schale: etwa 4 mm.

d) **Neue Lage:** Kopfüber steht die Schale auf dem Deckel, die Öffnung ($x = 4$) ist jetzt **unten**. Das Wasser füllt den Hohlraum von $x = 4$ aus „nach oben“ bis zu einer Stelle $x = a$. Gesucht ist $a$ mit
$\pi\displaystyle\int_a^4 g(x)^2\,dx = 20$
$2{,}25\pi\left[\tfrac12(x - 1)^2\right]_a^4 = 1{,}125\pi\left(9 - (a - 1)^2\right) = 20$
$(a - 1)^2 = 9 - \dfrac{20}{1{,}125\pi} \approx 9 - 5{,}659 = 3{,}341 \Rightarrow a - 1 \approx 1{,}828 \Rightarrow a \approx 2{,}83$
Wasserhöhe über dem Deckel: $4 - a \approx 1{,}17\,\text{cm}$
**Plausibilitätscheck:** Aufrecht (Wasser am Boden bei $x = 1$) stünde das Wasser $\sqrt{20/(1{,}125\pi)} \approx 2{,}38\,\text{cm}$ hoch. Kopfüber ist der Wasserspiegel niedriger, weil die Schale an der Öffnung am **breitesten** ist – dort verteilt sich das Wasser auf eine größere Fläche ✓ (Deckeldicke vernachlässigt.)
