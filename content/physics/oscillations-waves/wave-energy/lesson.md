---
id: physics.oscillations-waves.wave-energy
title: |
  波的能量与能流
goal: |
  会求弦上波的能量密度和能流（功率），说明能量随着波一起传播，并核算反射、透射时的能量。
prerequisites: [physics.oscillations-waves.reflection-transmission, physics.oscillations-waves.oscillation-energy]
minutes: 31
summary: |
  能流$j=-Ty_xy_t$；向右的行波里$j=vu$，能量随波形以$v$移动；简谐波功率$\frac12Z\omega^2A^2$。
status: reviewed
---

## 这一节要回答的问题

长绳的另一头系着一只小铃铛。你在这头抖一下，过一会儿，那头的铃铛响了。

铃铛要响，得有能量。可是绳上每一段都只上下动了动，没有哪一段跑到对面去。能量是怎么过去的，跑得多快？

再把一根粗绳接上一根细绳。波从粗绳射到细绳，过去的波比射来的还高。能量是不是凭空多出来了？

## 讲解

### 能量密度与能流

::anchor{id="thm-string-energy"}
定理：均匀、柔软的弦，张力是$T$，线密度（linear density）是$\mu$，做斜率很小的横向振动，重力和阻尼不计。势能以弦拉直、静止时为零。弦上$x$到$x+\Delta x$的一小段，动能近似是$\frac12\mu y_t^2\Delta x$，势能近似是$\frac12Ty_x^2\Delta x$。

读法：动能看这一段动得多快，势能看它斜得多厉害。

:::proof
**证明思路**：这一段的质量是$\mu\Delta x$，横向速度是$y_t$，动能就有了。再看势能。弦斜着时，这一段的长度是

$$
\sqrt{1+y_x^2}\,\Delta x\approx\Bigl(1+\frac12y_x^2\Bigr)\Delta x ,
$$

比拉直时长了$\frac12y_x^2\Delta x$。张力几乎不变，把它拉长这么多，要做功$\frac12Ty_x^2\Delta x$。这份功就存成势能。
:::

::anchor{id="def-energy-flux"}
弦上单位长度的能量${u=\frac12\mu y_t^2+\frac12Ty_x^2}$叫作能量密度（energy density）。单位时间里从$x$处的左边传到右边的能量${j=-Ty_xy_t}$叫作:term[能流]{id="physics.oscillations-waves.energy-flux"}（energy flux）。

读法：$u$说这里存着多少能量，$j$说有多少能量正从这里经过。${j>0}$是向右流，${j<0}$是向左流。它的单位和功率一样，是瓦。

为什么这样定义：$x$左边的弦对右边的弦有横向拉力$-Ty_x$，那里的点以$y_t$运动。力乘速度，就是左边对右边做功的功率（power）$-Ty_xy_t$。

铃铛的能量就是这样过去的。每一段弦拉着右边的一段动，把能量交给它，一段一段交接到头。弦上的物质没有跟着走。

边界情况：$y_x$和$y_t$里只要有一个是零，那一刻那里就没有能量经过。

::anchor{id="thm-energy-continuity"}
定理：弦的位移有连续的二阶偏导数（second-order partial derivatives），满足:term[波动方程]{id="physics.oscillations-waves.wave-equation"}（wave equation）时，${\pdv ut+\pdv jx=0}$。

:::proof
**证明思路**：对$u$求导，用${\mu y_{tt}=Ty_{xx}}$换掉$\mu y_{tt}$：

$$
\pdv ut=\mu y_ty_{tt}+Ty_xy_{xt}=T(y_ty_{xx}+y_xy_{xt})=\pdv{}x(Ty_xy_t)=-\pdv jx .
$$
:::

读法：能量不会凭空多出来，也不会凭空少掉。对一段弦$[x_1,x_2]$积分，它的能量的变化率是${j(x_1)-j(x_2)}$，也就是左端流进来的减去右端流出去的。

### 行波的能量

::anchor{id="thm-traveling-energy"}
定理：均匀、柔软的弦做斜率很小的横向振动，重力和阻尼不计，张力是$T$，$v$是:term[波速]{id="physics.oscillations-waves.wave-speed"}（wave speed）。在向右传播的:term[行波]{id="physics.oscillations-waves.traveling-wave"}（traveling wave）${y=f(x-vt)}$里，动能密度和势能密度时时处处相等，${u=Tf'^2}$，:term[能流]{id="physics.oscillations-waves.energy-flux"}${j=vu}$。

:::proof
**证明思路**：${y_x=f'}$，${y_t=-vf'}$，又有${\mu v^2=T}$，所以

$$
\frac12\mu y_t^2=\frac12\mu v^2f'^2=\frac12Tf'^2=\frac12Ty_x^2 ,\qquad j=-Tf'\cdot(-vf')=v\,Tf'^2=vu .
$$
:::

读法：能量跟着波形走，速度就是波速$v$。能量密度为$u$的一段波形以$v$平移，单位时间扫过一点的能量正好是$vu$。

向左的行波${y=g(x+vt)}$里，${y_t=vy_x}$，所以${j=-vu}$，能量向左流。

这和弹簧振子不同。弹簧振子的动能和势能此消彼长，总量不变。行波里的一小段弦，动能和势能同时变大，同时变小，总量并不守恒。它一边从后面接收能量，一边送给前面。

::anchor{id="thm-harmonic-power"}
定理：:term[振幅]{id="physics.oscillations-waves.amplitude"}（amplitude）为$A$、:term[角频率]{id="physics.oscillations-waves.angular-frequency"}（angular frequency）为$\omega$的:term[简谐波]{id="physics.oscillations-waves.harmonic-wave"}（harmonic wave）沿弦传播，弦的:term[阻抗]{id="physics.oscillations-waves.impedance"}（impedance）是${Z=\sqrt{T\mu}}$。它的平均功率，也就是一个:term[周期]{id="physics.oscillations-waves.period"}（period）里能流的平均大小，是${\bar P=\frac12Z\omega^2A^2}$。

:::proof
**证明思路**：向右的行波里，横向拉力${-Ty_x=Zy_t}$（见[波的反射与透射](lesson:physics.oscillations-waves.reflection-transmission#def-impedance)），所以${j=Zy_t^2}$。对简谐波，

$$
j=Z\omega^2A^2\sin^2(\omega t-kx+\varphi) .
$$

$\sin^2$在一个周期里的平均是$\frac12$（见[简谐运动的能量与小振动](lesson:physics.oscillations-waves.oscillation-energy#thm-shm-energy)）。向左的波只差一个负号，大小一样。
:::

读法：每秒有多少能量经过弦上的一点，由弦、频率和振幅一起定。

### 连接处的能量

::anchor{id="thm-junction-energy"}
定理：张力相同的两根弦用质量不计的结相连，弦 2 上没有从右边射来的波。:term[简谐波]{id="physics.oscillations-waves.harmonic-wave"}从弦 1 射到连接处，反射波、透射波的平均功率分别占入射波的$r^2$和$\frac{Z_2}{Z_1}\tau^2$，两者之和是 1。

:::proof
**证明思路**：三列波的:term[频率]{id="physics.oscillations-waves.frequency"}（frequency）相同，平均功率和$Z$乘:term[振幅]{id="physics.oscillations-waves.amplitude"}的平方成正比。振幅之比是$r$和$\tau$（见[波的反射与透射](lesson:physics.oscillations-waves.reflection-transmission#thm-reflection)），两个比例就有了。代入${r=\frac{Z_1-Z_2}{Z_1+Z_2}}$、${\tau=\frac{2Z_1}{Z_1+Z_2}}$，

$$
r^2+\frac{Z_2}{Z_1}\tau^2=\frac{(Z_1-Z_2)^2+4Z_1Z_2}{(Z_1+Z_2)^2}=1 .
$$

弦 1 上，入射波和反射波叠在一起。把两列波之和代进$-Ty_xy_t$，交叉的项正好消去，所以两份功率可以分开算。
:::

读法：能量到了连接处，一部分弹回，一部分过去，正好分完。结没有质量，存不住能量。

## 几何图像

:::anim{component="function-plot"}
range: { x: [0, 3], y: [-1.3, 1.3] }
functions:
  - expr: "cos(2*pi*(x - s))"
    label: |
      位移$y$
  - expr: "sin(2*pi*(x - s))^2"
    label: |
      能量密度$u$
sliders:
  - name: s
    min: 0
    max: 2
    step: 0.01
    default: 0
    label: |
      时间$t$（以周期为单位）
:::

横轴是位置$x$，以:term[波长]{id="physics.oscillations-waves.wavelength"}（wavelength）为单位。蓝线是向右传播的:term[简谐波]{id="physics.oscillations-waves.harmonic-wave"}的位移，以:term[振幅]{id="physics.oscillations-waves.amplitude"}为单位。橙线是能量密度，以它的最大值为单位。

拖动时间，能量密度的峰跟着波形一起向右平移，这就是${j=vu}$的意思。看一看橙线的峰对着蓝线的什么地方。为什么在那里，见第 7 题。

## 例题

### 例 1　弦上的简谐波带多大功率

一根弦的线密度是$5.0\,\mathrm{g/m}$，张力是$80\,\mathrm N$。弦上有一列:term[简谐波]{id="physics.oscillations-waves.harmonic-wave"}向右传播，:term[频率]{id="physics.oscillations-waves.frequency"}$100\,\mathrm{Hz}$，:term[振幅]{id="physics.oscillations-waves.amplitude"}$2.0\,\mathrm{mm}$。求它的平均功率。

**为什么想到这么做**：平均功率要:term[阻抗]{id="physics.oscillations-waves.impedance"}、角频率和振幅三样。阻抗由张力和线密度算出来。

**推导**：${Z=\sqrt{80\times5.0\times10^{-3}}\,\mathrm{kg/s}\approx0.632\,\mathrm{kg/s}}$，${\omega=200\pi\,\mathrm{rad/s}\approx628\,\mathrm{rad/s}}$，

$$
\bar P=\frac12\times0.632\times628^2\times(2.0\times10^{-3})^2\,\mathrm W\approx0.50\,\mathrm W .
$$

每秒把一个 50 克的鸡蛋提高 1 米，要的功率也就这么大。波只有 2 毫米高，可要让它一直传下去，振源就得一直这样做功。

### 例 2　连接处的能量核算

两根张力相同的弦，${\mu_2=4\mu_1}$。:term[简谐波]{id="physics.oscillations-waves.harmonic-wave"}先从弦 1 射向弦 2，再换成从弦 2 射向弦 1，分别核算连接处的能量。

**为什么想到这么做**：线密度之比给出:term[阻抗]{id="physics.oscillations-waves.impedance"}之比，由它算$r$、$\tau$，再算两份功率。下标按「从哪根射来」重新编。

**推导**：从轻弦射向重弦，${\frac{Z_2}{Z_1}=2}$，

$$
r=-\frac13,\quad\tau=\frac23,\qquad r^2=\frac19,\quad\frac{Z_2}{Z_1}\tau^2=2\times\frac49=\frac89 .
$$

从重弦射向轻弦，${\frac{Z_2}{Z_1}=\frac12}$，

$$
r=\frac13,\quad\tau=\frac43,\qquad r^2=\frac19,\quad\frac{Z_2}{Z_1}\tau^2=\frac12\times\frac{16}9=\frac89 .
$$

两次都是反射九分之一，透射九分之八，加起来是 1。

第二次就是开头的粗绳接细绳。过去的波高出三分之一，带的能量却只有射来的九分之八。细绳轻，频率和:term[振幅]{id="physics.oscillations-waves.amplitude"}都相同时，它带的功率只有粗绳上的一半。波高了，能量并没有多。

## 常见误区

- 「能量沿弦传过去，是因为弦上的物质被送了过去。」弦上的点只在横向来回动。能量是左边的弦对右边的弦做功传过去的，$-Ty_xy_t$正是这个功率。
- 「抖得越快，能量沿弦跑得越快。」能量以:term[波速]{id="physics.oscillations-waves.wave-speed"}$v$传播，$v$只由张力和线密度定。抖得快慢，改变的是每秒送出多少，见第 8 题。
