---
id: math.analysis.parameter-integrals
title: |
  含参变量积分
goal: |
  会判断什么时候可以在积分号下求导、交换两个积分的次序，并用它算出$\int_0^{\infty}x^2e^{-ax^2}\dd x$这类积分。
prerequisites: [math.analysis.uniform-limit-theorems, math.vector-calculus.partial-derivatives, math.vector-calculus.polar-double-integrals]
minutes: 36
summary: |
  被积函数及其偏导数连续时，可以在积分号下求导、交换积分次序。
status: reviewed
---

## 这一节要回答的问题

费曼（Richard Feynman）在自传里讲过一件得意的事。他从一本微积分书里自学了一招，大学里不大教。同学算不出来的积分拿来找他，他用这一招常常就算出来了。

这一招是让积分里的一个常数动起来，再对它求导。比如由[高斯积分](lesson:math.vector-calculus.polar-double-integrals#thm-gaussian)（Gaussian integral）换元，得到

$$
\int_0^\infty e^{-ax^2}\dd x=\frac12\sqrt{\frac{\pi}{a}}\qquad(a>0).
$$

两边对$a$求导，左边把求导搬进积分号里，再变号，就是

$$
\int_0^\infty x^2e^{-ax^2}\dd x=\frac{\sqrt\pi}{4}a^{-3/2}.
$$

没有找原函数，也没有分部积分，一个新的积分就有了。

可「搬进积分号里」凭什么？求导是取极限，无穷区间上的积分也是取极限，两个极限的次序不能随便换。交换两个积分的次序，也是同一个问题。什么条件下可以放心地搬？

## 讲解

### 含参变量积分

看几个积分：

- ${\int_0^1x^y\dd x=\frac{1}{y+1}}$（${y>-1}$）
- $\int_0^\pi\sin(xy)\dd x$
- $\int_0^\infty e^{-ax^2}\dd x$（${a>0}$）

积分号里除了积分变量$x$，还有一个可以变动的量。积分的结果是这个量的函数。

::anchor{id="def-parameter-integral"}
设$f(x,y)$在矩形$[a,b]\times[c,d]$上有定义，并且对每个$y\in[c,d]$，$f(x,y)$作为$x$的函数在$[a,b]$上:term[可积]{id="math.analysis.riemann-integral"}（Riemann integrable）。函数$F(y)=\int_a^bf(x,y)\dd x$（$c\le y\le d$）叫作:term[含参变量积分]{id="math.analysis.parameter-integral"}（integral depending on a parameter），$y$叫作参变量（parameter）。积分区间是无穷区间、积分是反常积分（improper integral）时，也这样叫。

读法：先把$y$定住，对$x$积分，得到一个数。$y$变，这个数也跟着变。

为什么这样定义：很多函数本来就是由积分给出的，比如[伽马函数](lesson:math.analysis.gamma-function#def-gamma)（gamma function）。要研究它们，就得知道$F$什么时候:term[连续]{id="math.analysis.continuous-function"}（continuous）、:term[可导]{id="math.analysis.differentiable-function"}（differentiable）。

边界情况：$f$对每个变量分别连续，还保证不了$F$连续。令${f(0,y)=0}$，在${x>0}$时令

$$
f(x,y)=\frac{y}{x^2}e^{-y/x}\qquad(0\le x\le1,\ y\ge0).
$$

固定$y$，它是$x$的连续函数。固定$x$，它是$y$的连续函数。可${y>0}$时换元${u=\frac yx}$，得

$$
F(y)=\int_0^1f(x,y)\dd x=\int_y^\infty e^{-u}\dd u=e^{-y} .
$$

${y\to0^+}$时它趋于$1$，而${F(0)=0}$。所以$F$在$0$处不连续。

毛病出在$(0,0)$附近。沿直线${y=x}$走，${f(x,x)=\frac{1}{ex}}$。离原点越近，它越大，趋于无穷。作为二元函数，$f$在原点不连续。

### 连续性

从这里到「交换积分次序」那一段，都假定$f$在闭矩形${R=[a,b]\times[c,d]}$上:term[连续]{id="math.analysis.continuous-function"}。这里说的是作为二元函数连续，见[多元函数的极限与连续](lesson:math.vector-calculus.multivariable-limits#def-continuous)。

::anchor{id="thm-uniform-continuity-2d"}
**引理**　设$f$在闭矩形$R$上连续，则$f$在$R$上:term[一致连续]{id="math.analysis.uniform-continuity"}（uniform continuity）：任给$\varepsilon>0$，有$\delta>0$，使$R$里满足$|x-x'|<\delta$、$|y-y'|<\delta$的任意两点，都有$|f(x,y)-f(x',y')|<\varepsilon$。

读法：两点只要靠得够近，函数值就差得很小。「够近」是多近，整个矩形上用同一个标准。

:::proof
**证明**：照[一致连续](lesson:math.analysis.uniform-continuity#thm-heine-cantor)里:term[康托尔定理]{id="math.analysis.heine-cantor-theorem"}（Heine-Cantor theorem）的证明。

若不然，有${\varepsilon_0>0}$，对它找不到管用的$\delta$。于是对每个正整数$n$，矩形里都有两点${P_n=(x_n,y_n)}$和${Q_n=(x_n',y_n')}$。它们对应坐标之差都小于$\frac1n$，而${|f(P_n)-f(Q_n)|\ge\varepsilon_0}$。

由:term[致密性定理]{id="math.analysis.bolzano-weierstrass"}（Bolzano-Weierstrass theorem），$\{x_n\}$有:term[收敛]{id="math.analysis.convergent-sequence"}（convergent sequence）的:term[子列]{id="math.analysis.subsequence"}（subsequence）。只看这些下标，$\{y_n\}$又有收敛的子列。于是有一串下标$n_k$，使$P_{n_k}$趋于某个点$P$。$R$包括边界在内，所以$P$仍在$R$里。

$Q_{n_k}$和$P_{n_k}$越来越近，所以也趋于$P$。$f$在$P$处连续，所以${f(P_{n_k})-f(Q_{n_k})\to0}$。这和差的绝对值不小于$\varepsilon_0$矛盾。
:::

::anchor{id="thm-parameter-continuous"}
**定理 1**　设$f$在$R$上连续，则$F(y)=\int_a^bf(x,y)\dd x$在$[c,d]$上连续。

读法：$y$变一点点，整条曲线${z=f(x,y)}$只动一点点，曲线下的面积也就只变一点点。

:::proof
**证明**：取定${y_0\in[c,d]}$。任给${\varepsilon>0}$，取引理里的$\delta$。${|y-y_0|<\delta}$时，对每个$x$都有${|f(x,y)-f(x,y_0)|<\varepsilon}$。这个差在长$b-a$的区间上积分，由[估值的引理](lesson:math.analysis.ftc-proof#thm-integral-bounds)，

$$
|F(y)-F(y_0)|=\Bigl|\int_a^b\bigl(f(x,y)-f(x,y_0)\bigr)\dd x\Bigr|\le(b-a)\varepsilon .
$$

$\varepsilon$是任意的，所以$F$在$y_0$处连续。
:::

为什么想到这么做：只要${f(x,y)-f(x,y_0)}$对所有$x$同时很小，它的积分就小。「对所有$x$同时」正是一致连续给的。边界情况里的例子，在$(0,0)$附近做不到这一点。

### 积分号下求导

::anchor{id="thm-leibniz-rule"}
**定理 2**　设$f$和偏导数（partial derivative）$\frac{\partial f}{\partial y}$都在$R$上:term[连续]{id="math.analysis.continuous-function"}，则$F(y)=\int_a^bf(x,y)\dd x$在$[c,d]$上:term[可导]{id="math.analysis.differentiable-function"}，并且$F'(y)=\int_a^b\frac{\partial f}{\partial y}(x,y)\dd x$。这叫作:term[积分号下求导]{id="math.analysis.differentiation-under-integral"}（differentiation under the integral sign）。

读法：有限区间上，函数和偏导数都连续，就可以放心地把求导搬进积分号里。端点$c$、$d$处的导数指单侧导数。

:::proof
**证明**：任给${\varepsilon>0}$，对$\frac{\partial f}{\partial y}$取引理里的$\delta$。取定$y$。设${0<|h|<\delta}$，并且$y+h$也在$[c,d]$里。

固定$x$。由:term[拉格朗日中值定理]{id="math.analysis.mean-value-theorem"}（mean value theorem），有介于$y$和$y+h$之间的$\eta$，使

$$
\frac{f(x,y+h)-f(x,y)}{h}=\frac{\partial f}{\partial y}(x,\eta) .
$$

$\eta$可以随$x$变，但${|\eta-y|<\delta}$。所以右边和$\frac{\partial f}{\partial y}(x,y)$相差小于$\varepsilon$。左边减去$\frac{\partial f}{\partial y}(x,y)$，得到$x$的连续函数，它的绝对值处处小于$\varepsilon$。对$x$积分，

$$
\Bigl|\frac{F(y+h)-F(y)}{h}-\int_a^b\frac{\partial f}{\partial y}(x,y)\dd x\Bigr|\le(b-a)\varepsilon .
$$

$\varepsilon$是任意的，所以差商（difference quotient）趋于这个积分。
:::

为什么想到这么做：$F$的差商，是$f$的差商对$x$的积分。中值定理把被积函数换成偏导数在附近某点的值。:term[一致连续]{id="math.analysis.uniform-continuity"}保证它对所有$x$同时接近$\frac{\partial f}{\partial y}(x,y)$，几何图像画的就是这件事。由定理 1，这样得到的$F'$还是连续的。

### 交换积分次序

::anchor{id="thm-fubini-rectangle"}
**定理 3**　设$f$在$R$上:term[连续]{id="math.analysis.continuous-function"}，则$\int_c^d\Bigl(\int_a^bf(x,y)\dd x\Bigr)\dd y=\int_a^b\Bigl(\int_c^df(x,y)\dd y\Bigr)\dd x$。

读法：矩形上的连续函数，先对$x$积还是先对$y$积，结果一样。

:::proof
**证明**：让上限$d$动起来。对${t\in[c,d]}$，令${g(x,t)=\int_c^tf(x,y)\dd y}$，再令

$$
\varphi(t)=\int_c^t\Bigl(\int_a^bf(x,y)\dd x\Bigr)\dd y,\qquad\psi(t)=\int_a^bg(x,t)\dd x .
$$

先求$\varphi'$。由定理 1，$\varphi$的内层积分是$y$的连续函数。由:term[微积分基本定理]{id="math.analysis.fundamental-theorem-of-calculus"}（fundamental theorem of calculus），${\varphi'(t)=\int_a^bf(x,t)\dd x}$。

再求$\psi'$。同样由微积分基本定理，${\frac{\partial g}{\partial t}=f(x,t)}$，它在$R$上连续。$g$也在$R$上连续（理由见下）。由定理 2，${\psi'(t)=\int_a^bf(x,t)\dd x}$。

所以${\varphi'=\psi'}$。又${\varphi(c)=\psi(c)=0}$，所以${\varphi(d)=\psi(d)}$，这就是要证的等式。

最后补上$g$的连续性。由[最值定理](lesson:math.vector-calculus.multivariable-limits#thm-extreme-value)（extreme value theorem），$|f|$在$R$上有最大值，记作$M$。于是

$$
\begin{aligned}
|g(x,t)-g(x_0,t_0)|&\le\Bigl|\int_c^t\bigl(f(x,y)-f(x_0,y)\bigr)\dd y\Bigr|\\
&\quad+\Bigl|\int_{t_0}^tf(x_0,y)\dd y\Bigr| .
\end{aligned}
$$

任给${\varepsilon>0}$，取引理里的$\delta$。${|x-x_0|<\delta}$时，第一项不超过$(d-c)\varepsilon$。第二项不超过$M|t-t_0|$。所以$(x,t)\to(x_0,t_0)$时，右边趋于$0$。
:::

为什么想到这么做：两边都看成右端点的函数，再比较导数。导数处处相同、起点的值也相同的两个函数相等。

[二重积分](lesson:math.vector-calculus.double-integrals#thm-fubini)里的富比尼定理（Fubini's theorem）说过，连续函数的两种累次积分（iterated integral）相等。那里只讲了道理，这里补上了证明。$f$在矩形上不连续时会怎样，见第 4 题。

### 无穷区间

无穷区间上的:term[含参变量积分]{id="math.analysis.parameter-integral"}${F(y)=\int_a^\infty f(x,y)\dd x}$，是有限积分${F_n(y)=\int_a^nf(x,y)\dd x}$在${n\to\infty}$时的:term[极限]{id="math.analysis.sequence-limit"}（limit of a sequence，lim）。定理 1、2 用在每个$F_n$上，再把极限搬过去。

搬的时候要管住远处的尾巴，光看被积函数处处很小不够。

看$[0,+\infty)$上的一列函数。第$n$个在$[0,n]$上等于$\frac1n$，别处是零。它们:term[一致收敛]{id="math.analysis.uniform-convergence"}（uniform convergence）于$0$，积分却都是$1$。面积摊得又薄又远，每一点处都看不出来。

办法是找一个积分有限的函数$g$，把所有的尾巴一起压住。

::anchor{id="thm-leibniz-improper"}
**定理 4**　设$f$和$\frac{\partial f}{\partial y}$在$[a,+\infty)\times[c,d]$上:term[连续]{id="math.analysis.continuous-function"}，对每个$y\in[c,d]$，$\int_a^\infty f(x,y)\dd x$收敛；又有$[a,+\infty)$上的连续函数$g$，使$\bigl|\frac{\partial f}{\partial y}(x,y)\bigr|\le g(x)$，并且$\int_a^\infty g(x)\dd x$收敛。则${F(y)=\int_a^\infty f(x,y)\dd x}$在$[c,d]$上:term[可导]{id="math.analysis.differentiable-function"}，$F'(y)=\int_a^\infty\frac{\partial f}{\partial y}(x,y)\dd x$。

读法：无穷区间上要多一个条件。偏导数的绝对值要被一个和$y$无关、积分有限的函数压住。

:::proof
**证明**：对整数${n>a}$，令${F_n(y)=\int_a^nf(x,y)\dd x}$。由定理 2 和定理 1，${F_n'(y)=\int_a^n\frac{\partial f}{\partial y}(x,y)\dd x}$，它是连续函数。

由反常积分的[比较判别法](lesson:math.calculus.improper-integrals#thm-improper-comparison)（comparison test），积分${G(y)=\int_a^\infty\frac{\partial f}{\partial y}(x,y)\dd x}$绝对收敛（absolutely convergent），因而收敛。并且

$$
|G(y)-F_n'(y)|=\Bigl|\int_n^\infty\frac{\partial f}{\partial y}(x,y)\dd x\Bigr|\le\int_n^\infty g(x)\dd x .
$$

右边和$y$无关，并且趋于$0$。所以$F_n'$在$[c,d]$上一致收敛于$G$。又对每个$y$都有${F_n(y)\to F(y)}$。由[一致收敛与极限交换](lesson:math.analysis.uniform-limit-theorems#thm-derivative-interchange)的定理 3，$F$可导，${F'=G}$。
:::

为什么想到这么做：无穷区间切成有限段和尾巴。有限段上用定理 2。不论$y$是多少，尾巴都不超过同一个$\int_n^\infty g(x)\dd x$，这就是一致收敛。找不到这样的$g$时会出什么事，见第 7 题。

## 几何图像

:::anim{component="function-plot"}
range: { x: [0, 4], y: [-0.85, 0.1] }
functions:
  - expr: "-x^2 * exp(-x^2)"
    label: |
      偏导数$y=\frac{\partial f}{\partial y}(x,1)=-x^2e^{-x^2}$
  - expr: "(exp(-(1 + h) * x^2) - exp(-x^2)) / h"
    label: |
      差商$y=\frac{f(x,1+h)-f(x,1)}{h}$
sliders:
  - name: h
    min: -0.9
    max: 1.9
    step: 0.2
    default: 0.9
    label: |
      增量$h$
:::

这是定理 2 证明里的那一步，取${f(x,y)=e^{-yx^2}}$，${y=1}$。对每个$h$，差商是$x$的函数。拖动$h$，让它靠近$0$，差商的曲线整条贴向偏导数，最宽的缝也趋于$0$。这就是:term[一致收敛]{id="math.analysis.uniform-convergence"}的样子。

在有限区间上，缝窄了，两块面积之差就小，求导就搬得进积分号。这里的区间是$[0,+\infty)$，光有这一条还不够。远处的尾巴要靠定理 4 里的$g$压住，例 2 就来找这个$g$。

## 例题

### 例 1　用交换积分次序算积分

设$0<a<b$，求$\int_0^1\frac{x^b-x^a}{\ln x}\dd x$。

**为什么想到这么做**：被积函数的原函数不是初等函数（elementary function），直接积不出来。可它本身就是一个积分，是$x^y$在区间$[a,b]$上对$y$积分的结果。写成累次积分以后换个次序，内层就好积了。

**推导**：对${0<x<1}$，

$$
\int_a^bx^y\dd y=\Bigl[\frac{x^y}{\ln x}\Bigr]_{y=a}^{y=b}=\frac{x^b-x^a}{\ln x} .
$$

它在两端也有极限。${x\to0^+}$时趋于$0$。${x\to1^-}$时趋于$b-a$。补上这两个值以后连续，所以原来的积分是普通的积分。

${0<x\le1}$时令${f(x,y)=x^y}$，又令${f(0,y)=0}$。由${y\ge a}$，得${0\le x^y\le x^a}$。右边和$y$无关，${x\to0^+}$时趋于$0$。

因此$f$在$[0,1]\times[a,b]$上:term[连续]{id="math.analysis.continuous-function"}。由定理 3，

$$
\begin{aligned}
\int_0^1\frac{x^b-x^a}{\ln x}\dd x&=\int_0^1\Bigl(\int_a^bx^y\dd y\Bigr)\dd x\\
&=\int_a^b\Bigl(\int_0^1x^y\dd x\Bigr)\dd y\\
&=\int_a^b\frac{\dd y}{y+1}=\ln\frac{b+1}{a+1}.
\end{aligned}
$$

比如${a=1}$、${b=2}$时，积分是${\ln\frac32\approx0.405}$。原函数不是初等函数，这个定积分却有很简单的值。

### 例 2　$\int_0^\infty x^2e^{-ax^2}\dd x$

设$a>0$，求$\int_0^\infty x^2e^{-ax^2}\dd x$。

**为什么想到这么做**：$e^{-ax^2}$对$a$求偏导再变号，正好是$x^2e^{-ax^2}$。而$\int_0^\infty e^{-ax^2}\dd x$已知。只要定理 4 的条件成立，对$a$求导就行。

**推导**：取${0<c<a<d}$，在$[0,+\infty)\times[c,d]$上令${f(x,y)=e^{-yx^2}}$。它的偏导数是${\frac{\partial f}{\partial y}=-x^2e^{-yx^2}}$，两者都:term[连续]{id="math.analysis.continuous-function"}。${y\ge c}$，所以

$$
\Bigl|\frac{\partial f}{\partial y}\Bigr|\le x^2e^{-cx^2}=g(x) .
$$

再看$g$的积分是不是有限。由[微分中值定理](lesson:math.calculus.mean-value-theorem)第 5 题的${e^u\ge1+u}$，${v>0}$时${e^{v/2}>\frac v2}$。平方，得${e^{-v}<\frac4{v^2}}$。

取${v=cx^2}$，得${g(x)<\frac{4}{c^2x^2}}$。和$\frac1{x^2}$比较，就知道$\int_0^\infty g(x)\dd x$收敛。

$f$的积分也收敛：${x\ge1}$时${e^{-yx^2}\le g(x)}$。定理 4 的条件齐了。${F(y)=\int_0^\infty e^{-yx^2}\dd x=\frac{\sqrt\pi}{2}y^{-1/2}}$:term[可导]{id="math.analysis.differentiable-function"}，并且

$$
\int_0^\infty x^2e^{-ax^2}\dd x=-F'(a)=\frac{\sqrt\pi}{4}a^{-3/2}.
$$

开头那一招在这里站得住，靠的是$g$。$y$在$a$附近怎么变，偏导数的尾巴都被同一个$g$压着。

$a$变成原来的$4$倍，钟形曲线${y=e^{-ax^2}}$在横向缩成一半，面积是原来的一半。这里还多一个因子$x^2$，横向缩成一半，它又缩成四分之一。所以这个积分只有原来的八分之一，和$a^{-3/2}$对得上。

## 常见误区

- 「被积函数对每个变量分别:term[连续]{id="math.analysis.continuous-function"}，:term[含参变量积分]{id="math.analysis.parameter-integral"}就连续。」不对，讲解里的边界情况就是反例。定理 1 要的是二元连续。
- 「积分号下总能求导。」要看条件。有限区间上，定理 2 要$f$和偏导数都连续。无穷区间上，定理 4 还要一个积分收敛的$g$压住偏导数。
- 「交换两个积分的次序不改变结果。」$f$在闭矩形上连续时，才有定理 3 的保证。第 4 题的函数在一个角上无界，定理 3 就管不到它。
