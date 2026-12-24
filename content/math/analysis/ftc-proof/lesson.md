---
id: math.analysis.ftc-proof
title: |
  微积分基本定理的证明
goal: |
  会严格证明变上限积分的可导性和牛顿-莱布尼茨公式，并说清每一步用到了什么条件。
prerequisites: [math.analysis.integrable-functions, math.analysis.mean-value-proofs, math.calculus.fundamental-theorem]
minutes: 37
summary: |
  变上限积分处处连续，在$f$的连续点可导；$F'=f$可积时$\int_a^bf=F(b)-F(a)$。
status: reviewed
---

## 这一节要回答的问题

看函数$2x\sin\frac1x-\cos\frac1x$，在$0$处取$0$。越靠近$0$，它摆动得越快，图像画不清楚，在$0$处也不:term[连续]{id="math.analysis.continuous-function"}（continuous）。可它从$0$到$\frac1\pi$的积分很好算：找得到一个函数，把这个函数在两端的值相减就行。

再看$[0,1.5]$上的$\lfloor x\rfloor$，即不超过$x$的最大整数。除了${x=1}$，它的导数处处是零，导数的积分也就是零。可它自己从$0$升到了$1$。拿两端的值相减，得到的不是积分。

微积分里的:term[牛顿-莱布尼茨公式]{id="math.analysis.newton-leibniz-formula"}（Newton-Leibniz formula）说，${F'=f}$时${\int_a^bf(x)\dd x=F(b)-F(a)}$。那里要求$f$连续。这两个例子都有一点出了毛病，为什么一个能用，一个不能用？公式真正要的是什么条件？

## 讲解

### 两条准备：估值与区间可加性

::anchor{id="thm-integral-bounds"}
**引理 1**　设$f$在$[a,b]$上:term[可积]{id="math.analysis.riemann-integral"}（Riemann integrable），并且$m\le f(x)\le M$对所有$x$成立，则$m(b-a)\le\int_a^bf\le M(b-a)$。

读法：函数值夹在两个数之间，积分就夹在两个矩形的面积之间。

:::proof
**证明**：取最粗的:term[分割]{id="math.analysis.partition"}（partition）${P=\{a,b\}}$，它只有一段。$f$的:term[下确界]{id="math.analysis.infimum"}（infimum，inf）不小于$m$，:term[上确界]{id="math.analysis.supremum"}（supremum，sup）不大于$M$，所以

$$
m(b-a)\le L(f,P)\le\int_a^bf\le U(f,P)\le M(b-a) .
$$
:::

::anchor{id="thm-additivity"}
**引理 2**　设$a<c<b$，$f$在$[a,b]$上可积，则$f$在$[a,c]$和$[c,b]$上都可积，并且$\int_a^bf=\int_a^cf+\int_c^bf$。这叫作积分的区间可加性（additivity）。

读法：把一段区间切成两段，两段的积分加起来，就是整段的积分。

:::proof
**证明**：任给${\varepsilon>0}$。由:term[可积准则]{id="math.analysis.integrability-criterion"}（Riemann's criterion），有$[a,b]$的分割$P$使${U(f,P)-L(f,P)<\varepsilon}$。添上分点$c$，得到它的:term[加细]{id="math.analysis.refinement"}（refinement）$P^*$。由[黎曼积分与达布和](lesson:math.analysis.riemann-integral#thm-refinement)的定理 1，差仍小于$\varepsilon$。

$P^*$在$[a,c]$上的部分记作$P_1$，在$[c,b]$上的部分记作$P_2$。:term[上和]{id="math.analysis.upper-sum"}（upper sum）、:term[下和]{id="math.analysis.lower-sum"}（lower sum）都能分成两部分：

$$
\begin{aligned}
U(f,P^*)&=U(f,P_1)+U(f,P_2),\\
L(f,P^*)&=L(f,P_1)+L(f,P_2).
\end{aligned}
$$

相减，两部分各自的差都不小于$0$，合起来小于$\varepsilon$。所以各自也小于$\varepsilon$。由准则，$f$在两段上都可积。

再看积分的值。$\int_a^bf$夹在$P^*$的下和与上和之间。由上面两个式子，$\int_a^cf+\int_c^bf$也夹在这两个数之间。所以两者相差小于$\varepsilon$，而$\varepsilon$是任意的，两者只能相等。
:::

::anchor{id="def-reversed-limits"}
约定$\int_a^af=0$。$a>b$并且$f$在$[b,a]$上可积时，约定$\int_a^bf=-\int_b^af$。

读法：从右往左积，积分变号。

为什么这样约定：任取三个数$a$、$b$、$c$。设$f$在一个含有它们的闭区间上可积。有了这个约定，不管三个数的大小顺序如何，都有

$$
\int_a^bf=\int_a^cf+\int_c^bf .
$$

比如${a<b<c}$时，由引理 2，${\int_a^cf=\int_a^bf+\int_b^cf}$。把最后一项移到左边，它就变成$\int_c^bf$，正是上面的式子。

### 变上限积分

::anchor{id="def-variable-upper-limit"}
设$f$在$[a,b]$上:term[可积]{id="math.analysis.riemann-integral"}。由引理 2，$f$在每个$[a,x]$上可积，令$F(x)=\int_a^xf(t)\dd t$（$a\le x\le b$），叫作$f$的:term[变上限积分]{id="math.analysis.variable-upper-limit-integral"}（integral with variable upper limit）。

读法：左端固定，让右端动。右端走到哪里，就把「面积」累积到哪里。

为什么要研究它：$f$只知道可积，也许跳来跳去。累积以后得到一个新的函数，可以问它是不是:term[连续]{id="math.analysis.continuous-function"}，是不是:term[可导]{id="math.analysis.differentiable-function"}（differentiable）。

边界情况：变上限积分不一定处处可导。例 1 的$f$跳了一下，$F$在那里就有一个拐角。

::anchor{id="thm-variable-upper-continuous"}
**定理 1**　设$f$在$[a,b]$上可积，$|f|\le K$，$F$是它的变上限积分，则对$[a,b]$里的$x$、$y$都有$|F(y)-F(x)|\le K|y-x|$。特别地，$F$在$[a,b]$上连续。

读法：右端挪一小步，积分至多变$K$倍的一小步。$f$可以跳，$F$不会跳。

:::proof
**证明**：设${x<y}$。由引理 2，${F(y)-F(x)=\int_x^yf}$。函数值都在$-K$和$K$之间，由引理 1，

$$
-K(y-x)\le\int_x^yf\le K(y-x) .
$$

这就是要证的不等式。${y\to x}$时右边趋于$0$，所以$F$连续。
:::

::anchor{id="thm-ftc"}
**定理 2**　设$f$在$[a,b]$上可积，在$x_0\in[a,b]$处连续，则变上限积分$F$在$x_0$处可导（端点处是单侧导数，one-sided derivative），并且$F'(x_0)=f(x_0)$。这叫作:term[微积分基本定理]{id="math.analysis.fundamental-theorem-of-calculus"}（fundamental theorem of calculus）。

读法：累积得多快，就看此刻的函数值有多大。

:::proof
**证明**：任给${\varepsilon>0}$。由$x_0$处的连续性，有${\delta>0}$，使${|t-x_0|<\delta}$时

$$
f(x_0)-\varepsilon<f(t)<f(x_0)+\varepsilon .
$$

$t$和$x_0+h$都只取$[a,b]$里的点。$x_0$是端点时，$h$只有一种符号。

设${0<h<\delta}$。由引理 2，${F(x_0+h)-F(x_0)=\int_{x_0}^{x_0+h}f}$。在这一小段上用引理 1，得

$$
\bigl(f(x_0)-\varepsilon\bigr)h\le F(x_0+h)-F(x_0)\le\bigl(f(x_0)+\varepsilon\bigr)h .
$$

除以$h$，就是

$$
\Bigl|\frac{F(x_0+h)-F(x_0)}{h}-f(x_0)\Bigr|\le\varepsilon .
$$

设${-\delta<h<0}$。这时小段在$x_0$左边，长$|h|$，${F(x_0)-F(x_0+h)=\int_{x_0+h}^{x_0}f}$。同样用引理 1，再除以$|h|$，得到的还是上面的不等式。

$\varepsilon$是任意的，所以差商（difference quotient）趋于$f(x_0)$。
:::

为什么想到这么做：$F(x_0+h)-F(x_0)$是一条细带的面积。它的宽是$h$，高在带子上$f$的:term[下确界]{id="math.analysis.infimum"}和:term[上确界]{id="math.analysis.supremum"}之间。$f$在$x_0$处连续，带子上的函数值就都贴近$f(x_0)$，面积除以宽度也贴近它。

连续只用在$x_0$这一点。$f$只要可积，在别处怎么跳都不影响结论。

起点也不必是左端点。取$[a,b]$里的一点$c$，由区间可加性，${\int_c^xf=F(x)-F(c)}$。它和$F$只差一个常数，所以定理 1、定理 2 对它同样成立。

$f$处处连续时，$F$就处处可导，${F'=f}$。所以闭区间上的连续函数都有原函数（antiderivative）。

### 牛顿-莱布尼茨公式

::anchor{id="thm-newton-leibniz"}
**定理 3**　设$F$在$[a,b]$上:term[可导]{id="math.analysis.differentiable-function"}（端点处是单侧导数），并且$f=F'$在$[a,b]$上:term[可积]{id="math.analysis.riemann-integral"}，则$\int_a^bf(x)\dd x=F(b)-F(a)$。这叫作:term[牛顿-莱布尼茨公式]{id="math.analysis.newton-leibniz-formula"}。

读法：把变化率在一段上积起来，得到这一段上总的变化。

:::proof
**证明**：任取$[a,b]$的:term[分割]{id="math.analysis.partition"}$P$。在每一段$[x_{i-1},x_i]$上，$F$可导，也就:term[连续]{id="math.analysis.continuous-function"}。由:term[拉格朗日中值定理]{id="math.analysis.mean-value-theorem"}（mean value theorem），段内有一点$\xi_i$，使${F(x_i)-F(x_{i-1})=f(\xi_i)\Delta x_i}$。把各段加起来，

$$
F(b)-F(a)=\sum_{i=1}^n\bigl[F(x_i)-F(x_{i-1})\bigr]=\sum_{i=1}^nf(\xi_i)\Delta x_i .
$$

右边每一项都夹在$m_i\Delta x_i$和$M_i\Delta x_i$之间，所以

$$
L(f,P)\le F(b)-F(a)\le U(f,P) .
$$

这对每个分割都成立。所以$F(b)-F(a)$不小于[下积分](lesson:math.analysis.riemann-integral#def-upper-lower-integral)（lower integral），不大于上积分（upper integral）。$f$可积，两者都等于$\int_a^bf$，于是${\int_a^bf=F(b)-F(a)}$。
:::

为什么想到这么做：中值定理在每一段上挑出一点$\xi_i$，让$F(b)-F(a)$恰好等于一个黎曼和（Riemann sum）。不管怎样分割都能这样做。可积函数的黎曼和随分割变细，只能逼近一个数，那就是积分。

证明里没用到$f$连续，只用到两条：$F$在每一点都可导，$F'$可积。这两条都不能随便去掉。

- $F'$不可积时，公式左边没有意义。可导函数的导函数真的会不可积吗？见第 7 题。
- $F$在某一点不可导时，公式可能不成立。开头的$\lfloor x\rfloor$就是这样。不论在$1$处给导数补什么值，积分都是零，两端的值却不相等。

开头的区间只取到$1.5$。要是取到$2$，$\lfloor x\rfloor$在那里又跳一下，又多一个不可导的点。

$\lfloor x\rfloor$的毛病，其实出在它在$1$处断开了。设$F$在整个$[a,b]$上连续，只在有限个点不可导。在这些点给$F'$随便补上值，如果这样补出来的函数可积，公式仍然成立。

理由是这样。任给一个分割，把这些点都添作分点。这时每一段上$F$都连续，段内都可导，中值定理照样能用。

所以$F(b)-F(a)$夹在:term[加细]{id="math.analysis.refinement"}以后的:term[下和]{id="math.analysis.lower-sum"}与:term[上和]{id="math.analysis.upper-sum"}之间，也就夹在原来的下和与上和之间。后面的话照搬。

例如$|x|$在$0$处不可导，可它处处连续。从$-1$到$2$，它的导数积起来是${-1+2=1}$。两端的值之差也是${2-1=1}$。

## 几何图像

![从 a 到 x 的面积是 F(x)；从 x 到 x + h 的细带面积 F(x + h) − F(x) 夹在两个宽 h 的矩形之间：虚线框高 m，实线框高 M，m、M 是 f 在这一段上的下确界、上确界](area-strip.svg)

这是定理 2 的证明。深色细带的面积是$F(x+h)-F(x)$，它夹在两个宽$h$的矩形之间：

- 虚线框的高是带子上$f$的:term[下确界]{id="math.analysis.infimum"}$m$，面积是$mh$。
- 实线框的高是带子上$f$的:term[上确界]{id="math.analysis.supremum"}$M$，面积是$Mh$。

图里$f$在带子上递增，所以${m=f(x)}$，${M=f(x+h)}$。$h$越小，带子越窄。只要$f$在$x$处:term[连续]{id="math.analysis.continuous-function"}，两个框的高就都趋于$f(x)$。细带的面积除以$h$，也就趋于它。

:::anim{component="function-plot"}
range: { x: [0, 3], y: [-1.4, 3.2] }
functions:
  - expr: "2 - 1.5 * min(floor(x), 2)"
    label: |
      $y=f(t)$
  - expr: "2 * min(floor(x), 2) - 0.75 * min(floor(x), 2) * (min(floor(x), 2) - 1) + (2 - 1.5 * min(floor(x), 2)) * (x - min(floor(x), 2))"
    label: |
      $y=F(x)=\int_0^xf(t)\dd t$
  - expr: "2 * min(floor(p), 2) - 0.75 * min(floor(p), 2) * (min(floor(p), 2) - 1) + (2 - 1.5 * min(floor(p), 2)) * (p - min(floor(p), 2)) + (2 - 1.5 * min(floor(p), 2)) * (x - p)"
    label: |
      过$(p,F(p))$、斜率$f(p)$的直线
points:
  - { x: "p", y: "2 * min(floor(p), 2) - 0.75 * min(floor(p), 2) * (min(floor(p), 2) - 1) + (2 - 1.5 * min(floor(p), 2)) * (p - min(floor(p), 2))" }
  - { x: "p", y: "2 - 1.5 * min(floor(p), 2)" }
sliders:
  - name: p
    min: 0.2
    max: 2.8
    step: 0.05
    default: 1.5
    label: |
      点$p$
:::

$f$是三级台阶，在$1$、$2$处各跳一下。从左到右，三级的高是$2$、$0.5$、$-1$。它的:term[变上限积分]{id="math.analysis.variable-upper-limit-integral"}$F$是一条折线，$f$为正时上升，为负时下降。

把$p$拖到某一级台阶的中间，过$(p,F(p))$、斜率为$f(p)$的直线，正好和折线的那一段重合。所以${F'(p)=f(p)}$，这是定理 2。

拖到${p=1}$或${p=2}$，$f$在那里跳了一下，折线就拐了个弯。$F$在那里不:term[可导]{id="math.analysis.differentiable-function"}，但仍然连续，这是定理 1。

## 例题

### 例 1　$\operatorname{sgn}x$的变上限积分

符号函数$\operatorname{sgn}t$在负数处取$-1$，在正数处取$1$。在$0$处，它取$0$。对$[-1,1]$里的$x$，求${F(x)=\int_{-1}^x\operatorname{sgn}t\,\dd t}$，并说明它在哪些点:term[可导]{id="math.analysis.differentiable-function"}。

**为什么想到这么做**：$\operatorname{sgn}t$递增，由[哪些函数可积](lesson:math.analysis.integrable-functions#thm-monotone-integrable)的定理 1，它:term[可积]{id="math.analysis.riemann-integral"}。它分段是常数，常数的积分由引理 1 取${m=M}$直接得到。只在一个点处与常数不同，积分不变，见[黎曼积分与达布和](lesson:math.analysis.riemann-integral)的例 2。

**推导**：先看${-1\le x\le0}$。在$[-1,x]$上，至多除一点外，被积函数都等于$-1$。所以${F(x)=-(x+1)}$。

再看${0<x\le1}$。由引理 2，

$$
F(x)=\int_{-1}^0\operatorname{sgn}t\,\dd t+\int_0^x\operatorname{sgn}t\,\dd t=-1+x .
$$

合起来，${F(x)=|x|-1}$。它处处:term[连续]{id="math.analysis.continuous-function"}，和定理 1 说的一样。

${x\ne0}$时，被积函数在$x$处连续。由定理 2，${F'(x)=\operatorname{sgn}x}$。在$0$处，右导数（right derivative）是$1$，左导数（left derivative）是$-1$，所以不可导。

$f$跳了一下，$F$没有跟着跳，只是在那里折了一下。定理 2 要求$f$在$x_0$处连续，去掉它，结论就可能不成立。

### 例 2　导函数不连续时的牛顿-莱布尼茨公式

设${x\ne0}$时${F(x)=x^2\sin\frac1x}$，又设${F(0)=0}$。求$\int_0^{1/\pi}F'(x)\dd x$。

**为什么想到这么做**：$F'$在$0$处不:term[连续]{id="math.analysis.continuous-function"}，见[可导性与链式法则的证明](lesson:math.analysis.differentiability)第 8 题。所以不能靠定理 2 推出$F$是$F'$的:term[变上限积分]{id="math.analysis.variable-upper-limit-integral"}加常数。可:term[牛顿-莱布尼茨公式]{id="math.analysis.newton-leibniz-formula"}只要求$F$处处:term[可导]{id="math.analysis.differentiable-function"}、$F'$:term[可积]{id="math.analysis.riemann-integral"}，用不着连续。

**推导**：先看$F$处处可导。${x\ne0}$时，由乘积和复合函数的求导法则，

$$
F'(x)=2x\sin\frac1x-\cos\frac1x .
$$

在$0$处，${F'(0)=0}$，见[可导性与链式法则的证明](lesson:math.analysis.differentiability)的例 2。

再看$F'$可积。在$\bigl[0,\frac1\pi\bigr]$上，${|F'(x)|\le2x+1\le\frac2\pi+1}$，所以它:term[有界]{id="math.analysis.bounded-function"}（bounded function）。它只在$0$处不连续，由[哪些函数可积](lesson:math.analysis.integrable-functions)第 5 题，它可积。

由牛顿-莱布尼茨公式，

$$
\int_0^{1/\pi}F'(x)\dd x=F\Bigl(\frac1\pi\Bigr)-F(0)=\frac{1}{\pi^2}\sin\pi-0=0 .
$$

开头的第一个函数就是这个$F'$。它摆动无穷多次，横轴上方和下方的面积却正好抵消。

现在能回答开头的问题了。$x^2\sin\frac1x$处处可导，坏的只是导函数在$0$处不连续，公式不要求这一条。$\lfloor x\rfloor$自己就在$1$处断开了，升上去的那$1$是一下子跳上去的，导数里看不见它。

## 常见误区

- 「:term[牛顿-莱布尼茨公式]{id="math.analysis.newton-leibniz-formula"}要求$f$:term[连续]{id="math.analysis.continuous-function"}。」不对：定理 3 只要求$F$处处可导、$F'$可积。例 2 的$F'$在$0$处不连续，公式照样成立。
- 「$F$只在有限个点不:term[可导]{id="math.analysis.differentiable-function"}，公式就不受影响。」不一定。$\lfloor x\rfloor$在$1$处断开，公式就不成立。$F$处处连续，补上值的导函数又可积，公式才有保证，$|x|$就是这样。
- 「:term[可积]{id="math.analysis.riemann-integral"}的函数都有原函数。」不对：$\operatorname{sgn}x$在$[-1,1]$上可积，却不是任何函数的导函数。导函数取到两个值，就要取到它们之间的每个值，见[中值定理的证明](lesson:math.analysis.mean-value-proofs)第 5 题。$\operatorname{sgn}x$却取不到$\frac12$。
