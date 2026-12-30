---
id: physics.optics.huygens-principle
title: |
  惠更斯原理
goal: |
  会用惠更斯原理由次波推出反射定律和折射定律。
prerequisites: [physics.optics.reflection-refraction, physics.oscillations-waves.waves-in-3d]
minutes: 43
summary: |
  波阵面上每一点都发出次波，次波朝前的包络就是新的波阵面。
status: reviewed
---

## 这一节要回答的问题

外海的浪涌过来，方向有正有斜。可是站在平缓的沙滩上看，靠岸的浪头大多和岸线差不多平行。没有什么东西在岸边推着浪转身，它是怎么转过来的？

光从空气射进水里，也会转一个方向。知道波一步步怎样向前传，能不能推出它转多少？

## 讲解

### 波阵面

点波源发出的波向四面八方传开，振动状态相同的各点连起来，是一个个球面。离波源很远时，一小块球面几乎是平面（见[平面波与球面波](lesson:physics.oscillations-waves.waves-in-3d)）。

::anchor{id="def-wavefront"}
波传播时，同一时刻振动相位（phase）相同的各点连成的面，叫作:term[波阵面]{id="physics.optics.wavefront"}（wavefront）。

读法：同一批振动此刻到了哪些地方，把它们连成一片。水面上的一道浪头，就是一条看得见的波阵面。

为什么这样定义：波阵面记录了波此刻传到了哪里，下一刻它移到哪里，波就传到哪里。在各向同性的介质里，波沿着垂直于波阵面的方向前进，光线就是沿这个方向画的线。

边界情况：方解石这类晶体里，光在不同方向上的速度不同，光线可以不和波阵面垂直（见[双折射与波片](lesson:physics.optics.birefringence)）。

### 惠更斯原理

::anchor{id="def-huygens"}
:term[波阵面]{id="physics.optics.wavefront"}上的每一点都可以看作发出球面波（spherical wave）的波源。这些球面波叫作:term[次波]{id="physics.optics.secondary-wavelet"}（secondary wavelet），以波在那一点的速度向外传播。经过一段时间，和所有次波都相切、又在朝前一侧的包络面（envelope），就是新的波阵面。这叫作:term[惠更斯原理]{id="physics.optics.huygens-principle"}（Huygens' principle）。

读法：波阵面上每一点都往外长出一个小球面。这些小球面最靠前的地方连成一片，就是波下一刻到的地方。各处的波速不一样时，这一步要取得很短。

为什么这样定义：它给出了一个作图的规则。知道此刻的波阵面和各处的波速，就能一步步画出以后的波阵面。:term[反射定律]{id="physics.optics.law-of-reflection"}（law of reflection）、:term[折射定律]{id="physics.optics.law-of-refraction"}（law of refraction）都能这样推出来，见下面两个定理。光在均匀介质里为什么走直线，也能这样说明，见第 5 题。

惠更斯（Christiaan Huygens）在 1678 年提出这个想法，1690 年发表在《光论》（Traité de la Lumière）里。

边界情况：次波向后也传，作图时却只取朝前的包络，因为实际的波并不向后传。为什么不向后传，惠更斯原理说明不了。

1818 年前后，菲涅耳（Augustin-Jean Fresnel）让次波互相:term[干涉]{id="physics.optics.interference"}（interference），解释了光怎样绕过障碍物，见[单缝衍射](lesson:physics.optics.single-slit-diffraction)。他假定次波越偏离前进的方向越弱，向后为零。1882 年，基尔霍夫（Gustav Kirchhoff）由波动方程推出了次波的强弱怎样随方向变化，向后的一份果然是零。

### 由次波推出反射定律

::anchor{id="thm-huygens-reflection"}
定理（由:term[惠更斯原理]{id="physics.optics.huygens-principle"}推出:term[反射定律]{id="physics.optics.law-of-reflection"}）：平面波（plane wave）射到平面镜上，反射波仍是平面波，反射角等于入射角。

读法：波的一头先碰到镜面，先往回走。另一头后到，后往回走。走得一样快，所以来去的倾斜也一样。

:::proof
**证明思路**：:term[波阵面]{id="physics.optics.wavefront"}$AB$斜着射到镜面上，$A$点先到。$B$点的波再走$vt$，到达镜面上的$B'$。这段时间里，$A$点发出的:term[次波]{id="physics.optics.secondary-wavelet"}在原来的介质里也走了$vt$。

从$B'$作这个次波的切线，就是反射波的波阵面。两段路一样长，两个波阵面和镜面的夹角就相等，也就是反射角等于入射角。三角形怎样全等，见[反射定律与折射定律](lesson:physics.optics.reflection-refraction)第 5 题。中间各点的次波又怎样，见本节第 5 题。
:::

### 由次波推出折射定律

::anchor{id="thm-huygens-refraction"}
定理（由:term[惠更斯原理]{id="physics.optics.huygens-principle"}推出:term[折射定律]{id="physics.optics.law-of-refraction"}）：平面波穿过平的界面，从波速为$v_1$的介质进入波速为$v_2$的介质，入射角$\theta_1$和折射角$\theta_2$满足$\frac{\sin\theta_1}{\sin\theta_2}=\frac{v_1}{v_2}$。用:term[折射率]{id="physics.optics.refractive-index"}（refractive index）$n=\frac cv$写，就是$n_1\sin\theta_1=n_2\sin\theta_2$。

读法：波在哪一边走得慢，那一边的角就小。

:::proof
**证明思路**：:term[波阵面]{id="physics.optics.wavefront"}$AB$斜着射到界面上，$A$点先到，见下面的图。$B$点的波在第一种介质里再走$v_1t$，到达界面上的$B'$。同一段时间里，$A$点的:term[次波]{id="physics.optics.secondary-wavelet"}进了第二种介质，半径是$v_2t$。

从$B'$作次波的公切线$A'B'$，就是折射波的波阵面。作不出切线的情形，见第 4 题。

波阵面和界面的夹角，等于光线和法线的夹角。所以在直角三角形$ABB'$和$AA'B'$里，

$$
v_1t=AB'\sin\theta_1,\qquad v_2t=AB'\sin\theta_2 .
$$

两式相除即得。
:::

[反射定律与折射定律](lesson:physics.optics.reflection-refraction#thm-snell)里推折射定律的作图，只画了$A$、$B$两点。惠更斯原理把中间各点也管了起来，它们的次波都切在同一条直线上。

光在第二种介质里慢，次波就小，$A$这一头落在后面。波阵面于是转得更贴近界面，而光线垂直于波阵面，就偏向法线。

### 海浪为什么转向岸边

这套作图不只管光。海浪的波长比水深大得多时，水越浅，浪走得越慢，波速正比于水深的平方根。这里当已知，推导见[水波的快慢](lesson:physics.continuum-mechanics.water-waves#thm-deep-shallow-speed)。

把海底想成一级一级的台阶，台阶的边都和岸线平行。浪每上一级，水就浅一截，浪走得更慢，:term[波阵面]{id="physics.optics.wavefront"}就转得更贴近台阶的边。

设浪头原来和岸线成$45^\circ$。水深变为原来的$\frac14$，波速减半，夹角的正弦也减半，夹角只剩约$21^\circ$。水深再变为$\frac14$，就只剩约$10^\circ$。

所以浪不用谁来推。先到浅水的一头走慢了，整道浪头就自己转过来，和岸线越来越平行。

### 波还是微粒

光是波还是粒子流，当年争论了很久。牛顿（Isaac Newton）把折射看成介质把光的微粒往里拉：平行于界面的速度不变，垂直于界面的速度增大。这样也能推出两个角的正弦成正比。

两种说法对折射角说得一样好，对光在水里的快慢，预言却不同。例 2 算一算差多少，实验的结果见第 7 题。

## 几何图像

![惠更斯作图推折射定律：平面波的波阵面 AB 斜射到界面上，A 先到达界面，B 再走 v1t 到达 B′；这段时间里界面上依次被照到的各点向下面的介质发出次波，速度是 v2，A 发出的次波半径是 v2t；从 B′ 作这些次波的公切线，得到新的波阵面 A′B′，折射光线和它垂直，比入射光线更靠近法线](huygens.svg)

图里下面介质的:term[折射率]{id="physics.optics.refractive-index"}是上面的 1.5 倍，入射角是$50^\circ$。两条绿线是两个时刻的:term[波阵面]{id="physics.optics.wavefront"}：上面一条是$A$刚到界面的时刻，下面一条是$B$刚到界面的时刻。

虚线半圆是界面上三个点发出的:term[次波]{id="physics.optics.secondary-wavelet"}。$A$最早被照到，次波最大。越靠近$B'$的点越晚被照到，次波越小。它们都和$A'B'$相切。

由图量出的折射角约$30.7^\circ$，和${\sin\theta_2=\frac{\sin50^\circ}{1.5}}$一致。绿线过了界面以后更平，更贴近界面。

## 例题

### 例 1　用次波作图求折射角

平面光波从空气射进:term[折射率]{id="physics.optics.refractive-index"}$1.33$的水，入射角$40^\circ$。:term[波阵面]{id="physics.optics.wavefront"}一端$A$刚到水面时，另一端$B$离水面还要走$2.0\,\mathrm{cm}$。

（1）$B$到达水面时，$A$点发出的:term[次波]{id="physics.optics.secondary-wavelet"}在水里的半径是多少？

（2）用作图的几何关系求折射角。

**为什么想到这么做**：同样的时间里，两边走的路程和波速成正比，由此得到次波的半径。再用两个直角三角形求角，它们的斜边都是$AB'$。

**推导**：（1）光在水里的速度是空气里的$\frac1{1.33}$，所以

$$
v_2t=\frac{v_1t}{1.33}=\frac{2.0\,\mathrm{cm}}{1.33}\approx1.50\,\mathrm{cm} .
$$

（2）先求公共的斜边：

$$
AB'=\frac{BB'}{\sin40^\circ}=\frac{2.0\,\mathrm{cm}}{0.643}\approx3.11\,\mathrm{cm} .
$$

再看水里的三角形：

$$
\sin\theta_2=\frac{AA'}{AB'}\approx\frac{1.50}{3.11}\approx0.483,\qquad \theta_2\approx28.9^\circ .
$$

和:term[折射定律]{id="physics.optics.law-of-refraction"}${\sin\theta_2=\frac{\sin40^\circ}{1.33}}$算出的一样。光线偏向法线十一度，全是因为$A$这一头在水里少走了半厘米。

### 例 2　牛顿和惠更斯的预言

光从空气以$45^\circ$射进水里，折射角约$32.1^\circ$。按波动的说法和按牛顿的微粒说，光在水里的速度各是在空气里的多少倍？

**为什么想到这么做**：波动的说法用${\frac{\sin\theta_1}{\sin\theta_2}=\frac{v_1}{v_2}}$。微粒说认为平行于界面的速度分量不变，就是${v_1\sin\theta_1=v_2\sin\theta_2}$。

**推导**：按波动的说法，

$$
\frac{v_2}{v_1}=\frac{\sin32.1^\circ}{\sin45^\circ}\approx\frac{0.531}{0.707}\approx0.75 .
$$

光在水里慢。按微粒说，

$$
\frac{v_2}{v_1}=\frac{\sin45^\circ}{\sin32.1^\circ}\approx1.33 .
$$

光在水里快。同一个折射角，两种说法给出的速度之比正好互为倒数。只量角度，分不出谁对谁错。

## 常见误区

- 「:term[次波]{id="physics.optics.secondary-wavelet"}是:term[波阵面]{id="physics.optics.wavefront"}上真实存在的一个个小光源。」次波是计算的工具，说的是波阵面上每一点的振动都会引起周围的振动。它不是另外加进去的光源。
- 「次波向后也传，所以实际的光也有一部分向后传。」在均匀介质里，光并不向后传。:term[惠更斯原理]{id="physics.optics.huygens-principle"}本身说不清这一点，作图时是直接规定只取朝前的包络。算出次波的强弱怎样随方向变化，才知道向后的一份是零。
- 「光线和波阵面总是垂直的。」在各向同性的介质里是这样。在:term[双折射]{id="physics.optics.birefringence"}（birefringence）晶体里，光线可以斜着穿过波阵面。
- 「光进入水里，频率和波长都变了。」频率由波源决定，不变。变的是速度，波长跟着变成真空中的$\frac1n$。
