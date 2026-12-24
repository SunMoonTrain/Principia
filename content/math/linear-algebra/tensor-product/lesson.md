---
id: math.linear-algebra.tensor-product
title: |
  张量积
goal: |
  会写出两个向量空间的张量积的基，并把多重线性映射看成张量积上的线性映射。
prerequisites: [math.linear-algebra.dual-space]
minutes: 34
summary: |
  $V\otimes W$以$\vb b_i\otimes\vb c_j$为基；双线性映射就是它上面的线性映射。
status: reviewed
---

## 这一节要回答的问题

把平行四边形的一条边加长到 2 倍，面积就变成 2 倍。两条边都加长到 2 倍，面积却是 4 倍。

平面上以$\vb u$、$\vb v$为邻边的平行四边形，面积带上正负号，是${f(\vb u,\vb v)=u_1v_2-u_2v_1}$（见[行列式](lesson:math.linear-algebra.determinant#thm-signed-area)）。固定一条边，它对另一条边是:term[线性映射]{id="math.linear-algebra.linear-map"}（linear map）。两条边一起变，它就不是了，因为${f(2\vb u,2\vb v)=4f(\vb u,\vb v)}$。

取:term[基]{id="math.linear-algebra.basis"}（basis）、排成矩阵、算:term[秩]{id="math.linear-algebra.rank"}（rank），这一套办法是给线性映射准备的。能不能造出另一个空间，在那里面积真的是一个线性映射？

而且不只是面积。凡是由平面上两个向量定出、固定一个就对另一个线性的函数，都要能搬过去。这个空间该是几维的？

## 讲解

### 双线性映射

::anchor{id="def-bilinear"}
设$V$、$W$、$U$是:term[向量空间]{id="math.linear-algebra.vector-space"}（vector space），$V\times W$是所有有序对$(\vb v,\vb w)$组成的集合。:term[映射]{id="math.logic-sets.map"}（map）${f:V\times W\to U}$如果固定$\vb w$时对$\vb v$是:term[线性映射]{id="math.linear-algebra.linear-map"}、固定$\vb v$时对$\vb w$也是线性映射，就叫作:term[双线性映射]{id="math.linear-algebra.bilinear-map"}（bilinear map）。

读法：吃进两个向量，每次只动其中一个，它就按线性的规则变。

为什么这样定义：两个变量各自保持加法和:term[数乘]{id="math.linear-algebra.scalar-multiplication"}（scalar multiplication），就能像乘法那样逐项展开。$\vb b_1,\dots,\vb b_m$是$V$的一组:term[基]{id="math.linear-algebra.basis"}，$W$的一组基记作$\vb c_1$到$\vb c_n$。${\vb v=\sum_ix_i\vb b_i}$、${\vb w=\sum_jy_j\vb c_j}$时，

$$
f(\vb v,\vb w)=\sum_{i,j}x_iy_j\,f(\vb b_i,\vb c_j).
$$

所以$f$由$mn$个值$f(\vb b_i,\vb c_j)$完全决定。反过来，这$mn$个值可以随便指定，照上面的式子就得到一个双线性映射。

边界情况：两个变量同时乘以$2$，值乘的是$4$，不是$2$。所以把$(\vb v,\vb w)$看成一个整体时，双线性映射一般不是线性的。

三个或更多个变量时，照样可以定义。对每个变量都线性的映射，说它是:term[多重线性]{id="math.linear-algebra.multilinear"}（multilinear）的。[行列式](lesson:math.linear-algebra.determinant#def-determinant)对它的各列就是这样。

### 张量积

:term[线性映射]{id="math.linear-algebra.linear-map"}由:term[基]{id="math.linear-algebra.basis"}的:term[像]{id="math.linear-algebra.image"}（image）决定，这些像也可以随便指定。双线性的$f$由$mn$个值决定。两件事是同一个样子。所以只要造一个空间，让它的基正好对应$mn$对$(\vb b_i,\vb c_j)$，$f$就能搬过去。

::anchor{id="def-tensor-product"}
设$V$、$W$是:term[有限维]{id="math.linear-algebra.finite-dimensional"}（finite-dimensional）的:term[向量空间]{id="math.linear-algebra.vector-space"}，取$V$的基$\vb b_1,\dots,\vb b_m$和$W$的基$\vb c_1,\dots,\vb c_n$。以$mn$个记号$\vb b_i\otimes\vb c_j$为基的向量空间，叫作$V$和$W$的:term[张量积]{id="math.linear-algebra.tensor-product"}（tensor product），记作$V\otimes W$，它的元素叫作张量（tensor）。对$\vb v=\sum x_i\vb b_i$、$\vb w=\sum y_j\vb c_j$，规定$\vb v\otimes\vb w=\sum_{i,j}x_iy_j\,\vb b_i\otimes\vb c_j$。

读法：每一对基向量配一个新的基向量。两个向量的$\otimes$，就是把两组坐标两两相乘，当作新的坐标。

为什么这样定义：这样规定以后，$\otimes$也像乘法那样展开，

$$
\begin{aligned}
(\vb v+\vb v')\otimes\vb w&=\vb v\otimes\vb w+\vb v'\otimes\vb w,\\
(c\vb v)\otimes\vb w&=c(\vb v\otimes\vb w)=\vb v\otimes(c\vb w).
\end{aligned}
$$

对第二个因子也一样。所以${(\vb v,\vb w)\mapsto\vb v\otimes\vb w}$本身就是:term[双线性映射]{id="math.linear-algebra.bilinear-map"}。

边界情况：

- $V\otimes W$的:term[维数]{id="math.linear-algebra.dimension"}（dimension）是$mn$，是两个维数之积，不是之和。
- 两个空间都至少 2 维时，不是每个张量都写得成一个$\vb v\otimes\vb w$。$\vb b_1\otimes\vb c_1+\vb b_2\otimes\vb c_2$就不行，理由见几何图像。

把${T=\sum t_{ij}\,\vb b_i\otimes\vb c_j}$的系数排成矩阵。$t_{ij}$放在第$i$行、第$j$列。这样张量就和$m\times n$矩阵一一对应。说张量的系数矩阵时指的就是它，和线性方程组里的同名矩阵不是一回事。

$\vb v\otimes\vb w$的系数矩阵是一列乘以一行。列是$\vb v$的坐标，行是$\vb w$的坐标，乘出来的元素就是$x_iy_j$。

定义里先挑了两组基。换别的基再造一次，得到的会不会是另一个东西？不会，道理放在「换基时分量怎样变」里说。

### 双线性映射变成线性映射

::anchor{id="thm-universal"}
**:term[张量积]{id="math.linear-algebra.tensor-product"}把双线性变成线性**　对每个:term[双线性映射]{id="math.linear-algebra.bilinear-map"}$f:V\times W\to U$，恰有一个:term[线性映射]{id="math.linear-algebra.linear-map"}$F:V\otimes W\to U$，使对所有$\vb v$、$\vb w$都有$F(\vb v\otimes\vb w)=f(\vb v,\vb w)$。

读法：先做$\otimes$，再作用一个线性映射，就得到$f$。不线性的那一步，全交给了$\otimes$。

:::proof
**证明思路**：线性映射由:term[基]{id="math.linear-algebra.basis"}的:term[像]{id="math.linear-algebra.image"}决定。令${F(\vb b_i\otimes\vb c_j)=f(\vb b_i,\vb c_j)}$，则

$$
F(\vb v\otimes\vb w)=\sum_{i,j}x_iy_j\,f(\vb b_i,\vb c_j)=f(\vb v,\vb w),
$$

后一个等号用的是$f$双线性。所以这样的$F$存在。

再看唯一。对基向量$\vb b_i\otimes\vb c_j$，定理的要求就是$F$取$f(\vb b_i,\vb c_j)$，没有别的选择。基的像定了，$F$也就定了。
:::

开头的 4 倍就这样解释。${(2\vb u)\otimes(2\vb v)=4(\vb u\otimes\vb v)}$，张量自己已经变成了 4 倍。$F$是线性的，值也就跟着变成 4 倍。面积对应的$F$是什么样子，见例 1。

取值为数的双线性映射，叫作双线性函数（bilinear form）。由定理，$V\times W$上的双线性函数，和$V\otimes W$上的:term[线性函数]{id="math.linear-algebra.linear-functional"}（linear functional）一一对应。后者组成:term[对偶空间]{id="math.linear-algebra.dual-space"}（dual space）$(V\otimes W)^*$，是$mn$维的。

三个以上的因子也一样。$V_1\otimes\dots\otimes V_k$的基，是从每个空间各取一个基向量，拼成的$\vb b_{i_1}\otimes\dots\otimes\vb b_{i_k}$。它上面的线性映射，和$V_1\times\dots\times V_k$上对每个变量都线性的:term[映射]{id="math.logic-sets.map"}一一对应。

### 换基时分量怎样变

::anchor{id="thm-tensor-change"}
**每个指标各变一次**　设$V$、$W$换:term[基]{id="math.linear-algebra.basis"}时，向量的坐标分别按$[\vb v]'=Q[\vb v]$、$[\vb w]'=R[\vb w]$变，$Q$、$R$是两个空间的:term[基变换矩阵]{id="math.linear-algebra.change-of-basis-matrix"}（change-of-basis matrix）。那么$V\otimes W$中的张量在新基$\vb b_k'\otimes\vb c_l'$下的系数是$t'_{kl}=\sum_{i,j}q_{ki}r_{lj}t_{ij}$，写成矩阵是$T'=QTR\T$：两个指标各按自己空间的坐标变换变一次。

读法：系数$t_{ij}$有两个指标，一个管$V$，一个管$W$。换基时，$Q$从左边管行，$R$从右边管列。

:::proof
**证明思路**：先看$\vb b_k'\otimes\vb c_l'$为什么也是一组基。每个$\vb b_i$都能用新基展开，每个$\vb c_j$也能。由双线性，每个$\vb b_i\otimes\vb c_j$都是这些$\vb b_k'\otimes\vb c_l'$的:term[线性组合]{id="math.linear-algebra.linear-combination"}（linear combination）。所以这$mn$个张量:term[生成]{id="math.linear-algebra.span"}（span）整个$mn$维的空间，个数又正好，就是一组基。

再看系数。设两个向量的旧坐标排成列$\vb x$、$\vb y$。$\vb v\otimes\vb w$的旧系数就排成$\vb x\vb y\T$。用新坐标展开，新系数排成

$$
(Q\vb x)(R\vb y)\T=Q(\vb x\vb y\T)R\T .
$$

所以公式对$\vb v\otimes\vb w$成立。每个张量都是若干个这样的项之和，公式两边又都是线性的。所以公式对每个张量都成立。
:::

这也说明了:term[张量积]{id="math.linear-algebra.tensor-product"}和基的选法无关。用另一组基再造一个空间，把系数按这个公式对应起来，两个空间就:term[同构]{id="math.linear-algebra.isomorphism"}（isomorphism）。旧空间里的$\vb v\otimes\vb w$，对应的正是新空间里的$\vb v\otimes\vb w$。

两个因子是同一个空间、用同一组基时，${R=Q}$，系数按${T'=QTQ\T}$变。[能量-动量张量](lesson:physics.special-relativity.stress-energy-tensor)里「两个指标各变换一次」就是这个意思。那里的$Q$是:term[洛伦兹变换]{id="physics.special-relativity.lorentz-transformation"}（Lorentz transformation）的矩阵。

第二个因子换成$V^*$时，那个指标反着变。由[余向量的坐标跟着基变](lesson:math.linear-algebra.dual-space#thm-dual-change)，:term[余向量]{id="math.linear-algebra.covector"}（covector）的坐标写成一行，要在右边乘$Q^{-1}$。所以系数按${T'=QTQ^{-1}}$变。这和[线性算子的矩阵与相似](lesson:math.linear-algebra.similarity#thm-change-operator)里矩阵换基的式子一样，原因见第 8 题。

## 几何图像

![两张数表。左：上面一行是 w 的三个坐标 3、−1、2，左边一列是 v 的两个坐标 1、2，中间 2×3 的表是它们两两相乘：第一行 3、−1、2，第二行 6、−2、4；下面写着「v ⊗ w 的系数：xᵢyⱼ」「秩是 1」。右：2×2 的表，对角线上是 1，其余是 0；下面写着「b₁⊗c₁ + b₂⊗c₂ 的系数」「秩是 2，不能写成一个 v ⊗ w」](tensor-coefficients.svg)

左边取${\vb v=(1,2)}$、${\vb w=(3,-1,2)}$，画的是$\vb v\otimes\vb w$的系数。一列乘一行，每一行都是$\vb w$的坐标的倍数。所以这个$2\times3$矩阵的:term[秩]{id="math.linear-algebra.rank"}是$1$。

每个$\vb v\otimes\vb w$的系数都是一列乘一行，秩不超过$1$。右边是$\vb b_1\otimes\vb c_1+\vb b_2\otimes\vb c_2$的系数，秩是$2$。所以它写不成一个$\vb v\otimes\vb w$，至少要用两项。一般要用几项，见第 6 题。

## 例题

### 例 1　把面积变成线性函数

开头带正负号的面积${f(\vb u,\vb v)=u_1v_2-u_2v_1}$，是$\R^2\times\R^2$上的双线性函数。求$\R^2\otimes\R^2$上的:term[线性函数]{id="math.linear-algebra.linear-functional"}$F$，使${F(\vb u\otimes\vb v)=f(\vb u,\vb v)}$。结果用$T$的系数$t_{ij}$写出来。

**为什么想到这么做**：由定理，$F$由它在:term[基]{id="math.linear-algebra.basis"}$\vb e_i\otimes\vb e_j$上的值决定，这些值就是$f(\vb e_i,\vb e_j)$。

**推导**：四个值是

$$
\begin{aligned}
f(\vb e_1,\vb e_1)&=0,&f(\vb e_1,\vb e_2)&=1,\\
f(\vb e_2,\vb e_1)&=-1,&f(\vb e_2,\vb e_2)&=0.
\end{aligned}
$$

所以${F(T)=t_{12}-t_{21}}$。

验算：$\vb u\otimes\vb v$的系数里，${t_{12}=u_1v_2}$，${t_{21}=u_2v_1}$。代进去正是${u_1v_2-u_2v_1}$。

这就回答了开头的问题。合用的空间是$\R^2\otimes\R^2$，它是 4 维的。它不记两条边本身，记的是两条边的坐标两两相乘的四个积。面积在那里只是两个坐标相减。

只为面积这一个函数，用不着 4 维，记下面积这一个数就够了。可$\R^2\times\R^2$上的双线性函数，要 4 个值才定得下来，这 4 个值还可以随便指定。少于 4 维的空间上，定一个线性函数用不到 4 个数。要让它们个个都能搬过去，4 维是最少的。

$F$还能作用在写不成$\vb u\otimes\vb v$的张量上，例如${F(\vb e_1\otimes\vb e_2-\vb e_2\otimes\vb e_1)=1-(-1)=2}$。这个张量不来自哪一对边，值照样由线性定了下来。

### 例 2　换一组基，同一个张量的系数变了

取$\R^2\otimes\R^2$里的${T=\vb e_1\otimes\vb e_1+\vb e_2\otimes\vb e_2}$。两个因子都换成:term[基]{id="math.linear-algebra.basis"}${\vb b_1'=(1,0)}$、${\vb b_2'=(1,1)}$，求$T$的新系数。

**为什么想到这么做**：两个因子用同一组基，公式是${T'=QTQ\T}$。$Q$把标准坐标换成新坐标，是新基排成的矩阵的逆。

**推导**：新基排成的矩阵，和它的逆$Q$是

$$
\begin{pmatrix}1&1\\0&1\end{pmatrix},\qquad Q=\begin{pmatrix}1&-1\\0&1\end{pmatrix}.
$$

$T$的旧系数排成:term[单位矩阵]{id="math.linear-algebra.identity-matrix"}（identity matrix）$I$，所以

$$
T'=QQ\T=\begin{pmatrix}1&-1\\0&1\end{pmatrix}\begin{pmatrix}1&0\\-1&1\end{pmatrix}=\begin{pmatrix}2&-1\\-1&1\end{pmatrix}.
$$

写开就是

$$
T=2\,\vb b_1'\otimes\vb b_1'-\vb b_1'\otimes\vb b_2'-\vb b_2'\otimes\vb b_1'+\vb b_2'\otimes\vb b_2' .
$$

验算：把${\vb b_1'=\vb e_1}$、${\vb b_2'=\vb e_1+\vb e_2}$代进去展开，再逐项数系数。

- $\vb e_1\otimes\vb e_1$的系数是${2-1-1+1=1}$。
- $\vb e_1\otimes\vb e_2$和$\vb e_2\otimes\vb e_1$的系数都是${-1+1=0}$。
- $\vb e_2\otimes\vb e_2$的系数是$1$。

四个数从$1,0,0,1$变成了$2,-1,-1,1$，张量还是原来那一个。所以报系数的时候，要说清是在哪组基下。

## 常见误区

- 「$\dim(V\otimes W)=\dim V+\dim W$。」那是有序对的集合$V\times W$按:term[分量]{id="math.linear-algebra.component"}（component）运算时的:term[维数]{id="math.linear-algebra.dimension"}。:term[张量积]{id="math.linear-algebra.tensor-product"}的维数是乘积。例如$\R^2\times\R^3$是 5 维的，$\R^2\otimes\R^3$是 6 维的。
- 「$V\otimes W$的元素都形如$\vb v\otimes\vb w$。」形如$\vb v\otimes\vb w$的，系数排成的矩阵:term[秩]{id="math.linear-algebra.rank"}不超过$1$。秩为$2$的就不是。
- 「$\vb v\otimes\vb w=\vb w\otimes\vb v$。」一般不相等。在$\R^2\otimes\R^2$里，$\vb e_1\otimes\vb e_2$和$\vb e_2\otimes\vb e_1$是两个不同的:term[基]{id="math.linear-algebra.basis"}向量。
- 「$(2\vb v)\otimes(2\vb w)=2(\vb v\otimes\vb w)$。」两个因子各提出一个$2$，结果是$4(\vb v\otimes\vb w)$。
