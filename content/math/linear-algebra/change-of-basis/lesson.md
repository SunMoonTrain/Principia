---
id: math.linear-algebra.change-of-basis
title: |
  坐标与基变换
goal: |
  会写出基变换矩阵，并求同一个向量在不同基下的坐标。
prerequisites: [math.linear-algebra.vector-spaces, math.linear-algebra.matrix-inverse]
minutes: 19
summary: |
  基变换矩阵的各列是旧基在新基下的坐标，乘它就换算坐标。
status: reviewed
---

## 这一节要回答的问题

描述晶体里原子的位置，要先选几个方向当坐标轴。轴一般顺着晶体自己的结构选，常常是斜的，选法也不止一种。甲、乙两个人看同一块晶体，原点定在同一处，选的轴却不同。同一个原子的坐标往往就不一样。

乙想把甲记下的坐标全部换成自己的。原子有成千上万个，最好只准备一个矩阵，拿它去乘甲的坐标，一次算好。

这个矩阵里该填什么？要换到乙的轴上去，直觉多半会说，该填乙的轴。对吗？

## 讲解

### 从坐标到向量

[基与维数](lesson:math.linear-algebra.basis-dimension)的图里，用的是:term[基]{id="math.linear-algebra.basis"}（basis）${\vb b_1=(2,1)}$、${\vb b_2=(-1,1)}$。向量$(1,5)$在这组基下的坐标是$(2,3)$，意思是${2\vb b_1+3\vb b_2=(1,5)}$。这个组合正好是一次矩阵乘向量：

$$
\begin{pmatrix}2&-1\\1&1\end{pmatrix}\begin{pmatrix}2\\3\end{pmatrix}=2\begin{pmatrix}2\\1\end{pmatrix}+3\begin{pmatrix}-1\\1\end{pmatrix}=\begin{pmatrix}1\\5\end{pmatrix}.
$$

::anchor{id="thm-basis-matrix"}
**坐标与向量**　设${\mathcal B=(\vb b_1,\dots,\vb b_n)}$是$\R^n$的一组基，$P_{\mathcal B}$是以$\vb b_1,\dots,\vb b_n$为各列的矩阵。那么对$\R^n$里的每个向量$\vb v$，${\vb v=P_{\mathcal B}[\vb v]_{\mathcal B}}$。$P_{\mathcal B}$:term[可逆]{id="math.linear-algebra.invertible"}（invertible），${[\vb v]_{\mathcal B}=P_{\mathcal B}^{-1}\vb v}$。

读法：$P_{\mathcal B}$把坐标变成向量，$P_{\mathcal B}^{-1}$把向量变成坐标。

:::proof
**证明思路**：设:term[坐标向量]{id="math.linear-algebra.coordinate-vector"}（coordinate vector）${[\vb v]_{\mathcal B}=(c_1,\dots,c_n)}$。由[按列算矩阵乘向量](lesson:math.linear-algebra.matrices#def-matrix-vector)，

$$
P_{\mathcal B}[\vb v]_{\mathcal B}=c_1\vb b_1+\dots+c_n\vb b_n=\vb v .
$$

基向量:term[线性无关]{id="math.linear-algebra.linearly-independent"}（linearly independent），所以${P_{\mathcal B}\vb x=\vb 0}$只有零解。由[可逆与方程组](lesson:math.linear-algebra.matrix-inverse#thm-invertible)，$P_{\mathcal B}$可逆。两边左乘$P_{\mathcal B}^{-1}$，就得第二式。
:::

所以从$\vb v$求坐标，就是解方程组${P_{\mathcal B}\vb x=\vb v}$。

### 基变换矩阵

设甲用:term[基]{id="math.linear-algebra.basis"}${\mathcal B=(\vb b_1,\vb b_2)}$，乙用基$\mathcal C$。甲记下坐标$(c_1,c_2)$，意思是${\vb v=c_1\vb b_1+c_2\vb b_2}$。乙先把甲的两个基向量各写成自己的坐标，再照$c_1$、$c_2$组合起来：

$$
[\vb v]_{\mathcal C}=c_1[\vb b_1]_{\mathcal C}+c_2[\vb b_2]_{\mathcal C}.
$$

右边又是一次矩阵乘向量，矩阵的两列是$[\vb b_1]_{\mathcal C}$、$[\vb b_2]_{\mathcal C}$。

::anchor{id="def-change-of-basis"}
设${\mathcal B=(\vb b_1,\dots,\vb b_n)}$、$\mathcal C$是$n$维:term[向量空间]{id="math.linear-algebra.vector-space"}（vector space）$V$的两组基。以$[\vb b_1]_{\mathcal C},\dots,[\vb b_n]_{\mathcal C}$为各列的$n$阶矩阵，叫作从$\mathcal B$到$\mathcal C$的:term[基变换矩阵]{id="math.linear-algebra.change-of-basis-matrix"}（change-of-basis matrix），记作$P_{\mathcal C\leftarrow\mathcal B}$。

读法：把旧基$\mathcal B$的每个向量，用新基$\mathcal C$写成一列坐标，再依次排好。

为什么这样定义：下面的定理说，它把$\mathcal B$下的坐标换成$\mathcal C$下的坐标。记号里箭头的方向，就是换算的方向。

所以开头的直觉错了。矩阵里填的不是乙的轴，而是甲的轴，只不过要写成乙的坐标。这一点最容易记反。

边界情况：

- 设${V=\R^n}$，$\mathcal C$是标准基（standard basis）。这时$\vb b_j$的坐标就是它自己，$P_{\mathcal C\leftarrow\mathcal B}$就是上面的$P_{\mathcal B}$。
- 两组基相同、次序也相同时，什么也不用换，$P_{\mathcal B\leftarrow\mathcal B}$是:term[单位矩阵]{id="math.linear-algebra.identity-matrix"}（identity matrix）$I$。

::anchor{id="thm-change-of-basis"}
**换算坐标**　对$V$里的每个向量$\vb v$，${[\vb v]_{\mathcal C}=P_{\mathcal C\leftarrow\mathcal B}[\vb v]_{\mathcal B}}$。$P_{\mathcal C\leftarrow\mathcal B}$:term[可逆]{id="math.linear-algebra.invertible"}，它的逆是$P_{\mathcal B\leftarrow\mathcal C}$。

读法：换一次坐标，就是乘一次矩阵。要换回去，乘它的逆。

:::proof
**证明思路**：设${\vb v=c_1\vb b_1+\dots+c_n\vb b_n}$。坐标保持加法和:term[数乘]{id="math.linear-algebra.scalar-multiplication"}（scalar multiplication），见[坐标把$V$变成$\R^n$](lesson:math.linear-algebra.vector-spaces#thm-coordinates-iso)。所以

$$
[\vb v]_{\mathcal C}=c_1[\vb b_1]_{\mathcal C}+\dots+c_n[\vb b_n]_{\mathcal C},
$$

右边正是$P_{\mathcal C\leftarrow\mathcal B}$乘以$(c_1,\dots,c_n)$。

先从$\mathcal B$换到$\mathcal C$，再换回$\mathcal B$，每个坐标都回到原样。所以${P_{\mathcal B\leftarrow\mathcal C}P_{\mathcal C\leftarrow\mathcal B}=I}$。由[一边成立就够](lesson:math.linear-algebra.matrix-inverse#thm-one-sided)，两者互为:term[逆矩阵]{id="math.linear-algebra.inverse-matrix"}（inverse matrix）。
:::

::anchor{id="thm-rn-change"}
**$\R^n$里怎样求**　在$\R^n$里，${P_{\mathcal C\leftarrow\mathcal B}=P_{\mathcal C}^{-1}P_{\mathcal B}}$。对${(P_{\mathcal C}\mid P_{\mathcal B})}$做:term[初等行变换]{id="math.linear-algebra.elementary-row-operation"}（elementary row operations），把左半边化成$I$，右半边就是它。

读法：从右往左读。先用$P_{\mathcal B}$把旧坐标变成向量，再用$P_{\mathcal C}^{-1}$把向量变成新坐标。

:::proof
**证明思路**：同一个向量有两种写法，${P_{\mathcal C}[\vb v]_{\mathcal C}=\vb v=P_{\mathcal B}[\vb v]_{\mathcal B}}$。两边左乘$P_{\mathcal C}^{-1}$，得${[\vb v]_{\mathcal C}=P_{\mathcal C}^{-1}P_{\mathcal B}[\vb v]_{\mathcal B}}$。

取${\vb v=\vb b_j}$，它在$\mathcal B$下的坐标是$\vb e_j$。左边是$P_{\mathcal C\leftarrow\mathcal B}$的第$j$列，右边是乘积$P_{\mathcal C}^{-1}P_{\mathcal B}$的同一列。各列都相同，所以两个矩阵相等。

它的第$j$列$[\vb b_j]_{\mathcal C}$，又是方程组${P_{\mathcal C}\vb x=\vb b_j}$的解。$n$个方程组的系数相同，可以把$\vb b_1,\dots,\vb b_n$并排放在右边一起消元。道理和[用初等行变换求逆](lesson:math.linear-algebra.matrix-inverse#thm-gauss-jordan)一样。
:::

## 几何图像

:::anim{component="linear-map-2d"}
matrix: [[2, -1], [1, 1]]
range: { x: [-2.5, 4.5], y: [-1.5, 6] }
show: [grid, basis]
vectors:
  - x: 2
    y: 3
    label: |
      坐标$(2,3)$
:::

动画把坐标网格慢慢变成:term[基]{id="math.linear-algebra.basis"}$\mathcal B$的斜网格。矩阵是$P_{\mathcal B}=\begin{pmatrix}2&-1\\1&1\end{pmatrix}$，两列就是$\vb b_1$、$\vb b_2$。把矩阵看成变换，见[线性变换及其矩阵](lesson:math.linear-algebra.linear-maps)。

坐标网格里的点$(2,3)$被送到${2\vb b_1+3\vb b_2=(1,5)}$，这正是${\vb v=P_{\mathcal B}[\vb v]_{\mathcal B}}$。在斜网格上数格子得到坐标，乘上$P_{\mathcal B}$就是向量本身。反过来，从${\vb v=(1,5)}$求坐标，就要乘$P_{\mathcal B}^{-1}$，把斜网格变回方格。

## 例题

### 例 1　平面上的两组基

接开头的问题。为了好算，只看一个平面里的原子。甲、乙用的:term[基]{id="math.linear-algebra.basis"}分别是

$$
\mathcal B=\bigl((1,2),(2,3)\bigr),\qquad \mathcal C=\bigl((1,1),(1,2)\bigr).
$$

求$P_{\mathcal C\leftarrow\mathcal B}$。甲记下一个原子的坐标${[\vb v]_{\mathcal B}=(2,-1)}$，求乙的坐标$[\vb v]_{\mathcal C}$。

**为什么想到这么做**：用${P_{\mathcal C\leftarrow\mathcal B}=P_{\mathcal C}^{-1}P_{\mathcal B}}$。二阶矩阵的逆可以直接写出来。

**推导**：$P_{\mathcal C}=\begin{pmatrix}1&1\\1&2\end{pmatrix}$，${ad-bc=1}$，所以

$$
P_{\mathcal C\leftarrow\mathcal B}=\begin{pmatrix}2&-1\\-1&1\end{pmatrix}\begin{pmatrix}1&2\\2&3\end{pmatrix}=\begin{pmatrix}0&1\\1&1\end{pmatrix}.
$$

验算各列，看它们是不是$\vb b_1$、$\vb b_2$在$\mathcal C$下的坐标：

$$
(1,2)=0\,(1,1)+1\,(1,2),\qquad (2,3)=1\,(1,1)+1\,(1,2).
$$

再换算原子的坐标：

$$
[\vb v]_{\mathcal C}=\begin{pmatrix}0&1\\1&1\end{pmatrix}\begin{pmatrix}2\\-1\end{pmatrix}=\begin{pmatrix}-1\\1\end{pmatrix}.
$$

验算：照甲的坐标，${\vb v=2(1,2)-(2,3)=(0,1)}$。照乙的坐标，${-(1,1)+(1,2)=(0,1)}$，是同一个原子。

别的原子也都乘这同一个矩阵。

要是照直觉，填乙的轴在甲那里的坐标，得到的是反方向的$P_{\mathcal B\leftarrow\mathcal C}=\begin{pmatrix}-1&1\\1&0\end{pmatrix}$。拿它去乘$(2,-1)$，得$(-3,2)$。乙照这个坐标去找，${-3(1,1)+2(1,2)=(-1,1)}$，找到的不是这个原子。

### 例 2　多项式按$x-1$展开

在$P_2$里，${\mathcal B=(1,x,x^2)}$，${\mathcal C=\bigl(1,\ x-1,\ (x-1)^2\bigr)}$。求$P_{\mathcal C\leftarrow\mathcal B}$，并求${p=2-x+3x^2}$在$\mathcal C$下的坐标。

**为什么想到这么做**：要求的矩阵，各列是$\mathcal B$的三个多项式在$\mathcal C$下的坐标。把$x$写成$(x-1)+1$，代进去展开就行。

**推导**：三个:term[基]{id="math.linear-algebra.basis"}向量依次写成

$$
\begin{aligned}
1&=1,\\
x&=1+(x-1),\\
x^2&=\bigl((x-1)+1\bigr)^2=1+2(x-1)+(x-1)^2 .
\end{aligned}
$$

把系数依次排成列，再乘${[p]_{\mathcal B}=(2,-1,3)}$：

$$
[p]_{\mathcal C}=\begin{pmatrix}1&1&1\\0&1&2\\0&0&1\end{pmatrix}\begin{pmatrix}2\\-1\\3\end{pmatrix}=\begin{pmatrix}4\\5\\3\end{pmatrix}.
$$

左边的三阶矩阵就是$P_{\mathcal C\leftarrow\mathcal B}$。所以${p=4+5(x-1)+3(x-1)^2}$。

验算：展开得${4+5x-5+3x^2-6x+3=2-x+3x^2}$。

多项式还是那一个，新坐标却把它在${x=1}$附近的样子写在了明面上。$x$很接近$1$时，后两项都很小，多项式的值就很接近$4$。

## 常见误区

- 「:term[基变换矩阵]{id="math.linear-algebra.change-of-basis-matrix"}$P_{\mathcal C\leftarrow\mathcal B}$的各列是新的:term[基]{id="math.linear-algebra.basis"}在旧的基下的坐标。」反了。各列是旧基$\mathcal B$的向量在新基$\mathcal C$下的坐标，所以它把旧坐标换成新坐标。
- 「别的书里从$\mathcal B$到$\mathcal C$的过渡矩阵，就是这里的$P_{\mathcal C\leftarrow\mathcal B}$。」不一定。不少教材取新基在旧基下的坐标作各列，那是这里的$P_{\mathcal B\leftarrow\mathcal C}$。看别的书时，先看清各列是什么。
- 「${[\vb v]_{\mathcal B}=P_{\mathcal B}\vb v}$。」$P_{\mathcal B}$把坐标变成向量，从向量求坐标要乘$P_{\mathcal B}^{-1}$。
- 「换了一组基，向量也就变了。」向量还是那个向量，变的只是描述它的坐标。
- 「${P_{\mathcal C\leftarrow\mathcal B}=P_{\mathcal B}^{-1}P_{\mathcal C}}$。」次序要对。先用$P_{\mathcal B}$把旧坐标变成向量，再用$P_{\mathcal C}^{-1}$变成新坐标，乘积是$P_{\mathcal C}^{-1}P_{\mathcal B}$。
