---
id: physics.oscillations-waves.driven-oscillations
title: |
  受迫振动与共振
goal: |
  会求受迫振动的稳态振幅和相位，并用品质因数描述共振峰的宽窄。
prerequisites: [physics.oscillations-waves.damped-oscillations, physics.oscillations-waves.phasors]
minutes: 39
summary: |
  稳态$\tilde x=\frac{F_0/m}{\omega_0^2-\omega^2+i\gamma\omega}$；$Q=\frac{\omega_0}\gamma$描述共振峰的宽窄。
status: reviewed
---

## 这一节要回答的问题

1831 年，英国布劳顿（Broughton）的一座吊桥上，七十多个士兵齐步走过，桥塌了。当时的人怪到了齐步走头上。此后英国军队过桥，都要改走便步。

步子齐不齐，桥上的人都一样重。整齐的步子，凭什么更危险？

## 讲解

### 受迫振动的稳态

桥面能上下振动，又会慢慢停下，像一个有阻尼的振子。士兵踩下去的力一大一小，节奏由步子定，不由桥定。

::anchor{id="def-driven-oscillation"}
振子受到随时间周期性变化的外力而做的振动叫作:term[受迫振动]{id="physics.oscillations-waves.driven-oscillation"}（driven oscillation），这个外力叫作驱动力（driving force）。驱动力是$F_0\cos\omega t$时，:term[阻尼振动]{id="physics.oscillations-waves.damped-oscillation"}（damped oscillation）的方程变成${\ddot x+\gamma\dot x+\omega_0^2x=\frac{F_0}m\cos\omega t}$，$\omega$叫作驱动角频率（driving angular frequency）。

读法：弹簧和阻尼照旧，另外有一只手按自己的节奏推，不管振子跟不跟得上。

为什么这样定义：:term[回复力]{id="physics.oscillations-waves.restoring-force"}（restoring force）、:term[阻尼力]{id="physics.oscillations-waves.damping-force"}（damping force）都由振子自己的位置、速度决定。驱动力不一样，它是事先给定的时间的函数。余弦是最简单的周期性驱动力。

边界情况有两种：

- ${F_0=0}$时，就是阻尼振动。
- ${\omega=0}$时，驱动力是恒力，只把平衡位置挪动$\frac{F_0}k$。这段距离叫作静态位移（static displacement）。

::anchor{id="thm-steady-state"}
定理：设$F_0$、$\gamma$、$\omega$都是正数。受迫振动的方程有一个和驱动力同:term[频率]{id="physics.oscillations-waves.frequency"}（frequency）的解${x_{\mathrm s}=A\cos(\omega t-\delta)}$，:term[复振幅]{id="physics.oscillations-waves.complex-amplitude"}（complex amplitude）是${\tilde x=\frac{F_0/m}{\omega_0^2-\omega^2+i\gamma\omega}}$，:term[振幅]{id="physics.oscillations-waves.amplitude"}（amplitude）是${A=\frac{F_0/m}{\sqrt{(\omega_0^2-\omega^2)^2+\gamma^2\omega^2}}}$。位移落后驱动力的:term[相位]{id="physics.oscillations-waves.phase"}（phase）$\delta$在$0$和$\pi$之间，${\tan\delta=\frac{\gamma\omega}{\omega_0^2-\omega^2}}$，${\omega=\omega_0}$时${\delta=\frac\pi2}$。任何一个解都等于$x_{\mathrm s}$加上没有驱动力时的一个解。

读法：振子可以跟着驱动力的节奏振动，只是总慢一步。振得多大、慢多少，由两个节奏差多少和阻尼多大决定。

:::proof
**证明思路**：设${x=\Re\bigl(\tilde xe^{i\omega t}\bigr)}$。由[复数表示与旋转矢量](lesson:physics.oscillations-waves.phasors#thm-phasor-derivative)，求导就是乘$i\omega$，方程变成

$$
(\omega_0^2-\omega^2+i\gamma\omega)\,\tilde x=\frac{F_0}m .
$$

取模得到$A$。括号里的数，辐角（argument）就是$\delta$。它的虚部是正的，所以$\delta$在$0$和$\pi$之间。$\tilde x$的辐角是$-\delta$，表示落后。

两个解相减，驱动力那一项抵消。所以它们的差满足没有驱动力的方程。
:::

::anchor{id="def-steady-state"}
上面和驱动力同频率的解叫作稳态（steady state）。实际的运动里，除稳态以外，另加的那个没有驱动力时的解叫作暂态（transient）。

读法：暂态是开头那一下留下的痕迹，稳态是痕迹消失以后剩下的样子。

为什么这样定义：暂态大致按$e^{-\lambda t}$变小，$\lambda$是[阻尼振动](lesson:physics.oscillations-waves.damped-oscillations#thm-critical)里说的衰减率。

- :term[欠阻尼]{id="physics.oscillations-waves.underdamped"}（underdamped）和:term[临界阻尼]{id="physics.oscillations-waves.critically-damped"}（critically damped）时，$\lambda$就是$\frac\gamma2$。
- :term[过阻尼]{id="physics.oscillations-waves.overdamped"}（overdamped）时，$\lambda$比$\frac\gamma2$小。

过了几个$\frac1\lambda$，不管开始怎样，都只剩稳态。这时振幅和相位都不再变，振子自己的节奏也不见了。

边界情况：没有阻尼时，暂态不衰减。这时要是又有${\omega=\omega_0}$，上面的$\tilde x$就没有意义。从静止开始，振幅会随时间线性增长，这就是常微分方程里讲的:term[共振]{id="math.ode.resonance"}（resonance）。

稳态有三种情形最容易看清。前两种里，阻尼都不能太大。

- ${\omega\ll\omega_0}$时，${A\approx\frac{F_0}k}$，${\delta\approx0}$。驱动力变得慢，振子跟着它，主要是弹簧在抵住它。
- ${\omega\gg\omega_0}$时，${A\approx\frac{F_0}{m\omega^2}}$，${\delta\approx\pi}$。推得太急，惯性使振子来不及动多远，位移和驱动力反相。
- ${\omega=\omega_0}$时，${A=\frac{F_0}{m\gamma\omega_0}}$，${\delta=\frac\pi2}$。弹簧和惯性正好抵消，只剩阻尼限制振幅。

### 共振与品质因数

::anchor{id="def-resonance"}
阻尼不大时，:term[驱动角频率]{id="physics.oscillations-waves.angular-frequency"}接近:term[固有角频率]{id="physics.oscillations-waves.natural-angular-frequency"}（natural angular frequency），稳态的:term[振幅]{id="physics.oscillations-waves.amplitude"}就变得很大，这种现象叫作:term[共振]{id="physics.oscillations-waves.resonance"}（resonance）。${Q=\frac{\omega_0}\gamma}$叫作振子的:term[品质因数]{id="physics.oscillations-waves.quality-factor"}（quality factor）。

读法：推的节奏合上振子自己的节奏，不大的力也能让它振得很厉害。阻尼越弱，$Q$越大。

为什么这样定义$Q$：由${k=m\omega_0^2}$，${\omega=\omega_0}$时的振幅可以写成

$$
\frac{F_0}{m\gamma\omega_0}=Q\,\frac{F_0}k .
$$

同样大小的力，静静地压着，振子只挪动$\frac{F_0}k$。合着节奏来回推，就放大到它的$Q$倍。

定义里只说「接近」，是因为峰的位置要看量的是什么。位移的振幅，峰在$\sqrt{\omega_0^2-\gamma^2/2}$，比$\omega_0$略低（第 6 题）。速度的振幅$\omega A$，正好在$\omega_0$处最大。阻尼弱时，两个峰几乎重合，都叫共振。

边界情况：阻尼很大时，位移的振幅会怎样，也见第 6 题。

现在看开头的桥。人走路时，踩在桥上的力忽大忽小，起伏大约是体重的三四成。步子整齐，各人的起伏同时到，合成一个大的驱动力。

把桥粗略地当作一个振子，取${Q=50}$。步子正好合上桥自己的节奏时，这些起伏就放大到 50 倍。桥面的振幅，会是全体士兵站着不动时压出的下沉的十几到二十倍。

步子乱了，各人的起伏有先有后，大多互相抵消。步子整齐而节奏偏开一成，放大的倍数也只剩 5 左右。人没有变重，变的是力来的节奏。不过那座桥本身也有毛病，断掉的那根螺栓原来就不结实。

::anchor{id="thm-power"}
定理：设$F_0$取定，${\gamma>0}$。稳态时驱动力的平均功率是${\bar P=\frac{F_0^2}{2m}\cdot\frac{\gamma\omega^2}{(\omega_0^2-\omega^2)^2+\gamma^2\omega^2}}$，在${\omega=\omega_0}$处最大，是$\frac{F_0^2}{2m\gamma}$。$\bar P$降到最大值一半的两个角频率之差恰好是${\Delta\omega=\gamma}$，所以${Q=\frac{\omega_0}{\Delta\omega}}$。

读法：合着振子自己的节奏推，送进去的能量最多。峰有多宽，由阻尼定。量出峰的位置和宽度，相除就是$Q$。

:::proof
**证明思路**：速度是${\dot x=-\omega A\sin(\omega t-\delta)}$，驱动力的功率是$F_0\cos\omega t$乘它。积化和差：

$$
\cos\omega t\sin(\omega t-\delta)=\frac12\bigl[\sin(2\omega t-\delta)-\sin\delta\bigr] .
$$

第一项在一个:term[周期]{id="physics.oscillations-waves.period"}（period）里平均为零，所以

$$
\bar P=\frac12F_0\omega A\sin\delta,\qquad \sin\delta=\frac{\gamma\omega}{\sqrt{(\omega_0^2-\omega^2)^2+\gamma^2\omega^2}} .
$$

代入$A$，就是定理里的式子。把它的分子、分母同除以$\omega^2$：

$$
\bar P=\frac{F_0^2}{2m}\cdot\frac\gamma{\frac{(\omega_0^2-\omega^2)^2}{\omega^2}+\gamma^2} .
$$

只有分母里的第一项随$\omega$变，它为零时$\bar P$最大。降到一半，就是它等于$\gamma^2$，也就是${\omega^2\pm\gamma\omega-\omega_0^2=0}$。两个方程的正根是

$$
\omega=\sqrt{\omega_0^2+\frac{\gamma^2}4}\mp\frac\gamma2 ,
$$

相差$\gamma$。
:::

别的量都取定，只减小阻尼，$Q$就变大，共振峰越来越高、越来越窄。偏离$\omega_0$比$\frac{\omega_0}Q$大得多时，响应就比共振时小得多。收音机选台靠的就是这样的窄峰。许多电台同时传来，电路只对其中一个响应得厉害，见[交流电路与阻抗](lesson:physics.electromagnetism.ac-circuits)。

## 几何图像

:::anim{component="function-plot"}
range: { x: [0, 2.5], y: [0, 6] }
functions:
  - expr: "1 / sqrt((1 - x^2)^2 + x^2/Q^2)"
    label: |
      稳态振幅和静态位移之比$\frac{A}{F_0/k}$
  - expr: "atan2(x/Q, 1 - x^2)"
    label: |
      位移落后驱动力的相位$\delta$（弧度）
points:
  - { x: "sqrt(1 - 1/(2*Q^2))", y: "Q / sqrt(1 - 1/(4*Q^2))" }
sliders:
  - name: Q
    min: 0.5
    max: 5
    step: 0.1
    default: 2
    label: |
      品质因数$Q$
:::

横轴是$\frac\omega{\omega_0}$（图上写作$x$）。蓝线是稳态:term[振幅]{id="physics.oscillations-waves.amplitude"}和静态位移$\frac{F_0}k$之比，圆点是它的峰。橙线是位移落后驱动力的:term[相位]{id="physics.oscillations-waves.phase"}$\delta$。

- 拖大$Q$：峰变高、变尖，向${\omega=\omega_0}$靠拢。相位在$\omega_0$附近很快地从接近$0$变到接近$\pi$。
- 不管$Q$多大，${\omega=\omega_0}$处的相位都是$\frac\pi2$。
- 把$Q$拖到最小，看圆点到哪里去了。道理见第 6 题。

## 例题

### 例 1　稳态的振幅和相位

质量$0.20\,\mathrm{kg}$的物块连在劲度系数（spring constant）$80\,\mathrm{N/m}$的弹簧上，阻尼系数是$0.80\,\mathrm{kg/s}$。它受驱动力$0.40\cos\omega t$（单位$\mathrm N$）。:term[驱动角频率]{id="physics.oscillations-waves.angular-frequency"}分别是$15\,\mathrm{rad/s}$和$20\,\mathrm{rad/s}$时，稳态的:term[振幅]{id="physics.oscillations-waves.amplitude"}是多少？位移落后驱动力的:term[相位]{id="physics.oscillations-waves.phase"}是多少？

**为什么想到这么做**：先算$\omega_0$、$\gamma$和$\frac{F_0}m$，再代进稳态的振幅和相位的式子。

**推导**：先算振子自己的几个数。

$$
\omega_0=\sqrt{\frac{80}{0.20}}=20\,\mathrm{rad/s},\qquad \gamma=\frac{0.80}{0.20}=4.0\,\mathrm{s^{-1}},\qquad \frac{F_0}m=2.0\,\mathrm{m/s^2} .
$$

${\omega=15\,\mathrm{rad/s}}$时，${\omega_0^2-\omega^2=175\,\mathrm{s^{-2}}}$，${\gamma\omega=60\,\mathrm{s^{-2}}}$：

$$
A=\frac{2.0}{\sqrt{175^2+60^2}}\,\mathrm m=\frac{2.0}{185}\,\mathrm m\approx1.08\,\mathrm{cm},\qquad \delta=\arctan\frac{60}{175}\approx0.330 .
$$

${\omega=20\,\mathrm{rad/s}}$时，正好是$\omega_0$：

$$
A=\frac{2.0}{4.0\times20}\,\mathrm m=2.5\,\mathrm{cm},\qquad \delta=\frac\pi2 .
$$

静态位移是${\frac{F_0}k=0.50\,\mathrm{cm}}$，而${Q=5}$，放大的倍数正是$Q$。驱动角频率低了四分之一，振幅就只剩:term[共振]{id="physics.oscillations-waves.resonance"}时的四成多。

### 例 2　由共振曲线求品质因数

工程师用激振器（shaker）推一块金属支架，力的大小不变，慢慢改变:term[频率]{id="physics.oscillations-waves.frequency"}。测得支架吸收的平均功率在$100.0\,\mathrm{Hz}$处最大，在$99.0\,\mathrm{Hz}$和$101.0\,\mathrm{Hz}$处降到最大值的一半。

把支架看成一个振子，求它的:term[品质因数]{id="physics.oscillations-waves.quality-factor"}。撤去驱动力后，自由振动的:term[振幅]{id="physics.oscillations-waves.amplitude"}过多久降为原来的$\frac1e$？

**为什么想到这么做**：半功率的两个:term[角频率]{id="physics.oscillations-waves.angular-frequency"}（angular frequency）之差就是$\gamma$，它和$\omega_0$一起给出$Q$。自由振动的振幅按$e^{-\gamma t/2}$衰减，也只要知道$\gamma$。

**推导**：角频率之比就是频率之比，

$$
Q=\frac{\omega_0}{\Delta\omega}=\frac{f_0}{\Delta f}=\frac{100.0}{2.0}=50 .
$$

再由${\gamma=\Delta\omega=2\pi\times2.0\,\mathrm{s^{-1}}\approx12.6\,\mathrm{s^{-1}}}$，振幅降为$\frac1e$要

$$
\frac2\gamma\approx0.16\,\mathrm s ,
$$

大约是振动 16 次的时间。

质量和阻尼都没有量过。峰有多窄，就说明停手以后它还会振多久。

## 常见误区

- 「:term[共振]{id="physics.oscillations-waves.resonance"}时:term[振幅]{id="physics.oscillations-waves.amplitude"}无限大。」有阻尼时，${\omega=\omega_0}$处的振幅是有限的$Q\frac{F_0}k$。完全没有阻尼，:term[驱动角频率]{id="physics.oscillations-waves.angular-frequency"}又正好等于:term[固有角频率]{id="physics.oscillations-waves.natural-angular-frequency"}，振幅才随时间一直增长。
- 「驱动角频率等于固有角频率时，位移振幅最大。」位移振幅的峰略低于$\omega_0$。正好在$\omega_0$处最大的，是速度的振幅和驱动力的平均功率。
