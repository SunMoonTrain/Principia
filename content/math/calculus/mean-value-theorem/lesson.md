---
id: math.calculus.mean-value-theorem
title: |
  微分中值定理
goal: |
  会叙述罗尔定理和拉格朗日中值定理，并用它们证明简单的不等式。
prerequisites: [math.calculus.local-extrema, math.calculus.closed-interval-properties, math.calculus.elementary-derivatives]
minutes: 25
summary: |
  连续且内部可导时，中间某处切线的斜率等于弦的斜率：$f(b)-f(a)=f'(\xi)(b-a)$。
status: reviewed
---

## 这一节要回答的问题

一辆车两小时开了$160\,\mathrm{km}$，平均速度是$80\,\mathrm{km/h}$。一路上时快时慢，中间还停下来歇过。速度表在某一刻一定恰好指着$80$吗？

再说一件看似显然的事：速度表一直指着$0$，车就一直没动。可速度是:term[导数]{id="math.calculus.derivative"}（derivative），导数只管一个时刻附近的情形。从「每一刻的速度都是零」，怎么推出「整段时间没有动」？

## 讲解

### 罗尔定理

竖直抛起一个球，再在原来的高度接住。出手和接住时一样高，中间总有一刻它到了最高点，那一刻速度是零。

::anchor{id="thm-rolle"}
**:term[罗尔定理]{id="math.calculus.rolle-theorem"}（Rolle's theorem）**　设$f$在$[a,b]$上:term[连续]{id="math.calculus.continuous"}（continuous），在$(a,b)$内:term[可导]{id="math.calculus.differentiable"}（differentiable），并且$f(a)=f(b)$，那么至少有一点$\xi\in(a,b)$，使$f'(\xi)=0$。

读法：曲线两端一样高，中间不断开，内部每一点都可导，就至少有一处:term[切线]{id="math.calculus.tangent-line"}（tangent line）是水平的。

道理：由:term[最值定理]{id="math.calculus.extreme-value-theorem"}（extreme value theorem），$f$在闭区间上取到最大值$M$和最小值$m$。分两种情形：

- ${M=m}$。这时$f$是常数，$(a,b)$内每一点的:term[导数]{id="math.calculus.derivative"}都是$0$。
- ${M>m}$。两端的值相等，不可能一端是$M$、另一端是$m$。所以最大值、最小值至少有一个在内部某点$\xi$取到。

第二种情形里，$\xi$附近的函数值都不超过$f(\xi)$，或者都不低于它。所以$\xi$是:term[极值点]{id="math.calculus.extremum-point"}（extremum point）。由:term[费马定理]{id="math.calculus.fermat-theorem"}（Fermat's theorem），${f'(\xi)=0}$。

三个条件，少了哪一个，结论都可能不成立：

- 内部有一点不可导。$|x|$在$[-1,1]$上两端一样高，在$0$处不可导，哪里都没有水平切线。
- 有一点不连续。在$[0,1)$上取${f(x)=x}$，再取${f(1)=0}$。两端的值都是$0$，可$f$在右端点断开，内部的导数处处是$1$。
- 两端不一样高。${f(x)=x}$在$[0,1]$上，导数处处是$1$。

### 拉格朗日中值定理

::anchor{id="thm-mean-value"}
**:term[拉格朗日中值定理]{id="math.calculus.mean-value-theorem"}（mean value theorem）**　设$f$在$[a,b]$上:term[连续]{id="math.calculus.continuous"}，在$(a,b)$内:term[可导]{id="math.calculus.differentiable"}，那么至少有一点$\xi\in(a,b)$，使$f'(\xi)=\frac{f(b)-f(a)}{b-a}$，即$f(b)-f(a)=f'(\xi)(b-a)$。

读法：从$a$到$b$的平均变化率，恰好等于中间某一点的瞬时变化率。在图像上，就是某一点的:term[切线]{id="math.calculus.tangent-line"}和两端连成的弦斜率相等。

道理：把弦「拉平」，再用:term[罗尔定理]{id="math.calculus.rolle-theorem"}。两端连成的弦是

$$
g(x)=f(a)+\frac{f(b)-f(a)}{b-a}(x-a).
$$

令${\varphi(x)=f(x)-g(x)}$。它在$[a,b]$上连续，在$(a,b)$内可导。曲线和弦在两端重合，所以${\varphi(a)=\varphi(b)=0}$。由罗尔定理，有$\xi\in(a,b)$使

$$
\varphi'(\xi)=f'(\xi)-\frac{f(b)-f(a)}{b-a}=0 .
$$

现在回答开头的第一个问题。把开过的路程看成时间的函数$s(t)$，它连续变化，它的:term[导数]{id="math.calculus.derivative"}就是速度表的读数。两小时里的平均变化率是$80$，所以中间至少有一刻，速度表恰好指着$80$。

边界情况：定理只说$\xi$存在，不说在哪里，也不说只有一个。几何图像里的例子就有两个。${f(a)=f(b)}$时弦是水平的，这条定理就成了罗尔定理。

写成增量的形式也常用。把两端记作$x_0$和$x_0+h$，$h$可正可负。中间那一点记作$x_0+\theta h$，就是

$$
f(x_0+h)-f(x_0)=f'(x_0+\theta h)\,h,\qquad 0<\theta<1 .
$$

[微分与线性近似](lesson:math.calculus.differentials)里的$\Delta y\approx f'(x_0)h$只是近似。这里把$x_0$处的导数换成中间某一点的导数，近似就成了等式。代价是不知道这一点在哪里。

### 两个推论

::anchor{id="thm-zero-derivative"}
**推论 1**　如果在区间$I$上处处有$f'(x)=0$，那么$f$在$I$上是常数。

::anchor{id="thm-same-derivative"}
**推论 2**　如果在区间$I$上处处有$f'(x)=g'(x)$，那么$f-g$在$I$上是常数，即$f(x)=g(x)+C$。

读法：在一个区间上，:term[导数]{id="math.calculus.derivative"}处处是零，函数就不变。导数处处相同的两个函数，只差一个常数。

道理：在$I$里任取${x_1<x_2}$。由:term[中值定理]{id="math.calculus.mean-value-theorem"}，

$$
f(x_2)-f(x_1)=f'(\xi)(x_2-x_1)=0 .
$$

所以$f$在任意两点的值都相等，这就是推论 1。对$f-g$用推论 1，就是推论 2。

这回答了开头的第二个问题。导数只管一点附近，中值定理把它和相隔一段的两点连了起来。速度表一直指着$0$，任意两个时刻的路程就都相等，车一直没动。以后求:term[原函数]{id="math.calculus.antiderivative"}（antiderivative），要靠推论 2。

边界情况：「区间」不能少。有一个函数，在原点没有定义，原点左边取 0，右边取 1。它在定义域上导数处处为零，却不是常数。定义域断成了两段，中值定理没法跨过原点用。

区间带端点时，端点处的导数按单侧算，见[导数的定义](lesson:math.calculus.derivative#def-one-sided-derivative)。在端点处:term[可导]{id="math.calculus.differentiable"}，就在端点处:term[连续]{id="math.calculus.continuous"}，上面的道理照样成立。

### 用中值定理证明不等式

要估计$f(b)-f(a)$，就把它写成$f'(\xi)(b-a)$。$\xi$在哪里不知道，也不要紧。只要知道:term[导数]{id="math.calculus.derivative"}在$(a,b)$上的范围，就能把这个差夹住。

特别地，设$f$在一个区间上:term[可导]{id="math.calculus.differentiable"}，处处有${|f'(x)|\le M}$。那么对区间里任意两点，

$$
|f(x_2)-f(x_1)|\le M|x_2-x_1| .
$$

读法：变化率有界，函数值就不会变得太快。下面两道例题都是这个思路。

## 几何图像

:::anim{component="function-plot"}
range: { x: [-2.5, 3], y: [-3, 5.5] }
functions:
  - expr: "0.5x^3 - 1.5x"
    label: |
      $y=\frac12x^3-\frac32x$
  - expr: "-1 + 1.125*(x + 2)"
    label: |
      两端$x=-2$、$x=2.5$连成的弦
  - expr: "0.5c^3 - 1.5c + (1.5c^2 - 1.5)*(x - c)"
    label: |
      $x=c$处的切线
points:
  - { x: "-2", y: "-1" }
  - { x: "2.5", y: "4.0625" }
  - { x: "c", y: "0.5c^3 - 1.5c" }
sliders:
  - name: c
    min: -2
    max: 2.5
    step: 0.02
    default: 0.4
    label: |
      切点的横坐标$c$
:::

橙色的弦连接曲线在${x=-2}$和${x=2.5}$处的两点，斜率是$1.125$。拖动$c$，让绿色:term[切线]{id="math.calculus.tangent-line"}和弦平行。在${c\approx-1.32}$和${c\approx1.32}$两处都能做到，所以满足:term[中值定理]{id="math.calculus.mean-value-theorem"}的$\xi$有两个。

## 例题

### 例 1　正弦的差不超过自变量的差

证明：对任意实数$a$、$b$，${|\sin b-\sin a|\le|b-a|}$。

**为什么想到这么做**：要比较的是函数值的差和自变量的差，正是:term[中值定理]{id="math.calculus.mean-value-theorem"}两边的东西。而${(\sin x)'=\cos x}$，它的绝对值不超过$1$。

**推导**：${a=b}$时两边都是$0$。${a\ne b}$时，$\sin x$在两点之间的闭区间上:term[连续]{id="math.calculus.continuous"}、:term[可导]{id="math.calculus.differentiable"}。由中值定理，有介于两点之间的$\xi$，使

$$
\sin b-\sin a=\cos\xi\,(b-a).
$$

两边取绝对值，${|\cos\xi|\le1}$，所以${|\sin b-\sin a|\le|b-a|}$。取${a=0}$，还得到${|\sin x|\le|x|}$。

这个不等式说的是，正弦最快也只和角度变得一样快。角度量错了 0.01 弧度，算出的正弦至多错 0.01。

### 例 2　对数的上下界

证明：${x>0}$时，${\frac x{1+x}<\ln(1+x)<x}$。

**为什么想到这么做**：1 的对数是 0，所以$\ln(1+x)$就是$\ln t$从 1 到$1+x$的增量。用:term[中值定理]{id="math.calculus.mean-value-theorem"}把它写成$\frac1\xi\cdot x$，再看$\frac1\xi$的范围。

**推导**：$\ln t$在$[1,1+x]$上:term[连续]{id="math.calculus.continuous"}、:term[可导]{id="math.calculus.differentiable"}，由中值定理，有$\xi\in(1,1+x)$，使

$$
\ln(1+x)-\ln1=\frac1\xi\cdot x .
$$

因为${1<\xi<1+x}$，所以${\frac1{1+x}<\frac1\xi<1}$。乘以正数$x$，就得到要证的不等式。

$x$小的时候，上下两个界靠得很近。取${x=0.05}$，不用查表就知道，$\ln1.05$在 0.0476 和 0.05 之间。

## 常见误区

- 「:term[中值定理]{id="math.calculus.mean-value-theorem"}里的$\xi$是区间的中点。」$x^3$在$[0,1]$上，弦的斜率是$1$。由${3\xi^2=1}$得${\xi\approx0.577}$，不是$0.5$。「中值」说的只是中间某个值。
- 「定义域上处处${f'(x)=0}$，$f$就是常数。」定义域要是一个区间。推论 2 后面那个断成两段的函数就是反例。
- 「两端一样高，中间总有水平:term[切线]{id="math.calculus.tangent-line"}。」:term[罗尔定理]{id="math.calculus.rolle-theorem"}还有另外两个条件。$|x|$在$[-1,1]$上两端一样高，却没有水平切线。
