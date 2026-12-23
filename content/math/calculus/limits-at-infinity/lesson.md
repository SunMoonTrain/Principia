---
id: math.calculus.limits-at-infinity
title: |
  无穷远处的极限与渐近线
goal: |
  会求$x\to\infty$时函数的极限和数列的极限，并据此找出曲线的水平渐近线和竖直渐近线。
prerequisites: [math.calculus.limit-laws]
minutes: 33
summary: |
  $x$或$n$无限增大时看函数的走向；趋于定值给水平渐近线。
status: reviewed
---

## 这一节要回答的问题

拿一个很大的正数$x$，比较$\sqrt{x^2+4x}$和$x$。$x$是一百万时，$x^2$是一万亿，$4x$只有四百万。后者是前者的百万分之四。把这么小的一项从根号里去掉，似乎没什么影响。

$x$再大下去，$4x$占的比例还会更小。那么两者的差$\sqrt{x^2+4x}-x$会趋于$0$，会增大得没有止境，还是停在某个数附近？两个数都在无限增大，它们的差该怎么算？

## 讲解

### $x\to\infty$时的极限

先看一个简单的函数。$x$越来越大时，$\frac{2x+1}{x-1}$的值是：

| $x$ | $10$ | $100$ | $1000$ | $10000$ |
| --- | --- | --- | --- | --- |
| $\frac{2x+1}{x-1}$ | $2.3333$ | $2.0303$ | $2.0030$ | $2.0003$ |

$x$越大，值越靠近$2$。图像往右走得越远，越贴近高度是$2$的水平线。

::anchor{id="def-limit-at-infinity"}
设$x$足够大时$f(x)$都有定义。如果$x$无限增大时，$f(x)$无限接近一个确定的数$L$，就说$x\to+\infty$时$f(x)$的:term[极限]{id="math.calculus.limit"}（limit，lim）是$L$，记作${\lim_{x\to+\infty}f(x)=L}$。让$x$取负值、$|x|$无限增大，同样定义${\lim_{x\to-\infty}f(x)=L}$，两者都等于$L$时，记作${\lim_{x\to\infty}f(x)=L}$。这些都叫作:term[无穷远处的极限]{id="math.calculus.limit-at-infinity"}（limit at infinity）。

读法：不管要求$f(x)$和$L$相差多么小，只要$x$足够大，就都做得到。

为什么这样定义：意思和$x\to a$时一样，只是把「离$a$足够近」换成了「$x$足够大」。$x\to a$要求从两侧靠近时都趋于同一个数。${x\to\infty}$不写正负号，也要求两个方向都趋于同一个$L$。

反例：$\sin x$在$-1$和$1$之间来回摆动，走得再远也不停。所以${x\to+\infty}$时它没有极限。

两个方向的极限也可能不同，比如$\arctan x$。它是$\tan x$在$\bigl(-\frac\pi2,\frac\pi2\bigr)$上的反函数。

${x\to+\infty}$时它趋于$\frac\pi2$。${x\to-\infty}$时它却趋于$-\frac\pi2$。所以$\lim_{x\to\infty}\arctan x$不存在。

$x\to\infty$时$|f(x)|$无限增大，照样说$f(x)$是:term[无穷大]{id="math.calculus.infinity"}（infinity）。例如${\lim_{x\to+\infty}x^2=+\infty}$。这时极限不存在，记号只说明它怎样不存在。

最常用的是下面三个，其中$k$是正整数：

$$
\lim_{x\to\infty}\frac1x=0,\qquad\lim_{x\to\infty}\frac1{x^k}=0,\qquad\lim_{x\to+\infty}2^{-x}=0 .
$$

$|x|$越大，$\frac1x$离$0$越近，要多近有多近，这是第一个。第二个是$k$个$\frac1x$相乘。第三个从图像上看得出来。

[极限的运算法则与夹逼定理](lesson:math.calculus.limit-laws)里的结论，对$x\to+\infty$、$x\to-\infty$都照样成立，道理一样。能用的有:term[四则运算法则]{id="math.calculus.limit-laws"}（limit laws）、开方和:term[夹逼定理]{id="math.calculus.squeeze-theorem"}（squeeze theorem）。夹逼定理里的不等式，只要在足够远处成立。

### 有理函数在无穷远处

$\frac{3x^2-x}{2x^2+5}$的分子、分母都是:term[无穷大]{id="math.calculus.infinity"}，商的法则用不上。分子、分母同除以$x^2$，得

$$
\frac{3x^2-x}{2x^2+5}=\frac{3-\frac1x}{2+\frac5{x^2}}.
$$

$x\to\infty$时，右边的分子趋于$3$，分母趋于$2$。所以:term[极限]{id="math.calculus.limit"}是$\frac32$。

::anchor{id="thm-rational-at-infinity"}
**定理**　设$p$、$q$是多项式，最高次项分别是$a_mx^m$、$b_kx^k$（${a_m\ne0}$，${b_k\ne0}$）。$x\to\infty$时：若${m<k}$，则${\frac{p(x)}{q(x)}\to0}$。若${m=k}$，则${\frac{p(x)}{q(x)}\to\frac{a_m}{b_k}}$。若${m>k}$，则$\frac{p(x)}{q(x)}$是无穷大。

读法：比一比分子、分母谁的次数高。分母高，商趋于$0$。一样高，商趋于最高次项系数之比。分子高，商的绝对值无限增大。

道理：${m\le k}$时，分子、分母同除以$x^k$，分母趋于$b_k$。分子的极限有两种：${m=k}$时是$a_m$，次数低时是$0$。用商的法则，就得到前两种情形。

${m>k}$时，改为同除以$x^m$。这时分子趋于$a_m$，不是$0$，分母却趋于$0$。由[极限的运算法则与夹逼定理](lesson:math.calculus.limit-laws#def-zero-over-zero)里讲过的边界情况，商是无穷大。

所以求有理函数的:term[无穷远处的极限]{id="math.calculus.limit-at-infinity"}，起作用的只有最高次项。边界情况：这句话只管商，不能搬到差上去。开头的$\sqrt{x^2+4x}-x$里，最大的部分互相抵消，次一级的$4x$就要紧了（例 1）。

### 数列的极限

数列$\{a_n\}$可以看成只在正整数上有定义的函数，${a_n=f(n)}$。看三个数列：

- $\frac1n$依次是$1,\frac12,\frac13,\dots$，越来越靠近$0$。
- $\frac n{n+1}$依次是$\frac12,\frac23,\frac34,\dots$，越来越靠近$1$。
- $(-1)^n$依次是$-1,1,-1,\dots$，来回跳。

::anchor{id="def-sequence-limit"}
设$\{a_n\}$是一个数列。如果$n$无限增大时，$a_n$无限接近一个确定的数$L$，就说$L$是:term[数列的极限]{id="math.calculus.sequence-limit"}（limit of a sequence），记作${\lim_{n\to\infty}a_n=L}$，也写成$n\to\infty$时${a_n\to L}$。这时数列叫作:term[收敛数列]{id="math.calculus.convergent-sequence"}（convergent sequence），也说它收敛于$L$。找不到这样的$L$的数列叫作:term[发散数列]{id="math.calculus.divergent-sequence"}（divergent sequence）。

读法：不管要求$a_n$离$L$多近，从足够靠后的某一项算起，后面的项全都做得到。

为什么这样定义：数列只在正整数上有定义，没有「靠近某个$a$」可谈。能看的只有$n$足够大时的走向，和$x\to+\infty$是一回事。把「无限接近」写成能拿来证明的话，见数学分析的[数列的极限](lesson:math.analysis.sequences-limits)。

所以$1,\frac12,\frac13,\dots$收敛于$0$，$\{(-1)^n\}$发散。${a_n=n}$也发散，它是:term[无穷大]{id="math.calculus.infinity"}，记作${\lim_{n\to\infty}n=+\infty}$。边界情况：改动数列开头的有限项，不影响它收敛不收敛，收敛时也不改变$L$。

:term[四则运算法则]{id="math.calculus.limit-laws"}、开方和:term[夹逼定理]{id="math.calculus.squeeze-theorem"}对数列也成立，道理一样。夹逼时，不等式只要从某一项起成立。

数列的极限常常可以借函数来求。如果${a_n=f(n)}$，并且${\lim_{x\to+\infty}f(x)=L}$，那么${a_n\to L}$（理由见第 8 题）。所以$\frac{n^2+1}{3n^2}$可以当成$x$的函数来求，用最高次项，得到$\frac13$。

反过来不行：数列收敛，函数不一定有:term[极限]{id="math.calculus.limit"}，反例见常见误区。

### 渐近线

再看$\frac{2x+1}{x-1}$的图像。$x$很大时，它贴着水平线${y=2}$。$x$靠近$1$时，分母趋于$0$，分子却不趋于零，它贴着一条竖线冲出去。这一横一竖两条直线，各有名字。

::anchor{id="def-horizontal-asymptote"}
如果${\lim_{x\to+\infty}f(x)=L}$，或者${\lim_{x\to-\infty}f(x)=L}$，就说直线${y=L}$是曲线${y=f(x)}$的:term[水平渐近线]{id="math.calculus.horizontal-asymptote"}（horizontal asymptote）。

读法：往右或者往左走得足够远，曲线和这条水平线要多近有多近。

::anchor{id="def-vertical-asymptote"}
如果$x\to a^+$或$x\to a^-$时$f(x)$是:term[无穷大]{id="math.calculus.infinity"}，就说直线${x=a}$是曲线${y=f(x)}$的:term[竖直渐近线]{id="math.calculus.vertical-asymptote"}（vertical asymptote）。

读法：从左边或者右边靠近$a$时，曲线沿着这条竖线冲向上方或下方，没有尽头。

为什么这样定义：这两种直线说出了曲线伸向远处时的走向。画草图时先画出它们，就有了骨架。两个定义都只要求一个方向，因为曲线的两头、一点的两侧，走向可以不同。例如$\arctan x$有两条水平渐近线，${y=\frac\pi2}$和${y=-\frac\pi2}$。

边界情况：曲线可以穿过水平渐近线。$\frac{2x^2+x}{x^2+1}$在$x\to\infty$时趋于$2$。可它在${x=2}$处正好等于$2$，曲线在那里从${y=2}$的下方穿到上方。

分母的零点也不一定给出竖直渐近线。$\frac{x^2-1}{x-1}$在${x\ne1}$时等于$x+1$。$x\to1$时它趋于$2$，不是无穷大，图像在那里只缺一个点。

## 几何图像

:::anim{component="function-plot"}
range: { x: [-6, 10], y: [-6, 8] }
functions:
  - expr: "(a*x + 1)/(x - 1)"
    label: |
      $y=\frac{ax+1}{x-1}$
  - expr: "a"
    label: |
      $y=a$
sequences:
  - expr: "(a*n + 1)/(n - 1)"
    n: [2, 10]
    label: |
      $a_n=\frac{an+1}{n-1}$
sliders:
  - name: a
    min: -2
    max: 3
    step: 0.5
    default: 2
    label: |
      系数$a$
:::

蓝色曲线是${y=\frac{ax+1}{x-1}}$，橙色水平线是${y=a}$。往左、往右走得越远，曲线越贴近这条水平线，它是:term[水平渐近线]{id="math.calculus.horizontal-asymptote"}。竖线${x=1}$没有画出。曲线在它两侧冲出画面，它是:term[竖直渐近线]{id="math.calculus.vertical-asymptote"}。

绿色的点是数列${a_n=\frac{an+1}{n-1}}$，从${n=2}$画起。它们都落在曲线上，随曲线一起趋于$a$。

把$a$拖到$-1$，分子变成$-(x-1)$。函数在${x\ne1}$时恒等于$-1$，竖直渐近线消失了。

## 例题

### 例 1　无穷大减无穷大

回答开头的问题：求$\lim_{x\to+\infty}\bigl(\sqrt{x^2+4x}-x\bigr)$。

**为什么想到这么做**：两项都是:term[无穷大]{id="math.calculus.infinity"}，差的法则用不上。式子是根式减去一项，乘上$\sqrt{x^2+4x}+x$再除回去，平方差会让$x^2$抵消。

**推导**：${x>0}$时，

$$
\sqrt{x^2+4x}-x=\frac{(x^2+4x)-x^2}{\sqrt{x^2+4x}+x}=\frac{4x}{\sqrt{x^2+4x}+x}.
$$

分子、分母同除以$x$。因为${x>0}$，所以${\frac{\sqrt{x^2+4x}}x=\sqrt{1+\frac4x}}$，上式等于

$$
\frac4{\sqrt{1+\frac4x}+1}.
$$

$x\to+\infty$时${\frac4x\to0}$，分母趋于$2$。所以:term[极限]{id="math.calculus.limit"}是$2$。

开头的差既不趋于$0$，也不会增大得没有止境，它停在$2$附近。$x$是一百万时，它已经是$1.999998$。

这也说得通：$(x+2)^2$是$x^2+4x+4$，只比根号里多$4$。所以这个根式和$x+2$几乎一样大。$4x$占的比例再小，也把根号的值抬高了约$2$。

### 例 2　找渐近线

求曲线${y=\frac{x^2+x-2}{x^2-4}}$的:term[水平渐近线]{id="math.calculus.horizontal-asymptote"}和:term[竖直渐近线]{id="math.calculus.vertical-asymptote"}。

**为什么想到这么做**：水平渐近线看$x\to\pm\infty$，用最高次项。分母不为零的点，代入就得到:term[极限]{id="math.calculus.limit"}，不会是:term[无穷大]{id="math.calculus.infinity"}。所以竖直渐近线只可能在分母的零点$2$和$-2$处。还要先约分，看看是不是只缺一个点。

**推导**：分子、分母次数相同，最高次项系数都是$1$。$x\to\infty$时${y\to1}$，水平渐近线是${y=1}$。

$x$不等于$2$和$-2$时，

$$
y=\frac{(x+2)(x-1)}{(x+2)(x-2)}=\frac{x-1}{x-2}.
$$

- ${x\to2}$时，分子趋于$1$，分母趋于$0$。商是无穷大，${x=2}$是竖直渐近线。
- ${x\to-2}$时，$y$趋于${\frac{-3}{-4}=\frac34}$。图像只缺一个点，${x=-2}$不是渐近线。

分母有两个零点，竖直渐近线却只有一条。画草图时，在${x=-2}$处画一个空心圆就够了。

## 常见误区

- 「曲线不会穿过它的:term[水平渐近线]{id="math.calculus.horizontal-asymptote"}。」渐近线只管远处的走向。曲线可以穿过它，甚至穿过无穷多次（第 7 题）。
- 「分母为零的点都给出:term[竖直渐近线]{id="math.calculus.vertical-asymptote"}。」要先约分：例 2 里的${x=-2}$只是缺一个点。
- 「$\lim_{x\to\infty}$只看$x\to+\infty$。」它要求两个方向趋于同一个数。$\arctan x$在两个方向的:term[极限]{id="math.calculus.limit"}不同，所以$\lim_{x\to\infty}\arctan x$不存在。
- 「数列${a_n=f(n)}$收敛，$\lim_{x\to+\infty}f(x)$就存在。」$n$是正整数时，${\sin(\pi n)=0}$，这个数列收敛于$0$。可函数$\sin(\pi x)$一直在$-1$和$1$之间摆动，没有极限。
