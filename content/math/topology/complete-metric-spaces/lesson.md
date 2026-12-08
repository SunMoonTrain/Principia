---
id: math.topology.complete-metric-spaces
title: |
  完备度量空间
goal: |
  会判断度量空间是否完备，并知道完备空间的闭子集也完备。
prerequisites: [math.topology.metric-convergence, math.analysis.cauchy-sequences]
minutes: 29
summary: |
  完备就是柯西列都收敛；完备空间里，子空间完备当且仅当闭。
status: reviewed
---

## 这一节要回答的问题

数学分析里，要证一个数列收敛（converge），又不知道极限（limit）是多少，就看靠后的项彼此近不近，这是柯西收敛准则（Cauchy criterion）。平面上的一列点、一列函数，也能这样判断吗？在$\Q$里这个办法会落空：$1,\ 1.4,\ 1.41,\ 1.414,\dots$彼此越来越近，在$\Q$里却没有极限。哪些:term[度量空间]{id="math.topology.metric-space"}（metric space）里不会落空？

## 讲解

### 柯西列

数列的柯西列（Cauchy sequence，见[柯西收敛准则](lesson:math.analysis.cauchy-sequences#def-cauchy-sequence)）只用到项和项的距离$|a_m-a_n|$，换成$d(x_m,x_n)$，就能搬到任何:term[度量空间]{id="math.topology.metric-space"}。

::anchor{id="def-cauchy-sequence"}
设$\{x_n\}$是度量空间$(X,d)$里的点列（sequence）。如果任给$\varepsilon>0$，都存在正整数$N$，使得当$m,n>N$时都有$d(x_m,x_n)<\varepsilon$，就说$\{x_n\}$是$X$的:term[柯西列]{id="math.topology.cauchy-sequence"}（Cauchy sequence）。

为什么这样定义：它不提:term[极限]{id="math.topology.sequence-limit"}，只看点列自己，不知道极限也能检验。边界情况：是不是柯西列，要看用哪个:term[度量]{id="math.topology.metric"}（metric），$\R$里的$\{n\}$不是柯西列，换成例 1 的度量就是。

::anchor{id="thm-convergent-cauchy"}
**定理**　度量空间里，:term[收敛点列]{id="math.topology.convergent-sequence"}（convergent sequence）都是柯西列。

:::proof
**证明**：设$x_n\to x$。任给$\varepsilon>0$，有$N$使$n>N$时$d(x_n,x)<\frac\varepsilon2$。于是$m,n>N$时，由:term[三角不等式]{id="math.topology.triangle-inequality"}（triangle inequality），$d(x_m,x_n)\le d(x_m,x)+d(x,x_n)<\varepsilon$。
:::

### 完备

在$\R$里，:term[柯西列]{id="math.topology.cauchy-sequence"}都:term[收敛]{id="math.topology.convergent-sequence"}；在$\Q$里，开头那一列就不收敛。

::anchor{id="def-complete"}
如果:term[度量空间]{id="math.topology.metric-space"}$X$的每个柯西列都在$X$里收敛，就说$X$是:term[完备度量空间]{id="math.topology.complete-metric-space"}（complete metric space），也说$X$是完备的。

为什么这样定义：「彼此越来越近」的点列该有个归宿，完备说的是归宿都在空间里，没有「洞」。逐步逼近造出的点列，往往只看得出是柯西列，完备保证它有:term[极限]{id="math.topology.sequence-limit"}，见[压缩映射原理](lesson:math.topology.contraction-mapping)。$\R$完备，正是柯西收敛准则里「柯西列都收敛」那一半，也是实数的完备性（completeness of the real numbers）的又一种说法；正交函数系的「:term[完备]{id="math.pde.complete"}」（complete）是另一回事，见[贝塞尔不等式与帕塞瓦尔等式](lesson:math.analysis.parseval)第 7 题。

反例：$\Q$当作$\R$的:term[子空间]{id="math.topology.subspace"}（subspace），开头那一列在$\R$里收敛于$\sqrt2$，是$\R$的柯西列，也就是$\Q$的柯西列。假如它在$\Q$里收敛于$q$，在$\R$里也就收敛于$q$，由极限唯一，$q=\sqrt2$，可$\sqrt2$不是有理数，所以$\Q$不完备。$(0,1)$也不完备，$\frac1{n+1}$是柯西列，在$\R$里的极限$0$不在$(0,1)$里。

边界情况：$\Z$当作$\R$的子空间，和配上:term[离散度量]{id="math.topology.discrete-metric"}（discrete metric）的任何集合，都是完备的：柯西列从某一项起任意两项相距不到$\frac12$，只能是同一个点，点列就收敛于它。$\Z$在$\R$里到处是空隙，却没有洞，[实数的完备性](lesson:math.analysis.completeness)第 7 题说「洞」是「稠密」（dense）和「不完备」同时出现的结果。

::anchor{id="thm-rn-complete"}
**定理**　$\R^n$配上:term[欧几里得度量]{id="math.topology.euclidean-metric"}（Euclidean metric）是完备的。

:::proof
**证明**：设$\{x^{(k)}\}$是$\R^n$的柯西列。对每个$i$，$|x_i^{(k)}-x_i^{(l)}|\le d_2(x^{(k)},x^{(l)})$，所以第$i$个坐标组成的数列是柯西列，由柯西收敛准则，它收敛，记极限为$a_i$。由[按坐标收敛的定理](lesson:math.topology.metric-convergence#thm-coordinatewise)，$x^{(k)}\to a=(a_1,\dots,a_n)$。
:::

### 函数空间

把$S$上的函数看成坐标以$S$编号的点，坐标可以有无穷多个。办法照旧，只是坐标各自收敛以后，还要看合起来:term[收敛]{id="math.topology.convergent-sequence"}不收敛。

::anchor{id="thm-sup-complete"}
**定理**　设$S$是非空集合。$S$上像集（range）有上界（upper bound）也有下界（lower bound）的实函数全体，配上:term[上确界度量]{id="math.topology.sup-metric"}（sup metric），是:term[完备]{id="math.topology.complete-metric-space"}的。

:::proof
**证明**：设$\{f_n\}$是这个空间的:term[柯西列]{id="math.topology.cauchy-sequence"}。对每个$x\in S$，$|f_m(x)-f_n(x)|\le d_\infty(f_m,f_n)$，所以数列$\{f_n(x)\}$是柯西列，由柯西收敛准则，它收敛，记极限为$f(x)$。任给$\varepsilon>0$，有$N$使$m,n>N$时$d_\infty(f_m,f_n)<\varepsilon$；固定$n>N$和$x\in S$，在$|f_m(x)-f_n(x)|<\varepsilon$里令$m\to\infty$，由保不等式性（order limit theorem），$|f(x)-f_n(x)|\le\varepsilon$。

$N$与$x$无关，所以$n>N$时这对每个$x\in S$都成立。于是$|f(x)|\le|f_n(x)|+\varepsilon$，$f$的像集也有上界和下界，$f$在这个空间里；而且$n>N$时$d_\infty(f_n,f)\le\varepsilon$，所以$f_n\to f$。
:::

逐点的极限只给出候选的$f$，柯西列的$N$不随$x$变，才保证$f_n\to f$。这里的收敛就是一致收敛（uniform convergence），这个证明也就是:term[一致收敛的柯西准则]{id="math.analysis.uniform-cauchy-criterion"}（Cauchy criterion for uniform convergence）的证明。

### 完备与闭

::anchor{id="thm-closed-complete"}
**定理**　设$X$是:term[度量空间]{id="math.topology.metric-space"}，$A\subseteq X$当作$X$的:term[子空间]{id="math.topology.subspace"}。(1) 若$X$:term[完备]{id="math.topology.complete-metric-space"}，$A$是$X$的:term[闭集]{id="math.topology.closed-set"}（closed set），则$A$完备；(2) 若$A$完备，则$A$是$X$的闭集。

:::proof
**证明**：(1) 设$\{x_n\}$是$A$的:term[柯西列]{id="math.topology.cauchy-sequence"}。$A$照用$X$的距离，它也是$X$的柯西列；$X$完备，所以它在$X$里:term[收敛]{id="math.topology.convergent-sequence"}于某个$x$。$A$是闭集，由[闭集的点列刻画](lesson:math.topology.metric-convergence#thm-closed-sequences)，$x\in A$，所以$\{x_n\}$在$A$里收敛于$x$。

(2) 设$A$里的点列在$X$里收敛于$x$。由收敛点列都是柯西列的定理，它是$X$的柯西列，也就是$A$的柯西列；$A$完备，它在$A$里收敛于某个$a$，在$X$里也就收敛于$a$。由:term[极限]{id="math.topology.sequence-limit"}[唯一](lesson:math.topology.metric-convergence#thm-limit-unique)，$x=a\in A$，再由闭集的点列刻画，$A$是$X$的闭集。
:::

所以在完备的空间里，子集完备和闭是一回事。$\R$里的$[a,b]$、$[a,+\infty)$，$\R^n$里的$\{y:d_2(x,y)\le r\}$，都是闭集（见[开集与闭集](lesson:math.topology.open-closed-sets)），所以都完备。

$[a,b]$上的连续（continuous）函数全体$C[a,b]$也完备：由:term[有界性定理]{id="math.analysis.boundedness-theorem"}（boundedness theorem），它们都有界，又[一致收敛的极限仍连续](lesson:math.analysis.uniform-limit-theorems#thm-uniform-limit-continuous)，所以$C[a,b]$是$S=[a,b]$时那个函数空间（function space）的闭集。

边界情况：「闭」要看在哪个空间里，$(0,1)$是它自己的闭集，却不完备，所以 (1) 少不了「$X$完备」；「完备」只看自己，用不着外面的空间。

::anchor{id="def-completion"}
设$X$是度量空间。如果$Y$是完备的度量空间，$X$是$Y$的子空间，并且$Y$的每一点都是$X$中某个点列的极限，就说$Y$是$X$的完备化（completion）。

为什么起名：完备化把$X$的洞恰好补上，不多添别的点，$\R$是$\Q$的完备化，$[0,1]$是$(0,1)$的完备化。$X$完备时，由定理的 (2)，$X$是$Y$的闭集，$Y$的点都已在$X$里，完备化只能是$X$自己。每个度量空间都有完备化，这里不证；做法照[柯西收敛准则](lesson:math.analysis.cauchy-sequences)第 8 题，把柯西列按「对应项的距离趋于$0$」分组，每一组（:term[等价类]{id="math.logic-sets.equivalence-class"}，equivalence class，见[等价关系与商集](lesson:math.logic-sets.equivalence-relations)）当作一个点。

## 几何图像

:::anim{component="function-plot"}
range: { x: [0, 3.2], y: [-1.1, 1.1] }
functions:
  - expr: "sum(k, 1, N, sin(2^k*x)/2^k)"
    label: |
      $y=f_N(x)$
  - expr: "sum(k, 1, N, sin(2^k*x)/2^k) + 2^(-N)"
    label: |
      $y=f_N(x)+2^{-N}$
  - expr: "sum(k, 1, N, sin(2^k*x)/2^k) - 2^(-N)"
    label: |
      $y=f_N(x)-2^{-N}$
  - expr: "sum(k, 1, 9, sin(2^k*x)/2^k)"
    label: |
      $y=f_9(x)$
sliders:
  - name: N
    min: 1
    max: 6
    step: 1
    default: 2
    label: |
      $N$
:::

蓝色是例 2 的$f_N(x)=\sum_{k=1}^N\frac{\sin2^kx}{2^k}$，橙、绿两条是$f_N\pm2^{-N}$，夹出一条带子，紫色是$f_9$。$N$从$1$调到$6$，带子一条比一条窄，$f_9$总在带子里；由例 2，$M>N$时$d_\infty(f_M,f_N)<2^{-N}$，后面的$f_M$都在里面。不用知道:term[极限]{id="math.topology.sequence-limit"}是什么，:term[柯西列]{id="math.topology.cauchy-sequence"}自己就把它框在了每一条带子里。

## 例题

### 例 1　换一个度量就不完备

在$\R$上令$d(x,y)=\left|\frac x{1+|x|}-\frac y{1+|y|}\right|$。证明$d$是$\R$上的:term[度量]{id="math.topology.metric"}，并且$\R$配上$d$不:term[完备]{id="math.topology.complete-metric-space"}。

**为什么想到这么做**：记$h(x)=\frac x{1+|x|}$，$d(x,y)=|h(x)-h(y)|$是把数轴压进$(-1,1)$以后的距离。$x$越大，$h(x)$越挤向$1$，$(-1,1)$在$1$处的洞也跟着搬了过来。

**推导**：$x\ge0$时$h(x)=1-\frac1{1+x}$，在$[0,1)$里；$x<0$时$h(x)=-1+\frac1{1-x}$，在$(-1,0)$里。两段都严格递增，所以$h$严格递增，$d(x,y)=0$只在$x=y$时成立，(1) 成立；(2) 显然；(3) 由$|h(x)-h(z)|\le|h(x)-h(y)|+|h(y)-h(z)|$得到。

$h(n)=1-\frac1{1+n}\to1$，数列$\{h(n)\}$收敛，是柯西列；$d(m,n)=|h(m)-h(n)|$，所以$\{n\}$是$d$的:term[柯西列]{id="math.topology.cauchy-sequence"}。假如它在$d$下:term[收敛]{id="math.topology.convergent-sequence"}于某个$x$，则$|h(n)-h(x)|=d(n,x)\to0$；由极限唯一，$h(x)=1$，可$|h(x)|<1$，矛盾。

### 例 2　写不出极限的函数

令$f_N(x)=\sum_{k=1}^N\frac{\sin2^kx}{2^k}$，$x\in\R$。证明$\{f_N\}$在:term[上确界度量]{id="math.topology.sup-metric"}下:term[收敛]{id="math.topology.convergent-sequence"}。

**为什么想到这么做**：:term[极限]{id="math.topology.sequence-limit"}没有现成的式子，只能先看它是不是:term[柯西列]{id="math.topology.cauchy-sequence"}，再用函数空间:term[完备]{id="math.topology.complete-metric-space"}的定理。

**推导**：$|f_N(x)|\le\sum_{k=1}^N\frac1{2^k}<1$，每个$f_N$的像集有上界也有下界，在这个空间里。$M>N$时，对每个$x$，$|f_M(x)-f_N(x)|\le\sum_{k=N+1}^M\frac1{2^k}=\frac1{2^N}-\frac1{2^M}$，所以$d_\infty(f_M,f_N)\le\frac1{2^N}-\frac1{2^M}<\frac1{2^N}$。$\frac1{2^N}\to0$，$\{f_N\}$是柯西列，由函数空间完备的定理，它收敛于某个$f$。

## 常见误区

- 「:term[收敛点列]{id="math.topology.convergent-sequence"}都是:term[柯西列]{id="math.topology.cauchy-sequence"}，所以柯西列也都收敛。」不对：前一句在任何:term[度量空间]{id="math.topology.metric-space"}里都成立，后一句却正是:term[完备]{id="math.topology.complete-metric-space"}的意思，$\Q$、$(0,1)$里都不成立。
- 「:term[闭集]{id="math.topology.closed-set"}都完备。」话没说全：要在完备的空间里。$\Q\cap[0,2]$是$\Q$的闭集，可开头那一列是它里面的柯西列，在$\Q$里不收敛，所以它不完备。
- 「两个:term[度量]{id="math.topology.metric"}下收敛的点列一样，完备不完备也就一样。」不对：例 1 的$d$和$|x-y|$下收敛的点列一样，$\R$配上$|x-y|$完备，配上$d$却不完备。$h$连续，它的反函数$\frac y{1-|y|}$在$(-1,1)$上也连续，由[用数列刻画连续](lesson:math.analysis.continuity#thm-sequential-continuity)，$x_n\to x$和$h(x_n)\to h(x)$是一回事；柯西列却不一样，$\{n\}$只对$d$是柯西列。
