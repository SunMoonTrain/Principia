---
id: math.linear-algebra.kernel-image
title: |
  线性映射的核与像
goal: |
  会求一般线性映射的核与像，并用维数公式判断它是否单射、是否满射。
prerequisites: [math.linear-algebra.vector-spaces, math.linear-algebra.linear-maps, math.linear-algebra.rank-nullity]
minutes: 38
summary: |
  核是送到零的向量，像是能到达的向量；$\dim\ker T+\dim\im T=\dim V$。
status: reviewed
---

## 这一节要回答的问题

来猜一个次数不超过$2$的多项式$p$。只告诉你两个数：${p(0)=1}$，${p(1)=3}$。

$2x+1$对得上，${x^2+x+1}$也对得上，所以猜不出来。对得上的多项式一共有多少个，它们之间差什么？反过来，如果这两个数是随口报的，会不会根本没有多项式对得上？

「报出$0$和$1$两处的值」是一种运算，它把一个多项式变成一对数。对多项式求导，也是一种运算。它们都保持加法和:term[数乘]{id="math.linear-algebra.scalar-multiplication"}（scalar multiplication）。

[秩与秩-零化度定理](lesson:math.linear-algebra.rank-nullity)讲的是矩阵：:term[零空间]{id="math.linear-algebra.null-space"}（null space）与:term[列空间]{id="math.linear-algebra.column-space"}（column space）的:term[维数]{id="math.linear-algebra.dimension"}（dimension）之和等于列数。对这样的运算，有没有类似的两个:term[子空间]{id="math.linear-algebra.subspace"}（subspace）来回答上面的问题？

## 讲解

### 一般的线性映射

先看两个例子：

- 对多项式求导，记作${D(p)=p'}$，它把$P_3$里的多项式送到$P_2$里。
- 在一个点上取值，记作${E(p)=p(1)}$，它把$P_2$里的多项式送到$\R$里。

求导时${(p+q)'=p'+q'}$，${(cp)'=cp'}$。取值时，和的值等于值的和，$cp$的值是$p$的值的$c$倍。它们和:term[线性变换]{id="math.linear-algebra.linear-transformation"}（linear transformation）一样保持加法和:term[数乘]{id="math.linear-algebra.scalar-multiplication"}，只是作用在多项式上。

::anchor{id="def-linear-map"}
设$V$、$W$是:term[向量空间]{id="math.linear-algebra.vector-space"}（vector space）。对应$T:V\to W$如果对任意$\vb u,\vb v\in V$和数$c$都满足$T(\vb u+\vb v)=T(\vb u)+T(\vb v)$、$T(c\vb u)=cT(\vb u)$，就叫作从$V$到$W$的:term[线性映射]{id="math.linear-algebra.linear-map"}（linear map）。$V=\R^n$、$W=\R^m$时，它就是线性变换。

读法：先相加再送过去，和先送过去再相加，结果一样。先乘一个数再送过去，和先送过去再乘，结果也一样。

为什么这样定义：两条合起来，$T$保持:term[线性组合]{id="math.linear-algebra.linear-combination"}（linear combination）：

$$
T(c_1\vb v_1+\dots+c_k\vb v_k)=c_1T(\vb v_1)+\dots+c_kT(\vb v_k).
$$

所以线性映射由一组:term[基]{id="math.linear-algebra.basis"}（basis）的:term[像]{id="math.linear-algebra.image"}（image）完全决定。知道每个基向量送到哪里，每个向量送到哪里也就知道了。

边界情况：线性映射一定把$\vb 0$送到$\vb 0$，因为${T(\vb 0)=T(0\,\vb 0)=0\,T(\vb 0)=\vb 0}$。下面两个对应都不是线性映射：

- ${p\mapsto p+1}$把零多项式送到了$1$。
- 从$P_2$到$P_4$的${p\mapsto p^2}$没有移动零多项式。可是$2p$送到$4p^2$。只要$p$不是零多项式，这就不等于$2p^2$。

### 核与像

求导把常数都送到$0$，别的多项式都不送到$0$。它又能到达$P_2$的全部，因为次数不超过$2$的每个多项式，都是某个次数不超过$3$的多项式的导数。

矩阵给出的${\vb x\mapsto A\vb x}$也有这样两个集合。送到$\vb 0$的是:term[零空间]{id="math.linear-algebra.null-space"}，能到达的是:term[列空间]{id="math.linear-algebra.column-space"}。

::anchor{id="def-kernel-image"}
设$T:V\to W$是:term[线性映射]{id="math.linear-algebra.linear-map"}。$V$中被$T$送到$\vb 0$的向量全体$\{\vb v\in V:T(\vb v)=\vb 0\}$叫作$T$的:term[核]{id="math.linear-algebra.kernel"}（kernel），记作$\ker T$；$V$中所有向量的:term[像]{id="math.linear-algebra.image"}组成的集合$\{T(\vb v):\vb v\in V\}$叫作$T$的像，记作$\im T$。

读法：核是被压成零的向量，在出发的$V$里。像是能到达的向量，在目标$W$里。

为什么这样定义：两者合起来，管着方程${T(\vb v)=\vb w}$的解。

- 像管有没有解：$\vb w$在$\im T$里就有解，不在就无解。
- 核管解有多少：两个解相减，差被$T$送到$\vb 0$，就落在核里。反过来，一个解加上核里的任何向量，还是解。

${T(\vb x)=A\vb x}$时，核就是零空间$N(A)$，像就是列空间$C(A)$。

边界情况：

- 把每个向量都送到$\vb 0$的零映射（zero map），核是整个$V$，像是$\{\vb 0\}$。
- :term[恒等映射]{id="math.logic-sets.identity-map"}（identity map）${\vb v\mapsto\vb v}$反过来，核是$\{\vb 0\}$，像是整个$V$。

::anchor{id="thm-subspaces"}
**核与像都是:term[子空间]{id="math.linear-algebra.subspace"}**　设$T:V\to W$是线性映射，则$\ker T$是$V$的子空间，$\im T$是$W$的子空间。

读法：被压成零的向量相加、:term[数乘]{id="math.linear-algebra.scalar-multiplication"}，还是被压成零。能到达的向量相加、数乘，还是能到达。所以两者都谈得上:term[维数]{id="math.linear-algebra.dimension"}。

:::proof
**证明思路**：${T(\vb 0)=\vb 0}$，所以$\vb 0$既在核里，又在像里。

核：若${T(\vb u)=T(\vb v)=\vb 0}$，则${T(\vb u+\vb v)=\vb 0+\vb 0=\vb 0}$，${T(c\vb u)=c\,\vb 0=\vb 0}$。

像：设${\vb w_1=T(\vb v_1)}$、${\vb w_2=T(\vb v_2)}$。则${\vb w_1+\vb w_2=T(\vb v_1+\vb v_2)}$，${c\vb w_1=T(c\vb v_1)}$，仍是能到达的向量。
:::

求核与像，常借助坐标。设$V$、$W$都是:term[有限维]{id="math.linear-algebra.finite-dimensional"}（finite-dimensional）的。取$V$的一组:term[基]{id="math.linear-algebra.basis"}${\mathcal B=(\vb b_1,\dots,\vb b_n)}$，再取$W$的一组基，记作$\mathcal C$。

每个$T(\vb b_j)$在$\mathcal C$下有:term[坐标向量]{id="math.linear-algebra.coordinate-vector"}（coordinate vector）$[T(\vb b_j)]_{\mathcal C}$。以它们为各列，排成矩阵$A$。

设${\vb v=x_1\vb b_1+\dots+x_n\vb b_n}$，则${T(\vb v)=x_1T(\vb b_1)+\dots+x_nT(\vb b_n)}$。两边都换成$\mathcal C$下的坐标。右边变成$A$的各列各乘一个$x_j$，再相加。按列算矩阵乘向量，这正是$A$乘以$\vb v$的坐标：

$$
[T(\vb v)]_{\mathcal C}=A[\vb v]_{\mathcal B}.
$$

这个式子说，$T$作用在向量上，就是$A$乘在坐标上。所以换成坐标以后，核对应$N(A)$，像对应$C(A)$，都能用消元来求。例 2 就这样做。

### 单射与满射

猜多项式时问了两件事：对得上的会不会不止一个，会不会一个也没有。从来不会多于一个，和从来不会一个也没有，这两种情形各有一个名字。

::anchor{id="def-injective-surjective"}
设$T:V\to W$是:term[线性映射]{id="math.linear-algebra.linear-map"}。如果$V$中不同的向量在$T$下的:term[像]{id="math.linear-algebra.image"}总不相同，就说$T$是:term[单射]{id="math.linear-algebra.injective"}（injective）；如果$W$中每个向量都是某个向量的像，即$\im T=W$，就说$T$是:term[满射]{id="math.linear-algebra.surjective"}（surjective）。

读法：看方程${T(\vb v)=\vb w}$。单射说的是，对每个$\vb w$最多有一个解。满射说的是，对每个$\vb w$至少有一个解。

一般地，一条成立，推不出另一条：

- 求导${D:P_3\to P_2}$是满射，却不是单射，因为$p$和$p+1$的导数相同。
- 把$P_2$里的多项式原样看成$P_3$里的元素，这个:term[映射]{id="math.logic-sets.map"}（map）是单射，却不是满射。$x^3$不是任何元素的像。

::anchor{id="thm-injective-kernel"}
**单射看:term[核]{id="math.linear-algebra.kernel"}**　线性映射$T$是单射，当且仅当$\ker T=\{\vb 0\}$。

读法：要知道会不会有两个向量送到同一处，不用两两比较，只要看有没有别的向量和$\vb 0$送到同一处。

:::proof
**证明思路**：${T(\vb u)=T(\vb v)}$等价于${T(\vb u-\vb v)=\vb 0}$，即${\vb u-\vb v\in\ker T}$。

设核只有$\vb 0$。由${T(\vb u)=T(\vb v)}$就得出${\vb u-\vb v=\vb 0}$，即${\vb u=\vb v}$。所以$T$是单射。

设核里有非零的$\vb k$。$\vb k$和$\vb 0$不同，像却都是$\vb 0$。所以$T$不是单射。
:::

### 维数公式

::anchor{id="thm-dimension-formula"}
**:term[维数公式]{id="math.linear-algebra.dimension-formula"}（dimension theorem）**　设$V$是:term[有限维]{id="math.linear-algebra.finite-dimensional"}的，$T:V\to W$是:term[线性映射]{id="math.linear-algebra.linear-map"}，则$\dim\ker T+\dim\im T=\dim V$。对矩阵给出的$\vb x\mapsto A\vb x$，这就是:term[秩-零化度定理]{id="math.linear-algebra.rank-nullity-theorem"}（rank–nullity theorem）；所以$\dim\im T$也叫$T$的:term[秩]{id="math.linear-algebra.rank"}（rank）。

读法：$V$的:term[维数]{id="math.linear-algebra.dimension"}分成两份，一份被压成零，剩下的一份就是到得了的维数。公式里没有$\dim W$，目标空间有多大不影响这笔账。

:::proof
**证明思路**：取$V$的一组:term[基]{id="math.linear-algebra.basis"}$\vb b_1,\dots,\vb b_n$。$\im T$由$T(\vb b_1),\dots,T(\vb b_n)$:term[生成]{id="math.linear-algebra.span"}（span），所以也是有限维的。取$\im T$的一组基$\mathcal C$。和上面一样，以各个$[T(\vb b_j)]_{\mathcal C}$为各列排成矩阵$A$。

坐标把:term[核]{id="math.linear-algebra.kernel"}一一对应到$N(A)$，把:term[像]{id="math.linear-algebra.image"}一一对应到$C(A)$，而且把一组基变成一组基。所以

$$
\dim\ker T=\dim N(A),\qquad \dim\im T=\rank A .
$$

由秩-零化度定理，两者之和是$A$的列数$n$，也就是$\dim V$。
:::

只比较两边的维数，就能先排除一些可能：

- ${\dim V>\dim W}$时，$T$不可能是:term[单射]{id="math.linear-algebra.injective"}。像装在$W$里，至多有$\dim W$维，所以核至少有$\dim V-\dim W$维。
- ${\dim V<\dim W}$时，$T$不可能是:term[满射]{id="math.linear-algebra.surjective"}。像至多有$\dim V$维，装不满$W$。

维数相同时，情形最简单：

::anchor{id="thm-isomorphism"}
**维数相同时，单射就是满射**　设$\dim V=\dim W=n$。线性映射$T:V\to W$是单射，当且仅当它是满射；这时$T$是一一对应，是$V$到$W$的:term[同构]{id="math.linear-algebra.isomorphism"}（isomorphism）。两个有限维:term[向量空间]{id="math.linear-algebra.vector-space"}同构，当且仅当维数相同。

读法：两边一样大时，没有两个向量撞在一起，就一定到处都到得了，反过来也对。两条里只要查一条。

:::proof
**证明思路**：$T$是单射，就是${\dim\ker T=0}$。由维数公式，这等价于${\dim\im T=n}$。

像是$W$的:term[子空间]{id="math.linear-algebra.subspace"}，$W$是$n$维的。借助坐标和[基与维数](lesson:math.linear-algebra.basis-dimension)第 5 题，它的维数是$n$，当且仅当它就是$W$本身。这就是说$T$是满射。

再看最后一句。两个空间维数相同时，取两边的基，坐标把$V$、$W$都一一对应到$\R^n$。先从$V$到$\R^n$，再从那里到$W$，合起来就是同构。

反过来，设有$V$到$W$的同构。它的核是$\{\vb 0\}$，像是$W$。由维数公式，${0+\dim W=\dim V}$。
:::

## 几何图像

![两幅平面图，中间一个箭头写着 T。左图是定义域：过原点的直线 x + y = 0 标着「核」，上面有三个点；另一条和它平行的直线 x + y = 3，上面也有三个点。右图是目标空间：过原点、沿 (2, 1) 方向的直线标着「像 im T」，上面有两个点：原点和 (3, 1.5)。下面两行说明：定义域里画的是核和一条与它平行的直线，每条直线整条变成像上的一个点](kernel-image.svg)

图里的${T(x,y)=\bigl(x+y,\frac{x+y}2\bigr)}$把平面送到平面。

- 左图过原点的直线${x+y=0}$是:term[核]{id="math.linear-algebra.kernel"}，上面的点都送到原点。
- 直线${x+y=3}$和核:term[平行]{id="math.linear-algebra.parallel"}（parallel），上面每一点的:term[像]{id="math.linear-algebra.image"}都是$(3,1.5)$。这是因为线上任意两点之差都落在核里。

$T$的像是右图里过原点、沿$(2,1)$的直线。平面是二维的，压掉的核一维，留下的像一维。:term[维数公式]{id="math.linear-algebra.dimension-formula"}说的就是${1+1=2}$。

## 例题

### 例 1　在两个点上取值

接开头的猜多项式。设${T:P_2\to\R^2}$，${T(p)=\bigl(p(0),p(1)\bigr)}$。求$\ker T$和$\im T$，并判断$T$是不是:term[单射]{id="math.linear-algebra.injective"}、:term[满射]{id="math.linear-algebra.surjective"}。

**为什么想到这么做**：:term[核]{id="math.linear-algebra.kernel"}里的多项式在$0$、$1$两处都等于$0$，可以直接因式分解。:term[像]{id="math.linear-algebra.image"}不必一个个去找，用:term[维数公式]{id="math.linear-algebra.dimension-formula"}先算出它的:term[维数]{id="math.linear-algebra.dimension"}。

**推导**：设$p$在核里，即${p(0)=p(1)=0}$。那么$x$和$x-1$都是它的因式。$p$的次数不超过$2$，所以${p=c\,x(x-1)}$。$\ker T$由$x^2-x$:term[生成]{id="math.linear-algebra.span"}，是一维的，$T$不是单射。

由维数公式，${\dim\im T=3-1=2}$。$\im T$是$\R^2$的二维:term[子空间]{id="math.linear-algebra.subspace"}，就是$\R^2$本身。所以$T$是满射。

验算：${T(1-x)=(1,0)}$，${T(x)=(0,1)}$，确实到得了$\R^2$的一组:term[基]{id="math.linear-algebra.basis"}。

现在回答开头的问题。$T$是满射，所以随口报哪两个数，都有多项式对得上。核是一维的，所以对得上的总有无穷多个，彼此只差$x^2-x$的倍数。对${p(0)=1}$、${p(1)=3}$，它们是

$$
p=2x+1+c(x^2-x),
$$

$c$是任意实数，${c=1}$时就是${x^2+x+1}$。

### 例 2　二阶导数：核和像相同

设${T:P_3\to P_3}$，${T(p)=p''}$。求$\ker T$和$\im T$。

**为什么想到这么做**：借助坐标。取$P_3$的:term[基]{id="math.linear-algebra.basis"}$1,x,x^2,x^3$，算出每个基向量的:term[像]{id="math.linear-algebra.image"}，排成矩阵。再求它的:term[零空间]{id="math.linear-algebra.null-space"}和:term[列空间]{id="math.linear-algebra.column-space"}。

**推导**：求两次导，$1$和$x$都变成$0$。$x^2$变成常数 2，$x^3$变成$6x$。把结果的坐标依次排成各列：

$$
A=\begin{pmatrix}0&0&2&0\\0&0&0&6\\0&0&0&0\\0&0&0&0\end{pmatrix}.
$$

${A\vb x=\vb 0}$说的是${2x_3=0}$、${6x_4=0}$。所以零空间由$(1,0,0,0)$、$(0,1,0,0)$:term[生成]{id="math.linear-algebra.span"}。后两列依次是这两个向量的$2$倍、$6$倍，所以列空间也由它们生成。

这两个向量是多项式$1$、$x$的坐标。所以$\ker T$和$\im T$都是$P_1$，也就是次数不超过 1 的多项式全体。:term[维数]{id="math.linear-algebra.dimension"}合起来是${2+2=4}$。

:term[核]{id="math.linear-algebra.kernel"}和像相同，说的是两件事。$P_3$里求两次导就消失的，恰好是次数不超过$1$的多项式。从$P_3$里求两次导能得到的，恰好也是它们。

## 常见误区

- 「:term[核]{id="math.linear-algebra.kernel"}是$W$的:term[子空间]{id="math.linear-algebra.subspace"}。」核在定义域$V$里，:term[像]{id="math.linear-algebra.image"}才在$W$里。例 2 里${V=W}$，两者才谈得上相同，可这时也不一定相同。$P_3$上的:term[恒等映射]{id="math.logic-sets.identity-map"}，核是$\{\vb 0\}$，像是整个$P_3$。
- 「${\dim V=\dim W}$，:term[线性映射]{id="math.linear-algebra.linear-map"}就是:term[同构]{id="math.linear-algebra.isomorphism"}。」把$\R$里每个数都送到$0$的零映射是反例，例 2 也是。:term[维数]{id="math.linear-algebra.dimension"}相同只说明:term[单射]{id="math.linear-algebra.injective"}和:term[满射]{id="math.linear-algebra.surjective"}要么都成立，要么都不成立。
- 「求导${D:P_3\to P_3}$是满射。」目标空间取$P_3$时，$x^3$不是任何次数不超过$3$的多项式的导数。像只是$P_2$。目标空间取$P_2$时，它才是满射。
- 「判断单射，要把$V$里的向量两两比较。」只要看核。核只有$\vb 0$，就是单射。
