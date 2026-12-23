---
id: math.calculus.improper-unbounded
title: |
  无界函数的反常积分
goal: |
  会计算无界函数的反常积分，并判断它是否收敛。
prerequisites: [math.calculus.improper-integrals]
minutes: 27
summary: |
  在瑕点附近挖掉一小段再取极限；$\int_0^1\frac{\dd x}{x^p}$在$p<1$时收敛。
status: reviewed
---

## 这一节要回答的问题

小物块从光滑斜面的顶端由静止滑下。速度是每秒$v$米时，照这样走一米要用$\frac1v$秒。越靠近出发那一刻，速度越接近 0，这个数就冲向:term[无穷大]{id="math.calculus.infinity"}（infinity）。

可物块明明滑到了底，总时间是有限的。一个冲向无穷大的量，积出来怎么会有限？

[微积分基本定理](lesson:math.calculus.fundamental-theorem)一节还留下一个荒唐的结果。在$[-1,1]$上照搬:term[牛顿-莱布尼茨公式]{id="math.calculus.newton-leibniz-formula"}（Newton-Leibniz formula），$\frac1{x^2}$的积分成了$-2$。:term[被积函数]{id="math.calculus.integrand"}（integrand）处处为正，积分却是负的。那么$\int_{-1}^1\frac{\dd x}{x^2}$到底是多少？

## 讲解

### 瑕点与定义

:term[定积分]{id="math.calculus.definite-integral"}（definite integral）的定义管不了这样的函数。[定积分与黎曼和](lesson:math.calculus.definite-integral#thm-integrable)里判断:term[可积]{id="math.calculus.integrable"}（integrable）的定理，要求函数在闭区间上:term[有界]{id="math.calculus.bounded-function"}（bounded）。这个条件少不了：在闭区间上无界的函数都不可积。

那一节用$\frac1x$看过原因。第一小段里的点取得离$0$越近，:term[黎曼和]{id="math.calculus.riemann-sum"}（Riemann sum）就越大，要多大有多大。

办法和无穷区间时一样：先避开出问题的地方积分，再让避开的那一段缩短。

::anchor{id="def-improper-unbounded"}
设$f$在$(a,b]$上:term[连续]{id="math.calculus.continuous"}（continuous），在$a$的右侧附近无界，$a$叫作$f$的瑕点（singular point）。如果$\int_{a+\varepsilon}^bf(x)\,\dd x$作为$\varepsilon$的函数在$0$处的:term[右极限]{id="math.calculus.right-limit"}（right-hand limit）存在，就说:term[反常积分]{id="math.calculus.improper-integral"}（improper integral）$\int_a^bf(x)\,\dd x$收敛（converge），值就是这个右极限。右极限不存在，就说它发散（diverge）。瑕点是右端点$b$时，$f$在$[a,b)$上连续，同样取$\int_a^{b-\varepsilon}f(x)\,\dd x$在$\varepsilon\to0^+$时的:term[极限]{id="math.calculus.limit"}（limit）。

读法：在瑕点旁边让开$\varepsilon$这么宽，剩下的照常积。再让$\varepsilon$缩到$0$，看结果稳不稳定在一个数上。

为什么这样定义：$f$在$[a+\varepsilon,b]$上连续，那里的积分是普通的定积分。说不清的只是瑕点旁边那一小段。看两个例子：

$$
\int_\varepsilon^1\frac{\dd x}{\sqrt x}=2-2\sqrt\varepsilon,\qquad\int_\varepsilon^1\frac{\dd x}x=-\ln\varepsilon .
$$

$\varepsilon\to0^+$时，第一个趋于$2$。曲线${y=\frac1{\sqrt x}}$和$x$轴之间，从 0 到 1 的那块图形向上无限延伸，面积却只有$2$。第二个没有上界，所以$\int_0^1\frac{\dd x}x$发散。

边界情况：端点处没有定义，不一定就是瑕点。要紧的是有没有界。

- $\frac{\sin x}x$在$(0,1]$上连续，$x\to0^+$时趋于 1。在 0 处补上 1，它就在$[0,1]$上连续。
- $\sin\frac1x$在$(0,1]$上连续，$x\to0^+$时没有极限，可它有界。在 0 处随便补一个值，它只在这一点不连续。由上面说的那条定理，它可积。

两个都是普通的定积分，不必当成反常积分。

用:term[原函数]{id="math.calculus.antiderivative"}（antiderivative）$F$计算时，${\int_{a+\varepsilon}^bf(x)\,\dd x=F(b)-F(a+\varepsilon)}$。所以反常积分收敛，就是$F$在$a$处的右极限存在。

$F$在$a$处也有定义并且连续时，照常代入就行。比如$2\sqrt x$在$0$处连续，所以${\int_0^1\frac{\dd x}{\sqrt x}=2\sqrt x\Big|_0^1=2}$。

### 瑕点在区间内部

::anchor{id="def-interior-singular"}
瑕点$c$在$(a,b)$内部，$[a,b]$上别处$f$都:term[连续]{id="math.calculus.continuous"}时，如果$\int_a^cf(x)\,\dd x$和$\int_c^bf(x)\,\dd x$都收敛，就说$\int_a^bf(x)\,\dd x$收敛，值是两者之和。有一个发散，它就发散。

读法：在瑕点处切一刀，左右两边都收敛才算收敛。

为什么这样定义：两边各自靠近$c$，互不相干，要分别取:term[极限]{id="math.calculus.limit"}。这和两端都伸到无穷远的情形一样。

现在回答开头的第二个问题。$\int_{-1}^1\frac{\dd x}{x^2}$的瑕点是$0$，而

$$
\int_\varepsilon^1\frac{\dd x}{x^2}=\frac1\varepsilon-1
$$

没有上界。所以它发散，没有值。照搬公式错在哪里？$-\frac1x$在 0 处没有定义，它不是$\frac1{x^2}$在整个$[-1,1]$上的:term[原函数]{id="math.calculus.antiderivative"}。

边界情况：瑕点和无穷区间可能同时出现，比如$\int_0^{+\infty}\frac{\dd x}{\sqrt x}$。这时在中间任取一点拆开，每一段只留一种毛病（例 2）。各段都收敛，才说整个积分收敛。

### 幂函数和比较

::anchor{id="thm-power-unbounded"}
**定理**　$\int_0^1\frac{\dd x}{x^p}$在$p<1$时收敛，值是$\frac1{1-p}$。在$p\ge1$时，它发散。

读法：还是以$\frac1x$为界。在$0$附近，比它冲得慢的幂，面积有限。$\frac1x$自己，还有冲得更快的幂，面积都无限。

道理：${p\ne1}$时，

$$
\int_\varepsilon^1\frac{\dd x}{x^p}=\frac{1-\varepsilon^{1-p}}{1-p}.
$$

再让$\varepsilon\to0^+$：

- ${p<1}$时，$\varepsilon^{1-p}\to0$，积分趋于$\frac1{1-p}$。
- ${p>1}$时，$\varepsilon^{1-p}$没有上界，积分也没有上界。
- ${p=1}$时，积分是$-\ln\varepsilon$，同样没有上界。

为什么和无穷区间相反：

- 在$[1,+\infty)$上，要曲线降得快。$p$大才好，条件是${p>1}$。
- 在$(0,1]$上，要曲线冲得慢。$p$小才好，条件是${p<1}$。

${p=1}$时两头都发散，$\frac1x$正好卡在中间。第 7 题从图形上解释这一点。

边界情况：${p\le0}$时没有瑕点，$\int_0^1\frac{\dd x}{x^p}$就是普通的:term[定积分]{id="math.calculus.definite-integral"}，值也是$\frac1{1-p}$。

判断别的函数，就拿这一族幂函数作标准。[无穷区间上的反常积分](lesson:math.calculus.improper-integrals#thm-improper-comparison)里的:term[比较判别法]{id="math.calculus.improper-comparison-test"}（comparison test）照样成立，道理不变。设两个函数在$(a,b]$上:term[连续]{id="math.calculus.continuous"}，并且${0\le f(x)\le g(x)}$。

- $\int_a^bg(x)\,\dd x$收敛，则$\int_a^bf(x)\,\dd x$收敛。
- $\int_a^bf(x)\,\dd x$发散，则$\int_a^bg(x)\,\dd x$发散。

不等式只要在$a$附近的一小段上成立就行，其余的部分是普通的定积分。:term[绝对收敛]{id="math.calculus.absolutely-convergent-integral"}（absolutely convergent）的:term[反常积分]{id="math.calculus.improper-integral"}一定收敛，这一条也照样成立。看两个例子：

- 在$(0,1]$上${\Bigl|\frac{\cos x}{\sqrt x}\Bigr|\le\frac1{\sqrt x}}$，所以$\int_0^1\frac{\cos x}{\sqrt x}\,\dd x$绝对收敛。
- 在$(0,1]$上${\frac{e^x}x\ge\frac1x}$，所以$\int_0^1\frac{e^x}x\,\dd x$发散。

## 几何图像

:::anim{component="function-plot"}
range: { x: [-0.05, 1.05], y: [-0.5, 7] }
functions:
  - expr: "1/sqrt(x) + 0*sqrt(1 - x)"
    label: |
      $y=\frac1{\sqrt x}$
  - expr: "1/x + 0*sqrt(x*(1 - x))"
    label: |
      $y=\frac1x$
  - expr: "2 - 2*sqrt(x) + 0*sqrt((x - d)*(1 - x))"
    label: |
      $\int_x^1\frac{\dd t}{\sqrt t}=2-2\sqrt x$
  - expr: "-ln(x) + 0*sqrt((x - d)*(1 - x))"
    label: |
      $\int_x^1\frac{\dd t}t=-\ln x$
points:
  - { x: "d", y: "2 - 2*sqrt(d)" }
  - { x: "d", y: "-ln(d)" }
sliders:
  - name: d
    min: 0.002
    max: 0.6
    step: 0.002
    default: 0.2
    label: |
      积分下限$\varepsilon$
:::

蓝色曲线${y=\frac1{\sqrt x}}$和橙色曲线${y=\frac1x}$，在$x\to0^+$时都冲出图外。绿色、紫色曲线在$x$处的高度，是它们从$x$积到 1 的面积，画到下限$\varepsilon$为止。把$\varepsilon$往 0 拖：

- 绿色曲线贴近高度$2$，越不过去。这就是${\int_0^1\frac{\dd x}{\sqrt x}=2}$。
- 紫色曲线一直往上爬。${\varepsilon=0.002}$时，它已经超过$6$。它没有上界，$\int_0^1\frac{\dd x}x$发散。

和[无穷区间上的反常积分](lesson:math.calculus.improper-integrals)的图对照，$\frac1x$两头都发散。收敛的一方，这里换成了指数小于$1$的$\frac1{\sqrt x}$。

## 例题

### 例 1　从静止开始滑下要多久

光滑斜面长$L$，倾角为$\alpha$，小物块从顶端由静止滑下。滑过路程$s$时，下降的高度是$s\sin\alpha$。由[机械能守恒](lesson:physics.newtonian-mechanics.potential-energy#thm-mechanical-energy)，速度是${v=\sqrt{2gs\sin\alpha}}$。滑到底要多长时间？

**为什么想到这么做**：滑过$\dd s$要用时间$\frac{\dd s}v$，总时间是$\int_0^L\frac{\dd s}v$。出发时${v=0}$，:term[被积函数]{id="math.calculus.integrand"}在${s=0}$处无界，这是一个:term[反常积分]{id="math.calculus.improper-integral"}。$\frac1v$和$\frac1{\sqrt s}$成正比，指数${\frac12<1}$，应当收敛。

**推导**：

$$
T=\int_0^L\frac{\dd s}{\sqrt{2g\sin\alpha}\,\sqrt s}=\frac{2\sqrt s}{\sqrt{2g\sin\alpha}}\Big|_0^L=\sqrt{\frac{2L}{g\sin\alpha}}.
$$

和匀加速运动的公式${L=\frac12(g\sin\alpha)T^2}$一致。

现在回答开头的第一个问题。$\frac1v$在出发时冲向:term[无穷大]{id="math.calculus.infinity"}，可它冲得只和$\frac1{\sqrt s}$一样快，积出来是有限的。

斜面长 2 米、倾角$30^\circ$时，取${g=9.8\,\mathrm{m/s^2}}$，得${T\approx0.90\,\mathrm s}$。头一厘米是走得最慢的一厘米，也只用了约 0.06 秒。

### 例 2　两种毛病一起出现

判断$\int_0^{+\infty}\frac{\dd x}{\sqrt x\,(1+x)}$是否收敛。

**为什么想到这么做**：${x=0}$是瑕点，:term[积分区间]{id="math.calculus.interval-of-integration"}（interval of integration）又是无穷的。在${x=1}$处拆开，每一段只有一种毛病。

靠近$0$时，:term[被积函数]{id="math.calculus.integrand"}像$\frac1{\sqrt x}$。$x$很大时，它像$\frac1{x^{3/2}}$。分别和对应的幂函数比较。

**推导**：分两段看。

- 在$(0,1]$上${0<\frac1{\sqrt x\,(1+x)}\le\frac1{\sqrt x}}$。$\int_0^1\frac{\dd x}{\sqrt x}$收敛，所以这一段收敛。
- 在$[1,+\infty)$上${0<\frac1{\sqrt x\,(1+x)}\le\frac1{x^{3/2}}}$。$\int_1^{+\infty}\frac{\dd x}{x^{3/2}}$收敛，所以这一段也收敛。

两段都收敛，原积分就收敛。曲线下面的图形向上伸到无穷，又向右伸到无穷，面积还是有限的。

它的值是$\pi$：令${x=t^2}$，用:term[换元积分法]{id="math.calculus.integration-by-substitution"}（integration by substitution）化成$2\int_0^{+\infty}\frac{\dd t}{1+t^2}$就能算出。

单独的$\int_0^{+\infty}\frac{\dd x}{\sqrt x}$却发散，毛病出在远处那一段。分母里的$1+x$把远处压了下来，在$0$附近又几乎等于$1$，不碍事。

## 常见误区

- 「区间里有一点:term[被积函数]{id="math.calculus.integrand"}没有定义，也照样用:term[牛顿-莱布尼茨公式]{id="math.calculus.newton-leibniz-formula"}。」$\int_{-1}^1\frac{\dd x}{x^2}$发散，照搬公式得到的$-2$没有意义。先找瑕点，在瑕点处拆开。
- 「$\int_0^1\frac{\dd x}{x^p}$和$\int_1^{+\infty}\frac{\dd x}{x^p}$的收敛条件一样。」正好相反：前者要${p<1}$，后者要${p>1}$。${p=1}$时两个都发散。
- 「$\frac1x$是奇函数（odd function），$\int_{-1}^1\frac{\dd x}x$左右抵消，等于$0$。」瑕点$0$两侧的$\int_{-1}^0\frac{\dd x}x$和$\int_0^1\frac{\dd x}x$都发散，所以原积分发散。为什么不许两侧抵消，见第 8 题。
