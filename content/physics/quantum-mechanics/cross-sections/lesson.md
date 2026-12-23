---
id: physics.quantum-mechanics.cross-sections
title: |
  散射截面
goal: |
  会定义微分截面和总截面，并在经典和量子的情形下计算简单的截面。
prerequisites: [physics.quantum-mechanics.scattering-states, physics.quantum-mechanics.central-potentials, physics.electromagnetism.gauss-law]
minutes: 121
summary: |
  截面是每秒散射数除以入射流；量子力学里${\dv\sigma\Omega=|f|^2}$。
status: reviewed
---

## 这一节要回答的问题

1944 年 9 月，美国汉福德（Hanford）的反应堆开动不到一天，功率就自己往下掉，最后停了。祸首是裂变（fission）生成的氙-135。

氙-135 的原子核，半径约$6.2\,\mathrm{fm}$，${1\,\mathrm{fm}=10^{-15}\,\mathrm m}$。正对着看，它的面积约$1.2\times10^{-28}\,\mathrm{m^2}$。可是对慢中子（neutron），它挡住的面积像有$2.65\times10^{-22}\,\mathrm{m^2}$，是前者的两百多万倍。

一个靶子怎么能比自己大这么多？这个「多大」，又是怎样量出来的？

## 讲解

### 打不打得中，要数许多个

原子核不能拿尺子量，只能拿粒子去打。只打一个中子说明不了什么，没有人知道它瞄得准不准。所以让一大束中子均匀地铺开，射过去，数一数有多少个不再往前直走。

设每秒每平方米射来$J$个中子，其中平均每秒有$N$个被这个核挡下来。束密到 2 倍，$N$也到 2 倍。比值$\frac NJ$就和束有多密无关。它的单位是$\mathrm{s^{-1}}$除以$\mathrm{m^{-2}\,s^{-1}}$，正好是$\mathrm{m^2}$。

被核挡下来的中子有两种下场：被核吞掉，或者换个方向飞走。后一种先起个名字。

::anchor{id="def-scattering"}
粒子从远处射来，受到靶（target）的作用，又飞向远处，这个过程叫作散射（scattering）。散射前后，粒子和靶的总动能不变时，叫作弹性散射（elastic scattering）。

读法：来的时候和走的时候，粒子都离靶很远，不受力。散射只比较这两头。为什么：靶太小，中间怎样走看不见，量得出的是粒子从哪边来，往哪边去。

边界情况：被核吞掉的中子不再飞出来，那叫吸收（absorption），不算散射。这一节算散射时，只算弹性的。

::anchor{id="def-scattering-cross-section"}
一束互不影响的粒子平行地射来，能量相同，铺得均匀，每秒穿过每单位垂直面积的有$J$个。束里有一个靶粒子，平均每秒使$N$个粒子偏离原来的方向。${\sigma=\frac NJ}$叫作这种靶粒子对这种粒子、在这个能量上的:term[散射截面]{id="physics.quantum-mechanics.scattering-cross-section"}（scattering cross section）。偏向哪里的都数在内，所以也叫总截面（total cross section）。

读法：从偏开的多少来看，靶粒子就像在束里撑开一块面积是$\sigma$的板。碰到板的都偏开，碰不到的都直着过去。

为什么要除以$J$：实验室里的束有强有弱，除掉它，剩下的才是靶粒子自己的事。

::anchor{id="def-absorption-cross-section"}
换成数吸收：靶粒子平均每秒吸收$N_{\mathrm a}$个，$\frac{N_{\mathrm a}}J$叫作吸收截面（absorption cross section）。

读法：数哪一种下场，就得哪一种截面，同一个靶可以两种都有。开头的$2.65\times10^{-22}\,\mathrm{m^2}$，就是氙-135 对$2200\,\mathrm{m/s}$的中子的吸收截面。

::anchor{id="def-barn"}
面积$10^{-28}\,\mathrm{m^2}$叫作 1 靶恩（barn），记作$1\,\mathrm b$。

为什么取这个数：重一些的原子核，正对着看约是一两靶恩。barn 的本义是谷仓，1942 年两位物理学家开玩笑说，对中子来说，铀核大得像谷仓。

用这个单位，氙-135 的几何面积约$1.2\,\mathrm b$，吸收截面约$2.65\times10^6\,\mathrm b$。所以截面一般不是靶子的几何大小。它还要看两样：

- 射来的粒子有多快。中子的动能到了几兆电子伏，氙-135 的散射和吸收合在一起，也不过几靶恩。
- 射来的是什么，和靶之间是什么力。自由电子还没有量出过大小，对低能的光却有确定的散射截面，约$0.67\,\mathrm b$，见[康普顿散射](lesson:physics.quantum-mechanics.compton-scattering)。那个数是用功率除以光强算的，低能时光的频率几乎不变，和数个数的得数一样。

### 偏到哪个方向

只数总数，就不知道粒子偏到了哪里。1911 年，卢瑟福（Ernest Rutherford）正是从大角度上还有粒子这件事，断定原子里有一个[很小的核](lesson:physics.quantum-mechanics.hydrogen-spectrum#def-nuclear-model)。

在离靶$R$处放一个小探测器，面积是$A$，正对着靶。它对靶张的[立体角](lesson:physics.electromagnetism.gauss-law#def-solid-angle)（solid angle）是$\frac A{R^2}$。探测器数到的个数，和这个立体角成正比。

::anchor{id="def-differential-cross-section"}
还是这样的一束粒子和一个靶粒子。粒子飞走的方向和射来的方向之间的夹角叫作:term[散射角]{id="physics.quantum-mechanics.scattering-angle"}（scattering angle），记作$\theta$，绕着入射方向的方位角记作$\varphi$。设${\theta\ne0}$，平均每秒偏到方向$(\theta,\varphi)$附近小立体角$\dd\Omega$里的有$\dd N$个。由${\dd N=J\,\dv\sigma\Omega\,\dd\Omega}$定出的$\dv\sigma\Omega$，叫作这个方向上的:term[微分截面]{id="physics.quantum-mechanics.differential-cross-section"}（differential cross section）。

读法：把那块想象的板切成许多小块，每一小块管一个去向。碰到$\dd\sigma$这一小块的，都飞进$\dd\Omega$里。

为什么要除以立体角：探测器大一些、近一些，数到的就多。除掉立体角，剩下的才是靶粒子把粒子往这边送的本事。它的单位是$\mathrm{m^2/sr}$。

$\dv\sigma\Omega$写得像导数，其实是一个整体的记号，不是拿$\sigma$去对$\Omega$求导。

把各个方向加起来，就得到总截面。由[球坐标](lesson:math.vector-calculus.cylindrical-spherical#thm-spherical)（spherical coordinates），${\dd\Omega=\sin\theta\,\dd\theta\,\dd\varphi}$，所以

$$
\sigma=\int_0^{2\pi}\!\!\int_0^\pi\dv\sigma\Omega\,\sin\theta\,\dd\theta\,\dd\varphi .
$$

靶粒子绕着入射方向转一下没有分别时，$\dv\sigma\Omega$只和$\theta$有关，${\sigma=2\pi\int_0^\pi\dv\sigma\Omega\sin\theta\,\dd\theta}$。要是连$\theta$也无关，$\sigma$就是它的$4\pi$倍。

边界情况是正前方，${\theta=0}$。那里有没碰到靶的一大束，偏开的混在里面，分不出来。所以${\theta=0}$处的值直接量不到，只能由很小的角度往回推。

### 一叠靶

实验里的靶是一片箔，里面有许许多多靶粒子。这一节里，$n$是每单位体积的靶粒子数，不是能量的编号。

::anchor{id="thm-attenuation"}
定理（束流的衰减，attenuation）：一束平行、能量相同的粒子垂直射进靶，靶每单位体积有$n$个同样的靶粒子，每个的截面是$\sigma$，散射和吸收合在一起算。又设：（1）靶粒子散布得杂乱，薄薄的一层里互不遮挡，前后各层的位置互不相关，（2）各个靶粒子散射出去的波互不干涉（interference），（3）粒子偏开或者被吸收以后，不再回到束里。那么走过厚度$x$以后，留在束里的流是${J(x)=J_0e^{-n\sigma x}}$，${n\sigma x}$远小于 1 时，离开束的比例约是$n\sigma x$。

:::proof
**证明**：在深度$x$处取厚$\dd x$的一层，正面的面积是$S$。里面有$nS\,\dd x$个靶粒子，由（1）和（2），它们各自每秒去掉$\sigma J$个。所以

$$
S\,\dd J=-(nS\,\dd x)\,\sigma J,\qquad \dv Jx=-n\sigma J .
$$

由（3），没有粒子补回来。这是[一阶线性方程](lesson:math.ode.linear-first-order#thm-linear-solution)，满足${J(0)=J_0}$的解就是$J_0e^{-n\sigma x}$。

离开的比例是${1-e^{-n\sigma x}}$。记${u=n\sigma x}$，它和$u$最多差$\frac{u^2}2$。
:::

读法：每走过$\frac1{n\sigma}$这么厚，束就剩下原来的$\frac1e$。靶粒子不动时，这个长度就是:term[平均自由程]{id="physics.thermal-physics.mean-free-path"}（mean free path）。同一种分子组成的气体里，别的分子也在动，约要再除以$\sqrt2$，见[平均自由程](lesson:physics.thermal-physics.mean-free-path)。

三个条件各有破坏的时候：

- 粒子正好顺着晶体里一排排原子射进去，后面的原子躲在前面的影子里，（1）就不成立。
- 晶体里的原子排得整齐，散射的波会干涉，在少数方向上特别强，见[物质波](lesson:physics.quantum-mechanics.matter-waves#def-electron-diffraction)。这时（2）不成立，不能一个一个地加。
- 靶厚了，粒子会碰第二次、第三次，有的又转回来，（3）就不准。飞出来的方向，也成了几次合起来的结果。所以量:term[微分截面]{id="physics.quantum-mechanics.differential-cross-section"}要用薄靶，让粒子几乎都至多碰一次。

### 经典力学：偏多少，看瞄得多准

::anchor{id="def-impact-parameter"}
力心固定，力在很远处小到可以不计。粒子从远处沿着一条直线射来，力心到这条直线的垂直距离$b$，叫作:term[瞄准距离]{id="physics.quantum-mechanics.impact-parameter"}（impact parameter）。

读法：假如一路不受力，粒子就在离力心$b$的地方飞过去。${b=0}$是正对着射去。

为什么用它：力只沿着和力心的连线、大小只看距离时，能量和角动量都守恒。设粒子的质量是$\mu$，在远处的速率是$v$，角动量的大小就是$\mu vb$。能量取定以后，$b$定下轨道，也就定下:term[散射角]{id="physics.quantum-mechanics.scattering-angle"}$\theta(b)$。

边界情况：没有人能挑一个$b$来打原子核。能做到的，是让束铺得均匀，各种$b$按面积分。

::anchor{id="thm-classical-cross-section"}
定理（经典的:term[微分截面]{id="physics.quantum-mechanics.differential-cross-section"}）：一束照经典力学运动的粒子，能量相同，被固定的力心散射，力只沿着和力心的连线，大小只看距离。瞄准距离是$b$的粒子，散射角是$\theta(b)$。设${0<\theta<\pi}$，正好有有限个${b>0}$给出这个$\theta$，在每个这样的$b$附近，$\theta(b)$的导数连续、不为 0。那么${\dv\sigma\Omega=\sum\frac b{\sin\theta}\Bigl|\dv b\theta\Bigr|}$，对这几个$b$求和。

:::proof
**证明**：先看一个$b$。瞄准距离差$\dd b$的一圈粒子，来自一个圆环，面积是$2\pi b\,|\dd b|$，所以每秒有$2\pi b\,|\dd b|\,J$个。

它们飞进$\theta$附近的一圈方向，宽$|\dd\theta|$，立体角是${2\pi\sin\theta\,|\dd\theta|}$。力心是对称的，绕着入射方向的各处一样多。照微分截面的定义，

$$
J\,\dv\sigma\Omega\cdot2\pi\sin\theta\,|\dd\theta|=2\pi b\,|\dd b|\,J .
$$

两边除以${2\pi J\sin\theta\,|\dd\theta|}$，就是要证的式子。几个$b$给同一个$\theta$时，几个圆环的粒子落在同一圈里，加起来。
:::

读法：圆环的面积，摊到它送去的那一圈方向上。摊得越薄，那个方向上的粒子越少。

边界情况：$\theta(b)$在某处取到极大或极小时，邻近的许多$b$都挤在这个角度上，$\bigl|\dv b\theta\bigr|$趋于无穷大。那个方向特别亮。彩虹（rainbow）的亮，就是光的这种情形，见[棱镜与色散](lesson:physics.optics.prisms-dispersion)第 7 题。

拿打台球试一次。靶是半径$a$的硬球，粒子先当成一个点，碰到球面时像光碰到镜子那样弹开。

${b<a}$的才碰得到。碰的地方，球的法线和入射方向成$\alpha$角，${\sin\alpha=\frac ba}$。粒子转过${\theta=\pi-2\alpha}$，所以

$$
b=a\sin\frac{\pi-\theta}2=a\cos\frac\theta2,\qquad \Bigl|\dv b\theta\Bigr|=\frac a2\sin\frac\theta2 .
$$

代进定理，再用${\sin\theta=2\sin\frac\theta2\cos\frac\theta2}$，

$$
\dv\sigma\Omega=\frac{a\cos\frac\theta2\cdot\frac a2\sin\frac\theta2}{2\sin\frac\theta2\cos\frac\theta2}=\frac{a^2}4,\qquad \sigma=4\pi\cdot\frac{a^2}4=\pi a^2 .
$$

经典的硬球把粒子往各个方向送得一样多，总截面就是正对着看的面积。

射来的粒子自己也是球时，把$a$换成两个半径之和。热学里直径都是$d$的两个分子，:term[碰撞截面]{id="physics.thermal-physics.collision-cross-section"}（collision cross section）写成$\pi d^2$，就是这个算法。

量子力学里的硬球，截面还是$\pi a^2$吗？这个问题留给[分波法](lesson:physics.quantum-mechanics.partial-waves)。

### 卢瑟福公式

原子核和$\alpha$粒子（alpha particle）都带正电，互相排斥。卢瑟福把两者都当成点电荷来算。

::anchor{id="thm-rutherford"}
定理（:term[卢瑟福公式]{id="physics.quantum-mechanics.rutherford-formula"}，Rutherford formula）：靶是固定不动的点电荷$Z_1e$，粒子带同号的电荷$Z_2e$，两者之间只有库仑力（Coulomb force）。粒子照经典力学运动，速率远小于光速，在远处的动能是${E>0}$。记${d=\frac{Z_1Z_2e^2}{4\pi\varepsilon_0E}}$。那么:term[瞄准距离]{id="physics.quantum-mechanics.impact-parameter"}${b>0}$和:term[散射角]{id="physics.quantum-mechanics.scattering-angle"}满足${\tan\frac\theta2=\frac d{2b}}$，${0<\theta<\pi}$时:term[微分截面]{id="physics.quantum-mechanics.differential-cross-section"}是${\dv\sigma\Omega=\frac{(d/4)^2}{\sin^4(\theta/2)}}$。

$d$是正对着射去时能到的最近距离：那里动能全变成电势能，${E=\frac{Z_1Z_2e^2}{4\pi\varepsilon_0d}}$。偏着射去的到不了这么近。

:::proof
**证明**：记${\kappa=\frac{Z_1Z_2e^2}{4\pi\varepsilon_0}}$，排斥力的大小是$\frac\kappa{r^2}$，${d=\frac\kappa E}$。轨道是双曲线的一支，见[开普勒定律与轨道方程](lesson:physics.newtonian-mechanics.kepler-orbits)第 6 题。它关于力心和最近点的连线对称，这条线叫作轴。

先看动量改变了多少。能量守恒，飞走以后的速率仍是$v$。所以动量的大小还是$\mu v$，方向转过$\theta$。两个等长的矢量相减，得到的矢量长$2\mu v\sin\frac\theta2$，由对称，它沿着轴。

再从力来算。设粒子的位置和轴的夹角是$\phi$，力沿轴的分量是$\frac\kappa{r^2}\cos\phi$。动量的改变等于力的[冲量](lesson:physics.newtonian-mechanics.momentum-impulse#thm-impulse-momentum)（impulse）：

$$
2\mu v\sin\frac\theta2=\int\frac\kappa{r^2}\cos\phi\,\dd t .
$$

$r$怎样随时间变，不必去解。[角动量](lesson:physics.newtonian-mechanics.central-forces#thm-polar-velocity)守恒，${\mu r^2\dv\phi t=\mu vb}$，所以${\frac{\dd t}{r^2}=\frac{\dd\phi}{vb}}$，$r$正好消掉。

$\phi$从$-\phi_0$变到$\phi_0$。粒子的位置一共转过${\pi-\theta}$：不偏的时候转过$\pi$，偏多少就少转多少。所以${\phi_0=\frac{\pi-\theta}2}$，${\sin\phi_0=\cos\frac\theta2}$，

$$
2\mu v\sin\frac\theta2=\frac\kappa{vb}\int_{-\phi_0}^{\phi_0}\cos\phi\,\dd\phi=\frac{2\kappa}{vb}\cos\frac\theta2 .
$$

两边除以${2\mu v\cos\frac\theta2}$，用${\mu v^2=2E}$，得${\tan\frac\theta2=\frac\kappa{2Eb}=\frac d{2b}}$。

于是${b=\frac d2\cot\frac\theta2}$，一个角度只对应一个$b$。求导得${\bigl|\dv b\theta\bigr|=\frac d{4\sin^2(\theta/2)}}$，代进[经典的微分截面](lesson:physics.quantum-mechanics.cross-sections#thm-classical-cross-section)：

$$
\dv\sigma\Omega=\frac{\frac d2\cot\frac\theta2}{2\sin\frac\theta2\cos\frac\theta2}\cdot\frac d{4\sin^2\frac\theta2}=\frac{d^2}{16\sin^4\frac\theta2} .
$$
:::

读法：每个方向上的多少，都和能量的平方成反比。角度越小，粒子越多，而且多得很快：$10^\circ$处的微分截面是$90^\circ$处的四千多倍。大多数粒子只偏一点点，极少数被狠狠地弹回来。

边界情况有四个：

- 异号的点电荷互相吸引，照样推，微分截面的式子不变，$d$取绝对值。这时光看各个方向的多少，分不出是吸引还是排斥。
- 粒子近到碰着核的边缘时，核力（nuclear force）也来插手，公式就不管用了。
- 粒子有波动。库仑力的量子力学结果是什么，见[玻恩近似](lesson:physics.quantum-mechanics.born-approximation)。
- 总截面是无穷大，下面单说。

偏角超过$\theta_0$的粒子，瞄准距离小于${\frac d2\cot\frac{\theta_0}2}$。它们合起来的截面，就是这个半径的圆：

$$
\sigma(\theta>\theta_0)=\pi\Bigl(\frac d2\Bigr)^2\cot^2\frac{\theta_0}2 .
$$

$\theta_0$趋于 0 时，它趋于无穷大。库仑力一直伸到无穷远，瞄得再远也要偏开一点点，经典的总截面把这一点点也数进去。真实的原子里有电子，正负电荷抵消，核的力在原子外面差不多就没有了。所以很小的角度上，公式不能照用。

### 量子力学：看远处的波

量子力学里没有轨道，:term[瞄准距离]{id="physics.quantum-mechanics.impact-parameter"}也跟着没有了。要让$b$定得准，波束就得很窄。照:term[不确定关系]{id="physics.quantum-mechanics.uncertainty-principle"}（uncertainty principle），射来的方向又定不准了。

换一个办法。[一维的反射与透射](lesson:physics.quantum-mechanics.scattering-states)里，用一列能量确定的波代替:term[波包]{id="physics.quantum-mechanics.wave-packet"}（wave packet），算流的比值。这里也这样做。

粒子沿$z$轴正方向射来，能量是$E$，${k=\frac{\sqrt{2\mu E}}\hbar}$。射来的是[平面波](lesson:physics.oscillations-waves.waves-in-3d#def-wave-vector)（plane wave）$e^{ikz}$。被靶散射开的波，在远处应当从靶往四面八方走，先试一试$\frac{e^{ikr}}r$。

先看指数为什么取$ikr$。能量确定的状态，时间因子是$e^{-iEt/\hbar}$。乘上去，相位是${kr-\frac{Et}\hbar}$，波峰随时间往外走。$e^{-ikr}$的波峰是往里收的，那说的是四周都有粒子射向靶，和实验不符。

[振动与波](lesson:physics.oscillations-waves.phasors)里约定的时间因子是$e^{i\omega t}$，正负号相反。照那边的约定，往外走的是$\frac{e^{-ikr}}r$。

再看为什么除以$r$。大球面的面积是$4\pi r^2$，模的平方要像$\frac1{r^2}$那样变小，穿过整个球面的概率才不随$r$变。所以波要像$\frac1r$，和[球面波](lesson:physics.oscillations-waves.waves-in-3d#thm-spherical-wave)（spherical wave）的道理一样。

散射到各个方向的有多有少，再乘一个随方向变的数$f$。远处没有力，它该满足自由的方程。拿[球坐标的拉普拉斯算子](lesson:math.pde.associated-legendre#def-spherical-laplacian)（Laplacian）核对：

$$
\lap\Bigl(f\,\frac{e^{ikr}}r\Bigr)=-k^2f\,\frac{e^{ikr}}r+\frac{e^{ikr}}{r^3}\,\Delta_Sf .
$$

$\Delta_S$只对方向求导。后一项多两个$\frac1r$，远处可以不计，剩下的正是${\lap\psi=-k^2\psi}$。

::anchor{id="def-scattering-amplitude"}
设势能$V(\vb r)$取实数值，不随时间变，在远处趋于 0，而且比$\frac1{r^2}$降得快。质量是$\mu$、能量${E>0}$的粒子沿$z$轴正方向射来，${k=\frac{\sqrt{2\mu E}}\hbar}$。取:term[定态薛定谔方程]{id="physics.quantum-mechanics.time-independent-schrodinger-equation"}（time-independent Schrödinger equation）这样的解$\psi$：${r\to\infty}$时，在${\theta\ne0}$的各个方向上，${\psi=e^{ikz}+f(\theta,\varphi)\frac{e^{ikr}}r+\cdots}$，省去的部分比$\frac1r$降得快，对$r$求导以后也是这样。$f$叫作:term[散射振幅]{id="physics.quantum-mechanics.scattering-amplitude"}（scattering amplitude）。

读法：$f$说的是波往这个方向散射了多强、相位差了多少。它是复数，单位是长度，也随能量变。势能只看到原点的距离时，绕$z$轴转一下没有分别，$f$只和$\theta$有关。

为什么只留下$f$：探测器离靶总是很远。靶附近的$\psi$不论多复杂，到了探测器那里，要紧的只剩这一个数。

这样的解有没有、有几个？对常见的势能，有，而且只有一个。这是定理，这里不证。里面硬得粒子进不去、因而${\psi=0}$的一块，也可以算在靶里。

边界情况有四个：

- 库仑力的势能像$\frac1r$，不合条件。它伸得太远，波走得再远，相位也被它一点一点地推着走，写不成$e^{ikr}$。
- 设$V$在远处像$\frac C{r^s}$，${C\ne0}$。${1<s\le2}$也不合条件：直着过去的波一路被势能推着，多出大小像$\frac1{r^{s-1}}$的一份，不比散射波小。定义要改写，这里不讲。
- 还是这样的$V$，${s>2}$就合条件，已知量子力学的总截面有限。${s>3}$时，$f$在正前方附近才有界。这里不证。
- 这样的$\psi$不能:term[归一化]{id="physics.quantum-mechanics.normalization"}（normalization）。[中心势那一节](lesson:physics.quantum-mechanics.central-potentials#thm-central-complete)的定理，不管没有墙、$E$又高于远处的势能的情形。这种能量上要用的，就是这里的$\psi$。

不能归一化的波怎么能用，道理和一维时一样，见[自由粒子](lesson:physics.quantum-mechanics.free-particle#def-plane-wave-idealization)。真实射来的是波包，在它用到的那一小段波数里，$f$要几乎不变。三维里波数还带着方向，所以方向的散布也要够小。

波包横向要比靶的力程宽得多，靶才像泡在平面波里。

### 振幅的平方就是微分截面

::anchor{id="thm-amplitude-cross-section"}
定理：设势能和能量满足:term[散射振幅]{id="physics.quantum-mechanics.scattering-amplitude"}的[定义](lesson:physics.quantum-mechanics.cross-sections#def-scattering-amplitude)里的条件，$f$是散射振幅。射来的是:term[波包]{id="physics.quantum-mechanics.wave-packet"}，波数和方向的散布都很小，在用到的那一小段里，$f$几乎不变。波包横向比靶的力程宽得多，而探测器放得很远，在${\theta\ne0}$的方向，直着过去的波扫不到它。那么每个这样的方向上，:term[微分截面]{id="physics.quantum-mechanics.differential-cross-section"}是${\dv\sigma\Omega=|f(\theta,\varphi)|^2}$，总截面是$|f|^2$对全部方向的积分。

:::proof
**证明**：探测器那里只有散射开的波，直着过去的波到不了。所以先算${\psi_{\text{散}}=f\frac{e^{ikr}}r}$的:term[概率流]{id="physics.quantum-mechanics.probability-current"}（probability current）。三维的概率流是${\vb j=\frac\hbar\mu\Im(\psi^*\nabla\psi)}$，见[三维势箱与简并](lesson:physics.quantum-mechanics.three-dimensional-box)第 5 题。它沿半径的分量是

$$
j_r=\frac\hbar\mu\Im\Bigl(\psi_{\text{散}}^*\,\pdv{\psi_{\text{散}}}r\Bigr)
=\frac\hbar\mu\Im\Bigl[\frac{|f|^2}{r^2}\Bigl(ik-\frac1r\Bigr)\Bigr]=\frac{\hbar k}\mu\,\frac{|f|^2}{r^2} .
$$

半径是$r$的球面上，立体角$\dd\Omega$对着的面积是$r^2\,\dd\Omega$。穿过它的流是$\frac{\hbar k}\mu|f|^2\,\dd\Omega$，和$r$无关。

射来的$e^{ikz}$，概率流是$\frac{\hbar k}\mu$，它就是定义里的$J$。两者相除，得到$|f|^2\,\dd\Omega$。

波包是许多列这样的波:term[叠加]{id="physics.quantum-mechanics.superposition"}（superposition）起来的。散布够小时，每一列的比值都差不多，加权平均也就是中间那一列的值。
:::

读法：和光一样，振幅取模的平方，就是强弱。算散射，就归结成求$f$。

加权平均的一步，这里照物理的办法用，严格的说法要泛函分析（functional analysis），这里不讲。边界情况是正前方，它不归这条定理管，理由下面细说。

### 干涉项和正前方

上面有一处要追问。远处的$\psi$是两份之和，平方时该有交叉的干涉项。证明里没有它，凭什么？

不能说它小。两份的模，一份是 1，一份像$\frac1r$。交叉项的流像$\frac1r$，比散射波自己的$\frac1{r^2}$还大。

在探测器那里，两份碰不到一起。拿一束慢中子来说，束宽$1\,\mathrm{cm}$，探测器在$1\,\mathrm m$外，偏开$10^\circ$。它离束的中心有$17\,\mathrm{cm}$，直着过去的中子一个也碰不到它。

硬要把入射波当成无限宽的平面波，交叉项处处都有。可是它的相位里有${kr(1-\cos\theta)}$，$r$越大，随方向变得越急。上面的中子波长约$0.18\,\mathrm{nm}$，角度只要差$10^{-9}$弧度，相位就转过一圈。

真实的探测器分不出这样细的条纹，数到的是平均。怎样平均才真的消掉，见第 6 题。

正前方不同。那里两份波一直叠在一起，$kr(1-\cos\theta)$是 0，相位差不随$r$变，平均也消不掉。

这一处的干涉不能丢。偏开的粒子是从束里出来的，束往前走的部分就得少掉同样多。少掉的这份，正是靶投在前方的影子，靠的就是这个交叉项。账怎样算平，见[分波法](lesson:physics.quantum-mechanics.partial-waves)里的:term[光学定理]{id="physics.quantum-mechanics.optical-theorem"}（optical theorem）。

### 从一维和一个靶搬过来时

三维里没有「弹回」和「过去」两份，一维的${R+T=1}$搬不过来。一维的透射波，其实是射来的波加上往前散射的波，两份走同一条路，只好合成一份来数。三维里散射开的波往四处走，除了正前方，都和射来的分得开。正往回走的一份虽然也在束里，方向却相反，来得也晚。

靶粒子自己也会动。两个粒子的势能只看它们的距离时，可以化成一个粒子的问题，见[中心势与径向方程](lesson:physics.quantum-mechanics.central-potentials)第 5 题。质量换成[约化质量](lesson:physics.newtonian-mechanics.two-body-problem#def-reduced-mass)（reduced mass）$\mu$，上面的式子照用，要留心三处：

- $E$是相对运动的动能$\frac12\mu v^2$，$v$是远处的相对速率。
- $\theta$是质心系（center-of-mass frame）里的:term[散射角]{id="physics.quantum-mechanics.scattering-angle"}。靶重得多时，它和实验室里量到的几乎一样。两个质量相等、靶原来静止时，实验室里只偏了一半。
- 换了参考系，粒子的个数不变，总截面也就不变。各个方向的:term[微分截面]{id="physics.quantum-mechanics.differential-cross-section"}却要换算，这里不推。

### 靶子为什么可以比自己大

回到开头。量子的粒子不是一个点。核力只管几飞米，可是受影响的是整个波。除了核的大小，手里多了一个长度：波长$\lambda$。

速率$2200\,\mathrm{m/s}$的中子，波长约$0.18\,\mathrm{nm}$，是氙核直径的一万多倍。$\lambda^2$约是$3\times10^8\,\mathrm b$，比氙-135 的$2.65\times10^6\,\mathrm b$还大得多。这只是比一比量级：截面的尺度可以由波长来定，两百多万倍就不算离谱了。

这只答了一半。截面最大能到多少？为什么偏偏是氙-135，旁边的氙-136 就很小？要等到[分波法](lesson:physics.quantum-mechanics.partial-waves)。

反过来，靶子也可以显得比自己小得多。1921 年，冉绍尔（Carl Ramsauer）发现，某个能量附近的慢电子穿过氩气，偏开的特别少。[势垒与隧穿](lesson:physics.quantum-mechanics.tunneling)第 3 题用一维的方阱打过比方，三维里是怎么回事，也在分波法里讲。

## 几何图像

![左右两幅。左幅是四条从左边平行射来的轨道，都往上弯开，绕过下方的原子核。瞄准距离从小到大是四分之一 d、二分之一 d、d、2d，散射角依次是 127 度、90 度、53 度、28 度。二分之一 d 和 d 两条之间涂了颜色。2d 那一条画出了来去两条渐近的虚线，夹角标着 θ。右幅是一个半径 a 的圆，一个粒子在离球心水平线 b 的高度射来，碰到球面，按照法线两侧相等的角度弹开，散射角 θ](orbits.svg)

左边是:term[卢瑟福公式]{id="physics.quantum-mechanics.rutherford-formula"}里的四条轨道，按比例画。瞄得越准，弯得越厉害。涂色的粒子，:term[瞄准距离]{id="physics.quantum-mechanics.impact-parameter"}在$\frac d2$和$d$之间。它们飞进$53^\circ$到$90^\circ$这一圈，越铺越开。

右边是经典的硬球，虚的斜线是碰撞处的法线。

![横轴是散射角，从 0 到 180 度。纵轴是同样时间里数到的闪光个数，每格 10 倍。一条曲线从左上方陡陡地降下来，到右边几乎变平。九个圆点从 15 度的十几万，一路降到 150 度的三十几，都落在曲线附近](counts.svg)

圆点是 1913 年盖革（Hans Geiger）和马斯登（Ernest Marsden）让$\alpha$粒子打金箔的数据。曲线是卢瑟福公式，只调了一个总的倍数。从$15^\circ$到$150^\circ$，个数差了约四千倍，点都没有离开曲线多远。他们还在另外两个角度上数过，图上没有画，留给第 3 题。

![一个圆点是靶。平面波从左边射来，画成一排竖直的短线，只占中间一条。以靶为心的一圈圈圆是散射开的球面波，越往外越淡，圆和圆的间隔等于竖线的间隔。正前方，也就是靶的背后，竖线和圆弧叠在一起，涂了颜色。右上方偏开 40 度的地方有一个探测器，那里只有圆弧，没有竖线](waves.svg)

线是波峰，两种波的波长一样。探测器在束的外面，只碰得到散射开的球面波。涂色的地方两份叠在一起，影子就在那里。真实的束宽得多，往往不止几百万个波长，这里只画了四个。

## 例题

### 例 1　铂板上的八千分之一

1909 年，盖革和马斯登让$\alpha$粒子打在一块铂板上。大约每八千个里有一个被弹回来，偏过$90^\circ$以上。

设$\alpha$粒子的动能是$7.7\,\mathrm{MeV}$，铂的原子序数是 78，每立方米有$6.62\times10^{28}$个原子。偏过$90^\circ$的截面多大？要弹回八千分之一，得穿过多厚的铂？取${\frac{e^2}{4\pi\varepsilon_0}=1.44\,\mathrm{MeV\cdot fm}}$。

**为什么想到这么做**：偏过$90^\circ$，就是:term[瞄准距离]{id="physics.quantum-mechanics.impact-parameter"}小于某个值，截面是一个圆的面积。再用薄靶的$n\sigma x$，由比例反推厚度。

**推导**：铂核比$\alpha$粒子重得多，当作不动。正对着射去的最近距离，在[氢原子光谱](lesson:physics.quantum-mechanics.hydrogen-spectrum)第 5 题也算过：

$$
d=\frac{2\times78\times1.44}{7.7}\,\mathrm{fm}\approx29.2\,\mathrm{fm} .
$$

偏过$90^\circ$，就是${\tan\frac\theta2>1}$，也就是${b<\frac d2\approx14.6\,\mathrm{fm}}$。所以

$$
\sigma(\theta>90^\circ)=\pi\Bigl(\frac d2\Bigr)^2\approx668\,\mathrm{fm^2}\approx6.7\,\mathrm b .
$$

令${n\sigma x=\frac1{8000}}$，

$$
x=\frac1{8000\times6.62\times10^{28}\times6.68\times10^{-28}}\,\mathrm m\approx2.8\times10^{-6}\,\mathrm m .
$$

$n\sigma x$远小于 1，薄靶的式子用得上。

几微米厚的铂，就弹得回八千分之一。真的铂板厚得多，可是$\alpha$粒子在里面越走越慢，在深处弹回来的出不了板。能回来的，只来自靠近表面的几微米，量级对得上。

能量在铂里会损失，这里没有算。粒子慢了，$d$变大，弹回来的会多一些。

### 例 2　中子穿过石墨

能量$5.0\,\mathrm{eV}$的中子射进石墨（graphite）。中子和碳核之间只有核力，管几飞米远。

石墨里的碳核被化学键拉着。它没有被撞动时，很慢的中子被它散射，$f$的大小约是$6.65\,\mathrm{fm}$。这是由慢中子在镜面、晶体上的反射定出来的，这里当已知。

石墨里的一个碳核，对$5.0\,\mathrm{eV}$的中子，:term[散射截面]{id="physics.quantum-mechanics.scattering-cross-section"}是多少？各个方向有什么分别？

**为什么想到这么做**：先比波长和核的大小，看核像不像一个点。再看碳核动不动得了，决定用哪一个质量。

**推导**：$5.0\,\mathrm{eV}$的中子，波长约$1.28\times10^4\,\mathrm{fm}$，是碳核半径的四千多倍。

核的各处散射出去的波，路程最多差几飞米，不到波长的千分之一，相位几乎一样。所以合起来的波，各个方向一样强，$f$近似是一个常数。照通常的约定，它写成$-a_{\mathrm s}$，$a_{\mathrm s}$叫作:term[散射长度]{id="physics.quantum-mechanics.scattering-length"}（scattering length），见[分波法](lesson:physics.quantum-mechanics.partial-waves)。碳的$a_{\mathrm s}$是正的，不过截面里只用到它的大小。

再看碳核。石墨里碳原子的振动，能量一份至多$0.2\,\mathrm{eV}$上下。$5.0\,\mathrm{eV}$的中子撞上去，键拉不住，碳核会往后退，和自由的差不多。

所以质量要换成约化质量。碳核的质量约是中子的 12 倍，$\mu$是中子质量的$\frac{12}{13}$。

碳核自由时的散射长度，是它被键拉着、没有被撞动时的$\frac{12}{13}$，这也当已知。道理是：中子和它碰在一起的那几飞米里，键弱得可以不计，核力的过程是同一个。不同的只是散射波按哪个质量往外传。于是

$$
a_{\mathrm s}=\frac{12}{13}\times6.65\,\mathrm{fm}\approx6.14\,\mathrm{fm},\qquad
\sigma=4\pi a_{\mathrm s}^2\approx4.7\times10^2\,\mathrm{fm^2}=4.7\,\mathrm b .
$$

让几电子伏的中子穿过石墨，由束减弱多少，测得的也约是$4.7\,\mathrm b$。

忘了碳核会退，直接用$6.65\,\mathrm{fm}$，得$5.6\,\mathrm b$，多出近两成。数据表里两个数都有，一个叫自由的截面，一个叫束缚的截面。后一个管的是核被键拉着、没有被撞动的情形。可是用很慢的中子去打一整块石墨，各个原子散射的波又会干涉，不能一个核一个核地加。

各个方向一样，说的是质心系里。和:term[卢瑟福公式]{id="physics.quantum-mechanics.rutherford-formula"}比，这是另一个极端：那里小角度多得多，这里处处相同。力程比波长短得多时，散射的图样看不出靶的形状。

## 常见误区

- 「截面就是靶子的横截面积。」经典的硬球是这样，一般不是。截面说的是粒子被挡下多少，换一种粒子、换一个能量，靶还是那个靶，截面却变了。
- 「偏得多的粒子，碰到的是更强的靶。」金箔里的原子核都一样。同样能量的$\alpha$粒子，有的偏$1^\circ$，有的偏$150^\circ$，差别在瞄得准不准。单看一个粒子的:term[散射角]{id="physics.quantum-mechanics.scattering-angle"}，说不出靶有多强，要看各个方向上各有多少。
