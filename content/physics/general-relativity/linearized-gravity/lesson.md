---
id: physics.general-relativity.linearized-gravity
title: |
  线性化引力
goal: |
  会把度规写成平直度规加上微小扰动，推出线性化的场方程并选取规范。
prerequisites: [physics.general-relativity.einstein-field-equations, physics.newtonian-mechanics.angular-momentum]
minutes: 104
summary: |
  只留一次项、取洛伦茨规范，场方程就是以$c$传播的波动方程。
status: reviewed
---

## 这一节要回答的问题

两束激光并排，朝同一个方向射出去。光有能量，能量会产生引力。它们会不会互相吸引，慢慢靠拢？

把其中一束掉个头，让两束光相向而射，结果会不一样吗？

## 讲解

### 只留一次项

:term[爱因斯坦场方程]{id="physics.general-relativity.einstein-field-equations"}（Einstein field equations）难解，难在它不是线性的（linear）。两颗星各有一个解，加起来却[不再是解](lesson:physics.general-relativity.einstein-field-equations)。

可是太阳系里，:term[度规]{id="physics.general-relativity.spacetime-metric"}（metric）和平直时空的只差百万分之几。这样小的数再乘自己，只剩$10^{-11}$上下。把乘积丢掉，方程就好解得多。

[牛顿极限](lesson:physics.general-relativity.newtonian-limit#def-weak-field)那一节，对测地线方程（geodesic equation）用过这一招，叫作:term[弱场近似]{id="physics.general-relativity.weak-field-approximation"}（weak-field approximation）。现在把它用到场方程上，十个分量一起求。这一次不要求场不随时间变，也不要求物质走得慢。

::anchor{id="def-linearized"}
设在一块时空上取得到坐标，使度规写成${g_{\mu\nu}=\eta_{\mu\nu}+h_{\mu\nu}}$，每个分量都有${|h_{\mu\nu}|\ll1}$。取${\Lambda=0}$的爱因斯坦场方程，只保留$h_{\mu\nu}$和它的各阶偏导数的一次项，指标都用$\eta$升降。能量-动量张量（stress-energy tensor）$T_{\mu\nu}$也算作一次的小量，它和$h_{\mu\nu}$的乘积一并丢掉。这样得到的引力理论，叫作:term[线性化引力]{id="physics.general-relativity.linearized-gravity"}（linearized gravity）。

读法：把引力看成铺在平直时空上的一层很薄的场，这层场就是$h_{\mu\nu}$。

为什么这样定义：

- 丢掉平方以后，方程对$h_{\mu\nu}$是线性的。几个源的解可以直接相加。
- $T_{\mu\nu}$为什么也算小：方程两边要一样大，左边是一次的小量，右边也就是。
- 用$g$还是用$\eta$去升降$h_{\mu\nu}$的指标，只差二次项，用简单的就行。

记号照这样写：${h^\mu{}_\nu=\eta^{\mu\rho}h_{\rho\nu}}$，迹（trace）${h=\eta^{\mu\nu}h_{\mu\nu}}$。度规的逆矩阵是${g^{\mu\nu}\approx\eta^{\mu\nu}-h^{\mu\nu}}$。拿它和$g_{\mu\nu}$相乘，一次项正好抵消。

丢掉的有多大？设$h_{\mu\nu}$在长度$\ell$上才显出变化，每求一次导，大致就除以一个$\ell$。留下的是$\frac h{\ell^2}$，丢掉的是$\frac{h^2}{\ell^2}$，只有它的$|h|$倍。太阳系里，这是百万分之几。

边界情况：

- :term[中子星]{id="physics.astrophysics.neutron-star"}（neutron star）表面，$|h_{\mu\nu}|$有十分之几，只能粗估。
- 任何时空里，只取一小块，总能使$h_{\mu\nu}$很小，用那里的:term[局部惯性系]{id="physics.general-relativity.local-inertial-frame"}（local inertial frame）就行。所以在足够小的一块里，哪里都可以用这些式子，:term[黑洞]{id="physics.general-relativity.black-hole"}（black hole）旁边也行。
- 用这些式子，由一个天体的物质算出它周围的场，一小块就不够了。这时要一套坐标，既盖住天体、又盖住远处，$h_{\mu\nu}$还处处很小。天体是黑洞时，取不到这样的坐标。

### 弯曲只剩二阶导数

先看弯曲。克里斯托费尔符号（Christoffel symbols）由:term[度规]{id="physics.general-relativity.spacetime-metric"}的一阶偏导数，乘上度规的逆矩阵得来。$\eta_{\mu\nu}$是常数，求导是零，所以$\Gamma$本身已经是一次的小量：

$$
\Gamma^\rho_{\nu\sigma}\approx\tfrac12\,\eta^{\rho\lambda}\bigl(\partial_\nu h_{\lambda\sigma}+\partial_\sigma h_{\lambda\nu}-\partial_\lambda h_{\nu\sigma}\bigr) .
$$

黎曼曲率张量（Riemann curvature tensor）里有$\partial\Gamma$的项，也有$\Gamma\Gamma$的项。后一种是两个小量相乘，丢掉。

::anchor{id="thm-linearized-riemann"}
**定理（线性化的黎曼张量）**　设${g_{\mu\nu}=\eta_{\mu\nu}+h_{\mu\nu}}$，${|h_{\mu\nu}|\ll1}$，只保留$h_{\mu\nu}$和它的偏导数的一次项。则${R_{\rho\sigma\mu\nu}\approx\frac12\bigl(\partial_\mu\partial_\sigma h_{\rho\nu}+\partial_\nu\partial_\rho h_{\sigma\mu}-\partial_\mu\partial_\rho h_{\sigma\nu}-\partial_\nu\partial_\sigma h_{\rho\mu}\bigr)}$。

:::proof
**证明**：由[分量的式子](lesson:math.differential-geometry.riemann-curvature#thm-riemann-components)，丢掉$\Gamma\Gamma$，${R^\rho{}_{\sigma\mu\nu}\approx\partial_\mu\Gamma^\rho_{\nu\sigma}-\partial_\nu\Gamma^\rho_{\mu\sigma}}$。用$\eta$把$\rho$降下来，代进$\Gamma$，

$$
\partial_\mu\Gamma_{\rho\nu\sigma}\approx\tfrac12\bigl(\partial_\mu\partial_\nu h_{\rho\sigma}+\partial_\mu\partial_\sigma h_{\rho\nu}-\partial_\mu\partial_\rho h_{\nu\sigma}\bigr) .
$$

这里$\Gamma_{\rho\nu\sigma}$是把上标降下来的$\Gamma$。把$\mu$、$\nu$对调，相减。头一项抵消，剩下的四项就是要证的。
:::

读法：弱场里，弯曲就是$h_{\mu\nu}$的四个二阶偏导数加加减减，再取一半。

这个式子好像见过。微分几何里，[由度规的二阶导数写黎曼张量](lesson:math.differential-geometry.riemann-curvature#thm-riemann-at-point)，长得一模一样。可是两处丢掉$\Gamma\Gamma$的理由不同。

- 那里要求一阶偏导数在那一点全是零，所以$\Gamma\Gamma$恰好是零。式子是精确的，却只管一个点。
- 这里一阶偏导数不必是零，$\Gamma\Gamma$只是很小。式子是近似的，却管整整一片。

拿:term[静态]{id="physics.general-relativity.static-spacetime"}（static）的场核一遍正负号。只留$h_{00}$，它不含时间，得${R_{i0j0}\approx-\frac12\partial_i\partial_jh_{00}}$。升起$i$，添一个负号。代进${h_{00}=\frac{2\Phi}{c^2}}$，$\Phi$是:term[引力势]{id="physics.general-relativity.gravitational-potential"}（gravitational potential），就是

$$
c^2R^i{}_{0j0}\approx\partial_i\partial_j\Phi ,
$$

和[潮汐就是曲率](lesson:physics.general-relativity.geodesic-deviation#thm-tidal-riemann)的 (2) 一样。

### 有一部分只是坐标

远离天体的地方，一枚火箭一直加速，固有加速度（proper acceleration）是$\alpha$。[牛顿极限](lesson:physics.general-relativity.newtonian-limit)那一节写过，跟着火箭的坐标里，:term[度规]{id="physics.general-relativity.spacetime-metric"}近似是

$$
h_{00}=\frac{2\alpha x}{c^2} ,\qquad\text{其余的}\ h_{\mu\nu}=0 .
$$

舱里的东西会往下掉，高处的钟走得快，处处像有引力。可是$h_{00}$只是$x$的一次函数，二阶偏导数全是零。照上面的定理，黎曼张量是零，这里没有真正的引力。

时空明明是平直的，$h_{\mu\nu}$为什么不是零？因为坐标没有取好。坐标挪一点点，$h_{\mu\nu}$就会变。变多少，算得出来。

::anchor{id="thm-gravity-gauge"}
**定理（引力的:term[规范变换]{id="physics.general-relativity.gravity-gauge-transformation"}，gauge transformation）**　设${g_{\mu\nu}=\eta_{\mu\nu}+h_{\mu\nu}}$，${|h_{\mu\nu}|\ll1}$，换坐标${x'^\mu=x^\mu+\xi^\mu(x)}$，$\xi^\mu$光滑。$\xi^\mu$的各阶偏导数和$h_{\mu\nu}$一样算作一次的小量，$\xi^\lambda\partial_\lambda h_{\mu\nu}$算作二次的小量，指标照旧用$\eta$降，${\xi_\mu=\eta_{\mu\nu}\xi^\nu}$。则只算到一次项，新坐标里${h'_{\mu\nu}=h_{\mu\nu}-\partial_\mu\xi_\nu-\partial_\nu\xi_\mu}$，而线性化的黎曼张量不变。$h_{\mu\nu}$的这种改换，叫作引力的规范变换。

:::proof
**证明思路**：旧坐标用新坐标写，${x^\alpha\approx x'^\alpha-\xi^\alpha}$，所以${\pdv{x^\alpha}{x'^\mu}\approx\delta^\alpha_\mu-\partial_\mu\xi^\alpha}$。照度规换坐标的规矩，

$$
g'_{\mu\nu}\approx\bigl(\delta^\alpha_\mu-\partial_\mu\xi^\alpha\bigr)\bigl(\delta^\beta_\nu-\partial_\nu\xi^\beta\bigr)\bigl(\eta_{\alpha\beta}+h_{\alpha\beta}\bigr) .
$$

乘开，只留一次项，就是要证的式子。两边说的是同一个事件。把它们当作同样四个数的函数来比，还差一份$\xi^\lambda\partial_\lambda h_{\mu\nu}$，它是二次的，丢掉。

黎曼张量是张量（tensor），它的背景值是零。换坐标添上的，是$\partial\xi$乘黎曼张量，也是二次的。直接代进二阶偏导数的式子去验，见第 5 题。
:::

读法：$h_{\mu\nu}$里可以混进四个任意的小函数，它们只说坐标怎样取，不说时空怎样弯。

现在把火箭的$h_{\mu\nu}$消掉。取

$$
t'=t\Bigl(1+\frac{\alpha x}{c^2}\Bigr),\qquad x'=x+\tfrac12\alpha t^2 .
$$

这就是${\xi^0=\frac{\alpha xt}c}$，${\xi^1=\frac12\alpha t^2}$。降下指标，${\xi_0=\frac{\alpha xt}c}$，${\xi_1=-\frac12\alpha t^2}$。${\partial_0=\frac1c\pdv{}t}$，所以

$$
\begin{aligned}
h'_{00}&=\frac{2\alpha x}{c^2}-2\,\partial_0\xi_0=\frac{2\alpha x}{c^2}-\frac{2\alpha x}{c^2}=0 ,\\
h'_{01}&=-\partial_0\xi_1-\partial_1\xi_0=\frac{\alpha t}c-\frac{\alpha t}c=0 ,
\end{aligned}
$$

别的分量本来就是零。${x'=x+\frac12\alpha t^2}$的意思很直白：在惯性系里看，舱里钉着不动的东西在往上加速。它要求${\alpha x\ll c^2}$，${\alpha t\ll c}$，否则$\partial\xi$就不小了。

所以问「某处的$h_{00}$是多少」，先要说清用的是哪套坐标。问得出确定答案的，是黎曼张量，还有钟和尺的读数。

真有弯曲的时候，$h_{\mu\nu}$就消不光。黎曼张量不是零，规范变换又动不了它。

旁白：电磁学里也有这样的事。电势和:term[磁矢势]{id="physics.electromagnetism.vector-potential"}（magnetic vector potential）可以改换，电场和磁场不变，那也叫:term[规范变换]{id="physics.electromagnetism.gauge-transformation"}，见[势与规范](lesson:physics.electromagnetism.gauge-potentials#thm-gauge-general)。那里的$\bigl(\varphi,\vb A\bigr)$好比这里的$h_{\mu\nu}$，电场、磁场好比黎曼张量。不同的是，这里改换的是坐标。

### 迹反转和洛伦茨规范

:term[场方程]{id="physics.general-relativity.einstein-field-equations"}的左边要里奇张量（Ricci tensor）。把线性化的黎曼张量的第一、第三个指标缩并，得

$$
R_{\mu\nu}\approx\tfrac12\bigl(\partial^\rho\partial_\mu h_{\rho\nu}+\partial^\rho\partial_\nu h_{\rho\mu}-\Box h_{\mu\nu}-\partial_\mu\partial_\nu h\bigr) .
$$

其中${\Box=\partial^\rho\partial_\rho=\frac1{c^2}\frac{\partial^2}{\partial t^2}-\nabla^2}$，叫达朗贝尔算符（d'Alembert operator）。${\Box f=0}$就是以速度$c$传播的波动方程（wave equation）。

十个分量全搅在一起，不好解。要做两件事：换一个记法，再挑一套好坐标。

::anchor{id="def-trace-reversed"}
设${h=\eta^{\mu\nu}h_{\mu\nu}}$是$h_{\mu\nu}$的迹。把$h_{\mu\nu}$换成${\bar h_{\mu\nu}=h_{\mu\nu}-\frac12\,\eta_{\mu\nu}h}$，叫作:term[迹反转]{id="physics.general-relativity.trace-reversed-perturbation"}（trace-reversed perturbation）。

读法：减去一半的迹，$\bar h_{\mu\nu}$的迹就正好是$-h$。这是因为四维里${\eta^{\mu\nu}\eta_{\mu\nu}=4}$。

为什么这样定义：爱因斯坦张量（Einstein tensor）也是从里奇张量里减去一半的迹。两边都减，多余的项就抵消了。

再做一次就回到原处，${h_{\mu\nu}=\bar h_{\mu\nu}-\frac12\eta_{\mu\nu}\bar h}$，${\bar h=-h}$。边界情况：迹本来是零时，两者没有分别。光产生的场就是这样，见例 2。

用$\bar h_{\mu\nu}$写，爱因斯坦张量是

$$
G_{\mu\nu}\approx-\tfrac12\Box\bar h_{\mu\nu}+\tfrac12\bigl(\partial_\mu\partial^\rho\bar h_{\rho\nu}+\partial_\nu\partial^\rho\bar h_{\rho\mu}\bigr)-\tfrac12\,\eta_{\mu\nu}\,\partial^\rho\partial^\sigma\bar h_{\rho\sigma} .
$$

$\partial_\mu\partial_\nu h$和$\eta_{\mu\nu}\Box h$都抵消了。更要紧的是，除了头一项，剩下的每一项里都有同一个东西：$\partial^\rho\bar h_{\rho\nu}$。能不能挑一套坐标，让它是零？

::anchor{id="def-lorenz-gauge-gravity"}
如果坐标取得使${\partial^\mu\bar h_{\mu\nu}=0}$对${\nu=0,1,2,3}$都成立，就说$h_{\mu\nu}$处在引力的:term[洛伦茨规范]{id="physics.general-relativity.lorenz-gauge-gravity"}（Lorenz gauge）下。

读法：这是给坐标提的四个要求，不是给时空提的。

反例：火箭的那套坐标就不合要求。那里${h=h_{00}}$，所以${\bar h_{11}=\frac12h_{00}=\frac{\alpha x}{c^2}}$，${\partial^1\bar h_{11}=-\frac\alpha{c^2}}$，不是零。换成惯性系的坐标，$h_{\mu\nu}$全是零，就合要求了。

::anchor{id="thm-lorenz-reachable"}
**定理（洛伦茨规范选得到）**　设${g_{\mu\nu}=\eta_{\mu\nu}+h_{\mu\nu}}$，${|h_{\mu\nu}|\ll1}$，$h_{\mu\nu}$光滑。作引力的:term[规范变换]{id="physics.general-relativity.gravity-gauge-transformation"}，$\xi_\nu$取方程${\Box\xi_\nu=\partial^\mu\bar h_{\mu\nu}}$的解，并且小到合乎规范变换的条件。则新的$h'_{\mu\nu}$处在洛伦茨规范下。

:::proof
**证明思路**：把规范变换的式子代进迹反转，

$$
\bar h'_{\mu\nu}=\bar h_{\mu\nu}-\partial_\mu\xi_\nu-\partial_\nu\xi_\mu+\eta_{\mu\nu}\,\partial^\lambda\xi_\lambda .
$$

两边求$\partial^\mu$。末两项给出的正好抵消，剩下${\partial^\mu\bar h'_{\mu\nu}=\partial^\mu\bar h_{\mu\nu}-\Box\xi_\nu}$。所以取${\Box\xi_\nu=\partial^\mu\bar h_{\mu\nu}}$就行。
:::

右边是给定的函数，这是带源的波动方程，$\nu$取四个值，各有一条。它总有解。这是定理，这里不证，解的样子见电磁学的[推迟势](lesson:physics.electromagnetism.retarded-potentials#thm-retarded-potentials)。

有解，不等于有足够小的解。设$h_{\mu\nu}$在长度$\ell$上才显出变化。这块时空的长宽，和所看的时间里光走的路，都不比$\ell$大出许多时，取得到够小的解。这时$\partial\xi$最多和$h_{\mu\nu}$差不多大，这一点也不在这里证。

解不止一个。再添上任何满足${\Box\xi_\nu=0}$、同样够小的$\xi_\nu$，洛伦茨规范照样成立。这点剩下的自由，到[引力波](lesson:physics.general-relativity.gravitational-waves)里还有用处。

旁白：电磁学里有同名的:term[洛伦茨规范]{id="physics.electromagnetism.lorenz-gauge"}，用处也一样，让几条搅在一起的方程各自分开。

### 线性化的场方程

::anchor{id="thm-linearized-equation"}
**定理（线性化的场方程）**　设${g_{\mu\nu}=\eta_{\mu\nu}+h_{\mu\nu}}$，${|h_{\mu\nu}|\ll1}$，$h_{\mu\nu}$处在引力的:term[洛伦茨规范]{id="physics.general-relativity.lorenz-gauge-gravity"}下，$T_{\mu\nu}$是全部物质和光的能量-动量张量，${\Lambda=0}$。则:term[爱因斯坦场方程]{id="physics.general-relativity.einstein-field-equations"}只留一次项，就是${\Box\bar h_{\mu\nu}=-\frac{16\pi G}{c^4}\,T_{\mu\nu}}$，${\Box=\frac1{c^2}\frac{\partial^2}{\partial t^2}-\nabla^2}$。这时必有${\partial^\mu T_{\mu\nu}=0}$。

:::proof
**证明思路**：洛伦茨规范下，$G_{\mu\nu}$只剩头一项，${-\frac12\Box\bar h_{\mu\nu}=\frac{8\pi G}{c^4}T_{\mu\nu}}$，乘以$-2$。

两边再求$\partial^\mu$。$\Box$和$\partial^\mu$可以交换，左边是${\Box\,\partial^\mu\bar h_{\mu\nu}=0}$，所以右边也是零。$G_{\mu\nu}$的完整推导见第 5 题。
:::

读法：十个分量，十条互不相干的波动方程。每一条的源，就是能量-动量张量里对应的那一个分量。

真空（vacuum）里${T_{\mu\nu}=0}$，方程成了${\Box\bar h_{\mu\nu}=0}$。它是:term[真空场方程]{id="physics.general-relativity.vacuum-field-equations"}（vacuum field equations）${R_{\mu\nu}=0}$的一次项，见[真空场方程的条件](lesson:physics.general-relativity.einstein-field-equations#def-vacuum-equations)。从一处传开的[球面波](lesson:physics.oscillations-waves.waves-in-3d#thm-spherical-wave)（spherical wave）就是它的解，速度是$c$。

反过来也对：解出十条波动方程，再核对解满足${\partial^\mu\bar h_{\mu\nu}=0}$，它就是线性化的场方程的解。这一步核对不能省。

$h_{\mu\nu}$里有一部分只是坐标，传的会不会也只是坐标？看黎曼张量就清楚了。它由$h_{\mu\nu}$的二阶偏导数拼成，真空里也满足${\Box R_{\rho\sigma\mu\nu}=0}$，见第 5 题。:term[规范变换]{id="physics.general-relativity.gravity-gauge-transformation"}又不改它，所以时空的弯，确实以$c$传开。

[牛顿极限](lesson:physics.general-relativity.newtonian-limit)第 7 题留下一个问题：太阳那边有了变动，地球什么时候知道？现在有答案了。日地之间光要走约$500$秒，八分钟多一点。在这以前，地球附近的时空和没有这个变动时一样。

这要用到带源的波动方程的一条性质。设源在有限的区域里，又没有从远处射来的波。这时可以取这样的解：一处此刻的$\bar h_{\mu\nu}$，由各处的源在光走过来所需的时间以前的样子定。这是定理，这里不证，见电磁学的[推迟势](lesson:physics.electromagnetism.retarded-potentials#thm-retarded-potentials)，那里的源是电荷和电流。

:term[牛顿极限]{id="physics.general-relativity.newtonian-limit"}（Newtonian limit）里看不见延迟，是因为场变得慢时，$\Box$里对时间的一项被丢掉了。

那道题里说「太阳忽然被推开」，还不能照字面放进这个方程。${\partial^\mu T_{\mu\nu}=0}$说，能量和动量不会凭空出现。太阳得到了动量，就有别的东西失去动量。

推它的火箭、喷出的气体，都要写进$T_{\mu\nu}$。只让太阳自己跳一下，方程就没有解。

### 静止的弱源

太阳、地球几乎是静止的，场也不随时间变。这时${\Box=-\nabla^2}$，十条方程都成了:term[泊松方程]{id="math.pde.poisson-equation"}（Poisson's equation）。

::anchor{id="thm-weak-static-metric"}
**定理（静止弱源的:term[度规]{id="physics.general-relativity.spacetime-metric"}）**　设物质静止，密度$\rho$连续，${T_{00}\approx\rho c^2}$，各个应力都远小于$\rho c^2$。$\Phi$满足${\nabla^2\Phi=4\pi G\rho}$，在远处趋于零。又设${g_{\mu\nu}=\eta_{\mu\nu}+h_{\mu\nu}}$，$h_{\mu\nu}$处在引力的:term[洛伦茨规范]{id="physics.general-relativity.lorenz-gauge-gravity"}下，不随时间变，远处趋于零。则只算到一次项，${\dd s^2\approx\bigl(1+\frac{2\Phi}{c^2}\bigr)c^2\,\dd t^2-\bigl(1-\frac{2\Phi}{c^2}\bigr)(\dd x^2+\dd y^2+\dd z^2)}$，也就是${h_{00}=\frac{2\Phi}{c^2}}$，${h_{0i}=0}$，${h_{ij}=h_{00}\,\delta_{ij}}$。

:::proof
**证明**：源只有$T_{00}$一个分量。${\mu=\nu=0}$的一条是

$$
\nabla^2\bar h_{00}=\frac{16\pi G}{c^4}\,\rho c^2=\frac4{c^2}\cdot4\pi G\rho=\frac4{c^2}\,\nabla^2\Phi .
$$

其余的是${\nabla^2\bar h_{\mu\nu}=0}$。远处趋于零的解只有一个，理由见[爱因斯坦场方程](lesson:physics.general-relativity.einstein-field-equations#thm-field-newtonian)。所以${\bar h_{00}=\frac{4\Phi}{c^2}}$，其余全是零。

再换回来。${\bar h=\eta^{\mu\nu}\bar h_{\mu\nu}=\frac{4\Phi}{c^2}}$，

$$
h_{00}=\frac{4\Phi}{c^2}-\frac12\cdot\frac{4\Phi}{c^2}=\frac{2\Phi}{c^2},\qquad
h_{ij}=0-\tfrac12(-\delta_{ij})\,\frac{4\Phi}{c^2}=\frac{2\Phi}{c^2}\,\delta_{ij} .
$$

最后核对规范。${\nu=0}$时，$\partial^0\bar h_{00}$对时间求导，是零。别的$\nu$只碰到为零的分量。
:::

读法：物质把钟拖慢多少，就把尺子量到的长度撑大多少，两半一样大。$\Phi$是负的，所以空间那个系数比$1$大。坐标相差同样的$\dd x$，靠近天体处铺的尺要多一些。

真的星体要撑住自己的重量，里面总有压强。只靠自己的引力聚成一团时，压强和$\rho c^2$的比约是$\frac{|\Phi|}{c^2}$。它给$h_{\mu\nu}$添上的一份就是二次的，丢掉不算错。

$h_{00}$和:term[牛顿极限]{id="physics.general-relativity.newtonian-limit"}那一节由落体读出的一样。新的是$h_{ij}$，前面几节一直空着。

[场方程的牛顿极限](lesson:physics.general-relativity.einstein-field-equations#thm-field-newtonian)曾把「$h_{ij}$和它的头两阶导数都不比$h_{00}$的大出许多」当作条件。现在算出来，它们一样大，条件确实满足。

空间那一半还可以另外核一遍。把里奇张量的式子再缩并一次，得标量曲率（scalar curvature）${R\approx\partial^\rho\partial^\sigma h_{\rho\sigma}-\Box h}$。推它时没有用到一共有几维，也没有用到哪几维带负号。

空间的正定度量是${(1+\psi)\,\delta_{ij}}$，${\psi=-\frac{2\Phi}{c^2}}$。把$\eta$换成$\delta_{ij}$。$\Box$跟着换成$\nabla^2$。这三维空间的标量曲率是

$$
R^{(3)}\approx\partial_i\partial_j(\psi\,\delta_{ij})-\nabla^2(3\psi)=-2\,\nabla^2\psi=\frac4{c^2}\,\nabla^2\Phi=\frac{16\pi G\rho}{c^2} ,
$$

正是[能量密度和空间的弯曲](lesson:physics.general-relativity.einstein-field-equations#thm-space-curvature)说的。

边界情况：

- 空间那一半长什么样，随坐标变。「两半一样大」说的是这套坐标。换一种标法，沿半径和横着的系数就不同了，见第 3 题。
- 应力和能量密度一样大的源，例如光，不能套这个式子，见例 2。

### 源在动

$h_{0i}$要靠运动的物质。慢慢流动的物质，动量密度是$\rho v^i$，所以${T^{0i}=\rho c\,v^i}$。降一个空间指标，添一个负号，${T_{0i}=-\rho c\,v^i}$。流动是稳定的，场不随时间变，方程就是

$$
\nabla^2\bar h_{0i}=-\frac{16\pi G}{c^3}\,\rho\,v^i .
$$

流动还给$T_{ij}$添上$\rho v^iv^j$，动能也使$T_{00}$大一点。它们和$\rho c^2$相比，只有$\frac{v^2}{c^2}$那么大，这里不计。

$\eta_{0i}$是零，所以$h_{0i}$就是$\bar h_{0i}$。和${\nabla^2h_{00}=\frac{8\pi G}{c^2}\rho}$比，两者大小之比约是$\frac{2v}c$。源走得慢，这一份很小。

转动的星体就有这一份，尽管它的样子始终不变。

::anchor{id="thm-rotating-weak-source"}
**定理（转动的球外面的$h_{0\varphi}$）**　设密度均匀的球绕过球心的$z$轴匀速转动，表面的速率远小于$c$，场很弱。$J$是球里各小块对球心的[角动量](lesson:physics.newtonian-mechanics.angular-momentum#def-angular-momentum)（angular momentum）加起来的大小，沿$+z$方向，$(r,\theta,\varphi)$是球坐标，$\varphi$顺着球转的方向增加。$h_{\mu\nu}$处在引力的:term[洛伦茨规范]{id="physics.general-relativity.lorenz-gauge-gravity"}下，不随时间变，远处趋于零。则在球外，只算到一次项，${h_{0\varphi}=\frac{2GJ}{c^3r}\sin^2\theta}$。

证明见第 6 题。

读法：源里$\frac{v^2}{c^2}$那么大的修正不计时，转动不改变$h_{00}$，静止的钟照旧。转动写在时间和$\varphi$的交叉项里，由角动量定，不由质量定。

线元里就多出$2h_{0\varphi}\,c\,\dd t\,\dd\varphi$一项。在这样的星体旁边，「不转」要重新想过，见第 4 题。转得极快的:term[黑洞]{id="physics.general-relativity.black-hole"}，见[旋转黑洞](lesson:physics.general-relativity.kerr-black-holes)。

定理写的是密度均匀的球，其实密度不必处处一样。球仍整个一起转，密度只随到球心的距离变时，式子照样成立。第 6 题的推导，对密度只用到了球对称。

旁白：静止的电荷产生电场，流动的电荷还产生磁场。这里静止的物质给出$h_{00}$，流动的物质还给出$h_{0i}$。两件事很像，所以有人把后一份比作引力的「磁性」。

### 这一阶管到哪里

:term[线性化引力]{id="physics.general-relativity.linearized-gravity"}是近似，用它以前要知道它说不了什么。

第一，源不受引力影响。${\partial^\mu T_{\mu\nu}=0}$里是平常的偏导数，不是协变导数（covariant derivative）。它是平直时空里的守恒，见[能量和动量的局部守恒](lesson:physics.special-relativity.stress-energy-tensor#thm-local-conservation)。

拿一团尘埃（dust）来说，这条式子要求[每颗尘粒匀速直走](lesson:physics.special-relativity.stress-energy-tensor#thm-dust-motion)。照这一阶，两颗星互不理睬，谁也不绕谁转。要算源怎样被引力推着走，就得算到下一阶。

不算作源的东西不受这个限制。一颗探测器、一束弱光，自己的引力可以不计，就照$g_{\mu\nu}$的测地线走。

第二，静止的源旁边，慢的物体怎样落，它只管到牛顿引力。[牛顿极限](lesson:physics.general-relativity.newtonian-limit#thm-g00-potential)那一节说过，$h_{ij}$给落体的加速度添上两份小修正。现在$h_{ij}$有了，两份都算得出。拿球形天体外面的圆轨道来看，和主项相比：

- 从:term[度规]{id="physics.general-relativity.spacetime-metric"}的逆矩阵来的一份，是$-\frac{2|\Phi|}{c^2}$，使引力弱一点。
- 从运动来的一份，是$+\frac{v^2}{c^2}$，使引力强一点。

圆轨道上${v^2=|\Phi|}$，两份的符号相反，大小差一倍，合起来是$-\frac{v^2}{c^2}$。可是$h_{00}$里丢掉的二次项，也是$\bigl(\frac\Phi{c^2}\bigr)^2$的量级，给出的修正和这两份是同一个量级。只算这两份，漏掉那一份，没有用。行星轨道的这一点偏差，要等到更准的度规。

第三，光可以算。光快，$h_{00}$和$h_{ij}$的一次项对它同样要紧，都已经在手上了。下面两个例子就来用。

## 几何图像

![左、中、右三幅时空图，横轴是距离 x，竖轴是 ct，朝上。左图标着「平直，惯性系的坐标」：浅色的格子横平竖直，两个小球的路是两条竖直的强调色粗线，间隔不变。中图标着「平直，火箭的坐标」：两个小球的路和左图完全一样，仍是两条竖直的粗线；浅色的格子却变了，竖着的格线都往右上方弯，横着的格线越往上越往右上翘。右图标着「真有弯曲」：格子横平竖直，两个小球从同样远的地方出发，起初两条路平行，越往上越靠拢。三幅图下面依次写着「h = 0」「h 不为零，黎曼张量是零」「黎曼张量不是零」。](grids.svg)

粗线是两个只受引力的小球，起初相对静止。左图和中图是同一块平直的时空，小球的路一点没变，变的只是格子。$h_{\mu\nu}$说的是格子。

右图用的是跟着下落的坐标，例如在地球旁边水平隔开的两个小球。换哪套格子，都不能让两条路一直保持同样的距离。靠拢夸大了很多倍。

![上下两幅图，各有两束光。上图标着「同向」：两条水平的直线，箭头都朝右，间隔处处一样，右边写着「不靠拢」。下图标着「相向」：下面一束从左往右，进来时水平，往右走渐渐往上弯；上面一束从右往左，进来时水平，往左走渐渐往下弯。两束光都朝对方弯，右边写着「互相靠拢」。](beams.svg)

两种情形差在哪里，见例 2。下图的弯曲夸大得极厉害。

## 例题

### 例 1　太阳旁边的光慢了多少

太阳表面的${\frac\Phi{c^2}=-2.12\times10^{-6}}$。用静止弱源的:term[度规]{id="physics.general-relativity.spacetime-metric"}。

(1) 对:term[坐标时]{id="physics.general-relativity.coordinate-time"}（coordinate time）$t$来说，光走得多快？和方向有关系吗？

(2) 照玻璃的说法，$c$除以这个速度，好比:term[折射率]{id="physics.optics.refractive-index"}（refractive index）。太阳表面旁边是多少？地面的空气约是$1.00029$，两者比一比。

(3) 如果只有$h_{00}$，没有$h_{ij}$，答案差多少？

**为什么想到这么做**：真空里的光，世界线上${\dd s^2=0}$。它把$\dd t$和空间坐标的变化连在一起，两者相除就是坐标速度。$h_{ij}$正好刚刚算出来。

**推导**：(1) 记${\dd l^2=\dd x^2+\dd y^2+\dd z^2}$，它是坐标的差，不是尺的读数。${\dd s^2=0}$给出

$$
\dv lt=c\,\sqrt{\frac{1+2\Phi/c^2}{1-2\Phi/c^2}}\approx c\Bigl(1+\frac{2\Phi}{c^2}\Bigr) .
$$

空间那一半对三个方向一视同仁，所以它和方向无关。

(2) 折射率约是${1-\frac{2\Phi}{c^2}}$，比$1$大$4.24\times10^{-6}$。空气比$1$大$2.9\times10^{-4}$。前者约是后者的$1.5\%$。

(3) 去掉$h_{ij}$，分母成了$1$，速度约是${c\bigl(1+\frac\Phi{c^2}\bigr)}$。折射率只比$1$大$2.12\times10^{-6}$，正好少了一半。

所以太阳像裹着一层极稀的玻璃，稀到只抵得上抽掉了九成八还多的空气。它有两份，一份是钟慢，一份是空间撑大，一样大。只记得前一份，就会少算一半。

这个速度是坐标的变化率。在当地用钟和尺量，光速仍是$c$，两句话怎样并存，见[度规与弯曲时空](lesson:physics.general-relativity.spacetime-metric)第 8 题。光从疏密不匀的介质里穿过会拐弯，这里拐多少，留给[光线偏折](lesson:physics.general-relativity.light-deflection)。

### 例 2　两束光会不会互相吸引

一束又细又长的光朝$+z$射，稳定不变，能量密度是$\varepsilon$。看它的中段，离两端很远。旁边有另一束很弱的光，和它平行。旁边还有一块起初静止的石头。

(1) 光束产生的$h_{\mu\nu}$是什么样子？

(2) 旁边那束光朝$+z$走，受到多大的影响？朝$-z$走呢？

(3) 石头呢？把光束换成能量密度也是$\varepsilon$的静止尘埃，三个答案各是多少？

**为什么想到这么做**：光的能量、动量、应力一样大，不能只看$T_{00}$。先写全$T_{\mu\nu}$，由线性化的:term[场方程]{id="physics.general-relativity.einstein-field-equations"}得出$h_{\mu\nu}$，再用测地线方程看旁边的东西往哪边偏。

**推导**：(1) 光束的能流密度是$c\varepsilon$，沿$z$的应力也是$\varepsilon$。所以${T^{00}=T^{03}=T^{33}=\varepsilon}$。降指标，

$$
T_{00}=T_{33}=\varepsilon,\qquad T_{03}=T_{30}=-\varepsilon ,
$$

其余是零。迹是${T_{00}-T_{33}=0}$，所以$h_{\mu\nu}$和$\bar h_{\mu\nu}$相同。

设$\Psi$是能量密度同为$\varepsilon$的静止尘埃的:term[引力势]{id="physics.general-relativity.gravitational-potential"}，${\nabla^2\Psi=\frac{4\pi G\varepsilon}{c^2}}$。照静止弱源那样解，

$$
h_{00}=h_{33}=\frac{4\Psi}{c^2},\qquad h_{03}=-\frac{4\Psi}{c^2} .
$$

有一处和那条定理不同。中段像一条无限长的线，$\Psi$在远处不趋于零。改成要求它的变化率在远处趋于零，$\Psi$就只差一个常数没有定。下面用到的只是横向的变化率，常数不要紧。

再核对规范。不为零的分量只带$0$和$3$两个指标，中段的场又不随这两个指标对应的坐标变，所以${\partial^\mu\bar h_{\mu\nu}=0}$。

(2) 用$k^\mu$标出旁边那束光的方向。同向是${(1,0,0,1)}$，反向是${(1,0,0,-1)}$。中段的场不随$t$和$z$变。由测地线方程，它往旁边偏的加速度是

$$
\dv{^2x^i}{t^2}\approx-c^2\,\Gamma^i_{\mu\nu}k^\mu k^\nu=-\frac{c^2}2\,\partial_i\bigl(h_{\mu\nu}k^\mu k^\nu\bigr),\qquad i=1,2 .
$$

对光，${\eta_{\mu\nu}k^\mu k^\nu=0}$，迹的一份不起作用。所以括号里的数正比于$T_{\mu\nu}k^\mu k^\nu$。同向时

$$
T_{\mu\nu}k^\mu k^\nu=T_{00}+2T_{03}+T_{33}=\varepsilon-2\varepsilon+\varepsilon=0 .
$$

反向时$T_{03}$前面变号，得${\varepsilon+2\varepsilon+\varepsilon=4\varepsilon}$，加速度是$-8\,\partial_i\Psi$。

(3) 静止的石头只看$h_{00}$，加速度是${-\frac{c^2}2\partial_ih_{00}=-2\,\partial_i\Psi}$。

换成静止的尘埃，${h_{00}=h_{33}=\frac{2\Psi}{c^2}}$，${h_{03}=0}$。石头得$-\partial_i\Psi$。旁边的光不论朝哪头走，都有${T_{\mu\nu}k^\mu k^\nu=\varepsilon}$，得$-2\,\partial_i\Psi$。列成表，都以尘埃给石头的为$1$：

| 产生引力的 | 同向的光 | 反向的光 | 静止的石头 |
| --- | --- | --- | --- |
| 光束 | $0$ | $8$ | $2$ |
| 静止的尘埃 | $2$ | $2$ | $1$ |

所以开头的答案是：同向的两束光，谁也不拉谁。相向的两束会靠拢。把其中一束换成同样能量的静止尘埃，另一束只偏原来的四分之一。

石头那一格的$2$，和[爱因斯坦场方程](lesson:physics.general-relativity.einstein-field-equations)例 1 的「两倍」是同一回事。1931 年，托尔曼（Richard Tolman）和两位同事用线性化的场方程算过光束的引力。静止的物体受两倍，同向的光不受影响，这两条他们都得到了。

真要量是没有指望的。设一束$10^{16}$瓦的激光一直亮着，对面$1$毫米外射来的光，横向加速度只有$4\times10^{-16}\ \mathrm{m/s^2}$。真的光束还会自己慢慢散开，散开的比这点靠拢大得多。

## 常见误区

- 「取:term[洛伦茨规范]{id="physics.general-relativity.lorenz-gauge-gravity"}，又多做了一次近似。」它只是挑坐标。近似只做了一次，就是丢掉$h_{\mu\nu}$的二次项。同一个弱场，用别的坐标去算，钟和尺的读数、黎曼张量，算到一次项都相同。
- 「同向的两束光不互相吸引，说明光不产生引力。」光束旁边的石头照样被拉过去，迎面来的光也被拉过去。同向的光不偏，是能量、动量、应力的几份恰好抵消，不是没有源。
- 「弱场就是牛顿引力，只要一个$\Phi$就够了。」源静止、应力小的时候，十个分量确实都由$\Phi$定。可是光束要靠$T_{03}$和$T_{33}$，转动的星体要靠$T_{0i}$。这些源的场也很弱，单凭密度却算不出来。
