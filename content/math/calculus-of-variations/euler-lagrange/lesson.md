---
id: math.calculus-of-variations.euler-lagrange
title: |
  第一变分与欧拉-拉格朗日方程
goal: |
  会由第一变分为零推出欧拉-拉格朗日方程，并用它求简单泛函的极值曲线。
prerequisites: [math.calculus-of-variations.functionals, math.calculus.integration-by-parts, math.vector-calculus.multivariable-chain-rule]
minutes: 35
summary: |
  光滑的局部极值满足欧拉-拉格朗日方程$F_y-\dv{}{x}F_{y'}=0$。
status: reviewed
---

## 这一节要回答的问题

地震波在地下传播，一般越深跑得越快。设想一个简化的模型：波速和深度成正比。波从地下的$A$传到$B$，$B$浅一些，但不在正上方。走直线路最短，是不是也最省时间？

这又是在许多条曲线里挑一条。[泛函与变分问题](lesson:math.calculus-of-variations.functionals)把:term[泛函]{id="math.calculus-of-variations.functional"}（functional）沿一个方向化成了一元函数${\Phi(\varepsilon)=J[y+\varepsilon\eta]}$。如果对每个方向都有${\Phi'(0)=0}$，能推出$y$满足什么方程？

## 讲解

### 第一变分

下面总设$J[y]=\int_a^bF(x,y,y')\,\dd x$，其中$F(x,y,p)$有连续的二阶偏导数（partial derivative）。:term[容许函数]{id="math.calculus-of-variations.admissible-function"}（admissible function）$y$有连续的二阶导数（second derivative）。

再取一个函数$\eta$，它在$[a,b]$上有连续导数，两端为零。这样${y+\varepsilon\eta}$满足同样的端点条件。

::anchor{id="def-first-variation"}
设$y$是:term[泛函]{id="math.calculus-of-variations.functional"}$J$的容许函数，$\eta$在$[a,b]$上有连续导数、两端为零。${\delta J[y;\eta]=\dv{}{\varepsilon}J[y+\varepsilon\eta]\Big|_{\varepsilon=0}}$叫作$J$在$y$处沿$\eta$的:term[第一变分]{id="math.calculus-of-variations.first-variation"}（first variation），不必写明$\eta$时简写成$\delta J$。

读法：把曲线沿$\eta$的方向稍稍推一点，$J$一开始变化得有多快。

为什么这样定义：它就是$\Phi'(0)$。对整个函数求导，化成了对一个数$\varepsilon$求导，只用到一元微积分。在局部极值处，由费马定理（Fermat's theorem），对每个$\eta$都有${\delta J=0}$。

边界情况：反过来不成立，就像$x^3$在$0$处导数为零，却不取极值。取$J[y]=\int_0^1y'^3\,\dd x$，端点条件是${y(0)=y(1)=0}$。在${y=0}$处，每个方向都有${\delta J=0}$。但是沿${\eta=x(1-x)^2}$推，

$$
J[\varepsilon\eta]=\varepsilon^3\int_0^1\eta'^3\,\dd x=\frac{2}{35}\varepsilon^3 ,
$$

它随$\varepsilon$的正负变号，所以${y=0}$处不是极值。

### 算出第一变分

写出${\Phi(\varepsilon)=\int_a^bF(x,\,y+\varepsilon\eta,\,y'+\varepsilon\eta')\,\dd x}$，在积分号下对$\varepsilon$求导。由多元复合函数的链式法则（chain rule），被积函数对$\varepsilon$的导数在${\varepsilon=0}$处是${F_y\eta+F_{y'}\eta'}$，所以

$$
\delta J=\int_a^b\bigl(F_y\,\eta+F_{y'}\,\eta'\bigr)\dd x .
$$

这里$F_y$、$F_{y'}$是$F(x,y,p)$对第二、第三个变量的偏导数。求完以后再代入${y=y(x)}$、${p=y'(x)}$，它们就都是$x$的函数。

求导能搬到积分号里，条件是被积函数和它对$\varepsilon$的偏导数都是$(x,\varepsilon)$的连续函数，这里满足。严格的证明见数学分析的[含参变量积分](lesson:math.analysis.parameter-integrals#thm-leibniz-rule)。

$y$有连续的二阶导数，$F_{y'}\bigl(x,y(x),y'(x)\bigr)$就有连续的导数。所以第二项可以分部积分（integration by parts）：

$$
\int_a^bF_{y'}\eta'\,\dd x=\bigl[F_{y'}\eta\bigr]_a^b-\int_a^b\Bigl(\dv{}{x}F_{y'}\Bigr)\eta\,\dd x .
$$

$\eta$两端为零，方括号就是零。于是

$$
\delta J=\int_a^b\Bigl(F_y-\dv{}{x}F_{y'}\Bigr)\eta\,\dd x .
$$

读法：这样一改写，$\eta'$不见了，$J$的变化只看$\eta$。$\eta$在哪里推，就按那里括号里的值计入，再沿整条曲线加起来。

### 变分法基本引理

::anchor{id="thm-fundamental-lemma"}
**引理（:term[变分法基本引理]{id="math.calculus-of-variations.fundamental-lemma"}，fundamental lemma of the calculus of variations）**　设$g$在$[a,b]$上连续。如果对所有在$[a,b]$上有连续导数、两端为零的$\eta$都有$\int_a^bg\,\eta\,\dd x=0$，那么$g$在$[a,b]$上恒为零。

读法：不论拿哪个$\eta$去试，积分都是零，$g$就只能处处是零。

:::proof
**证明思路**：假如某点${x_0\in(a,b)}$处${g(x_0)>0}$。由连续性，$g$在某个小区间$[x_0-r,x_0+r]$上都是正的。取$\eta$在这个小区间上等于$(x-x_0+r)^2(x_0+r-x)^2$，在别处为零。

它像一个小鼓包，有连续导数，两端为零。而$\int_a^bg\,\eta\,\dd x>0$，和假设矛盾。

${g(x_0)<0}$时同理。端点处的值再由连续性得到。完整的证明见第 5 题。
:::

边界情况：连续这个条件不能丢。$g$如果只在一点不为零，这些积分也都是零，$g$却不恒为零。

### 欧拉-拉格朗日方程

::anchor{id="thm-euler-lagrange"}
**定理（:term[欧拉-拉格朗日方程]{id="math.calculus-of-variations.euler-lagrange-equation"}，Euler–Lagrange equation）**　设$F(x,y,p)$有连续的二阶偏导数，$y$是$J[y]=\int_a^bF(x,y,y')\,\dd x$的:term[容许函数]{id="math.calculus-of-variations.admissible-function"}，并且有连续的二阶导数。如果$J$在$y$处取局部极值，那么在$[a,b]$上处处${F_y-\dv{}{x}F_{y'}=0}$。

读法：「整条曲线取极值」，化成了每一点上都要满足的一个方程。

:::proof
**证明思路**：在局部极值处，${\delta J=0}$对所有$\eta$成立，即$\int_a^b\bigl(F_y-\dv{}{x}F_{y'}\bigr)\eta\,\dd x=0$。括号里是连续函数，由:term[变分法基本引理]{id="math.calculus-of-variations.fundamental-lemma"}，它恒为零。
:::

只假设$y$有连续的一阶导数时，结论仍然成立。但这时不能直接分部积分，要换一个引理，见第 5 题。

用链式法则展开，

$$
\dv{}{x}F_{y'}=F_{y'x}+F_{y'y}\,y'+F_{y'y'}\,y'' .
$$

${F_{y'y'}\ne0}$时，可以从中解出$y''$，这是$y$的二阶微分方程（differential equation）。它的解一般含两个任意常数，要由两个端点条件来定。

两个条件通常恰好定出一条曲线，但不总是这样。例如$\int_0^\pi(y'^2-y^2)\,\dd x$的方程是${y''=-y}$，它的解都是${C_1\cos x+C_2\sin x}$（这里不证）。

- 要${y(0)=0}$、${y(\pi)=1}$时，一个解也没有。前一个条件给出${C_1=0}$，后一个给出${C_1=-1}$。
- 要${y(0)=y(\pi)=0}$时，有无穷多个解：${C_1=0}$，$C_2$可以任取。

::anchor{id="def-extremal"}
有连续的二阶导数、满足欧拉-拉格朗日方程的函数，叫作$J$的:term[极值曲线]{id="math.calculus-of-variations.extremal"}（extremal）。

读法：极值曲线是候选者。足够光滑的局部极值都在里面，里面的却不一定取极值。

为什么这样定义：由上面的定理，可以先解方程找出全部候选者，再挑出满足端点条件、真正取极值的那一条。名字是历史沿用的。它只保证${\delta J=0}$，相当于函数的:term[驻点]{id="math.vector-calculus.stationary-point"}（stationary point）。

边界情况：$F$不含$y'$时，方程${F_y=0}$里没有导数，一般满足不了端点条件。例如$J[y]=\int_0^1(y-x)^2\,\dd x$，端点条件是${y(0)=1}$、${y(1)=0}$。方程给出${y=x}$，两个端点条件都不满足，所以这个问题没有合用的极值曲线。

### 被积函数不含$y$的情形

$F$不含$y$时，$F_y$恒为零。方程变成${\dv{}{x}F_{y'}=0}$，积分一次就是

$$
F_{y'}=C .
$$

这是一个只含$x$、$y'$的一阶方程，常常能直接解出$y'$。例如曲线的长度$L[y]=\int_a^b\sqrt{1+y'^2}\,\dd x$，方程是

$$
F_{y'}=\frac{y'}{\sqrt{1+y'^2}}=C .
$$

中间的式子随$y'$严格递增，所以$y'$是常数，:term[极值曲线]{id="math.calculus-of-variations.extremal"}是直线。[泛函与变分问题](lesson:math.calculus-of-variations.functionals)例 2 用不等式得到的也是它。

$F$不含$x$时也能积分一次，见[贝尔特拉米恒等式与最速降线](lesson:math.calculus-of-variations.beltrami-identity)。

## 几何图像

:::anim{component="function-plot"}
range: { x: [0, 1], y: [-0.8, 1.6] }
functions:
  - expr: "(1-s)*x + s*x^3"
    label: |
      $y_s=(1-s)x+sx^3$
  - expr: "(1-s)*x + s*x^3 + a*sin(pi*x)"
    label: |
      $y_s+\varepsilon\sin\pi x$
sliders:
  - name: s
    min: 0
    max: 1
    step: 0.05
    default: 1
    label: |
      $s$：从直线$y=x$（$s=0$）变到$y=x^3$（$s=1$）
  - name: a
    min: -0.6
    max: 0.6
    step: 0.05
    default: 0.3
    label: |
      变动的幅度$\varepsilon$
:::

:::anim{component="function-plot"}
range: { x: [-0.6, 0.6], y: [4, 9.2] }
functions:
  - expr: "(1-s)^2 + 2*s*(1-s) + 9*s^2/5 + 4*(1-s) + 12*s/5 + 12*(1-s)/pi*x + pi^2/2*x^2"
    label: |
      $\Phi(\varepsilon)=J[y_s+\varepsilon\sin\pi x]$
points:
  - { x: "0", y: "(1-s)^2 + 2*s*(1-s) + 9*s^2/5 + 4*(1-s) + 12*s/5" }
sliders:
  - name: s
    min: 0
    max: 1
    step: 0.05
    default: 0
    label: |
      $s$：从直线$y=x$（$s=0$）变到$y=x^3$（$s=1$）
:::

两张图看的是例 1 的:term[泛函]{id="math.calculus-of-variations.functional"}$J[y]=\int_0^1(y'^2+12xy)\,\dd x$。上图是两端固定的一族曲线$y_s$，和它们沿${\eta=\sin\pi x}$变动以后的曲线。

下图的横轴是$\varepsilon$，画的是$\Phi(\varepsilon)$，圆点标出${\varepsilon=0}$的位置。先看${s=0}$，这时$y_s$是直线。$\Phi$在圆点处斜率不为零。往负的$\varepsilon$走，$J$还能变小，所以直线不是极小。

再把下图的滑块拖到${s=1}$，$\Phi$的最低点正好落在${\varepsilon=0}$。这时的${y=x^3}$是:term[极值曲线]{id="math.calculus-of-variations.extremal"}。

## 例题

### 例 1　一个二次泛函

设$J[y]=\int_0^1\bigl(y'^2+12xy\bigr)\dd x$，端点条件是${y(0)=0}$、${y(1)=1}$。求它的:term[极值曲线]{id="math.calculus-of-variations.extremal"}，并说明这条曲线确实使$J$最小。

**为什么想到这么做**：${F=p^2+12xy}$对$y$、$p$的偏导数都很简单，:term[欧拉-拉格朗日方程]{id="math.calculus-of-variations.euler-lagrange-equation"}能直接积分两次。$J$又是二次的，$J[y+\eta]$的展开式是精确的，可以直接比较大小。

**推导**：${F_y=12x}$，${F_{y'}=2y'}$。方程是${12x-2y''=0}$，即${y''=6x}$。积分两次，${y=x^3+C_1x+C_2}$。端点条件给出${C_2=0}$、${C_1=0}$，所以${y=x^3}$。

任取满足同样端点条件的:term[容许函数]{id="math.calculus-of-variations.admissible-function"}，写成$y+\eta$，$\eta$两端为零。展开得

$$
J[y+\eta]=J[y]+\int_0^1\bigl(2y'\eta'+12x\eta\bigr)\dd x+\int_0^1\eta'^2\,\dd x .
$$

中间一项正是$\delta J[y;\eta]$。分部积分后，它等于$\int_0^1(12x-2y'')\eta\,\dd x=0$。所以

$$
J[y+\eta]=J[y]+\int_0^1\eta'^2\,\dd x\ge J[y] .
$$

等号只在$\eta'$恒为零时成立。$\eta$两端为零，这时$\eta$也恒为零。所以${y=x^3}$是唯一的最小值点，最小值是${J[x^3]=\frac{21}{5}}$。

和直线比一比：${J[x]=5}$，比$\frac{21}5$大。$12xy$这一项要曲线低一些，$x$越大要得越厉害。$y'^2$这一项又不许曲线太陡。${y=x^3}$垂在直线下面，正好在两者之间取得平衡。

### 例 2　一种「越靠近$y$轴越长」的长度

在${x>0}$的半平面上，规定一段曲线的「长度」是$\int\frac{\sqrt{1+y'^2}}{x}\,\dd x$：同样一段，越靠近$y$轴算得越长。求这种长度的:term[极值曲线]{id="math.calculus-of-variations.extremal"}。

开头的地震波就是这个问题。把$y$轴看成地面，$x$看成深度。波速和深度成正比，波走过一段路用的时间，就和这种长度成正比。

**为什么想到这么做**：${F=\frac{\sqrt{1+p^2}}{x}}$不含$y$，方程可以积分一次。得到${F_{y'}=C}$以后，再解出$y'$。

**推导**：方程是

$$
F_{y'}=\frac{y'}{x\sqrt{1+y'^2}}=C .
$$

${C=0}$时${y'=0}$，极值曲线是水平线。${C\ne0}$时两边平方，${y'^2=C^2x^2(1+y'^2)}$。$y'$和$C$同号，所以

$$
y'=\frac{Cx}{\sqrt{1-C^2x^2}} .
$$

注意到${\dv{}{x}\sqrt{1-C^2x^2}=-\frac{C^2x}{\sqrt{1-C^2x^2}}}$，积分得

$$
y=D-\frac1C\sqrt{1-C^2x^2},\qquad\text{即}\qquad x^2+(y-D)^2=\frac{1}{C^2} .
$$

极值曲线有两种：水平线，和圆心在$y$轴上的圆弧（取${x>0}$的部分）。这种长度是双曲几何（hyperbolic geometry）的一种模型，它们就是那里的「直线」。

现在回答开头的问题。图上的水平线，在地下是竖直的路。$A$、$B$深度不同，又不在同一条竖直线上，连接它们的直线是斜的，不在这两种之中。它不是极值曲线，所以不是局部极小：把它稍稍弯一弯，就能更省时间。

往哪边弯？最省时间的候选者是圆弧，它往深处鼓。绕到深一点的地方，路长了一些，可是跑得更快。

边界情况：$A$、$B$水平隔得很远时，这段圆弧会先降到比$A$还深，再升上来。这时同一个深度走过两次，整段路写不成${y=y(x)}$，要用[参数曲线](lesson:math.calculus.parametric-curves)（parametric curve）来写。

## 常见误区

- 「$\dv{}{x}F_{y'}$是把$F_{y'}$对$x$求偏导数。」不对。要先把$y(x)$、$y'(x)$代进去，再对$x$求导。曲线的高度和斜率也跟着$x$变，展开是${F_{y'x}+F_{y'y}y'+F_{y'y'}y''}$。
- 「求$F_y$时把$y'$当常数，这是一种近似。」不是近似。$F(x,y,p)$本来就是三个独立变量的函数，偏导数照常求。$y$和$y'$的联系体现在$\dv{}{x}$里。
- 「解出:term[欧拉-拉格朗日方程]{id="math.calculus-of-variations.euler-lagrange-equation"}，就找到了最小值。」方程只是必要条件。:term[极值曲线]{id="math.calculus-of-variations.extremal"}可能是极大、极小，也可能都不是，最小值也可能根本不存在。例 1 能下结论，是因为另外证明了${J[y+\eta]\ge J[y]}$。
- 「:term[变分法基本引理]{id="math.calculus-of-variations.fundamental-lemma"}要用到很古怪的$\eta$。」证明里只用了一个小鼓包。它有连续导数，只在一个小区间上不为零。
