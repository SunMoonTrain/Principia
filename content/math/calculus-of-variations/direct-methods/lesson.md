---
id: math.calculus-of-variations.direct-methods
title: |
  直接方法与里茨近似
goal: |
  会用里茨方法在有限维函数空间里近似求解变分问题，并知道极小值不一定能取到。
prerequisites: [math.calculus-of-variations.euler-lagrange, math.linear-algebra.linear-systems, math.analysis.subsequences]
minutes: 40
summary: |
  极小值不一定取得到；里茨方法用有限个基函数求近似，给出上界。
status: reviewed
---

## 这一节要回答的问题

帆船没法正对着风走，只能偏开一个角度，左一段右一段地走之字。设想一段顶风的航道：斜着走最快，正中间的水流最顺，离正中越远越吃亏。不计掉头的损失，哪条航线最好？

一条也没有：不管给出哪条航线，总能找到更好的。可是推导:term[欧拉-拉格朗日方程]{id="math.calculus-of-variations.euler-lagrange-equation"}（Euler–Lagrange equation）时，先假定了最好的那一条存在。怎样判断它在不在？它明明在、方程却解不出来时，又怎样把它近似地算出来？

## 讲解

### 极小化序列

这一节说的极小值，都指:term[泛函]{id="math.calculus-of-variations.functional"}（functional）$J$在全部:term[容许函数]{id="math.calculus-of-variations.admissible-function"}（admissible function）里的最小值。取到它的容许函数叫极小值点。只和附近的函数比的局部极小值，这里不谈。

设$J$在容许函数中有下界，它的下确界（infimum）记作$m$。按下确界的定义（见[实数的完备性](lesson:math.analysis.completeness#def-infimum)），对每个正整数$k$，都有容许函数$y_k$满足

$$
m\le J[y_k]<m+\frac1k .
$$

::anchor{id="def-minimizing-sequence"}
设泛函$J$有下界，下确界是$m$。使${J[y_k]\to m}$的一列容许函数$y_1,y_2,\dots$，叫作$J$的:term[极小化序列]{id="math.calculus-of-variations.minimizing-sequence"}（minimizing sequence）。

读法：$J$的值要多接近下确界，就能有多接近。至于函数本身收不收敛，定义不管。

为什么这样定义：它总是存在，上面就造出了一个，用不着先知道极小值点在不在。有极小值点$y^*$时，常数序列${y_k=y^*}$就是一个。

反过来就不一定。只看函数值的话，极小化序列可以不收敛。就算收敛，极限也可以不是极小值点（例 2）。

边界情况：$J$没有下界时${m=-\infty}$，谈不上极小值。下面都假定$J$有下界。

### 直接方法

::anchor{id="def-direct-method"}
不经过:term[欧拉-拉格朗日方程]{id="math.calculus-of-variations.euler-lagrange-equation"}，而是从:term[极小化序列]{id="math.calculus-of-variations.minimizing-sequence"}出发，证明极小值点存在或者把它近似算出来，这类办法叫作:term[直接方法]{id="math.calculus-of-variations.direct-method"}（direct method）。

为什么这样定义：一元函数的最小值就可以这样找。设$f$在闭区间上连续，分三步走：

1. 取一列$x_k$，使${f(x_k)\to\inf f}$。
2. 由[致密性定理](lesson:math.analysis.subsequences#thm-bolzano-weierstrass)（Bolzano–Weierstrass theorem），它有收敛的子列（subsequence）${x_{k_j}\to x^*}$。
3. 由连续性，${f(x^*)=\inf f}$，最小值取到了。

边界情况：搬到函数上，三步变成取极小化序列、挑收敛的子列、说明极限合用。「合用」是说，极限是:term[容许函数]{id="math.calculus-of-variations.admissible-function"}，并且$J$在那里不比$m$大。后两步都可能失败。第二步怎样失败，留给第 7 题。

第三步失败的方式有两种：

- 极限不是容许函数。[第一变分与欧拉-拉格朗日方程](lesson:math.calculus-of-variations.euler-lagrange)的第 6 题里，${J[y]=\int_{-1}^{1}x^2y'^2\,\dd x}$，$\frac{\arctan kx}{\arctan k}$组成极小化序列。它趋向一个在${x=0}$处跳跃的函数，连连续都谈不上。
- $J$在极限处「跳上去」。例 2 的锯齿函数（zigzag function）趋于零函数，$J$在那里的值却远大于下确界。

什么时候能成功？设被积函数$F(x,y,p)$对$p$是凸（convex）的，即${F_{pp}\ge0}$。再设$|p|$大时$F$增长得足够快。例如有正数$\alpha$和常数$\beta$，使${F\ge\alpha p^2-\beta}$处处成立。

可以证明，这时在适当放宽的函数类里，极小值点存在。前面两个例子各缺一个条件。$x^2p^2$对$p$是凸的，可它在${x=0}$处恒为零，根本不增长。例 2 的${(p^2-1)^2+y^2}$增长得很快，在${p=0}$附近却不是凸的。

这套理论是希尔伯特（David Hilbert）等人在 20 世纪初发展的，为的是给:term[狄利克雷原理]{id="math.calculus-of-variations.dirichlet-principle"}（Dirichlet principle）打下基础。它要用到泛函分析（functional analysis），这里不展开。

### 里茨方法

:term[直接方法]{id="math.calculus-of-variations.direct-method"}的第一步可以具体地做：在一族便于计算的函数里求$J$的最小值。先取一个满足边界条件的$y_0$，再取若干个在两端为零的基函数（basis function）$\varphi_1,\dots,\varphi_N$，它们的导数都连续。然后只在下面这样的函数中比较：

$$
y=y_0+c_1\varphi_1+\dots+c_N\varphi_N .
$$

这时$J$成了$N$个数$c_1,\dots,c_N$的函数。令它对各个$c_i$的偏导数（partial derivative）为零，就得到最小值点满足的方程。

::anchor{id="def-ritz-method"}
设$y_0$满足边界条件，$\varphi_1,\dots,\varphi_N$在两端为零。在形如$y_0+\sum_{i=1}^Nc_i\varphi_i$的函数中求$J$的最小值，用它近似原来的问题，这种办法叫作:term[里茨方法]{id="math.calculus-of-variations.ritz-method"}（Ritz method）。

读法：不在全部:term[容许函数]{id="math.calculus-of-variations.admissible-function"}里找最好的，只在几个现成函数的组合里找最好的。

为什么这样定义：在更小的范围里求最小值，结果不会更小，所以里茨方法给出的$J$值是$m$的上界。每加一个基函数，范围变大，上界只降不升。

基函数选得合适时，里茨方法的最小值点就组成一个:term[极小化序列]{id="math.calculus-of-variations.minimizing-sequence"}。「合适」是说，个数越来越多时，它们的组合能连同导数一起任意逼近容许函数。在$[0,1]$上，两列函数$x^k(1-x)$和$\sin k\pi x$都做得到，这里不证。其中$k$取遍正整数。

边界情况：下确界取不到时，里茨方法的$J$值照样可以降向$m$。近似函数却不会收敛到极小值点，因为根本没有极小值点。

最常用的是二次:term[泛函]{id="math.calculus-of-variations.functional"}

$$
J[y]=\int_a^b\bigl(p\,y'^2+q\,y^2-2fy\bigr)\dd x .
$$

$p$、$q$、$f$是给定的连续函数。这里的$p(x)$是系数，不是$F(x,y,p)$的第三个变量。

两端都为零时取${y_0=0}$，$J$是$c_1,\dots,c_N$的二次函数。令偏导数为零，得到线性方程组（system of linear equations）

$$
\sum_{j=1}^NA_{ij}c_j=b_i ,\qquad i=1,\dots,N .
$$

它的系数是

$$
A_{ij}=\int_a^b\bigl(p\,\varphi_i'\varphi_j'+q\,\varphi_i\varphi_j\bigr)\dd x ,\qquad b_i=\int_a^bf\varphi_i\,\dd x .
$$

$A$是对称的，即${A_{ij}=A_{ji}}$。当${p>0}$、${q\ge0}$，各个基函数又线性无关时，方程组有唯一解，证明见第 6 题。那里证出的正定性还说明，这个解确实使$J$最小。

这样，解微分方程（differential equation）的问题变成了解线性方程组，后者可以交给计算机。

[瑞利商与特征值的变分刻画](lesson:math.calculus-of-variations.rayleigh-quotient)里用:term[试探函数]{id="math.calculus-of-variations.trial-function"}（trial function）估计特征值（eigenvalue）。那也是在一族函数里求最小值，得到的同样是上界。

## 几何图像

:::anim{component="function-plot"}
range: { x: [0, 1], y: [-0.005, 0.07] }
functions:
  - expr: "x - sinh(x)/sinh(1)"
    label: |
      精确解$x-\frac{\sinh x}{\sinh1}$
  - expr: "sum(k, 1, N, 2*(-1)^(k+1)/(k*pi*(k^2*pi^2+1))*sin(k*pi*x))"
    label: |
      里茨近似$\sum_{k=1}^Nc_k\sin k\pi x$
sliders:
  - name: N
    min: 1
    max: 6
    step: 1
    default: 1
    label: |
      基函数的个数$N$
:::

第一幅图是例 1 的:term[泛函]{id="math.calculus-of-variations.functional"}，:term[里茨方法]{id="math.calculus-of-variations.ritz-method"}的基函数取正弦函数$\sin k\pi x$，${k=1,\dots,N}$。这些正弦函数在$[0,1]$上两两正交（orthogonal）：${i\ne j}$时${\int_0^1\sin i\pi x\,\sin j\pi x\,\dd x=0}$。它们的导数也两两正交。所以方程组是对角的，系数可以直接写出：

$$
c_k=\frac{2(-1)^{k+1}}{k\pi(k^2\pi^2+1)} .
$$

${N=1}$时近似曲线左右对称，精确解的最高点却偏右。把$N$加大，两条曲线很快就分不清了。

:::anim{component="function-plot"}
range: { x: [0, 1], y: [-0.05, 0.55] }
functions:
  - expr: "1/(2*m) - abs(mod(x, 1/m) - 1/(2*m))"
    label: |
      锯齿函数$y_m$
sliders:
  - name: m
    min: 1
    max: 10
    step: 1
    default: 2
    label: |
      齿数$m$
:::

第二幅图是例 2 的锯齿函数$y_m$，尖角没有磨圆，这里$m$是齿数。斜率在$1$和$-1$之间来回切换，每个齿高$\frac1{2m}$。

齿越密，$y_m$越贴近零函数，$J[y_m]$越接近下确界$0$。可是零函数的$J$值是$1$。

## 例题

### 例 1　一项里茨近似

一根张紧的弦，两端固定在同一高度，贴在弹性的垫子上，受横向的压力，越往右压得越重。张力和垫子的弹性系数都取$1$，压力取$x$，$y$沿压力的方向量。挠度很小时，弦平衡的形状使下面的$J$最小：

$$
J[y]=\int_0^1\bigl(y'^2+y^2-2xy\bigr)\dd x ,\qquad y(0)=y(1)=0 .
$$

用:term[里茨方法]{id="math.calculus-of-variations.ritz-method"}求它的近似极小值点，基函数只取${\varphi_1=x(1-x)}$，并和精确解比较。

**为什么想到这么做**：这是二次:term[泛函]{id="math.calculus-of-variations.functional"}，${p=q=1}$，${f=x}$。只有一个基函数时，方程组只剩一个方程${A_{11}c_1=b_1}$。

它的:term[欧拉-拉格朗日方程]{id="math.calculus-of-variations.euler-lagrange-equation"}是${-y''+y=x}$，精确解可以用:term[双曲函数]{id="math.calculus.hyperbolic-functions"}（hyperbolic function）${\sinh x=\frac{e^x-e^{-x}}{2}}$写出，正好用来检验。

**推导**：两个系数是

$$
\begin{aligned}
A_{11}&=\int_0^1\bigl((1-2x)^2+x^2(1-x)^2\bigr)\dd x=\frac13+\frac1{30}=\frac{11}{30} ,\\
b_1&=\int_0^1x^2(1-x)\,\dd x=\frac1{12} .
\end{aligned}
$$

所以${c_1=\frac{5}{22}}$，近似解是$\frac{5}{22}x(1-x)$。代回去，$J$的近似最小值是${-\frac{b_1^2}{A_{11}}=-\frac{5}{264}\approx-0.01894}$。

可以验证${y=x-\frac{\sinh x}{\sinh1}}$满足方程和边界条件。把$J[y+\eta]$展开，多出的二次项不小于零，所以它确实使$J$最小。最小值是${\frac{\cosh1}{\sinh1}-\frac43\approx-0.02030}$，比近似值小，和「里茨方法给出上界」一致。

再比一比弦在几处的偏移：

| $x$ | $\frac14$ | $\frac12$ | $\frac34$ |
| --- | --- | --- | --- |
| 近似解 | 0.0426 | 0.0568 | 0.0426 |
| 精确解 | 0.0350 | 0.0566 | 0.0503 |

只用一个基函数，已经抓住了弦的大致形状，中点处几乎一样。两边就差得多：压力右边重，弦该往右偏，左右对称的$x(1-x)$做不到。要更准，得加不对称的基函数。

### 例 2　取不到的下确界

回到开头的帆船。$x$沿航道量，全程从$0$到$1$。$y$是偏离正中的距离，一条航线的代价设成

$$
J[y]=\int_0^1\bigl((y'^2-1)^2+y^2\bigr)\dd x ,\qquad y(0)=y(1)=0 .
$$

第一项在斜率是$\pm1$（斜着走）时为$0$，正对着风走时为$1$。真的帆船正对着风走不动，这里只算它很吃亏。第二项是偏离正中的代价。

证明$J$的下确界是$0$，但没有:term[容许函数]{id="math.calculus-of-variations.admissible-function"}取到它。

**为什么想到这么做**：${J\ge0}$。第一项要小，$y'$得接近$\pm1$。第二项要小，$y$得接近$0$。两个要求互相拉扯，用许多很小的锯齿可以兼顾。

**推导**：取第二幅图里的锯齿函数$y_m$，把尖角磨圆一点，使导数连续。第一项只在磨圆的小段上不为零，在那里也不超过$1$。小段的总长可以任意短，所以第一项的积分可以任意小。

第二项在磨圆以前是${\int_0^1y_m^2\,\dd x=\frac{1}{12m^2}}$，磨圆对它的影响也可以任意小。所以磨得足够少时${J[y_m]\to0}$，$y_m$是:term[极小化序列]{id="math.calculus-of-variations.minimizing-sequence"}，下确界是$0$。

再看取不取得到。假如某个容许函数使${J[y]=0}$，被积函数连续、非负，只能处处为零。于是${y\equiv0}$，又有${y'^2\equiv1}$，矛盾。所以下确界取不到。

回到开头的问题：不管给出哪条航线，它的代价都大于$0$，总有足够密的之字比它更省。所以最好的航线不存在。真的帆船每次掉头都要损失速度，把这笔损失算进去，就不会是掉头越多越好了。

从:term[直接方法]{id="math.calculus-of-variations.direct-method"}看，失败的是第三步。锯齿函数的最大值$\frac1{2m}$趋于零，它们的极限是零函数。可${J[0]=1}$，$J$在极限处「跳上去」了。

原因在被积函数：$(p^2-1)^2$在${p=0}$附近不是凸的。斜率在$\pm1$之间来回切换，比一直取它们的平均值$0$更省。这和[第二变分与勒让德条件](lesson:math.calculus-of-variations.second-variation)的例 2 是同一个现象。

## 常见误区

- 「:term[泛函]{id="math.calculus-of-variations.functional"}有下界，极小值就一定取得到。」有下界只保证有下确界，例 2 的下确界就取不到。
- 「:term[极小化序列]{id="math.calculus-of-variations.minimizing-sequence"}的函数值收敛了，极限就是极小值点。」例 2 的锯齿函数趋于$0$，${J[0]=1}$却比下确界$0$大得多。
- 「基函数越多，:term[里茨方法]{id="math.calculus-of-variations.ritz-method"}算出的近似函数一定越接近极小值点。」加基函数只保证$J$值不升。例 2 根本没有极小值点。有极小值点时，基函数也要选得合适：例 1 里要是只用左右对称的，加多少个也得不到偏右的精确解。
- 「里茨方法只能用多项式作基函数。」在两端为零、导数连续、积分算得出来的函数都行，几何图像里用的就是正弦函数。
