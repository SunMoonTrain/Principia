---
id: physics.oscillations-waves.superposition-beats
title: |
  振动的叠加与拍
goal: |
  会求两个频率相近的振动叠加后的拍频，并画出两个互相垂直的振动合成的李萨如图形。
prerequisites: [physics.oscillations-waves.phasors, math.calculus.parametric-curves]
minutes: 37
summary: |
  频率相近的振动叠加出拍频$|f_1-f_2|$；垂直振动合成李萨如图形。
status: reviewed
---

## 这一节要回答的问题

钢琴的一个琴键，常常带着两三根弦，要调得一样高。设一根弦每秒振动 440 次，另一根每秒 440.2 次。先后各弹一次，再好的耳朵也听不出谁高谁低。

调音师却把两根一起弹。就差这么一点，他一听就知道没有调准。分开听不出的差别，合在一起怎么就听出来了？

## 讲解

### 同方向、频率相近的振动：拍

两根弦的声音到了耳边，两个振动叠加，位移相加。先看:term[振幅]{id="physics.oscillations-waves.amplitude"}（amplitude）一样大的两个：${x_1=A\cos\omega_1t}$，${x_2=A\cos\omega_2t}$。用和差化积，

$$
x_1+x_2=2A\cos\frac{(\omega_1-\omega_2)t}2\cos\frac{(\omega_1+\omega_2)t}2.
$$

$\omega_1$、$\omega_2$很接近时，两个余弦一慢一快：

- 第二个变得快。合振动以:term[角频率]{id="physics.oscillations-waves.angular-frequency"}（angular frequency）$\frac{\omega_1+\omega_2}2$快速地来回。
- 第一个变得慢。它把合振动的振幅变成$2A\Bigl|\cos\frac{(\omega_1-\omega_2)t}2\Bigr|$，慢慢地时大时小。

::anchor{id="def-beats"}
两个同方向、:term[频率]{id="physics.oscillations-waves.frequency"}（frequency）相近而不相等的振动叠加，合振动的振幅周期性地时大时小，这种现象叫作:term[拍]{id="physics.oscillations-waves.beats"}（beats）。单位时间里一强一弱的次数，叫作:term[拍频]{id="physics.oscillations-waves.beat-frequency"}（beat frequency），它等于$|f_1-f_2|$。

读法：两个音差几赫兹，合起来每秒就强弱几次。

为什么是$|f_1-f_2|$，不是它的一半：$\cos\frac{(\omega_1-\omega_2)t}2$的频率确实是$\frac{|f_1-f_2|}2$。可是耳朵只管响不响，不管这个余弦是正是负。它的一个:term[周期]{id="physics.oscillations-waves.period"}（period）里，绝对值大两次，声音就响两次。

边界情况有两种：

- ${f_1=f_2}$时，振幅不随时间变，没有拍。
- $|f_1-f_2|$大到十几赫兹以上，耳朵就跟不上强弱的变化。听到的是一种粗糙的声音，差得再多，就是两个音。

现在看开头的两根弦。频率差是$0.2\,\mathrm{Hz}$，一起弹，声音每 5 秒强弱一次。耳朵分不出这么小的音高差别，5 秒一次的忽强忽弱却听得清。调音师拧动一根弦，让强弱越来越慢，慢到听不出，两根弦就一样高了。

::anchor{id="thm-beats"}
定理：${A_1>0}$，${A_2>0}$，${f_1\ne f_2}$。两个同方向的振动${x_1=A_1\cos(\omega_1t+\varphi_1)}$和${x_2=A_2\cos(\omega_2t+\varphi_2)}$叠加，两个:term[旋转矢量]{id="physics.oscillations-waves.phasor"}（phasor）的合成矢量的长度$A(t)$满足${A(t)^2=A_1^2+A_2^2+2A_1A_2\cos\bigl((\omega_2-\omega_1)t+\varphi_2-\varphi_1\bigr)}$，它在$A_1+A_2$和$|A_1-A_2|$之间以频率$|f_1-f_2|$变化。

读法：两支箭头转得一快一慢。快的追上慢的，两支同向，最响。差半圈时两支反向，最弱。每秒追上几次，就强弱几次。

:::proof
**证明思路**：两个旋转矢量的夹角是$(\omega_2-\omega_1)t+\varphi_2-\varphi_1$，随时间均匀地变。每一刻都用[复数表示与旋转矢量](lesson:physics.oscillations-waves.phasors#thm-phasor-sum)里两个矢量合成的余弦定理，就得到$A(t)^2$。夹角每变$2\pi$，合成矢量的长度重复一次。
:::

两个频率相近时，$A(t)$变得比振动慢得多，它就是合振动的振幅。两个振幅不等时，最弱的一刻也不是零。

### 互相垂直的振动

听:term[拍]{id="physics.oscillations-waves.beats"}要用耳朵。十九世纪五十年代，李萨如（Jules Antoine Lissajous）想了一个用眼睛看的办法。他在两个音叉上各装一面小镜子，让一束光先后在两面镜子上反射，再投到幕上。一个音叉让光点左右动，另一个让它上下动，光点就画出一个图形。

光点的坐标是

$$
x=A\cos\omega_1t,\qquad y=B\cos(\omega_2t+\varphi) .
$$

这是一条曲线的参数方程（parametric equations），见[参数曲线](lesson:math.calculus.parametric-curves#def-parametric-equations)。先看两个方向振得一样快的情形。

::anchor{id="thm-perpendicular"}
定理：设${x=A\cos\omega t}$，${y=B\cos(\omega t+\varphi)}$，$A$、$B$、$\omega$都是正数，${-\pi<\varphi\le\pi}$，$x$轴向右，$y$轴向上。轨迹满足${\frac{x^2}{A^2}+\frac{y^2}{B^2}-\frac{2xy}{AB}\cos\varphi=\sin^2\varphi}$。${\varphi=0}$或$\pi$时，它是一条过原点的线段，其他情形是一个椭圆（圆也算）。${0<\varphi<\pi}$时，点沿顺时针方向走，${-\pi<\varphi<0}$时沿逆时针方向走。

读法：两个方向步调一致或正好相反，点就沿一条斜线来回走。步调错开，斜线就张开成椭圆。往哪边转，看哪个方向的振动走在前面。

:::proof
**证明思路**：由$x$的式子得${\cos\omega t=\frac xA}$。把$y$的式子用和角公式展开，$\sin\omega t$也能用两个坐标写出来。两者的平方和是 1，$t$就消去了。

转向只要看一刻：${t=0}$时，点在最右边，看它往上走还是往下走。完整的推导见第 5 题。
:::

::anchor{id="def-lissajous"}
${x=A\cos\omega_1t}$、${y=B\cos(\omega_2t+\varphi)}$（$A$、$B$、$\omega_1$、$\omega_2$都是正数）画出的轨迹叫作:term[李萨如图形]{id="physics.oscillations-waves.lissajous-figure"}（Lissajous figure）。

读法：横着一个节奏，竖着一个节奏，一个点同时听两边的，走出来的路就是它。

为什么这样定义：$A$、$B$只管图形多宽多高。它的样子由:term[频率]{id="physics.oscillations-waves.frequency"}比$\frac{\omega_1}{\omega_2}$和$\varphi$决定，所以看图就能读出频率比。分两种情形：

- 频率比是有理数，写成最简分数$\frac pq$。过了时间$\frac{2\pi q}{\omega_2}$，点回到出发点，速度也和出发时一样，此后一直重复同一条路。
- 频率比是无理数。点永远不会这样重复（第 6 题）。它越画越密，$2A\times2B$的矩形里，每一处的近旁迟早都会经过。越画越密是定理，这里不证。

边界情况：频率相等时，就是上面的椭圆或线段。

读频率比，靠数切点。看重复一次的时间里，点碰到方框的边几次：

- 每振动一次，$x$到一回最大值，点就碰一次右边。
- 每振动一次，$y$到一回最大值，点就碰一次上边。

所以$f_x$与$f_y$之比，等于图形和右边的切点数与和上边的切点数之比。曲线要是正好伸进方框的角里，点会沿原路折回，就不能这样数，换一个$\varphi$再看。

## 几何图像

:::anim{component="function-plot"}
range: { x: [0, 3], y: [-2.3, 2.3] }
functions:
  - expr: "cos(2*pi*10*x) + cos(2*pi*(10 + d)*x)"
    label: |
      两个振动之和
  - expr: "2*abs(cos(pi*d*x))"
    label: |
      合振动的振幅
sliders:
  - name: d
    min: 0.2
    max: 3
    step: 0.1
    default: 1
    label: |
      频率差$f_2-f_1$（Hz）
:::

横轴是时间（秒，图上写作$x$）。两个振动的:term[振幅]{id="physics.oscillations-waves.amplitude"}相等，:term[频率]{id="physics.oscillations-waves.frequency"}是$10\,\mathrm{Hz}$和$10\,\mathrm{Hz}+(f_2-f_1)$。

橙线是合振动的振幅。拖动频率差，每秒变大变小的次数正好等于它。频率差越小，:term[拍]{id="physics.oscillations-waves.beats"}越慢。

![四幅李萨如图形，x 和 y 的振幅相同。第一幅频率比 1 比 1、φ=0，是一条斜线段；第二幅 1 比 1、φ=π/2，是一个圆，箭头表示点沿顺时针方向走；第三幅 1 比 2，像横放的 8 字，和上边相切两次、和右边相切一次；第四幅 2 比 3，和右边相切两次、和上边相切三次](lissajous.svg)

四幅图都画在$2A\times2B$的方框里，这里${A=B}$。标的比是$f_x:f_y$。后两幅可以数一数切点：

- $1:2$的图，和右边相切 1 次，和上边相切 2 次。
- $2:3$的图，和右边相切 2 次，和上边相切 3 次。

## 例题

### 例 1　两个音叉

:term[频率]{id="physics.oscillations-waves.frequency"}$440\,\mathrm{Hz}$的音叉和另一个音叉同时敲响，听到每秒 3 次强弱变化。给第二个音叉的叉臂粘上一小块橡皮泥，它的频率略微降低，这时强弱变化变慢了。第二个音叉原来的频率是多少？

**为什么想到这么做**：:term[拍频]{id="physics.oscillations-waves.beat-frequency"}只告诉我们$|f_1-f_2|$，不告诉我们谁高谁低。让一个频率往已知的方向变，看拍频变大还是变小，就能定下来。

**推导**：拍频是$3\,\mathrm{Hz}$，所以第二个音叉是$443\,\mathrm{Hz}$或$437\,\mathrm{Hz}$。粘上橡皮泥，它的频率降低。

- 原来是$437\,\mathrm{Hz}$的话，会离$440\,\mathrm{Hz}$更远，:term[拍]{id="physics.oscillations-waves.beats"}变快，和听到的不符。
- 原来是$443\,\mathrm{Hz}$的话，会先靠近$440\,\mathrm{Hz}$，拍变慢，和听到的相符。

所以它原来是$443\,\mathrm{Hz}$。

只听一次，定不出谁高谁低。动一动其中一个，再听一次就知道了。

### 例 2　频率比 1:2 的图形

示波器的水平方向接${x=A\cos\omega t}$，竖直方向接${y=A\cos\bigl(2\omega t+\frac\pi2\bigr)}$。屏上的轨迹是什么形状？

**为什么想到这么做**：要看出形状，就把$t$消去。用二倍角公式，$y$能写成$\omega t$的正弦乘余弦。这个余弦就是$\frac xA$。

**推导**：先化简$y$，

$$
y=-A\sin2\omega t=-2A\sin\omega t\cos\omega t .
$$

两边平方，再用$x$表示$\cos\omega t$和$\sin^2\omega t$：

$$
y^2=4x^2\Bigl(1-\frac{x^2}{A^2}\Bigr) .
$$

- ${x=0}$时${y=0}$。一个:term[周期]{id="physics.oscillations-waves.period"}里$x$两次为零，所以曲线两次经过原点，左右各有一个圈，像横放的 8 字。
- ${x=\pm A}$时${y=0}$，曲线和左边、右边各相切一次。
- ${x=\pm\frac A{\sqrt2}}$时${y=\pm A}$，曲线和上边、下边各相切两次。

和右边、上边的切点数之比是$1:2$，正是$f_x:f_y$。不用知道信号各是多少赫兹，看图就知道，竖直方向的:term[频率]{id="physics.oscillations-waves.frequency"}是水平方向的 2 倍。

## 常见误区

- 「出现:term[拍]{id="physics.oscillations-waves.beats"}时，合振动的:term[频率]{id="physics.oscillations-waves.frequency"}是$|f_1-f_2|$。」$|f_1-f_2|$只是:term[振幅]{id="physics.oscillations-waves.amplitude"}强弱变化的频率。两个振幅相等时，合振动以平均频率$\frac{f_1+f_2}2$来回，比它快得多。
- 「两个互相垂直、振幅和频率都相同的振动，合成的轨迹是圆。」还要看两个方向的步调差多少。${\varphi=\pm\frac\pi2}$时才是圆。${\varphi=0}$时，它只是一条斜线段。
