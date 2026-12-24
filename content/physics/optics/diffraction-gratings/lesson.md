---
id: physics.optics.diffraction-gratings
title: |
  衍射光栅
goal: |
  会求光栅主极大的位置和分辨本领，并用光栅分光。
prerequisites: [physics.optics.single-slit-diffraction]
minutes: 56
summary: |
  大量等间距的缝让亮纹变得又细又亮，不同波长分开，用来分光。
status: reviewed
---

## 这一节要回答的问题

光盘的一面是银白色的，上面没有彩色的颜料。拿到太阳底下转一转，它却闪出一道道彩虹。这些颜色是从哪里来的？

光谱仪里常有一块刻满细线的玻璃。钠灯的黄光穿过它，就分成两条线，波长只差千分之一。让光穿过两条缝，不同的颜色也会错开一点。把两条缝换成几千条，多出来的本事在哪里？

## 讲解

### 衍射光栅

光盘上的信息记在一圈圈的轨道上，相邻两圈只隔一两微米。光照上去，每一圈都把光向各个方向散开。这么多反光的细条整整齐齐地排在一起，和一排平行的狭缝是一回事。

::anchor{id="def-grating"}
在一块平板上刻出大量等宽、等间距的平行狭缝（或反射光的刻痕），叫作:term[衍射光栅]{id="physics.optics.diffraction-grating"}（diffraction grating）。相邻两条缝对应点之间的距离$d$叫作:term[光栅常量]{id="physics.optics.grating-constant"}（grating constant）。

读法：光栅就是一排很密、很整齐的缝，$d$说的是它有多密。

为什么这样定义：光栅的作用全靠许多条缝的光一起叠加，而各条缝的位置只由间距决定，所以用$d$描述它。常见的光栅每毫米刻几百到上千条，$d$在微米量级。它和可见光的波长相差不多，不同颜色的光偏离的角度才相差得开。

边界情况：

- 只有两条缝时，就是杨氏双缝。
- 刻在反射面上的光栅，把透过换成反射，光盘就相当于这样一块。下面的结论照样成立，只是角度从光直接反射回来的方向量起。

1821 年，夫琅禾费（Joseph von Fraunhofer）用 260 根平行的细金属丝做成光栅，量出了太阳光谱里 D 线的波长。

### 光栅方程

::anchor{id="thm-grating-equation"}
定理（:term[光栅方程]{id="physics.optics.grating-equation"}，grating equation）：波长为$\lambda$的平行光垂直照到:term[光栅常量]{id="physics.optics.grating-constant"}为$d$的:term[光栅]{id="physics.optics.diffraction-grating"}上。在:term[夫琅禾费衍射]{id="physics.optics.fraunhofer-diffraction"}（Fraunhofer diffraction）中，偏离原方向$\theta$处满足${d\sin\theta=m\lambda}$（${m=0,\pm1,\pm2,\dots}$）时，所有缝的光同相，相互加强。

读法：往这个方向看，每条缝的光都比旁边一条正好多走整数个波长。

:::proof
**证明思路**：如下面的图，相邻两条缝到远处同一点的:term[光程差]{id="physics.optics.optical-path-difference"}（optical path difference）都是$d\sin\theta$。它等于$m\lambda$时，相邻两条缝的光同相。

第一条缝和第$k$条缝的光程差是$(k-1)m\lambda$，也是整数个波长。所以所有缝的光都同相。
:::

条件和双缝的亮纹条件形式相同，见[双光束干涉](lesson:physics.optics.two-beam-interference#thm-young)。不同的是，这里有成千上万条缝一起加强。

::anchor{id="def-principal-maximum"}
在满足光栅方程的方向上，所有缝的光同相。只要每条缝自己在这个方向上有光，这里就出现一条亮纹，叫作:term[主极大]{id="physics.optics.principal-maximum"}（principal maximum）。整数$m$是它的:term[级次]{id="physics.optics.interference-order"}（order）。${m=0}$的是零级，在正前方。

读法：主极大就是所有缝齐心协力的那几个方向。缝很多时，它们又细又亮，下面来算。

为什么这样定义：光栅的图样里，最亮、也最有用的就是这些亮纹。它们的位置只由$d$和$\lambda$决定，和缝的数目、缝宽都无关。分光、测波长都靠它们。

边界情况：

- ${|\sin\theta|\le1}$，所以${|m|\le\frac d\lambda}$，只有有限几级。
- 光垂直入射时，零级对所有波长都在正前方，不能分光。

### 主极大为什么又细又亮

::anchor{id="thm-n-slit"}
定理（:term[多缝衍射]{id="physics.optics.diffraction"}（multiple-slit diffraction）的光强）：$N$条宽为$a$的缝组成:term[光栅常量]{id="physics.optics.grating-constant"}为$d$的:term[光栅]{id="physics.optics.diffraction-grating"}，波长为$\lambda$的平行光垂直照射。在:term[夫琅禾费衍射]{id="physics.optics.fraunhofer-diffraction"}中，偏离原方向$\theta$处的光强是${I=I_0\Bigl(\frac{\sin\beta}\beta\Bigr)^2\Bigl(\frac{\sin N\gamma}{N\sin\gamma}\Bigr)^2}$。这里${\beta=\frac{\pi a\sin\theta}\lambda}$，${\gamma=\frac{\pi d\sin\theta}\lambda}$，$I_0$是零级:term[主极大]{id="physics.optics.principal-maximum"}中心的光强。分母为零的地方，式子取极限值。

读法：一条缝自己往这个方向送多少光，乘上各条缝合起来有多齐。

:::proof
**证明思路**：每条缝在$\theta$方向产生的振动，振幅都正比于$\frac{\sin\beta}\beta$，见[单缝衍射](lesson:physics.optics.single-slit-diffraction#thm-single-slit-intensity)。相邻两条缝的相位依次差$2\gamma$。

用复数表示，$N$条缝的振动之和正比于一个等比数列的和：

$$
1+e^{2i\gamma}+\dots+e^{2i(N-1)\gamma}=\frac{1-e^{2iN\gamma}}{1-e^{2i\gamma}} .
$$

它的模是$\Bigl|\frac{\sin N\gamma}{\sin\gamma}\Bigr|$，见[复数表示与旋转矢量](lesson:physics.oscillations-waves.phasors)例 2。光强正比于模的平方。${\theta\to0}$时，$\frac{\sin N\gamma}{\sin\gamma}$趋于$N$。所以要除以$N^2$，正前方的光强才是$I_0$。
:::

两个因子各管一件事：

- $\Bigl(\frac{\sin N\gamma}{N\sin\gamma}\Bigr)^2$在${\gamma=m\pi}$处等于 1，也就是${d\sin\theta=m\lambda}$。它给出主极大的位置。
- $\Bigl(\frac{\sin\beta}\beta\Bigr)^2$是单缝衍射的因子。它决定各级主极大有多亮。

先看为什么细。从主极大的中心到旁边第一个暗处，$\gamma$只变化$\frac\pi N$。对应的角度是

$$
\Delta\theta=\frac\lambda{Nd\cos\theta} .
$$

$Nd$就是照亮的光栅的宽度。在零级，这个角度和宽$Nd$的单缝从中央到第一条暗纹的角度一样。所以照亮的缝越多，主极大越细。

再看为什么亮。中心处$N$条缝的光同相，光强是一条缝单独照射时的$N^2$倍。缝多到$N$倍，放过来的光只多到$N$倍，可是它们挤进了大约$\frac1N$那么窄的方向里。

单看各条缝叠加的因子，两个相邻主极大之间还有$N-1$个暗处，夹着$N-2$个小亮纹。缝多时，它们比主极大弱得多（第 5 题）。

### 缺级

::anchor{id="def-missing-order"}
:term[光栅方程]{id="physics.optics.grating-equation"}要求的某一级:term[主极大]{id="physics.optics.principal-maximum"}的方向，正好落在:term[单缝衍射]{id="physics.optics.diffraction"}的暗纹上，这一级主极大就看不到了。这叫作:term[缺级]{id="physics.optics.missing-order"}（missing order）。

读法：各条缝步调一致，可是谁也没有往这个方向送光。

为什么这样定义：在这个方向上，每条缝自己的光已经抵消成零，再多条缝叠加起来还是零。这时${d\sin\theta=m\lambda}$和${a\sin\theta=k\lambda}$同时成立，$k$是不为零的整数。两式相除，${m=k\frac da}$。

边界情况：

- ${d=3a}$时，第$\pm3$、$\pm6$……级缺级。
- ${d=2a}$时，除零级以外的偶数级都缺。
- $\frac da$不是简单的整数比时，看得到的几级里常常没有恰好缺的，但靠近单缝暗纹的主极大都很弱。

### 用光栅分光

同一级里$m$不变，$\theta$随$\lambda$变。对:term[光栅方程]{id="physics.optics.grating-equation"}两边求导：

$$
d\cos\theta\,\dv{\theta}{\lambda}=m .
$$

所以波长相差很小的$\dd\lambda$时，两种光分开的角度约是

$$
\dd\theta=\frac{m\,\dd\lambda}{d\cos\theta} .
$$

:term[级次]{id="physics.optics.interference-order"}越高、:term[光栅常量]{id="physics.optics.grating-constant"}越小，不同的颜色分得越开。

白光照射时，零级仍是白色。其余每一级都展开成一条光谱，紫光在内侧，红光在外侧。棱镜把紫光偏折得更多，正好相反。级次高时，相邻两级的光谱会重叠（例 1）。

光分开了，还要看亮纹有多宽，才知道能不能认出是两条。

::anchor{id="def-chromatic-resolving-power"}
两条波长相近的谱线，一条的:term[主极大]{id="physics.optics.principal-maximum"}正好落在另一条同一级主极大旁边的第一个暗处时，认为它们刚好能分开。这时的波长差记作$\Delta\lambda$，${R=\frac\lambda{\Delta\lambda}}$叫作:term[光栅]{id="physics.optics.diffraction-grating"}在这一级的:term[色分辨本领]{id="physics.optics.chromatic-resolving-power"}（chromatic resolving power）。

读法：${R=1000}$，就是波长相差千分之一的两条谱线刚好分得开。

为什么这样定义：主极大有一定的宽度，两条谱线靠得太近，两个主极大就叠成一条。以落在第一个暗处为界，两者之间还有一个看得出的凹陷，能认出是两条。$R$是两个波长之比，和用什么长度单位无关。

边界情况：

- 这是一种约定的标准。判断两个光斑能不能分开时还会用到它，见[圆孔衍射与分辨本领](lesson:physics.optics.resolving-power)。
- 光源的谱线自己也有宽度。两条谱线的间隔比这个宽度还小时，再好的光栅也分不开。

::anchor{id="thm-resolving-power"}
定理（光栅的色分辨本领）：照亮$N$条缝的光栅，在第$m$级（${m\ge1}$）的色分辨本领是${R=mN}$。

读法：每多照亮一条缝，每升高一级，能分开的波长差都更小。零级不分光，不谈分辨本领。

:::proof
**证明思路**：波长$\lambda$的第$m$级主极大在${d\sin\theta=m\lambda}$。它旁边的第一个暗处，$\gamma$多变化$\frac\pi N$，也就是${d\sin\theta=m\lambda+\frac\lambda N}$。

波长$\lambda+\Delta\lambda$的第$m$级主极大在${d\sin\theta=m(\lambda+\Delta\lambda)}$。两者重合时，${m\Delta\lambda=\frac\lambda N}$，所以${R=\frac\lambda{\Delta\lambda}=mN}$。
:::

色分辨本领只由级次和照亮的缝数决定，和光栅常量没有直接关系。光栅常量的影响是间接的：光栅一样宽时，光栅常量小，缝数就多。

## 几何图像

![光栅方程：平行光垂直照到光栅上，相邻两条缝相距 d（光栅常量），看各缝沿偏离原方向 θ 射向远处同一点的光。过最上面一条缝作和光线垂直的直线，从这条直线往后各条光线的路程相同；相邻两条缝的光程差都是 d sinθ，它等于波长的整数倍时，所有缝的光同相，相互加强，是主极大](grating.svg)

图里的虚线过最上面一条缝，和光线垂直。从它往后，各条光线到远处同一点的路程相同。

第二条缝的光多走$d\sin\theta$（绿色粗线）。往下各条缝依次多走$2d\sin\theta$、$3d\sin\theta$……（灰色粗线）。${d\sin\theta=\lambda}$时，每条缝都比上一条多走一个波长，所有缝的光同相。

:::anim{component="function-plot"}
range: { x: [-3.5, 3.5], y: [0, 1.1] }
functions:
  - expr: "(sin(k*pi*(x + 1e-7))/(k*sin(pi*(x + 1e-7))))^2*(sin(pi*(x + 1e-7)/3)/(pi*(x + 1e-7)/3))^2"
    label: |
      光栅衍射的光强
  - expr: "(sin(pi*(x + 1e-7)/3)/(pi*(x + 1e-7)/3))^2"
    label: |
      单缝衍射的因子
sliders:
  - name: k
    min: 1
    max: 12
    step: 1
    default: 5
    label: |
      缝数$N$
:::

横轴是$\frac{d\sin\theta}\lambda$（图上写作$x$），:term[主极大]{id="physics.optics.principal-maximum"}落在整数上。纵轴是光强，以零级主极大的中心为 1。

:term[光栅常量]{id="physics.optics.grating-constant"}取缝宽的 3 倍。第二条曲线是:term[单缝衍射]{id="physics.optics.diffraction"}的因子，各级主极大的高度都被它限制住。

滑块调缝数$N$：

- ${N=1}$时就是单缝衍射。
- $N$增大，主极大的位置不变，越来越细。
- 第$\pm3$级正好落在单缝衍射的暗纹上，:term[缺级]{id="physics.optics.missing-order"}。

## 例题

### 例 1　光盘上的彩虹

光盘上信息轨道的间距约$1.6\,\mu\mathrm m$，可以看作:term[光栅常量]{id="physics.optics.grating-constant"}$1.6\,\mu\mathrm m$的:term[反射光栅]{id="physics.optics.diffraction-grating"}。白光（$400\,\mathrm{nm}$到$700\,\mathrm{nm}$）垂直照射，第一级、第二级光谱各在什么角度范围？第三级呢？

**为什么想到这么做**：垂直入射的反射光栅，:term[主极大]{id="physics.optics.principal-maximum"}的方向也满足${d\sin\theta=m\lambda}$。把光谱两端的波长分别代进去，就得到每一级的范围。

**推导**：前两级，紫光和红光各在：

| 哪一级 | $400\,\mathrm{nm}$的$\sin\theta$ | $700\,\mathrm{nm}$的$\sin\theta$ | $\theta$的范围 |
| --- | --- | --- | --- |
| 第一级 | $\frac{0.40}{1.6}$，是 0.25 | $\frac{0.70}{1.6}$，约 0.44 | $14.5^\circ$到$25.9^\circ$ |
| 第二级 | 0.50 | 0.875 | $30.0^\circ$到$61.0^\circ$ |

这两级不重叠。

第三级，${\sin\theta=\frac{3\lambda}d\le1}$要求${\lambda\le533\,\mathrm{nm}}$。紫光在$48.6^\circ$，波长再长就更偏，到$533\,\mathrm{nm}$的绿光已经贴着盘面。更长的波长在第三级看不到。

第三级和第二级重叠。在$48.6^\circ$处，第三级的$400\,\mathrm{nm}$紫光和第二级的$600\,\mathrm{nm}$橙光落在一起。

光盘并没有给光添上颜色。太阳光里本来就有各种颜色，光盘把它们送到了不同的方向。

### 例 2　分开钠的两条黄线

钠灯的黄光主要是$589.0\,\mathrm{nm}$和$589.6\,\mathrm{nm}$两条谱线。用每毫米$600$条线的:term[光栅]{id="physics.optics.diffraction-grating"}在第一级观察，至少要照亮多宽的光栅？两条谱线在第一级相隔多大的角度？

**为什么想到这么做**：先由${R=\frac\lambda{\Delta\lambda}}$求出要多大的:term[色分辨本领]{id="physics.optics.chromatic-resolving-power"}。在第一级，${R=N}$，就知道要照亮几条缝。角度差用${\dd\theta=\frac{m\,\dd\lambda}{d\cos\theta}}$。

**推导**：${R=\frac{589.3}{0.6}\approx982}$，第一级至少要照亮约 982 条缝。:term[光栅常量]{id="physics.optics.grating-constant"}是${d=\frac1{600}\,\mathrm{mm}\approx1.667\,\mu\mathrm m}$，照亮的宽度至少是

$$
982\times1.667\,\mu\mathrm m\approx1.64\,\mathrm{mm} .
$$

再求角度差。${\sin\theta=\frac{0.5893}{1.667}\approx0.354}$，${\cos\theta\approx0.935}$，所以

$$
\dd\theta\approx\frac{0.6\times10^{-9}}{1.667\times10^{-6}\times0.935}\,\mathrm{rad}\approx3.8\times10^{-4}\,\mathrm{rad}\approx0.022^\circ .
$$

不到两毫米宽的一小块光栅，就能分开波长只差千分之一的两条线。

只有两条缝时，${N=2}$，要到第 491 级，$mN$才有这么大，而这里最高只有第 2 级。两条缝也会让这两种颜色在第一级错开$0.022^\circ$，可是亮纹太宽，叠在一起认不出来。几千条缝多出来的本事，就是把亮纹变细。

## 常见误区

- 「缝越多，:term[主极大]{id="physics.optics.principal-maximum"}离中央越远。」主极大的位置只由${d\sin\theta=m\lambda}$决定，和缝数无关。缝多了，主极大只是变细、变亮。
- 「:term[光栅]{id="physics.optics.diffraction-grating"}把紫光偏折得多、红光偏折得少，和棱镜一样。」正好相反。同一级里波长越长，${\sin\theta=\frac{m\lambda}d}$越大，红光偏离得最多。
- 「满足:term[光栅方程]{id="physics.optics.grating-equation"}的方向上一定有亮纹。」:term[单缝衍射]{id="physics.optics.diffraction"}的因子在那里为零时，这一级:term[缺级]{id="physics.optics.missing-order"}，看不到。
- 「照亮的缝数相同时，:term[光栅常量]{id="physics.optics.grating-constant"}越小，同一级的:term[色分辨本领]{id="physics.optics.chromatic-resolving-power"}越高。」缝数和:term[级次]{id="physics.optics.interference-order"}都不变，${R=mN}$就不变。光栅常量小，同一级里不同颜色分得更开，可是主极大也按同样的比例变宽，能分开的最小波长差还是那么大。光栅一样宽时才不同：光栅常量小，缝数多，同一级的$R$就大（各用最高一级来比，见第 4 题）。
