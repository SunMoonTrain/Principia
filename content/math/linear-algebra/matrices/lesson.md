---
id: math.linear-algebra.matrices
title: |
  矩阵与矩阵乘法
goal: |
  会计算矩阵与向量、矩阵与矩阵的乘积，并把$A\vb{x}$理解成$A$的各列的线性组合。
prerequisites: [math.linear-algebra.linear-systems]
minutes: 28
summary: |
  $A\vb x$是$A$各列的线性组合；$AB$的第$j$列是$A$乘$B$的第$j$列。
status: reviewed
---

## 这一节要回答的问题

电脑里存着两个数$x$和$y$，开始时都是 1。操作甲是把$y$加到$x$上。操作乙反过来，把$x$加到$y$上。先甲后乙，和先乙后甲，结果一样吗？

再想省事一点。有一百万对这样的数，每一对都要依次做完同样的十步，每一步是甲或者乙。能不能先把十步并成一步，每一对只算一次？

两个问题都可以用矩阵的乘法来答。两张数表该怎样「相乘」？这种乘法和数的乘法有什么不同？

## 讲解

### 矩阵的加法与数乘

::anchor{id="def-matrix-operations"}
两个$m\times n$矩阵相加，是把对应位置上的数相加；数$c$乘矩阵$A$，是把$A$的每个数都乘以$c$；所有数都是$0$的矩阵叫作:term[零矩阵]{id="math.linear-algebra.zero-matrix"}（zero matrix），记作$O$；行数等于列数的矩阵叫作:term[方阵]{id="math.linear-algebra.square-matrix"}（square matrix），$n\times n$的方阵也叫$n$阶方阵。

读法：加法和:term[数乘]{id="math.linear-algebra.scalar-multiplication"}（scalar multiplication）都是逐个位置进行，和向量的做法一样。例如

$$
\begin{pmatrix}1&2\\3&4\end{pmatrix}+2\begin{pmatrix}0&1\\1&0\end{pmatrix}=\begin{pmatrix}1&4\\5&4\end{pmatrix}.
$$

为什么这样定义：矩阵也是一组数，只是排成了行和列。照搬向量的做法，[向量与线性运算](lesson:math.linear-algebra.vectors#thm-laws)里的八条运算律就照样成立。只有一列的矩阵就是向量，$\R^m$中的向量正是$m\times1$矩阵。

边界情况：大小不同的矩阵不能相加，$2\times3$矩阵和$3\times2$矩阵的和没有意义。

### 矩阵乘向量

[线性方程组与高斯消元](lesson:math.linear-algebra.linear-systems)里，方程组写成了向量形式${x_1\vb a_1+\dots+x_n\vb a_n=\vb b}$，$\vb a_j$是:term[系数矩阵]{id="math.linear-algebra.coefficient-matrix"}（coefficient matrix）的第$j$列。左边由系数矩阵和未知数排成的向量决定，下面就把它规定成两者的乘积。

::anchor{id="def-matrix-vector"}
设$A$是$m\times n$矩阵，各列依次是$\vb a_1,\dots,\vb a_n$，$\vb x=(x_1,\dots,x_n)$，规定$A\vb x=x_1\vb a_1+x_2\vb a_2+\dots+x_n\vb a_n$，它是$\R^m$中的向量，叫作矩阵$A$与向量$\vb x$的乘积。

读法：$A\vb x$是$A$的各列的:term[线性组合]{id="math.linear-algebra.linear-combination"}（linear combination），$\vb x$的各个:term[分量]{id="math.linear-algebra.component"}（component）是系数。

为什么这样定义：有了它，整个:term[线性方程组]{id="math.linear-algebra.linear-system"}（system of linear equations）就简写成${A\vb x=\vb b}$，$A$是它的系数矩阵。方程组有没有解，就是$\vb b$是不是$A$的各列的线性组合。

边界情况：$\vb x$的分量个数必须等于$A$的列数。乘:term[标准基向量]{id="math.linear-algebra.standard-basis-vector"}（standard basis vector）$\vb e_j$就取出第$j$列，即${A\vb e_j=\vb a_j}$。

::anchor{id="thm-row-rule"}
**按行计算**　$A\vb x$的第$i$个分量，是$A$的第$i$行与$\vb x$的分量对应相乘再相加：$(A\vb x)_i=a_{i1}x_1+a_{i2}x_2+\dots+a_{in}x_n$；并且$A(\vb x+\vb y)=A\vb x+A\vb y$，$A(c\vb x)=c(A\vb x)$。

:::proof
**证明思路**：第$j$列的第$i$个分量是$a_{ij}$。所以各列组合起来，第$i$个分量是${x_1a_{i1}+\dots+x_na_{in}}$。这正是第$i$行与$\vb x$对应相乘再相加。后两个等式，逐个分量由数的运算律得到。
:::

读法：按列看，$A\vb x$是各列的组合，适合想它是什么。按行看，每个分量是一行与$\vb x$对应相乘再相加，适合动手算。方程组里第$i$个方程的左边，正是$A\vb x$的第$i$个分量。

学过[点积、长度与夹角](lesson:math.linear-algebra.dot-product)的话，对应相乘再相加就是这一行与$\vb x$的:term[点积]{id="math.linear-algebra.dot-product"}（dot product）。

开头的两个操作都是矩阵乘向量。操作甲把$(x,y)$变成$(x+y,y)$，操作乙把它变成$(x,x+y)$：

$$
\begin{pmatrix}1&1\\0&1\end{pmatrix}\begin{pmatrix}x\\y\end{pmatrix}=\begin{pmatrix}x+y\\y\end{pmatrix},\qquad
\begin{pmatrix}1&0\\1&1\end{pmatrix}\begin{pmatrix}x\\y\end{pmatrix}=\begin{pmatrix}x\\x+y\end{pmatrix}.
$$

### 矩阵乘法

向量$\vb x$先用$B$乘，再用$A$乘。能不能只用一个矩阵，一次得到同样的结果？

::anchor{id="def-matrix-product"}
设$A$是$m\times n$矩阵，$B$是$n\times p$矩阵，各列是$\vb b_1,\dots,\vb b_p$，规定$AB$是以$A\vb b_1,\dots,A\vb b_p$为各列的$m\times p$矩阵，这种运算叫作:term[矩阵乘法]{id="math.linear-algebra.matrix-multiplication"}（matrix multiplication）；按行计算，$AB$第$i$行第$j$列的数是$A$的第$i$行与$B$的第$j$列对应相乘再相加，即$\sum_{k=1}^na_{ik}b_{kj}$。

读法：把$B$的每一列分别用$A$乘一遍，再按原来的次序排好。要算某个位置上的数，就取左边矩阵的一行、右边矩阵的一列，对应相乘再相加。

为什么这样定义：要让${(AB)\vb x=A(B\vb x)}$对每个$\vb x$成立。矩阵乘向量时，和可以拆开，倍数可以提出来，所以右边是

$$
\begin{aligned}
A(B\vb x)&=A(x_1\vb b_1+\dots+x_p\vb b_p)\\
&=x_1A\vb b_1+\dots+x_pA\vb b_p .
\end{aligned}
$$

这正是以$A\vb b_1,\dots,A\vb b_p$为各列的矩阵乘$\vb x$。

边界情况：$A$的列数等于$B$的行数，$AB$才有定义。$1\times n$矩阵乘$n\times1$矩阵得到$1\times1$矩阵。里面唯一的数，就是两者对应位置上的数的乘积之和。

::anchor{id="thm-product-laws"}
**矩阵乘法的运算律**　在乘积有定义时：(1) $(AB)C=A(BC)$；(2) $A(B+C)=AB+AC$，$(A+B)C=AC+BC$；(3) $c(AB)=(cA)B=A(cB)$。

:::proof
**证明思路**：(1) 比较第$j$列。把$C$的这一列记作$\vb c_j$。左边的第$j$列是$(AB)\vb c_j$，右边的是$A(B\vb c_j)$。上面刚说明过，两者相等。

(2)、(3) 用按行计算的公式，逐个位置都是数的运算律。
:::

读法：括号加在哪里都一样，乘法对加法可以拆开，数可以提出来。但是次序不能随便换。$AB$和$BA$可能一个有定义、一个没有，都有定义时也常常不相等（例 2）。

这就回答了开头的第二个问题。十步操作各对应一个$2\times2$矩阵，依次是$A_1,\dots,A_{10}$。先把它们乘成一个矩阵${A_{10}\cdots A_2A_1}$，每一对数就只要乘这一个矩阵。先做的写在右边，因为它最先碰到$\vb x$。

### 对角矩阵与单位矩阵

::anchor{id="def-identity"}
:term[方阵]{id="math.linear-algebra.square-matrix"}中$a_{11},a_{22},\dots,a_{nn}$所在的斜线叫作主对角线（main diagonal），主对角线以外的数都是$0$的方阵叫作:term[对角矩阵]{id="math.linear-algebra.diagonal-matrix"}（diagonal matrix），记作$\operatorname{diag}(d_1,\dots,d_n)$；主对角线上都是$1$的对角矩阵叫作:term[单位矩阵]{id="math.linear-algebra.identity-matrix"}（identity matrix），记作$I$，要写明阶数时记作$I_n$。

为什么这样定义：对角矩阵乘向量特别简单，

$$
\operatorname{diag}(d_1,\dots,d_n)\,\vb x=(d_1x_1,\dots,d_nx_n).
$$

读法：各个:term[分量]{id="math.linear-algebra.component"}分别乘上自己的那个数，互不相干。单位矩阵是每个数都取$1$的情形，所以${I\vb x=\vb x}$，什么也不改变。于是对$m\times n$矩阵$A$，${I_mA=A=AI_n}$。单位矩阵在:term[矩阵乘法]{id="math.linear-algebra.matrix-multiplication"}里的作用，相当于数$1$。

边界情况：矩阵和自己相乘，要求行数等于列数，所以只有方阵才有幂${A^2=AA}$、${A^3=AAA}$。由结合律，怎样加括号都一样。

## 几何图像

![两幅图。左：从原点出发的两个向量 a₁ 和 a₂，先把 a₁ 伸长到 1.5 倍，再接上 a₂，到达 Ax，虚线围成平行四边形，下方写着 Ax = 1.5a₁ + 1a₂。右：三个小方格表，A 是 2 行 3 列，B 是 3 行 2 列，AB 是 2 行 2 列；A 的第 1 行和 B 的第 2 列涂了颜色，AB 第 1 行第 2 列的 7 也涂了颜色，下方写着 1 · 1 + 2 · 3 + 0 · (−2) = 7，第 1 行与第 2 列对应相乘再相加](matrix-products.svg)

左图是${A=\begin{pmatrix}2&-1\\1&1\end{pmatrix}}$、${\vb x=(1.5,1)}$的情形。两列是${\vb a_1=(2,1)}$、${\vb a_2=(-1,1)}$。乘积是它们的:term[线性组合]{id="math.linear-algebra.linear-combination"}${1.5\vb a_1+\vb a_2=(2,2.5)}$。

右图是按行计算的:term[矩阵乘法]{id="math.linear-algebra.matrix-multiplication"}。要算$AB$第 1 行第 2 列的数，就取$A$的第 1 行、$B$的第 2 列，对应相乘再相加。

## 例题

### 例 1　按列和按行算$A\vb x$

设${A=\begin{pmatrix}1&2\\3&4\\5&6\end{pmatrix}}$，${\vb x=(1,-1)}$，求$A\vb x$。

**为什么想到这么做**：$A$有两列，$\vb x$有两个:term[分量]{id="math.linear-algebra.component"}，乘积有定义，是$\R^3$中的向量。按列算看清它是什么，按行算做个验算。

**推导**：按列，

$$
A\vb x=1\cdot(1,3,5)+(-1)\cdot(2,4,6)=(-1,-1,-1).
$$

按行，三个分量依次是${1-2=-1}$、${3-4=-1}$、${5-6=-1}$，结果相同。

系数是$1$和$-1$，所以$A\vb x$就是第一列减去第二列。第二列的每个数都比第一列的大 1，差的三个分量就都是$-1$。

### 例 2　$AB$与$BA$

设${A=\begin{pmatrix}1&1\\0&1\end{pmatrix}}$，${B=\begin{pmatrix}1&0\\1&1\end{pmatrix}}$，它们就是开头的操作甲和操作乙。求$AB$和$BA$。

**为什么想到这么做**：两个都是$2\times2$:term[方阵]{id="math.linear-algebra.square-matrix"}，两种次序的乘积都有定义。按行计算，逐个位置算出来比较。

**推导**：

$$
\begin{aligned}
AB&=\begin{pmatrix}1\cdot1+1\cdot1&1\cdot0+1\cdot1\\0\cdot1+1\cdot1&0\cdot0+1\cdot1\end{pmatrix}=\begin{pmatrix}2&1\\1&1\end{pmatrix},\\
BA&=\begin{pmatrix}1\cdot1+0\cdot0&1\cdot1+0\cdot1\\1\cdot1+1\cdot0&1\cdot1+1\cdot1\end{pmatrix}=\begin{pmatrix}1&1\\1&2\end{pmatrix}.
\end{aligned}
$$

两者不相等，:term[矩阵乘法]{id="math.linear-algebra.matrix-multiplication"}不满足交换律。

回到开头：两个数都是 1，先甲后乙要乘$BA$，得${(1+1,\ 1+2)=(2,3)}$。先乙后甲要乘$AB$，得${(2+1,\ 1+1)=(3,2)}$。次序换了，结果就不同。

## 常见误区

- 「:term[矩阵乘法]{id="math.linear-algebra.matrix-multiplication"}就是对应位置相乘。」那是另一种运算（第 7 题）。右图里相乘的两个矩阵，一个是$2\times3$，一个是$3\times2$。它们的位置根本对不上，乘积却有定义。
- 「${AB=O}$，就有${A=O}$或${B=O}$。」${A=\begin{pmatrix}0&1\\0&0\end{pmatrix}}$不是:term[零矩阵]{id="math.linear-algebra.zero-matrix"}，可${A^2=O}$。
- 「${(A+B)^2=A^2+2AB+B^2}$。」展开是${A^2+AB+BA+B^2}$。只有${AB=BA}$时，中间两项才能合并成$2AB$。
- 「$AB$有定义，$BA$也有定义。」$2\times3$矩阵可以乘$3\times4$矩阵。反过来，$3\times4$矩阵的列数是 4，和$2\times3$矩阵的行数对不上，就不能乘。
