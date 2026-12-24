---
id: math.analysis.uniform-continuity
title: |
  一致连续
goal: |
  会区分连续与一致连续，并证明闭区间上的连续函数一致连续（康托尔定理）。
prerequisites: [math.analysis.continuity, math.analysis.subsequences]
minutes: 23
summary: |
  一个$\delta$管住整个区间叫一致连续；闭区间上连续就一致连续。
status: reviewed
---

## 这一节要回答的问题

$x^2$和$\sqrt x$在$[0,+\infty)$上都处处:term[连续]{id="math.analysis.continuous-function"}（continuous）。$x^2$的图像在每一点的坡度都是有限的，$\sqrt x$的图像在$0$处却是竖直向上的。

给定误差，比如 1，想找一个距离$\delta$。不管两点在哪里，只要相距不到$\delta$，函数值就相差不到 1。$x^2$和$\sqrt x$，哪一个找不到这样的$\delta$？

这件事有用处。把一个区间切成小段，用每段上的一个函数值代替整段。我们希望有一个细度处处都够用。什么样的函数、在什么样的区间上，做得到这一点？

## 讲解

### 一个 δ 管住整个区间

先看${f(x)=2x+1}$。这时${|f(x)-f(y)|=2|x-y|}$。只要${|x-y|<\frac\varepsilon2}$，不管两点在哪里，函数值都相差不到$\varepsilon$。

$x^2$就不是这样。[连续函数的严格定义](lesson:math.analysis.continuity)里证它在$a$处:term[连续]{id="math.analysis.continuous-function"}，取的$\delta$随$|a|$变大而变小。在$[0,+\infty)$上，换什么办法取也没有用。取${x_n=n+\frac1n}$，${y_n=n}$，两者越来越近，可

$$
x_n^2-y_n^2=2+\frac{1}{n^2}>2 .
$$

无论$\delta$多小，总有相距不到$\delta$、函数值却相差超过$2$的两点。

::anchor{id="def-uniform-continuity"}
设$f$定义在区间$I$上。如果任给$\varepsilon>0$，都存在$\delta>0$，使得对$I$里所有满足$|x-y|<\delta$的$x$、$y$，都有$|f(x)-f(y)|<\varepsilon$，就说$f$在$I$上:term[一致连续]{id="math.analysis.uniform-continuity"}（uniformly continuous）。

读法：给定误差以后，有一个距离对整个区间都管用。两点只要离得比它近，不管在哪里，函数值的差都在误差以内。

把它和「在$I$上处处连续」用量词并排写出来：

$$
\begin{aligned}
\text{连续：}&\quad\forall a\in I,\ \forall\varepsilon>0,\ \exists\delta>0,\ \forall x\in I\ \bigl(|x-a|<\delta\bigr),\ |f(x)-f(a)|<\varepsilon ;\\
\text{一致连续：}&\quad\forall\varepsilon>0,\ \exists\delta>0,\ \forall a\in I,\ \forall x\in I\ \bigl(|x-a|<\delta\bigr),\ |f(x)-f(a)|<\varepsilon .
\end{aligned}
$$

为什么这样定义：两行只差「$\forall a$」和「$\exists\delta$」的先后。连续时先给定点$a$，再找$\delta$，所以它可以随$a$变。一致连续时，$\delta$在$a$之前就选定了，只能依赖$\varepsilon$，对所有的点「一致」地管用。

所以一致连续的函数一定连续，反过来不一定。它说的是函数在整个区间上的性质，不是在某一点的性质。

把定义否定，就得到「不一致连续」的数列说法。这时有一个正数$\varepsilon_0$，区间里还有两串点$x_n$、$y_n$，满足

$$
x_n-y_n\to0,\qquad|f(x_n)-f(y_n)|\ge\varepsilon_0 .
$$

依次取${\delta=\frac1n}$，每次都有不合要求的两点，就挑出了这两串。反过来，有这样两串点，不管取哪个$\delta$都不行。

前面的$x^2$就是这样。$\ln x$在$(0,1]$上也是。取${x_n=e^{-n}}$，${y_n=e^{-n-1}}$。两串都趋于 0，函数值却总相差 1。

### 康托尔定理

::anchor{id="thm-heine-cantor"}
**定理**　闭区间$[a,b]$上的:term[连续函数]{id="math.analysis.continuous-function"}（continuous function）一定:term[一致连续]{id="math.analysis.uniform-continuity"}。这叫作:term[康托尔定理]{id="math.analysis.heine-cantor-theorem"}（Heine-Cantor theorem）。

读法：在闭区间上，只要处处连续，就自动有一个管住整个区间的$\delta$。

:::proof
**证明**：用反证法。假设$f$在$[a,b]$上不一致连续。由数列说法，有正数$\varepsilon_0$和这个区间里的$x_n$、$y_n$，满足

$$
|x_n-y_n|<\frac1n,\qquad|f(x_n)-f(y_n)|\ge\varepsilon_0 .
$$

$\{x_n\}$:term[有界]{id="math.analysis.bounded-sequence"}（bounded sequence）。由:term[致密性定理]{id="math.analysis.bolzano-weierstrass"}（Bolzano-Weierstrass theorem），它有:term[子列]{id="math.analysis.subsequence"}（subsequence）${x_{n_k}\to\xi}$。又${a\le x_{n_k}\le b}$，由:term[保不等式性]{id="math.analysis.order-limit-theorem"}（order limit theorem），${\xi\in[a,b]}$。

对应的$y_{n_k}$也趋于$\xi$，因为

$$
|y_{n_k}-\xi|\le|y_{n_k}-x_{n_k}|+|x_{n_k}-\xi|<\frac{1}{n_k}+|x_{n_k}-\xi| ,
$$

右边趋于$0$。

$f$在$\xi$处连续。由[连续函数的严格定义](lesson:math.analysis.continuity#thm-sequential-continuity)的定理 1，$f(x_{n_k})$和$f(y_{n_k})$都趋于$f(\xi)$，两者的差趋于 0。可这个差的绝对值总不小于$\varepsilon_0$，矛盾。
:::

为什么想到这么做：不一致连续时，有一对对「坏点」$x_n$、$y_n$，彼此越来越近。致密性定理从中挑出一部分，让它们一起挤到某一点$\xi$。可在$\xi$处，连续本身就不允许附近有函数值相差$\varepsilon_0$的两点。

三个条件各用在一处：

- 区间有界，才保证有:term[收敛]{id="math.analysis.convergent-sequence"}（convergent sequence）的子列。$x^2$在$[0,+\infty)$上，坏点跑向无穷远。
- 区间是闭的，$\xi$才一定在定义域里。$\ln x$在$(0,1]$上，坏点挤向 0，0 却不在定义域里。
- $f$在$\xi$处连续，最后一步才成立。

定理只说闭区间上的连续函数一定行，没有说别的区间上一定不行。$\sqrt x$在无界的$[0,+\infty)$上也一致连续（例 1）。$x\sin\frac1x$在不闭的$(0,1]$上也一致连续（例 2）。只是这些都得另外证明。

## 几何图像

:::anim{component="function-plot"}
range: { x: [-0.5, 4], y: [-1.5, 11.5] }
functions:
  - expr: "x^2"
    label: |
      $y=x^2$
  - expr: "a^2 + eps"
    label: |
      $y=a^2+\varepsilon$
  - expr: "a^2 - eps"
    label: |
      $y=a^2-\varepsilon$
points:
  - { x: "a", y: "a^2" }
  - { x: "a - (sqrt(a^2 + eps) - a)", y: "(a - (sqrt(a^2 + eps) - a))^2" }
  - { x: "sqrt(a^2 + eps)", y: "a^2 + eps" }
sliders:
  - name: a
    min: 0.85
    max: 3
    step: 0.05
    default: 1
    label: |
      点$a$
  - name: eps
    min: 0.2
    max: 2
    step: 0.1
    default: 1
    label: |
      $\varepsilon$
:::

中间的点是$(a,a^2)$，两条横线夹出$a^2$的$\varepsilon$:term[邻域]{id="math.analysis.neighborhood"}（neighborhood）。左右两个点的横坐标是$a\pm\delta$，其中${\delta=\sqrt{a^2+\varepsilon}-a}$。这是在$a$处能取的最大的$\delta$，因为右边那个点正好碰到上面那条横线。

把$a$往右拖，曲线越来越陡。同样高的横带，只装得下越来越窄的一段$x$。$a$可以一直往右，$\delta$就趋于 0。所以$x^2$在$[0,+\infty)$上不:term[一致连续]{id="math.analysis.uniform-continuity"}。

在$[0,3]$上，$a$最大是 3，$\delta$缩到那里为止。取${a=3}$时的$\delta$，对整个区间都管用。滑块$a$从$0.85$起，是为了让左边那个点留在$[0,+\infty)$里。

![左：sin(1/x) 上成对的点越挤越近、函数值总差 1；右：x sin(1/x) 夹在 y = ±x 之间，补上原点后在闭区间上连续](sin-pair.svg)

两个函数都在$0$附近摆动无穷多次，这是例 2 的图。左边是$\sin\frac1x$，图上标出的每一对点，横坐标越来越近，高度却总是$0$和$1$。所以它在$(0,1]$上不一致连续。

右边$x\sin\frac1x$的摆幅被$y=\pm x$压住。补上$f(0)=0$，它就成了$[0,1]$上的:term[连续函数]{id="math.analysis.continuous-function"}。由:term[康托尔定理]{id="math.analysis.heine-cantor-theorem"}，它一致连续。

## 例题

### 例 1　$\sqrt x$在$[0,+\infty)$上一致连续

**为什么想到这么做**：$[0,+\infty)$不是有界的闭区间，:term[康托尔定理]{id="math.analysis.heine-cantor-theorem"}用不上，只能直接找$\delta$。$\sqrt x$在$0$处最陡，越往右越平，最难的地方是$0$附近。其中一点取$0$时，函数值的差正好是$\sqrt{|x-y|}$。所以猜想别处的差都不超过它。

**推导**：设${x\ge y\ge0}$。先证${\sqrt x\le\sqrt y+\sqrt{x-y}}$。两边都不是负数，比较平方就行。右边的平方是

$$
y+2\sqrt{y(x-y)}+(x-y)\ge x .
$$

所以${0\le\sqrt x-\sqrt y\le\sqrt{x-y}}$。$x$、$y$哪个大都一样，总有

$$
\bigl|\sqrt x-\sqrt y\bigr|\le\sqrt{|x-y|} .
$$

任给${\varepsilon>0}$，取${\delta=\varepsilon^2}$。${|x-y|<\delta}$时，${|\sqrt x-\sqrt y|<\sqrt\delta=\varepsilon}$。这个$\delta$和两点在哪里无关，所以$\sqrt x$在$[0,+\infty)$上:term[一致连续]{id="math.analysis.uniform-continuity"}。

开头的问题就有了答案：找不到$\delta$的是$x^2$，不是$\sqrt x$。$\sqrt x$在$0$处虽然竖直，陡的只有短短一段，在那一段里升不了多高。$x^2$的坡度处处有限，却越往右越陡，没有尽头。

### 例 2　$\sin\frac1x$与$x\sin\frac1x$

证明在区间$(0,1]$上，$\sin\frac1x$不:term[一致连续]{id="math.analysis.uniform-continuity"}，而$x\sin\frac1x$一致连续。

**为什么想到这么做**：两个函数都在$(0,1]$的每一点:term[连续]{id="math.analysis.continuous-function"}，区别在$0$附近。$\sin\frac1x$在那里来回摆动，摆幅不减，正好找「越挤越近、函数值却总差$1$」的点对。

$x\sin\frac1x$的摆幅越来越小。补上$0$处的值，它就成了闭区间上的连续函数，可以用:term[康托尔定理]{id="math.analysis.heine-cantor-theorem"}。

**推导**：先看$\sin\frac1x$。取

$$
x_n=\frac{1}{2n\pi},\qquad y_n=\frac{1}{2n\pi+\pi/2} .
$$

它们都在$(0,1]$里，都趋于$0$，所以${x_n-y_n\to0}$。而${\sin\frac1{x_n}=0}$，${\sin\frac1{y_n}=1}$，函数值总相差$1$。由数列说法，$\sin\frac1x$在$(0,1]$上不一致连续。

再看$x\sin\frac1x$。令$g(x)=x\sin\frac1x$（$0<x\le1$），$g(0)=0$。$g$在$(0,1]$上连续。在$0$处，${|g(x)-g(0)|\le|x|}$，也连续。

所以$g$是$[0,1]$上的连续函数，由康托尔定理，它在$[0,1]$上一致连续。缩小到$(0,1]$，同一个$\delta$照样管用。

两个函数在 0 附近都摆动无穷多次。这里妨碍一致连续的不是摆动的次数，是摆幅不肯变小。

## 常见误区

- 「在区间的每一点都:term[连续]{id="math.analysis.continuous-function"}，就:term[一致连续]{id="math.analysis.uniform-continuity"}。」不对：$x^2$在$[0,+\infty)$上处处连续，却不一致连续。$\ln x$在$(0,1]$上也是。:term[康托尔定理]{id="math.analysis.heine-cantor-theorem"}要求区间是闭区间$[a,b]$。
- 「:term[有界]{id="math.analysis.bounded-function"}（bounded function）的连续函数一定一致连续。」不对：$\sin\frac1x$在$(0,1]$上有界、连续，却不一致连续（例 2）。
- 「一致连续的函数，导数一定有界。」不对：$\sqrt x$在$0$附近的导数要多大有多大，它在$[0,+\infty)$上照样一致连续（例 1）。
- 「一致连续是函数在某一点的性质。」不对，它说的是一个$\delta$对整个区间都管用，离开了区间就没有意义。同一个$x^2$，在$[0,3]$上一致连续，在$[0,+\infty)$上就不是。
