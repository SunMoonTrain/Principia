---
id: math.complex-analysis.harmonic-functions
title: |
  调和函数
goal: |
  知道全纯函数的实部和虚部都是调和函数，并会求一个调和函数的共轭调和函数。
prerequisites: [math.complex-analysis.higher-derivatives, math.vector-calculus.vector-identities, math.complex-analysis.complex-logarithm]
minutes: 30
summary: |
  全纯函数的实部、虚部调和；圆盘上调和函数是全纯函数的实部。
status: reviewed
---

## 这一节要回答的问题

材料均匀、两面绝热、里面不产热的平板上，不再随时间变化的温度$u(x,y)$满足${u_{xx}+u_{yy}=0}$。随手写一个函数，多半不满足，比如$x^2y$就不行。下面三个却都满足：

$$
x^2-y^2,\qquad\sin x\cosh y,\qquad\ln\sqrt{x^2+y^2}.
$$

前两个恰好是$z^2$和$\sin z$的:term[实部]{id="math.complex-analysis.real-part"}（real part）。:term[全纯函数]{id="math.complex-analysis.holomorphic-function"}（holomorphic function）的实部都这样，还是碰巧？

第三个就是$\ln|z|$，在去掉原点的平面上处处有定义。在这整块地方，能不能也找到一个全纯函数，以它为实部？

## 讲解

### 全纯函数的实部和虚部

::anchor{id="def-harmonic-open-set"}
设$D$是:term[开集]{id="math.complex-analysis.open-set"}（open set），实函数$u(x,y)$在$D$上有连续的二阶偏导数（partial derivative），并且处处${\lap u=u_{xx}+u_{yy}=0}$，就说$u$在$D$上调和，是$D$上的调和函数（harmonic function）。

这就是[向量微分恒等式与拉普拉斯算子](lesson:math.vector-calculus.vector-identities#def-harmonic)一节说的调和函数，只是定义域可以是任何开集。

::anchor{id="thm-real-part-harmonic"}
**定理**　设${f=u+iv}$在开集$D$上:term[全纯]{id="math.complex-analysis.holomorphic-function"}。则$u$、$v$在$D$上有各阶连续的偏导数，并且${\lap u=0}$、${\lap v=0}$，即$u$、$v$都是调和函数。

读法：全纯函数的:term[实部]{id="math.complex-analysis.real-part"}和:term[虚部]{id="math.complex-analysis.imaginary-part"}（imaginary part），每一个都自动满足平板上稳定温度的方程。

:::proof
**证明**：由[导数自动连续](lesson:math.complex-analysis.higher-derivatives#thm-derivative-continuous)，$f'$、$f''$等各阶导数都在$D$上全纯，因而都连续。由:term[柯西-黎曼方程]{id="math.complex-analysis.cauchy-riemann-equations"}（Cauchy-Riemann equations），

$$
\begin{aligned}
u_x&=\Re f',&u_y&=-\Im f',\\
v_x&=\Im f',&v_y&=\Re f'.
\end{aligned}
$$

对$f'$再用一次，二阶偏导数就都是$\pm\Re f''$或$\pm\Im f''$。依此类推，各阶偏导数都是某一阶导数的实部或虚部，至多差一个负号。所以它们都连续。

再算$\lap u$。把${u_x=v_y}$对$x$求导。把${u_y=-v_x}$对$y$求导。两式相加，

$$
u_{xx}+u_{yy}=v_{yx}-v_{xy}=0 .
$$

最后一步用了施瓦茨定理（Schwarz's theorem）：二阶混合偏导数连续时，先对谁求导都一样。同样，

$$
v_{xx}+v_{yy}=-u_{yx}+u_{xy}=0 .
$$
:::

为什么有用：由此得到大量调和函数。$z^2$给出$x^2-y^2$和$2xy$。在去掉原点和:term[负实轴]{id="math.complex-analysis.real-axis"}（negative real axis）的平面上，$\Log z$给出$\ln|z|$和$\Arg z$。

边界情况：反过来，两个调和函数凑在一起，不一定是全纯函数。${u=x}$、${v=-y}$都调和，凑出来的却是$\bar z$，处处不全纯。

### 共轭调和函数

::anchor{id="def-harmonic-conjugate"}
设$u$是:term[开集]{id="math.complex-analysis.open-set"}$D$上的实值调和函数。如果实函数$v$使$u+iv$在$D$上:term[全纯]{id="math.complex-analysis.holomorphic-function"}，就说$v$是$u$在$D$上的:term[共轭调和函数]{id="math.complex-analysis.harmonic-conjugate"}（harmonic conjugate）。

读法：给$u$配一个:term[虚部]{id="math.complex-analysis.imaginary-part"}，配成全纯函数，配上去的那一个就是共轭调和函数。由上面的定理，它自己也调和。

为什么这样定义：找到了共轭调和函数，就找到了以$u$为:term[实部]{id="math.complex-analysis.real-part"}的全纯函数。调和函数的问题，就能交给全纯函数处理。

在:term[区域]{id="math.complex-analysis.domain"}（domain）上，共轭调和函数至多差一个常数。设$v_1$、$v_2$都是$u$的共轭调和函数。两个全纯函数相减，${i(v_1-v_2)}$也全纯。于是$v_1-v_2$全纯，又只取实数值，所以是常数（[柯西-黎曼方程与全纯函数](lesson:math.complex-analysis.holomorphic)第 5 题）。

边界情况：这个关系不:term[对称]{id="math.logic-sets.symmetric"}（symmetric）。$u+iv$全纯时，${-i(u+iv)=v-iu}$也全纯。所以$v$的共轭调和函数是$-u$，一般不是$u$。

### 圆盘里一定有共轭调和函数

::anchor{id="thm-conjugate-disc"}
**定理**　设$u$在:term[开圆盘]{id="math.complex-analysis.open-disc"}（open disc）$\Delta$上有连续的二阶偏导数，并且${\lap u=0}$。则有$\Delta$上的:term[全纯函数]{id="math.complex-analysis.holomorphic-function"}$f$使${\Re f=u}$，即$u$在$\Delta$上有:term[共轭调和函数]{id="math.complex-analysis.harmonic-conjugate"}。

读法：只要待在一个圆盘里，每个调和函数都是某个全纯函数的:term[实部]{id="math.complex-analysis.real-part"}。

:::proof
**证明**：要找的$f$如果存在，一定有${f'=u_x-iu_y}$。右边只用到$u$，所以先令${g=u_x-iu_y}$，再去求它的:term[原函数]{id="math.complex-analysis.antiderivative"}（antiderivative）。

先说明$g$全纯。它的实部${P=u_x}$、:term[虚部]{id="math.complex-analysis.imaginary-part"}${Q=-u_y}$都有连续的偏导数，所以都可微。由${\lap u=0}$和施瓦茨定理，

$$
\begin{aligned}
P_x-Q_y&=u_{xx}+u_{yy}=0,\\
P_y+Q_x&=u_{xy}-u_{yx}=0 .
\end{aligned}
$$

这正是:term[柯西-黎曼方程]{id="math.complex-analysis.cauchy-riemann-equations"}，所以$g$在$\Delta$上全纯。

由[圆盘里的原函数](lesson:math.complex-analysis.goursat#thm-disc-antiderivative)，$g$在$\Delta$上有原函数${F=U+iV}$。再由柯西-黎曼方程，${F'=U_x-iU_y}$。和$g$比较，得${U_x=u_x}$，${U_y=u_y}$。

所以$U-u$的梯度（gradient）处处为$0$。沿圆盘里的线段求导，可知它是常数，记作$c$。令${f=F-c}$，就有${\Re f=u}$。
:::

为什么有用：求共轭调和函数，可以照证明做。先算${g=u_x-iu_y}$，写成$z$的函数。再求原函数，取虚部（例 1）。

边界情况：圆盘不能换成任意的:term[开集]{id="math.complex-analysis.open-set"}。证明里最要紧的一步，是$g$在圆盘里一定有原函数，换了地方就不一定。$\ln|z|$在去掉原点的平面上调和，在那里却没有共轭调和函数（例 2）。

### 两族等值线正交

::anchor{id="thm-orthogonal"}
**定理**　设${f=u+iv}$在:term[开集]{id="math.complex-analysis.open-set"}$D$上:term[全纯]{id="math.complex-analysis.holomorphic-function"}，${z_0\in D}$，${f'(z_0)\ne0}$。则在$z_0$处，$u$、$v$的梯度都不为$0$并且互相垂直，所以经过$z_0$的等值线（level curve）${u=u(z_0)}$和${v=v(z_0)}$在$z_0$处正交。

读法：导数不为零的地方，:term[实部]{id="math.complex-analysis.real-part"}的等值线和:term[虚部]{id="math.complex-analysis.imaginary-part"}的等值线总是交成直角。

:::proof
**证明**：由:term[柯西-黎曼方程]{id="math.complex-analysis.cauchy-riemann-equations"}，${v_x=-u_y}$，${v_y=u_x}$，所以

$$
\nabla u\cdot\nabla v=u_xv_x+u_yv_y=-u_xu_y+u_yu_x=0 .
$$

又${f'=u_x-iu_y}$，所以两个梯度的长度都是$|f'(z_0)|$，不为$0$。等值线在一点的切线和那里的梯度垂直。两个梯度互相垂直，两条切线也就互相垂直。
:::

为什么有用：$u$、$v$的等值线织成一张网，导数不为零的地方都交成直角。设平板上的:term[稳恒温度]{id="math.pde.steady-state"}（steady-state temperature）$u$有:term[共轭调和函数]{id="math.complex-analysis.harmonic-conjugate"}$v$。这时$u$的等值线是等温线，$v$的等值线就是热流的路线（第 8 题）。

边界情况：${f'(z_0)=0}$时可能不正交，见下面的图。

## 几何图像

![正方形里两族曲线：蓝色的 x² − y² = 常数（双曲线，常数为 0 时是两条对角线），绿色的 2xy = 常数（双曲线，常数为 0 时是两条坐标轴）；圆点 0 在中心。](level-curves.svg)

蓝线是${u=x^2-y^2}$的等值线，绿线是${v=2xy}$的等值线。它们是$z^2$的:term[实部]{id="math.complex-analysis.real-part"}和:term[虚部]{id="math.complex-analysis.imaginary-part"}。原点以外，蓝线和绿线相交的地方都是直角。

原点处$z^2$的导数是$0$，定理管不到。${u=0}$的两条对角线和${v=0}$的两条坐标轴交成$45^\circ$的角，不再正交。

## 例题

### 例 1　求共轭调和函数

求${u=x^2-y^2+2x}$的:term[共轭调和函数]{id="math.complex-analysis.harmonic-conjugate"}。

**为什么想到这么做**：${\lap u=2-2=0}$，$u$在整个平面上调和。照圆盘上的证明，$u_x-iu_y$:term[全纯]{id="math.complex-analysis.holomorphic-function"}，求它的:term[原函数]{id="math.complex-analysis.antiderivative"}就行。

**推导**：${u_x=2x+2}$，${u_y=-2y}$，所以

$$
g=u_x-iu_y=2x+2+2iy=2z+2 .
$$

它的一个原函数是$z^2+2z$。展开，

$$
z^2+2z=(x^2-y^2+2x)+i(2xy+2y).
$$

:term[实部]{id="math.complex-analysis.real-part"}正是$u$，所以${v=2xy+2y}$。平面是:term[区域]{id="math.complex-analysis.domain"}，别的共轭调和函数和它只差一个实常数。

假如$u$是平板上的温度，$v$的等值线就是热流的路线。不用另外解方程，求一次原函数就有了。

### 例 2　$\ln|z|$没有共轭调和函数

证明$\ln|z|$在去掉原点的平面上调和，但在那里没有:term[共轭调和函数]{id="math.complex-analysis.harmonic-conjugate"}。再说明在去掉原点和:term[负实轴]{id="math.complex-analysis.real-axis"}的平面上，$\Arg z$是它的共轭调和函数。

**为什么想到这么做**：假如有共轭调和函数，对应的:term[全纯函数]{id="math.complex-analysis.holomorphic-function"}的导数是$u_x-iu_y$，可以直接算出来。再看它有没有:term[原函数]{id="math.complex-analysis.antiderivative"}。

**推导**：先验证调和。${u=\frac12\ln(x^2+y^2)}$，所以

$$
\begin{aligned}
&u_x=\frac x{x^2+y^2},\qquad u_y=\frac y{x^2+y^2},\\
&u_{xx}+u_{yy}=\frac{y^2-x^2}{(x^2+y^2)^2}+\frac{x^2-y^2}{(x^2+y^2)^2}=0 .
\end{aligned}
$$

再用反证法。假如有共轭调和函数$v$，${f=u+iv}$就全纯，并且

$$
f'=u_x-iu_y=\frac{x-iy}{x^2+y^2}=\frac1z .
$$

于是$f$是$\frac1z$在去掉原点的平面上的原函数。由[原函数的定理](lesson:math.complex-analysis.cauchy-theorem#thm-antiderivative-integral)，$\frac1z$沿单位圆周的积分该是$0$。可它是$2\pi i$，矛盾。

最后，在去掉原点和负实轴的平面上，${\Log z=\ln|z|+i\Arg z}$全纯。所以在那里$\Arg z$是共轭调和函数。

开头的问题都有了答案。$x^2-y^2$、$\sin x\cosh y$满足方程，不是碰巧，全纯函数的:term[实部]{id="math.complex-analysis.real-part"}都这样。

$\ln|z|$在去掉原点的整个平面上，却配不成全纯函数。剪开负实轴以后，$\Arg z$配得上。可它绕原点一圈要跳$2\pi$，接不起来。

麻烦出在原点那个洞上。不过地方有洞，也不一定就配不成，见第 6 题。

## 常见误区

- 「$u$、$v$都调和，$u+iv$就:term[全纯]{id="math.complex-analysis.holomorphic-function"}。」还要满足:term[柯西-黎曼方程]{id="math.complex-analysis.cauchy-riemann-equations"}。取${u=v=x}$，两个都调和。可${u_x=1}$，${v_y=0}$，对不上，所以$x+ix$不全纯。
- 「调和函数在它有定义的任何:term[开集]{id="math.complex-analysis.open-set"}上都有:term[共轭调和函数]{id="math.complex-analysis.harmonic-conjugate"}。」:term[开圆盘]{id="math.complex-analysis.open-disc"}上一定有。$\ln|z|$在去掉原点的平面上就没有（例 2）。
- 「$v$是$u$的共轭调和函数，反过来也一样。」不一样：$v$的共轭调和函数是$-u$，在:term[区域]{id="math.complex-analysis.domain"}上可以再差一个常数。比如$x+iy$全纯，$y+ix$却不全纯，$y-ix$才全纯。
