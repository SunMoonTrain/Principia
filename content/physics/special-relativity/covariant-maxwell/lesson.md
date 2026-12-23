---
id: physics.special-relativity.covariant-maxwell
title: |
  麦克斯韦方程组的协变形式
goal: |
  会用电磁场张量和四维电流把麦克斯韦方程组写成协变形式。
prerequisites: [physics.special-relativity.field-tensor]
minutes: 59
summary: |
  麦克斯韦方程组写成$\partial_\mu F^{\mu\nu}=\mu_0J^\nu$等张量方程，在各惯性系里形式相同。
status: reviewed
---

## 这一节要回答的问题

一根铜线通着 10 安的电流。里面的正离子和电子一样多，铜线一点也不带电。有人骑着车，沿着它往前跑。照相对论，在他看来，这根铜线带了电。

谁也没有碰过铜线，电荷也没有凭空多出来。电是从哪里来的？

两个人看到的电荷、电流、电场、磁场都不一样。那么麦克斯韦方程组（Maxwell's equations），在两个人那里都成立吗？

## 讲解

### 四维电流

::anchor{id="def-four-current"}
电荷密度（charge density）$\rho$和电流密度（current density）$\vb J$合成的$J^\mu=(c\rho,\vb J)$，叫作:term[四维电流]{id="physics.special-relativity.four-current"}（four-current）。

读法：电荷有多密，和电荷流得多急，排成一行。

为什么这样定义：$c\rho$和$\vb J$单位相同，正像:term[四维动量]{id="physics.special-relativity.four-momentum"}（four-momentum）里能量要除以$c$，单位才和动量相同。

电荷守恒的[连续性方程](lesson:physics.electromagnetism.current-density)（continuity equation）是${\pdv\rho t+\divg\vb J=0}$。用四维电流写，它就是${\partial_\mu J^\mu=0}$，和[粒子数守恒](lesson:physics.special-relativity.stress-energy-tensor#thm-number-conservation)${\partial_\mu N^\mu=0}$一模一样。

边界情况：电荷密度不是:term[洛伦兹标量]{id="physics.special-relativity.lorentz-scalar"}（Lorentz scalar）。它是四维电流的时间分量除以$c$，换:term[惯性系]{id="physics.special-relativity.inertial-frame"}（inertial frame）时会变。不变的是电荷本身。

::anchor{id="thm-four-current"}
定理（四维电流的变换）：电荷在各惯性系里相同时，$J^\mu$是:term[四维矢量]{id="physics.special-relativity.four-vector"}（four-vector）。所以电荷守恒$\partial_\mu J^\mu=0$在一个惯性系里成立，就在所有惯性系里成立。

读法：换一个惯性系，电荷密度和电流会互相掺进对方，掺法和时间、坐标一样。

:::proof
**证明**：先看一种以速度$\vb u$运动的电荷。在和它一起运动的惯性系里，电荷密度是$\rho_0$。道理和[四维粒子流](lesson:physics.special-relativity.stress-energy-tensor#thm-number-flux)一样：电荷不变，体积沿运动方向按:term[长度收缩]{id="physics.special-relativity.length-contraction"}（length contraction）缩成原来的$\frac1{\gamma_u}$。

所以${\rho=\gamma_u\rho_0}$，电流密度是$\rho\vb u$，于是${J^\mu=\rho_0U^\mu}$。$\rho_0$是洛伦兹标量，$U^\mu$是:term[四维速度]{id="physics.special-relativity.four-velocity"}（four-velocity），所以$J^\mu$是四维矢量。

一般的电流由几种这样的电荷组成，例如导线里的正离子和电子。四维电流是各部分之和，四维矢量相加仍是四维矢量。

$\partial_\mu J^\mu$由:term[四维梯度]{id="physics.special-relativity.four-gradient"}（four-gradient）和四维矢量配成，是洛伦兹标量。它在一个惯性系里为零，在所有惯性系里就都为零。
:::

### 有源的方程

::anchor{id="thm-inhomogeneous"}
定理（有源的两个方程）：$\partial_\mu F^{\mu\nu}=\mu_0J^\nu$的$\nu=0$分量是高斯定律（Gauss's law）$\divg\vb E=\frac\rho{\varepsilon_0}$，$\nu=1,2,3$分量是安培-麦克斯韦定律（Ampère–Maxwell law）$\curl\vb B=\mu_0\vb J+\mu_0\varepsilon_0\pdv{\vb E}t$。

读法：电荷产生电场，电流产生磁场，原来是两条定律，现在是一条。

:::proof
**证明**：:term[电磁场张量]{id="physics.special-relativity.field-tensor"}（electromagnetic field tensor）的分量是${F^{i0}=-F^{0i}=\frac{E_i}c}$（${E_1=E_x}$等），和

$$
F^{21}=B_z,\qquad F^{13}=B_y,\qquad F^{32}=B_x .
$$

先看${\nu=0}$。左边是${\partial_\mu F^{\mu0}=\partial_iF^{i0}=\frac1c\divg\vb E}$，右边是$\mu_0c\rho$。用${\mu_0\varepsilon_0=\frac1{c^2}}$，得${\divg\vb E=\frac\rho{\varepsilon_0}}$。

再看${\nu=1}$。左边是

$$
\partial_0F^{01}+\partial_2F^{21}+\partial_3F^{31}=-\frac1{c^2}\pdv{E_x}t+\pdv{B_z}y-\pdv{B_y}z .
$$

令它等于$\mu_0J_x$，就是

$$
(\curl\vb B)_x=\mu_0J_x+\frac1{c^2}\pdv{E_x}t .
$$

${\nu=2,3}$同理。
:::

### 无源的方程

::anchor{id="thm-homogeneous"}
定理（无源的两个方程）：$\partial_\lambda F_{\mu\nu}+\partial_\mu F_{\nu\lambda}+\partial_\nu F_{\lambda\mu}=0$只给出四个不同的方程。${(\lambda,\mu,\nu)=(1,2,3)}$是$\divg\vb B=0$，$(0,1,2)$、$(0,2,3)$、$(0,3,1)$是法拉第定律（Faraday's law）${\curl\vb E=-\pdv{\vb B}t}$的三个分量。有:term[四维势]{id="physics.special-relativity.four-potential"}（four-potential），并且势的二阶偏导数连续时，它自动成立。

读法：这两条定律里没有电荷和电流，说的是电场和磁场彼此必须怎样配合。

:::proof
**证明**：交换三个指标中的两个。因为${F_{\mu\nu}=-F_{\nu\mu}}$，左边整个变号。所以有两个指标相同时，它自动为零。三个指标互不相同的，不计次序，只有${\binom43=4}$组。

降指标后，${F_{0i}=\frac{E_i}c}$，另外三个是

$$
F_{12}=-B_z,\qquad F_{23}=-B_x,\qquad F_{31}=-B_y .
$$

$(1,2,3)$这一组是

$$
\partial_1F_{23}+\partial_2F_{31}+\partial_3F_{12}=-\divg\vb B .
$$

$(0,1,2)$这一组是

$$
\partial_0F_{12}+\partial_1F_{20}+\partial_2F_{01}=-\frac1c\Bigl(\pdv{B_z}t+\pdv{E_y}x-\pdv{E_x}y\Bigr) .
$$

令它为零，就是${(\curl\vb E)_z=-\pdv{B_z}t}$。另两组同理。

有四维势时，${F_{\mu\nu}=\partial_\mu A_\nu-\partial_\nu A_\mu}$。代入左边是六项。势的二阶偏导数连续，混合偏导数可以交换次序，六项两两抵消。
:::

反过来，在全空间里，由这两个方程可以求出势，见[电磁势与规范变换](lesson:physics.electromagnetism.gauge-potentials#def-em-potentials)。只管一小块地方时也行。所以无源的方程说的，正是「场由四维势给出」。

### 协变形式

::anchor{id="def-lorentz-covariance"}
两边换:term[惯性系]{id="physics.special-relativity.inertial-frame"}时按同样的方式变换的方程，例如两边都是:term[四维矢量]{id="physics.special-relativity.four-vector"}、或都是同一种:term[四维张量]{id="physics.special-relativity.four-tensor"}（four-tensor）的方程，叫作:term[洛伦兹协变]{id="physics.special-relativity.lorentz-covariance"}（Lorentz covariant）的。这样的方程在一个惯性系里成立，就在所有惯性系里以同样的形式成立。

读法：换一个人来看，等式两边一起变，变得一样，等号还在。

为什么这样定义：:term[相对性原理]{id="physics.special-relativity.principle-of-relativity"}（principle of relativity）要求物理定律在所有惯性系里形式相同。把定律写成洛伦兹协变的方程，这一点就自动满足，用不着逐个惯性系去验证。${\partial_\mu J^\mu=0}$、${\partial_\mu T^{\mu\nu}=0}$都是这样的方程。

边界情况：

- 协变不等于不变。方程两边的分量换惯性系时一般都会变，只是变得一样。
- 「下标分量也叫协变分量」里的「协变」是另一件事，指下标分量的变换方式。

::anchor{id="thm-maxwell-covariant"}
定理（麦克斯韦方程组是洛伦兹协变的）：设$F^{\mu\nu}$按四维张量、$J^\mu$按四维矢量变换。如果$\partial_\mu F^{\mu\nu}=\mu_0J^\nu$和无源的两个方程在一个惯性系里成立，那么它们在所有惯性系里都成立。

读法：开头那两个人，看到的场和电荷各不相同，用的却是同一组方程，谁也不必改。

:::proof
**证明**：先看有源的方程。由:term[四维梯度]{id="physics.special-relativity.four-gradient"}的变换，

$$
\begin{aligned}
\partial'_\mu F'^{\mu\nu}&=(\Lambda^{-1})^\lambda{}_\mu\Lambda^\mu{}_\kappa\Lambda^\nu{}_\sigma\,\partial_\lambda F^{\kappa\sigma}=\Lambda^\nu{}_\sigma\,\partial_\kappa F^{\kappa\sigma}\\
&=\mu_0\Lambda^\nu{}_\sigma J^\sigma=\mu_0J'^\nu .
\end{aligned}
$$

再看无源的方程。方程是逐点成立的，只要看每一点附近的一小块。在原来的惯性系里，它们保证那里有:term[四维势]{id="physics.special-relativity.four-potential"}，

$$
F^{\mu\nu}=\partial^\mu A^\nu-\partial^\nu A^\mu .
$$

令${A'=\Lambda A}$。升了指标的$\partial^\mu$和上标分量一样按$\Lambda$变换，所以

$$
\partial'^\mu A'^\nu-\partial'^\nu A'^\mu=\Lambda^\mu{}_\lambda\Lambda^\nu{}_\kappa F^{\lambda\kappa}=F'^{\mu\nu} .
$$

新惯性系里，$F'$也由四维势给出，无源的方程自动成立。
:::

协变的写法还直接给出电荷守恒。$\partial_\nu\partial_\mu$对两个指标对称，$F^{\mu\nu}$反对称，所以${\partial_\nu\partial_\mu F^{\mu\nu}=0}$。于是${\partial_\nu J^\nu=0}$。

这要靠安培-麦克斯韦定律里的位移电流（displacement current）项。去掉它，就得不到这个结论，见[位移电流与麦克斯韦方程组](lesson:physics.electromagnetism.maxwell-equations)。

1905 年，爱因斯坦（Albert Einstein）在《论动体的电动力学》第 9 节，把运流电流（convection current）也考虑进去。他得到电荷密度的变换：

$$
\rho'=\gamma\Bigl(1-\frac{u_xv}{c^2}\Bigr)\rho ,
$$

$u_x$是电荷速度的$x$分量。这正是${J'^0=\gamma\bigl(J^0-\frac vcJ^1\bigr)}$。他还指出，设带电体的电荷，在随它运动的坐标系里不随时间变。那么在「静止」的惯性系里看，也不随时间变。

1908 年，闵可夫斯基（Hermann Minkowski）把整个方程组写成了四维的形式。他取光速为 1，把第四个坐标取成虚数$it$。现在多用实坐标加度规（metric）。

### 四维势的方程

::anchor{id="def-dalembertian"}
算符$\Box=\partial_\mu\partial^\mu=\frac1{c^2}\frac{\partial^2}{\partial t^2}-\nabla^2$叫作达朗贝尔算符（d'Alembert operator）。它由:term[四维梯度]{id="physics.special-relativity.four-gradient"}一上一下配对得到，换:term[惯性系]{id="physics.special-relativity.inertial-frame"}时不变。

读法：对时间求两次导，减去对空间求两次导，单位用$c$配平。

为什么这样定义：${\Box f=0}$就是以速度$c$传播的:term[波动方程]{id="math.pde.wave-equation"}（wave equation）。它在每个惯性系里形式相同，正好和光速在每个惯性系里都是$c$相符。

边界情况：不随时间变的量，$\Box$就是$-\nabla^2$。例如静电势满足${-\nabla^2\phi=\frac\rho{\varepsilon_0}}$。

::anchor{id="thm-potential-equation"}
定理（:term[四维势]{id="physics.special-relativity.four-potential"}的方程）：用四维势表示，有源的方程是$\Box A^\nu-\partial^\nu(\partial_\mu A^\mu)=\mu_0J^\nu$。在洛伦茨规范（Lorenz gauge）$\partial_\mu A^\mu=0$下，就是$\Box A^\nu=\mu_0J^\nu$。

读法：规范挑得好，四维势的每个分量各由自己的源产生，四条方程长得一模一样。

:::proof
**证明**：把${F^{\mu\nu}=\partial^\mu A^\nu-\partial^\nu A^\mu}$代进去，第二项交换求导次序，

$$
\partial_\mu F^{\mu\nu}=\partial_\mu\partial^\mu A^\nu-\partial^\nu\partial_\mu A^\mu .
$$

洛伦茨规范下，第二项为零。
:::

${\nu=0}$分量是${\Box\phi=\frac\rho{\varepsilon_0}}$，空间分量是${\Box\vb A=\mu_0\vb J}$。它们正是[洛伦茨规范](lesson:physics.electromagnetism.gauge-potentials#def-lorenz-gauge)下的那两个方程，现在合成了一个。

四维势按:term[四维矢量]{id="physics.special-relativity.four-vector"}变换时，$\partial_\mu A^\mu$是:term[洛伦兹标量]{id="physics.special-relativity.lorentz-scalar"}。所以洛伦茨规范在一个惯性系里成立，在所有惯性系里都成立。

这就有了一个求势的办法。在电荷静止的惯性系里求出四维势，再按四维矢量变换过去。它在新惯性系里满足同样的方程和规范条件，给出的场张量就是变换过去的$F'$（例 2）。

### 力的密度

::anchor{id="thm-force-density"}
定理（洛伦兹力密度）：$f^\nu=F^{\nu\lambda}J_\lambda$的空间分量是单位体积受的力$\rho\vb E+\vb J\times\vb B$，时间分量是$\frac1c\vb J\cdot\vb E$，即单位体积里电场做功的功率除以$c$。对粒子数守恒、只受电磁力的带电:term[尘埃]{id="physics.special-relativity.dust"}（dust），$\partial_\mu T^{\mu\nu}=f^\nu$，$T^{\mu\nu}$是尘埃的:term[能量-动量张量]{id="physics.special-relativity.stress-energy-tensor"}（stress–energy tensor）。

读法：场推着电荷走，也对它做功。推力和功率合在一起，正好四个分量，尘埃的能量和动量就按它增加。

:::proof
**证明**：空间分量是

$$
F^{i\lambda}J_\lambda=F^{i0}J_0+F^{ij}J_j=\frac{E_i}c\cdot c\rho-F^{ij}J^j .
$$

$-F^{ij}J^j$正是$(\vb J\times\vb B)_i$。例如${i=1}$时，它是${-F^{12}J^2-F^{13}J^3=B_zJ_y-B_yJ_z}$。时间分量是

$$
F^{0j}J_j=\Bigl(-\frac{E_j}c\Bigr)(-J^j)=\frac1c\vb J\cdot\vb E .
$$

再看尘埃。每个粒子的质量是$m$，电荷是$q$，满足${m\dv{U^\nu}\tau=qF^{\nu\lambda}U_\lambda}$。粒子数守恒时，照[尘埃的运动](lesson:physics.special-relativity.stress-energy-tensor#thm-dust-motion)那里的算法，

$$
\partial_\mu T^{\mu\nu}=mn_0U^\mu\partial_\mu U^\nu=n_0m\dv{U^\nu}\tau=qn_0F^{\nu\lambda}U_\lambda .
$$

这里${J^\mu=qn_0U^\mu}$，所以右边就是$F^{\nu\lambda}J_\lambda$。
:::

所以单看尘埃，能量和动量不再守恒，电磁场在推它，也在对它做功。要总量守恒，就得把场自己的能量和动量也算进去，见第 8 题。

## 几何图像

![通有电流的导线在两个惯性系里：实验室里正离子和电子一样密，导线不带电；在跟着电荷 q 运动的惯性系里正离子更密，导线带正电](current-wire.svg)

上面是实验室。正离子不动，电子以$0.6c$向右运动，两者一样密，导线不带电。正电荷$q$也以$0.6c$向右运动，导线对它的作用是磁力。

下面是跟着$q$运动的:term[惯性系]{id="physics.special-relativity.inertial-frame"}。电子不动，正离子以$0.6c$向左运动。按:term[长度收缩]{id="physics.special-relativity.length-contraction"}，两种间距这样变：

- 正离子的间距，缩成实验室里的$0.8$倍。
- 电子不再运动，间距是它们自己静止时的间距，是实验室里的$1.25$倍。

于是导线带正电，对静止的$q$的作用是电力。为了看得清，图里的速度取得很大。实际导线里，电子的漂移速度只有每秒零点几毫米。

## 例题

### 例 1　载流导线在另一个惯性系里带电

开头那根铜线很长，在实验室里不带电，通有沿$+x$方向的电流${I=10\,\mathrm A}$。先设想一个跑得极快的人，他的:term[惯性系]{id="physics.special-relativity.inertial-frame"}$S'$以$0.6c$沿$+x$方向运动。在$S'$里，导线单位长度带多少电？离导线$1.0\,\mathrm{cm}$处的电场多大？

**为什么想到这么做**：把:term[四维电流]{id="physics.special-relativity.four-current"}对导线的截面积分，得到$(c\lambda,I,0,0)$，$\lambda$是单位长度的电荷。沿$x$轴推进时截面不变，所以它像$(ct,x)$那样变换。

电场有两种求法，一种由高斯定律，一种由磁场的变换。两者应当一致，正好拿来核对。

**推导**：${\gamma=1.25}$。实验室里${\lambda=0}$，所以${c\lambda'=\gamma\bigl(c\lambda-\frac vcI\bigr)}$给出

$$
\lambda'=-\gamma\frac{vI}{c^2}=-\frac{1.25\times0.6\times10}{2.998\times10^8}\,\mathrm{C/m}\approx-2.50\times10^{-8}\,\mathrm{C/m} .
$$

导线带负电。由高斯定律，$1.0\,\mathrm{cm}$处

$$
E'=\frac{|\lambda'|}{2\pi\varepsilon_0r}\approx\frac{2.50\times10^{-8}}{2\pi\times8.854\times10^{-12}\times0.010}\,\mathrm{V/m}\approx4.50\times10^4\,\mathrm{V/m} .
$$

核对：实验室里，那里的磁场是${B=\frac{\mu_0I}{2\pi r}=2.0\times10^{-4}\,\mathrm T}$。由场的变换，

$$
E'_\perp=\gamma vB\approx1.25\times0.6\times2.998\times10^8\times2.0\times10^{-4}\,\mathrm{V/m}\approx4.50\times10^4\,\mathrm{V/m} ,
$$

和上面一致。

现在看骑车的人。设他也沿$+x$方向，每秒跑$10\,\mathrm m$，${\gamma\approx1}$，

$$
\lambda'\approx-\frac{vI}{c^2}\approx-1.1\times10^{-15}\,\mathrm{C/m} .
$$

每米只多出约七千个电子的电荷。而截面$1\,\mathrm{mm^2}$的铜线，一米里能跑动的电子就有$10^{22}$个以上。所以谁也察觉不到。

电荷是从哪里来的？两个人说的「同一时刻」不一样，数同一根线里的正离子和电子，数出来的密度就不一样。整个电路的总电荷仍是零，回来的那一段导线，在骑车的人看来带正电。

### 例 2　匀速运动的点电荷的四维势

电荷$q$以速度$v$沿$x$轴匀速运动。${t=0}$时它在原点。在洛伦茨规范下求它的标势和矢势。

**为什么想到这么做**：在电荷静止的:term[惯性系]{id="physics.special-relativity.inertial-frame"}$S'$里，${\phi'=\frac{q}{4\pi\varepsilon_0r'}}$，${\vb A'=0}$。它们满足四维势的方程和洛伦茨规范。

按:term[四维矢量]{id="physics.special-relativity.four-vector"}把它变换到$S$。它在那里满足同样的方程和规范条件，给出的场就是变换过去的场。

**推导**：从$S'$变到$S$用$\Lambda(-\beta)$。所以${A^0=\gamma A'^0}$，${A^1=\gamma\beta A'^0}$。写成标势和矢势，

$$
\phi=\gamma\phi',\qquad A_x=\frac{\gamma v}{c^2}\phi'=\frac v{c^2}\phi .
$$

$r'$用$S$的坐标写，是$\sqrt{\gamma^2(x-vt)^2+y^2+z^2}$，所以

$$
\phi=\frac{q}{4\pi\varepsilon_0}\frac{\gamma}{\sqrt{\gamma^2(x-vt)^2+y^2+z^2}},\qquad \vb A=\frac{\vb v}{c^2}\phi .
$$

由${\vb E=-\nabla\phi-\pdv{\vb A}t}$和${\vb B=\curl\vb A}$算出的场，就是[电磁场张量](lesson:physics.special-relativity.field-tensor)例 1 的结果。

速度低时${\gamma\approx1}$，$\phi$回到库仑势（Coulomb potential）。静止时只有标势。电荷一动，就掺出一份矢势，磁场正是从这一份来的。

## 常见误区

- 「麦克斯韦方程组要改写才能符合相对论。」它本来就是:term[洛伦兹协变]{id="physics.special-relativity.lorentz-covariance"}的，改的只是写法。当年要修改的，是伽利略变换（Galilean transformation）和牛顿力学。
- 「电荷密度是:term[洛伦兹标量]{id="physics.special-relativity.lorentz-scalar"}。」它是:term[四维电流]{id="physics.special-relativity.four-current"}的时间分量除以$c$。不变的是总电荷。
- 「不带电的导线，在任何:term[惯性系]{id="physics.special-relativity.inertial-frame"}里都不带电。」通电的中性导线，在沿着它运动的惯性系里带电（例 1）。
- 「写成${\partial_\mu F^{\mu\nu}=\mu_0J^\nu}$等两个式子，方程的内容少了。」两个式子合起来仍是 8 个分量方程。原来的四个方程，是两个标量方程、两个矢量方程，也是 8 个。
- 「洛伦茨规范只在一个惯性系里成立。」:term[四维势]{id="physics.special-relativity.four-potential"}按:term[四维矢量]{id="physics.special-relativity.four-vector"}变换时，$\partial_\mu A^\mu$是洛伦兹标量，规范条件在所有惯性系里都成立。
