---
id: math.probability.continuous-distributions
title: |
  连续型随机变量与概率密度
goal: |
  会用概率密度求概率、期望和方差，并使用均匀分布。
prerequisites: [math.probability.variance, math.probability.distribution-functions]
minutes: 36
summary: |
  连续型时$P(a<X\le b)=\int_a^bf(x)\,\dd x$，每一点的概率是$0$；期望、方差把求和换成积分。
status: reviewed
---

## 这一节要回答的问题

公交车每 10 分钟一班，随便什么时候到站，等的时间可以是 0 到 10 分钟之间的任何一个数。正好等 3 分钟的概率（probability）是 0，等 3 到 5 分钟的概率却是$\frac15$。

每一点的概率都是 0，:term[分布列]{id="math.probability.probability-mass-function"}（probability mass function）没法写，该用什么来描述？:term[期望]{id="math.probability.expectation"}（expectation）、:term[方差]{id="math.probability.variance"}（variance）又怎样算？

## 讲解

### 概率密度

上面的等待时间记作$X$（单位：分钟），它是一个随机变量（random variable）。${0\le x\le10}$时，${X\le x}$的概率和$[0,x]$的长度成正比。所以:term[分布函数]{id="math.probability.cumulative-distribution-function"}（cumulative distribution function）是${F(x)=\frac x{10}}$。${x<0}$时它是 0，${x>10}$时它是 1。

$F$处处连续，没有跳跃。它还能写成一个积分：令$f$在$[0,10]$上取$\frac1{10}$，在别处取 0。$F(x)$就是$f$的图像下、$x$左边那部分的面积。

::anchor{id="def-continuous-random-variable"}
设$X$是随机变量，$F$是它的分布函数。如果有不取负值的函数$f$，使积分$\int_{-\infty}^xf(t)\,\dd t$对每个实数$x$都存在，并且${F(x)=\int_{-\infty}^xf(t)\,\dd t}$，就说$X$是:term[连续型随机变量]{id="math.probability.continuous-random-variable"}（continuous random variable），$f$叫作$X$的:term[概率密度]{id="math.probability.probability-density"}（probability density），简称密度，也叫概率密度函数。

读法：把密度在$x$左边的部分全部积起来，就是$X$不超过$x$的概率。

为什么这样定义：:term[离散型随机变量]{id="math.probability.discrete-random-variable"}（discrete random variable）的$F(x)$，是不超过$x$的那些取值的概率之和。这里把求和换成积分。$f(t)\,\dd t$相当于落在$t$附近一小段里的概率，所以$f$是每单位长度上的概率，叫作密度。

边界情况：密度的值不是概率，可以大于 1。等车的时间以分钟为单位，密度是每分钟$0.1$。换成以小时为单位，同一个密度就是每小时 6。后一个数比 1 大，等 3 到 5 分钟的概率却还是$\frac15$。

把有限个点的值改成别的非负数，积分不变，得到的还是同一个$X$的密度。既不是离散型、也不是连续型的随机变量也有，见[分布函数](lesson:math.probability.distribution-functions)例 2。

往下先作一个约定。本节的密度除有限个点外连续，在这些点处左、右极限（left-hand and right-hand limits）都存在。反常积分（improper integral）原来只对连续函数定义。有这样的点时，分段积分再相加，结论照样成立。

::anchor{id="thm-density"}
**定理 1**　设连续型随机变量$X$的概率密度$f$合上面的约定，即除有限个点外连续，在这些点处左、右极限都存在。$F$是$X$的分布函数，则：(1) ${\int_{-\infty}^{+\infty}f(x)\,\dd x=1}$；(2) $F$处处连续，对每个实数$a$，${P(X=a)=0}$；(3) ${a<b}$时，${P(a<X\le b)=\int_a^bf(x)\,\dd x}$，两个端点取不取，概率都一样；(4) 在$f$的连续点$x$处，${F'(x)=f(x)}$。

读法：

- (1) 密度下面的总面积是 1，这是全部的概率。
- (2) 单独一个点分不到概率。
- (3) 落在一段里的概率，就是这一段上密度下面的面积。
- (4) 从$F$求导，就回到密度。

:::proof
**证明**：(1) 由[分布函数](lesson:math.probability.distribution-functions#thm-cdf-properties)定理 3，${x\to+\infty}$时${F(x)=\int_{-\infty}^xf(t)\,\dd t\to1}$。

(2) 先说明$f$在每个有限的闭区间上有界（bounded）。在那有限个点处把区间分段，每段上$f$和某个连续函数只差端点的值。由最值定理（extreme value theorem），$f$在每段上有界。

设${|x-a|\le1}$时${f(x)\le M}$。这些$x$就满足

$$
|F(x)-F(a)|=\Bigl|\int_a^xf(t)\,\dd t\Bigr|\le M|x-a| ,
$$

所以$F$在$a$处连续。由[分布函数](lesson:math.probability.distribution-functions#thm-point-probability)定理 4，${P(X=a)=0}$。

(3) 由[分布函数](lesson:math.probability.distribution-functions#thm-interval-probability)定理 1，

$$
P(a<X\le b)=F(b)-F(a)=\int_a^bf(x)\,\dd x .
$$

两个端点的概率都是 0，取不取都一样。

(4) $f$在$x$附近的一小段上连续，在这一段上用[微积分基本定理](lesson:math.calculus.fundamental-theorem#thm-ftc)（fundamental theorem of calculus）。
:::

反过来，设$f$合上面的约定，不取负值，总积分是$1$，它就是某个随机变量的密度。这是因为${F(x)=\int_{-\infty}^xf(t)\,\dd t}$满足[分布函数](lesson:math.probability.distribution-functions#thm-cdf-properties)定理 3 的四条。[那一节说过](lesson:math.probability.distribution-functions#thm-cdf-converse)，这样的$F$一定是某个随机变量的分布函数。

密度是「每单位长度上的概率」，这句话由 (4) 可以说准。在$f$的连续点$x$处，${\Delta x\to0^+}$时，

$$
\frac{P(x<X\le x+\Delta x)}{\Delta x}=\frac{F(x+\Delta x)-F(x)}{\Delta x}\to f(x).
$$

所以$\Delta x$很小时，${P(x<X\le x+\Delta x)\approx f(x)\Delta x}$。密度大的地方，同样长的一小段更容易落进去。

### 均匀分布

::anchor{id="def-uniform-distribution"}
设${a<b}$。如果$X$有:term[概率密度]{id="math.probability.probability-density"}$f$，在$[a,b]$上取$\frac1{b-a}$，在别处取$0$，就说$X$服从$[a,b]$上的:term[均匀分布]{id="math.probability.uniform-distribution"}（uniform distribution）。

读法：区间里没有哪一段比一样长的另一段更可能，落在区间外面的概率是 0。

为什么这样定义：这时落在一段里的概率和它的长度成正比，密度是一个常数。总概率是 1，常数就定成了$\frac1{b-a}$。由定理 1，${[c,d]\subseteq[a,b]}$时，

$$
P(c\le X\le d)=\frac{d-c}{b-a} .
$$

边界情况：整个$\R$上没有均匀分布。常数密度的总积分不是 0，就是发散。所以说到均匀分布，总要说清是哪个有限区间上的。在两个端点，$f$有跳跃，$F$不可导。

### 期望与方差

把数轴切成长$\Delta x$的小段，落在$x$附近一段里的概率约是$f(x)\Delta x$。照离散时的办法按概率加权，平均约是$\sum xf(x)\Delta x$。

在一个有限区间上，这就是$xf(x)$的黎曼和（Riemann sum），分得越细越接近积分。再让区间向两头伸展，就得到$\int_{-\infty}^{+\infty}xf(x)\,\dd x$。

::anchor{id="def-continuous-expectation"}
设$X$是:term[连续型随机变量]{id="math.probability.continuous-random-variable"}，$f$是它的:term[概率密度]{id="math.probability.probability-density"}。$\int_{-\infty}^{+\infty}|x|f(x)\,\dd x$收敛时，规定$X$的:term[数学期望]{id="math.probability.expectation"}是${\E(X)=\int_{-\infty}^{+\infty}xf(x)\,\dd x}$，不收敛就说$X$没有期望。$\int_{-\infty}^{+\infty}x^2f(x)\,\dd x$也收敛时，记${\mu=\E(X)}$，$X$的:term[方差]{id="math.probability.variance"}是${\Var(X)=\int_{-\infty}^{+\infty}(x-\mu)^2f(x)\,\dd x}$，:term[标准差]{id="math.probability.standard-deviation"}（standard deviation）仍是$\sqrt{\Var(X)}$。

读法：还是原来那句话，取值乘上概率，再加起来。只是概率换成了$f(x)\,\dd x$，求和换成了积分。

为什么要$|x|f(x)$的积分收敛：和:term[离散型]{id="math.probability.discrete-random-variable"}要$\sum_k|x_k|p_k$收敛一个道理。正的部分、负的部分都得是有限的，不能靠两个无穷大抵消凑出一个数。

$xf(x)$在${x<0}$时不大于 0，在${x>0}$时不小于 0。所以绝对收敛（absolutely convergent，见[无穷区间上的反常积分](lesson:math.calculus.improper-integrals#def-absolute-convergence)）就是两头各自收敛。边界情况：有的密度左右对称，期望却不存在，见第 6 题。

$X$的函数的期望，也和离散型一样。设函数$g$在每个有限区间上都有界，间断点只有有限个。$\int_{-\infty}^{+\infty}|g(x)|f(x)\,\dd x$收敛时，

$$
\E\bigl(g(X)\bigr)=\int_{-\infty}^{+\infty}g(x)f(x)\,\dd x .
$$

发散时$g(X)$没有期望。这是定理，这里不证。$g(X)$既不是离散型也不是连续型时，就用这个积分作它的期望。

于是下面三条都照样成立：

- ${\E(aX+b)=a\E(X)+b}$；
- ${\Var(X)=\E(X^2)-[\E(X)]^2}$；
- ${\Var(aX+b)=a^2\Var(X)}$。

证法和[数学期望](lesson:math.probability.expectation#thm-expectation-rules)、[方差与标准差](lesson:math.probability.variance#thm-variance-formula)两节一样，只是求和换成积分。

::anchor{id="thm-uniform-moments"}
**定理 2**　设$X$服从$[a,b]$上的:term[均匀分布]{id="math.probability.uniform-distribution"}，则${\E(X)=\frac{a+b}2}$，${\Var(X)=\frac{(b-a)^2}{12}}$。

:::proof
**证明**：密度在$[a,b]$外是 0，所以$|x|f(x)$、$x^2f(x)$的积分都收敛。

$$
\begin{aligned}
\E(X)&=\frac1{b-a}\int_a^bx\,\dd x=\frac{b^2-a^2}{2(b-a)}=\frac{a+b}2,\\
\E(X^2)&=\frac1{b-a}\int_a^bx^2\,\dd x=\frac{b^3-a^3}{3(b-a)}=\frac{a^2+ab+b^2}3.
\end{aligned}
$$

所以

$$
\Var(X)=\frac{a^2+ab+b^2}3-\frac{(a+b)^2}4=\frac{(b-a)^2}{12} .
$$
:::

读法：期望是区间的中点。方差只和区间长度有关。区间平移，$X$整体加一个常数，方差不变。

回到等车：平均等 5 分钟，标准差是${\frac{10}{\sqrt{12}}\approx2.9}$分钟。

## 几何图像

:::anim{component="function-plot"}
range: { x: [-1, 7], y: [-0.1, 1.3] }
functions:
  - expr: "1/(b - a) + 0*sqrt((x - a)*(b - x))"
    label: |
      $f(x)$，$a\le x\le b$
  - expr: "0*sqrt(max(a - x, x - b))"
    label: |
      $f(x)$，其余的$x$
  - expr: "min(max((x - a)/(b - a), 0), 1)"
    label: |
      $F(x)$
sliders:
  - name: a
    min: 0
    max: 2
    step: 0.25
    default: 1
    label: |
      左端点$a$
  - name: b
    min: 3
    max: 6
    step: 0.25
    default: 4
    label: |
      右端点$b$
:::

图上画的是$[a,b]$上:term[均匀分布]{id="math.probability.uniform-distribution"}的:term[概率密度]{id="math.probability.probability-density"}$f$和:term[分布函数]{id="math.probability.cumulative-distribution-function"}$F$。蓝线是$f$在$[a,b]$上的部分。橙线是其余部分，高为 0，$a$左边的一段被绿线盖住。绿线是$F$。

$F(x)$等于蓝线下、$x$左边的面积。它在$[a,b]$里匀速上升，斜率正是蓝线的高$\frac1{b-a}$。$a$左边它是 0，$b$右边它是 1。把$a$、$b$拖近，蓝线变高，绿线变陡，蓝线下的总面积始终是 1。

## 例题

### 例 1　三角形的密度

两个零件分头发货，都到齐了才能开工。每一件都在两天以内到，哪一段时间都不比一样长的另一段更可能，两件互不影响。$X$是到齐要等的天数，也就是后到的那一件等了几天。

求:term[分布函数]{id="math.probability.cumulative-distribution-function"}$F$、:term[概率密度]{id="math.probability.probability-density"}$f$和$P(X>1)$。再求$\E(X)$和$\Var(X)$。

**为什么想到这么做**：后到的不晚于$x$，就是两件都不晚于$x$，所以$F$容易写。密度由$F$求导得到。:term[期望]{id="math.probability.expectation"}、:term[方差]{id="math.probability.variance"}套积分，方差用$\E(X^2)-[\E(X)]^2$。

**推导**：${0\le x\le2}$时，每一件在$x$天以内到的概率是$\frac x2$。两件:term[独立]{id="math.probability.independent-events"}（independent），所以

$$
F(x)=\frac x2\cdot\frac x2=\frac{x^2}4 .
$$

${x<0}$时它是 0，${x>2}$时它是 1。

在 0 和 2 之间求导，得$\frac x2$。令$f$在$[0,2]$上取$\frac x2$，在别处取 0。${\int_0^x\frac t2\,\dd t=\frac{x^2}4}$正是$F(x)$，所以$f$就是密度，图像是一个三角形。

要是只知道密度在$[0,2]$上和$x$成正比，也定得出来。写成$cx$，由总面积${\int_0^2cx\,\dd x=2c=1}$，得${c=\frac12}$。

${P(X>1)=1-F(1)=\frac34}$。画图核对：${x=1}$右边是梯形，面积是${\frac{(1/2+1)\times1}2=\frac34}$，一样。

$$
\begin{aligned}
\E(X)&=\int_0^2x\cdot\frac x2\,\dd x=\frac43,\qquad \E(X^2)=\int_0^2x^2\cdot\frac x2\,\dd x=2,\\
\Var(X)&=2-\frac{16}9=\frac29 .
\end{aligned}
$$

只等一件，平均等 1 天。两件都要到齐，平均要等$\frac43$天。密度右边大，后到的那一件多半来得晚。

### 例 2　等车

公交车每 10 分钟一班，到站的时刻随便，等的时间$X$（单位：分钟）服从$[0,10]$上的:term[均匀分布]{id="math.probability.uniform-distribution"}。已经等了 4 分钟车还没来，再等不超过 3 分钟车就来的概率是多少？

**为什么想到这么做**：「已经等了 4 分钟」是条件${X>4}$，要求的是:term[条件概率]{id="math.probability.conditional-probability"}（conditional probability）${P(X\le7\mid X>4)}$。

**推导**：

$$
P(X\le7\mid X>4)=\frac{P(4<X\le7)}{P(X>4)}=\frac{3/10}{6/10}=\frac12 .
$$

刚到站时，3 分钟以内车就来的概率只有${P(X\le3)=\frac3{10}}$。等得越久，车越快要来。均匀分布没有:term[几何分布]{id="math.probability.geometric-distribution"}（geometric distribution）那样的:term[无记忆性]{id="math.probability.memorylessness"}（memorylessness）。

## 常见误区

- 「${P(X=a)=0}$，所以$X$不会等于$a$。」不对：${\{X=a\}}$的概率是 0，却不一定是:term[不可能事件]{id="math.probability.impossible-event"}（impossible event）。试验一做，$X$总会等于某个数，而这个数事先的概率也是 0。线性代数[基与维数](lesson:math.linear-algebra.basis-dimension)第 8 题说，随意取的点恰好落在一个平面上的可能性是零，也是这件事。
- 「:term[密度]{id="math.probability.probability-density"}$f(x)$就是${X=x}$的概率。」不对：${X=x}$的概率是 0，$f(x)$却可以大于 1。乘上一小段的长度，$f(x)\Delta x$才近似是落在这一小段里的概率。
- 「:term[连续型]{id="math.probability.continuous-random-variable"}就是:term[分布函数]{id="math.probability.cumulative-distribution-function"}连续。」连续型要求$F$能写成密度的积分，这时$F$连续。反过来，$F$连续推不出有密度，这里不举例。
