---
id: physics.special-relativity.four-force
title: |
  四维力与相对论动力学
goal: |
  会用相对论的运动方程求恒力作用下粒子的运动（双曲运动）。
prerequisites: [physics.special-relativity.four-momentum, math.calculus.hyperbolic-functions]
minutes: 58
summary: |
  从静止出发受恒力：速度趋近光速，快度随固有时均匀增长。
status: reviewed
---

## 这一节要回答的问题

设想一艘飞船，引擎一直开着，推力恰好让船上的人觉得自己和站在地面上一样重。照牛顿力学，它的速度每秒增加$9.8\,\mathrm{m/s}$，不到一年就会超过光速。

可是没有哪艘飞船能比光快。那么一年里，是引擎渐渐没了劲，还是船上的人渐渐变轻了？船上的钟走了一年，飞船到底有多快，飞了多远？

## 讲解

### 力与功率

牛顿的${\vb F=m\vb a}$照搬过来不行：恒力给出恒定的加速度，速度迟早超过$c$。要改，得先说清什么叫力。

::anchor{id="def-relativistic-force"}
在一个:term[惯性系]{id="physics.special-relativity.inertial-frame"}（inertial frame）里，一个作用单独作用在质点上时，它的力规定为质点动量的变化率：${\vb F=\dv{\vb p}{t}}$，其中${\vb p=\gamma_um\vb u}$是相对论动量（relativistic momentum）。几个作用同时存在时，各个力按矢量相加，合力（net force）等于动量的变化率。

读法：力就是每秒钟交给质点多少动量。

为什么这样定义，有三条理由：

- 速度低时${\vb p\approx m\vb u}$，它就回到${\vb F=m\vb a}$，也就是[牛顿力学里力的定义](lesson:physics.newtonian-mechanics.newtons-laws#def-force)。
- 碰撞前后，一个粒子多出的动量，正是别的粒子失去的。用动量的变化率定义力，就和[动量守恒](lesson:physics.special-relativity.four-momentum#def-four-momentum-conservation)接上了。
- 实验上，带电粒子在电场里受的力$q\vb E$，改变的正是它的相对论动量。加速器就是按这个设计的。

边界情况：

- 力和加速度一般不平行，见第 5 题。
- 两个质点隔着一段距离时，牛顿第三定律（Newton's third law）一般不成立。「同一时刻」随惯性系变，电磁场自己也带着动量，见[电磁场的动量](lesson:physics.electromagnetism.field-momentum)。

::anchor{id="thm-power"}
定理（功率）：质点的质量不变时，${\dv{E}{t}=\vb F\cdot\vb u}$。所以力对质点做的功，等于质点能量${E=\gamma_umc^2}$的增加。

读法：和牛顿力学的功率公式同一个样子，只是动能换成了$\gamma_umc^2$。

:::proof
**证明**：由:term[能量-动量关系]{id="physics.special-relativity.energy-momentum-relation"}（energy–momentum relation），${E^2=p^2c^2+m^2c^4}$。$m$不变，两边对$t$求导：

$$
2E\dv{E}{t}=2c^2\,\vb p\cdot\dv{\vb p}{t} .
$$

再用${\vb u=\frac{\vb pc^2}{E}}$，

$$
\dv{E}{t}=\frac{\vb pc^2}{E}\cdot\vb F=\vb u\cdot\vb F .
$$
:::

边界情况：力始终垂直于速度时，功率是零，能量和速率都不变。磁场里的带电粒子就是这样，只拐弯，不加快。

### 四维力

::anchor{id="def-four-force"}
质点:term[四维动量]{id="physics.special-relativity.four-momentum"}（four-momentum）对:term[固有时]{id="physics.special-relativity.proper-time"}（proper time）的导数${K^\mu=\dv{P^\mu}{\tau}}$，叫作:term[四维力]{id="physics.special-relativity.four-force"}（four-force）。质点的质量不变时，用三维的力表示，${K^\mu=\gamma_u\bigl(\frac{\vb F\cdot\vb u}{c},\vb F\bigr)}$。

读法：时间分量说能量变得多快，空间分量说动量变得多快，都按质点自己的钟来算。

为什么这样定义：$\dd P^\mu$是:term[四维矢量]{id="physics.special-relativity.four-vector"}（four-vector），$\dd\tau$是:term[洛伦兹标量]{id="physics.special-relativity.lorentz-scalar"}（Lorentz scalar），所以$K$也是四维矢量。运动方程${K^\mu=\dv{P^\mu}{\tau}}$在各:term[惯性系]{id="physics.special-relativity.inertial-frame"}里形式相同。

用三维的力写出的那一式，来自${\dd\tau=\frac{\dd t}{\gamma_u}}$和功率定理：

$$
K^\mu=\gamma_u\dv{P^\mu}{t}=\gamma_u\Bigl(\frac1c\dv{E}{t},\dv{\vb p}{t}\Bigr)=\gamma_u\Bigl(\frac{\vb F\cdot\vb u}{c},\vb F\Bigr) .
$$

质量不变时，${P\cdot P=m^2c^2}$是常数。对$\tau$求导得${P\cdot K=0}$。$P$是$U$的$m$倍，所以

$$
K\cdot U=0 .
$$

边界情况：质点被加热，质量在变，$P\cdot P$就不是常数，${K\cdot U=0}$不成立，功率定理也不能用。

### 瞬时静止系与固有加速度

坐在加速的飞船里的人，每一时刻都和某个:term[惯性系]{id="physics.special-relativity.inertial-frame"}相对静止，下一时刻又换成另一个。他被座椅压得多紧，由相对这一时刻的惯性系的加速度决定。

::anchor{id="def-instantaneous-rest-frame"}
某一时刻和质点速度相同的惯性系，叫作质点在这一时刻的:term[瞬时静止系]{id="physics.special-relativity.instantaneous-rest-frame"}（instantaneous rest frame）。质点在瞬时静止系里的加速度大小$\alpha$，叫作它的:term[固有加速度]{id="physics.special-relativity.proper-acceleration"}（proper acceleration）。

读法：固有加速度，就是船上的人自己感到的加速度。船上放一台体重秤，读数正比于它。

为什么这样定义：在瞬时静止系里，质点这一瞬间速度为零，${\gamma_u=1}$，力的大小就是$m\alpha$。船上的人怎么量，得到的都是这个数，和谁在外面看没有关系。下面的定理会证明这一点。

边界情况：匀速飞行时固有加速度是零，飞得多快都一样。加速时，它一般不等于地面量到的$\frac{\dd u}{\dd t}$，后者下面再算。

::anchor{id="def-four-acceleration"}
:term[四维速度]{id="physics.special-relativity.four-velocity"}（four-velocity）对:term[固有时]{id="physics.special-relativity.proper-time"}的导数${A^\mu=\dv{U^\mu}{\tau}}$，叫作:term[四维加速度]{id="physics.special-relativity.four-acceleration"}（four-acceleration）。

读法：按质点自己的钟，四维速度变得多快。

为什么这样定义：:term[四维矢量]{id="physics.special-relativity.four-vector"}除以:term[洛伦兹标量]{id="physics.special-relativity.lorentz-scalar"}，仍是四维矢量，换惯性系时照$\Lambda$变换就行。三维的加速度没有这么简单，换惯性系时，它的变法还和速度有关。

边界情况：它的空间分量一般不是$\frac{\dd\vb u}{\dd t}$，因为对$\tau$求导的是$\gamma_u\vb u$。

::anchor{id="thm-four-acceleration"}
定理（四维加速度）：${A\cdot U=0}$，${A\cdot A=-\alpha^2}$，$\alpha$是固有加速度。

读法：四维速度的「长度」不变，能变的只有方向。变得多厉害，由固有加速度说明，人人算出来都一样。

:::proof
**证明**：${U\cdot U=c^2}$是常数，对$\tau$求导得${2A\cdot U=0}$。

再到瞬时静止系里算。那里${U=(c,0,0,0)}$，由${A\cdot U=0}$，得${A^0=0}$。空间分量是

$$
\dv{(\gamma_u\vb u)}{\tau}=\gamma_u\dv{(\gamma_u\vb u)}{t}=\gamma_u^2\vb a+\gamma_u\vb u\dv{\gamma_u}{t} .
$$

这一瞬间${\vb u=0}$，${\gamma_u=1}$，所以它就等于这个惯性系里的加速度，大小是$\alpha$。于是

$$
A\cdot A=0-\alpha^2=-\alpha^2 .
$$

$A\cdot A$是洛伦兹标量，在任何惯性系里算都是这个值。
:::

::anchor{id="thm-longitudinal-force"}
定理（沿运动方向的力）：质量为$m$的质点沿$x$轴运动，力也沿$x$轴，$m$不变。这时力在瞬时静止系里的值$F'$和在原来的惯性系里的值$F$相同，${F'=F}$。所以固有加速度${\alpha=\frac{|F|}m}$。

读法：顺着飞船飞的方向推，地面说推力有多大，船上感到的就有多大。

:::proof
**证明**：由:term[四维力]{id="physics.special-relativity.four-force"}的定义，

$$
K=\gamma_u\Bigl(\frac{Fu}{c},F,0,0\Bigr) .
$$

按:term[洛伦兹变换]{id="physics.special-relativity.lorentz-transformation"}（Lorentz transformation），变到以$u$运动的瞬时静止系：

$$
K'^1=\gamma_u\Bigl(K^1-\frac uc K^0\Bigr)=\gamma_u^2F\Bigl(1-\frac{u^2}{c^2}\Bigr)=F .
$$

在瞬时静止系里，质点的速度为零，$K'^1$就是那里的力$F'$，所以${F'=F}$。那里力的大小又是$m\alpha$，所以${\alpha=\frac{|F|}m}$。
:::

边界情况：横着推就不一样了。推进不改变横向分量，横向的$\gamma_uF$变过去还是那么多，所以${F'=\gamma_uF}$，船上感到的更大。

现在来算地面量到的加速度。设力朝着运动的方向。先求一个导数：

$$
\dv{(\gamma_uu)}{u}=\gamma_u+\gamma_u^3\frac{u^2}{c^2}=\gamma_u^3\Bigl(1-\frac{u^2}{c^2}+\frac{u^2}{c^2}\Bigr)=\gamma_u^3 .
$$

于是${F=\dv{(\gamma_umu)}{t}=\gamma_u^3m\dv ut}$，也就是

$$
\dv ut=\frac{\alpha}{\gamma_u^3} .
$$

同样大的力，速度越接近光速，速度增加得越慢。到了$0.9c$，地面量到的加速度已经不到刚起步时的十分之一。

### 双曲运动

开头的飞船上，人一直感到一样重，也就是:term[固有加速度]{id="physics.special-relativity.proper-acceleration"}不变。这种运动可以完全解出来。

::anchor{id="def-hyperbolic-motion"}
质点从静止出发，沿一条直线始终朝同一个方向加速，固有加速度$\alpha$不变，${\alpha>0}$。这种运动叫作:term[双曲运动]{id="physics.special-relativity.hyperbolic-motion"}（hyperbolic motion）。

读法：船上的人一直感到同样重、朝同一个方向的飞行。

为什么专门起名：它就是相对论里的「匀加速直线运动」。质量不变的质点从静止出发，受恒力作用，做的就是它。它的:term[世界线]{id="physics.special-relativity.worldline"}（world line）在一条双曲线上，名字由此而来。

边界情况：中途把飞船掉过头来减速，固有加速度的大小也可以一直不变。那不是双曲运动，要分成几段来算。

::anchor{id="thm-hyperbolic-motion"}
定理（双曲运动）：取出发点为原点，加速的方向为$x$轴正方向，出发时${t=0}$。那么${t\ge0}$时${u=\frac{\alpha t}{\sqrt{1+\alpha^2t^2/c^2}}}$，${x=\frac{c^2}{\alpha}\Bigl(\sqrt{1+\frac{\alpha^2t^2}{c^2}}-1\Bigr)}$，世界线在双曲线${\bigl(x+\frac{c^2}{\alpha}\bigr)^2-c^2t^2=\frac{c^4}{\alpha^2}}$上。

读法：速度一直在增大，却总差一点才到$c$。

:::proof
**证明**：要求的只是质点怎样运动，和它的质量无关，所以不妨设质量$m$不变。由「沿运动方向的力」那条定理，固有加速度不变，就是地面参考系里的力${F=m\alpha}$不变。所以${\dv{(\gamma_uu)}{t}=\alpha}$。从静止出发积分，得

$$
\gamma_uu=\alpha t .
$$

两边平方，${\frac{u^2}{1-u^2/c^2}=\alpha^2t^2}$，解出$u$，就是第一式。

第二式给出的$x$，在${t=0}$时是零。对$t$求导，

$$
\dv xt=\frac{c^2}\alpha\cdot\frac{\alpha^2t/c^2}{\sqrt{1+\alpha^2t^2/c^2}}=\frac{\alpha t}{\sqrt{1+\alpha^2t^2/c^2}}=u ,
$$

所以它就是走过的距离。把$\frac{c^2}\alpha$移到左边，再平方，就是那条双曲线。
:::

边界情况：刚出发时，$\alpha t$远小于$c$，根号近似等于${1+\frac{\alpha^2t^2}{2c^2}}$。这时${u\approx\alpha t}$，${x\approx\frac12\alpha t^2}$，回到牛顿力学的匀加速运动。

::anchor{id="thm-hyperbolic-proper-time"}
定理（双曲运动的:term[固有时]{id="physics.special-relativity.proper-time"}）：坐标的取法和双曲运动的定理一样，出发时${\tau=0}$。船上的钟读数为$\tau$时，${ct=\frac{c^2}{\alpha}\sinh\frac{\alpha\tau}{c}}$，${x=\frac{c^2}{\alpha}\bigl(\cosh\frac{\alpha\tau}{c}-1\bigr)}$，${u=c\tanh\frac{\alpha\tau}{c}}$，:term[快度]{id="physics.special-relativity.rapidity"}（rapidity）${\varphi=\frac{\alpha\tau}{c}}$。

读法：知道船上的钟读多少，飞船在哪里、有多快、地球上几点，就都知道了。

:::proof
**证明**：由${\gamma_uu=\alpha t}$，

$$
\gamma_u=\sqrt{1+\frac{\gamma_u^2u^2}{c^2}}=\sqrt{1+\frac{\alpha^2t^2}{c^2}},\qquad \dd\tau=\frac{\dd t}{\gamma_u}=\frac{\dd t}{\sqrt{1+\alpha^2t^2/c^2}} .
$$

换元${t=\frac c\alpha\sinh s}$，这时根号等于$\cosh s$。又有${\dd t=\frac c\alpha\cosh s\,\dd s}$，所以${\dd\tau=\frac c\alpha\,\dd s}$。出发时$s$和$\tau$都是零，于是${s=\frac{\alpha\tau}c}$。代回换元的式子，就是第一式。

再代入$x$的式子，根号换成$\cosh\frac{\alpha\tau}c$，得到第二式。两式各对$\tau$求导，相除：

$$
u=\frac{\dd x/\dd\tau}{\dd t/\dd\tau}=\frac{c\sinh\frac{\alpha\tau}{c}}{\cosh\frac{\alpha\tau}{c}}=c\tanh\frac{\alpha\tau}{c} .
$$

由快度的定义，${\varphi=\frac{\alpha\tau}{c}}$。
:::

快度随船上的时间均匀增长，道理也很清楚。每过一小段固有时$\dd\tau$，飞船在:term[瞬时静止系]{id="physics.special-relativity.instantaneous-rest-frame"}里得到一个小速度$\alpha\,\dd\tau$，快度增加$\frac{\alpha\,\dd\tau}{c}$。快度可以直接相加，所以每一段都添上同样多。

开头的第一个问题就有了答案：引擎没有变弱，船上的人也没有变轻。快度没有上限，可以一直加下去，速度$c\tanh\varphi$却永远小于$c$。「越来越加不快」，只是地面参考系里的说法。

[时空间隔与固有时](lesson:physics.special-relativity.spacetime-interval)第 6 题用的，就是这里的$u(t)$。

## 几何图像

:::anim{component="function-plot"}
range: { x: [0, 6], y: [0, 3.6] }
functions:
  - expr: "sqrt((x + 1/a)^2 - 1/a^2)"
    label: |
      双曲运动的世界线
  - expr: "x + 1/a"
    label: |
      渐近线（一条光线）
  - expr: "sqrt(2*x/a)"
    label: |
      牛顿力学：$x=\frac12\alpha t^2$
  - expr: "x"
    label: |
      从出发点发出的光线
points:
  - { x: "(cosh(a*s) - 1)/a", y: "sinh(a*s)/a" }
sliders:
  - name: a
    min: 0.5
    max: 3
    step: 0.05
    default: 1
    label: |
      固有加速度$\alpha$
  - name: s
    min: 0
    max: 1
    step: 0.01
    default: 1
    label: |
      船上的钟读数$\tau$
:::

图是地面参考系的:term[时空图]{id="physics.special-relativity.spacetime-diagram"}（spacetime diagram），横轴是位置，纵轴是时间。取${c=1}$，长度和时间用同一个单位，$\alpha$的单位是它的倒数。

:term[双曲运动]{id="physics.special-relativity.hyperbolic-motion"}的:term[世界线]{id="physics.special-relativity.worldline"}从原点出发，越来越贴近渐近线，却永远碰不到它。所以速度趋于光速，却达不到。

渐近线本身也是一条光线，从地球上${t=\frac1\alpha}$的时刻出发。光从地球追赶飞船，追得上追不上，和这条线有什么关系，见第 6 题。

再看牛顿力学的抛物线。${t=\frac1\alpha}$时，它的速度就到了光速，再往后就比光快。到${t=\frac2\alpha}$，它和出发时发出的光线相交，连一路领先的光也被追上了。

标出的圆点，是船上的钟读$\tau$时飞船所在的:term[事件]{id="physics.special-relativity.event"}（event）。$\alpha$越大，同样的$\tau$走得越远。

## 例题

### 例 1　以$g$加速一年的飞船

开头的飞船从地球出发，一直以:term[固有加速度]{id="physics.special-relativity.proper-acceleration"}${\alpha=9.8\,\mathrm{m/s^2}}$直线加速，船上的钟走了$1$年。求这时飞船的速度、地球上过了多久、飞船离地球多远。取${c=3.00\times10^8\,\mathrm{m/s}}$，$1$年是$3.156\times10^7\,\mathrm s$。

**为什么想到这么做**：这是:term[双曲运动]{id="physics.special-relativity.hyperbolic-motion"}。已知:term[固有时]{id="physics.special-relativity.proper-time"}，直接用固有时的那组公式。$\frac c\alpha$恰好接近一年，用年和光年作单位最方便。

**推导**：先算两个常用的数：

$$
\begin{aligned}
\frac c\alpha&=\frac{3.00\times10^8}{9.8}\,\mathrm s\approx3.06\times10^7\,\mathrm s\approx0.970\,\text{年} ,\\
\frac{\alpha\tau}c&\approx\frac1{0.970}\approx1.031 .
\end{aligned}
$$

再代进公式：

$$
\begin{aligned}
u&=c\tanh1.031\approx0.774c ,\\
t&=\frac c\alpha\sinh1.031\approx0.970\times1.224\,\text{年}\approx1.19\,\text{年} ,\\
x&=\frac{c^2}{\alpha}(\cosh1.031-1)\approx0.970\times0.580\,\text{光年}\approx0.56\,\text{光年} .
\end{aligned}
$$

照牛顿力学，一年后的速度是${\alpha\tau\approx1.03c}$，比光还快。照相对论，飞船才到光速的四分之三多一点，地球上的钟多走了两个多月。

这只是设想，现有的火箭远远做不到这样飞一年。

### 例 2　电场中加速的电子

电子在$2\times10^6\,\mathrm{V/m}$的匀强电场里从静止开始，沿电场力的方向加速，走了$1\,\mathrm m$。${m_ec^2=0.511\,\mathrm{MeV}}$。求它的速率和所用的时间。

**为什么想到这么做**：电场力不变，每走$1\,\mathrm m$，对电子做功$2\,\mathrm{MeV}$，所以力是$2\,\mathrm{MeV/m}$。由功率定理，做的功就是能量的增加。有了能量，就有速率和动量。再由动量等于力乘时间，求出时间。

**推导**：走了$1\,\mathrm m$，能量是${E=0.511\,\mathrm{MeV}+2\,\mathrm{MeV}=2.511\,\mathrm{MeV}}$。所以

$$
\gamma_u=\frac{2.511}{0.511}\approx4.914,\qquad u=c\sqrt{1-\frac1{\gamma_u^2}}\approx0.979c .
$$

动量由:term[能量-动量关系]{id="physics.special-relativity.energy-momentum-relation"}求：

$$
pc=\sqrt{E^2-(m_ec^2)^2}\approx2.458\,\mathrm{MeV} .
$$

力不变，从静止出发，${p=Ft}$：

$$
t=\frac{p}{F}=\frac{pc}{Fc}\approx\frac{2.458\,\mathrm{MeV}}{2\,\mathrm{MeV/m}}\cdot\frac1c\approx4.1\,\mathrm{ns} .
$$

照牛顿力学，${\frac12m_eu^2=2\,\mathrm{MeV}}$，会得到${u\approx2.8c}$。

再走同样远，能量又添$2\,\mathrm{MeV}$。速率却只从$0.979c$升到约$0.994c$。能量照样在加，速度几乎不动了。

1964 年，贝尔托齐（William Bertozzi）用实验演示了这件事。他用静电加速器和直线加速器（linear accelerator），把电子加速到$0.5$到$15\,\mathrm{MeV}$的动能，量出它们飞过约$8.4\,\mathrm m$所用的时间。他又用量热的办法，测出电子带来的能量。能量越来越高，速度却只是越来越贴近光速，和这里算的一致。

## 常见误区

- 「相对论里${\vb F=\gamma_um\vb a}$。」它只在有的情形下对。力和加速度的关系随方向不同，见第 5 题和第 7 题。
- 「恒力作用下速度最终会超过光速，只是要很久。」从静止出发时，速度是${u=\frac{\alpha t}{\sqrt{1+\alpha^2t^2/c^2}}}$，不管等多久都小于$c$。
- 「:term[双曲运动]{id="physics.special-relativity.hyperbolic-motion"}的飞船上，人会觉得越来越难加速。」船上的人感到的加速度始终不变。每过一段:term[固有时]{id="physics.special-relativity.proper-time"}，:term[快度]{id="physics.special-relativity.rapidity"}都增加同样多。
- 「:term[四维力]{id="physics.special-relativity.four-force"}的时间分量没有意义。」质量不变时，它是功率乘以$\frac{\gamma_u}{c}$，说的是力在怎样改变质点的能量。
