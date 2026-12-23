---
id: physics.newtonian-mechanics.free-body-diagrams
title: |
  受力分析与连接体
goal: |
  会画受力图，并用牛顿定律解斜面、滑轮和连接体问题。
prerequisites: [physics.newtonian-mechanics.common-forces]
minutes: 33
summary: |
  隔离物体画全受力，沿合适的轴分解，再列牛顿第二定律。
status: reviewed
---

## 这一节要回答的问题

桌上有一辆 3 千克的小车。车前拴一根细绳，绳子跨过桌边的滑轮，下面挂着 1 千克的重物。先用手按住小车，在绳子中间串一个很轻的弹簧秤。读数约是 9.8 牛，正好等于重物的:term[重力]{id="physics.newtonian-mechanics.weight"}（weight）。

现在松手。重物没有换，绳子也没有换，秤的读数却掉下来一截。重物并没有变轻，绳子拉它的:term[力]{id="physics.newtonian-mechanics.force"}（force）为什么变小了？

几个物体、好几种力搅在一起，很容易漏掉一个，或者多算一个。要答这样的问题，先得有条理地找全每个物体受的力。

## 讲解

### 受力图

先只看开头的重物。绳子向上拉它，地球向下吸引它，它受的:term[力]{id="physics.newtonian-mechanics.force"}就这两个。小车多重、桌子推不推小车，都不关它的事。

::anchor{id="def-fbd"}
把要研究的物体单独画出来，用箭头标出其他物体对它施加的每一个力，这样的图叫作:term[受力图]{id="physics.newtonian-mechanics.free-body-diagram"}（free-body diagram）。

读法：画面上只留这一个物体。别的东西都拿走，换成它们推它、拉它的箭头。

为什么这样定义：:term[牛顿第二定律]{id="physics.newtonian-mechanics.newtons-second-law"}（Newton's second law）里的:term[合力]{id="physics.newtonian-mechanics.net-force"}（net force），只算作用在这个物体上的力。单独画出来，就不会把别处的力也加进去。

要把力找全，分两步：

- 先画:term[重力]{id="physics.newtonian-mechanics.weight"}。
- 再沿着物体的边缘走一圈。凡是和它接触的东西，绳子、支持面、别的物体，逐个看它怎样推、怎样拉。

这一节里，不接触也能施力的只有地球。电力、磁力也不用接触，遇到带电的物体或者磁铁，要另外补上。

边界情况：有两样东西不画。

- 这个物体对别的物体施加的力。它该画在别的物体的受力图上。
- 「:term[向心力]{id="physics.newtonian-mechanics.centripetal-force"}（centripetal force）」和「合力」。它们不是另外一种力，说的是已经画出的那些力合起来的效果。

### 选坐标轴

画好:term[受力图]{id="physics.newtonian-mechanics.free-body-diagram"}以后，选两个互相垂直的坐标轴，把每个:term[力]{id="physics.newtonian-mechanics.force"}分解到轴上。两个方向各列一个:term[牛顿第二定律]{id="physics.newtonian-mechanics.newtons-second-law"}的方程。

坐标轴最好有一根沿着:term[加速度]{id="physics.newtonian-mechanics.acceleration"}（acceleration）的方向。木块沿斜面运动时，就沿斜面和垂直于斜面选轴。垂直于斜面的方向没有加速度，那个方程最简单。

### 连接体

火车头拉着几十节车厢往前加速。要问整列车加速得多快，不必理会车厢之间的挂钩。要问某一个挂钩吃多大的劲，就得把它后面的车厢单独拿出来看。

::anchor{id="def-connected"}
几个物体用绳、杆连着或者互相挤压，一起运动，叫作:term[连接体]{id="physics.newtonian-mechanics.connected-bodies"}（connected bodies）。把它们当作一个整体、只考虑外界对整体的:term[力]{id="physics.newtonian-mechanics.force"}，叫作:term[整体法]{id="physics.newtonian-mechanics.whole-system-method"}（whole-system method）。把其中一个或者几个物体单独隔离出来分析，叫作:term[隔离法]{id="physics.newtonian-mechanics.isolation-method"}（isolation method）。

读法：整体法站在外面看，求大家共同怎样动。隔离法走到里面看，求物体之间的力。

为什么要分两种：物体之间的相互作用成对出现，由:term[牛顿第三定律]{id="physics.newtonian-mechanics.newtons-third-law"}（Newton's third law）相加为零。用整体法，这些力都不出现，方程最少。可是要求的正是其中一个力时，例如绳子的:term[拉力]{id="physics.newtonian-mechanics.tension"}（tension），它已经消去了，就只能隔离。

边界情况：用整体法，常直接让外界的力之和等于总:term[质量]{id="physics.newtonian-mechanics.mass"}（mass）乘:term[加速度]{id="physics.newtonian-mechanics.acceleration"}。这要求各物体的加速度大小、方向都相同。开头的小车往前走，重物往下落，方向就不同。这时要分别隔离，再用「绳长不变」把两个加速度联系起来（例 2）。

## 几何图像

![两个受力图，箭头的长短和力的大小成正比：左边，光滑斜面的倾角为 θ，木块用平行于斜面的细绳拴在斜面顶端的桩上；木块受竖直向下的重力 G、垂直于斜面的支持力 N 和沿斜面向上的拉力 T，虚线是重力沿斜面和垂直于斜面的两个分量，T 和沿斜面的分量一样长，N 和垂直于斜面的分量一样长。右边按例 2 的数画，木块 A 放在光滑的水平桌面上，用轻绳跨过桌边的定滑轮和下面悬挂的木块 B 相连；A 受重力 GA、支持力 N 和水平向右的拉力 T，N 和 GA 一样长；B 受重力 GB 和竖直向上的拉力 T，两个拉力一样长，都比 GB 短，B 加速下落](fbd.svg)

两个图里，箭头的长短都和:term[力]{id="physics.newtonian-mechanics.force"}的大小成正比。

左图是光滑斜面上用绳子拴住的木块。它受三个力：

- :term[重力]{id="physics.newtonian-mechanics.weight"}$\vb G$，竖直向下。
- :term[支持力]{id="physics.newtonian-mechanics.normal-force"}（normal force）$\vb N$，垂直于斜面。
- :term[拉力]{id="physics.newtonian-mechanics.tension"}$\vb T$，沿斜面向上。

虚线是重力沿斜面和垂直于斜面的两个分量。木块静止时，拉力抵住前一个，${T=G\sin\theta}$，支持力抵住后一个，${N=G\cos\theta}$。

右图按例 2 的数画。桌面上的$A$和挂着的$B$由:term[轻绳]{id="physics.newtonian-mechanics.light-string"}（light string）连着，绳子跨过光滑、:term[质量]{id="physics.newtonian-mechanics.mass"}不计的滑轮。两个:term[受力图]{id="physics.newtonian-mechanics.free-body-diagram"}里的拉力一样长。$B$在加速下落，拉力的箭头比重力的短。

## 例题

### 例 1　沿光滑斜面拉木块

光滑斜面的倾角是$30^\circ$，上面放着:term[质量]{id="physics.newtonian-mechanics.mass"}$2.0\,\mathrm{kg}$的木块。用平行于斜面的绳子拉它，它沿斜面向上的:term[加速度]{id="physics.newtonian-mechanics.acceleration"}是$1.0\,\mathrm{m/s^2}$。$g$取$9.8\,\mathrm{m/s^2}$。绳子的:term[拉力]{id="physics.newtonian-mechanics.tension"}和斜面的:term[支持力]{id="physics.newtonian-mechanics.normal-force"}各是多少？

**为什么想到这么做**：木块受:term[重力]{id="physics.newtonian-mechanics.weight"}、支持力和拉力。加速度沿着斜面，所以沿斜面和垂直于斜面选轴。垂直于斜面的方向没有加速度，先列它。

**推导**：垂直于斜面，:term[合力]{id="physics.newtonian-mechanics.net-force"}为零：

$$
N=mg\cos30^\circ=2.0\times9.8\times\cos30^\circ\approx17.0\,\mathrm N .
$$

沿斜面取向上为正，$T-mg\sin30^\circ=ma$，所以

$$
T=m(g\sin30^\circ+a)=2.0\times(4.9+1.0)=11.8\,\mathrm N .
$$

拉力里有$9.8\,\mathrm N$用来抵住重力沿斜面的分量，多出的$2.0\,\mathrm N$产生加速度。要是不用斜面，直接把木块竖直提起来，光抵住重力就要$19.6\,\mathrm N$。

### 例 2　桌面和滑轮

光滑水平桌面上放着木块$A$，:term[质量]{id="physics.newtonian-mechanics.mass"}是$3.0\,\mathrm{kg}$。:term[轻绳]{id="physics.newtonian-mechanics.light-string"}跨过桌边的定滑轮，把它和悬挂的木块$B$连起来，$B$的质量是$1.0\,\mathrm{kg}$。滑轮光滑，质量不计，$g$取$9.8\,\mathrm{m/s^2}$。从静止放开，两个木块的:term[加速度]{id="physics.newtonian-mechanics.acceleration"}和绳子的:term[拉力]{id="physics.newtonian-mechanics.tension"}各是多少？

**为什么想到这么做**：$A$水平运动，$B$竖直运动，方向不同，要分别用:term[隔离法]{id="physics.newtonian-mechanics.isolation-method"}。绳长不变，$A$前进多少，$B$就下降多少，所以两者的加速度大小相等。绳子和滑轮都没有质量，滑轮又光滑，所以绳子两头的拉力也一样大。

**推导**：$A$在水平方向只受拉力，$B$取向下为正：

$$
T=m_Aa,\qquad m_Bg-T=m_Ba .
$$

两式相加，拉力消去：

$$
a=\frac{m_Bg}{m_A+m_B}=2.45\,\mathrm{m/s^2},\qquad T=m_Aa=7.35\,\mathrm N .
$$

这正是开头的小车和重物，只是小车换成了木块，轮子的摩擦没有算。按住小车时，重物不动，拉力和:term[重力]{id="physics.newtonian-mechanics.weight"}平衡，是$9.8\,\mathrm N$。

松手以后，重物加速下落，:term[合力]{id="physics.newtonian-mechanics.net-force"}得向下，重力就要胜过拉力。拉力掉到$7.35\,\mathrm N$，少了四分之一。拉力多大，不只看重物有多重，还要看整套东西怎样动。

## 常见误区

- 「悬挂的物体加速下落时，绳子的:term[拉力]{id="physics.newtonian-mechanics.tension"}等于它的:term[重力]{id="physics.newtonian-mechanics.weight"}。」两者要是一样大，:term[合力]{id="physics.newtonian-mechanics.net-force"}就是零，物体不会加速。拉力比重力小（例 2）。
- 「斜面上的物体还受一个沿斜面向下的:term[力]{id="physics.newtonian-mechanics.force"}，叫『下滑力』。」让它往下滑的，是重力沿斜面的分量$mg\sin\theta$。:term[受力图]{id="physics.newtonian-mechanics.free-body-diagram"}上已经画了重力，再画一个就重复了。
- 「受力图上要把物体对别的物体的力也画上。」只画别的物体对它的力。把它推别人的力也加进来，合力就算错了。
