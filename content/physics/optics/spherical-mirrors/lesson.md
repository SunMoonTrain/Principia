---
id: physics.optics.spherical-mirrors
title: |
  球面镜成像
goal: |
  会用球面镜的成像公式和作图法求像的位置和放大率。
prerequisites: [physics.optics.paraxial-refraction]
minutes: 50
summary: |
  凹面镜会聚光、凸面镜发散光；像的位置由镜面成像公式算出。
status: reviewed
---

## 这一节要回答的问题

在美国卖的汽车，副驾驶一侧的后视镜上常印着一句提醒：镜中的东西比看上去近。

照这一节的公式一算，却有点奇怪。后面的车离镜子 10 米，它的像就在镜子后面不到半米的地方，比真车近得多。像这么近，为什么反而觉得车远？

化妆镜正好相反，能把脸放大。可是把它拿远，镜中的脸又会倒过来。同一面镜子，怎么会成两种像？

## 讲解

### 凹面镜和凸面镜

不锈钢勺子的里面和背面，就像两种不同的镜子。

::anchor{id="def-spherical-mirror"}
把球面的一部分做成镜子，在球面里面反射的叫作凹面镜（concave mirror），在外面反射的叫作凸面镜（convex mirror）。

读法：站在镜前看，中间凹进去的是凹面镜，中间鼓出来的是凸面镜。

为什么要分开：平行光射来，凹面镜把它会聚，凸面镜把它发散。下面的定理就说这件事。边界情况：平面镜可以看成半径无穷大的球面镜，两者都不是。

光从左边射来，反射后仍回到左边。所以按:term[符号规则]{id="physics.optics.sign-convention"}（sign convention），反射时的出射一侧也是左边，也就是镜前：

- 物在镜前时，:term[物距]{id="physics.optics.object-distance"}（object distance）为正。
- 像在镜前时，:term[像距]{id="physics.optics.image-distance"}（image distance）为正，是:term[实像]{id="physics.optics.real-image"}（real image）。像在镜后时，像距为负，是:term[虚像]{id="physics.optics.virtual-image"}（virtual image）。
- 凹面镜的球心在镜前，半径${R>0}$。凸面镜的球心在镜后，${R<0}$。

::anchor{id="thm-mirror-focus"}
定理（平行光的会聚点）：在:term[近轴近似]{id="physics.optics.paraxial-approximation"}（paraxial approximation）下，平行于:term[光轴]{id="physics.optics.optical-axis"}（optical axis）射到球面镜上的光，反射后会聚于（或者反向延长线交于）一点$F$，$F$离顶点是半径的一半，即球面镜的:term[焦距]{id="physics.optics.focal-length"}（focal length）${f=\frac R2}$。

读法：凹面镜的焦距是正的，平行光反射后真的会聚在镜前。凸面镜的焦距是负的，平行光反射后发散，好像是从镜后的$F$发出的。

:::proof
**证明思路**：先看凹面镜。平行于光轴、高为$h$的光线射到镜面上。那里的法线过球心，和光轴成$\beta$，近轴时${\beta\approx\frac hR}$。

入射光线平行于光轴，所以入射角也是$\beta$，反射光线和光轴成$2\beta$。它从高$h$处降到光轴上，要走的水平距离约是

$$
\frac h{2\beta}\approx\frac R2 .
$$

$h$消去了，所以近轴的平行光都经过同一点。凸面镜的反射光线，换成反向延长线，推法一样。
:::

太阳灶就是用凹面镜把阳光会聚到:term[焦点]{id="physics.optics.focal-point"}（focal point）附近的。和透镜不同，镜子只有一个焦点，物方焦点和像方焦点重合在一处。

### 镜面成像公式

::anchor{id="thm-mirror-equation"}
定理（球面镜的成像公式）：在:term[近轴近似]{id="physics.optics.paraxial-approximation"}下，:term[物距]{id="physics.optics.object-distance"}$s$、:term[像距]{id="physics.optics.image-distance"}$s'$和:term[焦距]{id="physics.optics.focal-length"}满足${\frac1s+\frac1{s'}=\frac1f=\frac2R}$，:term[横向放大率]{id="physics.optics.lateral-magnification"}（lateral magnification）${m=-\frac{s'}{s}}$。

读法：物距、像距的倒数加起来是定值。物和像都在镜前时，物移近一些，像就退远一些。像和物的大小之比，就是像距和物距的大小之比。

:::proof
**证明思路**：如几何图像里标了角的那张图。:term[光轴]{id="physics.optics.optical-axis"}上的物点$O$发出的光线和光轴成$\alpha$，射到镜面上的$P$点。法线$CP$和光轴成$\beta$。反射光线和光轴成$\gamma$，交光轴于$I$。

由:term[反射定律]{id="physics.optics.law-of-reflection"}（law of reflection），入射角和反射角都等于$\theta$。看三角形$OPC$和$CPI$的外角：

$$
\beta=\alpha+\theta,\qquad \gamma=\beta+\theta .
$$

两式相减，消去$\theta$，得${\alpha+\gamma=2\beta}$。设$P$离光轴的高是$h$，近轴时

$$
\alpha\approx\frac hs,\qquad \beta\approx\frac hR,\qquad \gamma\approx\frac h{s'} .
$$

代进去，消去$h$，就得到成像公式。物点在别处、镜面是凸的，照:term[符号规则]{id="physics.optics.sign-convention"}加上负号，推法一样。

放大率用从物的顶端射向顶点的光线。它关于光轴对称地反射，所以${\frac ys=-\frac{y'}{s'}}$。
:::

和[球面折射与近轴近似](lesson:physics.optics.paraxial-refraction)里单个折射面的公式比，这里没有:term[折射率]{id="physics.optics.refractive-index"}（refractive index）。光反射前后都在同一种介质里，角度的关系和介质无关。

### 作图法

不用计算，也可以用几条特殊的光线画出像的位置。从物体顶端发出的光线里，下面几条的去向最容易确定：

- 平行于:term[光轴]{id="physics.optics.optical-axis"}的光线，反射后过:term[焦点]{id="physics.optics.focal-point"}（凸面镜：反向延长线过焦点）。
- 过焦点的光线（凸面镜：射向镜后焦点的光线），反射后平行于光轴。
- 过球心的光线（凸面镜：射向镜后球心的光线），沿原路返回。
- 射到顶点的光线，关于光轴对称地反射。

任取两条，它们（或它们的反向延长线）的交点就是像的顶端。

凹面镜成什么样的像，取决于物离镜子多远：

| 物的位置 | 像的位置 | 像的性质 |
|---|---|---|
| 球心以外（${s>2f}$） | 焦点和球心之间 | 倒立、缩小的:term[实像]{id="physics.optics.real-image"} |
| 球心上（${s=2f}$） | 球心上 | 倒立、等大的实像 |
| 焦点和球心之间（${f<s<2f}$） | 球心以外 | 倒立、放大的实像 |
| 焦点上（${s=f}$） | 无穷远 | 射出平行光，不成像 |
| 焦点以内（${s<f}$） | 镜后 | 正立、放大的:term[虚像]{id="physics.optics.virtual-image"} |

这就是化妆镜的两种像。化妆镜是凹面镜，脸离镜子比:term[焦距]{id="physics.optics.focal-length"}近时，看到的是正立、放大的虚像。把镜子拿到比球心还远的地方，看到的就是倒立、缩小的实像。

对镜前的实物，不管离镜子多远，凸面镜都成正立、缩小的虚像。像在镜后，在顶点和焦点之间。会聚的光射向凸面镜时，不在此列。

凸面镜能照到的范围，比同样大的平面镜宽得多。所以路口的反光镜、汽车侧面的后视镜常用凸面镜（例 2）。

### 看上去多大

:term[横向放大率]{id="physics.optics.lateral-magnification"}比的是像和物本身的大小。看上去有多大，还要看像离眼睛多远：同一个东西，离眼睛越远，看上去越小。

眼睛感到的大小，由像的两端对眼睛张的角决定。角很小时，它约等于像高除以像到眼睛的距离。

拿化妆镜算一次。镜子的:term[焦距]{id="physics.optics.focal-length"}是$60\,\mathrm{cm}$，脸离镜子$20\,\mathrm{cm}$，由成像公式

$$
\frac1{s'}=\frac1{60}-\frac1{20}=-\frac1{30},\qquad s'=-30\,\mathrm{cm},\qquad m=1.5 .
$$

像在镜后$30\,\mathrm{cm}$处，离眼睛$50\,\mathrm{cm}$。换成平面镜，像和脸一样大，离眼睛$40\,\mathrm{cm}$。两个角之比是

$$
\frac{1.5/50}{1/40}=1.2 .
$$

像比脸大一半，看上去却只大了两成，因为像也离得更远。这个角在[透镜组与光学仪器](lesson:physics.optics.optical-instruments)里还要仔细讲。

### 抛物面镜

球面镜只把近轴的平行光会聚到:term[焦点]{id="physics.optics.focal-point"}。离:term[光轴]{id="physics.optics.optical-axis"}远的光线，会聚得更靠近镜面（第 5 题）。

抛物面镜（parabolic mirror）没有这个问题。它的镜面由抛物线绕对称轴转成，能把平行于轴的光全都精确地反射到焦点上（第 6 题）。反过来，放在焦点上的光源，发出的光反射后都平行于轴。

探照灯、卫星天线、大型天文望远镜的主镜，大多做成抛物面，或者和它接近的形状。在顶点附近，抛物面几乎就是一个球面，这个球面的半径是:term[焦距]{id="physics.optics.focal-length"}的两倍。所以近轴时，两种镜子一样。

反射对各种颜色的光一视同仁，镜子没有透镜那样的:term[色散]{id="physics.optics.dispersion"}（dispersion）。1668 年年末，牛顿为了避开透镜的这个缺点，造出了他的第一架反射望远镜。主镜是一块用铜锡合金磨成的球面镜，因为球面比抛物面容易磨。

## 几何图像

![凹面镜成像公式的推导：轴上的物点 O 发出的光线射到镜面上的 P 点，P 离光轴高 h，反射后交光轴于像点 I；法线 CP 过球心 C，两边的角都是 θ；入射光线、法线、反射光线和光轴的夹角依次是 α、β、γ，物距 s、像距 s′、半径 R 都从顶点 V 量起](mirror-angles.svg)

这张图用来推成像公式，镜面主要画了上半部分。为了看清各个角，$P$画得离:term[光轴]{id="physics.optics.optical-axis"}比较远。

![球面镜的作图法：左边是凹面镜，物在球心 C 以外，平行于光轴的光反射后过焦点 F，过焦点的光反射后平行于光轴，过球心的光沿原路返回，三条光线交于倒立缩小的实像；右边是凸面镜，反射光发散，它们的反向延长线交于镜后正立缩小的虚像](mirrors.svg)

这张图按:term[近轴近似]{id="physics.optics.paraxial-approximation"}画：反射点画在过顶点的竖线上，镜面的弧线只是示意。

左图的:term[物距]{id="physics.optics.object-distance"}是:term[焦距]{id="physics.optics.focal-length"}的$2.9$倍，像在:term[焦点]{id="physics.optics.focal-point"}和球心之间，倒立，约为物的一半。右图的凸面镜，两条反射光线的反向延长线（虚线）交于镜后，成正立、缩小的:term[虚像]{id="physics.optics.virtual-image"}。

:::anim{component="function-plot"}
range: { x: [0, 6], y: [-6, 8] }
functions:
  - expr: "x/(x - 1)"
    label: |
      凹面镜的$\frac{s'}{|f|}$
  - expr: "-x/(x + 1)"
    label: |
      凸面镜的$\frac{s'}{|f|}$
  - expr: "-1/(x - 1)"
    label: |
      凹面镜的放大率$m$
points:
  - x: "2"
    y: "2"
:::

横轴是物距，纵轴是:term[像距]{id="physics.optics.image-distance"}，都以焦距的大小$|f|$为单位。放大率没有单位，画在同一根纵轴上。

凹面镜的像距，在物到达焦点（${\frac s{|f|}=1}$）时趋于无穷。物在焦点以内时，像距为负，像到了镜后。图上的圆点是物在球心上、像也在球心上的情形，这时放大率是$-1$。

凸面镜的像距总在$0$和$-|f|$之间。物从远处移近，虚像从焦点向顶点移动，始终在镜后不远处。

## 例题

### 例 1　凹面镜成实像

一面凹面镜的半径是$40\,\mathrm{cm}$，一支蜡烛立在镜前$30\,\mathrm{cm}$处的:term[光轴]{id="physics.optics.optical-axis"}上。求像的位置、性质和放大率。

**为什么想到这么做**：${f=\frac R2=20\,\mathrm{cm}}$，物在:term[焦点]{id="physics.optics.focal-point"}和球心之间。查表就知道像是倒立、放大的，位置要用镜面成像公式算。

**推导**：代入公式，

$$
\frac1{s'}=\frac1{20}-\frac1{30}=\frac1{60},\qquad s'=60\,\mathrm{cm},\qquad m=-\frac{60}{30}=-2.0 .
$$

像在镜前$60\,\mathrm{cm}$处，是:term[实像]{id="physics.optics.real-image"}，倒立、放大到$2$倍。光真的会聚到了那里。在镜前$60\,\mathrm{cm}$处放一张纸，不要挡住射向镜子的光，就能接到倒立的烛焰。

### 例 2　汽车的后视镜

汽车侧面的后视镜是一面凸面镜，:term[焦距]{id="physics.optics.focal-length"}为$-0.50\,\mathrm m$。后面的一辆车离镜子$10\,\mathrm m$，车高$1.5\,\mathrm m$。求像的位置和放大率。驾驶员的眼睛离镜子$1.0\,\mathrm m$，他看这辆车，和从平面镜里看比，差多少？

**为什么想到这么做**：凸面镜${f<0}$，直接代入成像公式，:term[像距]{id="physics.optics.image-distance"}应该是负的。看上去多大，要算像对眼睛张的角。

**推导**：代入公式，

$$
\frac1{s'}=\frac{1}{-0.50}-\frac1{10}=-2.1\,\mathrm{m^{-1}},\qquad s'\approx-0.48\,\mathrm m .
$$

像在镜后约$0.48\,\mathrm m$处。放大率是

$$
m=-\frac{s'}{s}\approx\frac{0.48}{10}\approx0.048 .
$$

像正立，只有车的约$\frac1{21}$，高约$0.071\,\mathrm m$。它离眼睛约$1.48\,\mathrm m$，张的角约是$\frac{0.071}{1.48}$，即$0.048$弧度。

换成平面镜，像高$1.5\,\mathrm m$，离眼睛$11\,\mathrm m$，张的角约$0.14$弧度。凸面镜里看到的车，大小只有平面镜里的三分之一多一点。

开头的问题就有了答案：像的确很近，可是它小得更厉害。驾驶员知道汽车大概有多大，见它这么小，就觉得它远。直接看一辆车，它得在三十米外，才张$0.048$弧度的角。

## 常见误区

- 「凹面镜总是成倒立的:term[实像]{id="physics.optics.real-image"}。」物在:term[焦点]{id="physics.optics.focal-point"}以内时，凹面镜成正立、放大的:term[虚像]{id="physics.optics.virtual-image"}，化妆镜就是这样用的。
- 「镜面成像公式和折射面的一样，要用两边的:term[折射率]{id="physics.optics.refractive-index"}。」反射前后，光在同一种介质里，公式里没有折射率。
- 「球面镜能把所有平行于:term[光轴]{id="physics.optics.optical-axis"}的光都精确地会聚到焦点。」只有近轴的光近似是这样。要让平行光全都精确地会聚到焦点，得用抛物面镜。
