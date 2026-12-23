---
id: physics.optics.michelson-interferometer
title: |
  迈克耳孙干涉仪
goal: |
  会分析迈克耳孙干涉仪的条纹，并用它测量波长和相干长度。
prerequisites: [physics.optics.coherence, physics.optics.thin-film-interference]
minutes: 54
summary: |
  光分成两路再叠加；移动一面反射镜，就能数出光程差的变化。
status: reviewed
---

## 这一节要回答的问题

1887 年，迈克耳孙和莫雷想知道：地球在空间里飞奔，光顺着这个方向走和横着走，快慢是不是一样。他们让两束光沿互相垂直的两条路各走一个来回，比谁先回来。

照当时的设想，两束光回来的先后，差不到$10^{-15}$秒。那时没有一种钟分得清这么短的时间，他们却有把握看出来。不用钟，怎么知道两束光谁早到了这么一点？

## 讲解

### 装置

[双光束干涉](lesson:physics.optics.two-beam-interference)里的双缝，是从同一个:term[波阵面]{id="physics.optics.wavefront"}（wavefront）上取两小块，两束光挨得很近。[薄膜干涉](lesson:physics.optics.thin-film-interference)里的两束光，是一束光在两个表面上分出来的。可是膜的两个表面连在一起，没法单独调。

迈克耳孙（Albert Michelson）在 1881 年做的仪器，把一束光分成两路。两路各走各的，再合到一起。

::anchor{id="def-michelson"}
一块斜放$45^\circ$的玻璃板，背着光源的一面镀了半透半反膜，把一束光分成两路，这块板叫作分束器（beam splitter）。两路光各由一面反射镜原路反射回来，再在分束器上会合叠加。这样的装置叫作:term[迈克耳孙干涉仪]{id="physics.optics.michelson-interferometer"}（Michelson interferometer）。透射的那一路上，放一块和分束器同样厚、没有镀膜的玻璃板，叫作补偿板（compensator plate），使两路光穿过的玻璃一样厚。

读法：一束光在岔路口分成两半，各跑一个来回，回到岔路口再比一比。

为什么这样定义：两路光来自同一束入射光，是:term[相干光]{id="physics.optics.coherent-light"}（coherent light），会合时发生:term[干涉]{id="physics.optics.interference"}（interference）。两路又分开得很远，互相垂直。所以可以单独移动一面反射镜，或者在一路里放进别的东西，看条纹怎样变。它能用来测量，靠的就是这一点。

没有补偿板时，反射的一路穿过分束器的玻璃三次，透射的一路只穿过一次。玻璃对各种颜色的:term[折射率]{id="physics.optics.refractive-index"}（refractive index）不同，各种颜色的:term[光程差]{id="physics.optics.optical-path-difference"}（optical path difference）也就不一样。这在什么时候要紧，见第 8 题。

边界情况：两路的光程差超过光的:term[相干长度]{id="physics.optics.coherence-length"}（coherence length）时，干涉仪里照样有两束光，却看不到条纹。

### 等效的空气层

从观察者这边看，反射镜$M_2$经分束器成一个像$M_2'$，见下面的图。走$M_2$那一路的光，就像是从$M_2'$反射回来的。

于是两路光就像一层空气膜的两个表面反射的两束光，这两个表面是$M_1$和$M_2'$。这正是[薄膜干涉](lesson:physics.optics.thin-film-interference#thm-thin-film)的情形，只是两个「表面」可以随意挪动、调斜。

::anchor{id="thm-michelson-opd"}
定理（:term[迈克耳孙干涉仪]{id="physics.optics.michelson-interferometer"}的:term[光程差]{id="physics.optics.optical-path-difference"}）：仪器在空气里，$M_1$和$M_2'$平行、相距$d$。和反射镜的法线成$\theta$角射来的光，两路的光程差是$2d\cos\theta$。此外，两路在分束器上反射的情形不同，还差一个固定的相位。

读法：两臂差了$d$，正对着反射镜走的光一来一回，就差$2d$。斜着走的光差得少一些。

:::proof
**证明思路**：两路光相当于厚为$d$的空气膜的两个表面反射的光。:term[薄膜干涉]{id="physics.optics.thin-film-interference"}（thin-film interference）的光程差是$2nt\cos\theta_t$。这里的膜是空气，${n=1}$，膜厚$t$就是$d$。光在膜里不偏折，$\theta_t$就是$\theta$，代入得$2d\cos\theta$。

两路光在分束器上各反射一次。一路从玻璃那一侧射到膜上，另一路从空气那一侧，所以反射时的相位变化不同。倾角不大时，这个差对各个$\theta$几乎一样，只让整套条纹平移。
:::

边界情况：${d=0}$时两路的:term[光程]{id="physics.optics.optical-path-length"}（optical path length）相等。这时中心是亮是暗，由分束器镀的膜定。

### 等倾条纹

用扩展光源照明，各个方向的光都有。$M_1$和$M_2'$平行时，倾角相同的光:term[光程差]{id="physics.optics.optical-path-difference"}相同。看到的条纹，是以法线方向为中心的一圈圈同心圆环。

::anchor{id="def-equal-inclination"}
膜的厚度处处相同，扩展光源的光从各个方向射来。这时倾角相同的光光程差相同，明暗条纹沿倾角相同的方向分布，成为同心圆环。这样的条纹叫作:term[等倾条纹]{id="physics.optics.equal-inclination-fringes"}（fringes of equal inclination）。

读法：一圈就是一个倾角。同一圈上的光，两路之间都差同样多。

为什么这样定义：膜厚处处相同时，光程差$2d\cos\theta$只随倾角变，所以条纹按倾角来分。:term[等厚条纹]{id="physics.optics.equal-thickness-fringes"}（fringes of equal thickness）正好相反，它沿膜厚相同的地方分布，见[薄膜干涉](lesson:physics.optics.thin-film-interference#def-equal-thickness)。

中心${\theta=0}$处光程差最大，:term[级次]{id="physics.optics.interference-order"}（order）最高，往外逐渐降低。圆环越往外越密（第 4 题）。

边界情况：

- ${d=0}$时，各个方向的光程差都相同。整个视场一样亮或一样暗，没有圆环。
- $M_1$和$M_2'$稍微倾斜时，空气膜成了楔形。膜很薄时，看到的是一条条直的等厚条纹。

[多光束干涉与法布里-珀罗干涉仪](lesson:physics.optics.fabry-perot)例 2 里的同心亮环，也是等倾条纹。

::anchor{id="thm-fringe-count"}
定理（移动反射镜与条纹的移动）：$M_1$和$M_2'$平行，一面反射镜沿自己的法线、朝一个方向移动$\Delta d$，各处的光程差改变$2\Delta d\cos\theta$。视场中心每冒出或缩进一个圆环，反射镜就移动了$\frac\lambda2$。数出$N$个，${\Delta d=N\frac\lambda2}$。

读法：数圆环，就是用半个波长作尺子，量反射镜移动的距离。

:::proof
**证明思路**：中心的光程差是$2d$。$d$改变$\frac\lambda2$，光程差就改变一个波长，中心的级次变 1，亮暗正好经历一轮。

再看圆环往哪边走。某一圈亮环的级次$m$不变，${2d\cos\theta=m\lambda}$。$d$增大时$\cos\theta$变小，$\theta$变大，这一圈就往外扩。

每一圈都往外扩，中心就冒出新的一圈。$d$减小时正相反，圆环往里缩，在中心消失。
:::

### 测波长和相干长度

数出移动$\Delta d$时冒出的圆环数$N$，就得到波长${\lambda=\frac{2\Delta d}N}$（例 1）。反过来，已知波长，就能精密地量长度。

1892 年到 1893 年，迈克耳孙把国际米原器的长度和镉红线的波长作了比较。一米约是$155$万个镉红线的波长。他怎样找准起点和终点，见第 8 题。

从两路:term[光程]{id="physics.optics.optical-path-length"}相等的位置开始移动反射镜，:term[光程差]{id="physics.optics.optical-path-difference"}$2\Delta d$逐渐增大。条纹的:term[可见度]{id="physics.optics.fringe-visibility"}（visibility）随之变化。

光程差增大到:term[相干长度]{id="physics.optics.coherence-length"}${l_c\approx\frac{\lambda^2}{\Delta\lambda}}$时，条纹基本看不见了，见[相干性](lesson:physics.optics.coherence#thm-coherence-length)。所以反射镜移过的距离告诉我们，光的波长范围有多宽。

钠灯的两条黄线靠得很近，各成一套条纹。两套条纹时而对齐，时而错开，可见度就随光程差周期性地起伏，见[相干性](lesson:physics.optics.coherence)第 5 题。量出起伏的周期，就能算出两条谱线的波长差。

两条谱线一样亮时，可见度会降到零。实际上$D_2$线约是$D_1$线的两倍亮，可见度最低只降到约$\frac13$。

### 拿光自己当钟

现在回答开头的问题。光每振动一次，用时$\frac\lambda c$。波长$500\,\mathrm{nm}$的光，振动一次只要

$$
\frac{5.0\times10^{-7}\,\mathrm m}{3.0\times10^8\,\mathrm{m/s}}\approx1.7\times10^{-15}\,\mathrm s .
$$

两路光回来的先后每变化这么多，条纹就移动一条。看得出条纹移动了几十分之一条，就分得清不到$10^{-16}$秒的变化。所以不用另外的钟，光的振动就是钟。

可是单看条纹停在哪里，说不出谁先谁后，因为两臂不会恰好一样长。迈克耳孙和莫雷把干涉仪装在一块石台上，让石台浮在水银上慢慢转动。转过$90^\circ$，两路互换了方向。方向带来的那一点早晚也就颠倒过来，条纹应当移动。

实际移动的不到预期的二十分之一（第 5 题）。这个结果后来成了[狭义相对论](lesson:physics.special-relativity.postulates)光速不变的重要实验依据。

同一类仪器现在用来听宇宙的动静。2015 年 9 月，激光干涉引力波天文台（LIGO）记录到两个:term[黑洞]{id="physics.general-relativity.black-hole"}（black hole）合并发出的:term[引力波]{id="physics.general-relativity.gravitational-wave"}（gravitational wave）。它的两臂各长$4\,\mathrm{km}$，两臂的长度差最多只变了约$4\times10^{-18}\,\mathrm m$，是质子直径的几百分之一。这么小的变化怎样量出来，见第 7 题。

## 几何图像

![迈克耳孙干涉仪：光源 S 发出的光射到斜放 45° 的分束器 G1 上，一半反射向上到反射镜 M1，一半透过向右，穿过补偿板 G2 到反射镜 M2；两路光各自原路反射回来，在 G1 上会合，一起射向下方的观察者。从观察者这边看，M2 在 G1 里的像 M2′ 在 M1 上方，和 M1 平行、相距 d，干涉仪相当于 M1 和 M2′ 之间一层厚为 d 的空气膜](michelson.svg)

蓝线是经$M_1$反射的那一路，绿线是经$M_2$反射的那一路。两路在分束器$G_1$上会合，射向观察者。补偿板$G_2$让两路光穿过的玻璃一样厚。

虚线$M_2'$是$M_2$在分束器里的像，它离分束器和$M_2$一样远。从观察者看，整台仪器就是$M_1$和$M_2'$之间一层厚为$d$的空气膜。移动$M_1$就是改变膜厚，把$M_2$调斜就是让膜变成楔形。

:::anim{component="function-plot"}
range: { x: [0, 4], y: [0, 1.05] }
functions:
  - expr: "abs(cos(pi*2e6*x*s/589.3^2))*abs(sum(j, 0, 47, cos(pi*2e6*x*w*(j + 0.5)/(48*589.3^2)))/48)"
    label: |
      两条谱线时的可见度
  - expr: "abs(sum(j, 0, 47, cos(pi*2e6*x*w*(j + 0.5)/(48*589.3^2)))/48)"
    label: |
      只有一条谱线时的可见度
sliders:
  - name: s
    min: 0.1
    max: 1
    step: 0.05
    default: 0.6
    label: |
      两条谱线的波长差（$\mathrm{nm}$）
  - name: w
    min: 0.05
    max: 0.2
    step: 0.01
    default: 0.05
    label: |
      每条谱线的宽度（$\mathrm{nm}$）
:::

横轴是反射镜离开:term[光程]{id="physics.optics.optical-path-length"}相等位置的距离$\Delta d$，以$\mathrm{mm}$为单位，图上写作 x。:term[光程差]{id="physics.optics.optical-path-difference"}是它的$2$倍。纵轴是条纹的:term[可见度]{id="physics.optics.fringe-visibility"}。

光的中心波长是$589.3\,\mathrm{nm}$。两条谱线相差$s$，设它们一样亮。每条谱线宽$w$，这个范围里各个波长一样强。

只有一条谱线时，可见度随光程差慢慢下降。它第一次降到零时的光程差，就是:term[相干长度]{id="physics.optics.coherence-length"}。有两条谱线时，可见度还乘上一个$|\cos|$的因子，周期性地降到零又恢复。谱线越宽，恢复得越不完全。

默认的$0.6\,\mathrm{nm}$是钠的两条黄线的波长差。按一样亮算，反射镜每移动约$0.29\,\mathrm{mm}$，可见度降到零一次。实际的钠灯降不到零，见上面的讲解。

## 例题

### 例 1　数圆环测波长

用一台:term[迈克耳孙干涉仪]{id="physics.optics.michelson-interferometer"}测一束激光的波长。把反射镜$M_1$慢慢移动$0.1582\,\mathrm{mm}$，数得视场中心冒出了$500$个圆环。激光的波长是多少？

**为什么想到这么做**：反射镜移动$\Delta d$，中心的:term[光程差]{id="physics.optics.optical-path-difference"}改变$2\Delta d$。每冒出一个圆环，光程差改变一个波长，所以${2\Delta d=N\lambda}$。

**推导**：

$$
\lambda=\frac{2\Delta d}N=\frac{2\times0.1582\times10^{-3}}{500}\,\mathrm m\approx6.328\times10^{-7}\,\mathrm m=632.8\,\mathrm{nm} .
$$

这是氦氖激光的红光。一个波长太小，螺旋测不出来，五百个半波长却有$0.16\,\mathrm{mm}$，精密的螺旋就量得准。数的圆环越多，波长的相对误差越小。

### 例 2　量空气的折射率

在一臂里放一个长$5.00\,\mathrm{cm}$、两端是玻璃窗的气室，开始时充满空气，用波长$633\,\mathrm{nm}$的光照明。把气室慢慢抽成真空，视场中心一共缩进了$46$个圆环。空气的:term[折射率]{id="physics.optics.refractive-index"}是多少？

**为什么想到这么做**：光来回两次穿过气室。气室长$l$，抽气时这一路的:term[光程]{id="physics.optics.optical-path-length"}变化$2(n-1)l$。每缩进一个圆环，:term[光程差]{id="physics.optics.optical-path-difference"}变化一个波长。

**推导**：由${2(n-1)l=N\lambda}$，

$$
n-1=\frac{N\lambda}{2l}=\frac{46\times633\times10^{-9}}{2\times5.00\times10^{-2}}\approx2.91\times10^{-4} .
$$

空气的折射率约为$1.000291$。它和$1$只差万分之三，用折射的办法量，光几乎不偏。干涉仪却把这一点差别变成了几十个圆环，数一数就行。

这是接近$0\,^\circ\mathrm C$、一个大气压时的数。室温下空气稀一些，$n-1$也小一些。

## 常见误区

- 「:term[迈克耳孙干涉仪]{id="physics.optics.michelson-interferometer"}的条纹一定是同心圆环。」$M_1$和$M_2'$平行时才是圆环，那是:term[等倾条纹]{id="physics.optics.equal-inclination-fringes"}。两者略微倾斜、空气膜又很薄时，是直的:term[等厚条纹]{id="physics.optics.equal-thickness-fringes"}。
- 「两臂的长度差越大，圆环越稀疏。」正好相反。长度差越大，倾角改变同样一点，:term[光程差]{id="physics.optics.optical-path-difference"}就变得越多，圆环越密。
- 「反射镜移动$\Delta d$，光程差也改变$\Delta d$。」光来回走两次，光程差改变$2\Delta d$。所以中心每变化一个圆环，反射镜只移动半个波长。
