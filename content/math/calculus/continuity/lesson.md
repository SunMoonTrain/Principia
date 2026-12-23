---
id: math.calculus.continuity
title: |
  连续与间断
goal: |
  会判断函数在一点是否连续，并区分可去间断点、跳跃间断点和无穷间断点。
prerequisites: [math.calculus.limit-laws]
minutes: 42
summary: |
  极限等于函数值就是连续；断开的点分可去、跳跃、无穷等几种。
status: reviewed
---

## 这一节要回答的问题

一天里的气温随时间变化，图像一笔就能画下来。邮费却不是这样。设想寄信每 20 克收 1.2 元，不足 20 克按 20 克算。重 20 克的信收 1.2 元，重 20.1 克的信就要收 2.4 元，图像在 20 克处断开。

$\frac{x^2-4}{x-2}$的图像也在${x=2}$处断开，因为它在那里没有定义。可这个断口补上一个点就能接好。邮费的断口，不管把 20 克整的邮费改成多少，都接不上。

同样是断开，差别在哪里？「一笔画下来」用:term[极限]{id="math.calculus.limit"}（limit，lim）又该怎么说？

## 讲解

### 连续的定义

::anchor{id="def-continuous"}
设$f$在$a$和它附近有定义。如果$\lim_{x\to a}f(x)=f(a)$，就说$f$在$a$处:term[连续]{id="math.calculus.continuous"}（continuous）。

读法：$x$靠近$a$时，函数值靠近的正好是$f(a)$，附近的值和这一点的值合得上。

为什么这样定义：这一个等式里有三件事。

- $f(a)$有定义。
- ${x\to a}$时的:term[极限]{id="math.calculus.limit"}存在。
- 两者相等。

少了哪一件，图像在这一点就出毛病。$f$在一个区间的每一点都连续时，图像在这一段上不断开，这就是「一笔画下来」。只在一点连续，说明不了这么多：它不管附近别的点上断没断开。

数学分析里把这个定义写成能拿来证明的形式，见[连续函数的严格定义](lesson:math.analysis.continuity)。

反例：$\frac{x^2-4}{x-2}$在 2 处没有定义，所以不连续，尽管极限是 4。补上${f(2)=4}$，它就连续了，补成别的数仍不连续。

再看$\frac{|x|}{x}$。它在 0 处的:term[左极限]{id="math.calculus.left-limit"}（left-hand limit）和:term[右极限]{id="math.calculus.right-limit"}（right-hand limit）不相等，极限不存在。所以$f(0)$定义成多少都不连续。

::anchor{id="def-one-sided-continuous"}
如果$\lim_{x\to a^-}f(x)=f(a)$，就说$f$在$a$处:term[左连续]{id="math.calculus.left-continuous"}（left-continuous）。如果$\lim_{x\to a^+}f(x)=f(a)$，就说$f$在$a$处:term[右连续]{id="math.calculus.right-continuous"}（right-continuous）。

读法：左连续是这一点的值和左边接得上，右连续是和右边接得上。两边都接得上，就是在这一点连续。

::anchor{id="def-continuous-on-interval"}
$f$在开区间$(a,b)$内每一点都连续，就说$f$在$(a,b)$上连续。如果它还在$a$处右连续、在$b$处左连续，就说$f$在闭区间$[a,b]$上连续。半开区间、无穷区间照样说：端点属于这个区间时，在端点只要求朝着区间里面的那一侧连续。在区间上连续的函数叫作连续函数（continuous function）。

读法：区间里面处处两边都接得上，端点只管朝里的一边。

为什么要单侧连续：区间的端点只有一侧。比如$\sqrt x$在 0 的左边没有定义，只能要求右连续，它在$[0,+\infty)$上连续。

边界情况：$\lfloor x\rfloor$是不超过$x$的最大整数，它在每个整数处右连续、不左连续。所以它在$[0,1]$上不连续，在$[0,1)$上连续。开头的邮费正相反：20 克整和左边一样收 1.2 元，在 20 克处左连续、不右连续。

### 连续函数的运算

::anchor{id="thm-continuity-arithmetic"}
**定理 1**　$f$、$g$都在$a$处:term[连续]{id="math.calculus.continuous"}，则$f\pm g$、$fg$在$a$处连续。如果还有$g(a)\ne0$，则$\frac fg$也在$a$处连续。

读法：连续的函数加减乘除，得到的还连续，只要除数在这一点不是零。

这是:term[极限的四则运算法则]{id="math.calculus.limit-laws"}（limit laws）换了个说法，例如

$$
\lim_{x\to a}[f(x)+g(x)]=\lim_{x\to a}f(x)+\lim_{x\to a}g(x)=f(a)+g(a) .
$$

[极限的运算法则与夹逼定理](lesson:math.calculus.limit-laws)里的:term[代入法]{id="math.calculus.direct-substitution"}（direct substitution）说的也是这件事。多项式处处连续，有理函数在分母不为零的点连续。

::anchor{id="thm-composite-limit"}
**定理 2**　设$\lim_{x\to a}g(x)=b$，$\lim_{u\to b}f(u)=L$，并且在$a$附近（$x\ne a$）$g(x)\ne b$，那么$\lim_{x\to a}f(g(x))=L$。如果$f$在$b$处连续，不用要求$g(x)\ne b$，结论是$\lim_{x\to a}f(g(x))=f(b)$，即$\lim_{x\to a}f(g(x))=f\bigl(\lim_{x\to a}g(x)\bigr)$。

读法：求复合函数的:term[极限]{id="math.calculus.limit"}，先看里层走向哪里，再看外层在那里走向哪里。前提是里层在$a$附近碰不到它走向的那个数。外层在那里连续时，这个前提也不用要，极限号可以直接搬到里层去。

道理：把里层记作${u=g(x)}$。${x\to a}$时${u\to b}$。${u\to b}$时，$f(u)$又趋于$L$，两步接起来就是结论。求极限时把$g(x)$换成新的变量$u$，也就是换元，靠的就是这条定理。

特别地，设$g$在$a$处连续，外层函数又在$g(a)$处连续。那么复合函数$f(g(x))$在$a$处连续。

为什么要求${g(x)\ne b}$：设$f$在 0 处等于 1，在别处都等于 0。于是${\lim_{u\to0}f(u)=0}$。取$g$恒等于 0，则$f(g(x))$一直是 1，极限是 1，不是 0。

毛病出在$g(x)$等于$b$，正好落在$f$「不合群」的那一点上。$f$在$b$处连续时，那一点的值和附近合得上，就没有这个问题。

### 初等函数的连续性

::anchor{id="def-elementary-function"}
幂函数、指数函数、对数函数、三角函数和:term[反三角函数]{id="math.calculus.inverse-trigonometric-functions"}（inverse trigonometric functions，比如$\arcsin x$，即$\sin x$在$\bigl[-\frac\pi2,\frac\pi2\bigr]$上的反函数）叫作基本初等函数（basic elementary function）。由常数和基本初等函数经过有限次四则运算和复合得到、能用一个式子表示的函数，叫作:term[初等函数]{id="math.calculus.elementary-function"}（elementary function）。

读法：拿这几种函数和常数，加减乘除、一层套一层，写有限步写得出来的，就是初等函数。

为什么单起名字：中学里见过的函数几乎都是初等函数，比如$\frac{\sqrt{1+x^2}}{\ln x}$、$e^{\sin x}$。它们有一个共同的好性质，就是下面的定理 3。

边界情况：分几段写的函数未必就不是这一类，要看写不写得成一个式子。$|x|$常常分两段写，可${|x|=\sqrt{x^2}}$，所以它是。$\lfloor x\rfloor$不是：它处处有定义，却在每个整数处断开，和定理 3 不合。

::anchor{id="thm-elementary-continuous"}
**定理 3**　初等函数在它的定义域里的每个区间上都:term[连续]{id="math.calculus.continuous"}。

读法：初等函数在有定义的一整段上不会断开。要找它断开的地方，就到没有定义的点去找。

这里不证。基本初等函数的图像在定义域里的每个区间上都是不断开的曲线，再用定理 1、定理 2，就得到初等函数的连续性。基本初等函数的严格处理见数学分析的[用幂级数定义指数函数与对数](lesson:math.analysis.exp-log-construction)和[用幂级数定义三角函数与 π](lesson:math.analysis.trig-construction)。

有了定理 3，在初等函数的定义区间内部求:term[极限]{id="math.calculus.limit"}只要代入，例如

$$
\lim_{x\to0}\frac{e^x+\cos x}{1+x^2}=\frac{1+1}{1}=2 .
$$

### 间断点

::anchor{id="def-discontinuity"}
设$f$在$a$附近有定义（$a$本身可以除外）。如果$f$在$a$处不:term[连续]{id="math.calculus.continuous"}，就说$a$是$f$的:term[间断点]{id="math.calculus.discontinuity"}（point of discontinuity）。

读法：两边都有图像，偏偏在这一点没接好。

为什么这样定义：不连续，是因为连续要求的三件事里至少有一件不成立。看是哪一件出了毛病，可以分成几类。

要求$f$在$a$附近有定义，是为了只谈附近有图像、却在$a$处断开的点。$\sqrt x$在$-1$附近根本没有定义，$-1$就不是它的间断点。

::anchor{id="def-removable"}
如果$\lim_{x\to a}f(x)$存在，但$f(a)$没有定义或者不等于这个:term[极限]{id="math.calculus.limit"}，$a$叫作$f$的:term[可去间断点]{id="math.calculus.removable-discontinuity"}（removable discontinuity）。

读法：两边走向同一个数，只有这一点的值缺了或者放错了。

为什么叫「可去」：把$f(a)$改成（或补成）那个极限，$a$就成了连续点，间断去掉了。开头的$\frac{x^2-4}{x-2}$在 2 处就是这样，补上 4 就行。

::anchor{id="def-jump"}
如果$f$在$a$处的:term[左极限]{id="math.calculus.left-limit"}、:term[右极限]{id="math.calculus.right-limit"}都存在但不相等，$a$叫作$f$的:term[跳跃间断点]{id="math.calculus.jump-discontinuity"}（jump discontinuity）。

读法：从左边走来是一个高度，从右边走来是另一个高度，中间隔着一级台阶。

为什么单列：两侧各有各的走向，只是接不上。连续要求$f(a)$同时等于左、右两个极限，一个数办不到。开头的邮费就是这样：在 20 克处，左极限是 1.2 元，右极限是 2.4 元，20 克整的邮费定成多少都不行。$\lfloor x\rfloor$在每个整数处、$\frac{|x|}{x}$在 0 处也是跳跃间断点。

边界情况：$f(a)$可以等于其中一侧的极限。这时$f$在那一侧单侧连续，$a$仍是跳跃间断点。

::anchor{id="def-infinite-discontinuity"}
设$a$是$f$的间断点。如果$x\to a^-$或$x\to a^+$时$f(x)$是:term[无穷大]{id="math.calculus.infinity"}（infinity），$a$叫作$f$的:term[无穷间断点]{id="math.calculus.infinite-discontinuity"}（infinite discontinuity）。

读法：至少从一侧看，图像沿着竖线${x=a}$往上或往下跑，没有尽头。

为什么单列：至少有一侧的函数值不走向任何一个数，连台阶也谈不上。比如$\frac1{x-1}$和$\frac1{(x-1)^2}$，1 都是它们的无穷间断点。

这三类不是全部。0 是$\sin\frac1x$的间断点，却不属于上面任何一类，为什么见第 8 题。

## 几何图像

![三幅小图。左图是一条上升的曲线，在 x = a 处挖成空心圆，正下方有一个实心点，下面写着可去间断点、极限存在但不等于 f(a)；中图左边一段直线停在 x = a 处的空心圆，右边一段从更高处的实心点出发，写着跳跃间断点、左右极限不相等；右图有一条竖直虚线 x = a，左边的曲线贴着它往下冲，右边的往上冲，写着无穷间断点、一侧趋于无穷大。](discontinuities.svg)

三幅图是三类常见的:term[间断点]{id="math.calculus.discontinuity"}。左图里，曲线从两边趋于空心圆的高度，:term[极限]{id="math.calculus.limit"}存在，只是实心点$f(a)$不在那里。把实心点挪进空心圆，就连上了。

中图两段各自有终点，高度不同，实心点挪到哪里都接不上。右图的函数值沿竖直虚线冲向无穷，没有可以把点挪进去的地方。

## 例题

### 例 1　找出间断点并分类

找出${f(x)=\frac{x^2-x}{x^2-1}}$的:term[间断点]{id="math.calculus.discontinuity"}，并说出每个是哪一类。

**为什么想到这么做**：$f$是:term[初等函数]{id="math.calculus.elementary-function"}，在定义域里的每个区间上都:term[连续]{id="math.calculus.continuous"}。间断只可能出在没有定义的点，也就是分母的零点${x=\pm1}$。在这两点分别求:term[极限]{id="math.calculus.limit"}，看属于哪一类。

**推导**：${x\ne\pm1}$时，

$$
f(x)=\frac{x(x-1)}{(x-1)(x+1)}=\frac{x}{x+1} .
$$

${x\to1}$时它趋于$\frac12$，极限存在，而$f(1)$没有定义。所以 1 是:term[可去间断点]{id="math.calculus.removable-discontinuity"}。

${x\to-1}$时，$\frac{x}{x+1}$的分子趋于$-1$，分母趋于 0，商的绝对值无限增大。所以$-1$是:term[无穷间断点]{id="math.calculus.infinite-discontinuity"}。

分母的两个零点，结果完全不同。补上${f(1)=\frac12}$，图像在 1 处就接好了。在$-1$处，补什么数都没有用。

### 例 2　让分段函数连续

设

$$
f(x)=\begin{cases}x^2+a,&x<2,\\3x-a,&x\ge2.\end{cases}
$$

问$a$取什么值时，$f$处处:term[连续]{id="math.calculus.continuous"}？

**为什么想到这么做**：两段都是多项式，各自在自己的范围里连续，只有分段点 2 要检查。${f(2)=6-a}$由右边一段给出，右边自然接得上，所以只要:term[左极限]{id="math.calculus.left-limit"}也等于它。

**推导**：先看两侧各走向多少。

- :term[右极限]{id="math.calculus.right-limit"}：${\lim_{x\to2^+}(3x-a)=6-a=f(2)}$。
- 左极限：${\lim_{x\to2^-}(x^2+a)=4+a}$。

连续要求${4+a=6-a}$，即${a=1}$。这时两段在 2 处的高度都是 5，正好接上。

${a\ne1}$时左、右极限不相等，2 是:term[跳跃间断点]{id="math.calculus.jump-discontinuity"}。$a$变大，左边一段往上移，右边一段往下移，只有一个$a$让两段碰头。

## 常见误区

- 「$f$在$a$处有定义、有:term[极限]{id="math.calculus.limit"}，就在$a$处:term[连续]{id="math.calculus.continuous"}。」还要两者相等。把$x^2$在 2 处的值改成 0，有定义、有极限，却不连续。
- 「:term[间断点]{id="math.calculus.discontinuity"}处函数一定没有定义。」:term[跳跃间断点]{id="math.calculus.jump-discontinuity"}处可以有定义，比如$\lfloor x\rfloor$在整数处。:term[可去间断点]{id="math.calculus.removable-discontinuity"}处也可以有定义，只是值不对。
- 「$f$在$a$处:term[左连续]{id="math.calculus.left-continuous"}，就在$a$处连续。」左连续只管左边。开头的邮费在 20 克处左连续，往右一点就跳上去了。
- 「分段函数在分段点一定间断。」两段接得上就连续，例 2 里${a=1}$时就是。
