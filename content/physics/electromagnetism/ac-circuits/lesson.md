---
id: physics.electromagnetism.ac-circuits
title: |
  交流电路与阻抗
goal: |
  会用复阻抗分析 RLC 交流电路，并求谐振频率和平均功率。
prerequisites: [physics.electromagnetism.rl-circuits, physics.oscillations-waves.driven-oscillations]
minutes: 65
summary: |
  交流电路里电感、电容化成复阻抗；串联电路共振时阻抗最小。
status: reviewed
---

## 这一节要回答的问题

老式收音机的天线，同时接到许多电台的信号。机器里没有哪个零件认得电台，旋钮带动的，只是一个:term[电容器]{id="physics.electromagnetism.capacitor"}（capacitor）的几组金属片。转一转旋钮，就只剩一个台在响。几片金属，怎么挑得出一个电台？

先要弄清一件更基本的事。电容器的两组极板互不相碰，直流电过不去。接上家里的插座，电源的:term[电动势]{id="physics.electromagnetism.electromotive-force"}（electromotive force）每秒变向一百次，电路里却一直有:term[电流]{id="physics.electromagnetism.electric-current"}（electric current）。电路里有:term[电阻]{id="physics.electromagnetism.resistance"}（resistance）、线圈和电容器时，电流有多大？

## 讲解

### 交流电和有效值

::anchor{id="def-ac"}
:term[电动势]{id="physics.electromagnetism.electromotive-force"}和:term[电流]{id="physics.electromagnetism.electric-current"}按正弦规律随时间变化的电路叫作交流电路（alternating-current circuit），这样的电流叫作:term[交流电]{id="physics.electromagnetism.alternating-current"}（alternating current）。

转动的线圈给出的:term[感应电动势]{id="physics.electromagnetism.induced-emf"}（induced electromotive force）正是这样，见[法拉第电磁感应定律](lesson:physics.electromagnetism.faraday-law#thm-generator)。

读法：电流一会儿往这边，一会儿往那边，一个周期下来，流过去多少就流回来多少。

为什么这样定义：正弦是最简单的周期变化，交流发电机直接给出它。更重要的是，实际遇到的周期变化，都能分解成一个常数加上许多正弦变化（见[傅里叶级数](lesson:math.analysis.fourier-series)）。弄清了正弦的情形，别的情形可以叠加出来。

边界情况：频率为零的交流电就是直流电。

::anchor{id="def-rms"}
交流电$I_0\cos(\omega t-\theta)$通过:term[电阻]{id="physics.electromagnetism.resistance"}$R$，在一个周期里有一个平均功率。多大的:term[恒定电流]{id="physics.electromagnetism.steady-current"}（steady current）通过同一个电阻时功率和它相等，这个大小就叫作交流电的有效值（root-mean-square value）$I_{\mathrm{rms}}$。正弦交流电的有效值是${I_{\mathrm{rms}}=\frac{I_0}{\sqrt2}}$，正弦变化的:term[电势差]{id="physics.electromagnetism.potential-difference"}（potential difference）的有效值同样是峰值的$\frac{1}{\sqrt2}$。

为什么这样定义：电阻发热只看电流的平方，$\cos^2$在一个周期里的平均是$\frac12$，所以平均功率是

$$
\frac12I_0^2R=I_{\mathrm{rms}}^2R .
$$

用有效值，电阻上的功率公式就和直流电的一样。我国家用电源的电动势有效值是$220\,\mathrm V$，峰值约$311\,\mathrm V$。

边界情况：波形不是正弦时，有效值和峰值的比例不同。例如在正负两个值之间跳来跳去的方波，有效值就等于峰值。

### 复数表示和阻抗

::anchor{id="def-complex-amplitude"}
有:term[电阻]{id="physics.electromagnetism.resistance"}的线性电路接上正弦电源，开头的暂态（transient）衰减完以后，各处的:term[电流]{id="physics.electromagnetism.electric-current"}、:term[电势差]{id="physics.electromagnetism.potential-difference"}都按电源的角频率$\omega$做正弦变化，只是振幅和相位各不相同。把电流写成${I(t)=\operatorname{Re}\bigl(\tilde Ie^{i\omega t}\bigr)}$，复数$\tilde I$叫作电流的:term[复振幅]{id="physics.electromagnetism.complex-amplitude"}（complex amplitude）：它的模是振幅，辐角（argument）是初相位，对时间求导就是乘以$i\omega$。电势差、:term[电动势]{id="physics.electromagnetism.electromotive-force"}也这样写。

读法：正弦量的频率一定，剩下的只有多大、早晚两件事，一个复数正好全记下来。

这和受迫振动（driven oscillation）的稳态（steady state）是一回事。暂态衰减得多快，由电路的:term[时间常数]{id="physics.electromagnetism.time-constant"}（time constant）决定，过了几个时间常数就可以不计。复数的写法见[复数表示与旋转矢量](lesson:physics.oscillations-waves.phasors)。

为什么这样定义：对时间求导变成乘以$i\omega$，电路的微分方程就变成代数方程。

边界情况：只有频率相同的量才能这样合在一起算。电源里含几个频率时，要对每个频率分别用复振幅。电路里完全没有电阻时，暂态不衰减，等多久也不会只剩下电源的频率。

元件两端的电势差$V$，取电流流入的一端减去流出的一端。它和电流的关系，以及换成复数的写法是：

- 电阻上${V=IR}$，换成${\tilde V=R\tilde I}$。
- [线圈上](lesson:physics.electromagnetism.rl-circuits)${V=L\dv It}$，换成${\tilde V=i\omega L\tilde I}$。
- :term[电容器]{id="physics.electromagnetism.capacitor"}上${I=C\dv Vt}$，换成${\tilde V=\frac{\tilde I}{i\omega C}}$。

::anchor{id="def-impedance"}
元件两端电势差的复振幅和电流的复振幅之比${Z=\frac{\tilde V}{\tilde I}}$，叫作这个元件的阻抗（impedance），单位是欧姆。电阻的阻抗是$R$，线圈的是$i\omega L$，电容器的是$\frac{1}{i\omega C}$。$\omega L$和$\frac{1}{\omega C}$分别叫作感抗（inductive reactance）和容抗（capacitive reactance）。

读法：$|Z|$是电势差和电流的振幅之比，$\arg Z$是电势差比电流超前的相位。线圈上，电势差超前电流$90^\circ$。电容器上，电势差落后$90^\circ$。

为什么这样定义：有了阻抗，交流电路就能像直流电路一样算。电路不太大、频率不太高时，每一刻都满足:term[基尔霍夫定律]{id="physics.electromagnetism.kirchhoff-laws"}（Kirchhoff's circuit laws）。每一项都乘着同一个$e^{i\omega t}$，所以复振幅也满足它。于是串联的阻抗相加，并联的阻抗倒数相加。

边界情况：${\omega\to0}$就是直流。这时线圈的阻抗为零，电容器的阻抗是无穷大，所以电容器隔断直流。$\omega$很大时反过来，线圈几乎不让电流通过。

### RLC 串联电路和共振

::anchor{id="thm-rlc-series"}
定理（RLC 串联电路）：:term[电动势]{id="physics.electromagnetism.electromotive-force"}为$\mathcal E_0\cos\omega t$的电源和:term[电阻]{id="physics.electromagnetism.resistance"}$R$（${R>0}$）、:term[自感]{id="physics.electromagnetism.self-inductance"}（self-inductance）为$L$的线圈、:term[电容]{id="physics.electromagnetism.capacitance"}（capacitance）为$C$的:term[电容器]{id="physics.electromagnetism.capacitor"}串联，稳态时电路里的:term[电流]{id="physics.electromagnetism.electric-current"}是$I_0\cos(\omega t-\theta)$，${I_0=\frac{\mathcal E_0}{|Z|}}$，${|Z|=\sqrt{R^2+\bigl(\omega L-\frac{1}{\omega C}\bigr)^2}}$，${\tan\theta=\frac{\omega L-1/(\omega C)}{R}}$。$\theta$是电流落后于电动势的相位，在$-90^\circ$和$90^\circ$之间。

读法：感抗和容抗互相抵消，抵消不掉的那一部分才和电阻一起限制电流。频率高时感抗占上风，电流落后。频率低时容抗占上风，电流超前。

证明思路：串联的总阻抗是

$$
Z=R+i\omega L+\frac{1}{i\omega C}=R+i\Bigl(\omega L-\frac{1}{\omega C}\Bigr) .
$$

由${\tilde I=\frac{\mathcal E_0}{Z}=\frac{\mathcal E_0}{|Z|}e^{-i\theta}}$，${\theta=\arg Z}$，取实部即得。

这一节里:term[电荷]{id="physics.electromagnetism.electric-charge"}（electric charge）写作$q$，$Q$留给品质因数（quality factor）。回路定律给出

$$
L\dv{^2q}{t^2}+R\dv qt+\frac qC=\mathcal E_0\cos\omega t .
$$

它和[受迫的阻尼振子](lesson:physics.oscillations-waves.driven-oscillations)的方程形式一样：

- $L$对应质量，$R$对应阻尼系数。
- $\frac1C$对应劲度系数，$q$对应位移。
- 电动势对应驱动力。

没有电源和电阻时，$q$以角频率$\frac{1}{\sqrt{LC}}$振荡。[自感、互感与磁场的能量](lesson:physics.electromagnetism.inductance)一节第 8 题说，:term[电场]{id="physics.electromagnetism.electric-field"}（electric field）和:term[磁场]{id="physics.electromagnetism.magnetic-field"}（magnetic field）的能量来回交换，说的就是它。

::anchor{id="thm-resonance"}
定理（串联电路的共振（resonance））：${\omega_0=\frac{1}{\sqrt{LC}}}$时${\omega L=\frac{1}{\omega C}}$，${|Z|=R}$最小，电流振幅最大，是$\frac{\mathcal E_0}{R}$，电流和电动势同相。电流振幅降到最大值的$\frac{1}{\sqrt2}$的两个角频率之差是${\Delta\omega=\frac RL}$，品质因数${Q=\frac{\omega_0L}{R}=\frac{\omega_0}{\Delta\omega}}$。

读法：在$\omega_0$处感抗和容抗正好抵消，电路里像是只剩电阻。电阻越小，电流的峰越高越窄。

证明思路：$|Z|$里只有括号那一项随$\omega$变，它为零时$|Z|$最小。电流振幅是最大值的$\frac{1}{\sqrt2}$，就是${|Z|=\sqrt2R}$，也就是${\omega L-\frac{1}{\omega C}=\pm R}$。两个方程的正根分别是

$$
\omega_\pm=\pm\frac{R}{2L}+\sqrt{\frac{R^2}{4L^2}+\frac{1}{LC}} ,
$$

相减得$\frac RL$。

共振时，线圈和电容器两端的:term[电势差]{id="physics.electromagnetism.potential-difference"}振幅都是

$$
\omega_0L\cdot\frac{\mathcal E_0}{R}=Q\mathcal E_0 .
$$

$Q$很大时，它比电源的电动势大得多。两者方向相反，加起来是零。

收音机的调谐（tuning）就是改变电容，让电路的$\omega_0$对准一个电台的频率。转动旋钮，金属片相对的面积变了，电容就变了。$Q$越大，共振峰越窄，相邻的电台越不容易串进来（例 2）。

### 平均功率

::anchor{id="thm-ac-power"}
定理（交流电路的平均功率）：元件两端的:term[电势差]{id="physics.electromagnetism.potential-difference"}是$V_0\cos\omega t$、:term[电流]{id="physics.electromagnetism.electric-current"}是$I_0\cos(\omega t-\theta)$时，一个周期里的平均功率是${\bar P=\frac12V_0I_0\cos\theta=V_{\mathrm{rms}}I_{\mathrm{rms}}\cos\theta}$。$\cos\theta$叫作功率因数（power factor）。

读法：电势差和电流步调一致时，能量一直往元件里送。步调错开了，送进去的就有一部分又还回来。

证明思路：把功率积化和差，

$$
V_0I_0\cos\omega t\cos(\omega t-\theta)=\frac12V_0I_0\bigl[\cos\theta+\cos(2\omega t-\theta)\bigr] .
$$

第二项在一个周期里平均为零。

理想的线圈和:term[电容器]{id="physics.electromagnetism.capacitor"}，${\theta=\pm90^\circ}$，平均功率是零。它们用四分之一个周期从电源吸收能量，存进:term[磁场]{id="physics.electromagnetism.magnetic-field"}或:term[电场]{id="physics.electromagnetism.electric-field"}，下四分之一个周期又还回去。

所以 RLC 电路的平均功率全部消耗在:term[电阻]{id="physics.electromagnetism.resistance"}上。电势差一定时，功率因数越小，同样的平均功率就要越大的电流，输电线上的损耗也越大。

### 变压器

::anchor{id="def-transformer"}
两个线圈绕在同一个闭合铁芯上，接电源的一个叫作原线圈（primary coil），接用电器的一个叫作副线圈（secondary coil），这样的装置叫作:term[变压器]{id="physics.electromagnetism.transformer"}（transformer）。

为什么这样定义：原线圈里的:term[交流电]{id="physics.electromagnetism.alternating-current"}在铁芯里产生交变的:term[磁通量]{id="physics.electromagnetism.magnetic-flux"}（magnetic flux）。它穿过副线圈，在那里感应出:term[电动势]{id="physics.electromagnetism.electromotive-force"}，靠的是两个线圈之间的:term[互感]{id="physics.electromagnetism.mutual-inductance"}（mutual inductance）。

铁芯是闭合的，:term[相对磁导率]{id="physics.electromagnetism.relative-permeability"}（relative permeability）又很大。:term[磁场线]{id="physics.electromagnetism.magnetic-field-line"}（magnetic field line）几乎全部关在铁芯里，两个线圈的每一匝都穿过同样的磁通量。

边界情况：没有铁芯时，原线圈的磁通量只有一部分穿过副线圈。两个线圈两端的:term[电势差]{id="physics.electromagnetism.potential-difference"}之比，就不只由匝数决定了。

::anchor{id="thm-transformer"}
定理（理想变压器）：原线圈、副线圈的匝数分别是$N_1$、$N_2$，铁芯里的磁通量全部穿过两个线圈，线圈的:term[电阻]{id="physics.electromagnetism.resistance"}和铁芯的损耗都不计，铁芯的相对磁导率又极大，副线圈不接用电器时原线圈里的:term[电流]{id="physics.electromagnetism.electric-current"}（空载电流，no-load current）可以不计。那么两个线圈两端的电势差之比是${\frac{V_2}{V_1}=\frac{N_2}{N_1}}$。副线圈接上用电器时，电流之比是${\frac{I_2}{I_1}=\frac{N_1}{N_2}}$。

读法：匝数多的一边电势差高，电流小。电势差升到几倍，电流就降到几分之一，功率不变。

证明思路：两个线圈的每一匝都穿过同样的磁通量$\Phi$。由:term[法拉第定律]{id="physics.electromagnetism.faraday-law"}（Faraday's law of induction），每一匝的:term[感应电动势]{id="physics.electromagnetism.induced-emf"}都是$-\dv{\Phi}{t}$。线圈电阻不计时，两端电势差的大小就是每匝的电动势乘以匝数，所以${\frac{V_2}{V_1}=\frac{N_2}{N_1}}$。

再看电流。空载电流可以不计时，铁芯里:term[磁场]{id="physics.electromagnetism.magnetic-field"}储存的能量也可以不计，又没有损耗。所以每一刻输入的功率都等于输出的功率，${V_1I_1=V_2I_2}$，电流之比和匝数之比相反。

[电动势与直流电路](lesson:physics.electromagnetism.dc-circuits)第 7 题说，远距离输电要用很高的电势差，到用户那里再降下来，靠的就是变压器。它对直流电不起作用，道理留给第 7 题。

1885 年，布达佩斯冈茨工厂的布拉西（Ottó Bláthy）、德里（Miksa Déri）和齐珀诺夫斯基（Károly Zipernowsky）做出了闭合铁芯的变压器，交流输电从此推广开来。

实际的铁芯用:term[磁滞]{id="physics.electromagnetism.hysteresis"}（hysteresis）小的软铁，减小磁滞的损耗。它又叠成彼此绝缘的薄片，减小:term[涡电流]{id="physics.electromagnetism.eddy-current"}（eddy current）的损耗。

## 几何图像

:::anim{component="function-plot"}
range: { x: [0, 3], y: [-1.1, 1.1] }
functions:
  - expr: "1/sqrt(1 + Q^2*(x - 1/x)^2)"
    label: |
      电流的振幅，以共振时的值为单位
  - expr: "atan(Q*(x - 1/x))/(pi/2)"
    label: |
      电流落后于电动势的相位，以$90^\circ$为单位
sliders:
  - name: Q
    min: 1
    max: 10
    step: 1
    default: 3
    label: |
      品质因数$Q$
:::

动画画的是 RLC 串联电路里:term[电流]{id="physics.electromagnetism.electric-current"}的振幅和相位怎样随电源的频率变。横轴是$\frac{\omega}{\omega_0}$（图上写作$x$）。振幅在${\omega=\omega_0}$处最大，品质因数越大，峰越窄。这里按共振时的值归一，所以峰高都是$1$。

频率很低时，相位接近$-90^\circ$，电流超前，:term[电容器]{id="physics.electromagnetism.capacitor"}起主导作用。共振时相位是零。频率很高时，相位接近$90^\circ$，电流落后，线圈起主导作用。$Q$越大，相位在$\omega_0$附近变得越陡。

:::anim{component="oscillator"}
masses: [1]
springs: [1, 0]
damping: R
initial: [1]
dt: 0.01
sliders:
  - name: R
    min: 0
    max: 3
    step: 0.25
    default: 0.25
    label: |
      电阻$R$
:::

这个动画用弹簧振子模拟没有电源的 RLC 串联电路。物块的质量对应${L=1}$，弹簧的劲度系数对应${\frac1C=1}$，阻尼系数对应:term[电阻]{id="physics.electromagnetism.resistance"}$R$。物块的位移对应电容器上的:term[电荷]{id="physics.electromagnetism.electric-charge"}$q$，曲线图的纵轴写作$x$。开始时电容器带电，电流为零。

${R=0}$时，电荷以角频率${\frac{1}{\sqrt{LC}}=1}$来回振荡，振幅不变。$R$不大时，$R$越大，振荡衰减得越快。${R\ge2\sqrt{\frac LC}=2}$时不再振荡，电荷单调地放完。

## 例题

### 例 1　RC 串联接在家用电源上

${R=100\,\Omega}$的:term[电阻]{id="physics.electromagnetism.resistance"}和${C=20\,\mu\mathrm F}$的:term[电容器]{id="physics.electromagnetism.capacitor"}串联，接在家里的插座上。电源的有效值是$220\,\mathrm V$，频率是$50\,\mathrm{Hz}$。

求:term[电流]{id="physics.electromagnetism.electric-current"}的有效值、电流和:term[电动势]{id="physics.electromagnetism.electromotive-force"}的相位差，以及电路消耗的平均功率。

**为什么想到这么做**：串联的阻抗相加，${Z=R+\frac{1}{i\omega C}}$。它的模给出电流，辐角给出相位。平均功率只消耗在电阻上。

**推导**：${\omega=2\pi\times50\,\mathrm{rad/s}\approx314\,\mathrm{rad/s}}$，容抗${\frac{1}{\omega C}\approx159\,\Omega}$。所以

$$
|Z|=\sqrt{100^2+159^2}\,\Omega\approx188\,\Omega,\qquad I_{\mathrm{rms}}=\frac{220}{188}\,\mathrm A\approx1.17\,\mathrm A .
$$

由${\tan\theta=\frac{-159}{100}}$，${\theta\approx-58^\circ}$，电流比电动势超前约$58^\circ$。平均功率是${I_{\mathrm{rms}}^2R\approx137\,\mathrm W}$，也等于$V_{\mathrm{rms}}I_{\mathrm{rms}}\cos\theta$。

极板互不相碰，电路里却有一安多的电流，电阻热得像一只上百瓦的白炽灯。:term[电荷]{id="physics.electromagnetism.electric-charge"}没有穿过电容器，只是每秒一百次地涌上极板，又退下来。

### 例 2　收音机的调谐电路

收音机的调谐电路里，线圈的:term[自感]{id="physics.electromagnetism.self-inductance"}是$0.25\,\mathrm{mH}$，电路的:term[电阻]{id="physics.electromagnetism.resistance"}约为$10\,\Omega$。要收到频率为$1.0\,\mathrm{MHz}$的中波电台，:term[可变电容器]{id="physics.electromagnetism.capacitor"}要调到多大？这时共振峰的宽度是多少？

**为什么想到这么做**：电台的信号在天线里引起各种频率的微弱:term[电动势]{id="physics.electromagnetism.electromotive-force"}。调谐电路只对共振频率附近的有明显的:term[电流]{id="physics.electromagnetism.electric-current"}。让共振频率等于电台的频率，由${\omega_0=\frac{1}{\sqrt{LC}}}$求$C$，峰的宽度由${\Delta\omega=\frac RL}$给出。

**推导**：:term[电容]{id="physics.electromagnetism.capacitance"}要调到

$$
C=\frac{1}{\omega_0^2L}=\frac{1}{(2\pi\times10^6)^2\times2.5\times10^{-4}}\,\mathrm F\approx1.0\times10^{-10}\,\mathrm F=100\,\mathrm{pF} .
$$

峰宽${\Delta\omega=\frac RL=4\times10^4\,\mathrm{rad/s}}$，即${\Delta f=\frac{\Delta\omega}{2\pi}\approx6.4\,\mathrm{kHz}}$。品质因数是${Q=\frac{f_0}{\Delta f}\approx160}$。

再看一个频率高出$30\,\mathrm{kHz}$的电台。在它的频率上，感抗约$1618\,\Omega$，容抗约$1525\,\Omega$，还差$93\,\Omega$没有抵消。$|Z|$从$10\,\Omega$变为约$93\,\Omega$，同样强的信号，电流只有约十分之一，功率只有约百分之一。

几片金属就是这样挑出电台的。每个台的信号都进了电路，只有频率对得上的那一个，感抗和容抗正好抵消，电流才大得起来。

## 常见误区

- 「:term[电容器]{id="physics.electromagnetism.capacitor"}不让:term[电流]{id="physics.electromagnetism.electric-current"}通过，交流电路里电容器所在的支路没有电流。」:term[电荷]{id="physics.electromagnetism.electric-charge"}不穿过两板，可极板反复充电、放电，导线里一直有交变的电流。频率越高，容抗越小。
- 「串联元件两端:term[电势差]{id="physics.electromagnetism.potential-difference"}的有效值可以直接相加，得到电源的有效值。」各元件的电势差相位不同，要按复数相加。${Q>1}$时，共振时线圈和电容器两端的电势差都比电源的大。
- 「平均功率等于电势差和电流的有效值相乘。」还要乘功率因数$\cos\theta$。理想的线圈和电容器平均不消耗功率。
- 「:term[变压器]{id="physics.electromagnetism.transformer"}也能给直流电升压。」原线圈接上恒定的直流电，电流稳定以后，副线圈两端没有电势差。为什么，见第 7 题。
