---
id: math.calculus.derivative-rules
title: |
  求导的四则运算法则
goal: |
  会用和、差、积、商的求导法则求多项式和有理函数的导数。
prerequisites: [math.calculus.derivative]
minutes: 19
summary: |
  和差逐项求导；积是$u'v+uv'$，商是$\frac{u'v-uv'}{v^2}$。
status: reviewed
---

## 这一节要回答的问题

电脑上有一个窗口，宽 800 像素、高 600 像素。拖着它的右上角往外拉，这一刻宽每秒增加 100 像素，高每秒增加 50 像素。这一刻窗口的面积每秒增加多少像素？

面积是宽乘高，很容易想到把两个增加的速度也乘起来，得到 5000。真正的数却是它的 20 倍。错在哪里？

再看$x^3-5x^2+\frac1x$这样的式子。用定义求它的:term[导数]{id="math.calculus.derivative"}（derivative），要把整个式子代进:term[差商]{id="math.calculus.difference-quotient"}（difference quotient），再展开、约分，很费事。:term[极限的四则运算法则]{id="math.calculus.limit-laws"}（limit laws）能把复杂的式子拆成简单的几块来算，导数能不能也这样拆？

## 讲解

### 和、差与常数倍

::anchor{id="thm-linearity"}
**定理 1**　$u$、$v$在$x$处:term[可导]{id="math.calculus.differentiable"}（differentiable），$c$是常数，则$u\pm v$、$cu$在$x$处可导，并且$(u\pm v)'=u'\pm v'$，$(cu)'=cu'$。

读法：几个函数相加减，可以各求各的:term[导数]{id="math.calculus.derivative"}，再照样加减。乘上去的常数原样留着。

道理：$u+v$的:term[差商]{id="math.calculus.difference-quotient"}正是两个差商之和：

$$
\begin{aligned}
&\frac{[u(x+h)+v(x+h)]-[u(x)+v(x)]}{h}\\
&\quad=\frac{u(x+h)-u(x)}{h}+\frac{v(x+h)-v(x)}{h}.
\end{aligned}
$$

由:term[极限的四则运算法则]{id="math.calculus.limit-laws"}，${h\to0}$时右边趋于$u'(x)+v'(x)$。$u-v$同理。$cu$的差商里可以把$c$提出来，所以它趋于$cu'(x)$。

[导数的定义](lesson:math.calculus.derivative)里算过，$n$是正整数时${(x^n)'=nx^{n-1}}$，常数的导数是$0$。所以多项式可以逐项求导，例如

$$
(3x^4-5x^2+7)'=12x^3-10x.
$$

### 乘积法则

乘积的:term[导数]{id="math.calculus.derivative"}不是导数的乘积。拿$x\cdot x$试一试：它就是$x^2$，导数是$2x$。两个因子的导数都是$1$，乘起来却是$1$。

::anchor{id="thm-product-rule"}
**:term[乘积法则]{id="math.calculus.product-rule"}（product rule）**　$u$、$v$在$x$处:term[可导]{id="math.calculus.differentiable"}，则$uv$在$x$处可导，并且$(uv)'=u'v+uv'$。

读法：两个因子轮流求导，另一个原样不动，再把两项加起来。

道理：在分子里减去再加上$u(x)v(x+h)$，乘积的:term[差商]{id="math.calculus.difference-quotient"}拆成两项：

$$
\begin{aligned}
&\frac{u(x+h)v(x+h)-u(x)v(x)}{h}\\
&\quad=\frac{u(x+h)-u(x)}{h}\,v(x+h)+u(x)\,\frac{v(x+h)-v(x)}{h}.
\end{aligned}
$$

$v$在$x$处可导，所以在$x$处:term[连续]{id="math.calculus.continuous"}（continuous）。${h\to0}$时${v(x+h)\to v(x)}$，第一项于是趋于$u'(x)v(x)$。第二项趋于$u(x)v'(x)$。

现在回到开头的窗口。记宽为$u$，高为$v$，时间以秒计。这一刻面积增加的速度是

$$
(uv)'=u'v+uv'=100\times600+800\times50=100000 .
$$

也就是每秒增加 10 万像素。宽增加时，窗口多出一条和它一样高的竖条。高增加时，多出一条和它一样宽的横条。只把$u'$和$v'$相乘，这两条都没有算进去。

单位也露出了破绽。两个数都是每秒增加多少，乘起来，分母里就成了秒的平方，这不会是面积每秒的增量。

### 商法则

::anchor{id="thm-quotient-rule"}
**:term[商法则]{id="math.calculus.quotient-rule"}（quotient rule）**　$u$、$v$在$x$处:term[可导]{id="math.calculus.differentiable"}，$v(x)\ne0$，则$\frac uv$在$x$处可导，并且$\left(\frac uv\right)'=\frac{u'v-uv'}{v^2}$。

读法：先是分子求导、分母不动，再减去分子不动、分母求导，最后除以分母的平方。减号有来由：$u$、$v$都为正时，分子不动、分母变大，商就变小。

道理：先求$\frac1v$的:term[导数]{id="math.calculus.derivative"}。它的:term[差商]{id="math.calculus.difference-quotient"}是

$$
\frac{1}{h}\left(\frac1{v(x+h)}-\frac1{v(x)}\right)=-\frac{v(x+h)-v(x)}{h}\cdot\frac{1}{v(x+h)v(x)}.
$$

$v$在$x$处:term[连续]{id="math.calculus.continuous"}，又${v(x)\ne0}$。所以${h\to0}$时，右边趋于$-\frac{v'(x)}{v(x)^2}$。分母里的$v(x+h)$在$h$很小时也不为零，理由留给第 7 题。

再把$\frac uv$看成$u\cdot\frac1v$，用:term[乘积法则]{id="math.calculus.product-rule"}：

$$
\left(\frac uv\right)'=u'\cdot\frac1v+u\cdot\left(-\frac{v'}{v^2}\right)=\frac{u'v-uv'}{v^2}.
$$

分子的顺序不能换：写成$uv'-u'v$，正好差一个负号。条件${v(x)\ne0}$也不能少，$\frac uv$在${v=0}$的点上根本没有定义。

### 整数次幂

::anchor{id="thm-power-rule"}
**:term[幂法则]{id="math.calculus.power-rule"}（power rule）**　对任何整数$n$，$(x^n)'=nx^{n-1}$；$n\le0$时要求$x\ne0$。

读法：指数搬下来当系数，指数本身减去$1$。${n=1}$时，右边的$x^0$一律当作$1$。这样写，公式在原点也成立。

道理：$n$是正整数的情形，[导数的定义](lesson:math.calculus.derivative)里算过。${n=0}$时函数是常数$1$，:term[导数]{id="math.calculus.derivative"}是$0$。这时右边带着因子$n$，也是$0$。

$n$是负整数时，写${n=-m}$，$m$是正整数。由:term[商法则]{id="math.calculus.quotient-rule"}，

$$
\left(\frac{1}{x^m}\right)'=\frac{0\cdot x^m-1\cdot mx^{m-1}}{x^{2m}}=-mx^{-m-1},
$$

正是$nx^{n-1}$。

有了这四条，开头的式子逐项就能写出来（${x\ne0}$）：

$$
\left(x^3-5x^2+\frac1x\right)'=3x^2-10x-\frac1{x^2}.
$$

多项式和有理函数（rational function，两个多项式之比）的导数，都能这样一步步算出来。有理函数求导以后是什么样的函数，留给第 8 题。

指数不是整数的幂函数，在${x>0}$时也满足同样的公式。比如${(\sqrt x)'=\frac12x^{-\frac12}}$，和[导数的定义](lesson:math.calculus.derivative)例 1 的结果一致。一般的证明见[初等函数的导数](lesson:math.calculus.elementary-derivatives)。

## 几何图像

![一个长方形，横边长 u、竖边长 v，面积写着 uv。右边贴着一条宽 Δu 的竖长条，写着 vΔu；上边贴着一条高 Δv 的横长条，写着 uΔv；右上角是一个小长方形，写着 ΔuΔv。下面两行字：面积从 uv 变成 (u + Δu)(v + Δv)，增量是 vΔu + uΔv + ΔuΔv；Δx → 0 时，角上的小块 ΔuΔv 比两条长条小得多。](product-area.svg)

把$u(x)$、$v(x)$看成长方形的两条边，面积是$uv$。图上画的是两条边都在变长的情形。自变量增加$\Delta x$时，两边分别增加$\Delta u$和$\Delta v$。面积的增量是三块之和，除以$\Delta x$得

$$
v\,\frac{\Delta u}{\Delta x}+u\,\frac{\Delta v}{\Delta x}+\Delta u\cdot\frac{\Delta v}{\Delta x}.
$$

${\Delta x\to0}$时，前两项趋于$vu'$和$uv'$，它们来自两条长条。最后一项来自角上的小块，趋于${0\cdot v'=0}$。剩下的就是:term[乘积法则]{id="math.calculus.product-rule"}$u'v+uv'$。

开头的 5000 也在图上。宽和高照那个速度增加满一秒，角上的小块就是${100\times50}$，正好 5000 像素。两条长条合起来却有 10 万像素。

## 例题

### 例 1　商法则

求$\left(\frac{x^2-1}{x^2+1}\right)'$。

**为什么想到这么做**：分子、分母都是多项式，它们的:term[导数]{id="math.calculus.derivative"}一眼就看得出来，直接套:term[商法则]{id="math.calculus.quotient-rule"}。分母$x^2+1$处处不为零，对$x$没有限制。

**推导**：取${u=x^2-1}$，${v=x^2+1}$。两者的导数都是$2x$，于是

$$
\left(\frac uv\right)'=\frac{2x(x^2+1)-(x^2-1)\cdot2x}{(x^2+1)^2}=\frac{4x}{(x^2+1)^2}.
$$

分母总是正的，所以导数和$x$同号，只在${x=0}$处为零。$|x|$很大时，导数很接近$0$，曲线差不多是平的。这时函数值已经很靠近$1$，没有多少可变了。

### 例 2　水平切线

曲线$y=\frac{x}{x^2+1}$上哪些点的:term[切线]{id="math.calculus.tangent-line"}（tangent line）是水平的？

**为什么想到这么做**：水平的切线斜率为$0$，切线的斜率就是:term[导数]{id="math.calculus.derivative"}。所以先求出$y'$，再解${y'=0}$。

**推导**：由:term[商法则]{id="math.calculus.quotient-rule"}，

$$
y'=\frac{1\cdot(x^2+1)-x\cdot2x}{(x^2+1)^2}=\frac{1-x^2}{(x^2+1)^2}.
$$

${y'=0}$就是${1-x^2=0}$，解得${x=\pm1}$。对应的点是$\bigl(1,\frac12\bigr)$和$\bigl(-1,-\frac12\bigr)$。

曲线只在这两个点处是平的。一个商的导数是不是零，只看分子$u'v-uv'$，分母只影响斜率的大小。

## 常见误区

- 「$(uv)'=u'v'$。」拿$x\cdot x$一试就不对：左边是$2x$，右边是$1$。正确的是:term[乘积法则]{id="math.calculus.product-rule"}$u'v+uv'$。
- 「$\left(\frac uv\right)'=\frac{u'}{v'}$。」取${u=x^2}$，${v=x}$，${x\ne0}$。商就是$x$，:term[导数]{id="math.calculus.derivative"}是$1$。可$\frac{u'}{v'}$是$2x$。
- 「:term[商法则]{id="math.calculus.quotient-rule"}的分子写成$uv'-u'v$也一样。」差一个负号。
- 「$(x^{-2})'=-2x^{-1}$。」:term[幂法则]{id="math.calculus.power-rule"}要把指数减去$1$。${-2-1=-3}$，所以${(x^{-2})'=-2x^{-3}}$。
