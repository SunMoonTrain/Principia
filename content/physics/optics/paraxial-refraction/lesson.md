---
id: physics.optics.paraxial-refraction
title: |
  球面折射与近轴近似
goal: |
  会用近轴近似推出单个球面的折射成像公式，并使用符号规则。
prerequisites: [physics.optics.reflection-refraction, math.calculus.differentials]
minutes: 57
summary: |
  近轴光线经过一个球面会聚成像，像的位置由一个公式算出。
status: reviewed
---

## 这一节要回答的问题

圆鱼缸的正中央停着一条小鱼。从外面看，它还在正中央，一点没有靠近，却比实际大了约三成。

奇怪的是，从球心射出的光垂直穿过水面，方向一点也不变。方向没有变，鱼是怎么变大的？

放大镜、照相机的镜头、眼睛的角膜，也都靠弯曲的表面成像。一个球面怎样把从一点发出的光会聚到另一点？像在哪里、有多大，是正立还是倒立？

## 讲解

### 光轴和近轴光线

鱼缸的壁、镜头的表面，都可以当作球面的一部分。球面两侧是两种介质，球面的半径是$R$，球心是$C$。这样的一块球面通常做成圆形，绕正中的一条直线转动，样子不变。所以只要在过这条直线的一个平面里讨论光线就够了。

::anchor{id="def-optical-axis"}
折射面这一块球面正中的一点叫作顶点（vertex），过球心和顶点的直线叫作:term[光轴]{id="physics.optics.optical-axis"}（optical axis）。几个球面组成的系统，各个球面的球心都在同一条直线上时，这条直线叫作系统的光轴。

读法：光轴就是整个系统的对称轴。

为什么这样定义：沿光轴射来的光，垂直射到每个球面上，一点也不偏折。别的光线偏折多少，都可以和它比。

边界情况：平面没有球心。和平面垂直的任何一条直线，都可以当作它的光轴。

::anchor{id="def-paraxial"}
和光轴的夹角很小、离光轴也很近（和球面的半径比）的光线，叫作:term[近轴光线]{id="physics.optics.paraxial-ray"}（paraxial ray）。只考虑近轴光线，把角度的正弦、正切都换成角度本身（用弧度），这种处理叫作:term[近轴近似]{id="physics.optics.paraxial-approximation"}（paraxial approximation）。

读法：只管贴着光轴、几乎和它平行的光。

为什么这样定义：在零附近，$\sin\theta$和$\tan\theta$的线性近似（linear approximation）都是$\theta$，见[微分与线性近似](lesson:math.calculus.differentials)。角度小时，这样换几乎没有误差。例如角度是$2^\circ$时，把正弦换成角度只差约万分之二。

有了这个近似，从光轴上一点发出的光线，经过球面后会聚到同一点，像才清晰。下面的定理就说这件事。

边界情况：离光轴远、斜得厉害的光线不满足这个近似，下面的公式管不着它们。这时会怎样，见第 8 题。怎样补救，见[像差](lesson:physics.optics.aberrations)。

### 物和像

::anchor{id="def-image"}
从物体上一点（物点，object point）发出的光，经过光学系统以后如果会聚于一点，这一点叫作像点（image point），所成的像叫作:term[实像]{id="physics.optics.real-image"}（real image）。如果射出的光并不会聚，只是它们的反向延长线交于一点，这一点也叫作像点，所成的像叫作:term[虚像]{id="physics.optics.virtual-image"}（virtual image）。

读法：实像那里，光真的到了。虚像那里，光只是看上去从那里来。

为什么这样定义：实像处真有光会聚，在那里放一张纸，就能接住它。虚像处没有光会聚，纸上接不到。可是眼睛把射来的光反向延长，照样看得见。

平面镜里的像就是虚像，见[反射定律与折射定律](lesson:physics.optics.reflection-refraction)。

边界情况：射出的光互相平行时，光不会聚，反向延长线也没有交点。这时说像在无穷远处。

### 符号规则

物可以远、可以近，球面可以凸、可以凹，像可以实、可以虚。约定好正负，一个公式就能管所有情形。

::anchor{id="def-sign-convention"}
几何光学成像的各节约定：光从左向右射来，距离都从顶点量起，物、像在:term[光轴]{id="physics.optics.optical-axis"}上方时高度为正。物点在入射一侧时:term[物距]{id="physics.optics.object-distance"}（object distance）$s$为正，像点在出射一侧（折射时在右边，反射时在左边）时:term[像距]{id="physics.optics.image-distance"}（image distance）$s'$为正，球心在出射一侧时半径$R$为正，反过来都为负。这一套约定叫作:term[符号规则]{id="physics.optics.sign-convention"}（sign convention）。射来的光正会聚向一点，还没有会聚就遇到了球面，这一点叫作:term[虚物]{id="physics.optics.virtual-object"}（virtual object），它不在入射一侧，物距为负。

读法：实物、:term[实像]{id="physics.optics.real-image"}的距离都是正的，虚物、:term[虚像]{id="physics.optics.virtual-image"}的距离都是负的。

拿两种情形试一试，光都从左向右走：

- 光从空气射向玻璃棒凸出来的一端。球心在玻璃里，在右边，是出射一侧，${R>0}$。
- 光从鱼缸里射向外面的空气。球心在水里，在左边，是入射一侧，${R<0}$。

边界情况：几个折射面连在一起时，前一个面射出的光，常常正会聚向后一个面的后方。会聚的那一点就是后一个面的虚物。几块透镜连在一起时也一样，见[透镜组与光学仪器](lesson:physics.optics.optical-instruments)。

### 单个球面的成像公式

::anchor{id="thm-single-surface"}
定理（单个球面的折射成像公式）：在:term[近轴近似]{id="physics.optics.paraxial-approximation"}下，:term[折射率]{id="physics.optics.refractive-index"}（refractive index）为$n_1$、$n_2$的两种介质以半径为$R$的球面分界，光从$n_1$一侧射来，:term[光轴]{id="physics.optics.optical-axis"}上:term[物距]{id="physics.optics.object-distance"}为$s$的物点成像在:term[像距]{id="physics.optics.image-distance"}$s'$处，${\frac{n_1}{s}+\frac{n_2}{s'}=\frac{n_2-n_1}{R}}$，和光线射到球面上的高度无关。

读法：右边只由球面和两种介质决定，和物放在哪里无关。所以物挪了地方，左边一项变小，另一项就变大，总和不变。

:::proof
**证明思路**：如几何图像里的图。从物点$O$射出的光线和光轴成$\alpha$，射到球面上的$P$点。$P$离光轴的高是$h$。

法线$CP$和光轴成$\beta$，折射光线和光轴成$\gamma$。由三角形的外角，入射角$\theta_1$和折射角$\theta_2$是

$$
\theta_1=\alpha+\beta,\qquad \theta_2=\beta-\gamma .
$$

近轴时，:term[折射定律]{id="physics.optics.law-of-refraction"}（law of refraction）写成${n_1\theta_1=n_2\theta_2}$。代进去，整理得

$$
n_1\alpha+n_2\gamma=(n_2-n_1)\beta .
$$

$P$点正下方的垂足和顶点几乎重合，中间的一小段不计。于是

$$
\alpha\approx\frac hs,\qquad \beta\approx\frac hR,\qquad \gamma\approx\frac h{s'} .
$$

代进去，两边除以$h$，就得到公式。$h$消去了，所以从$O$发出的:term[近轴光线]{id="physics.optics.paraxial-ray"}都经过同一点，那一点就是像点。

图里的物距、像距、半径都是正的。别的情形，照:term[符号规则]{id="physics.optics.sign-convention"}给距离和角度加上负号，推法一样。
:::

看${n_2>n_1}$、${R>0}$的情形。球面凸向射来的光，光射进折射率较大的介质：

- 物距大时，像距为正，得到:term[实像]{id="physics.optics.real-image"}。
- 物点离球面太近时，$\frac{n_1}{s}$超过$\frac{n_2-n_1}{R}$，$s'$成了负数。射出的光仍在发散，得到:term[虚像]{id="physics.optics.virtual-image"}。
- 正好在两者之间，$s'$趋于无穷，射出平行光。

平面是${R\to\infty}$的情形，公式变成${s'=-\frac{n_2}{n_1}s}$。水里深$h$的物体，从空气中竖直往下看，像在水面下$\frac{h}{1.33}$处。这和[反射定律与折射定律](lesson:physics.optics.reflection-refraction)例 2 的结果一致。

### 焦点、光焦度和放大率

::anchor{id="def-focal"}
设${n_1\ne n_2}$。平行于:term[光轴]{id="physics.optics.optical-axis"}射来的光（${s\to\infty}$）经过球面以后，会聚于（或者反向延长线交于）一点$F'$，另有一点$F$，物点（可以是:term[虚物]{id="physics.optics.virtual-object"}）在那里时，射出的光平行于光轴（${s'\to\infty}$）。这两点都叫作:term[焦点]{id="physics.optics.focal-point"}（focal point），$F'$是像方焦点，$F$是物方焦点。它们的:term[像距]{id="physics.optics.image-distance"}和:term[物距]{id="physics.optics.object-distance"}，${f_2=\frac{n_2R}{n_2-n_1}}$、${f_1=\frac{n_1R}{n_2-n_1}}$，叫作:term[焦距]{id="physics.optics.focal-length"}（focal length），分别是像方焦距和物方焦距。

读法：在成像公式里让$s$趋于无穷，得到$f_2$。让$s'$趋于无穷，得到$f_1$。

为什么这样定义：太阳这样远的物体，发来的光几乎平行。焦距为正时，它就成像在像方焦点上。反过来，放在物方焦点上的点光源，射出的光变成平行光。

两个焦距之比是${\frac{f_2}{f_1}=\frac{n_2}{n_1}}$。球面两侧的介质不同，两个焦距就不相等。

边界情况：$n_2-n_1$和$R$一正一负时，两个焦距都是负的。例如光从玻璃射向空气，球面凸向玻璃一侧。这时平行光射出后发散，像是从球面前方的一点（虚焦点，virtual focus）发出的。

::anchor{id="def-power"}
${\Phi=\frac{n_2-n_1}{R}}$叫作球面的:term[光焦度]{id="physics.optics.optical-power"}（optical power），单位是$\mathrm m^{-1}$，叫作:term[屈光度]{id="physics.optics.diopter"}（diopter，D）。

读法：$\Phi$为正，球面使光会聚。$\Phi$为负，球面使光发散。$|\Phi|$越大，偏折得越厉害。

为什么这样定义：成像公式的右边正是$\Phi$，两个焦距也由它定：

$$
\frac{n_1}{s}+\frac{n_2}{s'}=\Phi,\qquad f_1=\frac{n_1}\Phi,\qquad f_2=\frac{n_2}\Phi .
$$

它还有一个好处。贴在一起的几个折射面、几个:term[薄透镜]{id="physics.optics.thin-lens"}（thin lens），光焦度可以相加，见[薄透镜](lesson:physics.optics.thin-lenses)。

边界情况：平面的光焦度是零。两侧是同一种介质时，球面对光没有作用，光焦度也是零。

::anchor{id="thm-magnification"}
定理（像的大小）：垂直于光轴的小物体成像时，像高$y'$和物高$y$之比${m=\frac{y'}{y}}$叫作:term[横向放大率]{id="physics.optics.lateral-magnification"}（lateral magnification）。在:term[近轴近似]{id="physics.optics.paraxial-approximation"}下，单个球面成像时${m=-\frac{n_1s'}{n_2s}}$。

读法：${m<0}$时像是倒立的，${m>0}$时是正立的。${|m|>1}$时像比物大。

:::proof
**证明思路**：看从物体顶端射向顶点$V$的光线。$V$点的法线就是光轴。近轴时，入射角约为$\frac ys$，折射角约为$-\frac{y'}{s'}$，像在光轴下方时${y'<0}$。由${n_1\theta_1=n_2\theta_2}$，

$$
n_1\frac ys=-n_2\frac{y'}{s'} .
$$

整理即得。
:::

实物成:term[实像]{id="physics.optics.real-image"}时，$s$、$s'$都为正，$m$是负的。所以单个折射面给实物成的实像，都是倒立的。

## 几何图像

![单个球面折射成像：轴上的物点 O 发出的光线射到球面上的 P 点，按折射定律偏折后和光轴交于像点 I；α、β、γ 分别是入射光线、法线、折射光线和光轴的夹角，物距 s、像距 s′、半径 R 都从顶点 V 量起](single-surface.svg)

图里左边是空气，右边的介质按${n_2=2.0}$画，球面凸向射来的光。:term[物距]{id="physics.optics.object-distance"}、:term[像距]{id="physics.optics.image-distance"}、半径按:term[符号规则]{id="physics.optics.sign-convention"}都是正的。

为了看清各个角，光线画得离:term[光轴]{id="physics.optics.optical-axis"}比较远，偏折按精确的:term[折射定律]{id="physics.optics.law-of-refraction"}画。近轴时，这些角都小得多。

:::anim{component="function-plot"}
range: { x: [0, 10], y: [-10, 12] }
functions:
  - expr: "q/((q - 1) - 1/x)"
    label: |
      像距$\frac{s'}R$
  - expr: "q/(q - 1)"
    label: |
      像方焦距$\frac{f_2}R$
points:
  - x: "1/(q - 1)"
    y: "0"
sliders:
  - name: q
    min: 1.1
    max: 2.5
    step: 0.01
    default: 1.5
    label: |
      折射率之比$\frac{n_2}{n_1}$
:::

横轴是物距，纵轴是像距，都以半径$R$为单位。球面凸向射来的光（${R>0}$），右边的:term[折射率]{id="physics.optics.refractive-index"}较大。

物点从很远处向球面靠近，像从:term[像方焦点]{id="physics.optics.focal-point"}（水平直线所在的高度）向远处退去。物点到达物方焦点（横轴上的圆点）时，像在无穷远处。物点再近，像距变成负的，得到:term[虚像]{id="physics.optics.virtual-image"}。

两种介质的折射率之比越大，两个:term[焦距]{id="physics.optics.focal-length"}都越短。

## 例题

### 例 1　玻璃棒的半球形端面

一根:term[折射率]{id="physics.optics.refractive-index"}$1.50$的长玻璃棒，一端磨成半径$2.0\,\mathrm{cm}$的凸半球面，放在空气里。轴上离端面顶点$8.0\,\mathrm{cm}$处有一个小物体，高$1.0\,\mathrm{mm}$。求像的位置和大小。

**为什么想到这么做**：光从空气射向玻璃，${n_1=1}$，${n_2=1.50}$。球心在玻璃一侧，即出射一侧，按:term[符号规则]{id="physics.optics.sign-convention"}${R=+2.0\,\mathrm{cm}}$。物体在入射一侧，:term[物距]{id="physics.optics.object-distance"}${s=+8.0\,\mathrm{cm}}$。

**推导**：代入成像公式，

$$
\frac{1}{8.0}+\frac{1.50}{s'}=\frac{1.50-1}{2.0},\qquad \frac{1.50}{s'}=0.250-0.125=0.125 .
$$

所以${s'=12.0\,\mathrm{cm}}$，像在玻璃里离顶点$12.0\,\mathrm{cm}$处，是:term[实像]{id="physics.optics.real-image"}。再求放大率：

$$
m=-\frac{1\times12.0}{1.50\times8.0}=-1.0 .
$$

像高$1.0\,\mathrm{mm}$，倒立，和物一样大。光在玻璃里就已经会聚了，棒要比$12\,\mathrm{cm}$长，才成得了这个像。

### 例 2　鱼缸中央的鱼

一个球形鱼缸半径$15\,\mathrm{cm}$，玻璃壁很薄、可以不计，水的:term[折射率]{id="physics.optics.refractive-index"}取$1.33$。一条小鱼在鱼缸的正中央。从外面正对着看，鱼在哪里、放大了多少？

**为什么想到这么做**：光从鱼出发，经过水和空气的球面射进眼睛，${n_1=1.33}$，${n_2=1}$。鱼在球心，:term[物距]{id="physics.optics.object-distance"}${s=15\,\mathrm{cm}}$。球心在水这一侧，即入射一侧，所以${R=-15\,\mathrm{cm}}$。

**推导**：代入成像公式，

$$
\frac{1.33}{15}+\frac{1}{s'}=\frac{1-1.33}{-15},\qquad \frac1{s'}=\frac{0.33-1.33}{15}=-\frac1{15} .
$$

所以${s'=-15\,\mathrm{cm}}$，像在入射一侧离顶点$15\,\mathrm{cm}$处，正好还在球心，是:term[虚像]{id="physics.optics.virtual-image"}。放大率是

$$
m=-\frac{1.33\times(-15)}{1\times15}=1.33 .
$$

鱼看上去位置不变、正立，大了约三成。

开头的问题可以回答了。从球心发出的光沿半径射到球面上，不偏折，所以球心那一点的像就在原处。

可是鱼头、鱼尾不在球心。从它们射向顶点的光，斜着穿过水面，射出后偏离法线，张开的角变大。大了三成的，是鱼头和鱼尾之间的距离。

## 常见误区

- 「:term[物距]{id="physics.optics.object-distance"}、:term[像距]{id="physics.optics.image-distance"}总是正的。」按:term[符号规则]{id="physics.optics.sign-convention"}，:term[虚像]{id="physics.optics.virtual-image"}的像距、:term[虚物]{id="physics.optics.virtual-object"}的物距都是负的，代进公式时要带着符号。
- 「平行光从左边射来、从右边射来，会聚的地方离顶点一样远。」球面两侧的:term[折射率]{id="physics.optics.refractive-index"}不同时，两个:term[焦距]{id="physics.optics.focal-length"}不相等，所以不一样远。
- 「:term[近轴近似]{id="physics.optics.paraxial-approximation"}只是为了算起来方便，不用它，公式也一样成立。」证明里$h$能消去，靠的正是这个近似。不用它，$h$一般就留在式子里，不同高度的光线要一条一条地算（第 8 题）。
- 「凸向入射光的球面总会使光会聚。」光射进折射率较大的介质时才是这样。从玻璃射向空气时，凸向玻璃一侧的球面使光发散。
