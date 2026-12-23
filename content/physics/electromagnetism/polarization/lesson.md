---
id: physics.electromagnetism.polarization
title: |
  电介质与极化
goal: |
  会由极化强度求束缚电荷，并说明电介质为什么会削弱电场。
prerequisites: [physics.electromagnetism.electric-dipole, physics.electromagnetism.gauss-differential, physics.electromagnetism.conductors]
minutes: 48
summary: |
  极化强度的负散度和法向分量，就是电介质里的束缚电荷。
status: reviewed
---

## 这一节要回答的问题

给:term[平行板电容器]{id="physics.electromagnetism.capacitor"}（parallel-plate capacitor）充好电，断开电源，极板（plate）上的:term[电荷]{id="physics.electromagnetism.electric-charge"}（electric charge）就跑不掉了。这时往两板之间插进一块玻璃。玻璃不带电，也不导电，插的时候也没有碰到极板。

可是接在两板上的静电计（electrometer）读数却掉下去一大截。把玻璃抽出来，读数又回去了。

电荷一点也没有少，两板的:term[电势差]{id="physics.electromagnetism.potential-difference"}（potential difference）凭什么变小？玻璃里发生了什么？

## 讲解

### 电介质和极化

原子里有带正电的原子核和带负电的:term[电子云]{id="physics.quantum-mechanics.electron-cloud"}（electron cloud）。放进:term[电场]{id="physics.electromagnetism.electric-field"}（electric field）里，两者受的电力方向相反，被稍微拉开。原子就有了一个顺着电场的:term[电偶极矩]{id="physics.electromagnetism.dipole-moment"}（electric dipole moment）。

水分子这类极性分子（polar molecule）本来就有电偶极矩，约$6.2\times10^{-30}\,\mathrm{C\,m}$（见[电偶极子](lesson:physics.electromagnetism.electric-dipole)）。没有电场时，它们的方向杂乱。有了电场，力矩让它们倾向于转到顺着电场的方向。

两种情形，结果一样：一块物质里出现了许多顺着电场的电偶极矩。

::anchor{id="def-dielectric"}
:term[绝缘体]{id="physics.electromagnetism.insulator"}（insulator）放进电场里，分子产生电偶极矩，或者原有的电偶极矩转向电场，这种现象叫作极化（polarization）。从极化的角度看，绝缘体叫作:term[电介质]{id="physics.electromagnetism.dielectric"}（dielectric）。

读法：电介质还是那些绝缘体，只是现在关心的是里面的正、负:term[电荷]{id="physics.electromagnetism.electric-charge"}错开了多少。

为什么这样定义：电介质里没有能长距离移动的电荷。它自己不带电时，对电场的影响全部来自分子尺度上的正、负电荷错开。所以要用电偶极矩来描述。

边界情况：:term[导体]{id="physics.electromagnetism.conductor"}（conductor）里的电荷能一直移动到表面，把内部的电场完全抵消。电介质里的电荷只能挪一点点，抵消不完。食盐这样的晶体里没有单个的分子，电场让正、负离子稍微错开，也算极化。

::anchor{id="def-polarizability"}
不太强的电场里，原子产生的电偶极矩和它所受的电场成正比，${\vb p=\alpha\vb E}$。比例系数$\alpha$叫作这种原子的:term[极化率]{id="physics.electromagnetism.polarizability"}（polarizability），单位是$\mathrm{C\,m^2/V}$。

读法：$\alpha$越大，同样的电场拉出的电偶极矩越大。

为什么这样定义：电场弱时，电子云被拉开的距离和拉力成正比，像一根弹簧。$\alpha$量的是这根「弹簧」有多软。

量子力学算出，基态氢原子的极化率是

$$
\alpha=4.5\times4\pi\varepsilon_0a_0^3\approx7.42\times10^{-41}\,\mathrm{C\,m^2/V},
$$

其中$a_0$是:term[玻尔半径]{id="physics.quantum-mechanics.bohr-radius"}（Bohr radius）。

边界情况：电场很强时，$\vb p$和$\vb E$不再成正比。强到一定程度，还会把电子拉走。

### 极化强度和束缚电荷

::anchor{id="def-polarization"}
在:term[电介质]{id="physics.electromagnetism.dielectric"}里取一小块，体积是$\Delta V$。这一小块里所有分子的:term[电偶极矩]{id="physics.electromagnetism.dipole-moment"}之和，除以$\Delta V$，叫作那里的:term[极化强度]{id="physics.electromagnetism.polarization"}（polarization density）$\vb P$，单位是$\mathrm{C/m^2}$。

读法：每一份体积里装着多少电偶极矩，朝着哪个方向。

为什么这样定义：分子太多，逐个算它们的:term[电场]{id="physics.electromagnetism.electric-field"}既不可能，也没必要，所以在一小块上取平均。这一小块要比分子大得多，又要比我们关心的尺度小得多。$\vb P\,\dd V$就是体积$\dd V$里的电偶极矩。

边界情况：每立方米有$n$个分子，每个的电偶极矩都是$\vb p$，那么${\vb P=n\vb p}$。真空里${\vb P=\vb 0}$。有的材料撤掉电场以后，极化还能保持很久，例如驻极体（electret）。所以$\vb P$不一定要靠外电场维持。

极化会在哪里留下:term[电荷]{id="physics.electromagnetism.electric-charge"}？把它想成正电荷整体相对负电荷挪了一小段$\boldsymbol{\delta}$。设单位体积里参与极化的正电荷是$nq$，那么${\vb P=nq\boldsymbol{\delta}}$。穿过一个面元$\dd\vb a$的正电荷是

$$
nq\boldsymbol{\delta}\cdot\dd\vb a=\vb P\cdot\dd\vb a .
$$

在电介质里面取一个闭合曲面。从它围住的区域里，一共挪出去$\oint\vb P\cdot\dd\vb a$。原来是中性的，所以里面剩下的净电荷是

$$
-\oint\vb P\cdot\dd\vb a=-\int\divg\vb P\,\dd V .
$$

在电介质的表面上，挪出来的电荷没有地方可去，就堆在那里。

::anchor{id="def-bound-charge"}
极化的电介质里，因为正、负电荷错开，在体内或表面积累起来的电荷，叫作:term[束缚电荷]{id="physics.electromagnetism.bound-charge"}（bound charge），体密度和面密度记作$\rho_{\mathrm b}$、$\sigma_{\mathrm b}$。除此以外的电荷叫作:term[自由电荷]{id="physics.electromagnetism.free-charge"}（free charge），记作$\rho_{\mathrm f}$、$\sigma_{\mathrm f}$，例如:term[导体]{id="physics.electromagnetism.conductor"}里能移动的电荷、放到物体上的电荷。

读法：束缚电荷是极化造成的，离不开自己的分子。「自由」说的是不来自极化。摩擦以后留在塑料表面的电荷挪不动，也算自由电荷。为什么要这样分成两种，见第 8 题。

::anchor{id="thm-bound-charge"}
定理（束缚电荷与极化强度）：设电介质里$\vb P$的偏导数连续，电介质外面是真空或导体。那么体内的束缚电荷体密度是${\rho_{\mathrm b}=-\divg\vb P}$，表面上的束缚电荷面密度是${\sigma_{\mathrm b}=\vb P\cdot\uv n}$，$\uv n$是表面向外的单位法向量。

:::proof
**证明思路**：体密度由上面的论证和散度定理（divergence theorem）得出。闭合曲面可以任意取，所以每一点的体密度都是$-\divg\vb P$。

在表面上，沿$\uv n$方向穿出面元$\dd a$的正电荷是$\vb P\cdot\uv n\,\dd a$。它们出不了电介质，就堆在表面上，所以面密度是$\vb P\cdot\uv n$。
:::

读法：极化均匀的地方，挪出去多少就挪进来多少，体内没有束缚电荷。表面上，$\vb P$朝外的地方，束缚电荷是正的，朝里的地方是负的。

边界情况：两块电介质贴在一起时，每一块在交界面上各算一份$\vb P\cdot\uv n$，再相加。

把体内和表面的束缚电荷加起来，

$$
\int\rho_{\mathrm b}\,\dd V+\oint\sigma_{\mathrm b}\,\dd a=-\oint\vb P\cdot\dd\vb a+\oint\vb P\cdot\dd\vb a=0 .
$$

极化只是把电荷挪了地方，没有添加电荷。

束缚电荷是真实的电荷，也按:term[库仑定律]{id="physics.electromagnetism.coulomb-law"}（Coulomb's law）产生电场。极化的电介质在外面产生的电场，就是它们的电场（p5）。在电介质里面，把电场在比分子大的尺度上平均以后，也是这样，这里不证。

### 电介质为什么削弱电场

回到开头那块玻璃。它是:term[电介质]{id="physics.electromagnetism.dielectric"}，极化以后，$\vb P$顺着:term[电场]{id="physics.electromagnetism.electric-field"}。

- 电场进入玻璃的那一面，$\vb P$指向玻璃里面，${\vb P\cdot\uv n<0}$，那里出现负的:term[束缚电荷]{id="physics.electromagnetism.bound-charge"}。
- 电场离开玻璃的那一面，出现正的束缚电荷。

这两层:term[电荷]{id="physics.electromagnetism.electric-charge"}在玻璃里产生的电场，从正的一面指向负的一面，正好和原来的电场相反。所以玻璃里的电场变弱了。

:term[电势差]{id="physics.electromagnetism.potential-difference"}是电场从一块极板到另一块的积分。极板上的电荷没有变，玻璃里的电场却弱了，积出来的电势差就小了。抽出玻璃，两板之间不再有束缚电荷，静电计的读数就回到原来的值。

:term[导体]{id="physics.electromagnetism.conductor"}[抵消电场](lesson:physics.electromagnetism.conductors)是同一个道理。只是电介质里的电荷挪不远，抵消不完。

边界情况：削弱多少，和电介质的形状有关。薄板的板面和外电场平行时，束缚电荷只出现在两头窄窄的边上。它们离板的中间很远，那里的电场几乎不变弱。

电场不均匀时，电介质极化后还会被拉向电场强的地方。带电的梳子吸起碎纸屑就是这样，见[电偶极子](lesson:physics.electromagnetism.electric-dipole)第 7 题。

## 几何图像

![左：极化的电介质板，里面的小箭头是分子的电偶极矩，都顺着外电场；右：等效的束缚电荷只在两个表面上，左面负、右面正，它们在板里的电场和外电场相反](polarized-slab.svg)

左图是一块:term[电介质]{id="physics.electromagnetism.dielectric"}板，放在向右的匀强:term[电场]{id="physics.electromagnetism.electric-field"}里。每个小箭头代表一小块的:term[电偶极矩]{id="physics.electromagnetism.dipole-moment"}，:term[极化强度]{id="physics.electromagnetism.polarization"}处处相同。

板里面，一个分子的正端挨着下一个分子的负端，平均起来互相抵消。所以${\divg\vb P=0}$，体内没有:term[束缚电荷]{id="physics.electromagnetism.bound-charge"}。只有左右两个表面上各剩下一层，就是右图里的负号和正号。虚线箭头是这两层:term[电荷]{id="physics.electromagnetism.electric-charge"}在板里产生的电场。

## 例题

### 例 1　电容器里的电介质板

:term[平行板电容器]{id="physics.electromagnetism.capacitor"}两板上的:term[自由电荷]{id="physics.electromagnetism.free-charge"}面密度是$\pm\sigma_{\mathrm f}$。板间平行地放着一块:term[电介质]{id="physics.electromagnetism.dielectric"}板，比如开头的玻璃。它的:term[极化强度]{id="physics.electromagnetism.polarization"}均匀，大小是$P$，从正极板指向负极板，垂直于板面。求电介质板里和板外空隙里的:term[电场]{id="physics.electromagnetism.electric-field"}。

**为什么想到这么做**：$\vb P$均匀，体内没有:term[束缚电荷]{id="physics.electromagnetism.bound-charge"}，只在电介质板的两个表面上有$\mp P$。所有:term[电荷]{id="physics.electromagnetism.electric-charge"}都分布在相互平行的大平面上，电场可以由各个带电平面的电场叠加（见[用高斯定律求对称电场](lesson:physics.electromagnetism.gauss-applications)）。

**推导**：两块极板在板间产生的电场是$\frac{\sigma_{\mathrm f}}{\varepsilon_0}$，从正极板指向负极板。

电介质板靠正极板的那一面带$-P$，另一面带$+P$。这一对束缚电荷只在电介质板里面产生电场，大小是$\frac{P}{\varepsilon_0}$，方向和极板的相反。所以

- 空隙里，${E=\frac{\sigma_{\mathrm f}}{\varepsilon_0}}$。
- 电介质板里，${E=\frac{\sigma_{\mathrm f}-P}{\varepsilon_0}}$。

空隙里的电场和没有玻璃时一样，玻璃里的变弱了。所以玻璃越厚，:term[电势差]{id="physics.electromagnetism.potential-difference"}掉得越多。$P$又由电场决定，怎样把它求出来，见[电位移与线性电介质](lesson:physics.electromagnetism.electric-displacement)。

### 例 2　径向极化的球

半径为$R$的:term[电介质]{id="physics.electromagnetism.dielectric"}球，:term[极化强度]{id="physics.electromagnetism.polarization"}是${\vb P=k\vb r}$。$k$是正的常量，$\vb r$从球心量起。求:term[束缚电荷]{id="physics.electromagnetism.bound-charge"}，以及球里球外的:term[电场]{id="physics.electromagnetism.electric-field"}。

**为什么想到这么做**：$\vb P$已知，直接求$-\divg\vb P$和表面上的$\vb P\cdot\uv n$。:term[电荷]{id="physics.electromagnetism.electric-charge"}分布球对称，再用:term[高斯定律]{id="physics.electromagnetism.gauss-law"}（Gauss's law）求电场。

**推导**：${\divg(k\vb r)=3k}$，所以体内${\rho_{\mathrm b}=-3k}$。球面上${\vb P\cdot\uv r=kR}$，所以${\sigma_{\mathrm b}=kR}$。总的束缚电荷是

$$
-3k\cdot\frac43\pi R^3+kR\cdot4\pi R^2=0,
$$

所以球外的电场为零。

在球里，半径为$r$的球面包住的电荷是$-3k\cdot\frac43\pi r^3$，所以

$$
E_r=\frac{1}{4\pi\varepsilon_0}\frac{-4\pi kr^3}{r^2}=-\frac{kr}{\varepsilon_0},
$$

也就是${\vb E=-\frac{\vb P}{\varepsilon_0}}$，和$\vb P$反向。

球面上明明有一层正电荷，在球外却一点电场也量不到。里面的负电荷正好把它抵消了。

## 常见误区

- 「:term[极化强度]{id="physics.electromagnetism.polarization"}大的地方，体内的:term[束缚电荷]{id="physics.electromagnetism.bound-charge"}就多。」要看的是$\vb P$怎样随位置变化，不是它有多大。均匀极化时，$\vb P$再大，体内也没有束缚电荷。
- 「中性的:term[电介质]{id="physics.electromagnetism.dielectric"}在:term[电场]{id="physics.electromagnetism.electric-field"}里不受力。」匀强电场里合力为零。电场不均匀时，空气里的电介质会被拉向电场强的地方。
- 「极化强度从正:term[电荷]{id="physics.electromagnetism.electric-charge"}指向负电荷。」:term[电偶极矩]{id="physics.electromagnetism.dipole-moment"}从负电荷指向正电荷，$\vb P$也一样。普通的电介质里，它顺着让它极化的电场。
