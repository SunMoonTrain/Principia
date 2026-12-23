---
id: math.calculus.infinitesimal-orders
title: |
  无穷小的比较
goal: |
  会比较无穷小的阶，用等价无穷小替换求极限，并读懂$o(x)$记号。
prerequisites: [math.calculus.special-limits]
minutes: 24
summary: |
  趋于零的快慢用比值的极限比较；乘除里可以换成等价无穷小。
status: reviewed
---

## 这一节要回答的问题

$x$很小时，${\sin2x\approx2x}$，${\ln(1+5x)\approx5x}$。求$\lim_{x\to0}\frac{\sin2x}{\ln(1+5x)}$时，把上下各换成这样的近似，得$\frac25$，完全正确。

$\tan x$和$\sin x$也都约等于$x$。求$\lim_{x\to0}\frac{\tan x-\sin x}{x^3}$时，照样把两个都换成$x$，分子就没有了。看上去:term[极限]{id="math.calculus.limit"}（limit，lim）是$0$。可拿计算器取${x=0.1}$一算，这个比约是$0.501$。

同样的替换，为什么一次对、一次错？要说清楚，先得会比较趋于零的快慢。

## 讲解

### 无穷小

::anchor{id="def-infinitesimal"}
如果$\lim_{x\to a}\alpha(x)=0$，就说$x\to a$时$\alpha(x)$是:term[无穷小]{id="math.calculus.infinitesimal"}（infinitesimal）。把$x\to a$换成$x\to a^+$、$x\to\infty$、$n\to\infty$等，说法一样。

读法：无穷小是一个正在趋于零的量，说它的时候要说清是在哪个过程里。

为什么起这个名字：求:term[$\frac00$型]{id="math.calculus.zero-over-zero"}（indeterminate form 0/0）的:term[极限]{id="math.calculus.limit"}，比的正是两个趋于零的量。给它们起个名字，就能谈谁快谁慢。

边界情况：无穷小是一个趋于零的函数，不是一个很小的数。$10^{-100}$不是无穷小，常数里只有$0$是。$x^2$在${x\to0}$时是无穷小，在${x\to1}$时就不是。

有两条常用的事实：

- $\lim_{x\to a}f(x)=L$，就是说$f(x)-L$在${x\to a}$时是无穷小。所以$f(x)$可以写成$L$加上一个无穷小。
- 无穷小乘有界的函数还是无穷小。设在$a$附近${|g|\le M}$，那么${|\alpha g|\le M|\alpha|}$。右边趋于$0$，由:term[夹逼定理]{id="math.calculus.squeeze-theorem"}（squeeze theorem），左边也趋于$0$。例如${x\to0}$时的$x\sin\frac1x$。

### 无穷小的比较

先看几个数。${x\to0}$时下面四个量都趋于$0$，${x=0.01}$时它们约是：

| $x$ | $x^2$ | $\sin x$ | $1-\cos x$ |
| --- | --- | --- | --- |
| $0.01$ | $0.0001$ | $0.0099998$ | $0.00005$ |

$\sin x$几乎和$x$一样大。$x^2$却小得多，只有$x$的$\frac1{100}$。$1-\cos x$差不多是$x^2$的一半。快慢看比值就清楚了。

下面设$\alpha$、$\beta$都是${x\to a}$时的:term[无穷小]{id="math.calculus.infinitesimal"}。还要求在$a$附近${\beta\ne0}$，$a$本身除外。没写明的:term[极限]{id="math.calculus.limit"}，都指${x\to a}$时的极限。

::anchor{id="def-higher-order"}
如果$\lim\frac{\alpha}{\beta}=0$，就说$\alpha$是比$\beta$:term[高阶的无穷小]{id="math.calculus.higher-order-infinitesimal"}（infinitesimal of higher order），记作$\alpha=o(\beta)$，读作「小 o」。

::anchor{id="def-same-order"}
如果$\lim\frac{\alpha}{\beta}=c$，$c$是不为零的数，就说$\alpha$与$\beta$是:term[同阶无穷小]{id="math.calculus.same-order-infinitesimal"}（infinitesimals of the same order）。

::anchor{id="def-equivalent"}
如果$\lim\frac{\alpha}{\beta}=1$，就说$\alpha$与$\beta$是:term[等价无穷小]{id="math.calculus.equivalent-infinitesimal"}（equivalent infinitesimals），记作$\alpha\sim\beta$。

::anchor{id="def-order-k"}
如果$\alpha$与$(x-a)^k$是同阶无穷小（$k>0$，只看$(x-a)^k$有定义的一侧），就说$\alpha$是${x-a}$的:term[$k$阶无穷小]{id="math.calculus.infinitesimal-order"}（infinitesimal of order k）；$x\to0$时说是$x$的$k$阶无穷小。

为什么用比值来比，三种情形各说明一件事：

- 比值趋于$0$：$\alpha$和$\beta$比起来，小得可以忽略。例如$x^2=o(x)$。
- 比值趋于不为零的$c$：两者最终差不多成比例。例如${\frac{1-\cos x}{x^2}\to\frac12}$，所以$1-\cos x$是$x$的二阶无穷小。
- 比值趋于$1$：两者几乎相等，相对误差趋于零。例如${\frac{\sin x}{x}\to1}$，所以$\sin x\sim x$。

$\alpha$比$\beta$高阶，反过来也说$\beta$比它低阶。高阶的那个趋于零更快。

边界情况：两个无穷小不一定能比。看${x\to0}$时的$x\sin\frac1x$和$x$。比值是$\sin\frac1x$，没有极限。这两个谁高阶、是否同阶，都说不上。

$o(\beta)$不是某一个确定的函数，它的意思是「比$\beta$高阶的某个无穷小」。$x^2$可以写成$o(x)$，$x^3$也可以。所以带$o$的等式，读法和普通的等式不一样，见第 8 题。

### 常用的等价无穷小

下表是${x\to0}$时常用的:term[等价无穷小]{id="math.calculus.equivalent-infinitesimal"}，理由大多来自[两个重要极限](lesson:math.calculus.special-limits)。表里的$\arcsin x$是$\sin x$在$\bigl[-\frac\pi2,\frac\pi2\bigr]$上的反函数（inverse function）。$\arctan x$是$\tan x$在$\bigl(-\frac\pi2,\frac\pi2\bigr)$上的反函数。

| 等价无穷小 | 理由 |
| --- | --- |
| ${\sin x\sim x}$，${\tan x\sim x}$，${\arcsin x\sim x}$ | :term[第一个重要极限]{id="math.calculus.first-special-limit"}（limit of $\frac{\sin x}{x}$）和它的推论 |
| ${\arctan x\sim x}$ | 令${u=\arctan x}$，${\frac{\arctan x}{x}=\frac{u}{\tan u}\to1}$ |
| ${1-\cos x\sim\frac12x^2}$ | ${\frac{1-\cos x}{x^2}\to\frac12}$ |
| ${\ln(1+x)\sim x}$，${e^x-1\sim x}$ | :term[第二个重要极限]{id="math.calculus.second-special-limit"}（limit defining $e$）的推论 |
| ${a^x-1\sim x\ln a}$（${a>0}$，${a\ne1}$） | 同上 |
| ${(1+x)^\mu-1\sim\mu x}$（${\mu\ne0}$） | 见下 |

最后一行的理由：${(1+x)^\mu=e^{\mu\ln(1+x)}}$，所以

$$
\frac{(1+x)^\mu-1}{x}=\frac{e^{\mu\ln(1+x)}-1}{\mu\ln(1+x)}\cdot\frac{\mu\ln(1+x)}{x}\to1\cdot\mu .
$$

表里的$x$可以换成别的式子，这就是换元。条件是这个式子趋于$0$，并且在附近不等于$0$。例如${x\to0}$时，$\sin3x^2\sim3x^2$，$\sqrt{1+2x}-1\sim x$。

### 等价无穷小替换

::anchor{id="thm-equivalent-substitution"}
**定理**　设$\alpha\sim\alpha'$，$\beta\sim\beta'$，并且$\lim\frac{\alpha'}{\beta'}$存在，那么$\lim\frac{\alpha}{\beta}=\lim\frac{\alpha'}{\beta'}$。

读法：求比值的:term[极限]{id="math.calculus.limit"}时，分子、分母可以各自换成和它等价的量。

道理：把比值拆成三个因子，

$$
\frac{\alpha}{\beta}=\frac{\alpha}{\alpha'}\cdot\frac{\alpha'}{\beta'}\cdot\frac{\beta'}{\beta}.
$$

头尾两个都趋于$1$，中间的趋于$\lim\frac{\alpha'}{\beta'}$。

分子或分母是几个因子相乘时，每个因子都可以换。道理一样：换一个因子，只多出一个趋于$1$的比。这里说的是整个分子、整个分母的因子。开头第一个极限就是这样算的：

$$
\lim_{x\to0}\frac{\sin2x}{\ln(1+5x)}=\lim_{x\to0}\frac{2x}{5x}=\frac25.
$$

加减里的项不能随便换，开头第二个极限就错在这里。[两个重要极限](lesson:math.calculus.special-limits)例 1 算过，它是$\frac12$，不是$0$。

毛病在于，:term[等价无穷小]{id="math.calculus.equivalent-infinitesimal"}只保证相对误差趋于零。把$\tan x$、$\sin x$都换成$x$，各扔掉了一点误差。两式相减，$x$正好抵消，剩下的恰恰就是被扔掉的误差。分母$x^3$和它一样小，所以不能不管。

::anchor{id="thm-equivalent-o"}
**定理**　$\alpha\sim\beta$当且仅当$\alpha-\beta=o(\beta)$，也就是$\alpha=\beta+o(\beta)$。

读法：和$\beta$等价，就是等于$\beta$加上一个比$\beta$小得多的零头。

道理：${\frac{\alpha-\beta}{\beta}=\frac{\alpha}{\beta}-1}$。左边趋于$0$，就是$\frac\alpha\beta$趋于$1$。于是上表可以读成

$$
\begin{gathered}
\sin x=x+o(x),\qquad\ln(1+x)=x+o(x),\\
1-\cos x=\frac12x^2+o(x^2).
\end{gathered}
$$

每个式子都是主要部分，加上一个更高阶的误差。以后:term[泰勒公式]{id="math.calculus.taylor-formula"}（Taylor's formula，见[泰勒公式](lesson:math.calculus.taylor-polynomial)）会把误差里的主要部分也一项项写出来。

## 几何图像

:::anim{component="function-plot"}
range: { x: [-0.9, 0.9], y: [-1.3, 1.5] }
functions:
  - expr: "x"
    label: |
      $y=x$
  - expr: "sin(x)"
    label: |
      $\sin x$
  - expr: "tan(x)"
    label: |
      $\tan x$
  - expr: "ln(1 + x)"
    label: |
      $\ln(1+x)$
  - expr: "exp(x) - 1"
    label: |
      $e^x-1$
:::

五条曲线在原点附近挤成一条：另外四条都和$x$是:term[等价无穷小]{id="math.calculus.equivalent-infinitesimal"}。离原点远一些就分开了。等价只说${x\to0}$时比值趋于$1$，不说别处相等。

:::anim{component="function-plot"}
range: { x: [-3, 3], y: [-0.2, 2.5] }
functions:
  - expr: "(1 - cos(x)) / abs(x)^k"
    label: |
      $\frac{1-\cos x}{|x|^k}$
  - expr: "0.5"
    label: |
      $y=\frac12$
sliders:
  - name: k
    min: 1
    max: 3
    step: 0.25
    default: 1.5
    label: |
      比较用的幂次$k$
:::

蓝色曲线是$1-\cos x$和$|x|^k$的比值。拖动$k$，看它在原点附近往哪里走：

- ${k<2}$时，它往$0$落。$1-\cos x$比$|x|^k$高阶。
- ${k>2}$时，越靠近原点它升得越高，没有上限。$1-\cos x$比$|x|^k$低阶。
- ${k=2}$时，它贴向高$\frac12$的橙色水平线。比值趋于一个不为零的数，所以$1-\cos x$是$x$的二阶:term[无穷小]{id="math.calculus.infinitesimal"}。

## 例题

### 例 1　乘积里的替换

求$\lim_{x\to0}\frac{(1-\cos x)\ln(1+3x)}{x^2\arctan x}$。

**为什么想到这么做**：分子、分母都是几个:term[无穷小]{id="math.calculus.infinitesimal"}相乘。每个因子都能换成等价的幂，乘除里替换是允许的。

**推导**：${1-\cos x\sim\frac12x^2}$，${\ln(1+3x)\sim3x}$，${\arctan x\sim x}$。由:term[等价无穷小]{id="math.calculus.equivalent-infinitesimal"}替换，

$$
\lim_{x\to0}\frac{(1-\cos x)\ln(1+3x)}{x^2\arctan x}=\lim_{x\to0}\frac{\frac12x^2\cdot3x}{x^2\cdot x}=\frac32.
$$

换完以后，分子、分母都是$x^3$的常数倍。两边趋于零一样快，:term[极限]{id="math.calculus.limit"}就是两个系数之比。

### 例 2　整块换元

求$\lim_{x\to0}\frac{e^x-e^{\sin x}}{x-\sin x}$。

**为什么想到这么做**：分子是加减，不能把$e^x$、$e^{\sin x}$分别替换。提出公因子$e^{\sin x}$，剩下的$e^{x-\sin x}-1$正是「$e^u-1$」的样子。这里${u=x-\sin x}$趋于$0$，可以整块替换，用不着知道$u$本身是几阶。

**推导**：先提出公因子，

$$
e^x-e^{\sin x}=e^{\sin x}\bigl(e^{x-\sin x}-1\bigr).
$$

${x\ne0}$时${|\sin x|<|x|}$，所以${u=x-\sin x}$不为零。又${u\to0}$，于是${e^u-1\sim u}$，

$$
\lim_{x\to0}\frac{e^x-e^{\sin x}}{x-\sin x}=\lim_{x\to0}e^{\sin x}\cdot\frac{e^{u}-1}{u}=1\cdot1=1.
$$

:term[极限]{id="math.calculus.limit"}是$1$，说明分子和分母是等价的:term[无穷小]{id="math.calculus.infinitesimal"}。在$0$附近，两个指数相差多少，$e^x$和$e^{\sin x}$几乎就相差多少。

## 常见误区

- 「:term[无穷小]{id="math.calculus.infinitesimal"}就是很小的数。」它说的是一个趋于零的过程，$10^{-100}$再小也不是无穷小。
- 「加减里的项也能放心换成:term[等价无穷小]{id="math.calculus.equivalent-infinitesimal"}。」$\tan x-\sin x$换成$x-x$就错了。能放心换的，是整个分子、整个分母的因子。和差先化成乘积，或者整块替换（例 2）。
- 「任意两个无穷小都能比较阶。」讲解里的$x\sin\frac1x$和$x$就比不了，因为比值来回摆动，不趋于哪个数。
