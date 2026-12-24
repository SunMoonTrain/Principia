---
id: physics.newtonian-mechanics.circular-dynamics
title: |
  圆周运动的动力学
goal: |
  会用牛顿定律分析圆周运动，求转弯、圆锥摆等问题里需要的向心力。
prerequisites: [physics.newtonian-mechanics.circular-motion, physics.newtonian-mechanics.common-forces]
minutes: 25
summary: |
  做圆周运动的物体，合力指向圆心的分量等于$\frac{mv^2}r$。
status: reviewed
---

## 这一节要回答的问题

冬天，弯道上结了冰，轮胎几乎抓不住路面。可是有一种弯道，只要:term[速度]{id="physics.newtonian-mechanics.velocity"}（velocity）合适，汽车照样转得过去，一点也不往外滑。没有摩擦，是什么把汽车往弯道里面推？

再看用绳子拴着的小球，让它在水平面里转圈。转得越快，绳子越接近水平，却怎么也到不了水平。这又是为什么？

## 讲解

### 向心力

物体以:term[速率]{id="physics.newtonian-mechanics.speed"}（speed）$v$沿半径为$r$的圆运动时，有指向圆心的:term[向心加速度]{id="physics.newtonian-mechanics.centripetal-acceleration"}（centripetal acceleration），大小是$\frac{v^2}r$。

在:term[惯性系]{id="physics.newtonian-mechanics.inertial-frame"}（inertial frame）里，:term[牛顿第二定律]{id="physics.newtonian-mechanics.newtons-second-law"}（Newton's second law）成立。所以:term[合力]{id="physics.newtonian-mechanics.net-force"}（net force）也必须有指向圆心的分量，大小是:term[质量]{id="physics.newtonian-mechanics.mass"}（mass）乘$\frac{v^2}r$。

::anchor{id="def-centripetal-force"}
在惯性系里，物体做圆周运动时，它受的合力沿半径指向圆心的分量${F_{\mathrm n}=\frac{mv^2}r=m\omega^2r}$，叫作:term[向心力]{id="physics.newtonian-mechanics.centripetal-force"}（centripetal force）。

读法：要把物体留在圆周上，各个:term[力]{id="physics.newtonian-mechanics.force"}（force）合起来，就得往圆心拉这么多。圆的大小不变时，速率越大，要的就越多。

为什么这样定义：起了这个名字，解题时就知道该凑出多大的力。它不是一种新的力，只是按效果起的名字。:term[重力]{id="physics.newtonian-mechanics.weight"}（weight）、:term[拉力]{id="physics.newtonian-mechanics.tension"}（tension）、:term[支持力]{id="physics.newtonian-mechanics.normal-force"}（normal force）都可以出一份，合起来指向圆心的分量才是它。

边界情况有两种：

- 速率在变时，合力还有沿切线（tangent line）的分量$ma_{\mathrm t}$，$a_{\mathrm t}$是:term[切向加速度]{id="physics.newtonian-mechanics.tangential-acceleration"}（tangential acceleration）。这一部分不算向心力。
- 各个力合起来，指向圆心的分量不到$\frac{mv^2}r$，物体就守不住原来的圆，往圆外偏。超过了，就往圆里偏。

### 解题的办法

分析圆周运动的问题，按下面的顺序：

1. 找出圆周所在的平面、圆心和半径。
2. 画出物体受的每一个:term[力]{id="physics.newtonian-mechanics.force"}，不要另画一个「:term[向心力]{id="physics.newtonian-mechanics.centripetal-force"}」。
3. 把这些力分解，一个方向指向圆心，另一个方向和它垂直。
4. 指向圆心的方向，列${\sum F_{\mathrm n}=\frac{mv^2}r}$。垂直的方向，没有:term[加速度]{id="physics.newtonian-mechanics.acceleration"}（acceleration）时，:term[合力]{id="physics.newtonian-mechanics.net-force"}是零，有加速度时照:term[牛顿第二定律]{id="physics.newtonian-mechanics.newtons-second-law"}列。

## 几何图像

![两种由几个力合成向心力的情形：左边是圆锥摆，小球拴在细绳下端，在水平面内绕竖直轴转圈，绳子和竖直方向成 θ 角；小球受竖直向下的重力 G 和沿绳指向悬点的拉力 T，两者的合力水平指向圆心，就是向心力 Fn。右边是倾斜路面上转弯的汽车的横截面，路面向弯道外侧抬高，倾角为 θ；汽车受竖直向下的重力 G 和垂直于路面的支持力 N，两者的合力水平指向弯道的圆心，就是向心力 Fn](conical.svg)

左图是圆锥摆（conical pendulum）。小球只受两个:term[力]{id="physics.newtonian-mechanics.force"}：:term[重力]{id="physics.newtonian-mechanics.weight"}$\vb G$和:term[拉力]{id="physics.newtonian-mechanics.tension"}$\vb T$。它们的:term[合力]{id="physics.newtonian-mechanics.net-force"}水平指向圆心，就是:term[向心力]{id="physics.newtonian-mechanics.centripetal-force"}$\vb F_{\mathrm n}$（例 1）。

右图是倾斜弯道的横截面。汽车受重力和垂直于路面的:term[支持力]{id="physics.newtonian-mechanics.normal-force"}$\vb N$。路面倾斜，支持力也跟着倾斜，它的水平分量正好指向弯道的圆心（例 2）。

两幅图里的$\vb F_{\mathrm n}$都是合出来的，不是物体受的第三个力。

## 例题

### 例 1　圆锥摆

长$1.0\,\mathrm m$的细绳上端固定，下端拴一个小球。让小球在水平面内做:term[匀速圆周运动]{id="physics.newtonian-mechanics.uniform-circular-motion"}（uniform circular motion），绳子和竖直方向成$30^\circ$。绳子的:term[质量]{id="physics.newtonian-mechanics.mass"}和空气的作用都不计，$g$取$9.8\,\mathrm{m/s^2}$。小球转一圈要多久？

**为什么想到这么做**：圆心在悬点正下方。小球只受:term[重力]{id="physics.newtonian-mechanics.weight"}和:term[拉力]{id="physics.newtonian-mechanics.tension"}。竖直方向没有:term[加速度]{id="physics.newtonian-mechanics.acceleration"}，水平方向的:term[合力]{id="physics.newtonian-mechanics.net-force"}就是:term[向心力]{id="physics.newtonian-mechanics.centripetal-force"}。

**推导**：记绳长为$L$，绳子和竖直方向的夹角为$\theta$，圆的半径就是$L\sin\theta$。竖直、水平两个方向依次是

$$
T\cos\theta=mg,\qquad T\sin\theta=m\omega^2L\sin\theta .
$$

两式相除，得到${\omega^2=\frac g{L\cos\theta}}$。周期是

$$
\frac{2\pi}\omega=2\pi\sqrt{\frac{L\cos\theta}g}=2\pi\sqrt{\frac{1.0\times\cos30^\circ}{9.8}}\,\mathrm s\approx1.87\,\mathrm s .
$$

不到两秒转一圈。式子里没有质量：换一个质量是 2 倍的球，重力和需要的向心力都变为 2 倍，结果不变。

$\omega$越大，$\cos\theta$越小，绳子越接近水平。可是它到不了水平。绳子要是水平的，拉力就没有竖直的分量，没有东西托住小球的重力。

### 例 2　倾斜的弯道

公路弯道的半径是$100\,\mathrm m$，路面向外侧抬高，和水平面成$10^\circ$。汽车以多大的:term[速率]{id="physics.newtonian-mechanics.speed"}通过时，即使路面结冰、光滑无比，也不会向内或向外滑？$g$取$9.8\,\mathrm{m/s^2}$。

**为什么想到这么做**：路面光滑，汽车只受:term[重力]{id="physics.newtonian-mechanics.weight"}和垂直于路面的:term[支持力]{id="physics.newtonian-mechanics.normal-force"}。汽车在水平面内转弯，竖直方向:term[合力]{id="physics.newtonian-mechanics.net-force"}为零。水平方向的合力，要正好等于所需的:term[向心力]{id="physics.newtonian-mechanics.centripetal-force"}。

**推导**：记路面的倾角为$\theta$，弯道的半径为$R$。竖直、水平两个方向依次是

$$
N\cos\theta=mg,\qquad N\sin\theta=\frac{mv^2}R .
$$

两式相除，得到${v^2=gR\tan\theta}$，所以

$$
v=\sqrt{9.8\times100\times\tan10^\circ}\,\mathrm{m/s}\approx13.1\,\mathrm{m/s} .
$$

这约是$47\,\mathrm{km/h}$。开头的问题有了答案：路面斜着，支持力也就斜着，它的水平分量把汽车往弯道里面推，一点摩擦也用不着。这个不靠摩擦就能转弯的速率，叫作弯道的设计速率（design speed）。

开得更快，所需的向心力比支持力的水平分量大，在冰面上汽车就向外滑。开得更慢会怎样，见第 8 题（3）。路面不结冰时，还有摩擦帮忙，见[摩擦力](lesson:physics.newtonian-mechanics.friction)。

## 常见误区

- 「做圆周运动的物体，除了:term[重力]{id="physics.newtonian-mechanics.weight"}、:term[拉力]{id="physics.newtonian-mechanics.tension"}等，还受一个:term[向心力]{id="physics.newtonian-mechanics.centripetal-force"}。」向心力是这些:term[力]{id="physics.newtonian-mechanics.force"}的:term[合力]{id="physics.newtonian-mechanics.net-force"}的一个分量，受力分析时不能另外再画一个。
- 「物体做圆周运动，是因为向心力和:term[离心力]{id="physics.newtonian-mechanics.centrifugal-force"}（centrifugal force）平衡了。」在:term[惯性系]{id="physics.newtonian-mechanics.inertial-frame"}里没有离心力。合力也不是零，它指向圆心的分量，正是:term[向心加速度]{id="physics.newtonian-mechanics.centripetal-acceleration"}的来源。要是各个力真的平衡了，物体会沿直线匀速前进。
- 「圆锥摆转得越快，绳子越接近竖直。」恰好相反，例 1 里转得越快，绳子越接近水平。
