---
id: physics.optics.fermat-principle
title: |
  费马原理
goal: |
  会用光程取极值推出反射定律和折射定律。
prerequisites: [physics.optics.reflection-refraction, math.calculus.optimization]
minutes: 48
summary: |
  光沿光程取极值的路径传播，由此推出反射定律和折射定律。
status: reviewed
---

## 这一节要回答的问题

夜里你站在池边，用手电筒照亮了池底的一枚硬币。光从手电筒射出来，先在空气里走一段，到水面拐一个弯，再走到硬币。

两点之间，直线最短。中间什么也没有挡着，光为什么放着近路不走？常听人说「光走用时最短的路」，这句话对不对？

## 讲解

### 光程

光在介质里比在真空中慢，同样一段路，在玻璃里要走更久。要比较光走几条路各用多少时间，可以把每一段路都换算一下：同样的时间里，光在真空中能走多远。

::anchor{id="def-optical-path"}
光在:term[折射率]{id="physics.optics.refractive-index"}（refractive index）为$n$的均匀介质里走过几何路程$s$，乘积$ns$叫作这段路的:term[光程]{id="physics.optics.optical-path-length"}（optical path length）。光先后经过几种介质时，光程是各段的光程之和。

读法：光程是折合到真空里的路程。

为什么这样定义：光在介质里的速度是${v=\frac cn}$，走过$s$用时${\frac sv=\frac{ns}c}$。所以光程除以$c$就是用时，比较光程就是比较用时。

边界情况：空气的$n$几乎是 1，光程和几何路程几乎相等。再看厚度都是$1.0\,\mathrm{cm}$的玻璃和水。玻璃的${n=1.5}$，光程是$1.5\,\mathrm{cm}$。水的${n=1.33}$，光程是$1.33\,\mathrm{cm}$。

### 费马原理

::anchor{id="def-fermat"}
光从一点传到另一点，沿:term[光程]{id="physics.optics.optical-path-length"}取极值的路径传播。这里「取极值」是说：两端不动，把实际的路径稍微改动一点，用一个参数描述这种改动，光程对这个参数的导数为零。这叫作:term[费马原理]{id="physics.optics.fermat-principle"}（Fermat's principle）。

读法：在实际的路径附近挪一挪，光程几乎不变。多数情况下这个极值是最小值，所以也常说成「光走用时最短的路径」。

比较的时候，只和同一类的路比。例如光经镜面反射，改动以后的路也要碰到镜面。

为什么这样定义：几条看上去互不相干的规律，由它一条就推得出来。在均匀介质里，两点之间光程最小的路径是直线，这就是光沿直线传播。:term[反射定律]{id="physics.optics.law-of-reflection"}（law of reflection）和:term[折射定律]{id="physics.optics.law-of-refraction"}（law of refraction）也推得出来，见下面两个定理。

约 1 世纪，亚历山大城的希罗（Hero of Alexandria）用「光走最短的路」解释了反射。1662 年，费马（Pierre de Fermat）假定光在越密的介质里越慢，由「用时最短」推出了折射定律。

边界情况：「最短」的说法并不总对。凹面镜里就有实际的光路不是最短的（第 6 题）。所以原理只要求导数为零，也就是驻点（stationary point）。

### 由费马原理推出反射定律和折射定律

::anchor{id="thm-reflection-fermat"}
定理（由:term[费马原理]{id="physics.optics.fermat-principle"}推出:term[反射定律]{id="physics.optics.law-of-reflection"}）：$A$、$B$两点在平面镜的同一侧，处在同一种均匀介质里。光从$A$经镜面反射到$B$，:term[光程]{id="physics.optics.optical-path-length"}最小的反射点$P$使入射角等于反射角。

读法：从$A$到$B$、中间碰一次镜面的路里，最短的那一条，正好入射角等于反射角。

:::proof
**证明思路**：作$A$关于镜面的对称点$A'$。镜面上任意一点$Q$到$A$和到$A'$的距离相等，所以

$$
AQ+QB=A'Q+QB\ge A'B .
$$

等号只在$Q$落在线段$A'B$上时成立，这一点就是$P$。$A'P$和$PB$在一条直线上，和法线的夹角相等。$AP$和$A'P$关于镜面对称，和法线的夹角也相等。所以入射角等于反射角。
:::

::anchor{id="thm-snell-fermat"}
定理（由费马原理推出:term[折射定律]{id="physics.optics.law-of-refraction"}）：两种均匀介质的界面是平面，:term[折射率]{id="physics.optics.refractive-index"}分别为$n_1$、$n_2$。光从第一种介质里的$A$点传到第二种介质里的$B$点，光程取极值的路径满足$n_1\sin\theta_1=n_2\sin\theta_2$，$\theta_1$、$\theta_2$是两段光线和法线的夹角。

读法：在这个折射点左右挪一点，光程几乎不变。折射定律说的就是这件事。

:::proof
**证明思路**：取过$A$、$B$并且垂直于界面的平面。折射点要是偏在这个平面外，往平面挪，两段路都在变短，那里的导数不是零。所以只看这个平面里的点。

在这个平面里，取界面为$x$轴。$A$在界面上方$a$处，横坐标是 0。$B$在界面下方$b$处，横坐标是$d$。光在横坐标为$x$的点折射时，光程是

$$
L(x)=n_1\sqrt{a^2+x^2}+n_2\sqrt{b^2+(d-x)^2} .
$$

求导，令它为零：

$$
L'(x)=n_1\frac{x}{\sqrt{a^2+x^2}}-n_2\frac{d-x}{\sqrt{b^2+(d-x)^2}}=0 .
$$

两个分式就是$\sin\theta_1$和$\sin\theta_2$，于是${n_1\sin\theta_1=n_2\sin\theta_2}$。又因为${L''(x)>0}$，这个驻点是最小值。
:::

[反射定律与折射定律](lesson:physics.optics.reflection-refraction#thm-snell)里把光看成波，推出过同一个定律。费马原理给出了另一条路：只假定光程取极值，再求一次导。

费马的前提是光在越密的介质里越慢。直到 1850 年，傅科（Léon Foucault）比较了光在水里和在空气里的快慢，这一点才得到实验的证实。

### 物和像之间的光程

::anchor{id="thm-equal-path"}
定理（物像之间的:term[光程]{id="physics.optics.optical-path-length"}相等）：从一个物点发出的光线，经过光学系统会聚到同一个像点。如果这些光线能连续地从一条变到另一条，它们的光程都相等。

读法：从物点到像点的几条路，看上去有长有短，光却同时出发，同时到达。

:::proof
**证明思路**：每条光线都是从物点到像点的实际光路，都满足:term[费马原理]{id="physics.optics.fermat-principle"}。用一个连续变化的参数给它们编号，例如射出的角度。

沿着这一族改变参数，就是把一条实际路径稍微改动成另一条实际路径，光程对参数的导数为零。导数处处为零，光程就处处相等。
:::

边界情况：光线连不成一片时，这个结论就不一定成立。灯塔上的菲涅耳透镜（Fresnel lens）由一圈圈分开的棱镜拼成。同一圈里的光程相等，不同的圈之间却可以不等。

这个定理给了成像一个直观的说法。会聚透镜中间厚、边缘薄。穿过中间的光线在玻璃里走得多，在空气里走得少，两者正好抵消（第 4 题）。

抛物面镜能把平行于轴的光会聚到:term[焦点]{id="physics.optics.focal-point"}（focal point），见[球面镜成像](lesson:physics.optics.spherical-mirrors)第 6 题。用光程来看，道理更简单，见第 8 题。

## 几何图像

![左：平面镜反射，A 关于镜面的对称点是 A′，A′ 和 B 的连线交镜面于 P，光走 A 到 P 再到 B 的路程最短，经过别的点 Q 的路要长；右：光从上面的介质射进折射率较大的下面的介质，在 P 点折射时光程最小，经过别的点的两条路径光程都更大](fermat.svg)

左图里$A$离镜面 3 个单位，$B$离镜面 1 个单位，两者水平相距 8 个单位。$P$和$A$的水平距离是 6 个单位。经过$Q$的虚线路径比$APB$长。

右图下面介质的:term[折射率]{id="physics.optics.refractive-index"}是上面的 1.5 倍。实线是:term[光程]{id="physics.optics.optical-path-length"}最小的路径。两条虚线经过界面上别的点，光程都更大。在$P$点，${\sin\theta_1=1.5\sin\theta_2}$。

:::anim{component="function-plot"}
range: { x: [-0.5, 2.5], y: [-2, 6] }
functions:
  - expr: "sqrt(1 + x^2) + q*sqrt(1 + (2 - x)^2)"
    label: |
      光程$L$
  - expr: "x/sqrt(1 + x^2) - q*(2 - x)/sqrt(1 + (2 - x)^2)"
    label: |
      光程的导数$\frac{\mathrm dL}{\mathrm dx}$
sliders:
  - name: q
    min: 1
    max: 2
    step: 0.01
    default: 1.33
    label: |
      两种介质的折射率之比$\frac{n_2}{n_1}$
:::

$A$在界面上方 1，$B$在界面下方 1，两者沿界面相距 2。横轴是折射点的横坐标$x$。第一条曲线是光程，以$n_1$乘长度单位计。第二条是它对$x$的导数。

导数过零的地方光程最小，那一点正好满足:term[折射定律]{id="physics.optics.law-of-refraction"}。滑块为 1 时两种介质一样，最小点在${x=1}$，光走直线。比值越大，最小点越往右移，光在折射率大的介质里走得越短。

## 例题

### 例 1　平面镜：最短的路

$A$、$B$两点在平面镜的同一侧，沿镜面方向相距$8.0\,\mathrm m$。它们离镜面分别是$3.0\,\mathrm m$和$1.0\,\mathrm m$。光从$A$经镜面反射到$B$，反射点在哪里？光走的总路程是多少？

**为什么想到这么做**：在镜面上找一点使$AP+PB$最小，用对称点把折线拉成直线。

**推导**：$A$关于镜面的对称点$A'$在镜后$3.0\,\mathrm m$处。从$A'$走到$B$，垂直于镜面的方向一共走$4.0\,\mathrm m$。到镜面为止走了其中的$3.0\,\mathrm m$，沿镜面方向也走了同样的比例。所以反射点离$A$的垂足

$$
8.0\,\mathrm m\times\frac{3.0}{4.0}=6.0\,\mathrm m .
$$

总路程等于$A'B$：

$$
A'B=\sqrt{8.0^2+4.0^2}\,\mathrm m\approx8.94\,\mathrm m .
$$

验算：两段光线和法线的夹角，正切分别是$\frac{6.0}{3.0}$和$\frac{2.0}{1.0}$，都是 2，入射角等于反射角。

换一个点就要多走。例如在正中间反射，离$A$的垂足$4.0\,\mathrm m$，总路程约$9.12\,\mathrm m$。

### 例 2　光为什么不走直线

手电筒在水面上方的$A$点，硬币在水面下方的$B$点，离水面都是$1.0\,\mathrm m$。两点沿水面方向相距$2.0\,\mathrm m$，水的:term[折射率]{id="physics.optics.refractive-index"}取$1.33$。光从$A$射到$B$，在水面上哪一点折射？和走直线相比，:term[光程]{id="physics.optics.optical-path-length"}短了多少？

**为什么想到这么做**：折射点的位置$x$从$A$的垂足量起，以$\mathrm m$为单位。:term[折射定律]{id="physics.optics.law-of-refraction"}的证明里有${L'(x)=0}$，在这里就是

$$
\frac{x}{\sqrt{1+x^2}}=1.33\,\frac{2-x}{\sqrt{1+(2-x)^2}} .
$$

这个方程没有简单的解，就试几个值。

**推导**：先找出$x$在哪里。

- ${x=1.25}$时，左边约$0.781$，右边约$0.798$，左边小。
- ${x=1.28}$时，左边约$0.788$，右边约$0.777$，左边大。

所以折射点在${x\approx1.27\,\mathrm m}$处，这时${\theta_1\approx51.7^\circ}$，${\theta_2\approx36.2^\circ}$。正弦之比约$1.33$，和折射定律一致。

再比较光程。走折线时，

$$
L\approx1.615\,\mathrm m+1.33\times1.239\,\mathrm m\approx3.263\,\mathrm m .
$$

走直线时，

$$
L=\sqrt2\,\mathrm m+1.33\sqrt2\,\mathrm m\approx3.295\,\mathrm m .
$$

折线的光程短了约$0.03\,\mathrm m$。

现在可以回答开头的问题。折线比直线长，在空气里多走了约$0.20\,\mathrm m$。可是它在水里少走了约$0.18\,\mathrm m$，而光在水里慢，所以总的用时反而少。光在这里走的不是最短的路，是用时最短的路。

至于「光走用时最短的路」这句话，在这里对。在平面镜上，和同样碰一次镜面的路比，也对。可它不是处处都对，见第 6 题。

## 常见误区

- 「:term[光程]{id="physics.optics.optical-path-length"}就是光走过的路程。」光程是:term[折射率]{id="physics.optics.refractive-index"}乘路程，在玻璃、水里比几何路程长。在真空里两者相等，在空气里几乎相等。
- 「光总是走光程最短的路。」原理要求的是光程取极值。多数时候是最小值，也有不是最小值的（第 6 题）。物点和像点之间，还有许多路径光程都相等。
- 「光事先『知道』哪条路最近，才选它走。」:term[费马原理]{id="physics.optics.fermat-principle"}说的是结果：实际走的路和旁边的路相比，光程有什么特点。它没有说光在挑选。这个特点从哪里来，见第 7 题。
- 「费马原理和:term[折射定律]{id="physics.optics.law-of-refraction"}是两件事，要分别记。」在两种均匀介质的界面上，两者说的是一回事：由费马原理推得出折射定律，满足折射定律的路径也正是光程的驻点。费马原理管得还更宽，反射也归它管。
