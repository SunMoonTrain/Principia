---
id: physics.optics.aberrations
title: |
  像差
goal: |
  会说明球差和色差从哪里来，以及怎样减小它们。
prerequisites: [physics.optics.thin-lenses, physics.optics.prisms-dispersion]
minutes: 60
summary: |
  球差来自球面，可改形状减小；色差来自色散，要组合两种玻璃。
status: reviewed
---

## 这一节要回答的问题

十七世纪的天文学家，把望远镜越造越长。但泽的赫维留（Johannes Hevelius）造过一架四十多米长的，要用高杆和滑轮吊起来。风一吹，它就晃个不停。

造得这么长，主要不是为了放得更大。那时的望远镜一短，看到的行星就又模糊又带彩边，镜片磨得再准也没有用。为什么会这样？拉长了又为什么会好一些？

## 讲解

### 理想的像和像差

[球面折射与近轴近似](lesson:physics.optics.paraxial-refraction)、[薄透镜](lesson:physics.optics.thin-lenses)里的成像公式，都用了:term[近轴近似]{id="physics.optics.paraxial-approximation"}（paraxial approximation），只管离:term[光轴]{id="physics.optics.optical-axis"}（optical axis）很近的光线。公式里的:term[折射率]{id="physics.optics.refractive-index"}（refractive index）也只有一个，等于只有一种颜色。

实际的光线有离光轴远的，也有各种颜色的。它们并不都会聚到公式算出的那一点。

::anchor{id="def-aberration"}
实际的光学系统所成的像，和近轴理论预言的理想像之间的偏差，叫作:term[像差]{id="physics.optics.aberration"}（aberration）。

为什么这样定义：近轴公式给出的是理想情形。设计光学仪器时，要知道离理想差多少、差在哪里。

像差分两类：

- 只有一种颜色时也存在的，来自近轴近似略去的小量，例如$\sin\theta$和$\theta$的差别。
- 颜色多了才有的，来自玻璃的:term[色散]{id="physics.optics.dispersion"}（dispersion），不同颜色的像不重合。

边界情况：平面镜对任何光线都成完美的像，没有像差。

### 球差

::anchor{id="def-spherical-aberration"}
同一种颜色、平行于:term[光轴]{id="physics.optics.optical-axis"}、离光轴远近不同的光线，经过一个绕光轴对称的光学系统以后，和光轴交在不同的点，这种:term[像差]{id="physics.optics.aberration"}叫作:term[球差]{id="physics.optics.spherical-aberration"}（spherical aberration）。

为什么这样定义：近轴公式里，光线的高度$h$消去了，所有平行光线都交于一点。实际的交点却和$h$有关，像点就沿光轴拉成一段，像也变模糊。

它的名字来自最常见的来源，就是球面。离光轴越远的光线，射到球面上的入射角越大，偏折得比近轴公式算出的多。所以单个球面镜、单块球面会聚透镜，都让边缘的光交得更近。

边界情况：抛物面镜（parabolic mirror）把平行于光轴的光精确地会聚到:term[焦点]{id="physics.optics.focal-point"}（focal point），没有球差（见[球面镜成像](lesson:physics.optics.spherical-mirrors)第 6 题）。反过来，不是球面的镜子，形状磨错了，也可能有球差。

::anchor{id="thm-mirror-sa"}
定理（球面镜的球差）：凹球面镜的半径为$R$，:term[焦距]{id="physics.optics.focal-length"}（focal length）${f=\frac R2}$。平行于光轴、高为$h$的光线，入射角$\theta$满足${\sin\theta=\frac hR}$。${\theta<60^\circ}$时，它反射后交光轴于离顶点${R-\frac{R}{2\cos\theta}}$处。$h$比$R$小得多时，交点比焦点靠近镜面约${\frac{h^2}{4R}=\frac{h^2}{8f}}$。

读法：在离光轴不太远的地方，$h$变为原来的 2 倍，交点偏离焦点的距离就大约变为原来的 4 倍。

:::proof
**证明思路**：设光线射到镜面上的$P$点，球心是$C$，反射光线交光轴于$F_h$。法线过球心，所以三角形$CPF_h$有两个角都是$\theta$，是等腰三角形。由此${CF_h=\frac{R}{2\cos\theta}}$（见[球面镜成像](lesson:physics.optics.spherical-mirrors)第 5 题）。

$\theta$很小时，${\frac1{\cos\theta}\approx1+\frac{\theta^2}2}$，${\theta\approx\frac hR}$。代进去，交点离顶点约$\frac R2-\frac{h^2}{4R}$。
:::

边界情况：${\theta=60^\circ}$时，式子给出 0，交点退到了顶点上。更靠边的光线，还没到光轴就又碰上了镜面。

### 怎样减小球差

::anchor{id="def-stop"}
光学系统里限制光束粗细的开孔叫作:term[光阑]{id="physics.optics.aperture-stop"}（aperture stop），例如照相机镜头里可以调大调小的光圈。

为什么这样定义：哪些光线能进入系统、参与成像，由光阑决定。:term[像差]{id="physics.optics.aberration"}的大小、像的亮度都和它有关。所以设计和使用镜头时，都要说清光阑在哪里、开多大。

边界情况：光阑并不是越小越好。缩得太小，光的:term[衍射]{id="physics.optics.diffraction"}（diffraction）会让每一点的像扩成一个光斑，像反而变模糊。

:term[球差]{id="physics.optics.spherical-aberration"}随$h^2$增大。要减小它，有三种办法：

- 用光阑挡住离:term[光轴]{id="physics.optics.optical-axis"}远的光，只让中间的光通过。代价是进来的光少了。
- 改变形状。抛物面镜和非球面透镜（aspheric lens）可以消除轴上的球差。同一个:term[焦距]{id="physics.optics.focal-length"}的球面透镜，两个面分担偏折的比例不同，球差也不同。
- 把会聚透镜和发散透镜组合起来，让它们的球差互相抵消。

形状差一点点，后果可以很严重。哈勃空间望远镜（Hubble Space Telescope）1990 年上天后，拍出的照片是模糊的。人们查出，检验主镜形状的仪器里，有一块镜片的位置偏了$1.3\,\mathrm{mm}$。照它磨出的主镜，边缘多磨掉了约$2\,\mu\mathrm m$，望远镜就有了球差。

$2\,\mu\mathrm m$只有头发直径的几十分之一。1993 年 12 月，宇航员给它装上带校正镜的光学装置（COSTAR）和新相机，主镜没有换，像却清晰了。这么小的误差为什么要紧，不换主镜又为什么能补救，见第 7 题。

### 色差

::anchor{id="def-chromatic-aberration"}
玻璃对不同颜色的光:term[折射率]{id="physics.optics.refractive-index"}不同，透镜的:term[焦距]{id="physics.optics.focal-length"}也就不同，不同颜色的像成在不同位置，这种:term[像差]{id="physics.optics.aberration"}叫作:term[色差]{id="physics.optics.chromatic-aberration"}（chromatic aberration）。

为什么这样定义：由:term[磨镜者公式]{id="physics.optics.lensmakers-equation"}（lensmaker's equation），$\frac1f$正比于$n-1$。玻璃对蓝光的折射率大，会聚透镜的蓝光:term[焦点]{id="physics.optics.focal-point"}就比红光近。用白光成像时，屏放在哪里，都不能让所有颜色同时清晰，像就带一圈彩边。

边界情况：反射对各种颜色一样，反射镜没有色差。这正是牛顿造反射望远镜的原因（见[球面镜成像](lesson:physics.optics.spherical-mirrors)）。

::anchor{id="thm-chromatic-shift"}
定理（单透镜的色差）：空气里的:term[薄透镜]{id="physics.optics.thin-lens"}（thin lens），玻璃的:term[阿贝数]{id="physics.optics.abbe-number"}（Abbe number）为$V$，对 d 线的焦距为$f$。它对 C 线和 F 线的焦距之差，约为${f_{\mathrm C}-f_{\mathrm F}\approx\frac fV}$。

读法：光学玻璃的$V$是几十，所以红、蓝两种光的焦点，错开的距离是焦距的百分之几。

:::proof
**证明思路**：把磨镜者公式写成${\frac1f=(n-1)K}$，其中${K=\frac1{R_1}-\frac1{R_2}}$只由形状决定。换一种颜色，只有$n$变：

$$
\frac1{f_{\mathrm F}}-\frac1{f_{\mathrm C}}=(n_{\mathrm F}-n_{\mathrm C})K .
$$

再用 d 线的焦距把$K$换掉，就出现了$V$。其余的步子见第 5 题。
:::

### 为什么越造越长

现在可以回答开头的问题。望远镜前端收光的那块大透镜叫物镜（objective），设它的直径是$D$。屏放在红、蓝两个:term[焦点]{id="physics.optics.focal-point"}的正中间，离两个焦点各约$\frac f{2V}$。

一束光从宽$D$收拢到一点，走了$f$。离焦点还有$\frac f{2V}$时，它的宽度是

$$
D\times\frac{f/(2V)}f=\frac D{2V} .
$$

:term[焦距]{id="physics.optics.focal-length"}约掉了。彩边有多宽，只看物镜的直径和玻璃。行星的像却和焦距成正比，焦距越长，像越大，彩边就越不碍事。

代进数看。取${D=100\,\mathrm{mm}}$，${V=64}$，彩边约宽$0.8\,\mathrm{mm}$。木星的视角约$40$角秒，焦距$1\,\mathrm m$时，像只有约$0.2\,\mathrm{mm}$，整个糊在彩边里。焦距$40\,\mathrm m$时，像约有$8\,\mathrm{mm}$，彩边只占它的一成。

直径不变而焦距变长，镜片的面也弯得缓一些，:term[球差]{id="physics.optics.spherical-aberration"}也跟着减轻。所以在消色差的透镜出现以前，许多人的办法就是把望远镜造长。

### 消色差双透镜

::anchor{id="thm-achromat"}
定理（消色差双透镜，achromatic doublet）：空气里两块:term[薄透镜]{id="physics.optics.thin-lens"}贴在一起，对 d 线的:term[光焦度]{id="physics.optics.optical-power"}（optical power）分别为$\Phi_1$、$\Phi_2$，玻璃的:term[阿贝数]{id="physics.optics.abbe-number"}为$V_1$、$V_2$，${V_1\ne V_2}$。总光焦度是${\Phi=\Phi_1+\Phi_2}$。要让 C 线和 F 线的:term[焦距]{id="physics.optics.focal-length"}相同，须${\frac{\Phi_1}{V_1}+\frac{\Phi_2}{V_2}=0}$，即${\Phi_1=\frac{V_1}{V_1-V_2}\Phi}$，${\Phi_2=-\frac{V_2}{V_1-V_2}\Phi}$。

读法：两块透镜一块会聚、一块发散，光焦度的大小和各自的阿贝数成正比。

:::proof
**证明思路**：每块透镜的光焦度正比于$n-1$，从 C 线到 F 线，各变化一点。贴在一起时光焦度相加，让两份变化正好抵消，就得到那个条件（第 5 题）。再和${\Phi_1+\Phi_2=\Phi}$联立，解出两个光焦度。
:::

做会聚的双透镜时，阿贝数大的:term[冕牌玻璃]{id="physics.optics.crown-glass"}（crown glass）做会聚的那一块，阿贝数小的:term[火石玻璃]{id="physics.optics.flint-glass"}（flint glass）做发散的那一块。火石玻璃的:term[色散]{id="physics.optics.dispersion"}大，用较小的光焦度就能把颜色收回来。所以会聚的本领只抵掉一部分。

1729 年前后，英国的霍尔（Chester Moor Hall）用这两种玻璃找到了这样的组合，但没有公开。1758 年，伦敦的光学仪器商多朗德（John Dollond）为消色差透镜申请了专利，它才流行起来。折射望远镜从此不必造得那么长。

边界情况：这样只能让两种颜色的:term[焦点]{id="physics.optics.focal-point"}重合，其他颜色还剩一点很小的偏差。

### 其他像差

物点不在:term[光轴]{id="physics.optics.optical-axis"}上时，还有别的:term[单色像差]{id="physics.optics.aberration"}（monochromatic aberration）：

- 彗差（coma）：离轴的点光源，像拖出一条彗星似的尾巴。
- 像散（astigmatism）：横着的线和竖着的线，不能同时成清晰的像。
- 场曲（field curvature）：平面的物，清晰的像落在一个弯曲的面上。
- 畸变（distortion）：放大率随离光轴的距离变化，方格成桶形或枕形。

它们和:term[球差]{id="physics.optics.spherical-aberration"}一样，来自:term[近轴近似]{id="physics.optics.paraxial-approximation"}的失效。怎样把这么多种像差同时压小，是镜头设计的主要工作（第 8 题）。

## 几何图像

![左：凹面镜的球差，平行于光轴的光射到镜面上不同高度处，反射后和光轴交于不同的点，离光轴越远的光线交点越靠近镜面，近轴光线才会聚到焦点 F；右：单透镜的色差，蓝光的焦点近、红光的焦点远，两者之间拉开一段距离](aberrations.svg)

左图是按:term[反射定律]{id="physics.optics.law-of-reflection"}（law of reflection）精确画出的光线。最外面那条的高度约为半径的$0.53$倍。它和:term[光轴]{id="physics.optics.optical-axis"}的交点，比:term[焦点]{id="physics.optics.focal-point"}靠近镜面约半径的$0.09$倍。

右图的:term[色差]{id="physics.optics.chromatic-aberration"}画得夸大了。真实的单透镜，C 线和 F 线的焦点只相差:term[焦距]{id="physics.optics.focal-length"}的$\frac1V$，常用的玻璃是百分之二左右。

:::anim{component="function-plot"}
range: { x: [400, 700], y: [97, 103] }
functions:
  - expr: "100*0.51674/(0.50452 + 4219/x^2)"
    label: |
      单块冕牌玻璃透镜
  - expr: "1000/((10 + 13.2*k)*(0.50452 + 4219/x^2)/0.51674 - 13.2*k*(0.59434 + 8898.7/x^2)/0.62011)"
    label: |
      加上火石玻璃发散透镜
points:
  - x: "486.1"
    y: "100"
  - x: "656.3"
    y: "100"
sliders:
  - name: k
    min: 0
    max: 1.5
    step: 0.05
    default: 1
    label: |
      火石玻璃透镜的光焦度（以消色差所需的为 1）
:::

横轴是真空中的波长，以$\mathrm{nm}$为单位。纵轴是焦距，以$\mathrm{mm}$为单位。对 d 线的总焦距都是$100\,\mathrm{mm}$。

两种玻璃的:term[折射率]{id="physics.optics.refractive-index"}都用${n=A+\frac{B}{\lambda^2}}$的形式拟合。:term[冕牌玻璃]{id="physics.optics.crown-glass"}用的是 N-BK7 的 C、F 线数据。:term[火石玻璃]{id="physics.optics.flint-glass"}用的是[棱镜与色散](lesson:physics.optics.prisms-dispersion)第 4 题的数据。

单块透镜的焦距，从紫光到红光变化约$3\,\mathrm{mm}$。滑块为 1 时，两块透镜按消色差的条件组合。C 线和 F 线（图上的两个点）焦距相同，整条曲线几乎变平。

滑块小于 1 时，色差没有消尽。大于 1 时过了头，蓝光的焦距反而更长。

实际玻璃的:term[色散]{id="physics.optics.dispersion"}不完全符合这个简单的式子，消色差透镜在其他颜色上还剩一点偏差。

## 例题

### 例 1　凹面镜的球差

一位天文爱好者磨了一面凹球面镜，:term[焦距]{id="physics.optics.focal-length"}是$1.0\,\mathrm m$，直径$0.40\,\mathrm m$，想用来看星星。

星光平行于:term[光轴]{id="physics.optics.optical-axis"}射来，落在镜子边缘的光线离光轴$0.20\,\mathrm m$。它反射后和光轴的交点，比:term[焦点]{id="physics.optics.focal-point"}靠近镜面多少？分别用精确的式子和近似式计算。

**为什么想到这么做**：半径${R=2.0\,\mathrm m}$，$\frac hR$是$0.1$，不算很小。近似式准不准，要用精确的式子比一比。

**推导**：先算精确的。${\sin\theta=0.10}$，${\cos\theta\approx0.99499}$，交点离顶点

$$
R-\frac{R}{2\cos\theta}\approx2.0\,\mathrm m-1.00504\,\mathrm m=0.99496\,\mathrm m .
$$

比焦点近约$5.04\,\mathrm{mm}$。再用近似式：

$$
\frac{h^2}{8f}=\frac{0.20^2}{8\times1.0}\,\mathrm m=5.0\,\mathrm{mm} .
$$

两者相差不到$1\%$，估算时用近似式就够了。

一颗星的光本该会聚在一点。现在边缘来的光和中间来的光，沿光轴错开了半厘米，星星看上去就是一团。

要让错开的距离小于$1\,\mathrm{mm}$，光线的高度只能到${\sqrt{8f\times0.001\,\mathrm m}\approx0.09\,\mathrm m}$。这样镜子只用上中间五分之一的面积。更好的办法是把镜面磨成抛物面。

### 例 2　设计消色差双透镜

用 N-BK7（${V\approx64.2}$）和 N-F2（${V\approx36.4}$）两种玻璃，给一架小望远镜设计:term[焦距]{id="physics.optics.focal-length"}$100\,\mathrm{mm}$的消色差物镜，两块透镜贴在一起。求两块透镜的焦距，并和只用一块 N-BK7 透镜时的:term[色差]{id="physics.optics.chromatic-aberration"}比较。

**为什么想到这么做**：总:term[光焦度]{id="physics.optics.optical-power"}是${\Phi=\frac{1}{0.100\,\mathrm m}=10\,\mathrm D}$。用消色差的条件，把它分配给两块透镜。

**推导**：:term[冕牌玻璃]{id="physics.optics.crown-glass"}那一块的光焦度是

$$
\Phi_1=\frac{64.2}{64.2-36.4}\times10\,\mathrm D\approx23.1\,\mathrm D ,
$$

焦距约$43.3\,\mathrm{mm}$，是会聚透镜。:term[火石玻璃]{id="physics.optics.flint-glass"}那一块的光焦度是

$$
\Phi_2=-\frac{36.4}{64.2-36.4}\times10\,\mathrm D\approx-13.1\,\mathrm D ,
$$

焦距约$-76.4\,\mathrm{mm}$，是发散透镜。

只用一块 N-BK7 透镜时，C、F 两线的焦距差约${\frac{100}{64.2}\,\mathrm{mm}\approx1.6\,\mathrm{mm}}$。组合以后，这两条线的:term[焦点]{id="physics.optics.focal-point"}重合。

代价是两块透镜各自的光焦度都比$10\,\mathrm D$大，表面弯得更厉害。两块强的透镜一加一减，才换来一块弱的、彩边小得多的。

## 常见误区

- 「:term[像差]{id="physics.optics.aberration"}是透镜没磨好造成的，磨得再精确就没有了。」球面的形状带来:term[球差]{id="physics.optics.spherical-aberration"}，玻璃的:term[色散]{id="physics.optics.dispersion"}带来:term[色差]{id="physics.optics.chromatic-aberration"}，磨得再准也有。哈勃望远镜的问题，倒确实是磨错了形状。
- 「把透镜挡掉一圈，像就缺了一圈。」:term[光阑]{id="physics.optics.aperture-stop"}挡住离:term[光轴]{id="physics.optics.optical-axis"}远的光，像变暗，但仍然完整，球差反而变小。
- 「消色差透镜把所有颜色的:term[焦点]{id="physics.optics.focal-point"}都对齐了。」双透镜只能让两种颜色的焦点重合，其他颜色还有很小的偏差。
- 「反射镜和透镜一样有色差。」反射对各种颜色的光都一样，反射镜没有色差。不过球面的反射镜照样有球差。
