---
id: math.linear-algebra.spectral-theorem
title: |
  实对称矩阵的谱定理
goal: |
  会用正交矩阵把实对称矩阵对角化，并说明属于不同特征值的特征向量互相正交。
prerequisites: [math.linear-algebra.orthogonal-matrices, math.linear-algebra.complex-eigenvalues]
minutes: 31
summary: |
  实对称矩阵的特征值都是实数，特征向量能取成正交规范基。
status: reviewed
---

## 这一节要回答的问题

设想平面是一块能拉开的橡皮膜，按规则${(x,y)\mapsto(2x+2y,\ 2x+5y)}$拉开。拉开以前，过原点画一个十字，也就是两条互相垂直的直线。

随手画的十字，拉开以后多半就歪了。例如沿坐标轴画一个，拉开以后两条线分别沿$(2,2)$和$(2,5)$的方向，不再垂直。

有没有一个十字，拉开以后两条线都还在原来的位置上？对这个规则，有。换成规则${(x,y)\mapsto(4x+y,\ 2x+3y)}$，就没有。两个规则都只有四个数，怎样一眼看出有没有？

一条线留在原来的位置上，就是说它沿着:term[特征向量]{id="math.linear-algebra.eigenvector"}（eigenvector）。所以问的是：什么样的矩阵，能取一组互相垂直的特征向量当坐标轴？[复特征值与旋转](lesson:math.linear-algebra.complex-eigenvalues)里，转$90^\circ$的:term[旋转矩阵]{id="math.linear-algebra.rotation-matrix"}（rotation matrix）不行，它连实数的:term[特征值]{id="math.linear-algebra.eigenvalue"}（eigenvalue）都没有。

## 讲解

### 对称矩阵的特征值是实数

第一个规则的矩阵$\begin{pmatrix}2&2\\2&5\end{pmatrix}$是:term[对称矩阵]{id="math.linear-algebra.symmetric-matrix"}（symmetric matrix）。来自几何、物理的很多矩阵也是对称的。对称矩阵在:term[点积]{id="math.linear-algebra.dot-product"}（dot product）里有一个好性质。先把点积写成:term[转置]{id="math.linear-algebra.transpose"}（transpose）相乘，

$$
A\vb x\cdot\vb y=(A\vb x)\T\vb y=\vb x\T A\T\vb y=\vb x\cdot A\T\vb y .
$$

所以${A\T=A}$时，对任何两个向量，都有${A\vb x\cdot\vb y=\vb x\cdot A\vb y}$。读法：$A$可以从点积的一边挪到另一边。

反过来也对。取${\vb x=\vb e_j}$、${\vb y=\vb e_i}$，这个等式就是${a_{ij}=a_{ji}}$。下面几条结论，靠的都是这一点。

::anchor{id="thm-real-eigenvalues"}
**:term[特征值]{id="math.linear-algebra.eigenvalue"}是实数**　实对称矩阵的特征值都是实数，属于每个特征值的:term[特征向量]{id="math.linear-algebra.eigenvector"}都可以取成实向量。

读法：就算到复数范围里去找，也找不出不是实数的特征值。转$90^\circ$的矩阵，特征值是$\pm i$，这种事不会出现在实对称矩阵上。

:::proof
**证明思路**：在复数范围里，设${A\vb v=\lambda\vb v}$，${\vb v\ne\vb 0}$。$\vb v$的各:term[分量]{id="math.linear-algebra.component"}（component）取共轭，得到$\bar{\vb v}$。考虑数${c=\bar{\vb v}\T A\vb v}$，用两种办法看它。

先取共轭。$A$的元素都是实数，取共轭不变，所以${\bar c=\vb v\T A\bar{\vb v}}$。

再取转置。$c$是$1\times1$矩阵，转置以后不变，而${A\T=A}$，所以

$$
c=(\bar{\vb v}\T A\vb v)\T=\vb v\T A\T\bar{\vb v}=\vb v\T A\bar{\vb v}=\bar c .
$$

于是$c$是实数。另一方面，

$$
c=\lambda\,\bar{\vb v}\T\vb v=\lambda\bigl(|v_1|^2+\dots+|v_n|^2\bigr).
$$

括号里是正数，所以$\lambda$是实数。

这时$A-\lambda I$是实矩阵，又不:term[可逆]{id="math.linear-algebra.invertible"}（invertible）。它的:term[零空间]{id="math.linear-algebra.null-space"}（null space）里有非零的实向量，就是实的特征向量。
:::

::anchor{id="thm-orthogonal-eigenvectors"}
**不同特征值的特征向量:term[正交]{id="math.linear-algebra.orthogonal"}（orthogonal）**　设$A$是实对称矩阵，实向量$\vb x$、$\vb y$满足${A\vb x=\lambda_1\vb x}$，${A\vb y=\lambda_2\vb y}$，${\lambda_1\ne\lambda_2}$，则${\vb x\cdot\vb y=0}$。

读法：特征值不同，特征向量就自动互相垂直，不用去凑。

:::proof
**证明思路**：把$A$从点积的一边挪到另一边，

$$
\lambda_1\,\vb x\cdot\vb y=A\vb x\cdot\vb y=\vb x\cdot A\vb y=\lambda_2\,\vb x\cdot\vb y .
$$

所以${(\lambda_1-\lambda_2)\,\vb x\cdot\vb y=0}$。因为${\lambda_1\ne\lambda_2}$，只能${\vb x\cdot\vb y=0}$。
:::

### 谱定理

::anchor{id="thm-spectral"}
**:term[谱定理]{id="math.linear-algebra.spectral-theorem"}（spectral theorem）**　设$A$是$n$阶:term[实对称矩阵]{id="math.linear-algebra.symmetric-matrix"}。则$\R^n$有一组由$A$的:term[特征向量]{id="math.linear-algebra.eigenvector"}组成的:term[正交规范基]{id="math.linear-algebra.orthonormal-basis"}（orthonormal basis）；也就是说，有:term[正交矩阵]{id="math.linear-algebra.orthogonal-matrix"}（orthogonal matrix）$Q$和:term[实对角矩阵]{id="math.linear-algebra.diagonal-matrix"}（diagonal matrix）$D$，使${A=QDQ\T}$。反过来，能这样写的矩阵一定对称。

读法：每个实对称矩阵，都能挑出$n$个互相垂直的方向，它在每个方向上只是乘一个数。能这样做的实矩阵，也只有对称的。

:::proof
**证明思路**：对$n$归纳，一次剥掉一个方向。${n=1}$时，$A$就是一个数，结论成立。

设${n\ge2}$。:term[特征多项式]{id="math.linear-algebra.characteristic-polynomial"}（characteristic polynomial）在复数范围里总有根。由[特征值是实数](lesson:math.linear-algebra.spectral-theorem#thm-real-eigenvalues)，这个根是实数，记作$\lambda_1$。

取属于$\lambda_1$的实的单位特征向量$\vb q_1$。它的:term[正交补]{id="math.linear-algebra.orthogonal-complement"}（orthogonal complement）记作$W$，是${n-1}$维的。

$A$把$W$送回$W$。因为${\vb x\in W}$时，

$$
A\vb x\cdot\vb q_1=\vb x\cdot A\vb q_1=\lambda_1\,\vb x\cdot\vb q_1=0 .
$$

在$W$里取一组正交规范基$\vb w_2,\dots,\vb w_n$，用这组基下的坐标来写$W$里的向量。这时$A$的作用就是乘一个${n-1}$阶矩阵$B$，它的元素是

$$
b_{ij}=A\vb w_j\cdot\vb w_i=\vb w_j\cdot A\vb w_i=b_{ji}.
$$

所以$B$也是实对称矩阵。由:term[归纳假设]{id="math.logic-sets.induction-hypothesis"}（induction hypothesis），$B$有一组由特征向量组成的正交规范基。把它们当坐标，换回$W$里的向量，每个就都是$A$的特征向量。

坐标用的是正交规范基，向量的点积就等于坐标的点积。所以换回来的向量仍是正交规范的，是$W$的一组正交规范基。添上$\vb q_1$，就是$\R^n$的。

把这组基排成$Q$的各列，对应的特征值排成$D$，就有${A=QDQ^{-1}=QDQ\T}$。

反过来，${(QDQ\T)\T=QD\T Q\T=QDQ\T}$，所以能这样写的矩阵对称。
:::

由[对角化就是找够特征向量](lesson:math.linear-algebra.diagonalization#thm-diagonalizable)，$Q$的各列是特征向量。$D$的主对角元（diagonal entries）依次是对应的特征值。

和一般的:term[对角化]{id="math.linear-algebra.diagonalization"}（diagonalization）比，这里多了两件事。一是一定做得到，二是$Q^{-1}$不用另求，就是$Q\T$。特征值都是实数，所以还可以按大小排成${\lambda_1\le\lambda_2\le\dots\le\lambda_n}$。

::anchor{id="def-spectral-decomposition"}
设$A$是实对称矩阵，${A=QDQ\T}$，$Q$的各列是$\vb q_1,\dots,\vb q_n$，$D$的主对角元是$\lambda_1,\dots,\lambda_n$。按列乘开，得${A=\lambda_1\vb q_1\vb q_1\T+\dots+\lambda_n\vb q_n\vb q_n\T}$，叫作$A$的:term[谱分解]{id="math.linear-algebra.spectral-decomposition"}（spectral decomposition）。

读法：$A$作用在一个向量上，分三步。先把向量分解到$n$个互相垂直的方向上。每个方向各乘对应的特征值。最后再加起来。

为什么这样定义：每一项里的$\vb q_i\vb q_i\T$有明白的意思。它作用在$\vb x$上，得

$$
\vb q_i\vb q_i\T\vb x=(\vb q_i\cdot\vb x)\vb q_i ,
$$

正是$\vb x$在$\vb q_i$上的:term[投影]{id="math.linear-algebra.projection"}（projection）。

边界情况：有重复的特征值时，属于它的特征向量连同$\vb 0$组成一个:term[子空间]{id="math.linear-algebra.subspace"}（subspace）。里面的正交规范基可以任意取，$Q$就有很多种。可是属于这个特征值的各个$\vb q_i\vb q_i\T$加起来，总是同一个矩阵。它就是往这个子空间上的投影，和基怎样取无关。

### 怎样求$Q$

不同:term[特征值]{id="math.linear-algebra.eigenvalue"}的:term[特征空间]{id="math.linear-algebra.eigenspace"}（eigenspace）已经互相:term[正交]{id="math.linear-algebra.orthogonal"}，见[前面的定理](lesson:math.linear-algebra.spectral-theorem#thm-orthogonal-eigenvectors)。要花工夫的，只是每个特征空间内部。

1. 求出全部特征值。
2. 对每个特征值，求特征空间的一组:term[基]{id="math.linear-algebra.basis"}（basis）。
3. 在每个特征空间里做:term[施密特正交化]{id="math.linear-algebra.gram-schmidt"}（Gram-Schmidt process，见[正交规范基与施密特正交化](lesson:math.linear-algebra.gram-schmidt#thm-gram-schmidt)），再单位化。特征空间是一维的，只要单位化。
4. 把得到的向量合起来，作$Q$的各列。

例 2 里要用到第 3 步的正交化。

## 几何图像

:::anim{component="linear-map-2d"}
matrix: [[3, b], [b, 1]]
range: { x: [-4.5, 4.5], y: [-4.5, 4.5] }
show: [grid, circle, eigen]
sliders:
  - name: b
    min: -1.5
    max: 1.5
    step: 0.25
    default: 1
    label: |
      $b$
:::

动画作用的是:term[实对称矩阵]{id="math.linear-algebra.symmetric-matrix"}$\begin{pmatrix}3&b\\b&1\end{pmatrix}$，虚线是它的:term[特征向量]{id="math.linear-algebra.eigenvector"}所在的直线。拖动$b$，两条虚线跟着转，却总是互相垂直。${b=0}$时，它们就是两条坐标轴。

单位圆变成椭圆，两条轴就在虚线上。滑块的范围里，两个:term[特征值]{id="math.linear-algebra.eigenvalue"}都是正数，两个半轴的:term[长度]{id="math.linear-algebra.length"}（length）就是这两个特征值。这正是:term[谱定理]{id="math.linear-algebra.spectral-theorem"}说的：换到沿虚线的坐标里，矩阵只是沿两条轴各自伸缩。

动画途中的矩阵$(1-s)I+sA$也是对称矩阵，$A$的特征向量也是它的特征向量。所以图形一路都是轴沿虚线的椭圆。

## 例题

### 例 1　二阶矩阵

把$A=\begin{pmatrix}2&2\\2&5\end{pmatrix}$写成${A=QDQ\T}$，$Q$是:term[正交矩阵]{id="math.linear-algebra.orthogonal-matrix"}。

**为什么想到这么做**：$A$对称，由:term[谱定理]{id="math.linear-algebra.spectral-theorem"}一定办得到。两个:term[特征值]{id="math.linear-algebra.eigenvalue"}不同时，:term[特征向量]{id="math.linear-algebra.eigenvector"}自动:term[正交]{id="math.linear-algebra.orthogonal"}，只要各自单位化。

**推导**：${\tr A=7}$，${\det A=6}$，特征值是 1 和 6。

- 特征值 1：$A-I=\begin{pmatrix}1&2\\2&4\end{pmatrix}$，特征向量取$(2,-1)$。
- 特征值 6：$A-6I=\begin{pmatrix}-4&2\\2&-1\end{pmatrix}$，特征向量取$(1,2)$。

两者的:term[点积]{id="math.linear-algebra.dot-product"}是${2-2=0}$，果然垂直。它们的长度都是$\sqrt5$，单位化以后排成两列，

$$
Q=\frac1{\sqrt5}\begin{pmatrix}2&1\\-1&2\end{pmatrix},\qquad D=\begin{pmatrix}1&0\\0&6\end{pmatrix},\qquad A=QDQ\T .
$$

${\det Q=1}$，所以$Q$是:term[旋转矩阵]{id="math.linear-algebra.rotation-matrix"}。把坐标轴转到沿特征向量的方向，$A$只是把两个坐标分别乘以 1 和 6。

开头的问题就有了答案。第一个规则的矩阵就是$A$，沿$(2,-1)$和$(1,2)$画的十字，拉开以后还在原来的位置上。

第二个规则的矩阵是$\begin{pmatrix}4&1\\2&3\end{pmatrix}$。要是有这样的十字，由谱定理的后一半，矩阵就该是对称的。它不对称，所以没有。一眼要看的，就是右上角和左下角的两个数等不等。

### 例 2　有重复特征值的三阶矩阵

[特征值与特征向量](lesson:math.linear-algebra.eigenvalues)例 2 的$A=\begin{pmatrix}2&1&1\\1&2&1\\1&1&2\end{pmatrix}$，:term[特征值]{id="math.linear-algebra.eigenvalue"}是 4、1、1。求:term[正交矩阵]{id="math.linear-algebra.orthogonal-matrix"}$Q$，使${A=QDQ\T}$。

**为什么想到这么做**：属于 1 的:term[特征空间]{id="math.linear-algebra.eigenspace"}是二维的。随手取的两个:term[特征向量]{id="math.linear-algebra.eigenvector"}一般不:term[正交]{id="math.linear-algebra.orthogonal"}，要在里面做:term[施密特正交化]{id="math.linear-algebra.gram-schmidt"}。

**推导**：属于 4 的特征向量是$(1,1,1)$。$A-I$的每一行都是$(1,1,1)$，所以属于 1 的特征空间是平面${x+y+z=0}$。取:term[基]{id="math.linear-algebra.basis"}$(1,-1,0)$、$(1,0,-1)$，它们的:term[点积]{id="math.linear-algebra.dot-product"}是 1，不正交。

做施密特正交化，从第二个里减去它在第一个上的:term[投影]{id="math.linear-algebra.projection"}：

$$
(1,0,-1)-\frac12(1,-1,0)=\Bigl(\frac12,\frac12,-1\Bigr).
$$

放大到 2 倍，取$(1,1,-2)$。现在$(1,1,1)$、$(1,-1,0)$、$(1,1,-2)$两两正交。单位化，就是依次除以$\sqrt3$、$\sqrt2$、$\sqrt6$。排成$Q$的各列，

$$
Q=\begin{pmatrix}\frac1{\sqrt3}&\frac1{\sqrt2}&\frac1{\sqrt6}\\\frac1{\sqrt3}&-\frac1{\sqrt2}&\frac1{\sqrt6}\\\frac1{\sqrt3}&0&-\frac2{\sqrt6}\end{pmatrix},\qquad D=\begin{pmatrix}4&0&0\\0&1&0\\0&0&1\end{pmatrix}.
$$

这个矩阵沿$(1,1,1)$拉长到 4 倍，和它垂直的平面整个不动。平面里的两条轴怎样摆都行，只要互相垂直。

## 常见误区

- 「:term[对称矩阵]{id="math.linear-algebra.symmetric-matrix"}的任意两个:term[特征向量]{id="math.linear-algebra.eigenvector"}都:term[正交]{id="math.linear-algebra.orthogonal"}。」属于不同:term[特征值]{id="math.linear-algebra.eigenvalue"}的才一定正交。例 2 里$(1,-1,0)$、$(1,0,-1)$都属于 1，就不正交，要另取。
- 「能:term[对角化]{id="math.linear-algebra.diagonalization"}的实矩阵，都能用:term[正交矩阵]{id="math.linear-algebra.orthogonal-matrix"}对角化。」能用正交矩阵对角化的只有对称矩阵。开头第二个规则的矩阵能对角化，特征向量是$(1,-2)$、$(1,1)$和它们的倍数，这两个方向不正交。
- 「只要矩阵对称，特征值就是实数，复矩阵也一样。」定理的条件是实对称，元素是复数的对称矩阵不在内。$\begin{pmatrix}0&i\\i&0\end{pmatrix}$等于自己的:term[转置]{id="math.linear-algebra.transpose"}，特征值却是$\pm i$。复矩阵该换成什么条件，见[复内积空间、厄米矩阵与酉矩阵](lesson:math.linear-algebra.hermitian-unitary)。
- 「:term[谱定理]{id="math.linear-algebra.spectral-theorem"}里的$Q$是唯一的。」各列可以换号，也可以连同$D$的主对角元一起换次序。重复特征值的:term[特征空间]{id="math.linear-algebra.eigenspace"}里，正交规范基也能任意换。唯一的是:term[谱分解]{id="math.linear-algebra.spectral-decomposition"}里每个特征值对应的那部分。
