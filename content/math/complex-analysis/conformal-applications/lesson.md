---
id: math.complex-analysis.conformal-applications
title: |
  用共形映射解平面调和问题
goal: |
  会用共形映射把平面上的稳恒温度、静电势问题变到简单区域上求解。
prerequisites: [math.complex-analysis.mobius, math.complex-analysis.maximum-modulus]
minutes: 29
summary: |
  调和函数复合共形映射仍调和：把区域映成上半平面，用$\Arg$写出解。
status: reviewed
---

## 这一节要回答的问题

一块圆形薄金属板，上半边缘一直保持$100^\circ$，下半边缘一直保持$0^\circ$。设热只在板里流动，时间久了，板里的温度不再变化。圆心的温度是边缘的平均值，$50^\circ$。

板上还有哪些点也正好是$50^\circ$？比它热的地方，温度相同的点连成什么样的线？直接在圆盘里找这样的函数，很难下手。能不能先把圆盘变成简单的形状，解完再变回来？

## 讲解

### 调和函数在共形映射下仍调和

平板上不再随时间变化的温度是调和函数（harmonic function）。电磁学里，没有:term[电荷]{id="physics.electromagnetism.electric-charge"}（electric charge）的地方，:term[电势]{id="physics.electromagnetism.electric-potential"}（electric potential）也是。要换形状，先得保证换了以后仍是调和函数。

::anchor{id="thm-harmonic-composition"}
**定理**　设$\varphi$在:term[开集]{id="math.complex-analysis.open-set"}（open set）$D$上:term[全纯]{id="math.complex-analysis.holomorphic-function"}（holomorphic），把$D$映进开集$G$，$U$在$G$上调和。则$u=U\circ\varphi$在$D$上调和。

读法：先用全纯函数把点搬过去，再取调和函数在那里的值，得到的还是调和函数。

:::proof
**证明**：任取${z_0\in D}$。取一个含在$G$里的:term[开圆盘]{id="math.complex-analysis.open-disc"}（open disc）$\Delta$，圆心是$\varphi(z_0)$。由[圆盘里一定有共轭调和函数](lesson:math.complex-analysis.harmonic-functions#thm-conjugate-disc)，$\Delta$上有全纯函数$F$，使${U=\Re F}$。

$\varphi$连续，所以$z_0$附近有一个小圆盘被它映进$\Delta$。在这个小圆盘里${u=\Re(F\circ\varphi)}$，而${F\circ\varphi}$全纯。由[全纯函数的实部和虚部](lesson:math.complex-analysis.harmonic-functions#thm-real-part-harmonic)，$u$在$z_0$附近调和。
:::

为什么有用：复杂的:term[区域]{id="math.complex-analysis.domain"}（domain）$D$上的问题，可以分三步解。

1. 找一个一一的:term[共形映射]{id="math.complex-analysis.conformal-map"}（conformal map）$\varphi$，把$D$映成简单的区域$G$。
2. 边界上的值跟着搬到$G$的边界上，在$G$里写出解$U$。
3. 变回来，${u=U\circ\varphi}$就是$D$上的解。

[共形映射](lesson:math.complex-analysis.conformal-maps#def-conformal)的定义不要求一一，上面的定理也不要求。这里另外要求一一，是因为$D$里的两点要是映成同一点，${u=U\circ\varphi}$在这两点的值就一定相同。要找的解在这两点温度不同时，就写不成这个样子。

最常用的简单区域是上半平面：

- 圆盘可以用:term[分式线性变换]{id="math.complex-analysis.mobius-transformation"}（Möbius transformation）映过去（例 2）。
- 张角是$\frac\pi n$的角形区域可以用$z^n$映过去，$n$是正整数。[共形映射](lesson:math.complex-analysis.conformal-maps#thm-sector-strip)一节的定理说的是半径为$R$的扇形，让$R$取遍一切正数，就得到整个角形区域。
- 带形怎样映过去，见第 2 题。

边界情况：定理要求$\varphi$全纯。只要求它光滑、一一，够不够？见第 7 题。

### 上半平面上的台阶

::anchor{id="thm-half-plane-step"}
**定理**　设$x_0$是实数，$s(z)=\frac1\pi\Arg(z-x_0)$。则$s$在上半平面上调和，$0<s<1$；$z$在上半平面里趋于:term[实轴]{id="math.complex-analysis.real-axis"}（real axis）上的点$x$时，$x>x_0$则$s(z)\to0$，$x<x_0$则$s(z)\to1$。

读法：$s$像一级台阶。实轴上，$x_0$左边是$1$，右边是$0$。上半平面里，从一边转到另一边，值跟着角度均匀地变。

:::proof
**证明**：$z$在上半平面时，${w=z-x_0}$也在上半平面，不在负实轴上。$\Log w$在那里:term[全纯]{id="math.complex-analysis.holomorphic-function"}，所以它的:term[虚部]{id="math.complex-analysis.imaginary-part"}（imaginary part）$\Arg w$调和。上半平面里${0<\Arg w<\pi}$，所以${0<s<1}$。

再看边界。由[复对数与幂函数](lesson:math.complex-analysis.complex-logarithm#thm-arg-continuous)一节，

$$
\Arg w=2\arctan\frac{\Im w}{|w|+\Re w} .
$$

$w$趋于正实轴上的点时，分子趋于$0$，分母趋于正数，所以${\Arg w\to0}$。

$w$趋于负实轴上的点时，分子、分母都趋于$0$。用${(\Im w)^2=|w|^2-(\Re w)^2}$把分式改写成$\frac{|w|-\Re w}{\Im w}$。这时分子趋于正数，分母从正的一侧趋于$0$，分式趋于$+\infty$，所以${\Arg w\to\pi}$。
:::

为什么有用：设实轴上$x_0$左边的温度是$T_1$，右边的是$T_2$。那么

$$
T_2+(T_1-T_2)s(z)
$$

就是一个有界的解，它的等温线是从$x_0$出发的射线。边界值分成几段常数时，把几个这样的台阶加起来（例 1）。

边界情况：在$x_0$这一点，边界温度有跳跃，$s$没有极限。沿不同的射线趋于$x_0$，得到的是$0$和$1$之间不同的值。

### 解的唯一性

::anchor{id="thm-uniqueness"}
**定理**　设$D$是有界的:term[区域]{id="math.complex-analysis.domain"}，$u_1$、$u_2$在$D$连同边界上连续、在$D$里调和，在边界上相等。则$u_1=u_2$。

读法：边界上的温度定了，里面的温度就只有一种可能。

:::proof
**证明**：${w=u_1-u_2}$在$D$里调和，在边界上为$0$。$D$连同边界是有界闭区域（bounded closed region），$w$在上面连续。由最值定理（extreme value theorem），$w$取到最大值和最小值。

假如最大值在$D$里取到，由[调和函数的最大值原理](lesson:math.complex-analysis.maximum-modulus#thm-min-harmonic)，$w$在$D$里是常数。由连续性，边界上也取这个值。所以最大值总能在边界上取到，等于$0$。

最小值同理。于是$w$处处为$0$。
:::

为什么有用：不管用什么办法，只要找到一个解，它就是唯一的那个。

边界情况，下面两种情形定理都管不到，要另外要求解有界：

- 区域无界。上半平面里，${u=0}$和${u=y}$都调和，在:term[实轴]{id="math.complex-analysis.real-axis"}上都为$0$。可以证明，再要求解有界，上半平面上的解就唯一了，这里不证。
- 边界值有跳跃。解在跳跃的点不连续，开头的圆板就是这样。可以证明，边界值只在有限个点跳跃时，有界的解唯一，这里不证。

跳跃时为什么也要有界？单位圆盘里，$\frac{1+z}{1-z}$的:term[实部]{id="math.complex-analysis.real-part"}（real part）是$\frac{1-|z|^2}{|1-z|^2}$，它调和。它在圆周上除$1$以外都是零，在圆盘里却处处为正，靠近$1$时无界。给一个解加上它，边界值不变，里面全变了。

所以下面的例题和题目，求的都是有界的解。用有限个台阶拼出来的解都有界。

## 几何图像

![两栏图。左边 z 平面：单位圆盘，上半圆周是橙色、标着 u = 100，下半圆周是蓝色、标着 u = 0；五条绿色圆弧都从圆点 −1 连到圆点 1，中间那条是直径，圆心旁标着 u = 50。右边 w 平面：上半平面，负实轴是橙色、标着 u = 100，正实轴是蓝色、标着 u = 0；五条绿色射线从原点出发。中间的箭头上写着 w = i(1 + z)/(1 − z)。](disc-isotherms.svg)

左边是开头的圆板，上半圆周（橙）温度$100$，下半圆周（蓝）温度$0$。右边是它在${w=i\frac{1+z}{1-z}}$下的像（image），:term[负实轴]{id="math.complex-analysis.real-axis"}上$100$，正实轴上$0$。

右边的等温线是从原点出发的射线。图上画了五条，相邻两条的夹角是$30^\circ$，温度差约$17^\circ$。竖直的那条，温度是$50^\circ$。

变回左边，$-1$对应原点，$1$对应无穷远处。:term[分式线性变换]{id="math.complex-analysis.mobius-transformation"}把直线映成圆或直线，所以射线都变成从$-1$到$1$的圆弧，只有竖直的那条变成直径。开头的问题有了答案：$50^\circ$的点正好是中间那条直径，更热的等温线是它上方的圆弧。

## 例题

### 例 1　中间一段是冷的

一块很大的平板占据上半平面。:term[实轴]{id="math.complex-analysis.real-axis"}是它的边缘，${|x|<1}$的一段保持$0^\circ$，两边其余的部分保持$100^\circ$。求板里有界的温度分布，并求${z=i}$处的温度。

**为什么想到这么做**：边界值分三段常数，用两个台阶相加。

**推导**：记${s_a(z)=\frac1\pi\Arg(z-a)}$。趋于实轴上的点时，两个台阶的极限是：

| 实轴上的位置 | $100s_{-1}$ | $100(1-s_1)$ | 相加 |
| --- | --- | --- | --- |
| ${x<-1}$ | $100$ | $0$ | $100$ |
| ${-1<x<1}$ | $0$ | $0$ | $0$ |
| ${x>1}$ | $0$ | $100$ | $100$ |

相加正好是给定的温度，所以

$$
u=100-\frac{100}\pi\bigl(\Arg(z-1)-\Arg(z+1)\bigr) .
$$

代入${z=i}$。两个:term[辐角]{id="math.complex-analysis.argument"}（argument）分别是$\frac{3\pi}4$、$\frac\pi4$，差$\frac\pi2$。所以${u(i)=50}$。

括号里的差，正是线段$[-1,1]$在$z$处张开的角。离冷的那一段很远时，这个角接近$0$，温度就接近$100^\circ$。在$i$处它是直角，温度正好降了一半。

### 例 2　上半圆周热、下半圆周冷

单位圆周上，上半圆周温度为$100$，下半圆周温度为$0$。求圆盘里有界的温度分布和圆心的温度。

**为什么想到这么做**：${w=i\frac{1+z}{1-z}}$把单位圆盘一一地映成上半平面。它是[分式线性变换](lesson:math.complex-analysis.mobius)一节例 1 那个变换的:term[逆映射]{id="math.logic-sets.inverse-map"}（inverse map）。只要再看圆周映到哪里。

**推导**：${z=e^{it}}$时，分子、分母同乘$e^{-it/2}$，

$$
i\,\frac{1+e^{it}}{1-e^{it}}=i\,\frac{e^{-it/2}+e^{it/2}}{e^{-it/2}-e^{it/2}}=-\cot\frac t2 .
$$

上半圆周是${0<t<\pi}$，映成:term[负实轴]{id="math.complex-analysis.real-axis"}。下半圆周是${\pi<t<2\pi}$，映成正实轴。

上半平面里，负实轴上为$100$、正实轴上为$0$的有界解是$\frac{100}\pi\Arg w$。变回圆盘，

$$
u(z)=\frac{100}\pi\Arg\Bigl(i\,\frac{1+z}{1-z}\Bigr) .
$$

圆心${z=0}$映成$i$，所以${u(0)=50}$。这正是边界温度的平均值，和:term[平均值性质]{id="math.complex-analysis.mean-value-property"}（mean value property）说的一致。

## 常见误区

- 「等温线在上半平面里是直的，变回原:term[区域]{id="math.complex-analysis.domain"}以后也是直的。」一般不是。例 2 的等温线是经过$\pm1$的圆弧，只有中间那条是直径。
- 「$\frac1\pi\Arg z$在原点的值是$\frac12$。」原点是两段边界的交点，那里没有定义，也没有极限。沿:term[辐角]{id="math.complex-analysis.argument"}为$\theta$的射线趋于原点，极限是$\frac\theta\pi$。
- 「映射把图形拉大了，温度也要跟着乘一个倍数。」不用。${u(z)=U(\varphi(z))}$说的是，对应的两点温度相等。变的是等温线的疏密，也就是温度的梯度（gradient）。
