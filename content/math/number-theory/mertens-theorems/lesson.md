---
id: math.number-theory.mertens-theorems
title: |
  梅滕斯定理
goal: |
  会估计素数的倒数和、素数的乘积，并说明一个典型的整数有几个素因数。
prerequisites: [math.number-theory.chebyshev-estimates]
minutes: 80
summary: |
  不超过$x$的素数，倒数和约是$\ln\ln x+0.2615$。
status: reviewed
---

## 这一节要回答的问题

哈代（G. H. Hardy）和拉马努金（Srinivasa Ramanujan）都留意过一件事。随手碰到的数，比如汽车的牌号、火车车厢的编号，拿来分解，素因数往往少得出奇。

这有点怪。一半的数能被 2 整除，三分之一能被 3 整除，六分之一两个都行。照这样看，大多数的数该有一长串素因数才对。

随便挑一个 100 位的数。平均下来，它有几个不同的素因数？先猜一猜：是几十个，还是几个？

## 讲解

这一节里，$p$、$q$总是素数。$n$是正整数，$x$是实数。求和号、连乘号下面写着$p$，就是只取素数。$\gamma$是[欧拉常数](lesson:math.number-theory.partial-summation#thm-harmonic-sum)（Euler's constant），约是 0.5772。

### 换成素数来数

::anchor{id="def-omega"}
$n$的不同素因数的个数，记作$\omega(n)$。重复的也算进去，得到的个数记作$\Omega(n)$。

例如${1200=2^4\times3\times5^2}$，所以${\omega(1200)=3}$，${\Omega(1200)=7}$。边界情况：1 没有素因数，两个都是 0。

为什么要两种：${2187=3^7}$，${\omega=1}$，${\Omega=7}$。它只有一种素因数，拆开来却有七个。先数$\omega$，后面会看到，对多数的数来说，两种数法差得不多。

1 到 30 的数，$\omega$加起来是多少？不必一个个分解。[数因数总数](lesson:math.number-theory.partial-summation)的时候，我们换过一次方向，从因数那边数。这回从素数那边数。

2 给 15 个数各添 1，3 给 10 个数各添 1，5 给 6 个数各添 1。照这样，

$$
15+10+6+4+2+2+1+1+1+1=43.
$$

30 个数，平均每个有 1.43 个不同的素因数。一般地，

$$
\sum_{n\le x}\omega(n)=\sum_{p\le x}\left\lfloor\frac xp\right\rfloor.
$$

去掉取整，每项丢的不到 1，一共丢不到$\pi(x)$。由[切比雪夫估计](lesson:math.number-theory.chebyshev-estimates#thm-chebyshev-bounds)，${\pi(x)=O\left(\frac x{\ln x}\right)}$。除以$x$，$x$以内的数，$\omega$的平均值就是

$$
\sum_{p\le x}\frac1p+O\left(\frac1{\ln x}\right).
$$

哈代的疑惑，变成了一道加法：$\frac12+\frac13+\frac15+\frac17+\cdots$，加到$x$为止，有多大？

全体整数的倒数，加到$x$约是$\ln x$。素数只是其中的一部分，剩下多少？

1737 年，欧拉（Leonhard Euler）说，素数的倒数和是无穷大，可是比整数的倒数和小得多，好像是后者的对数。他在末尾写道，这个和等于$\ln\ln\infty$。

$\infty$代不出数来。要的是一条对每个$x$都说得准的式子。1874 年，梅滕斯（Franz Mertens）证出了这样的式子。

### 拿阶乘当秤

切比雪夫估计能不能直接用？它只把$\pi(x)$夹在两个常数倍之间。从它出发，倒数和也只能夹在$\ln\ln x$的两个常数倍之间，不够准。

换个想法：哪里会自己冒出$\frac1p$来？1 到$n$里，$p$的倍数约占$\frac1p$。所以把$n!$分解，$p$约出现$\frac np$次。

拿 30 试一次：

$$
30!=2^{26}\times3^{14}\times5^7\times7^4\times11^2\times13^2\times17\times19\times23\times29.
$$

30 除以 5 是 6，这里 5 出现 7 次，因为 25 多出了一个。大一点的素数，次数正好是$\frac{30}p$取整。

现在把$n!$当成一杆秤，两头各说一句话。

- 它有多大：$n$个数相乘，每个都不超过$n$，所以${n!\le n^n}$。
- 谁整除它：每个${p\le n}$，至少出现$\left\lfloor\frac np\right\rfloor$次。这些素数的幂乘起来，记作$D$，$D$也整除$n!$。

$\frac{n!}D$是正整数，不小于 1。所以${D\le n!\le n^n}$，取对数，

$$
\sum_{p\le n}\left\lfloor\frac np\right\rfloor\ln p\le n\ln n.
$$

取整去掉，每个素数至多丢$\ln p$，一共至多丢$\theta(n)$。[$\theta$的上界](lesson:math.number-theory.chebyshev-estimates#thm-theta-upper)说它小于$n\ln4$。两边除以$n$，

$$
\sum_{p\le n}\frac{\ln p}p<\ln n+\ln4.
$$

几行就得到了一条上界。素数太多，$n!$就装不下。用的又是那句老话：不是零的整数，绝对值至少是 1。

一个整数，大小管着它，整除也管着它，两边一比就有话说。换一个更巧的整数，还能问出更深的事，[没有西格尔零点](lesson:math.number-theory.no-siegel-zeros)就是这样证的。

反过来，$n!$里只有素数，别无他物。素数太少，就乘不出它。所以下界也该有。

上面那本账，每个素数只记了头一笔，是$\left\lfloor\frac np\right\rfloor$次。$30!$里的 5 出现 7 次，25 带来的那一次就没有记。把$p^2$、$p^3$这些幂的倍数也补记进去，账就平了，不等号变成等号。

下面的证明，用的还是这本账，只是记全了。那里的求和号按$d$来加。${d=p}$是头一笔，${d=p^2}$、${d=p^3}$是补记的。等号两边都看得清，上界、下界就一起有了。

::anchor{id="thm-mertens-first"}
**定理**　设${x\ge1}$，则${\sum_{p\le x}\frac{\ln p}p=\ln x+O(1)}$。

:::proof
**证明**：${1\le x<2}$时左边是 0，$\ln x$不超过$\ln2$，对。以下设${x\ge2}$，记${N=\lfloor x\rfloor}$。

[算术函数与莫比乌斯反演](lesson:math.number-theory.arithmetic-functions#thm-mangoldt-sum)的末尾，把$\ln(N!)$按:term[冯·曼戈尔特函数]{id="math.number-theory.von-mangoldt-function"}（von Mangoldt function）分了账。$d$的倍数里，不超过$N$的和不超过$x$的一样多，所以

$$
\ln(N!)=\sum_{d\le x}\left\lfloor\frac xd\right\rfloor\Lambda(d).
$$

左边的大小，由[$\sum\ln n$的公式](lesson:math.number-theory.partial-summation#thm-log-sum)，是${x\ln x+O(x)}$。

右边去掉取整，丢掉的不超过${\sum_{d\le x}\Lambda(d)=\psi(x)}$。[$\psi$和$\theta$的差](lesson:math.number-theory.chebyshev-estimates#thm-psi-theta)不超过$\sqrt x\ln x$。再用$\theta$的上界，${\psi(x)<x\ln4+\sqrt x\ln x=O(x)}$。所以

$$
x\sum_{d\le x}\frac{\Lambda(d)}d=x\ln x+O(x).
$$

除以$x$，${\sum_{d\le x}\frac{\Lambda(d)}d=\ln x+O(1)}$。

最后去掉平方以上的幂。它们一共至多出

$$
\sum_p\ln p\left(\frac1{p^2}+\frac1{p^3}+\cdots\right)=\sum_p\frac{\ln p}{p(p-1)}\le\sum_{n\ge2}\frac{\ln n}{n(n-1)}.
$$

${\ln n=2\ln\sqrt n\le2\sqrt n}$，${n-1\ge\frac n2}$。所以每项不超过$4n^{-3/2}$，加起来收敛，是一个固定的数。减去它，结论不变。
:::

读法：每个素数记$\frac{\ln p}p$分。加到$x$，总分和$\ln x$只差一个有界的数。

真的加一加：

| $x$ | $10^2$ | $10^3$ | $10^4$ | $10^5$ | $10^6$ |
| --- | --- | --- | --- | --- | --- |
| 总分 | 3.369 | 5.610 | 7.891 | 10.184 | 12.484 |
| 总分减$\ln x$ | $-1.236$ | $-1.298$ | $-1.319$ | $-1.329$ | $-1.332$ |

切比雪夫估计里，主项前面的常数只夹在 0.69 和 1.39 之间。这里主项前面的常数恰好是 1。换了一个问法，就准了。

### 把对数换成 1

要的是$\sum\frac1p$，手上是$\sum\frac{\ln p}p$。每个素数的分数，还要除以自己的$\ln p$。

单个的素数毫无规律，累计的总分却很规矩。这正是:term[分部求和]{id="math.number-theory.summation-by-parts"}（summation by parts）的用处。

先粗算。假如总分恰好是$\ln t$，那么$t$走一小段，总分添$\frac{\dd t}t$。除以$\ln t$，倒数和就添$\frac{\dd t}{t\ln t}$。积起来是$\ln\ln t$，欧拉的两层对数，就是这样来的。

::anchor{id="thm-mertens-second"}
**定理**　有一个常数$M$，使每个${x\ge2}$都满足${\sum_{p\le x}\frac1p=\ln\ln x+M+O\left(\frac1{\ln x}\right)}$。$M$叫作:term[梅滕斯常数]{id="math.number-theory.mertens-constant"}（Meissel–Mertens constant），约是 0.2615。

:::proof
**证明**：对${t\ge1}$，记${A(t)=\sum_{p\le t}\frac{\ln p}p=\ln t+E(t)}$。由[刚证的定理](lesson:math.number-theory.mertens-theorems#thm-mertens-first)，有常数$C$使${|E(t)|\le C}$。

$n$是素数时取${a_n=\frac{\ln n}n}$，否则取 0。再取${f(t)=\frac1{\ln t}}$。它在 1 处没有定义，所以用[阿贝尔求和公式](lesson:math.number-theory.partial-summation#thm-abel-summation)里从$\frac32$加到$x$的写法。${t<2}$时${A(t)=0}$，于是

$$
\sum_{p\le x}\frac1p=\frac{A(x)}{\ln x}+\int_2^x\frac{A(t)}{t(\ln t)^2}\,\dd t.
$$

代进${A(t)=\ln t+E(t)}$，右边是

$$
1+\frac{E(x)}{\ln x}+\int_2^x\frac{\dd t}{t\ln t}+\int_2^x\frac{E(t)}{t(\ln t)^2}\,\dd t.
$$

第一个积分是${\ln\ln x-\ln\ln2}$。

第二个积分，被积函数记作$h(t)$，它只在素数处有跳跃，一段一段地积就行。它的大小不超过$\frac C{t(\ln t)^2}$，而${\int_x^{+\infty}\frac{\dd t}{t(\ln t)^2}=\frac1{\ln x}}$。所以积到$+\infty$时[绝对收敛](lesson:math.calculus.improper-integrals#def-absolute-convergence)，从$x$截断，差的不超过$\frac C{\ln x}$。

绝对收敛的定义，写的是连续函数。$h$有跳跃，道理一样。${h+|h|}$在 0 和$2|h|$之间，积分随上限只增不减，又有上界，所以有极限。$|h|$的积分也是这样，两个相减，就是$h$的积分。

合起来，取${M=1-\ln\ln2+\int_2^{+\infty}\frac{E(t)}{t(\ln t)^2}\,\dd t}$，误差是$O\left(\frac1{\ln x}\right)$。
:::

读法：素数的倒数加到$x$，约是${\ln\ln x+0.2615}$。它没有上限，可是涨得极慢。

现在回答开头的问题。${\ln\ln10^{100}\approx5.44}$，再添上 0.26，就是 5.70。

这是$10^{100}$以内的平均数。$10^{99}$以内的平均数是 5.69，几乎一样。所以单看 100 位的数，平均也约是 5.70，不到 6 个不同的素因数。

哈代的疑惑，出在「照这样看」四个字上。2 真的管住了一半的数，可是后面的素数管得越来越少。

100 以内的素数，倒数加起来已经有 1.80。从 100 往后，直到$10^{100}$，全部的素数合起来，只再添 3.90。

### 逐个素数筛下去，还剩多少

加法问完了，再问乘法。[$\varphi$的公式](lesson:math.number-theory.arithmetic-functions#thm-phi-product)说，2 筛掉一半，留下的里面 3 再筛掉三分之一。把不超过$x$的素数都筛一遍，剩下的比例是

$$
\prod_{p\le x}\left(1-\frac1p\right).
$$

$-\ln\left(1-\frac1p\right)$约是$\frac1p$，而倒数和约是$\ln\ln x$。所以这个乘积，大致是$\frac1{\ln x}$的常数倍。这个常数是多少？拿乘积乘上$\ln x$看看：

| $x$ | $10^2$ | $10^3$ | $10^4$ | $10^5$ | $10^6$ |
| --- | --- | --- | --- | --- | --- |
| 乘积 | 0.1203 | 0.0810 | 0.0609 | 0.0488 | 0.0406 |
| 乘上$\ln x$ | 0.5541 | 0.5593 | 0.5608 | 0.5613 | 0.5614 |

它好像要停在 0.5615 上。这个数认得出来，是${e^{-\gamma}=0.56146\cdots}$。

可是$\gamma$是${1+\frac12+\frac13+\cdots}$的零头，那里面是全体整数，一个素数也没有提。它怎么会钻到素数的乘积里来？

先看清差在哪里。对${0\le u\le\frac12}$，记${g(u)=-\ln(1-u)-u}$。${g(0)=0}$，${g'(u)=\frac u{1-u}}$在 0 和$2u$之间，所以

$$
0\le g(u)\le u^2,
$$

并且$g$不减。$g\left(\frac1p\right)$就是用$\frac1p$代替$-\ln\left(1-\frac1p\right)$时丢掉的一点。它不超过$\frac1{p^2}$，所以${B=\sum_pg\left(\frac1p\right)}$收敛。

乘积取对数，常数就是${M+B}$。要它等于$\gamma$，得证明下面这条。

::anchor{id="thm-mertens-constant"}
**定理**　:term[梅滕斯常数]{id="math.number-theory.mertens-constant"}${M=\gamma-B}$，其中$\gamma$是欧拉常数，${B=\sum_p\left(-\ln\left(1-\frac1p\right)-\frac1p\right)}$，$p$取遍全部素数。

想法是把两个零头放在一起比。素数的倒数加到$e^t$，约是${\ln t+M}$。整数的倒数加到$t$，约是${\ln t+\gamma}$。素数要加到$e^t$那么远，是为了让两个和的主项都是$\ln t$，一减就消掉。

消掉以后，两个和的差趋于${M-\gamma}$。可是这个差等于几，直接减看不出来。

所以换个量法。给差乘上一个慢慢衰减的权$e^{-\delta t}$，从 0 积到$+\infty$，再乘上$\delta$，得到一个平均数。$\delta$越小，权衰减得越慢，平均数就越由很远的地方说了算。让$\delta$趋于 0，用两种办法求它的极限：

- 一种是直接看，得到${M-\gamma}$。
- 另一种是真的去算。素数那一半是${\sum_p\frac1{p^{1+\delta}}}$。靠唯一分解，它和${\ln Z}$联系得起来，这里${Z=\sum_n\frac1{n^{1+\delta}}}$，两者的差趋于$B$。
- $\ln Z$约是$\ln\frac1\delta$，正好和整数那一半相消。算出来就只剩$-B$。

证明有八步。可以先跳过，后面只用${M+B=\gamma}$这个结论。

:::proof
**证明**：对${t\ge0}$，记${P(t)=\sum_{p\le e^t}\frac1p}$，${H(t)=\sum_{n\le t}\frac1n}$。差记作${G(t)=P(t)-H(t)}$。设${\delta>0}$，看

$$
I(\delta)=\delta\int_0^{+\infty}e^{-\delta t}G(t)\,\dd t.
$$

用两种办法求它在${\delta\to0^+}$时的极限。

(1) 第一种。设${t\ge1}$。由[素数的倒数和](lesson:math.number-theory.mertens-theorems#thm-mertens-second)与[整数的倒数和](lesson:math.number-theory.partial-summation#thm-harmonic-sum)，两个和的主项都是$\ln t$，常数是$M$和$\gamma$，误差都趋于 0。相减，${G(t)\to M-\gamma}$。

${t<1}$时，$H(t)$是 0，$P(t)$里至多只有 2 的倒数。所以这个差处处有界。

${\delta\int_0^{+\infty}e^{-\delta t}\,\dd t=1}$，因此

$$
I(\delta)-(M-\gamma)=\delta\int_0^{+\infty}e^{-\delta t}\bigl(G(t)-(M-\gamma)\bigr)\,\dd t.
$$

任给${\varepsilon>0}$。有一个$T$，在它以后，括号的大小不超过$\varepsilon$。这一段积出来也不超过$\varepsilon$。

$T$以前，括号的大小不超过某个常数$C$。积出来不超过$\delta TC$，随$\delta$趋于 0。所以${I(\delta)\to M-\gamma}$。

(2) 第二种，先算素数的一半。$n$是素数时取${a_n=\frac1n}$，否则取 0，${f(t)=t^{-\delta}}$。由阿贝尔求和公式，

$$
\sum_{p\le X}\frac1{p^{1+\delta}}=X^{-\delta}P(\ln X)+\delta\int_1^XP(\ln t)\,t^{-\delta-1}\,\dd t.
$$

令${X\to\infty}$。$P(\ln X)$只有$\ln\ln X$那么大，所以第一项趋于 0。换元${t=e^u}$，

$$
\sum_p\frac1{p^{1+\delta}}=\delta\int_0^{+\infty}e^{-\delta u}P(u)\,\dd u.
$$

(3) 再算整数的一半。取${a_n=\frac1n}$，${f(t)=e^{-\delta t}}$，同样得

$$
\sum_{n\ge1}\frac{e^{-\delta n}}n=\delta\int_0^{+\infty}e^{-\delta t}H(t)\,\dd t.
$$

左边是${-\ln(1-e^{-\delta})}$，这一点放到第 (8) 步再验。两半相减，

$$
I(\delta)=\sum_p\frac1{p^{1+\delta}}+\ln(1-e^{-\delta}).
$$

(4) 用唯一分解。记${s=1+\delta}$，${Z=\sum_{n\ge1}\frac1{n^s}}$。取定$y$和$K$，${2^K>y}$，把有限个括号乘开：

$$
\prod_{p\le y}\left(1+\frac1{p^s}+\frac1{p^{2s}}+\cdots+\frac1{p^{Ks}}\right).
$$

每一项是一个$\frac1{n^s}$。[整数的素因数分解只有一种](lesson:math.abstract-algebra.divisibility)（那一节第 5 题）。所以同一个$n$不会出现两次，乘积不超过$Z$。

不超过$y$的$n$，素因数也都不超过$y$。每个素因数的次数都小于$K$，因为${2^K>y}$。所以这些$n$全在里面，乘积不小于${\sum_{n\le y}\frac1{n^s}}$。令${K\to\infty}$，每个括号趋于$\frac1{1-p^{-s}}$，得

$$
\sum_{n\le y}\frac1{n^s}\le\prod_{p\le y}\frac1{1-p^{-s}}\le Z.
$$

再令${y\to\infty}$，夹出的极限是$Z$。取对数，用$g$的定义，

$$
\ln Z=\sum_p-\ln\left(1-\frac1{p^s}\right)=\sum_p\frac1{p^s}+\sum_pg\left(\frac1{p^s}\right).
$$

(5) $Z$有多大？和曲线$t^{-1-\delta}$下的面积比，${\int_1^{+\infty}t^{-1-\delta}\,\dd t=\frac1\delta}$，所以${\frac1\delta\le Z\le1+\frac1\delta}$。于是${\ln Z+\ln\delta\to0}$。

(6) 最后一个和趋于$B$。$g$不减，${p^{-s}<\frac1p}$，所以每一项都不超过$g\left(\frac1p\right)$。

任给${\varepsilon>0}$。取$Y$，使${p>Y}$的那些项加起来不到$\varepsilon$。${p\le Y}$的只有有限项，${\delta\to0^+}$时各自趋于$g\left(\frac1p\right)$。所以这个和与$B$的差，最终不超过$2\varepsilon$。

(7) 把 (4) 代进 (3)，再添上又减去$\ln\delta$：

$$
I(\delta)=(\ln Z+\ln\delta)-\sum_pg\left(\frac1{p^s}\right)+\ln\frac{1-e^{-\delta}}\delta.
$$

三项依次趋于 0、$-B$、0。所以${I(\delta)\to-B}$。和 (1) 一比，${M-\gamma=-B}$。

(8) 补上 (3) 里欠的一步。设${0<z<1}$，把${\frac1{1-v}=1+v+\cdots+v^{N-1}+\frac{v^N}{1-v}}$从 0 积到$z$，得

$$
-\ln(1-z)=\sum_{n=1}^N\frac{z^n}n+\int_0^z\frac{v^N}{1-v}\,\dd v.
$$

最后一项不超过$\frac{z^{N+1}}{(N+1)(1-z)}$，${N\to\infty}$时趋于 0。取${z=e^{-\delta}}$，就是 (3) 里要的。
:::

读法：$\gamma$是整数那边的零头，$M$是素数这边的零头。整数都由素数乘成，所以两个零头只差一笔算得清的账。

这笔账约是${B=0.3157}$，而${0.5772-0.3157=0.2615}$。一百万以内的素数全加上，$B$就准到了七位小数。

梅滕斯没有这样硬加。他把$B$改写成一串对数，取的是$\sum\frac1{n^2}$、$\sum\frac1{n^3}$这类和的对数。那些和早有人算好了表。1874 年，他用十五位的表，把$M$算到了 0.2614972128。

::anchor{id="thm-mertens-third"}
**定理**　设${x\ge2}$，则${\prod_{p\le x}\left(1-\frac1p\right)=\frac{e^{-\gamma}}{\ln x}\left(1+O\left(\frac1{\ln x}\right)\right)}$。

:::proof
**证明**：取对数，变号，

$$
-\ln\prod_{p\le x}\left(1-\frac1p\right)=\sum_{p\le x}\frac1p+\sum_{p\le x}g\left(\frac1p\right).
$$

第一个和是${\ln\ln x+M+O\left(\frac1{\ln x}\right)}$。第二个和离$B$还差一条尾巴，不超过${\sum_{n>x}\frac1{n^2}}$，也就是$O\left(\frac1x\right)$。

${M+B=\gamma}$，所以右边是${\ln\ln x+\gamma+O\left(\frac1{\ln x}\right)}$。变回指数。$y$有界时${e^y=1+O(|y|)}$，所以误差成了乘上去的${1+O\left(\frac1{\ln x}\right)}$。
:::

读法：不超过$x$的素数全筛一遍，剩下的约是$\frac{0.56}{\ln x}$。筛到一百万，还剩 4%。

::anchor{id="def-mertens-theorems"}
三条结论合起来，叫作:term[梅滕斯定理]{id="math.number-theory.mertens-theorems"}（Mertens' theorems）。${x\ge2}$时，${\sum_{p\le x}\frac{\ln p}p=\ln x+O(1)}$，${\sum_{p\le x}\frac1p=\ln\ln x+M+O\left(\frac1{\ln x}\right)}$，${\prod_{p\le x}\left(1-\frac1p\right)\sim\frac{e^{-\gamma}}{\ln x}}$。

后面照次序，把它们叫作第一、第二、第三定理。

### 多数的数，离平均不远

平均有 5.70 个，不等于多数的数有五六个。[因数的个数](lesson:math.number-theory.partial-summation)就是前车之鉴：一百万以内平均 14 个，中位数却只有 8 个，平均数是被少数的数拉上去的。素因数的个数会不会也这样？

那就要量一量，各个数离平均有多远。把差平方，再加起来。1934 年，图兰（Pál Turán）这样量了一次。

::anchor{id="thm-turan"}
**定理（图兰，1934 年）**　设${x\ge16}$，则${\sum_{n\le x}\bigl(\omega(n)-\ln\ln x\bigr)^2=O(x\ln\ln x)}$。

条件${x\ge16}$是为了让${\ln\ln x\ge1}$，这样有界的误差才并得进$O(\ln\ln x)$。

:::proof
**证明**：记${L=\ln\ln x\ge1}$。由第二定理，${\sum_{p\le x}\frac1p=L+O(1)}$。

先求和。前面算过，${\sum_{n\le x}\omega(n)=\sum_{p\le x}\left\lfloor\frac xp\right\rfloor}$，去掉取整丢的不到$x$。所以它是${xL+O(x)}$。

再求平方和。$\omega(n)^2$数的是素数对$(p,q)$，两个都整除$n$，次序算数，可以相同。例如${n=30}$，素因数有 2、3、5，第一个有 3 种选法，第二个也有 3 种，一共 9 对，正是${\omega(30)^2}$。

9 对里，(2,2)、(3,3)、(5,5) 这 3 对两个相同，其余 6 对不同。分开来数。${p=q}$的那些，加起来就是$\sum\omega(n)$。

${p\ne q}$时，两个都整除$n$，就是乘积$pq$整除它。这样的数，$x$以内不超过$\frac x{pq}$个。所以

$$
\sum_{n\le x}\omega(n)^2\le x\left(\sum_{p\le x}\frac1p\right)^2+xL+O(x)=xL^2+O(xL).
$$

把要求的平方展开。$n$至多有$x$个，所以它不超过

$$
xL^2+O(xL)-2L\bigl(xL+O(x)\bigr)+xL^2=O(xL).
$$

$xL^2$的几项正好消掉。
:::

读法：平均到每个数身上，差的平方只有$\ln\ln x$的常数倍。所以通常的差，不超过$\sqrt{\ln\ln x}$的某个常数倍。和$\ln\ln x$自己比，$x$越大，它越不起眼。

::anchor{id="thm-hardy-ramanujan"}
**定理（哈代-拉马努金，1917 年）**　任给${\varepsilon>0}$。在${3\le n\le x}$里，满足${|\omega(n)-\ln\ln n|>\varepsilon\ln\ln n}$的$n$的个数除以$x$，${x\to\infty}$时趋于 0。

:::proof
**证明**：记${L=\ln\ln x}$，先和$L$比。设${|\omega(n)-L|\ge h}$的$n$有$k$个。每个在图兰的和里至少出$h^2$，所以有常数$C$，使${kh^2\le CxL}$。取${h=\frac{\varepsilon L}2}$，

$$
\frac kx\le\frac{CL}{h^2}=\frac{4C}{\varepsilon^2L}\to0.
$$

再把$L$换成$\ln\ln n$。不超过$\sqrt x$的$n$只占$\frac1{\sqrt x}$，不去管。对其余的数，$\ln\ln n$都在${L-\ln2}$和$L$之间。

其余的$n$要是满足${|\omega(n)-\ln\ln n|>\varepsilon\ln\ln n}$，就有${|\omega(n)-L|\ge\varepsilon(L-\ln2)-\ln2}$。$L$充分大时，右边不小于$\frac{\varepsilon L}2$，这样的$n$占的比例趋于 0。
:::

读法：几乎所有的数，不同素因数的个数都约是$\ln\ln n$。「几乎所有」的意思是，例外占的比例趋于 0。例外本身可以有无穷多个。取${\varepsilon<1}$，大的素数就个个是例外。

哈代和拉马努金的证明长得多。图兰的办法后来大有用处，学概率论时会再见到最后这一行计数，那里叫:term[切比雪夫不等式]{id="math.probability.chebyshev-inequality"}（Chebyshev's inequality）。

还可以再问：和$\ln\ln n$差出来的部分，是怎样分布的？1939 年 3 月，卡茨（Mark Kac）在普林斯顿演讲，把答案当成猜想讲了出来。埃尔德什（Paul Erdős）就坐在下面。据卡茨回忆，演讲还没有完，他已经证好了。

答案是钟形曲线。把${\omega(n)-\ln\ln n}$除以$\sqrt{\ln\ln n}$，在不超过$x$的数里看它怎样分布。${x\to\infty}$时，这个分布趋于标准的:term[正态分布]{id="math.probability.normal-distribution"}（normal distribution）。这是定理，这里不证。

### 还清一笔旧账

[大$O$记号与分部求和](lesson:math.number-theory.partial-summation)的末尾，有一句话没有证：典型的数，因数约有$(\ln x)^{\ln2}$个。现在证得出来了。

设${n=p_1^{a_1}\cdots p_k^{a_k}}$，它有${(a_1+1)\cdots(a_k+1)}$个因数。每个括号在 2 和$2^{a_i}$之间，乘起来就是

$$
2^{\omega(n)}\le\tau(n)\le2^{\Omega(n)}.
$$

例如 12 有 6 个因数，夹在${2^2=4}$和${2^3=8}$之间。所以只差一件事：$\Omega$和$\omega$通常差得不多。

::anchor{id="thm-big-omega"}
**定理**　设${x\ge1}$，则${\sum_{n\le x}\bigl(\Omega(n)-\omega(n)\bigr)\le x}$。任给${\varepsilon>0}$，不超过$x$的数里，满足${|\Omega(n)-\ln\ln x|>\varepsilon\ln\ln x}$的占的比例，${x\to\infty}$时趋于 0。$\Omega$换成$\omega$，后一句也对。

:::proof
**证明**：$n$每被一个$p^k$整除，${k\ge2}$，差就添 1。所以差的总和不超过

$$
\sum_p\sum_{k\ge2}\frac x{p^k}=x\sum_p\frac1{p(p-1)}\le x\sum_{n\ge2}\frac1{n(n-1)}=x.
$$

记${L=\ln\ln x}$。差不小于$\frac{\varepsilon L}2$的$n$，由此至多有$\frac{2x}{\varepsilon L}$个，比例趋于 0。

上一个证明的前半，说的是${|\omega(n)-L|\ge\frac{\varepsilon L}2}$的$n$，比例也趋于 0，这已经是对$\omega$的那一句。两种都不占的$n$，两个差加起来不到$\varepsilon L$，所以${|\Omega(n)-L|<\varepsilon L}$。
:::

读法：重复的素因数，平均每个数不到 1 个。连重复的一起数，典型的个数还是约$\ln\ln x$。

::anchor{id="thm-typical-divisors"}
**定理**　任给${\varepsilon>0}$。不超过$x$的数里，满足${(\ln x)^{\ln2-\varepsilon}<\tau(n)<(\ln x)^{\ln2+\varepsilon}}$的占的比例，${x\to\infty}$时趋于 1。

:::proof
**证明**：记${L=\ln\ln x}$。由刚证的定理，可以除去比例趋于 0 的一部分。留下的数，重复的算不算进去，素因数的个数和$L$都相差不超过$\varepsilon L$。

${2^L=(\ln x)^{\ln2}}$。所以$\tau(n)$在$(\ln x)^{(1-\varepsilon)\ln2}$和$(\ln x)^{(1+\varepsilon)\ln2}$之间。${\varepsilon\ln2<\varepsilon}$，而$x$充分大时${\ln x>1}$，这就落在要证的范围里。
:::

读法：平均每个数约有$\ln x$个因数，可是几乎所有的数，因数都比这少得多，因为${\ln2<1}$。$x$越大，低于平均的数占的比例就越接近全部。

为什么$\omega$的平均数可信，$\tau$的不可信？每多一个新的素因数，$\omega$添 1，$\tau$至少翻一番。$\omega$上小小的参差，到了$\tau$那里就成了几倍、几十倍。

## 几何图像

![横轴按 lnln x 画，标着 x 等于 10、100、一千，直到一亿。纵轴是不超过 x 的素数的倒数之和，从 1 标到 3。八个圆点依次在 1.18、1.80、2.20、2.48、2.71、2.89、3.04、3.17 的高度，一条直线 lnln x 加 0.2615 从左下伸到右上。头一个圆点在直线上方一点，其余的看上去都落在直线上](prime-reciprocals.svg)

横轴照$\ln\ln x$画，$x$每变成十倍，往右走的一步都比前一步短。圆点是真的加出来的素数倒数和，直线是${\ln\ln x+0.2615}$。${x=10}$时，圆点还高出 0.08，从 100 起，看上去就都在直线上了。

![直方图，横轴是不同素因数的个数，从 1 到 7，纵轴是一千万以内的数占的百分比。七根柱子依次是 6.7、25.4、36.4、23.9、6.9、0.73、0.02。3 的那一根最高，两边落下去。一条竖的虚线在 2.78 处，紧靠着 3 的左边](omega-histogram.svg)

第二张图把一千万以内的数按$\omega$分堆。虚线是${\ln\ln10^7\approx2.78}$。中间高，两边低，已经有一点钟形的样子。2、3、4 三堆合起来，占了 85.7%。

## 例题

### 例 1　把$\infty$换成一百万

欧拉写下$\ln\ln\infty$，没有代过数。一百万以内有 78498 个素数。不去一个个加，它们的倒数之和约是多少？接着往下加，加到十亿，又添了多少？

**为什么想到这么做**：第二定理给出主项和常数，直接代。后一问是两个和相减，常数$M$消掉，只剩两个$\ln\ln$的差。十亿有九个 0，一百万有六个，取一次对数，就只剩这两个数的比。

**推导**：${\ln10^6\approx13.8155}$，再取一次对数是 2.6258。添上 0.2615，得 2.8873。

真的加一遍，是 2.887328，和公式只差 0.00004。定理保证的误差是$\frac1{\ln x}$的常数倍，这里${\frac1{\ln x}\approx0.07}$。实际准得多，道理要到[零点与素数的误差](lesson:math.number-theory.zeros-and-primes)才看得清。

再往下加。${\ln10^9=\frac96\ln10^6}$，所以添的约是

$$
\ln\ln10^9-\ln\ln10^6=\ln\frac96\approx0.405.
$$

**这说明什么**：一百万到十亿之间，有五千多万个素数。它们的倒数全加起来，还比不上 2 一个数的$\frac12$。这个和没有上限，却几乎看不出它在动。

### 例 2　翻到因数表的末尾

哈代那时的因数表，编到一千万为止。他说，从靠近末尾的地方随手挑几个数，素因数通常是 3 个或 4 个，不是 7 个、8 个。

照$\omega$来数。一千万以内，$\omega(n)$和$\ln\ln10^7$差 3 以上（含 3）的数，至多占百分之几？已知${\bigl(\omega(n)-\ln\ln10^7\bigr)^2}$的平均值是 1.158，这是数出来的。

**为什么想到这么做**：图兰的定理里，$O$藏着一个没有写出的常数，不能拿来算数。差的平方的平均值是数出来的，就不用管那个常数了。差得远的数，在平均里出得多，所以不会太多。

**推导**：设这样的数有$k$个。每个的差平方以后至少是 9，全部的差的平方加起来是${1.158\times10^7}$。所以

$$
9k\le1.158\times10^7,\qquad\frac k{10^7}\le0.129.
$$

至多占 12.9%。

真的有多少？${\ln\ln10^7\approx2.78}$，少 3 个不可能，所以只能是${\omega(n)\ge6}$的数。有 6 个的 72902 个，7 个的 1716 个，8 个的只有 1 个，合起来占 0.75%。那唯一的一个是

$$
9699690=2\times3\times5\times7\times11\times13\times17\times19.
$$

**这说明什么**：界比真值宽了十几倍，可是它只用了一个平均值。哈代的观察也对上了：3 个和 4 个的合起来占六成，7 个以上的，每一万个数里不到两个。

## 常见误区

- 「素数的倒数和发散，所以加起来长得很快。」不对。它没有上限，只是说总会超过任何一个数。要超过 3，得加到 5195977。
- 「$-\ln\left(1-\frac1p\right)$和$\frac1p$差不多，所以筛剩的比例约是$\frac{e^{-M}}{\ln x}$。」不对。每个素数丢一点，合起来是 0.3157。${e^{-M}\approx0.77}$，真的常数是 0.56。
- 「几乎所有的数都这样，所以我手上的这个数也这样。」不对。[哈代-拉马努金定理](lesson:math.number-theory.mertens-theorems#thm-hardy-ramanujan)只管比例。拿到一个写好的数，它可能恰好是例外，要分解了才知道。
