---
id: physics.newtonian-mechanics.fluid-statics
title: |
  静止流体中的压强
goal: |
  会求静止流体中压强随深度的变化，并用帕斯卡原理分析液压机。
prerequisites: [physics.newtonian-mechanics.common-forces, math.calculus.fundamental-theorem]
minutes: 46
summary: |
  静止液体深$h$处的压强是$p_0+\rho gh$，各个方向一样大。
status: reviewed
---

## 这一节要回答的问题

一道堤坝挡着一个望不到边的大湖，坝前的水深 5 米。假如坝前没有湖，只有一条贴着坝的水沟，从坝面到对岸才一米宽。水还是 5 米深，坝面照样整个泡着。

两种情况下水都静止，水压在坝面上的:term[力]{id="physics.newtonian-mechanics.force"}（force）会小多少？水少了成千上万倍，力好像也该小很多。真是这样吗？

## 讲解

### 压强

用拇指按图钉，尖的一头扎进了木板，手指却没事。图钉两头受的:term[力]{id="physics.newtonian-mechanics.force"}差不多大，差别在受力的面积。

::anchor{id="def-pressure"}
垂直作用在面上的力叫作压力。面积为$S$的面上，压力均匀分布、大小为$F$时，$p=\frac FS$叫作:term[压强]{id="physics.newtonian-mechanics.pressure"}（pressure）。压力不均匀时，取包含某一点的小面积$\Delta S$，上面的压力为$\Delta F$，$\Delta S\to0$时$\frac{\Delta F}{\Delta S}$的极限就是这一点的压强。

压强的单位是帕斯卡（pascal），$1\,\mathrm{Pa}=1\,\mathrm{N/m^2}$。

读法：压强说的是，照这个样子压下去，每平方米要受多大的压力。$1\,\mathrm{Pa}$很小，一张打印纸平铺在桌上，对桌面的压强就约有$0.8\,\mathrm{Pa}$。

为什么这样定义：同样大的压力，压在小面积上效果更明显。刀刃磨薄了，切东西省力。宽大的雪鞋不容易陷进雪里。

边界情况：斜着压在面上的力，只有垂直于面的分量算压力。

液体和气体没有固定的形状，统称流体（fluid）。静止的流体对和它接触的面，只能垂直地推。要是有沿着面的分量，流体就会顺着它流动，不会静止。

::anchor{id="thm-isotropic"}
定理：静止流体里某一点的压强，不论取的面朝哪个方向，都一样大。

:::proof
**证明思路**：在这一点取一个很小的三棱柱形流体块，三个侧面一个竖直、一个水平、一个倾斜。流体块静止，它受的压力和:term[重力]{id="physics.newtonian-mechanics.weight"}（weight）的:term[合力]{id="physics.newtonian-mechanics.net-force"}（net force）为零。

让流体块缩小。压力和面积成正比，重力和体积成正比，体积缩小得更快，重力就可以略去。于是三个面上的压强只能相等（第 6 题）。斜面的方向是任意取的，所以各个方向的压强都一样大。
:::

读法：说静止流体里一点的压强，不用交代面朝哪个方向。压强只有大小，压力的方向由受压的面决定。

### 压强随深度的变化

潜水时越往下潜，耳朵胀得越疼。水越深，压得越紧。

::anchor{id="thm-depth"}
定理：取$z$轴竖直向上。密度为$\rho$的流体静止时，:term[压强]{id="physics.newtonian-mechanics.pressure"}随高度的变化率是$\dv pz=-\rho g$。如果$\rho$和$g$处处一样，液面上的压强为$p_0$，那么液面下深$h$处的压强是$p=p_0+\rho gh$。

:::proof
**证明思路**：取一个竖直放着的细圆柱形流体块，底面积是$S$。它的下底面在$z$处，上底面在$z+\Delta z$处。侧面上的压力都是水平的，竖直方向有三个:term[力]{id="physics.newtonian-mechanics.force"}：

- 下底面受向上的压力，大小是$p(z)S$。
- 上底面受向下的压力，大小是$p(z+\Delta z)S$。
- :term[重力]{id="physics.newtonian-mechanics.weight"}向下，大小是$\rho gS\Delta z$。

流体块静止，所以

$$
p(z)S-p(z+\Delta z)S-\rho gS\Delta z=0 .
$$

两边除以$S\Delta z$，令$\Delta z\to0$，就得到$\dv pz=-\rho g$。

$\rho$、$g$不变时，由微积分基本定理（fundamental theorem of calculus），从液面的高度$z_0$积下来，

$$
p(z)-p_0=-\rho g(z-z_0) .
$$

$z_0-z$就是深度$h$，移项就是第二个式子。
:::

读法：往下走一层，就多压上这一层流体的重力。液体很难压缩，密度可以看成不变，压强就随深度均匀增加。水每深$10\,\mathrm m$，压强约增加$1\times10^5\,\mathrm{Pa}$。

再看水平放着的细圆柱形流体块。沿着轴的方向，它只受两端的压力，所以两端的压强相等。由此得到：连成一片的同一种静止液体里，同一水平面上压强处处相等。

两点之间隔着东西时，可以绕道，一段竖直、一段水平地走。压强的增减只看高度差，走回同样的高度，压强也就回到原来的大小。

所以在同一个地方，液体里的压强只看三样：液面上的压强、液体的密度、液面下的深度。容器是什么形状，水一共有多少，都没有关系。

开头的问题有了答案。水沟和大湖一样深，坝面上同样深的地方，压强就一样大。泡在水里的坝面又一样大，水压在上面的力一点也不会小。大湖更难挡，是因为有风浪，那时水已经不静止了。

水坝越往下受的压强越大，下部要造得更结实。许多水坝修得下宽上窄，这是一个原因。

::anchor{id="def-communicating-vessels"}
上端开口、底部互相连通的几个容器，叫作:term[连通器]{id="physics.newtonian-mechanics.communicating-vessels"}（communicating vessels）。

读法：底下连着的几个容器，水会自己找平。茶壶的壶嘴和壶身、船闸都是连通器。

为什么这样定义：只装一种液体、液体静止、各个液面上的压强都是$p_0$时，各部分的液面一样高。底部同一水平面上各处的压强相等，$p_0+\rho gh$里的$h$也就相等。

边界情况有两种：

- 装着两种不相混合的液体时，液面一般不一样高（第 3 题）。
- 管子很细时，还有:term[表面张力]{id="physics.continuum-mechanics.surface-tension"}（surface tension）的影响，[细玻璃管里的水面会高出一截](lesson:physics.continuum-mechanics.surface-tension#thm-jurin)。

### 帕斯卡原理与大气压

用手压液压千斤顶（hydraulic jack），就能顶起一辆汽车。手上的:term[力]{id="physics.newtonian-mechanics.force"}靠液体传过去，还变大了。

::anchor{id="thm-pascal"}
定理（:term[帕斯卡原理]{id="physics.newtonian-mechanics.pascals-principle"}，Pascal's principle）：密闭容器里装着静止的、不可压缩的液体。在液体的一处增加的:term[压强]{id="physics.newtonian-mechanics.pressure"}，能大小不变地传到液体的各个部分。

:::proof
**证明思路**：液面下深$h$处的压强是$p_0+\rho gh$。用活塞压液面，$p_0$增加$\Delta p$。液体不可压缩，$\rho$和$h$都不变，所以各处的压强都增加同样多。
:::

读法：传过去的是增加的那一份。深处的压强原来比浅处大多少，现在还是大多少。

液压机（hydraulic press）有一大一小两个活塞。它们一样高、:term[质量]{id="physics.newtonian-mechanics.mass"}（mass）不计时，活塞下面液体的压强相等。两边都压着大气，这一份抵消，所以

$$
\frac{F_1}{S_1}=\frac{F_2}{S_2} .
$$

大活塞的面积是小活塞的几倍，它上面的力就是几倍（例 2）。

::anchor{id="def-atmospheric-pressure"}
地球表面被厚厚的大气包着，大气的压强叫作:term[大气压]{id="physics.newtonian-mechanics.atmospheric-pressure"}（atmospheric pressure）。海平面附近的大气压约为$1.013\times10^5\,\mathrm{Pa}$，这个值叫作标准大气压（standard atmosphere）。

读法：一平方厘米的面上，约受$10\,\mathrm N$的压力，好比压着一千克的东西。

为什么这样定义：身体里外的压强差不多大，互相平衡，所以平时觉察不到大气压。它却真的有大小，而且量得出来。

托里拆利（Torricelli）把装满水银的玻璃管倒插在水银槽里。管里的水银柱降到比槽中液面高约$760\,\mathrm{mm}$，就不再下降。管顶几乎是真空，所以大气压等于这段水银柱产生的压强：

$$
\rho_{\text{汞}}gh\approx13.6\times10^3\times9.8\times0.760\,\mathrm{Pa}\approx1.01\times10^5\,\mathrm{Pa} .
$$

边界情况：空气容易压缩，越往上越稀薄，$\rho$不是常数。所以大气压并不随高度均匀减小（第 5 题）。

## 几何图像

:::anim{component="function-plot"}
range: { x: [0, 20], y: [0, 7] }
functions:
  - expr: "1.013 + 0.098 * x"
    label: |
      液面上为标准大气压的水
  - expr: "p + 0.098 * r * x"
    label: |
      液面上压强为$p_0$、密度为$\rho$的液体
sliders:
  - name: p
    min: 0
    max: 3
    step: 0.01
    default: 2
    label: |
      液面上的压强$p_0$（$10^5\,\mathrm{Pa}$）
  - name: r
    min: 0.5
    max: 2
    step: 0.01
    default: 1
    label: |
      液体的密度$\rho$（$10^3\,\mathrm{kg/m^3}$）
:::

横轴是液面下的深度$h$（图上写作 x，单位$\mathrm m$）。纵轴是:term[压强]{id="physics.newtonian-mechanics.pressure"}（图上写作 y，单位$10^5\,\mathrm{Pa}$）。

$p=p_0+\rho gh$是一条直线。斜率$\rho g$由密度决定，截距是液面上的压强。

只拖动$p_0$，橙线整条上下平移。各个深度的压强改变得一样多，这就是:term[帕斯卡原理]{id="physics.newtonian-mechanics.pascals-principle"}。

## 例题

### 例 1　深海里的压强

潜水器下潜到海面下$7.0\times10^3\,\mathrm m$处。海水的密度取$1.03\times10^3\,\mathrm{kg/m^3}$，$g$取$9.8\,\mathrm{m/s^2}$，海面上是标准:term[大气压]{id="physics.newtonian-mechanics.atmospheric-pressure"}。那里的:term[压强]{id="physics.newtonian-mechanics.pressure"}是多少？

潜水器上有一个圆形的观察窗，直径$20\,\mathrm{cm}$，舱内是一个大气压。窗户内外受的:term[压力]{id="physics.newtonian-mechanics.force"}相差多少？

**为什么想到这么做**：海水静止，压强由$p=p_0+\rho gh$算。窗户内外都有大气压那一份，压力差只由$\rho gh$决定。

**推导**：先算海水的那一份，

$$
\rho gh=1.03\times10^3\times9.8\times7.0\times10^3\,\mathrm{Pa}\approx7.07\times10^7\,\mathrm{Pa} .
$$

加上大气压，$p\approx7.08\times10^7\,\mathrm{Pa}$，约是大气压的$700$倍。

窗的面积是$\pi\times0.10^2\,\mathrm{m^2}\approx3.14\times10^{-2}\,\mathrm{m^2}$。乘上内外的压强差，压力差约为$2.2\times10^6\,\mathrm N$。

盘子大小的一扇窗上，好比压着两百多吨的东西，所以深海潜水器的窗要做得很厚。

### 例 2　液压千斤顶

液压千斤顶的小活塞面积是$2.0\,\mathrm{cm^2}$，大活塞面积是$1.0\times10^2\,\mathrm{cm^2}$。两个活塞一样高，活塞的:term[质量]{id="physics.newtonian-mechanics.mass"}不计。

大活塞上压着$1.2\times10^4\,\mathrm N$的重物。要顶起它，小活塞上要加多大的:term[力]{id="physics.newtonian-mechanics.force"}？重物升高$1.0\,\mathrm{cm}$，小活塞要压下多少？

**为什么想到这么做**：由:term[帕斯卡原理]{id="physics.newtonian-mechanics.pascals-principle"}，两个活塞下面的:term[压强]{id="physics.newtonian-mechanics.pressure"}相等。液体不可压缩，小活塞压进去的体积等于大活塞让出的体积。

**推导**：两边的面积都以$\mathrm{cm^2}$为单位，比值不变。由

$$
\frac{F_1}{2.0}=\frac{1.2\times10^4\,\mathrm N}{1.0\times10^2},
$$

得$F_1=240\,\mathrm N$。

再看体积。小活塞压下$d_1$，由$2.0\,d_1=1.0\times10^2\times1.0\,\mathrm{cm}$，得$d_1=50\,\mathrm{cm}$。

$240\,\mathrm N$约是提一袋二十几千克的米要用的力，却顶起了一辆小汽车。这个便宜不是白占的：力是重物的五十分之一，走的路就是重物的五十倍。真的千斤顶把这段路分成许多次来压。

## 常见误区

- 「容器底受的:term[压力]{id="physics.newtonian-mechanics.force"}等于里面液体的:term[重力]{id="physics.newtonian-mechanics.weight"}。」不算:term[大气压]{id="physics.newtonian-mechanics.atmospheric-pressure"}，水平的容器底受液体的压力是$\rho ghS$。上粗下细的容器，侧壁托着一部分液体，底面受的压力就比液体的重力小。
- 「水面越大，坝底受的:term[压强]{id="physics.newtonian-mechanics.pressure"}越大。」水的密度一样时，压强只看深度。大湖和窄窄的水沟一样深，坝底的压强就一样大。
