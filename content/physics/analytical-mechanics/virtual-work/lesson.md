---
id: physics.analytical-mechanics.virtual-work
title: |
  虚功原理与达朗贝尔原理
goal: |
  会用虚功原理求平衡位置，并用达朗贝尔原理把动力学问题写成「包括惯性力在内的虚功为零」。
prerequisites: [physics.analytical-mechanics.constraints, physics.newtonian-mechanics.potential-energy, math.vector-calculus.differentiability]
minutes: 66
summary: |
  理想约束力不做虚功：平衡时主动力虚功为零，运动时加上惯性力。
status: reviewed
---

## 这一节要回答的问题

坐跷跷板时，往外挪一点，就能把对面稍重一点的人压起来。托盘天平也有横梁和支点，砝码放在盘子正中还是盘边，却一点也不影响平衡。它为什么不在乎放在哪里？

天平的盘子底下藏着一套连杆，好几处用铰链（hinge）连着。用牛顿定律来算，每个铰链的力都是未知数，最后还得想办法把它们消掉。

可这些力有个共同点：沿着它们允许的方向挪动物体，它们合起来不做功。能不能利用这一点，从一开始就不让它们出现？动力学问题能不能也这样做？

## 讲解

### 虚位移

先看两个例子。单摆在某一时刻，摆球只能沿圆周的切线方向挪动一点点。套在转动铁丝上的珠子，在某一时刻只能沿铁丝挪动。

第二个例子有件怪事。在一小段时间$\dd t$里，珠子沿铁丝走了一段，铁丝自己也转了一点。所以珠子实际走过的位移，并不沿着铁丝（见几何图像）。

::anchor{id="def-virtual-displacement"}
在某一时刻$t$把时间冻结，让各质点的位置做一个和此刻的:term[约束]{id="physics.analytical-mechanics.constraint"}（constraint）相容的无穷小改变$\delta\vb{r}_1,\dots,\delta\vb{r}_N$，叫作系统的:term[虚位移]{id="physics.analytical-mechanics.virtual-displacement"}（virtual displacement）。

读法：让时间停住，在约束许可的范围里，把系统轻轻拨一下。

系统只受:term[完整约束]{id="physics.analytical-mechanics.holonomic-constraint"}（holonomic constraint）时，可以用:term[广义坐标]{id="physics.analytical-mechanics.generalized-coordinates"}（generalized coordinates）来写。在${\vb{r}_i=\vb{r}_i(q_1,\dots,q_n,t)}$里只让$q_j$变，$t$不变：

$$
\delta\vb{r}_i=\sum_j\frac{\partial\vb{r}_i}{\partial q_j}\,\delta q_j ,
$$

其中$\delta q_1,\dots,\delta q_n$可以任意取。

为什么这样定义：「虚」是说它不是实际发生的运动，而是一种用来试探力的假想挪动。冻结时间是关键。实际位移是

$$
\dd\vb{r}_i=\sum_j\frac{\partial\vb{r}_i}{\partial q_j}\,\dd q_j+\frac{\partial\vb{r}_i}{\partial t}\,\dd t ,
$$

比虚位移多出最后一项，那是约束自己在动造成的。

边界情况：分两种约束来看。

- :term[定常约束]{id="physics.analytical-mechanics.scleronomic-constraint"}（scleronomic constraint）下，广义坐标可以选得使$\vb{r}_i$不显含$t$。多出的那一项是零，实际位移就是虚位移中的一个。
- :term[非定常约束]{id="physics.analytical-mechanics.rheonomic-constraint"}（rheonomic constraint）下，实际位移一般不是虚位移，转动的铁丝就是例子。

### 虚功与理想约束

::anchor{id="def-applied-force"}
作用在质点上的力里，:term[约束力]{id="physics.analytical-mechanics.constraint-force"}（constraint force）以外的力叫作:term[主动力]{id="physics.analytical-mechanics.applied-force"}（applied force），例如重力、弹簧的弹力和给定的外力。

主动力一般是位置、速度和时间的已知函数。约束力的大小却事先不知道。所以分成这两类。

::anchor{id="def-virtual-work"}
力在:term[虚位移]{id="physics.analytical-mechanics.virtual-displacement"}上做的功叫作:term[虚功]{id="physics.analytical-mechanics.virtual-work"}（virtual work）。记第$i$个质点受的主动力为$\vb{F}_i$、约束力为$\vb{R}_i$，主动力的虚功是${\delta W=\sum_i\vb{F}_i\cdot\delta\vb{r}_i}$，约束力的虚功是$\sum_i\vb{R}_i\cdot\delta\vb{r}_i$。

读法：假想拨一下，看力会做多少功。

先算几种常见:term[约束]{id="physics.analytical-mechanics.constraint"}的约束力的虚功。

**光滑的固定曲面**。支持力垂直于曲面，虚位移沿着曲面，虚功为零。

**刚性的轻杆**连着两个质点。杆对它们的力大小相等、方向相反，都沿着杆，写成

$$
\vb{R}_1=\lambda(\vb{r}_1-\vb{r}_2),\qquad \vb{R}_2=-\lambda(\vb{r}_1-\vb{r}_2) .
$$

杆长不变，${|\vb{r}_1-\vb{r}_2|^2=l^2}$。两边取一阶改变，得${(\vb{r}_1-\vb{r}_2)\cdot(\delta\vb{r}_1-\delta\vb{r}_2)=0}$。所以

$$
\vb{R}_1\cdot\delta\vb{r}_1+\vb{R}_2\cdot\delta\vb{r}_2=\lambda(\vb{r}_1-\vb{r}_2)\cdot(\delta\vb{r}_1-\delta\vb{r}_2)=0 .
$$

两个力各自可以做虚功，但两者正好相消。

**跨过光滑滑轮的轻绳**，不可伸长，两端绷紧。两端拉力相等，两端的虚位移沿绳子大小相等、一进一出，虚功也相消。

::anchor{id="def-ideal-constraint"}
约束力在任何虚位移上的总虚功都为零，即${\sum_i\vb{R}_i\cdot\delta\vb{r}_i=0}$，这样的约束叫作:term[理想约束]{id="physics.analytical-mechanics.ideal-constraint"}（ideal constraint）。光滑的面和曲线（固定的或运动的）、刚性的杆、绷紧的不可伸长的绳、光滑的铰链、在固定面上的纯滚动，都是理想约束。

读法：理想约束只管挡住不许的挪动。对许可的挪动，它合起来既不帮忙，也不拖后腿。

为什么这样定义：「光滑」「刚性」「不可伸长」「不打滑」这些说法的力学内容，正是约束力不做虚功。每种约束是不是这样，要单独验证。例如在固定面上纯滚动时，静摩擦力作用在接触点上。接触点此刻的虚位移是零，所以静摩擦力不做虚功。

反例：在粗糙面上滑动的木块，滑动摩擦力和运动方向相反。取沿运动方向的虚位移，它的虚功不为零。所以这不是理想约束，只能把滑动摩擦力当作主动力处理。

边界情况：绳只能拉，桌面只能托。用这个定义时，只考虑让绳保持绷紧、让物体贴着桌面的挪动。

### 虚功原理

::anchor{id="def-virtual-work-principle"}
:term[虚功原理]{id="physics.analytical-mechanics.virtual-work-principle"}（principle of virtual work）：设系统受定常的:term[理想约束]{id="physics.analytical-mechanics.ideal-constraint"}，并且初始状态唯一确定以后的运动。系统从静止开始，一直停在某个位置不动，当且仅当停在这个位置时，:term[主动力]{id="physics.analytical-mechanics.applied-force"}在任何:term[虚位移]{id="physics.analytical-mechanics.virtual-displacement"}上的:term[虚功]{id="physics.analytical-mechanics.virtual-work"}始终为零。

:::proof
**证明**：先设系统一直静止。每个质点受力为零，${\vb{F}_i+\vb{R}_i=\vb{0}}$。用$\delta\vb{r}_i$点乘后对$i$求和，得

$$
\sum_i\vb{F}_i\cdot\delta\vb{r}_i+\sum_i\vb{R}_i\cdot\delta\vb{r}_i=0 .
$$

理想约束的第二项为零，于是

$$
\delta W=\sum_i\vb{F}_i\cdot\delta\vb{r}_i=0 .
$$

反过来，设停在某个位置时，$\delta W$对任何虚位移始终为零。让:term[约束力]{id="physics.analytical-mechanics.constraint-force"}取${\vb{R}_i=-\vb{F}_i}$，它的虚功是${-\delta W=0}$。这正是理想约束能提供的那种力，就像光滑面能提供任意大小的法向力，杆能提供任意大小的拉力或压力。

:term[约束]{id="physics.analytical-mechanics.constraint"}不随时间变，所以「一直待在这个位置」和约束相容。这时每个质点受力为零，「一直静止」满足牛顿定律。运动由初始状态唯一确定，所以系统就一直静止。
:::

读法：能不能停住，只看主动力在许可的挪动上做不做功。约束力一个也不用问。

边界情况有两种：

- 约束随时间变时，后一半不成立。转动铁丝上的珠子就是反例。铁丝在水平面内转，重力垂直于铁丝，主动力在任何虚位移上的虚功都是零。可珠子不可能停在原处，因为铁丝本身就转走了。
- 绳只能拉，桌面只能托。由${\delta W=0}$找到平衡位置以后，还要看约束力的方向做不做得到。例如绳拴着的小球，停在悬点正上方时虚功也是零，可软绳顶不住它。

再把虚功原理写成方程。设约束都是完整的，把$\delta\vb{r}_i$用$\delta q_j$表示，代进$\delta W$，交换求和次序：

$$
\delta W=\sum_{j=1}^{n}Q_j\,\delta q_j,\qquad Q_j=\sum_{i=1}^{N}\vb{F}_i\cdot\frac{\partial\vb{r}_i}{\partial q_j} .
$$

::anchor{id="def-generalized-force"}
上式里的${Q_j=\sum_i\vb{F}_i\cdot\frac{\partial\vb{r}_i}{\partial q_j}}$，叫作对应:term[广义坐标]{id="physics.analytical-mechanics.generalized-coordinates"}$q_j$的:term[广义力]{id="physics.analytical-mechanics.generalized-force"}（generalized force）。

读法：只拨动$q_j$这一个坐标，主动力做的功和拨动的量之比，就是$Q_j$。

为什么这样定义：$\delta q_j$可以任意取，所以「$\delta W$对任何虚位移为零」等价于${Q_1=\dots=Q_n=0}$。$n$个方程定$n$个广义坐标，约束力一个也不出现。

边界情况：广义力不一定是力，它的量纲随坐标而变。例如平面上用极坐标$(r,\varphi)$，

$$
\frac{\partial\vb{r}}{\partial r}=\uv{r},\qquad \frac{\partial\vb{r}}{\partial\varphi}=r\,\hat{\boldsymbol{\varphi}} .
$$

所以${Q_r=F_r}$是力，${Q_\varphi=rF_\varphi}$却是力乘以长度。

主动力都是保守力（conservative force）时，它们做的功等于势能$V$的减少，在虚位移上也一样：

$$
\delta W=-\delta V=-\sum_j\frac{\partial V}{\partial q_j}\,\delta q_j ,\qquad Q_j=-\frac{\partial V}{\partial q_j} .
$$

所以约束定常时，平衡位置就是$V(q_1,\dots,q_n)$的驻点，那里每个$\frac{\partial V}{\partial q_j}$都为零。

现在回到托盘天平。它有上下两根一样长的横梁，中点都铰接在中间的立柱上。横梁两头又各用铰链连着一根竖杆，盘子固定在竖杆上。这样一来，横梁怎么歪，竖杆始终是竖直的，盘子始终是水平的。

不计摩擦，这些都是理想约束。把横梁从水平拨歪一点，左盘整个升高$\delta h$，右盘整个降低$\delta h$。盘子没有倾斜，盘上每一处升降的高度都一样。

两盘的质量相同，它们的虚功正好相消。左右各放质量$m_1$、$m_2$的砝码，那么

$$
\delta W=-m_1g\,\delta h+m_2g\,\delta h=(m_2-m_1)g\,\delta h .
$$

它为零，当且仅当${m_1=m_2}$。砝码放在盘子的哪里，根本没有进到式子里。跷跷板的板却会倾斜，坐得越靠外，升降得越多。

砝码挪到盘边，铰链的力其实变了。只是它们不做虚功，不用去算。

### 达朗贝尔原理

运动的系统里每个质点满足${m_i\ddot{\vb{r}}_i=\vb{F}_i+\vb{R}_i}$，移项写成

$$
(\vb{F}_i-m_i\ddot{\vb{r}}_i)+\vb{R}_i=\vb{0} .
$$

::anchor{id="def-inertial-force"}
把$-m_i\ddot{\vb{r}}_i$看成作用在第$i$个质点上的一个力，叫作这个质点的达朗贝尔惯性力（d'Alembert inertial force），下面简称惯性力。

它就是在跟着这个质点一起平动加速的参考系里看到的[惯性力](lesson:physics.newtonian-mechanics.accelerating-frames#def-inertial-force)。在那个参考系里质点静止，真实的力和它正好平衡。

这样每个质点都像「平衡」了一样。对$i$求和，重复上面证明的前一半，:term[理想约束]{id="physics.analytical-mechanics.ideal-constraint"}的:term[约束力]{id="physics.analytical-mechanics.constraint-force"}又一次消失。

::anchor{id="def-dalembert"}
:term[达朗贝尔原理]{id="physics.analytical-mechanics.dalembert-principle"}（d'Alembert's principle）：受理想约束的系统在运动的每一时刻，:term[主动力]{id="physics.analytical-mechanics.applied-force"}和惯性力一起在任何:term[虚位移]{id="physics.analytical-mechanics.virtual-displacement"}上的:term[虚功]{id="physics.analytical-mechanics.virtual-work"}为零：${\sum_i(\vb{F}_i-m_i\ddot{\vb{r}}_i)\cdot\delta\vb{r}_i=0}$。

读法：把惯性力也算作力，运动中的系统每一刻都像在平衡，求平衡的办法就能照搬。这里不要求:term[约束]{id="physics.analytical-mechanics.constraint"}定常。

为什么有用：设约束都是:term[完整约束]{id="physics.analytical-mechanics.holonomic-constraint"}，用:term[广义坐标]{id="physics.analytical-mechanics.generalized-coordinates"}展开，它变成

$$
\sum_j\Bigl(Q_j-\sum_i m_i\ddot{\vb{r}}_i\cdot\frac{\partial\vb{r}_i}{\partial q_j}\Bigr)\delta q_j=0 .
$$

$\delta q_j$可以任意取，所以每个括号都为零：

$$
\sum_{i=1}^{N}m_i\ddot{\vb{r}}_i\cdot\frac{\partial\vb{r}_i}{\partial q_j}=Q_j,\qquad j=1,\dots,n .
$$

这是$n$个不含约束力的运动方程，方程个数恰好等于:term[自由度]{id="physics.analytical-mechanics.degrees-of-freedom"}（degrees of freedom）。它的左边还不好算。[拉格朗日方程](lesson:physics.analytical-mechanics.lagrange-equations)那一节把它改写成动能的导数，得到的就是:term[拉格朗日方程]{id="physics.analytical-mechanics.lagrange-equations"}（Lagrange's equations）。

边界情况有两种：

- 有滑动摩擦时，摩擦力要算进$\vb{F}_i$。它的大小$\mu N$又把支持力带了回来。原理仍然成立，只是失去了不用管约束力的好处。
- 约束非完整时，例如冰刀，原理也成立。可是$\delta q_j$之间互相牵制，不能任意取，也就推不出每个括号为零。

## 几何图像

![转动铁丝上的珠子：虚位移沿着铁丝，实际位移不沿铁丝](virtual-displacement.svg)

铁丝绕$O$匀速转动，珠子正沿着铁丝往外滑。在$t$时刻冻结时间，珠子只能沿铁丝挪动，这是:term[虚位移]{id="physics.analytical-mechanics.virtual-displacement"}$\delta\vb{r}$。实际在$\dd t$里铁丝也转了一点。实际位移$\dd\vb{r}$是两段加起来，一段沿铁丝，一段垂直于铁丝。

光滑铁丝的力$\vb{N}$垂直于铁丝，${\vb{N}\cdot\delta\vb{r}=0}$，所以它是:term[理想约束]{id="physics.analytical-mechanics.ideal-constraint"}。可是图上${\vb{N}\cdot\dd\vb{r}\ne0}$。

:::anim{component="function-plot"}
range: { x: [-3.2, 3.2], y: [-1.6, 2.6] }
functions:
  - expr: "0.5*K*x^2 + cos(x)"
    label: |
      $V/(mgl)$
  - expr: "sin(x) - K*x"
    label: |
      $Q/(mgl)$
sliders:
  - name: K
    min: 0.2
    max: 2
    step: 0.05
    default: 0.6
    label: |
      $K=\kappa/(mgl)$
:::

第二张图是一个倒立摆。长$l$的轻杆下端铰接在一个固定的支点上，杆可以转到水平以下，上端有质量$m$的小球。铰链里有扭簧，杆偏离竖直$\theta$时，它储存势能$\frac12\kappa\theta^2$。

横轴是$\theta$，两条曲线都除以了$mgl$。一条是总势能，另一条是:term[广义力]{id="physics.analytical-mechanics.generalized-force"}：

$$
V=\frac12\kappa\theta^2+mgl\cos\theta ,\qquad Q=-\frac{\dd V}{\dd\theta}=mgl\sin\theta-\kappa\theta .
$$

$Q$的零点就是$V$的驻点，也就是平衡位置。拖动$K$，看它降到$1$以下时，${\theta=0}$两侧怎样冒出两个新的平衡位置。

## 例题

### 例 1　靠在光滑墙上的梯子

长$l$、质量$m$的均匀梯子斜靠在光滑的竖直墙上，下端放在光滑的水平地面上。在下端加多大的水平推力$F$（指向墙），梯子才能在和墙成$\theta$角的位置静止？

**为什么想到这么做**：用牛顿定律要处理墙和地面的两个支持力，还要保证梯子不转起来。这两个力是:term[理想约束]{id="physics.analytical-mechanics.ideal-constraint"}的:term[约束力]{id="physics.analytical-mechanics.constraint-force"}，在:term[虚功原理]{id="physics.analytical-mechanics.virtual-work-principle"}里根本不出现。梯子只有一个:term[自由度]{id="physics.analytical-mechanics.degrees-of-freedom"}$\theta$，只要写出重力和推力的:term[虚功]{id="physics.analytical-mechanics.virtual-work"}。

**推导**：取墙脚为原点，$x$轴水平离开墙，$y$轴竖直向上。梯子下端的横坐标和质心的高度是

$$
x_B=l\sin\theta,\qquad y_C=\frac{l}{2}\cos\theta .
$$

它们在:term[虚位移]{id="physics.analytical-mechanics.virtual-displacement"}里的改变是

$$
\delta x_B=l\cos\theta\,\delta\theta,\qquad \delta y_C=-\frac{l}{2}\sin\theta\,\delta\theta .
$$

重力$(0,-mg)$作用在质心，推力$(-F,0)$作用在下端，虚功是

$$
\delta W=-mg\,\delta y_C-F\,\delta x_B=\Bigl(\frac12 mgl\sin\theta-Fl\cos\theta\Bigr)\delta\theta .
$$

$\delta\theta$可以任意取，所以${F=\frac12 mg\tan\theta}$。

检验两头。${\theta\to0}$时梯子竖直，不需要推力。${\theta\to\frac{\pi}{2}}$时梯子快要放平，要无穷大的推力才撑得住。

中间${\theta=\frac\pi4}$时，推力正好是梯子重量的一半。墙和地面各使多大的力，从头到尾没有出现。

### 例 2　阿特伍德机

1784 年，英国人阿特伍德（George Atwood）发表了一套装置，用来检验匀加速运动的规律。自由落体太快，不好测。他用绳连着两个差不多重的物块，让它们慢慢地动。

轻绳跨过光滑的定滑轮，两端挂着质量$m_1$、$m_2$的物块，滑轮和绳的质量不计。求物块的加速度和绳的拉力。

**为什么想到这么做**：绳子的拉力是:term[约束力]{id="physics.analytical-mechanics.constraint-force"}，跨过光滑滑轮的不可伸长的轻绳是:term[理想约束]{id="physics.analytical-mechanics.ideal-constraint"}。用:term[达朗贝尔原理]{id="physics.analytical-mechanics.dalembert-principle"}，拉力不出现。系统只有一个:term[自由度]{id="physics.analytical-mechanics.degrees-of-freedom"}，一个方程就够了。

**推导**：用$y_1$、$y_2$表示两个物块在滑轮轴下方的距离，向下为正。绳长不变，$y_1+y_2$是常数，所以

$$
\delta y_2=-\delta y_1,\qquad \ddot y_2=-\ddot y_1 .
$$

重力向下，达朗贝尔原理给出

$$
(m_1g-m_1\ddot y_1)\,\delta y_1+(m_2g-m_2\ddot y_2)\,\delta y_2=0 .
$$

把上面两个关系代进去，左边变成

$$
\bigl[(m_1-m_2)g-(m_1+m_2)\ddot y_1\bigr]\delta y_1 .
$$

$\delta y_1$可以任意取，所以

$$
\ddot y_1=\frac{m_1-m_2}{m_1+m_2}\,g .
$$

${m_1>m_2}$时$m_1$加速下降。例如两个物块是 1.05 千克和 1 千克，加速度就只有$g$的$\frac1{41}$，用眼睛就跟得上。

要求拉力，再对$m_1$单独用牛顿定律：

$$
T=m_1(g-\ddot y_1)=\frac{2m_1m_2}{m_1+m_2}\,g .
$$

拉力介于两个物块的重量之间，所以从静止放开，重的往下走，轻的往上走。

## 常见误区

- 「:term[虚位移]{id="physics.analytical-mechanics.virtual-displacement"}就是物体在$\dd t$里实际走过的位移。」虚位移冻结了时间。:term[约束]{id="physics.analytical-mechanics.constraint"}在动时两者不同，转动铁丝上的珠子就是例子。
- 「:term[理想约束]{id="physics.analytical-mechanics.ideal-constraint"}的:term[约束力]{id="physics.analytical-mechanics.constraint-force"}不做功。」定义里说的只是总的:term[虚功]{id="physics.analytical-mechanics.virtual-work"}为零。实际的功还要看约束自己动不动。
- 「有摩擦就不能用:term[虚功原理]{id="physics.analytical-mechanics.virtual-work-principle"}。」在固定面上纯滚动时，静摩擦力的虚功为零，照样能用。有滑动摩擦力时，把它当作:term[主动力]{id="physics.analytical-mechanics.applied-force"}处理。
- 「虚功原理只能求平衡位置，求不出约束力。」把要求的那个约束拿掉，换成大小未知的力。系统多出一种虚位移，这个力就出现在虚功里了（见第 5 题）。
