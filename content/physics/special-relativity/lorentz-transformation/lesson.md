---
id: physics.special-relativity.lorentz-transformation
title: |
  洛伦兹变换
goal: |
  会由两条基本假设推出洛伦兹变换，并用它在两个参考系之间换算事件的坐标。
prerequisites: [physics.special-relativity.length-contraction, math.linear-algebra.determinant, math.linear-algebra.matrix-inverse]
minutes: 40
summary: |
  $t'=\gamma(t-vx/c^2)$，$x'=\gamma(x-vt)$：一组公式换算同一个事件的坐标。
status: reviewed
---

## 这一节要回答的问题

一艘飞船以$0.6c$飞过地球。前方有一个探测器，离地球 1 光秒（light-second），也就是光在$1\,\mathrm s$里走的距离。按地球上的钟，飞船飞过后$2\,\mathrm s$，探测器闪了一下灯。

飞船上的人用自己的钟和尺子来记，灯是飞过地球之后多久亮的？

不是$2\,\mathrm s$。照:term[时间延缓]{id="physics.special-relativity.time-dilation"}（time dilation）去乘或者除以:term[洛伦兹因子]{id="physics.special-relativity.lorentz-factor"}（Lorentz factor），也都不对。这两件事在地球上看不在同一地点，在飞船上看也不在。那该怎么算？

## 讲解

### 推导

飞过地球、闪灯，都是:term[事件]{id="physics.special-relativity.event"}（event）。要找的是一组公式，把一个事件在地球参考系（frame of reference）里的坐标，换成它在飞船参考系里的坐标。

把两个:term[惯性系]{id="physics.special-relativity.inertial-frame"}（inertial frame）记作$S$和$S'$，它们处于:term[标准位形]{id="physics.special-relativity.standard-configuration"}（standard configuration）。同一个事件$E$，在$S$里的坐标是$(t,x,y,z)$。它在$S'$里的坐标都带一撇，是$(t',x',y',z')$。

牛顿力学的答案是[伽利略变换](lesson:physics.newtonian-mechanics.relative-motion#thm-galilean)（Galilean transformation）。那条定理要求的条件有：

- 相对速度不变，坐标轴始终互相平行，计时零点时两个原点重合。标准位形满足这些。
- 两边量得的时间、长度都一样。这一条已经保不住了：时间会延缓，长度会收缩。

所以要重新推。横向长度[不变](lesson:physics.special-relativity.time-dilation#thm-transverse-length)，所以${y'=y}$，${z'=z}$。剩下的，是由$(t,x)$求$(t',x')$。

::anchor{id="thm-lorentz"}
定理（:term[洛伦兹变换]{id="physics.special-relativity.lorentz-transformation"}，Lorentz transformation）：惯性系$S'$相对$S$以速度$v$（$|v|<c$）处于标准位形时，同一个事件在两个惯性系里的坐标满足$t'=\gamma\bigl(t-\frac{vx}{c^2}\bigr)$，$x'=\gamma(x-vt)$，$y'=y$，$z'=z$，其中$\gamma=\frac{1}{\sqrt{1-v^2/c^2}}$。

读法：一件事在哪里、什么时候发生，$S$记四个数。把这四个数代进公式，就是$S'$会记下的四个数。新的时刻不只由原来的时刻决定，还和这件事发生在哪里有关。

:::proof
**证明**：${v=0}$时两个惯性系重合，公式成立。下面设${v\ne0}$。

先求$x'$，在$S$里看。时刻$t$，$S'$的原点走到了$vt$处。事件$E$发生在$x$处。沿$x$轴方向，两处相距$|x-vt|$。

换到$S'$里，这两处都不动，沿$x'$轴方向相距$|x'|$。所以这是一段在$S'$里静止的线段，:term[固有长度]{id="physics.special-relativity.proper-length"}（proper length）是$|x'|$。上面是在$S$的同一时刻记下它的两端的，由:term[长度收缩]{id="physics.special-relativity.length-contraction"}（length contraction），

$$
|x-vt|=\frac{|x'|}\gamma .
$$

再定正负号。设想一只在$S$里静止的钟，先后遇到这两个点。谁先遇到它，两个惯性系的说法一样，因为由:term[时间延缓]{id="physics.special-relativity.time-dilation"}，时间间隔只差一个正的倍数。

先遇到钟的，在两边都是沿$v$的方向靠前的那个点。所以$x-vt$和$x'$同号，得${x'=\gamma(x-vt)}$。

再从$S'$看。$S$的原点以速度$-v$运动。时刻$t'$，它走到了$-vt'$处。从它到$E$发生的地点，是一段在$S$里静止的线段，固有长度是$|x|$。

由:term[相对性原理]{id="physics.special-relativity.principle-of-relativity"}（principle of relativity），$S'$里的长度收缩公式相同，照样推一遍，得${x=\gamma(x'+vt')}$。

从这个式子解出$t'$，再代入$x'$：

$$
t'=\frac{x}{\gamma v}-\frac{x'}{v}=\frac{x}{\gamma v}-\frac{\gamma(x-vt)}{v}=\gamma t+\frac{x}{v}\Bigl(\frac1\gamma-\gamma\Bigr) .
$$

由${\gamma^2-1=\gamma^2\frac{v^2}{c^2}}$，括号里等于$-\gamma\frac{v^2}{c^2}$，所以${t'=\gamma\bigl(t-\frac{vx}{c^2}\bigr)}$。
:::

拿光来检验。${t=0}$时从原点出发、沿$x$轴正方向的光满足${x=ct}$，代入得

$$
x'=\gamma(c-v)t,\qquad t'=\gamma\Bigl(1-\frac vc\Bigr)t .
$$

两者之比正是$c$，$S'$里光速仍是$c$。朝反方向的光同样。别的方向的光，见[间隔不变](lesson:physics.special-relativity.spacetime-interval#thm-interval-invariance)的定理。

反过来，也可以由$S'$的坐标求$S$的坐标。只要把$v$换成$-v$，带撇和不带撇的量对调。这叫逆变换：

$$
t=\gamma\Bigl(t'+\frac{vx'}{c^2}\Bigr),\qquad x=\gamma(x'+vt') .
$$

这正是相对性原理要求的：两个惯性系的地位对称。

边界情况：如果${t=t'=0}$时两个原点没有重合，这组公式就不能直接用在坐标上。坐标轴仍互相平行、相对运动仍沿$x$轴时，它对两个事件的坐标差照样成立。

### 矩阵形式

用$ct$代替$t$作时间坐标，两个坐标的单位都是长度。记${\beta=\frac vc}$，变换写成

$$
\begin{pmatrix}ct'\\x'\end{pmatrix}=\begin{pmatrix}\gamma&-\gamma\beta\\-\gamma\beta&\gamma\end{pmatrix}\begin{pmatrix}ct\\x\end{pmatrix} .
$$

这是一个线性变换（linear transformation），矩阵记作$\Lambda(\beta)$。里面只有速度，没有:term[事件]{id="physics.special-relativity.event"}的坐标，所以一个矩阵管得到所有的事件。它的行列式（determinant）是多少，见第 2 题。

逆矩阵（inverse matrix）是$\Lambda(-\beta)$，和逆变换把$v$换成$-v$一致。直接相乘就能验证，$\Lambda(\beta)\Lambda(-\beta)$是单位矩阵（identity matrix）。白话说，换过去，再以相反的速度换回来，等于没有换。

以后常用$(ct,x,y,z)$作事件的坐标。讲:term[四维矢量]{id="physics.special-relativity.four-vector"}（four-vector）时，$ct$就是第$0$个分量。

### 低速时回到伽利略变换

${|v|\ll c}$时，${\gamma\approx1}$，所以${x'\approx x-vt}$，回到伽利略变换的样子。时间那一式里，还多出一个$\frac{vx}{c^2}$。能不能略去，要看它有多大。

把它写成$\frac vc\cdot\frac xc$。$\frac xc$是光走过这段距离的时间，在日常的距离上本来就很短。再乘上很小的$\frac vc$，就更短了，跑步、开车、看手表都不必管它。

不过它不是零。精密的原子钟（atomic clock）在意这么小的差别。距离极远时，$\frac xc$很大，它也不能略去。

所以，伽利略变换是:term[洛伦兹变换]{id="physics.special-relativity.lorentz-transformation"}在速度远小于光速、距离又不太大时的近似。牛顿力学在这个范围里继续有效。

## 几何图像

:::anim{component="function-plot"}
range: { x: [-0.95, 0.95], y: [-6, 9] }
functions:
  - expr: "(a - b*x)/sqrt(1 - x^2)"
    label: |
      $ct'$
  - expr: "(b - a*x)/sqrt(1 - x^2)"
    label: |
      $x'$
  - expr: "b - a*x"
    label: |
      伽利略变换的$x'$
sliders:
  - name: a
    min: 0
    max: 4
    step: 0.1
    default: 2.5
    label: |
      事件在$S$里的$ct$
  - name: b
    min: -3
    max: 3
    step: 0.1
    default: 1.2
    label: |
      事件在$S$里的$x$
:::

两个滑块定下$S$里的一个:term[事件]{id="physics.special-relativity.event"}。横轴是$S'$的速度${\beta=\frac vc}$，三条曲线是这个事件在$S'$里的坐标。

先比较$x'$的两条线。$|\beta|$小时，:term[洛伦兹变换]{id="physics.special-relativity.lorentz-transformation"}的曲线贴着伽利略变换的直线。它们如果穿过横轴，就在同一处穿过，因为两个式子里${x'=0}$都是${x=vt}$。$|\beta|$接近 1 时，两者一般就差得很远了。

再看$x'$的曲线和横轴的交点。事件在$S$里${|x|<ct}$时，这个交点满足${|\beta|<1}$：有一个:term[惯性系]{id="physics.special-relativity.inertial-frame"}里，事件就发生在原点处。这时$ct'$的曲线正好取最小值，它的意义见[时空间隔与固有时](lesson:physics.special-relativity.spacetime-interval)。

## 例题

### 例 1　从一组公式得到三个效应

用:term[洛伦兹变换]{id="physics.special-relativity.lorentz-transformation"}重新推出:term[同时的相对性]{id="physics.special-relativity.relativity-of-simultaneity"}（relativity of simultaneity）、:term[时间延缓]{id="physics.special-relativity.time-dilation"}和:term[长度收缩]{id="physics.special-relativity.length-contraction"}。

**为什么想到这么做**：以前每个效应都要专门设计一个思想实验（thought experiment）。其实它们说的都是两个:term[事件]{id="physics.special-relativity.event"}的坐标差。洛伦兹变换是线性的，坐标差满足同样的公式：

$$
\Delta t'=\gamma\Bigl(\Delta t-\frac{v\Delta x}{c^2}\Bigr),\qquad \Delta x'=\gamma(\Delta x-v\Delta t) .
$$

只要在合适的:term[惯性系]{id="physics.special-relativity.inertial-frame"}里，令某个差为零。

**推导**：设${v\ne0}$。

- 同时的相对性：两个事件在$S$里同时，${\Delta t=0}$，但沿运动方向分开了一段$\Delta x$。第一式给出${\Delta t'=-\frac{\gamma v\Delta x}{c^2}}$，不是零。
- 时间延缓：两个事件在$S'$里同地，${\Delta x'=0}$。由逆变换，${\Delta t=\gamma\bigl(\Delta t'+\frac{v\Delta x'}{c^2}\bigr)=\gamma\Delta t'}$。
- 长度收缩：杆在$S'$里静止，长$L$，所以${\Delta x'=L}$。在$S$里同时记两端，${\Delta t=0}$。第二式给出${L=\gamma\Delta x}$，即${\Delta x=\frac{L}{\gamma}}$。

三个效应是同一组公式的三种特殊情形，差别只在让哪一个差为零。两个事件在两边都既不同时、又不同地时，三个现成的结论都用不上，要用整组公式。

### 例 2　换算两个事件

回到开头。地球参考系是$S$，飞船参考系是$S'$，以$0.6c$处于:term[标准位形]{id="physics.special-relativity.standard-configuration"}。

:term[事件]{id="physics.special-relativity.event"} A 是飞船飞过地球，发生在原点、${t=0}$。事件 B 是闪灯，发生在${t=2\,\mathrm s}$、${x=1}$光秒。求两个事件在$S'$里的坐标，B 在 A 之后吗？

**为什么想到这么做**：直接代公式。时间用秒、距离用光秒时${c=1}$，公式化成${t'=\gamma(t-\beta x)}$和${x'=\gamma(x-\beta t)}$，最省事。

**推导**：${\gamma=\frac{1}{0.8}=1.25}$。A 在$S'$里仍是$(0,0)$。再算 B：

$$
\begin{aligned}
t'&=1.25\times(2-0.6\times1)=1.75\,\mathrm s ,\\
x'&=1.25\times(1-0.6\times2)=-0.25\,\text{光秒} .
\end{aligned}
$$

飞船上的人说，灯是飞过地球之后$1.75\,\mathrm s$亮的，那时它已经在飞船后方$0.25$光秒处。在后方并不奇怪：按地球的记录，$2\,\mathrm s$里飞船走了$1.2$光秒，早就越过了探测器。

只记得:term[时间延缓]{id="physics.special-relativity.time-dilation"}的人，会拿$2\,\mathrm s$去乘或者除以$1.25$。得到的是$2.5\,\mathrm s$或$1.6\,\mathrm s$，两个都不对。

差别来自$\frac{vx}{c^2}$这一项。两件事不在同一地点，两边对「同时」的说法不同，也要算进去。

两个:term[惯性系]{id="physics.special-relativity.inertial-frame"}对时间、距离的说法都不同，但都同意 B 在 A 之后。先后次序会不会颠倒，见[时空图与光锥](lesson:physics.special-relativity.spacetime-diagrams)。

## 常见误区

- 「$t'$只依赖$t$。」公式里还有$\frac{vx}{c^2}$，$t'$和:term[事件]{id="physics.special-relativity.event"}发生的位置也有关。这一项正是:term[同时的相对性]{id="physics.special-relativity.relativity-of-simultaneity"}。
- 「:term[洛伦兹变换]{id="physics.special-relativity.lorentz-transformation"}只是数学上换个坐标，不对应可测量的东西。」$(t,x)$是$S$里:term[同步]{id="physics.special-relativity.synchronization"}（synchronized）的钟和静止的尺子记下的读数。$(t',x')$是$S'$里的钟和尺子记下的。洛伦兹变换说的是两套实际读数之间的关系。
- 「把${x'=\gamma(x-vt)}$对$t$求导，就得到质点在$S'$里的速度。」速度是$\frac{\dd x'}{\dd t'}$，要对$S'$自己的时间求导。$t'$也随$t$和$x$变化，要连同它一起变换，见[速度变换](lesson:physics.special-relativity.velocity-transformation)。
- 「$v$可以等于$c$，那就是光的参考系。」在那样的参考系里，同方向的光就不动了，可是光速在每个:term[惯性系]{id="physics.special-relativity.inertial-frame"}里都是$c$。所以没有一个惯性系相对另一个以光速运动。公式也看得出来，${v=c}$时$\gamma$没有定义。
