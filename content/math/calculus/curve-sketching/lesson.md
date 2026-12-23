---
id: math.calculus.curve-sketching
title: |
  函数作图
goal: |
  会综合定义域、渐近线、单调性和凹凸性画出函数图像的草图。
prerequisites: [math.calculus.concavity]
minutes: 22
summary: |
  先由定义域和渐近线搭骨架，再由$f'$、$f''$的正负定升降和弯向。
status: reviewed
---

## 这一节要回答的问题

用描点法画${y=\frac{x^2}{x-1}}$的图像。先算六个点：

| $x$ | $-2$ | $-1$ | $0$ | $2$ | $3$ | $4$ |
| --- | --- | --- | --- | --- | --- | --- |
| $y$ | $-1.33$ | $-0.5$ | $0$ | $4$ | $4.5$ | $5.33$ |

六个点一路往上，用光滑的线连起来，是一条一直上升的曲线，看上去很顺。再多算两个点，就露馅了。${x=0.9}$时$y$是$-8.1$。${x=1.1}$时$y$却是$12.1$。

点都没算错，图却画错了。描多少个点才放心？不靠多描点，能不能知道曲线往哪里去、在哪里转弯？:term[极限]{id="math.calculus.limit"}（limit，lim）和:term[导数]{id="math.calculus.derivative"}（derivative）各能告诉我们什么，怎样拼成一张草图？

## 讲解

### 斜渐近线

[无穷远处的极限与渐近线](lesson:math.calculus.limits-at-infinity)第 7 题说，${y=x+\frac1x}$在远处贴着直线${y=x}$。两者的差是$\frac1x$，趋于 0。这条直线不水平，所以不是:term[水平渐近线]{id="math.calculus.horizontal-asymptote"}（horizontal asymptote），可作用一样。

::anchor{id="def-oblique-asymptote"}
如果有常数$k\ne0$和$b$，使$\lim_{x\to+\infty}\bigl[f(x)-(kx+b)\bigr]=0$，就说直线$y=kx+b$是曲线$y=f(x)$在$x\to+\infty$时的:term[斜渐近线]{id="math.calculus.oblique-asymptote"}（oblique asymptote）。$x\to-\infty$时同样定义。

读法：往右走得足够远，曲线和这条斜线的高度差要多小有多小。

为什么这样定义：远处的曲线看上去就是这条直线。草图里先画出它，再让曲线贴着它画。${k=0}$时，式子说的就是水平渐近线。

::anchor{id="thm-oblique-asymptote"}
**定理**　$y=kx+b$（$k\ne0$）是曲线$y=f(x)$在$x\to+\infty$时的斜渐近线，当且仅当$k=\lim_{x\to+\infty}\frac{f(x)}x$，$b=\lim_{x\to+\infty}\bigl[f(x)-kx\bigr]$，两个:term[极限]{id="math.calculus.limit"}都存在。$x\to-\infty$时同理。

读法：$k$是曲线在远处的倾斜程度，$b$是扣掉$kx$以后剩下的高度。两步都求得出一个数，并且$k$不是$0$，才有斜渐近线。

道理：设${f(x)-kx-b\to0}$。除以$x$，得${\frac{f(x)}x-k-\frac bx\to0}$。$\frac bx$趋于$0$，所以${\frac{f(x)}x\to k}$。再由假设，${f(x)-kx\to b}$。

反过来，${f(x)-kx\to b}$就是${f(x)-(kx+b)\to0}$，这正是定义。

用起来先求$k$，再求$b$。有理函数也可以做多项式除法，直接看出来（例 1）。

边界情况：$x\to+\infty$时，下面三个函数都没有斜渐近线，原因各不相同。

- $x^2$：$\frac{x^2}x$就是$x$，没有极限。它升得比任何直线都快。
- $\sqrt x$：$\frac{\sqrt x}x$趋于 0，可$k$不能是 0。
- $x+\sqrt x$：第一步得到${k=1}$。可第二步的$f(x)-x$是$\sqrt x$，没有极限。

### 作图的步骤

画草图，就是把下面四类信息一项项求出来，再拼到一起。

1. 定义域和对称性。$f$是偶函数（even function）时，图像关于$y$轴对称。$f$是奇函数（odd function）时，图像关于原点对称，两种都只要画一半。能求的话，再求出和坐标轴的交点。
2. 渐近线。在定义域的断点和端点处看:term[单侧极限]{id="math.calculus.one-sided-limit"}（one-sided limit），找:term[竖直渐近线]{id="math.calculus.vertical-asymptote"}（vertical asymptote）。$f$在某点有定义却不:term[连续]{id="math.calculus.continuous"}（continuous）的，那一点也要看。再看$x\to+\infty$和$x\to-\infty$，找:term[水平渐近线]{id="math.calculus.horizontal-asymptote"}或:term[斜渐近线]{id="math.calculus.oblique-asymptote"}，两个方向分开求。
3. $f'$的正负。由它定出单调区间和:term[极值点]{id="math.calculus.extremum-point"}（extremum point），见[单调性与极值的判别](lesson:math.calculus.monotonicity)。
4. $f''$的正负。由它定出凹凸区间和:term[拐点]{id="math.calculus.inflection-point"}（inflection point），见[凹凸性与拐点](lesson:math.calculus.concavity)。

前两项是整体的骨架，管的是曲线大致在哪里、往哪里去。后两项管的是骨架之间每一段的形状。

最后，把这些结果按$x$从小到大列成一张表，标出交点、极值点、拐点。先画渐近线，再照表里的升降和弯向把点连起来。曲线伸向远处或断点时，沿着渐近线画。

## 几何图像

:::anim{component="function-plot"}
range: { x: [-4, 6], y: [-6, 10] }
functions:
  - expr: "x + 1 + c/(x - 1)"
    label: |
      $y=x+1+\frac c{x-1}$
  - expr: "x + 1"
    label: |
      $y=x+1$
points:
  - { x: "1 - sqrt(c)", y: "2 - 2*sqrt(c)" }
  - { x: "1 + sqrt(c)", y: "2 + 2*sqrt(c)" }
sliders:
  - name: c
    min: 0.2
    max: 3
    step: 0.1
    default: 1
    label: |
      $c$
:::

蓝色曲线是${y=x+1+\frac c{x-1}}$。橙色直线${y=x+1}$是它在两个方向上共同的:term[斜渐近线]{id="math.calculus.oblique-asymptote"}。直线${x=1}$没有画出，它是:term[竖直渐近线]{id="math.calculus.vertical-asymptote"}，曲线靠近它时冲向上下两端。

左边的圆点是:term[极大值]{id="math.calculus.local-maximum"}（local maximum）点$\bigl(1-\sqrt c,2-2\sqrt c\bigr)$，右边的是:term[极小值]{id="math.calculus.local-minimum"}（local minimum）点$\bigl(1+\sqrt c,2+2\sqrt c\bigr)$。拖动$c$，两个圆点随着移动，两条渐近线却不动。草图的骨架由渐近线定下，:term[导数]{id="math.calculus.derivative"}决定骨架之间的形状。

## 例题

### 例 1　有两条渐近线的有理函数

画出${y=\frac{x^2}{x-1}}$的草图。

**为什么想到这么做**：按步骤来。分母在${x=1}$处为$0$，分子在那里不是$0$，所以有:term[竖直渐近线]{id="math.calculus.vertical-asymptote"}。分子比分母高一次，$x\to\pm\infty$时有:term[斜渐近线]{id="math.calculus.oblique-asymptote"}。

**推导**：定义域是${x\ne1}$，曲线过原点。$x$从左边趋于 1 时，${y\to-\infty}$。从右边趋于 1 时，${y\to+\infty}$。所以直线${x=1}$是竖直渐近线。

再做除法，

$$
\frac{x^2}{x-1}=x+1+\frac1{x-1}.
$$

$x\to\pm\infty$时最后一项趋于$0$，所以${y=x+1}$是两个方向的斜渐近线。求导，

$$
y'=1-\frac1{(x-1)^2}=\frac{x(x-2)}{(x-1)^2},\qquad y''=\frac2{(x-1)^3}.
$$

:term[驻点]{id="math.calculus.stationary-point"}（stationary point）是$0$和$2$。把正负列成表：

| $x$ | $(-\infty,0)$ | $0$ | $(0,1)$ | $(1,2)$ | $2$ | $(2,+\infty)$ |
| --- | --- | --- | --- | --- | --- | --- |
| $y'$ | $+$ | $0$ | $-$ | $-$ | $0$ | $+$ |
| $y''$ | $-$ | $-$ | $-$ | $+$ | $+$ | $+$ |
| $y$ | 升，向下弯 | 极大，值为$0$ | 降，向下弯 | 降，向上弯 | 极小，值为$4$ | 升，向上弯 |

$1$不在定义域里。$y''$在它两侧变号，可那里没有:term[拐点]{id="math.calculus.inflection-point"}。

草图分两支。左边一支从左下方贴着${y=x+1}$升到原点，再往下冲向直线${x=1}$。右边一支从直线${x=1}$的上方下来，到$(2,4)$最低，再贴着${y=x+1}$往右上方去。

回头看开头的六个点，它们都落在这条曲线上，错的是连法。从$0$到$2$，曲线先往下掉得没有底，又从高得没有顶的地方落回来。再密的点也说不出这件事，在断点处求一次:term[极限]{id="math.calculus.limit"}就知道了。

### 例 2　奇函数

画出${y=\frac{x}{1+x^2}}$的草图。

**为什么想到这么做**：${f(-x)=-f(x)}$，它是奇函数。只要画${x\ge0}$的一半，再关于原点对称过去。

**推导**：定义域是$\R$，函数处处:term[连续]{id="math.calculus.continuous"}，所以没有:term[竖直渐近线]{id="math.calculus.vertical-asymptote"}。$x\to\pm\infty$时${y\to0}$，$x$轴是:term[水平渐近线]{id="math.calculus.horizontal-asymptote"}。求导，

$$
y'=\frac{1-x^2}{(1+x^2)^2},\qquad y''=\frac{2x(x^2-3)}{(1+x^2)^3}.
$$

先看$y'$。$y$在$[0,1]$上严格递增，在$[1,+\infty)$上严格递减。:term[极大值]{id="math.calculus.local-maximum"}是${f(1)=\frac12}$。

再看$y''$。它在$(0,\sqrt3)$内为负，在$(\sqrt3,+\infty)$内为正，所以$\bigl(\sqrt3,\frac{\sqrt3}4\bigr)$是:term[拐点]{id="math.calculus.inflection-point"}。它在$0$两侧也变号，原点也是拐点。

草图：曲线从原点出发，升到$\bigl(1,\frac12\bigr)$再下降。过了拐点，它由向下弯变成向上弯，贴着$x$轴往右延伸。左半边关于原点对称。

这样的先升后降说得通。$x$离 0 很近时，分母几乎是 1，$y$差不多就是$x$，在升。$x$很大时，分母里的 1 微不足道，$y$差不多是$\frac1x$，在降。

## 常见误区

- 「曲线不会和它的渐近线相交。」${y=\frac{x^2-x}{x^2+1}}$以${y=1}$为:term[水平渐近线]{id="math.calculus.horizontal-asymptote"}。可在${x=-1}$处，曲线正好穿过这条直线。
- 「${x\to+\infty}$和$x\to-\infty$的渐近线是同一条。」两个方向要分开求。看${y=x+\arctan x}$：往右，它贴着${y=x+\frac\pi2}$。往左，它贴着${y=x-\frac\pi2}$。
- 「找到了:term[极值点]{id="math.calculus.extremum-point"}和:term[拐点]{id="math.calculus.inflection-point"}，就能把图连出来。」还要看定义域的断点和渐近线。例 1 的两个极值点之间，隔着:term[竖直渐近线]{id="math.calculus.vertical-asymptote"}${x=1}$，不能直接连起来。
