---
id: math.vector-calculus.vector-fields
title: |
  向量场
goal: |
  会画出平面向量场和它的流线，并读懂梯度场、速度场、力场这些例子。
prerequisites: [math.vector-calculus.gradient]
minutes: 25
summary: |
  向量场给每个点配一个向量；处处沿着场的方向走出的曲线是流线。
status: reviewed
---

## 这一节要回答的问题

1992 年 1 月，一艘货轮在北太平洋遇上风暴，集装箱落进海里。两万八千多个塑料洗澡玩具漂了出来。当年 11 月，头一批被冲上阿拉斯加的海岸。

设想手上有一张海流图，每个地点画着一支箭头，标出那里的流向和流速。能不能推出一只玩具鸭会漂到哪里？从出发点顺着箭头画一条直线，行不行？

两只鸭子从不同的地方出发，先后漂过同一个地点，以后会不会各走各的？

## 讲解

### 向量场

::anchor{id="def-vector-field"}
在平面区域$D$上，给每一点$(x,y)$配一个向量$\vb F(x,y)=\bigl(P(x,y),Q(x,y)\bigr)$，这样的对应叫作$D$上的:term[向量场]{id="math.vector-calculus.vector-field"}（vector field），$P$、$Q$是它的两个分量。空间里同样有$\vb F(x,y,z)=(P,Q,R)$。

读法：海流图就是一个向量场。每一点上钉着一支箭头。各处的箭头可以不同，但都不随时间变。

为什么这样定义：有许多量既有大小又有方向，各处还不一样。

- 流体里每一点有一个速度，合起来是速度场（velocity field）。
- 一个物体放在各点受的力，合起来是力场（force field）。

画图时，在一些格点上画出$\vb F$的箭头。箭头通常按同一个比例缩短，只看方向和相对的长短。边界情况：${\vb F=\vb0}$的点没有方向，画不出箭头。速度场里，那里的流体静止。

常见的几个例子：

- ${\vb F=(-y,x)}$在每一点和$(x,y)$垂直，长度等于到原点的距离。它是绕原点逆时针转动的速度场。
- ${\vb F=(x,y)}$处处背离原点，离得越远越长。
- ${\vb F=-\frac{(x,y)}{(x^2+y^2)^{3/2}}}$处处指向原点，大小和距离的平方成反比。原点处它没有定义。它的形状正是质点的:term[引力场]{id="physics.general-relativity.gravitational-field"}（gravitational field）。

### 梯度场

::anchor{id="def-gradient-field"}
如果:term[向量场]{id="math.vector-calculus.vector-field"}$\vb F$是某个函数$f$的:term[梯度]{id="math.vector-calculus.gradient"}（gradient），${\vb F=\nabla f}$，就说$\vb F$是:term[梯度场]{id="math.vector-calculus.gradient-field"}（gradient field）。

读法：把$f$想成一片地的高度。每一点画一支箭头，指向那里最陡的上坡方向，坡越陡箭头越长。山顶、谷底这样的地方，箭头长度是零。

为什么单独拿出来：设$f$:term[可微]{id="math.vector-calculus.differentiable"}（differentiable）。在${\nabla f\ne\vb0}$的地方，箭头和:term[等值线]{id="math.vector-calculus.level-curve"}（level curve）垂直，指向$f$增大的一侧。画出等值线，就大致知道场的样子。物理里许多力场是梯度场，力等于势能的梯度取负号，例如重力。

边界情况：不是每个向量场都是梯度场，$(-y,x)$就不是（第 8 题）。怎样判断、怎样找出$f$，以后在[保守场与路径无关](lesson:math.vector-calculus.conservative-fields)里讲。

### 流线

::anchor{id="def-flow-line"}
如果曲线$\vb r(t)$在每一刻的速度都等于场在那一点的值，即${\vb r'(t)=\vb F\bigl(\vb r(t)\bigr)}$，就说$\vb r(t)$是$\vb F$的一条:term[流线]{id="math.vector-calculus.flow-line"}（flow line）。

读法：走到哪里，就照哪里的箭头走。箭头变了，方向和快慢也跟着变。

为什么这样定义：设海流不随时间变，鸭子每一刻都以当地的流速漂，它漂出的正是流线。所以顺着出发点的箭头画直线，一般不行，要一路跟着新的箭头改方向。在${\vb F\ne\vb0}$的地方，流线处处和箭头相切。

在力场、电场里，有时只关心方向，不管箭头多长。这时处处和场相切的曲线叫场线（field line），电磁学的:term[电场线]{id="physics.electromagnetism.field-line"}（electric field line）就是电场的场线。

过一点有几条流线？设$\vb F$的:term[偏导数]{id="math.vector-calculus.partial-derivative"}（partial derivative）都存在并且:term[连续]{id="math.vector-calculus.continuous"}（continuous）。那么过每一点恰有一条流线，不同的流线不会相交。这是:term[常微分方程]{id="math.ode.ode"}（ordinary differential equation）解的唯一性，见[解的存在唯一性](lesson:math.ode.existence-uniqueness#thm-systems)，这里不证。

这里不计从哪一刻算起，每条流线的两头也都延伸到不能再延伸为止。边界情况：在${\vb F=\vb0}$的点，流线缩成这一个点，放在那里的东西一直不动。

回到两只鸭子。设海流不随时间变，又满足上面的条件。它们先后漂过同一个地点，以后走的就是同一条路线，不会各走各的。实际的海流天天在变，后到的那只碰上的箭头不同，就可能走上别的路。

怎样求流线：先猜一条曲线，再验证${\vb r'(t)=\vb F\bigl(\vb r(t)\bigr)}$。:term[梯度场]{id="math.vector-calculus.gradient-field"}的流线还有一个特点：在${\nabla f\ne\vb0}$的地方，它们和:term[等值线]{id="math.vector-calculus.level-curve"}垂直，一直往$f$增大的方向走。理由见第 5 题。

## 几何图像

:::anim{component="vector-field-2d"}
field: { x: "a*x - y", y: "x + a*y" }
range: { x: [-3, 3], y: [-2, 2] }
dt: 0.02
particles: 500
sliders:
  - name: a
    min: -0.5
    max: 0.5
    step: 0.1
    default: 0
    label: |
      $\vb F=(ax-y,\ x+ay)$里的$a$
:::

动画画的是${\vb F=(ax-y,\ x+ay)}$。灰色箭头是场，蓝色的点被场带着走，拖出的轨迹就是:term[流线]{id="math.vector-calculus.flow-line"}。

- ${a=0}$时，它是例 1 的转动，流线是同心圆。
- ${a>0}$时，多了一份背离原点的分量，流线变成向外张开的螺线。
- ${a<0}$时，流线变成向里收拢的螺线。

![三幅小图并排。左图是 F = (−y, x)：格点上的箭头绕原点逆时针转，越远越长，蓝色的两条流线是半径 1 和 1.8 的圆。中图是 F = (x, y)：箭头处处背离原点，蓝色的流线是八条从原点出发的射线。右图是 f = x² − y² 的梯度场 (2x, −2y)：灰色虚线是 f 的等值线（双曲线 x² − y² = ±1），箭头和等值线垂直，蓝色的流线是双曲线 xy = ±1。三幅图下面分别写着：转动：(−y, x)；发散：(x, y)；梯度场：∇(x² − y²)。](fields.svg)

左图的流线是闭合的圆。中图的流线是射线，原点自己不算在内，那里的箭头长度是零。右图的蓝色流线和灰色虚线垂直，虚线是:term[等值线]{id="math.vector-calculus.level-curve"}（例 2）。

## 例题

### 例 1　绕原点转动的速度场

求${\vb F=(-y,x)}$过点$(R,0)$（${R>0}$）的:term[流线]{id="math.vector-calculus.flow-line"}，并说明沿这条流线运动一圈要多长时间。

**为什么想到这么做**：箭头和$(x,y)$垂直，长度等于到原点的距离。猜流线是绕原点的圆${\vb r(t)=(R\cos t,R\sin t)}$，再验证它的速度等于场。

**推导**：猜的曲线速度是${\vb r'(t)=(-R\sin t,R\cos t)}$。把$\vb r(t)$代进场，得${\vb F\bigl(\vb r(t)\bigr)=(-R\sin t,R\cos t)}$，两者相等。又${\vb r(0)=(R,0)}$，所以过$(R,0)$的流线是半径$R$的圆。

转一圈，$t$增大$2\pi$，和$R$无关。外圈的路程长，速度${|\vb F|=R}$也按同样的倍数大。整个平面像:term[刚体]{id="physics.newtonian-mechanics.rigid-body"}（rigid body）一样匀速转动。

要是海流真是这样，出发点$(R,0)$的箭头指着正上方，鸭子却不会一直往上漂。它绕一个大圈，$2\pi$以后又回到原处。

### 例 2　梯度场的流线

求${f=x^2-y^2}$的:term[梯度场]{id="math.vector-calculus.gradient-field"}过点$(1,1)$的:term[流线]{id="math.vector-calculus.flow-line"}，并说明它和$f$的:term[等值线]{id="math.vector-calculus.level-curve"}垂直。

**为什么想到这么做**：${\nabla f=(2x,-2y)}$，流线满足${x'=2x}$、${y'=-2y}$。两个方程各管一个坐标，可以分别猜指数函数。

**推导**：取${x=e^{2t}}$、${y=e^{-2t}}$。求导，两个方程都满足，并且${t=0}$时过$(1,1)$。所以流线是${\vb r(t)=(e^{2t},e^{-2t})}$，也就是双曲线${xy=1}$在第一象限的一支。

它和等值线${x^2-y^2=c}$垂直。流线的速度就是$\nabla f$，在这条流线上不为零，而:term[梯度]{id="math.vector-calculus.gradient"}和等值线垂直。

沿流线走，$x$越来越大，$y$越来越小，最后贴着$x$轴往外去。$f$的值也一路增大。几何上，双曲线${xy=1}$和它碰到的每一条等值线都垂直相交。

## 常见误区

- 「力场的场线就是质点的运动轨迹。」一般不是。不计空气阻力时，斜着抛出的球走的是抛物线，重力场的场线却是竖直的直线。为什么会这样，见第 7 题。
- 「图上箭头的长度就是向量的真实长度。」箭头通常按同一个比例缩短，只看方向和相对的长短。
- 「几条:term[流线]{id="math.vector-calculus.flow-line"}可以汇到一点，所以流线会相交。」例如$(-x,-y)$的流线都往原点收拢。可是它们只是越来越近，永远走不到。那里场是零，原点自己另是一条流线。
- 「每个:term[向量场]{id="math.vector-calculus.vector-field"}都是某个函数的:term[梯度]{id="math.vector-calculus.gradient"}。」$(-y,x)$就不是：没有函数能同时满足${f_x=-y}$和${f_y=x}$。要是有，它的两个:term[混合偏导数]{id="math.vector-calculus.mixed-partial-derivative"}（mixed partial derivative）是$-1$和$1$。它们:term[连续]{id="math.vector-calculus.continuous"}却不相等，和:term[施瓦茨定理]{id="math.vector-calculus.schwarz-theorem"}（Schwarz's theorem）矛盾。
