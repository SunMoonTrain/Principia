---
id: math.probability.normal-distribution
title: |
  正态分布
goal: |
  会把正态分布标准化后计算概率，并知道它的密度为什么这样归一化。
prerequisites: [math.probability.continuous-distributions, math.vector-calculus.polar-double-integrals, math.calculus.integration-by-parts]
minutes: 42
summary: |
  ${X\sim N(\mu,\sigma^2)}$时$\frac{X-\mu}\sigma$服从$N(0,1)$，概率都查$\Phi$表；系数$\frac1{\sqrt{2\pi}\,\sigma}$使总面积为$1$。
status: reviewed
---

## 这一节要回答的问题

一家工厂车出的螺栓，直径平均是$10.00\,\mathrm{mm}$，:term[标准差]{id="math.probability.standard-deviation"}（standard deviation）是$0.02\,\mathrm{mm}$。图纸要求直径在$10.00\pm0.05\,\mathrm{mm}$以内，每边允许的偏差是标准差的两倍半，看上去很宽。一万个螺栓里，会有几个不合格？

只知道:term[期望]{id="math.probability.expectation"}（expectation）和标准差，这个问题答不出来，还得知道直径的分布。车床车出的尺寸，常常近似服从一种钟形的分布。它的:term[密度]{id="math.probability.probability-density"}（probability density）前面有一个系数$\frac1{\sqrt{2\pi}\,\sigma}$，这里的$\pi$是从哪里来的？

## 讲解

### 钟形曲线

把很多螺栓的直径量出来，每$0.01\,\mathrm{mm}$分一组画直方图，柱高取这一组的:term[频率]{id="math.probability.relative-frequency"}（relative frequency）除以组距。这样的图常常中间高，两边对称地降下去，像一口钟。

1733 年，棣莫弗（de Moivre）研究:term[二项分布]{id="math.probability.binomial-distribution"}（binomial distribution）时也碰到了它。试验次数$n$很大时，各个取值的概率可以用这样一条曲线的高度来近似。为什么这么多地方都冒出这条曲线，是[中心极限定理](lesson:math.probability.central-limit-theorem)要回答的问题。

最简单的钟形是$e^{-t^2/2}$。它是偶函数（even function），在$t=0$处取最大值$1$，$|t|$越大，它越小。$|t|\ge2$时$\frac{t^2}2\ge|t|$，所以它不超过$e^{-|t|}$，两边降得极快。

设$\sigma>0$。把这个钟形平移到$\mu$，再横向拉宽到$\sigma$倍，就得到$e^{-(x-\mu)^2/(2\sigma^2)}$。要拿它当:term[概率密度]{id="math.probability.probability-density"}，还得除以它下面的总面积。这个面积是多少？

### 钟形下的面积

::anchor{id="thm-bell-area"}
**定理 1**　设$\mu$是实数，$\sigma>0$，则$\int_{-\infty}^{+\infty}e^{-(x-\mu)^2/(2\sigma^2)}\,\dd x=\sqrt{2\pi}\,\sigma$。

:::proof
**证明**：记$g(x)=e^{-(x-\mu)^2/(2\sigma^2)}$。想法是换元$x=\mu+\sqrt2\,\sigma s$，把$g$变成$e^{-s^2}$，再用高斯积分（Gaussian integral）。[极坐标下的二重积分](lesson:math.vector-calculus.polar-double-integrals)第 7 题就这样做过。:term[换元积分法]{id="math.calculus.integration-by-substitution"}（integration by substitution）不在这一节的前置里，下面直接用链式法则（chain rule）核对这一步。

记$G(s)=\int_0^se^{-u^2}\,\dd u$。被积函数连续，由[微积分基本定理](lesson:math.calculus.fundamental-theorem#thm-ftc)（fundamental theorem of calculus），$G'(s)=e^{-s^2}$。令$H(x)=\sqrt2\,\sigma\,G\bigl(\frac{x-\mu}{\sqrt2\,\sigma}\bigr)$，由[链式法则](lesson:math.calculus.chain-rule#thm-chain-rule)，

$$
H'(x)=\sqrt2\,\sigma\cdot e^{-\frac{(x-\mu)^2}{2\sigma^2}}\cdot\frac1{\sqrt2\,\sigma}=g(x).
$$

于是$H$是$g$的一个原函数（antiderivative）。记$\beta=\frac{b-\mu}{\sqrt2\,\sigma}$，由[牛顿-莱布尼茨公式](lesson:math.calculus.fundamental-theorem#thm-newton-leibniz)（Newton-Leibniz formula），$b>\mu$时

$$
\int_\mu^bg(x)\,\dd x=H(b)-H(\mu)=\sqrt2\,\sigma\int_0^{\beta}e^{-u^2}\,\dd u.
$$

$b\to+\infty$时$\beta\to+\infty$。[高斯积分](lesson:math.vector-calculus.polar-double-integrals#thm-gaussian)的证明后面说过，只看右半边，$\int_0^{+\infty}e^{-u^2}\,\dd u=\frac{\sqrt\pi}2$。所以$\int_\mu^{+\infty}g(x)\,\dd x=\sqrt2\,\sigma\cdot\frac{\sqrt\pi}2$。

左半边同样：$a<\mu$时$\int_a^\mu g(x)\,\dd x=\sqrt2\,\sigma\int_\alpha^0e^{-u^2}\,\dd u$，其中$\alpha=\frac{a-\mu}{\sqrt2\,\sigma}$。$a\to-\infty$时$\alpha\to-\infty$，而$\int_{-\infty}^0e^{-u^2}\,\dd u=\sqrt\pi-\frac{\sqrt\pi}2=\frac{\sqrt\pi}2$。两半各是$\frac{\sqrt{2\pi}}2\sigma$，加起来是$\sqrt{2\pi}\,\sigma$。
:::

系数分两部分来看。$\sqrt\pi$就是高斯积分，是把它平方成平面上的积分、换到极坐标算出来的。$\sqrt2\,\sigma$是把钟形$e^{-s^2}$横向拉宽的倍数：拉宽到几倍，面积就变成几倍。$\mu$只管平移，平移不改面积，所以结果里没有$\mu$。

上面说$g$是$e^{-t^2/2}$拉宽到$\sigma$倍，这也对得上。$e^{-t^2/2}$本身就是$e^{-s^2}$横向拉宽到$\sqrt2$倍。所以它下面的面积是$\sqrt{2\pi}$，再拉宽到$\sigma$倍，就是$\sqrt{2\pi}\,\sigma$。

除以$\sqrt{2\pi}\,\sigma$，面积正好是$1$。证明里还顺带得到：$x=\mu$左右两半的面积相等，各占一半。

### 正态分布

::anchor{id="def-normal-distribution"}
设$\mu$是实数，$\sigma>0$。如果随机变量（random variable）$X$有:term[概率密度]{id="math.probability.probability-density"}$f(x)=\frac1{\sqrt{2\pi}\,\sigma}e^{-(x-\mu)^2/(2\sigma^2)}$，就说$X$服从参数为$\mu$、$\sigma^2$的:term[正态分布]{id="math.probability.normal-distribution"}（normal distribution），记作${X\sim N(\mu,\sigma^2)}$。它也叫高斯分布（Gaussian distribution）：高斯（Gauss）1809 年用它描述观测的误差。

为什么这样定义：$f$处处连续、处处为正，由定理 1，总积分是$1$。[连续型随机变量与概率密度](lesson:math.probability.continuous-distributions)一节说过，这样的$f$一定是某个随机变量的密度。指数里写$2\sigma^2$、不写$\sigma^2$，是为了让$\sigma$正好是:term[标准差]{id="math.probability.standard-deviation"}，见下面的定理 2。

边界情况：$f$的图像关于直线$x=\mu$对称，峰就在这里，峰高是$\frac1{\sqrt{2\pi}\,\sigma}$。$\sigma$越大，曲线越矮越宽，面积总是$1$。

$\sigma=0$时这个式子没有意义。:term[连续型随机变量]{id="math.probability.continuous-random-variable"}（continuous random variable）取每一点的概率都是$0$，密度没法把概率全放在$\mu$一点上。

钟形的密度也不都是正态的。[连续型随机变量与概率密度](lesson:math.probability.continuous-distributions)第 6 题的$\frac1{\pi(1+x^2)}$也关于$0$对称、中间高。可它两边降得太慢，连:term[期望]{id="math.probability.expectation"}都没有。

### 期望与方差

::anchor{id="thm-normal-moments"}
**定理 2**　设${X\sim N(\mu,\sigma^2)}$，则$\E(X)=\mu$，$\Var(X)=\sigma^2$。

:::proof
**证明**：由链式法则，$X$的:term[密度]{id="math.probability.probability-density"}$f$满足$\bigl(-\sigma^2f(x)\bigr)'=(x-\mu)f(x)$。$x\to\pm\infty$时$f(x)\to0$。所以$(x-\mu)f(x)$在$\mu$右边的积分收敛，值是$\sigma^2f(\mu)$。左边的积分是它的相反数，两者正好抵消。

$|x|\le|x-\mu|+|\mu|$，由[比较判别法](lesson:math.calculus.improper-integrals#thm-improper-comparison)（comparison test），$|x|f(x)$的积分收敛，$X$有:term[期望]{id="math.probability.expectation"}。于是

$$
\E(X)=\int_{-\infty}^{+\infty}(x-\mu)f(x)\,\dd x+\mu\int_{-\infty}^{+\infty}f(x)\,\dd x=0+\mu=\mu.
$$

求:term[方差]{id="math.probability.variance"}（variance）用[分部积分](lesson:math.calculus.integration-by-parts#thm-parts-definite)（integration by parts），取$u=x-\mu$，$v=-\sigma^2f(x)$，$v'=(x-\mu)f(x)$。$b>\mu$时

$$
\int_\mu^b(x-\mu)^2f(x)\,\dd x=-\sigma^2(b-\mu)f(b)+\sigma^2\int_\mu^bf(x)\,\dd x.
$$

$b\to+\infty$时，$(b-\mu)f(b)=\frac{b-\mu}{\sqrt{2\pi}\,\sigma\,e^{(b-\mu)^2/(2\sigma^2)}}$是$\frac\infty\infty$型。由[洛必达法则](lesson:math.calculus.lhopital#thm-lhopital)（L'Hôpital's rule），它趋于$0$。由定理 1 的证明，右半边的$\int_\mu^{+\infty}f(x)\,\dd x=\frac12$，所以上式左边趋于$\frac{\sigma^2}2$。

左半边同理，所以$\Var(X)=\int_{-\infty}^{+\infty}(x-\mu)^2f(x)\,\dd x=\sigma^2$。方差的定义还要$x^2f(x)$的积分收敛，由$x^2\le2(x-\mu)^2+2\mu^2$和比较判别法，这也成立。
:::

白话：参数$\mu$就是期望，$\sigma$就是:term[标准差]{id="math.probability.standard-deviation"}，知道了这两个数，一个:term[正态分布]{id="math.probability.normal-distribution"}就定下来了。分部积分把$(x-\mu)^2$降成了常数，求方差又回到了定理 1 的面积。[极坐标下的二重积分](lesson:math.vector-calculus.polar-double-integrals)第 5 题用二重积分算过同一类积分，是另一条路。

### 标准正态分布

例 1 把螺栓的直径设成$N(10,\ 0.02^2)$，例 2 把新生儿的体重设成$N(3.3,\ 0.5^2)$。每个:term[正态分布]{id="math.probability.normal-distribution"}都要算自己的积分，被积函数又没有初等函数（elementary function）表示的原函数。好在它们都能化成同一个。

::anchor{id="def-standard-normal"}
$\mu=0$、$\sigma=1$的正态分布$N(0,1)$叫作:term[标准正态分布]{id="math.probability.standard-normal-distribution"}（standard normal distribution）。它的:term[密度]{id="math.probability.probability-density"}记作$\varphi(z)=\frac1{\sqrt{2\pi}}e^{-z^2/2}$，:term[分布函数]{id="math.probability.cumulative-distribution-function"}（cumulative distribution function）记作$\Phi(z)=\int_{-\infty}^z\varphi(t)\,\dd t$。

为什么单列出来：下面的定理 3 说明，每个正态分布都能化成它，有一张$\Phi$的表就够了。边界情况：$\Phi$写不成初等函数，因为$e^{-t^2/2}$没有初等函数表示的原函数。由定理 1 的证明，$\Phi(0)=\frac12$。

::anchor{id="def-standardization-continuous"}
[方差与标准差](lesson:math.probability.variance#def-standardization)一节给:term[离散型随机变量]{id="math.probability.discrete-random-variable"}（discrete random variable）定义了:term[标准化]{id="math.probability.standardization"}（standardization）。:term[连续型随机变量]{id="math.probability.continuous-random-variable"}$X$有:term[方差]{id="math.probability.variance"}时，也一样记$\mu=\E(X)$、:term[标准差]{id="math.probability.standard-deviation"}为$\sigma>0$，$\frac{X-\mu}\sigma$也叫作它的标准化。[连续型随机变量与概率密度](lesson:math.probability.continuous-distributions)一节说过，$\E(aX+b)=a\E(X)+b$、$\Var(aX+b)=a^2\Var(X)$照样成立。所以它的:term[期望]{id="math.probability.expectation"}仍是$0$，方差仍是$1$。

为什么照搬：以期望为零点、标准差为单位来量，这个做法和取值是不是一个个的无关。不过要标准化，先得有方差。边界情况：前面的$\frac1{\pi(1+x^2)}$连期望都没有，也就没法标准化。

::anchor{id="thm-standardize-normal"}
**定理 3**　设${X\sim N(\mu,\sigma^2)}$，则它的标准化$Z=\frac{X-\mu}\sigma$服从$N(0,1)$。所以$a<b$时，${P(a<X\le b)=\Phi\bigl(\frac{b-\mu}\sigma\bigr)-\Phi\bigl(\frac{a-\mu}\sigma\bigr)}$。

:::proof
**证明**：$\sigma>0$，不等式两边同乘它不变号。所以$Z$的分布函数是${F_Z(z)=P(X\le\mu+\sigma z)=F_X(\mu+\sigma z)}$。$f$处处连续，由[连续型随机变量与概率密度](lesson:math.probability.continuous-distributions#thm-density)定理 1 的 (4)，$F_X'=f$。再由链式法则，$F_Z'(z)=\sigma f(\mu+\sigma z)=\varphi(z)$。

$F_Z$和$\Phi$的导数处处相同，由[微分中值定理](lesson:math.calculus.mean-value-theorem#thm-same-derivative)的推论 2，两者只差一个常数。$z\to-\infty$时两者都趋于$0$，所以$F_Z=\Phi$。这就是说，$Z$服从$N(0,1)$。最后，${P(a<X\le b)}={P\bigl(\frac{a-\mu}\sigma<Z\le\frac{b-\mu}\sigma\bigr)}$，由[分布函数](lesson:math.probability.distribution-functions#thm-interval-probability)定理 1，它是两个$\Phi$值之差。
:::

白话：量一量$X$离期望有几个标准差，所有的正态分布就都化成了同一个$Z$。

反过来也成立，由$Z$可以造出任何一个正态分布：

::anchor{id="thm-from-standard-normal"}
**推论**　设${Z\sim N(0,1)}$，$\mu$是实数，$\sigma>0$，则$\mu+\sigma Z$服从$N(\mu,\sigma^2)$。

:::proof
**证明**：$\sigma>0$，所以$\mu+\sigma Z$的分布函数是$\Phi\bigl(\frac{x-\mu}\sigma\bigr)$。由链式法则，它的导数是$\frac1\sigma\varphi\bigl(\frac{x-\mu}\sigma\bigr)$，正是$N(\mu,\sigma^2)$的密度。这个导数处处连续。和定理 3 的证明一样，由微分中值定理的推论 2，分布函数就是它的积分。
:::

更一般的$aX+b$（$a\ne0$，$a$可以是负数）也服从正态分布，证明见第 5 题。

表里一般只列$z\ge0$的$\Phi(z)$。负的$z$用${\Phi(-z)=1-\Phi(z)}$换过来，理由是：由链式法则，又因为$\varphi$是偶函数，

$$
\bigl(\Phi(-z)\bigr)'=-\varphi(-z)=-\varphi(z)=\bigl(1-\Phi(z)\bigr)'.
$$

$z=0$时两者又都是$\frac12$，由微分中值定理的推论 2，它们处处相等。白话：$Z$落在$-z$左边和落在$z$右边的概率一样。

表也能反过来查。要找的界线$x$满足${P(X\le x)=p}$。先在表里找出使${\Phi(z)=p}$的$z$，再换回去，$x=\mu+\sigma z$。白话：先问「离期望几个标准差」，再把标准差换成$X$自己的单位。

### $3\sigma$ 原则

::anchor{id="thm-three-sigma"}
**定理 4（$3\sigma$ 原则，three-sigma rule）**　设${X\sim N(\mu,\sigma^2)}$，则${P(|X-\mu|\le\sigma)\approx0.683}$，${P(|X-\mu|\le2\sigma)\approx0.954}$，${P(|X-\mu|\le3\sigma)\approx0.997}$。

:::proof
**证明**：由定理 3 和${\Phi(-k)=1-\Phi(k)}$，对$k>0$，

$$
P(|X-\mu|\le k\sigma)=P(|Z|\le k)=\Phi(k)-\Phi(-k)=2\Phi(k)-1.
$$

查表，$\Phi(1)\approx0.8413$，$\Phi(2)\approx0.9772$，$\Phi(3)\approx0.99865$。
:::

白话：离:term[期望]{id="math.probability.expectation"}一个:term[标准差]{id="math.probability.standard-deviation"}以内的约占三分之二。两个以内的约占$95\%$，三个以内的几乎是全部。这几个数不随$\mu$、$\sigma$变。

边界情况：这三个数是:term[正态分布]{id="math.probability.normal-distribution"}的性质，换了分布一般就不对。设随机变量取$-1$、$1$的概率各是$\frac12$。它的期望是$0$，标准差是$1$。它的取值正好是$\mu\pm\sigma$两点，${P(|X-\mu|\le\sigma)=1}$，不是$0.683$。

## 几何图像

:::anim{component="function-plot"}
range: { x: [-6, 6], y: [-0.05, 0.9] }
functions:
  - expr: "exp(-(x - m)^2/(2*s^2))/(sqrt(2*pi)*s)"
    label: |
      $N(\mu,\sigma^2)$的密度
  - expr: "exp(-x^2/2)/sqrt(2*pi)"
    label: |
      $N(0,1)$的密度$\varphi$
sliders:
  - name: m
    min: -2
    max: 2
    step: 0.5
    default: 1
    label: |
      期望$\mu$
  - name: s
    min: 0.5
    max: 2
    step: 0.25
    default: 1.5
    label: |
      标准差$\sigma$
:::

蓝线是:term[正态分布]{id="math.probability.normal-distribution"}$N(\mu,\sigma^2)$的:term[密度]{id="math.probability.probability-density"}，橙线是:term[标准正态分布]{id="math.probability.standard-normal-distribution"}的密度$\varphi$。拖$\mu$，蓝线只左右平移。拖$\sigma$，蓝线横向伸缩，峰高反着变，曲线下的面积总是$1$。$\mu=0$、$\sigma=1$时，两条线重合。

![一条钟形曲线，横轴上从左到右标着 μ−3σ、μ−2σ、μ−σ、μ、μ+σ、μ+2σ、μ+3σ。曲线下面分三种深浅涂色：μ−σ 到 μ+σ 最深，往外到 μ±2σ 次深，再往外到 μ±3σ 最浅，更外面不涂。横轴下方有三条双向箭头，从上到下依次从 μ−σ 画到 μ+σ、从 μ−2σ 画到 μ+2σ、从 μ−3σ 画到 μ+3σ，中间分别写着 68.3%、95.4%、99.7%。](three-sigma.svg)

这张图画的是定理 4。横轴的刻度是$\mu+k\sigma$（$k=-3,\dots,3$），:term[标准化]{id="math.probability.standardization"}以后正是$z=k$。所以不论$\mu$、$\sigma$取多少，每条箭头所跨那一段的面积都一样，就是定理 4 的三个数。最外面没涂的两小块，合起来只有约$0.003$。

## 例题

### 例 1　螺栓的允许偏差

开头的螺栓，设直径$X$（$\mathrm{mm}$）服从$N(10.00,\ 0.02^2)$。合格的要求是${|X-10.00|\le0.05}$。一万个螺栓里大约有几个不合格？给$\Phi(2.5)\approx0.9938$。

**为什么想到这么做**：每边允许偏$0.05$，是:term[标准差]{id="math.probability.standard-deviation"}$0.02$的$2.5$倍。:term[标准化]{id="math.probability.standardization"}以后，不合格就是${|Z|>2.5}$，用定理 3 查表。

**推导**：由定理 3，$Z=\frac{X-10.00}{0.02}$服从$N(0,1)$。再由${\Phi(-z)=1-\Phi(z)}$，

$$
P(|X-10.00|>0.05)=P(|Z|>2.5)=2\bigl(1-\Phi(2.5)\bigr)\approx2\times0.0062=0.0124.
$$

一万个里约有$124$个不合格。每边允许偏两个半标准差，看着宽绰，可每八十个螺栓里仍约有一个要报废。

反过来，允许的偏差不变，把机床的标准差降到$0.01\,\mathrm{mm}$，每边允许的偏差就是$5\sigma$。不合格的概率变成$2\bigl(1-\Phi(5)\bigr)\approx5.7\times10^{-7}$，一百万个里不到一个。:term[正态分布]{id="math.probability.normal-distribution"}的尾巴降得极快，标准差减半，次品只剩原来的约两万分之一。

### 例 2　新生儿的体重

世界卫生组织把出生体重低于$2.5$千克叫作低出生体重。我国把出生体重达到或超过$4$千克的叫作巨大儿。设新生儿的体重$X$（千克）服从$N(3.3,\ 0.5^2)$，照这个模型，低出生体重和巨大儿各占多少？给$\Phi(1.6)\approx0.9452$，$\Phi(1.4)\approx0.9192$。

**为什么想到这么做**：两条界线:term[标准化]{id="math.probability.standardization"}以后，$2.5$变成$\frac{2.5-3.3}{0.5}=-1.6$。$4$同样变成$1.4$。表里没有负数，左边那一块用${\Phi(-z)=1-\Phi(z)}$。

**推导**：端点取不取，概率都一样。

$$
P(X<2.5)=\Phi(-1.6)=1-\Phi(1.6)\approx0.0548,\qquad P(X\ge4)=1-\Phi(1.4)\approx0.0808.
$$

照这个模型，约每$18$个新生儿里有一个低出生体重。巨大儿反而更多，约每$12$个里有一个。$4$千克离均值只有$0.7$千克，比$2.5$千克离得近。

实际的出生体重，左边的尾巴通常比:term[正态分布]{id="math.probability.normal-distribution"}的厚，早产的孩子要轻得多。所以拿正态模型估低出生体重的比例，要格外小心。

## 常见误区

- 「:term[正态分布]{id="math.probability.normal-distribution"}的取值只落在$\mu\pm3\sigma$以内。」不对：:term[密度]{id="math.probability.probability-density"}处处大于$0$，任何一段区间的概率都大于$0$。$3\sigma$以外的概率约是$0.003$，很小，但不是$0$。例 1 里离:term[期望]{id="math.probability.expectation"}超过$2.5\sigma$的螺栓，就有约$1.2\%$。
- 「$\sigma$越大，密度曲线的峰越高。」反了：曲线下的面积总是$1$，$\sigma$大，曲线摊得宽，峰就矮。峰高是$\frac1{\sqrt{2\pi}\,\sigma}$，和$\sigma$成反比。
- 「体重不会是负数，所以不能用正态分布描述体重。」正态分布确实给负值留了概率，可例 2 的模型里它只有$\Phi(-6.6)\approx2\times10^{-11}$，小到不必管。模型好不好，要看关心的那些概率算得准不准。例 2 末尾说的左边尾巴，才是这个模型真正要小心的地方。
- 「量出来的数据都近似服从正态分布。」不对：[连续型随机变量与概率密度](lesson:math.probability.continuous-distributions)里等车的时间服从$[0,10]$上的:term[均匀分布]{id="math.probability.uniform-distribution"}（uniform distribution）。它只在$[0,10]$里取值，正态分布却在每一段区间上的概率都大于$0$。钟形的数据也不一定是正态的，讲解里举过$\frac1{\pi(1+x^2)}$。
