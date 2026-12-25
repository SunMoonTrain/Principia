---
id: math.abstract-algebra.irreducibility
title: |
  不可约多项式
goal: |
  会用高斯引理、艾森斯坦判别法和模素数降次判断多项式在$\Q$上不可约，并由不可约多项式造出域。
prerequisites: [math.abstract-algebra.unique-factorization]
minutes: 100
summary: |
  $F$是域，非常数的$f$不可约，当且仅当$F[x]/(f)$是域。
status: reviewed
---

## 这一节要回答的问题

$x^4+4$看着拆不开，其实拆得开，见[刘维尔定理与代数基本定理](lesson:math.complex-analysis.liouville)例 2。把 4 换成 1，还拆得开吗？

先不管整数，只管余数。系数除以 3、除以 5、除以 7，$x^4+1$都拆得开：

$$
\begin{aligned}
\Z_3:&\quad (x^2+x+2)(x^2+2x+2),\\
\Z_5:&\quad (x^2+2)(x^2+3),\\
\Z_7:&\quad (x^2+3x+1)(x^2+4x+1).
\end{aligned}
$$

可以证明，换哪个素数都一样，它总拆得开，道理在第 5 题。可是一回到有理数，它偏偏拆不开。

试了许多种拆法都不成，不算证明，拆法有无穷多种。凭什么敢说一个多项式拆不开？

## 讲解

### 先说在哪里拆

整数里的「拆不开」，在[唯一分解整环](lesson:math.abstract-algebra.unique-factorization#def-irreducible-element)里搬到了一般的:term[整环]{id="math.abstract-algebra.integral-domain"}（integral domain）。现在把它用到多项式上。

::anchor{id="def-irreducible-polynomial"}
设$F$是:term[域]{id="math.abstract-algebra.field"}（field），${f\in F[x]}$不是$0$，:term[次数]{id="math.abstract-algebra.polynomial-degree"}（degree）不小于 1。若$f$写不成$F[x]$里两个次数都比它低的多项式之积，就说$f$在$F$上不可约，叫它$F$上的:term[不可约多项式]{id="math.abstract-algebra.irreducible-polynomial"}（irreducible polynomial）。写得成，就说$f$在$F$上可约（reducible）。

读法：只提出一个常数，不算拆。${2x+6=2(x+3)}$，后一个因子的次数没有变低。

为什么这样定义：$F[x]$的:term[可逆元]{id="math.abstract-algebra.unit"}（unit）恰是非零常数，提出常数就是白拆。所以$F$上的不可约多项式，正是$F[x]$的:term[不可约元]{id="math.abstract-algebra.irreducible-element"}（irreducible element）。

[$F[x]$是唯一分解整环](lesson:math.abstract-algebra.unique-factorization#thm-polynomial-ufd)。于是次数不小于 1 的多项式，总能拆成不可约多项式之积。不计次序和常数倍，拆法只有一种。

边界情况：

- 一次多项式总是不可约的。
- 非零常数既不叫可约，也不叫不可约，和 1 既不是素数也不是合数一个道理。

「在$F$上」三个字不能省。拿$x^4-4$来看：

$$
\begin{aligned}
\Q:&\quad (x^2-2)(x^2+2),\\
\R:&\quad (x-\sqrt2)(x+\sqrt2)(x^2+2),\\
\C:&\quad (x-\sqrt2)(x+\sqrt2)(x-i\sqrt2)(x+i\sqrt2).
\end{aligned}
$$

三行都拆到了底。系数的范围一放宽，原来的拆法照样能用，还可能添出新的。所以在大的域上不可约，在小的域上也就不可约，反过来不行。

$\R$上的不可约多项式很少，只有一次的，和判别式小于 0 的二次的。[有理函数的积分](lesson:math.calculus.partial-fractions)里「不可约的二次因式」，说的就是后一种。

这靠的是:term[代数基本定理]{id="math.complex-analysis.fundamental-theorem-of-algebra"}（fundamental theorem of algebra），这里不证，后面也不用。换到$\Q$，事情热闹得多。

### 次数低的时候，找根就行

[素理想、极大理想与域](lesson:math.abstract-algebra.maximal-ideals)里给有理数添过一个$\alpha$，规定${\alpha^3=\alpha+1}$。这等于把${x^3-x-1}$看成 0。它在$\Q$上拆得开吗？

三次拆成两个更低的，只能是一次乘二次。一次因式带来一个根。所以只要看它有没有有理根。

::anchor{id="thm-low-degree"}
**定理**　设$F$是:term[域]{id="math.abstract-algebra.field"}，${f\in F[x]}$的:term[次数]{id="math.abstract-algebra.polynomial-degree"}是 2 或 3。则$f$在$F$上不可约，当且仅当$f$在$F$里没有根。

:::proof
**证明**：设$f$有根${a\in F}$。由[根与一次因式](lesson:math.abstract-algebra.polynomial-rings#thm-root-factor)，${f=(x-a)h}$。两个因子的次数是 1，和$\deg f$减 1，都比$f$低，所以$f$可约。

反过来，设${f=gh}$，两个次数都比$f$低。它们加起来是 2 或 3，又都不是 0，所以其中有一个是 1。设它是$ax+b$，这里${a\ne0}$。在域里除得了$a$，$-\frac ba$就是$f$的根。
:::

读法：次数低，想拆就得拆出一个一次的，一次的就是一个根。

次数到 4 就不行了。$x^4+4$没有有理根，却是两个二次式的积。

系数取自$\Z_p$时，根逐个代就找得全。$\Q$里有无穷多个数，怎样代？先假设${x^3-x-1}$有有理根，写成最简分数$\frac uv$，${v>0}$。代进去，两边乘$v^3$：

$$
u^3=uv^2+v^3=v^2(u+v).
$$

所以$v$整除$u^3$。$u$、$v$没有公共的素因数，$v$只能是 1。

这时${u(u^2-1)=1}$，$u$整除 1。候选只剩下$\pm1$，代进去都不对。它在$\Q$上不可约。

::anchor{id="thm-rational-root"}
**定理**　设${f=a_nx^n+\dots+a_1x+a_0}$，系数都是整数，${n\ge1}$，${a_n\ne0}$。若最简分数$\frac uv$是$f$的根（$u$、$v$是:term[互素]{id="math.abstract-algebra.coprime"}（coprime）的整数，${v\ne0}$），则$u$整除$a_0$，$v$整除$a_n$。特别地，${a_n=\pm1}$时，有理根都是整数。

:::proof
**证明**：把$\frac uv$代进去，两边乘$v^n$：

$$
a_nu^n+a_{n-1}u^{n-1}v+\dots+a_1uv^{n-1}+a_0v^n=0.
$$

除了第一项，各项都是$v$的倍数，所以$v$整除$a_nu^n$。两个数互素，由[欧几里得引理](lesson:math.abstract-algebra.divisibility#thm-euclid-lemma)，可以把$u$一个个约掉，得$v$整除$a_n$。

除了最后一项，各项都是$u$的倍数。同样的道理，$u$整除$a_0$。
:::

读法：分子管尾巴，分母管头。${a_0\ne0}$时，候选只有有限个，逐个代就行。

边界情况：${a_0=0}$时，每个$u$都整除$0$，头一条等于没说。这时先提出$x$，再看剩下的。

### 分母能不能都赶走

四次以上，没有根也可能拆。要排除二次乘二次，麻烦就大了：因子的系数可以是任何分数，候选无穷多。

要是只许用整数，就好办得多。先看一个例子：

$$
6x^2-x-2=\bigl(\tfrac32x-1\bigr)(4x+2)=(3x-2)(2x+1).
$$

前一种拆法带分数。从后一个因子里提出 2，给前一个，分数就没有了。这是碰巧吗？

看看挪的是什么。${\frac32x-1=\frac12(3x-2)}$，${4x+2=2(2x+1)}$。每个因子都分成两半，一半是常数，另一半的系数再也没有公因数。

::anchor{id="def-primitive-polynomial"}
设$f$是非零的整系数多项式。若没有素数整除它的全部系数，就说$f$是:term[本原多项式]{id="math.abstract-algebra.primitive-polynomial"}（primitive polynomial）。

读法：各项系数的:term[最大公因数]{id="math.abstract-algebra.gcd"}（greatest common divisor）是 1。${6x^2-x-2}$是本原的，${4x+2}$不是。

为什么这样定义：把能提的整数都提走，剩下的才是真正要拆的。边界情况：:term[首一]{id="math.abstract-algebra.monic-polynomial"}（monic）的整系数多项式都是本原的，因为首项系数 1 没有素因数。常数里，本原的只有$\pm1$。

::anchor{id="thm-primitive-part"}
**引理**　设${g\in\Q[x]}$不是$0$。则恰有一个正有理数$c$和一个本原多项式$g^*$，使${g=cg^*}$。并且$g$的系数都是整数，当且仅当$c$是整数。

:::proof
**证明**：取正整数$b$，使$bg$的系数都是整数。设这些系数的最大公因数是$a$，提出来，${bg=ag^*}$，$g^*$本原。取${c=\frac ab}$。

再看只有一种写法。设${cg^*=dh^*}$，$c$、$d$都是正的，两个多项式都本原。把$\frac cd$写成最简分数$\frac st$，则${sg^*=th^*}$。

右边的系数都是$t$的倍数，左边的也就都是。$s$与$t$:term[互素]{id="math.abstract-algebra.coprime"}。所以去掉$s$，剩下的系数仍旧都是$t$的倍数。$g^*$本原，${t=1}$。

同样${s=1}$。于是${c=d}$，${g^*=h^*}$。

$c$是整数时，$g$的系数当然是整数。反过来，$g$的系数都是整数时，前面的$b$可以取 1，于是${c=a}$是整数。
:::

读法：每个非零的有理系数多项式，都是一个正有理数乘一个本原多项式。这样的写法只有一种。

动手试一次。$\frac{10}3x-\frac52$和$\frac{12}5x+\frac{18}5$的系数全是分数，乘起来却是${8x^2+6x-9}$，一个分数也没有。先自己把两个各写成$cg^*$，再往下看。

$$
\tfrac{10}3x-\tfrac52=\tfrac56\,(4x-3),\qquad
\tfrac{12}5x+\tfrac{18}5=\tfrac65\,(2x+3).
$$

两个常数一乘，恰好是 1，分数都抵消了。剩下${(4x-3)(2x+3)}$，系数全是整数。

这不是巧合，只要一件事靠得住：两个本原多项式乘起来，系数不会又冒出公因数。这里 8、6、9 确实没有。这样积里提得出的常数，就全在那两个常数里。

会不会有时候冒出来呢？假如冒出了素数$p$，积的系数就全是$p$的倍数。把系数都换成除以$p$的余数来看，两个不是 0 的多项式，乘出了 0。

::anchor{id="def-reduction-mod-p"}
设$p$是素数，$f$是整系数多项式。把$f$的每个系数换成它模$p$的:term[剩余类]{id="math.abstract-algebra.residue-class"}（residue class），得到$\Z_p[x]$里的多项式$\bar f$，叫作$f$模$p$的约化（reduction modulo $p$）。

读法：每个系数只留余数。例如${6x^2-x-2}$模 2 是$x$，模 3 是${2x+1}$。首项系数是$p$的倍数时，:term[次数]{id="math.abstract-algebra.polynomial-degree"}会掉下来。${\bar f=0}$，恰好是说$p$整除$f$的每个系数。

::anchor{id="thm-reduction-hom"}
**引理**　设$p$是素数，$f$、$g$是整系数多项式。则${\overline{f+g}=\bar f+\bar g}$，${\overline{fg}=\bar f\,\bar g}$。

:::proof
**证明**：和、积的系数，由原来的系数相加、相乘得到。先算再取余数，和先取余数再算，结果一样。
:::

读法：整数里的等式，取了余数还是等式。

::anchor{id="thm-gauss-lemma"}
**定理（:term[高斯引理]{id="math.abstract-algebra.gauss-lemma"}，Gauss's lemma）**　两个本原多项式之积，还是本原多项式。

:::proof
**证明**：设$g$、$h$本原。假如$gh$不本原，就有素数$p$整除它的全部系数，于是${\bar g\,\bar h=\overline{gh}=0}$。

[$\Z_p[x]$是整环](lesson:math.abstract-algebra.polynomial-rings#thm-polynomial-domain)，所以$\bar g$、$\bar h$有一个是 0。这就是说，$p$整除$g$的全部系数，或者整除$h$的全部系数。可它们都本原，矛盾。
:::

读法：公因数不会凭空冒出来，要么本来就在这一边，要么本来就在那一边。

1801 年，高斯（Carl Friedrich Gauss）在《算术研究》第 42 条里换了一个说法。两个首一的有理系数多项式，系数不全是整数，它们之积的系数也不会全是整数。

::anchor{id="thm-gauss-factor"}
**定理**　设$f$是非零的整系数多项式，${f=gh}$，${g,h\in\Q[x]}$。则有非零有理数$c$，使$cg$和$\frac1ch$的系数都是整数。所以次数不小于 1 的整系数多项式在$\Q$上可约，当且仅当它是两个次数更低的整系数多项式之积。

:::proof
**证明**：写${g=ag^*}$，${h=bh^*}$。两个常数是正有理数，两个带星号的多项式本原。则${f=ab\cdot g^*h^*}$。

由高斯引理，$g^*h^*$本原。所以$ab$就是从$f$里提出的那个常数。$f$的系数都是整数，由上面的引理，$ab$是整数。

取${c=\frac1a}$。这时${cg=g^*}$，${\frac1ch=ab\cdot h^*}$，系数都是整数，乘起来仍是$f$。次数没有变，后一句也就得到了。
:::

读法：分数帮不上忙。整系数多项式用有理数拆得开，就用整数拆得开，两份的次数还照旧。

一般的有理系数多项式，乘上一个整数就成了整系数的，拆不拆得开不受影响。从这里起，只在整数里找因子。

顺带一条：$f$首一时，两个整系数因子的首项系数之积是 1，都是 1 或都是$-1$。两边一起变号，就可以取成都首一的。

### 取余数来看

整数比分数多一样本事，能取余数。等式${f=gh}$里都是整数，模$p$以后就是${\bar f=\bar g\,\bar h}$。$\Z_p$上的多项式，每种:term[次数]{id="math.abstract-algebra.polynomial-degree"}只有有限个，拆不拆得开，总能查完。

拿${x^4+x+1}$试，模 2。0、1 代进去都得 1，没有根，也就没有一次因式。

剩下二次乘二次。$\Z_2$上的二次式只有四个，没有根的只有${x^2+x+1}$。它乘自己，

$$
(x^2+x+1)^2=x^4+x^2+1,
$$

不是${x^4+x+1}$。所以在$\Z_2$上拆不开。在$\Q$上要是拆得开，模 2 以后就该拆得开。

::anchor{id="thm-reduction-mod-p"}
**定理**　设$f$是整系数多项式，次数${n\ge1}$，素数$p$不整除首项系数。(1) 若$f$在$\Q[x]$里是一个$k$次和一个$m$次多项式之积，则$\bar f$在$\Z_p[x]$里也是。(2) 所以$\bar f$在$\Z_p$上不可约时，$f$在$\Q$上不可约。

:::proof
**证明**：(1) 由上面的定理，可以设${f=gh}$，两个因子都是整系数的，次数依次是$k$、$m$。则${\bar f=\bar g\,\bar h}$。

两个因子的首项系数之积，是$f$的首项系数，不是$p$的倍数。所以它们自己也都不是$p$的倍数，取余数以后还在。两个因子的次数都没有掉，仍是$k$、$m$。

(2) 设$f$在$\Q$上可约，两个因子的次数都小于$n$。$\bar f$的次数还是$n$，由 (1)，它也可约。
:::

读法：在整数里拆得开，取了余数还拆得开。所以只要找到一个素数，模它拆不开，就够了。

两件事要当心：

- 「$p$不整除首项系数」不能省。${x(2x+1)}$模 2 只剩$x$，是一次的，不可约。原来的它却可约。
- 反过来不对。$x^2+1$在$\Q$上不可约，模 2 却是$(x+1)^2$。开头的$x^4+1$，模 2 是$(x+1)^4$，拆得粉碎。这条定理奈何不了它。

### 拆得最碎的余数

模$p$拆不开，马上有结论。模$p$拆得粉碎呢？比如${f=x^5-6x+3}$，模 3 只剩$x^5$，碎得不能再碎。看上去什么也没说。

再看一眼。假如${f=gh}$，两个因子都是整系数的，:term[次数]{id="math.abstract-algebra.polynomial-degree"}都低于 5。则${\bar g\,\bar h=x^5}$。

$\Z_3[x]$里分解唯一，$x^5$的因子只有常数乘$x$的幂。$\bar g$、$\bar h$的次数都不小于 1，所以两个的常数项都是 0。这就是说，$g$、$h$的常数项都是 3 的倍数。

那么$f$的常数项就该是 9 的倍数。可它是 3。矛盾，$f$在$\Q$上不可约。

::anchor{id="thm-eisenstein"}
**定理（:term[艾森斯坦判别法]{id="math.abstract-algebra.eisenstein-criterion"}，Eisenstein's criterion）**　设${f=a_nx^n+\dots+a_1x+a_0}$，系数都是整数，${n\ge1}$。若有素数$p$，它不整除$a_n$，整除$a_0,a_1,\dots,a_{n-1}$里的每一个，而$p^2$不整除$a_0$，则$f$在$\Q$上不可约。

:::proof
**证明**：假如$f$在$\Q$上可约。[因子可以都取成整系数的](lesson:math.abstract-algebra.irreducibility#thm-gauss-factor)，写${f=gh}$，两个次数都不小于 1。

取余数。$a_n$的类记作$\bar a_n$，则${\bar g\,\bar h=\bar a_nx^n}$。$a_n$不是$p$的倍数，所以和前面一样，两个因子的次数都没有掉，仍不小于 1。

[$\Z_p[x]$里分解唯一](lesson:math.abstract-algebra.unique-factorization#thm-polynomial-ufd)，而$x$不可约。所以$\bar g$、$\bar h$都是非零常数乘$x$的幂。次数不小于 1，常数项就都是 0。

于是$g$、$h$的常数项都是$p$的倍数。$a_0$是它们的积，就是$p^2$的倍数，矛盾。
:::

读法：除了首项，$p$处处都在，可在尾巴上只有一份。要拆成两个，每个尾巴上都得分到一份$p$，不够分。

三个条件，一个也不能省。都拿$p$取 2 来看：

- 首项系数是 2 的倍数：${2x^2-2=2(x-1)(x+1)}$，可约。
- 中间的系数不是 2 的倍数：${x^2+x-2=(x-1)(x+2)}$，可约。
- 常数项是 4 的倍数：${x^2-4=(x-2)(x+2)}$，可约。

有一个收获马上到手。${n\ge1}$时，${x^n-2}$取 2 就合条件。所以在$\Q$上，每种次数都有:term[不可约多项式]{id="math.abstract-algebra.irreducible-polynomial"}，不像$\R$上到 2 次为止。

### 把$x$换成$x+1$

回到$x^4+1$。它的常数项是 1，没有素数整除，判别法插不进手。

不过前面见过，它模 2 是$(x+1)^4$，也碎到了底。判别法要的是碎成$x$的幂，它碎成了$x+1$的幂，只差换个文字。

把$x$换成$x-1$，那个幂就成了$x^4$。模 2 来看，减 1 和加 1 是一回事，所以换成$x+1$也行，还少写几个负号：

$$
(x+1)^4+1=x^4+4x^3+6x^2+4x+2.
$$

取 2 就全合了。换了文字以后拆不开，原来的也拆不开吗？

::anchor{id="thm-substitution-irreducible"}
**引理**　设$F$是:term[域]{id="math.abstract-algebra.field"}，${f\in F[x]}$的:term[次数]{id="math.abstract-algebra.polynomial-degree"}不小于 1，${a,b\in F}$，${a\ne0}$。则$f(x)$在$F$上不可约，当且仅当$f(ax+b)$在$F$上不可约。

:::proof
**证明**：设${f=gh}$，两个次数都比$f$低。把$x$换成$ax+b$，[等式照样成立](lesson:math.abstract-algebra.polynomial-rings#thm-substitution)：${f(ax+b)=g(ax+b)h(ax+b)}$。

${a\ne0}$，所以换文字不改变次数，右边两个的次数也都比左边低。于是$f(x)$可约时，$f(ax+b)$也可约。

再把$x$换成$\frac{x-b}a$，就换回了$f(x)$。同样的话再说一遍，得到反过来的一半。
:::

读法：换一换文字，拆法跟着换，一种也不多，一种也不少。

所以$x^4+1$在$\Q$上不可约，开头的问题有了答案。拆法有无穷多种，可每一种都得给两个尾巴各分一份 2。只有一份，一种也过不去。

最有名的用处是下面这一条。$x^p-1$有因式$x-1$，提出来以后剩下的，还拆不拆得开？

::anchor{id="thm-prime-cyclotomic"}
**定理**　设$p$是素数。则${x^{p-1}+x^{p-2}+\dots+x+1}$在$\Q$上不可约。

:::proof
**证明**：记它为$f$，则${(x-1)f(x)=x^p-1}$。把$x$换成$x+1$，

$$
x\,f(x+1)=(x+1)^p-1=x^p+\tbinom p1x^{p-1}+\dots+\tbinom p{p-1}x.
$$

两边约去$x$：

$$
f(x+1)=x^{p-1}+\tbinom p1x^{p-2}+\dots+\tbinom p{p-1}.
$$

首项系数是 1。${1\le k\le p-1}$时，[$p$整除$\tbinom pk$](lesson:math.abstract-algebra.integral-domains#thm-binomial-prime)。常数项是${\tbinom p{p-1}=p}$，不是$p^2$的倍数。

由:term[艾森斯坦判别法]{id="math.abstract-algebra.eisenstein-criterion"}，$f(x+1)$不可约，所以$f(x)$也不可约。
:::

读法：$x^p-1$在$\Q$上只拆成两块，$x-1$和剩下的一整块。

「素数」不能省。${n=ab}$，两个因数都大于 1 时，

$$
1+x+\dots+x^{n-1}=(1+x+\dots+x^{a-1})(1+x^a+x^{2a}+\dots+x^{(b-1)a}),
$$

所以它可约。

### 拆不开，就能造出域

[素理想、极大理想与域](lesson:math.abstract-algebra.maximal-ideals)留下一个问题：哪些$f$让$F[x]/(f)$成为:term[域]{id="math.abstract-algebra.field"}？现在可以回答了。

::anchor{id="thm-irreducible-quotient-field"}
**定理**　设$F$是域，${f\in F[x]}$不是$0$，:term[次数]{id="math.abstract-algebra.polynomial-degree"}不小于 1。则:term[商环]{id="math.abstract-algebra.quotient-ring"}（quotient ring）$F[x]/(f)$是域，当且仅当$f$在$F$上不可约。

:::proof
**证明**：[$F[x]$是主理想整环](lesson:math.abstract-algebra.euclidean-domains#thm-polynomial-pid)。$f$不是$0$，次数不小于 1，所以也不可逆。

[在主理想整环里，这样的元素不可约，当且仅当对它生成的理想作商，得到域](lesson:math.abstract-algebra.unique-factorization#thm-pid-irreducible)。而$F[x]$的:term[不可约元]{id="math.abstract-algebra.irreducible-element"}，就是$F$上的:term[不可约多项式]{id="math.abstract-algebra.irreducible-polynomial"}。
:::

读法：添一个新数$\alpha$，规定${f(\alpha)=0}$。$f$拆不开，新数系里就能做除法。拆得开，就不能。

可约时坏在哪里，一眼看得见。${f=gh}$，两个次数都比$f$低。那么$g(\alpha)$、$h(\alpha)$都不是 0，积却是 0，两个都是:term[零因子]{id="math.abstract-algebra.zero-divisor"}（zero divisor）。

常数多项式为什么不管：$f$是非零常数时，商环里只有一个元素。$f$是 0 时，商环就是$F[x]$。两个都不是域。

所以规定${\alpha^3=\alpha+1}$，给有理数添出的是一个域。${\alpha^2+1}$不是 0，它的:term[逆元]{id="math.abstract-algebra.inverse-element"}（inverse element）怎样求？

记${f=x^3-x-1}$，${g=x^2+1}$。$f$不可约，不整除$g$，所以两者的:term[最大公因式]{id="math.abstract-algebra.polynomial-gcd"}（greatest common divisor）是 1。由[辗转相除](lesson:math.abstract-algebra.polynomial-rings#thm-polynomial-bezout)，1 写得成${uf+vg}$。把$\alpha$代进去，${f(\alpha)=0}$，剩下${v(\alpha)g(\alpha)=1}$。

动手除两次：

$$
\begin{aligned}
f&=x\,g-(2x+1),\\
g&=\bigl(\tfrac x2-\tfrac14\bigr)(2x+1)+\tfrac54.
\end{aligned}
$$

把$\alpha$代进第一行，${2\alpha+1=\alpha\,g(\alpha)}$。再代进第二行，

$$
\tfrac54=g(\alpha)\Bigl(1-\alpha\bigl(\tfrac\alpha2-\tfrac14\bigr)\Bigr),\qquad
\frac1{\alpha^2+1}=\frac{4+\alpha-2\alpha^2}5.
$$

核对一下：乘开${(\alpha^2+1)(4+\alpha-2\alpha^2)}$，用${\alpha^3=\alpha+1}$和${\alpha^4=\alpha^2+\alpha}$化简，正好是 5。

分母总能这样去掉。中学里${\frac1{1+\sqrt2}=\sqrt2-1}$，是乘上$1-\sqrt2$凑出来的。次数高了凑不出来，辗转相除照样行。

### 整系数多项式的分解也唯一

[唯一分解整环](lesson:math.abstract-algebra.unique-factorization#thm-polynomial-ufd)说过，$\Z[x]$不是:term[主理想整环]{id="math.abstract-algebra.principal-ideal-domain"}（principal ideal domain），分解却照样唯一。证它的工具，手边已经齐了。

$\Z[x]$的:term[可逆元]{id="math.abstract-algebra.unit"}只有$\pm1$。所以在$\Z[x]$里，${2x+6=2(x+3)}$算是真的拆开了，2 和$x+3$都不可逆。它在$\Q$上不可约，在$\Z[x]$里却不是:term[不可约元]{id="math.abstract-algebra.irreducible-element"}。

::anchor{id="thm-zx-ufd"}
**定理**　$\Z[x]$是:term[唯一分解整环]{id="math.abstract-algebra.unique-factorization-domain"}（unique factorization domain）。它的不可约元恰好有两种：(1) 素数和它们的相反数；(2) :term[次数]{id="math.abstract-algebra.polynomial-degree"}不小于 1、在$\Q$上不可约的:term[本原多项式]{id="math.abstract-algebra.primitive-polynomial"}。

:::proof
**证明**：先看这两种都是:term[素元]{id="math.abstract-algebra.prime-element"}（prime element），也就都是不可约元。

设素数$p$整除$gh$，也就是${\bar g\,\bar h=0}$。$\Z_p[x]$是:term[整环]{id="math.abstract-algebra.integral-domain"}，两个因子有一个是 0。所以$p$整除$g$，或者整除$h$。

设$q$是第二种，在$\Z[x]$里整除$gh$。$q$在$\Q[x]$里不可约，所以是$\Q[x]$的素元，在那里整除其中一个。不妨设${g=qk}$，${k\in\Q[x]}$。${g=0}$时，$q$当然整除它。

${g\ne0}$时，提出常数，写成${k=ck^*}$，则${g=c\cdot qk^*}$。由:term[高斯引理]{id="math.abstract-algebra.gauss-lemma"}，$qk^*$本原。$g$是整系数的，所以$c$是整数，$k$也就是整系数的。于是$q$在$\Z[x]$里整除$g$。

再看拆得完。设${f\in\Z[x]}$不是$0$，也不是$\pm1$。写${f=cf^*}$，正整数$c$拆成素数。$f^*$是常数时，只能是$\pm1$。

不是常数时，对次数归纳。$f^*$在$\Q$上不可约，就是第二种。可约，就写成两个次数更低的整系数多项式之积。因子的公因数会带进积里，所以它们也都本原，由归纳假设（induction hypothesis）拆得完。

于是$f$是这两种元素之积，差一个负号就并进某个因子。$f$自己不可约时，只能有一个因子，所以不可约元只有这两种。

最后看唯一。[主理想整环的那个证明](lesson:math.abstract-algebra.unique-factorization#thm-pid-ufd)里，唯一那一半只用到「不可约元都是素元」。这里也有这一条，一字不改就证完了。
:::

读法：先把系数的公因数拆成素数，再把剩下的本原多项式照$\Q$上的样子去拆。两步各自唯一，合起来也唯一。

$\Z[x]$里的:term[理想]{id="math.abstract-algebra.ideal"}（ideal）$(2,x)$，[不能由一个元素生成](lesson:math.abstract-algebra.euclidean-domains#thm-zx-not-pid)。所以唯一分解整环比主理想整环宽。它不保证${uf+vg=1}$那样的等式，只保证拆到底只有一种结果。

## 几何图像

![一张表，三行六列。列头是素数 2、3、5、7、11、13，行头是三个四次多项式。每一格里，用长短不一的横条表示模这个素数拆成的因式，条越长次数越高。第一行是 x 的四次方加 1：模 2 是四根短条，其余五格都是两根一样长的二次条。第二行是 x 的四次方加 x 加 1：模 2、7、13 各是一整条，用强调色；模 3、5、11 是一短一长，一次和三次。第三行是 x 的四次方减 7 倍 x 的平方减 3x 加 1：模 3 和 11 是两根二次条，其余四格是一短一长，没有整条](degrees-mod-p.svg)

每一格画的，是多项式模这个素数以后拆成了几块、每块几次。

第二行里有整条。只要有一格是整条，它在$\Q$上就不可约。

前两列合起来看第三行：一格是一次和三次，另一格是两个二次。没有一格是整条，可是两格凑不到一块去，见例 2。

第一行没有一格能帮忙。每一格都说「拆成两个二次也行」，再添多少列也是这样。它的不可约，是换了文字才看出来的。

## 例题

### 例 1　海亚姆的四分之一圆

十一世纪，海亚姆（Omar Khayyam）研究过一个作图题。圆心是$E$，在四分之一圆弧$AB$上找一点$G$。从$G$向半径$EB$作垂线$GH$，要求

$$
AE:GH=EH:HB.
$$

他把$EH$取作 10，$GH$记作$x$。得到的方程是${x^3+200x=20x^2+2000}$。他用圆和双曲线的交点作出了$x$。他又说，这样的题非用圆锥曲线不可，直尺圆规作不出来。

(1) 验证他的方程。

(2) 方程左右移项得到的三次多项式，在$\Q$上可约吗？

(3) 记${\beta=\frac{GH}{EH}}$。$EH$是半径的几分之几？写成$\beta$的有理系数多项式，不带根号，也不带分母。

**为什么想到这么做**：三次多项式，找有理根就行。可 2000 的因数太多，先把 10 约掉，数会小得多。第 (3) 问的分母，靠辗转相除去掉。

**推导**：(1) 半径${r=AE=\sqrt{100+x^2}}$，${HB=r-10}$。比例就是${r(r-10)=10x}$，也就是

$$
x^2-10x+100=10r.
$$

两边平方，右边是$100(100+x^2)$。展开、合并，再约去一个$x$，正好是他的方程。

(2) 令${x=10y}$，多项式变成

$$
1000\,(y^3-2y^2+2y-2).
$$

首项系数是 1，后面三个系数都是 2 的倍数，常数项不是 4 的倍数。由:term[艾森斯坦判别法]{id="math.abstract-algebra.eisenstein-criterion"}，括号里的不可约。把$x$换成$10x$、提出常数，都不影响拆不拆得开，所以原来的也不可约。

(3) ${\beta=\frac x{10}}$，满足${\beta^3-2\beta^2+2\beta-2=0}$。(1) 里的等式两边除以 100，得到

$$
\frac r{10}=\beta^2-\beta+1.
$$

要求的是它的倒数。记${f=x^3-2x^2+2x-2}$，做一次除法：

$$
f=(x-1)(x^2-x+1)-1.
$$

把$\beta$代进去，${f(\beta)=0}$，所以${(\beta-1)(\beta^2-\beta+1)=1}$。$EH$是半径的$\beta-1$倍。

**这意味着什么**：$\beta$约是 1.5437，$EH$约是半径的 0.5437 倍。两个数小数点后面一模一样，不是巧合。

(2) 还带来一件事，值得单独说清楚：一次、二次的有理系数方程，$\beta$一个也不满足。

假如满足一个，把它的左边记作$g$。$\beta$是$f$和$g$的公共根。所以两个多项式有公因式$x-\beta$，不互素。[最大公因式在$\Q$上就求得出](lesson:math.abstract-algebra.polynomial-rings#thm-gcd-larger-field)，记作$d$。

$d$整除$g$，:term[次数]{id="math.abstract-algebra.polynomial-degree"}是 1 或 2。它又整除$f$，三次的$f$就在$\Q$上拆开了，和 (2) 矛盾。

$f$的系数具体是几，这几句话没有用到。要的只是：系数是有理数，次数是 3，在$\Q$上不可约。

海亚姆说直尺圆规作不出来，说对了。他没有证明，证明要等到十九世纪，出发点正是这个「不可约」，见[尺规作图问题](lesson:math.abstract-algebra.constructibility)。

### 例 2　电脑先问素数

让电脑拆整系数多项式，它不会一上来就在整数里找。1967 年，伯利坎普（Elwyn Berlekamp）给出模素数分解的快办法。两年后，察森豪斯（Hans Zassenhaus）用它来拆整系数的多项式。

(1) $x^5-x-1$模 2 拆成什么？由此能知道它在$\Q$上的什么事？

(2) 再问素数 3。

(3) ${x^4-7x^2-3x+1}$，模 2 是${(x+1)(x^3+x^2+1)}$，模 3 是$(x^2+1)^2$。它在$\Q$上可约吗？

**为什么想到这么做**：首项系数都是 1，模哪个素数:term[次数]{id="math.abstract-algebra.polynomial-degree"}都不掉。在$\Q$上怎样拆，模每个素数就也能怎样拆。所以每个素数都来排除一批拆法。

**推导**：(1) 模 2，

$$
x^5+x+1=(x^2+x+1)(x^3+x^2+1).
$$

右边两个在$\Z_2$里都没有根，次数是 2 和 3，都不可约。$\Z_2[x]$里分解唯一，所以要写成两个次数更低的多项式之积，只能是 2 次乘 3 次。

于是在$\Q$上，$x^5-x-1$要么不可约，要么是 2 次乘 3 次。模 2 没有一次因式，所以它没有有理根。别的还说不准。

(2) 模 3。0、1、2 代进去，依次得 2、2、2，没有根。再看二次因式。$\Z_3$上没有根的:term[首一]{id="math.abstract-algebra.monic-polynomial"}二次式只有三个，拿它们去除，余式是：

| 除式 | 余式 |
| --- | --- |
| $x^2+1$ | $2$ |
| $x^2+x+2$ | $x+2$ |
| $x^2+2x+2$ | $x+2$ |

都不是 0。没有一次因式，也没有二次因式，5 次的就拆不开。它模 3 不可约，所以在$\Q$上不可约。

(3) 设它拆得开，次数只能是 1 和 3，或者 2 和 2。

- 1 和 3：模 3 就该有一次因式。可$x^2+1$在$\Z_3$里没有根，$(x^2+1)^2$也没有。
- 2 和 2：模 2 就该有一个二次因式。可$x^3+x^2+1$在$\Z_2$里没有根，不可约，所以拆到底是一次和三次，凑不出二次。

两种都不行，它在$\Q$上不可约。

**这意味着什么**：单看 2，它拆得开。单看 3，它也拆得开。两个素数给的拆法对不上，合起来就断定它拆不开。

这个多项式模每个素数都拆得开，指望一个素数单独断定，永远等不到。这是定理，通常用[伽罗瓦群](lesson:math.abstract-algebra.galois-groups)（Galois group）来证，这里不证。

## 常见误区

- 「没有有理根，就在$\Q$上不可约。」:term[次数]{id="math.abstract-algebra.polynomial-degree"}是 4 以上时不对：${x^4+x^2+1=(x^2+x+1)(x^2-x+1)}$，没有实数根，照样拆得开。
- 「模某个素数拆得开，就在$\Q$上拆得开。」不对，例 2 的两个多项式模 2 都拆得开。模素数的结论只有一个方向：模它拆不开，原来的就拆不开，前提是它不整除首项系数。
- 「:term[艾森斯坦判别法]{id="math.abstract-algebra.eisenstein-criterion"}找不到合用的素数，就是可约。」不对：$x^2+1$的常数项是 1，没有一个素数合用，它在$\Q$上却不可约。
- 「不可约就是没有根。」不对：${x^3-x-1}$在$\Q$上不可约，却有一个实数根，约是 1.3247。次数大于 1 时，不可约只保证在系数所在的那个:term[域]{id="math.abstract-algebra.field"}里没有根。
