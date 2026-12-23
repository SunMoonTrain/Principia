---
id: physics.oscillations-waves.damped-oscillations
title: |
  阻尼振动
goal: |
  会区分欠阻尼、临界阻尼和过阻尼，并求振幅衰减的快慢。
prerequisites: [physics.oscillations-waves.simple-harmonic-motion, math.ode.constant-coefficients, physics.newtonian-mechanics.drag]
minutes: 35
summary: |
  欠阻尼时振幅按$e^{-\gamma t/2}$衰减；$\gamma=2\omega_0$是临界阻尼。
status: reviewed
---

## 这一节要回答的问题

老式的电表靠指针读数。电路一接通，指针甩过去，来回晃，要等一会儿才看得清。做表的人可以给指针加一点阻力（drag），它晃得少了，停得也快了。

那就多加一些？加过了头，指针倒是不晃了，却慢吞吞地爬，好半天才爬到该停的地方。阻力加到多大，停得最快？

## 讲解

### 阻尼力与阻尼振动

把弹簧振子泡在油里。它除了受弹簧的力，还受油的阻力。物体小、运动慢、流体又黏稠时，阻力近似和速度成正比，是线性阻力（linear drag，见[与速度有关的阻力](lesson:physics.newtonian-mechanics.drag#def-drag)）。沿$x$轴，它写成$-b\dot x$。

::anchor{id="def-damped-oscillation"}
质量为$m$的振子，除了:term[线性回复力]{id="physics.oscillations-waves.restoring-force"}（restoring force）$-kx$，还受和速度成正比、方向相反的力$-b\dot x$（${b>0}$）。这个力叫作:term[阻尼力]{id="physics.oscillations-waves.damping-force"}（damping force），$b$叫作阻尼系数，这时的运动叫作:term[阻尼振动]{id="physics.oscillations-waves.damped-oscillation"}（damped oscillation）。记${\gamma=\frac bm}$，运动方程是${\ddot x+\gamma\dot x+\omega_0^2x=0}$。其中${\omega_0=\sqrt{k/m}}$是没有阻尼时的:term[角频率]{id="physics.oscillations-waves.angular-frequency"}（angular frequency），叫作振子的:term[固有角频率]{id="physics.oscillations-waves.natural-angular-frequency"}（natural angular frequency）。

读法：弹簧把振子往平衡位置拉，阻尼力拦着它动。动得越快，拦得越狠，停住就不拦。

为什么这样定义：阻尼力总和速度反向，功率是$-b\dot x^2$，不会是正的。它不断消耗机械能（mechanical energy），振动因此衰减。「阻尼」就是阻碍振动的意思。

方程除以$m$以后，只剩$\gamma$和$\omega_0$两个参数。它们的单位都是$\mathrm{s^{-1}}$，可以直接比较。

边界情况有三种：

- ${b=0}$就是:term[简谐运动]{id="physics.oscillations-waves.simple-harmonic-motion"}（simple harmonic motion）。
- 阻尼很大时，振子其实不来回振动，见下面的三种情形。习惯上也算阻尼振动。
- 大一些的东西在空气里晃，阻力更接近和速度的平方成正比，是平方阻力（quadratic drag）。它不满足这个方程，见第 8 题。

### 三种情形

::anchor{id="def-damping-cases"}
${\gamma<2\omega_0}$时，振子在平衡位置两边来回振动，:term[振幅]{id="physics.oscillations-waves.amplitude"}（amplitude）越来越小，叫作:term[欠阻尼]{id="physics.oscillations-waves.underdamped"}（underdamped）。${\gamma=2\omega_0}$时叫作:term[临界阻尼]{id="physics.oscillations-waves.critically-damped"}（critically damped）。${\gamma>2\omega_0}$时叫作:term[过阻尼]{id="physics.oscillations-waves.overdamped"}（overdamped）。临界阻尼和过阻尼时，振子不再来回振动，而是回到平衡位置，途中至多越过平衡位置一次。

读法：欠阻尼是晃着停下，过阻尼是慢慢爬回去，临界阻尼正好在分界上。

为什么这样定义：特征方程（characteristic equation）和它的根是

$$
r^2+\gamma r+\omega_0^2=0,\qquad r=-\frac\gamma2\pm\sqrt{\frac{\gamma^2}4-\omega_0^2} .
$$

分界${\gamma=2\omega_0}$就是判别式为零，也就是${b=2\sqrt{mk}}$。[常系数齐次线性方程](lesson:math.ode.constant-coefficients#def-damping-cases)里写的是${c^2=4mk}$，那里的$c$就是这里的$b$。

用$\gamma$和$\omega_0$来分，比的是两种快慢：阻尼让运动衰减有多快，:term[回复力]{id="physics.oscillations-waves.restoring-force"}让它振动有多快。

边界情况：$\gamma$略小于$2\omega_0$时仍是欠阻尼，可是振幅衰减得很快。越过平衡位置后，只剩一点点摆动，看上去和临界阻尼差不多。

::anchor{id="thm-underdamped"}
定理：欠阻尼时，只要振子不是一直静止，就有${x=A_0e^{-\gamma t/2}\cos(\omega_{\mathrm d}t+\varphi)}$，${\omega_{\mathrm d}=\sqrt{\omega_0^2-\frac{\gamma^2}4}}$，${A_0>0}$和$\varphi$由初位置和初速度定。振幅$A_0e^{-\gamma t/2}$每过$\frac2\gamma$变为原来的$\frac1e$。阻尼弱（${\gamma\ll\omega_0}$）时，机械能近似按$e^{-\gamma t}$衰减。

:::proof
**证明思路**：特征根是${-\frac\gamma2\pm i\omega_{\mathrm d}}$。由[常系数齐次线性方程](lesson:math.ode.constant-coefficients#thm-constant-coefficients)，

$$
x=e^{-\gamma t/2}(C_1\cos\omega_{\mathrm d}t+C_2\sin\omega_{\mathrm d}t) .
$$

括号里的两项，像[简谐运动](lesson:physics.oscillations-waves.simple-harmonic-motion#thm-initial-conditions)里那样合成一个余弦。

阻尼弱时，一个来回里振幅几乎不变。振到最远处时速度为零，机械能就是那时的弹性势能（elastic potential energy），近似是

$$
\frac12k\bigl(A_0e^{-\gamma t/2}\bigr)^2=\frac12kA_0^2\,e^{-\gamma t} .
$$
:::

读法：欠阻尼就是一条余弦，装在越收越窄的外壳里。每过同样长的时间，振幅就乘上同一个小于 1 的倍数。

$\omega_{\mathrm d}$比$\omega_0$小，阻尼让振动变慢。阻尼弱时，两者只差$\gamma^2$的量级。相邻两次同向经过平衡位置，相隔$\frac{2\pi}{\omega_{\mathrm d}}$。它还能不能叫:term[周期]{id="physics.oscillations-waves.period"}（period），见第 7 题。

::anchor{id="thm-critical"}
定理：临界阻尼时${x=(C_1+C_2t)e^{-\omega_0t}}$。过阻尼时${x=C_1e^{-\lambda_1t}+C_2e^{-\lambda_2t}}$，${\lambda_{1,2}=\frac\gamma2\mp\sqrt{\frac{\gamma^2}4-\omega_0^2}}$。一般来说，长时间后，偏离大致按$e^{-\lambda t}$变小，衰减率$\lambda$在欠阻尼时是$\frac\gamma2$，过阻尼时是较小的$\lambda_1$。$\omega_0$取定时，$\lambda$在临界阻尼时最大，等于$\omega_0$。

:::proof
**证明思路**：两个解来自[常系数齐次线性方程](lesson:math.ode.constant-coefficients#thm-constant-coefficients)里重根和两个负实根的情形。

再拿衰减率和$\omega_0$比：

- 欠阻尼时，${\frac\gamma2<\omega_0}$。
- 过阻尼时，${\lambda_1\lambda_2=\omega_0^2}$，而${\lambda_1<\lambda_2}$，所以${\lambda_1<\omega_0}$。

过阻尼时，$\gamma$越大，$\lambda_2$越大，${\lambda_1=\frac{\omega_0^2}{\lambda_2}}$就越小。
:::

读法：阻尼从零加起，停得越来越快。加过了临界值，就掉过头来，越加越慢。

开头的指针也照这样停。把它离最后读数的偏离当作$x$，它近似满足同样的方程。阻力加到临界阻尼，也就是${\gamma=2\omega_0}$，偏离就缩得最快。

这里的「最快」，比的是长时间以后。只求差不多停稳，阻尼比临界值略小反而更快。拿都从静止放开的来比，${\gamma=1.4\omega_0}$时指针冲过头不到$5\%$。偏离缩到开始时的$5\%$以内，用的时间约是临界阻尼的六成。

真的指针表，阻尼往往就取得比临界值小一点。

边界情况：过阻尼时，初速度恰好使${C_1=0}$，就只剩$e^{-\lambda_2t}$这一项，偏离缩得比临界阻尼还快。这要推得刚刚好，一般碰不上。所以定理里说「一般来说」。

## 几何图像

:::anim{component="function-plot"}
range: { x: [0, 20], y: [-1, 1.3] }
functions:
  - expr: "exp(-g*x/2) * (cos(sqrt(1 - g^2/4)*x) + g/(2*sqrt(1 - g^2/4)) * sin(sqrt(1 - g^2/4)*x))"
    label: |
      欠阻尼的位移
  - expr: "exp(-g*x/2) / sqrt(1 - g^2/4)"
    label: |
      欠阻尼的振幅$A_0e^{-\gamma t/2}$
  - expr: "(1 + x) * exp(-x)"
    label: |
      临界阻尼（$\gamma=2\omega_0$）
  - expr: "((2 + sqrt(3)) * exp(-(2 - sqrt(3))*x) - (2 - sqrt(3)) * exp(-(2 + sqrt(3))*x)) / (2*sqrt(3))"
    label: |
      过阻尼（$\gamma=4\omega_0$）
sliders:
  - name: g
    min: 0.05
    max: 1.2
    step: 0.05
    default: 0.2
    label: |
      欠阻尼的$\gamma$（以$\omega_0$为单位）
:::

横轴是时间（图上写作$x$），以$\frac1{\omega_0}$为单位，纵轴是位移。三种情形都从位移$1$处由静止放开。

- 蓝线是:term[欠阻尼]{id="physics.oscillations-waves.underdamped"}的位移，橙线是它的:term[振幅]{id="physics.oscillations-waves.amplitude"}。拖大$\gamma$，蓝线衰减得更快，振动也更慢。
- 绿线是:term[临界阻尼]{id="physics.oscillations-waves.critically-damped"}，紫线是:term[过阻尼]{id="physics.oscillations-waves.overdamped"}。两条都不来回振动，绿线贴近横轴快得多。

## 例题

### 例 1　由振幅的衰减求 γ

质量$0.20\,\mathrm{kg}$的物块连在劲度系数（spring constant）$20\,\mathrm{N/m}$的弹簧上振动，阻力近似和速度成正比。它的:term[振幅]{id="physics.oscillations-waves.amplitude"}过$5.0\,\mathrm s$减为一半。

求$\gamma$和阻尼系数$b$，判断是哪种阻尼。再求机械能减为一半要多久。

**为什么想到这么做**：:term[欠阻尼]{id="physics.oscillations-waves.underdamped"}时，振幅按$e^{-\gamma t/2}$衰减。振幅之比只和$\gamma$、经过的时间有关，由它能求出$\gamma$。再拿$\gamma$和$2\omega_0$比，判断是哪种情形。

**推导**：由${e^{-\gamma\times5.0/2}=\frac12}$，

$$
\gamma=\frac{2\ln2}{5.0}\,\mathrm{s^{-1}}\approx0.277\,\mathrm{s^{-1}},\qquad b=m\gamma\approx0.0555\,\mathrm{kg/s} .
$$

${\omega_0=\sqrt{\frac{20}{0.20}}=10\,\mathrm{rad/s}}$。$\gamma$远小于$2\omega_0$，是很弱的欠阻尼。这时$\omega_{\mathrm d}$和$\omega_0$相差不到万分之一。

阻尼弱，机械能按$e^{-\gamma t}$衰减，减半要

$$
\frac{\ln2}\gamma=2.5\,\mathrm s .
$$

这是振幅减半所用时间的一半。来回大约 8 次，振幅才减半，机械能这时只剩四分之一。

### 例 2　恰好不来回振动

质量$0.50\,\mathrm{kg}$的物块连在劲度系数$200\,\mathrm{N/m}$的弹簧上，泡在油里。要它恰好不来回振动，阻尼系数$b$应是多少？把它拉开$x_0$，由静止放开，$0.25\,\mathrm s$后还偏离多少？

**为什么想到这么做**：恰好不来回振动，就是:term[临界阻尼]{id="physics.oscillations-waves.critically-damped"}${\gamma=2\omega_0}$。解里的$C_1$、$C_2$由初位置、初速度定。

**推导**：${\omega_0=\sqrt{\frac{200}{0.50}}=20\,\mathrm{rad/s}}$，所以

$$
b=2m\omega_0=2\sqrt{mk}=20\,\mathrm{kg/s} .
$$

位移是${x=(C_1+C_2t)e^{-20t}}$。由${x(0)=x_0}$，得${C_1=x_0}$。由${\dot x(0)=C_2-20C_1=0}$，得${C_2=20x_0}$。于是

$$
x=x_0(1+20t)e^{-20t} .
$$

${t=0.25\,\mathrm s}$时，${x=6e^{-5}x_0\approx0.040x_0}$。

没有油的话，来回一次要$0.31\,\mathrm s$。现在一个来回的工夫还没到，偏离就只剩$4\%$，而且一次也没有越过平衡位置。

## 常见误区

- 「阻尼越大，振子回到平衡位置越快。」超过:term[临界阻尼]{id="physics.oscillations-waves.critically-damped"}以后，一般正相反：$\gamma$越大，$\lambda_1$越小。${\gamma\gg\omega_0}$时，它约为$\frac{\omega_0^2}\gamma$，振子像陷在蜂蜜里，慢慢挪回去。
- 「阻尼只让:term[振幅]{id="physics.oscillations-waves.amplitude"}变小，不改变振动的快慢。」${\omega_{\mathrm d}=\sqrt{\omega_0^2-\gamma^2/4}}$比$\omega_0$小，阻尼越大，振动越慢。只是阻尼弱时，差别是$\gamma^2$的量级，不容易察觉。
- 「振幅减半和机械能减半，用的时间一样。」阻尼弱时，机械能和振幅的平方成正比，衰减率是振幅的两倍。所以它减半的时间只有一半（例 1）。
