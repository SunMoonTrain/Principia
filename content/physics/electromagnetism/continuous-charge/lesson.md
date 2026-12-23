---
id: physics.electromagnetism.continuous-charge
title: |
  连续分布电荷的电场
goal: |
  会用积分求带电直线、圆环、圆盘等连续分布电荷的电场。
prerequisites: [physics.electromagnetism.electric-field, math.vector-calculus.triple-integrals]
minutes: 32
summary: |
  把带电体分成许多小块当点电荷，电场就是对它们的积分。
status: reviewed
---

## 这一节要回答的问题

一张直径 1 米的圆形塑料板，均匀地带了电。一粒带电的灰尘正对着板心，先离板 1 厘米，再退到 2 厘米。如果板换成一个:term[点电荷]{id="physics.electromagnetism.point-charge"}（point charge），灰尘受的电力会减为四分之一。对着这张板，电力却只减少约百分之二。

:term[电荷]{id="physics.electromagnetism.electric-charge"}（electric charge）还是电荷，摊开以后怎么差这么多？这样的带电体，它的:term[电场]{id="physics.electromagnetism.electric-field"}（electric field）怎样算？

## 讲解

### 电荷密度

塑料板这样的宏观带电体上，多出来或缺少的电子极多。像质量一样，:term[电荷]{id="physics.electromagnetism.electric-charge"}可以看成连续分布的。要描述它，就要说清每一小块上有多少电荷。

::anchor{id="def-charge-density"}
电荷连续分布时，每一小块上有多少电荷，由:term[电荷密度]{id="physics.electromagnetism.charge-density"}（charge density）描述。沿一条线分布时，长为$\dd l$的一小段上的电荷是$\dd q=\lambda\,\dd l$，$\lambda$叫作线电荷密度（linear charge density）。分布在一个面上时$\dd q=\sigma\,\dd a$，$\sigma$叫作面电荷密度（surface charge density）。分布在一块体积里时$\dd q=\rho\,\dd V$，$\rho$叫作体电荷密度（volume charge density）。

读法：密度乘上小块的长度、面积或体积，就是小块上的电荷。三种密度的单位分别是$\mathrm{C/m}$、$\mathrm{C/m^2}$、$\mathrm{C/m^3}$。

为什么这样定义：这和质量的线密度、体密度是同一个想法。把带电体分成许多小块，每一块当作一个:term[点电荷]{id="physics.electromagnetism.point-charge"}，就可以把电荷当作连续函数来积分。小块要取多小才合适，留到第 8 题。

边界情况：均匀带电时密度是常数，例如长为$L$、带电$Q$的细棒，$\lambda=\frac QL$。密度可以有正有负，一根棒的两半可以带异号的电荷。

### 用积分求电场

::anchor{id="thm-continuous-field"}
定理（连续分布:term[电荷]{id="physics.electromagnetism.electric-charge"}的:term[电场]{id="physics.electromagnetism.electric-field"}）：真空中，静止的电荷连续分布时，$\vb r$处的电场是$\vb E(\vb r)=\frac{1}{4\pi\varepsilon_0}\int\frac{\vb r-\vb r'}{|\vb r-\vb r'|^3}\,\dd q$，积分遍及所有电荷。其中$\dd q$是$\vb r'$处一小块的电荷，按分布的样子写成$\lambda\,\dd l$、$\sigma\,\dd a$或$\rho\,\dd V$。对线分布和面分布，$\vb r$不能取在带电的线、面上。

:::proof
**证明思路**：每一小块看成:term[点电荷]{id="physics.electromagnetism.point-charge"}，它的电场由[点电荷的公式](lesson:physics.electromagnetism.electric-field#thm-point-field)给出。按:term[叠加原理]{id="physics.electromagnetism.superposition-principle"}（superposition principle），总电场是所有小块的电场的矢量和。小块分得越来越细，和就成了积分。
:::

读法：积分号就是叠加原理里的求和号，一块一块地加。

边界情况：场点落在带电的线上，离它最近的小段给出的电场大得没有止境，积分没有意义。带电面上的电场也要另外说，见第 8 题。

这个积分是矢量的积分，要按分量算。例如$x$分量是

$$
E_x=\frac{1}{4\pi\varepsilon_0}\int\frac{x-x'}{|\vb r-\vb r'|^3}\,\dd q .
$$

动手之前先看对称性。如果电荷分布绕某条轴对称，场点又在轴上，每一小块都有一块对着它的。两者的电场，垂直于轴的分量抵消，只要算沿轴的分量。

::anchor{id="thm-ring"}
定理（均匀带电圆环轴线上的电场）：真空中，半径为$R$、均匀带电$Q$的细圆环，在它的轴上离环心$z$处的电场沿着轴，$E_z=\frac{1}{4\pi\varepsilon_0}\frac{Qz}{(z^2+R^2)^{3/2}}$。

:::proof
**证明思路**：环上每一小段到场点的距离都是$\sqrt{z^2+R^2}$。它的电场和轴的夹角$\alpha$满足$\cos\alpha=\frac{z}{\sqrt{z^2+R^2}}$。按对称性，只要把沿轴的分量加起来：

$$
E_z=\frac{1}{4\pi\varepsilon_0}\int\frac{\cos\alpha}{z^2+R^2}\,\dd q .
$$

被积式对每一小段都一样，积出来就是乘上$Q$。
:::

两头的情况可以核对一下：

- ${z=0}$（环心）时电场为零，各小段的电场两两抵消。
- ${z\gg R}$时$E_z\approx\frac{1}{4\pi\varepsilon_0}\frac{Q}{z^2}$，远处的圆环像一个点电荷。

## 几何图像

![斜着看的均匀带电圆环：环上相对的两小段在轴上一点的电场，垂直于轴的分量抵消，沿轴的分量相加](ring-element.svg)

圆环上任取一小段，总有一段和它关于轴对称。两者在轴上$P$点的:term[电场]{id="physics.electromagnetism.electric-field"}大小相同，和轴的夹角也相同，合起来只剩沿轴的分量。整个圆环的电场，就是这些沿轴分量之和。

:::anim{component="function-plot"}
range: { x: [0, 8], y: [0, 1.1] }
functions:
  - expr: "1 - x/sqrt(x^2 + R^2)"
    label: |
      均匀带电的圆盘
  - expr: "R^2/(2*x^2)"
    label: |
      电荷相同的点电荷
  - expr: "1"
    label: |
      无穷大的平面
sliders:
  - name: R
    min: 0.5
    max: 2
    step: 0.25
    default: 1
    label: |
      圆盘的半径$R$
:::

动画画的是例 2 的圆盘轴线上的电场。纵轴以$\frac{\sigma}{2\varepsilon_0}$为单位，横轴是到盘心的距离$z$，图上写作$x$。

拖动滑块改变$R$，看圆盘的曲线哪一段靠近水平线，哪一段靠近:term[点电荷]{id="physics.electromagnetism.point-charge"}的曲线。离盘很远时，它和:term[电荷]{id="physics.electromagnetism.electric-charge"}相同的点电荷几乎重合。另一头说明什么，见第 7 题。

## 例题

### 例 1　有限长的均匀带电细棒

一根均匀带电的细棒，长为$2L$，:term[线电荷密度]{id="physics.electromagnetism.charge-density"}为${\lambda>0}$。求它的中垂线上离棒$s$处的:term[电场]{id="physics.electromagnetism.electric-field"}，再看${L\to\infty}$的极限。

**为什么想到这么做**：取棒的中点为原点，棒沿$x$轴。$x$处长为$\dd x$的一小段带电$\lambda\,\dd x$。$x$和$-x$两小段关于中垂线对称，沿棒方向的分量抵消，只要算垂直于棒的分量。

**推导**：一小段到场点的距离是$\sqrt{s^2+x^2}$，它的电场垂直于棒的分量是

$$
\frac{1}{4\pi\varepsilon_0}\frac{\lambda s\,\dd x}{(s^2+x^2)^{3/2}} .
$$

$\frac{x}{s^2\sqrt{s^2+x^2}}$对$x$求导，正好是$\frac{1}{(s^2+x^2)^{3/2}}$。所以

$$
E=\frac{\lambda s}{4\pi\varepsilon_0}\Bigl[\frac{x}{s^2\sqrt{s^2+x^2}}\Bigr]_{-L}^{L}=\frac{1}{4\pi\varepsilon_0}\frac{2\lambda L}{s\sqrt{s^2+L^2}} ,
$$

方向垂直于棒、背离它。

${L\to\infty}$时，$E\to\frac{\lambda}{2\pi\varepsilon_0s}$。无限长的带电直线，电场和距离成反比。反过来，${s\gg L}$时

$$
E\approx\frac{1}{4\pi\varepsilon_0}\frac{2\lambda L}{s^2} ,
$$

正是:term[电荷]{id="physics.electromagnetism.electric-charge"}为$2\lambda L$的:term[点电荷]{id="physics.electromagnetism.point-charge"}的电场。同一根棒，凑近了看是一条长线，离远了看只是一个点。

### 例 2　均匀带电圆盘的轴线上

一张均匀带电的薄圆盘，半径为$R$，:term[面电荷密度]{id="physics.electromagnetism.charge-density"}为${\sigma>0}$。求它的轴上离盘心$z$处（${z>0}$）的:term[电场]{id="physics.electromagnetism.electric-field"}，再看${R\to\infty}$的极限。

**为什么想到这么做**：圆盘可以看成一圈圈同心的细圆环。每个圆环轴线上的电场已经知道，而且都沿着轴，直接相加就行。

**推导**：半径为$s$、宽为$\dd s$的圆环，面积约为$2\pi s\,\dd s$。它带电$\dd q=2\pi\sigma s\,\dd s$。由圆环的结果，它在$z$处的电场是

$$
\frac{1}{4\pi\varepsilon_0}\frac{2\pi\sigma sz\,\dd s}{(z^2+s^2)^{3/2}} .
$$

$\frac{s}{(z^2+s^2)^{3/2}}$的原函数是$-\frac{1}{\sqrt{z^2+s^2}}$。从$0$积到$R$，得

$$
E=\frac{\sigma}{2\varepsilon_0}\Bigl(1-\frac{z}{\sqrt{z^2+R^2}}\Bigr) ,
$$

沿轴背离圆盘。

${R\to\infty}$时$E\to\frac{\sigma}{2\varepsilon_0}$。无穷大的均匀带电平面，两侧的电场和到平面的距离无关。为什么会这样，见第 7 题。

回到开头的塑料板，$R=0.50\,\mathrm m$。${z=1\,\mathrm{cm}}$时，括号里是$0.980$。${z=2\,\mathrm{cm}}$时，它是$0.960$。电场只减少了约 2%，灰尘受的电力也一样。

同样多的:term[电荷]{id="physics.electromagnetism.electric-charge"}，集中在一点，电场随距离的平方减弱。摊成一大片，近处的电场就几乎不减弱。差别全在电荷怎样摆放。

## 常见误区

- 「把每一小块:term[电场]{id="physics.electromagnetism.electric-field"}的大小加起来，就是总电场的大小。」电场是矢量，要按分量相加。方向不同的小块，电场会抵消掉一部分。
- 「带电直线的电场，和:term[点电荷]{id="physics.electromagnetism.point-charge"}一样，和距离的平方成反比。」无限长时，它和距离的一次方成反比（例 1）。实际的线总是有限长，离得比线长远得多时，才像点电荷那样衰减。
- 「在圆环的轴线上，环心离:term[电荷]{id="physics.electromagnetism.electric-charge"}最近，那里的电场最强。」环心的电场是零，各小段的电场在那里两两抵消。
- 「无穷大均匀带电平面的电场是$\frac{\sigma}{\varepsilon_0}$。」平面两侧各是$\frac{\sigma}{2\varepsilon_0}$，${\sigma>0}$时方向都背离平面。
