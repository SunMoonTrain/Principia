---
id: physics.thermal-physics.phase-transitions
title: |
  相变与克拉珀龙方程
goal: |
  会由两相的化学势相等推出克拉珀龙方程，并用它分析相图上的相平衡曲线。
prerequisites: [physics.thermal-physics.chemical-potential]
minutes: 42
summary: |
  一种物质的两相平衡共存时化学势相等；$\Delta V\ne0$时相平衡曲线的斜率$\dv pT=\frac L{T\Delta V}$。
status: reviewed
---

## 这一节要回答的问题

高压锅里的水，过了$100\,^\circ\mathrm C$还不沸腾（boiling）。压强（pressure）一大，水就更难变成水蒸气。冰却正好相反：加了压，不到$0\,^\circ\mathrm C$就熔化（melting）。

同样是加压，为什么沸腾的:term[温度]{id="physics.thermal-physics.temperature"}（temperature）升高，熔化的温度却降低？冰、水、水蒸气又在什么条件下能同时存在？

## 讲解

### 相与相变

抽去空气的保温瓶里，冰块漂在水上，水面上方是水蒸气。三者之间分界清楚。

::anchor{id="def-phase"}
物质里各处性质相同、和其余部分有明确分界的部分，叫作:term[相]{id="physics.thermal-physics.phase"}（phase）。物质从一个相变成另一个相，叫作:term[相变]{id="physics.thermal-physics.phase-transition"}（phase transition），如熔化、汽化（vaporization）、升华（sublimation）。

读法：相说的是物质处在哪一种样子，不是有几块。

为什么这样定义：两相共存时，整体不均匀，每一相却均匀。所以各相可以单独当作一个:term[开放系统]{id="physics.thermal-physics.open-system"}（open system）。边界情况：几块冰合起来仍是一个相。几种气体混成的空气，也只是一个相。

### 相平衡与相图

上面那瓶放久了，冰和水不再增减，水蒸气的压强也不再变。

两:term[相]{id="physics.thermal-physics.phase"}能交换能量、体积和分子。设不计重力，只做体积变化的功。由[化学势与开放系统](lesson:physics.thermal-physics.chemical-potential#thm-mu-flow)，平衡共存时有三样东西相等：:term[温度]{id="physics.thermal-physics.temperature"}、压强和:term[化学势]{id="physics.thermal-physics.chemical-potential"}（chemical potential）。

要是温度、压强都相同，化学势却不同，:term[总熵]{id="physics.thermal-physics.entropy"}（total entropy）的改变就只剩粒子那一项。分子从化学势高的一相跑到低的一相。

::anchor{id="def-phase-equilibrium"}
一种物质两相共存的:term[平衡态]{id="physics.thermal-physics.equilibrium-state"}（equilibrium state）叫作:term[相平衡]{id="physics.thermal-physics.phase-equilibrium"}（phase equilibrium），这时两相的温度、压强、化学势分别相等。以温度为横轴、压强为纵轴，两相能平衡共存的点连成的曲线，叫作:term[相平衡曲线]{id="physics.thermal-physics.coexistence-curve"}（coexistence curve，也叫共存曲线）。液气、固液、固气之间的，分别叫汽化曲线（vaporization curve）、熔化曲线（melting curve）、升华曲线（sublimation curve）。汽化曲线、升华曲线上的压强，叫作液体、固体在这一温度的:term[饱和蒸气压]{id="physics.thermal-physics.saturated-vapor-pressure"}（saturated vapor pressure）。

读法：曲线上的每一点，是两相能长久共处的一组温度和压强。

为什么这样定义：两相记作甲、乙，化学势相等只是一个方程，

$$
\mu_{\text{甲}}(T,p)=\mu_{\text{乙}}(T,p) .
$$

温度给定，压强一般就定了，所以共存的点连成曲线，饱和蒸气压也就只随温度变。曲线两侧，化学势低的那一相稳定。反例：冰块放进温水，两相共存，冰却在化，不是相平衡。

::anchor{id="def-phase-diagram"}
在温度-压强图上画出各条相平衡曲线、标出各相稳定的区域，这样的图叫作:term[相图]{id="physics.thermal-physics.phase-diagram"}（phase diagram）。

读法：它像一张地图。给定温度和压强，找到那一点，就知道是哪一相（几何图像）。

为什么这样定义：加热是往右走，加压是往上走。穿过一条曲线，就发生一次:term[相变]{id="physics.thermal-physics.phase-transition"}。它和常微分方程的:term[相图]{id="math.ode.phase-portrait"}（phase portrait）不是一回事。边界情况：曲线上的一点定不下两相各占多少。

多数物质的三条相平衡曲线交于一点，叫作:term[三相点]{id="physics.thermal-physics.triple-point"}（triple point），在那里三相能平衡共存。两相共存时，温度和压强还有一个能自由取值。三相共存要三个化学势都相等：

$$
\mu_{\text{固}}=\mu_{\text{液}}=\mu_{\text{气}} .
$$

这是两个方程，温度、压强就都定死了。水的三相点是$273.16\,\mathrm K$、$611.66\,\mathrm{Pa}$。这就回答了开头的第二问：冰、水、水蒸气长久共处的温度和压强，只有这一组。

熔点（melting point）、沸点（boiling point）却随压强变。所以[温度与热平衡](lesson:physics.thermal-physics.temperature#def-gas-thermometer)说，三相点比冰点（ice point）容易准确地复现。

### 临界点

室温下的二氧化碳，压到约$6\times10^6\,\mathrm{Pa}$就液化（liquefaction）了，见[理想气体状态方程](lesson:physics.thermal-physics.ideal-gas-law)。可是高于约$31\,^\circ\mathrm C$，压强再大也看不到液面。

::anchor{id="def-critical-point"}
:term[汽化曲线]{id="physics.thermal-physics.coexistence-curve"}在高温一端终止的那一点，叫作:term[临界点]{id="physics.thermal-physics.critical-point"}（critical point）。这一点的:term[温度]{id="physics.thermal-physics.temperature"}叫作:term[临界温度]{id="physics.thermal-physics.critical-temperature"}（critical temperature），记作$T_{\mathrm c}$。

读法：沿汽化曲线往高温走，液体和它的蒸气越来越像，到临界点就分不出来了。

为什么这样定义：温度高于$T_{\mathrm c}$时，加多大的压强，也分不成液、气两:term[相]{id="physics.thermal-physics.phase"}。气体要液化，得先冷到临界温度以下。

两个例子：

- 二氧化碳的临界点约在$31.0\,^\circ\mathrm C$、$7.38\,\mathrm{MPa}$。
- 水的临界点约在$647\,\mathrm K$、$22.1\,\mathrm{MPa}$。

边界情况：水的汽化曲线低温一端停在:term[三相点]{id="physics.thermal-physics.triple-point"}，那不是临界点。

### 克拉珀龙方程

:term[相平衡曲线]{id="physics.thermal-physics.coexistence-curve"}往哪边倾、有多陡，要看它的斜率。

单一成分的一个:term[相]{id="physics.thermal-physics.phase"}处在:term[平衡态]{id="physics.thermal-physics.equilibrium-state"}时，${\mu=\frac GN}$，$G$是:term[吉布斯自由能]{id="physics.thermal-physics.gibbs-free-energy"}（Gibbs free energy），见[化学势与开放系统](lesson:physics.thermal-physics.chemical-potential#thm-g-mu-n)。粒子数不变，把${\dd G=-S\dd T+V\dd p}$两边除以$N$，就读出

$$
\pdvc\mu Tp=-\frac SN ,\qquad \pdvc\mu pT=\frac VN .
$$

沿曲线，${\mu_{\text{甲}}-\mu_{\text{乙}}=0}$始终成立。[多元复合函数的链式法则](lesson:math.vector-calculus.multivariable-chain-rule#thm-chain-rule)里，隐函数（implicit function）的求导公式是${y'=-\frac{F_x}{F_y}}$。用到这里，

$$
\dv pT=\frac{\frac{S_{\text{甲}}}{N_{\text{甲}}}-\frac{S_{\text{乙}}}{N_{\text{乙}}}}{\frac{V_{\text{甲}}}{N_{\text{甲}}}-\frac{V_{\text{乙}}}{N_{\text{乙}}}} .
$$

分母是两相中每个粒子的体积之差，要求不为零。$\mu$的偏导数（partial derivative）默认连续，这时曲线的存在由:term[隐函数定理]{id="math.vector-calculus.implicit-function-theorem"}（implicit function theorem）保证，见[反函数定理与隐函数定理](lesson:math.vector-calculus.inverse-implicit)。

分子里是:term[熵]{id="physics.thermal-physics.entropy"}（entropy）之差，不好直接量，要换成好量的东西。冰在$0\,^\circ\mathrm C$熔化时吸热，:term[温度]{id="physics.thermal-physics.temperature"}却不变，见[热力学第一定律](lesson:physics.thermal-physics.first-law)的误区。吸了多少热，是量得出来的。

::anchor{id="def-latent-heat"}
一定量的物质在两相能平衡共存的温度、压强下，从一相变成另一相，吸收的:term[热量]{id="physics.thermal-physics.heat"}（heat）叫作:term[潜热]{id="physics.thermal-physics.latent-heat"}（latent heat），记作$L$，每摩尔的记作$L_{\mathrm m}$。汽化、熔化、升华的，分别叫作汽化热（heat of vaporization）、熔化热（heat of fusion）、升华热（heat of sublimation）。

读法：潜热是换一个相要付的热，付的时候温度计不动。

为什么这样定义：压强不变，两相处于:term[相平衡]{id="physics.thermal-physics.phase-equilibrium"}时，吸了热，温度却不变，所以叫「潜」。:term[热容]{id="physics.thermal-physics.heat-capacity"}（heat capacity）在这里说不出是多少，见[热容与焓](lesson:physics.thermal-physics.heat-capacity#def-heat-capacity)的定义和第 7 题。所以改问：变一定量的物质，要吸多少热。这里的$L$不是[气体动理论](lesson:physics.thermal-physics.kinetic-theory)的盒长。

边界情况：也有没有潜热的:term[相变]{id="physics.thermal-physics.phase-transition"}。例如铁升温到约$1043\,\mathrm K$时，失去:term[铁磁性]{id="physics.electromagnetism.ferromagnetism"}（ferromagnetism），见[伊辛模型与平均场近似](lesson:physics.thermal-physics.ising-model#def-continuous-transition)。

潜热和熵的增加，只差一个因子$T$。压强不变、只做体积变化的功时，吸的热等于:term[焓]{id="physics.thermal-physics.enthalpy"}（enthalpy）的增加，${L=\Delta H}$。两相的:term[化学势]{id="physics.thermal-physics.chemical-potential"}相等，由${G=\mu N}$，把分子从一相挪到另一相，$G$不变。所以

$$
\Delta G=\Delta H-T\Delta S=0 ,\qquad L=T\Delta S .
$$

::anchor{id="thm-clapeyron"}
定理：只做体积变化的功，一种物质的两相沿相平衡曲线共存，一定量的物质从乙相变成甲相时吸收潜热$L$、体积增加${\Delta V\ne0}$，则曲线的斜率${\dv pT=\frac L{T\Delta V}}$。这叫作:term[克拉珀龙方程]{id="physics.thermal-physics.clapeyron-equation"}（Clapeyron equation）。

读法：曲线有多陡，看换一相要吸多少热、体积变多少。温度和潜热一样时，体积变得越少，曲线越陡。

:::proof
**证明思路**：上面的分式，分子、分母同乘以变过去的粒子数，就是$\frac{\Delta S}{\Delta V}$。再代入${\Delta S=\frac LT}$。

反过来从甲变到乙，$L$、$\Delta V$一起变号，斜率不变。
:::

现在回答开头的第一问。汽化、冰的熔化都吸热，$L$是正的，曲线往哪边倾，只看$\Delta V$的正负。

- 水变成水蒸气，体积大增，${\Delta V>0}$，斜率是正的。所以加压使沸点升高。
- 平常的冰密度比水小，熔化时${\Delta V<0}$，斜率是负的。所以加压使熔点降低（例 1）。

汽化曲线有多陡，算一算就知道。用[热容与焓](lesson:physics.thermal-physics.heat-capacity)例 1 的数，按每千克代，$100\,^\circ\mathrm C$时

$$
\dv pT\approx\frac{2.26\times10^6\,\mathrm J}{373\,\mathrm K\times(1.70-0.001)\,\mathrm{m^3}}\approx3.6\,\mathrm{kPa/K} .
$$

在$100\,^\circ\mathrm C$附近，大气压（atmospheric pressure）低$3.6\,\mathrm{kPa}$，沸点约低$1\,\mathrm K$。所以高山上的水，不到$100\,^\circ\mathrm C$就开了。

## 几何图像

![水的相图示意，不按比例。横轴是温度 T，纵轴是压强 p。三条曲线旁边用蓝色标着各自的名字，它们交于一个圆点，圆点旁边标着三相点和 273.16 K、611.66 Pa。熔化曲线从这一点几乎竖直向上、略向左倾，左边是固（冰），右边是液（水）；汽化曲线从这一点向右上弯，停在另一个圆点，旁边标着临界点和 647 K、22.1 MPa，曲线上方是液，下方是气（水蒸气）；升华曲线从三相点向左下延伸，上方是固，下方是气。一条水平虚线标着 1 标准大气压，它和熔化曲线、汽化曲线各交于一个圆点，分别标着熔点、沸点](water-phase-diagram.svg)

这是水的:term[相图]{id="physics.thermal-physics.phase-diagram"}，示意，不按比例。三条:term[相平衡曲线]{id="physics.thermal-physics.coexistence-curve"}交于:term[三相点]{id="physics.thermal-physics.triple-point"}，汽化曲线停在:term[临界点]{id="physics.thermal-physics.critical-point"}。熔化曲线略向左倾，这就是加压使冰的熔点降低。

沿 1 标准大气压（standard atmosphere）的虚线加热冰，先穿过熔化曲线，再穿过汽化曲线。这就是先熔化，再沸腾。

## 例题

### 例 1　冰点为什么比三相点低$0.01\,\mathrm K$

冰的密度取$917\,\mathrm{kg/m^3}$，水取$1000\,\mathrm{kg/m^3}$，冰的:term[熔化热]{id="physics.thermal-physics.latent-heat"}是每千克$3.34\times10^5\,\mathrm J$。求:term[三相点]{id="physics.thermal-physics.triple-point"}附近熔点随压强的变化率$\dv Tp$。压强从三相点升到 1 标准大气压时，熔点改变多少？

**为什么想到这么做**：$\dv Tp$是:term[熔化曲线]{id="physics.thermal-physics.coexistence-curve"}斜率的倒数，用:term[克拉珀龙方程]{id="physics.thermal-physics.clapeyron-equation"}就能算，按每千克代数。压强只升约一个大气压，$\dv Tp$可以当作不变。

**推导**：每千克冰熔化时，体积的增加是

$$
\Delta V=\Bigl(\frac1{1000}-\frac1{917}\Bigr)\,\mathrm{m^3}\approx-9.05\times10^{-5}\,\mathrm{m^3} .
$$

代入${T=273.16\,\mathrm K}$，

$$
\dv Tp=\frac{T\Delta V}L\approx-7.40\times10^{-8}\,\mathrm{K/Pa} .
$$

压强升高约$1.01\times10^5\,\mathrm{Pa}$，熔点降低约$0.0075\,\mathrm K$。

量冰点时，水里还溶有空气，又使它降低约$0.0025\,\mathrm K$。两样合起来，就是[温度与热平衡](lesson:physics.thermal-physics.temperature)说的「冰点比三相点低约$0.01\,\mathrm K$」。

加上整整一个大气压，熔点才动了不到百分之一度。平时不必操心气压高低，冰点差不多总在同一处。
