---
id: math.differential-geometry.riemannian-metrics
title: |
  黎曼度量
goal: |
  会用黎曼度量（度规张量）计算流形上曲线的长度、向量的夹角和区域的体积，会升降指标，并知道不定度量的号差。
prerequisites: [math.differential-geometry.tensor-fields]
minutes: 118
summary: |
  每点给切空间一个内积，长度、夹角、体积就都能算。
status: reviewed
---

## 这一节要回答的问题

屏幕上并排两块颜色，亮度一样，红、绿、蓝三个数差了一点点，一眼就看得出不同。换一处颜色，三个数差得一样多，却怎么也分不开。

1942 年，麦克亚当（David L. MacAdam）量过这件事。他固定亮度，让人反复调一束光，去对上给定的颜色。每次调出来的都有一点偏差，画在颜色图上，散成一个椭圆。

他取了 25 种颜色。椭圆的大小、扁度、朝向各不相同。颜色之间的「距离」该怎样量，才和眼睛一致？

## 讲解

### 每种颜色一个椭圆

亮度固定以后，一种颜色用两个数$(x^1,x^2)$记下。从颜色$p$稍稍一动，变化是$(v^1,v^2)$。把$p$处的椭圆写成

$$
g_{11}(v^1)^2+2g_{12}\,v^1v^2+g_{22}(v^2)^2=1 .
$$

规定从中心走到椭圆上，算相差$1$个单位。小的色差按比例算，走到一半就是$\frac12$。这样，变化$v$的大小的平方，就是左边的式子。三个数$g_{11}$、$g_{12}$、$g_{22}$随颜色变。

曲面上见过这个式子。:term[第一基本形式]{id="math.differential-geometry.first-fundamental-form"}（first fundamental form）在每一点给出$E$、$F$、$G$，算的是:term[切向量]{id="math.differential-geometry.tangent-vector"}（tangent vector）长度的平方。写成有两个入口的$\mathrm I(v,w)$，它就是每个切平面上的一个[内积](lesson:math.linear-algebra.inner-product-spaces#def-inner-product)（inner product）。

两者的来历不同。曲面上的内积，是从空间的点积（dot product）搬来的。颜色没有放在哪个空间里，椭圆是直接量出来的。

:term[光滑流形]{id="math.differential-geometry.smooth-manifold"}（smooth manifold）上的切向量，到现在为止没有长短，也没有夹角。那就丢开外面的空间，直接给每一点配一个内积。

### 黎曼度量

内积吃两支箭，报一个数，对每支箭都是线性的。所以一点处的内积，是一个$(0,2)$型:term[张量]{id="math.differential-geometry.tensor"}（tensor）。每点配一个，分量都光滑，就是:term[张量场]{id="math.differential-geometry.tensor-field"}（tensor field）。

::anchor{id="def-riemannian-metric"}
设$M$是:term[光滑流形]{id="math.differential-geometry.smooth-manifold"}，$g$是$M$上的$(0,2)$型张量场。如果在每一点$p$，对任意$v,w\in T_pM$都有${g(v,w)=g(w,v)}$，并且${v\ne0}$时${g(v,v)>0}$，就说$g$是$M$上的:term[黎曼度量]{id="math.differential-geometry.riemannian-metric"}（Riemannian metric），也叫度规张量、度规（metric tensor）。$M$连同$g$叫作黎曼流形（Riemannian manifold）。

读法：每一点的:term[切空间]{id="math.differential-geometry.tangent-space"}（tangent space）各有一个内积，分量随点光滑地变。

在一张:term[坐标卡]{id="math.differential-geometry.chart"}（coordinate chart）里，${g_{ij}=g(\partial_i,\partial_j)}$，所以${g(v,w)=g_{ij}v^iw^j}$。两个入口喂同一个:term[切向量]{id="math.differential-geometry.tangent-vector"}时报的数，记作$\dd s^2$：

$$
\dd s^2=g_{ij}\,\dd x^i\,\dd x^j .
$$

二维时展开，是${g_{11}(\dd x^1)^2+2g_{12}\,\dd x^1\dd x^2+g_{22}(\dd x^2)^2}$。对称矩阵由它的二次型（quadratic form）定下，见[极化恒等式](lesson:math.linear-algebra.quadratic-forms#thm-polarization)（polarization identity）。所以给出$\dd s^2$，就给出了$g$。

为什么这样定义：

- 对称：两个向量不分先后。
- 正定（positive definite）：每支不是零的箭，都有正的长度。
- 光滑：沿曲线走，速度的大小连续地变，才好积分。以后还要对$g_{ij}$求导。

矩阵$(g_{ij})$正定，所以可逆。逆矩阵（inverse matrix）的元素记作$g^{ij}$，满足${g^{ik}g_{kj}=\delta^i_j}$。

三个例子：

- :term[正则曲面]{id="math.differential-geometry.regular-surface"}（regular surface）的:term[第一基本形式]{id="math.differential-geometry.first-fundamental-form"}。
- $\R^n$的点积，直角坐标里${g_{ij}=\delta_{ij}}$。
- 颜色图上由椭圆定出的$g$，只要椭圆随颜色光滑地变。

反例：平面上的${x^2\,\dd x^2+\dd y^2}$。在$y$轴的各点，它对$\partial_x$报$0$，不正定。去掉$y$轴，在剩下的部分上它是黎曼度量。

边界情况：同一个流形能配许多种黎曼度量。颜色图也可以配${(\dd x^1)^2+(\dd x^2)^2}$，那是拿尺子在图上量。配哪一个，要看想量什么。

每个光滑流形上都有黎曼度量。这是定理，这里不证。要把各张卡上的内积拼成一个，工具以后在[定向与流形上的积分](lesson:math.differential-geometry.integration-on-manifolds)里讲。

拓扑里的[度量](lesson:math.topology.metric-spaces#def-metric)，量的是两点的距离。黎曼度量在一点处量箭。名字像，不是一回事，后面会由箭的长短造出两点的距离。

### 曲线的长度

一片河滩，离水边越近，泥越深。设一个模型：离水边$y$千米处，人每小时走$y$千米。取水边作$x$轴。

走很短的一段$(\dd x,\dd y)$，用时的平方是$\frac{\dd x^2+\dd y^2}{y^2}$。把用时当作长度，河滩上就有了一个:term[黎曼度量]{id="math.differential-geometry.riemannian-metric"}。

::anchor{id="def-hyperbolic-half-plane"}
平面上${y>0}$的点组成的:term[光滑流形]{id="math.differential-geometry.smooth-manifold"}，配上黎曼度量${\dd s^2=\frac{\dd x^2+\dd y^2}{y^2}}$，叫作:term[双曲半平面]{id="math.differential-geometry.hyperbolic-half-plane"}（hyperbolic half-plane）。

读法：同样一支箭，画得离$x$轴越近，算得越长。$x$轴不在里面，那里分母是$0$。名字来自双曲几何（hyperbolic geometry）：在那种几何里，过直线外一点，不止一条直线和它不相交。以后几节常拿这个半平面当例子。

::anchor{id="def-piecewise-smooth"}
设$M$是光滑流形。连续映射${\gamma:[a,b]\to M}$，如果能把$[a,b]$分成有限段，使$\gamma$在每一段上都等于一条光滑曲线的一截，就叫作分段光滑曲线（piecewise smooth curve）。这里的光滑曲线，是从包含那一段的开区间到$M$的:term[光滑映射]{id="math.differential-geometry.smooth-map"}（smooth map）。

读法：有限次拐弯，拐弯之间光滑，直到每段的两端。[空间曲线](lesson:math.vector-calculus.space-curves#def-tangent-vector)那里还要求速度不为零，这里不要求，可以停，也可以掉头。

::anchor{id="thm-length-angle"}
**定理（长度和夹角）**　设$g$是$M$上的黎曼度量。(1) 分段光滑曲线${\gamma:[a,b]\to M}$的长度规定为${L(\gamma)=\int_a^b\sqrt{g(\gamma'(t),\gamma'(t))}\,\dd t}$，它和参数无关：若$\varphi$光滑，把$[c,d]$一一对应到$[a,b]$，则${L(\gamma\circ\varphi)=L(\gamma)}$。(2) 对$p$处两个不为零的:term[切向量]{id="math.differential-geometry.tangent-vector"}$v$、$w$，恰有一个${\beta\in[0,\pi]}$满足${\cos\beta=\frac{g(v,w)}{\sqrt{g(v,v)\,g(w,w)}}}$，它叫作$v$、$w$的夹角。

读法：把每一刻的快慢加起来，就是路长。走得快些、慢些，或者倒着走，路长都一样。

:::proof
**证明**：(1) 由链式法则（chain rule），新曲线的速度是

$$
(\gamma\circ\varphi)'(u)=\varphi'(u)\,\gamma'(\varphi(u)).
$$

所以速度的长度乘了$\lvert\varphi'(u)\rvert$。$\varphi$连续、一一对应，所以是单调的，$\varphi'$不变号。换元${t=\varphi(u)}$，两个积分相等。

(2) 每个:term[切空间]{id="math.differential-geometry.tangent-space"}是内积空间（inner product space）。由[柯西-施瓦茨不等式](lesson:math.linear-algebra.inner-product-spaces#thm-cauchy-schwarz)（Cauchy-Schwarz inequality），右边的比在$-1$和$1$之间。余弦在$[0,\pi]$上把每个这样的值恰好取一次。
:::

在一张:term[坐标卡]{id="math.differential-geometry.chart"}里算，被积函数是$\sqrt{g_{ij}\,(x^i)'(x^j)'}$。用在曲面上，就是[以前的公式](lesson:math.differential-geometry.first-fundamental-form#thm-length-angle-area)。

把$g$乘一个处处为正的函数，夹角不变，因为上下约掉了。双曲半平面是平面的点积乘$\frac1{y^2}$，所以图上量出的角就是真的角，长度却不是。

### 不要求正定

狭义相对论（special relativity）里的:term[时空间隔]{id="physics.special-relativity.spacetime-interval"}（spacetime interval），像长度的平方，却带着负号。取光速为$1$，只留一个空间方向，得到$\R^2$上的${\dd t^2-\dd x^2}$。

它对称，分量光滑，只是不正定。$\partial_t$喂两次，报$1$。$\partial_x$报$-1$。${\partial_t+\partial_x}$报$0$。

那么正定还剩下什么要留住？看$\dd t^2$：它让$\partial_x$和任何向量配，都报$0$，空间方向就完全量不出来。要排除的是这一种。

::anchor{id="def-pseudo-metric"}
设$g$是:term[光滑流形]{id="math.differential-geometry.smooth-manifold"}$M$上对称的$(0,2)$型:term[张量场]{id="math.differential-geometry.tensor-field"}。如果在每一点$p$，$g$都是非退化的（nondegenerate），也就是说，和$T_pM$的每个向量配都报$0$的，只有零向量，就说$g$是$M$上的:term[伪黎曼度量]{id="math.differential-geometry.pseudo-riemannian-metric"}（pseudo-Riemannian metric），也简称度规。若$g$是度规，并且在每一点$p$，$T_pM$里既有使${g(v,v)>0}$的$v$，又有使${g(v,v)<0}$的$v$，$g$就叫作:term[不定度规]{id="math.differential-geometry.indefinite-metric"}（indefinite metric），也叫不定度量。

读法：非退化，就是没有哪个方向是$g$完全看不见的。不定，就是在每一点，有的方向报正数，有的方向报负数。

在坐标里，$v$和每个向量配都报$0$，就是${g_{ij}v^i=0}$。这组方程只有零解，当且仅当${\det(g_{ij})\ne0}$。所以逆矩阵$g^{ij}$照样有。

正定推出非退化：不为零的$v$，和自己配就不是$0$。所以:term[黎曼度量]{id="math.differential-geometry.riemannian-metric"}是伪黎曼度量的一种。

边界情况：平面上的${-\dd x^2-\dd y^2}$是度规，取不到正值，所以既不是黎曼度量，也不是不定度规。$\R^3$上的${\dd t^2-\dd x^2}$，第三个坐标是$y$，正值、负值都取得到。可是$\partial_y$和每个向量配都报$0$，所以这个张量场是退化的，连度规都不是。

从这里起，单说「度规」时，不管正定不正定。要正定，就写「黎曼度量」。已经说明是哪一个黎曼度量以后，也简称「度量」。拓扑里的度量，每次都写明。

::anchor{id="def-signature"}
设$g$是$n$维光滑流形上的度规。在一点处取:term[切空间]{id="math.differential-geometry.tangent-space"}的一组基（basis），$g(v,v)$是分量的二次型。由[惯性定理](lesson:math.linear-algebra.quadratic-forms#thm-inertia)（Sylvester's law of inertia），无论怎样换基把它化成平方和，正项的个数$n_+$、负项的个数$n_-$都不变。$(n_+,n_-)$叫作$g$在这一点的:term[号差]{id="math.differential-geometry.metric-signature"}（signature），也可以写成一排正负号，如$(+,-,-,-)$。

非退化，所以没有系数是$0$的项，${n_++n_-=n}$。黎曼度量的号差是$(n,0)$。不定度规，就是$n_+$、$n_-$处处都不为零的度规。

讲惯性定理的那一节，还把个数之差叫作符号差，英文也是 signature。这里说的是一对数。知道$n$时，两种说法能互相算出来。

::anchor{id="def-lorentzian-metric"}
设${n\ge2}$。$n$维光滑流形上的度规，如果号差处处是$(1,n-1)$，或者处处是$(n-1,1)$，就叫作:term[洛伦兹度规]{id="math.differential-geometry.lorentzian-metric"}（Lorentzian metric）。

为什么两种都算：把$g$换成$-g$，两个数对调，说的是同一件事。[狭义相对论](lesson:physics.special-relativity.four-vectors#def-minkowski-metric)那里的:term[闵可夫斯基度规]{id="physics.special-relativity.minkowski-metric"}（Minkowski metric）取$(+,-,-,-)$，许多书取$(-,+,+,+)$。这里的例子跟着前一种，时间那一项是正的。

洛伦兹度规都是不定度规，因为${n\ge2}$，正项、负项都至少有一个。反过来不对。四维流形上号差处处是$(2,2)$的度规，是不定度规，不是洛伦兹度规。

不为零的向量，按$g(v,v)$为正、为负、为零分成三类。照这种约定，它们在相对论里依次叫作:term[类时]{id="physics.special-relativity.timelike"}（timelike）、:term[类空]{id="physics.special-relativity.spacelike"}（spacelike）、:term[类光]{id="physics.special-relativity.lightlike"}（lightlike）的。

### 一点处的标准样子

::anchor{id="thm-orthonormal-frame"}
**定理（一点处的标准形）**　设$g$是$n$维:term[光滑流形]{id="math.differential-geometry.smooth-manifold"}$M$上的:term[度规]{id="math.differential-geometry.pseudo-riemannian-metric"}，在点$p$的:term[号差]{id="math.differential-geometry.metric-signature"}是$(n_+,n_-)$。则有含$p$的:term[坐标卡]{id="math.differential-geometry.chart"}，使矩阵$(g_{ij})$在$p$处是对角的，对角元先是$n_+$个$1$，再是$n_-$个$-1$。$g$是:term[黎曼度量]{id="math.differential-geometry.riemannian-metric"}时，就是${g_{ij}(p)=\delta_{ij}}$。

读法：坐标挑得好，单看一点，号差相同的度规都长得一样。在颜色图上，就是把一个椭圆拉成正圆。

:::proof
**证明**：任取含$p$的一张坐标卡，$g$在$p$处的矩阵记作$S$。由[主轴定理](lesson:math.linear-algebra.quadratic-forms#thm-principal-axes)（principal axis theorem），有正交矩阵（orthogonal matrix）$Q$使${Q^{\mathsf T}SQ}$是对角的。对角元是$S$的特征值（eigenvalue），都不为$0$。

把$Q$的每一列除以对应特征值的绝对值的平方根，再调一调次序，得到可逆矩阵$A$。这时${A^{\mathsf T}SA}$的对角元都是$1$或$-1$，正的排在前面。由惯性定理，正的有$n_+$个，负的有$n_-$个。

令${x^i-x^i(p)=A^i{}_a\,\bar x^a}$。这是可逆的一次换算，$\bar x^a$也是坐标。由[张量的换法](lesson:math.differential-geometry.tensor-fields#thm-tensor-change)，新的矩阵是${A^{\mathsf T}SA}$。
:::

这张卡在$p$处的:term[坐标基]{id="math.differential-geometry.coordinate-basis"}（coordinate basis），两两垂直，每支和自己配报$1$或$-1$。这样的一组基叫作正交规范基（orthonormal basis），正定时就是线性代数里的那一种。

定理只管一点。在这张卡里，附近各点的$g_{ij}$一般还是跟着点变。要在一小片上处处都是标准样子，常常做不到。球面的一片就不行，见[第一基本形式](lesson:math.differential-geometry.first-fundamental-form)第 7 题。

::anchor{id="thm-signature-constant"}
**定理（号差沿曲线不变）**　设$g$是光滑流形$M$上的度规。若$M$的两点有连续的曲线相连，则$g$在这两点的号差相同。

读法：一路走过去，正项不会半路变成负项。要变，中间总有一处要经过$0$，那里就退化了。写成证明如下。

:::proof
**证明**：任取曲线上的一点$p$，取它的标准样子的坐标。$g_{ij}$是连续的。所以在$p$附近，每个分量和它在$p$处的值，差不超过$\frac1{2n}$。

设$v$只有前$n_+$个分量可以不为零。在$p$处${g(v,v)=\sum_i(v^i)^2}$。在附近的点，差出来的至多是

$$
\frac1{2n}\Bigl(\sum_i\lvert v^i\rvert\Bigr)^2\le\frac12\sum_i(v^i)^2 .
$$

所以在附近的点，$g$在这$n_+$维的空间上仍然正定。负项的方向张成的空间和它只交于零向量，所以负项至多$n_-$个。同理，正项至多$n_+$个。两者加起来是$n$，所以都恰好相等。

于是沿着连续的曲线走，$n_+$在每一刻的附近都不变。它是连续函数，又只取整数值。由[介值定理](lesson:math.calculus.closed-interval-properties#thm-intermediate-value)（intermediate value theorem），它是常数。
:::

### 升降指标

两个下标不能直接配对求和，得先把一个搬到上面。[张量场](lesson:math.differential-geometry.tensor-fields#def-contraction)那一节说这要用:term[度规]{id="math.differential-geometry.pseudo-riemannian-metric"}。现在有了。

::anchor{id="def-raise-lower"}
设$g$是度规，$g^{ij}$是$(g_{ij})$的逆矩阵的元素。由:term[切向量]{id="math.differential-geometry.tangent-vector"}$v$得到:term[余切向量]{id="math.differential-geometry.cotangent-vector"}（cotangent vector）${v_i=g_{ij}v^j}$，叫作降指标（lowering an index）。由余切向量$\omega$得到切向量${\omega^i=g^{ij}\omega_j}$，叫作升指标（raising an index），两者合称:term[升降指标]{id="math.differential-geometry.raising-lowering"}（raising and lowering indices）。:term[张量]{id="math.differential-geometry.tensor"}的指标也这样一个一个地升降，降一个上标就和$g_{ij}$配对求和，升一个下标就和$g^{ij}$配对求和，别的指标不变，左右的位置也不动，例如${T_{ij}=g_{ik}T^k{}_j}$，${T^{ij}=g^{jk}T^i{}_k}$。

读法：$v_i$是规则${w\mapsto g(v,w)}$的分量，也就是拿$v$去和别的箭配。

$\omega^i$真是切向量的分量吗？记$J$的元素是$\pdv{x^i}{\bar x^a}$，$i$管行。

换坐标时，$g$的矩阵变成$J^{\mathsf T}gJ$。它的逆是$J^{-1}g^{-1}(J^{-1})^{\mathsf T}$，正是$(2,0)$型的换法。所以$g^{ij}$是$(2,0)$型张量，和$\omega_j$配掉一个指标，剩下切向量。

先降再升，回到原来：${g^{ij}g_{jk}v^k=v^i}$。所以取定了度规，切向量和余切向量就一一对应。内积也有了短的写法：

$$
g(v,w)=v_iw^i=v^iw_i .
$$

$v^iw^i$不合法，把其中一个降下来就合法了，得到的正是内积。[张量场与指标记号](lesson:math.differential-geometry.tensor-fields)第 7 题的$g_{ij}D^{ij}$，现在写成$D^i{}_i$。把$g_{kl}$的两个下标都升上去，得到${g^{ik}g^{jl}g_{kl}=g^{ij}}$，和逆矩阵的记号正好一致。

升降以后，数一般会变。点积在直角坐标里是$\delta_{ij}$，$v_i$和$v^i$的数相同，所以以前不必分。

在极坐标（polar coordinates）里，${\dd s^2=\dd\rho^2+\rho^2\,\dd\psi^2}$，于是${v_\psi=\rho^2v^\psi}$。$v$是质点的速度时，$v^\psi$是每秒转过的弧度。$v_\psi$是绕原点的:term[角动量]{id="physics.newtonian-mechanics.angular-momentum"}（angular momentum）除以质量。在${\dd t^2-\dd x^2}$里，${v_t=v^t}$，${v_x=-v^x}$。

左右的位置为什么不能动：$T^k{}_j$的上标降下来，占的还是第一个入口。$T_{ij}$和$T_{ji}$一般不相等，次序一乱，就认不出哪个是哪个。

边界情况：换一个度规，同一个$v$降出来的$v_i$一般也变。所以要升降，得先说明用哪个度规。把$g$换成$-g$，升降一次的结果就变号，升降两次又变回来。

### 梯度

[余切空间与 1 形式](lesson:math.differential-geometry.cotangent-spaces#def-df)留下一句话：有了长度和夹角，流形上才有梯度。:term[函数的微分]{id="math.differential-geometry.differential-of-function"}（differential of a function）$\dd f$吃箭报数，用不着长度。要把它变成一支箭，就得升指标。

::anchor{id="def-gradient"}
设$g$是$M$上的:term[度规]{id="math.differential-geometry.pseudo-riemannian-metric"}，$f$是$M$上的光滑函数。把$\dd f$的指标升上去，得到的:term[向量场]{id="math.differential-geometry.vector-field"}（vector field）叫作$f$的梯度（gradient），记作$\nabla f$，分量是${(\nabla f)^i=g^{ij}\partial_jf}$。也就是说，对每一点的每个:term[切向量]{id="math.differential-geometry.tangent-vector"}$v$，都有${g(\nabla f,v)=\dd f(v)}$。

读法：梯度是这样一支箭，拿它和别的箭配，报的就是$f$沿那支箭的变化率。非退化保证恰好有一支。$\R^n$用点积、取直角坐标时，它的分量就是各个偏导数，和[多变量微积分的梯度](lesson:math.vector-calculus.gradient#def-gradient)一样。

::anchor{id="thm-gradient-steepest"}
**定理（梯度指向上升最快的方向）**　设$g$是:term[黎曼度量]{id="math.differential-geometry.riemannian-metric"}，$\dd f$在$p$处不为零，记${\lvert\nabla f\rvert=\sqrt{g(\nabla f,\nabla f)}}$。则在$p$处长度为$1$的切向量里，使$\dd f(v)$最大的恰有一个，是${v=\frac{\nabla f}{\lvert\nabla f\rvert}}$，这时${\dd f(v)=\lvert\nabla f\rvert}$。

:::proof
**证明**：$\dd f$不为零，所以$\nabla f$不为零。$v$的长度是$1$时，由柯西-施瓦茨不等式，

$$
\dd f(v)=g(\nabla f,v)\le\lvert\nabla f\rvert .
$$

等号只在$v$是$\nabla f$的正数倍时成立。长度是$1$的正数倍只有一个。
:::

[余切空间与 1 形式](lesson:math.differential-geometry.cotangent-spaces)开头的天气图，有两支垂直于等压线的箭。它们各照图上的长度画，所以对不上。带上地面的度规，两张图算出的是同一支箭。

换一个黎曼度量，$\dd f$不变，最快的方向却可能变，例 3 就靠这一点。

### 两点的距离

[第一基本形式](lesson:math.differential-geometry.first-fundamental-form)那一节，把曲面上两点的距离规定为曲线长度的下确界（infimum）。那里说它满足拓扑里度量的条件，没有证。现在对流形来证。

::anchor{id="thm-metric-distance"}
**定理（黎曼距离，Riemannian distance）**　设$g$是:term[光滑流形]{id="math.differential-geometry.smooth-manifold"}$M$上的:term[黎曼度量]{id="math.differential-geometry.riemannian-metric"}，并且$M$的任意两点都有分段光滑曲线相连。令$d(p,q)$为从$p$到$q$的分段光滑曲线的长度的下确界。则$d$是$M$上拓扑意义的度量（metric），满足[度量空间](lesson:math.topology.metric-spaces#def-metric)的三条，并且由$d$定出的开集（open set），恰好就是$M$原来的开集。

读法：一点一点地会量箭，就会量两点有多远，而且量出的远近和流形原来的远近合得上。

任意两点有曲线相连，对流形来说，就是拓扑里的:term[连通]{id="math.topology.connected"}（connected）。理由是，从一点走得到的点组成开集，走不到的点也组成开集。

:::proof
**证明思路**：倒着走，长度不变，所以$d$对称。两条曲线可以首尾相接，所以有三角不等式（triangle inequality）。

难的是${d(p,q)=0}$推出${p=q}$。两点不同时，就算每条曲线的长度都是正的，下确界也可能是$0$。所以要给长度找一个正的下界。

在$p$处取${g_{ij}(p)=\delta_{ij}}$的坐标。$g_{ij}$连续，所以在$p$附近

$$
\frac12\sum_i(v^i)^2\le g(v,v)\le\frac32\sum_i(v^i)^2 .
$$

于是在坐标的小球里，真的长度不小于坐标长度的$\frac1{\sqrt2}$倍。要走到球外的点，坐标长度至少走一个半径。这里要用$M$是豪斯多夫空间（Hausdorff space），保证曲线真的要走到球边才出得去。

右边的不等式说，坐标挨得近，距离也近。两边合起来，两种开集就相同。完整的见第 5 题。
:::

放在空间里的曲面，$d$是沿着曲面走的距离，不是穿过空间的弦长。

边界情况：下确界不一定取得到。平面去掉原点，用点积。原点两侧的$(-1,0)$和$(1,0)$，距离是$2$，因为贴着原点绕过去，多走的路可以任意少。可是没有哪条曲线恰好长$2$，那得穿过原点。

### 体积元

曲面上一块的面积，是$\sqrt{EG-F^2}$对参数的积分。根号里的正是矩阵$(g_{ij})$的行列式（determinant）。维数高了，照样写。

::anchor{id="thm-volume-element"}
**定理（:term[体积元]{id="math.differential-geometry.volume-element"}，volume element）**　设$g$是$n$维:term[光滑流形]{id="math.differential-geometry.smooth-manifold"}$M$上的:term[度规]{id="math.differential-geometry.pseudo-riemannian-metric"}。在每张:term[坐标卡]{id="math.differential-geometry.chart"}里，记$\lvert g\rvert$为$\det(g_{ij})$的绝对值，把$\sqrt{\lvert g\rvert}\,\dd x^1\cdots\dd x^n$叫作体积元。设$D$在两张卡相交的部分里，在两边的坐标里都是重积分算得出的有界闭区域，函数$f$在$D$上连续。则${\int_Df\sqrt{\lvert g\rvert}\,\dd x^1\cdots\dd x^n=\int_Df\sqrt{\lvert\bar g\rvert}\,\dd\bar x^1\cdots\dd\bar x^n}$。

::anchor{id="def-volume"}
设$g$是$n$维光滑流形上的度规，$\lvert g\rvert$是$\det(g_{ij})$的绝对值。设$D$整个在一张坐标卡里，在它的坐标里是重积分算得出的有界闭区域。$\int_D\sqrt{\lvert g\rvert}\,\dd x^1\cdots\dd x^n$叫作$D$按$g$算的体积（volume），二维时叫作面积。换一张合这些条件的卡，算出的数相同。

读法：在一点处取标准样子的坐标，$\sqrt{\lvert g\rvert}$是$1$，小方块的体积就是各边相乘。换到别的坐标，它补上换算带来的倍数。

:::proof
**证明**：换法写成矩阵是${\bar g=J^{\mathsf T}gJ}$，$J$的元素是$\pdv{x^i}{\bar x^a}$。两边取行列式，再取绝对值、开平方：

$$
\det\bar g=(\det J)^2\det g,\qquad \sqrt{\lvert\bar g\rvert}=\lvert\det J\rvert\sqrt{\lvert g\rvert} .
$$

重积分的[换元公式](lesson:math.vector-calculus.change-of-variables#thm-change-of-variables)（change of variables formula）说，把$\dd x^1\cdots\dd x^n$换成$\lvert\det J\rvert\,\dd\bar x^1\cdots\dd\bar x^n$，积分不变。代进去就是要证的式子。那里写的是两个、三个变量。$n$个变量时一样，这是定理，这里不证。
:::

两处绝对值各有用处。换算的$\det J$可以是负的，例如对调两个坐标。$\det g$也可以是负的，:term[号差]{id="math.differential-geometry.metric-signature"}里负号有奇数个时就是，$(+,-,-,-)$正是这样。

例子：平面的极坐标里，$\sqrt{\lvert g\rvert}$是$\rho$，就是二重积分里熟悉的那个因子。:term[双曲半平面]{id="math.differential-geometry.hyperbolic-half-plane"}上，它是$\frac1{y^2}$。

边界情况：$\sqrt{\lvert g\rvert}$自己不是流形上的函数。换一张卡，同一点的数就变，平面上它可以是$1$，也可以是$\rho$。连同$\dd x^1\cdots\dd x^n$一起，才和坐标无关。

### 等距

::anchor{id="def-isometry"}
设$M$、$N$是:term[光滑流形]{id="math.differential-geometry.smooth-manifold"}，$g$、$h$分别是它们的:term[度规]{id="math.differential-geometry.pseudo-riemannian-metric"}，${F:M\to N}$是:term[微分同胚]{id="math.differential-geometry.diffeomorphism"}（diffeomorphism）。如果${F^*h=g}$，也就是对每个$p\in M$和任意$v,w\in T_pM$都有${h(\dd F_p(v),\dd F_p(w))=g(v,w)}$，就说$F$是:term[等距]{id="math.differential-geometry.isometry"}（isometry）。

读法：把箭送过去，两两的内积一点不变。所以只由度规算出的东西，如体积，两边都一样。只会量这些的人，分不出自己在哪一边。

例子：把$(\rho,\psi)$当作平面的直角坐标，取${\rho>0}$、${0<\psi<2\pi}$的一条。给它配上${\dd\rho^2+\rho^2\,\dd\psi^2}$。极坐标把它等距地送到平面，盖住去掉一条射线以后的部分。两边画出来很不像，量起来是同一个东西。

反例：平面用点积，${(x,y)\mapsto(2x,y)}$不是等距。把点积:term[拉回]{id="math.differential-geometry.pullback"}（pullback）来，得到的是${4\,\dd x^2+\dd y^2}$。

曲面的:term[局部等距]{id="math.differential-geometry.local-isometry"}（local isometry），[以前](lesson:math.differential-geometry.first-fundamental-form#def-local-isometry)用另一种说法。它把曲面的一块一一对应过去，曲线的长度不变。两种说法这样接上。

::anchor{id="thm-isometry-length"}
**定理（等距和曲线的长度）**　设$g$、$h$是:term[黎曼度量]{id="math.differential-geometry.riemannian-metric"}，${F:M\to N}$是微分同胚。则$F$是等距，当且仅当对$M$的每条分段光滑曲线$\gamma$，$F\circ\gamma$和$\gamma$一样长。

:::proof
**证明**：$F$是等距时，两条曲线每一刻的速度一样长，积分相等。反过来，设长度都不变。任取一点$p$和那里的:term[切向量]{id="math.differential-geometry.tangent-vector"}$v$。取一条光滑曲线，${t=0}$时过$p$，速度是$v$。

从$p$出发走到时刻$t$，两边的路长相等。在${t=0}$处求导，就知道$\dd F_p(v)$和$v$一样长。由极化恒等式，长度的平方定下内积，所以${F^*h=g}$。
:::

这里先假定了$F$是微分同胚，以前的定义没有要求可导。去掉这个假定，要用更深的结果：黎曼流形之间保持距离的双射（bijection），一定是光滑的等距。这是迈尔斯（Sumner Myers）和斯廷罗德（Norman Steenrod）1939 年的定理，这里不证。

### 度规不定时，哪些还成立

逐条对一遍，例子都用$\R^2$上的${\dd t^2-\dd x^2}$。

只用到非退化的，都照样成立：

- 内积为零，叫作垂直。
- 一点处的标准样子，:term[号差]{id="math.differential-geometry.metric-signature"}沿曲线不变。
- :term[升降指标]{id="math.differential-geometry.raising-lowering"}，梯度的定义。
- :term[体积元]{id="math.differential-geometry.volume-element"}，:term[等距]{id="math.differential-geometry.isometry"}的定义。

下面几条用到了正定，要改，或者没有了：

- 曲线的长度。$g(\gamma',\gamma')$可以是负的，开不出根号。它一路上不变号时，用$\sqrt{\lvert g(\gamma',\gamma')\rvert}$来积，结果仍和参数无关。相对论里一路为正时，积出的是:term[固有时]{id="physics.special-relativity.proper-time"}（proper time），也就是随身带的钟走过的时间。
- 夹角。取${v=\partial_t}$，${w=2\,\partial_t+\sqrt3\,\partial_x}$。${g(v,v)=g(w,w)=1}$，${g(v,w)=2}$，没有哪个角的余弦是$2$。
- 上升最快的方向。取${f=x}$，${\nabla f=-\partial_x}$，沿它走，$f$反而减少。
- 距离和最短。只沿${x+t}$不变、${x-t}$不变的两种方向走折线，每一小段的长度都是$0$。任意两点都能这样连起来，下确界总是$0$，不成距离，也谈不上哪条路最短。
- 处处存在。:term[黎曼度量]{id="math.differential-geometry.riemannian-metric"}每个流形上都有。:term[洛伦兹度规]{id="math.differential-geometry.lorentzian-metric"}不然，球面上就没有。这是定理，这里不证。

## 几何图像

![一幅图，横着的粗线是水边，标着「水边（x 轴）」，左端一根竖轴标出离水边 1 到 5 千米。左侧从上往下一列五个圆，中心离水边 4.8、2.4、1.2、0.6、0.3，一个比一个小，每个的半径是上一个的一半，上方写着「一样大的圆」。中间两个圆点 A 和 B，都在离水边 3 千米处，相距 8 千米。连接它们的虚线是水平的，标着「直走」。另一条强调色的实线是从 A 往上绕到 B 的圆弧，最高处离水边 5 千米，标着「绕上去」。右侧一条竖线，上面有五个刻度，离水边 5、2.5、1.25、0.625、0.3125，越往下挨得越近，上方写着「每格一样长」。](half-plane.svg)

:term[双曲半平面]{id="math.differential-geometry.hyperbolic-half-plane"}，也就是河滩。左边每个圆，由从中心出发、长度都是$\frac14$的箭围成。算出来一样长的箭，越靠近水边，画得越短。

右边竖线上，相邻两个刻度之间走的时间一样。刻度往下越来越密，永远到不了水边。中间的两条路在例 1 里算。

## 例题

### 例 1　走过河滩

照讲解里的模型，离水边$y$千米处每小时走$y$千米。用时（小时）就是:term[双曲半平面]{id="math.differential-geometry.hyperbolic-half-plane"}里的长度。

(1) 从离水边$1$千米处笔直走向水边，走到离水边$\varepsilon$千米处要多久？走得到水边吗？

(2) 从$A(-4,3)$走到$B(4,3)$。平行于水边直走，要多久？改走圆弧，圆心在原点，半径是$5$，要多久？

**为什么想到这么做**：先写出路线的参数，再照长度的公式积分。圆弧用角作参数，离水边的距离就是$5\sin\theta$，正好和分母约掉一部分。

**推导**：(1) $x$不变，只有$y$在变，

$$
L=\int_\varepsilon^1\frac{\dd y}y=\ln\frac1\varepsilon .
$$

$\varepsilon$越小，用时越长，没有上限。所以走不到水边。走到离水边$10$米处，约要$4.6$小时。

(2) 直走时，离水边一直是$3$千米。走$8$千米，用${\frac83\approx2.67}$小时。

圆弧写成${x=-5\cos\theta}$，${y=5\sin\theta}$。$\theta$每增加$1$，图上走$5$。除以$5\sin\theta$，被积函数是$\frac1{\sin\theta}$。

$A$处的参数记作$\theta_0$，这时${\sin\theta_0=\frac35}$，${\cos\theta_0=\frac45}$。$B$处的参数是${\pi-\theta_0}$。

$\frac1{\sin\theta}$的一个原函数是$\ln\tan\frac\theta2$。又

$$
\tan\frac{\theta_0}2=\frac{\sin\theta_0}{1+\cos\theta_0}=\frac13,\qquad \tan\frac{\pi-\theta_0}2=3 .
$$

所以用时是${\ln3-\ln\frac13=2\ln3\approx2.20}$小时。

圆弧画出来长约$9.27$千米，比直走多一千多米，却早到将近半小时。离水边远，走得快。图上直的路不一定短。这条弧是不是所有路里最快的，见第 6 题。

### 例 2　同样差一克

反复称同一样东西，每次的读数不全一样，围着平均值$\mu$散开。散得多开用:term[标准差]{id="math.probability.standard-deviation"}（standard deviation）$\sigma$来量，$\sigma$越小，秤越精密。

设读数服从:term[正态分布]{id="math.probability.normal-distribution"}（normal distribution），见[概率论里的这一节](lesson:math.probability.normal-distribution)。那么一种称法就对应一对数$(\mu,\sigma)$，${\sigma>0}$。统计里给它们配的是费希尔信息度量（Fisher information metric）：

$$
\dd s^2=\frac{\dd\mu^2+2\,\dd\sigma^2}{\sigma^2} .
$$

这个式子当作已知。它的来历是：两种称法的读数越容易分清，就算得离开越远。

(1) 平均值从$100$克变成$101$克，$\sigma$一直不变。精密的秤${\sigma=0.1}$克，厨房的秤${\sigma=5}$克。这条曲线各有多长？

(2) 改用毫克，$\mu$和$\sigma$都乘$1000$。算出的长度变不变？

(3) 它和:term[双曲半平面]{id="math.differential-geometry.hyperbolic-half-plane"}有什么关系？

**为什么想到这么做**：$\sigma$不变时，$\dd s^2$只剩一项。换单位是这个流形到自己的映射，看它是不是:term[等距]{id="math.differential-geometry.isometry"}，要把度量:term[拉回]{id="math.differential-geometry.pullback"}来比。

**推导**：(1) ${\dd\sigma=0}$，所以长度是平均值的改变除以$\sigma$。精密的秤是${\frac1{0.1}=10}$，厨房的秤是${\frac15=0.2}$。

(2) 映射是${(\mu,\sigma)\mapsto(1000\mu,1000\sigma)}$。拉回时，分子乘$1000^2$，分母也乘$1000^2$，约掉了。它是等距，长度不变。

(3) 令${\mu=\sqrt2\,x}$，${\sigma=y}$，得${\dd s^2=2\cdot\frac{\dd x^2+\dd y^2}{y^2}}$。它是双曲半平面的度量乘$2$，每条曲线的长度都乘$\sqrt2$。

同样差一克，在精密的秤上，这条曲线长$10$，称一次就分得清。在厨房的秤上只长$0.2$，要称许多次。用克还是用毫克记账，不影响分得清分不清。

这里算的是$\sigma$不变的那条曲线的长度，不是两点的距离。和例 1 的直走一样，中途让$\sigma$先变大、再变小，可以更短。

### 例 3　怎样偏最省油墨

印刷品的颜色允许和样稿偏一点，亮度不变，色差不超过$1$就行。样稿处的:term[黎曼度量]{id="math.differential-geometry.riemannian-metric"}是

$$
g_{11}=5\times10^5,\qquad g_{12}=-2\times10^5,\qquad g_{22}=10^5 .
$$

每印一千张的油墨费$c$随颜色变。在样稿处，两个偏导数都是$100$元。色差很小，$g_{ij}$和$\dd c$当作不变。

(1) 往哪边偏最省钱，省多少？

(2) 有人照颜色图来看：两个偏导数相等，那就两个坐标减得一样多。同样偏到色差是$1$，能省多少？

**为什么想到这么做**：$\dd c$报的是费用的改变。要在一样长的箭里，找出使费用降得最快的一支，就是找$-\nabla c$的方向。所以先升指标。

**推导**：(1) 矩阵的行列式是${5\times10^{10}-4\times10^{10}=10^{10}}$。逆矩阵是

$$
(g^{ij})=10^{-5}\begin{pmatrix}1&2\\2&5\end{pmatrix}.
$$

升指标，

$$
(\nabla c)^1=10^{-5}(100+200)=0.003,\qquad (\nabla c)^2=10^{-5}(200+500)=0.007 .
$$

它的长度的平方是${g(\nabla c,\nabla c)=\dd c(\nabla c)=100\times0.003+100\times0.007=1}$。长度正好是$1$，所以$-\nabla c$就是最省的偏法。两个坐标依次减$0.003$和$0.007$，每千张省$1$元。

(2) 设偏$(-k,-k)$，${k>0}$。色差的平方是${(5-4+1)\times10^5\,k^2}$，等于$1$时${k\approx0.00224}$。省下${200k\approx0.45}$元。

同样是眼睛刚好能容的色差，照颜色图去偏，省下的还不到一半。两个偏导数是$\dd c$的分量，不是一支箭的分量。先用度量升指标，才得到该往哪边偏。

## 常见误区

- 「$g_{ij}$不是单位矩阵，空间就是弯的。」平面用极坐标，${g_{\psi\psi}=\rho^2}$，它还是那张平面。分量跟着坐标变，只看一张:term[坐标卡]{id="math.differential-geometry.chart"}里的数，说不出弯不弯。
- 「${g(v,v)=0}$的向量就是零向量。」:term[黎曼度量]{id="math.differential-geometry.riemannian-metric"}是这样，:term[不定度规]{id="math.differential-geometry.indefinite-metric"}不是。在${\dd t^2-\dd x^2}$里，${\partial_t+\partial_x}$和自己配报$0$。可它不是零向量，也没有违反非退化，因为它和$\partial_t$配，报$1$。
- 「梯度的分量就是各个偏导数。」那是$\dd f$的分量。平面用极坐标，取${f=\psi}$，${\partial_\psi f=1}$，梯度的分量却是${(\nabla f)^\psi=\frac1{\rho^2}}$。
