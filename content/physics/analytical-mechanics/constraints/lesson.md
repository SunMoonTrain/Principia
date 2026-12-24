---
id: physics.analytical-mechanics.constraints
title: |
  约束与广义坐标
goal: |
  会判断约束的类型、数出自由度，并为系统选取广义坐标。
prerequisites: [physics.newtonian-mechanics.free-body-diagrams]
minutes: 63
summary: |
  约束把坐标捆在一起，剩下的独立坐标个数就是自由度。
status: reviewed
---

## 这一节要回答的问题

冰刀只能顺着刀刃滑，不能横着走。可是滑冰的人照样到得了冰面上的任何地方，连正侧面的那一点也去得成。单摆的摆球被绷紧的绳子拴着，不许离开圆周，它就真的只能待在圆周上。同样是「不许」，为什么一个把位置锁住了，另一个却没有？

这关系到要用几个数来算。用牛顿定律算单摆，要写摆球的两个坐标，还要带上大小未知的绳子拉力。可是摆球在哪里，一个摆角就说清了。一般的系统要用几个数，这几个数又该怎么挑，才能让那些大小未知的力不再出现？

## 讲解

### 约束：事先规定好的条件

先看几个例子。

- 单摆的摆球拴在长$l$的轻绳上，在竖直平面里运动。取悬点为原点，只要绳子一直绷紧，就有${x^2+y^2=l^2}$。
- 滑块贴着倾角$\alpha$的斜面走，坐标满足${y=x\tan\alpha}$。
- 刚体里任意两个质点之间的距离不变，${|\vb{r}_i-\vb{r}_j|=c_{ij}}$。

::anchor{id="def-constraint"}
系统里各质点的位置（有时还有速度）事先必须满足的条件，叫作:term[约束]{id="physics.analytical-mechanics.constraint"}（constraint）。维持约束的力叫作:term[约束力]{id="physics.analytical-mechanics.constraint-force"}（constraint force），例如绳子的拉力、斜面的支持力、刚体内部质点之间的作用力。

读法：约束是「不许怎样」，约束力是执行这句话的力。

为什么这样定义：约束力事先不知道大小，要等运动解出来才算得出。在受力分析里，它总是多出来的未知数。可它的效果事先是知道的：绷紧的绳子不管拉力多大，摆球总在圆周上。用事先知道的条件代替事先不知道的力，是这一节的出发点。

### 完整约束与非完整约束

:term[约束]{id="physics.analytical-mechanics.constraint"}不一定是位置之间的等式，也可以是速度之间的关系。

圆柱在水平直线上纯滚动时，接触点不打滑，中心前进的距离等于边缘转过的弧长。写成速度的关系是${\dot x=R\dot\varphi}$，其中$\varphi$是圆柱转过的角度。

这个关系能积分。两边对时间积分，得${x-R\varphi=C}$，常数$C$由开始时的位置定。它又变回了坐标之间的等式。

冰刀在冰面上只能沿刀刃的方向滑，不能横着走。设刀的中点在$(x,y)$，刀刃和$x$轴的夹角是$\theta$。条件是

$$
\dot x\sin\theta-\dot y\cos\theta=0 .
$$

例 2 会说明，它怎么也积不成坐标之间的等式。

::anchor{id="def-holonomic"}
如果一个约束能写成各质点坐标和时间之间的等式${f(\vb{r}_1,\dots,\vb{r}_N,t)=0}$，并且在每个允许的位置附近，都能由这个等式解出一个坐标，它就叫作:term[完整约束]{id="physics.analytical-mechanics.holonomic-constraint"}（holonomic constraint）。做不到的，叫作:term[非完整约束]{id="physics.analytical-mechanics.nonholonomic-constraint"}（nonholonomic constraint）。

读法：完整约束直接规定能待在哪里，并且替你定下一个坐标。单摆、斜面、刚体和直线上的纯滚动都是完整约束，冰刀的约束是非完整约束。

为什么这样分：每个完整约束都能用来解出一个坐标，要描述的量就少一个。冰刀那样的约束只限制速度，不能用来减少坐标。

边界情况：不等式也是非完整约束。放在光滑球面外侧的质点，只能保证${r\ge R}$。硬要写成等式也行，例如${\max(R-r,0)=0}$，可是从它解不出任何坐标。所以定义里要有「能解出一个坐标」这半句。

这样的质点贴着球面时，可以当作${r=R}$处理。离开球面以后，这个条件就不起作用了。

### 定常约束与非定常约束

把一颗珠子套在光滑的直铁丝上，铁丝在水平面内绕它的一端以角速度$\omega$匀速转动。取转轴为原点，珠子的坐标满足${y=x\tan\omega t}$。铁丝正好和$y$轴重合时，正切没有定义，可以改用${x\sin\omega t=y\cos\omega t}$，它在任何时刻都管用。不管怎样写，:term[约束]{id="physics.analytical-mechanics.constraint"}本身都在随时间变化。

悬点上下振动的单摆也是这样。悬点在$(0,\,a\cos\Omega t)$时，摆球满足

$$
x^2+(y-a\cos\Omega t)^2=l^2 .
$$

::anchor{id="def-scleronomic"}
能写成不显含时间的等式的约束，叫作:term[定常约束]{id="physics.analytical-mechanics.scleronomic-constraint"}（scleronomic constraint）；等式里非有时间不可的，叫作:term[非定常约束]{id="physics.analytical-mechanics.rheonomic-constraint"}（rheonomic constraint）。

读法：定常约束的规矩不随时间变，非定常约束的规矩自己在变。

为什么要区分：做不做功不一样。光滑的面不动时，质点的速度沿着面，:term[约束力]{id="physics.analytical-mechanics.constraint-force"}垂直于面，所以不做功。铁丝在转时，珠子的速度还有垂直于铁丝的一份，铁丝的力就可以做功。讨论能量守恒时，这个区别会变得要紧。

边界情况：完整不完整、定常不定常，是两种互不相干的分法。转动铁丝的约束是:term[完整约束]{id="physics.analytical-mechanics.holonomic-constraint"}，同时是非定常约束。冰刀的约束是非完整的，式子里却没有时间。

### 自由度

平面单摆的摆球有两个坐标，一个:term[约束]{id="physics.analytical-mechanics.constraint"}把它们捆在一起，只剩一个能独立变化的量。再把第二个摆挂在第一个摆球下面，就成了双摆。两个摆球一共 4 个坐标，两根杆各给一个约束，剩下 2 个能独立变化的量。

::anchor{id="def-dof"}
由$N$个质点组成、受$k$个相互独立的:term[完整约束]{id="physics.analytical-mechanics.holonomic-constraint"}的系统，:term[自由度]{id="physics.analytical-mechanics.degrees-of-freedom"}（degrees of freedom）是${n=3N-k}$，也就是确定系统的位置所需的独立坐标的个数。所有质点都在同一个固定平面内运动时，把$3N$换成$2N$。

读法：先数坐标，每有一个管用的约束就减 1。

为什么强调「相互独立」：能由别的约束推出来的约束，不能再减一次。例如平面上四个质点，用杆连成刚性的正方形。四条边、两条对角线，一共 6 个距离约束。

可是四条边加一条对角线，已经把形状定死，第二条对角线的长度是推出来的。所以它的自由度是${2\times4-5=3}$，而不是${8-6=2}$。这 3 个是平移的两个方向，再加一个转角。

三维空间里的刚体也要这样小心地数。质点再多，它的自由度也只有 6 个，证明见第 5 题。

边界情况：:term[非完整约束]{id="physics.analytical-mechanics.nonholonomic-constraint"}不在这个式子里，它不能用来解出任何一个坐标。冰刀受了约束，确定它的位置仍要$x$、$y$、$\theta$三个数。

### 广义坐标

知道了要几个数，再来挑这几个数。三个例子各是：

- 单摆用摆角$\theta$，从竖直向下的方向量起。取$y$轴竖直向上，摆球在${x=l\sin\theta}$、${y=-l\cos\theta}$。
- 双摆用两个摆角$\theta_1$、$\theta_2$。
- 水平面内转动的铁丝上的珠子，用它到转轴的距离$s$。它在${x=s\cos\omega t}$、${y=s\sin\omega t}$。

这几种写法有个共同点：不管这些数取什么值，:term[约束]{id="physics.analytical-mechanics.constraint"}都自动满足。

::anchor{id="def-generalized-coordinates"}
能唯一确定系统的位置、彼此独立、个数等于:term[自由度]{id="physics.analytical-mechanics.degrees-of-freedom"}$n$的一组数$q_1,\dots,q_n$，叫作:term[广义坐标]{id="physics.analytical-mechanics.generalized-coordinates"}（generalized coordinates）。每个质点的位置都写成它们和时间的函数${\vb{r}_i=\vb{r}_i(q_1,\dots,q_n,t)}$，并且对任意的$q_1,\dots,q_n$，约束都自动成立。

读法：报出这$n$个数和时刻，每个质点在哪里就都知道了。

为什么这样定义：用了广义坐标，约束就被「吃掉」了。每个$q_j$都能随意变化，不会破坏约束，后面推导运动方程全靠这一点。广义坐标不必是长度，角度、甚至几个角度的组合都可以。有:term[非定常约束]{id="physics.analytical-mechanics.rheonomic-constraint"}时，$\vb{r}_i$可以显含$t$，转动铁丝上的珠子就是这样。

两个反例，都是单摆：

- 只用$x$不行。同一个$x$对应圆周上${y=\pm\sqrt{l^2-x^2}}$上下两个位置，确定不了是哪一个。
- 用$\theta$和$x$两个数也不行。知道了$\theta$，$x$就定了，它们不独立。

::anchor{id="def-configuration-space"}
广义坐标所有可能取值组成的空间，叫作:term[位形空间]{id="physics.analytical-mechanics.configuration-space"}（configuration space）。系统的每一个位置是位形空间里的一个点，系统的运动是位形空间里的一条曲线。

读法：真实空间里可能有许多质点在动，位形空间里始终只有一个点在动。

为什么这样定义：有了它，就能把整个系统的运动当成一个点的运动来谈。

边界情况：两组不同的数可能是同一个位置，要把它们当作同一个点。把单摆的绳换成能绕一整圈的轻杆，$\theta$和${\theta+2\pi}$就是同一个位置。所以它的位形空间是一个圆，不是一条直线。双摆的位形空间要用两个摆角，下面的几何图像画出了它的样子。

## 几何图像

![双摆和它的位形空间：正方形的对边粘起来是环面](configuration-space.svg)

左边是用杆连成的双摆，两个摆角$\theta_1$、$\theta_2$确定了两个摆球的位置。

右边是它的:term[位形空间]{id="physics.analytical-mechanics.configuration-space"}。横轴是$\theta_1$，纵轴是$\theta_2$。两条轴都走一整圈，从$-\pi$到$\pi$。左图的位置，就是右图里的那个点。

$-\pi$和$\pi$是同一个角度，所以正方形的左右两边要粘在一起，上下两边也要粘在一起。箭头一样的两条边互相粘。粘出来是一个:term[环面]{id="math.topology.torus"}（torus），样子像轮胎的表面。

右图的曲线从右边出去，又从左边进来。从上边出去，又从下边进来。它其实是一条没有断开的曲线。

## 例题

### 例 1　滑块下面挂着的摆

桥式起重机的小车沿导轨走，下面吊着货物。把它简化一下。质量$M$的滑块在光滑的水平导轨上滑动，下面用长$l$的轻杆挂着质量$m$的摆球。摆在竖直平面内摆动。

数出这个系统的:term[自由度]{id="physics.analytical-mechanics.degrees-of-freedom"}，选好:term[广义坐标]{id="physics.analytical-mechanics.generalized-coordinates"}，写出滑块和摆球的位置。

**为什么想到这么做**：先数坐标，再数:term[约束]{id="physics.analytical-mechanics.constraint"}。滑块和摆球都在一个竖直平面里，各有 2 个坐标。导轨和轻杆各给一个约束，剩下 2 个独立的量。最自然的选择是滑块的位置和摆的角度，它们一定，别的坐标就跟着定了。

**推导**：取导轨为$x$轴，$y$轴竖直向上。滑块的坐标是$(x_1,y_1)$，摆球的坐标是$(x_2,y_2)$，一共 4 个。它们满足两个相互独立的约束

$$
y_1=0,\qquad (x_2-x_1)^2+(y_2-y_1)^2=l^2 ,
$$

所以自由度是${2\times2-2=2}$。取滑块的位置$x$和摆杆偏离竖直向下方向的角度$\theta$为广义坐标，则

$$
\vb{r}_1=(x,\ 0),\qquad \vb{r}_2=(x+l\sin\theta,\ -l\cos\theta).
$$

代回去检验。${y_1=0}$成立。第二个约束的左边是

$$
(l\sin\theta)^2+(-l\cos\theta)^2=l^2 ,
$$

不管$x$和$\theta$取什么值都成立。

这说明小车跑到哪里、货物摆到哪里，两个数就报全了。导轨的支持力和杆的拉力多大，这里一次也没有问到。

### 例 2　冰刀的约束积不出来

冰刀在冰面上滑行，用刀的中点$(x,y)$和刀刃与$x$轴的夹角$\theta$描述它的位置。刀刃只能沿着自己的方向走：

$$
\dot x\sin\theta-\dot y\cos\theta=0 .
$$

说明这是:term[非完整约束]{id="physics.analytical-mechanics.nonholonomic-constraint"}：找不到不是常数的函数$f(x,y,\theta)$，使冰刀按这个条件怎么滑，$f$都保持不变。

**为什么想到这么做**：如果:term[约束]{id="physics.analytical-mechanics.constraint"}能写成坐标之间的等式${f(x,y,\theta)=C}$，冰刀就只能待在$(x,y,\theta)$空间里的一张曲面上，到不了曲面外面的位置。所以只要找到一种滑法，能从任意位置到达任意位置，这样的曲面就不存在。滑冰的人都知道怎么做：原地转身，顺着刀刃直滑，再转身。

**推导**：设冰刀从$(x_0,y_0,\theta_0)$出发，要到$(x_1,y_1,\theta_1)$。分三步走：

1. 原地转到正对点$(x_1,y_1)$的方向$\theta^*$。这时${\dot x=\dot y=0}$，约束成立。
2. 顺着$\theta^*$方向直滑到$(x_1,y_1)$。速度平行于$(\cos\theta^*,\sin\theta^*)$，代进去得${\dot x\sin\theta^*-\dot y\cos\theta^*=0}$，约束也成立。
3. 原地转到$\theta_1$，约束同样成立。

于是任意两个位置之间，都有满足约束的运动。如果函数$f(x,y,\theta)$沿所有满足约束的运动都不变，它在所有位置上就取同一个值，只能是常数。

等式里带上时间也没有用。这三步可以走得任意快，所以在出发以后的每一个时刻，冰刀都可能在任何位置。要是有等式${f(x,y,\theta,t)=0}$，它就得对所有位置都成立，从它解不出任何坐标。

这就回答了开头的问题。绷紧的绳子不许的是位置：圆周以外的点，摆球一刻也不能待。冰刀不许的只是速度：此刻不能横着走，转个身、绕一下，侧面的那一点照样到得了。所以前一种「不许」减少一个坐标，后一种一个也不减。

## 常见误区

- 「:term[约束]{id="physics.analytical-mechanics.constraint"}越多，:term[自由度]{id="physics.analytical-mechanics.degrees-of-freedom"}越少。」只有相互独立的:term[完整约束]{id="physics.analytical-mechanics.holonomic-constraint"}才各减一个自由度，刚性正方形的第二条对角线就是多余的。
- 「弹簧也是约束。」弹簧的长度会变。它给的是随位置变化的已知的力，不是事先规定好的条件，连上弹簧不改变自由度。
- 「速度之间的约束都是:term[非完整约束]{id="physics.analytical-mechanics.nonholonomic-constraint"}。」要看能不能积分。直线上的纯滚动${\dot x=R\dot\varphi}$能积成${x-R\varphi=C}$，是完整约束。
- 「有了:term[广义坐标]{id="physics.analytical-mechanics.generalized-coordinates"}，质点的位置就不显含时间。」有:term[非定常约束]{id="physics.analytical-mechanics.rheonomic-constraint"}时，$\vb{r}_i$可以显含$t$，例如转动铁丝上的珠子${x=s\cos\omega t}$。
