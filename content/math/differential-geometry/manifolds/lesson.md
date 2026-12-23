---
id: math.differential-geometry.manifolds
title: |
  光滑流形
goal: |
  会用坐标卡和图册描述光滑流形，并验证球面是光滑流形。
prerequisites: [math.differential-geometry.regular-surfaces, math.topology.hausdorff, math.topology.continuous-maps, math.topology.bases-subspaces]
minutes: 114
summary: |
  光滑流形：豪斯多夫、第二可数，由换算光滑的坐标卡盖住。
status: reviewed
---

## 这一节要回答的问题

手机常用三个角报告自己的朝向：

- 俯仰角：长边抬起多少度。
- 航向角：长边的顶端投影到地面，从北往东量到它指的方位。
- 横滚角：绕长边转了多少度。

各家手机的正负号和范围不全一样，意思大体如此。面朝北站好，把手机竖直举在面前，屏幕对着自己，前后轻轻晃一晃。顶端往前倒$1^\circ$，它指着北，航向角报$0^\circ$。往后倒$1^\circ$，它指着南，航向角报$180^\circ$。

手机只转了$2^\circ$，读数却一下子跳了$180^\circ$。手机没坏，朝向也没有跳，是哪里跳了？

经纬网在两极也有这个毛病，见[正则曲面与切平面](lesson:math.differential-geometry.regular-surfaces)。那时可以说，球面本身好好的，因为球面就摆在眼前。手机的「全体朝向」却不是三维空间里的一张曲面。没有东西摆在眼前，还能不能说它「本身」处处平滑？

## 讲解

### 两张图盖住球面

先看摆在眼前的例子。单位球面$x^2+y^2+z^2=1$记作$S^2$。它的北极是$N=(0,0,1)$，南极是$S=(0,0,-1)$。

过$N$和球面上另一点$P$作直线。它和赤道平面$z=0$交于一点$(u,v,0)$，记作$\sigma_N(P)=(u,v)$。这种画法叫球极投影（stereographic projection）。

从$S$出发也这样作，记作$\sigma_S$。由相似三角形，

$$
\sigma_N(x,y,z)=\Bigl(\frac x{1-z},\ \frac y{1-z}\Bigr),\qquad
\sigma_S(x,y,z)=\Bigl(\frac x{1+z},\ \frac y{1+z}\Bigr).
$$

第一张图画不出$N$，第二张图画不出$S$。两张合起来，球面上每一点至少画出一次。两极以外的点在两张图里都有，两组坐标这样换算（例 1 推出它）：

$$
(u,v)\ \longmapsto\ \Bigl(\frac u{u^2+v^2},\ \frac v{u^2+v^2}\Bigr).
$$

这个式子在原点以外各阶偏导数都连续。原点代表$S$，$S$本来就不在第二张图里，所以那里没有东西要换算。

两张图各缺一点，球面本身却没有哪一点特殊。这提示了一个办法。不去问外面的空间，只用一套分页的地图，和页与页之间的换算，来说清一个对象处处平滑。

### 坐标卡

::anchor{id="def-chart"}
设$M$是拓扑空间（topological space），$n$是正整数。若$U$是$M$的开集（open set），$\varphi$是$U$到$\R^n$的某个开集的同胚（homeomorphism），就说$(U,\varphi)$是$M$的一张$n$维:term[坐标卡]{id="math.differential-geometry.chart"}（coordinate chart），也简说$\varphi$是坐标卡。对$p\in U$，$\varphi(p)$的$n$个分量记作$x^1(p),\dots,x^n(p)$，叫作$p$在这张卡里的坐标。

读法：$M$的一块和$\R^n$的一块一一对应，不撕也不粘。上标是编号，不是乘方，第二个坐标的平方写成$(x^2)^2$。同胚的定义见[连续映射与同胚](lesson:math.topology.continuous-maps#def-homeomorphism)，$U$取子空间拓扑（subspace topology）。

为什么这样定义：

- $U$是开集，$p$往各个方向稍稍一动，还在这张卡里。
- $\varphi(U)$是$\R^n$的开集，每个坐标都能单独地稍增、稍减，$n$个数一个不多。
- $\varphi$和$\varphi^{-1}$都连续，挨得近的点坐标也接近，反过来也对。

反例一：给单位圆周上的每一点记下角度$\theta\in[0,2\pi)$。这是一一对应，却不是坐标卡，$[0,2\pi)$不是$\R$的开集。$\theta$也不连续：它在$(1,0)$处是$0$。下方紧挨着的点，$\theta$却接近$2\pi$。

去掉$(1,0)$这一点，$\theta$在剩下的圆周上就是坐标卡了，取值于$(0,2\pi)$。

反例二：两条相交直线$X=\{(x,y):xy=0\}$，当作$\R^2$的子空间。没有哪张坐标卡含交点$O$。

看法是：去掉$O$，$X$断成四段。直线去掉一点只断成两段，平面去掉一点根本不断。写成证明如下。

:::proof
**证明**：假如$(U,\varphi)$是一张$n$维坐标卡，$O\in U$。在$\varphi(U)$里取以$\varphi(O)$为中心的小球$D$。从$O$出发有四条射线。$\varphi$连续，所以每条射线上都有$O$以外的点被送进$D$。

每条射线上各取一点，得到$D$里的四个点。$n=1$时$D$是区间，四个点分在$\varphi(O)$的左右两侧，必有两个在同侧。连它们的线段不过$\varphi(O)$。$n\ge2$时，随便哪两个点，都有一条折线在$D$里连接它们，不过$\varphi(O)$。

用$\varphi^{-1}$把这条线搬回$X$，就得到一条连续的路。它从一条射线走到另一条，途中不过$O$。不妨设起点在$x$轴的正半轴上，别的情形把$X$转一下就行。

函数$x-\lvert y\rvert$在起点为正，在另外三条射线上为负。由[零点定理](lesson:math.calculus.closed-interval-properties#thm-zero)（Bolzano's theorem），它在途中某处为零。$X$上使它为零的点只有$O$，矛盾。
:::

所以坐标卡不是随处都有的。每一点附近有没有坐标卡，已经是对$M$的一条要求。

### 光滑的换算

::anchor{id="def-smooth-map-rn"}
设$U$是$\R^n$的开集，$F:U\to\R^m$。若$F$的每个分量在$U$上的各阶偏导数（partial derivative）都存在并且连续，就说$F$是光滑（smooth）的。

从这一节起，「光滑」都是这个意思。它和前面两处的说法不同：

- [空间曲线](lesson:math.vector-calculus.space-curves)的光滑曲线（smooth curve），只要求一阶导数连续，另外要求导数处处不为$\vb 0$。
- [参数曲面与曲面面积](lesson:math.vector-calculus.parametric-surfaces)的光滑曲面（smooth surface），也只要求一阶偏导数连续，另外要求$\vb r_u\times\vb r_v\ne\vb 0$。

新旧两种说法，谁也不包含谁。$t\mapsto(t,t^{5/3})$是那里的光滑曲线，可$t^{5/3}$在$0$处没有二阶导数，在这里不算光滑。$t\mapsto(t^3,t^2)$在这里光滑，可它在$t=0$处速度为$\vb 0$，不是那里的光滑曲线。

多项式、正弦、余弦都光滑。光滑函数的和、积光滑，分母处处不为零时商也光滑。光滑与否可以一点一点地查：每一点附近都光滑，整体就光滑。后面反复用到下面三条。

::anchor{id="thm-smooth-composition"}
**定理（复合仍光滑）**　设$U\subseteq\R^n$、$V\subseteq\R^m$是开集，$F:U\to V$和$G:V\to\R^k$都光滑，则$G\circ F$光滑。

::anchor{id="thm-smooth-inverse"}
**定理（光滑的反函数定理）**　设$U\subseteq\R^n$是开集，$F:U\to\R^n$光滑，$F$在$a\in U$处的雅可比矩阵（Jacobian matrix）的行列式不为$0$。则有含$a$的开集$U_0\subseteq U$和含$F(a)$的开集$V_0$，使$F$把$U_0$一一对应到$V_0$，并且反过来的映射$V_0\to U_0$光滑。

读法：各阶偏导数都连续的映射，在一点附近能不能光滑地倒过来，看一个行列式就够。

:::proof
**证明思路**：先看复合。由[链式法则](lesson:math.vector-calculus.multivariable-chain-rule#thm-chain-rule-partial)（chain rule），$G\circ F$的一阶偏导数是一些乘积的和。每一项是$G$的一个偏导数和$F$的复合，再乘$F$的一个偏导数。这样的式子还能照样再求导，每次得到的都是连续函数。

再看反函数。[反函数定理](lesson:math.vector-calculus.inverse-implicit#thm-inverse-function)（inverse function theorem）给出$U_0$、$V_0$，和反过来的映射$g$。但它只保证$g$有连续的一阶偏导数，并且

$$
J_g(y)=\bigl(J_F(g(y))\bigr)^{-1}.
$$

逆矩阵可以用消元法求，它的元素由$J_F$的元素经加减乘除得到，在每一点附近除数都不为零。所以$g$的偏导数连续到$k$阶时，右边也连续到$k$阶。左边是$g$的一阶偏导数，于是$g$的偏导数连续到$k+1$阶。从$k=1$起一阶一阶往上推，$g$光滑。
:::

::anchor{id="thm-smooth-injective-inverse"}
**定理（单射时整块可逆）**　设$U\subseteq\R^n$是开集，$F:U\to\R^n$光滑，是单射（injective），雅可比矩阵的行列式在$U$上处处不为$0$。则$F(U)$是开集，反过来的映射$F(U)\to U$光滑。

读法：每一点附近都倒得过来，又没有两点送到同一处，整个$U$就能一次倒过来。

:::proof
**证明**：对每个$a\in U$，光滑的反函数定理给出$U_0$和$V_0$。$F(U)$是这些$V_0$的并，所以是开集。$F$是单射，整块反过来的映射在$V_0$上就是定理给的那一个。所以它在每一点附近都光滑。
:::

::anchor{id="def-compatible"}
设$(U,\varphi)$、$(V,\psi)$是拓扑空间$M$的两张$n$维坐标卡。映射${\psi\circ\varphi^{-1}:\varphi(U\cap V)\to\psi(U\cap V)}$叫作从$\varphi$到$\psi$的换算（transition map）。若它和它的逆$\varphi\circ\psi^{-1}$都光滑，就说这两张卡相容（compatible）。$U\cap V=\varnothing$时也算相容。

读法：同一点在两张卡里有两组坐标，由一组算另一组，两个方向都能随便求导。${U\cap V}$是$U$的开集，$\varphi$是同胚。所以${\varphi(U\cap V)}$是$\R^n$的开集，在它上面说得上光滑。

为什么这样定义：在一张卡里求的导数，换一张卡还要算得过来。换算只要有一处不可导，在一张卡里可导的函数，到另一张卡里就可能不可导。

反例：$\R$上取$\varphi(x)=x$、$\psi(x)=x^3$。两个都是$\R$到$\R$的同胚，各自都是坐标卡。从$\varphi$到$\psi$的换算是$t\mapsto t^3$，光滑。反过来是$t\mapsto\sqrt[3]t$，在$0$处不可导。

所以这两张卡不相容，只查一个方向会看漏。

边界情况：相容不能一环一环地传下去。把$\varphi$限制到$(1,2)$上，得到坐标卡$\chi$。$\chi$和$\varphi$相容。它和$\psi$也相容，因为$\sqrt[3]t$在$(1,8)$上光滑。

可$\varphi$和$\psi$不相容。相容只查重叠的地方，$\chi$管不到$0$附近。

### 光滑流形

::anchor{id="def-atlas"}
设$M$是拓扑空间。$M$的一族$n$维:term[坐标卡]{id="math.differential-geometry.chart"}，若两两相容，定义域合起来又是整个$M$，就叫作$M$的一个$n$维:term[图册]{id="math.differential-geometry.atlas"}（atlas）。

这正是开头那套分页的地图：每页是一张坐标卡，页和页之间换算光滑。$\{\sigma_N,\sigma_S\}$是球面的图册。$\R$上$x$和$x^3$两张卡合起来不是图册，它们不相容。

::anchor{id="def-second-countable"}
设$M$是拓扑空间。若能把$M$的一些开集排成一列$B_1,B_2,B_3,\dots$（可以重复），使它们组成$M$的拓扑基（basis），就说$M$是:term[第二可数]{id="math.differential-geometry.second-countable"}（second countable）的。

读法：每个开集都是这一列里某些集合的并，一列就够用。拓扑基见[拓扑基与子空间拓扑](lesson:math.topology.bases-subspaces#thm-basis-criterion)。

$\R^n$第二可数。第$k$批取有限个不含边的小方块，边长是$\frac2{2^k}$。它们的中心，每个坐标都是$\frac m{2^k}$，$m$取绝对值不超过$4^k$的整数。一批接一批，就排成了一列。

$k$越大，方块越小、越密，铺得也越远。所以任给一个开集和其中一点，都有这样的方块，含这一点，又含于这个开集。

$\R^n$的子空间$A$也第二可数。上面那一列记作$B_1,B_2,\dots$，那么$B_1\cap A,B_2\cap A,\dots$就是$A$的基。

::anchor{id="def-smooth-manifold"}
设$M$是豪斯多夫空间（Hausdorff space），并且第二可数，$\mathcal A$是$M$的一个$n$维图册。$M$连同$\mathcal A$叫作$n$维:term[光滑流形]{id="math.differential-geometry.smooth-manifold"}（smooth manifold），简称流形，$n$叫作它的维数（dimension）。$M$的两个图册合起来仍是图册时，它们给出的算作同一个光滑流形。

读法：每一点附近能用$n$个数记下位置，换一套数时处处能求导。定义里没有提到外面的空间。

为什么还要前两条：图册只管每一点附近，下面两种毛病要看整体才知道。

少了豪斯多夫：[豪斯多夫空间](lesson:math.topology.hausdorff)例 2 的有两个原点的直线。去掉$0_2$是一张坐标卡，去掉$0_1$是另一张。重叠处的换算是$t\mapsto t$，光滑。它也第二可数：两张卡各从$\R$搬来一列开集，交错着排成一列。

可$0_1$和$0_2$隔不开，一个动点走到那里，会同时有两个极限。它独缺豪斯多夫这一条。

少了第二可数：给每个实数$a$配一条直线$L_a$，各条直线互不相交，全部放在一起。规定一个子集是开集，当且仅当它和每条$L_a$的交都是$L_a$的开集。它是豪斯多夫的，每条$L_a$自己就是一张坐标卡。

可它不是第二可数的。假如有一列$B_1,B_2,\dots$组成基。每条$L_a$是非空开集，里面至少有一个非空的$B_i$。各条直线里的$B_i$不会相同，于是全体实数能排成一列。

这和[实数排不成一列](lesson:math.logic-sets.uncountable-sets#thm-reals-uncountable)矛盾。以后把各张卡上的量拼成整体的量，一般情形的证明要用到第二可数。

几个最简单的流形：

- $\R^n$用恒等映射（identity map）这一张卡，是$n$维光滑流形。
- $W$是光滑流形$M$的开集。把$M$的每张卡都限制到$W$上，就得到图册，$W$是同样维数的光滑流形。
- 流形不必连成一片，两条不相交的直线合起来也是一维光滑流形。

### 极大图册

球面可以用两张球极投影，也可以用经纬网再加几张补丁。这算一个流形还是几个？把凡是相容的卡都收进来，就不用挑了。

::anchor{id="thm-maximal-atlas"}
**定理（极大图册）**　设$\mathcal A$是拓扑空间$M$的一个$n$维:term[图册]{id="math.differential-geometry.atlas"}，$\overline{\mathcal A}$由$M$上和$\mathcal A$的每张卡都相容的$n$维:term[坐标卡]{id="math.differential-geometry.chart"}全体组成。则$\overline{\mathcal A}$也是$M$的图册，它包含$\mathcal A$，并且每个包含$\mathcal A$的$n$维图册都含于$\overline{\mathcal A}$。$\overline{\mathcal A}$叫作$\mathcal A$定出的极大图册（maximal atlas）。

读法：任给一个图册，都能添卡添到再也添不进去，添成的样子只有一种。

:::proof
**证明**：$\mathcal A$的卡两两相容，所以都在$\overline{\mathcal A}$里。于是$\overline{\mathcal A}$的卡合起来也盖住$M$。要证的是，$\overline{\mathcal A}$里任意两张卡$(U,\varphi)$、$(V,\psi)$相容。

设$p\in U\cap V$。这两张卡都可能是新来的，彼此没有直接比过。可$\mathcal A$盖住了$M$，所以其中有一张旧卡$(W,\chi)$含这一点。在${\varphi(U\cap V\cap W)}$上，

$$
\psi\circ\varphi^{-1}=(\psi\circ\chi^{-1})\circ(\chi\circ\varphi^{-1}).
$$

右边两个换算都是新卡和旧卡之间的，都光滑，所以$\psi\circ\varphi^{-1}$在$\varphi(p)$附近光滑。$p$是任取的，旧卡可以随$p$换。所以$\psi\circ\varphi^{-1}$在${\varphi(U\cap V)}$上处处光滑。对调$\varphi$和$\psi$，另一个方向也一样。

最后，设图册$\mathcal B$包含$\mathcal A$。$\mathcal B$的每张卡和$\mathcal A$的每张卡都相容，所以在$\overline{\mathcal A}$里。
:::

关键在于$\mathcal A$盖住整个$M$：不论$p$在哪里，都有一张旧卡可以借来中转。前面$x$、$x^3$两张卡，中间只借$\chi$。它只管$(1,2)$，在$0$处借不到卡，所以推不出那两张卡相容。它们也确实不相容。

回头看定义里「合起来仍是图册」这句话。设${\mathcal A\cup\mathcal B}$是图册。它包含$\mathcal A$，由极大图册的定理，它含于$\overline{\mathcal A}$。

于是$\overline{\mathcal A}$是包含$\mathcal B$的图册，再用一次定理，它含于$\overline{\mathcal B}$。对调$\mathcal A$和$\mathcal B$也一样，所以${\overline{\mathcal A}=\overline{\mathcal B}}$。要是两个极大图册相同，$\mathcal A$、$\mathcal B$的卡就在同一个图册里，两两相容，合起来仍是图册。

所以两个图册给出同一个:term[光滑流形]{id="math.differential-geometry.smooth-manifold"}，正是它们定出同一个极大图册。以后说「光滑流形$M$的坐标卡」，都指极大图册里的卡。把一张卡平移、放大，或者只留其中一小块，得到的仍是$M$的坐标卡。

反过来，$\{x\}$和$\{x^3\}$在$\R$上定出两个不同的极大图册，也就是两个不同的光滑流形。

### 曲面以前的定义够不够

::anchor{id="thm-surface-manifold"}
**定理（曲面作为流形）**　设$S\subseteq\R^3$是:term[正则曲面]{id="math.differential-geometry.regular-surface"}（regular surface），取子空间拓扑。对$S$的每个:term[局部参数化]{id="math.differential-geometry.local-parametrization"}（local parametrization）$\vb r:U\to\R^3$，把点送回参数的${\vb r^{-1}:\vb r(U)\to U}$是$S$的一张二维:term[坐标卡]{id="math.differential-geometry.chart"}。这些坐标卡组成$S$的:term[图册]{id="math.differential-geometry.atlas"}，$S$连同它是二维:term[光滑流形]{id="math.differential-geometry.smooth-manifold"}。

读法：以前「铺满一块」的参数化，倒过来看就是坐标卡。正则曲面的四条要求，够做一套图册。

:::proof
**证明思路**：照[正则曲面的定义](lesson:math.differential-geometry.regular-surfaces#def-regular-surface)，$\vb r(U)$是$S$落在一个小球里的部分，所以是$S$的开集。条件 (1) 就是说$U$是$\R^2$的开集。由条件 (2)、(4)，$\vb r$和$\vb r^{-1}$都连续，$\vb r^{-1}$是同胚。每一点附近都有局部参数化，所以这些卡盖住$S$。

$\R^3$是度量空间（metric space），[所以是豪斯多夫的](lesson:math.topology.hausdorff#thm-metric-hausdorff)。它的子空间也是，见那一节第 5 题。前面说过，$\R^3$的子空间也都是:term[第二可数]{id="math.differential-geometry.second-countable"}的。

难在换算$\vb r_2^{-1}\circ\vb r_1$光滑。$\vb r_1$光滑，可$\vb r_2^{-1}$定义在曲面上，眼下只知道它连续。由条件 (3)，$\vb r_2$总有两个分量，合成的平面到平面的映射，雅可比行列式（Jacobian determinant）不为零。用光滑的反函数定理把它反过来，就得到算$\vb r_2^{-1}$的光滑式子，完整的证明见第 5 题。
:::

偏导数要到几阶，在这里对一遍。局部参数化的条件 (2) 要求各阶偏导数都连续，正是本节的光滑，参数化这一边不缺。缺的是反方向：条件 (4) 只说$\vb r^{-1}$连续，原来的反函数定理也只给到一阶。一阶以上的各阶，是由光滑的反函数定理补上的。

参数曲面一节的光滑曲面，只要求$\vb r$的一阶偏导数连续。照那样放宽，换算也就只保证到一阶，这些卡不一定凑得成本节的图册。

### 光滑映射与微分同胚

曲面到曲面的映射、流形上的函数，怎样算可导？办法还是放到坐标里看。

::anchor{id="def-smooth-map"}
设$M$、$N$分别是$m$维、$n$维:term[光滑流形]{id="math.differential-geometry.smooth-manifold"}，$F:M\to N$。如果对每个$p\in M$，都有$M$的含$p$的:term[坐标卡]{id="math.differential-geometry.chart"}$(U,\varphi)$和$N$的含$F(p)$的坐标卡$(V,\psi)$，使$F(U)\subseteq V$，并且${\psi\circ F\circ\varphi^{-1}:\varphi(U)\to\psi(V)}$光滑，就说$F$是:term[光滑映射]{id="math.differential-geometry.smooth-map"}（smooth map）。$N=\R$时，$F$叫作$M$上的光滑函数。$\psi\circ F\circ\varphi^{-1}$叫作$F$在这两张卡里的:term[坐标式]{id="math.differential-geometry.coordinate-representation"}（coordinate representation）。

读法：坐标式由一点的坐标算出像的坐标。它能求各阶导数，$F$就光滑。

为什么要求$F(U)\subseteq V$：少了它，有间断的函数也混得进来。设$F:\R\to\R$在负数处取$0$，在别处取$1$。取$V=(\frac12,\frac32)$，只看值落在$V$里的那些点。$F$在那里恒等于$1$，看不出毛病。

要求整个$U$都被送进$V$，就混不过去了。含$0$的开集里总有负数，它们的值不在$V$里。

坐标卡是挑出来的，换别的卡会不会变得不光滑？

::anchor{id="thm-smooth-map-charts"}
**定理（光滑和选哪张卡无关）**　设$F:M\to N$是光滑流形之间的光滑映射。(1) $F$连续。(2) 对$M$的任何坐标卡$(U,\varphi)$和$N$的任何坐标卡$(V,\psi)$，$\psi\circ F\circ\varphi^{-1}$在${\varphi(U\cap F^{-1}(V))}$上光滑。(3) $G:N\to P$也是光滑流形之间的光滑映射时，$G\circ F$光滑。

读法：每一点附近各挑一对卡，查过光滑就行。以后换任何一对卡来算，坐标式在有定义的地方都光滑。

:::proof
**证明思路**：在每一点$p$附近，照定义有卡$\varphi_0$、$\psi_0$。它们使坐标式$F_0=\psi_0\circ F\circ\varphi_0^{-1}$光滑。

(1) 在$p$附近$F=\psi_0^{-1}\circ F_0\circ\varphi_0$，三个都连续。(2) $F$连续，所以${U\cap F^{-1}(V)}$是开集。在其中每一点附近，

$$
\psi\circ F\circ\varphi^{-1}=(\psi\circ\psi_0^{-1})\circ F_0\circ(\varphi_0\circ\varphi^{-1}).
$$

两头是相容的卡之间的换算，都光滑。

(3) 先照定义给$G$在$F(p)$处选好卡。$F$连续，$p$的卡可以缩小到整块送进$G$的这张卡里。由 (2)，$F$在这对卡里的坐标式光滑，和$G$的坐标式一复合，就是$G\circ F$的坐标式。
:::

所以要证$F$光滑，每一点挑一对方便的卡就行。坐标$x^i$自己也是$U$上的光滑函数，它在自己这张卡里的坐标式就是「取第$i$个数」。

::anchor{id="def-diffeomorphism"}
设$M$、$N$是光滑流形，$F:M\to N$是双射（bijective）。若$F$和$F^{-1}$都是光滑映射，就说$F$是:term[微分同胚]{id="math.differential-geometry.diffeomorphism"}（diffeomorphism）；有这样的$F$时，说$M$与$N$微分同胚。

读法：两个流形的点一一对应，两边的求导也对得上。光滑映射都连续，所以微分同胚也是同胚。

为什么两个方向都要查：$\R$用标准的那张卡$x$。$F(x)=x^3$是$\R$到自己的光滑双射，也是同胚。它的逆$\sqrt[3]x$在$0$处不可导，所以它不是微分同胚。

边界情况：把$\R$的:term[图册]{id="math.differential-geometry.atlas"}换成$\{x^3\}$，记作$R'$。前面说过，它和标准的$\R$是两个不同的光滑流形。可$F:R'\to\R$，$F(x)=x^3$，它的坐标式是$t\mapsto(\sqrt[3]t)^3=t$，来回都光滑。

所以两者微分同胚，$R'$只是给$\R$的点换了名字。「同一个流形」和「微分同胚」是两回事。

### 高维的等值面和手机的朝向

流形常常由方程给出。[曲面的第二条判别法](lesson:math.differential-geometry.regular-surfaces#thm-regular-criteria)推广到高维，就是下面这条。

::anchor{id="thm-regular-preimage"}
**定理（高维的等值面，level set）**　设$1\le k<N$，$f:\R^N\to\R^k$光滑，$c\in\R^k$。若$f^{-1}(c)$不是空集，并且在$f^{-1}(c)$的每一点处，$f$的雅可比矩阵的$k$行都线性无关，则$f^{-1}(c)$取子空间拓扑时，可以配上:term[图册]{id="math.differential-geometry.atlas"}成为$N-k$维:term[光滑流形]{id="math.differential-geometry.smooth-manifold"}，并且使包含映射（inclusion map）$f^{-1}(c)\to\R^N$光滑。

读法：$N$个数，受$k$个互相独立的方程约束，剩下$N-k$维。例如$\lvert x\rvert^2=1$是一个方程，给出$\R^N$里的单位球面，维数是$N-1$。

$k$行线性无关，是说没有哪一行能写成其余各行的倍数之和。$k=1$时只有$\nabla f$这一行，条件就是它不为$\vb 0$，和曲面的那条判别法一样。

这条定理这里不证。它要用几个方程联立的隐函数定理（implicit function theorem），[反函数定理与隐函数定理](lesson:math.vector-calculus.inverse-implicit#thm-implicit-function)只写了一个方程的情形，办法相同。

反过来问：抽象定义的流形，能不能都放进某个$\R^N$？惠特尼（Hassler Whitney）的嵌入定理说能，这是定理，这里不证。例如:term[克莱因瓶]{id="math.topology.klein-bottle"}（Klein bottle）放进三维空间总要穿过自己，在四维里就不必了。见[正则曲面与切平面](lesson:math.differential-geometry.regular-surfaces)第 7 题。

回到手机。全体朝向是一个流形，三个角是它的一张:term[坐标卡]{id="math.differential-geometry.chart"}，取值于

$$
-180^\circ<\text{航向}<180^\circ,\quad
-90^\circ<\text{俯仰}<90^\circ,\quad
-180^\circ<\text{横滚}<180^\circ .
$$

航向、横滚转满一圈就回到原处，$-180^\circ$和$180^\circ$说的是同一个角。要成坐标卡，得沿这道接缝剪开，所以取值不含$\pm180^\circ$。开头那个$180^\circ$正好在接缝上。接缝两边的读数，加减$360^\circ$就接得上。

俯仰角那里不能这样接。竖直举着时俯仰角正好是$90^\circ$，这个朝向不在卡里。长边投影到地面成了一点，航向角没有定义。手机在它旁边晃，读数就贴着这张卡的边缘走，所以会跳。

朝向本身没有跳。换一张卡看，那里是平常的一点，怎样换见第 7 题。

## 几何图像

![球面过北极 N、南极 S 和点 P 的截面，画成圆心为 O、半径为 1 的圆，一条水平线表示赤道平面。P 在右上方的圆周上，高出赤道平面 0.6，离南北极的连线 0.8。从 N 过 P 画一条强调色的实线，交赤道平面于圆外的一点，标着：从 N 投影，离 O 为 2。从 S 画一条强调色的虚线到 P，它和赤道平面交于圆内的一点，标着：从 S 投影，离 O 为 1/2。](projection.svg)

球极投影的取点方式，$P$的$z$坐标是$0.6$。从$N$看，它落在离$O$为$2$的地方。从$S$看，落在离$O$为$\frac12$的地方。$P$越靠近$N$，第一个数越大，第二个数越小，两个数互为倒数。

![三幅并排的图。左图是平面，过点 (1, 2) 画了四条直线：①斜率 1，②斜率 2，③竖直，④水平，③和④用强调色。中图是 (m, b) 平面，①、②、④画成三个圆点，坐标依次是 (1, 1)、(2, 0)、(0, 2)，都在一条斜率为负 1 的直线上，④用强调色，落在竖轴上；竖轴两侧涂了色。右图是 (n, c) 平面，①、②、③画成三个圆点，坐标依次是 (1, 负 1)、(1/2, 0)、(0, 1)，都在一条斜率为负 2 的直线上，③用强调色，落在竖轴上；竖轴两侧涂了色。下方写着：竖直的③不在中图这张卡里，水平的④不在右图这张卡里，涂色的是两张卡都管得到的直线，中间的竖轴除外。](lines.svg)

例 2 的两张:term[坐标卡]{id="math.differential-geometry.chart"}，一条直线在卡里是一个点。过$(1,2)$的直线，在每张卡里排成一条直线。中图里从②再往右走，$m$越来越大，直线越来越陡，却始终走不到③。右图里③是平常的一点。

## 例题

### 例 1　球面是光滑流形

画南北极的地图，常用球极投影，因为经纬网在两极不好用。(1) 验证$\{\sigma_N,\sigma_S\}$是单位球面$S^2$的:term[图册]{id="math.differential-geometry.atlas"}，$S^2$因此是二维:term[光滑流形]{id="math.differential-geometry.smooth-manifold"}。(2) 去掉一条从北极到南极的半圆弧，剩下的点用经纬度记。验证经纬度是:term[坐标卡]{id="math.differential-geometry.chart"}，和$\sigma_N$、$\sigma_S$都相容。

**为什么想到这么做**：照定义逐条查。先查空间的两条，再查每张卡是不是同胚，最后算换算。经纬度倒过来要用反三角函数，还得分段写。用光滑的反函数定理，只算一个行列式就行。

**推导**：(1) $S^2$是$\R^3$的子空间，所以是豪斯多夫的，也是:term[第二可数]{id="math.differential-geometry.second-countable"}的。$\sigma_N$的定义域是去掉$N$的球面。$\{N\}$是闭集（closed set），所以定义域是开集。

设$(u,v)=\sigma_N(x,y,z)$，记$\rho^2=u^2+v^2$。由${x^2+y^2=1-z^2}$得

$$
\rho^2=\frac{1-z^2}{(1-z)^2}=\frac{1+z}{1-z}.
$$

解出$z=\frac{\rho^2-1}{\rho^2+1}$，于是$1-z=\frac2{\rho^2+1}$。再由$x=(1-z)u$、$y=(1-z)v$，

$$
\sigma_N^{-1}(u,v)=\Bigl(\frac{2u}{\rho^2+1},\ \frac{2v}{\rho^2+1},\ \frac{\rho^2-1}{\rho^2+1}\Bigr).
$$

任给$(u,v)$，右边三个数的平方和是$1$，第三个数小于$1$。它确实是$N$以外的点，所以$\sigma_N$是到$\R^2$的双射。来回的式子分母都不为零，都连续，$\sigma_N$是坐标卡。把$z$换成$-z$，$\sigma_S$也是。

两张卡的定义域合起来是$S^2$。重叠的部分是两极以外的点，在$\sigma_N$里就是${\R^2\setminus\{(0,0)\}}$。那里$1+z=\frac{2\rho^2}{\rho^2+1}$，所以

$$
\sigma_S\circ\sigma_N^{-1}(u,v)=\Bigl(\frac x{1+z},\ \frac y{1+z}\Bigr)=\Bigl(\frac u{\rho^2},\ \frac v{\rho^2}\Bigr).
$$

$\rho\ne0$，它光滑。再作用一次又回到$(u,v)$，所以它的逆就是它自己，也光滑。两张卡相容，(1) 证完。

(2) 用$\lambda$记纬度，${-\frac\pi2<\lambda<\frac\pi2}$。用$\alpha$记经度，${0<\alpha<2\pi}$。去掉的半圆弧在${y=0}$、${x\ge0}$上，是闭集，剩下的部分$W$是开集。

$W$的点是${(\cos\lambda\cos\alpha,\cos\lambda\sin\alpha,\sin\lambda)}$，和$(\lambda,\alpha)$一一对应。先算从经纬度到$\sigma_N$的换算：

$$
G(\lambda,\alpha)=\bigl(\rho\cos\alpha,\ \rho\sin\alpha\bigr),\qquad
\rho(\lambda)=\frac{\cos\lambda}{1-\sin\lambda}.
$$

$G$光滑，是单射。求导得$\rho'(\lambda)=\frac1{1-\sin\lambda}$，于是$G$的雅可比矩阵的行列式是

$$
\rho\,\rho'=\frac{\cos\lambda}{(1-\sin\lambda)^2}>0.
$$

由[单射时整块可逆的定理](lesson:math.differential-geometry.manifolds#thm-smooth-injective-inverse)，$G$的值域是开集，$G^{-1}$光滑。「点到经纬度」这个映射等于$G^{-1}\circ\sigma_N$，是两个同胚的复合，所以经纬度是$W$上的坐标卡。

它和$\sigma_N$之间来回的换算是$G$和$G^{-1}$，都光滑。$W$不含两极，再接上$\sigma_S\circ\sigma_N^{-1}$，它和$\sigma_S$也相容。

经纬度和球极投影是同一个流形的卡。两极在经纬度里出毛病，在球极投影里，总有一张图把它当平常的点。球面处处平滑，这句话现在可以不看外面的空间就说出来了。

把$(u,v)$换成$n$个数，(1) 的式子照样成立。所以$\R^{n+1}$里的单位球面$S^n$是$n$维光滑流形。

### 例 2　平面上的全体直线

检测车道线，要在图像里找一条直线。也就是在「平面上全体直线」这个集合里找一个点，这个集合记作$\mathcal L$。

(1) 不竖直的直线写成$y=mx+b$，不水平的写成$x=ny+c$。给$\mathcal L$规定拓扑，使这两种写法成为两张相容的:term[坐标卡]{id="math.differential-geometry.chart"}。(2) 竖直线$x=3$、水平线$y=2$各在哪张卡里，坐标是多少？

**为什么想到这么做**：$\mathcal L$只是一个集合，没有现成的拓扑，也没有外面的空间可以借。只能反过来，从卡里把$\R^2$的开集搬过来。先算换算，看两张卡搬来的开集会不会打架。

**推导**：(1) 记$U_1$是不竖直的直线，$\varphi_1$把直线送到$(m,b)$。记$U_2$是不水平的直线，$\varphi_2$把直线送到$(n,c)$。两个映射都是到$\R^2$的双射，并且$U_1\cup U_2=\mathcal L$。

既不竖直也不水平的直线，两种写法都有。由$y=mx+b$、$m\ne0$解出$x=\frac1my-\frac bm$，所以

$$
\tau(m,b)=\varphi_2\circ\varphi_1^{-1}(m,b)=\Bigl(\frac1m,\ -\frac bm\Bigr).
$$

$\tau$把$\{m\ne0\}$一一对应到$\{n\ne0\}$。反过来是$(n,c)\mapsto\bigl(\frac1n,-\frac cn\bigr)$。两个方向都光滑，所以也都连续。

规定：子集$W$是开集，当且仅当${\varphi_1(W\cap U_1)}$和${\varphi_2(W\cap U_2)}$都是平面的开集。空集、$\mathcal L$搬过去是空集和$\R^2$，两个映射都是单射，交和并搬过去还是交和并，所以拓扑的三条都成立。$U_1$是开集，因为它在两张卡里的像是$\R^2$和$\{n\ne0\}$。$U_2$同理。

还要查$\varphi_1$是同胚。也就是对$A\subseteq U_1$，$A$是开集当且仅当$\varphi_1(A)$是开集。左推右就是规定。

右推左，还要看第二张卡。${\varphi_2(A\cap U_2)}$是$\tau$把${\varphi_1(A)\cap\{m\ne0\}}$送到的地方。后者是开集，$\tau$是同胚，所以送过去仍是开集。两张卡不打架，靠的正是换算来回都连续。

$\varphi_2$同理，所以两个映射都是坐标卡。换算光滑，它们相容，组成二维:term[图册]{id="math.differential-geometry.atlas"}。$\mathcal L$还是豪斯多夫、:term[第二可数]{id="math.differential-geometry.second-countable"}的，证明见第 6 题。合起来，$\mathcal L$是二维:term[光滑流形]{id="math.differential-geometry.smooth-manifold"}。

(2) $x=3$就是$x=0\cdot y+3$，在第二张卡里是$(n,c)=(0,3)$，不在第一张卡里。$y=2$在第一张卡里是$(m,b)=(0,2)$，不在第二张卡里。

只用$(m,b)$时，车道线一接近竖直，$m$就趋于无穷大，程序没法算。这是卡到了边缘，不是直线有毛病。霍夫（Paul Hough）1962 年的专利用的就是斜率和截距。1972 年起通行的写法改用法线的方向角$\theta$，和原点到直线的带符号的距离$\rho$：

$$
x\cos\theta+y\sin\theta=\rho .
$$

它对竖直线、水平线都不出无穷大。可$(\theta,\rho)$和$(\theta+\pi,-\rho)$是同一条直线，$\theta$转够半圈就得换一张卡。换了坐标，照样要用图册。

## 常见误区

- 「:term[光滑流形]{id="math.differential-geometry.smooth-manifold"}就是高维空间里的光滑曲面。」例 2 的全体直线没有放在哪个空间里，拓扑和坐标都是从卡里搬来的，它照样是流形。定义只用到集合自己的开集，和它的:term[坐标卡]{id="math.differential-geometry.chart"}。
- 「一个集合当得成光滑流形，它在空间里的样子就处处光滑。」圆锥面$z=\sqrt{x^2+y^2}$取投影$(x,y)$这一张坐标卡，就是二维光滑流形。可它有尖，不是:term[正则曲面]{id="math.differential-geometry.regular-surface"}（regular surface）。流形说的是坐标之间的换算，管不到它在空间里有没有尖。
- 「每个$n$维流形，都能用$n$个连续变化的数给点编号，从头编到尾不重复。」圆周是一维的，却办不到。设$f$是圆周上的连续函数，看转角为$\theta$的点和它的对径点，差是${f(\theta)-f(\theta+\pi)}$。$\theta$转过半圈，差变号，所以有一处差为零，那里两个不同的点编成了同一个数。
