---
id: math.calculus.elementary-derivatives
title: |
  初等函数的导数
goal: |
  会推导正弦、余弦、指数和对数函数的导数，并求由它们组合成的函数的导数。
prerequisites: [math.calculus.derivative-rules, math.calculus.special-limits]
minutes: 24
summary: |
  由两个重要极限推出$\sin x$、$e^x$、$\ln x$等的导数，$(e^x)'=e^x$。
status: reviewed
---

## 这一节要回答的问题

北京夏至那天，白天约有 15 小时，冬至只有约 9 小时 20 分。春分前后，白天每天都要长出两分多钟。可到了夏至，前后两天只差一两秒。白天最长的时候，为什么偏偏变得最慢？

昼长在一年里起起落落，很像一条正弦曲线。要说清它哪一天变得快，就要求$\sin x$的:term[导数]{id="math.calculus.derivative"}（derivative）。

多项式和有理函数的导数已经会求了。可是$\sin x$、$e^x$、$\ln x$不是用加减乘除拼出来的，求导只能回到:term[差商]{id="math.calculus.difference-quotient"}（difference quotient）。它们的差商都是$\frac00$型，该用哪些:term[极限]{id="math.calculus.limit"}（limit，lim）来算？

## 讲解

### 正弦与余弦

由两角和的公式，${\sin(x+h)=\sin x\cos h+\cos x\sin h}$。所以$\sin x$的:term[差商]{id="math.calculus.difference-quotient"}是

$$
\frac{\sin(x+h)-\sin x}{h}=\sin x\cdot\frac{\cos h-1}{h}+\cos x\cdot\frac{\sin h}{h}.
$$

${h\to0}$时，两个分式各趋于多少？

- 由:term[第一个重要极限]{id="math.calculus.first-special-limit"}（limit of $\frac{\sin x}{x}$），${\frac{\sin h}h\to1}$。
- [两个重要极限](lesson:math.calculus.special-limits)里求过${\frac{1-\cos h}{h^2}\to\frac12}$，所以${\frac{\cos h-1}{h}=-h\cdot\frac{1-\cos h}{h^2}\to0}$。

于是差商趋于$\cos x$。

::anchor{id="thm-sin-cos"}
**定理 1**　$(\sin x)'=\cos x$，$(\cos x)'=-\sin x$，这里$x$用弧度。

读法：正弦曲线在每一点的斜率，就是余弦在那一点的值。余弦曲线的斜率，是正弦的相反数。

$\cos x$的推导一样。由${\cos(x+h)=\cos x\cos h-\sin x\sin h}$，

$$
\frac{\cos(x+h)-\cos x}{h}=\cos x\cdot\frac{\cos h-1}{h}-\sin x\cdot\frac{\sin h}{h}\to-\sin x .
$$

从图像上看也对得上。$\sin x$在波峰、波谷处:term[切线]{id="math.calculus.tangent-line"}（tangent line）水平，那里$\cos x$正好是$0$。在$\bigl(0,\frac\pi2\bigr)$上$\sin x$上升，$\cos x$为正。在$\bigl(\frac\pi2,\pi\bigr)$上$\sin x$下降，$\cos x$为负。

现在回答开头的问题，取一个简化的模型。从春分算起，让$x$在一年里从$0$均匀地增加到$2\pi$。昼长取成${12+2.8\sin x}$小时。它对$x$的:term[导数]{id="math.calculus.derivative"}是$2.8\cos x$。

$x$每天增加${\frac{2\pi}{365}\approx0.0172}$。这个增量很小，昼长一天的变化就近似是导数乘上它：

- 春分时${x=0}$，${\cos x=1}$，导数最大。一天约多${2.8\times0.0172\approx0.048}$小时，也就是近 3 分钟。
- 夏至时${x=\frac\pi2}$，${\cos x=0}$，导数是零。照模型算，前后一天只差约 1.5 秒。

所以昼长到了最长，变化的快慢正好经过零。正弦曲线在波峰处是平的，在穿过中线的地方最陡。真实的昼长不严格是正弦曲线，数会差一点，快慢的次序是一样的。

边界情况：$x$必须用弧度，因为推导里用的第一个重要极限只对弧度成立。换成角度，公式要改，见第 7 题。

由:term[商法则]{id="math.calculus.quotient-rule"}（quotient rule），在${\cos x\ne0}$的点，

$$
(\tan x)'=\Bigl(\frac{\sin x}{\cos x}\Bigr)'=\frac{\cos x\cdot\cos x-\sin x\cdot(-\sin x)}{\cos^2x}=\frac1{\cos^2x}.
$$

它总是正的，所以正切曲线的每一支都一路上升。

### 指数函数

$e^x$的:term[差商]{id="math.calculus.difference-quotient"}里，可以把$e^x$提出来：

$$
\frac{e^{x+h}-e^x}{h}=e^x\cdot\frac{e^h-1}{h}\to e^x .
$$

最后一步用了[两个重要极限](lesson:math.calculus.special-limits#thm-log-exp-limits)里的推论，${\frac{e^h-1}h\to1}$。底数换成$a$，由同一处的推论，${\frac{a^h-1}h\to\ln a}$，所以

$$
\frac{a^{x+h}-a^x}h=a^x\cdot\frac{a^h-1}h\to a^x\ln a .
$$

::anchor{id="thm-exp"}
**定理 2**　$(e^x)'=e^x$。$a>0$时，$(a^x)'=a^x\ln a$。

读法：$e^x$的:term[导数]{id="math.calculus.derivative"}就是它自己。曲线${y=e^x}$上每一点的:term[切线]{id="math.calculus.tangent-line"}斜率，等于这一点的高度。一般的$a^x$，斜率和高度成正比，比值是$\ln a$。

例如${y=2^x}$在${x=0}$处的切线斜率是${\ln2\approx0.693}$。这正是[函数极限的直观](lesson:math.calculus.limits-intuition)第 4 题用计算器猜过的那个:term[极限]{id="math.calculus.limit"}。

边界情况：${a=1}$时$a^x$恒为$1$，导数是零。${\ln1=0}$，公式照样对。${0<a<1}$时${\ln a<0}$，导数是负的，曲线一路下降。

### 对数函数

设${x>0}$。令${t=\frac hx}$，$\ln x$的:term[差商]{id="math.calculus.difference-quotient"}是

$$
\frac{\ln(x+h)-\ln x}{h}=\frac1h\ln\Bigl(1+\frac hx\Bigr)=\frac1x\cdot\frac{\ln(1+t)}{t}.
$$

${h\to0}$时${t\to0}$，并且${t\ne0}$。由[两个重要极限](lesson:math.calculus.special-limits#thm-log-exp-limits)里的推论，${\frac{\ln(1+t)}t\to1}$，所以差商趋于$\frac1x$。

${x<0}$时，${\ln|x|=\ln(-x)}$。它的差商可以化成同一个式子：

$$
\frac{\ln(-x-h)-\ln(-x)}{h}=\frac1h\ln\frac{-x-h}{-x}=\frac1h\ln\Bigl(1+\frac hx\Bigr).
$$

所以它也趋于$\frac1x$。一般的底数用换底公式${\log_ax=\frac{\ln x}{\ln a}}$，只多一个常数因子。

::anchor{id="thm-log"}
**定理 3**　$x>0$时$(\ln x)'=\frac1x$。$x\ne0$时$(\ln|x|)'=\frac1x$。$x>0$、$a>0$、$a\ne1$时$(\log_ax)'=\frac1{x\ln a}$。

读法：自然对数曲线在$x$处的斜率，是$x$的倒数。换成以$a$为底，还要再除以$\ln a$。

$\frac1x$随$x$增大而减小，但一直是正的。所以曲线${y=\ln x}$一直在升，却越升越慢。$x$是$100$时，斜率只有$0.01$。

$\ln|x|$的:term[导数]{id="math.calculus.derivative"}在${x<0}$时也是$\frac1x$，是负数。这一条以后求:term[原函数]{id="math.calculus.antiderivative"}（antiderivative）时要用。

### 实数次幂

[求导的四则运算法则](lesson:math.calculus.derivative-rules)里的:term[幂法则]{id="math.calculus.power-rule"}（power rule）只管整数次幂。现在设${x>0}$，$a$是任意实数。${a=0}$时$x^0$恒为$1$，:term[导数]{id="math.calculus.derivative"}是零。下面看${a\ne0}$。

令${t=\frac hx}$，:term[差商]{id="math.calculus.difference-quotient"}是

$$
\frac{(x+h)^a-x^a}h=x^{a-1}\cdot\frac{(1+t)^a-1}{t}.
$$

再令${u=a\ln(1+t)}$，则${(1+t)^a=e^u}$，后一个因子化成

$$
\frac{(1+t)^a-1}{t}=\frac{e^u-1}{u}\cdot a\cdot\frac{\ln(1+t)}{t}\to1\cdot a\cdot1=a .
$$

这里用了[连续与间断](lesson:math.calculus.continuity#thm-composite-limit)里换元的定理。${t\to0}$时${u\to0}$。${t\ne0}$时${u\ne0}$，符合定理的条件。

::anchor{id="thm-real-power"}
**定理 4**　对任何实数$a$，$x>0$时$(x^a)'=ax^{a-1}$。

读法：指数是整数、分数还是无理数，求导的办法都一样：指数拿下来作系数，指数再减$1$。

比如${a=\frac12}$时，${(\sqrt x)'=\frac12x^{-\frac12}=\frac1{2\sqrt x}}$，和[导数的定义](lesson:math.calculus.derivative)例 1 一致。

要求${x>0}$，是因为${x<0}$时，$x^{\sqrt2}$这样的幂没有定义。指数是整数时，${x<0}$也行，那是幂法则管的。

把上面求出的导数列成表，$a$是常数：

| 函数 | 导数 | 函数 | 导数 |
| --- | --- | --- | --- |
| $x^a$（${x>0}$） | $ax^{a-1}$ | $e^x$ | $e^x$ |
| $\sin x$ | $\cos x$ | $a^x$（${a>0}$） | $a^x\ln a$ |
| $\cos x$ | $-\sin x$ | $\ln\lvert x\rvert$ | $\frac1x$ |
| $\tan x$ | $\frac1{\cos^2x}$ | $\log_ax$（${a>0}$，${a\ne1}$） | $\frac1{x\ln a}$ |

配上:term[乘积法则]{id="math.calculus.product-rule"}（product rule）和:term[商法则]{id="math.calculus.quotient-rule"}，由它们加减乘除得到的函数都能求导。还差两类：

- $e^{2x}$、$\sin x^2$这样的复合函数，要用:term[链式法则]{id="math.calculus.chain-rule"}（chain rule），见[链式法则](lesson:math.calculus.chain-rule)。
- :term[反三角函数]{id="math.calculus.inverse-trigonometric-functions"}（inverse trigonometric functions），要用:term[反函数的求导法则]{id="math.calculus.inverse-function-rule"}（inverse function rule），见[隐函数与反函数的求导](lesson:math.calculus.implicit-differentiation)。

## 几何图像

:::anim{component="function-plot"}
range: { x: [-6.3, 6.3], y: [-2, 2] }
functions:
  - expr: "sin(x)"
    label: |
      $y=\sin x$
  - expr: "cos(x)"
    label: |
      $y=\cos x$
  - expr: "sin(a) + cos(a)*(x - a)"
    label: |
      $\sin x$在$x=a$处的切线
points:
  - { x: "a", y: "sin(a)" }
  - { x: "a", y: "cos(a)" }
sliders:
  - name: a
    min: -6
    max: 6
    step: 0.1
    default: 0.8
    label: |
      切点的横坐标$a$
:::

绿色直线是蓝色曲线$\sin x$在${x=a}$处的:term[切线]{id="math.calculus.tangent-line"}。它的斜率等于橙色曲线$\cos x$在同一个$a$处的高度。

把$a$拖到蓝色曲线的波峰、波谷附近，切线差不多水平，橙色曲线上的点也差不多落在横轴上。${a=0}$时切线是${y=x}$，斜率$1$就是:term[第一个重要极限]{id="math.calculus.first-special-limit"}。

## 例题

### 例 1　乘积和商

求${y=x^2e^x}$和${y=\frac{\ln x}{x}}$（${x>0}$）的:term[导数]{id="math.calculus.derivative"}，并找出第二条曲线上:term[切线]{id="math.calculus.tangent-line"}水平的点。

**为什么想到这么做**：第一个是乘积，第二个是商，各个因子的导数都在表里。分别用:term[乘积法则]{id="math.calculus.product-rule"}和:term[商法则]{id="math.calculus.quotient-rule"}。

**推导**：

$$
\begin{aligned}
(x^2e^x)'&=2x\cdot e^x+x^2\cdot e^x=x(x+2)e^x,\\
\Bigl(\frac{\ln x}x\Bigr)'&=\frac{\frac1x\cdot x-\ln x\cdot1}{x^2}=\frac{1-\ln x}{x^2}.
\end{aligned}
$$

第二个等于$0$，当且仅当${\ln x=1}$，即${x=e}$。所以切线水平的点是$\bigl(e,\frac1e\bigr)$。

$x$比$e$小时斜率为正，比$e$大时斜率为负。过了$e$，对数虽然还在增大，增大的倍数却比不上分母，商就变小。

### 例 2　切线水平的点有无穷多个

曲线${y=e^x\sin x}$上，哪些点的:term[切线]{id="math.calculus.tangent-line"}是水平的？

**为什么想到这么做**：切线水平就是:term[导数]{id="math.calculus.derivative"}为$0$。$y$是$e^x$和$\sin x$的乘积，用:term[乘积法则]{id="math.calculus.product-rule"}求导，再解三角方程。

**推导**：

$$
y'=e^x\sin x+e^x\cos x=e^x(\sin x+\cos x).
$$

$e^x$总是正的，所以${y'=0}$当且仅当${\sin x+\cos x=0}$。$\cos x$为零的地方，$\sin x$是$\pm1$，方程不成立。所以可以除以$\cos x$，得${\tan x=-1}$。解得${x=-\frac\pi4+k\pi}$，$k$是整数。

在这些点上，${\sin x=(-1)^{k+1}\frac{\sqrt2}2}$。对应的点是

$$
\Bigl(-\frac\pi4+k\pi,\ (-1)^{k+1}\frac{\sqrt2}2e^{-\frac\pi4+k\pi}\Bigr).
$$

这些点每隔$\pi$出现一个，高度一正一负。每往右一个，高度的绝对值变为原来的$e^\pi$倍，约$23$倍，所以曲线往右摆得越来越厉害。

## 常见误区

- 「$(a^x)'=xa^{x-1}$。」那是$x^a$的公式搬错了地方。$a^x$的变量在指数上，${(2^x)'=2^x\ln2}$。它在${x=1}$处是${2\ln2\approx1.386}$，错的公式给出的是$1$。
- 「$(\cos x)'=\sin x$。」$\cos x$在$(0,\pi)$上一直在减小，:term[导数]{id="math.calculus.derivative"}应当为负。正确的是$-\sin x$。
- 「角用角度时，$(\sin x)'=\cos x$照样成立。」在${x=0}$处就对不上。照公式，那里的斜率是$1$。可斜率是$\frac{\sin x}x$在$0$处的:term[极限]{id="math.calculus.limit"}，用角度时它不是$1$。
