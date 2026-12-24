---
id: math.representation-theory.representations
title: |
  群表示
goal: |
  会把群表示写成从群到可逆矩阵群的同态，由群作用写出置换表示，并判断两个表示是否等价。
prerequisites: [math.abstract-algebra.homomorphisms, math.abstract-algebra.group-actions, math.linear-algebra.complex-eigenvalues]
minutes: 111
summary: |
  表示是群到可逆矩阵群的同态；同一个$P$换基，换得过去才等价。
status: reviewed
---

## 这一节要回答的问题

方块舞（square dance）有四对舞伴，各守正方形的一边。这里设想得简单些：四个人各站正方形的一个角，听口令换位子。原来挨着的两个人，换完还得挨着。

这样的换法一共 8 种，就是正方形的 8 个对称（symmetry）。甲来记舞谱，每个口令画一张 4 行 4 列的表，哪个角上的人去了哪个角，就在那一格写 1，别的格写 0。乙先在地上画好坐标轴，每个口令只记一个 2 行 2 列的矩阵，写明地上的点各去了哪里。

一本每页 16 个数，一本每页 4 个数，记的是同一支舞。薄的那本漏了什么没有？这两本能算一回事吗？

## 讲解

### 两本舞谱

这 8 种换法，接连做两种，还是其中一种，组成的就是二面体群（dihedral group）$D_4$。正方形的中心放在原点，边和坐标轴平行，边长取 2。从右上角起逆时针编号，1 到 4 号角的坐标依次是

$$
(1,1),\quad(-1,1),\quad(-1,-1),\quad(1,-1).
$$

先记两个口令。$r$是大家逆时针挪一个角，也就是绕中心转$90^\circ$。$s$是左右对调，也就是沿竖直的$y$轴翻折。口令认的是地上的位置，不认人：喊$r$的时候，不管谁站在 1 号角，都走到 2 号角。

甲的写法是，第$x$列写站在$x$号角的人去哪里。去了$y$号角，就在第$y$行写 1。所以

$$
r:\ \begin{pmatrix}0&0&0&1\\1&0&0&0\\0&1&0&0\\0&0&1&0\end{pmatrix},\qquad s:\ \begin{pmatrix}0&1&0&0\\1&0&0&0\\0&0&0&1\\0&0&1&0\end{pmatrix}.
$$

这张表可以真的拿来算。四个角上的人依次记作$a,b,c,d$，排成一列，左边乘上$r$的矩阵，得到$d,a,b,c$。1 号角现在站的是$d$，他是从 4 号角走来的。

乙的写法是，$(x,y)$走到哪里，就写出那个线性变换（linear transformation）的矩阵：

$$
r:\ \begin{pmatrix}0&-1\\1&0\end{pmatrix},\qquad s:\ \begin{pmatrix}-1&0\\0&1\end{pmatrix}.
$$

现在喊两个口令，先$s$后$r$，合起来记作$rs$。站在 1 号角的先到 2 号角，再到 3 号角。站在 2 号角的先到 1 号角，再回到 2 号角。

同样一查，3 号角的人去了 1 号角，4 号角的人回到 4 号角。所以$rs$是斜着翻，只有 1、3 两个角对调。

不看舞，光把矩阵乘起来，甲的两张表得到

$$
\begin{pmatrix}0&0&0&1\\1&0&0&0\\0&1&0&0\\0&0&1&0\end{pmatrix}\begin{pmatrix}0&1&0&0\\1&0&0&0\\0&0&0&1\\0&0&1&0\end{pmatrix}=\begin{pmatrix}0&0&1&0\\0&1&0&0\\1&0&0&0\\0&0&0&1\end{pmatrix}.
$$

第 1 列的 1 在第 3 行，第 3 列的 1 在第 1 行，正是 1、3 对调。乙的两个矩阵也乘一遍：

$$
\begin{pmatrix}0&-1\\1&0\end{pmatrix}\begin{pmatrix}-1&0\\0&1\end{pmatrix}=\begin{pmatrix}0&-1\\-1&0\end{pmatrix}.
$$

它把$(1,1)$送到$(-1,-1)$，把$(-1,1)$留在原处，还是 1、3 对调。

再试一个。左右对调，逆时针挪一格，再左右对调，合起来应该是顺时针挪一格，也就是$srs=r^{-1}$。乙的矩阵乘出来是

$$
\begin{pmatrix}-1&0\\0&1\end{pmatrix}\begin{pmatrix}0&-1\\1&0\end{pmatrix}\begin{pmatrix}-1&0\\0&1\end{pmatrix}=\begin{pmatrix}0&1\\-1&0\end{pmatrix},
$$

果然是顺时针转$90^\circ$。甲的三张表乘起来也一样，读者可以自己核一遍。

两本舞谱都守着同一条规矩：先接连做、再抄成矩阵，和先抄成矩阵、再相乘，结果一样。靠这条规矩，记下来的矩阵才能替口令去算。

### 为什么要换成矩阵

在群（group）里，两个元素只能乘。「逆时针挪一格」和「左右对调」相加，这句话没有意思。换成矩阵，加减、乘以一个数、求特征值（eigenvalue）、解方程组，就都能做了。

看一个群里问不出来的问题：把四个旋转加起来，得到什么？在乙的册子里，

$$
\begin{pmatrix}1&0\\0&1\end{pmatrix}+\begin{pmatrix}0&-1\\1&0\end{pmatrix}+\begin{pmatrix}-1&0\\0&-1\end{pmatrix}+\begin{pmatrix}0&1\\-1&0\end{pmatrix}=\begin{pmatrix}0&0\\0&0\end{pmatrix}.
$$

它说的是，任取一个点，转出四个像，四个像的平均总落在正中心。甲的四张表加起来，16 个数全是 1。它说的是，四个旋转轮一遍，每个人在每个角上恰好各站一次。

把一个东西的对称收成一个群，再把群换成矩阵。这样就能用线性代数去查，这些对称限制了什么。量子力学里给状态分类，用的也是这个办法，[对称性与守恒量](lesson:physics.quantum-mechanics.symmetries)里提过。

### 表示的定义

::anchor{id="def-general-linear-group"}
设$V$是复数上的有限维（finite-dimensional）向量空间（vector space），不是只有零向量的空间。$V$上的可逆（invertible）线性算子（linear operator）全体，在复合（composition）下组成群，记作$\GL(V)$，叫作一般线性群（general linear group）。$n$阶可逆复矩阵全体对乘法组成的群记作$\GL(n,\C)$。

为什么是群：可逆算子接连做，倒回去做，都还是可逆算子。什么都不动的算子$I$是单位元（identity element）。

$V$是$n$维时，取定一组基（basis），每个算子就写成一个$n$阶矩阵，接连做变成矩阵相乘。所以$\GL(V)$和$\GL(n,\C)$同构（isomorphic），可以换着说。

::anchor{id="def-representation"}
设$G$是群，$V$是复数上的有限维向量空间，不是只有零向量的空间。群同态（group homomorphism）${\rho:G\to\GL(V)}$叫作$G$在$V$上的:term[表示]{id="math.representation-theory.representation"}（representation）。也就是说，每个$\rho(g)$都是$V$上的可逆线性算子，并且对任意${g,h\in G}$都有${\rho(gh)=\rho(g)\rho(h)}$。$V$的维数（dimension）叫作这个表示的维数，也叫次数（degree）。

读法：给群里每个元素配一个可逆的矩阵，群里怎样乘，矩阵就怎样乘。

$\rho$已经说定时，$\rho(g)\vb v$简写成$g\vb v$。人们也常说「表示$V$」，只写空间，不写$\rho$。乘法的要求这时写成${(gh)\vb v=g(h\vb v)}$，靠近$\vb v$的先做。

这正是[群作用](lesson:math.abstract-algebra.group-actions#def-group-action)（group action）的第二条。所以表示就是群在向量空间上的作用，只是多要求一条，每个元素的挪法都是线性的。

为什么要可逆：每个对称都能撤回，撤回的那一步也要有矩阵。假如把每个元素都配上零矩阵，乘法倒是配得上，可是什么也算不出来。

反例：把乙的每个矩阵都乘以 2。$r$、$s$的两个新矩阵相乘，是原来的 4 倍，而$rs$的新矩阵只是原来的 2 倍。乘法对不上，它不是表示。

边界情况：

- 定义没有要求群有限。给每个整数$n$配上一个数$2^n$，就是整数加法群$\Z$的一个 1 维的表示。乘法配得上，因为${2^{m+n}=2^m2^n}$。
- 矩阵里的数全是实数时，照样看成复矩阵。乙的$2\times2$矩阵，今后既看成在$\R^2$上转，也看成作用在$\C^2$上。
- 同一个群有许多表示，甲、乙两本就是$D_4$的两个。说「$D_4$的矩阵」以前，先要说清是哪一个表示。

### 在复数上做线性代数

为什么用复数：[$n$阶复矩阵（$n\ge1$）总有特征值](lesson:math.linear-algebra.complex-eigenvalues#def-complex-eigenvalue)。乙的$r$在实数里一个特征向量（eigenvector）也没有，在复数里有$i$和$-i$两个特征值。

线性代数的许多小节写的是实数。基、维数、秩（rank）、相似（similar）、行列式、特征多项式（characteristic polynomial）、迹（trace）都是这样。有关的定理，证明大多只用到加减乘除，换成复数照样成立，以后直接用。不能照搬的是下面三类：

- 证明里用到「数是实数」的。比如[复特征值成对出现](lesson:math.linear-algebra.complex-eigenvalues#thm-conjugate-pairs)，说的是实矩阵。复矩阵$\begin{pmatrix}i&0\\0&1\end{pmatrix}$的特征值是$i$和$1$，两个不是一对共轭。
- 只算实数特征值的，见[对角化](lesson:math.linear-algebra.diagonalization)（diagonalization）那一节。复数特征值也算进来，这个限制就去掉。$n$阶复矩阵只要有$n$个互不相同的特征值，就能对角化。
- 牵涉长度、夹角、面积、体积的。这一节用不到，用到的时候再说。

### 由定义立刻得到的两件事

::anchor{id="thm-representation-basic"}
**定理**　设$\rho$是群$G$的:term[表示]{id="math.representation-theory.representation"}，$e$是$G$的单位元，${g\in G}$。(1) ${\rho(e)=I}$，${\rho(g^{-1})=\rho(g)^{-1}}$。(2) 若$G$是有限群（finite group），有$N$个元素，则${\rho(g)^N=I}$，并且$\rho(g)$的每个特征值$\lambda$都满足${\lambda^N=1}$。

读法：什么都不动，矩阵就是单位矩阵。撤回一个口令，矩阵就取逆。在有限群里，每个矩阵乘上若干次总会回到单位矩阵，特征值的模都是 1。

:::proof
**证明**：(1) 是[同态保持单位元、逆元和幂](lesson:math.abstract-algebra.homomorphisms#thm-hom-basic)，这里把$\GL(V)$当作同态的去处，它的单位元是$I$。

(2) 由[拉格朗日定理的推论](lesson:math.abstract-algebra.cosets-lagrange#thm-order-divides)，${g^N=e}$。同态保持幂，所以

$$
\rho(g)^N=\rho(g^N)=\rho(e)=I.
$$

设${\rho(g)\vb v=\lambda\vb v}$，${\vb v\ne\vb 0}$。两边反复用$\rho(g)$作用，得${\rho(g)^N\vb v=\lambda^N\vb v}$。左边是$\vb v$，所以${\lambda^N\vb v=\vb v}$，${\lambda^N=1}$。
:::

乙的$r$，特征值是$\pm i$，它们的 8 次方都是 1，对得上。某个正整数次幂等于 1 的复数，叫作:term[单位根]{id="math.complex-analysis.root-of-unity"}（root of unity）。

「有限」不能去掉。刚才$\Z$的那个例子，${n=1}$配的数是$2$，特征值就是 2，乘多少次也回不到 1。

### 只要核对几条式子

$D_4$有 8 个元素，任取两个相乘，要核 64 个等式。可是 8 个元素都由$r$、$s$乘出来，能不能只管这两个？

拿正三角形的$D_3$试一次。这里$r$是逆时针转$120^\circ$，$s$还是左右对调。两条老规矩照样成立：翻两次复原，翻、转、再翻就是倒着转。只要两个矩阵守住这两条，是不是就行了？

最省事的办法，是两个口令用同一个矩阵：

$$
R=S=\begin{pmatrix}0&1\\1&0\end{pmatrix}.
$$

它自乘得$I$，所以${S^2=I}$。又有${SRS=S^3=S}$，正是$R^{-1}$。两条都守住了，可是照样不行。转三次$120^\circ$应该回到原处，${R^3=R}$，矩阵却没有回到$I$。

漏掉的是${r^3=e}$。补上这一条，够不够呢？先看只有一个生成元（generator）的情形。

::anchor{id="thm-cyclic-criterion"}
**定理**　设$n$是正整数，$A$是复方阵，${A^n=I}$。则${\rho([k])=A^k}$给出加法群$\Z_n$的一个:term[表示]{id="math.representation-theory.representation"}，并且把$[1]$送到$A$的表示只有这一个。

读法：$\Z_n$的表示，就是一个乘$n$次回到$I$的矩阵。

:::proof
**证明**：由${A^n=I}$，$A$可逆。设${[k]=[l]}$，则$k-l$是$n$的倍数。这时${A^{k-l}=I}$，即${A^k=A^l}$。所以规定不依赖代表元，是良定义的（well-defined）。

又${A^{k+l}=A^kA^l}$，所以$\rho$是同态。反过来，设表示$\rho'$把$[1]$送到$A$。同态保持幂，所以${\rho'([k])=A^k}$，它就是$\rho$。
:::

二面体群$D_n$多一个翻折。先看清它的元素怎样写、怎样乘。

::anchor{id="thm-dihedral-normal-form"}
**定理**　设${n\ge3}$，$D_n$是正$n$边形的二面体群，$r$是逆时针转$\frac{360^\circ}n$，$s$是沿一条取定的对称轴翻折。则${r^n=e}$，${s^2=e}$，${srs=r^{-1}}$，并且$D_n$的每个元素都能写成$r^ks^j$，${0\le k\le n-1}$，$j$取$0$或$1$，写法只有一种。

读法：正$n$边形的对称，要么光转，要么先翻一下再转。翻过去转，再翻回来，就成了往反方向转。

:::proof
**证明**：前两条就是转$n$次满一圈、翻两次复原。取坐标轴，使$s$的对称轴是$y$轴，记${\theta=\frac{360^\circ}n}$，则

$$
\begin{pmatrix}-1&0\\0&1\end{pmatrix}\begin{pmatrix}\cos\theta&-\sin\theta\\\sin\theta&\cos\theta\end{pmatrix}\begin{pmatrix}-1&0\\0&1\end{pmatrix}=\begin{pmatrix}\cos\theta&\sin\theta\\-\sin\theta&\cos\theta\end{pmatrix}.
$$

右边是顺时针转$\theta$，所以${srs=r^{-1}}$。

$e,r,\dots,r^{n-1}$是$n$个不同的旋转。$s,rs,\dots,r^{n-1}s$由消去律（cancellation law）也两两不同。它们都不是旋转，因为假如$r^ks$是旋转，左乘$r^{-k}$，$s$也成了旋转。

一共写出了$2n$个不同的元素，而[$D_n$恰有$2n$个元素](lesson:math.abstract-algebra.groups#def-dihedral-group)。所以每个元素都写到了，写法也只有一种。
:::

::anchor{id="thm-dihedral-criterion"}
**定理**　设${n\ge3}$，$r$、$s$是二面体群$D_n$里转$\frac{360^\circ}n$的旋转和一个取定的翻折。设$R$、$S$是同阶的复方阵，满足${R^n=I}$，${S^2=I}$，${SRS=R^{-1}}$。则恰有一个$D_n$的表示$\rho$，使${\rho(r)=R}$，${\rho(s)=S}$，它是${\rho(r^ks^j)=R^kS^j}$。

读法：要造$D_n$的表示，只要找两个矩阵，满足和$r$、$s$同样的三条式子。

:::proof
**证明**：由前两条式子，$R$、$S$可逆。每个元素写成$r^ks^j$的写法只有一种，所以$\rho$有意义。

指数$k$加上$n$的倍数，两边都不变。指数$j$加上 2 的倍数也一样。所以指数取任何整数，${\rho(r^ks^j)=R^kS^j}$都对。

再看乘法。由${srs=r^{-1}}$和${s^2=e}$，

$$
sr^ls=(srs)^l=r^{-l},\qquad\text{即}\quad sr^l=r^{-l}s.
$$

所以两个元素的积是

$$
r^k\cdot r^ls^m=r^{k+l}s^m,\qquad r^ks\cdot r^ls^m=r^{k-l}s^{1+m}.
$$

算到这里，只用了三条式子。$R$、$S$满足同样的三条，每一步都能照着再走一遍。先有${SR^lS=(SRS)^l=R^{-l}}$，两边右乘$S$，得${SR^l=R^{-l}S}$。所以

$$
R^k\cdot R^lS^m=R^{k+l}S^m,\qquad R^kS\cdot R^lS^m=R^{k-l}S^{1+m}.
$$

和小写的那两条比，指数一模一样。于是$\rho$保持乘法。

表示由$r$、$s$的像定下来，因为每个元素都是它们的积，所以只有这一个。
:::

回到两本舞谱。直接相乘就得${R^4=S^2=I}$。第三条${SRS=R^{-1}}$，乙的前面核过，甲的就是留给读者的那一次。由这条定理，两本都是$D_4$的表示，不必再核那 64 个等式。

### 一维表示

最小的矩阵是$1\times1$的，就是一个数。

::anchor{id="def-one-dimensional-representation"}
1 维的:term[表示]{id="math.representation-theory.representation"}叫作一维表示（one-dimensional representation）。它就是从$G$到非零复数乘法群的同态，给每个元素配一个不为 0 的数，乘法配得上。

::anchor{id="def-trivial-representation"}
设$G$是群。把每个元素都配上数$1$，得到的一维表示叫作$G$的:term[平凡表示]{id="math.representation-theory.trivial-representation"}（trivial representation），记作$\mathbf1$。

为什么起名：它对每个群都有，也什么都没记住。可是它不是没有用。一个表示里要是有不为零的向量谁也动不了，群在这个向量上就是平凡表示。后面几节常常要数它出现了几次。

再看$D_n$的一个例子：旋转都配$1$，翻折都配$-1$。这里${R=1}$，${S=-1}$，三条式子都成立，所以由定理它是表示。白话是，转了多少它不管，只记图形有没有翻过面。

边界情况：数的乘法可以交换，所以在一维表示里，$gh$和$hg$配的总是同一个数。群不能交换时，总有${gh\ne hg}$的两个元素，一维表示把它们混成一个。要记全这样的群，至少要 2 维。

### 由群作用得到置换表示

甲的办法不止能记跳舞。只要一个群把有限个东西换来换去，就能照抄。

::anchor{id="def-permutation-representation"}
设群$G$作用在非空有限集（finite set）$X$上。取一个复向量空间，它的一组基$\{\vb e_x\}$用$X$的元素编号，规定${g\,\vb e_x=\vb e_{g\cdot x}}$，再线性地推广到所有向量。这样得到的$G$的:term[表示]{id="math.representation-theory.representation"}，叫作这个群作用的:term[置换表示]{id="math.representation-theory.permutation-representation"}（permutation representation），维数是$X$的元素个数。

读法：把每个东西当成一个基向量，群怎样挪东西，就怎样挪基向量。

它确实是表示，在基向量上核一下就行。由群作用的两条，

$$
g(h\,\vb e_x)=\vb e_{g\cdot(h\cdot x)}=\vb e_{(gh)\cdot x}=(gh)\,\vb e_x,\qquad e\,\vb e_x=\vb e_x .
$$

所以每个$\rho(g)$都有逆$\rho(g^{-1})$，乘法也配得上。

$\rho(g)$的矩阵，第$x$列只在第$g\cdot x$行有一个 1，别处是 0。$x$不同，$g\cdot x$也不同，所以每行也恰有一个 1。甲的舞谱，就是$D_4$作用在四个角上的置换表示。

为什么要先变成向量空间：集合$X$里的东西不能相加，基向量能。四个角上可以各放一个数，比如各摆几只气球，这就是$\C^4$里的一个向量。口令一喊，四堆气球跟着人走。

边界情况：

- $G$什么也不挪时，每个$\rho(g)$都是单位矩阵。
- 同一个群作用在不同的集合上，得到不同的置换表示。$D_4$作用在两条对角线上，只有 2 维。这时$r$把两条对角线对调，$r^2$两条都不挪，矩阵是$I$。

### 让群作用在函数上

四个角上各有一支温度计，1 到 4 号角的读数记作$f(1),f(2),f(3),f(4)$。整张地板连同温度逆时针转一格，新的读数是多少？

现在 1 号角的地板是从 4 号角转来的，读数是$f(4)$。所以新的函数在$x$处的值，要到转过来以前的位置$r^{-1}\cdot x$去找。

::anchor{id="def-function-representation"}
设群$G$作用在非空有限集$X$上，$V$是$X$上取复数值的全体函数组成的向量空间。规定${(g\cdot f)(x)=f(g^{-1}\cdot x)}$，得到$G$在$V$上的:term[表示]{id="math.representation-theory.representation"}，叫作$G$在函数上的作用（action on functions）。

读法：先问$x$处的东西是从哪里搬来的，再读那里原来的值。

核一下乘法。先用$h$，再用$g$：

$$
\begin{aligned}
\bigl(g\cdot(h\cdot f)\bigr)(x)&=(h\cdot f)(g^{-1}\cdot x)\\
&=f\bigl(h^{-1}\cdot(g^{-1}\cdot x)\bigr)=f\bigl((gh)^{-1}\cdot x\bigr).
\end{aligned}
$$

最后一步用了${(gh)^{-1}=h^{-1}g^{-1}}$，结果正是${\bigl((gh)\cdot f\bigr)(x)}$。单位元不改变函数。先相加、乘以数再搬，和先搬再相加、乘以数，结果一样。所以每一步都是线性的，也都撤得回。

有人嫌取逆麻烦，写成$f(g\cdot x)$。这样写会出什么事，留给第 8 题。

函数上的作用，和:term[置换表示]{id="math.representation-theory.permutation-representation"}（permutation representation）是一回事。记$\delta_x$是在$x$处取 1、别处取 0 的函数，则${(g\cdot\delta_x)(y)=\delta_x(g^{-1}\cdot y)}$。它不为 0，当且仅当${g^{-1}\cdot y=x}$，也就是${y=g\cdot x}$。所以${g\cdot\delta_x=\delta_{g\cdot x}}$，这里的$\delta_x$就相当于$\vb e_x$。

$X$是无限集（infinite set）时，式子照样写得出，比如转动球面上的温度分布。只是函数空间不再是有限维的，不合这一节的定义。以后到[SO(3) 的表示与球谐函数](lesson:math.representation-theory.spherical-harmonics-so3)那一节，还要用这条式子。

### 四元数群

$D_4$有 8 个元素，乘的时候不能随便换次序。8 个元素、又不能交换的群，除了它还有没有？

前面都是先有群，再去找矩阵。这回反过来，拿矩阵造一个试试。$D_4$的四个翻折，做两次就回到$I$。换个要求，找几个做两次得$-I$的，取

$$
\mathbf i=\begin{pmatrix}0&-i\\-i&0\end{pmatrix},\qquad \mathbf j=\begin{pmatrix}0&-1\\1&0\end{pmatrix},\qquad \mathbf k=\begin{pmatrix}-i&0\\0&i\end{pmatrix}.
$$

粗体的$\mathbf i$是矩阵，细体的$i$是虚数单位。$\mathbf j$就是乙的$r$。直接相乘，

$$
\mathbf i\mathbf i=\begin{pmatrix}0&-i\\-i&0\end{pmatrix}\begin{pmatrix}0&-i\\-i&0\end{pmatrix}=\begin{pmatrix}-1&0\\0&-1\end{pmatrix},\qquad
\mathbf i\mathbf j=\begin{pmatrix}0&-i\\-i&0\end{pmatrix}\begin{pmatrix}0&-1\\1&0\end{pmatrix}=\begin{pmatrix}-i&0\\0&i\end{pmatrix}.
$$

同样算出$\mathbf j$、$\mathbf k$自乘也是$-I$。以后把$I$简写成$1$。同样，$-I$就写成$-1$。于是

$$
\mathbf i^2=\mathbf j^2=\mathbf k^2=\mathbf i\mathbf j\mathbf k=-1 .
$$

::anchor{id="def-quaternion-group"}
八个矩阵$1,-1,\mathbf i,-\mathbf i,\mathbf j,-\mathbf j,\mathbf k,-\mathbf k$对矩阵乘法组成的群，叫作:term[四元数群]{id="math.representation-theory.quaternion-group"}（quaternion group），记作$Q_8$。它的乘法由${\mathbf i^2=\mathbf j^2=\mathbf k^2=\mathbf i\mathbf j\mathbf k=-1}$定下来。

为什么是群：在${\mathbf i\mathbf j=\mathbf k}$两边右乘$\mathbf j$，得${\mathbf k\mathbf j=-\mathbf i}$。两边左乘$\mathbf i$，得${\mathbf i\mathbf k=-\mathbf j}$。照这样推下去，得到两行：

$$
\begin{aligned}
&\mathbf i\mathbf j=\mathbf k,\quad \mathbf j\mathbf k=\mathbf i,\quad \mathbf k\mathbf i=\mathbf j,\\
&\mathbf j\mathbf i=-\mathbf k,\quad \mathbf k\mathbf j=-\mathbf i,\quad \mathbf i\mathbf k=-\mathbf j.
\end{aligned}
$$

所以八个矩阵两两相乘，还在这八个里面。$\mathbf i$的逆是$-\mathbf i$，另外两个也一样，而$-1$的逆是它自己。

读法：$\mathbf i,\mathbf j,\mathbf k$排成一圈，顺着乘得到下一个，倒着乘多一个负号。这个群生来就是矩阵，每个元素配它自己，就是一个 2 维的:term[表示]{id="math.representation-theory.representation"}。

这会不会只是换了写法的$D_4$？两个群都有 8 个元素，都不能交换。

数一数做两次就复原的元素。$Q_8$里除了单位元，只有$-1$。$D_4$里有五个：转半圈$r^2$，和四个翻折。[同构保持元素的阶](lesson:math.abstract-algebra.homomorphisms#thm-iso-invariants)，所以两个群不同构（not isomorphic），除了$D_4$，果然还有。

起名的来历是四元数（quaternion）${a+b\,\mathbf i+c\,\mathbf j+d\,\mathbf k}$，$a,b,c,d$是实数。它和转动的关系，以后在[SO(3) 与 SU(2)](lesson:math.representation-theory.so3-su2)那一节讲。

### 忠实：记全了没有

开头问过，薄的那本每页只有 4 个数，漏了什么没有？现在可以问得准一些：有没有两个不同的口令，被它记成了同一个矩阵？

:term[平凡表示]{id="math.representation-theory.trivial-representation"}把口令全混在一起，什么也没记住。旋转配$1$、翻折配$-1$的那个，只记住翻没翻面。

::anchor{id="def-faithful"}
设$\rho$是群$G$的:term[表示]{id="math.representation-theory.representation"}。如果不同的元素总对应不同的矩阵，即$\rho$是单射（injective），就说$\rho$是:term[忠实表示]{id="math.representation-theory.faithful-representation"}（faithful representation），也说$\rho$是忠实的。$\rho$是忠实的，当且仅当它的核（kernel）只有单位元。

最后一句，就是[单射和核的定理](lesson:math.abstract-algebra.homomorphisms#thm-kernel-injective)。所以要查忠实，不用两两去比，只要看有没有单位元以外的元素被记成单位矩阵。

为什么起名：看着矩阵，就能说出原来是哪个元素。例子：$Q_8$的那个 2 维表示是忠实的，八个矩阵本来就两两不同。薄的那本忠不忠实，例 1 把 8 页写全了来查。

边界情况：

- 平凡表示只对一个元素的群忠实。
- $D_4$作用在两条对角线上的:term[置换表示]{id="math.representation-theory.permutation-representation"}不忠实，$r^2$被记成了$I$。

群不能交换时，由前面说的，一维表示都不忠实。

### 等价：是不是同一本册子

丙也来记舞谱。他和乙一样画坐标轴，只是把两根轴画在正方形的两条对角线上。同一个口令，他写出的矩阵和乙的不同。可是两人记的是同一件事，只差地上的轴怎样画。

换一组基，一个算子的矩阵$A$变成$P^{-1}AP$，见[相似](lesson:math.linear-algebra.similarity#thm-change-operator)那一节。换轴只换一次，所以每个口令用的是同一个$P$。

::anchor{id="def-equivalent-representations"}
设$\rho$、$\rho'$是群$G$的两个:term[表示]{id="math.representation-theory.representation"}，维数都是$n$，取定基写成矩阵。如果有一个可逆的$n$阶复矩阵$P$，使${\rho'(g)=P^{-1}\rho(g)P}$对所有的${g\in G}$同时成立，就说这两个表示:term[等价]{id="math.representation-theory.equivalent-representations"}（equivalent）。两个表示的空间是$V$、$V'$时，记作${V\cong V'}$。维数不同的表示不等价。

读法：同一本册子，换了一组坐标轴重抄一遍。关键的两个字是「同时」：一个$P$要管住所有的$g$。

写成${P\rho'(g)=\rho(g)P}$，还能读出另一层意思。$P$把$V'$的向量一一搬到$V$里。先在$V'$里动、再搬过去，和先搬过去、再在$V$里动，结果一样。

为什么这样定义：基是人挑的，挑法不该算进群的性质里。边界情况：

- 取${P=I}$，每个表示和自己等价。用$P^{-1}$换回来，再把两次换基接起来，可见等价可以像相等一样倒着用、接着用。
- 两个一维表示等价，只有逐个元素的数都相同才行，因为数的乘法可以交换，${P^{-1}aP=a}$。

要核对的式子也不必逐个元素去核。假如$P$对$g$、$h$都管用，那么

$$
P^{-1}\rho(g)\rho(h)P=\bigl(P^{-1}\rho(g)P\bigr)\bigl(P^{-1}\rho(h)P\bigr)=\rho'(g)\rho'(h),
$$

对$gh$也就管用。所以对$D_n$，只要核$r$、$s$两个。

丙的两根轴，第一根指向 1 号角，第二根指向 2 号角，单位长度取到角上。$P$的两列就是这两个角的坐标，

$$
P=\begin{pmatrix}1&-1\\1&1\end{pmatrix},\qquad P^{-1}=\frac12\begin{pmatrix}1&1\\-1&1\end{pmatrix}.
$$

照着算，$r$、$s$在丙的册子里是

$$
P^{-1}\begin{pmatrix}0&-1\\1&0\end{pmatrix}P=\begin{pmatrix}0&-1\\1&0\end{pmatrix},\qquad P^{-1}\begin{pmatrix}-1&0\\0&1\end{pmatrix}P=\begin{pmatrix}0&1\\1&0\end{pmatrix}.
$$

$r$的矩阵碰巧没变，$s$的变了：左右对调，正好把丙的两根轴互换。乙、丙的两本等价。

怎样判断不等价？总不能把所有的$P$都试一遍。

::anchor{id="thm-equivalence-invariants"}
**定理**　设$G$的两个表示$\rho$、$\rho'$等价。则对每个${g\in G}$，$\rho(g)$和$\rho'(g)$的特征多项式相同，所以特征值、迹、行列式都相同。并且$\rho$、$\rho'$的核相同，一个忠实，另一个也忠实。

读法：换一组轴重抄，特征值不会变。所以只要有一个元素的特征值对不上，就不等价。

:::proof
**证明**：$\rho'(g)$和$\rho(g)$相似，[相似的矩阵特征多项式相同](lesson:math.linear-algebra.diagonalization#thm-similar-charpoly)。又${\rho'(g)=I}$当且仅当${\rho(g)=PIP^{-1}=I}$，所以核相同。
:::

有个例子容易看走眼。$\Z_5$有许多 2 维表示，挑出两个，一个每步转$72^\circ$，一个每步转$144^\circ$。前一个记$[0]$到$[4]$，用的是转$0^\circ,72^\circ,144^\circ,216^\circ,288^\circ$这五个矩阵。后一个依次是$0^\circ,144^\circ,288^\circ,72^\circ,216^\circ$。

两本册子用的是同样五个矩阵，只是发给了不同的元素。它们等价吗？看$[1]$的迹，

$$
2\cos72^\circ\approx0.618,\qquad 2\cos144^\circ\approx-1.618 .
$$

迹不同，所以不等价。从原点以外的一点出发，照前一本走 5 步，描出正五边形。照后一本走 5 步，描出五角星。表示不只是一批矩阵，还包括哪个元素配哪个矩阵。

## 几何图像

![上下两行。上面一行左边是一个正方形，四个角从右上角起逆时针标着 1、2、3、4，靠着四条边的内侧有四支箭头，依次从 1 到 2、2 到 3、3 到 4、4 到 1，正中写着 r。右边并排两个矩阵，先是四行四列的，四个 1 用强调色，第 1 列的在第 2 行，第 2 列的在第 3 行，第 3 列的在第 4 行，第 4 列的在第 1 行；再是两行两列的，第一行是 0、负 1，第二行是 1、0。下面一行左边是同样的正方形，中间一条竖直的虚线是对称轴，写着 s，靠着上下两条边各有一支双向箭头，连着 1 和 2、3 和 4。右边四行四列的矩阵，四个 1 在第 1 列第 2 行、第 2 列第 1 行、第 3 列第 4 行、第 4 列第 3 行；两行两列的，第一行是负 1、0，第二行是 0、1](dance-books.svg)

上一行是口令$r$，下一行是口令$s$。四行四列的矩阵一列一列地看，第$x$列的强调色的 1 落在第几行，$x$号角的人就去了第几号角。这是:term[置换表示]{id="math.representation-theory.permutation-representation"}（permutation representation）。两行两列的矩阵，两列依次是$(1,0)$、$(0,1)$走到的地方。

下面的动画照薄的那本，先做$s$，再做$r$。

:::anim{component="linear-map-2d"}
steps:
  - matrix: [[-1, 0], [0, 1]]
    label: |
      先做$s$：左右对调
  - matrix: [[0, -1], [1, 0]]
    label: |
      再做$r$：逆时针转$90^\circ$
range: { x: [-2, 2], y: [-2, 2] }
show: [grid, square, basis]
:::

只比较每一步的开头和结尾。中途平面会缩小、压扁，那是动画从一个矩阵过渡到另一个，跳舞的人并不这样走。

停下来以后，$(1,0)$到了$(0,-1)$。另一个基向量$(0,1)$到了$(-1,0)$。这正是$rs$的矩阵的两列。

## 例题

### 例 1　把两本舞谱写全

写全$D_4$的 8 个元素在两本舞谱里的样子。两本都是:term[忠实表示]{id="math.representation-theory.faithful-representation"}（faithful representation）吗？薄的那本漏了什么没有？两本:term[等价]{id="math.representation-theory.equivalent-representations"}（equivalent）吗？

**为什么想到这么做**：8 个元素都写成$r^ks^j$，由$r$、$s$的矩阵乘出来。忠实只要看哪些元素被记成单位矩阵。至于漏没漏，就看能不能由一本的一页，写出另一本的同一页。

**推导**：四个旋转在薄的那本里是

$$
e:\begin{pmatrix}1&0\\0&1\end{pmatrix},\quad r:\begin{pmatrix}0&-1\\1&0\end{pmatrix},\quad r^2:\begin{pmatrix}-1&0\\0&-1\end{pmatrix},\quad r^3:\begin{pmatrix}0&1\\-1&0\end{pmatrix}.
$$

四个翻折是

$$
s:\begin{pmatrix}-1&0\\0&1\end{pmatrix},\quad rs:\begin{pmatrix}0&-1\\-1&0\end{pmatrix},\quad r^2s:\begin{pmatrix}1&0\\0&-1\end{pmatrix},\quad r^3s:\begin{pmatrix}0&1\\1&0\end{pmatrix}.
$$

厚的那本，每页只要写 1、2、3、4 号角的人各去哪里，就能填出四个 1：

| 元素 | 舞步 | 1、2、3、4 号角的人依次去了 |
| --- | --- | --- |
| $e$ | 不动 | 1、2、3、4 |
| $r$ | 逆时针挪一个角 | 2、3、4、1 |
| $r^2$ | 都到对面的角 | 3、4、1、2 |
| $r^3$ | 顺时针挪一个角 | 4、1、2、3 |
| $s$ | 左右对调 | 2、1、4、3 |
| $rs$ | 只有 1、3 对调 | 3、2、1、4 |
| $r^2s$ | 上下对调 | 4、3、2、1 |
| $r^3s$ | 只有 2、4 对调 | 1、4、3、2 |

两本里，被记成单位矩阵的都只有$e$，所以两本都忠实。

薄的那本什么也没漏。知道$2\times2$的矩阵，拿它去乘四个角的坐标，就知道四个人各去了哪里。比如$rs$的矩阵乘$(1,1)$得$(-1,-1)$，说明 1 号角的人去了 3 号角。它乘$(-1,1)$，得到的还是$(-1,1)$，说明 2 号角的人没动。

反过来，知道四个人去了哪里，也写得出$2\times2$的矩阵。1、2 两个角的坐标是一组基，基去了哪里，线性变换就定了。

可是两本不等价：一个 4 维，一个 2 维，维数不同，没有哪个$P$换得过去。

**白话**：一本册子忠不忠实，和它厚不厚是两件事。记住这支舞，2 维已经够了。厚的那本能让四个角各放一个数，四个数互不相干，薄的那本放不下。

厚的册子里，能不能找出薄的那一本？这要等到[不变子空间与不可约表示](lesson:math.representation-theory.irreducible-representations)那一节。

### 例 2　从背面看秒针

设想一只前后都透明的表，秒针每秒跳一格，一格$6^\circ$，60 格一圈。正面的人看它顺时针走，背面的人看它逆时针走。两人各在自己这一面画坐标轴，$x$轴朝自己的右边，$y$轴朝上，记下秒针跳$k$格的矩阵。

这是$\Z_{60}$的两个:term[表示]{id="math.representation-theory.representation"}吗？它们:term[等价]{id="math.representation-theory.equivalent-representations"}吗？

再设想另一只表，秒针每秒跳$12^\circ$，从正面看也是顺时针走。它的册子和前两本等价吗？忠实吗？

**为什么想到这么做**：$\Z_{60}$的表示由一个 60 次方等于$I$的矩阵定下来。从背面看，左右反过来，上下不变，这就是一次换轴，所以猜$P$是把$x$轴反过来的矩阵。

**推导**：记$R_\theta$是逆时针转$\theta$的矩阵。正面的人每步记$R_{-6^\circ}$，背面的人每步记$R_{6^\circ}$。两个矩阵的 60 次方都是转满一圈，等于$I$，所以都是$\Z_{60}$的表示。取

$$
P=\begin{pmatrix}-1&0\\0&1\end{pmatrix},\qquad P^{-1}R_{-6^\circ}P=R_{6^\circ}.
$$

这就是${srs=r^{-1}}$的那一次计算，换了个角度。$P$对跳一格管用，对跳$k$格也管用，所以两本等价。

另一只表每步记$R_{-12^\circ}$，60 次方是转两圈，也是$I$，同样是$\Z_{60}$的表示。看跳一格的迹，

$$
2\cos6^\circ\approx1.989,\qquad 2\cos12^\circ\approx1.956 .
$$

迹不同，所以它和前两本不等价。它也不忠实：跳 30 格正好一圈，$[30]$被记成了$I$。前两本里，跳 1 到 59 格都不满一圈，都忠实。

**白话**：顺时针还是逆时针，只看你站在哪一面，换个地方看就没有差别了。一步跨多大，换到哪里看都不一样。等价分得清这两种差别。

## 常见误区

- 「维数越高，记住的就越多。」不对。让$D_4$的 8 个元素都作用成 4 阶的单位矩阵，也是:term[表示]{id="math.representation-theory.representation"}（representation），维数是 4，却什么也没记住。乙的 2 维那本倒是忠实的。
- 「群不能交换，它的矩阵也就不能都交换。」不一定。是:term[忠实表示]{id="math.representation-theory.faithful-representation"}（faithful representation）时可以这样推，不忠实就靠不住。旋转配$1$、翻折配$-1$，这些数都能交换，$D_n$却不能。
- 「两个表示用到的矩阵是同一批，就:term[等价]{id="math.representation-theory.equivalent-representations"}（equivalent）。」不对，见$\Z_5$的正五边形和五角星。等价要一个元素一个元素地对。
