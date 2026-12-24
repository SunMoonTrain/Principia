---
id: math.topology.metric-spaces
title: |
  度量空间
goal: |
  会验证度量的公理，并写出$\R^n$、离散度量、上确界度量等例子里的开球。
prerequisites: [math.analysis.completeness, math.logic-sets.functions, math.linear-algebra.dot-product]
minutes: 41
summary: |
  度量非负、对称、满足三角不等式，距离为$0$当且仅当两点重合。
status: reviewed
---

## 这一节要回答的问题

线路有时会把 0 传成 1，把 1 传成 0。为了防错，把 0 发成 000，把 1 发成 111。有一次收到了 010，中间一定出过错。

已知三位里至多错一位，原来发的是哪一串？会不会有一种收到的串，两边都说得通？

要答得干净，先得说清两串 0、1 相距多远。两个函数之间，能不能也这样说？要让这样的「距离」用起来像距离，究竟要它满足哪几条？

## 讲解

### 度量

数轴上两点的距离是$|x-y|$，平面上两点的距离由勾股定理算出。算法不同，推理时用到的却总是同样几条：

- 距离不是负数，只有同一点到自己的距离是$0$。
- 来回一样远。
- 绕道不会更近。

::anchor{id="def-metric"}
设$X$是集合，${d:X\times X\to\R}$是映射（map）。如果对任意${x,y,z\in X}$都有：(1) ${d(x,y)\ge0}$，并且${d(x,y)=0}$当且仅当${x=y}$；(2) ${d(x,y)=d(y,x)}$；(3) ${d(x,z)\le d(x,y)+d(y,z)}$，就说$d$是$X$上的一个:term[度量]{id="math.topology.metric"}（metric，也叫距离函数），$X$连同$d$叫作:term[度量空间]{id="math.topology.metric-space"}（metric space，也叫距离空间），记作$(X,d)$。$d(x,y)$叫作$x$到$y$的距离（distance），(3) 叫作:term[三角不等式]{id="math.topology.triangle-inequality"}（triangle inequality）。

读法：三条公理（axiom）依次就是前面的三句话。(3) 的右边，是从$x$绕到$y$、再到$z$。

为什么这样定义：这三条是各种距离共有的，又够用。以后讲:term[开集]{id="math.topology.open-set"}（open set）、:term[收敛]{id="math.topology.convergent-sequence"}（convergence）、:term[完备]{id="math.topology.complete-metric-space"}（completeness），用到距离时都只用它们。所以一件事证一次，就对每种距离都成立。

最要紧的是 (3)。两点离第三点都不到$\varepsilon$，彼此就不到$2\varepsilon$。开头的问题也靠它，见例 1。

记号上有两个约定。$d(x,y)$是$d((x,y))$的简写，见[映射](lesson:math.logic-sets.functions)。只说「度量空间$X$」时，$d$由上下文定。

$\R$上的$|x-y|$是度量。(3) 就是[极限的运算法则与夹逼定理](lesson:math.calculus.limit-laws)里「距离不超过两个距离之和」那一步。以后说度量空间$\R$，不加说明都取它。

别的领域里也有这样的距离。[复平面](lesson:math.complex-analysis.complex-numbers#def-complex-plane)（complex plane）上是$|z-w|$。变分法比较两个:term[容许函数]{id="math.calculus-of-variations.admissible-function"}（admissible function）的[远近](lesson:math.calculus-of-variations.functionals#def-variational-problem)，用的式子也满足这三条。

反例：$(x-y)^2$满足 (1)、(2)，不满足 (3)。取${x=0}$、${y=1}$、${z=2}$。这时${(x-z)^2=4}$，可${(x-y)^2+(y-z)^2=2}$。绕道反而更近了，所以它不是度量。

由 (3) 还能推出一个常用的不等式。移项得${d(x,z)-d(y,z)\le d(x,y)}$。对调$x$、$y$，得${d(y,z)-d(x,z)\le d(x,y)}$。合起来就是

$$
|d(x,z)-d(y,z)|\le d(x,y) .
$$

读法：从$x$挪到$y$，到别处的距离至多变$d(x,y)$这么多。

### 几种度量

用勾股定理算的距离，坐标多了照样写。

::anchor{id="def-euclidean-metric"}
对$\R^n$的点${x=(x_1,\dots,x_n)}$、${y=(y_1,\dots,y_n)}$，令${d_2(x,y)=\sqrt{\sum_{i=1}^n(x_i-y_i)^2}}$，$d_2$叫作$\R^n$上的:term[欧几里得度量]{id="math.topology.euclidean-metric"}（Euclidean metric，也叫欧氏度量）。

它就是线性代数里向量的长度$|\mathbf x-\mathbf y|$，那里把点写成粗体的向量。以后说:term[度量空间]{id="math.topology.metric-space"}$\R^n$，不加说明都取$d_2$。边界情况：${n=1}$时，它就是$|x-y|$。

::anchor{id="thm-euclidean-metric"}
**定理**　${d_2(x,y)=\sqrt{\sum_{i=1}^n(x_i-y_i)^2}}$是$\R^n$上的:term[度量]{id="math.topology.metric"}。

:::proof
**证明**：平方和不是负数，只有每一项都是$0$时才是$0$，所以 (1) 成立。对调$x$、$y$，各项的平方不变，所以 (2) 成立。

证 (3)。记${u_i=x_i-y_i}$，${v_i=y_i-z_i}$，则${x_i-z_i=u_i+v_i}$。把$(u_1,\dots,u_n)$、$(v_1,\dots,v_n)$看成向量，由柯西-施瓦茨不等式（Cauchy-Schwarz inequality，见[点积、长度与夹角](lesson:math.linear-algebra.dot-product#thm-cauchy-schwarz)），

$$
\sum_iu_iv_i\le\sqrt{\sum_iu_i^2}\,\sqrt{\sum_iv_i^2} .
$$

于是

$$
\begin{aligned}
\sum_i(u_i+v_i)^2&=\sum_iu_i^2+2\sum_iu_iv_i+\sum_iv_i^2\\
&\le\Bigl(\sqrt{\sum_iu_i^2}+\sqrt{\sum_iv_i^2}\Bigr)^2 .
\end{aligned}
$$

两边开平方，就是${d_2(x,z)\le d_2(x,y)+d_2(y,z)}$。
:::

读法：不管有多少个坐标，照勾股定理算的距离都守「绕道不会更近」。

同一个集合可以有不同的度量。$\R^n$上还有两种常用的：

- ${d_1(x,y)=\sum_{i=1}^n|x_i-y_i|}$，把各个坐标的差全加起来。在平面上，就像沿着横平竖直的街道走。
- ${d_\infty(x,y)=\max_{1\le i\le n}|x_i-y_i|}$，只看差得最多的那个坐标。

它们也是度量，(1)、(2) 显然。证 (3)，先看一个坐标：

$$
|x_i-z_i|\le|x_i-y_i|+|y_i-z_i| .
$$

对$d_1$，把$n$个坐标的不等式相加。对$d_\infty$，右边不超过${d_\infty(x,y)+d_\infty(y,z)}$，左边再取最大的那一个。

::anchor{id="thm-metric-compare"}
**定理**　对$\R^n$中任意两点$x$、$y$，都有${d_\infty(x,y)\le d_2(x,y)\le d_1(x,y)\le n\,d_\infty(x,y)}$，即${\max_i|x_i-y_i|\le\sqrt{\sum_i(x_i-y_i)^2}\le\sum_i|x_i-y_i|\le n\max_i|x_i-y_i|}$。

:::proof
**证明**：$d_2$的平方里有最大的那个$|x_i-y_i|^2$，别的项都不是负数，所以${d_\infty\le d_2}$。

$d_1$的平方展开，是$d_2^2$加上一些非负的项，所以${d_2\le d_1}$。

$d_1$的每一项都不超过$d_\infty$，一共$n$项。所以${d_1\le n\,d_\infty}$。
:::

读法：三种距离互相管得住。任取两种，一种至多是另一种的$n$倍。

只分「同」和「不同」，也是一种距离。

::anchor{id="def-discrete-metric"}
在集合$X$上规定：${x=y}$时${d(x,y)=0}$，${x\ne y}$时${d(x,y)=1}$。这个$d$叫作$X$上的:term[离散度量]{id="math.topology.discrete-metric"}（discrete metric）。

它是度量，(1)、(2) 显然。(3) 的左边不超过$1$。右边小于$1$只有${x=y=z}$一种情形，这时左边也是$0$，所以 (3) 成立。

读法：不同的点彼此都一样远，谁也不挨着谁。

为什么要有它：任何集合都能这样变成度量空间。关于度量空间的一句话，要是对它不成立，就不能由三条公理推出来。所以常先拿它试一试。边界情况：$\R$配上它，和$\R$配上$|x-y|$，是两个不同的度量空间。

两个函数相距多远，看它们差得最多的地方。

::anchor{id="def-sup-metric"}
设$S$是非空集合。$S$上像集（range）有上界（upper bound）也有下界（lower bound）的实函数（${S\to\R}$的映射）之间，${d_\infty(f,g)=\sup_{x\in S}|f(x)-g(x)|}$叫作:term[上确界度量]{id="math.topology.sup-metric"}（sup metric），$\sup$是上确界（supremum）。

读法：把两条图像上下比，看落差能大到多少。落差不一定有最大的一个，所以用上确界，不用最大值。

为什么要有上下界：度量的值要是实数。$f$、$g$的像集都有上下界时，${|f(x)-g(x)|\le|f(x)|+|g(x)|}$，各点的差就有上界。$S$又不是空集，由确界原理（least-upper-bound property），上确界存在。反例：$\R$上的函数$x$和常数$0$，相差没有上界。

它是度量。各点的$|f(x)-g(x)|$都不是负数，上确界是$0$，就是处处${f(x)=g(x)}$，所以 (1) 成立。(2) 显然。证 (3)，对每一点${x\in S}$，

$$
\begin{aligned}
|f(x)-h(x)|&\le|f(x)-g(x)|+|g(x)-h(x)|\\
&\le d_\infty(f,g)+d_\infty(g,h) .
\end{aligned}
$$

最后一项和$x$无关，是左边各数的一个上界，上确界$d_\infty(f,h)$不超过它。

${S=\{1,\dots,n\}}$时，函数就是$\R^n$的点，上确界度量就是前面的$d_\infty$。数学分析把这个距离叫作:term[上确界距离]{id="math.analysis.uniform-distance"}（uniform distance），记作$\|f-g\|_\infty$。那里允许取$+\infty$，所以还不是度量。

### 子空间与开球

:term[度量空间]{id="math.topology.metric-space"}的一部分，照用原来的距离，也是度量空间。三条公理对所有的点成立，对一部分点当然也成立。

::anchor{id="def-subspace"}
设$(X,d)$是度量空间，${A\subseteq X}$。对${x,y\in A}$令${d_A(x,y)=d(x,y)}$，即$d_A$是$d$在${A\times A}$上的限制（restriction）。$A$配上$d_A$，叫作$X$的:term[子空间]{id="math.topology.subspace"}（subspace）。

读法：点少了，留下的点之间的距离一点没变。

为什么起名：以后$\Q$、区间、圆周都这样当作度量空间。边界情况：把单位圆周当作$\R^2$的子空间，看$(1,0)$与$(-1,0)$。它们的距离是弦长$2$，不是弧长$\pi$。

::anchor{id="def-open-ball"}
设$(X,d)$是度量空间，${x\in X}$，${r>0}$。集合${B(x,r)=\{y\in X:d(x,y)<r\}}$叫作以$x$为中心、$r$为半径的:term[开球]{id="math.topology.open-ball"}（open ball）。

读法：离$x$不到$r$的点，全部收在一起。

为什么这样定义：「离$x$不到$r$」写成集合，才好说包含、相交。恰好等于$r$的点不取，里面每一点就都还有余地，见[开集与闭集](lesson:math.topology.open-closed-sets)。

$\R$里${B(x,r)=(x-r,x+r)}$，就是数学分析的$r$邻域（neighborhood）。平面上，$d_2$、$d_1$、$d_\infty$的开球分别是圆盘、菱形、正方形，见几何图像。

开球只由空间自己的点组成。设${x\in A}$。子空间$A$里以$x$为中心的开球，是原空间的开球落在$A$里的部分。它写成${B(x,r)\cap A}$，例如$[0,1]$里${B(0,\frac12)=[0,\frac12)}$。

:term[离散度量]{id="math.topology.discrete-metric"}下，${B(x,\frac12)=\{x\}}$，${B(x,2)=X}$。$\Z$作为$\R$的子空间，也有${B(n,\frac12)=\{n\}}$。[实数的完备性](lesson:math.analysis.completeness)第 7 题说$\Z$是「离散」的，说的就是这个样子。

:term[上确界度量]{id="math.topology.sup-metric"}下，$B(f,r)$里的函数，图像整个落在$f$上下各宽$r$的带子里。反过来不一定。

在$[0,1)$上取${f(x)=0}$、${g(x)=x}$。每一点都有${|g(x)|<1}$，图像在上下各宽$1$的带子里。可${d_\infty(f,g)=1}$，所以${g\notin B(f,1)}$。

## 几何图像

![三个坐标系，各画一个以原点为中心、半径为 1 的开球，边线都是虚线、里面涂淡色：左边 d₁ 的是顶点在坐标轴上的菱形；中间 d₂ 的是圆盘，里面用细虚线画出左边的菱形；右边 d∞ 的是边平行于坐标轴的正方形，里面用细虚线画出中间的圆](unit-balls.svg)

$\R^2$上三种:term[度量]{id="math.topology.metric"}的:term[开球]{id="math.topology.open-ball"}$B(0,1)$，这里$0$是原点。从左到右是${|x_1|+|x_2|<1}$、${x_1^2+x_2^2<1}$、${\max\{|x_1|,|x_2|\}<1}$，边线上的点都不取。

细虚线是左邻那一幅的边：菱形在圆盘里，圆盘在正方形里。这是因为${d_\infty\le d_2\le d_1}$，距离算得越小，离原点不到$1$的点越多。

:::anim{component="function-plot"}
range: { x: [0, 6.3], y: [-2.1, 2.1] }
functions:
  - expr: "sin(x)"
    label: |
      $y=\sin x$
  - expr: "sin(x) + r"
    label: |
      $y=\sin x+r$
  - expr: "sin(x) - r"
    label: |
      $y=\sin x-r$
  - expr: "sin(x) + 0.4*sin(3*x)"
    label: |
      $y=\sin x+0.4\sin3x$
sliders:
  - name: r
    min: 0.2
    max: 1
    step: 0.1
    default: 0.6
    label: |
      $r$
:::

蓝色是$\R$上的函数${f(x)=\sin x}$，橙、绿两条夹出它上下各宽$r$的带子。紫色是${g(x)=\sin x+0.4\sin3x}$。:term[上确界度量]{id="math.topology.sup-metric"}下，${d_\infty(f,g)=0.4}$。拖动$r$看三种情形：

- ${r>0.4}$时，$g$整个在带子里，${g\in B(f,r)}$。
- ${r=0.4}$时，$g$碰到了带子的边，已经不在$B(f,0.4)$里。
- $r$更小时，$g$有几截跑到带子外面。

## 例题

### 例 1　两串 0、1 的距离

$X$由长为$3$的 0、1 串组成。两串$x$、$y$不相同的位置的个数，记作$d(x,y)$。证明$d$是:term[度量]{id="math.topology.metric"}，并写出:term[开球]{id="math.topology.open-ball"}$B(000,2)$。再回答开头的问题：发出的是 000 或 111，至多错一位，收到 010，发的是哪一串？

**为什么想到这么做**：(1)、(2) 直接看得出。(3) 比的是位置的个数，一位一位地比。「至多错一位」就是收到的串离发出的串不到$2$，正好是一个开球。

**推导**：先证$d$是度量。个数不是负数，没有一位不同就是${x=y}$，(1) 成立。(2) 显然。

证 (3)，看$x$、$z$不同的每一位。$y$在这一位上至少和其中一个不同，所以这一位在$d(x,y)$或$d(y,z)$里也数了一次。$d(x,z)$数到的每一位都这样，所以${d(x,z)\le d(x,y)+d(y,z)}$。

${d(000,x)<2}$，就是$x$至多有一位不是 0。$B(111,2)$同样写。于是

$$
\begin{aligned}
B(000,2)&=\{000,100,010,001\},\\
B(111,2)&=\{111,011,101,110\}.
\end{aligned}
$$

010 在前一个里，不在后一个里，所以发的是 000。

这两个开球没有公共点，照公理 (3) 就看得出。要是有公共点$x$，就有${d(000,111)\le d(000,x)+d(x,111)\le1+1}$。可 000 和 111 三位都不同，距离是$3$。

所以至多错一位时，不会有哪一串两边都说得通。错了两位就不行了：000 错成 110，会被认成 111。

这个$d$叫作汉明距离（Hamming distance）。1950 年，汉明（Richard Hamming）在讲纠错码的论文里用了它。把串看成$\R^3$的点，它就是$d_1$在这八个点上的限制。

### 例 2　带子里的水平线

在$[0,1]$上取${f(x)=x}$。求它到常数函数$c$的距离$d_\infty(f,c)$，并写出:term[上确界度量]{id="math.topology.sup-metric"}下:term[开球]{id="math.topology.open-ball"}$B(f,r)$里的常数函数。

**为什么想到这么做**：$|x-c|$是数轴上$x$到$c$的距离。$x$取遍$[0,1]$时，最远的总是某个端点。求出距离以后再和$r$比，开球要严格小于。

**推导**：${0\le x\le1}$，所以${-c\le x-c\le1-c}$。$|x-c|$就不超过$|c|$、$|1-c|$中较大的一个。这个值在${x=0}$或${x=1}$时取到。所以

$$
d_\infty(f,c)=\max\{|c|,|1-c|\} .
$$

它小于$r$，就是${|c|<r}$且${|1-c|<r}$。两个条件合起来，就是${1-r<c<r}$。

- ${r\le\frac12}$时，没有这样的$c$，$B(f,r)$里没有常数函数。
- ${r>\frac12}$时，$B(f,r)$里的常数函数就是${1-r<c<r}$的那些。

意思是说，用一条水平线代替$f$，最大的误差至少是$\frac12$。线画在正中间，即${c=\frac12}$时，误差最小。

## 常见误区

- 「:term[开球]{id="math.topology.open-ball"}总是圆的，里面总有无穷多个点。」不对：平面上$d_1$的开球是菱形。:term[离散度量]{id="math.topology.discrete-metric"}下，$B(x,\frac12)$只有一个点。
- 「:term[子空间]{id="math.topology.subspace"}里的距离，要沿着子空间走着量。」不对：子空间照用原来的距离，圆周上两点的距离是弦长。
- 「${d(x,z)\le d(x,y)+d(y,z)}$要求$y$在另外两点之间。」不对：$y$是任意一点，这一条说的正是绕道不会更近。
- 「英文都叫 metric，相对论的度规也是:term[度量]{id="math.topology.metric"}。」不对：用:term[闵可夫斯基度规]{id="physics.special-relativity.minkowski-metric"}（Minkowski metric）算出的是「长度的平方」。不同的两点之间，它可以是$0$，也可以是负数。这样开不出满足 (1) 的距离，见[四维矢量与闵可夫斯基度规](lesson:physics.special-relativity.four-vectors)。
