---
id: math.representation-theory.projection-operators
title: |
  投影算符与对称性分析
goal: |
  会用投影算符把表示空间分解成各个不可约分量，并用它把和对称操作交换的矩阵化成小块，求出弹簧系统的简正模。
prerequisites: [math.representation-theory.character-tables, physics.oscillations-waves.normal-modes]
minutes: 126
summary: |
  照特征标加权求平均，就把空间按种类拆开，大矩阵化成小块。
status: reviewed
---

## 这一节要回答的问题

在骰子的六个面上各写一个数。每过一秒，每个面上的数换成四个邻面的平均。过很久会怎样，要多久？

把 1 到 6 写上去，让对面之和都是 7。一秒以后，六个面就全是 3.5。

换一种写法，1 对 2，3 对 4，5 对 6。这回永远到不了，只是越来越近，写 1 的那一面还一会儿偏高、一会儿偏低。都是 1 到 6，凭什么头一种一步到位？

## 讲解

### 六个数，三份

先跟着慢的那种走两步。写 1 的面，看到的邻面是 3、4、5、6，平均 4.5。写 2 的面看到的也是这四个。照样算，写 3、4 的面得 3.5，写 5、6 的面得 2.5。

再过一秒，三对面依次是 3、3.5、4。再过一秒是 3.75、3.5、3.25。偏差每秒减半，还反一次号。

[特征标](lesson:math.representation-theory.characters)例 2 的小卫星，也是六个面上六个数。那里把它们分成三份：对面之差、总量、三对怎样分。照着拆这六个数：

$$
\begin{array}{lrrrrrr}
\text{开始}&1&2&3&4&5&6\\
\text{总平均}&3.5&3.5&3.5&3.5&3.5&3.5\\
\text{对面之差}&-\frac12&\frac12&-\frac12&\frac12&-\frac12&\frac12\\
\text{三对的高低}&-2&-2&0&0&2&2
\end{array}
$$

每一列，下面三个数加起来就是最上面那个。现在分开看，求一次平均对每一份做了什么。

- 总平均这一份，六个数全一样，平均以后不变，乘 1。
- 对面之差这一份，四个邻面是两对，每对一正一负，全抵消，乘 0。
- 三对的高低这一份，设三对依次写着$p,q,w$，${p+q+w=0}$。写$p$的面，邻面是另外两对，平均是${\frac{q+w}2=-\frac p2}$。所以乘$-\frac12$。

一开头的问题就有了答案。第二份过一秒就没了。第三份每秒减半，还反号，最后只剩总平均。对面之和都是 7 的写法，没有第三份，所以一步到位。

为什么每一份恰好只乘一个数？把求平均这一步记作$A$，它是六维空间上的线性算子（linear operator）。先转骰子再求平均，和先求平均再转，结果一样。所以$A$是:term[交缠算子]{id="math.representation-theory.intertwiner"}（intertwining operator）。

[正交关系](lesson:math.representation-theory.orthogonality-relations)例 1 查过，这三份都不可约，两两不:term[等价]{id="math.representation-theory.equivalent-representations"}（equivalent）。由[舒尔引理的推论](lesson:math.representation-theory.schur-lemma#thm-intertwiner-blocks)，$A$在每一份上只能是乘一个数。

规则换一条也一样，只要对六个面一视同仁。比如每面换成对面的数，三份依次乘$1,-1,1$。六乘六的矩阵，不过是三个数。

麻烦在于，这三份是看出来的。换一个没有见过的:term[表示]{id="math.representation-theory.representation"}（representation），怎样把份拆出来？

### 先把同一种的放在一起

动手以前，先问该拆出什么。立方体框架有十二根杆，[正交关系](lesson:math.representation-theory.orthogonality-relations)例 2 数出，十二个读数拆成${1+3+2+3'+3'}$。其中$3'$来了两份。

那一节只数出了份数，没有找出$3'$在哪里。一份好找：四根竖杆依次写$1,-1,1,-1$，横杆全写 0。另外两个方向各照做一个，三个花样张成一份$3'$。还有一份藏在别处，后面再找。

同一种来了两份，再分成哪两份，办法有无穷多种，[舒尔引理](lesson:math.representation-theory.schur-lemma)第 5 题（3）求过。可是两份合起来的那 6 维呢，也要看谁来拆吗？

::anchor{id="def-isotypic-component"}
设$G$是有限群（finite group），$V$是$G$的:term[表示]{id="math.representation-theory.representation"}（representation），$U$是$G$的一个:term[不可约表示]{id="math.representation-theory.irreducible-representation"}（irreducible representation）。把$V$里和$U$:term[等价]{id="math.representation-theory.equivalent-representations"}（equivalent）的:term[不变子空间]{id="math.representation-theory.invariant-subspace"}（invariant subspace）全部加起来，得到的子空间叫作$V$的$U$:term[同型分量]{id="math.representation-theory.isotypic-component"}（isotypic component）。一个也没有时，规定它是$\{\vb 0\}$。

读法：凡是$U$那一种的，都归到一堆。「加起来」是说，从这些子空间里各取向量，凡是加得出来的都算在内。

为什么这样定义：不挑哪一份，全都要。没有人的选择夹在里面，得到的东西才只由$V$定。

例子：骰子的三份，各自就是一个同型分量。十二根杆里，$3'$的同型分量是 6 维的。

以后把$G$的不可约表示取全，两两不等价，记作$V_1,\dots,V_r$，维数是$d_1,\dots,d_r$。$V$的$V_i$同型分量记作$V^{(i)}$。

::anchor{id="thm-isotypic-decomposition"}
**定理**　设$V$是有限群$G$的表示，$V_i$在$V$里的:term[重数]{id="math.representation-theory.multiplicity"}（multiplicity）是$m_i$。则${V=V^{(1)}\oplus\dots\oplus V^{(r)}}$，并且${\dim V^{(i)}=m_id_i}$。不管怎样把$V$拆成不可约的不变子空间的直和，和$V_i$等价的那几份合起来，都正好是$V^{(i)}$。

读法：只拆到「哪一种」为止，谁来拆都一样。一种里有好几份时，再往下分才要人来挑。

:::proof
**证明**：由[马施克定理](lesson:math.representation-theory.maschke-theorem#thm-maschke)，${V=W_1\oplus\dots\oplus W_k}$，每一份都不可约。把和$V_i$等价的那几份合起来，记作$U_i$。这几份各在$V^{(i)}$里，所以${U_i\subseteq V^{(i)}}$。

反过来，设$W$是任意一个和$V_i$等价的不变子空间。把${\vb w\in W}$照直和写开，取它在$W_j$里的那一份。群把每一份都留在原处，所以先取份再挪，和先挪再取份，结果一样。这样得到$W$到$W_j$的:term[交缠算子]{id="math.representation-theory.intertwiner"}（intertwining operator）。

$W_j$不和$V_i$等价时，由[舒尔引理](lesson:math.representation-theory.schur-lemma#thm-schur)，这个算子是零。所以$\vb w$只在$U_i$的那几份里有东西，${W\subseteq U_i}$。这样的$W$全加起来，也还在$U_i$里。于是${V^{(i)}=U_i}$。

把$W_1,\dots,W_k$照种类归堆，$V$就是各个$U_i$的直和。第$i$堆有$m_i$份，每份$d_i$维。
:::

所以要造的机器很明确：给一个向量，说出它在每个$V^{(i)}$里的那一份。

### 给每个元素配一个权

有一种已经会了。对:term[平凡表示]{id="math.representation-theory.trivial-representation"}（trivial representation），[把全体$\rho(g)$取平均](lesson:math.representation-theory.maschke-theorem#thm-fixed-vectors)就行。会挪动的部分全抵消，留下来的是谁也挪不动的。

要留下别的种，就不能人人一样重。给$g$配一个权$f(g)$，看$\sum_gf(g)\rho(g)$做什么。

[一整类一起加](lesson:math.representation-theory.regular-representation#thm-class-sum)的那条定理早就备好了。$f$是:term[类函数]{id="math.representation-theory.class-function"}（class function）时，在:term[不可约表示]{id="math.representation-theory.irreducible-representation"}（irreducible representation）$V_j$上，这个和只是乘一个数：

$$
\frac1{d_j}\sum_{g\in G}f(g)\chi_j(g).
$$

我们要它在${j=i}$时是 1，在别的$j$上是 0。什么样的$f$，和$\chi_i$乘起来加不成 0，和别的$\chi_j$乘起来都加成 0？这正是:term[正交关系]{id="math.representation-theory.orthogonality-relations"}（orthogonality relations）说的，见[特征标的那一条](lesson:math.representation-theory.orthogonality-relations#thm-first-orthogonality)。$f$取$\overline{\chi_i}$，再补上倍数就行。

::anchor{id="thm-projection-formula"}
**定理（投影公式，projection formula）**　设$V$是有限群$G$的:term[表示]{id="math.representation-theory.representation"}（representation），$V_i$是$G$的不可约表示，维数是$d_i$，:term[特征标]{id="math.representation-theory.character"}（character）是$\chi_i$。规定${P_i=\frac{d_i}{\lvert G\rvert}\sum_{g\in G}\overline{\chi_i(g)}\,\rho(g)}$，叫作$V_i$的:term[投影算符]{id="math.representation-theory.projection-operator"}（projection operator）。则$P_i$是到:term[同型分量]{id="math.representation-theory.isotypic-component"}（isotypic component）$V^{(i)}$的投影，和每个$\rho(g)$都交换。${i\ne j}$时${P_iP_j=0}$，并且${P_1+\dots+P_r=I}$。

读法：把向量挪遍全群，每挪一次，乘上$\overline{\chi_i(g)}$，再加起来。合拍的那一种互相加强，别的种全抵消。这里的「投影」，照[马施克定理](lesson:math.representation-theory.maschke-theorem#def-projection-onto)那一节的意思：像都在里面，里面的都不动。

:::proof
**证明**：把$V$拆成不可约的几份的直和。每个$\rho(g)$留得住每一份，所以$P_i$也留得住。

看和$V_j$:term[等价]{id="math.representation-theory.equivalent-representations"}（equivalent）的一份。$\overline{\chi_i}$是类函数，所以$P_i$在这一份上是乘一个数，等于

$$
\frac1{d_j}\cdot\frac{d_i}{\lvert G\rvert}\sum_{g\in G}\overline{\chi_i(g)}\,\chi_j(g)=\frac{d_i}{d_j}\langle\chi_i,\chi_j\rangle .
$$

由正交关系，${j=i}$时是 1，${j\ne i}$时是 0。所以$P_i$不动$V^{(i)}$，把别的同型分量都压成$\vb 0$。

剩下几条，在每一份上看就行。$P_i$在每一份上都是乘一个数，自然和$\rho(g)$交换。接连做$P_j$、$P_i$，每一份上总有一个 0。各个$P_i$加起来，每一份上恰有一个 1。
:::

拿骰子试一次，看它能不能不靠眼力，把三份算出来。只在上面写 1，另外五面写 0。[立方体的五类转动](lesson:math.representation-theory.character-tables)，把上面依次送到哪里，数一数：

$$
\begin{array}{lrrrrr}
&\text{不转}&\text{面心轴}90^\circ&\text{面心轴}180^\circ&\text{体对角线}120^\circ&\text{棱中点轴}180^\circ\\
\text{还在上面}&1&2&1&0&0\\
\text{到下面}&0&0&2&0&2\\
\text{到某个侧面}&0&1&0&2&1
\end{array}
$$

最后一行是四个侧面里每一个的次数。2 维的那一种，五类的特征标是$2,0,2,-1,0$，前面乘$\frac2{24}$。所以三行加权，依次得

$$
\begin{aligned}
\text{上面：}&\tfrac1{12}(2+2)=\tfrac13,\\
\text{下面：}&\tfrac1{12}(2\cdot2)=\tfrac13,\\
\text{侧面：}&\tfrac1{12}(-1\cdot2)=-\tfrac16 .
\end{aligned}
$$

上下一样高，四个侧面一样低，加起来是 0，正是「三对的高低」。

换成三维空间那一行$3,1,-1,0,-1$，前面乘$\frac3{24}$。算出来，上下两面是$\frac12$和$-\frac12$，侧面全是 0，这是「对面之差」。机器只看:term[特征标表]{id="math.representation-theory.character-table"}（character table），就把份找了出来。

边界情况：

- 上面的横线省不得。记${\omega=e^{2\pi i/3}}$，拿$\Z_3$的 1 维表示${\chi_1([j])=\omega^j}$来试。用$\chi_1$自己当权，得${\frac13(1+\omega^2+\omega^4)=0}$，该留的反而全扔了。$\chi_i$全是实数时，两种写法才没有差别。
- $P_i$只认种类。一种里有两份时，它把两份一起端出来，不管怎样分。
- $V$里没有这一种时，$P_i$就是零。拿:term[符号表示]{id="math.representation-theory.sign-representation"}（sign representation）那一行去投骰子的六个数，得到的全是 0。
- 群要有限，才除得了$\lvert G\rvert$。平面的全体转动这样的群，要把求和换成积分，[马施克定理](lesson:math.representation-theory.maschke-theorem)第 7 题做过一次。

这样拆出来的几份，还互相垂直。

::anchor{id="thm-isotypic-orthogonal"}
**定理**　设$V$是有限群$G$的表示，带着一个:term[不变内积]{id="math.representation-theory.invariant-inner-product"}（invariant inner product）。则$V^{(1)},\dots,V^{(r)}$两两正交，每个$P_i$都是正交投影（orthogonal projection）。

读法：用不变的尺子量，不同种类之间没有斜着的。所以长度的平方，等于各份长度的平方之和。

:::proof
**证明**：内积不变，所以${\langle g\vb u,\vb v\rangle=\langle\vb u,g^{-1}\vb v\rangle}$。第一个向量里的数，提出来要取共轭。于是

$$
\langle P_i\vb u,\vb v\rangle=\frac{d_i}{\lvert G\rvert}\sum_{g\in G}\chi_i(g)\,\langle\vb u,g^{-1}\vb v\rangle .
$$

$\chi_i(g)$是$\overline{\chi_i(g^{-1})}$。$g$跑遍全群时，$g^{-1}$也恰好跑遍一次。所以右边就是$\langle\vb u,P_i\vb v\rangle$。

取${\vb u\in V^{(i)}}$，${\vb v\in V^{(j)}}$，${i\ne j}$。则

$$
\langle\vb u,\vb v\rangle=\langle P_i\vb u,\vb v\rangle=\langle\vb u,P_i\vb v\rangle=0 .
$$

$P_i$的核是别的几个分量的和，和$V^{(i)}$垂直，所以它是正交投影。
:::

### 一种有好几份，怎样配对

十二根杆的$3'$有两份，合成 6 维。一条对每根杆一视同仁的规则，在这 6 维上不再是一个数。它会是什么样？

先要两份「步调一致」的基：群怎样挪第一份的三个基向量，就怎样挪第二份的三个。这样的基，能不能也算出来？

把权换得更细就行。:term[特征标]{id="math.representation-theory.character"}（character）是对角线上几格之和，现在只用一格。

::anchor{id="thm-transfer-operator"}
**定理**　设$V$是有限群$G$的:term[表示]{id="math.representation-theory.representation"}（representation）。取:term[不可约表示]{id="math.representation-theory.irreducible-representation"}（irreducible representation）$V_i$的一本酉矩阵（unitary matrix）的册子，格子是$\rho^{(i)}_{kl}(g)$。规定${P^{(i)}_{kl}=\frac{d_i}{\lvert G\rvert}\sum_{g\in G}\overline{\rho^{(i)}_{kl}(g)}\,\rho(g)}$，叫作转移算符（transfer operator）。设$V$里有一份:term[不变子空间]{id="math.representation-theory.invariant-subspace"}（invariant subspace），在基$\vb e_1,\dots,\vb e_{d_i}$下的矩阵正是$\rho^{(i)}(g)$，则${P^{(i)}_{kl}\vb e_l=\vb e_k}$，${n\ne l}$时${P^{(i)}_{kl}\vb e_n=\vb 0}$，在别的种的:term[同型分量]{id="math.representation-theory.isotypic-component"}（isotypic component）上，$P^{(i)}_{kl}$是零。

读法：每份都有$d_i$个号位。$P^{(i)}_{kl}$把$l$号位上的搬到$k$号位，别的号位全清空。

:::proof
**证明**：$\rho(g)\vb e_n$是$\sum_m\rho^{(i)}_{mn}(g)\,\vb e_m$，所以

$$
P^{(i)}_{kl}\vb e_n=\sum_m\Bigl(\frac{d_i}{\lvert G\rvert}\sum_{g\in G}\overline{\rho^{(i)}_{kl}(g)}\,\rho^{(i)}_{mn}(g)\Bigr)\vb e_m .
$$

由[每一格的正交关系](lesson:math.representation-theory.orthogonality-relations#thm-matrix-orthogonality)，括号里只有${m=k}$、${n=l}$时是 1，别的都是 0。

别的种，每一份也取一组基，使矩阵是酉的。同一条定理说，不:term[等价]{id="math.representation-theory.equivalent-representations"}（equivalent）的两本册子，格子之间的和都是 0。
:::

${k=l}$的几个加起来，${P^{(i)}_{11}+\dots+P^{(i)}_{d_id_i}}$，权就成了迹，正好是$P_i$。所以是把$P_i$按号位又切了一刀。${d_i=1}$时只有一个号位，没有东西可切。

::anchor{id="def-symmetry-adapted-basis"}
设$V$是有限群$G$的表示，$V_i$的:term[重数]{id="math.representation-theory.multiplicity"}（multiplicity）是$m_i$。在$P^{(i)}_{11}$的像里取一组基${\vb v_{1,1},\dots,\vb v_{m_i,1}}$，再令${\vb v_{a,k}=P^{(i)}_{k1}\vb v_{a,1}}$，$k$从 1 到$d_i$。对每个$i$都这样做，得到的全部向量叫作$V$的一组对称化的基（symmetry-adapted basis）。

读法：先找齐各份的 1 号位，再让每个 1 号位把自己的 2 号位、3 号位领出来。

它确实是基，而且步调一致。先任取一种拆法，把每份的号位都排好。照上面的定理，$P^{(i)}_{11}$只留下各份的 1 号位，别的全清空。所以它的像正好由这$m_i$个 1 号位张成。

你挑的$\vb v_{1,1},\dots,\vb v_{m_i,1}$，不一定就是它们，也可能是组合，比如「第一份加第二份」。这不要紧。$P^{(i)}_{k1}$是线性的，1 号位怎样组合，$k$号位就用同样的系数组合。

第一份和第二份，被群挪起来步调一致。把两份的同一号位相加，得到的$d_i$个向量，挪起来还是这个步调。所以取定$a$的那$d_i$个张成一份，矩阵还是$\rho^{(i)}(g)$。组合的系数可以倒着解回去，所以合起来仍旧是基。

### 大矩阵化成小块

有了配好对的基，回头看那条一视同仁的规则。

::anchor{id="thm-commuting-block"}
**定理**　设$V$是有限群$G$的:term[表示]{id="math.representation-theory.representation"}（representation），线性算子$K$和每个$\rho(g)$都交换，$V_i$的:term[重数]{id="math.representation-theory.multiplicity"}（multiplicity）是$m_i$。取一组[对称化的基](lesson:math.representation-theory.projection-operators#def-symmetry-adapted-basis)$\vb v_{a,k}$。则对每个${m_i>0}$的$i$，有一个$m_i$阶矩阵$M_i$，使${K\vb v_{a,k}=\sum_{b=1}^{m_i}(M_i)_{ba}\vb v_{b,k}}$，$M_i$和$k$无关。所以$K$的特征值（eigenvalue）就是各个$M_i$的特征值，$M_i$的每个特征值重复$d_i$遍。

读法：先按种类分家，再按号位分家。同一种的$d_i$个号位，摊到的小矩阵一模一样，算一个就够了。

:::proof
**证明**：$K$和每个$\rho(g)$交换，所以和每个$P^{(i)}_{kl}$也交换。$\vb v_{a,1}$在$P^{(i)}_{11}$的像里，而$P^{(i)}_{11}$不动自己的像，所以

$$
K\vb v_{a,1}=KP^{(i)}_{11}\vb v_{a,1}=P^{(i)}_{11}K\vb v_{a,1}.
$$

右边还在$P^{(i)}_{11}$的像里，可以写成$\sum_b(M_i)_{ba}\vb v_{b,1}$。这就定出了$M_i$。

再用$P^{(i)}_{k1}$挪到$k$号位，它也和$K$交换：

$$
K\vb v_{a,k}=P^{(i)}_{k1}K\vb v_{a,1}=\sum_b(M_i)_{ba}\vb v_{b,k}.
$$

系数是同一套。把同一种、同一号位的基向量排在一起，$K$的矩阵就由小块沿对角线拼成，$M_i$出现$d_i$次。
:::

十二根杆的规则，写出来是十二阶矩阵。照这条定理，$1,3,2$三种各只剩一个数，$3'$剩一个二阶的小矩阵。它的两个特征值，各重复三遍。

算一次看看。规则取「每根杆上的数，换成和它有公共端点的四根杆之和」。$3'$的三个号位，正好配三根面心轴，拿竖直的那根当 1 号位。

前面找到的那一份里，1 号位就是竖杆的那个花样。它满足两条：绕竖轴转$90^\circ$，全变号。绕水平的棱中点轴转$180^\circ$，不变。两份步调一致，另一份的 1 号位也得这样。

另外三种里没有这样的花样。在十二根杆上照这两条去填，只有两个花样和它们的组合：

- $\vb a$：四根竖杆依次是$1,-1,1,-1$，横杆全是 0。
- $\vb b$：上面一圈四根横杆依次是$1,-1,1,-1$，下面一圈各和正上方那根反号，竖杆全是 0。

第二个就是藏着的那一份。现在用规则。先看$\vb a$：每根横杆两头各接一根竖杆，一正一负，抵消。每根竖杆的四个邻居全是横杆，全是 0，所以$\vb a$变成$\vb 0$。

再看$\vb b$：每根横杆的邻居里，两根竖杆是 0，同一圈的两根都和它反号。所以它变成自己的$-2$倍。每根竖杆的上头接着一正一负，下头也是，得 0。小矩阵就是

$$
M=\begin{pmatrix}0&0\\0&-2\end{pmatrix}.
$$

两个特征值是 0 和$-2$，各重复三遍。$1,3,2$那三种，照样各挑一个花样，算出来依次乘$4,2,-2$。十二阶的矩阵，几步加减就算完了。

小矩阵恰好是对角的，也有来历。框架上每根杆，都可以和正对着中心的那根对调。规则不变，$\vb a$不变，$\vb b$却变号，所以两个混不到一起。这个动作不在 24 个转动里。

::anchor{id="thm-forced-degeneracy"}
**定理**　设$V$是有限群$G$的表示，线性算子$K$和每个$\rho(g)$都交换。则$K$的每个特征值$\lambda$，满足${K\vb v=\lambda\vb v}$的向量组成:term[不变子空间]{id="math.representation-theory.invariant-subspace"}（invariant subspace）。它的维数，是几个$d_i$之和，至少是其中一个。

读法：群把一个特征向量（eigenvector）挪到别处，特征值不变。所以特征向量总是成套出现，一套至少是一种:term[不可约表示]{id="math.representation-theory.irreducible-representation"}（irreducible representation）那么多。

:::proof
**证明**：设${K\vb v=\lambda\vb v}$，则${K(g\vb v)=g(K\vb v)=\lambda(g\vb v)}$，$g\vb v$也在里面。这个子空间不是$\{\vb 0\}$，由:term[马施克定理]{id="math.representation-theory.maschke-theorem"}（Maschke's theorem），它是几份不可约的直和。
:::

[正则表示](lesson:math.representation-theory.regular-representation)第 3 题用过这个道理，断定碳原子笼子的特征值躲不开几重。这里说的是一般的$K$。

### 多出来的重数

每个面换成自己的$\alpha$倍，加四个邻面之和的$\beta$倍，再加对面的$\gamma$倍。这是对六个面一视同仁的一般规则。照前面的办法，三份依次乘

$$
\alpha+4\beta+\gamma,\qquad \alpha-\gamma,\qquad \alpha-2\beta+\gamma .
$$

三个数一般不同，依次是 1 重、3 重、2 重。重数是 24 个转动逼出来的。

改一条规则：每个面换成另外五个面的平均。这时${\alpha=0}$，${\beta=\gamma=\frac15}$，三个数是$1,-\frac15,-\frac15$。$-\frac15$成了 5 重。可是立方体的转动里，:term[不可约表示]{id="math.representation-theory.irreducible-representation"}（irreducible representation）最多 3 维，逼不出 5 重来。

前面十二根杆的$-2$也是这样，2 维的一份和 3 维的一份撞在一起。

::anchor{id="def-accidental-degeneracy"}
设$V$是有限群$G$的:term[表示]{id="math.representation-theory.representation"}（representation），线性算子$K$和每个$\rho(g)$都交换，$\lambda$是$K$的一个特征值。属于$\lambda$的特征向量连同$\vb 0$组成:term[不变子空间]{id="math.representation-theory.invariant-subspace"}（invariant subspace），如果它可约，就说$\lambda$有相对于$G$的:term[偶然简并]{id="math.representation-theory.accidental-degeneracy"}（accidental degeneracy）。

读法：群没有要求它们相等，它们却相等了。重数比群逼出来的多。

为什么要说「相对于$G$」：上面的 5 重，对 24 个转动是偶然的。换一个群看就不偶然。「另外五个面的平均」不管谁和谁相邻，所以六个面随意调换，规则都不变。对$S_6$来说，这 5 维是:term[标准表示]{id="math.representation-theory.standard-representation"}（standard representation），不可约，见[不可约表示](lesson:math.representation-theory.irreducible-representations#thm-standard-irreducible)。

边界情况：特征空间本身不可约，就不算偶然，哪怕它有 3 重。

所以碰到多出来的重数，先问一句：是不是漏看了更大的对称？在上面的例子里，把$\beta$、$\gamma$改得稍微不同，$S_6$的对称没有了，5 重立刻散成 3 重和 2 重。剩下的 3 重、2 重，只要 24 个转动的对称还在，就散不掉。

量子力学里也叫这个名字，见[立方盒子里的偶然简并](lesson:physics.quantum-mechanics.three-dimensional-box#def-accidental-degeneracy)。那里是两组编号的能量相等，却不是对调得来的。

### 弹簧上的小球

现在把它用到振动上。$N$个小球质量都是$m$，用弹簧连着，平衡时每根弹簧都是原长。小球稍稍离开平衡位置，把全部位移写成一个实向量$\vb x$。照[耦合振子](lesson:physics.oscillations-waves.normal-modes)的写法，

$$
m\ddot{\vb x}=-K\vb x,\qquad \text{势能}=\tfrac12\vb x\T K\vb x .
$$

$K$是实对称矩阵。${K\vb a=m\omega^2\vb a}$时，${\vb x=\vb a\cos(\omega t+\varphi)}$就是一个简正模（normal mode）。那一节只证了两个物块的情形。一般的情形由[实对称矩阵的谱定理](lesson:math.linear-algebra.spectral-theorem#thm-spectral)补上：总有一组正交规范基，全由$K$的特征向量组成。

对称操作怎样作用？设$g$是一个转动或者照镜子，把平衡位置的整个架子送回自己。它把一号球的位置送到二号球，就把一号球的位移也转过来，交给二号球。

这样得到$\vb x$的空间上的一个正交矩阵$O_g$。全体$O_g$给出一个:term[表示]{id="math.representation-theory.representation"}（representation）。用前面的定理时，把$\vb x$的分量也许取复数，$O_g$、$K$照旧，算完再取实的。

::anchor{id="thm-symmetry-commutes"}
**定理**　设小球质量都相同，势能是$\frac12\vb x\T K\vb x$，$K$是实对称矩阵。$O$是正交矩阵，对每个$\vb x$，$O\vb x$和$\vb x$的势能都相同。则${KO=OK}$。

读法：把整个局面搬一搬，弹簧伸缩得一样多，受力就跟着搬。

:::proof
**证明**：条件说${\vb x\T(O\T KO)\vb x=\vb x\T K\vb x}$，对每个$\vb x$成立。差${S=O\T KO-K}$是对称矩阵，而且$\vb x\T S\vb x$总是 0。取$\vb x$为$S$的特征向量，就知道特征值全是 0。

由谱定理，$S$是零矩阵，所以${O\T KO=K}$。两边左乘$O$，得${KO=OK}$。
:::

边界情况：质量不全相同时，方程里还有质量的矩阵。对称操作只对调质量一样的球，它才同样交换得过去。这种情形留给[分子的简正模与选择定则](lesson:math.representation-theory.molecular-vibrations)。

于是前面的定理全用得上。求简正模分四步：

1. 写出架子的对称群，看清每个操作怎样换球、怎样转位移。
2. 用:term[特征标]{id="math.representation-theory.character"}（character）数出，每种:term[不可约表示]{id="math.representation-theory.irreducible-representation"}（irreducible representation）来了几份。
3. 用:term[投影算符]{id="math.representation-theory.projection-operator"}（projection operator）、转移算符，挑出每一种的 1 号位。
4. 只在 1 号位上算$K$，得到$m_i$阶的小矩阵，求它的特征值$m\omega^2$。

架子没有连到墙、钉子这些不动的东西上时，整体平移、整体转一点点，都不拉伸弹簧。它们对应的特征值是 0，不算振动，可以先挑出去。

### 一圈小球

头一个例子用不着查表。$n$个一样的小球均匀地套在一个光滑的圆圈上，${n\ge3}$。相邻两个之间是一样的弹簧，也贴着圈，劲度系数都是$\kappa$。小球只能沿着圈滑。

小球从 0 编到${n-1}$，号码照模$n$算。第$j$个滑过的距离记作$x_j$。它受的力是${\kappa(x_{j+1}-x_j)-\kappa(x_j-x_{j-1})}$，所以

$$
(K\vb x)_j=\kappa\,(2x_j-x_{j-1}-x_{j+1}).
$$

硬算是$n$次方程。可是整圈挪一格，什么也没有变。

::anchor{id="thm-ring-modes"}
**定理**　设${n\ge3}$，$K$是上面这一圈弹簧的矩阵，${\omega=e^{2\pi i/n}}$。则对${k=0,1,\dots,n-1}$，向量${\vb u_k=(1,\omega^{-k},\omega^{-2k},\dots,\omega^{-(n-1)k})}$满足${K\vb u_k=4\kappa\sin^2\frac{\pi k}n\,\vb u_k}$。它们合起来是$\C^n$的一组基。

读法：花样由「整圈挪一格」定死，弹簧只管每个花样振得多快。

:::proof
**证明**：$\Z_n$的$[1]$把每个球上的数交给下一个，${[1]\vb e_j=\vb e_{j+1}}$。这是$\Z_n$的:term[正则表示]{id="math.representation-theory.regular-representation"}（regular representation），$\Z_n$的:term[不可约表示]{id="math.representation-theory.irreducible-representation"}（irreducible representation）是[${\chi_k([j])=\omega^{kj}}$](lesson:math.representation-theory.schur-lemma#thm-cyclic-irreducibles)，各来一次。把$\chi_k$的:term[投影算符]{id="math.representation-theory.projection-operator"}（projection operator）用在$\vb e_0$上，得

$$
P_k\vb e_0=\frac1n\sum_{j=0}^{n-1}\omega^{-kj}\vb e_j=\frac1n\vb u_k .
$$

所以$\vb u_k$张成$\chi_k$的那一份，全部$k$合起来是基。$K$和$[1]$交换，它在每一份上只是乘一个数。看$K\vb u_k$的第 0 个分量，这个数是

$$
\kappa(2-\omega^k-\omega^{-k})=2\kappa\Bigl(1-\cos\frac{2\pi k}n\Bigr)=4\kappa\sin^2\frac{\pi k}n .
$$
:::

六个球时，$k$从 0 到 5，特征值依次是${0,\kappa,3\kappa,4\kappa,3\kappa,\kappa}$。${k=0}$是整圈一起滑，不算振动。

$k$和${n-k}$的特征值总相同。${k=0}$和${k=\frac n2}$除外，它们没有另一个可配。单看$\Z_n$，两个花样属于两种不:term[等价]{id="math.representation-theory.equivalent-representations"}（equivalent）的 1 维:term[表示]{id="math.representation-theory.representation"}（representation），照定义，这个重合是偶然的。又该问那句话了：漏看了什么对称？

圈还能翻过来，$x_j$换成$-x_{-j}$，$K$也不变。转动连同翻面，组成$D_n$。

[正则表示](lesson:math.representation-theory.regular-representation)第 3 题（2）里也有这种配对，那里的理由是矩阵是实对称的。两个理由是一回事。和挪一格交换的矩阵，每一格填几，只看从行号往前数几格到列号。它又对称，所以往前几格、往后几格的数相同，自动就和翻面交换。

::anchor{id="thm-ring-pairs"}
**定理**　设${0<k<\frac n2}$。则$\vb u_k$、$\vb u_{n-k}$张成的平面，在$D_n$下不变而且不可约。所以和$D_n$的每个元素都交换的线性算子，在这个平面上只是乘一个数。

读法：往左绕和往右绕的两种波，翻个面就互换，所以快慢总是一样。

:::proof
**证明**：翻面把号码反过来，再变号，所以把$\vb u_k$送到$-\vb u_{n-k}$。平面不变。

假如里面有一条不变的直线，它先要在$[1]$下不变。$[1]$在两个向量上依次乘$\omega^k$、$\omega^{-k}$。${0<k<\frac n2}$时两个数不同，所以只能是这两条直线之一。可是翻面把它们对调了。

所以平面不可约。别处要是有和它等价的一份，里面就有$[1]$的特征值是$\omega^k$的向量。可是这样的向量只有$\vb u_k$的倍数，全在这个平面里。它就是一个:term[同型分量]{id="math.representation-theory.isotypic-component"}（isotypic component），和群交换的算子留得住它，在上面是一个数。
:::

真的位移是实数。平面里取实的两个，就是第$j$个分量为$\cos\frac{2\pi kj}n$和$\sin\frac{2\pi kj}n$的两种花样。

配对的证明里，没有用到弹簧只连相邻两个。隔一个球再连一圈弹簧，只要每处一样，花样照旧，一对一对的重合也照旧，变的只是特征值。

## 几何图像

![四幅骰子的展开图，用等号和加号连成一个算式。第一幅标着开始：上面 1，下面 2，左面 3，右面 4，前面 5，后面 6。等号右边第一幅是总平均，六格都是 3.5，下面写着一秒以后乘 1。第二幅是对面之差，1、3、5 的位置是负二分之一，2、4、6 的位置是二分之一，下面写着一秒以后乘 0。第三幅是三对的高低，上面和下面是负 2，左面和右面是 0，前面和后面是 2，下面写着一秒以后乘负二分之一](three-shares.svg)

展开图中间一排从左到右是左、前、右、后，上下各接一格。每一格都等于右边三幅同一格的数相加。求一次平均，三幅各自乘一个数，互不掺和。

![三个小球排成正三角形的三种振动，每个球上画一支箭头，表示同一时刻的位移，九支箭头一样长。左图标着呼吸，三支箭头都从中心指向外，角频率平方等于 3k 除以 m。中图标着二重的一种，上面的球朝正上，左下的球朝右下，右下的球朝左下。右图标着二重的另一种，上面的球朝正右，左下的球朝左下，右下的球朝左上。后两幅的角频率平方都等于 3k 除以 2m](triangle-modes.svg)

例 2 要求的三种花样。中图对着竖直的对称轴照镜子，不变。右图照了，就整个反号。后两幅的三支箭头加起来是 0，没有夹带整体平移。

## 例题

### 例 1　沃尔夫的骰子坏在哪里

十九世纪中叶，瑞士天文学家沃尔夫（Rudolf Wolf）把一颗白骰子掷了两万次。1 到 6 点依次出现

$$
3246,\ 3449,\ 2897,\ 2841,\ 3635,\ 3932
$$

次，这是真实的记录。6 点比 4 点多出一千多次，骰子显然不匀。1 对 6，2 对 5，3 对 4。只看这六个数，说得出毛病出在哪里、有几处吗？

**为什么想到这么做**：毛病也分种类。重心偏了，偏向哪里是空间里的一个箭头，照三维空间那个:term[表示]{id="math.representation-theory.representation"}（representation）转。另一种毛病是没有切成正方体，有一对面离得远些。它不分正反，只在三对面之间有高低，属于 2 维的那一种。

毛病很小时，次数的偏差随它线性地变。骰子的毛病跟着骰子一起转，次数就跟着换位子，所以这是:term[交缠算子]{id="math.representation-theory.intertwiner"}（intertwining operator）。由[舒尔引理](lesson:math.representation-theory.schur-lemma#thm-schur)，箭头型的毛病只能进「对面之差」，长短型的只能进「三对的高低」。把六个数拆开，两种毛病就分开了。

**推导**：六个数的平均是 3333.3。对面之差那一份，每一面是一对之差的一半：

$$
\begin{aligned}
\tfrac12(3932-3246)&=343,\\
\tfrac12(3635-3449)&=93,\\
\tfrac12(2841-2897)&=-28 .
\end{aligned}
$$

依次是 6 点面、5 点面、4 点面上的数，对面反号。

三对的高低那一份，是一对的平均减去总平均。1 和 6 这一对是${3589-3333.3=255.7}$。2 和 5 是$208.7$，3 和 4 是$-464.3$，三个加起来是 0。

再比两份的大小。它们互相垂直，所以平方和加得起来：

$$
\begin{aligned}
\text{差：}&2(343^2+93^2+28^2)\approx2.54\times10^5,\\
\text{高低：}&2(255.7^2+208.7^2+464.3^2)\approx6.49\times10^5 .
\end{aligned}
$$

合起来是$9.03\times10^5$，后一份占七成多。

后一份里最扎眼的是 3 和 4，这一对都少。沿 3、4 方向长出一点的骰子，正是这样：这两面离中心远，立不稳，难得朝上。前一份里最大的是 6 比 1 多。6 点的面挖掉六个坑，1 点的面只挖一个，重心就偏向 1，1 容易朝下，6 容易朝上。

掷两万次，匀称的骰子也会有偶然的起伏。差的一半，大小常有四十上下，所以$-28$说明不了什么。

**白话**：两处毛病，一处是有一个方向切长了，一处是坑挖得一边多一边少，前一处更要紧。物理学家杰恩斯（E. T. Jaynes）后来分析这组数，指出的也正是这两处。他用的不是这里的办法，可是对称保证了这两种毛病混不到一起。

### 例 2　三个小球的六次方程

三个小球质量都是$m$，用三根一样的弹簧连成正三角形，劲度系数是$k$，放在光滑的桌面上。它们有哪几种简正模，各振多快？

**为什么想到这么做**：每个球有两个坐标，$K$是六阶的，直接求要解六次方程。可是三角形有$S_3$的对称。里面还藏着整体平移、整体转动，它们的特征值已经知道是 0。照四步走，也许不用解方程。

**推导**：三个球逆时针编 1、2、3，1 号在上，2 号在左下，3 号在右下。每个球的位移分成两部分：背着中心向外的$r_j$，沿圆周逆时针的$t_j$。转动只把号码轮换。过 1 号的翻折对调 2、3 号，$t_j$还要变号，因为逆时针翻成了顺时针。

第二步，数份数。不动的迹是 6。翻折只留住 1 号球，$r_1$贡献 1，$t_1$贡献$-1$，迹是 0。转$120^\circ$谁也没留住，迹也是 0。

所以是$6,0,0$，和:term[正则表示]{id="math.representation-theory.regular-representation"}（regular representation）的:term[特征标]{id="math.representation-theory.character"}（character）相同，于是

$$
6=\mathbf1+\sgn+2V_{\mathrm{std}} .
$$

第三步，挑向量。$\mathbf1$的那一份谁都不动：三个$r_j$相等，$t_j$都是 0，这是呼吸。$\sgn$的那一份，转动不变、翻折变号：三个$t_j$相等，这是整体转动。

$V_{\mathrm{std}}$有两份，用转移算符挑 1 号位。取一本册子，过 1 号的翻折$s$是$\begin{pmatrix}1&0\\0&-1\end{pmatrix}$，留住 1 号位，把 2 号位变号。转$120^\circ$就用平面上转这么多的矩阵。

左上角那一格，在$e$、$s$上是 1，在另外两个转动、两个翻折上都是$-\frac12$。所以

$$
P_{11}=\tfrac26\Bigl(e+s-\tfrac12(\text{另外四个相加})\Bigr).
$$

先只让 1 号球向外动 1。$e$、$s$把它留在 1 号，另外四个把它送到 2 号两次、3 号两次。加权以后，三个$r_j$是$\frac23,-\frac13,-\frac13$。

再只让 2 号球沿圆周动 1。$e$把它留在 2 号，$s$把它送到 3 号还变号。两个转动把它送到 1、3 号，两个翻折把它变号，送到 1、2 号。加权以后，三个$t_j$是$0,\frac12,-\frac12$。

$V_{\mathrm{std}}$只有两份，1 号位也就两个方向，已经齐了。去掉倍数：

$$
\begin{aligned}
\vb a:&\quad (r_1,r_2,r_3)=(2,-1,-1),\quad t\text{ 全是 }0,\\
\vb b:&\quad r\text{ 全是 }0,\quad (t_1,t_2,t_3)=(0,1,-1).
\end{aligned}
$$

第四步，在这两个向量上算$K$，本该是二阶的小矩阵。可是整体平移也是一份$V_{\mathrm{std}}$，向上的那个被$s$留住，正在 1 号位上，也是这两个的组合。

三个球都向上 1，写成$r_j$、$t_j$，正是$\frac12\vb a-\frac{\sqrt3}2\vb b$。它的特征值是 0。

$K$是对称矩阵，另一个特征向量和它垂直。$\vb a$、$\vb b$长度的平方是 6 和 2，互相垂直。${\vb a+c\,\vb b}$和平移垂直，要${3-\sqrt3c=0}$，所以${c=\sqrt3}$。

把${\vb a+\sqrt3\vb b}$写成横竖坐标。1 号到 3 号球依次移动$(0,2)$、$(\sqrt3,-1)$、$(-\sqrt3,-1)$。看连着 1 号的弹簧，从 2 号指向 1 号的单位向量是$(\frac12,\frac{\sqrt3}2)$，伸长是

$$
(0-\sqrt3)\cdot\tfrac12+(2+1)\cdot\tfrac{\sqrt3}2=\sqrt3 .
$$

另一根也伸长$\sqrt3$。两根合起来把 1 号球往下拉，力是${2\cdot\sqrt3k\cdot\frac{\sqrt3}2=3k}$。位移是向上 2，所以${3k=m\omega^2\cdot2}$，

$$
\omega^2=\frac{3k}{2m}.
$$

它是 2 维的那一种，所以有两个这样的简正模，图上画了配好对的一双。

呼吸也照样看 1 号球。三个球都向外 1，每根弹簧伸长$\sqrt3$，1 号受的力还是$3k$，位移是 1，所以${\omega^2=\frac{3k}m}$。

六个特征值齐了：平移两个 0，转动一个 0，呼吸一个，二重的一对。

**白话**：六次方程没有解，只看了一个球两回。三角形的三种振动，其实只有两个快慢，呼吸的频率是另一对的$\sqrt2$倍。两个频率一样，是三角形的对称逼出来的。$\sqrt2$却不是，它由「每根弹簧只在自己的方向上使劲、三根一样硬」算出来。

## 常见误区

- 「:term[投影算符]{id="math.representation-theory.projection-operator"}（projection operator）一用，得到的就是一份:term[不可约表示]{id="math.representation-theory.irreducible-representation"}（irreducible representation）。」它只给出:term[同型分量]{id="math.representation-theory.isotypic-component"}（isotypic component）。例 2 里，$V_{\mathrm{std}}$的投影把 4 维一起端出来，平移和振动还混在里面。要再分开，靠的是$K$。
- 「知道了对称，就知道了频率。」对称说得出花样分几种、每种至少几重。把例 2 的弹簧换硬一倍，对称没有变，三种振动的频率全变了。
