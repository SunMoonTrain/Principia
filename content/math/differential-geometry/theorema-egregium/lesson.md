---
id: math.differential-geometry.theorema-egregium
title: |
  高斯绝妙定理
goal: |
  知道高斯曲率只依赖于第一基本形式，并据此解释为什么地图不能保持所有的距离。
prerequisites: [math.differential-geometry.christoffel-symbols, math.differential-geometry.principal-curvatures]
minutes: 30
summary: |
  高斯曲率只由第一基本形式定，局部等距的曲面在对应点$K$相同。
status: reviewed
---

## 这一节要回答的问题

世界地图的投影公式有许多种，为什么没有一种能处处不变形？是还没找到更巧的公式，还是根本做不到？

拿起一角披萨，它的尖往下耷拉。把外缘的饼皮捏得往上弯，尖就翘起来了。这和地图是同一个道理吗？

## 讲解

### 橘子皮压不平

剥下一大块橘子皮，按平就裂开。一张纸却能卷成圆筒，不皱也不裂。由[第一基本形式](lesson:math.differential-geometry.first-fundamental-form)一节，纸和圆柱面:term[局部等距]{id="math.differential-geometry.local-isometry"}（local isometry）。压平橘子皮，就是要让球面的一块和平面局部等距。

:term[高斯曲率]{id="math.differential-geometry.gaussian-curvature"}（Gaussian curvature）分得开它们吗？由[主曲率、高斯曲率与平均曲率](lesson:math.differential-geometry.principal-curvatures)一节，${K=\frac{LN-M^2}{EG-F^2}}$。半径为$a$的球面上，两个:term[主曲率]{id="math.differential-geometry.principal-curvature"}（principal curvature）都是$\frac1a$（法向朝里），${K=\frac1{a^2}}$。平面和圆柱面上${K=0}$。

可$L,M,N$要用单位法向量$\vb n$算，量的是曲面怎样摆在空间里。橘子皮上的蚂蚁只会量长度，看不见$\vb n$。[曲面上的克里斯托费尔符号](lesson:math.differential-geometry.christoffel-symbols)第 7 题（3）就卡在这里。缺的是一个只由:term[第一基本形式]{id="math.differential-geometry.first-fundamental-form"}（first fundamental form）算出、换参数也不变的量。

### 高斯绝妙定理

::anchor{id="thm-theorema-egregium"}
**定理（:term[高斯绝妙定理]{id="math.differential-geometry.theorema-egregium"}，Theorema Egregium）**　设$\vb r$是:term[正则曲面]{id="math.differential-geometry.regular-surface"}（regular surface）的:term[局部参数化]{id="math.differential-geometry.local-parametrization"}（local parametrization）。:term[高斯曲率]{id="math.differential-geometry.gaussian-curvature"}$K$只由:term[第一基本形式]{id="math.differential-geometry.first-fundamental-form"}的系数$E,F,G$和它们的一阶、二阶偏导数算出。所以两张正则曲面有定义在同一个$U$上、$E,F,G$处处相同的局部参数化时，对应点的$K$相同。

读法：住在曲面上、只会量长度的人，不知道曲面怎样摆在空间里，也算得出$K$。

由[第一基本形式](lesson:math.differential-geometry.first-fundamental-form#thm-same-first-form)一节，这样的一对给出:term[局部等距]{id="math.differential-geometry.local-isometry"}。局部等距的两块，也总取得到这样的一对。可局部等距的定义没要求可导，这要用更深的结果，这里不证。所以局部等距的曲面在对应点$K$相同。

高斯在 1827 年的《关于曲面的一般研究》里证明了它，自己把它叫作绝妙的定理。

:::proof
**证明思路**：下标同[曲面上的克里斯托费尔符号](lesson:math.differential-geometry.christoffel-symbols)一节，$\vb r_{112}$是$\vb r_{11}$再对$u^2$求偏导数。由施瓦茨定理（Schwarz's theorem），${\vb r_{112}=\vb r_{121}}$。

把$\vb r_{11}$、$\vb r_{12}$的分解式各求一次导。冒出来的$\vb r_1$、$\vb r_2$的导数，再用分解式换掉。$\vb n$的偏导数是${\vb n_i=-W_p(\vb r_i)}$。:term[形状算子]{id="math.differential-geometry.shape-operator"}（shape operator）$W_p$的矩阵是$\mathrm I^{-1}\mathrm{II}$，见[高斯映射与形状算子](lesson:math.differential-geometry.gauss-map)。

比较两边$\vb r_2$前面的系数，含$\Gamma^k_{ij}$的项放一边。另一边来自$W_p$，化简正好是$EK$，这就是下面的高斯方程。$\Gamma^k_{ij}$只由第一基本形式算出（见那一节的[定理](lesson:math.differential-geometry.christoffel-symbols#thm-christoffel-formula)），又${E>0}$，所以$K$也是。完整的推导见第 5 题。
:::

::anchor{id="thm-gauss-equation"}
**高斯方程（Gauss equation）**　设$\vb r$是正则曲面的局部参数化，$\Gamma^k_{ij}$是它的:term[克里斯托费尔符号]{id="math.differential-geometry.christoffel-symbols"}（Christoffel symbols）。$\partial_i$表示对$u^i$求偏导数。那么${EK=\partial_2\Gamma^2_{11}-\partial_1\Gamma^2_{12}+\Gamma^1_{11}\Gamma^2_{12}+\Gamma^2_{11}\Gamma^2_{22}-\Gamma^1_{12}\Gamma^2_{11}-(\Gamma^2_{12})^2}$。

读法：右边只有$\Gamma^k_{ij}$和它们的导数，左边是$E$乘$K$。它和:term[散度定理]{id="math.vector-calculus.divergence-theorem"}（divergence theorem）的别名「高斯公式」不是一回事。

${F=0}$时，把$\Gamma^k_{ij}$的表代进去，化简得（这里不细算）

$$
K=-\frac1{2\sqrt{EG}}\Bigl[\Bigl(\frac{E_v}{\sqrt{EG}}\Bigr)_v+\Bigl(\frac{G_u}{\sqrt{EG}}\Bigr)_u\Bigr].
$$

特别地，${\mathrm I=\dd u^2+G(u)\,\dd v^2}$时${K=-\frac{(\sqrt G)''}{\sqrt G}}$，撇号表示对$u$求导，推导见第 5 题。读法：$\sqrt G$是$v$方向的拉长倍数。它的图像往下弯时${K>0}$，往上弯时${K<0}$。

### 内蕴量

::anchor{id="def-intrinsic"}
设$S$是:term[正则曲面]{id="math.differential-geometry.regular-surface"}。只由:term[第一基本形式]{id="math.differential-geometry.first-fundamental-form"}的系数和它们的各阶偏导数算出的量，叫作$S$的:term[内蕴量]{id="math.differential-geometry.intrinsic"}（intrinsic quantity）。曲线的长度、夹角、面积、:term[克里斯托费尔符号]{id="math.differential-geometry.christoffel-symbols"}和:term[高斯曲率]{id="math.differential-geometry.gaussian-curvature"}都是内蕴的。

为什么起这个名：曲面上的生物自己量得出它们，不用知道曲面怎样摆在空间里。:term[局部等距]{id="math.differential-geometry.local-isometry"}的两块曲面，取对应的:term[局部参数化]{id="math.differential-geometry.local-parametrization"}时，内蕴量在对应点处处相同。

反例：:term[平均曲率]{id="math.differential-geometry.mean-curvature"}（mean curvature）$H$不是内蕴的。纸卷成半径为$a$的圆筒，第一基本形式不变。$H$却从$0$变成$\pm\frac1{2a}$，正负看法向取哪一侧。

### 没有不变形的地图

一张地图把纸上的点$(x,y)$对应到地球上。设它是[放宽的说法](lesson:math.differential-geometry.first-fundamental-form#def-wide-parametrization)下的:term[局部参数化]{id="math.differential-geometry.local-parametrization"}，并且保持所有的距离。也就是纸上每条曲线，都和地球上对应的曲线一样长。对很短的线段比较长度，可知这组参数下${E=G=1}$、${F=0}$。

由:term[高斯绝妙定理]{id="math.differential-geometry.theorema-egregium"}，这一块的:term[高斯曲率]{id="math.differential-geometry.gaussian-curvature"}和平面的一样，是$0$。可球面上${K=\frac1{a^2}}$，矛盾。所以不论用哪种投影，地图总在某处把距离拉长或压短。

墨卡托地图保住角度，等面积地图保住面积，两样不能兼得，见[第一基本形式](lesson:math.differential-geometry.first-fundamental-form)第 7 题。

### 测量员量得出弯曲

旁白：曲面上到点$p$的距离都是$r$的点，围成一圈。距离指连接两点的曲线最短能有多短，见[第一基本形式](lesson:math.differential-geometry.first-fundamental-form)一节。$r$很小时，这一圈的周长约是${2\pi r-\frac\pi3Kr^3}$，这里不证。

${K>0}$时它比平面上的圆短，${K<0}$时长。所以只量地面上的长度，就看得出$K$是不是$0$。高斯在 1820 年代主持过汉诺威王国的大地测量（geodetic survey）。这样的测量能看出什么，见第 3、8 题。

## 几何图像

![左右两幅图。左图：一块穹顶形的橘子皮，下面写着「橘子皮」；箭头指向它压平后的样子，一个圆形，从边缘往中心裂开六道 V 形的缝，像六片连在中心的花瓣，下面写着「压平：边上裂开」。左图最下方写着「球面的一块：K > 0」。右图：一张画着三条竖线的长方形纸，下面写着「一张纸」；箭头指向它卷成的圆筒，竖线卷成圆筒上竖直的线，下面写着「卷成圆筒：不皱不裂」。右图最下方写着「平面、圆柱面：K = 0」。示意图，不按比例。](peel-paper.svg)

左图的橘子皮压平时，从中心往外的长度不变。边上那一圈却比平面上同样半径的圆短，只好裂开。

右图的纸卷成圆筒，长度处处不变，两者的:term[高斯曲率]{id="math.differential-geometry.gaussian-curvature"}都是$0$。

## 例题

### 例 1　只量地面，算出地球的弯曲

测量员只量地面上的长度。把地球看成半径为$a$的球，从北极沿经线量到某点的距离记作$u$，经度记作$v$。只用:term[第一基本形式]{id="math.differential-geometry.first-fundamental-form"}求:term[高斯曲率]{id="math.differential-geometry.gaussian-curvature"}。

**为什么想到这么做**：$u$是沿经线量的长度，经线和纬线又垂直。所以$\mathrm I$里没有交叉项，$\dd u^2$的系数是$1$。正好用${\mathrm I=\dd u^2+G(u)\,\dd v^2}$时的式子。

**推导**：余纬（colatitude）${\theta=\frac ua}$。由[第一基本形式](lesson:math.differential-geometry.first-fundamental-form)一节，球面的${\mathrm I=a^2\,\dd\theta^2+a^2\sin^2\theta\,\dd\varphi^2}$，所以

$$
\mathrm I=\dd u^2+a^2\sin^2\frac ua\,\dd v^2.
$$

$\sqrt G=a\sin\frac ua$，对$u$求两次导得$-\frac1a\sin\frac ua$。所以${K=\frac1{a^2}}$，和讲解开头用$L,M,N$算的一样。测量员不必知道地心在哪儿，也量得出地球弯得多厉害。

### 例 2　捏弯饼皮的披萨

一角披萨刚切下来时是平的。拿在手里，尖往下耷拉。把外缘的饼皮捏得往上弯，尖就翘起来了。用:term[高斯绝妙定理]{id="math.differential-geometry.theorema-egregium"}解释。

**为什么想到这么做**：取理想模型，饼只弯不伸。这样拿起来以后，它和原来的平面:term[局部等距]{id="math.differential-geometry.local-isometry"}。

**推导**：由定理，饼上处处保持${K=0}$。两个:term[主曲率]{id="math.differential-geometry.principal-curvature"}的乘积是$0$，总有一个是$0$。

捏弯饼皮，整片饼横着都弯了，每一点都有一个主曲率不是$0$。另一个只好是$0$，它的:term[主方向]{id="math.differential-geometry.principal-direction"}（principal direction）和前一个垂直，大致顺着饼的长度。所以饼顺着长度不弯，尖就耷拉不下来。

尖原来耷拉，是饼横着平、顺着长度往下弯。现实里饼皮能伸缩一点，饼太软、配料太重时会被拉长，尖照样垂下去。

## 常见误区

- 「对应点的:term[高斯曲率]{id="math.differential-geometry.gaussian-curvature"}相同，这个对应就是:term[局部等距]{id="math.differential-geometry.local-isometry"}。」:term[高斯绝妙定理]{id="math.differential-geometry.theorema-egregium"}只说反过来的那一半。把平面上的点$(x,y)$送到$(2x,y)$。两边的$K$都是$0$，横着的线段却拉长了一倍。
- 「投影做得足够巧，在一个小区域里总能一点也不变形。」球面上任何一块，再小也不和平面局部等距。城市地图上几乎看不出变形，是因为范围小、变形也小，不是没有。
