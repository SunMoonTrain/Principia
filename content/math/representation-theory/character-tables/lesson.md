---
id: math.representation-theory.character-tables
title: |
  特征标表
goal: |
  会构造$S_3$、$D_4$、$Q_8$、$A_4$、$S_4$的特征标表，并从表里读出群的中心、正规子群等信息。
prerequisites: [math.representation-theory.regular-representation, math.abstract-algebra.permutation-parity]
minutes: 92
summary: |
  有限群的特征标表读得出正规子群和中心，却未必认得出是哪个群。
status: reviewed
---

## 这一节要回答的问题

[正则表示](lesson:math.representation-theory.regular-representation)第 8 题留下一句话：$D_4$和$Q_8$的不可约:term[特征标]{id="math.representation-theory.character"}（character）抄成表，连每一格都相同。

可是正方形的对称里，除了不动，有五个做两次就复原。:term[四元数群]{id="math.representation-theory.quaternion-group"}（quaternion group）里只有$-1$一个。这么显眼的差别，表竟然没有记住。

那么，只拿着这张表，不许看乘法，能说出群的哪些事？又有哪些事，再聪明也说不出？

## 讲解

### 差一行的表

拿骰子来说，不看点数。立方体有 24 个旋转，分成五类。不可约:term[特征标]{id="math.representation-theory.character"}（character）该有五行，[正交关系](lesson:math.representation-theory.orthogonality-relations)的两道例题求出了四行。第五行只知道是 1 维的，那是[平方和](lesson:math.representation-theory.regular-representation#thm-sum-of-squares)算出来的。

先抄成一张表，缺的填未知数：

$$
\begin{array}{lrrrrr}
&\text{不转}&\text{面心轴}90^\circ&\text{面心轴}180^\circ&\text{体对角线}120^\circ&\text{棱中点轴}180^\circ\\
\text{这一类有几个}&1&6&3&8&6\\
\text{平凡}&1&1&1&1&1\\
\text{缺的一行}&1&x&y&z&w\\
\text{2 维的}&2&0&2&-1&0\\
\text{三维空间}&3&1&-1&0&-1\\
\text{另一种 3 维的}&3&-1&-1&0&1
\end{array}
$$

[不同的两列互相垂直](lesson:math.representation-theory.regular-representation#thm-column-orthogonality)。拿第一列去乘第二列，得${1+x+0+3-3=0}$，所以${x=-1}$。

另外三列照做，得${y=1}$，${z=1}$，${w=-1}$。缺的一行是

$$
1,\ -1,\ 1,\ 1,\ -1 .
$$

一个矩阵也没有写，就把它补上了。这样的表太好用，值得起个名字。

::anchor{id="def-character-table"}
设$G$是有限群（finite group）。把它的不可约特征标一个写一行，共轭类（conjugacy class）一个写一列，格子里填这个特征标在这一类上的值，得到的表叫作$G$的:term[特征标表]{id="math.representation-theory.character-table"}（character table）。

读法：两两不:term[等价]{id="math.representation-theory.equivalent-representations"}（equivalent）的不可约册子，每种抄一行。同一类的元素，合用一列。

习惯上，平凡的那一行写在最上面，单位元（identity element）那一列写在最左边。列头写一个代表元，下面写这一类有几个元素。

为什么每类只写一列：特征标在一类上只取一个值，多抄也是重复。

边界情况：

- 行、列的次序是人排的。换一换次序，算同一张表。
- 群能交换时，每个元素自成一类。$\Z_3$的表里有${\omega=e^{2\pi i/3}}$，可见格子里不一定是实数。

::anchor{id="thm-table-checks"}
**定理**　设有限群$G$的共轭类是$C_1,\dots,C_r$，两两不等价的:term[不可约表示]{id="math.representation-theory.irreducible-representation"}（irreducible representation）全部列出，特征标是$\chi_1,\dots,\chi_s$，维数是$d_1,\dots,d_s$。则 (1) ${s=r}$，并且${d_1^2+\dots+d_r^2=\lvert G\rvert}$；(2) ${\sum_{j=1}^r\lvert C_j\rvert\,\overline{\chi_i(C_j)}\,\chi_k(C_j)}$在${i=k}$时是$\lvert G\rvert$，在${i\ne k}$时是 0；(3) ${\sum_{i=1}^r\overline{\chi_i(C_j)}\,\chi_i(C_k)}$在${j=k}$时是$\frac{\lvert G\rvert}{\lvert C_j\rvert}$，在${j\ne k}$时是 0；(4) $\chi_i(C_j)$是$d_i$个单位根（root of unity）之和，所以模不超过$d_i$。

读法：表是方的，第一列的平方加起来是群的大小。横着乘要带上每类的个数，竖着乘不用带。

:::proof
**证明**：(1) 是[种数等于类数](lesson:math.representation-theory.regular-representation#thm-number-of-irreducibles)和[平方和](lesson:math.representation-theory.regular-representation#thm-sum-of-squares)。(2) 是[正交关系](lesson:math.representation-theory.orthogonality-relations#thm-first-orthogonality)，两边乘上了$\lvert G\rvert$。(3) 是[列的正交](lesson:math.representation-theory.regular-representation#thm-column-orthogonality)。

(4) [有限群里每个矩阵都能对角化](lesson:math.representation-theory.maschke-theorem#thm-finite-order-diagonalizable)，对角元是$d_i$个单位根。模都是 1，加起来不超过$d_i$。
:::

四条既能用来补，也能用来查。最省事的是拿第一行、第一列去乘。第一列都是正整数，心算就行。

每一类有几个元素，其实也不必印。由 (3)，一列各格的模平方加起来，去除$\lvert G\rvert$，就得到这一类的大小。

边界情况：四条都合，只说明没有查出毛病，不等于证明了它是某个群的表。它们排得掉错的，证不了对的。

### 从小群借来的行

刚补出来的一行，拿它和 2 维那一行对着看。面心轴$180^\circ$这一列，两行印的都和第一列相同，是 1 和 2。

迹等于维数，矩阵就是$I$。所以在这两种:term[表示]{id="math.representation-theory.representation"}（representation）眼里，绕面心轴翻半圈等于没动。它们在看什么？

看三根面心轴。24 个旋转把三根轴换来换去，掉个头不算。绕面心轴翻半圈，三根都留在原处，正好看不出。

转$90^\circ$，对调了两根。绕棱中点轴翻半圈，也对调两根。绕体对角线转$120^\circ$，三根轮换一圈。所以每个旋转都给出三根轴的一种重排，也就是$S_3$的一个元素。

接连转两次，重排也接连做两次，所以这是同态。六种重排都转得出来：三种对调，两种轮换，再加不动。

再翻出[$S_3$的表](lesson:math.representation-theory.regular-representation)，三列依次是不动、对调、轮换：

$$
\begin{array}{lrrr}
&e&\text{对调}&\text{轮换}\\
\text{平凡}&1&1&1\\
\text{符号}&1&-1&1\\
V_{\mathrm{std}}&2&0&-1
\end{array}
$$

把立方体的五类各换成它在$S_3$里的样子，三行就拉长成

$$
\begin{array}{rrrrr}
1&1&1&1&1\\
1&-1&1&1&-1\\
2&0&2&-1&0
\end{array}
$$

大表的前三行，是小表借给它的。换一个群，要有什么才借得成？

::anchor{id="def-lift"}
设${q:G\to H}$是群同态（group homomorphism），而且是满射（surjective）。$\rho$是$H$的表示。给$G$的每个元素$g$配上矩阵$\rho(q(g))$，得到$G$的一个表示，叫作$\rho$沿$q$的:term[提升]{id="math.representation-theory.lift"}（lift）。最常用的是$N$为$G$的正规子群（normal subgroup），$H$取商群（quotient group）$G/N$，$q$取[自然同态](lesson:math.abstract-algebra.normal-subgroups#def-natural-homomorphism)。

读法：先把$g$翻译成小群的元素，再去翻小群的册子。

为什么这样做：小群的表好造。大群只要映得到小群上，就白得几行。

边界情况：${N=G}$时，商群只有一个元素，白得的只有平凡那一行。${N=\{e\}}$时，小群就是大群，什么也没有省下。

小群里拆不开的，借过来以后会不会就拆得开了？大群的哪些行是借来的，凭什么认？

::anchor{id="thm-lift"}
**定理**　设$N$是群$G$的正规子群。(1) $G/N$的表示不可约，当且仅当它沿自然同态的提升不可约。两个表示:term[等价]{id="math.representation-theory.equivalent-representations"}（equivalent），当且仅当提升等价。(2) $G$的表示$\sigma$是$G/N$的某个表示的提升，当且仅当$N$的每个元素都配$I$。

读法：商群的册子抄过来，一张新矩阵也没有添。反过来，凡是看不见$N$的册子，都是从商群抄来的。

:::proof
**证明**：(1) 自然同态是满射，提升用到的矩阵和原来用到的正好是同一批。哪些子空间留得住，哪个换基对每一页都行，两边的要求一样。

(2) 提升把${n\in N}$配上$N$这个陪集的矩阵，它是商群的单位元，所以是$I$。

反过来，设$N$的元素都配$I$。规定${\rho(aN)=\sigma(a)}$。同一个陪集里换一个代表元$an$，${\sigma(an)=\sigma(a)\sigma(n)=\sigma(a)}$，结果不变。乘法也配得上：

$$
\rho(aN)\rho(bN)=\sigma(a)\sigma(b)=\sigma(ab)=\rho(abN).
$$

所以$\rho$是$G/N$的表示，$\sigma$是它的提升。
:::

(1) 的道理只用到自然同态是满射。立方体的旋转映到$S_3$，也是满射的同态，所以提升来的三行也都不可约，两两不等价。

### 1 维的有几行

有人说，有个 12 个元素的群，1 维的有八行，2 维的有一行。平方和是${8+4=12}$，正好。真有这样的群吗？

1 维:term[表示]{id="math.representation-theory.representation"}（representation）给元素配数，数相乘可以换次序。所以$aba^{-1}b^{-1}$配的数，总是一正一反全消掉，等于 1。[正则表示](lesson:math.representation-theory.regular-representation)第 5 题碰到过这种元素，叫换位子（commutator）。

比如$D_4$里，${sr^{-1}s=r}$，所以${rsr^{-1}s^{-1}=r^2}$。转和翻换个次序，差出半圈。这半圈，1 维的行一概看不见。

::anchor{id="def-commutator-subgroup"}
设$G$是群。有限个形如$aba^{-1}b^{-1}$的元素相乘，${a,b\in G}$，得到的全部元素，连同单位元，组成$G$的子群，叫作$G$的:term[换位子群]{id="math.representation-theory.commutator-subgroup"}（commutator subgroup），记作$G'$。

读法：换个次序做，会差出来的那些动作，加上它们凑得出的一切。

它确实是子群：$aba^{-1}b^{-1}$的逆是$bab^{-1}a^{-1}$，还是这个样子。为什么要连乘：有的群里，两个这样的元素相乘，就不再是这个样子，不连乘便不封闭。

边界情况：群能交换，当且仅当${G'=\{e\}}$。

1 维的行，都看不见$G'$。要是$G'$正规，它们就全是从$G/G'$借来的。能借几行？

::anchor{id="thm-one-dimensional"}
**定理**　设$G$是有限群。则$G'$是正规子群，$G/G'$是交换群。$G$的 1 维表示正好是$G/G'$的 1 维表示的:term[提升]{id="math.representation-theory.lift"}（lift），一共有$\frac{\lvert G\rvert}{\lvert G'\rvert}$种。

读法：把次序造成的差别全抹掉，剩下的交换群有几个元素，1 维的就有几行。所以 1 维的行数整除群的元素个数。

:::proof
**证明**：用$g$去共轭$aba^{-1}b^{-1}$，等于先把两个元素各共轭一次，再照样乘出来。所以$G'$里的元素共轭以后还在$G'$里，$G'$正规。

${(ba)^{-1}ab=a^{-1}b^{-1}ab}$，在$G'$里。所以${abG'=baG'}$，$G/G'$是交换群。

1 维表示给每个$aba^{-1}b^{-1}$配 1，也就给$G'$的每个元素配 1。由[提升的定理](lesson:math.representation-theory.character-tables#thm-lift)，它是$G/G'$的 1 维表示的提升。不同的提升来自不同的表示。

[有限交换群有几个元素，就有几种 1 维表示](lesson:math.representation-theory.regular-representation#thm-abelian-count)。$G/G'$有$\frac{\lvert G\rvert}{\lvert G'\rvert}$个元素。
:::

开头那一问，答案是没有。1 维的有八行，8 就得整除 12。平方和查不出的毛病，这里查出来了。

要用它，先得找出$G'$。有个省力的办法：设$N$正规，$G/N$交换。每个换位子在商群里成了单位元，也就是落进了$N$，所以${G'\subseteq N}$。

拿$D_4$来试。$G'$里有$r^2$。商群$D_4/\{e,r^2\}$只有 4 个元素，一定交换，所以$G'$落在$\{e,r^2\}$里。两头一夹，${G'=\{e,r^2\}}$。

所以 1 维的有${8\div2=4}$行。[群表示](lesson:math.representation-theory.representations)第 2 题一个一个试出来的，也是 4 种。

### 整行乘上几个负号

立方体的表里，两行 3 维的是

$$
\begin{array}{lrrrrr}
\text{三维空间}&3&1&-1&0&-1\\
\text{另一种}&3&-1&-1&0&1
\end{array}
$$

把上一行逐格乘以${1,-1,1,1,-1}$，就成了下一行。拿 1 维的行去乘，乘出来的又是一行，总是这样吗？

::anchor{id="thm-twist"}
**定理**　设$V$是群$G$的:term[表示]{id="math.representation-theory.representation"}（representation），同态是$\rho$。$\lambda$是$G$的一个 1 维表示，给$g$配数$\lambda(g)$。则给$g$配$\lambda(g)\rho(g)$，还是$G$的表示，:term[特征标]{id="math.representation-theory.character"}（character）是$\lambda(g)\chi_V(g)$。它不可约，当且仅当$V$不可约。

读法：整本册子，每一页各乘一个数。只要这些数自己守乘法，册子还是册子，能不能拆也不变。

:::proof
**证明**：数和矩阵相乘可以换次序，所以${\lambda(g)\rho(g)\,\lambda(h)\rho(h)=\lambda(gh)\rho(gh)}$。迹跟着乘上$\lambda(g)$。

$\lambda(g)$不是 0。一个子空间被$\lambda(g)\rho(g)$留住，当且仅当被$\rho(g)$留住。所以两本册子的:term[不变子空间]{id="math.representation-theory.invariant-subspace"}（invariant subspace）完全一样。
:::

边界情况：乘出来的可能还是自己。2 维那一行乘上去，没有变。所以在配$-1$的两列上，它非是 0 不可。

那串正负号，有个更好认的来历。[特征标](lesson:math.representation-theory.characters)例 1 看过四条体对角线怎样换位。四条线的重排有 24 种，旋转也有 24 个。是不是正好一个对一个？

::anchor{id="thm-cube-group"}
**定理**　立方体的 24 个旋转组成的群，和$S_4$同构（isomorphic）。每个旋转对应它对四条体对角线的重排。

读法：转骰子，就是洗四条对角线的牌。每种洗法都转得出来，而且只有一种转法。

:::proof
**证明**：那道例题算出，四条体对角线上的:term[置换表示]{id="math.representation-theory.permutation-representation"}（permutation representation）是忠实的，四条都不动的只有不转。所以旋转到重排是单射的同态。两边都是 24 个元素，单射就是双射。
:::

那里还看了各类怎样换位。不转的，四条都不动。绕面心轴转$90^\circ$，四条轮换一圈。转$180^\circ$，四条两两对调。

绕体对角线转$120^\circ$，自己那条不动，另外三条轮换。绕棱中点轴转$180^\circ$，只对调两条。没有动的依次有 4、0、0、1、2 条，这就是置换表示的迹。

缺的那一行，在四个轮换和只对调两个这两类上是$-1$，别处是 1。这两类重排，有什么是别的三类没有的？

::anchor{id="def-sign-representation"}
设${n\ge2}$。给$S_n$的每个置换（permutation）$\sigma$配上它的[符号](lesson:math.abstract-algebra.permutation-parity#def-sign)$\sgn\sigma$，偶置换（even permutation）配 1，奇置换（odd permutation）配$-1$，得到的 1 维表示叫作$S_n$的:term[符号表示]{id="math.representation-theory.sign-representation"}（sign representation），也记作$\sgn$。

读法：只记做了奇数次对调，还是偶数次。[符号保持乘法](lesson:math.abstract-algebra.permutation-parity#thm-sign-hom)，所以它是表示。

边界情况：${n=1}$时没有对调可做，配出来的就是:term[平凡表示]{id="math.representation-theory.trivial-representation"}（trivial representation），所以不谈。

四个轮换、只对调两个，都是奇置换，另外三类都是偶置换。所以缺的那一行，正是符号表示。四条对角线的迹减去 1，得${3,-1,-1,0,1}$，这是$S_4$的:term[标准表示]{id="math.representation-theory.standard-representation"}（standard representation）。三维空间那一行，是它乘上符号。

五行于是都有了来历，:term[特征标表]{id="math.representation-theory.character-table"}（character table）写成

$$
\begin{array}{lrrrrr}
S_4&e&(1\ 2\ 3\ 4)&(1\ 2)(3\ 4)&(1\ 2\ 3)&(1\ 2)\\
\text{这一类有几个}&1&6&3&8&6\\
\mathbf1&1&1&1&1&1\\
\sgn&1&-1&1&1&-1\\
W&2&0&2&-1&0\\
V_{\mathrm{std}}&3&-1&-1&0&1\\
V_{\mathrm{std}}\text{ 乘符号}&3&1&-1&0&-1
\end{array}
$$

$W$是$S_3$的标准表示:term[提升]{id="math.representation-theory.lift"}（lift）来的。

回头看，造一张表有个省力的次序：

- 数共轭类，知道有几行。
- 找正规子群，从商群借行。1 维的，都由$G/G'$借来。
- 让群去挪动几样东西，数不动的，减去已经有的行。
- 拿 1 维的行去乘。
- 最后一行不用找，由列的正交补。

### 不看乘法，读出正规子群

现在反过来，只拿着$S_4$的:term[特征标表]{id="math.representation-theory.character-table"}（character table）。$W$那一行有两个 2。[和单位元印着同一个数的](lesson:math.representation-theory.characters#def-character-kernel)，配的都是$I$，它们合起来是正规子群。这里有${1+3=4}$个元素。

符号那一行有三个 1，占${1+3+8=12}$个元素，是交错群（alternating group）$A_4$。最后两行，只有单位元印着 3。平凡那一行全是 1，得到整个群。

所以读到了 1、4、12、24 个元素的四个。还有没有漏掉的？

::anchor{id="thm-read-normal"}
**定理**　设$G$是有限群。对特征标表的每一行$\chi_i$，记${K_i=\{g\in G:\chi_i(g)=\chi_i(e)\}}$。则每个$K_i$是正规子群，$G$的每个正规子群都是若干个$K_i$的交。所以$G$除了$\{e\}$和$G$没有别的正规子群，当且仅当除平凡那一行以外，每个$K_i$都是$\{e\}$。

读法：一行看不见哪些元素，那些元素就合成一个正规子群。几行都看不见的，取公共部分。这样就一个也不漏。

:::proof
**证明**：$K_i$是第$i$个:term[不可约表示]{id="math.representation-theory.irreducible-representation"}（irreducible representation）的核，所以正规。

设$N$是正规子群。取$G/N$的:term[正则表示]{id="math.representation-theory.regular-representation"}（regular representation），:term[提升]{id="math.representation-theory.lift"}（lift）到$G$。商群的元素里，只有单位元在正则表示里配$I$。所以提升以后，配$I$的恰好是$N$的元素。

由[马施克定理](lesson:math.representation-theory.maschke-theorem#thm-maschke)，把这个提升拆成不可约的几份。$g$配$I$，当且仅当它在每一份上都配$I$。所以$N$是这几份的$K_i$的交。

再看最后一句。每页都是$I$，又不可约，就只能是:term[平凡表示]{id="math.representation-theory.trivial-representation"}（trivial representation）。所以不平凡的一行，$K_i$不会是$G$。它不是$\{e\}$时，就是一个别的正规子群。

反过来，不平凡的行都读出$\{e\}$时，取交也只得到$\{e\}$和$G$。
:::

$S_4$的四个，任取几个来交，还是这四个。所以它恰好有四个正规子群。[共轭类与类方程](lesson:math.abstract-algebra.class-equation)第 6 题靠凑各类的个数，说过至多是这几种大小，这里直接读出来了。

不止一个元素、又没有别的正规子群的群，叫作:term[单群]{id="math.abstract-algebra.simple-group"}（simple group）。是不是单群，看表就知道：除了平凡那一行，第一格的数不许在后面再出现。

取交这一步省不得，见「常见误区」。

### 中心和虚数

再读两样。一样看模有没有到头，一样看有没有虚数。

::anchor{id="thm-read-center"}
**定理**　设$G$是有限群，${z\in G}$。$z$在$G$的中心（center）里，当且仅当对:term[特征标表]{id="math.representation-theory.character-table"}（character table）的每一行$\chi_i$，都有${\lvert\chi_i(z)\rvert=\chi_i(e)}$。

读法：和谁都能换先后的元素，每一行的模都到头。

:::proof
**证明**：设$z$在中心里。由[舒尔引理的推论](lesson:math.representation-theory.schur-lemma#thm-center-scalar)，它在每个:term[不可约表示]{id="math.representation-theory.irreducible-representation"}（irreducible representation）里都是${uI}$的样子。$u$是单位根，所以迹的模是维数。

反过来，设每一行都到头。由[迹到头的那条定理](lesson:math.representation-theory.characters#thm-character-bound)，$z$在每个不可约表示里都是一个数乘$I$，和每一页都能换先后。:term[正则表示]{id="math.representation-theory.regular-representation"}（regular representation）是它们的直和，所以在那里，$gz$和$zg$的矩阵相同。正则表示忠实，于是${gz=zg}$。
:::

只看一行不够。$S_4$的符号那一行，处处到头。五行一起看，只有单位元一列行行到头，所以$S_4$的中心只有单位元。

::anchor{id="thm-real-table"}
**定理**　设$G$是有限群，${g\in G}$。$g$和$g^{-1}$共轭，当且仅当特征标表里$g$这一列全是实数。

读法：一列里出现了虚数，就说明顺着做和倒着做不是同一类动作。

:::proof
**证明**：[$g^{-1}$处的值是$g$处的共轭](lesson:math.representation-theory.characters#thm-character-basic)。所以$g$这一列全是实数，当且仅当$g$和$g^{-1}$的两列相同。

共轭的元素在同一列。不共轭的，两列互相垂直，又都不是零，不会相同。
:::

$S_n$里，一个置换和它的逆，轮换的长短一样，[所以共轭](lesson:math.abstract-algebra.class-equation#thm-sn-conjugacy)。因此$S_n$的表全是实数。

边界情况：表全是实数，不等于册子写得成实矩阵。$Q_8$的表全是实数，它的 2 维:term[表示]{id="math.representation-theory.representation"}（representation）却写不成实矩阵，这里不证。

## 几何图像

![一张五行五列的表。列头依次是 e、四个轮换、两两对调、三个轮换、对调两个，下面写着这一类有 1、6、3、8、6 个。第一行 1、1、1、1、1，第二行 1、负 1、1、1、负 1，第三行 2、0、2、负 1、0，这三行涂同一种颜色，右边标着从 S3 提升来的。第四行 3、负 1、负 1、0、1，涂第二种颜色，标着标准表示。第五行 3、1、负 1、0、负 1，涂第三种颜色，标着第四行乘上第二行。第一列和第三列的前三格加了粗框，粗框里的数两列相同](s4-table.svg)

$S_4$的:term[特征标表]{id="math.representation-theory.character-table"}（character table），颜色标的是来历。五行里有三行借自$S_3$，一行数不动的号码，最后一行是乘出来的。

粗框圈出第一列和第三列的前三格。这三行在两列上印着同样的数，因为$S_3$看不见「两两对调」。后两行看得见，3 变成了$-1$。

## 例题

### 例 1　四个面的骰子

桌上游戏有一种正四面体的骰子，四个面。它有 12 个旋转能转回原来的样子（不看点数）。

（1）造出这个群的:term[特征标表]{id="math.representation-theory.character-table"}（character table）。（2）12 能被 6 整除。[陪集与拉格朗日定理](lesson:math.abstract-algebra.cosets-lagrange)说过，它却没有 6 个元素的子群，证明留给了别的一节。看着表，把它说明白。

**为什么想到这么做**：先认出是哪个群，再分类，就知道有几行。1 维的行从商群借，剩下的用平方和、列的正交补。至于子群，占一半的子群都正规，而正规子群是表里读得出的。

**推导**：（1）旋转把四个面换来换去。绕过一个顶点的轴转$120^\circ$，三个面轮换，有${4\times2=8}$个。绕对棱中点的轴转$180^\circ$，四个面两两对调，有 3 个。加上不转，一共 12 个。

三个轮换、两两对调，都是偶置换。四个面都不动的只有不转。$A_4$也恰有 12 个元素，所以这个群就是$A_4$。

再分类。和$(1\ 2\ 3)$能换先后的，一定不动 4 号，在 1、2、3 上只能是它自己的幂，共 3 个。所以它的共轭类有${12\div3=4}$个元素，8 个轮换要分成两类。

$(1\ 3\ 2)$是它倒着转。要把$(1\ 2\ 3)$共轭成$(1\ 3\ 2)$，得不动 4 号，再对调 1、2、3 里的两个，那是奇置换，$A_4$里没有。所以两者不同类，各有 4 个。

三个两两对调的，被$(1\ 2\ 3)$共轭，轮换了一圈，所以同类。一共四类，表有四行。

记${N=\{e,(1\ 2)(3\ 4),(1\ 3)(2\ 4),(1\ 4)(2\ 3)\}}$。它是两类合起来的，又对乘法封闭，是正规子群。$A_4/N$有 3 个元素，就是$\Z_3$，借来三行：1 和$\omega$的三种配法。

平方和还剩${12-3=9}$，所以第四行是 3 维的。拿第一列去乘，两两对调那一列得${1+1+1+3x=0}$，${x=-1}$。三个轮换那一列得${1+\omega+\omega^2+3x=0}$，${x=0}$。

$$
\begin{array}{lrrrr}
A_4&e&(1\ 2)(3\ 4)&(1\ 2\ 3)&(1\ 3\ 2)\\
\text{这一类有几个}&1&3&4&4\\
\chi_1&1&1&1&1\\
\chi_2&1&1&\omega&\omega^2\\
\chi_3&1&1&\omega^2&\omega\\
\chi_4&3&-1&0&0
\end{array}
$$

最后一行就是骰子在空间里转。照${1+2\cos\theta}$去算，转半圈得$-1$，转三分之一圈得 0，对上了。

（2）逐行看哪些列和第一列相同。四行依次读出 12、4、4、1 个元素。中间两行读出的是同一个$N$，取交也没有新的。所以正规子群只有$\{e\}$、$N$和$A_4$。

假如有 6 个元素的子群，它占一半，[占一半的子群一定正规](lesson:math.abstract-algebra.normal-subgroups)，那里第 5 题证过。可是名单里没有 6 个元素的，矛盾。

**白话**：顺转$120^\circ$和倒转$120^\circ$，在空间里的迹都是 0，看不出差别。$\omega$的那两行却分得开。商群只问三对棱轮换了几步，一步还是两步，正好是顺和倒。

### 例 2　两个群，一张表

造出$D_4$和:term[四元数群]{id="math.representation-theory.quaternion-group"}（quaternion group）$Q_8$的:term[特征标表]{id="math.representation-theory.character-table"}（character table）。再说清楚：只拿着表，哪些事说得出，哪些事说不出？

**为什么想到这么做**：两个群都有五类，维数都是 1、1、1、1、2。1 维的从商群借，2 维的那一行用列的正交补。补的时候只用到表里的数，群的别的性质插不上手。

**推导**：两个群的五类依次是

$$
\begin{array}{lccccc}
D_4&e&r^2&r,\ r^3&s,\ r^2s&rs,\ r^3s\\
Q_8&1&-1&\pm\mathbf i&\pm\mathbf j&\pm\mathbf k
\end{array}
$$

:term[换位子群]{id="math.representation-theory.commutator-subgroup"}（commutator subgroup）都是前两列。$D_4$的，讲解里算过。$Q_8$里，${\mathbf i\,\mathbf j\,\mathbf i^{-1}\mathbf j^{-1}=\mathbf k\,\mathbf k=-1}$，商群$Q_8/\{1,-1\}$也只有 4 个元素，一样夹得出来。

两个商群里，每个元素做两次都回到单位元。所以 1 维的行里，格子都是 1 或$-1$。

后三列里，第三个代表是前两个的积，在$Q_8$里就是${\mathbf k=\mathbf i\,\mathbf j}$。所以前两个任配正负号，第三个就定了，正好四行。

2 维的那一行，拿第一列去乘。第二列得${4+2x=0}$，${x=-2}$。后三列里，四个 1 维的加起来是 0，所以都是${x=0}$。两个群得到

$$
\begin{array}{lrrrrr}
D_4&e&r^2&r&s&rs\\
Q_8&1&-1&\mathbf i&\mathbf j&\mathbf k\\
\text{这一类有几个}&1&1&2&2&2\\
\chi_1&1&1&1&1&1\\
\chi_2&1&1&1&-1&-1\\
\chi_3&1&1&-1&1&-1\\
\chi_4&1&1&-1&-1&1\\
\chi_5&2&-2&0&0&0
\end{array}
$$

说得出的，两边自然相同。它们都有 8 个元素，中心都是前两列。中间三行各读出一个 4 个元素的正规子群，三个的交是前两列。再加上只有单位元的和全群，都恰好有六个正规子群。

说不出的，是这两个群里各元素做几次才复原。看$s$和$\mathbf j$，它们在同一列。2 维那一行都印着 0，矩阵却不同。

$s$的特征值是 1 和$-1$，做两次得$I$。$\mathbf j$的是$\pm i$，做两次得$-I$。迹把两种情形印成了同一个 0。

差别藏在平方里。给表底下添一行，写每一类平方以后落到哪一类：

$$
\begin{array}{lccccc}
D_4\text{ 的平方}&e&e&r^2&e&e\\
Q_8\text{ 的平方}&1&1&-1&-1&-1
\end{array}
$$

这一行就把它们分开了。[正则表示](lesson:math.representation-theory.regular-representation)第 8 题只留两个字母，数出两边的对数不同，靠的也是这个差别。

**白话**：这两张表记住了群怎样分类、怎样一层层缩小，却没有记住$s$和$\mathbf j$各要做几次才复原。

把每一类的各次方落在哪里都添上，总该够了吧？1963 年，布劳尔（Richard Brauer）正是这样问的。第二年，戴德（Everett Dade）给出了反例：两个不同构的群，连添上的部分也完全一样。

## 常见误区

- 「行数一样，各行的维数也一样，两张:term[特征标表]{id="math.representation-theory.character-table"}（character table）就一样。」不对。拿$\Z_4$和[两个开关的群](lesson:math.representation-theory.schur-lemma#thm-bit-irreducibles)来看。后者的元素是 00、01、10、11，逐位照模 2 相加。

  两个群都是四行 1 维的。前一张里有$i$，它是[$[1]$配得到的一个数](lesson:math.representation-theory.schur-lemma#thm-cyclic-irreducibles)。后一张只有 1 和$-1$，因为每个状态加两次就回到原处。
- 「每个正规子群，都能从某一行读出来。」要把几行合起来看。两个开关的群里，不平凡的三行各有两个状态配 1，没有一行只剩下 00。可是$\{00\}$当然是正规子群，它是两行的公共部分。
