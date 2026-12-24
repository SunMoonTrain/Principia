---
id: math.topology.contraction-mapping
title: |
  压缩映射原理
goal: |
  会用压缩映射原理证明不动点存在且唯一，并用迭代求出它。
prerequisites: [math.topology.complete-metric-spaces, math.calculus.mean-value-theorem]
minutes: 34
summary: |
  非空完备度量空间上的压缩映射恰有一个不动点，迭代收敛到它。
status: reviewed
---

## 这一节要回答的问题

在计算器上（弧度制）任意输入一个数，反复按$\cos$键。不管开头输入什么，显示的数最后都停在$0.739085\cdots$不动。这个数满足${\cos x=x}$。

为什么一定会停下？停下的数又为什么和开头输入的数无关？从 0 开始，要按多少次，才能保证和它相差不到$0.0005$？

## 讲解

### 不动点与压缩映射

按一次键，就是把$x$换成$\cos x$。停住的数，就是按了也不变的数。

::anchor{id="def-fixed-point"}
设${f:X\to X}$是映射（map），${x^*\in X}$。如果${f(x^*)=x^*}$，就说$x^*$是$f$的:term[不动点]{id="math.topology.fixed-point"}（fixed point）。

读法：不动点就是被$f$送回原处的点。

为什么起名：解方程可以变成求不动点。要解${g(x)=0}$，就令${f(x)=x-g(x)}$。它的不动点正是方程的解。不动点又可以试着反复代入去找。

反例：$\R$上的${x+1}$没有不动点。边界情况：恒等映射（identity map）的每一点都是不动点。

再看$\cos$怎样把两个数拉近。设$x$、$y$在$[0,1]$里。由拉格朗日中值定理（mean value theorem），有$\xi$在$x$、$y$之间，使

$$
|\cos x-\cos y|=|\sin\xi|\,|x-y|\le\sin1\cdot|x-y| .
$$

$\cos$又把$[0,1]$映进自己。所以每按一次，两个数的差都不超过原来的$\sin1$倍，约$0.84$倍。从$[0,1]$里哪两个数开头，都挤到一处。

::anchor{id="def-contraction-mapping"}
设$(X,d)$是:term[度量空间]{id="math.topology.metric-space"}（metric space），${f:X\to X}$。如果有常数$\alpha$，${0\le\alpha<1}$，使对所有${x,y\in X}$都有${d(f(x),f(y))\le\alpha\,d(x,y)}$，就说$f$是$X$上的:term[压缩映射]{id="math.topology.contraction-mapping"}（contraction mapping），$\alpha$叫作它的一个压缩常数（contraction constant）。

读法：不管挑哪两点，经过$f$以后，距离都不超过原来的$\alpha$倍。

为什么这样定义：要紧的是有一个$\alpha$管住所有点对。只要求每一对都缩小一点，还不够。各对缩小的比例可以任意接近 1，这时不动点就可能不存在，见下面的${x+\frac1x}$。

$\alpha$也不能取 1。${x+1}$满足${\alpha=1}$的不等式，却没有不动点。

边界情况：$\alpha$能取$0$的，正是常值映射（constant map）。反例：$\R$上的$\sin x$不是压缩映射。看它怎样改变$x$到 0 的距离，${x\to0}$时${\frac{|\sin x-\sin0|}{|x-0|}\to1}$。

::anchor{id="thm-derivative-contraction"}
**定理**　设区间$I$当作$\R$的:term[子空间]{id="math.topology.subspace"}（subspace），${f:I\to I}$连续（continuous），在$I$的内部可导（differentiable），并且有常数$\alpha$，${0\le\alpha<1}$，使$I$的内部处处${|f'(x)|\le\alpha}$。则$f$是$I$上以$\alpha$为压缩常数的压缩映射。

:::proof
**证明**：任取$I$里的${x<y}$。$f$在$[x,y]$上连续，在$(x,y)$内可导。由[拉格朗日中值定理](lesson:math.calculus.mean-value-theorem#thm-mean-value)，有${\xi\in(x,y)}$使

$$
f(y)-f(x)=f'(\xi)(y-x) .
$$

$\xi$在$I$的内部，所以${|f(y)-f(x)|\le\alpha|y-x|}$。
:::

读法：函数把区间送进自己，斜率的绝对值又都不超过一个小于 1 的数，它就是压缩映射。

### 压缩映射原理

从一点${x_0\in X}$出发，反复用$f$迭代（iterate），即${x_{n+1}=f(x_n)}$。这样的点列（sequence）从$x_0$编号，${n=0,1,2,\dots}$。

::anchor{id="thm-contraction-mapping"}
**定理（压缩映射原理，contraction mapping principle）**　设$X$是非空的:term[完备度量空间]{id="math.topology.complete-metric-space"}（complete metric space），$f$是$X$上的:term[压缩映射]{id="math.topology.contraction-mapping"}。则$f$恰有一个:term[不动点]{id="math.topology.fixed-point"}$x^*$，并且任取${x_0\in X}$，令${x_{n+1}=f(x_n)}$，点列$\{x_n\}$都:term[收敛]{id="math.topology.convergent-sequence"}（converge）于$x^*$。它也叫巴拿赫不动点定理（Banach fixed-point theorem）。

:::proof
**证明**：设$\alpha$是$f$的一个压缩常数。

先证不动点至多一个。设$x$、$y$都是不动点，则${d(x,y)=d(f(x),f(y))\le\alpha\,d(x,y)}$。移项得${(1-\alpha)\,d(x,y)\le0}$。而${1-\alpha>0}$，所以${d(x,y)=0}$，即${x=y}$。

再证点列收敛。先用数学归纳法（mathematical induction）证明，对每个${k\ge0}$都有${d(x_k,x_{k+1})\le\alpha^kd(x_0,x_1)}$。${k=0}$时取等号。若它对$k$成立，则

$$
d(x_{k+1},x_{k+2})=d(f(x_k),f(x_{k+1}))\le\alpha\,d(x_k,x_{k+1})\le\alpha^{k+1}d(x_0,x_1) ,
$$

对${k+1}$也成立。

设${m>n}$。反复用:term[三角不等式]{id="math.topology.triangle-inequality"}（triangle inequality），再按等比数列求和：

$$
\begin{aligned}
d(x_n,x_m)&\le\sum_{k=n}^{m-1}d(x_k,x_{k+1})\le\sum_{k=n}^{m-1}\alpha^kd(x_0,x_1)\\
&=\frac{\alpha^n-\alpha^m}{1-\alpha}\,d(x_0,x_1)\le\frac{\alpha^n}{1-\alpha}\,d(x_0,x_1) .
\end{aligned}
$$

由[数列的极限](lesson:math.analysis.sequences-limits)例 2，${\alpha^n\to0}$，右边就趋于$0$。所以$\{x_n\}$是:term[柯西列]{id="math.topology.cauchy-sequence"}（Cauchy sequence）。$X$完备，$\{x_n\}$收敛，记:term[极限]{id="math.topology.sequence-limit"}（limit）为$x^*$。

最后证$x^*$是不动点。看点列$x_1,x_2,x_3,\dots$，它到$f(x^*)$的距离满足

$$
d(x_{n+1},f(x^*))=d(f(x_n),f(x^*))\le\alpha\,d(x_n,x^*)\to0 .
$$

由夹逼定理（squeeze theorem），它收敛于$f(x^*)$。它只比$\{x_n\}$少了第一项，所以也收敛于$x^*$。由[极限唯一](lesson:math.topology.metric-convergence#thm-limit-unique)，${f(x^*)=x^*}$。
:::

读法：步子至少按固定比例缩短，走的总路程就有限。空间又完备，点列一定有归宿。把归宿再代进去，它也不动。

$x_0$任取，极限都是那唯一的不动点，停下的数因此和开头无关。

证明的核心，就是[柯西收敛准则](lesson:math.analysis.cauchy-sequences)第 5 题的压缩数列（contractive sequence）。那里的$q$就是这里的$\alpha$。那里的第一步$|a_2-a_1|$，就是这里的$d(x_0,x_1)$。完备只用在柯西列有极限这一步。

::anchor{id="thm-error-estimates"}
**定理**　设$X$是非空的完备度量空间，$f$是$X$上的压缩映射，$\alpha$是它的一个压缩常数，$x^*$是它的不动点。任取${x_0\in X}$，令${x_{n+1}=f(x_n)}$。则对每个${n\ge0}$，都有${d(x_n,x^*)\le\frac{\alpha^n}{1-\alpha}\,d(x_0,x_1)}$和${d(x_n,x^*)\le\frac1{1-\alpha}\,d(x_n,x_{n+1})}$，前者叫作事前估计（a priori estimate），后者叫作事后估计（a posteriori estimate）。

:::proof
**证明**：设${m>n}$。由三角不等式和上面的不等式，

$$
\begin{aligned}
d(x_n,x^*)&\le d(x_n,x_m)+d(x_m,x^*)\\
&\le\frac{\alpha^n}{1-\alpha}\,d(x_0,x_1)+d(x_m,x^*) .
\end{aligned}
$$

令${m\to\infty}$，${d(x_m,x^*)\to0}$。由保不等式性（order limit theorem），得前者。

又${d(x_{n+1},x^*)=d(f(x_n),f(x^*))\le\alpha\,d(x_n,x^*)}$，所以

$$
d(x_n,x^*)\le d(x_n,x_{n+1})+d(x_{n+1},x^*)\le d(x_n,x_{n+1})+\alpha\,d(x_n,x^*) .
$$

把最后一项移到左边，得后者。
:::

读法：事前估计只要走一步，就能算出走多少步一定够。事后估计边走边看，由相邻两项的差决定何时停。

[数列的极限](lesson:math.analysis.sequences-limits)第 8 题说，误差每步至少按固定比例缩小时，停止规则就靠得住。压缩映射保证了这一点。

### 条件少不了

去掉:term[完备]{id="math.topology.complete-metric-space"}不行。$(0,1]$上的$\frac x2$是:term[压缩映射]{id="math.topology.contraction-mapping"}。可${\frac x2=x}$只有解 0，不在$(0,1]$里，它没有:term[不动点]{id="math.topology.fixed-point"}。

毛病在空间上：$\frac1n$是$(0,1]$里的:term[柯西列]{id="math.topology.cauchy-sequence"}，它在$\R$里的:term[极限]{id="math.topology.sequence-limit"} 0 却不在里面。[闭区间上连续函数的性质](lesson:math.calculus.closed-interval-properties)第 6 题（2）在$(0,1)$上的例子，也是不动点该在的地方被挖掉了。

[单调有界数列](lesson:math.analysis.bounded-monotone)例 2 的${g(x)=\frac12\bigl(x+\frac2x\bigr)}$也是这样。先看它在$[\sqrt2,2]$上：

- 它不小于$\sqrt2$，因为${g(x)-\sqrt2=\frac{(x-\sqrt2)^2}{2x}\ge0}$。
- 它不超过 2，因为${g(x)\le1+\frac1{\sqrt2}<2}$。
- 它的导数满足${0\le g'(x)=\frac12-\frac1{x^2}\le\frac14}$。

由导数判断压缩的定理，$g$是$[\sqrt2,2]$上的压缩映射。有理数的$g$值仍是有理数，所以$g$也是${\Q\cap[\sqrt2,2]}$上的压缩映射。可它的不动点满足${x^2=2}$，不是有理数。从有理数 2 出发迭代，在$\Q$里就找不到极限。

把${\alpha<1}$放宽成「每一对都缩小」，也不行。$[1,+\infty)$是$\R$的:term[闭集]{id="math.topology.closed-set"}（closed set），所以完备。${f(x)=x+\frac1x}$把它映进自己，并且${x\ne y}$时

$$
|f(x)-f(y)|=|x-y|\Bigl(1-\frac1{xy}\Bigr)<|x-y| .
$$

可${x+\frac1x=x}$没有解，它没有不动点。两点都取得很远时，缩小的比例${1-\frac1{xy}}$任意接近 1，找不到共同的${\alpha<1}$。

零点定理（Bolzano's theorem）也能证不动点存在，见[闭区间上连续函数的性质](lesson:math.calculus.closed-interval-properties)第 6 题（1）。可它不管唯一，反复代入也不一定:term[收敛]{id="math.topology.convergent-sequence"}，见常见误区。压缩映射原理连唯一和求法都给了，代价是条件强。

常微分方程的:term[皮卡迭代]{id="math.ode.picard-iteration"}（Picard iteration）也是这个想法，只是点换成了函数。[解的存在唯一性](lesson:math.ode.existence-uniqueness#def-picard-iteration)一节就拿反复按$\cos$键来作比。

## 几何图像

![从原点出发的折线，先竖直走到曲线 y = cos x，再水平走到直线 y = x，又竖直走到曲线，一圈比一圈小，绕进两线交点处的圆点；横轴上从左到右标着 x₀（在原点）、x₂、交点的横坐标（x 右上角加星号）、x₁，后三个各有一条细虚线向上连到折线或交点](cobweb.svg)

竖直走到曲线${y=\cos x}$，就是由$x_n$算出${x_{n+1}=\cos x_n}$。水平走到直线${y=x}$，就是把这个值挪到横坐标上，当作下一次的输入。

折线一圈比一圈小，绕进两线的交点。交点的横坐标就是:term[不动点]{id="math.topology.fixed-point"}$x^*$。

:::anim{component="function-plot"}
range: { x: [-0.1, 1.5], y: [0.2, 1.16] }
functions:
  - expr: "cos(x)"
    label: |
      $y=\cos x$
  - expr: "x"
    label: |
      $y=x$
points:
  - { x: "c", y: "cos(c)" }
  - { x: "cos(c)", y: "cos(cos(c))" }
  - { x: "cos(cos(c))", y: "cos(cos(cos(c)))" }
  - { x: "cos(cos(cos(c)))", y: "cos(cos(cos(cos(c))))" }
  - { x: "cos(cos(cos(cos(c))))", y: "cos(cos(cos(cos(cos(c)))))" }
sliders:
  - name: c
    min: 0
    max: 1
    step: 0.1
    default: 0
    label: |
      $x_0$
:::

拖动滑块改变$x_0$。五个圆点依次是$(x_0,x_1)$、$(x_1,x_2)$……$(x_4,x_5)$。它们都在曲线${y=\cos x}$上，一个比一个靠近两线的交点。从$[0,1]$里哪一点出发，靠近的都是同一点。

## 例题

### 例 1　$x=\cos x$

证明方程${x=\cos x}$恰有一个实数解，从任意实数$x_0$开始反复取$\cos$都:term[收敛]{id="math.topology.convergent-sequence"}于它。

**为什么想到这么做**：要找一个:term[完备]{id="math.topology.complete-metric-space"}的空间，$\cos$把它映进自己，又是那里的:term[压缩映射]{id="math.topology.contraction-mapping"}。整个$\R$不行，$|\sin x|$在那里能取到 1，用不上导数判断压缩的定理。$[0,1]$合适，从别处出发走两步就进来了。

**推导**：先看$[0,1]$。它是$\R$的:term[闭集]{id="math.topology.closed-set"}，所以完备。${x\in[0,1]}$时${0<\cos1\le\cos x\le1}$，所以$\cos$把它映进自己。在$(0,1)$内，${|(\cos x)'|=|\sin x|\le\sin1<1}$。

由导数判断压缩的定理，$\cos$是$[0,1]$上的压缩映射。由压缩映射原理，它在$[0,1]$里恰有一个:term[不动点]{id="math.topology.fixed-point"}$x^*$。从$[0,1]$里出发的迭代，都收敛于$x^*$。

再看从别处出发。任取实数$x_0$，则${x_1=\cos x_0\in[-1,1]}$，${x_2=\cos x_1\in[\cos1,1]}$。这就进了$[0,1]$。从$x_2$起，就是从$[0,1]$里出发的迭代，也收敛于$x^*$。

最后看解的个数。设${x=\cos x}$，则${x\in[-1,1]}$。再取一次$\cos$，得${x\in[\cos1,1]}$。所以这个解是$[0,1]$里的不动点，只能是$x^*$。

开头输入什么数都不要紧，按两次以后就都进了$[0,1]$。此后每按一次，离$x^*$的距离都不超过原来的$0.85$倍。

### 例 2　要按几次

从${x_0=0}$开始，按多少次$\cos$键，能保证和$x^*$相差不到 0.0005？

**为什么想到这么做**：动手之前用事前估计，${\alpha=\sin1}$，${d(x_0,x_1)=|0-\cos0|=1}$。动手以后用事后估计。

**推导**：先用事前估计。要${\frac{\alpha^n}{1-\alpha}<0.0005}$，即

$$
\alpha^n<0.0005\,(1-\sin1)\approx7.93\times10^{-5} .
$$

${\alpha=\sin1\approx0.8415}$。两边取对数，得${n>54.7}$，要按$55$次。

再用事后估计。实际按下去，第 23、24 次显示约$0.7391302$、$0.7390548$，相差约$7.54\times10^{-5}$。所以

$$
|x_{23}-x^*|\le\frac{7.54\times10^{-5}}{1-\sin1}\approx4.76\times10^{-4}<0.0005 .
$$

二十几次就够了。事前估计每一步都按最坏的比例$\sin1$算，所以说多了。在$x^*$附近，实际的比例约是${\sin x^*\approx0.67}$，缩得快得多。

## 常见误区

- 「${d(f(x),f(y))<d(x,y)}$对所有${x\ne y}$都成立，$f$就是:term[压缩映射]{id="math.topology.contraction-mapping"}。」不对：$[1,+\infty)$上的${x+\frac1x}$满足这一条，比例却能任意接近 1。它也没有:term[不动点]{id="math.topology.fixed-point"}。压缩映射要一个小于 1 的共同比例。
- 「不动点只有一个，反复代入就一定:term[收敛]{id="math.topology.convergent-sequence"}到它。」不对：$[0,1]$上的${1-x}$只有不动点$\frac12$，从 0 出发却在 0、1 之间来回跳。它把距离保持不变，不是压缩映射。
- 「迭代的相邻两项差得很小，就离不动点很近。」不对：还要乘上$\frac1{1-\alpha}$。看$[0,1]$上的$0.999x$，从 1 出发，下一项是$0.999$。两项只差$0.001$，离不动点 0 却还差得远。
- 「压缩映射一定有不动点。」不对：压缩映射原理要求空间:term[完备]{id="math.topology.complete-metric-space"}、非空，$(0,1]$上的$\frac x2$就没有不动点。
