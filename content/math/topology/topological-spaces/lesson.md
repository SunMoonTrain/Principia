---
id: math.topology.topological-spaces
title: |
  拓扑空间
goal: |
  会验证一族子集是否构成拓扑，举出离散拓扑、平凡拓扑和余有限拓扑的例子，并写出其中的闭集。
prerequisites: [math.topology.open-closed-sets]
minutes: 27
summary: |
  拓扑指定哪些子集算开集：含$\varnothing$、$X$，任意并、有限交仍在里面。
status: reviewed
---

## 这一节要回答的问题

:term[度量空间]{id="math.topology.metric-space"}（metric space）里先有距离，再有:term[开集]{id="math.topology.open-set"}（open set）。可讨论「趋近」「连成一片」时，真正用到的往往只是哪些集合是开集，距离具体是多少并不要紧。有的集合上没有自然的距离，能不能不谈距离，直接指定哪些子集算开集？指定时要守哪几条规矩，才不会乱？

## 讲解

### 拓扑的三条

[连续函数的严格定义](lesson:math.analysis.continuity)第 8 题说过，「只要事先说好哪些集合算:term[开集]{id="math.topology.open-set"}」，:term[连续]{id="math.topology.continuous-map"}（continuity）就能推广到没有自然距离的地方。规矩照[开集与闭集](lesson:math.topology.open-closed-sets#thm-open-sets)的定理来定：:term[度量空间]{id="math.topology.metric-space"}的开集有三条性质，不提距离也说得出来。

::anchor{id="def-topology"}
设$X$是集合，$\mathcal T$由$X$的一些子集组成。如果 (1) $\varnothing\in\mathcal T$，$X\in\mathcal T$；(2) $\mathcal T$中任意一族集合$\{U_i\}_{i\in I}$的并$\bigcup_{i\in I}U_i$属于$\mathcal T$；(3) $\mathcal T$中有限个集合$U_1,\dots,U_n$的交$U_1\cap\dots\cap U_n$属于$\mathcal T$，就说$\mathcal T$是$X$上的一个:term[拓扑]{id="math.topology.topology"}（topology），$X$连同$\mathcal T$叫作:term[拓扑空间]{id="math.topology.topological-space"}（topological space），记作$(X,\mathcal T)$；$\mathcal T$中的集合叫作$X$的开集。

为什么这样定义：在度量空间里，处处有余地的集合，并起来、有限个交起来都还是这样，(2)、(3) 说的就是这件事。只许有限个交，道理见[集族的并与交](lesson:math.logic-sets.indexed-families)第 8 题（3）：有限个正数里有最小的，无穷多个就不一定。

验证 (3) 只要看两个集合，多几个就两个两个地交；$\mathcal T$只含有限个集合时，(2) 也只要看两个。反例：$\{a,b,c\}$上，$\{\varnothing,\{a\},\{c\},\{a,b,c\}\}$不是拓扑，缺了$\{a\}\cup\{c\}$。

「拓扑」有两个意思：这门学科，和某个集合上的$\mathcal T$。只说「拓扑空间$X$」时，$\mathcal T$由上下文定。

### 来自度量的拓扑

:term[度量空间]{id="math.topology.metric-space"}的:term[开集]{id="math.topology.open-set"}本来就满足这三条。

::anchor{id="def-metric-topology"}
设$(X,d)$是度量空间。它的开集全体组成$X$上的一个:term[拓扑]{id="math.topology.topology"}，叫作$d$的:term[度量拓扑]{id="math.topology.metric-topology"}（metric topology），也说这个拓扑来自$d$；$\R^n$取:term[欧几里得度量]{id="math.topology.euclidean-metric"}（Euclidean metric）时，它叫作$\R^n$的:term[标准拓扑]{id="math.topology.standard-topology"}（standard topology，也叫通常拓扑）。

为什么起名：三条在度量空间里都成立，所以度量空间都是:term[拓扑空间]{id="math.topology.topological-space"}，开集的意思没有变。以后说拓扑空间$\R^n$，不加说明就取标准拓扑。

边界情况：不同的:term[度量]{id="math.topology.metric"}（metric）可以给出同一个拓扑。$\R^n$的$d_1$、$d_2$、$d_\infty$就是：由${d_\infty\le d_2\le d_1\le n\,d_\infty}$（见[度量空间](lesson:math.topology.metric-spaces#thm-metric-compare)），任取两种，前一种的:term[开球]{id="math.topology.open-ball"}（open ball）$B(x,r)$总含着后一种的$B(x,\frac rn)$，所以前一种的开集也是后一种的。

### 离散、平凡与余有限

:term[开集]{id="math.topology.open-set"}最多和最少的两种:term[拓扑]{id="math.topology.topology"}，最容易验证。

::anchor{id="def-discrete-topology"}
设$X$是集合。$X$的幂集（power set）$\Pow(X)$是$X$上的拓扑，叫作:term[离散拓扑]{id="math.topology.discrete-topology"}（discrete topology）。

为什么起名：每个$\{x\}$都是开集，各点互不牵连，像$\Z$里的整数。边界情况：它是:term[离散度量]{id="math.topology.discrete-metric"}（discrete metric）的:term[度量拓扑]{id="math.topology.metric-topology"}，来自:term[度量]{id="math.topology.metric"}；$\Z$配上$|x-y|$，$B(n,\frac12)=\{n\}$，得到的也是它。

::anchor{id="def-trivial-topology"}
设$X$是集合。$\{\varnothing,X\}$是$X$上的拓扑，叫作:term[平凡拓扑]{id="math.topology.trivial-topology"}（trivial topology，也叫密着拓扑，indiscrete topology）。

为什么起名：(1) 要的两个集合已经够了，再少就不是拓扑。$X$至少有两点时，它不来自任何度量：取$x\ne y$，任给度量$d$，:term[开球]{id="math.topology.open-ball"}$B(x,d(x,y))$含$x$、不含$y$，是$d$的开集，却不是$\varnothing$或$X$。边界情况：$X$只有一点时，它就是离散拓扑。

::anchor{id="def-cofinite-topology"}
设$X$是集合。$\varnothing$和所有使$X\setminus U$是有限集（finite set）的子集$U$，合在一起叫作$X$上的:term[余有限拓扑]{id="math.topology.cofinite-topology"}（cofinite topology，也叫有限补拓扑）。

::anchor{id="thm-cofinite-topology"}
**定理**　集合$X$上的余有限拓扑是$X$上的拓扑。

:::proof
**证明**：(1) $X\setminus X=\varnothing$有限。(2) $\{U_i\}_{i\in I}$全是$\varnothing$时（$I$是空集也算），并是$\varnothing$；有一个$U_{i_0}\ne\varnothing$时，$X\setminus\bigcup_{i\in I}U_i\subseteq X\setminus U_{i_0}$，而有限集的子集有限。(3) $U$、$V$有一个是$\varnothing$时，交是$\varnothing$；否则由德摩根律（De Morgan's laws），$X\setminus(U\cap V)=(X\setminus U)\cup(X\setminus V)$，两个有限集的并有限（元素个数不超过两者之和）。
:::

为什么考虑它：只看「缺几个点」，用不着距离，也用不着次序，任何集合都能这样配上拓扑。$X$有限时，它就是离散拓扑。

边界情况：$X$无限时，它不来自任何度量。它的两个非空开集$U$、$V$总有公共点：${(X\setminus U)\cup(X\setminus V)}$有限，盖不住$X$。而任给度量$d$，取$x\ne y$、$r=\frac{d(x,y)}2$，由:term[三角不等式]{id="math.topology.triangle-inequality"}（triangle inequality），$B(x,r)$、$B(y,r)$是$d$的没有公共点的非空开集。

### 闭集

::anchor{id="def-closed-set"}
设$X$是:term[拓扑空间]{id="math.topology.topological-space"}，$F\subseteq X$。如果$X\setminus F$是:term[开集]{id="math.topology.open-set"}，就说$F$是$X$的:term[闭集]{id="math.topology.closed-set"}（closed set）。

为什么这样定义：和:term[度量空间]{id="math.topology.metric-space"}里一字不差，度量空间的闭集就是它的:term[度量拓扑]{id="math.topology.metric-topology"}的闭集。

::anchor{id="thm-closed-sets"}
**定理**　在拓扑空间$X$里：(1) $\varnothing$和$X$是闭集；(2) 有限个闭集的并是闭集；(3) 任意一族闭集$\{F_i\}_{i\in I}$（$I$不是空集）的交$\bigcap_{i\in I}F_i$是闭集。

:::proof
**证明**：和[开集与闭集](lesson:math.topology.open-closed-sets#thm-closed-sets)一样：$\varnothing$、$X$的补集（complement）是$X$、$\varnothing$；由德摩根律，并的补集是补集的交，交的补集是补集的并，再用:term[拓扑]{id="math.topology.topology"}的 (3)、(2)。
:::

三个例子里的闭集：:term[离散拓扑]{id="math.topology.discrete-topology"}里每个子集既开又闭；:term[平凡拓扑]{id="math.topology.trivial-topology"}里只有$\varnothing$和$X$；:term[余有限拓扑]{id="math.topology.cofinite-topology"}里是$X$和全体有限子集。边界情况：$\{x\}$在度量空间里总是闭集（见[开集与闭集](lesson:math.topology.open-closed-sets#thm-point-closed)），在至少有两点的平凡拓扑里却不是。

## 几何图像

![四幅小图，每幅都是排成一行的三个圆点 a、b、c，用圈圈出一族子集，空集和整个三点集不画圈，上方写着每一族都还含有空集和 {a, b, c}。第一幅圈出 {a} 和 {a, b}，写着是拓扑；第二幅圈出 {a}、{b}、{a, b}，写着是拓扑；第三幅圈出 {a} 和 {c}，写着不是，并 {a, c} 不在里面；第四幅圈出 {a, b} 和 {b, c}，两圈交叠在 b 处，写着不是，交 {b} 不在里面](three-points.svg)

三点集$\{a,b,c\}$上的四族子集，每一族都还含有$\varnothing$和三点集自己。前两族是:term[拓扑]{id="math.topology.topology"}；第三族差在并，第四族差在交。点摆在哪里不要紧，这里没有距离，只看圈了哪些集合。

## 例题

### 例 1　射线组成的拓扑

令$\mathcal T$由$\varnothing$、$\R$和所有$(a,+\infty)$（$a\in\R$）组成。证明$\mathcal T$是$\R$上的:term[拓扑]{id="math.topology.topology"}，它不来自任何:term[度量]{id="math.topology.metric"}。

**为什么想到这么做**：这些集合一个套一个，有限个的交是其中最小的一个；任意多个的并，端点取下确界（infimum）。两个非空的:term[开集]{id="math.topology.open-set"}总有公共点，所以不来自度量，和:term[余有限拓扑]{id="math.topology.cofinite-topology"}同理。

**推导**：(1) 显然。(3) $(a,+\infty)\cap(b,+\infty)=(\max\{a,b\},+\infty)$，有$\varnothing$或$\R$参加时也显然。(2) 有$\R$参加时并是$\R$，$\varnothing$不影响并（全是$\varnothing$时并是$\varnothing$），只要看$\bigcup_{i\in I}(a_i,+\infty)$，$I$不空。$a_i$全体没有下界（lower bound）时，每个实数都比某个$a_i$大，并是$\R$；有下界时，令$c=\inf a_i$，它是最大的下界，所以$x$比某个$a_i$大当且仅当$x>c$，并是$(c,+\infty)$。

任意两个非空的开集都有公共点，而$\R$配上任何度量，都有两个没有公共点的非空开集，所以它不来自度量。

### 例 2　两点集上的拓扑

$X=\{a,b\}$上有几个:term[拓扑]{id="math.topology.topology"}？哪些来自:term[度量]{id="math.topology.metric"}？

**为什么想到这么做**：$\varnothing$、$X$一定在里面，只要看$\{a\}$、$\{b\}$要不要。

**推导**：$\{a\}$、$\{b\}$各可要可不要，四种取法都满足三条，所以有四个拓扑：:term[平凡拓扑]{id="math.topology.trivial-topology"}、:term[离散拓扑]{id="math.topology.discrete-topology"}、$\{\varnothing,\{a\},X\}$和$\{\varnothing,\{b\},X\}$。任给度量$d$，$B(a,d(a,b))=\{a\}$、$B(b,d(a,b))=\{b\}$都是$d$的:term[开集]{id="math.topology.open-set"}，所以来自度量的只有离散拓扑。

## 常见误区

- 「:term[开集]{id="math.topology.open-set"}就是每一点都有一个:term[开球]{id="math.topology.open-ball"}在里面的集合。」这是:term[度量空间]{id="math.topology.metric-space"}里的说法。一般的:term[拓扑空间]{id="math.topology.topological-space"}没有距离，也就没有开球，开集就是指定的那些集合。
- 「每个:term[拓扑]{id="math.topology.topology"}都来自某个:term[度量]{id="math.topology.metric"}。」不对：两点集上的四个拓扑里，只有:term[离散拓扑]{id="math.topology.discrete-topology"}来自度量。
- 「集合$X$给定了，它的拓扑就定了。」不对：$\R$上就有:term[标准拓扑]{id="math.topology.standard-topology"}、离散拓扑、:term[平凡拓扑]{id="math.topology.trivial-topology"}、:term[余有限拓扑]{id="math.topology.cofinite-topology"}和例 1 的拓扑，说开集之前要先说是哪一个。
