---
id: physics.oscillations-waves.standing-waves
title: |
  驻波
goal: |
  会把驻波看成两列反向行波的叠加，并求两端固定的弦的固有频率和波节的位置。
prerequisites: [physics.oscillations-waves.reflection-transmission]
minutes: 30
summary: |
  两列反向的简谐波叠成驻波；两端固定的弦$f_n=\frac{nv}{2\ell}$，相邻波节相距$\frac\lambda2$。
status: reviewed
---

## 这一节要回答的问题

弹吉他时，把一根手指轻轻搭在弦上，不按到底，再拨一下。搭在离一端三分之一处，弦会发出一个清亮的高音。手指挪开两厘米，拨出来却几乎只有闷闷的一声。

弦没有变短，也没有拧紧。三分之一处有什么特别？

## 讲解

### 驻波

弦上有两列波，一列向右，一列向左，其余都一样。用和差化积，

$$
A\cos(\omega t-kx)+A\cos(\omega t+kx)=2A\cos kx\cos\omega t .
$$

右边的位置和时间分在两个因子里。每一点都以同一个:term[角频率]{id="physics.oscillations-waves.angular-frequency"}（angular frequency）$\omega$振动，振动的幅度$2A|\cos kx|$随位置变。波形只在原地伸缩，不平移。

::anchor{id="def-standing-wave"}
两列:term[振幅]{id="physics.oscillations-waves.amplitude"}（amplitude）、:term[频率]{id="physics.oscillations-waves.frequency"}（frequency）都相同，沿相反方向传播的:term[简谐波]{id="physics.oscillations-waves.harmonic-wave"}（harmonic wave）叠加成的波，叫作:term[驻波]{id="physics.oscillations-waves.standing-wave"}（standing wave）。驻波里始终不动的点叫作:term[波节]{id="physics.oscillations-waves.node"}（node），振幅最大的点叫作:term[波腹]{id="physics.oscillations-waves.antinode"}（antinode）。

读法：两列波各自跑着，加起来却站住了。

为什么这样定义：在波节处，两列波时时一正一负，正好抵消。在波腹处，两列波步调一致，位移加倍。哪里抵消、哪里加倍，不随时间变，花样就停在原地。[弦的波动方程](lesson:physics.oscillations-waves.wave-equation#def-traveling-wave)里说的$\sin kx\cos kvt$就是这样的波。

边界情况：两列波的振幅不相等时，叠加的结果是一列驻波加一列:term[行波]{id="physics.oscillations-waves.traveling-wave"}（traveling wave），没有始终不动的点。

::anchor{id="thm-standing-wave"}
定理：设$A$、$k$、$\omega$都是正的常数。驻波$2A\cos kx\cos\omega t$的波节在${\cos kx=0}$处，波腹在${|\cos kx|=1}$处。相邻两个波节（或两个波腹）相距$\frac\lambda2$，波节和相邻的波腹相距$\frac\lambda4$，这里${\lambda=\frac{2\pi}k}$是:term[波长]{id="physics.oscillations-waves.wavelength"}（wavelength）。相邻两个波节之间的各点同相振动，一个波节两侧相邻的两段反相振动。

:::proof
**证明思路**：$m$取整数。

- 波节：${kx=\frac\pi2+m\pi}$，相邻两个相差${\frac\pi k=\frac\lambda2}$。
- 波腹：${kx=m\pi}$，和波节错开$\frac\lambda4$。

两个相邻的波节之间，$\cos kx$的符号不变，各点同相。经过一个波节，$\cos kx$变号，振动反相。
:::

读法：波节把弦分成一段一段，每段长半个波长。同一段里一起上、一起下，相邻的两段一上一下。

### 两端固定的弦

先看固定的一端，把它放在${x=0}$。射来的:term[简谐波]{id="physics.oscillations-waves.harmonic-wave"}反射回来倒过来，[反射系数](lesson:physics.oscillations-waves.reflection-transmission#thm-reflection)${r=-1}$。两列波叠成

$$
A\cos(\omega t-kx)-A\cos(\omega t+kx)=2A\sin kx\sin\omega t .
$$

固定端正好是一个:term[波节]{id="physics.oscillations-waves.node"}。另一端也固定，那里也得是波节，:term[波长]{id="physics.oscillations-waves.wavelength"}就不能随便取了。

::anchor{id="thm-string-modes"}
定理：均匀、柔软的弦，长为$\ell$，两端固定在${x=0}$和${x=\ell}$，做斜率很小的横向振动，重力和阻尼不计。弦上的:term[驻波]{id="physics.oscillations-waves.standing-wave"}只能是${y=B\sin\frac{n\pi x}\ell\cos(\omega_nt+\varphi)}$，${n=1,2,3,\dots}$，${B\ne0}$。它的波长是${\lambda_n=\frac{2\ell}n}$，:term[频率]{id="physics.oscillations-waves.frequency"}是${f_n=\frac{\omega_n}{2\pi}=\frac{nv}{2\ell}}$，其中${v=\sqrt{T/\mu}}$是:term[波速]{id="physics.oscillations-waves.wave-speed"}（wave speed）。

:::proof
**证明思路**：${x=0}$处是波节，驻波写成$B\sin kx\cos(\omega t+\varphi)$，${k>0}$。${x=\ell}$处也要是波节，所以${\sin k\ell=0}$，

$$
k=\frac{n\pi}\ell,\qquad\lambda=\frac{2\pi}k=\frac{2\ell}n .
$$

由[简谐波](lesson:physics.oscillations-waves.harmonic-waves#thm-harmonic-wave)，${\omega=vk}$，所以${f_n=\frac{nv}{2\ell}}$。
:::

读法：弦长正好装下$n$个半波长。能装的波长定了，频率也就定了。

::anchor{id="def-harmonics"}
均匀、柔软的弦，长为$\ell$，两端固定，波速是$v$，做斜率很小的横向振动，重力和阻尼不计。它自由振动时，驻波的频率只有${f_n=\frac{nv}{2\ell}}$（${n=1,2,3,\dots}$）这些，叫作弦的:term[固有频率]{id="physics.oscillations-waves.natural-frequency"}（natural frequency）。最低的${f_1=\frac v{2\ell}}$叫作:term[基频]{id="physics.oscillations-waves.fundamental-frequency"}（fundamental frequency），${f_n=nf_1}$叫作第$n$次:term[谐波]{id="physics.oscillations-waves.harmonic"}（harmonic）。

读法：最低的一个音，加上频率是它整数倍的音，这根弦自由振动时能发出的就是这些。

为什么这样定义：它们只由弦长、张力和线密度（linear density）决定，和怎样拨弦无关，所以叫固有频率。拨一下弦，好几个固有频率的驻波可以同时在弦上，位移相加。

弦的每一种驻波，就是它的一个:term[简正模]{id="physics.oscillations-waves.normal-mode"}（normal mode）。$2\pi f_n$等于$\frac{n\pi v}\ell$，正是[一维链与连续极限](lesson:physics.oscillations-waves.beaded-string#thm-continuum-limit)里连续弦的:term[简正频率]{id="physics.oscillations-waves.normal-frequency"}（normal frequency）。单个振子只有一个:term[固有角频率]{id="physics.oscillations-waves.natural-angular-frequency"}（natural angular frequency），弦的固有频率却有无穷多个。

边界情况：弦的一端改系在轻环上，环能沿光滑竖杆自由滑动。这时固有频率是另外一组数，见第 5 题。

$\sin\frac{n\pi x}\ell$求两次导数，得到它自己乘一个负的常数。变分法把这个常数的相反数记作$\lambda$，最小的那个决定基频，见第 6 题和[瑞利商与特征值的变分刻画](lesson:math.calculus-of-variations.rayleigh-quotient)。本节的$\lambda$只表示波长。

## 几何图像

:::anim{component="function-plot"}
range: { x: [0, 2], y: [-1.2, 1.2] }
functions:
  - expr: "0.5*cos(2*pi*(s - x))"
    label: |
      向右的波
  - expr: "0.5*cos(2*pi*(s + x))"
    label: |
      向左的波
  - expr: "cos(2*pi*x)*cos(2*pi*s)"
    label: |
      两者之和
points:
  - { x: "0.25", y: "0" }
  - { x: "0.75", y: "0" }
  - { x: "1.25", y: "0" }
  - { x: "1.75", y: "0" }
sliders:
  - name: s
    min: 0
    max: 2
    step: 0.01
    default: 0.1
    label: |
      时间$t$（以周期为单位）
:::

横轴是位置$x$，以:term[波长]{id="physics.oscillations-waves.wavelength"}为单位。蓝线、橙线是两列:term[振幅]{id="physics.oscillations-waves.amplitude"}相同、反向传播的波，绿线是它们的和。

拖动时间：蓝线向右平移，橙线向左平移，绿线只在原地伸缩。四个圆点是:term[波节]{id="physics.oscillations-waves.node"}，绿线始终从那里经过，相邻两个相距半个波长。

## 例题

### 例 1　吉他弦的固有频率

吉他弦长$0.65\,\mathrm m$，两端固定，线密度$5.0\,\mathrm{g/m}$，张力$80\,\mathrm N$。求它的:term[基频]{id="physics.oscillations-waves.fundamental-frequency"}和第 2、3 次:term[谐波]{id="physics.oscillations-waves.harmonic"}的:term[频率]{id="physics.oscillations-waves.frequency"}。

**为什么想到这么做**：先由张力和线密度求:term[波速]{id="physics.oscillations-waves.wave-speed"}，再由波速和弦长求频率。

**推导**：

$$
v=\sqrt{\frac{80}{5.0\times10^{-3}}}\,\mathrm{m/s}\approx126.5\,\mathrm{m/s},\qquad f_1=\frac v{2\ell}\approx\frac{126.5}{1.30}\,\mathrm{Hz}\approx97.3\,\mathrm{Hz} .
$$

第 2、3 次谐波是它的 2 倍、3 倍，约$195\,\mathrm{Hz}$和$292\,\mathrm{Hz}$。

把弦拧紧，$v$变大，各个频率一起升高，它们之间的比不变。所以听上去，只是整个音变高了。

### 例 2　轻碰弦长的三分之一处

拨弦的同时，用手指在离一端$\frac\ell3$处轻轻碰住弦，不把弦按到底，这一点就不能振动。弦上还可以留下哪些:term[谐波]{id="physics.oscillations-waves.harmonic"}？手指挪到$\frac{3\ell}{10}$处呢？

**为什么想到这么做**：不按到底，整根弦仍在振动，只是被碰住的点必须是:term[波节]{id="physics.oscillations-waves.node"}。所以看哪些$\sin\frac{n\pi x}\ell$在那里为零。

**推导**：${\sin\frac{n\pi}3=0}$，要求$n$是 3 的倍数。能留下的是第 3、6、9……次谐波，最低的是$3f_1$。

挪到$\frac{3\ell}{10}$处，$\frac{3n}{10}$要是整数，$n$得是 10 的倍数。能留下的，最低也是第 10 次。

这就是开头的两次拨弦。弦长 65 厘米时，两个位置只差约 2 厘米。碰在三分之一处，第 3 次谐波还能振动，它的频率是空弦的 3 倍，听起来就是那个清亮的高音。

挪开以后，前 9 次谐波都被手指压住。次数更高的，拨弦时本来就很弱（见[拨弦的位置与音色](lesson:physics.oscillations-waves.plucked-string)），几乎听不到。三分之一处特别，就在于它是一个次数很低的谐波的波节。

## 常见误区

- 「:term[波节]{id="physics.oscillations-waves.node"}不动，说明波到不了那里。」两列波都照常经过波节，只是在那里时时一正一负，正好抵消。
- 「两端固定的弦，:term[波长]{id="physics.oscillations-waves.wavelength"}可以是任意的，只是有的听不到。」能存在的:term[驻波]{id="physics.oscillations-waves.standing-wave"}只有${\lambda_n=\frac{2\ell}n}$这些。别的波长，两端不能同时是波节。
