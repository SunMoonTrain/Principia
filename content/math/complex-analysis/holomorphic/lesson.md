---
id: math.complex-analysis.holomorphic
title: |
  柯西-黎曼方程与全纯函数
goal: |
  会用柯西-黎曼方程判断函数是否复可导（全纯）。
prerequisites: [math.complex-analysis.complex-derivative]
minutes: 24
summary: |
  复可导⇔$u$、$v$可微且$u_x=v_y$、$u_y=-v_x$；这时$f'=u_x+iv_x$。
status: reviewed
---

## 这一节要回答的问题

实函数$x^2$、$y^2$再光滑不过。把它们拼成${f(z)=x^2+iy^2}$，这个函数在哪些点:term[复可导]{id="math.complex-analysis.complex-derivative"}（complex differentiable）？处处都行，处处不行，还是只在一部分点上？

按定义判断，要让差商（difference quotient）里的$h$从各个方向趋于$0$，很麻烦。能不能只求这两个实函数的偏导数（partial derivative），就判断出来？用同样的办法，能不能求出$e^z$、$\sin z$的导数？

## 讲解

### 柯西-黎曼方程

::anchor{id="thm-cauchy-riemann"}
**定理（:term[柯西-黎曼方程]{id="math.complex-analysis.cauchy-riemann-equations"}，Cauchy-Riemann equations）**　设$f=u+iv$在$z_0=x_0+iy_0$附近有定义。$f$在$z_0$处:term[复可导]{id="math.complex-analysis.complex-derivative"}，当且仅当$u$、$v$在$(x_0,y_0)$处可微（differentiable），并且满足$u_x=v_y$，$u_y=-v_x$。这时$f'(z_0)=u_x+iv_x=v_y-iu_y$。这里的偏导数都在$(x_0,y_0)$处取值。

读法：$u$、$v$各自可微还不够，两者还要配得上。四个偏导数两两配对，一对相等，另一对差一个负号。配上了，导数就由$u_x$和$v_x$拼成。

:::proof
**证明**：记${h=h_1+ih_2}$。先设$f'(z_0)$存在，记作$p+iq$。由[复导数的几何意义](lesson:math.complex-analysis.complex-derivative#thm-local-linear)，

$$
f(z_0+h)-f(z_0)=(p+iq)(h_1+ih_2)+\varepsilon(h)h,
$$

其中${h\to0}$时${\varepsilon(h)\to0}$。取:term[实部]{id="math.complex-analysis.real-part"}（real part）、:term[虚部]{id="math.complex-analysis.imaginary-part"}（imaginary part），

$$
\begin{aligned}
u(x_0+h_1,y_0+h_2)-u(x_0,y_0)&=ph_1-qh_2+\Re\bigl(\varepsilon(h)h\bigr),\\
v(x_0+h_1,y_0+h_2)-v(x_0,y_0)&=qh_1+ph_2+\Im\bigl(\varepsilon(h)h\bigr).
\end{aligned}
$$

两个余项（remainder）的绝对值都不超过$|\varepsilon(h)||h|$，除以$|h|$后趋于$0$。所以$u$、$v$可微，偏导数就是两个式子里的系数：

$$
u_x=p,\qquad u_y=-q,\qquad v_x=q,\qquad v_y=p.
$$

这正是柯西-黎曼方程，并且${f'(z_0)=p+iq=u_x+iv_x}$。

反过来，设$u$、$v$可微并且满足方程。记${p=u_x=v_y}$，${q=v_x=-u_y}$。上面的两个式子仍成立，只是余项改记作$r_1$、$r_2$。由可微，它们除以$|h|$后都趋于$0$。

把$v$的式子乘$i$，加到$u$的式子上：

$$
f(z_0+h)-f(z_0)=(p+iq)h+r_1+ir_2.
$$

除以$h$，差商等于$p+iq+\frac{r_1+ir_2}h$，趋于$p+iq$。
:::

为什么是这两个方程：可微时，$(u,v)$在这一点附近有线性近似

$$
(h_1,h_2)\mapsto(u_xh_1+u_yh_2,\ v_xh_1+v_yh_2).
$$

柯西-黎曼方程要的，正是它恰好等于乘以一个:term[复数]{id="math.complex-analysis.complex-number"}（complex number），这个复数就是$u_x+iv_x$。

用起来常常更省事。只要四个偏导数在$z_0$附近存在、在$z_0$处连续，就保证可微，见[可微的充分条件](lesson:math.vector-calculus.differentiability#thm-continuous-partials)。这时只剩下验两个方程。

边界情况：只满足方程而不可微，不行。取${u=\sqrt{|xy|}}$，${v=0}$。它们在两条坐标轴上都是$0$，所以在原点的四个偏导数都是$0$，方程成立。再看原点处的差商：

- 沿:term[实轴]{id="math.complex-analysis.real-axis"}（real axis），差商总是$0$。
- 取${h=t(1+i)}$，${t>0}$，差商是${\frac t{t(1+i)}=\frac1{1+i}}$。

两个方向对不上，$f$在原点不复可导。

### 全纯函数

::anchor{id="def-holomorphic"}
设$D$是:term[开集]{id="math.complex-analysis.open-set"}（open set）。如果$f$在$D$的每一点都:term[复可导]{id="math.complex-analysis.complex-derivative"}，就说$f$在$D$上全纯（holomorphic），这样的$f$叫作$D$上的:term[全纯函数]{id="math.complex-analysis.holomorphic-function"}（holomorphic function）。在整个:term[复平面]{id="math.complex-analysis.complex-plane"}（complex plane）上全纯的函数叫作:term[整函数]{id="math.complex-analysis.entire-function"}（entire function）。$f$在一点$z_0$处全纯，指它在以$z_0$为圆心的某个:term[开圆盘]{id="math.complex-analysis.open-disc"}（open disc）里全纯。

读法：全纯说的是一整块地方，不是一个点。就算说「在一点全纯」，也要这点周围一整个圆盘里处处复可导。

为什么这样定义：在一整块开集上处处复可导，会带来一连串强得惊人的结论。以后会证明：

- 全纯函数可以无穷次求导。
- 在每一点附近，它都能展开成幂级数（power series）。
- 在一条不自交的闭曲线和它围成的部分上全纯时，沿这条曲线的积分是$0$。

只知道在一点复可导，推不出这些，所以那样不叫全纯。

很多书把全纯函数叫作:term[解析函数]{id="math.complex-analysis.analytic-function"}（analytic function）。两者等价，要到[全纯函数的幂级数展开](lesson:math.complex-analysis.power-series)一节才证明。

边界情况：$|z|^2$只在$0$处复可导，所以在任何地方都不全纯。$\frac1z$在去掉原点的平面上全纯，但不是整函数。

### $e^z$、$\sin z$、$\cos z$的导数

::anchor{id="thm-exp-holomorphic"}
**定理**　$e^z$、$\sin z$、$\cos z$都是:term[整函数]{id="math.complex-analysis.entire-function"}，并且$(e^z)'=e^z$，$(\sin z)'=\cos z$，$(\cos z)'=-\sin z$。

读法：实数里的三个求导公式，一个字也不用改。

:::proof
**证明**：$e^z$的:term[实部]{id="math.complex-analysis.real-part"}是${u=e^x\cos y}$，:term[虚部]{id="math.complex-analysis.imaginary-part"}是${v=e^x\sin y}$。四个偏导数是

$$
\begin{aligned}
u_x&=e^x\cos y,&u_y&=-e^x\sin y,\\
v_x&=e^x\sin y,&v_y&=e^x\cos y.
\end{aligned}
$$

它们处处连续，所以$u$、$v$处处可微。又有${u_x=v_y}$，${u_y=-v_x}$，满足:term[柯西-黎曼方程]{id="math.complex-analysis.cauchy-riemann-equations"}，所以$e^z$处处:term[复可导]{id="math.complex-analysis.complex-derivative"}。导数是${u_x+iv_x=e^x(\cos y+i\sin y)=e^z}$。

再用复合函数的[求导法则](lesson:math.complex-analysis.complex-derivative#thm-derivative-rules)。$e^{iz}$的导数是$ie^{iz}$，另一个指数的导数是$-ie^{-iz}$。所以

$$
(\sin z)'=\Bigl(\frac{e^{iz}-e^{-iz}}{2i}\Bigr)'=\frac{ie^{iz}+ie^{-iz}}{2i}=\cos z.
$$

$\cos z$同理。
:::

为什么有用：从多项式、$e^z$、$\sin z$、$\cos z$出发，可以做加减乘除和复合。得到的函数在有定义的地方都:term[全纯]{id="math.complex-analysis.holomorphic-function"}，导数照实数时的公式求。

实数里还有一条也搬得过来：在:term[区域]{id="math.complex-analysis.domain"}（domain）上，导数处处为$0$的全纯函数是常数。证明见第 5 题。

边界情况：不等式就不能随便搬，比如$|\sin z|\le1$不再成立。求导公式却都留了下来：上面只算了$e^z$的导数，其余由求导法则推出。

## 几何图像

:::anim{component="linear-map-2d"}
matrix: [[p + s, -q], [q, p - s]]
range: { x: [-3, 3], y: [-3, 3] }
show: [grid, square, basis]
sliders:
  - name: p
    min: -2
    max: 2
    step: 0.25
    default: 1
    label: |
      $p$
  - name: q
    min: -2
    max: 2
    step: 0.25
    default: 0.5
    label: |
      $q$
  - name: s
    min: -1
    max: 1
    step: 0.25
    default: 0.5
    label: |
      偏离$s$
:::

这是一点附近的线性近似。四个偏导数取成

$$
u_x=p+s,\qquad u_y=-q,\qquad v_x=q,\qquad v_y=p-s.
$$

网格是方格的像（image）。平行四边形是单位正方形（虚线）的像，翻了面时换一种颜色。图例里「e₁ 的像」那支箭头是$(u_x,v_x)$，「e₂ 的像」那支是$(u_y,v_y)$。

- ${s\ne0}$时${u_x\ne v_y}$，:term[柯西-黎曼方程]{id="math.complex-analysis.cauchy-riemann-equations"}不成立，正方形的像不再是正方形。只有${p=q=0}$例外：像仍是正方形，却翻了面。
- 把$s$拖到$0$，方程成立，线性近似就是乘以:term[复数]{id="math.complex-analysis.complex-number"}$p+qi$。只要${p+qi\ne0}$，正方形就变回正方形，也不翻面。

拖动时留意两支箭头。${s=0}$时，只要${p+qi\ne0}$，它们就一样长，「e₁ 的像」那支逆时针转$90^\circ$，正好是「e₂ 的像」那支。

## 例题

### 例 1　只在一条直线上复可导

${f(z)=x^2+iy^2}$在哪些点:term[复可导]{id="math.complex-analysis.complex-derivative"}？在哪里:term[全纯]{id="math.complex-analysis.holomorphic-function"}？

**为什么想到这么做**：${u=x^2}$和${v=y^2}$的偏导数处处连续，两者处处可微。只要看:term[柯西-黎曼方程]{id="math.complex-analysis.cauchy-riemann-equations"}在哪里成立。

**推导**：四个偏导数是

$$
u_x=2x,\qquad u_y=0,\qquad v_x=0,\qquad v_y=2y.
$$

${u_y=-v_x}$处处成立，${u_x=v_y}$当且仅当${x=y}$。所以$f$恰在直线${y=x}$上复可导，在这些点${f'(z)=u_x+iv_x=2x}$。

直线上每一点周围的:term[开圆盘]{id="math.complex-analysis.open-disc"}里，总有不在直线上的点。所以$f$在任何地方都不全纯。

这就回答了开头的问题：$x^2$、$y^2$各自处处光滑，拼起来却只在一条直线上复可导。光滑是各管各的事，复可导还要两者配得上。

### 例 2　由实部求全纯函数

已知${u=x^3-3xy^2}$。求$v$，使${f=u+iv}$是:term[整函数]{id="math.complex-analysis.entire-function"}。再把$f$写成$z$的式子。

**为什么想到这么做**：由${v_y=u_x}$，积分就得到$v$，只差一个依赖$x$的待定函数。再用${v_x=-u_y}$把它定下来。

**推导**：${v_y=u_x=3x^2-3y^2}$，对$y$积分，得

$$
v=3x^2y-y^3+\varphi(x).
$$

由此${v_x=6xy+\varphi'(x)}$，而${-u_y=6xy}$。两者相等，所以${\varphi'(x)=0}$，$\varphi$是常数，记作$C$。于是${v=3x^2y-y^3+C}$。四个偏导数处处连续，又满足方程，所以$f$确实是整函数。

对照${z^3=(x^3-3xy^2)+i(3x^2y-y^3)}$，得${f(z)=z^3+iC}$。$u$一旦定了，$v$能自由选的只剩一个常数。

## 常见误区

- 「在一点满足:term[柯西-黎曼方程]{id="math.complex-analysis.cauchy-riemann-equations"}，就在这一点:term[复可导]{id="math.complex-analysis.complex-derivative"}。」还要$u$、$v$在这点可微。例如${u=\sqrt{|xy|}}$、${v=0}$在原点满足方程，却不复可导。
- 「$|z|^2$在$0$处复可导，所以在$0$处:term[全纯]{id="math.complex-analysis.holomorphic-function"}。」全纯要在一个:term[开圆盘]{id="math.complex-analysis.open-disc"}里处处复可导，$|z|^2$只在$0$这一点复可导。
- 「${f'=u_x+iu_y}$。」应当是${f'=u_x+iv_x}$，也等于$v_y-iu_y$。对$e^z$，${u_x+iu_y=e^x(\cos y-i\sin y)}$，这是$e^{\bar z}$，不是导数。
