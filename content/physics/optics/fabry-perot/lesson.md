---
id: physics.optics.fabry-perot
title: |
  多光束干涉与法布里-珀罗干涉仪
goal: |
  会对多次反射求和得到透射率公式，并说明精细度怎样决定条纹的锐度。
prerequisites: [physics.optics.thin-film-interference]
minutes: 51
summary: |
  高反射率的两面之间光多次往返，透射峰变得极细，用来精密分光。
status: reviewed
---

## 这一节要回答的问题

一面很好的镜子，只让$1\%$的光透过。在它后面平行地再放一面同样的镜子，第二面又只放过$1\%$。这样看，能穿过两面镜子的光似乎只剩万分之一。

可是换用颜色很纯的光，把两面镜子的距离调得刚好，光会几乎全部穿过去，好像前面什么也没有。两样都挡光的东西摆在一起，怎么反而不挡光了？光的颜色稍微一变，又会怎样？

## 讲解

### 多光束干涉

[薄膜干涉](lesson:physics.optics.thin-film-interference)只算了上下两个表面的两束反射光，因为第三束以后的光弱得多。两个表面都镀上:term[反射率]{id="physics.optics.reflectance"}（reflectance）很高的膜，情形就不同了。光在两面之间来回反射许多次，每次都漏出一点，这些光都不能忽略。

设两个平行的表面相距$d$，中间介质的:term[折射率]{id="physics.optics.refractive-index"}（refractive index）为$n$。两个表面的反射率都是$R$，不吸收光。光在两面之间以倾角$\theta$传播，每碰到右边的表面一次，就漏出一束透射光，见下面的图。

第一束透过了两个表面，光强是入射光的$(1-R)^2$倍，振幅是$1-R$倍。以后每一束都比前一束多来回一趟、多反射两次。所以振幅再乘$R$，相位再落后

$$
\delta=\frac{4\pi nd\cos\theta}\lambda .
$$

反射时相位也会变。这里设来回一趟的两次反射，相位变化合起来是$2\pi$的整数倍。比如两次都有:term[半波损失]{id="physics.optics.half-wave-loss"}（half-wave loss）时就是这样。不是整数倍时，所有的峰一起平移，峰的形状和间隔不变。

::anchor{id="def-multiple-beam"}
光在两个平行的表面之间多次反射，分出的许多束光相互叠加产生的:term[干涉]{id="physics.optics.interference"}（interference），叫作:term[多光束干涉]{id="physics.optics.multiple-beam-interference"}（multiple-beam interference）。

读法：一束光被拆成一长队，后一束总比前一束弱一点、晚一点，最后一起算总账。

为什么这样定义：表面反射率低时，第三束以后的光弱得可以不计。这就是双光束的:term[薄膜干涉]{id="physics.optics.thin-film-interference"}（thin-film interference）。反射率高时，许多束光都不弱，必须一起算，结果和双光束干涉大不相同。

边界情况：${R\to0}$时只剩一束透射光，没有干涉。$R$接近$1$时，要经过约$\frac1{1-R}$束，透射光的振幅才降到第一束的四成以下，参与叠加的光束非常多。

::anchor{id="thm-airy"}
定理（多光束干涉的透射光）：两个平行的表面反射率都是$R$（${0<R<1}$），不吸收光。单色的平行光照上去，来回反射的各束光都算在内，相邻两束透射光的相位差是$\delta$。透过的光强和入射光强之比，即透射率（transmittance），是${T=\frac1{1+F\sin^2\frac\delta2}}$，其中${F=\frac{4R}{(1-R)^2}}$。

读法：漏出来的光步调一致时，光全部透过。步调错开时，透过的光就少，$R$越接近$1$，少得越厉害。

:::proof
**证明思路**：用复数表示振动，各束透射光的振幅加起来正比于

$$
(1-R)\bigl(1+Re^{-i\delta}+R^2e^{-2i\delta}+\cdots\bigr)=\frac{1-R}{1-Re^{-i\delta}} .
$$

这是公比为$Re^{-i\delta}$的无穷等比数列的和，${R<1}$时收敛。光强正比于模的平方，分母的模平方是

$$
|1-Re^{-i\delta}|^2=1-2R\cos\delta+R^2=(1-R)^2+4R\sin^2\frac\delta2 .
$$

用它去除$(1-R)^2$，分子分母再同除以$(1-R)^2$，就得到$T$。
:::

${\delta=2\pi m}$，也就是${2nd\cos\theta=m\lambda}$时，${T=1}$。不管反射率多高，光都全部透过。相邻两个透射峰的正中间，$T$最小。

不镀膜的玻璃${R=0.04}$，透射率只是缓慢起伏，离$1$始终不远。它的形状和双光束干涉的余弦差不多（第 5 题）。${R=0.8}$时，两个峰之间$T$只剩约$1\%$，峰也细得多。

### 两面镜子怎么反而不挡光

回到开头的两面镜子，${R=0.99}$。第一束透射光的振幅，确实只有入射光的$0.01$。可是后面每一束只弱$1\%$。间距刚好时各束都同相，振幅直接相加：

$$
0.01\times(1+0.99+0.99^2+\cdots)=\frac{0.01}{1-0.99}=1 .
$$

几百束很弱的光步调一致，合成了和入射光一样强的一束。开头的算法只算了第一束，漏掉了后面的几百束。

从能量看也说得通。光在两面镜子之间越积越强，直到向右走的光是入射光的$100$倍。第二面镜子仍旧只放过$1\%$，放过去的正好和入射光一样多。

第一面镜子直接反射回去的光呢？镜子之间的光也从左边漏出来，和它一样强，步调正好相反，两者抵消。所以没有光反射回去。

光的颜色稍微一变，$\delta$偏离$2\pi$的整数倍，各束就依次错开，不再合成很强的一束。镜子之间的光积不起来，两面镜子又变得几乎不透光。只有颜色刚好的光才放行，这正是它能精密分光的原因。

::anchor{id="def-fabry-perot"}
两块玻璃板平行放置，相对的两个表面镀上反射率很高的膜，利用透射光的多光束干涉精密测量波长的装置，叫作:term[法布里-珀罗干涉仪]{id="physics.optics.fabry-perot-interferometer"}（Fabry–Pérot interferometer）。

读法：两面平行的镜子，只放行颜色和方向都刚好的光。

为什么这样定义：两个表面严格平行时，透射光几乎只在满足${2nd\cos\theta=m\lambda}$的方向和波长上出现。峰又细又亮，适合精密地量波长、分开很近的谱线。1899 年，法布里（Charles Fabry）和珀罗（Alfred Pérot）发表了这种装置和用它测量光谱的方法，所以用他们的名字命名。

边界情况：两个表面之间可以是空气，也可以是一块两面镀膜的平行玻璃板。镀的金属膜会吸收一部分光，透射峰就达不到$1$（第 8 题）。

### 精细度和自由光谱范围

::anchor{id="def-finesse"}
相邻两个透射峰之间的间隔，和一个峰在一半高度处的宽度之比，叫作:term[精细度]{id="physics.optics.finesse"}（finesse），记作$\mathcal F$。

读法：两个峰之间的空当，放得下多少个峰宽。

为什么这样定义：不论间距多大，相邻两个峰之间$\delta$都变化$2\pi$。用这个间隔和峰宽相比，得到的数只由:term[反射率]{id="physics.optics.reflectance"}决定，直接说明峰有多尖锐。它和参与叠加的光束数在同一个量级。

边界情况：反射率低于约$0.17$时，$T$处处大于$\frac12$，没有一半高度处的宽度，精细度就没有意义。反射率是 90% 时，精细度约为$30$。提高到 99%，就约为$310$。

::anchor{id="thm-finesse"}
定理（精细度）：反射率$R$接近$1$、表面不吸收光时，透射峰在一半高度处的宽度是${\Delta\delta\approx\frac4{\sqrt F}}$，精细度是${\mathcal F=\frac{2\pi}{\Delta\delta}\approx\frac{\pi\sqrt F}2=\frac{\pi\sqrt R}{1-R}}$。

读法：$1-R$减半，峰就细一半。

:::proof
**证明思路**：峰在${\delta=2\pi m}$。在它附近，$\sin\frac\delta2$的大小约是$\frac{|\delta-2\pi m|}2$，所以

$$
T\approx\frac1{1+\frac F4(\delta-2\pi m)^2} .
$$

${T=\frac12}$时，${\delta-2\pi m=\pm\frac2{\sqrt F}}$，宽度就是$\frac4{\sqrt F}$。$R$接近$1$时$F$很大，这个宽度很小，上面的近似成立。再代入${F=\frac{4R}{(1-R)^2}}$，得到最后的式子。
:::

::anchor{id="def-fsr"}
相邻两个透射峰对应的频率之差，叫作:term[自由光谱范围]{id="physics.optics.free-spectral-range"}（free spectral range）。垂直入射时，${\delta=\frac{4\pi nd\nu}c}$，峰在${\nu_m=\frac{mc}{2nd}}$，自由光谱范围是${\Delta\nu=\frac c{2nd}}$，换成波长约为$\frac{\lambda^2}{2nd}$。

读法：在这么宽的一段频率里，每条谱线只出现一个峰。

为什么这样定义：两条谱线的频率差正好等于它时，一条的第$m$级峰会和另一条的第$m+1$级峰落在一起。频率差更大时，不同级的峰交错排列，分不清谁是谁。所以它是这台装置不会混淆的测量范围。

边界情况：间距$d$越大，自由光谱范围越小，峰越密。峰的宽度按频率算是$\frac{\Delta\nu}{\mathcal F}$，这也大致是能分开的最小频率差（第 6 题）。

## 几何图像

![法布里-珀罗干涉仪：两块平行放置的玻璃板，相对的两个表面反射率都是 R，相距 d。光斜着射入后在两个表面之间来回反射，每碰到右边的表面一次，就漏出一束透射光；这些透射光互相平行，后一束比前一束多来回一趟，振幅乘上 R，相位落后 δ。它们叠加起来，δ 是 2π 的整数倍时透射最强](fabry-perot.svg)

图里只画了前四束透射光，越往后越弱。光在玻璃板里的偏折没有画。

$R$接近$1$时，后面几十束都和第一束差不多强。$\delta$只要偏离$2\pi$的整数倍一点点，它们的相位就依次错开，铺满一整圈，相互抵消。这就是峰变得极细的原因。:term[光栅]{id="physics.optics.diffraction-grating"}（diffraction grating）的缝越多，:term[主极大]{id="physics.optics.principal-maximum"}（principal maximum）越细，也是同一个道理。

:::anim{component="function-plot"}
range: { x: [0, 2.5], y: [0, 1.1] }
functions:
  - expr: "1/(1 + 4*r/(1 - r)^2*sin(pi*x)^2)"
    label: |
      反射率为$R$
  - expr: "1/(1 + 4*0.04/(1 - 0.04)^2*sin(pi*x)^2)"
    label: |
      反射率为$0.04$
sliders:
  - name: r
    min: 0.04
    max: 0.95
    step: 0.01
    default: 0.8
    label: |
      反射率$R$
:::

横轴是$\frac\delta{2\pi}$，透射峰落在整数上。纵轴是透射率$T$。第二条曲线是不镀膜的玻璃表面，$T$只是缓慢起伏，没有尖锐的峰。

滑块调:term[反射率]{id="physics.optics.reflectance"}。$R$越大，峰越细，峰之间越暗，峰顶始终是$1$。默认的${R=0.8}$，:term[精细度]{id="physics.optics.finesse"}约为$14$。

## 例题

### 例 1　法布里-珀罗干涉仪的分辨本领

空气间隔${d=5.0\,\mathrm{mm}}$、两面:term[反射率]{id="physics.optics.reflectance"}$0.90$的:term[法布里-珀罗干涉仪]{id="physics.optics.fabry-perot-interferometer"}，在波长$500\,\mathrm{nm}$附近垂直入射使用。求它的:term[自由光谱范围]{id="physics.optics.free-spectral-range"}、:term[精细度]{id="physics.optics.finesse"}，以及能分开的最小波长差。

**为什么想到这么做**：自由光谱范围${\Delta\nu=\frac c{2nd}}$，换成波长是$\frac{\lambda^2}{2nd}$。能分开的最小差约为自由光谱范围除以精细度。

**推导**：自由光谱范围是

$$
\Delta\nu=\frac{3.0\times10^8}{2\times5.0\times10^{-3}}\,\mathrm{Hz}=3.0\times10^{10}\,\mathrm{Hz} ,
$$

换成波长是

$$
\frac{(500\times10^{-9})^2}{2\times5.0\times10^{-3}}\,\mathrm m=2.5\times10^{-11}\,\mathrm m=0.025\,\mathrm{nm} .
$$

精细度${\mathcal F=\frac{\pi\sqrt{0.90}}{0.10}\approx29.8}$，所以能分开的最小波长差约是

$$
\frac{0.025\,\mathrm{nm}}{29.8}\approx8.4\times10^{-4}\,\mathrm{nm} .
$$

和波长相比，${\frac\lambda{\Delta\lambda}\approx6\times10^5}$。[衍射光栅](lesson:physics.optics.diffraction-gratings)第 4 题里有一块宽$5\,\mathrm{cm}$的:term[光栅]{id="physics.optics.diffraction-grating"}，它在第一级的这个数，只有这里的十分之一。

代价是自由光谱范围只有$0.025\,\mathrm{nm}$。测量前要先用光栅或棱镜，把光大致分开。

### 例 2　等倾的圆环

用一块被照亮的毛玻璃作光源，各个方向的光都有。光照到例 1 的:term[法布里-珀罗干涉仪]{id="physics.optics.fabry-perot-interferometer"}上（${\lambda=500\,\mathrm{nm}}$）。正对着装置看，透射光是一圈圈同心的亮环。中心恰好是亮点，求最里面两圈亮环对应的倾角。

**为什么想到这么做**：倾角$\theta$相同的光$\delta$相同，同一圈亮环上${2d\cos\theta=m\lambda}$。中心${\theta=0}$，:term[级次]{id="physics.optics.interference-order"}（order）最高，往外每一圈级次减$1$。

**推导**：中心的级次是

$$
m_0=\frac{2d}\lambda=\frac{2\times5.0\times10^{-3}}{500\times10^{-9}}=20000 ,
$$

是整数，中心亮。第$k$圈的级次是$m_0-k$：

$$
\cos\theta_k=\frac{m_0-k}{m_0}=1-\frac k{m_0} .
$$

角度小时${1-\cos\theta_k\approx\frac{\theta_k^2}2}$，所以${\theta_k\approx\sqrt{\frac{2k}{m_0}}}$。最里面两圈是

$$
\theta_1\approx0.010\,\mathrm{rad}\approx0.57^\circ,\qquad \theta_2\approx0.014\,\mathrm{rad}\approx0.81^\circ .
$$

亮环的倾角和$\sqrt k$成正比，所以越往外越密。

要把环拍下来，就用:term[焦距]{id="physics.optics.focal-length"}（focal length）为$f$的透镜，把这些光会聚到:term[焦点]{id="physics.optics.focal-point"}（focal point）所在的平面上。环的半径约为$f\theta_k$，见[薄透镜](lesson:physics.optics.thin-lenses)。${f=0.5\,\mathrm m}$时，第一圈的半径约$5\,\mathrm{mm}$，用尺子就能量。

## 常见误区

- 「:term[反射率]{id="physics.optics.reflectance"}越高，透射峰的峰顶越低，满足${2nd\cos\theta=m\lambda}$的光也透不过去多少。」两面反射率相同、不吸收光时，峰顶总是$1$，满足条件的光全部透过。反射率高，只是让峰变窄、峰之间变暗。所以各种波长平均起来，透过的光确实少了。
- 「:term[精细度]{id="physics.optics.finesse"}越高，能测的频率范围越大。」精细度说的是峰有多尖。测量范围由:term[自由光谱范围]{id="physics.optics.free-spectral-range"}决定，和反射率无关。自由光谱范围除以精细度，才是能分开的最小频率差。
- 「:term[多光束干涉]{id="physics.optics.multiple-beam-interference"}的峰和:term[双光束干涉]{id="physics.optics.interference"}的亮纹位置不同。」同样的两个表面，两种情形的峰都在同一处：往返一趟的相位差，连同反射的相位变化，是$2\pi$的整数倍。多光束只是让峰变尖、峰之间变暗。
