---
id: math.calculus.derivative
title: |
  导数的定义
goal: |
  会用差商的极限求导数，并把导数解释成切线的斜率和瞬时变化率。
prerequisites: [math.calculus.continuity]
minutes: 30
summary: |
  导数是差商在$h\to0$时的极限：切线的斜率，也是瞬时变化率。
status: reviewed
---

## 这一节要回答的问题

汽车的速度表指着$60\,\mathrm{km/h}$，说的是这一刻的速度。可速度是路程除以时间，一个时刻里路程和时间都是零，$\frac00$怎么算？

几何里也有一个这样的问题。圆的:term[切线]{id="math.calculus.tangent-line"}（tangent line）是和圆只碰一点的直线，一般曲线的切线又该怎样定义？这两个问题的答案是同一个:term[极限]{id="math.calculus.limit"}（limit，lim）。

## 讲解

### 平均变化率

一个时刻的速度不会算，一段时间里的平均速度会算。物体从静止落下，不计空气阻力，$t$秒内大约落下${s(t)=4.9t^2}$米。从${t=1}$到${t=1+h}$，平均速度是

$$
\frac{s(1+h)-s(1)}{h}=\frac{4.9(2h+h^2)}{h}=4.9(2+h).
$$

把时间段一次次缩短：

| 时间段的长短$h$（秒） | $0.1$ | $0.01$ | $0.001$ |
| --- | --- | --- | --- |
| 平均速度（米每秒） | $10.29$ | $9.849$ | $9.8049$ |

时间段越短，平均速度越靠近$9.8$。

::anchor{id="def-difference-quotient"}
设函数$y=f(x)$在$a$和$a+h$处都有定义（$h\ne0$）。自变量从$a$变到$a+h$，$h$叫作自变量的增量（increment），记作$\Delta x$，${\Delta y=f(a+h)-f(a)}$叫作函数的增量。比值${\frac{\Delta y}{\Delta x}=\frac{f(a+h)-f(a)}{h}}$叫作$f$在$a$和$a+h$之间的:term[差商]{id="math.calculus.difference-quotient"}（difference quotient），也叫平均变化率（average rate of change）。

为什么这样定义：差商说的是，$x$每变一个单位，$y$平均变多少。路程对时间的差商是平均速度。在曲线上，差商是过$(a,f(a))$和$(a+h,f(a+h))$两点的直线的斜率。

边界情况：$h$可以是负数，这时看的是区间$[a+h,a]$。$h$不能是$0$，那时分母是零，差商没有定义。

### 导数

::anchor{id="def-derivative"}
设$f$在$a$和它附近有定义。如果$h\to0$时:term[差商]{id="math.calculus.difference-quotient"}$\frac{f(a+h)-f(a)}{h}$的:term[极限]{id="math.calculus.limit"}存在，就说$f$在$a$处:term[可导]{id="math.calculus.differentiable"}（differentiable），这个极限叫作$f$在$a$处的:term[导数]{id="math.calculus.derivative"}（derivative），记作$f'(a)$。导数也写成$\left.\dv{y}{x}\right|_{x=a}$，又叫$f$在$a$处的瞬时变化率（instantaneous rate of change）。

读法：把区间往一点缩，平均变化率趋于的那个数，就是这一点的导数。令${x=a+h}$，定义也可以写成

$$
f'(a)=\lim_{x\to a}\frac{f(x)-f(a)}{x-a}.
$$

对上面的下落物体，${s'(1)=\lim_{h\to0}4.9(2+h)=9.8}$。落下 1 秒的那一刻，速度就是$9.8$米每秒。

这也回答了开头的问题：这一刻的速度不是拿零去除零。它是时间段越来越短时，平均速度趋于的那个数。每一段时间都不是零，每一个平均速度都算得出来。

如果$f$在$a$处:term[连续]{id="math.calculus.continuous"}（continuous），差商的分子、分母就都趋于$0$。这是一个:term[$\frac00$型]{id="math.calculus.zero-over-zero"}（indeterminate form 0/0）的极限。导数比的，正是$\Delta y$和$\Delta x$趋于零的快慢。

边界情况：看$|x|$在$0$处的差商$\frac{|h|}{h}$。${h>0}$时它是$1$。${h<0}$时它是$-1$。两侧合不到一起，没有极限，所以$|x|$在$0$处不可导。

::anchor{id="def-one-sided-derivative"}
$h\to0^+$时差商的极限叫作$f$在$a$处的右导数（right derivative），这时只要求$f$在$a$和它右边附近有定义；$h\to0^-$时差商的极限叫作左导数（left derivative），这时只要求$f$在$a$和它左边附近有定义。

为什么要单侧导数：图像上的尖点两侧走向不同，要分开看。区间的端点只能从一侧算，在端点处说可导，指的就是那一侧的单侧导数存在。

:term[单侧极限]{id="math.calculus.one-sided-limit"}（one-sided limit）有一条定理，见[函数极限的直观](lesson:math.calculus.limits-intuition#thm-two-sides)。设$f$在$a$两侧附近都有定义。由那条定理，$f$在$a$处可导，当且仅当左导数、右导数都存在并且相等。上面的$|x|$在原点处，左导数是$-1$，右导数却是$1$。

### 切线

::anchor{id="def-secant"}
曲线$y=f(x)$上两点$P(a,f(a))$、$Q(a+h,f(a+h))$连成的直线，叫作曲线的:term[割线]{id="math.calculus.secant-line"}（secant line），它的斜率就是:term[差商]{id="math.calculus.difference-quotient"}$\frac{f(a+h)-f(a)}{h}$。

::anchor{id="def-tangent"}
如果$f$在$a$处:term[可导]{id="math.calculus.differentiable"}，过点$P(a,f(a))$、斜率为$f'(a)$的直线叫作曲线$y=f(x)$在$P$处的:term[切线]{id="math.calculus.tangent-line"}，它的方程是$y=f(a)+f'(a)(x-a)$。如果$f$在$a$处:term[连续]{id="math.calculus.continuous"}，并且$h\to0$时差商是:term[无穷大]{id="math.calculus.infinity"}（infinity），竖直线$x=a$也叫作曲线在$P$处的切线；$a$是区间的端点时只看一侧。

为什么这样定义：$Q$沿曲线滑向$P$时，割线绕着$P$转动。它的斜率趋于$f'(a)$，所以切线就是割线的:term[极限]{id="math.calculus.limit"}位置。定义的后一句是同一个道理：差商是无穷大，割线就越来越陡，极限位置是竖直线。

开头说，圆的切线是和圆只碰一点的直线。对圆来说，这和割线的极限位置是同一条线，所以中学里那样讲没有问题。搬到一般的曲线上，这个说法却不行，反例见第 7 题。

边界情况：$y=\sqrt[3]x$在$0$处的差商是${\frac{\sqrt[3]h}{h}=\frac{1}{\sqrt[3]{h^2}}}$。$h\to0$时它是无穷大，所以$\sqrt[3]x$在$0$处不可导。按定义的后一句，曲线在原点的切线是竖直线${x=0}$，它没有斜率。

### 导函数

::anchor{id="def-derivative-function"}
如果$f$在区间$I$内每一点都:term[可导]{id="math.calculus.differentiable"}，让每个$x\in I$对应$f'(x)$，就得到一个新的函数，叫作$f$的:term[导函数]{id="math.calculus.derivative-function"}（derivative function），简称:term[导数]{id="math.calculus.derivative"}，记作$f'$、$y'$、$\dv yx$或$\dv fx$。

为什么要导函数：每一点都从头算一遍:term[极限]{id="math.calculus.limit"}太麻烦。不如把$x$当作变量，一次算出所有点的导数。$f'(a)$就是导函数在$a$处的值。

从定义直接算几个：

- 常数的:term[差商]{id="math.calculus.difference-quotient"}是$0$，所以${(c)'=0}$。
- $x$的差商是$1$，所以${(x)'=1}$。
- $x^2$的差商是${\frac{(x+h)^2-x^2}{h}=2x+h}$。它趋于$2x$，所以${(x^2)'=2x}$。
- ${x\ne0}$时，$\frac1x$的差商是${\frac1h\bigl(\frac1{x+h}-\frac1x\bigr)=\frac{-1}{x(x+h)}}$。它趋于$-\frac1{x^2}$，所以${\bigl(\frac1x\bigr)'=-\frac1{x^2}}$。

$n$是正整数时，$x^n$也能这样算。由二项式定理，

$$
(x+h)^n=x^n+nx^{n-1}h+h^2Q,
$$

$Q$是关于$x$和$h$的多项式。减去$x^n$，再除以$h$，差商是$nx^{n-1}+hQ$。$h\to0$时后一项趋于$0$，所以

$$
(x^n)'=nx^{n-1}.
$$

比如${(x^3)'=3x^2}$。所以曲线${y=x^3}$在原点的:term[切线]{id="math.calculus.tangent-line"}斜率是$0$，就是横轴。

### 可导与连续

::anchor{id="thm-differentiable-continuous"}
**定理**　$f$在$a$处:term[可导]{id="math.calculus.differentiable"}，则$f$在$a$处:term[连续]{id="math.calculus.continuous"}。

道理：$h\ne0$时，函数的增量等于:term[差商]{id="math.calculus.difference-quotient"}乘$h$，

$$
f(a+h)-f(a)=\frac{f(a+h)-f(a)}{h}\cdot h .
$$

$h\to0$时，右边趋于${f'(a)\cdot0=0}$，所以${\lim_{h\to0}f(a+h)=f(a)}$。

读法：可导的点上，图像不会断开。换个方向说，不连续的点一定不可导，比如:term[跳跃间断点]{id="math.calculus.jump-discontinuity"}（jump discontinuity）。在那里，差商的分子不趋于$0$，分母却趋于$0$。

反过来不成立：$|x|$和$\sqrt[3]x$在$0$处都连续，却不可导。连续只要求$\Delta y$趋于零，可导还要求$\Delta y$和$\Delta x$之比趋于一个数。

## 几何图像

:::anim{component="function-plot"}
range: { x: [-3, 3], y: [-2, 7] }
functions:
  - expr: "x^2"
    label: |
      $y=x^2$
  - expr: "a^2 + ((a + h)^2 - a^2)/h * (x - a)"
    label: |
      割线$PQ$
  - expr: "a^2 + 2*a*(x - a)"
    label: |
      $P$处的切线
points:
  - { x: "a", y: "a^2" }
  - { x: "a + h", y: "(a + h)^2" }
sliders:
  - name: a
    min: -1.5
    max: 1.5
    step: 0.1
    default: 1
    label: |
      $P$的横坐标$a$
  - name: h
    min: -0.95
    max: 0.95
    step: 0.1
    default: 0.75
    label: |
      增量$h$
:::

抛物线上有两个点$P$和$Q$，横坐标相差$h$。橙色直线是:term[割线]{id="math.calculus.secant-line"}$PQ$。绿色直线是$P$处的:term[切线]{id="math.calculus.tangent-line"}，斜率是$2a$。

把增量往$0$拖，$Q$就沿抛物线滑向$P$。割线跟着转动，越来越贴近切线。$h$取负数时，$Q$从左边靠近，结果一样。滑块上$h$取不到$0$：那时两点重合，割线没有定义。

## 例题

### 例 1　从定义求$\sqrt x$的导数

求${f(x)=\sqrt x}$的:term[导函数]{id="math.calculus.derivative-function"}（${x>0}$），以及曲线在${x=4}$处的:term[切线]{id="math.calculus.tangent-line"}。${x=0}$处呢？

**为什么想到这么做**：:term[差商]{id="math.calculus.difference-quotient"}$\frac{\sqrt{x+h}-\sqrt x}{h}$是:term[$\frac00$型]{id="math.calculus.zero-over-zero"}，分子有根式。分子、分母同乘$\sqrt{x+h}+\sqrt x$，把分子有理化，就能约掉$h$。

**推导**：

$$
\frac{\sqrt{x+h}-\sqrt x}{h}=\frac{(x+h)-x}{h(\sqrt{x+h}+\sqrt x)}=\frac{1}{\sqrt{x+h}+\sqrt x}.
$$

$h\to0$时它趋于$\frac1{2\sqrt x}$，所以${(\sqrt x)'=\frac1{2\sqrt x}}$。

代入${x=4}$，${f(4)=2}$，${f'(4)=\frac14}$。切线是${y=2+\frac14(x-4)}$，即${y=\frac x4+1}$。

${x=0}$处只有右边，差商是${\frac{\sqrt h}{h}=\frac1{\sqrt h}}$。$h\to0^+$时它是:term[无穷大]{id="math.calculus.infinity"}。所以$\sqrt x$在$0$处不:term[可导]{id="math.calculus.differentiable"}，切线是竖直的$y$轴。

$x$越大，$\frac1{2\sqrt x}$越小：曲线在原点处是竖直的，越往右越平。

### 例 2　让分段函数可导

设

$$
f(x)=\begin{cases}x^2,&x\le1,\\ax+b,&x>1.\end{cases}
$$

$a$、$b$取什么值时，$f$在分段点处:term[可导]{id="math.calculus.differentiable"}？

**为什么想到这么做**：可导一定:term[连续]{id="math.calculus.continuous"}，所以先让两段在${x=1}$处接上。再让左:term[导数]{id="math.calculus.derivative"}和右导数相等，两段在接口处的斜率就一样。

**推导**：连续要求:term[右极限]{id="math.calculus.right-limit"}（right-hand limit）$a+b$等于${f(1)=1}$，即${a+b=1}$。左导数是

$$
\lim_{h\to0^-}\frac{(1+h)^2-1}{h}=\lim_{h\to0^-}(2+h)=2.
$$

用${a+b=1}$，右导数是

$$
\lim_{h\to0^+}\frac{a(1+h)+b-1}{h}=\lim_{h\to0^+}\frac{ah}{h}=a.
$$

可导要求${a=2}$，于是${b=-1}$。如果不先保证连续，右边:term[差商]{id="math.calculus.difference-quotient"}的分子不趋于$0$，右导数根本不存在。

这时右边一段是${y=2x-1}$，正是抛物线在$(1,1)$处的:term[切线]{id="math.calculus.tangent-line"}。要接得没有折角，直线只能沿切线的方向走。

## 常见误区

- 「:term[切线]{id="math.calculus.tangent-line"}不能穿过曲线。」$y=x^3$在原点的切线是$x$轴，曲线在原点左边在它下方，右边在它上方，正好穿过它。
- 「:term[连续]{id="math.calculus.continuous"}就:term[可导]{id="math.calculus.differentiable"}。」$|x|$在$0$处连续，左、右:term[导数]{id="math.calculus.derivative"}却不相等。
- 「$f'(a)$是常数$f(a)$的导数，所以总是$0$。」$f'(a)$是:term[导函数]{id="math.calculus.derivative-function"}在$a$处的值，先求导、再代入。
- 「导数不存在，就没有切线。」$\sqrt[3]x$在原点不可导，可它在那里有竖直的切线。
