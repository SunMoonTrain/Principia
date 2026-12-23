---
id: math.vector-calculus.gradient
title: |
  方向导数与梯度
goal: |
  会求方向导数和梯度，并说明梯度指向函数增长最快的方向、垂直于等值线。
prerequisites: [math.vector-calculus.multivariable-chain-rule, math.linear-algebra.dot-product]
minutes: 27
summary: |
  梯度指向函数增长最快的方向，长度是最大变化率，垂直于等值线。
status: reviewed
---

## 这一节要回答的问题

你站在一面平滑的山坡上。朝正东迈步，水平方向每走 1 米升高 0.3 米。朝正北迈步，每走 1 米升高 0.4 米。改朝东北走，每走 1 米升高多少，是 0.3 和 0.4 之间的某个数吗？

朝哪个方向最陡，朝哪个方向走既不升也不降？已经知道的只有朝东、朝北这两个:term[偏导数]{id="math.vector-calculus.partial-derivative"}（partial derivative），够不够算出别的方向？

## 讲解

### 方向导数

取$x$轴指向正东、$y$轴指向正北，海拔是${z=f(x,y)}$。朝东、朝北的坡度就是两个:term[偏导数]{id="math.vector-calculus.partial-derivative"}。别的方向的坡度，也照同样的办法定义。

::anchor{id="def-directional-derivative"}
设$f$在$(a,b)$附近有定义，${\vb u=(u_1,u_2)}$是单位向量（unit vector）。如果极限$\lim_{t\to0}\frac{f(a+tu_1,b+tu_2)-f(a,b)}{t}$存在，就把它叫作$f$在$(a,b)$处沿$\vb u$的:term[方向导数]{id="math.vector-calculus.directional-derivative"}（directional derivative），记作$D_{\vb u}f(a,b)$。

读法：从$(a,b)$朝$\vb u$的方向迈步，在这一刻，每走单位距离函数变化多少。三元、$n$元函数也同样定义。

为什么这样定义：$(a+tu_1,b+tu_2)$是沿$\vb u$走了距离$|t|$的点。过$(a,b)$、沿$\vb u$立一个竖直平面，它把函数的图像截成一条曲线。方向导数就是这条曲线在这一点的斜率。沿两条坐标轴的正方向，它就是$f_x$、$f_y$。

边界情况：$\vb u$要取单位向量，否则$t$就不再是走过的距离。方向反过来，方向导数变号，即${D_{-\vb u}f=-D_{\vb u}f}$。

### 梯度

::anchor{id="def-gradient"}
$f$在$(a,b)$处两个:term[偏导数]{id="math.vector-calculus.partial-derivative"}都存在时，向量${\nabla f(a,b)=\bigl(f_x(a,b),f_y(a,b)\bigr)}$叫作$f$在$(a,b)$处的:term[梯度]{id="math.vector-calculus.gradient"}（gradient），也记作$\operatorname{grad}f$，$\nabla$读作 nabla。$n$元函数的梯度是$\nabla f=\Bigl(\pdv{f}{x_1},\dots,\pdv{f}{x_n}\Bigr)$。

读法：把沿各个坐标方向的变化率排成一个向量。$f$是海拔时，它是平铺在地图上的一支箭头，不是贴着山坡向上翘的。开头那面山坡上，脚下这一点的梯度是$(0.3,0.4)$。

为什么排成向量：它和一个方向做一次点积（dot product），就得到沿这个方向的变化率。下面的定理说的就是这件事。

::anchor{id="thm-directional-gradient"}
**:term[方向导数]{id="math.vector-calculus.directional-derivative"}和梯度**　设$f$在$(a,b)$处:term[可微]{id="math.vector-calculus.differentiable"}（differentiable），则沿任意单位向量$\vb u$的方向导数都存在，并且${D_{\vb u}f(a,b)=\nabla f(a,b)\cdot\vb u}$。更一般地，沿可导的曲线$\vb r(t)$，只要$f$在曲线经过的点处可微，就有$\dv{}{t}f\bigl(\vb r(t)\bigr)=\nabla f\bigl(\vb r(t)\bigr)\cdot\vb r'(t)$。

:::proof
**证明思路**：令${\vb r(t)=(a+tu_1,b+tu_2)}$，它在${t=0}$时过$(a,b)$。它的速度是$\vb u$。由:term[链式法则]{id="math.vector-calculus.chain-rule"}（chain rule），

$$
\dv{}{t}f\bigl(\vb r(t)\bigr)\Big|_{t=0}=f_xu_1+f_yu_2=\nabla f\cdot\vb u .
$$

照定义，左边就是方向导数。沿一般的曲线，链式法则给出$f_xx'+f_yy'$，写成点积的样子就是$\nabla f\cdot\vb r'$。
:::

读法：想知道沿哪个方向的变化率，就拿梯度和那个方向的单位向量点乘。函数可微时，两个坐标方向的变化率已经定下了所有方向的。

现在可以回答开头的问题了。平滑的山坡，就是说$f$在脚下这一点可微。东北方向的单位向量是$\bigl(\frac1{\sqrt2},\frac1{\sqrt2}\bigr)$，所以方向导数是

$$
0.3\cdot\frac1{\sqrt2}+0.4\cdot\frac1{\sqrt2}=\frac{0.7}{\sqrt2}\approx0.495 .
$$

每走 1 米升高约 0.495 米，比朝东、朝北都陡。朝东北走 1 米，等于向东、向北各走了约 0.71 米。两份升高要加起来，不是取平均。

沿一条曲线走，函数的变化率只看这一刻的位置和速度$\vb r'(t)$。曲线以前、以后怎么走，都不影响它。:term[全微分]{id="math.vector-calculus.total-differential"}（total differential）也可以写成${\dd f=\nabla f\cdot\dd\vb r}$，其中${\dd\vb r=(\dd x,\dd y)}$是位移。

### 梯度的方向

::anchor{id="thm-gradient-direction"}
**:term[梯度]{id="math.vector-calculus.gradient"}的方向**　设$f$在$(a,b)$处:term[可微]{id="math.vector-calculus.differentiable"}，${\nabla f(a,b)\ne\vb 0}$。(1) 沿$\nabla f$的方向，:term[方向导数]{id="math.vector-calculus.directional-derivative"}最大，等于$|\nabla f|$；沿$-\nabla f$最小，等于$-|\nabla f|$；沿和$\nabla f$垂直的方向为$0$。(2) $\nabla f(a,b)$垂直于过$(a,b)$的:term[等值线]{id="math.vector-calculus.level-curve"}（level curve）：沿等值线走的任何可导曲线，在$(a,b)$处的速度都和$\nabla f(a,b)$垂直；$\nabla f$指向$f$增大的一侧。

:::proof
**证明思路**：(1) 设$\vb u$和$\nabla f$的夹角为$\theta$。由[点积、长度与夹角](lesson:math.linear-algebra.dot-product#thm-dot-angle)，${D_{\vb u}f=|\nabla f||\vb u|\cos\theta=|\nabla f|\cos\theta}$。它在${\theta=0}$时最大，在${\theta=\pi}$时最小。${\theta=\frac\pi2}$时它是零。

(2) 设$\vb r(t)$是沿等值线${f=c}$走的可导曲线，${\vb r(0)=(a,b)}$。函数值一路不变，对${f\bigl(\vb r(t)\bigr)=c}$求导得${\nabla f\cdot\vb r'(0)=0}$。沿$\nabla f$走，方向导数是正数$|\nabla f|$，所以$f$增大。
:::

读法：在山坡上，梯度指着最陡的上坡方向，背对它是最陡的下坡。横着走，也就是沿等高线（contour line）走，这一刻既不升也不降。

开头那面山坡的梯度长${\sqrt{0.3^2+0.4^2}=0.5}$，所以朝最陡的方向，每走 1 米升高 0.5 米。这个方向是$(0.6,0.8)$，即正北偏东约$37^\circ$。东北方向和它只差约$8^\circ$，所以几乎一样陡。沿$(0.8,-0.6)$或$(-0.8,0.6)$走，坡度是零。

等值线上走得出这样的可导曲线吗？设$f$的:term[偏导数]{id="math.vector-calculus.partial-derivative"}在$(a,b)$附近:term[连续]{id="math.vector-calculus.continuous"}（continuous），${\nabla f(a,b)\ne\vb0}$。这时过这一点的等值线，在附近确实是一条:term[光滑曲线]{id="math.vector-calculus.smooth-curve"}（smooth curve）。这要用到[反函数定理与隐函数定理](lesson:math.vector-calculus.inverse-implicit)，这里不证。

:term[三元函数]{id="math.vector-calculus.multivariable-function"}（function of three variables）也一样，$\nabla F$垂直于$F$的:term[等值面]{id="math.vector-calculus.level-surface"}（level surface）。设$F$的偏导数在点$P$附近连续，${\nabla F(P)\ne\vb0}$。等值面${F=c}$在$P$处的:term[切平面]{id="math.vector-calculus.tangent-plane"}（tangent plane）就是${\nabla F(P)\cdot(\vb x-P)=0}$（例 2）。

边界情况：梯度为零的点，就是各个一阶偏导数（first-order partial derivative）都为零的:term[驻点]{id="math.vector-calculus.stationary-point"}（stationary point）。$f$在那里可微时，沿每个方向的方向导数都是$0$，也就没有最陡的方向。那附近可能是碗底、山顶或马鞍。通常要看:term[二阶偏导数]{id="math.vector-calculus.second-partial-derivative"}（second-order partial derivative）才分得清，见[多元泰勒公式与黑塞矩阵](lesson:math.vector-calculus.taylor-multivariable)。

## 几何图像

![原点在中间的坐标系里画着四个灰色的同心椭圆，是等值线 x² + 2y² = c，c = 1、2、3、4，从里往外。c = 2 的椭圆上取六个点，各画一个蓝色箭头，表示梯度 (2x, 4y)，箭头都垂直于椭圆、指向外侧，上下两个箭头比左右的长。一条绿色曲线从原点附近出发，经过点 (1, 1)，越走越陡，穿过各个椭圆时都和它们垂直。右侧是图例。下方两行字：梯度和等值线垂直，指向 f 增大的一侧；椭圆窄的方向上等值线密，梯度也长。沿梯度走的路线处处穿过等值线、和它们垂直。](gradient.svg)

图里${f(x,y)=x^2+2y^2}$，:term[梯度]{id="math.vector-calculus.gradient"}是$(2x,4y)$。每个箭头都垂直于它所在的:term[等值线]{id="math.vector-calculus.level-curve"}，指向外侧$f$增大的方向。椭圆在$y$方向窄，等值线挤在一起，那里的梯度也长。看地图也是这样：等高线越密的地方越陡。

绿色曲线从原点附近出发，每一点都沿梯度的方向走，和它穿过的每条等值线都垂直相交。它的方程在第 5 题里求。

:::anim{component="vector-field-2d"}
field: { x: "-2*x", y: "-2*k*y" }
range: { x: [-3, 3], y: [-2, 2] }
dt: 0.01
particles: 300
sliders:
  - name: k
    min: 0.25
    max: 4
    step: 0.25
    default: 2
    label: |
      $f(x,y)=x^2+ky^2$里的$k$
:::

动画画的是${-\nabla f=(-2x,-2ky)}$，其中${f=x^2+ky^2}$，默认${k=2}$就是上图的函数。小粒子沿$-\nabla f$移动，好比沿最陡的下坡往碗底走，路线处处和椭圆形的等值线垂直。

拖动$k$看看。${k=1}$时等值线是圆，路线都是指向原点的直线。$k$离$1$越远，不在坐标轴上的粒子路线弯得越厉害。它们先沿等值线密的方向迅速下降，再沿平缓的方向慢慢靠近原点。

可见最陡的下坡方向，一般并不直指碗底。

## 例题

### 例 1　方向导数和最大变化率

${f(x,y)=x^2y+y^3}$。求$f$在$(1,2)$处朝点$(4,6)$方向的:term[方向导数]{id="math.vector-calculus.directional-derivative"}，以及这一点处最大的变化率和它的方向。

**为什么想到这么做**：$f$是多项式，:term[偏导数]{id="math.vector-calculus.partial-derivative"}处处:term[连续]{id="math.vector-calculus.continuous"}，所以:term[可微]{id="math.vector-calculus.differentiable"}。方向导数等于:term[梯度]{id="math.vector-calculus.gradient"}和这个方向的单位向量的点积，最大变化率是梯度的长度。

**推导**：梯度是$(2xy,\ x^2+3y^2)$，在$(1,2)$处是$(4,13)$。从$(1,2)$指向$(4,6)$的向量是$(3,4)$。它的长度是$5$，所以单位向量是${\vb u=\bigl(\frac35,\frac45\bigr)}$，

$$
D_{\vb u}f=4\cdot\frac35+13\cdot\frac45=\frac{64}5=12.8 .
$$

最大变化率是${|\nabla f|=\sqrt{4^2+13^2}=\sqrt{185}\approx13.6}$，方向是$\frac{(4,13)}{\sqrt{185}}$。

12.8 离最大值 13.6 不远：朝$(4,6)$走，和最陡的方向只差约$20^\circ$。

### 例 2　等值面的切平面

求椭球面（ellipsoid）${x^2+2y^2+3z^2=6}$在点$(1,1,1)$处的:term[切平面]{id="math.vector-calculus.tangent-plane"}。

**为什么想到这么做**：椭球面是函数${F(x,y,z)=x^2+2y^2+3z^2}$的:term[等值面]{id="math.vector-calculus.level-surface"}${F=6}$。$\nabla F$垂直于它，正好当切平面的法向量（normal vector）。

**推导**：${\nabla F=(2x,4y,6z)}$，在$(1,1,1)$处是$(2,4,6)$。切平面是

$$
2(x-1)+4(y-1)+6(z-1)=0 ,
$$

即${x+2y+3z=6}$。

验算：$(1,1,1)$满足这个方程。切平面上有一个方向是$(2,-1,0)$，它和$(2,4,6)$的点积为零。所以沿它离开切点，$F$的:term[方向导数]{id="math.vector-calculus.directional-derivative"}是零。

整个过程不用先把$z$解出来，求一次$\nabla F$就写出了切平面。

## 常见误区

- 「:term[梯度]{id="math.vector-calculus.gradient"}是一个数。」梯度是一个向量，它的长度$|\nabla f|$才是最大的变化率。
- 「沿向量$(3,4)$的:term[方向导数]{id="math.vector-calculus.directional-derivative"}是$\nabla f\cdot(3,4)$。」要先化成单位向量$\bigl(\frac35,\frac45\bigr)$，否则得到的是正确值的$5$倍。
- 「梯度沿着:term[等值线]{id="math.vector-calculus.level-curve"}的方向。」梯度不为零时，它和等值线垂直。沿等值线走，函数不变，方向导数为$0$。
- 「:term[偏导数]{id="math.vector-calculus.partial-derivative"}存在，就能用$\nabla f\cdot\vb u$算方向导数。」要$f$:term[可微]{id="math.vector-calculus.differentiable"}才行。例如${f(x,y)=\frac{x^2y}{x^2+y^2}}$，${f(0,0)=0}$，它在原点的梯度是$\vb 0$。可沿$(\cos\alpha,\sin\alpha)$的方向导数是$\cos^2\alpha\sin\alpha$，不都是$0$。
