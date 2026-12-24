---
id: math.topology.metric-convergence
title: |
  度量空间中的收敛
goal: |
  会判断度量空间里的点列是否收敛，证明极限唯一，并用点列的极限刻画闭集。
prerequisites: [math.topology.open-closed-sets, math.analysis.uniform-convergence]
minutes: 34
summary: |
  $x_n\to x$就是$d(x_n,x)\to0$；闭集正是里面的点列收敛时极限仍在里面的集合。
status: reviewed
---

## 这一节要回答的问题

一排灯从左往右编号，没有尽头。第$k$秒只亮第$k$盏，别的都灭着。盯住任何一盏看，它亮过一次，以后就一直是灭的。

这样说来，整排灯是不是越来越接近「全灭」？可每一秒都有一盏亮着。

要回答它，先得说清一列东西怎样算:term[收敛]{id="math.topology.convergent-sequence"}（converge）。平面上的一列点、一列函数也要这样说清。:term[极限]{id="math.topology.sequence-limit"}（limit）还只有一个吗？闭区间里的数列，极限又为什么跑不出去？

## 讲解

### 点列的极限

$\R^2$里看点列（sequence）${x^{(k)}=\bigl(\frac1k,\frac{(-1)^k}k\bigr)}$。它上下来回跳，到原点的距离却是$\frac{\sqrt2}k$，趋于$0$。它理应趋于原点。

数列极限里的$|a_n-L|$，正是$a_n$到$L$的距离。换成别的距离，就得到一般的说法。

::anchor{id="def-sequence-limit"}
设$(X,d)$是:term[度量空间]{id="math.topology.metric-space"}（metric space），$\{x_n\}$是$X$里的点列，${x\in X}$。如果数列$d(x_n,x)$趋于$0$，就说$x$是$\{x_n\}$的:term[极限]{id="math.topology.sequence-limit"}（limit of a sequence），也说$\{x_n\}$收敛于$x$，记作${x_n\to x}$。有极限的点列叫作:term[收敛点列]{id="math.topology.convergent-sequence"}（convergent sequence）。

读法：不管要求多近，从某一项起，点列的每一项都离$x$这么近。

为什么这样定义：$d(x_n,x)$是实数，它趋于$0$就是[数列的极限](lesson:math.analysis.sequences-limits#def-limit)里的意思。也就是说，任给${\varepsilon>0}$，从某一项起都有${d(x_n,x)<\varepsilon}$。

于是数列的定理都用得上。例如${d(x_n,x)\le c_n}$，而${c_n\to0}$。由夹逼定理（squeeze theorem），${x_n\to x}$。

::anchor{id="thm-limit-balls"}
**定理**　设$X$是度量空间，$\{x_n\}$是$X$里的点列，${x\in X}$。${x_n\to x}$，当且仅当$x$的每个:term[开球]{id="math.topology.open-ball"}（open ball）都装得下点列从某一项起的全部项，也当且仅当每个含$x$的:term[开集]{id="math.topology.open-set"}（open set）都装得下点列从某一项起的全部项。

:::proof
**证明**：${x_n\in B(x,\varepsilon)}$就是${d(x_n,x)<\varepsilon}$，所以开球的说法就是定义。

再看开集。含$x$的开集里有$x$的一个开球，开球装得下的项，这个开集也装得下。反过来，开球自己[又是开集](lesson:math.topology.open-closed-sets#thm-ball-open)。所以两种说法是一回事。
:::

读法：在$x$周围画多小的圈，点列从某一项起都留在圈里。

$\R$里的开球就是$\varepsilon$邻域（neighborhood）。开球的说法，正是[数列的极限](lesson:math.analysis.sequences-limits#def-neighborhood)里用邻域说的那一句。

边界情况：极限要是空间里的点。:term[子空间]{id="math.topology.subspace"}（subspace）照用原来的距离。所以收敛于子空间里的一点，在子空间里说和在原空间里说一样。

可$\R$的子空间$(0,1]$里，点列$\frac1n$不收敛。它在$\R$里只有一个极限$0$，而$0$不是这个空间的点。

收不收敛也看:term[度量]{id="math.topology.metric"}（metric）。:term[离散度量]{id="math.topology.discrete-metric"}（discrete metric）下，$B(x,\frac12)$里只有$x$。所以${x_n\to x}$，当且仅当从某一项起${x_n=x}$。$\R$配上离散度量，点列$\frac1n$就不收敛了，它的项各不相同。

::anchor{id="thm-limit-unique"}
**定理**　度量空间里，点列至多有一个极限。

:::proof
**证明**：设${x_n\to x}$，又${x_n\to y}$，而${x\ne y}$。令${\varepsilon=\frac{d(x,y)}2}$，它大于$0$。

从某一项起${d(x_n,x)<\varepsilon}$，从某一项起${d(x_n,y)<\varepsilon}$。取一个$n$，使两个不等式都成立。由:term[三角不等式]{id="math.topology.triangle-inequality"}（triangle inequality），

$$
d(x,y)\le d(x,x_n)+d(x_n,y)<2\varepsilon=d(x,y) ,
$$

矛盾。
:::

读法：一列点不能同时往两个地方去。

这和[收敛数列的基本性质](lesson:math.analysis.limit-properties#thm-limit-unique)里的证明是同一个。[数列的极限](lesson:math.analysis.sequences-limits)第 7 题说，$\varepsilon$取距离的一半，就能把两个数分开。这里也一样，$B(x,\varepsilon)$和$B(y,\varepsilon)$没有公共点。有了唯一性，才可以写${\lim_{n\to\infty}x_n=x}$。

### 按坐标收敛与一致收敛

前面那个点列，两个坐标$\frac1k$、$\frac{(-1)^k}k$都趋于$0$。在$\R^n$里，看坐标就够了。

::anchor{id="thm-coordinatewise"}
**定理**　设$x^{(1)},x^{(2)},\dots$是$\R^n$里的点列，${a\in\R^n}$。在:term[欧几里得度量]{id="math.topology.euclidean-metric"}（Euclidean metric）下，${x^{(k)}\to a}$当且仅当每个坐标都趋于$a$的相应坐标，即对${i=1,\dots,n}$都有${x_i^{(k)}\to a_i}$。

:::proof
**证明**：由三个:term[度量]{id="math.topology.metric"}的[比较](lesson:math.topology.metric-spaces#thm-metric-compare)，对每个$i$都有

$$
|x_i^{(k)}-a_i|\le d_2(x^{(k)},a)\le\sum_{j=1}^n|x_j^{(k)}-a_j| .
$$

设${d_2(x^{(k)},a)\to0}$。由左边的不等号，每个${|x_i^{(k)}-a_i|\to0}$。

反过来，设每个坐标都趋于$a$的相应坐标。右边是$n$个趋于$0$的数列之和，也趋于$0$。由右边的不等号，${d_2(x^{(k)},a)\to0}$。
:::

读法：$\R^n$里的:term[极限]{id="math.topology.sequence-limit"}，可以一个坐标一个坐标地求。

$d_1$、$d_\infty$也夹在同样的两头之间。换成它们，:term[收敛]{id="math.topology.convergent-sequence"}的点列和极限都不变。可见度量变了，收敛不一定跟着变。

函数之间也有$d_\infty$，它看的是差得最多的地方。

::anchor{id="thm-sup-convergence"}
**定理**　设$S$是非空集合，$f_n$、$f$都是$S$上像集（range）有上界（upper bound）也有下界（lower bound）的实函数。在:term[上确界度量]{id="math.topology.sup-metric"}（sup metric）下，${f_n\to f}$当且仅当$\{f_n\}$在$S$上一致收敛（uniform convergence）于$f$。

:::proof
**证明**：${f_n\to f}$就是${d_\infty(f_n,f)\to0}$。这个距离就是数学分析的$\|f_n-f\|_\infty$。它趋于$0$，当且仅当一致收敛，见[逐点收敛与一致收敛](lesson:math.analysis.uniform-convergence#thm-uniform-sup)的定理 1。
:::

读法：对这样的函数列（sequence of functions），一致收敛就是:term[度量空间]{id="math.topology.metric-space"}里一列点的收敛。这里的一个「点」，是一整个函数。

逐点收敛（pointwise convergence）才好比按坐标收敛，每个$x$是一个「坐标」。「坐标」有无穷多个时，逐点收敛推不出${f_n\to f}$，见例 2。

变分法比较:term[容许函数]{id="math.calculus-of-variations.admissible-function"}（admissible function）的[远近](lesson:math.calculus-of-variations.functionals#def-variational-problem)，把导数也算进去。看$[0,\pi]$上的$\frac1n\sin(n^2x)$。在上确界度量下，它收敛于$0$。按那里的距离却不收敛于$0$，因为它的导数最大是$n$。

### 闭集关得住极限

由保不等式性（order limit theorem），$[0,1]$里的数列收敛时，极限还在$[0,1]$里。$(0,1)$里的$\frac1{n+1}$，极限$0$却跑到了外面。

[收敛数列的基本性质](lesson:math.analysis.limit-properties)第 7 题把前一种性质当作:term[闭集]{id="math.topology.closed-set"}（closed set）的定义。[开集与闭集](lesson:math.topology.open-closed-sets#def-closed-set)却是用补集（complement）定义的。两种说法是一回事。

::anchor{id="thm-closed-sequences"}
**定理**　设$X$是:term[度量空间]{id="math.topology.metric-space"}，${F\subseteq X}$。$F$是$X$的闭集，当且仅当：$F$里的点列只要在$X$里:term[收敛]{id="math.topology.convergent-sequence"}，:term[极限]{id="math.topology.sequence-limit"}就在$F$里。

:::proof
**证明**：设$F$是闭集，${x_n\in F}$，${x_n\to x}$。假如${x\notin F}$，$x$就在:term[开集]{id="math.topology.open-set"}${X\setminus F}$里。这个开集装得下点列从某一项起的全部项，和${x_n\in F}$矛盾。所以${x\in F}$。

反过来，设$F$不是闭集，即${X\setminus F}$不是开集。于是有一点${x\in X\setminus F}$，它的每个:term[开球]{id="math.topology.open-ball"}都不包含于${X\setminus F}$，也就是都含有$F$的点。

对每个正整数$n$，取${x_n\in B(x,\frac1n)\cap F}$。这时${d(x_n,x)<\frac1n}$，所以${x_n\to x}$。这是$F$里的点列，它收敛，极限$x$却不在$F$里。后一个条件不成立。
:::

读法：闭集外面的每一点，都有一个开球把它和闭集隔开，里面的点列靠不过去。闭区间里的数列，极限就是这样被关住的。

为什么有用：要证一个集合是闭集，不必给外面的每一点都找一个开球。只要看它里面收敛的点列，极限还在不在里面，见例 1。

边界情况：$\varnothing$里没有点列，条件自动成立，它是闭集。

## 几何图像

![平面上八个圆点绕着圈一步步靠近点 a，以 a 为中心画一个虚线圆、里面涂淡色，标着 B(a, ε)，前 4 个点在圆外，从第 5 个点起都在圆里；横轴、纵轴上用短线标出每个点的坐标，前 3 个点另用细虚线连到两条轴，短线在 a 的两个坐标两边来回，也各自趋于它们](spiral.svg)

$\R^2$里一列点绕着圈趋于$a$。虚线圆是$B(a,\varepsilon)$，从第$5$个点起全在里面。:term[开球]{id="math.topology.open-ball"}再小，也只是要从更靠后的项算起。

两条轴上的短线是各点的坐标。它们也各自趋于$a$的坐标，这就是按坐标:term[收敛]{id="math.topology.convergent-sequence"}。

![左图是一块边线全是实线的区域 F，右边外面有一个空心圈 x，以 x 为中心的虚线圆碰不到 F，标着 B(x, ε)，下面写着 F 是闭集：x 的这个开球碰不到 F。右图的区域 F 右边的边画成虚线，空心圈 x 在这条边上，以 x 为中心有三个一个套一个的虚线圆，最大的标着 B(x, 1)；三个圆点依次在三个圆里，都落在 F 里，前两个标着 x₁、x₂；下面写着 F 不是闭集：B(x, 1/n) 里总有 F 的点](closed-limit.svg)

空心圈$x$不属于$F$。左图的$F$连边都取，是:term[闭集]{id="math.topology.closed-set"}。外面的$x$有一个开球碰不到$F$。$F$里的点列进不了这个开球，也就不会趋于$x$。

右图的$F$不取右边那条边，不是闭集。$x$在这条边上，每个$B(x,\frac1n)$里都有$F$的点。各取一个，就是一列趋于$x$的点。

## 例题

### 例 1　用点列证明闭集

证明双曲线${F=\{(x,y)\in\R^2:xy=1\}}$是$\R^2$的:term[闭集]{id="math.topology.closed-set"}。

**为什么想到这么做**：按定义，要给双曲线外的每一点找一个碰不到它的:term[开球]{id="math.topology.open-ball"}，半径不好写。用点列，只要对等式取极限。

**推导**：设${p_k=(x_k,y_k)\in F}$，${p_k\to(a,b)}$。由按坐标:term[收敛]{id="math.topology.convergent-sequence"}的定理，${x_k\to a}$，${y_k\to b}$。由极限的四则运算法则（algebraic limit theorem），${x_ky_k\to ab}$。

可每一项都有${x_ky_k=1}$，所以${ab=1}$，即${(a,b)\in F}$。$F$是闭集。

双曲线越走越贴近坐标轴，却没有漏掉哪个极限。点列要是贴着$x$轴走远，横坐标的绝对值越来越大，在平面上没有极限。

### 例 2　坐标有无穷多个

${S=\N^+}$时，$S$上像集有上界也有下界的实函数，就是有界数列（bounded sequence）。令$e_k$是第$k$项为 1、其余项为 0 的数列。在:term[上确界度量]{id="math.topology.sup-metric"}下，$\{e_k\}$:term[收敛]{id="math.topology.convergent-sequence"}吗？

**为什么想到这么做**：先猜:term[极限]{id="math.topology.sequence-limit"}。第$m$项在${k>m}$时都是 0，所以极限要是有，每一项只能是 0。再看$e_k$到全零数列的距离。

**推导**：设${e_k\to f}$。对每个$m$，

$$
|e_k(m)-f(m)|\le d_\infty(e_k,f)\to0 .
$$

${k>m}$时${e_k(m)=0}$，所以${f(m)=0}$。$f$的每一项都是$0$。

可这时每个$k$都有${d_\infty(e_k,f)=1}$，不趋于$0$，矛盾。所以$\{e_k\}$不收敛。

每个坐标都收敛，合起来却不收敛。在$d_\infty$下，按坐标收敛的定理离不开「坐标只有有限个」。

开头的灯就是这样。亮记作 1，灭记作 0，第$k$秒的整排灯就是$e_k$，「全灭」就是全零数列。每一盏迟早都灭了，不再亮。

可照差得最多的那一盏来量，整排灯离「全灭」始终是$1$，一点也没有接近。换一种距离会怎样，见第 6 题。

## 常见误区

- 「点列:term[收敛]{id="math.topology.convergent-sequence"}与否，和放在哪个:term[度量空间]{id="math.topology.metric-space"}里无关。」不对：$\frac1n$在$\R$里收敛，在$(0,1]$里不收敛。在配上:term[离散度量]{id="math.topology.discrete-metric"}的$\R$里，它也不收敛。
- 「:term[闭集]{id="math.topology.closed-set"}里的点列都收敛。」不对：$\R$是它自己的闭集，点列$\{n\}$却没有:term[极限]{id="math.topology.sequence-limit"}。定理说的是，要是收敛，极限跑不到闭集外面。
- 「$F$里有一个收敛点列的极限在$F$里，$F$就是闭集。」不对：要$F$里每个收敛点列的极限都在$F$里。$(0,1)$里有收敛于$\frac12$的点列，也有收敛于 0 的，它就不是$\R$的闭集。
