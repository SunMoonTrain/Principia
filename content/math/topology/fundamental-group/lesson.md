---
id: math.topology.fundamental-group
title: |
  基本群
goal: |
  会定义道路类的乘法，并说明基本群为什么构成群、为什么和基点的选择无关。
prerequisites: [math.topology.homotopy, math.abstract-algebra.homomorphisms]
minutes: 55
summary: |
  环路的道路类相乘组成基本群；道路连通时，换基点得到同构的群。
status: reviewed
---

## 这一节要回答的问题

从家出发又回到家的两条:term[环路]{id="math.topology.loop"}（loop），「先走$\alpha$再走$\beta$」能不能当成一种乘法？乘法总得满足结合律（associative law）。

三条环路接起来，可以先接好$\alpha\cdot\beta$，也可以先接好$\beta\cdot\gamma$。两种接法各段分到的时间不一样，走出来不是同一条:term[道路]{id="math.topology.path"}（path）。怎样让这两种走法算作一样，又不至于把所有环路都算成一样？

## 讲解

### 环路和基点

[道路连通](lesson:math.topology.path-connectedness#def-path-product)一节规定了:term[道路]{id="math.topology.path"}的:term[乘积]{id="math.topology.path-product"}（product of paths）。$\gamma\cdot\delta$前一半时间以加倍的速度走完$\gamma$，后一半走完$\delta$。三条首尾相接的道路接起来，括号有两种加法。拿平面里的三段路试一下：

$$
\alpha(s)=(s,0),\qquad\beta(s)=(1,s),\qquad\gamma(s)=(1-s,1).
$$

三段依次从原点走到$(1,0)$、$(1,1)$、$(0,1)$。在$(\alpha\cdot\beta)\cdot\gamma$里，前一半时间走完前两段，$s=\frac12$时刚到第二段的终点$(1,1)$。在$\alpha\cdot(\beta\cdot\gamma)$里，前一半时间只走完第一段，$s=\frac12$时在$(1,0)$。

同一时刻不在同一处，所以作为道路${(\alpha\cdot\beta)\cdot\gamma\ne\alpha\cdot(\beta\cdot\gamma)}$，道路的乘积不满足结合律。不过两者走的是同一条路线，只是快慢不同。[同伦](lesson:math.topology.homotopy#thm-reparametrization)一节讲过，换参数（reparametrization）不改变:term[道路类]{id="math.topology.path-class"}（path class）。所以下面不拿道路本身来乘，改拿道路类来乘。

::anchor{id="def-loop"}
设$X$是:term[拓扑空间]{id="math.topology.topological-space"}（topological space），$x_0\in X$。起点、终点都是$x_0$的道路，叫作以$x_0$为:term[基点]{id="math.topology.base-point"}（base point）的:term[环路]{id="math.topology.loop"}（loop）。

读法：从$x_0$出发、最后回到$x_0$的一趟。为什么这样定义：环路要能一条接一条地走，前一条的终点得是后一条的起点。都从$x_0$出发、回到$x_0$，任意两条都接得上，乘积还是以$x_0$为基点的环路。

边界情况：停在原地的$c_{x_0}$也是以$x_0$为基点的环路。反例：从$x_0$走到别处的道路不是。中途经过$x_0$、最后却停在别处的也不是。

### 道路类的乘法

要拿:term[道路类]{id="math.topology.path-class"}来乘，先得说清：同一个道路类里换一条:term[道路]{id="math.topology.path"}，接出来的道路类不变。

::anchor{id="thm-product-well-defined"}
**定理**　设$X$是:term[拓扑空间]{id="math.topology.topological-space"}，$\gamma$、$\gamma'$是$X$里从$x$到$y$的道路，$\delta$、$\delta'$是从$y$到$z$的道路。如果${\gamma\simeq_p\gamma'}$、${\delta\simeq_p\delta'}$，那么${\gamma\cdot\delta\simeq_p\gamma'\cdot\delta'}$。

:::proof
**证明**：设$H$是从$\gamma$到$\gamma'$的:term[道路同伦]{id="math.topology.path-homotopy"}（path homotopy）。$K$是从$\delta$到$\delta'$的道路同伦。把它们左右并排接起来：

$$
L(s,t)=\begin{cases}H(2s,t),&0\le s\le\frac12,\\K(2s-1,t),&\frac12\le s\le1.\end{cases}
$$

$s=\frac12$时两行分别是$H(1,t)$、$K(0,t)$。道路同伦钉着两头，两者都是$y$。两块${[0,\frac12]\times[0,1]}$、${[\frac12,1]\times[0,1]}$是闭区间在第一个投影下的原像，都是:term[闭集]{id="math.topology.closed-set"}（closed set，见[闭集的原像](lesson:math.topology.continuous-maps#thm-closed-preimage)）。在每一块上，$L$是$H$或$K$与一个分量都连续的映射的复合，所以限制:term[连续]{id="math.topology.continuous-map"}（continuous）。

由:term[粘接引理]{id="math.topology.pasting-lemma"}（pasting lemma，见[道路连通](lesson:math.topology.path-connectedness#thm-pasting-lemma)），$L$连续。$L(s,0)$是$(\gamma\cdot\delta)(s)$。$L(s,1)$是$(\gamma'\cdot\delta')(s)$。每个时刻又有$L(0,t)=x$、$L(1,t)=z$，所以$L$是道路同伦。
:::

读法：两条道路各自钉着两头变形，接起来的道路就跟着钉着两头变形。

由[道路同伦的三条性质](lesson:math.topology.homotopy#thm-path-homotopy-equivalence)，$\simeq_p$是从$x$到$y$的道路全体上的等价关系（equivalence relation）。$\gamma$所在的等价类（equivalence class）由和$\gamma$道路同伦的道路组成，正是道路类$[\gamma]$。所以道路类就是这个等价关系的等价类，两种说法是一回事。

::anchor{id="def-class-product"}
设$\gamma$、$\delta$是拓扑空间里的道路，${\gamma(1)=\delta(0)}$。规定${[\gamma][\delta]=[\gamma\cdot\delta]}$，叫作道路类的乘积。

为什么这样定义：换代表元（representative）时，由[道路类相同当且仅当道路同伦](lesson:math.topology.homotopy#thm-path-class)和上面的定理，右边的类不变。所以这个规定是良定义的（well-defined），每一对接得上的类恰好得出一个类。

反例：$\gamma$的终点不是$\delta$的起点时，两个类不相乘。读法：从两个类里各取一条道路接起来，看接成的道路在哪一类。

### 结合律、单位元和逆

有了:term[道路类]{id="math.topology.path-class"}的乘积，开头的结合律就成立了，还多了单位元和逆。

::anchor{id="thm-groupoid"}
**定理**　设$X$是:term[拓扑空间]{id="math.topology.topological-space"}，$\alpha$、$\beta$、$\gamma$是$X$里的:term[道路]{id="math.topology.path"}，$\alpha$从$x$到$y$，$\beta$从$y$到$z$，$\gamma$从$z$到$w$。那么 (1) ${([\alpha][\beta])[\gamma]=[\alpha]([\beta][\gamma])}$；(2) ${[c_x][\alpha]=[\alpha]=[\alpha][c_y]}$；(3) ${[\alpha][\bar\alpha]=[c_x]}$，${[\bar\alpha][\alpha]=[c_y]}$。

:::proof
**证明**：(1) 两边分别是$(\alpha\cdot\beta)\cdot\gamma$、$\alpha\cdot(\beta\cdot\gamma)$的道路类。两者依次走$\alpha$、$\beta$、$\gamma$的三段时间，前者是下面左边三个区间，后者是右边三个：

$$
[0,\tfrac14],\ [\tfrac14,\tfrac12],\ [\tfrac12,1];\qquad[0,\tfrac12],\ [\tfrac12,\tfrac34],\ [\tfrac34,1].
$$

令

$$
\varphi(s)=\begin{cases}2s,&0\le s\le\frac14,\\s+\frac14,&\frac14\le s\le\frac12,\\\frac{s+1}2,&\frac12\le s\le1.\end{cases}
$$

它把$0,\frac14,\frac12,1$依次送到$0,\frac12,\frac34,1$。每一段上它是一次函数，相邻两段在分点处的值相同，由[有限块的粘接引理](lesson:math.topology.path-connectedness#thm-pasting-finite)连续。逐段代入可得${\bigl(\alpha\cdot(\beta\cdot\gamma)\bigr)\circ\varphi=(\alpha\cdot\beta)\cdot\gamma}$，例如${\frac14\le s\le\frac12}$时两边都是$\beta(4s-1)$。

$\varphi(0)=0$，$\varphi(1)=1$。由[换参数](lesson:math.topology.homotopy#thm-reparametrization)，两者:term[道路同伦]{id="math.topology.path-homotopy"}，道路类相等。

(2) 由乘积的定义，$c_x\cdot\alpha$在前一半时间停在$x=\alpha(0)$，在后一半是$\alpha(2s-1)$。所以${c_x\cdot\alpha=\alpha\circ\varphi_1}$，其中${\varphi_1(s)=\max\{0,2s-1\}}$。同样${\alpha\cdot c_y=\alpha\circ\varphi_2}$，其中${\varphi_2(s)=\min\{2s,1\}}$。和$\varphi$一样，两个函数都连续，在两端的值都是$0$和$1$，再用换参数。

(3) 令

$$
H(s,t)=\begin{cases}\alpha\bigl(2s(1-t)\bigr),&0\le s\le\frac12,\\\alpha\bigl((2-2s)(1-t)\bigr),&\frac12\le s\le1.\end{cases}
$$

括号里的值都在$[0,1]$里，两行在$s=\frac12$处都是$\alpha(1-t)$。和上面定理的证明一样，由:term[粘接引理]{id="math.topology.pasting-lemma"}，$H$:term[连续]{id="math.topology.continuous-map"}。$t=0$时它是$\alpha\cdot\bar\alpha$。$t=1$时它处处是$x$，就是$c_x$。

每个时刻，两头的值都是$\alpha(0)=x$。所以$H$是从$\alpha\cdot\bar\alpha$到$c_x$的道路同伦。$\bar\alpha$的:term[逆道路]{id="math.topology.reverse-path"}（reverse path）就是$\alpha$。把刚证的用到$\bar\alpha$上，就得${[\bar\alpha][\alpha]=[c_y]}$。
:::

读法：(1) 说括号随意加。(2) 说原地不动不改变道路类。(3) 说走过去再原路走回来，能钉着两头连续地收成站着不动：时刻$t$只走到$\alpha(1-t)$就折回。

### 基本群

::anchor{id="def-fundamental-group"}
设$X$是:term[拓扑空间]{id="math.topology.topological-space"}，$x_0\in X$。以$x_0$为:term[基点]{id="math.topology.base-point"}的:term[环路]{id="math.topology.loop"}的:term[道路类]{id="math.topology.path-class"}全体记作$\pi_1(X,x_0)$，乘法是道路类的乘积。它是一个群（group）：单位元（identity element）是$[c_{x_0}]$，$[\gamma]$的逆元（inverse element）是$[\bar\gamma]$。这个群叫作$X$以$x_0$为基点的:term[基本群]{id="math.topology.fundamental-group"}（fundamental group）。

:::proof
**证明**：两条以$x_0$为基点的环路首尾相接，乘积还是以$x_0$为基点的环路。道路类的乘积又是良定义的，所以它是$\pi_1(X,x_0)$上的二元运算（binary operation）。

结合律由上面定理的 (1) 给出，$[c_{x_0}]$是单位元由 (2) 给出。$\bar\gamma$也是以$x_0$为基点的环路。由 (3)，$[\gamma]$与$[\bar\gamma]$两种次序相乘都得$[c_{x_0}]$。
:::

读法：$\pi_1(X,x_0)$的元素是从$x_0$出发又回来的环路，能钉着基点互相变过去的算同一个元素。乘法是先走一条、再走另一条。

为什么这样定义：环路本身相乘，连结合律都不成立，换成道路类，群的三条就都有了。

为什么要钉着基点：钉着基点，环路才有希望记下它绕过的东西。理由见[同伦](lesson:math.topology.homotopy#def-path-homotopy)一节:term[道路同伦]{id="math.topology.path-homotopy"}的定义。以后在[圆周的基本群](lesson:math.topology.circle-fundamental-group)一节会证明，绕圆周一圈的环路确实缩不成停在原地。

边界情况：设${Y\subseteq\R^n}$是:term[凸集]{id="math.topology.convex-set"}（convex set），${x_0\in Y}$。以$x_0$为基点的环路和$c_{x_0}$起点、终点相同，由[凸集里的直线同伦](lesson:math.topology.homotopy#thm-straight-line-path)，两者道路同伦。所以凸集在它的每一点处的基本群都只有单位元，单点空间也是。

### 换基点

$\pi_1(X,x_0)$的元素是以$x_0$为:term[基点]{id="math.topology.base-point"}的:term[环路]{id="math.topology.loop"}的类，换一个基点$x_1$，群会不会变？设$h$是从$x_0$到$x_1$的:term[道路]{id="math.topology.path"}。要把环路搬过去，可以先沿$\bar h$走回原来的基点，走那一圈，再沿$h$回来。

::anchor{id="thm-base-point"}
**定理**　设$X$是:term[拓扑空间]{id="math.topology.topological-space"}，$h$是从$x_0$到$x_1$的道路。令${\beta_h([\gamma])=[\bar h][\gamma][h]}$，那么$\beta_h$是从$\pi_1(X,x_0)$到$\pi_1(X,x_1)$的同构（isomorphism）。

:::proof
**证明**：$\bar h$、$\gamma$、$h$首尾相接。:term[乘积]{id="math.topology.path-product"}从$x_1$出发又回到$x_1$，所以${\beta_h([\gamma])\in\pi_1(X,x_1)}$。由上面定理的 (1)，三个类相乘不必加括号。:term[道路类]{id="math.topology.path-class"}的乘积是良定义的，所以$\beta_h$是从$\pi_1(X,x_0)$出发的映射。

保持乘法：由那条定理的 (3) 和 (2)，

$$
\beta_h([\gamma])\,\beta_h([\delta])=[\bar h][\gamma][h][\bar h][\delta][h]=[\bar h][\gamma][c_{x_0}][\delta][h]=[\bar h][\gamma][\delta][h].
$$

最后一项就是$\beta_h([\gamma][\delta])$，所以$\beta_h$是同态（homomorphism）。

$\bar h$从$x_1$走到$x_0$。它的:term[逆道路]{id="math.topology.reverse-path"}是$h$，所以${\beta_{\bar h}([\eta])=[h][\eta][\bar h]}$。同样由那条定理，

$$
\beta_{\bar h}\bigl(\beta_h([\gamma])\bigr)=[h][\bar h][\gamma][h][\bar h]=[c_{x_0}][\gamma][c_{x_0}]=[\gamma].
$$

把$h$、$\bar h$对调，另一个复合也是恒等映射（identity map）。所以$\beta_h$有逆映射（inverse map），是双射（bijection），它就是同构。
:::

读法：只要两个基点之间有一条道路，两处的:term[基本群]{id="math.topology.fundamental-group"}就同构。$X$:term[道路连通]{id="math.topology.path-connected"}（path-connected）时，基本群在同构的意义下和基点无关，常简写成$\pi_1(X)$。

边界情况：$X$不道路连通时，连不起来的两个基点之间没有$h$，这条定理什么也不说。这时两处的基本群可以不同构。

例如圆周$S^1$再添上远处的一点$p$，两块各自既开又闭，是这个空间的一个:term[分离]{id="math.topology.separation"}（separation）。$[0,1]$和正方形$[0,1]^2$都是:term[凸集]{id="math.topology.convex-set"}，道路连通，也就:term[连通]{id="math.topology.connected"}（connected），环路和:term[道路同伦]{id="math.topology.path-homotopy"}的像也连通，只能落在一块里。所以在$p$处基本群只有单位元，在圆周上的点处就是圆周的基本群。后者不只有单位元，这要等[圆周的基本群](lesson:math.topology.circle-fundamental-group)一节才证。

### 单连通

::anchor{id="def-simply-connected"}
设$X$是:term[道路连通]{id="math.topology.path-connected"}的:term[拓扑空间]{id="math.topology.topological-space"}。如果对某一点${x_0\in X}$，$\pi_1(X,x_0)$只有单位元，就说$X$是:term[单连通]{id="math.topology.simply-connected"}的（simply connected）。由换基点的定理，这时每一点处的:term[基本群]{id="math.topology.fundamental-group"}都只有单位元。

读法：空间连成一片，每条:term[环路]{id="math.topology.loop"}都能钉着:term[基点]{id="math.topology.base-point"}连续地缩成停在原地。为什么要道路连通：基本群只看得见基点能走到的那一块。

边界情况：取:term[离散拓扑]{id="math.topology.discrete-topology"}（discrete topology）的两点空间。道理和上面圆周添一点的例子一样。$[0,1]$:term[连通]{id="math.topology.connected"}，它的:term[连续]{id="math.topology.continuous-map"}像也连通，在这里只能是一点，所以环路都是常值的。每一点处的基本群都只有单位元，可它是分开的两块，不叫单连通。

例：$\R^n$里的非空:term[凸集]{id="math.topology.convex-set"}单连通。它道路连通，任意两点由线段连起来。由基本群定义后面的边界情况，它的基本群只有单位元。所以$\R^n$、闭圆盘都单连通。

多变量微积分的:term[单连通区域]{id="math.vector-calculus.simply-connected-region"}（simply connected region）要求区域里绕一圈的每条曲线都能连续地缩成一点。它说的是同一类事，只是不要求钉住一点。去掉原点的平面$\R^2\setminus\{0\}$道路连通，绕原点的单位圆看上去缩不成一点。它确实不单连通，这要等[圆周的基本群](lesson:math.topology.circle-fundamental-group)一节才证得出来。

## 几何图像

![左边两根横着的时间轴，都从 0 到 1。上面一根标着 (α·β)·γ，分成三段，依次标 α、β、γ，长度是 1/4、1/4、1/2；下面一根标着 α·(β·γ)，三段长度是 1/2、1/4、1/4。上下两根的端点和分点用细线连起来，上面的 1/4 连到下面的 1/2，上面的 1/2 连到下面的 3/4。右边一个小坐标图，横轴是 s，纵轴是 φ(s)，一条折线经过 (0, 0)、(1/4, 1/2)、(1/2, 3/4)、(1, 1)，分点处画着圆点](associativity.svg)

上面一根是$(\alpha\cdot\beta)\cdot\gamma$的时间表，下面一根是$\alpha\cdot(\beta\cdot\gamma)$的。细线连起走到同一处的两个时刻，同一段在两根轴上长短不同。右边的折线是讲解里换参数用的$\varphi$，它把上面的时刻送到下面对应的时刻。

## 例题

### 例 1　剪开负半轴的平面

记$X=\R^2\setminus\{(x,0):x\le0\}$，即平面去掉原点和负半轴。证明$X$:term[单连通]{id="math.topology.simply-connected"}。

**为什么想到这么做**：$X$不是:term[凸集]{id="math.topology.convex-set"}：两点$(-1,\pm1)$的连线经过去掉的$(-1,0)$。可从$(1,0)$到$X$里每一点的线段，都碰不到去掉的那条射线。[同伦](lesson:math.topology.homotopy)第 5 题（1）沿这样的线段证过展厅:term[可缩]{id="math.topology.contractible"}（contractible），这里还要让:term[环路]{id="math.topology.loop"}收的时候钉住:term[基点]{id="math.topology.base-point"}。把基点取在$(1,0)$，它就不动。

**推导**：设${p=(p_1,p_2)\in X}$，${0\le u\le1}$。从$(1,0)$到$p$的线段上的点是${(1-u+up_1,\ up_2)}$。${p_2\ne0}$时，除了起点，线段上的点纵坐标都不是$0$，都在$X$里。${p_2=0}$时${p_1>0}$，线段上的点横坐标都是正数，也在$X$里。

所以每一点都由线段连到$(1,0)$，$X$:term[道路连通]{id="math.topology.path-connected"}。设$\gamma$是以$(1,0)$为基点的环路，令

$$
H(s,t)=(1-t)\gamma(s)+t\,(1,0).
$$

$H(s,t)$在从$(1,0)$到$\gamma(s)$的线段上。由上一段，它在$X$里。和[直线同伦](lesson:math.topology.homotopy#thm-straight-line)的证明一样，$H$是到$\R^2$的:term[连续映射]{id="math.topology.continuous-map"}。它的像在$X$里，所以也是到$X$的连续映射。

$H(s,0)=\gamma(s)$，$H(s,1)=(1,0)$。还要验两头钉着。$\gamma(0)$、$\gamma(1)$都是$(1,0)$，所以每个时刻

$$
H(0,t)=H(1,t)=(1-t)(1,0)+t\,(1,0)=(1,0).
$$

于是$\gamma$与$c_{(1,0)}$:term[道路同伦]{id="math.topology.path-homotopy"}。$\pi_1(X,(1,0))$只有单位元，所以$X$单连通。

平面沿一条射线剪开以后，剩下的部分里，每条环路都能钉着基点缩回去。复分析里的:term[对数主值]{id="math.complex-analysis.principal-logarithm"}（principal logarithm）正是在这个区域上连续，剪开负半轴就是为了它。

### 例 2　可缩的空间单连通

证明:term[可缩]{id="math.topology.contractible"}的:term[拓扑空间]{id="math.topology.topological-space"}:term[单连通]{id="math.topology.simply-connected"}。

**为什么想到这么做**：设$H$是从$\mathrm{id}_X$到取值$p$的常值映射的:term[同伦]{id="math.topology.homotopy"}（homotopy）。$H(\gamma(s),t)$把:term[环路]{id="math.topology.loop"}$\gamma$缩成了一点。可:term[基点]{id="math.topology.base-point"}$x_0$也跟着走了一条:term[道路]{id="math.topology.path"}${h(t)=H(x_0,t)}$，这不是:term[道路同伦]{id="math.topology.path-homotopy"}。

例 1 直接成立，是因为那里的基点恰好是缩向的那一点。这里要把基点走过的这段路补进来。

:::proof
**证明**：$H$、$h$照上面所设。由[可缩推出道路连通](lesson:math.topology.homotopy#thm-contractible-path)，$X$:term[道路连通]{id="math.topology.path-connected"}。取以$x_0$为基点的环路$\gamma$，令${G(s,t)=H(\gamma(s),t)}$。它是$H$与${(s,t)\mapsto(\gamma(s),t)}$的复合，由[映到积空间的定理](lesson:math.topology.product-topology#thm-product-maps):term[连续]{id="math.topology.continuous-map"}。

在正方形$[0,1]^2$里取四条边，右边倒着走：

$$
b(s)=(s,0),\qquad l(t)=(0,t),\qquad u(s)=(s,1),\qquad r(t)=(1,1-t).
$$

后三条依次是左边、上边、倒着走的右边，接成$l\cdot(u\cdot r)$。它和下边$b$都从$(0,0)$走到$(1,0)$。正方形是:term[凸集]{id="math.topology.convex-set"}，由[凸集里的直线同伦](lesson:math.topology.homotopy#thm-straight-line-path)，两者道路同伦。

道路同伦和$G$复合，仍连续，也仍钉着两头，所以还是道路同伦。道路的:term[乘积]{id="math.topology.path-product"}和$G$复合，就是各段和$G$复合以后的乘积。逐条边代进去：

$$
G\circ b=\gamma,\qquad G\circ l=h,\qquad G\circ u=c_p,\qquad G\circ r=\bar h.
$$

第二个和最后一个用到了${\gamma(0)=\gamma(1)=x_0}$。由讲解里结合律、单位元和逆的定理，

$$
[\gamma]=[h]\bigl([c_p][\bar h]\bigr)=[h][\bar h]=[c_{x_0}].
$$

所以$\pi_1(X,x_0)$只有单位元，$X$单连通。
:::

缩成一点的过程中，基点走了一段$h$。沿$h$走过去、停一会儿、再原路走回来，这一趟和$\gamma$能钉着基点互相变过去。

## 常见误区

- 「$\pi_1(X,x_0)$和$\pi_1(X,x_1)$是同一个群。」不对：前者的元素是以$x_0$为:term[基点]{id="math.topology.base-point"}的:term[环路]{id="math.topology.loop"}的类，后者是以$x_1$为基点的。${x_0\ne x_1}$时，两个集合没有公共元素。有从$x_0$到$x_1$的:term[道路]{id="math.topology.path"}时，它们只是同构，靠$\beta_h$对应起来。
- 「:term[单连通]{id="math.topology.simply-connected"}的平面子集都是:term[凸集]{id="math.topology.convex-set"}。」不对：例 1 的$X$不凸，却单连通。非空凸集单连通，靠的是:term[直线同伦]{id="math.topology.straight-line-homotopy"}（straight-line homotopy）把环路收成一点。不凸时，只要:term[道路连通]{id="math.topology.path-connected"}、每条环路都有别的钉着基点的收法就行。
