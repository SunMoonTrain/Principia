---
id: math.pde.transport-equation
title: |
  输运方程与特征线法
goal: |
  会用特征线法解一阶线性偏微分方程，例如输运方程$u_t+cu_x=0$。
prerequisites: [math.pde.pde-basics, math.ode.exact-equations, math.ode.linear-first-order, math.calculus.fundamental-theorem]
minutes: 42
summary: |
  沿特征线解一阶线性偏微分方程；整个平面上$u_t+cu_x=0$的可微解是行波。
status: reviewed
---

## 这一节要回答的问题

一团染料倒进河里，随水漂走，不散开。河水每小时流 2 千米。一个人坐船从染料最浓的地方出发，也随水漂。他一路测水里的浓度，测来测去都是 1。

另一个人站在下游 4 千米处的桥上，也测桥下的浓度。1 小时后是 0.2，2 小时后是 1，3 小时后又回到 0.2。

船正好在 2 小时后从桥下经过。同一条河，同一团染料，船上的人说浓度从来没变，桥上的人说它一直在变，谁测错了？要是河水各处流得快慢不同，坐在船上看还有没有用？

## 讲解

### 输运方程

沿河道取$x$轴，水以速度$c$流动，${c<0}$是向左。记$t$时刻$x$处的浓度为$u(x,t)$，指的是每单位长度河道里有多少染料。再记$J(x,t)$为单位时间里往右流过$x$处的染料。

染料不生不灭，一段河道里的总量只因两端的进出而变。取很短的一段$[x,x+h]$，里面的染料约是$hu$。左端流进$J(x,t)$，右端流出$J(x+h,t)$，所以

$$
hu_t\approx J(x,t)-J(x+h,t) .
$$

两边除以$h$，再让${h\to0}$，得${u_t+J_x=0}$。这是:term[连续性方程]{id="math.vector-calculus.continuity-equation"}（continuity equation）的一维情形，一般的推导见[高斯公式（散度定理）](lesson:math.vector-calculus.divergence-theorem#def-continuity-equation)。

染料跟着水走，所以${J=cu}$。代进去，得${u_t+cu_x=0}$。

::anchor{id="def-transport"}
方程$u_t+cu_x=0$（$c$是常数）叫作:term[输运方程]{id="math.pde.transport-equation"}（transport equation），也叫平流方程（advection equation）。

读法：某处的浓度变得多快，由水速和浓度沿河的变化率相乘决定。上游更浓，这里就变浓。

为什么这样定义：它描述随流动整团带走的量，$c$是流速。热学里的输运现象（transport phenomena）名字很像，却不包括风把热空气整团吹过来（见[气体的黏性](lesson:physics.thermal-physics.viscosity)）。这里说的正是整团带走，两者别混。

边界情况：${c=0}$时方程是${u_t=0}$，整个平面上的解只依赖$x$。水不流，各处的浓度就都不随时间变。

### 特征线

[多元复合函数的链式法则](lesson:math.vector-calculus.multivariable-chain-rule)第 7 题从另一面看过这个方程。沿直线${x=x_0+ct}$走，记${U(t)=u(x_0+ct,t)}$。$u$可微（differentiable）时，由那一节的全导数（total derivative），

$$
U'(t)=u_x\cdot c+u_t ,
$$

正是方程的左边。所以:term[输运方程]{id="math.pde.transport-equation"}的可微解沿每条这样的直线保持不变。随水漂流，看到的浓度不变。

现在可以回答开头的第一问。设开始时的浓度是$\frac1{1+x^2}$，距离用千米，时间用小时，水速是 2。后来的浓度就是

$$
u(x,t)=\frac1{1+(x-2t)^2} .
$$

船在${x=2t}$处，测到的一直是$1$。桥在${x=4}$处，测到的是$\frac1{1+(4-2t)^2}$，先升后降。两个人都没有测错。

桥上的人固定$x$，看到的变化率是$u_t$。船上的人跟着水走，看到的是$u_t+cu_x$。

像船这样走的路线，别的方程里也有。

::anchor{id="def-characteristic"}
一般地，设$a$、$b$、$\gamma$、$f$是$x$、$y$的函数，$a$、$b$在每一点不同时为$0$，考虑:term[一阶线性偏微分方程]{id="math.pde.linear-pde"}（first-order linear partial differential equation）$au_x+bu_y+\gamma u=f$。满足$\dv xs=a$、$\dv ys=b$的曲线$\bigl(x(s),y(s)\bigr)$，叫作这个方程的:term[特征线]{id="math.pde.characteristic-curve"}（characteristic curve），也叫特征曲线。

读法：在每一点按方向$(a,b)$走，走出来的路线就是特征线。走的方向由偏导数前面的两个系数决定。

为什么这样定义：设$u$可微，记${U(s)=u\bigl(x(s),y(s)\bigr)}$。由链式法则（chain rule），${U'(s)=au_x+bu_y}$。于是沿特征线，方程变成

$$
U'+\gamma U=f .
$$

它只有一个自变量$s$，是常微分方程（ordinary differential equation）。

输运方程的第二个自变量是$t$，系数是${a=c}$，${b=1}$。取${t=s}$，特征线就是直线${x-ct=x_0}$，也就是船走的路线。

边界情况：[偏微分方程与分类](lesson:math.pde.pde-basics)一节的${u_x=0}$，系数是${a=1}$，${b=0}$。特征线是水平线${y=y_0}$。整个平面上的解沿它们不变，所以只依赖$y$。

::anchor{id="thm-transport"}
**定理 1**　设$\varphi$在$\R$上可导。输运方程在整个$(x,t)$平面上满足$u(x,0)=\varphi(x)$的可微解恰好有一个，就是$u(x,t)=\varphi(x-ct)$。

读法：知道了开始时的形状，把它平移$ct$，就是$t$时刻的样子。

:::proof
**证明思路**：$\varphi(x-ct)$可微，代入方程可以验证它是解。反过来，可微解沿每条特征线不变。过$(x,t)$的那一条在${t=0}$时经过$x-ct$，所以

$$
u(x,t)=u(x-ct,0)=\varphi(x-ct) .
$$
:::

换一组自变量，也看得出两种变化率的差别。令${\xi=x-ct}$、${\tau=t}$，$\xi$只是新坐标的名字。记${u(x,t)=w(\xi,\tau)}$，由[多个自变量的链式法则](lesson:math.vector-calculus.multivariable-chain-rule#thm-chain-rule-partial)，

$$
u_x=w_\xi,\qquad u_t=-cw_\xi+w_\tau .
$$

方程变成${w_\tau=0}$，所以$w$只依赖$\xi$。$w_\tau$固定$\xi$，是船上看到的变化率。$u_t$固定$x$，是桥上看到的。偏导数（partial derivative）的值取决于另外哪个变量保持不变，见[偏导数](lesson:math.vector-calculus.partial-derivatives)第 7 题。

::anchor{id="def-traveling-wave"}
形如$\varphi(x-ct)$的函数（$\varphi$是一元函数，$c$是常数），叫作以速度$c$传播的:term[行波]{id="math.pde.traveling-wave"}（traveling wave）。

读法：整个形状一起走，不变形。${c>0}$时向右，${c<0}$时向左。

为什么这样定义：$t$时刻的图像是${t=0}$时的图像平移$ct$，像一个波形在移动。由定理 1，输运方程在整个平面上的可微解都是行波。

边界情况：$\frac{e^{-t}}{1+(x-ct)^2}$一边平移，一边变矮，最高处从$1$降到$e^{-t}$，不是行波。

### 变系数的方程与特征线法

${u_x+2xu_y=0}$的系数随$x$变。它的:term[特征线]{id="math.pde.characteristic-curve"}满足${\dv xs=1}$、${\dv ys=2x}$。取${x=s}$，就是${\dv yx=2x}$，得到抛物线${y=x^2+C}$。它们正是${y'=2x}$的方向场（direction field，见[微分方程与方向场](lesson:math.ode.what-is-ode#def-direction-field)）里的解曲线（solution curve）。

设$u$在整个平面上可微，它沿每条抛物线不变。每条抛物线和$y$轴只交于一点$(0,C)$。所以给定${u(0,y)=g(y)}$，就得

$$
u(x,y)=g(y-x^2) ,
$$

见几何图像的右图。

::anchor{id="thm-first-order"}
**定理 2**　设$a$、$b$在平面上某个范围里连续，$\Phi(x,y)$在那里有连续的偏导数，并且$a\Phi_x+b\Phi_y=0$。那么对每个可导的一元函数$F$，$u=F(\Phi)$都是$au_x+bu_y=0$的解，并且沿每条特征线不变。

读法：找到一个沿特征线不变的量$\Phi$，再套上任何一个可导的函数，得到的都是解。

:::proof
**证明思路**：由一元的链式法则，${u_x=F'(\Phi)\Phi_x}$，${u_y=F'(\Phi)\Phi_y}$，所以

$$
au_x+bu_y=F'(\Phi)(a\Phi_x+b\Phi_y)=0 .
$$

沿特征线，$\Phi$的变化率是${a\Phi_x+b\Phi_y=0}$。所以每条特征线都落在$\Phi$的一条等值线（level curve）上，$F(\Phi)$沿它也不变。
:::

反过来，可微解沿特征线不变。所以每条特征线都和给初值的曲线恰好交一次时，可微解至多一个，由初值定出。

怎样找$\Phi$？在${a\ne0}$的地方，特征线满足${\dv yx=\frac ba}$，也就是${b\dd x-a\dd y=0}$。[恰当方程](lesson:math.ode.exact-equations#def-exact)一节说，这个方程恰当（exact）时，解曲线都落在势函数（potential function）的等值线上。

这里的$\Phi$就是那个势函数，那一节把它记作$F$，这里的$F$另有用处。要乘积分因子（integrating factor）才恰当时也一样。

上面的例子里，${b\dd x-a\dd y=2x\dd x-\dd y}$，势函数是$x^2-y$。整个平面上的可微解都是${F(x^2-y)}$的样子。

方程里还有$\gamma u$和$f$时，$U$沿特征线一般不再不变，可照样解。以$\gamma$是常数的情形为例：

$$
u_t+cu_x+\gamma u=f(x,t),\qquad u(x,0)=\varphi(x) .
$$

沿${x=x_0+ct}$，记${U(t)=u(x_0+ct,t)}$，它满足

$$
U'+\gamma U=f(x_0+ct,t),\qquad U(0)=\varphi(x_0) .
$$

这是[一阶线性方程与积分因子](lesson:math.ode.linear-first-order#def-integrating-factor)一节的方程，乘$e^{\gamma t}$就能解。

${\gamma=0}$、$f$连续时，由[牛顿-莱布尼茨公式](lesson:math.calculus.fundamental-theorem#thm-newton-leibniz)（Newton-Leibniz formula），得${U(t)=\varphi(x_0)+\int_0^tf(x_0+cs,s)\dd s}$。代回${x_0=x-ct}$：

$$
u(x,t)=\varphi(x-ct)+\int_0^tf\bigl(x-c(t-s),s\bigr)\dd s.
$$

第一项是开始时就有的，第二项是途中加进来的。$s$时刻加进来的那一份，随水带到了$t$时刻的位置。推导是从可微解出发的，所以可微解只能是它。$\varphi$可导、$f$有连续的偏导数时，代回去可以验证它确实是解。

::anchor{id="def-method-of-characteristics"}
像这样先求出特征线，再沿特征线把:term[一阶线性偏微分方程]{id="math.pde.linear-pde"}化成常微分方程来解，这个办法叫作:term[特征线法]{id="math.pde.method-of-characteristics"}（method of characteristics）。

读法：先找船走的路线，再沿每条路线解一个只有一个自变量的方程。

为什么这样定义：方程里的偏导数只以$au_x+bu_y$这一种组合出现，沿特征线它就是对$s$的导数。方程于是拆成一族常微分方程，每条特征线上一个。

边界情况：特征线要和给初值的曲线相交，并且只交一次。给初值的曲线本身是一条特征线时，就定不出解。

例如对${u_t+cu_x=0}$，只给出直线${x=ct}$上的值。别的特征线上的$u$没有着落。给的值不是常数时，连解都没有。

## 几何图像

:::anim{component="function-plot"}
range: { x: [-8, 8], y: [-0.1, 1.2] }
functions:
  - expr: "1/(1 + x^2)"
    label: |
      $t=0$时的$u$
  - expr: "1/(1 + (x - c*s)^2)"
    label: |
      $t$时刻的$u$
points:
  - { x: "1 + c*s", y: "0.5" }
sliders:
  - name: c
    min: -2
    max: 2
    step: 0.5
    default: 1
    label: |
      速度$c$
  - name: s
    min: 0
    max: 3
    step: 0.05
    default: 1
    label: |
      时间$t$
:::

图上是:term[输运方程]{id="math.pde.transport-equation"}以$\frac1{1+x^2}$为初值的解$\frac1{1+(x-ct)^2}$，纵轴图上写作 y，是$u$。蓝线是开始时的形状，橙线是$t$时刻的形状。圆点从$(1,\frac12)$出发，横坐标按:term[特征线]{id="math.pde.characteristic-curve"}${x=1+ct}$随时间移动。它所在处的$u$始终是$\frac12$。

拖动时间滑块，橙线整个平移，形状不变。把速度拖到负值，它就向左走。

![两幅图并排。左图是 (x, t) 平面上几条互相平行、向右上倾斜的直线 x − ct = 常数，其中一条用强调色画，上面标出点 (x, t)，沿这条线往下回到 x 轴上的点 (x − ct, 0)。右图是 (x, y) 平面上四条开口向上的抛物线 y = x² + C，线上的小箭头指向 x 增大的方向，y 轴用强调色加粗，旁边写着「给定 u(0, y)」。](characteristics.svg)

左图是输运方程（${c>0}$）的特征线。过$(x,t)$的那一条往下走，在${t=0}$时到达$(x-ct,0)$。$u(x,t)$就等于那里的初值。

右图是${u_x+2xu_y=0}$的特征线，小箭头指向方向$(1,2x)$。$u$沿每条抛物线不变，给出$y$轴上的值，就定下了整个平面上的解。

## 例题

### 例 1　速度随位置变化

水从${x=0}$处向两边流开，离原点越远流得越快，$x$处的流速就是$x$。每一小团水都带着自己的温度走，水温$u$满足${u_t+xu_x=0}$。开始时${u(x,0)=\frac1{1+x^2}}$，求$u(x,t)$。

**为什么想到这么做**：系数随位置变，:term[特征线]{id="math.pde.characteristic-curve"}要先由常微分方程求出来。方程里没有$\gamma u$和$f$，$u$沿特征线不变。

**推导**：第二个自变量是$t$，系数是${a=x}$，${b=1}$。取${t=s}$，特征线满足${\dv xt=x}$。这是一阶线性方程（first-order linear equation），乘积分因子$e^{-t}$，得${(e^{-t}x)'=0}$，所以${x=x_0e^t}$。

$u$沿它等于出发处的值$\frac1{1+x_0^2}$。过$(x,t)$的那一条从${x_0=xe^{-t}}$出发，所以

$$
u(x,t)=\frac1{1+x^2e^{-2t}}.
$$

代回方程可以验证。鼓包的高度不变，宽度按$e^t$增长。离原点越远走得越快，形状被拉宽，所以不是:term[行波]{id="math.pde.traveling-wave"}。

换成染料，方程就要改。$u$是每单位长度的染料时，鼓包变宽而不变矮，染料就凭空变多了。水流被拉开，染料会变稀。照讲解里的推导，${J=xu}$，方程是${u_t+(xu)_x=0}$，也就是

$$
u_t+xu_x+u=0 .
$$

沿同样的特征线，它变成${U'=-U}$，所以船上测到的浓度按$e^{-t}$减小。

这就回答了开头的第二问。流速随位置变时，$(x,t)$平面上船走的路线一般不再是直线，船上测到的浓度也不一定不变。可是沿着这条路线，方程只剩一个自变量，仍可以当常微分方程来解。

### 例 2　沿途加进来的量

解${u_t+u_x=x}$，${u(x,0)=\sin x}$。

**为什么想到这么做**：右边多了${f=x}$，$u$沿:term[特征线]{id="math.pde.characteristic-curve"}不再不变。沿特征线把${U'=f}$积出来。

**推导**：特征线是${x=x_0+t}$。沿它${U(t)=u(x_0+t,t)}$满足

$$
U'=x_0+t,\qquad U(0)=\sin x_0 .
$$

所以${U(t)=\sin x_0+x_0t+\frac{t^2}2}$。代入${x_0=x-t}$：

$$
u(x,t)=\sin(x-t)+(x-t)t+\frac{t^2}2=\sin(x-t)+xt-\frac{t^2}2.
$$

验算：${u_t=-\cos(x-t)+x-t}$，${u_x=\cos(x-t)+t}$，两者相加是$x$。${t=0}$时${u=\sin x}$。

$\sin(x-t)$是平移过来的初值，后面的$xt-\frac{t^2}2$是沿途加进来的。它可以写成$t\bigl(x-\frac t2\bigr)$。途中位置从$x-t$匀速变到$x$，平均是$x-\frac t2$。每单位时间加进来的正是当时的位置，乘上走的时间$t$，就是这个数。

## 常见误区

- 「:term[特征线]{id="math.pde.characteristic-curve"}一定是直线。」系数随位置变化时一般不是。例 1 的特征线是曲线${x=x_0e^t}$，讲解里${u_x+2xu_y=0}$的是抛物线。
- 「$u_t$就是随水漂流的人看到的变化率。」$u_t$固定$x$，是站在桥上看到的。随水漂流看到的是全导数$u_t+cu_x$，:term[输运方程]{id="math.pde.transport-equation"}说它为$0$。
