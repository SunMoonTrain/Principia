---
id: physics.general-relativity.einstein-field-equations
title: |
  爱因斯坦场方程
goal: |
  会写出爱因斯坦场方程，说清它是怎样猜出来的、哪些是假设，并说明它在弱场极限下回到泊松方程。
prerequisites: [physics.general-relativity.geodesic-deviation, physics.general-relativity.stress-energy-curved, math.differential-geometry.ricci-curvature]
minutes: 120
summary: |
  猜出来的${G_{\mu\nu}-\Lambda g_{\mu\nu}=\frac{8\pi G}{c^4}T_{\mu\nu}}$，系数由牛顿极限定。
status: reviewed
---

## 这一节要回答的问题

设想把地球的表面积量准，照$4\pi R^2$算出半径$R$。再从地面打一口井，一直打到地心，用尺去量井深。

费曼（Richard Feynman）在讲义里说，井会比算出来的长，长出约$1.5$毫米。尺没有错，面积也没有量错。多出来的一点，来自地球自己的物质。

是哪一条定律规定，多少物质让空间多出多少？

## 讲解

### 手上的线索

前面几节留下两样东西。

一样是[牛顿引力的场方程](lesson:physics.general-relativity.newtonian-limit#thm-poisson-gravity)${\nabla^2\Phi=4\pi G\rho}$，它是一种:term[泊松方程]{id="math.pde.poisson-equation"}（Poisson's equation）。$\Phi$是:term[引力势]{id="physics.general-relativity.gravitational-potential"}（gravitational potential），密度$\rho$要连续。

另一样是[潮汐张量的对角元之和](lesson:physics.general-relativity.geodesic-deviation#thm-tidal-trace)。场弱，写成${g_{\mu\nu}=\eta_{\mu\nu}+h_{\mu\nu}}$。场不随时间变，物质走得慢，$h_{ij}$和它的头两阶导数不比$h_{00}$的大出许多。这时

$$
c^2R_{00}\approx4\pi G\rho .
$$

$R_{00}$是里奇张量（Ricci tensor）的一个分量。静止的尘埃（dust）${T_{00}=\rho c^2}$，于是

$$
R_{00}\approx\frac{4\pi G}{c^4}\,T_{00} .
$$

左边是时空怎样弯，右边是那里有多少能量。这已经很像一条定律了。

可是它只有一个分量，又只在弱场里核过。换一间飞快掠过的舱，尘埃在动，单写一个$T_{00}$就不够。右边那个$4\pi G$也是从牛顿引力抄来的。

所以它是线索，不是定律。

### 一步一步地猜

引力的定律，没有办法由前面几节证出来。能做的，是先定下几条要求，再看合格的还剩几种。每一步是什么身份，列成一张表。

| 步 | 说的是什么 | 身份 |
| --- | --- | --- |
| 1 | 定律是张量（tensor）等式，在哪套坐标里都是同一个样子 | 假设 |
| 2 | 能量密度不能单独当右边，它要连同整个$T_{\mu\nu}$一起变 | 推理，由第 1 步 |
| 3 | 右边取整个$T_{\mu\nu}$，乘一个常数 | 假设 |
| 4 | 左边由$g_{\mu\nu}$和它的一阶、二阶偏导数算出，对二阶偏导数是一次的 | 假设 |
| 5 | 左边只能是${aR_{\mu\nu}+bRg_{\mu\nu}+eg_{\mu\nu}}$，$a$、$b$、$e$是常数 | 引用的定理，这里不证 |
| 6 | ${b=-\frac a2}$ | 推理，由守恒，加上水和真空都存在 |
| 7 | 右边的系数是$\frac{8\pi G}{c^4}$ | 推理，由牛顿引力在弱场里管用 |
| 8 | $e$有多大 | 推理定不了，靠观测 |

第 1 步的来处是:term[爱因斯坦等效原理]{id="physics.general-relativity.einstein-equivalence-principle"}（Einstein equivalence principle）。没有哪间小舱、哪套坐标是特殊的。写成张量等式，就[在一套坐标里成立，在每套坐标里都成立](lesson:math.differential-geometry.tensor-fields#thm-tensor-equation)。

第 2 步，看一团尘埃。相对它以速率$u$运动的人，量到的能量密度是原来的${\gamma_u^2=\frac1{1-u^2/c^2}}$倍，还量到能量在流动。能量密度不是一个和观察者无关的数，它是$T_{\mu\nu}$的一个分量。

第 3 步是假设，不是推理。合乎第 1 步的，还有别的路。例如右边只取迹（trace）${T=g^{\mu\nu}T_{\mu\nu}}$，左边也配一个标量。1913 年真有人这样走过，见第 7 题。

取整个$T_{\mu\nu}$，靠的是上面的线索：$R_{00}$本来就是两个指标的张量的一个分量。

第 4 步也是假设，它照着泊松方程来。那里${g_{00}\approx1+\frac{2\Phi}{c^2}}$，左边只有$\Phi$的二阶偏导数，而且是一次的。只用一阶偏导数不行：换到:term[局部惯性系]{id="physics.general-relativity.local-inertial-frame"}（local inertial frame）的坐标，它们在那个事件处全是零。

第 5 步引一条定理。

::anchor{id="thm-second-order-tensors"}
**定理（能用的张量只有这几种）**　设有一套公式，对四维的每一个:term[时空度规]{id="physics.general-relativity.spacetime-metric"}（spacetime metric）$g$，在每套坐标里都照同一个写法，由$g_{\mu\nu}$和它的一阶、二阶偏导数算出一个对称的$(0,2)$型张量场（tensor field）$E_{\mu\nu}$，并且对二阶偏导数是一次的，系数可以含$g_{\mu\nu}$和一阶偏导数。则${E_{\mu\nu}=aR_{\mu\nu}+bRg_{\mu\nu}+eg_{\mu\nu}}$，$a$、$b$、$e$是常数，$R$是标量曲率（scalar curvature）。如果还要求对每个度规都有${\nabla^\mu E_{\mu\nu}=0}$，则${b=-\frac a2}$，也就是${E_{\mu\nu}=aG_{\mu\nu}+eg_{\mu\nu}}$，$G_{\mu\nu}$是爱因斯坦张量（Einstein tensor）。

读法：用度规造左边，可挑的本来就只有三个数。守恒再定下一个，剩两个。

前一半是定理，这里不证。证明要把黎曼曲率张量（Riemann curvature tensor）能拼出的对称两指标张量一一数完，那是代数的活，和引力无关。

后一半很短。由[缩并以后的比安基恒等式](lesson:math.differential-geometry.ricci-curvature#thm-contracted-bianchi)，左边的散度（divergence）是$\bigl(\frac a2+b\bigr)\partial_\nu R$。总有度规使$R$不是常数，所以括号是零。$g_{\mu\nu}$的一项散度恒为零，$e$因此不受限制。

四维里，要求了散度为零以后，「对二阶偏导数是一次的」其实可以不要，结论照旧。这是洛夫洛克（David Lovelock）1971 年证明的。

第 6 步。全部物质合起来满足:term[协变守恒]{id="physics.general-relativity.covariant-conservation"}（covariant conservation）${\nabla^\mu T_{\mu\nu}=0}$，见[弯曲时空中的能量-动量张量](lesson:physics.general-relativity.stress-energy-curved#thm-covariant-conservation)。它在那里是照:term[最小耦合]{id="physics.general-relativity.minimal-coupling"}（minimal coupling）的假设得来的，这里拿来当一条要求。

设${aR_{\mu\nu}+bRg_{\mu\nu}+eg_{\mu\nu}=\kappa T_{\mu\nu}}$，${\kappa\ne0}$。两边求散度，得${\bigl(\frac a2+b\bigr)\partial_\nu R=0}$。所以或者${b=-\frac a2}$，或者$R$在连成一片的时空里是同一个数。

后一种不行。把方程缩并一次，${(a+4b)R+4e=\kappa T}$，$T$也就处处是同一个数。可是一杯水里$T$约是$\rho c^2$，杯子外面的真空里它是零。

${b=e=0}$，也就是${R_{\mu\nu}=\kappa T_{\mu\nu}}$，毛病就出在这里。爱因斯坦（Albert Einstein）在 1915 年 11 月走过这一步，见[里奇张量与标量曲率](lesson:math.differential-geometry.ricci-curvature)第 7 题。

于是左边是${aG_{\mu\nu}+eg_{\mu\nu}}$。$a$不能是零，否则曲率整个不见了，方程管不到时空怎样弯。两边除以$a$，只剩两个数要定。

### 方程写出来

::anchor{id="def-einstein-equations"}
设$g_{\mu\nu}$是四维的:term[时空度规]{id="physics.general-relativity.spacetime-metric"}，号差（signature）取$(+,-,-,-)$，$R_{\mu\nu}$、$R$是它的里奇张量和标量曲率，${G_{\mu\nu}=R_{\mu\nu}-\frac12Rg_{\mu\nu}}$。$T_{\mu\nu}$是全部物质和光合起来的能量-动量张量（stress-energy tensor），$\Lambda$是一个常数。方程${G_{\mu\nu}-\Lambda g_{\mu\nu}=\frac{8\pi G}{c^4}\,T_{\mu\nu}}$叫作:term[爱因斯坦场方程]{id="physics.general-relativity.einstein-field-equations"}（Einstein field equations）。

读法：左边是一个事件处时空怎样弯，右边是同一个事件处有多少能量、动量和应力。

为什么是这个样子：照上面的表走，剩下的只有它。身份也写在表里。它是带着假设猜出来的，站不站得住，要靠它的预言去和观测比。

边界情况：

- 没有指标的$G$是万有引力常数，带指标的$G_{\mu\nu}$是爱因斯坦张量，两回事。
- 引力自己的能量不写进$T_{\mu\nu}$，也没有现成的张量去记它，见[弯曲时空中的能量-动量张量](lesson:physics.general-relativity.stress-energy-curved)第 8 题。
- 只在一个事件处知道$T_{\mu\nu}$，定得下那里的$G_{\mu\nu}$，定不下整个黎曼曲率张量。

系数有多小？代进$G$和$c$，

$$
\frac{8\pi G}{c^4}\approx2.08\times10^{-43}\ \mathrm{N^{-1}} .
$$

在随物质静止的:term[局部惯性系]{id="physics.general-relativity.local-inertial-frame"}里，每立方米有一焦的能量，$G_{00}$才有$2.08\times10^{-43}$每平方米。把时空看成一块料子，它硬得出奇。

第 8 步留下的一个数，单独起名。

::anchor{id="def-cosmological-constant"}
号差取$(+,-,-,-)$时，场方程左边$-\Lambda g_{\mu\nu}$一项里的常数$\Lambda$，叫作:term[宇宙学常数]{id="physics.general-relativity.cosmological-constant"}（cosmological constant），单位是每平方米。推理容许它取任何值，大小由观测定，由宇宙的膨胀量出的约是$1.1\times10^{-52}\ \mathrm{m^{-2}}$。

读法：没有物质的地方，时空自己还留着的一点弯。

为什么要留着它：散度为零的要求管不住它。丢掉它，是多添了一条没有理由的假设。

太阳系里完全可以不管它。在地球的轨道上，它的作用和太阳的引力相比，不到$10^{-22}$。地方极大、物质又极稀的时候，它才显出来，见第 4 题和[弗里德曼方程](lesson:physics.general-relativity.friedmann-equations)。

别的书常写$+\Lambda g_{\mu\nu}$，那是号差取$(-,+,+,+)$的缘故。由[度规整体变号](lesson:math.differential-geometry.ricci-curvature#thm-sign-flip)，$G_{\mu\nu}$不变。$T_{\mu\nu}$是用两次度规把指标降下来的，也不变。方程的三项里，变号的只有$g_{\mu\nu}$的一项。

所以两种写法里$\Lambda$是同一个数，说的是同一件事。

从这里起，没有写出$\Lambda$的地方，都取${\Lambda=0}$。

### 换一种等价的写法

::anchor{id="thm-trace-reversed"}
**定理（取迹以后的写法）**　在四维时空里，记${T=g^{\mu\nu}T_{\mu\nu}}$。:term[爱因斯坦场方程]{id="physics.general-relativity.einstein-field-equations"}等价于${R_{\mu\nu}=\frac{8\pi G}{c^4}\bigl(T_{\mu\nu}-\frac12Tg_{\mu\nu}\bigr)-\Lambda g_{\mu\nu}}$。这时标量曲率是${R=-\frac{8\pi G}{c^4}T-4\Lambda}$。

:::proof
**证明**：记${\kappa=\frac{8\pi G}{c^4}}$。${\Lambda=0}$时，两个方向都在[里奇张量与标量曲率](lesson:math.differential-geometry.ricci-curvature)第 7 题里证过。

有$\Lambda$时，把它搬到右边，当作$T_{\mu\nu}$多了一份$\frac\Lambda\kappa g_{\mu\nu}$，照样用那里的结果。四维里${g^{\mu\nu}g_{\mu\nu}=4}$，这一份的迹是$\frac{4\Lambda}\kappa$。它给右边添上

$$
\Lambda g_{\mu\nu}-\tfrac12\cdot4\Lambda g_{\mu\nu}=-\Lambda g_{\mu\nu},
$$

给$R$添上$-4\Lambda$。
:::

读法：要算里奇张量，不必先算标量曲率。$T_{\mu\nu}$减去迹的一半就行。

理想流体（perfect fluid）的${T=\varepsilon-3p}$，$\varepsilon$是能量密度，$p$是压强。平常的物质$p$很小，$T$是正的，所以照这里的号差，有物质的地方${R<0}$。换成另一种号差，它就是正的，$R_{\mu\nu}$却不变。

::anchor{id="def-vacuum-equations"}
设一片时空里没有物质，也没有光，${T_{\mu\nu}=0}$，并且取${\Lambda=0}$。这时爱因斯坦场方程就是${R_{\mu\nu}=0}$，叫作:term[真空场方程]{id="physics.general-relativity.vacuum-field-equations"}（vacuum field equations）。

读法：真空里，里奇张量处处是零。

为什么单独起名：行星、光、探测器走的都是真空。太阳外面的时空，就由它来定，见[史瓦西解](lesson:physics.general-relativity.schwarzschild-solution)。

里奇张量是零，不是说时空就平直。黎曼张量[一点处有二十个独立的数](lesson:math.differential-geometry.riemann-curvature#thm-riemann-count)，${R_{\mu\nu}=0}$只有十个等式。地球外面满足它，潮汐照样在。

边界情况：$\Lambda$不取零时，真空里是${R_{\mu\nu}=-\Lambda g_{\mu\nu}}$。平直的时空就不再是它的解。

### 系数从哪里来

第 7 步还欠着。先把系数写成未知的$\kappa$，看弱场里会得到什么。

::anchor{id="thm-field-newtonian"}
**定理（:term[场方程]{id="physics.general-relativity.einstein-field-equations"}的:term[牛顿极限]{id="physics.general-relativity.newtonian-limit"}，Newtonian limit）**　设${G_{\mu\nu}=\kappa T_{\mu\nu}}$，$\kappa$是常数，并且在:term[静态坐标]{id="physics.general-relativity.static-spacetime"}（static coordinates）里${g_{\mu\nu}=\eta_{\mu\nu}+h_{\mu\nu}}$，${|h_{\mu\nu}|\ll1}$，$h_{ij}$和它的头两阶导数都不比$h_{00}$的大出许多。又设物质比光慢得多，各个应力都远小于$\rho c^2$，${T_{00}\approx\rho c^2}$，$\rho$连续，记${\Phi=\frac{c^2}2h_{00}}$。则${\nabla^2\Phi\approx\frac{\kappa c^4}2\,\rho}$。它在有物质的地方和${\nabla^2\Phi=4\pi G\rho}$一致，当且仅当${\kappa=\frac{8\pi G}{c^4}}$。

:::proof
**证明**：先算左边的$R_{00}$。用[由$\Gamma$算里奇张量的式子](lesson:math.differential-geometry.ricci-curvature#thm-ricci-formula)，两个下标都取$0$。:term[度规]{id="physics.general-relativity.spacetime-metric"}不含时间，对$x^0$的偏导数全是零，

$$
R_{00}=\partial_i\Gamma^i_{00}+\Gamma^i_{00}\,\partial_i\ln\sqrt{\lvert g\rvert}-\Gamma^\alpha_{0\beta}\,\Gamma^\beta_{\alpha0} .
$$

后两项都是两个一次的小量相乘，丢掉。[牛顿极限](lesson:physics.general-relativity.newtonian-limit)那一节算过${\Gamma^i_{00}\approx\frac12\,\partial_ih_{00}}$，所以

$$
R_{00}\approx\tfrac12\,\nabla^2h_{00}=\frac1{c^2}\,\nabla^2\Phi .
$$

再算右边。$T_{\mu\nu}$里只有$T_{00}$要紧，所以${T\approx\rho c^2}$。取迹以后的写法，对任何常数$\kappa$都这样证，

$$
\kappa\bigl(T_{00}-\tfrac12T\,g_{00}\bigr)\approx\kappa\bigl(\rho c^2-\tfrac12\rho c^2\bigr)=\tfrac12\,\kappa\rho c^2 .
$$

两边相等，再乘$c^2$，就是要证的式子。和$4\pi G\rho$比较，${\kappa=\frac{8\pi G}{c^4}}$。
:::

读法：弱场里，场方程的$00$分量就是泊松方程。$8\pi$比$4\pi$多出的一个$2$，来自减去的那一半。

正负号再核一遍，这次直接用$G_{00}$。静止的尘埃${R=-\kappa T\approx-\kappa\rho c^2}$，所以

$$
G_{00}\approx R_{00}-\tfrac12R\approx\tfrac12\kappa\rho c^2+\tfrac12\kappa\rho c^2=\kappa T_{00} ,
$$

对得上。要是把别的书里$R$的正号抄进来，两份就抵消成零了。

丢掉的有多大？和留下的相比，一类是$|h_{\mu\nu}|$，太阳系里不过百万分之几。另一类是应力和$\rho c^2$的比，还有$\frac{v^2}{c^2}$，$v$是物质的速率。

定理里的$\Phi$，起先只是$h_{00}$换了个写法。由[弱场里慢的物体](lesson:physics.general-relativity.newtonian-limit#thm-newtonian-geodesic)，慢的东西照$-\nabla\Phi$下落，所以它就是牛顿的:term[引力势]{id="physics.general-relativity.gravitational-potential"}。

在牛顿极限那一节，${g_{00}\approx1+\frac{2\Phi}{c^2}}$是由落体倒着读出来的。物质为什么使它成为这样，那里没有回答。现在是顺着来的：给定物质，解泊松方程，得到$g_{00}$。

远处趋于零的解只有一个。两个解之差$u$满足${\nabla^2u=0}$。照[牛顿极限](lesson:physics.general-relativity.newtonian-limit)第 6 题的算法，它在一点的值，等于以这点为心、随便多大的球面上的平均值。远处趋于零，所以$u$处处是零。

$h_{ij}$也由场方程定，这里没有算，见[线性化引力](lesson:physics.general-relativity.linearized-gravity)。

### 压强也产生引力

泊松方程的右边只有$\rho$。:term[场方程]{id="physics.general-relativity.einstein-field-equations"}的右边，多了什么？

::anchor{id="thm-pressure-gravitates"}
**定理（压强也产生引力）**　设爱因斯坦场方程成立，某个事件处的物质是理想流体，能量密度$\varepsilon$、压强$p$都随流体去量。(1) 在那里随流体一起运动的:term[局部惯性系]{id="physics.general-relativity.local-inertial-frame"}里${c^2R_{00}=\frac{4\pi G}{c^2}(\varepsilon+3p)-\Lambda c^2}$。(2) 设那里有一小团自由下落的小球，起初在这个局部惯性系里全都静止，只受外来的引力，$V$是它们占的体积，点表示对团心的固有时（proper time）求导。这一团很小时，起初那一刻${\frac{\ddot V}V=-c^2R_{00}=-\frac{4\pi G}{c^2}(\varepsilon+3p)+\Lambda c^2}$。

:::proof
**证明**：(1) 在那个事件处${g_{\mu\nu}=\eta_{\mu\nu}}$，${T_{00}=\varepsilon}$，${T=\varepsilon-3p}$。代进取迹以后的写法，

$$
R_{00}=\frac{8\pi G}{c^4}\Bigl(\varepsilon-\frac{\varepsilon-3p}2\Bigr)-\Lambda=\frac{4\pi G}{c^4}(\varepsilon+3p)-\Lambda .
$$

(2) 从团心指向各个小球的位移$\xi^i$，满足[${\ddot\xi^i=-c^2R^i{}_{0j0}\,\xi^j}$](lesson:physics.general-relativity.geodesic-deviation#thm-tidal-riemann)。那条式子没有用到弱场。小球起初在局部惯性系里全都静止，所以起初${\dot\xi^i=0}$。过了很短的$\tau$，

$$
\xi^i(\tau)\approx\bigl(\delta_{ij}-\tfrac12\tau^2c^2R^i{}_{0j0}\bigr)\,\xi^j(0) .
$$

体积乘上括号里那个矩阵的行列式，留到$\tau^2$，就是乘上${1-\frac12\tau^2c^2R^i{}_{0i0}}$。${R^0{}_{000}=0}$，所以${R^i{}_{0i0}=R_{00}}$。求两次导，得${\ddot V=-c^2R_{00}V}$。
:::

读法：静止的一小团东西缩得多快，看能量密度，再加三份压强。压强往外推，产生的引力却是往里拉的。

(2) 要小球起初全都静止，彼此之间也静止。流体自己要是正在散开，跟着它走的一团起初就在胀，式子不能照搬。(1) 只说一个事件处的$R_{00}$，照样成立。

三份，因为三个方向各有一份。各个方向的应力可以不同，例如绷紧的绳子。沿三根互相垂直的轴依次记作$p_1$、$p_2$、$p_3$，拉力算负的。这时同样的算法给出${\varepsilon+p_1+p_2+p_3}$。

:term[牛顿极限]{id="physics.general-relativity.newtonian-limit"}那一节说过，粒子快得接近光速时，只凭牛顿引力里的密度就算不准。现在看得出差多少。粒子的动量记作$\vb p$，速度记作$\vb u$。气体的$3p$，就是每立方米里各个粒子的$\vb p\cdot\vb u$之和，见[能量-动量张量](lesson:physics.special-relativity.stress-energy-tensor)第 5 题。

所以一个能量为$E$的粒子，出力的是${E+\vb p\cdot\vb u}$。粒子慢，后一项可以不计。粒子快到接近光速，后一项和$E$一样大。例 1 就来比这两头。

拿一个老例子核一遍。[潮汐力与测地偏离](lesson:physics.general-relativity.geodesic-deviation)第 2 题里，有一个设想的:term[度规]{id="physics.general-relativity.spacetime-metric"}，

$$
\dd s^2=c^2\,\dd t^2-a^2(\dd\theta^2+\sin^2\theta\,\dd\varphi^2)-\dd z^2 .
$$

静止的钟走得一样快，松开的小球不掉，空间却是弯的。那里说，要有拉力撑着，没有推。现在把左边算出来。不为零的里奇分量只有球面自己的，${R_{\theta\theta}=1}$，${R_{\varphi\varphi}=\sin^2\theta}$，所以${R=-\frac2{a^2}}$，

$$
G_{00}=\frac1{a^2},\qquad G_{zz}=-\frac1{a^2},\qquad G_{\theta\theta}=G_{\varphi\varphi}=0 .
$$

右边就要有能量密度${\varepsilon=\frac{c^4}{8\pi G\,a^2}}$。$z$方向的应力是$-\varepsilon$，也就是一份拉力，大小正好等于能量密度。两者相加是零，${R_{00}=0}$，和小球不掉对得上。$a$取$1$千米，拉力约要$5\times10^{36}$帕，比中子星（neutron star）中心的压强还大得多。

两件事要分开。

- 压强有重量，说的是托住一层流体要多大的压强差，见[静止流体的平衡](lesson:physics.general-relativity.stress-energy-curved#thm-hydrostatic)。那里出现的是${\varepsilon+p}$。
- 压强产生引力，说的是流体怎样拉别的东西。这里出现的是${\varepsilon+3p}$。

式子管的是流体里面的一小处。整颗星从外面去称，还要把星体自己的引力也算进来。压强的一份，恰好由它抵掉。

称出来的仍是总能量除以$c^2$，星体自己的引力束缚也算在总能量里。道理见[弯曲时空中的能量-动量张量](lesson:physics.general-relativity.stress-energy-curved)第 7 题。引力强的时候也这样，严格的证明这里不给。

$\Lambda$的作用相反。真空里${\varepsilon=p=0}$，剩下${\frac{\ddot V}V=\Lambda c^2}$。$\Lambda$是正的，所以一小团起初彼此静止的小球会自己散开。

### 空间多出多少

现在可以回答开头。看:term[场方程]{id="physics.general-relativity.einstein-field-equations"}的$00$分量，这次不求里奇张量，直接看$G_{00}$。

::anchor{id="thm-space-curvature"}
**定理（能量密度和空间的弯曲）**　设爱因斯坦场方程成立，${\Lambda=0}$，时空是:term[静态]{id="physics.general-relativity.static-spacetime"}的，取静态坐标。相对坐标静止的人量到能量密度是$\varepsilon$。空间配上正定的度量$-g_{ij}$，它的标量曲率记作$R^{(3)}$。则${R^{(3)}=\frac{16\pi G}{c^4}\,\varepsilon}$。

:::proof
**证明思路**：静态时，指标全是空间的$\Gamma^i_{jk}$，就是空间度量自己的。由此算出${G_{00}=\frac12\,g_{00}\,R^{(3)}}$，带时间的曲率在相减时抵消了。

静止的人${W^0=\frac c{\sqrt{g_{00}}}}$，由[量到的能量密度](lesson:physics.general-relativity.stress-energy-curved#thm-measured-energy-density)，${T_{00}=g_{00}\,\varepsilon}$。代进场方程，约去$g_{00}$。完整的推导见第 6 题。
:::

读法：互相垂直的三张空间平面，弯曲加起来，正比于那里的能量密度。压强不进这个式子。

它不要求弱场。为什么右边只连着空间的弯曲？[里奇张量与标量曲率](lesson:math.differential-geometry.ricci-curvature)例 2 说过，爱因斯坦张量喂进一支箭，报的是和它垂直的平面。喂进时间方向，报的就是空间的三张平面。

$R^{(3)}$是正的，三张平面合起来看，空间像球面那样弯。球面上，半径一样的圆，圈长比平面的短。反过来，圈长一样，半径就比平面的长。地球的井长出一截，就是这个道理，数在例 2 里算。

边界情况：真空里${R^{(3)}=0}$，说的是三张平面的弯曲加起来是零，不是每张都是零。

弱场的真空还能多说一句。静态时把空间的分量写开，

$$
R_{jl}=R^0{}_{j0l}+R^{(3)}_{jl},\qquad R^0{}_{j0l}\approx-\frac1{c^2}\,\partial_j\partial_l\Phi ,
$$

$R^{(3)}_{jl}$是空间自己的里奇张量，$\Phi$是:term[引力势]{id="physics.general-relativity.gravitational-potential"}。前一式在第 6 题里证。后一式来自[潮汐就是曲率](lesson:physics.general-relativity.geodesic-deviation#thm-tidal-riemann)的 (2)，条件也照那里。

前一对、后一对下标各对调一次，${R_{0j0l}=R_{j0l0}}$。再升降指标，空间的指标添一个负号。

真空里${R_{jl}=0}$，所以${R^{(3)}_{jl}\approx\frac1{c^2}\,\partial_j\partial_l\Phi}$，空间怎样弯也由$\Phi$定。

$\Phi$在一片上是直角坐标的一次函数或常数时，右边是零。三维空间的里奇张量处处为零，空间就是平坦的（flat），见[里奇张量与标量曲率](lesson:math.differential-geometry.ricci-curvature)第 8 题。带时间的分量本来就只有$\partial_j\partial_l\Phi$，也是零。

所以只算到场的一次项，黎曼张量全是零。[潮汐力与测地偏离](lesson:physics.general-relativity.geodesic-deviation)第 8 题当作已知的那一句，就是这样来的。

### 守恒成了推论

[协变守恒](lesson:physics.general-relativity.stress-energy-curved#thm-covariant-conservation)那里留过一句话：有了:term[场方程]{id="physics.general-relativity.einstein-field-equations"}，它会自动成立。现在兑现。

左边${G_{\mu\nu}-\Lambda g_{\mu\nu}}$的散度，对每个:term[度规]{id="physics.general-relativity.spacetime-metric"}都是零。所以凡是满足爱因斯坦场方程的，一定有${\nabla^\mu T_{\mu\nu}=0}$，不用另外假设。

这是不是兜了一个圈子？猜的时候，守恒是线索，靠它定下$b$。方程定下以后，方程是前提，守恒成了推论。猜的理由不算证明，两头也就没有循环。

电磁学里有同样的事。由:term[麦克斯韦方程组]{id="physics.electromagnetism.maxwell-equations"}（Maxwell's equations）推得出:term[电荷守恒]{id="physics.electromagnetism.charge-conservation"}（conservation of charge），不必单独规定。

### 十个方程，十个未知的函数

$g_{\mu\nu}$是对称的，四维里有十个分量。:term[场方程]{id="physics.general-relativity.einstein-field-equations"}也是十个。数目正好，是不是就把十个函数全定死了？

不会，也不应该。同一个时空换一套坐标，$g_{\mu\nu}$就变成另外十个函数，仍旧满足方程。换坐标是四个任意的函数${\bar x^\mu(x)}$，这四份自由，方程管不着。

方程那边也正好少四个。${\nabla^\mu G_{\mu\nu}=0}$对每个:term[度规]{id="physics.general-relativity.spacetime-metric"}成立，是四条恒等的关系，所以十个方程不是互不相干的。

少在哪里也看得见。把恒等式写开，$\partial_0G^{0\nu}$等于${-\partial_iG^{i\nu}}$再加上带$\Gamma$的项。右边对时间的偏导数，至多是二阶的。所以$G^{0\nu}$里至多有一阶的，不然左边就有三阶。

于是分成两拨。六个方程含有对时间的二阶偏导数，管度规以后怎样变。泊松方程的左边只对空间求导，欠的正是这一份。

四个$0$分量不含，它们管的是起步那一刻，什么样的空间配什么样的物质。:term[静态]{id="physics.general-relativity.static-spacetime"}时，空间弯多少看能量密度，就是其中的一个。

这只是数个数，不是证明解一定存在。在真空里，给定合格的起步，至少往后一小段时间解存在，而且除了换坐标只有一个。这是定理，靠的是偏微分方程的理论，这里不证。

还有一处和牛顿引力不同。右边的$T_{\mu\nu}$里也有度规，连「流体静止」都要用$g_{\mu\nu}$才写得出来。所以不能先摆好物质，再去求时空，要两样一起解。

### 两个解不能相加

牛顿引力里，两颗星的$\Phi$加起来，就是两颗星一起的$\Phi$。:term[场方程]{id="physics.general-relativity.einstein-field-equations"}做不到。

$\Gamma$里有:term[度规]{id="physics.general-relativity.spacetime-metric"}的逆矩阵乘度规的偏导数，曲率里又有$\Gamma\Gamma$的项。左边对度规不是一次的，两个解之和一般不再是解。这叫非线性（nonlinear）。

人们常说，:term[引力场]{id="physics.general-relativity.gravitational-field"}（gravitational field）自己也是引力的源。它的意思是：把$h_{\mu\nu}$的二次项从左边搬到右边，这些项的位置，就和物质的一样。这是记账的说法，那些项换一套坐标就变了，不是一个张量。

作用却是真的。设想把地球拆成碎石，一块块搬到极远处，要花很多能量。所以整个地球，比这些碎石分开称的总和要轻，照密度均匀的球估，约轻百亿分之四。只留一次项，就看不见这一份。

太阳系里，$h_{\mu\nu}$不过百万分之几，它的平方是$10^{-11}$上下。所以平时把几个天体的场直接相加，差别很难看出来。

最后说一句不讲的东西。1915 年底，希尔伯特（David Hilbert）由一个:term[作用量]{id="physics.analytical-mechanics.action"}（action）出发，也走到了这个方程。那条路更短，也有自己的假设：要先选定作用量。这里不讲。

## 几何图像

![一张从上往下的流程图。最上面两个虚线框，左边写着「假设：定律是张量等式，右边取整个 T」，右边写着「假设：左边只用度规，和它的头两阶偏导数」，各有一支箭头指向第二排的实线框「引用的定理：左边只能是 a R_μν + b R g_μν + e g_μν」。它又指向第三排中间的实线框「b = −a/2，左边剩 G_μν 和 g_μν」。第三排左边的虚线框「要求：物质守恒，T 的散度是零」和右边的实线框「比安基恒等式（已经证过）」，也各有箭头指向中间这一框。最下面一排正中是强调色的粗框，写着「G_μν − Λ g_μν = (8πG/c⁴) T_μν」。上面的框、左边的实线框「泊松方程，∇²Φ = 4πGρ」、右边的小虚线框「Λ 由观测定」，都有箭头指向它，左边那支箭头上标着「定系数」。](guess.svg)

虚线框是假设、要求或观测，实线框是推理、引用的定理、恒等式，和已经站住的式子。守恒和比安基恒等式合起来定$b$，泊松方程只定一个系数。右上的框里还有一条没有写：对二阶偏导数是一次的。

![左右两幅，各有一条强调色的粗线，标着「井，用尺量」，一头的圆点标着「地心」，另一头的标着「地面」。左图标着「平直的空间」：粗线是水平的直线，下面有一条水平的虚线，标着「R，由表面积算出」，两条一样长，图下写着「一样长」。右图标着「有物质的空间」：粗线是一段圆弧，从地心水平出发，往右越来越向下弯，到地面为止。从地面有一条水平的虚线，通到地心正下方的竖直虚线，标着「R，由表面积算出」。圆弧比它长，图下写着「井长一些」。](well.svg)

均匀的球里，过球心的一片空间，形状和球面的一块一样，右图是它的侧面。绕竖直的虚线转一圈，就得到整片。$R$从竖直的虚线量起，转一圈的长是$2\pi R$。尺却只能贴着弧走。

右图里，弯曲夸大了几亿倍。竖直的方向是画图借来的，井并没有朝哪边弯。

## 例题

### 例 1　光和尘埃，谁引力大

氢弹爆开的一瞬，中心约有一亿开。设想有一大片这么热的光，均匀，朝各个方向都一样，压强是能量密度的三分之一。每立方米的能量是$aT^4$，$T$是温度，

$$
a=7.566\times10^{-16}\ \mathrm{J/(m^3\cdot K^4)} .
$$

再设想一大片静止的尘埃，能量密度和它相同。两片的正中，各放一小团静止的粒子。粒子不受光压，只受引力。

(1) 尘埃每立方米有多少千克？

(2) 两团粒子各收缩得多快？体积缩小$1\%$，各要多久？

(3) 把光关进一只箱子，从远处去量它的引力，还是同样能量的尘埃的两倍吗？

**为什么想到这么做**：小团收缩得多快，只看当地的$\varepsilon$和$p$。两边$\varepsilon$相同，差别全在压强里。箱子要另算，因为箱壁也有应力。

**推导**：(1) ${\varepsilon=aT^4\approx7.57\times10^{16}\ \mathrm{J/m^3}}$，除以$c^2$，约$0.84\ \mathrm{kg/m^3}$，比空气还稀一点。

(2) 尘埃${\varepsilon+3p=\varepsilon}$，光${\varepsilon+3p=2\varepsilon}$。所以

$$
-\frac{\ddot V}V=\frac{4\pi G}{c^2}\,\varepsilon\approx7.06\times10^{-10}\ \mathrm{s^{-2}},\qquad
-\frac{\ddot V}V\approx1.41\times10^{-9}\ \mathrm{s^{-2}} ,
$$

前一个是尘埃，后一个是光，恰好是它的两倍。

从静止开始，${V\approx V_0\bigl(1-\frac12\,\frac{|\ddot V|}V\,t^2\bigr)}$。令${\frac12\,\frac{|\ddot V|}V\,t^2=0.01}$，尘埃里要约$5320$秒，将近一个半小时。光里要约$3760$秒，一个小时多一点。

(3) 不是。弱场里，箱子各部分往远处产生的引力，都照${\varepsilon+p_1+p_2+p_3}$来算，再积分。光给出$2E$，$E$是光的总能量。箱壁自己的能量，装不装光都在，不算进去，变形的能量也不计。

光往外顶，箱壁就受拉。[弯曲时空中的能量-动量张量](lesson:physics.general-relativity.stress-energy-curved)第 7 题算过，箱壁里竖直的应力，积分是$-\frac E3$。另外两个方向，道理一样，也各是$-\frac E3$。三份合起来是$-E$。

两者相加，正好是$E$。从远处量，装进光以后多出的引力，和同样能量的尘埃没有分别。

光自己产生的引力，确实是两倍。可是箱子要把光关住，箱壁就得受拉，又抵掉一倍。要是没有东西关着，光就飞走了，也不会在远处留下一个不变的:term[引力场]{id="physics.general-relativity.gravitational-field"}。

### 例 2　地球的井

把地球当作不转动、密度均匀的球。表面的:term[面积半径]{id="physics.general-relativity.areal-radius"}（areal radius）${R=6371}$千米，它就是由表面积照$4\pi R^2$算出的半径。质量$M$满足${\frac{GM}{c^2}=4.435}$毫米，场很弱。

(1) 地球里面的空间弯成什么样？

(2) 井比$R$长多少？

(3) 太阳的${\frac{GM_\odot}{c^2}=1.477}$千米，$M_\odot$是太阳的质量。也当作密度均匀的球，多出多少？

**为什么想到这么做**：空间弯多少，由$R^{(3)}$定，它只看能量密度。密度均匀，$R^{(3)}$就处处一样。处处一样弯的空间是现成的，长度可以直接算。

**推导**：(1) 能量密度是${\varepsilon=\rho c^2}$，${\rho=\frac{3M}{4\pi R^3}}$，所以

$$
R^{(3)}=\frac{16\pi G\rho}{c^2}=\frac{12GM}{c^2R^3} .
$$

球对称，处处一样密，里面的空间就是[常曲率的](lesson:math.differential-geometry.ricci-curvature#thm-constant-curvature-metric)，每张平面都弯$k$，这一步在第 6 题里证。${R^{(3)}=6k}$，所以

$$
k=\frac{2GM}{c^2R^3}\approx3.43\times10^{-23}\ \mathrm{m^{-2}} .
$$

它是一块三维球面，半径${\frac1{\sqrt k}\approx1.71\times10^{11}}$米，比日地距离还大一点。地球只占了它极小的一角。

(2) 在这样的空间里，从中心走到面积半径为$R$的球面，路长是

$$
\ell=\int_0^R\frac{\dd r}{\sqrt{1-kr^2}}\approx\int_0^R\Bigl(1+\tfrac12kr^2\Bigr)\dd r=R+\tfrac16kR^3 .
$$

丢掉的和留下的$\frac16kR^3$相比，约是$kR^2$，十亿分之一。代进$k$，

$$
\ell-R\approx\frac{GM}{3c^2}=\frac{4.435}3\ \text{毫米}\approx1.48\ \text{毫米} .
$$

(3) 同一个式子，太阳多出$\frac{1.477}3$千米，约$492$米。

所以那条定律就是:term[场方程]{id="physics.general-relativity.einstein-field-equations"}的$00$分量。井多出来的长度，和地球的质量成正比，和它有多大没有关系。

没有人真的量过这$1.5$毫米。真的地球越往里越密，井多出的也不是正好这么多，见第 6 题。

## 常见误区

- 「:term[爱因斯坦场方程]{id="physics.general-relativity.einstein-field-equations"}是从更基本的道理证明出来的。」表里第 1、3、4 步都是假设。换掉其中一条，可以写出别的引力理论，它们在弱场里也能回到牛顿引力。哪一个对，由观测来判。
- 「真空里场方程的右边是零，所以方程对太阳外面的引力什么也没有说。」${R_{\mu\nu}=0}$是十个方程，不是空话。:term[静态]{id="physics.general-relativity.static-spacetime"}的弱场里，它要求${\nabla^2\Phi=0}$。球形天体外面、远处趋于零的球对称的解，就只剩$-\frac{GM}r$这一种，$M$由里面的物质定。
- 「相对一团尘埃飞得够快，看到的能量密度要多大有多大。所以在飞船上看，它总会被自己的引力压塌。」飞船上量到的不光是能量密度变大，还有动量在流动，也有了应力。左边和右边的各个分量一起变，方程还是原来那一条，尘埃塌不塌，在哪套坐标里都是同一个答案。
