---
id: math.vector-calculus.stokes-theorem
title: |
  斯托克斯公式
goal: |
  会用斯托克斯公式在闭曲线上的环量和旋度穿过曲面的通量之间转换。
prerequisites: [math.vector-calculus.surface-integrals, math.vector-calculus.greens-theorem]
minutes: 40
summary: |
  沿曲面边界的环量，等于旋度穿过这张曲面的通量。
status: reviewed
---

## 这一节要回答的问题

捞鱼的网兜，口是一个铁丝圈。网面可以绷得平平的，也可以兜下去很深，面积大上几倍。把它浸在水里，水到处在打转，网面上各处都有:term[旋度]{id="math.vector-calculus.curl"}（curl）。旋度穿过绷平的网，和穿过兜得很深的网，哪一个:term[通量]{id="math.vector-calculus.flux"}（flux）大？

再问得怪一点。不看网面，只沿着铁丝圈量一圈水流，能不能知道旋度穿过网面的通量？

平面上已经有过这样的事。:term[格林公式]{id="math.vector-calculus.greens-theorem"}（Green's theorem）说，沿区域边界的:term[环量]{id="math.vector-calculus.circulation"}（circulation），等于平面旋度（scalar curl）在整个区域上的积分。网面是弯的，这句话还成立吗？

## 讲解

### 曲面边界的走向

::anchor{id="def-boundary-orientation"}
设$S$是:term[有向曲面]{id="math.vector-calculus.oriented-surface"}（oriented surface），单位法向量（unit normal vector）是$\vb n$，边界$\partial S$由一条或几条:term[闭曲线]{id="math.vector-calculus.closed-curve"}（closed curve）组成。站在曲面上，头朝$\vb n$的方向，沿边界走，让曲面总在左手边。这样定下的走向叫作$\partial S$的:term[正向]{id="math.vector-calculus.positive-orientation"}（positive orientation）。

读法：先定好曲面的哪一面是正面，再站到正面上，贴着边走，曲面在左手边。

为什么这样定义：平面区域取${\vb n=(0,0,1)}$，头朝上沿边界走，区域在左手边。这正是:term[格林公式]{id="math.vector-calculus.greens-theorem"}里的正向，所以这里是平面情形的推广。把$\vb n$换成$-\vb n$，正向也跟着反过来。

一块平的、没有洞的曲面，可以用右手定则（right-hand rule）记：右手四指顺着正向弯过去，拇指指向$\vb n$。曲面有洞时，洞的边界正好反过来，拇指指着$-\vb n$。拿不准时，就回到「曲面在左手边」这一句。

边界情况有两种：

- 球面这样的:term[闭曲面]{id="math.vector-calculus.closed-surface"}（closed surface）没有边界，谈不上走向。
- 去掉上下底的圆柱面有两条边界。法向量朝外时，从上往下看，两圈的正向一个顺时针、一个逆时针（第 2 题）。

### 斯托克斯公式

::anchor{id="thm-stokes"}
**:term[斯托克斯公式]{id="math.vector-calculus.stokes-theorem"}（Stokes' theorem）**　设$S$是有界的、:term[分片光滑]{id="math.vector-calculus.piecewise-smooth-surface"}（piecewise smooth）的:term[有向曲面]{id="math.vector-calculus.oriented-surface"}，边界$\partial S$由:term[分段光滑]{id="math.vector-calculus.piecewise-smooth"}（piecewise smooth）的:term[闭曲线]{id="math.vector-calculus.closed-curve"}组成，取:term[正向]{id="math.vector-calculus.positive-orientation"}。设:term[向量场]{id="math.vector-calculus.vector-field"}（vector field）$\vb F$在一块含有$S$和它的边界的区域上有:term[连续]{id="math.vector-calculus.continuous"}（continuous）的:term[偏导数]{id="math.vector-calculus.partial-derivative"}（partial derivative），则$\oint_{\partial S}\vb F\cdot\dd\vb r=\iint_S(\curl\vb F)\cdot\dd\vb a$。左边是沿边界的:term[环量]{id="math.vector-calculus.circulation"}，边界有几条时各条加起来。右边是:term[旋度]{id="math.vector-calculus.curl"}穿过$S$的:term[通量]{id="math.vector-calculus.flux"}。

读法：把网面上各处打转的强度沿法向的那一份加起来，就等于沿铁丝圈总共转了多少。

:::proof
**证明思路**：记${\vb F=(P,Q,R)}$，先看$S$是函数${z=g(x,y)}$的图像的情形。$(x,y)$在平面区域$D$里，$g$有连续的:term[二阶偏导数]{id="math.vector-calculus.second-partial-derivative"}（second-order partial derivative），法向量朝上。沿$\partial S$走时，${\dd z=g_x\,\dd x+g_y\,\dd y}$。左边就变成$xy$平面上的:term[曲线积分]{id="math.vector-calculus.line-integral"}（line integral）

$$
\oint_{\partial D}(P+Rg_x)\,\dd x+(Q+Rg_y)\,\dd y .
$$

对它用:term[格林公式]{id="math.vector-calculus.greens-theorem"}，再用:term[链式法则]{id="math.vector-calculus.chain-rule"}（chain rule）展开，就得到右边。细节是第 5 题。

一般的曲面切成小块，每一块都是某个坐标平面上的函数图像。相邻两块共用的边走了两次，方向相反，加起来只剩外面的边界。$g$只有连续的一阶偏导数时，还要再逼近一次，这里不证。
:::

为什么是这个式子：先取平面区域$D$，${\vb n=(0,0,1)}$。这时右边是${\iint_D(Q_x-P_y)\,\dd A}$，斯托克斯公式就是格林公式。弯曲的曲面切成很多小块，每一小块的环量约是$(\curl\vb F)\cdot\vb n\,\Delta a$。加起来，内部的边都抵消，剩下的就是整张曲面的公式。

边界情况：曲面要能取定方向，:term[莫比乌斯带]{id="math.topology.mobius-strip"}（Möbius strip）就不行。曲面还要整个落在$\vb F$有连续偏导数的区域里。第 8 题看少了这一条会怎样。

这个结果最早出现在 1850 年 7 月的一封信里。写信的是威廉·汤姆孙（William Thomson，后来的开尔文勋爵），收信的是斯托克斯，结果写在附言里。1854 年，斯托克斯把它出成剑桥大学史密斯奖（Smith's Prize）考试的一道题，名字从此跟着他。

### 旋度是单位面积的环量

::anchor{id="thm-curl-circulation"}
设$\vb F$有:term[连续]{id="math.vector-calculus.continuous"}的:term[偏导数]{id="math.vector-calculus.partial-derivative"}，$\vb n$是单位向量，$D_\varepsilon$是以$\vb p$为圆心、垂直于$\vb n$、半径为$\varepsilon$的小圆盘，边界取和$\vb n$配套的:term[正向]{id="math.vector-calculus.positive-orientation"}，则$(\curl\vb F)(\vb p)\cdot\vb n=\lim_{\varepsilon\to0}\frac1{\pi\varepsilon^2}\oint_{\partial D_\varepsilon}\vb F\cdot\dd\vb r$。

读法：垂直于$\vb n$摆一个很小的圆圈，用沿它的:term[环量]{id="math.vector-calculus.circulation"}除以它的面积。圆圈越缩越小，这个比值就趋于:term[旋度]{id="math.vector-calculus.curl"}在$\vb n$方向的分量。

:::proof
**证明思路**：由:term[斯托克斯公式]{id="math.vector-calculus.stokes-theorem"}，

$$
\oint_{\partial D_\varepsilon}\vb F\cdot\dd\vb r=\iint_{D_\varepsilon}(\curl\vb F)\cdot\vb n\,\dd a .
$$

${\curl\vb F}$连续，在小圆盘上和圆心处的值相差很小。所以右边约是${(\curl\vb F)(\vb p)\cdot\vb n\cdot\pi\varepsilon^2}$。除以面积再取极限，就得到结论。
:::

取${\vb n=(0,0,1)}$，就回到[格林公式](lesson:math.vector-calculus.greens-theorem)里的说法：平面旋度是单位面积上的环量。

为什么有用：这给了旋度一个不靠坐标的说法。[散度与旋度](lesson:math.vector-calculus.curl-divergence#def-curl)里，用的是小十字的两根平均起来转多快，两根要沿着坐标轴摆。这里换成沿一个小圆圈的环量，圆圈可以朝任何方向摆。

摆成哪个方向，这个数最大？见第 7 题。

反过来也行。设$\vb G$连续，并且对每一小片曲面$S$都有

$$
\oint_{\partial S}\vb F\cdot\dd\vb r=\iint_S\vb G\cdot\dd\vb a .
$$

取小圆盘，除以面积，再让半径趋于零，就得到${\curl\vb F=\vb G}$。所以一个说整圈的式子，和一个说每一点的式子，是同一件事。物理里的:term[安培环路定理]{id="physics.electromagnetism.ampere-law"}（Ampère's circuital law）就是这样在两种形式之间转换的。

### 空间单连通区域上的保守场

::anchor{id="thm-simply-connected-space"}
空间里的:term[单连通区域]{id="math.vector-calculus.simply-connected-region"}（simply connected region）$D$上，$\vb F$有:term[连续]{id="math.vector-calculus.continuous"}的:term[偏导数]{id="math.vector-calculus.partial-derivative"}，并且${\curl\vb F=\vb 0}$处处成立，则$\vb F$是$D$上的:term[保守场]{id="math.vector-calculus.conservative-field"}（conservative field）。

读法：区域里没有卡得住橡皮筋的洞，偏导数又连续时，处处不打转的场就不看路。这正是[保守场与路径无关](lesson:math.vector-calculus.conservative-fields#thm-simply-connected)里留下没证的空间情形。

:::proof
**证明思路**：任取$D$里的一条:term[闭曲线]{id="math.vector-calculus.closed-curve"}$C$。$D$单连通，$C$能在$D$里连续地缩成一点。缩的过程中，$C$扫过一张以它自己为边界的曲面$S$，整个在$D$里。对$S$用:term[斯托克斯公式]{id="math.vector-calculus.stokes-theorem"}，

$$
\oint_C\vb F\cdot\dd\vb r=\iint_S\vb 0\cdot\dd\vb a=0 .
$$

每条闭曲线的:term[环量]{id="math.vector-calculus.circulation"}都是零，:term[曲线积分]{id="math.vector-calculus.line-integral"}就和路径无关，所以$\vb F$是保守场。

扫出的曲面可能自己相交，也可能不够光滑。把它修成:term[分片光滑]{id="math.vector-calculus.piecewise-smooth-surface"}的曲面，这一步这里不证。
:::

为什么要单连通：去掉$z$轴的空间不是单连通的。看那里的场

$$
\vb G=\frac{(-y,x,0)}{x^2+y^2} .
$$

它和[保守场与路径无关](lesson:math.vector-calculus.conservative-fields)例 2 的平面场一样，:term[旋度]{id="math.vector-calculus.curl"}处处为零，绕$z$轴一圈的环量却是$2\pi$，所以不是保守场。

去掉一个点的空间却是单连通的：绕着那一点的圈，可以从旁边滑过去，再缩成一点。:term[引力场]{id="physics.general-relativity.gravitational-field"}（gravitational field）在质点以外旋度为零，所以它在去掉质点的空间里是保守场。

### 边界相同的两张曲面

::anchor{id="thm-same-boundary"}
设两张有界的、:term[分片光滑]{id="math.vector-calculus.piecewise-smooth-surface"}的:term[有向曲面]{id="math.vector-calculus.oriented-surface"}$S_1$、$S_2$有同一条:term[分段光滑]{id="math.vector-calculus.piecewise-smooth"}的边界$C$，$C$对两张曲面都是:term[正向]{id="math.vector-calculus.positive-orientation"}。$\vb F$在含有$C$和两张曲面的区域上有:term[连续]{id="math.vector-calculus.continuous"}的:term[偏导数]{id="math.vector-calculus.partial-derivative"}，则$\iint_{S_1}(\curl\vb F)\cdot\dd\vb a=\iint_{S_2}(\curl\vb F)\cdot\dd\vb a$，两边都等于$\oint_C\vb F\cdot\dd\vb r$。

读法：:term[旋度]{id="math.vector-calculus.curl"}的:term[通量]{id="math.vector-calculus.flux"}只看边界。这就回答了开头的问题。网面绷平也好，兜得很深也好，铁丝圈不动、正面取在同一侧，旋度穿过它的通量就一样。这个通量，沿铁丝圈量一圈就知道。

为什么有用：直接算某张曲面上的通量很麻烦时，可以换一张边界相同、好算的（例 2）。

边界情况：这说的是旋度的通量，不是随便哪个场的通量。场$(0,0,z)$穿过$xy$平面上的单位圆盘，通量是$0$。换成罩在上面的半球面，边界一样，通量却是$\frac{2\pi}3$。什么样的场穿过两张曲面一样多，第 6 题接着看。

## 几何图像

![两幅斜视图，下面各有两行说明。左图是一个半球形的穹顶，表面画着经线和纬线，分成许多小块；边界是底下的圆，前半圈画实线，箭头向右，标着 ∂S；后半圈被穹顶挡住，画成虚线。穹顶顶上画着一个朝上的绿色箭头，标着 n。前面相邻的两小块涂成浅绿色，每一块四条边上各画一个小箭头，从外面看都是逆时针；两块共用的那条边画成橙色，左边一块在这条边上的箭头向上，右边一块的向下。下面写着：每一小块的环量 ≈ (∇×F)·nΔa；共用的边走两次、方向相反，只剩 ∂S。右图是同一个圆上的两张曲面：绿色的穹顶 S₁ 和浅蓝色的平底圆盘 S₂，两张曲面上各画一个朝上的法向量 n；圆的前半圈箭头向右，标着 C。下面写着：边界和走向相同的两张曲面，∇×F 穿过它们的通量相等。](stokes.svg)

左图是证明的道理。每一小块沿自己边界的:term[环量]{id="math.vector-calculus.circulation"}约是$(\curl\vb F)\cdot\vb n\,\Delta a$。相邻两块在共用的边上方向相反，加起来只剩曲面的边界$\partial S$。

右图是「边界相同的两张曲面」那条结论。穹顶和圆盘共用边界$C$，法向量都朝上，$C$对两张曲面都是:term[正向]{id="math.vector-calculus.positive-orientation"}。所以:term[旋度]{id="math.vector-calculus.curl"}穿过它们的:term[通量]{id="math.vector-calculus.flux"}一样。

## 例题

### 例 1　在半球面上验算

设${\vb F=(-y,\ x,\ xz)}$。$S$是上半球面${x^2+y^2+z^2=1}$（${z\ge0}$），法向量朝外。分别算$\oint_{\partial S}\vb F\cdot\dd\vb r$和$\iint_S(\curl\vb F)\cdot\dd\vb a$。

**为什么想到这么做**：边界是$xy$平面上的单位圆。法向量朝外，也就是朝上，所以:term[正向]{id="math.vector-calculus.positive-orientation"}是从上往下看逆时针。右边先求:term[旋度]{id="math.vector-calculus.curl"}，再在球面上积分，那里${\vb n=(x,y,z)}$。

**推导**：先算左边。边界上${z=0}$，场是$(-y,x,0)$。用${\vb r=(\cos t,\sin t,0)}$，得${\vb F\cdot\vb r'=\sin^2t+\cos^2t=1}$，所以左边是$2\pi$。

再算右边。${\curl\vb F=(0,\ -z,\ 2)}$，球面上${(\curl\vb F)\cdot\vb n=-yz+2z}$。$y$换成$-y$时，$-yz$变号，所以它在半球面上的积分是零。剩下的一项是

$$
\iint_S2z\,\dd a=2\int_0^{2\pi}\int_0^{\pi/2}\cos\theta\sin\theta\,\dd\theta\dd\varphi=2\pi .
$$

两边相等。半球面的面积是底下圆盘的两倍，旋度的:term[通量]{id="math.vector-calculus.flux"}却没有变大：穿过圆盘的也是${2\cdot\pi=2\pi}$。

### 例 2　换一张好算的曲面

设${\vb F=(-y+xz,\ x+yz,\ e^{xy})}$。$S$是抛物面${z=4-x^2-y^2}$在${z\ge0}$的部分，法向量朝上。求$\iint_S(\curl\vb F)\cdot\dd\vb a$。

**为什么想到这么做**：直接算，要对$e^{xy}$求:term[偏导数]{id="math.vector-calculus.partial-derivative"}，再在抛物面上积分，很麻烦。:term[斯托克斯公式]{id="math.vector-calculus.stokes-theorem"}说结果只看边界。所以换成$xy$平面上的圆盘${x^2+y^2\le4}$，法向量也朝上，边界是同一个圆。

**推导**：边界是$xy$平面上半径为$2$的圆，从上往下看逆时针，对抛物面和圆盘都是:term[正向]{id="math.vector-calculus.positive-orientation"}。圆盘上${\vb n=(0,0,1)}$，只用到:term[旋度]{id="math.vector-calculus.curl"}的$z$分量${Q_x-P_y=1-(-1)=2}$。圆盘的面积是$4\pi$，所以结果是${2\cdot4\pi=8\pi}$。

用边界验算。边界上${z=0}$，${\vb F\cdot\dd\vb r=-y\,\dd x+x\,\dd y}$。沿逆时针的圆一圈，它的积分是围住面积的两倍，也是$8\pi$。

这块抛物面的面积约是$36.2$，将近圆盘$4\pi$的三倍。就像兜得很深的网，面积大了许多，旋度穿过它的:term[通量]{id="math.vector-calculus.flux"}却和绷平时一样。

## 常见误区

- 「:term[斯托克斯公式]{id="math.vector-calculus.stokes-theorem"}里的曲面和走向都可以随便取。」曲面可以换成边界相同的另一张，但法向量和边界的走向要配套。配反了，两边差一个负号。
- 「:term[闭曲面]{id="math.vector-calculus.closed-surface"}上，:term[旋度]{id="math.vector-calculus.curl"}的:term[通量]{id="math.vector-calculus.flux"}要一块一块地算。」只要场在闭曲面附近满足公式的条件，它就是零。沿一条:term[闭曲线]{id="math.vector-calculus.closed-curve"}把闭曲面切成两张，法向量都朝外。两张曲面的边界走向相反，两个:term[环量]{id="math.vector-calculus.circulation"}正好抵消。
- 「区域里${\curl\vb F=\vb 0}$，沿区域里每一条闭曲线的环量就都是零。」在:term[单连通区域]{id="math.vector-calculus.simply-connected-region"}上可以这样断定，别的区域不一定。去掉$z$轴的空间里，绕$z$轴的圈就是反例。
- 「三维的旋度只是三个平面旋度拼起来，没有几何意义。」它和坐标轴怎样摆没有关系。随便取一个单位向量$\vb n$，$(\curl\vb F)\cdot\vb n$都是垂直于$\vb n$的平面上单位面积的环量。
