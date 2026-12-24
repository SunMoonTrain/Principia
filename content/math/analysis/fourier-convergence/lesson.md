---
id: math.analysis.fourier-convergence
title: |
  傅里叶级数的收敛
goal: |
  会用狄利克雷定理判断傅里叶级数在各点收敛到什么，并解释吉布斯现象。
prerequisites: [math.analysis.fourier-series, math.analysis.uniform-convergence]
minutes: 40
summary: |
  分段光滑时级数收敛到左右极限的平均；跳跃旁有吉布斯现象。
status: reviewed
proofPolicy: sketch
---

## 这一节要回答的问题

方波有半个周期是 1，另外半个周期是 −1。取$(-\pi,\pi)$作一个周期，右半边是 1。[傅里叶级数](lesson:math.analysis.fourier-series)一节算出了它的:term[傅里叶级数]{id="math.analysis.fourier-series"}（Fourier series）。中间写的却是「$\sim$」，不是「$=$」：

$$
f(x)\sim\frac4\pi\Bigl(\sin x+\frac{\sin3x}{3}+\frac{\sin5x}{5}+\cdots\Bigr).
$$

把${x=1}$代进右边，加起来真的正好是$1$吗？在跳跃点${x=0}$，右边每一项都是$0$，加出来的 0 和哪一侧都对不上。换成别的函数，:term[级数]{id="math.analysis.series"}（series）会:term[收敛]{id="math.analysis.convergent-series"}（convergent series）到什么？

再把前几项之和画出来。跳跃旁边有一个尖角，冲过了$1$。加到一万项，它还剩多高？

## 讲解

### 部分和与狄利克雷核

设$f$以$2\pi$为周期，在一个周期上:term[可积]{id="math.analysis.riemann-integral"}（Riemann integrable）。它的:term[傅里叶级数]{id="math.analysis.fourier-series"}的第$N$个:term[部分和]{id="math.analysis.partial-sum"}（partial sum）是

$$
S_N(x)=\frac{a_0}{2}+\sum_{n=1}^N(a_n\cos nx+b_n\sin nx) .
$$

把系数的积分式代进去，有限和可以和积分交换次序。再用${\cos nt\cos nx+\sin nt\sin nx=\cos n(t-x)}$，得

$$
S_N(x)=\frac1\pi\int_{-\pi}^{\pi}f(t)\Bigl[\frac12+\sum_{n=1}^N\cos n(t-x)\Bigr]\dd t .
$$

最后换元${t=x+u}$。被积函数以$2\pi$为周期，积分区间可以平移，所以

$$
S_N(x)=\frac1\pi\int_{-\pi}^{\pi}f(x+u)D_N(u)\dd u,\qquad D_N(u)=\frac12+\sum_{n=1}^N\cos nu.
$$

::anchor{id="def-dirichlet-kernel"}
函数$D_N(u)=\frac12+\sum_{n=1}^N\cos nu$叫作:term[狄利克雷核]{id="math.analysis.dirichlet-kernel"}（Dirichlet kernel）。$u$不是$2\pi$的整数倍时，$D_N(u)=\frac{\sin(N+\frac12)u}{2\sin\frac u2}$（第 6 题）。

读法：狄利克雷核是一张权重表。它说的是，和$x$相隔$u$的那个函数值，在部分和里占多重的份量。

为什么这样定义：部分和是$f(x+u)$按权重$D_N(u)$做的「加权平均」。权重和$f$无关，随$N$变的只有它。所以先看$D_N$长什么样。

$D_N$是偶函数（even function），并且${\frac1\pi\int_{-\pi}^{\pi}D_N(u)\dd u=1}$。它在${u=0}$处有一个高$N+\frac12$的尖峰。$N$越大，尖峰越窄，两边振荡得也越快，见几何图像。

边界情况：$D_N$有负值，而且$N\to\infty$时$\int_{-\pi}^{\pi}|D_N(u)|\dd u$趋于无穷，这里不证。所以「加权平均」的直观不能全信，:term[收敛]{id="math.analysis.convergent-series"}要另外证明。

### 狄利克雷定理

函数$f$在一点$x$处的右、左:term[单侧极限]{id="math.analysis.one-sided-limit"}（one-sided limit），分别记作

$$
f(x^+)=\lim_{u\to0^+}f(x+u),\qquad f(x^-)=\lim_{u\to0^+}f(x-u) .
$$

::anchor{id="def-piecewise-smooth"}
设$f$在$[a,b]$上有定义。如果能用有限个点把$[a,b]$分成若干小区间，$f$在每个小区间的内部有:term[连续]{id="math.analysis.continuous-function"}（continuous）的导数，并且在每个分点处$f$和$f'$的单侧极限都存在（区间端点只看一侧），就说$f$在$[a,b]$上:term[分段光滑]{id="math.analysis.piecewise-smooth"}（piecewise smooth）。

读法：曲线分成有限段，每段里面都是光滑的。走到一段的头上，高度和坡度各自趋于一个有限的数。

为什么这样定义：方波、锯齿波、$|x|$都是这样，只有有限个跳跃或尖角。下面的证明要用到两件事：

- $f$:term[有界]{id="math.analysis.bounded-function"}（bounded function），并且可积。
- 在每一点，差商$\frac{f(x+u)-f(x^+)}{u}$在${u\to0^+}$时有界，左边同理。

第二件事由:term[拉格朗日中值定理]{id="math.analysis.mean-value-theorem"}（mean value theorem）得出。这个差商等于$x$右边附近某一点的导数，而$f'$在$x$处有右极限，所以差商有界。

边界情况：$\sqrt{|x|}$在$[-1,1]$上不是分段光滑的。${x>0}$时它的导数是$\frac{1}{2\sqrt x}$，$x\to0^+$时没有有限的:term[极限]{id="math.analysis.function-limit"}（limit of a function，lim）。

::anchor{id="thm-dirichlet"}
**定理 1**　设$f$以$2\pi$为周期，在$[-\pi,\pi]$上分段光滑，则$f$的:term[傅里叶级数]{id="math.analysis.fourier-series"}在每一点$x$都:term[收敛]{id="math.analysis.convergent-series"}，和是$\frac{f(x^-)+f(x^+)}{2}$；在$f$连续的点，和就是$f(x)$。这叫作:term[狄利克雷定理]{id="math.analysis.dirichlet-theorem"}（Dirichlet's theorem）。

读法：:term[级数]{id="math.analysis.series"}在每一点都取左右两边的折中。函数在那里连续时，折中就是函数值本身。

开头的方波在${x=1}$处连续，所以级数加起来真的正好是$1$。前 10 个非零项之和约是$0.984$，前 100 个的约是$0.998$。在${x=0}$处，左右极限一个是$-1$，一个是$1$，和是它们的平均，也就是 0。不管给$f(0)$规定什么值，都是这样。

:::proof
**证明思路**：$D_N$是偶函数，所以${\frac1\pi\int_0^\pi D_N(u)\dd u=\frac12}$。把左半边积分里的$u$换成$-u$，:term[部分和]{id="math.analysis.partial-sum"}与折中值之差就拆成两项：

$$
\begin{aligned}
S_N(x)-\frac{f(x^-)+f(x^+)}{2}={}&\frac1\pi\int_0^\pi\bigl[f(x+u)-f(x^+)\bigr]D_N(u)\dd u\\
&+\frac1\pi\int_0^\pi\bigl[f(x-u)-f(x^-)\bigr]D_N(u)\dd u.
\end{aligned}
$$

先看第一项。令

$$
g(u)=\frac{f(x+u)-f(x^+)}{2\sin\frac u2}\qquad(0<u\le\pi) .
$$

它等于差商$\frac{f(x+u)-f(x^+)}{u}$乘上$\frac{u}{2\sin\frac u2}$。${u\to0^+}$时，后一个因子趋于 1，所以$g$在 0 附近有界。离 0 远的地方，分母不接近 0，$g$也有界。随便补上$g(0)$，$g$就在$[0,\pi]$上:term[可积]{id="math.analysis.riemann-integral"}。

于是第一项就是

$$
\frac1\pi\int_0^\pi g(u)\sin\bigl(N+\tfrac12\bigr)u\dd u .
$$

由下面的引理，它趋于$0$。第二项同理。
:::

::anchor{id="thm-riemann-lebesgue"}
**引理**　设$g$在$[a,b]$上可积，则$\lambda\to+\infty$时$\int_a^bg(u)\sin\lambda u\dd u\to0$，把$\sin$换成$\cos$也一样。这叫作:term[黎曼-勒贝格引理]{id="math.analysis.riemann-lebesgue-lemma"}（Riemann-Lebesgue lemma）。

读法：一个取定的函数，乘上振荡得越来越快的:term[正弦]{id="math.analysis.sine"}（sine，sin）再积分，结果趋于 0。

:::proof
**证明思路**：先看$g$是常数$c$的情形：

$$
\int_a^bc\sin\lambda u\dd u=\frac{c(\cos\lambda a-\cos\lambda b)}{\lambda}\to0 .
$$

$\lambda$大了，正负两半一波一波地抵消，剩下的不到一波。阶梯函数（step function）由有限个常数拼成，结论也成立。

一般的可积函数，用阶梯函数去逼近。取一个:term[分割]{id="math.analysis.partition"}（partition），把它的:term[下和]{id="math.analysis.lower-sum"}（lower sum）看成一个阶梯函数的积分。分割取得合适，这个阶梯函数和$g$之差的积分要多小有多小。完整的证明见第 5 题。
:::

$g$有连续的导数时，还能说出趋于$0$的快慢。用分部积分（integration by parts），这个积分的绝对值不超过某个常数乘$\frac1\lambda$。做法和[傅里叶级数](lesson:math.analysis.fourier-series)第 5 题一样。

### 一致收敛与吉布斯现象

::anchor{id="thm-fourier-uniform"}
**定理 2**　设$f$以$2\pi$为周期、:term[连续]{id="math.analysis.continuous-function"}，并且在$[-\pi,\pi]$上:term[分段光滑]{id="math.analysis.piecewise-smooth"}，则$f$的:term[傅里叶级数]{id="math.analysis.fourier-series"}在$\R$上:term[一致收敛]{id="math.analysis.uniform-convergence"}（uniform convergence）于$f$。

读法：分段光滑的函数只要没有跳跃，:term[部分和]{id="math.analysis.partial-sum"}就整条曲线一起贴上去。

:::proof
**证明思路**：先求导数的:term[傅里叶系数]{id="math.analysis.fourier-coefficients"}（Fourier coefficients）。$f'$除去有限个点以外连续，又:term[有界]{id="math.analysis.bounded-function"}，所以可积。

在每一段上分部积分。$f$连续，并且${f(-\pi)=f(\pi)}$，各段的边界项加起来全部消去。所以$f'$的常数项是 0。${n\ge1}$时，它的系数是$nb_n$和$-na_n$。

再证$\sum n^2(a_n^2+b_n^2)$:term[收敛]{id="math.analysis.convergent-series"}。记$T_N$为$f'$的傅里叶级数的部分和，由正交性，

$$
0\le\int_{-\pi}^{\pi}(f'-T_N)^2\dd x=\int_{-\pi}^{\pi}f'^2\dd x-\pi\sum_{n=1}^Nn^2(a_n^2+b_n^2) .
$$

所以$\sum_{n=1}^Nn^2(a_n^2+b_n^2)$不超过一个和$N$无关的数。各项都不小于 0，这个和随$N$只增不减，又有上限，所以收敛。这是:term[贝塞尔不等式]{id="math.analysis.bessel-inequality"}（Bessel's inequality），[贝塞尔不等式与帕塞瓦尔等式](lesson:math.analysis.parseval)会细讲。

由均值不等式，

$$
|a_n|\le\frac12\Bigl(n^2a_n^2+\frac{1}{n^2}\Bigr),\qquad|b_n|\le\frac12\Bigl(n^2b_n^2+\frac{1}{n^2}\Bigr) ,
$$

所以$\sum(|a_n|+|b_n|)$收敛。最后，

$$
|a_n\cos nx+b_n\sin nx|\le|a_n|+|b_n| ,
$$

右边和$x$无关。由:term[魏尔斯特拉斯判别法]{id="math.analysis.weierstrass-m-test"}（Weierstrass M-test，见[函数项级数与魏尔斯特拉斯判别法](lesson:math.analysis.function-series#thm-weierstrass-m-test)），:term[级数]{id="math.analysis.series"}（series）一致收敛。由:term[狄利克雷定理]{id="math.analysis.dirichlet-theorem"}，和就是$f$。
:::

反过来，设分段光滑的$f$在某点$x_0$处有跳跃，也就是${f(x_0^-)\ne f(x_0^+)}$。这时级数不可能一致收敛。部分和都是连续函数，要是一致收敛，级数的和也连续，见[一致收敛与极限交换](lesson:math.analysis.uniform-limit-theorems#thm-uniform-limit-continuous)的定理 1。

可是在$x_0$近旁别的点，$f$连续。由狄利克雷定理，级数的和在那里就等于$f$。从两边趋于$x_0$，它趋于两个不同的数，所以和在$x_0$处不连续。

跳跃附近究竟发生了什么？看方波。

::anchor{id="def-gibbs"}
方波$f(x)=-1$（$-\pi<x<0$）、$f(x)=1$（$0<x<\pi$）的部分和$S_N(x)=\frac4\pi\sum_{k=1}^N\frac{\sin(2k-1)x}{2k-1}$，在$x=\frac{\pi}{2N}$处取得$(0,\pi)$里的第一个极大值。$N\to\infty$时这个极大值趋于$\frac2\pi\int_0^\pi\frac{\sin t}{t}\dd t\approx1.1790$，比$f$的值$1$高出跳跃高度$2$的约$9\%$。部分和在跳跃旁边冲过头，项数再多，冲过头的幅度也不趋于$0$，这叫作:term[吉布斯现象]{id="math.analysis.gibbs-phenomenon"}（Gibbs phenomenon）。

读法：添项只能把尖峰挤窄，挤到跳跃点旁边去，不能把它压平。

记号要留意：这里的$N$数的是不为 0 的项，最高的一项是$\sin(2N-1)x$。前面的$S_N$是加到$\cos Nx$、$\sin Nx$为止。

开头的问题也有了答案。加到一万项，尖峰还有$1.179$高，只是挪到了离跳跃点约$0.00016$的地方。

:::proof
**证明思路**：逐项求导，再用第 6 题的办法求和，得

$$
S_N'(x)=\frac4\pi\sum_{k=1}^N\cos(2k-1)x=\frac{2\sin2Nx}{\pi\sin x} .
$$

在$(0,\pi)$里，它先是正的，到$x=\frac{\pi}{2N}$处第一次变成负的。所以那里是第一个极大值。记${t_k=\frac{(2k-1)\pi}{2N}}$，代进去，

$$
S_N\Bigl(\frac{\pi}{2N}\Bigr)=\frac2\pi\sum_{k=1}^N\frac{\sin t_k}{t_k}\cdot\frac{\pi}{N} .
$$

把$[0,\pi]$等分成$N$段，$t_k$正是其中一段的中点。所以右边的和是$\frac{\sin t}{t}$在$[0,\pi]$上的黎曼和（Riemann sum），趋于那个积分。
:::

为什么要单独起名：看到尖峰，很容易以为是项数取得不够。起了名字，就提醒人这是跳跃本身带来的，不是算得不够细。别的跳跃旁边也有同样的尖峰，冲过头的部分约是跳跃高度的$9\%$，这里不证。

边界情况：$f$连续并且分段光滑时，如$|x|$，没有吉布斯现象。定理 2 保证了整条曲线一起贴上去。

## 几何图像

:::anim{component="function-plot"}
range: { x: [-3.5, 3.5], y: [-1.5, 1.5] }
functions:
  - expr: "sign(sin(x))"
    label: |
      方波$f$
  - expr: "4/pi * sum(k, 1, N, sin((2k - 1)*x) / (2k - 1))"
    label: |
      部分和$S_N$
  - expr: "1.1789797"
    label: |
      $y\approx1.179$
sliders:
  - name: N
    min: 1
    max: 30
    step: 1
    default: 5
    label: |
      项数$N$
:::

拖动$N$，看三个地方：

- 离跳跃点远一点的地方，:term[部分和]{id="math.analysis.partial-sum"}贴向方波。
- 在跳跃点${x=0}$、$\pm\pi$处，部分和恒为$0$，是两侧的中点。
- 跳跃旁边的尖峰越来越窄，越来越靠近跳跃点。它的高度在${N=1}$时约是$1.27$，降到$1.179$附近就停住了。这就是:term[吉布斯现象]{id="math.analysis.gibbs-phenomenon"}。

:::anim{component="function-plot"}
range: { x: [-3.2, 3.2], y: [-5, 16] }
functions:
  - expr: "0.5 + sum(k, 1, N, cos(k*x))"
    label: |
      $y=D_N(u)$（横轴是$u$）
sliders:
  - name: N
    min: 1
    max: 15
    step: 1
    default: 5
    label: |
      $N$
:::

这是:term[狄利克雷核]{id="math.analysis.dirichlet-kernel"}。$N$越大，中间的尖峰越高越窄，两边振荡得越快。

乘上$f(x+u)$再积分，离${u=0}$远的地方正负相间，大部分抵消。由:term[黎曼-勒贝格引理]{id="math.analysis.riemann-lebesgue-lemma"}，那里的贡献趋于$0$。所以$S_N(x)$的极限，只由$f$在$x$附近的样子决定。

## 例题

### 例 1　$1-\frac13+\frac15-\cdots$的和

用方波的:term[傅里叶级数]{id="math.analysis.fourier-series"}求$1-\frac13+\frac15-\frac17+\cdots$。

**为什么想到这么做**：方波的:term[级数]{id="math.analysis.series"}里有$\frac{\sin(2k-1)x}{2k-1}$。取${x=\frac{\pi}{2}}$，分子轮流是$1$和$-1$，正好给出这个:term[交错级数]{id="math.calculus.alternating-series"}（alternating series）。方波在那里:term[连续]{id="math.analysis.continuous-function"}，:term[狄利克雷定理]{id="math.analysis.dirichlet-theorem"}告诉我们级数的和。

**推导**：方波在$[-\pi,\pi]$上:term[分段光滑]{id="math.analysis.piecewise-smooth"}，在${x=\frac{\pi}{2}}$处连续，值是$1$。又${\sin(2k-1)\frac{\pi}{2}=(-1)^{k+1}}$，所以

$$
1=\frac4\pi\sum_{k=1}^\infty\frac{(-1)^{k+1}}{2k-1}=\frac4\pi\Bigl(1-\frac13+\frac15-\cdots\Bigr) ,
$$

即${1-\frac13+\frac15-\cdots=\frac{\pi}{4}}$。

只用奇数的倒数一加一减，就加出了$\pi$。不过它趋近得很慢，加了 100 项，离$\frac\pi4$还差约$0.0025$。

### 例 2　哪些级数一致收敛

[傅里叶级数](lesson:math.analysis.fourier-series)的例 1、第 3 题分别算了$x$和$|x|$（$-\pi\le x\le\pi$）的:term[傅里叶级数]{id="math.analysis.fourier-series"}。它们:term[一致收敛]{id="math.analysis.uniform-convergence"}吗？

**为什么想到这么做**：两个函数都:term[分段光滑]{id="math.analysis.piecewise-smooth"}。是不是一致收敛，就看周期延拓以后是否:term[连续]{id="math.analysis.continuous-function"}，也就是比较$f(-\pi)$和$f(\pi)$。

**推导**：先看$x$。它在两端的值是$-\pi$和$\pi$，对不上。延拓以后，在两端就有高为$2\pi$的跳跃。所以:term[级数]{id="math.analysis.series"}不一致收敛，跳跃旁边有:term[吉布斯现象]{id="math.analysis.gibbs-phenomenon"}。

再看$|x|$。它在两端都是$\pi$，延拓以后连续、分段光滑。由定理 2，级数一致收敛于$|x|$。从系数也看得出来：${|a_n|\le\frac{4}{\pi n^2}}$（${n\ge1}$），而$\sum\frac{1}{n^2}$:term[收敛]{id="math.analysis.convergent-series"}。

$x$在$(-\pi,\pi)$里比$|x|$还光滑，收敛得却更差。要紧的是一个周期的头和尾接不接得上。

## 常见误区

- 「:term[傅里叶级数]{id="math.analysis.fourier-series"}:term[收敛]{id="math.analysis.convergent-series"}到$f$。」在跳跃点收敛到两侧的中点。$f$在那一点取什么值，根本不影响:term[级数]{id="math.analysis.series"}（定理 1）。
- 「项数足够多，:term[部分和]{id="math.analysis.partial-sum"}在跳跃附近也会处处贴近$f$。」不会：尖峰变窄，却压不平，这是:term[吉布斯现象]{id="math.analysis.gibbs-phenomenon"}。级数不:term[一致收敛]{id="math.analysis.uniform-convergence"}。
- 「函数不:term[分段光滑]{id="math.analysis.piecewise-smooth"}，傅里叶级数就不收敛。」定理 1 只说分段光滑时一定收敛，没有说别的时候怎样。$\sqrt{|x|}$（$-\pi\le x\le\pi$）不分段光滑，延拓以后，它的级数却处处收敛到它，这里不证。
