---
id: physics.general-relativity.newtonian-limit
title: |
  牛顿极限
goal: |
  会在弱场、低速的情形下由测地线方程得到牛顿引力，说明$g_{00}$和引力势的关系（静态时钟的快慢、光的频移由它直接得出），并用散度定理推出牛顿引力的场方程$\nabla^2\Phi=4\pi G\rho$。
prerequisites: [physics.general-relativity.geodesic-equation, physics.general-relativity.gravitational-redshift, math.vector-calculus.divergence-theorem]
minutes: 98
summary: |
  静态弱场里${g_{00}\approx1+\frac{2\Phi}{c^2}}$，慢的物体照牛顿引力下落。
status: reviewed
---

## 这一节要回答的问题

从同一点扔出一个篮球，打出一颗子弹，都落在$10$米外、和出手一样高的地方。篮球划一道高高的弧，子弹几乎走直线。

照[测地线方程与自由下落](lesson:physics.general-relativity.geodesic-equation)的说法，它们在同一个时空里都直着走。那么两条路为什么弯得这么不一样？牛顿的引力，又藏在:term[度规]{id="physics.general-relativity.spacetime-metric"}（metric）的哪一个分量里？

## 讲解

### 把时间也画上

篮球在空中飞了$2$秒，子弹只飞了$0.02$秒。平常画的是它们在空间里的路，时间没有画出来。

测地线（geodesic）是时空里的路，时间也要占一根轴。这根轴标$ct$，$1$秒就是$30$万千米。

这样画，两条路都又长又浅。篮球走了约$60$万千米，只拱起$4.9$米。子弹走了约六千千米，拱起半毫米。

两道弧其实弯得一样厉害，曲线的半径都将近$1$光年（light-year），算法见例 1。空间里看着一高一低，是因为一条长，一条短。

这个半径是在地面的坐标里量的。换到自由下落的小舱里，球和子弹都直着走，弧就没有了。所以它说的是地面的坐标怎样弯，不是时空自己弯得多厉害。后一件事要看:term[潮汐力]{id="physics.general-relativity.tidal-force"}（tidal force），见[潮汐力与测地偏离](lesson:physics.general-relativity.geodesic-deviation)。

那么这道弧弯多少，由什么来定？答案在:term[度规]{id="physics.general-relativity.spacetime-metric"}里。

### 弱场近似

地球旁边的时空和狭义相对论的差得很少。把差的那一点单独写出来。

::anchor{id="def-weak-field"}
如果在一块时空上取得到坐标，使:term[度规]{id="physics.general-relativity.spacetime-metric"}写成${g_{\mu\nu}=\eta_{\mu\nu}+h_{\mu\nu}}$，每个分量都有${|h_{\mu\nu}|\ll1}$，并且算式里只保留$h_{\mu\nu}$和它的导数的一次项，这样的做法叫作:term[弱场近似]{id="physics.general-relativity.weak-field-approximation"}（weak-field approximation）。

读法：在平直的时空上添一点点改动，改动的平方不要了。

为什么这样定：度规进到方程里，处处是它和自己的导数相乘。只留一次项，方程就好解了。就是在太阳表面，$h_{00}$也只有百万分之几，平方项小得多，后面有表。

边界情况：

- 说的是取得到这样的坐标。平直的平面换成极坐标（polar coordinates），${g_{\varphi\varphi}=-\rho^2}$，和$-1$可以差得很远。那只是坐标没有取好，不是引力强。
- :term[中子星]{id="physics.astrophysics.neutron-star"}（neutron star）的表面，$h_{00}$的大小有十分之几。只留一次项，误差就不小了。

要得到牛顿引力，光有弱场还不够，还要两个条件。

- 低速：物体的速率${v\ll c}$。
- :term[静态]{id="physics.general-relativity.static-spacetime"}（static）：取静态坐标（static coordinates），${g_{0i}=0}$，$g_{\mu\nu}$都不含$t$。

### 测地线方程还剩什么

只受引力的小物体走测地线，这是:term[测地线假设]{id="physics.general-relativity.geodesic-principle"}（geodesic principle）。四维速度（four-velocity）记作${U^\mu=\dv{x^\mu}\tau}$，方程的空间部分是

$$
\dv{^2x^i}{\tau^2}=-\Gamma^i_{00}\,(U^0)^2-2\,\Gamma^i_{0j}\,U^0U^j-\Gamma^i_{jk}\,U^jU^k .
$$

三个条件一个一个用上去。

先用:term[静态]{id="physics.general-relativity.static-spacetime"}。${g_{0i}=0}$，所以逆矩阵里的$g^{0i}$也是零，$g^{ij}$就是空间那一块的逆矩阵。对$x^0$的偏导数全是零，于是

$$
\begin{aligned}
\Gamma^i_{0j}&=\frac12\,g^{ik}\bigl(\partial_0g_{kj}+\partial_jg_{0k}-\partial_kg_{0j}\bigr)=0,\\
\Gamma^i_{00}&=\frac12\,g^{ij}\bigl(2\,\partial_0g_{0j}-\partial_jg_{00}\bigr)=-\frac12\,g^{ij}\,\partial_jg_{00} .
\end{aligned}
$$

中间那一项没有了。到这里还是精确的，后一个式子在[测地线方程与自由下落](lesson:physics.general-relativity.geodesic-equation)第 6 题里已经见过。

再用低速。${U^i=\frac{v^i}c\,U^0}$，$v^i$是坐标的变化率$\dv{x^i}t$。最后一项有两个$U^j$，和头一项相比，多出一个$\frac{v^2}{c^2}$。只要$h_{ij}$的空间导数不比$h_{00}$的大出许多，这一项就可以丢掉。

最后用弱场。空间那一块是${g_{ij}=-\delta_{ij}+h_{ij}}$，它的逆矩阵约是$-\delta_{ij}-h_{ij}$。两个乘起来，和单位矩阵只差$h_{ij}$的二次项。

$\partial_jg_{00}$就是$\partial_jh_{00}$，本身已经是一次的小量。所以它前面的$g^{ij}$取$-\delta_{ij}$就够了：

$$
\Gamma^i_{00}\approx-\frac12\,(-\delta_{ij})\,\partial_jh_{00}=\frac12\,\partial_ih_{00} .
$$

空间方向在:term[度规]{id="physics.general-relativity.spacetime-metric"}里带负号，它的逆矩阵也带负号。$\Gamma$的公式里本来有一个负号，两个负号碰在一起，这里成了正的。

还要把$\tau$换成$t$。由${g_{\mu\nu}U^\mu U^\nu=c^2}$，$(U^0)^2$近似就是$c^2$。相差的比例，只有$h_{\mu\nu}$和$\frac{v^2}{c^2}$那么大。

$\dv t\tau$沿途也会慢慢变，这给$\dv{^2x^i}{t^2}$添上一项$v^iv^j\,\partial_jh_{00}$。它同样只有主项的$\frac{v^2}{c^2}$那么大，丢掉。

::anchor{id="thm-newtonian-geodesic"}
**定理（弱场里慢的物体）**　设在静态坐标里${g_{\mu\nu}=\eta_{\mu\nu}+h_{\mu\nu}}$，${|h_{\mu\nu}|\ll1}$，$h_{ij}$的空间导数不比$h_{00}$的大出许多。物体满足测地线假设的条件，速率${v\ll c}$。则${\dv{^2x^i}{t^2}\approx-\frac{c^2}2\,\pdv{h_{00}}{x^i}}$，略去的项和$\frac{c^2}2|\nabla h_{00}|$相比，只有$|h_{\mu\nu}|$和$\frac{v^2}{c^2}$那么大。

读法：慢的物体往哪边掉、掉得多快，只看$g_{00}$沿空间怎样变。

式子里没有出现物体的速度。篮球和子弹快慢不同，加速度却相同，它们的弧就弯得一样。

拿一个已知的度规试一试。[那枚加速火箭](lesson:physics.general-relativity.spacetime-metric)，底部的固有加速度（proper acceleration）是$\alpha$，

$$
g_{00}=\Bigl(1+\frac{\alpha x}{c^2}\Bigr)^2\approx1+\frac{2\alpha x}{c^2} .
$$

所以${h_{00}\approx\frac{2\alpha x}{c^2}}$，定理给出的加速度是$-\alpha$，朝着底部，对得上。这要求${\frac{\alpha x}{c^2}\ll1}$。再往远处走，这套坐标里的$h_{00}$就不小了，:term[弱场近似]{id="physics.general-relativity.weak-field-approximation"}用不上。

火箭能代替的，是均匀的:term[引力场]{id="physics.general-relativity.gravitational-field"}（gravitational field）。真的地面上，重力随高度减小。升到高$x$处，$h_{00}$的变化和火箭里的不一样，相差的比例约是$x$比地球的半径。这个差别就出在一次项里，不是略去的平方项。

### $g_{00}$和引力势

牛顿的说法是${\dv{^2\vb x}{t^2}=-\nabla\Phi}$，$\Phi$是:term[引力势]{id="physics.general-relativity.gravitational-potential"}（gravitational potential），见[它的定义](lesson:physics.general-relativity.gravitational-redshift#def-gravitational-potential)。日常的落体、行星的运动，它都说得极准。要两种说法在牛顿引力管用的地方一致，就得

$$
\nabla h_{00}=\frac2{c^2}\nabla\Phi ,
$$

所以$h_{00}$和$\frac{2\Phi}{c^2}$只差一个常数。

常数怎样定？离开天体很远，时空就成了平直的，那里静止的钟都走得一样快。取$t$是那里的钟的读数，$h_{00}$在远处就趋于零。$\Phi$也在远处取零，所以常数是零。

::anchor{id="thm-g00-potential"}
**定理（$g_{00}$和引力势）**　设一块:term[静态]{id="physics.general-relativity.static-spacetime"}的弱场连成一片，一直通到远离天体的地方。取静态坐标，写成${g_{\mu\nu}=\eta_{\mu\nu}+h_{\mu\nu}}$，$h_{\mu\nu}$在远处都趋于零，$h_{ij}$和它的空间导数都不比$h_{00}$的大出许多。这时:term[坐标时]{id="physics.general-relativity.coordinate-time"}（coordinate time）$t$就是远处静止的钟的读数，$\Phi$的零点也取在远处。如果满足:term[测地线假设]{id="physics.general-relativity.geodesic-principle"}条件的物体，慢慢地自由下落时加速度处处是$-\nabla\Phi$，那么${g_{00}\approx1+\frac{2\Phi}{c^2}}$，略去的只有$\bigl(\frac\Phi{c^2}\bigr)^2$那么大。

读法：牛顿的引力势，就写在$g_{00}$和$1$的差里。

为什么要管$h_{ij}$：它经过$g^{ij}$，也进了落体的式子。它要是比$h_{00}$大得多，由落体读出的$g_{00}$，差的就不止平方项那么一点。

这一步的身份要说清。落体照$-\nabla\Phi$走，是观测来的，这里借它读出了$g_{00}$。物质为什么使$g_{00}$成为这个样子，要由[爱因斯坦场方程](lesson:physics.general-relativity.einstein-field-equations)来回答。

边界情况：

- 处处均匀的:term[引力场]{id="physics.general-relativity.gravitational-field"}里，$\Phi$一直往上增加，没有趋于零的远处。常数要另外规定。例如让$t$是地面的钟的读数，地面处${h_{00}=0}$，${\Phi=0}$。火箭的坐标就是这样取的。
- 定理只说了$g_{00}$。$h_{ij}$是多少，没有定出来。它给慢的物体添上两份修正，和主项相比，一份有$|h_{ij}|$那么大，一份有$\frac{v^2}{c^2}$那么大。$h_{ij}$和它的变化率如果和$h_{00}$的差不多大，空间站里这两份都在$10^{-9}$上下。
- 光不满足低速，这里的落体式子管不到它，见[光线偏折](lesson:physics.general-relativity.light-deflection)。

现在给这一整套条件起个名字。

::anchor{id="def-newtonian-limit"}
引力场弱，场不随时间变或者变得很慢，物体和物质里的粒子都比光慢得多，这几个条件同时成立时，广义相对论的式子只留下不为零的最低一阶，就回到牛顿引力理论的式子。这样的近似叫作:term[牛顿极限]{id="physics.general-relativity.newtonian-limit"}（Newtonian limit）。

读法：引力弱，变化也慢，东西又都走得慢。这时说到东西怎样落、怎样绕，广义相对论和牛顿引力几乎说同样的话。

为什么这样定：牛顿引力在太阳系里经受了两百多年的检验。新的理论在这些条件下，只能和它差一点点。条件不满足的地方，才可以差得很多。这个极限也是一道考题，:term[场方程]{id="physics.general-relativity.einstein-field-equations"}（field equations）里的系数以后就靠它定下来。

反例：擦过太阳边的光，场很弱，也不随时间变，可是光不慢。:term[中子星]{id="physics.astrophysics.neutron-star"}表面的石头可以很慢，场却不弱。这两处都不在牛顿极限里。

物质里的粒子也要慢，这一条管的是产生引力的一边。前面推落体的式子时，没有用到它。粒子要是快得接近光速，场仍可以很弱。可是只凭牛顿引力里的密度，就算不准它们产生的引力，见[爱因斯坦场方程](lesson:physics.general-relativity.einstein-field-equations)。

「变得很慢」要多慢，丢掉的各项到底有多大，见第 5 题。

### 场有多弱

由上面的式子，场弱不弱，看$\frac{|\Phi|}{c^2}$有多大。$|h_{00}|$是它的两倍。

| 地方 | $\frac{\lvert\Phi\rvert}{c^2}$ |
| --- | --- |
| 地面，只算地球 | $7.0\times10^{-10}$ |
| 地球的轨道上，只算太阳 | $9.9\times10^{-9}$ |
| 太阳表面 | $2.1\times10^{-6}$ |
| 白矮星（white dwarf）天狼星 B（Sirius B）的表面 | $2.7\times10^{-4}$ |
| 一颗典型的:term[中子星]{id="physics.astrophysics.neutron-star"}表面 | $0.17$ |

末两行是[引力红移](lesson:physics.general-relativity.gravitational-redshift)第 8 题估算的。太阳系里没有哪一处的场算得上强，牛顿引力在这里用着这样准，原因就在于此。

### 静止的钟和光的频移

$g_{00}$定下来，钟的快慢就跟着定了。在:term[静态坐标]{id="physics.general-relativity.static-spacetime"}里，静止的钟${\dd\tau=\sqrt{g_{00}}\,\dd t}$，这要${g_{00}>0}$，弱场里自然满足。所以

$$
\dv\tau t=\sqrt{1+\frac{2\Phi}{c^2}}\approx1+\frac\Phi{c^2} .
$$

:term[引力红移]{id="physics.general-relativity.gravitational-redshift"}（gravitational redshift）那一节得过[同一个式子](lesson:physics.general-relativity.gravitational-redshift#thm-redshift-potential)。那里从加速的火箭出发，用多普勒效应（Doppler effect）推光的频率。这里从下落的物体出发，一点没有提到光。两条路走到了同一处，:term[引力时间延缓]{id="physics.general-relativity.gravitational-time-dilation"}（gravitational time dilation）和东西往下掉，是同一个$g_{00}$的两面。

光的频移（frequency shift）还可以做得更好。在静态时空（static spacetime）里，它有精确的式子，不必是弱场。

::anchor{id="thm-static-redshift"}
**定理（静态时空里的频移）**　设光源和接收器在静态坐标里的空间坐标都不变，光在真空里从光源传到接收器，一路上都用得了这样的坐标，$t$是同一个。两处当地静止的钟量出的频率记作$f_{\text{发}}$和$f_{\text{收}}$，则${\frac{f_{\text{收}}}{f_{\text{发}}}=\sqrt{\frac{g_{00}(\text{发})}{g_{00}(\text{收})}}}$。

:::proof
**证明**：设一个波峰在$t_1$离开光源，在${t_1+T}$到达接收器。把它的整条世界线（world line）沿$t$推后$\Delta t$。$g_{\mu\nu}$不含$t$，所以得到的仍是光走得通的路。

从它往后数的第$N$个波峰，在${t_1+\Delta t}$离开光源。它走的就是推后的这一条，在${t_1+\Delta t+T}$到达。所以在光源处和接收器处，这$N$个波峰占的$\Delta t$一样长。

钟读到的却是$\sqrt{g_{00}}\,\Delta t$，$g_{00}$各取当地的值。频率是$N$除以读数，两处相除，$N$和$\Delta t$都约掉，就是要证的式子。
:::

读法：每个波峰在路上花的$t$都一样多。两头的频率不同，是因为两头的钟走得不一样快。

弱场时把根号展开，

$$
\frac{f_{\text{收}}}{f_{\text{发}}}\approx1-\frac{\Phi_{\text{收}}-\Phi_{\text{发}}}{c^2} ,
$$

正是引力红移那一节的式子。火箭里底部${g_{00}=1}$，高$h$处的根号是$1+\frac{\alpha h}{c^2}$，频率之比恰好是它的倒数。那一节第 6 题由双曲运动（hyperbolic motion）得出的精确结果，也是这一个。

用[量到的能量](lesson:physics.general-relativity.geodesic-equation#thm-measured-energy)再看一遍。光的四维动量（four-momentum）是$P^\mu$，静止的观察者只有${U^0=\frac c{\sqrt{g_{00}}}}$。两者要取在同一个事件处，所以光源处和接收器处各算各的：

$$
E=g_{00}\,P^0\,U^0=c\sqrt{g_{00}}\,P^0 .
$$

频率和能量成正比。所以上面的定理等于说，$g_{00}P^0$在两头相同。直接看也行：${L=\frac12g_{\mu\nu}\dot x^\mu\dot x^\nu}$里没有$t$，和[测地线方程与自由下落](lesson:physics.general-relativity.geodesic-equation)例 1 一样，$g_{00}\dot x^0$沿测地线不变。这个办法在[史瓦西解](lesson:physics.general-relativity.schwarzschild-solution)里还要大用。

边界情况：

- 光源或接收器在动，要先和当地静止的钟比，再添上多普勒效应。
- :term[度规]{id="physics.general-relativity.spacetime-metric"}随$t$变时，后一个波峰走的路，不再是前一个推后得到的，证明就断了。

### 引力场的通量

$\Phi$又由什么定？万有引力定律一个质点一个质点地加。这里把它换成一个在每一处都成立的方程，用[散度定理](lesson:math.vector-calculus.divergence-theorem#thm-divergence)（divergence theorem）就够了。

质量为$m$的质点放在原点，它的:term[引力场]{id="physics.general-relativity.gravitational-field"}朝着自己：

$$
\vb g=-\frac{Gm}{r^3}\,\vb r .
$$

::anchor{id="thm-gravity-flux"}
**定理（:term[引力的高斯定律]{id="physics.general-relativity.gauss-law-gravity"}，Gauss's law for gravity）**　照牛顿的万有引力定律，设引力场$\vb g$是有限个质点的引力场之和，$S$是分片光滑的闭曲面，不经过任何质点，法向取朝外的。则${\oint_S\vb g\cdot\dd\vb a=-4\pi GM_{\text{内}}}$，$M_{\text{内}}$是$S$里面的总质量。

读法：穿出的通量（flux）只看面里包住多少质量。负号是说，里面只要有质量，穿进来的就比穿出去的多。里面没有质量时，两样正好相抵。

:::proof
**证明**：先看一个质点，它在$S$里面。绕它取一个小球面，半径$\varepsilon$，整个在$S$里面。$\frac{\vb r}{r^3}$在质点以外散度（divergence）是零，所以在$S$和小球面之间${\nabla\cdot\vb g=0}$。

这一块里没有质点，$\vb g$有连续的偏导数，散度定理用得上。它的边界是$S$和小球面，合起来的通量是零。所以法向都背着质点取时，$S$上的通量等于小球面上的。小球面上$\vb g$正对着质点，大小是$\frac{Gm}{\varepsilon^2}$，通量是

$$
-\frac{Gm}{\varepsilon^2}\cdot4\pi\varepsilon^2=-4\pi Gm .
$$

这就是[散度定理](lesson:math.vector-calculus.divergence-theorem)第 6 题，两边乘上$-Gm$。

质点在$S$外面时，$S$包住的区域里处处${\nabla\cdot\vb g=0}$，散度定理直接给出零。

有许多质点时，$\vb g$是各自的场之和，通量也相加。里面的每个给$-4\pi Gm$，外面的给零。
:::

边界情况：

- $S$不能经过质点，那里$\vb g$没有定义。
- 真的天体是连成一片的。把它切成许多小块，每块当作质点，块取得越来越小，求和就成了积分。密度有界时定律照样成立，${M_{\text{内}}=\iiint\rho\,\dd V}$，这时$S$可以从物质里穿过。这一步取极限，这里不证。

马上有一个用处。设天体的密度只随到中心的距离$r$变。由对称，$\vb g$沿着半径，大小$g(r)$只看$r$。取半径为$r$的同心球面，${-g(r)\cdot4\pi r^2=-4\pi GM(r)}$，所以

$$
g(r)=\frac{GM(r)}{r^2} ,
$$

$M(r)$是半径$r$以内的质量。在外面，天体如同质量全部集中在中心，前面几节一直这样用，现在有了理由。在里面，比$r$更靠外的那些层，合起来没有作用。牛顿力学里用积分证过它，见[球壳定理](lesson:physics.newtonian-mechanics.shell-theorem)。

### 每一处都成立的方程

::anchor{id="thm-poisson-gravity"}
**定理（牛顿引力的场方程）**　照牛顿引力，在密度$\rho$连续、$\vb g$有连续偏导数的地方，${\nabla^2\Phi=4\pi G\rho}$，其中${\nabla^2\Phi=\nabla\cdot(\nabla\Phi)}$。

读法：一处有多少物质，就定下那一处的$\Phi$比四周的平均低多少。

$\nabla^2$就是[拉普拉斯算子](lesson:math.vector-calculus.vector-identities#def-laplacian)（Laplacian），偏微分方程的书里多写作$\Delta$。这种样子的方程叫作:term[泊松方程]{id="math.pde.poisson-equation"}（Poisson's equation）。

:::proof
**证明**：在这样的地方任取一个小球$B$。前面说过，连成一片的物质，:term[引力的高斯定律]{id="physics.general-relativity.gauss-law-gravity"}照样管得到，$B$的球面可以从里面穿过。${\vb g=-\nabla\Phi}$，由它和散度定理，

$$
-\iiint_B\nabla^2\Phi\,\dd V=\oint_{\partial B}\vb g\cdot\dd\vb a=-4\pi G\iiint_B\rho\,\dd V .
$$

所以$\nabla^2\Phi-4\pi G\rho$在每个小球上的积分都是零。它又是连续的，哪一处要是不为零，在那里取个足够小的球，积分就不是零了。所以它处处是零。
:::

边界情况：

- 地面处密度突然变了，$\rho$不连续。地面以上、以下方程各自成立，正好在分界上，$\Phi$的二阶导数有一个跳跃。
- 质点处$\rho$没有意义，方程不能用。引力的高斯定律却照样管得到包住它的面。
- $\rho$变得够平缓，例如有连续的偏导数，$\vb g$的条件就自动满足，这里不证。

把它和${g_{00}\approx1+\frac{2\Phi}{c^2}}$合起来，

$$
\nabla^2g_{00}\approx\frac{8\pi G}{c^2}\,\rho .
$$

左边是:term[度规]{id="physics.general-relativity.spacetime-metric"}，右边是物质。物质怎样定下时空的几何，在:term[牛顿极限]{id="physics.general-relativity.newtonian-limit"}里，已经看得见一角了。

它还不是最后的方程。左边只对空间求导，右边的$\rho$换一个参考系就变，两处都不合相对论。这会带来什么麻烦，见第 7 题。怎样补，见[爱因斯坦场方程](lesson:physics.general-relativity.einstein-field-equations)。

## 几何图像

![左右两幅图，竖轴都是高度，比例相同。左图标着「空间里的三条路」，横轴从 0 到 10 米，三条线从同一个圆点出发，落到同一个圆点。标着「篮球」的细线高高拱起，强调色的「棒球」只微微拱起，标着「子弹」的虚线看上去是平的。右图标着「画上时间，最高点挪到一起」，横轴标 ct，从 0 到 60 万千米。整条拱形的细线标着「篮球，2 秒」。它顶上的一小段加粗成强调色，标着「棒球，0.5 秒」。最高点处的圆点标着「子弹，0.02 秒」。](three-throws.svg)

篮球和子弹之外，添了一个平直扔出的棒球，飞$0.5$秒。左图是平常看见的样子。

右图把时间画上，再把三条弧的最高点挪到一起，它们就成了同一道弧上长短不同的三段。子弹那一段太短，画出来只有一个点大小。右图的横向，比竖向多压缩了约六千万倍，所以弧看着才这样弯。

![左右两幅图，各有一个强调色的闭曲面，标着 S。左图标着「质点在里面，只进不出」：曲面里有一个圆点，外面套着一个虚线的小球面，八支箭头从曲面外面穿进来，都指向圆点，到小球面为止。右图标着「质点在外面，进来又出去」：圆点标着「质点」，在曲面右边的外面，五条线从左边穿进曲面，再从右边穿出来，会聚到圆点。](gravity-flux.svg)

:term[引力的高斯定律]{id="physics.general-relativity.gauss-law-gravity"}的两种情形。箭头是$\vb g$的方向，长短不表示大小。左图里，穿过$S$的箭头全都到了小球面，所以两处的通量相同。右图里，进来的和出去的正好抵消。

## 例题

### 例 1　篮球和子弹

篮球和子弹从同一点出手，都落在$10$米外、同样高的地方。篮球飞了$2$秒，子弹的水平速度是$500\,\mathrm{m/s}$，不计空气。重力加速度记作$g$，不带指标，免得和$g_{\mu\nu}$相混。它取$9.8\,\mathrm{m/s^2}$，$c$取$2.998\times10^8\,\mathrm{m/s}$。

(1) 两条弧在空间里各高多少？

(2) 横轴改画$ct$，竖轴仍是高度，两条弧弯曲的半径各是多少？

**为什么想到这么做**：弧弯得多厉害，看高度对横轴的二阶导数。横轴从水平距离换成$ct$，二阶导数就换了一个，速度从里面消失了。

**推导**：(1) 从出手算起，飞行的时间是$T$，高度是

$$
y=\frac12\,g\,t(T-t),\qquad h=\frac{gT^2}8 .
$$

$h$是正中间最高处的$y$。篮球${T=2}$秒，${h=4.9}$米。子弹${T=\frac{10}{500}=0.02}$秒，${h=4.9\times10^{-4}}$米，约半毫米。

(2) 横轴是${w=ct}$，所以

$$
\dv{^2y}{w^2}=\frac1{c^2}\,\dv{^2y}{t^2}=-\frac g{c^2} .
$$

弧又长又浅，$\dv yw$远小于$1$。这样的曲线，曲率（curvature）就是二阶导数的大小，半径是它的倒数：

$$
\frac{c^2}g=\frac{(2.998\times10^8)^2}{9.8}\,\mathrm m\approx9.17\times10^{15}\,\mathrm m .
$$

$1$光年是$9.46\times10^{15}$米，所以约是$0.97$光年。式子里没有$T$，篮球和子弹得数相同。

用弧的长和高再核一遍。浅的圆弧，半径约是弦长的平方除以高的$8$倍，也就是$\frac{(cT)^2}{8h}$。代进${h=\frac{gT^2}8}$，正是$\frac{c^2}g$。

水平方向也在动，不过$10$米和几千千米以上的$ct$相比，可以不计。

光年这个数，把两件事放在了一起：重力在日常里很重，在时空里却只是极浅的一道弯。日常的东西都慢，在时空里主要是沿着时间走，走上一秒就是三十万千米。弯得再浅，路这样长，也就掉下来了。

### 例 2　煤矿井底的摆

1854 年，艾里（George Airy）在英国南希尔兹（South Shields）附近的一口煤矿里比较两只摆。一只在井口，一只在井下$383$米处。用电报的信号来对，他发现井下的摆每天比井口的多走约$2.24$秒。

(1) 地球的密度只随到中心的距离变，不计自转。求$g$随$r$怎样变。

(2) 岩层的密度约是水的$2.5$倍，由艾里的结果求地球的平均密度。地球的半径取$6371$千米。

**为什么想到这么做**：往下走，离中心近了，$g$要变大。可是头顶上的岩层不再起作用，$g$又要变小。:term[引力的高斯定律]{id="physics.general-relativity.gauss-law-gravity"}把两件事一起算进去。摆的快慢告诉我们谁占上风。

**推导**：(1) 由讲解里的${g=\frac{GM(r)}{r^2}}$，对$r$求导。半径增加$\dd r$，里面多出一层$4\pi r^2\rho\,\dd r$的质量，所以

$$
\dv gr=\frac G{r^2}\cdot4\pi r^2\rho-\frac{2GM(r)}{r^3}=4\pi G\rho-\frac{2g}r .
$$

$\rho$是那一处的密度。在地面附近，平均密度$\bar\rho$满足${g=\frac43\pi G\bar\rho R}$，拿它消去$G$：

$$
\frac1g\,\dv gr=\frac1R\Bigl(\frac{3\rho}{\bar\rho}-2\Bigr) .
$$

$\rho$小于$\bar\rho$的三分之二时，它是负的，越往下$g$越大。

(2) 摆走得多快，正比于$\sqrt g$，见[单摆与复摆](lesson:physics.oscillations-waves.pendulums)，这里当已知。一天是$86400$秒，所以

$$
\frac{\Delta g}g=2\times\frac{2.24}{86400}\approx5.19\times10^{-5} .
$$

井深是$R$的$\frac{383}{6.371\times10^6}\approx6.01\times10^{-5}$，比起来很小，变化率当作不变。于是

$$
2-\frac{3\rho}{\bar\rho}=\frac{5.19\times10^{-5}}{6.01\times10^{-5}}\approx0.863,\qquad
\frac\rho{\bar\rho}\approx0.379 .
$$

岩层的密度是水的$2.5$倍，所以地球的平均密度约是水的$6.6$倍。

一口几百米的井，称出了整个地球。$g$往下反而变大，说明地球里面比地面的石头重得多。

今天知道的平均密度是水的$5.5$倍，艾里的结果偏大了两成。这里的模型把地球当作一层层均匀的球，真的煤矿四周，岩石疏密不一。要量的变化又只有十万分之五，一点误差就很要紧。

摆在井下走得快，不是井下的时间过得快。照${1+\frac\Phi{c^2}}$，井下的钟反而慢，慢的比例只有约$4\times10^{-14}$。

## 常见误区

- 「扔出去的球会拐弯，是因为空间在地球旁边弯了。」让球拐弯的是$g_{00}$沿高度变。空间那一块的$h_{ij}$和它的变化率，就算和$h_{00}$的差不多大，也只给球的加速度添上两份小修正。和主项相比，一份有$|h_{ij}|$那么大，是十亿分之一上下，另一份有$\frac{v^2}{c^2}$那么大，对篮球是$10^{-15}$上下。

  光有空间的几何，不能让静止的东西掉下来，见[测地线方程与自由下落](lesson:physics.general-relativity.geodesic-equation)第 6 题。慢慢运动的东西，也几乎不归它管。
- 「地面附近$h_{00}$只有十亿分之一，它的效果一定小得觉察不到。」定理里乘着$c^2$。每升高$1$米，$h_{00}$只变$2.2\times10^{-16}$。乘上$\frac{c^2}2$，就是$9.8\,\mathrm{m/s^2}$的重力。
- 「真空里${\nabla^2\Phi=0}$，所以那里没有引力。」它只说三个方向的二阶导数加起来是零。地球外面，$\vb g$沿半径越来越小，左右又朝中心聚拢，这两样正好抵消，$\vb g$本身并不是零。
