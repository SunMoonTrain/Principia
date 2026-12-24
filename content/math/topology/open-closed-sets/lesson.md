---
id: math.topology.open-closed-sets
title: |
  开集与闭集
goal: |
  会用开球判断集合是开集还是闭集，并证明开集的任意并、有限交仍是开集。
prerequisites: [math.topology.metric-spaces, math.logic-sets.indexed-families]
minutes: 35
summary: |
  开集的每一点都有一个开球整个在里面；开集的补集是闭集。
status: reviewed
---

## 这一节要回答的问题

开区间$(0,1)$里的每一点，往两边挪一点点都还在区间里。闭区间$[0,1]$的端点不行，往外一挪就出去了。

现在从数轴上拿掉一些数，只留下$[0,1]$和$(2,3)$。$[0,1]$一个点也没动，它的端点却忽然有了余地：从$1$往右挪一点点，那里已经没有点了。同一个集合，怎么会一会儿有余地，一会儿没有？

「每一点都留有余地」，在任何有距离的地方该怎样说清楚？几个这样的集合合在一起、取公共部分，还是这样的集合吗？无穷多个呢？

## 讲解

### 开集

$\R$里，设${x\in(0,1)}$。令$\varepsilon$为$x$和$1-x$中较小的一个。这时$(x-\varepsilon,x+\varepsilon)$整个在$(0,1)$里。

平面上的圆盘${x^2+y^2<1}$也这样。里面的一点离圆周还有一段距离，以这段距离为半径的小圆盘整个在里面。

::anchor{id="def-open-set"}
设$(X,d)$是:term[度量空间]{id="math.topology.metric-space"}（metric space），${U\subseteq X}$。如果对每个${x\in U}$，都有${\varepsilon>0}$使:term[开球]{id="math.topology.open-ball"}（open ball）${B(x,\varepsilon)\subseteq U}$，就说$U$是$X$的:term[开集]{id="math.topology.open-set"}（open set），也说$U$是开的。

读法：站在$U$的任何一点上，往四周挪得够少，就出不了$U$。

为什么这样定义：余地不论大小，有就行，所以$\varepsilon$可以随$x$变。$(0,1)$里越靠近端点，余地越小，却总还有。

这个说法在别的领域里也有：

- [集族的并与交](lesson:math.logic-sets.indexed-families)第 8 题的「好集合」，就是$\R$的开集。
- [连续函数的严格定义](lesson:math.analysis.continuity)第 8 题也是这个意思。那里说，它的每个点都有一个邻域（neighborhood）整个在里面。
- 在$\C$上，它就是复分析的:term[开集]{id="math.complex-analysis.open-set"}，那里的:term[开圆盘]{id="math.complex-analysis.open-disc"}（open disc）就是开球。

函数之间也一样。取${S=[0,1]}$，在:term[上确界度量]{id="math.topology.sup-metric"}（sup metric）下，满足${f(0)<f(1)}$的$f$组成开集。令${\varepsilon=\frac{f(1)-f(0)}2}$。$g$离$f$不到$\varepsilon$时，

$$
g(0)<f(0)+\varepsilon=f(1)-\varepsilon<g(1) .
$$

反例：$[0,1)$不是$\R$的开集，$0$的每个开球里都有负数。边界情况：$\varnothing$是开集，里面没有点要检查。$X$也是开集，开球本来就在$X$里。

开不开，要看是谁的子集。$[0,1]$不是$\R$的开集，却是例 2 那个空间的开集。

::anchor{id="thm-ball-open"}
**定理**　度量空间里，开球是开集。

:::proof
**证明**：设${y\in B(x,r)}$，令${\varepsilon=r-d(x,y)}$，它大于$0$。任取${z\in B(y,\varepsilon)}$，由:term[三角不等式]{id="math.topology.triangle-inequality"}（triangle inequality），

$$
d(x,z)\le d(x,y)+d(y,z)<d(x,y)+\varepsilon=r ,
$$

所以${z\in B(x,r)}$。于是${B(y,\varepsilon)\subseteq B(x,r)}$。
:::

开球名字里的「开」，到这里才有了依据。

::anchor{id="thm-open-intervals"}
**定理**　设$a$、$b$是实数。$\R$中，开区间$(a,b)$（${a<b}$）和$(a,+\infty)$、$(-\infty,b)$都是开集。

:::proof
**证明**：$(a,b)$就是以中点为中心的开球。${x>a}$时，${B(x,x-a)=(a,2x-a)}$，它包含于$(a,+\infty)$。$(-\infty,b)$同理。
:::

### 任意并与有限交

${(0,2)\cup(1,3)}$里的点，在自己那一段里有余地就够。${(0,2)\cap(1,3)}$里的点，两段各给一个余地，取小的那个。

::anchor{id="thm-open-sets"}
**定理**　在:term[度量空间]{id="math.topology.metric-space"}$X$里：(1) $\varnothing$和$X$是:term[开集]{id="math.topology.open-set"}；(2) 任意一族开集$\{U_i\}_{i\in I}$的并$\bigcup_{i\in I}U_i$是开集；(3) 有限个开集$U_1,\dots,U_n$的交${U_1\cap\dots\cap U_n}$是开集。

:::proof
**证明**：(1) 前面说过。

(2) 设$x$属于这个并，则有${i\in I}$使${x\in U_i}$。$U_i$是开集，所以有${\varepsilon>0}$使${B(x,\varepsilon)\subseteq U_i}$。$B(x,\varepsilon)$也就包含于这个并。

(3) 设$x$属于每一个$U_k$。对每个$k$，都有${\varepsilon_k>0}$使${B(x,\varepsilon_k)\subseteq U_k}$。令$\varepsilon$为$\varepsilon_1,\dots,\varepsilon_n$中最小的，它仍大于$0$。$B(x,\varepsilon)$包含于每个$U_k$，也就包含于它们的交。
:::

读法：并起来多少个都不要紧，交起来只保证有限个。

为什么交只许有限个：有限个正数里有最小的，它仍是正数。无穷多个正数可以要多小有多小，这时可能凑不出共同的余地。例如${\bigcap_{r>0}(-r,r)=\{0\}}$就不是$\R$的开集，见[集族的并与交](lesson:math.logic-sets.indexed-families#def-family-union-intersection)。

这三条以后会单独当定义：不谈距离，只说哪些集合算开集，见[拓扑空间](lesson:math.topology.topological-spaces)。

::anchor{id="thm-union-of-balls"}
**定理**　度量空间$X$的子集$U$是开集，当且仅当$U$是一些:term[开球]{id="math.topology.open-ball"}的并（一个也不取时，并是$\varnothing$）。

:::proof
**证明**：设$U$是开集。把含在$U$里的开球全部并起来。$U$的每一点都在其中一个里，并又不超出$U$，所以这个并就是$U$。

反过来，开球是开集。任意一族开集的并是开集，所以一些开球的并是开集。
:::

读法：开集就是用开球拼得出来的集合，拼的时候可以重叠，用多少个都行。

### 闭集

$[0,1]$在$\R$里的补集（complement）是${(-\infty,0)\cup(1,+\infty)}$，它是:term[开集]{id="math.topology.open-set"}。不在$[0,1]$里的点，离它都还有一段距离。

::anchor{id="def-closed-set"}
设$X$是:term[度量空间]{id="math.topology.metric-space"}，${F\subseteq X}$。如果${X\setminus F}$是开集，就说$F$是$X$的:term[闭集]{id="math.topology.closed-set"}（closed set），也说$F$是闭的。

读法：$F$外面的每一点，周围都有一个:term[开球]{id="math.topology.open-ball"}碰不到$F$。

为什么这样定义：它排除的，是外面有点紧贴着$F$的情形。补集${X\setminus F}$就是全集（universal set）取$X$时的$F^{\mathrm c}$，本领域写前一种。讲集族时用$U$记全集，这里$U$只记开集。

边界情况：闭集不是「不开的集合」。$\R$的$[0,1)$既不是开集，也不是闭集：$0$在里面，却没有余地。$1$在外面，却紧贴着它。

$\varnothing$和$X$两样都是，既是开集，也是闭集。

::anchor{id="thm-closed-intervals"}
**定理**　设$a$、$b$是实数。$\R$中，闭区间$[a,b]$（${a\le b}$）和$[a,+\infty)$、$(-\infty,b]$都是闭集。

:::proof
**证明**：它们的补集依次是${(-\infty,a)\cup(b,+\infty)}$、$(-\infty,a)$、$(b,+\infty)$，都是开集。
:::

::anchor{id="thm-closed-sets"}
**定理**　在度量空间$X$里：(1) $\varnothing$和$X$是闭集；(2) 有限个闭集的并是闭集；(3) 任意一族闭集$\{F_i\}_{i\in I}$（$I$不是空集）的交$\bigcap_{i\in I}F_i$是闭集。

:::proof
**证明**：(1) 它们的补集是$X$和$\varnothing$，都是开集。

(2)、(3) 用德摩根律（De Morgan's laws，见[集族的并与交](lesson:math.logic-sets.indexed-families#thm-de-morgan-families)）。并的补集是补集的交，有限个开集的交是开集，这就是 (2)。交的补集是补集的并，任意一族开集的并是开集，这就是 (3)。
:::

读法：和开集正好对调，这回是交多少个都行，并只保证有限个。

闭集的任意并（arbitrary union）不一定是闭集。例如${\bigcup_{r>0}[r,1]=(0,1]}$，见[集族的并与交](lesson:math.logic-sets.indexed-families#def-family-union-intersection)。$0$在它外面，每个以$0$为中心的开球里却都有它的点。所以它不是$\R$的闭集。

::anchor{id="thm-closed-ball"}
**定理**　设$(X,d)$是度量空间，${x\in X}$，${r>0}$。集合${\{y\in X:d(x,y)\le r\}}$叫作以$x$为中心、$r$为半径的闭球（closed ball），它是闭集。

:::proof
**证明**：设$y$不在里面，即${d(x,y)>r}$，令${\varepsilon=d(x,y)-r}$。任取${z\in B(y,\varepsilon)}$，由:term[三角不等式]{id="math.topology.triangle-inequality"}，

$$
d(x,z)\ge d(x,y)-d(y,z)>d(x,y)-\varepsilon=r ,
$$

所以$z$也不在里面。闭球的补集是开集。
:::

读法：同一个中心、同一个半径，闭球只比开球多了「恰好等于$r$」的点。

多出来的有多少，要看距离怎样算。:term[离散度量]{id="math.topology.discrete-metric"}（discrete metric）下，${B(x,1)=\{x\}}$，半径为$1$的闭球却是整个空间。

::anchor{id="thm-point-closed"}
**定理**　度量空间里，每个$\{x\}$都是闭集。离散度量下，每个子集既是开集，又是闭集。

:::proof
**证明**：${y\ne x}$时，$B(y,d(x,y))$不含$x$。所以$\{x\}$的补集是开集。

离散度量下，设$x$属于子集$A$，则${B(x,\frac12)=\{x\}\subseteq A}$。所以每个子集都是开集。补集也是子集，也是开集，所以每个子集又都是闭集。
:::

读法：一个点总是闭的。它自己开不开，要看周围有没有别的点紧贴着它。

闭集还有一种说法：$F$里的点列（sequence）只要在$X$里:term[收敛]{id="math.topology.convergent-sequence"}（converge），:term[极限]{id="math.topology.sequence-limit"}（limit）就在$F$里。也就是说，$F$「关得住」极限，见[度量空间中的收敛](lesson:math.topology.metric-convergence)。

## 几何图像

![左图是一个虚线的大圆，圆心 x，从 x 到圆周的一条半径标着 r；圆里有一点 y，x 到 y 的线段标着 d(x, y)，以 y 为圆心的小虚线圆涂淡色、和大圆内切，y 到切点的线段标着 ε；小圆里有一点 z，连着 x 和 y；下面写着开球是开集，r 等于 d(x, y) 加 ε。右图是一个实线的圆，圆心 x，圆外一点 y，以 y 为圆心的小虚线圆涂淡色、和大圆外切，x 到切点的线段标着 r，切点到 y 的线段标着 ε；小圆里有一点 z，连着 x 和 y；下面写着闭球是闭集，d(x, y) 等于 r 加 ε](ball-in-ball.svg)

左图是「:term[开球]{id="math.topology.open-ball"}是:term[开集]{id="math.topology.open-set"}」的证明。$y$离中心$d(x,y)$，到边还差${\varepsilon=r-d(x,y)}$。$z$在半径为$\varepsilon$的小开球里。从中心经$y$走到它，路程不到$r$，所以它还在大开球里。

右图是「闭球是:term[闭集]{id="math.topology.closed-set"}」的证明。$y$在外面，${\varepsilon=d(x,y)-r}$。小开球里的$z$离$x$还超过$r$，所以小开球碰不到闭球。

图画在平面上，证明对任何:term[度量空间]{id="math.topology.metric-space"}都成立。

## 例题

### 例 1　半平面

证明${U=\{(x,y):x+y<1\}}$是$\R^2$的:term[开集]{id="math.topology.open-set"}。

**为什么想到这么做**：一点到直线${x+y=1}$的距离就是余地，不过不必求出它，够小就行。挪动不到$\varepsilon$，每个坐标的变化也不到$\varepsilon$，和的变化就不到$2\varepsilon$。

**推导**：设${p=(a,b)\in U}$，令${\varepsilon=\frac{1-a-b}2}$，它大于$0$。任取${(x,y)\in B(p,\varepsilon)}$。两个坐标的变化$|x-a|$、$|y-b|$都不超过这一点到$p$的距离。所以它们都小于$\varepsilon$，于是

$$
x+y<a+b+2\varepsilon=1 ,
$$

即${(x,y)\in U}$。所以${B(p,\varepsilon)\subseteq U}$，$U$是开集。

这样取的$\varepsilon$不是最大的余地，但证明开集只要有一个就够了。$p$越靠近那条直线，$\varepsilon$越小，却总是正数。

### 例 2　既开又闭

回答开头的问题。设${X=[0,1]\cup(2,3)}$，当作$\R$的:term[子空间]{id="math.topology.subspace"}（subspace）。证明$[0,1]$既是$X$的:term[开集]{id="math.topology.open-set"}，又是$X$的:term[闭集]{id="math.topology.closed-set"}。

**为什么想到这么做**：在$X$里，:term[开球]{id="math.topology.open-ball"}只由$X$的点组成。两段里的点相距都超过$1$，半径取$1$就碰不到另一段。

**推导**：先证$[0,1]$是$X$的开集。任取${x\in[0,1]}$，另一段的点离$x$都超过$1$。所以$X$里的$B(x,1)$包含于$[0,1]$。

再证它是闭集，就要证补集$(2,3)$是$X$的开集。任取${x\in(2,3)}$，$[0,1]$的点离它都超过 1。所以$X$里的$B(x,1)$包含于$(2,3)$。

余地是对空间说的：开球里只收这个空间有的点。在$\R$里，$1$的每个开球都收进了比$1$大的数。在$X$里，紧挨着它的那些已经拿掉了，$1$就有了余地，另一头的$0$也一样。集合没变，变的是它周围有哪些点。

## 常见误区

- 「不是:term[开集]{id="math.topology.open-set"}，就是:term[闭集]{id="math.topology.closed-set"}。」不对：$\R$的$[0,1)$两样都不是，$\varnothing$两样都是。
- 「$[0,1]$不是开集。」话没说全：它不是$\R$的开集，却是例 2 里$X$的开集。说开、说闭，要先说清是哪个:term[度量空间]{id="math.topology.metric-space"}的子集。
- 「每一点都有:term[开球]{id="math.topology.open-ball"}含在每个集合里，所以无穷多个开集的交也是开集。」不对：各个开球的半径可以越来越小，凑不出一个共同的正数。${\bigcap_{r>0}(-r,r)=\{0\}}$就是例子。
