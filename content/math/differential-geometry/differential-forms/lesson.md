---
id: math.differential-geometry.differential-forms
title: |
  微分形式与外积
goal: |
  会计算微分形式的外积，并把$\dd x\wedge\dd y$理解成有向面积元。
prerequisites: [math.differential-geometry.tensor-fields, math.vector-calculus.surface-integrals]
minutes: 104
summary: |
  微分形式是反对称的张量场，用外积相乘，$\dd x\wedge\dd y$是有向面积元。
status: reviewed
---

## 这一节要回答的问题

两片朝南的屋面，盖住同样大的一块地。一片平缓，一片陡得多，瓦多铺了七成。竖直下雨时，哪一片接的雨多？

一样多，要紧的是它们在地上的影子。可是风一吹，雨斜着落，两片就不一样了。

有没有一种东西，吃进屋面的两条边，就报出每秒接多少雨，竖直的雨、斜的雨都管用？

## 讲解

### 屋顶接的雨

一片平的屋面是平行四边形。把一个屋角放在原点，从它出发的两条边是空间里的箭$v$和$w$。坐标$x$、$y$是水平的，$z$朝上，三根轴成右手系（right-handed coordinate system）。

雨竖直落下，每秒落在每平方米水平地面上$q$升。屋面挡住的雨，本来会落在它的影子上。影子的两条边是$(v^1,v^2)$和$(w^1,w^2)$。

由[有向面积的公式](lesson:math.linear-algebra.determinant#thm-signed-area)，影子的有向面积（signed area）是

$$
D(v,w)=v^1w^2-v^2w^1 .
$$

每秒接的雨，是它的绝对值乘$q$。

先别急着取绝对值。$D$有两条好性质。固定一条边，它对另一条边是线性的。两条边对调，它变号。

取了绝对值，第一条就丢了。把$w$换成$-w$，线性的函数要变号，绝对值却不变。

正负号自己也有意思。$D(v,w)$就是叉积（cross product）$v\times w$的第三个分量。它为正，说明照$v$、$w$的次序用右手定则，拇指朝着屋面的上侧。它为负，拇指就朝着下侧。

把空间里的箭看成:term[切向量]{id="math.differential-geometry.tangent-vector"}（tangent vector），那么${v^1=\dd x(v)}$，${v^2=\dd y(v)}$。所以$D$是一个$(0,2)$型:term[张量]{id="math.differential-geometry.tensor"}（tensor），用张量积（tensor product）写出来是

$$
D=\dd x\otimes\dd y-\dd y\otimes\dd x .
$$

$\dd x\otimes\dd y$和$\dd y\otimes\dd x$不是同一个张量。前一个报$v^1w^2$，后一个报$v^2w^1$。两个相减，才有「对调就变号」。

雨斜着落时，屋面在竖直平面上的影子也要算进来，例 1 会算。每个影子都是这一种东西，下面给它起名。

### 反对称的张量场

::anchor{id="def-k-form"}
设$M$是$n$维:term[光滑流形]{id="math.differential-geometry.smooth-manifold"}（smooth manifold），$k$是正整数。$M$上的$(0,k)$型:term[张量场]{id="math.differential-geometry.tensor-field"}（tensor field），${k\ge2}$时还要求是反对称的，叫作$M$上的$k$形式（k-form）。$M$上的光滑函数（smooth function）叫作 0 形式。它们合称:term[微分形式]{id="math.differential-geometry.differential-form"}（differential form），$k$叫作它的次数（degree）。

读法：在每一点，$k$形式吃$k$个:term[切向量]{id="math.differential-geometry.tangent-vector"}，报一个数，对每一个都是线性的。[反对称](lesson:math.differential-geometry.tensor-fields#def-symmetric-tensor)（antisymmetric）是说，对调任意两个入口的向量，报的数就变号。

${k=1}$时只有一个入口，没有可对调的，所以不添要求，就是:term[1 形式]{id="math.differential-geometry.one-form"}（one-form）。

为什么要反对称：两条边张成的小片有两面，对调两条边，说的就是另一面。而且两条边重合时小片压扁了，应当报$0$。反对称正好保证这一点，因为对调以后数没有变，又要变号，只能是$0$。

::anchor{id="def-form-at-point"}
设$p$是光滑流形的一点。$p$处的$(0,k)$型:term[张量]{id="math.differential-geometry.tensor"}，${k\ge2}$时还要求是反对称的，叫作$p$处的$k$形式。一个实数叫作$p$处的 0 形式。

$p$处的$k$形式可以相加，可以乘一个数，合起来是一个向量空间（vector space）。

例子有两个。屋顶的$D$是$\R^3$上的 2 形式。行列式把$n$个向量当作各列，得到一个数，它是$\R^n$上的$n$形式。

再看两个反例。:term[第一基本形式]{id="math.differential-geometry.first-fundamental-form"}（first fundamental form）不是 2 形式。它是对称的，对调两个向量，报的数不变。

$\dd x\otimes\dd y$也不是。喂$(\partial_x,\partial_y)$，它报$1$。对调以后它报$0$，不是$-1$。

::anchor{id="thm-dependent-zero"}
**定理**　设${k\ge1}$，$\omega$是光滑流形一点处的$k$形式。若切向量$v_1,\dots,v_k$线性相关（linearly dependent），则${\omega(v_1,\dots,v_k)=0}$。特别地，若${k>n}$，$n$是流形的维数，则这一点处的$k$形式只有零。

读法：张成的小片、小块压扁了，$\omega$就报$0$。

:::proof
**证明**：${k=1}$时，一个向量线性相关，说明它是零向量，线性函数报$0$。

${k\ge2}$时，其中一个向量是其余几个的线性组合（linear combination）。用线性把它拆开，每一项都有两个入口喂了同一个向量，所以每一项都是$0$。

${k>n}$时，$n$维空间里的$k$个向量总是线性相关的。所以$\omega$恒为$0$。
:::

### 外积

手里有两个:term[1 形式]{id="math.differential-geometry.one-form"}$\alpha$、$\beta$，怎样造一个 2 形式？张量积$\alpha\otimes\beta$一般不是反对称的。照屋顶的办法，减去对调了的那一个：

$$
\alpha\otimes\beta-\beta\otimes\alpha .
$$

来了两个向量，哪一个喂给$\alpha$，有两种喂法。两种都算上，一正一负。

一般的情形也这样做。$\alpha$要吃$k$个，后一个要吃$l$个。一共来了${k+l}$个向量，谁喂给$\alpha$，每一种分法都算上，再配好正负号。

::anchor{id="def-wedge"}
设$\alpha$是:term[光滑流形]{id="math.differential-geometry.smooth-manifold"}$M$上的$k$形式，$\beta$是$l$形式。给定同一点处的:term[切向量]{id="math.differential-geometry.tangent-vector"}$v_1,\dots,v_{k+l}$，从中挑$k$个，照原来的先后喂给$\alpha$，其余的照原来的先后喂给$\beta$，把两个数相乘。数出有多少对向量，前面的没挑中而后面的挑中，对数是奇数时，乘积再添一个负号。对所有的挑法求和，这样得到的$M$上的${(k+l)}$形式，叫作$\alpha$和$\beta$的:term[外积]{id="math.differential-geometry.wedge-product"}（wedge product），记作$\alpha\wedge\beta$。

读法：$\wedge$就是「每种分法都算，再配上正负号」。结果确实是反对称的，证明见第 5 题。$\alpha$、$\beta$只在同一点处给出时，也照这条规则相乘，得到这一点处的${(k+l)}$形式。

最小的几种写出来。${k=l=1}$时，挑$v$，前面没有别人，取正号。挑$w$，前面有一个没挑中的$v$，取负号：

$$
(\alpha\wedge\beta)(v,w)=\alpha(v)\,\beta(w)-\alpha(w)\,\beta(v).
$$

所以屋顶的$D$就是$\dd x\wedge\dd y$。分量是${(\alpha\wedge\beta)_{ij}=\alpha_i\beta_j-\alpha_j\beta_i}$。

${k=1}$、${l=2}$时有三种挑法：

$$
(\alpha\wedge\beta)(u,v,w)=\alpha(u)\,\beta(v,w)-\alpha(v)\,\beta(u,w)+\alpha(w)\,\beta(u,v).
$$

$\alpha$是 0 形式$f$时，一个也不用挑，只有一种挑法，所以${f\wedge\beta=f\beta}$。$\beta$是 0 形式时，向量全挑给$\alpha$，也只有一种挑法，结果是$\alpha$乘这个函数。

系数的约定要说清。这里照上面的定义，$\dd x\wedge\dd y$喂$(\partial_x,\partial_y)$报$1$，正是单位正方形的面积。

有的书在求和前面再乘$\frac{k!\,l!}{(k+l)!}$。那样的话，$\dd x\wedge\dd y$在单位正方形上报$\frac12$。$k$个 1 形式的外积，处处多出一个$\frac1{k!}$。读别的书时，先查单位正方形上报的是$1$还是$\frac12$。

名字也要留神。线性代数里的叉积，有的中文书也叫外积。这里的外积只指$\wedge$。

::anchor{id="thm-wedge-laws"}
**定理（外积的运算律）**　设$\alpha$、$\alpha'$是光滑流形$M$上的$k$形式，$\beta$是$l$形式，$\gamma$是$m$形式，$f$是光滑函数。(1) ${(\alpha+\alpha')\wedge\beta=\alpha\wedge\beta+\alpha'\wedge\beta}$，${(f\alpha)\wedge\beta=f\,(\alpha\wedge\beta)=\alpha\wedge(f\beta)}$。(2) ${(\alpha\wedge\beta)\wedge\gamma=\alpha\wedge(\beta\wedge\gamma)}$。(3) ${\beta\wedge\alpha=(-1)^{kl}\,\alpha\wedge\beta}$。

读法：可以像多项式那样展开，括号随便加。只是换次序要小心，两个次数都是奇数时变号，否则不变。

:::proof
**证明思路**：(1) 从定义直接看出。

(2) 两边都是把来的向量分成三堆，依次喂给三个形式。一对向量，要是前面的分到靠后的堆、后面的分到靠前的堆，就贡献一个负号。先并哪两堆，不影响这样的对数。

(3) 两边用同一种分法。一个向量在$\alpha$的堆里，一个在$\beta$的堆里，这样的对子一共$kl$个。每一对，要么在左边贡献负号，要么在右边贡献负号，恰好其中之一。所以两边差$kl$个负号。

完整的见第 5 题，那里的次数都是正整数。次数是$0$的形式，和它作外积只是乘一个函数，三条都直接看得出。
:::

有了 (2)，$\alpha\wedge\beta\wedge\gamma$就不用加括号。三条都是在每一点分别验证的，所以对一点处的形式也成立，这时$f$换成一个实数。

由 (3)，$k$是奇数时${\omega\wedge\omega=-\omega\wedge\omega}$，所以${\omega\wedge\omega=0}$。特别地，${\dd x\wedge\dd x=0}$，${\dd y\wedge\dd x=-\dd x\wedge\dd y}$。

$k$是偶数时推不出这一条。在$\R^4$上取

$$
\omega=\dd x^1\wedge\dd x^2+\dd x^3\wedge\dd x^4 .
$$

展开$\omega\wedge\omega$，两个平方项里都有重复的因子，是$0$。两个交叉项都是${\dd x^1\wedge\dd x^2\wedge\dd x^3\wedge\dd x^4}$，因为 2 形式换次序不变号。它们不抵消，合成两倍，不是零。

手算就三步：展开，丢掉有重复因子的项，再把次序理顺。相邻的两个 1 形式每换一次，就变一次号。例如在$\R^3$上，

$$
(y\,\dd x+\dd z)\wedge\dd x\wedge\dd y=\dd z\wedge\dd x\wedge\dd y=\dd x\wedge\dd y\wedge\dd z .
$$

$\dd z$要越过两个 1 形式，变两次号，等于没变。

::anchor{id="thm-wedge-determinant"}
**定理（外积和行列式）**　设$\alpha^1,\dots,\alpha^k$是光滑流形一点处的:term[余切向量]{id="math.differential-geometry.cotangent-vector"}（cotangent vector），$v_1,\dots,v_k$是同一点处的切向量，则${(\alpha^1\wedge\dots\wedge\alpha^k)(v_1,\dots,v_k)=\det\bigl(\alpha^i(v_j)\bigr)}$，行列式的第$i$行第$j$列是$\alpha^i(v_j)$。

读法：几个 1 形式吃几个向量，排成一张方的数表，报的就是它的行列式。

:::proof
**证明**：对$k$归纳。${k=1}$时两边都是$\alpha^1(v_1)$。

设${k-1}$个时成立。把左边看成$\alpha^1$和${\alpha^2\wedge\dots\wedge\alpha^k}$的外积。挑$v_j$喂给$\alpha^1$时，前面有${j-1}$个没挑中的。所以正负号是$(-1)^{j-1}$。

其余的向量喂给后一个，由归纳假设，得到划去第$1$行、第$j$列以后的行列式。

对$j$求和，正是把整个行列式[按第一行展开](lesson:math.linear-algebra.determinant-properties#thm-cofactor-expansion)。
:::

### 基和分量

::anchor{id="thm-wedge-basis"}
**定理（$k$形式的基）**　设$U$是$n$维:term[光滑流形]{id="math.differential-geometry.smooth-manifold"}的一张:term[坐标卡]{id="math.differential-geometry.chart"}（coordinate chart）的定义域，坐标是$x^1,\dots,x^n$，${1\le k\le n}$。$U$上的每个$k$形式$\omega$恰有一种写法${\omega=\sum_{i_1<\dots<i_k}\omega_{i_1\cdots i_k}\,\dd x^{i_1}\wedge\dots\wedge\dd x^{i_k}}$，系数是$\omega$的分量${\omega_{i_1\cdots i_k}=\omega(\partial_{i_1},\dots,\partial_{i_k})}$，都是光滑函数。所以在$U$的每一点，全体$k$形式的维数是$\binom nk$，也就是从$n$个编号里取$k$个的取法的个数。

读法：编号从小到大写，一种取法配一个系数。

:::proof
**证明**：取${j_1<\dots<j_k}$，把$\partial_{j_1},\dots,\partial_{j_k}$喂给${\dd x^{i_1}\wedge\dots\wedge\dd x^{i_k}}$。由行列式的定理，报的是元素为$\delta^{i_a}_{j_b}$的行列式，$a$管行，$b$管列。

两组编号一样时，这是单位矩阵（identity matrix），报$1$。不一样时，有一个$i_a$不在另一组里，那一行全是零，报$0$。

所以把$\partial_{j_1},\dots,\partial_{j_k}$喂给定理的右边，正好报$\omega_{j_1\cdots j_k}$，和左边一样。两边都反对称，编号换了次序时一起变号，有重复时都是$0$。所以两边的全部分量相同，由[分量定出张量](lesson:math.differential-geometry.tensor-fields#thm-tensor-components)，两边相等。

系数只能是这些：照上面的算法，喂进$\partial_{j_1},\dots,\partial_{j_k}$，就把那个系数读了出来。
:::

维数列成表。${n=4}$的$6$和$4$，[张量场与指标记号](lesson:math.differential-geometry.tensor-fields)第 4 题数过。

| | 0 形式 | 1 形式 | 2 形式 | 3 形式 | 4 形式 |
| --- | --- | --- | --- | --- | --- |
| ${n=2}$ | $1$ | $2$ | $1$ | $0$ | $0$ |
| ${n=3}$ | $1$ | $3$ | $3$ | $1$ | $0$ |
| ${n=4}$ | $1$ | $4$ | $6$ | $4$ | $1$ |

最高次的$n$形式只差一个系数：在一张卡里，它总是$f\,\dd x^1\wedge\dots\wedge\dd x^n$。

许多书不限定编号的大小，照:term[爱因斯坦求和约定]{id="math.differential-geometry.summation-convention"}（Einstein summation convention）写成

$$
\omega=\frac1{k!}\,\omega_{i_1\cdots i_k}\,\dd x^{i_1}\wedge\dots\wedge\dd x^{i_k},
$$

每个指标都从$1$跑到$n$。前面的$\frac1{k!}$从哪里来？拿二维的 2 形式写开，

$$
\omega_{ij}\,\dd x^i\wedge\dd x^j=\omega_{12}\,\dd x^1\wedge\dd x^2+\omega_{21}\,\dd x^2\wedge\dd x^1=2\,\omega_{12}\,\dd x^1\wedge\dd x^2 .
$$

后一项里，系数变一次号，:term[外积]{id="math.differential-geometry.wedge-product"}也变一次号，结果和前一项相同。同一项算了两遍，所以要除以$2$。

$k$个编号有$k!$种排法，每一种排法给出的都是同一项，所以要除以$k!$。这个$\frac1{k!}$只是防止重复计数，和外积定义里的系数约定是两回事。

### 有向面积元

::anchor{id="thm-area-form"}
**定理**　(1) 在$\R^n$的一点处，${\dd x^1\wedge\dots\wedge\dd x^n}$吃$v_1,\dots,v_n$，报以它们的分量为各列的行列式。${n=2}$时这是平行四边形的有向面积，${n=3}$时是平行六面体（parallelepiped）的有向体积。(2) 设$x^1,\dots,x^n$和$\bar x^1,\dots,\bar x^n$是$n$维:term[光滑流形]{id="math.differential-geometry.smooth-manifold"}的两张:term[坐标卡]{id="math.differential-geometry.chart"}的坐标，则在两个定义域相交的部分，${\dd\bar x^1\wedge\dots\wedge\dd\bar x^n=\det\Bigl(\pdv{\bar x^a}{x^i}\Bigr)\,\dd x^1\wedge\dots\wedge\dd x^n}$，右边是雅可比行列式（Jacobian determinant）。

读法：$\dd x\wedge\dd y$是有向面积元。在每一点，把一小片的两条边喂给它，它报这一小片的有向面积。换坐标时，系数就是有向面积的放大倍数。

:::proof
**证明**：(1) 是行列式的定理，取${\alpha^i=\dd x^i}$。这时$\alpha^i(v_j)$就是$v_j$的第$i$个分量。

(2) 左边是$n$形式，由基的定理，它等于一个系数乘${\dd x^1\wedge\dots\wedge\dd x^n}$。系数是左边对$\partial_1,\dots,\partial_n$报的数，也就是元素为${\dd\bar x^a(\partial_i)=\pdv{\bar x^a}{x^i}}$的行列式。
:::

实际算时，常常不用写出行列式，把:term[微分]{id="math.differential-geometry.differential-of-function"}（differential）代进去乘就行。平面的极坐标（polar coordinates）是${x=\rho\cos\psi}$，${y=\rho\sin\psi}$：

$$
\begin{aligned}
\dd x\wedge\dd y&=(\cos\psi\,\dd\rho-\rho\sin\psi\,\dd\psi)\wedge(\sin\psi\,\dd\rho+\rho\cos\psi\,\dd\psi)\\
&=\rho\cos^2\psi\,\dd\rho\wedge\dd\psi-\rho\sin^2\psi\,\dd\psi\wedge\dd\rho\\
&=\rho\,\dd\rho\wedge\dd\psi .
\end{aligned}
$$

重复的因子自己消掉，$\rho$就出来了。以前要么画出小块、量棱长，要么先写出雅可比行列式。

[重积分的换元公式](lesson:math.vector-calculus.change-of-variables#thm-change-of-variables)里也有这个行列式，只差一个绝对值。那里的面积总取正的，这里留着正负号。两个坐标的次序对调，写成$\dd\psi\wedge\dd\rho$，系数就是$-\rho$。

拿形式去积分时，这个正负号怎样处理，以后在[定向与流形上的积分](lesson:math.differential-geometry.integration-on-manifolds)里讲。

边界情况：一般的坐标卡里，$\dd x^1\wedge\dd x^2$报的，是把坐标数组画在方格纸上的有向面积。地图上的一平方厘米，在地面上各处不一样大。真的面积要先有长度，才谈得上。

### 三维里的对照表

$\R^3$上的:term[1 形式]{id="math.differential-geometry.one-form"}、2 形式都有三个系数，和一个:term[向量场]{id="math.differential-geometry.vector-field"}（vector field）的分量一样多。可以把它们对照起来，认出多变量微积分里的老朋友。

这一段取$\R^3$的直角坐标和标准的内积（inner product）。点积（dot product）、叉积、长度、垂直都照它。箭头照那里的习惯写成粗体。

::anchor{id="thm-dictionary"}
**定理（对照表）**　在$\R^3$上取直角坐标和标准的内积，对向量场${\vb F=(P,Q,R)}$，令${\theta_{\vb F}=P\,\dd x+Q\,\dd y+R\,\dd z}$，${\Phi_{\vb F}=P\,\dd y\wedge\dd z+Q\,\dd z\wedge\dd x+R\,\dd x\wedge\dd y}$。(1) ${\theta_{\vb F}(\vb v)=\vb F\cdot\vb v}$，每个 1 形式都恰好这样来自一个$\vb F$。(2) ${\Phi_{\vb F}(\vb v,\vb w)=\vb F\cdot(\vb v\times\vb w)}$，每个 2 形式都恰好这样来自一个$\vb F$。(3) 每个 3 形式都恰好写成${f\,\dd x\wedge\dd y\wedge\dd z}$，$f$是光滑函数。

:::proof
**证明**：(1) 直接看出。(2) 把${\dd y\wedge\dd z}$等三项写开，

$$
\Phi_{\vb F}(\vb v,\vb w)=P\,(v^2w^3-v^3w^2)+Q\,(v^3w^1-v^1w^3)+R\,(v^1w^2-v^2w^1).
$$

三个括号正是[叉积](lesson:math.linear-algebra.cross-product#def-cross-product)的三个分量。

由基的定理，2 形式的系数恰有一组。那里的编号从小到大，写的是${\dd x\wedge\dd z=-\dd z\wedge\dd x}$，只差一个正负号，所以仍然恰有一组。(3) 也由基的定理得到。
:::

中间一项写$\dd z\wedge\dd x$，不写$\dd x\wedge\dd z$，是照${x\to y\to z\to x}$的轮换。要是照字母的先后来写，这一项的系数就是$-Q$。

| 形式 | 吃什么 | 报什么 |
| --- | --- | --- |
| $\theta_{\vb F}$ | 位移$\vb v$ | $\vb F$是力时，报它做的功 |
| $\Phi_{\vb F}$ | 平行四边形的两条边$\vb v$、$\vb w$ | $\vb F$是水的速度时，报每秒穿过它的水 |
| $f\,\dd x\wedge\dd y\wedge\dd z$ | 平行六面体的三条棱 | $f$是密度、三条棱成右手系时，报质量 |

表里的$\vb F$和$f$都当作处处一样。各处不一样时，只对很小的位移、小片、小块近似成立，加起来就是积分。

第二行就是通量（flux）。$\vb v\times\vb w$垂直于小片，长度是小片的面积，点乘$\vb F$，只留下沿法向的分量。流向$\vb v\times\vb w$指着的那一侧，算正的。这和[通量的定义](lesson:math.vector-calculus.surface-integrals#def-flux)一致。

开头的问题就答完了。要找的东西是一个 2 形式，三个系数是雨在三个方向上的流量。竖直的雨只有$\dd x\wedge\dd y$一项，所以只看地上的影子。

::anchor{id="thm-dictionary-product"}
**定理（:term[外积]{id="math.differential-geometry.wedge-product"}对应叉积和点积）**　在$\R^3$上取标准的内积，$\theta_{\vb F}$、$\Phi_{\vb F}$照对照表。对任意的向量场$\vb F$、$\vb G$，有 (1) ${\theta_{\vb F}\wedge\theta_{\vb G}=\Phi_{\vb F\times\vb G}}$，(2) ${\theta_{\vb F}\wedge\Phi_{\vb G}=(\vb F\cdot\vb G)\,\dd x\wedge\dd y\wedge\dd z}$。

:::proof
**证明**：设${\vb F=(F_1,F_2,F_3)}$，${\vb G=(G_1,G_2,G_3)}$。(1) 展开左边，重复的因子丢掉，剩六项，两两合并：

$$
(F_2G_3-F_3G_2)\,\dd y\wedge\dd z+(F_3G_1-F_1G_3)\,\dd z\wedge\dd x+(F_1G_2-F_2G_1)\,\dd x\wedge\dd y .
$$

三个系数正是$\vb F\times\vb G$的分量。

(2) 展开以后，没有重复因子的只有三项。${\dd x\wedge\dd y\wedge\dd z}$、${\dd y\wedge\dd z\wedge\dd x}$、${\dd z\wedge\dd x\wedge\dd y}$彼此相等，因为把一个 1 形式越过两个，变两次号。所以系数是${F_1G_1+F_2G_2+F_3G_3}$。
:::

再乘一个 1 形式$\theta_{\vb H}$，${\theta_{\vb F}\wedge\theta_{\vb G}\wedge\theta_{\vb H}}$的系数是${(\vb F\times\vb G)\cdot\vb H}$，也就是混合积（scalar triple product）。一个外积，把向量代数的三种乘法都包了进来。

这样的叉积为什么只在三维才有？外积在每一维都有，两个 1 形式乘出一个 2 形式，有$\binom n2$个系数。要把它重新看成一个向量，得有${\binom n2=n}$。这个等式就是${n-1=2}$，只有${n=3}$合适。

叉积不满足结合律，也看得懂了。每乘一次，它都要把 2 形式翻译回向量，翻译用到了内积和右手的约定。外积不翻译，所以括号随便加。

### 内乘

:term[外积]{id="math.differential-geometry.wedge-product"}把次数升上去。反过来，先喂掉一个入口，次数就降下来。

::anchor{id="def-interior-product"}
设$X$是:term[光滑流形]{id="math.differential-geometry.smooth-manifold"}$M$上的:term[向量场]{id="math.differential-geometry.vector-field"}，$\omega$是$M$上的$k$形式，${k\ge1}$。把$X$喂进$\omega$的第一个入口，得到的${(k-1)}$形式${(\iota_X\omega)(v_2,\dots,v_k)=\omega(X,v_2,\dots,v_k)}$，叫作$X$和$\omega$的:term[内乘]{id="math.differential-geometry.interior-product"}（interior product）。${k=0}$时，规定${\iota_Xf=0}$。

读法：$X$占住第一个入口，留下的还是反对称的。分量是$X^i\omega_{i\,i_2\cdots i_k}$，也就是把$X\otimes\omega$:term[缩并]{id="math.differential-geometry.contraction"}（contraction）一次。配对的是$X$的上标和$\omega$的第一个下标。

为什么说定是第一个：反对称的:term[张量]{id="math.differential-geometry.tensor"}，喂进别的入口至多差一个正负号，但总得选一个。例如在平面上，

$$
\iota_{\partial_x}(\dd x\wedge\dd y)=\dd y,\qquad \iota_{\partial_y}(\dd x\wedge\dd y)=-\dd x .
$$

边界情况：${k=1}$时，$\iota_X\omega$就是函数$\omega(X)$。同一个$X$喂两次得零，也就是${\iota_X(\iota_X\omega)=0}$。

例子还是雨。把水流$\vb F$喂进${\dd x\wedge\dd y\wedge\dd z}$的第一个入口。对小片的两条边$\vb v$、$\vb w$，它报一个三阶行列式，三列依次是水流和两条边。这个数就是${\vb F\cdot(\vb v\times\vb w)}$，所以

$$
\iota_{\vb F}(\dd x\wedge\dd y\wedge\dd z)=\Phi_{\vb F} .
$$

每秒穿过小片的水，正好填满以$\vb v$、$\vb w$为底、以$\vb F$为斜棱的平行六面体。

::anchor{id="thm-interior-wedge"}
**定理**　设$\alpha$是光滑流形$M$上的$k$形式，$\beta$是$l$形式，$X$是$M$上的向量场，则${\iota_X(\alpha\wedge\beta)=(\iota_X\alpha)\wedge\beta+(-1)^k\,\alpha\wedge(\iota_X\beta)}$。

:::proof
**证明**：把$X$放在最前面，按它喂给谁，把所有的挑法分成两类。

$X$挑给$\alpha$时，它不参与贡献负号，因为没有谁在它前面。其余的向量照样分，合起来是第一项。

$X$留给$\beta$时，喂给$\alpha$的向量都排在它后面。每一个和它配成一对，贡献$k$个负号。其余的照样分，合起来是第二项。

有一个的次数是$0$时，相应的一类不出现，等式仍成立。
:::

读法：像乘积的求导法则。只是$X$要越过$\alpha$的$k$个入口，才到得了后一个，每越过一个就变一次号。

### 拉回

[张量场的拉回](lesson:math.differential-geometry.tensor-fields#def-pullback-tensor)已经有了：先用:term[切映射]{id="math.differential-geometry.differential-of-map"}（differential）把:term[切向量]{id="math.differential-geometry.tangent-vector"}送过去，再让形式报数。0 形式的:term[拉回]{id="math.differential-geometry.pullback"}（pullback）是${F^*f=f\circ F}$。

::anchor{id="thm-wedge-pullback"}
**定理（拉回保持:term[外积]{id="math.differential-geometry.wedge-product"}）**　设${F:M\to N}$是:term[光滑流形]{id="math.differential-geometry.smooth-manifold"}之间的:term[光滑映射]{id="math.differential-geometry.smooth-map"}（smooth map），$\alpha$是$N$上的$k$形式，$\beta$是$N$上的$l$形式。(1) $F^*\alpha$是$M$上的$k$形式。(2) ${F^*(\alpha\wedge\beta)=F^*\alpha\wedge F^*\beta}$。(3) 设$y^1,\dots,y^n$是$N$的一张:term[坐标卡]{id="math.differential-geometry.chart"}的坐标，$f$是这张卡的定义域上的光滑函数，记${F^a=y^a\circ F}$，则在$M$中被$F$送进这张卡的部分上，${F^*(f\,\dd y^{a_1}\wedge\dots\wedge\dd y^{a_k})=(f\circ F)\,\dd F^{a_1}\wedge\dots\wedge\dd F^{a_k}}$。

:::proof
**证明**：(1) 对调两个切向量，送过去也是对调，所以报的数变号。至于光滑，:term[张量场]{id="math.differential-geometry.tensor-field"}拉回来还是张量场，前面引的那一节说过。${k=0}$时，它是光滑函数和光滑映射的复合。

(2) 外积只做一件事：把来的向量分堆，喂进去，相乘，再求和。先送过去再分堆，和先分堆再送过去，算出来的是同一个和。

(3) 反复用 (2)，再用[拉回和微分可以交换](lesson:math.differential-geometry.cotangent-spaces#thm-pullback-df)的 (2)，每个$\dd y^a$拉回来是$\dd F^a$。
:::

读法：把坐标换成函数，把坐标的:term[微分]{id="math.differential-geometry.differential-of-function"}换成这些函数的微分，然后照外积的规矩乘开。上面算极坐标，做的正是这件事。

拿弯的屋顶试一下。屋面是${z=h(s,t)}$，写成映射${F(s,t)=(s,t,h(s,t))}$，$h$光滑。于是

$$
F^*(\dd x\wedge\dd y)=\dd s\wedge\dd t,\qquad
F^*(\dd z\wedge\dd x)=\Bigl(\pdv hs\,\dd s+\pdv ht\,\dd t\Bigr)\wedge\dd s=-\pdv ht\,\dd s\wedge\dd t .
$$

第一个式子里没有$h$：屋面怎样弯，竖直的雨都只看地上的影子。第二个式子里有坡度：雨带着沿$y$方向的风时，接多少还要看屋面沿这个方向有多陡。

两个系数在[曲面积分与通量](lesson:math.vector-calculus.surface-integrals)第 5 题里出现过。那里用叉积，算水流$(P,Q,R)$穿过图像${z=f(x,y)}$的通量。$R$前面的系数是$1$。$Q$前面的是$-f_y$。

边界情况：$M$的维数小于$k$时，上面的$k$形式只有零，所以拉回来是零。两个映射接起来时，次序要反过来，${(G\circ F)^*\omega=F^*(G^*\omega)}$，道理和[余切空间与 1 形式](lesson:math.differential-geometry.cotangent-spaces)第 5 题（2）一样。

## 几何图像

![左右两部分。左边是立体图，画出 x 轴、y 轴、z 轴和三个坐标平面的一角。空中有一个灰色的平行四边形，两条边是从同一个角出发的箭头 v 和 w。虚线从这个角连到它在三个坐标平面上的影子。地面上的影子标着 5，后墙上的影子标着 2，都是蓝色。左墙上的影子标着 −6，是绿色。右边把三个影子按同一比例平放。上面一幅横轴 x、竖轴 y，从 v 到 w 逆时针转，写着 dx∧dy 报 5。中间一幅横轴 y、竖轴 z，也是逆时针，写着 dy∧dz 报 2。下面一幅横轴 z、竖轴 x，从 v 到 w 顺时针转，写着 dz∧dx 报 −6。](shadows.svg)

空中的小片以${v=(3,1,0)}$、${w=(1,2,2)}$为两条边。它在三个坐标平面上各有一个影子，三个基本的 2 形式各报一个影子的有向面积。

右边按同一比例画出三个影子。横轴、竖轴照轮换取，从$v$到$w$逆时针转的是正数，顺时针的是负数。任何一个系数处处不变的 2 形式吃这一小片，报的都是这三个数的组合。

## 例题

### 例 1　风把雨吹斜了

一座房子两面坡，屋脊沿东西方向，长$10$米。取$x$朝东，$y$朝北，$z$朝上，单位是米。每一面坡盖住南北方向上$4$米宽的一条地。

坡缓的房子，屋脊比屋檐高$3$米。坡陡的房子，屋脊比屋檐高$7.5$米。没有风时，每秒落在每平方米平地上的雨是$0.01$升，相当于一小时下$36$毫米。

(1) 没有风时，每一面坡每秒接多少升雨？

(2) 刮南风，雨点每秒往北移$4$米，往下落$8$米。空气里的雨点和刚才一样密，下落的速度也不变。四面坡每秒各接多少？

数是编的。只算屋面，不管墙，也不管溅起来的水。

**为什么想到这么做**：雨是一股水流，每秒穿过一小片的量是一个 2 形式。先由水流写出三个系数，再把每一面坡的两条边喂进去。

**推导**：先说两条边。屋脊比屋檐高$h$米，两种房子依次是$3$和$7.5$。朝南的坡从屋檐的西端出发，往东是${v=(10,0,0)}$，往北往上是${w=(0,4,h)}$。朝北的坡从屋脊的西端出发，$v$不变，往北往下是${w=(0,4,-h)}$。

由${w=(0,4,\pm h)}$的长度，缓坡的斜边是$5$米，陡坡的是$8.5$米。瓦的面积是$50$和$85$平方米，陡坡多七成。

(1) 水流竖直向下，${\Phi=-0.01\,\dd x\wedge\dd y}$。两条边的$z$分量不起作用，四面坡都有

$$
(\dd x\wedge\dd y)(v,w)=10\cdot4-0\cdot0=40 .
$$

$\Phi$报$-0.4$。按$v$、$w$的次序，拇指朝着屋面的上侧。雨从上侧往下侧穿，所以是负的。每一面坡每秒接$0.4$升。

(2) 平地上的雨量由下落的一份决定，每立方米空气里有${\frac{0.01}8=0.00125}$升水。乘上往北的速度，每秒往北穿过每平方米竖直面的是$0.005$升。所以水流是$(0,\,0.005,\,-0.01)$，

$$
\Phi=0.005\,\dd z\wedge\dd x-0.01\,\dd x\wedge\dd y .
$$

新的一项报的是

$$
(\dd z\wedge\dd x)(v,w)=v^3w^1-v^1w^3=-10\,w^3 .
$$

朝南的坡${w^3=h}$，朝北的坡${w^3=-h}$。所以$\Phi$对朝南的坡报${-0.05h-0.4}$，对朝北的坡报${0.05h-0.4}$。每秒接的雨，单位是升：

| | 朝南的坡 | 朝北的坡 | 合计 |
| --- | --- | --- | --- |
| 缓的房子 | $0.55$ | $0.25$ | $0.80$ |
| 陡的房子 | $0.775$ | $0.025$ | $0.80$ |

迎风的一面多接，背风的一面少接，坡越陡差得越多。陡房子背风的一面几乎淋不到雨。

合起来却还是$0.80$升，和没有风时一样。风把雨从一面挪到了另一面，整座屋顶没有多接。

要是${h>8}$，朝北的坡报的数变成正的。这时雨是从屋面的下侧往上侧穿，实际上这一面被屋脊挡住，淋不到。所以报的数还要看正负号，不能只看大小。

### 例 2　给地球内部分格

地震波走得有快有慢，由此可以推算地球内部的结构。一种办法是把地下切成许多格，每格求一个波速。每格上下厚$100$千米，南北跨$2^\circ$，东西跨$2^\circ$。

有人要求这些格合起来按体积算的平均波速，把各格的数加起来除以格数。这样行不行？

把地球当作球。用到球心的距离$r$、经度$\varphi$、纬度$\lambda$作坐标，角度用弧度。用这组坐标写出体积的式子，再比较两格。

一格在赤道上，中心${r=6321}$千米，贴着地面。一格在北纬$60^\circ$，中心${r=3530}$千米，离地核不远。

**为什么想到这么做**：体积是${\dd x\wedge\dd y\wedge\dd z}$报的数。把直角坐标用$r$、$\varphi$、$\lambda$写出来，代进去乘开就行。一格很小，近似是平行六面体，三条棱沿三个坐标方向。

**推导**：取$z$轴沿地轴。令${\rho=r\cos\lambda}$，它是到地轴的距离。那么${x=\rho\cos\varphi}$，${y=\rho\sin\varphi}$，${z=r\sin\lambda}$。

由讲解里的极坐标，${\dd x\wedge\dd y=\rho\,\dd\rho\wedge\dd\varphi}$。$\rho$和$z$又是$(r,\lambda)$的函数，再乘一次：

$$
\begin{aligned}
\dd\rho\wedge\dd z&=(\cos\lambda\,\dd r-r\sin\lambda\,\dd\lambda)\wedge(\sin\lambda\,\dd r+r\cos\lambda\,\dd\lambda)\\
&=r\cos^2\lambda\,\dd r\wedge\dd\lambda-r\sin^2\lambda\,\dd\lambda\wedge\dd r\\
&=r\,\dd r\wedge\dd\lambda .
\end{aligned}
$$

拼起来，途中$\dd\varphi$和相邻的:term[1 形式]{id="math.differential-geometry.one-form"}对调了两次：

$$
\begin{aligned}
\dd x\wedge\dd y\wedge\dd z&=\rho\,\dd\rho\wedge\dd\varphi\wedge\dd z=-\rho\,\dd\rho\wedge\dd z\wedge\dd\varphi\\
&=-\rho\,r\,\dd r\wedge\dd\lambda\wedge\dd\varphi=r^2\cos\lambda\,\dd r\wedge\dd\varphi\wedge\dd\lambda .
\end{aligned}
$$

系数是正的，说明往上、往东、往北这个次序和$x$、$y$、$z$同朝向。要是照$(r,\lambda,\varphi)$的次序写，就多一个负号。

[重积分的换元](lesson:math.vector-calculus.change-of-variables)例 1 用三阶行列式算过球坐标，那里从北极量角，得到$r^2\sin\theta$。这里从赤道量，正弦换成了余弦。分两步乘，没有出现三阶行列式。

把三条棱喂进去，一格的体积约是$r^2\cos\lambda$乘三个坐标的跨度。跨度是$100$千米和两个${2^\circ\approx0.0349}$弧度。

$$
\begin{aligned}
6321^2\cdot1\cdot100\cdot0.0349^2&\approx4.87\times10^6,\\
3530^2\cdot0.5\cdot100\cdot0.0349^2&\approx7.6\times10^5 .
\end{aligned}
$$

单位是立方千米。后一格只有前一格的约$16\%$。

所以直接除以格数不行，深处和靠近两极的小格会占去过多的份量。每格的波速要先乘上$r^2\cos\lambda$，再求和，最后除以这些系数的和。

## 常见误区

- 「$\dd x\wedge\dd y$就是重积分里的$\dd x\,\dd y$。」前一个吃两个:term[切向量]{id="math.differential-geometry.tangent-vector"}，带正负号，次序对调就变号。后一个是取正的面积，$\dd x\,\dd y$和$\dd y\,\dd x$没有分别。
- 「$\dd x\wedge\dd y$报的是平行四边形的面积。」在$\R^3$里它报的是影子的有向面积。一面竖着的墙，两条边是$(1,0,0)$和$(0,0,1)$，面积是$1$。它在地面上的影子压成一条线，所以报的是零。
- 「:term[外积]{id="math.differential-geometry.wedge-product"}就是叉积换个记号。」叉积只在三维，得到向量，要用内积和右手的约定，也不满足结合律。外积在每一维都有，得到的是形式，这些都不用。
