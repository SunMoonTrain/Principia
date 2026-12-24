---
id: math.complex-analysis.singularities
title: |
  孤立奇点的分类
goal: |
  会用洛朗级数把孤立奇点分成可去奇点、极点和本性奇点。
prerequisites: [math.complex-analysis.laurent-series, math.complex-analysis.identity-theorem]
minutes: 42
summary: |
  主部为$0$是可去奇点，有限项是极点，无穷多项是本性奇点。
status: reviewed
---

## 这一节要回答的问题

三个函数$\frac{\sin z}z$、$\frac1z$、$e^{1/z}$，在原点都没有定义。让$z$靠近原点，看它们怎样变：

- $\frac{\sin z}z$总是趋于$1$，补上这个值就好了。
- $\frac1z$的:term[模]{id="math.complex-analysis.modulus"}（modulus）趋于$+\infty$，不管从哪边靠近。
- $e^{1/z}$看方向。从右边靠近，它冲向$+\infty$。从左边靠近，它趋于$0$。从正上方靠近，它的模始终是$1$。

能不能不去逐个方向试，只看:term[洛朗级数]{id="math.complex-analysis.laurent-series"}（Laurent series）就认出是哪一种？会不会还有第四种？

## 讲解

### 孤立奇点

$\frac1{z(1-z)}$在$0$处没有定义，却在:term[去心圆盘]{id="math.complex-analysis.punctured-disc"}（punctured disc）${0<|z|<1}$上:term[全纯]{id="math.complex-analysis.holomorphic-function"}（holomorphic）。它在那里有:term[洛朗级数]{id="math.complex-analysis.laurent-series"}$z^{-1}+1+z+\cdots$，见[洛朗级数](lesson:math.complex-analysis.laurent-series)一节开头。

::anchor{id="def-isolated-singularity"}
设$f$在去心圆盘$0<|z-a|<R$上全纯，在$a$处没有定义或者不全纯，就说$a$是$f$的:term[孤立奇点]{id="math.complex-analysis.isolated-singularity"}（isolated singularity）。

读法：$a$处出了毛病，但紧挨着它的一圈都没有毛病。

为什么这样定义：有了去心圆盘，$f$在$a$处就有洛朗级数和:term[主部]{id="math.complex-analysis.principal-part"}（principal part）。下面的分类全靠它。

边界情况，$0$都不是下面两个函数的孤立奇点：

- $\frac1{\sin(\pi/z)}$在$\frac1k$处没有定义，$k$是非零整数。这些点挤向$0$。
- $\Log z$在:term[负实轴]{id="math.complex-analysis.real-axis"}（negative real axis）上处处不连续，这些点也一直连到$0$。

常微分方程里方程的:term[奇点]{id="math.ode.singular-point"}（singular point）是另一个概念。

### 三类孤立奇点

先看开头三个函数在$0$处的:term[主部]{id="math.complex-analysis.principal-part"}（见[洛朗级数](lesson:math.complex-analysis.laurent-series#def-principal-part)一节）：

- ${\frac{\sin z}z=1-\frac{z^2}{3!}+\cdots}$，主部是$0$。
- $\frac1z$的主部是它自己，只有一项。
- ${e^{1/z}=\sum_{n\ge0}\frac{z^{-n}}{n!}}$，主部有无穷多项。

正好对着开头的三种表现。

::anchor{id="def-singularity-types"}
设$a$是$f$的:term[孤立奇点]{id="math.complex-analysis.isolated-singularity"}。$f$在$a$处的主部为$0$时，$a$叫作:term[可去奇点]{id="math.complex-analysis.removable-singularity"}（removable singularity）。主部不为$0$、只有有限项时，$a$叫作:term[极点]{id="math.complex-analysis.pole"}（pole）；最低次项是${a_{-m}(z-a)^{-m}}$（${a_{-m}\ne0}$）时叫$m$阶极点（pole of order m），${m=1}$时叫一阶极点（simple pole）。主部有无穷多项时，$a$叫作:term[本性奇点]{id="math.complex-analysis.essential-singularity"}（essential singularity）。

读法：数一数主部有几项。没有、有限项、无穷多项，三种情形不重不漏，所以没有第四种。

为什么按主部分：$f$减去主部，再在$a$处补上:term[洛朗级数]{id="math.complex-analysis.laurent-series"}的常数项，在整个${|z-a|<R}$里就:term[全纯]{id="math.complex-analysis.holomorphic-function"}了，见[洛朗级数](lesson:math.complex-analysis.laurent-series#def-principal-part)一节。所以毛病全在主部里。下面三段说明，三类奇点附近的$f$分别是什么样子。

边界情况：$f$在可去奇点处可以有定义，只是值不对。比如令${f(0)=0}$，在别处${f(z)=\frac{\sin z}z}$，改成${f(0)=1}$就好。

极坐标（polar coordinates）的极点英文也叫 pole，和这里是两回事。

### 可去奇点

::anchor{id="thm-removable"}
**定理（黎曼可去奇点定理，Riemann's removable singularity theorem）**　设$f$在:term[去心圆盘]{id="math.complex-analysis.punctured-disc"}$0<|z-a|<R$上:term[全纯]{id="math.complex-analysis.holomorphic-function"}，$a$是它的:term[孤立奇点]{id="math.complex-analysis.isolated-singularity"}。则$a$是:term[可去奇点]{id="math.complex-analysis.removable-singularity"}，当且仅当$f$在$a$的某个去心圆盘里有界。这时在$a$处补上（或改成）:term[洛朗级数]{id="math.complex-analysis.laurent-series"}的常数项$a_0$，$f$就在$|z-a|<R$上全纯。

读法：全纯函数在一点附近只要不无限变大，那一点的毛病就能补好。

:::proof
**证明**：设$a$是可去奇点。由[洛朗级数](lesson:math.complex-analysis.laurent-series#def-principal-part)一节对:term[主部]{id="math.complex-analysis.principal-part"}的说明，补上$a_0$以后，$f$在$|z-a|<R$上全纯。它在$a$处连续，所以在$a$附近有界。

反过来，设在${0<|z-a|<\delta}$里${|f|\le M}$，其中${\delta\le R}$。取${0<\rho<\delta}$，$C_\rho$是逆时针的圆周${|\zeta-a|=\rho}$。由[洛朗展开](lesson:math.complex-analysis.laurent-series#thm-laurent)的系数公式和 :term[ML 不等式]{id="math.complex-analysis.ml-inequality"}（ML inequality），${n\ge1}$时

$$
|a_{-n}|=\biggl|\frac1{2\pi i}\oint_{C_\rho}f(\zeta)(\zeta-a)^{n-1}\,\dd\zeta\biggr|\le\frac{M\rho^{n-1}\cdot2\pi\rho}{2\pi}=M\rho^n .
$$

左边和$\rho$无关。令${\rho\to0^+}$，得${a_{-n}=0}$，主部为$0$。
:::

为什么有用：判断可去，只看有没有界。[高阶导数与莫雷拉定理](lesson:math.complex-analysis.higher-derivatives#thm-morera)一节要$f$在$a$处连续，这里的条件更弱。

[全纯函数的幂级数展开](lesson:math.complex-analysis.power-series)一节第 4、5 题的$\frac z{\sin z}$、$\frac z{e^z-1}$，都补上$1$以后在原点全纯。用这里的话说，原点是它们的可去奇点。

边界情况：只沿:term[实轴]{id="math.complex-analysis.real-axis"}（real axis）有界不够，见下面的$e^{-1/z^2}$。

### 极点

::anchor{id="thm-pole-order"}
**定理**　设$a$是$f$的:term[孤立奇点]{id="math.complex-analysis.isolated-singularity"}，$m$是正整数。下面三条等价：（1）$a$是$f$的:term[$m$阶极点]{id="math.complex-analysis.pole"}；（2）在$a$附近$f(z)=\frac{g(z)}{(z-a)^m}$，$g$在以$a$为圆心的某个:term[开圆盘]{id="math.complex-analysis.open-disc"}（open disc）上:term[全纯]{id="math.complex-analysis.holomorphic-function"}，$g(a)\ne0$；（3）$f$在$a$的某个:term[去心圆盘]{id="math.complex-analysis.punctured-disc"}里不为$0$，$\frac1f$在$a$处补上值$0$以后，$a$是它的:term[$m$阶零点]{id="math.complex-analysis.order-of-zero"}（zero of order m）。

读法：$m$阶极点就是分母里有一个$(z-a)^m$没有约掉。把函数取倒数，极点变成零点，阶数不变。

:::proof
**证明**：（1）推出（2）：设:term[主部]{id="math.complex-analysis.principal-part"}的最低次项是$a_{-m}(z-a)^{-m}$。去心圆盘里，$(z-a)^mf(z)$的:term[洛朗级数]{id="math.complex-analysis.laurent-series"}是$\sum_{k\ge0}a_{k-m}(z-a)^k$，没有负次幂。所以它在$a$处补上$a_{-m}$以后，在$a$附近全纯。把它记作$g$，则${g(a)=a_{-m}\ne0}$。

（2）推出（1）：把$g$在$a$处的泰勒级数（Taylor series）除以$(z-a)^m$。展开是唯一的，所以得到的就是$f$的洛朗级数。它的最低次项是$g(a)(z-a)^{-m}$。

（2）推出（3）：$g(a)$不为$0$，由连续性，$g$在这一点附近都没有零点。所以$f$在小的去心圆盘里也没有零点，而$\frac1g$在这一点附近全纯。于是${\frac1f=(z-a)^m\cdot\frac1g}$，补上值$0$以后，这个式子在$a$处也成立。由[零点的阶](lesson:math.complex-analysis.identity-theorem#def-zero-order)的定义后面的说明，$a$是$\frac1f$的$m$阶零点。

（3）推出（2）：补上值以后，${\frac1f=(z-a)^mh(z)}$。这里$h$在$a$附近全纯，并且${h(a)\ne0}$。由连续性，$h$在这一点附近都不为$0$。取${g=\frac1h}$即可。
:::

为什么有用：对${f=\frac pq}$，比较分子、分母的零点就能分类。设分子、分母都在$a$附近全纯，不恒为$0$，并且${q(a)=0}$。把它们写成

$$
p=(z-a)^jp_1,\qquad q=(z-a)^kq_1,
$$

其中$p_1$、$q_1$在$a$处都不为零。要是${p(a)\ne0}$，就取${j=0}$。于是${f=(z-a)^{j-k}\frac{p_1}{q_1}}$，分两种情形：

- ${j\ge k}$时，$f$在$a$附近有界，这一点是:term[可去奇点]{id="math.complex-analysis.removable-singularity"}。
- ${j<k}$时，由（2），$a$是$k-j$阶极点（例 1）。

::anchor{id="thm-pole-modulus"}
**定理**　设$a$是$f$的孤立奇点。则$a$是极点，当且仅当$z\to a$时$|f(z)|\to+\infty$。

读法：极点附近，不管从哪个方向靠近，函数的:term[模]{id="math.complex-analysis.modulus"}都冲向无穷大。

:::proof
**证明**：设$a$是极点。由上一条的（2），${|f(z)|=\frac{|g(z)|}{|z-a|^m}}$。在$a$附近${|g(z)|\ge\frac{|g(a)|}2>0}$，所以${|f(z)|\to+\infty}$。

反过来，设${|f(z)|\to+\infty}$。在$a$的某个去心圆盘里${|f|>1}$。$\frac1f$在那里全纯，模小于$1$。由可去奇点定理，它补上一个值以后在$a$处也全纯。

补的值是极限${\lim_{z\to a}\frac1{f(z)}=0}$。补好的$\frac1f$不恒为零，所以$a$是它的零点，阶数记作$m$。由上一条定理，$a$是$f$的$m$阶极点。
:::

为什么有用：$\frac1z$在$0$处「补上什么值都不连续」，见[古尔萨定理](lesson:math.complex-analysis.goursat)一节。$\frac{\sin z}{z^2}$也是这样，它是$\frac1z$乘以一个趋于$1$的数。现在知道原因了：$0$是它们的一阶极点。

它也说明了[收敛半径](lesson:math.complex-analysis.power-series#thm-radius-nearest)（radius of convergence）为什么停在某些点上。上面的$\frac z{\sin z}$，在$k\pi$处是一阶极点，$k$是非零整数。离$0$最近的是$\pm\pi$，收敛半径就是$\pi$。$\frac z{e^z-1}$也一样，离$0$最近的极点是$\pm2\pi i$。

边界情况：

- 这条定理定不出阶数，$\frac1z$、$\frac1{z^2}$都满足。
- 只沿一条射线有${|f|\to+\infty}$不够，见下面的$e^{1/z}$。
- 别的两类奇点对收敛半径有没有影响，见第 8 题。

### 本性奇点

::anchor{id="thm-essential"}
**推论**　设$a$是$f$的:term[孤立奇点]{id="math.complex-analysis.isolated-singularity"}。则$a$是:term[本性奇点]{id="math.complex-analysis.essential-singularity"}，当且仅当$f$在$a$的每个:term[去心圆盘]{id="math.complex-analysis.punctured-disc"}里都无界，并且$z\to a$时$|f(z)|$不趋于$+\infty$。

:::proof
**证明**：三类奇点互不重叠，包括了全部孤立奇点。由可去奇点定理，「不是:term[可去奇点]{id="math.complex-analysis.removable-singularity"}」就是每个去心圆盘里都无界。由刚才的定理，「不是:term[极点]{id="math.complex-analysis.pole"}」就是$|f(z)|$不趋于$+\infty$。
:::

读法：本性奇点附近，函数在有些地方要多大有多大，可它又不是处处都大。

开头的问题可以回答了。看:term[主部]{id="math.complex-analysis.principal-part"}有几项，就知道靠近$a$时会怎样：

| 类型 | 主部 | ${z\to a}$时 | 开头的例子 |
| --- | --- | --- | --- |
| 可去奇点 | 没有 | 有界，趋于一个数 | $\frac{\sin z}z$ |
| 极点 | 有限项 | :term[模]{id="math.complex-analysis.modulus"}趋于$+\infty$ | $\frac1z$ |
| 本性奇点 | 无穷多项 | 无界，模又不趋于$+\infty$ | $e^{1/z}$ |

再看一个例子。$e^{-1/z^2}$的:term[洛朗级数]{id="math.complex-analysis.laurent-series"}是$\sum_{n\ge0}\frac{(-1)^n}{n!}z^{-2n}$，有无穷多个负次幂，所以$0$是本性奇点。沿:term[实轴]{id="math.complex-analysis.real-axis"}靠近$0$，它趋于$0$。沿:term[虚轴]{id="math.complex-analysis.imaginary-axis"}（imaginary axis）靠近，它却是${e^{1/y^2}\to+\infty}$，见[全纯函数的幂级数展开](lesson:math.complex-analysis.power-series#def-analytic)一节。

和实函数的间断点（point of discontinuity）比一比。可去奇点像可去间断点（removable discontinuity，见[连续与间断](lesson:math.calculus.continuity#def-removable)），都是补上一个值就好。

可实轴上的分类不能照搬。在实轴上，$0$是$e^{1/x}$的无穷间断点（infinite discontinuity），是$e^{-1/x^2}$的可去间断点。把$x$换成$z$，$0$却都是本性奇点。

::anchor{id="thm-casorati"}
**定理（卡索拉蒂-魏尔斯特拉斯定理，Casorati-Weierstrass theorem）**　设$a$是$f$的本性奇点。则对任何:term[复数]{id="math.complex-analysis.complex-number"}（complex number）$w_0$和任何$\varepsilon>0$，$a$的每个去心圆盘里都有$z$使$|f(z)-w_0|<\varepsilon$。

读法：随便指定一个数，在本性奇点附近，不管离它多近，$f$的值都能要多接近这个数就多接近。

:::proof
**证明**：假如定理对某个$w_0$、某个$\varepsilon$不成立。那么$a$有一个去心圆盘，里面处处${|f(z)-w_0|\ge\varepsilon}$。于是${g=\frac1{f-w_0}}$在那里:term[全纯]{id="math.complex-analysis.holomorphic-function"}，${|g|\le\frac1\varepsilon}$。这个技巧和[刘维尔定理与代数基本定理](lesson:math.complex-analysis.liouville)一节第 5 题（2）相同。

由可去奇点定理，$g$在$a$处补上一个值以后也全纯。去心圆盘里${f=w_0+\frac1g}$，分两种情形：

- ${g(a)\ne0}$。这时$\frac1g$在这一点附近有界，$f$也就有界。所以$a$是$f$的可去奇点。
- ${g(a)=0}$。$g$在去心圆盘里不为$0$，所以$a$是它的零点，阶数记作$m$。由极点的阶的定理，$a$是${f-w_0}$的$m$阶极点。加一个常数不改变主部，所以$a$也是$f$的$m$阶极点。

两种情形都和$a$是本性奇点矛盾。
:::

定理只说凑得近。能不能真的取到，见第 5 题。

## 几何图像

:::anim{component="function-plot"}
range: { x: [0.02, 3], y: [0, 6] }
functions:
  - expr: "exp(cos(al*pi/180)/x)"
    label: |
      $|e^{1/z}|$
  - expr: "1/x"
    label: |
      $\bigl|\frac1z\bigr|$
  - expr: "sqrt(sin(x*cos(al*pi/180))^2 + sinh(x*sin(al*pi/180))^2)/x"
    label: |
      $\bigl|\frac{\sin z}z\bigr|$
sliders:
  - name: al
    min: 0
    max: 180
    step: 5
    default: 0
    label: |
      射线的辐角$\alpha$（度）
:::

让$z$沿射线${z=te^{i\alpha}}$靠近原点，$\alpha$是射线的:term[辐角]{id="math.complex-analysis.argument"}（argument）。横轴是$t$（图上写作 x），三条线是三个函数的:term[模]{id="math.complex-analysis.modulus"}。拖动$\alpha$，看左端：

- 橙线是$\bigl|\frac1z\bigr|$，就是$\frac1t$，和方向无关，总往上冲。这是:term[一阶极点]{id="math.complex-analysis.pole"}。
- 绿线是$\bigl|\frac{\sin z}z\bigr|$，${t\to0}$时总趋于$1$。这是:term[可去奇点]{id="math.complex-analysis.removable-singularity"}。
- 蓝线是${|e^{1/z}|=e^{\cos\alpha/t}}$。$\alpha$小于$90^\circ$时，它往上冲，大于$90^\circ$时，它贴向横轴。正好$90^\circ$时，它是高为 1 的水平线。这是:term[本性奇点]{id="math.complex-analysis.essential-singularity"}。

$\alpha$取$0^\circ$时，蓝线是实函数$e^{1/x}$在右半边的值。取$180^\circ$时，蓝线是它在左半边的值，横轴是$|x|$。

## 例题

### 例 1　比较零点的阶

找出$\frac{\sin\pi z}{z^2(z-1)}$的:term[孤立奇点]{id="math.complex-analysis.isolated-singularity"}并分类。:term[可去奇点]{id="math.complex-analysis.removable-singularity"}处要补上什么值？

**为什么想到这么做**：分子、分母都是:term[整函数]{id="math.complex-analysis.entire-function"}（entire function），分母只在$0$、$1$处为$0$。照讲解里${f=\frac pq}$的办法，比较两者在这两点的:term[零点的阶]{id="math.complex-analysis.order-of-zero"}。

**推导**：先看分子。$\sin\pi z$的导数是$\pi\cos\pi z$，在整数处等于$\pm\pi$，不为零。所以$0$、$1$都是分子的单零点（simple zero）。

再看分母。它以$0$为二阶零点，以$1$为单零点。两边一比：

- 在$0$处，分母比分子高一阶，$0$是:term[一阶极点]{id="math.complex-analysis.pole"}。
- 在$1$处，两者同阶，$1$是可去奇点。

补的值是${z\to1}$时的极限。由${\sin\pi z=-\sin\pi(z-1)}$，

$$
\frac{\sin\pi z}{z^2(z-1)}=-\frac{\sin\pi(z-1)}{z-1}\cdot\frac1{z^2}\to-\pi.
$$

所以补上$-\pi$。这个函数看上去在两点都分母为$0$，真正补不上的只有$0$这一点。

## 常见误区

- 「补上什么值都不连续的点就是:term[极点]{id="math.complex-analysis.pole"}。」:term[本性奇点]{id="math.complex-analysis.essential-singularity"}也补不上。$e^{1/z}$在$0$附近无界，补上什么值都不连续。可它沿:term[负实轴]{id="math.complex-analysis.real-axis"}趋于$0$，所以$0$不是极点。
- 「沿实轴从两侧趋于$a$时都有${|f|\to+\infty}$，$a$就是极点。」极点要求不管怎样趋于$a$都这样。$e^{1/z^2}$在实轴上是$e^{1/x^2}$，两侧都趋于$+\infty$。可沿:term[虚轴]{id="math.complex-analysis.imaginary-axis"}，它是${e^{-1/y^2}\to0}$，所以$0$是它的本性奇点。
- 「分母为$0$的点都是极点。」还要看分子。$\frac z{\sin z}$的分子、分母在原点都为零，原点却是:term[可去奇点]{id="math.complex-analysis.removable-singularity"}。例 1 的$1$也是。
