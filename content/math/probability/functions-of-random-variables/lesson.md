---
id: math.probability.functions-of-random-variables
title: |
  随机变量的函数的分布
goal: |
  会由$X$的分布求$Y=g(X)$的分布函数和概率密度。
prerequisites: [math.probability.continuous-distributions, math.calculus.substitution]
minutes: 51
summary: |
  ${Y=g(X)}$先求${F_Y(y)=P\bigl(g(X)\le y\bigr)}$；$g'$连续、不为$0$时，密度要除以$|g'|$。
status: reviewed
---

## 这一节要回答的问题

很多编程语言的随机数函数，给出的是$[0,1)$里近似:term[均匀分布]{id="math.probability.uniform-distribution"}（uniform distribution）的数$U$。下面把$U$当作真正均匀分布的随机变量，这是理想化。可排队的仿真要模拟顾客等了几分钟，物理的仿真要让粒子朝随机的方向飞出。这些量都不是均匀分布的，怎样由均匀的随机数造出它们？

先看一件怪事：把$U$平方，得到的数还在$[0,1)$里，却有一半落在$\bigl[0,\frac14\bigr)$里。

## 讲解

### 先求分布函数

设$X$是随机变量（random variable），$g$是一个函数，令${Y=g(X)}$。要知道$Y$怎样分布，最直接的办法是回到:term[分布函数]{id="math.probability.cumulative-distribution-function"}（cumulative distribution function）：

$$
F_Y(y)=P\bigl(g(X)\le y\bigr)=P\bigl(X\in\{x:g(x)\le y\}\bigr).
$$

把${\{x:g(x)\le y\}}$写成一段或几段区间，用$X$的分布算出概率。再看$F_Y$能不能写成一个:term[概率密度]{id="math.probability.probability-density"}（probability density）的积分。

这一节里的每个$g(X)$，${\{g(X)\le y\}}$都写成了$X$落在一段、几段或一列区间里。所以它们都是事件（event），$g(X)$都是随机变量。一般地，$g$连续时$g(X)$也是随机变量，见[σ 代数与概率空间](lesson:math.probability.sigma-algebras#thm-continuous-function-rv)。那一节不在这一节的前置里，这里不用它。

看一个不单调的例子。设$X$服从$[-1,1]$上的:term[均匀分布]{id="math.probability.uniform-distribution"}，${Y=X^2}$。${0\le y\le1}$时，${x^2\le y}$就是${-\sqrt y\le x\le\sqrt y}$，所以

$$
F_Y(y)=P\bigl(-\sqrt y\le X\le\sqrt y\bigr)=\frac{2\sqrt y}{2}=\sqrt y,\qquad 0\le y\le1.
$$

这一段以外，$F_Y$在左边是$0$，在右边是$1$。$X$取正值的一半和取负值的一半，平方以后落到同一段$[0,1]$上，两边的概率要加起来。开头的$U^2$也一样：${0\le y<1}$时，${P(U^2\le y)=P(U\le\sqrt y)=\sqrt y}$。

令${f_Y(y)=\frac1{2\sqrt y}}$（${0<y\le1}$），别处取$0$。${0<y\le1}$时，挖掉$[0,\varepsilon]$这一小段，积分是${\int_\varepsilon^y\frac{\dd t}{2\sqrt t}=\sqrt y-\sqrt\varepsilon}$。让${\varepsilon\to0^+}$，它趋于$\sqrt y$，正是$F_Y(y)$。所以$Y$是:term[连续型随机变量]{id="math.probability.continuous-random-variable"}（continuous random variable），$f_Y$是它的密度。

这个密度在$0$附近无界。[连续型随机变量与概率密度](lesson:math.probability.continuous-distributions)一节约定的密度，在间断点处有左、右极限。这里在$0$处右边趋于$+\infty$，不合那个约定。

可那一节的定义只要求积分存在。在$0$处像上面那样挖掉一小段再取极限，这样的反常积分（improper integral）收敛，这一节就把它算作积分存在。这类积分的一般讲法见[无界函数的反常积分](lesson:math.calculus.improper-unbounded)，这里只用到这个说法。

所以这一节约定：密度除有限个点外连续，在这些点处可以无界，也可以没有左、右极限。只要求在每个这样的点两边，像上面那样挖掉一小段再取极限，积分都收敛。后面定理 1 给出的密度就可能这样。这个约定只在这一节里用。

照这个约定，那一节[定理 1](lesson:math.probability.continuous-distributions#thm-density)的四条照样成立。(1)、(3)、(4) 的证明只用到$F$是$f$的积分，分段、在这些点附近取极限就能照搬。(3) 里端点取不取都一样，用的是 (2)。(2) 的证明用到密度在附近有界，在那有限个点处不能照搬。

可在这样的点$c$处，$F$的左、右极限就是反常积分定义里的极限，$F$仍然连续。由[分布函数](lesson:math.probability.distribution-functions#thm-point-probability)定理 4，取每一点的概率仍是$0$。:term[期望]{id="math.probability.expectation"}（expectation）、:term[方差]{id="math.probability.variance"}（variance）也照那一节的定义来求。

那一节还说过，不取负值、总积分是$1$的$f$都是密度，靠的是一条不证的定理。这一节用不到它，对这样的密度这里也不证。那一节没证的$\E\bigl(g(X)\bigr)$的积分式，见下面单调的变换一段末尾。

边界情况：$g(X)$不一定是连续型的。程序里常把随机数截在一个范围里，例如${Y=\min(2U,1)}$。${0\le y<1}$时，${F_Y(y)=P(2U\le y)=\frac y2}$。可${P(Y=1)=P\bigl(U\ge\frac12\bigr)=\frac12}$，分布函数在这里跳了一级。

它和[分布函数](lesson:math.probability.distribution-functions)例 2 路口等灯的时间一样，既不是离散型也不是连续型。取整以后只取整数值，是:term[离散型随机变量]{id="math.probability.discrete-random-variable"}（discrete random variable），见第 7 题。

### 单调的变换

$g$严格单调时，${\{g(x)\le y\}}$只是一段区间，上面的办法可以一次做完。

::anchor{id="thm-monotone-transform"}
**定理 1（单调变换的:term[密度]{id="math.probability.probability-density"}）**　设$X$是:term[连续型随机变量]{id="math.probability.continuous-random-variable"}，取值都在开区间$I$里（$I$可以无界），密度$f_X$除有限个点外连续。设$g$在$I$上有连续的导数，并且$g'$在$I$上处处不为$0$。则$g$在$I$上严格单调，${J=g(I)}$也是开区间；记$h$是$g$在$I$上的反函数（inverse function），${Y=g(X)}$是连续型随机变量，它的一个密度是：${y\in J}$时${f_Y(y)=\frac{f_X(h(y))}{|g'(h(y))|}}$，${y\notin J}$时${f_Y(y)=0}$。

读法：$x$附近的一小段搬到$g(x)$附近，长度约变成原来的$|g'(x)|$倍。概率不变，长度变了，每单位长度上的概率就要除以$|g'(x)|$。$g$变化快的地方把概率摊开，密度变小。变化慢的地方把概率挤紧，密度变大。

:::proof
**证明思路**：$g'$连续、处处不为$0$，由介值定理（intermediate value theorem），它在$I$上不变号。设${g'>0}$。由中值定理（mean value theorem），${x_1<x_2}$时${g(x_2)-g(x_1)=g'(\xi)(x_2-x_1)>0}$，$g$严格递增。$J$是开区间、$h$连续，这里不证。

设${y\in J}$。$X$的取值都在$I$里，所以${\{Y\le y\}=\{X\le h(y)\}}$。$y$在$J$的左边时，这个事件是空集，在右边时是整个:term[样本空间]{id="math.probability.sample-space"}（sample space）。所以$Y$是随机变量。

在$I$里取${c<h(y)}$。由定理里的式子，${f_Y\bigl(g(x)\bigr)g'(x)=f_X(x)}$。在[定积分的换元](lesson:math.calculus.substitution#thm-substitution-definite)里令${t=g(x)}$，得

$$
F_X\bigl(h(y)\bigr)-F_X(c)=\int_c^{h(y)}f_X(x)\,\dd x=\int_{g(c)}^{y}f_Y(t)\,\dd t.
$$

$f_X$有间断点时，在这些点处分段。每段先在挖掉两端一小段的闭区间上换元，再让小段趋于$0$，最后相加。

让$c$沿一列数趋于$I$的左端，事件${\{X\le c\}}$一个包含下一个，交是空集。由:term[概率的连续性]{id="math.probability.continuity-of-probability"}（continuity of probability），${F_X(c)\to0}$。同时$g(c)$趋于$J$的左端，那左边的密度是$0$。所以${F_Y(y)=F_X\bigl(h(y)\bigr)=\int_{-\infty}^yf_Y(t)\,\dd t}$。

${g'<0}$时，${\{Y\le y\}=\{X\ge h(y)\}}$。换元时上下限对调，多出的负号正好把$g'$变成$|g'|$，完整的证明见第 5 题。
:::

$h$能直接写出来、会求导时，对${g\bigl(h(y)\bigr)=y}$用链式法则（chain rule），得${g'\bigl(h(y)\bigr)h'(y)=1}$。所以密度也常写成${f_Y(y)=f_X\bigl(h(y)\bigr)|h'(y)|}$。$h$一般也可导，见[隐函数与反函数的求导](lesson:math.calculus.implicit-differentiation)，那一节不在这一节的前置里，下面不用它。

条件逐条看。$f_X$连续的点被$g$搬过去以后，$f_Y$在那里也连续。所以在$J$里面，$f_Y$的间断点只会是$f_X$的间断点的像。$J$的端点处另看：$f_Y$在那里可能跳到$0$，可能无界，也可能来回摆动、没有极限。

来回摆动的例子：设$X$服从$[0,1]$上的:term[均匀分布]{id="math.probability.uniform-distribution"}，取值都在$(0,1)$里。取$g$，使它在这个开区间上的导数是$2+\sin\frac1x$，连续、不小于$1$。$y$趋于$J$的左端时，${h(y)\to0^+}$。${f_Y(y)=\frac1{2+\sin(1/h(y))}}$就在$\frac13$和$1$之间来回摆动，没有极限。

$g'$在个别点是$0$时，定理不能直接用。设$X$服从$[-1,1]$上的均匀分布，${Y=X^3}$。${0\le y<1}$时，${F_Y(y)=P\bigl(X\le y^{1/3}\bigr)=\frac{1+y^{1/3}}2}$，${-1<y<0}$时也一样。求导得到的密度是$\frac1{6|y|^{2/3}}$（${0<|y|<1}$），它在$0$附近无界。

$0$附近的一小段$x$被压到更短的一段$y$上，概率挤得极紧。

最常用的特例是${g(x)=ax+b}$（${a\ne0}$）。这时$I$取整条数轴，${g'=a}$，于是${Y=aX+b}$的密度是

$$
f_Y(y)=\frac1{|a|}f_X\Bigl(\frac{y-b}a\Bigr).
$$

[正态分布](lesson:math.probability.normal-distribution#thm-from-standard-normal)一节对:term[正态分布]{id="math.probability.normal-distribution"}（normal distribution）单独证过这类结论，那一节不在这一节的前置里。

知道了$Y$的密度，就能照[连续型随机变量与概率密度](lesson:math.probability.continuous-distributions#def-continuous-expectation)的定义求$Y$的:term[期望]{id="math.probability.expectation"}。那一节还说过，也可以直接算$\int g(x)f_X(x)\,\dd x$，只是没有证明。$g$满足定理 1 的条件时，两种算法结果一样，用换元就能看出来，证明见第 6 题。

### 由均匀随机数造随机数

回到开头的问题：要造的随机变量有给定的:term[分布函数]{id="math.probability.cumulative-distribution-function"}$F$。试着取一个严格递增的$g$，令${X=g(U)}$。$g$能取到的每个值$x$，都有${\{X\le x\}=\{U\le g^{-1}(x)\}}$。这个事件的概率是$g^{-1}(x)$。

要它等于$F(x)$，就得取${g=F^{-1}}$。

::anchor{id="thm-inverse-transform"}
**定理 2（逆变换法，inverse transform sampling）**　设函数$F$处处连续、单调不减，${x\to-\infty}$时趋于$0$，${x\to+\infty}$时趋于$1$。设使${0<F(x)<1}$的$x$组成开区间$(a,b)$（$a$可以是$-\infty$，$b$可以是$+\infty$），$F$在$(a,b)$上严格递增。设$U$服从$[0,1]$上的:term[均匀分布]{id="math.probability.uniform-distribution"}，取值都在$(0,1)$里。则${X=F^{-1}(U)}$的分布函数是$F$，其中$F^{-1}$是$F$在$(a,b)$上的反函数。

读法：$F^{-1}$把均匀撒开的$u$按$F$的陡缓重新摆放。$F$陡的地方，一段$u$只对应很短的一段$x$，造出的数挤得密。$F$平缓的地方，造出的数就稀。

:::proof
**证明**：$F$在$(a,b)$上连续、严格递增。由介值定理和两端的极限，它把$(a,b)$一一地映到$(0,1)$上。所以$F^{-1}(U)$有定义，取值都在$(a,b)$里。

${x\in(a,b)}$时，因为$F$严格递增，${\{X\le x\}=\{U\le F(x)\}}$。这个事件的概率正是$F(x)$。${x\le a}$时，${X\le x}$不会发生，而${F(x)=0}$。${x\ge b}$时，${X\le x}$必然发生，而${F(x)=1}$。
:::

这条定理还说明了一件事。只要承认有$[0,1]$上均匀分布的随机变量，这样的$F$就都是某个随机变量的分布函数。[分布函数](lesson:math.probability.distribution-functions#thm-cdf-converse)一节说过，满足那一节定理 3 四条性质的函数都是分布函数，那是定理，那里没有证。这四条是：单调不减，右连续，$x$趋于负无穷时趋于$0$，趋于正无穷时趋于$1$。

这里对连续、在$(a,b)$上严格递增的$F$证明了它。$[0,1]$上均匀分布的随机变量存在，这本身也是定理，这里不证。[连续型随机变量与概率密度](lesson:math.probability.continuous-distributions)第 8 题（3）也是先承认它。

边界情况：$F$在高度${0<F<1}$的范围里有水平的一段时，这个高度对应一整段$x$。$F$有跳跃时，跳过的那些$u$没有$x$对应。这两种情况$F^{-1}$都没有定义，:term[离散型随机变量]{id="math.probability.discrete-random-variable"}的分布函数就是这样。这一节的逆变换法只讲连续、在$(a,b)$上严格递增的$F$，别的情形怎样改，见第 7 题。

## 几何图像

![上方一条水平线是海岸，海岸上方 1 千米处有一个圆点代表灯塔。从灯塔向海岸射出 11 条光线，相邻两条的夹角都是 15 度，中间一条垂直于海岸。光线和海岸的交点画成小圆点：中间几个靠得很近，越往两边间隔越大，最外面两个落在离塔脚约 3.7 千米处。海岸上标着从负 4 到 4 千米的刻度。下方是同样刻度的横轴，上面画着光点位置的密度曲线 1/(π(1+x²))，在 0 处最高，是 1/π，约 0.32，往两边慢慢降低。](lighthouse.svg)

上半幅是例 1 的灯塔，光线每隔$15^\circ$画一条。方向是均匀的，照到海岸上的光点却越往外越稀。下半幅是例 1 求出的:term[密度]{id="math.probability.probability-density"}，横轴的刻度和海岸对齐。光点稀的地方密度低，可它降得很慢，离塔脚很远的光点并不罕见。

![坐标系里画着分布函数 F(t)=1−e^(−t/10)，横轴是等待时间 t，从 0 到 40 分钟，纵轴是 u，从 0 到 1。纵轴上 u=0.1、0.2、…、0.9 九处各引一条水平线到曲线，再从曲线上的交点竖直向下画虚线到横轴。九条虚线落在横轴上的位置，左边挤得密，越往右越稀，最右边一条约在 23 分钟处。](inverse-transform.svg)

定理 2 这样用：在纵轴上均匀地取$u$，横着走到$F$的图像。再竖直落到横轴上，落点就是$F^{-1}(u)$。这里的$F$是例 2 的$1-e^{-t/10}$。纵轴上等距的九个$u$，落到横轴上左密右稀。

$F$在左边陡，造出的等待时间多半偏短，偶尔有很长的。

## 例题

### 例 1　灯塔照在海岸上的光点

设想一座灯塔离笔直的海岸$1$千米，灯匀速旋转。在一个随机的时刻看光束，只看光束照到海岸上的情形。这时光束和塔到海岸的垂线所成的角$\Theta$，服从$\bigl[-\frac\pi2,\frac\pi2\bigr]$上的:term[均匀分布]{id="math.probability.uniform-distribution"}，取值都在开区间里。

以塔脚为原点、向右为正，沿海岸量出光点的位置$X$（千米），$\Theta$也是向右为正。求$X$的:term[概率密度]{id="math.probability.probability-density"}，光点离塔脚超过$10$千米的概率是多少？

**为什么想到这么做**：光点在${X=\tan\Theta}$处。正切函数在这个开区间上的导数$\frac1{\cos^2\theta}$连续、处处大于$0$，正好用定理 1。超过$10$千米的概率，换回角度来算更方便。

**推导**：取$I$为这个开区间，${g(\theta)=\tan\theta}$。$J$是整条数轴，${h(x)=\arctan x}$。由商法则（quotient rule），${g'(\theta)=\frac1{\cos^2\theta}=1+\tan^2\theta}$，所以${g'\bigl(h(x)\bigr)=1+x^2}$。$\Theta$的密度在$I$上是$\frac1\pi$，由定理 1，

$$
f_X(x)=\frac{1/\pi}{1+x^2}=\frac1{\pi(1+x^2)},\qquad x\in\R.
$$

${|X|>10}$就是${|\Theta|>\arctan10}$，概率是${1-\frac{2\arctan10}\pi\approx0.063}$。同样，${|X|\le1}$就是${|\Theta|\le\frac\pi4}$，概率是$\frac12$。

一半的光点落在离塔脚$1$千米以内，可仍有约$6\%$落在$10$千米以外。这正是[连续型随机变量与概率密度](lesson:math.probability.continuous-distributions)第 6 题里的那个密度（柯西分布，Cauchy distribution）。那道题说明了它没有:term[期望]{id="math.probability.expectation"}：远处的光点太多，光点离塔脚的平均距离不存在。

### 例 2　模拟等待时间

排队的仿真程序要模拟顾客等了多久。设等待时间$T$（分钟）不取负值，对${t\ge0}$，${P(T>t)=e^{-t/10}}$。

怎样由计算机给出的$U$造出$T$？${U=0.5}$时造出的$T$是多少？

**为什么想到这么做**：$T$的:term[分布函数]{id="math.probability.cumulative-distribution-function"}是

$$
F(t)=\begin{cases}0,&t<0,\\1-e^{-t/10},&t\ge0.\end{cases}
$$

它处处连续，在${0<F(t)<1}$的范围$(0,+\infty)$上严格递增，可以用定理 2。

**推导**：解${u=1-e^{-t/10}}$，得${t=-10\ln(1-u)}$，所以取${T=-10\ln(1-U)}$。${U=0.5}$时，${T=10\ln2\approx6.93}$分钟。计算机给的$U$可能正好是$0$，这时${T=0}$，照样算得出来。$U$取$0$的概率是$0$，也不影响分布。

用定理 1 核对一遍。取${I=(-\infty,1)}$，${g(u)=-10\ln(1-u)}$，${g'(u)=\frac{10}{1-u}>0}$。$[0,1)$里的$U$都在$I$里。

${t>0}$时，${h(t)=1-e^{-t/10}}$在$(0,1)$里。那里$U$的:term[密度]{id="math.probability.probability-density"}是$1$，所以${f_T(t)=\frac1{g'(h(t))}=\frac{e^{-t/10}}{10}}$。${t<0}$时${h(t)<0}$，密度是$0$。它正是$F$的导数。

一半的模拟顾客等不到$7$分钟。${U=0.99}$时${T\approx46}$，约有$1\%$的顾客等得比这还久。这个分布叫:term[指数分布]{id="math.probability.exponential-distribution"}（exponential distribution），见[指数分布](lesson:math.probability.exponential-distribution)一节。那一节不在这一节的前置里，这里只用到题面给的分布函数。

## 常见误区

- 「${Y=g(X)}$的:term[密度]{id="math.probability.probability-density"}就是$f_X\bigl(h(y)\bigr)$。」漏了除以$|g'|$。照这个说法，例 1 里光点位置的密度处处是$\frac1\pi$，总积分发散，不可能是密度。
- 「两个随机变量的:term[分布函数]{id="math.probability.cumulative-distribution-function"}一样，它们就相等。」不对：取${X=2U-1}$，由定理 1，它服从$[-1,1]$上的:term[均匀分布]{id="math.probability.uniform-distribution"}。讲解里算过，$X^2$和$U^2$的分布函数都是$\sqrt y$。可${U=\frac12}$时，${U^2=\frac14}$，而${X^2=0}$。
