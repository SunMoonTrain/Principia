---
id: math.calculus.optimization
title: |
  最值问题
goal: |
  会求闭区间上连续函数的最大值和最小值，并把实际问题化成求最值。
prerequisites: [math.calculus.monotonicity, math.calculus.chain-rule]
minutes: 25
summary: |
  区间上可导函数的最值点是端点或驻点，唯一驻点若取极值即最值。
status: reviewed
---

## 这一节要回答的问题

一张边长$30\,\mathrm{cm}$的正方形纸板，四个角各剪去一个同样大小的小正方形，折成无盖的盒子。剪得越少，留下的纸越多，盒子的容积是不是越大？剪去的小正方形边长取多少，容积最大？

这里的「最大」，是和所有可能的取法比，不是只和附近比的:term[极大值]{id="math.calculus.local-maximum"}（local maximum）。怎样确定找到的就是最大的？

## 讲解

### 闭区间上的最值

闭区间上的:term[连续函数]{id="math.calculus.continuous"}（continuous function）一定取得到最大值和最小值。这就是:term[最值定理]{id="math.calculus.extreme-value-theorem"}（extreme value theorem，见[闭区间上连续函数的性质](lesson:math.calculus.closed-interval-properties#thm-extreme-value)）。可它没说在哪里取到。下面的定理把范围缩到三类点。

::anchor{id="thm-closed-interval-extrema"}
**定理**　设$f$在$[a,b]$上连续，在$(a,b)$内除有限个点外都:term[可导]{id="math.calculus.differentiable"}（differentiable）。那么$f$在$[a,b]$上的最大值和最小值，就是它在三类点处的值里最大的和最小的：端点$a$、$b$，$(a,b)$内的:term[驻点]{id="math.calculus.stationary-point"}（stationary point），$(a,b)$内不可导的点。

读法：找闭区间上的最高处和最低处，只要查两头、:term[切线]{id="math.calculus.tangent-line"}（tangent line）水平的地方、不可导的地方。别处一概不用看。

道理：由最值定理，最大值取得到。看取到它的那一点：

- 它可能就是端点。
- 它在$(a,b)$内时，附近的函数值都不比它大，所以它是:term[极值点]{id="math.calculus.extremum-point"}（extremum point）。由:term[费马定理]{id="math.calculus.fermat-theorem"}（Fermat's theorem，见[极值与费马定理](lesson:math.calculus.local-extrema#thm-fermat)），它要么是驻点，要么是不可导的点。

最小值点同理。所以只要在这三类点里比较。

为什么这样做：候选点通常只有有限几个，算出函数值比一比就行。驻点是极大还是极小，用不着逐个判断（例 1）。

边界情况：闭区间和连续，少了一个，最值就可能不存在。

- 不是闭区间。$x$在$(0,1)$上既没有最大值，也没有最小值。函数值能任意接近$1$，就是取不到$1$。
- 不连续。把$[0,1]$上的函数$x$改动一点：它在右端点处改取$0$，在别处不变。函数值仍能任意接近$1$，却没有哪一点取到$1$，所以没有最大值。

### 区间上唯一的驻点

实际问题的定义域常常是开区间。开头的盒子，剪去的边长$x$只能在$(0,15)$里取。取$0$或$15$，就折不成盒子。这时:term[最值定理]{id="math.calculus.extreme-value-theorem"}不能直接用，可以用下面的定理。

::anchor{id="thm-single-extremum"}
**定理**　设$f$在区间$I$上:term[可导]{id="math.calculus.differentiable"}，并且在$I$内只有一个:term[驻点]{id="math.calculus.stationary-point"}$x_0$。如果$x_0$是极大值点，那么$f(x_0)$是$f$在$I$上的最大值；如果$x_0$是极小值点，那么$f(x_0)$是最小值。

读法：一条处处有切线的曲线，整段只有一处切线水平。这一处要是山顶，它就是全段最高的地方。要是谷底，它就是最低的地方。

道理：设$x_0$是极大值点。分三步：

1. $f'$在$x_0$左边不变号。它在那里没有零点。:term[导函数]{id="math.calculus.derivative-function"}（derivative function）又有介值性（intermediate value property，见[极值与费马定理](lesson:math.calculus.local-extrema)第 5 题），要变号就得经过$0$。右边同理。
2. 左边只能是${f'>0}$。如果是${f'<0}$，$f$在左边就严格递减，左边附近的值都比$f(x_0)$大。这和$x_0$是极大值点矛盾。同理，右边只能是${f'<0}$。
3. 所以$f$在$x_0$左边严格递增，在右边严格递减。$f(x_0)$比$I$上别的值都大。

$x_0$是极小值点时，对$-f$用上面的结论。

边界情况：「只有一个」不能少。$2x^3-3x^2$在$\R$上有两个驻点。其中$0$是极大值点，那里的值是$0$。可它在$2$处的值是$4$，比$0$大。

$x$再增大，它要多大有多大，在$\R$上没有最大值。

解实际问题，可以照这几步走：

1. 选一个量作自变量，把要求最值的量写成它的函数。
2. 写出定义域。
3. 求驻点和不可导的点。
4. 说明找到的确实是最值。定义域是闭区间时，比较候选点处的值。只有一个驻点时，可以用上面的定理（例 2）。

## 几何图像

:::anim{component="function-plot"}
range: { x: [-0.3, 4.8], y: [-1, 11] }
functions:
  - expr: "x^3 - 6x^2 + 9x + 0*sqrt(x*(b - x))"
    label: |
      $y=x^3-6x^2+9x$，$0\le x\le b$
  - expr: "max(min(b, 1)^3 - 6*min(b, 1)^2 + 9*min(b, 1), b^3 - 6b^2 + 9b)"
    label: |
      这一段上的最大值
points:
  - { x: "b", y: "b^3 - 6b^2 + 9b" }
sliders:
  - name: b
    min: 0.5
    max: 4.5
    step: 0.05
    default: 2
    label: |
      右端点$b$
:::

蓝色是${f(x)=x^3-6x^2+9x}$在$[0,b]$上的一段，橙色水平线是它在这一段上的最大值。拖动$b$，看最大值在哪里取到：

- ${b\le1}$时，在右端点。
- ${1<b<4}$时，在${x=1}$处，它是:term[极大值]{id="math.calculus.local-maximum"}$4$。
- ${b=4}$时，右端点的值也是$4$，两处一样高。
- ${b>4}$时，右端点的值超过$4$，最大值又回到右端点。

最小值一直是左端点处的$0$。${b\ge3}$时，:term[驻点]{id="math.calculus.stationary-point"}$3$处也取到它。

## 例题

### 例 1　端点、驻点和不可导点

求${f(x)=x|x-3|}$在$[0,4]$上的最大值和最小值。

**为什么想到这么做**：$f$在闭区间上:term[连续]{id="math.calculus.continuous"}，可以比较三类点处的值。先找$(0,4)$内的:term[驻点]{id="math.calculus.stationary-point"}和不可导的点，再和两个端点放在一起。$|x-3|$的图像在${x=3}$处有尖角，那里要单独看。

**推导**：去掉绝对值，分两段求导。

- ${0\le x<3}$时，${f(x)=3x-x^2}$，${f'(x)=3-2x}$。驻点是$\frac32$。
- ${3<x\le4}$时，${f(x)=x^2-3x}$，${f'(x)=2x-3}$。它是正数，没有驻点。
- 在$3$处，左导数（left derivative）是$-3$，右导数（right derivative）是$3$，不可导。

候选点一共四个，比较它们的值：

| $x$ | $0$ | $\frac32$ | $3$ | $4$ |
| --- | --- | --- | --- | --- |
| 哪一类 | 端点 | 驻点 | 不可导 | 端点 |
| $f(x)$ | $0$ | $\frac94$ | $0$ | $4$ |

最大值是$4$，在端点$4$处取到。最小值是$0$，在端点$0$和不可导的点$3$处取到。

唯一的驻点两样都没有占到。$\frac94$只是:term[极大值]{id="math.calculus.local-maximum"}，曲线后来升得比它还高。只解${f'(x)=0}$，这道题就全错了。

### 例 2　盒子的最大容积

解开头的问题。

**为什么想到这么做**：设剪去的边长是$x\,\mathrm{cm}$，容积就是$x$的函数，定义域是开区间$(0,15)$。如果:term[驻点]{id="math.calculus.stationary-point"}只有一个，就能用唯一驻点的那条定理。

**推导**：盒底的边长是$30-2x$，高是$x$，所以容积是

$$
V(x)=x(30-2x)^2,\qquad 0<x<15.
$$

由:term[乘积法则]{id="math.calculus.product-rule"}（product rule）和:term[链式法则]{id="math.calculus.chain-rule"}（chain rule），

$$
\begin{aligned}
V'(x)&=(30-2x)^2-4x(30-2x)\\
&=(30-2x)(30-6x).
\end{aligned}
$$

在$(0,15)$内，第一个因子为正，驻点只有${x=5}$。它左边${V'>0}$，右边${V'<0}$，所以$5$是极大值点。由唯一驻点的定理，最大值是

$$
V(5)=5\times20^2=2000 .
$$

所以剪去边长$5\,\mathrm{cm}$的小正方形，容积最大，是$2000\,\mathrm{cm^3}$。

剪得少，并不好。只剪去$1\,\mathrm{cm}$，留下的纸多，盒子却只有$1\,\mathrm{cm}$深，容积是$784\,\mathrm{cm^3}$。剪去$10\,\mathrm{cm}$，盒子够深，底又太小，容积是$1000\,\mathrm{cm^3}$。最好的取法在中间，剪去的边长正好是纸板边长的$\frac16$。

## 常见误区

- 「:term[极大值]{id="math.calculus.local-maximum"}就是最大值。」极大值只和附近比。例 1 的$\frac94$是极大值，最大值却是端点处的$4$。
- 「最值只能在:term[驻点]{id="math.calculus.stationary-point"}取到。」看$|x|$在$[-1,2]$上，它没有驻点。最小值$0$在不可导的点$0$处取到，最大值$2$在端点处取到。
- 「实际问题里，求出驻点就是答案。」还要说明它确实是最值。驻点可能有几个，最值也可能在端点。
