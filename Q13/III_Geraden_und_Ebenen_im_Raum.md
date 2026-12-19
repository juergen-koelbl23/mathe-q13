# III Geraden und Ebenen im Raum

Schreibweise: Vektoren als Spalten, hier platzsparend als $(a_1, a_2, a_3)$ notiert.

---

## 1 Lineare Abhängigkeit und Unabhängigkeit

**Aufgabe 1.1**
Untersuche auf lineare Abhängigkeit:
a) $\vec a = (1, 2, 3)$, $\vec b = (2, -1, 0)$, $\vec c = (4, 3, 6)$
b) $\vec a = (1, 0, 1)$, $\vec b = (0, 1, 1)$, $\vec c = (1, 1, 0)$

**Lösung**
**Was bedeutet „linear abhängig“?**
Drei Vektoren heißen linear abhängig, wenn sich (mindestens) einer von ihnen als Kombination der anderen schreiben lässt, z. B. $\vec c = r\vec a + s\vec b$. Der Vektor $\vec c$ bringt dann keine neue Richtung mehr hinzu – er lässt sich aus $\vec a$ und $\vec b$ „zusammenbauen“.
Geometrisch: Die drei Vektoren liegen (wenn man sie im selben Punkt ansetzt) **in einer Ebene**. Linear unabhängige Vektoren spannen dagegen den ganzen Raum auf.

Die allgemeine Definition lautet: $\vec a, \vec b, \vec c$ sind linear unabhängig, wenn die Gleichung $r\vec a + s\vec b + t\vec c = \vec 0$ **nur** die Lösung $r = s = t = 0$ hat.

Es gibt zwei gängige Verfahren, die zum selben Ergebnis führen:

**Verfahren 1 – Linearkombination ansetzen (verwendet in a)**
Man versucht, $\vec c$ aus $\vec a$ und $\vec b$ zu erzeugen. Das liefert ein Gleichungssystem mit 3 Gleichungen (eine pro Koordinate) und 2 Unbekannten $r, s$.
- Hat es eine Lösung → $\vec c$ ist Kombination von $\vec a, \vec b$ → **linear abhängig**.
- Hat es keine Lösung **und** sind $\vec a, \vec b$ nicht parallel → **linear unabhängig**.
(Achtung: Wären $\vec a$ und $\vec b$ parallel, wären die drei Vektoren in jedem Fall abhängig.)

a) Ansatz $\vec c = r\vec a + s\vec b$, koordinatenweise:
$\text{I:}\ \ r + 2s = 4$
$\text{II:}\ \ 2r - s = 3$
$\text{III:}\ \ 3r + 0\cdot s = 6$
Gleichung III enthält nur $r$ → $r = 2$. Eingesetzt in I: $2 + 2s = 4 \Rightarrow s = 1$.
**Probe in II** (wichtig – erst sie entscheidet!): $2\cdot2 - 1 = 3$ ✓
Also gilt $\vec c = 2\vec a + \vec b$ → die Vektoren sind **linear abhängig**.

b) mit Verfahren 1: Ansatz $\vec c = r\vec a + s\vec b$:
$\text{I:}\ \ r = 1$, $\ \text{II:}\ \ s = 1$, $\ \text{III:}\ \ r + s = 0$ → $1 + 1 = 0$ ✗ Widerspruch.
$\vec c$ lässt sich also nicht aus $\vec a, \vec b$ erzeugen, und $\vec a, \vec b$ sind nicht parallel → **linear unabhängig**.

**Verfahren 2 – Determinante (hier zur Kontrolle von b)**
➕ *Zusatz – über den Lehrplan hinaus:* Die Determinante steht nicht im LehrplanPLUS; Verfahren 1 genügt immer. Sie ist aber eine schnelle Kontrolle.
Man schreibt die drei Vektoren als Spalten in eine $3\times3$-Matrix und berechnet deren Determinante.
- $\det \ne 0$ → **linear unabhängig**
- $\det = 0$ → **linear abhängig**

Anschaulich ist $|\det|$ das Volumen des **Spats** (schiefer Quader), den die drei Vektoren aufspannen. Liegen sie in einer Ebene, ist der Spat „platt“ und hat das Volumen 0.

Berechnung mit der **Regel von Sarrus**: Man schreibt die ersten beiden Spalten noch einmal rechts daneben, addiert die drei Produkte entlang der Hauptdiagonalen (↘) und subtrahiert die drei Produkte entlang der Nebendiagonalen (↙):
$$\det\begin{pmatrix} a_1 & b_1 & c_1\\ a_2 & b_2 & c_2\\ a_3 & b_3 & c_3\end{pmatrix} = a_1b_2c_3 + b_1c_2a_3 + c_1a_2b_3 - a_3b_2c_1 - b_3c_2a_1 - c_3a_2b_1$$

b) $$\det\begin{pmatrix} 1 & 0 & 1\\ 0 & 1 & 1\\ 1 & 1 & 0\end{pmatrix} = \underbrace{1\cdot1\cdot0 + 0\cdot1\cdot1 + 1\cdot0\cdot1}_{\text{↘: } 0} - \underbrace{(1\cdot1\cdot1 + 1\cdot1\cdot1 + 0\cdot0\cdot0)}_{\text{↙: } 2} = -2$$
$\det = -2 \ne 0$ → **linear unabhängig**.

**Vorteil der Determinante:** Man erhält mit einer einzigen Rechnung eine eindeutige Antwort und muss nicht überlegen, welcher Vektor durch welche dargestellt werden soll. **Vorteil der Linearkombination:** Man sieht die konkrete Beziehung (hier $\vec c = 2\vec a + \vec b$).

**Aufgabe 1.2**
Für welches $t$ sind $(1, 2, t)$, $(2, 1, 1)$, $(0, 3, 1)$ linear abhängig?

**Lösung**
**Weg mit Verfahren 1 (Lehrplan):** Da $(2,1,1)$ und $(0,3,1)$ nicht parallel sind, sind die drei Vektoren genau dann abhängig, wenn $(1,2,t) = r\,(2,1,1) + s\,(0,3,1)$ lösbar ist:
I: $2r = 1 \Rightarrow r = \tfrac12$; II: $r + 3s = 2 \Rightarrow s = \tfrac12$; III: $t = r + s = 1$
→ Für $t = 1$ linear abhängig, für alle anderen $t$ unabhängig.

**Weg mit der Determinante** (➕ Zusatz): Sie liefert direkt eine Gleichung für $t$, denn linear abhängig heißt $\det = 0$.

Sarrus (Vektoren als Spalten):
$$\det\begin{pmatrix} 1 & 2 & 0\\ 2 & 1 & 3\\ t & 1 & 1\end{pmatrix} = 1\cdot1\cdot1 + 2\cdot3\cdot t + 0\cdot2\cdot1 - (t\cdot1\cdot0 + 1\cdot3\cdot1 + 1\cdot2\cdot2) = 1 + 6t - 7 = 6t - 6$$
$6t - 6 = 0 \Rightarrow t = 1$

Beide Wege liefern $t = 1$; für $t = 1$ gilt $(1,2,1) = \tfrac12(2,1,1) + \tfrac12(0,3,1)$.

---

## 2 Parameterform von Geraden

**Aufgabe 2.1**
Die Gerade $g$ verläuft durch $A(1\,|\,2\,|\,-1)$ und $B(3\,|\,-2\,|\,5)$.
a) Gib eine Gleichung von $g$ an.
b) Prüfe, ob $P(4\,|\,-4\,|\,8)$ und $Q(5\,|\,-6\,|\,10)$ auf $g$ liegen.
c) Bestimme den Spurpunkt von $g$ mit der $x_1x_2$-Ebene.

**Lösung**
**Idee der Parameterform:** Eine Gerade ist durch einen Punkt und eine Richtung festgelegt:
$$g:\ \vec X = \underbrace{\vec A}_{\text{Aufpunkt (Stützvektor)}} + \lambda\cdot\underbrace{\vec u}_{\text{Richtungsvektor}},\quad \lambda\in\mathbb R$$
Man startet im Punkt $A$ und läuft $\lambda$-mal den Vektor $\vec u$ entlang. Jeder Wert von $\lambda$ liefert genau einen Punkt der Geraden ($\lambda = 0$: Punkt $A$, $\lambda = 1$: Punkt $B$, negative $\lambda$: in Gegenrichtung).

a) Richtungsvektor = Verbindungsvektor „Spitze minus Fuß“: $\vec{AB} = \vec B - \vec A = (3-1,\ -2-2,\ 5-(-1)) = (2, -4, 6)$
$g:\ \vec X = (1, 2, -1) + \lambda\,(2, -4, 6)$
(Auch $(1,-2,3)$ wäre als Richtungsvektor möglich – jedes Vielfache beschreibt dieselbe Richtung.)

b) **Punktprobe:** Ein Punkt liegt auf $g$, wenn es **ein einziges** $\lambda$ gibt, das alle drei Koordinatengleichungen gleichzeitig erfüllt. Man bestimmt $\lambda$ aus einer Gleichung und prüft die anderen beiden.
$P$: I: $1 + 2\lambda = 4 \Rightarrow \lambda = 1{,}5$; II: $2 - 4\cdot1{,}5 = -4$ ✓; III: $-1 + 6\cdot1{,}5 = 8$ ✓ → $P \in g$.
$Q$: I: $1 + 2\lambda = 5 \Rightarrow \lambda = 2$; II: $2 - 8 = -6$ ✓; III: $-1 + 12 = 11 \ne 10$ ✗ → $Q \notin g$.
(Typischer Fehler: nur zwei Koordinaten prüfen – $Q$ würde dann fälschlich als Geradenpunkt gelten.)

c) **Spurpunkt:** Schnittpunkt mit einer Koordinatenebene. In der $x_1x_2$-Ebene ist die dritte Koordinate 0.
$x_3 = -1 + 6\lambda = 0 \Rightarrow \lambda = \tfrac16$; in die Geradengleichung eingesetzt:
$x_1 = 1 + \tfrac26 = \tfrac43$, $x_2 = 2 - \tfrac46 = \tfrac43$ → $S\left(\tfrac43\,\big|\,\tfrac43\,\big|\,0\right)$

---

## 3 Gegenseitige Lage von Geraden

Gegeben: $g:\ \vec X = (1, 0, 2) + \lambda\,(1, 1, -1)$. Bestimme die Lage von $g$ zu

a) $h_1:\ \vec X = (2, 0, -3) + \mu\,(1, 2, 3)$
b) $h_2:\ \vec X = (0, 0, 0) + \mu\,(-2, -2, 2)$
c) $h_3:\ \vec X = (2, 3, 0) + \mu\,(0, 1, 1)$

**Lösung**
**Die vier möglichen Lagen** und das Prüfschema:

| | Richtungsvektoren parallel (Vielfache) | nicht parallel |
|---|---|---|
| gemeinsamer Punkt | **identisch** | **schneidend** |
| kein gemeinsamer Punkt | **echt parallel** | **windschief** |

1. Zuerst prüfen, ob die Richtungsvektoren Vielfache voneinander sind.
2. Parallel → Punktprobe: Liegt der Aufpunkt der einen Gerade auf der anderen? Ja: identisch, nein: echt parallel.
3. Nicht parallel → Geradengleichungen gleichsetzen. Lösbar: Schnittpunkt; nicht lösbar: windschief.
Windschief gibt es nur im Raum: Die Geraden „laufen aneinander vorbei“ wie zwei Straßen auf verschiedenen Ebenen einer Brücke.

a) $(1,2,3)$ ist kein Vielfaches von $(1,1,-1)$ (erste Koordinate: Faktor 1, zweite: Faktor 2) → nicht parallel.
Gleichsetzen $(1,0,2) + \lambda(1,1,-1) = (2,0,-3) + \mu(1,2,3)$:
I: $1 + \lambda = 2 + \mu$
II: $\lambda = 2\mu$
III: $2 - \lambda = -3 + 3\mu$
II in I: $1 + 2\mu = 2 + \mu \Rightarrow \mu = 1$, damit $\lambda = 2$.
Probe in III: $2 - 2 = 0$ und $-3 + 3 = 0$ ✓ → **Schnittpunkt**.
$\lambda = 2$ in $g$ einsetzen: $S(1+2\,|\,0+2\,|\,2-2) = S(3\,|\,2\,|\,0)$

b) $(-2,-2,2) = -2\cdot(1,1,-1)$ → Richtungen parallel.
Punktprobe von $(0,0,0)$ in $g$: I: $1 + \lambda = 0 \Rightarrow \lambda = -1$; II: $x_2 = -1 \ne 0$ ✗
→ kein gemeinsamer Punkt → **echt parallel**.

c) $(0,1,1)$ ist kein Vielfaches von $(1,1,-1)$ → nicht parallel.
I: $1 + \lambda = 2$ → $\lambda = 1$
II: $\lambda = 3 + \mu$ → $\mu = -2$
III: $2 - \lambda = \mu$ → $1 = -2$ ✗ Widerspruch
→ kein Schnittpunkt, nicht parallel → **windschief**.

---

## 4 Parameterform von Ebenen

**Aufgabe 4.1**
Die Ebene $E$ geht durch $A(1\,|\,0\,|\,2)$, $B(3\,|\,1\,|\,0)$, $C(0\,|\,2\,|\,1)$.
a) Gib eine Gleichung in Parameterform an.
b) Prüfe, ob $P(2\,|\,3\,|\,-1)$ bzw. $Q(2\,|\,3\,|\,0)$ in $E$ liegen.

**Lösung**
**Idee:** Eine Ebene braucht einen Aufpunkt und **zwei** linear unabhängige (nicht parallele) Richtungsvektoren, die sie „aufspannen“:
$$E:\ \vec X = \vec A + r\,\vec u + s\,\vec v,\quad r, s\in\mathbb R$$
Mit zwei Parametern erreicht man jeden Punkt der Ebene – wie mit „Längen-“ und „Breitengrad“ auf einer Fläche.
Drei Punkte legen eine Ebene fest, sofern sie nicht auf einer Geraden liegen.

a) Richtungsvektoren von $A$ aus:
$\vec{AB} = (3-1,\ 1-0,\ 0-2) = (2, 1, -2)$, $\vec{AC} = (0-1,\ 2-0,\ 1-2) = (-1, 2, -1)$
Diese sind keine Vielfachen voneinander → $A, B, C$ liegen nicht auf einer Geraden ✓
$E:\ \vec X = (1, 0, 2) + r\,(2, 1, -2) + s\,(-1, 2, -1)$

b) **Punktprobe:** Es gibt 3 Gleichungen, aber nur 2 Unbekannte ($r, s$). Man löst zwei Gleichungen nach $r, s$ auf und prüft mit der dritten.
$P$:
I: $1 + 2r - s = 2 \Rightarrow 2r - s = 1$
II: $0 + r + 2s = 3$
III: $2 - 2r - s = -1 \Rightarrow 2r + s = 3$
I + III: $4r = 4 \Rightarrow r = 1$, dann $s = 1$. Probe in II: $1 + 2 = 3$ ✓ → $P \in E$.
$Q$: I: $2r - s = 1$, III: $2 - 2r - s = 0 \Rightarrow 2r + s = 2$ → $r = \tfrac34$, $s = \tfrac12$.
Probe in II: $\tfrac34 + 1 = \tfrac74 \ne 3$ ✗ → $Q \notin E$.

---

## 5 Normalen- und Koordinatenform von Ebenen

**Aufgabe 5.1**
Bestimme für die Ebene $E$ aus 4.1 einen Normalenvektor, die Normalenform, die Koordinatenform und die Spurpunkte.

**Lösung**
**Idee:** Statt die Ebene durch zwei Richtungen zu beschreiben, kann man sie auch durch **eine** Richtung beschreiben, die senkrecht auf ihr steht – den **Normalenvektor** $\vec n$. Ein Punkt $X$ liegt genau dann in $E$, wenn der Vektor von $A$ nach $X$ senkrecht zu $\vec n$ ist, also das Skalarprodukt 0 ist:
$$\text{Normalenform: }\ \vec n\cdot\left(\vec X - \vec A\right) = 0$$
Multipliziert man das aus, erhält man die **Koordinatenform** $n_1x_1 + n_2x_2 + n_3x_3 = d$. Sie ist besonders praktisch: Punktproben, Schnitte und Abstände werden damit viel einfacher.

**Normalenvektor mit dem Vektorprodukt:** $\vec u\times\vec v$ steht senkrecht auf $\vec u$ und auf $\vec v$:
$$\vec u\times\vec v = \begin{pmatrix} u_2v_3 - u_3v_2\\ u_3v_1 - u_1v_3\\ u_1v_2 - u_2v_1\end{pmatrix}$$
(Merkhilfe: Für die 1. Koordinate die 1. Zeile abdecken und „über Kreuz“ rechnen, für die 2. Koordinate entsprechend – zyklisch weiter.)

$\vec n = (2, 1, -2)\times(-1, 2, -1) = \big(1\cdot(-1) - (-2)\cdot2,\ \ (-2)\cdot(-1) - 2\cdot(-1),\ \ 2\cdot2 - 1\cdot(-1)\big) = (3, 4, 5)$
**Probe** (Skalarprodukt muss 0 sein): $\vec n\cdot\vec{AB} = 6 + 4 - 10 = 0$ ✓, $\vec n\cdot\vec{AC} = -3 + 8 - 5 = 0$ ✓

**Alternative ohne Vektorprodukt** (falls es im Unterricht nicht behandelt wurde): Man sucht $\vec n = (a, b, c)$ mit $\vec n\cdot\vec{AB} = 0$ und $\vec n\cdot\vec{AC} = 0$:
I: $2a + b - 2c = 0$, II: $-a + 2b - c = 0$
Zwei Gleichungen, drei Unbekannte → eine Unbekannte frei wählen, z. B. $c = 5$:
I: $2a + b = 10$, II: $-a + 2b = 5 \Rightarrow a = 2b - 5$; in I: $4b - 10 + b = 10 \Rightarrow b = 4,\ a = 3$ → $\vec n = (3, 4, 5)$ ✓
(Jede andere Wahl von $c \ne 0$ liefert ein Vielfaches – ebenfalls ein gültiger Normalenvektor.)

Normalenform: $(3, 4, 5)\cdot\big(\vec X - (1, 0, 2)\big) = 0$
Koordinatenform: Links stehen die Koordinaten von $\vec n$, rechts $d = \vec n\cdot\vec A = 3\cdot1 + 4\cdot0 + 5\cdot2 = 13$:
$E:\ 3x_1 + 4x_2 + 5x_3 = 13$
Kontrolle mit den anderen Punkten: $B$: $9 + 4 + 0 = 13$ ✓, $C$: $0 + 8 + 5 = 13$ ✓
(Die Punktprobe aus 4.1 wird jetzt zum Einzeiler: $P$: $6 + 12 - 5 = 13$ ✓, $Q$: $6 + 12 + 0 = 18 \ne 13$ ✗)

**Spurpunkte** (Schnitt mit den Koordinatenachsen): jeweils zwei Koordinaten 0 setzen.
$x_1$-Achse: $3x_1 = 13$ → $S_1\left(\tfrac{13}{3}\,|\,0\,|\,0\right)$; $x_2$-Achse: $S_2\left(0\,|\,\tfrac{13}{4}\,|\,0\right)$; $x_3$-Achse: $S_3\left(0\,|\,0\,|\,\tfrac{13}{5}\right)$
Mit den Spurpunkten kann man die Ebene als Dreieck im Koordinatensystem skizzieren.

**Aufgabe 5.2 (Rückschlüsse aus der Koordinatenform)**
Beschreibe die besondere Lage der Ebenen im Koordinatensystem, ohne zu rechnen bzw. mit wenig Rechnung.
a) $E_1:\ x_3 = 2$  b) $E_2:\ x_1 + x_2 = 4$  c) $E_3:\ 2x_1 - x_2 + 3x_3 = 0$  d) $E_4:\ x_2 = 0$  e) $E_5:\ 2x_1 + 3x_2 + 6x_3 = 12$

**Lösung**
**Was man der Koordinatenform $n_1x_1 + n_2x_2 + n_3x_3 = d$ ansieht:**
- **Fehlt eine Variable** (Koeffizient 0), ist die Ebene **parallel zur zugehörigen Achse**: Diese Koordinate darf beliebig sein.
- **Fehlen zwei Variablen**, ist die Ebene **parallel zu einer Koordinatenebene**.
- **$d = 0$**: Der Ursprung erfüllt die Gleichung → die Ebene geht **durch den Ursprung**.
- Achsenabschnitte (Spurpunkte) erhält man, indem man zwei Koordinaten 0 setzt.

a) Nur $x_3$ kommt vor; $x_1, x_2$ beliebig → alle Punkte in der Höhe 2. $E_1$ ist **parallel zur $x_1x_2$-Ebene** im Abstand 2 („Stockwerk in 2 m Höhe“).
b) $x_3$ fehlt → $E_2$ ist **parallel zur $x_3$-Achse** (eine „senkrechte Wand“). Sie schneidet die $x_1x_2$-Ebene in der Geraden durch $(4\,|\,0\,|\,0)$ und $(0\,|\,4\,|\,0)$.
c) $d = 0$ → $E_3$ enthält den **Ursprung**. Keine Variable fehlt, also keine besondere Parallelität.
d) $x_2 = 0$ gilt genau für alle Punkte der **$x_1x_3$-Ebene** – $E_4$ ist diese Koordinatenebene selbst.
e) Spurpunkte: $x_1 = \tfrac{12}{2} = 6$, $x_2 = \tfrac{12}{3} = 4$, $x_3 = \tfrac{12}{6} = 2$ → $S_1(6\,|\,0\,|\,0)$, $S_2(0\,|\,4\,|\,0)$, $S_3(0\,|\,0\,|\,2)$.
Daraus folgt sofort eine Skizze (Dreieck zwischen den Achsen). Bonus: Abstand zum Ursprung mit der HNF: $|\vec n| = \sqrt{4 + 9 + 36} = 7$, $d = \tfrac{12}{7} \approx 1{,}71$.

---

## 6 Gegenseitige Lage von Gerade und Ebene

Gegeben: $E:\ 3x_1 + 4x_2 + 5x_3 = 13$. Bestimme die Lage von

a) $g:\ \vec X = (-1, 1, 0) + \lambda\,(1, 1, 1)$
b) $h:\ \vec X = (0, 0, 0) + \mu\,(4, -3, 0)$
c) $k:\ \vec X = (1, 0, 2) + \mu\,(4, -3, 0)$

**Lösung**
**Drei mögliche Lagen:** Die Gerade schneidet die Ebene in einem Punkt, ist echt parallel oder liegt ganz in der Ebene.
**Verfahren:** Die Koordinaten der Geraden (in Abhängigkeit von $\lambda$) in die Koordinatenform einsetzen. Es entsteht eine Gleichung für $\lambda$:
- genau eine Lösung → **Schnittpunkt**
- keine Lösung (Widerspruch wie $0 = 13$) → **echt parallel**
- unendlich viele Lösungen (wahre Aussage wie $13 = 13$) → **Gerade liegt in E**

Schneller Vorab-Test: Ist $\vec n\cdot\vec u = 0$, steht der Richtungsvektor senkrecht zum Normalenvektor, verläuft also parallel zur Ebene → kein Schnittpunkt.

a) $g$ allgemein: $x_1 = -1 + \lambda$, $x_2 = 1 + \lambda$, $x_3 = \lambda$. Einsetzen:
$3(-1 + \lambda) + 4(1 + \lambda) + 5\lambda = -3 + 3\lambda + 4 + 4\lambda + 5\lambda = 1 + 12\lambda = 13 \Rightarrow \lambda = 1$
Genau eine Lösung → **Schnittpunkt** $S(0\,|\,2\,|\,1)$ (Probe: $0 + 8 + 5 = 13$ ✓)

b) $\vec n\cdot\vec u = 3\cdot4 + 4\cdot(-3) + 5\cdot0 = 0$ → parallel.
Einsetzen: $3\cdot4\mu + 4\cdot(-3\mu) + 0 = 0 = 13$ → Widerspruch → **echt parallel**.

c) Gleiche Richtung wie $h$, also parallel. Einsetzen: $3(1 + 4\mu) + 4(-3\mu) + 5\cdot2 = 13 + 0\cdot\mu = 13$ → für alle $\mu$ wahr → $k$ **liegt in** $E$.

---

## 7 Gegenseitige Lage von Ebenen

Gegeben: $E:\ 3x_1 + 4x_2 + 5x_3 = 13$. Bestimme die Lage von $E$ zu
a) $F:\ x_1 + x_2 + x_3 = 3$  b) $G:\ 6x_1 + 8x_2 + 10x_3 = 10$  c) $H:\ 6x_1 + 8x_2 + 10x_3 = 26$

**Lösung**
**Drei mögliche Lagen:** Zwei Ebenen schneiden sich in einer **Geraden**, sind **echt parallel** oder **identisch**.
**Verfahren:** Zuerst die Normalenvektoren vergleichen:
- Normalenvektoren keine Vielfachen → die Ebenen sind unterschiedlich „geneigt“ → **Schnittgerade**.
- Normalenvektoren Vielfache → parallel. Ist die ganze Gleichung (inkl. rechter Seite) ein Vielfaches → **identisch**, sonst **echt parallel**.

a) $(3,4,5)$ und $(1,1,1)$ sind keine Vielfachen → Schnittgerade.
Zur Berechnung: 2 Gleichungen, 3 Unbekannte → eine Variable bleibt frei. Man setzt sie als Parameter: $x_3 = t$.
I: $3x_1 + 4x_2 = 13 - 5t$
II: $x_1 + x_2 = 3 - t$
I − 3·II eliminiert $x_1$: $x_2 = 13 - 5t - 9 + 3t = 4 - 2t$
In II: $x_1 = 3 - t - (4 - 2t) = -1 + t$
Also $\vec X = (-1 + t,\ 4 - 2t,\ t)$, aufgeteilt in „ohne $t$“ und „mit $t$“:
**Schnittgerade** $s:\ \vec X = (-1, 4, 0) + t\,(1, -2, 1)$
Probe: Aufpunkt in $E$: $-3 + 16 = 13$ ✓, in $F$: $-1 + 4 = 3$ ✓

b) $(6,8,10) = 2\cdot(3,4,5)$ → parallel. Würde man $E$ verdoppeln, ergäbe sich $6x_1 + 8x_2 + 10x_3 = 26$, nicht $= 10$ → **echt parallel**.

c) $H$ ist genau das Doppelte von $E$, auch rechts ($26 = 2\cdot13$) → dieselbe Punktmenge → **identisch**.

---

## 8 Abstandsbestimmungen

**Aufgabe 8.1 (Punkt – Ebene)**
Berechne den Abstand von $P(5\,|\,0\,|\,5)$ zur Ebene $E:\ 2x_1 - x_2 + 2x_3 = 5$ und den Lotfußpunkt.

**Lösung**
**Idee:** Der Abstand ist die **kürzeste** Entfernung – und die kürzeste Verbindung zu einer Ebene ist immer senkrecht zu ihr (das „Lot“).

**Weg 1 – Hesse'sche Normalform (HNF):** Man teilt die Koordinatenform durch die Länge des Normalenvektors. Setzt man dann einen Punkt ein, erhält man direkt seinen Abstand:
$$d(P, E) = \frac{|n_1p_1 + n_2p_2 + n_3p_3 - d|}{|\vec n|}$$
$|\vec n| = \sqrt{2^2 + (-1)^2 + 2^2} = \sqrt9 = 3$
$d = \dfrac{|2\cdot5 - 0 + 2\cdot5 - 5|}{3} = \dfrac{15}{3} = 5$
(Der Betrag ist nötig, weil das Vorzeichen nur angibt, auf welcher Seite der Ebene der Punkt liegt.)

**Weg 2 – Lotfußpunktverfahren** (liefert zusätzlich den Punkt $F$):
Lotgerade durch $P$ in Richtung $\vec n$: $\vec X = (5, 0, 5) + \lambda\,(2, -1, 2)$; in $E$ einsetzen:
$2(5 + 2\lambda) - (-\lambda) + 2(5 + 2\lambda) = 20 + 9\lambda = 5 \Rightarrow \lambda = -\tfrac53$
Lotfußpunkt $F = \left(5 - \tfrac{10}{3},\ \tfrac53,\ 5 - \tfrac{10}{3}\right) = \left(\tfrac53\,\big|\,\tfrac53\,\big|\,\tfrac53\right)$
Abstand $= |\vec{PF}| = \left|-\tfrac53\cdot(2,-1,2)\right| = \tfrac53\cdot3 = 5$ ✓ (beide Wege stimmen überein)

**Aufgabe 8.2 (Punkt – Gerade)**
Berechne den Abstand von $P(4\,|\,0\,|\,3)$ zur Geraden $g:\ \vec X = (1, 0, 0) + \lambda\,(1, 2, 2)$.

**Lösung**
**Idee:** Gesucht ist der Punkt $F$ auf $g$, für den die Verbindung $\vec{FP}$ **senkrecht** zur Geraden steht. Senkrecht heißt: Skalarprodukt mit dem Richtungsvektor ist 0.
Ein allgemeiner Geradenpunkt ist $F_\lambda = (1 + \lambda,\ 2\lambda,\ 2\lambda)$, also
$\vec{F_\lambda P} = (4 - 1 - \lambda,\ 0 - 2\lambda,\ 3 - 2\lambda) = (3 - \lambda,\ -2\lambda,\ 3 - 2\lambda)$
Bedingung $\vec{F_\lambda P}\cdot\vec u = 0$:
$(3 - \lambda)\cdot1 + (-2\lambda)\cdot2 + (3 - 2\lambda)\cdot2 = 3 - \lambda - 4\lambda + 6 - 4\lambda = 9 - 9\lambda = 0 \Rightarrow \lambda = 1$
Lotfußpunkt $F(2\,|\,2\,|\,2)$, $\vec{FP} = (2, -2, 1)$
$d = |\vec{FP}| = \sqrt{4 + 4 + 1} = 3$

**Aufgabe 8.3 (windschiefe Geraden)**
Berechne den Abstand der windschiefen Geraden $g$ und $h_3$ aus Aufgabe 3c.

**Lösung**
**Idee:** Die kürzeste Verbindung zweier windschiefer Geraden steht auf **beiden** Geraden senkrecht. Ihre Richtung ist also $\vec n = \vec u\times\vec v$.
Man denkt sich eine Ebene durch $g$, die parallel zu $h_3$ ist (Normalenvektor $\vec n$). Der gesuchte Abstand ist dann der Abstand eines beliebigen Punktes von $h_3$ zu dieser Ebene → wieder HNF:
$$d = \frac{\left|(\vec B - \vec A)\cdot\vec n\right|}{|\vec n|}$$
$\vec n = (1, 1, -1)\times(0, 1, 1) = \big(1\cdot1 - (-1)\cdot1,\ \ (-1)\cdot0 - 1\cdot1,\ \ 1\cdot1 - 1\cdot0\big) = (2, -1, 1)$, $|\vec n| = \sqrt6$
Verbindungsvektor der Aufpunkte: $\vec B - \vec A = (2,3,0) - (1,0,2) = (1, 3, -2)$
$d = \dfrac{|1\cdot2 + 3\cdot(-1) + (-2)\cdot1|}{\sqrt6} = \dfrac{|-3|}{\sqrt6} = \dfrac{3}{\sqrt6} = \dfrac{\sqrt6}{2} \approx 1{,}22$
(Wäre das Ergebnis 0, würden sich die Geraden schneiden – auch das ist ein Test auf Windschiefe.)

**Aufgabe 8.4 (parallele Geraden)**
Berechne den Abstand der echt parallelen Geraden $g$ und $h_2$ aus Aufgabe 3b.

**Lösung**
**Idee:** Parallele Geraden haben überall denselben Abstand. Man wählt daher **einen beliebigen Punkt** der einen Geraden und berechnet seinen Abstand zur anderen Geraden – also eine Punkt-Gerade-Aufgabe wie in 8.2.
Punkt von $h_2$: $P(0\,|\,0\,|\,0)$; $\ g:\ \vec X = (1, 0, 2) + \lambda\,(1, 1, -1)$
Allgemeiner Punkt von $g$: $F_\lambda = (1 + \lambda,\ \lambda,\ 2 - \lambda)$, also $\vec{F_\lambda P} = (-1 - \lambda,\ -\lambda,\ -2 + \lambda)$
Bedingung $\vec{F_\lambda P}\cdot\vec u = 0$:
$(-1 - \lambda)\cdot1 + (-\lambda)\cdot1 + (-2 + \lambda)\cdot(-1) = -1 - \lambda - \lambda + 2 - \lambda = 1 - 3\lambda = 0 \Rightarrow \lambda = \tfrac13$
Lotfußpunkt $F\left(\tfrac43\,\big|\,\tfrac13\,\big|\,\tfrac53\right)$, $\ \vec{FP} = \left(-\tfrac43,\ -\tfrac13,\ -\tfrac53\right)$
$d = \sqrt{\tfrac{16}{9} + \tfrac19 + \tfrac{25}{9}} = \sqrt{\tfrac{42}{9}} = \tfrac{\sqrt{42}}{3} \approx 2{,}16$
**Überblick Abstände:** Punkt–Ebene: HNF · Punkt–Gerade: Lotfußpunkt · parallele Geraden: auf Punkt–Gerade zurückführen · windschiefe Geraden: Normalenvektor beider Richtungen + HNF.

---

## 9 Schnittwinkel

**Aufgabe 9.1**
a) Winkel zwischen zwei sich schneidenden Geraden mit Richtungsvektoren $(1, 0, 1)$ und $(1, 1, 0)$.
b) Winkel zwischen $g$ und $E$ aus Aufgabe 6a.
c) Winkel zwischen $E$ und $F$ aus Aufgabe 7a.

**Lösung**
**Grundlage:** Für den Winkel $\alpha$ zwischen zwei Vektoren gilt $\cos\alpha = \dfrac{\vec a\cdot\vec b}{|\vec a|\cdot|\vec b|}$.
Bei Schnittwinkeln nimmt man den **Betrag** im Zähler, damit immer der spitze Winkel (0° bis 90°) herauskommt.

a) **Gerade – Gerade:** Winkel zwischen den Richtungsvektoren.
$\cos\alpha = \dfrac{|1\cdot1 + 0\cdot1 + 1\cdot0|}{\sqrt2\cdot\sqrt2} = \dfrac12 \Rightarrow \alpha = 60°$

b) **Gerade – Ebene:** Hier kennt man nur den Normalenvektor der Ebene. Der Winkel zwischen $\vec u$ und $\vec n$ ist der **Ergänzungswinkel** zu 90° (die Normale steht ja senkrecht auf der Ebene). Wegen $\cos(90° - \alpha) = \sin\alpha$ verwendet man daher den **Sinus**:
$\sin\alpha = \dfrac{|\vec u\cdot\vec n|}{|\vec u|\,|\vec n|} = \dfrac{|3 + 4 + 5|}{\sqrt3\cdot\sqrt{50}} = \dfrac{12}{\sqrt{150}} \approx 0{,}980 \Rightarrow \alpha \approx 78{,}5°$
(Typischer Fehler: hier den Kosinus nehmen – man erhielte 11,5°, also den Ergänzungswinkel.)

c) **Ebene – Ebene:** Der Winkel zwischen zwei Ebenen ist gleich dem Winkel zwischen ihren Normalenvektoren → wieder **Kosinus**:
$\cos\alpha = \dfrac{|\vec n_1\cdot\vec n_2|}{|\vec n_1|\,|\vec n_2|} = \dfrac{12}{\sqrt{50}\cdot\sqrt3} \approx 0{,}980 \Rightarrow \alpha \approx 11{,}5°$

**Warum ergeben b) und c) zusammen 90°?** Der Richtungsvektor $(1,1,1)$ von $g$ ist zugleich der Normalenvektor von $F$ – $g$ steht also senkrecht auf $F$. Neigt sich $F$ um 11,5° gegen $E$, so steht $g$ um $90° - 11{,}5° = 78{,}5°$ gegen $E$.

---

## 10 Kugeln

Gegeben ist die Kugel $K:\ (x_1 - 1)^2 + (x_2 + 2)^2 + (x_3 - 3)^2 = 25$.

**Aufgabe 10.1**
a) Gib Mittelpunkt und Radius an.
b) Zeige, dass $P(4\,|\,2\,|\,3)$ auf $K$ liegt, und bestimme die Tangentialebene in $P$.
c) Bestimme die Schnittpunkte von $K$ mit $g:\ \vec X = (-1, 1, 3) + \lambda\,(1, 1, 0)$.
d) Zeige, dass $E:\ 2x_1 - x_2 + 2x_3 = 5$ die Kugel schneidet, und bestimme Mittelpunkt und Radius des Schnittkreises.

**Lösung**
**Idee der Kugelgleichung:** Eine Kugel ist die Menge aller Punkte, die vom Mittelpunkt $M$ den Abstand $r$ haben: $|\vec X - \vec M| = r$. Quadriert und ausgeschrieben (Satz des Pythagoras im Raum):
$$(x_1 - m_1)^2 + (x_2 - m_2)^2 + (x_3 - m_3)^2 = r^2$$

a) Aus der Gleichung ablesen – **Vorzeichen beachten**: $(x_2 + 2)^2 = (x_2 - (-2))^2$, also $m_2 = -2$.
$M(1\,|\,-2\,|\,3)$, $r = \sqrt{25} = 5$

b) Punktprobe: $(4-1)^2 + (2+2)^2 + (3-3)^2 = 9 + 16 + 0 = 25$ ✓ → $P$ liegt auf $K$.
**Tangentialebene:** Sie berührt die Kugel nur in $P$ und steht senkrecht auf dem Radius $\vec{MP}$. Also ist $\vec{MP}$ ihr Normalenvektor:
$\vec{MP} = (4-1,\ 2+2,\ 3-3) = (3, 4, 0)$
$T:\ 3x_1 + 4x_2 + 0x_3 = d$, $P$ einsetzen: $d = 12 + 8 = 20$ → $T:\ 3x_1 + 4x_2 = 20$

c) **Verfahren:** Allgemeinen Geradenpunkt in die Kugelgleichung einsetzen → quadratische Gleichung für $\lambda$. Zwei Lösungen: Gerade schneidet (Sekante); eine: berührt (Tangente); keine: verfehlt (Passante).
$x_1 - 1 = -2 + \lambda$, $x_2 + 2 = 3 + \lambda$, $x_3 - 3 = 0$:
$(\lambda - 2)^2 + (\lambda + 3)^2 + 0 = 25$
$\lambda^2 - 4\lambda + 4 + \lambda^2 + 6\lambda + 9 = 25 \Leftrightarrow 2\lambda^2 + 2\lambda - 12 = 0 \Leftrightarrow \lambda^2 + \lambda - 6 = 0$
$\lambda_{1,2} = \dfrac{-1 \pm\sqrt{1 + 24}}{2} = \dfrac{-1 \pm 5}{2}$ → $\lambda = 2$ oder $\lambda = -3$
→ Sekante mit $S_1(1\,|\,3\,|\,3)$ und $S_2(-4\,|\,-2\,|\,3)$

d) **Idee:** Ob eine Ebene die Kugel schneidet, entscheidet der Abstand $d$ des Mittelpunkts zur Ebene: $d < r$ Schnittkreis, $d = r$ Berührpunkt, $d > r$ kein gemeinsamer Punkt.
HNF ($|\vec n| = 3$): $d = \dfrac{|2\cdot1 - (-2) + 2\cdot3 - 5|}{3} = \dfrac{5}{3} < 5$ → **Schnittkreis**.
**Radius des Schnittkreises:** $M$, der Kreismittelpunkt $M'$ und ein Punkt auf dem Kreisrand bilden ein rechtwinkliges Dreieck mit Hypotenuse $r$ → Pythagoras:
$\rho = \sqrt{r^2 - d^2} = \sqrt{25 - \tfrac{25}{9}} = \sqrt{\tfrac{200}{9}} = \tfrac{10\sqrt2}{3} \approx 4{,}71$
**Mittelpunkt $M'$** = Lotfußpunkt von $M$ auf $E$ (wie in 8.1): Lotgerade $\vec X = (1,-2,3) + \lambda\,(2,-1,2)$ in $E$ einsetzen:
$2(1 + 2\lambda) - (-2 - \lambda) + 2(3 + 2\lambda) = 10 + 9\lambda = 5 \Rightarrow \lambda = -\tfrac59$
$M' = \left(1 - \tfrac{10}{9},\ -2 + \tfrac59,\ 3 - \tfrac{10}{9}\right) = \left(-\tfrac19\,\big|\,-\tfrac{13}{9}\,\big|\,\tfrac{17}{9}\right)$

---

## Vertiefung: Anwendung in einem Sachzusammenhang

**Aufgabe A.1 (Glaspyramide)**
Ein Museum plant eine Glaspyramide mit quadratischer Grundfläche (Einheit: 1 m). Die Eckpunkte sind $A(0\,|\,0\,|\,0)$, $B(8\,|\,0\,|\,0)$, $C(8\,|\,8\,|\,0)$, $D(0\,|\,8\,|\,0)$, die Spitze ist $S(4\,|\,4\,|\,6)$.
![Schrägbild der Pyramide](Q13/img/III_pyramide.svg)
a) Berechne das Volumen der Pyramide und die Länge einer Seitenkante.
b) Bestimme eine Gleichung der Ebene $E$, in der die Seitenfläche $BCS$ liegt, in Koordinatenform.
c) Berechne den Neigungswinkel der Seitenfläche $BCS$ gegenüber dem Boden auf **zwei verschiedenen Wegen** und vergleiche.
d) Unter welchem Winkel steigt die Kante $BS$ gegenüber dem Boden an?
e) Sonnenlicht fällt in Richtung $\vec v = (3, 1, -2)$ ein. Wo liegt der Schatten der Spitze auf dem (ebenen) Boden?
f) Im Inneren hängt ein Scheinwerfer im Punkt $L(4\,|\,4\,|\,1)$. Wie weit ist er von der Glasfläche $BCS$ entfernt?

**Lösung**
**Vorgehen bei Sachaufgaben:** Zuerst die Situation in die Mathematik übersetzen (Was ist hier ein Punkt, eine Gerade, eine Ebene?), dann mit den bekannten Verfahren rechnen und das Ergebnis am Schluss **im Sachzusammenhang deuten und auf Plausibilität prüfen**.

a) Grundfläche $G = 8\cdot8 = 64\,\text{m}^2$, Höhe $h = 6\,\text{m}$ (die $x_3$-Koordinate von $S$):
$V = \tfrac13\cdot G\cdot h = \tfrac13\cdot64\cdot6 = 128\,\text{m}^3$
Seitenkante $|\vec{BS}| = |(-4, 4, 6)| = \sqrt{16 + 16 + 36} = \sqrt{68} \approx 8{,}25\,\text{m}$ (wegen der Symmetrie sind alle vier Kanten gleich lang).

b) Richtungsvektoren $\vec{BC} = (0, 8, 0)$ und $\vec{BS} = (-4, 4, 6)$. Normalenvektor $\vec n = (a, b, c)$ mit
$\vec n\cdot\vec{BC} = 8b = 0 \Rightarrow b = 0$ und $\vec n\cdot\vec{BS} = -4a + 6c = 0$ → z. B. $a = 3$, $c = 2$.
$\vec n = (3, 0, 2)$; mit $B$: $3\cdot8 + 0 = 24$ → $E:\ 3x_1 + 2x_3 = 24$
Kontrolle: $C$: $24 + 0 = 24$ ✓, $S$: $12 + 12 = 24$ ✓
Plausibel: $x_2$ fehlt → $E$ ist parallel zur $x_2$-Achse – genau wie die Kante $BC$ (vgl. Aufgabe 5.2).

c) **Weg 1 – Formel für den Winkel zwischen Ebenen:** Der Boden ist die Ebene $x_3 = 0$ mit $\vec n_0 = (0, 0, 1)$:
$\cos\alpha = \dfrac{|\vec n\cdot\vec n_0|}{|\vec n|\cdot|\vec n_0|} = \dfrac{2}{\sqrt{13}\cdot1} \approx 0{,}555 \Rightarrow \alpha \approx 56{,}3°$
**Weg 2 – Steigungsdreieck im Querschnitt:** Man schneidet die Pyramide senkrecht zu $BC$ durch die Spitze. Es entsteht ein rechtwinkliges Dreieck vom Mittelpunkt der Grundfläche $M(4\,|\,4\,|\,0)$ zum Mittelpunkt der Kante $BC$, $(8\,|\,4\,|\,0)$, mit waagrechter Kathete 4 und senkrechter Kathete 6:
$\tan\alpha = \tfrac64 = 1{,}5 \Rightarrow \alpha \approx 56{,}3°$ ✓
**Vergleich:** Weg 2 ist schneller, funktioniert aber nur, weil die Pyramide so symmetrisch liegt. Weg 1 funktioniert immer – auch bei schiefen Pyramiden.

d) Winkel zwischen Gerade und Ebene → **Sinus** (vgl. Abschnitt 9):
$\sin\beta = \dfrac{|\vec{BS}\cdot\vec n_0|}{|\vec{BS}|\cdot|\vec n_0|} = \dfrac{6}{\sqrt{68}} \approx 0{,}728 \Rightarrow \beta \approx 46{,}7°$
Plausibel: Die Kante steigt flacher an als die Seitenfläche (56,3°), weil sie diagonal verläuft und dabei einen längeren waagrechten Weg zurücklegt.

e) Der Lichtstrahl durch $S$ ist die Gerade $\vec X = (4, 4, 6) + t\,(3, 1, -2)$. Schatten = Schnittpunkt mit dem Boden $x_3 = 0$:
$6 - 2t = 0 \Rightarrow t = 3$ → $S'(4 + 9\,|\,4 + 3\,|\,0) = S'(13\,|\,7\,|\,0)$
Deutung: $x_1 = 13 > 8$ – der Schatten der Spitze liegt **außerhalb** der Grundfläche, 5 m vor der Kante $BC$.

f) Abstand Punkt–Ebene mit der HNF ($|\vec n| = \sqrt{9 + 4} = \sqrt{13}$):
$d = \dfrac{|3\cdot4 + 2\cdot1 - 24|}{\sqrt{13}} = \dfrac{10}{\sqrt{13}} \approx 2{,}77\,\text{m}$
Plausibilitätscheck: In 1 m Höhe liegt die Glasfläche bei $x_1 = \tfrac{24 - 2}{3} \approx 7{,}33$, also $3{,}33\,\text{m}$ waagrecht vom Scheinwerfer entfernt. Der senkrechte (kürzeste) Abstand zur schrägen Fläche muss kleiner sein – 2,77 m passt.
