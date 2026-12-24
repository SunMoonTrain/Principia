---
id: math.topology.complete-metric-spaces
title: |
  完备度量空间
goal: |
  会判断度量空间是否完备，并知道完备空间的闭子集也完备。
prerequisites: [math.topology.metric-convergence, math.analysis.cauchy-sequences]
minutes: 35
summary: |
  完备就是柯西列都收敛；完备空间里，子空间完备当且仅当闭。
status: reviewed
---

## 这一节要回答的问题

看$1,\ 1.4,\ 1.41,\ 1.414,\dots$这一列数，后面的项彼此越来越近。在实数里，它趋于$\sqrt2$。只许用有理数时，它照样越挤越近，却没有哪个有理数等着它。

数学分析里，不知道极限（limit）是多少，也能证一个数列收敛（converge）。只看靠后的项彼此近不近，这是柯西收敛准则（Cauchy criterion）。在有理数里，这个办法落空了。平面上的一列点、一列函数，能不能放心用它？

还有更怪的。$1,2,3,4,\dots$一路往大走，会不会有一种量距离的办法，使它们也越挤越近，却同样没有归宿？

## 讲解

### 柯西列

数列的柯西列（Cauchy sequence，见[柯西收敛准则](lesson:math.analysis.cauchy-sequences#def-cauchy-sequence)）只用到项和项的距离$|a_m-a_n|$。换成$d(x_m,x_n)$，就能搬到任何:term[度量空间]{id="math.topology.metric-space"}（metric space）。

::anchor{id="def-cauchy-sequence"}
设$\{x_n\}$是度量空间$(X,d)$里的点列（sequence）。如果任给${\varepsilon>0}$，都存在正整数$N$，使得当${m,n>N}$时都有${d(x_m,x_n)<\varepsilon}$，就说$\{x_n\}$是$X$的:term[柯西列]{id="math.topology.cauchy-sequence"}（Cauchy sequence）。

读法：不管要求多近，从某一项起，任意两项都这么近。

为什么这样定义：它不提:term[极限]{id="math.topology.sequence-limit"}，只看点列自己。所以不知道极限，也能检验。

边界情况：是不是柯西列，要看用哪个:term[度量]{id="math.topology.metric"}（metric）。$\R$里的$\{n\}$不是柯西列，换成例 1 的度量就是。

::anchor{id="thm-convergent-cauchy"}
**定理**　度量空间里，:term[收敛点列]{id="math.topology.convergent-sequence"}（convergent sequence）都是柯西列。

:::proof
**证明**：设${x_n\to x}$。任给${\varepsilon>0}$，有$N$，在它以后的项都有${d(x_n,x)<\frac\varepsilon2}$。于是${m,n>N}$时，由:term[三角不等式]{id="math.topology.triangle-inequality"}（triangle inequality），

$$
d(x_m,x_n)\le d(x_m,x)+d(x,x_n)<\varepsilon .
$$
:::

读法：都挤到同一点身边的项，彼此也就挤在一起。

### 完备

在$\R$里，:term[柯西列]{id="math.topology.cauchy-sequence"}都:term[收敛]{id="math.topology.convergent-sequence"}。在$\Q$里，开头那一列就不收敛。

::anchor{id="def-complete"}
如果:term[度量空间]{id="math.topology.metric-space"}$X$的每个柯西列都在$X$里收敛，就说$X$是:term[完备度量空间]{id="math.topology.complete-metric-space"}（complete metric space），也说$X$是完备的。

读法：越挤越近的点列，在空间里总有归宿。

为什么这样定义：柯西列看上去该有个归宿，完备说的是归宿都在空间里，没有「洞」。逐步逼近造出的点列，往往只看得出是柯西列。完备保证它有:term[极限]{id="math.topology.sequence-limit"}，见[压缩映射原理](lesson:math.topology.contraction-mapping)。

$\R$完备，正是柯西收敛准则里「柯西列都收敛」那一半。它是实数的完备性（completeness of the real numbers）的又一种说法。

反例：把$\Q$当作$\R$的:term[子空间]{id="math.topology.subspace"}（subspace），它不完备。开头那一列在$\R$里收敛于$\sqrt2$，所以是柯西列。假如它在$\Q$里收敛于$q$，放到$\R$里看也一样。极限唯一，所以${q=\sqrt2}$，可$\sqrt2$不是有理数。

$(0,1)$也不完备。$\frac1{n+1}$是柯西列，它在$\R$里的极限是 0，不在$(0,1)$里。

边界情况：$\Z$当作$\R$的子空间是完备的，配上:term[离散度量]{id="math.topology.discrete-metric"}（discrete metric）的任何集合也是。这两种空间里，不同的两点至少相距 1。柯西列从某一项起，任意两项相距不到$\frac12$，只能都是同一个点。点列就收敛于它。

可见有空隙不等于有洞。$\Z$在$\R$里到处是空隙，却没有哪一列点越挤越近而没有归宿。

::anchor{id="thm-rn-complete"}
**定理**　$\R^n$配上:term[欧几里得度量]{id="math.topology.euclidean-metric"}（Euclidean metric）是完备的。

:::proof
**证明**：设$\{x^{(k)}\}$是$\R^n$的柯西列。对每个$i$，都有

$$
|x_i^{(k)}-x_i^{(l)}|\le d_2(x^{(k)},x^{(l)}) .
$$

所以第$i$个坐标组成的数列是柯西列。由柯西收敛准则，它收敛，记极限为$a_i$。由[按坐标收敛的定理](lesson:math.topology.metric-convergence#thm-coordinatewise)，$x^{(k)}$收敛于${a=(a_1,\dots,a_n)}$。
:::

读法：平面上、空间里的点列，可以放心用柯西的办法判断收敛。

### 函数空间

$S$上的函数，可以看成坐标以$S$编号的点，坐标可以有无穷多个。办法照旧，也是先看每个坐标。只是坐标各自收敛以后，还要看合起来:term[收敛]{id="math.topology.convergent-sequence"}不收敛。

::anchor{id="thm-sup-complete"}
**定理**　设$S$是非空集合。$S$上像集（range）有上界（upper bound）也有下界（lower bound）的实函数全体，配上:term[上确界度量]{id="math.topology.sup-metric"}（sup metric），是:term[完备]{id="math.topology.complete-metric-space"}的。

:::proof
**证明**：设$\{f_n\}$是这个空间的:term[柯西列]{id="math.topology.cauchy-sequence"}。对每个${x\in S}$，

$$
|f_m(x)-f_n(x)|\le d_\infty(f_m,f_n) ,
$$

所以数列$\{f_n(x)\}$是柯西列。由柯西收敛准则，它收敛，记极限为$f(x)$。这样就得到一个函数$f$。

任给${\varepsilon>0}$，有$N$，在它以后任意两项都有${d_\infty(f_m,f_n)<\varepsilon}$。固定${n>N}$和${x\in S}$。${m>N}$时都有

$$
|f_m(x)-f_n(x)|<\varepsilon .
$$

令${m\to\infty}$，由保不等式性（order limit theorem），${|f(x)-f_n(x)|\le\varepsilon}$。$N$与$x$无关，所以${n>N}$时，这在每一点都成立。

于是${|f(x)|\le|f_n(x)|+\varepsilon}$。$f_n$的像集有上界和下界，$f$的也就有，所以$f$在这个空间里。又${n>N}$时${d_\infty(f_n,f)\le\varepsilon}$，所以${f_n\to f}$。
:::

读法：一列函数，靠后的彼此都很近，落差最大的地方也算在内，就一定靠向某个函数。

逐点的极限只给出候选的$f$。柯西列的$N$不随$x$变，才保证${f_n\to f}$。这里的收敛就是一致收敛（uniform convergence）。这个证明，也就是:term[一致收敛的柯西准则]{id="math.analysis.uniform-cauchy-criterion"}（Cauchy criterion for uniform convergence）的证明。

### 完备与闭

::anchor{id="thm-closed-complete"}
**定理**　设$X$是:term[度量空间]{id="math.topology.metric-space"}，${A\subseteq X}$当作$X$的:term[子空间]{id="math.topology.subspace"}。(1) 若$X$:term[完备]{id="math.topology.complete-metric-space"}，$A$是$X$的:term[闭集]{id="math.topology.closed-set"}（closed set），则$A$完备。(2) 若$A$完备，则$A$是$X$的闭集。

:::proof
**证明**：(1) 设$\{x_n\}$是$A$的:term[柯西列]{id="math.topology.cauchy-sequence"}。$A$照用$X$的距离，所以它也是$X$的柯西列。$X$完备，它在$X$里:term[收敛]{id="math.topology.convergent-sequence"}于某个$x$。

$A$是闭集，由[闭集的点列刻画](lesson:math.topology.metric-convergence#thm-closed-sequences)，${x\in A}$。所以$\{x_n\}$在$A$里收敛。

(2) 设$A$里的点列在$X$里收敛于$x$。收敛点列都是柯西列，所以它是$X$的柯西列，也就是$A$的柯西列。$A$完备，它就收敛于$A$的某一点$a$。放到$X$里看，它也收敛于$a$。

由:term[极限]{id="math.topology.sequence-limit"}[唯一](lesson:math.topology.metric-convergence#thm-limit-unique)，${x=a}$，所以${x\in A}$。再由闭集的点列刻画，$A$是$X$的闭集。
:::

读法：在完备的空间里，子集完备和闭是一回事。

$\R$里的$[a,b]$、$[a,+\infty)$都是闭集。$\R^n$里的闭球（closed ball）也是，见[开集与闭集](lesson:math.topology.open-closed-sets)。所以它们都完备。

$[a,b]$上的连续（continuous）函数全体$C[a,b]$也完备。由:term[有界性定理]{id="math.analysis.boundedness-theorem"}（boundedness theorem），它们都有界，所以都在${S=[a,b]}$时那个函数空间（function space）里。又[一致收敛的极限仍连续](lesson:math.analysis.uniform-limit-theorems#thm-uniform-limit-continuous)，所以$C[a,b]$是那个空间的闭集。

边界情况：「闭」要看在哪个空间里。$(0,1)$是它自己的闭集，却不完备，所以 (1) 少不了「$X$完备」。「完备」只看自己，用不着外面的空间。

::anchor{id="def-completion"}
设$X$是度量空间。如果$Y$是完备的度量空间，$X$是$Y$的子空间，并且$Y$的每一点都是$X$中某个点列的极限，就说$Y$是$X$的完备化（completion）。

读法：把$X$的洞恰好补上，不多添别的点。例如$\R$是$\Q$的完备化。$[0,1]$是$(0,1)$的完备化，补上了两个端点。

边界情况：$X$自己完备时，由定理的 (2)，$X$是$Y$的闭集。$Y$的点都已在$X$里，所以完备化只能是$X$自己。

每个度量空间都有完备化，这里不证。做法照[柯西收敛准则](lesson:math.analysis.cauchy-sequences)第 8 题。把柯西列分组，对应项的距离趋于$0$的归为一组。每一组是一个:term[等价类]{id="math.logic-sets.equivalence-class"}（equivalence class，见[等价关系与商集](lesson:math.logic-sets.equivalence-relations)），当作一个点。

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

蓝色是例 2 的${f_N(x)=\sum_{k=1}^N\frac{\sin2^kx}{2^k}}$，紫色是$f_9$。橙、绿两条是${f_N\pm2^{-N}}$，夹出一条带子。

$N$从 1 调到 6，带子一条比一条窄，$f_9$总在带子里。由例 2，${M>N}$时${d_\infty(f_M,f_N)<2^{-N}}$，所以后面的$f_M$都在里面。

不用知道:term[极限]{id="math.topology.sequence-limit"}是什么，:term[柯西列]{id="math.topology.cauchy-sequence"}自己就把它框在了每一条带子里。

## 例题

### 例 1　换一个度量就不完备

在$\R$上令${d(x,y)=\left|\frac x{1+|x|}-\frac y{1+|y|}\right|}$。证明$d$是:term[度量]{id="math.topology.metric"}，并且$\R$配上$d$不:term[完备]{id="math.topology.complete-metric-space"}。

**为什么想到这么做**：记${h(x)=\frac x{1+|x|}}$，则${d(x,y)=|h(x)-h(y)|}$。这是把数轴压进$(-1,1)$以后的距离。$x$越大，$h(x)$越挤向 1。$(-1,1)$在 1 处的洞，也就跟着搬了过来。

**推导**：先看$h$。${x\ge0}$时${h(x)=1-\frac1{1+x}}$，在$[0,1)$里。${x<0}$时${h(x)=-1+\frac1{1-x}}$，在$(-1,0)$里。两段都严格递增，所以$h$在整个$\R$上严格递增。

再验三条公理。$h$严格递增，所以${d(x,y)=0}$只在${x=y}$时成立，(1) 成立。(2) 显然。(3) 由下式得到：

$$
|h(x)-h(z)|\le|h(x)-h(y)|+|h(y)-h(z)| .
$$

最后看点列$\{n\}$。${h(n)=1-\frac1{1+n}\to1}$，所以数列$\{h(n)\}$:term[收敛]{id="math.topology.convergent-sequence"}，是:term[柯西列]{id="math.topology.cauchy-sequence"}。而${d(m,n)=|h(m)-h(n)|}$，所以$\{n\}$是$d$的柯西列。

假如它在$d$下收敛于某个$x$，则${|h(n)-h(x)|=d(n,x)\to0}$。由极限唯一，${h(x)=1}$。可${|h(x)|<1}$，矛盾。所以$\R$配上$d$不完备。

这就回答了开头的怪问题。照$d$量，$1,2,3,4,\dots$越往后挤得越紧，却没有哪个实数等在前头。集合还是$\R$，完备不完备全看距离怎样量。

### 例 2　不知道极限，也能证收敛

令${f_N(x)=\sum_{k=1}^N\frac{\sin2^kx}{2^k}}$，${x\in\R}$。证明$\{f_N\}$在:term[上确界度量]{id="math.topology.sup-metric"}下:term[收敛]{id="math.topology.convergent-sequence"}。

**为什么想到这么做**：:term[极限]{id="math.topology.sequence-limit"}是哪个函数，一眼看不出来。只能先看它是不是:term[柯西列]{id="math.topology.cauchy-sequence"}，再用函数空间:term[完备]{id="math.topology.complete-metric-space"}的定理。

**推导**：${|f_N(x)|\le\sum_{k=1}^N\frac1{2^k}<1}$，所以每个$f_N$的像集有上界也有下界，在这个空间里。${M>N}$时，对每个$x$，

$$
|f_M(x)-f_N(x)|\le\sum_{k=N+1}^M\frac1{2^k}=\frac1{2^N}-\frac1{2^M} .
$$

右边和$x$无关，所以${d_\infty(f_M,f_N)\le\frac1{2^N}-\frac1{2^M}<\frac1{2^N}}$。$\frac1{2^N}$趋于 0，所以$\{f_N\}$是柯西列。由函数空间完备的定理，它收敛于某个$f$。

全程没有说出$f$是哪个函数，却知道它一定存在。图上也看得出来，后面的项都关在带子里，带子又越来越窄。

## 常见误区

- 「:term[收敛点列]{id="math.topology.convergent-sequence"}都是:term[柯西列]{id="math.topology.cauchy-sequence"}，所以柯西列也都收敛。」不对：前一句在任何:term[度量空间]{id="math.topology.metric-space"}里都成立。后一句却正是:term[完备]{id="math.topology.complete-metric-space"}的意思，$\Q$、$(0,1)$里都不成立。
- 「:term[闭集]{id="math.topology.closed-set"}都完备。」话没说全：要在完备的空间里。${\Q\cap[0,2]}$是$\Q$的闭集。可开头那一列是它里面的柯西列，在$\Q$里不收敛，所以它不完备。
- 「两个:term[度量]{id="math.topology.metric"}下收敛的点列一样，完备不完备也就一样。」不对：例 1 就是反例。$\R$配上$|x-y|$完备，配上那里的$d$却不完备。
  - 收敛的点列确实一样。$h$连续，它的反函数$\frac y{1-|y|}$在$(-1,1)$上也连续。由[用数列刻画连续](lesson:math.analysis.continuity#thm-sequential-continuity)，${x_n\to x}$和${h(x_n)\to h(x)}$是一回事。
  - 柯西列却不一样，$\{n\}$只对$d$是柯西列。
- 「正交函数系的:term[完备]{id="math.pde.complete"}（complete），也是这个意思。」不对：那里说的是函数系够不够用，不是柯西列收不收敛，见[贝塞尔不等式与帕塞瓦尔等式](lesson:math.analysis.parseval)第 7 题。
