---
id: math.analysis.trig-construction
title: |
  用幂级数定义三角函数与 π
goal: |
  会用幂级数定义正弦和余弦，证明和角公式，并用余弦的第一个正零点定义$\pi$。
prerequisites: [math.analysis.exp-log-construction]
minutes: 35
summary: |
  正弦、余弦由幂级数定义；$\frac{\pi}{2}$是余弦的最小正零点。
status: reviewed
---

## 这一节要回答的问题

看这个:term[幂级数]{id="math.analysis.power-series"}（power series）：

$$
1-\frac{x^2}{2!}+\frac{x^4}{4!}-\frac{x^6}{6!}+\cdots
$$

式子里没有圆，也没有角。让它等于 0 的最小正数，算出来是$1.5707963\cdots$。乘以 2，得$3.1415926\cdots$，和:term[圆周率]{id="math.analysis.pi"}（pi）对得上。圆是从哪里冒出来的？

微积分里知道，这是$\cos x$的泰勒级数（Taylor series）。可中学的$\sin x$、$\cos x$由单位圆（unit circle）上的角定义。角的大小用弧长（arc length）来量，弧长又要用积分才说得清。

这一节倒过来走，先用幂级数定义三角函数（trigonometric functions）。${\sin^2x+\cos^2x=1}$、和角公式、周期性，连同$\pi$本身，都从这个定义推出来。

## 讲解

### 正弦与余弦的定义

微积分里，$\sin x$和$\cos x$的泰勒级数是

$$
\sin x=x-\frac{x^3}{3!}+\frac{x^5}{5!}-\cdots,\qquad\cos x=1-\frac{x^2}{2!}+\frac{x^4}{4!}-\cdots.
$$

和[指数函数](lesson:math.analysis.exp-log-construction#def-exp)一样，这两个:term[级数]{id="math.analysis.series"}（series）也能从导数关系找出来。设一对:term[幂级数]{id="math.analysis.power-series"}$s$、$c$满足

$$
s'=c,\qquad c'=-s,\qquad s(0)=0,\qquad c(0)=1 .
$$

则${s''=c'=-s}$。记$s$的系数为$a_n$，比较两边$x^n$的系数，得

$$
(n+2)(n+1)a_{n+2}=-a_n .
$$

又${a_0=s(0)=0}$，${a_1=s'(0)=1}$。一项一项推下去，得到的正是上面$\sin x$的系数。${c=s'}$，逐项求导就得到$\cos x$的系数。

::anchor{id="def-sin-cos"}
对每个实数$x$，令$\sin x=\sum_{n=0}^\infty\frac{(-1)^nx^{2n+1}}{(2n+1)!}$，$\cos x=\sum_{n=0}^\infty\frac{(-1)^nx^{2n}}{(2n)!}$，这样定义的两个函数分别叫作:term[正弦]{id="math.analysis.sine"}（sine，sin）和:term[余弦]{id="math.analysis.cosine"}（cosine，cos）。

读法：把$e^x$的级数拆开，奇数次的项归正弦，偶数次的项归余弦。两边的符号都改成一正一负地轮着来。

先要说明它们处处:term[收敛]{id="math.analysis.convergent-series"}（convergent series）。各项取绝对值，都是$e^{|x|}$的级数里的项。所以不管加多少项，绝对值之和都不超过$e^{|x|}$。由:term[单调有界原理]{id="math.analysis.monotone-convergence-theorem"}（monotone convergence theorem），两个级数处处:term[绝对收敛]{id="math.analysis.absolute-convergence"}（absolute convergence），:term[收敛半径]{id="math.analysis.radius-of-convergence"}（radius of convergence）都是$+\infty$。

为什么这样定义：照上面的推导，满足那些导数关系和初值的幂级数只有这一对。有了级数，每一点的值都能算，用不到角和弧长。

边界情况：截断以后就不像三角函数了。:term[部分和]{id="math.analysis.partial-sum"}（partial sum）都是多项式，除了常数$1$，${x\to+\infty}$时绝对值都趋于$+\infty$。而定理 2 会证明，$\sin x$、$\cos x$总在$[-1,1]$里。

::anchor{id="thm-sin-cos-derivative"}
**定理 1**　$\sin$、$\cos$在$\R$上:term[可导]{id="math.analysis.differentiable-function"}（differentiable），$\sin'=\cos$，$\cos'=-\sin$；$\sin 0=0$，$\cos 0=1$；$\sin(-x)=-\sin x$，$\cos(-x)=\cos x$。

读法：求导把正弦换成余弦，把余弦换成负的正弦。

:::proof
**证明**：收敛半径是$+\infty$，由[幂级数的收敛理论](lesson:math.analysis.power-series-theory#thm-termwise)的定理 3，可以逐项求导：

$$
\begin{aligned}
\sin'x&=\sum_{n=0}^\infty\frac{(-1)^n(2n+1)x^{2n}}{(2n+1)!}=\sum_{n=0}^\infty\frac{(-1)^nx^{2n}}{(2n)!}=\cos x,\\
\cos'x&=\sum_{n=1}^\infty\frac{(-1)^n(2n)x^{2n-1}}{(2n)!}=\sum_{n=1}^\infty\frac{(-1)^nx^{2n-1}}{(2n-1)!} .
\end{aligned}
$$

第二行令${n=m+1}$，各项是$\frac{(-1)^{m+1}x^{2m+1}}{(2m+1)!}$，正是$-\sin x$的项。

代入${x=0}$得初值。$\sin$的级数只含奇次项，所以它是奇函数（odd function）。$\cos$的级数只含偶次项，所以它是偶函数（even function）。
:::

::anchor{id="thm-pythagoras"}
**定理 2**　对每个实数$x$，$\sin^2x+\cos^2x=1$；因此$|\sin x|\le1$，$|\cos x|\le1$。

读法：点$(\cos x,\sin x)$总在单位圆上。

:::proof
**证明**：令${h(x)=\sin^2x+\cos^2x}$。由定理 1，

$$
h'(x)=2\sin x\cos x-2\cos x\sin x=0 .
$$

由[中值定理的证明](lesson:math.analysis.mean-value-proofs)的例 1，$h$是常数，所以${h(x)=h(0)=1}$。两个平方都不是负数，和是$1$，所以每个都不超过$1$。
:::

### 和角公式

::anchor{id="thm-oscillator-unique"}
**定理 3**　设$f$在$\R$上二阶:term[可导]{id="math.analysis.differentiable-function"}，$f''=-f$，$f(0)=f'(0)=0$，则$f$恒等于$0$。

读法：这个方程的解，只要在 0 处的值和导数都是 0，就处处是 0。

:::proof
**证明**：令${E(x)=f(x)^2+f'(x)^2}$，则

$$
E'=2ff'+2f'f''=2f'(f+f'')=0 ,
$$

所以$E$是常数，恒等于${E(0)=0}$。两个平方之和等于$0$，每一个都是$0$，所以${f(x)=0}$。
:::

为什么想到这么做：在物理上，${f''=-f}$描述弹簧上的振子（单位取得合适），$\frac12(f^2+f'^2)$是它的能量。能量守恒，一开始既没有位移也没有速度，振子就一直不动。

::anchor{id="thm-addition"}
**定理 4**　对任意实数$x$、$y$，$\sin(x+y)=\sin x\cos y+\cos x\sin y$，$\cos(x+y)=\cos x\cos y-\sin x\sin y$。

读法：知道两个数各自的:term[正弦]{id="math.analysis.sine"}、:term[余弦]{id="math.analysis.cosine"}，就算得出它们之和的正弦、余弦。

:::proof
**证明**：固定$y$，令${f(x)=\sin(x+y)-\sin x\cos y-\cos x\sin y}$。由定理 1 和:term[链式法则]{id="math.analysis.chain-rule"}（chain rule），

$$
\begin{aligned}
f'(x)&=\cos(x+y)-\cos x\cos y+\sin x\sin y,\\
f''(x)&=-\sin(x+y)+\sin x\cos y+\cos x\sin y=-f(x) .
\end{aligned}
$$

又${f(0)=\sin y-\sin y=0}$，${f'(0)=\cos y-\cos y=0}$。由定理 3，$f$恒等于$0$，这是第一式。于是$f'$也恒等于$0$，这正是第二式。
:::

为什么想到这么做：要证一个恒等式，就把两边之差看成$x$的函数。证明它满足一个只有零解的方程，差就只能是零。

也可以像[指数函数的加法公式](lesson:math.analysis.exp-log-construction#thm-exp-addition)那样，用:term[柯西乘积]{id="math.analysis.cauchy-product"}（Cauchy product）硬算，只是麻烦得多。

### π 的定义

先找$\cos$的正零点。${\cos 0=1}$是正的，下面的引理说$\cos 2$是负的，中间就一定有零点。

::anchor{id="thm-cos-two"}
**引理 1**　$\cos 2<-\frac13$。

:::proof
**证明**：记${a_n=\frac{2^{2n}}{(2n)!}}$，则${\cos 2=\sum_{n=0}^\infty(-1)^na_n}$。前三个是${a_0=1}$，${a_1=2}$，${a_2=\frac23}$。${n\ge1}$时

$$
\frac{a_{n+1}}{a_n}=\frac{4}{(2n+1)(2n+2)}<1 ,
$$

所以从$a_1$起，$a_n$递减。从第四项起两两结合：

$$
\cos 2=1-2+\frac23-\bigl[(a_3-a_4)+(a_5-a_6)+\cdots\bigr] .
$$

结合后的:term[级数]{id="math.analysis.series"}的:term[部分和]{id="math.analysis.partial-sum"}是原来部分和的:term[子列]{id="math.analysis.subsequence"}（subsequence），所以和不变。方括号里每一对都是正数，所以${\cos 2<1-2+\frac23=-\frac13}$。
:::

::anchor{id="thm-first-zero"}
**引理 2**　$\cos$有最小的正零点，它在$(0,2)$里。

读法：从 0 往右走，真的有「第一个」零点。

:::proof
**证明**：$\cos$:term[可导]{id="math.analysis.differentiable-function"}，所以:term[连续]{id="math.analysis.continuous-function"}（continuous）。${\cos 0=1>0}$，由引理 1，${\cos2<0}$。由:term[零点定理]{id="math.analysis.bolzano-theorem"}（Bolzano's theorem），$\cos$在$(0,2)$里有零点。

把这些零点组成的集合记作$Z$。它非空，以$0$为下界（lower bound）。设$t$是它的:term[下确界]{id="math.analysis.infimum"}（infimum，inf）。

任取正整数$k$，$t+\frac1k$已经不是$Z$的下界。所以$Z$里有$z_k$满足

$$
t\le z_k<t+\frac1k .
$$

于是${z_k\to t}$。由连续性，${\cos t=\lim_{k\to\infty}\cos z_k=0}$。又${\cos0=1}$，所以${t\ne0}$，${t>0}$。

这样$t$本身就是一个正零点。$t$不超过$Z$里的点，所以${t<2}$。更小的正零点也会落在$Z$里，可$t$是$Z$的下界，所以没有。$t$就是最小的正零点。
:::

::anchor{id="def-pi"}
$\cos$的最小正零点记作$\frac{\pi}{2}$，即:term[圆周率]{id="math.analysis.pi"}$\pi$定义为这个零点的$2$倍。

读法：从$0$往右走，:term[余弦]{id="math.analysis.cosine"}第一次变成$0$的地方就是$\frac\pi2$。

为什么这样定义：几何里，$\pi$是圆的周长与直径之比，要先说清弧长。这里只用到级数和连续函数的性质。下面会证明$2\pi$是$\sin$、$\cos$的周期。它和圆周长的关系，见下面「单位圆」一段的末尾。

边界情况：由下面的定理 5，$\cos$有无穷多个正零点。取最小的那个，定义才确定。它约等于$1.5708$，第 5 题用级数估计它的大小。

::anchor{id="thm-periodic"}
**定理 5**　(1) $\sin\frac{\pi}{2}=1$；(2) $\sin\bigl(x+\frac{\pi}{2}\bigr)=\cos x$，$\cos\bigl(x+\frac{\pi}{2}\bigr)=-\sin x$；(3) $\sin$和$\cos$都以$2\pi$为周期（period）。

读法：自变量每加$\frac\pi2$，点$(\cos x,\sin x)$就绕原点逆时针转过一个直角。转四次，回到原处。

:::proof
**证明**：(1) 先看$\bigl(0,\frac{\pi}{2}\bigr)$上${\cos x>0}$。假如某处${\cos x\le0}$，由零点定理，$\cos$在$(0,x]$里就有零点。这个零点比$\frac{\pi}{2}$还小，矛盾。

由:term[拉格朗日中值定理]{id="math.analysis.mean-value-theorem"}（mean value theorem），有${\xi\in\bigl(0,\frac\pi2\bigr)}$使

$$
\sin\frac{\pi}{2}-\sin 0=\frac{\pi}{2}\cos\xi>0 .
$$

又${\sin^2\frac{\pi}{2}=1-\cos^2\frac{\pi}{2}=1}$，所以${\sin\frac{\pi}{2}=1}$。

(2) 由定理 4，

$$
\begin{aligned}
\sin\Bigl(x+\frac{\pi}{2}\Bigr)&=\sin x\cdot0+\cos x\cdot1=\cos x,\\
\cos\Bigl(x+\frac{\pi}{2}\Bigr)&=\cos x\cdot0-\sin x\cdot1=-\sin x .
\end{aligned}
$$

(3) 用两次 (2)，得${\sin(x+\pi)=-\sin x}$，${\cos(x+\pi)=-\cos x}$。再加一次$\pi$，两个负号抵消，$x+2\pi$处的值就和$x$处相同。
:::

### 单位圆

::anchor{id="thm-unit-circle"}
**定理 6**　满足$a^2+b^2=1$的每个点$(a,b)$，都恰好对应一个$t\in[0,2\pi)$，使$(a,b)=(\cos t,\sin t)$。

读法：$t$从 0 走到$2\pi$，点$(\cos t,\sin t)$把单位圆走遍一次，不漏也不重。

:::proof
**证明**：先看$(0,\pi)$上${\sin>0}$。由定理 5，${\sin x=\cos\bigl(x-\frac{\pi}{2}\bigr)}$。${0<x<\pi}$时，$x-\frac\pi2$在$\bigl(-\frac\pi2,\frac\pi2\bigr)$里。$\cos$是偶函数，在$\bigl(0,\frac\pi2\bigr)$上为正，${\cos0=1}$，所以它在那里处处为正。

于是在$(0,\pi)$上${\cos'=-\sin<0}$。所以$\cos$在$[0,\pi]$上严格递减，从 1 降到$-1$。

再找$t$。由:term[介值定理]{id="math.analysis.intermediate-value-theorem"}（intermediate value theorem），有唯一的${t_0\in[0,\pi]}$使${\cos t_0=a}$。这时${\sin t_0\ge0}$，所以${\sin t_0=\sqrt{1-a^2}=|b|}$。分两种情形：

- ${b\ge0}$时，取${t=t_0}$。
- ${b<0}$时，${\sin t_0=|b|>0}$，所以${t_0\in(0,\pi)}$。取${t=2\pi-t_0}$，则${\cos t=\cos t_0=a}$，${\sin t=-\sin t_0=b}$。

最后看唯一。$[0,\pi]$上${\sin\ge0}$。$(\pi,2\pi)$上${\sin x=-\sin(x-\pi)<0}$。所以两段上的$t$不会给出同一个点。

在每一段上，$\cos$都严格单调：前一段刚证过，后一段由${\cos x=-\cos(x-\pi)}$得到。所以同一段上，不同的$t$也给出不同的点。
:::

单位圆上的点就这样和$[0,2\pi)$里的数一一对应，$t$可以当作这个点的「角」。它和几何里用弧长量出来的角是一回事。点从$(1,0)$走到$(\cos t,\sin t)$，由[参数形式的弧长公式](lesson:math.calculus.parametric-curves#thm-parametric-arc-length)，走过的弧长是

$$
\int_0^t\sqrt{(-\sin s)^2+(\cos s)^2}\,\dd s=\int_0^t1\,\dd s=t .
$$

走完一圈时${t=2\pi}$，所以单位圆的周长是$2\pi$，和直径 2 之比是$\pi$。平面上别的圆由它按比例放大，这个比不变。这一节的$\pi$，就是平面几何里的$\pi$。

开头的问题有了答案：圆藏在导数关系里。两条导数关系让$\sin^2t+\cos^2t$始终不变，它在 0 处是 1。所以点$(\cos t,\sin t)$走不出单位圆。

这个点从$(1,0)$出发，第一次转到最高点$(0,1)$，正好转过一个直角。这时的$t$，就是$\cos$的第一个正零点。

## 几何图像

:::anim{component="function-plot"}
range: { x: [-13, 13], y: [-2.5, 2.5] }
functions:
  - expr: "cos(x)"
    label: |
      $y=\cos x$
  - expr: "sum(k, 0, N, (-1)^k * prod(j, 1, 2k, x / j))"
    label: |
      部分和$y=\sum_{k=0}^{N}\frac{(-1)^kx^{2k}}{(2k)!}$
points:
  - { x: "pi/2", y: "0" }
sliders:
  - name: N
    min: 1
    max: 13
    step: 1
    default: 3
    label: |
      部分和到第$N$项
:::

拖动$N$看:term[部分和]{id="math.analysis.partial-sum"}，它是$2N$次多项式。它在原点附近贴着$\cos x$，离原点远了就冲出画面。$N$越大，贴得越远，跟着$\cos x$起伏的次数也越多。

不是常数的多项式不可能是周期函数，周期性要整个:term[级数]{id="math.analysis.series"}才有。标出的点是:term[余弦]{id="math.analysis.cosine"}的最小正零点$\bigl(\frac{\pi}{2},0\bigr)$。

![y = cos x 与它的级数前三项 1 − x²/2 + x⁴/24：多项式在 x = 2 处等于 −1/3，cos 2 更小；cos 在 0 与 2 之间的第一个零点就是 π/2，约 1.5708](cos-first-zero.svg)

这张图画的是引理 1 和$\pi$的定义。虚线是$\cos x$的级数的前三项，在${x=2}$处等于$-\frac13$。引理 1 说$\cos 2$比它还小。由:term[零点定理]{id="math.analysis.bolzano-theorem"}，$\cos$在$(0,2)$里有零点，最小的那个就是${\frac{\pi}{2}\approx1.5708}$。

## 例题

### 例 1　$\cos\frac{\pi}{4}$与$\sin\frac{\pi}{4}$

证明${\cos\frac{\pi}{4}=\sin\frac{\pi}{4}=\frac{\sqrt2}{2}}$。

**为什么想到这么做**：$\frac{\pi}{4}$的两倍是$\frac{\pi}{2}$，那里的:term[余弦]{id="math.analysis.cosine"}值是$0$。和角公式把$\cos\frac{\pi}{2}$写成$\frac{\pi}{4}$处的值，再配上${\sin^2+\cos^2=1}$，就能解出两个平方。符号要另外确定。

**推导**：记${c=\cos\frac{\pi}{4}}$，${s=\sin\frac{\pi}{4}}$。由定理 4 和定理 2，

$$
0=\cos\frac{\pi}{2}=c^2-s^2,\qquad c^2+s^2=1 .
$$

所以${c^2=s^2=\frac12}$。再定符号。由定理 5、定理 6 的证明，$\cos$、$\sin$在$\bigl(0,\frac{\pi}{2}\bigr)$上都是正的。所以${c=s=\frac{1}{\sqrt2}=\frac{\sqrt2}{2}}$。

这和中学里$45^\circ$的值一样，却没有画等腰直角三角形。

### 例 2　$\lim_{x\to0}\frac{\sin x}{x}=1$

按本节的定义证明${\lim_{x\to0}\frac{\sin x}{x}=1}$。

**为什么想到这么做**：微积分里求这个:term[极限]{id="math.analysis.function-limit"}（limit of a function），要在单位圆上比较三角形和扇形的面积。现在$\sin x$是:term[级数]{id="math.analysis.series"}，除以$x$以后仍是:term[幂级数]{id="math.analysis.power-series"}。直接看它在$0$处的值就行。

**推导**：${x\ne0}$时，逐项除以$x$，得

$$
\frac{\sin x}{x}=\sum_{n=0}^\infty\frac{(-1)^nx^{2n}}{(2n+1)!} .
$$

右边的:term[收敛半径]{id="math.analysis.radius-of-convergence"}是$+\infty$，它的和函数记作$g$。由[幂级数的收敛理论](lesson:math.analysis.power-series-theory#thm-power-series-uniform)的定理 2，$g$在$\R$上:term[连续]{id="math.analysis.continuous-function"}。所以${x\to0}$时${\frac{\sin x}{x}=g(x)\to g(0)=1}$。

$x$很小时，$\sin x$就和$x$差不多大。例如${x=0.1}$时，两者之比约是$0.9983$。

## 常见误区

- 「$\pi$要先有圆才能定义。」这一节的$\pi$只用:term[级数]{id="math.analysis.series"}定义，$\frac{\pi}{2}$是:term[余弦]{id="math.analysis.cosine"}的最小正零点。它和圆的周长有什么关系，要另外证明，见「单位圆」一段的末尾。
- 「$\sin x$的:term[部分和]{id="math.analysis.partial-sum"}在整个$\R$上都接近$\sin x$。」部分和是多项式，$|x|$大了就冲出$[-1,1]$。它在每个闭区间上:term[一致收敛]{id="math.analysis.uniform-convergence"}（uniform convergence）于$\sin x$，在整个$\R$上却不是。
- 「$\cos$的零点就是$\frac{\pi}{2}$。」$\frac{\pi}{2}$只是最小的正零点。由定理 5，$\frac{\pi}{2}$加上$\pi$的任何整数倍都是零点。
- 「由${\sin^2x+\cos^2x=1}$就能定出$\sin x$。」只能定出${|\sin x|=\sqrt{1-\cos^2x}}$，符号要看$x$在哪一段，例 1 就是这样定的。
