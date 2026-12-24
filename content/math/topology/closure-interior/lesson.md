---
id: math.topology.closure-interior
title: |
  闭包、内部与边界
goal: |
  会求集合的闭包、内部和边界，并用「每个邻域都与集合相交」刻画闭包。
prerequisites: [math.topology.topological-spaces]
minutes: 36
summary: |
  $\Int A$是含于$A$的最大开集；$x\in\overline A$当且仅当$x$的每个邻域都与$A$相交。
status: reviewed
---

## 这一节要回答的问题

画一个圆盘，哪些点在「里面」，哪些点在「边上」，哪些点在「外面」，一眼就看得出。换成有理数呢？它们在数轴上到处都有，又到处有缝。有理数集的里面是哪些点，边上又是哪些点？

在一般的:term[拓扑空间]{id="math.topology.topological-space"}（topological space）里，没有距离可量。「里面」「边上」「外面」这三个词又该怎样说？

## 讲解

### 邻域

数学分析把开区间$(a-\varepsilon,a+\varepsilon)$叫作$a$的$\varepsilon$邻域（neighborhood）。要「装得下$a$附近的点」，并不非得是开区间，$[a-1,a+1]$也装得下。

::anchor{id="def-neighborhood"}
设$X$是:term[拓扑空间]{id="math.topology.topological-space"}，${x\in X}$，${N\subseteq X}$。如果有:term[开集]{id="math.topology.open-set"}（open set）$U$使${x\in U\subseteq N}$，就说$N$是$x$的:term[邻域]{id="math.topology.neighborhood"}（neighborhood）。

读法：$N$里不光有$x$，还装得下整整一个含$x$的开集。为什么这样定义：没有距离，「$x$附近的点都在$N$里」只能借开集来说。

不要求$N$本身是开集，用起来自由得多：一个集合只要包含$x$的某个邻域，它自己就是$x$的邻域。例如在$\R$里，$[-1,1]$是$0$的邻域。$\varepsilon$邻域是开集，当然也是邻域。

反例：$[0,1]$不是$0$的邻域。含$0$的开集里总有某个$(-r,r)$，里面有负数，所以这样的开集都不含于$[0,1]$。

::anchor{id="thm-open-neighborhood"}
**定理**　设$X$是拓扑空间，${U\subseteq X}$。$U$是开集，当且仅当$U$是它每一点的邻域。

读法：开集就是对自己的每一点都留有余地的集合。

:::proof
**证明**：$U$是开集时，对它的每一点，都可以取$U$自己作邻域定义里的那个开集。

反过来，设$U$是它每一点的邻域。这时$U$的每一点，都在某个含于$U$的开集里。把含于$U$的开集全部并起来，正好是$U$。开集的并是开集，所以$U$是开集。
:::

### 内部与闭包

$\R$里的$[0,1)$既不是:term[开集]{id="math.topology.open-set"}，也不是:term[闭集]{id="math.topology.closed-set"}（closed set）。含于它的开集里，$(0,1)$最大。包含它的闭集里，$[0,1]$最小。一般的子集，也能从里、从外各找到一个最贴近的开集、闭集。

::anchor{id="def-interior"}
设$A$是:term[拓扑空间]{id="math.topology.topological-space"}$X$的子集。含于$A$的所有开集的并，叫作$A$的内部（interior），记作$\Int A$；$\Int A$里的点叫作$A$的内点（interior point）。

读法：$\Int A$是含于$A$的最大的开集。为什么这样定义：开集的并还是开集。把含于$A$的开集全部并起来，得到的就是其中最大的一个。

$x$是内点，就是有一个含$x$的开集含于$A$。这正是说，$A$是$x$的:term[邻域]{id="math.topology.neighborhood"}。以前说闭区间、闭圆盘的「内部」，指的就是它。

极端的情形：$A$是开集，当且仅当${\Int A=A}$。内部也可以是空集，如$\R$里的${\Int\{0\}=\varnothing}$。

::anchor{id="def-closure"}
设$A$是拓扑空间$X$的子集。包含$A$的所有闭集的交，叫作$A$的:term[闭包]{id="math.topology.closure"}（closure），记作$\overline A$。

读法：$\overline A$是包含$A$的最小的闭集。为什么这样定义：包含$A$的闭集至少有一个，就是$X$自己，所以交起来有意义。闭集的任意交还是闭集（见[拓扑空间](lesson:math.topology.topological-spaces#thm-closed-sets)），所以交出来的就是其中最小的一个。

极端的情形：$A$是闭集，当且仅当${\overline A=A}$。闭包也可以是整个空间，见例 1。

集合变大，内部和闭包都不会变小。设${A\subseteq E}$，则

$$
\Int A\subseteq\Int E ,\qquad \overline A\subseteq\overline E .
$$

含于$A$的开集都含于$E$，所以前一个成立。$\overline E$是闭集，包含$E$，也就包含$A$，所以后一个也成立。

集合上的横线，在本领域表示闭包。它不是共轭复数，也不是补集（complement），补集的写法见[集合的运算](lesson:math.logic-sets.set-operations#def-complement)。复分析把曲线$C$连同它围成的部分记作$\bar D$（见[柯西积分定理](lesson:math.complex-analysis.cauchy-theorem#thm-cauchy)），横线也是闭包的意思。

::anchor{id="thm-closure-complement"}
**定理**　设$A$是拓扑空间$X$的子集，则${X\setminus\overline A=\Int(X\setminus A)}$。

读法：闭包的外面，就是补集的内部。

:::proof
**证明**：$\overline A$是所有包含$A$的闭集的交。由德摩根律（De Morgan's laws），它的补集是这些闭集的补集的并。

设闭集$F$包含$A$。它的补集是开集，含于${X\setminus A}$。反过来，设开集$U$含于${X\setminus A}$，取${F=X\setminus U}$，就得到它。所以这个并，就是含于${X\setminus A}$的所有开集的并，也就是$\Int(X\setminus A)$。
:::

把$A$换成$X\setminus A$，两边再取补集，又得${\overline{X\setminus A}=X\setminus\Int A}$。

::anchor{id="thm-closure-neighborhood"}
**定理**　设$A$是拓扑空间$X$的子集，${x\in X}$。${x\in\overline A}$，当且仅当$x$的每个邻域都与$A$相交。

读法：不管把$x$的周围圈得多紧，圈里总有$A$的点，这样的$x$就在闭包里。

:::proof
**证明**：两边都取否定来证。设${x\notin\overline A}$。由上一个定理，$x$是${X\setminus A}$的内点。这就是说，${X\setminus A}$是$x$的邻域，而它与$A$不相交（disjoint）。

反过来，设$x$有邻域$N$与$A$不相交。${X\setminus A}$包含$N$，所以也是$x$的邻域。这就是说，$x$是${X\setminus A}$的内点。由上一个定理，${x\notin\overline A}$。
:::

为什么有用：定义要把包含$A$的闭集全都交起来，这个定理只看$x$周围。只看含$x$的开集也就够了，因为每个邻域里都有一个含$x$的开集，而含$x$的开集自己就是邻域。

在:term[度量空间]{id="math.topology.metric-space"}（metric space）里，还可以只看:term[开球]{id="math.topology.open-ball"}（open ball）。含$x$的开集都含有某个$B(x,r)$，开球又是开集。所以${x\in\overline A}$，当且仅当每个$B(x,r)$都与$A$相交。

### 边界

::anchor{id="def-boundary"}
设$A$是:term[拓扑空间]{id="math.topology.topological-space"}$X$的子集。${\partial A=\overline A\setminus\Int A}$叫作$A$的边界（boundary），$\partial A$里的点叫作$A$的边界点（boundary point）。

读法：:term[闭包]{id="math.topology.closure"}里的点去掉内点，剩下的就是「边上」的点。

也可以用:term[邻域]{id="math.topology.neighborhood"}来说。由上面两个定理，$x$是边界点，就是它的每个邻域既与$A$相交，又与${X\setminus A}$相交。这句话里$A$和${X\setminus A}$可以对调，所以两者的边界是同一个。

例如$\R$里$[0,1)$的边界是$\{0,1\}$。这两点的每个邻域里，既有$[0,1)$的点，又有外面的点。别的点都有一个邻域，只碰到其中一边。

为什么这样定义：这样整个空间就分成了互不相交的三块。$\Int A$是里面，$\partial A$是边上，${\Int(X\setminus A)}$是外面。

多变量微积分里，平面区域$D$带走向的边界也记作$\partial D$（见[格林公式](lesson:math.vector-calculus.greens-theorem#def-positive-orientation)）。去掉走向，就是它在$\R^2$里的边界。

反例：边界不一定是细细的一圈，例 1 里就不是。极端的情形有两种：

- :term[离散拓扑]{id="math.topology.discrete-topology"}（discrete topology）里，每个子集既开又闭，所以${\Int A=A=\overline A}$，边界都是空集。
- :term[平凡拓扑]{id="math.topology.trivial-topology"}（trivial topology）里，设${\varnothing\ne A\ne X}$。这时${\Int A=\varnothing}$，${\overline A=X}$，边界是整个$X$。

复分析证零点只有有限个时说：「以$z^*$为圆心的每个圆盘里都有$K$的点。$z^*$不在$K$里，就在$K$的边界上。」（见[零点的孤立性与唯一性定理](lesson:math.complex-analysis.identity-theorem#thm-finite-zeros)）。

用这一节的话，前一句就是${z^*\in\overline K}$。$\overline K$里不属于$K$的点，都不是内点，所以都在$\partial K$上。

## 几何图像

![四幅图，画的是平面上同一个集合 A 和它的内部、闭包、边界。第一幅是 A：涂色的圆盘，圆心画成空心圈，表示不取；左半圆周是实线，取在内，右半圆周是虚线，不取；圆盘右边另有一个单独的圆点，也属于 A。第二幅是内部 int A：涂色的圆盘，整个圆周都是虚线，圆心仍是空心圈，单独的圆点没有了。第三幅是闭包：涂色的圆盘，整个圆周都是实线，圆心不再空着，单独的圆点还在。第四幅是边界 ∂A：不涂色，只有实线的圆周、圆心处的一个圆点和右边单独的圆点](four-parts.svg)

$A$是去掉圆心的圆盘，左半圆周取在内，右半圆周不取，再加上右边单独的一点。空心圈和虚线都表示不取。

内部去掉了整个圆周和单独的那一点，圆心仍不在里面。:term[闭包]{id="math.topology.closure"}把圆周和圆心都补上，单独的那一点本来就在$A$里。边界是圆周、圆心和单独的那一点。它们的每个:term[邻域]{id="math.topology.neighborhood"}里，都既有$A$的点，又有不属于$A$的点。

## 例题

### 例 1　有理数集

求$\Q$在$\R$里的内部、:term[闭包]{id="math.topology.closure"}和边界。

**为什么想到这么做**：$\R$里每个:term[邻域]{id="math.topology.neighborhood"}都含着一个开区间。只要先证出，每个开区间里都有有理数，也都有无理数。

**推导**：设${a<b}$，先在$(a,b)$里找有理数。由阿基米德性质（Archimedean property），有正整数${n>\frac1{b-a}}$，即${nb-na>1}$。令${m=\lfloor na\rfloor+1}$，这里$\lfloor y\rfloor$是不超过$y$的最大整数。则

$$
na<m\le na+1<nb ,
$$

所以有理数$\frac mn$在$(a,b)$里。

再找无理数。由阿基米德性质取正整数$N$，使${\frac{\sqrt2}N<b-\frac mn}$。这时${\frac mn+\frac{\sqrt2}N}$也在$(a,b)$里，它是无理数。假如它等于有理数$q$，那么${\sqrt2=N\bigl(q-\frac mn\bigr)}$就是有理数，和[$\sqrt2$是无理数](lesson:math.logic-sets.proof-methods#thm-sqrt2)矛盾。

实数$x$的每个邻域都含有某个${(x-r,x+r)}$，里面既有有理数，也有无理数。所以$\Q$不是任何一点的邻域，${\Int\Q=\varnothing}$。$x$的每个邻域又都与$\Q$相交，所以每个实数都在闭包里，${\overline\Q=\R}$。于是${\partial\Q=\R\setminus\varnothing=\R}$。

这就回答了开头的问题：有理数集没有里面，也没有外面，整条数轴都是它的边。

### 例 2　四点空间

${X=\{a,b,c,e\}}$，它的:term[开集]{id="math.topology.open-set"}是下面六个：

$$
\varnothing,\quad\{a\},\quad\{a,b\},\quad\{c,e\},\quad\{a,c,e\},\quad X .
$$

它们组成一个:term[拓扑]{id="math.topology.topology"}（topology）。求${A=\{b,c\}}$的内部、:term[闭包]{id="math.topology.closure"}和边界。

**为什么想到这么做**：没有距离，就把含每一点的开集列出来，看它们是不是都与$A$相交。$A$的点本来就在闭包里，只要查$a$和$e$。

**推导**：先看内部。六个开集里，含于$A$的只有空集，所以${\Int A=\varnothing}$。

再看闭包。含$a$的开集里有$\{a\}$，它与$A$不相交，所以这一点不在闭包里。含$e$的开集有三个：$\{c,e\}$、$\{a,c,e\}$和整个空间。它们都含有$A$的点$c$，所以$e$在闭包里。

于是${\overline A=\{b,c,e\}}$，${\partial A=\overline A\setminus\Int A=\{b,c,e\}}$。

$e$不属于$A$，却紧贴着$A$。这里没有距离，「紧贴」的意思就是：含$e$的开集，个个都含有$A$的点。

## 常见误区

- 「:term[邻域]{id="math.topology.neighborhood"}都是:term[开集]{id="math.topology.open-set"}。」不对：$\R$里$[-1,1]$是$0$的邻域，却不是开集。有的书只把含$x$的开集叫作$x$的邻域，那只是叫法不同。「每个邻域都与$A$相交」那个定理，换成那种说法照样成立。
- 「开集的边界是空集。」不对：$(0,1)$是开集，边界是$\{0,1\}$。开集只是不含自己的边界点。反过来也对：$A$的点都不在边界上，就都是内点，$A$就是开集。
- 「:term[闭包]{id="math.topology.closure"}就是在$A$的边上添几个点，和$A$差不多。」不对：${\overline\Q=\R}$，添上的是全部无理数。
- 「内部的闭包就是闭包，闭包的内部就是内部。」不对。${\overline{\Int\Q}=\varnothing}$，$\overline\Q$却是$\R$。${\Int\overline\Q=\R}$，$\Int\Q$却是空集。
