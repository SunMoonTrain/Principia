---
id: math.abstract-algebra.constructibility
title: |
  尺规作图问题
goal: |
  会把尺规作图翻译成一串二次扩张，证明三等分任意角和倍立方不能用尺规完成，并判断一些正多边形作不作得出。
prerequisites: [math.abstract-algebra.field-extensions]
minutes: 92
summary: |
  可作图数的次数都是 2 的幂，所以倍立方和三等分任意角做不到。
status: reviewed
---

## 这一节要回答的问题

把一个角平分，圆规画三段弧，直尺连一条线。改成三等分呢？

两千多年里，只用圆规和直尺的作法来了一个又一个，都有毛病。1837 年，二十出头的旺策尔（Pierre Wantzel）发表了一篇论文。他说，不是还没有人想出来，是根本没有这样的作法。

作法有无穷多种，长的可以画上一万步。他一种也没有去试，怎么能替以后所有的人下结论？

## 讲解

### 先把规矩说死

「作不出」是一句很重的话。要证明它，先得说清什么叫作得出。

::anchor{id="def-straightedge-compass"}
尺规作图（straightedge-and-compass construction）：平面上开始只有两个点，它们的距离取作 1。每一步可以过两个已有的点画一条直线，或者以一个已有的点为圆心、以两个已有的点的距离为半径画一个圆，画出的线（直线或圆），每两条不同的线的交点就成了已有的点。只许做有限步。这样得到的点，连同开始的两个点，叫作作得出的点。

读法：直尺只管连线，圆规只管搬距离，新的点只从交点来。

为什么这样定？尺上没有刻度，所以量不出长度，只能从已有的点搬。「有限步」也不能省，去掉它会怎样，见第 7 题。

先画几笔试试。两个点记作$O$、$I$。各以它们为圆心、以 1 为半径画圆，两个圆交于两点。

量一量这两个交点，它们相距$\sqrt3$。连起来，连线又和$OI$交于中点，$\frac12$就有了。只画了四条线，1 以外的长度已经有了好几个。

中学里学过的几种作法，照这个规矩都走得通。这里要用两种。

- 过直线外的一点$P$作直线$l$的垂线。取$l$上两个已有的点，各以它们为圆心画过$P$的圆。两个圆的另一个交点，是$P$照着$l$翻过去的点，和$P$连线就是垂线。
- 过直线上的一点$P$作垂线。以$P$为圆心、1 为半径画圆，交直线于两点。再各以这两点为圆心、以它们的距离为半径画圆，两个圆的两个交点连成垂线。

作两次垂线，就得到过一点的平行线。

有的作法说「任取一点」。规矩里没有这一条，也用不着。真是怎样取都行，那就取一个已经作得出的点。后面会看到，坐标是有理数的点全都作得出，到处都有。

### 把点换成数

点怎样变成数？放一个坐标系：$O$是原点，$I$是$(1,0)$。横轴是直线$OI$，纵轴是过$O$的垂线。

::anchor{id="def-constructible-number"}
设$a$是实数。若${a=0}$，或者$|a|$是某两个[作得出的点](lesson:math.abstract-algebra.constructibility#def-straightedge-compass)的距离，就说$a$是:term[可作图数]{id="math.abstract-algebra.constructible-number"}（constructible number）。

读法：从长度 1 起，用尺规画得出长是$|a|$的线段。

为什么要带上 0 和负数？为的是能随便加减，也为的是能当坐标。只说长度，$\sqrt2-\sqrt3$就没有地方放。

::anchor{id="thm-constructible-point"}
**定理**　点$(a,b)$作得出，当且仅当$a$、$b$都是可作图数。

:::proof
**证明**：设$(a,b)$作得出。过它向两条轴作垂线，垂足是$(a,0)$和$(0,b)$。点本来就在轴上时，垂足就是它自己。它们到原点的距离是$|a|$和$|b|$，都是作得出的点之间的距离，两个坐标就都可作图。

反过来，设$a$、$b$都可作图。以原点为圆心、$|a|$为半径画圆，交横轴于$(a,0)$和$(-a,0)$。同样得到$(0,b)$。其中一个是 0 时，那个点就是原点，不用画圆。

过$(a,0)$作横轴的垂线，过$(0,b)$作纵轴的垂线，交点就是$(a,b)$。
:::

从现在起，「哪些点作得出」和「哪些数可作图」是同一个问题。

### 加减乘除，再加开平方

从 1 出发，能走多远？

::anchor{id="thm-constructible-field"}
**定理**　全体:term[可作图数]{id="math.abstract-algebra.constructible-number"}是$\R$的一个子:term[域]{id="math.abstract-algebra.field"}（field）。也就是说，可作图数的和、差、积、商（除数不为 0）还是可作图数。并且$a$是可作图数、${a>0}$时，$\sqrt a$也是可作图数。

:::proof
**证明**：$a$可作图，则$-a$也可作图，所以积、商、平方根只看正数就够了。设$a$、$b$是正的可作图数。

和、差：以$(a,0)$为圆心、$b$为半径画圆。它交横轴于$(a+b,0)$和$(a-b,0)$。

积，见证明后面的左图：连接$(0,1)$和$(a,0)$。过$(0,b)$作它的平行线，交横轴于$(ab,0)$。两个直角三角形相似，纵的一边从 1 变到$b$，横的一边就从$a$变到$ab$。

商：连接$(0,b)$和$(a,0)$。过$(0,1)$作它的平行线，交横轴于$(\frac ab,0)$，理由一样。

平方根，见右图：以$(-1,0)$到$(a,0)$的线段为直径画圆。圆心是$(\frac{a-1}2,0)$，半径是$\frac{a+1}2$。它交纵轴的正半轴于一点，这一点的高$h$满足

$$
h^2=\Bigl(\frac{a+1}2\Bigr)^2-\Bigl(\frac{a-1}2\Bigr)^2=a.
$$

所以${h=\sqrt a}$。
:::

![左右两幅图。左图画着横轴和纵轴，纵轴上从下往上标着 0、1、b，横轴上从左往右标着 a、ab，一条实线连接 1 和 a，另一条和它平行的强调色线连接 b 和 ab。右图是一个半圆，直径在横线上，被一点分成长 1 的左段和长 a 的右段，从这一点竖直往上到半圆的一段是强调色，标着根号 a](field-operations.svg)

左图里的$a$画成 1.5，$b$画成 2，所以$ab$在 3 处。右图里$a$画成 3，从分点竖直往上，到半圆的高是$\sqrt a$。

读法：四则运算和开平方，尺规都会做，还可以一层套一层。

1 是可作图数，加减乘除下去，有理数就都可作图。再往里开方，$\sqrt{1+\sqrt2}$也行。长得再吓人也行，只要根号都是平方根，根号里都是正数。

角也可以换成数。

::anchor{id="def-constructible-angle"}
设${0^\circ\le\theta\le180^\circ}$。若有三个[作得出的点](lesson:math.abstract-algebra.constructibility#def-straightedge-compass)$V$、$A$、$B$，$A$、$B$都不是$V$，而射线$VA$和$VB$的夹角是$\theta$，就说角$\theta$作得出。

读法：顶点作得出，两条边上也各有一点作得出。

::anchor{id="thm-constructible-angle"}
**定理**　角$\theta$作得出，当且仅当$\cos\theta$是可作图数。

:::proof
**证明**：设$\theta$作得出。在两条边上各截出长 1 的一段，两个端点的距离记作$d$，它是可作图数。由余弦定理，${\cos\theta=1-\frac{d^2}2}$，所以$\cos\theta$也可作图。

反过来，设${c=\cos\theta}$可作图。$\sqrt{1-c^2}$就可作图，点$(c,\sqrt{1-c^2})$也就作得出。从原点看它和$(1,0)$，夹角正是$\theta$。
:::

读法：画一个角，等于画它的余弦。

作得出的角可以相加、相减，也可以平分，都是中学的作法。用余弦来说，平分只多开一次平方：${\cos\frac\theta2=\sqrt{\frac{1+\cos\theta}2}}$。

[复数的 $n$ 次方根](lesson:math.complex-analysis.complex-roots)第 6 题算过，${\cos72^\circ=\frac{\sqrt5-1}4}$。所以$72^\circ$作得出，正五边形也就作得出。

### 一步最多开一次平方

四则运算和开平方都会做。还会别的吗？圆规会不会在哪个巧妙的地方，忽然画出一个立方根来？

办法再长，也是一步一步画的。所以只要盯住一步。

::anchor{id="thm-one-step"}
**定理**　设$K$是$\R$的子:term[域]{id="math.abstract-algebra.field"}，已有的点的坐标都在$K$里。只用这些点画两条不同的线（直线或圆），它们的交点的坐标，要么都在$K$里，要么都在某个$K(\sqrt d)$里，其中${d\in K}$，${d>0}$，$\sqrt d$不在$K$里。

:::proof
**证明**：过两个已有的点的直线，方程写得成${ux+vy=w}$，系数都在$K$里。圆的方程是${(x-p)^2+(y-q)^2=k}$。圆心$(p,q)$是已有的点。$k$是半径的平方，等于两个已有的点的坐标之差的平方和，所以也在$K$里。

直线和直线相交：解两个一次方程，只用四则运算，交点的坐标在$K$里。

直线和圆相交：从直线的方程解出$x$或$y$，代进圆的方程，得到系数在$K$里的二次方程。它的判别式记作$d$，有交点时${d\ge0}$。

用求根公式，两个坐标都由$K$的元素和$\sqrt d$算出来。${\sqrt d\in K}$时它们都在$K$里，不然都在$K(\sqrt d)$里。

圆和圆相交：两个方程相减，$x^2$和$y^2$都消掉，剩下一条直线，系数在$K$里。两个不同的圆有交点，圆心就不同，所以这确实是一条直线。交点也就是这条直线和其中一个圆的交点，回到上一种情形。
:::

读法：一次相交，最多逼着你开一次平方。立方根在一步里出不来。

关键在圆和圆。看着是两个二次方程，本来可能解出四次的东西。两个圆的平方项一模一样，一减就没了。这一步靠的是圆的方程的样子。

${d>0}$也不是多写的。坐标都是实数，负数的平方根进不来。

### 一串二次扩张

一步看清了，一万步也就看清了。画线本身不动数系，新的数只从交点来。每添一个交点，坐标所在的数系要么不动，要么添一个平方根。

::anchor{id="thm-constructible-tower"}
**定理**　实数$a$是:term[可作图数]{id="math.abstract-algebra.constructible-number"}，当且仅当有$\R$的一串子:term[域]{id="math.abstract-algebra.field"}${\Q=K_0\subseteq K_1\subseteq\dots\subseteq K_n}$，使${a\in K_n}$，并且每个${K_{i+1}=K_i(\sqrt{d_i})}$，其中${d_i\in K_i}$，${d_i>0}$，$\sqrt{d_i}$不在$K_i$里。${n=0}$也算，那时$a$是有理数。

:::proof
**证明**：设$a$可作图。把作图的步骤排成一列。开始的两个点，坐标在$\Q$里。

每添一个交点，由[上一条定理](lesson:math.abstract-algebra.constructibility#thm-one-step)，数系要么不变，要么添一个新的平方根。只留下真正变大的那几次，就得到一串域。

最后，$|a|$是两个点的距离，它是坐标之差的平方和再开平方。需要时再添一次。所以$|a|$在最后的域里，$a$也在。

反过来，设有这样一串。$\Q$里的数都可作图。假如$K_i$里的数都可作图，[$\sqrt{d_i}$也就可作图](lesson:math.abstract-algebra.constructibility#thm-constructible-field)。

$K_{i+1}$的每个数写得成${x+y\sqrt{d_i}}$，${x,y\in K_i}$，所以都可作图。一层一层往上，$K_n$里的数都可作图。
:::

读法：可作图数，就是从有理数起，用四则运算和开平方，在有限步里算得出的实数。开平方时，根号里总是正数或 0。

拿正五边形的边长来看。它内接于半径是 1 的圆，边长是${2\sin36^\circ=\sqrt{\frac{5-\sqrt5}2}}$。从里往外拆，就看到那一串：

$$
\Q\ \subset\ \Q(\sqrt5)\ \subset\ \Q(\sqrt5)\Bigl(\sqrt{\tfrac{5-\sqrt5}2}\Bigr).
$$

先添$\sqrt5$，再添外面那层根号，两层就到了。[域扩张与代数元](lesson:math.abstract-algebra.field-extensions)第 4 题算过，这个边长在$\Q$上是 4 次的，正好是两个 2 相乘。

几何到这里就完了。一张多复杂的图，都变成一串域，相邻两层用[次数](lesson:math.abstract-algebra.field-extensions#def-extension-degree)来量。$\sqrt{d_i}$是新添的，所以每一层的:term[扩张的次数]{id="math.abstract-algebra.extension-degree"}（degree of an extension）恰好是 2。

::anchor{id="thm-power-of-two"}
**推论**　可作图数都是:term[代数数]{id="math.abstract-algebra.algebraic-number"}（algebraic number），在$\Q$上的次数（degree）是 2 的幂（${2^0=1}$也算）。

:::proof
**证明**：取[那一串域](lesson:math.abstract-algebra.constructibility#thm-constructible-tower)。由[次数的乘法公式](lesson:math.abstract-algebra.field-extensions#thm-tower)，${[K_n:\Q]=2^n}$。$a$在$K_n$里，所以[它是代数数，次数整除$2^n$](lesson:math.abstract-algebra.field-extensions#thm-finite-algebraic)。$2^n$的正因数都是 2 的幂。
:::

读法：看一个数作不作得出，先看它满足的最低次方程是几次。3 次、5 次、6 次的，马上可以打发掉。

旺策尔就是这样替所有人下结论的。他不去看作法，只看答案。答案的次数不对，什么作法都到不了。

### 两个老问题

倍立方：给一个正方体的棱，作出另一个正方体的棱，使体积变成 2 倍。把原来的棱当作 1，要作的就是$\sqrt[3]2$。

::anchor{id="thm-doubling-cube"}
**定理（倍立方，doubling the cube）**　$\sqrt[3]2$不是:term[可作图数]{id="math.abstract-algebra.constructible-number"}。所以已知正方体的棱，不能用[尺规](lesson:math.abstract-algebra.constructibility#def-straightedge-compass)作出体积是它 2 倍的正方体的棱。

:::proof
**证明**：${x^3-2}$由:term[艾森斯坦判别法]{id="math.abstract-algebra.eisenstein-criterion"}（Eisenstein's criterion）不可约，所以$\sqrt[3]2$在$\Q$上的次数是 3。3 不是 2 的幂。
:::

读法：$\sqrt[3]2$这个长度当然有，只是一串平方根到不了它。

[不可约多项式](lesson:math.abstract-algebra.irreducibility)例 1 里，海亚姆要在四分之一圆上找一个点，并且说直尺圆规作不出来。现在也证完了。点若作得出，那里的两段长度之比$\beta$就可作图。可$\beta$是一个不可约的三次多项式的根，次数是 3。

三等分角要说得更小心。

::anchor{id="thm-trisection"}
**定理（三等分角，angle trisection）**　$60^\circ$的角作得出，$20^\circ$的角作不出。所以没有一种[尺规作图](lesson:math.abstract-algebra.constructibility#def-straightedge-compass)的办法，能把每一个给定的角三等分。

:::proof
**证明**：等边三角形作得出，$60^\circ$就作得出。

记${y=2\cos20^\circ}$。由三倍角公式，${y^3-3y-1=0}$。[域扩张与代数元](lesson:math.abstract-algebra.field-extensions)第 4 题证过，左边在$\Q$上不可约，所以$\cos20^\circ$的次数是 3，不是 2 的幂。[$20^\circ$就作不出](lesson:math.abstract-algebra.constructibility#thm-constructible-angle)。

假如有一种管得了每个角的办法。先从两个点作出$60^\circ$，再照它的办法做。两段接起来，还是从两个点出发的有限步，$20^\circ$就作出来了，矛盾。
:::

读法：定理没有说每个角都三等分不了。$90^\circ$就行，因为$30^\circ$作得出。它说的是，没有一个办法对付得了所有的角，$60^\circ$就是对付不了的一个。

一个反例就够了，这是「任意」两个字的代价。

### 化圆为方，要多等 45 年

化圆为方：给一个圆的半径，作一个正方形，面积和圆相等。半径取作 1，要作的边长是$\sqrt\pi$。

::anchor{id="thm-squaring-circle"}
**定理（化圆为方，squaring the circle）**　$\sqrt\pi$不是:term[可作图数]{id="math.abstract-algebra.constructible-number"}。所以已知圆的半径，不能用[尺规](lesson:math.abstract-algebra.constructibility#def-straightedge-compass)作出和它面积相等的正方形的边。

:::proof
**证明**：假如$\sqrt\pi$可作图，它的平方$\pi$也可作图，$\pi$就是:term[代数数]{id="math.abstract-algebra.algebraic-number"}。可是$\pi$是:term[超越数]{id="math.abstract-algebra.transcendental-number"}（transcendental number），这是林德曼（Ferdinand von Lindemann）1882 年证明的定理，这里不证。
:::

读法：$\sqrt[3]2$是次数不对。$\pi$更糟，它没有次数，多少次的有理系数方程都不满足。

旺策尔 1837 年的办法，到这里就停住了。它要先知道一个数的次数，而那时没有人知道$\pi$有没有次数。

### 正多边形

正五边形作得出，正七边形呢？

::anchor{id="def-constructible-polygon"}
设${n\ge3}$。若有某一个正$n$边形，它的顶点全是[作得出的点](lesson:math.abstract-algebra.constructibility#def-straightedge-compass)，就说正$n$边形作得出。

读法：大小、位置都不管，画得出一个就算。

中心角是$\frac{360^\circ}n$。有了正$n$边形，相邻两条边的垂直平分线交出中心，中心角就有了。有了中心角，在圆上一段一段截过去，正$n$边形也有了。所以问题又落到一个数上：$\cos\frac{2\pi}n$可不可作图。

::anchor{id="thm-prime-polygon"}
**定理**　设$p$是奇素数。则$\cos\frac{2\pi}p$在$\Q$上的次数是$\frac{p-1}2$。所以正$p$边形作得出时，${p=2^{2^m}+1}$，其中$m$是某个非负整数。

:::proof
**证明**：记${\zeta=e^{2\pi i/p}}$，它是单位根（root of unity），${\zeta^p=1}$，${\zeta\ne1}$。所以$\zeta$是${x^{p-1}+\dots+x+1}$的根。[这个多项式在$\Q$上不可约](lesson:math.abstract-algebra.irreducibility#thm-prime-cyclotomic)，于是${[\Q(\zeta):\Q]=p-1}$。

记${c=\cos\frac{2\pi}p}$，则${2c=\zeta+\zeta^{-1}}$。所以$c$在$\Q(\zeta)$里。$\zeta$又是${x^2-2cx+1}$的根，系数在$\Q(c)$里。

$\Q(c)$里都是实数，$\zeta$不是实数，所以${[\Q(\zeta):\Q(c)]=2}$。由[次数的乘法公式](lesson:math.abstract-algebra.field-extensions#thm-tower)，$c$的次数是$\frac{p-1}2$。

设正$p$边形作得出。[那么$\frac{p-1}2$是 2 的幂](lesson:math.abstract-algebra.constructibility#thm-power-of-two)，所以${p=2^k+1}$，${k\ge1}$。

还要证$k$自己是 2 的幂。不然$k$有大于 1 的奇因数$b$，写${k=ab}$。$b$是奇数时，$x+1$整除$x^b+1$。

取${x=2^a}$，得$2^a+1$整除${2^k+1=p}$。${1<2^a+1<p}$，$p$就不是素数了，矛盾。
:::

读法：边数是素数时，减去 1 必须是 2 的幂，而且指数自己也得是 2 的幂。${7-1=6}$，所以正七边形作不出。

::anchor{id="def-fermat-prime"}
形如$2^{2^m}+1$的素数（$m$是非负整数），叫作:term[费马素数]{id="math.abstract-algebra.fermat-prime"}（Fermat prime）。

读法：$m$取 0、1、2、3、4，依次是 3、5、17、257、65537，五个都是素数。

不是每个$m$都给出素数。[陪集与拉格朗日定理](lesson:math.abstract-algebra.cosets-lagrange)第 8 题说过，费马猜这样的数全是素数，欧拉发现下一个就有因数 641。到今天，人们知道的费马素数还是只有这五个。

反过来，$p$是费马素数时，正$p$边形真的作得出吗？3 和 5 早就知道。下一个是 17，两千年里没有人作出过正十七边形。

1796 年，不满 19 岁的高斯（Carl Friedrich Gauss）发现它作得出。他写出的式子是

$$
\begin{aligned}
16\cos\frac{2\pi}{17}={}&-1+\sqrt{17}+\sqrt{34-2\sqrt{17}}\\
&+2\sqrt{17+3\sqrt{17}-\sqrt{34-2\sqrt{17}}-2\sqrt{34+2\sqrt{17}}}.
\end{aligned}
$$

拿计算器按一按，两边都约是 14.92。右边只有四则运算和平方根，根号里的数都是正的。所以不用看怎么画，就知道画得出。

这个式子是怎样想到的，为什么每个费马素数都行，见[伽罗瓦基本定理](lesson:math.abstract-algebra.galois-correspondence)。边数不是素数的，也有完整的答案。

::anchor{id="thm-gauss-wantzel"}
**定理（高斯-旺策尔定理，Gauss–Wantzel theorem）**　设${n\ge3}$。正$n$边形作得出，当且仅当$n$是 2 的幂乘上若干个互不相同的费马素数。这里 2 的幂可以是 1，费马素数也可以一个都不取。

这是定理，这里不全证。高斯 1801 年的《算术研究》证了「当」的一半。「仅当」的一半，他说自己能严格证明，却没有写出来。旺策尔 1837 年的论文补上了。

「互不相同」不能省。${9=3\times3}$，3 用了两次。正九边形的中心角是$40^\circ$，平分就是$20^\circ$，所以作不出。

### 次数对了，还不够

推论只说了一个方向：可作图，次数就是 2 的幂。反过来不成立。有的实数次数是 4，尺规却作不出来，见第 6 题。

毛病在哪里？[那一串域](lesson:math.abstract-algebra.constructibility#thm-constructible-tower)要求每一层都是 2 次。次数是 4，只说总共翻了 4 倍，没有说能分成两层，一层 2 倍。第 6 题的那个数，中间就藏着一个三次方程，怎么也分不成两层。

所以这个推论只能用来说「不行」。要说「行」，得真的写出一串平方根，或者画出来。

### 换了工具，就是另一个问题

古希腊人其实三等分过角，也作出过$\sqrt[3]2$，用的是别的工具。例 2 里就有一件，是一把刻了两个点的尺。

折纸也比尺规强。1936 年，贝洛赫（Margherita Beloch）指出，折纸解得了三次方程，见第 5 题。

这些和定理不冲突。定理管的是直尺和圆规这两样，还有「有限步」。

证明的根子在[一步最多开一次平方](lesson:math.abstract-algebra.constructibility#thm-one-step)。换了工具，这一步要从头再查，也可能就不对了。

## 几何图像

![一个圆，圆心是 O。过 O 的水平直线向左伸到圆外的 C 点。一条从 C 出发的斜线先在 B 点、再在 A 点和圆相交。CB、OB、OA 三段一样长，都等于半径。C 处的角标着 θ，OA 和向右的水平半径 OE 之间的角标着 3θ](archimedes.svg)

这是例 2 要用的图。粗的一段$CB$是尺上两个刻度之间的一段，和圆的半径一样长。给定的角在圆心，图里画成$66^\circ$，$C$处的角是$22^\circ$。

## 例题

### 例 1　丢勒的正七边形

1525 年，画家丢勒（Albrecht Dürer）出了一本讲圆规和直尺的书。书里的正七边形这样作：在圆里作内接正三角形，取它边长的一半。他拿这一段当作圆内接正七边形的边。

书里的正十一边形，他写明是凑合的。正七边形，他没有这样说。它准不准？

(1) 不量，也不算小数，说明它不准。

(2) 他的边和真正的边差多少？照他的边在圆上截七段，差多少才合拢？

**为什么想到这么做**：丢勒每一步都守规矩。所以只要知道真正的正七边形作不出，他作的就不是。(2) 才需要算小数。

**推导**：(1) 7 不是:term[费马素数]{id="math.abstract-algebra.fermat-prime"}，[正七边形作不出](lesson:math.abstract-algebra.constructibility#thm-prime-polygon)。丢勒的每一个点都是尺规作出来的，所以他得到的不会是正七边形。

也可以直接看到那个三次方程。记${\zeta=e^{2\pi i/7}}$，${t=\zeta+\zeta^{-1}=2\cos\frac{2\pi}7}$。七个七次单位根之和是 0，两边除以$\zeta^3$，得

$$
(\zeta^3+\zeta^{-3})+(\zeta^2+\zeta^{-2})+(\zeta+\zeta^{-1})+1=0.
$$

${\zeta^2+\zeta^{-2}=t^2-2}$，${\zeta^3+\zeta^{-3}=t^3-3t}$。代进去：

$$
t^3+t^2-2t-1=0.
$$

[有理根只可能是$\pm1$](lesson:math.abstract-algebra.irreducibility#thm-rational-root)，代入得$-1$和 1，都不是 0。[三次的没有有理根就不可约](lesson:math.abstract-algebra.irreducibility#thm-low-degree)，所以$t$的次数是 3。

(2) 圆的半径取 1。内接正三角形的边是$\sqrt3$，一半是${\frac{\sqrt3}2\approx0.8660}$。真正的边是${2\sin\frac\pi7\approx0.8678}$，短了约千分之二。

他的一条边对着的圆心角$\alpha$，满足${2\sin\frac\alpha2=\frac{\sqrt3}2}$，所以${\alpha\approx51.318^\circ}$。七段一共约$359.22^\circ$，差$0.78^\circ$合不拢。

**这意味着什么**：半径 10 厘米的圆，七段走完，缺口大约 1.4 毫米。细心的人画完看得出来。

可是单看图，缺口也许怪笔粗，也许怪手抖。次数说的是另一回事：手再稳，也合不拢。

正五边形同样这样算，得到的是${t^2+t-1=0}$，二次的。五和七的分别，全在这里。

### 例 2　尺上刻两个点

有一部《引理集》，靠阿拉伯文传下来，归在阿基米德（Archimedes）名下，是不是他写的有争议。第 8 条说的正是三等分角。照它的意思，可以这样做。

给定锐角$\angle AOE$。以$O$为圆心画圆，$A$、$E$都取在圆上。直尺上刻两个点，它们的距离等于半径。

让尺始终过$A$，来回滑动。滑到一个刻点$B$正好在圆上，另一个刻点$C$正好在直线$EO$上，就停住。$C$要在圆外，和$E$分在圆心两边。$B$在$A$和$C$之间。

(1) 证明$C$处的角恰是$\angle AOE$的三分之一。

(2) 这和[三等分角的定理](lesson:math.abstract-algebra.constructibility#thm-trisection)矛盾吗？哪一步不合规矩？

**为什么想到这么做**：图里有三段一样长，$CB$、$BO$、$OA$都等于半径。等腰三角形带来相等的角，从$C$出发，一个一个往外传。

**推导**：(1) 记${\angle C=\theta}$。${BC=BO}$，所以${\angle BOC=\theta}$。

$\angle ABO$是三角形$BCO$的外角，等于${\theta+\theta=2\theta}$。${OA=OB}$，所以${\angle OAB=2\theta}$。

$\angle AOE$是三角形$AOC$的外角，等于不相邻的两个内角之和：

$$
\angle AOE=\angle OAB+\angle C=2\theta+\theta=3\theta.
$$

(2) 不矛盾。每条线都是直的，圆也是圆，不合规矩的是滑动这一步。

规矩里，直线要由两个已有的点定下来。这里只有$A$是已有的。$B$、$C$是尺滑到位以后才有的，靠的是两个刻点同时落到两条线上。

**这意味着什么**：两个小小的刻点，就多出了尺规没有的本事。拿$60^\circ$来做，$C$处就是准确的$20^\circ$，尺规作不出的那个角。所以没有一串[尺规的步骤](lesson:math.abstract-algebra.constructibility#thm-constructible-tower)，能代替这一次滑动。

这种滑动在古希腊有专门的名字，叫 neusis。它不是作弊，是另一件工具。

## 常见误区

- 「三等分角不可能，所以没有一个角能用尺规三等分。」$90^\circ$就能。[定理](lesson:math.abstract-algebra.constructibility#thm-trisection)说的是没有一个办法管得了所有的角。
- 「古希腊人做不出倍立方和三等分角。」他们做得出，用的是别的工具，例如带刻点的尺。做不到的是只用直尺和圆规。
- 「$\sqrt[3]2$作不出，就是说没有正好这么长的线段。」线段有，单位正方体放大到 2 倍体积，棱就是它。没有的是一套有限步的尺规作法。
- 「作不出，是因为它的小数写不完。」$\frac13$和$\sqrt2$的小数也写不完，都作得出。要看的是它满足几次方程，不是小数。
