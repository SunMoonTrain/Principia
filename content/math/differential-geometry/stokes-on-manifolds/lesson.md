---
id: math.differential-geometry.stokes-on-manifolds
title: |
  带边流形与斯托克斯定理
goal: |
  会给带边流形的边界定向，并用一般的斯托克斯定理统一格林公式、斯托克斯公式和高斯公式。
prerequisites: [math.differential-geometry.exterior-derivative, math.differential-geometry.integration-on-manifolds, math.vector-calculus.divergence-theorem]
minutes: 136
summary: |
  定向带边流形上，紧支集形式的外微分积分，等于它沿边界的积分。
status: reviewed
---

## 这一节要回答的问题

1854 年，瑞士的安斯勒（Jakob Amsler）造出一件量面积的工具，叫求积仪（planimeter）。它的一头固定在桌上，中间有一个铰链，另一头是一枚针。

拿针尖沿地图上湖的岸线描一圈，读出杆上一个小轮滚过多长。乘上一个常数，就是图上湖面的面积。

针从来没有进过湖中间。它怎么知道里面有多大？

## 讲解

### 沿着边走一圈

单变量微积分里有${\int_a^bf'(x)\,\dd x=f(b)-f(a)}$。左边在整段上加，右边只看两头。

后来又有四条，样子都差不多：

- [曲线积分基本定理](lesson:math.vector-calculus.conservative-fields#thm-fundamental)（fundamental theorem for line integrals）；
- [格林公式](lesson:math.vector-calculus.greens-theorem#thm-green)（Green's theorem）；
- [斯托克斯公式](lesson:math.vector-calculus.stokes-theorem#thm-stokes)（Stokes' theorem）；
- [散度定理](lesson:math.vector-calculus.divergence-theorem#thm-divergence)（divergence theorem），也叫高斯公式。

一边先求导，在里面积分。另一边不求导，只在边上积分。

道理也是同一个。[外微分](lesson:math.differential-geometry.exterior-derivative)那一节的开头，比过走小方格的两种走法。先往右再往上，和先往上再往右，1 形式$\omega$累积的数差多少？差的就是$\dd\omega$喂进两条边报的数。

把第二种走法倒过来，接在第一种后面，就绕小方格走了一圈。所以$\omega$绕一格累积的数，近似等于$\dd\omega$在这一格上报的数。

把一大片切成许多小格，每一格都绕自己的边走一圈。相邻两格共用的边走了两次，方向相反，抵消。剩下的只有最外面的边。

要写成一条管住所有维数的定理，先得说清两件事。什么叫有边的流形？边上的正负怎样取？

### 半空间的坐标卡

:term[光滑流形]{id="math.differential-geometry.smooth-manifold"}（smooth manifold）的每一点附近，都像$\R^n$的一块。闭圆盘边上的点不是这样，再往外一步就没有了。它附近像半个平面。

::anchor{id="def-half-space"}
设$n$是正整数。${\mathbb H^n=\{x\in\R^n:x^n\ge0\}}$叫作半空间（half-space），这里$x^n$是第$n$个坐标，$\mathbb H^n$取$\R^n$的子空间拓扑（subspace topology）。设$V$是$\mathbb H^n$的开集，${f:V\to\R^m}$。如果对每个${a\in V}$，都有$\R^n$的开集$W$含$a$，$W$上有各阶偏导数（partial derivative）都连续的映射$\tilde f$，它在${W\cap V}$上等于$f$，就说$f$光滑（smooth）。

读法：在平的那一面上，能再往外光滑地延一点点，就算光滑。半直线$\{x^1\le0\}$的开集上，光滑也这样规定。

延法不止一种，偏导数却是定死的。$\tilde f$的偏导数都连续，它们在平面${x^n=0}$上的值，等于从里面趋近时的极限。里面的值就是$f$自己的偏导数。所以在平面上，$f$也有确定的各阶偏导数。

反例：$\mathbb H^1$上的$\sqrt x$连续，却不光滑。往$0$走时，它的导数没有界。

::anchor{id="def-manifold-with-boundary"}
设$M$是豪斯多夫（Hausdorff）的、:term[第二可数]{id="math.differential-geometry.second-countable"}（second countable）的拓扑空间，$n$是正整数。取$M$的一族:term[坐标卡]{id="math.differential-geometry.chart"}（coordinate chart）$(U,\varphi)$，$U$是$M$的开集，$\varphi$是从$U$到$\R^n$的开集、或者到$\mathbb H^n$的开集的同胚（homeomorphism），${n=1}$时也允许取值于半直线$\{x^1\le0\}$的开集。如果这些$U$合起来是$M$，任意两张卡之间的换算来回都光滑，就说$M$连同这族卡是$n$维:term[带边流形]{id="math.differential-geometry.manifold-with-boundary"}（manifold with boundary）。两族卡合起来仍满足这些条件时，算作同一个带边流形。

读法：每一点附近，或者像整个空间的一块，或者像半个空间的一块。

为什么只添半空间这一种形状：贴着边有${n-1}$个方向可以来回走，只有一个方向出不去。

边界情况：「带边」是说允许有边，不是说一定有。光滑流形也是带边流形，它一张半空间的卡都没有用。

### 哪些点在边上

::anchor{id="def-manifold-boundary"}
设$M$是$n$维:term[带边流形]{id="math.differential-geometry.manifold-with-boundary"}，${p\in M}$。如果有一张取值于半空间（${n=1}$时是半直线）的:term[坐标卡]{id="math.differential-geometry.chart"}，使$p$的坐标满足${x^n=0}$，就说$p$是$M$的边界点（boundary point），否则说$p$是$M$的内部点（interior point）。边界点的全体叫作$M$的:term[边界]{id="math.differential-geometry.manifold-boundary"}（boundary），记作$\partial M$。${\partial M=\varnothing}$时，说$M$没有边。

读法：把流形平摊到半空间里，正好压在那块平面上的点，就在边上。

同一个点，会不会在这张卡里在边上，换一张卡却到了里面？

::anchor{id="thm-boundary-invariant"}
**定理（边界点不会混）**　设$p$是$n$维带边流形$M$的边界点。则每一张含$p$的坐标卡都取值于半空间（${n=1}$时是半直线），并且$p$的坐标都满足${x^n=0}$。

:::proof
**证明**：假如不是这样。那么有一张卡$\psi$，它的值域含有以$\psi(p)$为中心的整个小球$B$。再取一张卡$\varphi$，$p$在其中满足${x^n=0}$。把$B$取小一些，使$\varphi$在$\psi^{-1}(B)$上都有定义。

在$B$上看换算$\varphi\circ\psi^{-1}$的最后一个分量$h$。$h$光滑，处处${h\ge0}$，在球心处${h=0}$。所以球心是$h$的最小值点，$h$的偏导数在那里全是零。卡取值于半直线$\{x^1\le0\}$时，把最小换成最大，结论相同。

于是换算的雅可比矩阵（Jacobian matrix）在球心处有一行全是零，行列式是零。

可是换算来回都光滑。照光滑的定义，$\psi\circ\varphi^{-1}$在$\varphi(p)$附近，可以往半空间（或半直线）外面光滑地延一点。先作$\varphi\circ\psi^{-1}$，再作延拓后的映射，在球心附近是恒等映射。

由链式法则，两个雅可比矩阵相乘是单位矩阵，行列式不能是零。矛盾。
:::

读法：一点在不在边上，是流形自己的事，和拿哪张卡去看无关。

证明用到换算来回都光滑。只要求换算连续时也对，那要靠区域不变性（invariance of domain），这是定理，这里不证。

例如，线段$[a,b]$的边界是两个端点。去掉上下底的圆柱面，边界是两个圆周。莫比乌斯带（Möbius strip）的边界却只有一条闭曲线：沿着边走，绕两圈才回到出发的地方。

### 怎样认出带边流形

常见的带边流形，是从一个没有边的流形里划出来的一块。

::anchor{id="def-domain-with-boundary"}
设$N$是$n$维:term[光滑流形]{id="math.differential-geometry.smooth-manifold"}，$D$是$N$的闭集（closed set）。如果对每个${p\in D}$，都有$N$的一张含$p$的:term[坐标卡]{id="math.differential-geometry.chart"}，定义域是$U$，使$D\cap U$是整个$U$，或者恰好是$U$中满足${x^n\ge0}$的点，就说$D$是$N$里的带边区域（domain with smooth boundary）。把这些卡限制到$D$上，$D$就成了$n$维:term[带边流形]{id="math.differential-geometry.manifold-with-boundary"}。

读法：边上每一点附近，都找得到一张卡把边拉直成平面，$D$整个在平面的一侧。

::anchor{id="thm-level-domain"}
**定理（函数不小于零的部分）**　设$f$是$n$维光滑流形$N$上的光滑函数。若在$f$等于零的每一点，$\dd f$都不为零，则${D=\{p\in N:f(p)\ge0\}}$是$N$里的带边区域，它的:term[边界]{id="math.differential-geometry.manifold-boundary"}是${\{p\in N:f(p)=0\}}$。

:::proof
**证明**：$f$连续，所以$D$是闭集。${f(p)>0}$时，$p$附近处处${f>0}$，取一张小卡就行。

设${f(p)=0}$，任取含$p$的一张卡。$\dd f$在$p$处不为零，所以$f$对某个坐标的偏导数不为零。调换坐标的次序，设它是$x^n$。

由[光滑的反函数定理](lesson:math.differential-geometry.manifolds#thm-smooth-inverse)（inverse function theorem），${x^1,\dots,x^{n-1},f}$在$p$附近也是坐标。在这张卡里，$D$恰好是最后一个坐标不小于零的点，$p$的最后一个坐标是零。
:::

例如闭球由${1-\lvert x\rvert^2\ge0}$划出，边界是球面。上半球面是球面里${z\ge0}$的部分，边界是赤道。

[拓扑里的边界](lesson:math.topology.closure-interior#def-boundary)也写作$\partial$，却是另一回事。它要看外面的空间：一点的附近，既有集合里的点，又有集合外的点。

带边区域$D$在$N$里的拓扑边界，恰好是$\partial D$，看那张拉直的卡就知道。放进维数更高的空间，两者就分开了。闭圆盘放进$\R^3$，拓扑边界是整个圆盘，流形的边界仍是那一圈圆周。

[闭包、内部与边界](lesson:math.topology.closure-interior)第 8 题说，斯托克斯公式里的边界「只看自己」。流形的边界就是它的正式说法，定义里只用到$M$自己的坐标卡。

边界情况：照空间的坐标，立方体不是带边区域。半空间的平面上，有两个方向可以来回走。棱上的点附近，只有沿着棱的一个方向可以，所以没有光滑的换算能把它拉直。

这一节的主要定理，对这种分片光滑的边也成立。这是定理，这里不证。

### 边界自己也是流形

::anchor{id="thm-boundary-manifold"}
**定理（边界低一维，自己没有边）**　设$M$是$n$维:term[带边流形]{id="math.differential-geometry.manifold-with-boundary"}，$\partial M$不是空集，取子空间拓扑。(1) ${n\ge2}$时，在每张取值于$\mathbb H^n$的:term[坐标卡]{id="math.differential-geometry.chart"}里，用${x^1,\dots,x^{n-1}}$作边界点的坐标，$\partial M$就成为${n-1}$维:term[光滑流形]{id="math.differential-geometry.smooth-manifold"}，它没有边。(2) ${n=1}$时，每个边界点附近没有别的边界点，$M$紧致（compact）时边界点只有有限个。(3) $\partial M$是$M$的闭集，$M\setminus\partial M$是$n$维光滑流形。

:::proof
**证明**：(1) 边界点不会混，所以在一张取值于$\mathbb H^n$的卡里，边界点恰好是值域中${x^n=0}$的点。去掉最后一个坐标，它们是$\R^{n-1}$的开集。

设$\tau$是两张这样的卡之间的换算。它把${x^n=0}$的点送到${x^n=0}$的点。在$\tau$里令${x^n=0}$，再去掉最后一个分量，就是边界上的换算，它光滑。

豪斯多夫、:term[第二可数]{id="math.differential-geometry.second-countable"}，都传给子空间。每张卡的值域都是整个$\R^{n-1}$里的开集，没有用到半空间，所以$\partial M$没有边。

(2) 半直线上满足${x^1=0}$的点只有一个，所以每张卡里至多有一个边界点。$M$紧致时，有限张卡就盖住$M$。

(3) 内部点在卡里周围有整个小球，球里都是内部点。所以$M\setminus\partial M$是开集，把卡限制上去，就盖住了它。
:::

读法：边界上只有贴着边的方向，走不到尽头。球面是闭球的边界，它自己没有边。

### 切向量、形式和积分

[切向量](lesson:math.differential-geometry.tangent-spaces#def-tangent-vector)是曲线的速度，曲线过$p$时两头都要走得出去。在边上，这样的曲线过$p$时，速度只能沿着边（${n=1}$时只能是零），得不到朝里、朝外的箭。所以要另外规定。

::anchor{id="def-boundary-tangent"}
设$p$是$n$维:term[带边流形]{id="math.differential-geometry.manifold-with-boundary"}$M$的:term[边界]{id="math.differential-geometry.manifold-boundary"}点，取含$p$的一张:term[坐标卡]{id="math.differential-geometry.chart"}。对任意$n$个实数$v^1,\dots,v^n$，规则${f\mapsto\sum_iv^i\,\partial_if(p)}$叫作$M$在$p$处的:term[切向量]{id="math.differential-geometry.tangent-vector"}（tangent vector），记作${\sum_iv^i\partial_i}$。它们组成$n$维的:term[切空间]{id="math.differential-geometry.tangent-space"}（tangent space）$T_pM$。在取值于$\mathbb H^n$的卡里，${v^n<0}$时说这支箭朝外（outward-pointing），${v^n>0}$时说它朝里（inward-pointing），${v^n=0}$时说它切于边界，卡取值于半直线$\{x^1\le0\}$时朝外、朝里对调。

读法：朝外的箭，指着再走一步就出去的那一边。

换一张卡，朝外的仍然朝外。边界在两张卡里都是最后一个坐标为零的地方。两张卡都取值于$\mathbb H^n$时，新旧$v^n$只差一个正的因子。${n\ge2}$的证明见第 5 题。

${n=1}$时道理一样，两张卡都取值于左半直线，因子也是正的。右半直线和左半直线互换，因子是负的，朝外、朝里的规定也对调，结果不变。

:term[微分形式]{id="math.differential-geometry.differential-form"}（differential form）、:term[外积]{id="math.differential-geometry.wedge-product"}（wedge product）、:term[拉回]{id="math.differential-geometry.pullback"}（pullback）和:term[外微分]{id="math.differential-geometry.exterior-derivative"}（exterior derivative），都照原来那样用坐标来写，只要求系数光滑到边界为止。

:term[光滑映射]{id="math.differential-geometry.smooth-map"}（smooth map）也照[原来的定义](lesson:math.differential-geometry.manifolds#def-smooth-map)，两边的流形都可以带边。:term[坐标式]{id="math.differential-geometry.coordinate-representation"}（coordinate representation）光滑，照半空间那里的意思。

以前证过的等式，在内部点处都成立。每个边界点的旁边都有内部点，等式两边又连续，所以在边界点处也成立。

把形式限制到边界上，就是沿${j:\partial M\to M}$拉回，$j$把每点送到自己。先限制再求外微分，和先求外微分再限制，结果相同。在卡里把系数往外延一点，[外微分和拉回可以交换](lesson:math.differential-geometry.exterior-derivative#thm-d-pullback)的定理就用得上。

[定向与流形上的积分](lesson:math.differential-geometry.integration-on-manifolds)说的都是没有边的流形。带边以后，还成立吗？

::anchor{id="thm-integral-with-boundary"}
**定理（带边时积分照样算）**　设$M$是$n$维带边流形，:term[定向]{id="math.differential-geometry.manifold-orientation"}（orientation）、:term[支集]{id="math.differential-geometry.support"}（support）和:term[单位分解]{id="math.differential-geometry.partition-of-unity"}（partition of unity）的定义，都照原来的字句用到它上面。(1) $M$的非空紧致集$K$包含于有限个开集的并时，$K$上有从属于这些开集的单位分解。(2) $M$取了定向，$n$形式$\omega$有紧支集（compact support）时，$\int_M\omega$照[原来的式子](lesson:math.differential-geometry.integration-on-manifolds#def-form-integral)规定，和坐标卡、单位分解的取法无关。(3) $\partial M$在$M$里是[薄的](lesson:math.differential-geometry.integration-on-manifolds#thm-thin-set)，挖掉它不影响积分。

:::proof
**证明思路**：(1) 边界点处的鼓包函数，先在$\R^n$里作一个，再只留半空间里的一半。闭的半个球仍然紧致，别的步骤一字不改。

(2) 要紧的是换坐标卡。$M\setminus\partial M$没有边，换元公式照用。先在其中的一块紧致区域上换元，再让区域扩大。

漏掉的是贴着边界的一薄层。系数有界，薄层的体积要多小有多小，在两张卡里都是这样，所以极限相同。

(3) 边界在卡里落在平面${x^n=0}$上。平面上有界的一块，用边长为$\varepsilon$的小方块盖住，体积之和不超过$\varepsilon$的常数倍。
:::

读法：边界没有厚度，多了它，积分不多也不少。

${n=1}$要单独说一句。以前把一张卡改成合乎定向，办法是给第一个坐标变号。${n\ge2}$时，这不碰$x^n$，半空间还是半空间。${n=1}$时，第一个坐标就是$x^n$，右半直线翻成了左半直线。

带边流形的定义多放一种半直线，就为了这个。例如线段$[a,b]$照$x$增加的方向取定向。左端附近用$x-a$，它不小于零。右端附近用$x-b$，它不大于零。

以前，1 形式沿曲线的[积分](lesson:math.differential-geometry.integration-on-manifolds#def-integral-along-curve)要单列，因为闭区间有端点。现在$[a,b]$是带边流形了，${\gamma:[a,b]\to N}$光滑时，这个积分就是$\int_{[a,b]}\gamma^*\omega$。

### 给边界定向

要在边上积分，边也得有:term[定向]{id="math.differential-geometry.manifold-orientation"}。老规矩有三条。格林公式让区域在左手边。散度定理取外法向（outward normal）。

斯托克斯公式要人头朝法向量，沿着边走，让曲面在左手边。能不能合成一条？

::anchor{id="def-positive-basis"}
设$M$是$n$维定向的:term[带边流形]{id="math.differential-geometry.manifold-with-boundary"}，$v_1,\dots,v_n$是$M$在$p$处的:term[切空间]{id="math.differential-geometry.tangent-space"}的一组基（basis）。在含$p$的一张合乎定向的:term[坐标卡]{id="math.differential-geometry.chart"}里，以它们的分量为各列作行列式。行列式为正时，说这组基合乎定向，为负时说它不合乎定向。

读法：定向就是在每一点挑定，哪种次序的基算正。换一张合乎定向的卡，行列式只多乘一个正数，正负不变。

::anchor{id="def-boundary-orientation"}
设$M$是$n$维定向的带边流形，$p$是$M$的:term[边界]{id="math.differential-geometry.manifold-boundary"}点，$N$是$p$处一支朝外的:term[切向量]{id="math.differential-geometry.tangent-vector"}。${n\ge2}$时，规定$\partial M$在$p$处的一组基${v_1,\dots,v_{n-1}}$算正，当且仅当${N,v_1,\dots,v_{n-1}}$合乎$M$的定向。${n=1}$时，给$p$配一个符号，$N$合乎$M$的定向时是$+1$，否则是$-1$。这样给$\partial M$定出的定向，叫作:term[诱导定向]{id="math.differential-geometry.induced-orientation"}（induced orientation）。

读法：朝外的箭排第一，后面接边界自己的箭。

换一支朝外的箭，朝外的分量变成正的倍数，另外只多出一些沿着边界的分量。行列式的正负不变，所以规定和$N$的取法无关。

::anchor{id="thm-boundary-chart"}
**定理（诱导定向在卡里的样子）**　设${n\ge2}$，在$n$维定向带边流形$M$的一张合乎定向、取值于$\mathbb H^n$的坐标卡里，看边界上的坐标${x^1,\dots,x^{n-1}}$。$n$是偶数时，它们合乎诱导定向。$n$是奇数时，把$x^1$换成$-x^1$以后，合乎诱导定向。

:::proof
**证明**：取${N=-\partial_n}$，它朝外。把${-\partial_n,\partial_1,\dots,\partial_{n-1}}$的分量排成行列式。第一列挪到最后，要越过${n-1}$列，变${n-1}$次号。$-\partial_n$自己还带一个负号，所以行列式是$(-1)^n$。
:::

拿低维的几种情形，和老规矩对一遍。${n\ge2}$时，朝外的箭都取成和边界垂直的，这不影响结果。

- ${n=1}$：线段$[a,b]$照$x$增加的方向取定向。右端朝外是往前，符号是$+1$。左端朝外是往回，符号是$-1$。
- ${n=2}$：平面区域取标准定向。朝外的箭逆时针转$90^\circ$，就是边界的走向。照它走，区域在左手边，正是[格林公式的正向](lesson:math.vector-calculus.greens-theorem#def-positive-orientation)（positive orientation）。
- 空间里的曲面，照单位法向量$\vb n$取定向。朝外的箭是$\vb N$。走向$\vb v$要使${\vb n\cdot(\vb N\times\vb v)>0}$，所以它和$\vb n\times\vb N$同向。
- ${n=3}$：空间的区域取标准定向。边界上${\vb N\cdot(\vb v\times\vb w)>0}$的两支箭$\vb v,\vb w$算正。照[曲面的定向和法向量](lesson:math.differential-geometry.integration-on-manifolds#thm-surface-orientation)的说法，这就是照外法向取定向。

曲面的那一条，再和[斯托克斯公式的正向](lesson:math.vector-calculus.stokes-theorem#def-boundary-orientation)对一下。头朝$\vb n$，沿$\vb v$走，左手边是$\vb n\times\vb v$的方向。它正是$-\vb N$的方向，曲面就在那边，两种说法一致。

三条老规矩，原来是同一条。

### 斯托克斯定理

::anchor{id="thm-stokes-general"}
**定理（:term[斯托克斯定理]{id="math.differential-geometry.generalized-stokes"}，Stokes' theorem）**　设$M$是$n$维定向的:term[带边流形]{id="math.differential-geometry.manifold-with-boundary"}，${n\ge1}$，$\partial M$取:term[诱导定向]{id="math.differential-geometry.induced-orientation"}，$\omega$是$M$上有紧支集的光滑${(n-1)}$形式。则${\int_M\dd\omega=\int_{\partial M}\omega}$，右边是把$\omega$限制到$\partial M$上再积分。${n=1}$时，右边是$\omega$在各边界点的值乘上那里的符号，再相加。$M$没有边时，右边是零。

读法：求一次导，在里面积分，等于不求导，直接在边上积分。

:::proof
**证明思路**：先化到一张卡里。取有限张合乎:term[定向]{id="math.differential-geometry.manifold-orientation"}的:term[坐标卡]{id="math.differential-geometry.chart"}盖住$\omega$的:term[支集]{id="math.differential-geometry.support"}，再取支集上从属于它们的:term[单位分解]{id="math.differential-geometry.partition-of-unity"}$\rho_a$。处处有${\omega=\sum_a\rho_a\omega}$，要证的等式两边对$\omega$又都是线性的。所以可以设$\omega$的支集含于一张卡。

在这张卡里，把$\omega$的各项配好正负号来写：

$$
\omega=\sum_{i=1}^n(-1)^{i-1}f_i\,\dd x^1\wedge\dots\widehat{\dd x^i}\dots\wedge\dd x^n,\qquad
\dd\omega=\sum_{i=1}^n\pdv{f_i}{x^i}\,\dd x^1\wedge\dots\wedge\dd x^n .
$$

戴帽子的因子去掉。求:term[外微分]{id="math.differential-geometry.exterior-derivative"}时，第$i$项只有$\dd x^i$留得下来，把它挪回第$i$个位置，正负号就抵消了。

卡的值域是$\R^n$的开集时，把各个$f_i$在外面补成零。第$i$项先对$x^i$积分，等于$f_i$在很远的两头的差，是零。所以左边是零。支集不碰边界，右边也是零。

卡的值域是$\mathbb H^n$的开集时，${i<n}$的项照样是零。${i=n}$的项，$x^n$从$0$积起，剩下起点的一份：

$$
\int_M\dd\omega=-\int_{\R^{n-1}}f_n(x^1,\dots,x^{n-1},0)\,\dd x^1\cdots\dd x^{n-1}.
$$

再看边界。那里$x^n$恒为零，限制以后${\dd x^n=0}$。所以$\omega$只剩${i=n}$的一项${(-1)^{n-1}f_n\,\dd x^1\wedge\dots\wedge\dd x^{n-1}}$。

由诱导定向在卡里的样子，在$\partial M$上积分还要乘$(-1)^n$。两个因子相乘是$-1$，正好是上面的右边。
:::

完整的证明见第 5 题，${n=1}$也在那里。

边界情况一：支集不紧致时，等式可以不成立。取${M=(0,1)}$，${\omega=x}$，左边是${\int_0^1\dd x=1}$。$M$没有边，右边是零。两个端点不在$M$里，$\omega$走到右端却没有变成零。

边界情况二：定向少不了。莫比乌斯带上，连左边都没有意义，见[曲面积分与通量](lesson:math.vector-calculus.surface-integrals)第 7 题。

### 五条老公式

::anchor{id="thm-classical-stokes"}
**定理（五条老公式是特例）**　设下面的函数、场、曲线、曲面都光滑，边界取:term[诱导定向]{id="math.differential-geometry.induced-orientation"}，$[a,b]$照坐标增加的方向取:term[定向]{id="math.differential-geometry.manifold-orientation"}。$\R^3$取右手的直角坐标和标准的内积（inner product），$\theta_{\vb F}$、$\Phi_{\vb F}$照[对照表](lesson:math.differential-geometry.differential-forms#thm-dictionary)。依次取 (1) ${M=[a,b]}$，${\omega=f}$，$f$是$M$上的函数，(2) ${M=[a,b]}$，${\omega=f\circ\vb r}$，$\vb r$是定义在$[a,b]$上、$\R^3$里的曲线，$f$定义在含它的开集上，(3) $M$是$\R^2$里紧致的带边区域，照标准定向，${\omega=P\,\dd x+Q\,\dd y}$，$P$、$Q$是$M$上的函数，(4) $M$是$\R^3$里一张:term[正则曲面]{id="math.differential-geometry.regular-surface"}（regular surface）上紧致的带边区域，照连续的单位法向量$\vb n$定向，${\omega=\theta_{\vb F}}$，$\vb F$定义在含$M$的开集上，(5) $M$是$\R^3$里紧致的带边区域，照标准定向，${\omega=\Phi_{\vb F}}$，$\vb F$是$M$上的场。这时:term[斯托克斯定理]{id="math.differential-geometry.generalized-stokes"}依次就是牛顿-莱布尼茨公式（Newton–Leibniz formula）、曲线积分基本定理、格林公式、斯托克斯公式和散度定理。

各条的$\dd\omega$是：

| 老公式 | $n$ | $\omega$ | $\dd\omega$ |
| --- | --- | --- | --- |
| 牛顿-莱布尼茨公式 | $1$ | $f$ | $f'\,\dd x$ |
| 曲线积分基本定理 | $1$ | $f\circ\vb r$ | $\nabla f\cdot\vb r'\,\dd t$ |
| 格林公式 | $2$ | $P\,\dd x+Q\,\dd y$ | ${\bigl(\pdv Qx-\pdv Py\bigr)\,\dd x\wedge\dd y}$ |
| 斯托克斯公式 | $2$ | $\theta_{\vb F}$ | $\Phi_{\nabla\times\vb F}$ |
| 散度定理（高斯公式） | $3$ | $\Phi_{\vb F}$ | ${(\nabla\cdot\vb F)\,\dd x\wedge\dd y\wedge\dd z}$ |

:::proof
**证明**：(1)(2) 两端的符号是$+1$和$-1$，右边是终点的值减起点的值。(2) 里$\omega$的导数由链式法则得到。

(3) $\dd\omega$的式子在[外微分](lesson:math.differential-geometry.exterior-derivative)的开头算过，边界的走向上面对过。

(4)(5) $\dd\omega$的式子来自[梯度、旋度、散度都是外微分](lesson:math.differential-geometry.exterior-derivative#thm-grad-curl-div)的定理，限制到曲面上仍然成立。左右两边的积分，依次是通量（flux）、环量（circulation）、三重积分，见[和曲线积分、通量一致](lesson:math.differential-geometry.integration-on-manifolds#thm-low-dim-forms)的定理。

那条定理里的通量，只说了没有边的曲面。带边时算式一样，边界又是薄的，所以照样对。那里的三重积分积的是整个空间，这里只积$M$里的一份。$x,y,z$在$M\setminus\partial M$上是一张卡，漏掉的边界是薄的，所以也对。

那里的曲线有两头。这里的$\partial M$由有限条闭曲线（closed curve）组成，这是定理，这里不证。每一条挖掉一点，就由一条照定向走、速度不为零的参数曲线给出，一点也是薄的。(3) 的二重积分和环量，也这样对上。
:::

读法：$M$是几维的，就挑次数低一的形式，剩下的事由一条定理包办。

这里证的只是光滑的情形，老公式的条件更宽。函数和场，只要一阶导数或偏导数连续。后四条里的曲线、边界、曲面，只要分段、分片光滑。所以不能说，老公式的全部内容都由这里推出。

新的定理宽在别处：维数不限，$M$也不必放在哪个空间里。

### 没有边的时候

::anchor{id="thm-closed-manifold"}
**定理（没有边的流形上）**　设$M$是非空、紧致、没有边的$n$维定向流形。(1) $\eta$是$M$上的${(n-1)}$形式时，${\int_M\dd\eta=0}$。(2) $M$上的$n$形式积分不为零时，它不是:term[恰当形式]{id="math.differential-geometry.exact-form"}（exact form）。特别地，任何:term[度规]{id="math.differential-geometry.pseudo-riemannian-metric"}（metric tensor）的:term[体积形式]{id="math.differential-geometry.volume-form"}（volume form）都不恰当。

:::proof
**证明**：(1) 是:term[斯托克斯定理]{id="math.differential-geometry.generalized-stokes"}，右边没有东西可积。(2) 恰当就是等于某个$\dd\eta$，由 (1) 积分是零。体积形式在合乎:term[定向]{id="math.differential-geometry.manifold-orientation"}的卡里系数处处为正，积分是正数。
:::

读法：没有边，就没有地方可以流出去，$\dd\eta$在各处的增减加起来是零。

紧致不能去掉。$\R^2$的体积形式${\dd x\wedge\dd y=\dd(x\,\dd y)}$就是恰当的。没有边也不能去掉，单位闭圆盘上还是这个式子。

:term[闭形式]{id="math.differential-geometry.closed-form"}（closed form）沿:term[边界]{id="math.differential-geometry.manifold-boundary"}的积分，也有一条好用的结论。

::anchor{id="thm-closed-form-boundary"}
**定理（闭形式沿整个边界得零）**　设$W$是紧致的${k+1}$维定向:term[带边流形]{id="math.differential-geometry.manifold-with-boundary"}，$\partial W$取:term[诱导定向]{id="math.differential-geometry.induced-orientation"}。设$\omega$是:term[光滑流形]{id="math.differential-geometry.smooth-manifold"}$N$上的闭的$k$形式，${F:W\to N}$光滑。则${\int_{\partial W}F^*\omega=0}$。

:::proof
**证明**：:term[外微分]{id="math.differential-geometry.exterior-derivative"}和:term[拉回]{id="math.differential-geometry.pullback"}可以交换，${\dd(F^*\omega)=F^*(\dd\omega)=0}$。对$F^*\omega$用斯托克斯定理。
:::

读法：$W$的边界分成两块时，两块上的积分只差一个负号。把一个闭曲面移到另一个，扫过的一片就是$W$，积分在移动中不变。

[标量势与矢量势](lesson:math.vector-calculus.potentials)第 6 题里平方反比的场，对应去掉原点的空间里的闭 2 形式。取$W$是两个同心球面夹着的球壳。内球面上，朝外是朝着球心那一边，所以诱导定向和平常照外法向取的相反。

两个通量相减是零，都是$4\pi$。球面怎样变形都可以，只要途中不碰原点。

[外微分](lesson:math.differential-geometry.exterior-derivative)例 2 说两张图上的面积相等，要求循环围住的状态都在里面。这个条件管的就是边界。那里的 1 形式${T\,\dd S-p\,\dd V}$是闭的。围住的状态都在，循环就是一片$W$的全部边界，沿它积分得零。

中间有缺口时，$W$在缺口旁边多出一圈边界。沿循环的积分，等于照同样的转向沿那一圈的积分，单凭闭说不出是不是零。

## 几何图像

![左边是一个涂了淡色的椭圆形区域，标着 M，边线标着 ∂M。区域里面有一点 p，周围画着一个绿色的整圆盘。边线上有一点 q，周围只有蓝色的半个圆盘，靠边线的一段画成粗线。两条带箭头的弧线分别从两块引到右边。右上是一个绿色的开圆盘，圆心一点，旁边写着：四面都有余地（开圆盘）。右下是一条横轴 x¹ 上方的蓝色半圆盘，平的一边画成粗线，圆心在横轴上，竖轴标着 x²，下面写着：平的一边在卡里，x² = 0；虚线不在卡里。](charts.svg)

${n=2}$时的两种:term[坐标卡]{id="math.differential-geometry.chart"}。$p$是内部点，卡里四面都有余地。$q$在:term[边界]{id="math.differential-geometry.manifold-boundary"}上，弯的边线在卡里拉直了，落在${x^2=0}$上。这里$x^2$是第二个坐标，不是平方。

![三幅图并排，绿色的箭朝外，蓝色表示边界的定向。左图是从 a 到 b 的线段，中间有一个指向 b 的箭头，两端的绿箭各自朝外，a 上方标着负 1，b 上方标着正 1，下面写着：终点取正，起点取负。中图是一个圆环，外圈的蓝箭头逆时针，内圈的蓝箭头顺时针，外圈的绿箭指向圆环外面，内圈的绿箭指向圆心，下面写着：沿边走，里面在左手边。右图是一个球，球面上一点画着朝外的绿箭，绕着它的蓝色小圈从外面看是逆时针，下面写着：从外面看，逆时针为正。](orientation.svg)

三种维数的:term[诱导定向]{id="math.differential-geometry.induced-orientation"}，都是朝外的箭排第一。圆环内圈上，朝外是朝着圆心那一边，所以走向和外圈相反。

![左边是求积仪的俯视图。左下角的固定点 O 伸出第一根杆 b，和水平虚线成角 β，到铰链为止。铰链伸出第二根杆 ℓ，和水平虚线成角 α，末端是针尖，落在一个涂蓝色的湖 M 的岸线上，岸线上的箭头逆时针。第二根杆上靠近铰链处画着绿色的小轮，轮面和杆垂直。O 在湖外。右边放大小轮：一支黑箭是小轮的位移，拆成沿杆的黑箭，写着打滑，不计，和垂直于杆的蓝箭，写着滚动，计入。](planimeter.svg)

例 1 的求积仪。针尖沿岸线走，两根杆跟着转。小轮只记下位移里垂直于第二根杆的那一份。

## 例题

### 例 1　求积仪怎样量出面积

求积仪有两根杆。第一根长$b$，一头固定在$O$点，能绕$O$转，另一头是铰链。第二根长$\ell$，从铰链伸到针尖。两根杆和$x$轴的夹角记作$\beta$和$\alpha$。

第二根杆上装着一个小轮，轮轴和杆平行。杆横着移动，小轮就滚。顺着杆移动，它只打滑，不转。

设图上的湖$M$没有岛，岸线是一条光滑的闭曲线，固定点$O$在湖外。针尖走在岸线上时，两根杆始终不折成一条直线。针尖沿岸线逆时针描一圈，小轮一共滚过$s$。

从上往下看，顺着铰链到针尖的方向，小轮往左边滚算正，往右边滚算负。

(1) 证明湖的面积是$\ell s$。

(2) 设第二根杆长$16.0$厘米，描一圈小轮滚过$19.5$厘米。地图上$1$厘米代表$100$米，湖有多大？

**为什么想到这么做**：小轮的读数是一路累加出来的，它是某个 1 形式沿岸线的积分。岸线是湖面的:term[边界]{id="math.differential-geometry.manifold-boundary"}。只要这个 1 形式的:term[外微分]{id="math.differential-geometry.exterior-derivative"}是面积形式的倍数，读数就正比于面积。

**推导**：(1) 针尖在

$$
x=b\cos\beta+\ell\cos\alpha,\qquad y=b\sin\beta+\ell\sin\alpha .
$$

求微分，作:term[外积]{id="math.differential-geometry.wedge-product"}，重复的因子消失：

$$
\dd x\wedge\dd y=b\ell\,\sin(\alpha-\beta)\,\dd\beta\wedge\dd\alpha .
$$

两根杆不在一条直线上时，系数不为零。所以在这样的位置附近，$(\alpha,\beta)$是平面的一组光滑坐标。

湖面上每一处都是这样的位置吗？两杆不折成直线，针尖到$O$的距离就严格在$\lvert b-\ell\rvert$和$b+\ell$之间，也就是针尖在一个圆环里。岸线整个在圆环里。

圆环里边那块含$O$，不碰岸线，$O$又在湖外，所以那块整个在湖外。圆环外边那块伸到无穷远，也在湖外。于是整个湖面都在圆环里。

取两杆总往同一侧弯的那一种摆法，圆环上每一点就定出$\alpha$、$\beta$，只差$2\pi$的整数倍。所以$\dd\alpha$、$\dd\beta$是圆环上确定的 1 形式。

再看小轮。铰链的位移是${b(-\sin\beta,\cos\beta)\,\dd\beta}$，垂直于第二根杆、指着左边的方向是${(-\sin\alpha,\cos\alpha)}$。两者的点积是

$$
\eta=b\cos(\alpha-\beta)\,\dd\beta .
$$

小轮离铰链$c$，杆转动时它还要多走$c\,\dd\alpha$。所以小轮滚过的长度$s$，是${\eta+c\,\dd\alpha}$沿岸线的积分。求外微分，

$$
\dd(\eta+c\,\dd\alpha)=-b\sin(\alpha-\beta)\,\dd\alpha\wedge\dd\beta=b\sin(\alpha-\beta)\,\dd\beta\wedge\dd\alpha .
$$

它乘上$\ell$，就是$\dd x\wedge\dd y$。逆时针正是$\partial M$的:term[诱导定向]{id="math.differential-geometry.induced-orientation"}，由:term[斯托克斯定理]{id="math.differential-geometry.generalized-stokes"}，

$$
\int_M\dd x\wedge\dd y=\ell\int_M\dd(\eta+c\,\dd\alpha)=\ell\int_{\partial M}(\eta+c\,\dd\alpha)=\ell s .
$$

左边就是图上湖的[面积](lesson:math.differential-geometry.integration-on-manifolds#def-region-volume)。湖连同岸线是紧致的，它在平面上的拓扑边界正好是岸线，光滑曲线是薄的，合乎那里的条件。

小轮装在哪里没有关系。${\dd(\dd\alpha)=0}$，所以$\dd\alpha$沿岸线积分是零，描完一圈$\alpha$回到原值，多走的那一份抵消了。

(2) 图上的面积是${16.0\times19.5=312}$平方厘米。图上每平方厘米代表$1$公顷，所以湖面有$312$公顷，约$3.1$平方千米。

针尖确实不知道里面有多大。小轮沿路记下的数，等于里面每一小格各记一份，加起来的总和。每一份又都和那一格的面积成正比。

固定点在湖里时，湖面含有针尖够不着的一块，上面的推导用不上。那时两个角各多转一整圈，面积要另外加上一个只和仪器有关的常数。

### 例 2　由经纬度算地面的面积

地图软件里，一块地方常常只存边界上各点的经纬度。把地球当作半径${a=6371}$千米的球面，经度$\varphi$往东增加，纬度$\lambda$往北增加。

(1) 在两极以外找一个 1 形式$\omega$，使$\dd\omega$是地面的面积形式。由此写出一个只沿边界走一圈的面积公式。

(2)《南极条约》（Antarctic Treaty）管的是南纬$60^\circ$以南的地方。设想一个软件，照 (1) 的公式由那一圈纬线算面积，它会报出多少？错在哪里，怎样改？

(3) 能不能换一个$\omega$，在整个地球上都好用？

**为什么想到这么做**：面积形式的系数里只有$\lambda$，对$\lambda$积一次就得到$\omega$。极点处经度没有意义，用:term[斯托克斯定理]{id="math.differential-geometry.generalized-stokes"}以前，要查$\omega$在整块地方上有没有定义。

**推导**：(1) 从外面看，从东转到北是逆时针，所以$(\varphi,\lambda)$合乎照外法向取的:term[定向]{id="math.differential-geometry.manifold-orientation"}。面积形式是

$$
a^2\cos\lambda\,\dd\varphi\wedge\dd\lambda=\dd\omega,\qquad \omega=-a^2\sin\lambda\,\dd\varphi .
$$

$M$不含极点时，由斯托克斯定理，

$$
\text{面积}=-a^2\int_{\partial M}\sin\lambda\,\dd\varphi ,
$$

边界的走向，是让这块地方在左手边。

拿一块经纬线围成的地方试一下。它有四个角，不是带边区域。讲解里说过，分片光滑的边也能用斯托克斯定理。

纬度从$\lambda_1$到$\lambda_2$，经度跨$\Delta\varphi$。沿经线走时${\dd\varphi=0}$。南边往东走，北边往西走，合起来是${a^2\Delta\varphi\,(\sin\lambda_2-\sin\lambda_1)}$，和[第一基本形式与曲面上的度量](lesson:math.differential-geometry.first-fundamental-form)第 4 题的式子一样。

(2) 要让南边在左手边，就得往西走，$\varphi$一共改变$-2\pi$。纬度一直是$-60^\circ$，所以软件报出

$$
-a^2\sin(-60^\circ)\cdot(-2\pi)=-2\pi a^2\sin60^\circ\approx-2.21\times10^8 .
$$

单位是平方千米。面积不会是负的。毛病在于，这块地方含着南极点，$\omega$在那里没有定义，斯托克斯定理不能用在整块上。

挖掉以南极点为中心的一个小圆盘，剩下的一块多出一圈:term[边界]{id="math.differential-geometry.manifold-boundary"}。在这一圈上，朝外是朝着南极点那一边，要让剩下的地方在左手边，得往东走。

圆盘缩小时，$\sin\lambda$趋于$-1$，这一圈给出的数趋于${-a^2\cdot(-1)\cdot2\pi=2\pi a^2}$。补上它，面积是

$$
2\pi a^2-2\pi a^2\sin60^\circ=2\pi a^2(1-\sin60^\circ)\approx3.42\times10^7 .
$$

约三千四百万平方千米。绕北极点的一小圈要往西走，$\sin\lambda$趋于$1$，给出的也是$2\pi a^2$。这套经纬线只在南、北两个极点上有毛病，$\omega$在别处都光滑，所以常数只从极点来。

于是，极点不在边界上时，软件该先查这块地方含不含极点，含一个就补一个$2\pi a^2$。

只查边界绕没绕极点，会算错。南北回归线夹着的一条带，两圈边界都绕着极点，带里却没有极点，一个也不用补。整个地球挖掉赤道上的一个小岛，边界没有绕极点，剩下的却含两个极点，要补$4\pi a^2$。

(3) 不能。地球的表面紧致、没有边，面积形式的积分是$4\pi a^2$，不为零。由没有边的流形上的定理，它不是:term[恰当形式]{id="math.differential-geometry.exact-form"}，没有哪个$\omega$能在整个球面上使$\dd\omega$等于它。

能做的只是把毛病挪走。取${\omega'=-a^2(1+\sin\lambda)\,\dd\varphi}$，它的:term[外微分]{id="math.differential-geometry.exterior-derivative"}不变。在南极点附近改用坐标${u=\cos\lambda\cos\varphi}$，${v=\cos\lambda\sin\varphi}$，得

$$
\omega'=-\frac{a^2}{1-\sin\lambda}\,(u\,\dd v-v\,\dd u),
$$

在南极点也光滑。用它算 (2)，一步就得到对的数。可它在北极点出了毛病。毛病能挪动，消不掉。

[标量势与矢量势](lesson:math.vector-calculus.potentials)第 6 题、第 8 题说的是同一件事。平方反比的场，在原点以外的整个空间里没有矢量势。去掉半条$z$轴，就有了。去掉正半轴的那一个写成 1 形式，限制到单位球面上，正是$\frac{\omega'}{a^2}$。

## 常见误区

- 「$\partial M$没有边，所以${\int_{\partial M}\omega}$总是零。」没有边时得零的，是:term[恰当形式]{id="math.differential-geometry.exact-form"}的积分。单位圆周没有边，$x\,\dd y$沿它逆时针一圈的积分却是$\pi$，正是圆盘的面积。
- 「${\int_{\partial M}\omega=0}$，说明$\omega$在$M$上是:term[闭形式]{id="math.differential-geometry.closed-form"}。」它只说$\dd\omega$的积分是零，各处可以有正有负。在单位闭圆盘上取${\omega=x^2\,\dd y}$，${\dd\omega=2x\,\dd x\wedge\dd y}$。左右两半抵消，积分是零，$\omega$却不闭。
- 「上半球面的:term[边界]{id="math.differential-geometry.manifold-boundary"}上，朝外的箭就是球面的外法向量。」朝外的箭是曲面自己的:term[切向量]{id="math.differential-geometry.tangent-vector"}，贴着曲面走到边上，再往前一步的方向。在赤道上，和边界垂直的那一支竖直朝下。外法向量不贴着曲面，它的用处是给曲面取:term[定向]{id="math.differential-geometry.manifold-orientation"}。
