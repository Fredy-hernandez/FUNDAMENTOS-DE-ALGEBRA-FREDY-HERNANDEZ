# Actividad 35
 
## Resuelve las ecuaciones por la regla de Cramer 
 
### Ejercicio 53:
 
```math
D = \begin{vmatrix} -3 & -3 & 3 \\ 5 & 1 & -1 \\ 2 & 0 & 0 \end{vmatrix} \\
= (-3)(1)(0) + (5)(0)(3) + (2)(-3)(-1) - \left[ (2)(1)(3) + (-3)(0)(-1) + (5)(-3)(0) \right] \\
= 0 + 0 + 6 - \left[ 6 + 0 + 0 \right] \\
= 6 - 6 \\
= 0
```
 
```math
D_x = \begin{vmatrix} -12 & -3 & 3 \\ 8 & 1 & -1 \\ 2 & 0 & 0 \end{vmatrix} \\
= (-12)(1)(0) + (8)(0)(3) + (2)(-3)(-1) - \left[ (2)(1)(3) + (-12)(0)(-1) + (8)(-3)(0) \right] \\
= 0 + 0 + 6 - \left[ 6 + 0 + 0 \right] \\
= 6 - 6 \\
= 0
```
 
```math
D_y = \begin{vmatrix} -3 & -12 & 3 \\ 5 & 8 & -1 \\ 2 & 2 & 0 \end{vmatrix} \\
= (-3)(8)(0) + (5)(2)(3) + (2)(-12)(-1) - \left[ (2)(8)(3) + (-3)(2)(-1) + (5)(-12)(0) \right] \\
= 0 + 30 + 24 - \left[ 48 + 6 + 0 \right] \\
= 54 - 54 \\
= 0
```
 
```math
D_z = \begin{vmatrix} -3 & -3 & -12 \\ 5 & 1 & 8 \\ 2 & 0 & 2 \end{vmatrix} \\
= (-3)(1)(2) + (5)(0)(-12) + (2)(-3)(8) - \left[ (2)(1)(-12) + (-3)(0)(8) + (5)(-3)(2) \right] \\
= (-6) + 0 + (-48) - \left[ (-24) + 0 + (-30) \right] \\
= (-54) - (-54) \\
= 0
```
 
Como $D = 0$, no se puede aplicar la regla de Cramer (el sistema no tiene solución única). Además $D_x = D_y = D_z = 0$, así que Cramer no permite concluir. Al resolver por eliminación el sistema resulta compatible con infinitas soluciones:
 
```math
x = 1,\quad y = 3 + t,\quad z = t,\quad t \in \mathbb{R}
```
 
### Ejercicio 54:
 
```math
D = \begin{vmatrix} 0 & 5 & -5 \\ 1 & 0 & -2 \\ -4 & 2 & -6 \end{vmatrix} \\
= (0)(0)(-6) + (1)(2)(-5) + (-4)(5)(-2) - \left[ (-4)(0)(-5) + (0)(2)(-2) + (1)(5)(-6) \right] \\
= 0 + (-10) + 40 - \left[ 0 + 0 + (-30) \right] \\
= 30 - (-30) \\
= 60
```
 
```math
D_a = \begin{vmatrix} 10 & 5 & -5 \\ -13 & 0 & -2 \\ 8 & 2 & -6 \end{vmatrix} \\
= (10)(0)(-6) + (-13)(2)(-5) + (8)(5)(-2) - \left[ (8)(0)(-5) + (10)(2)(-2) + (-13)(5)(-6) \right] \\
= 0 + 130 + (-80) - \left[ 0 + (-40) + 390 \right] \\
= 50 - 350 \\
= -300
```
 
```math
D_b = \begin{vmatrix} 0 & 10 & -5 \\ 1 & -13 & -2 \\ -4 & 8 & -6 \end{vmatrix} \\
= (0)(-13)(-6) + (1)(8)(-5) + (-4)(10)(-2) - \left[ (-4)(-13)(-5) + (0)(8)(-2) + (1)(10)(-6) \right] \\
= 0 + (-40) + 80 - \left[ (-260) + 0 + (-60) \right] \\
= 40 - (-320) \\
= 360
```
 
```math
D_c = \begin{vmatrix} 0 & 5 & 10 \\ 1 & 0 & -13 \\ -4 & 2 & 8 \end{vmatrix} \\
= (0)(0)(8) + (1)(2)(10) + (-4)(5)(-13) - \left[ (-4)(0)(10) + (0)(2)(-13) + (1)(5)(8) \right] \\
= 0 + 20 + 260 - \left[ 0 + 0 + 40 \right] \\
= 280 - 40 \\
= 240
```
 
```math
a = \frac{D_a}{D} = \frac{-300}{60} = -5 \qquad b = \frac{D_b}{D} = \frac{360}{60} = 6 \qquad c = \frac{D_c}{D} = \frac{240}{60} = 4
```
 
Solución: $a = -5,\quad b = 6,\quad c = 4$
 
### Ejercicio 55:
 
```math
D = \begin{vmatrix} 1 & 0 & -1 \\ -4 & 6 & 0 \\ -6 & 5 & -1 \end{vmatrix} \\
= (1)(6)(-1) + (-4)(5)(-1) + (-6)(0)(0) - \left[ (-6)(6)(-1) + (1)(5)(0) + (-4)(0)(-1) \right] \\
= (-6) + 20 + 0 - \left[ 36 + 0 + 0 \right] \\
= 14 - 36 \\
= -22
```
 
```math
D_x = \begin{vmatrix} 2 & 0 & -1 \\ -10 & 6 & 0 \\ -21 & 5 & -1 \end{vmatrix} \\
= (2)(6)(-1) + (-10)(5)(-1) + (-21)(0)(0) - \left[ (-21)(6)(-1) + (2)(5)(0) + (-10)(0)(-1) \right] \\
= (-12) + 50 + 0 - \left[ 126 + 0 + 0 \right] \\
= 38 - 126 \\
= -88
```
 
```math
D_y = \begin{vmatrix} 1 & 2 & -1 \\ -4 & -10 & 0 \\ -6 & -21 & -1 \end{vmatrix} \\
= (1)(-10)(-1) + (-4)(-21)(-1) + (-6)(2)(0) - \left[ (-6)(-10)(-1) + (1)(-21)(0) + (-4)(2)(-1) \right] \\
= 10 + (-84) + 0 - \left[ (-60) + 0 + 8 \right] \\
= (-74) - (-52) \\
= -22
```
 
```math
D_z = \begin{vmatrix} 1 & 0 & 2 \\ -4 & 6 & -10 \\ -6 & 5 & -21 \end{vmatrix} \\
= (1)(6)(-21) + (-4)(5)(2) + (-6)(0)(-10) - \left[ (-6)(6)(2) + (1)(5)(-10) + (-4)(0)(-21) \right] \\
= (-126) + (-40) + 0 - \left[ (-72) + (-50) + 0 \right] \\
= (-166) - (-122) \\
= -44
```
 
```math
x = \frac{D_x}{D} = \frac{-88}{-22} = 4 \qquad y = \frac{D_y}{D} = \frac{-22}{-22} = 1 \qquad z = \frac{D_z}{D} = \frac{-44}{-22} = 2
```
 
Solución: $x = 4,\quad y = 1,\quad z = 2$
 
### Ejercicio 56:
 
```math
D = \begin{vmatrix} 4 & -6 & 1 \\ 2 & 0 & 0 \\ 3 & -4 & -2 \end{vmatrix} \\
= (4)(0)(-2) + (2)(-4)(1) + (3)(-6)(0) - \left[ (3)(0)(1) + (4)(-4)(0) + (2)(-6)(-2) \right] \\
= 0 + (-8) + 0 - \left[ 0 + 0 + 24 \right] \\
= (-8) - 24 \\
= -32
```
 
```math
D_x = \begin{vmatrix} -3 & -6 & 1 \\ -6 & 0 & 0 \\ 5 & -4 & -2 \end{vmatrix} \\
= (-3)(0)(-2) + (-6)(-4)(1) + (5)(-6)(0) - \left[ (5)(0)(1) + (-3)(-4)(0) + (-6)(-6)(-2) \right] \\
= 0 + 24 + 0 - \left[ 0 + 0 + (-72) \right] \\
= 24 - (-72) \\
= 96
```
 
```math
D_y = \begin{vmatrix} 4 & -3 & 1 \\ 2 & -6 & 0 \\ 3 & 5 & -2 \end{vmatrix} \\
= (4)(-6)(-2) + (2)(5)(1) + (3)(-3)(0) - \left[ (3)(-6)(1) + (4)(5)(0) + (2)(-3)(-2) \right] \\
= 48 + 10 + 0 - \left[ (-18) + 0 + 12 \right] \\
= 58 - (-6) \\
= 64
```
 
```math
D_z = \begin{vmatrix} 4 & -6 & -3 \\ 2 & 0 & -6 \\ 3 & -4 & 5 \end{vmatrix} \\
= (4)(0)(5) + (2)(-4)(-3) + (3)(-6)(-6) - \left[ (3)(0)(-3) + (4)(-4)(-6) + (2)(-6)(5) \right] \\
= 0 + 24 + 108 - \left[ 0 + 96 + (-60) \right] \\
= 132 - 36 \\
= 96
```
 
```math
x = \frac{D_x}{D} = \frac{96}{-32} = -3 \qquad y = \frac{D_y}{D} = \frac{64}{-32} = -2 \qquad z = \frac{D_z}{D} = \frac{96}{-32} = -3
```
 
Solución: $x = -3,\quad y = -2,\quad z = -3$
 
### Ejercicio 57:
 
```math
D = \begin{vmatrix} -1 & 2 & -5 \\ -1 & -4 & 1 \\ 0 & -1 & 1 \end{vmatrix} \\
= (-1)(-4)(1) + (-1)(-1)(-5) + (0)(2)(1) - \left[ (0)(-4)(-5) + (-1)(-1)(1) + (-1)(2)(1) \right] \\
= 4 + (-5) + 0 - \left[ 0 + 1 + (-2) \right] \\
= (-1) - (-1) \\
= 0
```
 
```math
D_x = \begin{vmatrix} 26 & 2 & -5 \\ -16 & -4 & 1 \\ -7 & -1 & 1 \end{vmatrix} \\
= (26)(-4)(1) + (-16)(-1)(-5) + (-7)(2)(1) - \left[ (-7)(-4)(-5) + (26)(-1)(1) + (-16)(2)(1) \right] \\
= (-104) + (-80) + (-14) - \left[ (-140) + (-26) + (-32) \right] \\
= (-198) - (-198) \\
= 0
```
 
```math
D_y = \begin{vmatrix} -1 & 26 & -5 \\ -1 & -16 & 1 \\ 0 & -7 & 1 \end{vmatrix} \\
= (-1)(-16)(1) + (-1)(-7)(-5) + (0)(26)(1) - \left[ (0)(-16)(-5) + (-1)(-7)(1) + (-1)(26)(1) \right] \\
= 16 + (-35) + 0 - \left[ 0 + 7 + (-26) \right] \\
= (-19) - (-19) \\
= 0
```
 
```math
D_z = \begin{vmatrix} -1 & 2 & 26 \\ -1 & -4 & -16 \\ 0 & -1 & -7 \end{vmatrix} \\
= (-1)(-4)(-7) + (-1)(-1)(26) + (0)(2)(-16) - \left[ (0)(-4)(26) + (-1)(-1)(-16) + (-1)(2)(-7) \right] \\
= (-28) + 26 + 0 - \left[ 0 + (-16) + 14 \right] \\
= (-2) - (-2) \\
= 0
```
 
Como $D = 0$, no se puede aplicar la regla de Cramer (el sistema no tiene solución única). Además $D_x = D_y = D_z = 0$, así que Cramer no permite concluir. Al resolver por eliminación el sistema resulta compatible con infinitas soluciones:
 
```math
x = -12 - 3t,\quad y = 7 + t,\quad z = t,\quad t \in \mathbb{R}
```
 
### Ejercicio 58:
 
```math
D = \begin{vmatrix} -3 & -5 & -1 \\ 0 & 0 & -4 \\ 5 & -1 & 1 \end{vmatrix} \\
= (-3)(0)(1) + (0)(-1)(-1) + (5)(-5)(-4) - \left[ (5)(0)(-1) + (-3)(-1)(-4) + (0)(-5)(1) \right] \\
= 0 + 0 + 100 - \left[ 0 + (-12) + 0 \right] \\
= 100 - (-12) \\
= 112
```
 
```math
D_x = \begin{vmatrix} 11 & -5 & -1 \\ -12 & 0 & -4 \\ 17 & -1 & 1 \end{vmatrix} \\
= (11)(0)(1) + (-12)(-1)(-1) + (17)(-5)(-4) - \left[ (17)(0)(-1) + (11)(-1)(-4) + (-12)(-5)(1) \right] \\
= 0 + (-12) + 340 - \left[ 0 + 44 + 60 \right] \\
= 328 - 104 \\
= 224
```
 
```math
D_y = \begin{vmatrix} -3 & 11 & -1 \\ 0 & -12 & -4 \\ 5 & 17 & 1 \end{vmatrix} \\
= (-3)(-12)(1) + (0)(17)(-1) + (5)(11)(-4) - \left[ (5)(-12)(-1) + (-3)(17)(-4) + (0)(11)(1) \right] \\
= 36 + 0 + (-220) - \left[ 60 + 204 + 0 \right] \\
= (-184) - 264 \\
= -448
```
 
```math
D_z = \begin{vmatrix} -3 & -5 & 11 \\ 0 & 0 & -12 \\ 5 & -1 & 17 \end{vmatrix} \\
= (-3)(0)(17) + (0)(-1)(11) + (5)(-5)(-12) - \left[ (5)(0)(11) + (-3)(-1)(-12) + (0)(-5)(17) \right] \\
= 0 + 0 + 300 - \left[ 0 + (-36) + 0 \right] \\
= 300 - (-36) \\
= 336
```
 
```math
x = \frac{D_x}{D} = \frac{224}{112} = 2 \qquad y = \frac{D_y}{D} = \frac{-448}{112} = -4 \qquad z = \frac{D_z}{D} = \frac{336}{112} = 3
```
 
Solución: $x = 2,\quad y = -4,\quad z = 3$
 
### Ejercicio 59:
 
```math
D = \begin{vmatrix} -6 & 1 & -3 \\ 3 & 0 & -1 \\ 6 & -5 & 0 \end{vmatrix} \\
= (-6)(0)(0) + (3)(-5)(-3) + (6)(1)(-1) - \left[ (6)(0)(-3) + (-6)(-5)(-1) + (3)(1)(0) \right] \\
= 0 + 45 + (-6) - \left[ 0 + (-30) + 0 \right] \\
= 39 - (-30) \\
= 69
```
 
```math
D_r = \begin{vmatrix} -2 & 1 & -3 \\ -15 & 0 & -1 \\ -8 & -5 & 0 \end{vmatrix} \\
= (-2)(0)(0) + (-15)(-5)(-3) + (-8)(1)(-1) - \left[ (-8)(0)(-3) + (-2)(-5)(-1) + (-15)(1)(0) \right] \\
= 0 + (-225) + 8 - \left[ 0 + (-10) + 0 \right] \\
= (-217) - (-10) \\
= -207
```
 
```math
D_s = \begin{vmatrix} -6 & -2 & -3 \\ 3 & -15 & -1 \\ 6 & -8 & 0 \end{vmatrix} \\
= (-6)(-15)(0) + (3)(-8)(-3) + (6)(-2)(-1) - \left[ (6)(-15)(-3) + (-6)(-8)(-1) + (3)(-2)(0) \right] \\
= 0 + 72 + 12 - \left[ 270 + (-48) + 0 \right] \\
= 84 - 222 \\
= -138
```
 
```math
D_t = \begin{vmatrix} -6 & 1 & -2 \\ 3 & 0 & -15 \\ 6 & -5 & -8 \end{vmatrix} \\
= (-6)(0)(-8) + (3)(-5)(-2) + (6)(1)(-15) - \left[ (6)(0)(-2) + (-6)(-5)(-15) + (3)(1)(-8) \right] \\
= 0 + 30 + (-90) - \left[ 0 + (-450) + (-24) \right] \\
= (-60) - (-474) \\
= 414
```
 
```math
r = \frac{D_r}{D} = \frac{-207}{69} = -3 \qquad s = \frac{D_s}{D} = \frac{-138}{69} = -2 \qquad t = \frac{D_t}{D} = \frac{414}{69} = 6
```
 
Solución: $r = -3,\quad s = -2,\quad t = 6$
 
### Ejercicio 60:
 
```math
D = \begin{vmatrix} 5 & 4 & 0 \\ 2 & 4 & 4 \\ 6 & 0 & 1 \end{vmatrix} \\
= (5)(4)(1) + (2)(0)(0) + (6)(4)(4) - \left[ (6)(4)(0) + (5)(0)(4) + (2)(4)(1) \right] \\
= 20 + 0 + 96 - \left[ 0 + 0 + 8 \right] \\
= 116 - 8 \\
= 108
```
 
```math
D_a = \begin{vmatrix} -16 & 4 & 0 \\ -24 & 4 & 4 \\ -2 & 0 & 1 \end{vmatrix} \\
= (-16)(4)(1) + (-24)(0)(0) + (-2)(4)(4) - \left[ (-2)(4)(0) + (-16)(0)(4) + (-24)(4)(1) \right] \\
= (-64) + 0 + (-32) - \left[ 0 + 0 + (-96) \right] \\
= (-96) - (-96) \\
= 0
```
 
```math
D_b = \begin{vmatrix} 5 & -16 & 0 \\ 2 & -24 & 4 \\ 6 & -2 & 1 \end{vmatrix} \\
= (5)(-24)(1) + (2)(-2)(0) + (6)(-16)(4) - \left[ (6)(-24)(0) + (5)(-2)(4) + (2)(-16)(1) \right] \\
= (-120) + 0 + (-384) - \left[ 0 + (-40) + (-32) \right] \\
= (-504) - (-72) \\
= -432
```
 
```math
D_c = \begin{vmatrix} 5 & 4 & -16 \\ 2 & 4 & -24 \\ 6 & 0 & -2 \end{vmatrix} \\
= (5)(4)(-2) + (2)(0)(-16) + (6)(4)(-24) - \left[ (6)(4)(-16) + (5)(0)(-24) + (2)(4)(-2) \right] \\
= (-40) + 0 + (-576) - \left[ (-384) + 0 + (-16) \right] \\
= (-616) - (-400) \\
= -216
```
 
```math
a = \frac{D_a}{D} = \frac{0}{108} = 0 \qquad b = \frac{D_b}{D} = \frac{-432}{108} = -4 \qquad c = \frac{D_c}{D} = \frac{-216}{108} = -2
```
 
Solución: $a = 0,\quad b = -4,\quad c = -2$
 
## Resuelve las siguientes ecuaciones matriciales
 
### Ejercicio 61:
 
```math
\begin{bmatrix} 0 & 0 \\ 5 & -5 \end{bmatrix} X - \begin{bmatrix} 6 \\ 2 \end{bmatrix} = \begin{bmatrix} -6 \\ 8 \end{bmatrix}
```
 
Se despeja la parte que contiene a la incógnita:
 
```math
\begin{bmatrix} 0 & 0 \\ 5 & -5 \end{bmatrix} X = \begin{bmatrix} -6 \\ 8 \end{bmatrix} + \begin{bmatrix} 6 \\ 2 \end{bmatrix} \\
= \begin{bmatrix} 0 \\ 10 \end{bmatrix}
```
 
```math
\begin{vmatrix} 0 & 0 \\ 5 & -5 \end{vmatrix} \\
= (0)(-5) - (0)(5) \\
= 0 - 0 \\
= 0
```
 
Como el determinante es 0, la matriz de coeficientes no tiene inversa y no se puede despejar con $A^{-1}$. Se plantea el sistema con la incógnita como columna de variables:
 
```math
\begin{bmatrix} 0 & 0 \\ 5 & -5 \end{bmatrix} \begin{bmatrix} x \\ y \end{bmatrix} \\
= \begin{bmatrix} 0x + 0y \\ 5x - 5y \end{bmatrix} \\
= \begin{bmatrix} 0 \\ 10 \end{bmatrix}
```
 
- Renglón 1: $0 = 0$, se cumple siempre
- Renglón 2: $5x - 5y = 10 \to x = y + 2$
 
Hay infinitas soluciones:
 
```math
X = \begin{bmatrix} t + 2 \\ t \end{bmatrix},\quad t \in \mathbb{R}
```
 
### Ejercicio 62:
 
```math
\begin{bmatrix} 10 & 5 \\ 2 & 0 \end{bmatrix} Z + \begin{bmatrix} -1 & 1 \\ -2 & -7 \end{bmatrix} = \begin{bmatrix} 29 & 16 \\ 14 & -7 \end{bmatrix}
```
 
Se despeja la parte que contiene a la incógnita:
 
```math
\begin{bmatrix} 10 & 5 \\ 2 & 0 \end{bmatrix} Z = \begin{bmatrix} 29 & 16 \\ 14 & -7 \end{bmatrix} - \begin{bmatrix} -1 & 1 \\ -2 & -7 \end{bmatrix} \\
= \begin{bmatrix} 30 & 15 \\ 16 & 0 \end{bmatrix}
```
 
```math
\begin{vmatrix} 10 & 5 \\ 2 & 0 \end{vmatrix} \\
= (10)(0) - (5)(2) \\
= 0 - 10 \\
= -10
```
 
Se obtiene la incógnita multiplicando por la inversa de la matriz de coeficientes:
 
```math
Z = \begin{bmatrix} 10 & 5 \\ 2 & 0 \end{bmatrix}^{-1} \begin{bmatrix} 30 & 15 \\ 16 & 0 \end{bmatrix} \\
= \frac{1}{-10} \begin{bmatrix} 0 & -5 \\ -2 & 10 \end{bmatrix} \begin{bmatrix} 30 & 15 \\ 16 & 0 \end{bmatrix} \\
= \frac{1}{-10} \begin{bmatrix} -80 & 0 \\ 100 & -30 \end{bmatrix} \\
= \begin{bmatrix} 8 & 0 \\ -10 & 3 \end{bmatrix}
```
 
Comprobación (el resultado coincide con la matriz del otro lado de la ecuación):
 
```math
\begin{bmatrix} 10 & 5 \\ 2 & 0 \end{bmatrix} \begin{bmatrix} 8 & 0 \\ -10 & 3 \end{bmatrix} + \begin{bmatrix} -1 & 1 \\ -2 & -7 \end{bmatrix} \\
= \begin{bmatrix} 30 & 15 \\ 16 & 0 \end{bmatrix} + \begin{bmatrix} -1 & 1 \\ -2 & -7 \end{bmatrix} \\
= \begin{bmatrix} 29 & 16 \\ 14 & -7 \end{bmatrix}
```
 
### Ejercicio 63:
 
```math
\begin{bmatrix} 6 \\ 0 \end{bmatrix} = \begin{bmatrix} -3 & -2 \\ 7 & 8 \end{bmatrix} C + \begin{bmatrix} 5 \\ -11 \end{bmatrix}
```
 
Se despeja la parte que contiene a la incógnita:
 
```math
\begin{bmatrix} -3 & -2 \\ 7 & 8 \end{bmatrix} C = \begin{bmatrix} 6 \\ 0 \end{bmatrix} - \begin{bmatrix} 5 \\ -11 \end{bmatrix} \\
= \begin{bmatrix} 1 \\ 11 \end{bmatrix}
```
 
```math
\begin{vmatrix} -3 & -2 \\ 7 & 8 \end{vmatrix} \\
= (-3)(8) - (-2)(7) \\
= (-24) - (-14) \\
= -10
```
 
Se obtiene la incógnita multiplicando por la inversa de la matriz de coeficientes:
 
```math
C = \begin{bmatrix} -3 & -2 \\ 7 & 8 \end{bmatrix}^{-1} \begin{bmatrix} 1 \\ 11 \end{bmatrix} \\
= \frac{1}{-10} \begin{bmatrix} 8 & 2 \\ -7 & -3 \end{bmatrix} \begin{bmatrix} 1 \\ 11 \end{bmatrix} \\
= \frac{1}{-10} \begin{bmatrix} 30 \\ -40 \end{bmatrix} \\
= \begin{bmatrix} -3 \\ 4 \end{bmatrix}
```
 
Comprobación (el resultado coincide con la matriz del otro lado de la ecuación):
 
```math
\begin{bmatrix} -3 & -2 \\ 7 & 8 \end{bmatrix} \begin{bmatrix} -3 \\ 4 \end{bmatrix} + \begin{bmatrix} 5 \\ -11 \end{bmatrix} \\
= \begin{bmatrix} 1 \\ 11 \end{bmatrix} + \begin{bmatrix} 5 \\ -11 \end{bmatrix} \\
= \begin{bmatrix} 6 \\ 0 \end{bmatrix}
```
 
### Ejercicio 64:
 
```math
\begin{bmatrix} 6 & -37 \\ -4 & -47 \end{bmatrix} = \begin{bmatrix} 11 & -2 \\ 5 & -2 \end{bmatrix} - \left( \begin{bmatrix} -2 & 3 \\ -3 & 3 \end{bmatrix} Y \right)
```
 
Se despeja la parte que contiene a la incógnita:
 
```math
\begin{bmatrix} -2 & 3 \\ -3 & 3 \end{bmatrix} Y = \begin{bmatrix} 11 & -2 \\ 5 & -2 \end{bmatrix} - \begin{bmatrix} 6 & -37 \\ -4 & -47 \end{bmatrix} \\
= \begin{bmatrix} 5 & 35 \\ 9 & 45 \end{bmatrix}
```
 
```math
\begin{vmatrix} -2 & 3 \\ -3 & 3 \end{vmatrix} \\
= (-2)(3) - (3)(-3) \\
= (-6) - (-9) \\
= 3
```
 
Se obtiene la incógnita multiplicando por la inversa de la matriz de coeficientes:
 
```math
Y = \begin{bmatrix} -2 & 3 \\ -3 & 3 \end{bmatrix}^{-1} \begin{bmatrix} 5 & 35 \\ 9 & 45 \end{bmatrix} \\
= \frac{1}{3} \begin{bmatrix} 3 & -3 \\ 3 & -2 \end{bmatrix} \begin{bmatrix} 5 & 35 \\ 9 & 45 \end{bmatrix} \\
= \frac{1}{3} \begin{bmatrix} -12 & -30 \\ -3 & 15 \end{bmatrix} \\
= \begin{bmatrix} -4 & -10 \\ -1 & 5 \end{bmatrix}
```
 
Comprobación (el resultado coincide con la matriz del otro lado de la ecuación):
 
```math
\begin{bmatrix} 11 & -2 \\ 5 & -2 \end{bmatrix} - \begin{bmatrix} -2 & 3 \\ -3 & 3 \end{bmatrix} \begin{bmatrix} -4 & -10 \\ -1 & 5 \end{bmatrix} \\
= \begin{bmatrix} 11 & -2 \\ 5 & -2 \end{bmatrix} - \begin{bmatrix} 5 & 35 \\ 9 & 45 \end{bmatrix} \\
= \begin{bmatrix} 6 & -37 \\ -4 & -47 \end{bmatrix}
```
 
### Ejercicio 65:
 
```math
\begin{bmatrix} -23 & -5 \\ 31 & -5 \end{bmatrix} = \begin{bmatrix} -2 & 5 \\ 2 & -6 \end{bmatrix} C - \begin{bmatrix} -3 & -2 \\ 3 & 9 \end{bmatrix}
```
 
Se despeja la parte que contiene a la incógnita:
 
```math
\begin{bmatrix} -2 & 5 \\ 2 & -6 \end{bmatrix} C = \begin{bmatrix} -23 & -5 \\ 31 & -5 \end{bmatrix} + \begin{bmatrix} -3 & -2 \\ 3 & 9 \end{bmatrix} \\
= \begin{bmatrix} -26 & -7 \\ 34 & 4 \end{bmatrix}
```
 
```math
\begin{vmatrix} -2 & 5 \\ 2 & -6 \end{vmatrix} \\
= (-2)(-6) - (5)(2) \\
= 12 - 10 \\
= 2
```
 
Se obtiene la incógnita multiplicando por la inversa de la matriz de coeficientes:
 
```math
C = \begin{bmatrix} -2 & 5 \\ 2 & -6 \end{bmatrix}^{-1} \begin{bmatrix} -26 & -7 \\ 34 & 4 \end{bmatrix} \\
= \frac{1}{2} \begin{bmatrix} -6 & -5 \\ -2 & -2 \end{bmatrix} \begin{bmatrix} -26 & -7 \\ 34 & 4 \end{bmatrix} \\
= \frac{1}{2} \begin{bmatrix} -14 & 22 \\ -16 & 6 \end{bmatrix} \\
= \begin{bmatrix} -7 & 11 \\ -8 & 3 \end{bmatrix}
```
 
Comprobación (el resultado coincide con la matriz del otro lado de la ecuación):
 
```math
\begin{bmatrix} -2 & 5 \\ 2 & -6 \end{bmatrix} \begin{bmatrix} -7 & 11 \\ -8 & 3 \end{bmatrix} - \begin{bmatrix} -3 & -2 \\ 3 & 9 \end{bmatrix} \\
= \begin{bmatrix} -26 & -7 \\ 34 & 4 \end{bmatrix} - \begin{bmatrix} -3 & -2 \\ 3 & 9 \end{bmatrix} \\
= \begin{bmatrix} -23 & -5 \\ 31 & -5 \end{bmatrix}
```
 
### Ejercicio 66:
 
```math
\begin{bmatrix} 11 & 9 \\ 4 & -8 \end{bmatrix} + \begin{bmatrix} 2 & 6 \\ -1 & -1 \end{bmatrix} X = \begin{bmatrix} 1 & -13 \\ 7 & -5 \end{bmatrix}
```
 
Se despeja la parte que contiene a la incógnita:
 
```math
\begin{bmatrix} 2 & 6 \\ -1 & -1 \end{bmatrix} X = \begin{bmatrix} 1 & -13 \\ 7 & -5 \end{bmatrix} - \begin{bmatrix} 11 & 9 \\ 4 & -8 \end{bmatrix} \\
= \begin{bmatrix} -10 & -22 \\ 3 & 3 \end{bmatrix}
```
 
```math
\begin{vmatrix} 2 & 6 \\ -1 & -1 \end{vmatrix} \\
= (2)(-1) - (6)(-1) \\
= (-2) - (-6) \\
= 4
```
 
Se obtiene la incógnita multiplicando por la inversa de la matriz de coeficientes:
 
```math
X = \begin{bmatrix} 2 & 6 \\ -1 & -1 \end{bmatrix}^{-1} \begin{bmatrix} -10 & -22 \\ 3 & 3 \end{bmatrix} \\
= \frac{1}{4} \begin{bmatrix} -1 & -6 \\ 1 & 2 \end{bmatrix} \begin{bmatrix} -10 & -22 \\ 3 & 3 \end{bmatrix} \\
= \frac{1}{4} \begin{bmatrix} -8 & 4 \\ -4 & -16 \end{bmatrix} \\
= \begin{bmatrix} -2 & 1 \\ -1 & -4 \end{bmatrix}
```
 
Comprobación (el resultado coincide con la matriz del otro lado de la ecuación):
 
```math
\begin{bmatrix} 11 & 9 \\ 4 & -8 \end{bmatrix} + \begin{bmatrix} 2 & 6 \\ -1 & -1 \end{bmatrix} \begin{bmatrix} -2 & 1 \\ -1 & -4 \end{bmatrix} \\
= \begin{bmatrix} 11 & 9 \\ 4 & -8 \end{bmatrix} + \begin{bmatrix} -10 & -22 \\ 3 & 3 \end{bmatrix} \\
= \begin{bmatrix} 1 & -13 \\ 7 & -5 \end{bmatrix}
```
 
### Ejercicio 67:
 
```math
\begin{bmatrix} -25 \\ -9 \end{bmatrix} = \begin{bmatrix} -2 \\ 10 \end{bmatrix} + \begin{bmatrix} -4 & -11 \\ -2 & -7 \end{bmatrix} Y
```
 
Se despeja la parte que contiene a la incógnita:
 
```math
\begin{bmatrix} -4 & -11 \\ -2 & -7 \end{bmatrix} Y = \begin{bmatrix} -25 \\ -9 \end{bmatrix} - \begin{bmatrix} -2 \\ 10 \end{bmatrix} \\
= \begin{bmatrix} -23 \\ -19 \end{bmatrix}
```
 
```math
\begin{vmatrix} -4 & -11 \\ -2 & -7 \end{vmatrix} \\
= (-4)(-7) - (-11)(-2) \\
= 28 - 22 \\
= 6
```
 
Se obtiene la incógnita multiplicando por la inversa de la matriz de coeficientes:
 
```math
Y = \begin{bmatrix} -4 & -11 \\ -2 & -7 \end{bmatrix}^{-1} \begin{bmatrix} -23 \\ -19 \end{bmatrix} \\
= \frac{1}{6} \begin{bmatrix} -7 & 11 \\ 2 & -4 \end{bmatrix} \begin{bmatrix} -23 \\ -19 \end{bmatrix} \\
= \frac{1}{6} \begin{bmatrix} -48 \\ 30 \end{bmatrix} \\
= \begin{bmatrix} -8 \\ 5 \end{bmatrix}
```
 
Comprobación (el resultado coincide con la matriz del otro lado de la ecuación):
 
```math
\begin{bmatrix} -2 \\ 10 \end{bmatrix} + \begin{bmatrix} -4 & -11 \\ -2 & -7 \end{bmatrix} \begin{bmatrix} -8 \\ 5 \end{bmatrix} \\
= \begin{bmatrix} -2 \\ 10 \end{bmatrix} + \begin{bmatrix} -23 \\ -19 \end{bmatrix} \\
= \begin{bmatrix} -25 \\ -9 \end{bmatrix}
```
 
### Ejercicio 68:
 
```math
\begin{bmatrix} 0 \\ -4 \end{bmatrix} - \left( \begin{bmatrix} 3 & 2 \\ 1 & 3 \end{bmatrix} X \right) = \begin{bmatrix} 9 \\ 6 \end{bmatrix}
```
 
Se despeja la parte que contiene a la incógnita:
 
```math
\begin{bmatrix} 3 & 2 \\ 1 & 3 \end{bmatrix} X = \begin{bmatrix} 0 \\ -4 \end{bmatrix} - \begin{bmatrix} 9 \\ 6 \end{bmatrix} \\
= \begin{bmatrix} -9 \\ -10 \end{bmatrix}
```
 
```math
\begin{vmatrix} 3 & 2 \\ 1 & 3 \end{vmatrix} \\
= (3)(3) - (2)(1) \\
= 9 - 2 \\
= 7
```
 
Se obtiene la incógnita multiplicando por la inversa de la matriz de coeficientes:
 
```math
X = \begin{bmatrix} 3 & 2 \\ 1 & 3 \end{bmatrix}^{-1} \begin{bmatrix} -9 \\ -10 \end{bmatrix} \\
= \frac{1}{7} \begin{bmatrix} 3 & -2 \\ -1 & 3 \end{bmatrix} \begin{bmatrix} -9 \\ -10 \end{bmatrix} \\
= \frac{1}{7} \begin{bmatrix} -7 \\ -21 \end{bmatrix} \\
= \begin{bmatrix} -1 \\ -3 \end{bmatrix}
```
 
Comprobación (el resultado coincide con la matriz del otro lado de la ecuación):
 
```math
\begin{bmatrix} 0 \\ -4 \end{bmatrix} - \begin{bmatrix} 3 & 2 \\ 1 & 3 \end{bmatrix} \begin{bmatrix} -1 \\ -3 \end{bmatrix} \\
= \begin{bmatrix} 0 \\ -4 \end{bmatrix} - \begin{bmatrix} -9 \\ -10 \end{bmatrix} \\
= \begin{bmatrix} 9 \\ 6 \end{bmatrix}
```
 