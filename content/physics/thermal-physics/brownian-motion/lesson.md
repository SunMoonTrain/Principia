---
id: physics.thermal-physics.brownian-motion
title: |
  布朗运动与扩散
goal: |
  会用随机游走描述布朗运动，并推出均方位移随时间线性增长和爱因斯坦关系。
prerequisites: [physics.thermal-physics.equipartition, physics.thermal-physics.heat-conduction-diffusion, math.probability.random-walks, physics.newtonian-mechanics.drag]
minutes: 70
summary: |
  一个方向上${\langle x^2\rangle\approx2Dt}$，${D=\frac{\kB T}b}$，时间要远长于$\frac mb$。
status: reviewed
---

## 这一节要回答的问题

1827 年，英国植物学家布朗（Robert Brown）把花粉里出来的微粒泡在水里，放到显微镜下看。微粒抖个不停。他起先疑心它们是活的，可换成玻璃粉、石粉，照样抖。

一颗直径 1 微米的小球，一分钟能抖出多远？看它抖出多远，又怎么能算出一摩尔有多少个分子？

## 讲解

### 停不下来的抖动

一杯水看上去静止，水分子却都在做:term[热运动]{id="physics.thermal-physics.thermal-motion"}（thermal motion）。它们从四面八方撞水里的微粒。每一瞬间，各边撞来的力不会正好抵消。这一瞬间把微粒往左推，下一瞬间又往右推，微粒就抖起来。

::anchor{id="def-brownian-motion"}
悬浮在液体或气体里的微小颗粒，被周围的分子不停地撞击而做的无规则运动，叫作:term[布朗运动]{id="physics.thermal-physics.brownian-motion"}（Brownian motion）。

读法：抖的是颗粒，撞它的是分子。1 微米的小球里有几百亿个原子，在显微镜下看得见。撞它的水分子看不见。

为什么这样定义：细小的颗粒乱动，原因不止一种。定义里写明「被周围的分子撞击」，为的是把别的原因排除在外。

边界情况：阳光里翻飞的灰尘，主要是被气流带着走，不算。大的颗粒同样被撞，只是抖得太小，看不出来。

### 抖出多远

追着一颗颗粒看，它忽左忽右，说不出规律。所以同时看许多同样的颗粒。每一颗都从自己在${t=0}$时的位置量起，过了时间$t$，沿$x$方向的位移记作$x$。

$\langle\ \rangle$的意思照[气体动理论](lesson:physics.thermal-physics.kinetic-theory)，是同一时刻对所有颗粒求平均。设颗粒很多、互不影响。由大数定律（law of large numbers），这个平均和概率论里的期望（expectation）$\operatorname{E}$几乎相等。下面把两者当作一回事。

也可以只盯住一颗，每隔同样长的时间记一次位置，把各段位移当作许多次重复。间隔不是极短时，各段几乎互不影响，段数又多，求出的平均也几乎一样。

往左往右机会一样，所以${\langle x\rangle=0}$。平均位移说不出抖得多厉害，得换一个量。

::anchor{id="def-mean-square-displacement"}
许多同样的颗粒，在时间$t$里各自沿$x$方向移动了$x$，离出发点的距离是$s$。$\langle x^2\rangle$叫作一个方向上的:term[均方位移]{id="physics.thermal-physics.mean-square-displacement"}（mean square displacement），$\langle s^2\rangle$叫作空间里的均方位移。

读法：先平方，再求平均。把它开平方，就是[随机游走](lesson:math.probability.random-walks#def-rms-distance)里的均方根距离（root-mean-square distance）。「均方根」和:term[方均根速率]{id="physics.thermal-physics.rms-speed"}（root-mean-square speed）里的「方均根」是一个意思。

为什么这样定义：平方以后，往左往右不再抵消，三个方向又能直接相加，${s^2=x^2+y^2+z^2}$。没有哪个方向特殊，所以${\langle s^2\rangle=3\langle x^2\rangle}$。

边界情况：一个方向上的和空间里的差 3 倍。看到「均方位移」四个字，先问清是哪一种。

[随机游走](lesson:math.probability.random-walks#thm-rw-diffusion)（random walk）的定理 4 正好用得上。沿一个方向看，设颗粒每隔时间$\tau$走一步，步长是$a$，往左往右机会各半，各步互不影响。记${D=\frac{a^2}{2\tau}}$，每走完一步的时刻，都有

$$
\langle x^2\rangle=2Dt ,\qquad\langle s^2\rangle=6Dt .
$$

左边的是一个方向上的。三个方向各用一次，加起来就是右边的，那是空间里的。均方位移和时间成正比，均方根距离只和$\sqrt t$成正比。

### 一颗怎样抖，一群怎样散

[热传导与扩散](lesson:physics.thermal-physics.heat-conduction-diffusion#def-diffusion)的菲克定律（Fick's law）里也有一个$D$，说的是一群颗粒怎样散开。这两个$D$是同一个。

::anchor{id="thm-walk-diffusion"}
**定理**　设许多颗粒互不影响，沿$z$方向各自做随机游走：每隔时间$\tau$走一步，步长是$a$，往上往下机会各半。设高度$z$处每单位体积里颗粒的质量是$\rho_1(z)$，它在一步那么远的距离里变化很小。则颗粒的:term[扩散]{id="physics.thermal-physics.diffusion"}（diffusion）近似服从菲克定律${j=-D\dv{\rho_1}z}$，:term[扩散系数]{id="physics.thermal-physics.diffusion-coefficient"}（diffusion coefficient）是${D=\frac{a^2}{2\tau}}$。

:::proof
**证明思路**：取高度$z_0$处的一个水平面。在时间$\tau$里，从下往上穿过它的颗粒，来自下方厚$a$的一层，那里有一半往上走。从上往下的，来自上方厚$a$的一层，也是一半。

两层的密度各取正中间的值。每秒每单位面积净往上带过的质量约是

$$
j\approx\frac1\tau\cdot\frac a2\Bigl[\rho_1\bigl(z_0-\tfrac a2\bigr)-\rho_1\bigl(z_0+\tfrac a2\bigr)\Bigr]\approx-\frac{a^2}{2\tau}\dv{\rho_1}z .
$$

和菲克定律比较，就得到$D$。
:::

读法：每一颗都没有偏向，可密的地方出来的颗粒多，疏的地方出来的少。合起来，就从密处流向疏处。

边界情况：颗粒挤得很密、老是互相碰到时，「互不影响」不成立，这条定理就不能用。

还剩一个问题：$D$有多大？$a$和$\tau$都看不清，得从颗粒受的力算起。

### 水给颗粒的两种力

水分子撞颗粒的力，除去浮力（buoyant force），可以分成两部分。颗粒往前走时，迎面撞来的更多更猛，平均下来把它往回拖，这是阻力（drag）。和速度成正比的叫线性阻力（linear drag），见[与速度有关的阻力](lesson:physics.newtonian-mechanics.drag#def-drag)。沿$x$方向，它是$-b\dv xt$，$b$是阻力系数。

::anchor{id="def-random-force"}
周围分子对颗粒的作用力，减去浮力和线性阻力以后剩下的部分，叫作随机力（random force），沿$x$方向的分量记作$\xi$。对它作两条假设：一，它的平均为零，${\langle\xi\rangle=0}$；二，它和颗粒当时的位置无关。

读法：阻力是撞击里有规律的那一部分，随机力是忽左忽右的那一部分。

为什么这样假设：平均的效果已经算进浮力和阻力了。水又处处一样，颗粒在这里还是在那里，挨的撞没有分别。

边界情况：颗粒贴着器壁时，离壁多远会影响它受的力，第二条就不成立。这两条是假设，不是推出来的，对不对要由实验来判。

阻力系数$b$有多大？小球的情形，1851 年斯托克斯（George Stokes）算出来了。

::anchor{id="thm-stokes-drag"}
**定理（斯托克斯定律，Stokes' law）**　半径为$r$的小球，在:term[黏度]{id="physics.thermal-physics.viscosity"}（coefficient of viscosity）为$\eta$的流体里缓慢地匀速运动。设小球比流体的分子大得多，离器壁和别的颗粒都很远，紧贴球面的流体跟着球一起走。则它受的阻力是线性阻力，阻力系数${b=6\pi\eta r}$。

读法：流体越黏，球越大，拖得越狠。要推出$6\pi$，得解流体的运动方程。这是定理，这里不证。

「缓慢」是说，把水推开所费的力，比水的黏性拖拽小得多。微米大小的球在水里每秒走几毫米，也算慢。边界情况：钾离子和水分子差不多大，用这个式子只能得到粗略的结果。

### 爱因斯坦关系

::anchor{id="thm-einstein-relation"}
**定理（:term[爱因斯坦关系]{id="physics.thermal-physics.einstein-relation"}，Einstein relation）**　质量为$m$的颗粒悬浮在:term[温度]{id="physics.thermal-physics.temperature"}（temperature）为$T$的流体里，和流体处在:term[平衡态]{id="physics.thermal-physics.equilibrium-state"}（equilibrium state）。沿$x$方向，它只受线性阻力和随机力，阻力系数是$b$，随机力满足上面两条假设。则时间$t$比$\frac mb$长得多时，${\langle x^2\rangle\approx\frac{2\kB T}bt}$，也就是${D=\frac{\kB T}b}$。对服从斯托克斯定律的小球，${D=\frac{\kB T}{6\pi\eta r}}$。

式子里的$\kB$是:term[玻尔兹曼常量]{id="physics.thermal-physics.boltzmann-constant"}（Boltzmann constant）。下面的证法是朗之万（Paul Langevin）1908 年给出的。

:::proof
**证明**：第一步，写运动方程。${m\frac{\dd^2x}{\dd t^2}=-b\dv xt+\xi}$，两边乘$x$。由乘积的求导法则，

$$
\frac{\dd}{\dd t}\Bigl(x\dv xt\Bigr)=\Bigl(\dv xt\Bigr)^2+x\frac{\dd^2x}{\dd t^2} .
$$

所以

$$
m\frac{\dd}{\dd t}\Bigl(x\dv xt\Bigr)=m\Bigl(\dv xt\Bigr)^2-bx\dv xt+x\xi .
$$

第二步，对所有颗粒求平均。颗粒再多也是有限个，平均就是有限项相加，再除以个数。所以先求导再平均，和先平均再求导，结果一样。记${y=\Bigl\langle x\dv xt\Bigr\rangle}$，左边就是$m\dv yt$。

第三步，定出右边的两个平均。把颗粒当作一个很大的分子，$\frac12m\bigl(\dv xt\bigr)^2$是它能量里的一个平方项。由:term[能量均分定理]{id="physics.thermal-physics.equipartition-theorem"}（equipartition theorem），它的平均是$\frac12\kB T$，见[那一节的定理](lesson:physics.thermal-physics.equipartition#thm-equipartition)。

随机力和位置无关，[乘积的平均就等于平均的乘积](lesson:math.probability.covariance#thm-independent-product)，${\langle x\xi\rangle=\langle x\rangle\langle\xi\rangle}$。随机力平均为零，所以它是 0。两条假设都用在这里，也只用在这里。于是

$$
m\dv yt=\kB T-by .
$$

第四步，解这个方程。它和[线性阻力下的下落](lesson:physics.newtonian-mechanics.drag#thm-linear-drag)的方程一个样子，只是速度换成$y$，$mg$换成$\kB T$。${t=0}$时每颗的$x$都是 0，所以那时${y=0}$。照那里分离变量，

$$
y=\frac{\kB T}b\bigl(1-e^{-bt/m}\bigr) .
$$

第五步，回到:term[均方位移]{id="physics.thermal-physics.mean-square-displacement"}。$x^2$对时间的导数是$2x\dv xt$。求平均，均方位移对时间的导数就是$2y$。

时间比$\frac mb$长得多以后，$y$几乎就是$\frac{\kB T}b$。从这时起，均方位移每秒增加$\frac{2\kB T}b$。

开头那一小段里，$y$还没有长到头。为此少掉的，总共不超过$\frac{2\kB T}b\cdot\frac mb$，见第 6 题。$t$比$\frac mb$长得多时，它和$\frac{2\kB T}bt$相比可以略去。所以${\langle x^2\rangle\approx\frac{2\kB T}bt}$，和$2Dt$比较，${D=\frac{\kB T}b}$。
:::

证明里没有用到随机游走。均方位移和时间成正比，是从力学、能量均分和两条假设算出来的，不是先放进去的。

读法：$\kB T$说的是水分子撞得多猛，$b$说的是水拖得多狠。撞它的和拖它的是同一群分子，所以知道温度和拖拽，就知道它抖得多快。

边界情况：略去的是开头约$\frac mb$那么长的一段时间。那时颗粒来不及掉头，位移大致和时间成正比。随机游走一节的第 5 题，用一步一步走的模型说过这件事。

竖直方向上还有重力和浮力。两者不相等时，颗粒边抖边往下沉或往上浮，这条定理就只用在水平方向上。

开头那一段能不能略，看$t$是$\frac mb$的多少倍。1 微米的小球在水里，$\frac mb$约$7\times10^{-8}$秒，见例 1。照证明里的方程算，隔 1 秒看一次，略去这一段，误差不到千万分之一。

真要看$\frac mb$这么短的时间，$-b\dv xt$这个式子也不准了。小球一加速，就得带着周围的水一起加速（见[势流](lesson:physics.continuum-mechanics.potential-flow#thm-added-mass)），斯托克斯定律说的却是匀速运动。所以$\frac mb$只当作数量级来用。

真实的水里，被带动的水静下来得慢，影响拖得比$\frac mb$久得多。这颗小球隔 1 秒看，$\langle x^2\rangle$比$2Dt$小万分之几，显微镜下量不出来。时间越长，差的比例越小，$D$不受影响。这里不证。

### 从抖动数出分子

小球的:term[爱因斯坦关系]{id="physics.thermal-physics.einstein-relation"}里，:term[扩散系数]{id="physics.thermal-physics.diffusion-coefficient"}、:term[温度]{id="physics.thermal-physics.temperature"}、:term[黏度]{id="physics.thermal-physics.viscosity"}和半径都量得出来，只剩$\kB$不知道，于是能把它算出来。:term[摩尔气体常量]{id="physics.thermal-physics.molar-gas-constant"}（molar gas constant）$R$早就由气体的实验量准了。再由${R=N_{\mathrm A}\kB}$，就得到:term[阿伏伽德罗常量]{id="physics.thermal-physics.avogadro-constant"}（Avogadro constant）$N_{\mathrm A}$，也就是一摩尔里分子的个数。

1905 年，爱因斯坦（Albert Einstein）提出了这个办法。从 1908 年起，法国的佩兰（Jean Perrin）把它做成了实验。他用藤黄（gamboge）的树脂做出大小几乎一样的小球，每隔 30 秒在显微镜下记一次位置。

佩兰用几种办法得到的$N_{\mathrm A}$，大多在$6\times10^{23}$到$7\times10^{23}$之间。今天的值是$6.02\times10^{23}$。

那时还有科学家不信真有原子。化学家奥斯特瓦尔德（Wilhelm Ostwald）是其中有名的一位，1909 年前后也公开改了口。佩兰靠证实物质由分子组成的这些工作，得了 1926 年的诺贝尔物理学奖。

## 几何图像

![左图：一条折线从左边的起点出发，来回曲折，走到右上方的终点，每个折点是一颗小球每隔 30 秒的位置，左下角的标尺是 20 微米。右图：两根轴都是对数刻度，横轴是 t 是 m/b 的几倍，标着 0.01、1、100，纵轴是一个方向上的均方位移。蓝色曲线左下段斜率是 2，右上段斜率是 1，在标着 t = m/b 的圆点附近逐渐转弯。两条虚线是两段各自延长出去的直线](jitter.svg)

左图是计算机模拟的，不是实测。小球的直径是 1.0 微米，水温 25 ℃，$D$用例 1 算出的值。每隔 30 秒记一次水平面里的位置，一共 30 分钟。

折线只是把相邻两次的位置连起来。小球不是沿直线走过去的：两点之间多记几次，每一段又会变成一条同样曲折的线。折线全长约 400 微米，终点离起点只有约 58 微米。

右图画的是证明里算出的:term[均方位移]{id="physics.thermal-physics.mean-square-displacement"}。两根轴上每一格都是 10 倍，在这样的图上，和$t^2$成正比的是斜率为 2 的直线，和$t$成正比的是斜率为 1 的直线。曲线在$\frac mb$附近从前一种转到后一种，虚线是这两段各自的延长线。显微镜下看到的，全在右边很远的地方。

## 例题

### 例 1　1 微米的小球能抖出多远

直径 1.0 微米的小球悬在 25 ℃ 的水里，水的:term[黏度]{id="physics.thermal-physics.viscosity"}是$0.89\times10^{-3}\,\mathrm{Pa\cdot s}$。

1. 沿一个方向，1 秒、1 分钟里的均方根距离各是多少？
2. 小球:term[热运动]{id="physics.thermal-physics.thermal-motion"}的:term[方均根速率]{id="physics.thermal-physics.rms-speed"}是多少？为什么看上去远没有这么快？小球的密度取$1.05\times10^3\,\mathrm{kg/m^3}$。

**为什么想到这么做**：小球比水分子大得多，动得又慢，斯托克斯定律能用。先算$b$，由:term[爱因斯坦关系]{id="physics.thermal-physics.einstein-relation"}得到$D$，再用${\langle x^2\rangle=2Dt}$。第 2 问用:term[能量均分定理]{id="physics.thermal-physics.equipartition-theorem"}，再和时间$\frac mb$对照。

**推导**：

1. 半径是$0.50\times10^{-6}\,\mathrm m$，所以${b=6\pi\eta r\approx8.4\times10^{-9}\,\mathrm{kg/s}}$。${T=298\,\mathrm K}$时，${\kB T\approx4.11\times10^{-21}\,\mathrm J}$，于是

   $$
   D=\frac{\kB T}b\approx4.9\times10^{-13}\,\mathrm{m^2/s} .
   $$

   1 秒里，${\sqrt{2Dt}\approx0.99\times10^{-6}\,\mathrm m}$，约 1 微米，和小球的直径一样大。1 分钟是 1 秒的 60 倍，均方根距离只是$\sqrt{60}$倍，约 7.7 微米。

2. 小球的质量是${m\approx5.5\times10^{-16}\,\mathrm{kg}}$。三个方向合起来，$\frac12m\langle v^2\rangle=\frac32\kB T$，

   $$
   \sqrt{\langle v^2\rangle}=\sqrt{\frac{3\kB T}m}\approx4.7\times10^{-3}\,\mathrm{m/s} .
   $$

   每秒约 4.7 毫米。可${\frac mb\approx6.6\times10^{-8}\,\mathrm s}$，过了大约这么久，原来的速度就被打乱了。这段时间里它只走开约 0.3 纳米，比一个水分子大不了多少。

小球每秒要重新挑上千万次方向，走的路几乎全抵消掉了。1 秒以后，它沿一个方向只挪开约 1 微米，不是几毫米。显微镜看不到 0.3 纳米的挪动，看到的只是抵消以后剩下的那一点。

### 例 2　一滴墨水不搅，多久散到 1 厘米

设墨粒是半径 100 纳米的小球，水温和:term[黏度]{id="physics.thermal-physics.viscosity"}同例 1。水完全不流动时，墨粒沿一个方向的均方根距离长到 1 厘米，要多久？

**为什么想到这么做**：$D$和半径成反比，由例 1 换算就行。再由${\langle x^2\rangle=2Dt}$反过来求$t$。

**推导**：半径是例 1 的$\frac15$，$D$就是 5 倍，约$2.5\times10^{-12}\,\mathrm{m^2/s}$。记${L=1\,\mathrm{cm}}$，

$$
t=\frac{L^2}{2D}\approx\frac{(1.0\times10^{-2})^2}{2\times2.5\times10^{-12}}\,\mathrm s=2.0\times10^7\,\mathrm s ,
$$

也就是七八个月。

真的墨水滴进杯子，几分钟就散开了。靠的不是:term[扩散]{id="physics.thermal-physics.diffusion"}，是水的流动：墨滴下沉，杯子里又有冷有热，水从来没有真正静止过。

[热传导与扩散](lesson:physics.thermal-physics.heat-conduction-diffusion)例 2 估香味散开时，用的是${t\approx\frac{L^2}D}$，和这里差一个因子 2。那里只要数量级，这里规定了「均方根距离等于$L$」。换一种规定，系数就变，$t$和$L^2$成正比不变。

## 常见误区

- 「颗粒抖动，是因为它自己的分子在做:term[热运动]{id="physics.thermal-physics.thermal-motion"}。」颗粒里分子之间的力是内力（internal force），加起来是零，推不动整个颗粒。推它的是周围的分子。
- 「水有阻力，颗粒抖着抖着就会停下来。」阻力一直在消耗颗粒的动能（kinetic energy），随机力有时加、有时减，平均下来是在补。和水处在:term[平衡态]{id="physics.thermal-physics.equilibrium-state"}时，消耗多少就补多少，沿一个方向的平均动能保持$\frac12\kB T$。
- 「小球 1 秒挪了 1 微米，所以它的速率就是每秒 1 微米。」换一个间隔再量，数就变了。例 1 的小球，隔 0.01 秒量一次，沿一个方向约挪 0.1 微米，算出来成了每秒约 10 微米。间隔缩到百分之一，算出的速率变成 10 倍，所以它不是小球真正的速率。
