---
id: math.calculus.chain-rule
title: |
  链式法则
goal: |
  会用链式法则求复合函数的导数。
prerequisites: [math.calculus.derivative-rules]
minutes: 18
summary: |
  复合函数的导数：外层导数乘里层导数，$\bigl(f(g(x))\bigr)'=f'(g(x))g'(x)$。
status: reviewed
---

## 这一节要回答的问题

求${y=(x^2+1)^{10}}$在${x=1}$处的:term[导数]{id="math.calculus.derivative"}（derivative）。有人把括号里的式子当成一个字母，照搬幂的求导公式，写出$10(x^2+1)^9$。代入${x=1}$，得到$5120$。

拿计算器核一下，让$x$从$1$增加$0.001$。$y$从$1024$变到约$1034.291$。增量之比约是$10291$，差不多是$5120$的两倍。这个「两倍」是从哪里来的？

这个式子还能展开，只是有$11$项，逐项求导很费事。$\sqrt{1+x^2}$干脆没法展开，它的导数又怎么求？

## 讲解

### 链式法则

先看一个能展开的例子。${y=(3x+1)^2=9x^2+6x+1}$，逐项求导，

$$
y'=18x+6=2(3x+1)\cdot3 .
$$

它是一个复合函数（composite function），分成两层：

- 外层${y=u^2}$，对$u$的:term[导数]{id="math.calculus.derivative"}是$2u$。
- 里层${u=3x+1}$，对$x$的导数是$3$。

$y'$正好是两个导数的乘积。

这不是巧合。$x$变一点，$u$的变化是它的$3$倍。$u$变一点，$y$的变化大约是它的$2u$倍。所以$y$的变化，大约是$x$的变化的$2u\cdot3$倍。

::anchor{id="thm-chain-rule"}
**:term[链式法则]{id="math.calculus.chain-rule"}（chain rule）**　设${u=g(x)}$在$x$处:term[可导]{id="math.calculus.differentiable"}（differentiable），$y=f(u)$在${u=g(x)}$处可导，则复合函数$y=f(g(x))$在$x$处可导，并且$\bigl(f(g(x))\bigr)'=f'(g(x))\,g'(x)$，也写成$\dv yx=\dv yu\cdot\dv ux$。

读法：外层的导数乘以里层的导数。外层的导数要在里层算出的那个值处取。

道理：$x$有增量（increment）$\Delta x$时，里层和外层的增量依次是

$$
\Delta u=g(x+\Delta x)-g(x),\qquad \Delta y=f(u+\Delta u)-f(u).
$$

假定${\Delta x\ne0}$足够小时总有${\Delta u\ne0}$。这时:term[差商]{id="math.calculus.difference-quotient"}（difference quotient）可以拆成两个差商相乘：

$$
\frac{\Delta y}{\Delta x}=\frac{\Delta y}{\Delta u}\cdot\frac{\Delta u}{\Delta x}.
$$

让${\Delta x\to0}$，看右边两个因子：

- 第二个因子趋于$g'(x)$，这就是导数的定义。
- $g$可导，所以:term[连续]{id="math.calculus.continuous"}（continuous），${\Delta u\to0}$。由[连续与间断](lesson:math.calculus.continuity#thm-composite-limit)里换元的定理，第一个因子趋于$f'(u)$。

乘起来就是结论。

换元的定理要求里层在这一点附近碰不到它走向的数。里层是$\Delta u$，走向$0$，所以上面要假定${\Delta u\ne0}$。

有的$g$不满足这个假定。比如$g$是常数，$\Delta u$就一直是$0$。再比如$x^2\sin\frac1x$，规定它在${x=0}$处取$0$。它在原点附近无穷多次回到$0$。

${\Delta u=0}$时，第一个分式没有意义，上面的推导就走不通。结论照样成立，只是要换一种写法，绕开除以零。完整的证明见第 5 题，也见数学分析的[可导性与链式法则的证明](lesson:math.analysis.differentiability#thm-chain-rule)。

为什么叫「链式」：函数可以一层套一层，导数就从外到里，把各层的导数连乘起来，像一节节链条。套三层、每一层都可导时，

$$
\bigl(f(g(h(x)))\bigr)'=f'(g(h(x)))\cdot g'(h(x))\cdot h'(x).
$$

边界情况：定理说的是里外两层都可导的时候。有一层不可导时，定理没有说复合函数会怎样，见第 7 题。

### 怎样用

求复合函数的:term[导数]{id="math.calculus.derivative"}，分三步：

1. 认出里层，记作$u$，外层就是$u$的一个函数。
2. 两层分别求导，再相乘。
3. 把$u$换回$x$的式子。

下面几种最常见，其中$n$是整数，$a$、$b$是常数：

$$
\begin{aligned}
\bigl([g(x)]^n\bigr)'&=n[g(x)]^{n-1}g'(x),\\
\bigl(\sqrt{g(x)}\bigr)'&=\frac{g'(x)}{2\sqrt{g(x)}},\\
\bigl(f(ax+b)\bigr)'&=af'(ax+b).
\end{aligned}
$$

- 第一个的外层用:term[幂法则]{id="math.calculus.power-rule"}（power rule），见[求导的四则运算法则](lesson:math.calculus.derivative-rules)。$n$不是正整数时，要求${g(x)\ne0}$。
- 第二个的外层用${(\sqrt u)'=\frac1{2\sqrt u}}$，见[导数的定义](lesson:math.calculus.derivative)例 1。这里要求${g(x)>0}$。
- 第三个的里层是一次函数，导数是常数$a$。它以后最常用。

$\dv yx=\dv yu\cdot\dv ux$看上去像是约掉了$\dd u$，很好记。但这只是记号上的方便。:term[链式法则]{id="math.calculus.chain-rule"}的道理在上面，不在「约分」。

## 几何图像

![三条水平的数轴，从上到下标着 x、u = g(x)、y = f(u)。最上面一条上有一小段，标着 Δx；它经过虚线对应到中间数轴上长一些的一段，标着 Δu ≈ g′(x) Δx；再对应到最下面数轴上更长的一段，标着 Δy ≈ f′(u) Δu。右边写着放大 g′(x) 倍、放大 f′(u) 倍，底下写着合起来，Δy ≈ f′(u) g′(x) Δx。](chain-rule.svg)

$x$附近的一小段，经过$g$，变成大约$g'(x)$倍长的一段。再经过$f$，长度又变成大约$f'(u)$倍。两次的倍数相乘，就是:term[链式法则]{id="math.calculus.chain-rule"}。

图里画的是${g'(x)=3}$，${f'(u)=2}$。倍数是负数时，小段还会掉个头。

## 例题

### 例 1　逐层求导

求${y=(x^2+1)^{10}}$和${y=\sqrt{1+x^2}}$的:term[导数]{id="math.calculus.derivative"}。

**为什么想到这么做**：两个函数的里层都是${u=x^2+1}$，外层分别是$u^{10}$和$\sqrt u$。每一层的导数都会求，用:term[链式法则]{id="math.calculus.chain-rule"}乘起来就行。

**推导**：里层的导数是$2x$。两个依次是

$$
\begin{aligned}
\bigl((x^2+1)^{10}\bigr)'&=10u^9\cdot2x=20x(x^2+1)^9,\\
\bigl(\sqrt{1+x^2}\bigr)'&=\frac1{2\sqrt u}\cdot2x=\frac{x}{\sqrt{1+x^2}}.
\end{aligned}
$$

第一个代入${x=1}$，得${20\times2^9=10240}$，正好是$5120$的两倍。

开头漏掉的「两倍」，就是里层的导数$2x$在${x=1}$处的值。在那里，$x$变一点，$x^2+1$变的大约是它的两倍，外层再把这个变化放大。换一个$x$，漏掉的倍数也跟着变。

### 例 2　乘积里套着复合函数

求${y=x\sqrt{1-x^2}}$（${-1<x<1}$）的:term[导数]{id="math.calculus.derivative"}，并找出曲线上:term[切线]{id="math.calculus.tangent-line"}（tangent line）水平的点。

**为什么想到这么做**：$y$是$x$和$\sqrt{1-x^2}$的乘积，先用:term[乘积法则]{id="math.calculus.product-rule"}（product rule）。第二个因子是复合函数，对它用:term[链式法则]{id="math.calculus.chain-rule"}。切线水平，就是${y'=0}$。

**推导**：先求第二个因子的导数，里层是$1-x^2$：

$$
\bigl(\sqrt{1-x^2}\bigr)'=\frac{-2x}{2\sqrt{1-x^2}}=-\frac{x}{\sqrt{1-x^2}}.
$$

再用乘积法则：

$$
y'=\sqrt{1-x^2}-\frac{x^2}{\sqrt{1-x^2}}=\frac{1-2x^2}{\sqrt{1-x^2}}.
$$

${y'=0}$就是${1-2x^2=0}$，解得${x=\pm\frac1{\sqrt2}}$。对应的点是$\bigl(\frac1{\sqrt2},\frac12\bigr)$和$\bigl(-\frac1{\sqrt2},-\frac12\bigr)$。

曲线只在这两处是平的。$x$从$0$往$1$走时，一个因子变大，另一个变小。到${x=\frac1{\sqrt2}}$时，两边的作用正好抵消。

## 常见误区

- 「里层不用管，$\bigl(f(g(x))\bigr)'=f'(g(x))$。」$\bigl((3x+1)^2\bigr)'$是$6(3x+1)$，不是$2(3x+1)$。后者漏了里层的:term[导数]{id="math.calculus.derivative"}$3$。
- 「外层的导数在$x$处取值，$\bigl(f(g(x))\bigr)'=f'(x)g'(x)$。」外层的导数要在$g(x)$处取值。$\bigl((x^2+1)^{10}\bigr)'$是$10(x^2+1)^9\cdot2x$，不是$10x^9\cdot2x$。
- 「$f(g(x))$和$g(f(x))$的导数一样。」设$f$是平方，$g$是加$1$。先加$1$再平方，得$(x+1)^2$，导数是$2(x+1)$。先平方再加$1$，得$x^2+1$，导数是$2x$。
