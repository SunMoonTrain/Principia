---
id: physics.general-relativity.geodesic-equation
title: |
  测地线方程与自由下落
goal: |
  会写出弯曲时空中的测地线方程，并说明自由下落的物体沿测地线运动。
prerequisites: [physics.general-relativity.spacetime-metric, math.differential-geometry.geodesics-on-manifolds, physics.newtonian-mechanics.rotating-frames]
minutes: 100
summary: |
  只受引力、不自转的小物体沿时空的测地线走，加速度计读零。
status: reviewed
---

## 这一节要回答的问题

你坐在椅子上看书。空间站里的宇航员以每秒$7.7$千米绕着地球转弯。你们两个，谁在走直线？

各拿一只加速度计（accelerometer）量一量。你手里的读$9.8\,\mathrm{m/s^2}$，他手里的几乎读零。照仪器的说法，被推着走的是你。

## 讲解

### 直线换一套坐标

自由下落、不转动的小舱，是:term[局部惯性系]{id="physics.general-relativity.local-inertial-frame"}（local inertial frame）。在舱里松开一个球，它静止，或者匀速走直线。舱里的坐标记作$\xi^\alpha$，球自己的钟读$\tau$，所以

$$
\dv{^2\xi^\alpha}{\tau^2}=0 .
$$

换成随便一套坐标$x^\mu$，这句话变成什么样？先求一次导数，用链式法则（chain rule）：

$$
\dv{\xi^\alpha}\tau=\pdv{\xi^\alpha}{x^\nu}\,\dv{x^\nu}\tau .
$$

再求一次。右边两个因子都随$\tau$变，所以多出一项：

$$
0=\pdv{\xi^\alpha}{x^\nu}\,\dv{^2x^\nu}{\tau^2}+\frac{\partial^2\xi^\alpha}{\partial x^\nu\,\partial x^\rho}\,\dv{x^\nu}\tau\,\dv{x^\rho}\tau .
$$

乘上$\pdv{x^\mu}{\xi^\alpha}$，对$\alpha$求和，把二阶导数单独留下来：

$$
\dv{^2x^\mu}{\tau^2}+\Gamma^\mu_{\nu\rho}\,\dv{x^\nu}\tau\,\dv{x^\rho}\tau=0,\qquad
\Gamma^\mu_{\nu\rho}=\pdv{x^\mu}{\xi^\alpha}\,\frac{\partial^2\xi^\alpha}{\partial x^\nu\,\partial x^\rho} .
$$

球还是那样走，多出来的一项全是坐标带来的。这个式子的样子，和流形上的[测地线方程](lesson:math.differential-geometry.geodesics-on-manifolds#thm-geodesic-equation-manifold)（geodesic equation）一模一样。

不过有两处还没有落实。小舱只在小范围里算惯性系，上面的算式管得到哪里？测地线方程里的$\Gamma$是由:term[度规]{id="physics.general-relativity.spacetime-metric"}（metric）算的，这里的$\Gamma$是由换坐标算的，两者相同吗？先把小舱的坐标说准确。

### 局部惯性系的坐标

[度规与弯曲时空](lesson:physics.general-relativity.spacetime-metric#thm-metric-at-point)那一节，能把一点处的:term[度规]{id="physics.general-relativity.spacetime-metric"}化成$\eta_{\mu\nu}$，稍稍离开那一点就管不住了。现在做得更好些。

::anchor{id="thm-local-inertial-coordinates"}
**定理（:term[局部惯性系]{id="physics.general-relativity.local-inertial-frame"}的坐标）**　设$p$是时空里的一个事件。则有含$p$的坐标卡（coordinate chart），使${g_{\mu\nu}(p)=\eta_{\mu\nu}}$，并且$g_{\mu\nu}$的一阶偏导数在$p$处全是零。这时在$p$处，克里斯托费尔符号（Christoffel symbols）也全是零：${\Gamma^\mu_{\nu\rho}(p)=0}$。

读法：在$p$处，度规等于$\eta$。稍稍挪开一步，一阶的变化也没有。

:::proof
**证明**：时空度规的号差（signature）处处是$(+,-,-,-)$。所以在$p$处可以取四个互相正交的切向量$e_0,\dots,e_3$。每个和自己的内积（inner product），$e_0$的是$1$，另外三个的是$-1$。

以$p$为心、用这组基（basis）作[法坐标](lesson:math.differential-geometry.geodesics-on-manifolds#thm-normal-coordinates)（normal coordinates）。那条定理正定不正定都行，它说的正是这三件事。
:::

为什么说它是局部惯性系：在$p$处${g_{\mu\nu}=\eta_{\mu\nu}}$，钟、尺和光就照狭义相对论。$\Gamma$全是零，测地线方程就成了${\dv{^2x^\mu}{\tau^2}=0}$，直着走的东西在这里没有加速度。以后说「在$p$处取一个局部惯性系」，就是取这样一套坐标，并让$x^0$朝将来增加。

离开$p$，偏差有多大？一阶导数是零，由[泰勒公式](lesson:math.vector-calculus.taylor-multivariable)（Taylor's formula），$g_{\mu\nu}$和$\eta_{\mu\nu}$的差，至多和到$p$的坐标距离的平方同量级。$\Gamma$至多和这个距离本身同量级。范围取得越小，越像狭义相对论。

二阶导数一般消不干净，消不掉的那部分，就是:term[潮汐力]{id="physics.general-relativity.tidal-force"}（tidal force）的来处。地面附近一间$10$米高的小舱，[上下两头的相对加速度](lesson:physics.general-relativity.einstein-equivalence-principle#thm-tidal-estimate)约$3\times10^{-5}\,\mathrm{m/s^2}$，坐标怎样取都去不掉。怎样由它判断时空弯没弯，见[潮汐力与测地偏离](lesson:physics.general-relativity.geodesic-deviation)。

边界情况：平直的时空里，取惯性系的直角坐标，$\Gamma$处处是零，不只在一个事件处。

现在补上前面的两处。取$\xi^\alpha$是$p$处的局部惯性系的坐标，前面的算式在$p$处就成立。别的事件，各取各的小舱。

微分几何里有[联络系数的换法](lesson:math.differential-geometry.levi-civita-connection#thm-connection-change)。把小舱一边的系数取成零，它给出的恰好是由换坐标算的那个$\Gamma$。所以两个$\Gamma$是同一个，直接由度规去算就行，不必真的去找小舱。

### 测地线假设

小舱里的球匀速走直线。换成和坐标无关的话，就是它的世界线（world line）是时空里的测地线（geodesic）。

::anchor{id="def-geodesic-postulate"}
物体如果只受引力，不自转，又小到其中的:term[潮汐力]{id="physics.general-relativity.tidal-force"}和它自己产生的:term[引力场]{id="physics.general-relativity.gravitational-field"}（gravitational field）都可以不计，它的世界线就是:term[时空度规]{id="physics.general-relativity.spacetime-metric"}（spacetime metric）的类时（timelike）测地线。这条假设叫作:term[测地线假设]{id="physics.general-relativity.geodesic-principle"}（geodesic principle）。

读法：没有别的东西推它，它就一直往前走，不拐弯。引力不再是推它的力，已经写进了度规里。

它是假设，不是证明出来的。由:term[爱因斯坦等效原理]{id="physics.general-relativity.einstein-equivalence-principle"}（Einstein equivalence principle），在每个事件处取:term[局部惯性系]{id="physics.general-relativity.local-inertial-frame"}，范围足够小时，看不出物体有加速度。会不会还剩一点点，和:term[时空弯曲]{id="physics.general-relativity.spacetime-curvature"}（spacetime curvature）的程度成正比？原理管不到这么细，假设说没有。

一团只受引力的:term[尘埃]{id="physics.special-relativity.dust"}（dust），以后能由能量和动量的守恒推出它走测地线，见[弯曲时空中的能量-动量张量](lesson:physics.general-relativity.stress-energy-curved)。

为什么这样定：方程里没有质量，也没有材料。从哪个事件出发，带着怎样的初速度，[测地线就定下来了](lesson:math.differential-geometry.geodesics-on-manifolds#thm-geodesic-ivp)。铁球和羽毛同时同地、同样地松手，走的是同一条世界线。:term[弱等效原理]{id="physics.general-relativity.weak-equivalence-principle"}（weak equivalence principle）已经在里面了。

边界情况：

- 坐在椅子上的人、空气里的落叶、电场里的电子，都另外受力，走的不是测地线。
- 自转的陀螺，和弯曲的时空另有一种作用，一般不严格沿测地线走。陀螺大小的东西，这点差别极小。
- 物体太大，各部分想走的测地线不同，要靠内力拉住，整体一般就不严格沿测地线。

### 用自己的钟作参数

四维速度（four-velocity）仍写成${U^\mu=\dv{x^\mu}\tau}$，只是$x^\mu$现在可以是任意坐标。$\tau$是随身的钟的读数，也就是[固有时](lesson:physics.general-relativity.spacetime-metric#thm-proper-time)（proper time）。那条定理的条件照搬：沿途${g_{\mu\nu}\,\dot x^\mu\dot x^\nu>0}$，参数朝将来增加，并且采用时钟假设（clock hypothesis）。

::anchor{id="thm-timelike-geodesic"}
**定理（类时测地线）**　设$x^\mu(\tau)$是一条朝将来的类时世界线，$\tau$是它的固有时，${U^\mu=\dv{x^\mu}\tau}$。(1) 处处有${g_{\mu\nu}U^\mu U^\nu=c^2}$，不论它是不是测地线。(2) 它走的是一条测地线的路，当且仅当${\dv{U^\mu}\tau+\Gamma^\mu_{\nu\rho}\,U^\nu U^\rho=0}$，也就是${\frac{DU^\mu}{\dd\tau}=0}$。

:::proof
**证明**：(1) 由固有时的公式，${c\,\dd\tau=\sqrt{g_{\mu\nu}\dot x^\mu\dot x^\nu}\,\dd\sigma}$。参数$\sigma$就取$\tau$，两边约去$\dd\tau$再平方。

(2) 方程成立时，它按$\tau$走就是测地线。反过来，设它换成某个参数$\lambda$以后是测地线。这时[$g_{\mu\nu}\dot x^\mu\dot x^\nu$沿途不变](lesson:math.differential-geometry.geodesics-on-manifolds#thm-geodesic-speed-manifold)，又是正的，所以$\tau$是$\lambda$的一次函数，并且系数不为零。换成这样的参数，[测地线方程照样成立](lesson:math.differential-geometry.geodesics-on-manifolds#def-affine-parameter)。
:::

读法：用自己的钟计时，四维速度沿自己平行，一路不变。${\frac{DU^\mu}{\dd\tau}}$也常写成${U^\nu\nabla_\nu U^\mu}$，意思是$U$沿自己的方向求协变导数（covariant derivative）。

边界情况：${g_{\mu\nu}U^\mu U^\nu=c^2}$分不出谁在自由下落。它只是说钟按固有时计数，椅子上的人也满足。

### 加速度计读什么

::anchor{id="def-accelerometer"}
质点沿朝将来的类时世界线运动，${A^\mu=\frac{DU^\mu}{\dd\tau}=\dv{U^\mu}\tau+\Gamma^\mu_{\nu\rho}\,U^\nu U^\rho}$叫作它的四维加速度（four-acceleration），${\alpha=\sqrt{-g_{\mu\nu}A^\mu A^\nu}}$叫作它的固有加速度（proper acceleration）。随它一起走、不转动、足够小的理想加速度计，读数就是$\alpha$。

读法：加速度计量的是，世界线偏离测地线有多厉害。

为什么它就是狭义相对论的那个量？在世界线上取一个事件，再取此刻和质点同速的:term[局部惯性系]{id="physics.general-relativity.local-inertial-frame"}。那里${\Gamma=0}$，$A^\mu$就是[四维速度对固有时的导数](lesson:physics.special-relativity.four-force#def-four-acceleration)。

它和自己的内积是[负的固有加速度平方](lesson:physics.special-relativity.four-force#thm-four-acceleration)。内积和坐标无关，所以换任何一套坐标，算出的$\alpha$都一样。

仪器里面也说得通。壳子里有一个小块，用弹簧拴着。壳子被推着走，弹簧要伸长，才能拉着小块一起走，读数就是这样来的。

没有东西推壳子时，壳子和小块同时同地、同速出发，走的是同一条测地线。弹簧不必伸长，读数是零。

所以开头的问题有了答案。椅子一直在推你，把你从测地线上推开，推出的$\alpha$就是[地面参考系的定理](lesson:physics.general-relativity.einstein-equivalence-principle#thm-ground-frame)里的重力加速度。没有东西推宇航员，他在空间里绕圈，在时空里走的是测地线。

他的读数只是几乎为零。四百千米高处还有稀薄的空气，空间站又不是一个点，离质心远的地方有:term[潮汐力]{id="physics.general-relativity.tidal-force"}。

物体受别的力时，把力写在右边：${m\,\frac{DU^\mu}{\dd\tau}=K^\mu}$，$K^\mu$是四维力（four-force），质量$m$不变。引力不在右边，它已经在左边的$\Gamma$里。

边界情况：$\dv{U^\mu}\tau$单独拿出来，不是加速度。你坐着不动，地面坐标里$\dv{U^i}\tau$一直是零，加速度计却不读零。读数全来自$\Gamma$那一项。

### $\Gamma$和惯性力

把测地线方程写成${m\,\dv{^2x^\mu}{\tau^2}=-m\,\Gamma^\mu_{\nu\rho}\,\dv{x^\nu}\tau\,\dv{x^\rho}\tau}$，右边就像一个力。它有两个特点。

- 它除了$m$，只看位置和速度。同处、同速的物体，得到同样的加速度，不管轻重。[曲面上的克里斯托费尔符号](lesson:math.differential-geometry.christoffel-symbols)第 8 题见过这一条。
- 在任何一个事件处，换成:term[局部惯性系]{id="physics.general-relativity.local-inertial-frame"}，它就整个消掉。弹簧的拉力、空气的阻力消不掉，因为$A^\mu$不是零，换什么坐标都不是零。

牛顿力学里，惯性力（inertial force）正有这两个特点。例 1 会拿转动的空间站逐项对上，$\Gamma$里认得出离心力（centrifugal force）和科里奥利力（Coriolis force）。

引力也有这两个特点，所以它写得进同一个$\Gamma$。在一个事件处，「有引力」和「坐标自己在加速」分不出来。:term[等效原理]{id="physics.general-relativity.equivalence-principle"}（equivalence principle）说的也是这件事，这里换成了式子。

可是不能倒过来读。$\Gamma$不为零，不等于有引力，也不等于参考系在加速。平直的时空里改用极坐标（polar coordinates），就有${\Gamma^\rho_{\varphi\varphi}=-\rho}$。那里没有引力，也没有谁在转，只是坐标线是弯的。

要问的是，在一小片上能不能让$\Gamma$处处消掉。能，时空在那里就是平直的。

### 走得最多的钟

狭义相对论里，两个事件之间，[匀速走的那只钟读数最多](lesson:physics.special-relativity.spacetime-interval#thm-max-proper-time)。换到弯曲的时空，「匀速走」换成「自由下落」。

::anchor{id="thm-extremal-proper-time"}
**定理（自由下落与固有时）**　考虑从事件$p$到事件$q$、朝将来的类时世界线。(1) 其中一条光滑的，使固有时驻定（stationary），当且仅当它走的是一段类时测地线的路。(2) 取以$p$为心的法坐标，值域是球，设$q$在这张坐标卡里，从$p$直走到$q$的测地线类时、朝将来走，则在不出这张卡的分段光滑（piecewise smooth）的世界线里，这段测地线的固有时最长，一样长的都走同一条路。

读法：把世界线稍稍挪一挪，自由下落的钟在一阶上不多走，也不少走。离得近时，它走得最多。

这里不重新证。(1) 是[长度的驻定曲线](lesson:math.differential-geometry.geodesics-on-manifolds#thm-length-variation)那条定理：处处类时，它的条件${g(\gamma',\gamma')\ne0}$就满足，固有时又是长度除以$c$。

(2) 是[不定度规下的近处](lesson:math.differential-geometry.geodesics-on-manifolds#thm-indefinite-geodesics)那条定理的第 (1) 条。它是定理，那里只陈述了，没有证。

那里还多一个条件：拐弯处前后两个速度的内积大于零。在拐弯处取一个:term[局部惯性系]{id="physics.general-relativity.local-inertial-frame"}，拐弯前后的速度记作$U$和$V$。世界线都朝将来走，又类时，所以空间部分的长度各小于$U^0$、$V^0$。于是内积${U^0V^0-\vb U\cdot\vb V>0}$，这一条自动满足。

「离得近」有两层意思：$q$在以$p$为心的那张卡里，拿来比的世界线也不出这张卡。离得远了，从$p$出发的两条测地线可能再次碰头，(2) 就不管了。这时会出什么事，见第 8 题。

边界情况：没有走得最少的钟。来回折着走，速度越来越接近光速，固有时要多短有多短。

### 光

::anchor{id="thm-light-geodesic"}
**定理（光走零测地线）**　设光在真空里传播，途中不碰东西，波长远小于:term[时空弯曲]{id="physics.general-relativity.spacetime-curvature"}显出来的尺度。照:term[爱因斯坦等效原理]{id="physics.general-relativity.einstein-equivalence-principle"}的意思，假设它的四维动量（four-momentum）$P^\mu$处处沿着世界线、指向将来，满足${g_{\mu\nu}P^\mu P^\nu=0}$，并且沿路平行。则它的世界线是零测地线（null geodesic），并且可以选一个朝将来增加的仿射参数（affine parameter）$\lambda$，使${P^\mu=\dv{x^\mu}\lambda}$，这时测地线方程就是${\frac{DP^\mu}{\dd\lambda}=0}$。

读法：光直着走，带着自己的四维动量，沿路平行移动（parallel transport）。

「沿路平行」是假设，和物体的那一条一样，是猜出来的。在途中取一个事件，用那里的:term[局部惯性系]{id="physics.general-relativity.local-inertial-frame"}，光是[无质量粒子](lesson:physics.special-relativity.four-momentum#def-massless-particle)（massless particle）。$P$和自己的内积是零，沿着光走的方向，此刻也不变。换成和坐标无关的话，就是$P$和世界线相切，并且沿路平行。

这些假设也能由弯曲时空里的:term[麦克斯韦方程组]{id="physics.electromagnetism.maxwell-equations"}（Maxwell's equations）推出来，这里不证。推的时候，除了定理里的条件，还要光看得成一条光线。

由假设推出结论，只要一步。照${\dd x^\mu=P^\mu\,\dd\lambda}$去标$\lambda$，切向量就是$P$。$P$沿路平行，就是切向量沿自己平行，这正是测地线的定义。

假设里要是只写「世界线是零测地线」，就不够。把$P$乘上一个沿路慢慢变小的正数。它仍沿着同一条零测地线，和自己的内积仍是零，却不再平行。

为什么要另找参数：沿着光，固有时一直是零，当不了参数。$\lambda$不是哪只钟的读数，它的单位是秒每千克，这样$P^\mu$才有动量的单位。光的能量变为两倍，走过同一段路，$\lambda$的变化就只有原来的一半。

反例：处处${\dd s^2=0}$，还不够。[转台](lesson:physics.general-relativity.spacetime-metric)上贴着台边绕行的光，靠一圈密密的镜子不停地推，才转得过弯来。它处处类光（lightlike），走的却不是测地线。

### 谁量到多少能量

::anchor{id="thm-measured-energy"}
**定理（量到的能量）**　设$P^\mu$是质点或光在事件$p$处的四维动量，$U^\mu$是经过同一个事件$p$的观察者的四维速度。他用随身的钟和尺，量到的能量是${E=g_{\mu\nu}P^\mu U^\nu}$。

读法：能量是两个四维矢量（four-vector）合起来的数，一个是被量的，一个是去量的。

:::proof
**证明**：在$p$处取此刻和他同速的:term[局部惯性系]{id="physics.general-relativity.local-inertial-frame"}。那里${U^\mu=(c,0,0,0)}$，${g_{\mu\nu}=\eta_{\mu\nu}}$，所以右边是$cP^0$。

由:term[爱因斯坦等效原理]{id="physics.general-relativity.einstein-equivalence-principle"}，那里照狭义相对论，$P^0$就是能量除以$c$，见[四维动量的定义](lesson:physics.special-relativity.four-momentum#def-four-momentum)。所以右边是他量到的能量。右边和坐标无关，用哪套坐标算都行。
:::

在平直的时空里试一次。一束光沿$x$轴走，${P^\mu=(k,k,0,0)}$，静止的人量到$kc$。另一个人以$0.6c$追着光跑，${U^\mu=1.25\,(c,0.6c,0,0)}$，他量到

$$
1.25\,(kc-0.6\,kc)=0.5\,kc .
$$

同一束光，他只量到一半。能量不是光自己带着的一个数，要看谁来量。

$P$和$U$必须在同一个事件处。光从一处传到另一处，$P$沿路平行移动过去，两头再各用当地观察者的$U$。

光的频率和能量成正比。这是量子力学的内容，见[光子与光电效应](lesson:physics.quantum-mechanics.photons#def-photon)，这里借来当已知。所以在同一个事件处，两个人量到的频率之比，就是两个$g_{\mu\nu}P^\mu U^\nu$之比。以后光的各种:term[频移]{id="physics.oscillations-waves.frequency-shift"}（frequency shift）都可以这样算。

## 几何图像

![两幅高度随时间变化的图，横轴都从 0 到 2 秒，竖轴同一比例。左图标着「坐标固定在地面」：粗线标着「你」，沿横轴水平地走；强调色的线标着「球，最高 4.9 米」，从同一个圆点出发，画出一道拱，在另一个圆点处和粗线碰头。右图标着「坐标固定在自由下落的小舱」：强调色的线标着「球」，是一条斜着向上的直线；粗线标着「你」，从同一个圆点水平地出发，越来越陡，在右上方的圆点处和直线碰头。](two-frames.svg)

你坐着把球往上抛，两秒后接住。左图照地面看，你是直的，球是弯的。右图照一间小舱看，球一出手，它就在旁边从静止开始自由下落。这时球是直的，弯的是你，椅子一直在推你。

![高度随时间变化的图，横轴从 0 到 100 秒，竖轴标出 12.25 千米和 30 千米。四条线都从左下的圆点出发，在 100 秒时回到右下的圆点。粗线沿横轴走，标着「放在地上」。强调色的拱形最高 12.25 千米，标着「竖直上抛，多走 44.5 皮秒」。它下面的细实线直着升到同一个高度，再直着落下，标着「匀速升降，多走 33.4 皮秒」。虚线直着升到 30 千米，再直着落下，标着「匀速升降，少走 36.7 皮秒」。](four-flights.svg)

地面的钟都走了$100$秒，图上写的是另外三只钟比它多走或少走多少。升得高有好处，升得太急却要倒贴。算法见例 2。

## 例题

### 例 1　那座空间站里的惯性力

[转动参考系](lesson:physics.newtonian-mechanics.rotating-frames)例 1 里有一座圆环形的空间站，半径$100$米，${\Omega\approx0.313\,\mathrm{rad/s}}$。站在最外侧的地板上，感到和地面一样重。这里说的就是那座空间站，并且设它远离天体，时空是平直的。

(1) 在跟着站转的坐标$(ct,\rho,\varphi,z)$里，写出测地线方程，读出$\Gamma$。

(2) 和离心力、科里奥利力逐项对。

(3) 站在地板上不动的人，加速度计读多少？

**为什么想到这么做**：空间站就是一张转台，:term[度规]{id="physics.general-relativity.spacetime-metric"}在[度规与弯曲时空](lesson:physics.general-relativity.spacetime-metric)里写过。直接套公式要算四十个$\Gamma$。用[能量的驻定曲线](lesson:math.differential-geometry.geodesics-on-manifolds#thm-energy-variation)后面的办法，写四个方程就能一起读出来。

**推导**：(1) 字母上的点表示对$\tau$求导。

$$
L=\tfrac12\bigl[c^2\dot t^2-\dot\rho^2-\rho^2(\dot\varphi+\Omega\dot t)^2-\dot z^2\bigr] .
$$

$L$里没有$t$，也没有$\varphi$，所以这两个方程是

$$
\frac{\dd}{\dd\tau}\bigl[c^2\dot t-\Omega\rho^2(\dot\varphi+\Omega\dot t)\bigr]=0,\qquad
\frac{\dd}{\dd\tau}\bigl[\rho^2(\dot\varphi+\Omega\dot t)\bigr]=0 .
$$

把后一个代进前一个，得${\ddot t=0}$。再展开后一个，连同$\rho$、$z$的方程：

$$
\begin{aligned}
\ddot\rho-\rho(\dot\varphi+\Omega\dot t)^2&=0,\\
\ddot\varphi+\frac2\rho\,\dot\rho\,(\dot\varphi+\Omega\dot t)&=0,\qquad \ddot z=0 .
\end{aligned}
$$

时间坐标是${x^0=ct}$，所以${\dot t=\frac1c\dot x^0}$。两个指标不同的项，系数要平分。不为零的只有

$$
\Gamma^\rho_{00}=-\frac{\Omega^2\rho}{c^2},\quad
\Gamma^\rho_{0\varphi}=-\frac{\Omega\rho}c,\quad
\Gamma^\rho_{\varphi\varphi}=-\rho,\quad
\Gamma^\varphi_{0\rho}=\frac\Omega{c\rho},\quad
\Gamma^\varphi_{\rho\varphi}=\frac1\rho ,
$$

以及对调下标得到的那几个。

(2) ${\ddot t=0}$，$\dot t$是常数。各除以$\dot t^2$，就把对$\tau$的导数换成了对$t$的：

$$
\begin{aligned}
\dv{^2\rho}{t^2}-\rho\Bigl(\dv\varphi t\Bigr)^2&=\Omega^2\rho+2\Omega\rho\,\dv\varphi t,\\
\rho\,\dv{^2\varphi}{t^2}+2\,\dv\rho t\,\dv\varphi t&=-2\Omega\,\dv\rho t .
\end{aligned}
$$

左边是平面极坐标里[加速度的两个分量](lesson:math.differential-geometry.christoffel-symbols)，一个沿半径，一个沿转动的方向，见那一节例 1。右边逐项认领：

| 方程里的项 | 来自 | 乘上质量就是 |
| --- | --- | --- |
| $\Omega^2\rho$ | $\Gamma^\rho_{00}$ | [离心力](lesson:physics.newtonian-mechanics.rotating-frames#def-centrifugal-force)，背离轴 |
| $2\Omega\rho\,\dv\varphi t$ | $\Gamma^\rho_{0\varphi}$ | [科里奥利力](lesson:physics.newtonian-mechanics.rotating-frames#def-coriolis-force)沿半径的分量 |
| $-2\Omega\,\dv\rho t$ | $\Gamma^\varphi_{0\rho}$ | 科里奥利力沿转动方向的分量 |

还剩$\Gamma^\rho_{\varphi\varphi}$和$\Gamma^\varphi_{\rho\varphi}$，它们留在左边，属于极坐标自己。空间站不转，它们照样在。这里没有用到低速近似，因为$t$就是惯性系的时刻，飘着的东西在那里严格地匀速走直线。

(3) 他只有$U^0$不为零。由${g_{\mu\nu}U^\mu U^\nu=c^2}$，${U^0=\frac c{\sqrt{1-\Omega^2\rho^2/c^2}}}$，也不随$\tau$变。所以四维加速度只剩

$$
A^\rho=\Gamma^\rho_{00}\,(U^0)^2=-\frac{\Omega^2\rho}{1-\Omega^2\rho^2/c^2} .
$$

${g_{\rho\rho}=-1}$，读数就是它的大小。边缘的速度约$31\,\mathrm{m/s}$，分母和$1$只差约$10^{-14}$。所以读数是$9.8\,\mathrm{m/s^2}$。

$A^\rho$是负的，指向轴。真正推着他的是地板，一直把他往轴的方向推。他松开手里的球，球走测地线，在惯性系里直着飘走。站里的人却看见球落向地板，因为他和地板都在转弯。

### 例 2　费曼的题：怎样飞，钟走得最多

费曼（Richard Feynman）在回忆录里说，他给爱因斯坦的一位助手出过一道题。火箭带一只钟升空，地面的钟走满规定的时间，它必须回到原地。怎样飞，火箭上的钟走得最多？那位助手想了好一阵，才认出答案是一件很熟悉的事。

原题规定一小时。这里取${T=100}$秒，使火箭升得不太高，:term[引力场]{id="physics.general-relativity.gravitational-field"}可以当作均匀的。重力加速度记作$\alpha$，取$9.8\,\mathrm{m/s^2}$，$g$留给:term[度规]{id="physics.general-relativity.spacetime-metric"}。

**为什么想到这么做**：在下面的度规里，高处的$g_{00}$大，钟走得快，所以应当升高。飞得快的钟走得慢，所以又不该太急。先由度规把火箭的钟多走的写成一个积分，再把任意一种飞法和猜出的最好的一种相减。

**推导**：由[地面参考系的定理](lesson:physics.general-relativity.einstein-equivalence-principle#thm-ground-frame)，地面和以$\alpha$加速的火箭分不出来。所以借用[那枚加速火箭](lesson:physics.general-relativity.spacetime-metric)的度规，见那一节例 2：

$$
\dd s^2=\Bigl(1+\frac{\alpha x}{c^2}\Bigr)^2c^2\,\dd t^2-\dd x^2 .
$$

地面在${x=0}$，那里的钟读的就是$t$。火箭的高度是$x(t)$，速度是${v=\dv xt}$，它的钟

$$
\dd\tau=\sqrt{\Bigl(1+\frac{\alpha x}{c^2}\Bigr)^2-\frac{v^2}{c^2}}\;\dd t
\approx\Bigl(1+\frac{\alpha x}{c^2}-\frac{v^2}{2c^2}\Bigr)\dd t .
$$

升到十几千米，每秒飞几百米，两个修正都只有$10^{-12}$上下。略去的是它们的平方，所以这个式子只准到修正的一阶。用火箭代替均匀引力场里的地面，差别也在平方那一级。火箭的钟多走

$$
D=\frac1{c^2}\int_0^T\Bigl(\alpha x-\frac12v^2\Bigr)\dd t .
$$

往旁边飞时，$v$还要算上横向的速度。高度的变法相同时，$v$只会更大，钟走得更少，所以只比竖直的飞法就够了。快到接近光速的飞法，近似式不准，可是钟真正的读数比它算的还少，也不必管。

猜最好的飞法是竖直上抛：${x_0=\frac12\alpha t(T-t)}$，它的加速度是$-\alpha$。别的竖直飞法写成${x=x_0+\eta}$，起止都在地面，所以${\eta(0)=\eta(T)=0}$。代进去，多出的部分是

$$
\frac1{c^2}\int_0^T\bigl(\alpha\eta-\dot x_0\dot\eta-\tfrac12\dot\eta^2\bigr)\dd t ,
$$

这里的点表示对$t$求导。对中间一项[分部积分](lesson:math.calculus.integration-by-parts)（integration by parts）。两端$\eta$是零，$\ddot x_0$又是$-\alpha$，它正好抵消第一项，剩下

$$
D=D_0-\frac1{2c^2}\int_0^T\dot\eta^2\,\dd t .
$$

只要$\eta$不是处处为零，钟就比竖直上抛走得少。最好的一种多走

$$
D_0=\frac{\alpha^2T^3}{24c^2}\approx4.45\times10^{-11}\,\mathrm s .
$$

火箭离地时要一下子得到${\frac12\alpha T=490\,\mathrm{m/s}}$，随即关掉发动机，升到$12.25$千米，再落回来。真的地球上，那里的重力加速度只比地面小约千分之四。

求的是走得最多的钟，算出来的却是自由落体。落体的加速度不必另外规定，固有时取最长就把它定了下来。在这个均匀的场里，它赢过同时起落的所有飞法，不只是相近的那些。

## 常见误区

- 「测地线就是空间里的直线，或者空间里最短的路。」不计空气，把球抛给对面的人，照地面看，它在空间里划出一道弧，不是直线，也比两人之间的直线长。测地线说的是时空里的世界线。把时间也算进去，从自由下落的小舱里看，直着走的正是它，近处比起来固有时最长。
- 「小舱里看不出引力，所以那里的时空是平直的。」任何一个事件处，都能让$\Gamma$全是零，这不说明时空平不平。平直要求在一小片上处处做得到，:term[潮汐力]{id="physics.general-relativity.tidal-force"}不为零的地方就做不到。
- 「光走零测地线，所以光的能量是零。」是零的是$P$和自己的内积。能量是$P$和观察者的$U$的内积，在他的:term[局部惯性系]{id="physics.general-relativity.local-inertial-frame"}里就是$cP^0$，总是正的。
