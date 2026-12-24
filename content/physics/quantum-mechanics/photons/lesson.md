---
id: physics.quantum-mechanics.photons
title: |
  光子与光电效应
goal: |
  会用光子的能量$E=h\nu$解释光电效应，并求逸出功和截止频率。
prerequisites: [physics.oscillations-waves.harmonic-waves, physics.electromagnetism.electric-potential]
minutes: 44
summary: |
  光子能量为$h\nu$；电子吸收一个光子逸出金属，动能至多$h\nu$减逸出功。
status: reviewed
---

## 这一节要回答的问题

拿紫外线照一块锌板，能打出电子。换成红灯，灯再亮、照得再久，也打不出一个。光越亮，送来的能量越多。为什么打不打得出电子，看的却是光的频率？

## 讲解

### 光电效应

把金属阴极（cathode）K 和阳极（anode）A 封在真空玻璃管里，见下图左边。光照到 K 上，打出的电子飞向 A，电流表就读出电流$I$。

两极的电势差（potential difference）是${\Delta\varphi=\varphi_{\mathrm A}-\varphi_{\mathrm K}}$，大小可以调，也可以反接。课本把它写作$U$。

![左：光电管的电路，光照到阴极 K 上，打出的电子飞向阳极 A，管外接可调、可反接的电源和电流表。右：光电流 I 随电势差 Δφ 的变化，频率为 ν1 的强光、弱光在同一个反向电势差处降为零，饱和电流不同；频率更高的 ν2 在更大的反向电势差处才降为零。示意图，不按比例](phototube.svg)

::anchor{id="def-photoelectric-effect"}
光照射金属表面时，电子从表面射出的现象叫作:term[光电效应]{id="physics.quantum-mechanics.photoelectric-effect"}（photoelectric effect），研究它用的真空管叫作光电管（phototube）。射出的电子叫作:term[光电子]{id="physics.quantum-mechanics.photoelectron"}（photoelectron），它们形成的电流叫作光电流（photocurrent）。

读法：光电子就是普通的电子，名字只说明它是被光打出来的。

为什么这样定义：有了名字，才好讨论打出多少、跑多快。边界情况：金属烧得很热时，电子也会自己跑出来。那不是光打出来的，不算光电效应。

::anchor{id="def-stopping-voltage"}
$\Delta\varphi$足够大时，光电流不再增加，这个电流叫作饱和电流（saturation current），记作$I_{\mathrm s}$。反接时光电流减小，恰好减为零时反向电势差的大小$\Delta\varphi_{\mathrm c}$叫作:term[遏止电压]{id="physics.quantum-mechanics.stopping-voltage"}（stopping voltage），也叫截止电压（课本写作$U_{\mathrm c}$）。

读法：饱和电流说的是每秒打出多少个电子，遏止电压说的是最快的电子有多快。

为什么这样定义：$\Delta\varphi$足够大时，打出的光电子全到了阳极，所以$I_{\mathrm s}$正比于每秒打出的个数。反接以后，电场让光电子减速。最快的光电子也恰好到不了阳极时，它的动能正好被电场消耗完：

$$
e\Delta\varphi_{\mathrm c}=K_{\max} .
$$

$K_{\max}$是光电子的最大动能，课本写作$E_{\mathrm k}$。[电势](lesson:physics.electromagnetism.electric-potential)例 2 截停电子用的「截止电压」，就是$\Delta\varphi_{\mathrm c}$。

边界情况：${\Delta\varphi=0}$时光电流不为零，光电子出来时本来就带着动能。

两极用的金属不同时，电源的电压和真空里两极之间的电势差并不相等，差一个和光无关的固定的数。本节的$\Delta\varphi$都指真空里的这个电势差。

实验发现（上图右边）：

- 频率不变时，饱和电流和光强（light intensity）成正比。
- 遏止电压和光强无关。频率越高，遏止电压越大。
- 光一照上，不超过$10^{-9}\,\mathrm s$就有光电子射出。

本领域的频率写作$\nu$，就是[简谐波](lesson:physics.oscillations-waves.harmonic-waves)里的$f$。

::anchor{id="def-cutoff-frequency"}
对一种金属，频率低于某个值的光，用通常的光源怎样加强都打不出电子，这个频率叫作截止频率（cutoff frequency），也叫极限频率，记作$\nu_{\mathrm c}$。

读法：它是光电效应的门槛，跨不跨得过去，看频率，不看光有多强。

为什么这样定义：这道门槛是金属自己的性质。锌的在紫外区，铯的在可见光区。

边界情况：频率正好是$\nu_{\mathrm c}$的光，打出的电子动能为零。室温下，极少数电子因为热运动，能量略高一点，门槛会稍稍模糊，这里不计。

### 波动说的困难

按经典电磁学，光是电磁波（electromagnetic wave），见[真空中的电磁波](lesson:physics.electromagnetism.em-waves)。电子从波里吸收能量，光越强，吸收得越快。由此推出三件事：

- 光越强，:term[光电子]{id="physics.quantum-mechanics.photoelectron"}的最大动能越大。
- 任何频率的光，只要够强，或者照得够久，都能打出电子。
- 光弱的时候，电子要先花时间攒够能量。要攒多久，第 5 题来估算。

三条都不符合实验。

### 光子

::anchor{id="def-photon"}
1905 年，爱因斯坦（Albert Einstein）提出：频率为$\nu$的光由一个个能量为$E=h\nu$的:term[光子]{id="physics.quantum-mechanics.photon"}（photon）组成，一个电子一次吸收一整个光子。光子也叫光量子（light quantum），比例常数$h=6.626\,070\,15\times10^{-34}\,\mathrm{J\cdot s}$叫作:term[普朗克常量]{id="physics.quantum-mechanics.planck-constant"}（Planck constant），2019 年起是定义的精确值。

读法：光的能量是一份一份的，一份有多大，由频率定。

为什么这样定义：频率一定时，光强只决定每秒来多少份，不决定一份有多大。这正好对上实验。

$h$是普朗克（Max Planck）1900 年研究热辐射（thermal radiation）时引入的，见[黑体辐射与普朗克定律](lesson:physics.thermal-physics.blackbody-radiation)。

边界情况：频率不变时，光再强，每个光子的能量也不变。要用极强的激光，才看得到一个电子同时吸收两个光子。那时频率低于截止频率的光，也能打出电子。本节说的都是通常强度的光，一个电子只吸收一个光子。

光子的能量常用电子伏特（electron volt，eV）表示。由${\lambda\nu=c}$，得${E=\frac{hc}\lambda}$，其中

$$
hc\approx\frac{6.626\times10^{-34}\,\mathrm{J\cdot s}\times2.998\times10^8\,\mathrm{m/s}}{1.602\times10^{-19}\,\mathrm{J/eV}}\approx1.240\times10^{-6}\,\mathrm{eV\cdot m}=1240\,\mathrm{eV\cdot nm}.
$$

所以用 1240 除以波长的纳米数，就得到光子能量的电子伏特数。可见光的波长是 400 到 700 nm，光子约 3.1 到 1.8 eV。这正是[电势](lesson:physics.electromagnetism.electric-potential)说的「几个电子伏特」。

[四维速度与四维动量](lesson:physics.special-relativity.four-momentum)说，光的频率越高，光子的能量越大。具体的关系就是${E=h\nu}$。

### 光电效应方程

::anchor{id="def-work-function"}
把一个电子从金属里移到外面，至少要给它的能量叫作这种金属的逸出功（work function），记作$W_0$。

读法：电子要离开金属，最少也得交这么多能量。

为什么这样定义：电子被金属里的正离子吸引着，出来要克服吸引。各种金属吸引得有松有紧，铯的逸出功约 2.1 eV，锌的约 4.3 eV。

边界情况：电子出来以后，再被两极间的电场加速或减速，不算在逸出功里。

::anchor{id="thm-photoelectric-equation"}
定理（光电效应方程，photoelectric equation）：频率为$\nu$的光照射逸出功为$W_0$的金属，一个电子只吸收一个:term[光子]{id="physics.quantum-mechanics.photon"}，不计金属里的热运动。那么$h\nu\ge W_0$时，:term[光电子]{id="physics.quantum-mechanics.photoelectron"}的最大动能是$K_{\max}=h\nu-W_0$，所以$e\Delta\varphi_{\mathrm c}=h\nu-W_0$，截止频率$\nu_{\mathrm c}=\frac{W_0}h$。

:::proof
**证明思路**：电子吸收一个光子，得到$h\nu$，出来至少花掉$W_0$。由能量守恒，剩下的动能至多是$h\nu-W_0$，花得最少的电子正好剩这么多。动能不能是负的，所以要求${\nu\ge\frac{W_0}h}$。
:::

读法：光子的能量先付逸出功，付完还剩的，才是电子的动能。

实验的规律都有了解释：

- 频率一定时，每秒来的光子数正比于光强，饱和电流也就正比于光强。
- $K_{\max}$的式子里没有光强，所以:term[遏止电压]{id="physics.quantum-mechanics.stopping-voltage"}和光强无关。
- ${h\nu<W_0}$的光子打不出电子，来多少个都一样。
- 能量是一次给足的，不用攒。

这里打出的，是受金属束缚的电子。自由电子吸收不了光子，见[相对论碰撞与衰变](lesson:physics.special-relativity.relativistic-collisions)第 6 题。

### 光的波粒二象性

::anchor{id="def-wave-particle-duality"}
光的干涉（interference）、衍射（diffraction）说明光是波，:term[光电效应]{id="physics.quantum-mechanics.photoelectric-effect"}又说明光和物质交换能量时是一个个:term[光子]{id="physics.quantum-mechanics.photon"}。光既有波动性，又有粒子性，这叫作光的:term[波粒二象性]{id="physics.quantum-mechanics.wave-particle-duality"}（wave–particle duality）。

读法：算光往哪里去，用波。算光和物质交换多少能量，用光子。

为什么这样定义：两类实验各要一种图像才说得通，丢掉哪一种都不行。

边界情况：光子不是牛顿（Isaac Newton）设想的微粒。大量光子照样干涉。牛顿的微粒在水里要跑得更快，真实的光在水里却比在空气里慢，见[反射定律与折射定律](lesson:physics.optics.reflection-refraction#def-refractive-index)。

## 几何图像

:::anim{component="function-plot"}
range: { x: [0, 15], y: [-0.5, 5] }
functions:
  - expr: "0.41357*x - W + 0*sqrt(0.41357*x - W)"
    label: |
      最大动能$K_{\max}$（eV）
points:
  - { x: "4.283", y: "0" }
  - { x: "7.495", y: "0" }
sliders:
  - name: W
    min: 1.5
    max: 5
    step: 0.1
    default: 4.3
    label: |
      逸出功$W_0$（eV）
:::

横轴是频率$\nu$，以$10^{14}\,\mathrm{Hz}$为单位，图上写作 x。纵轴是:term[光电子]{id="physics.quantum-mechanics.photoelectron"}的最大动能$K_{\max}$，以 eV 为单位，图上写作 y。同一个数换成伏特，就是:term[遏止电压]{id="physics.quantum-mechanics.stopping-voltage"}。

两个圆点是可见光的两端，左边是红，右边是紫。拖动逸出功，直线平移，斜率总是$h$。直线和横轴交在截止频率处。默认的 4.3 eV 是锌，交点落在两个圆点的右边，已经出了可见光。

## 例题

### 例 1　紫外线和锌板

锌的逸出功约 4.3 eV，用汞灯 254 nm 的紫外线照射锌板。:term[光电子]{id="physics.quantum-mechanics.photoelectron"}的最大动能和:term[遏止电压]{id="physics.quantum-mechanics.stopping-voltage"}各是多少？可见光能不能打出电子？

**为什么想到这么做**：逸出功是用 eV 给的，先把波长也换成:term[光子]{id="physics.quantum-mechanics.photon"}的能量，单位用 eV。两个数一比，就知道够不够，再用光电效应方程算剩下多少。

**推导**：紫外线的光子能量是

$$
h\nu\approx\frac{1240}{254}\,\mathrm{eV}\approx4.88\,\mathrm{eV} .
$$

它比逸出功大，打得出电子。最大动能是${h\nu-W_0\approx0.58\,\mathrm{eV}}$，遏止电压约$0.58\,\mathrm V$。光子的能量大半付了逸出功，留给电子的只有一成多。

锌的截止频率是${\nu_{\mathrm c}=\frac{W_0}h\approx1.04\times10^{15}\,\mathrm{Hz}}$，波长约 288 nm，在紫外区。可见光的光子至多约 3.1 eV，付不起逸出功，打不出电子。

这就回答了开头的问题。红光的光子只有约 1.8 到 2 eV，不到锌的逸出功的一半。灯再亮，也只是每秒多来一些这样的光子，一个电子一次还是只吸收一个。它得到的能量很快散给周围的金属，攒不到下一个光子来。

所以用锌板演示:term[光电效应]{id="physics.quantum-mechanics.photoelectric-effect"}，要用紫外线。

## 常见误区

- 「频率不变，光越强，:term[光电子]{id="physics.quantum-mechanics.photoelectron"}的最大动能越大。」频率不变时，光强只决定每秒来多少个:term[光子]{id="physics.quantum-mechanics.photon"}。一个电子吸收一个光子，最大动能是$h\nu-W_0$，和光强无关。
- 「:term[遏止电压]{id="physics.quantum-mechanics.stopping-voltage"}乘以$e$就是光子的能量。」$e\Delta\varphi_{\mathrm c}$是最大动能，比光子的能量少了逸出功。
