---
id: physics.oscillations-waves.membrane-modes
title: |
  鼓面的振动
goal: |
  会求矩形膜的简正模，并说明鼓的泛音为什么不是基频的整数倍。
prerequisites: [physics.oscillations-waves.standing-waves, math.pde.bessel-functions]
minutes: 55
summary: |
  边缘固定的理想矩形膜$\omega=\pi v\sqrt{\frac{n_x^2}{\ell_x^2}+\frac{n_y^2}{\ell_y^2}}$，泛音不全是基频的整数倍。
status: reviewed
---

## 这一节要回答的问题

交响乐团里的定音鼓（timpani）要照乐谱调到指定的音，演奏中途还能踩踏板换音。可是照[圆膜振动与贝塞尔函数](lesson:math.pde.bessel-functions)，理想的圆形鼓面最低几个:term[固有频率]{id="physics.oscillations-waves.natural-frequency"}（natural frequency）之比是 $1:1.59:2.14:2.30$。后面三个都不是:term[基频]{id="physics.oscillations-waves.fundamental-frequency"}（fundamental frequency）的整数倍。换成方形的鼓面会整齐些吗，定音鼓又凭什么奏得出确定的音调（pitch，也叫音高）？

## 讲解

### 矩形膜的简正模

绷在方框上的鼓皮、丝网印刷用的网版，都可以近似成边缘固定在矩形框上的膜（membrane）。膜静止时占 ${0<x<\ell_x}$、${0<y<\ell_y}$，$z(x,y,t)$ 是离开这个平面的位移。照[圆膜振动与贝塞尔函数](lesson:math.pde.bessel-functions#thm-membrane-equation)里的膜的方程，

$$
z_{tt}=v^2\nabla^2z,\qquad v=\sqrt{\frac T\sigma} .
$$

那一节写作 ${u_{tt}=c^2\Delta u}$，这里照振动与波各节的写法换了字母。$\nabla^2$ 就是那里的拉普拉斯算子（Laplacian）$\Delta$。方程成立的条件写在下面的定理里。

$T$ 是单位长度的张力：在膜上任取一条线，两边互相拉的力除以线长。它的单位是 $\mathrm{N/m}$，和弦的张力不同，弦的张力是一个力，单位是 $\mathrm N$。$\sigma$ 是面密度（surface density），即单位面积的质量，单位是 $\mathrm{kg/m^2}$。两者相除再开方，$v$ 的单位仍是 $\mathrm{m/s}$，它是膜上的:term[波速]{id="physics.oscillations-waves.wave-speed"}（wave speed）。

照[耦合振子与简正模](lesson:physics.oscillations-waves.normal-modes#def-normal-mode)，:term[简正模]{id="physics.oscillations-waves.normal-mode"}（normal mode）里各部分都以同一个 $\cos(\omega t+\varphi)$ 振动。各部分只是振得大小不同，方向可能相反。对膜来说，就是 ${z=W(x,y)\cos(\omega t+\varphi)}$，$W$ 不恒为零。代进方程，得 ${\nabla^2W=-\frac{\omega^2}{v^2}W}$，边缘上 ${W=0}$，再设 ${W=X(x)Y(y)}$。

::anchor{id="thm-rectangle-modes"}
定理：膜满足[膜的方程](lesson:math.pde.bessel-functions#thm-membrane-equation)那条定理的条件（均匀，单位长度的张力处处、沿各个方向都一样，斜率很小，不计重力、空气和膜的硬度，位移的二阶偏导数连续），边缘固定在 ${0\le x\le\ell_x}$、${0\le y\le\ell_y}$ 这个矩形的边上。形如 $X(x)Y(y)\cos(\omega t+\varphi)$、不恒为零的解只有 ${z=A\sin\frac{n_x\pi x}{\ell_x}\sin\frac{n_y\pi y}{\ell_y}\cos(\omega t+\varphi)}$（${A\ne0}$，$n_x$、$n_y$ 是正整数），其中 ${\omega=\pi v\sqrt{\frac{n_x^2}{\ell_x^2}+\frac{n_y^2}{\ell_y^2}}}$。它叫作 $(n_x,n_y)$ 模，第一个数沿 $x$ 方向。

读法：沿 $x$ 方向、沿 $y$ 方向看，各是一段两端固定的弦上的:term[驻波]{id="physics.oscillations-waves.standing-wave"}（standing wave）。两个方向的:term[波数]{id="physics.oscillations-waves.wave-number"}（wave number）照勾股定理合成 $\frac\omega v$，就像两条直角边合成斜边。

:::proof
**证明思路**：把 $X(x)Y(y)\cos(\omega t+\varphi)$ 代进方程，再除以 $v^2XY\cos(\omega t+\varphi)$（在它不为零的地方），得

$$
\frac{X''}X+\frac{Y''}Y=-\frac{\omega^2}{v^2} .
$$

固定 $y$、只改变 $x$，左边第二项不动，第一项只能是常数，记作 $-\mu$。同理第二项也是常数，记作 $-\nu$。几个空间变量这样逐个分离，正是[分离变量法](lesson:math.pde.separation-of-variables#def-separation-of-variables)（separation of variables）里说的做法。

左右两条边固定，而 $Y$ 不恒为零，所以 ${X(0)=X(\ell_x)=0}$。这是两端为零的[特征值](lesson:math.pde.separation-of-variables#def-eigen)（eigenvalue）问题，照那里，${\mu=\bigl(\frac{n_x\pi}{\ell_x}\bigr)^2}$，$X$ 是 $\sin\frac{n_x\pi x}{\ell_x}$ 的非零倍数。$Y$ 同理，${\nu=\bigl(\frac{n_y\pi}{\ell_y}\bigr)^2}$。两个常数相加等于 $\frac{\omega^2}{v^2}$，由此得到定理里的 $\omega$。

反过来，这样的乘积代回去，方程和边缘的条件都满足。
:::

$(n_x,n_y)$ 模在 ${\sin\frac{n_x\pi x}{\ell_x}=0}$ 或 ${\sin\frac{n_y\pi y}{\ell_y}=0}$ 的地方始终不动，这些点组成[节线](lesson:math.pde.bessel-functions#def-nodal-line)（nodal line）。除了边缘，里面有 $n_x-1$ 条竖的、$n_y-1$ 条横的节线，等间隔地排开。它们把膜分成 $n_xn_y$ 块，相邻两块一上一下（几何图像的第一张图）。边界情况：$(1,1)$ 模里面没有节线，只有边缘不动，和圆膜的 $(0,1)$ 模一样。

### 同频的模

正方形膜上，把 $x$、$y$ 两个方向对调，$\omega$ 的式子不变。所以 $(n_x,n_y)$ 模和 $(n_y,n_x)$ 模的:term[频率]{id="physics.oscillations-waves.frequency"}（frequency）相同。

两个同频的模乘同一个 $\cos(\omega t+\varphi)$ 加起来，各点仍以同一个:term[角频率]{id="physics.oscillations-waves.angular-frequency"}（angular frequency）、同一个:term[初相]{id="physics.oscillations-waves.initial-phase"}（initial phase）振动。照定义，这仍是一个:term[简正模]{id="physics.oscillations-waves.normal-mode"}。它的形状却不是乘积形式，节线也可以不沿着边（例 2）。

反过来，矩形膜的每个简正模，都是同频的几个（也可以只有一个）$(n_x,n_y)$ 模之和。这要用二元的正弦级数（sine series），这里不证。

::anchor{id="def-degenerate"}
同一个:term[固有频率]{id="physics.oscillations-waves.natural-frequency"}有两个以上形状不成比例的简正模时，说这个频率是简并的（degenerate）。

为什么这样定义：频率简并时，形状不再由频率定死。同频的模可以按任意比例组合，组合出来的形状各不相同。形状成比例的不算：$W$ 和 $-2W$ 只差:term[振幅]{id="physics.oscillations-waves.amplitude"}（amplitude）和方向，是同一种振动。

边界情况：圆膜 ${m\ge1}$ 的模也成对简并，形状里有 $\cos m\theta$、$\sin m\theta$ 两种。两种按别的比例组合，节径（nodal diameter）就整体转一个角（见那一节节线定义后的边界情况）。

### 泛音与整数倍

::anchor{id="def-overtone"}
弦、膜这样的物体，最低的:term[固有频率]{id="physics.oscillations-waves.natural-frequency"}叫作:term[基频]{id="physics.oscillations-waves.fundamental-frequency"}，比基频高的固有频率都叫作泛音（overtone）。

为什么这样定义：要有一个词说「基频以上的那些」，又不预设它们是基频的整数倍。两端固定的弦，泛音恰好都是:term[谐波]{id="physics.oscillations-waves.harmonic"}（harmonic，见[驻波](lesson:physics.oscillations-waves.standing-waves#def-harmonics)）。鼓的泛音不全是基频的整数倍，所以统称泛音，不叫谐波。

边界情况：吉他手说的「弹泛音」，是轻触弦上一点、弹出清亮的高音（[驻波](lesson:physics.oscillations-waves.standing-waves)例 2）。那是一种弹法和弹出的音，不是这里的一个:term[频率]{id="physics.oscillations-waves.frequency"}。

弦的泛音为什么恰好是整数倍？两端固定只许:term[波数]{id="physics.oscillations-waves.wave-number"}取 $\frac\pi\ell$ 的整数倍，而 ${\omega=vk}$，频率也就跟着取基频的整数倍（[驻波](lesson:physics.oscillations-waves.standing-waves#thm-string-modes)）。

膜的 $\frac\omega v$ 却是两个方向的波数按勾股定理合成的长度。两个波数各自取等间隔的值，合成的长度一般却不是最短那个的整数倍。正方形膜的情形见例 1。

圆膜的 $\frac\omega v$ 是贝塞尔函数（Bessel function）的正零点除以半径。各阶贝塞尔函数的零点混在一起排，和最小那个的比就是开头那几个数。这几个泛音都不是基频的整数倍。

泛音不是基频的整数倍有什么后果？[圆膜振动与贝塞尔函数](lesson:math.pde.bessel-functions)说过，理想膜上几个模叠在一起，不按基频的:term[周期]{id="physics.oscillations-waves.period"}（period）重复。两个模的频率之比是既约分数 $\frac pq$ 时，要过低的那个模的周期的 $q$ 倍，两项才一起回到原样。比是整数（${q=1}$）时，过一个周期就回来，弦就是这样。

比是无理数时，两项永远对不齐，叠起来不会精确地回到原样。[耦合振子与简正模](lesson:physics.oscillations-waves.normal-modes)例 1 的 $\sqrt3$ 就是这样，本节例 1 里正方形膜的 $\sqrt{5/2}$ 也是。耳朵找不到一个短的重复，就听不出明确的音调。

### 定音鼓

上面说的都是理想膜。真实的定音鼓，鼓皮绷在一口大致半球形的鼓腔上。踩下踏板，鼓皮的张力变了，音调就跟着变。

鼓皮很轻，振动时带着两边的一层空气一起动，像给膜添了质量，各个:term[固有频率]{id="physics.oscillations-waves.natural-frequency"}都降低。起伏越平缓的模，带动的空气越多，:term[频率]{id="physics.oscillations-waves.frequency"}降得越多。

定音靠的是 $(1,1)$、$(2,1)$、$(3,1)$ 这三个模。照[圆膜振动与贝塞尔函数](lesson:math.pde.bessel-functions#thm-drum-modes)的零点表，理想膜里它们的频率之比是

$$
j_{11}:j_{21}:j_{31}=3.832:5.136:6.380\approx1:1.34:1.67 .
$$

真实的定音鼓上，空气把它们拉到接近 $2:3:4$，即同一个频率的 2、3、4 倍。这样的三个频率叠起来差不多:term[周期]{id="physics.oscillations-waves.period"}地重复，耳朵就听得出音调。鼓腔里封着的空气也有影响，这里不细说。听成哪个音，牵涉到人怎样听，这里也不讲。

$(0,1)$ 模的整个鼓面一起起伏，推动的空气最多，能量很快变成声音传走，响一下就没了。理想膜不计空气，就不会这样。鼓手也不敲正中。敲正中只激起 $(0,n)$ 模，定音的那三个模一个也不响（[圆膜振动与贝塞尔函数](lesson:math.pde.bessel-functions)第 7 题（1））。

鼓手通常敲在离鼓边不远的地方。太靠边了，低的模又激不起来（同一题（3））。

## 几何图像

![两行三列六个正方形，边框画成粗线，涂淡蓝色的部分标着 +，不涂色的部分标着 −。上排从左到右：(1, 1) 整块是 +；(2, 1) 有一条竖的蓝色中线，左边 +，右边 −；(1, 2) 有一条横的蓝色中线，下边 +，上边 −。下排从左到右：(2, 2) 有一横一竖两条蓝色中线，左下、右上两块 +，右下、左上两块 −；(1, 2) + (2, 1) 有一条从左上角到右下角的蓝色对角线，左下的三角形 +，右上的 −；(1, 2) − (2, 1) 有一条从左下角到右上角的蓝色对角线，右下的三角形 +，左上的 −。](square-modes.svg)

正方形膜六种:term[简正模]{id="physics.oscillations-waves.normal-mode"}的形状，横向是 $x$（向右），纵向是 $y$（向上）。粗框是边缘，蓝线是节线，涂色的是这一刻向上的部分，过半个:term[周期]{id="physics.oscillations-waves.period"}两边互换。下排右边两个由同频的 $(1,2)$、$(2,1)$ 模相加、相减得到（例 2）。

![三行竖线排成的频率图，从上到下标着弦、正方形膜、圆膜，底下的横轴是频率和基频之比，从 0.8 到 3.1，在 1、2、3 处各有一条贯穿三行的竖虚线。弦的三道竖线正好在 1、2、3 上。正方形膜的竖线在 1、约 1.58（两道）、2、约 2.24（两道）、约 2.55（两道）、约 2.92（两道）和 3。圆膜的竖线在 1、约 1.59（两道）、约 2.14（两道）、约 2.30、约 2.65（两道）和约 2.92（两道）。](spectra.svg)

三行从上到下是弦、理想的正方形膜、理想的圆膜。每道竖线是一个:term[固有频率]{id="physics.oscillations-waves.natural-frequency"}，横向的位置是它和:term[基频]{id="physics.oscillations-waves.fundamental-frequency"}之比，竖的虚线在整数 1、2、3 处。弦的泛音都落在虚线上，两种膜的泛音大多落在虚线之间，2 到 3 之间比 1 到 2 之间密。挨着的两道竖线表示一个简并的:term[频率]{id="physics.oscillations-waves.frequency"}。

## 例题

### 例 1　方形鼓面的泛音

有的框鼓（frame drum）是方形的。把鼓面理想化成边长 $\ell$、边缘固定的正方形膜。写出最低的 7 个不同的:term[固有频率]{id="physics.oscillations-waves.natural-frequency"}和:term[基频]{id="physics.oscillations-waves.fundamental-frequency"}之比，指出哪些是简并的、哪些是整数倍。方形的鼓面，泛音比圆鼓整齐吗？

**为什么想到这么做**：由定理，正方形膜的 ${\omega=\frac{\pi v}\ell\sqrt{n_x^2+n_y^2}}$，和基频之比只看 $n_x^2+n_y^2$。把它从小到大排，相等的合在一起。

**推导**：基频是 $(1,1)$ 模的，它的 ${n_x^2+n_y^2=2}$，所以比值是 $\sqrt{\frac{n_x^2+n_y^2}2}$。最小的 7 个值依次是：

| $n_x^2+n_y^2$ | 模 | 和基频之比 |
| --- | --- | --- |
| $2$ | $(1,1)$ | $1$ |
| $5$ | $(1,2)$、$(2,1)$ | ${\sqrt{5/2}\approx1.58}$ |
| $8$ | $(2,2)$ | $2$ |
| $10$ | $(1,3)$、$(3,1)$ | ${\sqrt5\approx2.24}$ |
| $13$ | $(2,3)$、$(3,2)$ | ${\sqrt{13/2}\approx2.55}$ |
| $17$ | $(1,4)$、$(4,1)$ | ${\sqrt{17/2}\approx2.92}$ |
| $18$ | $(3,3)$ | $3$ |

$n_x$、$n_y$ 都是正整数，2 到 18 之间别的数都写不成两个正整数的平方和。1.58、2.24、2.55、2.92 这四个:term[频率]{id="physics.oscillations-waves.frequency"}都是简并的，各有两个模。$(2,2)$、$(3,3)$ 两个模正好是基频的 2 倍、3 倍。

方形鼓面多出了正好 2 倍、3 倍的两个泛音，可六个泛音里还有四个不是基频的整数倍。它并不比圆鼓整齐多少。

### 例 2　沙子聚成对角线

正方形膜上撒一层细沙，膜振动时，沙子被抖到始终不动的地方，聚在节线上。让膜以:term[基频]{id="physics.oscillations-waves.fundamental-frequency"}的 $\sqrt{5/2}$ 倍振动，沙子却聚成一条从左上角到右下角的对角线。它既不是 $(1,2)$ 模的横中线，也不是 $(2,1)$ 模的竖中线。这是怎样的振动？

**为什么想到这么做**：由例 1，这个:term[频率]{id="physics.oscillations-waves.frequency"}只对应 $(1,2)$、$(2,1)$ 两个模。同频的模那一块说过（这里不证），每个简正模都是同频的乘积模之和。所以这时的:term[简正模]{id="physics.oscillations-waves.normal-mode"}都是它们的组合。沙子聚在节线上，就去找哪种组合的节线是这条对角线。

**推导**：取左下角为原点，记 ${a=\frac{\pi x}\ell}$、${b=\frac{\pi y}\ell}$。两个模的形状是 $\sin a\sin2b$ 和 $\sin2a\sin b$。按 ${1:c}$ 组合，再用 ${\sin2u=2\sin u\cos u}$ 提出公因式：

$$
\sin a\sin2b+c\sin2a\sin b=2\sin a\sin b\,(\cos b+c\cos a) .
$$

膜里面 ${\sin a\sin b>0}$，所以节线是 ${\cos b=-c\cos a}$。沿对角线 ${x+y=\ell}$ 有 ${\cos b=-\cos a}$，节线要是它，只能 ${c=1}$。反过来，${c=1}$ 时节线是 ${\cos b=\cos(\pi-a)}$。两个角都在 $0$ 到 $\pi$ 之间，余弦在那里单调，只能相等，节线正是这条对角线。

只有 $(2,1)$ 模时，节线是竖中线，也不是它。所以膜是按 $(1,2)$、$(2,1)$ 两个模:term[振幅]{id="physics.oscillations-waves.amplitude"}相等、同相相加的方式振动。取 ${c=-1}$，节线换成另一条对角线 ${x=y}$。取 ${c=0}$，就只剩 $(1,2)$ 模的横中线。

同频的两个模加起来，节线不是两组节线拼在一起，而是一条新的线。沙子聚在哪里，看两个模按什么比例组合。

## 常见误区

- 「矩形膜 $(n_x,n_y)$ 模的两个数，和圆膜 $(m,n)$ 模的 $m$ 一样，数的是节线的条数。」矩形膜里面竖的节线是 $n_x-1$ 条、横的是 $n_y-1$ 条，$(1,1)$ 模里面一条也没有。圆膜的 $m$ 才正好是节径的条数。$n$ 是节圆（nodal circle）的个数，边缘也算一个（[圆膜振动与贝塞尔函数](lesson:math.pde.bessel-functions)的误区 2）。
- 「克拉德尼图形（Chladni figure）里撒了沙的金属板，:term[固有频率]{id="physics.oscillations-waves.natural-frequency"}也照这一节的式子算。」板没有外加的张力绷着，:term[回复力]{id="physics.oscillations-waves.restoring-force"}（restoring force）来自它自己抗弯的硬度，方程不同。材料、厚度和边缘的支法都不变，边长都加倍，板的:term[频率]{id="physics.oscillations-waves.frequency"}变为原来的 $\frac14$，膜的只变为 $\frac12$。沙子聚在节线上，这一点倒是一样。
