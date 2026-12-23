---
id: math.differential-geometry.tensor-covariant-derivative
title: |
  张量的协变导数
goal: |
  会计算余向量和张量的协变导数，说明度规的协变导数为零，并用度规写出向量场的散度。
prerequisites: [math.differential-geometry.levi-civita-connection, math.vector-calculus.curvilinear-coordinates]
minutes: 100
summary: |
  协变求导，上标各加一项$\Gamma$，下标各减一项；联络相容时度规得零。
status: reviewed
---

## 这一节要回答的问题

设想北半球处处刮着南风，也就是从南往北吹。各处的风一样大，每秒$2$米，都朝着正北。

风没有加快，没有减慢，对着罗盘看也没有转向。那么，空气会不会在哪里越挤越多？

## 讲解

### 越走越窄的路

把地球看成半径为$a$的球面。用纬度$\lambda$、经度$\varphi$作坐标，都以弧度计，去掉北极。风速记作$v$，风只贴着地面吹，空气层的厚度处处一样。

取两条经线，经度相差$\Delta\varphi$，它们夹出一条往北的路。在纬度$\lambda$处，路宽是$a\cos\lambda\,\Delta\varphi$。越往北越窄，到北极就收成一点。

从纬度$\lambda$到${\lambda+\Delta\lambda}$截一段来看。风不横穿经线，所以两侧没有进出。空气从南边的一头流进，从北边的一头流出。

两头的风速相同，宽度不同。每秒流出的减去流进的，按盖住的面积来算，近似是

$$
v\,a\cos(\lambda+\Delta\lambda)\,\Delta\varphi-v\,a\cos\lambda\,\Delta\varphi\approx-v\,a\sin\lambda\,\Delta\lambda\,\Delta\varphi .
$$

这一段地面的面积，近似是$a^2\cos\lambda\,\Delta\lambda\,\Delta\varphi$。相除，每单位面积上每秒净流出的是

$$
-\frac{v\tan\lambda}a .
$$

它在赤道以北都是负的。流出的比流进的少，空气处处在堆积。

再看风的分量。往北走$\dd\lambda$，路长是$a\,\dd\lambda$。所以${v^\lambda=\frac va}$，${v^\varphi=0}$。两个都是常数，偏导数（partial derivative）全是零，照偏导数看，什么也没有发生。

[列维-奇维塔联络](lesson:math.differential-geometry.levi-civita-connection#thm-connection-coordinates)那一节，给偏导数补上了一项，${\nabla_iv^k=\partial_iv^k+\Gamma^k_{ij}v^j}$。球面的:term[黎曼度量]{id="math.differential-geometry.riemannian-metric"}（Riemannian metric）是${a^2\,\dd\lambda^2+a^2\cos^2\lambda\,\dd\varphi^2}$，照对角的公式，${\Gamma^\varphi_{\varphi\lambda}=-\tan\lambda}$。所以

$$
\nabla_\lambda v^\lambda=0,\qquad \nabla_\varphi v^\varphi=\Gamma^\varphi_{\varphi\lambda}\,v^\lambda=-\frac{v\tan\lambda}a .
$$

往东挪一步，正北的方向就偏一点，两支朝北的箭互相靠拢。这件事分量看不见，补上的一项看见了。把两个数加起来，正是刚才由宽度算出的结果。

一个上标、一个下标取同一个值再求和，就是:term[缩并]{id="math.differential-geometry.contraction"}（contraction）。这样看来，先求:term[协变导数]{id="math.differential-geometry.covariant-derivative"}（covariant derivative）再缩并，量的就是空气挤不挤。这里只碰上了一个例子，后面要说明它不是巧合。

还缺一样东西。到现在为止，会求导的只有函数和:term[向量场]{id="math.differential-geometry.vector-field"}（vector field）。可是:term[度规]{id="math.differential-geometry.pseudo-riemannian-metric"}（metric tensor）和:term[函数的微分]{id="math.differential-geometry.differential-of-function"}（differential of a function）都不在其中。以后描写应力、动量流动的量，也是别的型的:term[张量场]{id="math.differential-geometry.tensor-field"}（tensor field），先把求导推广到它们身上。

### 只有一种推法

先看:term[1 形式]{id="math.differential-geometry.one-form"}（one-form）$\omega$。它喂进:term[向量场]{id="math.differential-geometry.vector-field"}$Y$，得到函数$\omega(Y)$。

沿$X$走，这个函数的变化率是$X(\omega(Y))$，也就是它的方向导数。变化的来源有两份：$\omega$在变，$Y$也在变。照乘积的求导法则，应当有

$$
X\bigl(\omega(Y)\bigr)=(\nabla_X\omega)(Y)+\omega(\nabla_XY).
$$

左边会算，右边的后一项也会算。只剩$\nabla_X\omega$是未知的，移项就解出来了，没有别的选择。别的:term[张量]{id="math.differential-geometry.tensor"}（tensor）照样做：喂满，求导，再把喂进去的东西自己的变化一份一份扣掉。

::anchor{id="def-covariant-derivative-tensor"}
设$M$是:term[光滑流形]{id="math.differential-geometry.smooth-manifold"}（smooth manifold），$\nabla$是$M$上的:term[联络]{id="math.differential-geometry.connection"}（connection），$X$是$M$上的向量场。对光滑函数$f$，令${\nabla_Xf=Xf}$，对 1 形式$\omega$和任意的向量场$Y$，令${(\nabla_X\omega)(Y)=X\bigl(\omega(Y)\bigr)-\omega(\nabla_XY)}$。对$(r,s)$型:term[张量场]{id="math.differential-geometry.tensor-field"}$T$，任取$r$个 1 形式$\omega_1,\dots,\omega_r$和$s$个向量场$Y_1,\dots,Y_s$，令$(\nabla_XT)(\omega_1,\dots,Y_s)$等于$X\bigl(T(\omega_1,\dots,Y_s)\bigr)$减去${\sum_{a=1}^rT(\dots,\nabla_X\omega_a,\dots)}$，再减去${\sum_{b=1}^sT(\dots,\nabla_XY_b,\dots)}$，两个和式里没有写出的入口都不变。这样得到的$(r,s)$型张量场$\nabla_XT$，叫作$T$沿$X$的:term[协变导数]{id="math.differential-geometry.tensor-covariant-derivative"}（covariant derivative of a tensor field）。

读法：报出的数在变，扣掉喂进去的东西带来的变化，剩下的才算$T$自己的变化。

「得到张量场」要验证。拿 1 形式来说，把$Y$换成$fY$，

$$
\begin{aligned}
(\nabla_X\omega)(fY)&=X\bigl(f\,\omega(Y)\bigr)-\omega\bigl((Xf)\,Y+f\,\nabla_XY\bigr)\\
&=f\,(\nabla_X\omega)(Y).
\end{aligned}
$$

两个${(Xf)\,\omega(Y)}$正好抵消。由[张量判别法](lesson:math.differential-geometry.tensor-fields#thm-tensoriality)，$\nabla_X\omega$是 1 形式。

一般的型也这样，每个入口各抵消一对。那条定理只写了吃向量场的入口。吃 1 形式的入口，把证明里的$\chi\,\partial_i$换成$\chi\,\dd x^i$就行。

反例：要是不扣第二项，规则${Y\mapsto X(\omega(Y))}$就会多出${(Xf)\,\omega(Y)}$，不是张量。

和旧的说法合不合？向量场$V$也是$(1,0)$型张量场。喂进$\omega$，它报$\omega(V)$。照定义，

$$
X\bigl(\omega(V)\bigr)-(\nabla_X\omega)(V)=\omega(\nabla_XV),
$$

正是原来的$\nabla_XV$报的数，合得上。

边界情况：恒等映射${T(\omega,Y)=\omega(Y)}$是$(1,1)$型的。沿$X$求导，得到${X(\omega(Y))-(\nabla_X\omega)(Y)-\omega(\nabla_XY)=0}$，不论用哪个联络都一样。

### 上标加，下标减

写成坐标，才好算。:term[联络]{id="math.differential-geometry.connection"}[只看附近](lesson:math.differential-geometry.levi-civita-connection#thm-connection-local)，所以坐标场$\partial_i$和$\dd x^i$都可以代进定义。系数照旧规定：${\nabla_{\partial_i}\partial_j=\Gamma^k_{ij}\,\partial_k}$，第一个下标是求导的方向。

$X$换成$fX$，定义里每一项都乘上$f$。所以沿哪个方向求导，也是一个吃:term[切向量]{id="math.differential-geometry.tangent-vector"}（tangent vector）的入口。$\nabla_{\partial_k}T$的分量，记作$T$的分量前面加$\nabla_k$。

::anchor{id="thm-tensor-derivative-formula"}
**定理（:term[张量的协变导数]{id="math.differential-geometry.tensor-covariant-derivative"}写成分量）**　设$\nabla$是$n$维:term[光滑流形]{id="math.differential-geometry.smooth-manifold"}上的联络，在一张:term[坐标卡]{id="math.differential-geometry.chart"}（coordinate chart）里系数是$\Gamma^k_{ij}$，$T$是$(r,s)$型:term[张量场]{id="math.differential-geometry.tensor-field"}。则${\nabla_XT=X^k\,\nabla_kT}$，而$\nabla_kT$的分量，等于$\partial_k$作用在$T$的分量上，再给$T$的每个上标$i$加一项${\Gamma^i_{kl}\,T^{\cdots l\cdots}{}_{\cdots}}$，给每个下标$j$减一项${\Gamma^l_{kj}\,T^{\cdots}{}_{\cdots l\cdots}}$，$l$占着被换下的指标的位置。特别地，对:term[1 形式]{id="math.differential-geometry.one-form"}有${\nabla_i\omega_j=\partial_i\omega_j-\Gamma^k_{ij}\,\omega_k}$。

读法：上标加，下标减，有几个指标就补几项。

:::proof
**证明思路**：在 1 形式的定义里取${X=\partial_i}$，${Y=\partial_j}$：

$$
\nabla_i\omega_j=\partial_i\omega_j-\omega(\Gamma^k_{ij}\,\partial_k)=\partial_i\omega_j-\Gamma^k_{ij}\,\omega_k .
$$

取$\omega$为$\dd x^k$，它的分量是常数，所以${\nabla_{\partial_i}\dd x^k=-\Gamma^k_{ij}\,\dd x^j}$。基的变化率差一个负号，上下的正负就从这里来。

再看$(1,1)$型。喂进$\dd x^i$和$\partial_j$，沿$\partial_k$求导，

$$
\begin{aligned}
\nabla_kT^i{}_j&=\partial_kT^i{}_j-T(-\Gamma^i_{kl}\,\dd x^l,\,\partial_j)-T(\dd x^i,\,\Gamma^l_{kj}\,\partial_l)\\
&=\partial_kT^i{}_j+\Gamma^i_{kl}\,T^l{}_j-\Gamma^l_{kj}\,T^i{}_l .
\end{aligned}
$$

指标再多，也是每个入口出一项。完整的见第 5 题。
:::

两个指标的三种，以后天天要用：

$$
\begin{aligned}
\nabla_kT^{ij}&=\partial_kT^{ij}+\Gamma^i_{kl}\,T^{lj}+\Gamma^j_{kl}\,T^{il},\\
\nabla_kT^i{}_j&=\partial_kT^i{}_j+\Gamma^i_{kl}\,T^l{}_j-\Gamma^l_{kj}\,T^i{}_l,\\
\nabla_kT_{ij}&=\partial_kT_{ij}-\Gamma^l_{ki}\,T_{lj}-\Gamma^l_{kj}\,T_{il}.
\end{aligned}
$$

写的时候这样检查。每一项里，$\Gamma$的第一个下标都是求导的方向$k$。原来的指标搬到$\Gamma$上，高低不变。空出的位置由$l$补上，$l$一上一下，自己求和。

$\partial_kT^i{}_j$单独看不是:term[张量]{id="math.differential-geometry.tensor"}，带$\Gamma$的几项单独看也不是。合起来是，因为左边是照不提坐标的定义得来的。

边界情况：函数没有指标，${\nabla_kf=\partial_kf}$。$\R^n$的直角坐标里，用平常的方向导数作联络，系数全是零，$\nabla_k$就是$\partial_k$。

有的书用逗号、分号来记，把$\partial_i\omega_j$写成$\omega_{j,i}$。$\nabla_i\omega_j$就写成$\omega_{j;i}$。求导的方向写在最后，次序和这里相反。本站不用这种写法。

照分量的式子，几条运算规则也看得出来。

::anchor{id="thm-derivative-rules"}
**定理（协变导数的运算规则）**　设$\nabla$是光滑流形上的联络，$X$是:term[向量场]{id="math.differential-geometry.vector-field"}，$f$是光滑函数，$S$、$T$是张量场。(1) $S$、$T$同型时，${\nabla_X(S+T)=\nabla_XS+\nabla_XT}$。(2) ${\nabla_X(fT)=(Xf)\,T+f\,\nabla_XT}$，${\nabla_X(S\otimes T)=(\nabla_XS)\otimes T+S\otimes\nabla_XT}$。(3) 先:term[缩并]{id="math.differential-geometry.contraction"}再求导，等于先求导再对同一对指标缩并。

读法：对和、乘积、缩并求导，法则和平常的求导一样，不会因为有$\Gamma$就另外多出一项。

:::proof
**证明思路**：(1) 看得出来。(2) 偏导数合乎乘积的求导法则，每个带$\Gamma$的项只动一个指标，也就只动一个因子。

(3) 拿$T^i{}_j$来说，令${j=i}$求和。带$\Gamma$的两项是

$$
\Gamma^i_{kl}\,T^l{}_i-\Gamma^l_{ki}\,T^i{}_l .
$$

后一项的哑指标$i$、$l$对调名字，就和前一项一样，抵消了。剩下的是$\partial_k(T^i{}_i)$。还有别的指标时，它们各带各的项，两边相同。

张量积的法则和多一个下标时的缩并，完整的见第 5 题（2）。
:::

所以${\partial_k(\omega_iV^i)=(\nabla_k\omega_i)\,V^i+\omega_i\,\nabla_kV^i}$。左边是函数，用$\partial_k$。右边每一项都是张量，正是定义要的那条法则。

反过来，函数和向量场上怎样求导，是先定好的。再要求这几条规则，别的型就全定下来了。证明在第 5 题。

### 尺子不变

:term[度规]{id="math.differential-geometry.pseudo-riemannian-metric"}$g$也是:term[张量场]{id="math.differential-geometry.tensor-field"}，可以对它求导。

::anchor{id="thm-metric-parallel"}
**定理（度规的协变导数为零）**　设$g$是:term[光滑流形]{id="math.differential-geometry.smooth-manifold"}$M$上的度规，正定不正定都行，$\nabla$是$M$上的:term[联络]{id="math.differential-geometry.connection"}，则 (1) $\nabla$与$g$相容，当且仅当在每张:term[坐标卡]{id="math.differential-geometry.chart"}里都有${\nabla_kg_{ij}=0}$。(2) 相容时，还有${\nabla_kg^{ij}=0}$。(3) 相容时，先:term[升降指标]{id="math.differential-geometry.raising-lowering"}（raising and lowering indices）再求导，等于先求导再升降，例如${\nabla_kV_j=g_{ji}\,\nabla_kV^i}$，${\nabla_k\omega^i=g^{ij}\,\nabla_k\omega_j}$。特别地，$g$的:term[列维-奇维塔联络]{id="math.differential-geometry.levi-civita-connection"}（Levi-Civita connection）合乎这三条。

读法：相容时，在$\nabla$看来，尺子处处一样，可以像常数那样提到求导的外面。

:::proof
**证明**：(1) 照定义，

$$
(\nabla_Xg)(Y,Z)=X\,g(Y,Z)-g(\nabla_XY,Z)-g(Y,\nabla_XZ).
$$

右边对任意的$X$、$Y$、$Z$都是零，正是[与度规相容](lesson:math.differential-geometry.levi-civita-connection#def-metric-compatible)（metric-compatible）的定义。写成分量，就是那一节第 5 题（1）的坐标条件。

(2) 对${g^{il}g_{lj}=\delta^i_j}$求导。右边是恒等映射，协变导数是零。左边用运算规则展开，由 (1)，对$g_{lj}$求导的一项是零。所以

$$
(\nabla_kg^{il})\,g_{lj}=0 .
$$

两边再和$g^{jm}$配对求和，得${\nabla_kg^{im}=0}$。

(3) ${V_j=g_{ji}V^i}$，照乘积求导再:term[缩并]{id="math.differential-geometry.contraction"}，含$\nabla_kg_{ji}$的一项是零。升指标一样，用 (2)。
:::

证明里只用到相容和逆矩阵$g^{ij}$存在，没有用到正定。所以:term[不定度规]{id="math.differential-geometry.indefinite-metric"}（indefinite metric）照样成立。也没有用到无挠（torsion-free）。

${\nabla_kg_{ij}=0}$不是说$g_{ij}$是常数。开头的球面上，

$$
\nabla_\lambda g_{\varphi\varphi}=\partial_\lambda(a^2\cos^2\lambda)-2\,\Gamma^\varphi_{\lambda\varphi}\,g_{\varphi\varphi}=-2a^2\sin\lambda\cos\lambda+2\tan\lambda\,a^2\cos^2\lambda=0 .
$$

$g_{\varphi\varphi}$在变，因为$\partial_\varphi$这支箭越往北越短。补上的两项正好把它扣掉。

反例：联络不相容，(3) 就不成立。在去掉原点的平面上，规定每张极坐标（polar coordinates）卡里${\Gamma^k_{ij}=0}$，度量仍用平常的${\dd\rho^2+\rho^2\,\dd\psi^2}$。取${V=\partial_\psi}$，照这个联络，它的协变导数全是零。降下指标，${V_\psi=\rho^2}$，${\nabla_\rho V_\psi=2\rho}$却不是零。

求导的那个指标，也常常升上去，写成${\nabla^i=g^{ij}\,\nabla_j}$。

### 对调两个指标

:term[1 形式]{id="math.differential-geometry.one-form"}求导以后有两个下标，一个是求导的方向，一个是原来的。对调它们，会怎样？

::anchor{id="thm-antisymmetric-derivative"}
**定理（对调相减，$\Gamma$消掉）**　设$\nabla$是:term[光滑流形]{id="math.differential-geometry.smooth-manifold"}上无挠的:term[联络]{id="math.differential-geometry.connection"}，$\omega$是 1 形式，$f$是光滑函数，$\nabla_i\nabla_jf$表示 1 形式$\dd f$求导以后的分量。在每张:term[坐标卡]{id="math.differential-geometry.chart"}里，${\nabla_i\omega_j-\nabla_j\omega_i=\partial_i\omega_j-\partial_j\omega_i}$，并且${\nabla_i\nabla_jf=\nabla_j\nabla_if}$。

:::proof
**证明**：左边比右边多出${-\Gamma^k_{ij}\,\omega_k+\Gamma^k_{ji}\,\omega_k}$。无挠就是${\Gamma^k_{ij}=\Gamma^k_{ji}}$，所以它是零。

取${\omega=\dd f}$，${\omega_j=\partial_jf}$。右边是${\partial_i\partial_jf-\partial_j\partial_if}$，$f$光滑，二阶偏导数可以换次序，所以是零。
:::

右边只有偏导数，连联络也没有。[张量场与指标记号](lesson:math.differential-geometry.tensor-fields)第 6 题直接由换法证过，它是:term[张量]{id="math.differential-geometry.tensor"}。它就是$\omega$的:term[外微分]{id="math.differential-geometry.exterior-derivative"}（exterior derivative），在[外微分](lesson:math.differential-geometry.exterior-derivative)那一节里专门讲。

边界情况：有挠时差一项。用:term[挠率张量]{id="math.differential-geometry.torsion-tensor"}（torsion tensor）的分量${T^k{}_{ij}=\Gamma^k_{ij}-\Gamma^k_{ji}}$来写，左边等于右边减去$T^k{}_{ij}\,\omega_k$。

定理里的$\nabla_i\nabla_jf$单独起个名字。

::anchor{id="def-second-covariant-derivative"}
设$\nabla$是光滑流形$M$上的联络，$f$是$M$上的光滑函数。1 形式$\dd f$的:term[协变导数]{id="math.differential-geometry.tensor-covariant-derivative"}是一个$(0,2)$型:term[张量场]{id="math.differential-geometry.tensor-field"}，分量是${\nabla_i\nabla_jf=\partial_i\partial_jf-\Gamma^k_{ij}\,\partial_kf}$，叫作$f$的二阶协变导数（second covariant derivative）。

它量的是什么？让曲线$x^i(t)$的速度沿自己平行。照$\nabla$的意思，这就是一直不拐弯，也不改变快慢。

这时${(x^k)''=-\Gamma^k_{ij}(x^i)'(x^j)'}$。沿它把$f$求导两次，

$$
f''=\bigl(\partial_jf\,(x^j)'\bigr)'=\partial_i\partial_jf\,(x^i)'(x^j)'+\partial_kf\,(x^k)''=\nabla_i\nabla_jf\,(x^i)'(x^j)' .
$$

读法：朝哪个方向笔直地匀速走，就把那个速度喂进两个入口。报的数是$f$对时间的二阶导数（second derivative）。

拿纬度来试，${f=\lambda}$。它的偏导数是常数，二阶偏导数全是零。球面上${\Gamma^\lambda_{\varphi\varphi}=\sin\lambda\cos\lambda}$，所以

$$
\nabla_\varphi\nabla_\varphi\lambda=-\sin\lambda\cos\lambda .
$$

在北半球它是负的。飞机朝正东出发，匀速飞，一直不拐弯，纬度起先不变，随后越来越低。直飞的航线是大圆（great circle），不是纬线。

边界情况：在$p$处${\dd f=0}$时，带$\Gamma$的一项没有了。所以在驻点（stationary point），$\partial_i\partial_jf$自己就合乎张量的换法。在别的点，它一般不合乎。

::anchor{id="def-laplace-beltrami"}
设$g$是光滑流形上的:term[度规]{id="math.differential-geometry.pseudo-riemannian-metric"}，$\nabla$是它的:term[列维-奇维塔联络]{id="math.differential-geometry.levi-civita-connection"}。把光滑函数$f$变成函数${\nabla^i\nabla_if=g^{ij}\,\nabla_i\nabla_jf}$的运算，叫作拉普拉斯-贝尔特拉米算子（Laplace–Beltrami operator）。

为什么这样定义：$\nabla_i\nabla_jf$在每个方向报一个二阶导数。要从里面取出一个数，又不挑方向，就用$g^{ij}$来:term[缩并]{id="math.differential-geometry.contraction"}。

读法：度规正定时，在一点处取$n$个两两垂直的方向。沿每个方向，都以速率$1$从那里笔直地匀速走出去。$f$沿这$n$条路，在出发时各有一个二阶导数，加起来就是它。

选坐标，使那一点的:term[坐标基]{id="math.differential-geometry.coordinate-basis"}（coordinate basis）正是这$n$个速度。$g^{ij}$在那里就是单位矩阵，缩并只剩这$n$项。缩并的结果和坐标无关，所以换另外$n$个两两垂直的方向，和不变。

$\R^n$用点积、取直角坐标，它就是${\sum_i\partial_i^2f}$，也就是[拉普拉斯算子](lesson:math.vector-calculus.vector-identities#def-laplacian)（Laplacian）。

度规不定时，定义照样能用。$\R^2$上的${\dd t^2-\dd x^2}$给出${\partial_t^2f-\partial_x^2f}$。令它等于零，得到的是:term[波动方程]{id="math.pde.wave-equation"}（wave equation）。

### 散度

现在回到开头的风。

::anchor{id="def-covariant-divergence"}
设$g$是:term[光滑流形]{id="math.differential-geometry.smooth-manifold"}$M$上的:term[度规]{id="math.differential-geometry.pseudo-riemannian-metric"}，$\nabla$是它的:term[列维-奇维塔联络]{id="math.differential-geometry.levi-civita-connection"}，$V$是$M$上的:term[向量场]{id="math.differential-geometry.vector-field"}。把$V$的:term[协变导数]{id="math.differential-geometry.covariant-derivative"}:term[缩并]{id="math.differential-geometry.contraction"}，得到的函数${\nabla_iV^i=\partial_iV^i+\Gamma^i_{ij}V^j}$，叫作$V$的:term[散度]{id="math.differential-geometry.covariant-divergence"}（divergence）。对$(2,0)$型:term[张量场]{id="math.differential-geometry.tensor-field"}$T$，${\nabla_iT^{ij}}$叫作$T$对第一个指标的散度，它是一个向量场。

$\R^n$用点积、取直角坐标，它就是${\partial_iV^i}$，和[以前的散度](lesson:math.vector-calculus.curl-divergence#def-divergence)一样。定义没有提坐标，所以换哪套坐标来算，得到的都是同一个函数。

每次都去算$\Gamma^i_{ij}$，太费事。它有一个短得多的式子。

::anchor{id="thm-divergence-formula"}
**定理（散度的公式）**　设$g$是$n$维光滑流形上的度规，正定不正定都行，$V$是向量场。在每张:term[坐标卡]{id="math.differential-geometry.chart"}里，记$\lvert g\rvert$为$\det(g_{ij})$的绝对值，$\Gamma^k_{ij}$是$g$的:term[克里斯托费尔符号]{id="math.differential-geometry.christoffel-symbols"}（Christoffel symbols）。则 (1) ${\Gamma^i_{ij}=\partial_j\ln\sqrt{\lvert g\rvert}}$；(2) ${\nabla_iV^i=\frac1{\sqrt{\lvert g\rvert}}\,\partial_i\bigl(\sqrt{\lvert g\rvert}\,V^i\bigr)}$。

:::proof
**证明**：(1) 由[克里斯托费尔符号的公式](lesson:math.differential-geometry.levi-civita-connection#thm-christoffel-general)，

$$
\Gamma^i_{ij}=\tfrac12\,g^{il}\bigl(\partial_ig_{jl}+\partial_jg_{il}-\partial_lg_{ij}\bigr).
$$

$g^{il}$对两个指标对称，所以第一项和第三项抵消。剩下${\frac12\,g^{il}\,\partial_jg_{il}}$。

再求行列式（determinant）的导数。度规矩阵的行列式记作$D$，把它[按第$i$行展开](lesson:math.linear-algebra.determinant-properties#thm-cofactor-expansion)。元素$g_{il}$的系数是它的代数余子式（cofactor），记作$C^{il}$。这些系数里没有第$i$行的数，所以$D$对元素$g_{il}$的偏导数就是它的系数。

由链式法则（chain rule），

$$
\partial_jD=\sum_{i,l}C^{il}\,\partial_jg_{il}.
$$

按行展开又说，第$i$行自己配$C^{il}$，得$D$。别的行来配，等于求有两行相同的行列式，得零。矩阵又是对称的，所以$C^{il}$除以$D$就是逆矩阵的元素$g^{il}$。于是

$$
\partial_jD=D\,g^{il}\,\partial_jg_{il}.
$$

两边除以$D$。不论$D$是正是负，左边都是${\partial_j\ln\lvert D\rvert}$。$\lvert D\rvert$就是$\lvert g\rvert$，再乘上$\frac12$，得到 (1)。

(2) 右边照乘积求导，是${\partial_iV^i+V^i\,\partial_i\ln\sqrt{\lvert g\rvert}}$。把 (1) 代进去，就是$\nabla_iV^i$。
:::

读法：坐标盒子的体积是${\sqrt{\lvert g\rvert}\,\Delta x^1\cdots\Delta x^n}$。东西按$V$流动，每秒穿过盒子一个面的体积，是$\sqrt{\lvert g\rvert}\,V^i$乘上其余各边。两个相对的面相减，再除以盒子的体积，就是右边的一项。

拿风来试。${\sqrt{\lvert g\rvert}=a^2\cos\lambda}$，

$$
\nabla_iv^i=\frac1{\cos\lambda}\,\partial_\lambda\Bigl(\cos\lambda\cdot\frac va\Bigr)=-\frac{v\tan\lambda}a .
$$

开头按路宽算账，算的就是这一条。所以那不是巧合：散度量的是每单位体积里每秒净流出多少，二维时体积就是面积。

[体积元](lesson:math.differential-geometry.riemannian-metrics#thm-volume-element)（volume element）那里说过，$\sqrt{\lvert g\rvert}$自己不是流形上的函数，换一张卡就多乘一个倍数。这个倍数一般随点变，所以 (1) 的两边都跟着卡变，$\Gamma^i_{ij}$不是:term[1 形式]{id="math.differential-geometry.one-form"}的分量。(2) 里$\sqrt{\lvert g\rvert}$一处在求导里面，一处在外面，合起来才和卡无关。

柱坐标、球坐标的[散度公式](lesson:math.vector-calculus.curvilinear-coordinates#thm-curvilinear-divergence)，是它的特例。正交的坐标里，$g_{ij}$是对角的，对角元是尺度因子（scale factor）的平方，${\sqrt{\lvert g\rvert}=h_1h_2h_3}$。

要留心分量的意思。那里的$F_1$乘的是单位向量，这里的$V^1$乘的是$\partial_1$。$\partial_1$的长度是$h_1$，所以${F_1=h_1V^1}$，三个方向都这样。代进 (2)，第一项是

$$
\frac1{h_1h_2h_3}\,\partial_1\Bigl(h_1h_2h_3\cdot\frac{F_1}{h_1}\Bigr)=\frac1{h_1h_2h_3}\,\partial_1(h_2h_3F_1),
$$

一字不差。

拉普拉斯-贝尔特拉米算子也有了好算的样子。这里的$\nabla$与$g$相容，升指标和它可以交换。所以$\nabla^i\nabla_if$就是[梯度](lesson:math.differential-geometry.riemannian-metrics#def-gradient)（gradient）$\nabla f$的散度：

$$
\nabla^i\nabla_if=\frac1{\sqrt{\lvert g\rvert}}\,\partial_i\bigl(\sqrt{\lvert g\rvert}\,g^{ij}\,\partial_jf\bigr).
$$

梯度的定义不要求正定，这个式子也不要求。

两个上标的:term[张量]{id="math.differential-geometry.tensor"}，要看它对称不对称。

::anchor{id="thm-tensor-divergence"}
**定理（两个上标时的散度）**　设$g$是光滑流形上的度规，$T$是$(2,0)$型张量场，$\Gamma^k_{ij}$是$g$的克里斯托费尔符号。在每张坐标卡里，${\nabla_iT^{ij}=\frac1{\sqrt{\lvert g\rvert}}\,\partial_i\bigl(\sqrt{\lvert g\rvert}\,T^{ij}\bigr)+\Gamma^j_{il}\,T^{il}}$。若$T$是反对称的，末一项是零。

:::proof
**证明**：两个上标各加一项，${\nabla_iT^{ij}=\partial_iT^{ij}+\Gamma^i_{il}\,T^{lj}+\Gamma^j_{il}\,T^{il}}$。前两项照散度公式的办法，合成一项。

$T$反对称时，把末一项里$i$、$l$的名字对调。$\Gamma^j_{il}$不变，$T^{il}$变号。末一项等于自己的相反数，所以是零。
:::

对称的$T$，末一项一般留着。在平面的极坐标里取${T^{ij}=g^{ij}}$，看${j=\rho}$的一个。前一项是${\frac1\rho\,\partial_\rho(\rho)=\frac1\rho}$，后一项是${\Gamma^\rho_{\psi\psi}\,g^{\psi\psi}=-\rho\cdot\frac1{\rho^2}=-\frac1\rho}$。

合起来是零，这是对的，因为列维-奇维塔联络相容，${\nabla_ig^{ij}=0}$。丢掉后一项就错了。

物理里两种都有。:term[电磁场张量]{id="physics.special-relativity.field-tensor"}（electromagnetic field tensor）是反对称的，:term[能量-动量张量]{id="physics.special-relativity.stress-energy-tensor"}（stress-energy tensor）是对称的。广义相对论（general relativity）里，后者的守恒写成散度为零，见[弯曲时空中的能量-动量张量](lesson:physics.general-relativity.stress-energy-curved)。

### 一点处最省事的坐标

[黎曼度量](lesson:math.differential-geometry.riemannian-metrics#thm-orthonormal-frame)那一节，选:term[坐标卡]{id="math.differential-geometry.chart"}使$g_{ij}$在一点处变成对角的，对角元是$1$或$-1$。那里没有管导数。其实还能再进一步。

::anchor{id="thm-coordinates-at-point"}
**定理（一点处${\Gamma=0}$的坐标）**　设$g$是$n$维:term[光滑流形]{id="math.differential-geometry.smooth-manifold"}$M$上的:term[度规]{id="math.differential-geometry.pseudo-riemannian-metric"}，正定不正定都行，${p\in M}$，$g$在$p$处的:term[号差]{id="math.differential-geometry.metric-signature"}（signature）是$(n_+,n_-)$。则有含$p$的坐标卡，在$p$这一点同时满足：$(g_{ij})$是对角的，对角元先是$n_+$个$1$，再是$n_-$个$-1$；全部一阶偏导数${\partial_kg_{ij}(p)=0}$；$g$的:term[克里斯托费尔符号]{id="math.differential-geometry.christoffel-symbols"}全部${\Gamma^k_{ij}(p)=0}$。

读法：只看一点和它的一阶变化，每个度规都像系数是常数的那种。

:::proof
**证明思路**：任取一张含$p$的卡，使$p$的坐标全是$0$。把坐标稍稍弯一下，令

$$
\bar x^k=x^k+\tfrac12\,\Gamma^k_{ij}(p)\,x^ix^j .
$$

在$p$处，各个一阶偏导数$\pdv{\bar x^k}{x^i}$排成单位矩阵，所以在附近$\bar x^k$也是坐标。二阶偏导数恰好是$\Gamma^k_{ij}(p)$，这里用到无挠。照[联络系数的换法](lesson:math.differential-geometry.levi-civita-connection#thm-connection-change)，新的系数在$p$处是旧的系数减去这个二阶偏导数，所以是零。

再作一次常系数的线性换元，把$g_{ij}(p)$化成标准的样子。线性换元的二阶偏导数是零，所以$\Gamma$在$p$处仍是零。最后，$g$的:term[列维-奇维塔联络]{id="math.differential-geometry.levi-civita-connection"}相容，由${\nabla_kg_{ij}=0}$，

$$
\partial_kg_{ij}(p)=\Gamma^l_{ki}\,g_{lj}+\Gamma^l_{kj}\,g_{il}=0 .
$$

完整的见第 6 题。
:::

例子：半径为$a$的球面，赤道上的点。取$a\lambda$、$a\varphi$作坐标，度量是${\dd(a\lambda)^2+\cos^2\lambda\,\dd(a\varphi)^2}$。在${\lambda=0}$处，两个对角元都是$1$。$\cos^2\lambda$的一阶导数是${-2\sin\lambda\cos\lambda}$，也是零。

所以沿着赤道看，经纬度的方格和平面的方格，一阶的差别也没有。

有什么用？要证一个:term[张量]{id="math.differential-geometry.tensor"}等式，[在一张卡里证就够](lesson:math.differential-geometry.tensor-fields#thm-tensor-equation)。一点一点地证，每一点挑一张这样的卡。

用$g$的列维-奇维塔联络，对:term[张量场]{id="math.differential-geometry.tensor-field"}求一次导。在那一点，$\nabla_k$就是$\partial_k$作用在分量上，要补的项全是零。只求一次导的等式，这样证最省事。连着求两次导时要当心，见第 6 题。

边界情况：定理只管$p$这一点。离开$p$，$\Gamma^k_{ij}$一般又不是零。

$g_{ij}$的二阶偏导数也一般消不掉。赤道的例子里，$\cos^2\lambda$的二阶导数在${\lambda=0}$处是$-2$。换别的坐标能不能把二阶的也全消掉，剩下的又是什么，以后在[黎曼曲率张量](lesson:math.differential-geometry.riemann-curvature)里讲。

## 几何图像

![一条往北越来越窄的路，由两条往上收拢的弧线夹成，标着两条经线相隔 50 度。最下面是赤道，路宽标着 1。中间一条水平虚线是北纬 30 度，路宽约 0.87。靠上一条水平虚线是北纬 60 度，路宽 0.5。三条线上各有三支强调色的箭，从线上的圆点出发，沿经线指向北，九支画得一样长。越往北，三支箭挨得越近，两边的箭朝中间倾斜。北纬 30 度和 60 度之间的一段涂成灰色，旁边写着：从南边流进的多，从北边流出的少。](narrowing-strip.svg)

两条经线夹出的一条地面，宽度照$\cos\lambda$的比例画。每支箭都是同样大小的南风。

风速没有变，路窄了。灰色的一段，每秒从南边进来的空气，是从北边出去的约$1.73$倍。这个差别就是:term[散度]{id="math.differential-geometry.covariant-divergence"}报的负数。

## 例题

### 例 1　处处南风，一天之后

接着开头的设想。地球半径${a=6371}$千米，风速${v=2}$米每秒，近地面有一层空气，厚$1$千米，都这样往北吹。空气在这一层里的密度当作不变。

(1) 在北纬$60^\circ$，空气每秒堆进来几分之几？一天呢？

(2) 要让空气处处不堆积，南风的大小该怎样随纬度变？

(3) 真实的大气里，堆进来的空气去了哪里？

**为什么想到这么做**：堆积的快慢就是:term[散度]{id="math.differential-geometry.covariant-divergence"}变号。(2) 是反过来问，散度公式里求导的是一个整体，让这个整体不变就行。

**推导**：(1) 散度是${-\frac{v\tan\lambda}a}$。代入${\tan60^\circ\approx1.732}$，

$$
\nabla_iv^i\approx-\frac{2\times1.732}{6.371\times10^6}\approx-5.44\times10^{-7}\ \text{每秒}.
$$

一天有$86400$秒，每单位面积上一天多出约$4.7\%$。

(2) 令风速是$v(\lambda)$，分量是${v^\lambda=\frac{v(\lambda)}a}$。散度是零，就是

$$
\partial_\lambda\bigl(\cos\lambda\;v(\lambda)\bigr)=0 .
$$

所以$v(\lambda)$和$\frac1{\cos\lambda}$成正比。路宽剩一半，风速就得是原来的$2$倍。

赤道上每秒$2$米的话，到北纬$60^\circ$是$4$米。到北纬$89^\circ$，要约$115$米。越靠近北极，要的风速越大，没有上限，真实的风做不到。

(3) 往上走。密度不变时，每秒挤进来的体积，只好从这一层的顶上冒出去。冒出去的速度是散度的大小乘厚度：

$$
w\approx5.44\times10^{-7}\times1000\approx5.4\times10^{-4}\ \text{米每秒},
$$

一天约上升$47$米。

速度很小，可是缺不得。设想整层大气从下到上都这样往北挤，没有别的出路。北纬$60^\circ$的地面气压，一天就要涨将近$5\%$，约$50$百帕。天气图上相邻的高压和低压，往往也只差几十百帕。

真实的大气里，近地面空气挤拢的地方，空气就上升，到高空再散开。另外，同一条纬线上，往往这里刮南风，那里刮北风，不是一整圈都往北吹。处处南风只是一个设想，它说明的是：看上去处处一样的风，也可以有不为零的散度。

### 例 2　火车从身边开过

一条笔直的铁路，人站在离铁轨${d=10}$米处。火车以每秒${u=20}$米匀速开过。火车离人的距离记作$\rho$。火车没有加速，$\rho$的变化也是匀速的吗？

(1) 平面用平常的度量，$\nabla$是它的:term[列维-奇维塔联络]{id="math.differential-geometry.levi-civita-connection"}。在以人为原点的极坐标（polar coordinates）$(\rho,\psi)$里，设${f=\rho}$，求$\nabla_i\nabla_jf$。

(2) 火车离人最近的一刻，$\rho$的二阶导数是多少？

(3) 求$\nabla^i\nabla_if$，再用直角坐标验算。

**为什么想到这么做**：火车匀速走直线，速度沿自己平行。讲解说过，这时把速度喂进$\nabla_i\nabla_jf$的两个入口，报的就是$f$的二阶导数。

**推导**：(1) $f$的偏导数是${\partial_\rho f=1}$，${\partial_\psi f=0}$，二阶偏导数全是零。所以

$$
\nabla_i\nabla_jf=-\Gamma^\rho_{ij}.
$$

极坐标里，上标是$\rho$的:term[克里斯托费尔符号]{id="math.differential-geometry.christoffel-symbols"}只有一个不为零，${\Gamma^\rho_{\psi\psi}=-\rho}$。于是${\nabla_\psi\nabla_\psi f=\rho}$，另外三个分量是零。

(2) 沿火车的路线，${\rho''=\rho\,(\psi')^2}$。最近的一刻${\rho=d}$，速度正好垂直于人和火车的连线，所以${\lvert\psi'\rvert=\frac ud}$：

$$
\rho''=d\cdot\frac{u^2}{d^2}=\frac{u^2}d=40\ \text{米每平方秒}.
$$

直接验算：时间$t$从最近的一刻算起，${\rho=\sqrt{d^2+u^2t^2}}$。求导两次，在${t=0}$处也是$\frac{u^2}d$。

[列维-奇维塔联络](lesson:math.differential-geometry.levi-civita-connection)第 1 题里，小行星飞掠测站，也是这种现象，算出的式子也相仿。那里由速度沿自己平行的方程，直接求坐标$r$的二阶导数。

这里先求出:term[张量场]{id="math.differential-geometry.tensor-field"}$\nabla_i\nabla_jf$，再把速度喂进去。只要是匀速走直线，不论在哪一点、朝哪个方向、走得多快，用的都是它。$f$也不必是一个坐标。

(3) ${g^{\psi\psi}=\frac1{\rho^2}}$，所以${\nabla^i\nabla_if=\frac1{\rho^2}\cdot\rho=\frac1\rho}$。直角坐标里${f=\sqrt{x^2+y^2}}$，

$$
\pdv{^2f}{x^2}+\pdv{^2f}{y^2}=\frac{y^2}{\rho^3}+\frac{x^2}{\rho^3}=\frac1\rho .
$$

两边一样。

火车一点没有加速，它和人的距离却在加速改变，最近的一刻达到重力加速度的四倍左右。听汽笛就知道：音调的高低，要看火车靠近或离开得多快。这个快慢，在擦身而过的一刻变得最急，所以音调偏偏在这时陡降。声音走到耳边的时间很短，这里没有计。

光看偏导数，$\rho$的二阶偏导数全是零，会以为什么也没发生。$-\Gamma^\rho_{\psi\psi}$记的，正是绕着人转过一个角带来的那一份。

## 常见误区

- 「$\nabla_i\omega_j$的两个指标都在下面，谁先谁后无所谓。」平面的直角坐标里取${\omega=x\,\dd y}$，${\nabla_x\omega_y=1}$，${\nabla_y\omega_x=0}$。前一个下标是求导的方向，后一个是$\omega$自己的。:term[联络]{id="math.differential-geometry.connection"}无挠、$\omega$又是:term[函数的微分]{id="math.differential-geometry.differential-of-function"}时，可以对调，一般不行。
- 「${\nabla_i\nabla_jV^k=\nabla_j\nabla_iV^k}$。」联络无挠时，函数可以这样，:term[向量场]{id="math.differential-geometry.vector-field"}一般仍不行。单位球面用它的:term[列维-奇维塔联络]{id="math.differential-geometry.levi-civita-connection"}，取${V=\partial_\lambda}$，则${\nabla_\lambda\nabla_\varphi V^\varphi=-\frac1{\cos^2\lambda}}$，${\nabla_\varphi\nabla_\lambda V^\varphi=-\tan^2\lambda}$。前一个比后一个处处少$1$，差的这一份，也归[黎曼曲率张量](lesson:math.differential-geometry.riemann-curvature)讲。
- 「:term[散度]{id="math.differential-geometry.covariant-divergence"}只管流进流出，和:term[度规]{id="math.differential-geometry.pseudo-riemannian-metric"}无关。」按球面的度量，$\partial_\lambda$的散度是$-\tan\lambda$。把经纬度当作平面上的方格，改用${\dd\lambda^2+\dd\varphi^2}$，散度就是零。散度说的是每单位体积净流出多少，换一种量体积的办法，结果一般就变。
