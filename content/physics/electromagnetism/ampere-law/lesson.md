---
id: physics.electromagnetism.ampere-law
title: |
  安培环路定理
goal: |
  会用安培环路定理求螺线管、螺绕环等对称电流的磁场，并写出$\curl\vb{B}=\mu_0\vb{J}$和$\divg\vb{B}=0$。
prerequisites: [physics.electromagnetism.biot-savart, math.vector-calculus.stokes-theorem, physics.electromagnetism.gauss-differential]
minutes: 73
summary: |
  磁场绕一圈的积分只由穿过的电流决定；磁场线没有起点。
status: reviewed
---

## 这一节要回答的问题

电工想知道一根导线里的:term[电流]{id="physics.electromagnetism.electric-current"}（electric current）有多大，不必剪断它，也不必碰到铜芯。把钳形电流表（clamp meter）的钳口合拢，让导线从中间穿过，就能读数。导线在钳口里放偏一点、放斜一点，读数几乎不变。

可是离导线越近，:term[磁场]{id="physics.electromagnetism.magnetic-field"}（magnetic field）越强。导线一动，钳口上各处的磁场都变了，读数凭什么不变？

:term[电荷]{id="physics.electromagnetism.electric-charge"}（electric charge）分布有对称性时，[高斯定律](lesson:physics.electromagnetism.gauss-law)几乎不用积分就能求出:term[电场]{id="physics.electromagnetism.electric-field"}（electric field）。求磁场也有这样的捷径吗？静磁场的散度和旋度，和静电场的又有什么不同？

## 讲解

### 安培环路定理

长直导线的:term[磁场]{id="physics.electromagnetism.magnetic-field"}是$\frac{\mu_0I}{2\pi s}$。沿一个以导线为轴、半径为$s$的圆周积分，得

$$
\frac{\mu_0I}{2\pi s}\cdot2\pi s=\mu_0I ,
$$

和半径无关。磁场按$\frac1s$减弱，圆周却按$s$变长，两者抵消。下面的定理说，对任何形状的闭合回路和任何:term[恒定电流]{id="physics.electromagnetism.steady-current"}（steady current）都是这样。

它以安培（André-Marie Ampère）的名字命名，这个形式是麦克斯韦（James Clerk Maxwell）在 1850 年代写出的。

::anchor{id="thm-ampere"}
定理（:term[安培环路定理]{id="physics.electromagnetism.ampere-law"}，Ampère's circuital law）：对真空里恒定电流的磁场，沿任一闭合回路$C$，$\oint_C\vb B\cdot\dd\vb l=\mu_0I_{\text{穿}}$，$I_{\text{穿}}$是穿过以$C$为边界的曲面的:term[电流]{id="physics.electromagnetism.electric-current"}。正负按右手定则：四指沿$C$的绕行方向弯曲时，沿拇指方向穿过的电流为正。

读法：沿闭合回路走一圈，把磁场顺着路的那一份累加起来。得到的数，只看有多少电流从圈里穿过。回路的形状、电流在圈里的位置，都不影响它。

:::proof
**证明思路**：先看一根长直导线，它的磁场是$\vb B=\frac{\mu_0I}{2\pi s}\uv\psi$。在回路上，$\vb B\cdot\dd\vb l=\frac{\mu_0I}{2\pi}\dd\psi$，$\psi$是绕导线转过的角。回路绕导线一圈，$\psi$增加$2\pi$，积分是$\mu_0I$。不绕导线，$\psi$回到原值，积分是零。

再看任意形状的一个闭合电流环。以它为边界任取一个曲面$S$，令

$$
\Omega(\vb r)=\int_S\frac{(\vb r'-\vb r)\cdot\dd\vb a'}{|\vb r'-\vb r|^3} ,
$$

它是$S$对场点$\vb r$张的:term[立体角]{id="physics.electromagnetism.solid-angle"}（solid angle）。面元$\dd\vb a'$的方向和电流按右手定则对应：四指沿电流方向弯曲，拇指指向$\dd\vb a'$。场点在拇指所指的一侧时，$(\vb r'-\vb r)\cdot\dd\vb a'<0$，$\Omega$为负。

把场点移动$\delta\vb r$，等于场点不动，把电流环和曲面反方向移动$\delta\vb r$。所以$\Omega$的改变，就是电流环扫过的窄带对场点张的立体角。窄带上的一小块是$\dd\vb l'\times\delta\vb r$。由混合积（scalar triple product）的轮换，它张的立体角是

$$
\frac{(\vb r'-\vb r)\cdot(\dd\vb l'\times\delta\vb r)}{|\vb r'-\vb r|^3}=\delta\vb r\cdot\frac{\dd\vb l'\times(\vb r-\vb r')}{|\vb r-\vb r'|^3} .
$$

沿环加起来，对照:term[毕奥-萨伐尔定律]{id="physics.electromagnetism.biot-savart-law"}（Biot–Savart law），正是$\frac{4\pi}{\mu_0I}\vb B\cdot\delta\vb r$。也就是说，$\vb B=\frac{\mu_0I}{4\pi}\nabla\Omega$。

所以磁场沿回路$C$的积分，是$\frac{\mu_0I}{4\pi}$乘以$\Omega$沿途连续变化的总量。分两种情形：

- 回路不穿过曲面$S$：$\Omega$回到原值，积分为零。
- 回路顺着拇指的方向穿过$S$一次。紧贴曲面时，拇指所指的一侧$\Omega$趋于$-2\pi$，另一侧趋于$2\pi$。绕一圈连续变化了$4\pi$，积分是$\mu_0I$。反方向穿过时变号。

最后看一般的恒定电流。它满足$\divg\vb J=0$，电流沿闭合的路径流动，可以看成许多闭合电流环叠加。定理对每一个环都成立，相加即得。这一步的严格证明这里不讲。
:::

开头的问题，现在可以回答。钳口合拢成一圈，表的读数由磁场沿这一圈的积分决定。导线放偏了，近的一侧磁场变强，远的一侧变弱，沿一圈加起来却总是$\mu_0I$。来、回两根导线一起夹进去，穿过的电流一正一负，读数就几乎是零。

真的钳口里一般有铁芯，严格的说法要用[有磁介质时的环路定理](lesson:physics.electromagnetism.magnetic-intensity#thm-ampere-h)。结论不变：只看穿过去多少电流。

::anchor{id="def-amperian-loop"}
用安培环路定理求磁场时选的回路，叫作安培回路（Amperian loop），作用和:term[高斯面]{id="physics.electromagnetism.gaussian-surface"}（Gaussian surface）一样。电流分布有对称性时，选一个分成几段的回路：在每一段上，磁场或者和它平行、大小不变，或者和它垂直。这样积分就变成乘法。

边界情况：定理只对恒定电流成立。给:term[电容器]{id="physics.electromagnetism.capacitor"}（capacitor）充电时，同一个回路可以张成不同的曲面。曲面穿过导线，$I_{\text{穿}}=I$。曲面从两块极板之间穿过，$I_{\text{穿}}=0$。

两种说法矛盾，要加上麦克斯韦的:term[位移电流]{id="physics.electromagnetism.displacement-current"}（displacement current）才能统一（见[位移电流与麦克斯韦方程组](lesson:physics.electromagnetism.maxwell-equations)）。

### 静磁场的散度和旋度

::anchor{id="thm-ampere-differential"}
定理（:term[静磁场]{id="physics.electromagnetism.magnetic-field"}的散度和旋度）：真空里，:term[恒定电流]{id="physics.electromagnetism.steady-current"}的磁场满足${\curl\vb B=\mu_0\vb J}$和${\divg\vb B=0}$。

读法：哪一点有电流，磁场在那一点就有旋度，没有电流的地方旋度是零。散度则处处是零，磁场不从任何一点往外冒。

:::proof
**证明思路**：先看旋度。由斯托克斯公式（Stokes' theorem）和:term[安培环路定理]{id="physics.electromagnetism.ampere-law"}，

$$
\int_S(\curl\vb B)\cdot\dd\vb a=\oint_C\vb B\cdot\dd\vb l=\mu_0\int_S\vb J\cdot\dd\vb a .
$$

它对任意小的曲面都成立。被积函数连续时，两边只能处处相等，和[高斯定律的微分形式](lesson:physics.electromagnetism.gauss-differential#thm-gauss-differential)的推理一样。

再看散度。每个:term[电流元]{id="physics.electromagnetism.current-element"}（current element）的磁场都绕着电流元所在的直线转。

以这条直线为$z$轴，它的形式是$g(s,z)(-y,x,0)$，其中$s=\sqrt{x^2+y^2}$。横向的坐标只通过$s$进入$g$。把$g$对$s$的偏导数记作$g_s$，散度是

$$
\partial_x(-gy)+\partial_y(gx)=-y\,g_s\frac xs+x\,g_s\frac ys=0 .
$$

场点在:term[电流]{id="physics.electromagnetism.electric-current"}外面时，被积函数光滑，散度可以移进积分号（[积分号下求导](lesson:math.analysis.parameter-integrals#thm-leibniz-rule)）。各个电流元的贡献相加，散度仍是零。场点在电流里面时，被积函数有奇点，散度不能这样移进去。结论仍然成立，要换一种办法证，这里不证。
:::

和:term[静电场]{id="physics.electromagnetism.electric-field"}对照：

- 静电场：$\divg\vb E=\frac{\rho}{\varepsilon_0}$，$\curl\vb E=0$。源是:term[电荷]{id="physics.electromagnetism.electric-charge"}，:term[电场线]{id="physics.electromagnetism.field-line"}（electric field line）在电荷上开始或终止，不绕圈。
- 静磁场：$\divg\vb B=0$，$\curl\vb B=\mu_0\vb J$。它没有「源」，:term[磁场线]{id="physics.electromagnetism.magnetic-field-line"}（magnetic field line）绕着电流转圈。

${\curl\vb B=\mu_0\vb J}$还对电流提出了要求。旋度的散度恒为零（见[向量微分恒等式](lesson:math.vector-calculus.vector-identities)），所以

$$
\divg\vb J=\frac{1}{\mu_0}\divg(\curl\vb B)=0 ,
$$

这正是恒定电流的条件。

::anchor{id="def-magnetic-flux"}
磁场穿过一个曲面$S$的通量${\Phi=\int_S\vb B\cdot\dd\vb a}$叫作:term[磁通量]{id="physics.electromagnetism.magnetic-flux"}（magnetic flux），单位是韦伯（weber），记作$\mathrm{Wb}$，$1\,\mathrm{Wb}=1\,\mathrm{T\,m^2}$。由${\divg\vb B=0}$和高斯公式（divergence theorem），穿过任何闭合曲面的磁通量都是零。

读法：磁通量量的是穿过曲面的磁场线的净条数。对闭合曲面，穿进去多少条，就穿出来多少条，磁场线不会在里面开始或终止。

为什么这样定义：以同一条闭合曲线为边界的两个曲面，合起来围成闭合曲面。所以法线方向取得一致时，穿过它们的磁通量相同。这样就可以说「穿过这条曲线的磁通量」，不必指明是哪个曲面。讲:term[电磁感应]{id="physics.electromagnetism.electromagnetic-induction"}（electromagnetic induction）时要用到这一点（见[法拉第电磁感应定律](lesson:physics.electromagnetism.faraday-law)）。

边界情况：磁铁里面也有磁场。磁场线在磁铁外从 N 极到 S 极，在里面从 S 极回到 N 极。用闭合曲面把 N 极包起来，磁通量照样是零。

::anchor{id="def-monopole"}
能单独发出或吸收磁场线的「磁荷」（magnetic charge），叫作:term[磁单极子]{id="physics.electromagnetism.magnetic-monopole"}（magnetic monopole）。${\divg\vb B=0}$说的正是没有磁单极子。

读法：找不到单独的 N 极或 S 极。把一根磁铁截成两段，得到的是两根短磁铁，每一根都有 N 极和 S 极。

为什么这样定义：${\divg\vb E=\frac{\rho}{\varepsilon_0}}$里电荷是电场的源。如果自然界有磁荷，它就会出现在$\divg\vb B$的右边。

1931 年狄拉克（Paul Dirac）指出，只要宇宙中有一个磁单极子，所有的电荷就都必须是某个最小单位的整数倍。可是实验至今没有找到磁单极子。

### 对称电流的磁场

::anchor{id="thm-thick-wire"}
定理（粗导线的:term[磁场]{id="physics.electromagnetism.magnetic-field"}）：半径为$a$的无限长直圆柱导线里，:term[电流]{id="physics.electromagnetism.electric-current"}$I$均匀分布在横截面上，导线没有磁性。离轴$s$处的磁场沿$\uv\psi$，导线外$B=\frac{\mu_0I}{2\pi s}$，导线内$B=\frac{\mu_0Is}{2\pi a^2}$。

读法：从轴线往外走，磁场先按比例变强，到导线表面最强，出了导线再逐渐变弱。在外面，粗导线和细导线的磁场一样。

:::proof
**证明思路**：电流分布绕轴转动、沿轴平移都不变，磁场的大小只和$s$有关。

再由:term[毕奥-萨伐尔定律]{id="physics.electromagnetism.biot-savart-law"}看方向。每个:term[电流元]{id="physics.electromagnetism.current-element"}的磁场都垂直于$\uv z$，没有轴向分量。取轴线和场点所在的平面，关于它对称的两个电流元，$\uv s$分量互相抵消。所以磁场只有$\uv\psi$分量。

取以轴为心、半径为$s$的圆作安培回路，$\oint\vb B\cdot\dd\vb l=2\pi sB$。导线外，穿过的电流是$I$。导线内，穿过的是$I\frac{s^2}{a^2}$。代入:term[安培环路定理]{id="physics.electromagnetism.ampere-law"}即得。
:::

::anchor{id="thm-solenoid"}
定理（长线圈内外的磁场）：导线密绕成的长圆筒形线圈叫作:term[螺线管]{id="physics.electromagnetism.solenoid"}（solenoid）。把它看成一圈圈紧挨着的圆电流，每单位长度$n$匝，通有电流$I$，管子无限长。管内的磁场沿轴、处处等于$\mu_0nI$，和到轴的距离无关，管外的磁场为零。

读法：管子粗一些、细一些，管内的磁场都一样强，起作用的是绕得多密、电流多大。单独一个圆线圈却不是这样：通同样的电流，它越大，圆心处的磁场越弱。

:::proof
**证明思路**：这些圆电流绕轴转动、沿轴平移都不变。由毕奥-萨伐尔定律可以看出，磁场沿轴，大小只和$s$有关。取一个矩形安培回路，两条边平行于轴、长为$l$。另两条边和磁场垂直，对积分没有贡献。

两条长边都在管外时，没有电流穿过回路，所以两边的磁场相等。离管很远处磁场趋于零，因此管外处处为零。

一条长边在管内、一条在管外时，穿过的电流是$nlI$，所以$Bl=\mu_0nlI$，$B=\mu_0nI$。管内的那条边不论离轴多远，结果都一样。
:::

::anchor{id="thm-toroid"}
定理（:term[螺绕环]{id="physics.electromagnetism.toroid"}（toroid）的磁场）：$N$匝导线均匀密绕在一个环上，做成螺绕环，通有电流$I$，每一匝都看成过对称轴的平面里的闭合回路。环内离对称轴$s$处的磁场沿环的方向，大小是$\frac{\mu_0NI}{2\pi s}$，环外的磁场为零。

读法：把螺线管弯过来，首尾相接，磁场就全部关在环里。环内靠近对称轴的一侧匝数排得密，磁场也强些。

:::proof
**证明思路**：由对称性，磁场绕着对称轴转，大小在以轴为心的圆上处处相同。取这样一个半径为$s$的圆作安培回路。

回路在环内时，穿过它的是$N$匝导线，每匝电流$I$，所以$2\pi sB=\mu_0NI$。

回路在环外时，或者没有导线穿过，或者每匝穿过两次，一进一出，代数和为零。所以环外$B=0$。
:::

环的截面比$s$小得多时，环内的磁场近似均匀，$B\approx\mu_0nI$，$n=\frac{N}{2\pi s}$，和螺线管一样。

三个结果都没有真的去积分。捷径靠的是两步：先由对称性看出磁场的方向和大小怎样变，再数一数回路里穿过多少电流。

## 几何图像

![有限长螺线管过轴截面上的磁场线：管内几乎是均匀的平行线，从一端出来，在管外散开、绕到另一端进去](solenoid.svg)

图里是一个有限长的:term[螺线管]{id="physics.electromagnetism.solenoid"}，长度是半径的$4$倍，绕$20$匝。画的是过轴线的截面上的:term[磁场线]{id="physics.electromagnetism.magnetic-field-line"}，由:term[毕奥-萨伐尔定律]{id="physics.electromagnetism.biot-savart-law"}对$20$匝线圈逐一求和算出。上排导线截面里的:term[电流]{id="physics.electromagnetism.electric-current"}垂直纸面向外，下排向里，管内的:term[磁场]{id="physics.electromagnetism.magnetic-field"}向右。

管内中段的磁场线几乎是等距的平行线，磁场均匀。磁场线从右端出来，在管外散开，绕回左端进去，伸出画框的部分在框外绕回来。

管外的磁场线稀疏得多。管越长，中段外面的磁场越弱，无限长时就是零。

:::anim{component="vector-field-2d"}
field: { x: "-y / max(x^2 + y^2, R^2)", y: "x / max(x^2 + y^2, R^2)" }
range: { x: [-3, 3], y: [-3, 3] }
dt: 0.02
particles: 300
sliders:
  - name: R
    min: 0.5
    max: 2
    step: 0.25
    default: 1
    label: |
      导线的半径$R$
:::

动画画的是一根电流均匀分布的粗导线在横截面上的磁场。电流垂直屏幕向外，总电流不随滑块变。

导线里，磁场和离轴的距离$s$成正比，越往外越强。每往外一圈，就多包住一些电流，旋度${\curl\vb B=\mu_0\vb J}$不为零。

导线外，磁场按$\frac1s$减弱，一圈的周长按$s$增长。沿每一圈的积分都是$\mu_0I$，$\curl\vb B=0$。

把它和[高斯定律的微分形式](lesson:physics.electromagnetism.gauss-differential)一节里带电圆柱的:term[电场]{id="physics.electromagnetism.electric-field"}对比：大小变化的样子相同，电场沿半径向外，磁场绕着轴转。

## 例题

### 例 1　同轴电缆的磁场

同轴电缆中间是一根半径为$a$的实心圆柱:term[导体]{id="physics.electromagnetism.conductor"}（conductor），:term[电流]{id="physics.electromagnetism.electric-current"}$I$均匀分布在它的横截面上。外面是半径为$b$的薄导体圆筒，带着大小相同、方向相反的电流。求各处的:term[磁场]{id="physics.electromagnetism.magnetic-field"}。

**为什么想到这么做**：电流分布有轴对称，磁场沿$\uv\psi$、大小只和$s$有关。以轴为心的圆是合适的安培回路，只要数清楚每个回路穿过多少电流。

**推导**：分三个区域。

- $s<a$：穿过的电流是$I\frac{s^2}{a^2}$，$B=\frac{\mu_0Is}{2\pi a^2}$。
- $a<s<b$：穿过$I$，$B=\frac{\mu_0I}{2\pi s}$。
- $s>b$：内外导体的电流一正一负，穿过的电流是零，$B=0$。

所以同轴电缆的磁场全部关在外筒里面，不干扰外面。电视信号线、网络设备的射频线常做成这个样子，这是原因之一。

### 例 2　无限大的平面电流

无限大的平面上有均匀的:term[面电流密度]{id="physics.electromagnetism.current-density"}（surface current density）$\vb K$，即每单位宽度的:term[电流]{id="physics.electromagnetism.electric-current"}是$K$。求平面两侧的:term[磁场]{id="physics.electromagnetism.magnetic-field"}。

**为什么想到这么做**：取平面为$xy$平面，电流沿$x$方向。先由:term[毕奥-萨伐尔定律]{id="physics.electromagnetism.biot-savart-law"}看方向。磁场垂直于电流，没有$x$分量。场点两侧对称的两股电流，产生的$z$分量互相抵消。

所以磁场沿$\pm y$方向。设想把整个平面绕$x$轴转半圈，电流分布不变，上下两侧却对调了。所以离平面一样远时，两侧的磁场大小相同、方向相反。

取一个跨过平面的矩形安培回路，两条边平行于$y$轴、长为$l$，到平面的距离相同。

**推导**：回路穿过的电流是$Kl$。两条长边上的磁场大小相同、方向相反，绕行时方向也相反，两份相加，积分是$2Bl$。所以

$$
2Bl=\mu_0Kl,\qquad B=\frac{\mu_0K}{2} ,
$$

和到平面的距离无关。用右手定则，平面上方的磁场沿$-y$方向，下方沿$+y$方向。离平面再远，磁场也不减弱，因为平面是无限大的。真的平板只在离它很近、又不靠边的地方才像这样。

再看两块平行的平面，电流大小相同、方向相反。中间的磁场相加，是$\mu_0K$，外面抵消为零。这正是把:term[螺线管]{id="physics.electromagnetism.solenoid"}压扁后的样子，$K=nI$。

## 常见误区

- 「:term[安培环路定理]{id="physics.electromagnetism.ampere-law"}里的:term[磁场]{id="physics.electromagnetism.magnetic-field"}只由回路包住的:term[电流]{id="physics.electromagnetism.electric-current"}产生。」回路上每一点的磁场由所有的电流产生。只是外面的电流对磁场沿整个回路的积分没有贡献。
- 「$\oint\vb B\cdot\dd\vb l=0$，所以回路上的磁场处处为零。」积分为零只说明正负抵消。例如回路不包住一根直导线时，回路上的磁场并不为零。
- 「用安培环路定理总能求出磁场。」电流恒定，定理就成立。要用它求磁场，还得有足够的对称性，找得到合适的安培回路。对称性不够时会出什么问题，见第 8 题。
- 「:term[螺线管]{id="physics.electromagnetism.solenoid"}外的磁场严格为零。」这说的是无限长、由一圈圈圆电流组成的理想螺线管。有限长的螺线管外有磁场（几何图像）。真的导线绕成螺旋线，和一圈圈的圆还有一点差别，见第 5 题。
