---
id: math.analysis.mean-value-proofs
title: |
  中值定理的证明
goal: |
  会用最值定理证明罗尔定理，再推出拉格朗日中值定理和柯西中值定理。
prerequisites: [math.analysis.differentiability, math.analysis.extreme-value, math.calculus.mean-value-theorem]
minutes: 30
summary: |
  最值定理加费马定理得罗尔定理，再推出拉格朗日、柯西中值定理。
status: reviewed
---

## 这一节要回答的问题

微积分里有:term[拉格朗日中值定理]{id="math.analysis.mean-value-theorem"}（mean value theorem）。把曲线的两端连成一条弦，中间总有一点，切线和弦平行。它要求$f$在闭区间上:term[连续]{id="math.analysis.continuous-function"}（continuous），在开区间内:term[可导]{id="math.analysis.differentiable-function"}（differentiable）。画条曲线看，理所当然。

可要是数轴上只有有理数，它就是错的。看${f(x)=x^3-4x}$，两端取$0$和$2$。两端的函数值都是$0$，弦是水平的。

导数是$3x^2-4$。从$0$到$2$，只有$\frac2{\sqrt3}$让它等于零，这个数却不是有理数。所以在有理数里，没有一点的切线是水平的。

可见这一点存在不存在，不是看图就能定的。证明里，是哪一步用到了实数比有理数多出来的东西？

## 讲解

### 费马定理

::anchor{id="def-local-extremum"}
如果$c$有一个:term[邻域]{id="math.analysis.neighborhood"}（neighborhood），$f$在里面处处有定义，并且其中的$x$都满足$f(x)\le f(c)$，就说$f$在$c$处取到极大值；把不等号反过来，就是极小值。

读法：只和紧挨着$c$的点比，$f(c)$不比它们小，就是极大值。远处有没有更大的，不管。

为什么用邻域：这样$c$的左右两边都有点可比。区间的端点只有一边有点，照这个定义，端点处不算取到极值。

::anchor{id="thm-fermat"}
**定理 1**　设$f$在$c$处取到极大值或极小值，并且$f$在$c$处:term[可导]{id="math.analysis.differentiable-function"}，则$f'(c)=0$。这叫作:term[费马定理]{id="math.analysis.fermat-theorem"}（Fermat's theorem）。

读法：在极值处，只要有导数，切线就是水平的。

:::proof
**证明**：设$f$在$c$处取到极大值。$|h|$足够小时，${f(c+h)-f(c)\le0}$。看差商（difference quotient）$\frac{f(c+h)-f(c)}{h}$的符号：

- ${h>0}$时，差商不大于$0$。令${h\to0^+}$，右导数（right derivative）不大于$0$。
- ${h<0}$时，差商不小于$0$。令${h\to0^-}$，左导数（left derivative）不小于$0$。

取极限时不等号还在，靠的是:term[保不等式性]{id="math.analysis.order-limit-theorem"}（order limit theorem）。它说的是数列。取一列正数${h_n\to0}$，由:term[海涅定理]{id="math.analysis.heine-theorem"}（Heine's theorem），沿这一列差商也趋于右导数，就能用它了。左边同理。

$f$在$c$处可导，左、右导数都等于$f'(c)$。它既不大于$0$，又不小于$0$，所以${f'(c)=0}$。

极小值的情形，对$-f$用同样的论证。
:::

为什么两边都要有点：只有一边时，差商只有一种符号，只能得到一个不等式。${f(x)=x}$在$[0,1]$的右端点处最大，那里的导数却是$1$。

反过来也不成立。$x^3$在$0$处导数为$0$，却不取极值：左边的值都小，右边的值都大。

### 罗尔定理

::anchor{id="thm-rolle"}
**定理 2**　设$f$在$[a,b]$上:term[连续]{id="math.analysis.continuous-function"}，在$(a,b)$内:term[可导]{id="math.analysis.differentiable-function"}，并且$f(a)=f(b)$，则有$\xi\in(a,b)$使$f'(\xi)=0$。这叫作:term[罗尔定理]{id="math.analysis.rolle-theorem"}（Rolle's theorem）。

读法：两端一样高，中间不断开、处处有切线，就总有一处切线是水平的。

:::proof
**证明**：由:term[最值定理]{id="math.analysis.extreme-value-theorem"}（extreme value theorem），$f$取到最大值$M$和最小值$m$。

如果${M=m}$，$f$就是常数，区间里每一点的导数都是$0$。

如果${M>m}$，两者不会都等于两端的那个值，至少有一个不等于。先设${M\ne f(a)}$。取一点$\xi$，使${f(\xi)=M}$。它不是端点，所以${\xi\in(a,b)}$。

$\xi$在开区间里，有一个:term[邻域]{id="math.analysis.neighborhood"}整个落在$[a,b]$里。$M$是这个邻域里的最大值，所以$f$在$\xi$处取到极大值。$f$又在$\xi$处可导，由:term[费马定理]{id="math.analysis.fermat-theorem"}，${f'(\xi)=0}$。

${m\ne f(a)}$时，对最小值用同样的论证。
:::

三个条件，在证明里各用在一处：

- 在闭区间上连续，用在最值定理上。它保证有最高点和最低点。
- 两端的值相等，保证最高点、最低点至少有一个能取在内部。
- 在开区间内可导，用在费马定理上。不管$\xi$落在内部哪一点，那里都有导数。

少了哪一条，结论都可能不成立，反例见[微分中值定理](lesson:math.calculus.mean-value-theorem#thm-rolle)。

开头的问题也有了答案。:term[实数的完备性]{id="math.analysis.real-completeness"}（completeness of the real numbers）藏在最值定理里。$x^3-4x$从$0$往右先降后升，最低处在$\frac2{\sqrt3}$。

只有有理数时，那里是一个洞。函数值可以任意接近最低处的值，却没有一点取到它。最低点没有了，$\xi$也就没有了。

### 拉格朗日中值定理

::anchor{id="thm-mean-value"}
**定理 3**　设$f$在$[a,b]$上:term[连续]{id="math.analysis.continuous-function"}，在$(a,b)$内:term[可导]{id="math.analysis.differentiable-function"}，则有$\xi\in(a,b)$使$f'(\xi)=\frac{f(b)-f(a)}{b-a}$。这就是:term[拉格朗日中值定理]{id="math.analysis.mean-value-theorem"}。

读法：从$a$到$b$的平均变化率，总等于中间某一点的变化率。

:::proof
**证明**：记${k=\frac{f(b)-f(a)}{b-a}}$，令

$$
g(x)=f(x)-\bigl[f(a)+k(x-a)\bigr] .
$$

$g$在$[a,b]$上连续，在$(a,b)$内可导。再看两端，${g(a)=0}$，

$$
g(b)=f(b)-f(a)-k(b-a)=0 .
$$

由:term[罗尔定理]{id="math.analysis.rolle-theorem"}，有${\xi\in(a,b)}$使${g'(\xi)=f'(\xi)-k=0}$，即${f'(\xi)=k}$。
:::

为什么想到这么做：方括号里是两端连成的弦。从$f$里减去它，两端就都变成$0$，正好符合罗尔定理的条件。减去一条斜率为$k$的直线，导数恰好少了$k$。

几何上，这是把整个图形「扶正」，让弦变成水平的。

### 柯西中值定理

::anchor{id="thm-cauchy-mean-value"}
**定理 4**　设$f$、$g$在$[a,b]$上:term[连续]{id="math.analysis.continuous-function"}，在$(a,b)$内:term[可导]{id="math.analysis.differentiable-function"}，并且$g'(x)\ne0$对$(a,b)$里的$x$都成立，则有$\xi\in(a,b)$使$\frac{f(b)-f(a)}{g(b)-g(a)}=\frac{f'(\xi)}{g'(\xi)}$。这叫作:term[柯西中值定理]{id="math.analysis.cauchy-mean-value-theorem"}（Cauchy's mean value theorem）。

读法：两个函数在同一段上的增量之比，等于它们在某一点的导数之比。

:::proof
**证明**：先说明分母不为零。假如${g(b)=g(a)}$，由:term[罗尔定理]{id="math.analysis.rolle-theorem"}，$(a,b)$里有一点使${g'=0}$，和条件矛盾。

记${k=\frac{f(b)-f(a)}{g(b)-g(a)}}$，令

$$
h(x)=f(x)-f(a)-k\bigl(g(x)-g(a)\bigr) .
$$

照$k$的取法，${h(a)=h(b)=0}$。$h$在$[a,b]$上连续，在$(a,b)$内可导。由罗尔定理，有${\xi\in(a,b)}$使

$$
h'(\xi)=f'(\xi)-kg'(\xi)=0 .
$$

两边除以$g'(\xi)$，它不为$0$，就得到结论。
:::

取${g(x)=x}$，它就是:term[拉格朗日中值定理]{id="math.analysis.mean-value-theorem"}。

它也有几何意思。让点$\bigl(g(t),f(t)\bigr)$随$t$在平面上走，画出一条曲线。定理说，曲线上某一点的切线，和两个端点连成的弦平行。

它的一个用处是证明洛必达法则（L'Hôpital's rule），见[洛必达法则](lesson:math.calculus.lhopital#thm-lhopital)。

## 几何图像

:::anim{component="function-plot"}
range: { x: [-1.3, 2.1], y: [-3, 7.5] }
functions:
  - expr: "x^3"
    label: |
      $y=x^3$
  - expr: "-1 + (b^2 - b + 1) * (x + 1)"
    label: |
      弦
  - expr: "3 * ((b^2 - b + 1) / 3) * (x - sqrt((b^2 - b + 1) / 3)) + sqrt((b^2 - b + 1) / 3)^3"
    label: |
      在$\xi_1$处的切线
  - expr: "3 * ((b^2 - b + 1) / 3) * (x + sqrt((b^2 - b + 1) / 3)) - sqrt((b^2 - b + 1) / 3)^3"
    label: |
      在$\xi_2$处的切线
points:
  - { x: "-1", y: "-1" }
  - { x: "b", y: "b^3" }
  - { x: "sqrt((b^2 - b + 1) / 3)", y: "sqrt((b^2 - b + 1) / 3)^3" }
  - { x: "-sqrt((b^2 - b + 1) / 3)", y: "-sqrt((b^2 - b + 1) / 3)^3" }
sliders:
  - name: b
    min: 0.6
    max: 1.9
    step: 0.05
    default: 1.5
    label: |
      右端点$b$
:::

区间是$[-1,b]$，弦的斜率是

$$
\frac{b^3+1}{b+1}=b^2-b+1 .
$$

要${3\xi^2=b^2-b+1}$，有一正一负两个解。在滑块能拖到的范围里，两个解都在$(-1,b)$内。所以图上有两条切线，都和弦平行。

:term[拉格朗日中值定理]{id="math.analysis.mean-value-theorem"}只保证至少有一个$\xi$。它不保证只有一个，也不告诉你在哪里。

![左：y = x³ 在 [0, 1.5] 上，ξ 处的切线平行于弦；右：减去弦以后的 g = x³ − 2.25x，两端为 0，ξ 处切线水平](chord-tangent.svg)

这是定理 3 的证明。左边是${f(x)=x^3}$，弦的斜率是${\frac{1.5^3-0}{1.5-0}=2.25}$。在${\xi=\sqrt{0.75}}$处，切线和弦平行。

右边是减去弦以后的${g(x)=x^3-2.25x}$，两端都是$0$。它的最小值点就是同一个$\xi$，那里的切线是水平的。这正是:term[罗尔定理]{id="math.analysis.rolle-theorem"}给出的点。

## 例题

### 例 1　导数恒为零的函数是常数

设$f$在区间$I$上:term[可导]{id="math.analysis.differentiable-function"}，并且导数处处是$0$。证明$f$在$I$上是常数。

**为什么想到这么做**：要比较两点的函数值，又只知道导数，正好用:term[拉格朗日中值定理]{id="math.analysis.mean-value-theorem"}。它把两点的函数值之差，换成某一点的导数乘以距离。

**推导**：任取$I$里的${x<y}$。$f$在$[x,y]$上可导，也就:term[连续]{id="math.analysis.continuous-function"}，见[可导性与链式法则的证明](lesson:math.analysis.differentiability#thm-differentiable-continuous)的定理 1。由拉格朗日中值定理，有${\xi\in(x,y)}$使

$$
f(y)-f(x)=f'(\xi)(y-x)=0 .
$$

任意两点的函数值都相等，所以$f$是常数。每一点附近都「不变」，合起来就真的没变，把两者接上的是中值定理。

「区间」不能少。在$(-\infty,0)\cup(0,+\infty)$上，负数处取$-1$，正数处取$1$。这个函数处处可导，导数恒为$0$，却不是常数。$0$的两边隔着断口，中值定理跨不过去。

同一个式子${f(y)-f(x)=f'(\xi)(y-x)}$还能说明两件事，条件都要在整个区间上成立：

- 处处${f'>0}$时，${f(y)>f(x)}$，所以$f$严格递增（strictly increasing）。
- 处处${|f'|\le M}$时，${|f(y)-f(x)|\le M|y-x|}$。

### 例 2　用中值定理估计$b^n-a^n$

设${0<a<b}$，正整数${n\ge2}$。证明

$$
na^{n-1}(b-a)<b^n-a^n<nb^{n-1}(b-a) .
$$

**为什么想到这么做**：$\frac{b^n-a^n}{b-a}$是$x^n$在$[a,b]$上的割线斜率。:term[拉格朗日中值定理]{id="math.analysis.mean-value-theorem"}把它换成$n\xi^{n-1}$。$\xi$在哪里不知道，却知道它夹在$a$和$b$之间，这就够了。[微分中值定理](lesson:math.calculus.mean-value-theorem)第 5 题也是这样证的。

**推导**：$x^n$在$[a,b]$上:term[可导]{id="math.analysis.differentiable-function"}。由拉格朗日中值定理，有${\xi\in(a,b)}$使

$$
b^n-a^n=n\xi^{n-1}(b-a) .
$$

因为${0<a<\xi<b}$，指数$n-1$又不小于$1$，所以

$$
a^{n-1}<\xi^{n-1}<b^{n-1} .
$$

乘以正数$n(b-a)$，就是要证的。

看一个数。一笔钱每期涨$1\%$，连涨十期，一共涨多少？取${a=1}$，${b=1.01}$，${n=10}$，

$$
0.1<1.01^{10}-1<0.1\times1.01^9\approx0.1094 .
$$

总共涨的比$10\%$多，又不到$11\%$。多出来的那一点，是涨出来的钱又跟着涨。

## 常见误区

- 「中值定理里的$\xi$只有一个。」不对：前面的动画里，$x^3$在$[-1,b]$上就有两个$\xi$。:term[拉格朗日中值定理]{id="math.analysis.mean-value-theorem"}只说至少有一个。
- 「${f'(c)=0}$，$f$就在$c$处取到极值。」不对，$x^3$在$0$处就是反例。:term[费马定理]{id="math.analysis.fermat-theorem"}只说在可导的极值处导数为$0$，反过来不成立。
- 「:term[柯西中值定理]{id="math.analysis.cauchy-mean-value-theorem"}里，只要$g(a)$和$g(b)$不相等，分母就没有问题。」不够，$g'$要在$(a,b)$里处处不为$0$。

  取${f(x)=x^2}$、${g(x)=x^3}$，区间是$[-1,1]$。增量之比是${\frac02=0}$。可${\xi\ne0}$时，导数之比是$\frac2{3\xi}$，不会是$0$。${\xi=0}$时，这个比没有意义。
