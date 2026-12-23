---
id: physics.optics.coherence
title: |
  相干性
goal: |
  会区分时间相干性和空间相干性，并估计相干长度。
prerequisites: [physics.optics.two-beam-interference]
minutes: 60
summary: |
  光的波长范围决定相干长度，光源的大小决定相干宽度。
status: reviewed
---

## 这一节要回答的问题

两条细缝相隔零点几毫米，用阳光直接照上去，屏上看不到条纹。在前面挡一块板，只留一个针孔让阳光通过，光弱了许多，条纹反而出来了。这是为什么？

有了针孔，也只有中央附近几条看得清。换成激光，却能看到一长排。同一光源分出的两束光，要满足什么条件，条纹才清楚？

## 讲解

### 条纹可见度

条纹清楚不清楚，要看亮处和暗处的光强差多少。只看差值不够，它还随光源的强弱变。所以要拿差值和光强本身比较。

::anchor{id="def-visibility"}
取相邻的一条亮纹和一条暗纹，中心的光强分别是$I_{\max}$和$I_{\min}$。${V=\frac{I_{\max}-I_{\min}}{I_{\max}+I_{\min}}}$叫作这里的:term[条纹可见度]{id="physics.optics.fringe-visibility"}（fringe visibility）。

读法：$V$说的是，明暗之差在两处光强之和里占多大一份。

为什么这样定义：分母也是光强，除过以后，$V$是一个没有单位的数，只反映明暗的对比。只取相邻的两条，是因为条纹可以在中央清楚，到了旁边就模糊。

边界情况：暗纹全黑时${V=1}$，条纹最清楚。光强处处一样时${V=0}$，看不到条纹。光强不会是负数，所以$V$总在 0 和 1 之间。

两束:term[相干光]{id="physics.optics.coherent-light"}（coherent light）不一样强时，暗纹就不全黑，$V$小于 1。差多少，由[双光束干涉](lesson:physics.optics.two-beam-interference#thm-two-beam)的光强公式算得出来，见第 4 题。

更常见的原因是另外两种：光不是严格单色的，或者光源有一定大小。这时屏上叠着好几套互相错开的条纹。下面分别来看。

### 时间相干性

实际的光都不是严格单色的，而是包含一段波长范围。设波长分布在$\lambda$附近的一段范围里，范围宽$\Delta\lambda$，比$\lambda$小得多。各个波长的光各自产生一套条纹。它们互不相干，光强直接相加。

:term[光程差]{id="physics.optics.optical-path-difference"}（optical path difference）为零处，各套条纹都是亮纹，叠起来最清楚。光程差从零增大，波长不同的条纹就越错越开，:term[可见度]{id="physics.optics.fringe-visibility"}降下来。

::anchor{id="def-coherence-length"}
一束光分成两束再会合，光程差从零增大，到条纹第一次基本看不见时的光程差，叫作这束光的:term[相干长度]{id="physics.optics.coherence-length"}（coherence length），记作$l_c$。光在真空中走过相干长度所用的时间${\tau_c=\frac{l_c}c}$，叫作:term[相干时间]{id="physics.optics.coherence-time"}（coherence time）。一束光和它自己延迟一段时间后的光能够:term[干涉]{id="physics.optics.interference"}（interference）的性质，叫作:term[时间相干性]{id="physics.optics.temporal-coherence"}（temporal coherence）。相干时间越长，时间相干性越好。

读法：拿一束光和晚来一步的自己比，晚多少还对得上步调，量的就是相干时间。

为什么这样定义：两束光会合时有光程差，就相当于让一束光和晚来一步的自己相遇。用条纹消失时的光程差作标准，量的正是光能和多久以前的自己保持相位关系。

条纹是逐渐变模糊的。消失得快慢，还和各个波长的光强怎样分布有关。所以相干长度只是一个量级。

边界情况：

- 严格单色的光，光程差多大，条纹都一样清楚，相干长度无限大。
- 光里只有分开的几条谱线时，条纹消失以后，还会重新变清楚，见第 5 题。所以定义里写明是第一次。

::anchor{id="thm-coherence-length"}
定理（相干长度的估计）：光的波长连成一片，分布在$\lambda$附近宽为$\Delta\lambda$的范围里，${\Delta\lambda\ll\lambda}$，则相干长度${l_c\approx\frac{\lambda^2}{\Delta\lambda}}$。用频率范围$\Delta\nu$表示，相干时间${\tau_c\approx\frac1{\Delta\nu}}$。

:::proof
**证明思路**：设范围里各个波长的光一样强。光程差是$\Delta$时，波长$\lambda$的光，两路之间的相位差是$\frac{2\pi\Delta}{\lambda}$。波长换成$\lambda+\Delta\lambda$，相位差减少约

$$
\frac{2\pi\Delta\,\Delta\lambda}{\lambda^2} .
$$

这个数达到$2\pi$时，范围里各个波长的条纹依次错开，正好均匀铺满一个明暗周期。加起来是均匀的光，所以${l_c=\frac{\lambda^2}{\Delta\lambda}}$。

再换成频率。由${\nu=\frac c\lambda}$，得${\Delta\nu\approx\frac{c\,\Delta\lambda}{\lambda^2}}$。于是${\tau_c=\frac{l_c}c\approx\frac1{\Delta\nu}}$。
:::

读法：光的颜色越纯，两束光能差的路就越长。

从发光的过程也能看出这个结论。设想光源发出的是一段一段有限长的波，先后各段之间的相位毫无关系。

- 光程差比一段波短得多时，会合的大多是同一段波分出来的两部分。相位差固定，能够干涉。
- 光程差超过一段波的长度时，会合的是先后发出的两段波。相位差乱变，看不到条纹。

所以相干长度大致就是这段波的长度。波越短，包含的波长范围越宽。

一段波有多长，要看发光的原子受不受打扰。[孤立的氢原子从 2p 落到 1s](lesson:physics.quantum-mechanics.radiative-transitions)，平均要 1.6 纳秒。光在这段时间里走约半米，这段波大致就有这么长。灯里的原子却互相碰撞，碰一次，相位就乱一次，波断成更短的几段。

原子还在乱跑，由于:term[多普勒效应]{id="physics.oscillations-waves.doppler-effect"}（Doppler effect），各自的频率略有高低，波长范围又宽了许多。所以普通气体灯的相干长度比孤立原子的短得多，高压灯的还不到一毫米。

白光更短。它的波长从约$400\,\mathrm{nm}$到$700\,\mathrm{nm}$，取${\lambda\approx550\,\mathrm{nm}}$。范围这样宽，上面的估计只给得出量级：${l_c\approx1\,\mu\mathrm m}$，不过两个波长。

第$m$级亮纹处，光程差是$m\lambda$。它不能超过$l_c$，所以中央每一侧看得清的亮纹，大约有${\frac{l_c}{\lambda}=\frac{\lambda}{\Delta\lambda}}$条。白光只有几条，见[双光束干涉](lesson:physics.optics.two-beam-interference)第 8 题。激光的波长范围极窄，就有一长排。

### 空间相干性

光源有一定大小时，问题出在另一个方向。宽为$b$的光源离双缝$D$。光源上不同的点各自发光，互不相干。每一点发出的光都穿过双缝，在屏上产生一套条纹，各套的光强直接相加。

设屏到双缝的距离是$L$。光源上偏离中轴$s$的一点，它的条纹整体移动$\frac{sL}D$，方向和$s$相反，见[双光束干涉](lesson:physics.optics.two-beam-interference)第 6 题。所以各点的条纹互相错开。

::anchor{id="def-spatial-coherence"}
光源不动，双缝间距从很小增大，到条纹第一次基本看不见时的缝间距，叫作光在双缝处的:term[相干宽度]{id="physics.optics.coherence-width"}（coherence width），记作$w$。同一:term[波阵面]{id="physics.optics.wavefront"}（wavefront）上横向分开的两点，光振动能够:term[干涉]{id="physics.optics.interference"}的性质，叫作:term[空间相干性]{id="physics.optics.spatial-coherence"}（spatial coherence）。相干宽度越大，空间相干性越好。

读法：$w$是一个横着量的尺寸。在光里相隔比它近得多的两点取光，合得出清楚的条纹。

为什么这样定义：两条缝在同一波阵面上，它们的光能不能干涉，要看两条缝隔多远。用条纹消失时的缝间距作标准，量的就是横向相隔多远仍然相干。条纹也是逐渐变模糊的，所以$w$同样只是一个量级。

边界情况：点光源发出的光，同一波阵面上任意两点都相干，相干宽度无限大。照到双缝上的光来自许多互不相干的点，相干宽度才有限。

::anchor{id="thm-coherence-width"}
定理（相干宽度的估计）：宽为$b$的光源各处一样亮，各点互不相干，离双缝${D\gg b}$，对双缝张的角${\theta_s\approx\frac bD}$，光的波长为$\lambda$，则相干宽度${w\approx\frac{\lambda}{\theta_s}}$。双缝间距远小于$w$时条纹清楚，增大到$w$时条纹第一次消失。

:::proof
**证明思路**：设双缝间距是$d$。光源两端的点产生的条纹相互错开$\frac{bL}D$，中间各点的条纹依次排在两者之间。一个条纹间距是$\frac{L\lambda}d$。错开的距离等于它时，各点的条纹均匀铺满一个明暗周期，叠加成均匀的光：

$$
\frac{bL}D=\frac{L\lambda}d,\qquad d=\frac{\lambda D}b=\frac\lambda{\theta_s} .
$$
:::

读法：光源看上去越小，横着相隔得越远的两点还能相干。屏的距离$L$在两边约掉了，相干宽度只由波长和光源张的角决定。

现在可以回答开头的问题。太阳看上去张约半度的角，阳光的相干宽度只有几十微米（例 2），比通常的双缝间距小。太阳上各点的条纹互相填平，屏上就看不出明暗。

挡上针孔，照亮双缝的就不再是整个太阳，而是小小的一个针孔。它张的角小得多，相干宽度就大得多。1803 年，杨在窗板上开孔，盖上厚纸，用细针在纸上扎一个小孔，让阳光穿过它再做实验。

反过来，量出条纹消失时的缝间距，就能算出光源张的角。天文学家用这个办法量过恒星，见第 7 题。

激光的空间相干性和:term[时间相干性]{id="physics.optics.temporal-coherence"}通常都比普通光源好得多，见[激光](lesson:physics.optics.lasers)。

## 几何图像

![空间相干性：宽为 b 的光源离双缝 D，上端 A 和下端 B 发出的光各自穿过间距为 d 的双缝，在屏上形成一套条纹；光源对双缝张的角为 θs，这个角越大，两套条纹错开得越多；图里两套条纹错开半个间距，一套的亮纹落在另一套的暗纹上，叠加后是均匀的光](spatial-coherence.svg)

图里只画了光源两端 A、B 的光。它们的两套条纹错开半个间距，一套的亮纹落在另一套的暗纹上。如果光源只有这两个点，叠加后就是均匀的光。

实际的光源上，A 和 B 之间还有连续分布的许多点，它们的条纹依次排在这两套之间。两端要错开一整个间距，叠加后才完全均匀，这就是上面的定理。

:::anim{component="function-plot"}
range: { x: [0, 20], y: [0, 1.15] }
functions:
  - expr: "(1 + sum(j, 0, 47, cos(pi*w*x*(j + 0.5)/(48*360)))/48*cos(2*pi*x/0.6))/2"
    label: |
      光强
  - expr: "abs(sum(j, 0, 47, cos(pi*w*x*(j + 0.5)/(48*360)))/48)"
    label: |
      条纹可见度$V$
sliders:
  - name: w
    min: 10
    max: 100
    step: 1
    default: 30
    label: |
      波长范围$\Delta\lambda$（$\mathrm{nm}$）
:::

横轴（图上写作 x）是两束光的:term[光程差]{id="physics.optics.optical-path-difference"}$\Delta$，以$\mu\mathrm m$为单位。纵轴（图上写作 y）是光强，以光程差为零处为 1。光的中心波长是$600\,\mathrm{nm}$，各个波长在宽为$\Delta\lambda$的范围里一样强。

光程差从零增大，明暗起伏越来越小，在${\Delta=\frac{\lambda^2}{\Delta\lambda}}$处第一次完全消失，这就是:term[相干长度]{id="physics.optics.coherence-length"}。滑块调$\Delta\lambda$，看消失的地方怎样移动。消失以后又会怎样，第 6 题换成有一定大小的光源，算的是同样的式子。

## 例题

### 例 1　发光二极管的相干长度

一只红色发光二极管（light-emitting diode，LED）发出的光，中心波长$630\,\mathrm{nm}$，波长范围约$20\,\mathrm{nm}$。求它的:term[相干长度]{id="physics.optics.coherence-length"}和:term[相干时间]{id="physics.optics.coherence-time"}。用它做双缝实验，中央两侧大约各能看清几条亮纹？

**为什么想到这么做**：相干长度由波长范围决定。第$m$级亮纹处，:term[光程差]{id="physics.optics.optical-path-difference"}是$m\lambda$，它超过相干长度，条纹就看不清了。

**推导**：先求相干长度，再除以光速。

$$
l_c\approx\frac{\lambda^2}{\Delta\lambda}=\frac{(630\times10^{-9})^2}{20\times10^{-9}}\,\mathrm m\approx1.98\times10^{-5}\,\mathrm m\approx20\,\mu\mathrm m ,
$$

$$
\tau_c=\frac{l_c}c\approx\frac{1.98\times10^{-5}}{3.00\times10^8}\,\mathrm s\approx6.6\times10^{-14}\,\mathrm s .
$$

看得清的亮纹到${m\approx\frac{l_c}\lambda=\frac\lambda{\Delta\lambda}\approx31}$为止，中央两侧各约 30 条。

这比白光的几条多得多，看上去颜色已经很纯的光，条纹却仍旧数得完。窄带的激光又是另一番光景，见第 3 题。

### 例 2　阳光的相干宽度

从地球上看，太阳的角直径（angular diameter）约$0.533^\circ$。波长取$550\,\mathrm{nm}$。

（1）用阳光直接照射双缝，缝间距多大时条纹消失？

（2）先让阳光穿过直径$0.50\,\mathrm{mm}$的小孔，在小孔后$1.0\,\mathrm m$处放双缝。双缝处的:term[相干宽度]{id="physics.optics.coherence-width"}是多少？

**为什么想到这么做**：相干宽度${w\approx\frac\lambda{\theta_s}}$，除了波长，只看光源对双缝张的角。小孔被阳光照亮，就相当于一个张角小得多的新光源。

**推导**：（1）${\theta_s=0.533^\circ\approx9.30\times10^{-3}\,\mathrm{rad}}$，

$$
w\approx\frac{550\times10^{-9}}{9.30\times10^{-3}}\,\mathrm m\approx5.9\times10^{-5}\,\mathrm m=59\,\mu\mathrm m .
$$

双缝间距一般是零点几毫米，比它大得多，阳光直接照射看不到条纹。

（2）小孔的直径比阳光的相干宽度大得多，孔上各处的光多半互不相干。它可以看作宽$0.50\,\mathrm{mm}$的光源，张角是${\theta_s=\frac{0.50\times10^{-3}}{1.0}=5.0\times10^{-4}\,\mathrm{rad}}$，

$$
w\approx\frac{550\times10^{-9}}{5.0\times10^{-4}}\,\mathrm m=1.1\times10^{-3}\,\mathrm m=1.1\,\mathrm{mm} .
$$

这比零点几毫米的缝间距大，条纹就看得清了。小孔只放过太阳光的一小部分，却把相干宽度变成了近 20 倍。

太阳和小孔都是圆的，精确的结果要乘约 1.22（第 7 题），量级不变。

## 常见误区

- 「只有激光才能:term[干涉]{id="physics.optics.interference"}，普通光源的光不能。」普通光源的光，只要:term[光程差]{id="physics.optics.optical-path-difference"}比:term[相干长度]{id="physics.optics.coherence-length"}小、缝间距比:term[相干宽度]{id="physics.optics.coherence-width"}小，同样能干涉。杨在 1803 年用的就是阳光。
- 「光程差超过相干长度，两束光就不再叠加了。」两束光照样叠加，只是相位差乱变，交叉项平均为零。光强等于两束光强之和，看不到条纹。
- 「相干宽度只和光源的大小有关。」它由光源对双缝张的角决定。同一个光源挪远一些，张角变小，相干宽度就变大。恒星本身极大，却离得极远，星光的相干宽度反而比阳光的大得多。
- 「:term[时间相干性]{id="physics.optics.temporal-coherence"}和:term[空间相干性]{id="physics.optics.spatial-coherence"}说的是一回事。」时间相干性管的是光和晚来一步的自己，由波长范围决定。空间相干性管的是同一:term[波阵面]{id="physics.optics.wavefront"}上横向分开的两点，由光源张的角决定。很大的单色灯，时间相干性好，空间相干性却差。
