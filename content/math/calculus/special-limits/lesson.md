---
id: math.calculus.special-limits
title: |
  两个重要极限
goal: |
  会使用$\lim_{x\to 0}\frac{\sin x}{x}=1$和$\lim_{x\to\infty}\left(1+\frac{1}{x}\right)^x=e$这两个重要极限，并知道第二个极限为什么存在。
prerequisites: [math.calculus.continuity, math.calculus.limits-at-infinity]
minutes: 23
summary: |
  $\frac{\sin x}{x}\to1$靠单位圆夹逼；$(1+\frac1x)^x\to e$靠单调有界。
status: reviewed
---

## 这一节要回答的问题

本金$1$元，年利率$100\%$。一年结一次利息，年底连本带息是$2$元。改成半年结一次，前半年的利息也生利息，年底是${\left(1+\frac12\right)^2=2.25}$元。一年结$n$次，年底是$\left(1+\frac1n\right)^n$元。

分得越细，钱越多。每天结一次、每秒结一次，会不会多到没有上限？17 世纪末，雅各布·伯努利（Jacob Bernoulli）研究过这个问题。

还有一个:term[极限]{id="math.calculus.limit"}（limit，lim）看着简单，也不好求。$x\to0$时，$\frac{\sin x}{x}$是:term[$\frac00$型]{id="math.calculus.zero-over-zero"}（indeterminate form 0/0），可分子里没有能约掉的因式。

用计算器算，${x=0.1}$处约是$0.99833$。把$x$缩小到它的十分之一，约是$0.9999833$。它像是趋于$1$，怎样确认？

## 讲解

### 第一个重要极限

设$0<x<\frac\pi2$，$x$用弧度。在单位圆上取${A=(1,0)}$，${P=(\cos x,\sin x)}$。过$A$作横轴的垂线，交射线$OP$于${T=(1,\tan x)}$（见几何图像）。

三块图形一块包着一块，算出各自的面积：

- 三角形$OAP$的底是半径，高是$\sin x$，面积是$\frac12\sin x$。
- 扇形$OAP$的:term[弧长]{id="math.calculus.arc-length"}（arc length）是$x$，面积是弧长乘半径的一半，即$\frac12x$。
- 三角形$OAT$的直角边是半径和$\tan x$，面积是$\frac12\tan x$。

所以${\sin x<x<\tan x}$。各项除以正数$\sin x$，再取倒数，得

$$
\cos x<\frac{\sin x}{x}<1 .
$$

$\cos x$是:term[初等函数]{id="math.calculus.elementary-function"}（elementary function），在$0$处:term[连续]{id="math.calculus.continuous"}（continuous）。所以$x\to0^+$时$\cos x\to1$。由:term[夹逼定理]{id="math.calculus.squeeze-theorem"}（squeeze theorem），$\frac{\sin x}{x}$的:term[右极限]{id="math.calculus.right-limit"}（right-hand limit）是$1$。它又是偶函数，:term[左极限]{id="math.calculus.left-limit"}（left-hand limit）也是$1$。

::anchor{id="thm-sin-limit"}
**:term[第一个重要极限]{id="math.calculus.first-special-limit"}（limit of $\frac{\sin x}{x}$）**　$\lim_{x\to0}\frac{\sin x}{x}=1$，这里$x$用弧度。

读法：角很小时，它的正弦和它自己几乎相等，两者的差和角比起来可以不计。

边界情况：弧度这个条件不能丢。推导里扇形的面积写成$\frac12x$，用的就是弧度。换成角度，这个:term[极限]{id="math.calculus.limit"}不是$1$，见第 7 题。

由它能派生出一串结论：

- ${\frac{\tan x}{x}=\frac{\sin x}{x}\cdot\frac1{\cos x}\to1}$。
- ${\frac{1-\cos x}{x^2}\to\frac12}$，理由见下。
- ${\frac{\arcsin x}{x}\to1}$，理由见下。

第二条先用倍角公式${1-\cos x=2\sin^2\frac x2}$，再令${u=\frac x2}$：

$$
\frac{1-\cos x}{x^2}=\frac12\left(\frac{\sin(x/2)}{x/2}\right)^2=\frac12\left(\frac{\sin u}{u}\right)^2\to\frac12 .
$$

第三条里，$\arcsin x$是$\sin x$在$\bigl[-\frac\pi2,\frac\pi2\bigr]$上的反函数。令${u=\arcsin x}$，则${x=\sin u}$。$x\to0$时$u\to0$，所以${\frac{\arcsin x}{x}=\frac{u}{\sin u}\to1}$。这两条都换了元，根据是[连续与间断](lesson:math.calculus.continuity#thm-composite-limit)里的定理 2。

第二条说的是，角很小时，$1-\cos x$大约是$\frac{x^2}2$，比$x$小得多。

### 第二个重要极限

回到结息的问题。记${a_n=\left(1+\frac1n\right)^n}$，先算几项：

| $n$ | $1$ | $2$ | $3$ | $4$ | $10$ | $100$ | $1000$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| $a_n$ | $2$ | $2.25$ | $2.370$ | $2.441$ | $2.594$ | $2.705$ | $2.717$ |

它在增大，增得越来越慢，像是停在某个数下面。为什么？

用二项式定理展开。$k\ge2$时，含$\frac1{n^k}$的那一项是

$$
\binom nk\frac1{n^k}=\frac1{k!}\left(1-\frac1n\right)\left(1-\frac2n\right)\cdots\left(1-\frac{k-1}n\right).
$$

所以

$$
\begin{aligned}
a_n&=1+1+\frac1{2!}\left(1-\frac1n\right)+\frac1{3!}\left(1-\frac1n\right)\left(1-\frac2n\right)\\
&\quad+\cdots+\frac1{n!}\left(1-\frac1n\right)\cdots\left(1-\frac{n-1}n\right).
\end{aligned}
$$

**它递增。** 把$n$换成$n+1$，每个括号$1-\frac jn$都变大，后面还多出一个正项。所以${a_n<a_{n+1}}$。

**它有上界。** 括号都小于$1$，去掉它们，哪一项都不会变小，剩下${1+1+\frac1{2!}+\cdots+\frac1{n!}}$。$k\ge1$时又有${\frac1{k!}\le\frac1{2^{k-1}}}$，于是

$$
a_n\le1+\Bigl(1+\frac12+\frac14+\cdots+\frac1{2^{n-1}}\Bigr)=3-\frac1{2^{n-1}}<3 .
$$

递增、又有上界的数列一定有:term[极限]{id="math.calculus.limit"}。直观地说，它一路往上爬，却越不过$3$，只能在某个数下面越挤越紧。这叫:term[单调有界原理]{id="math.analysis.monotone-convergence-theorem"}（monotone convergence theorem）。

这是定理，这里不证，见数学分析的[单调有界数列](lesson:math.analysis.bounded-monotone#thm-monotone-convergence)。证明要用到实数没有洞这件事。所以$\{a_n\}$是:term[收敛数列]{id="math.calculus.convergent-sequence"}（convergent sequence）。

::anchor{id="def-e"}
这个极限记作$e$，即$e=\lim_{n\to\infty}\left(1+\frac1n\right)^n\approx2.71828$，中学里以它为底的对数就是自然对数$\ln x$。

读法：年利率是$100\%$，利息时时刻刻都在结算，$1$元本金一年以后的本息就是$e$元。这回答了开头的问题：不会多到没有上限，分得再细，也越不过约$2.72$元。每天结一次，已经有约$2.71$元了。

为什么单独给它一个名字：不只是利息会遇到它。凡是增长的快慢时时刻刻和现有的数量成正比，算出来的式子里都有它。

边界情况：底数趋于$1$、指数趋于:term[无穷大]{id="math.calculus.infinity"}（infinity），这样的极限写作「$1^\infty$」。它不一定等于$1$，$e$就是一个例子。它可以是多少，由什么决定，见第 8 题。

把$n$换成实数$x$，结论照样成立。

::anchor{id="thm-e-limit"}
**:term[第二个重要极限]{id="math.calculus.second-special-limit"}（limit defining $e$）**　$\lim_{x\to\infty}\left(1+\frac1x\right)^x=e$。令$t=\frac1x$，也就是$\lim_{t\to0}(1+t)^{\frac1t}=e$。

读法：底数减去$1$，得到一个趋于零的数，指数正好是这个数的倒数。这样的幂就趋于$e$。

道理：实数$x$总夹在两个相邻的整数之间。所以能用只含整数的式子，从上下两边夹住$\left(1+\frac1x\right)^x$，再用:term[夹逼定理]{id="math.calculus.squeeze-theorem"}。$x\to-\infty$时，换元化回正的情形。两步的式子留给第 5 题。

第二种写法由换元得到。[连续与间断](lesson:math.calculus.continuity#thm-composite-limit)里换元的定理，把$a$或$b$换成$\infty$也成立，道理一样。

### 两个推论

::anchor{id="thm-log-exp-limits"}
**推论**　$\lim_{x\to0}\frac{\ln(1+x)}{x}=1$，$\lim_{x\to0}\frac{e^x-1}{x}=1$。更一般地，$a>0$时$\lim_{x\to0}\frac{a^x-1}{x}=\ln a$。

读法：在原点附近，$\ln(1+x)$和$e^x-1$都大约等于$x$。底数从$e$换成$a$，就多出一个因子$\ln a$。

道理，三个依次来：

- 第一个：${\frac{\ln(1+x)}{x}=\ln\bigl[(1+x)^{\frac1x}\bigr]}$。方括号里趋于$e$，对数在那里:term[连续]{id="math.calculus.continuous"}，所以它趋于${\ln e=1}$。
- 第二个：令${u=e^x-1}$，则${x=\ln(1+u)}$。$x\to0$时$u\to0$，并且$u\ne0$。所以${\frac{e^x-1}{x}=\frac{u}{\ln(1+u)}\to1}$。
- 第三个：${a=1}$时两边都是$0$。$a\ne1$时，${a^x=e^{x\ln a}}$，所以${\frac{a^x-1}{x}=\frac{e^{x\ln a}-1}{x\ln a}\cdot\ln a}$。$x\ln a\to0$，由第二个，它趋于$\ln a$。

这几个:term[极限]{id="math.calculus.limit"}是求$e^x$、$\ln x$的:term[导数]{id="math.calculus.derivative"}（derivative）时要用的，见[初等函数的导数](lesson:math.calculus.elementary-derivatives)。

## 几何图像

![单位圆的一段，圆心 O，A 在横轴上，OA = 1。P 在圆上，OP 和横轴的夹角是 x；过 A 的竖直线和射线 OP 交于 T。三块区域由内到外是三角形 OAP、扇形 OAP、三角形 OAT，颜色依次变淡；P 到横轴的虚线标着 sin x，AT 旁边标着 tan x。右边的图例写着三块的面积分别是 ½ sin x、½ x、½ tan x，下面写着三块一块比一块大，所以 sin x < x < tan x。](unit-circle.svg)

三块区域一块包着一块，面积由小到大，就是${\sin x<x<\tan x}$。$x$越小，三块越接近同一个细长的三角形，面积之比趋于$1$。

:::anim{component="function-plot"}
range: { x: [-2, 2], y: [-0.2, 1.2] }
functions:
  - expr: "cos(x)"
    label: |
      $\cos x$
  - expr: "sum(j, 0, 47, cos(x*(j + 0.5)/48))/48"
    label: |
      $\frac{\sin x}{x}$
  - expr: "1"
    label: |
      $y=1$
:::

橙色曲线$\frac{\sin x}{x}$夹在蓝色的$\cos x$和绿色的水平线${y=1}$之间。$x\to0$时，上下两条都趋于$1$，中间的也被挤到$1$。它在${x=0}$处没有定义，图上的曲线在那里本该空出一个点。

:::anim{component="function-plot"}
range: { x: [0, 31], y: [1.8, 4.2] }
sequences:
  - expr: "(1 + 1/n)^n"
    n: [1, 30]
    label: |
      $\left(1+\frac1n\right)^n$
  - expr: "(1 + 1/n)^(n + 1)"
    n: [1, 30]
    label: |
      $\left(1+\frac1n\right)^{n+1}$
functions:
  - expr: "e"
    label: |
      $y=e$
:::

图上横轴写作$x$，就是项数$n$。下面一串橙色的点是$\left(1+\frac1n\right)^n$，一路上升。上面一串绿色的点是它乘上$1+\frac1n$，一路下降。

两串从上下两边挤向蓝色的水平线${y=e}$。把$n$换成实数时，也是这样从上下两边夹，只是下界取的是另一个式子（第 5 题）。

## 例题

### 例 1　不能拆开的差

求$\lim_{x\to0}\frac{\tan x-\sin x}{x^3}$。

**为什么想到这么做**：$\tan x$和$\sin x$都和$x$差不多，差却小得多。拆成$\frac{\tan x}{x^3}$减$\frac{\sin x}{x^3}$，两项都是:term[无穷大]{id="math.calculus.infinity"}，相减说明不了什么。把分子写成乘积，就能套用已知的:term[极限]{id="math.calculus.limit"}。

**推导**：先把分子写成乘积，

$$
\tan x-\sin x=\frac{\sin x}{\cos x}-\sin x=\frac{\sin x(1-\cos x)}{\cos x}.
$$

于是

$$
\frac{\tan x-\sin x}{x^3}=\frac{\sin x}{x}\cdot\frac{1-\cos x}{x^2}\cdot\frac1{\cos x}.
$$

三个因子依次趋于$1,\frac12,1$，所以极限是$\frac12$。

也就是说，角很小时，正切比正弦大约多出$\frac{x^3}2$。${x=0.1}$时两者都约是$0.1$，差只有约$0.0005$。

### 例 2　化成$\left(1+\frac1t\right)^t$

求$\lim_{x\to\infty}\left(\frac{x+1}{x-1}\right)^x$。

**为什么想到这么做**：底数趋于$1$，指数趋于:term[无穷大]{id="math.calculus.infinity"}。这是「$1^\infty$」，正是:term[第二个重要极限]{id="math.calculus.second-special-limit"}的样子。先把底数写成$1+\frac1t$，再看指数和$t$差多少。

**推导**：${\frac{x+1}{x-1}=1+\frac{2}{x-1}}$。令${t=\frac{x-1}2}$，则${x=2t+1}$。$x\to\infty$时$t\to\infty$。原式化成

$$
\left(1+\frac1t\right)^{2t+1}=\left[\left(1+\frac1t\right)^t\right]^2\cdot\left(1+\frac1t\right).
$$

方括号里趋于$e$，最后一个因子趋于$1$。所以:term[极限]{id="math.calculus.limit"}是$e^2$，约$7.39$。底数趋于$1$，极限却离$1$很远。

## 常见误区

- 「$\lim_{x\to\infty}\frac{\sin x}{x}=1$。」:term[第一个重要极限]{id="math.calculus.first-special-limit"}说的是$x\to0$。$x\to\infty$时分子有界、分母是:term[无穷大]{id="math.calculus.infinity"}，:term[极限]{id="math.calculus.limit"}是$0$。
- 「$x\to\infty$时，$\left(1+\frac1x\right)^x$的底数趋于$1$，所以整个式子也趋于它。」底数每次只多出一点点，可相乘的次数也在无限增多，两边都要算进去。这里结果是$e$。
- 「$\lim_{x\to0}(1+x)^x=e$。」形式不对，指数要是$\frac1x$。$(1+x)^x$在$x\to0$时趋于${1^0=1}$。
- 「用角度量时，$\frac{\sin x}{x}$也趋于$1$。」扇形的面积只有用弧度才是$\frac12x$。换成角度，${\sin x<x<\tan x}$这一步就不成立了。
