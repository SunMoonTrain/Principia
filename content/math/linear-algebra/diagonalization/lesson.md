---
id: math.linear-algebra.diagonalization
title: |
  对角化
goal: |
  会判断矩阵能否对角化，并求出可逆矩阵$P$和对角矩阵$D$使$A=PDP^{-1}$。
prerequisites: [math.linear-algebra.eigenvalues, math.linear-algebra.similarity]
minutes: 34
summary: |
  有$n$个线性无关的特征向量就能对角化：$A=PDP^{-1}$。
status: reviewed
---

## 这一节要回答的问题

下面两个矩阵，:term[特征值]{id="math.linear-algebra.eigenvalue"}（eigenvalue）都是$1$、$1$、$2$：

$$
A=\begin{pmatrix}1&1&1\\0&2&1\\0&0&1\end{pmatrix},\qquad B=\begin{pmatrix}1&1&0\\0&1&1\\0&0&2\end{pmatrix}.
$$

其中一个换到合适的:term[基]{id="math.linear-algebra.basis"}（basis）下，就变成:term[对角矩阵]{id="math.linear-algebra.diagonal-matrix"}（diagonal matrix）。另一个不管怎样换基，都变不成。特征值一模一样，差别出在哪里？

[线性算子的矩阵与相似](lesson:math.linear-algebra.similarity)里，$\begin{pmatrix}3&-1\\2&0\end{pmatrix}$换一组基，就变成了对角矩阵。那组基$(1,1)$、$(1,2)$是现成给出的。要是只给一个矩阵，怎样知道有没有这样的基，又怎样把它找出来？

## 讲解

### 对角化与特征向量

::anchor{id="def-diagonalizable"}
如果$n$阶:term[方阵]{id="math.linear-algebra.square-matrix"}（square matrix）$A$与一个:term[对角矩阵]{id="math.linear-algebra.diagonal-matrix"}$D$:term[相似]{id="math.linear-algebra.similar"}（similar），即有:term[可逆]{id="math.linear-algebra.invertible"}（invertible）矩阵$P$使$A=PDP^{-1}$，就说$A$可以:term[对角化]{id="math.linear-algebra.diagonalization"}（diagonalize），找出这样的$P$和$D$叫作把$A$对角化。

这一节里，$A$、$P$、$D$的元素都是实数。

读法：换一组合适的:term[基]{id="math.linear-algebra.basis"}，矩阵就只剩主对角线上的数。

为什么这样定义：记$D$的主对角元（diagonal entries）为$d_1,\dots,d_n$。用$P$的各列作基来写坐标。作用$A$，只是把第$i$个坐标乘以$d_i$。各个坐标互不牵连，反复作用$A$也一样。

边界情况：

- 对角矩阵本身可以对角化，取${P=I}$就行。
- $\begin{pmatrix}0&1\\0&0\end{pmatrix}$不能对角化。它的平方是$O$，和它相似的$D$就满足${D^2=O}$。$D$是对角矩阵，只能${D=O}$，于是${PDP^{-1}=O}$，不是原来的矩阵。
- 逆时针转$90^\circ$的:term[旋转矩阵]{id="math.linear-algebra.rotation-matrix"}（rotation matrix）也不能。它没有实数的:term[特征值]{id="math.linear-algebra.eigenvalue"}，由下面的定理就知道。

::anchor{id="thm-diagonalizable"}
**对角化就是找够:term[特征向量]{id="math.linear-algebra.eigenvector"}（eigenvector）**　$n$阶方阵$A$可以对角化，当且仅当$A$有$n$个:term[线性无关]{id="math.linear-algebra.linearly-independent"}（linearly independent）的特征向量。这时$P$的各列取这$n$个特征向量，$D$的主对角元依次是对应的特征值。

读法：要找的那组基，就是由特征向量组成的一组基。凑得齐就能对角化，凑不齐就不能。

:::proof
**证明思路**：$P$可逆时，${A=PDP^{-1}}$等价于${AP=PD}$。设$P$的各列是$\vb p_1,\dots,\vb p_n$。按列比较，${AP=PD}$就是

$$
A\vb p_j=d_j\vb p_j\qquad(j=1,\dots,n).
$$

这里$d_j$是$D$的第$j$个主对角元。

若$A$可以对角化，$P$是可逆的，它的$n$列就线性无关。于是没有一列是$\vb 0$，由上式，每一列都是特征向量。

反过来，若有$n$个线性无关的特征向量，就把它们排成$P$的各列，$P$可逆。把对应的特征值排成$D$，上式成立，所以${A=PDP^{-1}}$。
:::

### 不同的特征值，特征向量线性无关

::anchor{id="thm-distinct-independent"}
**不同:term[特征值]{id="math.linear-algebra.eigenvalue"}的:term[特征向量]{id="math.linear-algebra.eigenvector"}:term[线性无关]{id="math.linear-algebra.linearly-independent"}**　属于不同特征值的特征向量线性无关。所以$n$阶:term[方阵]{id="math.linear-algebra.square-matrix"}有$n$个互不相同的实数特征值时，一定可以:term[对角化]{id="math.linear-algebra.diagonalization"}。

读法：每个特征值至少出一个特征向量，$n$个特征值两两不同，就凑齐了$n$个。

:::proof
**证明思路**：从一个特征向量开始，一个一个往上加。单独一个特征向量不是$\vb 0$，所以线性无关。

设$\vb v_1,\dots,\vb v_k$分别属于不同的特征值$\lambda_1,\dots,\lambda_k$，已经线性无关。再加一个$\vb v_{k+1}$，它属于另一个特征值$\lambda_{k+1}$。要是加进来就:term[线性相关]{id="math.linear-algebra.linearly-dependent"}（linearly dependent）了，便有

$$
\vb v_{k+1}=c_1\vb v_1+\dots+c_k\vb v_k .
$$

两边作用$A-\lambda_{k+1}I$，左边成了$\vb 0$，

$$
\vb 0=c_1(\lambda_1-\lambda_{k+1})\vb v_1+\dots+c_k(\lambda_k-\lambda_{k+1})\vb v_k .
$$

$\vb v_1,\dots,\vb v_k$线性无关，所以每个系数$c_i(\lambda_i-\lambda_{k+1})$都是$0$。又${\lambda_i\ne\lambda_{k+1}}$，所以各${c_i=0}$，${\vb v_{k+1}=\vb 0}$。特征向量不能是$\vb 0$，矛盾。
:::

特征值有重复时，还可以这样凑。每个:term[特征空间]{id="math.linear-algebra.eigenspace"}（eigenspace）取一组:term[基]{id="math.linear-algebra.basis"}，把它们合在一起，仍然线性无关。

道理是这样的。设这些向量的一个:term[线性组合]{id="math.linear-algebra.linear-combination"}（linear combination）等于$\vb 0$，把属于同一个特征值的项归成一组。每一组的和要么是$\vb 0$，要么是属于这个特征值的特征向量。

不是$\vb 0$的那几组，属于不同的特征值，线性无关，加起来不会是$\vb 0$。所以每一组的和都是$\vb 0$。同一组里的向量来自一组基，系数就全是 0。

所以特征值有重复时，只要各个特征空间的基合起来够$n$个，照样能对角化（例 2）。

### 重数决定能不能对角化

先看:term[相似]{id="math.linear-algebra.similar"}的矩阵有什么相同。由[乘积的行列式](lesson:math.linear-algebra.determinant-properties#thm-det-product)，

$$
\begin{aligned}
\det(P^{-1}AP-\lambda I)&=\det\bigl(P^{-1}(A-\lambda I)P\bigr)\\
&=\det(P^{-1})\det(A-\lambda I)\det P\\
&=\det(A-\lambda I).
\end{aligned}
$$

最后一步用到${\det(P^{-1})\det P=1}$。

::anchor{id="thm-similar-charpoly"}
**相似的矩阵:term[特征多项式]{id="math.linear-algebra.characteristic-polynomial"}（characteristic polynomial）相同**　相似的矩阵有相同的特征多项式，因而有相同的:term[特征值]{id="math.linear-algebra.eigenvalue"}、:term[迹]{id="math.linear-algebra.trace"}（trace）和:term[行列式]{id="math.linear-algebra.determinant"}（determinant）。

读法：换一组:term[基]{id="math.linear-algebra.basis"}，矩阵的样子变了，这几样不变。

所以一个:term[线性算子]{id="math.linear-algebra.linear-operator"}（linear operator）在不同基下的矩阵，特征多项式都一样。可以说它是这个算子的特征多项式。

反过来不成立。开头的两个矩阵特征多项式相同，却不相似：要是相似，一个能对角化，另一个也就能。

一个特征值有两种重数，用特征多项式可以比较它们。

::anchor{id="thm-multiplicity"}
**:term[几何重数]{id="math.linear-algebra.geometric-multiplicity"}（geometric multiplicity）不超过:term[代数重数]{id="math.linear-algebra.algebraic-multiplicity"}（algebraic multiplicity）**　每个特征值的几何重数都不超过它的代数重数。$A$可以:term[对角化]{id="math.linear-algebra.diagonalization"}，当且仅当特征多项式的根都是实数，并且每个特征值的几何重数等于代数重数。

读法：代数重数说特征值是几重根，几何重数说它的:term[特征空间]{id="math.linear-algebra.eigenspace"}是几维。一个特征值是几重根，它的:term[线性无关]{id="math.linear-algebra.linearly-independent"}的:term[特征向量]{id="math.linear-algebra.eigenvector"}就至多有几个。根都是实数，每个特征值又都达到这个上限，才凑得齐$n$个。

:::proof
**证明思路**：先证第一句。设特征值$\lambda_0$的几何重数是$g$，取特征空间的一组基，再补成$\R^n$的一组基。补法见[线性算子的矩阵与相似](lesson:math.linear-algebra.similarity)第 6 题。

前$g$个基向量都被$A$变成自己的$\lambda_0$倍。所以在这组基下，矩阵的前$g$列只有主对角元$\lambda_0$，其余都是$0$。求它的特征多项式时，沿第一列[展开](lesson:math.linear-algebra.determinant-properties#thm-cofactor-expansion)，连做$g$次，就提出因子$(\lambda_0-\lambda)^g$。它和$A$的特征多项式相同，所以代数重数至少是$g$。

再证第二句。设不同的实数特征值是$\lambda_1,\dots,\lambda_s$，几何重数是$g_1,\dots,g_s$，代数重数是$a_1,\dots,a_s$。$n$次多项式的根连重数算至多$n$个，所以

$$
g_1+\dots+g_s\le a_1+\dots+a_s\le n .
$$

若$A$可以对角化，就有$n$个线性无关的特征向量。其中属于$\lambda_i$的至多$g_i$个。于是${n\le g_1+\dots+g_s}$，上面两处都只能取等号。前一处说各${g_i=a_i}$，后一处说根全是实数。

反过来，两处都取等号时，把各特征空间的基合在一起，正好是$n$个线性无关的特征向量。
:::

## 几何图像

:::anim{component="linear-map-2d"}
steps:
  - matrix: [[2, -1], [-1, 1]]
    label: |
      先作用$P^{-1}$，两个特征向量送到坐标轴上
  - matrix: [[2, 0], [0, 1]]
    label: |
      再作用$D$，横坐标乘$2$，纵坐标乘$1$
  - matrix: [[1, 1], [1, 2]]
    label: |
      最后作用$P$，送回原来的方向
range: { x: [-3, 5], y: [-2.5, 3.5] }
show: [grid, basis]
vectors:
  - x: 1
    y: 1
    label: |
      $\vb p_1$
  - x: 1
    y: 2
    label: |
      $\vb p_2$
:::

动画把${A=\begin{pmatrix}3&-1\\2&0\end{pmatrix}=PDP^{-1}}$拆成三步。$P$的两列是:term[特征向量]{id="math.linear-algebra.eigenvector"}${\vb p_1=(1,1)}$、${\vb p_2=(1,2)}$。$D$是$\begin{pmatrix}2&0\\0&1\end{pmatrix}$。

- 第一步把$\vb p_1$送到$\vb e_1$。$\vb p_2$同时送到$\vb e_2$。
- 第二步把两个坐标分别乘 2 和 1。$\vb e_1$变成$2\vb e_1$，$\vb e_2$不动。
- 第三步再送回去。$\vb p_1$最后变成$2\vb p_1$，$\vb p_2$回到原处。

三步合起来，正是[线性算子的矩阵与相似](lesson:math.linear-algebra.similarity)的动画里那个$A$。

## 例题

### 例 1　对角化一个二阶矩阵

把${A=\begin{pmatrix}4&1\\2&3\end{pmatrix}}$:term[对角化]{id="math.linear-algebra.diagonalization"}。

**为什么想到这么做**：先求:term[特征值]{id="math.linear-algebra.eigenvalue"}。两个特征值要是不同，就一定能对角化。再各取一个:term[特征向量]{id="math.linear-algebra.eigenvector"}排成$P$。

**推导**：${\tr A=7}$，${\det A=10}$，:term[特征多项式]{id="math.linear-algebra.characteristic-polynomial"}是

$$
\lambda^2-7\lambda+10=(\lambda-2)(\lambda-5).
$$

特征值是$2$和$5$，两者不同，能对角化。

- ${\lambda=2}$时，${A-2I=\begin{pmatrix}2&1\\2&1\end{pmatrix}}$，取$(1,-2)$。
- ${\lambda=5}$时，${A-5I=\begin{pmatrix}-1&1\\2&-2\end{pmatrix}}$，取$(1,1)$。

所以

$$
P=\begin{pmatrix}1&1\\-2&1\end{pmatrix},\qquad D=\begin{pmatrix}2&0\\0&5\end{pmatrix},\qquad A=PDP^{-1}.
$$

验算只要看${AP=PD}$，不用求$P^{-1}$。${A(1,-2)=(2,-4)}$，是 2 倍。${A(1,1)=(5,5)}$，是 5 倍。

$A$看上去把两个坐标搅在一起。换到$(1,-2)$、$(1,1)$这两个方向上，它只是一个乘 2，一个乘 5。

### 例 2　特征值相同，一个能对角化，一个不能

判断${A=\begin{pmatrix}1&1&1\\0&2&1\\0&0&1\end{pmatrix}}$和${B=\begin{pmatrix}1&1&0\\0&1&1\\0&0&2\end{pmatrix}}$能否:term[对角化]{id="math.linear-algebra.diagonalization"}。

**为什么想到这么做**：两个都是:term[上三角矩阵]{id="math.linear-algebra.upper-triangular-matrix"}（upper triangular matrix），:term[特征值]{id="math.linear-algebra.eigenvalue"}一眼读出，都是 1、1、2。

特征值 2 的:term[代数重数]{id="math.linear-algebra.algebraic-multiplicity"}是 1。它的:term[几何重数]{id="math.linear-algebra.geometric-multiplicity"}至少是 1，又不超过代数重数，所以也是 1。关键是二重的特征值 1，它的:term[特征空间]{id="math.linear-algebra.eigenspace"}是几维。

**推导**：先看$A$。

$$
A-I=\begin{pmatrix}0&1&1\\0&1&1\\0&0&0\end{pmatrix}
$$

的:term[秩]{id="math.linear-algebra.rank"}（rank）是$1$，特征空间是${3-1=2}$维，等于代数重数，所以$A$能对角化。属于 1 的:term[特征向量]{id="math.linear-algebra.eigenvector"}取$(1,0,0)$、$(0,1,-1)$，属于 2 的取$(1,1,0)$，于是

$$
P=\begin{pmatrix}1&0&1\\0&1&1\\0&-1&0\end{pmatrix},\qquad D=\begin{pmatrix}1&0&0\\0&1&0\\0&0&2\end{pmatrix}.
$$

再看$B$。

$$
B-I=\begin{pmatrix}0&1&0\\0&0&1\\0&0&1\end{pmatrix}
$$

的秩是 2，特征空间只有 1 维，小于代数重数 2，所以$B$不能对角化。

开头的问题就有了答案。特征值只说出根是几重，没有说:term[线性无关]{id="math.linear-algebra.linearly-independent"}的特征向量有几个。对二重的特征值 1，$A$有两个线性无关的特征向量，$B$只有一个。$B$少了一个，凑不成一组:term[基]{id="math.linear-algebra.basis"}。

## 常见误区

- 「有重复的:term[特征值]{id="math.linear-algebra.eigenvalue"}就不能:term[对角化]{id="math.linear-algebra.diagonalization"}。」:term[单位矩阵]{id="math.linear-algebra.identity-matrix"}（identity matrix）的特征值全是$1$，本身就是:term[对角矩阵]{id="math.linear-algebra.diagonal-matrix"}。例 2 的$A$也能对角化。要看的是每个:term[特征空间]{id="math.linear-algebra.eigenspace"}的:term[维数]{id="math.linear-algebra.dimension"}（dimension）够不够。
- 「:term[可逆]{id="math.linear-algebra.invertible"}的矩阵都能对角化。」两件事没有关系。例 2 的$B$可逆，却不能对角化。反过来，$\begin{pmatrix}1&0\\0&0\end{pmatrix}$不可逆，却已经是对角矩阵。
- 「$P$的各列可以随便排，$D$不用跟着变。」$P$的第$j$列是:term[特征向量]{id="math.linear-algebra.eigenvector"}。它属于哪个特征值，$D$的第$j$个主对角元就得是哪个。两边要按同一个顺序排。
