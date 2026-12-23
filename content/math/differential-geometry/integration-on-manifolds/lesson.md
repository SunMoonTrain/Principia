---
id: math.differential-geometry.integration-on-manifolds
title: |
  定向与流形上的积分
goal: |
  会判断流形能不能定向，用单位分解说明微分形式的积分和坐标卡无关，并计算球面这类流形上的积分。
prerequisites: [math.differential-geometry.differential-forms, math.differential-geometry.riemannian-metrics, math.vector-calculus.line-integrals, math.topology.heine-borel]
minutes: 130
summary: |
  取好定向，用单位分解把各张卡上的积分拼成一个数。
status: reviewed
---

## 这一节要回答的问题

一年里，全球一共降了多少水？

雨量画在一本地图里，每页画地面的一块。相邻的两页有重叠，一页上各处的比例尺也不一样。一页一页地加，重叠的地方就算了两遍。

换一本地图，分页、比例尺全变了。怎样加，才保证算出的是同一个数？

## 讲解

### 一页上的积分

先看一页。它是地球表面的一张:term[坐标卡]{id="math.differential-geometry.chart"}（coordinate chart），坐标是$x$、$y$。地面配着由空间的点积（dot product）得来的:term[黎曼度量]{id="math.differential-geometry.riemannian-metric"}（Riemannian metric）$g$。

图上的一小格$\dd x\,\dd y$，在地面上的面积约是$\sqrt{\lvert g\rvert}\,\dd x\,\dd y$。设$P$是一年降水的深度，这一页的雨量就是

$$
\int P\sqrt{\lvert g\rvert}\,\dd x\,\dd y .
$$

比例尺的毛病，$\sqrt{\lvert g\rvert}$已经治好了。由[体积元的定理](lesson:math.differential-geometry.riemannian-metrics#thm-volume-element)，同一块地画在两页上，各算一遍，得到同一个数。

还剩两件事。一件是重叠：一页盖不住整个地球，拼起来时怎样才不重复？

另一件是正负号。穿过曲面的水，要分从哪一面来，它是一个 2 形式。[微分形式与外积](lesson:math.differential-geometry.differential-forms#thm-area-form)里，换坐标时冒出来的行列式带着正负号。积分时怎样处理它，那里留到了现在。

先办后一件。省得操心收不收敛，先只积「离开一段就是零」的形式。

::anchor{id="def-support"}
设$M$是:term[光滑流形]{id="math.differential-geometry.smooth-manifold"}（smooth manifold），$\omega$是$M$上的函数或者:term[微分形式]{id="math.differential-geometry.differential-form"}（differential form）。使$\omega$不为零的点的全体，在$M$中取闭包（closure），得到的集合叫作$\omega$的:term[支集]{id="math.differential-geometry.support"}（support）。支集是紧致（compact）的时，说$\omega$有紧支集（compact support）。

读法：支集外面的点，不但自己那里是零，附近也全是零。

例如$\R$上的函数$\max(0,1-x^2)$，支集是$[-1,1]$，它有紧支集。函数$x$在$0$处是零，$0$却在它的支集里，因为紧挨着的点上它不是零。

为什么要取闭包：有的光滑的式子只在一张卡里有定义。它的支集是卡里的紧致集时，在卡外补成零，就在整个$M$上光滑。道理和[截断函数的定理](lesson:math.differential-geometry.tensor-fields#thm-cutoff)的末段一样，下面反复这样补。

边界情况：闭包是在$M$里取的。${M=(0,1)}$时，常数函数$1$的支集是整个$(0,1)$，[不紧致](lesson:math.topology.compactness#thm-compact-subset)。

::anchor{id="def-chart-integral"}
设$M$是$n$维光滑流形，$(U,\varphi)$是$M$的坐标卡，坐标依次是$x^1,\dots,x^n$。设$M$上的$n$形式$\omega$有紧支集，支集含于$U$，在$U$上${\omega=f\,\dd x^1\wedge\dots\wedge\dd x^n}$。规定$\omega$在这张卡里的积分是${\int_{(U,\varphi)}\omega=\int_{\varphi(U)}f\,\dd x^1\cdots\dd x^n}$，右边是普通的重积分，$f$看成坐标的函数。

读法：照卡里坐标的次序写好，把$\wedge$去掉，当重积分来算。

为什么这样定：坐标网里的一小格，各边是$\Delta x^i\,\partial_i$，$\partial_i$是:term[坐标基]{id="math.differential-geometry.coordinate-basis"}（coordinate basis）。把这些边喂给$\omega$，报的是$f\,\Delta x^1\cdots\Delta x^n$。各格加起来，就是重积分的黎曼和（Riemann sum）。

右边总是一个有限的数。$f$在$\varphi(U)$外补成零，就在整个$\R^n$上连续，只在一个有界的范围里不为零。

::anchor{id="thm-chart-integral"}
**定理（换坐标卡）**　设$(U,\varphi)$、$(V,\psi)$是$n$维光滑流形$M$的两张坐标卡，坐标依次是$x^i$和$\bar x^a$，在$U\cap V$上记${J=\det\Bigl(\pdv{\bar x^a}{x^i}\Bigr)}$。设$M$上的$n$形式$\omega$有紧支集，支集含于$U\cap V$。若$J$在$U\cap V$上处处为正，则$\omega$在两张卡里的积分相等。若$J$在$U\cap V$上处处为负，则两个积分差一个负号。

:::proof
**证明**：把$\omega$用两组坐标各写一遍，系数记作$f$和$\bar f$。由[有向面积元的定理](lesson:math.differential-geometry.differential-forms#thm-area-form)的 (2)，

$$
\dd\bar x^1\wedge\dots\wedge\dd\bar x^n=J\,\dd x^1\wedge\dots\wedge\dd x^n,\qquad\text{所以}\quad f=\bar f\,J .
$$

重积分的[换元公式](lesson:math.vector-calculus.change-of-variables#thm-change-of-variables)（change of variables formula）带绝对值：

$$
\int\bar f\,\dd\bar x^1\cdots\dd\bar x^n=\int\bar f\,\lvert J\rvert\,\dd x^1\cdots\dd x^n .
$$

$J$处处为正时，右边的被积函数就是$f$。$J$处处为负时，它是$-f$。

换元公式那里写的是两个、三个变量的区域。变量有$n$个，被积函数在一个紧致集以外是零时，公式一样。这是定理，这里不证。
:::

读法：形式自带的行列式有正负，换元公式要的是绝对值。两者要么正好对上，要么差一个负号。

最简单的例子是平面上对调两个坐标，这时${J=-1}$。${\dd x\wedge\dd y}$照$(y,x)$的次序来写，是${-\dd y\wedge\dd x}$，积分跟着变号。

换算来回都光滑，两个方向的行列式相乘是$1$，所以$J$处处不为零。可$U\cap V$也许分成几片，$J$在这一片为正，在那一片为负，定理就用不上。要绕开它，得挑一套坐标卡，互相换算时行列式都是正的。

### 定向

::anchor{id="def-orientable-manifold"}
设$M$是$n$维:term[光滑流形]{id="math.differential-geometry.smooth-manifold"}。$M$的一族:term[坐标卡]{id="math.differential-geometry.chart"}，如果定义域合起来是$M$，并且任意两张卡在重叠处换算的雅可比行列式（Jacobian determinant）都处处为正，就叫作$M$的定向图册（oriented atlas）。$M$有定向图册时，说$M$是:term[可定向]{id="math.differential-geometry.orientable-manifold"}（orientable）的，否则说$M$不可定向（non-orientable）。

::anchor{id="def-orientation"}
取定光滑流形$M$的一个定向图册$\mathcal A$，就说给$M$取定了一个:term[定向]{id="math.differential-geometry.manifold-orientation"}（orientation），这时$M$叫作定向流形（oriented manifold）。两个定向图册合起来仍是定向图册时，算作同一个定向。$M$的一张坐标卡，如果和$\mathcal A$的每张卡换算的雅可比行列式都处处为正，就说它合乎定向（positively oriented）。

读法：可定向，说的是挑得出这样一套卡。定向，是选定了用哪一套。

为什么要求处处为正：两张合乎定向的卡之间，行列式也为正，因为可以借$\mathcal A$里的卡中转，得到两个正数的乘积。由换坐标卡的定理，互相换算时，形式的积分就不变。

一张卡就盖得住的流形，都可定向。

::anchor{id="def-standard-orientation"}
$\R^n$照直角坐标$(x^1,\dots,x^n)$这一张卡取的定向，叫作标准定向（standard orientation）。

再看单位球面。[光滑流形](lesson:math.differential-geometry.manifolds)例 1 用两张球极投影（stereographic projection）盖住它，坐标是$(u,v)$和$(\bar u,\bar v)$。用极坐标（polar coordinates）看，换算不改变转角$\alpha$，只把离原点的距离$\rho$变成$\frac1\rho$。所以

$$
\dd\bar u\wedge\dd\bar v=\frac1\rho\,\dd\Bigl(\frac1\rho\Bigr)\wedge\dd\alpha=-\frac1{\rho^3}\,\dd\rho\wedge\dd\alpha=-\frac1{\rho^4}\,\dd u\wedge\dd v .
$$

行列式处处为负，这两张卡不是定向图册。毛病好治：把第二张卡的$\bar v$换成$-\bar v$，行列式就处处为正了。所以球面可定向。

可见手上的卡凑不成定向图册，也许只是有几张拿反了。要断定不可定向，得说明怎样换卡都不行。

::anchor{id="thm-chart-sign"}
**定理（连成一片的卡不会半途翻面）**　设$M$是定向流形，$(U,\varphi)$是$M$的坐标卡，$U$的任意两点都有$U$里的连续曲线相连。则$\varphi$合乎定向，或者把$\varphi$的第一个坐标换成相反数以后，合乎定向。

:::proof
**证明**：任取$p\in U$，再取定向图册里含$p$的一张卡。看从它到$\varphi$的换算，行列式在$p$处是正是负。换用定向图册里另一张含$p$的卡，行列式只多乘一个正数，正负不变。所以每一点都有一个确定的符号$s$，取$1$或$-1$。

在$p$附近一直用同一张卡来算，行列式连续，又不为零，所以$s$在$p$附近不变。沿着$U$里的一条连续曲线走，$s$就是时刻的连续函数。它只取两个值，由[介值定理](lesson:math.calculus.closed-interval-properties#thm-intermediate-value)（intermediate value theorem），它是常数。于是$s$在整个$U$上是同一个数。

这个数是$1$时，$\varphi$合乎定向。是$-1$时，把第一个坐标换成相反数，所有的行列式都变号，就合乎定向了。
:::

读法：定向取好以后，一张连成一片的卡，要么整张是正的，要么整张是反的。

::anchor{id="def-opposite-orientation"}
设$M$是定向流形。把定向图册里每张卡的第一个坐标都换成相反数，得到的仍是定向图册，它给出的定向叫作和原来相反的定向（opposite orientation）。取了相反定向的$M$记作$-M$。

$M$的任意两点都有连续曲线相连时，定向恰好有两种，互相相反。照上面证明的办法比较两个定向图册，每一点有一个符号，一路上不变。

边界情况：$M$分成几片时，各片可以分别选，两个不相交的球面有四种定向。

### 曲面的正面

[曲面积分](lesson:math.vector-calculus.surface-integrals#def-oriented-surface)里也说过这件事：在曲面上处处选定一个单位法向量（unit normal vector），随点连续地变，就成了有向曲面（oriented surface）。两种说法是一回事。

::anchor{id="thm-surface-orientation"}
**定理（曲面的定向和法向量）**　设${S\subseteq\R^3}$是:term[正则曲面]{id="math.differential-geometry.regular-surface"}（regular surface），当作二维:term[光滑流形]{id="math.differential-geometry.smooth-manifold"}。(1) $S$:term[可定向]{id="math.differential-geometry.orientable-manifold"}，当且仅当能在$S$上处处选定一个单位法向量$\vb n$，随点连续地变。(2) 选定这样的$\vb n$以后，$S$恰有一个:term[定向]{id="math.differential-geometry.manifold-orientation"}，使得:term[局部参数化]{id="math.differential-geometry.local-parametrization"}（local parametrization）$\vb r(u,v)$给出的坐标$(u,v)$合乎定向，当且仅当$\vb r_u\times\vb r_v$处处和$\vb n$同向。

:::proof
**证明**：设$(u,v)$和$(\bar u,\bar v)$是两个局部参数化给出的坐标。在重叠处用链式法则展开叉积（cross product），得

$$
\vb r_u\times\vb r_v=J\,(\vb r_{\bar u}\times\vb r_{\bar v}),\qquad J=\frac{\partial(\bar u,\bar v)}{\partial(u,v)} .
$$

所以，两个叉积同向的地方${J>0}$，反向的地方${J<0}$。

先设有连续的$\vb n$。$\vb r_u\times\vb r_v$和$\vb n$平行，不为零，所以${(\vb r_u\times\vb r_v)\cdot\vb n}$连续，不为零。把参数的区域都取成小圆盘，它在每个圆盘上就不变号，是负的就对调$u$和$v$。这样得到一族卡，盖住$S$，叉积都和$\vb n$同向，所以两两的$J$都为正。

因此$S$可定向。另一个局部参数化合乎这个定向，正是要叉积处处和$\vb n$同向。合乎 (2) 的定向都得含有这族卡，所以只有一个。

反过来，设$S$取定了定向。取合乎定向的局部参数化，用$\vb r_u\times\vb r_v$的方向定$\vb n$。这样的参数化每点附近都有：把区域缩成小圆盘，不合乎定向时对调$u$和$v$。换一个来算，$J$为正，$\vb n$不变，所以$\vb n$处处有定义，也连续。
:::

读法：给曲面取定向，就是选定哪一面是正面。站在正面看，从$\vb r_u$转不到半圈到$\vb r_v$，是逆时针的。

莫比乌斯带（Möbius strip）去掉边，是$\R^3$里的正则曲面。它选不出连续的$\vb n$，见[曲面积分与通量](lesson:math.vector-calculus.surface-integrals)第 7 题。所以它不可定向。

拓扑还有第三种说法。曲面:term[可定向]{id="math.topology.orientable"}（orientable），是指里面没有和莫比乌斯带同胚（homeomorphic）的一部分，见[可定向性与剪开再粘](lesson:math.topology.orientability#def-orientable)。对二维光滑流形，它和这里的说法一致。这是定理，这里不证。

### 单位分解

再来办重叠。两页都画到的地方，各算一半，就不重复了。可权重要是在页边突然从一份变成半份，以后对它求导就麻烦，最好光滑地过渡。

::anchor{id="def-partition-of-unity"}
设$K$是:term[光滑流形]{id="math.differential-geometry.smooth-manifold"}$M$的非空紧致集，$M$的有限个开集$U_1,\dots,U_m$合起来包含$K$。设$\rho_1,\dots,\rho_m$是$M$上的光滑函数，满足：(1) 在$M$上处处${\rho_a\ge0}$，并且${\sum_a\rho_a\le1}$；(2) 每个$\rho_a$的:term[支集]{id="math.differential-geometry.support"}（support）紧致，含于$U_a$；(3) 在$K$的每一点，${\sum_a\rho_a=1}$。这组函数就叫作$K$上从属于$U_1,\dots,U_m$的:term[单位分解]{id="math.differential-geometry.partition-of-unity"}（partition of unity）。

读法：$\rho_a$是第$a$页的权重。没走到页边，它就已经降成零了。

为什么这样定义：

- 加起来是$1$，保证$K$的每一处恰好算一遍。
- 支集含于$U_a$，保证$\rho_a$乘上只在$U_a$里有定义的东西，可以在外面补成零。
- 只有有限个，求和与积分随便换次序。

反例：把$\R$在一点切开，左边一半全归第一个权重，右边一半全归第二个。加起来处处是$1$，可两个权重在切口处都断开，不光滑，支集也不紧致。

$M$自己紧致时，可以取${K=M}$。不紧致时，有限个紧致集盖不住$M$，权重不会处处加起来是$1$，所以 (3) 只在$K$上要求。

权重从哪里来？先要一种光滑地升起、又光滑地落回零的函数。

::anchor{id="def-bump-function"}
设$M$是光滑流形。$M$上不恒为零的光滑函数$h$，如果处处${h\ge0}$，并且有紧支集，就叫作鼓包函数（bump function）。

照[张量场](lesson:math.differential-geometry.tensor-fields#thm-cutoff)那一节的记号，${t>0}$时${\eta(t)=e^{-1/t}}$，别处${\eta(t)=0}$。它在$\R$上光滑，理由那里写过。于是$\eta(1-x^2)$是$\R$上的鼓包函数，只在$(-1,1)$里不为零。

::anchor{id="thm-partition-of-unity"}
**定理（单位分解）**　设$K$是光滑流形$M$的非空紧致集，$M$的有限个开集$U_1,\dots,U_m$合起来包含$K$。则$K$上有从属于$U_1,\dots,U_m$的单位分解。

:::proof
**证明思路**：先在每一点造一个鼓包。任取$p\in K$，它在某个$U_a$里。在含$p$的一张:term[坐标卡]{id="math.differential-geometry.chart"}里，用$\eta$作一个在那里为正的鼓包函数。缩得够小，支集就含于$U_a$。

再用紧致。鼓包函数为正的地方是开集，这些开集合起来包含$K$，所以[挑得出有限个](lesson:math.topology.compactness#thm-compact-subset)也包含$K$。每个鼓包分给一个装得下它支集的$U_a$，分到一处的加起来，记作$\sigma_a$。总和${s=\sum_a\sigma_a}$在$K$上处处为正。

最后除以总和。${K=M}$时，令${\rho_a=\frac{\sigma_a}s}$就行。一般的$K$，外面的$s$可能是零，除不得。这时用$\eta$再造一个光滑的开关，在$s$很小的地方先把权重关掉。

完整的证明见第 5 题。挑选只做有限次，用不着选择公理。
:::

读法：先随便给权重，只求处处有人管，再除以总数，就像把得票折算成百分比。

只有一个开集时，定理给出一个光滑函数，支集在这个开集里，在整片$K$上恒为$1$。以前的:term[截断函数]{id="math.differential-geometry.cutoff-function"}（cutoff function）只保证在一点为$1$，现在能管一整片。

$M$不紧致，又要处处加起来是$1$时，也有相应的单位分解。这时函数可能有无穷多个，但每一点附近只有有限个不恒为零。证明要用到$M$是:term[第二可数]{id="math.differential-geometry.second-countable"}（second countable）的。这是定理，这里不证。

[黎曼度量](lesson:math.differential-geometry.riemannian-metrics#def-riemannian-metric)那一节说，每个光滑流形上都有:term[黎曼度量]{id="math.differential-geometry.riemannian-metric"}（Riemannian metric），当时缺的工具就是单位分解。$M$紧致时，用有限张坐标卡盖住它，在第$a$张卡里取${g_a=\sum_i(\dd x^i)^2}$，再令

$$
g=\sum_a\rho_a\,g_a .
$$

喂进同一支不为零的箭两次，每一项都不小于$0$。权重加起来是$1$，所以至少有一项为正，$g$是正定的（positive definite）。一般的$M$，换成无穷多个函数的单位分解，证法一样。

### 整个流形上的积分

::anchor{id="def-form-integral"}
设$M$是$n$维定向流形，$n$形式$\omega$有紧支集。$\omega$不恒为零时，取有限张合乎:term[定向]{id="math.differential-geometry.manifold-orientation"}的:term[坐标卡]{id="math.differential-geometry.chart"}$(U_a,\varphi_a)$盖住$\omega$的:term[支集]{id="math.differential-geometry.support"}，再取支集上从属于这些$U_a$的:term[单位分解]{id="math.differential-geometry.partition-of-unity"}$\rho_a$。规定$\omega$在$M$上的积分是${\int_M\omega=\sum_a\int_{(U_a,\varphi_a)}\rho_a\omega}$。$\omega$恒为零时，规定${\int_M\omega=0}$。

读法：每页先乘权重，各自积分，再加起来。支集紧致，所以有限张卡总够用。

::anchor{id="thm-form-integral"}
**定理（积分和取法无关）**　设$M$是$n$维定向流形，$\omega$、$\tau$是$M$上有紧支集的$n$形式。(1) $\int_M\omega$和坐标卡、单位分解的取法都无关，支集含于一张合乎定向的坐标卡时，它就是$\omega$在这张卡里的积分。(2) 对任意实数$b$、$c$，${\int_M(b\omega+c\tau)=b\int_M\omega+c\int_M\tau}$。(3) ${\int_{-M}\omega=-\int_M\omega}$。

:::proof
**证明**：(1) 设另外取了坐标卡$(V_b,\psi_b)$和单位分解$\sigma_b$。在$\omega$的支集上${\sum_b\sigma_b=1}$，在支集外$\omega$是零。所以处处${\omega=\sum_b\sigma_b\omega}$，于是

$$
\int_{(U_a,\varphi_a)}\rho_a\omega=\sum_b\int_{(U_a,\varphi_a)}\rho_a\sigma_b\omega=\sum_b\int_{(V_b,\psi_b)}\rho_a\sigma_b\omega .
$$

第一个等号，是重积分的线性。第二个等号，是因为$\rho_a\sigma_b\omega$的支集紧致，含于$U_a\cap V_b$，两张卡又都合乎定向，用换坐标卡的定理。

对$a$求和，左边是用第一套取法算的。同理${\sum_a\rho_a\omega=\omega}$，所以右边加起来是${\sum_b\int_{(V_b,\psi_b)}\sigma_b\omega}$，正是用第二套取法算的。

支集含于一张卡时，只用这一张卡，权重在支集上就是$1$。上面只用到权重在支集上加起来是$1$。所以单位分解取在更大的紧致集上，得到的也是这个数。

(2) 两个支集的并还是紧致的。在它上面取同一套单位分解来算三个积分，再用重积分的线性。(3) 每张卡的第一个坐标换成相反数，就合乎$-M$的定向。由换坐标卡的定理，每一项都变号。
:::

读法：换一套卡，分页、权重全变，总数不变，只要新的卡合乎同一个定向。

边界情况：支集不紧致时，积分可以发散，$\R$上的$\dd x$就是。$M$自己紧致时，每个$n$形式都有紧支集。

单位分解用来下定义、证定理。手算靠下面这条：用一张大卡，漏掉一点点。

::anchor{id="thm-thin-set"}
**定理（挖掉薄的集合）**　说$M$的一个子集是薄的，是指在$M$的每张坐标卡里，它落在卡内任一紧致集中的部分，对任意${\varepsilon>0}$，都能用坐标的有限个小方块盖住，体积之和小于$\varepsilon$。设$M$是$n$维定向流形，$n$形式$\omega$有紧支集。设$(W,\psi)$是合乎定向的坐标卡，在其中${\omega=f\,\dd x^1\wedge\dots\wedge\dd x^n}$，并且$W$以外的部分是薄的。则${\int_M\omega=\int_{\psi(W)}f\,\dd x^1\cdots\dd x^n}$，右边当作反常积分（improper integral）。

读法：少画了几个点、几条线，不影响总量。当作反常积分，就是先在$W$的一块紧致区域上算，再让它扩大，最后包含$W$的每个紧致集。

例如，曲面上的有限个点、有限段光滑曲线都是薄的。

曲线薄，是因为在卡内一个紧致集附近，它的坐标变化的快慢有上界。分成$N$小段，$N$很大时，碰到紧致集的每段都落进边长$\frac cN$的方块。$c$是常数，总面积不超过$\frac{c^2}N$，$N$越大越小。

:::proof
**证明思路**：在$W$里取一块紧致的区域$D$。把$\omega$拆成${\sum_a\rho_a\omega}$，看每一份在外面还剩多少。

在第$a$张卡里，$\rho_a\omega$的系数有界，支集紧致。支集落在$W$外面的部分，用体积之和小于$\varepsilon$的小开方块盖住。支集去掉这些小方块，剩下的是$W$里的紧致集，$D$够大时就包含它。

这时$D$外面剩下的，至多是系数的上界乘$\varepsilon$。只有有限份，$\varepsilon$又任意小，所以$D$扩大时，剩下的总和趋于零。$D$上的那一份，由换元公式，可以全搬到$W$这张卡里算。
:::

### 体积形式和函数的积分

给流形配上:term[度规]{id="math.differential-geometry.pseudo-riemannian-metric"}（pseudo-Riemannian metric），就有了一个现成的$n$形式。

::anchor{id="def-volume-form"}
设$g$是$n$维定向流形$M$上的度规，$\lvert g\rvert$是$\det(g_{ij})$的绝对值。在合乎:term[定向]{id="math.differential-geometry.manifold-orientation"}的:term[坐标卡]{id="math.differential-geometry.chart"}里，令${\mathrm{vol}=\sqrt{\lvert g\rvert}\,\dd x^1\wedge\dots\wedge\dd x^n}$。换一张合乎定向的坐标卡，得到的是同一个形式，所以各张卡里的拼成$M$上的一个$n$形式。它叫作$g$的:term[体积形式]{id="math.differential-geometry.volume-form"}（volume form）。

为什么换卡不变：照换坐标卡的定理的记号，两边的${\dd x^1\wedge\dots\wedge\dd x^n}$差一个因子$J$。[体积元的定理](lesson:math.differential-geometry.riemannian-metrics#thm-volume-element)的证明里算过，${\sqrt{\lvert g\rvert}=\lvert J\rvert\sqrt{\lvert\bar g\rvert}}$。两张卡都合乎定向时${J>0}$，绝对值可以去掉，两个因子正好对上。

读法：体积形式是带上正负号的:term[体积元]{id="math.differential-geometry.volume-element"}（volume element）。在反向的卡里，式子前面要添一个负号。

$\R^3$取点积和标准定向，体积形式是${\dd x\wedge\dd y\wedge\dd z}$。曲面$S$照$\vb n$取定向，体积形式是

$$
\mathrm{vol}(\vb v,\vb w)=\vb n\cdot(\vb v\times\vb w),
$$

也就是一小片的面积，从$\vb v$到$\vb w$逆时针转时取正。

理由：两边都是 2 形式，喂一组基就能比。喂合乎定向的$\vb r_u$、$\vb r_v$，左边报$\sqrt{\lvert g\rvert}$。右边报$\lvert\vb r_u\times\vb r_v\rvert$。两个数都是$\sqrt{EG-F^2}$，见[第一基本形式](lesson:math.differential-geometry.first-fundamental-form#thm-length-angle-area)的面积公式。

雨量不带正负号，积的是函数，不用定向。

::anchor{id="def-function-integral"}
设$g$是$n$维:term[光滑流形]{id="math.differential-geometry.smooth-manifold"}$M$上的度规，$M$不必:term[可定向]{id="math.differential-geometry.orientable-manifold"}，$f$是$M$上有紧支集的连续函数。取有限张坐标卡盖住$f$的:term[支集]{id="math.differential-geometry.support"}，再取支集上从属于它们的:term[单位分解]{id="math.differential-geometry.partition-of-unity"}$\rho_a$。规定$f$在$M$上的积分是${\sum_a\int\rho_a f\sqrt{\lvert g\rvert}\,\dd x^1\cdots\dd x^n}$，第$a$项用第$a$张卡的坐标算，$f$恒为零时规定为零。$M$紧致时，函数$1$的积分叫作$M$按$g$算的体积（volume），二维时叫作面积。

读法：把每一小块的体积乘上那里的值，加起来，每一处只算一遍。

它和取法无关，证法同上，只要把换坐标卡的定理换成体积元的定理。那里换元多出来的是$\lvert J\rvert$，$J$是正是负都行。体积元的定理要在有界闭区域上算，在支集外面套一块由小方块拼成的区域就行。

$M$取了定向、$f$光滑时，它就是$\int_Mf\,\mathrm{vol}$。挖掉薄的集合，对函数的积分也成立，证法一样，$W$这张卡不论正反。

开头的问题这就答完了。换哪一本地图，雨量都是同一个数。

有时要积的函数不连续，例如只算一块区域的体积。

::anchor{id="def-bounded-function-integral"}
设$g$是$n$维光滑流形$M$上的度规，$M$上的函数$f$有界，有紧支集，断开的点合起来是[薄的](lesson:math.differential-geometry.integration-on-manifolds#thm-thin-set)。$f$在$M$上的积分仍规定为${\sum_a\int\rho_af\sqrt{\lvert g\rvert}\,\dd x^1\cdots\dd x^n}$，坐标卡、单位分解$\rho_a$照[连续时](lesson:math.differential-geometry.integration-on-manifolds#def-function-integral)取，$f$恒为零时仍是零。

读法：有界、有紧支集的函数，只在薄的地方断开，照样积得出。

理由：把断开的点用体积之和小于$\varepsilon$的小方块盖住。方块外面$f$连续，前面的证法照用。$f$有界，方块里面的那一份至多是$\varepsilon$的常数倍，换一张卡也一样。所以每一项都算得出，和取法无关、挖掉薄的集合这两条也成立。

反例：$\R$上的函数，在$[0,1]$里的有理数处是$1$，别处是零。断开的点是整个$[0,1]$，不薄，黎曼和也没有极限。

::anchor{id="def-region-volume"}
设$g$是$n$维光滑流形$M$上的度规，$D$是$M$的紧致集，[边界](lesson:math.topology.closure-interior#def-boundary)（boundary）是[薄的](lesson:math.differential-geometry.integration-on-manifolds#thm-thin-set)。函数在$D$上取$1$，在别处取$0$，它在$M$上的积分叫作$D$按$g$算的体积，二维时叫作面积。

读法：只积落在$D$里的那一份。断开的点正是$D$的边界，所以要它薄。

$D$整个在一张卡里时，这就是[黎曼度量](lesson:math.differential-geometry.riemannian-metrics#def-volume)那一节的体积。${D=M}$时边界是空集，得到$M$的体积。

体积形式处处不为零。反过来，这样的$n$形式也定得出定向。

::anchor{id="thm-volume-form"}
**定理（可定向和处处不为零的$n$形式）**　设$M$是$n$维光滑流形。$M$可定向，当且仅当$M$上有处处不为零的$n$形式。

:::proof
**证明思路**：设$\Omega$处处不为零。在定义域连成一片的卡里，系数$f$不变号，为负就把第一个坐标换成相反数。这样每张卡里都有${f>0}$，而${f=\bar f\,J}$，所以${J>0}$。

反过来，设$M$可定向、紧致。用有限张合乎定向的卡盖住$M$，把各张卡的${\dd x^1\wedge\dots\wedge\dd x^n}$按单位分解加权，加起来。各项在同一点不会一正一负，所以不会抵消。

完整的见第 6 题。$M$不紧致时，改用无穷多个函数的单位分解，证法一样。
:::

读法：取定向，就是在每一点说清，$n$支线性无关的箭照哪种次序算正。处处不为零的$n$形式，报正数的次序就是。

有的书把这样的$n$形式都叫体积形式。这里只指由度规和定向定出的那一个。

### 在曲线和曲面上积分

$n$形式才能在$n$维流形上积分。空间里的 1 形式、2 形式，要先:term[拉回]{id="math.differential-geometry.pullback"}（pullback）到曲线、曲面上。

::anchor{id="def-integral-along-map"}
设$\omega$是:term[光滑流形]{id="math.differential-geometry.smooth-manifold"}$N$上的$k$形式，$M$是$k$维定向流形，${F:M\to N}$是:term[光滑映射]{id="math.differential-geometry.smooth-map"}（smooth map），$F^*\omega$有紧支集。$\omega$沿$F$的积分规定为$\int_MF^*\omega$。$M$是$N$的一部分、$F$把每点送到自己时，它写成$\int_M\omega$。

::anchor{id="def-integral-along-curve"}
设$\omega$是光滑流形$N$上的 1 形式，${\gamma:[a,b]\to N}$是光滑曲线。$\omega$沿$\gamma$的积分规定为${\int_\gamma\omega=\int_a^b\omega(\gamma'(t))\,\dd t}$。$\gamma$分段光滑时，逐段相加。

被积函数就是[余切空间与 1 形式](lesson:math.differential-geometry.cotangent-spaces#thm-pullback-df)那里算过的$\gamma^*\omega$的系数。曲线要单列，是因为闭区间有端点，不是这里说的流形。带边的情形以后在[带边流形与斯托克斯定理](lesson:math.differential-geometry.stokes-on-manifolds)里讲。

::anchor{id="thm-low-dim-forms"}
**定理（和曲线积分、通量一致）**　在$\R^3$取直角坐标、标准的内积和标准:term[定向]{id="math.differential-geometry.manifold-orientation"}，$\vb F$是光滑的:term[向量场]{id="math.differential-geometry.vector-field"}（vector field），1 形式$\theta_{\vb F}$、2 形式$\Phi_{\vb F}$照[对照表](lesson:math.differential-geometry.differential-forms#thm-dictionary)。(1) $C$是由光滑的、速度处处不为零的${\gamma:[a,b]\to\R^3}$给出的有向曲线时，${\int_\gamma\theta_{\vb F}=\int_C\vb F\cdot\dd\vb r}$。(2) $S$是紧致的:term[正则曲面]{id="math.differential-geometry.regular-surface"}，照连续的单位法向量$\vb n$取定向时，$\int_S\Phi_{\vb F}$等于$\vb F$沿$\vb n$穿过$S$的通量（flux）。(3) 光滑函数$f$有紧支集时，${\int_{\R^3}f\,\dd x\wedge\dd y\wedge\dd z}$就是$f$的三重积分。

:::proof
**证明**：(1) ${\theta_{\vb F}(\gamma'(t))=\vb F\cdot\gamma'(t)}$，对$t$积分，正是[曲线积分的定义](lesson:math.vector-calculus.line-integrals#def-line-integral)（line integral）。

(2) 取合乎定向的:term[局部参数化]{id="math.differential-geometry.local-parametrization"}$\vb r(u,v)$，这时$\vb r_u\times\vb r_v$和$\vb n$同向。$\Phi_{\vb F}$拉回来，是

$$
\Phi_{\vb F}(\vb r_u,\vb r_v)\,\dd u\wedge\dd v=\vb F\cdot(\vb r_u\times\vb r_v)\,\dd u\wedge\dd v .
$$

去掉$\wedge$积分，正是[通量的定义](lesson:math.vector-calculus.surface-integrals#def-flux)里的式子。所以每一份$\rho_a\Phi_{\vb F}$的积分，是$\rho_a\vb F$穿过那一片的通量，各份合起来就是总通量。

(3) 直接由定义得到。
:::

读法：旧的三种积分是同一件事，都是把$k$形式拿到$k$维的东西上去积。曲线倒着走，曲面换一面，空间取相反的定向，形式的积分都变号。三重积分是函数的积分，和定向无关，所以 (3) 要取标准定向。

边界情况：1 形式一次只吃一支箭，曲面的一小片却有两条边，所以 1 形式在曲面上没法积分。

## 几何图像

![上下两部分共用一条横轴。上面两个长方形是地图的两页，第 1 页 U₁ 占左边，第 2 页 U₂ 占右边，中间有一段两页都画到。第 1 页涂蓝色，第 2 页涂绿色，颜色在中间最深，靠近各自的左右两边光滑地变淡，到边上完全没有颜色。下面画出两条权重曲线。ρ₁ 从左端的 0 升到 1，走平，在重叠的地方光滑地降到 0。ρ₂ 在同一处从 0 升到 1，走平，到右端再降到 0。一条竖的点线穿过重叠处，它和两条曲线的交点标着 0.70 和 0.30。高度为 1 的虚线标着 ρ₁ + ρ₂ = 1，范围和下方标着 K 的一段一样宽。](weights.svg)

两页重叠的地图，颜色的深浅是:term[单位分解]{id="math.differential-geometry.partition-of-unity"}给的权重。点线处两页都画到，第 1 页算$0.70$份，第 2 页算$0.30$份，合起来正好一份。权重都在走到页边以前就降成了零。

![左右两幅图，各是一个正方形画框里的平面。左图横轴 m、竖轴 b，竖轴画成虚线。右上方有一个蓝色的圈①，左上方有一个绿色的圈②，两个圈上的箭头都逆时针。右图横轴 n、竖轴 c，竖轴也是虚线。圈①到了右下方，变成拉长、斜放的圈，箭头仍是逆时针。圈②到了左上方，也拉长、斜放，箭头变成顺时针。下方写着：虚线 m = 0、n = 0，只有一张卡管得到。](turning.svg)

例 2 的两张:term[坐标卡]{id="math.differential-geometry.chart"}，平面上的一条直线在每张卡里是一个点。同样两圈直线，从第一张卡换到第二张，①的转向没变，②的反了。

## 例题

### 例 1　全球一年降多少水

把地球当作半径${a=6371}$千米的球面。

(1) 只用一页从北极投的球极投影地图，算出整个地球的面积。

(2) 全球平均，一年的降水约深$1$米。一年共降多少立方千米？

(3) 换用经纬度这一页，面积再算一遍。

**为什么想到这么做**：从北极投的一页只漏掉北极一点，一个点是薄的，所以一页就够。

**推导**：(1) 投到赤道所在的平面。图上的点离中心$\rho$，转角是$\alpha$。[光滑流形](lesson:math.differential-geometry.manifolds)例 1 对单位球面算过$\rho$和纬度$\lambda$的关系，放大$a$倍就是

$$
\rho=\frac{a\cos\lambda}{1-\sin\lambda},\qquad \frac{\dd\rho}{\dd\lambda}=\frac a{1-\sin\lambda},\qquad 1-\sin\lambda=\frac{2a^2}{a^2+\rho^2}.
$$

往北走一小段，地面上是$a\,\dd\lambda$，图上是$\dd\rho$。往东走一小段，地面上是$a\cos\lambda\,\dd\alpha$，图上是$\rho\,\dd\alpha$。两个比都是${1-\sin\lambda}$，两个方向又互相垂直，所以地面上的面积是图上的$(1-\sin\lambda)^2$倍，也就是

$$
\sqrt{\lvert g\rvert}=\Bigl(\frac{2a^2}{a^2+\rho^2}\Bigr)^2=\frac{4a^4}{(a^2+\rho^2)^2}.
$$

先在图上半径为$R$的圆盘里积分：

$$
\int_0^{2\pi}\!\!\int_0^R\frac{4a^4}{(a^2+\rho^2)^2}\,\rho\,\dd\rho\,\dd\alpha=4\pi a^2\cdot\frac{R^2}{a^2+R^2}.
$$

$R$越来越大，没画进圆盘的只剩北极周围的一小块。结果趋于$4\pi a^2$。

(2) ${4\pi\times6371^2\approx5.10\times10^8}$平方千米。$1$米是$0.001$千米，所以约降$5.1\times10^5$立方千米。

(3) 经纬度漏掉半个经线圈，也是薄的。这时${\sqrt{\lvert g\rvert}=a^2\cos\lambda}$，

$$
\int_{-\pi}^{\pi}\!\int_{-\pi/2}^{\pi/2}a^2\cos\lambda\,\dd\lambda\,\dd\varphi=2\pi a^2\cdot2=4\pi a^2 .
$$

一年的降水约有五十万立方千米，差不多装满一个棱长$80$千米的方箱子。两页地图的比例尺处处不同，总数却一样。

### 例 2　平面上全体直线的「面积」

医院的断层扫描（computed tomography，CT）让许多条射线穿过身体的一个截面，每条射线是平面上的一条直线。平面上全体直线组成二维流形$\mathcal L$，见[光滑流形](lesson:math.differential-geometry.manifolds)例 2。

那里有两张:term[坐标卡]{id="math.differential-geometry.chart"}，值域都是整个$\R^2$。一张用$(m,b)$记不竖直的直线${y=mx+b}$。一张用$(n,c)$记不水平的直线${x=ny+c}$。

(1) 证明$\mathcal L$不:term[可定向]{id="math.differential-geometry.orientable-manifold"}。

(2) 给$\mathcal L$找一种面积，把截面平移、转动时，一批直线的面积不变。

(3) 照这种面积，穿过一个半径为$R$的圆盘的直线，一共占多大？

**为什么想到这么做**：先算两张卡之间的行列式。它有正有负时，还不能马上下结论，也许只是卡拿反了。好在每张卡的定义域连成一片，用得上「不会半途翻面」的定理。面积不用正负，不受 (1) 的影响。

**推导**：(1) 重叠处是既不竖直也不水平的直线，${n=\frac1m}$，${c=-\frac bm}$。

$$
\frac{\partial(n,c)}{\partial(m,b)}=\det\begin{pmatrix}-\frac1{m^2}&0\\[2pt]\frac b{m^2}&-\frac1m\end{pmatrix}=\frac1{m^3}.
$$

重叠处分成${m>0}$和${m<0}$两片，行列式一片为正，一片为负。

假设$\mathcal L$可定向，取定一个:term[定向]{id="math.differential-geometry.manifold-orientation"}，不管用的是哪一套卡。两张卡的值域都是$\R^2$，所以定义域里任意两点都有曲线相连。由定理，每张卡至多把第一个坐标换成相反数，就合乎定向。

换过以后，两张卡之间的行列式应当处处为正。可它是$\pm\frac1{m^3}$，不论取哪个符号，两片上总是一正一负。矛盾，所以$\mathcal L$不可定向。

(2) 改用法线的方向角$\theta$和带符号的距离$\rho$，直线是${x\cos\theta+y\sin\theta=\rho}$。$\theta$限制在长度为$\pi$的开区间里，$(\theta,\rho)$就是一张坐标卡。例如${0<\theta<\pi}$时，照[光滑流形](lesson:math.differential-geometry.manifolds)第 3 题的算法，

$$
m=-\frac{\cos\theta}{\sin\theta},\qquad b=\frac\rho{\sin\theta},\qquad \frac{\partial(m,b)}{\partial(\theta,\rho)}=\frac1{\sin^3\theta},
$$

光滑，一一对应，行列式不为零。

$(\theta,\rho)$和$(\theta+\pi,-\rho)$是同一条直线。这样换算，${\dd\theta^2+\dd\rho^2}$不变，所以它是整个$\mathcal L$上的:term[黎曼度量]{id="math.differential-geometry.riemannian-metric"}。它的${\sqrt{\lvert g\rvert}=1}$，:term[体积元]{id="math.differential-geometry.volume-element"}是$\dd\theta\,\dd\rho$。

截面平移$(p,q)$，直线变成${\bar\theta=\theta}$、${\bar\rho=\rho+p\cos\theta+q\sin\theta}$。绕原点转$\beta$角，变成${\bar\theta=\theta+\beta}$、${\bar\rho=\rho}$。两个换算的行列式都是$1$，所以面积不变。

(3) 由 (2)，不妨把圆心移到原点。直线穿过圆盘，就是${\lvert\rho\rvert\le R}$。$\theta$取遍$[0,\pi]$就够，所以这批直线是闭长方形的[连续的像](lesson:math.topology.compactness#thm-compact-image)，是紧致集。边界${\lvert\rho\rvert=R}$是一段光滑曲线，是薄的，所以它有[面积](lesson:math.differential-geometry.integration-on-manifolds#def-region-volume)。

用${0<\theta<\pi}$这张卡，只漏掉竖直的直线。它们在$\mathcal L$里排成一条光滑曲线，落在每个紧致集里的部分不超出有限长的一段，是薄的。于是面积是${\pi\cdot2R=2\pi R}$。

说射线均匀地来自各个方向、各个位置，就是照这个面积算。

不可定向的道理也看得见。过原点的直线绕原点转半圈，回到原来的位置，「往这一侧推」却变成了「往另一侧推」。

转的方向没有变，推的方向反了，定向就反了。

## 常见误区

- 「流形上函数的积分，就是在:term[坐标卡]{id="math.differential-geometry.chart"}里积$f\,\dd x\,\dd y$。」少了$\sqrt{\lvert g\rvert}$，换一张卡，数就变了。例 1 的那一页，图上的面积是无穷大，地面的面积是$4\pi a^2$。
- 「流形不:term[可定向]{id="math.differential-geometry.orientable-manifold"}，就没有积分可言。」没有的是$n$形式的积分。配上:term[度规]{id="math.differential-geometry.pseudo-riemannian-metric"}，函数的积分照样有，例 2 就算了一个。
- 「两张卡之间的行列式有正有负，流形就不可定向。」还要定义域各自连成一片才行。例如$\R$可定向，一张卡处处用$x$。另一张只管隔开的两段，在后一段改用$-x$，行列式就一正一负。
