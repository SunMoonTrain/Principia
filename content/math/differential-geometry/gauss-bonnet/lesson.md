---
id: math.differential-geometry.gauss-bonnet
title: |
  高斯-博内定理
goal: |
  会用局部的高斯-博内公式计算测地三角形的内角和，并用整体形式把曲率和欧拉示性数联系起来。
prerequisites: [math.differential-geometry.geodesics, math.differential-geometry.theorema-egregium, math.topology.euler-characteristic, math.vector-calculus.greens-theorem]
minutes: 90
summary: |
  紧致连通正则曲面的总曲率是$2\pi\chi$；一小块上还要加边界的拐弯。
status: reviewed
---

## 这一节要回答的问题

用三段大圆弧，把北京、莫斯科、新加坡两两连起来。三个角加起来约是$199.8^\circ$，比$180^\circ$多$19.8^\circ$。

设地球是球，半径也已经知道。只量这三个角，就能说出这个三角形盖住多大一片地。面积是怎样藏进这$19.8^\circ$里的？

## 讲解

### 总是凑成一整圈

[协变导数与平行移动](lesson:math.differential-geometry.covariant-derivative)开头的箭，沿一个球面三角形走了一圈。从北极到赤道，沿赤道走四分之一圈，再回北极。这个三角形的三个角都是直角，内角和是$270^\circ$，多出$\frac\pi2$。

它占球面的八分之一，面积是$\frac{\pi a^2}2$，$a$是球的半径。:term[高斯曲率]{id="math.differential-geometry.gaussian-curvature"}（Gaussian curvature）处处是${K=\frac1{a^2}}$。$K$乘面积，正好也是$\frac\pi2$。

再看一条没有角的边界。[测地线](lesson:math.differential-geometry.geodesics)例 1 把纬线的:term[测地曲率]{id="math.differential-geometry.geodesic-curvature"}（geodesic curvature）$\kappa_g$沿路积分，算出一路累计左拐了多少。余纬（colatitude）是$\theta_0$时，${\kappa_g=\frac{\cot\theta_0}a}$，绕一整圈累计左拐

$$
\frac{\cot\theta_0}a\cdot2\pi a\sin\theta_0=2\pi\cos\theta_0.
$$

纬线以北那块球冠，面积是${2\pi a^2(1-\cos\theta_0)}$。$K$乘面积，是${2\pi(1-\cos\theta_0)}$。两样加起来，恰好是$2\pi$。

三角形也凑得成$2\pi$。它的三条边都不拐弯，每个直角处却要原地左转$\frac\pi2$。三次转身加上$K$乘面积，是${\frac{3\pi}2+\frac\pi2=2\pi}$。

所以沿边界走一圈，有三样东西要加：路上拐的，拐角处转的，围住的地面自己弯的。它们的和总是一整圈吗？

### 外角

::anchor{id="def-exterior-angle"}
设:term[正则曲面]{id="math.differential-geometry.regular-surface"}（regular surface）上的一条曲线由有限段首尾相接，每段连同两端二阶导数连续、速度处处不为$\vb 0$，$\vb n$是:term[局部参数化]{id="math.differential-geometry.local-parametrization"}（local parametrization）自带的单位法向量。在接头处，前一段走到头的单位切向量记作$\vb T^-$，后一段起步的记作$\vb T^+$，设${\vb T^+\ne-\vb T^-}$。从$\vb T^-$转到$\vb T^+$的角$\epsilon$，取在$-\pi$和$\pi$之间，朝$\vb n\times\vb T^-$那一侧转算正，叫作这个接头处的外角（exterior angle）。曲线围着一块区域、区域总在左手边时，${\pi-\epsilon}$叫作这里的内角（interior angle）。

读法：头朝$\vb n$站着走到拐角，原地转身转过的角就是外角，左转为正。内角是区域在这个拐角处张开的角。闭曲线的起点也是终点，那里也算一个接头。

为什么要它：$\kappa_g$只管每一段的里面。拐角处切向量是跳过去的，没有$\kappa_g$可积，转身要另外记一笔。

边界情况：${\epsilon=0}$时没有转身，内角是$\pi$。所以可以在一段光滑的边上随意添一个接头，外角之和不受影响。区域在拐角处往里凹时，$\epsilon$是负的，内角超过$\pi$。

${\vb T^+=-\vb T^-}$的接头叫尖点（cusp）。那里分不清是左转还是右转半圈，这一节不讨论。下面说「分段光滑」，都指照这个定义由有限段接成、没有尖点。

### 局部公式

::anchor{id="thm-gauss-bonnet-local"}
**定理（局部的高斯-博内公式，local Gauss–Bonnet formula）**　设${\vb r:U\to\R^3}$是:term[正则曲面]{id="math.differential-geometry.regular-surface"}$S$的:term[局部参数化]{id="math.differential-geometry.local-parametrization"}，在$U$上处处${F=0}$。$D$是参数平面上的有界区域，连同边界都在$U$里，边界是一条分段光滑的简单闭曲线，每段连同两端二阶导数连续、速度处处不为$\vb 0$，接头处都不是尖点。记${R=\vb r(D)}$，边界$\partial R$按$\partial D$的正向走，:term[测地曲率]{id="math.differential-geometry.geodesic-curvature"}$\kappa_g$和各个外角$\epsilon_1,\dots,\epsilon_m$都按$\vb r$自带的$\vb n$算。那么${\oint_{\partial R}\kappa_g\,\dd s+\iint_RK\,\dd a+\sum_{i=1}^m\epsilon_i=2\pi}$，$K$是:term[高斯曲率]{id="math.differential-geometry.gaussian-curvature"}，$\dd a$是面积元。

读法：沿一块地的边界走一圈，路上拐的、拐角处转的、地里弯的，加起来恰好一整圈。

平面上${K=0}$，这就是熟知的事。绕凸多边形走一圈，外角加起来是$2\pi$。绕半径为$\rho$的圆走一圈，$\frac1\rho$乘周长也是$2\pi$。曲面上多出的一项，正是$K$在整块上的积分。

正向（positive orientation）照[格林公式](lesson:math.vector-calculus.greens-theorem#def-positive-orientation)一节：沿边界走，$D$总在左手边。$\vb r_u$、$\vb r_v$、$\vb n$成右手系。所以在曲面上头朝$\vb n$走，$R$也总在左手边。

证明要一个参照方向，量切向量一路转了多少。在曲面的每一点取

$$
\vb e_1=\frac{\vb r_u}{\sqrt E},\qquad\vb e_2=\vb n\times\vb e_1.
$$

${F=0}$，所以${\vb e_2=\frac{\vb r_v}{\sqrt G}}$。两个都是单位切向量，互相垂直。从$\vb e_1$转到边界的单位切向量$\vb T$，转过的角记作$\psi$，于是

$$
\vb T=\cos\psi\,\vb e_1+\sin\psi\,\vb e_2.
$$

在每一段边界上，让$\psi$连续地变。

::anchor{id="thm-turning-tangents"}
**定理（转角定理，theorem of turning tangents）**　条件同[局部公式](lesson:math.differential-geometry.gauss-bonnet#thm-gauss-bonnet-local)，${\vb e_1=\frac{\vb r_u}{\sqrt E}}$，$\psi$是从$\vb e_1$转到单位切向量的角，在边界的每一段上连续。把各段上$\psi$的增量全加起来，再加上全部外角，总和是$2\pi$。

读法：沿简单闭曲线的正向走一圈，相对处处取好的参照方向，身子总共恰好左转一整圈。这里的角都在曲面上量，和参数平面上画出来的角一般不一样大。

平面上的圆和凸多边形，参照方向处处平行时，一眼就看得出。简单闭曲线可以弯得很复杂，一般的情形要用拓扑的论证。这是定理，这里不证。

有了它，就能推出局部公式。

:::proof
**证明思路**：第一步，看参照方向自己怎样变。沿边界以弧长为参数，边界是${\vb r\bigl(u(s),v(s)\bigr)}$。$\vb e_1$的长度不变，所以它的:term[协变导数]{id="math.differential-geometry.covariant-derivative"}（covariant derivative）垂直于它自己，是$\vb e_2$的倍数，倍数记作$\omega$。

再对${\vb e_1\cdot\vb e_2=0}$求导，又得到$\vb e_2$的变化：

$$
\frac{D\vb e_1}{\dd s}=\omega\,\vb e_2,\qquad\frac{D\vb e_2}{\dd s}=-\omega\,\vb e_1,\qquad\omega=\frac{-E_vu'+G_uv'}{2\sqrt{EG}}.
$$

$\omega$是参照方向在曲面上左转的快慢，它的式子在第 5 题推。

第二步，看切向量。对${\vb T=\cos\psi\,\vb e_1+\sin\psi\,\vb e_2}$求协变导数，把上面的式子代进去，得

$$
\frac{D\vb T}{\dd s}=(\psi'+\omega)\,\vb n\times\vb T.
$$

和测地曲率的定义一比，${\kappa_g=\psi'+\omega}$。身子左拐的快慢，等于相对参照方向转的，加上参照方向自己转的。

第三步，沿边界积分。由转角定理，各段上$\psi'$的积分加起来是${2\pi-\sum_i\epsilon_i}$。所以

$$
\oint_{\partial R}\kappa_g\,\dd s=2\pi-\sum_{i=1}^m\epsilon_i+\oint_{\partial R}\omega\,\dd s.
$$

第四步，算最后一项。${u'\,\dd s=\dd u}$，${v'\,\dd s=\dd v}$，所以它就是参数平面上沿$\partial D$的曲线积分。

$E$、$G$都是正的，各阶偏导数在$U$上连续。$D$连同边界都在$U$里，所以下面两个被积函数直到边界上都有连续的偏导数。[格林公式](lesson:math.vector-calculus.greens-theorem#thm-green)（Green's theorem）的条件满足，于是

$$
\oint_{\partial D}\frac{-E_v}{2\sqrt{EG}}\,\dd u+\frac{G_u}{2\sqrt{EG}}\,\dd v=\iint_D\frac12\Bigl[\Bigl(\frac{G_u}{\sqrt{EG}}\Bigr)_u+\Bigl(\frac{E_v}{\sqrt{EG}}\Bigr)_v\Bigr]\dd u\,\dd v.
$$

由[高斯绝妙定理](lesson:math.differential-geometry.theorema-egregium#thm-gauss-equation)一节${F=0}$时$K$的式子，右边的被积函数是$-K\sqrt{EG}$。${F=0}$时面积元${\dd a=\sqrt{EG}\,\dd u\,\dd v}$，所以右边等于${-\iint_RK\,\dd a}$。代回第三步，移项就是公式。
:::

关键在第四步：沿边界走一圈，参照方向在曲面上自己往左转了${-\iint_RK\,\dd a}$，负数表示往右。平面上可以取处处平行的参照方向，就没有这一项。

第 5 题还用第四步说明，箭沿边界作:term[平行移动]{id="math.differential-geometry.parallel-transport"}（parallel transport），一圈往左转过的正是${\iint_RK\,\dd a}$。[协变导数与平行移动](lesson:math.differential-geometry.covariant-derivative)第 6 题是它的特例。箭沿纬线往东走一圈，往左转的角是北边球冠的面积除以球半径的平方。那里写明，差$2\pi$的整数倍不计。

### 把几块拼起来

公式要求整块落在一个${F=0}$的参数化里。这只是证明的方便。先看公式里的三样，会不会随参数化变。

$K$和面积不会。以弧长为参数，$\kappa_g$是$\vb r''$在$\vb n\times\vb T$方向上的分量。$R$总在左手边，所以$\vb n\times\vb T$就是切平面里垂直于边界、朝$R$里面的方向。于是$\kappa_g$是边界朝块内弯的快慢，和$\vb n$取哪一侧没有关系。

内角是$R$在拐角处张开的角，也不随参数化变。外角是$\pi$减内角，跟着定了。

再看相接的两块。设$R_1$、$R_2$都满足公式，恰好沿一段弧相接。拼成的一块记作$R$，再设它的边界仍是一条分段光滑的简单闭曲线。

这段公共的弧，两边各算一次。弧上的$\vb r''$是同一个，朝两块里面的方向却正好相反。两次的$\kappa_g$差一个负号，积分抵消。

在弧的一端，两块的内角加起来，是$R$在那里的内角。外角是$\pi$减内角，所以两块的外角之和，比$R$的外角多$\pi$。两端合起来多$2\pi$。弧的中间若有接头，两边的内角加起来是$2\pi$，外角之和是$0$。

把两块的公式相加，右边是$4\pi$，左边比$R$的三样之和多$2\pi$。所以$R$的三样之和还是$2\pi$。

::anchor{id="thm-gauss-bonnet-patches"}
**定理**　设$R$是:term[正则曲面]{id="math.differential-geometry.regular-surface"}上的一块，边界是一条分段光滑的简单闭曲线，每段连同两端二阶导数连续、速度处处不为$\vb 0$，接头处都不是尖点。如果$R$由有限块各满足[局部公式](lesson:math.differential-geometry.gauss-bonnet#thm-gauss-bonnet-local)条件的小块逐个拼成，每拼一块都恰好沿一段弧相接，拼出的边界也仍是这样的简单闭曲线，那么$R$也满足${\oint_{\partial R}\kappa_g\,\dd s+\iint_RK\,\dd a+\sum_i\epsilon_i=2\pi}$。这里$\kappa_g$是以弧长为参数时，$\vb r''$在切平面里垂直于边界、朝$R$里面那个方向上的分量，$\epsilon_i$是$\pi$减去$R$的内角。

读法：一张参数化盖不住的大块，切开再拼，公式照样成立。下面说「带边界的公式」，指的就是它。

曲面上任一点附近，都有${F=0}$的:term[局部参数化]{id="math.differential-geometry.local-parametrization"}。这是定理，这里不证。所以小块总取得到。

开头的球冠含北极，余纬、经度的参数化盖不到那里，可以这样拼。绕北极取一个小圆盘，小到整个落在一个${F=0}$的参数化里。剩下的一圈有两条边界，不满足局部公式的条件，沿相对的两条经线把它切成两半。每一半用余纬、经度作参数，本来就有${F=0}$。

先给小圆盘接上一半，公共的是半个小圆。再接上另一半，公共的是一段经线、另外半个小圆、另一段经线，首尾相连，仍是一段弧。两次拼出的边界都是一条简单闭曲线，接头处没有尖点。

反例：两块沿两段弧相接，就可能拼成一个圆环。圆环有两条边界，不是一块圆盘，和就不是$2\pi$。平面上两个同心圆之间的圆环，外圆给$2\pi$，内圆要顺时针走，给$-2\pi$，加起来是$0$。

### 测地三角形的内角和

::anchor{id="thm-geodesic-triangle"}
**定理**　设$R$是:term[正则曲面]{id="math.differential-geometry.regular-surface"}上的一块，满足[局部公式](lesson:math.differential-geometry.gauss-bonnet#thm-gauss-bonnet-local)的条件，或者满足[小块拼成的定理](lesson:math.differential-geometry.gauss-bonnet#thm-gauss-bonnet-patches)的条件。它的边界由三段:term[测地线]{id="math.differential-geometry.geodesic"}（geodesic）接成，三个接头处的内角是$\alpha$、$\beta$、$\gamma$。那么${\alpha+\beta+\gamma=\pi+\iint_RK\,\dd a}$。特别地，$R$上处处${K>0}$时内角和大于$\pi$，处处${K<0}$时小于$\pi$，处处${K=0}$时等于$\pi$。

读法：内角和与$180^\circ$的差，就是三角形里的$K$按面积加起来的总数。

:::proof
**证明**：测地线上${\kappa_g=0}$，公式的第一项没有了。外角是$\pi$减内角，三个加起来是${3\pi-(\alpha+\beta+\gamma)}$。代进公式，

$$
\iint_RK\,\dd a+3\pi-(\alpha+\beta+\gamma)=2\pi,
$$

移项就是要证的式子。$K$处处为正时积分为正，处处为负时积分为负，处处是$0$时积分是$0$。
:::

半径为$a$的球面上，$K$处处是$\frac1{a^2}$，提到积分号外面，得

$$
R\text{ 的面积}=a^2(\alpha+\beta+\gamma-\pi),
$$

角都用弧度。开头的问题有了回答：多出来的角，就是$K$乘面积。半径已知，量出角就算得出面积。这件事 17 世纪初就有人知道，吉拉尔（Albert Girard）1629 年把它写进了书里。

在$K$不是常数的曲面上，三个角给出的只是$K$的积分，定不下面积。

三角形很小时，差别也很小。地面上边长$1$千米的等边三角形，内角和比$180^\circ$多不到百万分之一度。所以在工地上，尽可以当成$180^\circ$。

边界情况：$R$必须是边界围住的一块圆盘。圆柱面上取水平的一圈，在上面任取三点，分成三段。每一段都是测地线，每个接头处都是平角，三个角加起来是$3\pi$。

圆柱面上${K=0}$，看上去应该是$\pi$。可这一圈在圆柱面上围不出圆盘，定理管不到它。

### 总曲率

::anchor{id="def-total-curvature"}
设$S$是紧致（compact）的:term[正则曲面]{id="math.differential-geometry.regular-surface"}。把$S$切成有限块，每块落在一个:term[局部参数化]{id="math.differential-geometry.local-parametrization"}里，把各块上:term[高斯曲率]{id="math.differential-geometry.gaussian-curvature"}$K$的积分加起来，记作$\iint_SK\,\dd a$，叫作$S$的:term[总曲率]{id="math.differential-geometry.total-curvature"}（total curvature）。对曲面上带边界的一块$R$，$\iint_RK\,\dd a$叫作$R$的总曲率。

读法：每一小片地乘上那里的$K$，全加起来，看整张曲面一共弯了多少。

为什么这样定义：局部公式里和边界打交道的，不是哪一点的$K$，而是$K$在整块上的积分。$K$和面积都不随参数化变，积分又可以按块相加。所以怎样切，结果都一样。

边界情况：$K$可正可负，加的时候会抵消。平面上任何一块的总曲率都是$0$。半径为$a$的球面，总曲率是${\frac1{a^2}\cdot4\pi a^2=4\pi}$，和半径没有关系。要求紧致，是为了有限块就够，加得出一个数。

### 整体形式

球面的$4\pi$是凑巧吗？把整张曲面切成小三角形，每一块用局部公式，再全加起来，边界上的项会两两抵消。

先说清两边的词。$S$是$\R^3$里非空、紧致、连通（connected）的:term[正则曲面]{id="math.differential-geometry.regular-surface"}。它是$\R^3$的子空间，所以是豪斯多夫空间（Hausdorff space）。

每一点附近有:term[局部参数化]{id="math.differential-geometry.local-parametrization"}$\vb r$，$\vb r$和$\vb r^{-1}$都连续。参数平面上取一个小圆盘，它的像就是那一点附近与开圆盘同胚（homeomorphic）的一块。

所以$S$是[曲面与多边形粘合](lesson:math.topology.surfaces#def-surface)一节说的闭曲面（closed surface）。它有[欧拉示性数](lesson:math.topology.euler-characteristic#def-surface-chi)（Euler characteristic）$\chi(S)$：随便取一个剖分，数出来的${V-E+F}$。这里$E$、$F$数的是边和面，不是:term[第一基本形式]{id="math.differential-geometry.first-fundamental-form"}（first fundamental form）的系数。

::anchor{id="thm-gauss-bonnet"}
**定理（:term[高斯-博内定理]{id="math.differential-geometry.gauss-bonnet-theorem"}，Gauss–Bonnet theorem）**　设$S$是$\R^3$里非空、紧致、连通的正则曲面。那么$S$的:term[总曲率]{id="math.differential-geometry.total-curvature"}${\iint_SK\,\dd a=2\pi\chi(S)}$，$\chi(S)$是$S$的欧拉示性数。

读法：左边要一点一点量弯曲，右边只要数点、边、面。曲面整体弯了多少，由它的拓扑类型定。

:::proof
**证明思路**：取$S$的一个[三角剖分](lesson:math.topology.euler-characteristic#def-triangulation)（triangulation）。要它的边都是分段光滑的曲线，每个三角形都小到满足局部公式的条件。[拉多定理](lesson:math.topology.euler-characteristic#thm-rado)（Radó's theorem）只保证拓扑的三角剖分，边可以很不光滑。正则曲面上取得到这样好的一个，也是定理，这里不证。

设它有$V$个顶点、$E$条边、$F$个三角形。边不要求是:term[测地线]{id="math.differential-geometry.geodesic"}。对每个三角形写局部公式，外角写成$\pi$减内角，再全加起来。

边界上的项：每条边恰好是两个三角形的公共边。照拼两块时的道理，两次的$\kappa_g$都是朝自己那一块里面量的，正好相反，积分抵消。这里只用到朝哪一块里面，没有给整张$S$选定一侧，所以不用先假定它可定向（orientable）。

拐角上的项：每个三角形三个角，一共$3F$个，外角之和是$3\pi F$减去全部内角。围着一个顶点的各块，在切平面里恰好把一整圈分完，内角加起来是$2\pi$。全部内角一共是$2\pi V$。

右边是$2\pi F$。合起来，

$$
\iint_SK\,\dd a+3\pi F-2\pi V=2\pi F,\qquad\iint_SK\,\dd a=2\pi V-\pi F.
$$

每个三角形三条边，每条边属于两个三角形，所以${3F=2E}$。于是${-\pi F=2\pi F-3\pi F=2\pi F-2\pi E}$，代进去就是${2\pi(V-E+F)}$。

最后，[欧拉示性数与剖分无关](lesson:math.topology.euler-characteristic#thm-chi-invariant)。这是那一节的定理，那里也只给了思路。所以用这个特别的剖分数出的，就是$\chi(S)$。
:::

由[四种曲面的欧拉示性数](lesson:math.topology.euler-characteristic#thm-surface-chi)，与球面同胚的$S$总曲率是$4\pi$，与环面（torus）同胚的是$0$。同胚的闭曲面$\chi$相同，所以总曲率也相同，不管各自弯成什么样。

反过来看也有意思。左边的积分没有提剖分。所以证明里那种光滑的剖分，不论怎样取，数出的${V-E+F}$都一样。这是$\chi$与剖分无关的另一个理由，只是管不到边不光滑的剖分。

旁白：接上$g$个环面得到的闭曲面，:term[亏格]{id="math.topology.genus"}（genus）是$g$。它的欧拉示性数是${2-2g}$，见[连通和与曲面分类](lesson:math.topology.surface-classification#def-genus)。这样的正则曲面，总曲率是${4\pi(1-g)}$。每多一个洞，就少$4\pi$。

高斯 1827 年证的是测地三角形的情形。博内（Pierre Ossian Bonnet）1848 年把它推广到一般的边界。

### 定理管到哪里

改变形状：把球面按出一个光滑的坑，坑沿一带的$K$变了。只要仍是:term[正则曲面]{id="math.differential-geometry.regular-surface"}，它还与球面同胚，:term[总曲率]{id="math.differential-geometry.total-curvature"}就仍是$4\pi$。按动的那一片里，有的地方少了多少，别的地方就多出多少。

有棱有角：立方体的表面与球面同胚，却不是正则曲面。棱和顶点上没有切平面，$K$没有定义，定理管不到它。各个面的里面${K=0}$，要是只把有定义的地方加起来，会得到$0$，不是$4\pi$。缺的$4\pi$去了哪里，见第 6 题。

不紧致：圆柱面${x^2+y^2=1}$无限长，处处${K=0}$，积分是$0$。[主曲率、高斯曲率与平均曲率](lesson:math.differential-geometry.principal-curvatures)第 6 题的:term[悬链面]{id="math.calculus-of-variations.catenoid"}（catenoid）也与它同胚。那里算出$K$处处是负的，$|K|$的积分是$4\pi$。所以$K$的积分是$-4\pi$。

两张曲面同胚，积分却不同。去掉紧致这个条件，总和就不由拓扑类型定了。

带边界：半个球面、从曲面上剪下的一块圆盘，都不是闭曲面。整体形式管不到它们，要用带边界的公式。

## 几何图像

![三幅并排的图，图中的蓝色三角形三条边都是测地线。左图是从斜上方看的球面，画着经纬网，三角形的边往外鼓，三个角标着 94°、76°、79°，下面写着球面，K 大于 0，94 加 76 加 79 等于 249°。中图是正对着看的平面，画着正方形的格子，三角形的边是直线，三个角标着 53°、61°、66°，下面写着平面，K 等于 0，加起来等于 180°。右图是从斜上方看的马鞍面，画着格线，三角形贴在面上，三条边随着面弯，三个角标着 42°、45°、47°，下面写着马鞍面，K 小于 0，加起来等于 134°。](triangles.svg)

三个三角形的边都是:term[测地线]{id="math.differential-geometry.geodesic"}，都按曲面的式子算出来再画。球面上多出约$69^\circ$，马鞍面上少约$46^\circ$。差的就是三角形里$K$的积分，一个是正数，一个是负数。

标的角是在曲面上量的。平面是正对着画的，图上的角就和标的一样大。球面、马鞍面是斜着看的，图上的角和标的一般不一样大。

![左右两幅示意图。左图是两块弯边的三角形，左块涂蓝，右块涂绿，共用一条画粗的弯边。公共边的中点有两支箭头，垂直于这条边，一支指向左块里面，一支指向右块里面。沿公共边另有几支小箭头：左块一侧的朝上，右块一侧的朝下。下面写着：公共边，朝块内的方向相反，两次的积分抵消。右图是五块三角形围着一个顶点，顶点处五个角依次标着阿尔法 1 到阿尔法 5，下面写着：一个顶点周围，各块的内角加起来是 360°。](gluing.svg)

这是整体形式的证明里用到的两件事。左图里两块各沿自己的正向走，公共边上一上一下，朝块内的方向也相反。右图里围着顶点的各块，恰好把一圈分完。

![左右两幅图。左图是从斜上方看的环面，外半圈涂蓝色，越靠外圈颜色越浓；中间的洞周围的内半圈涂绿色，越靠内圈颜色越浓；分界是顶上的一圈虚线。下面写着：外半圈 K 大于 0，内半圈 K 小于 0，虚线是顶上那一圈，K 等于 0。右图是一条余弦曲线，横轴是绕管子的角 θ。横轴上方的一拱涂蓝色，标着正 4π，对着外圈 θ 等于 0；下方的一拱涂绿色，标着负 4π，对着内圈 θ 等于 π；两块一样大。下面写着：每转过一点 θ，那一圈细带的总曲率和余弦 θ 成正比。](torus-total.svg)

左图按例 2 的$K$给环面上色，蓝、绿各按自己最大的$|K|$定浓淡。内圈$K$的绝对值比外圈大，可内圈那边的面积小。右图把两样乘在一起，正负两块恰好一样大，见例 2。

## 例题

### 例 1　三个城市围住多大一片地

三个城市的经纬度取成：

- 北京：北纬$39.90^\circ$，东经$116.41^\circ$
- 莫斯科：北纬$55.76^\circ$，东经$37.62^\circ$
- 新加坡：北纬$1.35^\circ$，东经$103.82^\circ$

用三段大圆弧把它们两两连起来。把地球看成半径${a=6371}$千米的球，求三角形的三个角和面积。

**为什么想到这么做**：大圆弧是:term[测地线]{id="math.differential-geometry.geodesic"}，球面上$K$处处相同。由测地三角形的定理，三个角定下来，面积就定了。角可以由经纬度算。

**推导**：从球心指向三个城市的单位向量，由经纬度写得出，记作$\vb p$（北京）、$\vb q$（莫斯科）、$\vb w$（新加坡）。北京到莫斯科的大圆弧，在$\vb p$、$\vb q$张成的平面里，法向量是${\vb p\times\vb q}$。北京到新加坡的，法向量是${\vb p\times\vb w}$。两个法向量的夹角，就是北京处的角$\alpha$。

另外两个角同理，算得

$$
\alpha\approx115.897^\circ,\qquad\beta\approx36.821^\circ,\qquad\gamma\approx47.097^\circ,
$$

依次在北京、莫斯科、新加坡。加起来约$199.815^\circ$，多出$19.815^\circ$，合$0.3458$弧度。所以面积是

$$
a^2\cdot0.3458=6371^2\cdot0.3458\approx1.40\times10^7\ \mathrm{km}^2.
$$

这个三角形盖住的地方，约是中国陆地面积（约$960$万平方千米）的一倍半。

换一条不用角的路核对。每条边对着一个球心角，由两端单位向量的点积算出。对着北京、莫斯科、新加坡的三条边，球心角依次是

$$
x\approx1.3218,\qquad y\approx0.7019,\qquad z\approx0.9094.
$$

球面三角里有吕利耶公式（L'Huilier's formula），这里只引用，不证。记${h=\frac{x+y+z}2}$，多出的角$\delta$满足

$$
\tan\frac\delta4=\sqrt{\tan\frac h2\,\tan\frac{h-x}2\,\tan\frac{h-y}2\,\tan\frac{h-z}2}.
$$

代进去也得${\delta\approx0.3458}$弧度，和量角得到的一样。

要是把三条边的长度搬到平面上，由海伦公式（Heron's formula）算，面积只有约$1.22\times10^7$平方千米。球面往外鼓，同样长的三条边围住的地更多，多了约一成半。

### 例 2　轮胎的正负恰好抵消

把自行车的内胎看成环面：半径为$a$的圆，圆心绕轴走一个半径为$R$的圆，${0<a<R}$。这里$R$是长度，不是讲解里的那一块。不用整体形式，直接积分求它的:term[总曲率]{id="math.differential-geometry.total-curvature"}。外半圈和内半圈各贡献多少？

**为什么想到这么做**：[主曲率、高斯曲率与平均曲率](lesson:math.differential-geometry.principal-curvatures)例 2 已经算出$K$和$E,F,G$。只要乘上面积元，在整张环面上积分。算完再拿$2\pi\chi$核对。

**推导**：那里的参数是绕管子的角$\theta$和绕轴的角$\varphi$。${E=a^2}$，${F=0}$，${G=(R+a\cos\theta)^2}$，所以

$$
K=\frac{\cos\theta}{a(R+a\cos\theta)},\qquad\dd a=\sqrt{EG}\,\dd\theta\,\dd\varphi=a(R+a\cos\theta)\,\dd\theta\,\dd\varphi.
$$

这里$\dd a$是面积元，和半径$a$不是一回事。两式相乘，分母正好约掉：${K\,\dd a=\cos\theta\,\dd\theta\,\dd\varphi}$。外半圈是${-\frac\pi2\le\theta\le\frac\pi2}$，贡献是

$$
\int_0^{2\pi}\!\!\int_{-\pi/2}^{\pi/2}\cos\theta\,\dd\theta\,\dd\varphi=2\pi\cdot2=4\pi.
$$

内半圈是${\frac\pi2\le\theta\le\frac{3\pi}2}$，$\cos\theta$的积分是$-2$。它贡献$-4\pi$。加起来，总曲率是$0$。

环面的欧拉示性数是$0$，${2\pi\chi=0}$，对上了。结果里没有$R$和$a$：胎粗胎细，外圈贡献多少，内圈就扣掉多少。内圈弯得更厉害，面积却更小，两样乘起来恰好打平。

## 常见误区

- 「测地三角形的内角和超出$180^\circ$多少，只看它有多大，和画在哪张曲面上没有关系。」差的是$K$的积分，不只是面积。同样大的测地三角形，画在小球上比画在大球上超出得多。画在处处${K<0}$的曲面上，只要它围着一块圆盘，内角和还会不到$180^\circ$。
- 「球面上随便画一个三角形，内角和都超过$180^\circ$。」三条边都是大圆弧时它对，边可以随便弯时就不成立了。让三条边都往里凹，三个角可以都很小，加起来远不到$180^\circ$。这时$\kappa_g$的积分不是$0$，不能丢掉。
- 「:term[总曲率]{id="math.differential-geometry.total-curvature"}是$0$，曲面就处处是平的。」例 2 的内胎总曲率是$0$。可它的外圈$K$为正，内圈$K$为负，只在顶上、底下两圈为$0$。总数是$0$，说的只是正负抵消。
