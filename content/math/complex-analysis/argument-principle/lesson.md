---
id: math.complex-analysis.argument-principle
title: |
  辐角原理
goal: |
  会用辐角原理数出闭曲线内零点和极点的个数，并把它读成像曲线绕原点的圈数。
prerequisites: [math.complex-analysis.residue-theorem]
minutes: 42
summary: |
  $\frac1{2\pi i}\oint_C\frac{f'}f\dd z$是$C$里零点数减极点数（按阶计），也是$f(C)$绕原点的圈数。
status: reviewed
---

## 这一节要回答的问题

$z^3+3z+1$有三个根。不把它们求出来，能不能知道有几个落在:term[虚轴]{id="math.complex-analysis.imaginary-axis"}（imaginary axis）右边？

有一个办法简单得出奇。取虚轴右边一个很大的半圆盘，让$z$沿它的边界逆时针走一圈，看${z^3+3z+1}$的值绕原点转了几圈。圈数就是右边的根数。

可是$z$一直在边界上走，从来没有进到里面。它怎么会知道里面有几个根？

## 讲解

### 对数导数

:term[留数定理]{id="math.complex-analysis.residue-theorem"}（residue theorem）把闭曲线上的积分，化成里面各点的:term[留数]{id="math.complex-analysis.residue"}（residue）之和。要是有一个函数，恰好在每个根处有留数，留数又等于根的重数，积分就把根数出来了。

多项式就有这样的函数。设${p(z)=c(z-z_1)\cdots(z-z_n)}$，${c\ne0}$，根可以有重复。由乘积的求导法则（product rule），在不是根的点上

$$
\frac{p'(z)}{p(z)}=\frac1{z-z_1}+\frac1{z-z_2}+\dots+\frac1{z-z_n}.
$$

设$C$是逆时针的分段光滑（piecewise smooth）简单闭曲线（simple closed curve），不经过这些根。由[变形积分路径](lesson:math.complex-analysis.cauchy-theorem#thm-deformation)后面的说明：

- $z_k$在$C$里面时，${\oint_C\frac{\dd z}{z-z_k}=2\pi i}$。
- $z_k$在$C$外面时，这个积分是$0$。

所以$\frac1{2\pi i}\oint_C\frac{p'}p\,\dd z$正是$C$里面的根数，重根按重数计。

::anchor{id="def-log-derivative"}
设$f$在:term[开集]{id="math.complex-analysis.open-set"}（open set）$D$上除去一些:term[孤立奇点]{id="math.complex-analysis.isolated-singularity"}（isolated singularity）外处处:term[全纯]{id="math.complex-analysis.holomorphic-function"}（holomorphic）。在$f$全纯、不为$0$的点$z$处，$\frac{f'(z)}{f(z)}$叫作$f$的:term[对数导数]{id="math.complex-analysis.logarithmic-derivative"}（logarithmic derivative）。

读法：导数除以函数值，量的是函数值相对于自己变得多快。

为什么这样定义：$f(z)$不在原点和:term[负实轴]{id="math.complex-analysis.real-axis"}（negative real axis）上时，可以取$\Log f(z)$。由[对数的导数](lesson:math.complex-analysis.complex-logarithm#thm-log-derivative)和复合函数的[求导法则](lesson:math.complex-analysis.complex-derivative#thm-derivative-rules)，${\bigl(\Log f(z)\bigr)'=\frac{f'(z)}{f(z)}}$，名字由此而来。

边界情况：$f$可以有:term[极点]{id="math.complex-analysis.pole"}（pole）以外的奇点。例如$e^{1/z}$以$0$为:term[本性奇点]{id="math.complex-analysis.essential-singularity"}（essential singularity），它的对数导数是$-\frac1{z^2}$。这个函数在原点有二阶极点，留数是$0$。

::anchor{id="thm-log-residue"}
**定理**　设$a$是$f$的:term[$m$阶零点]{id="math.complex-analysis.order-of-zero"}（zero of order m）或$m$阶极点。则$a$是$\frac{f'}f$的一阶极点（simple pole），留数分别是$m$和$-m$。

读法：看对数导数的留数，就知道零点、极点的阶。零点算正的，极点算负的。

:::proof
**证明**：由[零点的阶](lesson:math.complex-analysis.identity-theorem#def-zero-order)和[极点的阶的定理](lesson:math.complex-analysis.singularities#thm-pole-order)，在$a$附近${f(z)=(z-a)^kg(z)}$。零点时${k=m}$，极点时${k=-m}$。

这里$g$在以$a$为圆心的某个:term[开圆盘]{id="math.complex-analysis.open-disc"}（open disc）上全纯，${g(a)\ne0}$。由连续性，把圆盘取小，可以使$g$在上面都不为$0$。在去掉圆心的圆盘里，

$$
\frac{f'(z)}{f(z)}=\frac{k(z-a)^{k-1}g(z)+(z-a)^kg'(z)}{(z-a)^kg(z)}=\frac k{z-a}+\frac{g'(z)}{g(z)}.
$$

$g'$也全纯，见[导数自动连续](lesson:math.complex-analysis.higher-derivatives#thm-derivative-continuous)。所以$\frac{g'}g$在整个圆盘上全纯，等于自己的泰勒级数（Taylor series）。

由:term[洛朗级数]{id="math.complex-analysis.laurent-series"}（Laurent series）的唯一性，$\frac{f'}f$在$a$处的:term[主部]{id="math.complex-analysis.principal-part"}（principal part）是$\frac k{z-a}$。${k\ne0}$，所以$a$是一阶极点，留数是$k$。
:::

### 辐角原理

::anchor{id="thm-argument-principle"}
**定理（:term[辐角原理]{id="math.complex-analysis.argument-principle"}，argument principle）**　设$C$是逆时针的分段光滑简单闭曲线，$f$在一个包含$C$和它围成的部分的:term[开集]{id="math.complex-analysis.open-set"}上，除$C$里面的有限个:term[极点]{id="math.complex-analysis.pole"}外处处:term[全纯]{id="math.complex-analysis.holomorphic-function"}，在$C$上没有零点。则$f$在$C$里面只有有限个零点，并且${\frac1{2\pi i}\oint_C\frac{f'(z)}{f(z)}\,\dd z=N-P}$，其中$N$、$P$分别是$f$在$C$里面的零点个数和极点个数，都按阶计，即:term[$m$阶零点]{id="math.complex-analysis.order-of-zero"}、$m$阶极点都算$m$个。

读法：把:term[对数导数]{id="math.complex-analysis.logarithmic-derivative"}沿$C$积一圈，就知道里面的零点比极点多几个，都按阶计。

:::proof
**证明**：先证零点有限。假如有无穷多个，就有一列互不相同的零点收敛到一点$z^*$，它在$C$上或$C$里面。理由和[有界闭区域里只有有限个零点](lesson:math.complex-analysis.identity-theorem#thm-finite-zeros)的证明一样。

$z^*$不是极点，因为[极点附近${|f|\to+\infty}$](lesson:math.complex-analysis.singularities#thm-pole-modulus)。所以$f$在$z^*$附近全纯，由连续性${f(z^*)=0}$。$C$上没有零点，所以$z^*$在$C$里面，是一个不孤立的零点。

$C$围成的部分去掉极点，是:term[区域]{id="math.complex-analysis.domain"}（domain）。由:term[零点的孤立性]{id="math.complex-analysis.isolated-zeros"}（principle of isolated zeros），$f$在上面恒为$0$。由连续性，它在$C$上也是$0$，矛盾。

再算积分。$f$全纯、不为$0$的点组成开集。$C$里面的每个零点、极点，都有一个:term[去心圆盘]{id="math.complex-analysis.punctured-disc"}（punctured disc），$f$在里面全纯、不为$0$。所以把它们添上，仍是开集，并且$\frac{f'}f$在上面除这些点外处处全纯。

由:term[留数定理]{id="math.complex-analysis.residue-theorem"}，$\frac1{2\pi i}\oint_C\frac{f'}f\,\dd z$是这些点处的:term[留数]{id="math.complex-analysis.residue"}之和。每个零点的留数是它的阶，每个极点的留数是阶的相反数，见[对数导数的留数](lesson:math.complex-analysis.argument-principle#thm-log-residue)。加起来就是$N-P$。
:::

边界情况：$C$上有零点或极点时，定理不管。例如${f(z)=z-1}$，$C$是单位圆周。这时${\frac{f'}f=\frac1{z-1}}$在$C$上的点$1$处没有定义。

### 连续辐角与绕数

积分和「转了几圈」有什么关系？先看${f(z)=z^2}$。沿单位圆周走一圈，写成${z=e^{it}}$，其中${0\le t\le2\pi}$。

这时${z^2=e^{2it}}$绕原点转了两圈，它的:term[辐角]{id="math.complex-analysis.argument"}（argument）可以连续地取成$2t$，一共增加$4\pi$。:term[辐角原理]{id="math.complex-analysis.argument-principle"}给出的，正是它除以$2\pi$：

$$
\frac1{2\pi i}\oint_{|z|=1}\frac{2z}{z^2}\,\dd z=2=\frac{4\pi}{2\pi}.
$$

用:term[辐角主值]{id="math.complex-analysis.principal-argument"}（principal argument）不行。$\Arg z^2$在起点、终点都是$0$，相减看不出转过圈。

::anchor{id="def-continuous-arg"}
设实变量的:term[复值函数]{id="math.complex-analysis.complex-valued-function"}（complex-valued function）$w(t)$在$[\alpha,\beta]$上连续、处处不为$0$。如果连续实函数$\theta(t)$对每个$t$都是$w(t)$的一个辐角，即${w(t)=|w(t)|e^{i\theta(t)}}$，就说$\theta$是$w$的一个:term[连续辐角]{id="math.complex-analysis.continuous-argument"}（continuous argument）。

读法：$w(t)$在平面上走，$\theta(t)$跟着记它的方向，一刻也不许跳。

为什么这样定义：辐角只确定到$2\pi$的整数倍。要说转了多少，得挑出随$t$连续变化的一个。[复对数与幂函数](lesson:math.complex-analysis.complex-logarithm)一节第 7 题沿单位圆连续地取的辐角，就是${\theta(t)=t}$。

边界情况：连续辐角不止一个，$\theta+2\pi$也是。下面的定理说明，任意两个只能差这样的常数。

::anchor{id="thm-continuous-arg"}
**定理**　设$w(t)$在$[\alpha,\beta]$上连续、处处不为$0$，$[\alpha,\beta]$能分成有限段，在每一段上$w'$连续，令${L(t)=\int_\alpha^t\frac{w'(s)}{w(s)}\,\dd s}$。（1）设$\theta_0$是$w(\alpha)$的一个辐角，则${w(t)=w(\alpha)e^{L(t)}}$，${\theta_0+\Im L(t)}$是$w$的一个连续辐角。（2）$w$的两个连续辐角只差一个常数，所以连续辐角的增量$\theta(\beta)-\theta(\alpha)$总是$\Im L(\beta)$。（3）${w(\beta)=w(\alpha)}$时，$L(\beta)$是$2\pi i$的整数倍，这个增量是$2\pi$的整数倍。

读法：连续辐角取得出来。不管取哪一个，转过的角度都一样，能用积分算。走回原处时，转过的是整圈。

:::proof
**证明**：（1）令${h=we^{-L}}$。在每一段上，对:term[实部]{id="math.complex-analysis.real-part"}（real part）、:term[虚部]{id="math.complex-analysis.imaginary-part"}（imaginary part）分别用微积分基本定理（fundamental theorem of calculus），${L'=\frac{w'}w}$。再由沿曲线的[求导法则](lesson:math.complex-analysis.complex-derivative#thm-derivative-rules)，

$$
h'=w'e^{-L}-wL'e^{-L}=0 .
$$

由中值定理（mean value theorem）的[推论](lesson:math.calculus.mean-value-theorem#thm-zero-derivative)，$h$的实部、虚部在每一段上都是常数。$h$连续，把各段接起来，${h(t)=h(\alpha)=w(\alpha)}$，即${w(t)=w(\alpha)e^{L(t)}}$。

写${w(\alpha)=|w(\alpha)|e^{i\theta_0}}$。取:term[模]{id="math.complex-analysis.modulus"}（modulus），得${|w(t)|=|w(\alpha)|e^{\Re L(t)}}$。所以

$$
w(t)=|w(t)|\,e^{i(\theta_0+\Im L(t))}.
$$

$\theta_0+\Im L(t)$又是连续的，所以它是一个连续辐角。

（2）两个连续辐角之差除以$2\pi$，是只取整数的连续函数。由介值定理（intermediate value theorem），它是常数。所以每个连续辐角的增量都和（1）里的一样。${L(\alpha)=0}$，增量就是$\Im L(\beta)$。

（3）由（1），${e^{L(\beta)}=\frac{w(\beta)}{w(\alpha)}=1}$。由[指数法则](lesson:math.complex-analysis.complex-exponential#thm-exp-addition)，$L(\beta)$是$2\pi i$的整数倍。
:::

::anchor{id="def-winding-number"}
设$C$是闭曲线$z(t)$（${\alpha\le t\le\beta}$），$[\alpha,\beta]$能分成有限段，在每一段上$z'$连续，点$a$不在$C$上。由上面的定理，$z(t)-a$的连续辐角走完一圈的增量是$2\pi$的整数倍，这个整数叫作$C$绕$a$的:term[绕数]{id="math.complex-analysis.winding-number"}（winding number），记作$\operatorname{Ind}_C(a)$。

读法：站在$a$处，眼睛一直跟着$z(t)$。它走完一圈，你的身子净转了几整圈，绕数就是几。逆时针算正，顺时针算负。

在定理里取${w(t)=z(t)-a}$。由（2）（3），积分$\int_\alpha^\beta\frac{z'(t)}{z(t)-a}\,\dd t$的实部是$0$，虚部是$2\pi\operatorname{Ind}_C(a)$。所以$C$分段光滑时

$$
\operatorname{Ind}_C(a)=\frac1{2\pi i}\oint_C\frac{\dd z}{z-a}.
$$

为什么这样定义：它以前见过。[保守场与路径无关](lesson:math.vector-calculus.conservative-fields)一节第 8 题的「极角总共增加了多少」，除以$2\pi$就是绕数。

边界情况：

- $a$在$C$上时没有定义。这时$z(t)-a$会取到$0$，没有辐角。
- $C$自己相交时，绕数可以是别的整数。例如[留数定理](lesson:math.complex-analysis.residue-theorem)一节第 8 题的「8」字形曲线。

::anchor{id="thm-argument-winding"}
**定理**　设$C$、$f$满足辐角原理的条件，$C$是$z(t)$（${\alpha\le t\le\beta}$）。则像曲线（image curve）$f(C)$：${w(t)=f(z(t))}$不经过原点，并且${\operatorname{Ind}_{f(C)}(0)=N-P}$，即沿$C$走一圈，$f(z)$的连续辐角增加$2\pi(N-P)$。

读法：$z$沿$C$走一圈，$f(z)$绕原点转的圈数，就是里面的零点比:term[极点]{id="math.complex-analysis.pole"}多出来的个数，都按阶计。

:::proof
**证明**：$C$上$f$:term[全纯]{id="math.complex-analysis.holomorphic-function"}、不为$0$，所以像曲线不经过原点。由沿曲线的求导法则，在$C$的每一段上${w'(t)=f'(z(t))z'(t)}$，它连续。所以

$$
\int_\alpha^\beta\frac{w'(t)}{w(t)}\,\dd t=\int_\alpha^\beta\frac{f'(z(t))}{f(z(t))}z'(t)\,\dd t=\oint_C\frac{f'(z)}{f(z)}\,\dd z=2\pi i(N-P).
$$

再由连续辐角的定理，增量是右边的虚部$2\pi(N-P)$。
:::

这就回答了开头的问题。$z$只在边界上走，可$f$在边界和里面是同一个全纯函数，:term[留数定理]{id="math.complex-analysis.residue-theorem"}把两边连在一起。$f$没有极点时，里面有几个根，边界上就要转几圈。

「辐角原理」的名字也由此而来。形式上写，${\frac{f'}f\,\dd z=\dd\ln|f|+i\,\dd\arg f}$。走一圈，$\ln|f|$回到原值，只剩辐角的增量。

「按阶计」和[刘维尔定理与代数基本定理](lesson:math.complex-analysis.liouville)一节的「重根按重数计」是一致的。

## 几何图像

![左边是蓝色的单位圆 C，带逆时针方向的箭头，里面有两个圆点，标着 0 和 1/2；中间一个箭头标着 f。右边是蓝色的像曲线 f(C)，绕原点两圈，在原点左边自己相交一次；一条绿色射线从原点沿正实轴向右，像曲线在 1/2 和 3/2 两处穿过它，穿过处的蓝色箭头都朝上，即逆时针。](winding.svg)

左边是逆时针的单位圆$C$，里面的两个圆点是${f(z)=z\bigl(z-\frac12\bigr)}$的两个零点。右边是像曲线$f(C)$，即${w=e^{it}\bigl(e^{it}-\frac12\bigr)}$。

像曲线绕原点两圈，对上${N=2}$。圈数可以这样数：从原点沿:term[正实轴]{id="math.complex-analysis.real-axis"}画一条射线，图上是绿色的。像曲线逆时针穿过它两次，一次也没有反着穿，所以是两圈。

:::anim{component="function-plot"}
range: { x: [0, 6.3], y: [-3.5, 13] }
functions:
  - expr: "atan2(sin(2x) - c*sin(x), cos(2x) - c*cos(x)) + 0*sqrt(3.08 - abs(atan2(sin(2x) - c*sin(x), cos(2x) - c*cos(x)))) + 0*sqrt(2*pi - x)"
    label: |
      $\Arg w(t)$
  - expr: "1.5x + atan2((1 + c)*sin(x/2), (1 - c)*cos(x/2)) + 0*sqrt(2*pi - x)"
    label: |
      $\theta(t)$
sliders:
  - name: c
    min: 0.1
    max: 1.9
    step: 0.2
    default: 0.5
    label: |
      第二个零点$c$
:::

横轴是$t$（图上写作 x）。${w(t)=e^{it}(e^{it}-c)}$是${f(z)=z(z-c)}$在单位圆周上的值。

- 蓝线是:term[辐角主值]{id="math.complex-analysis.principal-argument"}$\Arg w(t)$。$w$每穿过一次负实轴，它就跳$2\pi$。
- 橙线是:term[连续辐角]{id="math.complex-analysis.continuous-argument"}$\theta(t)$，一直连着。

${c<1}$时，两个零点都在单位圆里，橙线升高$4\pi$。拖动$c$越过$1$，这个零点跑到圆外，橙线就只升高$2\pi$。

## 例题

### 例 1　右半平面里的根

${p(z)=z^3+3z+1}$有几个根落在右半平面（right half-plane）${\Re z>0}$里？

**为什么想到这么做**：根不好解，就沿右半圆盘${|z|<\rho}$、${\Re z>0}$的边界，跟踪$p(z)$的:term[辐角]{id="math.complex-analysis.argument"}。:term[虚轴]{id="math.complex-analysis.imaginary-axis"}上，$p(z)$的:term[实部]{id="math.complex-analysis.real-part"}恒为$1$。$\rho$很大时，半圆周上$p(z)$和$z^3$差不多。两段都好估计。

**推导**：$C$逆时针走，由两段组成：

- 半圆周${z=\rho e^{it}}$，其中${-\frac\pi2\le t\le\frac\pi2}$。
- 虚轴上从$i\rho$到$-i\rho$的线段。

$\rho$足够大时，右半平面里的根都在$C$里面。

先看虚轴这一段。${p(iy)=1+i(3y-y^3)}$，实部恒为$1$。所以上面没有根，$\Arg p(iy)$就是:term[连续辐角]{id="math.complex-analysis.continuous-argument"}。

从上往下走完这一段，它从$\arctan(3\rho-\rho^3)$变到$\arctan(\rho^3-3\rho)$。$\rho$越来越大时，前者趋于$-\frac\pi2$，后者趋于$\frac\pi2$。所以增量趋于$\pi$。

再看半圆周。提出$z^3$，${p(z)=z^3g(z)}$，${g(z)=1+\frac3{z^2}+\frac1{z^3}}$。由:term[三角不等式]{id="math.complex-analysis.triangle-inequality"}（triangle inequality），

$$
|g(z)-1|\le\frac3{\rho^2}+\frac1{\rho^3}.
$$

$z^3$的连续辐角是$3t$，增加$3\pi$。$g$的值整段都靠近$1$，所以$\Arg g$的增量趋于零。两者相加，$p$在这一段的增量趋于$3\pi$。

所以$p(z)$沿$C$走一圈，连续辐角的增量趋于$4\pi$。它又总是$2\pi$的整数倍，所以$\rho$足够大时只能正好是$4\pi$。$p(z)$绕原点两圈。

由:term[辐角原理]{id="math.complex-analysis.argument-principle"}，右半平面里有$2$个根。一个根也没有求出来，却知道了它们在哪一边。两个在虚轴右边，剩下的一个在左边。

## 常见误区

- 「$\frac1{2\pi i}\oint_C\frac{f'}f\,\dd z$数的是$C$里面有几个不同的零点。」零点要按阶计。${f(z)=z^2}$沿单位圆周，这个积分是$2$，零点却只有$0$一个。
- 「:term[辐角]{id="math.complex-analysis.argument"}增加了多少，用$\Arg$首尾相减就行。」沿闭曲线走一圈，$\Arg$首尾相同，相减总是$0$。毛病在于$\Arg$会在:term[负实轴]{id="math.complex-analysis.real-axis"}上跳$2\pi$。要用:term[连续辐角]{id="math.complex-analysis.continuous-argument"}，见几何图像里的蓝线和橙线。
- 「$C$没有围着原点，$f(C)$就不会绕原点。」要看$C$里面$f$的零点、:term[极点]{id="math.complex-analysis.pole"}各有几个，不是看原点在不在$C$里面。取${f(z)=z-3}$，$C$是圆周${|z-3|=1}$。原点在$C$外面，$f(C)$却是单位圆周，绕原点一圈。
