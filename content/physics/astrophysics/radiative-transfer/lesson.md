---
id: physics.astrophysics.radiative-transfer
title: |
  辐射转移：光怎样走出一颗星
goal: |
  会用光学深度说明太阳为什么有一条清楚的边、边上为什么暗，并推出热怎样靠光一点点往外渗。
prerequisites: [physics.astrophysics.stellar-spectra, physics.astrophysics.virial-theorem, physics.quantum-mechanics.cross-sections, physics.electromagnetism.larmor-formula, math.probability.random-walks]
minutes: 122
summary: |
  你看到的是光学深度约为 1 的那一层；斜着看，它更浅、更冷。
status: reviewed
---

## 这一节要回答的问题

太阳是一团气体，从里到外没有一处是硬的。可是透过专门看太阳的滤光片去看，它有一条刀切一样的边。这条边从哪里来？

再看仔细一点，圆面并不一样亮，边上明显比中间暗。一团气体，凭什么有边，边上又凭什么暗？

## 讲解

### 每千克气体，挡得住多大一片光

光穿过气体，一路上会撞上东西：给原子吸收掉，或者被电子弹开。每立方米有$n$个靶子，每个的截面（cross section）是$\sigma_1$。走过路程$x$，留在束里的光只剩$e^{-n\sigma_1x}$倍，这在[散射截面](lesson:physics.quantum-mechanics.cross-sections#thm-attenuation)里算过。

指数$n\sigma_1x$是个没有单位的数，它才是要紧的。一段稀薄的长路，和一段稠密的短路，这个数一样，挡光就一样。

::anchor{id="def-optical-depth"}
光子（photon）沿一条直路穿过一段东西，路上的靶子散布得杂乱，平均要撞上几次，叫作这段路的:term[光学深度]{id="physics.astrophysics.optical-depth"}（optical depth），记作$\tau$。它等于靶子的截面乘上沿路每平方米横截面上的靶子数，散射和吸收都算在截面里。

读法：$\tau$远小于 1，看得穿。$\tau$远大于 1，看不穿。一次也不撞、直着穿过去的占$e^{-\tau}$，每穿过一段就乘一次，所以一段段的$\tau$可以相加。

为什么用它：气体有多密、路有多长，光不分开计较，只认撞几次。边界情况：${\tau=1}$不是一堵墙，还有${e^{-1}\approx37\%}$直接穿过去。[伽马射线暴](lesson:physics.astrophysics.gamma-ray-bursts#def-optical-depth)里用的也是这个数。

恒星里的气体有许多种靶子，一种一种数太烦。不如把一千克气体里所有靶子的截面加起来。

::anchor{id="def-opacity"}
一千克气体一共挡得住多大面积的光，叫作它的:term[不透明度]{id="physics.astrophysics.opacity"}（opacity），记作$\kappa$，单位是$\mathrm{m^2/kg}$。气体的密度是$\rho$时，走一小段路$\dd s$，光学深度就添上${\dd\tau=\kappa\rho\,\dd s}$。

读法：路上每平方米横截面里有多少千克气体，乘上$\kappa$，就是$\tau$。边界情况：$\kappa$随颜色、温度和密度变。同一团气体，对正好能吸收的颜色可以大上几万倍。这里的$\kappa$和隧穿、广义相对论里的$\kappa$不是一回事。

恒星深处的$\kappa$，至少有多大？那里很热，电子大多撞了下来。自由电子把光弹开，截面是$6.65\times10^{-29}\,\mathrm{m^2}$，见[拉莫尔公式](lesson:physics.electromagnetism.larmor-formula)第 5 题。

太阳那样的成分，每$1.17$个原子质量单位（atomic mass unit）的气体有一个电子。所以

$$
\kappa=\frac{6.65\times10^{-29}}{1.17\times1.66\times10^{-27}}\,\mathrm{m^2/kg}\approx0.034\,\mathrm{m^2/kg} .
$$

太阳平均每立方米重$1410$千克。光是自由电子，走两厘米就撞一次。太阳的直径是一百四十万千米，谁也看不穿它。

### 一条刀切一样的边

看不穿，和有一条清楚的边，是两件事。雾也看不穿，雾却没有边。

差别在密度变得多快。外层的气体静静地托着，压强差正好抵住重量，这是:term[流体静力平衡]{id="physics.astrophysics.hydrostatic-equilibrium"}（hydrostatic equilibrium）。理想气体（ideal gas）的${p=\frac{\rho\kB T}{\bar m}}$，$\bar m$是每个粒子的平均质量。$z$朝下量，温度大致不变时，

$$
\dv pz=\rho g=\frac{\bar mg}{\kB T}\,p .
$$

压强每米添的，和它自己成正比。所以压强和密度按指数变，每深$\frac{\kB T}{\bar mg}$就变成$e$倍。

太阳外层取$5772$开。氢和氦几乎都没有电离，平均每个粒子重$1.25$个原子质量单位。表面的$g$是$274\,\mathrm{m/s^2}$，算得约$140$千米。这是太阳半径的五千分之一。

现在从旁边看过去。视线擦着太阳的边走，中间一点离日面最近，两头翘起，越走气体越稀。算得上密的，只有最低点附近约两万五千千米的一段。

把视线抬高$640$千米，这一段里的密度降到百分之一。$\kappa$当作不变，:term[光学深度]{id="physics.astrophysics.optical-depth"}就从 10 降到$0.1$。底下还完全看不穿，上面已经几乎透明。

从地球看，$640$千米只张开$0.9$角秒（arcsecond），而太阳的半径张开$960$角秒。眼睛分得清的是六十角秒上下。所以边不是一层皮，只是由看不穿变到看得穿，变得太快。

### 一边丢，一边添

挡光只是一半。气体自己也发光，光路上一边丢，一边添。

先要一个量，说眼睛看见的一小块有多亮。正对着光的一平方米，每秒从每单位立体角（solid angle）里收到的能量，叫作亮度（specific intensity），记作$I$。真空里走多远它都不变。太阳搬远一倍，圆面小了，每一小块却照样亮。

先用手算一遍。背后射来的亮度当作 1。前面的气体切成许多薄层，每层的:term[光学深度]{id="physics.astrophysics.optical-depth"}是$0.1$。每过一层，光给挡掉一成，气体自己又添进$0.04$：

$$
1\to0.94\to0.886\to0.837\to\cdots
$$

过 10 层剩$0.61$，过 20 层剩$0.47$，过 50 层是$0.403$。它不往零掉，掉到$0.4$就停住了。这时挡掉的一成是$0.04$，正好等于添进来的。

背后换成全黑，从 0 出发，数字就一路涨，也停在$0.4$。可见这个$0.4$和背后无关，是气体自己的数。

::anchor{id="def-source-function"}
光束穿过薄薄一层光学深度为$\dd\tau$的气体，那一层往光束里添进的亮度写成$S\,\dd\tau$，$S$叫作那里的源函数（source function）。上面的例子里，${S=0.4}$。

读法：气体挡光的本事有多大，添光的本事就按同一个$\dd\tau$算，剩下的才归$S$。

为什么这样定义：气体只靠吸收挡光、又处在温度$T$的平衡时，薄层吸收射来的光的$\dd\tau$倍。设想把它放进同温的空腔，它收多少就得发多少，道理和[基尔霍夫辐射定律](lesson:physics.thermal-physics.photon-gas#thm-kirchhoff)一样。所以它发的光，正好是同温黑体（blackbody）的$\dd\tau$倍。这时$S$就是同温黑体的亮度，只看温度，不看是什么气体。

边界情况：气体只把光弹开、不吸收时，$S$和温度没有关系。朝各个方向弹的机会一样，$S$就是四面八方射来的亮度的平均。

::anchor{id="thm-transfer"}
**定理（看过去有多亮）**　一束某种颜色的光沿直线穿过一段气体，射进眼睛。$\tau$从眼睛往里量，这一段一共是$\tau_1$，源函数是$S(\tau)$，背后射进来的亮度是$I_{\mathrm b}$。气体不随时间变，光学深度和源函数已经把一切挡光、添光算在内。那么眼睛看到的亮度是${I=I_{\mathrm b}e^{-\tau_1}+\int_0^{\tau_1}S(\tau)e^{-\tau}\,\dd\tau}$。

:::proof
**证明**：$\tau$处的一薄层添进$S\,\dd\tau$。它要走过前面那一段才到眼睛，只剩$e^{-\tau}$倍。背后的光要走过全部，只剩$e^{-\tau_1}$倍。加起来就是。
:::

读法：每一层都在发光，发出的又给前面的层挡掉一部分。跟着光往外走，写成变化率就是${\dv It=S-I}$，$t$是已经走过的光学深度。亮度比$S$高就往下掉，比$S$低就往上涨，总在追$S$。

$S$处处一样时，积分只有一行：${I=I_{\mathrm b}e^{-\tau_1}+S(1-e^{-\tau_1})}$。设气体靠吸收挡光，又处在平衡，$S$就是同温黑体的亮度。三种光谱（spectrum）全在里面。

- $\tau_1$对各种颜色都很大：${I=S}$，就是黑体的光，各色都有，没有线。厚的气体，发光和烧红的铁一个样。
- 背后是黑的，$\tau_1$很小：${I\approx S\tau_1}$。挨近的颜色$S$差不多，最能吸收的$\tau_1$最大，也就最亮，这是一条条亮线。
- 背后是热而厚的气体，前面一层凉些：能吸收的颜色，亮度从$I_{\mathrm b}$往小一点的$S$掉，这是暗线。

### 你看到的是哪一层

太阳没有底，一直厚下去，${\tau_1}$就当作无穷大，${I=\int_0^\infty S(\tau)e^{-\tau}\,\dd\tau}$。越深的层越亮，可是越深的光越难出来。

要是每一层一样亮，看到的光有四成来自${\tau<0.5}$的薄薄一段，来自${\tau>3}$的只有$5\%$。越深越亮时，深处的一份重一些。平均下来，算哪一层？

::anchor{id="thm-visible-layer"}
**定理（看到的那一层）**　气体一层层平铺，厚得看不穿，$\tau$从最上面竖直往下量，源函数是${S=S_0+S_1\tau}$，$S_0$、$S_1$是常量。视线和竖直方向的夹角是$\theta$，${\theta<90^\circ}$。那么看到的亮度是${I(\theta)=S_0+S_1\cos\theta}$，正好等于${\tau=\cos\theta}$那一层的源函数。

:::proof
**证明**：斜着走，路长是竖直深度的$\frac1{\cos\theta}$倍，所以沿视线的:term[光学深度]{id="physics.astrophysics.optical-depth"}是${s=\frac\tau{\cos\theta}}$。换成$s$，${S=S_0+S_1s\cos\theta}$，

$$
I=\int_0^\infty(S_0+S_1s\cos\theta)\,e^{-s}\,\dd s=S_0+S_1\cos\theta .
$$

用到的是${\int_0^\infty e^{-s}\,\dd s=\int_0^\infty se^{-s}\,\dd s=1}$。
:::

读法：正对着看，看到的是${\tau=1}$那一层。斜着看，眼睛沿视线照样只伸得进约 1，可是路是斜的，够到的就浅。

边界情况：$S$不是直线时，只是大约如此。贴着日面的最边上，视线要擦过很长一段，一层层平铺也不再对。

所以日面正中和边上，看到的不是同一层。只要里面比外面热，边上看到的就浅一些、冷一些，也就暗一些。

::anchor{id="def-limb-darkening"}
恒星的圆面中间亮、越靠边越暗，叫作:term[临边昏暗]{id="physics.astrophysics.limb-darkening"}（limb darkening）。

读法：它不是边上的气体特别冷。站到那里正对着看，它和别处一样亮。边界情况：它说的是圆面里面由中间到边慢慢变暗，不是边外面忽然全黑。那一下忽然，是前面讲的那条边。

### 暗多少，算得出来

要知道暗多少，得知道每一层多热。线索是，这一路上没有炉子。能量从里面来，穿过外层时不多不少，每平方米每秒都是$F$。

光带着能量，也带着动量（momentum），大小是能量除以$c$，[气体动理论](lesson:physics.thermal-physics.kinetic-theory)第 7 题用过。所以光往外走，气体又一路挡它，就等于光在往外推气体。推力靠光自己的压强差来给，像水靠压强差托住一层水。这笔账一记，每一层有多少光就出来了。

::anchor{id="thm-gray-atmosphere"}
**定理（靠光送热的外层）**　气体一层层平铺，不随时间变，热全靠光往外送，每平方米每秒净送出$F$。$\kappa$对各种颜色都一样，散射朝各个方向的机会也一样。作两条近似：处处的光压都是每立方米光能的三分之一；最上面每立方米的光能取作$\frac{2F}c$，也就是往外的光各个方向一样亮时该有的数。那么$\tau$处每立方米的光能是${u=\frac Fc(3\tau+2)}$，源函数是${S=\frac F{4\pi}(3\tau+2)}$。

:::proof
**证明**：取:term[光学深度]{id="physics.astrophysics.optical-depth"}为$\dd\tau$的一层。一束光和竖直方向的夹角是$\theta$，每秒往上送过每平方米的能量是$\dd F$。它在层里走的路是斜的，光学深度是$\frac{\dd\tau}{\cos\theta}$，所以留下的能量是$\frac{\dd F\,\dd\tau}{\cos\theta}$。

这份能量带的动量，竖直的一份是$\frac{\cos\theta}c$倍，合$\frac{\dd F\,\dd\tau}c$，$\theta$消掉了。往下走的光，$\dd F$和动量都算负的。各个方向加起来，这一层每秒每平方米收下的动量是$\frac Fc\,\dd\tau$。它自己发出、弹出的光朝各个方向一样多，动量抵消。

光的动量没有别的来处，所以下面的光压要比上面大这么多，${\dv{p_{\text{光}}}\tau=\frac Fc}$。由${p_{\text{光}}=\frac u3}$，$u$每深 1 就添$\frac{3F}c$。

再看第二条近似的数从哪里来。最上面只有往外的光，设各个方向一样亮，亮度是$I_0$。光每秒走$c$，所以一个方向上每单位立体角的光，每立方米有$\frac{I_0}c$的能量。往外的半边天是$2\pi$，合起来${u_0=\frac{2\pi I_0}c}$。

穿过每平方米的能量，斜着的要乘上$\cos\theta$，

$$
F=\int I_0\cos\theta\,\dd\Omega=2\pi I_0\int_0^1\cos\theta\,\dd(\cos\theta)=\pi I_0 .
$$

于是${u_0=\frac{2F}c}$，$u$就定了。

最后求$S$。每一层不热起来也不凉下去，收多少就放多少。

收的是四面八方亮度的总和，也就是$cu$的$\dd\tau$倍。放的朝各个方向一样，是$4\pi S$的$\dd\tau$倍。所以${S=\frac{cu}{4\pi}}$。
:::

这是爱丁顿（Arthur Eddington）的近似。里面的光确实朝各个方向差不多，三分之一很准，见[光子气体与斯特藩-玻尔兹曼定律](lesson:physics.thermal-physics.photon-gas#thm-photon-thermodynamics)。靠近外面，光多半朝外，两条就都只是大约。

源函数正好是一条直线，所以看到的就是${\tau=\cos\theta}$那一层的$S$。和正中相除，$F$消掉了：

$$
\frac{I(\theta)}{I(0)}=\frac{2+3\cos\theta}5 .
$$

读法：最边上是中间的${\frac25=0.4}$。式子里没有太阳多大、多热，也没有$\kappa$。

这里有个疙瘩。前面定最上面的光能时，当作往外的光各个方向一样亮，现在却算出边上只有四成。那条假设只用来定一个常数。照新得到的亮度重新加一遍，最上面是$1.75\frac Fc$，不是$2\frac Fc$，差一成多。

不作这两条近似，也能严格地算，要麻烦得多，这里不推。细算的结果，从中间到半径的$98\%$，差不超过$0.03$。到了最边上，细算是$0.34$，这里说$0.4$，多了一成半上下。多出来的，一半多要怪那个常数取大了：换成$1.75$，边上就是$0.37$。

气体又处在当地温度的平衡时，$S$就是黑体的亮度。黑体每平方米每秒发$\sigma T^4$，$\sigma$是斯特藩-玻尔兹曼常量（Stefan–Boltzmann constant）。照证明里的${F=\pi I_0}$，亮度就是它的$\frac1\pi$。

而$F$就是$\sigma T_{\text{eff}}^4$，$T_{\text{eff}}$是:term[有效温度]{id="physics.astrophysics.effective-temperature"}（effective temperature），见[光谱、温度与赫罗图](lesson:physics.astrophysics.stellar-spectra#def-effective-temperature)。所以

$$
T^4=\tfrac34T_{\text{eff}}^4\bigl(\tau+\tfrac23\bigr) .
$$

有效温度本来是折算出来的一个数，现在它有了着落：照这个式子，${\tau=\frac23}$那一层正好是$5772$开。最上面约$4850$开，${\tau=1}$处约$6100$开。

### 照一张相，就往里钻了两百千米

怎样量？让太阳的像从一条窄缝前面慢慢扫过，记下由中间到边上的亮度。空气会把边抹糊一点，还得扣掉。

十九世纪就有人量过。米尔恩（Edward Milne）1921 年列出塞奇、福格尔、兰利、弗罗斯特四家的平均，各种颜色合在一起。离中心多远，以圆面的半径为 1：

| 离中心 | $0$ | $0.4$ | $0.6$ | $0.9$ | $1$ |
| --- | --- | --- | --- | --- | --- |
| 量到的亮度 | $1.00$ | $0.97$ | $0.92$ | $0.70$ | $(0.40)$ |
| 上面的式子 | $1$ | $0.95$ | $0.88$ | $0.66$ | $0.40$ |

读法：差不到$0.05$。最后一格原表就加了括号，想必是顺着往外估的，最边上很难量准。

这张表还可以倒过来用。亮度随$\cos\theta$怎样变，源函数就随$\tau$怎样变。所以不必先信哪一套理论，照一张相，就读得出每一层有多热。

中间看到${\tau=1}$，离中心$0.97$处看到${\tau=0.24}$。$\kappa$不变时，两层上下差约$200$千米。没有动太阳一下，就往里钻了这么深。

各种颜色分开看，边暗得不一样。蓝光里，同样的冷热差出的亮暗更大，边就更暗。红光里浅一些。

### 往里走，光是渗出来的

外层只有薄薄几百千米。再往里，$\tau$动辄以亿计，还能不能算？反而更容易。那里的光朝各个方向几乎一样多，${p_{\text{光}}=\frac13aT^4}$准得很，$aT^4$是每立方米的光能，$a$是[平衡的光的能量](lesson:physics.thermal-physics.photon-gas#thm-radiation-energy)里的常量。

::anchor{id="thm-radiative-diffusion"}
**定理（:term[辐射扩散]{id="physics.astrophysics.radiative-diffusion"}，radiative diffusion）**　恒星里面，光撞一次走的路比温度变化的尺度短得多，每一处的光和气体都处在当地温度$T$的平衡，气体近乎不动。$\rho$是密度，$\kappa$是:term[不透明度]{id="physics.astrophysics.opacity"}，各种颜色不同时取一种平均，偏向挡得最少的颜色。那么光往外送的能流是${F=-\frac{4acT^3}{3\kappa\rho}\dv Tr}$。

:::proof
**证明**：上面算过，挡住光的一层两边，光压差是$\frac Fc\,\dd\tau$，那一步没有用近似。$r$朝外量，$\tau$朝里量，${\dd\tau=-\kappa\rho\,\dd r}$，所以

$$
F=-\frac c{\kappa\rho}\dv{}{r}\Bigl(\tfrac13aT^4\Bigr)=-\frac{4acT^3}{3\kappa\rho}\dv Tr .
$$

各种颜色分开各写一次再加起来，$\frac1\kappa$就成了平均，所以挡得少的颜色占的分量大。
:::

读法：里面热一点，外面凉一点，热就往外渗。越不透明，渗得越慢。

它和[随机游走](lesson:math.probability.random-walks#thm-rw-diffusion)（random walk）说的是一回事。光子平均走${\ell=\frac1{\kappa\rho}}$就换一次方向，处处都在乱走，没有谁知道哪边是外面。可是里面的光子多，往外走的就比往里走的多，净下来是往外渗。

照那里的算法，扩散系数是一步的平方，除以两倍的用时。那里每一步一样长，这里长短不一：走过$s$还没撞上的机会是$e^{-s/\ell}$。由它去算，一步平均是$\ell$，平方的平均却是$2\ell^2$。

沿一个方向占三分之一。每步平均用时$\frac\ell c$，所以沿一个方向的扩散系数是${\frac{2\ell^2/3}{2\ell/c}=\frac13c\ell}$。

它乘上每立方米光能往外减少的快慢，就是能流，得同一条式子。要是把每一步都当作正好走$\ell$，会少掉一半。

边界情况：外层几百千米不行，那里走一步就出去了。气体自己翻滚着送热的地方，这条式子只算光的那一份，见[恒星里的对流](lesson:physics.astrophysics.stellar-convection#thm-schwarzschild-criterion)。

太阳里面，$\ell$平均是几毫米。中心一千五百多万开，摊到整个半径上，每米只降$0.02$度。光每走一步，两头的温度差不到千分之一度，漏出来的却是整个太阳的光。

::anchor{id="thm-leak-luminosity"}
**定理（亮度由漏光定）**　一颗球对称的星，热全靠光往外送，光和气体处处合[辐射扩散](lesson:physics.astrophysics.radiative-transfer#thm-radiative-diffusion)的条件。半径$r$处每秒往外漏的能量是${L(r)=-\frac{16\pi acr^2T^3}{3\kappa\rho}\dv Tr}$。此刻的温度、密度、不透明度怎样分布一定，它就定了，和里面此刻有没有核反应（nuclear reaction）无关。

证明只要一步：[辐射扩散](lesson:physics.astrophysics.radiative-transfer#thm-radiative-diffusion)的$F$乘上球面$4\pi r^2$。

读法：炉子管补，保温层管漏。这一刻漏多少，只问保温层。炉子补得不够，漏的不会马上变少，是星自己慢慢变。例 1 就这样估太阳的:term[光度]{id="physics.astrophysics.luminosity"}（luminosity），[质光关系与恒星的寿命](lesson:physics.astrophysics.mass-luminosity#thm-mass-luminosity)从这里往下接。

### 太阳熄了火，多久才暗

[随机游走](lesson:math.probability.random-walks)第 8 题欠着一笔账。粗算下来，光子几万年才走出太阳。那么中心的核反应今天停了，是不是几万年以后就暗了？

先数一数家底，照平均$280$万开、密度均匀来估。每立方米里，光能是$aT^4$，气体的热是$\frac32\cdot\frac{\rho\kB T}{\bar m}$。前者只有后者的一千七百分之一。换成往中间堆的密度去算，约一千二百分之一。

所以热几乎全在气体里，光只管往外送。

算下来，此刻装在太阳里的光，只够发两万年，和光子走出来的时间差不多。可是漏掉一份，气体马上补一份。要让太阳整个变个样子，得漏掉和全部的热差不多多的能量。那是光的一千多倍，要两千多万年。

所以几万年后，凭眼睛什么也看不出来。它也不会像一杯水那样凉下去。由[越丢越热](lesson:physics.astrophysics.virial-theorem#thm-negative-heat-capacity)，漏掉一份，引力就拿出两份来，里面反而更热。它先是慢慢缩，不是慢慢暗。

开尔文（Lord Kelvin）算靠收缩能亮多久，也是两千万年上下，见[质能关系](lesson:physics.special-relativity.mass-energy)第 4 题。这不是碰巧。由:term[维里定理]{id="physics.astrophysics.virial-theorem"}（virial theorem），引力每拿出两份能量，一份变成热，一份变成光。漏光所用的，本来就是同一笔账。

### 那一层的电子有多挤

两颗星，同一条铁线一样粗。能不能说，它们的铁占的份额也一样？先得知道，看得见的那一层上面压着多少气体。这要看那里的电子有多挤。

[光谱、温度与赫罗图](lesson:physics.astrophysics.stellar-spectra)把一个数当了已知：太阳看得见的那一层，电子的压强约$1.5$帕。现在可以自己算。

那一层是$5772$开，${\tau=\frac23}$。可见光里挡光的，主要是多抓了一个电子的氢，叫负氢离子（negative hydrogen ion）。多出来的电子抓得很松，拿走只要$0.754\,\mathrm{eV}$，见[费米黄金规则](lesson:physics.quantum-mechanics.fermi-golden-rule)第 6 题。

第一步，这样的氢有多少。电子越挤，抓得越多。它自己只有 1 种状态，完整的氢有 2 种。由:term[萨哈方程]{id="physics.astrophysics.saha-equation"}（Saha equation），电子的压强$p_{\mathrm e}$以帕为单位时，它和完整的氢的个数之比是

$$
\tfrac14n_{\mathrm e}\lambda_{\mathrm{th,e}}^3\,e^{0.754\,\mathrm{eV}/\kB T}\approx1.3\times10^{-8}\,p_{\mathrm e} .
$$

一亿个氢里才有一两个。每个挡住约$3\times10^{-21}\,\mathrm{m^2}$的可见光，这是量子力学算出、实验也量过的，这里当已知。太阳的成分，每配一个氢有$1.37m_{\mathrm u}$的气体，摊下来${\kappa\approx0.018\,p_{\mathrm e}}$，单位是$\mathrm{m^2/kg}$。

第二步，上面压着多少气体。每平方米压着$\frac\tau\kappa$千克，所以

$$
p=\frac{g\tau}\kappa\approx\frac{274\times0.667}{0.018\,p_{\mathrm e}}\approx\frac{1.0\times10^4}{p_{\mathrm e}} .
$$

第三步，电子从哪里来。每个氢原子，摊到镁、硅、铁这些元素给的约$1.05\times10^{-4}$个。再由萨哈方程，氢自己丢的约$\frac{1.1\times10^{-4}}{p_{\mathrm e}}$个。连同约$0.085$个氦，每$1.085$个粒子配这么多电子，于是

$$
p_{\mathrm e}=\frac p{1.085}\Bigl(1.05\times10^{-4}+\frac{1.1\times10^{-4}}{p_{\mathrm e}}\Bigr) .
$$

把第二步代进来试数，得${p_{\mathrm e}\approx1.3}$帕，${p\approx7.6\times10^3}$帕，不到地面气压的一成。每平方米上压着约三十千克。细算的$1.5$帕，就是这样来的，这里只取了一个温度、一个截面。

读法：电子越多，越不透明，看到的就越浅，上面压着的气体就越少。所以电子的压强也管着暗线。开头那两颗星，线一样粗，只说明吸收者（absorber）的总数大致一样，摊在多少气体里却可以不同。

### 一条线有多粗，说出有多少个

[光谱、温度与赫罗图](lesson:physics.astrophysics.stellar-spectra)还留下一句话：很粗的线，吸收者多到一百倍，大约只粗到十倍。凭什么是十倍？弄清了它，才能由一条线数出有多少个原子。

::anchor{id="def-equivalent-width"}
把一条暗线截走的光，折成一段全黑的彩带，这一段的宽叫作线的等值宽度（equivalent width），记作$W$。取最简单的模型，一层自己不发光的冷气挡在前面，波长$\lambda$处的:term[光学深度]{id="physics.astrophysics.optical-depth"}是$\tau_\lambda$，那么${W=\int(1-e^{-\tau_\lambda})\,\dd\lambda}$。

读法：$W$量的是一共少了多少光，不管这条线是窄而黑，还是宽而浅。边界情况：真的气体自己也发光，线的正中不会全黑，$W$就小一些。

线很细时，${1-e^{-\tau_\lambda}\approx\tau_\lambda}$，$W$和吸收者的个数成正比。线一深，正中间已经截光了，再添吸收者也没有光可截。要接着变粗，只能靠两边。

两边有多大的本事？把吸收光的电子想成拴在弹簧上，自己的角频率是$\omega_0$。光来推它，${\ddot x+\omega_0^2x=-\frac{eE_0}{m_{\mathrm e}}\cos\omega t}$，试${x\propto\cos\omega t}$，得它的加速度是自由电子的$\frac{\omega^2}{\omega^2-\omega_0^2}$倍。

颜色和$\omega_0$只差一点$\Delta\omega$时，这个倍数约是$\frac{\omega_0}{2\Delta\omega}$。辐射的功率和加速度的平方成正比，所以截面是自由电子的$\bigl(\frac{\lambda_0}{2\Delta\lambda}\bigr)^2$倍，$\lambda_0$是线正中的波长。

离线心越远，本事按平方反比减小，却总不到零。每平方米有$N$个吸收者，两边的光学深度就写成${\tau_\lambda=\frac{BN}{(\Delta\lambda)^2}}$。

线有多宽，看${\tau_\lambda=1}$落在哪里。吸收者添到四倍，这一点只往外挪到两倍远。所以粗线长得慢。

::anchor{id="thm-strong-line"}
**定理（粗线按平方根长）**　一层自己不发光的冷气，每平方米有$N$个吸收者，对离线心$\Delta\lambda$的光，光学深度是${\tau_\lambda=\frac{BN}{(\Delta\lambda)^2}}$，$B$是常量。线心附近不合这条式子的一小段早已截光。那么等值宽度约是${W=2\sqrt{\pi BN}}$。

:::proof
**证明**：令${\Delta\lambda=\sqrt{BN}\,x}$，$\sqrt{BN}$提到积分外面，剩下的只是一个数。分部积分（integration by parts）一次，

$$
W=\sqrt{BN}\int_{-\infty}^\infty\bigl(1-e^{-1/x^2}\bigr)\dd x=\sqrt{BN}\int_{-\infty}^\infty\frac2{x^2}e^{-1/x^2}\,\dd x .
$$

再令${y=\frac1x}$，成了$2\int e^{-y^2}\,\dd y$，等于$2\sqrt\pi$。
:::

读法：$N$是一百倍，$W$就是十倍。许诺的那句话，就是这个平方根。

由细到粗，中间还隔着一段。那里线心截光了，两边的本事还没有轮上，$W$几乎不动。

把$W$随$N$怎样变画成一条曲线，叫作生长曲线（curve of growth）。量一条线的$W$，对着曲线读，就读出$N$。细线、很粗的线读得准，卡在中间的那一段读不准。

拿钙的 K 线试一试，量到${W\approx2.0\,\mathrm{nm}}$。$B$要用两个当已知的数，都是由量子力学算出来的。

一个是，真的钙离子不是弹簧，挡光的本事是弹簧模型的$0.68$倍，得${B\approx1.7\times10^{-24}\,\mathrm{m^2\cdot nm^2}}$。另一个是，太阳上的钙不停地给氢原子撞，两边的本事又添到约五倍。于是${B\approx9\times10^{-24}}$，

$$
N=\frac{W^2}{4\pi B}\approx\frac{4.0}{4\pi\times9\times10^{-24}}\,\mathrm{m^{-2}}\approx3.5\times10^{22}\,\mathrm{m^{-2}} .
$$

上面压着三十千克气体，约有$1.3\times10^{28}$个氢。讲光谱的那一节算过，钙里有资格的占$85\%$，总数还要多一点。两样相比，约三十二万个氢配一个钙。

今天的数是五十万个氢配一个。只用一层气体、一条线，把钙多数了六成，量级是对的。

## 几何图像

![一层层平铺的气体的剖面，顶上是 τ 等于 0，往下每半格一条横线，标着 0.5、1、1.5，右边写着各层的温度，从 4850 开、5580 开、6100 开到 6520 开。左边一只眼睛正对着往下看，伸进一把竖直的尺，尺上标着 0.5 和 1，刻度 1 正落在 τ 等于 1 的横线上，画一个圆点。右边另一只眼睛斜着看，尺和竖直方向的夹角是 60 度，同样的刻度，1 只落在 τ 等于 0.5 的横线上，也画一个圆点](ruler.svg)

横线从上往下数，是气体的:term[光学深度]{id="physics.astrophysics.optical-depth"}。两把尺从眼睛往里伸，刻的是沿视线的光学深度，两把尺刻得一样。图照光学深度画，不照千米画。

正对着看，刻度 1 到了约$6100$开的那一层。斜着看，同样的刻度 1，只够到约$5580$开。这就是:term[临边昏暗]{id="physics.astrophysics.limb-darkening"}。

## 例题

### 例 1　不问炉子，太阳该有多亮

忘掉核反应，只许用三样：太阳平均每立方米重$1410$千克，半径$6.957\times10^8$米，平均$280$万开。最后一个数，在[维里定理与恒星的负热容](lesson:physics.astrophysics.virial-theorem#thm-mean-temperature)里由多重、多大推了出来。太阳每秒该漏出多少光？

热的气体里，重一些的元素还留着几个电子，也在挡光。:term[不透明度]{id="physics.astrophysics.opacity"}取$0.1\,\mathrm{m^2/kg}$，是自由电子那一份的三倍。

**为什么想到这么做**：:term[辐射扩散]{id="physics.astrophysics.radiative-diffusion"}说，漏多少只看温度、密度和不透明度，三样都有了。每一层的细节不知道，就把光能当作在一个半径里匀匀地降到零，估个量级。

**推导**：每立方米的光能是${aT^4=7.566\times10^{-16}\times(2.8\times10^6)^4\approx4.65\times10^{10}\,\mathrm J}$。能流约是

$$
F\approx\frac c{3\kappa\rho}\cdot\frac{aT^4}R=\frac{2.998\times10^8\times4.65\times10^{10}}{3\times0.1\times1410\times6.957\times10^8}\,\mathrm{W/m^2}\approx4.7\times10^7\,\mathrm{W/m^2} .
$$

乘上球面${4\pi R^2\approx6.08\times10^{18}\,\mathrm{m^2}}$，约$2.9\times10^{26}$瓦，是真的:term[光度]{id="physics.astrophysics.luminosity"}的$0.75$倍。

这么准有运气。同一条式子，要是把温度当作匀匀地降，$\dv Tr$写成$\frac TR$，就得$3$倍。差的四倍来自$T^4$求导的那个 4。

真的$\kappa$，从中心到外面差着几十倍。所以能信的只是量级。

**白话**：没有问太阳烧的是什么，一个核反应也没有用到，就估出了它该多亮。亮度是保温层定的，炉子只是照数补上。

## 常见误区

- 「看见的太阳表面，是一层会发光的壳，里面的气体给它盖住了。」没有哪一层是壳。你看到的每一点光，都来自$\tau$从 0 到几的一段气体。换一种更不透明的颜色，看到的就是更高的一层。
- 「越不透明的气体越黑。」靠吸收挡光的气体，越会挡，也就越会发。它又热又厚时，看到的就是同温黑体的亮度，和$\kappa$大小无关。$\kappa$大，只是看到的那一层更靠外。
- 「光子要几万年才走出来，所以今天的阳光是几万年前中心发的那些光子。」光子一路上被吸收，又重新发出。中心的一个高能光子，到外面成了许多个可见光的光子。走出来的是能量，不是原来那一个。
