---
id: physics.electromagnetism.electric-displacement
title: |
  电位移与线性电介质
goal: |
  会用电位移$\vb{D}$和高斯定律处理有电介质的问题，并求填充电介质后的电容。
prerequisites: [physics.electromagnetism.polarization, physics.electromagnetism.capacitors]
minutes: 45
summary: |
  电位移的散度只由自由电荷决定；线性电介质里$\vb D=\varepsilon\vb E$。
status: reviewed
---

## 这一节要回答的问题

电脑的电路板上有一种陶瓷:term[电容器]{id="physics.electromagnetism.capacitor"}（capacitor），只有米粒大小，长 2 毫米，宽 1.25 毫米。它的:term[电容]{id="physics.electromagnetism.capacitance"}（capacitance）却有 20 微法。

两片金属隔开 1 微米，中间是真空，要凑出 20 微法，每片得有两平方米多，像一床被单。它是怎么塞进一粒米里的？

金属之间填了:term[电介质]{id="physics.electromagnetism.dielectric"}（dielectric）。可是电介质里有:term[束缚电荷]{id="physics.electromagnetism.bound-charge"}（bound charge），它由:term[电场]{id="physics.electromagnetism.electric-field"}（electric field）决定，事先不知道。能不能把它「藏」起来，只用我们放上去的:term[自由电荷]{id="physics.electromagnetism.free-charge"}（free charge）写:term[高斯定律]{id="physics.electromagnetism.gauss-law"}（Gauss's law）？

## 讲解

### 电位移

:term[电介质]{id="physics.electromagnetism.dielectric"}里的:term[电荷]{id="physics.electromagnetism.electric-charge"}（electric charge）分成两种：

- :term[自由电荷]{id="physics.electromagnetism.free-charge"}，体密度是$\rho_{\mathrm f}$。
- :term[束缚电荷]{id="physics.electromagnetism.bound-charge"}，体密度是${\rho_{\mathrm b}=-\divg\vb P}$，$\vb P$是:term[极化强度]{id="physics.electromagnetism.polarization"}（polarization density）。

[高斯定律的微分形式](lesson:physics.electromagnetism.gauss-differential)管的是全部电荷：

$$
\varepsilon_0\divg\vb E=\rho_{\mathrm f}+\rho_{\mathrm b}=\rho_{\mathrm f}-\divg\vb P .
$$

把含$\vb P$的一项移到左边，得${\divg(\varepsilon_0\vb E+\vb P)=\rho_{\mathrm f}}$。右边只剩下自由电荷。

::anchor{id="def-displacement"}
${\vb D=\varepsilon_0\vb E+\vb P}$叫作:term[电位移]{id="physics.electromagnetism.electric-displacement"}（electric displacement），单位是$\mathrm{C/m^2}$。

读法：把:term[电场]{id="physics.electromagnetism.electric-field"}和极化合成一个矢量，束缚电荷就不再出现在方程里。

为什么这样定义：$\vb D$的散度只由自由电荷决定，而自由电荷是我们放上去、能控制的。束缚电荷的影响被吸收进了$\vb D$。

边界情况：真空里${\vb P=\vb 0}$，${\vb D=\varepsilon_0\vb E}$。

「位移」是麦克斯韦（James Clerk Maxwell）留下的名字。他当时设想，电场让介质里的电荷发生位移。$\vb D$是一个场，不是某个东西挪动的距离。

::anchor{id="thm-gauss-d"}
定理（有电介质时的:term[高斯定律]{id="physics.electromagnetism.gauss-law"}）：${\divg\vb D=\rho_{\mathrm f}}$。积分形式是${\oint_S\vb D\cdot\dd\vb a=Q_{\mathrm f,\text{内}}}$，右边是闭合曲面$S$里自由电荷的总和。

证明思路：微分形式由上面的推导得出。对任意区域积分，用散度定理（divergence theorem），就得到积分形式。

读法：穿出一个闭合曲面的$\vb D$有多少，只要数里面的自由电荷，束缚电荷不用管。

要小心：定理说的只是$\vb D$的散度和通量。$\vb D$本身是不是也只由自由电荷决定，见第 7 题。

自由电荷和电介质的分布都有足够好的对称性时（平面、球、圆柱），可以放心像以前求电场那样，由自由电荷直接求出$\vb D$。

### 线性电介质

::anchor{id="def-linear-dielectric"}
很多:term[电介质]{id="physics.electromagnetism.dielectric"}里，:term[电场]{id="physics.electromagnetism.electric-field"}不太强时，:term[极化强度]{id="physics.electromagnetism.polarization"}和电场成正比，${\vb P=\varepsilon_0\chi_{\mathrm e}\vb E}$。这样的电介质叫作:term[线性电介质]{id="physics.electromagnetism.linear-dielectric"}（linear dielectric），无量纲的比例系数$\chi_{\mathrm e}$叫作:term[电极化率]{id="physics.electromagnetism.electric-susceptibility"}（electric susceptibility）。这里的$\vb E$是总电场，:term[束缚电荷]{id="physics.electromagnetism.bound-charge"}产生的那一份也算在内。

读法：电场加倍，极化也加倍。$\chi_{\mathrm e}$越大，同样的电场里极化得越厉害。

为什么这样定义：每个分子平均的:term[电偶极矩]{id="physics.electromagnetism.dipole-moment"}（electric dipole moment）和电场成正比。对原子来说，比例系数就是[电介质与极化](lesson:physics.electromagnetism.polarization#def-polarizability)里的:term[极化率]{id="physics.electromagnetism.polarizability"}（polarizability）。单位体积里加起来，也就和电场成正比。有了$\chi_{\mathrm e}$，就不必再管单个的分子。

边界情况：有些晶体里，极化的难易和方向有关，$\vb P$和$\vb E$可以不在一条直线上。电场很强时，$\vb P$和$\vb E$不再成正比。这一节都不讨论。

::anchor{id="def-permittivity"}
线性电介质里，${\vb D=\varepsilon_0(1+\chi_{\mathrm e})\vb E=\varepsilon\vb E}$。${\varepsilon=\varepsilon_0(1+\chi_{\mathrm e})}$叫作这种电介质的:term[介电常量]{id="physics.electromagnetism.permittivity"}（permittivity），${\varepsilon_{\mathrm r}=1+\chi_{\mathrm e}=\frac{\varepsilon}{\varepsilon_0}}$叫作:term[相对介电常量]{id="physics.electromagnetism.relative-permittivity"}（relative permittivity）。

读法：$\varepsilon_{\mathrm r}$说的是，这种电介质的$\varepsilon$是真空的多少倍。

为什么这样定义：真空里$\varepsilon$就是[电荷与库仑定律](lesson:physics.electromagnetism.coulomb-law)里的$\varepsilon_0$。均匀的线性电介质填满空间时，把$\varepsilon_0$换成$\varepsilon$，很多公式形式不变。

边界情况：真空的$\varepsilon_{\mathrm r}$是 1。静电场里，别的物质都比 1 大。空气只大万分之几，常见的玻璃大约是 5 到 10，室温下的水约为$80$。

1837 年，法拉第（Michael Faraday）在两个同心金属球之间填进不同的物质，测过这个比值。他叫它「比感应容量」（specific inductive capacity），例如虫胶（shellac）约为空气的两倍。

::anchor{id="thm-filled-capacitor"}
定理（填满电介质的:term[电容器]{id="physics.electromagnetism.capacitor"}）：电容器两极板（plate）之间原来是真空，:term[电容]{id="physics.electromagnetism.capacitance"}是$C_0$。把两极板之间填满相对介电常量为$\varepsilon_{\mathrm r}$的均匀线性电介质，忽略边缘的电场，电容变成原来的$\varepsilon_{\mathrm r}$倍，${C=\varepsilon_{\mathrm r}C_0}$。

读法：同样的:term[电势差]{id="physics.electromagnetism.potential-difference"}（potential difference），极板上放得下更多:term[电荷]{id="physics.electromagnetism.electric-charge"}。

:::proof
**证明思路**：以平行板电容器为例，极板上的:term[自由电荷]{id="physics.electromagnetism.free-charge"}面密度是$\sigma_{\mathrm f}$。取跨过极板的扁圆柱面作:term[高斯面]{id="physics.electromagnetism.gaussian-surface"}（Gaussian surface），得${D=\sigma_{\mathrm f}}$，和有没有电介质无关。所以

$$
E=\frac D\varepsilon=\frac{\sigma_{\mathrm f}}{\varepsilon_{\mathrm r}\varepsilon_0} .
$$

同样的电荷，电场和电势差都变成原来的$\frac{1}{\varepsilon_{\mathrm r}}$，所以电容是$\varepsilon_{\mathrm r}$倍。球形、圆柱形电容器同理，只要电介质填满有电场的地方。
:::

电场变弱，是因为紧贴极板的电介质表面出现了异号的束缚电荷。在正极板那一侧，它的面密度是

$$
\sigma_{\mathrm b}=-P=-\frac{\varepsilon_{\mathrm r}-1}{\varepsilon_{\mathrm r}}\sigma_{\mathrm f} .
$$

它把极板上的电荷抵消掉一部分，净剩$\frac{\sigma_{\mathrm f}}{\varepsilon_{\mathrm r}}$。

现在可以回答开头的问题。陶瓷电容器里填的是钛酸钡（barium titanate）一类的材料，相对介电常量约 3000。同样隔开 1 微米、同样是 20 微法，需要的面积降到两平方米多的$\frac{1}{3000}$，约 750 平方毫米。

这个电容器的面积是 2.5 平方毫米。把三百来层金属和陶瓷交替叠起来、并联在一起，就够了。每层只有一两微米厚，总共不到一毫米。

这只是估算，钛酸钡的极化和电场并不严格成正比。

### 界面上的条件

两种:term[电介质]{id="physics.electromagnetism.dielectric"}的交界面上没有:term[自由电荷]{id="physics.electromagnetism.free-charge"}时，$\vb D$和$\vb E$各满足一个连接条件。

::anchor{id="thm-boundary"}
定理（电介质界面上的条件）：:term[静电场]{id="physics.electromagnetism.electric-field"}里，界面上没有自由电荷时，$\vb D$垂直于界面的分量连续，$\vb E$平行于界面的分量连续。

证明思路：

- 取跨过界面的扁圆柱面作:term[高斯面]{id="physics.electromagnetism.gaussian-surface"}，两个底面紧贴界面。里面没有自由电荷，${\oint\vb D\cdot\dd\vb a=0}$，所以两侧$\vb D$的法向分量相等。
- 取跨过界面的扁矩形回路，两条长边紧贴界面。静电场[沿闭合曲线的积分为零](lesson:physics.electromagnetism.electric-potential#thm-conservative)，所以两侧$\vb E$的切向分量相等。

读法：穿过界面时，$\vb D$垂直的那一份不变，$\vb E$平行的那一份不变。另外两份一般会跳。

边界情况：界面上有自由电荷时，第二条照样成立。第一条要改成$\vb D$的法向分量跳$\sigma_{\mathrm f}$。

两个条件合起来，斜着穿过界面的:term[电场线]{id="physics.electromagnetism.field-line"}（electric field line）会改变方向（p5）。

界面上一般还有:term[束缚电荷]{id="physics.electromagnetism.bound-charge"}。$\vb D$的法向分量连续，两边的$\varepsilon$却不同，所以$\vb E$的法向分量有跳跃。跳的那一份，正是束缚电荷的贡献。

## 几何图像

:::anim{component="function-plot"}
range: { x: [0, 3], y: [0, 1.3] }
functions:
  - expr: "1 - (1 + sign(x - 1))/2 * (1 - sign(x - 2))/2 * (1 - 1/k)"
    label: |
      电场$E$
  - expr: "1"
    label: |
      电位移$\frac{D}{\varepsilon_0}$
sliders:
  - name: k
    min: 1
    max: 5
    step: 0.5
    default: 2
    label: |
      相对介电常量$\varepsilon_{\mathrm r}$
:::

动画画的是:term[平行板电容器]{id="physics.electromagnetism.capacitor"}两极板之间的:term[电场]{id="physics.electromagnetism.electric-field"}和:term[电位移]{id="physics.electromagnetism.electric-displacement"}。横轴是到正极板的距离（图上写作$x$），以两板间隔的三分之一为单位。中间${1<x<2}$是一块:term[电介质]{id="physics.electromagnetism.dielectric"}板。纵轴以真空里的电场$\frac{\sigma_{\mathrm f}}{\varepsilon_0}$为单位。

$\vb D$垂直于板面，只由极板上的:term[自由电荷]{id="physics.electromagnetism.free-charge"}决定，处处相同。电场在电介质板里变成$\frac{1}{\varepsilon_{\mathrm r}}$，在两个表面上跳变。把:term[相对介电常量]{id="physics.electromagnetism.relative-permittivity"}拖到 1，电介质板就和真空一样了。

## 例题

### 例 1　电介质里的点电荷

绝缘油里悬着一颗带电的尘粒。把它当作:term[点电荷]{id="physics.electromagnetism.point-charge"}（point charge）$q$，把油当作伸到无限远的均匀:term[线性电介质]{id="physics.electromagnetism.linear-dielectric"}，:term[相对介电常量]{id="physics.electromagnetism.relative-permittivity"}为$\varepsilon_{\mathrm r}$。

求它周围的$\vb D$和$\vb E$，以及紧贴它的油里出现的:term[束缚电荷]{id="physics.electromagnetism.bound-charge"}总量。

**为什么想到这么做**：:term[电荷]{id="physics.electromagnetism.electric-charge"}和:term[电介质]{id="physics.electromagnetism.dielectric"}的分布都球对称。用有电介质时的:term[高斯定律]{id="physics.electromagnetism.gauss-law"}，只要:term[自由电荷]{id="physics.electromagnetism.free-charge"}就能求出$\vb D$。再由${\vb D=\varepsilon\vb E}$求:term[电场]{id="physics.electromagnetism.electric-field"}。

**推导**：取以$q$为中心、半径为$r$的球面，${D\cdot4\pi r^2=q}$。所以

$$
\vb D=\frac{q}{4\pi r^2}\uv r,\qquad \vb E=\frac{\vb D}{\varepsilon_{\mathrm r}\varepsilon_0}=\frac{1}{4\pi\varepsilon_0}\frac{q/\varepsilon_{\mathrm r}}{r^2}\uv r .
$$

这个电场，像是由一个大小为$\frac{q}{\varepsilon_{\mathrm r}}$的点电荷在真空里产生的。$\vb E$由全部电荷决定，所以紧贴着$q$的束缚电荷总量是

$$
\frac{q}{\varepsilon_{\mathrm r}}-q=-\frac{\varepsilon_{\mathrm r}-1}{\varepsilon_{\mathrm r}}q .
$$

它和$q$异号，把$q$裹在里面。从外面看，尘粒的电荷好像少了一截。

### 例 2　部分填充的平行板电容器

:term[平行板电容器]{id="physics.electromagnetism.capacitor"}的极板面积为$A$，间隔为$d$。平行地塞进一块:term[电介质]{id="physics.electromagnetism.dielectric"}板，面积也是$A$，厚${t<d}$，:term[相对介电常量]{id="physics.electromagnetism.relative-permittivity"}为$\varepsilon_{\mathrm r}$。求:term[电容]{id="physics.electromagnetism.capacitance"}。

**为什么想到这么做**：$\vb D$垂直于板面，由极板上的:term[自由电荷]{id="physics.electromagnetism.free-charge"}决定，在真空和电介质里大小都是$\sigma_{\mathrm f}$。两部分的:term[电场]{id="physics.electromagnetism.electric-field"}不同，:term[电势差]{id="physics.electromagnetism.potential-difference"}分段相加。

**推导**：真空部分${E=\frac{\sigma_{\mathrm f}}{\varepsilon_0}}$，总厚$d-t$。电介质里${E=\frac{\sigma_{\mathrm f}}{\varepsilon_{\mathrm r}\varepsilon_0}}$，厚$t$。所以

$$
\Delta\varphi=\frac{\sigma_{\mathrm f}}{\varepsilon_0}\Bigl(d-t+\frac{t}{\varepsilon_{\mathrm r}}\Bigr),\qquad
C=\frac{\sigma_{\mathrm f}A}{\Delta\varphi}=\frac{\varepsilon_0A}{d-t+t/\varepsilon_{\mathrm r}} .
$$

核对两头：填满时它是$\varepsilon_{\mathrm r}C_0$，不填时是$C_0$。它也等于两个电容器串联的结果。

电介质板靠近哪块极板，结果都一样，要紧的是空隙有多宽。$\varepsilon_{\mathrm r}$再大，电容也超不过$\frac{\varepsilon_0A}{d-t}$。所以陶瓷电容器的金属层要直接贴在陶瓷上，不能留缝。

## 常见误区

- 「有了:term[电介质]{id="physics.electromagnetism.dielectric"}，原来的:term[高斯定律]{id="physics.electromagnetism.gauss-law"}就不成立了。」${\oint\vb E\cdot\dd\vb a=\frac{Q_{\text{内}}}{\varepsilon_0}}$照样成立，只是$Q_{\text{内}}$要把:term[束缚电荷]{id="physics.electromagnetism.bound-charge"}也算进去。改用$\vb D$，是为了不必先知道束缚电荷。
- 「电介质里的:term[电场]{id="physics.electromagnetism.electric-field"}总是没有电介质时的$\frac{1}{\varepsilon_{\mathrm r}}$。」:term[自由电荷]{id="physics.electromagnetism.free-charge"}不变时，有两种情形是这样：电介质填满有电场的地方，或者是一块垂直于电场的板。板平行于电场时，切向分量连续，板里和紧贴着的外面一样强。
- 「$\varepsilon_{\mathrm r}$越大，:term[电容器]{id="physics.electromagnetism.capacitor"}储存的能量越多。」要看什么不变。带电量不变时，${U=\frac{Q^2}{2C}}$反而变小。接在电源上，:term[电势差]{id="physics.electromagnetism.potential-difference"}不变，${U=\frac12C(\Delta\varphi)^2}$才变大。
- 「:term[相对介电常量]{id="physics.electromagnetism.relative-permittivity"}可以小于 1。」静电场里不行。极化总是顺着电场，${\chi_{\mathrm e}>0}$，所以${\varepsilon_{\mathrm r}>1}$。
