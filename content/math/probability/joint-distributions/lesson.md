---
id: math.probability.joint-distributions
title: |
  联合分布与边缘分布
goal: |
  会由联合分布求边缘分布，并判断两个随机变量是否独立。
prerequisites: [math.probability.continuous-distributions, math.vector-calculus.double-integrals]
minutes: 40
summary: |
  求和、积分得边缘；独立当且仅当联合分布列是边缘分布列之积。
status: reviewed
---

## 这一节要回答的问题

1777 年，法国博物学家布丰（Buffon）在书里讨论过这样一个问题。地板上画着间距为$d$的平行线，把一根长$l$的针（${l\le d}$）随便扔上去，针压到线的概率（probability）是多少？答案里竟然有$\pi$。

针的中点离线多远、针转成什么角度，是两个一起随机的数。只会一个一个地描述随机变量（random variable），怎样算它们一起满足某个条件的概率？

## 讲解

### 联合分布列

随便挑一个人，记$X$为性别，男性记$1$，女性记$0$。$Y$记是否色盲，是记$1$，否记$0$。单看$X$、$Y$各自的:term[分布列]{id="math.probability.probability-mass-function"}（probability mass function），看不出男性更容易色盲，要把两者放在一起看。

::anchor{id="def-joint-distribution"}
设$X$、$Y$是同一个:term[样本空间]{id="math.probability.sample-space"}（sample space）上的随机变量。各个${P\bigl((X,Y)\in D\bigr)}$合在一起，叫作它们的:term[联合分布]{id="math.probability.joint-distribution"}（joint distribution），$D$取遍使${\{(X,Y)\in D\}}$是事件（event）的平面集合。这里${\{(X,Y)\in D\}}$由使${\bigl(X(\omega),Y(\omega)\bigr)\in D}$的:term[样本点]{id="math.probability.sample-point"}（sample point）$\omega$组成。

为什么这样定义：一个随机变量看它落在哪些实数集合里。两个就看点$(X,Y)$落在哪些平面集合里。边界情况：$X$、$Y$来自两次试验时，先把两次合成一个试验。

::anchor{id="def-joint-pmf"}
设$X$、$Y$都是:term[离散型随机变量]{id="math.probability.discrete-random-variable"}（discrete random variable），不同取值分别是$x_1,x_2,\dots$和$y_1,y_2,\dots$。记$p_{jk}={P(X=x_j,\ Y=y_k)}$，逗号读作「且」。这些取值连同各个$p_{jk}$，叫作$X$、$Y$的:term[联合分布列]{id="math.probability.joint-probability-mass-function"}（joint probability mass function）。

为什么这样定义：各个${\{X=x_j,\ Y=y_k\}}$:term[两两互斥]{id="math.probability.pairwise-exclusive"}（pairwise mutually exclusive），并起来是$\Omega$。有关$(X,Y)$的概率，都由$p_{jk}$加出来。边界情况：${Y=X}$时，只有${x_j=y_k}$的格可以不是$0$。

### 联合概率密度

开头的针，记中点到最近一条线的距离为$X$，针和线的夹角为$\Theta$。两个都在区间里取值，每一对值的概率都是$0$，写不出:term[联合分布列]{id="math.probability.joint-probability-mass-function"}。只好照一维的办法，改用每单位面积上的概率。

::anchor{id="def-joint-density"}
设$X$、$Y$是同一个:term[样本空间]{id="math.probability.sample-space"}上的随机变量，$f(x,y)$不取负值，在每个有界区域上有界。$f$除有限条曲线外连续，这些曲线都是连续函数${y=\varphi(x)}$或${x=\psi(y)}$在区间上的图像，区间可以无界。如果对每个矩形${R=[a,b]\times[c,d]}$都有${P(a<X\le b,\ c<Y\le d)}=\iint_Rf\,\dd A$，就说$f$是$X$、$Y$的:term[联合概率密度]{id="math.probability.joint-density"}（joint probability density），简称联合密度。

为什么这样定义：$(X,Y)$落在$(x,y)$附近一小块里的概率，约是$f(x,y)$乘这一小块的面积。所以$f$是每单位面积上的概率，和一维的:term[概率密度]{id="math.probability.probability-density"}（probability density）同一个道理。只对矩形提要求，是因为矩形上的二重积分最好算。别的区域由它推出来，见下面区域上的公式。

约定里的曲线，读法是：$f$在有限条规矩的曲线以外处处连续。矩形、三角形的边，圆周的上下两半，都是这样的曲线。两条坐标轴的正半轴也是，只是区间无界。$f$不连续时，在间断的曲线处分块，[二重积分](lesson:math.vector-calculus.double-integrals#thm-general-region)里一般区域的那条定理照样能用，这里不证。

边界情况：把$f$在一条线段上的值改成别的非负数，只要仍有界，积分就不变。改后的$f$仍是$X$、$Y$的联合密度。

对由有限条这样的曲线围成的区域$D$，${P\bigl((X,Y)\in D\bigr)}=\iint_Df\,\dd A$。区域伸到无穷远时，用越来越大的矩形去截，再取极限。这两条都不证。

::anchor{id="def-uniform-on-region"}
设$D$是由有限条连续函数的图像围成的有界区域。联合密度在$D$上取$D$的面积的倒数、在别处取$0$时，说$(X,Y)$服从$D$上的均匀分布（uniform distribution）。

这时落在$D$里一块的概率和它的面积成正比。边界情况：$D$的面积小于$1$时，联合密度大于$1$，可见它的值不是概率。

### 边缘分布

::anchor{id="def-marginal"}
$X$的分布${P(X\in S)}={P\bigl((X,Y)\in S\times\R\bigr)}$由:term[联合分布]{id="math.probability.joint-distribution"}定出，这样得到的$X$、$Y$各自的分布叫作:term[边缘分布]{id="math.probability.marginal-distribution"}（marginal distribution）。有:term[联合分布列]{id="math.probability.joint-probability-mass-function"}时，${P(X=x_j)}=\sum_kp_{jk}$，${P(Y=y_k)}=\sum_jp_{jk}$。有:term[联合密度]{id="math.probability.joint-density"}$f$时，$X$是:term[连续型随机变量]{id="math.probability.continuous-random-variable"}（continuous random variable），:term[密度]{id="math.probability.probability-density"}$f_X(x)=\int_{-\infty}^{+\infty}f(x,y)\,\dd y$叫作边缘密度，$f_Y$同样。

:::proof
**证明思路**：${\{X=x_j\}}$由:term[两两互斥]{id="math.probability.pairwise-exclusive"}的${\{X=x_j,\ Y=y_k\}}$（${k=1,2,\dots}$）并成，用:term[可数可加性]{id="math.probability.countable-additivity"}（countable additivity）。有联合密度时，矩形上的概率先对$y$积，得${\int_a^b\int_c^df(x,y)\,\dd y\,\dd x}$。让矩形往上下两头伸到无穷远，左边趋于${P(a<X\le b)}$，里层趋于$f_X(x)$（极限能拿进外层的积分，这里不证）。再令${a\to-\infty}$，就得到${P(X\le b)=\int_{-\infty}^bf_X(x)\,\dd x}$，正是连续型的定义。
:::

为什么叫边缘：把联合分布列写成表，每行的和、每列的和常写在表的右边和下边。那正是表的边缘。例 1 的表就是这样写的。边界情况：反过来，边缘分布定不出联合分布，见常见误区第一条。

### 随机变量的独立性

两个随机变量互不影响，就是关于两者各自的话，当作事件互不影响。

::anchor{id="def-independent-rv"}
设$X$、$Y$是同一个:term[样本空间]{id="math.probability.sample-space"}上的随机变量。如果对任意区间$S$、$T$（可以无界，也可以只含一点），事件${\{X\in S\}}$与${\{Y\in T\}}$都:term[相互独立]{id="math.probability.independent-events"}（independent），就说$X$与$Y$:term[相互独立]{id="math.probability.independent-random-variables"}（independent random variables），简称独立。$n$个随机变量$X_1,\dots,X_n$相互独立，指的是任取$n$个区间$S_1,\dots,S_n$，事件${\{X_1\in S_1\},\dots,\{X_n\in S_n\}}$相互独立。

为什么只要区间：:term[分布函数]{id="math.probability.cumulative-distribution-function"}（cumulative distribution function）、:term[密度]{id="math.probability.probability-density"}都只看区间。[独立地重复](lesson:math.probability.independence#def-independent-repetition)（independent trials）$n$次时，第$k$次的结果定出的$X_k$相互独立，这正是那个定义说的。

$n$个的定义要求任取几个区间都行，和[$n$个事件相互独立](lesson:math.probability.independence#def-mutually-independent)一样，只看两两不够。抛两枚均匀的硬币，$X$、$Y$记两枚各是不是正面，$Z$记两枚是否相同。任意两个都独立，三个合起来却不相互独立：知道了$X$、$Y$，$Z$就定了。事件的版本，那一节讲解里算过。

边界情况：$X$与自己独立吗？取${S=T=(-\infty,x]}$，得${F(x)=F(x)^2}$。所以分布函数的值不是$0$就是$1$。它只在一处跳上去，$X$以概率$1$等于那一处的值。

::anchor{id="thm-independence-criteria"}
**定理**　(1) 设$X$、$Y$是:term[离散型]{id="math.probability.discrete-random-variable"}随机变量，:term[联合分布列]{id="math.probability.joint-probability-mass-function"}是$p_{jk}$，则$X$、$Y$独立当且仅当对所有$j$、$k$都有$p_{jk}={P(X=x_j)}\,{P(Y=y_k)}$。下面 (2)(3) 里$X$、$Y$的密度$f_X$、$f_Y$都除有限个点外连续，在这些点处左右极限存在。(2) 设$X$、$Y$有:term[联合密度]{id="math.probability.joint-density"}$f$，:term[边缘密度]{id="math.probability.marginal-distribution"}是$f_X$、$f_Y$，并且除有限条连续函数的图像外$f(x,y)=f_X(x)f_Y(y)$，那么$X$、$Y$独立。(3) 设$X$、$Y$独立，密度是$f_X$、$f_Y$，则$f_X(x)f_Y(y)$是$X$、$Y$的一个联合密度。

:::proof
**证明思路**：(1) 独立时取${S=\{x_j\}}$、${T=\{y_k\}}$。反过来，${\{X\in S,\ Y\in T\}}$的概率，是取值落在$S\times T$里的那些格的$p_{jk}$之和。每项换成乘积，和就拆成${P(X\in S)}\,{P(Y\in T)}$。

(2)(3) 在矩形${R=[a,b]\times[c,d]}$上，由富比尼定理（Fubini's theorem），

$$
\iint_Rf_X(x)f_Y(y)\,\dd A=\int_a^bf_X(x)\,\dd x\int_c^df_Y(y)\,\dd y=P(a<X\le b)\,P(c<Y\le d).
$$

所以 (2) 里矩形对应的两个事件独立。端点的概率是$0$，无界的区间取极限，任意区间都行。(3) 里这就是联合密度的定义。
:::

白话：(1) 说离散型逐格看，每一格是不是行和乘列和。(2) 说联合密度能拆成两个边缘密度之积，就独立，个别几条线上对不上不碍事。(3) 反过来说，独立时不用另找联合密度，把两个密度乘起来就是。

(2)(3) 要求一维密度合[连续型随机变量与概率密度](lesson:math.probability.continuous-distributions#thm-density)里的约定。这样乘积只在有限条横线、竖线上断开，合联合密度的约定。例如两个密度都在${x\ge0}$时取$e^{-x}$、别处取$0$，各在原点跳一下，乘积只在两条射线上断开。

## 几何图像

![左右两幅图。左图：三条水平的平行线，相邻两条的间距标着 d；地板上散落着六根一样长的针，五根灰色，一根是强调色。强调色的针的中点画了一个圆点，从圆点向上到最近的一条线画一条竖的虚线，旁边标着 X；从圆点向右画一条水平的虚线，它和针之间画一段圆弧，标着 Θ；这根针的上端越过了那条线。右图：横轴是 θ，从 0 到 π/2，竖轴是 x，从 0 到 d/2，画成一个矩形；矩形里有一条从原点升到右边高度 l/2 处的曲线，曲线下方涂成强调色，写着压线，曲线上方写着不压线；涂色区域上部写着 x = (l/2) sin θ，一条短竖线从它指到曲线上；高度 l/2 处有一条水平虚线](buffon.svg)

左图是地板：间距为$d$的平行线和几根长$l$的针。强调色的那根标出了中点到最近一条线的距离$X$、和线的夹角$\Theta$，它压了线。右图的横轴是$\theta$，竖轴是$x$，矩形是例 2 里$(X,\Theta)$服从均匀分布的范围。曲线${x=\frac l2\sin\theta}$下方涂色的一块就是压线，压线的概率是它和矩形的面积之比，图里取${l=0.8d}$。

## 例题

### 例 1　性别与色盲

设男女各半，男性里色盲的占$8\%$，女性里占$0.5\%$（和欧洲人群的大致比例相近）。$X$、$Y$照讲解开头那样记，写出:term[联合分布列]{id="math.probability.joint-probability-mass-function"}和$Y$的:term[边缘分布]{id="math.probability.marginal-distribution"}。$X$、$Y$:term[独立]{id="math.probability.independent-random-variables"}吗？

**为什么想到这么做**：给的是男、女各自的色盲比例，即:term[条件概率]{id="math.probability.conditional-probability"}（conditional probability）。用:term[乘法公式]{id="math.probability.multiplication-rule"}（multiplication rule）乘出每一格，$Y$的边缘分布是列和。

**推导**：${P(X=1,\ Y=1)}={P(X=1)}\,{P(Y=1\mid X=1)}=0.5\times0.08=0.04$，其余三格同样算：

| | 色盲（${Y=1}$） | 不色盲（${Y=0}$） | 行和 |
| --- | --- | --- | --- |
| 男（${X=1}$） | $0.04$ | $0.46$ | $0.5$ |
| 女（${X=0}$） | $0.0025$ | $0.4975$ | $0.5$ |
| 列和 | $0.0425$ | $0.9575$ | $1$ |

随便挑一个人，色盲的概率约是$4\%$。可是${P(X=1)}\,{P(Y=1)}=0.02125$，不等于$0.04$。由定理的 (1)，两者不独立。色盲的人里男性占${\frac{0.04}{0.0425}\approx94\%}$，远不止一半。

### 例 2　布丰投针

$X$、$\Theta$照讲解里那样记，设它们:term[独立]{id="math.probability.independent-random-variables"}。$X$服从$\bigl[0,\frac d2\bigr]$上的:term[均匀分布]{id="math.probability.uniform-distribution"}。$\Theta$服从$\bigl[0,\frac\pi2\bigr]$上的均匀分布。求开头那根针压线的概率。

**为什么想到这么做**：由定理的 (3)，:term[联合密度]{id="math.probability.joint-density"}是两个:term[密度]{id="math.probability.probability-density"}之积，即矩形上的均匀分布。压线是矩形里的一块，概率就是联合密度在这块上的积分。

**推导**：在矩形$\bigl[0,\frac d2\bigr]\times\bigl[0,\frac\pi2\bigr]$上，联合密度是${\frac2d\cdot\frac2\pi=\frac4{\pi d}}$，别处是$0$。针从中点往两边，在垂直于线的方向上各伸出$\frac l2\sin\Theta$，所以压到最近那条线就是${X\le\frac l2\sin\Theta}$。另一边的线离中点至少$\frac d2$，除了概率是$0$的情形，针都够不着。

$$
P\Bigl(X\le\frac l2\sin\Theta\Bigr)=\int_0^{\pi/2}\int_0^{\frac l2\sin\theta}\frac4{\pi d}\,\dd x\,\dd\theta=\frac{2l}{\pi d}\int_0^{\pi/2}\sin\theta\,\dd\theta=\frac{2l}{\pi d}.
$$

${l=d}$时这个概率约是$0.64$：针和线距一样长，将近三分之二的时候压线。$\pi$是从夹角来的：夹角在长$\frac\pi2$的区间上均匀摊开，积分里就带上了它。

反过来，压线的次数占扔的次数的比例，应当接近$\frac{2l}{\pi d}$。扔$n$次、压线$k$次，就能估出${\pi\approx\frac{2ln}{dk}}$。第 7 题看一个这样的历史记录。

## 常见误区

- 「知道了$X$、$Y$各自的分布，就知道了它们的:term[联合分布]{id="math.probability.joint-distribution"}。」不对：例 1 的两个:term[边缘分布]{id="math.probability.marginal-distribution"}不变，要是两者:term[独立]{id="math.probability.independent-random-variables"}，左上角那格是$0.02125$，实际是$0.04$。同样的边缘分布可以配上不同的联合分布。只有知道$X$、$Y$独立时，才能把两个边缘分布乘起来得到联合分布。
- 「随机变量甲与乙独立，乙与丙独立，甲与丙就独立。」不对：掷一红一蓝两颗骰子，甲、丙都取红骰子的点数，乙取蓝骰子的点数。红、蓝骰子的点数独立，所以甲与乙、乙与丙都独立。可甲与丙是同一个随机变量，又不是常数，由「$X$与自己独立吗」那条边界情况不独立。
