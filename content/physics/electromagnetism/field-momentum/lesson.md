---
id: physics.electromagnetism.field-momentum
title: |
  电磁场的动量
goal: |
  会求电磁场的动量密度，并用它解释辐射压力和「藏在场里的动量」。
prerequisites: [physics.electromagnetism.em-wave-energy]
minutes: 45
summary: |
  电磁场带着动量：光照在物体上有压强，静止的场里也可藏动量。
status: reviewed
---

## 这一节要回答的问题

2010 年，日本的伊卡洛斯号（IKAROS）飞船在太空里张开一张边长 14 米的方形薄膜。不用喷气，也不用烧燃料，只让阳光照着，它的速度就慢慢变了。光没有质量，怎么推得动一艘三百来千克的飞船？推力有多大？

还有一件怪事。两个运动的:term[电荷]{id="physics.electromagnetism.electric-charge"}（electric charge）之间，作用力和反作用力并不总是等大反向，见[电场](lesson:physics.electromagnetism.electric-field)第 7 题。动量还守恒吗？

## 讲解

### 吸收电磁波得到的动量

一列:term[平面电磁波]{id="physics.electromagnetism.em-wave"}（plane electromagnetic wave）照到物体上。:term[电场]{id="physics.electromagnetism.electric-field"}（electric field）推动物体里的:term[电荷]{id="physics.electromagnetism.electric-charge"}沿电场方向振动，电荷从波里吸收能量。:term[磁场]{id="physics.electromagnetism.magnetic-field"}（magnetic field）对运动电荷的力${q\vb v\times\vb B}$却指向传播方向，推着物体往前走。吸收的能量和得到的动量之间，有一个确定的比例。

::anchor{id="thm-absorbed-momentum"}
定理（吸收电磁波得到的动量）：真空中单独一列平面电磁波照到物体上，物体从波里吸收能量$U$时，沿传播方向得到动量$\frac Uc$；这里设物体里电荷的速度远小于光速，并且垂直于传播方向。

:::proof
**证明思路**：单独一列平面波（plane wave）里${\vb B=\frac1c\uv n\times\vb E}$。电荷$q$的速度$\vb v$垂直于$\uv n$，所以

$$
\vb v\times(\uv n\times\vb E)=\uv n(\vb v\cdot\vb E)-\vb E(\vb v\cdot\uv n)=\uv n(\vb v\cdot\vb E) .
$$

磁力就是

$$
q\vb v\times\vb B=\frac{q\vb v\cdot\vb E}{c}\,\uv n .
$$

$q\vb v\cdot\vb E$正是电场对它做功的功率，也就是它吸收能量的快慢。两边对时间积分，得到的动量是吸收的能量除以$c$，沿$\uv n$。

电场的力垂直于$\uv n$，方向随波来回变，许多个周期下来平均抵消。
:::

读法：$c$很大，所以同样的能量，由光送来时，带的动量非常小。

::anchor{id="def-radiation-pressure"}
电磁波照在物体表面上，单位面积受到的垂直于表面的力叫作:term[辐射压强]{id="physics.electromagnetism.radiation-pressure"}（radiation pressure）；:term[强度]{id="physics.electromagnetism.intensity"}（intensity）为$I$的平面波垂直照到完全吸收的表面上，辐射压强是$\frac Ic$，照到完全反射的表面上是$\frac{2I}c$。

为什么这样定义：单位时间照到单位面积上的能量是$I$。完全吸收时，由[吸收电磁波的那条定理](lesson:physics.electromagnetism.field-momentum#thm-absorbed-momentum)，得到动量$\frac Ic$。完全反射时，波的动量从$\frac Ic$变成反向的$\frac Ic$，表面得到两倍。

这个压强非常小。地球附近，阳光照在完全吸收的表面上，只有

$$
\frac{1361}{3.00\times10^8}\,\mathrm{Pa}\approx4.5\times10^{-6}\,\mathrm{Pa} ,
$$

不到大气压的两百亿分之一。

边界情况：斜着照时，这两个式子都要改。同样一束光摊在更大的面积上，表面受的力也不一定垂直于表面。第 5 题来算。

麦克斯韦（James Clerk Maxwell）在他 1873 年的书里就预言了光的压强。1900 年前后，列别捷夫（Pyotr Lebedev）先在实验里测出了它。尼科尔斯（Ernest Fox Nichols）和赫尔（Gordon Ferrie Hull）随后也测到了，都和预言相符。

彗星的尘埃尾巴也和它有关，见第 8 题。开头的伊卡洛斯号，是第一艘在行星际空间里用太阳帆航行的飞船。它受的推力有多大，例 1 来算。

### 电磁场的动量密度

物体得到的动量是从哪里来的？只能来自波。带着能量$U$的一列平面波，就带着动量$\frac Uc$。

取一段长为$c\,\dd t$、横截面积为$A$的波，:term[能量密度]{id="physics.electromagnetism.energy-density"}（energy density）是$u$。它的能量是$uAc\,\dd t$，动量就是$uA\,\dd t$。除以体积，单位体积的动量是${\frac uc=\frac{S}{c^2}}$。后一个式子对任意的电磁场都成立，前一个不一定。

::anchor{id="thm-momentum-density"}
定理（电磁场的动量）：电磁场带有动量，它的:term[动量密度]{id="physics.electromagnetism.momentum-density"}（momentum density），即单位体积的动量，是$\vb g=\varepsilon_0\vb E\times\vb B=\frac{\vb S}{c^2}$；设一个固定的区域里，:term[电荷]{id="physics.electromagnetism.electric-charge"}只受电磁力，也没有电荷穿过边界，那么电荷的动量加上场的动量，只因为边界上的场对它施加的力而改变，边界上没有场时，两者之和守恒。

读法：边界上没有场时，电荷失去的动量没有消失，是存进了场里，或者反过来。

:::proof
**证明思路**：区域里，单位体积的电荷受力是${\vb f=\rho\vb E+\vb J\times\vb B}$。用:term[麦克斯韦方程组]{id="physics.electromagnetism.maxwell-equations"}（Maxwell's equations）把$\rho$、$\vb J$换成场：

$$
\vb f=\varepsilon_0(\divg\vb E)\vb E+\Bigl(\frac1{\mu_0}\curl\vb B-\varepsilon_0\pdv{\vb E}t\Bigr)\times\vb B .
$$

再由${\pdv{\vb B}t=-\curl\vb E}$，

$$
\pdv{}{t}(\vb E\times\vb B)=\pdv{\vb E}t\times\vb B-\vb E\times(\curl\vb E) .
$$

用它换掉含$\pdv{\vb E}t$的一项，整理得

$$
\vb f=-\pdv{\vb g}t+\varepsilon_0\bigl[(\divg\vb E)\vb E-\vb E\times(\curl\vb E)\bigr]+\frac1{\mu_0}(\curl\vb B)\times\vb B .
$$

后面几项只含场的空间导数。它们可以写成一个张量的散度，这个张量叫麦克斯韦应力张量（Maxwell stress tensor），这里不证。对区域积分，散度变成边界上的面积分。
:::

$\vb g$和:term[坡印亭矢量]{id="physics.electromagnetism.poynting-vector"}（Poynting vector）只差一个常数$\frac1{c^2}$，所以坡印亭矢量不为零的地方就有动量。位置和动量密度的叉乘$\vb r\times\vb g$是场的角动量密度，场也可以储存角动量。

狭义相对论里，能量密度和$\frac{\vb S}{c}$（也就是$c\vb g$）是电磁场的:term[能量-动量张量]{id="physics.special-relativity.stress-energy-tensor"}（stress–energy tensor）的分量。其余的分量由麦克斯韦应力张量给出，见[麦克斯韦方程组的协变形式](lesson:physics.special-relativity.covariant-maxwell)第 8 题。

### 藏在场里的动量

静止的:term[电荷]{id="physics.electromagnetism.electric-charge"}和磁铁之间，:term[电场]{id="physics.electromagnetism.electric-field"}和:term[磁场]{id="physics.electromagnetism.magnetic-field"}都不随时间变，$\vb E\times\vb B$却可以不为零。这时电荷和磁铁都不动，场里却储存着动量（见[坡印亭定理](lesson:physics.electromagnetism.poynting-theorem)第 8 题）。场一变化，这部分动量就可以交给电荷，例 2 就是这样。

边界情况：场的动量不为零，不等于整个系统会自己走起来。电荷和磁铁都静止时，磁铁里形成:term[电流]{id="physics.electromagnetism.electric-current"}（electric current）的电荷带着另一份动量。它和场的那份大小相等、方向相反，总动量是零。这一份来自相对论的效应，这里不讲。

两个运动的电荷之间，力为什么可以不等大反向？动量又去了哪里？第 7 题用同一条定理来想。

## 几何图像

![放在匀强磁场里的带电电容器：上板带正电，电场向下，磁场垂直纸面向里，两板之间场的动量密度向右；接通右边的电阻丝放电时，丝里向下的电流受的力也向右](capacitor-in-field.svg)

图里:term[电容器]{id="physics.electromagnetism.capacitor"}（capacitor）的上板带正电，两板之间:term[电场]{id="physics.electromagnetism.electric-field"}向下。整个电容器放在垂直纸面向里的匀强:term[磁场]{id="physics.electromagnetism.magnetic-field"}里，两板之间的$\varepsilon_0\vb E\times\vb B$向右。

用右边的:term[电阻]{id="physics.electromagnetism.resistance"}（resistance）丝把两板接通，:term[放电电流]{id="physics.electromagnetism.electric-current"}（discharge current）在丝里向下流，受的力$I\vb l\times\vb B$也向右。电容器放电时，整个装置被向右推了一下。这一推有多大，和场里原来的动量比怎样，见例 2。

## 例题

### 例 1　太阳帆

伊卡洛斯号的薄膜边长$14\,\mathrm m$，正对着太阳。在地球附近，阳光的:term[强度]{id="physics.electromagnetism.intensity"}是$1361\,\mathrm{W/m^2}$。设薄膜把光完全反射，求它受到的阳光的推力。

**为什么想到这么做**：完全反射时:term[辐射压强]{id="physics.electromagnetism.radiation-pressure"}是$\frac{2I}{c}$，乘以面积就是推力。

**推导**：

$$
F=\frac{2I}{c}A=\frac{2\times1361}{3.00\times10^8}\times14^2\,\mathrm N\approx1.8\times10^{-3}\,\mathrm N .
$$

这相当于一颗约$0.18\,\mathrm g$的小东西在地面上受的重力。真的薄膜不完全反射，也不总是平整地正对太阳，推力还要小一些。伊卡洛斯号实际测到的，约是$1.1\times10^{-3}\,\mathrm N$。

飞船约重 310 千克。照实际测到的推力算，速度每天只改变约$0.3\,\mathrm{m/s}$。可它不用燃料，一直都在。照这样推上半年，就有五十多米每秒。

光没有质量，却带着动量，推得很轻，但不会停。

### 例 2　放在磁场里的电容器

一个:term[平行板电容器]{id="physics.electromagnetism.capacitor"}面积为$A$、间距为$d$，带电$\pm Q$。它放在匀强:term[磁场]{id="physics.electromagnetism.magnetic-field"}$B$里，磁场和极板平行，电容器边缘的场不计。

产生磁场的是两大块平行的薄板，通着方向相反的:term[电流]{id="physics.electromagnetism.electric-current"}。它们也和极板平行，一上一下夹着电容器，远比它大。两块薄板彼此绝缘，各自的净电荷是零。

（1）求两板之间场的动量。

（2）用一根:term[电阻]{id="physics.electromagnetism.resistance"}丝把两板接通，:term[电荷]{id="physics.electromagnetism.electric-charge"}全部放掉，求电阻丝受到的磁力的总冲量。

**为什么想到这么做**：两板之间的场是均匀的，:term[动量密度]{id="physics.electromagnetism.momentum-density"}乘以体积就是总动量。放电电流流过电阻丝，丝在磁场里受力，把力对时间积分。

**推导**：（1）两板之间${E=\frac{Q}{\varepsilon_0A}}$，和$B$垂直，所以${g=\varepsilon_0EB=\frac{QB}{A}}$。乘以体积$Ad$，场的动量是$QBd$，方向沿$\vb E\times\vb B$。

（2）电流$I$在电阻丝里沿:term[电场]{id="physics.electromagnetism.electric-field"}方向流过两板之间的距离$d$。它受的力是$IdB$，方向也沿$\vb E\times\vb B$。对时间积分，流过的电荷总共是$Q$：

$$
\int IdB\,\dd t=QBd .
$$

它正好等于场里原来的动量。放电以后电场没有了，场的动量也没有了，电容器却得到了同样多的动量。

边界情况：两者正好相等，要靠题里的那种磁场。极板边缘散开的电场也在磁场里，也带动量。磁场由两大块平行薄板产生时，这些动量合起来是零，可以不计（这里不证）。

磁场要是由圆截面的长:term[螺线管]{id="physics.electromagnetism.solenoid"}（solenoid）产生，边缘的场就会抵掉一半。这时场的总动量只有$\frac12QBd$，电阻丝受的冲量却仍是$QBd$。动量仍然守恒，只是产生磁场的电流也受力，算总账时不能漏掉它。

## 常见误区

- 「光没有静止质量，所以没有动量。」:term[电磁波]{id="physics.electromagnetism.em-wave"}朝一个方向传播，带着能量$U$就带着动量$\frac Uc$，照到物体上会推它。
- 「:term[辐射压强]{id="physics.electromagnetism.radiation-pressure"}只由光的:term[强度]{id="physics.electromagnetism.intensity"}决定。」还和表面是吸收还是反射、光是正着还是斜着照有关。
- 「光风车（克鲁克斯辐射计）是被光的压强推着转的。」它在稀薄的气体里转，靠的是叶片两面受热不同引起的气体作用。这种力比光的压强大得多，转的方向也和光压推的方向相反。列别捷夫等人要设法排除气体的干扰，才量得出光的压强。
- 「静止的场里的$\vb E\times\vb B$只是记账用的。」它储存的动量可以交给物体（例 2），不能只看成数学上的方便。
