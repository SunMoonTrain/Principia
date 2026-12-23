---
id: physics.electromagnetism.skin-effect
title: |
  导体中的电磁波与趋肤效应
goal: |
  会求电磁波在导体中的衰减，并估计趋肤深度。
prerequisites: [physics.electromagnetism.waves-in-media]
minutes: 43
summary: |
  电磁波进入导体后迅速衰减，高频电流只在导体表面一薄层里流。
status: reviewed
---

## 这一节要回答的问题

美国海军曾经在森林里架起天线，加起来有一百多千米长，只为了向深潜的潜艇发信号。它慢得出奇，一刻钟左右才能传三个字母。

普通的电台，天线不过几十米到一百多米高，说话、音乐都能传。海军为什么不用？海水对:term[电磁波]{id="physics.electromagnetism.em-wave"}（electromagnetic wave）做了什么？

## 讲解

### 导体中的平面电磁波

海水、金属这样的:term[导体]{id="physics.electromagnetism.conductor"}（conductor），和玻璃的差别在于，里面有:term[自由电荷]{id="physics.electromagnetism.free-charge"}（free charge）可以流动。波的:term[电场]{id="physics.electromagnetism.electric-field"}（electric field）一来，就推出:term[电流]{id="physics.electromagnetism.electric-current"}（electric current）。电流发热，:term[电磁波]{id="physics.electromagnetism.em-wave"}的能量就少下去。

设导体是均匀的线性介质，电流服从:term[欧姆定律]{id="physics.electromagnetism.ohms-law"}（Ohm's law）：

$$
\vb D=\varepsilon\vb E,\qquad \vb B=\mu\vb H,\qquad \vb J_{\mathrm f}=\sigma\vb E .
$$

这一节的$\sigma$都是:term[电导率]{id="physics.electromagnetism.conductivity"}（electrical conductivity），见[电流与欧姆定律](lesson:physics.electromagnetism.current-density#def-ohm)。它不是:term[面电荷密度]{id="physics.electromagnetism.charge-density"}（surface charge density）。

导体里原有的自由电荷，会很快散到表面上去（第 4 题）。所以下面设导体内部${\rho_{\mathrm f}=0}$。

复数的约定和[复数表示与旋转矢量](lesson:physics.oscillations-waves.phasors)一样，场写成$\operatorname{Re}\bigl(\tilde{\vb E}e^{i\omega t}\bigr)$的形式。

::anchor{id="thm-conductor-wave"}
定理（导体中的平面电磁波）：均匀线性导体的$\varepsilon$、$\mu$、$\sigma$都是正的常量，内部没有自由电荷。沿$z$方向传播、角频率为$\omega$的平面电磁波可以写成${\vb E=\operatorname{Re}\bigl(\tilde{\vb E}_0e^{i(\omega t-\tilde kz)}\bigr)}$，$\tilde{\vb E}_0$垂直于$z$轴。:term[复波数]{id="physics.electromagnetism.complex-wave-number"}（complex wave number）${\tilde k=k-i\kappa}$满足${\tilde k^2=\mu\varepsilon\omega^2-i\mu\sigma\omega}$，${k>0}$，${\kappa>0}$。:term[线偏振]{id="physics.electromagnetism.wave-polarization"}（linear polarization）时，电场是$E_0e^{-\kappa z}\cos(\omega t-kz+\xi)$，$\xi$是初相，振幅随深度按指数衰减。

读法：波照样往前走，只是越走越弱。$k$管波长，$\kappa$管衰减得多快。

:::proof
**证明思路**：在介质中的:term[麦克斯韦方程组]{id="physics.electromagnetism.maxwell-equations"}（Maxwell's equations）里代入${\vb J_{\mathrm f}=\sigma\vb E}$。对:term[法拉第定律]{id="physics.electromagnetism.faraday-law"}（Faraday's law of induction）取旋度，用${\divg\vb E=0}$，得

$$
\lap\vb E=\mu\varepsilon\frac{\partial^2\vb E}{\partial t^2}+\mu\sigma\pdv{\vb E}t .
$$

比:term[绝缘体]{id="physics.electromagnetism.insulator"}（insulator）里多了最后一项。代入复数形式的平面波（plane wave），对时间求导是乘以$i\omega$，对$z$求导是乘以$-i\tilde k$，所以

$$
\tilde k^2=\mu\varepsilon\omega^2-i\mu\sigma\omega .
$$

它的虚部为负。两个平方根里，取实部为正的那个，虚部也为负，记作$-\kappa$。于是

$$
e^{-i\tilde kz}=e^{-\kappa z}e^{-ikz} .
$$

乘上$e^{i\omega t}$，取实部，就是要证的。
:::

边界情况：真实材料的$\varepsilon$、$\sigma$随频率变。只看一个频率时，式子照样能用，取这个频率下的值就行。

$\tilde k^2$的两项，分别来自:term[位移电流]{id="physics.electromagnetism.displacement-current"}（displacement current）和传导电流（conduction current）。传导电流和位移电流之比是$\frac{\sigma}{\varepsilon\omega}$。

比值远小于 1 时，导体和[介质中的电磁波](lesson:physics.electromagnetism.waves-in-media)里的绝缘体差不多，走过一个波长，波只弱了一点点（第 5 题）。比值远大于 1 时，传导电流占绝对优势。

::anchor{id="def-good-conductor"}
在所讨论的频率下${\sigma\gg\varepsilon\omega}$，即传导电流远大于位移电流的导体，叫作良导体（good conductor）。

读法：电场一变，导体里主要是自由电荷在流，场的变化本身可以不计。

为什么这样定义：一种材料是不是良导体，要看频率。铜的$\varepsilon$和$\varepsilon_0$差不多，从直流到微波都是良导体。到了红外和可见光，电子在两次碰撞之间，就感到电场方向的变化，欧姆定律本身不再适用。

边界情况：海水的两种电流在约$900\,\mathrm{MHz}$时一样大，见[位移电流与麦克斯韦方程组](lesson:physics.electromagnetism.maxwell-equations)第 4 题。频率比它低得多时，海水是良导体。比它高得多时，海水更像绝缘体。

::anchor{id="thm-good-conductor"}
定理（良导体中的电磁波）：${\sigma\gg\varepsilon\omega}$时，${k\approx\kappa\approx\sqrt{\frac{\mu\sigma\omega}2}}$。:term[磁场]{id="physics.electromagnetism.magnetic-field"}（magnetic field）的相位比电场落后约$45^\circ$，振幅之比${\frac{B_0}{E_0}\approx\sqrt{\frac{\mu\sigma}{\omega}}}$。

读法：波往前走多快、衰减多快，由同一个数定。磁场的起伏总比电场晚八分之一个周期。

:::proof
**证明思路**：略去$\tilde k^2$里小的一项，

$$
\tilde k^2\approx-i\mu\sigma\omega=\mu\sigma\omega e^{-i\pi/2},\qquad \tilde k\approx\sqrt{\mu\sigma\omega}\,e^{-i\pi/4}=\sqrt{\frac{\mu\sigma\omega}{2}}(1-i) .
$$

由法拉第定律，平面波里${\tilde{\vb B}_0=\frac{\tilde k}{\omega}\uv z\times\tilde{\vb E}_0}$。推导和真空里一样，只是$k$换成了$\tilde k$，见[真空中的电磁波](lesson:physics.electromagnetism.em-waves#thm-plane-wave)。这里

$$
\frac{\tilde k}{\omega}\approx\sqrt{\frac{\mu\sigma}\omega}\,e^{-i\pi/4} ,
$$

乘以$e^{-i\pi/4}$，就是相位落后$45^\circ$。
:::

真空里的平面波，$\frac{B_0}{E_0}$是$\frac1c$。良导体里，这个比值要大得多。波的能量主要在哪一种场里，第 2 题来判断。

### 趋肤深度

::anchor{id="def-skin-depth"}
:term[电磁波]{id="physics.electromagnetism.em-wave"}在:term[导体]{id="physics.electromagnetism.conductor"}里振幅衰减到$\frac1e$所走的距离${\delta=\frac1\kappa}$，叫作:term[趋肤深度]{id="physics.electromagnetism.skin-depth"}（skin depth）。良导体里${\delta=\sqrt{\frac{2}{\mu\sigma\omega}}}$。

读法：每深入一个$\delta$，波就只剩下三分之一多一点。

为什么这样定义：$\delta$说的是，波大致能进入导体多深。深度为$3\delta$处，振幅只剩约$5\%$。到了$5\delta$，不到$1\%$。

良导体里，波还没走完一个波长，就几乎没有了。走完时，振幅只剩原来的五百多分之一。

边界情况：频率越高、:term[电导率]{id="physics.electromagnetism.conductivity"}越大，$\delta$越小。${\omega\to0}$时${\delta\to\infty}$，恒定的:term[磁场]{id="physics.electromagnetism.magnetic-field"}能进入整个导体，直流电在整根导线里流。

:term[静电场]{id="physics.electromagnetism.electric-field"}（electrostatic field）是另一回事。它进不去，是因为导体表面积累的:term[电荷]{id="physics.electromagnetism.electric-charge"}（electric charge）把它抵消了，和趋肤深度无关。

铜的趋肤深度，在$50\,\mathrm{Hz}$时将近 1 厘米，在$1\,\mathrm{GHz}$时只有约$2\,\mu\mathrm m$（例 1）。

金属壳挡住电磁波，就靠这个。电梯的钢板厚一两毫米。手机信号的频率是吉赫兹量级，钢的趋肤深度只有几微米。穿过钢板的波微乎其微，信号主要从门缝等缝隙里漏进来（见[导体与静电平衡](lesson:physics.electromagnetism.conductors)第 7 题）。

海水的电导率约$4\,\mathrm{S/m}$，只有铜的一千五百万分之一，趋肤深度大得多。可是对无线电通信来说，这仍然太浅。频率要低到什么程度，信号才够得着深潜的潜艇，例 2 来算。

### 趋肤效应

::anchor{id="def-skin-effect"}
:term[交流电流]{id="physics.electromagnetism.alternating-current"}（alternating current）集中在:term[导体]{id="physics.electromagnetism.conductor"}表面附近、越往里越弱的现象，叫作趋肤效应（skin effect）。

读法：频率高了，:term[电流]{id="physics.electromagnetism.electric-current"}就贴着导线的皮走。

为什么这样定义：导线里的:term[电场]{id="physics.electromagnetism.electric-field"}和电流也满足上面的方程，场从导线表面向里传。频率高时，电流集中在表面约$\delta$厚的一层里，导线中间几乎没有电流。

导电的截面变小了，所以:term[交流电阻]{id="physics.electromagnetism.resistance"}（AC resistance）比直流电阻大，第 3 题来估计大多少。高频电路怎样对付它，第 8 题再讲。

边界情况：导体的尺寸比$\delta$小得多时，电流在整个截面上近似均匀，趋肤效应可以不计。家里的电线通$50\,\mathrm{Hz}$的交流电，就是这样。

放在变化的:term[磁场]{id="physics.electromagnetism.magnetic-field"}里的导体，也有同样的事。[感生电场](lesson:physics.electromagnetism.induced-electric-field)第 5 题算金属圆盘里的:term[涡电流]{id="physics.electromagnetism.eddy-current"}（eddy current）时，忽略了涡电流自己的磁场。什么时候可以忽略，忽略不了时又怎样，第 7 题来想。

1883 年，兰姆（Horace Lamb）对球形导体算出了趋肤效应。1885 年，亥维赛（Oliver Heaviside）把它推广到任意形状的导体。

## 几何图像

:::anim{component="function-plot"}
range: { x: [0, 6], y: [-1.1, 1.1] }
functions:
  - expr: "exp(-x)*cos(2*pi*s - x)"
    label: |
      电场，以表面处的振幅$E_0$为单位
  - expr: "exp(-x)*cos(2*pi*s - x - pi/4)"
    label: |
      磁场乘以$\sqrt{\frac{\omega}{\mu\sigma}}$，以$E_0$为单位
  - expr: "exp(-x)"
    label: |
      振幅的包络$e^{-z/\delta}$
  - expr: "-exp(-x)"
    label: |
      包络的另一半$-e^{-z/\delta}$
sliders:
  - name: s
    min: 0
    max: 1
    step: 0.05
    default: 0
    label: |
      时间，以周期为单位
:::

横轴是进入:term[良导体]{id="physics.electromagnetism.conductor"}的深度$z$，以:term[趋肤深度]{id="physics.electromagnetism.skin-depth"}$\delta$为单位。

拖动时间，波形向导体里移动，振幅却迅速变小。${z=\delta}$处剩约$37\%$，还没走完一个波长，就几乎看不见了。

:term[磁场]{id="physics.electromagnetism.magnetic-field"}的波形比:term[电场]{id="physics.electromagnetism.electric-field"}落后八分之一个周期，即$45^\circ$的相位。

## 例题

### 例 1　铜的趋肤深度

铜的:term[电导率]{id="physics.electromagnetism.conductivity"}是$5.96\times10^7\,\mathrm{S/m}$，不显磁性，${\mu=\mu_0}$。求下面三个频率的:term[趋肤深度]{id="physics.electromagnetism.skin-depth"}：

- 市电，$50\,\mathrm{Hz}$。
- 人耳听得见的最高音，$20\,\mathrm{kHz}$。
- 手机信号，取$1\,\mathrm{GHz}$。

**为什么想到这么做**：先确认铜是:term[良导体]{id="physics.electromagnetism.conductor"}。它的$\varepsilon$和真空的差不多。即使在$1\,\mathrm{GHz}$，$\frac{\sigma}{\varepsilon_0\omega}$也约是$10^9$，远大于 1。然后用良导体的式子，$\delta$和$\frac1{\sqrt\omega}$成正比。

**推导**：$50\,\mathrm{Hz}$时

$$
\delta=\sqrt{\frac{2}{4\pi\times10^{-7}\times5.96\times10^7\times2\pi\times50}}\,\mathrm m\approx9.2\,\mathrm{mm} .
$$

$20\,\mathrm{kHz}$是它的 400 倍，$\delta$就变成二十分之一，约$0.46\,\mathrm{mm}$。手机信号的频率又是它的$5\times10^4$倍，$\delta$约$2.1\,\mu\mathrm m$。

常用的家用电线，铜芯半径在$1\,\mathrm{mm}$上下，比$9.2\,\mathrm{mm}$小得多。所以$50\,\mathrm{Hz}$的:term[电流]{id="physics.electromagnetism.electric-current"}在里面几乎是均匀的。

电路板上的铜箔，厚约$35\,\mu\mathrm m$，比头发丝还细。可是对吉赫兹的信号，它已经有十几个趋肤深度厚，里面大部分的铜都闲着。

### 例 2　向潜艇发信号

把海水看成${\sigma=4.0\,\mathrm{S/m}}$、${\mu=\mu_0}$的:term[良导体]{id="physics.electromagnetism.conductor"}。

（1）求$76\,\mathrm{Hz}$和$20\,\mathrm{kHz}$的:term[电磁波]{id="physics.electromagnetism.em-wave"}在海水里的:term[趋肤深度]{id="physics.electromagnetism.skin-depth"}。

（2）潜艇在水下$100\,\mathrm m$，这两种信号到那里时，振幅各剩下海面处的多少？

**为什么想到这么做**：先检查是不是良导体。海水的:term[相对介电常量]{id="physics.electromagnetism.relative-permittivity"}（relative permittivity）约是 80，$20\,\mathrm{kHz}$时${\frac{\sigma}{\varepsilon\omega}\approx4.5\times10^4}$，频率更低时更大。振幅按$e^{-z/\delta}$衰减。

**推导**：（1）$76\,\mathrm{Hz}$时

$$
\delta=\sqrt{\frac{2}{4\pi\times10^{-7}\times4.0\times2\pi\times76}}\,\mathrm m\approx28.9\,\mathrm m .
$$

同样算出$20\,\mathrm{kHz}$时约$1.78\,\mathrm m$。

（2）$76\,\mathrm{Hz}$时，剩${e^{-100/28.9}\approx0.031}$，约$3\%$，还收得到。$20\,\mathrm{kHz}$时，剩${e^{-100/1.78}\approx4\times10^{-25}}$，根本收不到。

普通广播的频率比$20\,\mathrm{kHz}$还要高得多，进海水更浅。所以要把信号直接送到这么深的地方，只能用极低的频率。开头那套天线，发的就是$76\,\mathrm{Hz}$的波。

代价也从这里来。这个频率的波，在空气里的波长约四千千米，天线要长达几十千米才发得动。:term[电场]{id="physics.electromagnetism.electric-field"}每秒只来回 76 次，装不下多少信息。这个系统（Project ELF）已在 2004 年关闭。

## 常见误区

- 「:term[导体]{id="physics.electromagnetism.conductor"}把照到它上面的:term[电磁波]{id="physics.electromagnetism.em-wave"}都吸收了。」良导体主要把电磁波反射回去。透进去的那一小部分，才在几个:term[趋肤深度]{id="physics.electromagnetism.skin-depth"}里被吸收（第 6 题）。
- 「趋肤深度是电磁波能到达的最大深度。」振幅按指数衰减，没有截止的深度。深度为$\delta$处，振幅还剩$37\%$。
- 「直流电也只在导线表面流。」${\omega\to0}$时${\delta\to\infty}$，:term[直流电流]{id="physics.electromagnetism.steady-current"}（direct current）在均匀导线的截面上是均匀的。频率足够高，导体又比$\delta$粗，趋肤效应才明显。
