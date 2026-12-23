---
id: physics.optics.thin-film-interference
title: |
  薄膜干涉
goal: |
  会写出薄膜干涉的条件（包括半波损失），并解释肥皂膜的颜色和增透膜。
prerequisites: [physics.optics.two-beam-interference, physics.oscillations-waves.reflection-transmission]
minutes: 70
summary: |
  膜上下两个表面反射的光相互干涉，明暗由膜厚和波长决定。
status: reviewed
---

## 这一节要回答的问题

肥皂水没有颜色，吹成泡，却是一圈圈的彩色。这些颜色从哪里来？

照相机镜头的玻璃表面会反光。在上面再镀一层极薄的膜，反光的表面从一个变成两个，反光却少了一大半。多了一个反光的表面，反光怎么会更少？

## 讲解

### 反射时的半波损失

光照到两种透明介质的界面上，一部分反射，一部分透射。这和[波的反射与透射](lesson:physics.oscillations-waves.reflection-transmission)里，波传到两根弦连接处的情形一样。弦上的波从轻弦传到重弦时，反射波倒过来。从重弦传到轻弦时，反射波不倒。

两根弦的张力相同时，弦越重，波速越小，阻抗（impedance）越大，阻抗和波速成反比。对光，波速是$\frac cn$，和波速成反比的是:term[折射率]{id="physics.optics.refractive-index"}（refractive index）。所以折射率大的一侧，相当于重的弦。

照搬弦的结果。垂直入射时，反射光和入射光的振幅之比，也就是反射系数（reflection coefficient），是

$$
r=\frac{n_1-n_2}{n_1+n_2} .
$$

$n_1$、$n_2$分别是入射一侧和另一侧的折射率。电磁学由场在界面上满足的条件，严格推出了同样的结果。见[界面上的反射与折射：菲涅耳公式](lesson:physics.electromagnetism.fresnel-equations)。

::anchor{id="def-reflectance"}
反射光的光强和入射光的光强之比，叫作:term[反射率]{id="physics.optics.reflectance"}（reflectance）。垂直入射时，它等于反射系数的平方${r^2=\Bigl(\frac{n_1-n_2}{n_1+n_2}\Bigr)^2}$。

为什么这样定义：眼睛和仪器感受到的是光强，比较反射得多少，用光强之比最直接。它和入射光的强弱无关，只由两边的折射率、入射角和光的偏振（polarization）决定。

读法：反射率是$4\%$，就是照上去的光有百分之四弹了回来。空气中的玻璃（${n=1.5}$），每个表面正是约$4\%$。

边界情况：两边折射率相同时${r=0}$，不反射。介质不吸收光时，没有反射的能量都透了过去，占入射的$1-r^2$。

::anchor{id="def-half-wave-loss"}
光接近垂直地从折射率小的介质射向折射率大的介质，在界面上反射时，反射光的振动和入射光相反，相位突变$\pi$，相当于多走了半个波长，这叫作:term[半波损失]{id="physics.optics.half-wave-loss"}（half-wave loss）。从折射率大的介质射向折射率小的介质反射时，没有半波损失。

读法：碰上相当于重弦的一侧，波就翻个面弹回来。

为什么这样定义：相位突变$\pi$，和多走（或少走）半个波长效果一样。把它记成半个波长，就能和路径造成的:term[光程差]{id="physics.optics.optical-path-difference"}（optical path difference）放在一起算。这样写:term[干涉]{id="physics.optics.interference"}（interference）条件最简单。

边界情况：垂直入射时，看$r$的正负就行。${n_1<n_2}$则${r<0}$，正是半波损失。反过来${r>0}$，相位不变。

斜着入射时，还要看电场的方向。电场在入射面（plane of incidence）内振动的光，叫作 :term[p 偏振]{id="physics.electromagnetism.wave-polarization"}（p polarization）的光。它反射时的相位变化随入射角改变，见[界面上的反射与折射：菲涅耳公式](lesson:physics.electromagnetism.fresnel-equations)第 8 题。

所以半波损失这个说法，只在接近垂直入射时才可靠。下面讲的薄膜，光大多接近垂直入射，可以放心用。

### 薄膜两个表面反射的光

设薄膜厚$t$，:term[折射率]{id="physics.optics.refractive-index"}为$n$。上面的介质折射率为$n_0$，下面的介质折射率为$n_s$。比如空气中的肥皂膜，${n_0=n_s=1}$。镀在玻璃上的膜，${n_s\approx1.5}$。

光照到膜上，一部分在上表面反射。另一部分折射进膜，在下表面反射后再射出来。两束反射光来自同一束入射光，是:term[相干光]{id="physics.optics.coherent-light"}（coherent light）。

::anchor{id="def-thin-film"}
薄膜上下两个表面反射（或透射）的光相互:term[干涉]{id="physics.optics.interference"}，叫作:term[薄膜干涉]{id="physics.optics.thin-film-interference"}（thin-film interference）。

读法：膜的上下两个表面各送回一份光，两份光差多少步调，决定了是亮还是暗。

为什么这样定义：两束光从同一束入射光分出来，相位差固定，能够干涉。膜要薄，两束光的:term[光程差]{id="physics.optics.optical-path-difference"}才不大，各种颜色的明暗才不至于混在一起，见下面的常见误区。

边界情况：空气中的玻璃膜，每个表面反射的光，振幅约为入射光的 0.2。两束反射光差不多强。在膜里多反射两次的第三束光，振幅只有它们的约$4\%$，可以不计。表面的:term[反射率]{id="physics.optics.reflectance"}很高时，多次反射的光都要算，见[多光束干涉与法布里-珀罗干涉仪](lesson:physics.optics.fabry-perot)。

::anchor{id="thm-thin-film"}
定理（薄膜的光程差）：膜的上下表面平行，光以入射角$i$照到膜上，在膜里的折射角为$\theta_t$，$\lambda$是光在真空中的波长。上下两个表面反射的两束光的光程差是$2nt\cos\theta_t$，再按:term[半波损失]{id="physics.optics.half-wave-loss"}修正：两次反射里恰有一次有半波损失时加$\frac\lambda2$，两次都有或都没有时不加。修正后的光程差${\Delta=m\lambda}$时两束光相互加强，${\Delta=\Bigl(m+\frac12\Bigr)\lambda}$时相互减弱，$m$是整数。

:::proof
**证明思路**：看下面的图。光线在上表面$A$点分成两束，一束直接反射。另一束折射进膜，经下表面$B$反射，从上表面$C$射出，和第一束平行。

过$C$作第一束的垂线，垂足为$D$。从$C$、$D$往后，两束光走的路程相同。所以光程差是$n(AB+BC)-n_0\cdot AD$。由图上的三角形，

$$
AB=BC=\frac t{\cos\theta_t},\qquad AD=AC\sin i=2t\tan\theta_t\sin i .
$$

由:term[折射定律]{id="physics.optics.law-of-refraction"}（law of refraction），${n_0\sin i=n\sin\theta_t}$，所以${n_0\cdot AD=\frac{2nt\sin^2\theta_t}{\cos\theta_t}}$。光程差就是

$$
\frac{2nt}{\cos\theta_t}(1-\sin^2\theta_t)=2nt\cos\theta_t .
$$

两束光各自反射时的半波损失，按定义另加。
:::

读法：垂直照射时，第二束光在膜里多走一个来回，:term[光程]{id="physics.optics.optical-path-length"}（optical path length）多$2nt$。再数一数两次反射里翻了几次面，只翻一次就再加半个波长。

边界情况：斜着入射时，半波损失的说法不一定可靠。可是膜的两侧是同一种介质时，上下两次反射正好相反：一次翻面，另一次就不翻。所以不论从什么角度照，都照加半个波长。这里不证。

用白光照射，看膜上的一处。满足加强条件的颜色反射得多，满足减弱条件的颜色反射得少，反射光就带上了颜色。肥皂水自己没有颜色，肥皂泡的颜色是这样从白光里挑出来的。膜各处厚薄不同，挑出的颜色也不同，于是出现一圈圈彩色。

斜着看时，$\theta_t$变了，光程差跟着变，同一处的颜色也会变，见第 5 题。

### 增透膜

::anchor{id="def-ar-coating"}
在玻璃表面镀一层透明的膜，膜的:term[折射率]{id="physics.optics.refractive-index"}$n$介于空气和玻璃之间，厚度${t=\frac\lambda{4n}}$，$\lambda$是某种光在真空中的波长。这种光垂直入射时，膜上下两个表面反射的光相互减弱，反射减少，透射增加。这样的膜叫作:term[增透膜]{id="physics.optics.antireflection-coating"}（antireflection coating）。

读法：多出来的那个表面，送回的光正好和原来那一份步调相反。

为什么这样定义：两次反射都是从折射率小的一侧射向大的一侧，都有:term[半波损失]{id="physics.optics.half-wave-loss"}，抵掉了。剩下的:term[光程差]{id="physics.optics.optical-path-difference"}是${2nt=\frac\lambda2}$，两束反射光反相。膜不吸收光时，反射少了，透过的就多了，所以叫增透。

边界情况：只有设计的那个波长、垂直入射时，减弱得最好。通常按人眼最敏感的绿光设计，约$550\,\mathrm{nm}$。别的颜色减弱得差一些，所以镀膜镜头剩下的反光带一点颜色。是什么颜色，见第 6 题。

两束反射光能抵消多少，要看它们的振幅。空气与膜、膜与玻璃两个界面的反射系数是

$$
r_1=\frac{1-n}{1+n},\qquad r_2=\frac{n-n_s}{n+n_s} .
$$

两束光反相时，反射光的振幅约为$|r_1-r_2|$。要完全抵消，需要${r_1=r_2}$，即${n=\sqrt{n_s}}$。玻璃的${n_s=1.52}$时，理想的折射率是 1.23。

折射率这样低、又结实的材料很难找，实际常用氟化镁（magnesium fluoride），折射率 1.38。算一算效果：

- 镀了膜：${r_1\approx-0.160}$，${r_2\approx-0.048}$，:term[反射率]{id="physics.optics.reflectance"}约${(0.160-0.048)^2\approx1.2\%}$。
- 没镀膜：反射率是${\Bigl(\frac{1.52-1}{1.52+1}\Bigr)^2\approx4.3\%}$。

反光只剩下原来的不到三成。反光的表面多了一个，可是两份反光都比原来的一份弱。它们又互相抵消一部分，合起来反而更少。

照相机的镜头有十几个表面，见[界面上的反射与折射：菲涅耳公式](lesson:physics.electromagnetism.fresnel-equations)例 1。每个表面的反光从$4\%$左右降到$1\%$左右，透过的光就多了。镜片之间来回反射造成的杂散光也少了。

### 等厚条纹和牛顿环

::anchor{id="def-equal-thickness"}
膜的厚度各处不同、光接近垂直入射时，每条亮纹或暗纹都沿着膜厚相同的地方分布，这样的条纹叫作:term[等厚条纹]{id="physics.optics.equal-thickness-fringes"}（fringes of equal thickness）。

读法：条纹就像地图上的等高线，画出了膜厚的分布。

为什么这样定义：垂直入射时${\cos\theta_t=1}$，:term[光程差]{id="physics.optics.optical-path-difference"}$2nt$只由当地的膜厚决定。膜厚相同的地方，明暗也相同。

边界情况：相邻两条亮纹处，膜厚相差$\frac\lambda{2n}$。膜厚处处相同时，整片一样亮或一样暗，没有条纹。

两块平板玻璃一端接触，另一端夹一根细丝，中间是一层楔形的空气，夹角$\alpha$很小。离接触处$x$的地方，空气层厚${t=\alpha x}$。相邻两条暗纹处厚度相差$\frac\lambda2$，所以条纹是平行于接触边的等间距直线，间距是$\frac\lambda{2\alpha}$。

接触处厚度为零。空气层上表面的反射是玻璃射向空气，没有:term[半波损失]{id="physics.optics.half-wave-loss"}。下表面的反射是空气射向玻璃，有半波损失。两束光反相，所以接触处是暗纹。

::anchor{id="def-newtons-rings"}
把一块球面半径很大的平凸透镜凸面朝下，放在平板玻璃上，两者之间的空气层从接触点向外逐渐变厚。用单色光垂直照射，看到以接触点为中心的一圈圈明暗相间的同心圆环，叫作:term[牛顿环]{id="physics.optics.newtons-rings"}（Newton's rings）。

为什么是圆环：它也是一种等厚条纹。空气层的厚度只和离接触点的距离有关，厚度相同的地方连成圆，所以条纹是同心圆。

边界情况：从反射光看，接触点处空气层厚度为零，中心是暗斑。从透射光看，明暗正好相反，中心是亮斑，道理见第 7 题。

1665 年，胡克（Robert Hooke）在《显微术》（Micrographia）里，描述过薄片和两块玻璃之间的彩色圆环。牛顿把一块透镜的平面压在另一块大透镜的凸面上，也得到了这些环。他由凸面弯曲的程度，算出各处空气层的厚度，系统地测量了这些环。结果写进 1704 年出版的《光学》（Opticks），环因此以他命名。

::anchor{id="thm-newtons-rings"}
定理（牛顿环的半径）：平凸透镜的球面半径为$R$，凸面和平板玻璃正好接触，中间是空气。用波长为$\lambda$的光垂直照射，从反射光看，半径远小于$R$的暗环里，第$m$个的半径是${r_m=\sqrt{mR\lambda}}$，${m=0,1,2,\dots}$，其中${m=0}$是中心的暗斑。

:::proof
**证明思路**：离接触点$r$处，空气层的厚度$t$由勾股定理定出：

$$
R^2=r^2+(R-t)^2 .
$$

厚度比$R$小得多，展开后略去$t^2$，得${t\approx\frac{r^2}{2R}}$。

空气层上表面的反射没有半波损失，下表面的有。暗纹条件是${2t+\frac\lambda2=\Bigl(m+\frac12\Bigr)\lambda}$，即${2t=m\lambda}$。把$t$代进去，就得到$r_m$。
:::

读法：环的半径和$\sqrt m$成正比，越往外，相邻两环靠得越近。

牛顿用「光的阵发」（fits）解释这些环，没有用波。1802 年前后，杨（Thomas Young）用光的:term[干涉]{id="physics.optics.interference"}解释了它们。他还由牛顿量出的数据，算出了各种颜色光的波长。

## 几何图像

![薄膜干涉：光以入射角 i 射到厚为 t、折射率为 n 的薄膜上。一部分在上表面 A 点反射，成为光线 1；一部分折射进膜，在下表面 B 点反射，再从上表面 C 点射出，成为光线 2，和光线 1 平行。过 C 作光线 1 的垂线，垂足为 D，从 C、D 往后两束光走的路程相同；两束光的光程差是 n(AB + BC) − n0·AD，等于 2nt cosθt，θt 是膜里的折射角](film.svg)

光线 2 在膜里走了$A\to B\to C$（绿线），光线 1 在膜外多走了$A\to D$（蓝色粗线）。虚线$CD$和光线垂直。从这条虚线往后，两束光走的路程相同，所以:term[光程差]{id="physics.optics.optical-path-difference"}是$n(AB+BC)-n_0\cdot AD$。

:::anim{component="function-plot"}
range: { x: [400, 700], y: [0, 5] }
functions:
  - expr: "100*((1.52-1)/(1.52+1))^2"
    label: |
      没镀膜的玻璃
  - expr: "100*(((1-c)/(1+c))^2 + ((c-1.52)/(c+1.52))^2 + 2*((1-c)/(1+c))*((c-1.52)/(c+1.52))*cos(pi*550/x))"
    label: |
      镀了增透膜的玻璃
sliders:
  - name: c
    min: 1.1
    max: 1.5
    step: 0.01
    default: 1.38
    label: |
      膜的折射率
:::

横轴（图上写作 x）是波长$\lambda$，以$\mathrm{nm}$为单位。纵轴（图上写作 y）是一个表面的:term[反射率]{id="physics.optics.reflectance"}，以$\%$为单位。

第一条曲线是没镀膜的玻璃（${n_s=1.52}$）。第二条是镀了一层:term[增透膜]{id="physics.optics.antireflection-coating"}的玻璃，厚度按$550\,\mathrm{nm}$设计，两束反射光按上面的办法叠加。

滑块调膜的:term[折射率]{id="physics.optics.refractive-index"}，1.38 是氟化镁。调到 1.23，$550\,\mathrm{nm}$处的反射降到零。曲线两端的情形，留着和第 6 题对一对。

## 例题

### 例 1　肥皂膜的颜色

空气中的一片肥皂膜，:term[折射率]{id="physics.optics.refractive-index"}$1.33$，厚$500\,\mathrm{nm}$，阳光垂直照射。反射光里，波长在$400\,\mathrm{nm}$到$700\,\mathrm{nm}$之间的哪种光最强，哪些光最弱？

**为什么想到这么做**：先数两次反射里翻了几次面。上表面是空气射向肥皂膜，有:term[半波损失]{id="physics.optics.half-wave-loss"}。下表面是肥皂膜射向空气，没有。恰好一次，修正后的:term[光程差]{id="physics.optics.optical-path-difference"}是${\Delta=2nt+\frac\lambda2}$，再代入加强和减弱的条件。

**推导**：${2nt=2\times1.33\times500\,\mathrm{nm}=1330\,\mathrm{nm}}$。

加强时${2nt+\frac\lambda2=m\lambda}$，所以

$$
\lambda=\frac{1330\,\mathrm{nm}}{m-\frac12}=2660,\ 887,\ 532,\ 380\ \mathrm{nm}\qquad(m=1,2,3,4) .
$$

范围里只有$532\,\mathrm{nm}$的绿光。

减弱时${2nt+\frac\lambda2=\Bigl(m+\frac12\Bigr)\lambda}$，即${m\lambda=1330\,\mathrm{nm}}$。在范围里的有两个：取 2 是$665\,\mathrm{nm}$的红光，取 3 是$443\,\mathrm{nm}$的蓝光。

所以这片膜反射的光偏绿：绿光加强，红光、蓝光各被削去一块。膜厚差几十纳米，加强的颜色就换了，这就是肥皂泡上颜色随处不同的原因。

### 例 2　用牛顿环量透镜的球面半径

用钠黄光照射，波长$589.3\,\mathrm{nm}$。从反射光看，量得第 5 个暗环的直径为$4.20\,\mathrm{mm}$，第 15 个暗环的直径为$7.28\,\mathrm{mm}$。中心的暗斑算第 0 个。求平凸透镜的球面半径。

**为什么想到这么做**：接触处若有一点灰尘，空气层各处都多出同样的厚度$t_0$，暗环满足${\frac{r_m^2}R+2t_0=m\lambda}$。单用一个环，算出的$R$会有误差。两个环的式子相减，$t_0$就消掉了：

$$
r_{m+k}^2-r_m^2=kR\lambda .
$$

**推导**：两个半径是$2.10\,\mathrm{mm}$和$3.64\,\mathrm{mm}$，平方之差是${(13.25-4.41)\,\mathrm{mm}^2=8.84\,\mathrm{mm}^2}$。这里${k=10}$，所以

$$
R=\frac{8.84\times10^{-6}}{10\times589.3\times10^{-9}}\,\mathrm m\approx1.50\,\mathrm m .
$$

球面这样平缓，凸起的高度很难直接量。到第 15 个暗环，空气层还只有几微米厚。:term[牛顿环]{id="physics.optics.newtons-rings"}把这几微米变成了毫米大小的圆环，用尺子就量得出来。

## 常见误区

- 「:term[增透膜]{id="physics.optics.antireflection-coating"}把反射光的能量消灭了。」膜不吸收光时能量守恒。两束反射光相互减弱，少反射的那部分光透了过去，所以叫增透。
- 「膜越厚，颜色越鲜艳。」膜厚到几微米以上时，可见光范围里有许多波长满足加强条件，也有许多满足减弱条件。明暗交错，混成白色，看不出颜色。只有很薄的膜才有鲜艳的颜色。
- 「:term[牛顿环]{id="physics.optics.newtons-rings"}和楔形空气层的条纹一样，都是等间距的。」楔形空气层的厚度随位置均匀增加，条纹等间距。牛顿环的空气层，厚度随半径的平方增加，越往外变厚得越快，环就越密。
- 「:term[半波损失]{id="physics.optics.half-wave-loss"}是光在反射时真的多走了半个波长的路。」它是反射时振动方向突然反过来造成的相位突变$\pi$，只是在效果上和多走半个波长一样。
