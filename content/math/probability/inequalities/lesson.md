---
id: math.probability.inequalities
title: |
  马尔可夫不等式与切比雪夫不等式
goal: |
  会用马尔可夫不等式和切比雪夫不等式估计随机变量远离期望的概率。
prerequisites: [math.probability.continuous-distributions]
minutes: 37
summary: |
  ${X\ge0}$有期望、${a>0}$时${P(X\ge a)\le\frac{\E(X)}a}$；有方差、${\sigma>0}$、${k>0}$时${P(|X-\mu|\ge k\sigma)\le\frac1{k^2}}$。
status: reviewed
---

## 这一节要回答的问题

设某座城市家庭年收入的平均数是$10$万元，此外对收入怎样分布一无所知。年收入不少于$50$万元的家庭，最多可能占多少？再知道收入的:term[标准差]{id="math.probability.standard-deviation"}（standard deviation）是$12$万元，这个上限能压低多少？只凭一两个数，能对整个分布说出点什么？

## 讲解

### 马尔可夫不等式

等可能地任挑一户，把它的年收入（单位：万元）记作$X$，$X$是一个随机变量（random variable）。${P(X\ge50)}$就是年收入不少于$50$万元的家庭所占的比例。$X$的:term[期望]{id="math.probability.expectation"}（expectation）就是全城的平均收入$10$。设收入都不是负数。

假如不少于$50$万元的家庭超过五分之一，把全城的收入平分到每一户。光是这些家庭分出来的，每户就超过${50\times\frac15=10}$万元。其余家庭的收入不是负数，平均数就会超过$10$万元，和已知的矛盾。所以这样的家庭至多占五分之一。

这里没有用到收入怎样分布，只用了平均数和收入不是负数这两件事。

::anchor{id="thm-markov-inequality"}
**定理 1（:term[马尔可夫不等式]{id="math.probability.markov-inequality"}，Markov's inequality）**　设$X$是:term[离散型随机变量]{id="math.probability.discrete-random-variable"}（discrete random variable）或:term[连续型随机变量]{id="math.probability.continuous-random-variable"}（continuous random variable），${P(X\ge0)=1}$，并且$X$有期望，则对每个${a>0}$，都有${P(X\ge a)\le\frac{\E(X)}a}$。

读法：不取负值的随机变量，取到$a$以上的概率至多是$\frac{\E(X)}a$。期望是正数时，把$a$取成期望的$k$倍（${k>0}$）。读出来就是：取到期望的$k$倍以上的概率，至多是$\frac1k$。

:::proof
**证明**：离散型时，设$X$的不同取值是$x_1,x_2,\dots$，${p_k=P(X=x_k)}$。由${P(X\ge0)=1}$，取负值的$x_k$对应的概率都是$0$。所以${\E(X)=\sum_kx_kp_k}$的各项都不小于$0$。

去掉${x_k<a}$的那些项，和不会变大。留下的项都有${x_k\ge a}$，所以

$$
\E(X)\ge\sum_{x_k\ge a}x_kp_k\ge a\sum_{x_k\ge a}p_k=aP(X\ge a).
$$

最后一步用了[随机变量与分布列](lesson:math.probability.random-variables#thm-distribution-sum)里:term[分布列]{id="math.probability.probability-mass-function"}（probability mass function）求和的定理，两边除以$a$即得。

连续型时，设$f$是$X$的:term[概率密度]{id="math.probability.probability-density"}（probability density）。由${P(X\ge0)=1}$和${P(X=0)=0}$，得${P(X\le0)=0}$。对每个${R>0}$，${\int_{-R}^0f(x)\,\dd x\le P(X\le0)=0}$。在$[-R,0]$上${|x|\le R}$，于是

$$
\int_{-R}^0|x|f(x)\,\dd x\le R\int_{-R}^0f(x)\,\dd x=0.
$$

令${R\to+\infty}$，${x\le0}$的那一段对$\E(X)$没有贡献。于是

$$
\E(X)=\int_0^axf(x)\,\dd x+\int_a^{+\infty}xf(x)\,\dd x\ge0+a\int_a^{+\infty}f(x)\,\dd x=aP(X\ge a),
$$

最后一步用了[连续型随机变量与概率密度](lesson:math.probability.continuous-distributions#thm-density)的定理 1。
:::

为什么成立：期望是以概率为权的平均。不小于$a$的那些取值，每个至少贡献$a$乘上它的概率。其余的取值不是负的，不会把平均往回拉。

边界情况：${a\le\E(X)}$时右边不小于$1$，不等式成立，却什么也没说。任何概率本来就不超过$1$。它只在${a>\E(X)}$时才有用。$X$没有期望时右边没有定义，定理不管。

「不取负值」不能省。设$X$等可能地取$\pm1$，期望是$0$。取${a=1}$，左边${P(X\ge1)=\frac12}$，右边却是$0$。负的取值把平均往回拉，平均数就压不住大的取值了。

### 切比雪夫不等式

:term[马尔可夫不等式]{id="math.probability.markov-inequality"}只用了:term[期望]{id="math.probability.expectation"}。知道的还有:term[方差]{id="math.probability.variance"}（variance）时，可以把它用到离期望的距离上。记${\mu=\E(X)}$，${|X-\mu|\ge\varepsilon}$就是${(X-\mu)^2\ge\varepsilon^2}$。$(X-\mu)^2$不取负值，它的期望正是方差。

::anchor{id="thm-chebyshev-inequality"}
**定理 2（:term[切比雪夫不等式]{id="math.probability.chebyshev-inequality"}，Chebyshev's inequality）**　设$X$是:term[离散型]{id="math.probability.discrete-random-variable"}或:term[连续型随机变量]{id="math.probability.continuous-random-variable"}，有方差，${\mu=\E(X)}$，则对每个${\varepsilon>0}$，都有${P(|X-\mu|\ge\varepsilon)\le\frac{\Var(X)}{\varepsilon^2}}$。:term[标准差]{id="math.probability.standard-deviation"}$\sigma$大于$0$时取${\varepsilon=k\sigma}$（${k>0}$），得${P(|X-\mu|\ge k\sigma)\le\frac1{k^2}}$。

读法：标准差大于$0$时，离期望$k$个标准差以上的概率至多是$\frac1{k^2}$。换个说法，$X$落在离期望不到$k$个标准差的范围里，概率至少是$1-\frac1{k^2}$。

:::proof
**证明**：离散型时，${Y=(X-\mu)^2}$也是离散型随机变量，${P(Y\ge0)=1}$。由[方差与标准差](lesson:math.probability.variance#def-variance)里方差的定义，${\E(Y)=\Var(X)}$。事件${\{|X-\mu|\ge\varepsilon\}}$就是${\{Y\ge\varepsilon^2\}}$。对$Y$用马尔可夫不等式，取${a=\varepsilon^2}$即得。

连续型时，$(X-\mu)^2$是不是连续型、:term[密度]{id="math.probability.probability-density"}是什么，要用[随机变量的函数的分布](lesson:math.probability.functions-of-random-variables)一节的办法才说得清。这里不用它，照马尔可夫不等式连续型的证法直接拆积分。记$f$是$X$的密度，则${\Var(X)=\int_{-\infty}^{+\infty}(x-\mu)^2f(x)\,\dd x}$。

把积分在$\mu-\varepsilon$和$\mu+\varepsilon$处分成三段，丢掉中间一段。两头的被积函数里${(x-\mu)^2\ge\varepsilon^2}$，所以

$$
\Var(X)\ge\varepsilon^2\Bigl(\int_{-\infty}^{\mu-\varepsilon}f(x)\,\dd x+\int_{\mu+\varepsilon}^{+\infty}f(x)\,\dd x\Bigr)=\varepsilon^2P(|X-\mu|\ge\varepsilon).
$$

两边除以$\varepsilon^2$即得。
:::

为什么成立：方差是$(X-\mu)^2$的平均。离期望$\varepsilon$以上的取值，$(X-\mu)^2$都至少是$\varepsilon^2$。这样的取值概率一大，方差就压不住。这里不用假设$X$不取负值，平方总不是负的。

边界情况：${k\le1}$时右边不小于$1$，不等式没有说什么。$X$没有方差时这条定理不能用，$X$不取负值、有期望的话，马尔可夫不等式还能用。

方差是$0$时，对每个${\varepsilon>0}$都有${P(|X-\mu|\ge\varepsilon)=0}$。事件${\bigl\{|X-\mu|\ge\frac1n\bigr\}}$（${n=1,2,\dots}$）一个包含于下一个，并起来是${\{X\ne\mu\}}$。由:term[概率的连续性]{id="math.probability.continuity-of-probability"}（continuity of probability），${P(X\ne\mu)=0}$，即${P(X=\mu)=1}$。离散型时，这就是[方差与标准差](lesson:math.probability.variance#thm-zero-variance)里由${\Var(X)=0}$推出${P(X=\mu)=1}$的那一半。

这个不等式比奈梅（Bienaymé）1853 年先得到。切比雪夫 1867 年独立地得到它，并用它证明了[大数定律](lesson:math.probability.law-of-large-numbers)（law of large numbers）。因此它也叫比奈梅-切比雪夫不等式（Bienaymé–Chebyshev inequality）。马尔可夫是切比雪夫的学生，定理 1 以他命名。

### 有多准

:term[马尔可夫不等式]{id="math.probability.markov-inequality"}对:term[期望]{id="math.probability.expectation"}相同、不取负值的所有分布都成立。:term[切比雪夫不等式]{id="math.probability.chebyshev-inequality"}对:term[方差]{id="math.probability.variance"}相同的所有分布都成立。它们没有用到分布的样子，所以对具体的某一个分布，常常差得很远。例 2 拿抛硬币算了一回，切比雪夫不等式给的上界是真实概率的四倍多。

那为什么还有用？第一，真实的概率要知道整个分布才算得出。收入这类量的分布往往不知道，期望和方差却能从数据里估出来。第二，知道分布时，精确值也常要逐项加很多项，上界却一步就写得出来。

第三，上界不挑分布：凡是满足定理条件的随机变量都能用。证明一般的定理时，这一点尤其方便。:term[魏尔斯特拉斯逼近定理]{id="math.analysis.weierstrass-approximation-theorem"}（Weierstrass approximation theorem）的证明估计远处的权重，用的正是这个办法，见[那一节](lesson:math.analysis.weierstrass-approximation)。

## 几何图像

![左右两幅图。左图横轴上标着 0 和 a，纵轴上标着 1；蓝色阶梯在 a 左边贴着横轴，在 a 处跳到高 1；绿色直线从原点出发，经过横坐标 a、高 1 的点继续上升，原点左边的一段画成虚线，落到横轴下方。右图横轴上标着 μ − ε、μ、μ + ε，纵轴上标着 1；蓝色阶梯在 μ − ε 与 μ + ε 之间贴着横轴，两边高 1；绿色抛物线的最低点在 μ 处，经过两个跳跃处高 1 的点](two-bounds.svg)

左图：${x\ge0}$时，直线${y=\frac xa}$总不低于阶梯。阶梯在${x\ge a}$时为$1$，否则为$0$。两边按$X$的分布求:term[期望]{id="math.probability.expectation"}，直线给出$\frac{\E(X)}a$，阶梯给出${P(X\ge a)}$，就得到:term[马尔可夫不等式]{id="math.probability.markov-inequality"}。${x<0}$的部分（虚线）落到阶梯下面，所以$X$能取负值时这一步不成立。

右图：抛物线${y=\frac{(x-\mu)^2}{\varepsilon^2}}$处处不低于阶梯。阶梯在${|x-\mu|\ge\varepsilon}$时为$1$，否则为$0$。两边求期望，抛物线给出$\frac{\Var(X)}{\varepsilon^2}$，阶梯给出${P(|X-\mu|\ge\varepsilon)}$，就得到:term[切比雪夫不等式]{id="math.probability.chebyshev-inequality"}。两幅图的纵轴按同一比例画。

## 例题

### 例 1　只知道平均收入

设开头那座城市的家庭年收入$X$（单位：万元）不取负值，平均数是$10$，:term[标准差]{id="math.probability.standard-deviation"}是$12$。

1. 只用平均数，年收入不少于$50$万元的家庭至多占多少？
2. 再用上标准差呢？
3. 这两个数说明了什么，没说明什么？

**为什么想到这么做**：第 1 问只知道:term[期望]{id="math.probability.expectation"}，$X$又不取负值，用:term[马尔可夫不等式]{id="math.probability.markov-inequality"}。第 2 问里，不少于$50$就是比期望多出$40$以上，一定离期望$40$以上。这正是:term[切比雪夫不等式]{id="math.probability.chebyshev-inequality"}管的事。

**推导**：

1. 由马尔可夫不等式，${P(X\ge50)\le\frac{10}{50}=0.2}$。
2. ${X\ge50}$时${|X-10|\ge40}$，所以前一个事件包含于后一个。由切比雪夫不等式，

   $$
   P(X\ge50)\le P(|X-10|\ge40)\le\frac{12^2}{40^2}=\frac{144}{1600}=0.09.
   $$

3. 只知道平均数，能保证的是：年收入$50$万元以上的家庭不超过两成。再知道标准差，上限降到不到一成。

这两个数都是上限，不是估计。真实的比例可能小得多，也可能一户也没有，它们说不出这个比例具体是多少。标准差比平均数还大，说明收入散得很开。

### 例 2　抛一百次硬币

[方差与标准差](lesson:math.probability.variance)例 2 把一枚均匀的硬币:term[独立]{id="math.probability.independent-events"}（independent）地抛$100$次。出现$60$次正面时，正面次数离:term[期望]{id="math.probability.expectation"}$2$个:term[标准差]{id="math.probability.standard-deviation"}。

1. 正面次数和$50$相差不少于$10$的概率，:term[切比雪夫不等式]{id="math.probability.chebyshev-inequality"}说至多是多少？真实的概率是多少？
2. 抛$10000$次时，正面次数和$5000$相差不少于$1000$。切比雪夫不等式给的上界和真实的概率各是多少？

**为什么想到这么做**：正面次数$X$服从:term[二项分布]{id="math.probability.binomial-distribution"}（binomial distribution），期望和:term[方差]{id="math.probability.variance"}在[方差与标准差](lesson:math.probability.variance#thm-binomial-variance)里算过。用切比雪夫不等式，$\varepsilon$取相差的次数。真实的概率就是把二项分布的:term[分布列]{id="math.probability.probability-mass-function"}里那些项加起来。

**推导**：

1. ${n=100}$时，

   $$
   \mu=np=50,\qquad\sigma=\sqrt{np(1-p)}=5,\qquad P(|X-50|\ge10)\le\frac{5^2}{10^2}=\frac14.
   $$

   真实的概率是

   $$
   P(|X-50|\ge10)=\Bigl(\sum_{k=0}^{40}+\sum_{k=60}^{100}\Bigr)\binom{100}k\frac1{2^{100}}\approx0.057,
   $$

   这$82$项是用计算机加起来的。
2. ${n=10000}$时${\sigma=50}$，相差的$1000$次是二十个标准差：

   $$
   P(|X-5000|\ge1000)\le\frac{50^2}{1000^2}=\frac1{400}.
   $$

   用计算机把对应的项加起来，真实的概率不到$10^{-88}$。

第一个上界是真实概率的四倍多，第二个差了八十几个数量级。切比雪夫不等式只知道期望和方差，不知道二项分布的取值多么集中在中间。可它不用加$82$项，一步就给出了上界四分之一。

## 常见误区

- 「:term[切比雪夫不等式]{id="math.probability.chebyshev-inequality"}只对左右对称的分布成立。」不对：证明里只用了:term[方差]{id="math.probability.variance"}的定义，没有用到分布的形状。例 1 的收入只设了:term[期望]{id="math.probability.expectation"}和:term[标准差]{id="math.probability.standard-deviation"}，收入的分布通常也不对称，不等式照样成立。
- 「多知道了方差，切比雪夫不等式给的上界一定比:term[马尔可夫不等式]{id="math.probability.markov-inequality"}的小。」不一定：$X$取$0,5$的概率依次是$0.8,0.2$。它的期望是$1$，方差是$4$。估计${P(X\ge3)}$，马尔可夫不等式给出$\frac13$，切比雪夫不等式给出的上界却是$1$。
