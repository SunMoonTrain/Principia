---
id: math.differential-geometry.tangent-spaces
title: |
  切向量与切空间
goal: |
  会把切向量看成曲线的速度或方向导数，写出切空间的坐标基$\pdv{}{x^i}$，并知道换坐标时分量怎样变。
prerequisites: [math.differential-geometry.manifolds, math.linear-algebra.kernel-image]
minutes: 95
summary: |
  切向量是曲线给出的求导规则，换坐标时分量乘雅可比矩阵。
status: reviewed
---

## 这一节要回答的问题

检测车道线的程序，要在画面里找一条直线。这条线是「平面上的全体直线」这个流形里的一个点，见[光滑流形](lesson:math.differential-geometry.manifolds)例 2。车在开，线在动，这个点也就在流形里动。

两个程序盯着同一条线。一个把线写成$y=mx+b$，报出$m$、$b$每秒变多少。另一个写成$x=ny+c$，报出$n$、$c$每秒变多少。两对数全不一样。

曲面上的速度，是空间里贴着曲面的一支箭。全体直线却没有放在哪个空间里，没有地方画箭。那么这条线的「速度」是什么？两个程序报的，算不算同一个速度？

## 讲解

### 船上的温度计

先看有箭可画的情形。海面近似是一张球面$S$。设水温$f$不随时间变，是$S$上的光滑函数（smooth function）。

一条船在$t$时刻位于$\boldsymbol\gamma(t)$，${\boldsymbol\gamma(0)=p}$。它此刻的速度${\vb w=\boldsymbol\gamma'(0)}$，从$p$点画起，是切平面（tangent plane）里的一支箭。船上温度计的读数是$f(\boldsymbol\gamma(t))$，它此刻变得多快？

取$p$附近的:term[局部参数化]{id="math.differential-geometry.local-parametrization"}（local parametrization）$\vb r(u,v)$。船的参数是$u(t)$、$v(t)$。由链式法则（chain rule），

$$
\frac{\dd}{\dd t}f(\boldsymbol\gamma(t))\Big|_{t=0}=\pdv{(f\circ\vb r)}{u}\,u'(0)+\pdv{(f\circ\vb r)}{v}\,v'(0).
$$

右边没有用到整条航线，只用到$u'(0)$、$v'(0)$。而${\vb w=u'(0)\,\vb r_u+v'(0)\,\vb r_v}$，所以只用到了$\vb w$。两条船经过$p$时速度相同，那一刻两支温度计就变得一样快。

反过来，由变化率也认得出箭。把水温换成点的三个空间坐标，得到的三个变化率，正是$\vb w$的三个分量。

所以「一支箭」和「给函数求变化率的一条规则」，说的是同一件事。第二种说法只要有点、有曲线、有函数，不必提外面的空间。流形上画不了箭，就拿它当定义。

### 切向量

::anchor{id="def-curve-through-point"}
设$M$是:term[光滑流形]{id="math.differential-geometry.smooth-manifold"}（smooth manifold），$p\in M$。$M$上过$p$的光滑曲线（smooth curve），是指:term[光滑映射]{id="math.differential-geometry.smooth-map"}（smooth map）${\gamma:(-\varepsilon,\varepsilon)\to M}$，其中${\varepsilon>0}$，${\gamma(0)=p}$。$p$附近的光滑函数，是指在含$p$的某个开集（open set）上有定义、并且在那里光滑的实值函数。

这样的曲线可以停下来，也可以走回头路，只要求坐标光滑地随$t$变。

::anchor{id="def-tangent-vector"}
设$M$是光滑流形，$\gamma$是$M$上过$p$的光滑曲线，${\gamma(0)=p}$。规则${f\mapsto\frac{\dd}{\dd t}f(\gamma(t))\big|_{t=0}}$给$p$附近的每个光滑函数$f$配一个数，叫作$M$在$p$处的一个:term[切向量]{id="math.differential-geometry.tangent-vector"}（tangent vector），也叫$\gamma$在${t=0}$时的速度（velocity），记作$\gamma'(0)$。切向量$v$给$f$配的数记作$v(f)$。

读法：给切向量一个函数，它就报出沿这样的走法，函数此刻变得多快。曲线在别的时刻$t_0$的速度$\gamma'(t_0)$，照样定义，是$\gamma(t_0)$处的切向量。

有三件事要说清。

- 规则里没有坐标。换一张:term[坐标卡]{id="math.differential-geometry.chart"}（coordinate chart），它还是它。
- 两条过$p$的曲线给出同一个切向量，是说对$p$附近的每个光滑函数，两边报的数都相同。曲线离开$p$以后走去哪里，不要紧。
- $f$只要在$p$附近有定义。曲线连续，离${t=0}$够近时，它还在$f$的定义域里。这一条不能省：坐标$x^i$只在自己那张卡上有定义，下面却要把它交给切向量。

为什么这样定义：它不靠坐标，也不靠外面的空间。许多条曲线可以有同一个速度，它们自动归成一个切向量，不必另外规定哪些曲线算一样。

反例：取$M=\R$，$p=0$。规则${f\mapsto\frac{f(0.1)-f(0)}{0.1}}$是差商（difference quotient），不是切向量。有的$f$只在$(-0.01,0.01)$上有定义，它报不出数。

就算只看处处有定义的函数，它对${f=x^2}$报的也是$0.1$。过$0$的曲线对$x^2$报的，都是${2\gamma(0)\gamma'(0)=0}$。

边界情况：停在$p$不动的曲线，对每个$f$报的都是$0$。这个切向量叫作零向量（zero vector），记作$0$。[多变量微积分里曲线的切向量](lesson:math.vector-calculus.space-curves#def-tangent-vector)要求$\vb r'(t)\ne\vb 0$，这里没有这个要求。

### 切空间与坐标基

船的那个算式，可以原样搬到流形的坐标里。

::anchor{id="def-coordinate-basis"}
设$(U,\varphi)$是:term[光滑流形]{id="math.differential-geometry.smooth-manifold"}$M$的含$p$的:term[坐标卡]{id="math.differential-geometry.chart"}，坐标是$x^1,\dots,x^n$。规则${f\mapsto\pdv{(f\circ\varphi^{-1})}{x^i}(\varphi(p))}$记作$\pdv{}{x^i}\big|_p$，也简写成$\partial_i$。它们都是$p$处的:term[切向量]{id="math.differential-geometry.tangent-vector"}，$\partial_1,\dots,\partial_n$叫作这张卡在$p$处的:term[坐标基]{id="math.differential-geometry.coordinate-basis"}（coordinate basis）。

读法：别的坐标都不动，只让$x^i$每秒增加$1$，看$f$变得多快。这个数以后就写成$\pdv{f}{x^i}(p)$。

它确实是一条曲线的速度。在坐标里从$p$出发，只让第$i$个坐标增加$t$，再搬回流形。$\varphi(U)$是开集，所以$t$很小时没有走出这张卡。

::anchor{id="thm-tangent-space"}
**定理（切空间，tangent space）**　设$M$是$n$维光滑流形，$p\in M$，$p$处的切向量全体$T_pM$叫作$M$在$p$处的:term[切空间]{id="math.differential-geometry.tangent-space"}。规定${(v+w)(f)=v(f)+w(f)}$，${(cv)(f)=c\,v(f)}$，则$T_pM$是$n$维向量空间（vector space）。对含$p$的任何一张坐标卡，坐标基$\partial_1,\dots,\partial_n$都是$T_pM$的一组基（basis）。每个$v\in T_pM$写成${v=\sum_iv^i\partial_i}$，系数是${v^i=v(x^i)}$，${v=\gamma'(0)}$时就是${v^i=(x^i\circ\gamma)'(0)}$。

读法：在一张卡里，一个切向量就是$n$个数，第$i$个数说第$i$个坐标此刻变得多快。所以两条过$p$的曲线给出同一个切向量，当且仅当在一张卡里，各个坐标此刻变得一样快。查一张卡就够。

这里有一件事要证。$v(f)+w(f)$只是两个数相加，得到的规则是不是某条曲线的速度，从定义看不出来。流形上的点不能相加，所以也没有「把两条曲线加起来」这回事。

:::proof
**证明思路**：先证曲线的速度都是坐标基的组合。设$v=\gamma'(0)$。在坐标里，$f\circ\gamma$是${f\circ\varphi^{-1}}$和${\varphi\circ\gamma}$的复合。由[链式法则](lesson:math.vector-calculus.multivariable-chain-rule#thm-chain-rule)，

$$
v(f)=\sum_i(x^i\circ\gamma)'(0)\,\pdv{f}{x^i}(p).
$$

再反过来造曲线。任给$n$个数$v^1,\dots,v^n$，在坐标里走一条直线，再搬回$M$：

$$
\gamma(t)=\varphi^{-1}\bigl(\varphi(p)+t(v^1,\dots,v^n)\bigr).
$$

$\varphi(U)$是开集，所以$\lvert t\rvert$够小时，这一段直线落在里面，$\gamma$有定义。它的第$i$个坐标的变化率是$v^i$，所以${\gamma'(0)=\sum_iv^i\partial_i}$。

于是$T_pM$恰好是$\partial_1,\dots,\partial_n$的全部组合，和、倍数都还在里面。把${\sum_iv^i\partial_i}$作用在$x^j$上，得到$v^j$。所以组合是零时，系数全是零，它们线性无关。完整的证明见第 5 题。
:::

最简单的例子：$M$是$\R^n$的开集，坐标就是点的$n$个分量。这时${v(f)=\sum_iv^i\pdv{f}{x^i}}$，正是[方向导数](lesson:math.vector-calculus.gradient#thm-directional-gradient)（directional derivative）的式子，那里写的是两个变量的情形。那里还规定方向取单位向量（unit vector）。这里不作规定，$v$换成$2v$，报的数也跟着加倍。

每一点各有一个切空间。${p\ne q}$时，$T_pM$和$T_qM$是两个向量空间，定义没有规定两边的向量怎样相加。

### 换坐标

开头的两个程序，用的是同一个流形的两张卡。同一个速度在两张卡里的分量，有一条固定的换法。

::anchor{id="thm-tangent-change"}
**定理（分量的换法）**　设$M$是$n$维:term[光滑流形]{id="math.differential-geometry.smooth-manifold"}，$x^1,\dots,x^n$和$\bar x^1,\dots,\bar x^n$是含$p$的两张:term[坐标卡]{id="math.differential-geometry.chart"}的坐标，下面的偏导数（partial derivative）都在$p$处取值。(1) 两组:term[坐标基]{id="math.differential-geometry.coordinate-basis"}满足${\pdv{}{\bar x^a}=\sum_i\pdv{x^i}{\bar x^a}\pdv{}{x^i}}$。(2) 若$p$处的:term[切向量]{id="math.differential-geometry.tangent-vector"}$v$在两张卡里的分量是$v^i$和$\bar v^a$，则${\bar v^a=\sum_i\pdv{\bar x^a}{x^i}v^i}$。(3) 反过来，给含$p$的每张坐标卡各配$n$个数，若任意两张卡配的数都满足 (2) 的关系，则恰有一个$v\in T_pM$，在每张卡里的分量就是配给它的数。

读法：新分量等于换算的雅可比矩阵（Jacobian matrix）乘旧分量，第$a$行第$i$列是$\pdv{\bar x^a}{x^i}$。坐标基换起来，用的是反方向的偏导数。

:::proof
**证明**：由:term[切空间]{id="math.differential-geometry.tangent-space"}的定理，$p$处的切向量$w$都等于${\sum_iw(x^i)\pdv{}{x^i}}$。取$w=\pdv{}{\bar x^a}$，它作用在$x^i$上得$\pdv{x^i}{\bar x^a}$，这就是 (1)。

$\bar x^a$也是$p$附近的光滑函数，把它交给$v$，就得到 (2)：

$$
\bar v^a=v(\bar x^a)=\sum_iv^i\,\pdv{\bar x^a}{x^i}.
$$

再看 (3)。任取一张卡，用配给它的数作$v=\sum_iv^i\partial_i$。由 (2)，$v$在别的卡里的分量正是配给那张卡的数。一张卡里的分量定了，$v$就定了，所以只有一个。
:::

(3) 就是许多物理书的定义：向量是按这条规则变的一组数。照这个说法，单独一组数不算向量，要连同它在每张卡里怎样变一起说。

反例：给每张卡都配$(1,0,\dots,0)$。取${\bar x^i=2x^i}$，照 (2)，$(1,0,\dots,0)$应当变成$(2,0,\dots,0)$。可新卡配的还是$(1,0,\dots,0)$，所以它不是切向量。

开头的问题有了答案。两个程序报的两对数，由$(m,b)$到$(n,c)$的换算联系着，是同一个切向量在两张卡里的分量。速度只有一个。

### 只换第二个坐标

写法$\pdv{}{x^1}$容易让人以为，它只和$x^1$有关。算一个例子。

平地上，$x$是往东的千米数，$y$是往北的千米数。换一套坐标：${\bar x=x}$，${\bar y=x+y}$。第一个坐标一点没动。反过来是${x=\bar x}$，${y=\bar y-\bar x}$，由分量的换法那条定理的 (1)，

$$
\pdv{}{\bar x}=\pdv{x}{\bar x}\,\pdv{}{x}+\pdv{y}{\bar x}\,\pdv{}{y}=\pdv{}{x}-\pdv{}{y}.
$$

拿函数${f=y}$来验。${\pdv{f}{x}=0}$，而${f=\bar y-\bar x}$，${\pdv{f}{\bar x}=-1}$。报的数不同，所以$\pdv{}{x}$和$\pdv{}{\bar x}$是两个不同的:term[切向量]{id="math.differential-geometry.tangent-vector"}。

道理在于「别的坐标不动」这半句。算$\pdv{}{x}$时$y$不动，只让$x$增加，也就是往正东走。算$\pdv{}{\bar x}$时不动的是${x+y}$。$x$增加，$y$只好减少，也就是往东南走。

分量却不这样。${v^1=v(x^1)}$，只由$v$和函数$x^1$定，和别的坐标怎样选无关。基向量$\partial_1$要看这张卡的全部坐标，写它的时候，心里要记得别的坐标是谁。

### 三种看法是一回事

求导有两条基本性质：对函数是线性的，乘积照乘积的求导法则展开。单凭这两条，能不能认出曲线的速度？

::anchor{id="thm-leibniz"}
**定理（莱布尼茨规则，Leibniz rule）**　设$M$是:term[光滑流形]{id="math.differential-geometry.smooth-manifold"}，$p\in M$，规则$D$给$p$附近的每个光滑函数配一个实数。$D$是$p$处的:term[切向量]{id="math.differential-geometry.tangent-vector"}，当且仅当对$p$附近任意的光滑函数$f$、$g$和任意实数$a$、$b$，都有${D(af+bg)=aD(f)+bD(g)}$，${D(fg)=D(f)\,g(p)+f(p)\,D(g)}$。这里$af+bg$、$fg$定义在$f$、$g$的定义域的交集上，第二个等式叫作莱布尼茨规则。

读法：$p$处的切向量，不多不少，正是$p$处合乎这两条的求导规则。

:::proof
**证明思路**：曲线给出的规则合乎两条，因为一元函数的求导合乎它们。反过来，先由两条推出，$D$对常数报$0$，并且只看函数在$p$附近的值。

然后在一张:term[坐标卡]{id="math.differential-geometry.chart"}里，把$p$附近的$f$写成

$$
f=f(p)+\sum_i\bigl(x^i-x^i(p)\bigr)h_i,\qquad h_i\ \text{光滑},\quad h_i(p)=\pdv{f}{x^i}(p).
$$

用$D$作用两边，照莱布尼茨规则展开。$D(h_i)$前面乘的，是${x^i-x^i(p)}$在$p$处的值，也就是零。剩下的是

$$
D(f)=\sum_iD(x^i)\,\pdv{f}{x^i}(p).
$$

所以$D$是:term[坐标基]{id="math.differential-geometry.coordinate-basis"}的组合，由:term[切空间]{id="math.differential-geometry.tangent-space"}的定理，它是切向量。完整的证明见第 6 题。
:::

这样，$p$处的切向量有三种说法，说的是同一样东西：

- 曲线：过$p$的一条光滑曲线的速度。
- 分量：每张卡里$n$个数，换卡时乘雅可比矩阵。
- 代数：给$p$附近的光滑函数配数，线性、合乎莱布尼茨规则的规则。

画图、想运动时用第一种，动手算时用第二种。手里有一个式子，要查它是不是切向量时，第三种往往最省事。

### 曲面上的切平面

回到曲面，看新定义和原来的切平面对不对得上。[曲面作为流形的定理](lesson:math.differential-geometry.manifolds#thm-surface-manifold)说，:term[正则曲面]{id="math.differential-geometry.regular-surface"}（regular surface）$S$是二维:term[光滑流形]{id="math.differential-geometry.smooth-manifold"}。设$\vb r(u,v)$是$S$的:term[局部参数化]{id="math.differential-geometry.local-parametrization"}。把点送回参数的$\vb r^{-1}$是一张:term[坐标卡]{id="math.differential-geometry.chart"}，坐标就是$u$、$v$。

::anchor{id="thm-surface-tangent"}
**定理（曲面的两种切向量对得上）**　设$S$是正则曲面，$\vb r(u,v)$是$p$附近的局部参数化，${\vb r(u_0,v_0)=p}$，把$u$、$v$当作$S$的坐标。则${a\pdv{}{u}+b\pdv{}{v}\mapsto a\,\vb r_u+b\,\vb r_v}$（$\vb r_u$、$\vb r_v$在$(u_0,v_0)$处取值）是流形$S$在$p$处的:term[切空间]{id="math.differential-geometry.tangent-space"}到$\vb r_u$、$\vb r_v$张成的平面$T_pS$的同构（isomorphism）。它把$S$上过$p$的每条光滑曲线的速度，送到这条曲线在空间里的速度$\boldsymbol\gamma'(0)$，所以和局部参数化的取法无关。

读法：每支贴着曲面的箭，正好对应一条求导规则。加法、倍数两边也对得上。平面$T_pS$过原点，所以能做加法。把它平移到$p$点，才是切平面。

:::proof
**证明**：过$p$的光滑曲线写成${\boldsymbol\gamma(t)=\vb r(u(t),v(t))}$，两个坐标都是$t$的光滑函数。由切空间的定理，它给出的:term[切向量]{id="math.differential-geometry.tangent-vector"}是${u'(0)\pdv{}{u}+v'(0)\pdv{}{v}}$。由链式法则，它在空间里的速度是${u'(0)\,\vb r_u+v'(0)\,\vb r_v}$。两者正好这样对应。

由[切平面的定理](lesson:math.differential-geometry.regular-surfaces#thm-tangent-plane)，$\vb r_u$、$\vb r_v$张成$T_pS$。${\vb r_u\times\vb r_v\ne\vb 0}$，所以它们线性无关，是一组基。这个线性的对应把一组基送到一组基，所以是同构。
:::

以后两边都记作$T_pS$，$\vb r_u$和$\pdv{}{u}$混着用。船的那支箭$\vb w$和温度计上的规则，就是这样一对。

### 切映射

一个流形到另一个流形的映射，把曲线送成曲线，速度也就跟着送过去。

::anchor{id="def-differential"}
设$M$、$N$是:term[光滑流形]{id="math.differential-geometry.smooth-manifold"}，${F:M\to N}$是:term[光滑映射]{id="math.differential-geometry.smooth-map"}，$p\in M$。对$M$上过$p$的光滑曲线$\gamma$，把速度$\gamma'(0)$送到${(F\circ\gamma)'(0)}$，这样得到的${\dd F_p:T_pM\to T_{F(p)}N}$叫作$F$在$p$处的:term[切映射]{id="math.differential-geometry.differential-of-map"}（differential）。

读法：点以速度$v$走，像点就以速度$\dd F_p(v)$走。

许多曲线有同一个速度，换一条曲线会不会得到别的结果？不会。

由[光滑和选哪张卡无关的定理](lesson:math.differential-geometry.manifolds#thm-smooth-map-charts)，$F$连续，光滑映射的复合仍光滑。所以$F\circ\gamma$是过$F(p)$的光滑曲线。设$g$是$F(p)$附近的光滑函数。那么$g\circ F$在$p$附近有定义，也光滑。

照速度的定义，

$$
(F\circ\gamma)'(0)(g)=\frac{\dd}{\dd t}g\bigl(F(\gamma(t))\bigr)\Big|_{t=0}=\gamma'(0)(g\circ F).
$$

右边只用到:term[切向量]{id="math.differential-geometry.tangent-vector"}$\gamma'(0)$，没有用到曲线的别的东西。写成${\dd F_p(v)(g)=v(g\circ F)}$，还看得出$\dd F_p$是线性映射（linear map）。

::anchor{id="thm-differential-matrix"}
**定理（切映射的矩阵）**　设$M$、$N$分别是$m$维、$n$维光滑流形，${F:M\to N}$光滑。$x^1,\dots,x^m$是$p$附近的坐标，$y^1,\dots,y^n$是$F(p)$附近的坐标，$F$的:term[坐标式]{id="math.differential-geometry.coordinate-representation"}（coordinate representation）是${y^a=F^a(x^1,\dots,x^m)}$。则$\dd F_p$是线性映射，${\dd F_p(v)}$的第$a$个分量是${\sum_i\pdv{F^a}{x^i}v^i}$，偏导数在$p$处取值。也就是说，在这两组:term[坐标基]{id="math.differential-geometry.coordinate-basis"}下，$\dd F_p$的矩阵是坐标式的雅可比矩阵：$n$行$m$列，第$a$行第$i$列是$\pdv{F^a}{x^i}$。

读法：行管像点的坐标，列管原来的坐标。第$i$列是只让$x^i$变时，像点的速度。

:::proof
**证明**：$\dd F_p(v)$的第$a$个分量，是把它作用在$y^a$上得到的数。由上面的式子，这个数是${v(y^a\circ F)=v(F^a)=\sum_iv^i\pdv{F^a}{x^i}}$。
:::

换一张卡，矩阵里的数会变，线性映射$\dd F_p$本身不变。它的秩（rank），也就是像（image）的维数（dimension），因此和选哪张卡无关。设$F$是$M$到自己的恒等映射（identity map），两边各取一张卡。这时的矩阵，就是分量的换法里的那个。

::anchor{id="thm-differential-chain"}
**定理（切映射的链式法则）**　设${F:M\to N}$、${G:N\to P}$是光滑流形之间的光滑映射，$p\in M$，则${\dd(G\circ F)_p=\dd G_{F(p)}\circ\dd F_p}$。

读法：先后走两个映射，速度也先后送两次。写成坐标，就是[雅可比矩阵相乘](lesson:math.vector-calculus.jacobian#thm-chain-rule-matrix)，后做的$G$写在左边。

:::proof
**证明**：设$v=\gamma'(0)$。$\dd F_p$把它送到${(F\circ\gamma)'(0)}$，也就是像曲线过$F(p)$时的速度。$\dd G_{F(p)}$再把这个速度送到${(G\circ F\circ\gamma)'(0)}$。照定义，这就是${\dd(G\circ F)_p(v)}$。
:::

::anchor{id="thm-diffeomorphism-dimension"}
**定理（维数不变）**　设${F:M\to N}$是光滑流形之间的:term[微分同胚]{id="math.differential-geometry.diffeomorphism"}（diffeomorphism）。则对每个$p\in M$，${\dd F_p:T_pM\to T_{F(p)}N}$是同构，逆是${\dd(F^{-1})_{F(p)}}$。所以$M$非空时，$M$和$N$的维数相同。

读法：两个弯来弯去的流形，只比一点处的两个向量空间，就能分出维数。

:::proof
**证明**：${F^{-1}\circ F}$是恒等映射，它把每个速度送到自己。由链式法则，${\dd(F^{-1})_{F(p)}\circ\dd F_p}$是$T_pM$上的恒等映射。换个次序，另一边的复合也是恒等映射。所以$\dd F_p$可逆，$T_pM$和$T_{F(p)}N$同构，[维数相同](lesson:math.linear-algebra.kernel-image#thm-isomorphism)。
:::

反过来，$\dd F_p$是同构，只管得到$p$附近。由[光滑的反函数定理](lesson:math.differential-geometry.manifolds#thm-smooth-inverse)（inverse function theorem），$F$把$p$附近的一块开集微分同胚地送到$F(p)$附近的一块开集。整个$F$未必一一对应。

边界情况：常值映射（constant map）的像点不动，$\dd F_p$处处是零映射。

### 切丛

预报一个东西往后怎样运动，只知道它在哪里常常不够，还要知道它的速度。位置和速度合在一起，才是它的状态。

::anchor{id="def-tangent-bundle"}
设$M$是$n$维:term[光滑流形]{id="math.differential-geometry.smooth-manifold"}。全体$(p,v)$（$p\in M$，$v\in T_pM$）组成的集合叫作$M$的:term[切丛]{id="math.differential-geometry.tangent-bundle"}（tangent bundle），记作$TM$。对$M$的每张:term[坐标卡]{id="math.differential-geometry.chart"}$(U,\varphi)$，把$p\in U$的$(p,v)$记成$2n$个数${(x^1,\dots,x^n,v^1,\dots,v^n)}$，前一半是$p$的坐标，后一半是$v$在:term[坐标基]{id="math.differential-geometry.coordinate-basis"}下的分量。以这些作坐标卡，$TM$是$2n$维光滑流形。

读法：$TM$的一个点，是「在哪里」加上「怎样走」。每一半都要$n$个数。

为什么它是流形：先看一张卡的值域。前$n$个数取遍开集$\varphi(U)$，后$n$个数可以任意取。合起来是$\R^{2n}$的开集。

再看两张卡的换算。由分量的换法，它是

$$
(x,v)\ \longmapsto\ \Bigl(\bar x(x),\ \sum_i\pdv{\bar x^1}{x^i}v^i,\ \dots,\ \sum_i\pdv{\bar x^n}{x^i}v^i\Bigr).
$$

$\bar x(x)$光滑，它的各个偏导数也光滑，乘上$v^i$再相加还是光滑。反方向一样，所以这些卡两两相容（compatible）。

拓扑（topology）照[光滑流形](lesson:math.differential-geometry.manifolds)例 2 的办法，从卡里搬过来。定义还要求$TM$是豪斯多夫空间（Hausdorff space），并且:term[第二可数]{id="math.differential-geometry.second-countable"}（second countable）。这两条由$M$的同样两条推得出来。

先看豪斯多夫。任取$TM$里不同的两点$(p,v)$、$(q,w)$。

底下的点不同时，$M$里有两个不相交的开集，一个含$p$，一个含$q$。底下的点落在前一个里的全体$(p',v')$，是$TM$的开集。理由是在每张卡里，它的前$n$个数取遍一个开集，后$n$个数任意取。

底下的点落在后一个里的全体，同样是$TM$的开集。这两个开集不相交，把两点隔开了。

底下的点相同时，${v\ne w}$。两点在同一张卡里，记成的$2n$个数不全相同。它们在$\R^{2n}$里隔得开，搬回$TM$照样隔得开。

再看第二可数。要先从$M$的:term[图册]{id="math.differential-geometry.atlas"}（atlas）里挑出一列卡，盖住$M$。这里不细证。

边界情况：$TM$不是向量空间。底下的点相同时，两个:term[切向量]{id="math.differential-geometry.tangent-vector"}可以相加。底下的点不同时，就没有加法。

## 几何图像

![两幅并排的图，画的是同一架飞机。左图是直角坐标，横轴 x 往东，竖轴 y 往北，单位千米，原点处标着雷达。飞机在 (30, 40)，从雷达到飞机有一条细的虚线，过飞机还有一段以雷达为圆心的虚线圆弧。飞机的航迹是一条直线。强调色的粗箭头从飞机出发，往左 5、往上 10，标着 v。另有两支细箭头也从飞机出发：一支沿着离开雷达的方向，往右 3、往上 4，标着 5∂r；一支和圆弧相切，往左 8、往上 6，标着 0.2∂θ；两支细箭头是平行四边形的两边，粗箭头是对角线。右图是极坐标的卡，横轴 r，竖轴 θ。飞机在 r = 50、θ 约 0.93 处，同一条航迹在这里是弯的。强调色的粗箭头往右 5、往上 0.2，和弯的航迹相切，标着 v。另有两支细箭头，一支水平往右，标着 5∂r；一支竖直往上，标着 0.2∂θ。图下方写着：同一支 v，左图里是 (−5, 10)，右图里是 (5, 0.2)。](two-charts.svg)

例 1 的飞机，画在两张:term[坐标卡]{id="math.differential-geometry.chart"}里，箭头表示一分钟的变化。左图里航迹是直的，右图里是弯的，粗箭头都和航迹相切。两支粗箭头样子不同，是同一个:term[切向量]{id="math.differential-geometry.tangent-vector"}$v$。它在两图里都等于${5\,\partial_r+0.2\,\partial_\theta}$。

:::anim{component="linear-map-2d"}
matrix: [["-6*sin(0.2837941) - 3*sin(0.2837941 - d*pi/180)", "3*sin(0.2837941 - d*pi/180)"], ["6*cos(0.2837941) + 3*cos(0.2837941 - d*pi/180)", "-3*cos(0.2837941 - d*pi/180)"]]
range: { x: [-10, 10], y: [-10, 10] }
show: [grid, square, basis, det]
sliders:
  - name: d
    min: 0
    max: 90
    step: 5
    default: 90
    label: |
      斗杆折下的角$\beta$（度）
:::

例 2 的:term[切映射]{id="math.differential-geometry.differential-of-map"}，动臂的仰角取定，拖动滑块改变斗杆折下的角$\beta$。单位正方形是两个关节的角速度各取$0$到$1$，它的像是铲斗这时能有的速度。$\beta$越小，像越扁。${\beta=0}$时像压成一条线段，铲斗的速度只能落在一条直线上。

中途的画面只是从单位矩阵过渡到这个矩阵，请看停下来以后的样子。

## 例题

### 例 1　雷达跟踪飞机

雷达放在原点，测得飞机的水平距离$r$和方位$\theta$，还测得它们变得多快。这里$\theta$从正东往北量，用弧度。真的雷达报的方位多从正北顺时针量，换算一下就行。

此刻飞机在${r=50}$千米处，${\cos\theta=\frac35}$，${\sin\theta=\frac45}$。每分钟$r$增加$5$千米，方位增加$0.2$。

(1) $x$往东、$y$往北。求飞机的速度$v$在直角坐标下的分量。

(2) 理想情形下，回波的强度和距离的四次方成反比。飞机的高度略去不计，此刻的强度记作$1$，那么${f=\bigl(\frac{50}r\bigr)^4}$。用两套坐标各算一次$v(f)$。

**为什么想到这么做**：$(r,\theta)$和$(x,y)$是平面的两张:term[坐标卡]{id="math.differential-geometry.chart"}。极坐标（polar coordinates）的那张，要去掉一条从原点出发的射线。飞机的速度是一个:term[切向量]{id="math.differential-geometry.tangent-vector"}，两组数是它的两组分量。分量要照规则换，$v(f)$则不该变。

**推导**：(1) 换算是$x=r\cos\theta$，$y=r\sin\theta$。由[分量的换法](lesson:math.differential-geometry.tangent-spaces#thm-tangent-change)，

$$
v^x=\cos\theta\,v^r-r\sin\theta\,v^\theta=\frac35\cdot5-50\cdot\frac45\cdot0.2=-5,
$$

$$
v^y=\sin\theta\,v^r+r\cos\theta\,v^\theta=\frac45\cdot5+50\cdot\frac35\cdot0.2=10 .
$$

所以${v=5\,\partial_r+0.2\,\partial_\theta=-5\,\partial_x+10\,\partial_y}$，都按每分钟算。

(2) 极坐标里$f$只含$r$。在${r=50}$处，$\pdv{f}{r}=-\frac{4\cdot50^4}{r^5}=-0.08$，所以

$$
v(f)=5\cdot(-0.08)+0.2\cdot0=-0.4 .
$$

直角坐标里${f=\frac{50^4}{(x^2+y^2)^2}}$，飞机在$(30,40)$。在这里${x^2+y^2=50^2}$，

$$
\pdv{f}{x}=-\frac{4x\cdot50^4}{(x^2+y^2)^3}=-0.048,\qquad
\pdv{f}{y}=-\frac{4y\cdot50^4}{(x^2+y^2)^3}=-0.064 .
$$

$$
v(f)=(-5)\cdot(-0.048)+10\cdot(-0.064)=0.24-0.64=-0.4 .
$$

照此刻的势头，回波每分钟减弱四成。

雷达报的是离远多少、转过多少。地图报的是往东多少、往北多少。分量没有一个相同。

可问到任何一个函数此刻变得多快，两边的回答都一样。飞机的速度就是这些回答的全体。

### 例 2　伸直了的挖掘机

挖掘机的动臂长$6$米，一头铰在车身上。斗杆长$3$米，铰在动臂的另一头，铲斗挂在斗杆末端。两个长度是取整的。动臂的仰角是$\alpha$，斗杆从动臂的延长线往下折$\beta$，都用弧度。

真机器的$\beta$能不能小到$0$，要看油缸的行程，这里假定能。以车身的铰点为原点，$x$往前，$y$往上。

(1) 求铲斗的位置$F(\alpha,\beta)$和:term[切映射]{id="math.differential-geometry.differential-of-map"}的矩阵。什么姿态下它的秩小于$2$？

(2) 司机要拉平地面。此刻${\cos\alpha=0.96}$，${\sin\alpha=0.28}$，${\beta=\frac\pi2}$。铲斗要以每秒$0.6$米水平往回走，两个关节各该转多快？

(3) 斗杆伸直时，铲斗此刻能往哪些方向动？

**为什么想到这么做**：关节的角度决定铲斗的位置，这是一个:term[光滑映射]{id="math.differential-geometry.smooth-map"}。关节的角速度是它定义域里的:term[切向量]{id="math.differential-geometry.tangent-vector"}，铲斗的速度是像点处的切向量，切映射把前一个送到后一个。要铲斗怎样动，就是解一个线性方程组。

**推导**：(1) 斗杆的仰角是$\alpha-\beta$，所以

$$
F(\alpha,\beta)=\bigl(6\cos\alpha+3\cos(\alpha-\beta),\ 6\sin\alpha+3\sin(\alpha-\beta)\bigr).
$$

第一列对$\alpha$求偏导数，第二列对$\beta$：

$$
J=\begin{pmatrix}-6\sin\alpha-3\sin(\alpha-\beta)&3\sin(\alpha-\beta)\\6\cos\alpha+3\cos(\alpha-\beta)&-3\cos(\alpha-\beta)\end{pmatrix}.
$$

把第二列加到第一列上，行列式不变。于是

$$
\det J=18\bigl(\sin\alpha\cos(\alpha-\beta)-\cos\alpha\sin(\alpha-\beta)\bigr)=18\sin\beta .
$$

数学上让$\beta$在$\bigl(-\frac\pi2,\pi\bigr)$里变，免得${\beta=0}$落在边上。这里面只有${\beta=0}$，也就是斗杆伸直时，秩小于$2$。第二列不是零，所以那时秩是$1$。

(2) ${\beta=\frac\pi2}$时，${\cos(\alpha-\beta)=\sin\alpha=0.28}$，${\sin(\alpha-\beta)=-\cos\alpha=-0.96}$。两个角速度记作$\alpha'$、$\beta'$，代进去，

$$
\begin{pmatrix}1.2&-2.88\\6.6&-0.84\end{pmatrix}\begin{pmatrix}\alpha'\\\beta'\end{pmatrix}=\begin{pmatrix}-0.6\\0\end{pmatrix}.
$$

行列式是$18$，解得${\alpha'=0.028}$，${\beta'=0.22}$，单位是弧度每秒。斗杆往回收，动臂同时要慢慢抬。只动一个关节，铲斗走的是圆弧，挖出来的地面不平。

(3) ${\beta=0}$时，两列是${9(-\sin\alpha,\cos\alpha)}$和${-3(-\sin\alpha,\cos\alpha)}$。所以切映射的像里，只有$(-\sin\alpha,\cos\alpha)$的倍数。臂的方向是$(\cos\alpha,\sin\alpha)$，不是它的倍数。

关节转得再快，此刻铲斗都不能沿臂的方向伸出去或收回来。

还有一组转法：$\beta'$是$\alpha'$的$3$倍。这时切映射给出零，两个关节都在转，铲斗此刻却停着。这一组转法张成切映射的核（kernel）。

核和像各是一维，合起来是$2$，正是[维数公式](lesson:math.linear-algebra.kernel-image#thm-dimension-formula)（dimension theorem）。

要沿臂收铲斗，得先弯一点。铲斗到车身铰点的距离是$\sqrt{45+36\cos\beta}$，它变化的快慢是

$$
-\frac{18\sin\beta}{\sqrt{45+36\cos\beta}}\,\beta' .
$$

设铲斗要以每秒$0.6$米往铰点收。${\beta=\frac\pi2}$时，$\beta'$约$0.22$。${\beta=0.1}$时，$\beta'$约$3.0$。

前一个数和第 (2) 问的$0.22$相近，说的不是同一种动法。那里铲斗水平走，这里正对着铰点走，两个方向此刻差约$10^\circ$。

由上面的式子，在同一个姿态下，铲斗离铰点的距离变得多快，只看$\beta'$。水平走时，速度朝着铰点的分量约是每秒$0.59$米，和$0.6$差不多。所以两个$\beta'$相近。

越接近伸直，斗杆要转得越快，油缸跟不上。机器没有坏，是映射$F$在这里把两个方向压成了一个。

## 常见误区

- 「曲线停下来的那一刻，没有:term[切向量]{id="math.differential-geometry.tangent-vector"}。」有，是零向量。平面曲线${t\mapsto(t^3,t^2)}$在${t=0}$时就是这样，每个光滑函数此刻的变化率都是$0$。这个答案很确定，不是没有答案。
- 「两点处的切向量，分量相同就是同一个。」不同点的切向量属于不同的:term[切空间]{id="math.differential-geometry.tangent-space"}，不会是同一个。分量相同，也只是在这一张:term[坐标卡]{id="math.differential-geometry.chart"}里相同。例 1 的极坐标里，在正东、正北的点各取$\partial_r$，换成直角坐标，一个是$(1,0)$，一个是$(0,1)$（见第 7 题）。
- 「:term[光滑映射]{id="math.differential-geometry.smooth-map"}一一对应，它的:term[切映射]{id="math.differential-geometry.differential-of-map"}就是同构。」${F(x)=x^3}$是$\R$到自己的光滑双射（bijection）。它的导数$3x^2$在$0$处是零，所以那里的切映射是零映射。要$F^{-1}$也光滑，也就是$F$是:term[微分同胚]{id="math.differential-geometry.diffeomorphism"}，才保证是同构。
