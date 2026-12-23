---
id: math.vector-calculus.greens-theorem
title: |
  格林公式
goal: |
  会用格林公式把平面闭曲线上的积分化成二重积分，并用它求面积。
prerequisites: [math.vector-calculus.conservative-fields, math.vector-calculus.polar-double-integrals]
minutes: 37
summary: |
  沿边界的环量等于区域里旋度之和，向外的通量等于散度之和。
status: reviewed
---

## 这一节要回答的问题

量田地有一种测亩仪。拿着它绕田边走一圈，回到出发的地方，屏幕上就报出这块田有多少亩。田的形状可以弯弯曲曲，人也不必走进田里一步。

仪器只知道这一路经过了哪些位置。它凭什么算得出田里面有多大？边界上走一圈得到的数，怎么能说出里面的事？

## 讲解

### 边界的正向

绕田逆时针走一圈，田总在左手边。顺时针走，田总在右手边。要是田中间有一口塘，塘边也是田的边界，那里又该往哪边走？先把走向定下来。

::anchor{id="def-positive-orientation"}
除了起点和终点重合，自己不相交的:term[闭曲线]{id="math.vector-calculus.closed-curve"}（closed curve）叫作:term[简单闭曲线]{id="math.vector-calculus.simple-closed-curve"}（simple closed curve），例如圆、三角形的边界。设区域$D$的边界由有限条:term[分段光滑]{id="math.vector-calculus.piecewise-smooth"}（piecewise smooth）的简单闭曲线组成，规定边界的:term[正向]{id="math.vector-calculus.positive-orientation"}（positive orientation）是：沿着边界走，$D$总在左手边。这样的有向边界记作$\partial D$。外边界逆时针，洞的边界顺时针。

读法：绕着田的外边走，要逆时针。绕着塘边走，要顺时针，这时田在左手边，塘在右手边。

为什么这样定义：下面要把区域切成小块，每一小块都按同一个规矩绕自己的边界走。这样，相邻两块共用的边才会一来一回，互相抵消。「区域在左手边」对外边界和洞的边界是同一个规矩。

边界情况：「8」字形的曲线中间有一个交叉点，不是简单闭曲线。有洞的区域只记「逆时针」，就会把洞的边界走反。

### 格林公式

::anchor{id="thm-green"}
**:term[格林公式]{id="math.vector-calculus.greens-theorem"}（Green's theorem）**　设$D$是平面上的有界区域，边界$\partial D$由有限条:term[分段光滑]{id="math.vector-calculus.piecewise-smooth"}的:term[简单闭曲线]{id="math.vector-calculus.simple-closed-curve"}组成，取:term[正向]{id="math.vector-calculus.positive-orientation"}。$P$、$Q$在$D$和它的边界上有:term[连续]{id="math.vector-calculus.continuous"}（continuous）的:term[偏导数]{id="math.vector-calculus.partial-derivative"}（partial derivative），则${\oint_{\partial D}P\,\dd x+Q\,\dd y=\iint_D\bigl(Q_x-P_y\bigr)\dd A}$。边界有好几条时，左边是各条上的积分之和。

读法：把$(P,Q)$看成水的流速。左边是沿边界的:term[环量]{id="math.vector-calculus.circulation"}（circulation），右边把区域里各处的:term[旋度]{id="math.vector-calculus.curl"}（curl）加起来。两边总相等。

:::proof
**证明思路**：先看夹在上下两条曲线之间的区域

$$
D=\{(x,y):a\le x\le b,\ g_1(x)\le y\le g_2(x)\} .
$$

由牛顿-莱布尼茨公式（Newton–Leibniz formula），先对$y$积分，

$$
\iint_DP_y\,\dd A=\int_a^b\bigl[P(x,g_2(x))-P(x,g_1(x))\bigr]\dd x .
$$

再算$\oint P\,\dd x$。沿正向走，下边界从左往右，上边界从右往左。竖边上${\dd x=0}$，没有贡献。所以

$$
\oint_{\partial D}P\,\dd x=\int_a^bP(x,g_1(x))\,\dd x-\int_a^bP(x,g_2(x))\,\dd x=-\iint_DP_y\,\dd A .
$$

区域也能写成夹在左右两条曲线之间时，同理有${\oint_{\partial D}Q\,\dd y=\iint_DQ_x\,\dd A}$。两式相加，就是要证的式子。矩形的情形，第 5 题一步步地证。

一般的区域，切成有限块这样的区域。切口上的边走了两次，方向相反，:term[曲线积分]{id="math.vector-calculus.line-integral"}（line integral）抵消，只剩$D$的边界。边界太曲折、切不成有限块的区域，还要另外证，这里不证。
:::

为什么是这个式子：$Q_x-P_y$是平面旋度（scalar curl），量的是当地的小块水转得多快。把$D$切成小方块，每个小方块的环量约是$(Q_x-P_y)\Delta A$。相邻两块共用的边走了两次，方向相反。加起来，只剩$D$的边界。

所以边界上的环量，就是区域里各处的旋度之和。反过来看，平面旋度是单位面积上的环量，确切的说法见第 7 题。

边界情况：$P$、$Q$在$D$里某一点没有定义，公式就可能不成立。例如[保守场与路径无关](lesson:math.vector-calculus.conservative-fields)例 2 的场$\frac{(-y,x)}{x^2+y^2}$，在原点以外旋度为零，沿单位圆的环量却是$2\pi$。单位圆围住了原点，场在那里没有定义，格林公式用不上。

### 通量形式

:term[环量]{id="math.vector-calculus.circulation"}看的是水顺不顺着边界流。换一个问题：每秒有多少水穿过边界流出去？

::anchor{id="thm-green-flux"}
**通量形式**　设$D$、$P$、$Q$满足:term[格林公式]{id="math.vector-calculus.greens-theorem"}的条件，则${\oint_{\partial D}\bigl(P\,\dd y-Q\,\dd x\bigr)=\iint_D\bigl(P_x+Q_y\bigr)\dd A}$。记${\vb F=(P,Q)}$，左边就是$\oint_{\partial D}\vb F\cdot\vb n\,\dd s$，$\vb n$是指向区域外面的单位法向量（unit normal vector）。它叫作$\vb F$穿过$\partial D$往外的:term[通量]{id="math.vector-calculus.flux"}（flux）。

读法：$P_x+Q_y$是:term[散度]{id="math.vector-calculus.divergence"}（divergence），是当地往外冒的强度。把$\vb F$看成平面上水的流速，左边是每秒净流出边界的水，右边是区域里各处冒出的水之和。区域里散度处处为零时，流进多少就流出多少。

:::proof
**证明**：对$(-Q,P)$用格林公式，得

$$
\oint_{\partial D}-Q\,\dd x+P\,\dd y=\iint_D\bigl(P_x-(-Q_y)\bigr)\dd A .
$$

这就是上面的式子。

再看左边为什么是$\oint\vb F\cdot\vb n\,\dd s$。沿:term[正向]{id="math.vector-calculus.positive-orientation"}走，:term[单位切向量]{id="math.vector-calculus.unit-tangent-vector"}（unit tangent vector）是${\vb T=\frac{(\dd x,\dd y)}{\dd s}}$。区域在左手边，所以把$\vb T$顺时针转$90°$，就得到朝外的${\vb n=\frac{(\dd y,-\dd x)}{\dd s}}$。于是${\vb F\cdot\vb n\,\dd s=P\,\dd y-Q\,\dd x}$。
:::

这个形式还有一个用处。一元的:term[分部积分]{id="math.calculus.integration-by-parts"}（integration by parts）把导数从一个因子挪到另一个因子上。平面上要这样做，靠的就是它。

设$f$、$g_1$、$g_2$在区域和边界上有:term[连续]{id="math.vector-calculus.continuous"}的:term[偏导数]{id="math.vector-calculus.partial-derivative"}。再设$f$在边界上处处是$0$。取${P=fg_1}$、${Q=fg_2}$，左边就是零。右边按乘积的求导法则展开，得

$$
\iint_D(f_xg_1+f_yg_2)\,\dd A=-\iint_Df\bigl((g_1)_x+(g_2)_y\bigr)\dd A .
$$

导数从$f$身上挪到了$g_1$、$g_2$身上，代价是多一个负号。

### 用边界算面积

在:term[格林公式]{id="math.vector-calculus.greens-theorem"}里取${P=0}$、${Q=x}$。这时${Q_x-P_y=1}$，右边就是$D$的面积。把$(P,Q)$取成$(-y,0)$或者$\frac12(-y,x)$，右边也是面积。所以

$$
D\text{的面积}=\oint_{\partial D}x\,\dd y=-\oint_{\partial D}y\,\dd x=\frac12\oint_{\partial D}(x\,\dd y-y\,\dd x) .
$$

开头的测亩仪，用这样的式子就能算。让$x$轴朝东，$y$轴朝北，逆时针绕田走一圈。每走一小步，拿当时的$x$乘上往北走了多少，往南走算负的。一步步加起来，走完一圈，得到的就是面积。

为什么加得出面积？设田在$y$轴的东边，形状像一个圆。沿东边的田界往北走，加进去的是从$y$轴到脚下的一条条窄条，$y$轴和田之间的空地也算进去了。沿西边的田界往南走，正好把空地减掉，剩下的就是田。

真的仪器每隔一小会儿才记一次位置，把走过的路当成一条折线。只凭这些点够不够，见第 8 题。

边界情况：顺时针走，三个式子都给出面积的相反数。$\oint x\,\dd x$和$\oint y\,\dd y$量不出面积，它们总是零。$(x,0)$、$(0,y)$都是:term[梯度场]{id="math.vector-calculus.gradient-field"}（gradient field），沿:term[闭曲线]{id="math.vector-calculus.closed-curve"}的:term[曲线积分]{id="math.vector-calculus.line-integral"}为零。

### 平面上的保守场判别法

这里补上[保守场与路径无关](lesson:math.vector-calculus.conservative-fields#thm-simply-connected)里留下的证明。设$D$是平面上的:term[单连通区域]{id="math.vector-calculus.simply-connected-region"}（simply connected region）。${\vb F=(P,Q)}$在$D$上有:term[连续]{id="math.vector-calculus.continuous"}的:term[偏导数]{id="math.vector-calculus.partial-derivative"}，并且处处${Q_x=P_y}$。要证$\vb F$是$D$上的:term[保守场]{id="math.vector-calculus.conservative-field"}（conservative field）。

:::proof
**证明思路**：先取$D$里一条:term[分段光滑]{id="math.vector-calculus.piecewise-smooth"}的:term[简单闭曲线]{id="math.vector-calculus.simple-closed-curve"}$C$，它围住的区域记作$S$。$D$没有洞，所以$S$整个在$D$里。对$S$用:term[格林公式]{id="math.vector-calculus.greens-theorem"}，

$$
\oint_C\vb F\cdot\dd\vb r=\pm\iint_S(Q_x-P_y)\,\dd A=0 .
$$

正负号看$C$的方向，结果都是零。

自己相交有限次的:term[闭曲线]{id="math.vector-calculus.closed-curve"}，可以在交点处拆成有限条简单闭曲线，:term[环量]{id="math.vector-calculus.circulation"}也是零。别的闭曲线可以用折线去逼近，这一步这里不证。

所以沿$D$里每一条分段光滑的闭曲线，环量都是零，$\vb F$是保守场。
:::

读法：区域里每一小块都不转，又没有洞，那么绕哪一圈，环量都是零。

单连通用在「$S$整个在$D$里」这一步。$D$有洞时，$C$可能绕着洞，洞里的点不属于$D$，格林公式就用不上。

## 几何图像

![两幅图并排。左图是一个中间挖了一个圆洞的区域 D，涂成浅蓝色；外边界画着逆时针的箭头，洞的边界画着顺时针的箭头，下面写着「外边界逆时针，洞的边界顺时针：沿边界走，D 总在左手边」。右图是一块区域被切成小方块，其中相邻的两块各画了一圈逆时针的箭头，它们共用的那条边上，两个箭头方向相反，这条边用橙色标出，下面写着「内部的边走两次，方向相反，抵消，只剩外面的边界」。](green.svg)

左图是边界的:term[正向]{id="math.vector-calculus.positive-orientation"}：洞的边界要顺时针走。

右图说的是:term[格林公式]{id="math.vector-calculus.greens-theorem"}为什么成立。每个小方块的:term[环量]{id="math.vector-calculus.circulation"}约是:term[旋度]{id="math.vector-calculus.curl"}乘面积。把它们加起来，内部的边都抵消，只剩外面的边界。

## 例题

### 例 1　验算格林公式，再算椭圆的面积

先对${\vb F=(-y,x)}$和单位圆盘验算:term[格林公式]{id="math.vector-calculus.greens-theorem"}。再求椭圆${\frac{x^2}{a^2}+\frac{y^2}{b^2}\le1}$的面积（${a>0}$，${b>0}$）。

**为什么想到这么做**：$(-y,x)$沿单位圆的:term[环量]{id="math.vector-calculus.circulation"}在[曲线积分](lesson:math.vector-calculus.line-integrals)里算过，是$2\pi$。椭圆的边界用${x=a\cos t}$、${y=b\sin t}$逆时针走一圈，代进$\frac12\oint(x\,\dd y-y\,\dd x)$。

**推导**：先验算。${Q_x-P_y=1-(-1)=2}$，单位圆盘的面积是$\pi$，所以右边是${\iint_D2\,\dd A=2\pi}$，和环量一致。

再算椭圆。在边界上，

$$
x\,\dd y-y\,\dd x=(a\cos t\cdot b\cos t+b\sin t\cdot a\sin t)\,\dd t=ab\,\dd t .
$$

面积是${\frac12\int_0^{2\pi}ab\,\dd t=\pi ab}$。${a=b}$时，它就是圆的面积$\pi a^2$。

一块半轴（semi-axis）为 50 米和 30 米的椭圆形田，面积是${1500\pi\approx4712}$平方米。1 亩约是 667 平方米，所以它有 7 亩多。算的时候，只用到了边界上的点。

### 例 2　把曲线积分化成二重积分

求$\oint_C(x^2-y^3)\,\dd x+(x^3+y^2)\,\dd y$，$C$是单位圆，逆时针。

**为什么想到这么做**：直接代参数，要积$\sin^4t$、$\cos^4t$，麻烦。${Q_x-P_y=3x^2+3y^2}$只和到原点的距离有关。化成:term[二重积分]{id="math.vector-calculus.double-integral"}（double integral）以后，换极坐标（polar coordinates）就很简单。

**推导**：由:term[格林公式]{id="math.vector-calculus.greens-theorem"}，积分等于

$$
\iint_D(3x^2+3y^2)\,\dd A=\int_0^{2\pi}\int_0^13r^2\cdot r\,\dd r\dd\theta=2\pi\cdot\frac34=\frac{3\pi}2 .
$$

被积式里的$x^2\,\dd x$、$y^2\,\dd y$对结果没有贡献。$(x^2,y^2)$是:term[梯度场]{id="math.vector-calculus.gradient-field"}，沿:term[闭曲线]{id="math.vector-calculus.closed-curve"}的积分为零。

把结果除以圆盘的面积$\pi$，得$1.5$，这是圆盘里:term[旋度]{id="math.vector-calculus.curl"}的平均值。旋度在圆心是$0$，到边上是$3$。沿边走的这一圈，把里面的快慢都算进去了。

## 常见误区

- 「有洞的区域，每条边界都逆时针走。」:term[正向]{id="math.vector-calculus.positive-orientation"}是让区域在左手边。所以外边界逆时针，洞的边界顺时针。
- 「场在区域里有一个点没定义，:term[格林公式]{id="math.vector-calculus.greens-theorem"}照样能用。」$\frac{(-y,x)}{x^2+y^2}$和单位圆盘就是反例。等式左边是$2\pi$，右边按原点以外的:term[旋度]{id="math.vector-calculus.curl"}算是$0$。
- 「通量形式是$\oint(Q\,\dd x-P\,\dd y)$。」符号反了。朝外的法向量是:term[单位切向量]{id="math.vector-calculus.unit-tangent-vector"}顺时针转$90°$，所以${\vb F\cdot\vb n\,\dd s=P\,\dd y-Q\,\dd x}$。
- 「沿正向走，$\oint x\,\dd y$和$\oint y\,\dd x$都等于面积。」$\oint_{\partial D}y\,\dd x$等于面积的相反数。前面要添一个负号，才是面积。
