---
id: math.abstract-algebra.quintic
title: |
  五次方程没有求根公式
goal: |
  会证明一些五次多项式的伽罗瓦群是$S_5$，由此说明五次和更高次的方程没有求根公式，并举出仍然解得出的五次方程。
prerequisites: [math.abstract-algebra.radical-extensions]
minutes: 90
summary: |
  有的五次方程，根连一个也不能用根式写出，所以没有求根公式。
status: reviewed
---

## 这一节要回答的问题

方程${x^5-4x+2=0}$有三个实根。中间的一个是

$$
0.5084994846\dots
$$

想要多少位小数，都算得出来。

可是用整数、加减乘除和开方，不管套多少层，永远写不出它。

写不出，会不会只是还没有人想到？试过的写法再多，也只是有限种。小数明明一位一位都在那里，凭什么敢说写不出？

## 讲解

这一节里的:term[域]{id="math.abstract-algebra.field"}（field），:term[特征]{id="math.abstract-algebra.characteristic"}（characteristic）都是 0。

### 一个反例就够

二次方程的公式，中学就背过。三次的见[卡尔达诺公式](lesson:math.abstract-algebra.radical-extensions#thm-cardano)。四次的也有，照[根式扩张](lesson:math.abstract-algebra.radical-extensions)那一节的办法，先解一个三次方程，再开几次平方。

这几个公式有一个共同的毛病：开方有好几个值。平方根有两个，立方根有三个。取得不对，得到的可以不是根。所以先要说清，公式到底答应了什么。

::anchor{id="def-root-formula"}
设$n$是正整数。一个有限步写完的式子，里面只有$n$次方程的系数、有理数、四则运算和开正整数次方。若对每个系数是有理数的$n$次方程，它在$\C$里的每个根，都是各个开方取某一种值时式子算出来的数，就说这个式子是$n$次方程的求根公式（root formula）。

读法：把系数填进去，每个根都等得到。不保证算出来的个个是根。

为什么这样定义：:term[卡尔达诺公式]{id="math.abstract-algebra.cardano-formula"}（Cardano's formula）里两个立方根随便搭配，有九种，对的只有一部分。二次的公式里开方取两个值，恰好两个都对，那是二次的运气。要求「个个都对」，就连三次的也要另写。

为什么只管有理系数？我们要证的是「没有」。对公式要求得越少，说它没有就说得越重。连有理系数的方程都照应不全，更不用说全部。

边界情况：${n=1}$时，$-\frac ba$就是公式，一次方也不用开。

公式要管住每一个$n$次方程。所以要推翻它，**一个**方程就够：只要它有一个根，怎样开方都写不出来。

「写不出来」也要说准。式子一步一步算，四则运算走不出手里的:term[域]{id="math.abstract-algebra.field"}，开一次方添进一个数。算到头，走过的一串域合起来，正是一个:term[根式扩张]{id="math.abstract-algebra.radical-extension"}（radical extension）。

::anchor{id="def-radical-expression"}
设域$F$的特征是$0$，$\alpha$在$F$的某个扩张里。若有$F$的一个根式扩张含有$\alpha$，就说$\alpha$在$F$上能用根式写出（expressible by radicals）。

读法：从$F$的数出发，有限次四则运算和开方，走得到$\alpha$。

这和:term[根式可解]{id="math.abstract-algebra.solvable-by-radicals"}（solvable by radicals）差一点。根式可解说的是一个多项式，要它的根**全**在一座塔里。这里只说一个数。

差的这一点要紧。${(x-1)(x^5-4x+2)}$有一个根是 1，当然写得出，别的根却未必。

### 写得出一个，就写得出全部

已经知道的是，[全部根都写得出](lesson:math.abstract-algebra.radical-extensions#thm-solvable-necessary)，:term[伽罗瓦群]{id="math.abstract-algebra.galois-group"}（Galois group）就:term[可解]{id="math.abstract-algebra.solvable-group"}（solvable group）。假如有个方程，只有一个根碰巧写得出呢？

看${x^3-2}$。写得出$\sqrt[3]2$，另外两个也就写得出，把立方根换一个值就行。${x^5-4x+2}$要是有一个根写得出，式子里的开方也换换值，能不能把别的根都换出来？

拆不开的时候，能。

::anchor{id="thm-one-root-all-roots"}
**定理**　设:term[域]{id="math.abstract-algebra.field"}$F$的:term[特征]{id="math.abstract-algebra.characteristic"}是$0$，${f\in F[x]}$在$F$上:term[不可约]{id="math.abstract-algebra.irreducible-polynomial"}（irreducible）。若$f$有一个根在$F$上能用根式写出，则$f$在$F$上:term[根式可解]{id="math.abstract-algebra.solvable-by-radicals"}。

:::proof
**证明**：设根$\alpha$在:term[根式扩张]{id="math.abstract-algebra.radical-extension"}$K$里。由[补齐的定理](lesson:math.abstract-algebra.radical-extensions#thm-radical-galois-closure)，$K$能放大成$L$，$L/F$是:term[伽罗瓦扩张]{id="math.abstract-algebra.galois-extension"}（Galois extension）。那座塔的每一步都是开方，所以$L/F$仍是根式扩张。

伽罗瓦扩张是:term[正规扩张]{id="math.abstract-algebra.normal-extension"}（normal extension）。[不可约多项式在里面有一个根，根就全在里面](lesson:math.abstract-algebra.galois-extensions#def-normal-extension)。$L$里有$\alpha$，也就有$f$的全部根。这就是根式可解。
:::

读法：同一个不可约方程的根，要么个个写得出，要么个个写不出。没有哪个根特别走运。

「不可约」不能少，刚才的${(x-1)(x^5-4x+2)}$就是反例。

于是只要找一个不可约的五次多项式，伽罗瓦群[不可解](lesson:math.abstract-algebra.solvable-groups#thm-sn-not-solvable)，例如$S_5$。它的五个根就一个也写不出。

难的是下一步。$S_5$有 120 种换法。给一个具体的方程，怎样知道 120 种都做得到？

### 只要一次对调

不必一种一种去找。看看手里最少有什么，就能推出全部。

给五个根编号 1 到 5，记:term[群]{id="math.abstract-algebra.group"}（group）为$G$。设只知道两件事。

- $G$是:term[传递的]{id="math.abstract-algebra.transitive-subgroup"}（transitive）：每个根都能送到每个位置。
- :term[对换]{id="math.abstract-algebra.transposition"}（transposition）$(1\ 2)$在$G$里：1、2 能单独对调，别的不动。

取一个把 1 送到 3 的$\sigma$。照[换标签的定理](lesson:math.abstract-algebra.symmetric-groups#thm-relabel)，

$$
\sigma(1\ 2)\sigma^{-1}=(3\ \sigma(2)).
$$

所以 3 也有一个能单独对调的伴。别的根也一样，谁都不落单。

把能单独对调的两个根连一条线。线不会乱连：根总是分成几堆，一堆里两两都有线，堆与堆之间没有线，每堆还一样大。为什么一定是这样，留到定理的证明里说。先看它有多厉害。

五个根，分成一样大的几堆，每堆至少两个。怎么分？

![左右两幅。左边四个点排成正方形的四角，编号 1 到 4，1 和 3 之间一条线，2 和 4 之间一条线，没有别的线，下面写着四个根，两堆，每堆两个，八种换法。右边五个点排成正五边形，编号 1 到 5，两两之间都有线，一共十条，下面写着五个根，只能是一堆，一百二十种换法](clumps.svg)

只能是一堆。五个根两两都能单独对调，120 种换法就全有了。

左边是四个根的情形。${x^4-2}$的根排成正方形，[群有 8 个元素](lesson:math.abstract-algebra.galois-groups)，那里的例 1 逐个算过。

对角的两个能单独对调，相邻的两个不能。4 分得成${2+2}$，对角的一对总是换到对角的一对，换法就凑不全。

5 分不开，因为它是素数。这就是要证的定理。

::anchor{id="thm-transposition-generates"}
**定理**　设$p$是素数，$G$是$S_p$的传递子群，并且含有一个对换。则${G=S_p}$。

:::proof
**证明**：从$1,\dots,p$里任取两个数$i$、$j$。相同，或者$(i\ j)$在$G$里，就说它们相连。

**连着的传得下去。** 设$i$、$k$都连着$j$，三个数互不相同。由换标签的定理，

$$
(j\ k)(i\ j)(j\ k)^{-1}=(i\ k).
$$

左边在$G$里，所以$i$、$k$相连。有两个相同时，不用证。于是全部数分成几堆，同堆的两两相连，不同堆的不相连。

**每堆一样大。** 任取$i$、$j$。$G$是传递的，有${\sigma\in G}$使${\sigma(i)=j}$。由换标签的定理，凡是和$i$相连的数，经过$\sigma$都变成和$j$相连的数。

所以$\sigma$把$i$的堆送进$j$的堆，不同的数送到不同的数。后一堆不比前一堆小。$i$、$j$对调了再说一遍，两堆就一样大。

**只有一堆。** 每堆一样大，所以堆的大小整除$p$。$G$含有对换，所以有一堆不止一个数。$p$是素数，这一堆的大小只能是$p$。

所以全部对换都在$G$里。[每个置换都是对换的积](lesson:math.abstract-algebra.permutation-parity#thm-transposition-product)，${G=S_p}$。
:::

读法：素数个根，只要地位平等，又有一对能单独对调，那就怎样换都行。

三个条件各有各的用处。

- 素数：${x^4-2}$的群传递，也含对换，只有 8 种换法。
- 传递：${(x^2-2)(x-1)(x-3)(x-5)}$的群含有对换$\sqrt2\leftrightarrow-\sqrt2$，却只有 2 种换法。
- 对换：五个数转圈，${1\to2\to3\to4\to5\to1}$，连同它的幂只有 5 种换法。它们传递，里面没有对换。

别的书多半走另一条路：先在$G$里找一个:term[阶]{id="math.abstract-algebra.element-order"}（order of an element）是$p$的元素。那要用:term[柯西定理]{id="math.abstract-algebra.cauchy-theorem"}（Cauchy's theorem），见[西罗定理](lesson:math.abstract-algebra.sylow)。这里用不着。

### 哪里来一次对调

:term[传递]{id="math.abstract-algebra.transitive-subgroup"}好办，:term[不可约]{id="math.abstract-algebra.irreducible-polynomial"}就有。单独对调两个根的:term[自同构]{id="math.abstract-algebra.field-automorphism"}（automorphism）到哪里去找？

先看${y=x^5-4x+2}$的曲线，在下图的左边。它穿过横轴只有三次，根却该有五个。另外两个去哪里了？它们之间又有什么关系？

![左右两幅。左边是曲线 y 等于 x 的五次方减 4x 加 2，和横轴有三个交点，交点处画着圆点，下面写着曲线穿过横轴三次。右边是复平面，实轴上有三个圆点，位置和左边一样。实轴上方、下方各有一个圆点，都在虚轴左边一点，离实轴一样远。这两点之间画着一条向左弯的双箭头，下面写着复平面上五个根都在](five-roots.svg)

它们不在实轴上。右边把五个根画进复平面，另外两个一上一下，隔着实轴相对，互为共轭复数（complex conjugate）。

所以现成就有一次对调：取共轭复数。它不动实数，把不是实数的根两两对调。假如不是实数的根恰好有两个，它就是一次:term[对换]{id="math.abstract-algebra.transposition"}。

::anchor{id="thm-two-nonreal-roots"}
**定理**　设$p$是素数，${f\in\Q[x]}$是$p$次的，在$\Q$上不可约。若$f$在$\C$里有$p$个根，恰有两个不是实数，则$f$在$\Q$上的:term[伽罗瓦群]{id="math.abstract-algebra.galois-group"}是$S_p$。

:::proof
**证明**：特征是 0，[所以$p$个根各不相同](lesson:math.abstract-algebra.splitting-fields#thm-irreducible-char-zero)。往$\Q$上添齐它们，得到$\C$里的:term[分裂域]{id="math.abstract-algebra.splitting-field"}（splitting field）$E$。给根编号，群$G$写成$S_p$的:term[子群]{id="math.abstract-algebra.subgroup"}（subgroup）。

$f$不可约，所以$G$是传递的。这是[传递性的定理](lesson:math.abstract-algebra.galois-groups#thm-transitive)，那里的两个多项式都取$f$。

取共轭复数保持加法和乘法，不动$\Q$。$f$的系数是有理数，所以根的共轭复数还是根。分裂域由$\Q$和这些根生成，于是它送到自己，得到$G$的一个元素。

它不动${p-2}$个实根。剩下两个不是实数，都不等于自己的共轭复数，只能互换。所以它是一个对换。

由[传递加对换的定理](lesson:math.abstract-algebra.quintic#thm-transposition-generates)，${G=S_p}$。
:::

读法：素数次、拆不开、恰好两个根不在实轴上，那么根怎样换都行。一个方程也没有解，只数了实根。

### 三步合起来

现在回到${f=x^5-4x+2}$。

::anchor{id="thm-quintic-unsolvable"}
**定理**　${x^5-4x+2}$在$\Q$上的:term[伽罗瓦群]{id="math.abstract-algebra.galois-group"}是$S_5$，它在$\Q$上不是:term[根式可解]{id="math.abstract-algebra.solvable-by-radicals"}的。并且它的五个根，没有一个在$\Q$上能用根式写出。

:::proof
**证明**：**第一步，不可约。** 用:term[艾森斯坦判别法]{id="math.abstract-algebra.eisenstein-criterion"}（Eisenstein's criterion），[条件](lesson:math.abstract-algebra.irreducibility#thm-eisenstein)里的素数取 2。首项系数是 1，别的系数是 0、0、0、$-4$、2，都是偶数，2 不是 4 的倍数。所以$f$在$\Q$上:term[不可约]{id="math.abstract-algebra.irreducible-polynomial"}。

**第二步，恰有三个实根。** 算几个值：

$$
f(-2)=-22,\quad f(0)=2,\quad f(1)=-1,\quad f(2)=26.
$$

符号变了三次。多项式是连续函数，由[零点定理](lesson:math.calculus.closed-interval-properties#thm-zero)（Bolzano's theorem），至少有三个实根。

除掉这三个根的一次因式，剩下一个实系数的二次多项式。它的两个根要么都是实数，要么是一对共轭复数，都不是实数。

假如都是实数，五个根$x_1,\dots,x_5$就全是实数。看它们的平方和。$x^4$、$x^3$的系数都是 0，所以五个根的和是 0，两两乘积的和也是 0。于是

$$
x_1^2+\dots+x_5^2=(x_1+\dots+x_5)^2-2\sum_{i<j}x_ix_j=0.
$$

实数的平方和是 0，每个都得是 0。可是${f(0)=2}$，0 不是根，矛盾。所以恰有两个根不是实数。

**第三步，看群。** 5 是素数，由[恰有两个根不是实数的定理](lesson:math.abstract-algebra.quintic#thm-two-nonreal-roots)，群是$S_5$，[不可解](lesson:math.abstract-algebra.solvable-groups#thm-sn-not-solvable)。

[根式可解的多项式，群都可解](lesson:math.abstract-algebra.radical-extensions#thm-solvable-necessary)。所以$f$不是根式可解的。

假如有一个根写得出。$f$不可约，[写得出一个就写得出全部](lesson:math.abstract-algebra.quintic#thm-one-root-all-roots)，$f$就根式可解，矛盾。
:::

读法：0.5084994846…… 就是写不出的那种数。不是没有人想到，是不存在这样的式子。

小数和这件事不相干。每一位小数都能算，靠的是零点定理：在两端异号的区间里一直对半分。根式写不写得出，它一句也没有说。

### 走得出第一步，走不出第二步

写法有无穷多种，是怎样一口气排除的？跟着${x^5-4x+2}$走两步，就看得见卡在哪里。

第一步走得通。五个根两两相减，有十个差，乘起来记作$\delta$。对调两个根，$\delta$变号。所以做偶数次对调的换法不动它，做奇数次的把它变号。

$\delta^2$谁也挪不动，是有理数。所以开一次平方就得到$\delta$。添上它，不动$\delta$的换法只剩:term[偶置换]{id="math.abstract-algebra.even-permutation"}（even permutation）。120 种减到 60 种，$S_5$变成了$A_5$。

三次方程的第一步常常也是这样，6 种减到 3 种。备好三次单位根（root of unity），再开一次立方，3 种减到 1 种，就解完了。

五次方程的第二步呢？先说清楚，减少的是哪一个:term[群]{id="math.abstract-algebra.group"}。每走一步，手里的:term[域]{id="math.abstract-algebra.field"}大一些。

不动手里每个数的换法才算数，看它们怎样换这五个根。这就是$f$在手里那个域上的:term[伽罗瓦群]{id="math.abstract-algebra.galois-group"}。

照[补齐的定理](lesson:math.abstract-algebra.radical-extensions#thm-radical-galois-closure)，不妨先添够单位根，再一次次开方，塔顶也补成:term[伽罗瓦扩张]{id="math.abstract-algebra.galois-extension"}。这时每一步自己都是伽罗瓦扩张，它的群能交换。

看塔顶那个域的换法。[因为这一步是伽罗瓦扩张](lesson:math.abstract-algebra.galois-correspondence#thm-normal-intermediate)，不动新域的换法在不动旧域的换法里正规。掉下的一层就是这一步的群。只看它们怎样动这五个根，正规的还是正规，能交换的还是能交换。

所以每走一步，$f$的群要么不变，要么缩成一个:term[正规子群]{id="math.abstract-algebra.normal-subgroup"}（normal subgroup），掉下的一层能交换。这和[根式可解推出群可解](lesson:math.abstract-algebra.radical-extensions#thm-solvable-necessary)的证明是同一条路。

所以要在$A_5$里找一个小一些的正规子群，使:term[商群]{id="math.abstract-algebra.quotient-group"}（quotient group）能交换。[没有这样的子群](lesson:math.abstract-algebra.solvable-groups#thm-an-perfect)：商群要能交换，正规子群就得包含:term[换位子群]{id="math.abstract-algebra.commutator-subgroup"}（commutator subgroup）。$A_5$的换位子群却是整个$A_5$，小一些的都不合格。

所以从这里起，添什么方根都是原地不动，60 种换法一种也不会少。再长的式子，也越不过这一级。

四个根的时候没有这道坎。24 种换法依次减到 12、4、1，每一层都能交换，四次方程的公式就是照着它来的。

### 没有求根公式

::anchor{id="thm-no-general-formula"}
**定理（阿贝尔-鲁菲尼定理，Abel–Ruffini theorem）**　设${n\ge5}$。则$n$次方程没有求根公式。

:::proof
**证明**：假如有。${n=5}$时，把${x^5-4x+2}$的系数填进去。照定义，它的每个根都是式子在某一种取法下的值，也就在$\Q$上能用根式写出。这和[它的根一个也写不出](lesson:math.abstract-algebra.quintic#thm-quintic-unsolvable)矛盾。

${n>5}$时，填${x^{n-5}(x^5-4x+2)}$的系数。它是$n$次的，系数是有理数，根里有${x^5-4x+2}$的五个根，同样矛盾。
:::

读法：不存在一个式子，能照顾到所有的五次方程。它没有说五次方程没有根，也没有说每个五次方程都写不出根。

「没有公式」还有一种弱一些的可能：没有统一的公式，可是每个方程各有各的写法。这里连它也排除了，因为${x^5-4x+2}$自己就写不出。

它是不是特别倒霉的一个？正好相反。五次方程的整数系数，在越来越大的范围里随手取，写不出的占的比例趋于 1。这是定理，这里不证。

### 解得出的五次方程

写不出的占绝大多数，写得出的也不少。

拆得开的都写得出。五次拆成二次乘三次，或者一次乘四次，每个因式都有公式。

拆不开的也有写得出的。${x^5-7}$:term[不可约]{id="math.abstract-algebra.irreducible-polynomial"}，根却一看就知道。记${a=\sqrt[5]7}$，${\eta=e^{2\pi i/5}}$，五个根是

$$
a,\quad a\eta,\quad a\eta^2,\quad a\eta^3,\quad a\eta^4.
$$

它的五个根有几种换法？$a$去哪里，有 5 种。$\eta$去哪里，有 4 种，是$\eta,\eta^2,\eta^3,\eta^4$。两个数的去处定了，五个根的去处就全定了，所以至多 20 种，离 120 种远得很。

设$a$送到$a\eta^t$。再设$\eta$送到$\eta^m$。这时$a\eta^k$送到$a\eta^{mk+t}$。只看肩上的数，换法就是${k\mapsto mk+t}$。

这正是[可解群](lesson:math.abstract-algebra.solvable-groups)第 4 题里，伽罗瓦的那张表。那 20 种换法组成的:term[群]{id="math.abstract-algebra.group"}:term[可解]{id="math.abstract-algebra.solvable-group"}，和这里的根写得出，正好对得上。

一般的五次方程，长相上看不出是哪一类，要看各自的群。[群可解，就写得出](lesson:math.abstract-algebra.radical-extensions#thm-galois-criterion)。例 2 有一个，长相和${x^5-4x+2}$差不多，也拆不开，群却小得多。

所以「五次」不是咒语。五次的特别，在于五个根第一次多到有不可解的换法。具体的方程用不用得到那么多换法，要一个一个查。

### 从拉格朗日到伽罗瓦

1799 年就有人发表了证明，说五次方程没有公式。可是拿一个具体的方程去问，例如${x^5-4x+2=0}$，那份证明答不上来。还缺什么？

线索早就有了。拉格朗日（Joseph-Louis Lagrange）1770 年起，逐个查三次、四次的解法。他看出它们都靠根的:term[置换]{id="math.abstract-algebra.permutation"}（permutation），同样的办法到五次就不灵。

1799 年的证明是鲁菲尼（Paolo Ruffini）的，很长，同时代的人大多没有被说服。里面确有漏洞，要紧的一处见第 7 题。

1824 年，阿贝尔（Niels Henrik Abel）自己出钱印了一份证明。为了省印费，压到只有六页。两年以后他又发表了详细的写法。

他们两个人证的，都是没有统一的公式。单独一个方程写不写得出，这样的证明不管。会不会每个方程各有各的写法？

补上这一块的是伽罗瓦（Évariste Galois）。他不问所有方程，只看眼前这一个方程的群。他的论文 1831 年被巴黎科学院退回，第二年他去世，1846 年才由刘维尔（Joseph Liouville）登出来。

这一节能够指着${x^5-4x+2}$说「就是它，写不出」，靠的是伽罗瓦的办法。

## 几何图像

:::anim{component="function-plot"}
range: { x: [-2, 2], y: [-6, 10] }
functions:
  - expr: "x^5 - 4x + c"
    label: |
      $y=x^5-4x+c$
  - expr: "0"
    label: |
      $y=0$
sliders:
  - name: c
    min: 0
    max: 5
    step: 1
    default: 2
    label: |
      常数项$c$
:::

拖动常数项$c$，曲线只是整条上下平移。$c$取 0 到 3，它都穿过横轴三次。

${c=3}$时右边两个交点快要碰头，图上像只碰了一下。算一算就知道没有碰上：$x$取 0.95 时，函数值约是$-0.026$，还在横轴下面。

可是${c=0}$时，方程拆成${x(x^2-2)(x^2+2)=0}$，根都写得出。${c=3}$时 1 是根，剩下一个四次方程，也都写得出。夹在中间的 1 和 2 却写不出。

${c=2}$就是讲解里的那个。${c=1}$时，模 2 以后它是${(x+1)(x^4+x^3+x^2+x+1)}$。

后一个因式在$\Z_2$里没有根。$\Z_2$上没有根的二次式只有${x^2+x+1}$，它的平方是${x^4+x^2+1}$，不是后一个因式。所以后一个因式拆不开。

原来的多项式要是拆得开，就只能拆出一次因式。可是$\pm1$都不是它的根，它没有有理根。所以它:term[不可约]{id="math.abstract-algebra.irreducible-polynomial"}，后两步和讲解一样。

$c$到 4，右边两个交点碰头以后消失了，只剩一个实根。这时不是实数的根有四个，取共轭复数一次换两对，讲解的办法用不上。用不上不等于写得出，要另外去查。

曲线大致看得出有几个实根，拿不准就算几个值。它看不出拆不拆得开。两样都查了，才能照讲解的办法定下:term[伽罗瓦群]{id="math.abstract-algebra.galois-group"}。

## 例题

### 例 1　表格软件为什么要猜

设一个矿，今天投进 6 亿元，一年后净收 10 亿元。第五年末矿采完了，要花 1 亿元把地复原。这笔投资的内部收益率（internal rate of return，IRR）是多少？

它是使各笔钱折成今天的价值以后恰好收支相抵的年利率$r$。照微软的说明，Excel 算它的办法是从一个猜的数出发，一次次修正，修正 20 次还不行就报错。为什么不用公式？

**为什么想到这么做**：一年后的钱折成今天的，要除以$1+r$。五年后的要除五次。令${x=\frac1{1+r}}$，就是一个五次方程。

**推导**：收支相抵，写出来是

$$
-6+10x-x^5=0,\qquad\text{即}\quad g(x)=x^5-10x+6=0.
$$

先看它写不写得出。素数取 2：10 和 6 都是偶数，6 不是 4 的倍数，所以$g$在$\Q$上:term[不可约]{id="math.abstract-algebra.irreducible-polynomial"}。

再数实根。

$$
g(-2)=-6,\quad g(0)=6,\quad g(1)=-3,\quad g(2)=18.
$$

符号变了三次，至少三个实根。$x^4$、$x^3$的系数又都是 0，五个根的平方和是 0，而 0 不是根。所以根不全是实数，恰有两个不是实数。

5 是素数，[所以:term[伽罗瓦群]{id="math.abstract-algebra.galois-group"}是$S_5$](lesson:math.abstract-algebra.quintic#thm-two-nonreal-roots)。$g$的根一个也写不出。${r=\frac1x-1}$，$r$写得出的话，$x$也就写得出。所以$r$也写不出。

小数照样算得出。0 和 1 之间的根是${x\approx0.60833}$，于是${r\approx0.644}$，年收益率约 64.4%。

另一个正根约是 1.5778，对应${r\approx-0.366}$。两个都让收支相抵。最后要倒贴一笔钱的项目，有时就会这样冒出不止一个收益率。微软的说明里也写着，这时只给出先找到的那个。

**这意味着什么**：软件去猜，不是偷懒。五年期的收益率，一般没有公式可套，只能逼近。逼近不难，几步就准到用不完的位数。

### 例 2　同样拆不开，却写得出

证明${h=x^5-5x^3+5x-3}$在$\Q$上:term[不可约]{id="math.abstract-algebra.irreducible-polynomial"}，并用根式写出它的五个根。

**为什么想到这么做**：解三次方程时，把$x$拆成两个数的和，展开以后中间的项自己消掉。这里${x^5-5x^3+5x}$的系数很特别，试${x=u+\frac1u}$，两个数的积正好是 1。

**推导**：先查不可约。把$x$换成$x+3$，常数项变成${h(3)=243-135+15-3=120}$，是 5 的倍数，不是 25 的倍数。

中间各项的系数呢？去掉 5 的倍数，$h$只剩${x^5-3}$。${(x+3)^5}$的中间各项系数也都是 5 的倍数。所以$h(x+3)$除了首项，系数都是 5 的倍数。

由:term[艾森斯坦判别法]{id="math.abstract-algebra.eisenstein-criterion"}，素数取 5，$h(x+3)$不可约，[$h$也就不可约](lesson:math.abstract-algebra.irreducibility#thm-substitution-irreducible)。

再代${x=u+\frac1u}$。逐项展开：

$$
\begin{aligned}
x^3&=\Bigl(u^3+\frac1{u^3}\Bigr)+3x,\\
x^5&=\Bigl(u^5+\frac1{u^5}\Bigr)+5\Bigl(u^3+\frac1{u^3}\Bigr)+10x.
\end{aligned}
$$

第二行减去第一行的 5 倍，$u^3$那一项消掉，剩下

$$
x^5-5x^3+5x=u^5+\frac1{u^5}.
$$

方程就成了${u^5+\frac1{u^5}=3}$。令${w=u^5}$，得${w^2-3w+1=0}$，两个根是$\frac{3\pm\sqrt5}2$，积是 1，互为倒数。所以

$$
x=\sqrt[5]{\frac{3+\sqrt5}2}+\sqrt[5]{\frac{3-\sqrt5}2}\approx2.0372.
$$

另外四个根呢？记${\eta=e^{2\pi i/5}}$，上面两个实的五次根分别是$u$和$\frac1u$。$u$换成$u\eta^k$，倒数换成$\frac{\eta^{-k}}u$，五次方都不变。所以五个根是

$$
u\eta^k+\frac{\eta^{-k}}u,\qquad k=0,1,2,3,4.
$$

它们各不相同。第$k$个根的实部是${\bigl(u+\frac1u\bigr)\cos(72^\circ k)}$，虚部是${\bigl(u-\frac1u\bigr)\sin(72^\circ k)}$。${u>1}$，两个系数都不是 0，所以不同的$k$给出不同的点。

**这意味着什么**：都是五次，都拆不开，它和${x^5-4x+2}$的结局却相反。这个方程只要开一次平方、一次五次方，再加上五次单位根。它的:term[伽罗瓦群]{id="math.abstract-algebra.galois-group"}因此:term[可解]{id="math.abstract-algebra.solvable-group"}，不会是有 120 个元素的$S_5$。

写不写得出，不能只看是几次方程，还要看根与根之间绑得紧不紧。这里五个根都由$u$和$\eta$两个数定下来，能做的换法就少了。

## 常见误区

- 「拆不开的五次方程，都写不出根。」${x^5-7}$和例 2 都:term[不可约]{id="math.abstract-algebra.irreducible-polynomial"}，根都写得出。不可约只保证换法够得着每个根，不保证换法多。
- 「恰有三个实根的五次方程，根都写不出。」还要不可约。${x^5-4x+3}$也恰有三个实根，1 是它的根，剩下的四次方程有公式。
- 「没有公式，所以根只能算个大概。」算$\sqrt2$的小数，也是在一个小区间里一步步逼近。五次方程的根照样办，要多少位有多少位，不比$\sqrt2$差。
- 「:term[群]{id="math.abstract-algebra.group"}越大，越不可解。」$A_5$只有 60 个元素，不可解。${x^{100}+x^{99}+\dots+x+1}$的群有 100 个元素，[同构于$\Z_{101}^\times$](lesson:math.abstract-algebra.galois-groups#thm-cyclotomic-prime-group)，能交换，当然可解。
