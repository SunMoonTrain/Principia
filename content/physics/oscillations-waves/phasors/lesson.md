---
id: physics.oscillations-waves.phasors
title: |
  复数表示与旋转矢量
goal: |
  会用复指数和旋转矢量表示简谐振动，并用它求同频率振动的叠加。
prerequisites: [physics.oscillations-waves.simple-harmonic-motion, math.complex-analysis.complex-exponential]
minutes: 30
summary: |
  $x=\Re(\tilde xe^{i\omega t})$，求导乘$i\omega$；同频率振动相加就是复振幅相加。
status: reviewed
---

## 这一节要回答的问题

大楼的配电箱里有三根火线。用电压表去量，每根火线和零线之间都是 220 伏，任意两根火线之间却是 380 伏。两个 220 伏凑在一起，既不是 440 伏，也不是 0。380 是怎么来的？

三根火线上的电压都按余弦变化，:term[频率]{id="physics.oscillations-waves.frequency"}（frequency）相同，只是步调错开。这样的两个变化合起来是什么？用三角公式硬算很繁。把余弦看成一个转动的复数的实部，求导、相加就都变成简单的复数运算。

## 讲解

### 复振幅

由欧拉公式（Euler's formula）${e^{i\theta}=\cos\theta+i\sin\theta}$（见[欧拉公式与复指数](lesson:math.complex-analysis.complex-exponential#thm-euler)），$A\cos(\omega t+\varphi)$是复数$Ae^{i(\omega t+\varphi)}$的实部。这个复数可以拆成$Ae^{i\varphi}$乘$e^{i\omega t}$。

::anchor{id="def-complex-amplitude"}
:term[简谐运动]{id="physics.oscillations-waves.simple-harmonic-motion"}（simple harmonic motion）${x=A\cos(\omega t+\varphi)}$的:term[复振幅]{id="physics.oscillations-waves.complex-amplitude"}（complex amplitude）是复数${\tilde x=Ae^{i\varphi}}$。它的模是:term[振幅]{id="physics.oscillations-waves.amplitude"}（amplitude），辐角（argument）是:term[初相]{id="physics.oscillations-waves.initial-phase"}（initial phase），${x=\Re\bigl(\tilde xe^{i\omega t}\bigr)}$。

读法：一个复数同时记下两件事，振得多大，从哪一步开始。

为什么这样定义：:term[角频率]{id="physics.oscillations-waves.angular-frequency"}（angular frequency）都是$\omega$的振动，共有一个因子$e^{i\omega t}$。把它提出来，一个振动的全部信息就装进了一个复数。以后只要对这些复数做乘法和加法。$x$也不必是位移，电压这类按余弦变化的量一样能用。

边界情况：复振幅只在给定的角频率下有意义。同一个复数配上两个不同的$\omega$，就是两个不同的振动。

复振幅乘$e^{-i\delta}$，初相就减小$\delta$，表示振动落后$\delta$。初相差$\pi$的两个振动叫作反相，复振幅方向相反。

本领域约定用$e^{i\omega t}$。有的书用$e^{-i\omega t}$，许多式子的正负号就要改，见第 7 题。共轭复数（complex conjugate）写成$z^*$，复分析里写$\bar z$。

::anchor{id="thm-phasor-derivative"}
定理：${x=\Re\bigl(\tilde xe^{i\omega t}\bigr)}$时，${\dot x=\Re\bigl(i\omega\tilde xe^{i\omega t}\bigr)}$，${\ddot x=\Re\bigl(-\omega^2\tilde xe^{i\omega t}\bigr)}$：求一次导数，复振幅就乘一次$i\omega$。几个角频率都是$\omega$的振动，它们的实系数线性组合（linear combination），复振幅就是对应的线性组合。

:::proof
**证明思路**：由[复指数的求导](lesson:math.complex-analysis.complex-exponential#thm-exp-derivative)，${\bigl(e^{i\omega t}\bigr)'=i\omega e^{i\omega t}}$。求导时实部、虚部是分开求的，所以先求导再取实部，和先取实部再求导结果一样。

取实部和实系数的加减也可以交换次序。设$c$是实数，

$$
\Re z_1+\Re z_2=\Re(z_1+z_2),\qquad c\,\Re z=\Re(cz) .
$$
:::

读法：复数相乘是模相乘、辐角相加（见[复数与复平面](lesson:math.complex-analysis.complex-numbers#thm-multiplication)），而${i=e^{i\pi/2}}$。所以乘$i\omega$，就是把长度乘$\omega$，再转$90^\circ$。速度比位移超前$\frac\pi2$。

拿${\ddot x=-\omega_0^2x}$试一下。代入${x=\Re\bigl(\tilde xe^{i\omega t}\bigr)}$，得${(\omega_0^2-\omega^2)\tilde x=0}$。含导数的方程变成了代数方程。$\tilde x$不是零，就得有${\omega=\omega_0}$。

### 旋转矢量

::anchor{id="def-phasor"}
在复平面上，从原点指向$\tilde xe^{i\omega t}$的矢量叫作这个振动的:term[旋转矢量]{id="physics.oscillations-waves.phasor"}（phasor）。它长$A$，以角速度（angular velocity）$\omega$逆时针转动，${t=0}$时和实轴成$\varphi$角，它在实轴上的投影就是$x$。

读法：一支长度不变的箭头匀速地转，它在横轴上的影子来回移动，那就是振动。

为什么这样定义：箭头的终点，就是[简谐运动](lesson:physics.oscillations-waves.simple-harmonic-motion#def-reference-circle)里:term[参考圆]{id="physics.oscillations-waves.reference-circle"}（reference circle）上转动的那个点，只是放进了复平面。这样一来，复数的运算就有了图像：

- 乘$i\omega$，是转$90^\circ$，再把长度乘$\omega$。
- :term[复振幅]{id="physics.oscillations-waves.complex-amplitude"}相加，是按平行四边形法则把矢量相加（见[复数与复平面](lesson:math.complex-analysis.complex-numbers#def-complex-plane)）。

边界情况：几个振动的:term[频率]{id="physics.oscillations-waves.frequency"}相同时，旋转矢量一起转，相对位置不变。所以常常只画${t=0}$时的样子，也就是复振幅本身。

::anchor{id="thm-phasor-sum"}
定理：同频率的两个:term[简谐运动]{id="physics.oscillations-waves.simple-harmonic-motion"}${x_1=A_1\cos(\omega t+\varphi_1)}$、${x_2=A_2\cos(\omega t+\varphi_2)}$之和仍是同频率的简谐运动（或恒为零），复振幅${\tilde x=A_1e^{i\varphi_1}+A_2e^{i\varphi_2}}$，:term[振幅]{id="physics.oscillations-waves.amplitude"}${A=|\tilde x|}$满足${A^2=A_1^2+A_2^2+2A_1A_2\cos(\varphi_2-\varphi_1)}$。

:::proof
**证明思路**：由线性组合的那条定理，${x_1+x_2=\Re\bigl((\tilde x_1+\tilde x_2)e^{i\omega t}\bigr)}$。再算模的平方：

$$
\begin{aligned}
A^2=\tilde x\tilde x^*&=\bigl(A_1e^{i\varphi_1}+A_2e^{i\varphi_2}\bigr)\bigl(A_1e^{-i\varphi_1}+A_2e^{-i\varphi_2}\bigr)\\
&=A_1^2+A_2^2+A_1A_2\bigl(e^{i(\varphi_2-\varphi_1)}+e^{-i(\varphi_2-\varphi_1)}\bigr),
\end{aligned}
$$

最后的括号里是$2\cos(\varphi_2-\varphi_1)$。
:::

读法：合起来有多大，不只看两个振幅，还要看步调差多少。在图上，这就是两个旋转矢量首尾相接，用余弦定理（law of cosines）求第三边。

两个极端是：

- 同相，${\varphi_2-\varphi_1=0}$：${A=A_1+A_2}$，最大。
- 反相，相差$\pi$：${A=|A_1-A_2|}$，最小。两个振幅相等时完全抵消。

## 几何图像

![两个旋转矢量首尾相接：从原点 O 出发的第一个长 A₁，接在它后面的第二个长 A₂，从 O 到终点的合成矢量长 A，三者一起绕 O 逆时针转动。竖直的虚线把终点投影到实轴上，实轴下方的三段依次是第一个的投影 x₁、第二个的投影 x₂ 和合成的投影 x](phasor-sum.svg)

图中三个矢量一起以角速度$\omega$逆时针转，形状不变。

实轴下方，蓝色的一段是第一个矢量的投影$x_1$，绿色的一段是第二个的投影$x_2$。两段接起来，正好是合成矢量的投影$x$。所以两个余弦相加，就是首尾相接的两个矢量的投影相加。

## 例题

### 例 1　初相相差 120° 的两个振动

${x_1=2\cos\omega t}$，${x_2=2\cos\bigl(\omega t+\frac{2\pi}3\bigr)}$，单位都是$\mathrm{cm}$。求$x_1+x_2$。

**为什么想到这么做**：两个振动同:term[频率]{id="physics.oscillations-waves.frequency"}，把:term[复振幅]{id="physics.oscillations-waves.complex-amplitude"}相加，再读出模和辐角。

**推导**：相加得

$$
\tilde x=2+2e^{i2\pi/3}=2+\bigl(-1+\sqrt3\,i\bigr)=1+\sqrt3\,i .
$$

模是$2$，辐角是$\frac\pi3$，所以${x_1+x_2=2\cos\bigl(\omega t+\frac\pi3\bigr)\,\mathrm{cm}}$。

两个:term[旋转矢量]{id="physics.oscillations-waves.phasor"}和合成矢量组成等边三角形。一样大的两个振动，相差$120^\circ$，合起来还是这么大，:term[初相]{id="physics.oscillations-waves.initial-phase"}取在两者正中间。

开头的三根火线，任意两根的电压也正好相差$120^\circ$。每根对零线的电压，最大值记作$V_0$。两根火线之间的电压是两者之差，复振幅是

$$
V_0-V_0e^{i2\pi/3}=V_0\Bigl(\frac32-\frac{\sqrt3}2i\Bigr) ,
$$

模是$\sqrt3V_0$。电压表读的是有效值（root-mean-square value），是:term[振幅]{id="physics.oscillations-waves.amplitude"}的$\frac1{\sqrt2}$，两边的比不变。所以两根火线之间是${220\sqrt3\approx381}$伏，通常就叫 380 伏。

### 例 2　N 个等长、依次转过同一角度的旋转矢量

$N$个同:term[频率]{id="physics.oscillations-waves.frequency"}的振动，${N\ge2}$，:term[振幅]{id="physics.oscillations-waves.amplitude"}都是$a$。:term[初相]{id="physics.oscillations-waves.initial-phase"}依次是$0,\delta,2\delta,\dots,(N-1)\delta$，$\delta$不是$2\pi$的整数倍。求合振动的振幅。

**为什么想到这么做**：:term[复振幅]{id="physics.oscillations-waves.complex-amplitude"}$a,ae^{i\delta},\dots,ae^{i(N-1)\delta}$是等比数列，可以先求和。在图上，$N$个等长的:term[旋转矢量]{id="physics.oscillations-waves.phasor"}首尾相接，每个比前一个多转$\delta$。$\delta$不大时，它们看上去像正多边形的一段。

**推导**：等比数列求和，得${\tilde x=a\frac{e^{iN\delta}-1}{e^{i\delta}-1}}$。分子、分母都用同一个式子化简：

$$
e^{i\alpha}-1=e^{i\alpha/2}\bigl(e^{i\alpha/2}-e^{-i\alpha/2}\bigr)=2ie^{i\alpha/2}\sin\frac\alpha2 .
$$

取模，

$$
|\tilde x|=a\Bigl|\frac{\sin(N\delta/2)}{\sin(\delta/2)}\Bigr| .
$$

${\delta\to0}$时它趋于$Na$，全部同相，加得最大。${N\delta=2\pi}$时它是零，多边形首尾闭合，一点不剩。光学里讲:term[单缝衍射]{id="physics.optics.diffraction"}（single-slit diffraction）时，用的就是这种首尾相接的旋转矢量。

## 常见误区

- 「振动本身是复数。」位移是实数，复数只是记账的办法，最后要取实部。加减、求导、乘实数这些线性运算，可以先在复数里做，再取实部。两个振动的乘积（如能量里的$x^2$）不能这样算，$\Re z_1\cdot\Re z_2$一般不等于$\Re(z_1z_2)$。
- 「两个振动相加，:term[振幅]{id="physics.oscillations-waves.amplitude"}就是两个振幅相加。」同相时才是，一般要按${A^2=A_1^2+A_2^2+2A_1A_2\cos(\varphi_2-\varphi_1)}$算。例 1 里两个振幅都是 2，合起来还是 2。
- 「位移最大时速度也最大。」速度的:term[复振幅]{id="physics.oscillations-waves.complex-amplitude"}是$i\omega\tilde x$，比位移超前$\frac\pi2$。位移最大时速度为零，经过平衡位置时速率最大。
