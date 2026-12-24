---
id: physics.special-relativity.postulates
title: |
  相对性原理与光速不变
goal: |
  会说明伽利略变换为什么和光速不变矛盾，并叙述狭义相对论的两条基本假设。
prerequisites: [physics.newtonian-mechanics.newtons-laws]
minutes: 58
summary: |
  物理定律在所有惯性系里相同，真空光速对所有惯性系都是$c$。
status: reviewed
---

## 这一节要回答的问题

在火车上往前扔球，球相对地面的速度，要加上火车的速度。光也是这样吗？

有一种粒子叫$\pi^0$介子（neutral pion），从加速器里打出来时，几乎和光一样快。它在飞行途中衰变，朝前放出光。照扔球的算法，这束光相对地面应该接近光速的两倍。1964 年，欧洲核子研究中心（CERN）真的量了一次，量到的是多少？

## 讲解

### 惯性系、事件与世界线

描述运动要先选参考系（frame of reference）。它用一套刚性的尺子定位置，用一套钟定时刻。

::anchor{id="def-inertial-frame"}
如果在某个参考系里，凡是不受其他物体作用的质点，都保持静止或做匀速直线运动，这个参考系叫作:term[惯性系]{id="physics.special-relativity.inertial-frame"}（inertial frame）。

读法：在惯性系里，没有谁去动它，它的速度就不变。

为什么这样定义：这就是[牛顿运动定律](lesson:physics.newtonian-mechanics.newtons-laws#def-inertial-frame)里的定义。牛顿第一定律（Newton's first law）只在这样的参考系里成立。

相对一个惯性系做匀速直线运动的参考系，也是惯性系。相对它加速或转动的就不是。所以惯性系有无穷多个。下面会看到，物理定律不偏爱其中任何一个。

边界情况：地面只是近似的惯性系。地球在自转，赤道上的地面因此有约$0.034\,\mathrm{m/s^2}$的加速度。实验的时间短、范围小时，可以忽略。

::anchor{id="def-event"}
在某个地点、某个时刻发生的一件事，例如一次闪光、两个粒子相撞，叫作一个:term[事件]{id="physics.special-relativity.event"}（event）。在一个惯性系里，它由四个数$(t,x,y,z)$确定。

读法：说清楚在哪里、在什么时候，就定下了一个事件。

为什么这样定义：相对论讨论的，是事件之间的关系。事件本身和参考系无关，闪光就是闪光。不同的惯性系，只是给同一个事件不同的坐标。

边界情况：一个物体不是事件。它在每个时刻都有一个位置，经过一连串事件。

::anchor{id="def-worldline"}
一个质点经过的全部事件组成的集合，叫作它的:term[世界线]{id="physics.special-relativity.worldline"}（world line）。在一个惯性系里，它由位置随时间变化的函数$\vb r(t)$给出。

读法：把质点从头到尾的经历，记成一串事件。

为什么这样定义：它把「物体在运动」换成了「一串事件」。这样就能谈不同的惯性系怎样看同一段运动。例如：

- 静止在原点的质点，世界线是${x=y=z=0}$、$t$任意的那些事件。
- 沿$x$轴匀速运动的质点，世界线上${x=x_0+ut}$。

边界情况：两条世界线相交，就是两个质点在同一时刻到了同一地点，比如相撞。这是一个事件，每个惯性系都这样说。

### 伽利略变换

在匀速行驶、拉上窗帘的火车里，竖直抛起的球照样落回手中。只在车里做力学实验，看不出车在动。这件事可以算出来。先把两个参考系摆好。

::anchor{id="def-standard-configuration"}
:term[惯性系]{id="physics.special-relativity.inertial-frame"}$S'$相对$S$以不变的速度$v$沿$x$轴运动（$v>0$时沿正方向），两套坐标轴两两平行、方向相同，并且$t=t'=0$时两个原点重合。这样的两个惯性系叫作处于:term[标准位形]{id="physics.special-relativity.standard-configuration"}（standard configuration）。

读法：两套坐标开始时重在一起，其中一套沿$x$轴滑开。

为什么这样约定：任取两个惯性系，转一转坐标轴，挪一挪原点和计时的零点，就能摆成这个样子。相对运动沿$x$轴时，公式最简单。以后不加说明，两个惯性系都这样摆放。

边界情况：$v$是负数时，$S'$沿$x$轴负方向运动。${v=0}$时，两个惯性系的坐标完全一样。

牛顿力学用[伽利略变换](lesson:physics.newtonian-mechanics.relative-motion#thm-galilean)（Galilean transformation）换算坐标。它除了要求坐标轴平行、相对速度不变，还假定两边量得的时间、长度都一样。对标准位形，同一个:term[事件]{id="physics.special-relativity.event"}的坐标满足

$$
t'=t ,\qquad x'=x-vt ,\qquad y'=y ,\qquad z'=z .
$$

对时间求导，得到速度的换算：

$$
u_x'=u_x-v ,\qquad u_y'=u_y ,\qquad u_z'=u_z .
$$

再求一次导。$v$不变，所以两边的加速度相同。

如果物体之间的力只由相对位置和相对速度决定，这些量在两个惯性系里都一样，力也就一样。于是$\vb F=m\vb a$在两边形式相同。做力学实验，分辨不出哪个惯性系「真正」在运动。详细的论证见[参考系与相对运动](lesson:physics.newtonian-mechanics.relative-motion)第 5 题。

### 光速的困难

:term[麦克斯韦方程组]{id="physics.electromagnetism.maxwell-equations"}（Maxwell's equations）预言，真空里有:term[电磁波]{id="physics.electromagnetism.em-wave"}（electromagnetic wave），光就是其中一种（见[真空中的电磁波](lesson:physics.electromagnetism.em-waves)）。它传播的速度是

$$
c=\frac1{\sqrt{\mu_0\varepsilon_0}}\approx3.00\times10^8\,\mathrm{m/s} .
$$

方程里只有这一个$c$，没有说它是相对什么的速度。

::anchor{id="thm-galilean-light"}
定理（伽利略变换和光速不能两全）：设$S'$和$S$处于:term[标准位形]{id="physics.special-relativity.standard-configuration"}，${v\ne0}$。如果伽利略变换成立，那么不可能在$S$和$S'$里，沿每个方向传播的光，速率都是$c$。

读法：一边量到的光朝哪个方向都一样快，另一边就不会这样。

:::proof
**证明**：设在$S$里，沿$x$轴正方向和负方向各有一束光，速率都是$c$。它们的速度分别是${u_x=c}$和${u_x=-c}$。

按伽利略变换，换到$S'$里，它们的速度是$c-v$和$-c-v$。速率是$|c-v|$和$|c+v|$。这两个数只在${cv=0}$时相等。现在${v\ne0}$，所以它们不可能都等于$c$。
:::

这就留下三条路：

- 电磁学只在某一个特殊的:term[惯性系]{id="physics.special-relativity.inertial-frame"}里成立，那里的光速是$c$。
- 麦克斯韦方程组要修改。
- 伽利略变换要修改。

19 世纪的物理学家多数相信第一条。他们认为空间里充满传光的以太（ether）。那个特殊的惯性系，就是以太静止的参考系。

这个想法可以检验。地球绕太阳运动的速率约是$30\,\mathrm{km/s}$，方向一年里转一圈。所以一年之中，地球相对以太的速度总有一段时间不为零。那时在地球上看，沿不同方向传播的光应当快慢不同。

1887 年，迈克耳孙（Albert Michelson）和莫雷（Edward Morley）用干涉仪（interferometer）去找这种差别。预期的效应是仪器能分辨的几十倍，结果却没有看到（例 1）。

### 两条基本假设

1905 年，爱因斯坦（Albert Einstein）写了《论动体的电动力学》（Zur Elektrodynamik bewegter Körper）。论文 6 月 30 日收稿，9 月发表在《物理年鉴》上。他选了第三条路，把下面两条当作出发点。

::anchor{id="def-principle-of-relativity"}
假设一（:term[相对性原理]{id="physics.special-relativity.principle-of-relativity"}，principle of relativity）：物理定律在所有:term[惯性系]{id="physics.special-relativity.inertial-frame"}里形式相同，任何实验都分辨不出哪个惯性系「真正静止」。

读法：关上窗，不管在里面做什么实验，都说不出自己是「真的」停着还是在匀速前进。

::anchor{id="def-light-postulate"}
假设二（:term[光速不变原理]{id="physics.special-relativity.light-postulate"}，constancy of the speed of light）：真空中的光速在所有惯性系里都是$c$，和光源的运动无关。

读法：光源在动也好，量的人在动也好，量到的真空光速都是同一个数。

为什么这样假设：第一条在力学里已经成立，现在推广到电磁学和全部物理。这样就不再有「以太静止」那样的特殊参考系。第二条有许多实验支持，开头说的那次测量就是很直接的一个。

那些$\pi^0$介子的速度不低于$0.99975c$。照扔球的算法，朝前放出的光相对地面应该有约$6.0\times10^8\,\mathrm{m/s}$。实际量到的是

$$
(2.9977\pm0.0004)\times10^8\,\mathrm{m/s} .
$$

在误差范围里，它就是$c$，和静止的光源发出的光一样。光源跑得几乎和光一样快，也没有让光快一点。

边界情况：两条假设合起来，就和伽利略变换矛盾，前面的定理已经说明。所以要换掉的是伽利略变换。代价是时间不再是各个惯性系共用的，后面从[同时的相对性](lesson:physics.special-relativity.relativity-of-simultaneity)讲起。

## 几何图像

![迈克耳孙干涉仪的俯视示意图。光从左边的光源射到斜放的分束镜，分成两束。一束向右，经过长 L 的臂到镜子 M₁ 再返回，另一束向上，经过长 L 的臂到镜子 M₂ 再返回。两束光回到分束镜后，一起向下射到观察屏。去程画成实线，回程画成虚线。右上角一个向左的箭头表示设想的以太风](michelson-morley.svg)

这是从上往下看的示意图。光被分束镜（beam splitter）分成两束，各走一条臂，由镜子$M_1$、$M_2$反射回来。两束光再经过分束镜，一起射向观察屏。它们往返所用时间的差，决定屏上的干涉条纹（interference fringe）落在哪里。

设仪器随地球在以太里向右运动，就像迎面吹来「以太风」（ether wind）。这会使两条臂的往返时间略有不同。把整台仪器转$90^\circ$，两条臂的角色互换，条纹应当移动。实验看到的移动，不到预期的二十分之一。

## 例题

### 例 1　迈克耳孙-莫雷实验的预期

设仪器以速度$v$相对以太运动，$v$远小于$c$。臂 1 沿运动方向，臂 2 垂直于运动方向，两臂长都是$L$。按以太理论，光在以太里的速率处处是$c$，速度按伽利略变换合成。

（1）求两束光往返时间之差。

（2）把仪器转$90^\circ$，条纹移动多少条？1887 年的仪器让光多次反射，有效臂长约$11\,\mathrm m$。波长$\lambda$取$5.5\times10^{-7}\,\mathrm m$，光速取$3\times10^8\,\mathrm{m/s}$。$v$取地球公转的速率，$3\times10^4\,\mathrm{m/s}$。

**为什么想到这么做**：在以太参考系里，光速处处是$c$，只有仪器在动。所以在以太系里，算光追镜子、镜子迎光的时间最方便。

转$90^\circ$后两臂互换，时间差反号。时间差每改变一个周期，条纹就移动一条。所以移动的条数，等于时间差的改变量乘上光的频率$\frac c\lambda$。

**推导**：（1）先看臂 1。去程，光从后面追镜子，每秒靠近$c-v$。回程，分束镜迎着光来，每秒靠近$c+v$。所以往返时间是

$$
t_1=\frac L{c-v}+\frac L{c+v}=\frac{2L}c\cdot\frac1{1-v^2/c^2} .
$$

再看臂 2，往返时间记作$t_2$。镜子在横向移动，光要斜着走才碰得到它。去程用了一半的时间，光走长$\frac{ct_2}2$的斜边，仪器同时移动$\frac{vt_2}2$。由勾股定理，

$$
\Bigl(\frac{ct_2}2\Bigr)^2=L^2+\Bigl(\frac{vt_2}2\Bigr)^2,\qquad t_2=\frac{2L}c\cdot\frac1{\sqrt{1-v^2/c^2}} .
$$

$v$远小于$c$。第一个分式约是$1+\frac{v^2}{c^2}$，第二个约是$1+\frac{v^2}{2c^2}$。相减，得

$$
t_1-t_2\approx\frac{2L}c\cdot\frac{v^2}{2c^2}=\frac Lc\cdot\frac{v^2}{c^2} .
$$

（2）转$90^\circ$后，时间差变成它的相反数，一共改变$\frac{2L}c\cdot\frac{v^2}{c^2}$。乘上频率，条纹移动

$$
N=\frac c\lambda\cdot\frac{2Lv^2}{c^3}=\frac{2Lv^2}{\lambda c^2}=\frac{2\times11\times10^{-8}}{5.5\times10^{-7}}=0.4
$$

条。

不到半条，看上去不多。可是迈克耳孙和莫雷估计，仪器能分辨约$0.01$到$0.02$条。实测的移动肯定小于预期的二十分之一，很可能小于四十分之一。该有的以太风没有找到。

### 例 2　伽利略变换下横向传播的光

在$S$里，一束光沿$y$轴正方向传播。$S'$和$S$处于:term[标准位形]{id="physics.special-relativity.standard-configuration"}，${v>0}$。按伽利略变换，在$S'$里这束光的速率是多少，朝哪个方向？

**为什么想到这么做**：速度按伽利略变换逐个分量换算。$x$分量减去$v$，$y$分量不变。

**推导**：在$S$里，光速沿$y$轴，$x$分量是 0。换到$S'$里，

$$
u_x'=-v ,\qquad u_y'=c ,\qquad \sqrt{u_x'^2+u_y'^2}=\sqrt{c^2+v^2}>c .
$$

方向朝$x$轴负方向偏过一个角$\theta$，${\tan\theta=\frac vc}$。

按:term[光速不变原理]{id="physics.special-relativity.light-postulate"}，$S'$里这束光的速率仍应是$c$。所以不只是沿运动方向的光，横向传播的光也和伽利略变换冲突。

方向的偏转倒是真的。从开动的车里看，竖直落下的雨是斜的。地球在公转，看到的星光也略微偏斜，天文上叫作光行差（aberration of light）。正确的偏角，要用相对论的:term[速度变换]{id="physics.special-relativity.velocity-transformation"}（velocity transformation）来算，见[速度变换](lesson:physics.special-relativity.velocity-transformation)。

## 常见误区

- 「:term[相对性原理]{id="physics.special-relativity.principle-of-relativity"}是说一切都是相对的。」它说的是物理定律在各个:term[惯性系]{id="physics.special-relativity.inertial-frame"}里相同。有些量在所有惯性系里都一样，真空光速就是一个，以后还会看到别的。
- 「光速不变是说光在任何介质里都以$c$传播。」它只说真空中的光。光在水里的速度约是$\frac c{1.33}$，而且在不同的惯性系里去量，得到的值不同。
- 「迈克耳孙-莫雷实验直接证明了光速和光源的运动无关。」它说明的是测不出以太风。那里的光源和仪器一起动，没有拿运动的光源和静止的光源来比。要比这个，得用运动的光源做实验，例如 1964 年的那一次。
- 「惯性系就是静止的参考系。」没有绝对的静止。相对一个惯性系做匀速直线运动的参考系，都是惯性系。地面、匀速直线行驶的火车，都可以近似地当作惯性系。
