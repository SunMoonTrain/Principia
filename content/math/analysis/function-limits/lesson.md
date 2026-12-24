---
id: math.analysis.function-limits
title: |
  函数极限的严格定义
goal: |
  会用$\varepsilon$-$\delta$语言证明函数的极限，并用海涅定理把它和数列的极限联系起来。
prerequisites: [math.analysis.limit-arithmetic]
minutes: 32
summary: |
  $\lim_{x\to a}f(x)=L$：任给$\varepsilon>0$，有$\delta>0$，使$0<|x-a|<\delta$时$|f(x)-L|<\varepsilon$。
status: reviewed
---

## 这一节要回答的问题

$\sin\frac1x$和$\sqrt{|x|}\sin\frac1x$都在$0$附近摆动无穷多次。图像放大多少倍，$0$旁边都还有画不完的来回。${x\to0}$时，它们有没有极限？

微积分里说过，前一个没有极限，理由是它不靠近哪一个数。真要证明，就得说明每个实数都不是它的极限。实数有无穷多个，怎么排除得完？

后一个同样画不完。它是不是也没有极限？

:term[数列的极限]{id="math.analysis.sequence-limit"}（limit of a sequence，lim）已经有了$\varepsilon$-$N$的说法，能拿来证明。:term[函数的极限]{id="math.analysis.function-limit"}（limit of a function）也要有这样一句话，才答得了上面两个问题。

## 讲解

### 从 ε-N 到 ε-δ

看${f(x)=2x+1}$。${x\to1}$时它趋于$3$，误差是${|f(x)-3|=2|x-1|}$：

- 要误差小于$0.01$，只要${|x-1|<0.005}$。
- 要误差小于任给的$\varepsilon$，只要${|x-1|<\frac\varepsilon2}$。

数列里说的是「$n$足够大」。这里换成「$x$离$a$足够近」，用一个正数$\delta$衡量多近。

和数列不同的是，这里不让$x$等于$a$。$f$在$a$处可能没有定义，开头的两个函数在$0$处就是这样。即使有定义，那个值也和${x\to a}$时的走向无关。所以只看$a$附近、去掉$a$本身的那些点。

::anchor{id="def-punctured-neighborhood"}
设$\delta>0$。集合$\{x:0<|x-a|<\delta\}$，也就是$a$的$\delta$:term[邻域]{id="math.analysis.neighborhood"}（neighborhood）去掉$a$本身，叫作$a$的$\delta$:term[去心邻域]{id="math.analysis.punctured-neighborhood"}（punctured neighborhood）。

读法：离$a$不到$\delta$、又不是$a$的那些数。它们排成$(a-\delta,a)$和$(a,a+\delta)$两段，中间缺了$a$这一点。

### 函数极限的定义

::anchor{id="def-function-limit"}
设函数$f$在$a$的某个:term[去心邻域]{id="math.analysis.punctured-neighborhood"}里有定义，$L$是实数。如果任给$\varepsilon>0$，都存在$\delta>0$，使得当$0<|x-a|<\delta$时都有$|f(x)-L|<\varepsilon$，就说$x\to a$时$f(x)$的:term[极限]{id="math.analysis.function-limit"}是$L$，记作$\lim_{x\to a}f(x)=L$，或$f(x)\to L\ (x\to a)$。

用量词写出来是

$$
\forall\varepsilon>0,\ \exists\delta>0,\ \forall x\ \bigl(0<|x-a|<\delta\bigr),\quad |f(x)-L|<\varepsilon .
$$

读法：不管要求误差多小，只要$x$离$a$足够近、又不是$a$本身，误差就达到要求。

为什么这样定义：$\varepsilon$是对「$f(x)$离$L$多近」的要求。$\delta$是对这个要求的回应，可以随$\varepsilon$变，只要存在就行。

条件${0<|x-a|}$把${x=a}$排除在外。所以极限和$f(a)$是多少无关，$f(a)$没有定义也不要紧。例如把$2x+1$在 1 处的值改成 0，${x\to1}$时的极限仍是$3$。

边界情况：看符号函数（sign function）

$$
\operatorname{sgn}x=\begin{cases}1,&x>0,\\0,&x=0,\\-1,&x<0.\end{cases}
$$

它在${x\to0}$时没有极限。任取实数$L$，由绝对值不等式，${|1-L|+|-1-L|\ge2}$。所以${|1-L|}$和${|-1-L|}$中至少有一个不小于$1$。

可$0$的每个去心邻域里，$1$和$-1$两种函数值都有。取${\varepsilon=1}$，就找不到$\delta$。

照[否定多重量词的定理](lesson:math.logic-sets.nested-quantifiers#thm-nested-negation)，把定义里的量词逐个否定，就得到「${x\to a}$时$f(x)$不趋于$L$」：

$$
\exists\varepsilon_0>0,\ \forall\delta>0,\ \exists x\ \bigl(0<|x-a|<\delta\bigr),\quad |f(x)-L|\ge\varepsilon_0 .
$$

读法：有一个固定的距离$\varepsilon_0$。不管离$a$多近，都还有$a$以外的点，函数值离$L$至少这么远。

### 用定义证明函数的极限

和数列一样分三步：

1. 任给${\varepsilon>0}$。
2. 找出$\delta$。
3. 验证${0<|x-a|<\delta}$时${|f(x)-L|<\varepsilon}$。

来证${\lim_{x\to2}x^2=4}$。误差是

$$
|x^2-4|=|x-2|\,|x+2| .
$$

因子$|x+2|$也随$x$变，所以先把$x$限制在 2 附近。若${|x-2|<1}$，则${1<x<3}$，${|x+2|<5}$。这时${|x^2-4|\le5|x-2|}$。

:::proof
**证明**：任给${\varepsilon>0}$，取${\delta=\min\bigl\{1,\frac\varepsilon5\bigr\}}$。当${0<|x-2|<\delta}$时，${|x-2|<1}$，所以

$$
|x^2-4|\le5|x-2|<5\delta\le\varepsilon .
$$
:::

这里的$\delta$要同时满足两个要求：

- 不超过$1$，好让${|x+2|<5}$。
- 不超过$\frac\varepsilon5$，好让最后的结果小于$\varepsilon$。

取两者中较小的一个，两个要求就都满足了。

### 海涅定理

::anchor{id="thm-heine"}
**定理**　设$f$在$a$的:term[去心邻域]{id="math.analysis.punctured-neighborhood"}$\{x:0<|x-a|<\rho\}$里有定义。$\lim_{x\to a}f(x)=L$，当且仅当：对这个去心邻域里每个趋于$a$的数列$\{x_n\}$，都有$f(x_n)\to L$。这叫作:term[海涅定理]{id="math.analysis.heine-theorem"}（Heine's theorem）。

读法：极限是$L$，就是说不管沿哪一串$a$以外的点趋于$a$，函数值都趋于它。

:::proof
**证明**：先设${\lim_{x\to a}f(x)=L}$，$\{x_n\}$在这个去心邻域里，${x_n\to a}$。任给${\varepsilon>0}$，有正数$\delta$，使${0<|x-a|<\delta}$时

$$
|f(x)-L|<\varepsilon .
$$

又${x_n\to a}$，所以从某一项起${|x_n-a|<\delta}$。各项都不等于$a$，所以从这一项起${|f(x_n)-L|<\varepsilon}$。这说明${f(x_n)\to L}$。

反过来用反证法。假设$f(x)$不趋于$L$。按否定的说法，有一个${\varepsilon_0>0}$，对每个$\delta$都找得到坏点。依次取${\delta=\min\bigl\{\rho,\frac1n\bigr\}}$，得到$x_n$满足

$$
0<|x_n-a|<\delta\le\frac1n,\qquad |f(x_n)-L|\ge\varepsilon_0 .
$$

于是$\{x_n\}$在这个去心邻域里，${x_n\to a}$。$f(x_n)$却不:term[收敛]{id="math.analysis.convergent-sequence"}（convergent sequence）于$L$，和条件矛盾。
:::

为什么它有用：它把函数的:term[极限]{id="math.analysis.function-limit"}化成了数列的:term[极限]{id="math.analysis.sequence-limit"}，数列极限的定理就能搬过来。唯一性、:term[极限的四则运算法则]{id="math.analysis.algebraic-limit-theorem"}（algebraic limit theorem）、:term[夹逼定理]{id="math.analysis.squeeze-theorem"}（squeeze theorem），对函数极限都成立。

例如设${x\to a}$时${f(x)\to A}$，${g(x)\to B}$。任取一个趋于$a$、各项都不是$a$的数列$\{x_n\}$。由数列的和的法则，${f(x_n)+g(x_n)\to A+B}$。由海涅定理，${f(x)+g(x)\to A+B}$。

商的法则还要求${B\ne0}$。这时在定义里取${\varepsilon=\frac{|B|}2}$，可知在$a$的某个去心邻域里，$g$不会等于 0，商才有定义。

它也是证明极限不存在的利器，有两种用法：

- 找两个趋于$a$、各项不等于$a$的数列，让$f$沿它们趋于不同的数。
- 找一个这样的数列，让$f(x_n)$:term[发散]{id="math.analysis.divergent-sequence"}（divergent sequence）。

这就不用逐个排除$L$了。极限若是某个$L$，$f$沿每个这样的数列都得趋于这个$L$。两个数列给出不同的数，就没有哪个$L$合格。例 2 就是这样做的。

### 单侧极限与 x → +∞

::anchor{id="def-one-sided-limit"}
设$f$在$a$的右边附近，即某个$(a,a+\rho)$上有定义。把函数极限定义里的条件${0<|x-a|<\delta}$换成${a<x<a+\delta}$，得到的$L$叫作$f$在$a$处的右极限（right-hand limit），记作$\lim_{x\to a^+}f(x)$。同样，$f$在$a$的左边附近有定义时，把条件换成${a-\delta<x<a}$，得到左极限（left-hand limit），记作$\lim_{x\to a^-}f(x)$。两者统称:term[单侧极限]{id="math.analysis.one-sided-limit"}（one-sided limit）。

读法：只从一边靠近$a$，看函数值趋于哪个数，另一边怎样都不管。

为什么要分开看两侧：有的函数只在$a$的一侧有定义，比如$\sqrt x$在$0$处。有的函数在两侧走向不同，比如$\operatorname{sgn}x$在$0$处。

设$f$在$a$的某个:term[去心邻域]{id="math.analysis.punctured-neighborhood"}里有定义。${\lim_{x\to a}f(x)=L}$，当且仅当左、右极限都存在并且等于$L$：

- 已知:term[极限]{id="math.analysis.function-limit"}是$L$，同一个$\delta$两边都能用。
- 已知左、右极限都是$L$，给定$\varepsilon$，左右两边各有一个$\delta$，取较小的那个就行。

$\operatorname{sgn}x$在 0 处的右极限是$1$，左极限是$-1$。两者不相等，又一次说明它在$0$处没有极限。

:term[海涅定理]{id="math.analysis.heine-theorem"}对单侧极限同样成立，只要把数列换成从那一侧趋于$a$的数列。

::anchor{id="def-limit-at-infinity"}
设$f$在某个$(c,+\infty)$上有定义，$L$是实数。如果任给$\varepsilon>0$，都存在实数$X\ge c$，使得当$x>X$时都有$|f(x)-L|<\varepsilon$，就说$x\to+\infty$时$f(x)$的极限是$L$，记作$\lim_{x\to+\infty}f(x)=L$。

读法：不管要求误差多小，只要$x$足够大，$f(x)$就达到要求。它和数列的:term[极限]{id="math.analysis.sequence-limit"}几乎一样，只是正整数$n$换成了实数$x$。${x\to-\infty}$类似，把${x>X}$换成${x<X}$。

反例：$\sin x$在${x\to+\infty}$时没有极限。任取$L$，和上面一样，${|1-L|}$和${|-1-L|}$中至少有一个不小于 1。而无论$X$多大，后面都有${\sin x=1}$和${\sin x=-1}$的点。所以取${\varepsilon=1}$时，找不到这样的$X$。

## 几何图像

![ε-δ 的图：竖带里（去掉 a）的曲线全落在横带里](epsilon-delta.svg)

横带是$L$的$\varepsilon$:term[邻域]{id="math.analysis.neighborhood"}。竖带是$a$的$\delta$邻域。竖带里那段加粗的曲线全在横带里，这就是「${0<|x-a|<\delta}$时${|f(x)-L|<\varepsilon}$」。

点$(a,L)$画成空心圆，$f(a)$在别处，画成实心点。它不影响:term[极限]{id="math.analysis.function-limit"}是$L$。对这条曲线，把$\varepsilon$缩得很小时，$\delta$也得跟着缩小。

:::anim{component="function-plot"}
range: { x: [-0.02, 0.35], y: [-1.3, 1.3] }
functions:
  - expr: "sin(1 / x)"
    label: |
      $y=\sin\frac1x$
points:
  - { x: "1 / (k * pi)", y: "0" }
  - { x: "1 / (2 * k * pi + pi / 2)", y: "1" }
sliders:
  - name: k
    min: 1
    max: 20
    step: 1
    default: 1
    label: |
      $k$
:::

两个标出的点，横坐标是$\frac{1}{k\pi}$和$\frac{1}{2k\pi+\pi/2}$，也就是例 2 两个数列的第$k$项。拖动滑块把$k$调大，两个点一起向$0$靠近。前一个的高度却总是$0$，后一个总是$1$。例 2 就用这两串点说明，$\sin\frac1x$在${x\to0}$时没有极限。

## 例题

### 例 1　$\lim_{x\to3}\frac1x=\frac13$

**为什么想到这么做**：误差是

$$
\left|\frac1x-\frac13\right|=\frac{|x-3|}{3|x|} .
$$

分子能任意小。可分母里的$|x|$在$x$靠近$0$时会很小，把整个式子放大。所以先把$x$限制在$3$附近，让$|x|$有一个正的下界（lower bound）。然后像证明${x^2\to4}$那样取$\delta$。

**推导**：若${|x-3|<1}$，则${2<x<4}$，于是

$$
\left|\frac1x-\frac13\right|=\frac{|x-3|}{3x}\le\frac{|x-3|}{6} .
$$

任给${\varepsilon>0}$，取${\delta=\min\{1,6\varepsilon\}}$。当${0<|x-3|<\delta}$时，

$$
\left|\frac1x-\frac13\right|\le\frac{|x-3|}{6}<\frac{\delta}{6}\le\varepsilon .
$$

所以${\lim_{x\to3}\frac1x=\frac13}$。

要误差小于 0.01，照这样取，$\delta$是 0.06。只要$x$和 3 相差不到 0.06，倒数就相差不到 0.01。

### 例 2　$\lim_{x\to0}\sin\frac1x$不存在

**为什么想到这么做**：在$0$附近，$\sin\frac1x$总在$-1$和 1 之间来回摆动，看上去不趋于任何数。要证明「不存在」，用:term[海涅定理]{id="math.analysis.heine-theorem"}最直接。挑两串趋于$0$的点，一串上函数值总是$0$，另一串上总是$1$。

**推导**：取${x_n=\frac{1}{n\pi}}$，${y_n=\frac{1}{2n\pi+\pi/2}}$。它们都趋于$0$，各项都不等于$0$。而

$$
\sin\frac{1}{x_n}=\sin n\pi=0,\qquad \sin\frac{1}{y_n}=\sin\Bigl(2n\pi+\frac\pi2\Bigr)=1 .
$$

假设${\lim_{x\to0}\sin\frac1x=L}$存在。由海涅定理，这两列函数值都:term[收敛]{id="math.analysis.convergent-sequence"}于$L$。于是${L=0}$，又${L=1}$，矛盾。所以:term[极限]{id="math.analysis.function-limit"}不存在。

开头的第一个问题有了答案：不必一个一个排除实数，两串点就把它们全排除了。

再看$\sqrt{|x|}\sin\frac1x$。任给${\varepsilon>0}$，取${\delta=\varepsilon^2}$。当${0<|x|<\delta}$时，

$$
\left|\sqrt{|x|}\sin\frac1x-0\right|\le\sqrt{|x|}<\sqrt\delta=\varepsilon .
$$

所以它有极限，极限是$0$。两个函数都摆动无穷多次。差别在摆幅：前一个的摆幅一直是$1$，后一个的被因子$\sqrt{|x|}$压到了$0$。

## 常见误区

- 「$\lim_{x\to a}f(x)$就是$f(a)$。」不对：:term[极限]{id="math.analysis.function-limit"}不管$f(a)$。$\sqrt{|x|}\sin\frac1x$在$0$处没有定义，极限却是$0$。两者相等，正是[连续函数的严格定义](lesson:math.analysis.continuity)要讲的:term[连续]{id="math.analysis.continuous-function"}（continuous）。
- 「$\delta$要取满足条件的最大的那个。」不必：定义只要求$\delta$存在，比够用的$\delta$更小的正数也都够用。
- 「$\delta$取得够小，就能应付所有的$\varepsilon$。」不对：$\delta$一般要随$\varepsilon$变。讲解开头的$2x+1$，${\delta=0.005}$应付得了误差小于 0.01。要求换成小于 0.001，它就不够了：$x$取 1.002，误差还有 0.004。
- 「${\lim_{x\to a}f(x)=L}$，${x_n\to a}$，就有${f(x_n)\to L}$。」还要各项不等于$a$。例如把$2x+1$在 1 处的值改成 0，${x\to1}$时的极限是$3$。每一项都是 1 的数列趋于 1，沿它的函数值却一直是 0。
