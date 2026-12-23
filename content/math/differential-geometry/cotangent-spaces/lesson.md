---
id: math.differential-geometry.cotangent-spaces
title: |
  余切空间与 1 形式
goal: |
  会写出余切空间的对偶基$\dd x^i$，并把函数的微分看成 1 形式。
prerequisites: [math.differential-geometry.tangent-spaces, math.linear-algebra.dual-space]
minutes: 96
summary: |
  1 形式每点吃一个切向量，分量和切向量反着变，能沿映射拉回。
status: reviewed
---

## 这一节要回答的问题

天气图上，垂直于等压线（isobar）画一支箭，指向气压高的一侧。看图的人把箭头的方向，当作气压升得最快的方向。

有一种常用的地图，经度、纬度每隔$1^\circ$都画成一样长。可是在北纬$60^\circ$附近，$1^\circ$经度在地面上的长度，只有$1^\circ$纬度的一半。所以这张图和地面相比，横向拉宽成了两倍。

等压线跟着图变了形。在拉宽的图上再画一支垂直的箭，搬回地面一看，它和原来那支差了几十度。哪一支对？图上有没有什么东西，拉宽以后还是老样子？

## 讲解

### 一步穿过几条等压线

设每隔$1$百帕画一条等压线。取图上一点$p$，避开高压中心、低压中心这类气压朝哪边都一时不变的地方。只看$p$附近的一块，气压在里面变化得很均匀，等压线近似是一组等距的平行线。

从$p$走一小步，数一数穿过几条线。往高压侧穿算正，往低压侧穿算负，不满一格的按比例算。这个数就是气压变了多少百帕。

步子加倍，条数也加倍。先走一步再走一步，条数相加。所以条数是位移的线性函数（linear functional）。

把图拉宽，线和步子一起变形。这一步穿过的还是那几条线。数条数不用量长度，也不用看什么和什么垂直。

箭却要用到垂直。原来垂直的两条线，拉宽以后一般不再垂直，箭就要重新画。两张图画出两支不同的箭，原因在这里。

「变化得很均匀」「近似」这些话，换成速度就可以去掉。设气压$P$是平面上的光滑函数（smooth function），不随时间变。一条航线经过$p$，速度是:term[切向量]{id="math.differential-geometry.tangent-vector"}（tangent vector）$v$。

沿这条航线，气压此刻的变化率就是$v(P)$，见[切向量与切空间](lesson:math.differential-geometry.tangent-spaces#def-tangent-vector)。那一节里$v$取定，换各种函数。现在反过来，$P$取定，换各种$v$。

:term[切空间]{id="math.differential-geometry.tangent-space"}（tangent space）里的加法和数乘是这样规定的：

$$
(v+w)(P)=v(P)+w(P),\qquad (cv)(P)=c\,v(P).
$$

所以${v\mapsto v(P)}$是$p$处切空间上的线性函数，一点也不近似。

### 余切空间

::anchor{id="def-cotangent-space"}
设$M$是:term[光滑流形]{id="math.differential-geometry.smooth-manifold"}（smooth manifold），$p\in M$。:term[切空间]{id="math.differential-geometry.tangent-space"}$T_pM$的对偶空间（dual space）叫作$M$在$p$处的:term[余切空间]{id="math.differential-geometry.cotangent-space"}（cotangent space），记作$T_p^*M$。它的元素是从$T_pM$到$\R$的线性函数，叫作$p$处的:term[余切向量]{id="math.differential-geometry.cotangent-vector"}（cotangent vector），也叫余向量（covector）。

读法：:term[切向量]{id="math.differential-geometry.tangent-vector"}吃进一个函数，报出一个数。余切向量吃进一个切向量，报出一个数。切向量相加，报的数也相加。

对偶空间见[对偶空间与对偶基](lesson:math.linear-algebra.dual-space#def-dual-space)。它和原来的向量空间（vector space）维数（dimension）相同，所以$T_p^*M$的维数就是$M$的维数。线性代数里，任何向量空间上的线性函数都叫余向量。把这个向量空间取成$T_pM$，就是余切向量。

为什么这样定义：很多量都是「给一个速度，得一个数」，而且对速度是线性的。气压沿航线的变化率是这样。一个力的功率（power）也是这样，速度加倍，功率也加倍。把它们归成一类，就能单独问它们怎样随坐标变。

二维时可以画图。切向量画成从$p$出发的箭。不为零的余切向量画成一组等距的平行线，挨着编号，过$p$的那条是零号。箭的末端落在几号线上，它就报几。

余切向量乘$2$，线的间距就减半，每支箭报的数加倍。

反例：${v\mapsto v^1+1}$对零向量（zero vector）报$1$。线性函数对零向量总报$0$，所以它不是余切向量。

边界情况：对每个切向量都报$0$的那个，是$T_p^*M$的零向量，画不出平行线。另外，每一点各有一个余切空间，不同点的余切向量没有现成的加法。

### 函数的微分

::anchor{id="def-df"}
设$M$是:term[光滑流形]{id="math.differential-geometry.smooth-manifold"}，$p\in M$，$f$是$p$附近的光滑函数。把:term[切向量]{id="math.differential-geometry.tangent-vector"}${v\in T_pM}$送到数$v(f)$的线性函数，叫作$f$在$p$处的:term[微分]{id="math.differential-geometry.differential-of-function"}（differential），记作$\dd f_p$，也就是${\dd f_p(v)=v(f)}$。它是$p$处的:term[余切向量]{id="math.differential-geometry.cotangent-vector"}。

读法：以速度$v$走，$f$此刻变得多快。从上下文看得出是哪一点时，下标$p$省去不写。$f$只要在$p$附近有定义。所以一张:term[坐标卡]{id="math.differential-geometry.chart"}（coordinate chart）里的坐标$x^i$也有微分，就是$\dd x^i$。

这个名字以前用过，在[全微分与切平面](lesson:math.vector-calculus.differentiability#def-total-differential)里。那里的全微分（total differential）是${\dd f=f_x\,\dd x+f_y\,\dd y}$。其中$\dd x$、$\dd y$是两个自变量的改变量，也记作$h$、$k$。

这里的$\dd x$是「第一个坐标」这个函数的微分。照定义，${\dd x(v)=v(x)=v^1}$，所以$\dd x$把$v$的第一个分量取出来。取${v=h\,\pdv{}{x}+k\,\pdv{}{y}}$，那么

$$
\dd f(v)=v(f)=h\,\pdv{f}{x}+k\,\pdv{f}{y}=\pdv{f}{x}\,\dd x(v)+\pdv{f}{y}\,\dd y(v).
$$

两边的数一样，算式也一字不差，换掉的是$\dd x$的身份。它现在是一个函数，不是小增量。用$\dd f(v)$去估计$f$的改变量时，才要求$v$小。

反例：一次近似${v\mapsto f(p)+\dd f_p(v)}$，在${f(p)\ne0}$时不是余切向量。它对零向量报的是$f(p)$，不是$0$。

:term[切映射]{id="math.differential-geometry.differential-of-map"}（differential）的英文是同一个词，记号也一样。把$f$看成到$\R$的映射，$\R$的坐标记作$y$。由[切映射的定义](lesson:math.differential-geometry.tangent-spaces#def-differential)，它把$v$送到${v(f)\,\pdv{}{y}}$。把${c\,\pdv{}{y}}$和数$c$看成一样，两个$\dd f_p$就是同一个东西。

边界情况：常数函数的微分处处是零。反过来，设$\dd f$处处是零，并且$M$的任意两点都能用有限段首尾相接的光滑曲线（smooth curve）连起来。沿每一段走，$f$的变化率都是$0$，所以$f$是常数。平面区域上的情形，见[方向导数与梯度](lesson:math.vector-calculus.gradient)第 6 题。

只在一点有${\dd f_p=0}$，就说明不了这么多。${f(x)=x^2}$在$0$处就是这样。

### 坐标基的对偶基

::anchor{id="thm-dual-basis"}
**定理（对偶基，dual basis）**　设$M$是$n$维:term[光滑流形]{id="math.differential-geometry.smooth-manifold"}，$x^1,\dots,x^n$是含$p$的:term[坐标卡]{id="math.differential-geometry.chart"}的坐标，$\partial_1,\dots,\partial_n$是它在$p$处的:term[坐标基]{id="math.differential-geometry.coordinate-basis"}（coordinate basis）。则${\dd x^i(\partial_j)=\delta^i_j}$，这里$\delta^i_j$在${i=j}$时是$1$，否则是$0$，所以$\dd x^1,\dots,\dd x^n$是$\partial_1,\dots,\partial_n$的对偶基，也是:term[余切空间]{id="math.differential-geometry.cotangent-space"}$T_p^*M$的一组基（basis）。每个${\omega\in T_p^*M}$都等于${\sum_i\omega_i\,\dd x^i}$，分量是${\omega_i=\omega(\partial_i)}$，并且对${v\in T_pM}$有${\omega(v)=\sum_i\omega_iv^i}$。特别地，$p$附近的光滑函数$f$满足${\dd f_p=\sum_i\pdv{f}{x^i}(p)\,\dd x^i}$。

读法：和:term[切向量]{id="math.differential-geometry.tangent-vector"}一样，:term[余切向量]{id="math.differential-geometry.cotangent-vector"}在一张卡里也是$n$个数。第$i$个数说的是，只让第$i$个坐标每秒增加$1$，它报多少。和$v$配起来，编号相同的相乘，再全部相加。

:::proof
**证明**：$\dd x^i(\partial_j)$照定义是$\partial_j(x^i)$，也就是$\pdv{x^i}{x^j}$。它在${i=j}$时是$1$，否则是$0$。所以$\dd x^1,\dots,\dd x^n$合乎对偶基的定义。

由[对偶基是一组基](lesson:math.linear-algebra.dual-space#thm-dual-basis)，$\omega$写成它们的组合，系数是$\omega$在$\partial_i$上的值。$\dd x^i$取出$v$的第$i$个分量，所以

$$
\omega(v)=\sum_i\omega_i\,\dd x^i(v)=\sum_i\omega_iv^i .
$$

最后取${\omega=\dd f_p}$，它的分量是${\dd f_p(\partial_i)=\partial_i(f)}$，正是$\pdv{f}{x^i}(p)$。
:::

编号的位置有讲究。切向量的分量$v^i$写在上面，余切向量的分量$\omega_i$写在下面。两组基倒过来：$\partial_i$在下，$\dd x^i$在上。每个求和里，相同的编号总是一上一下，写在偏导数（partial derivative）分母里的算在下。

微分比坐标基省心。[切向量与切空间](lesson:math.differential-geometry.tangent-spaces)算过一个例子，只换第二个坐标：${\bar x=x}$，${\bar y=x+y}$。第一个坐标没动，$\pdv{}{\bar x}$和$\pdv{}{x}$却不同。

微分就没有这回事。$\bar x$和$x$是同一个函数，所以${\dd\bar x=\dd x}$。$\partial_i$要看这张卡的全部坐标，$\dd x^i$只看函数$x^i$自己。

这和对偶空间那一节的误区不矛盾。那里说，换掉第二个基向量，对偶基里的第一个一般也会变。

这里第二个基向量没有变，由分量的换法算得${\pdv{}{\bar y}=\pdv{}{y}}$。变了的是第一个，所以跟着变的是对偶基里的第二个，${\dd\bar y=\dd x+\dd y}$。

### 1 形式

气压在每一点都有微分。各点合起来，就是下面的对象。

::anchor{id="def-one-form"}
设$M$是$n$维:term[光滑流形]{id="math.differential-geometry.smooth-manifold"}。给每一点${p\in M}$配一个:term[余切向量]{id="math.differential-geometry.cotangent-vector"}${\omega_p\in T_p^*M}$。如果在$M$的每张:term[坐标卡]{id="math.differential-geometry.chart"}里，$n$个分量${\omega_i(p)=\omega_p(\partial_i)}$都是$p$的光滑函数，就说$\omega$是$M$上的:term[1 形式]{id="math.differential-geometry.one-form"}（one-form）。

读法：在每一点各放一组平行线，疏密和朝向随点光滑地变。在一张卡里，1 形式写成${\omega=\sum_i\omega_i\,\dd x^i}$，$\omega_i$是$n$个光滑函数。名字里的$1$，是说它在每一点吃一个:term[切向量]{id="math.differential-geometry.tangent-vector"}。

为什么要求光滑：以后要对分量求偏导数。反例：$\R$上的${\lvert x\rvert\,\dd x}$。每一点都配了余切向量，可分量$\lvert x\rvert$在$0$处不可导，所以它不是 1 形式。

例子很多。流形上光滑函数$f$的微分$\dd f$是 1 形式，分量是$\pdv{f}{x^i}$。两个 1 形式相加，或者用光滑函数去乘，得到的还是 1 形式。所以平面上的$x\,\dd y$、${y^2\,\dd x+\dd y}$都是。

$M$的开集（open set）自己也是光滑流形，上面也说得上 1 形式。$\dd x^i$就是坐标卡的定义域上的 1 形式。这张卡没盖住整个$M$时，$\dd x^i$在外面没有定义。

光滑不必每张卡都查，查一族盖住$M$的就够。理由要用下面的换法。

### 换坐标，反着变

::anchor{id="thm-covector-change"}
**定理（:term[余切向量]{id="math.differential-geometry.cotangent-vector"}的换法）**　设$M$是$n$维:term[光滑流形]{id="math.differential-geometry.smooth-manifold"}，$x^1,\dots,x^n$和$\bar x^1,\dots,\bar x^n$是含$p$的两张:term[坐标卡]{id="math.differential-geometry.chart"}的坐标，下面的偏导数都在$p$处取值。(1) 两组微分满足${\dd\bar x^a=\sum_i\pdv{\bar x^a}{x^i}\,\dd x^i}$。(2) 若$p$处的余切向量$\omega$在两张卡里的分量是$\omega_i$和$\bar\omega_a$，则${\bar\omega_a=\sum_i\pdv{x^i}{\bar x^a}\,\omega_i}$。(3) 对$p$处的:term[切向量]{id="math.differential-geometry.tangent-vector"}$v$，两张卡算出的${\sum_i\omega_iv^i}$和${\sum_a\bar\omega_a\bar v^a}$相等。

读法：切向量的分量乘$\pdv{\bar x^a}{x^i}$，余切向量的分量乘反方向的$\pdv{x^i}{\bar x^a}$。两个矩阵互为逆，配起来正好抵消。

:::proof
**证明**：(1) 是对偶基的定理用在函数$\bar x^a$上。

再看 (2)。由[分量的换法](lesson:math.differential-geometry.tangent-spaces#thm-tangent-change)的 (1)，${\pdv{}{\bar x^a}=\sum_i\pdv{x^i}{\bar x^a}\pdv{}{x^i}}$。两边交给$\omega$，

$$
\bar\omega_a=\omega\Bigl(\pdv{}{\bar x^a}\Bigr)=\sum_i\pdv{x^i}{\bar x^a}\,\omega\Bigl(\pdv{}{x^i}\Bigr)=\sum_i\pdv{x^i}{\bar x^a}\,\omega_i .
$$

(3) 的两个和都等于$\omega(v)$，这个数里没有坐标。
:::

谁乘哪一个，列成表：

| 乘$\pdv{\bar x^a}{x^i}$，对$i$求和 | 乘$\pdv{x^i}{\bar x^a}$，对$i$求和 |
| --- | --- |
| 切向量的分量$v^i$ | 余切向量的分量$\omega_i$ |
| 对偶基$\dd x^i$ | :term[坐标基]{id="math.differential-geometry.coordinate-basis"}$\partial_i$ |

编号在上的归左边一列，编号在下的归右边一列。

(2) 就是线性代数里的[余向量的坐标跟着基变](lesson:math.linear-algebra.dual-space#thm-dual-change)，在每一点各用一次。那一节第 7 题把米换成厘米，位移的数变成$100$倍，温度变化率的数变成$\frac1{100}$。那里说，函数在一点附近的线性近似（linear approximation），是余向量的来历。它近似的是函数的改变量，不含$f(p)$，正是$\dd f_p$。

现在可以补上前面欠的理由。(2) 里的系数都是光滑函数，$\omega_i$光滑时$\bar\omega_a$也光滑。所以查一族盖住$M$的卡就够。

反过来也对。给含$p$的每张卡各配$n$个数，只要任意两张卡配的数都合乎 (2)，就恰好定出一个余切向量。道理和分量的换法那条定理的 (3) 一样。

反例：把一个切向量的$n$个分量，原样当作余切向量的分量。取${\bar x^i=2x^i}$。切向量的数加倍，照 (2) 却应当减半。只要这$n$个数不全是零，就对不上。

### 梯度要多一样东西

在平面的直角坐标里，[梯度](lesson:math.vector-calculus.gradient#def-gradient)（gradient）的分量是$f_x$、$f_y$，和$\dd f$的分量一模一样。可是梯度是一支箭，是:term[切向量]{id="math.differential-geometry.tangent-vector"}。$\dd f$是:term[余切向量]{id="math.differential-geometry.cotangent-vector"}。数相同，换法相反，拉宽一下坐标就分开了。

梯度指向$f$升得最快的方向，这句话里多用了一样东西。设${\dd f_p\ne0}$。使$\dd f_p(v)$为正的方向占了一半，沿它们走$f$都在升高。

在这样一个方向上，箭画得越长，报的数越大。要说哪个方向最快，得先规定哪些箭算一样长，再在里面比。

:term[光滑流形]{id="math.differential-geometry.smooth-manifold"}的定义里没有长度。所以在这里$\dd f$有定义，梯度还没有。

开头的问题可以答了。两个画图的人，各拿自己图上的长度来量垂直，谁也没有画错。变了的是「垂直」。

要是问在地面上每走一千米，朝哪边气压升得最多，就得用地面的长度。那是图以外另给的数据。

拉宽以后还是老样子的，是气压的微分：一条航线该穿过几条线，还穿过几条。例 1 把两支箭都算出来。

在每一点给出长度和夹角的东西叫度规（metric tensor），以后在[黎曼度量](lesson:math.differential-geometry.riemannian-metrics)里讲。到那时，流形上才有梯度。

### 拉回

海平面的气压画在一张平面图上，是$(x,y)$的函数$P$。一架飞机在图的上空，位置是$(x,y,z)$。它正下方的海平面气压是多少？

先把飞机投到图上，再读图。投影是${F(x,y,z)=(x,y)}$，读出的数是$P(F(x,y,z))$。点从空中到图上，函数却从图上搬到了空中，方向相反。

微分也能这样搬。飞机以速度$v$飞，影子以速度$\dd F_p(v)$走，再把影子的速度交给$\dd P$。

::anchor{id="def-pullback-form"}
设${F:M\to N}$是:term[光滑流形]{id="math.differential-geometry.smooth-manifold"}之间的:term[光滑映射]{id="math.differential-geometry.smooth-map"}（smooth map），$\omega$是$N$上的:term[1 形式]{id="math.differential-geometry.one-form"}。对${p\in M}$和${v\in T_pM}$，令${(F^*\omega)_p(v)=\omega_{F(p)}\bigl(\dd F_p(v)\bigr)}$，其中$\dd F_p$是:term[切映射]{id="math.differential-geometry.differential-of-map"}。这样得到的$M$上的 1 形式$F^*\omega$，叫作$\omega$沿$F$的:term[拉回]{id="math.differential-geometry.pullback"}（pullback）。$N$上的光滑函数$g$沿$F$的拉回，规定为${F^*g=g\circ F}$。

读法：先把:term[切向量]{id="math.differential-geometry.tangent-vector"}送过去，再让$\omega$报数。

$\dd F_p$是线性的，所以$(F^*\omega)_p$是$p$处的:term[余切向量]{id="math.differential-geometry.cotangent-vector"}。它就是对偶空间那一节第 5 题的${g\mapsto g\circ T}$，在每一点各做一次。$F^*\omega$的分量光滑，证明见第 5 题。

::anchor{id="thm-pullback-df"}
**定理（拉回和微分可以交换）**　设${F:M\to N}$是光滑流形之间的光滑映射，$\omega$是$N$上的 1 形式。(1) 对$N$上的光滑函数$g$，有${F^*(\dd g)=\dd(g\circ F)}$。(2) 设$y^1,\dots,y^n$是$N$的一张:term[坐标卡]{id="math.differential-geometry.chart"}的坐标，记${F^a=y^a\circ F}$，在这张卡里${\omega=\sum_a\omega_a\,\dd y^a}$。则在$M$中被$F$送进这张卡的那一部分上，${F^*\omega=\sum_a(\omega_a\circ F)\,\dd F^a}$。

读法：函数先搬过来再求:term[微分]{id="math.differential-geometry.differential-of-function"}，和求了微分再搬过来，结果一样。

:::proof
**证明**：切映射满足${\dd F_p(v)(g)=v(g\circ F)}$。所以

$$
(F^*\dd g)_p(v)=\dd g\bigl(\dd F_p(v)\bigr)=\dd F_p(v)(g)=v(g\circ F)=\dd(g\circ F)_p(v).
$$

这就是 (1)。再看 (2)。照拉回的定义，

$$
(F^*\omega)_p(v)=\sum_a\omega_a(F(p))\,\dd y^a\bigl(\dd F_p(v)\bigr).
$$

$y^a$只在这张卡里有定义。把$N$换成这张卡的定义域，把$M$换成被$F$送进去的那一部分。前者本来就是开集，$F$连续，所以后者也是开集。(1) 照样能用，得到${\dd y^a(\dd F_p(v))=\dd(y^a\circ F)_p(v)=\dd F^a_p(v)}$。
:::

(2) 给出算法：把$\omega$里$N$的坐标都换成$M$的坐标的函数，它们的微分也换成这些函数的微分，再合并。

例如把${\omega=x\,\dd y-y\,\dd x}$沿${F(r,\theta)=(r\cos\theta,\,r\sin\theta)}$拉回：

$$
\begin{aligned}
F^*\omega&=r\cos\theta\,(\sin\theta\,\dd r+r\cos\theta\,\dd\theta)-r\sin\theta\,(\cos\theta\,\dd r-r\sin\theta\,\dd\theta)\\
&=r^2\,\dd\theta .
\end{aligned}
$$

$\dd r$的两项抵消了。沿半径方向走，$\omega$总报$0$。

沿一条光滑曲线$\gamma(t)$拉回，得到${\gamma^*\omega=\omega(\gamma'(t))\,\dd t}$。系数是走到时刻$t$时$\omega$报的数。以后[定向与流形上的积分](lesson:math.differential-geometry.integration-on-manifolds)把它对$t$积分。

为什么是逆着映射走？点、曲线、切向量，都由$F$从$M$送到$N$。函数吃的是点，1 形式吃的是切向量。

要在$M$上用$N$的函数，先把$M$的点送过去，再喂给它。1 形式也一样。这样做，不要求$F$可逆。

顺着走，由$M$上每一点的切向量，给$N$的每一点也配一个，一般就不行。空中每一点都有风，各是一个切向量。图上一点的正上方，各个高度的点都投到它。高处和低处的风不同，影子的速度也不同，图上这一点该配哪一个？

一点处的一支风可以送过去，$\dd F_p$做的就是这件事。整个空中的风，一般送不成图上的风。

空中的 1 形式一般也送不过去。例如$\dd z$报的是高度的变化率。只给图上的一个速度，说不出高度变得多快。

$F$是:term[微分同胚]{id="math.differential-geometry.diffeomorphism"}（diffeomorphism）时，两个方向都走得通，拿$F^{-1}$来用就行。

边界情况：$F$是常值映射（constant map）时，每个速度都送到零向量，所以$F^*\omega$处处是零。拉回会丢掉信息，$\omega$不为零，$F^*\omega$也可以是零。

### 一个 1 形式是不是某个函数的微分

每个光滑函数$f$的:term[微分]{id="math.differential-geometry.differential-of-function"}$\dd f$是一个 1 形式。反过来，给一个 1 形式$\omega$，有没有光滑函数$f$使${\omega=\dd f}$？先找一个必要条件。

::anchor{id="thm-exact-necessary"}
**定理（必要条件）**　设$U$是:term[光滑流形]{id="math.differential-geometry.smooth-manifold"}$M$的一张:term[坐标卡]{id="math.differential-geometry.chart"}的定义域，${\omega=\sum_i\omega_i\,\dd x^i}$是$U$上的:term[1 形式]{id="math.differential-geometry.one-form"}。若$U$上有光滑函数$f$，使${\omega=\dd f}$，则对任意的$i$、$j$，在$U$的每一点都有${\pdv{\omega_j}{x^i}=\pdv{\omega_i}{x^j}}$。

读法：$\dd f$的$n$个分量，出自同一个函数，不能随便凑。

:::proof
**证明**：由对偶基的定理，$\omega_i$就是$\pdv{f}{x^i}$。所以要证的是，$f$先对$x^j$、再对$x^i$求偏导数，和倒过来求，结果相同。$f$光滑，二阶偏导数（second-order partial derivative）都连续。让别的坐标不动，[施瓦茨定理](lesson:math.vector-calculus.partial-derivatives#thm-schwarz)（Schwarz's theorem）的条件满足，次序可以换。
:::

它常常反着用。只要在一点$p$处有一个等式不成立，含$p$的开集不论多小，上面都没有这样的$f$。把卡缩小到那个开集里，再用一次定理就看得出来。选哪张卡来查都行，在一张卡里查出不等就够了。

例如平面上的${\omega=x\,\dd y}$，两个分量是$0$和$x$。${\pdv{x}{x}=1}$，${\pdv{0}{y}=0}$，处处不等。所以$x\,\dd y$不是任何函数的微分。

边界情况：一维时只有${i=j}$，等式自动成立，什么也查不出。

等式处处成立时，是不是一定有这样的$f$？这条定理没有说，以后在[外微分](lesson:math.differential-geometry.exterior-derivative)里讲。

## 几何图像

![两幅并排的图，画的是同一片气压，上为北，右为东。左图是正方形，按地面的比例画。八条等压线是往右下方倾斜的平行线，比较陡，线旁依次标着 1 到 8，加 1000 就是百帕数。点 p 在 2 和 3 两条线之间。一支强调色的粗箭头从 p 出发，往右 200 千米、往下 100 千米，标着 v，穿过 3、4、5 三条线。一支细的实线箭头从 p 出发，指向右上方，和等压线垂直。右图是横向拉宽成两倍的长方形，等压线还是八条，变成倾斜 45 度。粗箭头 v 跟着拉宽，还是穿过 3、4、5 三条线。一支短的细实线箭头指向右上方 45 度，和等压线垂直。一支细的虚线箭头偏向右边，它是左图的细箭头跟着图拉宽的样子，和等压线不垂直。](two-maps.svg)

例 1 的气压，左图按地面的比例画，右图横向拉宽成两倍。粗箭头$v$是同一段位移，在两张图里都穿过三条等压线，这个数由气压的:term[微分]{id="math.differential-geometry.differential-of-function"}定。

细的实线箭头，是各图上垂直于等压线的那一支。右图的虚线箭头，是左图那支跟着图拉宽的样子，它不再垂直。两支细实线箭头搬回地面，方向不同。

## 例题

### 例 1　拉宽的天气图

取北纬$60^\circ$附近的一小块地方。$x$是往东的距离，$y$是往北的距离，都以百千米为单位。这一小块近似当作平面，气压近似是${P=1000+2x+y}$百帕。数是编的。

经纬度等距的图上，坐标是${\bar x=2x}$，${\bar y=y}$。

(1) 求气压的:term[微分]{id="math.differential-geometry.differential-of-function"}$\dd P$在两张图里的分量。

(2) 一段位移是往东$200$千米、往南$100$千米。用两张图各算一次，气压变了多少？

(3) 在两张图上，各画一支垂直于等压线、指向高压侧的箭。把它们都换回地面上的方向，差多少度？

**为什么想到这么做**：两张图是同一块地方的两张:term[坐标卡]{id="math.differential-geometry.chart"}。$\dd P$是:term[余切向量]{id="math.differential-geometry.cotangent-vector"}，位移和箭是:term[切向量]{id="math.differential-geometry.tangent-vector"}，两种东西各照各的规则换。气压是坐标的一次函数，所以变化率乘上走的路程，就是准确的改变量。

**推导**：(1) 由对偶基的定理，${\dd P=2\,\dd x+\dd y}$，分量是$(2,1)$。换到新图用反方向的偏导数。由${x=\frac{\bar x}2}$、${y=\bar y}$，第一个分量减半，第二个不变，都是$1$：

$$
\dd P=\dd\bar x+\dd\bar y .
$$

(2) 在地面的坐标里，${v=2\,\partial_x-\partial_y}$。在拉宽的图里，第一个分量乘$2$，${v=4\,\partial_{\bar x}-\partial_{\bar y}}$。于是

$$
2\cdot2+1\cdot(-1)=3,\qquad 1\cdot4+1\cdot(-1)=3 .
$$

气压升高$3$百帕，两张图算得一样。

(3) 左图的等压线是${2x+y=c}$，沿线的方向是$(1,-2)$。和它垂直、指向高压侧的是$(2,1)$，也就是${2\,\partial_x+\partial_y}$。

右图的等压线是${\bar x+\bar y=c}$。垂直的箭是$(1,1)$，也就是${\partial_{\bar x}+\partial_{\bar y}}$。由${\partial_{\bar x}=\frac12\partial_x}$，它在地面的坐标里是$\bigl(\frac12,1\bigr)$。

从正东往北量，前一支的方向是${\arctan\frac12\approx26.6^\circ}$，后一支是${\arctan2\approx63.4^\circ}$，差约$36.9^\circ$。

两个人做的是同一件事：把$\dd P$在自己图上的两个分量，当成一支箭的两个分量。换图时，$\dd P$的第一个数减半，箭的第一个数却要加倍。所以一换图，两支就不再是同一支。

要在地面上比快慢，就用地面的长度。沿第一支的方向走$100$千米，气压升高${\frac{2\cdot2+1\cdot1}{\sqrt5}\approx2.24}$百帕。沿第二支的方向，升高${\frac{2\cdot\frac12+1\cdot1}{\sqrt{1.25}}\approx1.79}$百帕。左图正是按地面的长度画的，所以在地面上比，它的箭指得对。

### 例 2　气体里存着多少功

气缸里封着$1$摩尔:term[理想气体]{id="physics.thermal-physics.ideal-gas"}（ideal gas），慢慢推动活塞。有没有一个只由气体此刻的状态决定的量，气体每次对外做的功，都等于它的改变量？要是有，它的相反数就可以当作气体里存着的功。

这一例里$p$是压强，不是点。温度记作$T$，体积记作$V$。热学里的两件事当作已知：

- [状态方程](lesson:physics.thermal-physics.ideal-gas-law#def-ideal-gas)（equation of state）是${pV=RT}$。这里$R$是$1$摩尔对应的常数，约$8.314$焦每开。
- 气体经历:term[准静态过程]{id="physics.thermal-physics.quasi-static-process"}（quasi-static process），并且只做体积变化的功。这时体积变化$\dd V$，它对外做的功是[$p\,\dd V$](lesson:physics.thermal-physics.quasi-static-processes#thm-gas-work)。

(1) 用$(T,p)$作坐标，写出 1 形式${\omega=p\,\dd V}$。

(2) 它是不是某个函数的:term[微分]{id="math.differential-geometry.differential-of-function"}？

**为什么想到这么做**：气体的状态由$T$、$p$两个正数定下。全体状态是平面的一个开集，所以是二维:term[光滑流形]{id="math.differential-geometry.smooth-manifold"}。过程是上面的曲线，$\omega$对它的速度报出气体对外做功的功率。

所求的量要是存在，记作$f$，那么$f$沿任何过程的变化率都等于$\omega$报的数。它的两个偏导数就是$\omega$的两个分量。分量光滑，所以$f$也光滑，并且${\omega=\dd f}$。有没有这样的$f$，用必要条件来查。

**推导**：(1) ${V=\frac{RT}p}$是状态的光滑函数，对它求微分：

$$
\dd V=\frac Rp\,\dd T-\frac{RT}{p^2}\,\dd p,\qquad
\omega=p\,\dd V=R\,\dd T-\frac{RT}p\,\dd p .
$$

第一个分量是正的：压强不变时升温，气体膨胀，对外做正功。第二个分量是负的：温度不变时加压，气体被压缩，做负功。

(2) 两个分量是${\omega_T=R}$，${\omega_p=-\frac{RT}p}$。查必要条件：

$$
\pdv{\omega_p}{T}=-\frac Rp,\qquad \pdv{\omega_T}{p}=0 .
$$

两边在每个状态都不等。所以不论在多小的一片状态里，都没有光滑函数$f$使${\omega=\dd f}$。这样的量找不到。

不等的那一项有实在的意思。先升温$10$开，再把压强加大$1\%$。或者次序倒过来，先加压，再升温。

两种走法从同一个状态出发，到达同一个状态。升温那一步，压强不变，气体做的功都是${R\cdot10}$焦。

加压那一步，气体做的功约是${-RT\cdot1\%}$。先升温时，这一步的$T$高了$10$开。所以两种走法差约${8.314\times10\times1\%\approx0.83}$焦，先升温的一种做得少。

始末状态相同，做的功却不同，所以谈不上气体里存着多少功。热学里把它写成$\delta W$，不写$\dd W$，就是这个缘故。[准静态过程与气体的功](lesson:physics.thermal-physics.quasi-static-processes)第 8 题，用:term[循环过程]{id="physics.thermal-physics.cyclic-process"}（cyclic process）得到同样的结论。

对比之下，$\dd V$是函数$V$的微分，「体积是多少」完全说得通。乘上$p$以后，就不再是哪个函数的微分了。

## 常见误区

- 「$\dd x$是一个很小的数。」在这里它是:term[余切向量]{id="math.differential-geometry.cotangent-vector"}，把:term[切向量]{id="math.differential-geometry.tangent-vector"}$v$送到第一个分量。$v$有多大都行。${v=1000\,\partial_x}$时，${\dd x(v)=1000}$。
- 「$\dd f$就是:term[微分]{id="math.differential-geometry.differential-of-function"}写成的梯度。」$\dd f$吃进切向量，报出数，用不着长度。梯度是一支箭，要先有长度才定得下来。
- 「:term[1 形式]{id="math.differential-geometry.one-form"}都是某个函数的微分。」平面上的$x\,\dd y$不是，例 2 的$p\,\dd V$也不是，必要条件都不满足。
