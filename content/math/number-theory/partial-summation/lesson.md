---
id: math.number-theory.partial-summation
title: |
  大$O$记号与分部求和
goal: |
  会用大$O$记号写误差，用分部求和、双曲线法算出算术函数的平均值。
prerequisites: [math.number-theory.arithmetic-functions, math.calculus.comparison-tests, math.calculus.integration-by-parts, math.calculus.infinitesimal-orders]
minutes: 85
summary: |
  $\sum_{n\le x}\tau(n)=x\ln x+(2\gamma-1)x+O(\sqrt x)$，平均约$\ln x$个因数。
status: reviewed
---

## 这一节要回答的问题

把 1 到 100 万的数，一个个去数它有几个因数。平均下来，每个数有 14 个。

可是有 65.7% 的数，因数不到 14 个。按因数的个数从少到多排，正中间的那个数只有 8 个。

这个平均数不用真的数一百万遍，用笔就算得出来。怎样算？它又为什么比大多数的数都高？

## 讲解

这一节里，$x$是不小于 1 的实数。求和号$\displaystyle\sum_{n\le x}$的意思是，$n$取遍不超过$x$的正整数。求和的字母换成$m$、$d$、$k$，也一样。

$\lfloor x\rfloor$是不超过$x$的最大整数。${\{x\}=x-\lfloor x\rfloor}$是$x$的小数部分（fractional part）。

### 换个方向数

先看小的。1 到 20 的数，[因数个数](lesson:math.number-theory.arithmetic-functions#def-divisor-functions)$\tau(n)$加起来是多少？

一个数一个数地分解，太慢。换个方向，从因数那边数。

1 是 20 个数的因数，2 是 10 个数的因数，3 是 6 个数的因数。一般地，把$d$当因数的，就是 1 到 20 里$d$的倍数，有$\left\lfloor\frac{20}d\right\rfloor$个。所以总和是

$$
20+10+6+5+4+3+2+2+2+2+\underbrace{1+\cdots+1}_{10}=66.
$$

一个数也没有分解，总数就有了。同样，对任何$x$都有

$$
\sum_{n\le x}\tau(n)=\sum_{d\le x}\left\lfloor\frac xd\right\rfloor.
$$

取整很讨厌，先把它去掉。每个$\frac xd$取整，丢掉的不到 1。一共至多$x$项，丢掉的总数不到$x$。记${H(x)=\sum_{d\le x}\frac1d}$，于是总和在${xH(x)-x}$和$xH(x)$之间。

$H(x)$的大小，[积分判别法](lesson:math.calculus.comparison-tests#thm-integral-test)那里估过。设$N=\lfloor x\rfloor$，那里得到${\ln(N+1)\le H(x)\le1+\ln N}$。又${N\le x<N+1}$，所以

$$
\ln x\le H(x)\le1+\ln x.
$$

除以$x$，平均数就夹在${\ln x-1}$和${\ln x+1}$之间。$x$是 100 万时，$\ln x$约是 13.8。

大小已经对了，误差还有 1 左右。后面要把它压到千分之一。在这以前，得有一种写误差的办法：说得清误差有多大，又不必每次都拖着一串不等式。

### 大$O$记号

::anchor{id="def-big-o"}
设$f$、$g$在${x\ge x_0}$时有定义，${g(x)\ge0}$。如果有一个不随$x$变的常数$C$，使每个${x\ge x_0}$都满足${|f(x)|\le Cg(x)}$，就说在${x\ge x_0}$上${f(x)=O(g(x))}$，也写作${f(x)\ll g(x)}$。这种写法叫作:term[大$O$记号]{id="math.number-theory.big-o-notation"}（big O notation）。不写范围时，意思是能找到这样的$x_0$。

读法：$f$的大小，到头来超不过$g$的某个固定倍数。倍数是多少，不去管它。

为什么这样定义：我们关心误差长得多快，不关心它前面乘的是 1 还是 7。把常数藏起来，式子才写得短。

用的时候，常把它放在等号右边。${f(x)=h(x)+O(g(x))}$，意思是${f(x)-h(x)=O(g(x))}$。上面的结果就写成

$$
\sum_{n\le x}\tau(n)=xH(x)+O(x),
$$

范围是${x\ge1}$，常数取 1 就行。

等号只能从左往右读：${x=O(x^2)}$对，${x^2=O(x)}$不对。

范围也要对。${\frac1x=O(1)}$在${x\ge1}$上成立，常数取 1。范围往左放到${x\ge0.01}$，常数就得取 100。放到全体${x>0}$，哪个常数也管不住，因为$x$靠近 0 时，$\frac1x$要多大有多大。

又如${1=O(\ln x)}$，在${x\ge1}$上不成立，因为${\ln1=0}$。写成${x\ge2}$就对了，那里$\ln x$不小于$\ln2$。

常数跟着别的量变时，用下标写明。设${\varepsilon>0}$，${x\ge1}$。在${\ln y\le y}$里取${y=x^\varepsilon}$，得${\ln x\le\frac1\varepsilon x^\varepsilon}$。这就写成${\ln x=O_\varepsilon(x^\varepsilon)}$，或者${\ln x\ll_\varepsilon x^\varepsilon}$。

两个$O(g)$相加，还是$O(g)$，常数加起来就行。许多个$O(1)$相加，就容易出错。下面这一段错在哪里？

> 每个$k$都是一个固定的数，所以是$O(1)$。$n$个这样的数相加是$O(n)$，所以${1+2+\cdots+n=O(n)}$。

左边是$\frac{n(n+1)}2$，不是$O(n)$。要管住$k$，常数至少得是$k$，没有一个常数能管住全部。

假如有同一个$C$管住每一项，$n$项之和的大小就不超过$Cn$。上面丢掉的小数部分正是这样，每一个都小于同一个 1。

误差比主项小得多时，两边的比趋于 1。这种情形单独起个名字。

::anchor{id="def-asymptotic"}
设$x$充分大时${g(x)\ne0}$，并且${x\to\infty}$时${\frac{f(x)}{g(x)}\to1}$。就说$f$和$g$:term[渐近相等]{id="math.number-theory.asymptotically-equal"}（asymptotically equal），记作${f\sim g}$。

读法：$x$很大时，两个数差的百分比要多小有多小。

符号和[等价无穷小](lesson:math.calculus.infinitesimal-orders#def-equivalent)（equivalent infinitesimals）一样，看的都是比值。那里两个量都趋于 0，这里它们可以趋于无穷。

边界情况：渐近相等，差不一定小。${x^2+x\sim x^2}$，差却是$x$，越来越大。

上面夹出的两头都除以$x\ln x$，都趋于 1。所以${\sum_{n\le x}\tau(n)\sim x\ln x}$。用白话说，$x$以内的数，平均大约有$\ln x$个因数。

### 按人加，按年加

要把误差压小，先得把$H(x)$算准。这要一件新工具。先看一笔旧账，同一个总数可以有两种加法。

1662 年，格朗特（John Graunt）由伦敦的死亡登记估出一张表。1669 年，洛德韦克·惠更斯（Lodewijk Huygens）写信给哥哥克里斯蒂安（Christiaan Huygens）。信里拿这张表，算人还能活多久。他从头算起的那一步，见[数学期望](lesson:math.probability.expectation)第 1 题。

这里只看活过 26 岁的人，100 个里有 25 个。他把每一段里死去的人，都当成正好死在这一段的正中间：

| 从 26 岁起还能活几年 | 5 | 15 | 25 | 35 | 45 | 55 |
| --- | --- | --- | --- | --- | --- | --- |
| 人数 | 9 | 6 | 4 | 3 | 2 | 1 |
| 累计死去 | 9 | 15 | 19 | 22 | 24 | 25 |

照人头加，9 人各活 5 年，6 人各活 15 年，这样加下去，一共 485 年。除以 25，就是 19.4 年。他信里写的是 19 年零 4 个月。

信里没有第二种加法，我们自己来添：按年加。假如 25 人都再活 55 年，一共是${25\times55=1375}$年。再把没活到的年份扣掉。

从第 5 年到第 15 年，已经死去的 9 人没有份，扣${9\times10}$。往后每段都是 10 年，扣的都是累计死去的人数乘 10：

$$
(9+15+19+22+24)\times10=890.
$$

${1375-890=485}$，一年不差。后一种算法里，每段死几个人没有出现，用的只有累计的人数。

把表里的字换成记号。第$n$段死了$a_n$人，他们还能活$f(n)$年。累计死去${A(n)=a_1+\cdots+a_n}$人。

::anchor{id="thm-summation-by-parts"}
**定理（:term[分部求和]{id="math.number-theory.summation-by-parts"}，summation by parts）**　设$a_1,a_2,\dots$和$f(1),f(2),\dots$是实数或复数，${A(n)=a_1+\cdots+a_n}$。则对每个正整数$N$，${\sum_{n=1}^Na_nf(n)=A(N)f(N)-\sum_{n=1}^{N-1}A(n)\bigl(f(n+1)-f(n)\bigr)}$。

:::proof
**证明**：规定${A(0)=0}$，则${a_n=A(n)-A(n-1)}$。代进左边，拆成两个和。第二个和里把$n$换成${n+1}$，得

$$
\sum_{n=1}^NA(n)f(n)-\sum_{n=0}^{N-1}A(n)f(n+1).
$$

第二个和里${n=0}$的一项是 0，第一个和里单独提出${n=N}$的一项。剩下的$n$都是从 1 到${N-1}$，合在一起，就是右边。
:::

读法：左边一项一项加。右边先当每个$a_n$乘的都是最后的$f(N)$，再把多算的一段段扣回来。

这很像[分部积分法](lesson:math.calculus.integration-by-parts#thm-parts-definite)（integration by parts）。求和换掉了积分，相邻两项的差${f(n+1)-f(n)}$换掉了导数。1826 年，阿贝尔（Niels Henrik Abel）在讲二项级数的论文里用了它，所以也叫阿贝尔求和。

为什么有用：$a_n$可以东一个西一个，毫无规律，累计的$A(n)$却常常很规矩。换过去以后，只要知道$A(n)$的大小。

$f$是可导的函数时，相邻两项的差写成积分，用起来更顺手。

::anchor{id="thm-abel-summation"}
**定理（阿贝尔求和公式，Abel's summation formula）**　设$a_1,a_2,\dots$是实数或复数，对实数${t\ge1}$记${A(t)=\sum_{n\le t}a_n}$。设${x\ge1}$，实函数$f$在$[1,x]$上有连续的导数。则${\sum_{n\le x}a_nf(n)=A(x)f(x)-\int_1^xA(t)f'(t)\,\dd t}$。

:::proof
**证明**：记${N=\lfloor x\rfloor}$。${n\le t<n+1}$时，$A(t)$不变，总是$A(n)$。由[牛顿-莱布尼茨公式](lesson:math.calculus.fundamental-theorem#thm-newton-leibniz)，

$$
A(n)\bigl(f(n+1)-f(n)\bigr)=\int_n^{n+1}A(t)f'(t)\,\dd t.
$$

对$n$从 1 到${N-1}$加起来，代进[分部求和](lesson:math.number-theory.partial-summation#thm-summation-by-parts)，得

$$
\sum_{n\le x}a_nf(n)=A(N)f(N)-\int_1^NA(t)f'(t)\,\dd t.
$$

最后从$N$走到$x$。这一段上${A(t)=A(N)}$，所以${A(N)f(N)=A(x)f(x)-\int_N^xA(t)f'(t)\,\dd t}$。代进去，就是要证的。
:::

读法：$A(t)$是一条阶梯，每过一个整数才跳一下。阶梯不能求导，$f$能，所以把求导全推给$f$。

$A(t)$在整数处有跳跃，积分要一段一段地做，每一段上它是常数。$a_n$是复数时，实部、虚部各做一次。$f$取复数值也行，只要它的实部、虚部都有连续的导数。各用一次，再合起来。

不从 1 加起也行。设${1\le y<x}$，对$x$和$y$各用一次公式，相减得

$$
\sum_{y<n\le x}a_nf(n)=A(x)f(x)-A(y)f(y)-\int_y^xA(t)f'(t)\,\dd t.
$$

### 倒数之和，对数之和

取${a_n=1}$，累计数就是${A(t)=\lfloor t\rfloor=t-\{t\}}$。它和$t$差得不到 1，再好不过。先把$H(x)$算准，这是马上要用的。

::anchor{id="thm-harmonic-sum"}
**定理**　设${x\ge1}$，则${\sum_{n\le x}\frac1n=\ln x+\gamma+O\left(\frac1x\right)}$，常数可以取 1。这里$\gamma$是欧拉常数（Euler's constant），约是 0.5772。

:::proof
**证明**：取${f(t)=\frac1t}$，则${f'(t)=-\frac1{t^2}}$。由[阿贝尔求和公式](lesson:math.number-theory.partial-summation#thm-abel-summation)，

$$
\begin{aligned}
\sum_{n\le x}\frac1n&=\frac{\lfloor x\rfloor}x+\int_1^x\frac{t-\{t\}}{t^2}\,\dd t\\
&=1-\frac{\{x\}}x+\ln x-\int_1^x\frac{\{t\}}{t^2}\,\dd t.
\end{aligned}
$$

${0\le\{t\}<1}$，所以最后一个积分随$x$不减，又不超过${\int_1^{+\infty}\frac{\dd t}{t^2}=1}$。它有极限，记作$I$，令${\gamma=1-I}$。于是

$$
\sum_{n\le x}\frac1n-\ln x-\gamma=\int_x^{+\infty}\frac{\{t\}}{t^2}\,\dd t-\frac{\{x\}}x.
$$

右边两项都不小于 0，都不超过$\frac1x$。相减以后，大小也不超过$\frac1x$。

最后看这个$\gamma$是谁。左边趋于 0。让$x$只取整数，就知道${1+\frac12+\cdots+\frac1n-\ln n}$的极限是$\gamma$。这正是[比较判别法与积分判别法](lesson:math.calculus.comparison-tests)第 8 题里的欧拉常数。
:::

读法：倒数加到$x$，约是${\ln x+0.5772}$，差的不超过$\frac1x$。

把误差再展开成一项一项，要用[欧拉-麦克劳林公式](lesson:math.analysis.euler-maclaurin)。这一节只要误差的大小，用不着它。

同一个办法，把倒数换成对数。下面这个和，讲解里不再用到。第 3 题要用它，后面数素数时还要用。

::anchor{id="thm-log-sum"}
**定理**　设${x\ge2}$，则${\sum_{n\le x}\ln n=x\ln x-x+O(\ln x)}$。

:::proof
**证明**：取${f(t)=\ln t}$，则${f'(t)=\frac1t}$。由阿贝尔求和公式，

$$
\begin{aligned}
\sum_{n\le x}\ln n&=\lfloor x\rfloor\ln x-\int_1^x\frac{t-\{t\}}t\,\dd t\\
&=x\ln x-x+1-\{x\}\ln x+\int_1^x\frac{\{t\}}t\,\dd t.
\end{aligned}
$$

最后两项的大小都在 0 和$\ln x$之间，一加一减，合起来不超过$\ln x$。再加上 1，而${x\ge2}$时${1\le\frac{\ln x}{\ln2}}$。所以误差是$O(\ln x)$。
:::

读法：$x$取整数$n$时，左边是$\ln(n!)$。所以$n!$和$\left(\frac ne\right)^n$，至多差$n$的某个幂那么多倍。

拿 100 试一次。${\ln(100!)\approx363.74}$，${100\ln100-100\approx360.52}$。差 3.22，不到$\ln100$。

[算术函数与莫比乌斯反演](lesson:math.number-theory.arithmetic-functions#thm-mangoldt-sum)的末尾，把$\ln(n!)$拆给了素数的幂。左边的大小，现在有了。

### 双曲线法

回到$\tau(n)$的总和，它等于${xH(x)+O(x)}$。$H(x)$已经准到$\frac1x$，剩下的误差$O(x)$全是取整丢的。能不能少丢一点？

看 20 的那个和：${20+10+6+5+4+3+2+2+2+2}$，后面还有 10 个 1。前几项很大，丢掉零头不要紧。后面一长串都是小数目，项数多，每项又各丢一个零头。吃亏就吃在后面。

后面那一串，可以掉过头来数。$\sum\tau(n)$数的其实是数对，${n=ab}$的每一种写法算一个。所以数的是满足${ab\le20}$的$(a,b)$。

$a$大的时候$b$一定小。$a$和$b$不会都不小于 5，那样乘积至少是 25。所以每个数对，$a$和$b$里至少有一个不超过 4。

$a$取 1、2、3、4，合格的$b$依次有 20、10、6、5 个。$b$取 1 到 4，合格的$a$也是这么多。$a$和$b$都不超过 4 的有${4\times4}$个，两边都数到了，要减去一次：

$$
2(20+10+6+5)-4\times4=66.
$$

「几何图像」里把这些数对画成了点，减掉的就是角上的 16 个。只数到 4，因为${\sqrt{20}\approx4.47}$。四次除法，抵得上原来的二十次。

别的:term[算术函数]{id="math.number-theory.arithmetic-function"}（arithmetic function）也能这样加，只要它是一个:term[狄利克雷卷积]{id="math.number-theory.dirichlet-convolution"}（Dirichlet convolution）。

::anchor{id="thm-hyperbola-method"}
**定理（:term[双曲线法]{id="math.number-theory.hyperbola-method"}，hyperbola method）**　设$f$、$g$是算术函数，${F(t)=\sum_{n\le t}f(n)}$，${G(t)=\sum_{n\le t}g(n)}$。设$u$、$v$是正数，${uv=x\ge1}$。则${\sum_{n\le x}(f*g)(n)=\sum_{a\le u}f(a)\,G\left(\frac xa\right)+\sum_{b\le v}g(b)\,F\left(\frac xb\right)-F(u)G(v)}$。

:::proof
**证明**：由卷积的定义，左边是全体$f(a)g(b)$之和，$(a,b)$取遍满足${ab\le x}$的正整数对。

每个这样的数对，${a\le u}$和${b\le v}$至少有一个成立。不然${ab>uv=x}$。

${a\le u}$的那些，先定$a$。这时$b$取遍不超过$\frac xa$的数，加起来是右边第一项。${b\le v}$的那些，加起来是第二项。

两样都成立的数对算了两次。这时${ab\le uv=x}$自动成立，两个数各取各的。加起来是$F(u)G(v)$，减去一次。
:::

读法：曲线${ab=x}$下面的格点，左边一块竖着数，下面一块横着数，角上重叠的减一次。名字就是从这条双曲线来的。

${f=g=\mathbf1}$时，左边是$\sum\tau(n)$。取${u=v=\sqrt x}$，就得到开头要的准数。

::anchor{id="thm-divisor-average"}
**定理（狄利克雷，1849 年）**　设${x\ge1}$，则${\sum_{n\le x}\tau(n)=x\ln x+(2\gamma-1)x+O(\sqrt x)}$，其中$\gamma$是欧拉常数。

:::proof
**证明**：由双曲线法，

$$
\sum_{n\le x}\tau(n)=2\sum_{d\le\sqrt x}\left\lfloor\frac xd\right\rfloor-\lfloor\sqrt x\rfloor^2.
$$

去掉第一个和里的取整。至多$\sqrt x$项，每项丢的不到 1，一共是$O(\sqrt x)$。第二项里，${\lfloor\sqrt x\rfloor}$和$\sqrt x$差得不到 1，所以${\lfloor\sqrt x\rfloor^2=x+O(\sqrt x)}$。

再用[倒数之和](lesson:math.number-theory.partial-summation#thm-harmonic-sum)的公式，

$$
2x\sum_{d\le\sqrt x}\frac1d=2x\left(\frac12\ln x+\gamma+O\left(\frac1{\sqrt x}\right)\right)=x\ln x+2\gamma x+O(\sqrt x).
$$

三样合起来，就是要证的。
:::

读法：除以$x$，就知道不超过$x$的数平均约有${\ln x+0.1544}$个因数。误差不超过$\frac1{\sqrt x}$的常数倍。

${x=20}$时公式给出 63.0，真的是 66。取整的项从约$x$个减到约$\sqrt x$个，误差的界也跟着降了下来。

$O(\sqrt x)$还能不能再压小，叫作狄利克雷除数问题（Dirichlet divisor problem）。这个问题到 2026 年 12 月还没有完，见第 7 题。

### 知道总和，就知道加权的和

有了$\sum\tau(n)$，别的加权的和就不用从头算。比如给每个数$\frac1n$的权，求$\sum\frac{\tau(n)}n$。

$\tau(n)$忽大忽小，素数处是 2，紧挨着就可能是几十。可是:term[分部求和]{id="math.number-theory.summation-by-parts"}不看单个的$\tau(n)$，只看累计的$T(t)=\sum_{n\le t}\tau(n)$。取${f(t)=\frac1t}$，由[阿贝尔求和公式](lesson:math.number-theory.partial-summation#thm-abel-summation)，

$$
\sum_{n\le x}\frac{\tau(n)}n=\frac{T(x)}x+\int_1^x\frac{T(t)}{t^2}\,\dd t.
$$

把刚证的公式写成${T(t)=t\ln t+(2\gamma-1)t+R(t)}$，其中${R(t)=O(\sqrt t)}$。前一项是${\ln x+2\gamma-1}$，加上一个有界的量。积分里，

$$
\int_1^x\frac{\ln t}t\,\dd t=\frac12(\ln x)^2,\qquad\int_1^x\frac{2\gamma-1}t\,\dd t=(2\gamma-1)\ln x.
$$

剩下的是${\int_1^x\frac{R(t)}{t^2}\,\dd t}$。它的大小不超过$\int_1^{+\infty}t^{-3/2}\,\dd t$的常数倍，有界。三样合起来，${x\ge1}$时

$$
\sum_{n\le x}\frac{\tau(n)}n=\frac12(\ln x)^2+2\gamma\ln x+O(1).
$$

${x=10^6}$时，不算$O(1)$，右边约是 111.38，真的是 111.86。一百万个乱跳的数加权相加，三位数字都对上了。

这是分部求和最常见的用法：先费力求出一个干净的总和，换一种权，就只要做一个积分。后面数素数时，会一再这样用。

### 有正有负的和

:term[分部求和]{id="math.number-theory.summation-by-parts"}还有一样用处：看有正有负的级数收不收敛。

调和级数（harmonic series）加起来没有上限。给它添上正负号，两个加、两个减，轮着来：

$$
1+\frac12-\frac13-\frac14+\frac15+\frac16-\frac17-\frac18+\cdots
$$

它收不收敛？这回把正负号当作$a_n$。累计起来是 1、2、1、0，然后重复，总不超过 2。

::anchor{id="thm-dirichlet-test"}
**定理（狄利克雷判别法，Dirichlet's test）**　设$a_1,a_2,\dots$是实数或复数，有常数$M$，使每个${n\ge1}$都满足${|a_1+\cdots+a_n|\le M}$。又设实数$b_1,b_2,\dots$满足${b_1\ge b_2\ge\cdots}$，并且${b_n\to0}$。则级数$\sum a_nb_n$收敛，而且对每个整数${N\ge0}$，${\left|\sum_{n=N+1}^\infty a_nb_n\right|\le2Mb_{N+1}}$。

:::proof
**证明**：记${A(n)=a_1+\cdots+a_n}$，${A(0)=0}$。$b_n$不增又趋于 0，所以都不小于 0。

照分部求和的办法，对${K>N}$把${a_n=A(n)-A(n-1)}$代进去，得

$$
\sum_{n=N+1}^Ka_nb_n=A(K)b_K-A(N)b_{N+1}+\sum_{n=N+1}^{K-1}A(n)(b_n-b_{n+1}).
$$

先证收敛。取${N=0}$，令${K\to\infty}$。右边第一项的大小不超过$Mb_K$，趋于 0，第二项是 0。只要看级数$\sum A(n)(b_n-b_{n+1})$。

${b_n-b_{n+1}\ge0}$，所以它的通项大小不超过${M(b_n-b_{n+1})}$。后者前后相消，加到哪里都不超过$Mb_1$。由[比较判别法](lesson:math.calculus.comparison-tests#thm-comparison-test)，通项的大小加起来收敛。

还差一步：大小加起来收敛，它自己也收敛。实数$c_n$满足${0\le c_n+|c_n|\le2|c_n|}$。所以$\sum(c_n+|c_n|)$收敛，减去$\sum|c_n|$，得$\sum c_n$收敛。复数就对实部、虚部各用一次。

再证后一句。上面那个等式右边，三项的大小依次不超过$Mb_K$、$Mb_{N+1}$和${M(b_{N+1}-b_K)}$。加起来正好是$2Mb_{N+1}$，和$K$无关。令${K\to\infty}$就得证。
:::

读法：$a_n$来回抵消，累计起来跑不远。再乘上一个只减不增、缩到 0 的数，总和就停得住。从哪里截断，误差不超过下一个权的$2M$倍。

开头那个级数，$a_n$是正负号，${b_n=\frac1n}$，所以收敛。

三个条件都要。

- 累计有界不能少：${a_n=1}$，${b_n=\frac1n}$，就是调和级数。
- 趋于 0 不能少：$a_n$是${1,-1,1,-1,\dots}$，$b_n$全取 1，部分和一直在 1 和 0 之间跳。
- 单调也不能少。这一条最容易忘，少了它会怎样，留给第 8 题。

### 既约分数有多少个

1802 年，法国人阿罗（Charles Haros）要做一张分数换成小数的表。为此先得有一份名单：分母小于 100 的既约真分数，不重不漏。名单上一共 3003 个。不去数，怎样知道大约有这么多？

设${n\ge2}$。分母是$n$的既约真分数，分子恰好是不超过$n$、又和它互素的数。这样的数有$\varphi(n)$个，$\varphi$是[欧拉函数](lesson:math.abstract-algebra.modular-arithmetic#def-euler-phi)（Euler's totient function）。所以要求$\sum\varphi(n)$。

由[$\varphi$的公式](lesson:math.number-theory.arithmetic-functions#thm-phi-product)，${\varphi(n)=\sum_{d\mid n}\mu(d)\frac nd}$。$\mu$是:term[莫比乌斯函数]{id="math.number-theory.mobius-function"}（Möbius function）。写${n=dm}$，换个方向，先定$d$：

$$
\sum_{n\le x}\varphi(n)=\sum_{d\le x}\mu(d)\sum_{m\le x/d}m.
$$

里面的和约是$\frac12\left(\frac xd\right)^2$。提出$\frac{x^2}2$，剩下的是$\sum\frac{\mu(d)}{d^2}$。先算这个数。

::anchor{id="thm-mobius-inverse-squares"}
**定理**　级数$\sum\frac{\mu(d)}{d^2}$收敛，和是$\frac6{\pi^2}$。并且${x\ge1}$时，${\sum_{d\le x}\frac{\mu(d)}{d^2}=\frac6{\pi^2}+O\left(\frac1x\right)}$。

这里要用一个数：${\sum\frac1{n^2}=\frac{\pi^2}6}$。它的证明在[欧拉-麦克劳林公式](lesson:math.analysis.euler-maclaurin#thm-even-zeta)，这里只引它的值。

:::proof
**证明**：先估尾巴。设${y\ge1}$，大于$y$的最小整数是$k$。${k\ge2}$，所以

$$
\sum_{n>y}\frac1{n^2}\le\sum_{n\ge k}\frac1{n(n-1)}=\sum_{n\ge k}\left(\frac1{n-1}-\frac1n\right)=\frac1{k-1}\le\frac2y.
$$

最后一步是因为${k-1=\lfloor y\rfloor\ge\frac y2}$。

$\frac{\mu(d)}{d^2}$的大小不超过$\frac1{d^2}$，而$\sum\frac1{d^2}$收敛。[狄利克雷判别法](lesson:math.number-theory.partial-summation#thm-dirichlet-test)的证明里说过，大小加起来收敛，自己也收敛。

所以$\sum\frac{\mu(d)}{d^2}$收敛，和记作$S$。它从$x$以后的尾巴，大小不超过$\frac2x$。这就是第二句，只差$S$的值。

[$\mu$对因数求和](lesson:math.number-theory.arithmetic-functions#thm-mobius-sum)，${n=1}$时是 1，${n\ge2}$时是 0。所以对每个正整数$N$，

$$
1=\sum_{n\le N}\frac1{n^2}\sum_{d\mid n}\mu(d)=\sum_{d\le N}\frac{\mu(d)}{d^2}\sum_{m\le N/d}\frac1{m^2}.
$$

第二步写${n=dm}$，换了求和的次序，全是有限和。里面的和是${\frac{\pi^2}6+O\left(\frac dN\right)}$，尾巴的常数是 2，和$d$无关。所以

$$
1=\frac{\pi^2}6\sum_{d\le N}\frac{\mu(d)}{d^2}+O\left(\frac1N\sum_{d\le N}\frac1d\right).
$$

右边的误差是${O\left(\frac{1+\ln N}N\right)}$，趋于 0。令${N\to\infty}$，得${1=\frac{\pi^2}6S}$。
:::

读法：$\sum\frac1{n^2}$和$\sum\frac{\mu(n)}{n^2}$，正好互为倒数。这是$\mu$和$\mathbf1$相互抵消，换到级数上的样子。

::anchor{id="thm-phi-average"}
**定理**　设${x\ge2}$，则${\sum_{n\le x}\varphi(n)=\frac3{\pi^2}x^2+O(x\ln x)}$。

:::proof
**证明**：设${y\ge1}$，则${\sum_{m\le y}m=\frac12\lfloor y\rfloor(\lfloor y\rfloor+1)}$。由${y-1\le\lfloor y\rfloor\le y}$，这个和在$\frac{y(y-1)}2$和$\frac{y(y+1)}2$之间。所以它和$\frac{y^2}2$差得不超过$\frac y2$。

取${y=\frac xd}$，代进上面换过方向的和。每一项的误差不超过$\frac x{2d}$，常数都是$\frac12$，和$d$无关，可以相加：

$$
\sum_{n\le x}\varphi(n)=\frac{x^2}2\sum_{d\le x}\frac{\mu(d)}{d^2}+O\left(x\sum_{d\le x}\frac1d\right).
$$

第一项里的和，刚证过是${\frac6{\pi^2}+O\left(\frac1x\right)}$，乘以$\frac{x^2}2$，得${\frac3{\pi^2}x^2+O(x)}$。第二项里的和不超过${1+\ln x}$。${x\ge2}$时它是$O(\ln x)$，所以第二项是$O(x\ln x)$。
:::

读法：$\varphi(n)$忽大忽小，加起来却很听话，像一条抛物线。

阿罗的分母最大是 99。${\frac3{\pi^2}\times99^2\approx2979}$，名单是 3003 个。只差 24 个，不到百分之一。

### 平均不是多数

平均数准了，开头的第二个问题还在：为什么多数的数到不了平均？

每多一个新的素因数，因数的个数至少翻一番。翻番是乘，平均是加。少数数连着翻了很多番，加起来分量极重，就把平均数拽了上去。

多数的数有几个因数，也有定理。取定一个正数$\varepsilon$。不超过$x$的数里，除去一小部分，其余的都满足

$$
(\ln x)^{\ln2-\varepsilon}<\tau(n)<(\ln x)^{\ln2+\varepsilon},
$$

除去的那部分所占的比例，在${x\to\infty}$时趋于 0。证明见[梅滕斯定理](lesson:math.number-theory.mertens-theorems#thm-typical-divisors)。

$\ln2$从哪里来？典型的数，素因数大约有$\ln\ln x$个，[梅滕斯定理](lesson:math.number-theory.mertens-theorems#thm-hardy-ramanujan)那一节证了同一类的结论。每多一个，因数的个数大约翻一番。翻$\ln\ln x$番，就是

$$
2^{\ln\ln x}=(\ln x)^{\ln2}.
$$

$x$是 100 万时，它约是 6.2，和开头的中位数 8 大小相近。平均数却约是$\ln x$。${\ln2\approx0.693}$，比 1 小，所以$x$越大，典型的数离平均就越远。

## 几何图像

![横轴是 a，纵轴是 b，各从 0 到 20。曲线 ab = 20 从左上角 (1, 20) 弯到右下角 (20, 1)。曲线下面和曲线上的 66 个格点都画成圆点。左下角 4 乘 4 的 16 个是空心的，正上方的 25 个是蓝色的，正右方的 25 个是实心的。虚线是对角线 b = a，它穿过空心的 4 个点，在约 (4.47, 4.47) 处碰到曲线](hyperbola-points.svg)

每个圆点是一个数对$(a,b)$，${ab\le20}$，一共 66 个，就是 1 到 20 的因数个数之和。沿着虚线对折，两边完全重合。蓝色的 25 个，正好盖住右边实心的 25 个。

所以只要数左边四列：${20+10+6+5=41}$个，由空心的和蓝色的合成。两倍是 82，空心的 16 个算了两次，减去得 66。右边那条又长又扁的尾巴，一列也不用数。

## 例题

### 例 1　平均 14 个是怎样来的

不许真的去数。1 到 100 万的数，平均有几个因数？再说明为什么有 65.7% 的数不到平均。

**为什么想到这么做**：平均数是总和除以个数，总和有公式。至于多数和平均为什么分家，要看总和里谁出得多。

**推导**：在[狄利克雷的公式](lesson:math.number-theory.partial-summation#thm-divisor-average)里取${x=10^6}$，除以$x$：

$$
\ln10^6+2\gamma-1\approx13.8155+0.1544=13.9699.
$$

误差不超过$\frac1{\sqrt x}$的常数倍，这里${\frac1{\sqrt x}=0.001}$。真的去数，是 13.9700。

再看谁出得多。因数不少于 32 个的数，只占 11.4%。它们的因数加起来，却占了全部因数的 38.3%。最多的有 240 个，头一个这样的数是 720720。

这一成多的数，把平均数拉到了 14。剩下的数里，因数不少于 14 个的只有四分之一左右。所以合起来，有 65.7% 的数低于平均。

**这说明什么**：平均数回答的是「一共有多少」。要问「一个普通的数有几个」，它答非所问，应该看中位数，这里是 8。

### 例 2　余数偏小

拿 100 除以 1、2、3，一直除到 100，看余数。余数小于除数一半的，占多少？直觉说一半一半。

1849 年，狄利克雷（Peter Gustav Lejeune Dirichlet）算出不是这样。把 100 换成$n$，求${n\to\infty}$时的比例。

**为什么想到这么做**：余数大不大，看的是$\frac nk$的小数部分过不过$\frac12$。把$\frac nk$翻一倍再取整，过没过就看出来了。这样余数的问题，就变成了取整的和，正是$\sum\tau$。

**推导**：拿$n$除以$k$。余数不小于除数的一半，就是${\left\{\frac nk\right\}\ge\frac12}$。这时${\left\lfloor\frac{2n}k\right\rfloor-2\left\lfloor\frac nk\right\rfloor}$等于 1，否则等于 0。所以这种$k$的个数是

$$
B=\sum_{k\le n}\left\lfloor\frac{2n}k\right\rfloor-2\sum_{k\le n}\left\lfloor\frac nk\right\rfloor.
$$

记${T(x)=\sum_{m\le x}\tau(m)=\sum_{k\le x}\left\lfloor\frac xk\right\rfloor}$。第二个和是$T(n)$。第一个和只加到$n$。往下补到$2n$为止，才是$T(2n)$。

补的$n$项都是 1，所以${B=T(2n)-n-2T(n)}$。

代进公式。含$\gamma$的项两边一样多，正好消掉：

$$
B=2n\ln(2n)-2n\ln n-n+O(\sqrt n)=(2\ln2-1)n+O(\sqrt n).
$$

除以$n$，令${n\to\infty}$。余数不小于除数一半的，比例趋于${2\ln2-1}$。小于一半的，比例趋于

$$
2-2\ln2\approx0.6137.
$$

${n=100}$时实际是 66 个，${n=10^6}$时是 613772 个，占 61.377%。

**这说明什么**：余数小的，比余数大的多出一大截，约是 61 比 39。看$k$大于$\frac n2$的那一半就明白一些：商总是 1，余数是${n-k}$。$k$从$\frac n2$走到$\frac{2n}3$，余数才算大。从$\frac{2n}3$走到$n$，余数都算小，这一段是前一段的两倍长。

## 常见误区

- 「误差写成$O(\sqrt x)$，就是说误差有$\sqrt x$那么大。」不对。:term[大$O$记号]{id="math.number-theory.big-o-notation"}只管上界，${0=O(\sqrt x)}$也对。误差真有多大，要另外去问。
- 「平均有 14 个因数，所以多数的数有十来个。」不对。一百万以内有 55.7% 的数，因数不超过 8 个。平均数会被少数很大的值拉高。
- 「${f\sim g}$，所以$f(x)-g(x)$趋于 0。」不对。${\sum_{n\le x}\tau(n)\sim x\ln x}$，两边的差却约是$0.1544x$，越来越大。:term[渐近相等]{id="math.number-theory.asymptotically-equal"}说的是比值。
