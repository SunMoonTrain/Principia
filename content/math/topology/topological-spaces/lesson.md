---
id: math.topology.topological-spaces
title: |
  拓扑空间
goal: |
  会验证一族子集是否构成拓扑，举出离散拓扑、平凡拓扑和余有限拓扑的例子，并写出其中的闭集。
prerequisites: [math.topology.open-closed-sets]
minutes: 42
summary: |
  拓扑指定哪些子集算开集：含$\varnothing$、$X$，任意并、有限交仍在里面。
status: reviewed
---

## 这一节要回答的问题

平面上量距离，可以照勾股定理算，可以沿横平竖直的街道走，也可以只看差得最多的那个坐标。离原点不到$1$的点，依次组成圆盘、菱形和正方形。可平面上哪些集合是:term[开集]{id="math.topology.open-set"}（open set），三种量法给出的答案完全一样。

讨论「趋近」「连成一片」时，用到的往往只是哪些集合是开集。那么能不能扔掉距离，直接指定哪些子集算开集？随便指定几个行不行？只有两个点的集合上有几种指定的办法，其中有没有什么距离都造不出来的？

## 讲解

### 拓扑的三条

说好了哪些集合算:term[开集]{id="math.topology.open-set"}，没有自然距离的地方也能谈:term[连续]{id="math.topology.continuous-map"}（continuity），见[连续函数的严格定义](lesson:math.analysis.continuity)第 8 题。可开集不能随便指定。:term[度量空间]{id="math.topology.metric-space"}（metric space）的开集有三条性质，见[开集与闭集](lesson:math.topology.open-closed-sets#thm-open-sets)的定理。这三条不提距离也说得出来，就拿它们当规矩。

::anchor{id="def-topology"}
设$X$是集合，$\mathcal T$由$X$的一些子集组成。如果 (1) ${\varnothing\in\mathcal T}$，${X\in\mathcal T}$；(2) $\mathcal T$中任意一族集合$\{U_i\}_{i\in I}$的并$\bigcup_{i\in I}U_i$属于$\mathcal T$；(3) $\mathcal T$中有限个集合$U_1,\dots,U_n$的交${U_1\cap\dots\cap U_n}$属于$\mathcal T$，就说$\mathcal T$是$X$上的一个:term[拓扑]{id="math.topology.topology"}（topology），$X$连同$\mathcal T$叫作:term[拓扑空间]{id="math.topology.topological-space"}（topological space），记作$(X,\mathcal T)$；$\mathcal T$中的集合叫作$X$的开集。

读法：$\mathcal T$是一份名单，上了名单的子集才叫开集。空集和整个$X$一定在名单上。名单上的集合，不论多少个并起来，还在名单上。有限个交起来，也还在名单上。

为什么这样定义：度量空间的开集，每一点周围都留有余地。这样的集合不论多少个并起来，每一点还是有余地，这就是 (2)。有限个交起来也一样，这就是 (3)。

交为什么只许有限个，道理见[集族的并与交](lesson:math.logic-sets.indexed-families)第 8 题（3）：有限个正数里有最小的，无穷多个就不一定有。

验证 (3) 只要看两个集合，多几个就两个两个地交。$\mathcal T$只含有限个集合时，(2) 也只要看两个。反例：在$\{a,b,c\}$上，$\{\varnothing,\{a\},\{c\},\{a,b,c\}\}$不是拓扑，缺了${\{a\}\cup\{c\}}$。

「拓扑」有两个意思：一是这门学科，一是某个集合上的$\mathcal T$。只说「拓扑空间$X$」时，$\mathcal T$由上下文定。

### 来自度量的拓扑

:term[度量空间]{id="math.topology.metric-space"}的:term[开集]{id="math.topology.open-set"}本来就满足这三条。

::anchor{id="def-metric-topology"}
设$(X,d)$是度量空间。它的开集全体组成$X$上的一个:term[拓扑]{id="math.topology.topology"}，叫作$d$的:term[度量拓扑]{id="math.topology.metric-topology"}（metric topology），也说这个拓扑来自$d$；$\R^n$取:term[欧几里得度量]{id="math.topology.euclidean-metric"}（Euclidean metric）时，它叫作$\R^n$的:term[标准拓扑]{id="math.topology.standard-topology"}（standard topology，也叫通常拓扑）。

读法：先量距离，再由距离定出哪些集合是开集，得到的名单就是度量拓扑。为什么起名：三条在度量空间里都成立，所以度量空间都是:term[拓扑空间]{id="math.topology.topological-space"}，开集的意思没有变。以后说拓扑空间$\R^n$，不加说明就取标准拓扑。

边界情况：不同的:term[度量]{id="math.topology.metric"}（metric）可以给出同一个拓扑。开头的三种量法，依次就是平面上的$d_2$、$d_1$和$d_\infty$。在$\R^n$上，由[度量空间](lesson:math.topology.metric-spaces#thm-metric-compare)，

$$
d_\infty\le d_2\le d_1\le n\,d_\infty .
$$

从三种里任取两种，记作$d$和$d'$，由这串不等式总有${d\le n\,d'}$。所以两点之间${d'<\frac rn}$时，一定有${d<r}$。这就是说，$d$的:term[开球]{id="math.topology.open-ball"}（open ball）里，总含着$d'$的一个中心相同的开球。

于是$d$的开集都是$d'$的开集。两种对调也一样，所以三种量法的开集是同一些。

### 离散、平凡与余有限

:term[开集]{id="math.topology.open-set"}最多和最少的两种:term[拓扑]{id="math.topology.topology"}，最容易验证。

::anchor{id="def-discrete-topology"}
设$X$是集合。$X$的幂集（power set）$\Pow(X)$是$X$上的拓扑，叫作:term[离散拓扑]{id="math.topology.discrete-topology"}（discrete topology）。

读法：每个子集都算开集，不能再多了。为什么起名：每个$\{x\}$都是开集，各点互不牵连，像$\Z$里的整数。

边界情况：它是:term[离散度量]{id="math.topology.discrete-metric"}（discrete metric）的:term[度量拓扑]{id="math.topology.metric-topology"}，见[开集与闭集](lesson:math.topology.open-closed-sets#thm-point-closed)。$\Z$配上$|x-y|$，得到的也是它。这时${B(n,\frac12)=\{n\}}$是开集，每个子集又都是这种集合的并。

::anchor{id="def-trivial-topology"}
设$X$是集合。$\{\varnothing,X\}$是$X$上的拓扑，叫作:term[平凡拓扑]{id="math.topology.trivial-topology"}（trivial topology，也叫密着拓扑，indiscrete topology）。

读法：除了非有不可的两个，别的子集都不算开集。为什么起名：(1) 要的两个集合已经够了，再少就不是拓扑。

$X$至少有两点时，它不来自任何:term[度量]{id="math.topology.metric"}。取${x\ne y}$，任给度量$d$，看:term[开球]{id="math.topology.open-ball"}$B(x,d(x,y))$。它是$d$的开集，含$x$、不含$y$，所以既不是空集，也不是整个空间。边界情况：$X$只有一点时，平凡拓扑就是离散拓扑。

::anchor{id="def-cofinite-topology"}
设$X$是集合。$\varnothing$和所有使${X\setminus U}$是有限集（finite set）的子集$U$，合在一起叫作$X$上的:term[余有限拓扑]{id="math.topology.cofinite-topology"}（cofinite topology，也叫有限补拓扑）。

读法：非空的子集，只缺有限个点时是开集，缺无穷多个点时不是。

::anchor{id="thm-cofinite-topology"}
**定理**　集合$X$上的余有限拓扑是$X$上的拓扑。

:::proof
**证明**：(1) 空集由规定就在里面。${X\setminus X=\varnothing}$有限，所以$X$也在里面。

(2) 设$\{U_i\}_{i\in I}$是里面的一族集合。它们全是空集时（$I$是空集也算），并是空集。有一个${U_{i_0}\ne\varnothing}$时，

$$
X\setminus\bigcup_{i\in I}U_i\subseteq X\setminus U_{i_0} .
$$

右边有限，有限集的子集也有限，所以并在里面。

(3) 只看两个集合$U$和$V$。有一个是空集时，交是空集。都不空时，由德摩根律（De Morgan's laws），

$$
X\setminus(U\cap V)=(X\setminus U)\cup(X\setminus V) .
$$

右边是两个有限集的并，元素个数不超过两者之和，也有限。所以交在里面。
:::

为什么考虑它：只看缺了几个点，用不着距离，也用不着次序。所以任何集合都能这样配上拓扑。$X$有限时，每个子集都只缺有限个点，它就是离散拓扑。

边界情况：$X$无限时，它不来自任何度量。先看它的两个非空开集$U$和$V$。两者缺的点合起来只有有限个，盖不住$X$，所以总有一点两者都不缺。这一点就是$U$和$V$的公共点。

来自度量的拓扑却不是这样。任给度量$d$，取${x\ne y}$，令${r=\frac{d(x,y)}2}$。由:term[三角不等式]{id="math.topology.triangle-inequality"}（triangle inequality），$B(x,r)$和$B(y,r)$没有公共点，它们都是$d$的非空开集。

### 闭集

::anchor{id="def-closed-set"}
设$X$是:term[拓扑空间]{id="math.topology.topological-space"}，${F\subseteq X}$。如果${X\setminus F}$是:term[开集]{id="math.topology.open-set"}，就说$F$是$X$的:term[闭集]{id="math.topology.closed-set"}（closed set）。

读法：外面那一部分是开集，它就是闭集。为什么这样定义：和:term[度量空间]{id="math.topology.metric-space"}里一字不差。所以度量空间的闭集，就是它的:term[度量拓扑]{id="math.topology.metric-topology"}的闭集。

::anchor{id="thm-closed-sets"}
**定理**　在拓扑空间$X$里：(1) $\varnothing$和$X$是闭集；(2) 有限个闭集的并是闭集；(3) 任意一族闭集$\{F_i\}_{i\in I}$（$I$不是空集）的交$\bigcap_{i\in I}F_i$是闭集。

:::proof
**证明**：和[开集与闭集](lesson:math.topology.open-closed-sets#thm-closed-sets)里一样。空集和$X$互为补集（complement），两个都是开集，所以 (1) 成立。

由德摩根律，并的补集是补集的交。有限个开集的交是开集，所以 (2) 成立。交的补集是补集的并，任意一族开集的并是开集，所以 (3) 成立。
:::

读法：和开集正好对调。闭集的交不限个数，并只许有限个。

三个例子里的闭集：

- :term[离散拓扑]{id="math.topology.discrete-topology"}里，每个子集既是开集，又是闭集。
- :term[平凡拓扑]{id="math.topology.trivial-topology"}里，只有空集和整个空间。
- :term[余有限拓扑]{id="math.topology.cofinite-topology"}里，是整个空间和全体有限子集。

边界情况：$\{x\}$在度量空间里总是闭集（见[开集与闭集](lesson:math.topology.open-closed-sets#thm-point-closed)）。在至少有两点的平凡拓扑里，它却不是。

## 几何图像

![四幅小图，每幅都是排成一行的三个圆点 a、b、c，用圈圈出一族子集，空集和整个三点集不画圈，上方写着每一族都还含有空集和 {a, b, c}。第一幅圈出 {a} 和 {a, b}，写着是拓扑；第二幅圈出 {a}、{b}、{a, b}，写着是拓扑；第三幅圈出 {a} 和 {c}，写着不是，并 {a, c} 不在里面；第四幅圈出 {a, b} 和 {b, c}，两圈交叠在 b 处，写着不是，交 {b} 不在里面](three-points.svg)

三点集$\{a,b,c\}$上的四族子集，每一族都还含有空集和三点集自己。前两族是:term[拓扑]{id="math.topology.topology"}。第三族差在并，第四族差在交。点摆在哪里不要紧，这里没有距离，只看圈了哪些集合。

## 例题

### 例 1　射线组成的拓扑

$\mathcal T$由空集、$\R$自己和所有向右的射线$(a,+\infty)$组成，端点可以是任何实数。证明$\mathcal T$是$\R$上的:term[拓扑]{id="math.topology.topology"}，并且它不来自任何:term[度量]{id="math.topology.metric"}。

**为什么想到这么做**：这些集合一个套一个，有限个的交是其中最小的一个。任意多个的并，要看左端点能伸到哪里，所以端点取下确界（infimum）。两个非空的:term[开集]{id="math.topology.open-set"}总有公共点，所以不来自度量，道理和:term[余有限拓扑]{id="math.topology.cofinite-topology"}一样。

**推导**：(1) 由规定，空集和$\R$都在里面。

(3) 只看两个集合。${(a,+\infty)\cap(b,+\infty)=(\max\{a,b\},+\infty)}$，是端点较大的那一条射线。有空集参加时，交是空集。有$\R$参加时，交是另一个集合。

(2) 有$\R$参加时，并是$\R$。空集不影响并，全是空集时并是空集。剩下只要看射线的并$\bigcup_{i\in I}(a_i,+\infty)$，这里$I$不是空集。分两种情形：

- 端点$a_i$全体没有下界（lower bound）。这时每个实数都比某个$a_i$大，并是$\R$。
- 端点$a_i$全体有下界。令$c$是它们的下确界，它是最大的下界。所以$x$比某个$a_i$大，当且仅当${x>c}$。并是$(c,+\infty)$。

三条都成立，$\mathcal T$是拓扑。

再看度量。两条射线的交还是射线，不是空集，所以$\mathcal T$里任意两个非空的集合都有公共点。讲解里看过，$\R$配上任何度量，都有两个没有公共点的非空开集。所以$\mathcal T$不来自度量。

用白话说，在这个拓扑里，含$0$的开集一定也含$1$。换成任何一种度量，总有一个开集含$0$、不含$1$。

### 例 2　两点集上的拓扑

${X=\{a,b\}}$有两个不同的点。它上面有几个:term[拓扑]{id="math.topology.topology"}？哪些来自:term[度量]{id="math.topology.metric"}？

**为什么想到这么做**：空集和$X$一定在里面，只要看$\{a\}$和$\{b\}$要不要。

**推导**：$\{a\}$和$\{b\}$各可要可不要，一共四种取法。任取两个成员，它们的并、交都还在里面，所以四种都是拓扑：

- :term[平凡拓扑]{id="math.topology.trivial-topology"}$\{\varnothing,X\}$
- $\{\varnothing,\{a\},X\}$
- $\{\varnothing,\{b\},X\}$
- :term[离散拓扑]{id="math.topology.discrete-topology"}$\{\varnothing,\{a\},\{b\},X\}$

任给$X$上的度量$d$。${B(a,d(a,b))=\{a\}}$和${B(b,d(a,b))=\{b\}}$都是$d$的:term[开集]{id="math.topology.open-set"}。所以来自度量的只有离散拓扑。

开头的问题有了答案。两个点的集合上有四种指定的办法，其中三种是什么距离都造不出来的。

## 常见误区

- 「:term[开集]{id="math.topology.open-set"}就是每一点都有一个:term[开球]{id="math.topology.open-ball"}在里面的集合。」这是:term[度量空间]{id="math.topology.metric-space"}里的说法。一般的:term[拓扑空间]{id="math.topology.topological-space"}没有距离，也就没有开球，开集就是指定的那些集合。
- 「每个:term[拓扑]{id="math.topology.topology"}都来自某个:term[度量]{id="math.topology.metric"}。」不对：两点集上的四个拓扑里，只有:term[离散拓扑]{id="math.topology.discrete-topology"}来自度量。
- 「集合$X$给定了，它的拓扑就定了。」不对：$\R$上就有:term[标准拓扑]{id="math.topology.standard-topology"}、离散拓扑、:term[平凡拓扑]{id="math.topology.trivial-topology"}、:term[余有限拓扑]{id="math.topology.cofinite-topology"}和例 1 的拓扑。说开集之前，要先说是哪一个拓扑。
