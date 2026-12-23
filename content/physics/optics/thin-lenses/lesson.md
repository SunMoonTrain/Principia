---
id: physics.optics.thin-lenses
title: |
  薄透镜
goal: |
  会用磨镜者公式和薄透镜成像公式求像，并画出成像的光路图。
prerequisites: [physics.optics.paraxial-refraction]
minutes: 43
summary: |
  薄透镜的焦距由两面的半径和折射率决定，像由成像公式算出。
status: reviewed
---

## 这一节要回答的问题

有个人不戴眼镜，半米以外就看不清了。给他戴上两片薄薄的镜片，远处的山立刻清楚了。

摸一摸镜片，前面那一面朝外鼓，和放大镜一样。可是验光单上写着「$-2.00$」，是个负数。

这个负数说的是什么？镜片怎样让他看清远山？两面又该磨成多弯？

## 讲解

### 薄透镜和磨镜者公式

透镜是两个折射面夹着的一块透明物质。通常两面都是球面，或者一面是球面、一面是平面。

光穿过透镜，在两个面上各折射一次。每个面都可以用[球面折射与近轴近似](lesson:physics.optics.paraxial-refraction)里的公式处理，前一个面所成的像，就是后一个面的物。

::anchor{id="def-thin-lens"}
透镜的厚度比两个面的半径、:term[物距]{id="physics.optics.object-distance"}（object distance）和:term[像距]{id="physics.optics.image-distance"}（image distance）都小得多时，可以把两个面看作在同一个位置，这样的透镜叫作:term[薄透镜]{id="physics.optics.thin-lens"}（thin lens）。两个面和:term[光轴]{id="physics.optics.optical-axis"}（optical axis）的交点这时并成一点，叫作:term[光心]{id="physics.optics.optical-center"}（optical center）。

读法：薄透镜就是不计厚度的透镜，距离都从光心量起。

为什么这样定义：忽略厚度以后，透镜只用一个位置和一个:term[焦距]{id="physics.optics.focal-length"}（focal length）来描述。计算和作图都简单得多。眼镜片、放大镜和许多镜头都近似满足。

边界情况：玻璃球的厚度和半径相当，不能当作薄透镜，要逐面计算，见[球面折射与近轴近似](lesson:physics.optics.paraxial-refraction)第 6 题。厚的镜头组也不能，可以用[光线传输矩阵](lesson:physics.optics.ray-transfer-matrices)来算。

::anchor{id="thm-lensmaker"}
定理（:term[磨镜者公式]{id="physics.optics.lensmakers-equation"}，lensmaker's equation）：在:term[近轴近似]{id="physics.optics.paraxial-approximation"}（paraxial approximation）下，:term[折射率]{id="physics.optics.refractive-index"}（refractive index）为$n$的薄透镜放在空气里，光依次射到的两个面半径为$R_1$、$R_2$（按:term[符号规则]{id="physics.optics.sign-convention"}（sign convention），球心在出射一侧，即右边，时为正），它的焦距$f$满足${\frac1f=(n-1)\Bigl(\frac1{R_1}-\frac1{R_2}\Bigr)}$。放在折射率为$n_0$的介质里时，$n-1$换成$\frac{n}{n_0}-1$。

读法：焦距由两样东西决定，一是材料，二是两个面弯得差多少。磨镜片的人照它选半径，公式就因此得名。

:::proof
**证明思路**：第一个面从空气进玻璃，第二个面从玻璃出到空气。透镜很薄，第一个面所成的像，到两个面的距离几乎相同。

这个像在右边时，光还没有会聚就遇到第二个面，它对第二个面是:term[虚物]{id="physics.optics.virtual-object"}（virtual object）。所以物距是${s_2=-s_1'}$。像在左边时，这个式子也对。两个面的成像公式是

$$
\frac1s+\frac{n}{s_1'}=\frac{n-1}{R_1},\qquad -\frac{n}{s_1'}+\frac1{s'}=\frac{1-n}{R_2} .
$$

两式相加，$\frac{n}{s_1'}$消去：

$$
\frac1s+\frac1{s'}=(n-1)\Bigl(\frac1{R_1}-\frac1{R_2}\Bigr) .
$$

令${s\to\infty}$，$s'$就是焦距。放在别的介质里的情形，见第 5 题。
:::

两侧都是空气时，两边的焦距相等。空气里的玻璃透镜分两类：

- 中间厚、边缘薄的叫凸透镜，例如双凸透镜，${R_1>0}$，${R_2<0}$。它的${f>0}$，把平行光会聚到透镜后的:term[焦点]{id="physics.optics.focal-point"}（focal point）上，是会聚透镜（converging lens）。
- 中间薄、边缘厚的叫凹透镜。它的${f<0}$，平行光射出后发散，好像来自透镜前的焦点，是发散透镜（diverging lens）。

### 薄透镜成像公式

::anchor{id="thm-thin-lens"}
定理（:term[薄透镜]{id="physics.optics.thin-lens"}成像公式）：在:term[近轴近似]{id="physics.optics.paraxial-approximation"}下，薄透镜放在空气里，:term[物距]{id="physics.optics.object-distance"}$s$、:term[像距]{id="physics.optics.image-distance"}$s'$和:term[焦距]{id="physics.optics.focal-length"}$f$满足${\frac1s+\frac1{s'}=\frac1f}$，:term[横向放大率]{id="physics.optics.lateral-magnification"}（lateral magnification）${m=-\frac{s'}{s}}$。

读法：物距、像距的倒数加起来是定值。物和像分在透镜两侧时，物移近一些，像就退远一些。像和物的大小之比，就是像距和物距的大小之比。

:::proof
**证明思路**：成像公式在推:term[磨镜者公式]{id="physics.optics.lensmakers-equation"}时已经得到。

放大率用过:term[光心]{id="physics.optics.optical-center"}的光线。薄透镜在光心附近，相当于一块很薄的平行玻璃板。光线穿过时不偏折，侧移也可以不计。所以物的顶端、光心和像的顶端在一条直线上，${\frac ys=-\frac{y'}{s'}}$。
:::

薄透镜的:term[光焦度]{id="physics.optics.optical-power"}（optical power）是${\Phi=\frac1f}$，单位是:term[屈光度]{id="physics.optics.diopter"}（diopter，$\mathrm D$，即$\mathrm m^{-1}$）。验光单上写的就是它。「$-2.50$」是光焦度$-2.50\,\mathrm D$、焦距$-0.40\,\mathrm m$的发散透镜，用来矫正近视。平时说的度数是它的大小的一百倍，这里就是近视 250 度。

几个薄透镜贴在一起，光依次穿过时，前一个透镜所成的像是后一个的物。把成像公式依次相加，中间的像距都消去，得到

$$
\frac1f=\frac1{f_1}+\frac1{f_2}+\cdots .
$$

也就是说，总的光焦度等于各个光焦度之和。

### 作图法

从物体顶端发出的光线里，下面三条的去向最容易确定：

- 平行于:term[光轴]{id="physics.optics.optical-axis"}的光线，折射后过:term[像方焦点]{id="physics.optics.focal-point"}$F'$（发散透镜：反向延长线过透镜前的$F'$）。
- 过:term[光心]{id="physics.optics.optical-center"}的光线，方向不变。
- 过物方焦点$F$的光线（发散透镜：射向透镜后的$F$的光线），折射后平行于光轴。

任取两条，它们（或它们的反向延长线）的交点就是像的顶端。

会聚透镜成什么样的像，取决于物离透镜多远：

| 物的位置 | 像的位置 | 像的性质 | 用途 |
|---|---|---|---|
| 两倍:term[焦距]{id="physics.optics.focal-length"}以外（${s>2f}$） | 另一侧一倍焦距和两倍焦距之间 | 倒立、缩小的:term[实像]{id="physics.optics.real-image"}（real image） | 照相机 |
| 两倍焦距处（${s=2f}$） | 另一侧两倍焦距处 | 倒立、等大的实像 | 原大复印 |
| 一倍焦距和两倍焦距之间（${f<s<2f}$） | 另一侧两倍焦距以外 | 倒立、放大的实像 | 投影仪 |
| 焦点上（${s=f}$） | 无穷远 | 射出平行光 | 探照灯 |
| 一倍焦距以内（${s<f}$） | 同一侧 | 正立、放大的:term[虚像]{id="physics.optics.virtual-image"}（virtual image） | 放大镜 |

对实物，不管离透镜多远，发散透镜都在同一侧成正立、缩小的虚像。会聚的光射向发散透镜时，不在此列。

由:term[光路可逆]{id="physics.optics.reversibility"}（principle of reversibility），把物放到原来实像的位置，像就出现在原来物的位置。这件事可以用来测焦距，见第 6 题。

## 几何图像

![薄透镜的作图法：左边是会聚透镜，物在一倍焦距和两倍焦距之间，平行于光轴的光折射后过像方焦点，过光心的光不偏折，过物方焦点的光折射后平行于光轴，三条光线交于倒立放大的实像；右边是发散透镜，折射光发散，反向延长线交于正立缩小的虚像](thin-lens.svg)

左图的:term[物距]{id="physics.optics.object-distance"}是:term[焦距]{id="physics.optics.focal-length"}的$1.5$倍，:term[像距]{id="physics.optics.image-distance"}是焦距的$3$倍，像倒立、放大到$2$倍。

右图的发散透镜，平行于:term[光轴]{id="physics.optics.optical-axis"}的光折射后发散，它的反向延长线（虚线）过透镜前的:term[焦点]{id="physics.optics.focal-point"}。它和过:term[光心]{id="physics.optics.optical-center"}的光线，交出正立、缩小的:term[虚像]{id="physics.optics.virtual-image"}。

图里的透镜画成一条竖线，两端的箭头表示会聚还是发散。:term[薄透镜]{id="physics.optics.thin-lens"}作图时，折射都画在这条线上。

:::anim{component="function-plot"}
range: { x: [0, 6], y: [-6, 12] }
functions:
  - expr: "x/(x - 1)"
    label: |
      像距$\frac{s'}f$
  - expr: "-1/(x - 1)"
    label: |
      横向放大率$m$
  - expr: "x^2/(x - 1)"
    label: |
      物距加像距$\frac{s+s'}f$
points:
  - x: "2"
    y: "4"
:::

横轴是物距，以焦距为单位，透镜是会聚透镜。

物从远处移近，:term[实像]{id="physics.optics.real-image"}从焦点处向外退，越来越大。物到达焦点时，像在无穷远处。物进入焦距以内，像距、放大率都换了符号，成为正立的虚像。

成实像时，物和像之间的距离是$s+s'$。它在${s=2f}$时最小，等于$4f$，就是图上的圆点。所以屏离物比$4f$近时，无论透镜放在哪里，屏上都接不到清晰的像。

## 例题

### 例 1　双凸透镜

一块双凸透镜用:term[折射率]{id="physics.optics.refractive-index"}$1.50$的玻璃做成，两面的半径都是$15\,\mathrm{cm}$。（1）求:term[焦距]{id="physics.optics.focal-length"}。（2）一个物体放在透镜前$25\,\mathrm{cm}$处，求像的位置和放大率。

**为什么想到这么做**：光从左向右射来。第一个面的球心在右边，${R_1=+15\,\mathrm{cm}}$。第二个面的球心在左边，${R_2=-15\,\mathrm{cm}}$。先用:term[磨镜者公式]{id="physics.optics.lensmakers-equation"}求焦距，再用成像公式。

**推导**：（1）代入磨镜者公式，

$$
\frac1f=(1.50-1)\Bigl(\frac1{15}-\frac1{-15}\Bigr)=\frac{1}{15},\qquad f=15\,\mathrm{cm} .
$$

（2）代入成像公式，

$$
\frac1{s'}=\frac1{15}-\frac1{25}=\frac{2}{75},\qquad s'=37.5\,\mathrm{cm},\qquad m=-\frac{37.5}{25}=-1.5 .
$$

像在透镜另一侧$37.5\,\mathrm{cm}$处，是:term[实像]{id="physics.optics.real-image"}，倒立、放大到$1.5$倍。物在一倍焦距和两倍焦距之间，和表里说的一样。

### 例 2　近视眼镜

一个人不戴眼镜时，最远只能看清眼前$50\,\mathrm{cm}$处的东西。要看清远处，眼镜的:term[光焦度]{id="physics.optics.optical-power"}应该是多少？眼镜和眼睛的距离不计。

**为什么想到这么做**：眼镜要把无穷远处的物体成像在$50\,\mathrm{cm}$处，让眼睛去看这个:term[虚像]{id="physics.optics.virtual-image"}。像和物在同一侧，:term[像距]{id="physics.optics.image-distance"}是$-50\,\mathrm{cm}$。

**推导**：${s\to\infty}$，${s'=-0.50\,\mathrm m}$，所以

$$
\frac1f=\frac1s+\frac1{s'}=0-\frac{1}{0.50}=-2.0\,\mathrm{m^{-1}} .
$$

光焦度是$-2.0\,\mathrm D$，:term[焦距]{id="physics.optics.focal-length"}是$-0.50\,\mathrm m$，是一块发散透镜，就是常说的「200 度」近视眼镜。

开头的人戴的正是它。镜片没有治好眼睛，它只是把远山的像搬到眼前半米处，那里他本来就看得清。

镜片磨成多弯，用:term[磨镜者公式]{id="physics.optics.lensmakers-equation"}算。例如用:term[折射率]{id="physics.optics.refractive-index"}$1.50$的材料，前表面磨成半径$12.5\,\mathrm{cm}$的凸面，${\frac1{R_1}=8.0\,\mathrm{m^{-1}}}$，后表面要满足

$$
0.50\Bigl(8.0-\frac1{R_2}\Bigr)=-2.0,\qquad \frac1{R_2}=12.0,\qquad R_2\approx8.3\,\mathrm{cm} .
$$

半径也是正的，说明两面都朝前鼓，后一面弯得更厉害。所以镜片中间薄、边缘厚。前表面虽然和放大镜一样朝外鼓，起作用的却是两面弯得差多少。

## 常见误区

- 「凸透镜一定成:term[实像]{id="physics.optics.real-image"}。」物在一倍:term[焦距]{id="physics.optics.focal-length"}以内时，凸透镜成正立、放大的:term[虚像]{id="physics.optics.virtual-image"}，放大镜就是这样用的。
- 「透镜换一面朝向光，焦距就变了。」把透镜掉过头，$R_1$、$R_2$交换位置并且都变号，$\frac1{R_1}-\frac1{R_2}$不变，:term[薄透镜]{id="physics.optics.thin-lens"}的焦距不变。
- 「把屏拿走，实像就没有了。」光照样会聚到那里，再散开。眼睛退到像的后面，对着透镜看，就能看见它悬在空中。屏只是把光散射到四面八方，让各个方向的人都看得到。
- 「玻璃凸透镜放到水里，会聚本领不变。」$n-1$要换成$\frac{n}{n_0}-1$，变小了。小了多少，见第 5 题。
