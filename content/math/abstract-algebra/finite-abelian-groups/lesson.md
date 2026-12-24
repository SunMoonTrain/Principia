---
id: math.abstract-algebra.finite-abelian-groups
title: |
  有限阿贝尔群的结构
goal: |
  会把有限阿贝尔群写成循环群的直积，并列出给定阶的所有阿贝尔群。
prerequisites: [math.abstract-algebra.direct-products]
minutes: 95
summary: |
  有限阿贝尔群是素数幂阶循环群的直积，各个阶不计次序由群定死。
status: reviewed
proofPolicy: sketch
---

## 这一节要回答的问题

有$1\,000\,000$个元素的:term[阿贝尔群]{id="math.abstract-algebra.abelian-group"}（abelian group），互相同构（isomorphic）的算一种，一共只有 121 种。它的运算表有一万亿格，怎么填来填去，只填得出 121 种不同的群？121 又是怎样算出来的？

## 讲解

### 一个元素自己分成两份

讲解里的:term[阿贝尔群]{id="math.abstract-algebra.abelian-group"}都写成加法。:term[单位元]{id="math.abstract-algebra.identity-element"}（identity element）记作$0$。$k$个$x$相加记作$kx$。$x$的全体整数倍记作$\langle x\rangle$。

设想有人给你一个 12 个元素的阿贝尔群，别的什么也不说。还能知道些什么？

任取一个元素$x$。由[元素的阶整除元素个数的推论](lesson:math.abstract-algebra.cosets-lagrange#thm-order-divides)，${12x=0}$。所以给$x$添上或去掉 12 倍，什么也不变，例如${13x=x}$。把 13 写成${4+9}$，得

$$
x=4x+9x.
$$

前一份乘 3 就没了，因为${3\cdot4x=12x=0}$。后一份乘 4 就没了，因为${4\cdot9x=36x=0}$。对这个群一无所知，它的每个元素却自己分成了两份。一份只和 3 有关，另一份只和 4 有关。

4 和 9 是怎样挑的？4 除以 3 余 1，除以 4 余 0，9 正好反过来。它们就是[同余方程组的解法](lesson:math.abstract-algebra.direct-products#thm-crt-solution)里，每个只管一个余数的那种数。所以这个办法对别的元素个数也行。

::anchor{id="def-p-part"}
设$A$是有限阿贝尔群，$p$是素数。$A$里:term[阶]{id="math.abstract-algebra.element-order"}（order of an element）是$p$的幂的元素全体记作$A(p)$，叫作$A$的$p$部分（$p$-primary component）。${p^0=1}$也算$p$的幂，所以$0$总在$A(p)$里。

读法：把元素按阶里有哪个素数来分类，$A(p)$收下只和$p$有关的。

为什么这样定义：上面的$9x$乘 4 得$0$，它的阶只能是 1、2、4，都是 2 的幂。$4x$的阶是 1 或 3，都是 3 的幂。两份正好各归一类。

边界情况：元素的阶整除$|A|$。$p$不整除它时，$A(p)$就只有$0$。也有元素哪一类都不进，例如$\Z_{12}$里的$[1]$，阶是 12。它要先分成两份。

::anchor{id="thm-primary-decomposition"}
**定理**　设$A$是:term[有限群]{id="math.abstract-algebra.finite-group"}（finite group），又是阿贝尔群，${|A|=p_1^{a_1}p_2^{a_2}\cdots p_r^{a_r}}$，${r\ge1}$，$p_1,\dots,p_r$是不同的素数，各个$a_i$是正整数。则每个$A(p_i)$都是$A$的:term[子群]{id="math.abstract-algebra.subgroup"}（subgroup），并且${(x_1,\dots,x_r)\mapsto x_1+\dots+x_r}$是${A(p_1)\times\dots\times A(p_r)\to A}$的:term[同构]{id="math.abstract-algebra.isomorphism"}（isomorphism）。

读法：不同的素数互不相干，群先按素数分家，各家自己过。

:::proof
**证明**：记${N=|A|}$，${n_i=p_i^{a_i}}$。

先说明$A(p_i)$就是满足${n_ix=0}$的全体$x$。$x$的阶整除$N$。它又是$p_i$的幂时，就整除$n_i$，所以${n_ix=0}$。反过来，设${n_ix=0}$，那么$x$的阶整除$p_i^{a_i}$，也就是同一个素数的幂。

${n_ix=n_iy=0}$时，${n_i(x-y)=0}$。$0$也在其中，由[子群判别](lesson:math.abstract-algebra.subgroups#thm-subgroup-test)，$A(p_i)$是子群。

再说明每个$x$都分得开。$n_1,\dots,n_r$两两:term[互素]{id="math.abstract-algebra.coprime"}（coprime）。由[同余方程组的解法](lesson:math.abstract-algebra.direct-products#thm-crt-solution)，有整数$e_1,\dots,e_r$，每个只管一个余数。也就是说，$e_i$除以$n_i$余 1，又是其余各个$n_j$的倍数。

于是${e_1+\dots+e_r-1}$是每个$n_j$的倍数。由[两两互素的引理](lesson:math.abstract-algebra.direct-products#thm-coprime-product)，它是$N$的倍数。${Nx=0}$，所以

$$
x=e_1x+e_2x+\dots+e_rx.
$$

$n_ie_i$是每个$n_j$的倍数，也就是$N$的倍数。所以${n_i(e_ix)=0}$，$e_ix$在$A(p_i)$里。

最后说明是同构。${r=1}$时${A=A(p_1)}$，没有要证的。${r\ge2}$时，用[多个子群的内直积定理](lesson:math.abstract-algebra.direct-products#thm-internal-product-many)。阿贝尔群的子群都正规，每个元素又都写得成和，只差一条：$A(p_i)$和前面各个之和只共用$0$。

设$y$同在两边。它是前面$i-1$个子群里各取一个相加，所以${n_1n_2\cdots n_{i-1}y=0}$。它又在$A(p_i)$里，所以${n_iy=0}$。$y$的阶同时整除两个互素的数，只能是 1，即${y=0}$。
:::

两个条件都不能丢。:term[群]{id="math.abstract-algebra.group"}（group）不交换时，阶是$p$的幂的元素不一定成子群。正三角形的:term[对称]{id="math.abstract-algebra.symmetry"}（symmetry）里，三个翻折的阶都是 2。两个不同的翻折接着做，却是阶为 3 的转动。

群无限时，可能根本没有东西可分。$(\Z,+)$里除了$0$，每个元素都是无限阶的。

### 从哪个元素下手

分了家，每一家里只剩一个素数。一家里面还能不能再拆？

拿魔方（Rubik's Cube）试试。左层和右层碰不到一起，先拧哪一层都一样。规定右层随便拧，左层每次只许拧半圈。记$r$为右层顺时针拧一下，$l$为左层拧半圈，接着做写成加法。

这时${4r=0}$，${2l=0}$，一共有 8 种拧法，它们组成:term[阿贝尔群]{id="math.abstract-algebra.abelian-group"}。

假如没有人告诉你它由两层拼成，只给你这 8 个元素，要自己把它拆开。先切下哪个元素生成的:term[子群]{id="math.abstract-algebra.subgroup"}？

- 挑$r$。$\langle r\rangle$有 4 个元素，$\langle l\rangle$有 2 个，两者只共用$0$。4 乘 2 正好是 8，所以全体拧法是两者的:term[内直积]{id="math.abstract-algebra.internal-direct-product"}（internal direct product）。
- 挑$r+l$。它的:term[阶]{id="math.abstract-algebra.element-order"}也是 4。它的倍数除了$0$和它自己，还有$2r$和$3r+l$。$l$不在里面，配上$\langle l\rangle$，也拆得开。
- 挑$2r$。它的阶是 2，剩下的一块该有 4 个元素。找得到吗？

假设全体拧法是$\langle2r\rangle$和某个子群$K$的内直积。那么$r$是两部分之和，一部分是$2r$的倍数，另一部分在$K$里。后一部分记作$k$。两边加倍，${4r=0}$，得${2r=2k}$。

所以$2r$也在$K$里，两个子群不只共用$0$，矛盾。

$2r$切不下来，因为它是别人的两倍，牵着$r$，切它就把$r$也扯断了。阶最大的元素没有这个毛病。

::anchor{id="thm-cyclic-summand"}
**定理**　设$p$是素数，$A$是:term[有限群]{id="math.abstract-algebra.finite-group"}，又是阿贝尔群，每个元素的阶都是$p$的幂，$a$是其中阶最大的一个元素。则有子群$K$，使$A$是$\langle a\rangle$与$K$的内直积。

读法：阶最大的元素生成的那一块，总能整块切下来。阶最大的元素常常不止一个，挑哪个都行。

:::proof
**证明思路**：${A=\langle a\rangle}$时取${K=\{0\}}$。否则，想切的是$a$那一块，却先去压别的。压掉一个和$\langle a\rangle$不相干的小块，群变小了，$a$那一块却不受损。这样就能对元素个数归纳。

压哪一块？在$\langle a\rangle$外面找一个阶恰好是$p$的元素$c$。$\langle c\rangle$和$\langle a\rangle$只共用$0$。总找得到$c$，靠的就是$a$的阶最大。

把$\langle c\rangle$压成一点，到:term[商群]{id="math.abstract-algebra.quotient-group"}（quotient group）$A/\langle c\rangle$里看。$a$那一块没有变小，它的阶仍是最大的。由归纳假设，商群就拆成$a$那一块和另一块。

把另一块里的:term[陪集]{id="math.abstract-algebra.coset"}（coset）摊开，合起来就是要找的$K$。每一步的理由留在第 5 题。
:::

### 拆到不能再拆

切下一块，剩下的$K$还是有限阿贝尔群，又能接着切。每切一次，剩下的元素就少一些，总有切完的时候。

::anchor{id="thm-finite-abelian"}
**定理（有限阿贝尔群的结构）**　设$A$是:term[有限群]{id="math.abstract-algebra.finite-group"}，又是:term[阿贝尔群]{id="math.abstract-algebra.abelian-group"}，元素不止一个。则有$q_1,\dots,q_s$，每个都是素数的正整数次幂，可以有相同的，使${A\cong\Z_{q_1}\times\dots\times\Z_{q_s}}$。

读法：有限阿贝尔群都是几只轮子拼成的，每只轮子的格数是素数的幂。

:::proof
**证明**：由[按素数分家的定理](lesson:math.abstract-algebra.finite-abelian-groups#thm-primary-decomposition)，$A$同构于各个$A(p_i)$的:term[直积]{id="math.abstract-algebra.direct-product"}（direct product）。只要把每个$A(p_i)$拆成:term[循环群]{id="math.abstract-algebra.cyclic-group"}（cyclic group）的直积。

记${B=A(p_i)}$，设$B$不只有$0$。取$B$里:term[阶]{id="math.abstract-algebra.element-order"}最大的一个元素$a$。它不是$0$，阶是$p_i^e$，${e\ge1}$。由[阶最大的一块切得下来的定理](lesson:math.abstract-algebra.finite-abelian-groups#thm-cyclic-summand)，${B\cong\langle a\rangle\times K}$，而${\langle a\rangle\cong\Z_{p_i^e}}$。

$K$的元素比$B$少，阶也都是$p_i$的幂。$K$不只有$0$时，对它照样再切。元素个数每次变小，有限步后剩下的只有$0$，$B$就拆完了。
:::

[群的直积与中国剩余定理](lesson:math.abstract-algebra.direct-products)第 5 题证过，$p$是素数时$\Z_{p^k}$拆不开。所以这已经拆到了底。

拆出来的元素个数要对得上，所以${|A|=q_1q_2\cdots q_s}$。8 个元素的阿贝尔群，只可能是下面三种：

$$
\Z_8,\qquad\Z_4\times\Z_2,\qquad\Z_2\times\Z_2\times\Z_2.
$$

1870 年，克罗内克（Leopold Kronecker）在数论里证明了这条定理。他研究的是理想数的类，没有说这就是群。1879 年，弗罗贝尼乌斯（Georg Frobenius）和施蒂克贝格（Ludwig Stickelberger）发表论文，用群的话把它重写了一遍。

还差一件事。切的时候，$a$是随手挑的。会不会挑法不同，同一个群就拆出两份不同的清单？

### 清单写在群里面

先看上面三个 8 个元素的:term[群]{id="math.abstract-algebra.group"}。各数一数，满足${2x=0}$的元素有几个。

$\Z_8$里有 2 个，$[0]$和$[4]$。$\Z_4\times\Z_2$里，两个分量各有 2 种，共 4 个。$\Z_2\times\Z_2\times\Z_2$里 8 个全是。数出来都不一样，所以三个群两两不同构。

::anchor{id="thm-count-torsion"}
**定理**　设$p$是素数，$e_1,\dots,e_s$是正整数，整数${k\ge0}$。在${\Z_{p^{e_1}}\times\dots\times\Z_{p^{e_s}}}$里，满足${p^kx=0}$的元素$x$恰有$p^{t_k}$个，${t_k=\min(e_1,k)+\dots+\min(e_s,k)}$。

读法：每只轮子各贡献一些，格数小的轮子很快就贡献完了。

:::proof
**证明**：$x$满足它，当且仅当每个分量乘$p^k$都得$[0]$。所以只要在一个$\Z_{p^e}$里数，再把各个个数乘起来。

设${k\ge e}$。这时$p^k$是$p^e$的倍数，元素全都满足，有$p^e$个。

设${k<e}$。类$[u]$满足的条件，就是$p^e$整除$p^ku$。约去$p^k$，也就是$u$是$p^{e-k}$的倍数。0 到$p^e-1$里，这样的数有$p^k$个。

两种情形合起来写，就是$p^{\min(e,k)}$个。
:::

倒过来，由这些个数读得出清单。拿$t_k$和$t_{k-1}$比，${e_i\ge k}$的那些项各多 1，其余的不变。所以$t_k-t_{k-1}$就是格数至少为$p^k$的轮子有几只。

试一次。一个 243 个元素的:term[阿贝尔群]{id="math.abstract-algebra.abelian-group"}，满足${3x=0}$的有 27 个，满足${9x=0}$的有 243 个。27 是$3^3$，243 是$3^5$。所以从$t_0$起，依次是 0、3、5。

格数至少为 3 的有 3 只，至少为 9 的有 2 只。每个元素乘 9 都得$0$，所以没有格数更大的。这个群只能是$\Z_9\times\Z_9\times\Z_3$。没有看过运算表，只凭两次点名，群就认出来了。

::anchor{id="thm-elementary-unique"}
**定理**　设:term[有限群]{id="math.abstract-algebra.finite-group"}$A$是阿贝尔群，元素不止一个，$A$:term[同构]{id="math.abstract-algebra.isomorphism"}于${\Z_{q_1}\times\dots\times\Z_{q_s}}$，每个$q_i$都是素数的正整数次幂。则$q_1,\dots,q_s$这份清单由$A$定死，不计排列次序。

读法：不管从哪里下手切，最后得到的轮子都一样。

:::proof
**证明**：取定一个素数$p$和整数${k\ge0}$。同构把满足${p^kx=0}$的元素送到满足同样式子的元素，所以这种元素的个数由$A$定死。

在${\Z_{q_1}\times\dots\times\Z_{q_s}}$里数它。

设$q_i$是别的素数的幂。这个分量$y$既满足${q_iy=0}$，又满足${p^ky=0}$。$y$的:term[阶]{id="math.abstract-algebra.element-order"}同时整除两个:term[互素]{id="math.abstract-algebra.coprime"}的数，只能${y=[0]}$。所以个数只由那些是$p$的幂的$q_i$决定。

由[数元素个数的定理](lesson:math.abstract-algebra.finite-abelian-groups#thm-count-torsion)，这些个数定出各个$t_k$。$t_k-t_{k-1}$就是清单里是$p$的幂、又不小于$p^k$的有几个。对每个${k\ge1}$都知道了，清单里$p$的幂也就定死了。$p$取遍各个素数，整份清单就定死了。
:::

::anchor{id="def-elementary-divisors"}
设有限群$A$是阿贝尔群，元素不止一个，${A\cong\Z_{q_1}\times\dots\times\Z_{q_s}}$，每个$q_i$都是素数的正整数次幂。$q_1,\dots,q_s$叫作$A$的:term[初等因子]{id="math.abstract-algebra.elementary-divisor"}（elementary divisor），相同的重复几次就写几次。只有一个元素的群没有初等因子。

为什么这样定义：比较两个群，本来要找同构。有了清单，只要比两串数。两个有限阿贝尔群同构，当且仅当初等因子一样。

例如$\Z_{12}$的初等因子是 4 和 3。12 自己不是素数的幂，不能写进清单。4 也不能再写成 2 和 2，因为$\Z_4$和$\Z_2\times\Z_2$不同构。

### 一共有几种

现在可以数了。清单里的数乘起来是$|A|$。$|A|$里有几个素数$p$相乘，清单里$p$的各个幂次就加起来等于几。所以要问的是，一个正整数写成几个正整数之和，有几种写法。

::anchor{id="def-partition"}
设$a$是正整数。把$a$写成一个或几个正整数之和，不计次序，每种写法叫作$a$的一个拆分（partition of an integer）。拆分的种数记作$P(a)$。

例如 4 有 5 个拆分：

$$
4,\qquad3+1,\qquad2+2,\qquad2+1+1,\qquad1+1+1+1.
$$

单独一个 4 也算。不计次序，所以$1+3$不另算。6 有 11 个：

$$
\begin{gathered}
6,\quad5+1,\quad4+2,\quad4+1+1,\quad3+3,\quad3+2+1,\\
3+1+1+1,\quad2+2+2,\quad2+2+1+1,\\
2+1+1+1+1,\quad1+1+1+1+1+1.
\end{gathered}
$$

| $a$ | 1 | 2 | 3 | 4 | 5 | 6 |
| --- | --- | --- | --- | --- | --- | --- |
| $P(a)$ | 1 | 2 | 3 | 5 | 7 | 11 |

::anchor{id="thm-count-abelian"}
**定理**　设${n=p_1^{a_1}\cdots p_r^{a_r}}$，${r\ge1}$，$p_1,\dots,p_r$是不同的素数，各个$a_i$是正整数。则$n$个元素的:term[阿贝尔群]{id="math.abstract-algebra.abelian-group"}，不:term[同构]{id="math.abstract-algebra.isomorphism"}的恰有${P(a_1)P(a_2)\cdots P(a_r)}$种。

读法：每个素数各自挑一种拆法，挑法乘起来。

:::proof
**证明**：给每个$a_i$挑一个拆分，照它写出一串$p_i$的幂，乘积是$p_i^{a_i}$。各串合起来是一份清单，对应的:term[直积]{id="math.abstract-algebra.direct-product"}有$n$个元素。挑法不同，清单就不同。由[清单由群定死的定理](lesson:math.abstract-algebra.finite-abelian-groups#thm-elementary-unique)，得到的群不同构。

反过来，由[有限阿贝尔群的结构定理](lesson:math.abstract-algebra.finite-abelian-groups#thm-finite-abelian)，每个$n$个元素的阿贝尔群都有这样一份清单。所以种数就是挑法的种数。
:::

开头的数出来了。${1\,000\,000=2^6\times5^6}$，2 有 11 种拆法，5 也有 11 种，${11\times11=121}$。一万亿格的表看着有无数种填法，要它成群、又能交换，就只剩下 121 种。

### 拼成最少的几只轮子

清单把群拆得最碎。反过来问：这些碎轮子能不能并回去，并成几只大的？

[直积何时是循环群的定理](lesson:math.abstract-algebra.direct-products#thm-cyclic-product)说，格数两两:term[互素]{id="math.abstract-algebra.coprime"}的轮子可以并成一只。拿初等因子是 8、2、2、9、3、5 的群来试。每个素数排一行，从大到小：

| | 第 1 列 | 第 2 列 | 第 3 列 |
| --- | --- | --- | --- |
| 2 的幂 | 8 | 2 | 2 |
| 3 的幂 | 9 | 3 | |
| 5 的幂 | 5 | | |
| 乘起来 | 360 | 6 | 2 |

同一列里素数各不相同，两两互素，并成一只轮子。所以这个群同构于${\Z_2\times\Z_6\times\Z_{360}}$，六只轮子并成了三只。每一行从左往右不增，所以后一列的积整除前一列的积：2 整除 6，6 整除 360。

::anchor{id="thm-invariant-factors"}
**定理**　设$A$是:term[有限群]{id="math.abstract-algebra.finite-group"}，又是:term[阿贝尔群]{id="math.abstract-algebra.abelian-group"}，元素不止一个。则恰有一组大于 1 的整数$d_1,\dots,d_t$，使${d_1\mid d_2\mid\dots\mid d_t}$，并且${A\cong\Z_{d_1}\times\dots\times\Z_{d_t}}$。

:::proof
**证明**：照上面列表。每个素数排一行，把它的幂从大到小排开。每一列乘起来，从右往左记作$d_1,\dots,d_t$。

同一列里两两互素，所以$A$同构于${\Z_{d_1}\times\dots\times\Z_{d_t}}$。每一行从左往右不增，所以${d_1\mid d_2\mid\dots\mid d_t}$。

再看唯一。设$d_1,\dots,d_t$符合要求。把每个$\Z_{d_j}$照[循环群按素数的幂拆开的推论](lesson:math.abstract-algebra.direct-products#thm-cyclic-decomposition)拆开，得到的就是$A$的:term[初等因子]{id="math.abstract-algebra.elementary-divisor"}。

取定素数$p$。由整除关系，后一个$d_j$里$p$的指数不小于前一个的。所以$d_t$里的那个幂，是初等因子里$p$的幂中最大的。$d_{t-1}$里的是第二大的，依此类推，排完了的地方是$p^0$。

$d_1$大于 1，有一个素数$p$整除它，也就整除每个$d_j$。这个$p$的幂在初等因子里恰有$t$个，别的素数的都不超过$t$个。所以$t$就是最长的一行有几个数，它也由初等因子定死。

对每个素数都这样，$t$和$d_t,d_{t-1},\dots,d_1$就由初等因子定死。初等因子由$A$定死，所以这组数也由$A$定死。
:::

::anchor{id="def-invariant-factors"}
设有限群$A$是阿贝尔群，元素不止一个，${A\cong\Z_{d_1}\times\dots\times\Z_{d_t}}$，其中${d_1>1}$，并且${d_1\mid d_2\mid\dots\mid d_t}$。$d_1,\dots,d_t$叫作$A$的:term[不变因子]{id="math.abstract-algebra.invariant-factor"}（invariant factor）。

读法：初等因子把群拆到最碎，不变因子把它拼到最整。

为什么要求整除：不加这一条，同一个群就有好几种写法，例如$\Z_{20}$和$\Z_4\times\Z_5$。加上以后，每个群恰有一种。要求${d_1>1}$，是为了不让人随便添上只有一个元素的$\Z_1$。

边界情况：${t=1}$时，$A$就是:term[循环群]{id="math.abstract-algebra.cyclic-group"}$\Z_{d_1}$。$t$是表里最长的一行有几个数，和一共有几个素数无关。

### 转得最久的元素

一个有限的:term[阿贝尔群]{id="math.abstract-algebra.abelian-group"}里，有一个元素的:term[阶]{id="math.abstract-algebra.element-order"}是 4，另一个的阶是 6。一定有元素的阶是 12 吗？看看转得最久的元素，就有答案。

::anchor{id="thm-exponent"}
**推论**　设:term[有限群]{id="math.abstract-algebra.finite-group"}$A$是阿贝尔群，元素不止一个，$d_t$是它最大的:term[不变因子]{id="math.abstract-algebra.invariant-factor"}。则$A$里有阶是$d_t$的元素，并且$A$的每个元素的阶都整除$d_t$。

读法：最大的阶，是所有的阶的公倍数。

:::proof
**证明**：在${\Z_{d_1}\times\dots\times\Z_{d_t}}$里看。$([0],\dots,[0],[1])$的阶是$d_t$。每个$d_j$都整除$d_t$。所以任何元素乘$d_t$，各个分量都是$[0]$，它的阶就整除$d_t$。
:::

刚才的问题答得出了。4 和 6 都整除$d_t$，12 就整除$d_t$。取一个阶是$d_t$的元素，它的$\frac{d_t}{12}$倍，阶正好是 12。

去掉交换，推论就会错。正三角形的 6 个:term[对称]{id="math.abstract-algebra.symmetry"}里，阶有 1、2、3，最大的是 3，2 却不整除 3。

再问一个：怎样看出一个群只有一只轮子？找出一个走遍全群的元素，当然行。找不出来的时候，也有办法。

::anchor{id="thm-cyclic-criterion"}
**推论**　设有限群$A$是阿贝尔群。如果对每个正整数$m$，满足${mx=0}$的元素$x$至多有$m$个，那么$A$是:term[循环群]{id="math.abstract-algebra.cyclic-group"}。

:::proof
**证明**：$A$只有$0$时是循环群。

否则取${m=d_t}$。每个元素都满足${d_tx=0}$，所以${|A|\le d_t}$。可是${|A|=d_1d_2\cdots d_t}$，每个因数都大于 1。所以${t=1}$，$A$是循环群。
:::

读法：每个方程的解都不太多，群就只有一只轮子。

运算写成乘法时，${mx=0}$就是${x^m=1}$，只要数这个方程的根。拿:term[模$p$的单位群]{id="math.abstract-algebra.unit-group"}（group of units）来用。模 7 时，3 的各次幂除以 7 依次余 3、2、6、4、5、1，走遍了 1 到 6。换成别的素数，也总有这样一个数吗？

::anchor{id="thm-prime-units-cyclic"}
**定理**　设$p$是素数。则$\Z_p^\times$是循环群，${\Z_p^\times\cong\Z_{p-1}}$。

:::proof
**证明**：先数根。设$f(x)$是整系数多项式，最高次项是$x^m$，${m\ge1}$。数一数，0 到$p-1$里有几个$x$，代进去得到$p$的倍数。要证的是，至多有$m$个。

对$m$归纳。一个也没有时，不用证。否则取定其中一个，记作$u$。对每个正整数$k$，

$$
x^k-u^k=(x-u)(x^{k-1}+x^{k-2}u+\dots+u^{k-1}).
$$

所以$f(x)-f(u)$写得成$(x-u)g(x)$。$g(x)$也是整系数的，最高次项是$x^{m-1}$。

设$v$是另一个这样的数。$p$整除$f(v)-f(u)$，也就是整除$(v-u)g(v)$。$p$却不整除$v-u$。由[欧几里得引理](lesson:math.abstract-algebra.divisibility#thm-euclid-lemma)（Euclid's lemma），$p$整除$g(v)$。

${m=1}$时$g(v)$就是 1，所以没有另一个。${m\ge2}$时，由归纳假设，这样的$v$至多有${m-1}$个。加上$u$，至多$m$个。

取${f(x)=x^m-1}$。上面说的就是，$\Z_p^\times$里满足${x^m=1}$的元素至多有$m$个。由[数解判断循环群的推论](lesson:math.abstract-algebra.finite-abelian-groups#thm-cyclic-criterion)，它是循环群。它有$p-1$个元素，由[循环群的分类](lesson:math.abstract-algebra.homomorphisms#thm-cyclic-classification)，同构于$\Z_{p-1}$。
:::

读法：模一个素数的乘法，也只是一只轮子。总有一个数，它的各次幂走遍 1 到$p-1$。

边界情况：素数这一条不能丢。模 8 时，1、3、5、7 的平方都余 1，${x^2=1}$有四个解。$\Z_8^\times$不是循环群。

### 拉格朗日定理倒过来

12 个元素的群，一定有 6 个元素的:term[子群]{id="math.abstract-algebra.subgroup"}吗？由:term[拉格朗日定理]{id="math.abstract-algebra.lagrange-theorem"}（Lagrange's theorem），子群的元素个数整除整个群的。它没有说，每个因数都轮得到。

真有轮不到的。4 个数的偶:term[置换]{id="math.abstract-algebra.permutation"}（permutation）组成:term[交错群]{id="math.abstract-algebra.alternating-group"}（alternating group）$A_4$，有 12 个元素，却[没有 6 个元素的子群](lesson:math.abstract-algebra.sylow#thm-a4-no-six)。$A_4$不交换。换成阿贝尔群，就不会这样。

::anchor{id="thm-abelian-converse-lagrange"}
**推论**　设:term[有限群]{id="math.abstract-algebra.finite-group"}$A$是:term[阿贝尔群]{id="math.abstract-algebra.abelian-group"}，正整数$d$整除$|A|$。则$A$有$d$个元素的子群。

:::proof
**证明**：$A$只有一个元素时，取它自己。否则把$A$写成${\Z_{q_1}\times\dots\times\Z_{q_s}}$，$q_i$是:term[初等因子]{id="math.abstract-algebra.elementary-divisor"}。

取定素数$p$。设初等因子里$p$的幂是$p^{e_1},\dots,p^{e_u}$。分解$d$，设里面有$b$个$p$相乘。$d$整除$|A|$，所以${b\le e_1+\dots+e_u}$。

从第一个起能取满就取满，就找得到整数${0\le f_i\le e_i}$，使${f_1+\dots+f_u=b}$。

由[循环群的子群](lesson:math.abstract-algebra.cyclic-groups#thm-cyclic-subgroups)的定理 3，$\Z_{p^{e_i}}$有$p^{f_i}$个元素的子群。对每个素数都这样取，每个分量各得一个子群。

各分量都落在取定的子群里的元素，组成一个子群，元素个数是各个个数之积，正是$d$。
:::

读法：阿贝尔群里，每个因数都兑得了现。

这一节只管有限的阿贝尔群。无限的里面，像$(\Q,+)$这样的，根本拆不开，见[群的直积与中国剩余定理](lesson:math.abstract-algebra.direct-products)第 5 题。

## 几何图像

![五组小方格从左到右排开，分别是 4 的五个拆分，拆分写在上面。4 是一行四格；3+1 是一行三格、下面一行一格；2+2 是两行各两格；2+1+1 是一行两格、下面两行各一格；1+1+1+1 是四行各一格。各行都靠左对齐，每组最左边一列涂了强调色。每一列的正下方写着这一列有几格，依次是 1、1、1、1；2、1、1；2、2；3、1；4。最下面写着对应的群，依次是 Z 下标 p 的 4 次方、Z 下标 p 的 3 次方乘 Z 下标 p、两个 Z 下标 p 的平方相乘、Z 下标 p 的平方乘两个 Z 下标 p、四个 Z 下标 p 相乘](partitions.svg)

图里是$p^4$个元素的:term[阿贝尔群]{id="math.abstract-algebra.abelian-group"}，$p$是素数，一共五种。一行是一只轮子，有$e$格就代表$\Z_{p^e}$。

满足${px=0}$的元素有多少个，看涂色的第一列：有几格，个数就是$p$的几次方。满足${p^kx=0}$的元素，看前$k$列一共有几格。

横着看，是群怎样拆成轮子。竖着看，是在群里点名点出来的数。同一堆格子，两种读法，知道一种就知道另一种。所以点名的数定得下拆法。

## 例题

### 例 1　把 72 个元素的都列出来

数学软件里有元素个数较小的群的目录。72 个元素的:term[群]{id="math.abstract-algebra.group"}，不同构的有 50 种。其中:term[阿贝尔群]{id="math.abstract-algebra.abelian-group"}有几种？

把它们全列出来，:term[初等因子]{id="math.abstract-algebra.elementary-divisor"}和:term[不变因子]{id="math.abstract-algebra.invariant-factor"}各写一遍。每一种里，元素的:term[阶]{id="math.abstract-algebra.element-order"}最大是多少？

**为什么想到这么做**：初等因子是素数的幂，2 的幂和 3 的幂互不相干。所以先分解 72，两个素数各自列出拆法，再两两搭配。要不变因子和最大的阶，就把每个素数最大的幂挑出来相乘。

**推导**：${72=2^3\times3^2}$。3 有 3 个拆分，2 有 2 个拆分，一共${3\times2=6}$种。

2 的幂有三串：只有一个 8，或者 4 和 2，或者三个 2。3 的幂有两串：只有一个 9，或者两个 3。搭配起来：

| 初等因子 | 不变因子 | 最大的阶 |
| --- | --- | --- |
| 8、9 | 72 | 72 |
| 4、2、9 | 2、36 | 36 |
| 2、2、2、9 | 2、2、18 | 18 |
| 8、3、3 | 3、24 | 24 |
| 4、2、3、3 | 6、12 | 12 |
| 2、2、2、3、3 | 2、6、6 | 6 |

拿第五行来看怎样拼。最大的一列是 4 和 3，得 12。下一列是 2 和 3，得 6。所以${\Z_4\times\Z_2\times\Z_3\times\Z_3\cong\Z_6\times\Z_{12}}$。

由[最大的阶的推论](lesson:math.abstract-algebra.finite-abelian-groups#thm-exponent)，最后一列就是最大的不变因子。

50 种里只有 6 种交换，不交换的有 44 种。这 6 种最大的阶各不相同。所以碰到 72 个元素的阿贝尔群，只要知道元素最多转几步，就认得出是哪一种。换一个元素个数，不一定有这么巧。

### 例 2　素数的平方减 1

挑一个大于 3 的素数，平方，减 1，再除以 24。总能除尽：

$$
5^2-1=24,\qquad7^2-1=48,\qquad11^2-1=120,\qquad13^2-1=168.
$$

24 特别在哪里？$n$取 15、16、20、24、30 时，:term[模$n$的单位群]{id="math.abstract-algebra.unit-group"}$\Z_n^\times$都有 8 个元素。这五个群各是哪一种？

**为什么想到这么做**：8 个元素的:term[阿贝尔群]{id="math.abstract-algebra.abelian-group"}只有三种，看${2x=0}$有几个解就分得清。单位群的运算是乘法，${2x=0}$要改写成${x^2=1}$。这正是在问，哪些数的平方除以$n$余 1。

**推导**：讲解数过，满足${2x=0}$的元素有 2 个的是$\Z_8$，有 4 个的是$\Z_4\times\Z_2$。8 个全满足的是${\Z_2\times\Z_2\times\Z_2}$。

逐个把可逆的类平方。例如${n=16}$时，1、3、5、7 的平方除以 16 依次余 1、9、9、1。15、13、11、9 和它们各差一个负号，平方一样，所以有 4 个解。五个都算出来：

| $n$ | ${x^2=1}$的解 | 个数 |
| --- | --- | --- |
| 15 | 1、4、11、14 | 4 |
| 16 | 1、7、9、15 | 4 |
| 20 | 1、9、11、19 | 4 |
| 24 | 1、5、7、11、13、17、19、23 | 8 |
| 30 | 1、11、19、29 | 4 |

所以$n$是 15、16、20、30 时，${\Z_n^\times\cong\Z_4\times\Z_2}$。只有${\Z_{24}^\times\cong\Z_2\times\Z_2\times\Z_2}$，8 个元素的平方全是 1。

大于 3 的素数不被 2、3 整除，和 24 :term[互素]{id="math.abstract-algebra.coprime"}。它所在的类在$\Z_{24}^\times$里，平方除以 24 就余 1。

所以这个把戏和素数没有多大关系。25 不是素数，和 24 互素就行，${25^2-1=624=26\times24}$。五个群都有 8 个元素，也都交换，可只有 24 的那个拆成了三只 2 格的轮子。换成 15，挑一个互素的数平方，除以 15 有一半的机会不余 1。

## 常见误区

- 「几只轮子的格数乘起来一样，拼出的就是同一个群。」不对：${8\times9=6\times12}$，可$\Z_8\times\Z_9$的:term[初等因子]{id="math.abstract-algebra.elementary-divisor"}是 8、9，$\Z_6\times\Z_{12}$的是 4、2、3、3。轮子只有在格数:term[互素]{id="math.abstract-algebra.coprime"}时才能并成一只，拆开时也只能拆成互素的几只。
- 「:term[不变因子]{id="math.abstract-algebra.invariant-factor"}和初等因子一样多。」不对：$\Z_{360}$只有一个不变因子 360，初等因子却有 8、9、5 三个。
- 「群里随便取一个元素，它生成的:term[子群]{id="math.abstract-algebra.subgroup"}总能当一个直积因子。」不对：魔方的那 8 种拧法里，$\langle2r\rangle$就切不下来。定理只保证，每个元素的阶都是同一个素数的幂时，阶最大的切得下来。
