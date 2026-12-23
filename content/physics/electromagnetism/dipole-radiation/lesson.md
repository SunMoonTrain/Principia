---
id: physics.electromagnetism.dipole-radiation
title: |
  电偶极辐射
goal: |
  会求振荡电偶极子的辐射场和辐射功率的角分布。
prerequisites: [physics.electromagnetism.retarded-potentials, physics.electromagnetism.em-wave-energy]
minutes: 43
summary: |
  振荡的电偶极子会辐射，$p_0$一定时，功率正比于$\omega^4$。
status: reviewed
---

## 这一节要回答的问题

中午抬头，天是蓝的。傍晚看落日，太阳是红的。照下来的是同样的阳光，穿过的是同样的空气。

可是把空气装进瓶子，一点颜色也看不出来。没有颜色的东西，怎么一会儿给出蓝，一会儿给出红？

答案要从最简单的辐射源找起：来回振荡的:term[电偶极子]{id="physics.electromagnetism.electric-dipole"}（electric dipole）。电台的天线，也是这样把:term[电磁波]{id="physics.electromagnetism.em-wave"}（electromagnetic wave）发出去的。

## 讲解

### 振荡的电偶极子

真空里，两个小金属球相距$d$，用细导线连起来。:term[电荷]{id="physics.electromagnetism.electric-charge"}（electric charge）在两球之间来回流动。一个球带${q(t)=q_0\cos\omega t}$，另一个带$-q(t)$。

这是一个随时间振荡的:term[电偶极子]{id="physics.electromagnetism.electric-dipole"}。它的:term[电偶极矩]{id="physics.electromagnetism.dipole-moment"}（electric dipole moment）是

$$
\vb p(t)=p_0\cos\omega t\,\uv z,\qquad p_0=q_0d .
$$

导线里的:term[电流]{id="physics.electromagnetism.electric-current"}（electric current）是${I=\dv qt}$，所以${Id\,\uv z=\dot{\vb p}}$。字母上的点表示对时间求导。

天线里来回振动的电子，被光照射的分子里来回振动的:term[电子云]{id="physics.quantum-mechanics.electron-cloud"}（electron cloud），都可以这样看。

下面设偶极子的大小远小于波长：

$$
d\ll\lambda=\frac{2\pi c}{\omega} .
$$

光走过偶极子的时间，就远小于周期。偶极子上各处的:term[推迟时间]{id="physics.electromagnetism.retarded-time"}（retarded time）可以当作相同。

::anchor{id="def-radiation-zone"}
离振荡电偶极子的距离$r$远大于波长的区域叫作辐射区（radiation zone）。$r$远小于波长、又远大于偶极子本身的区域叫作近区（near zone）。

读法：隔着许多个波长的地方是辐射区，连波长的一个零头都不到的地方是近区。

为什么这样定义：两种区域里起主要作用的项不同，几何图像里的动画画出了这一点。

- 近区里，:term[电场]{id="physics.electromagnetism.electric-field"}（electric field）跟着偶极矩同步变化，就是静电偶极子的电场。这里可以用:term[准静态]{id="physics.electromagnetism.quasi-static"}（quasi-static）处理。
- 辐射区里，按$\frac1r$减小的:term[辐射场]{id="physics.electromagnetism.radiation-field"}（radiation field）占绝对优势。它以光速向外传播，带走能量。

边界情况：$r$在$\frac{\lambda}{2\pi}$上下时，各项差不多大，要用完整的式子（第 5 题）。

### 辐射区的场和辐射功率

::anchor{id="thm-dipole-fields"}
定理（电偶极辐射的场）：真空里，大小远小于波长的振荡:term[电偶极子]{id="physics.electromagnetism.electric-dipole"}${\vb p(t)=p_0\cos\omega t\,\uv z}$，在辐射区的场是${\vb E=-\frac{\mu_0p_0\omega^2}{4\pi}\cdot\frac{\sin\theta}{r}\cos\bigl[\omega\bigl(t-\frac rc\bigr)\bigr]\,\uv\theta}$，${\vb B=\frac{E_\theta}{c}\,\uv\psi}$。$\theta$是场点方向和偶极子轴线的夹角，$\psi$是方位角。

读法：离得越远，场的振幅越小。越靠近轴线的方向，振幅也越小。:term[电场]{id="physics.electromagnetism.electric-field"}在过轴线的平面里，:term[磁场]{id="physics.electromagnetism.magnetic-field"}（magnetic field）绕着轴线转圈，两者同时最大，同时为零。

:::proof
**证明思路**：矢势由导线里的:term[电流]{id="physics.electromagnetism.electric-current"}给出。${r\gg d}$时，偶极子上各处到场点的距离都约为$r$。${d\ll\lambda}$时，:term[推迟时间]{id="physics.electromagnetism.retarded-time"}都约为$t-\frac rc$。由:term[推迟势]{id="physics.electromagnetism.retarded-potentials"}（retarded potentials），

$$
\vb A=\frac{\mu_0}{4\pi r}\,\dot{\vb p}\Bigl(t-\frac rc\Bigr) .
$$

标势由:term[洛伦茨规范]{id="physics.electromagnetism.lorenz-gauge"}（Lorenz gauge）的条件${\divg\vb A+\frac{1}{c^2}\pdv\varphi t=0}$求出。辐射区里只留按$\frac1r$减小的项：

$$
\varphi=\frac{\cos\theta}{4\pi\varepsilon_0cr}\,\dot p\Bigl(t-\frac rc\Bigr) .
$$

最后求${\vb E=-\nabla\varphi-\pdv{\vb A}t}$。只需对$\dot p$里的$r$求导，其余的导数多出一个$\frac1r$，可以略去。两项沿径向的部分正好抵消，剩下沿$\uv\theta$的部分：

$$
E_\theta=\frac{\mu_0\sin\theta}{4\pi r}\,\ddot p\Bigl(t-\frac rc\Bigr) .
$$

代入${\ddot p=-\omega^2p}$，就是定理里的式子。${\vb B=\curl\vb A}$用同样的办法算。
:::

::anchor{id="thm-dipole-power"}
定理（电偶极辐射的功率）：真空里，大小远小于波长的振荡电偶极子${\vb p(t)=p_0\cos\omega t\,\uv z}$，在和轴线成$\theta$角的方向上，单位:term[立体角]{id="physics.electromagnetism.solid-angle"}（solid angle）里的平均辐射功率是$\frac{\mu_0p_0^2\omega^4}{32\pi^2c}\sin^2\theta$。总的平均辐射功率是${\langle P\rangle=\frac{\mu_0p_0^2\omega^4}{12\pi c}}$。

:::proof
**证明思路**：:term[坡印亭矢量]{id="physics.electromagnetism.poynting-vector"}（Poynting vector）是${\vb S=\frac1{\mu_0}\vb E\times\vb B}$，它的大小是单位时间流过单位垂直面积的能量，见[坡印亭定理](lesson:physics.electromagnetism.poynting-theorem#def-poynting-vector)。辐射区里$\vb E$、$\vb B$和$\uv r$两两垂直，所以

$$
\vb S=\frac{E^2}{\mu_0c}\,\uv r=\frac{\mu_0p_0^2\omega^4\sin^2\theta}{16\pi^2cr^2}\cos^2\Bigl[\omega\Bigl(t-\frac rc\Bigr)\Bigr]\,\uv r .
$$

$\cos^2$的平均是$\frac12$。再乘以$r^2$，就是单位立体角的平均功率。对整个球面积分，用${\int\sin^2\theta\,\dd\Omega=\frac{8\pi}{3}}$，得到$\langle P\rangle$。
:::

读法：沿轴线没有辐射，垂直于轴线的平面里最强。竖直的天线主要向四周水平地发射，正上方收不到。

功率正比于$\omega^4$，说的是:term[电偶极矩]{id="physics.electromagnetism.dipole-moment"}的振幅不变。这时频率高一点，功率就大得多。

这个:term[辐射场]{id="physics.electromagnetism.radiation-field"}和[拉莫尔公式](lesson:physics.electromagnetism.larmor-formula#thm-slow-radiation)里低速:term[电荷]{id="physics.electromagnetism.electric-charge"}的辐射场形式一样，只是$q\vb a$换成了$\ddot{\vb p}$。

1887 年到 1888 年，赫兹（Heinrich Hertz）用两根金属棒，中间夹一个火花隙，做成了振荡偶极子。他用它发出并检测到了:term[电磁波]{id="physics.electromagnetism.em-wave"}，第一次用实验证实了电磁波存在。

### 天线和天空的颜色

::anchor{id="def-radiation-resistance"}
天线里:term[电流]{id="physics.electromagnetism.electric-current"}的振幅是$I_0$时，平均辐射功率可以写成${\langle P\rangle=\frac12R_{\mathrm{rad}}I_0^2}$，$R_{\mathrm{rad}}$叫作天线的辐射电阻（radiation resistance）。

读法：天线向外辐射，对电源来说，就像多接了一个阻值是$R_{\mathrm{rad}}$的:term[电阻]{id="physics.electromagnetism.resistance"}（resistance）。

为什么这样定义：辐射能量和把能量变成热，都要电源付出功率。用同一个单位，两笔开销就能直接比较。

上面的模型里，电流沿天线处处相同，${p_0=\frac{I_0d}{\omega}}$。代进总功率，得

$$
R_{\mathrm{rad}}=\frac{\mu_0d^2\omega^2}{6\pi c}=\frac{2\pi}{3}\sqrt{\frac{\mu_0}{\varepsilon_0}}\Bigl(\frac d\lambda\Bigr)^2\approx789\Bigl(\frac d\lambda\Bigr)^2\,\Omega .
$$

边界情况：真实的短天线，两端的电流是零，从中间向两端近似均匀地减小。它的辐射电阻约为这个值的$\frac14$。天线的长度和波长差不多时，${d\ll\lambda}$不成立，这个式子就不能用了。天线该做多长，见第 8 题。

现在看开头的天空。阳光照到空气分子上，分子里的:term[电子云]{id="physics.quantum-mechanics.electron-cloud"}被:term[电场]{id="physics.electromagnetism.electric-field"}推着振动。每个分子都成了一个小的振荡:term[电偶极子]{id="physics.electromagnetism.electric-dipole"}，把一部分光向四面八方辐射出去。这叫散射（scattering）。

可见光的频率，远低于空气分子里电子的共振频率（resonance frequency）。这时:term[电偶极矩]{id="physics.electromagnetism.dipole-moment"}的振幅几乎和频率无关（见[介质的色散](lesson:physics.electromagnetism.dispersion#thm-oscillator-model)里的振子模型）。所以散射的功率正比于$\omega^4$，蓝光比红光散射得多，多几倍见例 2。

空气分子的位置杂乱，向旁边散射的光，功率可以一个分子一个分子地相加，这里当已知。每个分子散射的光极少，瓶子里的那点空气看不出颜色。几千米厚的大气加起来，才看得见。

于是同样的空气给出两种颜色：

- 看头顶，看到的是被散射过来的光，偏蓝。
- 看落日，看到的是直射过来的光。它斜着穿过很厚的大气，蓝光沿途被散射掉，剩下的偏红。

瑞利（Lord Rayleigh）在 1871 年给出了这个解释。

## 几何图像

![振荡电偶极子某一时刻在过轴线的平面里的电场线：靠近偶极子的电场线两端连在偶极子上，远处的电场线自己闭合成圈，和偶极子脱离；轴线方向上没有伸出去的电场线](dipole-field-lines.svg)

图里是${\omega t=\frac\pi4}$时，过振荡:term[电偶极子]{id="physics.electromagnetism.electric-dipole"}轴线的平面里的:term[电场线]{id="physics.electromagnetism.field-line"}（electric field line）。偶极子在中心，轴线竖直，中心附近一小块没有画。

靠近偶极子的电场线两端连在偶极子上，和静电偶极子的电场线相似。远处的电场线自己闭合成圈，已经和偶极子脱离，以光速向外传播。相邻两层圈的转向相反，远处相隔半个波长。轴线方向上没有电场线伸出去，那里没有辐射。

:::anim{component="function-plot"}
range: { x: [0, 12], y: [-3, 3] }
functions:
  - expr: "(1 - 1/x^2)*cos(2*pi*s - x) + sin(2*pi*s - x)/x"
    label: |
      赤道面上电场的$z$分量乘以$kr$
  - expr: "cos(2*pi*s - x)"
    label: |
      只有辐射场时
sliders:
  - name: s
    min: 0
    max: 1
    step: 0.05
    default: 0
    label: |
      时间，以周期为单位
:::

横轴是到偶极子的距离乘以${k=\frac{2\pi}\lambda}$，${kr=2\pi}$就是一个波长。纵轴是赤道面（${\theta=90^\circ}$）上:term[电场]{id="physics.electromagnetism.electric-field"}的$z$分量乘以$kr$。它的单位取$\frac{p_0k^3}{4\pi\varepsilon_0}$。乘上$kr$，按$\frac1r$减小的:term[辐射场]{id="physics.electromagnetism.radiation-field"}就显成等幅的波。

远处两条曲线重合，是以光速向外传播的辐射场。近处多出的部分里，按$\frac1{r^3}$变的一项最大。它和:term[电偶极矩]{id="physics.electromagnetism.dipole-moment"}同步振动，就是静电偶极子的场（第 5 题）。

## 例题

### 例 1　短天线

一根长$0.50\,\mathrm m$的天线，:term[电流]{id="physics.electromagnetism.electric-current"}的振幅是$2.0\,\mathrm A$，频率$30\,\mathrm{MHz}$，电流沿天线处处相同。求它的[辐射电阻](lesson:physics.electromagnetism.dipole-radiation#def-radiation-resistance)和平均辐射功率。取${\mu_0=4\pi\times10^{-7}\,\mathrm{H/m}}$，${c=3.00\times10^8\,\mathrm{m/s}}$。

**为什么想到这么做**：波长${\lambda=\frac cf=10\,\mathrm m}$，是天线长度的 20 倍，可以当作振荡:term[电偶极子]{id="physics.electromagnetism.electric-dipole"}。电流处处相同时，${p_0=\frac{I_0d}{\omega}}$，辐射电阻的式子直接能用。

**推导**：

$$
R_{\mathrm{rad}}=\frac{\mu_0d^2\omega^2}{6\pi c}=\frac{4\pi\times10^{-7}\times0.50^2\times(2\pi\times3.0\times10^7)^2}{6\pi\times3.00\times10^8}\,\Omega\approx1.97\,\Omega .
$$

用$789\times0.05^2\,\Omega$算，也是这个数。平均辐射功率是

$$
\langle P\rangle=\frac12R_{\mathrm{rad}}I_0^2\approx\frac12\times1.97\times2.0^2\,\mathrm W\approx3.95\,\mathrm W .
$$

2 安的电流不算小，每秒却只辐射出约 4 焦耳。换成一个$100\,\Omega$的:term[电阻]{id="physics.electromagnetism.resistance"}，通同样的电流，每秒要放出 200 焦耳的热。

### 例 2　蓝天

空气分子散射阳光的功率正比于$\omega^4$。求波长$450\,\mathrm{nm}$的蓝光和$700\,\mathrm{nm}$的红光，散射功率之比。设两种光照到分子上的:term[强度]{id="physics.electromagnetism.intensity"}（intensity，单位面积上的平均功率）相同。

**为什么想到这么做**：强度相同，:term[电场]{id="physics.electromagnetism.electric-field"}的振幅就相同，分子的:term[电偶极矩]{id="physics.electromagnetism.dipole-moment"}振幅也相同。散射功率正比于$\omega^4$，也就是正比于$\frac1{\lambda^4}$。

**推导**：

$$
\Bigl(\frac{700}{450}\Bigr)^4\approx5.9 .
$$

蓝光被散射得约是红光的 6 倍。从各个方向射到眼睛里的散射光偏蓝，天空就是蓝的。

太阳在头顶时，阳光穿过的大气薄，直射的阳光几乎是白的。日落时，它斜着穿过的大气，厚度是头顶的几十倍。蓝光沿途被散射掉的多，剩下的光偏红。

## 常见误区

- 「天线朝各个方向发射得一样强。」振荡:term[电偶极子]{id="physics.electromagnetism.electric-dipole"}沿轴线不辐射，垂直于轴线最强，角分布正比于$\sin^2\theta$。
- 「电偶极辐射的功率总是正比于频率的四次方。」那是:term[电偶极矩]{id="physics.electromagnetism.dipole-moment"}的振幅不变时。短天线里:term[电流]{id="physics.electromagnetism.electric-current"}的振幅不变时，${p_0=\frac{I_0d}{\omega}}$，功率正比于$\omega^2$。
- 「散射正比于$\omega^4$，天空应该是紫色的。」紫光确实散射得更多。可是阳光里紫光比蓝光少，人眼对紫光又不敏感，合起来看，天空是蓝的。
