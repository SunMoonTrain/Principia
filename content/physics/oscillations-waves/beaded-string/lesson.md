---
id: physics.oscillations-waves.beaded-string
title: |
  一维链与连续极限
goal: |
  会求$N$个耦合振子组成的一维链的简正模，并看出$N$很大时它变成一根弦。
prerequisites: [physics.oscillations-waves.normal-modes, math.vector-calculus.partial-derivatives]
minutes: 29
summary: |
  $N$个小球的链有$N$个简正模，$\omega_n=2\sqrt{\frac T{ma}}\sin\frac{n\pi}{2(N+1)}$；连续极限给出波动方程。
status: reviewed
---

## 这一节要回答的问题

一根钢琴弦，放得极大去看，是一层一层的原子，不是一条连续的线。可是算它发出的音时，从来不用管原子。为什么可以不管？什么时候非管不可？

把每一层原子想成一个小球，弦就成了一串小球，每个只和左右的邻居相连。这串小球有多少个:term[简正模]{id="physics.oscillations-waves.normal-mode"}（normal mode），各是什么样子？小球越来越密时，它的运动又满足什么方程？

## 讲解

### 一维链的运动方程

::anchor{id="def-beaded-string"}
$N$个质量都是$m$的小球，以间距$a$串在一根质量不计、张力为$T$的绳上，绳的两端固定，重力不计。小球只在垂直于绳的一个方向上做小振动。这样的系统叫作:term[一维链]{id="physics.oscillations-waves.beaded-string"}（beaded string），也叫小球链。记第$j$个小球的横向位移为$y_j$，两端固定写成${y_0=y_{N+1}=0}$，链长${\ell=(N+1)a}$。

读法：一排小球，每个都被绳拉着，拉它的只有左右两个邻居。

为什么这样定义：它是最简单的$N$个:term[耦合振子]{id="physics.oscillations-waves.coupled-oscillators"}（coupled oscillators）。每个小球只和邻居耦合，$N$个方程的形式全都一样。

边界情况：相邻小球的位移差和$a$比起来不小时，绳歪得厉害，张力也随之改变，下面的方程就不成立了。

::anchor{id="thm-chain-equations"}
定理：绳的斜率很小时，一维链的小球满足${m\ddot y_j=\frac Ta\,(y_{j+1}-2y_j+y_{j-1})}$，${j=1,\dots,N}$。

:::proof
**证明思路**：小球$j$右边那段绳以张力$T$沿绳拉它。绳和原来方向的夹角$\alpha$很小，横向分量是

$$
T\sin\alpha\approx T\tan\alpha=T\frac{y_{j+1}-y_j}a .
$$

左边那段同样给出$-T\frac{y_j-y_{j-1}}a$。绳的伸长是位移的二次小量，张力的变化可以略去。两个分量相加即得。
:::

读法：括号里是两个邻居的平均位置减去自己的位置，再乘 2。所以小球总被拉向两个邻居的正中间，偏得越远，拉得越重。

${N=2}$时，方程和[耦合振子与简正模](lesson:physics.oscillations-waves.normal-modes#thm-normal-modes)里三根弹簧一样硬的两个物块相同，相当于劲度系数（spring constant）${k=\frac Ta}$。

### 一维链的简正模

::anchor{id="thm-chain-modes"}
定理：$N$个小球的:term[一维链]{id="physics.oscillations-waves.beaded-string"}正好有$N$个:term[简正模]{id="physics.oscillations-waves.normal-mode"}。第$n$个（${n=1,2,\dots,N}$）简正模里，第$j$个小球的:term[振幅]{id="physics.oscillations-waves.amplitude"}（amplitude）正比于$\sin\frac{jn\pi}{N+1}$，负的表示反向，:term[简正频率]{id="physics.oscillations-waves.normal-frequency"}（normal frequency）是${\omega_n=2\sqrt{\frac T{ma}}\sin\frac{n\pi}{2(N+1)}}$。

:::proof
**证明思路**：设${y_j=\sin(j\theta)\cos(\omega t+\varphi)}$。用和差化积，

$$
\sin(j+1)\theta+\sin(j-1)\theta=2\sin j\theta\cos\theta ,
$$

方程右边就是

$$
-\frac{2T}a(1-\cos\theta)\,y_j=-\frac{4T}a\sin^2\frac\theta2\;y_j .
$$

左边是$-m\omega^2y_j$。所以只要${m\omega^2=\frac{4T}a\sin^2\frac\theta2}$，每个方程都满足。

再看两端。${y_0=0}$自动成立，${y_{N+1}=0}$要求${\theta=\frac{n\pi}{N+1}}$。

$n$从 1 取到$N$，$\frac\theta2$越来越大。它又一直小于$\frac\pi2$，所以$\omega_n$一个比一个大。这些简正模各不相同，一共$N$个。

为什么没有别的：$n$再往上取得不到新的，也没有别种形状，道理见第 7 题。
:::

读法：在第$n$个简正模里，小球都落在一条正弦曲线上，曲线从一端到另一端正好有$n$个半波。${n=1}$时所有小球在同一侧，排成一个拱，:term[频率]{id="physics.oscillations-waves.frequency"}（frequency）最低。$n$越大，起伏越密，振得越快，但始终低于$2\sqrt{\frac T{ma}}$。

### 连续极限

让小球越来越多、越来越轻、越来越密：${N\to\infty}$，${a\to0}$。同时保持张力$T$、线密度（linear density）${\mu=\frac ma}$和链长$\ell$不变。

小球的位置${x=ja}$变成连续的变量，$y_j(t)$变成二元函数$y(x,t)$。偏导数（partial derivative）记作${y_t=\frac{\partial y}{\partial t}}$、${y_{xx}=\frac{\partial^2y}{\partial x^2}}$等，见[偏导数](lesson:math.vector-calculus.partial-derivatives#def-second-partials)。

::anchor{id="thm-continuum-limit"}
定理：保持$T$、$\mu$、$\ell$不变，对固定的$n$，${N\to\infty}$时第$n$个:term[简正模]{id="physics.oscillations-waves.normal-mode"}的形状趋于$\sin\frac{n\pi x}\ell$，:term[简正频率]{id="physics.oscillations-waves.normal-frequency"}趋于$\frac{n\pi v}\ell$，其中${v=\sqrt{\frac T\mu}}$。对二阶可导的$y(x,t)$，运动方程趋于${\mu y_{tt}=Ty_{xx}}$。

:::proof
**证明思路**：由${x=ja}$和${\ell=(N+1)a}$，${\frac{jn\pi}{N+1}=\frac{n\pi x}\ell}$，形状就有了。

再看简正频率。$\frac{n\pi}{2(N+1)}$趋于零，正弦可以换成它的自变量：

$$
\omega_n\approx\frac{n\pi}{N+1}\sqrt{\frac T{ma}}=\frac{n\pi}\ell\sqrt{\frac{Ta}m}=\frac{n\pi v}\ell .
$$

最后把运动方程两边除以$a$：

$$
\frac ma\ddot y_j=T\,\frac{y_{j+1}-2y_j+y_{j-1}}{a^2} .
$$

由泰勒公式（Taylor's formula），

$$
y(x\pm a)=y\pm ay_x+\frac{a^2}2y_{xx}+o(a^2) ,
$$

所以右边的分式趋于$y_{xx}$。
:::

读法：小球密到分不清时，链就是一根弦。弦的第$n$个简正频率，正好是最低的那个的$n$倍。

${\mu y_{tt}=Ty_{xx}}$就是弦的:term[波动方程]{id="physics.oscillations-waves.wave-equation"}（wave equation），[弦的波动方程](lesson:physics.oscillations-waves.wave-equation)直接由弦的受力推出它。

## 几何图像

:::anim{component="oscillator"}
masses: [1, 1, 1, 1, 1, 1]
springs: [1, 1, 1, 1, 1, 1, 1]
initial: ["sin(n*pi/7)", "sin(2*n*pi/7)", "sin(3*n*pi/7)", "sin(4*n*pi/7)", "sin(5*n*pi/7)", "sin(6*n*pi/7)"]
dt: 0.01
sliders:
  - name: n
    min: 1
    max: 6
    step: 1
    default: 1
    label: |
      简正模的序号$n$
:::

六个物块按第$n$个:term[简正模]{id="physics.oscillations-waves.normal-mode"}的形状由静止放开。组件画的是物块用弹簧连着、沿链的方向振动（纵向）。它和横向的:term[一维链]{id="physics.oscillations-waves.beaded-string"}一样算，理由见第 8 题。

每个$n$下，六条曲线步调一致，:term[振幅]{id="physics.oscillations-waves.amplitude"}之比不变。$n$越大，振得越快。

:::anim{component="function-plot"}
range: { x: [0, 21], y: [0, 3.3] }
functions:
  - expr: "pi*x/(N + 1)"
    label: |
      按连续的弦算的$\frac{n\pi}{N+1}$
sequences:
  - expr: "2*sin(n*pi/(2*(N + 1))) + 0*sqrt(N - n)"
    n: [1, 20]
    label: |
      一维链的$\omega_n$（以$\sqrt{T/(ma)}$为单位）
sliders:
  - name: N
    min: 6
    max: 20
    step: 1
    default: 10
    label: |
      小球数$N$
:::

横轴是简正模的序号$n$（图上写作$x$）。橙色的圆点是一维链的:term[简正频率]{id="physics.oscillations-waves.normal-frequency"}，只画到${n=N}$。蓝线是连续的弦给出的$\frac{n\pi}{N+1}$。

$n$比$N$小得多时，两者几乎重合。$n$接近$N$时，链的:term[频率]{id="physics.oscillations-waves.frequency"}明显偏低。

## 例题

### 例 1　三个小球

${N=3}$，求三个:term[简正模]{id="physics.oscillations-waves.normal-mode"}的形状和:term[简正频率]{id="physics.oscillations-waves.normal-frequency"}。

**为什么想到这么做**：直接代入定理，${\frac{n\pi}{N+1}=\frac{n\pi}4}$。

**推导**：记${\omega_*=\sqrt{\frac T{ma}}}$。

- ${n=1}$：正弦依次是$\frac{\sqrt2}2$、1、$\frac{\sqrt2}2$。形状是$(1,\sqrt2,1)$，${\omega_1=2\omega_*\sin\frac\pi8\approx0.765\omega_*}$。
- ${n=2}$：形状是$(1,0,-1)$，${\omega_2=2\omega_*\sin\frac\pi4=\sqrt2\omega_*}$。
- ${n=3}$：形状是$(1,-\sqrt2,1)$，${\omega_3=2\omega_*\sin\frac{3\pi}8\approx1.848\omega_*}$。

形状从一个拱变到来回起伏。相邻小球错得越开，绳就歪得越厉害。拉回来的力大了，振得也快。

### 例 2　链有多像弦

${N=10}$时，第 1 个和第 10 个:term[简正频率]{id="physics.oscillations-waves.normal-frequency"}各是连续的弦给出的$\frac{n\pi v}\ell$的多少倍？一根真的钢琴弦呢？

**为什么想到这么做**：弦给出的$\frac{n\pi v}\ell$，用$\sqrt{\frac T{ma}}$作单位就是$\frac{n\pi}{N+1}$。记${u=\frac{n\pi}{2(N+1)}}$，两者之比是

$$
\frac{2\sin u}{2u}=\frac{\sin u}u .
$$

**推导**：先算${N=10}$的两个。

- ${n=1}$：${u=\frac\pi{22}\approx0.143}$，${\frac{\sin u}u\approx0.9966}$。
- ${n=10}$：${u=\frac{10\pi}{22}\approx1.428}$，${\frac{\sin u}u\approx0.693}$。

最低的:term[简正模]{id="physics.oscillations-waves.normal-mode"}和弦只差千分之几，最高的却低了约三成。

再看钢琴弦。中音区的弦长约$0.6\,\mathrm m$，相邻两层原子相隔约$0.25\,\mathrm{nm}$，$N$约是 24 亿。取${n=100}$，这个音已经高得人耳听不见了。这时${u\approx6.5\times10^{-8}}$，而$u$很小时，$\frac{\sin u}u$只比 1 小约

$$
\frac{u^2}6\approx7\times10^{-16} .
$$

听得见的音，差得比这还少，所以不用管原子。要等到$n$和$N$差不多，起伏只有几层原子那么宽，才非管不可。真的弦还有别的偏差，例如钢丝本身抗弯，那和它是不是一粒一粒的无关。

## 常见误区

- 「$N$个小球的链有无穷多个:term[简正模]{id="physics.oscillations-waves.normal-mode"}，和弦一样。」简正模的个数和小球的个数一样多。公式里的$n$写到$N$以上，也得不到新的（第 7 题）。
- 「小球越多，每个:term[简正频率]{id="physics.oscillations-waves.normal-frequency"}都越接近$\frac{n\pi v}\ell$。」对固定的$n$才是。$n$接近$N$的高阶简正模，$N$再大也偏离很多（例 2）。
- 「:term[频率]{id="physics.oscillations-waves.frequency"}最低的简正模里，相邻小球反向振动。」正好相反，频率最低时所有小球在同一侧。相邻小球反向，绳歪得厉害，拉回来的力大，振得反而快。
