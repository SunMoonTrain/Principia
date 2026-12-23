---
id: physics.optics.reflection-refraction
title: |
  反射定律与折射定律
goal: |
  会用反射定律和折射定律（斯涅耳定律）求光线的方向，并说出折射率的含义。
prerequisites: []
minutes: 54
summary: |
  反射角等于入射角，折射角由入射角和两侧折射率决定。
status: reviewed
---

## 这一节要回答的问题

泳池边的牌子写着水深 2.0 米。站在池边竖直往下看，池底却像只有一米半深。水很清，池底看得清清楚楚，那半米到哪里去了？

把一根筷子斜插进水里，它又像在水面处折了一下。筷子当然没有折。折了的是什么？

## 讲解

### 光线

阳光从窗缝射进暗屋，在空气里的灰尘上照出一条笔直的光束。影子的边缘和小孔成像也说明，光在均匀的透明物质里走直线。

::anchor{id="def-ray"}
表示光往哪里走的带箭头的线，叫作光线（light ray）。在均匀的透明物质里光沿直线传播，光线是直线。

读法：光线画的是光走的路，不是一根真的细丝。

为什么这样定义：可见光的波长只有约$0.4$到$0.7\,\mu\mathrm m$。镜子、透镜、:term[光阑]{id="physics.optics.aperture-stop"}（aperture stop）这些东西比波长大得多，光的波动性显不出来。只问光往哪里走就够了，几何光学的各节都这样处理。

边界情况：小孔、狭缝小到和波长相当时，光会绕进几何阴影里，光线的说法不再适用（见[单缝衍射](lesson:physics.optics.single-slit-diffraction)）。物质不均匀时，光线可以是弯的（见[渐变折射率与光线弯曲](lesson:physics.optics.graded-index)）。

### 反射定律

光斜射到平静的水面、玻璃上，一部分回到原来的介质（medium）里，这是反射。一部分进入另一种介质，方向发生偏折，这是折射。描述它们，要先定好从哪里量角度。

::anchor{id="def-incidence"}
光线射到两种介质的界面上，过入射点垂直于界面的直线叫作法线（normal）。入射光线和法线确定的平面叫作入射面（plane of incidence）。入射光线、反射光线、折射光线和法线的夹角，分别叫作入射角（angle of incidence）、反射角（angle of reflection）和折射角（angle of refraction）。

读法：角度都从法线量起，不从界面量起。

为什么这样定义：界面可以是弯的，例如透镜的球面。从入射点的法线量角，在每一点都有同样的基准。

边界情况：光垂直射到界面上时，三个角都是零。这时入射光线和法线重合，入射面不唯一。入射角接近$90^\circ$时，光几乎贴着界面射来（掠射，grazing incidence）。

::anchor{id="thm-reflection"}
定理（:term[反射定律]{id="physics.optics.law-of-reflection"}，law of reflection）：光射到光滑的界面上，反射光线在入射面内，和入射光线分居法线两侧，反射角等于入射角，${\theta_1'=\theta_1}$。

:::proof
**证明思路**：这是实验总结出的定律。把光看成波，也能推出它，作图的办法和下面折射那里一样。只是反射光和入射光在同一种介质里，速度相同，图里的两个直角三角形全等（第 5 题）。
:::

读法：光怎样斜着来，就怎样斜着去，只是换到法线的另一边。

边界情况：磨砂的金属表面是粗糙的。每一小块仍照这条定律反射，可是各小块的法线朝向不同，光就散向四面八方，照不出像。

平面镜前一点$S$发出的光，经镜面反射后，每条反射光线反向延长，都经过镜后和$S$对称的一点$S'$（第 5 题）。眼睛收到这些光，就觉得它们是从$S'$发出的，「镜子里的像」就在那里。镜子后面其实没有光，这样的像是:term[虚像]{id="physics.optics.virtual-image"}（virtual image，见[球面折射与近轴近似](lesson:physics.optics.paraxial-refraction)）。

所以像和物体关于镜面对称，大小相同，离镜面一样远。你举起右手，镜中的像举起的看上去是左手。

### 折射定律

光从空气斜射进水里，在水面处偏向法线。从水里斜射出来，又偏离法线。偏多少，要看光在两种介质里跑得多快。

::anchor{id="def-refractive-index"}
真空中的光速$c$和光在介质里的速度$v$之比${n=\frac cv}$，叫作这种介质的:term[折射率]{id="physics.optics.refractive-index"}（refractive index）。

读法：$n$越大，光在这种介质里跑得越慢。

为什么这样定义：下面会看到，入射角给定时，光在界面上偏折多少，只由两边的$n$决定。可见光在水、玻璃这些透明物质里都比在真空里慢，${n>1}$。

1850 年，傅科（Léon Foucault）用旋转镜比较光在水里和空气里的速度，证实光在水里更慢。这和用波动解释折射得到的预言一致。

真空的$n$是$1$。空气约为$1.0003$，一般当作$1$。另外几种常用的数，对黄光约是：

- 水，$1.33$。
- 普通玻璃，$1.5$。
- 钻石，$2.42$。

边界情况：这里的$v$是波峰前进的速度，也就是:term[相速度]{id="physics.oscillations-waves.phase-velocity"}（phase velocity）。同一种介质，对不同颜色的光$n$略有不同（见[棱镜与色散](lesson:physics.optics.prisms-dispersion)）。有些晶体里，光速还随方向变，只用一个$n$说不清（见[双折射与波片](lesson:physics.optics.birefringence)）。

光从一种介质进入另一种，频率不变。每秒有多少个波峰到达界面，就有多少个波峰离开。速度变成$\frac cn$，波长也就变成真空中的$\frac1n$。例如真空中波长$589\,\mathrm{nm}$的黄光，在水里的波长只有约$443\,\mathrm{nm}$。

::anchor{id="thm-snell"}
定理（:term[折射定律]{id="physics.optics.law-of-refraction"}，law of refraction）：光射到两种均匀、各向同性（isotropic，光速和方向无关）的透明介质的光滑界面上。有折射光线时，它在入射面内，和入射光线分居法线两侧，入射角$\theta_1$和折射角$\theta_2$满足${n_1\sin\theta_1=n_2\sin\theta_2}$，$n_1$、$n_2$分别是入射一侧和折射一侧介质的折射率。这个关系也叫斯涅耳定律（Snell's law）。

:::proof
**证明思路**：把光看成波。同一时刻振动步调相同的点连成的面，是:term[波阵面]{id="physics.optics.wavefront"}（wavefront）。平行光的波阵面是平面，和光线垂直。所以波阵面和界面的夹角，等于光线和法线的夹角。

看下面的右图。波阵面$AB$斜着射到界面上，$A$先到。$B$点的光再走$v_1t$，到达界面上的$B'$。

同一段时间里，$A$点的光在介质 2 里走了$v_2t$，到了$A'$。新的波阵面是$A'B'$。直角三角形$ABB'$和$AA'B'$共用斜边$AB'$，所以

$$
v_1t=AB'\sin\theta_1,\qquad v_2t=AB'\sin\theta_2 .
$$

两式相除，再用${v=\frac cn}$，得

$$
\frac{\sin\theta_1}{\sin\theta_2}=\frac{v_1}{v_2}=\frac{n_2}{n_1} .
$$
:::

读法：光斜着进到折射率较大的介质里，${\sin\theta_2<\sin\theta_1}$，折射光线偏向法线。反过来就偏离法线。两边折射率一样时，光照直走。

边界情况：光从水、玻璃射向空气，入射角可以大到${\sin\theta_1>\frac{n_2}{n_1}}$。这时折射定律给不出折射角，光全部反射回来（见[全反射与光纤](lesson:physics.optics.total-internal-reflection)）。

折射定律的发现几经周折。

- 约 984 年，伊本·萨赫勒（Ibn Sahl）在《论点火镜和透镜》里，就用它设计透镜。
- 1602 年前后，英国的哈里奥特（Thomas Harriot）找到它，没有发表。
- 1621 年，荷兰的斯涅耳（Willebrord Snellius）又独自找到它，也没有发表。
- 1637 年，笛卡儿（René Descartes）在《屈光学》里把它公开发表。

英语里用的名字是斯涅耳定律，法国常用斯涅耳-笛卡儿定律这个名字。

光射到界面上时，反射和折射通常同时发生。光垂直射到玻璃上，每个表面约有$4\%$反射回来。夜里窗玻璃上能看到屋里的影子，就是这个缘故。反射和折射各占多少，由菲涅耳公式（Fresnel equations）给出（见[界面上的反射与折射：菲涅耳公式](lesson:physics.electromagnetism.fresnel-equations)）。

### 光路可逆

::anchor{id="thm-reversibility"}
定理（:term[光路可逆]{id="physics.optics.reversibility"}，principle of reversibility）：光沿某条路径从$A$传到$B$，那么从$B$沿这条路径反向射出的光，也会沿同一条路径传到$A$。

:::proof
**证明思路**：一段一段地看。在均匀介质里走的直线，反过来还是直线。:term[反射定律]{id="physics.optics.law-of-reflection"}里入射角和反射角相等，交换两者不变。

:term[折射定律]{id="physics.optics.law-of-refraction"}${n_1\sin\theta_1=n_2\sin\theta_2}$交换两边，形式也不变。每一段反过来都成立，整条路径也就成立。
:::

读法：光走得过去，就能照原路走回来。

边界情况：这条定理只说路线，不说到了多少光。光在每个界面上通常都要分成反射、折射两支，反着走时也一样。

水里和岸上互相看，就要用到它（第 7 题）。透镜成像时把物和像交换位置，光路照样成立（见[薄透镜](lesson:physics.optics.thin-lenses)）。

## 几何图像

![左边是光线射到两种介质的界面上，一部分反射、一部分折射，入射角、反射角、折射角都从法线量起；右边是用波阵面推折射定律：B 走到界面上的 B′ 时，A 发出的光在下面的介质里只走了较短的 AA′，新的波阵面 A′B′ 和界面的夹角变小，光线偏向法线](reflection-refraction.svg)

左图里下面的介质:term[折射率]{id="physics.optics.refractive-index"}较大，${n_2=1.5n_1}$。入射角和反射角都是$50^\circ$，折射角约$30.7^\circ$。

右图画的是同一束光的两条光线，虚线是两个时刻的:term[波阵面]{id="physics.optics.wavefront"}。$BB'$和$AA'$是同一段时间里，光在两种介质里走过的路程。后者短，波阵面就转了一个角度，光线跟着偏向法线。

:::anim{component="function-plot"}
range: { x: [0, 90], y: [0, 90] }
functions:
  - expr: "asin(sin(x*pi/180)/r)*180/pi"
    label: |
      折射角$\theta_2$
  - expr: "x"
    label: |
      反射角，等于入射角
points:
  - x: "asin(r)*180/pi"
    y: "90"
sliders:
  - name: r
    min: 0.4
    max: 2.5
    step: 0.01
    default: 1.33
    label: |
      折射率之比$\frac{n_2}{n_1}$
:::

横轴是入射角（图上写作 x），纵轴是折射角和反射角（图上写作 y），都以度为单位。拖动滑块，分两种情形看：

- ${\frac{n_2}{n_1}>1}$，例如从空气射进水里，约是$1.33$。折射角比入射角小。入射角到$90^\circ$时，折射角也只到$\arcsin\frac{n_1}{n_2}$。
- ${\frac{n_2}{n_1}<1}$。折射角比入射角大。入射角到某个值时，折射角已经是$90^\circ$（图上的点）。曲线在那里断开，入射角再大就没有折射光。

入射角小时，曲线近似是直线${\theta_2\approx\frac{n_1}{n_2}\theta_1}$。

## 例题

### 例 1　阳光射进湖里

一束阳光从空气以$45^\circ$的入射角射到平静的湖面上。水的:term[折射率]{id="physics.optics.refractive-index"}取$1.33$，空气的取$1$。求反射角、折射角，以及反射光线和折射光线之间的夹角。

**为什么想到这么做**：反射角由:term[反射定律]{id="physics.optics.law-of-reflection"}直接得出。折射角用:term[折射定律]{id="physics.optics.law-of-refraction"}，空气一侧${n_1=1}$。

**推导**：反射角${\theta_1'=45^\circ}$。由折射定律，

$$
\sin\theta_2=\frac{\sin45^\circ}{1.33}\approx\frac{0.7071}{1.33}\approx0.5317,\qquad \theta_2\approx32.1^\circ .
$$

反射光线在水面上方，和水面成$45^\circ$。折射光线在水面下方，和水面成${90^\circ-32.1^\circ=57.9^\circ}$。两者在法线的同一侧，夹角是${45^\circ+57.9^\circ=102.9^\circ}$。

阳光在水面处拐了约$13^\circ$，水下的光线比水上的陡。

### 例 2　池底有多深

泳池深$2.0\,\mathrm m$，池水的:term[折射率]{id="physics.optics.refractive-index"}取$1.33$。站在池边几乎竖直往下看，池底看上去有多深？

**为什么想到这么做**：眼睛不知道光拐过弯。它把射进来的光线照直往回延长，交点就是看到的位置。光线接近竖直，角度都很小，可以用${\tan\theta\approx\sin\theta}$。

**推导**：池底一点$P$发出的光，以很小的角$\theta_2$射到水面，折射后以$\theta_1$进入空气。由:term[折射定律]{id="physics.optics.law-of-refraction"}，${1.33\sin\theta_2=\sin\theta_1}$。

设光射出水面的那一点，离$P$的正上方$x$。真实深度是$h$，看到的深度是$h'$。那么${x=h\tan\theta_2=h'\tan\theta_1}$，所以

$$
h'=h\,\frac{\tan\theta_2}{\tan\theta_1}\approx h\,\frac{\sin\theta_2}{\sin\theta_1}=\frac h{1.33}\approx1.5\,\mathrm m .
$$

开头少掉的半米就在这里。光在水面处拐了弯，眼睛却照直往回找，把池底看高了。

斜插的筷子也是这样。浸在水里的每一点都被看高了，越深的地方看高得越多。水下的一段就像往上翘，和水上的一段接不成直线。折了的是光线，不是筷子。

这个数只管几乎竖直往下看的时候。斜着看时角度不小，上面的近似不再成立。

## 常见误区

- 「光从空气射进水里，速度变慢，频率也变低。」频率由光源决定，在界面上不变。变的是速度和波长。
- 「折射角总比入射角小。」光斜射进:term[折射率]{id="physics.optics.refractive-index"}较大的介质时才这样。从水斜射向空气，折射角比入射角大。
- 「平面镜里的像在镜面上。」像在镜后，离镜面和物体离镜面一样远。人站在镜前$1\,\mathrm m$，像离人$2\,\mathrm m$。
- 「光射到透明的玻璃上就全透过去了。」玻璃的每个表面一般都要反射一部分光，垂直射入时约是$4\%$。
