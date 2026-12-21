---
id: math.topology.product-topology
title: |
  积拓扑
goal: |
  会写出两个空间的积拓扑，并证明映到积空间的映射连续当且仅当它的各个分量连续。
prerequisites: [math.topology.bases-subspaces, math.topology.continuous-maps]
minutes: 43
summary: |
  积拓扑以开集的积为基；映到积空间的映射连续当且仅当分量连续。
status: reviewed
---

## 这一节要回答的问题

开圆盘${\{(x,y):x^2+y^2<1\}}$是$\R^2$的:term[开集]{id="math.topology.open-set"}（open set），可它不是哪个开区间乘开区间。$\R^2$是两个$\R$的笛卡儿积（Cartesian product），它的开集怎样由$\R$的开集得来？一般地，两个:term[拓扑空间]{id="math.topology.topological-space"}（topological space）$X$、$Y$的积该取哪些开集？怎样取，才能让「点的运动不断开」恰好等于「两个坐标的变化都不断开」？

## 讲解

### 积拓扑

边平行于坐标轴的开正方形全体，是$\R^2$的一个:term[拓扑基]{id="math.topology.basis"}（basis），见[拓扑基与子空间拓扑](lesson:math.topology.bases-subspaces)。所以开圆盘的每一点，都有一个开正方形含它、又含于圆盘（见几何图像）。开正方形是两个开区间的积$(a,b)\times(c,d)$，开圆盘就是许多这样的积的并。照这个样子，拿两边的:term[开集]{id="math.topology.open-set"}的积当基。

::anchor{id="def-product-topology"}
设$X$、$Y$是:term[拓扑空间]{id="math.topology.topological-space"}，$\mathcal B$由全体$U\times V$组成，$U$取遍$X$的开集，$V$取遍$Y$的开集。$\mathcal B$是$X\times Y$上的拓扑基（证明见下），它生成的:term[拓扑]{id="math.topology.topology"}（topology）叫作$X\times Y$上的:term[积拓扑]{id="math.topology.product-topology"}（product topology）；$X\times Y$配上积拓扑，叫作$X$与$Y$的:term[积空间]{id="math.topology.product-space"}（product space）。

:::proof
**证明**：$X\times Y$本身在$\mathcal B$里，[拓扑基](lesson:math.topology.bases-subspaces#def-basis)的条件 (1) 成立。一点同属两个成员，就是它的第一个坐标同属两个$U$，第二个坐标同属两个$V$，所以

$$
(U_1\times V_1)\cap(U_2\times V_2)=(U_1\cap U_2)\times(V_1\cap V_2) .
$$

交还是成员，交里的每一点取这个交本身就行，条件 (2) 成立。
:::

为什么这样定义：两个投影（projection）${\mathrm{pr}_1(x,y)=x}$、${\mathrm{pr}_2(x,y)=y}$理应:term[连续]{id="math.topology.continuous-map"}（continuous）。要它们连续，${\mathrm{pr}_1^{-1}(U)=U\times Y}$和$X\times V$都得是开集，交$U\times V$也得是。所以使两个投影都连续的拓扑都包含$\mathcal B$，也就包含积拓扑。下面的定理说积拓扑自己就使投影连续，所以它是这样的拓扑里最小的，含于其中每一个。

反例：$\mathcal B$自己一般不是拓扑。$(1,3)\times(1,2)$与$(1,2)\times(1,3)$的并是 L 形的开集（见几何图像）。右边伸出的一截有横坐标是$\frac52$的点，上边伸出的一截有纵坐标是$\frac52$的点。它要是$U\times V$，就该含$(\frac52,\frac52)$，可它不含。

边界情况：$X$、$Y$都取:term[离散拓扑]{id="math.topology.discrete-topology"}（discrete topology）时，每个${\{(x,y)\}=\{x\}\times\{y\}}$都是开集，积拓扑也是离散的。

${Y=\{y_0\}}$时，$U\times\varnothing$是空集，基元素（basis element）只剩$U\times\{y_0\}$，它们的并还是这个样子。所以积空间的开集正是全体$U\times\{y_0\}$。${x\mapsto(x,y_0)}$把$X$的开集$U$一个对一个地配成它们，是:term[同胚]{id="math.topology.homeomorphism"}（homeomorphism）：多乘一个单点，空间不变。

### 映到积空间的映射

$t\mapsto(\cos t,\sin t)$的两个坐标都是初等函数（elementary function），点理应不断开地沿单位圆走。下面的定理说，这总是对的。

::anchor{id="thm-product-maps"}
**定理**　设$X$、$Y$、$Z$是:term[拓扑空间]{id="math.topology.topological-space"}，$X\times Y$取:term[积拓扑]{id="math.topology.product-topology"}。(1) 投影${\mathrm{pr}_1:X\times Y\to X}$、${\mathrm{pr}_2:X\times Y\to Y}$都:term[连续]{id="math.topology.continuous-map"}。(2) 映射$f:Z\to X\times Y$连续，当且仅当它的两个分量（component）${f_1=\mathrm{pr}_1\circ f}$、${f_2=\mathrm{pr}_2\circ f}$都连续。

:::proof
**证明**：(1) $U$是$X$的:term[开集]{id="math.topology.open-set"}时，${\mathrm{pr}_1^{-1}(U)=U\times Y}$是基元素。$\mathrm{pr}_2$同理。(2) $f$连续时，$f_1$、$f_2$是连续映射的复合，由[复合的定理](lesson:math.topology.continuous-maps#thm-composition)都连续。

反过来，设$f_1$、$f_2$都连续。${f(z)\in U\times V}$就是${f_1(z)\in U}$并且${f_2(z)\in V}$，所以

$$
f^{-1}(U\times V)=f_1^{-1}(U)\cap f_2^{-1}(V) .
$$

右边是两个开集的交，是$Z$的开集。积拓扑的开集$W$是一些$U_i\times V_i$的并，原像（preimage）保持并（见[像与原像](lesson:math.logic-sets.image-preimage#thm-preimage-operations)），所以$f^{-1}(W)$也是开集。
:::

读法：映到:term[积空间]{id="math.topology.product-space"}的映射，逐个分量看就够了。

::anchor{id="thm-euclidean-product"}
**定理**　$\R^m$、$\R^n$都取:term[标准拓扑]{id="math.topology.standard-topology"}（standard topology），把$(x,y)$（${x\in\R^m}$，${y\in\R^n}$）看成$\R^{m+n}$的点。这时$\R^m\times\R^n$的积拓扑就是$\R^{m+n}$的标准拓扑。

:::proof
**证明**：$\R^{m+n}$里距离的平方，是前$m$个、后$n$个坐标差的平方和相加，所以

$$
\max\bigl\{d_2(x,a),\,d_2(y,b)\bigr\}\le d_2\bigl((x,y),(a,b)\bigr)\le d_2(x,a)+d_2(y,b) .
$$

右边的不等号，是因为平方以后多出非负的一项$2d_2(x,a)\,d_2(y,b)$。

设基元素$U\times V$含$(a,b)$。$U$是开集，有$r_1>0$使${B(a,r_1)\subseteq U}$。同样有$r_2>0$使${B(b,r_2)\subseteq V}$，取$r$为两者中较小的一个。由左边的不等号，:term[开球]{id="math.topology.open-ball"}（open ball）$B\bigl((a,b),r\bigr)$含于$B(a,r)\times B(b,r)$，也就含于$U\times V$，所以基元素是标准拓扑的开集。

反过来，标准拓扑的开集$W$含$(a,b)$时，有开球${B\bigl((a,b),r\bigr)\subseteq W}$。由右边的不等号，它含着基元素$B(a,\frac r2)\times B(b,\frac r2)$：那里的点到$(a,b)$的距离小于${\frac r2+\frac r2=r}$。由[判断基的定理](lesson:math.topology.bases-subspaces#thm-basis-criterion)，积拓扑的基也是标准拓扑的基，两个:term[拓扑]{id="math.topology.topology"}相同。
:::

读法：$\R^n$就是$n$个$\R$的积，以后不加区分。开头的$t\mapsto(\cos t,\sin t)$两个分量都是初等函数，由映到积空间的定理，它是$\R\to\R^2$的连续映射。

### 子空间与积

单位圆周${S^1=\{(x,y)\in\R^2:x^2+y^2=1\}}$取:term[子空间拓扑]{id="math.topology.subspace-topology"}（subspace topology）。$S^1\times S^1$当作:term[积空间]{id="math.topology.product-space"}、当作$\R^4$的:term[子空间]{id="math.topology.subspace"}（subspace），:term[拓扑]{id="math.topology.topology"}一样吗？

::anchor{id="thm-restriction"}
**定理**　设$X$、$Y$、$Z$是:term[拓扑空间]{id="math.topology.topological-space"}，${A\subseteq X}$取子空间拓扑。(1) 包含映射（inclusion map）${i:A\to X}$:term[连续]{id="math.topology.continuous-map"}，所以连续映射$f:X\to Y$在$A$上的限制（restriction）$f\circ i$连续。(2) 连续映射$g:Z\to X$的像落在$A$里时，看成$Z\to A$的映射，它仍连续。

:::proof
**证明**：(1) :term[开集]{id="math.topology.open-set"}$U$的原像${i^{-1}(U)=U\cap A}$是$A$的开集，再用复合的定理。(2) $A$的开集是$U\cap A$的样子。像落在$A$里，所以${g^{-1}(U\cap A)=g^{-1}(U)}$，是开集。
:::

读法：把定义域缩小到子空间，或把所到的空间缩小到像所在的子空间，都不破坏连续。[连续映射与同胚](lesson:math.topology.continuous-maps)只对:term[度量空间]{id="math.topology.metric-space"}（metric space）的子空间说过包含映射连续。这条定理的 (1) 说的是，任何子空间都这样。

::anchor{id="thm-product-subspace"}
**定理**　设${A\subseteq X}$，${B\subseteq Y}$，都取子空间拓扑。$A\times B$作为$X\times Y$的子空间，拓扑就是$A$与$B$的:term[积拓扑]{id="math.topology.product-topology"}。

:::proof
**证明**：子空间$A\times B$的开集，是$X\times Y$的开集（一些$U_i\times V_i$的并）与它的交。交对并可以分配：

$$
\Bigl(\bigcup_iU_i\times V_i\Bigr)\cap(A\times B)=\bigcup_i\,(U_i\cap A)\times(V_i\cap B) .
$$

右边每一项都是$A$的开集与$B$的开集的积，所以子空间的开集都是积拓扑的开集。反过来，$A$的开集都是某个$U\cap A$，$B$的也一样。所以积拓扑的开集，即这样一些积的并，都是子空间的开集，两个拓扑相同。
:::

读法：先取子空间再取积，和先取积再取子空间，结果一样。所以积空间$S^1\times S^1$是$\R^2\times\R^2$的子空间。由$\R^m\times\R^n$的定理，它也就是$\R^4$的子空间${\{x_1^2+x_2^2=1,\ x_3^2+x_4^2=1\}}$。圆柱面$S^1\times[0,1]$同样就是$\R^3$里的那个圆柱面。

### 四则运算

$(x,y)\mapsto xy$、$(x,y)\mapsto x^2+y^2$这类映射很常见，下面的定理一次处理它们。

::anchor{id="thm-arithmetic"}
**定理**　设$Z$是:term[拓扑空间]{id="math.topology.topological-space"}，$u,v:Z\to\R$:term[连续]{id="math.topology.continuous-map"}，则$u+v$、$uv$连续；$v$处处不为$0$时，$\frac uv$也连续。

:::proof
**证明**：由映到:term[积空间]{id="math.topology.product-space"}的定理和$\R^m\times\R^n$的定理，${g(z)=\bigl(u(z),v(z)\bigr)}$是$Z\to\R^2$的连续映射。加法${s(x,y)=x+y}$满足${|s(x,y)-s(a,b)|\le|x-a|+|y-b|}$，两项都不超过两点的距离。所以两点距离小于${\delta=\frac\varepsilon2}$时，和相差小于$\varepsilon$。乘法${m(x,y)=xy}$满足

$$
|xy-ab|\le|x|\,|y-b|+|b|\,|x-a| .
$$

两点距离小于${\delta\le1}$时${|x|<|a|+1}$，右边小于${(|a|+|b|+1)\delta}$。所以取${\delta=\min\{1,\frac{\varepsilon}{|a|+|b|+1}\}}$即可，$s$、$m$都连续（见[连续映射与同胚](lesson:math.topology.continuous-maps#thm-epsilon-delta)）。${u+v=s\circ g}$、${uv=m\circ g}$是复合，也连续。

$v$处处不为$0$时，由限制那条定理的 (2)，它是映到$\R\setminus\{0\}$的连续映射。$\frac1t$在$\R\setminus\{0\}$上处处连续（见[连续与间断](lesson:math.calculus.continuity#thm-continuity-arithmetic)）。

这里把$\R\setminus\{0\}$当作:term[度量空间]{id="math.topology.metric-space"}$\R$的:term[子空间]{id="math.topology.subspace"}。由[$\varepsilon$-$\delta$的那条定理](lesson:math.topology.continuous-maps#thm-epsilon-delta)，$\frac1t$是连续映射。复合得$\frac1v$连续，乘以$u$就得$\frac uv$。
:::

读法：坐标的多项式、分母处处不为$0$的分式都连续，不必回到:term[开集]{id="math.topology.open-set"}。例如去掉原点的平面上，$x\mapsto\frac x{|x|}$把每一点沿半径推到单位圆上，它连续。它的分量是$\frac{x_1}{|x|}$、$\frac{x_2}{|x|}$，分母是坐标平方和的开方，连续又不为$0$。以后[同伦](lesson:math.topology.homotopy)一节的${(1-t)f+tg}$也靠它。

## 几何图像

![两幅图，各画一条横的数轴和一条竖的数轴，都标着实数集的符号。左图是一个虚线圆，圆里有一个圆点 p，含 p 的一个小虚线矩形整个在圆里，涂成强调色，标着 U × V；矩形左右两边用浅色细线连到横轴，横轴上那一段用强调色加粗、两端是空心圈，标着 U；上下两边连到纵轴，纵轴上那一段同样画法，标着 V；下面写着开圆盘每一点都在某个 U × V 里。右图横轴、纵轴上都标着 1、2、3，一块 L 形的区域边线全是虚线，涂成强调色，它由横坐标 1 到 3、纵坐标 1 到 2 的矩形和横坐标 1 到 2、纵坐标 1 到 3 的矩形拼成；L 形里有两个圆点，分别在右边伸出的一截和上边伸出的一截里，右上角的空缺处有一个空心圈，旁边写着不在里面；下面写着开集，却不是 U × V](product-open.svg)

左图：开圆盘里的点$p$有一个开矩形$U\times V$含它、又含于圆盘。$U$、$V$分别画在两条轴上。所以开圆盘是许多这样的矩形的并，是:term[积拓扑]{id="math.topology.product-topology"}的:term[开集]{id="math.topology.open-set"}。右图：两个开矩形的并是开集，两个圆点在并里，空心圈$(\frac52,\frac52)$不在，所以它不是哪一个$U\times V$。

## 例题

### 例 1　机械臂的手在哪里

一个平面机械臂有两个转动关节，设它们都能转整圈，肩到肘长$2$，肘到手长$1$。证明手的位置随两个关节的方向:term[连续]{id="math.topology.continuous-map"}地变，并求手够得着哪些地方。

**为什么想到这么做**：转角转满一圈会从$2\pi$跳回$0$，不好当变量。改记关节的方向，即单位圆上的点，两个关节合起来就是:term[积空间]{id="math.topology.product-space"}$S^1\times S^1$的一点。手的坐标是它的多项式，就能用讲解里的定理。

**推导**：记上臂的方向${(x_1,x_2)=(\cos\theta_1,\sin\theta_1)}$，前臂相对上臂转过的方向${(x_3,x_4)=(\cos\theta_2,\sin\theta_2)}$。$(x_1,x_2,x_3,x_4)$就在$\R^4$的:term[子空间]{id="math.topology.subspace"}$S^1\times S^1$里（见讲解里子空间与积的定理）。由和角公式，手的位置是

$$
h=\bigl(2x_1+x_1x_3-x_2x_4,\ \ 2x_2+x_2x_3+x_1x_4\bigr) .
$$

每个$x_k$是$\R^4\to\R$的投影在$S^1\times S^1$上的限制，连续。由四则运算的定理，$h$的两个分量都连续。再由映到积空间的定理，$h:S^1\times S^1\to\R^2$连续。

上臂、前臂方向的夹角是$\theta_2$，所以${|h|^2=4+1+4\cos\theta_2=5+4x_3}$。$x_3$取遍$[-1,1]$，手到肩的距离就取遍$[1,3]$：前臂折回来时最近，伸直时最远。

$\theta_2$不变、肩关节转一圈时，整条手臂跟着绕肩转一圈，手的方向也取遍。所以手够得着的是以肩为圆心、内半径$1$、外半径$3$的圆环，连同内外两圈边界。离肩不到$1$的地方，手反而够不着。

双摆的两个摆角也各在一个圆周上，它的:term[位形空间]{id="physics.analytical-mechanics.configuration-space"}（configuration space）也是$S^1\times S^1$，见[约束与广义坐标](lesson:physics.analytical-mechanics.constraints#def-configuration-space)。

### 例 2　把整个平面装进一块正方形

[连续映射与同胚](lesson:math.topology.continuous-maps)例 1 证过，${k(x)=\frac x{1+|x|}}$是$\R$到$(-1,1)$的:term[同胚]{id="math.topology.homeomorphism"}，把整条数轴压进一小段。平面能不能也这样压进开正方形$(-1,1)\times(-1,1)$？证明：把两个同胚并排放，得到:term[积空间]{id="math.topology.product-space"}之间的同胚。再由此回答这个问题。

**为什么想到这么做**：映到积空间的映射可以逐个分量看。两个同胚并排放，每个分量都是一个同胚和一个投影的复合，逆映射（inverse map）也是。

:::proof
**证明**：设$f:X\to X'$、$g:Y\to Y'$是同胚，令${F(x,y)=\bigl(f(x),g(y)\bigr)}$。$F$的两个分量是$f\circ\mathrm{pr}_1$、$g\circ\mathrm{pr}_2$，都是连续映射的复合。由映到积空间的定理，$F$:term[连续]{id="math.topology.continuous-map"}。

同样，${G(x',y')=\bigl(f^{-1}(x'),g^{-1}(y')\bigr)}$也连续。两个方向的复合都是恒等映射（identity map），所以$F$是双射（bijective），$G$是它的逆映射。$F$和它的逆映射都连续，$F$是同胚。
:::

**推导**：取${X=Y=\R}$，${X'=Y'=(-1,1)}$，${f=g=k}$。由$\R^m\times\R^n$的定理，$\R\times\R$就是$\R^2$。$(-1,1)\times(-1,1)$也就是$\R^2$的:term[子空间]{id="math.topology.subspace"}开正方形（见讲解里子空间与积的定理）。所以

$$
(x,y)\mapsto\Bigl(\frac x{1+|x|},\ \frac y{1+|y|}\Bigr)
$$

是$\R^2$到开正方形的同胚。平面无边无际，正方形却很小，可只看点和:term[开集]{id="math.topology.open-set"}，两者分不出来。离原点越远的点，被挤得越靠近正方形的边，边本身却不在正方形里。

## 常见误区

- 「:term[积空间]{id="math.topology.product-space"}的:term[开集]{id="math.topology.open-set"}都是$U\times V$。」不对：开圆盘是$\R^2$的开集，它含$(0.9,0)$和$(0,0.9)$。它要是$U\times V$，就得含$(0.9,0.9)$，这一点却在圆外。积空间的开集是这些积的并。
- 「$\R^2\to\R$的映射，固定一个坐标后对另一个坐标都:term[连续]{id="math.topology.continuous-map"}，它就连续。」不对：${f(x,y)=\frac{xy}{x^2+y^2}}$、${f(0,0)=0}$固定哪个坐标都连续（见[多元函数的极限与连续](lesson:math.vector-calculus.multivariable-limits#def-continuous)的边界情况）。可$t\mapsto(t,t)$连续，而$t\ne0$时${f(t,t)=\frac12}$。复合在 0 处断开，所以$f$不连续：讲解的定理只管映到积空间的映射。
