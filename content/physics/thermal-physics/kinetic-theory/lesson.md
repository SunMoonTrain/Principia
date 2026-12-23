---
id: physics.thermal-physics.kinetic-theory
title: |
  气体动理论
goal: |
  会由分子碰撞器壁推出压强公式，并把温度解释成分子平均平动动能的量度。
prerequisites: [physics.thermal-physics.ideal-gas-law, physics.newtonian-mechanics.momentum-impulse, physics.newtonian-mechanics.work-energy, physics.newtonian-mechanics.fluid-statics]
minutes: 39
summary: |
  理想气体中$p=\frac23\cdot\frac NV\langle\varepsilon_{\mathrm t}\rangle$；温度是分子平均平动动能的量度，$\langle\varepsilon_{\mathrm t}\rangle=\frac32\kB T$。
status: reviewed
---

## 这一节要回答的问题

给轮胎打气，轮胎越打越硬，可谁也看不见分子怎样把它往外撑。一个分子撞一下器壁微不足道，气体的压强（pressure）为什么又稳又均匀？

轮胎晒热了，也会变硬，里面的分子却一个也没有多。:term[温度]{id="physics.thermal-physics.temperature"}（temperature）升高，在分子那里变的是什么？

## 讲解

### 分子的热运动

往清水里滴一滴墨水，不搅也会慢慢散开。显微镜下看得更直接：悬浮在水里的小颗粒，被水分子撞得不停地乱抖。这叫作:term[布朗运动]{id="physics.thermal-physics.brownian-motion"}（Brownian motion），见[布朗运动与扩散](lesson:physics.thermal-physics.brownian-motion)。

::anchor{id="def-thermal-motion"}
大量分子永不停息的无规则运动叫作:term[热运动]{id="physics.thermal-physics.thermal-motion"}（thermal motion）。:term[温度]{id="physics.thermal-physics.temperature"}越高，热运动越剧烈。

读法：不用推，也不用搅，分子自己就一直在乱跑。

为什么这样定义：墨水散开、气体有压强，都来自这种杂乱的运动。

边界情况：刮风时，空气整体的流动不算热运动。分子相对于整体流动的杂乱运动才算。

::anchor{id="def-kinetic-theory"}
用力学规律加上对大量分子求平均，来解释压强、温度这些宏观（macroscopic）性质，这样的理论叫作:term[气体动理论]{id="physics.thermal-physics.kinetic-theory"}（kinetic theory of gases）。

读法：不去管某一个分子怎样，只算一大群分子平均起来怎样。

为什么这样定义：室温下，$1\,\mathrm{cm^3}$空气里约有$2.5\times10^{19}$个分子，没法一个个追踪。可分子越多，平均值越稳定。

边界情况：液体和稠密的气体里，分子之间的力不能不管。

::anchor{id="def-ideal-gas-model"}
把:term[理想气体]{id="physics.thermal-physics.ideal-gas"}（ideal gas）的分子想成质点，除了碰撞的瞬间互不作用。碰壁是弹性碰撞（elastic collision），垂直于器壁的速度分量反向、大小不变，平行的分量不变。分子很多，没有哪个方向特殊。这叫作理想气体的微观模型（microscopic model of an ideal gas）。

读法：一大群小点，平时直着飞，碰到壁就原样弹回来。

为什么这样定义：这是能算出压强的最简单的模型。

边界情况：压强很大、温度很低时，分子本身的大小和分子之间的吸引不能忽略（[理想气体状态方程](lesson:physics.thermal-physics.ideal-gas-law)第 7 题）。

第$i$个分子的速度写成${\vb v_i=(v_{ix},v_{iy},v_{iz})}$。尖括号表示同一时刻对所有$N$个分子求平均，例如

$$
\langle v_x^2\rangle=\frac1N\sum_iv_{ix}^2 .
$$

课本常把$\langle v^2\rangle$写成$\overline{v^2}$，本领域的横线留给对时间的平均。

由点积（dot product），${v^2=v_x^2+v_y^2+v_z^2}$。没有哪个方向特殊，三个方向的平均就相等，所以

$$
\langle v_x^2\rangle=\langle v_y^2\rangle=\langle v_z^2\rangle=\frac13\langle v^2\rangle .
$$

### 压强从哪里来

先说清几个字母：

- $p$只表示压强，分子的动量（momentum）写成$mv_x$。
- 面积写$A$，$S$留给:term[熵]{id="physics.thermal-physics.entropy"}（entropy）。
- 时间间隔写$\Delta t$，$T$是:term[温度]{id="physics.thermal-physics.temperature"}。

长方体盒子沿$x$方向长$L$，右壁的面积是$A$（下图）。看第$i$个分子，$v_{ix}$取大小。它撞上右壁时，速度的$x$分量是$v_{ix}$，弹回后是$-v_{ix}$。

由动量定理（impulse–momentum theorem）和牛顿第三定律（Newton's third law），右壁受到沿$x$方向的冲量（impulse），大小是$2mv_{ix}$。

![左图：长方体盒子沿 x 方向长 L，右壁（蓝色加粗）面积为 A，盒子里画着一个分子来回反弹的折线路径，圆点是分子，小圈标出它撞右壁的地方。右图放大这一次碰撞：撞前速度分量为 v_x、v_y，撞后为 −v_x、v_y，器壁受到沿 x 方向、大小为 2mv_x 的冲量。示意图，冲量箭头的长短不按比例](wall-collision.svg)

它飞到左壁再飞回来，沿$x$方向走$2L$。碰到其余侧壁时，$v_{ix}$不变。所以它每隔$\frac{2L}{v_{ix}}$撞一次右壁。

取很长的时间$\Delta t$，它撞右壁约$\frac{v_{ix}\Delta t}{2L}$次，冲量共约

$$
2mv_{ix}\cdot\frac{v_{ix}\Delta t}{2L}=\frac{mv_{ix}^2}L\Delta t .
$$

除以$\Delta t$，它对右壁的平均力（average force，见[动量与冲量](lesson:physics.newtonian-mechanics.momentum-impulse#def-average-force)）是$\frac{mv_{ix}^2}L$。$N$个分子加起来，右壁受的力是

$$
F=\sum_i\frac{mv_{ix}^2}L=\frac{Nm}L\langle v_x^2\rangle .
$$

::anchor{id="def-mean-translational-ke"}
分子整体的平移叫作平动（translation），一个分子的平动动能（translational kinetic energy）是${\varepsilon_{\mathrm t}=\frac12mv^2}$。它对所有分子的平均值${\langle\varepsilon_{\mathrm t}\rangle=\frac12m\langle v^2\rangle}$叫作:term[平均平动动能]{id="physics.thermal-physics.mean-translational-kinetic-energy"}（mean translational kinetic energy）。

读法：分子因为整个在飞而带着的能量，平均每个有多少。

为什么这样定义：分子的动量只由整个分子平移的速度决定，压强也就只和平动有关。

边界情况：单原子分子（monatomic molecule）的动能就是平动动能。别的分子还会转动、振动（见[能量均分定理](lesson:physics.thermal-physics.equipartition)）。

::anchor{id="thm-pressure"}
定理：:term[理想气体]{id="physics.thermal-physics.ideal-gas"}处在:term[平衡态]{id="physics.thermal-physics.equilibrium-state"}（equilibrium state）、整体不流动时，在微观模型里，压强${p=\frac13\cdot\frac NV\,m\langle v^2\rangle=\frac23\cdot\frac NV\langle\varepsilon_{\mathrm t}\rangle}$，$\frac NV$是:term[数密度]{id="physics.thermal-physics.number-density"}（number density）。

:::proof
**证明思路**：压强是力除以面积，而${LA=V}$，所以

$$
p=\frac FA=\frac{Nm}{LA}\langle v_x^2\rangle=\frac NV\,m\langle v_x^2\rangle .
$$

代入${\langle v_x^2\rangle=\frac13\langle v^2\rangle}$，得到第一个等号。再由平均平动动能的定义，${m\langle v^2\rangle=2\langle\varepsilon_{\mathrm t}\rangle}$，得到第二个等号。
:::

读法：压强是单位体积里全部分子平动动能的三分之二。

推导里没有管分子之间的碰撞，也把器壁当成了光滑的镜面。为什么可以这样做，见第 8 题。盒子不是长方体时，结果也一样，第 6 题换一种办法来推。

所以压强来自分子的:term[热运动]{id="physics.thermal-physics.thermal-motion"}。$0\,^\circ\mathrm C$、1 标准大气压（standard atmosphere）下，每平方厘米的器壁每秒挨$10^{23}$次量级的撞击。次数这样多，平均下来就成了稳定、均匀的压强。

温度不变时，撞击的次数和数密度成正比。给轮胎打气，里面的分子变密，器壁每秒挨的撞击变多，轮胎就越来越硬。

### 温度的微观意义

::anchor{id="thm-temperature-ke"}
定理：处在:term[平衡态]{id="physics.thermal-physics.equilibrium-state"}的:term[理想气体]{id="physics.thermal-physics.ideal-gas"}，分子的:term[平均平动动能]{id="physics.thermal-physics.mean-translational-kinetic-energy"}只由:term[温度]{id="physics.thermal-physics.temperature"}决定，${\langle\varepsilon_{\mathrm t}\rangle=\frac32\kB T}$，和气体的种类无关。$\kB$是:term[玻尔兹曼常量]{id="physics.thermal-physics.boltzmann-constant"}（Boltzmann constant），$T$是:term[热力学温度]{id="physics.thermal-physics.thermodynamic-temperature"}（thermodynamic temperature）。

:::proof
**证明思路**：同一个压强有两种写法，一种是上面的压强公式，一种是${p=\frac NV\kB T}$（见[理想气体状态方程](lesson:physics.thermal-physics.ideal-gas-law#def-number-density)）。两者相等：

$$
\frac23\cdot\frac NV\langle\varepsilon_{\mathrm t}\rangle=\frac NV\kB T .
$$

约掉$\frac NV$即得。
:::

读法：温度是分子平均平动动能的量度，温度越高，:term[热运动]{id="physics.thermal-physics.thermal-motion"}越剧烈。这就是温度的微观意义。

轮胎晒热了，分子没有多，变的是它们平均起来跑得更快，压强也就更大。

$300\,\mathrm K$时，${\kB T\approx4.14\times10^{-21}\,\mathrm J}$，${\langle\varepsilon_{\mathrm t}\rangle\approx6.21\times10^{-21}\,\mathrm J}$。这个数小极了，把$1\,\mathrm{cm^3}$空气里的分子全加起来，平动动能也只有约$0.15\,\mathrm J$。

这里只对理想气体推了出来。温度不太低时，液体、固体里分子的平均平动动能也是$\frac32\kB T$（见[能量均分定理](lesson:physics.thermal-physics.equipartition)）。所以热茶里的分子，平均确实比冷茶里的快。

同温下各种分子的平均平动动能相同，所以压强只由:term[数密度]{id="physics.thermal-physics.number-density"}和温度决定，和分子的种类、轻重无关。

### 方均根速率

::anchor{id="def-rms-speed"}
${v_{\mathrm{rms}}=\sqrt{\langle v^2\rangle}}$叫作:term[方均根速率]{id="physics.thermal-physics.rms-speed"}（root-mean-square speed）：先平方，再对分子求平均，再开方。处在:term[平衡态]{id="physics.thermal-physics.equilibrium-state"}的:term[理想气体]{id="physics.thermal-physics.ideal-gas"}中，${v_{\mathrm{rms}}=\sqrt{\frac{3\kB T}m}=\sqrt{\frac{3RT}M}}$，$R$是:term[摩尔气体常量]{id="physics.thermal-physics.molar-gas-constant"}（molar gas constant），$M$是:term[摩尔质量]{id="physics.thermal-physics.molar-mass"}（molar mass）。

第一个等号由${\frac12m\langle v^2\rangle=\frac32\kB T}$得来。第二个等号用了${\kB=\frac R{N_{\mathrm A}}}$和${m=\frac M{N_{\mathrm A}}}$。

读法：它是一群分子有代表性的快慢，由:term[温度]{id="physics.thermal-physics.temperature"}和分子的轻重决定。

为什么这样定义：压强和温度管的都是$\langle v^2\rangle$，开方后就是一个速率，能直接说分子跑得多快。$300\,\mathrm K$时，氮分子的方均根速率约$517\,\mathrm{m/s}$，氢分子约$1.93\,\mathrm{km/s}$。

边界情况：它不是速率的平均值$\langle v\rangle$。由

$$
\langle v^2\rangle-\langle v\rangle^2=\bigl\langle(v-\langle v\rangle)^2\bigr\rangle\ge0 ,
$$

得${\langle v\rangle\le v_{\mathrm{rms}}}$，分子的速率全都相同时才相等。单个分子的速率相差很远（见[麦克斯韦速率分布](lesson:physics.thermal-physics.maxwell-speed-distribution)）。

## 几何图像

:::anim{component="function-plot"}
range: { x: [0, 1000], y: [0, 4000] }
functions:
  - expr: "sqrt(3*8.314*x/0.002016)"
    label: |
      氢气
  - expr: "sqrt(3*8.314*x/0.004003)"
    label: |
      氦气
  - expr: "sqrt(3*8.314*x/0.028013)"
    label: |
      氮气
  - expr: "sqrt(3*8.314*x/0.031999)"
    label: |
      氧气
  - expr: "2370 + 0*x"
    label: |
      月球的逃逸速度
:::

横轴是:term[热力学温度]{id="physics.thermal-physics.thermodynamic-temperature"}$T$（$\mathrm K$，图上写作 x）。纵轴是:term[方均根速率]{id="physics.thermal-physics.rms-speed"}（$\mathrm{m/s}$，图上写作 y）。四条曲线从上到下是氢气、氦气、氮气、氧气，水平线是月球的逃逸速度（escape velocity）$2.37\,\mathrm{km/s}$。

同一:term[温度]{id="physics.thermal-physics.temperature"}下，越轻的分子跑得越快。月球为什么几乎没有大气，见第 4 题。

## 例题

### 例 1　不知道是什么气体，也能求方均根速率

$0\,^\circ\mathrm C$、1 标准大气压下，空气的密度（density）是$1.29\,\mathrm{kg/m^3}$。把空气当成一种气体，空气分子的:term[方均根速率]{id="physics.thermal-physics.rms-speed"}是多少？

**为什么想到这么做**：压强公式里的$\frac NVm$是单位体积里分子的总质量，也就是密度$\rho$。所以${p=\frac13\rho\langle v^2\rangle}$，用不着知道分子是什么。

**推导**：1 标准大气压是$1.013\times10^5\,\mathrm{Pa}$，

$$
v_{\mathrm{rms}}=\sqrt{\frac{3p}\rho}=\sqrt{\frac{3\times1.013\times10^5}{1.29}}\,\mathrm{m/s}\approx485\,\mathrm{m/s} .
$$

空气的:term[摩尔质量]{id="physics.thermal-physics.molar-mass"}取$29\,\mathrm{g/mol}$，用$\sqrt{\frac{3RT}M}$验算，也是约$485\,\mathrm{m/s}$。

空气分子每秒飞将近半千米，比那时空气里的声音（约$331\,\mathrm{m/s}$）还快。只称一称空气、量一量气压，就知道了看不见的分子有多快。

## 常见误区

- 「:term[温度]{id="physics.thermal-physics.temperature"}升高，每个分子都运动得更快。」温度只管平均。任何时刻都有快有慢，升温以后，照样有许多分子比升温前的平均还慢。
- 「密封容器里气体的压强是重力压出来的，和液体一样。」压强来自分子的:term[热运动]{id="physics.thermal-physics.thermal-motion"}，失重的飞船舱里，空气照样有压强。在地面上，高$1\,\mathrm m$的一箱空气，上下的压强也只差约$12\,\mathrm{Pa}$。
