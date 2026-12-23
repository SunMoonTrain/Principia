---
id: physics.electromagnetism.waves-in-media
title: |
  介质中的电磁波
goal: |
  会求线性介质中电磁波的波速和折射率$n=\sqrt{\varepsilon_{\mathrm r}\mu_{\mathrm r}}$。
prerequisites: [physics.electromagnetism.em-wave-energy, physics.electromagnetism.magnetic-intensity]
minutes: 43
summary: |
  均匀线性介质里，电磁波的速度是$\frac cn$，${n=\sqrt{\varepsilon_{\mathrm r}\mu_{\mathrm r}}}$。
status: reviewed
---

## 这一节要回答的问题

给:term[电容器]{id="physics.electromagnetism.capacitor"}（capacitor）的两块极板之间填满纯水，:term[电容]{id="physics.electromagnetism.capacitance"}（capacitance）变成原来的 80 倍左右。换成玻璃，只有几倍。可见在不变的:term[电场]{id="physics.electromagnetism.electric-field"}（electric field）里，水的反应比玻璃强得多。

光也是电场和:term[磁场]{id="physics.electromagnetism.magnetic-field"}（magnetic field）。照这样想，光在水里应该比在玻璃里慢得多。可是量出来正好相反：光在水里每秒约走 22.5 万千米，在玻璃里只有 20 万千米左右。这是为什么？

## 讲解

### 介质中的麦克斯韦方程组

先把方程改写成适合介质的样子。介质里除了放进去的:term[电荷]{id="physics.electromagnetism.electric-charge"}（electric charge）和:term[电流]{id="physics.electromagnetism.electric-current"}（electric current），还有介质自己反应出来的两份电流：

- :term[束缚电荷]{id="physics.electromagnetism.bound-charge"}（bound charge）挪动，形成密度为$\pdv{\vb P}t$的电流。它已经并进了$\pdv{\vb D}t$（见[位移电流与麦克斯韦方程组](lesson:physics.electromagnetism.maxwell-equations#thm-ampere-maxwell-d)）。
- :term[磁介质]{id="physics.electromagnetism.magnetic-material"}（magnetic material）磁化，形成密度为$\curl\vb M$的:term[束缚电流]{id="physics.electromagnetism.bound-current"}（bound current），见[磁化与束缚电流](lesson:physics.electromagnetism.magnetization#thm-bound-current)。

把两份都算进:term[安培-麦克斯韦定律]{id="physics.electromagnetism.ampere-maxwell-law"}（Ampère–Maxwell law），方程里就只剩下:term[自由电荷]{id="physics.electromagnetism.free-charge"}（free charge）和:term[自由电流]{id="physics.electromagnetism.free-current"}（free current）。

::anchor{id="thm-maxwell-matter"}
定理（介质中的:term[麦克斯韦方程组]{id="physics.electromagnetism.maxwell-equations"}，Maxwell's equations in matter）：在静止的介质里，${\divg\vb D=\rho_{\mathrm f}}$，${\divg\vb B=0}$，${\curl\vb E=-\pdv{\vb B}t}$，${\curl\vb H=\vb J_{\mathrm f}+\pdv{\vb D}t}$，其中${\vb D=\varepsilon_0\vb E+\vb P}$，${\vb H=\frac{\vb B}{\mu_0}-\vb M}$。

读法：右边只写自由电荷和自由电流，介质自己的反应藏进了$\vb D$和$\vb H$。

:::proof
**证明思路**：第一个是:term[电位移]{id="physics.electromagnetism.electric-displacement"}（electric displacement）的:term[高斯定律]{id="physics.electromagnetism.gauss-law"}（Gauss's law），见[电位移与线性电介质](lesson:physics.electromagnetism.electric-displacement#thm-gauss-d)。中间两个不含电荷和电流，和真空里一样。

第四个从安培-麦克斯韦定律来。那里的:term[电流密度]{id="physics.electromagnetism.current-density"}（current density）要把三份都写上：

$$
\curl\vb B=\mu_0\Bigl(\vb J_{\mathrm f}+\pdv{\vb P}t+\curl\vb M\Bigr)+\mu_0\varepsilon_0\pdv{\vb E}t .
$$

除以$\mu_0$，把$\curl\vb M$移到左边：

$$
\curl\Bigl(\frac{\vb B}{\mu_0}-\vb M\Bigr)=\vb J_{\mathrm f}+\pdv{}{t}(\varepsilon_0\vb E+\vb P) .
$$

左边的括号是$\vb H$，右边的括号是$\vb D$。
:::

边界情况：场不随时间变时，最后一个方程回到有磁介质时的:term[安培环路定理]{id="physics.electromagnetism.ampere-law"}（Ampère's circuital law），见[磁场强度与线性磁介质](lesson:physics.electromagnetism.magnetic-intensity#thm-ampere-h)。

方程组没有说$\vb D$和$\vb E$是什么关系。$\vb B$和$\vb H$也一样。这要看是什么介质，下面取最简单的一种。

### 波速和折射率

设空间里填满一种均匀的线性介质：

$$
\vb D=\varepsilon\vb E,\quad \vb B=\mu\vb H,\qquad \varepsilon=\varepsilon_{\mathrm r}\varepsilon_0,\quad \mu=\mu_{\mathrm r}\mu_0 .
$$

$\varepsilon$、$\mu$处处相同，也不随场变化的快慢而变。

再设里面没有:term[自由电荷]{id="physics.electromagnetism.free-charge"}和:term[自由电流]{id="physics.electromagnetism.free-current"}。玻璃、纯净的水几乎不导电，近似就是这样。

这时方程组和真空里的形式完全一样，只是两个常量去掉了下标 0。

::anchor{id="thm-wave-speed-medium"}
定理（介质中:term[电磁波]{id="physics.electromagnetism.em-wave"}（electromagnetic wave）的速度）：均匀线性介质的$\varepsilon$、$\mu$是正的常量，不随频率变，里面没有自由电荷和自由电流。那么:term[电场]{id="physics.electromagnetism.electric-field"}和:term[磁场]{id="physics.electromagnetism.magnetic-field"}的每个直角分量，都满足以速度${v=\frac{1}{\sqrt{\varepsilon\mu}}=\frac{c}{\sqrt{\varepsilon_{\mathrm r}\mu_{\mathrm r}}}}$传播的波动方程（wave equation）。单独一列平面波（plane wave）里，$\vb E$、$\vb B$和传播方向两两垂直，${B=\frac Ev}$。

读法：介质里照样有电磁波，样子和真空里的一样，只是速度换了一个。

:::proof
**证明思路**：把真空里的推导照搬一遍。对:term[法拉第定律]{id="physics.electromagnetism.faraday-law"}（Faraday's law of induction）取旋度，要用到两件事：

$$
\divg\vb E=\frac1\varepsilon\divg\vb D=0,\qquad \curl\vb B=\mu\curl\vb H=\mu\varepsilon\pdv{\vb E}t .
$$

得到的是

$$
\lap\vb E=\varepsilon\mu\frac{\partial^2\vb E}{\partial t^2} .
$$

磁场的方程同样推出。平面波的关系也只是把$c$换成$v$，见[真空中的电磁波](lesson:physics.electromagnetism.em-waves#thm-plane-wave)。
:::

边界情况：两两垂直、${B=\frac Ev}$说的是单独一列平面波。几列波叠在一起，就不一定成立。例如这列波遇到界面，和反射回来的叠加，就是这样。

::anchor{id="def-refractive-index"}
真空中的光速和介质中电磁波的速度之比${n=\frac cv=\sqrt{\varepsilon_{\mathrm r}\mu_{\mathrm r}}}$，叫作介质的:term[折射率]{id="physics.electromagnetism.refractive-index"}（refractive index）。

读法：$n$越大，电磁波在里面跑得越慢。

为什么这样定义：光斜着射到两种介质的界面上会偏折。入射的方向定了，折射的方向就只由两边的波速之比决定，见[界面上的反射与折射：菲涅耳公式](lesson:physics.electromagnetism.fresnel-equations)。给每种介质一个$\frac cv$就够用了，「折射率」的名字也是这么来的。

电磁波从真空射进静止的介质，频率不变，道理留给第 8 题。速度变成$\frac cn$，波长也就变成真空里的$\frac1n$。

透明的物质对光几乎都不显出磁性，${\mu_{\mathrm r}\approx1}$，所以${n\approx\sqrt{\varepsilon_{\mathrm r}}}$。几个例子，都是对黄光说的：

- 水约$1.33$。
- 普通玻璃约$1.5$。
- 钻石约$2.42$。

边界情况：真空的$n$正好是 1。空气的$n$只比 1 大万分之三左右，常当作 1。

光在介质里是变快还是变慢，曾经用来检验光的本性。牛顿的微粒说认为，光进入水、玻璃时被吸引而加速。惠更斯（Christiaan Huygens）的波动说则要求光在里面变慢。

1850 年，傅科（Léon Foucault）用旋转的镜子，比较了光在空气和水里的速度。光在水里更慢，和波动说一致。

平面波的能量也能照搬真空的结果。电场和磁场的:term[能量密度]{id="physics.electromagnetism.energy-density"}（energy density）仍旧相等，能量以速度$v$向前流。推导见第 5 题。

### 静电的介电常量和光的折射率

现在回到开头的问题。水的:term[相对介电常量]{id="physics.electromagnetism.relative-permittivity"}（relative permittivity）约为 80，见[电位移与线性电介质](lesson:physics.electromagnetism.electric-displacement#def-permittivity)。代进上面的式子，水的:term[折射率]{id="physics.electromagnetism.refractive-index"}该是${\sqrt{80}\approx8.9}$。可是光在水里的折射率只有$1.33$，对应的相对介电常量还不到 2。

毛病出在频率上。80 是:term[电场]{id="physics.electromagnetism.electric-field"}不变，或者变化很慢时的值。那时极性的水分子来得及跟着电场转向。

可见光的频率约是$5\times10^{14}\,\mathrm{Hz}$，水分子转不过来。跟得上的只剩:term[电子云]{id="physics.quantum-mechanics.electron-cloud"}（electron cloud），极化就弱得多（见[电介质与极化](lesson:physics.electromagnetism.polarization)第 7 题）。

玻璃里没有能转向的水分子，在静电场里就比不过水。到了光的频率，两边比的主要是电子云。玻璃比水密实，同样大的体积里电子更多，反而胜过了水。所以光在玻璃里更慢。

可见:term[介电常量]{id="physics.electromagnetism.permittivity"}（permittivity）和折射率都随频率变。这就是:term[色散]{id="physics.electromagnetism.dispersion"}（dispersion），[介质的色散](lesson:physics.electromagnetism.dispersion)专门讲它。

对一列单一频率的波，前面波速和折射率的式子照样能用，$\varepsilon$、$\mu$要取这个频率下的值。条件是在这个频率下，介质的吸收可以不计，$\varepsilon$、$\mu$都是正的。说一种物质的折射率，说的是它在某个频率下的折射率。

这一节的介质里没有:term[自由电流]{id="physics.electromagnetism.free-current"}。海水能导电，无线电波进去很快就衰减，前面的式子不能直接用。这样的:term[导体]{id="physics.electromagnetism.conductor"}（conductor），留到[导体中的电磁波与趋肤效应](lesson:physics.electromagnetism.skin-effect)里讲。

## 几何图像

:::anim{component="function-plot"}
range: { x: [-2, 2], y: [-2, 2] }
functions:
  - expr: "(1 - sign(x))/2*(cos(2*pi*(x - s)) + (1 - ri)/(1 + ri)*cos(2*pi*(x + s))) + (1 + sign(x))/2*2/(1 + ri)*cos(2*pi*(ri*x - s))"
    label: |
      电场，以入射波的振幅为单位
sliders:
  - name: ri
    min: 1
    max: 2.5
    step: 0.25
    default: 1.5
    label: |
      右边介质的折射率$n$
  - name: s
    min: 0
    max: 1
    step: 0.05
    default: 0
    label: |
      时间，以周期为单位
:::

动画画的是一列平面波，从左边的真空垂直射到右边的介质上。横轴是位置，以真空里的波长为单位。介质的:term[相对磁导率]{id="physics.electromagnetism.relative-permeability"}（relative permeability）取 1。

右边的波挤得更密，波长是真空里的$\frac1n$。拖动时间，两边的波形同步振动，频率相同。

界面上还有一部分波被反射回去，所以左边是入射波和反射波的叠加。各处振动的幅度不同，波形一边移动，一边忽高忽低。反射和透射各占多少，在[界面上的反射与折射：菲涅耳公式](lesson:physics.electromagnetism.fresnel-equations)里讲。把$n$拖到 1，两边没有分别，整列波原样通过。

## 例题

### 例 1　玻璃里的光

真空中波长为$600\,\mathrm{nm}$的橙光射进:term[折射率]{id="physics.electromagnetism.refractive-index"}为$1.50$的玻璃。求光在玻璃里的速度、频率和波长。它看上去会变成别的颜色吗？

**为什么想到这么做**：速度是$\frac cn$。频率在界面两侧相同，由真空里的${\lambda f=c}$求出。玻璃里的波长是$\frac vf$。

**推导**：速度是

$$
v=\frac{3.00\times10^8}{1.50}\,\mathrm{m/s}=2.00\times10^8\,\mathrm{m/s} .
$$

频率进玻璃后不变：

$$
f=\frac{c}{\lambda}=\frac{3.00\times10^8}{600\times10^{-9}}\,\mathrm{Hz}=5.00\times10^{14}\,\mathrm{Hz} .
$$

玻璃里的波长是${\frac vf=400\,\mathrm{nm}}$，正是$600\,\mathrm{nm}$的$\frac1{1.50}$。

$400\,\mathrm{nm}$在真空里是紫光的波长，可是玻璃里的光并没有变紫。光的颜色由频率决定，频率没有变，仍是橙光。

### 例 2　水的两个介电常量

室温下水的静电:term[相对介电常量]{id="physics.electromagnetism.relative-permittivity"}约为 80，对黄光的:term[折射率]{id="physics.electromagnetism.refractive-index"}是$1.333$。

（1）按${n=\sqrt{\varepsilon_{\mathrm r}}}$，黄光频率下水的相对介电常量是多少？

（2）为什么两者差这么多？

**为什么想到这么做**：水不显磁性，${\mu_{\mathrm r}=1}$，所以${\varepsilon_{\mathrm r}=n^2}$。差别要从极化跟不跟得上:term[电场]{id="physics.electromagnetism.electric-field"}的变化去想。

**推导**：（1）${\varepsilon_{\mathrm r}=1.333^2\approx1.78}$，只有静电时的四五十分之一。

（2）水分子本身有很大的:term[电偶极矩]{id="physics.electromagnetism.dipole-moment"}（electric dipole moment）。静电场里，它会倾向于顺着电场，这部分极化占了大头。

黄光的电场每秒变向约$10^{15}$次。水分子要碰着周围的分子转动，根本跟不上，剩下的主要是:term[电子云]{id="physics.quantum-mechanics.electron-cloud"}的极化。

所以在静电场里量出的 80，不能用来算光速。同一种水，对慢的场和快的场，就像两种不同的介质。:term[介电常量]{id="physics.electromagnetism.permittivity"}怎样随频率变，[介质的色散](lesson:physics.electromagnetism.dispersion)里会用一个振子模型来算。

## 常见误区

- 「光进入玻璃，频率和波长都变了。」频率不变，变的是速度和波长。
- 「:term[折射率]{id="physics.electromagnetism.refractive-index"}等于静电:term[相对介电常量]{id="physics.electromagnetism.relative-permittivity"}的平方根。」相对介电常量要用同一频率的值，还要不显磁性。水在可见光频率的相对介电常量，远小于静电的 80。
- 「介质里:term[电磁波]{id="physics.electromagnetism.em-wave"}的:term[磁场]{id="physics.electromagnetism.magnetic-field"}能量变得可以忽略。」$\varepsilon$、$\mu$不随频率变时，平面波里:term[电场]{id="physics.electromagnetism.electric-field"}和磁场的能量仍旧各占一半，见第 5 题。
