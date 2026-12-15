---
id: math.probability.exponential-distribution
title: |
  指数分布
goal: |
  会用指数分布描述寿命和等待时间，并说明它为什么没有记忆。
prerequisites: [math.probability.continuous-distributions, math.calculus.integration-by-parts]
minutes: 43
summary: |
  指数分布的${P(T>t)=e^{-\lambda t}}$（${t\ge0}$），期望是$\frac1\lambda$，已活过多久不影响还能活多久。
status: reviewed
---

## 这一节要回答的问题

碳-14 的半衰期约为$5730$年：一大堆碳-14 原子，过$5730$年剩下一半。从中挑出一个原子，它平均能「活」多少年，也是$5730$年吗？一个已经存在了一万年的碳-14 原子，和刚在高空大气里生成的相比，会衰变得更快吗？

## 讲解

### 从几何分布取极限

一个碳-14 原子什么时候衰变，事先说不准。设想把时间切成长$\Delta t$的小段，$\Delta t$很短。

取一个常数${\lambda>0}$，$\Delta t$短到${\lambda\Delta t<1}$。我们假设：原子在每一小段里衰变的概率（probability）都是$\lambda\Delta t$，和它已经存在了多久无关。还假设各段里衰变不衰变:term[相互独立]{id="math.probability.independent-events"}（independent）。

这样，每一小段是一次:term[伯努利试验]{id="math.probability.bernoulli-trial"}（Bernoulli trial），「衰变」算成功。原子在第$K$段里衰变，$K$就是第一次成功时做的次数，服从参数为$\lambda\Delta t$的:term[几何分布]{id="math.probability.geometric-distribution"}（geometric distribution）。前$n$段都没衰变，就是${K>n}$，概率是$(1-\lambda\Delta t)^n$。「一直切下去」要怎样理解，见下面「无穷次重复」一块。

原子衰变的那一段在时刻$K\Delta t$结束。给定时刻${t\ge0}$，它一般不是$\Delta t$的整数倍。记$n$为不超过$\frac t{\Delta t}$的最大整数，于是${n\Delta t\le t<(n+1)\Delta t}$。$K$是正整数，${K\Delta t>t}$就是${K>n}$，所以

$$
P(K\Delta t>t)=(1-\lambda\Delta t)^n.
$$

令${\Delta t\to0^+}$，$t$不动，$n$跟着变。把$(1-\lambda\Delta t)^n$写成$e^{n\ln(1-\lambda\Delta t)}$，指数拆成三个因子：

$$
n\ln(1-\lambda\Delta t)=-\lambda\cdot n\Delta t\cdot\frac{\ln(1-\lambda\Delta t)}{-\lambda\Delta t}.
$$

由${t-\Delta t<n\Delta t\le t}$和夹逼定理（squeeze theorem），${n\Delta t\to t}$。取整丢掉的零头不碍事：$n\Delta t$和$t$相差不到一个$\Delta t$。

由[两个重要极限](lesson:math.calculus.special-limits#thm-log-exp-limits)里的推论，${u\to0}$时${\frac{\ln(1+u)}u\to1}$。取${u=-\lambda\Delta t}$，最后一个因子就趋于$1$。所以指数趋于$-\lambda t$。$e^x$连续，于是${P(K\Delta t>t)}$趋于$e^{-\lambda t}$。

这是得到公式的想法，不是证明。「每一小段里衰变的概率是$\lambda\Delta t$」只是对很短的$\Delta t$说的假设。换一个$\Delta t$，模型也跟着换了。这个极限让人猜到，原子活过时刻$t$的概率应当是$e^{-\lambda t}$，下面就把它写进定义。

热学[平均自由程](lesson:physics.thermal-physics.mean-free-path)一节的第 6 题，用同样的连乘得到分子飞过$x$还没撞上的比例$e^{-x/\lambda}$。那里的$\lambda$是:term[平均自由程]{id="physics.thermal-physics.mean-free-path"}（mean free path），是一个平均值，对应这里的$\frac1\lambda$（见下面的定理 1）。

### 无穷次重复

「把:term[伯努利试验]{id="math.probability.bernoulli-trial"}一直做下去」要有一个:term[样本空间]{id="math.probability.sample-space"}（sample space）。每次成功记作 1，失败记作 0。一个:term[样本点]{id="math.probability.sample-point"}（sample point）就是一个无穷的 0、1 串，$K$是其中第一个 1 的位置。

这样的串排不成一列，是:term[不可数]{id="math.logic-sets.uncountable-set"}（uncountable）的，见[不可数集与对角线论证](lesson:math.logic-sets.uncountable-sets)例 1。所以不能像有限个结果时那样，给每个串规定一个概率再加起来。

只和前$k$次有关的事件，概率照只做$k$次的:term[独立重复试验]{id="math.probability.repeated-bernoulli-trials"}（repeated Bernoulli trials）来算。例如「前$k$次都失败」的概率是$(1-p)^k$，$p$是成功的概率。全体这样的串上，能规定满足:term[概率的公理]{id="math.probability.probability-axioms"}（axioms of probability）的$P$，又让这些事件取上面的概率。这是一条定理，要用到测度论（measure theory），这里不证。

[二项分布与几何分布](lesson:math.probability.discrete-distributions)一节说「:term[独立]{id="math.probability.independent-events"}地重复做下去」，指的就是这样的模型。

永远不成功的概率是多少？记$A_k$为「前$k$次都失败」，这些事件一个包含下一个。一次也不成功，就是所有$A_k$都发生，即它们的交。由:term[概率的连续性]{id="math.probability.continuity-of-probability"}（continuity of probability），这个交的概率是${\lim_{k\to\infty}(1-p)^k=0}$。

全是 0 的那个串仍是一个样本点，只是概率为零。在别的串上，$K$都有定义。放到原子上说：照开头的模型，原子迟早会衰变，概率是$1$。

### 指数分布

::anchor{id="def-exponential-distribution"}
设$\lambda>0$。如果随机变量（random variable）$T$有:term[概率密度]{id="math.probability.probability-density"}（probability density）$f$，在${t\ge0}$时${f(t)=\lambda e^{-\lambda t}}$，在${t<0}$时${f(t)=0}$，就说$T$服从参数为$\lambda$的:term[指数分布]{id="math.probability.exponential-distribution"}（exponential distribution），$\lambda$也叫它的速率（rate）。

${t\ge0}$时，$T$的:term[分布函数]{id="math.probability.cumulative-distribution-function"}（cumulative distribution function）是

$$
F(t)=\int_0^t\lambda e^{-\lambda s}\,\dd s=1-e^{-\lambda t},\qquad P(T>t)=e^{-\lambda t}.
$$

${t<0}$时${F(t)=0}$，所以$T$取负值的概率为零。

为什么这样定义：${P(T>t)=e^{-\lambda t}}$正是上面取极限猜到的式子，对$t$求导再变号，就得到$f$。${t\to+\infty}$时${F(t)\to1}$，所以$f$的总积分是 1。$f$只在$0$处跳一下，两侧的极限都存在。这合[连续型随机变量与概率密度](lesson:math.probability.continuous-distributions#thm-density)一节对密度的约定，那里的定理 1 照样能用。

边界情况：$\lambda$越大，$e^{-\lambda t}$降得越快，原子越短命。密度在${t=0}$处最大，往右一直减小。${\lambda\le0}$不行。${\lambda=0}$时$\lambda e^{-\lambda t}$恒为零，${\lambda<0}$时它是负的，都不是密度。

### 期望与方差

::anchor{id="thm-exponential-moments"}
**定理 1**　设$T$服从参数为$\lambda$的:term[指数分布]{id="math.probability.exponential-distribution"}，则$T$有:term[期望]{id="math.probability.expectation"}（expectation）和:term[方差]{id="math.probability.variance"}（variance），${\E(T)=\frac1\lambda}$，${\Var(T)=\frac1{\lambda^2}}$。

:::proof
**证明**：设$b>0$。用分部积分（integration by parts，见[分部积分法](lesson:math.calculus.integration-by-parts#thm-parts-definite)），取${u=t}$、${v=-e^{-\lambda t}}$，得

$$
\int_0^bt\lambda e^{-\lambda t}\,\dd t=-te^{-\lambda t}\Big|_0^b+\int_0^be^{-\lambda t}\,\dd t=-be^{-\lambda b}+\frac{1-e^{-\lambda b}}\lambda.
$$

[洛必达法则](lesson:math.calculus.lhopital)一节的例 2 说过，${x\to+\infty}$时${\frac{x^{10}}{e^x}\to0}$，把$10$换成任何正数都一样。取${x=\lambda b}$。于是${b\to+\infty}$时，$be^{-\lambda b}$和$b^2e^{-\lambda b}$都趋于零。所以${\int_0^{+\infty}t\lambda e^{-\lambda t}\,\dd t=\frac1\lambda}$。

被积函数（integrand）不取负值，${t<0}$时又是$0$，所以期望存在，${\E(T)=\frac1\lambda}$。

再取${u=t^2}$、${v=-e^{-\lambda t}}$，得

$$
\int_0^bt^2\lambda e^{-\lambda t}\,\dd t=-b^2e^{-\lambda b}+\frac2\lambda\int_0^bt\lambda e^{-\lambda t}\,\dd t,
$$

${b\to+\infty}$时它趋于$\frac2{\lambda^2}$。由[连续型随机变量与概率密度](lesson:math.probability.continuous-distributions)一节$\E\bigl(g(X)\bigr)$的积分式，${\E(T^2)=\frac2{\lambda^2}}$。那一节也说过${\Var(X)=\E(X^2)-[\E(X)]^2}$照样成立，所以${\Var(T)=\frac2{\lambda^2}-\frac1{\lambda^2}=\frac1{\lambda^2}}$。
:::

白话：照开头的模型，每一小段$\Delta t$里衰变的机会是$\lambda\Delta t$，平均就要等$\frac1\lambda$。:term[几何分布]{id="math.probability.geometric-distribution"}的期望是$\frac1p$（见[数学期望](lesson:math.probability.expectation#thm-geometric-expectation)），也是这个道理。$\lambda$越小，寿命越长，也越分散。物理里常把平均寿命（mean lifetime）记作${\tau=\frac1\lambda}$。

### 无记忆性

::anchor{id="thm-exponential-memoryless"}
**定理 2（:term[无记忆性]{id="math.probability.memorylessness"}，memorylessness）**　设$T$服从参数为$\lambda$的:term[指数分布]{id="math.probability.exponential-distribution"}，$s$、$t$是非负实数，则${P(T>s)>0}$，:term[条件概率]{id="math.probability.conditional-probability"}（conditional probability）${P(T>s+t\mid T>s)}$有定义，并且${P(T>s+t\mid T>s)=P(T>t)}$。

:::proof
**证明**：${P(T>s)=e^{-\lambda s}>0}$。${\{T>s+t\}\subseteq\{T>s\}}$，两者的交就是$\{T>s+t\}$，所以左边是$\frac{e^{-\lambda(s+t)}}{e^{-\lambda s}}=e^{-\lambda t}$，正是右边。
:::

白话：已经活过$s$的原子，再活过$t$的概率，和刚生成的原子活过$t$一样。它不记得自己已经存在了多久。

[二项分布与几何分布](lesson:math.probability.discrete-distributions#thm-memoryless)一节里，:term[几何分布]{id="math.probability.geometric-distribution"}也有无记忆性，那里的$m$、$k$只取非负整数。这里的$s$、$t$可以是任何非负实数。[连续型随机变量与概率密度](lesson:math.probability.continuous-distributions)例 2 算过，:term[均匀分布]{id="math.probability.uniform-distribution"}（uniform distribution）没有这个性质。

反过来，设随机变量$T$只取非负值，每个${P(T>t)}$（${t\ge0}$）都大于零。如果它对所有非负实数$s$、$t$都满足定理 2 的等式，它就服从指数分布，证明见第 5 题。这里不用先假设$T$是:term[连续型随机变量]{id="math.probability.continuous-random-variable"}（continuous random variable），连续型是推出来的。

### 半衰期

::anchor{id="def-half-life"}
设$T$服从参数为$\lambda$的:term[指数分布]{id="math.probability.exponential-distribution"}。由${P(T\le m)=1-e^{-\lambda m}=\frac12}$解出的${m=\frac{\ln2}\lambda\approx\frac{0.693}\lambda}$，叫作$T$的半衰期（half-life）。它是$T$的中位数（median）：$T$小于它、大于它的概率各是$\frac12$。

为什么这样叫：一大堆原子各自:term[独立]{id="math.probability.independent-events"}地衰变时，过一个半衰期，剩下的约是一半。比例为什么接近概率，见[大数定律](lesson:math.probability.law-of-large-numbers)。过$k$个半衰期，每个原子还在的概率是${e^{-k\lambda m}=\frac1{2^k}}$。边界情况：过两个半衰期不是衰变完，而是剩下约四分之一。

用:term[无记忆性]{id="math.probability.memorylessness"}读：熬过前一个半衰期的原子和新的一样。下一个半衰期里，它照样只有一半的机会留下。

半衰期比平均寿命$\frac1\lambda$短，因为${\ln2<1}$。一大半原子活不到平均寿命：${P\bigl(T\le\frac1\lambda\bigr)=1-e^{-1}\approx0.63}$。少数原子活得特别久，把平均拉长了。

常微分方程的[可分离变量的方程](lesson:math.ode.separable#def-exponential-growth)一节，把${y=y_0e^{kx}}$（${k<0}$）减少一半的时间$\frac{\ln2}{|k|}$也叫半衰期。一大堆原子剩下的比例约按$e^{-\lambda t}$减小，取${k=-\lambda}$，两个半衰期是同一个数。那一节说的是一个量怎样减少，这里说的是一个原子的寿命，两边各自起名。

## 几何图像

:::anim{component="function-plot"}
range: { x: [0, 6], y: [0, 1.7] }
functions:
  - expr: "exp(-lam*x) + 0*sqrt(x)"
    label: |
      $P(T>t)=e^{-\lambda t}$
  - expr: "(1 - lam*d)^floor(x/d) + 0*sqrt(x)"
    label: |
      切成小段：$(1-\lambda\Delta t)^n$
  - expr: "lam*exp(-lam*x) + 0*sqrt(x)"
    label: |
      密度$f(t)=\lambda e^{-\lambda t}$
points:
  - { x: "log(2)/lam", y: "0.5" }
  - { x: "1/lam", y: "exp(-1)" }
sliders:
  - name: lam
    min: 0.4
    max: 1.6
    step: 0.2
    default: 0.8
    label: |
      速率$\lambda$
  - name: d
    min: 0.05
    max: 0.5
    step: 0.05
    default: 0.3
    label: |
      小段的长$\Delta t$
:::

横轴（图上写作 x）是时间$t$。蓝线是${P(T>t)=e^{-\lambda t}}$，绿线是:term[密度]{id="math.probability.probability-density"}$\lambda e^{-\lambda t}$。橙色的台阶是开头切成小段的模型里的${P(K\Delta t>t)=(1-\lambda\Delta t)^n}$。把$\Delta t$往小拖，台阶越来越密，越来越贴近蓝线。

蓝线上有两个圆点。左边的在半衰期$\frac{\ln2}\lambda$处，高$\frac12$，右边的在平均寿命$\frac1\lambda$处。拖$\lambda$，两个圆点一起左右移动，左边的总在右边的左边。绿线从高$\lambda$的地方一路往下降，寿命落在$0$附近的机会最大。

## 例题

### 例 1　碳-14 原子活多久

碳-14 的半衰期取$5730$年，一个碳-14 原子的寿命$T$（单位：年）服从:term[指数分布]{id="math.probability.exponential-distribution"}。

1. 它的平均寿命是多少年？
2. 刚生成的碳-14 原子活过一万年的概率是多少？
3. 一个已经存在了一万年的碳-14 原子，再存在$5730$年的概率是多少？

**为什么想到这么做**：先由半衰期${m=\frac{\ln2}\lambda}$求出速率$\lambda$。第 1 问用定理 1，第 2 问用${P(T>t)=e^{-\lambda t}}$。第 3 问是:term[条件概率]{id="math.probability.conditional-probability"}，用定理 2。

**推导**：${\lambda=\frac{\ln2}{5730}}$（单位：每年）。

1. ${\E(T)=\frac1\lambda=\frac{5730}{\ln2}\approx8267}$年。
2. ${P(T>10000)=e^{-10000\lambda}=2^{-10000/5730}\approx0.298}$。
3. 由定理 2，${P(T>15730\mid T>10000)=P(T>5730)=\frac12}$。

平均寿命约$8267$年，比半衰期长两千五百多年。刚生成的原子，十个里约有三个活过一万年。活过了一万年的原子，再过一个半衰期仍有一半的机会还在，和刚生成的一样。开头两问的答案是「不是」和「不会」。

### 例 2　保修期定多长

某种电子元件在正常使用期里的寿命记作$T$（单位：小时）。设$T$服从平均寿命为$50000$小时的:term[指数分布]{id="math.probability.exponential-distribution"}，可靠性工程里常这样假设。

1. 厂家要定一个保修期$w$，让每个元件在保修期里坏掉的概率不超过$1\%$，$w$最长是多少？
2. 一个元件已经用了$20000$小时还是好的，接下来$w$小时里坏掉的概率是多少？

**为什么想到这么做**：由定理 1，速率是${\lambda=\frac1{50000}}$（单位：每小时）。第 1 问要解不等式${P(T\le w)\le0.01}$。第 2 问是:term[条件概率]{id="math.probability.conditional-probability"}，用定理 2。

**推导**：第 1 问，${P(T\le w)=1-e^{-w/50000}\le0.01}$，即${e^{-w/50000}\ge0.99}$，解得${w\le-50000\ln0.99\approx502.5}$。保修期最长约$502.5$小时，按整小时定就是$502$小时。卖出的元件很多时，保修期里坏掉的比例也接近$1\%$。第 2 问，条件概率也满足:term[概率的公理]{id="math.probability.probability-axioms"}（见[条件概率与乘法公式](lesson:math.probability.conditional-probability#thm-conditional-axioms)），由定理 2，

$$
P(T\le20000+w\mid T>20000)=1-P(T>w)=P(T\le w).
$$

它和新元件在保修期里坏掉的概率一样，不超过$1\%$。

平均寿命五万小时，约是连续用五年八个月，保修期却只能定五百小时左右，约三个星期。原因是:term[密度]{id="math.probability.probability-density"}在$0$处最大，坏得早的情形最常见。照这个模型，用了两万小时的元件和新的一样可靠。实际的元件是不是这样，见第 7 题。

## 常见误区

- 「半衰期就是平均寿命。」不对：半衰期是$\frac{\ln2}\lambda$，平均寿命是$\frac1\lambda$，前者约是后者的$0.69$倍。碳-14 的半衰期约$5730$年，平均寿命约$8267$年（例 1）。
- 「:term[指数分布]{id="math.probability.exponential-distribution"}的取值最可能落在平均寿命附近。」:term[密度]{id="math.probability.probability-density"}在$0$处最大。参数为$\lambda$时，取值落在$\bigl[0,\frac{0.1}\lambda\bigr]$里的概率约是$0.095$。落在同样长的$\bigl[\frac{0.95}\lambda,\frac{1.05}\lambda\bigr]$里的只有约$0.037$，不到前者的四成。
- 「原子没有记忆，碳-14 就测不出样品有多老。」两件事别混：原子不记得自己存在了多久，样品里却少了衰变掉的那些原子。生物死后不再补进碳-14，过了$t$年，剩下的比例接近每个原子还在的概率$e^{-\lambda t}$。量出这个比例就解得出$t$（大气里碳-14 的含量历史上有起伏，实际测年还要校正）。
