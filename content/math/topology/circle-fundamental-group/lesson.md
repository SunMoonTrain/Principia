---
id: math.topology.circle-fundamental-group
title: |
  圆周的基本群
goal: |
  会用道路提升证明圆周的基本群是$\Z$，并用绕数描述闭曲线绕一点转了几圈。
prerequisites: [math.topology.covering-spaces, math.topology.fundamental-group]
minutes: 61
summary: |
  靠同伦提升证出绕数在同伦下不变，圆周的基本群同构于$\Z$。
status: reviewed
---

## 这一节要回答的问题

一根柱子从地面通到天花板，地上平放着一个橡皮筋圈，在柱子上绕了两圈。只许它在地面上滑动、伸缩，不许剪断，也不许穿过柱子。能不能把它挪成只绕一圈？

直觉说不能。可「绕了几圈」到底是什么？怎样证明它挪来挪去都不变？

## 讲解

### 在直线上数圈数

[覆叠空间与道路提升](lesson:math.topology.covering-spaces)一节证过，下面的$p$是:term[覆叠映射]{id="math.topology.covering-map"}（covering map）：

$$
p:\R\to S^1,\qquad p(t)=(\cos2\pi t,\ \sin2\pi t).
$$

$t$每增加$1$，$p(t)$逆时针走一圈。由:term[道路提升]{id="math.topology.path-lifting"}（path lifting），$S^1$里的:term[道路]{id="math.topology.path"}（path）从起点上方的每一点出发，各有唯一的:term[提升]{id="math.topology.lift"}（lift）。下面记${x_0=(1,0)}$，对整数$n$记${\omega_n(s)=p(ns)}$。

${p(s)=p(t)}$，就是$2\pi s$和$2\pi t$这两个角的余弦、正弦都相同。也就是说，${s-t\in\Z}$。特别地，$x_0$的原像是$\Z$。

::anchor{id="thm-lift-shift"}
**定理**　设$Z$是非空的:term[连通]{id="math.topology.connected"}（connected）:term[拓扑空间]{id="math.topology.topological-space"}（topological space），${f:Z\to S^1}$:term[连续]{id="math.topology.continuous-map"}（continuous），$\tilde f$是$f$的一个提升。那么对每个整数$n$，${\tilde f+n}$也是$f$的提升；$f$的每个提升都是某个${\tilde f+n}$。

:::proof
**证明**：${\tilde f+n}$连续，又${p(\tilde f(z)+n)=p(\tilde f(z))=f(z)}$，所以它是提升。设$\tilde g$也是$f$的提升，取定一点${z_0\in Z}$。两个提升在$z_0$处的值，在$p$下都是$f(z_0)$。所以它们的差是整数，记作$n$。

${\tilde f+n}$也是提升，它和$\tilde g$在$z_0$处相等。由[提升唯一的定理](lesson:math.topology.covering-spaces#thm-lift-unique)，两者处处相等。
:::

读法：$\R$里的提升往上、往下挪整数格，还是提升。在连通的空间上，一个映射的提升只有这些。

### 同伦提升

:term[道路提升]{id="math.topology.path-lifting"}一次只管一条:term[道路]{id="math.topology.path"}。要比较两条道路，得把它们之间的整个:term[同伦]{id="math.topology.homotopy"}（homotopy）一起提上去。正方形${[0,1]\times[0,1]}$取:term[积拓扑]{id="math.topology.product-topology"}（product topology），它就是$\R^2$的:term[子空间]{id="math.topology.subspace"}（subspace），见[积拓扑](lesson:math.topology.product-topology#thm-product-subspace)一节。

::anchor{id="thm-homotopy-lifting"}
**定理（同伦提升，homotopy lifting）**　设${H:[0,1]\times[0,1]\to S^1}$连续，${\tilde e\in\R}$，${p(\tilde e)=H(0,0)}$。那么$H$恰有一个:term[提升]{id="math.topology.lift"}$\tilde H$满足${\tilde H(0,0)=\tilde e}$。

:::proof
**证明**：先证唯一。正方形是:term[凸集]{id="math.topology.convex-set"}（convex set），任意两点由线段连起来。所以它:term[道路连通]{id="math.topology.path-connected"}（path-connected），也就:term[连通]{id="math.topology.connected"}（见[道路连通推出连通](lesson:math.topology.path-connectedness#thm-path-connected-connected)）。两个这样的提升在$(0,0)$处相等，由提升唯一的定理，它们处处相等。

再证存在，先把正方形切成小块。记${U=S^1\setminus\{(-1,0)\}}$，${U'=S^1\setminus\{(1,0)\}}$。[覆叠空间与道路提升](lesson:math.topology.covering-spaces)一节验过，它们都:term[被均匀覆叠]{id="math.topology.evenly-covered"}（evenly covered）。上方的叶（sheet）分别是$(k-\frac12,k+\frac12)$和$(k,k+1)$，$k$取遍整数。

$U$、$U'$是:term[开集]{id="math.topology.open-set"}（open set），合起来是$S^1$。所以$H^{-1}(U)$、$H^{-1}(U')$是正方形的开集，组成正方形的一个:term[开覆盖]{id="math.topology.open-cover"}（open cover）。正方形是闭长方体（closed box），由[闭长方体紧致的定理](lesson:math.topology.heine-borel#thm-cube-compact)，它:term[紧致]{id="math.topology.compact"}（compact）。由[紧致推出列紧](lesson:math.topology.sequential-compactness#thm-compact-sequential)的定理和:term[勒贝格数引理]{id="math.topology.lebesgue-number-lemma"}（Lebesgue number lemma），这个开覆盖有:term[勒贝格数]{id="math.topology.lebesgue-number"}（Lebesgue number）$\delta$。

取满足${m>\frac2\delta}$的最小正整数$m$。把正方形横竖各分成$m$等份，切成$m^2$个小正方形。每个小正方形里的点，到它左下角的距离不超过${\frac{\sqrt2}m<\delta}$。所以它含于以左下角为中心、半径为$\delta$的:term[开球]{id="math.topology.open-ball"}（open ball），也就含于$H^{-1}(U)$或$H^{-1}(U')$。

于是它在$H$下的像含于$U$或$U'$。能含于$U$就记${W=U}$，否则记${W=U'}$。

按从下往上一行一行、每行从左往右的次序，把小正方形编号为$Q_1,\dots,Q_{m^2}$，见几何图像的右图。记$R_i$为前$i$个的并。下面对$i$归纳，在$R_i$上定出连续的$\tilde H$。它要满足${p\circ\tilde H=H}$和${\tilde H(0,0)=\tilde e}$。

设已在$R_{i-1}$上定好，${i=1}$时什么也没定。看$Q_i$，记它的左下角为$c$。

排在它前面的格子里，左边那一格和它共用整条左边，正下方那一格共用整条下边。斜下方的格子只碰到下边的端点，别的格子碰不到它。所以这一格和$R_{i-1}$的交是它的左边、下边或两者的并，记作$C$。${i>1}$时，$C$含$c$。

每一格选哪一叶：${i=1}$时令${e=\tilde e}$。${i>1}$时令${e=\tilde H(c)}$，它已经定好。这时${p(e)=H(c)}$在$W$里，$e$落在它上方的某一叶里。叶互不相交，含$e$的叶只有一片，记作$V$，它由$e$定下来，不用挑。

$p$限制在这一叶上，是到$W$的:term[同胚]{id="math.topology.homeomorphism"}（homeomorphism），逆映射记作$\varphi$。在$Q_i$上令${G=\varphi\circ H}$。它连续，${p\circ G=H}$，并且${G(c)=\varphi(p(e))=e}$。

为什么在公共边上吻合：$C$是一条线段，或两条有公共端点$c$的线段，所以道路连通，也就连通。把$\tilde H$和$G$都限制到$C$上。两者都是$H$在这里的限制的提升，在$c$处都等于$e$。由提升唯一的定理，它们在$C$上处处相等。

于是在$R_i$上，前面的点取$\tilde H$的值，这一格的点取$G$的值，两者不冲突。

小正方形是两个连续的[投影](lesson:math.topology.product-topology#thm-product-maps)（projection）下闭区间的原像的交，是:term[闭集]{id="math.topology.closed-set"}（closed set，见[闭集的原像](lesson:math.topology.continuous-maps#thm-closed-preimage)）。$R_{i-1}$是有限个闭集的并，也是闭集。两者含于$R_i$，也是$R_i$的闭集（见[子空间的闭集](lesson:math.topology.bases-subspaces#thm-subspace-topology)）。由:term[粘接引理]{id="math.topology.pasting-lemma"}（pasting lemma），新的$\tilde H$在$R_i$上连续。

做到${i=m^2}$，$\tilde H$就在整个正方形上定好了。勒贝格数只取一次，别的都由规则定：$m$取最小的，$W$照规则定，叶由$e$定。
:::

读法：把正方形切得足够碎，每一格的像都落进一个被均匀覆叠的开弧。从左下角起一格一格地提，每一格都在左下角所在的那一叶上倒回去。和道路提升的证明不同，相邻的格共的是边，靠提升唯一的定理在公共边上对上。

::anchor{id="thm-same-endpoint"}
**定理**　设$\gamma_0$、$\gamma_1$是$S^1$里从$x$到$y$的道路，${\gamma_0\simeq_p\gamma_1}$，$\tilde\gamma_0$、$\tilde\gamma_1$是它们从同一点出发的提升。那么${\tilde\gamma_0(1)=\tilde\gamma_1(1)}$。

:::proof
**证明**：设$H$是从$\gamma_0$到$\gamma_1$的:term[道路同伦]{id="math.topology.path-homotopy"}（path homotopy）。由同伦提升，它有从$\tilde\gamma_0(0)$出发的提升$\tilde H$。$\tilde H$限制到正方形的四条边上，比如${s\mapsto\tilde H(s,0)}$，都连续。这是$\tilde H$与${s\mapsto(s,0)}$的复合。

左边${t\mapsto\tilde H(0,t)}$是常值道路$c_x$的提升，常值的$\tilde\gamma_0(0)$也是，两者起点相同。由道路提升里的唯一，左边上$\tilde H$处处是$\tilde\gamma_0(0)$。同样，右边上$\tilde H$处处是$\tilde H(1,0)$。

下边是$\gamma_0$从$\tilde\gamma_0(0)$出发的提升，就是$\tilde\gamma_0$。上边从${\tilde H(0,1)=\tilde\gamma_0(0)}$出发，是$\gamma_1$的提升，就是$\tilde\gamma_1$。于是${\tilde\gamma_0(1)=\tilde H(1,0)=\tilde H(1,1)=\tilde\gamma_1(1)}$。
:::

读法：道路钉着两头怎样变形，提升的终点都不动。反过来，从同一点出发的提升终点不同，就不道路同伦，例 2 就这样用。

### 绕数

[覆叠空间与道路提升](lesson:math.topology.covering-spaces)一节例 1 算过，$\omega_2$的:term[提升]{id="math.topology.lift"}可以取$2s$，终点减起点是$2$。一般的:term[环路]{id="math.topology.loop"}（loop）也这样数。

::anchor{id="def-winding-number"}
设$\gamma$是$S^1$里的环路，:term[基点]{id="math.topology.base-point"}（base point）不限，$\tilde\gamma$是它的一个提升。${\tilde\gamma(1)-\tilde\gamma(0)}$是整数，并且和提升的取法无关。这个整数叫作$\gamma$的:term[绕数]{id="math.topology.winding-number"}（winding number），记作$w(\gamma)$。

提升存在，由:term[道路提升]{id="math.topology.path-lifting"}。提升的终点、起点在$p$下分别是$\gamma(1)$、$\gamma(0)$，这是同一点，所以两者差一个整数。由[挪整数格的定理](lesson:math.topology.circle-fundamental-group#thm-lift-shift)，另一个提升是某个${\tilde\gamma+n}$，差不变。

读法：回到原处时，逆时针净转了几圈，绕数就是几，顺时针的记负数。为什么这样定义：环路回到原处，只看两头看不出转过几圈，提升把一路转过的圈数累计下来。

例：$\omega_n$的提升是$ns$，绕数是$n$。常值环路的绕数是$0$。只对环路这样定义。上半圆${s\mapsto p(\frac s2)}$不是环路，提升的终点减起点是$\frac12$，不是整数。

由[提升终点不动的定理](lesson:math.topology.circle-fundamental-group#thm-same-endpoint)，以$x_0$为基点的两条环路:term[道路同伦]{id="math.topology.path-homotopy"}时，绕数相同。所以绕数只取决于:term[道路类]{id="math.topology.path-class"}（path class）。

### 圆周的基本群

::anchor{id="thm-circle-pi1"}
**定理**　${[\gamma]\mapsto w(\gamma)}$是从$\pi_1(S^1,x_0)$到$(\Z,+)$的同构（isomorphism）。所以$\pi_1(S^1,x_0)$是由$[\omega_1]$生成的无限循环群（infinite cyclic group）。$S^1$:term[道路连通]{id="math.topology.path-connected"}，于是${\pi_1(S^1)\cong\Z}$。

:::proof
**证明**：记这个映射为$\Phi$，由[提升终点不动的定理](lesson:math.topology.circle-fundamental-group#thm-same-endpoint)，它是良定义的（well-defined）。下面:term[环路]{id="math.topology.loop"}的:term[提升]{id="math.topology.lift"}都取从$0$出发的，这时:term[绕数]{id="math.topology.winding-number"}就是提升的终点。

保持乘法：设$\gamma$、$\beta$是以$x_0$为:term[基点]{id="math.topology.base-point"}的环路。它们的提升记作$\tilde\gamma$、$\tilde\beta$。两个终点就是绕数$j$、$l$。由挪整数格的定理，${\tilde\beta+j}$也是$\beta$的提升，起点是$j$。

它可以接在$\tilde\gamma$后面，接成$\R$里的一条:term[道路]{id="math.topology.path"}，终点是${j+l}$。它的前一半在$p$下是$\gamma(2s)$，后一半是$\beta(2s-1)$。所以它是${\gamma\cdot\beta}$的提升，${w(\gamma\cdot\beta)=j+l}$，即${\Phi([\gamma][\beta])=\Phi([\gamma])+\Phi([\beta])}$。

$\Phi$是同态（homomorphism）。满射（surjective）：${w(\omega_n)=n}$。

单射（injective）：由[核与单射的定理](lesson:math.abstract-algebra.homomorphisms#thm-kernel-injective)，只要看绕数为$0$的环路。这时$\tilde\gamma$从$0$出发又回到$0$。$\R$是:term[凸集]{id="math.topology.convex-set"}。由[凸集里的直线同伦](lesson:math.topology.homotopy#thm-straight-line-path)，${G(s,t)=(1-t)\tilde\gamma(s)}$是从$\tilde\gamma$到$c_0$的:term[道路同伦]{id="math.topology.path-homotopy"}。

$p\circ G$连续，每个时刻两头都是$x_0$。所以它是从$\gamma$到$c_{x_0}$的道路同伦，$[\gamma]$是单位元（identity element）。所以$\Phi$是同构。$\Z$由$1$生成，所以:term[基本群]{id="math.topology.fundamental-group"}（fundamental group）由$[\omega_1]$生成。

圆周道路连通：每一点都是某个$p(t)$，道路${s\mapsto p(st)}$从$x_0$走到它。由[换基点的定理](lesson:math.topology.fundamental-group#thm-base-point)，各点处的基本群都同构于$\Z$。
:::

读法：圆周上以$x_0$为基点的环路，能钉着基点互相变过去，当且仅当绕数相同。所以$\omega_1$缩不成停在原地。

### 环路自由地变

开头的橡皮筋没有钉住哪一点，整圈都可以滑。这时两条:term[环路]{id="math.topology.loop"}之间的变形，要求每一时刻都是环路，:term[基点]{id="math.topology.base-point"}可以跟着动。

::anchor{id="thm-winding-homotopy"}
**定理**　设${H:[0,1]\times[0,1]\to S^1}$连续，每个$t$都满足${H(0,t)=H(1,t)}$。记${\gamma_t(s)=H(s,t)}$，那么${w(\gamma_0)=w(\gamma_1)}$。

:::proof
**证明**：由同伦提升，$H$有:term[提升]{id="math.topology.lift"}$\tilde H$。对每个$t$，${s\mapsto\tilde H(s,t)}$连续，是环路$\gamma_t$的提升。所以${w(\gamma_t)=\tilde H(1,t)-\tilde H(0,t)}$。它是$t$的连续函数，又只取整数。

假如${w(\gamma_0)\ne w(\gamma_1)}$，两者之间有一个不是整数的数。由[介值定理](lesson:math.topology.connectedness#thm-intermediate-value)（intermediate value theorem），某个$w(\gamma_t)$等于它，矛盾。
:::

读法：环路连续地变，:term[绕数]{id="math.topology.winding-number"}要变只能整个地跳，可它又随$t$连续，所以不变。

::anchor{id="thm-circle-not-contractible"}
**定理**　圆周$S^1$不:term[可缩]{id="math.topology.contractible"}（contractible）。

:::proof
**证明**：假如有从$\mathrm{id}_{S^1}$到常值映射（constant map）的:term[同伦]{id="math.topology.homotopy"}$K$。令${H(s,t)=K(\omega_1(s),t)}$，它是$K$与${(s,t)\mapsto(\omega_1(s),t)}$的复合，连续。$\omega_1$首尾相同，所以每一时刻都是环路。

$\gamma_0$就是$\omega_1$，绕数是$1$。$\gamma_1$是常值环路，绕数是$0$，和[环路自由地变时绕数不变的定理](lesson:math.topology.circle-fundamental-group#thm-winding-homotopy)矛盾。
:::

所以:term[道路连通]{id="math.topology.path-connected"}的空间不一定可缩，这回答了[同伦](lesson:math.topology.homotopy#thm-contractible-path)一节可缩那里的问题。

### 平面里绕一点的绕数

平面里的闭曲线绕一点$a$转了几圈，看从$a$望过去的方向怎样转。

::anchor{id="def-winding-number-plane"}
设$\gamma$是$\R^2$里的:term[环路]{id="math.topology.loop"}，$a$不在$\gamma$上。$\frac{\gamma-a}{|\gamma-a|}$是$S^1$里的环路，它的:term[绕数]{id="math.topology.winding-number"}叫作$\gamma$绕$a$的绕数。

它连续，用的是[同伦](lesson:math.topology.homotopy)例 1 的径向映射（radial projection）和[四则运算的定理](lesson:math.topology.product-topology#thm-arithmetic)。读法：从$a$看过去，$\gamma$逆时针净转了几圈。为什么只看方向：离$a$远一点近一点，不改变转了几圈。边界情况：$a$在$\gamma$上时没有定义。

::anchor{id="thm-winding-plane"}
**定理**　设${H:[0,1]\times[0,1]\to\R^2}$连续，不取$a$，每个$t$都满足${H(0,t)=H(1,t)}$。那么环路${s\mapsto H(s,0)}$和${s\mapsto H(s,1)}$绕$a$的绕数相同。

:::proof
**证明**：由[四则运算的定理](lesson:math.topology.product-topology#thm-arithmetic)，$H-a$连续，又不取原点。由[限制的定理](lesson:math.topology.product-topology#thm-restriction)的 (2)，它是到${\R^2\setminus\{0\}}$的:term[连续映射]{id="math.topology.continuous-map"}。和径向映射复合，得$\frac{H-a}{|H-a|}$，像在$S^1$里。再由 (2)，它是到$S^1$的连续映射，每一时刻也都是环路。

对它用[环路自由地变时绕数不变的定理](lesson:math.topology.circle-fundamental-group#thm-winding-homotopy)。
:::

读法：途中不碰$a$，绕$a$的圈数就不变。

单位圆$\omega_1$看成${\R^2\setminus\{0\}}$里的环路，绕原点的绕数是$1$。常值环路的是$0$。两者之间的:term[道路同伦]{id="math.topology.path-homotopy"}正是上面那样的$H$，所以不存在，$[\omega_1]$不是单位元。:term[单连通]{id="math.topology.simply-connected"}（simply connected）时$x_0$处的:term[基本群]{id="math.topology.fundamental-group"}也只有单位元，所以${\R^2\setminus\{0\}}$不单连通，[基本群](lesson:math.topology.fundamental-group)一节留下的这一步证完了。

复分析里也有:term[绕数]{id="math.complex-analysis.winding-number"}（见[辐角原理](lesson:math.complex-analysis.argument-principle#def-winding-number)），用:term[连续辐角]{id="math.complex-analysis.continuous-argument"}（continuous argument）或积分来算。两边说的是同一个数，这是定理，这里不证，各讲各的。

## 几何图像

![两幅图。左图：上面一条横线，标着 R，刻着 0、1、2、3；横线上方有一段强调色的箭头，从 0 处的圆点指到 2，上面写着：提升：从 0 走到 2。下面是一个圆，右端有一个圆点，圆里靠它写着 x 下标 0；圆外有一条强调色的螺线，从圆点右边出发，逆时针绕了两圈，越绕离圆越远，末端是箭头，下面写着：ω 下标 2：绕两圈。右边一个竖直向下的箭头，标着 p。右图：一个正方形分成 4 乘 4 共 16 个小格，格子里浅色地写着 1 到 16，从最下一行起，每行从左往右；第 7 格，即第二行第三格，涂着浅的强调色，数字是深色的，它的左边和下边是粗的强调色线，左下角有一个强调色圆点，标着 c。正方形左下角标 0，下边右端标 1，左边上端标 1，下边中间标 s，左边中间标 t，下面写着：一格一格地提](lift-grid.svg)

左图：上面的直线是$\R$，下面是圆周。$p$把直线绕到圆周上，整数点都落在$x_0$。螺线表示$\omega_2$，它其实就在圆周上走两圈。为了看清两圈，才画在圆外、一圈比一圈远。

$\omega_2$从$0$出发的:term[提升]{id="math.topology.lift"}是$2s$。它走到$2$，所以:term[绕数]{id="math.topology.winding-number"}是$2$。

右图是同伦提升的证明里的切法。这里切成$4\times4$只是示意，真正的$m$由:term[勒贝格数]{id="math.topology.lebesgue-number"}定。格子里的数是提升的次序。

第$7$格要提时，前$6$格已经提好。粗线是它和前面的格的公共边。它的提升取左下角$c$所在的那一叶，在粗线上和前面的对上。

## 例题

### 例 1　绳圈挪到一边

把柱子的截面看成以原点为圆心、半径$\frac12$的开圆盘$D$，绳圈是${\R^2\setminus D}$里的:term[环路]{id="math.topology.loop"}。

（1）绳圈是圆心$(\frac13,0)$、半径$1$的圆，${\gamma(s)=(\frac13+\cos2\pi s,\ \sin2\pi s)}$。求它绕原点的:term[绕数]{id="math.topology.winding-number"}。

（2）证明：绕两圈的$\omega_2$挪不成绕一圈的$\omega_1$。挪的每一时刻都要是${\R^2\setminus D}$里的环路。

**为什么想到这么做**：圆心挪回原点就是单位圆，绕数是$1$。只要挪的途中不碰原点，绕数就不变。圆心沿$x$轴平移，正好是两个圆之间的:term[直线同伦]{id="math.topology.straight-line-homotopy"}（straight-line homotopy）。

**推导**：（1）令

$$
H(s,t)=(1-t)\gamma(s)+t\,\omega_1(s)=\Bigl(\frac{1-t}3+\cos2\pi s,\ \sin2\pi s\Bigr).
$$

$\R^2$是:term[凸集]{id="math.topology.convex-set"}，由[直线同伦](lesson:math.topology.homotopy#thm-straight-line)的定理，$H$是到$\R^2$的:term[连续映射]{id="math.topology.continuous-map"}。

再验它不经过原点。假如$H(s,t)$是原点，则${\sin2\pi s=0}$，${\cos2\pi s=\pm1}$。于是${\frac{1-t}3=\mp1}$。可$\frac{1-t}3$在$[0,\frac13]$里，所以这不会发生。

$\gamma$、$\omega_1$都首尾相同，每一时刻都是环路。由[平面里绕数不变的定理](lesson:math.topology.circle-fundamental-group#thm-winding-plane)，$\gamma$绕原点的绕数等于$\omega_1$的，是$1$。

（2）假如能，挪的过程是一个${H:[0,1]\times[0,1]\to\R^2\setminus D}$，每一时刻都是环路。$D$含原点，所以$H$看成到$\R^2$的映射，连续、不取原点。由平面里绕数不变的定理，两者绕原点的绕数相同，可一个是$2$、一个是$1$，矛盾。

白话：绳圈挪到一边、换个形状，绕柱子的圈数都不变。开头的问题，答案是不能。

### 例 2　从柱子两边过去

在${\R^2\setminus\{0\}}$里取两条:term[道路]{id="math.topology.path"}：

$$
\gamma_0(s)=(\cos\pi s,\ \sin\pi s),\qquad\gamma_1(s)=(\cos\pi s,\ -\sin\pi s).
$$

它们分别沿上、下半圆从$(1,0)$走到$(-1,0)$。证明它们不:term[道路同伦]{id="math.topology.path-homotopy"}。

**为什么想到这么做**：两条道路都在单位圆上，:term[提升]{id="math.topology.lift"}能直接写出来。提升的终点不同，就用得上提升终点不动的定理。可${\R^2\setminus\{0\}}$里的道路同伦可以离开圆周，要先用径向映射把它推回圆周。

**推导**：${\gamma_0(s)=p(\frac s2)}$，${\gamma_1(s)=p(-\frac s2)}$。从$0$出发的提升是$\frac s2$和$-\frac s2$。两者的终点不同，一个是$\frac12$，一个是$-\frac12$。

假如它们在${\R^2\setminus\{0\}}$里道路同伦，设这个道路同伦是$H$，令${K=\frac H{|H|}}$。它是到$S^1$的:term[连续映射]{id="math.topology.continuous-map"}。两条道路上的点到原点的距离都是$1$，所以${K(s,0)=\gamma_0(s)}$，${K(s,1)=\gamma_1(s)}$。

每个时刻${K(0,t)=(1,0)}$，${K(1,t)=(-1,0)}$。所以$K$是圆周里的道路同伦。由[提升终点不动的定理](lesson:math.topology.circle-fundamental-group#thm-same-endpoint)，两个提升的终点应该相同，可${\frac12\ne-\frac12}$，矛盾。

白话：从柱子上边绕过去和从下边绕过去，钉着两头怎样改也改不成对方。[同伦](lesson:math.topology.homotopy)第 8 题（1）只凭直觉回答了这件事。柱子是以原点为圆心的开圆盘时，避开它的道路同伦也避开原点。那道题里两头取$(\pm1,0)$、路线取这两个半圆时，上面就是证明。

## 常见误区

- 「:term[绕数]{id="math.topology.winding-number"}就是:term[环路]{id="math.topology.loop"}经过某一点的次数。」不对，来回经过要抵消：环路${p(\frac32\sin\pi s)}$先逆时针转一圈半，再原路退回。它中途两次经过$x_0$，一次逆时针、一次顺时针。:term[提升]{id="math.topology.lift"}$\frac32\sin\pi s$首尾都是$0$，绕数是$0$。
- 「${\pi_1(S^1)\cong\Z}$，所以绕数相同的两条环路是同一条。」不对：绕数相同说的是:term[道路同伦]{id="math.topology.path-homotopy"}，不是相等。$\omega_1$和$p(s^2)$绕数都是$1$，后者开头慢、后来快，作为:term[道路]{id="math.topology.path"}不相等。
