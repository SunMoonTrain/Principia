---
id: physics.general-relativity.light-deflection
title: |
  光线偏折
goal: |
  会求光线经过太阳附近时的偏折角，并说明光子球和黑洞的影子有多大。
prerequisites: [physics.general-relativity.schwarzschild-solution, physics.newtonian-mechanics.central-forces]
minutes: 106
summary: |
  弱偏折时，光从球形天体外经过，来去全程共偏$\frac{4GM}{c^2b}$，$b$是瞄准距离。
status: reviewed
---

## 这一节要回答的问题

1911 年，爱因斯坦（Albert Einstein）只用:term[等效原理]{id="physics.general-relativity.equivalence-principle"}（equivalence principle），算出擦过太阳边缘的星光会拐一点弯。照今天的数，是$0.876$角秒。1915 年他有了新的引力理论，又算一次，得到$1.75$角秒，正好是两倍。

漏掉的那一半是什么？1919 年的日食，又怎样在两个数之间作了判决？

## 讲解

### 1911 年的算法

星光从很远处来，擦过太阳，再到地球。沿着光路，想象摆着许多间小实验室，每一间都相对太阳静止。

[爱因斯坦等效原理与局部惯性系](lesson:physics.general-relativity.einstein-equivalence-principle)例 1 说过，在这样的实验室里看，光会往下落。落下的加速度和物体一样，是当地的$g$。爱因斯坦当年用的说法是光速随地点变，和下面的算法得到同一个式子。这句话怎样说才站得住，见[度规与弯曲时空](lesson:physics.general-relativity.spacetime-metric)第 8 题。

光几乎沿直线走，设它离太阳中心最近是$b$。走到离最近点$x$远的地方，引力里垂直于光路的那一份是

$$
\frac{GM}{x^2+b^2}\cdot\frac b{\sqrt{x^2+b^2}}=\frac{GMb}{(x^2+b^2)^{3/2}} .
$$

光走过$\dd x$，用时$\frac{\dd x}c$。把每一间实验室里得到的横向速度加起来，

$$
v_\perp=\int_{-\infty}^{+\infty}\frac{GMb}{(x^2+b^2)^{3/2}}\,\frac{\dd x}c
=\frac{GM}{cb}\,\Bigl[\frac x{\sqrt{x^2+b^2}}\Bigr]_{-\infty}^{+\infty}=\frac{2GM}{cb} .
$$

横向的速度除以$c$，就是偏开的角：

$$
\frac{v_\perp}c=\frac{2GM}{c^2b}=\frac{r_{\mathrm s}}b .
$$

$r_{\mathrm s}$是太阳的:term[史瓦西半径]{id="physics.general-relativity.schwarzschild-radius"}（Schwarzschild radius）。取${\frac{GM_\odot}{c^2}=1.477}$千米，$b$取太阳的半径$6.957\times10^5$千米。偏角是$4.25\times10^{-6}$弧度，合$0.876$角秒。一角秒是一度的$\frac1{3600}$。

每一步看着都对。可是把一间间实验室的结果直接相加，悄悄用了一件没有说出来的事。先不点破，用准确的:term[度规]{id="physics.general-relativity.spacetime-metric"}（metric）重算一遍，再回来找它。

### 两个不变的量，合成一个长度

太阳外面近似是真空，近似是:term[史瓦西度规]{id="physics.general-relativity.schwarzschild-metric"}（Schwarzschild metric）。光走[零测地线](lesson:physics.general-relativity.geodesic-equation#thm-light-geodesic)（null geodesic），条件是途中不碰东西，波长又远小于:term[时空弯曲]{id="physics.general-relativity.spacetime-curvature"}（spacetime curvature）显出来的尺度。

仿射参数（affine parameter）$\lambda$取使${P^\mu=\dv{x^\mu}\lambda}$的那一个，$P^\mu$是光的四维动量（four-momentum）。它不是哪只钟的读数。[轨道总在一个平面里](lesson:physics.general-relativity.schwarzschild-solution#thm-orbit-plane)，取${\theta=\frac\pi2}$。[沿路不变的两个量](lesson:physics.general-relativity.schwarzschild-solution#thm-schwarzschild-conserved)就是

$$
\mathcal E=\Bigl(1-\frac{r_{\mathrm s}}r\Bigr)\dv t\lambda,\qquad \ell=r^2\,\dv\varphi\lambda .
$$

对光来说，$c^2\mathcal E$是它在极远处的能量。$\ell$是它自己的角动量（angular momentum），不是每千克的角动量。

到极远处去看。那里时空几乎平直，光走直线，动量的大小是能量除以$c$，也就是$c\,\mathcal E$。角动量是动量乘上中心到这条直线的垂直距离。所以两个量一除，得到的正是那个距离。

::anchor{id="def-impact-parameter"}
设光在史瓦西度规${r>r_{\mathrm s}}$的真空里沿测地线传播，沿路不变的两个量是$\mathcal E$和$\ell$，$\varphi$的正向取得使${\ell\ge0}$。长度${b=\frac\ell{c\,\mathcal E}}$叫作这束光的:term[瞄准距离]{id="physics.general-relativity.impact-parameter"}（impact parameter）。光的一头伸到极远处时，$b$就是中心到那里的直线的垂直距离。

读法：$b$说的是光瞄得有多偏。${b=0}$就是正对着中心。

为什么这样定义：$\mathcal E$和$\ell$单独拿出来，都要看$\lambda$怎样取。把$\lambda$换成它的常数倍，两个量一起乘上一个常数，相除就约掉了。所以$b$是光路自己的性质，下面会看到，路的形状只由它定。

边界情况：

- $b$一般不是光离中心最近的距离。光会往里弯，最近处的$r$比$b$小一点。擦过太阳的光，两者只差一千米多。
- 两头都伸不到极远处的光，$b$照样算得出来，只是没有那条直线可画。

### 光也有一堵墙

牛顿力学里，角动量给靠近中心的质点筑起一堵墙，见[有效势](lesson:physics.newtonian-mechanics.central-forces#def-effective-potential)（effective potential）。光有没有这样一堵墙？

::anchor{id="thm-photon-potential"}
**定理（光的径向方程）**　在:term[史瓦西度规]{id="physics.general-relativity.schwarzschild-metric"}${r>r_{\mathrm s}}$的真空里，光沿测地线传播，轨道取在${\theta=\frac\pi2}$。$\lambda$是使${P^\mu=\dv{x^\mu}\lambda}$的仿射参数，$\mathcal E$、$\ell$是沿路不变的两个量。则${\Bigl(\dv r\lambda\Bigr)^2+\Bigl(1-\frac{r_{\mathrm s}}r\Bigr)\frac{\ell^2}{r^2}=c^2\mathcal E^2}$。${\ell\ne0}$时，它也就是${\frac1{\ell^2}\Bigl(\dv r\lambda\Bigr)^2+W(r)=\frac1{b^2}}$，其中${W(r)=\Bigl(1-\frac{r_{\mathrm s}}r\Bigr)\frac1{r^2}}$。

:::proof
**证明**：$P^\mu$的长度是零，写出来是

$$
\Bigl(1-\frac{r_{\mathrm s}}r\Bigr)c^2\Bigl(\dv t\lambda\Bigr)^2-\frac1{1-\frac{r_{\mathrm s}}r}\Bigl(\dv r\lambda\Bigr)^2-r^2\Bigl(\dv\varphi\lambda\Bigr)^2=0 .
$$

用两个不变的量换掉$\dv t\lambda$和$\dv\varphi\lambda$，再乘上${1-\frac{r_{\mathrm s}}r}$，就是第一条式子。两边除以$\ell^2$，就是第二条。
:::

读法：把$W$画成一堵墙，再画一条高为$\frac1{b^2}$的水平线。光只能待在墙不高过这条线的地方。

有三处要看清。

- 墙的形状只由天体定。光的能量没有进来，水平线的高低只看$b$。
- 远处${W\approx\frac1{r^2}}$，和牛顿力学的墙一个样子。到了近处，括号里的$1-\frac{r_{\mathrm s}}r$往零走，墙反而塌了下去。
- 它像一维运动，只是数学上像。$\lambda$不是时间，$r$也不是尺量的长度，而是:term[面积半径]{id="physics.general-relativity.areal-radius"}（areal radius）。

边界情况：${\ell=0}$的光沿半径走，没有墙，往里的就一直往里。

### 光能绕着转的地方

墙先升后降，就有一个最高的地方。那里有什么特别？

::anchor{id="thm-photon-sphere"}
**定理（光走的圆）**　在:term[史瓦西度规]{id="physics.general-relativity.schwarzschild-metric"}${r>r_{\mathrm s}}$的真空里，光沿测地线能走的圆，都在${r=\frac32r_{\mathrm s}}$处。在它外面一点或里面一点，垂直于半径射出的光，都会越离越远，所以这样的圆不稳定。:term[面积半径]{id="physics.general-relativity.areal-radius"}是$\frac32r_{\mathrm s}$的这层球面，叫作:term[光子球]{id="physics.general-relativity.photon-sphere"}（photon sphere）。

:::proof
**证明**：[史瓦西解](lesson:physics.general-relativity.schwarzschild-solution)那一节写过$r$的测地线方程。代进${A=\frac1B=1-\frac{r_{\mathrm s}}r}$。再用$P^\mu$的长度是零，消去$\dv t\lambda$。这时含$\dv r\lambda$的项也正好抵消，剩下

$$
\dv{^2r}{\lambda^2}=\Bigl(rA-\tfrac12r^2A'\Bigr)\Bigl(\dv\varphi\lambda\Bigr)^2=\Bigl(r-\tfrac32r_{\mathrm s}\Bigr)\Bigl(\dv\varphi\lambda\Bigr)^2 .
$$

走圆的光，$r$不变，左边是零，$\dv\varphi\lambda$又不是零，所以${r=\frac32r_{\mathrm s}}$。反过来，在${r=\frac32r_{\mathrm s}}$处垂直于半径射出，$r$一直不变就满足方程。[初值相同的测地线只有一条](lesson:math.differential-geometry.geodesics-on-manifolds#thm-geodesic-ivp)，所以光走的就是圆。

在外面一点垂直于半径射出，右边是正的，$r$开始增大。$r$越大，右边仍是正的，它就不再回头。在里面一点射出，右边是负的，$r$一路减小。
:::

读法：在$\frac32r_{\mathrm s}$以外，横着射出的光往外走。在它以里，横着射出的光也往里掉。刚好在这一层上，横着射出的光才走成一个圆，像铅笔立在笔尖上。

太阳的$\frac32r_{\mathrm s}$是$4.4$千米，深深埋在太阳里面，那里不是真空，也就没有光子球。要让它露在外面，天体的半径得小于$\frac32r_{\mathrm s}$。

### 掉进去，还是绕出来

::anchor{id="thm-critical-impact"}
**定理（掉进去的界线）**　设天体外面是:term[史瓦西度规]{id="physics.general-relativity.schwarzschild-metric"}，天体足够小，${r>r_{\mathrm s}}$的地方都是真空，光从极远处射来，:term[瞄准距离]{id="physics.general-relativity.impact-parameter"}是$b$，并记${b_{\mathrm c}=\frac{3\sqrt3}2r_{\mathrm s}}$。${b<b_{\mathrm c}}$时，$r$一路减小，直到任意接近$r_{\mathrm s}$，不会回头。${b>b_{\mathrm c}}$时，光在:term[光子球]{id="physics.general-relativity.photon-sphere"}外面某处离中心最近，然后回到极远处。${b=b_{\mathrm c}}$时，光一圈圈靠近光子球，永远到不了。

:::proof
**证明**：对$W$求导，

$$
W'(r)=-\frac2{r^4}\Bigl(r-\tfrac32r_{\mathrm s}\Bigr) .
$$

所以$W$在${r=\frac32r_{\mathrm s}}$处最大，两边都往下降，最大值是

$$
W\Bigl(\tfrac32r_{\mathrm s}\Bigr)=\frac13\cdot\frac4{9r_{\mathrm s}^2}=\frac4{27r_{\mathrm s}^2}=\frac1{b_{\mathrm c}^2} .
$$

${b<b_{\mathrm c}}$时，水平线处处高过墙，$\bigl(\dv r\lambda\bigr)^2$不小于一个正的数。$r$一直减小，不会停，$\lambda$增加有限多就到了$r_{\mathrm s}$旁边。

${b>b_{\mathrm c}}$时，水平线在光子球外面和墙交于一点。光走到那里，$\dv r\lambda$成了零。上一条定理的式子说那里$\dv{^2r}{\lambda^2}$是正的，所以光转而往外走。再往外墙一直降，它就回到极远处。

${b=b_{\mathrm c}}$时，水平线正好碰到墙顶。墙顶附近，$\frac1{b^2}-W$近似正比于$\bigl(r-\frac32r_{\mathrm s}\bigr)^2$。所以$\dv r\lambda$的大小近似正比于剩下的距离，剩下的距离就按$\lambda$的指数减小，不会成为零。这时$\dv\varphi\lambda$接近一个常数，光也就转了无穷多圈。
:::

读法：:term[黑洞]{id="physics.general-relativity.black-hole"}（black hole）好比一个靶子。靶子的半径不是$r_{\mathrm s}$，是$b_{\mathrm c}$，约$2.6\,r_{\mathrm s}$。光瞄在靶子以内，就回不来了。

${b=b_{\mathrm c}}$的光越来越靠近光子球，前面又说光子球上的圆不稳定，这并不矛盾。前面说的光，是在外面一点横着射出的，这里的光斜着往里来。它还要正好瞄在$b_{\mathrm c}$上，多一点就绕出去，少一点就掉进去，不稳定就显在这里。

边界情况：太阳的表面在很外面。瞄得太近的光先撞上表面，用不到这条定理。

### 远处看见的黑影

再问一件看得见的事。:term[黑洞]{id="physics.general-relativity.black-hole"}自己不发光，远处的人朝它看去，会看见什么？

:term[度规]{id="physics.general-relativity.spacetime-metric"}里没有$t$，也没有$\dd t$和别的坐标的交叉项。把$t$换成$-t$，度规不变。所以一条光路倒着走，也是光走得通的路。远处的人想知道某个方向上看见什么，就沿这个方向把光路倒着追回去。

::anchor{id="def-black-hole-shadow"}
设黑洞外面是:term[史瓦西度规]{id="physics.general-relativity.schwarzschild-metric"}，四周没有别的东西，各个方向的极远处都有光源。在离它$D$远处静止的人朝它看，${D\gg r_{\mathrm s}}$。有些方向上没有光来：光路倒着追，一直追到$r_{\mathrm s}$近旁，追不到远处的光源。这些方向在天上合成一块黑斑，叫作:term[黑洞的影子]{id="physics.general-relativity.black-hole-shadow"}（black hole shadow）。

影子有多大？人离得很远，来光和黑洞中心的方向成一个小角$\alpha$时，:term[瞄准距离]{id="physics.general-relativity.impact-parameter"}是${b\approx D\alpha}$。倒着追，${b<b_{\mathrm c}}$的掉进去，${b>b_{\mathrm c}}$的绕开了，去了远处。所以影子是圆的，它的角半径是

$$
\alpha\approx\frac{b_{\mathrm c}}D=\frac{3\sqrt3}2\cdot\frac{r_{\mathrm s}}D .
$$

读法：影子的边，是刚好绕着:term[光子球]{id="physics.general-relativity.photon-sphere"}打转的那些光。它们擦着光子球，看上去却在$b_{\mathrm c}$那么远，因为光在离开的路上被拉弯了。

为什么要另起一个名字：$r_{\mathrm s}$、$\frac32r_{\mathrm s}$、$b_{\mathrm c}$是三个不同的长度。从远处量得到的是第三个。

边界情况：

- 黑洞前面有发光的气体时，影子里也有光，只是比四周暗。真的照片就是这样。
- 转动的黑洞外面不是史瓦西度规。不沿转轴看时，影子会偏向一边，也不再正圆。平均的直径和不转动时相差不到一成，这里不证。
- 太阳没有这种影子。朝它看，光路倒着追，碰到的是发光的表面。

### 光路的形状

现在回到太阳。先把要求的角说准。

::anchor{id="def-deflection-angle"}
光从极远处来，经过一个天体，又去极远处。天体的引力使光拐弯，这叫作光的:term[引力偏折]{id="physics.general-relativity.gravitational-light-deflection"}（gravitational deflection of light）。原来的方向和最后的方向之间，转过的角$\delta$叫作偏折角（deflection angle）。

读法：$\delta$比的是两头，中间怎样拐它不管。

为什么这样定：在天体旁边，「光此刻朝哪个方向」要看拿什么当参照。两头都在极远处，那里时空几乎平直，方向才好比较。边界情况：没有引力时光走直线，${\delta=0}$。绕了一圈多才出来的，$\delta$就大于$2\pi$。

要求$\delta$，就得知道$r$怎样随$\varphi$变。令${u=\frac1r}$。由${\dv\varphi\lambda=\frac\ell{r^2}=\ell u^2}$，

$$
\dv r\lambda=-\frac1{u^2}\,\dv u\varphi\,\dv\varphi\lambda=-\ell\,\dv u\varphi .
$$

代进径向方程，$\ell$约掉，得

$$
\Bigl(\dv u\varphi\Bigr)^2+u^2-r_{\mathrm s}u^3=\frac1{b^2} .
$$

两边对$\varphi$求导，约去$2\dv u\varphi$。它只在最近处是零，那一点由连续补上。结果是

$$
\dv{^2u}{\varphi^2}+u=\frac32r_{\mathrm s}u^2=\frac{3GM}{c^2}u^2 .
$$

右边要是没有，方程和[简谐运动](lesson:physics.oscillations-waves.simple-harmonic-motion#thm-shm-solution)的一样，只是$\varphi$代替了时间。取${\varphi=0}$处${u=0}$，解就是

$$
u_0=\frac{\sin\varphi}b,\qquad\text{也就是}\quad r\sin\varphi=b .
$$

这是一条离中心$b$远的直线，没有引力时理应如此。右边和左边的$u$之比是$\frac32r_{\mathrm s}u$，最大约是$\frac{3r_{\mathrm s}}{2b}$。擦过太阳时，它只有百万分之六。

所以写${u=u_0+u_1}$，$u_1$是小小的修正，只留$r_{\mathrm s}$的一次项：

$$
\dv{^2u_1}{\varphi^2}+u_1=\frac32r_{\mathrm s}u_0^2=\frac{3r_{\mathrm s}}{2b^2}\sin^2\varphi .
$$

怎样猜出$u_1$？${\cos^2\varphi}$的二阶导数是${2-4\cos^2\varphi}$，加上它自己，得${2-3\cos^2\varphi}$。右边也只有常数和$\cos^2\varphi$两样，所以取一个常数，再配上一份$\cos^2\varphi$：

$$
u_1=\frac{r_{\mathrm s}}{2b^2}(1+\cos^2\varphi) .
$$

代回去核对，

$$
\dv{^2u_1}{\varphi^2}+u_1=\frac{r_{\mathrm s}}{2b^2}\bigl[(2-3\cos^2\varphi)+1\bigr]=\frac{3r_{\mathrm s}}{2b^2}\sin^2\varphi .
$$

$u_1$上还可以加${C\cos\varphi+D\sin\varphi}$，方程照样成立。加$C\cos\varphi$，只是把整条路转过一个小角，不改变$\delta$。$D$要取零，不然求导以前的那条式子里，右边就不再是$\frac1{b^2}$。

### 读两头的角

光在极远处时，${u=0}$。没有引力时，它在${\varphi=0}$和${\varphi=\pi}$两处。现在两头都要挪一点。

- ${\varphi=0}$附近，${\sin\varphi\approx\varphi}$，${\cos^2\varphi\approx1}$。所以${u\approx\frac\varphi b+\frac{r_{\mathrm s}}{b^2}}$，它在${\varphi=-\frac{r_{\mathrm s}}b}$处是零。
- ${\varphi=\pi}$附近，写${\varphi=\pi+\varepsilon}$，这时${\sin\varphi\approx-\varepsilon}$。所以${u\approx-\frac\varepsilon b+\frac{r_{\mathrm s}}{b^2}}$，它在${\varepsilon=\frac{r_{\mathrm s}}b}$处是零。

从来处到去处，$\varphi$一共扫过${\pi+\frac{2r_{\mathrm s}}b}$。极远处，光的方向就是从中心看过去的那个方向，所以直线恰好扫过$\pi$。多出来的就是偏折角。

::anchor{id="thm-light-deflection"}
**定理（弱偏折）**　设质量为$M$的球形天体外面是:term[史瓦西度规]{id="physics.general-relativity.schwarzschild-metric"}，光从极远处来，一路都在天体外面的真空里，又去极远处，:term[瞄准距离]{id="physics.general-relativity.impact-parameter"}${b\gg r_{\mathrm s}}$。则光朝天体的一边偏折，偏折角${\delta\approx\frac{2r_{\mathrm s}}b=\frac{4GM}{c^2b}}$。丢掉的部分和它相比，只有$\frac{r_{\mathrm s}}b$那么大。

读法：天体越重，偏得越多。离得越远，偏得越少，按$\frac1b$减小，不是按$\frac1{b^2}$。$b$变为两倍，引力变为四分之一，光受到引力的那段路却也变为两倍。

上面的推导，说明了一次项是怎样来的。丢掉的到底有多大，要另外估，见第 5 题。

擦过太阳边缘，${\delta=8.49\times10^{-6}}$弧度，合$1.75$角秒。一枚两厘米宽的硬币，摆在两千四百米外，张的就是这么大的角。

### 多出的一半从哪来

把:term[史瓦西度规]{id="physics.general-relativity.schwarzschild-metric"}拆成两半，每次只留一半，各算一遍偏折。方法和刚才一样：写出两个不变的量，令$P^\mu$的长度是零，换成$u$，求导，读两头的角。

**只让钟变慢**。空间照旧是平的，

$$
\dd s^2=\Bigl(1-\frac{r_{\mathrm s}}r\Bigr)c^2\,\dd t^2-\dd r^2-r^2\,\dd\varphi^2 .
$$

只留一次项，得

$$
\Bigl(\dv u\varphi\Bigr)^2+u^2=\frac1{b^2(1-r_{\mathrm s}u)}\approx\frac{1+r_{\mathrm s}u}{b^2},\qquad
\dv{^2u}{\varphi^2}+u\approx\frac{r_{\mathrm s}}{2b^2} .
$$

修正是常数${u_1=\frac{r_{\mathrm s}}{2b^2}}$。每头只多出$\frac{r_{\mathrm s}}{2b}$，合起来${\delta=\frac{r_{\mathrm s}}b}$。这正是 1911 年的式子。

**只让空间弯**。静止的钟处处走得一样快，

$$
\dd s^2=c^2\,\dd t^2-\frac{\dd r^2}{1-\frac{r_{\mathrm s}}r}-r^2\,\dd\varphi^2 .
$$

这时

$$
\Bigl(\dv u\varphi\Bigr)^2=(1-r_{\mathrm s}u)\Bigl(\frac1{b^2}-u^2\Bigr),\qquad
\dv{^2u}{\varphi^2}+u=\frac32r_{\mathrm s}u^2-\frac{r_{\mathrm s}}{2b^2} .
$$

右边比准确的只少一个$\frac{r_{\mathrm s}}{2b^2}$，所以${u_1=\frac{r_{\mathrm s}}{2b^2}\cos^2\varphi}$。每头多出的还是$\frac{r_{\mathrm s}}{2b}$，${\delta=\frac{r_{\mathrm s}}b}$。

| 留下的 | 每头多出的角 | $\delta$ | 擦过太阳 |
| --- | --- | --- | --- |
| 只有时间的一份 | $\frac{r_{\mathrm s}}{2b}$ | $\frac{r_{\mathrm s}}b$ | $0.876''$ |
| 只有空间的一份 | $\frac{r_{\mathrm s}}{2b}$ | $\frac{r_{\mathrm s}}b$ | $0.876''$ |
| 两份都有 | $\frac{r_{\mathrm s}}b$ | $\frac{2r_{\mathrm s}}b$ | $1.75''$ |

$''$是角秒的记号。时间一半，空间一半，因为:term[度规]{id="physics.general-relativity.spacetime-metric"}里那两个系数偏离$1$一样多，$r_{\mathrm s}$的一次项大小相同。

漏掉的就是空间的弯曲。1911 年的算法，每一间小实验室里都没有错。:term[爱因斯坦等效原理]{id="physics.general-relativity.einstein-equivalence-principle"}（Einstein equivalence principle）只管一间小实验室，里面的空间看不出弯。

错在把一间间的偏角直接相加，等于认定它们能沿一条平直的线摆好。在弯的空间里，一间接一间笔直地摆下去，从远处看，这条线自己就会拐。它拐的正是另一半。

从前为什么没有人发现少了东西？因为慢的东西几乎只受时间的那一份，见[牛顿极限](lesson:physics.general-relativity.newtonian-limit)第 8 题。空间的一份给它添上两处修正。和主要的一项相比，一处有$|h_{ij}|$那么大，一处有$\frac{v^2}{c^2}$那么大。

$h_{ij}$是度规的空间部分和平直时的差，在太阳旁边只有百万分之几。光的$v$就是$c$，后一处修正和主要的一项一样大，再也藏不住。

也可以反过来想。[爱因斯坦场方程](lesson:physics.general-relativity.einstein-field-equations)第 7 题证过，在诺德斯特伦（Gunnar Nordström）的理论里，光一点不偏。那里时间的一份照旧，空间的一份却反了号，两半正好抵消。所以量光的偏折，量的就是空间弯了没有，弯了多少。

[牛顿极限](lesson:physics.general-relativity.newtonian-limit)第 8 题里，有两个人争空间弯不弯，现在可以回答了。甲说空间是平的，偏折就只有$\frac{r_{\mathrm s}}b$。乙说空间也弯，弯多少由一个数$s$定，偏折就是$(1+s)\frac{r_{\mathrm s}}b$，这里不证。今天量到的和$1.75''$相符，所以在误差以内${s=1}$，甲错了。

### 1919 年的日食

白天看不见太阳旁边的星。只有日全食（total solar eclipse）的几分钟里，月亮挡住太阳，才拍得到它们。把底片和几个月前、几个月后夜里拍的同一片天相比，就知道星挪了多少。

1919 年 5 月 29 日的日食，太阳正好走到毕星团（Hyades）前面，旁边亮星很多。英国人派出两队。爱丁顿（Arthur Eddington）一队去了非洲西岸的普林西比岛，另一队去了巴西的索布拉尔。

等着判的有三个数：一点不偏是$0$，1911 年的算法是$0.876''$，新的理论是$1.75''$。都折合到太阳边缘，结果是

| 望远镜 | 量得的偏折 |
| --- | --- |
| 普林西比 | $1.61''\pm0.30''$ |
| 索布拉尔，口径小的一架 | $1.98''\pm0.12''$ |
| 索布拉尔，口径大的一架 | $0.93''$，没有采用 |

$\pm$后面是当时用的可几误差（probable error），真值落在里面、外面的机会各半。前两行都离$1.75''$近，离$0.876''$远。

第三行却正好靠近一半的那个数。这一架受了日晒，走了焦，星像不清楚，当时就决定不用它。这个取舍后来一直有人议论。1979 年重新量了这些底片，支持当年的决定（暂找不到来源）。

一次日食，几张底片，误差又大，不能算铁证。今天不必等日食。相隔很远的射电望远镜一起量类星体（quasar）的方向，看太阳从旁边走过时怎样变。量到的偏折和理论符合到万分之几。

### 贴着界线过的光

弱偏折的式子能用到多近？下表是数值积分的结果。

| $\frac b{r_{\mathrm s}}$ | 准确的$\delta$ | $\frac{2r_{\mathrm s}}b$ |
| --- | --- | --- |
| $1000$ | $0.1148^\circ$ | $0.1146^\circ$ |
| $100$ | $1.163^\circ$ | $1.146^\circ$ |
| $10$ | $13.5^\circ$ | $11.5^\circ$ |
| $3$ | $98.5^\circ$ | $38.2^\circ$ |

越靠近$b_{\mathrm c}$，式子差得越远。$b$只比$b_{\mathrm c}$大千分之一时，式子给$44^\circ$。准确的是$373^\circ$，光拐了一整圈还多，才飞走。

所以$b$从上面趋于$b_{\mathrm c}$时，$\delta$没有上限，光可以绕任意多圈再出来。

还有一件事留到后面。离得近的光偏得多，离得远的偏得少，几条不同的路就可能通到同一只眼睛。那时会看见什么，见[引力透镜](lesson:physics.general-relativity.gravitational-lensing)。

## 几何图像

:::anim{component="function-plot"}
range: { x: [0.9, 8], y: [0, 0.2] }
functions:
  - expr: "(1-1/x)/x^2"
    label: |
      光的墙$W$
  - expr: "1/x^2"
    label: |
      没有引力时的墙$\frac1{r^2}$
  - expr: "1/b^2"
    label: |
      水平线$\frac1{b^2}$
points:
  - { x: "2*b/sqrt(3)*cos(acos(-3*sqrt(3)/(2*b))/3)", y: "1/b^2" }
sliders:
  - name: b
    min: 2.3
    max: 6
    step: 0.05
    default: 4
    label: |
      瞄准距离$b$
:::

长度都以$r_{\mathrm s}$为单位，横轴（图上写作 x）是$r$。光从右边沿水平线来，碰到墙就折回去。圆点是它离中心最近的地方。

把$b$调小，水平线升高，圆点往左往上走，一直走到墙顶。再小一点，圆点不见了，光从墙顶上越过去。没有引力时，墙在近处一直升，任何${b>0}$的光都会被挡回来。

![平行光从左边水平射来，射向一个黑洞。正中的实心圆标着「实心圆：r = 1 个史瓦西半径」，外面一圈虚线圆标着「虚线圆：r = 1.5 个史瓦西半径」。光路从下往上共七条。最下面两条都碰到实心圆，旁边写着「这两条掉进去」。第三条是强调色，贴着虚线圆转了一圈左右，还没有离开，左边写着「强调色的一条绕个不停」。第四条绕过黑洞的右边和下边，掉头往左，从左下角出去。第五条绕到右边以后朝下出去。第六条往右下方斜着出去。最上面的第七条也拐向右下，拐得最少。右上角有比例尺，长 2 个史瓦西半径。](rays.svg)

光路都由形状方程算出，长度按比例。第三条的$b$就是$b_{\mathrm c}$，它贴着虚线圆转个没完，图上只画了开头的一圈左右。它和第四条在左边挨得很近，后来的去向却完全不同。

把箭头全部倒过来，左边就成了远处的人的眼睛。顺着下面两条看，追到的是:term[黑洞]{id="physics.general-relativity.black-hole"}。顺着上面四条看，追到的是别处的天空。

![一条向上拱起的强调色光路，从右边来，往左边去，下方正中的圆点标着「中心」。过中心有一条水平线。从中心往右下、左下各画一条虚线，和水平线夹一个小角，两个小角都标着「这一头多出的角」，虚线末端分别写着「光从这个方向来」「光往这个方向去」。光路两头各沿自己的方向画出点线，两条点线在上方相交，左边的夹角标着 δ。从中心到右边那条点线的垂直线段标着 b。](ends.svg)

这一幅取${b=6r_{\mathrm s}}$，好让角看得清。每头多出$13^\circ$，$\delta$是两头之和$26^\circ$。擦过太阳的光，角只有它的五万分之一，照实画就是一条直线。

## 例题

### 例 1　底片上的两颗星

1919 年索布拉尔那架大的望远镜，焦距（focal length）约$3.4$米。底片上的一段长，等于焦距乘上天上的小角。太阳的角半径是$959''$。星到太阳中心的角距离，以太阳的角半径为单位，记作$x$。

(1) ${x=2}$和${x=6}$的两颗星，在天上各挪多少？往哪边挪？

(2) 在太阳边缘处，偏折使底片上的星像挪多少毫米？

(3) 日食时气温变了。设想望远镜因此变长万分之一，底片上的像也就整个放大万分之一。这使${x=6}$的星看来挪了多少？

(4) 设想拍完一量，两颗星分别往外挪了$1.07''$和$0.87''$。太阳边缘处的偏折是多少？

**为什么想到这么做**：量到的挪动是几件事混在一起的。偏折按$\frac1x$减小，尺寸放大却按$x$增大。两种样子不同，用两颗远近不同的星，就分得开。

**推导**：(1) 地球到太阳，是太阳半径的两百多倍。光到地球时差不多已经偏完，${b=xR_\odot}$也足够准。所以偏折角是$\frac{1.75''}x$，两颗星各是$0.876''$和$0.292''$。

光朝太阳弯，眼睛却顺着光最后的方向往回看。所以星看上去离太阳更远，往外挪。

(2) ${3.4\,\mathrm m\times8.49\times10^{-6}\approx0.029\,\mathrm{mm}}$。

(3) ${6\times959''\times10^{-4}\approx0.58''}$，方向也朝外。它约是这颗星偏折的两倍。

(4) 设边缘处的偏折是$\delta_0$，放大使${x=1}$处挪$k$。两颗星给出

$$
\frac{\delta_0}2+2k=1.07'',\qquad \frac{\delta_0}6+6k=0.87'' .
$$

第一条乘$3$，减去第二条，得${\frac43\delta_0=2.34''}$。所以${\delta_0\approx1.76''}$，${k\approx0.096''}$。

挪动还不到半根头发粗，又和热胀冷缩混在一起。1919 年去索布拉尔的人就是这样，用底片上几颗到十来颗星，一起解出这两样。单看一颗星，什么也说明不了。

### 例 2　两张黑洞的照片

事件视界望远镜（Event Horizon Telescope）拍过两个:term[黑洞]{id="physics.general-relativity.black-hole"}。照片上都是一圈亮环，中间暗。怎样分辨这么小的角，见[圆孔衍射与分辨本领](lesson:physics.optics.resolving-power)第 7 题。

| | 质量 | 距离 | 亮环的角直径 |
| --- | --- | --- | --- |
| M87 星系中心，2019 年公布 | ${6.5\times10^9M_\odot}$ | $16.8$百万:term[秒差距]{id="physics.astrophysics.parsec"}（parsec） | $42\pm3$微角秒 |
| 银河系中心，2022 年公布 | ${4.3\times10^6M_\odot}$ | $8.28$千秒差距 | $51.8\pm2.3$微角秒 |

一秒差距是$3.086\times10^{16}$米。一微角秒是一角秒的百万分之一。都当作不转动。

(1) 两个:term[影子]{id="physics.general-relativity.black-hole-shadow"}的角直径各是多少？

(2) M87 的质量$6.5\times10^9M_\odot$，就是由这张照片定出来的。那么第（1）问的符合，能不能算检验？

(3) 如果看见的暗斑就是${r=r_{\mathrm s}}$那么大，银河系的那个该张多大的角？

**为什么想到这么做**：黑洞的影子只由$\frac{r_{\mathrm s}}D$定。质量和距离都知道，就算得出它。核对的时候要问，质量是从哪里来的。

**推导**：(1) 角直径是$\frac{2b_{\mathrm c}}D$，${b_{\mathrm c}\approx2.598\,r_{\mathrm s}}$。M87 的

$$
r_{\mathrm s}=2\times6.5\times10^9\times1.477\,\mathrm{km}\approx1.92\times10^{13}\,\mathrm m,\qquad
\frac{2b_{\mathrm c}}D\approx\frac{9.98\times10^{13}}{5.18\times10^{23}}\approx1.92\times10^{-10} ,
$$

合$39.7$微角秒。银河系的那个，${r_{\mathrm s}\approx1.27\times10^{10}}$米，同样算得$53.3$微角秒。

M87 的黑洞是银河系那个的一千五百倍重，也在两千倍远的地方。一近一远，看起来差不多大。已经知道的黑洞里，数它们两个的影子最大。

(2) 不能。质量既然是由照片定的，再拿它算影子，就是绕了一圈。要核对，得用另外量的质量。

照片公布以前，由恒星的运动定出的质量约$6.2\times10^9M_\odot$，由气体的运动定出的约$3.5\times10^9M_\odot$。用它们算，影子各是$37.9$和$21.4$微角秒。照片和前一个合得上，和后一个合不上。

银河系的那个更干脆。它的质量和距离，由绕着它转的恒星的轨道定出，准到百分之一上下，和照片没有关系。算出$53.3$，量到$51.8\pm2.3$，合得上。

(3) $\frac{2r_{\mathrm s}}D$是$20.5$微角秒，不到量得的一半，合不上。

亮环是发光的气体照出来的，和影子的边不是同一条线，两者差多少要靠模拟。所以这里说的符合，只准到一成上下。

## 常见误区

- 「光有质量，所以被太阳吸过去。」[爱因斯坦等效原理与局部惯性系](lesson:physics.general-relativity.einstein-equivalence-principle)那一节说过，光没有质量，照样会弯。退一步，就当光是以$c$飞的小球，照牛顿的引力去算，也只得$\frac{2GM}{c^2b}$，还少一半。
- 「照片中间的黑影，就是:term[黑洞]{id="physics.general-relativity.black-hole"}的:term[视界]{id="physics.general-relativity.event-horizon"}（event horizon）。」视界在${r=r_{\mathrm s}}$处，:term[影子]{id="physics.general-relativity.black-hole-shadow"}的半径是$b_{\mathrm c}$，是它的两倍半还多。瞄在两者之间的光，照直线走碰不到视界，却也掉了进去。
- 「光一到:term[光子球]{id="physics.general-relativity.photon-sphere"}就会绕圈。」到了那一层，正好垂直于半径走的光，才留在上面转圈。从外面正对着射进来的，一下就穿过去了。:term[瞄准距离]{id="physics.general-relativity.impact-parameter"}比$b_{\mathrm c}$大的，根本到不了那一层。
