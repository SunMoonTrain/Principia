---
id: physics.optics.birefringence
title: |
  双折射与波片
goal: |
  会说明双折射的成因，并用四分之一波片和二分之一波片改变偏振态。
prerequisites: [physics.optics.polarization, physics.optics.huygens-principle]
minutes: 68
summary: |
  晶体里两种偏振的光速度不同；波片用这个差改变偏振态。
status: reviewed
---

## 这一节要回答的问题

把一块透明的方解石（calcite）压在报纸上，透过它看，每个字都变成了两个。换成玻璃，就没有这回事。一束光射进晶体，怎么会分成两束？

有一种常见的 3D 电影眼镜也靠这种本事。镜片里有一层薄膜，看上去完全透明，却能把:term[圆偏振]{id="physics.optics.circular-polarization"}（circular polarization）光变成线偏振（linear polarization）光。它是怎样做到的？

## 讲解

### 双折射

1669 年，丹麦的巴托林（Rasmus Bartholin）发现，冰岛出产的透明方解石能把一个像变成两个。1690 年，惠更斯在《光论》里用两种:term[次波]{id="physics.optics.secondary-wavelet"}（secondary wavelet）解释了它。下面就沿着他的思路走。

::anchor{id="def-birefringence"}
一束光射进某些晶体以后，分成两束折射光，这种现象叫作:term[双折射]{id="physics.optics.birefringence"}（birefringence）。

读法：同一束光进了同一块晶体，却走出两条不同的路。

为什么这样定义：玻璃、水各个方向的性质都相同，一束光射进去，只有一束折射光。它满足:term[折射定律]{id="physics.optics.law-of-refraction"}（law of refraction）。双折射说的，正是某些晶体偏离了这条规律。用:term[偏振片]{id="physics.optics.polarizer"}（polarizer）检查，两束光都是线偏振光，偏振方向互相垂直。

边界情况：食盐这类晶体，原子排列在三个方向上完全对称。它和玻璃一样，不发生双折射。

成因在于晶体的各向异性（anisotropy）。原子在晶体里排成规则的点阵，各个方向上的排列不一样。电子在不同方向上，就被束缚得松紧不同。

光的电场推着电子振动。电场朝不同方向振动，带动电子的难易不同，光在晶体里传播的速度也就不同。介质里的光速怎样由电子的响应决定，见[介质中的电磁波](lesson:physics.electromagnetism.waves-in-media)。

所以偏振方向不同的两种光，速度不同，:term[折射率]{id="physics.optics.refractive-index"}（refractive index）不同，偏折得也不同。一束光就分成了两束。

### 光轴、寻常光和非常光

方解石、石英这类晶体里，有一个特殊的方向。

::anchor{id="def-optic-axis"}
有的晶体，光学性质绕着某一个方向转多少度都不变，而且只有这一个方向如此。这样的晶体叫作单轴晶体（uniaxial crystal），这个方向叫作它的:term[光轴]{id="physics.optics.optic-axis"}（optic axis）。光沿光轴传播时，不分成两束。

读法：顺着光轴看过去，晶体的四周都一样。

为什么这样定义：光沿这个方向传播时，电场总垂直于它。晶体绕它转动又不变，所以不管电场朝哪边振动，晶体对它都一样。两种偏振的光速度相同，就不分开。

边界情况：光轴是一个方向，不是一条线，过晶体里每一点都有一条沿这个方向的光轴。透镜系统的[光轴](lesson:physics.optics.paraxial-refraction#def-optical-axis)（optical axis）和它同名，意思完全不同，那是一条确定的对称轴。

石英还有一种本事：光沿光轴传播时，偏振方向会慢慢转动，叫作旋光性（optical activity）。这一节不计它。

::anchor{id="def-o-e"}
光在单轴晶体里传播，又不沿光轴时，传播方向和光轴定出一个平面。电场垂直于这个平面的那一束，叫作:term[寻常光]{id="physics.optics.ordinary-ray"}（ordinary ray，简称 o 光）。电场在这个平面里的那一束，叫作:term[非常光]{id="physics.optics.extraordinary-ray"}（extraordinary ray，简称 e 光）。

::anchor{id="def-principal-indices"}
o 光沿各个方向的:term[折射率]{id="physics.optics.refractive-index"}都是$n_{\mathrm o}$。e 光的折射率随方向变，垂直于光轴传播时是$n_{\mathrm e}$。$n_{\mathrm o}$、$n_{\mathrm e}$叫作晶体的主折射率（principal refractive indices）。

读法：o 光守规矩，往哪边走都一样快。e 光的快慢要看方向。

为什么这样定义：o 光的电场总是垂直于光轴。往哪个方向走，推动电子的方式都一样，速度总是$\frac c{n_{\mathrm o}}$，也满足:term[折射定律]{id="physics.optics.law-of-refraction"}，所以叫「寻常」。

e 光的电场和光轴的夹角，随传播方向变。它的速度介于两个值之间：沿光轴是$\frac c{n_{\mathrm o}}$，垂直于光轴是$\frac c{n_{\mathrm e}}$。它一般不满足折射定律。

波长$589\,\mathrm{nm}$时，常见的两种单轴晶体是：

| 晶体 | $n_{\mathrm o}$ | $n_{\mathrm e}$ | e 光比 o 光 |
|---|---|---|---|
| 方解石 | 1.658 | 1.486 | 快 |
| 石英 | 1.544 | 1.553 | 慢 |

边界情况：沿光轴传播时，两者速度相同，没有区别。垂直于光轴传播时，两者的速度相差最大。

::anchor{id="thm-wavelets"}
定理（单轴晶体里的:term[次波]{id="physics.optics.secondary-wavelet"}）：从单轴晶体里一点发出的 o 光次波是球面，半径是$\frac c{n_{\mathrm o}}t$。e 光次波是绕光轴的旋转椭球面，沿光轴的半轴是$\frac c{n_{\mathrm o}}t$，垂直于光轴的半轴是$\frac c{n_{\mathrm e}}t$。两者在光轴方向上相切。

读法：o 光向四面八方一样快，长成一个球。e 光沿光轴和 o 光一样快，往旁边或快或慢，长成一个鼓起来或收进去的椭球。

:::proof
**证明思路**：o 光往哪个方向速度都一样，次波是球面。e 光沿光轴走时，电场垂直于光轴，速度和 o 光一样。垂直于光轴走时，电场沿光轴，速度是$\frac c{n_{\mathrm e}}$。在两者之间的方向上，速度连续地变化。

次波面上每一点到中心的距离，是光线沿那个方向的速度乘$t$。由晶体的电磁理论可以算出，这个面正好是旋转椭球面，这里不证。
:::

有了两种次波，就能用:term[惠更斯原理]{id="physics.optics.huygens-principle"}（Huygens' principle）作出两种:term[波阵面]{id="physics.optics.wavefront"}（wavefront）。设平行光垂直射到晶体表面上，表面上各点同时发出次波。o 光次波的包络和 e 光次波的包络，都是平行于表面的平面，两束光的波阵面都不偏转。

可是光线要从次波的中心，画到包络上的切点。

- o 光的切点在中心正下方，光线笔直向下。
- 光轴斜着时，e 光的次波是斜放的椭球，切点偏到一边。光线就斜着走，和它的波阵面不垂直，见下面的「几何图像」。

晶体的两个表面平行时，两束光射出以后恢复平行，却错开了一段距离。这就是透过方解石看到两个像的原因，例 2 算它们错开多远。

### 波片

::anchor{id="def-wave-plate"}
把单轴晶体切成表面平行于:term[光轴]{id="physics.optics.optic-axis"}的薄片，让光垂直射入，这样的晶片叫作:term[波片]{id="physics.optics.wave-plate"}（wave plate）。电场沿光轴和垂直于光轴的两个分量，传播方向相同，速度不同。穿过厚为$d$的晶片，两者产生相位差${\delta=\frac{2\pi}{\lambda}|n_{\mathrm e}-n_{\mathrm o}|d}$，$\lambda$是真空中的波长。两个振动方向里，光走得快的那个叫作:term[快轴]{id="physics.optics.fast-axis"}（fast axis），走得慢的叫作:term[慢轴]{id="physics.optics.slow-axis"}（slow axis）。

读法：两个分量并排走进晶片，一个快一个慢，出来时步调就错开了。

为什么这样定义：光轴平行于表面、光垂直射入时，两个分量都垂直于光轴传播。它们不会分开，速度差却最大。

光在:term[折射率]{id="physics.optics.refractive-index"}为$n$的晶片里，波长变成$\frac\lambda n$。走过厚度$d$，相位变化$\frac{2\pi nd}\lambda$。两个分量相位变化之差就是$\delta$，沿慢轴的分量射出时落后这么多。

方解石的$n_{\mathrm e}$比$n_{\mathrm o}$小，光轴方向是快轴。石英正好相反，光轴方向是慢轴。

边界情况：$\delta$相差$2\pi$的整数倍时，对偏振态的效果完全一样。$\delta$还随波长变，波长越长，它一般越小。换一种颜色的光，同一片波片的作用往往就变了。

::anchor{id="def-qwp-hwp"}
${\delta=\frac\pi2}$的波片叫作:term[四分之一波片]{id="physics.optics.quarter-wave-plate"}（quarter-wave plate）。${\delta=\pi}$的叫作:term[二分之一波片]{id="physics.optics.half-wave-plate"}（half-wave plate），也叫半波片。$\delta$再加上$2\pi$的整数倍，仍叫同样的名字。

读法：慢的分量晚到了四分之一个周期，或者半个周期。

为什么这样定义：晚到四分之一个周期，相当于落后四分之一个波长，名字由此而来。这两种最常用。一种让线偏振和:term[圆偏振]{id="physics.optics.circular-polarization"}互相转换，另一种把线偏振光的偏振方向转一个角度，见下面的定理。

边界情况：$\delta$正好是$\frac\pi2$或$\pi$，一圈也不多的，叫作零级波片（zero-order wave plate）。多出几个整圈$2\pi$的，叫作多级波片（multiple-order wave plate），它们厚得多。两种各有多厚，例 1 来算。

::anchor{id="thm-wave-plates"}
定理（波片对偏振态的作用）：（1）线偏振光的偏振方向和四分之一波片的快轴成$45^\circ$时，射出的是圆偏振光。偏振方向沿快轴或慢轴时，偏振态不变。（2）圆偏振光通过四分之一波片，变成和快轴成$45^\circ$的线偏振光。（3）线偏振光的偏振方向和二分之一波片的快轴成$\theta$角，射出的仍是线偏振光，偏振方向在快轴的另一侧，也和快轴成$\theta$角，转过了$2\theta$。

读法：四分之一波片在直线和圆之间来回换，二分之一波片把偏振方向照着快轴翻到对面。

:::proof
**证明思路**：沿快轴取$x$轴，沿慢轴取$y$轴。照[偏振](lesson:physics.optics.polarization)里的写法，$\delta$是$E_y$比$E_x$落后的相位。波片自己的相位差记作$\delta_0$。穿过它以后，$\delta$变成$\delta+\delta_0$。

（1）偏振方向成$45^\circ$时，两个振幅相等，${\delta=0}$。射出时${\delta=\frac\pi2}$，正是圆偏振。只有一个分量时，相位怎么变都还是线偏振。

（2）圆偏振的$\delta$是$\pm\frac\pi2$。再多出$\frac\pi2$，就成了$\pi$或 0。两个振幅相等，所以成了沿$-45^\circ$或$45^\circ$的线偏振。

（3）$\delta$从 0 变成$\pi$，$E_y$反号。和快轴成$\theta$的线段，就变成和快轴成$-\theta$的线段。
:::

射出的圆偏振往哪边转，看偏振方向在快轴的哪一侧。快轴沿$x$，迎着光看：

- 偏振方向在$+45^\circ$，射出的${\delta=\frac\pi2}$，是左旋。
- 偏振方向在$-45^\circ$，入射光的$\delta$是$\pi$。射出时是$\frac{3\pi}2$，和$-\frac\pi2$一样，是右旋。

把四分之一波片转过$90^\circ$，快轴、慢轴对调，转向也就反过来。

开头那种 3D 眼镜，用的就是第（2）条。镜片里的薄膜是一片四分之一波片，常用拉伸过的塑料膜做。拉伸让长链分子顺着一个方向排，塑料也就有了:term[双折射]{id="physics.optics.birefringence"}。

放映机给左右两眼的画面，分别配上左旋、右旋的圆偏振光。它们穿过薄膜都变成线偏振光，偏振方向却互相垂直。薄膜后面的:term[偏振片]{id="physics.optics.polarizer"}放过一种，挡住另一种，每只眼睛就只看到自己的画面。

## 几何图像

![方解石里的惠更斯作图：一束平行光垂直射到晶体表面，光轴在纸面内、和表面的法线成 45°。表面上 A、B、C 三点发出的次波：o 光是圆（球面），e 光是椭圆（旋转椭球面），两者在光轴方向上相切。两种次波的包络都平行于表面；o 光的光线从次波中心指向切点，垂直于波阵面，笔直向下；e 光的光线也从次波中心指向切点，却斜着走，不和它的波阵面垂直。射出晶体后两束光平行，错开一段距离；o 光的电场垂直纸面（点），e 光的电场在纸面内（短线）。图里夸大了两种光的速度差](calcite.svg)

图里灰色的半圆是 :term[o 光]{id="physics.optics.ordinary-ray"}的:term[次波]{id="physics.optics.secondary-wavelet"}，蓝色的半个椭圆是 :term[e 光]{id="physics.optics.extraordinary-ray"}的次波。它们在:term[光轴]{id="physics.optics.optic-axis"}方向上相切，光轴方向画在右上角。

两种次波的包络，就是两种:term[波阵面]{id="physics.optics.wavefront"}，都画成平行于表面的虚线。线上的小圆点，是各次波和包络的切点。o 光从$A$、$B$、$C$笔直向下，e 光斜向左下。射出晶体后，两束光平行，却错开了，这就是:term[双折射]{id="physics.optics.birefringence"}。

图里夸大了两种光的速度差，e 光偏得比真实的多。真实的方解石里，e 光大约偏$6^\circ$（例 2）。

:::anim{component="function-plot"}
range: { x: [400, 700], y: [0, 1.05] }
functions:
  - expr: "sin(pi*0.009*d*1000/x)^2"
    label: |
      两片偏振片的透振方向互相垂直
  - expr: "cos(pi*0.009*d*1000/x)^2"
    label: |
      两片偏振片的透振方向互相平行
sliders:
  - name: d
    min: 5
    max: 1000
    step: 5
    default: 15
    label: |
      石英片的厚度$d$（$\mu\mathrm m$）
:::

两片:term[偏振片]{id="physics.optics.polarizer"}之间夹一片石英:term[波片]{id="physics.optics.wave-plate"}。光轴平行于表面，和第一片的:term[透振方向]{id="physics.optics.transmission-axis"}（transmission axis）成$45^\circ$。

横轴是波长$\lambda$（$\mathrm{nm}$，图上写作 x）。纵轴是透过第二片的光强，以透过第一片的光强为单位。$|n_{\mathrm e}-n_{\mathrm o}|$都取$0.009$。

厚度$15\,\mu\mathrm m$时，石英片对约$540\,\mathrm{nm}$的绿光是:term[四分之一波片]{id="physics.optics.quarter-wave-plate"}。两条曲线在那里相交，各透过一半。厚度调到 30，它对这种绿光成了:term[二分之一波片]{id="physics.optics.half-wave-plate"}，两片偏振片垂直时，绿光全部透过。

用白光照射，各种波长透过的多少不同，透过的光就带上颜色。把第二片转过$90^\circ$，颜色变成互补色。把厚度调到很大，曲线在可见光范围里起伏许多次，各种颜色混在一起，又变回白色。

## 例题

### 例 1　石英四分之一波片有多厚

用石英（${n_{\mathrm o}=1.544}$，${n_{\mathrm e}=1.553}$）做一片:term[四分之一波片]{id="physics.optics.quarter-wave-plate"}，给波长$589\,\mathrm{nm}$的钠黄光用。最薄要多厚？如果做成相位差多出 10 个$2\pi$的:term[多级波片]{id="physics.optics.wave-plate"}，又有多厚？

**为什么想到这么做**：波片的相位差是${\delta=\frac{2\pi}\lambda|n_{\mathrm e}-n_{\mathrm o}|d}$。令它等于$\frac\pi2$，解出$d$。多级的那片，再加上 10 个$2\pi$。

**推导**：${|n_{\mathrm e}-n_{\mathrm o}|=0.009}$。最薄时

$$
d=\frac{\lambda}{4\times0.009}=\frac{589\,\mathrm{nm}}{0.036}\approx1.64\times10^4\,\mathrm{nm}=16.4\,\mu\mathrm m .
$$

多出 10 个$2\pi$时，慢的分量一共晚了 10 又四分之一个周期：

$$
d=\Bigl(10+\frac14\Bigr)\frac{\lambda}{0.009}\approx6.71\times10^5\,\mathrm{nm}\approx0.67\,\mathrm{mm} .
$$

一张纸厚约$0.1\,\mathrm{mm}$。零级的那片只有它的六分之一左右，多级的那片有六七张纸厚。两种各有什么好处和坏处，见第 7 题。

### 例 2　方解石里的两个像

平行光垂直射到一块厚$1.0\,\mathrm{cm}$的方解石上，:term[光轴]{id="physics.optics.optic-axis"}和表面的法线成$45^\circ$。天然裂开的方解石，两个平行的面和光轴大致就是这样。${n_{\mathrm o}=1.658}$，${n_{\mathrm e}=1.486}$。

:term[e 光]{id="physics.optics.extraordinary-ray"}的光线在晶体里偏离法线多大角度？射出后，两束光错开多远？

**为什么想到这么做**：e 光的:term[波阵面]{id="physics.optics.wavefront"}平行于表面。光线从:term[次波]{id="physics.optics.secondary-wavelet"}的中心，指向次波和包络相切的那一点。在那一点，椭圆的法线就沿表面的法线。

以光轴为$X$轴，纸面里垂直于它的方向为$Y$轴，次波的截面是椭圆

$$
\frac{X^2}{a^2}+\frac{Y^2}{b^2}=1,\qquad a=\frac c{n_{\mathrm o}}t,\quad b=\frac c{n_{\mathrm e}}t .
$$

**推导**：椭圆上$(X_0,Y_0)$处的法线方向是$\Bigl(\frac{X_0}{a^2},\frac{Y_0}{b^2}\Bigr)$。它要沿表面的法线，和光轴成$45^\circ$，所以

$$
\frac{Y_0/b^2}{X_0/a^2}=\tan45^\circ=1 .
$$

光线沿$(X_0,Y_0)$，它和光轴的夹角$\varphi$满足

$$
\tan\varphi=\frac{Y_0}{X_0}=\frac{b^2}{a^2}=\Bigl(\frac{n_{\mathrm o}}{n_{\mathrm e}}\Bigr)^2\approx1.245,\qquad\varphi\approx51.2^\circ .
$$

法线和光轴成$45^\circ$，所以 e 光偏离法线约$6.2^\circ$，偏向离光轴更远的一侧。:term[o 光]{id="physics.optics.ordinary-ray"}沿法线笔直穿过，射出时两束光错开

$$
1.0\,\mathrm{cm}\times\tan6.2^\circ\approx1.1\,\mathrm{mm} .
$$

这就是两个像的间距。报纸上的字有三四毫米大，两个像错开一毫米，看上去正好是重影。晶体越厚，错得越开。

## 常见误区

- 「:term[四分之一波片]{id="physics.optics.quarter-wave-plate"}总能把线偏振光变成:term[圆偏振]{id="physics.optics.circular-polarization"}光。」只有偏振方向和:term[快轴]{id="physics.optics.fast-axis"}成$45^\circ$时才是圆偏振。沿快轴或:term[慢轴]{id="physics.optics.slow-axis"}时，偏振态不变。成别的角度，射出的是:term[椭圆偏振]{id="physics.optics.elliptical-polarization"}（elliptical polarization）光。
- 「:term[波片]{id="physics.optics.wave-plate"}的快轴就是晶体的:term[光轴]{id="physics.optics.optic-axis"}。」方解石这类晶体的$n_{\mathrm e}$比$n_{\mathrm o}$小，确实如此。石英的光轴方向却是慢轴。
- 「光在晶体里总是分成两束。」光沿光轴传播时不分开。光轴平行于表面、光垂直射入时，两束光方向相同，也不分开。它们只是速度不同，这正是波片。
- 「:term[e 光]{id="physics.optics.extraordinary-ray"}的光线总垂直于它的:term[波阵面]{id="physics.optics.wavefront"}。」在单轴晶体里，:term[o 光]{id="physics.optics.ordinary-ray"}总是这样。e 光的光线一般和波阵面斜交（例 2），这也是[惠更斯原理](lesson:physics.optics.huygens-principle)那一节提到的例外。
