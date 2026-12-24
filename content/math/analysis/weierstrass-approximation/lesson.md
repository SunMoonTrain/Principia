---
id: math.analysis.weierstrass-approximation
title: |
  魏尔斯特拉斯逼近定理
goal: |
  知道闭区间上的连续函数可以用多项式一致逼近，并看懂伯恩斯坦多项式的构造。
prerequisites: [math.analysis.uniform-convergence, math.analysis.uniform-continuity]
minutes: 26
summary: |
  闭区间上的连续函数都能用多项式一致逼近，例如伯恩斯坦多项式。
status: reviewed
---

## 这一节要回答的问题

多项式只用加法和乘法就能算，图像处处光滑。$|x-\frac12|$的图像却在$\frac12$处折了一个尖角。能不能找一个多项式，在整个$[0,1]$上同时离$|x-\frac12|$不超过$0.01$？

:term[泰勒多项式]{id="math.calculus.taylor-polynomial"}（Taylor polynomial，见[泰勒公式](lesson:math.calculus.taylor-polynomial)）帮不上忙。它要靠一点处的导数写出来，$|x-\frac12|$在尖角处却不:term[可导]{id="math.analysis.differentiable-function"}（differentiable）。换别的点作中心，写出来的只是一条直线，过了$\frac12$就全错了。

一般地，闭区间上的:term[连续函数]{id="math.analysis.continuous-function"}（continuous function），是不是都有一列多项式:term[一致收敛]{id="math.analysis.uniform-convergence"}（uniform convergence）于它？

## 讲解

### 伯恩斯坦多项式

想在$[0,1]$上用多项式模仿$f$。一个自然的办法，是取$f$在$0,\frac1n,\frac2n,\dots,1$这些节点处的值，做加权平均。权重要是$x$的多项式，并且节点离$x$近时大，离$x$远时小。

二项式定理（binomial theorem）给出了现成的权重：

$$
1=\bigl(x+(1-x)\bigr)^n=\sum_{k=0}^n\binom nkx^k(1-x)^{n-k} .
$$

把右边的第$k$项记作${p_{n,k}(x)=\binom nkx^k(1-x)^{n-k}}$。在$[0,1]$上，它们都不小于$0$，加起来是$1$。

::anchor{id="def-bernstein"}
设$f$定义在$[0,1]$上，$n$是正整数。多项式${B_nf(x)=\sum_{k=0}^nf\bigl(\frac kn\bigr)p_{n,k}(x)=\sum_{k=0}^nf\bigl(\frac kn\bigr)\binom nkx^k(1-x)^{n-k}}$叫作$f$的第$n$个:term[伯恩斯坦多项式]{id="math.analysis.bernstein-polynomial"}（Bernstein polynomial）。

读法：$B_nf(x)$是$f$在$n+1$个等距节点处的值的加权平均。$x$变了，权重跟着变。

最简单的是${n=1}$。这时${B_1f(x)=f(0)(1-x)+f(1)x}$，图像是把$f$的图像的两头直接连起来的线段。

为什么这样定义：把$x$固定。$k$接近$nx$时权重$p_{n,k}(x)$大，离得越远越小。下面的引理把这句话说准。所以$B_nf(x)$主要由$x$附近的函数值决定。

画图软件里的贝塞尔曲线（Bézier curve）用的也是这组权重。常用的是${n=3}$：给四个控制点，曲线上的点就是它们的加权平均，权重是$p_{3,0},p_{3,1},p_{3,2},p_{3,3}$。

边界情况：两端总是相等，${B_nf(0)=f(0)}$，${B_nf(1)=f(1)}$。中间的节点上一般不相等。比如${f(x)=x^2}$时，${B_2f\bigl(\frac12\bigr)=\frac38}$，而${f\bigl(\frac12\bigr)=\frac14}$。

::anchor{id="thm-bernstein-weights"}
**引理**　对每个$x$，(1) $\sum_{k=0}^np_{n,k}(x)=1$；(2) $\sum_{k=0}^nk\,p_{n,k}(x)=nx$；(3) $\sum_{k=0}^n(k-nx)^2p_{n,k}(x)=nx(1-x)$。

读法：(1) 权重加起来是$1$。(2) 按这组权重，$k$的加权平均正好是$nx$。(3) $k$偏离$nx$的平方，加权平均是$nx(1-x)$。

:::proof
**证明**：(1) 就是上面的二项式定理。

(2) ${k=0}$的项是$0$。${k\ge1}$时${k\binom nk=n\binom{n-1}{k-1}}$，所以

$$
\begin{aligned}
\sum_{k=0}^nk\,p_{n,k}(x)&=nx\sum_{k=1}^n\binom{n-1}{k-1}x^{k-1}(1-x)^{n-k}\\
&=nx\bigl(x+(1-x)\bigr)^{n-1}=nx .
\end{aligned}
$$

(3) 先算$k(k-1)$的加权平均。${k\ge2}$时${k(k-1)\binom nk=n(n-1)\binom{n-2}{k-2}}$，照 (2) 的办法，

$$
\sum_{k=0}^nk(k-1)p_{n,k}(x)=n(n-1)x^2 .
$$

${n=1}$时两边都是$0$，也对。加上 (2)，得

$$
\sum_{k=0}^nk^2p_{n,k}(x)=n(n-1)x^2+nx .
$$

再展开${(k-nx)^2=k^2-2nxk+n^2x^2}$，由 (1)、(2)，

$$
\sum_{k=0}^n(k-nx)^2p_{n,k}(x)=n(n-1)x^2+nx-2n^2x^2+n^2x^2=nx(1-x) .
$$
:::

(3) 说的正是权重集中在${k\approx nx}$附近。设${x\in[0,1]}$，${\delta>0}$。对${|k-nx|\ge n\delta}$的那些$k$，${\frac{(k-nx)^2}{n^2\delta^2}\ge1}$，所以它们的权重加起来

$$
\sum_{|k-nx|\ge n\delta}p_{n,k}(x)\le\sum_{k=0}^n\frac{(k-nx)^2}{n^2\delta^2}p_{n,k}(x)=\frac{x(1-x)}{n\delta^2}\le\frac{1}{4n\delta^2} .
$$

$n$大时，这个数很小。

### 魏尔斯特拉斯逼近定理

::anchor{id="thm-weierstrass-approximation"}
**定理**　设$f$在$[a,b]$上:term[连续]{id="math.analysis.continuous-function"}，则任给$\varepsilon>0$，都有多项式$p$，使所有$x\in[a,b]$都满足$|f(x)-p(x)|<\varepsilon$；也就是说，有一列多项式在$[a,b]$上:term[一致收敛]{id="math.analysis.uniform-convergence"}于$f$。这叫作:term[魏尔斯特拉斯逼近定理]{id="math.analysis.weierstrass-approximation-theorem"}（Weierstrass approximation theorem）。

读法：不管要求误差多小，总有一个多项式，从区间的一头到另一头都贴在$f$旁边。

:::proof
**证明**：先化到$[0,1]$上。${g(t)=f\bigl(a+(b-a)t\bigr)}$在$[0,1]$上连续。假如找到了多项式$q$，在$[0,1]$上处处${|g(t)-q(t)|<\varepsilon}$。取${p(x)=q\bigl(\frac{x-a}{b-a}\bigr)}$，它也是多项式，并且在$[a,b]$上处处${|f(x)-p(x)|<\varepsilon}$。

下面设${[a,b]=[0,1]}$，证明$B_nf$一致收敛于$f$。先说明$f$:term[有界]{id="math.analysis.bounded-function"}（bounded function）。由:term[康托尔定理]{id="math.analysis.heine-cantor-theorem"}（Heine-Cantor theorem），$f$在$[0,1]$上:term[一致连续]{id="math.analysis.uniform-continuity"}（uniform continuity）。

在一致连续的定义里取${\varepsilon=1}$，得到一个管住整个区间的$\delta_1$。把$[0,1]$分成有限段，每段都短于$\delta_1$。同一段里，函数值和左端点处的相差不到$1$。左端点只有有限个，所以有$M$，使处处${|f(x)|\le M}$。

现在估计误差。任给${\varepsilon>0}$。由一致连续，有${\delta>0}$，使相距不到$\delta$的两点，函数值相差不到$\frac\varepsilon2$。由引理 (1)，

$$
f(x)-B_nf(x)=\sum_{k=0}^n\Bigl(f(x)-f\bigl(\tfrac kn\bigr)\Bigr)p_{n,k}(x) .
$$

把$k$分成两类。先看近的，也就是${\bigl|\frac kn-x\bigr|<\delta}$的那些。这时$f(x)$和$f\bigl(\frac kn\bigr)$相差不到$\frac\varepsilon2$，所以

$$
\sum_{\text{近}}\Bigl|f(x)-f\bigl(\tfrac kn\bigr)\Bigr|p_{n,k}(x)\le\frac\varepsilon2\sum_{k=0}^np_{n,k}(x)=\frac\varepsilon2 .
$$

再看远的，也就是${\bigl|\frac kn-x\bigr|\ge\delta}$的那些。函数值之差可能大，可总不超过$2M$。它们的权重之和不超过$\frac{1}{4n\delta^2}$，所以

$$
\sum_{\text{远}}\Bigl|f(x)-f\bigl(\tfrac kn\bigr)\Bigr|p_{n,k}(x)\le2M\cdot\frac{1}{4n\delta^2}=\frac{M}{2n\delta^2} .
$$

合起来，

$$
|f(x)-B_nf(x)|\le\frac\varepsilon2+\frac{M}{2n\delta^2} .
$$

右边和$x$无关，${n>\frac{M}{\varepsilon\delta^2}}$时小于$\varepsilon$。所以$B_nf$在$[0,1]$上一致收敛于$f$。
:::

为什么想到这么做：$B_nf(x)$是加权平均，近处和远处的节点要用不同的理由。离$x$近的节点，函数值和$f(x)$差得少，用的是一致连续。离得远的节点，差得可能多，但权重之和很小，用的是有界和引理 (3)。一致连续给出的$\delta$对所有$x$都管用，最后的估计才和$x$无关，这正是一致收敛。

定理里的两个条件都不能少：

- 区间不闭：$\frac1x$在$(0,1]$上连续，却不能被多项式一致逼近（例 2）。
- 不连续：设$f$在$\frac12$左边取 0，从$\frac12$起取 1。假如多项式$p$和它处处相差不到$\frac14$。那么在$\frac12$左边${p<\frac14}$，可是${p\bigl(\frac12\bigr)>\frac34}$，在这里就断开了。多项式处处连续，矛盾。

回到开头的$|x-\frac12|$。由定理，离它处处不超过$0.01$的多项式一定有。用:term[伯恩斯坦多项式]{id="math.analysis.bernstein-polynomial"}，$n$要取多大？

第 6 题的估计保证${n=2500}$就够。用计算机去算，${n=1600}$也够了。误差最大的地方在尖角处，约是$0.00997$。

为了一个小小的尖角，$n$要取到一千多。换一种造法，$32$次的多项式就能做到，这里不证。定理只保证能逼近，不保证某一种造法逼近得快。

## 几何图像

:::anim{component="function-plot"}
range: { x: [0, 1], y: [-0.05, 1.1] }
functions:
  - expr: "x^2"
    label: |
      $y=x^2$
  - expr: "x^2 + x * (1 - x) / k"
    label: |
      伯恩斯坦多项式$y=B_kf(x)$
points:
  - { x: "0.5", y: "0.25 + 0.25 / k" }
  - { x: "0.5", y: "0.25" }
sliders:
  - name: k
    min: 1
    max: 40
    step: 1
    default: 3
    label: |
      $k$
:::

这是例 1 里${f(x)=x^2}$的:term[伯恩斯坦多项式]{id="math.analysis.bernstein-polynomial"}，${B_kf(x)=x^2+\frac{x(1-x)}{k}}$。两条曲线在两端重合，中间$B_kf$高出一截。${x=\frac12}$处差得最多，图上标出了那里的两个点。把$k$调大，整条曲线一起贴向$x^2$，这是:term[一致收敛]{id="math.analysis.uniform-convergence"}。

![|x − 1/2| 和它的伯恩斯坦多项式（n = 4, 16, 64）：整条曲线一起贴向 |x − 1/2|，尖角处贴得最慢](bernstein-kink.svg)

这是开头的$|x-\frac12|$。伯恩斯坦多项式是光滑的，照样整条地贴了上去。尖角处贴得最慢：${n=64}$时，那里还差约$0.05$。

## 例题

### 例 1　$x^2$的伯恩斯坦多项式

设$f(x)=x^2$。求它的:term[伯恩斯坦多项式]{id="math.analysis.bernstein-polynomial"}$B_nf$，以及两者在$[0,1]$上的:term[上确界距离]{id="math.analysis.uniform-distance"}（uniform distance）。

**为什么想到这么做**：${B_nf(x)=\sum_{k=0}^n\frac{k^2}{n^2}p_{n,k}(x)}$。引理的证明里，正好算过$k^2$的加权平均。

**推导**：由引理的证明，${\sum_{k=0}^nk^2p_{n,k}(x)=n(n-1)x^2+nx}$，所以

$$
B_nf(x)=\frac{n(n-1)x^2+nx}{n^2}=x^2+\frac{x(1-x)}{n} .
$$

于是${B_nf(x)-x^2=\frac{x(1-x)}{n}}$。它在$[0,1]$上不小于 0，在${x=\frac12}$处最大。所以${\|B_nf-f\|_\infty=\frac{1}{4n}\to0}$。

${n=100}$时，整条曲线离$x^2$都不超过$0.0025$。不过$n$要变为原来的$10$倍，误差才变为原来的十分之一。对$x^2$这样光滑的函数，也只有这么快。它的好处是对$[0,1]$上所有的:term[连续函数]{id="math.analysis.continuous-function"}都管用。

### 例 2　$\frac1x$不能在$(0,1]$上被多项式一致逼近

证明：没有多项式$p$能使所有$x\in(0,1]$都满足$\bigl|\frac1x-p(x)\bigr|<1$。由此，没有一列多项式在$(0,1]$上:term[一致收敛]{id="math.analysis.uniform-convergence"}于$\frac1x$。

**为什么想到这么做**：多项式在$[0,1]$上:term[有界]{id="math.analysis.bounded-function"}，$\frac1x$在$(0,1]$上却无界。要是处处相差不到$1$，$\frac1x$就会跟着有界。

**推导**：设${p(x)=c_0+c_1x+\cdots+c_mx^m}$，记${K=|c_0|+|c_1|+\cdots+|c_m|}$。${0\le x\le1}$时，$x$的各次幂都不超过 1，所以${|p(x)|\le K}$。

假如所有${x\in(0,1]}$都满足${\bigl|\frac1x-p(x)\bigr|<1}$，则

$$
\frac1x<|p(x)|+1\le K+1 .
$$

取${x=\frac{1}{K+2}}$，它在$(0,1]$里，左边是$K+2$，矛盾。

一列多项式要是一致收敛于$\frac1x$，从某一项起误差就处处小于$1$，这不可能。毛病出在区间不闭。$(0,1]$上的:term[连续函数]{id="math.analysis.continuous-function"}可以在$0$附近跑到无穷，多项式却不能。

## 常见误区

- 「用多项式逼近，就是泰勒展开。」不对。:term[泰勒多项式]{id="math.calculus.taylor-polynomial"}由一点处的各阶导数写出来，一般只保证在这一点附近好。$|x-\frac12|$在$\frac12$处连导数都没有，却能在整个$[0,1]$上被多项式一致逼近。
- 「:term[伯恩斯坦多项式]{id="math.analysis.bernstein-polynomial"}在节点$\frac kn$处等于$f\bigl(\frac kn\bigr)$。」不对，它不是过这些点的插值，一般只在$0$和$1$两端相等。
- 「开区间上的:term[连续函数]{id="math.analysis.continuous-function"}，也都能用多项式:term[一致收敛]{id="math.analysis.uniform-convergence"}地逼近。」不对：$\frac1x$在$(0,1)$上就不行，理由和例 2 一样。
