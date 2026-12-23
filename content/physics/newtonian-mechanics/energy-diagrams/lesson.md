---
id: physics.newtonian-mechanics.energy-diagrams
title: |
  势能曲线与平衡
goal: |
  会从势能曲线读出转折点和平衡位置，并判断平衡是否稳定。
prerequisites: [physics.newtonian-mechanics.potential-energy, math.calculus.concavity]
minutes: 34
summary: |
  质点只能在$U\le E$处运动；$U'=0$处平衡，$U''>0$时稳定。
status: reviewed
---

## 这一节要回答的问题

慢慢按墙上的开关，轻轻按一点就松手，它会弹回来。按过中间某个位置，不用再使劲，它自己「啪」地跳到另一边去。同一根弹簧，前半程拦着你，后半程反倒帮你。分界在哪里？

再问得宽一点。只知道:term[势能]{id="physics.newtonian-mechanics.potential-energy"}（potential energy）怎样随位置变化，不去解运动的方程。能不能看出质点在哪个范围里来回运动？能不能看出它在哪里能静止不动，静止得稳不稳？

## 讲解

### 势能曲线与转折点

这一节的质点沿$x$轴运动，只有一个:term[保守力]{id="physics.newtonian-mechanics.conservative-force"}（conservative force）$F(x)$做:term[功]{id="physics.newtonian-mechanics.work"}（work）。[力是势能的导数的相反数](lesson:physics.newtonian-mechanics.potential-energy#thm-force-from-potential)，${F(x)=-U'(x)}$。:term[机械能]{id="physics.newtonian-mechanics.mechanical-energy"}（mechanical energy）${E=\frac12mv^2+U(x)}$不变。

::anchor{id="def-potential-curve"}
:term[势能]{id="physics.newtonian-mechanics.potential-energy"}$U$随位置$x$变化的曲线叫作:term[势能曲线]{id="physics.newtonian-mechanics.potential-energy-curve"}（potential energy curve）。在同一张图上再画一条高度为$E$的水平线，质点到了$x$处，水平线比曲线高出的$E-U(x)$，就是它在那里的:term[动能]{id="physics.newtonian-mechanics.kinetic-energy"}（kinetic energy）。

读法：曲线是势能，水平线是总账，中间的空当就是动能。

为什么这样画：动能不能是负的，所以质点只能在${U(x)\le E}$的地方运动。曲线高出水平线的地方，它去不了。水平线比曲线高出越多，那里的:term[速率]{id="physics.newtonian-mechanics.speed"}（speed）越大。

一张图就把运动的范围和快慢都显示出来，不用解:term[运动方程]{id="physics.newtonian-mechanics.equation-of-motion"}（equation of motion）。

边界情况：曲线只告诉我们质点在每个位置的速率。它正往哪边走、什么时刻到那里，曲线都没有说。

::anchor{id="def-turning-point"}
${U(x)=E}$而${U'(x)\ne0}$的点，叫作:term[转折点]{id="physics.newtonian-mechanics.turning-point"}（turning point）。质点到那里:term[速度]{id="physics.newtonian-mechanics.velocity"}（velocity）变为零，然后掉头。

读法：动能在这里正好用完，质点停一下就往回走。

为什么会掉头：在转折点，动能为零，:term[力]{id="physics.newtonian-mechanics.force"}（force）$-U'(x)$却不为零。它指向$U$低的一边，也就是质点来的那一边。

有了转折点，运动的样子就看得出来：

- 质点夹在两个转折点之间，中间的$U$都低于$E$时，它就在两点之间来回运动。
- 只有一个转折点，另一边的$U$一直低于$E$时，它掉头以后就一去不回。

边界情况：如果在${U(x)=E}$的点$U'$也为零，水平线就在那里和曲线相切。那里的力是零，质点静止在那里就不会掉头。它是平衡位置，下面就讲。

### 平衡位置和稳定性

::anchor{id="def-equilibrium"}
${U'(x_0)=0}$时，:term[力]{id="physics.newtonian-mechanics.force"}${F(x_0)=0}$，静止在$x_0$的质点一直静止，$x_0$叫作平衡位置（equilibrium position）。质点不论往哪边稍稍离开，力都把它推回来的，叫作:term[稳定平衡]{id="physics.newtonian-mechanics.stable-equilibrium"}（stable equilibrium）。只要往某一边稍稍离开，力就把它推得更远的，叫作:term[不稳定平衡]{id="physics.newtonian-mechanics.unstable-equilibrium"}（unstable equilibrium）。附近的力处处为零、放在哪里都能静止的，叫作随遇平衡（neutral equilibrium）。

读法：平衡只问这一点的力是不是零。稳不稳，要问离开一点以后力往哪边推。

为什么这样定义：开关停在一头时，碰一下，弹簧把它推回来。按到半路，也有一个位置，弹簧哪边都不推，可是往哪边偏一点，弹簧就往哪边推。两处的力都是零，只看那一点分不出来，离开一点就分出来了。

边界情况有两种：

- 窗帘环套在水平的光滑杆上，放到哪里都能停住，这是随遇平衡。这时$U$在附近是常数。
- 两边可以不一样。${U=x^3}$在${x=0}$处，力是${-3x^2}$，两侧都指向左边。往右偏一点会被推回来，往左偏一点就越走越远，所以是不稳定平衡。

::anchor{id="thm-stability"}
定理：${U'(x_0)=0}$时，若${U''(x_0)>0}$，$x_0$是稳定平衡，$U$在这里取极小值（local minimum）。若${U''(x_0)<0}$，$x_0$是不稳定平衡，$U$在这里取极大值（local maximum）。

:::proof
**证明思路**：设${U''(x_0)>0}$。由[二阶导数判别法](lesson:math.calculus.concavity#thm-second-derivative-test)（second derivative test）的道理，$x$离$x_0$很近时${\frac{U'(x)}{x-x_0}>0}$。所以在$x_0$左侧${U'<0}$，右侧${U'>0}$。

力是$-U'$，左侧的力向右，右侧的力向左，都指向$x_0$，平衡是稳定的。$U$先降后升，在$x_0$取极小值。${U''(x_0)<0}$时，符号全反过来。
:::

读法：看:term[势能曲线]{id="physics.newtonian-mechanics.potential-energy-curve"}就能判断，谷底是稳定平衡，峰顶是不稳定平衡。

边界情况：${U''(x_0)=0}$时，这个判别法什么也不说，要看两侧$U'$的正负。

## 几何图像

:::anim{component="function-plot"}
range: { x: [-2, 2], y: [-0.2, 2] }
functions:
  - expr: "(x^2 - 1)^2"
    label: |
      势能$U(x)=(x^2-1)^2$
  - expr: "s"
    label: |
      机械能$E$
points:
  - { x: "-sqrt(1 + sqrt(s))", y: "s" }
  - { x: "-sqrt(1 - sqrt(s))", y: "s" }
  - { x: "sqrt(1 - sqrt(s))", y: "s" }
  - { x: "sqrt(1 + sqrt(s))", y: "s" }
sliders:
  - name: s
    min: 0.1
    max: 1.8
    step: 0.01
    default: 0.4
    label: |
      机械能$E$
:::

蓝色曲线是一条有两个谷的:term[势能曲线]{id="physics.newtonian-mechanics.potential-energy-curve"}，横轴以$\mathrm m$为单位，纵轴以$\mathrm J$为单位。橙色水平线是:term[机械能]{id="physics.newtonian-mechanics.mechanical-energy"}$E$，圆点是:term[转折点]{id="physics.newtonian-mechanics.turning-point"}。${x=\pm1}$是谷底，是:term[稳定平衡]{id="physics.newtonian-mechanics.stable-equilibrium"}。${x=0}$是峰顶，是:term[不稳定平衡]{id="physics.newtonian-mechanics.unstable-equilibrium"}。

拖动滑块，改变$E$：

- ${E<1\,\mathrm J}$时有四个转折点。质点被关在其中一个谷里，在两个圆点之间来回运动。
- ${E>1\,\mathrm J}$时，中间的两个圆点消失。质点越过峰顶，在最外面的两个圆点之间来回运动。
- ${E=1\,\mathrm J}$时，中间的圆点落在峰顶。那里是平衡位置，不算转折点。

开头的开关，简化以后就是这样一条曲线。两个谷是开和关，中间隔着一座峰。

没到峰顶时，:term[力]{id="physics.newtonian-mechanics.force"}往回推。过了峰顶，力就往另一个谷推，所以它自己跳过去。分界就在峰顶，也就是那个不稳定平衡的位置。

## 例题

### 例 1　来回运动的范围

:term[质量]{id="physics.newtonian-mechanics.mass"}（mass）$2.0\,\mathrm{kg}$的物块，在光滑水平面上连着一根弹簧。它的:term[势能]{id="physics.newtonian-mechanics.potential-energy"}是${U=2.0x^2}$，势能以$\mathrm J$为单位。$x$是弹簧的伸长量，以$\mathrm m$为单位，压缩时取负。

:term[机械能]{id="physics.newtonian-mechanics.mechanical-energy"}是$8.0\,\mathrm J$。物块在什么范围里运动？经过${x=1.0\,\mathrm m}$时，:term[速率]{id="physics.newtonian-mechanics.speed"}多大？

**为什么想到这么做**：质点只能在${U\le E}$的地方，:term[转折点]{id="physics.newtonian-mechanics.turning-point"}满足${U=E}$。某处的:term[动能]{id="physics.newtonian-mechanics.kinetic-energy"}是$E-U$，有了它就有速率。

**推导**：由${2.0x^2=8.0}$，转折点是${x=\pm2.0\,\mathrm m}$。物块在$-2.0\,\mathrm m$和$2.0\,\mathrm m$之间来回运动。

${x=1.0\,\mathrm m}$处，动能是${8.0\,\mathrm J-2.0\,\mathrm J=6.0\,\mathrm J}$，所以

$$
v=\sqrt{\frac{2\times6.0}{2.0}}\,\mathrm{m/s}\approx2.45\,\mathrm{m/s} .
$$

物块走到半路，势能只有转折点处的四分之一，动能还剩四分之三。它在中间跑得快，快到两头才明显慢下来。

### 例 2　判断平衡稳不稳

:term[质量]{id="physics.newtonian-mechanics.mass"}$1.0\,\mathrm{kg}$的质点沿$x$轴运动，:term[势能]{id="physics.newtonian-mechanics.potential-energy"}是${U=x^3-3x}$，单位同例 1。求平衡位置，并判断稳定性。

质点原来静止在:term[稳定平衡]{id="physics.newtonian-mechanics.stable-equilibrium"}位置，给它多大的:term[速度]{id="physics.newtonian-mechanics.velocity"}，它就会一去不回？

**为什么想到这么做**：平衡位置满足${U'=0}$，再看$U''$的正负。要一去不回，质点得越过另一个平衡位置那里的峰。

**推导**：由${U'=3x^2-3=0}$，平衡位置是${x=\pm1\,\mathrm m}$。再用${U''=6x}$判断：

- ${x=1}$处${U''=6>0}$，是稳定平衡，${U(1)=-2\,\mathrm J}$。
- ${x=-1}$处${U''=-6<0}$，是:term[不稳定平衡]{id="physics.newtonian-mechanics.unstable-equilibrium"}，${U(-1)=2\,\mathrm J}$。

在${x=-1}$的左边，$U$一直下降到$-\infty$。所以质点只要越过那座峰，就一去不回。峰比谷底高${2-(-2)=4\,\mathrm J}$，开始的:term[动能]{id="physics.newtonian-mechanics.kinetic-energy"}要比它多：

$$
\frac12\times1.0\times v^2>4,\qquad v>2\sqrt2\approx2.83 ,
$$

$v$以$\mathrm{m/s}$为单位。

速度向左、向右都一样。向右时，质点先冲到右边的:term[转折点]{id="physics.newtonian-mechanics.turning-point"}，再折回来。回到${x=1}$时:term[速率]{id="physics.newtonian-mechanics.speed"}和出发时一样大，还是同一个条件。

所以「稳定」只管小的扰动。推得够猛，谷底的质点照样会翻过峰去。

## 常见误区

- 「质点在:term[转折点]{id="physics.newtonian-mechanics.turning-point"}受的:term[力]{id="physics.newtonian-mechanics.force"}为零。」那里:term[速度]{id="physics.newtonian-mechanics.velocity"}为零，力不为零。正是这个力让它掉头。
- 「:term[势能]{id="physics.newtonian-mechanics.potential-energy"}为零的地方是平衡位置。」平衡看的是${U'=0}$，不看$U$的值。$U$在哪里为零，还随参考点变。
- 「:term[势能曲线]{id="physics.newtonian-mechanics.potential-energy-curve"}就是质点运动的轨迹。」它是$U$随$x$变化的图像。质点只在$x$轴上来回运动，不沿着曲线爬上爬下。
