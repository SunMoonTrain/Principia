---
id: math.complex-analysis.maximum-modulus
title: |
  平均值性质与最大模原理
goal: |
  会用平均值性质证明最大模原理，并用它估计函数在区域内的取值。
prerequisites: [math.complex-analysis.harmonic-functions]
minutes: 36
summary: |
  全纯函数圆心的值是圆周平均；不是常数时$|f|$在区域里没有最大值。
status: reviewed
---

## 这一节要回答的问题

实函数$1-x^2$在原点有一个山顶。把实数$x$换成:term[复数]{id="math.complex-analysis.complex-number"}（complex number）$z$，看$|1-z^2|$在原点附近的样子。沿:term[实轴]{id="math.complex-analysis.real-axis"}（real axis）走，原点仍是最高点。沿:term[虚轴]{id="math.complex-analysis.imaginary-axis"}（imaginary axis）走，它等于$1+y^2$，原点却成了最低点。

能不能另找一个:term[全纯函数]{id="math.complex-analysis.holomorphic-function"}（holomorphic function）$f$，使$|f|$在某一点有真正的山顶，朝哪个方向走都不会更高？常数不算。

## 讲解

### 平均值性质

[柯西积分公式](lesson:math.complex-analysis.cauchy-integral-formula#thm-mean-on-circle)一节说明，:term[全纯函数]{id="math.complex-analysis.holomorphic-function"}在圆心的值，等于它在圆周上的平均值（average value）。比如$e^z$在原点的值是$1$，它在单位圆周上的平均值也是$1$。先给这个性质起个名字。

::anchor{id="def-mean-value-property"}
设$u$是:term[开集]{id="math.complex-analysis.open-set"}（open set）$D$上的连续函数，可以是实值，也可以是复值。如果对含在$D$里的每个:term[开圆盘]{id="math.complex-analysis.open-disc"}（open disc）$|z-a|<R$和每个$0<r<R$，都有${u(a)=\frac1{2\pi}\int_0^{2\pi}u(a+re^{it})\,\dd t}$，就说$u$在$D$上有:term[平均值性质]{id="math.complex-analysis.mean-value-property"}（mean value property）。

读法：随便画一个连同内部都在$D$里的圆，圆心的值都是圆周上各点的平均。

为什么这样定义：圆心的值是平均值。$u$是实值时，圆周上的值就不可能全比圆心大，也不可能全比圆心小。后面证明最大值不在内部取到，靠的就是这一点。

为什么要整个圆盘都在$D$里：只要求圆周在$D$里，全纯函数就可能不满足。比如$\frac1z$在去掉原点的平面上全纯，圆周${\bigl|z-\frac12\bigr|=1}$也在这个平面里。可这个圆周围着原点，$\frac1z$在上面的平均值是$0$，圆心处的值却是$2$。

边界情况：$|z|^2$没有平均值性质。它在圆周${|z|=r}$上处处是$r^2$，平均值也就是$r^2$。圆心处的值却是$0$。

::anchor{id="thm-mean-value"}
**定理**　全纯函数和调和函数（harmonic function）都有平均值性质。

:::proof
**证明**：设$f$在开集$D$上全纯，开圆盘${|z-a|<R}$含在里面。由[圆心处的平均值](lesson:math.complex-analysis.cauchy-integral-formula#thm-mean-on-circle)，只要${0<r<R}$，圆周${|z-a|=r}$上的平均值就等于$f(a)$。

再设$u$在$D$上调和，即有连续的二阶偏导数，并且${\lap u=0}$。由[圆盘里一定有共轭调和函数](lesson:math.complex-analysis.harmonic-functions#thm-conjugate-disc)，在开圆盘${|z-a|<R}$上，$u$是某个全纯函数$f$的:term[实部]{id="math.complex-analysis.real-part"}（real part）。对$f$的平均值公式取实部，就得到$u$的。
:::

为什么有用：[向量微分恒等式与拉普拉斯算子](lesson:math.vector-calculus.vector-identities)一节说，调和函数「在每一点都等于周围的平均值」。这里证明了平面的情形。电磁学[泊松方程与拉普拉斯方程](lesson:physics.electromagnetism.poisson-equation)一节讲的，是三维里的同一个性质。

边界情况：$|f|$一般没有平均值性质，只满足

$$
|f(a)|\le\frac1{2\pi}\int_0^{2\pi}|f(a+re^{it})|\,\dd t .
$$

取${f(z)=z}$，圆心取原点，左边是$0$，右边是$r$。

### 最大模原理

::anchor{id="thm-maximum-modulus"}
**定理（:term[最大模原理]{id="math.complex-analysis.maximum-modulus-principle"}，maximum modulus principle）**　设$f$在:term[区域]{id="math.complex-analysis.domain"}（domain）$D$上:term[全纯]{id="math.complex-analysis.holomorphic-function"}，并且$|f|$在$D$里某一点$z_0$取到它在$D$上的最大值。则$f$在$D$上是常数。

读法：不是常数的全纯函数，$|f|$在区域里面没有最大值点。

:::proof
**证明**：先看$z_0$附近。记${M=|f(z_0)|}$，${f(z_0)=Me^{i\alpha}}$。令${g=e^{-i\alpha}f}$，则${g(z_0)=M}$。乘$e^{-i\alpha}$不改变:term[模]{id="math.complex-analysis.modulus"}（modulus），所以$D$上处处${|g|\le M}$。

取含在$D$里的:term[开圆盘]{id="math.complex-analysis.open-disc"}$|z-z_0|<R$，再取${0<r<R}$。对$g$用:term[平均值性质]{id="math.complex-analysis.mean-value-property"}，取:term[实部]{id="math.complex-analysis.real-part"}，得

$$
M=\frac1{2\pi}\int_0^{2\pi}\Re g(z_0+re^{it})\,\dd t .
$$

而${\Re g\le|g|\le M}$，所以圆周上的连续函数$M-\Re g$不会是负的。由上式，它的积分是$0$，它只能处处为$0$。

于是圆周上${\Re g=M}$。又因为${|g|\le M}$，:term[虚部]{id="math.complex-analysis.imaginary-part"}（imaginary part）只能是$0$，所以${g=M}$。$r$是任取的，$f$在这个圆盘里就恒等于$f(z_0)$。

再看整个$D$。任取${w\in D}$，用一条落在区域里的折线，把$z_0$连到这一点。折线写成$\gamma(s)$，${0\le s\le1}$。

考虑这样的$t$：对一切${0\le s\le t}$，都有${f(\gamma(s))=f(z_0)}$。它们的上确界（supremum）记作$s^*$。

由连续性，${f(\gamma(s^*))=f(z_0)}$，所以$|f|$在$\gamma(s^*)$也取到最大值。由前面的论证，$f$在$\gamma(s^*)$附近的一个圆盘里恒等于$f(z_0)$。

假如${s^*<1}$，比$s^*$稍大的$t$也符合要求，和上确界矛盾。所以${s^*=1}$，${f(w)=f(z_0)}$。
:::

开头的问题有了答案：找不到。要是$|f|$在$z_0$附近处处不超过$|f(z_0)|$，就把定理用在以这一点为圆心的小圆盘上。结论是，$f$在那里是常数。所以山顶只能是一块平地，$1-z^2$在原点并不是特例。

为什么有用：找$|f|$在有界闭区域（bounded closed region）上的最大值，只要在边界上找。设$f$在这个闭区域上连续，内部是区域，$f$在内部全纯。由最值定理（extreme value theorem），$|f|$取得到最大值。分两种情形：

- 最大值不在内部取到，就在边界上取到。
- 最大值在内部取到，$f$在内部就是常数。由连续性，边界上也是这个值。

边界情况：

- $D$要连成一片。取两个不相交（disjoint）的开圆盘${|z|<1}$和${|z-5|<1}$。$f$在前一个上等于$z$，在后一个上等于$2$。这时$|f|$取到最大值$2$，$f$却不是常数。
- 只在边界上找最大值，要用到区域有界，还要用到$f$连同边界连续。少了后一条会怎样，见常见误区。
- 区域无界时也不行。看$e^{-iz}$，它在${z=x+iy}$处的模是$e^y$。:term[实轴]{id="math.complex-analysis.real-axis"}上模处处是$1$，上半平面里却没有上界。

### 圆盘上的估计

::anchor{id="thm-disc-bound"}
**定理**　设$f$在以$a$为圆心、半径大于$R$的:term[开圆盘]{id="math.complex-analysis.open-disc"}上:term[全纯]{id="math.complex-analysis.holomorphic-function"}，$M$是$|f|$在圆周${|z-a|=R}$上的最大值。则${|z-a|\le R}$时${|f(z)|\le M}$。

读法：圆周上不超过$M$，整个圆盘里就都不超过$M$。

这已经能从:term[最大模原理]{id="math.complex-analysis.maximum-modulus-principle"}推出来。下面换一个证法，只用:term[柯西积分公式]{id="math.complex-analysis.cauchy-integral-formula"}（Cauchy's integral formula）。

:::proof
**证明**：圆周上的点不用证。设${|z-a|<R}$。圆周上的$\zeta$满足${|\zeta-z|\ge R-|z-a|}$，照[柯西积分公式](lesson:math.complex-analysis.cauchy-integral-formula)第 6 题的办法估计，得

$$
|f(z)|\le\frac{MR}{R-|z-a|} .
$$

对每个正整数$n$，$f^n$也全纯，在圆周上${|f^n|\le M^n}$。对它用同样的估计，再开$n$次方：

$$
|f(z)|\le M\Bigl(\frac R{R-|z-a|}\Bigr)^{1/n} .
$$

令${n\to\infty}$，右边趋于$M$。
:::

为什么有用：第一个估计很粗，$z$靠近圆周时，右边的分母趋于$0$。换成$f^n$，多出来的那个因子开方以后趋于$1$，粗糙的界就变成了最好的界。

边界情况：圆内某一点取到等号时，$|f|$在开圆盘里取到最大值。由最大模原理，$f$在圆盘里是常数。

### 最小模和调和函数

::anchor{id="thm-min-harmonic"}
**定理**　设$f$在:term[区域]{id="math.complex-analysis.domain"}$D$上:term[全纯]{id="math.complex-analysis.holomorphic-function"}、处处不为$0$，$|f|$在$D$里某点取到最小值，则$f$是常数。设$u$在区域$D$上调和，在$D$里某点取到最大值或最小值，则$u$是常数。

读法：没有零点的全纯函数，$|f|$在区域里面也没有最低点。调和函数在区域里面既没有最高点，也没有最低点。常数除外。

:::proof
**证明**：先看$f$。$\frac1f$在$D$上全纯。$|f|$的最小值点，就是$\bigl|\frac1f\bigr|$的最大值点。由:term[最大模原理]{id="math.complex-analysis.maximum-modulus-principle"}，$\frac1f$是常数，$f$也是。

再看$u$，照最大模原理的证明做。设$u$在$z_0$取到最大值，看以$z_0$为圆心的小圆周。$u(z_0)-u$在圆周上不会是负的。由:term[平均值性质]{id="math.complex-analysis.mean-value-property"}，它的平均值是$0$，所以它处处为$0$。

于是$u$在$z_0$附近是常数，再沿折线推到整个$D$。$u$取到最小值时，对$-u$用刚才的结论。
:::

为什么有用：平板上不再随时间变化的温度是调和函数。只量边界上的温度，能说出内部的多少事情，见第 7 题。

边界情况：第一句里「处处不为$0$」用在$\frac1f$上，$f$有零点时这个证明就走不通。结论还成不成立，第 2 题要判断。

## 几何图像

:::anim{component="function-plot"}
range: { x: [-1, 1], y: [0, 1.4] }
functions:
  - expr: "sqrt(x^4 - 0.5*x^2*cos(2*th) + 0.0625)"
    label: |
      $|f|$在直径上的值
sliders:
  - name: th
    min: 0
    max: 1.57
    step: 0.01
    default: 0
    label: |
      方向角$\theta$
:::

画的是${f(z)=z^2-\frac14}$。在单位圆盘里取一条直径，方向角是$\theta$，直径上的点是$xe^{i\theta}$。横轴是$x$，曲线是$|f|$在这条直径上的值。

- 拖动$\theta$，每条直径上$|f|$的最大值都在两端，也就是在圆周上。
- ${\theta=0}$时，曲线在正中间有一个小包。转到${\theta\approx1.57}$，同一点变成了谷底，和开头的$1-z^2$一样。
- ${\theta=0}$时，曲线有两处碰到横轴，${x=\pm\frac12}$。那是$f$的零点。

整个闭圆盘上，$|f|$的最大值$\frac54$在圆周上的$\pm i$处取到（例 1）。

## 例题

### 例 1　在圆周上找最大值

求$\bigl|z^2-\frac14\bigr|$在闭圆盘${|z|\le1}$上的最大值。

**为什么想到这么做**：$z^2-\frac14$是:term[整函数]{id="math.complex-analysis.entire-function"}（entire function）。由圆盘上的估计，圆内的值不超过圆周上的最大值，所以只要在圆周上找。

**推导**：${z=e^{it}}$时，

$$
\Bigl|e^{2it}-\frac14\Bigr|^2=1-\frac12\cos2t+\frac1{16} .
$$

${\cos2t=-1}$，即${t=\pm\frac\pi2}$时，它最大，是$\frac{25}{16}$。所以最大值是$\frac54$，在${z=\pm i}$处取到。

圆盘里有无穷多个点，一个也没有算。这个函数不是常数，由:term[最大模原理]{id="math.complex-analysis.maximum-modulus-principle"}，圆内各点的:term[模]{id="math.complex-analysis.modulus"}都小于$\frac54$。

### 例 2　最大值和最小值都在边界上

求$|e^z|$在闭圆盘${|z|\le1}$上的最大值和最小值。

**为什么想到这么做**：$e^z$:term[全纯]{id="math.complex-analysis.holomorphic-function"}、处处不为$0$。:term[最大模原理]{id="math.complex-analysis.maximum-modulus-principle"}和关于最小值的结论都能用，两个最值都在圆周上。

**推导**：${|e^{x+iy}|=e^x}$，圆周上$x$取遍$[-1,1]$。所以最大值是$e$，在${z=1}$处。最小值是$\frac1e$，在${z=-1}$处。

直接看也是这样：闭圆盘里${-1\le x\le1}$，只有圆周上的$\pm1$两点使$x$取到两端的值。取对数，${\ln|e^z|=x}$是调和函数，它的最大值、最小值同样在边界上。

## 常见误区

- 「$|f|$在:term[区域]{id="math.complex-analysis.domain"}里取不到最大值，所以它要多大有多大。」取不到最大值，不等于没有上界。${f(z)=z}$在单位圆盘里处处${|f|<1}$，只是取不到$1$。
- 「:term[最大模原理]{id="math.complex-analysis.maximum-modulus-principle"}说，$|f|$在边界上处处等于最大值。」它只保证边界上有一处取到，$f$还要连同边界连续、区域有界。例 1 里，单位圆周上的:term[模]{id="math.complex-analysis.modulus"}从$\frac34$变到$\frac54$。
- 「圆周上除一点以外都有${|f|=1}$，圆内就有${|f|\le1}$。」漏了一点就不一定。看$e^{(1+z)/(1-z)}$，它在单位圆盘里:term[全纯]{id="math.complex-analysis.holomorphic-function"}，肩上那个分式的:term[实部]{id="math.complex-analysis.real-part"}是$\frac{1-|z|^2}{|1-z|^2}$。

  圆周上除$1$以外，这个实部是$0$，所以函数的模是$1$。可沿:term[实轴]{id="math.complex-analysis.real-axis"}从圆内趋于$1$时，实部是$\frac{1+x}{1-x}$，函数的模趋于$+\infty$。
