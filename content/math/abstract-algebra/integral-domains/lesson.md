---
id: math.abstract-algebra.integral-domains
title: |
  整环与域
goal: |
  会判断一个环是不是整环或域，证明有限整环都是域、$\Z_n$是域当且仅当$n$是素数，并求整环的特征。
prerequisites: [math.abstract-algebra.rings]
minutes: 96
summary: |
  整环里非零元素能约，域里还能除；有限整环都是域。
status: reviewed
---

## 这一节要回答的问题

有一种圆牌，每张印 8 个图案。随便翻开两张，恰好有一个图案相同，不多也不少。一副 55 张，任意两张都是这样。

这副牌可以用「除以 7 的余数」造出来。把 7 换成 6，照样再造一副，就乱了套。有的两张牌相同两个图案，有的两张一个相同的也没有。7 和 6 差在哪里？

## 讲解

### 两条直线交几次

先不管牌，来画直线。横坐标$x$、纵坐标$y$都取自$\Z_5$，一共有 25 个点。:term[剩余类]{id="math.abstract-algebra.residue-class"}（residue class）先省去方括号。

满足${y=3x}$的点有 5 个，把它们叫作一条直线。${y=x+2}$是另一条。

两条直线的公共点满足${3x=x+2}$，也就是${2x=2}$。两边乘 3，左边是${6x=x}$，右边是${6=1}$。所以${x=1}$，公共点只有$(1,3)$这一个。

坐标换成取自$\Z_6$，两条直线的式子一字不改，得到的还是${2x=2}$。这一回${x=1}$行，${x=4}$也行，因为${2\cdot4=8=2}$。两条直线交了两次，在$(1,3)$和$(4,0)$。

从${2x=2}$到${x=1}$，心里做的是「两边约掉 2」。把它写细一点，是${2(x-1)=0}$，所以${x-1=0}$。在$\Z_6$里，后一步不成立：${2\cdot3=0}$，$x-1$还可以是 3。

[环的定义](lesson:math.abstract-algebra.rings#def-zero-divisor)里，这样的 2 和 3 叫作:term[零因子]{id="math.abstract-algebra.zero-divisor"}（zero divisor）。$\Z_5$里没有它们，所以约得掉。没有零因子的地方，值得单独起个名字。

::anchor{id="def-integral-domain"}
设$D$是:term[交换环]{id="math.abstract-algebra.commutative-ring"}（commutative ring）。若${1\ne0}$，并且$D$的任意两个非零元素（可以相同）之积都不是$0$，就说$D$是:term[整环]{id="math.abstract-algebra.integral-domain"}（integral domain）。

读法：积是$0$，就必有一个因子是$0$。中学解方程，把左边分解成两个因式，再分别令它们等于$0$，靠的就是这句话。

为什么这样定义：解方程、约分、造分数，都离不开它。$\Z$是整环，实系数:term[多项式环]{id="math.abstract-algebra.polynomial-ring"}（polynomial ring）$\R[x]$也是，理由见[环的定义](lesson:math.abstract-algebra.rings)例 1。名字里的「整」来自整数。

边界情况：

- $\Z_6$不是，${[2][3]=[0]}$。
- $\Z_4$也不是，${[2][2]=[0]}$。两个因子可以是同一个元素。
- $\R\times\R$不是，$(1,0)(0,1)=(0,0)$。两个好端端的数系，直积起来就有了零因子。
- :term[零环]{id="math.abstract-algebra.zero-ring"}（zero ring）不是。它没有非零元素，后一条挑不出它的毛病，靠${1\ne0}$把它挡在外面。

::anchor{id="thm-subring-domain"}
**定理**　整环的:term[子环]{id="math.abstract-algebra.subring"}（subring）也是整环。

:::proof
**证明**：子环用的是同一套加法、乘法，同一个$0$和$1$。所以它也交换，也有${1\ne0}$。两个非零元素在大环里乘不出$0$，在小环里也乘不出。
:::

读法：小圈子里冒不出新的零因子。

::anchor{id="thm-domain-cancellation"}
**定理**　设$D$是整环，${a,b,c\in D}$，${a\ne0}$。若${ab=ac}$，则${b=c}$。

:::proof
**证明**：移项，${a(b-c)=0}$。${a\ne0}$，所以另一个因子是$0$，即${b=c}$。
:::

读法：两边同一个非零的因子，可以约掉。条件${a\ne0}$省不得，$0$乘什么都是$0$。

约掉$a$，并没有除以$a$。整数里由${2b=2c}$推得出${b=c}$，可$2$在整数里没有:term[逆元]{id="math.abstract-algebra.inverse-element"}（inverse element）。能约，还不等于能除。

### 每个非零元素都能除

有理数、实数里，除以非零的数总做得到。

::anchor{id="def-field"}
设$F$是:term[交换环]{id="math.abstract-algebra.commutative-ring"}。若${1\ne0}$，并且$F$的每个非零元素都是:term[可逆元]{id="math.abstract-algebra.unit"}（unit），就说$F$是:term[域]{id="math.abstract-algebra.field"}（field）。

读法：加、减、乘、除都做得成，只有$0$不能当除数。$a$除以非零的$b$，就是$ab^{-1}$。

例子：$\Q$、$\R$都是域。[复数](lesson:math.complex-analysis.complex-numbers)全体也是域，在复分析里讲。$\Z$不是，非零整数里只有$1$和$-1$可逆。

为什么要${1\ne0}$：:term[零环]{id="math.abstract-algebra.zero-ring"}没有非零元素，后一条自动成立。放它进来，「域里至少有$0$和$1$两个元素」就不对了。

为什么要乘法交换：不交换时，$ab^{-1}$和$b^{-1}a$可以不同，「除以」就说不清是哪一个。[环的定义](lesson:math.abstract-algebra.rings)第 5 题的四元数，非零元素个个可逆，乘法却不交换，所以不叫域。

::anchor{id="thm-field-is-domain"}
**定理**　域都是:term[整环]{id="math.abstract-algebra.integral-domain"}。

:::proof
**证明**：域是交换环，${1\ne0}$。它的非零元素都可逆，而[可逆元都不是零因子](lesson:math.abstract-algebra.rings#thm-unit-not-zero-divisor)。所以两个非零元素的积不是$0$。
:::

读法：能除，就能约。反过来不行，$\Z$是整环，却不是域。

域是整环，整环的:term[子环]{id="math.abstract-algebra.subring"}也是整环。所以要验一个:term[环]{id="math.abstract-algebra.ring"}（ring）是整环，常常只要看出它住在某个域里。

### 元素有限，除法白送

能约和能除，到底差多少？拿 3 去乘每个数，看看得数。

在$\Z_7$里，$0,1,2,3,4,5,6$依次变成

$$
0,\ 3,\ 6,\ 2,\ 5,\ 1,\ 4.
$$

3 可以约，所以七个得数两两不同。一共只有七个位子，七个不同的得数就把位子坐满了。1 也被坐到，坐在那里的是 5，${3\cdot5=1}$。

在$\Z$里，得数是$\dots,-3,0,3,6,\dots$，也两两不同。可位子有无穷多个，坐不满也不要紧，1 就空着。

差别只在位子有没有限。

::anchor{id="thm-finite-domain-field"}
**定理**　元素个数有限的:term[整环]{id="math.abstract-algebra.integral-domain"}都是:term[域]{id="math.abstract-algebra.field"}。

:::proof
**证明**：设整环$D$有$n$个元素，$a$是其中一个非零的。用$a$去乘每个元素。由整环里的约分，${ax=ay}$推出${x=y}$。所以$n$个得数两两不同。

$D$总共只有$n$个元素，这些得数就取遍了$D$。其中有一个是$1$，即有${b\in D}$使${ab=1}$。乘法交换，所以$a$可逆。
:::

读法：元素有限时，能约就能除。证明只说:term[逆元]{id="math.abstract-algebra.inverse-element"}一定在，没有说是哪一个。

边界情况：「有限」不能省，$\Z$就是反例。

$\Z_n$只有有限个元素，正好用上。

::anchor{id="thm-zn-field"}
**定理**　设$n$是正整数。下面三条要么都成立，要么都不成立：(1) $\Z_n$是整环；(2) $\Z_n$是域；(3) $n$是素数。

:::proof
**证明**：$\Z_n$是:term[交换环]{id="math.abstract-algebra.commutative-ring"}，有$n$个元素。有限整环是域，域是整环，所以 (1) 和 (2) 要么都对，要么都不对。下面看 (1) 和 (3)。

设$n$是素数，则${n\ge2}$，${[1]\ne[0]}$。若${[a][b]=[0]}$，就是$n$整除$ab$。由[欧几里得引理](lesson:math.abstract-algebra.divisibility#thm-euclid-lemma)（Euclid's lemma），$n$整除$a$或$b$。这就是说，两个类里有一个是$[0]$，所以$\Z_n$是整环。

设$n$不是素数。${n=1}$时$\Z_1$是:term[零环]{id="math.abstract-algebra.zero-ring"}，不是整环。

${n>1}$时，$n$写得成$rs$，两个因数都比 1 大，也都比它自己小。于是$[r]$、$[s]$都不是$[0]$。它们的积${[r][s]=[n]}$却是$[0]$，所以$\Z_n$不是整环。
:::

读法：除以素数的余数，加减乘除样样行。除以合数的余数，连约分都靠不住。7 和 6 就差在这里，那副牌见例 2。

线性方程组的消元，也只用到加、减、乘，和除以非零的数。所以系数取自任何一个域，消元都照样做。以后在[域扩张与代数元](lesson:math.abstract-algebra.field-extensions)里，就要这样换系数。

### 把除法补上

整数里不能除，就造出分数来补。随便挑一个:term[环]{id="math.abstract-algebra.ring"}，都能这样补吗？

拿$\Z_6$硬造试试，方括号照旧省去。还是写$\frac ab$，分母不许是$0$，交叉相乘相等就算同一个分数。

$\frac11$和$\frac33$是同一个，交叉相乘都得 3。$\frac33$和$\frac31$也是同一个，因为${3\cdot3=9=3\cdot1}$。这样传下去，$\frac11$和$\frac31$也该是同一个。可它们交叉相乘，一边是 1，一边是 3。

通分也做不下去：$\frac12+\frac13$的公分母是${2\cdot3=0}$。

两处都坏在:term[零因子]{id="math.abstract-algebra.zero-divisor"}上。前一处是 3 约不掉，后一处是两个非零的分母乘出了$0$。换成:term[整环]{id="math.abstract-algebra.integral-domain"}，这两处就都通了。

[用等价类构造有理数](lesson:math.logic-sets.rational-construction)把整数的有序对$(a,b)$当作$\frac ab$，这里照样做。

::anchor{id="thm-fraction-relation"}
**定理**　设$D$是整环。取$D$的元素的有序对$(a,b)$，要求${b\ne0}$。规定${(a,b)\sim(c,d)}$当且仅当${ad=bc}$。则$\sim$是等价关系（equivalence relation）。

:::proof
**证明**：由乘法交换，${ab=ba}$，所以${(a,b)\sim(a,b)}$。${ad=bc}$可以改写成${cb=da}$，所以两对前后对调，关系照样成立。

再看传递。设${(a,b)\sim(c,d)}$，${(c,d)\sim(e,f)}$。写成等式，就是${ad=bc}$，${cf=de}$。则

$$
(af)d=(ad)f=(bc)f=b(cf)=b(de)=(be)d.
$$

${d\ne0}$，在整环里可以约掉它，得${af=be}$，即${(a,b)\sim(e,f)}$。
:::

读法：$\Z_6$里传不下去的那一步，在整环里传得下去。有了等价关系，就能把同一个「分数」的各种写法合成一类。

::anchor{id="def-fraction-field"}
设$D$是整环，它的有序对$(a,b)$（${b\ne0}$）按「${(a,b)\sim(c,d)}$当且仅当${ad=bc}$」分成等价类，$(a,b)$的类记作$\frac ab$。规定${\frac ab+\frac cd=\frac{ad+bc}{bd}}$，${\frac ab\cdot\frac cd=\frac{ac}{bd}}$。这样得到的:term[域]{id="math.abstract-algebra.field"}叫作$D$的:term[分式域]{id="math.abstract-algebra.fraction-field"}（field of fractions）。

为什么这样定义：加法、乘法就是中学的通分和分子乘分子、分母乘分母。$\Z$的分式域就是$\Q$。$\R[x]$的分式域由有理式（rational function）组成，如$\frac{x+1}{x^2-2}$。

说它是域，还欠着证明。

::anchor{id="thm-fraction-field"}
**定理**　设$D$是整环。(1) 上面规定的加法、乘法与代表元的选取无关，全体$\frac ab$在它们之下是域；(2) 把$a$送到$\frac a1$，不同的元素送到不同的元素，和送到和，积送到积，$1$送到$1$；(3) 每个$\frac ab$都等于$\frac a1$除以$\frac b1$。

:::proof
**证明**：先看规定有没有意义。两个分母都不是$0$，$D$是整环，所以${bd\ne0}$。右边的分母合要求。

再看换代表元。设${\frac ab=\frac{a'}{b'}}$，${\frac cd=\frac{c'}{d'}}$。写成等式，就是${ab'=ba'}$，${cd'=dc'}$。则

$$
\begin{aligned}
(ad+bc)(b'd')&=(ab')(dd')+(cd')(bb')\\
&=(ba')(dd')+(dc')(bb')\\
&=(bd)(a'd'+b'c'),
\end{aligned}
$$

$$
(ac)(b'd')=(ab')(cd')=(ba')(dc')=(bd)(a'c').
$$

所以和、积都不变，两种运算是:term[良定义]{id="math.abstract-algebra.well-defined"}（well-defined）的。

:term[交换环]{id="math.abstract-algebra.commutative-ring"}的公理，照中学分数的算法一算就有。$1$是$\frac11$。两种交换律和乘法的结合律，由$D$的得到。零元素是$\frac01$，$\frac ab$的相反元素是$\frac{-a}b$，因为

$$
\frac ab+\frac01=\frac{a\cdot1+b\cdot0}{b\cdot1}=\frac ab,\qquad
\frac ab+\frac{-a}b=\frac{ab-ba}{bb}=\frac0{bb}=\frac01.
$$

三个分数相加，不论先加哪两个，都得

$$
\frac{adf+bcf+bde}{bdf}.
$$

分配律要约一次分。${k\ne0}$时${\frac{ka}{kb}=\frac ab}$，因为${(ka)b=(kb)a}$。所以

$$
\frac ab\cdot\frac cd+\frac ab\cdot\frac ef=\frac{b\cdot a(cf+de)}{b\cdot bdf}=\frac{a(cf+de)}{bdf}=\frac ab\Bigl(\frac cd+\frac ef\Bigr).
$$

乘法交换，另一条分配律跟着成立。

最后看除法。${\frac ab=\frac01}$就是${a\cdot1=b\cdot0}$，即${a=0}$。$D$里${1\ne0}$，所以${\frac11\ne\frac01}$。设${\frac ab\ne\frac01}$，则${a\ne0}$，$\frac ba$有意义，

$$
\frac ab\cdot\frac ba=\frac{ab}{ba}=\frac11.
$$

每个非零元素都可逆，所以是域。(1) 证完。

(2) ${\frac a1=\frac c1}$就是${a=c}$，所以不同的元素送到不同的元素。又${\frac a1+\frac c1=\frac{a+c}1}$，${\frac a1\cdot\frac c1=\frac{ac}1}$。

(3) $\frac b1$的:term[逆元]{id="math.abstract-algebra.inverse-element"}是$\frac1b$，${\frac a1\cdot\frac1b=\frac ab}$。
:::

读法：把$a$和$\frac a1$看成一个，$D$就住进了一个域，成了它的:term[子环]{id="math.abstract-algebra.subring"}。以前做不成的除法，在外面都做得成。

「两个非零元素之积不是$0$」用了几次？传递性里约掉$d$要它，${bd\ne0}$也要它。这正是「用等价类构造有理数」第 8 题问过的：数系得满足什么，才照样造得出分数。

反过来，有零因子的环，怎样也住不进域，因为域的子环都是整环。

边界情况：$D$本来就是域时，造不出新东西。${\frac ab=\frac{ab^{-1}}1}$，每个分数都已经在$D$里。

$D$已经是某个域$K$的子环时，也不必另造。在$K$里，${ad=bc}$和${ab^{-1}=cd^{-1}}$是一回事。所以$\frac ab$可以看成$K$的元素$ab^{-1}$，加法、乘法也对得上。

$K$的子环如果含有$D$，自己又是域，就少不了这些$ab^{-1}$。所以$D$的分式域，是这样的子环里最小的一个。

### 把 1 一直加下去

除法补齐了。可是加减乘除都做得成的两个数系，照样会大不一样。把$1$一直加下去，就看得出一处。

在$\Q$里，从$1$起一个一个加，越加越大，回不到$0$。在$\Z_7$里，加到第七个$[1]$就是$[0]$。照这一点，各种数系分成了两边。

::anchor{id="def-characteristic"}
设$R$是:term[环]{id="math.abstract-algebra.ring"}，$n$个$1$相加的和记作$n\cdot1$。若有正整数$n$使${n\cdot1=0}$，其中最小的$n$叫作$R$的:term[特征]{id="math.abstract-algebra.characteristic"}（characteristic）；若没有这样的$n$，就说$R$的特征是$0$。特征记作$\operatorname{char}R$。

例子：整数、有理数、实数的特征都是$0$。$\Z_n$的特征是$n$。特征是$1$就是${1=0}$，只有:term[零环]{id="math.abstract-algebra.zero-ring"}这样。

为什么只看单位元就够了：由分配律，$n$个$a$的和就是$(n\cdot1)a$。特征是${n>0}$时，它是$0$。所以每个元素连加$n$个，都得$0$。

为什么没有时写$0$：这样有一句话总是对的。对正整数$m$，${m\cdot1=0}$当且仅当$m$是特征的倍数。

特征是$0$时，两边都不成立。特征是${n>0}$时，写${m=qn+r}$，余数${0\le r<n}$。每满$n$个$1$就归零，所以${m\cdot1=r\cdot1}$。余数比$n$小，不足以归零，除非${r=0}$。

::anchor{id="thm-characteristic"}
**定理**　:term[整环]{id="math.abstract-algebra.integral-domain"}的特征是$0$或素数。

:::proof
**证明**：设整环$D$的特征是${n>0}$。$D$里${1\ne0}$，所以${n\ne1}$。

假设$n$是合数，写成${n=rs}$，两个因数都比$n$小。用分配律把两个和的积拆开，得到$rs$个$1$：

$$
(r\cdot1)(s\cdot1)=(rs)\cdot1=0.
$$

$D$是整环，所以${r\cdot1=0}$或${s\cdot1=0}$。可是$n$已经是最小的，矛盾。所以$n$是素数。
:::

读法：整环里一个个加$1$，要么永远回不到$0$，要么第一次回到$0$恰好用了素数个。:term[域]{id="math.abstract-algebra.field"}是整环，当然也这样。

元素有限的环，特征不会是$0$。把$1$一直加下去，得到的和里总有两个相同，相减就得$0$。所以:term[有限域]{id="math.abstract-algebra.finite-field"}（finite field）的特征总是素数。

边界情况：反过来不对。${\Z_2\times\Z_2}$的特征是$2$，它却有:term[零因子]{id="math.abstract-algebra.zero-divisor"}。

### 初学者的错，有时是对的

刚学代数的人爱写${(a+b)^2=a^2+b^2}$。在:term[特征]{id="math.abstract-algebra.characteristic"}是 2 的:term[交换环]{id="math.abstract-algebra.commutative-ring"}里，这真的对：中间那项是$2ab$，两个$ab$相加就是$0$。

换成 5 次方，系数是 1、5、10、10、5、1。中间四个都是 5 的倍数，特征是 5 时全都消失。换成 4 次方，系数是 1、4、6、4、1。6 不是 4 的倍数，消不掉。

这些系数是数出来的。从$n$样东西里挑出$k$样，挑法的个数叫作:term[组合数]{id="math.probability.binomial-coefficient"}（binomial coefficient），记作$\binom nk$，见[排列与组合](lesson:math.probability.counting#def-binomial-coefficient)。把 5 个括号乘开，恰有 2 个括号挑$b$的挑法有${\binom52=10}$种，这就是第三个系数。

::anchor{id="thm-binomial-prime"}
**定理**　设$p$是素数，${1\le k\le p-1}$。则$p$整除组合数$\binom pk$。

:::proof
**证明**：组合数是整数，满足

$$
k!\,(p-k)!\binom pk=p!.
$$

$p$整除右边，也就整除左边。左边的两个阶乘，都由小于$p$的正整数乘成，每个因子都不是$p$的倍数。反复用[欧几里得引理](lesson:math.abstract-algebra.divisibility#thm-euclid-lemma)，$p$只能整除$\binom pk$。
:::

读法：把$p$次方展开，除了头尾两项，系数都是$p$的倍数。

::anchor{id="thm-freshman-dream"}
**定理**　设交换环$R$的特征是素数$p$。则对所有${a,b\in R}$，${(a+b)^p=a^p+b^p}$。

:::proof
**证明**：[二项式定理](lesson:math.probability.binomial-theorem#thm-binomial)（binomial theorem）的证明只用到结合律、分配律和${ab=ba}$。把$p$个括号乘开，就是在每个括号里挑$a$或$b$。恰有$k$个括号挑$b$的，有$\binom pk$种挑法。它们的积都是$a^{p-k}b^k$。

这在任何交换环里都对，所以

$$
(a+b)^p=\sum_{k=0}^p\binom pk\,a^{p-k}b^k,
$$

这里前面的系数，表示同一个元素有多少个加在一起。

${1\le k\le p-1}$时，$p$整除$\binom pk$。特征是$p$，同一个元素连加$p$个就得$0$，连加它的倍数个也一样。所以中间各项都是$0$。剩下头尾两项，就是${a^p+b^p}$。
:::

读法：在特征$p$的世界里，$p$次方不但保持乘法，也保持加法。接着再做一次$p$次方，仍然保持。所以对正整数$m$，${(a+b)^{p^m}=a^{p^m}+b^{p^m}}$。

两个条件都不能省：

- 特征要是素数。在$\Z_4$里，${([1]+[1])^4=[16]=[0]}$，${[1]^4+[1]^4=[2]}$。
- 乘法要交换。取$\Z_2$上的二阶矩阵${P=\begin{pmatrix}0&1\\0&0\end{pmatrix}}$，${Q=\begin{pmatrix}0&0\\1&0\end{pmatrix}}$。$P^2$、$Q^2$都是零矩阵，$(P+Q)^2$却是单位矩阵。

用到$\Z_p$上，每个类都是若干个$[1]$相加。$p$次方保持加法，$[1]$自乘又还是$[1]$。所以每个类的$p$次方都是它自己。这就是:term[费马小定理]{id="math.abstract-algebra.fermat-little-theorem"}（Fermat's little theorem）的一种写法。

1736 年，欧拉（Leonhard Euler）写出它的第一个公开证明，底数也是这样一个一个往上加的。

### 配对相消

把 1 到 6 乘起来，得 720。${720=7\times102+6}$，除以 7 余 6。把 1 到 10 乘起来，得 3628800，除以 11 余 10。余数都是能剩下的最大的那个。

在$\Z_7$里看看里面发生了什么。${2\cdot4=1}$，${3\cdot5=1}$，这四个数两两抵消。没有伴的是 1 和 6，乘起来是 6，也就是$-1$。

::anchor{id="thm-wilson"}
**定理（:term[威尔逊定理]{id="math.abstract-algebra.wilson-theorem"}，Wilson's theorem）**　设$p$是素数，则${(p-1)!\equiv-1\pmod p}$。反过来，设整数${n\ge2}$，若${(n-1)!\equiv-1\pmod n}$，则$n$是素数。

:::proof
**证明**：先证前一半。$\Z_p$是:term[域]{id="math.abstract-algebra.field"}，所以$[1],[2],\dots,[p-1]$个个可逆，:term[逆元]{id="math.abstract-algebra.inverse-element"}也都在它们当中。把每个类和它的逆元配成一对，积是$[1]$。

配不成对的，是逆元等于自己的类，也就是${[x]^2=[1]}$的解。移项分解，得

$$
[x-1][x+1]=[0].
$$

$\Z_p$是:term[整环]{id="math.abstract-algebra.integral-domain"}，所以${[x]=[1]}$或${[x]=[-1]}$。

${p=2}$时，${1!=1\equiv-1\pmod2}$，对。$p$是奇素数时，$[1]$和$[-1]$是两个不同的类。其余的类两两配对，积是$[1]$。所以全部乘起来是$[1][-1]=[-1]$。

再证反过来的一半。假如$n$有因数$d$，${1<d<n}$。那么$d$是连乘里的一个因子，整除$(n-1)!$。

$n$整除${(n-1)!+1}$，$d$也就整除它。两数相减，$d$整除$1$，矛盾。所以$n$是素数。
:::

读法：把比$p$小的正整数连乘起来，除以$p$余${p-1}$。大于 1 的整数里，只有素数是这样。

所以它能用来检验素数。只是要乘将近$n$次，数一大就太慢了。

1770 年，沃林（Edward Waring）在书里公布了这条定理，说是学生威尔逊（John Wilson）发现的，两人都没有证明。沃林说，证明想必很难，因为没有一个记号能表示素数。第二年，拉格朗日（Joseph-Louis Lagrange）给出了证明。

高斯（Carl Friedrich Gauss）后来评论，这样的真理该从概念里去取，不该从记号里去取。上面的证明里没有素数的公式，只有「配对」这一个想法。

## 几何图像

![左右两个点阵。左边写着除以 5 的余数，横纵坐标都是 0 到 4；右边写着除以 6 的余数，横纵坐标都是 0 到 5。实心圆是 y = 3x，空心方块是 y = x + 2。左边两样叠在一起的只有横坐标 1、纵坐标 3 的一点；右边有两点，一个横坐标 1、纵坐标 3，一个横坐标 4、纵坐标 0](two-lines.svg)

同样两条直线，左边在$\Z_5$里画，右边在$\Z_6$里画。圆点和方块叠在一起的地方是公共点。左边恰好一个，右边有两个，横坐标相差 3。

右边的圆点还只落在两行上，高度只有 0 和 3。3 是$\Z_6$的:term[零因子]{id="math.abstract-algebra.zero-divisor"}，乘 3 会让不同的$x$撞在同一个高度。左边的圆点每行一个，撞不到。

## 例题

### 例 1　地砖和分母有理化

有一种常见的铺地样式：八角砖（正八边形）一块挨一块，空出来的小方格补上小方砖。砖的边长都是 1。

(1) 每块八角砖配一块小方砖。小方砖占地面的几分之几？写成$a+b\sqrt2$，$a$、$b$是有理数。

(2) 证明${F=\{a+b\sqrt2:a,b\in\Q\}}$是:term[域]{id="math.abstract-algebra.field"}。

(3) 把系数限制成整数，记${D=\{a+b\sqrt2:a,b\in\Z\}}$。它是不是:term[整环]{id="math.abstract-algebra.integral-domain"}？是不是域？拿$3+2\sqrt2$和$3+\sqrt2$试一试。

**为什么想到这么做**：(1) 求比值要除以带$\sqrt2$的数。中学的办法是「分母有理化」，上下同乘一个数，把分母里的根号消掉。换成这一节的话，就是在$F$里求:term[逆元]{id="math.abstract-algebra.inverse-element"}。所以 (2) 照着 (1) 做一般的就行。

**推导**：(1) 把八角砖的四个缺角补齐，成为大正方形。每个缺角是斜边为 1 的等腰直角三角形，四个拼起来正好是一块小方砖。

大正方形的边长是$1+\sqrt2$。所以一块八角砖加一块小方砖，面积是

$$
(1+\sqrt2)^2=3+2\sqrt2.
$$

小方砖的面积是 1，占的比例是

$$
\frac1{3+2\sqrt2}=\frac{3-2\sqrt2}{(3+2\sqrt2)(3-2\sqrt2)}=\frac{3-2\sqrt2}{9-8}=3-2\sqrt2.
$$

它约是 0.17，差不多六分之一。

(2) 先看$F$是$\R$的:term[子环]{id="math.abstract-algebra.subring"}。$1$在里面，两个元素的差在里面，积也在：

$$
(a+b\sqrt2)(c+d\sqrt2)=(ac+2bd)+(ad+bc)\sqrt2.
$$

$\R$是:term[交换环]{id="math.abstract-algebra.commutative-ring"}，${1\ne0}$，$F$也就这样。只剩可逆要查。设$a+b\sqrt2$不是 0，则$a$、$b$不全是 0。这时${a^2-2b^2\ne0}$，理由如下。

${b=0}$时，它是$a^2$，不是 0。${b\ne0}$时，假如它是 0，$\sqrt2$就等于$\frac ab$的绝对值，成了有理数。可[$\sqrt2$不是有理数](lesson:math.logic-sets.proof-methods#thm-sqrt2)，矛盾。于是

$$
\frac1{a+b\sqrt2}=\frac a{a^2-2b^2}-\frac b{a^2-2b^2}\sqrt2,
$$

两个系数都是有理数，逆元在$F$里。所以$F$是域。

(3) $D$同样对减法、乘法封闭，含有 1，也是$\R$的子环。域的子环都是整环，所以$D$是整环。

$3+2\sqrt2$的逆元是$3-2\sqrt2$，系数是整数，它在$D$里可逆。$3+\sqrt2$就不行，它在$\R$里的逆元是

$$
\frac{3-\sqrt2}7=\frac37-\frac17\sqrt2.
$$

$a+b\sqrt2$的写法只有一种，不然$\sqrt2$又成了有理数。这里的系数不是整数，逆元不在$D$里。所以$D$不是域。

**这意味着什么**：分母有理化不是书写上的讲究。它说的是，由有理数和$\sqrt2$组成的数，怎样加减乘除都走不出$F$。系数限制成整数，就只剩能约，不一定能除。

$F$里的数通分以后，都是$D$的一个元素除以一个正整数。所以$D$的:term[分式域]{id="math.abstract-algebra.fraction-field"}就是$F$。

### 例 2　任意两张恰好一个相同

开头的牌市面上叫 Dobble，也叫 Spot It!。1976 年，法国的科特罗（Jacques Cottereau）做过一套画昆虫的，31 张，每张 6 个。2008 年，布朗肖（Denis Blanchot）见到其中几张，把它做成了今天的样子。

(1) 用$\Z_7$造一副：57 个图案，57 张牌，每张 8 个图案，任意两张恰好有一个相同。

(2) 把$\Z_7$换成$\Z_6$，照样造，坏在哪里？

(3) 市面上的一副只有 55 张。它和 (1) 是同一种结构，只是少了两张。把图案数一遍：有一个图案出现 6 次，有 14 个各出现 7 次，其余的各出现 8 次。缺的两张牌上画着什么？

**为什么想到这么做**：平面上两条不平行的直线，恰好交于一点。把点当图案、直线当牌，这句话就是「两张牌恰好一个相同」。麻烦的是平行线。那就给每个方向添一个图案，让平行的直线在那里相交。

**推导**：(1) 点$(x,y)$的坐标取自$\Z_7$，有 49 个。非竖直的直线${y=mx+b}$有 49 条，斜率$m$有 7 种。竖直线${x=c}$有 7 条。7 种斜率加上竖直，一共 8 个方向。

- 图案：49 个点，加 8 个方向，共 57 个。
- 牌：每条直线一张，画它的 7 个点和它的方向，共${49+7=56}$张。再加一张，画全部 8 个方向。

逐对来查。两条直线斜率相同、$b$不同时，没有公共点，相同的只有方向。

斜率$m$、$m'$不同时，方向不同，公共点满足

$$
(m-m')x=b'-b.
$$

${m-m'}$不是 0，$\Z_7$是:term[域]{id="math.abstract-algebra.field"}，所以它可逆。于是$x$恰有一个，$y$跟着定。

竖直线${x=c}$和${y=mx+b}$恰好交于一点，两条竖直线只有方向相同。最后那张和每条直线，相同的恰好是那条直线的方向。所以任意两张都恰好有一个图案相同。

(2) 坏在$m-m'$不一定可逆。在$\Z_6$里，前面画过的${y=3x}$和${y=x+2}$有两个公共点，两张牌就有两个图案相同。

再看${y=3x}$和${y=x+1}$，要解${2x=1}$。左边总是 0、2、4 之一，一个解也没有。两个方向又不同，所以两张牌一个相同的也没有。

(3) 完整的 57 张里，每个图案都出现 8 次。一个点有 7 种斜率的直线各一条经过，加一条竖直线，共 8 张。一个方向有 7 条直线，加上最后那张，也是 8 张。

缺的两张恰好有一个相同的图案，它少了 2 次，就是出现 6 次的那个。两张上另外各有 7 个图案，各少 1 次，共 14 个，就是出现 7 次的那些。

还要把这 14 个分到两张牌上。在完整的一副里，任意两个图案恰好一起出现在一张牌上。

理由和 (1) 差不多。两个点横坐标不同时，除以横坐标之差，斜率就定了。横坐标相同时，只有竖直线。点和方向定出一条直线，两个方向只在最后那张上碰头。

所以从 14 个里任取两个，到剩下的 55 张里去找。找不到同时画着它们的牌，它们就一起画在缺的某一张上。找得到，就分属缺的两张。

**这意味着什么**：玩牌的人看到的「恰好一个」，就是一次方程恰好有一个解。这靠的是非零元素都可逆。规矩严到丢了两张牌，还能凭剩下的把它们画回来。

## 常见误区

- 「:term[特征]{id="math.abstract-algebra.characteristic"}是素数$p$的:term[环]{id="math.abstract-algebra.ring"}就是$\Z_p$。」不对：${\Z_p\times\Z_p}$的特征也是$p$，有$p^2$个元素。特征只管$1$加多少次回到$0$，不管一共有多少元素。
- 「特征是素数的:term[域]{id="math.abstract-algebra.field"}，元素只有有限个。」不对。以后在[多项式环与带余除法](lesson:math.abstract-algebra.polynomial-rings)里会看到，系数取自$\Z_p$的多项式组成:term[整环]{id="math.abstract-algebra.integral-domain"}。它的:term[分式域]{id="math.abstract-algebra.fraction-field"}特征是$p$，元素有无穷多个。
- 「$\Z_4$不是域，所以没有恰好 4 个元素的域。」不对：$\Z_4$只是 4 个元素的环里的一个。4 个元素的域是有的，见[有限域](lesson:math.abstract-algebra.finite-fields)。
