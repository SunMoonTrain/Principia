---
id: math.complex-analysis.jordan-lemma
title: |
  若尔当引理与傅里叶型积分
goal: |
  会用若尔当引理计算$\int_{-\infty}^{\infty}\frac{x\sin x}{x^2+1}\dd x$这类积分。
prerequisites: [math.complex-analysis.real-integrals, math.calculus.concavity]
minutes: 36
summary: |
  $\lambda>0$、$g$在上半圆周$C_R$上连续、$\max_{C_R}|g|\to0$时$\int_{C_R}ge^{i\lambda z}\dd z\to0$，分母只高一次也能算。
status: reviewed
---

## 这一节要回答的问题

设$C_R$是上半圆周${z=Re^{it}}$，${0\le t\le\pi}$。沿它积分$\frac{ze^{iz}}{z^2+1}$。

${R=100}$时，用 :term[ML 不等式]{id="math.complex-analysis.ml-inequality"}（ML inequality）估计，积分的:term[模]{id="math.complex-analysis.modulus"}（modulus）不超过$3.15$。真正算出来，它只有$0.017$左右，差了一百多倍。估计得太粗，粗在哪里？

这件事很要紧。[用留数计算实积分](lesson:math.complex-analysis.real-integrals)一节例 2 算$\int_{-\infty}^{+\infty}\frac{\cos x}{x^2+1}\,\dd x$时，靠的就是大半圆上的积分趋于$0$。那里分母比分子高两次，大半圆上又有${|e^{iz}|\le1}$，用 ML 不等式就能证明。换成$\int_{-\infty}^{+\infty}\frac{x\sin x}{x^2+1}\,\dd x$，分母只高一次，ML 不等式给的界是

$$
\pi R\cdot\frac R{R^2-1},
$$

$R\to+\infty$时趋于$\pi$，不趋于$0$。积分本身却可能趋于$0$：上半平面（upper half-plane）里${|e^{iz}|=e^{-y}}$，随高度$y$很快变小。怎样把这一点算进估计里？

## 讲解

### 若尔当不等式

写${z=x+iy}$，则${|e^{iz}|=|e^{ix}e^{-y}|=e^{-y}}$。在上半圆周$C_R$上${y=R\sin t}$，所以${|e^{iz}|=e^{-R\sin t}}$。

取${R=10}$看看。在顶点${t=\frac\pi2}$处，它是${e^{-10}\approx4.5\times10^{-5}}$。只在两个端点附近，它才接近$1$。:term[ML 不等式]{id="math.complex-analysis.ml-inequality"}只用了最大值$1$，相当于把整个半圆周都当成$1$。

中间那一大段很小，要把它用上，就得把$e^{-R\sin t}$积出来。它不好积，所以给$\sin t$找一个容易积分的下界。

::anchor{id="thm-jordan-inequality"}
**定理（若尔当不等式，Jordan's inequality）**　$0\le t\le\frac\pi2$时，$\sin t\ge\frac{2t}\pi$。

读法：从$0$到$\frac\pi2$，正弦曲线总不低于连接两头的那条直线段。

:::proof
**证明**：在区间$\bigl[0,\frac\pi2\bigr]$上${(\sin t)''=-\sin t\le0}$。由[凹凸性与拐点](lesson:math.calculus.concavity#thm-convex-second-derivative)一节的定理，$\sin t$在这个区间上是凹函数（concave function）。

按[定义](lesson:math.calculus.concavity#def-convex)，区间里的曲线不低于连接两个端点的弦。两个端点是$(0,0)$和$\bigl(\frac\pi2,1\bigr)$。弦上横坐标为$t$的点，高度是$\frac{2t}\pi$。
:::

为什么有用：它给出${e^{-R\sin t}\le e^{-2Rt/\pi}}$，右边积得出来。$t$很小时${\sin t\approx t}$，左边大约是$e^{-Rt}$。和它相比，右边的指数里只多乘了一个$\frac2\pi$。$R$很大时，两者积出来都是$\frac1R$的量级。

边界情况：${t>\frac\pi2}$时，不等式不成立。比如${t=\pi}$时，左边是$0$，右边是$2$。所以下面把半圆周在${t=\frac\pi2}$处分成两半，后一半用${\sin(\pi-t)=\sin t}$翻到前一半。

### 若尔当引理

::anchor{id="thm-jordan-lemma"}
**定理（:term[若尔当引理]{id="math.complex-analysis.jordan-lemma"}，Jordan's lemma）**　设$\lambda>0$，$g$在上半圆周$C_R$：$z=Re^{it}$（$0\le t\le\pi$）上连续，并且$C_R$上处处$|g(z)|\le M$。则$\Bigl|\int_{C_R}g(z)e^{i\lambda z}\,\dd z\Bigr|\le\frac{\pi M}\lambda$。所以，如果$R$足够大时$g$都在$C_R$上连续，$C_R$上处处$|g(z)|\le M(R)$，并且$R\to+\infty$时$M(R)\to0$，那么$\int_{C_R}g(z)e^{i\lambda z}\,\dd z\to0$。

读法：带着因子$e^{i\lambda z}$时，积分的界只由$|g|$的上界和$\lambda$定，和半圆有多长没有关系。所以只要$|g|$的上界趋于$0$，哪怕趋于得很慢，积分也趋于$0$。

:::proof
**证明**：写${z=x+iy}$，$e^{i\lambda z}$的:term[模]{id="math.complex-analysis.modulus"}是${|e^{i\lambda x}e^{-\lambda y}|=e^{-\lambda y}}$。在$C_R$上${y=R\sin t}$，又${|z'(t)|=|iRe^{it}|=R}$。由[积分的模不超过模的积分](lesson:math.complex-analysis.contour-integrals#thm-integral-modulus)，

$$
\Bigl|\int_{C_R}g(z)e^{i\lambda z}\,\dd z\Bigr|\le\int_0^\pi Me^{-\lambda R\sin t}R\,\dd t=2MR\int_0^{\pi/2}e^{-\lambda R\sin t}\,\dd t.
$$

后一步把积分分成两半。在$\bigl[\frac\pi2,\pi\bigr]$上换元${t=\pi-s}$。因为${\sin(\pi-s)=\sin s}$，这一半等于$\bigl[0,\frac\pi2\bigr]$上的那一半。

在$\bigl[0,\frac\pi2\bigr]$上，由若尔当不等式，${e^{-\lambda R\sin t}\le e^{-2\lambda Rt/\pi}}$，所以

$$
2MR\int_0^{\pi/2}e^{-\lambda R\sin t}\,\dd t\le2MR\int_0^{\pi/2}e^{-2\lambda Rt/\pi}\,\dd t=\frac{\pi M}\lambda\bigl(1-e^{-\lambda R}\bigr)\le\frac{\pi M}\lambda.
$$

取${M=M(R)}$，令${R\to+\infty}$，就得到后一半。
:::

回到开头的数，那里${R=100}$、${\lambda=1}$。$C_R$上${\bigl|\frac z{z^2+1}\bigr|\le\frac{100}{9999}}$，所以若尔当引理给的界约是$0.031$。真正的模约是$0.017$，这回估出的界还不到它的两倍。

为什么有用：$|e^{i\lambda z}|$在$C_R$上最大是$1$。所以 :term[ML 不等式]{id="math.complex-analysis.ml-inequality"}给的界是$\pi MR$。要让它趋于$0$，$M(R)$得比$\frac1R$衰减得快，见[复积分](lesson:math.complex-analysis.contour-integrals)一节例 2。若尔当引理的界里没有$R$，用不着这样快。

分母只比分子高一次的有理函数（rational function），在$C_R$上的模像$\frac1R$。ML 不等式差一点，若尔当引理正好够用。

边界情况：${\lambda>0}$不能少。

- ${\lambda<0}$时，${|e^{i\lambda z}|=e^{-\lambda y}}$在上半平面里随$y$增大。这时要改用下半圆周，见第 5 题。
- ${\lambda=0}$时，没有这个因子帮忙。例如$\int_{C_R}\frac z{z^2+1}\,\dd z$对每个${R>1}$都是$\pi i$，不趋于零，见[用留数计算实积分](lesson:math.complex-analysis.real-integrals)一节第 8 题。

### 傅里叶型积分

例 1 要算$\frac{x\sin x}{x^2+1}$，[用留数计算实积分](lesson:math.complex-analysis.real-integrals)一节例 2 算过$\frac{\cos x}{x^2+1}$。它们都是有理函数乘上$\cos\lambda x$或$\sin\lambda x$。这一类积分可以一起处理。

::anchor{id="def-fourier-type"}
设$P$、$Q$是实系数多项式，$Q$没有实根，$\lambda$是不为$0$的实数。$\int_{-\infty}^{+\infty}\frac{P(x)}{Q(x)}\cos\lambda x\,\dd x$和$\int_{-\infty}^{+\infty}\frac{P(x)}{Q(x)}\sin\lambda x\,\dd x$这样的积分叫作傅里叶型积分（Fourier-type integral）。两个都收敛时，把前一个加上$i$乘后一个记作$\int_{-\infty}^{+\infty}\frac{P(x)}{Q(x)}e^{i\lambda x}\,\dd x$，这和:term[复值函数]{id="math.complex-analysis.complex-valued-function"}（complex-valued function）在有限区间上的积分一样，是:term[实部]{id="math.complex-analysis.real-part"}（real part）、:term[虚部]{id="math.complex-analysis.imaginary-part"}（imaginary part）分别积分。

读法：一个分式乘上一列正弦波或余弦波，在整条:term[实轴]{id="math.complex-analysis.real-axis"}（real axis）上积分。

为什么叫这个名字：函数$f$的:term[傅里叶变换]{id="math.pde.fourier-transform"}（Fourier transform）常取成$\int_{-\infty}^{+\infty}f(x)e^{-i\omega x}\,\dd x$，见[傅里叶变换](lesson:math.pde.fourier-transform)。${f=\frac PQ}$、${\omega=-\lambda}$时，它就是这里的积分。有的书多一个常数因子，或者把指数的正负号反过来。

为什么要合成$e^{i\lambda x}$：

- ${\lambda>0}$时，$|e^{i\lambda z}|$在上半平面里不超过$1$。$\cos\lambda z$、$\sin\lambda z$的:term[模]{id="math.complex-analysis.modulus"}却随$|y|$指数增长，见[复变函数与映射](lesson:math.complex-analysis.complex-functions#thm-sin-modulus)。
- 合起来还能一次算出两个积分（例 2）。

边界情况：${\lambda=0}$时，分母只高一次的积分发散，如$\int_{-\infty}^{+\infty}\frac{x\,\dd x}{x^2+1}$。${\lambda\ne0}$时它能收敛，靠的是$\cos\lambda x$、$\sin\lambda x$不断变号，正负相抵。

::anchor{id="thm-fourier-type"}
**定理**　设$P$、$Q$是实系数多项式，$Q$的次数至少比$P$的次数高$1$，$Q$没有实根，$\lambda>0$。则$\int_{-\infty}^{+\infty}\frac{P(x)}{Q(x)}\cos\lambda x\,\dd x$、$\int_{-\infty}^{+\infty}\frac{P(x)}{Q(x)}\sin\lambda x\,\dd x$都收敛，并且$\int_{-\infty}^{+\infty}\frac{P(x)}{Q(x)}e^{i\lambda x}\,\dd x=2\pi i\sum_{k=1}^n\Res_{z=z_k}\frac{P(z)}{Q(z)}e^{i\lambda z}$，其中$z_1,\dots,z_n$是$Q$在上半平面里互不相同的全部根。

读法：分母只高一次也行。带着$e^{i\lambda z}$算出上半平面里的各个:term[留数]{id="math.complex-analysis.residue"}（residue），加起来乘$2\pi i$，再取实部或虚部。

:::proof
**证明**：记${f=\frac PQ}$，$q$是$Q$的次数。先要两个估计。

[有理函数那条定理](lesson:math.complex-analysis.real-integrals#thm-rational-real)的证明里，$P$的次数不超过$q-2$，这里不超过$q-1$。照同样的办法估计，有正数$\rho_0$、$K$，使

$$
|f(z)|\le\frac K{|z|}\qquad(|z|\ge\rho_0),
$$

并且$Q$的根都满足${|z|<\rho_0}$。

再看导数${f'=\frac{P'Q-PQ'}{Q^2}}$。分子的次数不超过$2q-2$，分母是$2q$次，没有实根。同样的估计给出正数$\rho_1$、$K'$，使

$$
|f'(x)|\le\frac{K'}{x^2}\qquad(|x|\ge\rho_1).
$$

收敛：由乘积法则（product rule，见[实变量的复值函数](lesson:math.complex-analysis.complex-exponential#def-complex-valued-function)）和[求导公式](lesson:math.complex-analysis.complex-exponential#thm-exp-derivative)${(e^{i\lambda x})'=i\lambda e^{i\lambda x}}$，对实数$x$有

$$
\Bigl(\frac{f(x)e^{i\lambda x}}{i\lambda}\Bigr)'=f(x)e^{i\lambda x}+\frac{f'(x)e^{i\lambda x}}{i\lambda}.
$$

在$[0,b]$上用牛顿-莱布尼茨公式（Newton-Leibniz formula），得

$$
\int_0^bf(x)e^{i\lambda x}\,\dd x=\frac{f(b)e^{i\lambda b}-f(0)}{i\lambda}-\frac1{i\lambda}\int_0^bf'(x)e^{i\lambda x}\,\dd x.
$$

令${b\to+\infty}$，看右边两项：

- ${|f(b)e^{i\lambda b}|=|f(b)|\le\frac Kb}$，趋于$0$。
- 最后一个积分的实部、虚部，被积函数（integrand）是$f'(x)\cos\lambda x$和$f'(x)\sin\lambda x$，绝对值都不超过$|f'(x)|$。由[比较判别法](lesson:math.calculus.improper-integrals#thm-improper-comparison)（comparison test），它们都绝对收敛（absolutely convergent）。

所以左边有极限。它的实部$\int_0^bf(x)\cos\lambda x\,\dd x$、虚部$\int_0^bf(x)\sin\lambda x\,\dd x$也就都有极限。在$[a,0]$上同样做，令${a\to-\infty}$。两端各自收敛，按[定义](lesson:math.calculus.improper-integrals#def-improper-both-ends)，两个傅里叶型积分都收敛。

求值：取${R>\rho_0}$，用线段$[-R,R]$和$C_R$拼成的:term[围道]{id="math.complex-analysis.contour"}（contour）。它围着$z_1,\dots,z_n$，$Q$在下半平面的根都在外面，围道上没有根。$e^{i\lambda z}$是:term[整函数]{id="math.complex-analysis.entire-function"}（entire function）。由:term[留数定理]{id="math.complex-analysis.residue-theorem"}（residue theorem），

$$
\int_{-R}^Rf(x)e^{i\lambda x}\,\dd x+\int_{C_R}f(z)e^{i\lambda z}\,\dd z=2\pi i\sum_{k=1}^n\Res_{z=z_k}f(z)e^{i\lambda z}.
$$

$C_R$上${|f(z)|\le\frac KR}$，由:term[若尔当引理]{id="math.complex-analysis.jordan-lemma"}，第二个积分趋于$0$。

再看第一个积分。两个傅里叶型积分已经证明收敛。所以$\int_{-R}^R$的实部、虚部各自趋于它们，道理和有理函数那条定理里一样。等式左边于是趋于$\int_{-\infty}^{+\infty}f(x)e^{i\lambda x}\,\dd x$，它就等于右边。
:::

为什么要先证收敛：围道给出的只是对称的极限，有理函数那条定理后面说过。这里还多一层麻烦。分母只比分子高一次时，不能直接用比较判别法。例如${x\ge1}$时${\bigl|\frac{x\sin x}{x^2+1}\bigr|\ge\frac{|\sin x|}{2x}}$，而$\int_1^{+\infty}\frac{|\sin x|}x\,\dd x$发散，见[无穷区间上的反常积分](lesson:math.calculus.improper-integrals)一节第 6 题。

这样的积分收敛而不绝对收敛，和级数里的条件收敛（conditional convergence）是同一种情形。上面先验证一个乘积的导数，再两边积分。那道第 6 题证$\int_1^{+\infty}\frac{\sin x}x\,\dd x$收敛，用的也是这个办法。

边界情况：$Q$有实根时，围道会穿过那里，见[柯西主值与实轴上的极点](lesson:math.complex-analysis.cauchy-principal-value)。

## 几何图像

![复平面的上半部分。水平的实轴下方标着 −8/λ、−4/λ、O、4/λ、8/λ；实轴上方贴着一条浅蓝色的横条，左端写着 y < 1/λ。以 O 为圆心画了两条上半圆周，半径分别是 4/λ 和 8/λ，顶上各有一个向左的箭头。每条半圆周在横条附近的两端是深蓝色的粗线，往上颜色很快变浅，到顶上几乎看不见，只剩细线。](jordan-arcs.svg)

两条上半圆周的半径是$\frac4\lambda$和$\frac8\lambda$（${\lambda>0}$）。蓝色越深，${|e^{i\lambda z}|=e^{-\lambda y}}$越大。浅蓝色横条是:term[实轴]{id="math.complex-analysis.real-axis"}上方高度不到$\frac1\lambda$的地方。

深色只出现在靠近实轴的两端，往上很快就淡了。半径加倍时，半圆周的长度加倍，深色的那两小段变长了多少？:term[若尔当引理]{id="math.complex-analysis.jordan-lemma"}的界里为什么没有$R$，就看这一点，第 7 题要问。

:::anim{component="function-plot"}
range: { x: [0, 3.1416], y: [0, 1.1] }
functions:
  - expr: "exp(-R*sin(x))"
    label: |
      $e^{-R\sin t}$
  - expr: "exp(-2*R*min(x, pi - x)/pi)"
    label: |
      若尔当不等式给的上界
  - expr: "1"
    label: |
      ML 不等式用的最大值$1$
sliders:
  - name: R
    min: 1
    max: 20
    step: 1
    default: 4
    label: |
      半径$R$（$\lambda=1$）
:::

取${\lambda=1}$，横轴是$C_R$的参数$t$（图上写作 x）。蓝线是${|e^{iz}|=e^{-R\sin t}}$，橙线是若尔当不等式给的上界。绿线是 :term[ML 不等式]{id="math.complex-analysis.ml-inequality"}用的最大值$1$。$C_R$上积分的界，等于$M$乘曲线下的面积，再乘$R$。

拖动$R$，蓝线、橙线都越来越窄地缩到两端：

- 橙线下的面积乘$R$，是$\pi(1-e^{-R})$，不超过$\pi$。
- 绿线下的面积乘$R$，是$\pi R$，随$R$无限增大。

## 例题

### 例 1　分母只比分子高一次

求$\int_{-\infty}^{+\infty}\frac{x\sin x}{x^2+1}\,\dd x$。

**为什么想到这么做**：分母只比分子高一次，没有实根，$\sin x$是$e^{ix}$的:term[虚部]{id="math.complex-analysis.imaginary-part"}。这正是讲解里傅里叶型积分的定理管的情形，取${\lambda=1}$。$C_R$上的积分，定理里已经用:term[若尔当引理]{id="math.complex-analysis.jordan-lemma"}处理好了。

**推导**：$\frac{ze^{iz}}{z^2+1}$在上半平面里只有:term[一阶极点]{id="math.complex-analysis.pole"}（simple pole）$i$。由[极点处留数的定理](lesson:math.complex-analysis.residue-theorem#thm-residue-poles)，:term[留数]{id="math.complex-analysis.residue"}是${\frac{ie^{i\cdot i}}{2i}=\frac1{2e}}$。由定理，

$$
\int_{-\infty}^{+\infty}\frac{xe^{ix}}{x^2+1}\,\dd x=2\pi i\cdot\frac1{2e}=\frac{\pi i}e.
$$

取虚部，${\int_{-\infty}^{+\infty}\frac{x\sin x}{x^2+1}\,\dd x=\frac\pi e\approx1.156}$。取:term[实部]{id="math.complex-analysis.real-part"}，${\int_{-\infty}^{+\infty}\frac{x\cos x}{x^2+1}\,\dd x=0}$，和被积函数是奇函数（odd function）相符。

$\frac x{x^2+1}$本身在整条:term[实轴]{id="math.complex-analysis.real-axis"}上的积分是发散的。乘上不断变号的$\sin x$以后，正负相抵，剩下一个有限的数。

$\frac\pi e$也是[用留数计算实积分](lesson:math.complex-analysis.real-integrals)一节例 2 的得数，那里算的是$\int_{-\infty}^{+\infty}\frac{\cos x}{x^2+1}\,\dd x$。得数相同，却是两个不同的积分。那里分母高两次，:term[ML 不等式]{id="math.complex-analysis.ml-inequality"}就够。这里只高一次，要靠若尔当引理。

### 例 2　一次算出两个积分

求$\int_{-\infty}^{+\infty}\frac{x\cos x}{x^2-2x+2}\,\dd x$和$\int_{-\infty}^{+\infty}\frac{x\sin x}{x^2-2x+2}\,\dd x$。

**为什么想到这么做**：分母比分子高一次，${x^2-2x+2=(x-1)^2+1}$没有实根。被积函数没有奇偶性，看不出哪个积分是$0$。它们正是$\int_{-\infty}^{+\infty}\frac{xe^{ix}}{x^2-2x+2}\,\dd x$的:term[实部]{id="math.complex-analysis.real-part"}和:term[虚部]{id="math.complex-analysis.imaginary-part"}，用定理可以一次算出。

**推导**：分母的根是$1\pm i$，上半平面里只有$1+i$。它是分母的:term[单零点]{id="math.complex-analysis.order-of-zero"}（simple zero），所以$\frac{ze^{iz}}{z^2-2z+2}$在那里的:term[留数]{id="math.complex-analysis.residue"}是

$$
\frac{(1+i)e^{i(1+i)}}{2(1+i)-2}=\frac{(1+i)e^{-1}e^i}{2i}.
$$

乘$2\pi i$，再用:term[欧拉公式]{id="math.complex-analysis.euler-formula"}（Euler's formula）${e^i=\cos1+i\sin1}$，得

$$
\begin{aligned}
\int_{-\infty}^{+\infty}\frac{xe^{ix}}{x^2-2x+2}\,\dd x&=\frac\pi e(1+i)(\cos1+i\sin1)\\
&=\frac\pi e\bigl[(\cos1-\sin1)+i(\cos1+\sin1)\bigr].
\end{aligned}
$$

比较两边的实部、虚部，

$$
\begin{aligned}
\int_{-\infty}^{+\infty}\frac{x\cos x}{x^2-2x+2}\,\dd x&=\frac\pi e(\cos1-\sin1)\approx-0.348,\\
\int_{-\infty}^{+\infty}\frac{x\sin x}{x^2-2x+2}\,\dd x&=\frac\pi e(\cos1+\sin1)\approx1.597.
\end{aligned}
$$

只求了一个留数，就得到两个积分。余弦的那个是负的：正负相抵以后，负的部分占了上风。

## 常见误区

- 「分母只比分子高一次时，在整个$C_R$上用 :term[ML 不等式]{id="math.complex-analysis.ml-inequality"}，也能说明$C_R$上的积分趋于$0$。」这样给的界不趋于$0$，什么也说明不了。带着$e^{i\lambda z}$（${\lambda>0}$）时，要用:term[若尔当引理]{id="math.complex-analysis.jordan-lemma"}，它用上了$|e^{i\lambda z}|$在半圆周中间很小。
- 「${\lambda<0}$时也用上半圆周。」这时${|e^{i\lambda z}|=e^{-\lambda y}}$在上半平面里随$y$指数增长，若尔当引理用不上。例如$\int_{-\infty}^{+\infty}\frac{xe^{-ix}}{x^2+1}\,\dd x$，它是例 1 结果的:term[共轭]{id="math.complex-analysis.conjugate"}（complex conjugate），即$-\frac{\pi i}e$。照搬上半平面的:term[留数]{id="math.complex-analysis.residue"}，会得到${2\pi i\Res_{z=i}\frac{ze^{-iz}}{z^2+1}=\pi ie}$，差得很远。
- 「被积函数是奇函数，在整条:term[实轴]{id="math.complex-analysis.real-axis"}上的积分就是$0$。」先要收敛。$\frac{x^2\sin x}{x^2+1}$是奇函数，$\int_{-R}^R$恒为$0$，积分却发散。因为分母和分子一样高，${\int_0^b\frac{x^2\sin x}{x^2+1}\,\dd x=1-\cos b-\int_0^b\frac{\sin x}{x^2+1}\,\dd x}$没有极限。
