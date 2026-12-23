---
id: math.calculus.local-extrema
title: |
  极值与费马定理
goal: |
  知道可导函数在极值点处的导数为零，会找出函数的驻点。
prerequisites: [math.calculus.derivative-rules]
minutes: 27
summary: |
  极值只和附近的点比；可导函数的极值点处导数为零，是驻点。
status: reviewed
---

## 这一节要回答的问题

把一个球竖直往上抛。它升到最高点的那一刻，速度是多少？

再看它落到硬地上，又弹起来。碰到地面的那一刻，它的位置最低。可就在这之前的一瞬，它冲得最快。一个是最高，一个是最低，为什么在高处慢到停住，在低处却最快？

反过来，一辆车的速度降到零的那一刻，它一定走到了最前面或者最后面吗？

## 讲解

### 极大值与极小值

${f(x)=x^3-3x}$的图像（见几何图像）在${x=-1}$处有一个「山顶」。那里的函数值是$2$，比附近的函数值都大。可$x$很大时，$f(x)$远比$2$大。

在${x=1}$处有一个「谷底」，那里的函数值是$-2$。山顶、谷底只和附近的点比，不和整个定义域比。

::anchor{id="def-local-extremum"}
设$f$在$x_0$处和它两侧附近都有定义。如果有$\delta>0$，使满足$|x-x_0|<\delta$的所有$x$都有$f(x)\le f(x_0)$，就说$f(x_0)$是$f$的:term[极大值]{id="math.calculus.local-maximum"}（local maximum），$x_0$是极大值点。把$\le$换成$\ge$，就是:term[极小值]{id="math.calculus.local-minimum"}（local minimum）和极小值点。极大值、极小值统称:term[极值]{id="math.calculus.local-extremum"}（local extremum），极大值点、极小值点统称:term[极值点]{id="math.calculus.extremum-point"}（extremum point）。

读法：在$x_0$两侧划出一小段，多短都行。只要这一段里没有比$f(x_0)$更大的值，$f(x_0)$就是极大值。没有更小的值，它就是极小值。

为什么这样定义：极值是局部的概念，只和$x_0$附近的点比。最大值、最小值要和整个定义域比。

所以极大值可以比极小值还小。例如$x+\frac1x$，它在$-1$处取极大值$-2$。它在$1$处取极小值$2$，反而更大。

边界情况有两种：

- 区间的端点只有一侧有定义，按这个定义不算极值点。
- 定义里用的是$\le$和$\ge$，附近有相等的值也可以。所以常数函数的每一点既是极大值点，又是极小值点。

### 费马定理

::anchor{id="thm-fermat"}
**:term[费马定理]{id="math.calculus.fermat-theorem"}（Fermat's theorem）**　如果$x_0$是$f$的:term[极值点]{id="math.calculus.extremum-point"}，并且$f$在$x_0$处:term[可导]{id="math.calculus.differentiable"}（differentiable），那么$f'(x_0)=0$。

读法：函数在山顶、谷底处只要可导，那里的:term[切线]{id="math.calculus.tangent-line"}（tangent line）就是水平的。

道理：设$x_0$是极大值点。先看右边。$h>0$且很小时，$f(x_0+h)$不大于$f(x_0)$，所以:term[差商]{id="math.calculus.difference-quotient"}（difference quotient）

$$
\frac{f(x_0+h)-f(x_0)}h\le0 .
$$

$h\to0^+$时，它的:term[极限]{id="math.calculus.limit"}（limit，lim）不会是正数。否则$h$很小时，差商离这个正数很近，自己也是正的。所以右导数不大于$0$。

再看左边。$h<0$时分子仍不大于$0$，分母却是负的，差商就不小于$0$。同理，左导数不小于$0$。

$f$在$x_0$处可导，左、右导数都等于$f'(x_0)$。这个数既不大于$0$，又不小于$0$，只能是$0$。极小值点同理。

两个条件缺一不可：

- 要可导。$|x|$在$0$处取:term[极小值]{id="math.calculus.local-minimum"}。可它在$0$处不可导，谈不上:term[导数]{id="math.calculus.derivative"}（derivative）为零。
- 要是极值点，$x_0$就得在定义域内部。看${f(x)=x}$，定义域取$[0,1]$。最大值在右端点取到，那里的导数却是$1$。端点不是极值点，定理管不到它。

### 驻点

::anchor{id="def-stationary-point"}
使$f'(x_0)=0$的点$x_0$叫作$f$的:term[驻点]{id="math.calculus.stationary-point"}（stationary point）。

为什么要起这个名字：在驻点，$f$的瞬时变化率是$0$，像运动的物体在那一刻停住。:term[费马定理]{id="math.calculus.fermat-theorem"}说，:term[可导函数]{id="math.calculus.differentiable"}的:term[极值点]{id="math.calculus.extremum-point"}都在驻点里。

边界情况：反过来不对。$x^3$在$0$处的:term[导数]{id="math.calculus.derivative"}是$0$。可它在$0$的左边为负、右边为正，所以$0$不是极值点。

现在回答开头的问题。把球心的高度看成时间的函数，它的导数就是向上的速度。球在空中时，这个函数处处可导。最高点是极大值点，由费马定理，那一刻的速度是$0$。

落地弹起时，先把碰撞看成一瞬间的事。碰撞前球向下冲，碰撞后球向上弹，高度曲线在这里是一个尖角。左、右导数不相等，高度在这一刻不可导，费马定理用不上。所以最低点的前后，球都可以很快。

真的球会先压扁一点，再弹开。把这极短的一段放大看，曲线的底是圆的，球心最低的那一刻，速度还是$0$。只是停住的时间太短，眼睛看不出来。

车的问题，答案是不一定。设$t$时刻车的位置是$t^3$，$t$从负变到正。${t=0}$时它的速度是$0$，前后却一直在往前走。这正是上面$x^3$的例子。

费马定理还给出了找极值点的办法。只需要在两类点里找：

- 驻点；
- 定义域内部$f$不可导的点。

定义域内部别的点上，$f$可导，导数又不为零。由费马定理，它们不可能是极值点。

找出这两类点以后，还要逐个判断是不是极值点。可以比较附近的函数值，例题就是这样做的。以后还可以看导数在两侧的正负，见[单调性与极值的判别](lesson:math.calculus.monotonicity)。

## 几何图像

:::anim{component="function-plot"}
range: { x: [-3, 3], y: [-4.5, 4.5] }
functions:
  - expr: "x^3 - 3x"
    label: |
      $y=x^3-3x$
  - expr: "a^3 - 3a + (3a^2 - 3)*(x - a)"
    label: |
      $x=a$处的切线
points:
  - { x: "a", y: "a^3 - 3a" }
sliders:
  - name: a
    min: -2.2
    max: 2.2
    step: 0.1
    default: -1.6
    label: |
      切点的横坐标$a$
:::

把$a$从左往右拖，看橙色的:term[切线]{id="math.calculus.tangent-line"}。它先向上倾斜，到${x=-1}$的山顶变成水平。过了山顶，它向下倾斜，到${x=1}$的谷底又变成水平。再往右，它重新向上倾斜。

两个水平的位置，就是${f'(x)=3x^2-3}$的两个零点，也就是两个:term[驻点]{id="math.calculus.stationary-point"}。这两处都是:term[极值]{id="math.calculus.local-extremum"}，却不是整条曲线的最高处和最低处。往右看，曲线后来升得比山顶还高。往左看，曲线又落到比谷底还低的地方。

## 例题

### 例 1　找驻点，再逐个判断

求${f(x)=x^4-2x^2}$的:term[驻点]{id="math.calculus.stationary-point"}，并判断哪些是:term[极值点]{id="math.calculus.extremum-point"}。

**为什么想到这么做**：$f$是多项式，处处:term[可导]{id="math.calculus.differentiable"}，所以极值点只能是驻点。先解${f'(x)=0}$，再拿驻点处的函数值和附近的比。

**推导**：求导并分解因式，

$$
f'(x)=4x^3-4x=4x(x-1)(x+1),
$$

所以驻点是$-1$、$0$、$1$。

先看$-1$和$1$，那里的函数值都是$-1$。配方得

$$
f(x)+1=(x^2-1)^2\ge0 .
$$

所以处处${f(x)\ge-1}$。$-1$和$1$都是极小值点，而且是最小值点。

再看$0$，${f(0)=0}$。${0<|x|<\sqrt2}$时，${f(x)=x^2(x^2-2)<0}$。所以$0$是极大值点，:term[极大值]{id="math.calculus.local-maximum"}是$0$。

曲线像字母 W：左右两个谷底一样低，中间夹着一个山顶。三个驻点这里都是极值点。这是逐个比较函数值得来的，光知道导数为零，还下不了这个结论。

### 例 2　不可导的点也可能是极值点

求${f(x)=|x|(x-2)}$的:term[极值点]{id="math.calculus.extremum-point"}。

**为什么想到这么做**：$|x|$在$0$处不:term[可导]{id="math.calculus.differentiable"}，$f$在那里可能也不可导。所以候选点除了:term[驻点]{id="math.calculus.stationary-point"}，还有$0$。去掉绝对值，分两段求导。

**推导**：去掉绝对值，

$$
f(x)=\begin{cases}x^2-2x,&x\ge0,\\-x^2+2x,&x<0.\end{cases}
$$

- ${x>0}$时${f'(x)=2x-2}$，驻点是$1$。
- ${x<0}$时${f'(x)=2-2x>0}$，没有驻点。
- 在$0$处，左导数是$2$，右导数是$-2$，所以不可导。

候选点只有$0$和$1$。先看$0$，${f(0)=0}$。${0<|x|<2}$时，因子$|x|$为正，$x-2$为负。所以附近的函数值都是负的，$0$是极大值点，极大值是$0$。

再看$1$，${f(1)=-1}$。${x\ge0}$时，

$$
f(x)-f(1)=x^2-2x+1=(x-1)^2\ge0 .
$$

所以$1$是极小值点，:term[极小值]{id="math.calculus.local-minimum"}是$-1$。

两个极值点来路不同：$1$是驻点，$0$是尖角。只解${f'(x)=0}$，就会漏掉$0$。

## 常见误区

- 「:term[导数]{id="math.calculus.derivative"}为零的点就是:term[极值点]{id="math.calculus.extremum-point"}。」$x^3$在$0$处导数为零，可$0$不是极值点。
- 「极值点处的导数一定为零。」$|x|$在$0$处取:term[极小值]{id="math.calculus.local-minimum"}，可它在$0$处不:term[可导]{id="math.calculus.differentiable"}。:term[费马定理]{id="math.calculus.fermat-theorem"}要求可导。
- 「:term[极大值]{id="math.calculus.local-maximum"}一定比极小值大。」$x+\frac1x$的极大值是$-2$，比极小值$2$小。
