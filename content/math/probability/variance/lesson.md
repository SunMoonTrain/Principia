---
id: math.probability.variance
title: |
  方差与标准差
goal: |
  会求方差和标准差，并用$\Var(X)=\E(X^2)-[\E(X)]^2$计算。
prerequisites: [math.probability.expectation]
minutes: 25
summary: |
  $X^2$有期望时，方差$\E\bigl((X-\mu)^2\bigr)=\E(X^2)-\mu^2$（$\mu=\E(X)$），标准差是它的平方根。
status: reviewed
---

## 这一节要回答的问题

两台机器灌装同一种饮料，平均每瓶都是$500$毫升，一台每瓶和$500$毫升差不到$1$毫升，另一台忽多忽少。装的量的:term[期望]{id="math.probability.expectation"}（expectation）一样，好坏却差得很远。用一个什么数来说取值散得开不开？它该怎样算才方便？

## 讲解

### 方差与标准差

$X$取$499$、$501$的概率（probability）各是$\frac12$，$Y$取$480$、$520$的概率各是$\frac12$，两个随机变量（random variable）的:term[期望]{id="math.probability.expectation"}都是$500$。$X$离期望总是$1$，$Y$总是$20$。直接求$X-500$的期望，正负抵消，得$0$；先平方再求期望，$X$得$1$，$Y$得$400$。

::anchor{id="def-variance"}
设:term[离散型随机变量]{id="math.probability.discrete-random-variable"}（discrete random variable）$X$的不同取值是$x_1,x_2,\dots$，$p_k=P(X=x_k)$，$X^2$有期望（取值有一列时就是$\sum_kx_k^2p_k$收敛），这时$X$也有期望，记$\mu=\E(X)$。$\E\bigl((X-\mu)^2\bigr)=\sum_k(x_k-\mu)^2p_k$叫作$X$的:term[方差]{id="math.probability.variance"}（variance），记作$\Var(X)$；$\sqrt{\Var(X)}$叫作$X$的:term[标准差]{id="math.probability.standard-deviation"}（standard deviation），也叫均方差，记作$\sigma$或$\sigma_X$。

为什么这样定义：$|X-\mu|$也能量远近，可平方能展开、能逐项求期望，好算得多。方差的单位是$X$的单位的平方，开方以后又回到$X$的单位，上面$X$、$Y$的标准差$1$和$20$正是离期望的距离。方差只由:term[分布列]{id="math.probability.probability-mass-function"}（probability mass function）决定，也说一个分布（probability distribution）的方差；课本写作$D(X)$。

为什么要$X^2$有期望：取值有一列时，由$|x|\le\frac{1+x^2}2$（即$(|x|-1)^2\ge0$）和比较判别法（comparison test，见[比较判别法与积分判别法](lesson:math.calculus.comparison-tests#thm-comparison-test)），$\sum_k|x_k|p_k$收敛，$X$有期望；又$(x-\mu)^2\le2x^2+2\mu^2$，所以$\sum_k(x_k-\mu)^2p_k$也收敛。边界情况：$P(X=k)=\frac c{k^3}$（$k=1,2,\dots$，常数$c$使概率之和是$1$）时，$\sum_kk\cdot\frac c{k^3}$收敛，$\sum_kk^2\cdot\frac c{k^3}$发散，$X$有期望，却没有方差。

::anchor{id="thm-zero-variance"}
**定理**　设离散型随机变量$X$有方差，$\mu=\E(X)$，则$\Var(X)\ge0$；$\Var(X)=0$当且仅当$P(X=\mu)=1$。

:::proof
**证明**：$\sum_k(x_k-\mu)^2p_k$的各项都不小于$0$，和也不小于$0$。和是$0$当且仅当各项都是$0$，即${x_k\ne\mu}$的$p_k$都是$0$，也就是$P(X=\mu)=1$。
:::

### 怎样算方差

::anchor{id="thm-variance-formula"}
**定理**　设:term[离散型随机变量]{id="math.probability.discrete-random-variable"}$X$有:term[方差]{id="math.probability.variance"}，则$\Var(X)=\E(X^2)-[\E(X)]^2$。

:::proof
**证明**：记$\mu=\E(X)$。$(X-\mu)^2=X^2-2\mu X+\mu^2$的三项都是同一个$X$的函数，都有:term[期望]{id="math.probability.expectation"}，逐项求期望（见[数学期望](lesson:math.probability.expectation#thm-expectation-rules)），得$\E(X^2)-2\mu\cdot\mu+\mu^2=\E(X^2)-\mu^2$。
:::

为什么有用：不必先减去$\mu$再平方，$\mu$不是整数时省事得多。由$\Var(X)\ge0$还得到$\E(X^2)\ge[\E(X)]^2$，只有$X$以概率$1$取常数时才相等：平方的平均不小于平均的平方。热学的$\langle v^2\rangle-\langle v\rangle^2\ge0$（见[气体动理论](lesson:physics.thermal-physics.kinetic-theory)，:term[方均根速率]{id="physics.thermal-physics.rms-speed"}（root-mean-square speed）因此不小于平均速率）、线性代数[内积空间](lesson:math.linear-algebra.inner-product-spaces)第 6 题的$\bigl(\int_0^1f(x)\dd x\bigr)^2\le\int_0^1f(x)^2\dd x$，说的都是这件事。期望是$0$时，:term[标准差]{id="math.probability.standard-deviation"}就是方均根值（root-mean-square value），例如热学[能量均分定理](lesson:physics.thermal-physics.equipartition)第 6 题镜子的转角。

::anchor{id="thm-variance-linear"}
**定理**　设离散型随机变量$X$有方差，$a$、$b$是常数，则$\Var(aX+b)=a^2\Var(X)$，标准差变成原来的$|a|$倍。

:::proof
**证明**：$(aX+b)^2\le2a^2X^2+2b^2$，所以$aX+b$也有方差。$\E(aX+b)=a\E(X)+b$，$aX+b-\E(aX+b)=a\bigl(X-\E(X)\bigr)$，平方以后提出$a^2$。
:::

为什么这样：加上常数，只是整体平移；乘上$a$，离期望的距离都变成原来的$|a|$倍。

一次考试，数学平均$70$分、标准差$10$分，语文平均$80$分、标准差$4$分，某人两门都考了$84$分，哪一门更突出？数学高出平均$\frac{84-70}{10}=1.4$个标准差，语文只高出$\frac{84-80}4=1$个。

::anchor{id="def-standardization"}
设离散型随机变量$X$有方差，$\mu=\E(X)$，标准差$\sigma>0$。$\frac{X-\mu}\sigma$叫作$X$的:term[标准化]{id="math.probability.standardization"}（standardization）；由$\E(aX+b)=a\E(X)+b$和$\Var(aX+b)=a^2\Var(X)$，它的期望是$0$，方差是$1$。

为什么这样定义：以期望为零点、标准差为单位来量，不同的随机变量就能放在一起比，上面的$1.4$和$1$就是标准化以后的值。标准化只换了零点和单位，$\frac{X-\mu}\sigma$取$\frac{x_k-\mu}\sigma$的概率仍是$p_k$。边界情况：$\sigma=0$时$X$以概率$1$是常数，不能标准化。

### 几个分布的方差

::anchor{id="thm-binomial-variance"}
**定理**　参数为$p$的:term[两点分布]{id="math.probability.bernoulli-distribution"}（Bernoulli distribution）的:term[方差]{id="math.probability.variance"}是$p(1-p)$；参数为$n$、$p$的:term[二项分布]{id="math.probability.binomial-distribution"}（binomial distribution）的方差是$np(1-p)$。

:::proof
**证明**：两点分布的$X^2=X$，方差是$p-p^2$。$X\sim B(n,p)$、$n\ge2$时（$n=1$就是两点分布）先求$\E\bigl(X(X-1)\bigr)$：$k(k-1)\binom nk=n(n-1)\binom{n-2}{k-2}$（$2\le k\le n$，见[二项式定理](lesson:math.probability.binomial-theorem#thm-choose-leader)）把因数换成了和$k$无关的数，$k^2\binom nk$却不能这样换。$k=0$、$1$的项是$0$，所以

$$
\begin{aligned}
\E\bigl(X(X-1)\bigr)&=\sum_{k=2}^nk(k-1)\binom nkp^k(1-p)^{n-k}\\
&=n(n-1)p^2\sum_{k=2}^n\binom{n-2}{k-2}p^{k-2}(1-p)^{n-k}\\
&=n(n-1)p^2\bigl(p+(1-p)\bigr)^{n-2}=n(n-1)p^2,
\end{aligned}
$$

最后一步令$j=k-2$，用:term[二项式定理]{id="math.probability.binomial-theorem"}（binomial theorem）。于是$\E(X^2)=\E\bigl(X(X-1)\bigr)+\E(X)=n(n-1)p^2+np$，$\Var(X)=n(n-1)p^2+np-n^2p^2=np(1-p)$。
:::

$n$变成$4$倍，:term[标准差]{id="math.probability.standard-deviation"}$\sqrt{np(1-p)}$只变成$2$倍；由$\Var(aX+b)=a^2\Var(X)$，:term[频率]{id="math.probability.relative-frequency"}（relative frequency）$\frac Xn$的标准差是$\frac1n\sqrt{np(1-p)}=\sqrt{\frac{p(1-p)}n}$，随$n$增大而变小。$p(1-p)\le\frac14$，${n=1000}$时它不超过$0.016$：[二项分布与几何分布](lesson:math.probability.discrete-distributions)第 8 题随机问$1000$个人，问出的比例「可靠的程度」就这样量。数学分析[魏尔斯特拉斯逼近定理](lesson:math.analysis.weierstrass-approximation)的引理 (3)，算的正是二项分布的方差。

::anchor{id="thm-geometric-variance"}
**定理**　参数为$p$的:term[几何分布]{id="math.probability.geometric-distribution"}（geometric distribution）的方差是$\frac{1-p}{p^2}$。

:::proof
**证明**：设$X$服从这个分布，记$q=1-p$。和二项分布一样先求$\E\bigl(X(X-1)\bigr)=\sum_{k=2}^{\infty}k(k-1)q^{k-1}p$，它的部分和是$pqS_n$，$S_n=\sum_{k=2}^nk(k-1)q^{k-2}$。也用错位相减，相邻两项系数的差是$k(k-1)-(k-1)(k-2)=2(k-1)$：

$$
S_n-qS_n=2\sum_{k=2}^n(k-1)q^{k-2}-n(n-1)q^{n-1}.
$$

右边的和是$\sum_{j=1}^{n-1}jq^{j-1}$，$n\to\infty$时趋于$\frac1{p^2}$（见[数学期望](lesson:math.probability.expectation#thm-geometric-expectation)）。记$a=\ln\frac1q>0$，$x\to+\infty$时$\frac{x^2}{e^{ax}}$的分子、分母求两次导得$\frac2{a^2e^{ax}}\to0$（见[洛必达法则](lesson:math.calculus.lhopital#thm-lhopital)），所以$n^2q^n\to0$，$n(n-1)q^{n-1}\le\frac{n^2q^n}q\to0$。于是$pS_n\to\frac2{p^2}$；那个级数的各项都不小于$0$，部分和$pqS_n\to\frac{2q}{p^2}$，所以$\E\bigl(X(X-1)\bigr)=\frac{2q}{p^2}$，$\E(X^2)=\frac{2q}{p^2}+\frac1p$，方差是$\frac{2q}{p^2}+\frac1p-\frac1{p^2}=\frac q{p^2}$。
:::

$p$很小时，标准差$\frac{\sqrt{1-p}}p$和:term[期望]{id="math.probability.expectation"}$\frac1p$差不多大：掷骰子等第一个$6$点，平均要掷$6$次，标准差约有$5.5$次。只说平均要等多久，会漏掉等的次数散得很开这一点。

## 几何图像

![上下两幅柱图，横轴都是 0 到 8 的整数刻度。上图的柱在 3、4、5 处，中间的最高；下图的柱从 1 排到 7，4 处最高，两边矮而平。两图在 4 处各有一条竖虚线，标着 μ；各有一条以 μ 为中心的双向箭头，从 μ 减 σ 画到 μ 加 σ，两半各标 σ，上图的箭头短，下图的长](two-spreads.svg)

上图的随机变量取$3,4,5$的概率依次是$\frac14,\frac12,\frac14$，下图的取$1$到$7$，概率依次是$0.1,0.1,0.15,0.3,0.15,0.1,0.1$；柱高是概率，两幅按同一比例画。两者的:term[期望]{id="math.probability.expectation"}都是$4$（竖虚线），:term[标准差]{id="math.probability.standard-deviation"}分别约是$0.71$和$1.70$，双向箭头从$\mu-\sigma$画到$\mu+\sigma$：取值挤在期望旁边的短，散得开的长。标准差不是取值离期望最远的距离，箭头外面照样有柱。

## 例题

### 例 1　一颗骰子

求均匀骰子的点数$X$的:term[方差]{id="math.probability.variance"}和:term[标准差]{id="math.probability.standard-deviation"}。

**为什么想到这么做**：$\E(X)=\frac72$不是整数，用$\Var(X)=\E(X^2)-[\E(X)]^2$比逐个算$\bigl(k-\frac72\bigr)^2$省事。

**推导**：$\E(X^2)=\frac{1+4+9+16+25+36}6=\frac{91}6$，所以$\Var(X)=\frac{91}6-\frac{49}4=\frac{35}{12}\approx2.92$，$\sigma=\sqrt{\frac{35}{12}}\approx1.71$。照定义对一遍：$\bigl(k-\frac72\bigr)^2$依次是$\frac{25}4,\frac94,\frac14,\frac14,\frac94,\frac{25}4$，平均是$\frac{70}{24}=\frac{35}{12}$，一样。

### 例 2　抛一百次

一枚均匀的硬币:term[独立]{id="math.probability.independent-events"}（independent）地抛$100$次，出现$60$次正面，离:term[期望]{id="math.probability.expectation"}有几个:term[标准差]{id="math.probability.standard-deviation"}？抛$10000$次，出现$6000$次正面呢？

**为什么想到这么做**：正面次数服从:term[二项分布]{id="math.probability.binomial-distribution"}，$\mu=np$，$\sigma=\sqrt{np(1-p)}$；「离期望有几个标准差」就是:term[标准化]{id="math.probability.standardization"}以后的值$\frac{X-\mu}\sigma$。

**推导**：$n=100$时$\mu=50$，$\sigma=\sqrt{100\times\frac14}=5$，偏离$\frac{60-50}5=2$个标准差。$n=10000$时$\mu=5000$，$\sigma=50$，偏离$\frac{6000-5000}{50}=20$个标准差。同样是六成正面，偏离和$n$成正比，标准差只按$\sqrt n$增长，所以后者偏离的标准差个数是前者的$10$倍。这样的偏离有多大可能，见[马尔可夫不等式与切比雪夫不等式](lesson:math.probability.inequalities)。

## 常见误区

- 「$\Var(X)=\E(X^2)-\E(X)$。」减去的是$[\E(X)]^2$：:term[两点分布]{id="math.probability.bernoulli-distribution"}的$\E(X^2)-\E(X)=p-p=0$，:term[方差]{id="math.probability.variance"}却是$p(1-p)$。写成$\E(X)^2$容易和$\E(X^2)$看混，所以这里写成$[\E(X)]^2$。
- 「$\Var(2X)=2\Var(X)$。」一般不对：$2X$离:term[期望]{id="math.probability.expectation"}的距离是$X$的$2$倍，方差是$4$倍，只有$\Var(X)=0$时两边才相等。
- 「:term[标准差]{id="math.probability.standard-deviation"}就是离期望的距离的平均。」那是$\E(|X-\mu|)$，一般不相等：例 1 里点数离$\frac72$的距离是$\frac12$、$\frac32$、$\frac52$的概率各是$\frac13$，平均是$\frac32$，标准差约是$1.71$。把$\E(Y^2)\ge[\E(Y)]^2$用到${Y=|X-\mu|}$上，总有$\E(|X-\mu|)\le\sigma$。数学分析[魏尔斯特拉斯逼近定理](lesson:math.analysis.weierstrass-approximation)第 6 题估计逼近的速度，用的正是这一步。
