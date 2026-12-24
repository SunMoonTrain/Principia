---
id: math.representation-theory.maschke-theorem
title: |
  马施克定理
goal: |
  会用「对群求平均」构造不变内积，并证明有限群的表示完全可约。
prerequisites: [math.representation-theory.irreducible-representations, math.linear-algebra.hermitian-unitary]
minutes: 99
summary: |
  有限群在复数上的有限维表示，总能拆成不可约表示的直和。
status: reviewed
proofPolicy: full
---

## 这一节要回答的问题

[复特征值与旋转](lesson:math.linear-algebra.complex-eigenvalues)开头有一条规则：$(x,y)$走到$(x-2y,\ x-y)$。从$(3,1)$出发，四步回到原处，离原点却忽远忽近，走的是一个椭圆。

那一节换了一组斜的坐标，才看出每步都在转$90^\circ$。现在坐标不动，只换一把量长度的尺子。有没有一把尺子，用它来量，每一步都不改变长度？要是有，怎样不靠凑就把它造出来？

## 讲解

### 四个数取平均

把规则写成矩阵${A=\begin{pmatrix}1&-2\\1&-1\end{pmatrix}}$。直接相乘得${A^2=-I}$，所以${A^4=I}$。于是$I,A,A^2,A^3$给出$\Z_4$的一个 2 维:term[表示]{id="math.representation-theory.representation"}（representation）。

先用普通的尺子量。从$(3,1)$出发，依次走到

$$
(3,1),\quad(1,2),\quad(-3,-1),\quad(-1,-2).
$$

长度的平方依次是$10,5,10,5$，忽长忽短。它们的平均是$7.5$。

晚一步出发，从$(1,2)$开始量。四个数变成$5,10,5,10$，平均还是$7.5$。

这不奇怪。早一步晚一步，绕的是同一个圈，看到的是同样四个数，只是先后不同。取平均不管先后。

新尺子就这样造：要量一个向量，先让它走满四步，把四个长度的平方取平均。对一般的${\vb v=(x,y)}$，

$$
\begin{aligned}
|\vb v|^2&=x^2+y^2,\\
|A\vb v|^2&=(x-2y)^2+(x-y)^2=2x^2-6xy+5y^2 .
\end{aligned}
$$

后两步只是反了方向，长度和前两步一样。所以新的「长度的平方」是

$$
\tfrac12\bigl(x^2+y^2\bigr)+\tfrac12\bigl(2x^2-6xy+5y^2\bigr)=\tfrac32x^2-3xy+3y^2 .
$$

代入$(3,1)$和$(1,2)$，得到的都是$7.5$。用这把歪尺子量，四步走的是一个圆。

有了长度，还要能说两个向量垂直不垂直，那要靠内积（inner product）。点积也照样平均：让$\vb u$、$\vb v$一起走，把四步的点积加起来除以 4。

### 不变内积

这里头一次要在:term[表示]{id="math.representation-theory.representation"}里量长度和夹角。[群表示](lesson:math.representation-theory.representations)那一节说过，牵涉长度的结论不能从实数照搬到复数。所以先说清，要用[复内积空间](lesson:math.linear-algebra.hermitian-unitary)那一节的哪几条：

- 复内积（complex inner product）对第二个向量是线性的。第一个向量里的数，提出来要取共轭。${\vb v\ne\vb 0}$时，$\langle\vb v,\vb v\rangle$是正实数。
- 在有限维空间里，对任何一个复内积，都有正交规范基（orthonormal basis）。子空间$W$和它的正交补（orthogonal complement）$W^\perp$，直和是整个空间。
- 酉矩阵（unitary matrix）是满足${U\HT U=I}$的矩阵，它的各列是标准复内积下的正交规范基。
- 柯西-施瓦茨不等式（Cauchy-Schwarz inequality）照样成立。由它推出三角不等式（triangle inequality）${\|\vb u+\vb v\|\le\|\vb u\|+\|\vb v\|}$，推法和实数时一样。

::anchor{id="def-invariant-inner-product"}
设$V$是群$G$的表示，$\langle\vb u,\vb v\rangle$是$V$上的复内积。如果对每个${g\in G}$和任意${\vb u,\vb v\in V}$，都有${\langle g\vb u,g\vb v\rangle=\langle\vb u,\vb v\rangle}$，就说它是这个表示的:term[不变内积]{id="math.representation-theory.invariant-inner-product"}（invariant inner product）。

读法：先挪再量，和不挪就量，结果一样。所以长度不变，原来垂直的，挪过以后还垂直。

为什么要起这个名字：表示只管相加和数乘，长度是另外挑的。挑得不合适，群好像在拉扯空间。挑得合适，群就只是在搬动，什么也没有拉长。

例子：[群表示](lesson:math.representation-theory.representations)里薄的那本舞谱，是$D_4$的 2 维表示，每一页是平面的旋转或翻折。标准内积对它就是不变的。反例：标准内积对开头的规则不是不变的。从$(1,0)$走到$(1,1)$，长度就变了。

边界情况：不变内积乘以一个正数，还是不变内积，好比把米换成尺。矩阵全是实数时，也可以只在$\R^n$上说，把复内积换成实数的内积。开头平均出来的就是这一种。

### 有限群总有不变内积

四步的规则换成随便一个有限群，做法一个字也不用改。

::anchor{id="thm-averaging"}
**定理（对群求平均，averaging over a group）**　设$G$是有限群（finite group），有$\lvert G\rvert$个元素，$V$是$G$的:term[表示]{id="math.representation-theory.representation"}。任取$V$上的一个复内积$\langle\vb u,\vb v\rangle$，规定${\langle\vb u,\vb v\rangle'=\frac1{\lvert G\rvert}\sum_{g\in G}\langle g\vb u,g\vb v\rangle}$，则$\langle\vb u,\vb v\rangle'$是:term[不变内积]{id="math.representation-theory.invariant-inner-product"}。所以有限群的表示总有不变内积。

读法：随手拿一把尺子，让全体元素各挪一次、各量一遍，再取平均。得到的尺子，不管谁来挪，量出来都一样。

:::proof
**证明**：先说明总能拿到一把尺子。取$V$的一组基，把坐标的标准复内积当作两个向量的内积就行。

再查$\langle\vb u,\vb v\rangle'$是复内积。每个$\rho(g)$都是线性的，所以求和的每一项都对第二个向量线性。交换$\vb u$、$\vb v$，每一项都变成自己的共轭。求和、除以$\lvert G\rvert$以后，这两条仍然成立。

还差正的那一条。每个$\langle g\vb v,g\vb v\rangle$都是不小于 0 的实数，平均数也不小于 0。假如平均数是 0，那么每一项都是 0。单位元那一项就是$\langle\vb v,\vb v\rangle$，所以${\vb v=\vb 0}$。

最后查不变。任取${h\in G}$，

$$
\langle h\vb u,h\vb v\rangle'=\frac1{\lvert G\rvert}\sum_{g\in G}\langle gh\,\vb u,\,gh\,\vb v\rangle .
$$

$g$跑遍整个群时，$gh$也把每个元素恰好跑到一次，因为右乘$h^{-1}$就能退回来。所以右边只是把原来那些项换了次序，和不变，等于$\langle\vb u,\vb v\rangle'$。
:::

最要紧的是两步。「换个次序，和不变」用到的是群。「正数的平均还是正数」用到的是数有正负大小。

这个办法有来历。1896 年 7 月，穆尔（E. H. Moore）在芝加哥讲了它。随便拿一把尺子，用有限个元素各量一遍，加起来就不变。同一年，克莱因（Felix Klein）在德国介绍他的证明，也指出群要是无限的，这样做不一定行。

群不是有限的，会出什么事？拿存钱罐的那个表示来看，$n$取遍整数，

$$
\rho(n)=\begin{pmatrix}1&n\\0&1\end{pmatrix},\qquad \rho(n)\vb e_2=n\vb e_1+\vb e_2 .
$$

元素有无穷多个，没法除以个数。不但这样，它根本就没有不变内积。

设有一个，用它量长度，记作$\|\vb v\|$。由三角不等式，$\rho(n)\vb e_2$的长度不小于${\lvert n\rvert\,\|\vb e_1\|-\|\vb e_2\|}$。$n$越大，它越大，没有尽头。可是不变内积要求它一直等于$\|\vb e_2\|$。

### 另一半也留得住

存钱罐还欠着一笔账。[不变子空间与不可约表示](lesson:math.representation-theory.irreducible-representations#thm-shear-not-completely-reducible)里，它有一条不变的直线，却找不到不变的另一半。那里最后问：有限群会不会也出这种事？

找一个最像它的有限群来试。取矩阵

$$
S=\begin{pmatrix}1&1\\0&-1\end{pmatrix},\qquad S^2=I .
$$

$I$和$S$给出$\Z_2$的一个:term[表示]{id="math.representation-theory.representation"}。右上角也有一个 1，横轴也不变。竖轴照样留不住：$S$把$(0,1)$送到了$(1,-1)$。

可是现在有一把不变的尺子。用它量，和$\vb e_1$垂直的是哪些向量？

$S$不改变$\vb e_1$。它把$(x,y)$送到$(x+y,-y)$。不挪量一次点积，挪了再量一次，取平均得

$$
\langle\vb e_1,(x,y)\rangle'=\tfrac12\bigl(x+(x+y)\bigr)=x+\tfrac12y .
$$

它等于 0 的，是$(1,-2)$的倍数。让$S$挪一下，$(1,-2)$变成$(-1,2)$，只是反了向，还在这条直线上。另一半找到了，它是斜的。

::anchor{id="thm-invariant-complement"}
**定理**　设$V$是群$G$的表示，有一个:term[不变内积]{id="math.representation-theory.invariant-inner-product"}（invariant inner product），$W$是:term[不变子空间]{id="math.representation-theory.invariant-subspace"}（invariant subspace）。对这个内积取正交补$W^\perp$，则$W^\perp$也是不变子空间，并且${V=W\oplus W^\perp}$。

读法：用不变的尺子量，和$W$垂直的那些向量，怎样挪都还和$W$垂直。

:::proof
**证明**：设${\vb u\in W^\perp}$，${g\in G}$。要证$g\vb u$和每个${\vb w\in W}$都垂直。内积不变，两边同时用$g^{-1}$挪，得

$$
\langle\vb w,g\vb u\rangle=\langle g^{-1}\vb w,\vb u\rangle .
$$

$W$是不变的，所以$g^{-1}\vb w$仍在里面，和$\vb u$垂直，右边是 0。直和那一句就是正交分解。
:::

定理没有要求$G$有限，只要求有不变内积。有限群总有，所以总能用。

边界情况：换一把不合适的尺子就不灵。用标准内积量，和横轴垂直的是竖轴，$S$偏偏留不住它。

### 马施克定理

有了另一半，就可以一直拆下去。

::anchor{id="thm-maschke"}
**定理（:term[马施克定理]{id="math.representation-theory.maschke-theorem"}，Maschke's theorem）**　设$G$是有限群，$V$是$G$在复数上的有限维:term[表示]{id="math.representation-theory.representation"}，不是只有零向量的空间。则$V$是:term[完全可约]{id="math.representation-theory.completely-reducible"}（completely reducible）的。也就是说，$V$是若干个:term[不变子空间]{id="math.representation-theory.invariant-subspace"}（invariant subspace）的直和，每一个上的:term[子表示]{id="math.representation-theory.subrepresentation"}（subrepresentation）都不可约。

读法：有限群的表示总能拆到底，每一块都不可约，块和块之间没有牵连。

:::proof
**证明**：对维数归纳。1 维的表示不可约，自己就是一份。

设${\dim V=n>1}$，并且维数小于$n$的表示都已经证完。$V$不可约时，也不用再拆。

$V$可约时，里面有不变子空间$W$，既不是$\{\vb 0\}$，也不是整个空间。由[求平均的定理](lesson:math.representation-theory.maschke-theorem#thm-averaging)，取一个:term[不变内积]{id="math.representation-theory.invariant-inner-product"}（invariant inner product）。由[正交补不变的定理](lesson:math.representation-theory.maschke-theorem#thm-invariant-complement)，${V=W\oplus W^\perp}$，两份都不变。

两份的维数都小于$n$。由归纳假设，各自能写成不可约的不变子空间的直和。合在一起，就是$V$的写法。
:::

那笔账就清了：有限群不会出存钱罐那种事。可约就一定拆得干净，总有一组基，让每一页的右上角一齐变成零。

条件用在哪里？群有限，只用来造不变内积。空间有限维，保证拆得完。无限维的这里不谈，不是说它一定拆不开。

只许用实数时，把复内积换成实数的内积，证明照样走得通。这时「不可约」也要按实数来说。

马施克（Heinrich Maschke）在 1899 年发表了这条定理，证明里用到的正是穆尔的那条。他原来的说法和这里很不一样，留给第 5 题。

边界情况：定理只说拆得开，没有说只有一种拆法。设群里每个元素都什么也不挪，每个向量都不动。这时$\C^2$里任取两条不同的直线，都是一种拆法。

### 换成酉矩阵

存钱罐过一个月的矩阵是$\begin{pmatrix}1&1\\0&1\end{pmatrix}$，它不能对角化。这样的矩阵会不会混进有限群的册子？

[群表示](lesson:math.representation-theory.representations#thm-representation-basic)里证过，有限群的每个$\rho(g)$，特征值都是:term[单位根]{id="math.complex-analysis.root-of-unity"}（root of unity）。光凭这一条挡不住上面的矩阵：它的特征值全是 1，1 也是单位根。

不变的尺子挡得住。拿这把尺子来定坐标轴，矩阵就变得很规矩。

::anchor{id="def-unitary-representation"}
设$V$是带着复内积的空间，$G$在$V$上有一个:term[表示]{id="math.representation-theory.representation"}。如果这个内积对$G$不变，就说$V$是:term[酉表示]{id="math.representation-theory.unitary-representation"}（unitary representation）。这时取$V$的一组正交规范基，每个$\rho(g)$的矩阵都是酉矩阵。

为什么矩阵是酉的：$\rho(g)$不改变内积，所以把正交规范基还送到正交规范基。矩阵的各列就是它们的坐标，两两正交，长度都是 1。

读法：酉表示里的每一步都像转动或翻折，只搬动，不拉长。

边界情况：一维的酉表示，配的都是模为 1 的数。给整数$n$配$2^n$，就不是酉表示。

::anchor{id="thm-unitarizable"}
**定理**　设$G$是有限群。则$G$的每个表示都:term[等价]{id="math.representation-theory.equivalent-representations"}（equivalent）于一个矩阵全是酉矩阵的表示。

读法：换一组合适的坐标轴重抄一遍，册子里就全是酉矩阵。

:::proof
**证明**：取一个:term[不变内积]{id="math.representation-theory.invariant-inner-product"}（invariant inner product），再取它的一组正交规范基。在这组基下，每个$\rho(g)$的矩阵都是酉矩阵。换基只用了一个$P$，它对所有的$g$同时管用。
:::

拿开头的规则试一次。新的长度平方是${\frac32x^2-3xy+3y^2}$。$(1,0)$和$(1,1)$量出来都是$\frac32$。

它们的和是$(2,1)$，量出来是${6-6+3=3}$。照矢量相加展开，长度平方应该是${\frac32+\frac32}$再加两倍内积，所以内积是 0，它们互相垂直。

各除以长度，得到正交规范基

$$
\vb f_1=\sqrt{\tfrac23}\,(1,0),\qquad \vb f_2=\sqrt{\tfrac23}\,(1,1).
$$

规则把$\vb f_1$送到$\vb f_2$。再走一步，就到了$-\vb f_1$。所以矩阵是

$$
\begin{pmatrix}0&-1\\1&0\end{pmatrix}.
$$

正是转$90^\circ$。这回没有解特征向量，只是把四步的平均算了出来。

现在回答刚才的问题：不能对角化的矩阵，混不混得进有限群的册子？

::anchor{id="thm-finite-order-diagonalizable"}
**定理**　设$G$是有$N$个元素的有限群，$V$是$G$的表示，${g\in G}$。则$V$有一组基，全由$\rho(g)$的特征向量（eigenvector）组成，对应的特征值$\lambda$都满足${\lambda^N=1}$。对取定的不变内积，这组基可以取成正交规范基。

读法：单看有限群里的一个元素，它只是在几个互相垂直的方向上，各乘一个模为 1 的数。

:::proof
**证明**：取定一个不变内积。只看$g$的各次幂，它们自己也组成一个群，这个内积对它也不变。对维数归纳。

$\rho(g)$是复数的线性算子，所以有特征向量$\vb u_1$，取长度为 1 的。空间是 1 维时已经做完。

不止 1 维时，$\vb u_1$的倍数组成一条直线，$g$的各次幂都留得住它。由[正交补不变的定理](lesson:math.representation-theory.maschke-theorem#thm-invariant-complement)，它们也留得住和$\vb u_1$垂直的全体向量。那里维数少 1，由归纳假设有一组合要求的基，添上$\vb u_1$就是要的。

特征值满足${\lambda^N=1}$，是[已经证过的](lesson:math.representation-theory.representations#thm-representation-basic)。
:::

所以不能对角化的矩阵混不进来。穆尔当年造出不变的尺子，接着推出的正是这一条。

边界情况：定理一次只管一个$g$。换一个元素，合用的基可能也要换。薄的那本舞谱里，$r$和$s$各有自己的基，却没有一组同时合用。

### 两盏灯

前面用的都是复数。换一种数来算，还能不能拆？

两盏灯，每盏只有灭和亮，记作 0 和 1。把一个状态加到另一个上，照模 2 算，${1+1=0}$：亮的再按一下就灭。对称只有一个，把两盏灯对调。

全部状态是四个。「两盏一样」的有$(0,0)$和$(1,1)$，怎样对调都还是一样。这就像一条不变的直线。

它有不变的另一半吗？另一半要含一个不在这条直线上的状态，只能是$(1,0)$或$(0,1)$。对调以后两个互换，另一半就把两个都含进去了，它们加起来是$(1,1)$，又落回那条直线。所以没有。

取$(1,1)$和$(1,0)$当基，对调的矩阵是

$$
\begin{pmatrix}1&1\\0&1\end{pmatrix}.
$$

又是存钱罐的那个矩阵，只是照模 2 算。可是这回的群只有「不动」和「对调」两个元素，明明是有限的。

坏在哪里？先看尺子。$(1,1)$和自己的点积是${1+1=0}$，不是零向量，「长度」却是 0。这里的数分不出正负，「正数的平均还是正数」也就无从说起。

是尺子没选好，还是另有缘故？要看清楚，得有一个不用尺子的证明，再看它在两盏灯上卡在哪一步。

### 不用尺子：平均一个投影

先回到复数，不量长度，直接造出另一半。

::anchor{id="def-projection-onto"}
设$W$是向量空间$V$的子空间，$P$是$V$上的线性算子。如果每个向量的像都在$W$里，而且$W$里的每个向量都不动，就说$P$是到$W$的投影（projection onto $W$）。

读法：把整个空间压进$W$，原来就在$W$里的，压了也不动。

为什么有用：把$\vb v$写成${P\vb v+(\vb v-P\vb v)}$。前一份在$W$里，再压一次也不动。所以后一份被压成$\vb 0$，在$P$的核里。

一个向量既在$W$里又在核里，压了不动，又压成$\vb 0$，就只能是$\vb 0$。所以${V=W\oplus\ker P}$。

边界情况：同一个$W$有许多投影，压的方向不同。压到横轴上，可以沿竖轴压，也可以沿斜线压。正交投影只是其中的一种。

就算群留得住$W$，随手取一个投影$P_0$，它的核也多半留不住。那就让全体元素各改一遍，取平均。

::anchor{id="thm-averaged-projection"}
**定理**　设$G$是有限群，$V$是$G$的:term[表示]{id="math.representation-theory.representation"}，$W$是:term[不变子空间]{id="math.representation-theory.invariant-subspace"}（invariant subspace），$P_0$是到$W$的任意一个投影。规定${P=\frac1{\lvert G\rvert}\sum_{g\in G}\rho(g)P_0\rho(g)^{-1}}$。则$P$也是到$W$的投影，并且对每个${h\in G}$都有${\rho(h)P=P\rho(h)}$。所以$\ker P$也是不变子空间，${V=W\oplus\ker P}$。

读法：每个元素都把$P_0$搬到自己的位置上压一次，搬回来，再取平均。这样压的方向就不偏向谁。

:::proof
**证明**：先证$P$是到$W$的投影。$P_0$的像在$W$里，群又留得住$W$。所以每一项的像在$W$里，平均也在。

设${\vb w\in W}$。用$\rho(g)^{-1}$挪一下，还在$W$里，$P_0$不动它。再用$\rho(g)$搬回来，就是$\vb w$。每一项都把$\vb w$留在原处，加起来再除以个数，还是$\vb w$。

再证交换。任取${h\in G}$，

$$
\rho(h)P\rho(h)^{-1}=\frac1{\lvert G\rvert}\sum_{g\in G}\rho(hg)P_0\rho(hg)^{-1}=P .
$$

最后一步还是那句话：$g$跑遍$G$时，$hg$也恰好跑遍一次。右乘$\rho(h)$，得${\rho(h)P=P\rho(h)}$。

最后，设${P\vb v=\vb 0}$，则${P(h\vb v)=h(P\vb v)=\vb 0}$。所以$\ker P$是不变子空间。
:::

拿前面的$S$对一下。沿竖轴压到横轴，是把$(x,y)$变成$(x,0)$。照定理平均以后，变成${(x+\frac12y,\ 0)}$，核是$(1,-2)$的倍数。和用尺子找到的是同一条直线。

这个证明里没有内积，也没有特征值。加、减、乘以外，只做了一件事：除以$\lvert G\rvert$。所以换一种数来算，只要$\lvert G\rvert$还除得动，证明照样走得通。

两盏灯正好卡在这里。群有两个元素，求平均要除以 2，可是照模 2 算，2 就是 0，除不动。

存钱罐坏在元素没有尽头，两盏灯坏在除不动。复数里，任何正整数都除得动，所以有限群不会碰到后一种麻烦。

### 哪些向量谁也挪不动

一本册子里，也许有些向量是哪一页都挪不动的。不去解方程，能不能直接从册子里数出它们占几维？

::anchor{id="def-fixed-vectors"}
设$V$是群$G$的:term[表示]{id="math.representation-theory.representation"}。对每个${g\in G}$都满足${g\vb v=\vb v}$的向量，叫作不动向量（fixed vector）。它们全体是$V$的子空间，记作$V^G$。

读法：谁也挪不动它。不是零向量的不动向量，它的倍数就是一份:term[平凡表示]{id="math.representation-theory.trivial-representation"}（trivial representation）。

怎样把它们挑出来？刚才平均的是投影。这回更省事，直接平均$\rho(g)$自己。

::anchor{id="thm-fixed-vectors"}
**定理**　设$G$是有限群，$V$是$G$的表示。则${P=\frac1{\lvert G\rvert}\sum_{g\in G}\rho(g)}$是到不动向量的子空间$V^G$的投影，并且$\dim V^G$等于$P$的迹（trace），也就是全体$\rho(g)$的迹的平均数。

读法：把一个向量挪遍全群，再取平均。会挪动的部分互相抵消，留下的就是不动的那一份。数不动向量有几维，只要看各个矩阵的迹。

:::proof
**证明**：任取${\vb v\in V}$，${h\in G}$。$hP\vb v$是全体$hg\vb v$的平均。$hg$也恰好跑遍全群一次，只是次序换了，所以${hP\vb v=P\vb v}$。这就是说，$P\vb v$是不动向量。

反过来，$\vb v$是不动向量时，每一项都是$\vb v$，所以${P\vb v=\vb v}$。

再算迹。把$V^G$的基和$\ker P$的基合起来，当作$V$的基。$P$的矩阵是对角的，对角元先是$\dim V^G$个 1，后面全是 0，所以迹就是$\dim V^G$。迹对相加、数乘是线性的，所以$P$的迹等于各个$\rho(g)$的迹的平均。
:::

这件事做过一次。[把四个拉力拆到底](lesson:math.representation-theory.irreducible-representations)的例 1 里，把$\vb v$转四次相加，再乘$\frac14$，得到的正是「上升」的那一份。旋转挪不动的，只有四个数全相同的向量。

边界情况：除了$\vb 0$没有不动向量时，平均出来是零矩阵。所以平面上转$0^\circ$、$120^\circ$、$240^\circ$的三个矩阵，加起来一定是零矩阵，不必去算余弦。

## 几何图像

![左右两幅图。左边标题是「普通的尺子」，画着方格和坐标轴，一个斜着的椭圆绕着原点，椭圆上有四个圆点，坐标是 3 和 1、1 和 2、负 3 和负 1、负 1 和负 2，四支箭头依次把它们连成一圈。从原点画出两支粗箭头，f1 朝右，f2 朝右上方 45 度，f2 画得比 f1 长，两支不垂直。右边标题是「求平均得来的尺子」，坐标轴是 f1 和 f2，画成互相垂直、一样长，同样的四个点落在一个圆上，箭头连成一个正方形，每支箭头都是转 90 度](crooked-ruler.svg)

左边照平常的样子画，四步走在椭圆上。右边画的是同样四个点，只是照新尺子来画：$(1,0)$和$(1,1)$一样长，互相垂直。右边的格子照 f1、f2 数。比如${(3,1)=2(1,0)+(1,1)}$，所以画在横 2 竖 1 的地方。

比较两边从原点到四个点的距离。左边两远两近，右边四个一样，箭头连成了正方形。规则一个字也没有改，换的只是量长度的办法。

为了让格点好认，两支粗箭头照$(1,0)$和$(1,1)$画，没有乘上$\sqrt{\frac23}$。两支一齐放大，不影响一不一样长、垂直不垂直。

## 例题

### 例 1　六角格子的地图怎样量远近

许多桌游和电脑游戏的地图由六边形的格子拼成。程序里，每个格子常用两个整数$(q,r)$记，出发的格子是$(0,0)$。绕它转$60^\circ$，$(q,r)$换到$(-r,\ q+r)$。

设想你拿到了程序，没有见过地图，只知道这条规则是转$60^\circ$。规定相邻两格的中心相距 1，$(1,0)$和$(0,0)$相邻。怎样由$(q,r)$算出一个格子的中心离出发点多远？量的是直线距离，不是走几步。

**为什么想到这么做**：转动不该改变距离，所以要找的是一把对这条规则不变的尺子。规则转六次复原，群是有限的，平均六次就造得出来。

**推导**：从$(q,r)$开始转，依次是

$$
(q,r),\quad(-r,\ q+r),\quad(-q-r,\ q),
$$

再转三次，是它们的相反数。所以只要平均前三个。照普通的办法量，长度的平方依次是

$$
q^2+r^2,\qquad r^2+(q+r)^2,\qquad (q+r)^2+q^2 .
$$

三个加起来，除以 3，得

$$
\tfrac23\bigl(q^2+r^2+(q+r)^2\bigr)=\tfrac43\bigl(q^2+qr+r^2\bigr).
$$

这就是:term[不变内积]{id="math.representation-theory.invariant-inner-product"}（invariant inner product）给出的长度平方。相邻的$(1,0)$量得$\frac43$。规定它是 1，就把整把尺子乘以$\frac34$，距离是

$$
\sqrt{q^2+qr+r^2}.
$$

检查一下。把$(1,0)$转一次、两次，得到$(0,1)$、$(-1,1)$。连同三个相反数，一共六个，算出来都是 1，正是围着出发点的六个邻居。

再量$(1,0)$和$(0,1)$的夹角$\theta$。两者之和$(1,1)$的长度平方是 3，展开得

$$
3=1+1+2\cos\theta .
$$

所以${\cos\theta=\frac12}$，夹角是$60^\circ$。规则说是转$60^\circ$，量出来果然是。

这是不是真地图上的距离？真地图上，$(1,0)$离出发点 1。转$60^\circ$到了$(0,1)$，所以它也离出发点 1，两者的夹角是$60^\circ$。

两把尺子在这两个向量上，量出的长度、夹角都一样，内积也就一样。别的向量是它们的组合，长度的平方展开，只用到这几个内积。所以量什么都一样，这就是真地图上的距离。

**白话**：照${\sqrt{q^2+r^2}}$去量，$(1,1)$和$(1,-1)$一样远。换上不变的尺子，前一个是$\sqrt3$，后一个是 1，紧挨着出发点。没有看过地图，光凭一条转动的规则和相邻两格的距离，就把公式造出来了。

### 例 2　从偏心的打分到平均分

三位裁判各打一个分，写成$(a,b,c)$。最偏心的办法是只听第一位的，另外两位的分也改成$a$。这是$\C^3$上的线性算子${P_0(a,b,c)=(a,a,a)}$。

让$S_3$随意调换三位裁判的位置。把$P_0$对$S_3$求平均，得到什么？它的核是什么？

**为什么想到这么做**：三个数全相同的向量组成一条直线$W$。$P_0$把每个向量压到$W$上，原来就在$W$里的不动。所以它是到$W$的投影。$W$又是:term[不变子空间]{id="math.representation-theory.invariant-subspace"}（invariant subspace），正好用平均投影的定理。

**推导**：取一个置换$\sigma$，看$\rho(\sigma)P_0\rho(\sigma)^{-1}$做什么。先把裁判调开，只听坐在第一位的，再调回来。三个数全相同，调不调都一样。所以它也是只听一位裁判的，只是换了一位，听的是第$\sigma(1)$位。

$S_3$有六个元素。$\sigma(1)$取$1,2,3$各两次。所以

$$
P(a,b,c)=\frac16\bigl(2a+2b+2c\bigr)(1,1,1)=\frac{a+b+c}3\,(1,1,1).
$$

平均出来的，就是把三个分都换成平均分。

它的核是${a+b+c=0}$的全体向量。由定理，这是不变子空间，正是:term[标准表示]{id="math.representation-theory.standard-representation"}（standard representation）的空间。[平均分和离均差](lesson:math.representation-theory.irreducible-representations#def-standard-representation)那一次，拆法是看出来的。这回不用看，是算出来的。

换一种偏心，结果也一样。设三位的分量是$p,q,w$，加起来等于 1，$P_0$把每个数都换成$pa+qb+wc$。平均时，每位裁判轮流占每一种份额，所以总的各占$\frac13$。

**白话**：不管规则多偏心，让每个人把每个位置都坐一遍，再取平均。得到的都是同一条公平的规则。

## 常见误区

- 「平均以后的内积，和原来的只差一个倍数。」不对。开头的规则，标准内积给出$x^2+y^2$，平均以后是${\frac32x^2-3xy+3y^2}$，哪个倍数也凑不出来。原来的内积本来就不变时，平均才等于它自己。
- 「不必让全体元素都量，挑几个取平均就够了。」一般不够。例 1 的规则，只拿不动和转一次两个来平均，$(1,0)$的长度平方是$1$。转一次到了$(0,1)$，却量得$\frac32$，因为看到的已经不是原来那两个数。
