---
id: math.linear-algebra.least-squares
title: |
  最小二乘法
goal: |
  会写出并求解法方程$A\T A\vb{x}=A\T\vb{b}$，用最小二乘法拟合数据。
prerequisites: [math.linear-algebra.orthogonal-projection, math.linear-algebra.column-null-space, math.linear-algebra.matrix-inverse]
minutes: 29
summary: |
  方程组无解时，让$A\vb x$离$\vb b$最近：解法方程$A\T A\vb x=A\T\vb b$。
status: reviewed
---

## 这一节要回答的问题

山坡上从低到高有甲、乙、丙三个点。测量员量了三次高差，三次一样仔细：

- 乙比甲高 3.001 米。
- 丙比乙高 2.001 米。
- 直接量，丙比甲高 5.000 米。

前两次加起来是 5.002 米，和第三次差了 2 毫米。三个数不可能都对，又说不出哪一个错了。那么丙到底该算比甲高多少？

取 5.002 和 5.000 的平均，得 5.001 米，看上去很公道。可是照这一节的办法，答案不是它。

## 讲解

### 无解时找最接近的

设乙比甲高 3 米又$x$毫米，丙比乙高 2 米又$y$毫米。三次测量给出三个方程：

$$
x=1,\qquad y=1,\qquad x+y=0 .
$$

两个未知数，三个方程，合不到一起。这样的:term[线性方程组]{id="math.linear-algebra.linear-system"}（linear system）没有解，可哪一个方程都不该扔掉。只好退一步，让三个方程都差一点，总的差得最少。

一般地，由[两个子空间管着方程组](lesson:math.linear-algebra.column-null-space#thm-solvability)，${A\vb x=\vb b}$有解，当且仅当$\vb b$在:term[列空间]{id="math.linear-algebra.column-space"}（column space）$C(A)$里。$\vb x$取遍$\R^n$时，$A\vb x$取遍列空间。$\vb b$要是不在里面，就在列空间里找离它最近的$A\vb x$。

离得多远，用:term[点积]{id="math.linear-algebra.dot-product"}（dot product）来量。距离的平方$\|A\vb x-\vb b\|^2$，就是各个方程两边之差的平方和。

::anchor{id="def-least-squares"}
设$A$是$m\times n$矩阵，$\vb b\in\R^m$。使$\|A\vb x-\vb b\|$最小的$\hat{\vb x}$，叫作$A\vb x=\vb b$的:term[最小二乘解]{id="math.linear-algebra.least-squares-solution"}（least-squares solution）；$\vb r=\vb b-A\hat{\vb x}$叫作残差（residual）。

读法：最小二乘解让各个方程的误差合起来最小，合起来指的是平方和。残差记下每个方程还差多少。

为什么这样定义：要的是误差的平方和最小，所以叫最小二乘，「二乘」就是平方。不用绝对值之和，是因为平方和正好是:term[范数]{id="math.linear-algebra.norm"}（norm）的平方，可以用:term[正交投影]{id="math.linear-algebra.orthogonal-projection"}（orthogonal projection）和勾股定理（Pythagorean theorem）来处理。

边界情况：

- $A\vb x=\vb b$有解时，最小二乘解就是通常的解，残差是$\vb 0$。
- $A$的各列:term[线性相关]{id="math.linear-algebra.linearly-dependent"}（linearly dependent）时，最小二乘解不唯一。例如$A$只有两列，两列是同一个向量。$A\vb x$就只和$x_1+x_2$有关，两个未知数各是多少，定不下来。

### 法方程

[正交补与正交投影](lesson:math.linear-algebra.orthogonal-projection#thm-best-approximation)里说，:term[子空间]{id="math.linear-algebra.subspace"}（subspace）里离一个向量最近的点，是它的:term[正交投影]{id="math.linear-algebra.orthogonal-projection"}。这里的子空间就是:term[列空间]{id="math.linear-algebra.column-space"}。

::anchor{id="thm-normal-equations"}
**:term[法方程]{id="math.linear-algebra.normal-equations"}（normal equations）**　$\hat{\vb x}$是$A\vb x=\vb b$的:term[最小二乘解]{id="math.linear-algebra.least-squares-solution"}，当且仅当$A\T A\hat{\vb x}=A\T\vb b$。这个方程组总有解。

读法：原方程组两边左乘$A\T$，解这个新的方程组就行。原来的可以无解，新的一定有解。

:::proof
**证明思路**：正交投影是子空间里唯一的最近点。所以$\hat{\vb x}$是最小二乘解，当且仅当$A\hat{\vb x}$是$\vb b$在列空间上的正交投影。换句话说，残差${\vb r=\vb b-A\hat{\vb x}}$和$C(A)$:term[正交]{id="math.linear-algebra.orthogonal"}（orthogonal）。

$C(A)$由$A$的各列:term[生成]{id="math.linear-algebra.span"}（span），所以只要$\vb r$和每一列正交。$\vb r$和各列的:term[点积]{id="math.linear-algebra.dot-product"}，依次就是$A\T\vb r$的各个元素。于是条件写成

$$
A\T(\vb b-A\hat{\vb x})=\vb 0 .
$$

移项就是法方程。

再看为什么总有解。$C(A)$是:term[有限维]{id="math.linear-algebra.finite-dimensional"}（finite-dimensional）的，$\vb b$在它上面的正交投影总存在。正交投影在$C(A)$里，就能写成某个$A\hat{\vb x}$，这个$\hat{\vb x}$就是法方程的解。
:::

「法」是法线的法，说的是垂直：残差垂直于列空间。

法方程把求最小值的问题，变成了解一个:term[线性方程组]{id="math.linear-algebra.linear-system"}。它有$n$个方程、$n$个未知数。不管测了多少次，方程的个数只和未知数一样多。

::anchor{id="thm-unique-least-squares"}
**什么时候唯一**　若$A$的各列:term[线性无关]{id="math.linear-algebra.linearly-independent"}（linearly independent），则$A\T A$:term[可逆]{id="math.linear-algebra.invertible"}（invertible），最小二乘解唯一，$\hat{\vb x}=(A\T A)^{-1}A\T\vb b$。

读法：各列里没有多余的，每个未知数才各有各的作用，才定得下来。

:::proof
**证明思路**：$A\T A$是$n$阶:term[方阵]{id="math.linear-algebra.square-matrix"}（square matrix）。由[可逆与方程组](lesson:math.linear-algebra.matrix-inverse#thm-invertible)，只要说明${A\T A\vb x=\vb 0}$只有零解（trivial solution）。

设${A\T A\vb x=\vb 0}$。这正是${A\vb x=\vb 0}$的法方程，所以$\vb x$是${A\vb x=\vb 0}$的最小二乘解。可是$\vb x$取$\vb 0$时，误差就是$0$，不能更小了。所以这个$\vb x$的误差也是$0$，即${A\vb x=\vb 0}$。

各列线性无关，所以${\vb x=\vb 0}$。于是$A\T A$可逆，法方程两边左乘它的逆，就得到$\hat{\vb x}$的式子。
:::

实际计算时不必求逆，直接解法方程就行（例 2）。

### 拟合直线

测出几组数据$(t_i,y_i)$，想用一条直线${y=c_0+c_1t}$描述它们。数据有误差，点一般不会正好落在一条直线上。要求每个点都在线上，关于$c_0$、$c_1$的方程组就无解，又要用最小二乘法。

::anchor{id="def-regression-line"}
设有数据$(t_1,y_1),\dots,(t_m,y_m)$，$t_i$不全相同。要求直线$y=c_0+c_1t$过每个点，就是$A\vb c=\vb y$，其中$A$的第一列全是$1$、第二列是$t_1,\dots,t_m$，$\vb c=(c_0,c_1)$，$\vb y=(y_1,\dots,y_m)$。它的:term[最小二乘解]{id="math.linear-algebra.least-squares-solution"}给出的直线，叫作这组数据的拟合直线（least-squares line），也叫回归直线（regression line）。

读法：在所有直线里，拟合直线让各点在竖直方向上的误差的平方和最小。

为什么这样定义：直线在$t_i$处的值是$c_0+c_1t_i$，数据是$y_i$，两者之差就是竖直方向上的误差，

$$
\|A\vb c-\vb y\|^2=\sum\bigl(y_i-(c_0+c_1t_i)\bigr)^2 .
$$

:term[法方程]{id="math.linear-algebra.normal-equations"}写出来是

$$
\begin{pmatrix}m&\sum t_i\\\sum t_i&\sum t_i^2\end{pmatrix}\begin{pmatrix}c_0\\c_1\end{pmatrix}=\begin{pmatrix}\sum y_i\\\sum t_iy_i\end{pmatrix}.
$$

$t_i$不全相同时，$A$的两列:term[线性无关]{id="math.linear-algebra.linearly-independent"}，所以拟合直线只有一条。斜率有多准，见[回归](lesson:math.statistics.linear-regression#thm-slope-error)。残差之和有什么特点，拟合直线一定经过哪一点，见第 5 题。

边界情况：所有$t_i$都相同时，两列成比例，数据只定得下直线在这一个$t$处的高度。过同一点的直线斜率随便取，都一样好，所以定义里把这种情形排除了。

模型对系数是线性的就行，不必是直线。例如拟合抛物线${y=c_0+c_1t+c_2t^2}$，$A$多一列$t_i^2$，做法一样。

## 几何图像

![平面直角坐标系，横轴 t、纵轴 y。四个数据点 (0, 1)、(1, 3)、(2, 4)、(3, 4) 和一条直线 y = 1.5 + t；每个数据点到直线有一条竖直的虚线段，旁边标着 −0.5、+0.5、+0.5、−0.5。下方两行字：绿点是数据，虚线段是残差：数据减去直线上的值；残差的平方和是 1，换任何一条直线都更大。](least-squares.svg)

图里是例 1 的四个数据点和拟合直线${y=1.5+t}$。竖直的虚线段是残差$y_i-(1.5+t_i)$，从左到右依次是$-0.5,0.5,0.5,-0.5$，平方和是 1。

换个角度看，四个$y_i$排成$\R^4$里的一个向量。每条直线也给出四个值，这样的四个值组成二维的:term[列空间]{id="math.linear-algebra.column-space"}。拟合直线给出的那四个值，正是数据向量在列空间上的:term[正交投影]{id="math.linear-algebra.orthogonal-projection"}。

## 例题

### 例 1　拟合一条直线

求数据$(0,1),(1,3),(2,4),(3,4)$的拟合直线，并验证残差和$A$的两列都:term[正交]{id="math.linear-algebra.orthogonal"}。

**为什么想到这么做**：直接写出:term[法方程]{id="math.linear-algebra.normal-equations"}，只要算四个和。

**推导**：${m=4}$，四个和是

$$
\sum t_i=6,\quad\sum t_i^2=14,\quad\sum y_i=12,\quad\sum t_iy_i=0+3+8+12=23 .
$$

法方程是

$$
4c_0+6c_1=12,\qquad6c_0+14c_1=23 .
$$

解得${c_1=1}$，${c_0=\frac32}$，拟合直线是${y=1.5+t}$。

直线上的四个值是$1.5,2.5,3.5,4.5$，残差是$(-0.5,0.5,0.5,-0.5)$。它和两列的:term[点积]{id="math.linear-algebra.dot-product"}分别是

$$
\begin{aligned}
(1,1,1,1):&\quad-0.5+0.5+0.5-0.5=0,\\
(0,1,2,3):&\quad0+0.5+1-1.5=0 .
\end{aligned}
$$

数据里$y$从 1 涨到 4，后面不再涨了。直线顾不到这种弯曲，只说得出大势：$t$每增加 1，$y$平均增加 1。

### 例 2　三个方程、两个未知数

方程组${x=1}$、${y=1}$、${x+y=0}$无解。求它的:term[最小二乘解]{id="math.linear-algebra.least-squares-solution"}和残差。

**为什么想到这么做**：这就是开头量高差的那三个方程。写成${A\vb x=\vb b}$，

$$
A=\begin{pmatrix}1&0\\0&1\\1&1\end{pmatrix},\qquad\vb b=(1,1,0).
$$

$A$的两列:term[线性无关]{id="math.linear-algebra.linearly-independent"}，最小二乘解唯一，解:term[法方程]{id="math.linear-algebra.normal-equations"}就行。

**推导**：$A\T A=\begin{pmatrix}2&1\\1&2\end{pmatrix}$，${A\T\vb b=(1,1)}$。解${2x+y=1}$、${x+2y=1}$，得${\hat{\vb x}=\bigl(\frac13,\frac13\bigr)}$。残差是

$$
\vb r=\vb b-A\hat{\vb x}=(1,1,0)-\bigl(\tfrac13,\tfrac13,\tfrac23\bigr)=\bigl(\tfrac23,\tfrac23,-\tfrac23\bigr),
$$

它和两列的:term[点积]{id="math.linear-algebra.dot-product"}都是$0$。

回到开头的山坡。${x+y=\frac23}$，所以丙比甲高 5 米又$\frac23$毫米，约 5.0007 米，不是平均出来的 5.001 米。

残差的三个数，大小都是$\frac23$。这就是说，2 毫米的矛盾由三次测量平摊，每次各让$\frac23$毫米。

取 5.001 米，等于让直接量的那一次独自认下 1 毫米，另外两次各认半毫米。三次一样仔细，这样分并不公道。误差的平方和也变大了，从$\frac43$变到$\frac32$。

## 常见误区

- 「拟合直线让各点到直线的距离之和最小。」它让竖直方向上误差的平方和最小。误差沿竖直方向量，不沿垂直于直线的方向量。加起来的是平方，不是距离本身。
- 「方程组无解，就删掉多出来的方程。」例 2 里依次删掉第一、二、三个方程，得到$(-1,1)$、$(1,-1)$、$(1,1)$。删哪一个说不出道理，结果却完全不同。:term[最小二乘解]{id="math.linear-algebra.least-squares-solution"}用上了全部方程。
- 「:term[法方程]{id="math.linear-algebra.normal-equations"}的解满足原方程组。」只有原方程组有解时才满足。例 2 的$\hat{\vb x}$，三个方程一个也不满足。
- 「$A\T A$总是:term[可逆]{id="math.linear-algebra.invertible"}的。」$A$的各列:term[线性相关]{id="math.linear-algebra.linearly-dependent"}时，它不可逆。这时法方程仍有解，只是解不止一个。
