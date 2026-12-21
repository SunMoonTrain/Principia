---
id: math.probability.sums-of-random-variables
title: |
  独立随机变量之和与卷积
goal: |
  会用卷积求两个独立随机变量之和的分布。
prerequisites: [math.probability.joint-distributions, math.probability.poisson-distribution, math.probability.exponential-distribution]
minutes: 47
summary: |
  独立时，和的分布列$\sum_kP(X=k)P(Y=n-k)$、密度$\int f(x)g(z-x)\,\dd x$都由各自的分布定出。
status: reviewed
---

## 这一节要回答的问题

按重量卖的菜和肉，价钱是单价乘重量，算出来常带好几位小数。设想收银机把每件商品的价钱四舍五入到角，再加起来收钱。误差记作收的钱减去准确的价钱，每件都在 −5 分到 5 分之间。设它服从这一段上的:term[均匀分布]{id="math.probability.uniform-distribution"}（uniform distribution），两件的误差互不相干。

每一件的误差，落在这一段里哪儿都一样可能。两件的误差加起来，落在 −10 分到 10 分之间也是哪儿都一样可能吗？总误差最可能落在哪儿？

## 讲解

### 离散型：按其中一个的取值分块

设想一座城分成东西两区。东区一天的火警数记作$X$，西区的记作$Y$，它们都是:term[离散型随机变量]{id="math.probability.discrete-random-variable"}（discrete random variable）。全城的火警数是$X+Y$。

全城恰有 2 起，可能是东区 0 起、西区 2 起，也可能是 1 起和 1 起，或者 2 起和 0 起。两区的火警数:term[相互独立]{id="math.probability.independent-random-variables"}（independent random variables）时，每种分法的概率（probability）是两个概率之积。把各种分法的概率加起来就行。

::anchor{id="thm-discrete-convolution"}
**定理**　设$X$、$Y$是同一个:term[样本空间]{id="math.probability.sample-space"}（sample space）上相互独立的随机变量（random variable），都只取整数值。则对每个整数$n$，${P(X+Y=n)=\sum_kP(X=k)\,P(Y=n-k)}$，$k$取遍所有整数。这个式子叫作:term[卷积公式]{id="math.probability.convolution-formula"}（convolution formula）。

读法：和等于$n$，就是$X$取某个值、$Y$补上其余的部分。把每一种补法的概率加起来。独立时，每一种补法的概率是两个概率之积。

:::proof
**证明**：$k$取遍所有整数时，事件（event）${\{X=k,\ Y=n-k\}}$:term[两两互斥]{id="math.probability.pairwise-exclusive"}（pairwise mutually exclusive），并起来正是${\{X+Y=n\}}$。由:term[可数可加性]{id="math.probability.countable-additivity"}（countable additivity），${P(X+Y=n)}$是它们的概率之和。在随机变量独立的定义里，取只含一点的区间$[k,k]$和$[n-k,n-k]$。每一项就是${P(X=k)\,P(Y=n-k)}$。
:::

$X$只取非负整数时，${k<0}$的项都是$0$。$Y$也只取非负整数时，只剩${0\le k\le n}$的那些项。

为什么要独立：不独立时，每一项要换成:term[联合分布列]{id="math.probability.joint-probability-mass-function"}（joint probability mass function）里的${P(X=k,\ Y=n-k)}$。光知道$X$、$Y$各自的:term[分布列]{id="math.probability.probability-mass-function"}（probability mass function），算不出来。

边界情况：设$X$取 0、1 的概率各是$\frac12$，${Y=1-X}$。两者的分布列一样，$X+Y$却总等于$1$。照卷积公式算，得到的${P(X+Y=1)}$却是$\frac12$。

### 泊松分布之和

设两区一天的火警数都服从:term[泊松分布]{id="math.probability.poisson-distribution"}（Poisson distribution）。房屋很多，每处一天起火的机会很小，正是[泊松分布](lesson:math.probability.poisson-distribution)一节说的那种计数。全城的火警数服从什么分布？

::anchor{id="thm-poisson-sum"}
**定理**　设$X$、$Y$:term[相互独立]{id="math.probability.independent-random-variables"}，分别服从参数为$\lambda$、$\mu$的泊松分布，则$X+Y$服从参数为$\lambda+\mu$的泊松分布。

:::proof
**证明**：$X$、$Y$都只取非负整数。由:term[卷积公式]{id="math.probability.convolution-formula"}，对每个非负整数$n$，

$$
P(X+Y=n)=\sum_{k=0}^ne^{-\lambda}\frac{\lambda^k}{k!}\cdot e^{-\mu}\frac{\mu^{n-k}}{(n-k)!}=\frac{e^{-(\lambda+\mu)}}{n!}\sum_{k=0}^n\binom nk\lambda^k\mu^{n-k}.
$$

由:term[二项式定理]{id="math.probability.binomial-theorem"}（binomial theorem，见[二项式定理](lesson:math.probability.binomial-theorem#thm-binomial)），最后的和是$(\lambda+\mu)^n$，${n=0}$时也对。所以${P(X+Y=n)=e^{-(\lambda+\mu)}\frac{(\lambda+\mu)^n}{n!}}$。
:::

读法：由[泊松分布](lesson:math.probability.poisson-distribution#thm-poisson-moments)一节的定理，$\lambda$、$\mu$是两区平均每天的火警数。全城的参数就是两者之和。这合直觉：两区的许多小机会并在一起，仍是许多个小机会。

边界情况：差就不行。$X-Y$能取负值，不服从泊松分布。

### 连续型：把求和换成积分

开头收银的两个误差记作$X$、$Y$。它们是:term[连续型随机变量]{id="math.probability.continuous-random-variable"}（continuous random variable），取每一个值的概率都是$0$。按$X$的取值分块，每一块的概率都是$0$，上面的办法用不上。

改看$X+Y$的:term[分布函数]{id="math.probability.cumulative-distribution-function"}（cumulative distribution function）${P(X+Y\le z)}$。它是$(X,Y)$落在直线${x+y=z}$下方的概率。两者:term[相互独立]{id="math.probability.independent-random-variables"}时，:term[联合密度]{id="math.probability.joint-density"}（joint probability density）是两个:term[密度]{id="math.probability.probability-density"}（probability density）之积。这个概率就能积出来。

::anchor{id="thm-continuous-convolution"}
**定理**　设$X$、$Y$相互独立，分别有密度$f$、$g$。$f$、$g$都除有限个点外连续，在这些点处左、右极限都存在，并且$f$有界。则积分${h(z)=\int_{-\infty}^{+\infty}f(x)g(z-x)\,\dd x}$对每个实数$z$都收敛，$h$是$X+Y$的一个密度。这个式子也叫:term[卷积公式]{id="math.probability.convolution-formula"}。

读法：和要是$z$，一个取$x$，另一个就得取$z-x$。把各种取法的密度之积加起来。这和取整数值时一样，只是求和换成了积分。

:::proof
**证明思路**：先说平移和翻转。把一个积分的积分区间和被积函数一起平移，或者一起左右翻转，每个黎曼和（Riemann sum）都不变，积分也不变，区间无界时取极限也一样。${g(z-x)}$是$g$先左右翻转、再平移得到的。所以它对$x$的积分等于总积分，是 1。

设${f\le M}$。被积函数不取负值，又不超过$Mg(z-x)$。由[比较判别法](lesson:math.calculus.improper-integrals#thm-improper-comparison)（comparison test，分段用），$h(z)$收敛。

由[联合分布与边缘分布](lesson:math.probability.joint-distributions#thm-independence-criteria)一节判别独立的定理的 (3)，$f(x)g(y)$是$X$、$Y$的联合密度。${\{X+Y\le z\}}$是直线${y=z-x}$下方的半平面。由那一节区域上的公式（区域无界时取极限，那里不证），先对$y$积：

$$
P(X+Y\le z)=\int_{-\infty}^{+\infty}f(x)\Bigl(\int_{-\infty}^{z-x}g(y)\,\dd y\Bigr)\dd x.
$$

里层把$y$写成$t-x$，由平移，${\int_{-\infty}^{z-x}g(y)\,\dd y=\int_{-\infty}^{z}g(t-x)\,\dd t}$。再交换对$x$、对$t$积分的次序。

被积函数不取负值，间断只在有限条直线上。[富比尼定理](lesson:math.vector-calculus.double-integrals#thm-fubini)（Fubini's theorem）只管闭矩形上的连续函数。在间断的直线处分块照样能用，再让矩形伸到无穷远，这两步这里不证（见[联合分布与边缘分布](lesson:math.probability.joint-distributions#def-joint-density)一节对间断曲线的说明）。于是

$$
P(X+Y\le z)=\int_{-\infty}^{z}\Bigl(\int_{-\infty}^{+\infty}f(x)g(t-x)\,\dd x\Bigr)\dd t=\int_{-\infty}^{z}h(t)\,\dd t.
$$

照[连续型随机变量](lesson:math.probability.continuous-distributions#def-continuous-random-variable)的定义，$X+Y$是连续型随机变量，$h$是它的密度。
:::

两个密度对调，$h$不变：把积分变量$x$换成$z-x$，用的也是证明思路开头翻转加平移的那件事。所以两个密度里只要有一个有界。要有界，是为了每个$h(z)$都收敛，两个都无界的情形这里不讲。

这样的积分在偏微分方程里叫作:term[卷积]{id="math.pde.convolution"}（convolution，见[卷积与卷积定理](lesson:math.pde.convolution)），节名里的卷积就是它。

回到开头，单位取分，两个密度都在$[-5,5]$上取$\frac1{10}$，在别处取 0。被积函数$f(x)g(z-x)$只在两个因子都不为零时不为零，这时它是$\frac1{100}$。两个因子都不为零，就是$x$和$z-x$都落在$[-5,5]$里。所以$h(z)$等于这样的$x$组成的区间的长度乘$\frac1{100}$。

${0\le z\le10}$时，这个区间是$[z-5,5]$，长$10-z$。${-10\le z\le0}$时，它是$[-5,z+5]$，长$10+z$。${|z|>10}$时没有这样的$x$。所以

$$
h(z)=\begin{cases}\dfrac{10-|z|}{100},&|z|\le10,\\[6pt]0,&|z|>10.\end{cases}
$$

总误差的密度是一个三角形，在$0$处最高，往两头一直降到$\pm10$。总误差接近$\pm10$分，要两件都偏到同一头的尽头，很难。接近$0$，两件一正一负互相抵掉就行，办法多得多。开头的两问：不是哪儿都一样可能，落在$0$附近的机会最大。

边界情况：独立这一条丢不得。两盒一样重的肉，价钱一样，误差也一样，${Y=X}$。总误差是$2X$，它在$[-10,10]$上仍是:term[均匀分布]{id="math.probability.uniform-distribution"}，不是三角形。

### 两个指数分布之和

手电筒带一节备用电池，第一节用完立刻换上第二节，总共能用的时间是两节寿命之和。寿命服从:term[指数分布]{id="math.probability.exponential-distribution"}（exponential distribution）时，和的:term[密度]{id="math.probability.probability-density"}可以照有密度时的:term[卷积公式]{id="math.probability.convolution-formula"}算出来。$n$节接力的情形见第 5 题。

::anchor{id="thm-exponential-sum"}
**定理**　设$X$、$Y$:term[相互独立]{id="math.probability.independent-random-variables"}，都服从参数为$\lambda$的指数分布。则$X+Y$的密度在${t\ge0}$处是$\lambda^2te^{-\lambda t}$，在${t<0}$处是$0$。

:::proof
**证明**：指数分布的密度不超过$\lambda$，又只在$0$处间断，合有密度时的卷积公式的条件。被积函数$f(x)g(t-x)$要不为零，得${0\le x\le t}$。${t<0}$时没有这样的$x$，${h(t)=0}$。${t\ge0}$时，只要从 0 积到$t$：

$$
h(t)=\int_0^t\lambda e^{-\lambda x}\cdot\lambda e^{-\lambda(t-x)}\,\dd x=\lambda^2e^{-\lambda t}\int_0^t\dd x=\lambda^2te^{-\lambda t}.
$$
:::

读法：$e^{-\lambda x}$和$e^{-\lambda(t-x)}$乘起来不含$x$。第一节不论在哪个时刻用完，对「两节合起来正好用到$t$」贡献的密度都一样。所以密度是$t$乘上一个$e^{-\lambda t}$的倍数。积分限要从两个密度不为零的范围读出来，常见的错见常见误区。

### 三个以上相加

::anchor{id="thm-partial-sum-independent"}
**定理**　设$X_1,\dots,X_n$:term[相互独立]{id="math.probability.independent-random-variables"}（${n\ge3}$），则$X_1+\cdots+X_{n-1}$与$X_n$相互独立。

这是定理，这里不证。读法：$X_1,\dots,X_n$合起来互不相干，前面几个不论加成什么样，都和$X_n$不相干。

条件要的是$n$个相互独立，光是每两个之间独立不够。[联合分布与边缘分布](lesson:math.probability.joint-distributions#def-independent-rv)一节抛两枚硬币，$Z$记两枚是否相同。两枚之间独立，$Z$和每一枚也各自独立。可两枚的正面数之和是 0 或 2 时${Z=1}$，是 1 时${Z=0}$：$Z$由这个和定出，两者不独立。

所以$n$个相互独立的随机变量相加时，先求两个之和的分布，再和第三个卷，一个一个卷下去。每一步都要核对:term[卷积公式]{id="math.probability.convolution-formula"}的条件，第 5、6 题就这样做。

很多个独立的随机变量相加，和的分布会怎样，见[中心极限定理](lesson:math.probability.central-limit-theorem)。

## 几何图像

![左右两幅图。左图：一个正方形，横轴 x、竖轴 y 过它的中心；一条强调色的斜线从正方形的上边、x 等于负 2 的地方，斜着往右下画到右边、y 等于负 2 的地方，两端各有一个圆点，右下端之外用虚线延长了一小段，旁边写着 x + y = 3；正方形里斜线左下方的一大块涂成浅的强调色，里面写着 x + y ≤ 3；从斜线的两端向下引虚线，到正方形下方，那里有一条横的量线，左端标负 2，右端标 5，中间写着长 7。右图：横轴是 z，标着负 10、0、3、10；竖轴是 h(z)，标着 0.1；一条强调色的折线从负 10 处升到 0 处的高 0.1，再降到 10 处，围成三角形；z 等于 3 处有一条强调色的竖线，顶端一个圆点，旁边写着 h(3) = 0.07](square.svg)

左图的正方形是开头两个误差$(X,Y)$的取值范围，横竖都从 −5 到 5。:term[联合密度]{id="math.probability.joint-density"}在正方形里处处是$\frac1{100}$。直线${x+y=3}$上的点，两个误差之和都是 3，它下方涂色的一块就是${X+Y\le3}$。

这条直线在正方形里的一段，投影到$x$轴上是从 −2 到 5，长 7。右图是$h(z)$，由:term[卷积公式]{id="math.probability.convolution-formula"}，$h(3)$正是这段投影长乘$\frac1{100}$。把直线从左下往右上平移，投影先变长，过了原点又变短，$h$就画出一个三角形。

## 例题

### 例 1　两区火警

设想某城东区每天的火警数服从参数为 2 的:term[泊松分布]{id="math.probability.poisson-distribution"}，西区的参数为 3。两区:term[相互独立]{id="math.probability.independent-random-variables"}。全城一天的火警不少于 7 起时，要从邻近的消防站调车。一天里要调车的概率是多少？

**为什么想到这么做**：全城的火警数是两区之和。由泊松分布之和的定理，它服从参数为 5 的泊松分布，只要算一个泊松分布的尾巴。

**推导**：记全城的火警数为$N$，它服从参数为$5$的泊松分布。

$$
P(N\le6)=e^{-5}\Bigl(1+5+\frac{25}2+\frac{125}6+\frac{625}{24}+\frac{3125}{120}+\frac{15625}{720}\Bigr)\approx0.762,
$$

所以${P(N\ge7)\approx0.238}$。大约每四天里就有一天要调车。

不用这条定理，就得照:term[卷积公式]{id="math.probability.convolution-formula"}，把东西两区火警数的各种分法一项项加起来。全城 0 起到 6 起，一共 28 种分法。定理把它们合成了 7 项。

### 例 2　备用电池接力

设想手电筒的电池寿命服从平均 10 小时的:term[指数分布]{id="math.probability.exponential-distribution"}。实际的电池电量是慢慢耗尽的，寿命比指数分布集中得多，这里只是为了说明办法。带两节，第一节用完立刻换上第二节，两节的寿命:term[相互独立]{id="math.probability.independent-random-variables"}。

总共能用满 20 小时的概率是多少？和一节平均能用 20 小时、寿命也服从指数分布的电池比一比。

**为什么想到这么做**：总时长是两节寿命之和。由[指数分布](lesson:math.probability.exponential-distribution#thm-exponential-moments)一节的定理 1，速率（rate）是${\lambda=0.1}$（单位：每小时）。和的:term[密度]{id="math.probability.probability-density"}由两个指数分布之和的定理给出。

**推导**：用分部积分（integration by parts，见[分部积分法](lesson:math.calculus.integration-by-parts#thm-parts-definite)），取${u=\lambda t}$、${v=-e^{-\lambda t}}$。上限趋于$+\infty$时，上限处的项趋于$0$，理由和指数分布一节定理 1 的证明一样。

$$
P(X+Y\ge20)=\int_{20}^{+\infty}\lambda^2te^{-\lambda t}\,\dd t=20\lambda e^{-20\lambda}+\int_{20}^{+\infty}\lambda e^{-\lambda t}\,\dd t=3e^{-2}\approx0.406.
$$

两节接力平均也能用 20 小时，由和的密度直接算：

$$
\int_0^{+\infty}t\cdot\lambda^2te^{-\lambda t}\,\dd t=\lambda\int_0^{+\infty}t^2\lambda e^{-\lambda t}\,\dd t=\lambda\cdot\frac2{\lambda^2}=\frac2\lambda=20,
$$

中间那个积分，指数分布一节定理 1 的证明里算过。

一节平均能用 20 小时的电池，用满 20 小时的概率是${e^{-1}\approx0.368}$。平均一样，接力的那一种更靠得住。一节电池最可能早早就坏，两节接力却要两节都早坏，才会早早停下。

## 常见误区

- 「:term[独立]{id="math.probability.independent-random-variables"}时:term[联合密度]{id="math.probability.joint-density"}是$f(x)g(y)$，所以$X+Y$的:term[密度]{id="math.probability.probability-density"}是$f(z)g(z)$。」不对：开头的例子里，$f(z)g(z)$在$[-5,5]$上是$\frac1{100}$。它的总积分只有$\frac1{10}$，连密度都不是。和是$z$的取法有一整条线，要沿着这条线把$f(x)g(z-x)$积起来。
- 「两个只取非负值的密度卷起来，积分限照样从 0 积到正无穷。」以两个参数为$\lambda$的:term[指数分布]{id="math.probability.exponential-distribution"}为例，照这样积，被积函数是常数$\lambda^2e^{-\lambda t}$，积分发散。毛病在于${x>t}$时，$g(t-x)$该是$0$。积分限是两个密度都不为零的那一段，这里是 0 到$t$。
