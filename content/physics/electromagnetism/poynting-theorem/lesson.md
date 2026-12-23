---
id: physics.electromagnetism.poynting-theorem
title: |
  坡印亭定理
goal: |
  会用坡印亭矢量描述电磁能量的流动，并验证电磁场的能量守恒。
prerequisites: [physics.electromagnetism.maxwell-equations, physics.electromagnetism.electrostatic-energy, physics.electromagnetism.inductance]
minutes: 34
summary: |
  场的能量减少，等于对电荷做的功加上坡印亭矢量带出去的能量。
status: reviewed
---

## 这一节要回答的问题

电池接通灯泡，灯就亮了。能量是沿着导线里面流过去的吗？

场里储存着能量。:term[静电场]{id="physics.electromagnetism.electric-field"}（electrostatic field）的:term[能量密度]{id="physics.electromagnetism.energy-density"}（energy density）是$\frac{\varepsilon_0}{2}E^2$，见[静电场的能量](lesson:physics.electromagnetism.electrostatic-energy#def-energy-density)。:term[磁场]{id="physics.electromagnetism.magnetic-field"}（magnetic field）的是$\frac{B^2}{2\mu_0}$，见[自感、互感与磁场的能量](lesson:physics.electromagnetism.inductance#thm-magnetic-energy-density)。场随时间变化时，这些能量从哪里来、到哪里去？

## 讲解

### 电磁场对电荷做功

:term[电荷]{id="physics.electromagnetism.electric-charge"}（electric charge）$q$以速度$\vb v$运动，受:term[洛伦兹力]{id="physics.electromagnetism.lorentz-force"}（Lorentz force）$q(\vb E+\vb v\times\vb B)$。磁力和速度垂直，不做功。所以场对它做功的功率是$q\vb E\cdot\vb v$。

许多电荷一起以速度$\vb v$运动时，设单位体积里运动的电荷是$\rho$。这时${\rho\vb v=\vb J}$，单位体积里场做功的功率就是$\vb J\cdot\vb E$。有几种电荷、速度各不相同，就一种一种地加起来，结果一样。

$\vb J\cdot\vb E$可以是正的，也可以是负的：

- :term[导体]{id="physics.electromagnetism.conductor"}（conductor）里${\vb J=\sigma\vb E}$，这一节里$\sigma$是:term[电导率]{id="physics.electromagnetism.conductivity"}（electrical conductivity）。所以${\vb J\cdot\vb E=\sigma E^2}$，有:term[电流]{id="physics.electromagnetism.electric-current"}（electric current）的地方就是正的。场做的功变成:term[焦耳热]{id="physics.electromagnetism.joule-heating"}（Joule heating），见[电流与欧姆定律](lesson:physics.electromagnetism.current-density#thm-joule)。
- 电源供电时，里面的电荷被非静电力推着，逆着:term[电场]{id="physics.electromagnetism.electric-field"}走，${\vb J\cdot\vb E<0}$。这时是电荷把能量交给场。

### 坡印亭定理

::anchor{id="thm-poynting"}
定理（:term[坡印亭定理]{id="physics.electromagnetism.poynting-theorem"}，Poynting's theorem）：设$\vb E$、$\vb B$满足:term[麦克斯韦方程组]{id="physics.electromagnetism.maxwell-equations"}（Maxwell's equations），$\vb J$把一切:term[电流]{id="physics.electromagnetism.electric-current"}都算在内。记$u=\frac{\varepsilon_0}{2}E^2+\frac{1}{2\mu_0}B^2$、$\vb S=\frac{1}{\mu_0}\vb E\times\vb B$，那么$\pdv ut+\divg\vb S=-\vb J\cdot\vb E$；对任一固定的区域$V$和它的边界$\partial V$（法向朝外），$-\dv{}{t}\int_Vu\,\dd V=\int_V\vb J\cdot\vb E\,\dd V+\oint_{\partial V}\vb S\cdot\dd\vb a$。

读法：一个区域里场的能量少了多少，就有多少去了两个地方。一份对里面的:term[电荷]{id="physics.electromagnetism.electric-charge"}做了功，另一份从边界流了出去。

:::proof
**证明思路**：由:term[安培-麦克斯韦定律]{id="physics.electromagnetism.ampere-maxwell-law"}（Ampère–Maxwell law）写出$\vb J$，再点乘$\vb E$：

$$
\vb J\cdot\vb E=\frac{1}{\mu_0}\vb E\cdot(\curl\vb B)-\varepsilon_0\vb E\cdot\pdv{\vb E}t .
$$

第一项用[向量微分恒等式](lesson:math.vector-calculus.vector-identities)改写：

$$
\divg(\vb E\times\vb B)=\vb B\cdot(\curl\vb E)-\vb E\cdot(\curl\vb B) .
$$

由:term[法拉第定律]{id="physics.electromagnetism.faraday-law"}（Faraday's law of induction），${\curl\vb E=-\pdv{\vb B}t}$。所以

$$
\vb E\cdot(\curl\vb B)=-\vb B\cdot\pdv{\vb B}t-\divg(\vb E\times\vb B) .
$$

代进第一个式子，

$$
\vb J\cdot\vb E=-\pdv{}{t}\Bigl(\frac{\varepsilon_0}{2}E^2+\frac{1}{2\mu_0}B^2\Bigr)-\divg\Bigl(\frac{1}{\mu_0}\vb E\times\vb B\Bigr) .
$$

这就是微分形式。两边在$V$上积分，用高斯公式（divergence theorem），得到积分形式。
:::

::anchor{id="def-poynting-vector"}
$\vb S=\frac{1}{\mu_0}\vb E\times\vb B$叫作:term[坡印亭矢量]{id="physics.electromagnetism.poynting-vector"}（Poynting vector），单位是$\mathrm{W/m^2}$：它穿过一个曲面的通量，是单位时间穿过这个曲面的电磁能量。$u=\frac{\varepsilon_0}{2}E^2+\frac{1}{2\mu_0}B^2$是电磁场的:term[能量密度]{id="physics.electromagnetism.energy-density"}。

读法：$u$说这里存着多少能量，$\vb S$说能量往哪边走、走得多急。

为什么这样定义：坡印亭定理和:term[电荷守恒]{id="physics.electromagnetism.charge-conservation"}（conservation of charge）的:term[连续性方程]{id="physics.electromagnetism.continuity-equation"}（continuity equation）形式一样。$u$像:term[电荷密度]{id="physics.electromagnetism.charge-density"}（charge density），$\vb S$像:term[电流密度]{id="physics.electromagnetism.current-density"}（current density）。

不同的是右边。连续性方程的右边是零，这里却多出$-\vb J\cdot\vb E$，因为能量可以在场和电荷之间转手。$\vb J\cdot\vb E$是场的能量变成电荷的动能、热的速率。场因此减少能量，所以带负号。

边界情况：场都不随时间变时，${\pdv ut=0}$，定理成了${\divg\vb S=-\vb J\cdot\vb E}$。:term[恒定电流]{id="physics.electromagnetism.steady-current"}（steady current）的电路就要用它来算账，例 1 算的是一根电阻丝。

场不随时间变，又处处${\vb J\cdot\vb E=0}$的区域里，${\divg\vb S=0}$，流进多少就流出多少。带电的:term[电容器]{id="physics.electromagnetism.capacitor"}（capacitor）放在磁铁旁边，两者外面的空间就是这样。那里$\vb S$也可以不为零，这算不算能量在流动，见第 8 题。

1884 年，坡印亭（John Henry Poynting）发表了这个定理。亥维赛（Oliver Heaviside）几乎同时也独立得到了它。

$\vb S$的定义还留着一点余地。给$\vb S$加上任意一个矢量场的旋度，散度不变，定理照样成立。所以只靠这个定理，只有穿过闭合曲面的总能流有确定的意义。在:term[电磁波]{id="physics.electromagnetism.em-wave"}（electromagnetic wave）里，$\vb S$的意义最清楚，见[电磁波的能量与强度](lesson:physics.electromagnetism.em-wave-energy)。

狭义相对论里，$u$和$\frac{\vb S}{c}$是电磁场的:term[能量-动量张量]{id="physics.special-relativity.stress-energy-tensor"}（stress–energy tensor）的分量。见[麦克斯韦方程组的协变形式](lesson:physics.special-relativity.covariant-maxwell)第 8 题。

## 几何图像

![电池经两根平行导线给电阻供电：两线之间电场向下、磁场垂直纸面向里，坡印亭矢量向右，从电池指向电阻](poynting-circuit.svg)

图里电池的正极接上面的导线，两根导线之间的:term[电场]{id="physics.electromagnetism.electric-field"}从上指向下。两根导线的:term[电流]{id="physics.electromagnetism.electric-current"}方向相反，在它们之间产生的:term[磁场]{id="physics.electromagnetism.magnetic-field"}都垂直纸面向里。

所以:term[坡印亭矢量]{id="physics.electromagnetism.poynting-vector"}$\frac1{\mu_0}\vb E\times\vb B$向右。能量在导线外面的空间里，从电池流向:term[电阻]{id="physics.electromagnetism.resistance"}（resistance）。到了电阻那里，它从侧面流进去变成热（例 1）。两根导线的外侧也有场，图里没有画。

开头的问题有了答案：能量不是沿着导线里面流过去的。导线的电阻很小，里面的电场几乎为零，$\vb S$也就几乎为零。那么导线有什么用，开关刚合上时又怎样？第 7 题来想。

## 例题

### 例 1　通有电流的电阻丝

一根长直导线长为$l$、半径为$a$，:term[电阻]{id="physics.electromagnetism.resistance"}为$R$。它通有:term[恒定电流]{id="physics.electromagnetism.steady-current"}$I$。

求导线表面的:term[坡印亭矢量]{id="physics.electromagnetism.poynting-vector"}流进导线的那一份，也就是指向中轴的分量。说明单位时间流进导线的电磁能量等于:term[焦耳热]{id="physics.electromagnetism.joule-heating"}。

**为什么想到这么做**：导线里的:term[电场]{id="physics.electromagnetism.electric-field"}沿着导线，表面上的:term[磁场]{id="physics.electromagnetism.magnetic-field"}绕着导线转。两者的叉乘指向导线的中轴，能量从侧面流进去。算出通量，和$I^2R$比一比。

**推导**：导线里${E=\frac{IR}{l}}$，沿着:term[电流]{id="physics.electromagnetism.electric-current"}方向。电场平行于表面的分量，在表面两侧是连续的，所以紧贴表面的外侧，这个分量也是$\frac{IR}{l}$。

表面上${B=\frac{\mu_0I}{2\pi a}}$，绕着导线转。沿导线的电场和它叉乘，指向中轴，大小是

$$
S=\frac{1}{\mu_0}\cdot\frac{IR}{l}\cdot\frac{\mu_0I}{2\pi a}=\frac{I^2R}{2\pi al} .
$$

乘以侧面积$2\pi al$，流进的功率是$I^2R$，正是焦耳热。两个端面上，导线里的$\vb S$和端面平行，没有能量从那里进出。

所以电阻丝发的热，不是电流从一头带进来的，而是从四周的空间进来的。

表面外侧还有另一份$\vb S$。导线表面有:term[电荷]{id="physics.electromagnetism.electric-charge"}，外侧的电场还有垂直于表面的分量。它和磁场叉乘，顺着导线走。这一份只是路过，不进导线，上面的账里不用算它。

### 例 2　充电的电容器

两块半径为$R$的圆形极板相距$d$，中间是真空，正在充电。两板之间的:term[电场]{id="physics.electromagnetism.electric-field"}$E(t)$均匀，正在增大，边缘的电场不计。求极板边缘处的:term[坡印亭矢量]{id="physics.electromagnetism.poynting-vector"}，说明流进两板之间的能量等于电场能量的增加。

**为什么想到这么做**：两板之间的:term[磁场]{id="physics.electromagnetism.magnetic-field"}由:term[位移电流]{id="physics.electromagnetism.displacement-current"}（displacement current）产生（见[位移电流与麦克斯韦方程组](lesson:physics.electromagnetism.maxwell-equations)例 1）。边缘处它绕着中轴转，和电场叉乘以后指向中轴。能量从:term[电容器]{id="physics.electromagnetism.capacitor"}的侧面流进来。

**推导**：边缘处${B=\frac{\mu_0\varepsilon_0R}{2}\dv Et}$，$\vb S$指向中轴，大小是

$$
S=\frac{1}{\mu_0}E\cdot\frac{\mu_0\varepsilon_0R}{2}\dv Et=\frac{\varepsilon_0R}{2}E\dv Et .
$$

乘以侧面积$2\pi Rd$，流进的功率是

$$
\varepsilon_0E\dv Et\cdot\pi R^2d=\dv{}{t}\Bigl(\frac{\varepsilon_0}{2}E^2\Bigr)\cdot\pi R^2d .
$$

这正是两板之间电场能量的增加率。磁场的能量正比于$\Bigl(\dv Et\Bigr)^2$，充电不太快时小得多，这里不计。

两板中间没有:term[电荷]{id="physics.electromagnetism.electric-charge"}流过，能量照样进得来。它从旁边的空间进来，不是穿过极板进来的。

## 常见误区

- 「电能是沿着导线内部从电源流到用电器的。」:term[坡印亭矢量]{id="physics.electromagnetism.poynting-vector"}在导线外的空间里从电源指向用电器，再从侧面流进用电器。导线里面的:term[电场]{id="physics.electromagnetism.electric-field"}很小，能量几乎不在导线里流。
- 「只要电场和:term[磁场]{id="physics.electromagnetism.magnetic-field"}都不为零，坡印亭矢量就不为零。」还要看方向。两者平行时叉乘是零。
- 「$\vb J\cdot\vb E$总是正的，场只会把能量交给:term[电荷]{id="physics.electromagnetism.electric-charge"}。」电源供电时，里面的电荷逆着电场运动，${\vb J\cdot\vb E<0}$。化学能、机械能经过它变成了场的能量。
