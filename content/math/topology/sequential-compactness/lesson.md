---
id: math.topology.sequential-compactness
title: |
  列紧性
goal: |
  会证明勒贝格数引理，并用它证明在度量空间中紧致等价于每个点列都有收敛的子列。
prerequisites: [math.topology.heine-borel]
minutes: 52
summary: |
  度量空间里紧致等价于列紧；列紧空间的每个开覆盖都有勒贝格数。
status: reviewed
---

## 这一节要回答的问题

一条公路被几座基站的信号盖住，每座基站管的范围理想化成公路上的:term[开集]{id="math.topology.open-set"}（open set）。管得着的地方，往两边稍挪一点也还管得着。是不是总有一个长度$\delta$，使公路上任何一段长不到$2\delta$的路，都整个落在某一座基站的范围里？公路没有尽头时，答案还一样吗？

数学分析的致密性定理（Bolzano-Weierstrass theorem）讲的是从点列（sequence）里挑子列（subsequence）。:term[紧致]{id="math.topology.compact"}（compact）讲的是:term[开覆盖]{id="math.topology.open-cover"}（open cover）。答案就在这两件事的关系里。

## 讲解

### 列紧

$[a,b]$里的数列有界，由致密性定理，它有:term[收敛]{id="math.topology.convergent-sequence"}（convergent）的子列。子列的项都在$[a,b]$里，而$[a,b]$是:term[闭集]{id="math.topology.closed-set"}（closed set）。闭集关得住:term[极限]{id="math.topology.sequence-limit"}（limit），所以子列的极限也在$[a,b]$里（见[度量空间中的收敛](lesson:math.topology.metric-convergence#thm-closed-sequences)）。

$(0,1]$就不同。点列$\frac1n$在$\R$里收敛于$0$，它的子列也都收敛于这一点，可这一点不在空间里。在$(0,1]$里收敛于一点的点列，在$\R$里也收敛于这一点，而极限只有一个。所以这些子列在$(0,1]$里一个也不收敛。

点列$\{x_n\}$的子列照数列的说法取：取正整数${n_1<n_2<\cdots}$，按顺序取出$x_{n_1},x_{n_2},\dots$。

::anchor{id="def-sequentially-compact"}
设$(X,d)$是:term[度量空间]{id="math.topology.metric-space"}（metric space）。如果$X$里的每个点列都有收敛于$X$中某一点的子列，就说$X$是:term[列紧]{id="math.topology.sequentially-compact"}的（sequentially compact）。$X$的子集$A$作为:term[子空间]{id="math.topology.subspace"}（subspace）列紧时，也说$A$列紧。

读法：在$X$里随便怎样取一列点，总能从中挑出一串，越来越挤向$X$里的某一点。

为什么这样定义：数学分析里很多「存在最好的那一个」的结论，都先挑出一个收敛的子列，再看它的极限。[子列与致密性定理](lesson:math.analysis.subsequences)第 7 题的提示也这样说，闭区间上连续函数取到最大值，就是这样证的。极限还得落在$X$里，否则挑出的子列帮不上忙，$(0,1]$缺的正是这一点。

边界情况：$\varnothing$里没有点列，它列紧。有限集也列紧：点列只取有限个值，总有一个值被取了无穷多次。这些项组成一个常值的子列。反例：$\R$不列紧，点列$\{n\}$的子列都无界，一个也不收敛（见[子列与致密性定理](lesson:math.analysis.subsequences)）。

### 紧致推出列紧

致密性定理的证明一次次二分，留下装着无穷多项的那一半。一般的空间没法二分，可:term[紧致]{id="math.topology.compact"}能把「每一点附近」收成有限个。

::anchor{id="thm-compact-sequential"}
**定理**　紧致的:term[度量空间]{id="math.topology.metric-space"}是:term[列紧]{id="math.topology.sequentially-compact"}的。

:::proof
**证明**：先证一件事。说:term[开球]{id="math.topology.open-ball"}（open ball）$B(x,r)$装着点列的无穷多项，是指有无穷多个下标$n$使${x_n\in B(x,r)}$。要证：$x$是$\{x_n\}$某个子列的:term[极限]{id="math.topology.sequence-limit"}，当且仅当$x$的每个开球都装着无穷多项。

设子列${x_{n_k}\to x}$。由[开球的刻画](lesson:math.topology.metric-convergence#thm-limit-balls)，每个$B(x,r)$都装得下这个子列从某一项起的全部项。这些项的下标$n_k$各不相同，有无穷多个。

反过来，设每个$B(x,r)$都装着无穷多项。取$n_1$为使${x_n\in B(x,1)}$的最小的$n$。取好$n_{k-1}$以后，$B(x,\frac1k)$仍装着无穷多项，其中有下标比它大的。取这些下标里最小的作$n_k$。

这样${n_1<n_2<\cdots}$，${d(x_{n_k},x)<\frac1k}$，所以${x_{n_k}\to x}$。每一步都取最小的下标，不用挑选。

现在设$X$紧致，$\{x_n\}$是它里面的点列，假如这个点列没有:term[收敛]{id="math.topology.convergent-sequence"}于$X$中一点的子列。由刚证的这件事，$X$的每一点都是某个只装着有限多项的开球的中心。把只装着有限多项的开球全部取来，它们是:term[开集]{id="math.topology.open-set"}（见[开集与闭集](lesson:math.topology.open-closed-sets#thm-ball-open)），盖住$X$。

$X$紧致，其中有限个就盖住$X$。这有限个开球合起来，也只装着有限多项。可每一项都在$X$里，也就在其中某个开球里，下标却有无穷多个，矛盾。
:::

白话：挑不出收敛的子列，就是点列在每一点附近都只停留有限次。紧致把这些「附近」收成有限个，有限个地方却装不下无穷多次停留。

### 勒贝格数

回到开头的公路。每一点都在某座基站管的:term[开集]{id="math.topology.open-set"}里，所以它周围总有一小段路整个在那座基站的范围里。可这一小段能取多长随点变，越靠近某座基站的边，能取的越短。要问的是，有没有一个对所有点都管用的长度。

::anchor{id="def-lebesgue-number"}
设$(X,d)$是:term[度量空间]{id="math.topology.metric-space"}，$\{U_i\}_{i\in I}$是$X$的:term[开覆盖]{id="math.topology.open-cover"}。如果${\delta>0}$使$X$里每个:term[开球]{id="math.topology.open-ball"}$B(x,\delta)$都含于某个$U_i$，就说$\delta$是这个开覆盖的:term[勒贝格数]{id="math.topology.lebesgue-number"}（Lebesgue number）。

读法：半径为$\delta$的开球不论放到哪里，都整个落进某一个$U_i$。

为什么这样定义：每一点各有一个半径，使开球含于某个$U_i$，这只是开集的意思。勒贝格数要的是同一个$\delta$管所有的点，比$\delta$小的正数也就都管用。开球取在$X$里：$X$是:term[子空间]{id="math.topology.subspace"}时，开球是原空间的开球在$X$里的部分（见[度量空间](lesson:math.topology.metric-spaces#def-open-ball)）。

边界情况：开覆盖里有$X$本身时，每个${\delta>0}$都是勒贝格数，所有的开球都含于$X$。${X=\varnothing}$时也是，没有开球要查。反例：例 2 里没有尽头的公路，有一个开覆盖没有勒贝格数。

::anchor{id="thm-lebesgue-number"}
**:term[勒贝格数引理]{id="math.topology.lebesgue-number-lemma"}（Lebesgue number lemma）**　设$(X,d)$是:term[列紧]{id="math.topology.sequentially-compact"}的度量空间，则$X$的每个开覆盖都有勒贝格数。

:::proof
**证明**：设$\{U_i\}_{i\in I}$是$X$的开覆盖，假如它没有勒贝格数。那么对每个正整数$n$，$\frac1n$都不是勒贝格数。也就是说，有一点$x_n$，使$B(x_n,\frac1n)$不含于任何一个$U_i$。这样的点可能有很多，一个接一个地取，每个$n$取一个。

$X$列紧，$\{x_n\}$有子列${x_{n_k}\to x\in X}$。取含$x$的一个$U_j$。它是开集，有${B(x,\varepsilon)\subseteq U_j}$（${\varepsilon>0}$）。

$k$足够大时，${d(x_{n_k},x)<\frac\varepsilon2}$。又${n_k\ge k}$，$k$足够大时也有${\frac1{n_k}<\frac\varepsilon2}$。取一个两条都成立的$k$，记${m=n_k}$。任取${y\in B(x_m,\frac1m)}$，由:term[三角不等式]{id="math.topology.triangle-inequality"}（triangle inequality），

$$
d(y,x)\le d(y,x_m)+d(x_m,x)<\frac\varepsilon2+\frac\varepsilon2=\varepsilon .
$$

所以${B(x_m,\frac1m)\subseteq B(x,\varepsilon)\subseteq U_j}$，和$x_m$的取法矛盾。
:::

读法：要是没有勒贝格数，盖不住的小开球就能越缩越小。可列紧让它们的中心挤向一点$x$，而$x$周围整整一块都在一个$U_j$里，装得下那些小开球。开头的问题，公路是$[0,L]$这样的闭区间时，它列紧，答案是肯定的。

### 列紧推出紧致

::anchor{id="thm-sequential-compact"}
**定理**　:term[列紧]{id="math.topology.sequentially-compact"}的:term[度量空间]{id="math.topology.metric-space"}是:term[紧致]{id="math.topology.compact"}的。

:::proof
**证明**：设$X$列紧。$X$空时显然紧致，下面设它不空。任取$X$的:term[开覆盖]{id="math.topology.open-cover"}$\{U_i\}_{i\in I}$，由:term[勒贝格数引理]{id="math.topology.lebesgue-number-lemma"}，它有:term[勒贝格数]{id="math.topology.lebesgue-number"}$\delta$。

先证有限个:term[开球]{id="math.topology.open-ball"}$B(x,\delta)$就盖住$X$。假如不是，任取${x_1\in X}$，它的开球$B(x_1,\delta)$盖不住整个空间，就取外面的一点$x_2$。取好前$m$个点以后，以它们为中心、半径$\delta$的开球仍盖不住$X$。再取外面的一点作$x_{m+1}$。

这样一个接一个地取下去，得到点列$\{x_n\}$。后取的点都在前面各点的开球外，所以任意两项都相距至少$\delta$。假如它有子列${x_{n_k}\to x}$，从某一项起都有${d(x_{n_k},x)<\frac\delta2}$，其中两项就相距不到$\delta$，这不可能。所以这个点列没有:term[收敛]{id="math.topology.convergent-sequence"}的子列，和$X$列紧矛盾。

于是有$x_1,\dots,x_m$，使$B(x_1,\delta),\dots,B(x_m,\delta)$盖住$X$。每个$B(x_j,\delta)$都含于某个$U_i$，记作$U_{i_j}$。所以$U_{i_1},\dots,U_{i_m}$盖住$X$，是一个:term[有限子覆盖]{id="math.topology.finite-subcover"}（finite subcover）。
:::

白话：有了勒贝格数，有限个小开球就盖得住，每个小开球各交给一个$U_i$。

两条定理合起来：度量空间紧致，当且仅当它列紧。这正是[紧致性](lesson:math.topology.compactness)一节最后说的那句话。不是度量空间时，两者可以不一致，这里不证。由:term[海涅-博雷尔定理]{id="math.topology.heine-borel-theorem"}（Heine–Borel theorem），$\R^n$的子集列紧，当且仅当它:term[有界]{id="math.topology.bounded-set"}（bounded）并且是:term[闭集]{id="math.topology.closed-set"}。

[子列与致密性定理](lesson:math.analysis.subsequences)第 7 题的提示在平面上一个坐标一个坐标地挑子列。那里只要点列有界，挑出的子列就收敛，:term[极限]{id="math.topology.sequence-limit"}却可能落在点列所在的集合外面。有界闭集把极限关在里面，形状再怪也列紧。

$\R^n$以外就不一定了。[海涅-博雷尔定理](lesson:math.topology.heine-borel)一节开头的闭球（closed ball）有界、是闭集，却不紧致，所以也不列紧。里面的$e_k$两两相距$1$，挑不出收敛的子列。

勒贝格数的一个用处，是把列紧的$[0,1]$切成有限段，每段各交给一个$U_i$。取勒贝格数$\delta$，把$[0,1]$分成长度小于$\delta$的有限段。每一段都在以它的左端为中心、半径$\delta$的开球里，也就整个落在某一个$U_i$里。[覆叠空间与道路提升](lesson:math.topology.covering-spaces)一节会这样一段段地做。

## 几何图像

![一条从 0 到 10 的横线表示公路，下面标着 0、5、6、10 四个刻度。横线上方有两条长带：上面一条是基站甲，从 0 处的实心点画到 6 处的空心圈；下面一条是基站乙，从 5 处的空心圈画到 10 处的实心点。两条带在 5 到 6 之间重叠，横线上这一段涂了淡色，标着重叠段。横线下方画了三个长度都是 1 的小窗口，两端都是空心圈：左边一个以 2 为中心，标着在甲里；右边一个以 8 为中心，标着在乙里；中间那个以 5.5 为中心，从 5 到 6，正好填满重叠段，用强调色画，下面写着再长一点，两座基站都装不下](road.svg)

这是例 1 的公路，:term[勒贝格数]{id="math.topology.lebesgue-number"}取$0.5$时，每个:term[开球]{id="math.topology.open-ball"}$B(x,0.5)$是一个长$1$的窗口。离交界远的窗口只在一座基站里，交界处的窗口落在两座基站重叠的那一段。中间那个窗口两端恰好是$5$和$6$，它不含两端，所以两座基站都装得下它。窗口再长一点，就会同时碰到$5$和$6$，哪一座也装不下。

## 例题

### 例 1　两座基站之间的公路

一段长$10\,\mathrm{km}$的公路看成$[0,10]$，单位是千米。基站甲的信号盖住$[0,6)$，乙盖住$(5,10]$，它们都是:term[子空间]{id="math.topology.subspace"}$[0,10]$的:term[开集]{id="math.topology.open-set"}。求这个:term[开覆盖]{id="math.topology.open-cover"}最大的:term[勒贝格数]{id="math.topology.lebesgue-number"}。

**为什么想到这么做**：:term[开球]{id="math.topology.open-ball"}$B(x,\delta)$是以$x$为中心的一段路，难办的只是两座基站交界的地方。先写出它落在甲里、落在乙里各要什么条件，再看有没有两个条件都不满足的点。

**推导**：在$[0,10]$里，开球$B(x,\delta)$是开区间${(x-\delta,x+\delta)}$留在公路上的部分。靠端点的开球会被截断，比如$B(0,\delta)$在${\delta\le10}$时是$[0,\delta)$。

${x+\delta\le6}$时，这个开球里的点都小于$6$，它含于甲的范围。反过来设${x+\delta>6}$。

${x\le6}$时，点$6$离它不到$\delta$，在这个开球里。${x>6}$时，$x$自己就在里面。两种情形下，开球里都有不在$[0,6)$里的点。所以$B(x,\delta)$含于甲的范围，当且仅当${x+\delta\le6}$。

同理，$B(x,\delta)$含于乙的范围，当且仅当${x-\delta\ge5}$。所以$\delta$是勒贝格数，当且仅当公路上没有满足${6-\delta<x<5+\delta}$的点。

${\delta\le0.5}$时，${6-\delta\ge5+\delta}$，这样的点不存在，$\delta$是勒贝格数。${\delta>0.5}$时，${x=5.5}$满足两个不等式，$\delta$不是勒贝格数。所以最大的勒贝格数是$0.5\,\mathrm{km}$，并且取得到：${B(5.5,0.5)=(5,6)}$不含两端，正好落在两座基站重叠的那一段里。

白话：车在任何一段长不到$1\,\mathrm{km}$的路上，总有一座基站从头到尾都管得着它。最难的是重叠段正中间那一点，往哪边看都只有半公里的余地。

### 例 2　没有尽头的公路

一条从起点往前没有尽头的公路看成$[0,+\infty)$，单位是千米。第$1$座基站盖住$[0,2)$。第$k$座（${k\ge2}$）盖住${(k-1,\ k+\frac1k)}$。相邻两座的重叠段是${(k,\ k+\frac1k)}$，越往远处越短。

证明这个:term[开覆盖]{id="math.topology.open-cover"}没有:term[勒贝格数]{id="math.topology.lebesgue-number"}。

**为什么想到这么做**：例 1 里最难办的是重叠段的正中间。这里重叠段越来越短，随便给一个$\delta$，总能走到一段比$2\delta$还短的重叠段，就在它中间试。

**推导**：先看它是开覆盖。每座基站的范围都是$[0,+\infty)$的:term[开集]{id="math.topology.open-set"}。

${x\ge0}$总落在某个${[k-1,k)}$里（$k$是正整数）。它比${k-1}$大时，在第$k$座的范围里。它等于${k-1}$时，起点$0$在第$1$座里，别的在前一座的范围里。

任给${\delta>0}$，取正整数${k>\frac1{2\delta}}$，令${c=k+\frac1{2k}}$。$c$是重叠段的中点，离两端都只有${\frac1{2k}<\delta}$。所以两端$k$、${k+\frac1k}$都在:term[开球]{id="math.topology.open-ball"}$B(c,\delta)$里。

第$k$座以前的各座，范围都在$k$的左边，不含$k$。第$k$座以后的各座，范围的左端不小于$k$，也不含$k$。所以只有第$k$座的范围含$k$，可它不含${k+\frac1k}$。于是$B(c,\delta)$不含于任何一座基站的范围，$\delta$不是勒贝格数。

白话：每座基站都管着一公里多的路，可交界处的余地越往远处越小。没有一个长度对整条路都够用，开头的第二个问题，答案是不一定有这样的长度。这条路不:term[列紧]{id="math.topology.sequentially-compact"}，点列$\{n\}$没有:term[收敛]{id="math.topology.convergent-sequence"}的子列，:term[勒贝格数引理]{id="math.topology.lebesgue-number-lemma"}管不到它。

## 常见误区

- 「:term[勒贝格数]{id="math.topology.lebesgue-number"}$\delta$是说，每个$U_i$都装得下一个半径为$\delta$的:term[开球]{id="math.topology.open-ball"}。」不对，次序反了：勒贝格数说的是每个半径为$\delta$的开球都装进某个$U_i$。例 2 里每座基站的范围都装得下半径$\frac12$的开球，比如第$k$座装得下${B(k-\frac12,\frac12)}$。那个:term[开覆盖]{id="math.topology.open-cover"}却没有勒贝格数。
- 「$x$是点列某个子列的:term[极限]{id="math.topology.sequence-limit"}，$x$的每个开球就装得下点列从某一项起的全部项。」不对，那说的是点列:term[收敛]{id="math.topology.convergent-sequence"}于$x$。子列的极限只要求每个开球装着无穷多项。$(-1)^n$的偶数项收敛于$1$，可$B(1,1)$里一个奇数项也没有。
