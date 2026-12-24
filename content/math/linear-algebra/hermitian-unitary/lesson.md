---
id: math.linear-algebra.hermitian-unitary
title: |
  复内积空间、厄米矩阵与酉矩阵
goal: |
  会在复向量空间里使用内积，并知道厄米矩阵的特征值是实数、可以用酉矩阵对角化。
prerequisites: [math.linear-algebra.spectral-theorem]
minutes: 36
summary: |
  复内积要取共轭；厄米矩阵的特征值是实数，能用酉矩阵对角化。
status: reviewed
---

## 这一节要回答的问题

向量$(1,i)$的两个:term[分量]{id="math.linear-algebra.component"}（component）都不是$0$。照:term[点积]{id="math.linear-algebra.dot-product"}（dot product）的办法量它的:term[长度]{id="math.linear-algebra.length"}（length），先让它和自己相乘再相加，得${1\cdot1+i\cdot i=1-1=0}$。一个非零的向量，长度怎么会是$0$？

这样的复向量躲不开。[复特征值与旋转](lesson:math.linear-algebra.complex-eigenvalues)里求出的:term[特征向量]{id="math.linear-algebra.eigenvector"}（eigenvector），正有$(1,i)$这样的。复向量的长度该怎样规定？规定好以后，:term[对称矩阵]{id="math.linear-algebra.symmetric-matrix"}（symmetric matrix）、:term[正交矩阵]{id="math.linear-algebra.orthogonal-matrix"}（orthogonal matrix）的那些好性质，在复数里由什么样的矩阵接着？

## 讲解

### 复内积

先看一个复数$z$。它的大小是模${|z|=\sqrt{\bar zz}}$，而不是$\sqrt{z\cdot z}$。先取共轭，再和自己相乘，得到的才是不小于$0$的实数。

复向量照着做：每个:term[分量]{id="math.linear-algebra.component"}先取共轭，再和自己相乘，然后加起来。$(1,i)$算出来是${1\cdot1+(-i)\cdot i=1+1=2}$，不再是$0$。

::anchor{id="def-complex-inner-product"}
设$V$是复数上的:term[向量空间]{id="math.linear-algebra.vector-space"}（vector space）。如果对$V$中任意两个向量$\vb u$、$\vb v$规定了一个复数$\langle\vb u,\vb v\rangle$，并且对任意$\vb u,\vb v,\vb w\in V$和复数$c$满足：(1) $\langle\vb u,\vb v\rangle=\overline{\langle\vb v,\vb u\rangle}$；(2) $\langle\vb u,\vb v+\vb w\rangle=\langle\vb u,\vb v\rangle+\langle\vb u,\vb w\rangle$，$\langle\vb u,c\vb v\rangle=c\langle\vb u,\vb v\rangle$；(3) $\langle\vb v,\vb v\rangle$是非负实数，并且只有${\vb v=\vb 0}$时等于$0$，就说它是$V$上的:term[复内积]{id="math.linear-algebra.complex-inner-product"}（complex inner product），带着复内积的复向量空间（complex vector space）叫作复内积空间（complex inner product space）。$\C^n$里的标准复内积是$\langle\vb u,\vb v\rangle=\bar u_1v_1+\dots+\bar u_nv_n$。

读法：和实数的:term[内积]{id="math.linear-algebra.inner-product"}（inner product）相比，只改了一处。交换两个向量，得到的不是原来的数，而是它的共轭。第 (2) 条这里对第二个向量写。实数时对哪个写都一样，复数时要分清。

为什么这样定义：在$\C^n$里取标准复内积，

$$
\langle\vb v,\vb v\rangle=|v_1|^2+\dots+|v_n|^2 .
$$

${\vb v\ne\vb 0}$时，它是正实数，开得了平方。于是可以把${\|\vb v\|=\sqrt{\langle\vb v,\vb v\rangle}}$当作:term[长度]{id="math.linear-algebra.length"}。$(1,i)$的长度是$\sqrt2$。

由 (1)、(2)，第一个向量里的数，提出来时要取共轭：

$$
\langle c\vb u,\vb v\rangle=\overline{\langle\vb v,c\vb u\rangle}=\overline{c\,\langle\vb v,\vb u\rangle}=\bar c\,\langle\vb u,\vb v\rangle .
$$

所以复内积对第二个变量是线性的，对第一个变量是共轭线性的（conjugate-linear）。[希尔伯特空间与狄拉克符号](lesson:physics.quantum-mechanics.hilbert-space)里的$\langle u|v\rangle$用的也是这个约定。有的书约定反过来，看书时要先认清。

边界情况：

- 分量都是实数时，取共轭不起作用，标准复内积就是:term[点积]{id="math.linear-algebra.dot-product"}。
- 两个不同的向量，内积可以不是实数。取${\vb u=(1,0)}$、${\vb v=(i,0)}$，${\langle\vb u,\vb v\rangle=i}$。交换次序得$-i$，两者互为共轭。

:term[正交]{id="math.linear-algebra.orthogonal"}（orthogonal）、:term[范数]{id="math.linear-algebra.norm"}（norm）、:term[正交规范基]{id="math.linear-algebra.orthonormal-basis"}（orthonormal basis）、:term[正交补]{id="math.linear-algebra.orthogonal-complement"}（orthogonal complement）都照实数的样子定义。下面几条也照样成立：

- :term[柯西-施瓦茨不等式]{id="math.linear-algebra.cauchy-schwarz-inequality"}（Cauchy-Schwarz inequality）：${|\langle\vb u,\vb v\rangle|\le\|\vb u\|\,\|\vb v\|}$，左边是复数的模。
- 勾股定理（Pythagorean theorem）：$\vb u$、$\vb v$正交时，${\|\vb u+\vb v\|^2=\|\vb u\|^2+\|\vb v\|^2}$。
- [施密特正交化](lesson:math.linear-algebra.gram-schmidt#thm-gram-schmidt)（Gram-Schmidt process）和:term[正交分解]{id="math.linear-algebra.orthogonal-decomposition"}（orthogonal decomposition）。

证明也和实数时一样，只有:term[投影]{id="math.linear-algebra.projection"}（projection）要当心共轭落在谁身上。设${\vb u\ne\vb 0}$，$\vb v$在$\vb u$上的投影是

$$
\frac{\langle\vb u,\vb v\rangle}{\langle\vb u,\vb u\rangle}\vb u .
$$

从$\vb v$里减去它，剩下的和$\vb u$的内积是${\langle\vb u,\vb v\rangle-\langle\vb u,\vb v\rangle=0}$，确实正交。分子写成$\langle\vb v,\vb u\rangle$，就差了一个共轭，一般不再正交。

### 共轭转置与厄米矩阵

::anchor{id="def-hermitian"}
矩阵$A$的各元素取共轭再:term[转置]{id="math.linear-algebra.transpose"}（transpose），叫作$A$的:term[共轭转置]{id="math.linear-algebra.conjugate-transpose"}（conjugate transpose），记作$A\HT$。满足$A\HT=A$的:term[方阵]{id="math.linear-algebra.square-matrix"}（square matrix）叫作:term[厄米矩阵]{id="math.linear-algebra.hermitian-matrix"}（Hermitian matrix）。

读法：沿主对角线（main diagonal）翻过来，再把每个元素换成共轭，厄米矩阵还是它自己。

为什么这样定义：列向量（column vector）$\vb u$的共轭转置是一行$\vb u\HT$，所以标准复内积可以写成${\langle\vb u,\vb v\rangle=\vb u\HT\vb v}$。共轭转置碰到乘积，和转置一样要颠倒次序：${(XY)\HT=Y\HT X\HT}$。于是

$$
\langle A\vb u,\vb v\rangle=(A\vb u)\HT\vb v=\vb u\HT A\HT\vb v=\langle\vb u,A\HT\vb v\rangle .
$$

$A$从:term[内积]{id="math.linear-algebra.complex-inner-product"}的一边挪到另一边，就变成$A\HT$。厄米矩阵挪过去还是它自己，对所有$\vb u$、$\vb v$都有

$$
\langle A\vb u,\vb v\rangle=\langle\vb u,A\vb v\rangle .
$$

反过来，设这个等式总成立。取${\vb u=\vb e_i}$、${\vb v=\vb e_j}$，它就是${\bar a_{ji}=a_{ij}}$。所以$A$一定是厄米矩阵。

:term[实对称矩阵]{id="math.linear-algebra.symmetric-matrix"}在:term[点积]{id="math.linear-algebra.dot-product"}里也有这个性质。[谱定理](lesson:math.linear-algebra.spectral-theorem)的几条结论，靠的就是它。

边界情况：

- 实的厄米矩阵就是对称矩阵。
- 厄米矩阵的主对角元（diagonal entries）满足${a_{ii}=\bar a_{ii}}$，都是实数。
- 主对角线外的元素可以是复数，例如$\begin{pmatrix}2&1-i\\1+i&3\end{pmatrix}$。

::anchor{id="thm-hermitian-real"}
**厄米矩阵的:term[特征值]{id="math.linear-algebra.eigenvalue"}（eigenvalue）是实数**　厄米矩阵的特征值都是实数，属于不同特征值的:term[特征向量]{id="math.linear-algebra.eigenvector"}:term[正交]{id="math.linear-algebra.orthogonal"}。

读法：矩阵里可以有复数，特征值却落在实轴上。这里的正交是对复内积说的。

:::proof
**证明思路**：设${A\vb v=\lambda\vb v}$，${\vb v\ne\vb 0}$。把$A$从一边挪到另一边，

$$
\lambda\langle\vb v,\vb v\rangle=\langle\vb v,A\vb v\rangle=\langle A\vb v,\vb v\rangle=\bar\lambda\langle\vb v,\vb v\rangle .
$$

${\langle\vb v,\vb v\rangle>0}$，约去它得${\lambda=\bar\lambda}$，所以$\lambda$是实数。

再设${A\vb x=\lambda_1\vb x}$，${A\vb y=\lambda_2\vb y}$，${\lambda_1\ne\lambda_2}$。同样挪一次，

$$
\lambda_2\langle\vb x,\vb y\rangle=\langle\vb x,A\vb y\rangle=\langle A\vb x,\vb y\rangle=\bar\lambda_1\langle\vb x,\vb y\rangle=\lambda_1\langle\vb x,\vb y\rangle .
$$

最后一步用到$\lambda_1$是实数。两边相减得${(\lambda_2-\lambda_1)\langle\vb x,\vb y\rangle=0}$，所以${\langle\vb x,\vb y\rangle=0}$。
:::

### 酉矩阵

::anchor{id="def-unitary"}
满足$U\HT U=I$的:term[复方阵]{id="math.linear-algebra.square-matrix"}$U$叫作:term[酉矩阵]{id="math.linear-algebra.unitary-matrix"}（unitary matrix）。

读法：$U$的各列:term[长度]{id="math.linear-algebra.length"}都是$1$，在:term[复内积]{id="math.linear-algebra.complex-inner-product"}下两两垂直。

为什么这样定义：把$U$的第$i$列记作$\vb u_i$。$U\HT U$在$(i,j)$位置上的元素，正是$\langle\vb u_i,\vb u_j\rangle$。所以${U\HT U=I}$就是说，各列是$\C^n$的一组:term[正交规范基]{id="math.linear-algebra.orthonormal-basis"}。这和:term[正交矩阵]{id="math.linear-algebra.orthogonal-matrix"}一样。

由[一边成立就够](lesson:math.linear-algebra.matrix-inverse#thm-one-sided)（它对复矩阵照样成立），${U^{-1}=U\HT}$，${UU\HT=I}$。酉矩阵还保持复内积：

$$
\langle U\vb x,U\vb y\rangle=\vb x\HT U\HT U\vb y=\vb x\HT\vb y=\langle\vb x,\vb y\rangle .
$$

所以长度不变，原来:term[正交]{id="math.linear-algebra.orthogonal"}的变过以后仍正交。

酉矩阵的乘积、逆仍是酉矩阵：

$$
\begin{aligned}
(U_1U_2)\HT U_1U_2&=U_2\HT U_1\HT U_1U_2=I,\\
(U\HT)\HT U\HT&=UU\HT=I .
\end{aligned}
$$

边界情况：

- 实的酉矩阵就是正交矩阵。
- 一阶的酉矩阵是模为$1$的复数$e^{i\theta}$。乘上它，复平面转了$\theta$。
- 阶数更高时，酉矩阵的:term[特征值]{id="math.linear-algebra.eigenvalue"}也都是模为$1$的复数，证明见第 5 题。

::anchor{id="thm-hermitian-spectral"}
**:term[厄米矩阵]{id="math.linear-algebra.hermitian-matrix"}的:term[谱定理]{id="math.linear-algebra.spectral-theorem"}（spectral theorem）**　设$A$是$n$阶厄米矩阵。则$\C^n$有一组由$A$的:term[特征向量]{id="math.linear-algebra.eigenvector"}组成的正交规范基；也就是说，有酉矩阵$U$和:term[实对角矩阵]{id="math.linear-algebra.diagonal-matrix"}（diagonal matrix）$D$，使$A=UDU\HT$。

读法：总能找到$n$个互相垂直的方向，厄米矩阵在每个方向上只是乘一个实数。

:::proof
**证明思路**：和[实对称矩阵的谱定理](lesson:math.linear-algebra.spectral-theorem#thm-spectral)一样，一个方向一个方向地取。复数范围里，:term[特征多项式]{id="math.linear-algebra.characteristic-polynomial"}（characteristic polynomial）总有根，所以$A$有特征值$\lambda_1$，它是实数。取属于它的单位特征向量$\vb u_1$。

$\vb x$与$\vb u_1$正交时，

$$
\langle\vb u_1,A\vb x\rangle=\langle A\vb u_1,\vb x\rangle=\lambda_1\langle\vb u_1,\vb x\rangle=0 .
$$

所以$A$把$\vb u_1$的:term[正交补]{id="math.linear-algebra.orthogonal-complement"}送回自己。在正交补里取正交规范基$\vb w_2,\dots,\vb w_n$，$A$在那里的作用由${b_{ij}=\langle\vb w_i,A\vb w_j\rangle}$给出。把$A$挪到另一边，得${b_{ij}=\langle A\vb w_i,\vb w_j\rangle=\bar b_{ji}}$，这又是厄米矩阵，阶数少了$1$。

在正交补里重复这一步，一共取出$n$个两两正交的单位特征向量。以它们为各列排成$U$，就有${AU=UD}$，两边右乘$U\HT$即得。
:::

现在可以回答开头的问题。:term[对称矩阵]{id="math.linear-algebra.symmetric-matrix"}的好性质由厄米矩阵接着，正交矩阵的由酉矩阵接着。两处都是把:term[转置]{id="math.linear-algebra.transpose"}换成了:term[共轭转置]{id="math.linear-algebra.conjugate-transpose"}。

量子力学用厄米矩阵描述:term[可观测量]{id="physics.quantum-mechanics.observable"}（observable），无穷维时用它的类似物。特征值是实数，才能当作测量的读数。以后在[可观测量与厄米算符](lesson:physics.quantum-mechanics.observables)里会看到，这一节的两条定理都要用到。

## 几何图像

![两个复平面并排，画着虚线单位圆。左边标题「第一个分量 z₁ = 1」，实轴上的点 1 的上方写 z₁ = 1、下方写 z₁² = 1。右边标题「第二个分量 z₂ = i」，虚轴上的点 i，实轴上 −1 处的点写 z₂² = −1，1 处的点写 |z₂|² = 1。下方两行：照搬点积：z₁² + z₂² = 1 + (−1) = 0；先取共轭：|z₁|² + |z₂|² = 1 + 1 = 2。](conjugate.svg)

图里把向量$(1,i)$的两个:term[分量]{id="math.linear-algebra.component"}各画在一个复平面上。

不取共轭，第二个分量自乘得${i^2=-1}$，落在实轴的负半边。它和第一个分量的$1$正好抵消，「:term[长度]{id="math.linear-algebra.length"}的平方」就成了$0$。

取了共轭，${\bar z_2z_2=|z_2|^2=1}$，落在正半边。每个分量贡献的都是自己的模的平方，谁也抵消不了谁，加起来是$2$。这就是:term[复内积]{id="math.linear-algebra.complex-inner-product"}要先取共轭的原因。

## 例题

### 例 1　一个二阶厄米矩阵

$A=\begin{pmatrix}2&1-i\\1+i&3\end{pmatrix}$。求它的:term[特征值]{id="math.linear-algebra.eigenvalue"}和一组正交规范的:term[特征向量]{id="math.linear-algebra.eigenvector"}，写出$A=UDU\HT$。

**为什么想到这么做**：${A\HT=A}$，它是:term[厄米矩阵]{id="math.linear-algebra.hermitian-matrix"}，特征值一定是实数。两个特征值不同时，特征向量自动:term[正交]{id="math.linear-algebra.orthogonal"}，只要各自单位化。

**推导**：${\tr A=5}$，${\det A=6-(1-i)(1+i)=4}$。特征值是$1$和$4$。

- 属于 1 的：$A-I$的第一行是$(1,\,1-i)$，取${\vb v_1=(-1+i,\,1)}$。
- 属于 4 的：$A-4I$的第一行是$(-2,\,1-i)$，取${\vb v_2=(1-i,\,2)}$。

验证正交时，$\vb v_1$的:term[分量]{id="math.linear-algebra.component"}要取共轭：

$$
\langle\vb v_1,\vb v_2\rangle=(-1-i)(1-i)+1\cdot2=-2+2=0 .
$$

:term[长度]{id="math.linear-algebra.length"}的平方是${\|\vb v_1\|^2=2+1=3}$，${\|\vb v_2\|^2=2+4=6}$。各除以自己的长度，排成$U$的两列：

$$
U=\begin{pmatrix}\frac{-1+i}{\sqrt3}&\frac{1-i}{\sqrt6}\\\frac1{\sqrt3}&\frac2{\sqrt6}\end{pmatrix},\qquad D=\begin{pmatrix}1&0\\0&4\end{pmatrix}.
$$

$A$里有复数，特征向量里也有复数，特征值却是两个普通的实数。沿$\vb v_1$的方向，$A$什么也不改。沿$\vb v_2$的方向，它只是乘 4。

### 例 2　一个酉矩阵

$U=\frac1{\sqrt2}\begin{pmatrix}1&i\\i&1\end{pmatrix}$。验证它是:term[酉矩阵]{id="math.linear-algebra.unitary-matrix"}，并求它的:term[特征值]{id="math.linear-algebra.eigenvalue"}和:term[特征向量]{id="math.linear-algebra.eigenvector"}。

**为什么想到这么做**：验证各列在:term[复内积]{id="math.linear-algebra.complex-inner-product"}下正交规范。特征值照常由:term[特征多项式]{id="math.linear-algebra.characteristic-polynomial"}求。

**推导**：两列是$\frac1{\sqrt2}(1,i)$和$\frac1{\sqrt2}(i,1)$，:term[长度]{id="math.linear-algebra.length"}都是${\frac1{\sqrt2}\sqrt{1+1}=1}$。它们的内积是

$$
\frac12\bigl(1\cdot i+\bar i\cdot1\bigr)=\frac12(i-i)=0 .
$$

所以$U$是酉矩阵。

再求特征值。${\tr U=\sqrt2}$，${\det U=\frac12(1-i^2)=1}$，特征多项式是$\lambda^2-\sqrt2\lambda+1$。它的根是$\frac{1\pm i}{\sqrt2}$，模都是$1$。对应的特征向量是$(1,1)$和$(1,-1)$：

$$
U\begin{pmatrix}1\\1\end{pmatrix}=\frac{1+i}{\sqrt2}\begin{pmatrix}1\\1\end{pmatrix},\qquad
U\begin{pmatrix}1\\-1\end{pmatrix}=\frac{1-i}{\sqrt2}\begin{pmatrix}1\\-1\end{pmatrix}.
$$

两个特征向量:term[正交]{id="math.linear-algebra.orthogonal"}。每个方向上，$U$只把向量乘上一个模为$1$的复数，长度一点没变。

$U$等于自己的:term[转置]{id="math.linear-algebra.transpose"}，却不是:term[厄米矩阵]{id="math.linear-algebra.hermitian-matrix"}。对称和厄米，在复数里是两回事。

这个$U$在光学里真的用得上。:term[四分之一波片]{id="physics.optics.quarter-wave-plate"}（quarter-wave plate）是改变光的:term[偏振]{id="physics.electromagnetism.wave-polarization"}（polarization）的薄片。让它的:term[光轴]{id="physics.optics.optic-axis"}（optic axis）和$x$轴成 45 度，它的作用就是乘这个矩阵，或者乘把$i$换成$-i$的那一个。

这里不计一个模为 1 的公共因子，写法见[琼斯矩阵](lesson:physics.optics.jones-calculus)。$U$保持长度，说的是光穿过理想的波片，强弱不变。

## 常见误区

- 「:term[复内积]{id="math.linear-algebra.complex-inner-product"}就是对应:term[分量]{id="math.linear-algebra.component"}相乘再相加。」要先给第一个向量取共轭。$(i,0)$和自己算，不取共轭得$-1$，取了才得$1$。
- 「$\langle c\vb u,\vb v\rangle=\langle\vb u,c\vb v\rangle$。」第一个变量里的数，提出来要取共轭：${\langle i\vb u,\vb v\rangle=-i\langle\vb u,\vb v\rangle}$，而${\langle\vb u,i\vb v\rangle=i\langle\vb u,\vb v\rangle}$。$c$是实数时两者才总是相等。
- 「元素是复数的:term[对称矩阵]{id="math.linear-algebra.symmetric-matrix"}就是:term[厄米矩阵]{id="math.linear-algebra.hermitian-matrix"}。」$\begin{pmatrix}0&i\\i&0\end{pmatrix}$对称，:term[共轭转置]{id="math.linear-algebra.conjugate-transpose"}却是$\begin{pmatrix}0&-i\\-i&0\end{pmatrix}$。它的:term[特征值]{id="math.linear-algebra.eigenvalue"}是$\pm i$，不是实数。
- 「厄米矩阵的元素都是实数。」一定是实数的只有主对角元。例 1 里，主对角线外是$1\mp i$。
