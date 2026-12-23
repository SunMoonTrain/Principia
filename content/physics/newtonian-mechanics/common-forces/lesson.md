---
id: physics.newtonian-mechanics.common-forces
title: |
  常见的力
goal: |
  会写出重力、弹簧的弹力、支持力和拉力的大小和方向。
prerequisites: [physics.newtonian-mechanics.newtons-laws]
minutes: 33
summary: |
  重力是$mg$；弹簧的弹力是$kx$；支持力、拉力的大小要由运动来定。
status: reviewed
---

## 这一节要回答的问题

站在体重秤上坐电梯。电梯刚往上开的那一两秒，示数会多出几千克，快到顶层时又会少几千克。人没有变胖变瘦，地球拉他的:term[力]{id="physics.newtonian-mechanics.force"}（force）也没有变。秤量的到底是什么？

要用牛顿定律算运动，先得找出物体受了哪些力。桌上的书、挂着的灯、拉长的弹簧，各受到哪些力，有多大，指向哪里？

## 讲解

### 重力

::anchor{id="def-weight"}
地面附近，地球对:term[质量]{id="physics.newtonian-mechanics.mass"}（mass）为$m$的物体的:term[吸引力]{id="physics.newtonian-mechanics.force"}$\vb G=m\vb g$叫作:term[重力]{id="physics.newtonian-mechanics.weight"}（weight），方向竖直向下，$\vb g$是:term[重力加速度]{id="physics.newtonian-mechanics.gravitational-acceleration"}（gravitational acceleration）。

读法：$1\,\mathrm{kg}$的东西，地球约用$9.8\,\mathrm N$的力往下拉它。

为什么这样定义：物体自由下落时只受地球的吸引，:term[加速度]{id="physics.newtonian-mechanics.acceleration"}（acceleration）是$\vb g$。由:term[牛顿第二定律]{id="physics.newtonian-mechanics.newtons-second-law"}（Newton's second law），这个力就是$m\vb g$。在同一个地方，各种物体的$g$相同，所以重力和质量成正比。

边界情况：$g$随地点略有不同，重力也跟着变。在月球上，重力改指月球的吸引，约为地球上的$\frac16$。这里也没有计地球的自转，它带来的差别很小，见[地球自转的效应](lesson:physics.newtonian-mechanics.earth-rotation)。

### 弹力和胡克定律

::anchor{id="def-elastic"}
物体发生形变后，要恢复原状而对和它接触的物体施加的:term[力]{id="physics.newtonian-mechanics.force"}，叫作:term[弹力]{id="physics.newtonian-mechanics.elastic-force"}（elastic force）。

读法：被拉长、压弯的东西想弹回去，就会推或拉挡着它的东西。这个力就是弹力。

为什么这样定义：绳子、弹簧、桌面推拉别的物体，都是因为自己被拉伸或压缩了。只要还没有压坏、拉坏，形变越大，弹力越大，方向指向恢复原状的一侧。

边界情况：桌面的形变小得看不出来，它的弹力却可以很大。

::anchor{id="def-hooke"}
:term[胡克定律]{id="physics.newtonian-mechanics.hookes-law"}（Hooke's law）：形变不太大时，弹簧伸长或压缩$x$，弹力的大小是$F=kx$，方向沿着弹簧、指向恢复原长的一侧。比例系数$k$叫作:term[劲度系数]{id="physics.newtonian-mechanics.spring-constant"}（spring constant），单位是$\mathrm{N/m}$。

读法：$k$说的是，照这个比例，把弹簧拉长（或压短）一米要用多少牛顿的力。伸长变为原来的两倍，弹力也变为两倍。

为什么这样定义：实验发现，形变不太大时弹力和形变成正比。$k$只由弹簧本身决定，越硬的弹簧$k$越大。

边界情况：拉得太长、超过了弹性限度（elastic limit），弹簧就不再遵守这个规律，松手后也回不到原长。

### 支持力和拉力

::anchor{id="def-normal"}
物体压在支持面上时，支持面对它的:term[弹力]{id="physics.newtonian-mechanics.elastic-force"}叫作:term[支持力]{id="physics.newtonian-mechanics.normal-force"}（normal force），方向垂直于接触面、指向被支持的物体。

读法：面被压得陷下去一点点，就往回顶，顶的方向和面垂直。

为什么这样定义：支持面只能推、不能拉，推的方向垂直于接触面。沿着接触面的作用是另一种:term[力]{id="physics.newtonian-mechanics.force"}，见[摩擦力](lesson:physics.newtonian-mechanics.friction)。

支持力没有$kx$那样现成的式子。它的大小事先不知道，要由物体的运动和其他力，用牛顿定律算出来（例 1）。这类力在分析力学里叫:term[约束力]{id="physics.analytical-mechanics.constraint-force"}（constraint force），为什么这样叫，见第 7 题。

边界情况：先当物体没有离开支持面来算，要是算出的支持力小于零，说明它其实已经离开了。这时支持力是零。

::anchor{id="def-tension"}
绳子被拉紧时，对两端物体的弹力叫作:term[拉力]{id="physics.newtonian-mechanics.tension"}（tension），方向沿着绳子、指向绳子中间。:term[质量]{id="physics.newtonian-mechanics.mass"}可以不计的绳子叫作:term[轻绳]{id="physics.newtonian-mechanics.light-string"}（light string）。轻绳中间没有挂东西、也不受摩擦时，它各处的拉力一样大。

读法：绳子只会往自己这边拉。轻绳中间不碰别的东西时，把一头的拉力原样传到另一头。

为什么这样定义：绳子只能拉、不能推，拉的方向只能沿着绳子。再看轻绳的任何一段，它的质量是零，又没有别的东西沿着绳子拉它。由:term[牛顿第二定律]{id="physics.newtonian-mechanics.newtons-second-law"}，这一段两端受的拉力必须大小相等，所以拉力处处相同。

边界情况：绳子松弛时拉力为零。绳子绕过粗糙的柱子时，两边的拉力可以不同。绳子的质量不能忽略时，各处的拉力一般也不同（第 5 题）。

## 几何图像

![三种常见的力：左边，书静止在桌面上，受竖直向下的重力 G 和桌面竖直向上的支持力 N，两者大小相等。中间，小球用细绳挂着静止，受竖直向下的重力 G 和绳子沿绳向上的拉力 T。右边，弹簧左端固定，右端连着木块，弹簧被拉长了 x，对木块的弹力 F 指向左边，也就是弹簧恢复原长的方向，大小是 kx](forces.svg)

左图：书静止在桌面上，:term[重力]{id="physics.newtonian-mechanics.weight"}$\vb G$和:term[支持力]{id="physics.newtonian-mechanics.normal-force"}$\vb N$大小相等、方向相反，:term[合力]{id="physics.newtonian-mechanics.net-force"}（net force）为零。这两个:term[力]{id="physics.newtonian-mechanics.force"}都作用在书上，不是一对作用力和反作用力。

中图：小球挂在:term[轻绳]{id="physics.newtonian-mechanics.light-string"}下静止，:term[拉力]{id="physics.newtonian-mechanics.tension"}$\vb T$和重力平衡。

右图：弹簧被拉长$x$，对木块的:term[弹力]{id="physics.newtonian-mechanics.elastic-force"}指向恢复原长的一侧，大小是$kx$。

## 例题

### 例 1　电梯里的体重秤

:term[质量]{id="physics.newtonian-mechanics.mass"}$60\,\mathrm{kg}$的人站在电梯里的体重秤上，$g$取$9.8\,\mathrm{m/s^2}$。电梯以$1.2\,\mathrm{m/s^2}$的:term[加速度]{id="physics.newtonian-mechanics.acceleration"}向上加速时，秤的示数（秤对人的:term[支持力]{id="physics.newtonian-mechanics.normal-force"}）是多少？

**为什么想到这么做**：人只受:term[重力]{id="physics.newtonian-mechanics.weight"}和秤的支持力，两者的:term[合力]{id="physics.newtonian-mechanics.net-force"}等于质量乘加速度。取向上为正，列:term[牛顿第二定律]{id="physics.newtonian-mechanics.newtons-second-law"}。

**推导**：${N-mg=ma}$，所以

$$
N=m(g+a)=60\times(9.8+1.2)=660\,\mathrm N .
$$

静止时加速度是零，示数是$588\,\mathrm N$。现在多了$72\,\mathrm N$，正是这一份力让人跟着电梯向上加速。

真的体重秤把力除以$g$，换成千克来显示。于是电梯刚往上开时，$60\,\mathrm{kg}$变成约$67\,\mathrm{kg}$。快到顶层时电梯在减速，加速度向下，示数就比$60\,\mathrm{kg}$小。

所以秤量的不是重力，是它自己推人的力。在地面上站着不动，加速度是零，两者一样大，才可以拿它称体重。

### 例 2　串联的两根弹簧

:term[劲度系数]{id="physics.newtonian-mechanics.spring-constant"}为$k_1$、$k_2$的两根轻弹簧首尾相接，上端固定，下端挂:term[质量]{id="physics.newtonian-mechanics.mass"}为$m$的物体。静止时一共伸长多少？把它们当作一根弹簧，劲度系数是多少？

**为什么想到这么做**：质量不计的弹簧和:term[轻绳]{id="physics.newtonian-mechanics.light-string"}一样，各处的:term[弹力]{id="physics.newtonian-mechanics.elastic-force"}相同。所以两根弹簧受的:term[拉力]{id="physics.newtonian-mechanics.tension"}都等于物体的:term[重力]{id="physics.newtonian-mechanics.weight"}。

**推导**：物体静止，弹簧对它的弹力等于$mg$。两根弹簧各伸长$\frac{mg}{k_1}$、$\frac{mg}{k_2}$，一共伸长

$$
mg\Bigl(\frac1{k_1}+\frac1{k_2}\Bigr).
$$

当作一根弹簧，$k$等于$mg$除以总的伸长，

$$
k=\frac{k_1k_2}{k_1+k_2} .
$$

它比$k_1$、$k_2$都小。同样的力把两根都拉长了，伸长加在一起，所以串起来比每一根都软。

## 常见误区

- 「:term[支持力]{id="physics.newtonian-mechanics.normal-force"}总等于:term[重力]{id="physics.newtonian-mechanics.weight"}。」电梯加速时（例 1）、在斜面上、有别的:term[力]{id="physics.newtonian-mechanics.force"}压着时，两者一般都不相等。
- 「书受的重力和支持力是一对作用力和反作用力。」它们都作用在书上。支持力的反作用力，是书对桌面向下的:term[弹力]{id="physics.newtonian-mechanics.elastic-force"}。重力的反作用力，是书对地球的吸引。
- 「弹簧拉得越长，:term[劲度系数]{id="physics.newtonian-mechanics.spring-constant"}越大。」$k$是弹簧自己的性质，拉长时变大的是弹力$kx$。
