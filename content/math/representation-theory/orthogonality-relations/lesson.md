---
id: math.representation-theory.orthogonality-relations
title: |
  特征标的正交关系
goal: |
  会用特征标的正交关系判断表示是否不可约，并求一个表示里各不可约表示出现的次数。
prerequisites: [math.representation-theory.characters, math.representation-theory.schur-lemma]
minutes: 108
summary: |
  有限群的不可约特征标正交规范，做内积就知道每种有几份。
status: reviewed
proofPolicy: full
---

## 这一节要回答的问题

1971 年 11 月，水手 9 号（Mariner 9）绕着火星，往地球发照片。信号极弱，比特常常收错。

照片先变成一长串比特，每 6 个切成一段。6 个比特有 64 种样子，它却给每一段发 32 个比特。这 32 个里就算错了 7 个，地面还认得出原来是哪一种。

它靠的是 64 串事先约好的码字（codeword）。任意取两串，要么恰好有一半位置不同，要么处处相反。这样整齐的一组码字，从哪里来？

## 讲解

### 两两差一半的码字

先做小的。两个开关，状态有四种：00、01、10、11，逐位模 2 相加。[舒尔引理](lesson:math.representation-theory.schur-lemma#thm-bit-irreducibles)那一节求过，这个群恰有四个:term[不可约表示]{id="math.representation-theory.irreducible-representation"}（irreducible representation），都是 1 维的。

每一个盯住几个开关。盯住的里面，拨上去的有奇数个就配$-1$，偶数个就配 1。抄成四行：

$$
\begin{array}{lrrrr}
&00&01&10&11\\
\text{都不盯}&1&1&1&1\\
\text{盯第一个}&1&1&-1&-1\\
\text{盯第二个}&1&-1&1&-1\\
\text{两个都盯}&1&-1&-1&1
\end{array}
$$

任取两行来比，总是两个位置相同，两个位置不同。

换成五个开关，状态有 32 种，不可约:term[特征标]{id="math.representation-theory.character"}（character）也有 32 个。每个抄成一串，有 32 位，每位是 1 或$-1$。再添上每一串的相反数，一共 64 串。这就是水手 9 号用的那种码字。

为什么总是差一半？把两串逐位相乘。相同的位置得 1，不同的位置得$-1$。所以要说明的是，乘出来的那一串加起来等于 0。

乘出来的还是一个特征标。两边都盯住的开关，$-1$乘了两次，抵消了。留下的是只有一边盯住的开关。两个特征标不同，这样的开关至少有一个。

取定其中一个开关，把 32 种状态两两配成对，每对只差这个开关。一对里，一个配 1，一个配$-1$，抵消。16 对全抵消，加起来就是 0。

错了 7 个为什么还认得出，见第 4 题。这里追问另一件事。换一个群，没有开关可拨，也配不成对。不同的特征标还会这样整齐吗？

### 一列数，加起来是 0

先看一列数。刚才抵消成 0，靠的是配对。一般的群里有一个更硬的理由。

::anchor{id="thm-nontrivial-sum"}
**定理**　设$G$是有限群（finite group），$V$是$G$的:term[不可约表示]{id="math.representation-theory.irreducible-representation"}（irreducible representation），不和:term[平凡表示]{id="math.representation-theory.trivial-representation"}（trivial representation）:term[等价]{id="math.representation-theory.equivalent-representations"}（equivalent）。则${\sum_{g\in G}\chi_V(g)=0}$。

读法：不可约，又不是什么也不动的那一种，全册的迹加起来就一定抵消干净。

:::proof
**证明**：[全体迹的平均，等于不动向量占的维数](lesson:math.representation-theory.maschke-theorem#thm-fixed-vectors)。所以只要证${V^G=\{\vb 0\}}$。

$V^G$里的向量，谁也挪不动，所以$V^G$是:term[不变子空间]{id="math.representation-theory.invariant-subspace"}（invariant subspace）。$V$不可约，它只能是$\{\vb 0\}$或者整个$V$。

假如它是整个$V$，那么每个$\rho(g)$都是$I$，每条直线都不变。$V$不可约，自己就只能是一条直线。这就是平凡表示，和条件不合。
:::

拿立方体的 24 个旋转来试。它们在三维空间里不可约，[舒尔引理](lesson:math.representation-theory.schur-lemma)例 1 证过。五类旋转的迹，是[特征标](lesson:math.representation-theory.characters)那一节例 1 算过的：

- 不转，1 个，迹是 3。
- 绕面心轴转$90^\circ$，6 个，迹是 1。
- 绕面心轴转$180^\circ$，3 个，迹是$-1$。
- 绕体对角线转$120^\circ$，8 个，迹是 0。
- 绕棱中点轴转$180^\circ$，6 个，迹是$-1$。

加起来是

$$
1\cdot3+6\cdot1+3\cdot(-1)+8\cdot0+6\cdot(-1)=0 .
$$

边界情况：「不可约」去不掉。正方形四个角上的:term[置换表示]{id="math.representation-theory.permutation-representation"}（permutation representation），8 个迹是 4、2、2 和五个 0，加起来是 8。里面藏着一份平凡表示。

可是要比较两个:term[特征标]{id="math.representation-theory.character"}（character），光看一列不够。开关的例子里，两列相乘，乘出来的还是一个不可约特征标，所以这条定理就够了。2 维以上，乘出来的未必不可约，得另想办法。

### 两列数的内积

先把「比较」说清楚。

::anchor{id="def-class-function-inner-product"}
设$G$是有限群，$\varphi$、$\psi$是$G$上的:term[类函数]{id="math.representation-theory.class-function"}（class function）。规定${\langle\varphi,\psi\rangle=\frac1{\lvert G\rvert}\sum_{g\in G}\overline{\varphi(g)}\,\psi(g)}$，叫作类函数的内积（inner product of class functions）。

读法：两列数对着乘，前一个取共轭，再求平均。

为什么取共轭：1 维:term[特征标]{id="math.representation-theory.character"}（character）的值，模都是 1。取了共轭，自己和自己相乘，处处得 1，平均也是 1。为什么求平均：群有大有小，除以个数才好比。

它合乎[复内积](lesson:math.linear-algebra.hermitian-unitary#def-complex-inner-product)的三条要求。对第二个函数是线性的。前后对调，得到共轭。$\varphi$不恒为 0 时，$\langle\varphi,\varphi\rangle$是正数。

不少书把共轭放在后一个上，翻书时留意。

类函数在一个共轭类（conjugacy class）里只取一个值，所以不必一个元素一个元素地加。设共轭类是$C_1,\dots,C_r$，把值写成$\varphi(C_j)$，那么

$$
\langle\varphi,\psi\rangle=\frac1{\lvert G\rvert}\sum_{j=1}^r\lvert C_j\rvert\,\overline{\varphi(C_j)}\,\psi(C_j).
$$

每一类要乘上它有几个元素。

边界情况：群只有单位元时，类函数只是一个数。内积就是两个数相乘，前一个取共轭。

拿$D_4$来试。[四旋翼的三份](lesson:math.representation-theory.characters)，特征标是下面三行：

$$
\begin{array}{lrrrrr}
&e&r^2&r&s&rs\\
\text{这一类有几个}&1&1&2&2&2\\
\text{上升}&1&1&1&1&1\\
\text{倾斜}&2&-2&0&0&0\\
\text{转向}&1&1&-1&-1&1
\end{array}
$$

「倾斜」和自己做内积，是${\frac18(4+4)=1}$。「上升」和「转向」做内积，是

$$
\tfrac18(1+1-2-2+2)=0 .
$$

另外几对也算一算。和自己都是 1，和别的都是 0。三行就像三根互相垂直、长度都是 1 的坐标轴。这是碰巧吗？

$\mathbf1$也用来记:term[平凡表示]{id="math.representation-theory.trivial-representation"}（trivial representation）的特征标，处处是 1。和它做内积，就是求平均。

所以前面的两件事可以改写。一件是${\dim V^G=\langle\mathbf1,\chi_V\rangle}$。另一件是，不和平凡表示:term[等价]{id="math.representation-theory.equivalent-representations"}（equivalent）的不可约特征标，都和$\mathbf1$垂直。

### 随手填一个矩阵，求平均

先看清要算的是什么。两个:term[特征标]{id="math.representation-theory.character"}（character）的内积，是两个迹相乘，前一个取共轭，再求平均。迹是对角线上几格之和。所以乘开以后，每一项都是两本册子各出一格，相乘，再求平均。

一格一格去算，换一个群又得从头来。不如一次算一整张。

两本册子记作$\rho$和$\sigma$。随手填一个矩阵$T$，算${\sigma(g)^{-1}T\rho(g)}$。它的每一格，都是由$\sigma(g)^{-1}$的一格乘$\rho(g)$的一格，再乘$T$里的一个数，加起来的。

$\sigma(g)$是酉矩阵（unitary matrix）时，取逆就是取共轭转置，这正是要的那种乘积。所以先问：这一整张对全群求平均，还剩下什么？

也可以这样看。$T$像是两个:term[表示]{id="math.representation-theory.representation"}（representation）中间架的一座桥，随手架的多半不守规矩。那就让全体元素各改一遍，再求平均。

先在$D_4$的 2 维表示上做，两头都是它自己。取${T=\begin{pmatrix}a&b\\c&d\end{pmatrix}}$，算$\rho(g)^{-1}T\rho(g)$。八个元素只给出四种结果，每种两次：

$$
\begin{pmatrix}a&b\\c&d\end{pmatrix},\quad
\begin{pmatrix}d&-c\\-b&a\end{pmatrix},\quad
\begin{pmatrix}a&-b\\-c&d\end{pmatrix},\quad
\begin{pmatrix}d&c\\b&a\end{pmatrix}.
$$

第一个来自不动和转$180^\circ$，第二个来自两种转$90^\circ$，后两个来自四个翻折。加起来除以 4，得

$$
\begin{pmatrix}\frac{a+d}2&0\\0&\frac{a+d}2\end{pmatrix}.
$$

四个数填得再乱，平均以后只剩一个，就是迹的一半。

::anchor{id="thm-schur-average"}
**定理**　设$G$是有限群，$V$、$W$是$G$的:term[不可约表示]{id="math.representation-theory.irreducible-representation"}（irreducible representation），$\rho$、$\sigma$依次是它们的同态，${T:V\to W}$是任意一个线性映射。规定${\widetilde T=\frac1{\lvert G\rvert}\sum_{g\in G}\sigma(g)^{-1}T\rho(g)}$。则$\widetilde T$是:term[交缠算子]{id="math.representation-theory.intertwiner"}（intertwining operator）。$V$、$W$不:term[等价]{id="math.representation-theory.equivalent-representations"}（equivalent）时，${\widetilde T=0}$；${W=V}$并且${\sigma=\rho}$时，${\widetilde T=\frac{\tr T}{\dim V}I}$。

读法：不是同一种册子，随手架的桥平均以后什么也不剩。是同一本册子，只剩下一个数，由$T$的迹定。

:::proof
**证明**：任取${h\in G}$，记${k=gh}$。$g$跑遍$G$时，$k$也恰好跑遍一次。又${g=kh^{-1}}$，所以${\sigma(g)^{-1}=\sigma(h)\sigma(k)^{-1}}$。于是

$$
\widetilde T\rho(h)=\frac1{\lvert G\rvert}\sum_{g\in G}\sigma(g)^{-1}T\rho(gh)
=\sigma(h)\,\frac1{\lvert G\rvert}\sum_{k\in G}\sigma(k)^{-1}T\rho(k)=\sigma(h)\widetilde T .
$$

这就是交缠算子的条件。

$V$、$W$不等价时，由[舒尔引理](lesson:math.representation-theory.schur-lemma#thm-schur)，交缠算子只有零映射。

${W=V}$、${\sigma=\rho}$时，由[到自己去的只是乘一个数](lesson:math.representation-theory.schur-lemma#thm-schur-scalar)，${\widetilde T=\lambda I}$。两边取迹。求平均的每一项$\rho(g)^{-1}T\rho(g)$都和$T$相似，迹都是$\tr T$。所以${\lambda\dim V=\tr T}$。
:::

群有限，用在除以$\lvert G\rvert$。复数，用在:term[舒尔引理]{id="math.representation-theory.schur-lemma"}（Schur's lemma）的后一半，要取特征值。

### 册子的每一格

回到一格一格。拿$D_4$在平面上的:term[表示]{id="math.representation-theory.representation"}（representation）来翻，坐标轴取横的和竖的。盯住左上角那一格，从头翻到尾：在$e$、$r^2$和两个翻折处是$\pm1$，在另外四页是 0。平方的平均是$\frac48$，正是$\frac12$。

右上角那一格，恰好反过来：在这四页是 0，在另外四页是$\pm1$。平方的平均又是$\frac12$。两格相乘，页页是 0，平均当然是 0。

$\frac12$从哪里来？换一本 3 维的册子，还是$\frac12$吗？

把$T$填得最省：只有一格是 1，别的全是 0。这时$\widetilde T$的每一格，就只剩两本册子里两格的乘积求平均。

取一组基，使每一页都是酉矩阵。[有限群总办得到](lesson:math.representation-theory.maschke-theorem#thm-unitarizable)。这样取逆就是取共轭转置，所以

$$
\bigl(\sigma(g)^{-1}\bigr)_{lk}=\overline{\sigma_{kl}(g)} .
$$

::anchor{id="thm-matrix-orthogonality"}
**定理**　设$\rho$、$\sigma$是有限群$G$的两个:term[不可约表示]{id="math.representation-theory.irreducible-representation"}，每一页都写成酉矩阵，$\rho_{mn}(g)$是$\rho(g)$第$m$行第$n$列的数。(1) $\rho$、$\sigma$不:term[等价]{id="math.representation-theory.equivalent-representations"}（equivalent）时，对任意$k,l,m,n$都有${\frac1{\lvert G\rvert}\sum_g\overline{\sigma_{kl}(g)}\,\rho_{mn}(g)=0}$。(2) $\rho$是$d$维时，${\frac1{\lvert G\rvert}\sum_g\overline{\rho_{kl}(g)}\,\rho_{mn}(g)}$在${k=m}$、${l=n}$时等于$\frac1d$，否则等于 0。

读法：盯住册子的一个格子，从头翻到尾，抄成一列数。不同格子的两列互相垂直。同一格的模的平方，平均起来是维数分之一。

:::proof
**证明**：取$T$，它的第$k$行第$m$列是 1，别处是 0。$\sigma(g)^{-1}T\rho(g)$的第$l$行第$n$列，只剩一项：

$$
\bigl(\sigma(g)^{-1}\bigr)_{lk}\,\rho_{mn}(g)=\overline{\sigma_{kl}(g)}\,\rho_{mn}(g).
$$

所以要求的平均，就是$\widetilde T$的第$l$行第$n$列。

不等价时，由[随手架的桥平均以后是零](lesson:math.representation-theory.orthogonality-relations#thm-schur-average)，它是 0。

${\sigma=\rho}$时，${\widetilde T=\frac{\tr T}dI}$。$T$的迹在${k=m}$时是 1，否则是 0。$I$在这一格的数，${l=n}$时是 1，否则是 0。合起来就是要证的。
:::

所以刚才的$\frac12$，是因为册子是 2 维的。3 维的不可约册子写成酉矩阵，同样去算每一格，得$\frac13$。

边界情况：要写成酉矩阵才对。[丁画的那两根斜轴](lesson:math.representation-theory.characters)，左上角在四种旋转和左右对调$s$这五页都是$\pm1$。八页的平方平均起来，至少是$\frac58$，已经不是$\frac12$了。

### 特征标的正交关系

迹是对角线上几格之和。格子和格子垂直，迹和迹也就垂直。

::anchor{id="thm-first-orthogonality"}
**定理（特征标的:term[正交关系]{id="math.representation-theory.orthogonality-relations"}，orthogonality relations）**　设$V$、$W$是有限群$G$的:term[不可约表示]{id="math.representation-theory.irreducible-representation"}。则${V\cong W}$时，${\langle\chi_V,\chi_W\rangle=1}$。$V$、$W$不:term[等价]{id="math.representation-theory.equivalent-representations"}（equivalent）时，${\langle\chi_V,\chi_W\rangle=0}$。

读法：两两不等价的不可约表示，:term[特征标]{id="math.representation-theory.character"}（character）两两垂直，长度都是 1。

:::proof
**证明**：换基不改变特征标，换成等价的也不改变。所以可以把两边都写成酉矩阵。${V\cong W}$时，两边就取同一本册子。

两本册子依次记作$\rho$和$\sigma$。把两个迹写成对角线上的和，乘开，得

$$
\langle\chi_V,\chi_W\rangle=\sum_{k,m}\frac1{\lvert G\rvert}\sum_{g\in G}\overline{\rho_{kk}(g)}\,\sigma_{mm}(g).
$$

不等价时，由[格子的正交](lesson:math.representation-theory.orthogonality-relations#thm-matrix-orthogonality)，每一项都是 0。

是同一本$d$维的册子时，只有${k=m}$的那些项不是 0。它们有$d$个，每个是$\frac1d$，加起来是 1。
:::

所以$D_4$的三行不是碰巧。1 维的情形更早就碰到过。[舒尔引理](lesson:math.representation-theory.schur-lemma)第 4 题里，凑狄利克雷（Lejeune Dirichlet）的标法，用的就是「乘共轭，再求平均」。

1905 年，舒尔（Issai Schur）由那条引理出发，重新建立了弗罗贝尼乌斯（Ferdinand Georg Frobenius）的特征标理论。上面走的就是这条路。

垂直的向量挤不下太多。[特征标](lesson:math.representation-theory.characters)那一节问过，不可约特征标最多能有几个。现在可以回答一半。

::anchor{id="thm-irreducible-count-bound"}
**定理**　有限群$G$的两两不等价的不可约表示，个数不超过$G$的共轭类（conjugacy class）的个数。

读法：共轭类有几个，不可约的册子至多就有几种。

:::proof
**证明**：设$\chi_1,\dots,\chi_k$是两两不等价的不可约表示的特征标，${c_1\chi_1+\dots+c_k\chi_k=0}$。两边和$\chi_j$做内积，左边只剩$c_j$，所以${c_j=0}$。

于是它们线性无关。它们都在:term[类函数]{id="math.representation-theory.class-function"}（class function）的空间里，[这个空间的维数是共轭类的个数](lesson:math.representation-theory.characters#def-class-function)。所以$k$不超过它。
:::

$D_4$有 5 个共轭类。上升、倾斜、转向是三个，至多再有两个。是不是总凑得满，留给[正则表示](lesson:math.representation-theory.regular-representation)那一节。

### 每种各有几份

有了互相垂直的坐标轴，一个向量在每根轴上占多少，做内积就知道。有两笔欠账，都靠这一招来还。

::anchor{id="def-multiplicity"}
设$G$是有限群，$V$是$G$的:term[表示]{id="math.representation-theory.representation"}（representation）。把$V$写成:term[不变子空间]{id="math.representation-theory.invariant-subspace"}（invariant subspace）的直和${V=W_1\oplus\dots\oplus W_k}$，每一份都不可约。设$U$是$G$的:term[不可约表示]{id="math.representation-theory.irreducible-representation"}（irreducible representation）。$W_1,\dots,W_k$里和$U$:term[等价]{id="math.representation-theory.equivalent-representations"}（equivalent）的份数，叫作$U$在$V$里的:term[重数]{id="math.representation-theory.multiplicity"}（multiplicity）。

读法：拆到底以后，这一种零件有几个。一个也没有，重数就是 0。

第一笔账，就在这个定义里。[马施克定理](lesson:math.representation-theory.maschke-theorem#thm-maschke)只说拆得开，没有说只有一种拆法。换个人来拆，数出来的份数会不会不同？

::anchor{id="thm-multiplicity"}
**定理**　设$V$是有限群$G$的表示，$U$是$G$的不可约表示。不管怎样把$V$拆成不可约的不变子空间的直和，$U$的重数都等于$\langle\chi_U,\chi_V\rangle$。

读法：各种零件有几个，由一列迹就算得出，和怎样拆没有关系。

:::proof
**证明**：直和的:term[特征标]{id="math.representation-theory.character"}（character）相加，所以${\chi_V=\chi_{W_1}+\dots+\chi_{W_k}}$。内积对第二个函数是线性的，

$$
\langle\chi_U,\chi_V\rangle=\langle\chi_U,\chi_{W_1}\rangle+\dots+\langle\chi_U,\chi_{W_k}\rangle .
$$

由[正交关系](lesson:math.representation-theory.orthogonality-relations#thm-first-orthogonality)，和$U$等价的那几项是 1，别的是 0。所以右边就是份数。左边没有提到拆法。
:::

重数只能是 0、1、2 这样的整数。所以它顺便是一道验算。算出分数或者负数，就是算错了，不然就是抄来的那列数，根本不是哪个表示的特征标。

边界情况：定下来的是份数，不一定是那几个子空间。什么也不挪的群作用在$\C^2$上，任取两条不同的直线，都是一种拆法。不管怎样取，:term[平凡表示]{id="math.representation-theory.trivial-representation"}（trivial representation）总是两份。

第二笔账，是[特征标](lesson:math.representation-theory.characters)那一节欠下的。那里说，有限群的两个表示特征标相同就等价，证明留到这里。

::anchor{id="thm-same-character"}
**定理**　设$V$、$W$是有限群$G$的两个表示，${\chi_V=\chi_W}$。则${V\cong W}$。

读法：有限群的两本册子，只要每一页的迹都相同，就是同一本，只是坐标轴画得不同。

:::proof
**证明**：任取一个不可约表示$U$。它在两边的重数，依次是$\langle\chi_U,\chi_V\rangle$和$\langle\chi_U,\chi_W\rangle$，两者相同。

所以两边拆到底，各种零件的个数一样多。把$V$的每一份和$W$的一份配成对，每一对都等价，有一个可逆的:term[交缠算子]{id="math.representation-theory.intertwiner"}（intertwining operator）。

一份一份地送，合起来就是$V$到$W$的线性映射。它可逆，也和每个$g$可以换先后。
:::

于是化学家的手册站得住脚。每页只印一个数，看着丢掉了几乎整个矩阵，其实除了坐标轴怎样画，什么也没有丢。

条件里的「有限」去不掉。存钱罐的那本册子和每页都是$I$的那本，迹处处相同，却不等价。毛病出在前一本拆不到底，从第一步起就数不了份数。

### 一个数，判断能不能再拆

手里只有一列迹，没有别的册子可比，能不能判断它可不可约？

::anchor{id="thm-irreducibility-criterion"}
**定理**　设$V$是有限群$G$的:term[表示]{id="math.representation-theory.representation"}（representation），拆到底以后，出现的是两两不:term[等价]{id="math.representation-theory.equivalent-representations"}（equivalent）的:term[不可约表示]{id="math.representation-theory.irreducible-representation"}（irreducible representation）$U_1,\dots,U_r$，依次有$m_1,\dots,m_r$份。则${\langle\chi_V,\chi_V\rangle=m_1^2+\dots+m_r^2}$。所以$V$不可约，当且仅当${\langle\chi_V,\chi_V\rangle=1}$。

读法：迹的模平方，求个平均。得 1 就不能再拆，超过 1 就一定能拆。

:::proof
**证明**：${\chi_V=m_1\chi_{U_1}+\dots+m_r\chi_{U_r}}$。和自己做内积，不同的两项垂直，只剩下各项和自己的，得$m_1^2+\dots+m_r^2$。

这个和等于 1，只能是一个$m_i$为 1，没有别的。这就是说$V$只有一份，也就是不可约。
:::

拿立方体的旋转在三维空间里的表示来试：

$$
\tfrac1{24}\bigl(1\cdot3^2+6\cdot1^2+3\cdot(-1)^2+8\cdot0^2+6\cdot(-1)^2\bigr)=1 .
$$

一行算术，就知道没有一条直线、一个平面留得住。不用动手去找，也不用说明为什么找不到。

边界情况：得 2，只能是两份不同的。得 3，是三份不同的。得 4 就有两种可能，四份各不相同，或者同一种两份。

[舒尔引理](lesson:math.representation-theory.schur-lemma#thm-schur-scalar)说，不可约时，和全册交换的只有数的倍数。反过来，对有限群也成立。

::anchor{id="thm-schur-converse"}
**定理**　设$V$是有限群$G$的表示。如果和每个$\rho(g)$都交换的线性算子只有$\lambda I$这一种，$\lambda$是复数，那么$V$不可约。

读法：有限群的册子，要是只有数的倍数和它全册交换，就再也拆不开。

:::proof
**证明**：假如$V$可约，取一个:term[不变子空间]{id="math.representation-theory.invariant-subspace"}（invariant subspace）$W$，既不是只有零向量，也不是整个空间。由[平均投影的定理](lesson:math.representation-theory.maschke-theorem#thm-averaged-projection)，有一个到$W$的投影，和每个$\rho(g)$都交换。

这个投影留住$W$里的向量，又把一些不为零的向量压成$\vb 0$，所以它不是$\lambda I$。和条件矛盾。
:::

「有限」又去不掉。把行列式不为 0 的$\begin{pmatrix}a&b\\0&d\end{pmatrix}$全体作用在$\C^2$上，和它们都交换的只有$\lambda I$。可是横轴不变，它可约。

### 不动的点，平均有几个

:term[置换表示]{id="math.representation-theory.permutation-representation"}（permutation representation）的迹，数的是有几个点没有动。那么和$\mathbf1$做内积，和自己做内积，数的是什么？

::anchor{id="thm-fixed-point-average"}
**定理**　设有限群$G$作用在非空有限集$X$上，$\chi$是置换表示的:term[特征标]{id="math.representation-theory.character"}（character）。则$\langle\mathbf1,\chi\rangle$等于$X$上轨道（orbit）的条数。让$G$也作用在点对上，${g\cdot(x,y)=(g\cdot x,\ g\cdot y)}$，${x,y\in X}$，${x=y}$也算，则$\langle\chi,\chi\rangle$等于点对的轨道的条数。

读法：平均有几个点没动，就有几条轨道。不动点数的平方平均起来，就是点对分成几类。

:::proof
**证明**：$\langle\mathbf1,\chi\rangle$是不动向量占的维数。设${\vb v=\sum_xc_x\vb e_x}$，则${g\vb v=\sum_xc_x\vb e_{g\cdot x}}$。所以$\vb v$谁也挪不动，当且仅当同一条轨道上的系数都相同。

把每条轨道上的$\vb e_x$各自加起来，每条轨道给出一个向量。它们正好是不动向量的一组基，所以维数是轨道的条数。

再看点对。一个点对被$g$留在原处，当且仅当它的两个点都不动。所以不动的点对有$\chi(g)^2$个。

对点对用刚证的一半，$\chi(g)^2$的平均就是点对的轨道条数。$\chi(g)$是实数，这个平均就是$\langle\chi,\chi\rangle$。
:::

第一半有个名字，叫:term[伯恩赛德引理]{id="math.abstract-algebra.burnside-lemma"}（Burnside's lemma）。[伯恩赛德引理与计数](lesson:math.abstract-algebra.burnside)那一节没有用矩阵，直接数出来的也是它。

拿正方形的四个角来试。8 个元素里，不动的点数是 4、2、2 和五个 0。平均是 1，只有一条轨道。

平方的平均是${\frac18(16+4+4)=3}$。点对恰好分成三类：同一个角，相邻的两个角，相对的两个角。

3 又说明它拆成三份，各不相同。这正是四旋翼的上升、倾斜、转向。数一数两个角之间有几种关系，就知道四个桨的拉力有几份可拆。

关系不超过三种时，几种关系就是几份。再多就未必，因为数出来的是平方和，见例 2。

关系最少的情形最有用。

::anchor{id="thm-two-transitive"}
**定理**　设有限群$G$作用在有限集$X$上，$X$至少有两个点。如果对任意${x\ne y}$和任意${x'\ne y'}$，都有${g\in G}$使${g\cdot x=x'}$、${g\cdot y=y'}$，就说这个作用是双传递的（doubly transitive）。这时置换表示是:term[平凡表示]{id="math.representation-theory.trivial-representation"}（trivial representation）和另一个:term[不可约表示]{id="math.representation-theory.irreducible-representation"}（irreducible representation）的直和，后者不和平凡表示:term[等价]{id="math.representation-theory.equivalent-representations"}（equivalent），特征标是${\chi-1}$，其中$\chi$是置换表示的特征标。

读法：任意两个不同的点，都能一起送到任意两个不同的点。那么减掉全体平均以后，剩下的一份就不能再拆。

:::proof
**证明**：任取两个点，各配上另一个不同的点，由条件，前一个就送得到后一个。所以$X$上只有一条轨道，平凡表示恰有一份。

点对只有两类，两个点相同的是一类，不同的是一类。所以${\langle\chi,\chi\rangle=2}$。写成平方和，只有${2=1+1}$，也就是两份，互不等价。一份是平凡表示，另一份的特征标就是${\chi-1}$。
:::

$S_n$调换$n$个坐标，当然合条件，所以$V_{\mathrm{std}}$不可约。[不变子空间与不可约表示](lesson:math.representation-theory.irreducible-representations#thm-standard-irreducible)那一节用向量算过一遍，这里只数了点对。

这个办法还管得到原来管不到的。把规矩改严，只许做偶数次两两对调，坐标之和为 0 的那份还不可约吗？

设${n\ge4}$，要把$x,y$依次送到$x',y'$。先随便找一种重排办到。要是它用了奇数次对调，就再对调一次$x',y'$以外的两个点，次数成了偶数，$x',y'$没有受影响。所以仍旧双传递，仍旧不可约。

边界情况：${n=3}$时没有多余的两个点。偶数次对调只剩下不动和两种轮换，不动的点数是$3,0,0$。平方的平均是 3，拆成三份，不是两份。

## 几何图像

![一张 32 行 32 列的方格图，每格空白或者涂色，大块的花样里套着同样的小块花样。第一行全是空白。甲行和乙行两行用强调色的方框圈出。下面把这两行放大，上下对齐，再下面一行在两行相同的位置画上小方块。小方块有 16 个，写着相同的位置 16 个，不同的位置 16 个](codewords.svg)

五个开关的群，32 个不可约:term[特征标]{id="math.representation-theory.character"}（character），一行一个。空白是 1，涂色是$-1$。

下面把甲、乙两行抽出来对齐。相同的 16 处，不同的 16 处，相乘再相加，正好抵消。换任意两行来比，也总是一半对一半。这就是:term[正交关系]{id="math.representation-theory.orthogonality-relations"}（orthogonality relations）画出来的样子。

## 例题

### 例 1　换一个人来拆六块太阳能板

[特征标](lesson:math.representation-theory.characters)那一节例 2 的小卫星，六个面各贴一块太阳能板。那里取相对两面的差与和，把六个读数拆成${3+1+2}$三份。

那里只核对了三份的迹加得起来，没有说它们还能不能再拆。换一个人，不取差、不取和，会不会拆出别的样子？

**为什么想到这么做**：能不能再拆，看自己和自己的内积。会不会拆出别的样子，看每种的:term[重数]{id="math.representation-theory.multiplicity"}（multiplicity）。两件事都只用迹，不用再去找子空间。

**推导**：24 个转动分成五类，次序照讲解里列的，依次有 1、6、3、8、6 个。六个面的迹是$6,2,2,0,0$，所以

$$
\langle\chi,\chi\rangle=\tfrac1{24}(1\cdot36+6\cdot4+3\cdot4)=\tfrac{72}{24}=3 .
$$

3 写成平方和，只有${1+1+1}$。所以拆到底恰好三份，两两不:term[等价]{id="math.representation-theory.equivalent-representations"}（equivalent）。原来的拆法已经是三份，每份就都不能再拆。

再核对 2 维的那一份。它的迹是$2,0,2,-1,0$，

$$
\tfrac1{24}(1\cdot4+3\cdot4+8\cdot1)=1 ,
$$

果然不可约。

换一个人来拆，每种仍旧各一份。连子空间也是同样三个。设他拆出的一份是$W$，再用一次[平均投影](lesson:math.representation-theory.maschke-theorem#thm-averaged-projection)，得到到$W$的投影$P$，它和 24 个转动都交换。由[几份互不等价时的那条定理](lesson:math.representation-theory.schur-lemma#thm-intertwiner-blocks)，$P$在原来的每一份上只是乘一个数。

投影做两次和做一次一样，所以这个数只能是 0 或 1。于是$W$是原来的几份合起来的。$W$不可约，就只能是其中的一份。

**白话**：六个读数里，本来就只有「太阳在哪边」「总共多少」「三对板怎样分」这三样。谁来拆，用什么办法拆，拆到底都是这三样。

3 也能不看迹就数出来。两个面之间只有三种关系：同一面，相邻，相对。

### 例 2　立方体框架的十二根杆

设想一个立方体的框架，十二根杆一样粗、一样长。每根杆上贴一片应变片（strain gauge），量它被拉长了多少。十二个读数写成$\C^{12}$里的向量，框架转一转，读数跟着换位子。

（1）它拆成哪几种，各有几份？（2）想从十二个读数里，线性地算出一个指方向的箭头，框架怎样转，箭头就怎样转。这样的算法有几种？

**为什么想到这么做**：十二维的空间，直接去找留得住的子空间，无从下手。迹却只有五个数，已经在[特征标](lesson:math.representation-theory.characters)那一节例 1 数好了：$12,0,0,0,2$。先算${\langle\chi,\chi\rangle}$，看看能剩下几种可能。

**推导**：（1）各类有 1、6、3、8、6 个，所以

$$
\langle\chi,\chi\rangle=\tfrac1{24}(1\cdot144+6\cdot4)=7 .
$$

7 写成平方和，有${4+1+1+1}$，也有七个 1 相加。可是这个群只有 5 个共轭类，两两不:term[等价]{id="math.representation-theory.equivalent-representations"}（equivalent）的:term[不可约表示]{id="math.representation-theory.irreducible-representation"}（irreducible representation）至多 5 个，凑不出七个 1。所以是四种，其中一种出现两次，别的各一次。

拿见过的三个去试。:term[平凡表示]{id="math.representation-theory.trivial-representation"}（trivial representation）、三维空间、例 1 里 2 维的那一份，:term[重数]{id="math.representation-theory.multiplicity"}（multiplicity）依次是

$$
\begin{aligned}
&\tfrac1{24}(12+6\cdot2)=1,\\
&\tfrac1{24}\bigl(3\cdot12+6\cdot(-1)\cdot2\bigr)=1,\\
&\tfrac1{24}(2\cdot12)=1 .
\end{aligned}
$$

三个都只有一份。出现两次的，是一个还没有见过的。从$12,0,0,0,2$里减去这三个，剩下$6,-2,-2,0,2$。它是同一种的两份，所以每一份是

$$
3,\ -1,\ -1,\ 0,\ 1 .
$$

于是${12=1+3+2+3'+3'}$，$3'$是另一种 3 维的不可约表示。验算一次：${\frac1{24}(9+6+3+6)=1}$。

$3'$其实早就露过面。四条体对角线的迹是$4,0,0,1,2$，减去 1 就是它。

（2）这样的算法，就是$\C^{12}$到$\C^3$的:term[交缠算子]{id="math.representation-theory.intertwiner"}（intertwining operator）。由[舒尔引理](lesson:math.representation-theory.schur-lemma#thm-hom-dimension)，它在不和$\C^3$等价的那几份上全是零。和$\C^3$等价的只有一份，在它上面只差一个倍数。所以除了一个倍数，算法只有一种。

它就是最自然的那种。从中心向每根杆的中点画一支箭头，乘上这根杆的读数，十二支加起来。框架转一转，加出来的箭头也跟着转。只有一根杆有读数时，它不是零，所以这就是要找的。

**白话**：十二个数里，指得出方向的只有一份。想出别的加权办法，只要对每根杆一视同仁，算出来的箭头还是它，至多差一个倍数。没有见过的那个$3'$，也不用去找它的空间，先把它的迹算了出来。

## 常见误区

- 「求内积时，每个共轭类算一次。」要乘上这一类有几个元素。立方体的旋转在三维空间里，漏乘就得到${\frac1{24}(9+1+1+0+1)=\frac12}$，会以为自己算错了迹。
- 「两个:term[表示]{id="math.representation-theory.representation"}（representation）不:term[等价]{id="math.representation-theory.equivalent-representations"}（equivalent），:term[特征标]{id="math.representation-theory.character"}（character）就正交。」要都不可约才行。正方形四个角的:term[置换表示]{id="math.representation-theory.permutation-representation"}（permutation representation）是 4 维的，:term[平凡表示]{id="math.representation-theory.trivial-representation"}（trivial representation）是 1 维的，两者不等价。内积却是 1，因为前者里面就有一份后者。
