---
id: physics.oscillations-waves.waves-in-3d
title: |
  平面波与球面波
goal: |
  会用波矢写出三维的平面波，并说明球面波的振幅为什么按$\frac{1}{r}$衰减。
prerequisites: [physics.oscillations-waves.harmonic-waves, math.vector-calculus.vector-identities]
minutes: 35
summary: |
  平面波$A\cos(\omega t-\vb k\cdot\vb r+\varphi)$，$\lvert\vb k\rvert=\frac\omega v$；球面波的振幅按$\frac1r$衰减。
status: reviewed
---

## 这一节要回答的问题

土星到太阳的距离，约是地球的 9.5 倍。同样是正对太阳的一平方米，土星那里每秒接到的阳光，却只有地球这里的约九十分之一。

路上几乎是真空，没有什么东西把光吃掉。少掉的那些去了哪里？弦上的波不会这样越传越弱，向四面八方传开的波为什么会？

## 讲解

### 波阵面

弦上的波只沿一条线跑，说清往左还是往右就够了。声音和光却可以往空间里任何一个方向传，得先有办法说清它往哪边走。

:term[波动方程]{id="physics.oscillations-waves.wave-equation"}（wave equation）推广到三维，是

$$
\psi_{tt}=v^2\nabla^2\psi .
$$

$\psi(\vb r,t)$是空间各点的扰动，例如:term[声波]{id="physics.oscillations-waves.sound-wave"}（sound wave）里空气压强的变化，$\nabla^2$是拉普拉斯算子（Laplacian）。均匀、各向同性的介质里，:term[振幅]{id="physics.oscillations-waves.amplitude"}（amplitude）很小的声波满足这样的方程。电磁波也是（见[真空中的电磁波](lesson:physics.electromagnetism.em-waves)）。

::anchor{id="def-wavefront"}
同一时刻振动的:term[相位]{id="physics.oscillations-waves.phase"}（phase）相同的各点连成的面，叫作:term[波阵面]{id="physics.oscillations-waves.wavefront"}（wavefront）。波阵面是一族平行平面、同一平面上$\psi$又处处相同的波，叫作:term[平面波]{id="physics.oscillations-waves.plane-wave"}（plane wave）。波阵面是一族同心球面的波，叫作:term[球面波]{id="physics.oscillations-waves.spherical-wave"}（spherical wave）。

读法：把步调一致的点连起来，就是波阵面。

为什么这样定义：波阵面记下了波此刻传到了哪里。在各向同性的介质里，它往哪里移，波就往哪里传。最简单的两种情形是：

- 平面波只沿一个方向传播，$\psi$只随沿这个方向的坐标和时间变化。
- 点波源在各向同性的介质里，向各个方向同样地传播，波阵面是以它为中心的球面。

边界情况：两列方向不同的平面波叠在一起，一般就不再是平面波。第 6 题里的波，同一个平面上各点的振幅就不一样。

### 平面简谐波

::anchor{id="def-wave-vector"}
沿单位矢量$\hat{\vb n}$方向传播、随时间作简谐变化的:term[平面波]{id="physics.oscillations-waves.plane-wave"}，写成${\psi=A\cos(\omega t-\vb k\cdot\vb r+\varphi)}$，$A$、$\omega$都是正的常数。${\vb k=k\hat{\vb n}}$叫作它的:term[波矢]{id="physics.oscillations-waves.wave-vector"}（wave vector），${k>0}$是:term[波数]{id="physics.oscillations-waves.wave-number"}（wave number）。

读法：一个矢量说清两件事。它指着波走的方向，它的大小又给出:term[波长]{id="physics.oscillations-waves.wavelength"}（wavelength）${\lambda=\frac{2\pi}{\lvert\vb k\rvert}}$。

为什么这样定义：${\vb k\cdot\vb r=k\,\hat{\vb n}\cdot\vb r}$，只和$\vb r$沿$\hat{\vb n}$的分量有关。所以垂直于$\hat{\vb n}$的每个平面上，:term[相位]{id="physics.oscillations-waves.phase"}都相同，这些平面就是:term[波阵面]{id="physics.oscillations-waves.wavefront"}。$\hat{\vb n}$取$x$轴方向时，它就是[简谐波](lesson:physics.oscillations-waves.harmonic-waves#def-harmonic-wave)里的$A\cos(\omega t-kx+\varphi)$。

边界情况：电磁学常写$\cos(\vb k\cdot\vb r-\omega t+\varphi')$。余弦是偶函数，所以它和这里只差:term[初相]{id="physics.oscillations-waves.initial-phase"}（initial phase）的符号，传播方向一样。

::anchor{id="thm-plane-wave"}
定理：设${A>0}$、${\omega>0}$、${\vb k\ne\vb0}$。${\psi=A\cos(\omega t-\vb k\cdot\vb r+\varphi)}$满足三维的:term[波动方程]{id="physics.oscillations-waves.wave-equation"}，当且仅当${\lvert\vb k\rvert=\frac\omega v}$。这时波阵面以速度$v$沿$\vb k$的方向前进。

:::proof
**证明思路**：记${\theta=\omega t-\vb k\cdot\vb r+\varphi}$，则${\nabla\theta=-\vb k}$，${\nabla\cos\theta=\vb k\sin\theta}$。再取散度（divergence），得

$$
\nabla^2\cos\theta=\vb k\cdot\nabla\sin\theta=-\lvert\vb k\rvert^2\cos\theta .
$$

对$t$求两次导数，是乘$-\omega^2$。所以方程成立，当且仅当${\omega^2=v^2\lvert\vb k\rvert^2}$。

相位等于某个常数的平面，满足

$$
\hat{\vb n}\cdot\vb r=\frac{\omega t+\text{常数}}k ,
$$

它沿$\hat{\vb n}$以${\frac\omega k=v}$移动。
:::

读法：$\vb k$的大小由:term[频率]{id="physics.oscillations-waves.frequency"}（frequency）和:term[波速]{id="physics.oscillations-waves.wave-speed"}（wave speed）定，和弦上一样。$\vb k$的方向可以随便取。

### 球面波

::anchor{id="thm-spherical-wave"}
定理：对任何二阶可导的函数$f$，${\psi=\frac{f(r-vt)}r}$（${r>0}$，$r$是到原点的距离）满足三维的:term[波动方程]{id="physics.oscillations-waves.wave-equation"}。它是从原点向外传播的:term[球面波]{id="physics.oscillations-waves.spherical-wave"}，除去因子$\frac1r$，形状不变。它的:term[振幅]{id="physics.oscillations-waves.amplitude"}和$r$成反比。

:::proof
**证明思路**：$\psi$只随到原点的距离变，所以${\nabla\psi=\psi'\frac{\vb r}r}$，撇号表示对$r$求导。再用散度的乘积法则（product rule）和${\nabla\cdot\vb r=3}$，得

$$
\nabla^2\psi=\psi''+\frac2r\psi'=\frac1r\frac{\partial^2(r\psi)}{\partial r^2} .
$$

前一个等号，[向量微分恒等式与拉普拉斯算子](lesson:math.vector-calculus.vector-identities)第 8 题也算过。于是方程化成

$$
\frac{\partial^2(r\psi)}{\partial t^2}=v^2\frac{\partial^2(r\psi)}{\partial r^2} .
$$

$r\psi$满足一维的波动方程，由[弦的波动方程](lesson:physics.oscillations-waves.wave-equation#thm-traveling-wave)，${r\psi=f(r-vt)}$是它的解。
:::

读法：把$r\psi$画出来，是一个以$v$向外平移的形状。$\psi$自己越往外越矮。

振幅为什么偏偏按$\frac1r$衰减，从能量看最清楚。先看能量和振幅的关系。

线性的波整体放大$c$倍，仍是解。各处的速度、形变都变为$c$倍，作用力和形变成正比，也变为$c$倍。单位时间穿过单位面积的能量，叫作:term[能流]{id="physics.oscillations-waves.energy-flux"}（energy flux）。它是那里的作用力做功的功率（power），力乘速度，就变为$c^2$倍。

所以能流和振幅的平方成正比。离波源的距离比:term[波长]{id="physics.oscillations-waves.wavelength"}大得多时，球面波的每一小块都近似是:term[平面波]{id="physics.oscillations-waves.plane-wave"}，各处的比例系数也就相同。

再看总数。设点波源每秒发出的能量一定，介质又不吸收，那么穿过每个球面的总功率都相同。半径为$r$的球面，面积是$4\pi r^2$，所以能流和$\frac1{r^2}$成正比。振幅就和$\frac1r$成正比，和上面的定理一致。

开头的阳光没有丢，只是摊到了更大的球面上。以太阳为中心，过土星的球面，面积约是过地球的球面的 90 倍，每平方米分到的就只有约九十分之一。弦上的波始终在一条线上，没有地方可摊，就不会这样变弱。

边界情况：离点波源很远时，看一个比$r$小得多的范围。那里$\frac1r$几乎不变，球面几乎是平的，球面波近似是沿径向传播的平面波。

## 几何图像

![左图：平面波的波阵面是一族平行的直线（平面的截面），相邻两条相距一个波长，波矢 k 垂直于它们、指向传播方向。右图：点波源的球面波，波阵面是一族同心圆（球面的截面），相邻两个也相距一个波长；右边虚线框里的一小段，两条圆弧几乎是平行的直线](wavefronts.svg)

两幅图都是某一时刻的截面。蓝线是:term[相位]{id="physics.oscillations-waves.phase"}相同的:term[波阵面]{id="physics.oscillations-waves.wavefront"}，相邻两条相距一个:term[波长]{id="physics.oscillations-waves.wavelength"}。

左图是:term[平面波]{id="physics.oscillations-waves.plane-wave"}，绿色的:term[波矢]{id="physics.oscillations-waves.wave-vector"}垂直于波阵面，波阵面沿它的方向前进。右图是:term[球面波]{id="physics.oscillations-waves.spherical-wave"}，从中间的圆点向外扩展。离点波源远一些的地方（虚线框），两条圆弧已经很接近平行的直线。

## 例题

### 例 1　写出斜着传播的平面波

:term[频率]{id="physics.oscillations-waves.frequency"}为$680\,\mathrm{Hz}$的:term[声波]{id="physics.oscillations-waves.sound-wave"}在空气里传播。传播方向在$xy$平面内，和$x$轴、$y$轴的正方向夹角相同，都是 45 度。:term[声速]{id="physics.oscillations-waves.speed-of-sound"}（speed of sound）取$340\,\mathrm{m/s}$，:term[振幅]{id="physics.oscillations-waves.amplitude"}为$A$，原点处的:term[初相]{id="physics.oscillations-waves.initial-phase"}取零。

写出这列:term[平面波]{id="physics.oscillations-waves.plane-wave"}，并求同一时刻原点和点$(0.25\,\mathrm m,0,0)$的:term[相位]{id="physics.oscillations-waves.phase"}差。

**为什么想到这么做**：:term[波矢]{id="physics.oscillations-waves.wave-vector"}的大小是$\frac\omega v$，方向沿$\frac1{\sqrt2}(1,1,0)$。两点的相位差是$\vb k\cdot\Delta\vb r$。

**推导**：先求:term[波长]{id="physics.oscillations-waves.wavelength"}，${\lambda=\frac{340}{680}\,\mathrm m=0.50\,\mathrm m}$，所以${\lvert\vb k\rvert=\frac{2\pi}\lambda=4\pi\,\mathrm{rad/m}}$。乘上方向，

$$
\vb k=\frac{4\pi}{\sqrt2}(1,1,0)\,\mathrm{rad/m}=2\sqrt2\,\pi(1,1,0)\,\mathrm{rad/m} .
$$

${\omega=2\pi\times680\,\mathrm{rad/s}=1360\pi\,\mathrm{rad/s}}$，所以（国际单位制）

$$
\psi=A\cos\bigl(1360\pi t-2\sqrt2\,\pi(x+y)\bigr) .
$$

相位差是

$$
\vb k\cdot\Delta\vb r=2\sqrt2\,\pi\times0.25\approx2.22 ,
$$

原点超前。$0.25\,\mathrm m$是半个波长，要是顺着波的方向走这么远，相位该差$\pi$。这里沿$x$轴走，只相当于顺着波走了${\frac{0.25}{\sqrt2}\,\mathrm m\approx0.18\,\mathrm m}$，相位差就小一些。

### 例 2　点声源的远近

点声源向四周均匀地发声，空气的吸收不计。离它$2.0\,\mathrm m$处和$10\,\mathrm m$处，:term[声波]{id="physics.oscillations-waves.sound-wave"}的:term[振幅]{id="physics.oscillations-waves.amplitude"}之比和:term[能流]{id="physics.oscillations-waves.energy-flux"}之比各是多少？

**为什么想到这么做**：:term[球面波]{id="physics.oscillations-waves.spherical-wave"}的振幅和$r$成反比，能流和振幅的平方成正比。

**推导**：振幅之比是${\frac{10}{2.0}=5}$，能流之比是${5^2=25}$。

离开到 5 倍远，振幅变为五分之一，每平方米接收到的功率变为二十五分之一。

## 常见误区

- 「:term[球面波]{id="physics.oscillations-waves.spherical-wave"}越传越弱，说明能量在路上被介质吸收了。」介质一点也不吸收，它照样变弱。穿过每个球面的总功率都相同，只是球面越来越大。
- 「:term[波矢]{id="physics.oscillations-waves.wave-vector"}的方向就是介质里各点振动的方向。」波矢指的是传播方向。:term[横波]{id="physics.oscillations-waves.transverse-wave"}（transverse wave）里，振动方向和波矢垂直。:term[纵波]{id="physics.oscillations-waves.longitudinal-wave"}（longitudinal wave）里，和波矢平行。
- 「离点波源很远，球面波就变成了:term[平面波]{id="physics.oscillations-waves.plane-wave"}，:term[振幅]{id="physics.oscillations-waves.amplitude"}不再减小。」只在一小块范围里，它才近似是平面波。从远处再走远，振幅照样按$\frac1r$减小，只是在这一小块里变得很少。
