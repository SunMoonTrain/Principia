---
id: physics.electromagnetism.electric-field
title: |
  电场
goal: |
  会求点电荷系的电场，并画出电场线。
prerequisites: [physics.electromagnetism.coulomb-law]
minutes: 40
summary: |
  电场是单位电荷受的力，点电荷系的电场按矢量叠加。
status: reviewed
---

## 这一节要回答的问题

鲨鱼能找到埋在沙里的鱼。1971 年，卡尔梅恩（Adrianus Kalmijn）用实验说明，它不必看见，也不必闻到。靠的是猎物在海水里造成的微弱的电作用。两者没有接触，中间还隔着沙，鱼身上的:term[电荷]{id="physics.electromagnetism.electric-charge"}（electric charge）在周围留下了什么？

可是靠这种电作用，鲨鱼要凑到几十厘米以内才察觉得到，稍远一点就不灵了。这种作用为什么消失得这么快？

## 讲解

### 电场

先看一个:term[点电荷]{id="physics.electromagnetism.point-charge"}（point charge）$Q$，它在$\vb r'$处。在$\vb r$处放进点电荷$q$，由:term[库仑定律]{id="physics.electromagnetism.coulomb-law"}（Coulomb's law），$q$受的力是

$$
\vb F=\frac{1}{4\pi\varepsilon_0}\frac{Qq}{|\vb r-\vb r'|^3}(\vb r-\vb r') .
$$

这个力和$q$成正比：把$q$换成$2q$，力加倍，方向不变。所以$\frac{\vb F}{q}$和放进来的$q$无关，只由$Q$和两者的位置决定。

::anchor{id="def-electric-field"}
在某点放一个静止的点电荷$q_0$，它受的电力是$\vb F$，那一点的:term[电场]{id="physics.electromagnetism.electric-field"}（electric field）定义为$\vb E=\frac{\vb F}{q_0}$，也叫电场强度（electric field strength），单位是$\mathrm{N/C}$。用来探测的$q_0$叫作:term[试探电荷]{id="physics.electromagnetism.test-charge"}（test charge），它的:term[电荷]{id="physics.electromagnetism.electric-charge"}要小到不影响产生电场的那些电荷。

读法：电场说的是，在这一点上每一份电荷会受多大的力、朝哪个方向。哪怕那里什么也没有放，电场也已经在了。鱼身上的电荷在周围留下的，就是它。

为什么这样定义：$\vb E$只由周围的电荷决定，和放进来的电荷无关。知道了$\vb E$，任何电荷$q$在那里受的电力就是${\vb F=q\vb E}$，不必再回到每一个产生电场的电荷。

边界情况：试探电荷太大时，它会推动周围能移动的电荷，例如金属上的电荷。这时量到的就不是原来的电场。另外，点电荷所在的那一点，它自己的电场没有定义。

在静电学（electrostatics）里，电场看上去只是换了一种算力的办法。电荷动起来以后，就不能这样看了，为什么见第 7 题。那时要讲的是电磁场（electromagnetic field），电场是它的一部分（见[真空中的电磁波](lesson:physics.electromagnetism.em-waves)）。

::anchor{id="thm-point-field"}
定理（点电荷系的电场）：真空中，静止的点电荷$Q$在$\vb r'$处，它在$\vb r$处（${\vb r\ne\vb r'}$）的电场是$\vb E=\frac{1}{4\pi\varepsilon_0}\frac{Q}{|\vb r-\vb r'|^3}(\vb r-\vb r')$。几个静止的点电荷$Q_i$的电场，是各自电场的矢量和。

:::proof
**证明思路**：由库仑定律，写出$Q$对$\vb r$处试探电荷$q_0$的力。除以$q_0$，就是第一个式子。

几个电荷时，由:term[叠加原理]{id="physics.electromagnetism.superposition-principle"}（superposition principle），力是各个力的矢量和。除以$q_0$以后，电场也是矢量和。
:::

读法：${Q>0}$时，电场背离它。${Q<0}$时，电场指向它。离它$r$处，电场的大小是

$$
E=\frac{1}{4\pi\varepsilon_0}\frac{|Q|}{r^2} .
$$

### 电场线

把许多点上:term[电场]{id="physics.electromagnetism.electric-field"}的方向画成小箭头，就看得出电场的走向（几何图像里的动画）。把这些方向接起来，就得到一条条曲线。

::anchor{id="def-field-line"}
处处和电场方向相切、并按电场方向标上箭头的曲线，叫作:term[电场线]{id="physics.electromagnetism.field-line"}（electric field line）。

读法：沿着电场线走，每一步都朝着当地电场的方向。

为什么这样定义：一张电场线图，同时给出电场的方向和大致的强弱。画的时候有个惯例：从:term[电荷]{id="physics.electromagnetism.electric-charge"}为$q$的:term[点电荷]{id="physics.electromagnetism.point-charge"}发出（或汇入它）的条数，和$|q|$成正比。照这个惯例画，空间里电场线越密的地方，电场越强。这一点靠的是什么，画到纸面上还成不成立，见第 8 题。

边界情况：电场线不是带电粒子的运动轨迹。只受电力时，粒子的加速度和电场线相切，速度却不一定（见常见误区）。

电场线还有几条性质：

- 电场不为零的地方，每一点只有一个电场方向，所以电场线不会相交。
- 在点电荷附近，它自己的电场比别的电荷的强得多。那里的电场线像射线，从正电荷发出，或者汇入负电荷。
- 电场线从正电荷出发，或者从无穷远来。它终止在负电荷上，或者延伸到无穷远。
- 在没有电荷的地方，电场线不会凭空出现或中断。只有电场为零的个别点例外，几条线可以在那里汇合又分开。

最后两条的道理，要到:term[高斯定律]{id="physics.electromagnetism.gauss-law"}（Gauss's law）那一节才能说明。

画电场线的办法：设电场在$xy$平面内。${E_x\ne0}$的地方，电场线的斜率是$\dv{y}{x}=\frac{E_y}{E_x}$。从电荷附近出发，沿电场方向一小步一小步地走，就能把它画出来。下面的图就是这样用计算机画的。

## 几何图像

![两个点电荷的电场线：等量异号时从正电荷出发、汇入负电荷；等量同号时互相排开，中点附近没有线](field-lines.svg)

左图是等量异号的两个:term[点电荷]{id="physics.electromagnetism.point-charge"}。:term[电场线]{id="physics.electromagnetism.field-line"}从:term[正电荷]{id="physics.electromagnetism.electric-charge"}出发，汇入负电荷。跑出框的线在框外绕一大圈，再从另一侧回来。右图是等量同号的两个正电荷，电场线互相排开。

两幅图都只画了纸面上的线。纸面上的疏密能不能当成:term[电场]{id="physics.electromagnetism.electric-field"}的强弱，先存个疑，见第 8 题。

:::anim{component="vector-field-2d"}
field: { x: "((x+1)/((x+1)^2+y^2)^1.5 + k*(x-1)/((x-1)^2+y^2)^1.5) / (1 + hypot((x+1)/((x+1)^2+y^2)^1.5 + k*(x-1)/((x-1)^2+y^2)^1.5, y/((x+1)^2+y^2)^1.5 + k*y/((x-1)^2+y^2)^1.5)/3)", y: "(y/((x+1)^2+y^2)^1.5 + k*y/((x-1)^2+y^2)^1.5) / (1 + hypot((x+1)/((x+1)^2+y^2)^1.5 + k*(x-1)/((x-1)^2+y^2)^1.5, y/((x+1)^2+y^2)^1.5 + k*y/((x-1)^2+y^2)^1.5)/3)" }
range: { x: [-3, 3], y: [-2, 2] }
dt: 0.01
particles: 400
sliders:
  - name: k
    min: -2
    max: 2
    step: 0.5
    default: -1
    label: |
      右边电荷与左边电荷之比$q_2/q_1$
:::

动画里，左边的点电荷$q_1$是正的，在$(-1,0)$。右边的$q_2$在$(1,0)$，滑块调$\frac{q_2}{q_1}$。箭头指向电场的方向，小粒子沿电场线移动。电荷附近的电场太强，为了看得清，那里的箭头和粒子的速度都设了上限。

拖动滑块，看下面几种情形：

- 比值是正的：两个电荷之间有一个电场为零的点。比值变了，它往哪边挪？
- 比值在$-1$和$0$之间：正电荷发出的电场线，有一部分跑向远处。
- 比值小于$-1$：负电荷除了接住正电荷发出的线，还有一部分线从远处汇入。

## 例题

### 例 1　两个等量异号电荷的中垂线上

$+q$在$(-a,0)$，${q>0}$。$-q$在$(a,0)$。求两者连线的中垂线上$(0,y)$处的:term[电场]{id="physics.electromagnetism.electric-field"}，并看${y\gg a}$时它怎样随$y$变化。

**为什么想到这么做**：两个:term[电荷]{id="physics.electromagnetism.electric-charge"}到$(0,y)$的距离相同，电场的大小也就相同。按对称性，两个电场的$y$分量抵消，只剩$x$分量相加。

**推导**：两个电荷到$(0,y)$的距离都是$\sqrt{a^2+y^2}$。$+q$和$-q$的电场分别是

$$
\frac{1}{4\pi\varepsilon_0}\frac{q\,(a,\,y)}{(a^2+y^2)^{3/2}},\qquad -\frac{1}{4\pi\varepsilon_0}\frac{q\,(-a,\,y)}{(a^2+y^2)^{3/2}} .
$$

相加，$y$分量抵消，得

$$
\vb E=\frac{1}{4\pi\varepsilon_0}\frac{2qa}{(a^2+y^2)^{3/2}}\,\uv x .
$$

电场和两者的连线平行，从正电荷那一侧指向负电荷那一侧。${y\gg a}$时，分母里的$a^2$可以不计，大小约为$\frac{1}{4\pi\varepsilon_0}\frac{2qa}{y^3}$。

单个:term[点电荷]{id="physics.electromagnetism.point-charge"}的电场，离远一倍，减为四分之一。这一对电荷在远处的电场，却减为八分之一，因为两者几乎抵消。

开头的鲨鱼就是这样。活鱼身上，正负电荷各偏在身体的不同部位，粗略地看就像这样一对电荷。海水能导电，具体的大小不能照搬上面的式子。可是远处按距离的立方变弱，这一点仍旧成立，所以稍远一点就察觉不到了。

### 例 2　悬停的油滴

两块水平的金属板之间，有竖直向下的匀强:term[电场]{id="physics.electromagnetism.electric-field"}。板间的电场为什么是匀强的，见[用高斯定律求对称电场](lesson:physics.electromagnetism.gauss-applications)。

一个油滴半径$1.0\,\mu\mathrm m$，密度$900\,\mathrm{kg/m^3}$，在电场为$7.69\times10^4\,\mathrm{N/C}$时悬停不动。不计空气的浮力，取$g=9.8\,\mathrm{m/s^2}$。求它带的:term[电荷]{id="physics.electromagnetism.electric-charge"}，并和:term[元电荷]{id="physics.electromagnetism.elementary-charge"}（elementary charge）$e$比较。

**为什么想到这么做**：油滴静止，电力和重力平衡，${|q|E=mg}$。电场向下，电力却向上，所以油滴带负电。这是密立根测元电荷的实验的简化版。

**推导**：油滴的质量是

$$
m=\frac43\pi r^3\rho=\frac43\pi\times(1.0\times10^{-6})^3\times900\,\mathrm{kg}\approx3.77\times10^{-15}\,\mathrm{kg} .
$$

重力${mg\approx3.69\times10^{-14}\,\mathrm N}$，所以

$$
|q|=\frac{mg}{E}\approx\frac{3.69\times10^{-14}}{7.69\times10^4}\,\mathrm C\approx4.80\times10^{-19}\,\mathrm C .
$$

它约是$e$的$3.00$倍，所以${q=-3e}$。

油滴上只多了 3 个电子，一个宏观的电场就把它托住了。密立根量了许多油滴，每一滴的电荷都是同一个数的整数倍，这个数就是元电荷。

## 常见误区

- 「:term[电场线]{id="physics.electromagnetism.field-line"}就是:term[正电荷]{id="physics.electromagnetism.electric-charge"}运动的轨迹。」一般不是。电荷的加速度沿:term[电场]{id="physics.electromagnetism.electric-field"}方向，速度却会偏离电场线。电场线是直线，电荷又从静止出发，或者初速度就沿着这条直线，这时轨迹才在电场线上。
- 「:term[试探电荷]{id="physics.electromagnetism.test-charge"}受的力越大，那里的电场越强。」要比较的是单位电荷受的力。力大，也可能只是因为试探电荷大。
- 「没画电场线的地方没有电场。」电场线只是挑出来画的一部分，两条线之间照样可以有电场。
- 「电场是因为放了试探电荷才有的。」电场由产生它的电荷决定，试探电荷只是用来量它。
