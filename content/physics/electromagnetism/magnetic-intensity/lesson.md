---
id: physics.electromagnetism.magnetic-intensity
title: |
  磁场强度与线性磁介质
goal: |
  会用磁场强度$\vb{H}$和安培环路定理处理有磁介质的问题，并求线性磁介质里的磁场。
prerequisites: [physics.electromagnetism.magnetization, physics.electromagnetism.electric-displacement]
minutes: 57
summary: |
  恒定时，磁场强度的环量只由自由电流决定；线性磁介质里$\vb B=\mu\vb H$。
status: reviewed
---

## 这一节要回答的问题

把 500 匝漆包线均匀地绕在一个塑料圆环上，环的半径是 10 厘米。通上 0.2 安的:term[电流]{id="physics.electromagnetism.electric-current"}（electric current），环里的:term[磁场]{id="physics.electromagnetism.magnetic-field"}（magnetic field）约有万分之二特斯拉，只是地磁场的几倍。再换成同样大小的铁环，线圈和电流都不变，环里的磁场却能变成原来的一千倍左右。

铁环没有接电源，多出来的磁场从哪里来？铁里面的电流，没有电流表量得到。事先不知道它有多大，怎样算出环里的磁场？

## 讲解

### 磁场强度

:term[磁介质]{id="physics.electromagnetism.magnetic-material"}（magnetic material）里的:term[电流]{id="physics.electromagnetism.electric-current"}分成两种。一种是:term[自由电流]{id="physics.electromagnetism.free-current"}（free current）$\vb J_{\mathrm f}$，例如线圈里的电流，我们接上电源就能控制它。另一种是:term[束缚电流]{id="physics.electromagnetism.bound-current"}（bound current）${\vb J_{\mathrm b}=\curl\vb M}$，$\vb M$是:term[磁化强度]{id="physics.electromagnetism.magnetization"}（magnetization）。

麻烦在这里：束缚电流由磁化决定，磁化又由:term[磁场]{id="physics.electromagnetism.magnetic-field"}决定，事先不知道。:term[安培环路定理]{id="physics.electromagnetism.ampere-law"}（Ampère's circuital law）右边要数全部的电流，就没法直接用。

办法是把束缚电流移到左边去。[静磁场的散度和旋度](lesson:physics.electromagnetism.ampere-law#thm-ampere-differential)说

$$
\curl\vb B=\mu_0(\vb J_{\mathrm f}+\vb J_{\mathrm b})=\mu_0\vb J_{\mathrm f}+\mu_0\curl\vb M .
$$

两边除以$\mu_0$，再把含$\vb M$的一项移到左边，右边就只剩自由电流：

$$
\curl\Bigl(\frac{\vb B}{\mu_0}-\vb M\Bigr)=\vb J_{\mathrm f} .
$$

::anchor{id="def-h"}
${\vb H=\frac{\vb B}{\mu_0}-\vb M}$叫作:term[磁场强度]{id="physics.electromagnetism.magnetic-field-strength"}（magnetic field strength），单位是$\mathrm{A/m}$。

读法：磁场除以$\mu_0$，再扣掉磁化强度，剩下的就是$\vb H$。

为什么这样定义：它的旋度只由自由电流决定，束缚电流的影响被吸收进了$\vb H$。[电位移](lesson:physics.electromagnetism.electric-displacement#def-displacement)（electric displacement）吸收:term[束缚电荷]{id="physics.electromagnetism.bound-charge"}（bound charge），用的是同一个办法。

边界情况：真空里${\vb M=\vb 0}$，${\vb H=\frac{\vb B}{\mu_0}}$。

名字容易让人误会。这门课里「磁场」一律指:term[洛伦兹力]{id="physics.electromagnetism.lorentz-force"}（Lorentz force）里的$\vb B$，$\vb H$只叫磁场强度。19 世纪的人多把磁铁看成一对对:term[磁荷]{id="physics.electromagnetism.magnetic-monopole"}（magnetic charge），以为基本的场是$\vb H$，它才和:term[电场]{id="physics.electromagnetism.electric-field"}（electric field）对应。这个名字就是那时留下的。

::anchor{id="thm-ampere-h"}
定理（有磁介质时的安培环路定理）：电流恒定、场不随时间变时，${\curl\vb H=\vb J_{\mathrm f}}$。积分形式是${\oint_C\vb H\cdot\dd\vb l=I_{\mathrm f,\text{穿}}}$，右边是穿过以$C$为边界的曲面的自由电流。

读法：绕一圈把$\vb H$加起来，只要数自由电流，束缚电流有多大都不用管。

:::proof
**证明思路**：微分形式就是上面的推导。磁介质的表面上，$\vb M$突然变成零，$\curl\vb M$集中在那里，就是束缚面电流。它也一样被扣掉。

在任一以$C$为边界的曲面$S$上积分，用斯托克斯公式（Stokes' theorem），就得到积分形式：

$$
\oint_C\vb H\cdot\dd\vb l=\int_S(\curl\vb H)\cdot\dd\vb a=\int_S\vb J_{\mathrm f}\cdot\dd\vb a .
$$
:::

要小心：由自由电流决定的，只是$\vb H$的旋度。由${\divg\vb B=0}$，得${\divg\vb H=-\divg\vb M}$，一般不为零。所以光知道自由电流，还定不出$\vb H$，永磁铁就是一个例子（第 7 题）。

要由自由电流直接求出$\vb H$，电流的分布要有足够好的对称性，磁介质也要照同样的对称性摆放。长直导线、长:term[螺线管]{id="physics.electromagnetism.solenoid"}（solenoid）、:term[螺绕环]{id="physics.electromagnetism.toroid"}（toroid）都可以。做法和以前用安培环路定理求磁场一样。

### 线性磁介质

::anchor{id="def-linear-magnetic"}
很多:term[磁介质]{id="physics.electromagnetism.magnetic-material"}里，:term[磁场]{id="physics.electromagnetism.magnetic-field"}不太强时，:term[磁化强度]{id="physics.electromagnetism.magnetization"}和$\vb H$成正比，${\vb M=\chi_{\mathrm m}\vb H}$。这样的磁介质叫作:term[线性磁介质]{id="physics.electromagnetism.linear-magnetic-material"}（linear magnetic material），无量纲的比例系数$\chi_{\mathrm m}$叫作:term[磁化率]{id="physics.electromagnetism.magnetic-susceptibility"}（magnetic susceptibility）。:term[顺磁性]{id="physics.electromagnetism.paramagnetism"}（paramagnetism）的物质${\chi_{\mathrm m}>0}$，:term[抗磁性]{id="physics.electromagnetism.diamagnetism"}（diamagnetism）的物质${\chi_{\mathrm m}<0}$。

读法：$\vb H$加倍，磁化也加倍。

为什么这样定义：原子转向磁场的程度、新产生的:term[磁矩]{id="physics.electromagnetism.magnetic-moment"}（magnetic dipole moment），都和磁场成正比。单位体积里的总和，也就和磁场成正比。

写成和$\vb H$成正比，是因为$\vb H$常常能由我们控制的:term[自由电流]{id="physics.electromagnetism.free-current"}直接求出。${|\chi_{\mathrm m}|\ll1}$时，$\vb H$和$\frac{\vb B}{\mu_0}$几乎没有差别。

边界情况：晶体的$\chi_{\mathrm m}$可以和方向有关，这一节不讨论。:term[铁磁性]{id="physics.electromagnetism.ferromagnetism"}（ferromagnetism）的物质不是线性的，$\vb M$还和它以前经历过的磁场有关（见下面一小节）。

::anchor{id="def-permeability"}
线性磁介质里，${\vb B=\mu_0(\vb H+\vb M)=\mu_0(1+\chi_{\mathrm m})\vb H=\mu\vb H}$。${\mu=\mu_0(1+\chi_{\mathrm m})}$叫作这种磁介质的:term[磁导率]{id="physics.electromagnetism.permeability"}（permeability），${\mu_{\mathrm r}=1+\chi_{\mathrm m}=\frac{\mu}{\mu_0}}$叫作:term[相对磁导率]{id="physics.electromagnetism.relative-permeability"}（relative permeability）。

读法：同样的$\vb H$，磁介质里的磁场是真空里的$\mu_{\mathrm r}$倍。

为什么这样定义：真空里${\mu_{\mathrm r}=1}$，$\mu$就是真空磁导率（vacuum permeability）$\mu_0$（见[毕奥-萨伐尔定律](lesson:physics.electromagnetism.biot-savart#def-biot-savart)）。磁介质填满有磁场的地方时，把$\mu_0$换成$\mu$，很多公式形式不变。[电介质](lesson:physics.electromagnetism.electric-displacement#def-permittivity)（dielectric）里把$\varepsilon_0$换成$\varepsilon$，也是这样。

边界情况：顺磁性、抗磁性的物质，$\mu_{\mathrm r}$和 1 只差一点点。室温下的$\chi_{\mathrm m}$大约是：

- 铝：$2.2\times10^{-5}$。
- 水：$-9.0\times10^{-6}$。
- 铋：$-1.7\times10^{-4}$。

::anchor{id="thm-filled-solenoid"}
定理（填满线性磁介质的:term[螺线管]{id="physics.electromagnetism.solenoid"}）：长螺线管每单位长度绕$n$匝，通有:term[电流]{id="physics.electromagnetism.electric-current"}$I$，管里从头到尾填满相对磁导率为$\mu_{\mathrm r}$的线性磁介质。那么在远离两端的地方，管内${H=nI}$，${B=\mu_{\mathrm r}\mu_0nI}$，磁场是真空时的$\mu_{\mathrm r}$倍。

读法：$H$只看线圈，磁场再乘上磁介质的$\mu_{\mathrm r}$。

:::proof
**证明思路**：线圈的电流和磁介质表面的:term[束缚电流]{id="physics.electromagnetism.bound-current"}，都像一个长螺线管。所以场在管内沿着轴，管外${\vb B=\vb 0}$。管外又没有磁介质，${\vb H=\vb 0}$。

取一个矩形回路，两条边平行于轴、长为$l$，一条在管内，一条在管外。由有磁介质时的:term[安培环路定理]{id="physics.electromagnetism.ampere-law"}，${Hl=nlI}$，所以${H=nI}$，和有没有磁介质无关。再由${B=\mu H}$，得${B=\mu_{\mathrm r}\mu_0nI}$。
:::

多出来的磁场来自磁介质表面的束缚电流${\vb K_{\mathrm b}=\vb M\times\uv n}$，大小是$|\chi_{\mathrm m}|nI$。${\chi_{\mathrm m}>0}$时，它和线圈里的电流同向，加强了磁场。${\chi_{\mathrm m}<0}$时它反向，削弱了磁场。

### 铁磁性物质和磁滞

::anchor{id="def-hysteresis"}
:term[铁磁性]{id="physics.electromagnetism.ferromagnetism"}物质的磁化不只由现在的$\vb H$决定，还和它以前经历过的$\vb H$有关，这种现象叫作:term[磁滞]{id="physics.electromagnetism.hysteresis"}（hysteresis）。$H$在正负之间往复变化时，$B$随$H$画出的闭合曲线叫作磁滞回线（hysteresis loop）。$H$回到零时剩下的$B$叫作剩磁（remanence），把$B$减到零要加的反向的$H$叫作矫顽力（coercivity）。

读法：铁「记得」自己被怎样磁化过。同一个$H$，来路不同，$B$就不同。

为什么这样定义：:term[磁畴]{id="physics.electromagnetism.magnetic-domain"}（magnetic domain）的边界移动时，要越过晶体里杂质、缺陷造成的「障碍」。撤去:term[外磁场]{id="physics.electromagnetism.magnetic-field"}后，它们不能完全退回原样，于是留下剩磁（见[磁化与束缚电流](lesson:physics.electromagnetism.magnetization#def-ferromagnetism)）。

对铁磁性物质，也常常算$\frac{B}{\mu_0H}$，仍叫它:term[相对磁导率]{id="physics.electromagnetism.relative-permeability"}。常用的软铁里，它最大约有几千。所以闭合的铁环，能把环里的磁场增强几千倍。

把一根铁棒插进:term[螺线管]{id="physics.electromagnetism.solenoid"}，通常增强不到这么多。铁棒有两个端面，:term[磁场线]{id="physics.electromagnetism.magnetic-field-line"}（magnetic field line）要从空气里绕回去。这和铁环上切开一道缝是同一个道理，第 4 题来算缝的影响。

边界情况：各种材料的矫顽力差得很远。软铁的磁滞回线窄，矫顽力小。钢、钕铁硼的回线宽，矫顽力大。哪一种适合做:term[变压器]{id="physics.electromagnetism.transformer"}（transformer）的铁芯，哪一种适合做永磁铁，第 8 题来比。

### 界面上的条件

::anchor{id="thm-magnetic-boundary"}
定理（:term[磁介质]{id="physics.electromagnetism.magnetic-material"}界面上的条件）：两种磁介质的交界面上没有:term[自由电流]{id="physics.electromagnetism.free-current"}时，$\vb B$垂直于界面的分量连续，$\vb H$平行于界面的分量连续。

读法：跨过界面时，$\vb B$的法向分量不变，$\vb H$的切向分量不变，另外两个分量可以跳。

:::proof
**证明思路**：取跨过界面的扁圆柱面，两个底面紧贴界面，侧面极窄。由${\divg\vb B=0}$，得${\oint\vb B\cdot\dd\vb a=0}$，所以两侧$\vb B$的法向分量相等。

再取跨过界面的扁矩形回路，两条长边紧贴界面，短边极短。没有自由电流穿过它，${\oint\vb H\cdot\dd\vb l=0}$，所以两侧$\vb H$的切向分量相等。
:::

和[电介质的界面条件](lesson:physics.electromagnetism.electric-displacement#thm-boundary)对照。法向分量连续的，那里是$\vb D$，这里是$\vb B$。切向分量连续的，那里是$\vb E$，这里是$\vb H$。两个条件合起来，:term[磁场线]{id="physics.electromagnetism.magnetic-field-line"}穿过界面时会改变方向。

铁的$\mu_{\mathrm r}$很大。磁场线从铁里穿出来，在空气一侧几乎垂直于铁的表面（第 3 题）。有的地方，铁里的磁场几乎贴着表面走，那就不一定垂直了。例 2 的磁介质层就是这样，磁场线根本不穿出来。

## 几何图像

:::anim{component="function-plot"}
range: { x: [0, 3], y: [0, 2.2] }
functions:
  - expr: "1"
    label: |
      磁场$B$
  - expr: "1 - (1 + sign(x - 1))/2 * (1 - sign(x - 2))/2 * (1 - 1/k)"
    label: |
      $\mu_0H$
sliders:
  - name: k
    min: 0.5
    max: 5
    step: 0.5
    default: 2
    label: |
      相对磁导率$\mu_{\mathrm r}$
:::

动画画的是一块足够宽的:term[线性磁介质]{id="physics.electromagnetism.linear-magnetic-material"}板，板面垂直于匀强的:term[磁场]{id="physics.electromagnetism.magnetic-field"}。横轴是沿磁场方向的位置（图上写作$x$），${1<x<2}$是板。纵轴以板外的磁场为单位。

$\vb B$垂直于板面，法向分量连续，板里板外一样。$\mu_0\vb H$在板里变成$\frac{\vb B}{\mu_{\mathrm r}}$，在两个表面上跳变。

板里的$\vb M$也垂直于板面，${\vb M\times\uv n=\vb 0}$，板面上没有:term[束缚电流]{id="physics.electromagnetism.bound-current"}，所以板没有改变磁场。:term[顺磁性]{id="physics.electromagnetism.paramagnetism"}、:term[抗磁性]{id="physics.electromagnetism.diamagnetism"}物质的$\mu_{\mathrm r}$和 1 差得极少，滑块把差别放大了。${\mu_{\mathrm r}<1}$模拟抗磁性。

![铁磁性物质的磁滞回线：从原点出发的初始磁化曲线（虚线）升到饱和，H 往复变化时 B 沿两条分支画出闭合曲线，标出剩磁和矫顽力](hysteresis.svg)

图里是:term[铁磁性]{id="physics.electromagnetism.ferromagnetism"}物质的磁滞回线。没有磁化过的样品从原点出发，沿虚线磁化到接近饱和。之后让$H$在正负之间往复变化，$B$不再沿原路返回，而是沿两条分支绕圈。

$H$减到零时，还剩下剩磁$B_{\mathrm r}$。再加反向的$H$，大小到了矫顽力$H_{\mathrm c}$，$B$才减到零。曲线是用一个简单的模型算出的示意图，没有标刻度。

## 例题

### 例 1　带铁芯的螺绕环

回到开头的铁环。${N=500}$匝导线均匀地绕在铁环上，通有:term[电流]{id="physics.electromagnetism.electric-current"}${I=0.20\,\mathrm A}$。环的平均半径是${s=10\,\mathrm{cm}}$，截面比$s$小得多。

把铁当作:term[相对磁导率]{id="physics.electromagnetism.relative-permeability"}为 1000 的:term[线性磁介质]{id="physics.electromagnetism.linear-magnetic-material"}。求环里的$H$、$B$和铁的:term[磁化强度]{id="physics.electromagnetism.magnetization"}$M$。

**为什么想到这么做**：线圈和铁环绕对称轴转动都不变，所以以对称轴为心的圆是合适的回路。有:term[磁介质]{id="physics.electromagnetism.magnetic-material"}时的:term[安培环路定理]{id="physics.electromagnetism.ampere-law"}，只要:term[自由电流]{id="physics.electromagnetism.free-current"}就能求出$H$。再由${B=\mu H}$，就得到:term[磁场]{id="physics.electromagnetism.magnetic-field"}。

**推导**：半径为$s$的圆穿过$N$匝导线，${2\pi sH=NI}$，所以

$$
H=\frac{NI}{2\pi s}=\frac{500\times0.20}{2\pi\times0.10}\,\mathrm{A/m}\approx159\,\mathrm{A/m} .
$$

磁场是

$$
B=\mu_{\mathrm r}\mu_0H\approx1000\times4\pi\times10^{-7}\times159\,\mathrm T\approx0.20\,\mathrm T .
$$

磁化强度是

$$
M=(\mu_{\mathrm r}-1)H\approx1.59\times10^5\,\mathrm{A/m} .
$$

塑料环几乎不磁化，$H$一样是$159\,\mathrm{A/m}$，磁场却只有$2.0\times10^{-4}\,\mathrm T$。换成铁环，正好是它的 1000 倍。

多出来的磁场，来自铁环表面的:term[束缚电流]{id="physics.electromagnetism.bound-current"}。沿着环，每米长度上约有$1.6\times10^5\,\mathrm A$，是线圈里每米电流的 999 倍。所以磁场几乎全由铁自己产生，线圈的作用是把铁里的磁矩排齐。

束缚电流不用事先知道。由线圈的电流求出$H$，它就跟着$M$算了出来。

### 例 2　包着磁介质的长直导线

半径为$a$的长直导线通有:term[电流]{id="physics.electromagnetism.electric-current"}$I$，方向沿$\uv z$。外面包着一层:term[线性磁介质]{id="physics.electromagnetism.linear-magnetic-material"}，内半径是$a$，外半径是$b$，:term[磁化率]{id="physics.electromagnetism.magnetic-susceptibility"}是$\chi_{\mathrm m}$。求导线外面各处的$\vb H$、$\vb B$，和:term[磁介质]{id="physics.electromagnetism.magnetic-material"}里的:term[束缚电流]{id="physics.electromagnetism.bound-current"}。

**为什么想到这么做**：电流和磁介质都有轴对称，$\vb H$沿$\uv\psi$，大小只和到轴的距离$s$有关。用以轴为心的圆作回路，只数:term[自由电流]{id="physics.electromagnetism.free-current"}，就能求出$\vb H$。

**推导**：${s>a}$时，穿过回路的自由电流都是$I$，${2\pi sH=I}$。所以在磁介质里和外面，$\vb H$的式子一样：

$$
\vb H=\frac{I}{2\pi s}\uv\psi .
$$

磁介质里，

$$
\vb B=\mu_0(1+\chi_{\mathrm m})\frac{I}{2\pi s}\uv\psi,\qquad \vb M=\chi_{\mathrm m}\frac{I}{2\pi s}\uv\psi .
$$

磁介质外面，${\vb B=\frac{\mu_0I}{2\pi s}\uv\psi}$，和没有磁介质时一样。

再求束缚电流。$\frac1s\uv\psi$是长直导线外:term[磁场]{id="physics.electromagnetism.magnetic-field"}的样子，旋度为零。所以${\curl\vb M=\vb 0}$，体内没有束缚电流。内表面向外的法线指着导线，${\uv n=-\uv s}$，

$$
\vb K_{\mathrm b}=\vb M\times(-\uv s)=\frac{\chi_{\mathrm m}I}{2\pi a}\uv z .
$$

乘以周长$2\pi a$，内表面上沿导线一共有$\chi_{\mathrm m}I$。外表面照样算，一共有$-\chi_{\mathrm m}I$。

核对一下。在磁介质里取以轴为心的圆，穿过它的总电流是$(1+\chi_{\mathrm m})I$，和$\vb B$的结果一致。到了外面，两份束缚电流正负抵消。所以在外面量磁场，看不出导线包没包这一层。

## 常见误区

- 「从磁感应强度这个名字看，$\vb B$不是真正的:term[磁场]{id="physics.electromagnetism.magnetic-field"}，$\vb H$才是。」带电粒子受的磁力是$q\vb v\times\vb B$，基本的场是$\vb B$。$\vb H$是处理:term[磁介质]{id="physics.electromagnetism.magnetic-material"}时为了方便定义的量，名字是历史留下的。
- 「:term[磁场强度]{id="physics.electromagnetism.magnetic-field-strength"}$\vb H$只由:term[自由电流]{id="physics.electromagnetism.free-current"}决定。」只有它的旋度是，它的散度是$-\divg\vb M$。同一个通电的:term[螺线管]{id="physics.electromagnetism.solenoid"}，插进一根短铁棒，铁棒里的$H$就小于$nI$，尽管线圈的电流没有变。
- 「铁芯的:term[相对磁导率]{id="physics.electromagnetism.relative-permeability"}是一个确定的常数。」:term[铁磁性]{id="physics.electromagnetism.ferromagnetism"}物质不是线性的，$\frac{B}{\mu_0H}$随$H$变，还和以前的磁化有关。
- 「:term[抗磁性]{id="physics.electromagnetism.diamagnetism"}的物质能挡住磁场。」普通的抗磁性物质，$\chi_{\mathrm m}$的大小在$10^{-4}$上下或更小，几乎不改变磁场。超导体（superconductor）是例外，它能把磁场排到体外。通常挡磁场，用的是$\mu_{\mathrm r}$很大的软磁材料，把:term[磁场线]{id="physics.electromagnetism.magnetic-field-line"}引进材料里绕过去。
