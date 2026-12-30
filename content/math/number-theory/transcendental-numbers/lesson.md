---
id: math.number-theory.transcendental-numbers
title: |
  无理数与超越数
goal: |
  会证明$\pi$是无理数、$e$是超越数，并用无理指数说明一个数有多难用分数逼近。
prerequisites: [math.number-theory.continued-fractions, math.calculus.integration-by-parts, math.calculus.higher-derivatives]
minutes: 90
summary: |
  积分给出又小又不是 0 的$qe-p$；$\pi$是无理数，$e$是超越数。
status: reviewed
---

## 这一节要回答的问题

把$e$写成小数，分成几段看：

$$
e=2.7\;1828\;1828\;45\;90\;45\cdots
$$

1828 连着出现两遍，后面又是 45、90、45。它会不会其实是个循环小数，只是还没有人看够？

再多看一百万位也不算数，循环节可以更长。要怎样才能一劳永逸地说「不会」？换成$\pi$呢？

## 讲解

### 把一个数逼到没有分母可用

循环小数都是分数。所以要证的是：$e$不是分数。

先假定它是，$e=\frac ab$，$b$是正整数。随便取两个整数$q,p$，算一算

$$
qe-p=\frac{qa-pb}b.
$$

分子是整数。它不是$0$的话，绝对值至少是$1$，整个数的绝对值就至少是$\frac1b$。

$b$是固定的。要是找得到一对对整数，使$qe-p$总不是$0$，却越来越小，$b$就没有地方站了。

::anchor{id="thm-irrationality-criterion"}
**定理（无理数的判据）**　设$\alpha$是实数。则$\alpha$是无理数，当且仅当有整数列$q_n,p_n$，使每个$q_n\alpha-p_n$都不是$0$，并且$n\to\infty$时${q_n\alpha-p_n\to0}$。

读法：要证无理，就去找一串整数，让$q\alpha-p$要多小有多小，又从不等于$0$。

:::proof
**证明**：设有这样的整数列，而$\alpha=\frac ab$，$b$是正整数。这时$b(q_n\alpha-p_n)=q_na-p_nb$，是不为$0$的整数。所以对每个$n$，${|q_n\alpha-p_n|\ge\frac1b}$。它就不能趋于$0$，矛盾。

反过来，设$\alpha$是无理数。取它的:term[渐近分数]{id="math.number-theory.convergent"}（convergent）$\frac{p_n}{q_n}$。由[渐近分数的误差](lesson:math.number-theory.continued-fractions#thm-convergent-error)，$0<|q_n\alpha-p_n|<\frac1{q_{n+1}}$。分母要多大有多大，所以它趋于$0$。
:::

两个条件都不能丢。

- 「不是$0$」。给有理数$\frac12$配上$q_n=2n$，$p_n=n$。差一直是零，当然也趋于零，$\frac12$却是有理数。
- 要变小的是$q\alpha-p$，不是$\alpha-\frac pq$。拿$\frac13$来说，截成$0.33\cdots3$，越截越准。可是乘上分母$10^n$以后，总差$\frac13$，一点没有变小。

第二条说明，光把$e$的小数写长，用不上这个判据。截到第$n$位再乘$10^n$，剩下的就是后面那一串数字，它们不肯越来越小。得另找整数。

### 让积分送来好分数

用级数能给$e$找到这样的整数，[泰勒公式的余项与误差估计](lesson:math.calculus.taylor-remainder)第 5 题就是。这里换一条路，它后来一直通到$\pi$和更远的地方。

记$I_n=\int_0^1x^ne^x\,\dd x$。[分部积分法](lesson:math.calculus.integration-by-parts)的例 2 算过，$I_n=e-nI_{n-1}$，于是

$$
I_0=e-1,\quad I_1=1,\quad I_2=e-2,\quad I_3=6-2e,\quad I_4=9e-24.
$$

个个都是「整数乘$e$，减整数」。所以整系数多项式乘上$e^x$，在$[0,1]$上一积，出来的也是$qe-p$这种形状。

要它小，就挑一个在$[0,1]$上很小的多项式。$x(1-x)$两端是$0$，中间最高也只有$\frac14$：

$$
\int_0^1x(1-x)e^x\,\dd x=I_1-I_2=3-e\approx0.28.
$$

平方一下，再除以$2$：

$$
\frac12\int_0^1x^2(1-x)^2e^x\,\dd x=\frac{I_2-2I_3+I_4}2=7e-19\approx0.028.
$$

除以$2$以后，居然还是整数。得到的$\frac31$和$\frac{19}7$，都是$e$的:term[渐近分数]{id="math.number-theory.convergent"}。积分自己把好分数送上了门。

接着取三次方、四次方，除以$3!$、$4!$，又会送来一个个渐近分数。可它们是隔几个来一个，中间的$\frac83$、$\frac{11}4$漏掉了。

两个因子的次数不一样，会怎样？让$x$多一次，再让$1-x$多一次，各试一个：

$$
\begin{aligned}
\int_0^1x^2(1-x)e^x\,\dd x&=I_2-I_3=3e-8,\\
\int_0^1x(1-x)^2e^x\,\dd x&=I_1-2I_2+I_3=11-4e.
\end{aligned}
$$

漏掉的两个分数，正好补上了。所以三种都要：次数相同的，$x$多一次的，$1-x$多一次的。对$n\ge0$，令

$$
\begin{aligned}
A_n&=\frac1{n!}\int_0^1x^n(1-x)^ne^x\,\dd x,\\
B_n&=\frac1{n!}\int_0^1x^{n+1}(1-x)^ne^x\,\dd x,\\
C_n&=\frac1{n!}\int_0^1x^n(1-x)^{n+1}e^x\,\dd x.
\end{aligned}
$$

被积函数在$(0,1)$里都是正的，所以这些数全是正数。最前面三个是$A_0=e-1$，$B_0=1$，$C_0=e-2$。

::anchor{id="thm-three-integrals"}
**引理（三个积分的递推）**　对$n\ge0$，${A_n=B_n+C_n}$。对$n\ge1$，${B_{n-1}=C_{n-1}+A_n}$，并且${C_{n-1}=2nA_n+B_n}$。

:::proof
**证明**：第一式来自${x+(1-x)=1}$。

第二式。$n\ge1$时，$x^n(1-x)^ne^x$在两端都是$0$。所以它的导数在$[0,1]$上积出来是$0$。求导再除以$n!$，

$$
\frac{x^n(1-x)^n}{n!}e^x+\frac{x^{n-1}(1-x)^n}{(n-1)!}e^x-\frac{x^n(1-x)^{n-1}}{(n-1)!}e^x.
$$

三项积出来依次是$A_n$、$C_{n-1}$、$-B_{n-1}$，加起来等于零，这就是第二式。

第三式。同样对$x^n(1-x)^{n+1}e^x$求导，再除以$n!$，

$$
\frac{x^n(1-x)^{n+1}}{n!}e^x+\frac{x^{n-1}(1-x)^{n+1}}{(n-1)!}e^x-\frac{(n+1)x^n(1-x)^n}{n!}e^x.
$$

中间一项多出一个因子$1-x$。把它拆成两份，一份乘$1$，一份乘$-x$，积出来就是$C_{n-1}-nA_n$。所以

$$
C_n+C_{n-1}-nA_n-(n+1)A_n=0,
$$

即$C_{n-1}=(2n+1)A_n-C_n$。再由第一式，$A_n-C_n=B_n$，就得第三式。
:::

读法：把它们排成一列，$B_0,C_0,A_1,B_1,C_1,A_2,\dots$。每一个都等于下一个的整数倍，加上再下一个。从头写几行：

$$
\begin{aligned}
1&=1\times(e-2)+(3-e),\\
e-2&=2\times(3-e)+(3e-8),\\
3-e&=1\times(3e-8)+(11-4e),\\
3e-8&=1\times(11-4e)+(7e-19),\\
11-4e&=4\times(7e-19)+(87-32e).
\end{aligned}
$$

这正是辗转相除，只不过除的是$1$和$e-2$，而且永远除不尽。

![一个长方形，宽 1，高 e − 2，被切成一个个正方形。最左边一个大正方形占满全高，边长 e − 2。右边剩下的窄条里，从上往下叠着两个正方形，边长都是 3 − e。它们下面靠左是一个边长 3e − 8 的正方形，靠右是一个边长 11 − 4e 的正方形。右下角余下一条很扁的缝，里面并排四个涂色的小正方形，再往右是两个更小的](squares.svg)

图上做的是同一件事：长方形宽$1$、高$e-2$，每次切下能放得下的最大的正方形。个数依次是$1,2,1,1,4,1,1$，再往后画不清了。

::anchor{id="thm-e-continued-fraction"}
**定理（$e$的:term[连分数]{id="math.number-theory.continued-fraction"}，continued fraction）**　$e=[2;1,2,1,1,4,1,1,6,\dots]$。具体说，$a_0=2$，并且对每个$n\ge1$，${a_{3n-2}=1}$，${a_{3n-1}=2n}$，${a_{3n}=1}$。特别地，$e$是无理数。

:::proof
**证明**：把$B_0,C_0,A_1,B_1,C_1,A_2,\dots$依次记作$\delta_{-1},\delta_0,\delta_1,\dots$。引理的三个式子合成一个：$k\ge1$时，

$$
\delta_{k-2}=a_k\delta_{k-1}+\delta_k,
$$

$a_k$就是定理里写的那些数。各个$\delta_k$都是正数，所以这一列严格递减。

**$e$是无理数**。$\delta_{-1}=1$，$\delta_0=e-2$，后面每一个都由前两个乘整数、相减得来，所以都是「整数乘$e$，加整数」。假如$e=\frac ab$，$b$是正整数，它们就都是$\frac1b$的正整数倍。严格递减的正整数不能有无穷多个，矛盾。

**各个:term[部分商]{id="math.number-theory.partial-quotient"}**（partial quotient）。令$x_k=\frac{\delta_{k-2}}{\delta_{k-1}}$，$k\ge1$。递推式两边除以$\delta_{k-1}$，得

$$
x_k=a_k+\frac1{x_{k+1}}.
$$

因为$x_{k+1}>a_{k+1}\ge1$，零头$\frac1{x_{k+1}}$大于零，又不到一。可见$a_k$是$x_k$的整数部分，去掉它再取倒数，就是$x_{k+1}$。

又$e=2+\frac1{x_1}$，$x_1>1$。所以对$e$反复「取整数部分，零头取倒数」，得到的整数依次是$2,a_1,a_2,\dots$。[无理数的连分数](lesson:math.number-theory.continued-fractions#thm-infinite-cf)就是这样写出来的。
:::

开头的问题有了答案：$e$不是分数，1828 不会一直循环下去。

还能多说一句。[循环连分数](lesson:math.number-theory.periodic-continued-fractions#thm-lagrange-periodic)才是整系数二次方程的无理根，而这里的$2,4,6,\dots$一路变大，不会循环。所以$e$也不是哪个整系数二次方程的根。

这个展开式，欧拉（Leonhard Euler）1737 年就写了。用积分来证的办法来自埃尔米特（Charles Hermite），那是 1873 年的事。把三个积分排成这样一条短证明的，是科恩（Henry Cohn）2006 年的文章。

### 整数从哪里来

前面除以$2$以后还剩下整数，不是碰巧。往后证明的几条定理，除的阶乘大得多，都靠下面这一条。

::anchor{id="thm-factorial-derivatives"}
**引理（除以阶乘还是整数）**　设$h$是整系数多项式，$n\ge0$是整数，$f=\frac h{n!}$。则$k\ge n$时，$k$阶导数$f^{(k)}$的系数都是整数。$k\ge n+1$时，这些系数还都是$n+1$的倍数。

:::proof
**证明**：只看$h$的一项$x^m$，求$k$次导。$m<k$时得$0$。$m\ge k$时得

$$
m(m-1)\cdots(m-k+1)x^{m-k}=k!\binom mkx^{m-k}.
$$

除以$n!$。$k\ge n$时，$\frac{k!}{n!}$是整数。$k\ge n+1$时，它是$(n+1)(n+2)\cdots k$，含因数$n+1$。
:::

读法：求导够$n$次，分母里的$n!$就约光了。多求一次，还白赚一个因数$n+1$。

不到$n$次呢？那时分母还在，就让值干脆是$0$。

设$f$含因式$(x-c)^n$。由[莱布尼茨公式](lesson:math.calculus.higher-derivatives#thm-leibniz)，求导不到$n$次，每一项都还剩着因式$x-c$。所以$k<n$时$f^{(k)}(c)=0$。

这两条合起来，$f=\frac{x^n(1-x)^n}{n!}$在$0$和$1$处的各阶导数就全是整数。它自己却最高只有$\frac1{4^nn!}$。小小的函数，端点处藏着整数，尼文（Ivan Niven）的函数也是这样，[高阶导数](lesson:math.calculus.higher-derivatives)第 4 题见过。

积分又怎样变成端点处的导数？

::anchor{id="thm-hermite-identity"}
**定理（埃尔米特的恒等式）**　设$f$是多项式，$F=f+f'+f''+\cdots$，加到导数恒为$0$为止。则对每个实数$t$，$\int_0^tf(x)e^{t-x}\,\dd x=F(0)e^t-F(t)$。

:::proof
**证明**：$F-F'=f$。所以

$$
\bigl(-F(x)e^{t-x}\bigr)'=\bigl(F(x)-F'(x)\bigr)e^{t-x}=f(x)e^{t-x}.
$$

由[牛顿-莱布尼茨公式](lesson:math.calculus.fundamental-theorem#thm-newton-leibniz)，从$0$积到$t$，得$-F(t)+F(0)e^t$。
:::

读法：不用一次次分部积分。把$f$和它的各阶导数全加起来。区间左端的值，就是$e^t$前面的数。右端的值，就是要减去的数。

例如取$f=\frac{x^2(1-x)^2}2$，$t=1$。算得$F(0)=7$，$F(1)=19$，正是前面的$7e-19$。前面积的是$f(x)e^x$，这里是$f(x)e^{1-x}$，而$f$左右对称，两个积分一样大。

### $\pi$是无理数

兰伯特（Johann Lambert）最先证出来，论文 1768 年刊出。下面是尼文 1947 年的证明。

想法是把$e^x$换成$\sin x$，区间换成$[0,\pi]$。在两端，正弦是$0$，余弦是$\pm1$，端点处只剩整数。可$x(\pi-x)$的系数里有$\pi$，不是整数。

不要紧，这正是反证法用力的地方。假如$\pi=\frac ab$，就改用$x(a-bx)$，它的系数是整数。

$F$也要改。前面靠的是$F-F'=f$，才把积分变成了两端的值。正弦求两次导会变号，所以这里要的是$F''+F=f$。把$f,f'',f^{(4)},\dots$一正一负地加起来，正好满足它。

还要一个小事实。固定$M>0$，则$n\to\infty$时${\frac{M^n}{n!}\to0}$。因为$n>2M$以后，$n$每加$1$，它至少缩掉一半。

::anchor{id="thm-pi-irrational"}
**定理**　$\pi$是无理数。

:::proof
**证明**：假设$\pi=\frac ab$，$a,b$是正整数。对正整数$n$，令

$$
f(x)=\frac{x^n(a-bx)^n}{n!},\qquad F=f-f''+f^{(4)}-f^{(6)}+\cdots
$$

$F$加到导数恒为$0$为止，所以$F''+F=f$。

**端点处是整数**。$x^n(a-bx)^n$是整系数的，含因式$x^n$。所以在原点，$f$的不到$n$阶的导数都是零，从$n$阶起都是整数。

再看$\pi$处。因为$a=b\pi$，有$a-bx=b(\pi-x)$，于是$f(x)=\frac{b^nx^n(\pi-x)^n}{n!}$。把$x$换成$\pi-x$，它不变，也就是$f(\pi-x)=f(x)$。

两边求$k$次导，得$f^{(k)}(\pi)=(-1)^kf^{(k)}(0)$，也是整数。于是$F(0)$和$F(\pi)$都是整数。

**积分是整数**。求导，正弦、余弦的一次项互相抵消：

$$
\bigl(F'\sin x-F\cos x\bigr)'=(F''+F)\sin x=f\sin x.
$$

从$0$积到$\pi$，得

$$
\int_0^\pi f(x)\sin x\,\dd x=F(\pi)+F(0).
$$

**可是它在$0$和$1$之间**。在$(0,\pi)$里，$f$和$\sin x$都是正的，所以积分是正数。又$0\le x\le\pi$，$0\le a-bx\le a$，所以积分不超过$\pi\cdot\frac{(\pi a)^n}{n!}$。$n$足够大时它小于$1$。

$0$和$1$之间没有整数，矛盾。
:::

读法：假如$\pi$是分数，就造得出一个整数，夹在$0$和$1$之间。

假设用在哪里？用在$f(\pi-x)=f(x)$上。换一个分数$\frac ab$，$a-bx$的零点就不落在$\pi$处，那一头的导数就不再保证是整数。

:term[连分数]{id="math.number-theory.continued-fraction"}那一节说过一句话，「不是零的整数，绝对值至少是 1」。$e$和$\pi$的证明都是它：积分管小，导数管整。

### 好到什么程度：无理指数

有理数和无理数，差在$q\alpha-p$能不能不是$0$，又要多小有多小。还可以再问：分母花到$q$，能换来多小的误差？

为什么要问这个？1844 年，刘维尔（Joseph Liouville）发现，好分数好过了头的无理数，不可能是任何整系数方程的根。头一批证明了的这种数，就是他照这个道理造出来的。

按$\frac1q$的几次方来量。

::anchor{id="def-irrationality-exponent"}
设$\alpha$是实数。看这样的实数$s$：有无穷多个分数$\frac pq$（$q\ge1$，值相等的算同一个）满足$\left|\alpha-\frac pq\right|<\frac1{q^s}$。这些$s$的上确界（supremum），叫作$\alpha$的:term[无理指数]{id="math.number-theory.irrationality-exponent"}（irrationality exponent），记作$\mu(\alpha)$。没有上界时记$\mu(\alpha)=+\infty$。

读法：$\mu(\alpha)$越大，$\alpha$的好分数越好，也就是越容易用分数逼近。

为什么要「无穷多个」：只碰巧撞上几个好分数，不算数。$\frac{355}{113}$再准，也只是一个。为什么值相等的只算一个：不然$\frac12=\frac24=\frac36=\cdots$，误差都是$0$，$\frac12$的指数就成了无穷大。

::anchor{id="thm-exponent-bounds"}
**定理**　$\alpha$是有理数时，$\mu(\alpha)=1$。$\alpha$是无理数时，$\mu(\alpha)\ge2$。

读法：$1$和$2$之间是空的，没有哪个数的无理指数落在里面。

:::proof
**证明**：设$\alpha=\frac ab$，$b$是正整数。先设$s>1$。值不等于$\alpha$的分数，由[两个分数至少差多少](lesson:math.number-theory.continued-fractions#thm-fraction-gap)，和它至少差$\frac1{bq}$。

所以误差小于$\frac1{q^s}$时，$\frac1{bq}<\frac1{q^s}$，即$q^{s-1}<b$。这样的$q$只有有限个，每个$q$配得上的$p$也只有有限个。

再设$s<1$。取$\frac pq=\frac{am+1}{bm}$，$m=2,3,\dots$。它们互不相同，误差都是$\frac1{bm}=\frac1q$，小于$\frac1{q^s}$。所以上确界是$1$。

$\alpha$是无理数时，[狄利克雷逼近定理](lesson:math.number-theory.continued-fractions#thm-dirichlet-approximation)说，$s=2$就有无穷多个。
:::

$e$是多少？误差要特别小，后面的:term[部分商]{id="math.number-theory.partial-quotient"}就得特别大。$e$的部分商虽然没有上限，却只是$2,4,6,\dots$慢慢地涨。

::anchor{id="thm-e-exponent"}
**定理**　$\mu(e)=2$。

:::proof
**证明**：$e$是无理数，$\mu(e)\ge2$。只要证明：任取$s>2$，满足$\left|e-\frac pq\right|<\frac1{q^s}$的分数只有有限个。

$q^{s-2}<2$的$q$只有有限个，每个配有限个$p$。以下设$q^{s-2}\ge2$。这时误差小于$\frac1{2q^2}$，由[勒让德判据](lesson:math.number-theory.continued-fractions#thm-legendre-criterion)，$\frac pq$的值等于某个:term[渐近分数]{id="math.number-theory.convergent"}$\frac{p_k}{q_k}$。渐近分数已约到最简，所以$q\ge q_k$，误差也小于$\frac1{q_k^s}$。

另一方面，[渐近分数的误差](lesson:math.number-theory.continued-fractions#thm-convergent-error)大于$\frac1{q_k(q_k+q_{k+1})}$。又$q_{k+1}=a_{k+1}q_k+q_{k-1}\le(a_{k+1}+1)q_k$，所以误差大于$\frac1{(a_{k+1}+2)q_k^2}$。两头一比，

$$
q_k^{s-2}<a_{k+1}+2.
$$

到这里只用了$e$是无理数，换成别的无理数也一样。下面才轮到$e$的部分商。

右边涨得慢：由$e$的:term[连分数]{id="math.number-theory.continued-fraction"}，$a_{k+1}\le k+2$。左边涨得快：$q_{k+2}\ge q_{k+1}+q_k\ge2q_k$，每走两步至少翻一倍，所以$q_k\ge2^{(k-1)/2}$。于是

$$
2^{(k-1)(s-2)/2}<k+4.
$$

左边是$k$的指数函数，底数大于$1$，所以这只对有限个$k$成立。每个$k$只给出一个值，分数就只有有限个。
:::

读法：$e$的好分数，只比「人人都有」的$\frac1{q^2}$好一点点，好不出一个幂次。

$\pi$的无理指数难求得多，它的部分商没有人看出规律。2020 年发表的界是$\mu(\pi)$小于$7.1033$。2026 年 10 月有了$\mu(\pi)=2$的机器证明，已经独立核过，这里不证。谁核过、有没有人读懂，见[机器怎样核对证明](lesson:math.number-theory.machine-checked-proofs)。

### 代数数和超越数

$\sqrt2$是无理数，可它不神秘，它是$x^2-2=0$的根。$e$会不会也是某个方程的根，只是次数高一些？

::anchor{id="def-algebraic-number"}
设$\alpha$是复数。假如有不全为$0$的整数$c_0,c_1,\dots,c_m$，使$c_0+c_1\alpha+\cdots+c_m\alpha^m=0$，就说$\alpha$是:term[代数数]{id="math.number-theory.algebraic-number"}（algebraic number）。不是代数数的复数，叫作:term[超越数]{id="math.number-theory.transcendental-number"}（transcendental number）。

读法：代数数总有一个整系数的方程写得住它。超越数没有，次数再高、系数再大也不行。

为什么「不全为$0$」：不然人人都合格。系数写成有理数也一样，乘上公分母就成了整数。边界情况：有理数$\frac ab$是$bx-a$的根，都是代数数，所以超越的实数一定是无理数。反过来不对，$\sqrt2$就是。

有没有超越数？前面说的刘维尔造的数就是，那是第一批，见[域扩张与代数元](lesson:math.abstract-algebra.field-extensions)第 5 题。

可那些数是为此特意造的。$e$的:term[无理指数]{id="math.number-theory.irrationality-exponent"}只有$2$，一点也不出奇，刘维尔的办法够不着它。

### $e$是超越数

$e$是无理数，说的是$c_0+c_1e$不会是$0$。现在要说的是，$c_0+c_1e+\cdots+c_me^m$也不会是$0$。

所以要同时照顾$e,e^2,\dots,e^m$。埃尔米特的恒等式里，$t$可以随便取。$f$不变，取$t=1,2,\dots,m$，各得一个$F(0)e^t-F(t)$。乘在前面的$F(0)$是同一个数，这正是要的。

要它们都小，$f$就得在$[0,m]$上小。要$F(1),\dots,F(m)$都是整数，$f$就得在$1,2,\dots,m$处都有高次的零点。

还得防着许多整数加起来，碰巧抵消成$0$。办法是取一个大素数$p$，在$1,\dots,m$处都放$p$次的零点。原点处故意少一次。这样$F(1),\dots,F(m)$都是$p$的倍数，$F(0)$却不是，就抵消不光了。

::anchor{id="thm-e-transcendental"}
**定理（埃尔米特，1873 年）**　$e$是:term[超越数]{id="math.number-theory.transcendental-number"}（transcendental number）。

:::proof
**证明**：假设有不全为$0$的整数$c_0,\dots,c_m$，使$c_0+c_1e+\cdots+c_me^m=0$。假如$c_0=0$，两边除以$e$，再重新编号，除到常数项不是$0$为止。这样总可以设$c_0\ne0$。这时$m\ge1$。

[素数有无穷多个](lesson:math.logic-sets.proof-methods#thm-infinitely-many-primes)。取素数$p$，比$m$和$|c_0|$都大，令

$$
f(x)=\frac{x^{p-1}(x-1)^p(x-2)^p\cdots(x-m)^p}{(p-1)!},\qquad F=f+f'+f''+\cdots
$$

由[埃尔米特的恒等式](lesson:math.number-theory.transcendental-numbers#thm-hermite-identity)，对$j=0,1,\dots,m$，

$$
F(0)e^j-F(j)=\int_0^jf(x)e^{j-x}\,\dd x.
$$

第$j$个式子乘$c_j$，再全部加起来。$F(0)$后面乘的是$c_0+c_1e+\cdots+c_me^m=0$，消失了：

$$
-\sum_{j=0}^mc_jF(j)=\sum_{j=0}^mc_j\int_0^jf(x)e^{j-x}\,\dd x.
$$

**左边是整数，不是$0$**。用[除以阶乘还是整数](lesson:math.number-theory.transcendental-numbers#thm-factorial-derivatives)那条引理，其中的$n$取$p-1$。

- 先看$j=1,\dots,m$。$f$含因式$(x-j)^p$，不到$p$阶的导数在那里都是零。从$p$阶起，系数都是$p$的倍数。所以$F(j)$是$p$的倍数。
- 再看$j=0$。$f$含因式$x^{p-1}$，不到$p-1$阶的导数都是零。从$p$阶起，又都是$p$的倍数。只剩中间那一阶，它就是$(x-1)^p\cdots(x-m)^p$在原点的值，也就是$\pm(m!)^p$。

素数$p$比$m$大，所以不整除$m!$，也不整除它的幂。可见$F(0)$不是$p$的倍数。又$0<|c_0|<p$，所以$c_0F(0)$也不是$p$的倍数。

于是左边的和里，只有一项不是$p$的倍数。整个和是整数，又不是$p$的倍数，当然不是$0$，绝对值至少是$1$。

**右边很小**。在$[0,m]$上，每个$|x-j|$都不超过$m$。$f$的分子是$(m+1)p-1$个这样的因子相乘。记$M=m^{m+1}$，则$|f|\le\frac{M^p}{(p-1)!}$。

又$e^{j-x}\le e^m$，所以右边的绝对值不超过

$$
\bigl(|c_0|+\cdots+|c_m|\bigr)\,m\,e^m\cdot\frac{M\cdot M^{p-1}}{(p-1)!}.
$$

除了最后的$\frac{M^{p-1}}{(p-1)!}$，别的都和$p$无关。$p$取得足够大，它小于$1$，和左边矛盾。
:::

读法：还是那句「不是零的整数，绝对值至少是 1」。难处在「不是零」，素数$p$就是为它请来的。

埃尔米特原来的证明长得多。这样短的写法，来自希尔伯特（David Hilbert）和赫尔维茨（Adolf Hurwitz）1893 年的简化。

### 走得更远的两条定理

$\pi$满足哪个整系数方程吗？$e^{\sqrt2}$、$\ln2$、$2^{\sqrt2}$呢？下面两条定理管得到它们。证明要用代数整数（algebraic integer），这里不证。

::anchor{id="thm-lindemann-weierstrass"}
**定理（:term[林德曼-魏尔斯特拉斯定理]{id="math.number-theory.lindemann-weierstrass-theorem"}，Lindemann–Weierstrass theorem）**　设$\alpha_1,\dots,\alpha_n$是互不相同的:term[代数数]{id="math.number-theory.algebraic-number"}（algebraic number），$\beta_1,\dots,\beta_n$是都不为$0$的代数数。则${\beta_1e^{\alpha_1}+\cdots+\beta_ne^{\alpha_n}\ne0}$。特别地，$\alpha$是不为$0$的代数数时，$e^\alpha$是:term[超越数]{id="math.number-theory.transcendental-number"}（transcendental number）。

读法：$e$的指数上放代数数，只要不是$0$，出来的就不是代数数。后一句由前一句来：假如${e^\alpha=\beta}$是代数数，那么${1\cdot e^\alpha-\beta\cdot e^0=0}$，就违反了前一句。

代数数可以不是实数，这时$e^\alpha$照[复指数](lesson:math.complex-analysis.complex-exponential)理解。这就管到了$\pi$。假如$\pi$是代数数，$i\pi$也是，因为[代数数的积还是代数数](lesson:math.abstract-algebra.field-extensions#thm-algebraic-subfield)。可欧拉说$e^{i\pi}=-1$，它不是超越数，矛盾。

所以$\pi$是超越数，这是林德曼（Ferdinand von Lindemann）1882 年证出的。用尺规[化圆为方](lesson:math.abstract-algebra.constructibility#thm-squaring-circle)做不到，两千多年的问题到此为止。

::anchor{id="thm-gelfond-schneider"}
**定理（:term[格尔丰德-施奈德定理]{id="math.number-theory.gelfond-schneider-theorem"}，Gelfond–Schneider theorem）**　设$\alpha,\beta$是实的代数数，$\alpha>0$，$\alpha\ne1$，$\beta$是无理数。则$\alpha^\beta$是超越数。

读法：代数数的无理代数次方，不再是代数数。所以$2^{\sqrt2}$是超越数。$\alpha\ne1$不能丢，$1^{\sqrt2}=1$。$\beta$无理也不能丢，$2^{1/2}=\sqrt2$是代数数。

它回答的是希尔伯特 1900 年提出的第七个问题。格尔丰德（Alexander Gelfond）和施奈德（Theodor Schneider）1934 年各自证出。

## 几何图像

![四条曲线，横轴从 0 到 π，纵轴从 0 到 3。标着 n = 2 的一条最高，中间略超过 3。n = 4 的一条中间在 1.5 左右。n = 6 的一条中间约 0.3，两头大段贴着横轴。标着 n = 12 的一条用强调色画粗，从头到尾和横轴分不开](niven.svg)

图里是$\frac{x^n(\pi-x)^n}{n!}$，$n=2,4,6,12$。$n=12$时，最高处也只有约$0.0001$，压得和横轴分不开了。

尼文的$f$就是它再乘上$b^n$。乘的数再大也是固定的$b$自乘$n$次，挡不住$n!$，所以曲线迟早要塌下去。

图上看不见的是另一半。假如$\pi=\frac ab$，曲线塌得再扁，乘上$b^n$、再乘上$\sin x$以后，它下面那块面积也得是正整数。正整数不能跟着塌，这就是矛盾。

## 例题

### 例 1　欧拉没有证的一句话

1748 年，欧拉在书里谈对数，设底$a$和真数$b$都是有理数。他说，$b$的对数只要不是有理数，就也不能用根式写出来。所以应当归到超越的量里去。

（1）他没有给出证明。用这一节的定理，把「对数不是有理数，就是:term[超越数]{id="math.number-theory.transcendental-number"}（transcendental number）」证出来。

（2）$\log_23$和$\log_48$各是哪一种？$\ln2$和$\sqrt[3]e$呢？

（3）$e+\pi$呢？

**为什么想到这么做**：对数是指数，$a^{\log_ab}=b$。:term[格尔丰德-施奈德定理]{id="math.number-theory.gelfond-schneider-theorem"}管的正是乘方。指数是无理的:term[代数数]{id="math.number-theory.algebraic-number"}（algebraic number）时，结果不会是代数数。可$b$偏偏是有理数。

**推导**：（1）设$a,b$是正有理数，$a\ne1$。记$\beta=\log_ab$，它不是有理数。

假如$\beta$是代数数，它就是无理的代数数。由[格尔丰德-施奈德定理](lesson:math.number-theory.transcendental-numbers#thm-gelfond-schneider)，$a^\beta$是超越数。可$a^\beta=b$是有理数，矛盾。所以$\beta$是超越数。

（2）先看$\log_23$是不是有理数。它大于$0$。假如它是$\frac mn$，$m,n$是正整数，就有$2^m=3^n$，左边是偶数，右边是奇数，矛盾。所以它不是有理数，由（1），是超越数。

$8=4^{3/2}$，所以$\log_48=\frac32$，是有理数。真数不是底的整数次幂，对数也可以是有理数。

$\ln2$的底是$e$，不是有理数，（1）用不上，改用[林德曼-魏尔斯特拉斯定理](lesson:math.number-theory.transcendental-numbers#thm-lindemann-weierstrass)。假如$\ln2$是代数数，它不是$0$，$e^{\ln2}=2$就是超越数，矛盾。所以$\ln2$是超越数。

$\sqrt[3]e=e^{1/3}$，$\frac13$是不为$0$的代数数，所以它是超越数。

（3）只凭这两条定理，判断不了。要直接用它们，得先把$e+\pi$写成$e$的代数数次方，或者代数数的代数数次方。看不出怎样写，两条就都套不上。

也不能因为$e$和$\pi$都是超越数，就说和也是。$\pi$和$1-\pi$都是超越数，和却是$1$。这个数的来龙去脉，见[域扩张与代数元](lesson:math.abstract-algebra.field-extensions)第 8 题。

**这个结果意味着什么**：欧拉说对了，可他说的只是不能用根式写出，这比不是代数数弱。补齐中间这一段，等了 186 年。

### 例 2　$e$有没有自己的$\frac{355}{113}$

一个分数$\frac pq$，用$q^2$乘误差给它打分，越低越划算。$\pi$的$\frac{355}{113}$约得$0.003406$分，分母才三位数。

（1）$\frac{2721}{1001}$是$e$的第几个:term[渐近分数]{id="math.number-theory.convergent"}（convergent）？误差和得分各约多少？

（2）$e$有没有得分不高于它的分数？有的话，不用机器，说出分母至少有几百位。

**为什么想到这么做**：$q_k$处的得分，大约是下一个:term[部分商]{id="math.number-theory.partial-quotient"}（partial quotient）的倒数。$\pi$的第 4 个部分商就是$292$。$e$的部分商要排着队涨上去，涨到这么大得等很久。

**推导**：（1）部分商是$2,1,2,1,1,4,1,1,6,1,1,8,\dots$。用递推式算，

| $k$ | $6$ | $7$ | $8$ | $9$ | $10$ | $11$ |
| --- | --- | --- | --- | --- | --- | --- |
| $a_k$ | $1$ | $1$ | $6$ | $1$ | $1$ | $8$ |
| $p_k$ | $106$ | $193$ | $1264$ | $1457$ | $2721$ | $23225$ |
| $q_k$ | $39$ | $71$ | $465$ | $536$ | $1001$ | $8544$ |

所以它是第$10$个，编号从零算起。由误差定理，误差在$\frac1{1001\times9545}$和$\frac1{1001\times8544}$之间，约是$1.1\times10^{-7}$。得分在$0.104$和$0.118$之间，是$\frac{355}{113}$的三十倍以上。

（2）得分低于$\frac12$时，由[勒让德判据](lesson:math.number-theory.continued-fractions#thm-legendre-criterion)，分数的值等于某个渐近分数。没有约分的，得分只会更高，所以只看$\frac{p_k}{q_k}$。

前面算过，它的得分大于$\frac1{a_{k+1}+2}$。$\frac{355}{113}$的得分不到$0.0034064$。要不比它高，就要

$$
a_{k+1}+2>\frac1{0.0034064}>293.5,
$$

所以$a_{k+1}\ge292$。$e$的部分商里，大的都是$a_{3n-1}=2n$。头一个够大的在$n=146$处，是$a_{437}$。所以$k\ge436$。

再看$q_{436}$有多大。由递推式，$q_{3n-1}\ge2nq_{3n-2}$。又$q_{3n+1}=q_{3n}+q_{3n-1}\ge2q_{3n-1}$。合起来，$q_{3n+1}\ge4nq_{3n-2}$。

从$q_1=1$乘到$n=145$，

$$
q_{436}\ge4^{145}\times145!\approx1.6\times10^{339}.
$$

所以分母至少有$340$位。这样的分数是有的：部分商没有上限，得分又小于$\frac1{a_{k+1}}$，要多低有多低。

340 位是手算的下界。用机器一个个算过去，头一个够格的是第$439$个渐近分数，分母有 344 位。

**这个结果意味着什么**：$\pi$的好运，三位数的分母就碰上了。$e$也有同样划算的分数，却要等到分母有三百四十多位。得分可以任意低，低得却极慢，这就是$\mu(e)=2$的样子。

## 常见误区

- 「小数看了很久看不出循环，就是无理数。」$\frac1{97}$的循环节长 96 位，只看前九十位，第二遍还没有开始。小数看多长都不是证明，要的是判据里那样一串整数。
- 「:term[超越数]{id="math.number-theory.transcendental-number"}（transcendental number）很稀罕，只有$e$、$\pi$几个。」正相反，[代数数排得成一列，实数排不成](lesson:math.logic-sets.countable-subsets)，见那里第 6 题。绝大多数实数是超越数，稀罕的是证明。
- 「:term[无理指数]{id="math.number-theory.irrationality-exponent"}（irrationality exponent）越大，就越无理、越难逼近。」反了。指数大，说明有特别好的分数，是容易逼近。最难逼近的黄金比，指数恰好是无理数里最小的$2$。
