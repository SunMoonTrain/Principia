---
id: physics.newtonian-mechanics.relative-motion
title: |
  参考系与相对运动
goal: |
  会用伽利略变换在两个参考系之间换算位置和速度。
prerequisites: [physics.newtonian-mechanics.kinematics-vectors]
minutes: 28
summary: |
  参考系匀速相对运动时，速度相差一个常矢量，加速度相同。
status: reviewed
---

## 这一节要回答的问题

没有风的时候，雨笔直地落下来。坐在开动的汽车里往外看，雨却斜着朝后飞，车开得越快，斜得越厉害。雨还是那场雨，变的只是看它的人。

两个人看同一滴雨，看到的:term[速度]{id="physics.newtonian-mechanics.velocity"}（velocity）不一样。一个人量到的，怎样换算成另一个人的？车匀速开着的时候，有没有哪个量，两个人量到的是一样的？

## 讲解

### 参考系

火车沿笔直的轨道匀速行驶，车里的人把球竖直抛起。在他看来，球直上直下。站台上的人看到的，却是一条抛物线（见[平面运动与抛体](lesson:physics.newtonian-mechanics.kinematics-vectors)）。两个人都没有看错，只是拿来当标准的东西不同：一个用车厢，一个用站台。

::anchor{id="def-frame"}
描述运动时选作标准的物体，连同固定在它上面的坐标系和计时用的钟，叫作:term[参考系]{id="physics.newtonian-mechanics.reference-frame"}（reference frame）。

读法：说一个物体怎样运动，先要说清楚是相对谁说的。

为什么这样定义：位置和:term[速度]{id="physics.newtonian-mechanics.velocity"}都是相对某个物体说的。离开参考系，「静止」「运动」都没有意义。[直线运动](lesson:physics.newtonian-mechanics.kinematics-1d)里的位置和速度，其实都默认以地面为参考系。

边界情况：地面、列车、太阳都可以当参考系。参考系也可以在加速、在转动。这一节只看两个参考系做匀速直线相对运动的情形。

### 伽利略变换

把站台这个:term[参考系]{id="physics.newtonian-mechanics.reference-frame"}记作$S$，车厢这个参考系记作$S'$。

::anchor{id="thm-galilean"}
定理（:term[伽利略变换]{id="physics.newtonian-mechanics.galilean-transformation"}，Galilean transformation）：设参考系$S'$相对$S$以不变的:term[速度]{id="physics.newtonian-mechanics.velocity"}$\vb u$运动，两者的坐标轴始终互相平行，$t=0$时原点重合，两边量得的时间、长度都一样。那么同一个质点在两个参考系里的位置、速度和:term[加速度]{id="physics.newtonian-mechanics.acceleration"}（acceleration）满足$\vb r'=\vb r-\vb ut$，$\vb v'=\vb v-\vb u$，$\vb a'=\vb a$。这组换算关系叫作伽利略变换。

证明思路：在$S$里看，另一个参考系的原点$t$时刻在$\vb ut$处。质点相对它的位置，就是$\vb r-\vb ut$。这一步用到了两边量的时间、长度相同。

再对$t$求导数（derivative）。$\vb u$不变，所以${\vb v'=\vb v-\vb u}$。再求一次，$\vb u$的导数是零，所以${\vb a'=\vb a}$。

读法：两边的位置，差一段参考系走过的路。两边的速度，差一个参考系的速度。加速度一点不差。

速度的换算常写成${\vb v=\vb v'+\vb u}$。拿火车来说，球相对站台的速度，等于球相对车厢的速度，加上车厢相对站台的速度。

火车上的那个球，两个人看到的路线一直一弯，因为他们量到的速度差一个$\vb u$。量到的加速度却一样，都是竖直向下的$g$。讲[牛顿运动定律](lesson:physics.newtonian-mechanics.newtons-laws)时，这一点最要紧。

边界情况：定理只管$\vb u$不变的情形。另外，物体或参考系的速度接近光速时，伽利略变换不再成立，要换成狭义相对论的[洛伦兹变换](lesson:physics.special-relativity.lorentz-transformation)。毛病出在定理的哪一个条件上，见第 8 题。

## 几何图像

![伽利略变换的两个三角形：左边是位置，参考系 S 的原点 O，参考系 S′ 的原点 O′ 相对 O 移动了 ut，S′ 的坐标轴和 S 的平行；同一点 P 在两个参考系里的位置矢量满足 r = ut + r′。右边是速度，船从河岸出发正对岸过河：船相对水的速度 v′ 偏向上游，加上水流速度 u，得到船相对河岸的速度 v，正好垂直于河岸](galilean.svg)

左图是位置。原点$O'$相对$O$移动了$\vb ut$。同一点$P$在两个:term[参考系]{id="physics.newtonian-mechanics.reference-frame"}里的位置，满足${\vb r=\vb ut+\vb r'}$。这就是:term[伽利略变换]{id="physics.newtonian-mechanics.galilean-transformation"}的第一式。

右图是:term[速度]{id="physics.newtonian-mechanics.velocity"}。船相对水的速度$\vb v'$偏向上游，加上水流的速度$\vb u$，就得到船相对河岸的速度$\vb v$。它正好垂直于河岸，船就能正对岸过河（例 1）。

## 例题

### 例 1　渡河

河宽$120\,\mathrm m$，水流的:term[速度]{id="physics.newtonian-mechanics.velocity"}处处是$1.5\,\mathrm{m/s}$。船相对水的:term[速率]{id="physics.newtonian-mechanics.speed"}（speed）是$3.0\,\mathrm{m/s}$。

（1）船头始终垂直于河岸，过河要多久？到对岸时被冲向下游多远？

（2）要正对岸到达，船头应偏向上游多少度？过河要多久？

**为什么想到这么做**：以河岸为$S$，以水为$S'$。船相对水的速度是$\vb v'$，水相对河岸的速度是$\vb u$。船相对河岸的速度，就是这两个加起来。过河的时间只由垂直于河岸的分速度决定。

**推导**：（1）垂直于河岸的分速度是$3.0\,\mathrm{m/s}$，过河用时$\frac{120}{3.0}=40\,\mathrm s$。这段时间里，水以$1.5\,\mathrm{m/s}$把船往下游带，一共带出$60\,\mathrm m$。

（2）船相对河岸的速度要垂直于河岸，$\vb v'$沿岸的分量就得正好抵消水流。设船头偏向上游$\beta$角，

$$
3.0\sin\beta=1.5,\qquad \beta=30^\circ .
$$

垂直于河岸的分速度是$3.0\cos30^\circ\approx2.60\,\mathrm{m/s}$，过河用时约$46\,\mathrm s$。

不想被冲走，就要分出一部分速度去顶住水流，过河反而慢了约$6\,\mathrm s$。

### 例 2　车窗上的雨痕

没有风，雨滴以$6.0\,\mathrm{m/s}$竖直匀速下落。汽车以$72\,\mathrm{km/h}$在平直的路上匀速行驶。车里的人看到雨滴以多大的:term[速率]{id="physics.newtonian-mechanics.speed"}、沿什么方向落下？

**为什么想到这么做**：以地面为$S$，以汽车为$S'$，$\vb u$是汽车的:term[速度]{id="physics.newtonian-mechanics.velocity"}。雨滴相对汽车的速度是${\vb v'=\vb v-\vb u}$。

**推导**：取车行方向为$x$轴，竖直向上为$y$轴，速度都以$\mathrm{m/s}$为单位。$72\,\mathrm{km/h}$就是$20\,\mathrm{m/s}$，所以

$$
\vb v=(0,-6.0),\qquad \vb u=(20,0),\qquad \vb v'=\vb v-\vb u=(-20,-6.0).
$$

速率是$\sqrt{20^2+6.0^2}\approx20.9\,\mathrm{m/s}$。它和竖直方向的夹角是$\arctan\frac{20}{6.0}\approx73^\circ$，斜着朝后落下。

这就是开头看到的雨：离水平方向只有$17^\circ$，几乎是横着往后飞。朝后的那一份速度，全来自汽车自己。车开得越快，这一份越大，雨就斜得越厉害。

两个人量到的:term[加速度]{id="physics.newtonian-mechanics.acceleration"}倒是一样。雨滴匀速下落，两边量到的都是零。

真实的车身还会带起气流，把侧窗上的雨痕吹歪一些，这里没有算。

## 常见误区

- 「:term[速度]{id="physics.newtonian-mechanics.velocity"}是物体自己的属性。」速度总是相对某个:term[参考系]{id="physics.newtonian-mechanics.reference-frame"}说的。坐在列车里的人相对车厢静止，相对地面却以列车的速度运动。
- 「换到匀速运动的参考系，:term[加速度]{id="physics.newtonian-mechanics.acceleration"}也要减去$\vb u$。」$\vb u$不变，它的导数是零，所以两个参考系里的加速度相同。
- 「船头对准对岸，船就垂直过河。」水流会把船带向下游。要正对岸到达，船头要偏向上游（例 1）。
