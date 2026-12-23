---
id: physics.optics.two-beam-interference
title: |
  双光束干涉
goal: |
  会求杨氏双缝干涉的条纹位置和条纹间距。
prerequisites: [physics.optics.huygens-principle, physics.optics.fermat-principle]
minutes: 47
summary: |
  两束相干光叠加，明暗由光程差决定；角度小时，双缝条纹等间距。
status: reviewed
---

## 这一节要回答的问题

两只手电筒照在同一面墙上，墙上只是更亮了，看不到明暗相间的条纹。让一束光穿过两条靠得很近的细缝，屏上却出现一排整齐的条纹。多开了一条缝，有些地方反而变暗了。

条纹出现在哪里，间距由什么决定？光的波长只有零点几微米，为什么用一把直尺就能把它量出来？

## 讲解

### 光的叠加和干涉

两列光在空间某处相遇，那里的电场是两者之和。光振动得极快，眼睛和仪器都跟不上。它们感受到的是光强，光强正比于电场平方的时间平均。

把两个电场相加再平方，除了各自的平方，还多出一个交叉项。它的大小取决于两列光的相位差（phase difference）。

::anchor{id="def-interference"}
两列光频率相同，在每一处的相位差又不随时间变，就叫作:term[相干光]{id="physics.optics.coherent-light"}（coherent light）。两列相干光的电场不互相垂直时，叠加以后有的地方加强、有的地方减弱，总光强不再处处等于两列光强之和，这种现象叫作:term[干涉]{id="physics.optics.interference"}（interference）。

读法：在每一处，两列光的步调差多少是一个固定的数。差得合适的地方亮，不合适的地方暗。

为什么这样定义：相位差固定，交叉项才不变，明暗才稳定得能看见。两只手电筒各自发光，相位差每时每刻都在乱变，交叉项平均下来是零。光强就是简单相加，所以墙上没有条纹。

普通光源发出的光，要分成两束再会合，相位差才可能固定。还要满足什么条件，见[相干性](lesson:physics.optics.coherence)。

边界情况：两列光的电场互相垂直时，和的平方就等于平方的和，没有交叉项。相位差再固定，也看不到条纹。电场朝哪个方向振动，见[偏振](lesson:physics.optics.polarization)。

::anchor{id="thm-two-beam"}
定理（双光束干涉的光强）：两束相干光在某点的电场沿同一直线振动，单独照射时的光强分别为$I_1$、$I_2$，相位差为$\delta$。叠加后的光强是${I=I_1+I_2+2\sqrt{I_1I_2}\cos\delta}$。

:::proof
**证明思路**：两束光在这一点的电场是$A_1\cos\omega t$和$A_2\cos(\omega t+\delta)$，它们的和记作$E$。先把$E$平方，再对时间取平均。各自的平方里，$\cos^2$的平均是$\frac12$。交叉的一项用积化和差：

$$
\cos\omega t\cos(\omega t+\delta)=\frac12\bigl[\cos\delta+\cos(2\omega t+\delta)\bigr] .
$$

后一项随时间飞快地振荡，平均是零，只剩下$\frac12\cos\delta$。所以

$$
\overline{E^2}=\frac{A_1^2}2+\frac{A_2^2}2+A_1A_2\cos\delta .
$$

三项依次对应$I_1$、$I_2$和$2\sqrt{I_1I_2}\cos\delta$。
:::

读法：总光强是两束光强之和，再加上一个可正可负的交叉项。步调一致时加得最多，步调相反时减得最多。

两束光一样强，各是$I_0$时，

$$
I=2I_0(1+\cos\delta)=4I_0\cos^2\frac\delta2 .
$$

- 相位差是$2\pi$的整数倍，最亮，是单独一束的 4 倍。
- 相位差是$\pi$的奇数倍，全暗，比只有一束光时还暗。

能量并没有凭空增减，只是重新分配。在一个明暗周期里平均，光强仍是$2I_0$。

### 光程差

::anchor{id="def-opd"}
两束光从同一点，或从同一个:term[波阵面]{id="physics.optics.wavefront"}（wavefront）上出发，走不同的路径到达某点。两条路径的:term[光程]{id="physics.optics.optical-path-length"}（optical path length）之差，叫作:term[光程差]{id="physics.optics.optical-path-difference"}（optical path difference），记作$\Delta$。它造成的相位差是${\delta=\frac{2\pi\Delta}{\lambda}}$，$\lambda$是光在真空中的波长。

读法：光程多一个波长，相位就多转一整圈。

为什么这样定义：光在:term[折射率]{id="physics.optics.refractive-index"}（refractive index）为$n$的介质里，波长缩短为$\frac\lambda n$。走过几何路程$s$，相位变化是

$$
\frac{2\pi s}{\lambda/n}=\frac{2\pi(ns)}{\lambda} .
$$

分子里的$ns$正好是光程。所以不论两束光经过什么介质，比较光程就能得到相位差。

边界情况：光在某些界面上反射时，相位还会突然变化$\pi$。两束光里只有一束这样时，光程差要另加半个波长，见[薄膜干涉](lesson:physics.optics.thin-film-interference)。

::anchor{id="def-order"}
光程差是波长的整数倍，${\Delta=m\lambda}$时，两束光相互加强，是亮纹。光程差是半波长的奇数倍，${\Delta=\Bigl(m+\frac12\Bigr)\lambda}$时，相互减弱，是暗纹。整数$m$叫作这条亮纹（或暗纹）的:term[级次]{id="physics.optics.interference-order"}（order）。

为什么这样定义：$m$数的是光程差里有几个整波长，等于按光程差给条纹排了号。${m=0}$是光程差为零的那条亮纹，往外依次是第$\pm1$级、第$\pm2$级。不管是什么装置，同一种光的同一级亮纹，光程差都相同。

边界情况：$m$可正可负，正负说的是条纹在零级亮纹的哪一侧。暗纹也用$m$编号，只是它的光程差多了半个波长。

### 杨氏双缝干涉

一束单色光先穿过一条细缝，再照到两条靠得很近的平行细缝$S_1$、$S_2$上。前面那条缝离它们一样远。

由:term[惠更斯原理]{id="physics.optics.huygens-principle"}（Huygens' principle），两条缝各自成为新的波源。它们在同一个:term[波阵面]{id="physics.optics.wavefront"}上，出发时步调一致，发出的是:term[相干光]{id="physics.optics.coherent-light"}。

::anchor{id="thm-young"}
定理（:term[杨氏双缝干涉]{id="physics.optics.young-double-slit"}，Young's double-slit interference）：两条很窄的平行细缝相距$d$，缝外是空气，波长为$\lambda$的单色光使它们同相地发光，屏和双缝平行，距离${L\gg d}$。屏上偏离中央角度$\theta$处，两束光的:term[光程差]{id="physics.optics.optical-path-difference"}${\Delta\approx d\sin\theta}$。角度很小时，离中央$y$处${\Delta\approx\frac{dy}{L}}$，第$m$级亮纹在${y_m=\frac{mL\lambda}d}$，暗纹在相邻两条亮纹的正中间，相邻亮纹的间距是${\Delta y=\frac{L\lambda}d}$。两条缝单独照射时的光强都是$I_0$，则${I=4I_0\cos^2\frac{\pi dy}{\lambda L}}$。

:::proof
**证明思路**：屏离得远，从两条缝到屏上同一点$P$的两条光线几乎平行，都和中轴成$\theta$。从$S_1$向$S_2P$作垂线，见下面的图。$S_2$到垂足的一段近似就是多走的路，长$d\sin\theta$。不取近似的算法，见第 5 题。

角度小时，${\sin\theta\approx\tan\theta=\frac yL}$，光程差就是$\frac{dy}L$。代入亮纹、暗纹的条件，得到两种条纹的位置。再算出${\frac\delta2=\frac{\pi dy}{\lambda L}}$，代入上面的光强公式。
:::

读法：中央附近的条纹像尺子上的刻度，一格一格等距排开，一格长$\frac{L\lambda}d$。

亮纹处的光强，是只开一条缝时的 4 倍，暗纹处却是零。多开一条缝反而变暗的，就是这些暗纹。

条纹间距是波长的$\frac Ld$倍。$d$是零点几毫米、$L$是一两米时，这个倍数大致是几千到一万。微小的波长就这样放大成毫米大小的间距，用尺子就能量。

边界情况：每条缝实际上也有宽度，往旁边去的光会变弱。离中央远的亮纹，就没有式子说的那么亮，见[单缝衍射](lesson:physics.optics.single-slit-diffraction)。

1801 年和 1803 年，杨（Thomas Young）在英国皇家学会的讲座里，用光的:term[干涉]{id="physics.optics.interference"}说明光是波。他还由干涉条纹算出了不同颜色光的波长。

1961 年，约恩松（Claus Jönsson）让电子束穿过双缝，也得到了这样的条纹，见[物质波](lesson:physics.quantum-mechanics.matter-waves)。

## 几何图像

![杨氏双缝：单色平面波照到间距为 d 的两条缝 S1、S2 上，两条缝发出的光到达距离为 L 的屏上一点 P；从 S1 向 S2P 作垂线，屏离得远时，S2 到垂足的一段近似等于两条路径之差，约为 d sinθ](young.svg)

图里的角度和缝间距都画得夸大了。实际上$d$不到$L$的千分之一，两条光线几乎平行。绿色的一小段，近似就是$S_2P$比$S_1P$多走的路，约为$d\sin\theta$。

:::anim{component="function-plot"}
range: { x: [-10, 10], y: [0, 1.15] }
functions:
  - expr: "cos(1000*pi*d*x/450)^2"
    label: |
      蓝光，$\lambda=450\,\mathrm{nm}$
  - expr: "cos(1000*pi*d*x/650)^2"
    label: |
      红光，$\lambda=650\,\mathrm{nm}$
sliders:
  - name: d
    min: 0.1
    max: 0.5
    step: 0.01
    default: 0.2
    label: |
      双缝间距$d$（$\mathrm{mm}$）
:::

横轴（图上写作 x）是屏上离中央的距离$y$，以$\mathrm{mm}$为单位，屏到双缝$1\,\mathrm m$。纵轴（图上写作 y）是光强，以最亮处为 1。两条曲线分别是蓝光和红光单独照射时的条纹。

拖动滑块，看缝间距变了，条纹怎样变。再看两条曲线的峰，哪里重合，哪里错开。用白光照射会看到什么，见第 8 题。

## 例题

### 例 1　量条纹间距

用氦氖激光（波长$632.8\,\mathrm{nm}$）照射间距$0.20\,\mathrm{mm}$的双缝，屏离双缝$1.5\,\mathrm m$。求相邻亮纹的间距，以及中央亮纹两侧第 3 条亮纹之间的距离。

**为什么想到这么做**：条纹等距排列，先用$\frac{L\lambda}d$求一格有多长。两侧的第 3 条亮纹各离中央 3 格，中间隔着 6 格。

**推导**：

$$
\Delta y=\frac{1.5\times632.8\times10^{-9}}{0.20\times10^{-3}}\,\mathrm m\approx4.75\times10^{-3}\,\mathrm m=4.75\,\mathrm{mm} .
$$

两侧第 3 条亮纹相距${6\Delta y\approx28.5\,\mathrm{mm}}$。

波长不到一微米，条纹间距却有近 5 毫米，是波长的 7500 倍。直尺量不了波长，却量得了条纹间距，再除以这个倍数就是波长。开头的问题就这样有了答案。

### 例 2　用条纹的移动量薄片的厚度

用波长$550\,\mathrm{nm}$的光做双缝实验。在一条缝后面贴上一片:term[折射率]{id="physics.optics.refractive-index"}$1.58$的薄云母片，屏上的条纹整体移动了 7 格。云母片有多厚？条纹是往哪一边移的？

单色光的条纹条条一样，单看它们，数不出移了几格。可以换成白光找出中央亮纹，看它移到了原来的第几条。这里不计云母的折射率随颜色的变化。

**为什么想到这么做**：厚$t$的一段路，原来是空气，现在是云母，这一路的:term[光程]{id="physics.optics.optical-path-length"}多了$(n-1)t$。中央亮纹在:term[光程差]{id="physics.optics.optical-path-difference"}为零的地方，只好挪开。每挪一格，光程差补回一个波长。

**推导**：${(n-1)t=7\lambda}$，所以

$$
t=\frac{7\times550\,\mathrm{nm}}{1.58-1}\approx6.64\times10^3\,\mathrm{nm}=6.64\,\mu\mathrm m .
$$

再看方向。贴了云母片的一路光程多了，几何路程就要短一些，两路的光程才能相等。所以条纹向贴了云母片的那条缝一侧移动。

这片云母的厚度，大约只有头发直径的十分之一。光程差每变一个波长，条纹就走一格，所以:term[干涉]{id="physics.optics.interference"}量得出这样小的长度。

## 常见误区

- 「两只手电筒照不出条纹，说明光不是波。」它们发出的光照样叠加，只是不相干，交叉项平均为零。看不到条纹，说明的是相位差不固定。
- 「暗纹处的光能量消失了。」能量只是重新分配。暗纹少的那部分，亮纹多出来。在一个周期里平均，光强仍是两束光之和。
- 「条纹间距和缝的宽度有关。」间距只由$L$、$\lambda$、$d$决定。缝宽影响的是条纹整体的亮暗分布，见[单缝衍射](lesson:physics.optics.single-slit-diffraction)。
- 「:term[光程差]{id="physics.optics.optical-path-difference"}就是两条路径的几何长度之差。」有介质时要用:term[光程]{id="physics.optics.optical-path-length"}。例 2 里两路的几何长度几乎相同，云母片却添出了 7 个波长的光程差。
