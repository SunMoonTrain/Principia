---
id: math.linear-algebra.jordan-form
title: |
  若尔当标准形
goal: |
  会求不能对角化的矩阵的广义特征向量和若尔当标准形。
prerequisites: [math.linear-algebra.diagonalization]
minutes: 39
summary: |
  特征向量不够时用广义特征向量补齐，矩阵化成若尔当块。
status: reviewed
---

## 这一节要回答的问题

看下面三个矩阵：

$$
\begin{pmatrix}2&100\\0&2\end{pmatrix},\qquad\begin{pmatrix}2&0.001\\0&2\end{pmatrix},\qquad\begin{pmatrix}1&1\\-1&3\end{pmatrix}.
$$

第一个把平面推得很斜。第二个看上去只是放大到 2 倍，几乎没有推斜。第三个看不出像谁。

它们的:term[特征值]{id="math.linear-algebra.eigenvalue"}（eigenvalue）都只有 2，又都不能[对角化](lesson:math.linear-algebra.diagonalization)。奇怪的是，它们两两:term[相似]{id="math.linear-algebra.similar"}（similar）：三个矩阵写的是同一个算子，只是取的:term[基]{id="math.linear-algebra.basis"}（basis）不同。这怎么可能？不能:term[对角化]{id="math.linear-algebra.diagonalization"}（diagonalize）的矩阵，换一组基，最多能化得多简单？

## 讲解

### 若尔当块

::anchor{id="def-jordan-block"}
主对角线（main diagonal）上都是$\lambda$、紧挨着主对角线上方的那条斜线上都是$1$、其余都是$0$的$m$阶:term[方阵]{id="math.linear-algebra.square-matrix"}（square matrix），叫作:term[若尔当块]{id="math.linear-algebra.jordan-block"}（Jordan block），记作$J_m(\lambda)$。例如$J_3(\lambda)=\begin{pmatrix}\lambda&1&0\\0&\lambda&1\\0&0&\lambda\end{pmatrix}$；$J_1(\lambda)$就是一个数$\lambda$。

读法：它离:term[对角矩阵]{id="math.linear-algebra.diagonal-matrix"}（diagonal matrix）只差一条斜线上的$1$。

为什么这样定义：把它拆成${J_m(\lambda)=\lambda I+N}$。$N$只在主对角线上方那条斜线上是$1$，它把:term[标准基向量]{id="math.linear-algebra.standard-basis-vector"}（standard basis vectors）依次往前挪一格：

$$
N\vb e_1=\vb 0,\qquad N\vb e_k=\vb e_{k-1}\quad(k\ge2).
$$

所以$J_m(\lambda)$做的事很简单：先乘$\lambda$，再加上往前挪的那一份。它的:term[特征值]{id="math.linear-algebra.eigenvalue"}只有$\lambda$，:term[代数重数]{id="math.linear-algebra.algebraic-multiplicity"}（algebraic multiplicity）是$m$。${m\ge2}$时它不能:term[对角化]{id="math.linear-algebra.diagonalization"}，证明见第 5 题。

边界情况：${m=1}$时没有那条斜线，若尔当块就是对角的。

::anchor{id="def-nilpotent"}
如果某个正整数$k$使$N^k=O$，就说方阵$N$是:term[幂零矩阵]{id="math.linear-algebra.nilpotent-matrix"}（nilpotent matrix）。

读法：反复作用有限次，每个向量都变成$\vb 0$。

为什么这样定义：上面的$N$就是这样。它每作用一次，就把基向量往前挪一格，挪出头的变成$\vb 0$。挪的次数够多，就一个也不剩。

幂零矩阵的特征值只能是 0。设$\vb v$是属于$\lambda$的:term[特征向量]{id="math.linear-algebra.eigenvector"}（eigenvector），那么${\vb 0=N^k\vb v=\lambda^k\vb v}$。所以${\lambda^k=0}$，$\lambda$就是 0。

反过来，要把复数根也算进去：:term[特征多项式]{id="math.linear-algebra.characteristic-polynomial"}（characteristic polynomial）的根全是$0$的矩阵，一定是幂零的。这要用到下面的:term[若尔当标准形]{id="math.linear-algebra.jordan-canonical-form"}（Jordan canonical form）才好证明。

边界情况：

- 主对角线上全是 0，不一定幂零。$\begin{pmatrix}0&1\\0&0\end{pmatrix}$幂零。$\begin{pmatrix}0&1\\1&0\end{pmatrix}$的平方却是$I$，它的特征值是$\pm1$。
- 只看实数的特征值也不够。$\begin{pmatrix}0&0&0\\0&0&-1\\0&1&0\end{pmatrix}$的实数特征值只有 0，却不幂零。它把$\vb e_1$变成$\vb 0$，可在后两个坐标的平面里是转 90 度。作用多少次，$\vb e_2$都不会变成$\vb 0$。

### 广义特征向量与若尔当链

拿开头的第三个矩阵$A=\begin{pmatrix}1&1\\-1&3\end{pmatrix}$来看。它的:term[特征多项式]{id="math.linear-algebra.characteristic-polynomial"}是$(\lambda-2)^2$。

$$
A-2I=\begin{pmatrix}-1&1\\-1&1\end{pmatrix}
$$

的:term[秩]{id="math.linear-algebra.rank"}（rank）是$1$，:term[特征向量]{id="math.linear-algebra.eigenvector"}只有${\vb v=(1,1)}$的非零倍数，凑不成一组:term[基]{id="math.linear-algebra.basis"}。

还缺一个向量。退一步，找一个被$A-2I$送到$\vb v$的向量。解${(A-2I)\vb w=\vb v}$，取${\vb w=(0,1)}$。于是

$$
A\vb v=2\vb v,\qquad A\vb w=\vb v+2\vb w .
$$

这两个向量是一组基。在这组基下，$A$的矩阵正是$J_2(2)$。

::anchor{id="def-generalized-eigenvector"}
设$\lambda$是:term[方阵]{id="math.linear-algebra.square-matrix"}$A$的:term[特征值]{id="math.linear-algebra.eigenvalue"}。若不为$\vb 0$的向量$\vb w$满足$(A-\lambda I)^k\vb w=\vb 0$（$k$是某个正整数），就说$\vb w$是属于$\lambda$的:term[广义特征向量]{id="math.linear-algebra.generalized-eigenvector"}（generalized eigenvector）。若$(A-\lambda I)^m\vb w=\vb 0$而$(A-\lambda I)^{m-1}\vb w\ne\vb 0$，向量$\vb v_k=(A-\lambda I)^{m-k}\vb w$（$k=1,\dots,m$）叫作从$\vb w$出发的若尔当链（Jordan chain）。

读法：特征向量被$A-\lambda I$乘一次就成了$\vb 0$，广义特征向量允许多乘几次。从$\vb w$开始，一次一次乘$A-\lambda I$，把变成$\vb 0$以前的向量全记下来，就是一条链。

为什么这样定义：最后剩下的$\vb v_1$是特征向量，$\vb w$就是$\vb v_m$。往后每一个都被$A-\lambda I$送到前一个，也就是

$$
A\vb v_1=\lambda\vb v_1,\qquad A\vb v_k=\vb v_{k-1}+\lambda\vb v_k\quad(k\ge2).
$$

这正是$J_m(\lambda)$的各列说的事。

边界情况：${m=1}$时，链里只有一个向量，就是特征向量。

::anchor{id="thm-chain"}
**一条链给出一个:term[若尔当块]{id="math.linear-algebra.jordan-block"}**　若尔当链$\vb v_1,\dots,\vb v_m$:term[线性无关]{id="math.linear-algebra.linearly-independent"}（linearly independent）；在它们:term[生成]{id="math.linear-algebra.span"}（span）的:term[子空间]{id="math.linear-algebra.subspace"}（subspace）里，$A$在基$\vb v_1,\dots,\vb v_m$下的矩阵是$J_m(\lambda)$。

读法：只看链上这几个方向，$A$就是一个若尔当块。

:::proof
**证明思路**：设${c_1\vb v_1+\dots+c_m\vb v_m=\vb 0}$。两边作用$(A-\lambda I)^{m-1}$。它把${\vb v_m=\vb w}$送到$\vb v_1$，把别的都变成$\vb 0$。剩下${c_m\vb v_1=\vb 0}$，所以${c_m=0}$。

去掉这一项，再作用$(A-\lambda I)^{m-2}$，同样得${c_{m-1}=0}$。依次下去，系数全是$0$，所以线性无关。

矩阵由定义后面的两个式子读出。第$k$列是$A\vb v_k$的坐标。主对角线的位置上是$\lambda$，它上面一格是 1（第一列没有这一格），别处都是 0。这正是$J_m(\lambda)$。
:::

### 若尔当标准形

一条链不一定够。把几条链合起来，就能凑成整个空间的一组:term[基]{id="math.linear-algebra.basis"}。

::anchor{id="thm-jordan"}
**:term[若尔当标准形]{id="math.linear-algebra.jordan-canonical-form"}**　在复数范围内，每个:term[方阵]{id="math.linear-algebra.square-matrix"}$A$都和一个分块对角矩阵（block diagonal matrix）${J=\begin{pmatrix}J_{m_1}(\lambda_1)&&\\&\ddots&\\&&J_{m_s}(\lambda_s)\end{pmatrix}}$:term[相似]{id="math.linear-algebra.similar"}，即$A=PJP^{-1}$，空白处都是$0$；不计各块的次序，$J$是唯一的，叫作$A$的若尔当标准形，也叫若尔当形。实矩阵$A$的:term[特征多项式]{id="math.linear-algebra.characteristic-polynomial"}的根都是实数时，$J$是实矩阵，$P$也可以取实矩阵；有的根不是实数时，$J$、$P$就不是实矩阵。

读法：矩阵不能:term[对角化]{id="math.linear-algebra.diagonalization"}时，在复数范围里总还能化成一块一块的:term[若尔当块]{id="math.linear-algebra.jordan-block"}。每一块比对角的至多多出一条斜线上的$1$。

$J$的主对角线上，是特征多项式的全部根，几重根就写几次。同一个数可以出现在好几块里。

一般情形的证明较长，这里不证。做法是给每个:term[特征值]{id="math.linear-algebra.eigenvalue"}找出若干条若尔当链，把它们排成$P$的各列。

有了标准形，前面留下的那句话就清楚了。特征多项式的根全是$0$时，$J$的每一块都是幂零的，$J$也就是:term[幂零]{id="math.linear-algebra.nilpotent-matrix"}的。${A^k=PJ^kP^{-1}}$，所以$A$也幂零。

不用找链，只算:term[秩]{id="math.linear-algebra.rank"}，就能知道各块有多大。

::anchor{id="thm-jordan-block-sizes"}
**块的个数和大小**　设$\lambda$是$A$的特征值。$A$的若尔当标准形里，属于$\lambda$的块的个数是$\lambda$的:term[几何重数]{id="math.linear-algebra.geometric-multiplicity"}（geometric multiplicity），这些块的阶数之和是它的:term[代数重数]{id="math.linear-algebra.algebraic-multiplicity"}；其中阶数至少为$k$的块的个数，等于$\rank(A-\lambda I)^{k-1}-\rank(A-\lambda I)^k$（$k$是正整数，零次方是$I$）。

读法：一条链只出一个线性无关的:term[特征向量]{id="math.linear-algebra.eigenvector"}。所以线性无关的特征向量最多取得出几个，块就有几个。秩每次降多少，就数出还有几块没有耗尽。

:::proof
**证明思路**：阶数之和，就是$\lambda$在$J$的主对角线上出现几次。相似的矩阵特征多项式相同，所以这正是代数重数。

再看秩。$(A-\lambda I)^k$和$(J-\lambda I)^k$相似，秩相同。$J-\lambda I$是一块一块的，秩是各块的秩之和，乘方也是各块分别乘方。

- 属于$\lambda$的块减去$\lambda I$，成了把基向量往前挪一格的那个矩阵。零次方是$I$，秩等于阶数。以后每多乘一次，秩少 1，减到 0 为止。
- 属于别的特征值的块减去$\lambda I$，主对角线上仍不是 0，是:term[可逆]{id="math.linear-algebra.invertible"}（invertible）的，乘多少次秩都不变。

现在由$k-1$次方变到$k$次方。阶数至少为$k$的块，秩都还没减到 0，各再少 1。更小的块早已是 0，不再变。所以秩一共减少的，就是阶数至少为$k$的块的个数。

取${k=1}$，就是属于$\lambda$的全部块。设$A$是$n$阶的，个数就是${n-\rank(A-\lambda I)}$，正是几何重数。
:::

所以在复数范围里，能对角化，就是全部的块都是一阶的。这时每个特征值的两种重数相等，和[对角化](lesson:math.linear-algebra.diagonalization#thm-multiplicity)里说的一致。

二阶实矩阵的情形可以直接验证。设$A$只有一个特征值$\lambda$（二重根），又不能对角化。取一个不为$\vb 0$、也不是特征向量的$\vb w$。令${\vb v=(A-\lambda I)\vb w}$，它不是$\vb 0$。

由第 6 题，${(A-\lambda I)^2=O}$，所以$\vb v$是特征向量。这两个向量是一条链，$A$相似于$J_2(\lambda)$。

开头的三个矩阵正是这样，都相似于$J_2(2)$，所以它们也两两相似。前两个都取${\vb w=(0,1)}$，算出的特征向量分别是$(100,0)$和$(0.001,0)$。

所以右上角的数只管第一个基向量取多长。换一把尺子量，100 和 0.001 就都成了 1。右上角是 0 时才不一样，那时矩阵是$2I$，本来就是对角的。

## 几何图像

:::anim{component="linear-map-2d"}
matrix: [[1, 1], [0, q]]
range: { x: [-2.5, 2.5], y: [-2, 2] }
show: [grid, basis, eigen]
sliders:
  - name: q
    min: 0.5
    max: 1.5
    step: 0.125
    default: 1.25
    label: |
      $\varepsilon$
:::

动画作用的是$\begin{pmatrix}1&1\\0&\varepsilon\end{pmatrix}$，虚线是:term[特征向量]{id="math.linear-algebra.eigenvector"}所在的直线。

${\varepsilon\ne1}$时，两个:term[特征值]{id="math.linear-algebra.eigenvalue"}$1$、$\varepsilon$不同，有两条虚线，能:term[对角化]{id="math.linear-algebra.diagonalization"}。一条是横轴，另一条沿着$(1,\varepsilon-1)$。把$\varepsilon$往$1$拖，第二条越来越贴近横轴。

${\varepsilon=1}$时，两条并成一条。矩阵就是:term[若尔当块]{id="math.linear-algebra.jordan-block"}$J_2(1)$，特征向量只剩一个方向，平面被:term[剪切]{id="math.linear-algebra.shear"}（shear）。

## 例题

### 例 1　二阶：找广义特征向量

设$A=\begin{pmatrix}3&-1\\1&1\end{pmatrix}$。求它的:term[若尔当标准形]{id="math.linear-algebra.jordan-canonical-form"}$J$，再求:term[可逆]{id="math.linear-algebra.invertible"}矩阵$P$，使${A=PJP^{-1}}$。

**为什么想到这么做**：先看:term[特征值]{id="math.linear-algebra.eigenvalue"}和:term[特征空间]{id="math.linear-algebra.eigenspace"}（eigenspace）的:term[维数]{id="math.linear-algebra.dimension"}（dimension）。要是:term[特征向量]{id="math.linear-algebra.eigenvector"}只有一个方向，就再解${(A-\lambda I)\vb w=\vb v}$，找一个:term[广义特征向量]{id="math.linear-algebra.generalized-eigenvector"}。$\vb v$、$\vb w$依次排成$P$的两列。

**推导**：${\tr A=4}$，${\det A=4}$，:term[特征多项式]{id="math.linear-algebra.characteristic-polynomial"}是$(\lambda-2)^2$，特征值只有 2。

$$
A-2I=\begin{pmatrix}1&-1\\1&-1\end{pmatrix}
$$

的:term[秩]{id="math.linear-algebra.rank"}是$1$，特征空间只有${2-1=1}$维，取${\vb v=(1,1)}$。

解${(A-2I)\vb w=\vb v}$，两个方程都是${w_1-w_2=1}$，取${\vb w=(1,0)}$。所以

$$
P=\begin{pmatrix}1&1\\1&0\end{pmatrix},\qquad J=J_2(2)=\begin{pmatrix}2&1\\0&2\end{pmatrix}.
$$

验算：${A\vb v=(2,2)=2\vb v}$，${A\vb w=(3,1)=\vb v+2\vb w}$。

$A$的四个数没有一个是 0，它和开头的三个矩阵也:term[相似]{id="math.linear-algebra.similar"}。它做的事也只是乘 2，再沿$\vb v$的方向推一下。

### 例 2　三阶：三个向量组成的链

求$A=\begin{pmatrix}2&1&1\\0&2&1\\0&0&2\end{pmatrix}$的:term[若尔当标准形]{id="math.linear-algebra.jordan-canonical-form"}，并找出一条若尔当链。

**为什么想到这么做**：$A$是:term[上三角矩阵]{id="math.linear-algebra.upper-triangular-matrix"}（upper triangular matrix），:term[特征值]{id="math.linear-algebra.eigenvalue"}只有$2$。先用:term[秩]{id="math.linear-algebra.rank"}判断有几块。再从链的末端$\vb w$出发，反复乘$A-2I$。

**推导**：

$$
A-2I=\begin{pmatrix}0&1&1\\0&0&1\\0&0&0\end{pmatrix}
$$

的秩是$2$，:term[几何重数]{id="math.linear-algebra.geometric-multiplicity"}是${3-2=1}$，只有一个块，所以${J=J_3(2)}$。

一个块对应一条链，链上有三个向量。取${\vb w=\vb e_3}$，一次一次乘$A-2I$：

$$
(0,0,1)\ \mapsto\ (1,1,0)\ \mapsto\ (1,0,0)\ \mapsto\ (0,0,0).
$$

倒过来排，这条链是

$$
\vb v_1=(1,0,0),\qquad\vb v_2=(1,1,0),\qquad\vb v_3=(0,0,1).
$$

以它们为各列的$P$满足${P^{-1}AP=J_3(2)}$。

$A$的右上角比$J_3(2)$多一个$1$。换到这组:term[基]{id="math.linear-algebra.basis"}里，它就没有了，只剩那条斜线上的两个$1$。

## 常见误区

- 「同一个:term[特征值]{id="math.linear-algebra.eigenvalue"}在:term[若尔当标准形]{id="math.linear-algebra.jordan-canonical-form"}里只有一个块。」$2I$的若尔当形是两个$J_1(2)$。块的个数是:term[几何重数]{id="math.linear-algebra.geometric-multiplicity"}，可以不止一个。
- 「:term[广义特征向量]{id="math.linear-algebra.generalized-eigenvector"}也都是:term[特征向量]{id="math.linear-algebra.eigenvector"}。」例 1 的${\vb w=(1,0)}$满足${(A-2I)^2\vb w=\vb 0}$。可${(A-2I)\vb w=\vb v}$不是$\vb 0$，所以它不是特征向量。
- 「若尔当标准形唯一，$P$也唯一。」$J$在不计各块的次序时唯一，$P$不唯一。例 1 里$\vb w$换成$(1,0)+c(1,1)$也行，$c$是任意实数。
