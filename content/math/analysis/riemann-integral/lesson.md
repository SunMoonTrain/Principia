---
id: math.analysis.riemann-integral
title: |
  黎曼积分与达布和
goal: |
  会用上和与下和定义黎曼积分，并用「上和与下和之差可以任意小」判断函数可积。
prerequisites: [math.analysis.completeness, math.calculus.definite-integral]
minutes: 36
summary: |
  用上和、下和夹住积分；两者之差能任意小，函数就可积。
status: reviewed
---

## 这一节要回答的问题

$[0,1]$上处处等于$0$的函数，图像下面的面积是$0$。把其中一点的函数值改成$1$，图像上只是冒出一个孤零零的点，面积应当还是$0$。

再多改一些，把所有有理数处的函数值都改成$1$。这时面积是多少？

微积分里，定积分是黎曼和（Riemann sum）在:term[分割]{id="math.analysis.partition"}（partition）越来越细时的极限。对改过的函数，每一段都挑有理数，和总是$1$。每一段都挑无理数，和总是$0$。

能不能撇开挑点这件事，把积分说清楚？又怎样判断一个函数有没有积分？

## 讲解

### 分割、上和与下和

::anchor{id="def-darboux-sums"}
设$f$在$[a,b]$上:term[有界]{id="math.analysis.bounded-function"}（bounded function），即有$K$使所有$x\in[a,b]$都满足$|f(x)|\le K$。有限个点$a=x_0<x_1<\cdots<x_n=b$叫作$[a,b]$的一个:term[分割]{id="math.analysis.partition"}（partition），记作$P$，第$i$个小区间$[x_{i-1},x_i]$的长度记作$\Delta x_i$。记$M_i$、$m_i$为$f$在第$i$个小区间上的:term[上确界]{id="math.analysis.supremum"}（supremum，sup）和:term[下确界]{id="math.analysis.infimum"}（infimum，inf），称$U(f,P)=\sum_{i=1}^nM_i\Delta x_i$为$f$关于$P$的:term[上和]{id="math.analysis.upper-sum"}（upper sum），$L(f,P)=\sum_{i=1}^nm_i\Delta x_i$为:term[下和]{id="math.analysis.lower-sum"}（lower sum）。

读法：上和是各段以上确界为高的矩形面积之和，下和以下确界为高。$f$取负值时，面积带符号。

为什么这样定义：不管每一段里挑哪个点$\xi_i$，都有

$$
m_i\le f(\xi_i)\le M_i .
$$

所以黎曼和总夹在下和与上和之间。这两个和只随分割变，和挑点无关，它们是黎曼和在这个分割下能逼近的最小、最大的数。

$M_i$、$m_i$的存在靠:term[确界原理]{id="math.analysis.supremum-principle"}（least-upper-bound property），这正是要求$f$有界的原因。

边界情况：${0<x\le1}$时${f(x)=\frac1x}$，另外规定${f(0)=0}$。这个函数在$[0,1]$上无界。不管怎么分割，$f$在含$0$的那一段上都没有:term[上界]{id="math.analysis.upper-bound"}（upper bound）。$M_1$不存在，上和也就无从谈起。

### 加细

::anchor{id="def-refinement"}
如果:term[分割]{id="math.analysis.partition"}$P^*$包含$P$的所有分点，就说$P^*$是$P$的:term[加细]{id="math.analysis.refinement"}（refinement）。

读法：加细只许添点，不许挪点。

为什么这样定义：这样一来，原来的每一段或者不动，或者被切成几段，新旧两个和可以一段一段地比。

边界情况：每一段都更短，不一定是加细。$\{0,\frac12,1\}$和$\{0,\frac13,\frac23,1\}$谁也不是谁的加细，因为分点挪了位置。把两者的分点合起来，得$\{0,\frac13,\frac12,\frac23,1\}$，它是两者共同的加细。

::anchor{id="thm-refinement"}
**定理 1**　设$f$在$[a,b]$上:term[有界]{id="math.analysis.bounded-function"}。(1) 若$P^*$是$P$的加细，则$L(f,P)\le L(f,P^*)\le U(f,P^*)\le U(f,P)$。(2) 对任意两个分割$P$、$Q$，都有$L(f,P)\le U(f,Q)$。

:::proof
**证明**：(1) 先看只添一个点$t$的情形，设它落在第$i$段里，别的段都不变。在更小的集合上取:term[下确界]{id="math.analysis.infimum"}，只会不变或变大。所以切出来的两段上，下确界都不小于$m_i$。它们对:term[下和]{id="math.analysis.lower-sum"}的贡献加起来，不小于

$$
m_i(t-x_{i-1})+m_i(x_i-t)=m_i\Delta x_i .
$$

所以下和不减。同理:term[上和]{id="math.analysis.upper-sum"}不增。添多个点时，一个一个地添。

中间的${L(f,P^*)\le U(f,P^*)}$，是因为每一段上${m_i\le M_i}$。

(2) 把$P$和$Q$的分点合起来，得到$P\cup Q$，它同时是两者的加细。由 (1)，

$$
L(f,P)\le L(f,P\cup Q)\le U(f,P\cup Q)\le U(f,Q) .
$$
:::

读法：添了分点，下和不会变小，上和不会变大。不管各用哪个分割，下和总不超过上和。

### 黎曼积分

由定理 1，每个:term[下和]{id="math.analysis.lower-sum"}都不超过任何一个:term[上和]{id="math.analysis.upper-sum"}。所以下和有:term[上界]{id="math.analysis.upper-bound"}，上和有下界（lower bound）。由:term[确界原理]{id="math.analysis.supremum-principle"}，所有下和有:term[上确界]{id="math.analysis.supremum"}，所有上和有:term[下确界]{id="math.analysis.infimum"}。

::anchor{id="def-upper-lower-integral"}
设$f$在$[a,b]$上:term[有界]{id="math.analysis.bounded-function"}，$P$取遍$[a,b]$的所有:term[分割]{id="math.analysis.partition"}。$\underline I=\sup_PL(f,P)$叫作$f$在$[a,b]$上的下积分（lower integral），$\overline I=\inf_PU(f,P)$叫作$f$在$[a,b]$上的上积分（upper integral）。

读法：下积分是下和能从下面逼到的最高处，上积分是上和能从上面压到的最低处。

总有${\underline I\le\overline I}$。任取一个分割$Q$，$U(f,Q)$是所有下和的上界，所以它不小于$\underline I$。这对每个$Q$都成立，$\underline I$就是所有上和的一个下界。$\overline I$是最大的下界，所以不小于$\underline I$。

::anchor{id="def-riemann-integral"}
如果$\underline I=\overline I$，就说有界函数$f$在$[a,b]$上:term[可积]{id="math.analysis.riemann-integral"}（Riemann integrable），这个公共值叫作$f$在$[a,b]$上的黎曼积分（Riemann integral），记作$\int_a^bf(x)\dd x$。

读法：从下面逼和从上面压，挤到同一个数，这个数就是积分。

为什么这样定义：积分应当不小于每一个下和，不大于每一个上和。曲边梯形的面积也是这样夹在里外两组矩形之间的。从下积分到上积分，中间的数都满足这个要求。两者相等时，这样的数只有一个，积分才定得下来。

黎曼和呢？对可积的$f$，可以取一个分割，使上和、下和都离积分很近。这时不管怎样挑点，黎曼和都夹在中间，也离积分很近。这和微积分里的定义是不是一回事，见第 7 题。

边界情况：有界的函数不一定可积。开头改过的那个函数就是这样，它叫狄利克雷函数（Dirichlet function），记作$D(x)$。$x$是有理数时它取$1$，是无理数时取$0$。

任何一个小区间里，既有有理数也有无理数。所以每一段上都有${M_i=1}$，${m_i=0}$。不管怎样分割，上和都是$1$，下和都是$0$。

所以上积分是$1$，下积分是$0$。$D$在$[0,1]$上有界，却不可积。

这回答了开头的问题：照这个定义，那块面积定不下来。从$0$到$1$的每个数，都不小于所有的下和、不大于所有的上和，没有理由挑其中的哪一个。

### 可积准则

::anchor{id="thm-integrability-criterion"}
**定理 2**　:term[有界函数]{id="math.analysis.bounded-function"}$f$在$[a,b]$上:term[可积]{id="math.analysis.riemann-integral"}，当且仅当任给$\varepsilon>0$，都有:term[分割]{id="math.analysis.partition"}$P$使$U(f,P)-L(f,P)<\varepsilon$。这叫作:term[可积准则]{id="math.analysis.integrability-criterion"}（Riemann's criterion）。

读法：可积，就是:term[上和]{id="math.analysis.upper-sum"}与:term[下和]{id="math.analysis.lower-sum"}能挤得要多近有多近。

:::proof
**证明**：先设条件成立。对每个分割$P$，

$$
L(f,P)\le\underline I\le\overline I\le U(f,P) ,
$$

所以${0\le\overline I-\underline I\le U(f,P)-L(f,P)}$。右边可以小于任何正数，所以${\overline I=\underline I}$。

反过来，设$f$可积，积分是$I$。任给${\varepsilon>0}$，$I-\frac\varepsilon2$不是下和的:term[上界]{id="math.analysis.upper-bound"}，$I+\frac\varepsilon2$不是上和的下界。所以有分割$P_1$、$P_2$，使

$$
L(f,P_1)>I-\frac\varepsilon2,\qquad U(f,P_2)<I+\frac\varepsilon2 .
$$

取${P=P_1\cup P_2}$。由定理 1，换成$P$以后，下和不减，上和不增，两个不等式都还成立。相减得${U(f,P)-L(f,P)<\varepsilon}$。
:::

为什么它有用：按定义判断可积，要对所有分割取:term[上确界]{id="math.analysis.supremum"}、:term[下确界]{id="math.analysis.infimum"}。有了准则，只要对每个$\varepsilon$找出一个够好的分割。

::anchor{id="def-oscillation"}
$f$在第$i$段上的上确界与下确界之差$M_i-m_i$，叫作$f$在这一段上的振幅（oscillation）。

读法：振幅说的是，$f$的值在这一段里上下差多少。段里任意两点的函数值，相差都不超过它。

为什么看振幅：上和与下和之差可以写成

$$
U(f,P)-L(f,P)=\sum_{i=1}^n(M_i-m_i)\Delta x_i .
$$

准则要的，正是各段的振幅乘段长，加起来能任意小。$f$在一段上起伏得小，这一段的贡献就小。

边界情况：狄利克雷函数在每一段上的振幅都是$1$。这个和总等于区间的长度，怎么分割都小不下去。

## 几何图像

:::anim{component="function-plot"}
range: { x: [0, 1], y: [0, 1.05] }
functions:
  - expr: "x^2"
    label: |
      $y=x^2$
  - expr: "(min(floor(k * x) + 1, k) / k)^2"
    label: |
      上和的矩形顶边
  - expr: "(min(floor(k * x), k - 1) / k)^2"
    label: |
      下和的矩形顶边
sliders:
  - name: k
    min: 1
    max: 40
    step: 1
    default: 4
    label: |
      等分的段数$k$
:::

把$[0,1]$等分成$k$段。$x^2$递增，每一段上的:term[上确界]{id="math.analysis.supremum"}在右端点取到，:term[下确界]{id="math.analysis.infimum"}在左端点取到。

上面的台阶是:term[上和]{id="math.analysis.upper-sum"}那些矩形的顶边，下面的台阶是:term[下和]{id="math.analysis.lower-sum"}的。两条台阶之间的面积，就是上和与下和之差。

拖动滑块把$k$调大，两条台阶都贴近曲线，中间的面积趋于$0$。这就是:term[可积准则]{id="math.analysis.integrability-criterion"}在说的事。要这块面积小于给定的数，$k$该取多大，见第 3 题。

![左：分割 {0, 0.5, 1} 下 f(x) = 0.2 + 4x(1 − x) 的上和、下和矩形；右：添一个分点 0.25 以后，上和变小、下和变大](refinement.svg)

空心矩形对应上和，实心矩形对应下和。

添上分点$0.25$，左边那一段被切成两段。上和从$1.2$降到$1.1375$。下和从$0.2$升到$0.3875$。这就是定理 1 的 (1)。

右边那一段没动，它的两个矩形也没变。

## 例题

### 例 1　$f(x)=x$在$[0,b]$上可积，积分是$\frac{b^2}{2}$

设${b>0}$，用:term[上和]{id="math.analysis.upper-sum"}与:term[下和]{id="math.analysis.lower-sum"}证明这个结论。

**为什么想到这么做**：$f$递增，每一段上的:term[上确界]{id="math.analysis.supremum"}、:term[下确界]{id="math.analysis.infimum"}就是右端点、左端点的值。:term[分割]{id="math.analysis.partition"}取等分，上和、下和都是等差数列求和，算得出来。先用:term[可积准则]{id="math.analysis.integrability-criterion"}说明:term[可积]{id="math.analysis.riemann-integral"}，再由「积分夹在上和、下和之间」定出它的值。

**推导**：取$n$等分的分割$P_n$，分点是${x_i=\frac{ib}n}$。这时${M_i=x_i}$，${m_i=x_{i-1}}$，每段长$\frac bn$，

$$
\begin{aligned}
U(f,P_n)&=\sum_{i=1}^n\frac{ib}{n}\cdot\frac bn=\frac{b^2}{n^2}\cdot\frac{n(n+1)}{2}=\frac{b^2}{2}+\frac{b^2}{2n},\\
L(f,P_n)&=\sum_{i=1}^n\frac{(i-1)b}{n}\cdot\frac bn=\frac{b^2}{2}-\frac{b^2}{2n} .
\end{aligned}
$$

两者之差是$\frac{b^2}n$。任给${\varepsilon>0}$，由:term[阿基米德性质]{id="math.analysis.archimedean-property"}（Archimedean property）取正整数${n>\frac{b^2}\varepsilon}$，差就小于$\varepsilon$。由准则，$f$可积。

设积分是$I$。它夹在每一对上和、下和之间，所以对每个$n$都有

$$
\Bigl|I-\frac{b^2}{2}\Bigr|\le\frac{b^2}{2n} .
$$

$n$可以任意大，所以${I=\frac{b^2}2}$。

图像下面是一个三角形，底和高都是$b$，面积正是$\frac{b^2}2$。新的定义和原来的面积对得上。

### 例 2　只在一点不为零的函数

设$c\in[a,b]$，$f(c)=1$，其余点上$f=0$。证明$f$在$[a,b]$上:term[可积]{id="math.analysis.riemann-integral"}，积分是$0$。

**为什么想到这么做**：每一段上都有$f$等于$0$的点，:term[下和]{id="math.analysis.lower-sum"}总是$0$。:term[上和]{id="math.analysis.upper-sum"}里只有含$c$的那一两段不为零。把它们取得很短，上和就很小。

**推导**：$f$处处不小于$0$，每一段上又都有等于$0$的点。所以下确界都是$0$，下和总是$0$。

任给${\varepsilon>0}$，取一个:term[分割]{id="math.analysis.partition"}，使含$c$的段总长小于$\varepsilon$。$c$是中间的分点时，这样的段有两个，否则只有一个。

这些段上${M_i=1}$，其余段上${M_i=0}$。所以${U(f,P)<\varepsilon}$，它与下和之差也小于$\varepsilon$。由:term[可积准则]{id="math.analysis.integrability-criterion"}，$f$可积。

积分不小于下和$0$，又小于任何正数$\varepsilon$，只能是$0$。

这就是开头说的，冒出一个孤零零的点，面积还是$0$。结合第 5 题的线性性，还能多说一句。改动一个函数在有限个点上的值，不改变它可不可积，也不改变积分。

## 常见误区

- 「:term[可积]{id="math.analysis.riemann-integral"}，就是有一个:term[分割]{id="math.analysis.partition"}使:term[上和]{id="math.analysis.upper-sum"}等于:term[下和]{id="math.analysis.lower-sum"}。」不对，要的只是两者之差能任意小。例 1 的$f$可积，可它在每一段上的振幅都是正的，不管怎样分割，上和都大于下和。
- 「上和用的是每一段上的最大值。」不对，用的是:term[上确界]{id="math.analysis.supremum"}，最大值不一定取得到。设${0\le x<1}$时${f(x)=x}$，另外规定${f(1)=0}$。它在$\bigl[\frac12,1\bigr]$上的上确界是$1$，却没有一点取到$1$。
- 「每一段都更短，上和就更小。」不一定，换成:term[加细]{id="math.analysis.refinement"}，才保证上和不增。

  看只在$\frac13$处取$1$、别处取$0$的函数。$\{0,\frac12,1\}$的上和是$\frac12$。$\{0,\frac13,\frac23,1\}$每段更短，上和却是$\frac23$。这是因为$\frac13$同时属于两段。
