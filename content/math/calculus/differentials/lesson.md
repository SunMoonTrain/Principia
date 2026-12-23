---
id: math.calculus.differentials
title: |
  微分与线性近似
goal: |
  会写出函数的微分$\dd y=f'(x)\dd x$，并用它做线性近似和误差估计。
prerequisites: [math.calculus.derivative, math.calculus.special-limits]
minutes: 27
summary: |
  在一点附近用切线代替曲线：$\dd y=f'(x)\dd x$，用来近似和估误差。
status: reviewed
---

## 这一节要回答的问题

$\sqrt{4.1}$不好心算，可${\sqrt4=2}$一眼就知道，两个数又离得很近。能不能只用${x=4}$处的信息，口算出$\sqrt{4.1}$的前几位？

量一块正方形瓷砖的边长，误差只有$0.5\%$。用它算出的面积，误差也是$0.5\%$吗？

这两个问题问的是同一件事：自变量变一点点，函数值大约变多少。

## 讲解

### 线性近似

曲线$y=\sqrt x$在${x=4}$处的:term[切线]{id="math.calculus.tangent-line"}（tangent line）是$y=\frac x4+1$，[导数的定义](lesson:math.calculus.derivative)例 1 里算过。$x$靠近$4$时，曲线和切线贴得很紧，可以用切线上的值代替曲线上的值：

$$
\sqrt{4.1}\approx\frac{4.1}4+1=2.025 .
$$

准确的值是$2.02484\cdots$，只差约$0.00015$。离得远就不行了：${\sqrt9=3}$，切线给的却是$3.25$。

::anchor{id="def-linear-approximation"}
设$f$在$a$处:term[可导]{id="math.calculus.differentiable"}（differentiable）。函数$L(x)=f(a)+f'(a)(x-a)$叫作$f$在$a$处的:term[线性近似]{id="math.calculus.linear-approximation"}（linear approximation），它的图像就是曲线在$(a,f(a))$处的切线。$x$靠近$a$时，用$L(x)$作为$f(x)$的近似值。

读法：在$a$附近，把曲线当成它的切线来算。

为什么这样定义：${x\to a}$时，误差$f(x)-L(x)$不但趋于零，和$x-a$相比也趋于零。把它除以$x-a$，得

$$
\frac{f(x)-L(x)}{x-a}=\frac{f(x)-f(a)}{x-a}-f'(a).
$$

由:term[导数]{id="math.calculus.derivative"}（derivative）的定义，${x\to a}$时右边趋于$0$。

拿上面的$\sqrt x$来看。${x=4.1}$时误差约是$0.00015$。${x=4.01}$时只有约$0.0000016$。离切点的距离变成$\frac1{10}$，误差变成了约$\frac1{100}$。

过$(a,f(a))$、斜率是别的数$k$的直线，做不到这一点。这时误差和$x-a$之比趋于$f'(a)-k$，它不是$0$。

边界情况：$f$在$a$处不可导时，没有线性近似。比如$|x|$在$0$处的图像，是两条方向不同的射线。

任取一条过原点的直线$y=kx$，看误差和$x$之比。在原点右侧它是$1-k$，在左侧它是$-1-k$。这两个数不可能都是$0$，总有一侧的误差不够小。

在$0$处做线性近似，要用函数在$0$处的导数。有几个正是[两个重要极限](lesson:math.calculus.special-limits)里求过的:term[极限]{id="math.calculus.limit"}（limit，lim）。

比如$\sin x$在$0$处的:term[差商]{id="math.calculus.difference-quotient"}（difference quotient）是$\frac{\sin h}{h}$。由:term[第一个重要极限]{id="math.calculus.first-special-limit"}（limit of $\frac{\sin x}{x}$），它趋于$1$。所以$\sin x$在$0$处的线性近似就是$x$。

同样，下面三个差商也都趋于$1$：

$$
\frac{\tan h}h,\qquad\frac{e^h-1}h,\qquad\frac{\ln(1+h)}h .
$$

$(1+x)^n$、$\sqrt{1+x}$、$\frac1{1+x}$也不用重新算。$x^n$、$\sqrt x$、$\frac1x$的导数，[导数的定义](lesson:math.calculus.derivative)里都求过。后三个函数在$1$处的差商，正是前三个在$0$处的差商。

于是得到$0$附近常用的几个近似，其中$x$用弧度，$n$是正整数：

$$
\begin{gathered}
\sin x\approx x,\qquad \tan x\approx x,\qquad e^x\approx1+x,\qquad \ln(1+x)\approx x,\\
(1+x)^n\approx1+nx,\qquad \sqrt{1+x}\approx1+\frac x2,\qquad \frac1{1+x}\approx1-x.
\end{gathered}
$$

拿第二行第一个式子来说：价格每年涨$2\%$，连涨三年，一共大约涨$6\%$。准确的数是$6.12\%$，差得很少。

### 微分

$y=x^2$在${x=3}$处，自变量的增量（increment）是$\Delta x$时，函数的增量是

$$
\Delta y=(3+\Delta x)^2-9=6\Delta x+(\Delta x)^2.
$$

第一项和$\Delta x$成正比，第二项在$\Delta x$很小时小得多。${\Delta x=0.01}$时，两项是$0.06$和$0.0001$。把和$\Delta x$成正比的那一项单独拿出来，就得到下面的定义。

::anchor{id="def-differential"}
设$f$在$x$处:term[可导]{id="math.calculus.differentiable"}，自变量的增量是$\Delta x$。$f'(x)\Delta x$叫作函数$y=f(x)$在$x$处的:term[微分]{id="math.calculus.differential"}（differential），记作$\dd y$或$\dd f$，即$\dd y=f'(x)\Delta x$。函数$y=x$的微分是$\dd x=1\cdot\Delta x$，即自变量的微分就是它的增量，所以微分也写成$\dd y=f'(x)\dd x$。

读法：自变量走一小步$\dd x$，函数值照这一点的变化率该变多少，就是$\dd y$。

为什么这样定义：在$(x,f(x))$处的:term[切线]{id="math.calculus.tangent-line"}上，横坐标增加$\Delta x$，纵坐标正好增加$f'(x)\Delta x$。所以$\dd y$是沿切线走的增量，$\Delta y$是沿曲线走的增量（见几何图像）。

两者之差$\Delta y-\dd y$就是:term[线性近似]{id="math.calculus.linear-approximation"}的误差，和$\Delta x$相比趋于$0$。$\dd y$和$\Delta x$成正比，好算。自变量只变一点点时，就用它代替$\Delta y$。

有了微分，$\dv yx$里的$\dd y$、$\dd x$各有了自己的意思。这和它原来的意思合不合得上，见第 7 题。

边界情况：$\dd y$由$x$和$\dd x$两个量决定，两个都给定了，它才是一个数。${f'(x)=0}$时$\dd y$是零，$\Delta y$却一般不是零。比如$y=x^2$在${x=0}$处，${\Delta y=(\Delta x)^2}$。

常数倍、和差的微分，可以直接从:term[差商]{id="math.calculus.difference-quotient"}看出来。$cf$的差商是$f$的差商的$c$倍。$f\pm g$的差商，是两个差商的和或差。由:term[极限的四则运算法则]{id="math.calculus.limit-laws"}（limit laws），

$$
\dd(cf)=c\,\dd f,\qquad\dd(f\pm g)=\dd f\pm\dd g .
$$

比如半径是$r$的球，体积的微分是

$$
\dd\Bigl(\frac43\pi r^3\Bigr)=\frac43\pi\cdot3r^2\dd r=4\pi r^2\dd r .
$$

### 用微分估计误差

::anchor{id="def-error"}
设$f$在$x$处:term[可导]{id="math.calculus.differentiable"}，测量$x$时有误差$\Delta x$，算出的$y=f(x)$跟着有误差$\Delta y$。$|\Delta y|$叫作$y$的绝对误差（absolute error）。$y\ne0$时，$\bigl|\frac{\Delta y}{y}\bigr|$叫作相对误差（relative error）。$\Delta x$很小时，用:term[微分]{id="math.calculus.differential"}估计它们：$|\Delta y|\approx|f'(x)|\,|\Delta x|$，$\bigl|\frac{\Delta y}{y}\bigr|\approx\bigl|\frac{f'(x)}{f(x)}\bigr|\,|\Delta x|$。

读法：量$x$时差了一点，算出的$y$大约差它的$|f'(x)|$倍。

为什么要分两种：绝对误差说差了多少，相对误差说差了百分之几。比较大小不同的量时，后者更有用。差 1 厘米，对一间屋子的长不算什么，对一支铅笔的长就很多了。

$y=x^n$时（$n$是正整数，${x\ne0}$），

$$
\frac{\dd y}{y}=\frac{nx^{n-1}\dd x}{x^n}=n\,\frac{\dd x}{x}.
$$

所以算出的$y$，相对误差大约是$x$的$n$倍。$x$本身多大，没有关系。

边界情况：在${f'(x)=0}$的地方，微分给出的估计是$0$。真正的误差来自被略去的那一部分，像上面的$(\Delta x)^2$，要另算。

## 几何图像

![一条向上弯的曲线 y = f(x)，上面有两点 P 和 Q，横坐标相差 Δx。过 P 画了切线，从 P 向右画一条水平虚线，下面标着 Δx = dx。在 Q 的正下方，从水平虚线向上到切线的一段标着 dy，再往上到 Q 的一段标着 Δy − dy；右边的竖括号把这两段合起来，标着 Δy。](differential.svg)

从$P$往右走$\Delta x$。沿:term[切线]{id="math.calculus.tangent-line"}升高$\dd y$，沿曲线升高$\Delta y$。中间那一小段$\Delta y-\dd y$，就是:term[线性近似]{id="math.calculus.linear-approximation"}的误差。$Q$向$P$靠拢时，这一段比$\Delta x$缩得更快，曲线和切线越来越难分开。

## 例题

### 例 1　球的体积变了多少

钢球外面均匀包上一层塑料，厚$0.1\,\mathrm{cm}$，半径从$10\,\mathrm{cm}$增加到$10.1\,\mathrm{cm}$。用:term[微分]{id="math.calculus.differential"}估计体积增加了多少，也就是用了多少塑料，并和真实的增量比较。

**为什么想到这么做**：半径只变了$1\%$。体积的增量$\Delta V$可以用微分${\dd V=V'(r)\dd r}$代替，只要做一次乘法，不用算$10.1^3$。

**推导**：${V=\frac43\pi r^3}$，所以

$$
\dd V=4\pi r^2\dd r=4\pi\cdot100\cdot0.1=40\pi\approx125.7\,\mathrm{cm}^3.
$$

真实的增量是

$$
\Delta V=\frac43\pi(10.1^3-10^3)=\frac43\pi\cdot30.301\approx126.9\,\mathrm{cm}^3.
$$

两者只差约$1\%$。差出来的部分，来自$(\Delta r)^2$和$(\Delta r)^3$的项：

$$
\Delta V=4\pi r^2\Delta r+4\pi r(\Delta r)^2+\frac43\pi(\Delta r)^3.
$$

$4\pi r^2$正是球的表面积。所以这个估计说的是：薄薄一层的体积，约等于表面积乘以厚度。真实的体积稍大一点，因为这一层越往外，面积越大。

### 例 2　边长的误差传到面积

接开头的问题。一块正方形瓷砖的边长量得$10\,\mathrm{cm}$，误差不超过$0.05\,\mathrm{cm}$。估计面积的绝对误差和相对误差。

**为什么想到这么做**：面积是${A=x^2}$，边长的误差很小，可以用${\dd A=2x\,\dd x}$估计$\Delta A$。相对误差可以直接用$y=x^n$的结论。

**推导**：绝对误差最多约是${2\cdot10\cdot0.05=1\,\mathrm{cm}^2}$。面积是$100\,\mathrm{cm}^2$，所以相对误差最多约是$1\%$。

边长的相对误差是$0.5\%$，面积的是它的$2$倍，和${n=2}$的结论一致。真实的误差最多是${10.05^2-100=1.0025\,\mathrm{cm}^2}$，和估计只差$0.0025\,\mathrm{cm}^2$。

所以开头那个问题的答案是「不是」：边长差$0.5\%$，面积大约差$1\%$。长和宽用的是同一个边长，同一个误差算了两遍。

## 常见误区

- 「$\dd y$就是$\Delta y$。」$\dd y$是沿:term[切线]{id="math.calculus.tangent-line"}的增量，$\Delta y$是沿曲线的增量。例 1 里两者就差了约$1\%$。
- 「$\sin x\approx x$里的$x$用角度也行。」${\sin1^\circ\approx0.01745}$，不是$1$。角度要先化成弧度，${1^\circ=\frac{\pi}{180}}$。
- 「函数在$a$处:term[连续]{id="math.calculus.continuous"}（continuous），就能在$a$处做:term[线性近似]{id="math.calculus.linear-approximation"}。」$|x|$在$0$处连续，可没有线性近似。要的是:term[可导]{id="math.calculus.differentiable"}。
