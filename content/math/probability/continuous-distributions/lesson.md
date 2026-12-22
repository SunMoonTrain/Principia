---
id: math.probability.continuous-distributions
title: |
  连续型随机变量与概率密度
goal: |
  会用概率密度求概率、期望和方差，并使用均匀分布。
prerequisites: [math.probability.variance, math.probability.distribution-functions]
minutes: 27
summary: |
  连续型时$P(a<X\le b)=\int_a^bf(x)\,\dd x$，每一点的概率是$0$；期望、方差把求和换成积分。
status: reviewed
---

## 这一节要回答的问题

公交车每$10$分钟一班，随便什么时候到站，等的时间可以是$0$到$10$之间的任何一个数。正好等$3$分钟的概率（probability）是$0$，等$3$到$5$分钟的概率却是$\frac15$。每一点的概率都是$0$，:term[分布列]{id="math.probability.probability-mass-function"}（probability mass function）没法写，该用什么来描述？:term[期望]{id="math.probability.expectation"}（expectation）、:term[方差]{id="math.probability.variance"}（variance）又怎样算？

## 讲解

### 概率密度

上面的等待时间记作$X$，它是一个随机变量（random variable）。$0\le x\le10$时，$X\le x$的概率和$[0,x]$的长度成正比，:term[分布函数]{id="math.probability.cumulative-distribution-function"}（cumulative distribution function）是$F(x)=\frac x{10}$；$x<0$时$F(x)=0$，$x>10$时$F(x)=1$。$F$处处连续，没有跳跃；它还能写成一个积分：令$f$在$[0,10]$上取$\frac1{10}$、别处取$0$，$F(x)$就是$f$的图像下、$x$左边那部分的面积。

::anchor{id="def-continuous-random-variable"}
设$X$是随机变量，$F$是它的分布函数。如果有不取负值的函数$f$，使积分$\int_{-\infty}^xf(t)\,\dd t$对每个实数$x$都存在，并且$F(x)=\int_{-\infty}^xf(t)\,\dd t$，就说$X$是:term[连续型随机变量]{id="math.probability.continuous-random-variable"}（continuous random variable），$f$叫作$X$的:term[概率密度]{id="math.probability.probability-density"}（probability density），简称密度，也叫概率密度函数。

为什么这样定义：:term[离散型随机变量]{id="math.probability.discrete-random-variable"}（discrete random variable）的$F(x)$是不超过$x$的取值的概率之和，这里把求和换成积分；$f(t)\,\dd t$相当于落在$t$附近一小段里的概率，$f$是每单位长度上的概率，所以叫密度。本节的密度除有限个点外连续，在这些点处左、右极限（left-hand and right-hand limits）都存在。反常积分（improper integral）原来只对连续函数定义，有这样的点时分段积分再相加，结论照样成立。

边界情况：密度的值不是概率，可以大于$1$，在$\bigl[0,\frac12\bigr]$上取$2$、别处取$0$的$f$就是一个密度。把有限个点的值改成别的非负数，积分不变，得到的还是同一个$X$的密度。既不是离散型、也不是连续型的随机变量也有，见[分布函数](lesson:math.probability.distribution-functions)例 2。

::anchor{id="thm-density"}
**定理 1**　设连续型随机变量$X$的概率密度$f$除有限个点外连续，在这些点处左、右极限都存在，$F$是$X$的分布函数，则：(1) $\int_{-\infty}^{+\infty}f(x)\,\dd x=1$；(2) $F$处处连续，对每个实数$a$，$P(X=a)=0$；(3) $a<b$时，$P(a<X\le b)=\int_a^bf(x)\,\dd x$，两个端点取不取，概率都一样；(4) 在$f$的连续点$x$处，$F'(x)=f(x)$。

:::proof
**证明**：(1) 由[分布函数](lesson:math.probability.distribution-functions#thm-cdf-properties)定理 3，$x\to+\infty$时$F(x)=\int_{-\infty}^xf(t)\,\dd t\to1$。(2) 在这些点处把有限的闭区间分段，每段上$f$和某个连续函数只差端点的值，由最值定理（extreme value theorem），$f$在有限的区间上有界（bounded）。设$|x-a|\le1$时$f(x)\le M$，这些$x$就满足$|F(x)-F(a)|=\Bigl|\int_a^xf(t)\,\dd t\Bigr|\le M|x-a|$，所以$F$在$a$处连续，由[分布函数](lesson:math.probability.distribution-functions#thm-point-probability)定理 4，$P(X=a)=0$。

(3) 由[分布函数](lesson:math.probability.distribution-functions#thm-interval-probability)定理 1，$P(a<X\le b)=F(b)-F(a)=\int_a^bf(x)\,\dd x$；两个端点的概率都是$0$，取不取都一样。(4) $f$在$x$附近的一小段上连续，在这一段上用[微积分基本定理](lesson:math.calculus.fundamental-theorem#thm-ftc)（fundamental theorem of calculus）。
:::

反过来，不取负值、总积分是$1$的$f$，总是某个随机变量的密度：$F(x)=\int_{-\infty}^xf(t)\,\dd t$满足[分布函数](lesson:math.probability.distribution-functions#thm-cdf-properties)定理 3 的四条，[那一节说过](lesson:math.probability.distribution-functions#thm-cdf-converse)，这样的$F$一定是某个随机变量的分布函数。由 (4)，在$f$的连续点$x$处，$\frac{P(x<X\le x+\Delta x)}{\Delta x}=\frac{F(x+\Delta x)-F(x)}{\Delta x}$在$\Delta x\to0^+$时趋于$f(x)$，所以$\Delta x$很小时$P(x<X\le x+\Delta x)\approx f(x)\Delta x$：密度大的地方，同样长的一小段更容易落进去。

### 均匀分布

::anchor{id="def-uniform-distribution"}
设$a<b$。如果$X$有:term[概率密度]{id="math.probability.probability-density"}$f$，在$[a,b]$上取$\frac1{b-a}$，在别处取$0$，就说$X$服从$[a,b]$上的:term[均匀分布]{id="math.probability.uniform-distribution"}（uniform distribution）。

为什么这样定义：没有哪一段比别的等长的段更可能，落在一段里的概率就和它的长度成正比，比例系数由总概率是$1$定成$\frac1{b-a}$。由定理 1，$[c,d]\subseteq[a,b]$时，$P(c\le X\le d)=\frac{d-c}{b-a}$。边界情况：整个$\R$上没有均匀分布，常数密度的总积分不是$0$就是发散，所以均匀分布总要说清是哪个有限区间上的；在$f$跳跃的$a$、$b$两点，$F$不可导。

### 期望与方差

把数轴切成长$\Delta x$的小段，$X$落在$x$附近一段里的概率约是$f(x)\Delta x$；照离散时按概率加权平均的办法，平均约是$\sum xf(x)\Delta x$。在一个有限区间上，这就是$xf(x)$的黎曼和（Riemann sum），分得越细越接近积分；再让区间向两头伸展，就得到$\int_{-\infty}^{+\infty}xf(x)\,\dd x$。

::anchor{id="def-continuous-expectation"}
设$X$是:term[连续型随机变量]{id="math.probability.continuous-random-variable"}，$f$是它的:term[概率密度]{id="math.probability.probability-density"}。$\int_{-\infty}^{+\infty}|x|f(x)\,\dd x$收敛时，规定$X$的:term[数学期望]{id="math.probability.expectation"}是$\E(X)=\int_{-\infty}^{+\infty}xf(x)\,\dd x$，不收敛就说$X$没有期望；$\int_{-\infty}^{+\infty}x^2f(x)\,\dd x$也收敛时，记$\mu=\E(X)$，$X$的:term[方差]{id="math.probability.variance"}是$\Var(X)=\int_{-\infty}^{+\infty}(x-\mu)^2f(x)\,\dd x$，:term[标准差]{id="math.probability.standard-deviation"}（standard deviation）仍是$\sqrt{\Var(X)}$。

为什么要$|x|f(x)$的积分收敛：和:term[离散型]{id="math.probability.discrete-random-variable"}要$\sum_k|x_k|p_k$收敛一个道理，正的部分、负的部分都得是有限的，不能靠两个无穷大抵消凑出一个数。$xf(x)$在$x<0$时不大于$0$、在$x>0$时不小于$0$，所以绝对收敛（absolutely convergent，见[无穷区间上的反常积分](lesson:math.calculus.improper-integrals#def-absolute-convergence)）就是两头各自收敛。边界情况：有的密度左右对称，期望却不存在，见第 6 题。

设函数$g$在每个有限区间上有界、除有限个点外连续。和离散型一样，$\int_{-\infty}^{+\infty}|g(x)|f(x)\,\dd x$收敛时，$\E\bigl(g(X)\bigr)=\int_{-\infty}^{+\infty}g(x)f(x)\,\dd x$，发散时$g(X)$没有期望，这里不证；$g(X)$既不是离散型也不是连续型时，就用这个积分作它的期望。于是$\E(aX+b)=a\E(X)+b$、$\Var(X)=\E(X^2)-[\E(X)]^2$、$\Var(aX+b)=a^2\Var(X)$都照样成立，证法和[数学期望](lesson:math.probability.expectation#thm-expectation-rules)、[方差与标准差](lesson:math.probability.variance#thm-variance-formula)两节一样，只是求和换成积分。

::anchor{id="thm-uniform-moments"}
**定理 2**　设$X$服从$[a,b]$上的:term[均匀分布]{id="math.probability.uniform-distribution"}，则$\E(X)=\frac{a+b}2$，$\Var(X)=\frac{(b-a)^2}{12}$。

:::proof
**证明**：密度在$[a,b]$外是$0$，$|x|f(x)$、$x^2f(x)$的积分都收敛。$\E(X)=\frac1{b-a}\int_a^bx\,\dd x=\frac{b^2-a^2}{2(b-a)}=\frac{a+b}2$，$\E(X^2)=\frac1{b-a}\int_a^bx^2\,\dd x=\frac{b^3-a^3}{3(b-a)}=\frac{a^2+ab+b^2}3$。所以$\Var(X)=\frac{a^2+ab+b^2}3-\frac{(a+b)^2}4=\frac{(b-a)^2}{12}$。
:::

期望是区间的中点；方差只和区间长度有关：区间平移，$X$整体加一个常数，方差不变。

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

$[a,b]$上:term[均匀分布]{id="math.probability.uniform-distribution"}的:term[概率密度]{id="math.probability.probability-density"}$f$和:term[分布函数]{id="math.probability.cumulative-distribution-function"}$F$：蓝线是$f$在$[a,b]$上的部分，橙线是其余部分，高为$0$（$a$左边的一段被绿线盖住），绿线是$F$。$F(x)$等于蓝线下、$x$左边的面积：在$[a,b]$里匀速上升，斜率正是蓝线的高$\frac1{b-a}$；$a$左边是$0$，$b$右边是$1$。把$a$、$b$拖近，蓝线变高，绿线变陡，蓝线下的总面积始终是$1$。

## 例题

### 例 1　三角形的密度

$X$的:term[概率密度]{id="math.probability.probability-density"}在$[0,2]$上是$f(x)=cx$，别处是$0$。求常数$c$、:term[分布函数]{id="math.probability.cumulative-distribution-function"}$F$、$P(X>1)$、$\E(X)$和$\Var(X)$。

**为什么想到这么做**：先由总面积是$1$定出$c$；$F$按$x$的范围分段积分；:term[期望]{id="math.probability.expectation"}、:term[方差]{id="math.probability.variance"}直接套积分，方差用$\E(X^2)-[\E(X)]^2$。

**推导**：$\int_0^2cx\,\dd x=2c=1$，$c=\frac12$。$0\le x\le2$时$F(x)=\int_0^x\frac t2\,\dd t=\frac{x^2}4$，$x<0$时$F(x)=0$，$x>2$时$F(x)=1$；$P(X>1)=1-F(1)=\frac34$。$\E(X)=\int_0^2\frac{x^2}2\,\dd x=\frac43$，$\E(X^2)=\int_0^2\frac{x^3}2\,\dd x=2$，$\Var(X)=2-\frac{16}9=\frac29$。

画图核对：底$2$、高$1$的三角形面积是$1$，$x=1$右边的梯形面积是$\frac{(1/2+1)\times1}2=\frac34$；$\E(X)$比中点$1$偏右，因为右边密度大。

### 例 2　等车

公交车每$10$分钟一班，到站的时刻随便，等的时间$X$（单位：分钟）服从$[0,10]$上的:term[均匀分布]{id="math.probability.uniform-distribution"}。已经等了$4$分钟车还没来，再等不超过$3$分钟车就来的概率是多少？

**为什么想到这么做**：「已经等了$4$分钟」是条件$X>4$，要求的是:term[条件概率]{id="math.probability.conditional-probability"}（conditional probability）$P(X\le7\mid X>4)$。

**推导**：$P(X\le7\mid X>4)=\frac{P(4<X\le7)}{P(X>4)}=\frac{3/10}{6/10}=\frac12$。刚到站时，$3$分钟以内车就来的概率只有$P(X\le3)=\frac3{10}$；等得越久，车越快要来。均匀分布没有:term[几何分布]{id="math.probability.geometric-distribution"}（geometric distribution）那样的:term[无记忆性]{id="math.probability.memorylessness"}（memorylessness）。

## 常见误区

- 「$P(X=a)=0$，所以$X$不会等于$a$。」不对：$\{X=a\}$的概率是$0$，却不一定是:term[不可能事件]{id="math.probability.impossible-event"}（impossible event）。试验一做，$X$总会等于某个数，而这个数事先的概率也是$0$。线性代数[基与维数](lesson:math.linear-algebra.basis-dimension)第 8 题说随意取的点恰好落在一个平面上「可能性是零」，说的也是这件事。
- 「:term[密度]{id="math.probability.probability-density"}$f(x)$就是$X=x$的概率。」不对：$X=x$的概率是$0$，$f(x)$却可以大于$1$；乘上一小段的长度，$f(x)\Delta x$才近似是落在这一小段里的概率。
- 「:term[连续型]{id="math.probability.continuous-random-variable"}就是:term[分布函数]{id="math.probability.cumulative-distribution-function"}连续。」连续型要求$F$能写成密度的积分，这时$F$连续；反过来，$F$连续推不出有密度，这里不举例。
