---
id: math.differential-geometry.geodesics-on-manifolds
title: |
  流形上的测地线
goal: |
  会写出流形上的测地线方程，说明测地线使长度取驻值、在近处最短，并知道不定度量下哪些结论不同。
prerequisites: [math.differential-geometry.levi-civita-connection, math.differential-geometry.geodesics]
minutes: 122
summary: |
  速度沿自己平行；正定时近处最短，远处只保证长度驻定。
status: reviewed
---

## 这一节要回答的问题

海底地震掀起的海啸，在$4000$米深的海上每小时跑七百多千米。到了$10$米深的近岸，只剩每小时三十几千米。

水深处处不同，波的快慢也处处不同。震中发出的波朝四面八方走，最先到你家门口的那一股，走的是直线吗？不是的话，该怎样找出它的路？

## 讲解

### 用时最短的路

海啸（tsunami）的波长常有一二百千米，比海深大得多。这样的波叫浅水波，波速近似是$\sqrt{g_0h}$。$h$是当地的水深，$g_0$是重力加速度，带下标是因为$g$要留给:term[度规]{id="math.differential-geometry.pseudo-riemannian-metric"}（metric tensor）。这里当已知，推导见[水波的快慢](lesson:physics.continuum-mechanics.water-waves#thm-deep-shallow-speed)。

它略去了波长带来的差别。波长$200$千米、水深$4$千米时，误差不到千分之三。到了岸边，浪高和水深差不多，这个式子就不准了。

把一片海当作平面，$x$、$y$是坐标，水深是$h(x,y)$。[黎曼度量](lesson:math.differential-geometry.riemannian-metrics)里走河滩的例子，把用时当作长度，这里照做。走很短的一段，用时的平方是

$$
\dd s^2=\frac{\dd x^2+\dd y^2}{g_0\,h(x,y)} .
$$

只看${h>0}$的地方，岸线不在里面，并且设$h$是光滑函数。这个式子处处正定，是一个:term[黎曼度量]{id="math.differential-geometry.riemannian-metric"}（Riemannian metric）。最先到的那一股，走的就是按它来量最短的曲线。

曲面上，最短的光滑曲线是[测地线](lesson:math.calculus-of-variations.holonomic-constraints#def-geodesic)。那里的定义要用到外面的空间，这片海却没有放在哪个空间里。好在度规自己就[定下了一个联络](lesson:math.differential-geometry.levi-civita-connection#thm-levi-civita)，「不拐弯」这句话说得出来。

### 测地线

::anchor{id="def-geodesic-manifold"}
设$g$是:term[光滑流形]{id="math.differential-geometry.smooth-manifold"}（smooth manifold）$M$上的:term[度规]{id="math.differential-geometry.pseudo-riemannian-metric"}，正定不正定都行，$\nabla$是它的:term[列维-奇维塔联络]{id="math.differential-geometry.levi-civita-connection"}（Levi-Civita connection）。设$I$是开区间，${\gamma:I\to M}$是光滑曲线（smooth curve）。若速度沿自己平行，即处处${\frac{D\gamma'}{\dd t}=0}$，就说$\gamma$是$g$的:term[测地线]{id="math.differential-geometry.geodesic"}（geodesic）。

读法：带着自己的速度往前走，速度一直不变。「不变」照$\nabla$的意思说，既不加快，也不拐弯。

为什么这样定义，而不说「最短」？最短要拿整条曲线去和别的比，还要先有长度。平行一点一点地就能查，:term[不定度规]{id="math.differential-geometry.indefinite-metric"}（indefinite metric）下也说得出。它和最短的关系，后面证。

和[曲面上的定义](lesson:math.differential-geometry.geodesics#def-geodesic)比，这里多收了两种曲线。一种停在一点不动，速度处处是零。另一种一直在走，却有${g(\gamma',\gamma')=0}$，这要在不定度规下才有。

最简单的例子：$\R^n$配上系数是常数的度规，例如$\dd t^2-\dd x^2$。$\Gamma^k_{ij}$都是零，所以测地线就是匀速走的直线，连同停着不动的点。反例：沿同一条直线走，先快后慢，就不是。

以后也说「一段测地线」，指它在闭区间$[a,b]$上的一截。

::anchor{id="thm-geodesic-equation-manifold"}
**定理（测地线方程，geodesic equation）**　设$g$是$n$维光滑流形$M$上的度规，$\Gamma^k_{ij}$是它在一张:term[坐标卡]{id="math.differential-geometry.chart"}（coordinate chart）里的:term[克里斯托费尔符号]{id="math.differential-geometry.christoffel-symbols"}（Christoffel symbols）。设光滑曲线$\gamma$整个在这张卡里，坐标是$x^1(t),\dots,x^n(t)$。则$\gamma$是测地线，当且仅当${(x^k)''+\Gamma^k_{ij}\,(x^i)'(x^j)'=0}$，${k=1,\dots,n}$。

:::proof
**证明**：左边正是$\frac{D\gamma'}{\dd t}$的第$k$个分量，见[沿曲线求导的坐标公式](lesson:math.differential-geometry.levi-civita-connection#def-derivative-along-curve)。各个分量都是零，这个:term[切向量]{id="math.differential-geometry.tangent-vector"}（tangent vector）才是零。
:::

读法：坐标自己的加速度，恰好抵消:term[坐标基]{id="math.differential-geometry.coordinate-basis"}（coordinate basis）沿路的变化。换一张卡，$\Gamma^k_{ij}$变了，坐标的加速度也跟着变，「合起来是零」不变。

::anchor{id="thm-geodesic-speed-manifold"}
**定理（$g(\gamma',\gamma')$不变）**　设$g$是光滑流形$M$上的度规，正定不正定都行，$\gamma$是$g$的测地线。则$g(\gamma',\gamma')$沿$\gamma$不变。

:::proof
**证明**：由[相容的那条定理](lesson:math.differential-geometry.levi-civita-connection#thm-compatible-parallel) (b)，它的导数是$2\,g\bigl(\frac{D\gamma'}{\dd t},\gamma'\bigr)$。$\frac{D\gamma'}{\dd t}$是零，所以导数是零。
:::

读法：正定时，这就是说速率不变。不定时，$g(\gamma',\gamma')$为正、为负、为零，一路上都不会变。所以走着的测地线分成三类，属于哪一类，看一个时刻就够。

::anchor{id="def-null-geodesic"}
设$g$是光滑流形$M$上的不定度规，$\gamma$是$g$的测地线，速度处处不为零。若${g(\gamma',\gamma')=0}$，就说$\gamma$是:term[零测地线]{id="math.differential-geometry.null-geodesic"}（null geodesic）。

读法：它一直在走，可是按$g$来量，走过的路长总是零。在$\dd t^2-\dd x^2$里，坐标是$(u,u)$、参数是$u$的直线就是一条。:term[黎曼度量]{id="math.differential-geometry.riemannian-metric"}没有零测地线。广义相对论用它描述光走的路，见[测地线方程与自由下落](lesson:physics.general-relativity.geodesic-equation)。

### 只许匀速的参数

同一条路，换一种快慢走，还是:term[测地线]{id="math.differential-geometry.geodesic"}吗？

设$\gamma(t)$是测地线，速度处处不为零。换参数${t=\varphi(u)}$，新的速度是$\varphi'\gamma'$。[列维-奇维塔联络](lesson:math.differential-geometry.levi-civita-connection)第 8 题（1）算过，它沿自己的:term[协变导数]{id="math.differential-geometry.covariant-derivative"}（covariant derivative）是$\varphi''\gamma'$。所以要${\varphi''=0}$，也就是${t=au+b}$，常数${a\ne0}$。

::anchor{id="def-affine-parameter"}
设光滑曲线$\gamma(t)$的速度处处不为零，并且它是:term[度规]{id="math.differential-geometry.pseudo-riemannian-metric"}$g$的测地线。参数$t$就叫作这条路的:term[仿射参数]{id="math.differential-geometry.affine-parameter"}（affine parameter）。把$\gamma$换成别的参数$u$，它也是仿射参数，当且仅当${t=au+b}$，$a$、$b$是常数，${a\ne0}$。

读法：沿路带一只钟，可以换单位、换起点，也可以倒着走，就是不许一会儿快一会儿慢。速度处处是零的曲线不算，它换什么参数都一样。

$g(\gamma',\gamma')$不为零时，路长$\int\sqrt{\lvert g(\gamma',\gamma')\rvert}\,\dd t$是$t$的一次函数，所以路长就是仿射参数。:term[零测地线]{id="math.differential-geometry.null-geodesic"}上这样量的路长一直是零，当不了参数。仿射参数照样有，因为它由方程来定，不靠路长。

### 给起点和初速度

方程是二阶的，要两样初值：从哪里出发，以什么速度出发。两样合起来，正好是:term[切丛]{id="math.differential-geometry.tangent-bundle"}（tangent bundle）$TM$的一个点。

::anchor{id="thm-geodesic-ivp"}
**定理（初值定下:term[测地线]{id="math.differential-geometry.geodesic"}）**　设$g$是:term[光滑流形]{id="math.differential-geometry.smooth-manifold"}$M$上的:term[度规]{id="math.differential-geometry.pseudo-riemannian-metric"}。(1) 对每个$p\in M$和$v\in T_pM$，有含$0$的开区间$I_v$和测地线${\gamma_v:I_v\to M}$，满足${\gamma_v(0)=p}$，${\gamma_v'(0)=v}$，并且初值相同的每条测地线，定义区间都含于$I_v$，在自己的区间上都和$\gamma_v$相同。(2) 对实数$c$，只要${ct\in I_v}$，就有${\gamma_{cv}(t)=\gamma_v(ct)}$。(3) 若$\gamma_v(t_0)$有定义，则$w$在$TM$里离$v$足够近、$t$离$t_0$足够近时，$\gamma_w(t)$都有定义，并且是$(t,w)$的光滑函数。

读法：给了起点和初速度，走法只有一种，能走多久也定了。初速度乘上不为零的$c$，走的还是同一条路，快慢乘上$\lvert c\rvert$，$c$是负的就倒着走。初值稍稍一动，路也只稍稍一动。

:::proof
**证明思路**：在一张:term[坐标卡]{id="math.differential-geometry.chart"}里令${v^k=(x^k)'}$，方程就成了$2n$个一阶方程：

$$
(x^k)'=v^k,\qquad (v^k)'=-\Gamma^k_{ij}(x)\,v^iv^j .
$$

右边光滑。由[方程组的存在唯一定理](lesson:math.ode.existence-uniqueness#thm-systems)，每组初值恰有一个小范围里的解。$(x,v)$正是[切丛的坐标](lesson:math.differential-geometry.tangent-spaces#def-tangent-bundle)，所以解就是$TM$里的曲线${t\mapsto(\gamma(t),\gamma'(t))}$。

在$TM$的每一点，取从那里出发的解的速度。测地线和坐标无关，所以这个速度也无关。于是$TM$上有了一个:term[向量场]{id="math.differential-geometry.vector-field"}（vector field），它的:term[积分曲线]{id="math.differential-geometry.integral-curve"}（integral curve）恰好就是测地线连同速度。

(1) 就是[最长的积分曲线](lesson:math.differential-geometry.vector-fields-flows#thm-maximal-curve)那条定理。(3) 是[流的性质](lesson:math.differential-geometry.vector-fields-flows#thm-flow) (1)，其中对初值的光滑依赖是定理，那里没有证。

(2) 把${t\mapsto\gamma_v(ct)}$代进测地线方程，两项都乘了$c^2$，方程仍成立，初速度是$cv$。
:::

停着不动也是测地线。所以由唯一性，速度在一个时刻是零的，就一直停着。走着的测地线不会半路停下来。

### 能量

「不拐弯」和「短」是什么关系？长度的式子带根号，求导麻烦，先看不带根号的。

::anchor{id="def-curve-energy"}
设$g$是:term[光滑流形]{id="math.differential-geometry.smooth-manifold"}$M$上的:term[度规]{id="math.differential-geometry.pseudo-riemannian-metric"}，${\gamma:[a,b]\to M}$是光滑曲线的一截。${E(\gamma)=\frac12\int_a^bg(\gamma',\gamma')\,\dd t}$叫作$\gamma$的能量（energy）。

读法：质量是$1$的质点照$\gamma$走，被积函数就是动能，名字从这里来。它和长度不同，换了参数，数一般会变。:term[不定度规]{id="math.differential-geometry.indefinite-metric"}下，它可以是负的。

拿能量去比，先要说清和哪些曲线比。

::anchor{id="def-variation"}
设${\gamma:[a,b]\to M}$是光滑曲线的一截。一族曲线${\gamma_\varepsilon:[a,b]\to M}$，$\varepsilon$在$0$附近取值，$\gamma_\varepsilon(t)$是$(\varepsilon,t)$的光滑函数，${\gamma_0=\gamma}$，叫作$\gamma$的一个变动（variation）。若${\gamma_\varepsilon(a)=\gamma(a)}$，${\gamma_\varepsilon(b)=\gamma(b)}$，就说它两端固定。

读法：$\varepsilon$像一个旋钮。拧到$0$就是原来的曲线，稍稍拧开，整条曲线跟着光滑地变。

例如平面上的线段${\gamma(t)=(t,0)}$，${0\le t\le1}$。取${\gamma_\varepsilon(t)=(t,\,\varepsilon\sin\pi t)}$，中间鼓起来，两端固定。取${\gamma_\varepsilon(t)=(t,\,\varepsilon t)}$，也是它的变动，可是右端跟着挪了，不是两端固定。

::anchor{id="def-stationary-curve"}
设${\gamma:[a,b]\to M}$是光滑曲线的一截。若对它的每个两端固定的变动$\gamma_\varepsilon$，$E(\gamma_\varepsilon)$在${\varepsilon=0}$处的导数都是零，就说$\gamma$使能量驻定（stationary）。把$E$换成长度，照样说「使长度驻定」。

读法：把曲线稍稍挪一挪，能量在一阶上不变。它可以取极小，可以取极大，也可以都不是，就像一元函数导数为零的点。这是[第一变分](lesson:math.calculus-of-variations.euler-lagrange#def-first-variation)（first variation）为零的意思，只是搬到了流形上。

::anchor{id="thm-first-variation"}
**定理（第一变分公式，first variation formula）**　设$g$是光滑流形$M$上的度规，$\gamma_\varepsilon$是${\gamma:[a,b]\to M}$的一个变动，两端不必固定。记$W(t)$为曲线${\varepsilon\mapsto\gamma_\varepsilon(t)}$在${\varepsilon=0}$时的速度。则$E(\gamma_\varepsilon)$在${\varepsilon=0}$处的导数是$g(\gamma'(b),W(b))-g(\gamma'(a),W(a))-\int_a^bg\bigl(\tfrac{D\gamma'}{\dd t},W\bigr)\dd t$。

读法：能量变多少，只看两处。一处是两个端点往哪边挪。另一处是曲线在哪里拐了弯、变了快慢，那里又往哪边挪。

:::proof
**证明思路**：设$\varepsilon$足够小时，$\gamma_\varepsilon$都整个在同一张:term[坐标卡]{id="math.differential-geometry.chart"}里。记${L(x,v)=\frac12g_{ij}(x)\,v^iv^j}$，它是$2n$个变量的函数。

$\gamma_\varepsilon(t)$是$(\varepsilon,t)$的光滑函数，所以被积函数和它对$\varepsilon$的偏导数都连续。$[a,b]$又是有界闭区间，所以可以在积分号下求导（differentiation under the integral sign），见[含参变量积分](lesson:math.analysis.parameter-integrals#thm-leibniz-rule)。再分部积分：

$$
\begin{aligned}
\int_a^b\Bigl(\pdv{L}{x^k}W^k+\pdv{L}{v^k}(W^k)'\Bigr)\dd t
={}&\Bigl[\pdv{L}{v^k}W^k\Bigr]_a^b\\
&-\int_a^b\Bigl(\frac{\dd}{\dd t}\pdv{L}{v^k}-\pdv{L}{x^k}\Bigr)W^k\,\dd t .
\end{aligned}
$$

$v^iv^j$的两个因子都可以是$v^k$，两份合起来，约掉$\frac12$。所以${\pdv{L}{v^k}=g_{kj}(x^j)'}$，两端的项就是$g(\gamma',W)$。

再看括号。对$t$求导时，$g_{kj}$也沿路在变：

$$
\frac{\dd}{\dd t}\pdv{L}{v^k}-\pdv{L}{x^k}
=g_{kj}(x^j)''+\Bigl(\partial_ig_{kj}-\frac12\partial_kg_{ij}\Bigr)(x^i)'(x^j)' .
$$

$(x^i)'(x^j)'$里的两个指标可以对调。所以$\partial_ig_{kj}$可以换成${\frac12(\partial_ig_{jk}+\partial_jg_{ik})}$。由[$\Gamma$的公式](lesson:math.differential-geometry.levi-civita-connection#thm-christoffel-general)，右边是${g_{kl}\bigl((x^l)''+\Gamma^l_{ij}(x^i)'(x^j)'\bigr)}$。乘上$W^k$，正是${g\bigl(\frac{D\gamma'}{\dd t},W\bigr)}$。

曲线跨几张卡的情形，见第 5 题。
:::

::anchor{id="thm-energy-variation"}
**定理（能量的驻定曲线）**　设$g$是光滑流形$M$上的度规，正定不正定都行，${\gamma:[a,b]\to M}$是光滑曲线的一截。则$\gamma$使能量驻定，当且仅当$\gamma$是一段:term[测地线]{id="math.differential-geometry.geodesic"}。在坐标卡里，测地线方程和函数${L=\frac12g_{ij}(x)\,(x^i)'(x^j)'}$的欧拉-拉格朗日方程组（Euler–Lagrange equations）是同一组条件。

读法：速度沿自己平行，和能量驻定，是同一件事的两种说法。

:::proof
**证明思路**：$\gamma$是测地线时，两端固定，公式里三项都是零。反过来，设$\gamma$驻定。只要有一处${\frac{D\gamma'}{\dd t}\ne0}$，就能挑一个只在那附近挪动的$W$，使积分不是零。挑法见第 5 题。

[多个未知函数的定理](lesson:math.calculus-of-variations.several-functions#thm-el-system)说的是局部极值的必要条件。推导只用到第一变分为零，所以对驻定也成立。
:::

这给出一个读$\Gamma^k_{ij}$的快办法，不必一个一个套公式：

- 写出${L=\frac12g_{ij}(x^i)'(x^j)'}$，对每个$x^k$写一个方程。
- 把方程整理成${(x^k)''+\cdots=0}$。$g_{ij}$的矩阵是对角的时候，除以$g_{kk}$就行，这里不求和。不是对角的时候，要把几个方程联立，也就是乘上$g^{ij}$。
- $((x^i)')^2$前面的系数是$\Gamma^k_{ii}$。两个指标不同时，$(x^i)'(x^j)'$前面的系数是$2\,\Gamma^k_{ij}$，因为对调下标的那一项也在里面。

拿半径为$1$的球面试一次。${L=\frac12(\theta'^2+\sin^2\theta\,\varphi'^2)}$里没有$\varphi$。所以$\varphi$的方程是${(\sin^2\theta\,\varphi')'=0}$。展开，

$$
\varphi''+2\cot\theta\,\theta'\varphi'=0 .
$$

所以${\Gamma^\varphi_{\theta\varphi}=\cot\theta}$，不是$2\cot\theta$，和[以前算的](lesson:math.differential-geometry.christoffel-symbols)一样。

### 长度

::anchor{id="thm-length-variation"}
**定理（长度的驻定曲线）**　设$g$是:term[光滑流形]{id="math.differential-geometry.smooth-manifold"}$M$上的:term[度规]{id="math.differential-geometry.pseudo-riemannian-metric"}，${\gamma:[a,b]\to M}$是光滑曲线的一截，处处${g(\gamma',\gamma')\ne0}$。长度取${\ell(\gamma)=\int_a^b\sqrt{\lvert g(\gamma',\gamma')\rvert}\,\dd t}$。则$\gamma$使长度驻定，当且仅当换成使$\lvert g(\gamma',\gamma')\rvert$处处等于同一个正数的参数以后，它是一段:term[测地线]{id="math.differential-geometry.geodesic"}。

读法：$g$正定时，条件就是速度处处不为零。这时长度的驻定曲线，按弧长（arc length）走就是测地线。

:::proof
**证明**：$g(\gamma',\gamma')$连续，又不为零，所以一路上不变号。它的正负号记作$\sigma$，取$1$或$-1$。长度和参数无关，所以不妨先换好参数，使${\sigma\,g(\gamma',\gamma')=c^2}$，$c$是正的常数。

任取一个两端固定的变动，整族曲线用同一个参数。$\varepsilon$很小时，$g(\gamma_\varepsilon',\gamma_\varepsilon')$仍不为零，所以带根号的被积函数也光滑，照样可以在积分号下求导。在${\varepsilon=0}$处，

$$
\frac{\dd}{\dd\varepsilon}\ell(\gamma_\varepsilon)=\int_a^b\frac{\sigma}{2c}\,\pdv{}{\varepsilon}g(\gamma_\varepsilon',\gamma_\varepsilon')\,\dd t=\frac\sigma c\,\frac{\dd}{\dd\varepsilon}E(\gamma_\varepsilon) .
$$

两个导数只差一个不为零的倍数，同时是零，或者同时不是零。再用能量的驻定曲线的定理。
:::

由长度得不出参数。同一条路，换一种快慢走，长度不变，驻定也不变。所以直接对$\sqrt{\lvert g(\gamma',\gamma')\rvert}$写方程，$n$个方程不独立，平面上[已经见过](lesson:math.calculus-of-variations.several-functions)，在那一节第 6 题。能量不一样，它把参数也一起定了。

开头的问题有了一半答案。设光滑曲线的速度处处不为零，又是两端之间最短的。把它稍稍挪动，长度在${\varepsilon=0}$处最小，导数是零。所以它使长度驻定，按弧长走就是测地线。

最先到的那一股海啸，走的是上面那个:term[黎曼度量]{id="math.differential-geometry.riemannian-metric"}的测地线。

倒过来不行，驻定不保证最短。球面上超过半圈的大圆是测地线，[以前说过](lesson:math.calculus-of-variations.holonomic-constraints#def-geodesic)它不最短。它也不是最长的，因为给它加上一点细小的弯弯曲曲，就更长。

${g(\gamma',\gamma')=0}$的曲线，这条定理管不到。根号在$0$处不可导，第 5 题（3）算一个例子。所以:term[零测地线]{id="math.differential-geometry.null-geodesic"}（null geodesic）不能用长度来定义，只能用平行，或者用能量。

### 指数映射

站在一点$p$，朝各个方向直着走，附近的点都走得到。拿出发时的速度给走到的点编号，就有了一套坐标。

::anchor{id="def-exponential-map"}
设$g$是:term[光滑流形]{id="math.differential-geometry.smooth-manifold"}$M$上的:term[度规]{id="math.differential-geometry.pseudo-riemannian-metric"}，$p\in M$，$\gamma_v$是从$p$出发、初速度是$v$的最长的:term[测地线]{id="math.differential-geometry.geodesic"}。对使$\gamma_v(1)$有定义的$v\in T_pM$，令${\exp_p(v)=\gamma_v(1)}$。映射$\exp_p$叫作$p$处的:term[指数映射]{id="math.differential-geometry.exponential-map"}（exponential map）。

读法：朝$v$的方向直走，走一个单位时间。$g$正定时，走过的路长正好是$v$的长度。由初值定下测地线的定理 (2)，${\gamma_v(t)=\exp_p(tv)}$。所以整条测地线都在里面，不只是终点。

使$\exp_p(v)$有定义的$v$，组成:term[切空间]{id="math.differential-geometry.tangent-space"}（tangent space）$T_pM$的一个开集（open set）。$\exp_p$在上面光滑。两句都来自那条定理的 (3)。$v$在里面时，它的$s$倍也在，${0\le s\le1}$。

看得见名字的例子：${x>0}$的半直线，配上$\frac{\dd x^2}{x^2}$。令${u=\ln x}$，度量就是$\dd u^2$，测地线是$u$匀速地变。从${x=1}$出发，初速度是$v$，走到${x=e^{vt}}$。所以${\exp_1(v)=e^v}$，正是指数函数。

边界情况：远处可以不一一对应。圆柱面上横着走一整圈，又回到$p$。这时初速度$v$不是零，$\exp_p(v)$却和$\exp_p(0)$相同。

靠近$p$的地方没有这个麻烦。

::anchor{id="def-normal-coordinates"}
**定理（用指数映射作坐标）**　设$g$是$n$维光滑流形$M$上的度规，$p\in M$，$e_1,\dots,e_n$是$T_pM$的正交规范基（orthonormal basis），${g(e_i,e_i)}$先是$1$，再是$-1$。则有${r>0}$，使${(x^1,\dots,x^n)\mapsto\exp_p(x^ie_i)}$在球${\sum_i(x^i)^2<r^2}$上有定义，并且是这个球到$M$的一个开集的:term[微分同胚]{id="math.differential-geometry.diffeomorphism"}（diffeomorphism）。由它倒过来得到的:term[坐标卡]{id="math.differential-geometry.chart"}，叫作以$p$为心的:term[法坐标]{id="math.differential-geometry.normal-coordinates"}（normal coordinates）。

::anchor{id="thm-normal-coordinates"}
**定理（法坐标的性质）**　设$g$是$n$维光滑流形$M$上的度规，正定不正定都行，$x^1,\dots,x^n$是以$p$为心的法坐标，$e_1,\dots,e_n$是所用的$T_pM$的正交规范基。则$p$的坐标全是$0$，从$p$出发、初速度是$v^ie_i$的测地线，在这张卡里从$p$起的一段是${x^i=v^it}$。在$p$这一点，${g_{ij}=\pm\delta_{ij}}$，${\Gamma^k_{ij}=0}$，$g_{ij}$的一阶偏导数全是零。

读法：在这张卡里，从$p$直走出去的路，都画成从原点出发的直线。单看$p$一点，连一阶导数在内，度规都和常系数的一样。

球面上，这就是方位和距离都从中心量的地图。联合国的徽章用的是以北极为中心的一张。从北极沿经线走多远，图上离中心就按比例画多远。

:::proof
**证明思路**：$T_pM$是向量空间。曲线${t\mapsto tv}$过零向量时，速度就是$v$。$\exp_p$把它送成$\gamma_v(t)$，速度还是$v$。所以$\exp_p$在$0$处的:term[切映射]{id="math.differential-geometry.differential-of-map"}（differential）是恒等映射。

由[光滑的反函数定理](lesson:math.differential-geometry.manifolds#thm-smooth-inverse)（inverse function theorem），它在$0$附近是微分同胚。

把直线${x^i=v^it}$代进测地线方程，坐标的加速度是零，只剩${\Gamma^k_{ij}(tv)\,v^iv^j=0}$。取${t=0}$，它对每个$v$成立。$\Gamma^k_{ij}$的两个下标又能对调，所以在$p$处全是零。完整的见第 6 题。
:::

边界情况：$\Gamma^k_{ij}$是零，只保证在$p$这一点。离开$p$，一般就不是零了。

### 近处最短

在:term[法坐标]{id="math.differential-geometry.normal-coordinates"}里，从中心往外直走的路最短吗？先要一条引理。它说，从$p$直走出去的路，和「离$p$一样远」的面垂直。

::anchor{id="thm-gauss-lemma"}
**定理（高斯引理，Gauss lemma）**　设$g$是:term[光滑流形]{id="math.differential-geometry.smooth-manifold"}$M$上的:term[度规]{id="math.differential-geometry.pseudo-riemannian-metric"}，正定不正定都行，$p\in M$，$\exp_p(v)$有定义。对任意$w\in T_pM$，把$v$、$w$看作$T_pM$里在$v$处的箭，用$\exp_p$的:term[切映射]{id="math.differential-geometry.differential-of-map"}送过去，得到$\exp_p(v)$处的两支箭$v^*$、$w^*$。则${g(v^*,w^*)=g(v,w)}$。

读法：$v^*$是走到时的速度，$w^*$是初速度往$w$偏时终点挪的方向。只要有一支是朝外的$v$，内积就原样送过去。

:::proof
**证明**：令${\gamma_\varepsilon(t)=\exp_p\bigl(t(v+\varepsilon w)\bigr)}$，${0\le t\le1}$。每一条都是:term[测地线]{id="math.differential-geometry.geodesic"}，$g(\gamma_\varepsilon',\gamma_\varepsilon')$不随$t$变，所以

$$
E(\gamma_\varepsilon)=\tfrac12\,g(v+\varepsilon w,\,v+\varepsilon w) .
$$

它在${\varepsilon=0}$处的导数是$g(v,w)$。

另一边用第一变分公式。$\gamma_0$是测地线，起点又不动，所以积分和起点的两项都是零。终点往$w^*$挪，到那里的速度是$v^*$，剩下$g(v^*,w^*)$，和前一边相等。
:::

::anchor{id="thm-local-shortest"}
**定理（近处最短）**　设$g$是光滑流形$M$上的:term[黎曼度量]{id="math.differential-geometry.riemannian-metric"}，$p\in M$，以$p$为心的法坐标的值域是球${\sum_i(x^i)^2<r^2}$，记${\rho=\sqrt{\sum_i(x^i)^2}}$。设$q$在这张卡里。则从$p$到$q$的分段光滑曲线（piecewise smooth curve），长度都不小于$\rho(q)$，从$p$直走到$q$的那段测地线恰好取到。取到的曲线都沿着这同一条路，不回头。

读法：在$p$的一小片附近，直着走最短，$\rho$就是到$p$的距离。

:::proof
**证明思路**：在${\rho>0}$的地方，记${\partial_\rho=\frac{x^i}\rho\,\partial_i}$，它是单位速度往外直走的箭。对任意:term[切向量]{id="math.differential-geometry.tangent-vector"}$w$，高斯引理说

$$
g(\partial_\rho,w)=\frac1\rho\sum_ix^iw^i=\dd\rho(w),\qquad g(\partial_\rho,\partial_\rho)=1 .
$$

设$c$是从$p$到$q$的曲线。它在卡里的时候，由柯西-施瓦茨不等式（Cauchy-Schwarz inequality），

$$
\rho'=g(\partial_\rho,c')\le\sqrt{g(c',c')} .
$$

看$c$第一次走到球面${\rho=\rho(q)}$的时刻，再看在这以前最后一次离开$p$的时刻。在两个时刻之间积分，长度已经不小于$\rho(q)$。曲线要走出这张卡，也得先经过这个球面，道理见[黎曼度量](lesson:math.differential-geometry.riemannian-metrics)第 5 题（2）。

等号要求在这两个时刻之间，$c'$处处是$\partial_\rho$的非负倍数，所以方向不变，也不回头。还要求这以前、这以后的长度都是零，也就是停着不动。
:::

所以正定时，测地线从任何一点往前走，开头的一小段总是最短的。能走多远还最短，要看流形，也看从哪里往哪边走。圆柱面上横着走，过了半圈，绕另一边就更近。

变分法里的:term[共轭点]{id="math.calculus-of-variations.conjugate-point"}（conjugate point）管的是另一件事。它只拿两端相同、紧挨着的曲线来比，看这段测地线还是不是最短。圆柱面上没有共轭点，过了半圈，输给的是离得很远的一条路。那是另一套工具，见[雅可比条件与共轭点](lesson:math.calculus-of-variations.jacobi-condition#def-conjugate-point)，这里不用。

### 度规不定时

证明里哪一步用到了正定？柯西-施瓦茨不等式。换成:term[不定度规]{id="math.differential-geometry.indefinite-metric"}，前面的结论照条件分成两半。

只用到非退化的，照样成立：

- :term[测地线]{id="math.differential-geometry.geodesic"}方程，初值定下测地线，$g(\gamma',\gamma')$沿途不变。
- 使能量驻定的就是测地线。
- :term[指数映射]{id="math.differential-geometry.exponential-map"}、:term[法坐标]{id="math.differential-geometry.normal-coordinates"}、高斯引理。

使长度驻定的那条定理也成立，不过只管$g(\gamma',\gamma')$处处不为零的曲线。

「近处最短」变了样子。先看$\R^2$上的$\dd t^2-\dd x^2$，点写成$(t,x)$。只比较${g(c',c')>0}$的曲线。

从$(0,0)$直走到$(10,0)$，长度是$10$。改从$(5,3)$绕，每一半的长度是${\sqrt{5^2-3^2}=4}$，加起来是$8$。画出来更长的折线，量起来反而更短。

别的走法也一样。设$t$一路增加，每一小段都有${\sqrt{t'^2-x'^2}\le t'}$。积分，长度不超过$10$。等号要${x'=0}$，所以直走最长。

这不是平面特有的。下面的定理说，一正多负的时候，近处都是这样。比较时要排除半路掉头的走法。

::anchor{id="thm-indefinite-geodesics"}
**定理（不定度规下的近处）**　设$g$是$n$维:term[光滑流形]{id="math.differential-geometry.smooth-manifold"}$M$上的:term[度规]{id="math.differential-geometry.pseudo-riemannian-metric"}，:term[号差]{id="math.differential-geometry.metric-signature"}（signature）处处是$(1,n-1)$，${n\ge2}$，$p\in M$。(1) 取以$p$为心的法坐标，值域是球，设$q$在这张卡里，从$p$直走到$q$的测地线满足${g(\gamma',\gamma')>0}$。则在这张卡里从$p$到$q$、处处${g(c',c')>0}$、拐弯处前后两个速度的内积也大于零的分段光滑曲线$c$当中，它最长，一样长的都走同一条路。(2) 若${n\ge3}$，则${g(\gamma',\gamma')<0}$的一段测地线，不论多短，在两端相同、处处${g(c',c')<0}$的光滑曲线里，长度既不是最大，也不是最小。

读法：只有一个正号时，正的那一类直走最长。负号至少两个时，负的那一类直走，既不最长，也不最短。

这是定理，这里不证。(1) 的想法和近处最短一样，只是柯西-施瓦茨不等式对这样的向量要反过来写。另外还得说明，这些曲线从$p$出发以后，一直留在从$p$直走、${g>0}$的方向到得了的地方。

拐弯处的条件是防止掉头。还是上面那两个点，沿$t$轴先走到$(20,0)$，再退回来，长度是$30$，比直走还长。

(2) 用$\dd t^2-\dd x^2-\dd y^2$来看。沿$x$轴走一段，两端固定。往$y$方向扭一扭就更长，往$t$方向扭一扭就更短。

${n=2}$时没有多出来的$y$方向。把$g$换成$-g$，就回到 (1)，直走仍最长。

号差是$(n-1,1)$时，把$g$换成$-g$再读这条定理，正、负两类对调。相对论里取$(+,-,-,-)$时，${g(\gamma',\gamma')>0}$的一类叫:term[类时]{id="physics.special-relativity.timelike"}（timelike）测地线。那里的长度有物理意义，留给[广义相对论](lesson:physics.general-relativity.geodesic-equation)去讲。

### 能走多远

::anchor{id="def-geodesically-complete"}
设$g$是:term[光滑流形]{id="math.differential-geometry.smooth-manifold"}$M$上的:term[度规]{id="math.differential-geometry.pseudo-riemannian-metric"}。若每条最长的:term[测地线]{id="math.differential-geometry.geodesic"}$\gamma_v$都定义在整个$\R$上，就说$M$连同$g$是测地完备的（geodesically complete）。

读法：不论从哪里出发，朝哪边直走，都没有走到头的时候。

以前说一个:term[向量场]{id="math.differential-geometry.vector-field"}[完备](lesson:math.differential-geometry.vector-fields-flows#def-complete-field)，说的是那一个场。测地完备说的是度规，对应的向量场在$TM$上，就是初值定测地线时用的那一个。同一个$M$，换一个度规，可以由测地完备变成不是。

平面配点积是测地完备的，:term[双曲半平面]{id="math.differential-geometry.hyperbolic-half-plane"}（hyperbolic half-plane）也是，见例 1。去掉原点的平面不是，朝原点走的直线[走到那里就断了](lesson:math.differential-geometry.geodesics)。那里的$(-1,0)$和$(1,0)$之间，[黎曼度量](lesson:math.differential-geometry.riemannian-metrics)那一节说过，没有最短的曲线。

两件事有关联，这是一条定理。

::anchor{id="thm-hopf-rinow"}
**定理（霍普夫-里诺定理，Hopf–Rinow theorem）**　设$g$是光滑流形$M$上的:term[黎曼度量]{id="math.differential-geometry.riemannian-metric"}，$M$不是空集，任意两点都有分段光滑曲线相连，$d$是黎曼距离。则$M$连同$g$测地完备，当且仅当$M$连同$d$是:term[完备度量空间]{id="math.topology.complete-metric-space"}（complete metric space）。这时任意两点之间都有一段最短的测地线。

读法：直走走不到头，任意两点就有最短的路。

这里不证，证明要用紧致性（compactness）作一串论证，离主线太远。由最短的路倒推测地完备，不成立。平面上去掉边的圆盘不是测地完备的，可是任意两点之间的线段都在里面，仍有最短的路。

:term[不定度规]{id="math.differential-geometry.indefinite-metric"}没有对应的定理。那里没有距离，「完备度量空间」无从说起。也有测地完备、却有两点连不上测地线的例子。

## 几何图像

![双曲半平面的一块，底边的粗线标着「x 轴（不在里面）」。圆点 p 在 y 等于 2 处。过 p 画了四条强调色的曲线：一条竖直线，三条圆心在 x 轴上的半圆，其中一条在 p 处水平，另两条在 p 处和水平方向成 45 度，一条往右上，一条往左上。围着 p 有两个虚线圆，小的标着「距离 ln 2」，大的标着「距离 ln 3」。p 不在圆心，两个圆的圆心都在 p 的上方。每条强调色的曲线和虚线圆相交处都成直角。](half-plane-geodesics.svg)

:term[双曲半平面]{id="math.differential-geometry.hyperbolic-half-plane"}上，过$p$的四条:term[测地线]{id="math.differential-geometry.geodesic"}，算法见例 1。虚线圆上的点离$p$一样远。圆往上偏，因为越高处，同样的长度画得越长。测地线和虚线圆处处垂直，这就是高斯引理。

![从上往下看的一片海，底边的粗线标着「海岸」。上方两条水平的点线，高的标着「水深 4000 米」，低的标着「水深 1000 米」，低的那条离岸是高的那条的四分之一。五条强调色的曲线从 4000 米的线上出发，朝右下走，起头和正对海岸的方向成 60 度，越往下越陡，到海岸时正对着岸，箭头指向前进的方向。和它们垂直的细线是波峰，在深水里斜着，隔得宽，越近岸越密，也越来越和海岸平行。](tsunami.svg)

海底是斜坡时，海啸斜着进来，走的是五条强调色的测地线。细线是波峰，相邻两条之间隔的时间一样。靠岸的一头水浅，先慢下来，波峰就转向海岸。横竖两个方向按同一比例画，算法见例 2。

## 例题

### 例 1　双曲半平面上的测地线

:term[双曲半平面]{id="math.differential-geometry.hyperbolic-half-plane"}是${y>0}$的点，配上${\frac{\dd x^2+\dd y^2}{y^2}}$。[黎曼度量](lesson:math.differential-geometry.riemannian-metrics)第 6 题证过，有的圆弧、竖直线段是最短的路。现在求出全部:term[测地线]{id="math.differential-geometry.geodesic"}。

(1) 用$L$写出测地线方程，读出:term[克里斯托费尔符号]{id="math.differential-geometry.christoffel-symbols"}。

(2) 求全部单位速率的测地线，它们画出来是什么曲线？

(3) 它是不是测地完备的？

**为什么想到这么做**：$g_{ij}$里没有$x$，所以$x$的方程就是「某个量的导数是零」，一下子降了一阶。再加上速率不变，又有一个一阶的式子。两个合起来，不必去解二阶方程。

**推导**：(1) ${L=\frac{x'^2+y'^2}{2y^2}}$。两个方程依次是

$$
\Bigl(\frac{x'}{y^2}\Bigr)'=0,\qquad \Bigl(\frac{y'}{y^2}\Bigr)'+\frac{x'^2+y'^2}{y^3}=0 .
$$

展开，各乘$y^2$：

$$
x''-\frac2y\,x'y'=0,\qquad y''+\frac1y\,x'^2-\frac1y\,y'^2=0 .
$$

$x'y'$的系数要平分，所以${\Gamma^x_{xy}=\Gamma^x_{yx}=-\frac1y}$。另外${\Gamma^y_{xx}=\frac1y}$，${\Gamma^y_{yy}=-\frac1y}$，其余是零。和[列维-奇维塔联络](lesson:math.differential-geometry.levi-civita-connection)例 1 套公式算的一样。

(2) 第一个方程说$\frac{x'}{y^2}$是常数，记作$c$。单位速率说${x'^2+y'^2=y^2}$。

${c=0}$时，$x$不变，${y'=\pm y}$。解是${y=y_0e^{\pm t}}$，走的是竖直线。

${c\ne0}$时，${x'=cy^2}$。看$\frac{y'}y$怎样变，用上第二个方程：

$$
\Bigl(\frac{y'}y\Bigr)'=\frac{y''}y-\frac{y'^2}{y^2}=-\frac{x'^2}{y^2}=-c^2y^2=-c\,x' .
$$

所以$\frac{y'}y+cx$是常数，写成$cx_0$。单位速率除以$y^2$，是${c^2y^2+\bigl(\frac{y'}y\bigr)^2=1}$。代进去，

$$
(x-x_0)^2+y^2=\frac1{c^2} .
$$

这是圆心在$x$轴上的半圆。两种情形合起来，单位速率的测地线画出来只有竖直线和这样的半圆。反过来，过一点、沿给定的方向，这样的曲线恰有一条。所以每条竖直线、每个这样的半圆，都是测地线走的路。

(3) 竖直线上${y=y_0e^{\pm t}}$，$t$可以取遍$\R$。半圆写成${x=x_0+R\cos\theta}$，${y=R\sin\theta}$，单位速率就是${\lvert\theta'\rvert=\sin\theta}$。由此，从$\theta_1$走到$\theta_2$用的时间是

$$
\Bigl\lvert\ln\tan\frac{\theta_2}2-\ln\tan\frac{\theta_1}2\Bigr\rvert .
$$

$\theta$趋于$0$或$\pi$时，它没有上限。所以每条半圆都要走无穷久，两头都走不完。别的速率只是把时间按比例伸缩，停着不动的更不用说。它是测地完备的。

河滩上的人，从哪里出发，朝哪边直走，都走不到水边。画出来只有半圆那么短，量起来却是无穷长。

沿圆心在原点的单位半圆匀速走，速度沿自己平行。[列维-奇维塔联络](lesson:math.differential-geometry.levi-civita-connection)第 5 题（4）用反演的对称性证过这一条。这里由方程求出了全部的测地线。

### 例 2　海啸到岸前怎样转弯

设海岸是直线${y=0}$，海底是均匀的斜坡。离岸$y$处的水深是${h=\alpha y}$，$\alpha$是正的常数。海啸沿讲解里那个度量的:term[测地线]{id="math.differential-geometry.geodesic"}走，走向和正对海岸的方向成角$\psi$。

(1) 找一个由$\psi$和$h$组成、沿路不变的量。

(2) 在水深$4000$米处${\psi=60^\circ}$。到水深$100$米、$10$米处，$\psi$各是多少？

**为什么想到这么做**：和例 1 一样，$g_{ij}$里没有$x$。度量量的是时间，所以拿时间作参数，$g(\gamma',\gamma')$就是$1$。

**推导**：(1) 度量是${\frac{\dd x^2+\dd y^2}{g_0\alpha y}}$，所以${L=\frac{x'^2+y'^2}{2g_0\alpha y}}$。$L$里没有$x$，所以$x$的方程是

$$
\Bigl(\frac{x'}{g_0\alpha y}\Bigr)'=0 .
$$

取时间作参数，${x'^2+y'^2=g_0\alpha y}$，图上的速率就是波速。沿海岸方向的分量是${x'=\sqrt{g_0\alpha y}\,\sin\psi}$。代进去，$\frac{\sin\psi}{\sqrt{g_0\alpha y}}$不变。水深是${h=\alpha y}$，所以$\frac{\sin\psi}{\sqrt h}$沿路不变。

(2) 水深$100$米处，${\sin\psi=\sin60^\circ\sqrt{\frac{100}{4000}}\approx0.137}$，${\psi\approx7.9^\circ}$。水深$10$米处，${\sin\psi\approx0.043}$，${\psi\approx2.5^\circ}$。

$h$越小，$\sin\psi$越小。波不论从深海哪个方向斜着来，到了岸边都差不多正对着岸。出发时就正对海岸的，${\sin\psi=0}$，一路直走。

所以开头的问题，答案一般是「不是直线」。水深处处一样时，$g_{ij}$是常数，走的都是直线。在斜坡上，除了正对海岸走的，都要转弯。两处之间最先到的一股，会绕着多走一段深水，因为深水里跑得快。

$\psi$不是零时，这条路是摆线（cycloid），和[最速降线](lesson:math.calculus-of-variations.beltrami-identity)是同一种曲线。那里小球的速率正比于落下的高度的平方根。这里波速正比于离岸距离的平方根。求的都是用时最短的路，要取最小的是同一个积分。

模型里海岸是直的，斜坡是均匀的，反射、散射都不算。真的海底高低不平，做预报要拿海底地形图来算。

## 常见误区

- 「能量和长度一样，和怎样走无关。」同一条路，时间缩成一半，速率加倍，能量也变成两倍，长度没有变。所以:term[测地线]{id="math.differential-geometry.geodesic"}换了参数，可以不再使能量驻定。
- 「:term[不定度规]{id="math.differential-geometry.indefinite-metric"}下，两点之间最短的曲线是测地线。」回到$\dd t^2-\dd x^2$里从$(0,0)$到$(10,0)$的例子。只比较${g(c',c')>0}$、$t$一路增加的曲线，没有最短的一条。来回折的时候，$x$变得越接近和$t$一样快，长度就越接近$0$。
- 「在:term[法坐标]{id="math.differential-geometry.normal-coordinates"}里，测地线都是直线。」只管从中心$p$直走出去的一段。不过$p$的测地线，在这张图上一般是弯的。以北极为中心的那种地图上，赤道就画成一个圆。
