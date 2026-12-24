---
id: physics.special-relativity.relativistic-doppler
title: |
  相对论多普勒效应
goal: |
  会用四维波矢推出相对论的多普勒公式，并区分纵向和横向多普勒效应。
prerequisites: [physics.special-relativity.four-vectors, physics.oscillations-waves.doppler-effect, physics.oscillations-waves.waves-in-3d]
minutes: 41
summary: |
  波的相位在各惯性系相同，由此得到四维波矢和相对论多普勒公式。
status: reviewed
---

## 这一节要回答的问题

救护车从你面前横着开过。它经过正前方的那一刻，既不靠近、也不远离。那一刻发出的笛声，传到你耳朵里，音调正好是原来的。

换成一个飞得极快的光源，也这样横着经过。它在那一刻发出的光，你收到时，频率变不变？

声波的多普勒效应（Doppler effect）还有一个麻烦：波源在动和观察者在动，频移（frequency shift）不一样。光的公式也要这样分成两个吗？

## 讲解

### 相位与四维波矢

一列平面波（plane wave）的某个分量正比于$\cos(\omega t-\vb k\cdot\vb r)$。这里$\omega$是角频率（angular frequency），$\vb k$是波矢（wave vector）。

相位$\omega t-\vb k\cdot\vb r$数的是波峰。在某个:term[事件]{id="physics.special-relativity.event"}（event）处，波是不是正好在波峰上？从开始到这一刻，探测器数过了多少个波峰？答案都是事件本身的事实，和用哪个:term[惯性系]{id="physics.special-relativity.inertial-frame"}（inertial frame）描述无关。

所以把各个惯性系的坐标原点取在同一个事件上，相位在所有惯性系里就都相同。

::anchor{id="def-four-wavevector"}
角频率为$\omega$、波矢为$\vb k$的平面波，${k^\mu=\bigl(\frac\omega c,\vb k\bigr)}$叫作它的:term[四维波矢]{id="physics.special-relativity.four-wavevector"}（four-wavevector）。它的相位可以写成${\omega t-\vb k\cdot\vb r=\eta_{\mu\nu}k^\mu x^\nu}$。

读法：时间分量说波振动得多快，空间分量说波峰排得多密、朝哪边走。

为什么这样定义：把时间部分和空间部分合在一起，相位就成了$k$和事件坐标$x$的内积。下面的定理说明，$k$按:term[四维矢量]{id="physics.special-relativity.four-vector"}（four-vector）变换。

真空中的光，${\omega=c|\vb k|}$，所以

$$
k\cdot k=\frac{\omega^2}{c^2}-|\vb k|^2=0 .
$$

光的四维波矢是:term[类光]{id="physics.special-relativity.lightlike"}（lightlike）的。这在每个惯性系里都成立，所以光速在哪里都是$c$。

边界情况：在水这样的介质里，光的${\omega<c|\vb k|}$，四维波矢是:term[类空]{id="physics.special-relativity.spacelike"}（spacelike）的。介质本身挑出了一个特殊的参考系。

::anchor{id="thm-wavevector"}
定理（四维波矢的变换）：相位在所有惯性系里相同，则$k^\mu$是四维矢量，即${k'^\mu=\Lambda^\mu{}_\nu k^\nu}$。

读法：换惯性系时，$(ct,x,y,z)$怎样变，$\bigl(\frac\omega c,\vb k\bigr)$就怎样变。

:::proof
**证明**：把四维矢量写成列向量。一个事件在$S$里的坐标是$x$。换到$S'$，坐标是$\Lambda x$。相位在两边相同，就是对所有$x$都有

$$
k'\T\eta\Lambda x=k\T\eta x .
$$

两边都是$x$的四个坐标的一次式。它们对所有$x$相等，系数就一一相等：

$$
k'\T\eta\Lambda=k\T\eta .
$$

再看$\Lambda k$满不满足这个式子。由[四维矢量与闵可夫斯基度规](lesson:physics.special-relativity.four-vectors#thm-metric-preserved)，${\Lambda\T\eta\Lambda=\eta}$，所以

$$
(\Lambda k)\T\eta\Lambda=k\T\Lambda\T\eta\Lambda=k\T\eta .
$$

它满足。矩阵$\eta\Lambda$可逆，满足的$k'$只有一个，所以${k'=\Lambda k}$。
:::

### 多普勒公式

::anchor{id="thm-relativistic-doppler"}
定理（相对论多普勒效应）：真空里，光源相对观察者以速率$v$匀速运动，${\beta=\frac vc}$。光源在自己静止的:term[惯性系]{id="physics.special-relativity.inertial-frame"}里，发出角频率为$\omega_0$的光。在观察者的惯性系里，观察者收到的光的传播方向和光源速度的夹角是$\theta$。那么观察者测得的角频率是${\omega=\frac{\omega_0}{\gamma(1-\beta\cos\theta)}}$。

读法：光朝着光源前进的方向发来，${\theta=0}$，频率变高。光朝着光源的后方发来，${\theta=\pi}$，频率变低。

:::proof
**证明**：取观察者的惯性系为$S$，光源静止的惯性系为$S'$，光源的速度沿$x$轴。两者处于:term[标准位形]{id="physics.special-relativity.standard-configuration"}（standard configuration）。在$S$里，光的:term[四维波矢]{id="physics.special-relativity.four-wavevector"}是

$$
k=\frac\omega c(1,\cos\theta,\sin\theta,0) .
$$

变到$S'$，时间分量是

$$
k'^0=\gamma(k^0-\beta k^1)=\gamma\frac\omega c(1-\beta\cos\theta) .
$$

光源在$S'$里静止，发出的角频率是${\omega_0=ck'^0}$。所以${\omega_0=\gamma\omega(1-\beta\cos\theta)}$，解出$\omega$。
:::

分母里的两个因子，来由不同：

- $1-\beta\cos\theta$是因为光源边走边发光，相邻两个波峰要走的路不一样长。声波里，波源运动时也有它。
- $\gamma$是因为光源的钟走慢了，这就是:term[时间延缓]{id="physics.special-relativity.time-dilation"}（time dilation）。声波的公式里没有它。

开头的两个问题，都可以回答了。横着经过时${\cos\theta=0}$，声波的频率不变，光的频率却变为原来的$\frac1\gamma$。

光的公式也只有一个，里面的速度只有光源相对观察者的$v$。光没有介质，分不出是谁在动，所以不必像声波那样分成两个。要是有人坚持说有以太，会怎么样？见第 7 题。

::anchor{id="def-doppler-types"}
${\theta=0}$或$\pi$，即光源正对着观察者飞来或背着他飞走时的频移，叫作:term[纵向多普勒效应]{id="physics.special-relativity.longitudinal-doppler"}（longitudinal Doppler effect）：飞来时${\omega=\omega_0\sqrt{\frac{1+\beta}{1-\beta}}}$，飞走时${\omega=\omega_0\sqrt{\frac{1-\beta}{1+\beta}}}$。在观察者的惯性系里${\theta=\frac\pi2}$时的频移${\omega=\frac{\omega_0}\gamma}$，叫作:term[横向多普勒效应]{id="physics.special-relativity.transverse-doppler"}（transverse Doppler effect）。

读法：纵向是正对着飞，横向是横着经过。

纵向的两个式子，由${\frac1\gamma=\sqrt{(1-\beta)(1+\beta)}}$代进定理的公式、约分得到。

为什么这样分：两种频移的大小和来由都不同。$\beta$很小时：

- 纵向的频移是一阶的，${\omega\approx\omega_0(1\pm\beta)}$。声波也有这样的频移。
- 横向的频移是二阶的，${\frac1\gamma\approx1-\frac{\beta^2}2}$。它全部来自时间延缓。

纵向的因子和声波也有关系。声波迎面而来时，波源运动给出$\frac1{1-\beta}$，观察者运动给出$1+\beta$。光的因子正好是两者的几何平均：

$$
\sqrt{\frac1{1-\beta}\,(1+\beta)}=\sqrt{\frac{1+\beta}{1-\beta}} .
$$

三个因子在一阶上相同，二阶上才分开。

边界情况：「横向」要说清是哪个惯性系里的直角。这里说的是观察者的惯性系。换成光源静止系里的直角，结论会反过来，见第 4 题。

### 实验检验

1938 年，艾夫斯（Herbert Ives）和斯迪威（George Stilwell）让速度只有光速千分之几的氢离子束发光。他们同时观察沿运动方向向前、向后发出的光。

两条谱线的一阶频移大小相等、方向相反，一平均就抵消了。剩下的是平均位置朝红端移动了约$\frac{\beta^2}2$，这正是:term[时间延缓]{id="physics.special-relativity.time-dilation"}（例 2）。

2014 年的一个实验，让锂离子在储存环里以$0.338c$运动，用激光从前、后两个方向测它的谱线。结果和相对论的公式符合到$2\times10^{-9}$的量级。

## 几何图像

:::anim{component="function-plot"}
range: { x: [0, 3.1416], y: [0, 3.2] }
functions:
  - expr: "sqrt(1 - b^2)/(1 - b*cos(x))"
    label: |
      相对论：$\frac{\omega}{\omega_0}=\frac{1}{\gamma(1-\beta\cos\theta)}$
  - expr: "1/(1 - b*cos(x))"
    label: |
      声波式的公式：$\frac{1}{1-\beta\cos\theta}$
  - expr: "1"
    label: |
      没有频移
points:
  - { x: "pi/2", y: "sqrt(1 - b^2)" }
sliders:
  - name: b
    min: 0
    max: 0.75
    step: 0.01
    default: 0.5
    label: |
      光源的速度$\beta=v/c$
:::

横轴是观察者的:term[惯性系]{id="physics.special-relativity.inertial-frame"}里的夹角$\theta$，用弧度，从$0$到$\pi$。纵轴是频率比$\frac\omega{\omega_0}$。

声波式的公式，说的是波源在介质里运动。相对论的曲线处处是它的$\frac1\gamma$倍。${\theta=0}$附近，两者都是蓝移（blueshift）。${\theta=\pi}$附近，两者都是红移（redshift）。

标出的点在${\theta=\frac\pi2}$。声波式的公式在那里没有频移，相对论给出红移，频率变为$\frac1\gamma$倍。所以不发生频移的方向偏向前方。

## 例题

### 例 1　远离的飞船发回的信号

设想一艘飞船以$0.6c$飞离地球，用自己的钟发出频率为$10\,\mathrm{GHz}$的无线电信号。地球上收到的频率是多少？飞船掉头以$0.6c$飞回时呢？

**为什么想到这么做**：飞船正对着地球飞走或飞来，是:term[纵向多普勒效应]{id="physics.special-relativity.longitudinal-doppler"}，直接用公式。频率和角频率差一个因子$2\pi$，比值相同。

**推导**：飞走时，频率比是

$$
\sqrt{\frac{1-0.6}{1+0.6}}=\sqrt{\frac14}=\frac12 ,
$$

收到$5\,\mathrm{GHz}$。飞来时，频率比是

$$
\sqrt{\frac{1+0.6}{1-0.6}}=\sqrt4=2 ,
$$

收到$20\,\mathrm{GHz}$。地面的接收机要调到完全不同的频率，才收得到同一艘飞船。

两个因子互为倒数，乘积是 1。按声波的公式就不是这样，波源运动时，乘积是${\frac1{1.6}\times\frac1{0.4}\approx1.56}$。

### 例 2　前后两条谱线的平均

艾夫斯和斯迪威的办法是这样的。一束氢的离子以速率$\beta c$运动，${\beta=0.005}$，离子静止时发出波长${\lambda_0=486.1\,\mathrm{nm}}$的光。在离子束的正前方和正后方各测一次波长，再取平均。

按相对论，平均值是多少？旧理论认为，光在以太（ether）里传播，离子的钟不变慢。设实验室相对以太静止，按旧理论，平均值又是多少？

**为什么想到这么做**：波长和频率成反比，正前方是${\theta=0}$，正后方是${\theta=\pi}$。一阶的频移前后相反，取平均就抵消了，剩下二阶的效应。

**推导**：先按相对论算，

$$
\lambda_{\text{前}}=\lambda_0\sqrt{\frac{1-\beta}{1+\beta}},\qquad \lambda_{\text{后}}=\lambda_0\sqrt{\frac{1+\beta}{1-\beta}} .
$$

通分以后相加，平均值是

$$
\frac{\lambda_0}2\cdot\frac{(1-\beta)+(1+\beta)}{\sqrt{1-\beta^2}}=\gamma\lambda_0 .
$$

它比$\lambda_0$长约

$$
\frac{\beta^2}2\lambda_0\approx1.25\times10^{-5}\times486.1\,\mathrm{nm}\approx0.0061\,\mathrm{nm} .
$$

再按旧理论算。光源在以太里运动，波长在前方被压短，在后方被拉长：

$$
\lambda_{\text{前}}=\lambda_0(1-\beta),\qquad \lambda_{\text{后}}=\lambda_0(1+\beta) .
$$

平均值正好是$\lambda_0$，一点也不移动。

前后两条谱线各自移动了约$2.4\,\mathrm{nm}$，它们的平均位置只移动了千分之几纳米。艾夫斯和斯迪威看到的，正是这个微小的移动。它是运动的原子钟走慢了的直接证据。

## 常见误区

- 「光源横着经过时，没有频移。」在观察者的:term[惯性系]{id="physics.special-relativity.inertial-frame"}里${\theta=\frac\pi2}$时，频率是$\frac{\omega_0}\gamma$，这就是:term[横向多普勒效应]{id="physics.special-relativity.transverse-doppler"}。
- 「只要说光和光源的速度垂直就够了，不必说在哪个惯性系里。」同一束光，在一个惯性系里和光源的运动方向垂直，在另一个里就不垂直。两种直角算出的频率不同，见第 4 题。
- 「频率和波长都变了，所以光速也变了。」光的:term[四维波矢]{id="physics.special-relativity.four-wavevector"}在每个惯性系里都是:term[类光]{id="physics.special-relativity.lightlike"}的，${\frac\omega{|\vb k|}=c}$不变。
- 「多普勒效应只是光走的路程变长或变短造成的。」那只给出因子$\frac1{1-\beta\cos\theta}$。相对论的公式里，还有光源:term[时间延缓]{id="physics.special-relativity.time-dilation"}的因子$\frac1\gamma$。
