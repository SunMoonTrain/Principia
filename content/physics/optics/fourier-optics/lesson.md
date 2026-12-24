---
id: physics.optics.fourier-optics
title: |
  夫琅禾费衍射与傅里叶变换
goal: |
  会把夫琅禾费衍射图样看成孔径函数的傅里叶变换，并用它预测衍射图样。
prerequisites: [physics.optics.diffraction-gratings, math.pde.fourier-transform, math.vector-calculus.double-integrals]
minutes: 55
summary: |
  远处的衍射图样就是孔径函数的傅里叶变换，卷积变成乘积。
status: reviewed
---

## 这一节要回答的问题

一束激光垂直照着一块:term[光栅]{id="physics.optics.diffraction-grating"}（diffraction grating），远处的墙上是一排亮点。缝和缝的间距不变，把每条缝都开宽一倍，从间距的四分之一开到一半。

透过的光多了，正中央两边的第二个亮点却熄灭了。剩下的亮点都还在原来的地方。开宽了缝，怎么反而会少掉亮点，又为什么一个也不挪动？

单缝、双缝、光栅，每换一种孔，都要把缝上的:term[次波]{id="physics.optics.secondary-wavelet"}（secondary wavelet）重新叠加一遍。能不能由孔的形状，直接读出远处的:term[衍射]{id="physics.optics.diffraction"}（diffraction）图样？

## 讲解

### 孔径函数和它的傅里叶变换

下面只看沿$y$方向很长的缝这类孔，透过的光只随$x$变化。平行光垂直照射，在远处观察，也就是:term[夫琅禾费衍射]{id="physics.optics.fraunhofer-diffraction"}（Fraunhofer diffraction）。

::anchor{id="def-aperture-function"}
孔所在平面上，$x$处透过的光的复振幅（complex amplitude）和入射光的复振幅之比$t(x)$，叫作:term[孔径函数]{id="physics.optics.aperture-function"}（aperture function）。

读法：$t(x)$说的是，$x$这个地方放过多少光，又让光落后多少。

为什么这样定义：远处看到什么图样，由孔上各处透过多少光、相位怎样决定。$t(x)$把这两样都记下了：

- 透光的地方${t=1}$，不透光的地方${t=0}$。
- 半透明的地方，$t$在 0 和 1 之间。
- 盖了一层透明膜、相位落后$\varphi$的地方，$t$乘上$e^{-i\varphi}$。

边界情况：处处${t=1}$，就是没有遮挡。宽为$a$的单缝，是一个高为 1、宽为$a$的矩形。

照[单缝衍射](lesson:physics.optics.single-slit-diffraction#thm-single-slit-intensity)的算法，把各处的:term[次波]{id="physics.optics.secondary-wavelet"}叠加起来。$x$处的次波到远处$\theta$方向，:term[光程]{id="physics.optics.optical-path-length"}（optical path length）比从原点出发的少$x\sin\theta$。用$e^{i\omega t}$的写法，它的相位多出$kx\sin\theta$，${k=\frac{2\pi}\lambda}$。

各处的次波按$t(x)$加权，$\theta$方向的振幅正比于

$$
\int_{-\infty}^{\infty}t(x)e^{ikx\sin\theta}\,\dd x .
$$

和单缝那里一样，只看偏得不太大的方向，次波的强弱随方向的变化不计。

这个积分，正是[傅里叶变换](lesson:math.pde.fourier-transform#def-fourier-transform)的样子。函数$f$的傅里叶变换（Fourier transform），这里写成

$$
F(q)=\int_{-\infty}^{\infty}f(x)e^{-iqx}\,\dd x .
$$

那一节的频率变量$\xi$，这里写作$q$。有的书多一个常数因子，或者把指数的正负号反过来，不影响下面的结论。

::anchor{id="thm-fraunhofer-fourier"}
定理（夫琅禾费衍射与傅里叶变换）：平行光垂直照射孔径函数为$t(x)$的孔，$t$只在有限的范围里不为零。在夫琅禾费衍射中，偏离原方向不太大的$\theta$方向上，振幅正比于$t$的傅里叶变换在${q=-k\sin\theta}$处的值$T(-k\sin\theta)$。$t$是实函数时，光强正比于$|T(k\sin\theta)|^2$。

读法：远处的一个方向，对应一个$q$。那个方向有多亮，看孔径函数里频率为$q$的成分有多少。

:::proof
**证明思路**：上面的积分，正是$T(q)$在${q=-k\sin\theta}$处的值。$t$是实函数时，$T(-q)$是$T(q)$的共轭，两者的模相等。所以光强正比于$|T(k\sin\theta)|^2$。
:::

由此看出，$t$是实函数时，图样左右对称。正负号来自$e^{i\omega t}$的写法。换成$e^{-i\omega t}$，振幅就成了它的共轭，光强不变。

拿宽为$a$的单缝试一试：

$$
T(q)=\int_{-a/2}^{a/2}e^{-iqx}\,\dd x=a\,\frac{\sin(qa/2)}{qa/2} .
$$

取${q=k\sin\theta}$。这时$\frac{qa}2$等于$\frac{\pi a\sin\theta}\lambda$，就是单缝那里的$\beta$。光强正比于$\Bigl(\frac{\sin\beta}\beta\Bigr)^2$，和:term[单缝衍射]{id="physics.optics.diffraction"}那一节算的一样。

傅里叶变换的性质，都能直接读成衍射的规律：

- 缝在自己的平面里平移$x_0$，$T$只乘一个模为 1 的因子$e^{-iqx_0}$。光强不变，图样不动。
- 孔沿$x$拉宽为原来的$s$倍，变换就缩窄为原来的$\frac1s$。孔越宽，衍射图样越窄。

::anchor{id="def-spatial-frequency"}
孔径函数里按$e^{iqx}$变化的成分，每单位长度重复$\frac{|q|}{2\pi}$次。$\frac q{2\pi}$叫作它的:term[空间频率]{id="physics.optics.spatial-frequency"}（spatial frequency）。由夫琅禾费衍射的定理，它把光送往${|\sin\theta|=\lambda\frac{|q|}{2\pi}}$的方向，偏左还是偏右由$q$的正负定。

读法：孔上的花样越细密，光就偏得越开。

为什么这样定义：时间上振荡的频率，说的是每秒重复几次。空间频率说的是，孔径函数沿$x$每单位长度起伏几次。周期为$d$的结构，除了不起伏的常数部分，最低的空间频率是$\frac1d$。这个频率送出的光，就是:term[光栅方程]{id="physics.optics.grating-equation"}（grating equation）里的第一级。

边界情况：$|\sin\theta|$不能超过 1，所以太高的空间频率要另外想，见第 1 题。

### 卷积定理

双缝的:term[孔径函数]{id="physics.optics.aperture-function"}是两条单缝之和，中心在${x=\pm\frac d2}$。记一条缝的变换为$T_1$。由平移的性质，

$$
T(q)=T_1(q)\bigl(e^{-iqd/2}+e^{iqd/2}\bigr)=2T_1(q)\cos\frac{qd}2 .
$$

光强正比于$\Bigl(\frac{\sin\beta}\beta\Bigr)^2\cos^2\gamma$，${\gamma=\frac{\pi d\sin\theta}\lambda}$。前一个是单缝因子，后一个是:term[双缝干涉]{id="physics.optics.interference"}（double-slit interference）的因子。

$N$条缝也是这样。中心在$x_j$的那条缝，变换是$T_1(q)e^{-iqx_j}$。相加时提出$T_1$，剩下的因子只看各条缝在哪里。[衍射光栅](lesson:physics.optics.diffraction-gratings#thm-n-slit)里单缝因子乘多缝因子，来历就在这里。

::anchor{id="def-convolution"}
设函数$f$、$g$有界、可积，都只在有限的范围里不为零。${(f*g)(x)=\int_{-\infty}^{\infty}f(x-x')g(x')\,\dd x'}$叫作$f$和$g$的卷积（convolution）。

读法：把$f$搬到$g$所在的各处，按$g$的大小加权，再叠加起来。

为什么这样定义：$f(x-x')$是把$f$平移到$x'$处。$g(x')\,\dd x'$是那里的权重。:term[光栅]{id="physics.optics.diffraction-grating"}正是这样来的：把一条缝放到一排间距为$d$的位置上。它就是一条缝和「一排很窄的尖峰」的卷积。

边界情况：$g$是一个在原点、面积为 1 的尖峰时，尖峰越窄，${f*g}$越接近$f$本身。$g$是几个这样的尖峰，${f*g}$就接近几个平移过的$f$之和。下面说尖峰，指的都是无限窄的极限。更一般的卷积见[卷积与卷积定理](lesson:math.pde.convolution)。

::anchor{id="thm-convolution"}
定理（卷积定理，convolution theorem）：设$f$、$g$有界、可积，都只在有限的范围里不为零。${f*g}$的傅里叶变换等于$F(q)G(q)$。

读法：在孔上要搬来搬去地叠加，到了变换那一边，只要相乘。

:::proof
**证明思路**：${f*g}$是许多平移过的$f$，按权重$g(x')\,\dd x'$叠加起来的。平移到$x'$处的$f$，变换是$F(q)e^{-iqx'}$。加权叠加起来就是

$$
F(q)\int_{-\infty}^{\infty}g(x')e^{-iqx'}\,\dd x'=F(q)G(q) .
$$

严格的证明要交换两重积分的次序，见第 5 题。
:::

设一个孔由同一个单元按某种排列重复而成。由这个定理，它的图样就是「单元的图样」乘「排列的图样」。:term[主极大]{id="physics.optics.principal-maximum"}（principal maximum）的位置由排列决定，各级的亮暗由单元决定。晶体的 :term[X 射线衍射]{id="physics.optics.diffraction"}也能这样看，见第 8 题。

开头的问题就有了答案。缝的间距没有变，排列就没有变，亮点一个也不挪动。缝开宽了，单元的图样跟着变窄。它的第一条暗纹从第四级收到了第二级上，第二级就熄灭了。

### 巴比涅原理

::anchor{id="thm-babinet"}
定理（:term[巴比涅原理]{id="physics.optics.babinet-principle"}，Babinet's principle）：两个屏互补，就是一个透光的地方，正好是另一个不透光的地方。用同一束很宽、边缘逐渐变暗的平行光照射，它们的:term[夫琅禾费衍射]{id="physics.optics.fraunhofer-diffraction"}图样，除了原方向附近以外完全相同。

读法：挡住一根细丝，和只放过同样宽的一条缝，从旁边的方向看，光是一样的。

:::proof
**证明思路**：两个屏的:term[孔径函数]{id="physics.optics.aperture-function"}加起来处处是 1，变换之和就是没有遮挡时的变换。它在旁边的方向上是 0，两个变换在那里只差一个负号，光强就相同。
:::

边界情况：原方向附近不同，那里还有没被挡住的直射光。定理要求光束的边缘逐渐变暗，激光束就是这样。边缘太锐，光束自己的:term[衍射]{id="physics.optics.diffraction"}会混到旁边的方向上来。

[单缝衍射](lesson:physics.optics.single-slit-diffraction)第 8 题的头发和同样宽的单缝，正是一对互补的屏。那里用:term[次波]{id="physics.optics.secondary-wavelet"}叠加得到的结论，就是这条原理。

它以巴比涅（Jacques Babinet）的名字命名，他在 1837 年提出了这一点。量头发、细丝的粗细，就可以用它。

## 几何图像

![卷积定理和光栅：上一行是孔径函数，一条宽为 a 的缝和一排间距为 d 的细线做卷积，得到光栅（把这条缝放到每条细线的位置上）。下一行是对应的傅里叶变换的模的平方，也就是衍射图样：一条缝的变换是单缝衍射的包络，一排细线的变换是一排间距为 λ/d（按 sinθ 量）的亮点，两者相乘，就是光栅的各级主极大，高度被包络限制住](convolution.svg)

上一行，:term[光栅]{id="physics.optics.diffraction-grating"}的:term[孔径函数]{id="physics.optics.aperture-function"}是一条缝和一排细线的卷积，图上用⊗表示。下一行是它们的傅里叶变换的模的平方，也就是:term[衍射]{id="physics.optics.diffraction"}图样，横轴都是$\sin\theta$。

按卷积定理，光栅的图样是两者相乘。一排细线决定:term[主极大]{id="physics.optics.principal-maximum"}落在哪些方向，一条缝的包络决定它们各有多亮。图里缝宽约是间距的 0.7 倍。包络的第一个零点落在第一级和第二级之间，第二级被压得很暗。

:::anim{component="function-plot"}
range: { x: [-8.5, 8.5], y: [0, 1] }
functions:
  - expr: "(sum(j, 0, 47, cos(pi*x*w*(j + 0.5)/48))/48)^2"
    label: |
      一条缝的衍射因子（包络）
sequences:
  - expr: "(sum(j, 0, 47, cos(pi*n*w*(j + 0.5)/48))/48)^2"
    n: [-8, 8]
    label: |
      各级主极大的光强
sliders:
  - name: w
    min: 0.05
    max: 0.95
    step: 0.05
    default: 0.25
    label: |
      缝宽和光栅常量之比$\frac ad$
:::

横轴是$\frac{d\sin\theta}\lambda$（图上写作 x），第$m$级主极大落在整数$m$上。纵轴是光强，以零级为 1。滑块调缝宽和:term[光栅常量]{id="physics.optics.grating-constant"}（grating constant）之比。

曲线是一条缝的衍射因子，圆点的位置来自缝的周期排列。圆点都落在曲线上，这就是两者相乘。

默认${\frac ad=0.25}$，第$\pm4$、$\pm8$级落在曲线的零点上，:term[缺级]{id="physics.optics.missing-order"}（missing order）。拖到 0.5，就是开头说的开宽一倍。圆点没有左右移动，曲线却变窄了，除零级以外的偶数级全都缺级。缝越宽，曲线中央的一段越窄，落在里面的:term[级次]{id="physics.optics.interference-order"}（order）只会减少，不会增多。

## 例题

### 例 1　透过率按余弦变化的光栅

两束激光在感光片上相遇，:term[干涉]{id="physics.optics.interference"}出明暗相间的条纹。冲洗以后，片子就成了一块:term[光栅]{id="physics.optics.diffraction-grating"}。它没有一条条的缝，理想的情形下，透过的振幅按余弦变化：${t(x)=\frac12\Bigl(1+\cos\frac{2\pi x}d\Bigr)}$。

片子宽$W$，$W$比$d$大得多。用波长为$\lambda$（${\lambda<d}$）的平行光垂直照射，远处能看到哪几级:term[主极大]{id="physics.optics.principal-maximum"}？它们的光强之比是多少？

**为什么想到这么做**：余弦可以写成$\frac12\bigl(e^{2\pi ix/d}+e^{-2\pi ix/d}\bigr)$。这样:term[孔径函数]{id="physics.optics.aperture-function"}就是三个成分之和，每个成分只有一个:term[空间频率]{id="physics.optics.spatial-frequency"}。函数乘上$e^{iq_0x}$，它的变换就整体平移$q_0$：

$$
\int_{-\infty}^{\infty} f(x)e^{iq_0x}e^{-iqx}\,\dd x=F(q-q_0) .
$$

**推导**：在宽$W$的范围里，

$$
t(x)=\frac12+\frac14e^{2\pi ix/d}+\frac14e^{-2\pi ix/d} .
$$

记宽为$W$的透光区的变换为$T_W(q)$。它的光几乎都集中在${q=0}$附近，宽约$\frac{2\pi}W$。整块片子的变换是

$$
T(q)=\frac12T_W(q)+\frac14T_W\Bigl(q-\frac{2\pi}d\Bigr)+\frac14T_W\Bigl(q+\frac{2\pi}d\Bigr) .
$$

三项的中心在${q=0}$和${q=\pm\frac{2\pi}d}$。换成方向，就是正前方和${\sin\theta=\pm\frac\lambda d}$。所以只有零级和正负一级。

振幅之比是$\frac12:\frac14:\frac14$，光强之比是$4:1:1$。透过的光，三分之二留在正前方，两边各分到六分之一。

一条条的缝组成的光栅却有许多级。矩形的起伏里，除了基本的空间频率$\frac1d$，还有$\frac2d$、$\frac3d$……的成分。棱角分明的边，要靠这些高的频率拼出来。

### 例 2　宽窄不同的双缝

在遮光片上刻双缝，有一条刻宽了。两条缝的宽度分别是$a$和$2a$。它们的中心相距$d$，$d$比$a$大得多。平行光垂直照射，正前方附近，:term[干涉]{id="physics.optics.interference"}条纹最亮处的光强是最暗处的多少倍？

**为什么想到这么做**：:term[孔径函数]{id="physics.optics.aperture-function"}是两个矩形之和。由平移的性质，两个矩形的变换各乘上$e^{\mp iqd/2}$。正前方附近$q$很小，每条缝的变换约等于它的宽度。

**推导**：两条缝合起来，

$$
T(q)=T_a(q)e^{-iqd/2}+T_{2a}(q)e^{iqd/2} .
$$

$q$很小时${T_a\approx a}$，${T_{2a}\approx2a}$，所以

$$
|T|^2\approx a^2+4a^2+4a^2\cos qd .
$$

最亮处${\cos qd=1}$，${|T|^2=9a^2}$。最暗处${\cos qd=-1}$，${|T|^2=a^2}$。最亮处是最暗处的 9 倍。

两条缝不一样宽，暗纹就不再全黑，因为窄缝的光抵不完宽缝的光。

## 常见误区

- 「把单缝在自己的平面里横着挪一挪，远处的:term[衍射]{id="physics.optics.diffraction"}图样也跟着挪。」只要光还照得满这条缝，平移就只让傅里叶变换乘一个模为 1 的因子。:term[夫琅禾费衍射]{id="physics.optics.fraunhofer-diffraction"}的图样不动，在透镜的焦平面上看也是这样。
- 「:term[巴比涅原理]{id="physics.optics.babinet-principle"}说互补的两个屏的衍射图样处处相同。」原方向附近不同，那里还有没被挡住的直射光。
- 「孔越宽，衍射图样越宽。」正好相反。:term[孔径函数]{id="physics.optics.aperture-function"}拉宽，傅里叶变换缩窄，图样就越窄。
- 「量出衍射图样，就能还原出孔的样子。」光强只给出傅里叶变换的模，丢掉了相位。不同的孔径函数可以有相同的衍射图样，例子见第 8 题。
