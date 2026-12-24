---
id: math.linear-algebra.complex-eigenvalues
title: |
  复特征值与旋转
goal: |
  会求实矩阵的复特征值，并把对应的变换看成旋转加伸缩。
prerequisites: [math.linear-algebra.diagonalization, math.complex-analysis.complex-numbers]
minutes: 26
summary: |
  实矩阵的复特征值成对出现；二阶时换到实基，就是旋转加伸缩。
status: reviewed
---

## 这一节要回答的问题

按规则${(x,y)\mapsto(x-2y,\ x-y)}$，反复移动平面上的点。从$(1,0)$出发，依次到

$$
(1,0)\to(1,1)\to(-1,0)\to(-1,-1)\to(1,0),
$$

四步回到原处。换成从$(3,1)$出发，又是四步回来：

$$
(3,1)\to(1,2)\to(-3,-1)\to(-1,-2)\to(3,1).
$$

四步一圈，很像每步转$90^\circ$。可它不是旋转：点离原点忽远忽近，第一条路上的距离就在$1$和$\sqrt2$之间来回变。明明不是旋转，为什么原点以外的每个点，都恰好四步转一圈回来？

## 讲解

### 复特征值成对出现

[特征值与特征向量](lesson:math.linear-algebra.eigenvalues)那一节，只找实数的:term[特征值]{id="math.linear-algebra.eigenvalue"}（eigenvalue）。逆时针转$90^\circ$的:term[旋转矩阵]{id="math.linear-algebra.rotation-matrix"}（rotation matrix）$\begin{pmatrix}0&-1\\1&0\end{pmatrix}$，就一个也没有。它的:term[特征多项式]{id="math.linear-algebra.characteristic-polynomial"}（characteristic polynomial）是$\lambda^2+1$，根是$\pm i$。现在把这样的根也算进来。

::anchor{id="def-complex-eigenvalue"}
设$A$是$n$阶:term[方阵]{id="math.linear-algebra.square-matrix"}（square matrix）。如果复数$\lambda$和不为$\vb 0$、:term[分量]{id="math.linear-algebra.component"}（component）是复数的向量$\vb v$满足$A\vb v=\lambda\vb v$，仍说$\lambda$是$A$的特征值，$\vb v$是$A$属于$\lambda$的:term[特征向量]{id="math.linear-algebra.eigenvector"}（eigenvector）。

读法：等式和原来一字不差，只是数和分量都放宽到了复数。实数也是复数，所以原来的特征值仍然是特征值。

为什么这样定义：在复数范围内，特征多项式总有根。这是代数基本定理（fundamental theorem of algebra），这里不证。所以放宽以后，每个方阵都有特征值。

求法也不变。先解${\det(A-\lambda I)=0}$，再解${(A-\lambda I)\vb x=\vb 0}$。消元、算行列式只用到数的加减乘除，换成复数照样做。

下面说一个矩阵「有复特征值」，是说它有不为实数的特征值。例如$A=\begin{pmatrix}1&-1\\1&1\end{pmatrix}$，特征多项式${\lambda^2-2\lambda+2}$的根是$1\pm i$。

- ${\lambda=1+i}$时，$A-\lambda I$的第一行是$(-i,-1)$。所以${x_2=-ix_1}$，特征向量取$(1,-i)$。
- ${\lambda=1-i}$时，同样得到$(1,i)$。

两个特征值互为共轭（complex conjugate）。两个特征向量，各分量也互为共轭。这不是碰巧。

::anchor{id="thm-conjugate-pairs"}
**复特征值成对出现**　设$A$是实矩阵。若复数$\lambda$是$A$的特征值，$\vb v$是属于它的特征向量，则共轭$\bar\lambda$也是$A$的特征值，$\bar{\vb v}$（各分量取共轭）是属于$\bar\lambda$的特征向量。

读法：求出一个复特征值，它的共轭就也是一个，不用再算。特征向量也一样，取共轭就行。

:::proof
**证明思路**：$A$的元素都是实数，取共轭不变。和、积的共轭，等于共轭的和、积。所以

$$
A\bar{\vb v}=\overline{A\vb v}=\overline{\lambda\vb v}=\bar\lambda\bar{\vb v} .
$$

又${\bar{\vb v}\ne\vb 0}$，所以它是特征向量。
:::

边界情况：

- $\lambda$是实数时，$\bar\lambda$就是它自己，不多出一个来。
- $A$的元素不全是实数时，结论不一定成立。一阶矩阵$(i)$的特征值只有$i$，没有$-i$。

### 在实基下：旋转加伸缩

先看复数的乘法。把${x+iy}$看成平面上的点$(x,y)$。乘以$a+bi$，就是

$$
(x,y)\mapsto(ax-by,\ bx+ay),
$$

矩阵是$\begin{pmatrix}a&-b\\b&a\end{pmatrix}$。设$a+bi$不是零，写成${r(\cos\theta+i\sin\theta)}$，其中${r=\sqrt{a^2+b^2}}$。这个矩阵就是

$$
\begin{pmatrix}a&-b\\b&a\end{pmatrix}=r\begin{pmatrix}\cos\theta&-\sin\theta\\\sin\theta&\cos\theta\end{pmatrix}.
$$

所以它先逆时针转$\theta$，再把每个向量变成原来的$r$倍。这正是[复数乘法是旋转加伸缩](lesson:math.complex-analysis.complex-numbers#thm-multiplication)。它的:term[特征值]{id="math.linear-algebra.eigenvalue"}是$a\pm bi$。

一般的二阶实矩阵不是这个样子。只要它有复特征值，换一组:term[基]{id="math.linear-algebra.basis"}（basis）就能变成这样。

::anchor{id="thm-rotation-scaling"}
**旋转加伸缩**　设二阶实矩阵$A$有特征值$\lambda=a+bi$，$b\ne0$，属于它的:term[特征向量]{id="math.linear-algebra.eigenvector"}是$\vb v=\vb x+i\vb y$，$\vb x$、$\vb y$是实向量。则$\vb y$、$\vb x$:term[线性无关]{id="math.linear-algebra.linearly-independent"}（linearly independent）；以它们为两列的$P=(\vb y\ \ \vb x)$:term[可逆]{id="math.linear-algebra.invertible"}（invertible），并且$P^{-1}AP=\begin{pmatrix}a&-b\\b&a\end{pmatrix}$。

读法：把一个复的特征向量拆成实部和虚部，就得到两个实向量。拿它们当基，$A$就是先转一个角，再伸缩。

:::proof
**证明思路**：比较${A(\vb x+i\vb y)=(a+bi)(\vb x+i\vb y)}$两边的实部和虚部，得

$$
\begin{aligned}
A\vb x&=a\vb x-b\vb y,\\
A\vb y&=b\vb x+a\vb y .
\end{aligned}
$$

先看线性无关。假如$\vb y$、$\vb x$:term[线性相关]{id="math.linear-algebra.linearly-dependent"}（linearly dependent），它们就都是某个不为零的实向量$\vb u$的倍数。于是$\vb v$是$\vb u$的复数倍，约去这个倍数，得${A\vb u=\lambda\vb u}$。左边是实向量，$\lambda$就只能是实数，和${b\ne0}$矛盾。

再看矩阵，取$(\vb y,\vb x)$作基。由上面两式，$A\vb y$的坐标是$(a,b)$。同样，$A\vb x$的坐标是$(-b,a)$。它们就是$P^{-1}AP$的两列，见[换基时算子的矩阵怎样变](lesson:math.linear-algebra.similarity#thm-change-operator)。
:::

所以转多少、伸缩几倍，都写在特征值里。特征值的模（modulus）是伸缩的倍数$r$，辐角（argument）是转的角度$\theta$。

两列的次序不能颠倒。排成$(\vb x\ \ \vb y)$，得到的是$\begin{pmatrix}a&b\\-b&a\end{pmatrix}$，转的方向就反了。

边界情况：光看特征值，定不出往哪边转。顺时针转$45^\circ$和逆时针转$45^\circ$，特征值都是$\cos45^\circ\pm i\sin45^\circ$。定理里的$\theta$，是在$\vb y$、$\vb x$这组基的坐标里量的。

$P$把圆变成椭圆，也可能还是圆。所以在原来的坐标里，看到的往往不是规规矩矩的旋转。例 2 就是这样，点沿着椭圆一步一步地转。一般的$r$会怎样，留给第 7 题。

## 几何图像

:::anim{component="linear-map-2d"}
matrix: [[a, -b], [b, a]]
range: { x: [-3, 3], y: [-3, 3] }
show: [grid, basis, circle]
sliders:
  - name: a
    min: -1.5
    max: 1.5
    step: 0.25
    default: 1
    label: |
      $a$
  - name: b
    min: -1.5
    max: 1.5
    step: 0.25
    default: 1
    label: |
      $b$
:::

动画作用的是$\begin{pmatrix}a&-b\\b&a\end{pmatrix}$，它的:term[特征值]{id="math.linear-algebra.eigenvalue"}是$a\pm bi$。先看${b\ne0}$的情形，比较开头和结尾：

- 网格转了$\theta$。
- 单位圆变成半径为${r=\sqrt{a^2+b^2}}$的圆。
- 两个:term[基]{id="math.linear-algebra.basis"}向量的:term[像]{id="math.linear-algebra.image"}（image）仍然一样长，互相垂直。

途中的矩阵也是这种形状，只是$a$、$b$换成了别的数，所以格子一直是正方形。转角和倍数不是均匀变的。默认的${a=b=1}$，图形一边转一边变大。${a<1}$时，图形一开始会先缩小。

把$b$拖到零，特征值就是实数$a$，矩阵是$aI$：

- ${a>0}$时只伸缩，不转动。
- ${a<0}$时，每个向量还要反向，相当于转半圈。
- ${a=0}$时，整个平面压到原点，谈不上转角。

## 例题

### 例 1　旋转$45^\circ$再伸缩

求$A=\begin{pmatrix}1&-1\\1&1\end{pmatrix}$的:term[特征值]{id="math.linear-algebra.eigenvalue"}，并说明这个变换是哪个旋转加哪个伸缩。

**为什么想到这么做**：$A$已经是$\begin{pmatrix}a&-b\\b&a\end{pmatrix}$的样子，${a=b=1}$。直接把$1+i$写成三角形式就行。

**推导**：特征值是$1\pm i$，讲解里算过。$1+i$的模是$\sqrt2$，辐角是$45^\circ$，所以

$$
A=\sqrt2\begin{pmatrix}\cos45^\circ&-\sin45^\circ\\\sin45^\circ&\cos45^\circ\end{pmatrix}.
$$

它逆时针转$45^\circ$，再把每个向量变成原来的$\sqrt2$倍。

反复作用也看得清楚。作用 8 次，正好转满一圈，长度变成${(\sqrt2)^8=16}$倍，所以${A^8=16I}$，不用一次一次地乘。

### 例 2　斜着的旋转

开头的规则，矩阵是$A=\begin{pmatrix}1&-2\\1&-1\end{pmatrix}$。求它的:term[特征值]{id="math.linear-algebra.eigenvalue"}。找一组:term[实基]{id="math.linear-algebra.basis"}，使$A$在这组基下是旋转加伸缩。再说明反复作用$A$时，点怎样运动。

**为什么想到这么做**：:term[迹]{id="math.linear-algebra.trace"}（trace）是$0$，:term[行列式]{id="math.linear-algebra.determinant"}（determinant）是$1$。所以:term[特征多项式]{id="math.linear-algebra.characteristic-polynomial"}是$\lambda^2+1$，特征值是$\pm i$。取属于$i$的:term[特征向量]{id="math.linear-algebra.eigenvector"}，把实部、虚部按定理排成$P$。

**推导**：$A-iI$的第二行是$(1,-1-i)$，给出${x_1=(1+i)x_2}$。特征向量取

$$
(1+i,\ 1)=(1,1)+i(1,0),
$$

所以${\vb x=(1,1)}$，${\vb y=(1,0)}$。于是

$$
P=(\vb y\ \ \vb x)=\begin{pmatrix}1&1\\0&1\end{pmatrix},\qquad P^{-1}AP=\begin{pmatrix}0&-1\\1&0\end{pmatrix}.
$$

在这组基下，$A$就是逆时针转$90^\circ$，${r=1}$，不伸也不缩。验算：${A\vb y=(1,1)=\vb x}$，${A\vb x=(-1,0)=-\vb y}$。

开头的问题就有了答案。转四次$90^\circ$是一整圈，所以${A^4=I}$，每个点都四步回到原处。只转一次、两次、三次，都不满一圈，原点以外的点就回不来。

忽远忽近，是因为这组基是斜的。点$(x_1,x_2)$在这组基下写成${(x_1-x_2)\vb y+x_2\vb x}$。每一步只把两个坐标转$90^\circ$，它们的平方和

$$
(x_1-x_2)^2+x_2^2
$$

不变。让它等于一个正数，就是一个绕着原点的椭圆。除了原点，每个点都待在自己的那个椭圆上，每次走四分之一圈。

## 常见误区

- 「实矩阵的:term[特征向量]{id="math.linear-algebra.eigenvector"}都可以取成实向量。」属于$1+i$这类复数的特征向量不行，它的:term[分量]{id="math.linear-algebra.component"}不能全是实数。要是取了实向量$\vb u$，${A\vb u=\lambda\vb u}$的左边是实向量，$\lambda$就成了实数。
- 「:term[特征值]{id="math.linear-algebra.eigenvalue"}$a+bi$的实部是伸缩的倍数，虚部是转的角度。」倍数是模，角度是辐角。例 1 里实部、虚部都是$1$，倍数却是$\sqrt2$，角度是$45^\circ$。
- 「有复特征值的二阶实矩阵，就是:term[旋转矩阵]{id="math.linear-algebra.rotation-matrix"}。」例 1 的$A$还要伸缩。例 2 的$A$不伸缩，也要换到合适的:term[基]{id="math.linear-algebra.basis"}下才是旋转。在原来的坐标里，它把$(1,0)$变成$(1,1)$，长度就变了。
