---
id: physics.general-relativity.equivalence-principle
title: |
  等效原理
goal: |
  会用惯性质量和引力质量相等说明各种物体下落得一样快，并用等效原理说明均匀引力场和匀加速参考系的联系。
prerequisites: [physics.newtonian-mechanics.gravitation, physics.newtonian-mechanics.accelerating-frames]
minutes: 38
summary: |
  惯性质量等于引力质量，力学上分不出均匀引力场和匀加速参考系。
status: reviewed
---

## 这一节要回答的问题

一个铅球的质量是玻璃弹珠的一千倍，地球拉它的力也是一千倍。不计空气，两个一起松手，却同时落地。多出来的力用到哪里去了？

再看[平动加速参考系与惯性力](lesson:physics.newtonian-mechanics.accelerating-frames)第 7 题的密封舱。松开的小球以$9.8\,\mathrm{m/s^2}$落向地板，舱可能停在地面上，也可能在远离天体的太空里加速。惯性力（inertial force）为什么冒充得了引力（gravitation）？这是力学里的巧合，还是一条普遍的原理？

## 讲解

### 惯性质量和引力质量

由[万有引力定律](lesson:physics.newtonian-mechanics.gravitation)，只受天体引力的物体满足

$$
ma=\frac{GMm}{r^2} .
$$

物体的质量（mass）$m$约掉了，所以各种物体下落得一样快。可是两边的$m$，量的不是同一件事。左边的量惯性（inertia），说物体有多难加速。右边的量它被吸引得有多强。

铅球受的力是弹珠的一千倍，它也难加速一千倍，两个倍数正好抵消。多出来的力，就用在这里。

凭什么两个倍数正好一样？要问清楚，先给两种质量各起一个名字。

::anchor{id="def-inertial-gravitational-mass"}
牛顿第二定律（Newton's second law）$\vb F=m\vb a$里的[质量](lesson:physics.newtonian-mechanics.newtons-laws#def-mass)叫作惯性质量（inertial mass），记作$m_{\text{惯}}$。离质量为$M$的质点$r$远的质点，受它的引力是${F=\frac{GMm_{\text{引}}}{r^2}}$，这里的$m_{\text{引}}$叫作受力的质点的引力质量（gravitational mass）。

读法：惯性质量说它有多难推动，引力质量说它被拉得有多狠。

为什么这样定义：分开以后，只受引力的物体满足${m_{\text{惯}}a=\frac{GMm_{\text{引}}}{r^2}}$，也就是

$$
a=\frac{m_{\text{引}}}{m_{\text{惯}}}\cdot\frac{GM}{r^2} .
$$

各种物体下落得一样快，要靠$\frac{m_{\text{引}}}{m_{\text{惯}}}$对一切物体都相同。

反例：电场（electric field）给的加速度就不是这样。带电粒子的加速度大小是$\frac{|q|}mE$，$E$是电场的大小。电子和质子的电荷一样多，质量却差得远。在同一处，电子的加速度约是质子的$1836$倍。

::anchor{id="def-weak-equivalence-principle"}
同一处只受引力的物体，不论质量、成分如何，加速度都相同，这叫作:term[弱等效原理]{id="physics.general-relativity.weak-equivalence-principle"}（weak equivalence principle），也叫自由落体的普适性（universality of free fall）。也就是说，一切物体的$\frac{m_{\text{引}}}{m_{\text{惯}}}$都相同。

读法：只受引力时，知道一块石头在某处怎样加速，就知道别的东西在那里怎样加速。

这个比值既然都相同，取好$G$的值，就能让它等于 1，${m_{\text{引}}=m_{\text{惯}}}$。不必区分时，两种质量都写$m$。

为什么这样定义：这是实验事实，检验的精度一步步提高。

- 伽利略（Galileo Galilei）发现，轻重不同的物体，下落得几乎一样快。
- 牛顿（Isaac Newton）用金、银、木头等做摆球。同样长的单摆，周期相同，精度约千分之一。
- 厄缶（Loránd Eötvös）用扭秤（torsion balance）比较两种材料的加速度，相对差$\frac{|a_1-a_2|}a$不超过几乘$10^{-9}$。
- MICROSCOPE 卫星 2022 年公布的结果，把它压到约$10^{-15}$。

牛顿力学早就在用它。同一条轨道上，大卫星和小卫星跑得一样快（见[万有引力定律](lesson:physics.newtonian-mechanics.gravitation#thm-circular-orbit)）。重力（weight）能写成$m\vb g$，靠的也是各种物体下落得一样快（见[常见的力](lesson:physics.newtonian-mechanics.common-forces#def-weight)）。那里的$m$都是惯性质量。

边界情况：只受引力时才这样。在空气里，大小、形状相同的物体，重的落得快（见[与速度有关的阻力](lesson:physics.newtonian-mechanics.drag)）。

### 引力场

由:term[弱等效原理]{id="physics.general-relativity.weak-equivalence-principle"}，只受引力的物体在某处的加速度，只由地点决定。地面附近约$9.8\,\mathrm{m/s^2}$，竖直向下。离地面$400\,\mathrm{km}$处，还有地面的$88\%$多。

::anchor{id="def-gravitational-field"}
空间每一点上，只受引力的物体相对惯性系（inertial frame）的加速度$\vb g$，叫作那里的:term[引力场]{id="physics.general-relativity.gravitational-field"}（gravitational field）。各处$\vb g$都相同的，叫作均匀引力场（uniform gravitational field）。

读法：在每一点标出，东西放在那里、只受引力时会怎样加速。

为什么这样定义：$\vb g$和放的是什么物体无关，描述的是引力本身。它的单位$\mathrm{m/s^2}$，也就是$\mathrm{N/kg}$。

边界情况：在一间实验室里，地面附近的引力场近似均匀（不计地球自转）。范围大了就不行：引力场处处指向地心，方向和大小都在变。

### 等效原理

现在看惯性力为什么冒充得了引力。参考系（reference frame）以加速度$\vb a_0$平动时，其中每个物体都受[惯性力](lesson:physics.newtonian-mechanics.accelerating-frames#def-inertial-force)$-m_{\text{惯}}\vb a_0$。在:term[均匀引力场]{id="physics.general-relativity.gravitational-field"}里，物体受的引力是$m_{\text{引}}\vb g$。

惯性力和惯性质量成正比，给一切物体同样的加速度。引力和引力质量成正比，由:term[弱等效原理]{id="physics.general-relativity.weak-equivalence-principle"}，给一切物体的加速度也相同。所以不论拿什么来试，舱里的力学实验都分不出它们。

弹簧的弹力（elastic force）和质量无关，就冒充不了引力。

匀速的船舱里，分辨不出船动没动（[参考系与相对运动](lesson:physics.newtonian-mechanics.relative-motion)第 7 题）。没有窗的舱里，连匀加速和均匀引力场也分辨不出（见几何图像）。

::anchor{id="def-equivalence-principle"}
一个实验室静止在均匀引力场$\vb g$里（如地面上的），另一个远离天体、以加速度${\vb a_0=-\vb g}$平动。在里面做同样的实验，结果都一样，分不出是哪一个，这叫作:term[等效原理]{id="physics.general-relativity.equivalence-principle"}（equivalence principle）。

读法：关在没有窗的舱里，脚下有重量，分不清舱是停在地面上，还是在太空里往上加速。

为什么这样定义：上面的推理只管力学实验。1907 年，爱因斯坦（Albert Einstein）把它推广成对一切实验都成立的原理。这样，先算加速的参考系里会看到什么，就知道引力场里会看到什么，新现象就推得出来。

开头的最后一问也有了答案。单看力学，这像是巧合。爱因斯坦把它当作普遍的原理，再拿推出来的结果去检验。

让舱在均匀引力场里自由下落，${\vb a_0=\vb g}$，惯性力正好抵消引力。舱里完全[失重](lesson:physics.newtonian-mechanics.accelerating-frames#def-weightlessness)，重力却没有变。这样的舱，和远离天体、不加速的舱也分不出来。

边界情况：真实的引力场不均匀，这样的等效只在小范围、短时间里近似成立。这一节只举力学的例子。光和钟也一样，场不均匀时怎样，见[爱因斯坦等效原理与局部惯性系](lesson:physics.general-relativity.einstein-equivalence-principle)。

## 几何图像

![四个舱排成两行两列，每个舱里有一个实心的铁球和一个空心的木球，开始时一样高。上左是静止在地面上的舱，引力场 g 竖直向下；上右是远离天体、以加速度 a0 向上加速的火箭舱；这两个舱里，两球相对舱以同样的加速度落向地板。下左是在地面附近自由下落的舱，加速度 a0 等于 g；下右是远离天体、不加速的舱；这两个舱里，两球都飘着不动。同一行的两个舱之间写着「分不出」。箭头的长短按同一比例画，表示的加速度大小都是 g](four-cabins.svg)

实心的是铁球，空心的是木球。上面两个舱里，两球以同样的加速度落向地板。下面两个舱里，两球都飘着。只在舱里做实验，分不出同一行的两个舱。

## 例题

### 例 1　落体能把两种质量检验到多精确

两种材料的小球在竖直的真空管里，从${h=50\,\mathrm m}$高处同时由静止落下。管里的:term[引力场]{id="physics.general-relativity.gravitational-field"}看作均匀的，球 1 的加速度$a_1$比球 2 的$a_2$大。

球 1 着地时，球 2 离管底多高？要是它离管底有$1\,\mathrm{mm}$就看得出来，实验里却没看出来，$\frac{a_1-a_2}{a_1}$最多多大？

**为什么想到这么做**：均匀场里，两球都从静止开始，以不变的加速度下落。所以比较同一时刻各落了多少就行。

**推导**：球 1 着地用时${t_1=\sqrt{\frac{2h}{a_1}}}$。这时球 2 落了

$$
\frac12a_2t_1^2=h\,\frac{a_2}{a_1} ,
$$

离管底$h\frac{a_1-a_2}{a_1}$。这里没有用近似。

没看出差别，说明这个高度不到$1\,\mathrm{mm}$，所以

$$
\frac{a_1-a_2}{a_1}<\frac{1\,\mathrm{mm}}{50\,\mathrm m}=2\times10^{-5} .
$$

从十几层楼的高处落一次，就比牛顿的摆（约$10^{-3}$）精确得多。不过它比厄缶的扭秤（几乘$10^{-9}$）差得远，比 MICROSCOPE 卫星（约$10^{-15}$）差约十个数量级。

## 常见误区

- 「惯性质量和引力质量相等是定义规定的，用不着实验。」两者由不同的实验定出，一个比加速度，一个比同一处受的引力。比值对一切物体都相同，是实验事实。定义只把这个共同的比值吸收进了$G$。
- 「有了:term[等效原理]{id="physics.general-relativity.equivalence-principle"}，任何:term[引力场]{id="physics.general-relativity.gravitational-field"}都能在加速的参考系里消掉。」地球的引力场处处指向地心，一个平动参考系只有一个加速度，消不掉一大片地方的引力。
