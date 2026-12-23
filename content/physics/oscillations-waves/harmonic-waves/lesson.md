---
id: physics.oscillations-waves.harmonic-waves
title: |
  简谐波
goal: |
  会用波长、频率、波数和角频率描述简谐波，并写出它的复数形式。
prerequisites: [physics.oscillations-waves.wave-equation, physics.oscillations-waves.phasors]
minutes: 33
summary: |
  简谐波$A\cos(\omega t-kx+\varphi)$以$v=\frac\omega k=\lambda f$向右传播。
status: reviewed
---

## 这一节要回答的问题

海上来了一列整齐的涌浪。一个人站在栈桥上，只盯着一根桩子：水面每 10 秒涨到最高一次。另一个人在飞机上拍了一张照片：相邻两个浪头相距 156 米。

两个人谁也没有量过浪跑得多快。把这两个数合在一起，却能算出来。为什么？

一列整齐的波，要用几个数才说得清楚？振动能用复数来算，波能不能也这样算？

## 讲解

### 简谐波

让绷紧的长弦的一端不停地做:term[简谐运动]{id="physics.oscillations-waves.simple-harmonic-motion"}（simple harmonic motion），一列整齐的波就沿弦传开。弦上每一点都在做同样的振动，只是步调一点点错开。

::anchor{id="def-harmonic-wave"}
形如${y=A\cos(\omega t-kx+\varphi)}$的波叫作:term[简谐波]{id="physics.oscillations-waves.harmonic-wave"}（harmonic wave），其中$A$、$\omega$、$k$都是正的常数，$\varphi$是常数。$k$叫作它的:term[波数]{id="physics.oscillations-waves.wave-number"}（wave number），${\lambda=\frac{2\pi}k}$叫作它的:term[波长]{id="physics.oscillations-waves.wavelength"}（wavelength）。

为什么这样定义：同一个式子，可以从两头看。

- 固定$x$，只盯着一个点。它在做简谐运动，:term[振幅]{id="physics.oscillations-waves.amplitude"}（amplitude）是$A$，:term[角频率]{id="physics.oscillations-waves.angular-frequency"}（angular frequency）是$\omega$。每过$\frac{2\pi}\omega$，它重复一次。
- 固定$t$，给整列波拍一张照片。波形是一条余弦曲线，每隔$\lambda$重复一次。

$\omega t-kx+\varphi$是$x$处那一点振动的:term[相位]{id="physics.oscillations-waves.phase"}（phase）。每过单位时间，它增加$\omega$。沿弦每走单位长度，它减少$k$。所以同一时刻，相距$\Delta x$的两点相位差是

$$
k\Delta x=2\pi\frac{\Delta x}\lambda .
$$

$\varphi$是${x=0}$处那一点的:term[初相]{id="physics.oscillations-waves.initial-phase"}（initial phase）。振幅、角频率、波数、初相，这四个数就说清了一列这样的波。

边界情况：照这个式子，波在整条直线上都有，没有头，也没有尾。真实的一列波总是有头有尾的。它很长、又很整齐时，中间的一段才可以当作简谐波。

::anchor{id="thm-harmonic-wave"}
定理：设${v>0}$。简谐波${y=A\cos(\omega t-kx+\varphi)}$满足:term[波动方程]{id="physics.oscillations-waves.wave-equation"}（wave equation）${y_{tt}=v^2y_{xx}}$，当且仅当${\omega=vk}$，也就是${\lambda f=v}$，这里${f=\frac\omega{2\pi}}$是:term[频率]{id="physics.oscillations-waves.frequency"}（frequency）。这时它是以:term[波速]{id="physics.oscillations-waves.wave-speed"}（wave speed）$v$沿$x$轴正方向传播的:term[行波]{id="physics.oscillations-waves.traveling-wave"}（traveling wave）。

:::proof
**证明思路**：求两次导数，${y_{tt}=-\omega^2y}$，${y_{xx}=-k^2y}$。所以方程成立，当且仅当${\omega^2=v^2k^2}$。三个量都是正的，这就是${\omega=vk}$。两边除以$2\pi$，再用${k=\frac{2\pi}\lambda}$，得到${f=\frac v\lambda}$。

这时${\omega t-kx=-k(x-vt)}$，$y$是$x-vt$的函数。由[弦的波动方程](lesson:physics.oscillations-waves.wave-equation#thm-traveling-wave)，波形以$v$向右平移。
:::

读法：每过一个:term[周期]{id="physics.oscillations-waves.period"}（period）$\frac1f$，波形正好前进一个波长。

开头的涌浪就是这样。桩子旁的水面涨到最高，是有一个浪头到了。10 秒以后又涨到最高，是后面那个浪头走完 156 米，也到了。所以浪的速度是

$$
\frac{156\,\mathrm m}{10\,\mathrm s}=15.6\,\mathrm{m/s} ,
$$

约合每小时 56 千米。这样算，用不着知道波满足什么方程。随便哪一列简谐波，波形都以$\frac\omega k$前进，它就等于$\lambda f$。深水里的涌浪就不满足上面的波动方程，它的速度还和波长有关，那是[色散关系](lesson:physics.oscillations-waves.dispersion-relations)要讲的。

$x$越大，相位越落后。前面的点重复着后面的点早先的动作，振动的状态就这样传了过去。把$-kx$换成$+kx$，得到$A\cos(\omega t+kx+\varphi)$，它向左传播，也叫简谐波。

电磁学里常把$x$写在前面，写成$\cos(kx-\omega t+\varphi')$。它往哪边走，用余弦是偶函数就能看出来，见第 2 题。

### 横波和纵波

::anchor{id="def-transverse-longitudinal"}
介质里各点振动的方向和波传播的方向垂直的波，叫作:term[横波]{id="physics.oscillations-waves.transverse-wave"}（transverse wave）。平行的叫作:term[纵波]{id="physics.oscillations-waves.longitudinal-wave"}（longitudinal wave）。

读法：拿住一根长弹簧的一头，上下抖，传出去的是横波。前后推拉，传出去的是纵波。

为什么这样定义：两种波可以满足同样的方程。区别在振动的方向，以及介质靠哪种形变把各点拉回来。弦的横向振动靠张力拉回，是横波。

[一维链与连续极限](lesson:physics.oscillations-waves.beaded-string)的动画里，物块沿链的方向振动，这样的链上传的是纵波。空气里的:term[声波]{id="physics.oscillations-waves.sound-wave"}（sound wave）也是纵波。

边界情况：水面波两种都不是。它经过时，水的质点大致沿圆或椭圆运动，横向、纵向都在动。

### 复数形式

::anchor{id="thm-complex-wave"}
定理：:term[简谐波]{id="physics.oscillations-waves.harmonic-wave"}可以写成${y=\Re\bigl(\tilde Ae^{i(\omega t-kx)}\bigr)}$，${\tilde A=Ae^{i\varphi}}$是这列波的:term[复振幅]{id="physics.oscillations-waves.complex-amplitude"}（complex amplitude）。同一根弦上$\omega$、$k$都相同、又同向传播的两列简谐波之和，仍是这样的简谐波（或恒为零），复振幅是两者的复振幅之和。在复数写法里，对$t$求导就是乘$i\omega$，对$x$求导就是乘$-ik$。

:::proof
**证明思路**：由欧拉公式（Euler's formula），

$$
\Re\bigl(Ae^{i\varphi}e^{i(\omega t-kx)}\bigr)=A\cos(\omega t-kx+\varphi) .
$$

记${\theta=\omega t-kx}$。实部的和等于和的实部，所以

$$
\Re(\tilde A_1e^{i\theta})+\Re(\tilde A_2e^{i\theta})=\Re\bigl((\tilde A_1+\tilde A_2)e^{i\theta}\bigr) .
$$

求导时把另一个变量看成常数，做法和[复数表示与旋转矢量](lesson:physics.oscillations-waves.phasors#thm-phasor-derivative)里一样。$e^{i(\omega t-kx)}$对$t$求导，多出因子$i\omega$。对$x$求导，多出因子$-ik$。
:::

读法：一个复数$\tilde A$就记下了整列波的大小和步调，求导变成了乘法。

固定$x$，$\tilde Ae^{-ikx}$就是这一点振动的复振幅。往前走$\Delta x$，它乘上$e^{-ik\Delta x}$：模不变，辐角（argument）减小$k\Delta x$。这正是:term[相位]{id="physics.oscillations-waves.phase"}落后$k\Delta x$。[复数表示与旋转矢量](lesson:physics.oscillations-waves.phasors#def-complex-amplitude)里也是这样说的，乘$e^{-i\delta}$表示落后$\delta$。

边界情况：向左传播的简谐波写成$\Re\bigl(\tilde Ae^{i(\omega t+kx)}\bigr)$。它和向右的波，随$x$变的因子不同，复振幅就不能直接相加。

## 几何图像

:::anim{component="function-plot"}
range: { x: [0, 4], y: [-1.5, 1.5] }
functions:
  - expr: "cos(2*pi*(s - x))"
    label: |
      $t$时刻的波形
  - expr: "cos(2*pi*x)"
    label: |
      $t=0$时的波形
points:
  - { x: "1", y: "cos(2*pi*(s - 1))" }
  - { x: "s", y: "1" }
sliders:
  - name: s
    min: 0
    max: 3
    step: 0.01
    default: 0.25
    label: |
      时间$t$（以周期为单位）
:::

横轴是位置$x$，以:term[波长]{id="physics.oscillations-waves.wavelength"}为单位。纵轴是位移$y$，以:term[振幅]{id="physics.oscillations-waves.amplitude"}为单位。蓝线是$t$时刻的波形，橙线是${t=0}$时的波形。

拖动时间，看两个圆点。一个固定在${x=1}$处，只在原地上下振动，好比桩子旁的水面。另一个跟着一个波峰走，这个波峰在${t=0}$时位于${x=0}$。每过一个:term[周期]{id="physics.oscillations-waves.period"}，它向右移动一个波长。

## 例题

### 例 1　从波的表达式读出各个量

弦上的波是${y=0.020\cos(40\pi t-0.50\pi x)}$（国际单位制）。求它的:term[振幅]{id="physics.oscillations-waves.amplitude"}、:term[波长]{id="physics.oscillations-waves.wavelength"}、:term[频率]{id="physics.oscillations-waves.frequency"}和:term[波速]{id="physics.oscillations-waves.wave-speed"}，并说明它向哪边传播。

**为什么想到这么做**：和$A\cos(\omega t-kx+\varphi)$逐项对照，先读出三个常数。别的量都由它们算出来。

**推导**：先读出三个数，再换算。

- 振幅：${A=0.020\,\mathrm m}$。
- 频率：${\omega=40\pi\,\mathrm{rad/s}}$，所以${f=\frac\omega{2\pi}=20\,\mathrm{Hz}}$。
- 波长：${k=0.50\pi\,\mathrm{rad/m}}$，所以${\lambda=\frac{2\pi}k=4.0\,\mathrm m}$。

波速是${v=\lambda f=80\,\mathrm{m/s}}$。$t$和$x$前的符号相反，波沿$x$轴正方向传播。

弦的一端一秒振 20 次，就送出 20 个波长，每个长 4 米。排在最前面的，一秒正好走了 80 米。

### 例 2　两列同向的简谐波相加

同一根弦上有两列沿$x$轴正方向传播的:term[简谐波]{id="physics.oscillations-waves.harmonic-wave"}，单位是毫米：

$$
y_1=3\cos(\omega t-kx),\qquad y_2=4\cos\Bigl(\omega t-kx+\frac\pi2\Bigr) .
$$

求合成的波的:term[振幅]{id="physics.oscillations-waves.amplitude"}和:term[初相]{id="physics.oscillations-waves.initial-phase"}。

**为什么想到这么做**：两列波的$\omega$、$k$相同，方向也相同。由定理，:term[复振幅]{id="physics.oscillations-waves.complex-amplitude"}直接相加，和同:term[频率]{id="physics.oscillations-waves.frequency"}的振动叠加一样。

**推导**：${\tilde A_1=3}$，${\tilde A_2=4e^{i\pi/2}=4i}$，所以${\tilde A=3+4i}$。它的模是 5，辐角是${\arctan\frac43\approx0.927}$。合成的波是

$$
y=5\cos(\omega t-kx+0.927)\,\mathrm{mm} .
$$

它仍是向右传播的简谐波，:term[波速]{id="physics.oscillations-waves.wave-speed"}也不变。振幅是 5 毫米，不是 7 毫米，因为两列波的步调错开了四分之一个:term[周期]{id="physics.oscillations-waves.period"}。这个错开在弦上处处一样，所以处处都是 5 毫米。

## 常见误区

- 「:term[波长]{id="physics.oscillations-waves.wavelength"}越长，波跑得越快。」同一根弦上，:term[波速]{id="physics.oscillations-waves.wave-speed"}只由张力和线密度（linear density）决定。波长长的:term[频率]{id="physics.oscillations-waves.frequency"}低，$\lambda f$不变。
- 「波形往右下降的地方，弦上的点正在往下动。」波向右传播时，正好相反。这一点的左边比它高，高的那一段正朝它走来，所以它在往上动。写成式子就是${y_t=-vy_x}$。
