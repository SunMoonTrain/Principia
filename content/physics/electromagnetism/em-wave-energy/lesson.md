---
id: physics.electromagnetism.em-wave-energy
title: |
  电磁波的能量与强度
goal: |
  会求电磁波的能量密度和坡印亭矢量的时间平均，并由此求出强度。
prerequisites: [physics.electromagnetism.em-waves, physics.electromagnetism.poynting-theorem]
minutes: 33
summary: |
  平面电磁波里电场、磁场的能量各占一半；强度是能流的时间平均。
status: reviewed
---

## 这一节要回答的问题

中午站在太阳底下，晒得发烫。正对太阳的地方，每平方米每秒收到大约一千焦耳。

可是一立方米的阳光里，存着的能量只有百万分之三焦耳左右。一粒米从两厘米高处落下，放出的能量就有这么多。:term[电磁波]{id="physics.electromagnetism.em-wave"}（electromagnetic wave）里的能量这样少，怎么晒得热人？

一束光、一列无线电波有多强，又该用哪一个数来说？

## 讲解

### 能量密度和能流

::anchor{id="thm-wave-energy"}
定理（:term[平面电磁波]{id="physics.electromagnetism.em-wave"}的能量）：真空中单独一列沿$\uv n$传播的平面电磁波里，:term[电场]{id="physics.electromagnetism.electric-field"}（electric field）和:term[磁场]{id="physics.electromagnetism.magnetic-field"}（magnetic field）的:term[能量密度]{id="physics.electromagnetism.energy-density"}（energy density）时时处处相等，$\frac{\varepsilon_0}{2}E^2=\frac{1}{2\mu_0}B^2$，总能量密度$u=\varepsilon_0E^2$；:term[坡印亭矢量]{id="physics.electromagnetism.poynting-vector"}（Poynting vector）沿传播方向，$\vb S=cu\,\uv n$。

:::proof
**证明思路**：单独一列[平面波](lesson:physics.electromagnetism.em-waves#thm-plane-wave)（plane wave）里${B=\frac Ec}$，又有${\mu_0\varepsilon_0c^2=1}$，所以

$$
\frac{B^2}{2\mu_0}=\frac{E^2}{2\mu_0c^2}=\frac{\varepsilon_0}{2}E^2 .
$$

$\vb E$和$\vb B$垂直，所以叉乘沿$\uv n$，大小就是两个大小的乘积：

$$
S=\frac{EB}{\mu_0}=\frac{E^2}{\mu_0c}=c\varepsilon_0E^2=cu .
$$
:::

读法：能量密度为$u$的一层场，以速度$c$沿传播方向平移。单位时间穿过单位面积的能量正是$cu$，所以能量随波一起以光速流动。弦上的行波也是这样，能量跟着波形走，见[波的能量与能流](lesson:physics.oscillations-waves.wave-energy)。

边界情况：几列波叠在一起时，${B=\frac Ec}$一般不成立，这个定理也就不能用。要先把各列的电场、磁场分别加起来，再算$u$和$\vb S$。第 5 题就是这样。

### 强度

一束稳定的光照在墙上，看上去亮得很平稳。可是可见光的频率是$10^{14}\,\mathrm{Hz}$量级。墙前面的:term[坡印亭矢量]{id="physics.electromagnetism.poynting-vector"}每秒要在零和最大值之间来回变上千万亿次。要用一个数说光有多强，只好取平均。

::anchor{id="def-intensity"}
先把:term[电磁波]{id="physics.electromagnetism.em-wave"}的坡印亭矢量对一个周期取平均，这个平均矢量的大小$I=|\langle\vb S\rangle|$叫作电磁波的:term[强度]{id="physics.electromagnetism.intensity"}（intensity），单位是$\mathrm{W/m^2}$；对真空中单独一列、:term[电场]{id="physics.electromagnetism.electric-field"}振幅为$E_0$的:term[线偏振]{id="physics.electromagnetism.wave-polarization"}（linear polarization）简谐平面波，$I=\frac12c\varepsilon_0E_0^2=\frac{E_0B_0}{2\mu_0}=c\langle u\rangle$。

读法：强度说的是，每平方米每秒平均送来多少能量。

为什么这样定义：强度就是单位时间垂直穿过单位面积的平均能量。一块正对着波、把它全部吸收的板，吸收的功率就等于强度乘以面积。

单独一列平面波里，$\vb S$的方向不变，大小是$c\varepsilon_0E_0^2$乘一个$\cos^2$。$\cos^2$对一个周期的平均是$\frac12$，那个$\frac12$就是这样来的。强度和电场振幅的平方成正比，振幅加倍，强度变成四倍。

光里混着许多频率时，就对很长的时间取平均。眼睛、底片测到的是不是这个平均，见第 7 题。

边界情况：两列振幅相同的波相向传播，叠成:term[驻波]{id="physics.oscillations-waves.standing-wave"}（standing wave）。这时$\vb S$来回变号，平均矢量是零，照定义强度也是零。能量是不是也没有了？第 5 题来算。

定义里先平均、再取大小，次序不能颠倒。

阳光在地球大气层外垂直照射时，强度约为$1361\,\mathrm{W/m^2}$。这是卫星测得的平均值，已经换算到日地的平均距离上。它随太阳活动有千分之一左右的起伏，以前叫「太阳常数」。

### 点源的强度和距离

一个点源以功率$P$向四周均匀地发出:term[电磁波]{id="physics.electromagnetism.em-wave"}，能量没有损失。以它为球心作一个半径为$r$的球面，不论$r$多大，单位时间穿过球面的能量都是$P$。所以

$$
I=\frac{P}{4\pi r^2} .
$$

:term[强度]{id="physics.electromagnetism.intensity"}和距离的平方成反比，:term[电场]{id="physics.electromagnetism.electric-field"}振幅就和距离成反比。这正是球面波（spherical wave）的振幅按$\frac1r$衰减，见[平面波与球面波](lesson:physics.oscillations-waves.waves-in-3d)。

离源很远时，一小块地方的波面几乎是平的，可以当平面波算，所以那里照样有${I=\frac12c\varepsilon_0E_0^2}$。

灯泡、太阳里，大量原子各自朝各个方向发光，合起来近似是均匀的。天线却总有发得多和发得少的方向，当成均匀的点源只是估计。

## 几何图像

:::anim{component="function-plot"}
range: { x: [0, 2], y: [-1.1, 2.2] }
functions:
  - expr: "0.5*(cos(2*pi*(x - s)) - r*cos(2*pi*(x + s)))^2"
    label: |
      电场的能量密度，以$\varepsilon_0E_0^2$为单位
  - expr: "0.5*(cos(2*pi*(x - s)) + r*cos(2*pi*(x + s)))^2"
    label: |
      磁场的能量密度，以$\varepsilon_0E_0^2$为单位
  - expr: "cos(2*pi*(x - s))^2 - r^2*cos(2*pi*(x + s))^2"
    label: |
      坡印亭矢量的$z$分量，以$c\varepsilon_0E_0^2$为单位
sliders:
  - name: s
    min: 0
    max: 1
    step: 0.05
    default: 0
    label: |
      时间，以周期为单位
  - name: r
    min: 0
    max: 1
    step: 0.25
    default: 0
    label: |
      反向传播的那列波的振幅，以$E_0$为单位
:::

动画画的是沿$z$轴（图上写作$x$，以波长为单位）的:term[能量密度]{id="physics.electromagnetism.energy-density"}和:term[坡印亭矢量]{id="physics.electromagnetism.poynting-vector"}。场和[真空中的电磁波](lesson:physics.electromagnetism.em-waves)里的动画一样。

${r=0}$时只有一列行波（traveling wave）。:term[电场]{id="physics.electromagnetism.electric-field"}和:term[磁场]{id="physics.electromagnetism.magnetic-field"}的能量密度两条曲线重合。坡印亭矢量（以$c\varepsilon_0E_0^2$为单位）正好等于两者之和，处处不是负的。三条曲线一起向右移，坡印亭矢量的平均值是$\frac12$。

${r=1}$时成了:term[驻波]{id="physics.oscillations-waves.standing-wave"}，两条能量密度的曲线不再重合。电场的能量和磁场的能量在空间上错开四分之一波长，在时间上此消彼长。坡印亭矢量有正有负。盯住一处，拖动时间，看它怎样变号，再去做第 5 题。

## 例题

### 例 1　阳光的电场和磁场

在地球大气层外，阳光垂直照射时的:term[强度]{id="physics.electromagnetism.intensity"}约为$1361\,\mathrm{W/m^2}$。把阳光当成一列简谐平面波，估计:term[电场]{id="physics.electromagnetism.electric-field"}和:term[磁场]{id="physics.electromagnetism.magnetic-field"}的振幅，以及:term[能量密度]{id="physics.electromagnetism.energy-density"}的时间平均。

**为什么想到这么做**：由${I=\frac12c\varepsilon_0E_0^2}$解出$E_0$。再用${B_0=\frac{E_0}{c}}$和${\langle u\rangle=\frac Ic}$。阳光包含许多频率，:term[偏振]{id="physics.electromagnetism.wave-polarization"}方向也杂乱，这样算出的是一个等效的振幅。

**推导**：电场的振幅是

$$
E_0=\sqrt{\frac{2I}{c\varepsilon_0}}=\sqrt{\frac{2\times1361}{3.00\times10^8\times8.854\times10^{-12}}}\,\mathrm{V/m}\approx1.01\times10^3\,\mathrm{V/m} .
$$

磁场的振幅和平均能量密度是

$$
B_0=\frac{E_0}{c}\approx3.4\times10^{-6}\,\mathrm T,\qquad \langle u\rangle=\frac Ic\approx4.5\times10^{-6}\,\mathrm{J/m^3} .
$$

晴天时，地面附近的大气里本来就有约一百伏每米的电场，阳光里的大约是它的十倍。不过它的方向每秒变化$10^{15}$次左右，推:term[电荷]{id="physics.electromagnetism.electric-charge"}（electric charge）的力来回抵消，我们一点也察觉不到。

开头的问题也有了答案。到了地面，阳光弱一些，一立方米里的能量还要更少。但是这点能量以光速流动。

每一秒，照到一平方米上的，是一根长三十万千米的光柱里的全部能量。阳光能晒热人，不是因为存着的能量多，而是因为它来得快。

### 例 2　电台的信号

把一个功率为$50\,\mathrm{kW}$的电台当成向四周均匀发射的点源，求$10\,\mathrm{km}$外的:term[强度]{id="physics.electromagnetism.intensity"}和:term[电场]{id="physics.electromagnetism.electric-field"}的振幅。

**为什么想到这么做**：能量均匀地分布在半径为$r$的球面上，由此求强度。再由${I=\frac12c\varepsilon_0E_0^2}$求振幅。

**推导**：强度和振幅是

$$
I=\frac{P}{4\pi r^2}=\frac{5.0\times10^4}{4\pi\times(1.0\times10^4)^2}\,\mathrm{W/m^2}\approx4.0\times10^{-5}\,\mathrm{W/m^2},
$$

$$
E_0=\sqrt{\frac{2I}{c\varepsilon_0}}\approx0.17\,\mathrm{V/m} .
$$

这个强度不到阳光的一千万分之一，收音机却收得很清楚。实际的天线向水平方向发得多，地面附近的强度比这个估计大一些，量级不变。

## 常见误区

- 「:term[电磁波]{id="physics.electromagnetism.em-wave"}的:term[强度]{id="physics.electromagnetism.intensity"}和:term[电场]{id="physics.electromagnetism.electric-field"}的振幅成正比。」和振幅的平方成正比。
- 「平面波里:term[磁场]{id="physics.electromagnetism.magnetic-field"}是电场的$\frac1c$，磁场的能量可以忽略。」单独一列平面波里，磁场的:term[能量密度]{id="physics.electromagnetism.energy-density"}时时处处和电场的相等，各占一半。
- 「知道了一处的电场，就能用${u=\varepsilon_0E^2}$和${S=cu}$算那里的能量和能流。」这只对单独一列平面波成立。:term[驻波]{id="physics.oscillations-waves.standing-wave"}里，某一刻可以有电场为零、磁场却很强的地方，这样算就会漏掉磁场的能量。
