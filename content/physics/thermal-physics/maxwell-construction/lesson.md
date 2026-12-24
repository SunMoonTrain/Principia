---
id: physics.thermal-physics.maxwell-construction
title: |
  麦克斯韦等面积法则
goal: |
  会用麦克斯韦等面积法则求范德瓦耳斯等温线上的气液共存压强，并说明等温线上哪一段不稳定。
prerequisites: [physics.thermal-physics.van-der-waals, physics.thermal-physics.free-energy-criteria]
minutes: 45
summary: |
  共存压强使水平线和等温线围成的两块面积相等；$\pdvc pVT>0$的一段不稳定。
status: reviewed
---

## 这一节要回答的问题

用微波炉热一杯水，水有时过了沸点（boiling point）还一动不动。这时放进一把勺子，它会一下子喷涌出来，很容易烫伤人。

过了沸点的水，早该变成水蒸气。它凭什么能停在那里不沸？又能停到什么地步？

## 讲解

### 共存的压强

先看不耽搁的情形：液体该沸的时候就沸。室温下的二氧化碳，:term[等温线]{id="physics.thermal-physics.isotherm"}（isotherm）上有一段水平线，那是液体和气体共存。这时的压强（pressure），就是这一:term[温度]{id="physics.thermal-physics.temperature"}（temperature）的:term[饱和蒸气压]{id="physics.thermal-physics.saturated-vapor-pressure"}（saturated vapor pressure），记作$p_{\text{饱}}$。

:term[范德瓦耳斯气体]{id="physics.thermal-physics.van-der-waals-gas"}（van der Waals gas）的等温线，在那里却是一段回折（van der Waals loop）：体积变大，压强反而升高。一条水平线和它交于三点，最左、最右的两点是液体、气体，见[范德瓦耳斯气体与临界点](lesson:physics.thermal-physics.van-der-waals)。这段水平线该画在多高？

设一定量的物质在$p_{\text{饱}}$下全是液体时，体积是$V_{\text{液}}$，:term[亥姆霍兹自由能]{id="physics.thermal-physics.helmholtz-free-energy"}（Helmholtz free energy）是$F_{\text{液}}$。全是气体时，相应地是$V_{\text{气}}$、$F_{\text{气}}$。

两:term[相]{id="physics.thermal-physics.phase"}（phase）处于:term[相平衡]{id="physics.thermal-physics.phase-equilibrium"}（phase equilibrium），[化学势相等](lesson:physics.thermal-physics.phase-transitions#def-phase-equilibrium)。:term[化学势]{id="physics.thermal-physics.chemical-potential"}（chemical potential）$\mu$就是每个分子的:term[吉布斯自由能]{id="physics.thermal-physics.gibbs-free-energy"}（Gibbs free energy），${G=\mu N}$，见[化学势与开放系统](lesson:physics.thermal-physics.chemical-potential#thm-g-mu-n)。所以同样多的液体和气体，$G$相等。再由${G=F+pV}$，

$$
F_{\text{液}}+p_{\text{饱}}V_{\text{液}}=F_{\text{气}}+p_{\text{饱}}V_{\text{气}} .
$$

只做体积变化的功、温度不变时，${\dd F=-p\,\dd V}$，见[热力学势](lesson:physics.thermal-physics.thermodynamic-potentials#def-helmholtz)。把等温线上的状态都当作均匀的一相，沿它从$V_{\text{液}}$积到$V_{\text{气}}$：

$$
F_{\text{液}}-F_{\text{气}}=\int_{V_{\text{液}}}^{V_{\text{气}}}p\,\dd V .
$$

途中经过回折，这样算靠不靠得住，见第 8 题。代进上式，得下面的定理。

::anchor{id="thm-equal-area"}
定理：一定量、单一成分的范德瓦耳斯气体只做体积变化的功，温度低于:term[临界温度]{id="physics.thermal-physics.critical-temperature"}（critical temperature）时，气液平衡共存的压强$p_{\text{饱}}$满足${\int_{V_{\text{液}}}^{V_{\text{气}}}p\,\dd V=p_{\text{饱}}(V_{\text{气}}-V_{\text{液}})}$，$V_{\text{液}}$、$V_{\text{气}}$是高度为$p_{\text{饱}}$的水平线和等温线最左、最右两个交点的体积。也就是说，两者围成的两块，线上方的和线下方的面积相等。这叫作麦克斯韦等面积法则（Maxwell construction，也叫 Maxwell equal-area rule）。

读法：$p_{\text{饱}}$是这段等温线上压强的平均值。

为什么是面积相等：等式移项，得${\int_{V_{\text{液}}}^{V_{\text{气}}}(p-p_{\text{饱}})\,\dd V=0}$。线上方的一块算作正的，线下方的一块算作负的，见[微元法与平面图形的面积](lesson:math.calculus.area-between-curves#thm-area-between-curves)的边界情况。加起来是零，两块就一样大。

这样的水平线恰有一条。线画得低，上方的一块大。线往上升，上方的变小，下方的变大，升到回折的最高点，上方的就没有了。所以中间恰有一处，两块一样大。

边界情况：温度升向临界温度，两块一起缩到:term[临界点]{id="physics.thermal-physics.critical-point"}（critical point）。再高就没有回折，也没有共存。

体积$V$在$V_{\text{液}}$、$V_{\text{气}}$之间时，物质分成共存的两相。设液体、气体各占:term[物质的量]{id="physics.thermal-physics.amount-of-substance"}（amount of substance）的$\frac{n_{\text{液}}}n$、$\frac{n_{\text{气}}}n$，则

$$
V=\frac{n_{\text{液}}}nV_{\text{液}}+\frac{n_{\text{气}}}nV_{\text{气}} .
$$

体积变大，只是气体变多，压强一直是$p_{\text{饱}}$。这就是那段水平线。

### 哪一段不稳定

回折上的状态为什么看不到？要比较自由能。

设:term[温度]{id="physics.thermal-physics.temperature"}、体积固定，又不做别的功。这时最后到达的:term[平衡态]{id="physics.thermal-physics.equilibrium-state"}（equilibrium state），:term[亥姆霍兹自由能]{id="physics.thermal-physics.helmholtz-free-energy"}在能变到的状态里最小。这是[亥姆霍兹自由能判据](lesson:physics.thermal-physics.free-energy-criteria#thm-helmholtz-criterion)。

先看$F$随体积变化的曲线往哪边弯。沿:term[等温线]{id="physics.thermal-physics.isotherm"}，${\pdvc FVT=-p}$，再求一次偏导数（partial derivative），

$$
\Bigl(\frac{\partial^2F}{\partial V^2}\Bigr)_T=-\pdvc pVT .
$$

回折上${\pdvc pVT>0}$，所以$F$对$V$严格凹（strictly concave）。在曲线上取两点连一条弦，中间的曲线高过弦。

再把物质分成相等的两半，让一半变疏一点，另一半变密一点。原来每一半的体积是$\frac12V$，现在是$\frac12(V+\Delta V)$和$\frac12(V-\Delta V)$，改变很小。总体积没有变，两半交界处的影响不计。

$F$是:term[广延量]{id="physics.thermal-physics.extensive-quantity"}（extensive quantity），一半物质的$F$，是同样疏密的全部物质的一半。所以总的$F$从$F(V)$变成

$$
\frac12F(V+\Delta V)+\frac12F(V-\Delta V) .
$$

这正是弦的中点的高度。曲线高过弦，所以$F$变小了。

::anchor{id="thm-unstable"}
定理：一定量的物质等温、总体积不变、不做别的功时，${\pdvc pVT>0}$的均匀状态不稳定：稍有疏密不均，$F$就减小，物质自发（spontaneous）分成密、稀两部分。范德瓦耳斯等温线上的回折就是这样的一段。

读法：均匀的状态在这里像停在坡顶上的小球，碰一碰就滚下去，回不来。它不是:term[稳定平衡]{id="physics.newtonian-mechanics.stable-equilibrium"}（stable equilibrium）。

从力学看也一样。体积稍一变大，压强反而升高，把活塞推得更远，见[范德瓦耳斯气体与临界点](lesson:physics.thermal-physics.van-der-waals)第 7 题、[自由能判据与最大功](lesson:physics.thermal-physics.free-energy-criteria)第 5 题。

边界情况：${\pdvc pVT<0}$时，$F$严格凸（strictly convex），受了小的扰动回得来。可是回得来，不等于$F$已经最小。

::anchor{id="def-metastable"}
温度低于:term[临界温度]{id="physics.thermal-physics.critical-temperature"}时，考虑体积在共存液体的$V_{\text{液}}$和气体的$V_{\text{气}}$之间、${\pdvc pVT<0}$的均匀状态。它经得起小的扰动，但总体积不变、分成两:term[相]{id="physics.thermal-physics.phase"}时$F$更小（第 5 题）。这样的状态叫作亚稳态（metastable state）。从$V_{\text{液}}$到回折最低点的，叫过热液体（superheated liquid），从回折最高点到$V_{\text{气}}$的，叫过冷蒸气（supercooled vapor）。

读法：它像停在浅坑里的小球。轻轻碰一下，滚回原处。扰动大了，就落进更深的坑（几何图像）。

名字的来历：过热液体的压强比$p_{\text{饱}}$低，早该沸腾（boiling）。过冷蒸气的压强比$p_{\text{饱}}$高，早该凝结（condensation）。

边界情况：回折的最低点、最高点上，${\pdvc pVT=0}$。再往里就不稳定，亚稳态到此为止。

微波炉里那杯水，就是过热液体。它受的压强约是一个大气压，比这个温度的:term[饱和蒸气压]{id="physics.thermal-physics.saturated-vapor-pressure"}低，早该沸腾。可是它停在浅坑里，没有足够大的扰动，就出不来。放进勺子为什么能帮它出来，和第 7 题问的是一回事。

能停到什么地步，也有了答案：至多到回折的最低点。体积一定时，温度越高，压强越大，所以水越热，最低点就越高。最低点升到水受的压强时，水再也停不住。

真实的水不严格是:term[范德瓦耳斯气体]{id="physics.thermal-physics.van-der-waals-gas"}，道理却一样。水里有气泡和杂质时，多半早早就沸了。

## 几何图像

![温度等于 0.9 倍临界温度的等温线，横轴是体积 V，纵轴是压强 p。左边一条陡峭下降的粗线标着液体，降到圆点 A；从 A 起一条水平的粗线到圆点 E，标着气液共存，高度标着 p 饱；从 E 起一条缓缓下降的粗线标着气体。A、E 正下方的横轴上标着 V 液、V 气。范德瓦耳斯等温线从 A 沿蓝线陡降到最低的圆点 B，这一段由一条细线引到左边，标着过热液体；从 B 沿蓝色虚线升起，在圆点 C 穿过水平线，升到最高的圆点 D，这一段标着不稳定；从 D 沿蓝线缓缓降到 E，这一段标着过冷蒸气。水平线和范德瓦耳斯等温线围成两块，都涂成浅蓝色：线下方的一块在 A、C 之间，线上方的一块在 C、E 之间，面积相等](equal-area.svg)

${T=0.9T_{\mathrm c}}$的:term[范德瓦耳斯气体]{id="physics.thermal-physics.van-der-waals-gas"}，按比例，两轴不从零起。粗线是最后到达平衡时的:term[等温线]{id="physics.thermal-physics.isotherm"}，蓝线是被水平段换掉的部分，涂色的两块面积相等。

- A、E 是共存的液体和气体。
- A 到 B 是过热液体，D 到 E 是过冷蒸气。
- B 到 D 不稳定。

:::anim{component="function-plot"}
range: { x: [0.4, 3.4], y: [0, 1] }
functions:
  - expr: "7.2/(3*x - 1) - 3/x^2"
    label: |
      $T=0.9T_{\mathrm c}$的等温线
  - expr: "h"
    label: |
      高度为$h$的水平线
  - expr: "5.2 - 2.4*ln(3*x - 1) - 3/x + h*(x - 1.4)"
    label: |
      $F+hV$（上下平移过）
sliders:
  - name: h
    min: 0.55
    max: 0.72
    step: 0.001
    default: 0.6
    label: |
      水平线的高度$h$
:::

横轴写作 x，是$\frac V{V_{\mathrm c}}$。纵轴写作 y，蓝线、橙线看$\frac p{p_{\mathrm c}}$，绿线看$F+hV$（以$p_{\mathrm c}V_{\mathrm c}$为单位）。

绿线有两个坑，正对着蓝线、橙线两端的交点。两坑之间的坡顶，正对着中间的交点。坑有多深，就是那一端的:term[吉布斯自由能]{id="physics.thermal-physics.gibbs-free-energy"}有多低。

两坑一深一浅时，停在浅坑里的就是亚稳态。拖动滑块，让两坑一样深，这时两块面积也相等。读出这时的$h$，再和例 1 的得数对一对。

## 例题

### 例 1　$\frac T{T_{\mathrm c}}=0.9$时的共存压强

记${p_{\mathrm r}=\frac p{p_{\mathrm c}}}$、${V_{\mathrm r}=\frac V{V_{\mathrm c}}}$、${T_{\mathrm r}=\frac T{T_{\mathrm c}}}$。:term[范德瓦耳斯方程]{id="physics.thermal-physics.van-der-waals-equation"}（van der Waals equation）用它们写出来，就是

$$
p_{\mathrm r}=\frac{8T_{\mathrm r}}{3V_{\mathrm r}-1}-\frac3{V_{\mathrm r}^2} ,
$$

见[范德瓦耳斯气体与临界点](lesson:physics.thermal-physics.van-der-waals)第 6 题。求${T_{\mathrm r}=0.9}$时共存的压强。氩在约$136\,\mathrm K$时，就是这个情形。

**为什么想到这么做**：水平线的高度由两端的交点定，交点又随高度变，那就逐步逼近。先随便画一条线，看它离两块相等差多少。

上方减下方的面积差，等于「平均压强减高度」乘以两端的间距。线抬高一点，这个差约减少「抬高的量」乘以间距。所以下一次的高度，就取平均压强。

**推导**：两端的交点记作$V_1$、$V_2$，由三次方程用计算器求。平均压强是

$$
\frac1{V_2-V_1}\int_{V_1}^{V_2}p_{\mathrm r}\,\dd V_{\mathrm r}=\frac1{V_2-V_1}\Bigl(2.4\ln\frac{3V_2-1}{3V_1-1}+\frac3{V_2}-\frac3{V_1}\Bigr) .
$$

| 高度 | $V_1$ | $V_2$ | 平均压强 |
| --- | --- | --- | --- |
| $0.6000$ | $0.6126$ | $2.721$ | $0.6429$ |
| $0.6429$ | $0.6041$ | $2.381$ | $0.6470$ |
| $0.6470$ | $0.6034$ | $2.349$ | $0.6470$ |

算到第三行，平均压强和高度已经一样，不再变了。所以${p_{\text{饱}}\approx0.647p_{\mathrm c}}$，${V_{\text{液}}\approx0.603V_{\mathrm c}}$，${V_{\text{气}}\approx2.35V_{\mathrm c}}$。

离:term[临界温度]{id="physics.thermal-physics.critical-temperature"}只差一成，共存的压强就降到临界压强的六成半。气体的体积已是液体的近四倍，液面分得清清楚楚。

### 例 2　这瓶气体稳不稳

一个很干净的硬容器里，装着各处均匀的氩，:term[温度]{id="physics.thermal-physics.temperature"}保持在${T_{\mathrm r}=0.9}$。氩当作:term[范德瓦耳斯气体]{id="physics.thermal-physics.van-der-waals-gas"}，体积是${V_{\mathrm r}=1.80}$。

它的压强是多少？这个状态稳定、亚稳还是不稳定？最后到达平衡时，液体占多少？

**为什么想到这么做**：先看体积在不在共存的$V_{\text{液}}$、$V_{\text{气}}$之间。在的话，均匀的状态就不是$F$最小的。再看:term[等温线]{id="physics.thermal-physics.isotherm"}在这里是升是降，分清亚稳和不稳定。

**推导**：代进例 1 的式子，

$$
p_{\mathrm r}=\frac{7.2}{3\times1.80-1}-\frac3{1.80^2}\approx0.710 .
$$

由例 1，$1.80$在$0.603$和$2.35$之间，所以均匀的状态不是最后的:term[平衡态]{id="physics.thermal-physics.equilibrium-state"}。

再看升降。在${V_{\mathrm r}=1}$右边，等温线先升后降，见[范德瓦耳斯气体与临界点](lesson:physics.thermal-physics.van-der-waals)第 6 题（2）。取左边的${V_{\mathrm r}=1.70}$，算得${p_{\mathrm r}\approx0.718}$，比$0.710$大。到$1.80$时压强已经在降，所以它在下降的一段上，是亚稳态。

下降的有两段。过热液体的压强低于$p_{\text{饱}}$，过冷蒸气的高于$p_{\text{饱}}$。这里$0.710$比$0.647$大，所以它是过冷蒸气。

设平衡时液体占:term[物质的量]{id="physics.thermal-physics.amount-of-substance"}的比例是$x$，则

$$
1.80=0.603x+2.35(1-x) ,\qquad x\approx0.31 .
$$

所以一有足够大的扰动，就会有约三成的氩凝成液体，压强从$0.710p_{\mathrm c}$落到$0.647p_{\mathrm c}$。在那以前，瓶里看上去就是一瓶普通的气体。

## 常见误区

- 「水平线只要和:term[等温线]{id="physics.thermal-physics.isotherm"}交于三点，画在哪里都行。」三个交点只说明，同一压强下有三个均匀状态。液体和气体平衡共存，还要:term[化学势]{id="physics.thermal-physics.chemical-potential"}相等，只有面积相等的那一条满足。
