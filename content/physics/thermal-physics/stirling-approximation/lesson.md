---
id: physics.thermal-physics.stirling-approximation
title: |
  斯特林公式与大数统计
goal: |
  会用斯特林公式近似阶乘，并说明为什么大系统的多重性集中在最可能的宏观态附近。
prerequisites: [physics.thermal-physics.microstates, math.probability.central-limit-theorem]
minutes: 71
summary: |
  $N$大时${\ln N!\approx N\ln N-N}$；两能级系统的多重性集中在一半附近，相对宽度约$\frac1{\sqrt N}$。
status: reviewed
---

## 这一节要回答的问题

设想把一个盒子分成左右一样大的两半。盒子里只有 100 个气体分子时，左半边占到 51% 以上，一点也不稀奇，机会约有 46%。

一间屋子里约有$10^{27}$个分子，为什么谁也没见过左半边占到 51%？要算这个机会，绕不开$10^{27}$的阶乘（factorial）。许多计算器算到 70 的阶乘就报错，$10^{27}$的阶乘怎样算？

## 讲解

### 分子多了会怎样

设气体很稀薄，分子之间的影响不计，每个分子在左、在右的机会各半。只记每个分子在哪一边，$N$个分子就有$2^N$种情形，机会都相等。这和$N$个小磁针各自朝上或朝下，是同一种数法。

所以借用:term[两能级系统]{id="physics.thermal-physics.two-level-system"}（two-level system）的说法，两种状态就叫「左」和「右」。恰有$n_1$个在左边的:term[多重性]{id="physics.thermal-physics.multiplicity"}（multiplicity）是$\binom N{n_1}$，机会是它除以$2^N$。这里只问分子各在哪一边，不是在数气体的全部:term[微观态]{id="physics.thermal-physics.microstate"}（microstate）。

用计算机把 51% 以上的各项加起来：

| 分子数$N$ | 100 | 1000 | 10000 | 100000 |
| --- | --- | --- | --- | --- |
| 左半边占 51% 以上的概率 | 0.46 | 0.27 | 0.023 | $1.3\times10^{-10}$ |

起先降得慢，后来一落千丈。到了十万个分子，机会只有约百亿分之一。到了$10^{27}$个分子，计算机也没法一项一项地加，得有别的办法。

下面凡是说概率，都设$2^N$个微观态机会相等。没有外磁场的小磁针是这样。两种状态的能量不同、总能量又给定时，[不能这样算](lesson:physics.thermal-physics.microstates#def-two-level-system)。

### 阶乘的对数

$N!$大得没法写，它的对数却不大。取了对数，连乘变成连加，${\ln N!=\ln1+\ln2+\cdots+\ln N}$。这样的和，可以拿曲线$\ln x$下面的面积去比。

::anchor{id="thm-log-factorial"}
**定理**　设$N$是正整数，则${N\ln N-N+1\le\ln N!\le N\ln N-N+1+\ln N}$。

:::proof
**证明**：先求面积。$x\ln x-x$的导数是${\ln x+1-1=\ln x}$，由[牛顿-莱布尼茨公式](lesson:math.calculus.fundamental-theorem#thm-newton-leibniz)（Newton-Leibniz formula），${\int_1^N\ln x\,\dd x=N\ln N-N+1}$。

再比大小。取${k\ge2}$，看区间$[k-1,k]$。$\ln x$递增，它在左端最小，在右端最大。由[积分的保序性](lesson:math.calculus.integral-properties#thm-monotone-integral)（monotonicity），

$$
\ln(k-1)\le\int_{k-1}^k\ln x\,\dd x\le\ln k .
$$

让$k$从 2 取到$N$，加起来。左边的和是$\ln(N-1)!$，也就是${\ln N!-\ln N}$。右边的和是$\ln N!$。中间是整段的面积${N\ln N-N+1}$。

移项就得到定理。${N=1}$时，定理里的三处都是 0。
:::

读法：$\ln N!$比${N\ln N-N}$大，但至多只大${1+\ln N}$。前者长得比$N$还快，后者却长得极慢。所以$N$很大时，

$$
\ln N!\approx N\ln N-N ,
$$

相对误差趋于 0：

| $N$ | $\ln N!$ | $N\ln N-N$ | 相差 | 相对误差 |
| --- | --- | --- | --- | --- |
| 10 | 15.1 | 13.0 | 2.1 | 14% |
| 100 | 363.7 | 360.5 | 3.2 | 0.9% |
| 1000 | 5912.1 | 5907.8 | 4.4 | 0.07% |

边界情况：接近的是对数，不是$N!$自己。1000 的阶乘，对数只差 4.4，可$N!$是$N^Ne^{-N}$的${e^{4.4}\approx80}$倍。要近似$N!$自己，得把这点差别也算出来。

### 斯特林公式

::anchor{id="thm-stirling"}
**定理（:term[斯特林公式]{id="physics.thermal-physics.stirling-approximation"}，Stirling's formula）**　$N$取正整数，${N\to\infty}$时${\frac{N!}{\sqrt{2\pi N}\,N^Ne^{-N}}\to1}$。$N$很大时，就写${N!\approx\sqrt{2\pi N}\,N^Ne^{-N}}$。

:::proof
**证明思路**：第一步，把阶乘写成面积。反复用分部积分（integration by parts），可以证明${N!=\int_0^{+\infty}x^Ne^{-x}\,\dd x}$。[指数分布](lesson:math.probability.exponential-distribution)第 6 题（1）做过，取${\lambda=1}$就是它。

第二步，找峰。被积函数的对数是${g(x)=N\ln x-x}$，它的导数${\frac Nx-1}$在${x=N}$处为零。往左往右，$g$都变小，所以峰就在${x=N}$。

第三步，在峰处展开。${g''(x)=-\frac N{x^2}}$，在峰处是$-\frac1N$。由[泰勒公式](lesson:math.calculus.taylor-polynomial#thm-peano)（Taylor's formula），保留到二次项，

$$
g(x)\approx N\ln N-N-\frac{(x-N)^2}{2N} .
$$

第四步，求面积。所以被积函数近似是$N^Ne^{-N}$乘上一个钟形$e^{-(x-N)^2/(2N)}$。[正态分布](lesson:math.probability.normal-distribution#thm-bell-area)（normal distribution）一节证过，$e^{-(x-\mu)^2/(2\sigma^2)}$下面的面积是$\sqrt{2\pi}\,\sigma$。取${\mu=N}$、${\sigma=\sqrt N}$，面积是$\sqrt{2\pi N}$。

略去了两样东西。一是三次以上的项。三次项是${\frac{(x-N)^3}{3N^2}}$，钟形的宽度约是$\sqrt N$。在这个范围里，它只有$\frac1{\sqrt N}$那么大，$N$大时可以略。

二是两侧的尾巴。离峰许多个$\sqrt N$以外，近似式不准了，可那里真正的面积和钟形的面积都小得可以不计。

把这两处写成严格的估计，要费不少笔墨，这一步不证。
:::

读法：比$N^Ne^{-N}$多出的$\sqrt{2\pi N}$，是峰的宽度带来的。1730 年前后，棣莫弗（de Moivre）得到了这个形状，斯特林（James Stirling）定出了$\sqrt{2\pi}$。换一条路怎样定出它，见第 5 题。

它准得出奇。${10!=3628800}$，公式给出 3598696，只小 0.8%。$N$大时，相对误差约是$\frac1{12N}$，第 5 题证明它至多约这么大。这个$\frac1{12}$从哪里来，见[欧拉-麦克劳林公式](lesson:math.analysis.euler-maclaurin)例 2。

边界情况：${N=1}$时给出 0.92，也只差 8%。${N=0}$时公式给不出${0!=1}$，不能用。

### 两能级系统的多重性

::anchor{id="thm-binary-multiplicity"}
**定理**　$N$个部分的:term[两能级系统]{id="physics.thermal-physics.two-level-system"}，处在第一种状态的占比例$x$，${0\le x\le1}$，$xN$是整数。记${h(x)=-x\ln x-(1-x)\ln(1-x)}$，并规定${h(0)=h(1)=0}$。则:term[多重性]{id="physics.thermal-physics.multiplicity"}$\Omega$满足${|\ln\Omega-N\,h(x)|\le2\ln N}$。

:::proof
**证明**：$x$是 0 或 1 时，${\Omega=1}$，左边是 0。下面设${0<x<1}$，两种状态的个数是${n_1=xN}$、${n_2=(1-x)N}$，都不小于 1。

记${\ln m!=m\ln m-m+r_m}$。由上面夹住$\ln N!$的定理，${1\le r_m\le1+\ln m}$。代进${\Omega=\frac{N!}{n_1!\,n_2!}}$，三个「$-m$」正好消掉：

$$
\ln\Omega=N\ln N-n_1\ln n_1-n_2\ln n_2+r_N-r_{n_1}-r_{n_2} .
$$

因为${\ln n_1=\ln N+\ln x}$，$\ln n_2$同理，前三项合起来是$N\,h(x)$。

剩下的${r_N-r_{n_1}-r_{n_2}}$，最多是${1+\ln N-2}$，小于$2\ln N$。最少是${1-(1+\ln n_1)-(1+\ln n_2)}$，也就是${-1-\ln(n_1n_2)}$。${n_1n_2\le\frac{N^2}4}$，所以它不小于${-1+\ln4-2\ln N}$，大于$-2\ln N$。
:::

读法：$x$取定时，$\ln\Omega$和部分的个数大致成正比，每个部分平均添上$h(x)$。误差只有$\ln N$那么大。拿$10^{22}$个部分、两种状态各一半来看，$\ln\Omega$约是$7\times10^{21}$，误差不到 102。

边界情况：$N$很大、某一种状态却只有几个时，$N\,h(x)$自己也只有几个$\ln N$那么大。定理给的误差界也是这个大小，这时保证不了什么。比如只有 1 个时，${\ln\Omega=\ln N}$，$N\,h(x)$却约是${\ln N+1}$，有一百万个部分时多了 7%。误差能不能不管，要看$N\,h(x)$是不是比$\ln N$大得多。

$h$在两头是 0，在${x=\frac12}$处最大，是$\ln2$。所以最可能的:term[宏观态]{id="physics.thermal-physics.macrostate"}（macrostate）是两种状态各一半，这时${\ln\Omega\approx N\ln2}$，和全部$2^N$个:term[微观态]{id="physics.thermal-physics.microstate"}的对数几乎相等。

### 根号什么时候不能丢

算$\ln\Omega$时，$\sqrt{2\pi N}$可以丢。它只给对数添上$\frac12\ln(2\pi N)$。${N=10^{23}}$时，这一项约是 27，而$\ln N!$约是$5\times10^{24}$。

算$\Omega$自己，或者算恰好某个个数的概率，就不能丢。${x=\frac12}$时，丢掉根号得到${\Omega\approx2^N}$，除以$2^N$，概率成了 1。这当然不对。

::anchor{id="thm-binary-prefactor"}
**定理**　$N$个部分的:term[两能级系统]{id="physics.thermal-physics.two-level-system"}，处在第一种状态的有${xN}$个，其余的有${(1-x)N}$个。两者都趋于无穷时，:term[多重性]{id="physics.thermal-physics.multiplicity"}$\Omega$和${\frac{e^{N\,h(x)}}{\sqrt{2\pi N\,x(1-x)}}}$之比趋于 1。

:::proof
**证明**：对$\frac{N!}{n_1!\,n_2!}$里的三个阶乘都用:term[斯特林公式]{id="physics.thermal-physics.stirling-approximation"}。各个$m^me^{-m}$合起来是$e^{N\,h(x)}$，和取对数时一样。三个根号合起来是${\frac{\sqrt{2\pi N}}{\sqrt{2\pi xN}\,\sqrt{2\pi(1-x)N}}=\frac1{\sqrt{2\pi N\,x(1-x)}}}$。
:::

读法：指数管大势，根号管零头。取${x=\frac12}$，除以$2^N$，恰好一半对一半的概率约是$\sqrt{\frac2{\pi N}}$。${N=100}$时是 0.080，和准确值只差千分之二三。

边界情况：某一种状态只有几个时，不能用它。${x=0}$时，分母是 0。

### 峰有多窄

::anchor{id="thm-peak-shape"}
**定理**　设$N$是偶数，$N$个部分的:term[两能级系统]{id="physics.thermal-physics.two-level-system"}里，处在第一种状态的占${x=\frac12+\delta}$。最大的:term[多重性]{id="physics.thermal-physics.multiplicity"}记作$\Omega_{\max}$。$N$很大、$N\delta^4$远小于 1 时，${\frac\Omega{\Omega_{\max}}\approx e^{-2N\delta^2}}$。确切地说，${N\to\infty}$、${N\delta^4\to0}$时，两边之比趋于 1。

:::proof
**证明**：$h$关于$\frac12$对称，所以在$\frac12$处的奇数阶导数都是 0。直接求导，${h''\bigl(\frac12\bigr)=-4}$，四阶导数是$-32$。由泰勒公式，${\delta\to0}$时

$$
h\Bigl(\frac12+\delta\Bigr)=\ln2-2\delta^2-\frac43\delta^4+o(\delta^4) .
$$

两边减去$\ln2$，再乘上$N$。右边剩下$-2N\delta^2$，还有一项，和$N\delta^4$一样大小，趋于 0。

再看两个多重性前面的根号。${x(1-x)=\frac14-\delta^2}$，这时$\delta$趋于 0，所以两个根号之比也趋于 1。
:::

读法：多重性从峰顶往两边降，像一口钟。${\delta=\frac1{2\sqrt N}}$时，降到峰顶的${e^{-1/2}\approx0.61}$。

这个$\frac1{2\sqrt N}$就是峰的宽度。处在第一种状态的个数服从二项分布（binomial distribution），[标准差](lesson:math.probability.variance#thm-binomial-variance)（standard deviation）是$\frac{\sqrt N}2$，占总数的$\frac1{2\sqrt N}$。$N$大到 100 倍，个数的起伏大到 10 倍，比例的起伏却缩到十分之一。

- ${N=100}$，比例的标准差是$0.05$。
- ${N=10^4}$，是$0.005$。
- ${N=10^{22}}$，是$5\times10^{-12}$。

这就是大系统的多重性集中在最可能的:term[宏观态]{id="physics.thermal-physics.macrostate"}附近的意思。别的宏观态没有被禁止，只是和峰附近的比起来，它们的:term[微观态]{id="physics.thermal-physics.microstate"}少得可以不计。

概率论已经从另一条路到过这里。比例往$\frac12$集中，是[伯努利大数定律](lesson:math.probability.law-of-large-numbers#thm-bernoulli-lln)（Bernoulli's law of large numbers）。集中时的形状是正态的，是[棣莫弗-拉普拉斯定理](lesson:math.probability.central-limit-theorem#thm-de-moivre-laplace)（de Moivre–Laplace theorem）。

### 离峰很远的地方

棣莫弗-拉普拉斯定理先取定离中心几个标准差，再让$N$变大。它管的是峰附近，没有管极小的概率。取定一个不是$\frac12$的比例$x$，$N$越大，它离中心的标准差数就越多。

这时$N\delta^4$不再是小数，$e^{-2N\delta^2}$就不能用了，得回到$h$。每个:term[微观态]{id="physics.thermal-physics.microstate"}机会相等时，由前面带根号的定理，恰好这个比例的概率$P$满足

$$
\ln P\approx-N\bigl[\ln2-h(x)\bigr]-\frac12\ln\bigl[2\pi N\,x(1-x)\bigr] .
$$

拿 1000 个小磁针、700 个朝上来比，${\delta=0.2}$。没有外磁场，准确值是${\ln P\approx-85.9}$。

| 用哪个式子 | 只看指数 | 连同前面的系数 |
| --- | --- | --- |
| $h(x)$ | −82.3 | −85.9 |
| $e^{-2N\delta^2}$ | −80.0 | −83.7 |

两行要同样对待前面的系数，才比得出高下。用$h(x)$，算到小数点后一位，和准确值一样。用钟形，$\ln P$大了 2.2，概率就是准确值的约 9 倍。$N$再大，倍数还会涨得飞快，因为略去的$\frac43N\delta^4$和$N$成正比。

三种情形，三种算法：

| 要算什么 | 用什么 |
| --- | --- |
| $\ln N!$、$\ln\Omega$ | ${N\ln N-N}$、$N\,h(x)$，根号可以丢 |
| 峰附近，$N\delta^4$远小于 1 | 和峰顶之比是$e^{-2N\delta^2}$ |
| 离峰很远 | 和峰顶之比，指数约是${-N[\ln2-h(x)]}$ |

后两种要的是概率自己、不是比值时，再把根号带上。

### 爱因斯坦固体

能量怎样分，也有同样窄的峰。先求振子和份数都很多时的个数。

::anchor{id="thm-einstein-multiplicity-large"}
**定理**　$N$个振子的:term[爱因斯坦固体]{id="physics.thermal-physics.einstein-solid"}（Einstein solid）一共有$q$份能量，${q\ge1}$，平均每个振子${\bar q=\frac qN}$份。则:term[多重性]{id="physics.thermal-physics.multiplicity"}$\Omega$满足${\ln\Omega\approx N\bigl[(1+\bar q)\ln(1+\bar q)-\bar q\ln\bar q\bigr]}$，误差不超过${3\ln(N+q)}$。

:::proof
**证明**：由[数隔板的定理](lesson:physics.thermal-physics.microstates#thm-einstein-multiplicity)，${\Omega=\binom{q+N-1}q=\frac N{N+q}\binom{N+q}q}$。右边的组合数，是${N+q}$个部分的:term[两能级系统]{id="physics.thermal-physics.two-level-system"}的多重性，比例是${x=\frac q{N+q}}$。

由$N\,h(x)$那条定理，它的对数和${(N+q)\,h(x)}$相差不超过${2\ln(N+q)}$。前面的分数，对数在$-\ln(N+q)$和 0 之间。两处误差合起来不超过${3\ln(N+q)}$。

最后，${x=\frac{\bar q}{1+\bar q}}$，${1-x=\frac1{1+\bar q}}$，${N+q=N(1+\bar q)}$。代进去整理，就是方括号里的式子。
:::

读法：每个振子平均给$\ln\Omega$添上方括号里的数，它只由$\bar q$定。${\bar q=1}$时是${2\ln2\approx1.39}$。

边界情况：$\bar q$趋于 0 时，方括号也趋于 0，能量越少，分法越少。$N$很大、一共只有几份能量时，$\ln\Omega$自己也只有几个$\ln N$那么大。定理给的误差界也是这个大小，这时保证不了什么。

现在让两块晶体接触，看能量在两边之间能偏多少。

::anchor{id="thm-energy-sharing-peak"}
**定理**　两块一样的爱因斯坦固体各有$N$个振子，接触着，和外界隔开，平均每个振子有$\bar q$份能量。一块的平均是${\bar q+\eta}$、另一块是${\bar q-\eta}$时，合起来的多重性记作$W$，平分时的记作$W_{\max}$。$N$和$N\bar q$都很大、$|\eta|$比$\bar q$小得多时，${\ln\frac W{W_{\max}}\approx-\frac{N\eta^2}{\bar q(1+\bar q)}}$。

:::proof
**证明思路**：记${s(u)=(1+u)\ln(1+u)-u\ln u}$。[多重性相乘](lesson:physics.thermal-physics.microstates#thm-multiplicity-product)，对数相加，所以${\ln W\approx N[s(\bar q+\eta)+s(\bar q-\eta)]}$。

在$\bar q$处展开，一次项一正一负消掉，二次项是${N\,s''(\bar q)\,\eta^2}$。${s'(u)=\ln\frac{1+u}u}$，${s''(u)=\frac1{1+u}-\frac1u=-\frac1{u(1+u)}}$，代进去就是。

略去的是四次项，它和留下的二次项之比是$\frac{\eta^2}{\bar q^2}$大小。这里不细估。

指数前面还有系数。把带根号的那条定理用到$\binom{N+q}q$上，再乘上$\frac N{N+q}$，每块的系数约是$\frac1{\sqrt{2\pi N\,\bar q(1+\bar q)}}$。那条定理要两种状态的个数都很大，这里就是$N$和$N\bar q$都很大。$\eta$比$\bar q$小得多时，系数几乎不变，相除时消掉。
:::

读法：$|\eta|$到了${\sqrt{\frac{\bar q(1+\bar q)}N}}$，多重性就降到平分时的${e^{-1}\approx0.37}$。峰的宽度就是这个大小。

再看宽度占$\bar q$的几分之几。$\bar q$比 1 大得多时，约是$\frac1{\sqrt N}$。$\bar q$比 1 小得多时，约是$\frac1{\sqrt{N\bar q}}$，比$\frac1{\sqrt N}$大得多。振子的个数取定，能量越少，峰相对地越宽。

一摩尔的晶体，$\bar q$在 1 上下时，宽度只有$\bar q$的$10^{-12}$大小。所以由:term[等概率假设]{id="physics.thermal-physics.equal-probability-postulate"}（fundamental postulate of statistical mechanics），两块晶体接触久了，两边各有多少，看上去就不变了。能量其实仍在倒手。

边界情况：每块平均只有一两份能量时，定理的条件不满足。算出的宽度和$\bar q$自己差不多大，能量全挤到一边也不稀奇。

## 几何图像

![七根宽 1 的柱并排立在横轴上，占着 1 到 8，柱底依次写着 ln 2 到 ln 8，一根比一根高。每根柱里，和左边那根柱一样高的部分是灰的，高出来的一截用强调色，第一根柱整根是强调色。绿色曲线 ln x 从 1 处的零点升起，在每根柱里都从强调色那一截的底走到顶](log-staircase.svg)

柱的总面积是${\ln2+\cdots+\ln8=\ln8!}$，曲线下的面积是${8\ln8-7}$。两者相差的，只在强调色那几截里。把它们往左推到一起，正好摞成一根宽 1、高$\ln8$的柱，所以相差不超过$\ln8$。

:::anim{component="function-plot"}
range: { x: [0, 1], y: [-0.05, 1.12] }
functions:
  - expr: "exp(N*(-x*log(max(x, 1e-9)) - (1 - x)*log(max(1 - x, 1e-9)) - log(2)))"
    label: |
      $e^{N[h(x)-\ln2]}$
sliders:
  - name: N
    min: 10
    max: 5000
    step: 10
    default: 50
    label: |
      部分的个数$N$
:::

横轴$x$是处在第一种状态的比例，纵轴（图上写作 y）是:term[多重性]{id="physics.thermal-physics.multiplicity"}和最大值之比。把$N$往大拖，一座圆丘收成一根针。

画的是只看指数的近似，不是准确的多重性。${N=10}$时差得看得出来：${x=0.8}$处曲线高 0.146，准确的比是${\frac{45}{252}\approx0.179}$。${N=100}$时，${x=0.6}$处是 0.134 和 0.136，几乎分不开。

## 例题

### 例 1　一升空气和一间屋子

设每个分子在左半边、右半边的机会各半，互不影响。

1. 一升空气约有$2.5\times10^{22}$个分子，取${N=10^{22}}$。左半边占的比例，通常离$\frac12$多远？占到$0.500001$时，:term[多重性]{id="physics.thermal-physics.multiplicity"}是最大值的几分之几？
2. 一间屋子取${N=10^{27}}$。左半边占到 51% 以上的概率约是多少？

**为什么想到这么做**：先看$N\delta^4$的大小，决定用哪个式子。第 2 问要的是许多项之和。只要每一项都不超过第一项，项数又不超过$N$，加起来，对数也几乎不变。

**推导**：

1. 比例的标准差是${\frac1{2\sqrt N}=5\times10^{-12}}$，通常就偏这么多。

   占到$0.500001$时${\delta=10^{-6}}$，${N\delta^4=10^{-2}}$，可以用钟形。略去的一项是${\frac43N\delta^4\approx0.013}$，只让比值变动百分之一。所以

   $$
   \frac\Omega{\Omega_{\max}}\approx e^{-2N\delta^2}=e^{-2\times10^{10}}=10^{-2\times10^{10}/\ln10}\approx10^{-8.7\times10^9} .
   $$

2. ${\delta=0.01}$，${N\delta^4=10^{19}}$，一点也不小，要用$h$。由它的展开式，

   $$
   \ln2-h(0.51)\approx2\delta^2+\frac43\delta^4\approx2.00013\times10^{-4} .
   $$

   乘上$N$，指数是$-2.00013\times10^{23}$。

   从 51% 往上，每一项都比前一项小，项数不超过$N$。所以总和至多是第一项的$N$倍，对数至多添上${\ln N\approx62}$。前面的根号，对数也只有几十。它们和$10^{23}$比都可以不计，概率约是

   $$
   e^{-2.0\times10^{23}}\approx10^{-8.7\times10^{22}} .
   $$

一升空气里，连百万分之一的偏离都见不到。把比值写成小数，小数点后面先要写八十多亿个零。屋子里要偏一个百分点，零的个数又是它的十万亿倍。

第 2 问要是仍用$e^{-2N\delta^2}$，指数是$-2\times10^{23}$，写成两位有效数字看不出差别。可两个指数相差约$1.3\times10^{19}$，概率自己就差到$e^{1.3\times10^{19}}$倍。

### 例 2　一摩尔铅里的能量有几种分法

把 1 摩尔铅当作:term[爱因斯坦固体]{id="physics.thermal-physics.einstein-solid"}，和外界隔开，平均每个振子有 2 份能量，数是设的。

1. 它的:term[多重性]{id="physics.thermal-physics.multiplicity"}写出来有多少位？
2. 把它看成左右一样的两半，互相接触。左半边的能量比平分时多百万分之一，多重性是平分时的几分之几？

**为什么想到这么做**：振子有$10^{24}$个，准确的组合数写不出，对数却只要一步。第 2 问正是两块晶体分能量，先把「多百万分之一」换成每个振子多几份。

**推导**：

1. 一个原子算三个振子，${N=3\times6.02\times10^{23}=1.806\times10^{24}}$。${\bar q=2}$，

   $$
   \ln\Omega\approx N(3\ln3-2\ln2)\approx1.806\times10^{24}\times1.910\approx3.45\times10^{24} .
   $$

   误差不超过${3\ln(3N)}$，不到 200，不用管。除以${\ln10\approx2.303}$，${\Omega\approx10^{1.5\times10^{24}}}$，约有${1.5\times10^{24}}$位。

2. 每一半有${9.03\times10^{23}}$个振子，${\eta=2\times10^{-6}}$。所以

   $$
   \ln\frac W{W_{\max}}\approx-\frac{9.03\times10^{23}\times4\times10^{-12}}{2\times3}\approx-6.0\times10^{11} .
   $$

   除以$\ln10$，比值约是$10^{-2.6\times10^{11}}$。

第 1 问说的是位数，不是数自己。每位数字写 1 毫米宽，这个数要写约 16 万光年长，比银河系的直径还长。

第 2 问说，两半的能量哪怕只偏百万分之一，分法和平分时相比，也少得可以不计。单看这时的分法，却一点不少，种数写出来仍约有${1.5\times10^{24}}$位。由:term[等概率假设]{id="physics.thermal-physics.equal-probability-postulate"}，一块孤立的铅放久了，左右两半的能量看上去总是一样多。

## 常见误区

- 「$N$越大，正好一半对一半的机会越大。」反了，这个机会约是$\sqrt{\frac2{\pi N}}$，$N$大到 4 倍，它就减半。一升空气里，它不到千亿分之一。最可能的那一个:term[宏观态]{id="physics.thermal-physics.macrostate"}，自己的机会也可以很小。
- 「两个:term[多重性]{id="physics.thermal-physics.multiplicity"}的对数几乎相等，两个多重性就差不多大。」不对，例 1 第 1 问的两个多重性，对数都约是$7\times10^{21}$，相差$2\times10^{10}$，相对差别不到千亿分之一。可多重性自己差到$e^{2\times10^{10}}$倍。对数差多少，要拿 1 去比，不能拿对数自己去比。
