---
id: math.linear-algebra.gram-schmidt
title: |
  正交规范基与施密特正交化
goal: |
  会用施密特正交化把一组基变成正交规范基，并写出相应的$QR$分解。
prerequisites: [math.linear-algebra.orthogonal-projection, math.linear-algebra.matrices]
minutes: 38
summary: |
  把基向量逐个减去前面的投影再单位化，就得到正交规范基。
status: reviewed
---

## 这一节要回答的问题

把手机放着不动。里面的加速度计给出竖直向上的方向，磁力计给出地磁场的方向。两个读数都按手机自己的三条边来写。只看方向，单位随便取，例如

$$
\vb a_1=(0,3,4),\qquad\vb a_2=(5,-2,-11).
$$

指南针要的，是竖直向上和水平朝北这两个互相垂直的方向。可这两个读数并不垂直，:term[点积]{id="math.linear-algebra.dot-product"}（dot product）是$-50$。在北半球，地磁场一边指北，一边斜着插进地里。没有哪个传感器直接给出水平朝北的方向，怎样把它算出来？

## 讲解

### 正交规范基

站在地面上，「上、北、东」三个方向两两垂直，都用米来量，单位就一样长。$\R^3$里的:term[标准基向量]{id="math.linear-algebra.standard-basis-vector"}（standard basis vectors）也是这样。把这两个要求写下来，对函数这样的向量也说得通。

::anchor{id="def-orthonormal-basis"}
设$V$是:term[内积空间]{id="math.linear-algebra.inner-product-space"}（inner product space）。一组向量两两:term[正交]{id="math.linear-algebra.orthogonal"}（orthogonal）、:term[范数]{id="math.linear-algebra.norm"}（norm）都是$1$时，说它们是正交规范的（orthonormal）。由两两正交的非零向量组成的:term[基]{id="math.linear-algebra.basis"}（basis）叫作:term[正交基]{id="math.linear-algebra.orthogonal-basis"}（orthogonal basis），正交规范的基叫作:term[正交规范基]{id="math.linear-algebra.orthonormal-basis"}（orthonormal basis）。

读法：正交说的是坐标轴互相垂直。规范说的是每条轴上的单位长度都是 1。

为什么这样定义：有两件事会因此变简单。

- 求:term[正交投影]{id="math.linear-algebra.orthogonal-projection"}（orthogonal projection）。由[投影的求法](lesson:math.linear-algebra.orthogonal-projection#thm-projection-exists)，基两两正交时，只要分别算、再相加，不用解方程组。
- 算:term[内积]{id="math.linear-algebra.inner-product"}（inner product）。[点积、长度与夹角](lesson:math.linear-algebra.dot-product)第 7 题里，坐标轴斜着，或者单位长度不同，「对应分量相乘再相加」算出的就不是:term[点积]{id="math.linear-algebra.dot-product"}。两个要求都满足，就没有这个毛病，见下面求坐标的定理。

正交基的每个向量除以自己的范数，就成了正交规范基。两者只差这一步。

边界情况：

- $\bigl(\frac35,\frac45\bigr)$、$\bigl(-\frac45,\frac35\bigr)$也是$\R^2$的正交规范基。$\R^2$的正交规范基远不止标准基这一组。
- $\vb 0$和每个向量都正交，可是基里不能有$\vb 0$。所以只说两两正交还不够，要写明向量都不是$\vb 0$。

::anchor{id="thm-orthogonal-independent"}
**正交的非零向量:term[线性无关]{id="math.linear-algebra.linearly-independent"}（linearly independent）**　两两正交、都不为$\vb 0$的向量$\vb u_1,\dots,\vb u_k$线性无关。

读法：每个向量都和别的垂直，就没有哪一个能由别的拼出来。

:::proof
**证明思路**：设${c_1\vb u_1+\dots+c_k\vb u_k=\vb 0}$。两边和$\vb u_j$作内积，其余各项都是$0$，剩下

$$
c_j\|\vb u_j\|^2=0 .
$$

${\vb u_j\ne\vb 0}$，所以${\|\vb u_j\|\ne0}$，只能${c_j=0}$。每个$j$都这样做一遍，系数就全是$0$。
:::

::anchor{id="thm-orthonormal-coordinates"}
**正交规范基下的坐标**　设$\vb q_1,\dots,\vb q_n$是$V$的正交规范基。则每个$\vb v=\langle\vb v,\vb q_1\rangle\vb q_1+\dots+\langle\vb v,\vb q_n\rangle\vb q_n$；若$\vb v$、$\vb w$的坐标是$(a_1,\dots,a_n)$、$(b_1,\dots,b_n)$，则$\langle\vb v,\vb w\rangle=a_1b_1+\dots+a_nb_n$，$\|\vb v\|^2=a_1^2+\dots+a_n^2$。

读法：第$i$个坐标，就是向量和第$i$个基向量的内积。有了坐标，内积、范数都照$\R^n$里的点积、长度来算。

:::proof
**证明思路**：$\vb q_1,\dots,\vb q_n$是基，所以${\vb v=\sum a_i\vb q_i}$。两边和$\vb q_j$作内积，只剩一项，得${a_j=\langle\vb v,\vb q_j\rangle}$。

再设${\vb w=\sum b_j\vb q_j}$，按线性展开，

$$
\langle\vb v,\vb w\rangle=\sum_i\sum_ja_ib_j\langle\vb q_i,\vb q_j\rangle .
$$

下标不同的项都是$0$，下标都是$i$的那一项是$a_ib_i$。取${\vb w=\vb v}$，就得到范数的式子。
:::

所以在正交规范基下，求坐标不用解方程组。函数空间里也有同样的式子，只是要有无穷多项，见[贝塞尔不等式与帕塞瓦尔等式](lesson:math.analysis.parseval)。

### 施密特正交化

先用手机的两个读数试一次。竖直向上的方向是现成的，就取$\vb a_1$。

地磁场$\vb a_2$可以分成竖直、水平两部分。竖直的那部分，就是$\vb a_2$在$\vb a_1$上的:term[投影]{id="math.linear-algebra.projection"}（projection）。减去它，剩下的$\vb u_2$就是水平的：

$$
\begin{aligned}
\frac{\vb a_2\cdot\vb a_1}{\vb a_1\cdot\vb a_1}\vb a_1&=\frac{-50}{25}(0,3,4)=(0,-6,-8),\\
\vb u_2&=(5,-2,-11)-(0,-6,-8)=(5,4,-3).
\end{aligned}
$$

验算：${\vb u_2\cdot\vb a_1=12-12=0}$。这就回答了开头的问题：在手机自己的坐标里，水平朝北的方向是$(5,4,-3)$。这里说的北，是地磁的北。

投影前面的系数是$-2$。负号说明地磁场的竖直部分朝下，正是插进地里的那一部分。

两个方向各除以自己的:term[长度]{id="math.linear-algebra.length"}（length），就是:term[正交规范]{id="math.linear-algebra.orthonormal-basis"}的一对。再找一个和它们都垂直的:term[单位向量]{id="math.linear-algebra.unit-vector"}（unit vector），在两个相反的方向里选对一个，东也就有了。

向量多了，办法不变。[正交补与正交投影](lesson:math.linear-algebra.orthogonal-projection#def-orthogonal-projection)里说过，向量减去它在一个:term[子空间]{id="math.linear-algebra.subspace"}（subspace）上的:term[正交投影]{id="math.linear-algebra.orthogonal-projection"}，剩下的和这个子空间:term[正交]{id="math.linear-algebra.orthogonal"}。把向量一个一个取来。前面的向量:term[生成]{id="math.linear-algebra.span"}（span）一个子空间，每次就减去在它上面的投影。

::anchor{id="thm-gram-schmidt"}
**:term[施密特正交化]{id="math.linear-algebra.gram-schmidt"}（Gram-Schmidt process）**　设内积空间里的向量$\vb a_1,\dots,\vb a_k$:term[线性无关]{id="math.linear-algebra.linearly-independent"}。令$\vb u_1=\vb a_1$，依次令$\vb u_j=\vb a_j-\sum_{i<j}\frac{\langle\vb a_j,\vb u_i\rangle}{\langle\vb u_i,\vb u_i\rangle}\vb u_i$（$j=2,\dots,k$）。则$\vb u_1,\dots,\vb u_k$两两正交、都不为$\vb 0$，并且对每个$j$，$\Span\{\vb u_1,\dots,\vb u_j\}=\Span\{\vb a_1,\dots,\vb a_j\}$；再令$\vb q_j=\frac{\vb u_j}{\|\vb u_j\|}$，就得到正交规范的$\vb q_1,\dots,\vb q_k$。

读法：每来一个新向量，就减去它落在前面那些方向上的部分，留下真正新的方向。最后把长度都调成 1。做到哪一步，新旧两组向量生成的子空间都一样。

:::proof
**证明思路**：对$j$归纳。${j=1}$时${\vb u_1=\vb a_1}$，它不是$\vb 0$。

设前$j-1$步都已经做好：得到的$\vb u_i$两两正交，都不为$\vb 0$。它们和前$j-1$个$\vb a_i$生成同一个子空间$W$。

这些向量是$W$的:term[正交基]{id="math.linear-algebra.orthogonal-basis"}，所以减去的和式正是$\vb a_j$在$W$上的正交投影。于是$\vb u_j$和$W$正交，也就和前面每个$\vb u_i$正交。

再看$\vb u_j$为什么不是$\vb 0$。假如它是$\vb 0$，$\vb a_j$就等于自己的投影，在$W$里。这时$\vb a_1,\dots,\vb a_j$:term[线性相关]{id="math.linear-algebra.linearly-dependent"}（linearly dependent），和条件矛盾。

最后看生成的子空间。$\vb u_j$和$\vb a_j$只差$W$里的一个向量，有了一个，就能拼出另一个。所以在$W$里添上$\vb u_j$，和添上$\vb a_j$，生成的子空间相同。
:::

所以每个:term[有限维]{id="math.linear-algebra.finite-dimensional"}（finite-dimensional）的:term[内积空间]{id="math.linear-algebra.inner-product-space"}都有正交规范基。任取一组:term[基]{id="math.linear-algebra.basis"}，做一遍施密特正交化就行。

做的时候有两处容易错：

- 投影要用前面已经正交化的$\vb u_i$，不是原来的$\vb a_i$。
- 每一步都要减去在前面所有$\vb u_i$上的投影，不只是上一个。

### QR 分解

:term[施密特正交化]{id="math.linear-algebra.gram-schmidt"}也可以写成矩阵。设$m\times n$矩阵$A$的各列$\vb a_1,\dots,\vb a_n$:term[线性无关]{id="math.linear-algebra.linearly-independent"}。在:term[点积]{id="math.linear-algebra.dot-product"}下做施密特正交化，得到$\vb q_1,\dots,\vb q_n$。

做到第$j$步，新旧两组向量:term[生成]{id="math.linear-algebra.span"}同一个:term[子空间]{id="math.linear-algebra.subspace"}。所以拼出$\vb a_j$，只用到前$j$个新向量：

$$
\vb a_j=r_{1j}\vb q_1+\dots+r_{jj}\vb q_j,\qquad r_{ij}=\vb a_j\cdot\vb q_i .
$$

最后一个系数是${r_{jj}=\|\vb u_j\|}$，它是正数。这是因为$\vb a_j$分成两份，一份是$\vb u_j$，一份在前面那些方向上。和$\vb q_j$作点积，后一份给出$0$，只剩$\vb u_j$那一份。

::anchor{id="thm-qr"}
**:term[QR 分解]{id="math.linear-algebra.qr-decomposition"}（QR decomposition）**　各列线性无关的$m\times n$矩阵$A$可以写成$A=QR$：$Q$是$m\times n$矩阵，各列在点积下是正交规范的；$R$是$n$阶:term[方阵]{id="math.linear-algebra.square-matrix"}（square matrix），主对角线（main diagonal）以下全是$0$，主对角元（diagonal entries）都是正数。

读法：$Q$收着改造好的方向，$R$记着原来的各列怎样由这些方向拼回去。

:::proof
**证明思路**：$Q$的各列取$\vb q_1,\dots,\vb q_n$。$R$的第$j$列取$(r_{1j},\dots,r_{jj},0,\dots,0)$。

看乘积$QR$的第$j$列。按:term[矩阵乘法]{id="math.linear-algebra.matrix-multiplication"}（matrix multiplication），它是$Q$的各列的:term[线性组合]{id="math.linear-algebra.linear-combination"}（linear combination），系数是$R$的第$j$列。由上面的式子，这正是$\vb a_j$。
:::

$R$的形状来自取向量的次序。$\vb a_1$只用第一个新向量，$\vb a_2$只用前两个，依此类推。

以$R$为系数的方程组很好解，从最后一个方程往上代就行。$Q$的各列又是正交规范的。所以计算机解[最小二乘问题](lesson:math.linear-algebra.least-squares)（least-squares problem）时，常用这个分解。

## 几何图像

![平面上从原点出发的两个向量 a₁ = (3, 1)、a₂ = (1, 2)。从 a₂ 的终点向 a₁ 所在直线作垂线，垂足标着「投影」，那里画了直角记号；从原点出发的 u₂ 等于 a₂ 减去投影，和 a₁ 垂直。较短的两个向量 q₁、q₂ 分别沿 a₁、u₂，终点都在虚线画的单位圆上。下方写着：u₂ = a₂ − 投影，和 a₁ 正交；q₁、q₂ 是单位向量。](gram-schmidt.svg)

图里${\vb a_1=(3,1)}$，${\vb a_2=(1,2)}$，两者不:term[正交]{id="math.linear-algebra.orthogonal"}。$\vb a_2$在$\vb a_1$上的:term[投影]{id="math.linear-algebra.projection"}是${\frac{5}{10}(3,1)=(1.5,0.5)}$。减去它，得到${\vb u_2=(-0.5,1.5)}$，和$\vb a_1$正交。

再把两者各除以自己的:term[长度]{id="math.linear-algebra.length"}，就得到$\vb q_1$、$\vb q_2$，终点都落在单位圆上。$\vb q_1$沿着$\vb a_1$。看$\vb a_1$所在的直线，$\vb q_2$和$\vb a_2$在它的同一侧。

## 例题

### 例 1　三个向量正交化，写出$QR$

在$\R^3$里取:term[点积]{id="math.linear-algebra.dot-product"}，对下面三个向量做:term[施密特正交化]{id="math.linear-algebra.gram-schmidt"}：

$$
\vb a_1=(1,1,0),\qquad\vb a_2=(1,0,1),\qquad\vb a_3=(0,1,1).
$$

再写出以它们为各列的矩阵$A$的 :term[QR 分解]{id="math.linear-algebra.qr-decomposition"}。

**为什么想到这么做**：照定理一步一步减去:term[投影]{id="math.linear-algebra.orthogonal-projection"}。$R$的元素是$\vb a_j\cdot\vb q_i$，主对角元是$\|\vb u_j\|$，都由前面的步子顺手得到。

**推导**：第一步求$\vb u_2$。${\vb u_1=(1,1,0)}$，${\vb a_2\cdot\vb u_1=1}$，${\vb u_1\cdot\vb u_1=2}$，所以

$$
\vb u_2=\vb a_2-\tfrac12\vb u_1=\bigl(\tfrac12,-\tfrac12,1\bigr).
$$

第二步求$\vb u_3$，要减两个投影。${\vb a_3\cdot\vb u_1=1}$，${\vb a_3\cdot\vb u_2=\frac12}$，${\vb u_2\cdot\vb u_2=\frac32}$，所以

$$
\vb u_3=\vb a_3-\tfrac12\vb u_1-\tfrac13\vb u_2=\bigl(-\tfrac23,\tfrac23,\tfrac23\bigr).
$$

它和$\vb u_1$、$\vb u_2$的点积都是$0$，没有算错。

第三步单位化，各除以自己的:term[长度]{id="math.linear-algebra.length"}：

$$
\begin{aligned}
\vb q_1&=\tfrac1{\sqrt2}(1,1,0),\\
\vb q_2&=\tfrac1{\sqrt6}(1,-1,2),\\
\vb q_3&=\tfrac1{\sqrt3}(-1,1,1).
\end{aligned}
$$

第四步写出$R$。$Q$的各列是$\vb q_1,\vb q_2,\vb q_3$，算出各个$\vb a_j\cdot\vb q_i$，排成

$$
R=\begin{pmatrix}\sqrt2&\frac1{\sqrt2}&\frac1{\sqrt2}\\0&\sqrt{\frac32}&\frac1{\sqrt6}\\0&0&\frac2{\sqrt3}\end{pmatrix}.
$$

$R$的第三列，就是$\vb a_3$在新基下的坐标。平方和是${\frac12+\frac16+\frac43=2}$，正好等于${\vb a_3\cdot\vb a_3}$。换到:term[正交规范基]{id="math.linear-algebra.orthonormal-basis"}里，长度照样用坐标的平方和来算。

### 例 2　把$1,x,x^2$正交化

在$C[-1,1]$里取:term[积分内积]{id="math.linear-algebra.inner-product"}，对$1,x,x^2$做:term[施密特正交化]{id="math.linear-algebra.gram-schmidt"}（不单位化）。

**为什么想到这么做**：多项式也是向量，定理只用到内积，所以照样能做。$[-1,1]$关于原点对称，奇函数的积分是$0$，很多内积不用算就知道是$0$。

**推导**：${u_1=1}$。${\langle x,1\rangle=\int_{-1}^1x\dd x=0}$，没有要减的，所以${u_2=x}$。

再看$x^2$，

$$
\langle x^2,1\rangle=\frac23,\qquad\langle1,1\rangle=2,\qquad\langle x^2,x\rangle=0 .
$$

只要减去在$1$上的:term[投影]{id="math.linear-algebra.orthogonal-projection"}，

$$
u_3=x^2-\frac{2/3}{2}\cdot1=x^2-\frac13 .
$$

$\frac13$是$x^2$在$[-1,1]$上的平均值。$x^2$处处不小于$0$，和$1$的内积是正的。减去平均值，剩下的有正有负，积分抵消，才和$1$:term[正交]{id="math.linear-algebra.orthogonal"}。

这三个多项式两两正交。乘上适当的常数，就是:term[勒让德多项式]{id="math.pde.legendre-polynomial"}（Legendre polynomials）的前三个。以后解:term[偏微分方程]{id="math.pde.pde"}（partial differential equation）时会遇到它们，见[球坐标下的分离变量与勒让德多项式](lesson:math.pde.legendre-polynomials)。

## 常见误区

- 「:term[施密特正交化]{id="math.linear-algebra.gram-schmidt"}每一步只要减去在上一个向量上的:term[投影]{id="math.linear-algebra.projection"}。」要减去在前面所有$\vb u_i$上的投影。例 1 里求$\vb u_3$时，若只减去在$\vb u_2$上的投影，得到$\bigl(-\frac16,\frac76,\frac23\bigr)$。它和$\vb u_1$的:term[点积]{id="math.linear-algebra.dot-product"}是$1$，不:term[正交]{id="math.linear-algebra.orthogonal"}。
- 「用原来的$\vb a_i$去做投影也一样。」原来的向量一般不正交，分别投影再相加，不是在它们:term[生成]{id="math.linear-algebra.span"}的:term[子空间]{id="math.linear-algebra.subspace"}上的投影。例 1 里求$\vb u_3$时，若减去的是在原来两个向量上的投影，得到$\bigl(-1,\frac12,\frac12\bigr)$。它和$\vb a_1$的点积是$-\frac12$，不正交。
- 「把每个$\vb a_j$除以自己的:term[长度]{id="math.linear-algebra.length"}，就得到:term[正交规范基]{id="math.linear-algebra.orthonormal-basis"}。」这只改长度，不改方向。例 1 的$\vb a_1$、$\vb a_2$:term[夹角]{id="math.linear-algebra.angle"}（angle）是 60 度，各除以长度，夹角还是 60 度。要先减去投影，再除以长度。
- 「$QR$分解里的$Q$一定是:term[方阵]{id="math.linear-algebra.square-matrix"}。」$Q$和$A$一样是$m\times n$的，只保证各列正交规范。${m=n}$时它才是方阵，那就是[正交矩阵](lesson:math.linear-algebra.orthogonal-matrices)（orthogonal matrix）。
