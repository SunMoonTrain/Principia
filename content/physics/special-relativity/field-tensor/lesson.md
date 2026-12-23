---
id: physics.special-relativity.field-tensor
title: |
  电磁场张量
goal: |
  会用电磁场张量写出电场和磁场在洛伦兹变换下怎样变换。
prerequisites: [physics.special-relativity.stress-energy-tensor, physics.special-relativity.four-force, physics.electromagnetism.gauge-potentials]
minutes: 54
summary: |
  电场和磁场合成反对称张量$F^{\mu\nu}$，换惯性系时按$F'=\Lambda F\Lambda\T$一起变换。
status: reviewed
---

## 这一节要回答的问题

拿一块磁铁和一个线圈，让它们互相靠近，线圈里就有电流。磁铁动、线圈不动也好，线圈动、磁铁不动也好，只要相对运动一样，电流就一样。

可是当年的讲法有两套。磁铁动时，说它周围出现了电场（electric field），电场推着线圈里的电荷走。线圈动时，说那里没有电场，是磁场（magnetic field）推着运动的电荷走。

1905 年，爱因斯坦（Albert Einstein）那篇相对论论文，一开头举的就是这个例子。同一件事，线圈那里到底有没有电场？

## 讲解

### 洛伦兹力的四维写法

电荷为$q$的粒子以速度$\vb u$运动。在电场$\vb E$和磁场$\vb B$里，它受到洛伦兹力（Lorentz force）

$$
\vb F=q(\vb E+\vb u\times\vb B) .
$$

这个力改变的是[相对论动量](lesson:physics.special-relativity.four-force#def-relativistic-force)（relativistic momentum）$\gamma_um\vb u$。磁力和速度垂直，不做功，所以功率是${\vb F\cdot\vb u=q\vb E\cdot\vb u}$。

于是:term[四维力]{id="physics.special-relativity.four-force"}（four-force）是

$$
K^\mu=\gamma_u\Bigl(\frac qc\vb E\cdot\vb u,\ q(\vb E+\vb u\times\vb B)\Bigr) .
$$

再看:term[四维速度]{id="physics.special-relativity.four-velocity"}（four-velocity）${U^\mu=\gamma_u(c,\vb u)}$。四维力的每个分量，都是四维速度各分量的线性组合，系数由$\vb E$、$\vb B$决定：

$$
\begin{pmatrix}K^0\\K^1\\K^2\\K^3\end{pmatrix}=q\begin{pmatrix}0&E_x/c&E_y/c&E_z/c\\E_x/c&0&B_z&-B_y\\E_y/c&-B_z&0&B_x\\E_z/c&B_y&-B_x&0\end{pmatrix}\begin{pmatrix}U^0\\U^1\\U^2\\U^3\end{pmatrix} .
$$

把$U^\nu$换成下标分量（covariant components，也叫协变分量）$U_\nu$，空间分量变号。右边矩阵的后三列也跟着变号，得到一个反对称矩阵：

$$
F^{\mu\nu}=\begin{pmatrix}0&-E_x/c&-E_y/c&-E_z/c\\E_x/c&0&-B_z&B_y\\E_y/c&B_z&0&-B_x\\E_z/c&-B_y&B_x&0\end{pmatrix} ,\qquad K^\mu=qF^{\mu\nu}U_\nu .
$$

::anchor{id="def-field-tensor"}
由电场和磁场按$F^{10}=\frac{E_x}c$、$F^{20}=\frac{E_y}c$、$F^{30}=\frac{E_z}c$、$F^{32}=B_x$、$F^{13}=B_y$、$F^{21}=B_z$和$F^{\nu\mu}=-F^{\mu\nu}$排出的$F^{\mu\nu}$，叫作:term[电磁场张量]{id="physics.special-relativity.field-tensor"}（electromagnetic field tensor）。电荷为$q$的粒子受的四维力是$K^\mu=qF^{\mu\nu}U_\nu$。

读法：电场和磁场装进同一张表。把粒子的四维速度交给它，它就给出粒子受的力。

为什么这样定义：洛伦兹力对速度是线性的，所以四维力可以写成一个矩阵乘四维速度。用下标分量$U_\nu$写，这个矩阵恰好反对称。

反对称不是巧合。质量不变时，${K\cdot U=0}$，所以${qF_{\mu\nu}U^\mu U^\nu}$对每个四维速度都为零。四维速度可以指向一切比光慢的方向，这就要求$F_{\mu\nu}$的对称部分是零。

反对称的$4\times4$矩阵恰好有 6 个独立元素，三个给电场，三个给磁场。所以电场和磁场是同一个量的两部分。

边界情况：单独的$\vb E$或$\vb B$，都不是哪个:term[四维矢量]{id="physics.special-relativity.four-vector"}（four-vector）的空间部分。下面会看到，换:term[惯性系]{id="physics.special-relativity.inertial-frame"}（inertial frame）时它们互相混合。

### 场张量是四维张量

记号：在[麦克斯韦方程组的协变形式](lesson:physics.special-relativity.covariant-maxwell)里，$\rho$要表示电荷密度（charge density）。所以这一节和那一节，求和的指标改用$\lambda$、$\kappa$。

::anchor{id="thm-field-tensor"}
定理（场张量的变换）：如果洛伦兹力的公式在每个:term[惯性系]{id="physics.special-relativity.inertial-frame"}里都成立，电荷$q$在每个惯性系里都相同，那么$F^{\mu\nu}$是:term[四维张量]{id="physics.special-relativity.four-tensor"}（four-tensor）：$F'^{\mu\nu}=\Lambda^\mu{}_\lambda\Lambda^\nu{}_\kappa F^{\lambda\kappa}$，即$F'=\Lambda F\Lambda\T$。

读法：每个惯性系都照同一个公式算力，那么场怎样换算，就已经定死了。

:::proof
**证明**：把:term[四维矢量]{id="physics.special-relativity.four-vector"}写成列向量，下标分量$U_\nu$排成的列向量是$\eta U$，所以${K=qF\eta U}$。在另一个惯性系里，${K'=qF'\eta U'}$。

代入${K'=\Lambda K}$、${U'=\Lambda U}$，得

$$
qF'\eta\Lambda U=q\Lambda F\eta U .
$$

它对每个:term[四维速度]{id="physics.special-relativity.four-velocity"}$U$都成立。静止时的$(c,0,0,0)$，和分别沿三个坐标轴运动时的三个四维速度，线性无关。所以${F'\eta\Lambda=\Lambda F\eta}$。两边右乘$\Lambda^{-1}\eta$，得

$$
F'=\Lambda F\eta\Lambda^{-1}\eta .
$$

[洛伦兹变换保持度规](lesson:physics.special-relativity.four-vectors#thm-metric-preserved)，即${\Lambda\T\eta\Lambda=\eta}$。左乘$\eta$，得${(\eta\Lambda\T\eta)\Lambda=I}$，所以${\Lambda^{-1}=\eta\Lambda\T\eta}$。

于是${\eta\Lambda^{-1}\eta=\Lambda\T}$，代进去就是${F'=\Lambda F\Lambda\T}$。
:::

定理的两个前提都是实验事实。

- 洛伦兹力改变的是相对论动量。加速器（accelerator）就是照这个设计的。
- 电荷不随速度变。氢分子和氦原子里，电子运动的快慢很不一样，两者却都是电中性的。1960 年，金（John G. King）的实验测得，它们带的净电荷都不到电子电荷的$10^{-19}$。

### 电场和磁场的变换

::anchor{id="thm-field-boost"}
定理（沿$x$轴的推进下场的变换）：$S'$相对$S$按:term[标准位形]{id="physics.special-relativity.standard-configuration"}（standard configuration）以$v$沿$x$轴运动时，$E'_x=E_x$，$E'_y=\gamma(E_y-vB_z)$，$E'_z=\gamma(E_z+vB_y)$。磁场是$B'_x=B_x$，$B'_y=\gamma\bigl(B_y+\frac v{c^2}E_z\bigr)$，$B'_z=\gamma\bigl(B_z-\frac v{c^2}E_y\bigr)$。

读法：沿运动方向的分量不变。垂直的分量，电场里掺进一份磁场，磁场里掺进一份电场，再乘$\gamma$。

:::proof
**证明**：$\Lambda(\beta)$只混合第$0$、$1$两个指标：

$$
\Lambda^0{}_0=\Lambda^1{}_1=\gamma,\qquad \Lambda^0{}_1=\Lambda^1{}_0=-\gamma\beta,\qquad \Lambda^2{}_2=\Lambda^3{}_3=1 .
$$

先看$E'_x$。因为${F^{10}=-F^{01}}$，

$$
F'^{01}=\Lambda^0{}_0\Lambda^1{}_1F^{01}+\Lambda^0{}_1\Lambda^1{}_0F^{10}=\gamma^2(1-\beta^2)F^{01}=F^{01} .
$$

所以${E'_x=E_x}$。再看$E'_y$和$B'_z$：

$$
\begin{aligned}
F'^{02}&=\gamma F^{02}-\gamma\beta F^{12}=-\frac\gamma c(E_y-vB_z),\\
F'^{12}&=-\gamma\beta F^{02}+\gamma F^{12}=-\gamma\Bigl(B_z-\frac v{c^2}E_y\Bigr) .
\end{aligned}
$$

同样算$F'^{03}$和$F'^{13}$，得到另外两个横向分量的式子。最后，${F'^{23}=F^{23}}$给出${B'_x=B_x}$。
:::

把平行和垂直于$\vb v$的分量分别记作$\parallel$、$\perp$，这组式子就是

$$
\begin{aligned}
\vb E'_\parallel&=\vb E_\parallel,&\qquad \vb E'_\perp&=\gamma(\vb E+\vb v\times\vb B)_\perp,\\
\vb B'_\parallel&=\vb B_\parallel,&\qquad \vb B'_\perp&=\gamma\Bigl(\vb B-\frac1{c^2}\vb v\times\vb E\Bigr)_\perp .
\end{aligned}
$$

它们只用矢量写成，所以对任意方向的$\vb v$都成立。速度低时${\gamma\approx1}$，近似是

$$
\vb E'\approx\vb E+\vb v\times\vb B,\qquad \vb B'\approx\vb B-\frac1{c^2}\vb v\times\vb E .
$$

现在回答开头的问题。设磁铁附近的磁场是$0.1\,\mathrm T$，线圈以$2\,\mathrm{m/s}$垂直于磁场运动。

- 在磁铁静止的:term[惯性系]{id="physics.special-relativity.inertial-frame"}里，没有电场。电荷跟着线圈动，每库仑受磁力${vB=0.2\,\mathrm N}$。
- 在线圈静止的惯性系里，电荷不动，不受磁力。可是那里有电场，大小约是$vB$，每库仑受的力也约是$0.2\,\mathrm N$。

两套讲法说的是同一个场。有没有电场，要看站在哪个惯性系里。

速度不低时，力差多少？让一个电荷在$S'$里静止，它在$S'$里只受电场力$q\vb E'$。在$S$里它以$\vb v$运动，受洛伦兹力$q(\vb E+\vb v\times\vb B)$。

沿$x$轴推进时，:term[四维力]{id="physics.special-relativity.four-force"}的$y$、$z$分量不变。在$S$里，它们是$\gamma$乘力。在电荷静止的$S'$里，它们就是力本身。

所以换到电荷静止的惯性系，垂直方向的力变成$\gamma$倍。这和$\vb E'_\perp$的式子一致。

爱因斯坦在那篇《论动体的电动力学》的第 6 节，要求麦克斯韦方程组（Maxwell's equations）在两个惯性系里形式相同。他从这里推出了这组变换，只是用的单位不同。他由此指出，电荷在磁场里运动时受的「电动力」（electromotive force）只是一个辅助概念。换到电荷静止的惯性系，它就是那里的电场力。

1908 年，闵可夫斯基（Hermann Minkowski）把电场和磁场合成一个有六个分量的量。他的原文写作「第二种时空矢量」（Raum-Zeit-Vektor II. Art），也就是现在的:term[电磁场张量]{id="physics.special-relativity.field-tensor"}。

::anchor{id="thm-field-invariant"}
定理（场的不变量）：$E^2-c^2B^2$在所有惯性系里相同，它等于$-\frac{c^2}2F_{\mu\nu}F^{\mu\nu}$。

读法：电场和磁场各自会变，两者的平方照这样相减，得到的数却不变。

:::proof
**证明**：降指标时，每个空间指标变一次号，所以${F_{0i}=-F^{0i}}$，${F_{ij}=F^{ij}}$。于是

$$
F_{\mu\nu}F^{\mu\nu}=2\sum_iF_{0i}F^{0i}+\sum_{i,j}F_{ij}F^{ij}=-\frac{2E^2}{c^2}+2B^2 .
$$

再证它不变。$F_{\mu\nu}$排成矩阵是$\eta F\eta$，而${F\T=-F}$，所以

$$
F_{\mu\nu}F^{\mu\nu}=\mathrm{tr}\bigl((\eta F\eta)\T F\bigr)=-\mathrm{tr}(\eta F\eta F) .
$$

换惯性系后，它变成$-\mathrm{tr}(\eta\Lambda F\Lambda\T\eta\Lambda F\Lambda\T)$。把最后的$\Lambda\T$轮换到最前面，再把两处${\Lambda\T\eta\Lambda}$都换成$\eta$。它又回到$-\mathrm{tr}(\eta F\eta F)$。
:::

所以${E>cB}$的场，在任何惯性系里都是${E>cB}$，换到哪里都不会只剩磁场。另一个不变量是$\vb E\cdot\vb B$，见第 5 题。

### 四维势

记号：分析力学和电磁学里，标势（scalar potential）写作$\varphi$。本领域的$\varphi$已经表示:term[快度]{id="physics.special-relativity.rapidity"}（rapidity），所以这里写作$\phi$。

::anchor{id="def-four-potential"}
标势$\phi$和矢势（vector potential）$\vb A$合成的$A^\mu=\bigl(\frac\phi c,\vb A\bigr)$，叫作:term[四维势]{id="physics.special-relativity.four-potential"}（four-potential）。

读法：标势当时间分量，矢势当空间分量，四个数排成一行。

为什么这样定义：随时间变化的场由势给出，${\vb E=-\nabla\phi-\pdv{\vb A}t}$，${\vb B=\curl\vb A}$，见[电磁势与规范变换](lesson:physics.electromagnetism.gauge-potentials#def-em-potentials)。把$\phi$除以$c$，单位就和$\vb A$相同。这正像时间要乘$c$，才和坐标单位相同。下面的定理说明，场张量正是由四维势求导得到的。

边界情况：势不是唯一的。规范变换（gauge transformation）是

$$
\phi\to\phi-\pdv\chi t,\qquad \vb A\to\vb A+\nabla\chi ,
$$

它不改变场。写成四维的形式，就是${A^\mu\to A^\mu-\partial^\mu\chi}$。

::anchor{id="thm-field-from-potential"}
定理（场张量与四维势）：$F^{\mu\nu}=\partial^\mu A^\nu-\partial^\nu A^\mu$。设$\chi$的二阶偏导数连续，那么规范变换$A^\mu\to A^\mu-\partial^\mu\chi$不改变$F^{\mu\nu}$。

读法：场的六个分量，都是四个势的导数之差。

:::proof
**证明**：:term[四维梯度]{id="physics.special-relativity.four-gradient"}（four-gradient）升指标后是${\partial^\mu=\bigl(\frac1c\pdv{}{t},-\nabla\bigr)}$。下面的$A_x$等三个是$\vb A$的直角分量，不是下标分量（${A_1=-A_x}$）。

电场的分量：

$$
\partial^1A^0-\partial^0A^1=-\pdv{}{x}\frac\phi c-\frac1c\pdv{A_x}t=\frac1c\Bigl(-\pdv\phi x-\pdv{A_x}t\Bigr)=\frac{E_x}c=F^{10} .
$$

磁场的分量：

$$
\partial^2A^1-\partial^1A^2=-\pdv{A_x}y+\pdv{A_y}x=(\curl\vb A)_z=B_z=F^{21} .
$$

其余分量同理。规范变换时，右边多出的是${-\partial^\mu\partial^\nu\chi+\partial^\nu\partial^\mu\chi}$。混合偏导数可以交换次序，所以它是零。
:::

带电粒子的:term[作用量]{id="physics.analytical-mechanics.action"}（action）里，电磁势出现在$-q\int A_\mu\,\dd x^\mu$这一项，见[自由粒子的作用量](lesson:physics.special-relativity.relativistic-action)第 7 题。要它是:term[洛伦兹标量]{id="physics.special-relativity.lorentz-scalar"}（Lorentz scalar），$A^\mu$就得是:term[四维矢量]{id="physics.special-relativity.four-vector"}。

能不能这样取，要看电荷和电流怎样变换。[麦克斯韦方程组的协变形式](lesson:physics.special-relativity.covariant-maxwell#thm-potential-equation)会给出答案：可以。这一节的推理不依赖这一点，场张量的变换已经由洛伦兹力定下了。

## 几何图像

![静止的点电荷和以 0.8c 向右运动的点电荷的电场线：运动时电场线向垂直于运动的方向聚拢](moving-charge-field.svg)

左边是静止的点电荷（point charge），电场线均匀地向四周散开。右边是以$0.8c$向右运动的同一个电荷，在某一时刻的电场线（例 1）。

它们仍是从电荷此刻的位置出发的直线，却向垂直于运动的方向聚拢。这表示前后方向的电场弱，两侧的电场强。把左图沿运动方向压缩成${\frac1\gamma=0.6}$倍，电场线的方向就是右图。

:::anim{component="function-plot"}
range: { x: [0, 180], y: [0, 3] }
functions:
  - expr: "(1 - b^2) / (1 - b^2 * sin(x*pi/180)^2)^1.5"
    label: |
      运动的电荷
  - expr: "1"
    label: |
      静止的电荷
points:
  - { x: "90", y: "1/sqrt(1 - b^2)" }
sliders:
  - name: b
    min: 0
    max: 0.9
    step: 0.01
    default: 0.8
    label: |
      电荷的速度$v/c$
:::

横轴是场点所在方向和运动方向的夹角$\theta$，以度为单位，图上写作$x$。纵轴是同样距离上电场的大小，以静止电荷的库仑场（Coulomb field）为单位。

速度越大，前后（${\theta=0^\circ}$、$180^\circ$）的场越弱，降到$1-\beta^2$倍。两侧（${\theta=90^\circ}$）的场越强，升到$\gamma$倍，标出的点就是它。

## 例题

### 例 1　匀速运动的点电荷

一个质子从加速器里出来，电荷是$q$，以速度$v$沿$x$轴匀速运动。${t=0}$时它在原点。把它当作点电荷，求这一时刻各处的电场和磁场。

**为什么想到这么做**：在电荷静止的:term[惯性系]{id="physics.special-relativity.inertial-frame"}$S'$里只有库仑场，用场的变换换回$S$即可。反过来看，$S$相对$S'$的速度是$-v$。所以变换式里的$v$要反号。

$S'$里的场不随时间变，只需换算坐标。由:term[洛伦兹变换]{id="physics.special-relativity.lorentz-transformation"}（Lorentz transformation），${t=0}$时${x'=\gamma x}$，另外两个坐标不变。

**推导**：$S'$里，

$$
\vb E'=\frac{q}{4\pi\varepsilon_0}\frac{(x',y',z')}{r'^3},\qquad \vb B'=0 ,
$$

$\varepsilon_0$是真空介电常量（vacuum permittivity）。换回$S$，

$$
E_x=E'_x,\qquad E_y=\gamma E'_y,\qquad E_z=\gamma E'_z .
$$

代入坐标，三个分量都带同一个$\gamma$：

$$
\vb E=\frac{q}{4\pi\varepsilon_0}\frac{\gamma(x,y,z)}{(\gamma^2x^2+y^2+z^2)^{3/2}} .
$$

再看磁场：

$$
B_x=0,\qquad B_y=-\frac{\gamma v}{c^2}E'_z=-\frac v{c^2}E_z,\qquad B_z=\frac{\gamma v}{c^2}E'_y=\frac v{c^2}E_y ,
$$

合起来就是${\vb B=\frac1{c^2}\vb v\times\vb E}$。

电场沿$(x,y,z)$方向，从电荷此刻的位置直指出去。设场点到原点的距离为$r$，和$x$轴的夹角为$\theta$，则

$$
\gamma^2x^2+y^2+z^2=\gamma^2r^2(1-\beta^2\sin^2\theta) .
$$

所以电场的大小是

$$
E=\frac{q}{4\pi\varepsilon_0r^2}\cdot\frac{1-\beta^2}{(1-\beta^2\sin^2\theta)^{3/2}} ,
$$

这就是上面函数图里的曲线。速度低时，

$$
\vb B\approx\frac{\mu_0}{4\pi}\frac{q\vb v\times\hat{\vb r}}{r^2} ,
$$

${\mu_0=\frac1{\varepsilon_0c^2}}$是:term[真空磁导率]{id="physics.electromagnetism.permeability"}（vacuum permeability）。它和毕奥-萨伐尔定律（Biot–Savart law）给出的一样。

所以匀速运动的电荷周围为什么有磁场，用不着另作假设。静止电荷的库仑场，加上换惯性系的规则，就已经把它带出来了。

### 例 2　平行板电容器之间的场

一个平行板电容器（capacitor）在$S$里静止，两板平行于$xz$平面。板间是沿$y$轴的匀强电场${\vb E=E_0\hat{\vb y}}$，没有磁场。一艘飞船以$0.8c$沿$x$轴掠过。

在飞船的:term[惯性系]{id="physics.special-relativity.inertial-frame"}$S'$里，板间的电场和磁场各是多少？核对$E^2-c^2B^2$。

**为什么想到这么做**：直接用:term[标准位形]{id="physics.special-relativity.standard-configuration"}下的变换。$\vb v$和$\vb E$垂直，所以电场要乘$\gamma$，还会出现磁场。

**推导**：${\gamma=\frac53}$，

$$
E'_y=\gamma E_0=\frac53E_0,\qquad B'_z=\gamma\Bigl(0-\frac v{c^2}E_0\Bigr)=-\frac43\frac{E_0}c ,
$$

其余分量为零。核对：

$$
E'^2-c^2B'^2=\Bigl(\frac{25}9-\frac{16}9\Bigr)E_0^2=E_0^2 ,
$$

和$S$里一样。

直接看电荷也对得上。在$S'$里，两板以$0.8c$沿$-x$方向运动，沿运动方向缩短。面电荷密度是$S$里的$\gamma$倍，所以电场也是$\gamma$倍。运动的带电板又是两层方向相反的面电流，在板间产生磁场。

## 常见误区

- 「电场和磁场是两种互不相干的场。」它们是同一个:term[电磁场张量]{id="physics.special-relativity.field-tensor"}的不同分量，换:term[惯性系]{id="physics.special-relativity.inertial-frame"}时互相混合。
- 「换惯性系时，电场和磁场的每个分量都乘$\gamma$。」只有垂直于运动方向的分量乘$\gamma$，还要互相混合。平行于运动方向的分量不变。
- 「匀速运动的点电荷的电场线是弯的，或者指向它以前的位置。」匀速运动时，电场线是从电荷此刻的位置出发的直线（例 1），只是疏密不均匀。
- 「$F^{\mu\nu}$有 16 个独立的分量。」它是反对称的，写出对角线一侧的 6 个，其余的就都定了。
- 「:term[四维势]{id="physics.special-relativity.four-potential"}和电磁场张量一样是唯一确定的。」势可以做规范变换，场张量不变。
