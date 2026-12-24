---
id: math.analysis.continuity
title: |
  连续函数的严格定义
goal: |
  会用$\varepsilon$-$\delta$语言证明函数在一点连续，并用数列刻画连续性。
prerequisites: [math.analysis.function-limits, math.calculus.continuity]
minutes: 27
summary: |
  $f$在$a$处连续：任给$\varepsilon$有$\delta$，使$|x-a|<\delta$时$|f(x)-f(a)|<\varepsilon$。
status: reviewed
---

## 这一节要回答的问题

微积分里说$f$在$a$处:term[连续]{id="math.analysis.continuous-function"}（continuous），指的是${\lim_{x\to a}f(x)=f(a)}$，图像在那里不断开。可「不断开」能当定义吗？

看$x\sin\frac1x$，补充定义它在$0$处的值为$0$。它在$0$附近上下摆动无穷多次，图像根本画不完，看不出断没断开。它在$0$处连续吗？

怎样用$\varepsilon$-$\delta$把连续说清楚，又怎样用数列来检验？

## 讲解

### 连续的定义

先把微积分里的说法翻译过来。按[函数极限的严格定义](lesson:math.analysis.function-limits)，它说的是：任给${\varepsilon>0}$，有${\delta>0}$，使${0<|x-a|<\delta}$时

$$
|f(x)-f(a)|<\varepsilon .
$$

${x=a}$时误差是 0，自动合要求，所以条件${0<|x-a|}$可以去掉。

::anchor{id="def-continuous"}
设$a$属于函数$f$的定义域$D$。如果任给$\varepsilon>0$，都存在$\delta>0$，使得对所有满足${|x-a|<\delta}$的$x\in D$都有$|f(x)-f(a)|<\varepsilon$，就说$f$在$a$处:term[连续]{id="math.analysis.continuous-function"}。若$f$在区间$I$的每一点都连续（只考虑$I$里的$x$），就说$f$在$I$上连续，也说$f$是$I$上的连续函数（continuous function）。

读法：不管要求函数值和$f(a)$差得多小，只要$x$离$a$足够近，就都做得到。

为什么这样定义：和:term[函数的极限]{id="math.analysis.function-limit"}（limit of a function）相比，$L$换成了$f(a)$。所以$f$在$a$附近都有定义时，它同时要求三件事：

- $f$在$a$处有定义。
- ${x\to a}$时极限存在。
- 极限等于$f(a)$。

只考虑定义域里的$x$，是为了照顾区间的端点。$\sqrt x$定义在$[0,+\infty)$上，在 0 处只能看右边的$x$，这时连续就是单侧的。

边界情况：定义域是${\{0\}\cup[1,2]}$的函数，在 0 处一定连续。取${\delta=1}$，离 0 不到 1 的点只有 0 自己，误差是 0。附近没有别的点，也就没有什么能和$f(0)$合不上。

反例：$\operatorname{sgn}x$在 0 处不连续。取${\varepsilon=\frac12}$。无论$\delta$多小，$\frac\delta2$离 0 都不到$\delta$，可函数在这两处的值是 1 和 0，相差 1。

这里说的「不连续」，和微积分里的[间断点](lesson:math.calculus.continuity#def-discontinuity)（point of discontinuity）范围不一样。那里只要求$f$在$a$附近有定义，这一点本身可以除外，所以 0 是$\frac1x$的间断点。这里$a$要在定义域里，才谈得上连续还是不连续。$\frac1x$在 0 处没有定义，两样都不说。

### 用定义证明连续

来证${f(x)=x^2}$在每一点$a$处:term[连续]{id="math.analysis.continuous-function"}。误差是

$$
|x^2-a^2|=|x-a|\,|x+a| .
$$

和证明${x^2\to4}$时一样，先把$x$限制在$a$附近。若${|x-a|<1}$，则

$$
|x+a|=|(x-a)+2a|\le|x-a|+2|a|<1+2|a| .
$$

:::proof
**证明**：任给${\varepsilon>0}$，取${\delta=\min\bigl\{1,\frac{\varepsilon}{1+2|a|}\bigr\}}$。当${|x-a|<\delta}$时，

$$
|x^2-a^2|\le(1+2|a|)\,|x-a|<(1+2|a|)\,\delta\le\varepsilon .
$$
:::

注意这里的$\delta$和$a$有关。$|a|$越大，曲线越陡，$\delta$就得取得越小。

一次函数不是这样。设${f(x)=kx+b}$，则${|f(x)-f(a)|=|k|\,|x-a|}$。${k\ne0}$时取${\delta=\frac{\varepsilon}{|k|}}$，它对所有的$a$都管用。${k=0}$时$f$是常数，$\delta$随便取。

$\delta$能不能不依赖$a$，是[一致连续](lesson:math.analysis.uniform-continuity)那一节的话题。

### 用数列刻画连续

::anchor{id="thm-sequential-continuity"}
**定理 1**　$f$在$a$处:term[连续]{id="math.analysis.continuous-function"}，当且仅当：对定义域里每个趋于$a$的数列$\{x_n\}$，都有$f(x_n)\to f(a)$。

读法：自变量不管沿哪一串点趋于$a$，函数值都跟着趋于$f(a)$，这就是连续。

:::proof
**证明**：设$f$在$a$处连续，${x_n\to a}$。任给${\varepsilon>0}$，由连续得到正数$\delta$，${|x-a|<\delta}$时

$$
|f(x)-f(a)|<\varepsilon .
$$

又有正整数$N$，使${n>N}$时${|x_n-a|<\delta}$。于是${n>N}$时${|f(x_n)-f(a)|<\varepsilon}$，即${f(x_n)\to f(a)}$。

反过来，设$f$在$a$处不连续。这时有一个${\varepsilon_0>0}$，对每个$\delta$都找得到坏点。依次取${\delta=\frac1n}$，得到定义域里的$x_n$满足

$$
|x_n-a|<\frac1n,\qquad |f(x_n)-f(a)|\ge\varepsilon_0 .
$$

这个数列趋于$a$，$f(x_n)$却不趋于$f(a)$。
:::

这和:term[海涅定理]{id="math.analysis.heine-theorem"}（Heine's theorem）几乎一样，有两处不同。这里$x_n$可以等于$a$，函数的:term[极限]{id="math.analysis.function-limit"}也换成了$f(a)$。

设$\{x_n\}$在定义域里，极限也在定义域里，并且$f$在这个极限处连续。定理 1 就可以写成

$$
f\Bigl(\lim_{n\to\infty}x_n\Bigr)=\lim_{n\to\infty}f(x_n) .
$$

也就是说，先取:term[极限]{id="math.analysis.sequence-limit"}（limit of a sequence，lim）再算函数值，和先算函数值再取极限，结果一样。[收敛数列的基本性质](lesson:math.analysis.limit-properties)的例 1 证过，${a_n\ge0}$、${a_n\to L}$时${\sqrt{a_n}\to\sqrt L}$。现在看来，它说的正是$\sqrt x$连续（例 1）。

定理 1 也是证明不连续的利器：找一个趋于$a$的数列，让$f(x_n)$不趋于$f(a)$。比如${x_n=\frac1n}$趋于 0，而$\operatorname{sgn}x_n$一直是 1，不趋于${\operatorname{sgn}0=0}$。

### 连续函数的运算

::anchor{id="thm-continuity-arithmetic"}
**定理 2**　设$f$、$g$在$a$处:term[连续]{id="math.analysis.continuous-function"}，则$f\pm g$、$fg$在$a$处连续；若还有$g(a)\ne0$，则$\frac fg$在$a$处连续。若$g$在$a$处连续，$f$在$g(a)$处连续，则复合函数$f(g(x))$在$a$处连续。

读法：连续的函数加减乘除、一层套一层，得到的还连续，只要除数在这一点不是$0$。

:::proof
**证明**：都用定理 1。设${x_n\to a}$，各项都在相应函数的定义域里。于是${f(x_n)\to f(a)}$，${g(x_n)\to g(a)}$。由:term[极限的四则运算法则]{id="math.analysis.algebraic-limit-theorem"}（algebraic limit theorem），${f(x_n)\pm g(x_n)\to f(a)\pm g(a)}$，积、商同理。

再看复合函数。$g$在$a$处连续，所以${g(x_n)\to g(a)}$。$f$在$g(a)$处连续，再用一次定理 1，${f(g(x_n))\to f(g(a))}$。
:::

常数和$x$都能写成$kx+b$，上面证过，处处连续。由定理 2，从它们出发，多项式处处连续，有理函数（rational function）在分母不为零的点都连续。

$\sin x$、$e^x$这些函数，要先有严格定义，才能证明它们连续。见[用幂级数定义指数函数与对数](lesson:math.analysis.exp-log-construction)等几节。在那之前，用到它们时承认微积分里的结论。

## 几何图像

![跳跃间断：无论 δ 多小，竖带左半边的函数值都在横带外面](jump.svg)

这是「不:term[连续]{id="math.analysis.continuous-function"}」的图。$f(a)$画成实心点，左边的曲线走到$a$处，停在空心圆。取$\varepsilon_0$为跳跃高度的一半。

横带是$f(a)$的$\varepsilon_0$:term[邻域]{id="math.analysis.neighborhood"}（neighborhood）。竖带是$a$的$\delta$邻域。无论竖带多窄，左半边的函数值都落在横带下面，所以找不到合格的$\delta$。

:::anim{component="function-plot"}
range: { x: [-0.5, 0.5], y: [-0.5, 0.5] }
functions:
  - expr: "x * sin(1 / x)"
    label: |
      $y=x\sin\frac1x$
  - expr: "abs(x)"
    label: |
      $y=|x|$
  - expr: "-abs(x)"
    label: |
      $y=-|x|$
  - expr: "eps"
    label: |
      $y=\varepsilon$
  - expr: "-eps"
    label: |
      $y=-\varepsilon$
points:
  - { x: "-eps", y: "eps" }
  - { x: "eps", y: "eps" }
sliders:
  - name: eps
    min: 0.02
    max: 0.4
    step: 0.01
    default: 0.2
    label: |
      $\varepsilon$
:::

这是$x\sin\frac1x$（补充${f(0)=0}$）在$0$处的情形。曲线夹在${y=\pm|x|}$之间，所以${|f(x)-f(0)|\le|x|}$，取${\delta=\varepsilon}$就行。图上两个标出的点之间，也就是${|x|<\varepsilon}$的地方，曲线全落在两条横线之间。

拖动滑块把$\varepsilon$调小，$\delta$跟着变小，却总存在。这就回答了开头的问题：它在$0$处连续。定义只要求$x$离$0$足够近时误差足够小，摆动多少次没有关系。

## 例题

### 例 1　$\sqrt x$在$[0,+\infty)$上连续

**为什么想到这么做**：要把$|\sqrt x-\sqrt a|$和$|x-a|$联系起来，自然想到分子有理化：

$$
\sqrt x-\sqrt a=\frac{x-a}{\sqrt x+\sqrt a} .
$$

${a>0}$时，分母不小于$\sqrt a$，就有了放大的办法。${a=0}$时分母可能很小，要单独处理。好在那时只看${x\ge0}$一侧。

**推导**：设${a>0}$。对${x\ge0}$，

$$
\bigl|\sqrt x-\sqrt a\bigr|=\frac{|x-a|}{\sqrt x+\sqrt a}\le\frac{|x-a|}{\sqrt a} .
$$

任给${\varepsilon>0}$，取${\delta=\sqrt a\,\varepsilon}$。${x\ge0}$且${|x-a|<\delta}$时，${|\sqrt x-\sqrt a|<\varepsilon}$。

设${a=0}$。任给${\varepsilon>0}$，取${\delta=\varepsilon^2}$。${0\le x<\delta}$时，${|\sqrt x-0|=\sqrt x<\varepsilon}$。所以$\sqrt x$在$[0,+\infty)$的每一点都:term[连续]{id="math.analysis.continuous-function"}。

$\sqrt x$在$0$的右边涨得很快。误差要小于$0.01$，$x$就得小于$0.0001$。涨得快，只是要求$\delta$取得更小，$\delta$照样存在。

### 例 2　连续函数的局部保号性

设$f$在$a$处:term[连续]{id="math.analysis.continuous-function"}，${f(a)>0}$。证明$a$有一个$\delta$:term[邻域]{id="math.analysis.neighborhood"}，在它里面、$f$有定义的地方，都有

$$
f(x)>\frac{f(a)}{2}>0 .
$$

**为什么想到这么做**：这和数列的:term[保号性]{id="math.analysis.sign-preservation"}（sign-preserving property）是同一个想法。$f(a)$到$0$的距离就是$f(a)$。在连续的定义里取它的一半作$\varepsilon$，$f(a)$的$\varepsilon$邻域就整个在 0 的右边。

**推导**：取${\varepsilon=\frac{f(a)}{2}}$，它是正数。由连续，有${\delta>0}$，使定义域里满足${|x-a|<\delta}$的$x$都有

$$
|f(x)-f(a)|<\frac{f(a)}{2} .
$$

于是

$$
f(x)>f(a)-\frac{f(a)}{2}=\frac{f(a)}{2}>0 .
$$

${f(a)<0}$时同理，在$a$附近有定义的地方，都有${f(x)<\frac{f(a)}2<0}$。

这个结论叫作局部保号性（local sign preservation）。它说的是：$f$在一点连续、在这一点是正数，在这一点附近就都是正数。它不会突然掉到 0 或 0 以下。

设$g$在$a$处连续，${g(a)\ne0}$。由局部保号性，它在$a$附近不会等于 0。所以定理 2 里做除法，不用担心紧挨着$a$的地方除以$0$。以后证明:term[介值定理]{id="math.analysis.intermediate-value-theorem"}（intermediate value theorem）时，它也会派上用场，见[介值定理](lesson:math.analysis.intermediate-value)那一节的第 5 题。

## 常见误区

- 「$|f|$在一点:term[连续]{id="math.analysis.continuous-function"}，$f$就在这一点连续。」不对：设$f(x)$在${x\ge0}$时等于 1，在别处等于$-1$。$|f|$恒等于 1，处处连续。$f$在 0 处却不连续。
- 「$\lim_{x\to a}f(x)$存在，$f$就在$a$处连续。」还要等于$f(a)$。把$2x+1$在 1 处的值改成 0，${x\to1}$时的:term[极限]{id="math.analysis.function-limit"}仍是$3$。这个函数在 1 处就不连续。
- 「沿某个趋于$a$的数列有${f(x_n)\to f(a)}$，就说明$f$在这一点连续。」不对，要对每个这样的数列都成立。取每一项都是$a$的数列，不管$f$是什么函数，都有${f(x_n)\to f(a)}$。
- 「证明$x^2$连续时，能找到一个对所有点都管用的$\delta$。」不能：正数$a$和它右边隔$\frac\delta2$的那一点，函数值相差$a\delta+\frac{\delta^2}4$。不管$\delta$多小，只要$a$足够大，这就超过了$\varepsilon$。这正是[一致连续](lesson:math.analysis.uniform-continuity)要讨论的。
