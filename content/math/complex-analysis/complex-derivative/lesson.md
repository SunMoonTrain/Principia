---
id: math.complex-analysis.complex-derivative
title: |
  复导数
goal: |
  会用定义和求导法则求复变函数的导数，并知道复可导的点附近函数近似于乘一个复数。
prerequisites: [math.complex-analysis.complex-functions, math.vector-calculus.differentiability]
minutes: 30
summary: |
  $f'(z_0)=\lim_{h\to0}\frac{f(z_0+h)-f(z_0)}h$，$h$在复平面上以任何方式趋于$0$。
status: reviewed
---

## 这一节要回答的问题

只看:term[实轴]{id="math.complex-analysis.real-axis"}（real axis）上的点，$z^2$和$|z|^2$是同一个函数$x^2$，处处可导。放到整个:term[复平面]{id="math.complex-analysis.complex-plane"}（complex plane）上，$z^2$仍然处处能求导，$|z|^2$却只在一个点能求导。差别在哪里？

实函数的导数是差商（difference quotient）$\frac{f(x+h)-f(x)}h$的极限，$h$只能从左右两边趋于$0$。:term[复变函数]{id="math.complex-analysis.complex-function"}（function of a complex variable）的差商里，$h$是:term[复数]{id="math.complex-analysis.complex-number"}（complex number），可以从平面上任何方向趋于$0$。这样的极限存在时，函数在这一点附近是什么样子？

## 讲解

### 开集与区域

::anchor{id="def-open-set"}
以$z_0$为圆心、$r>0$为半径的:term[开圆盘]{id="math.complex-analysis.open-disc"}（open disc）是$\{z:|z-z_0|<r\}$。:term[复平面]{id="math.complex-analysis.complex-plane"}上的集合$D$，如果它的每一点都有一个以这点为圆心的开圆盘整个含在$D$里，就叫作:term[开集]{id="math.complex-analysis.open-set"}（open set）。非空的开集，如果其中任意两点都能用一条落在它里面的折线连起来，就叫作:term[区域]{id="math.complex-analysis.domain"}（domain）。

读法：开集里的每一点，周围都有一小圈仍在集合里。区域是连成一片的开集。

为什么这样定义：求导要比较$f(z_0+h)$和$f(z_0)$。$h$从各个方向趋于$0$。所以$f$要在$z_0$周围一整圈都有定义。开集正是每一点周围都留有余地的集合。

区域还要求连成一片。以后会证明，在区域上导数处处为$0$的函数是常数。开集分成几块时，这句话就不对了：每一块上可以取不同的常数。

边界情况：

- 闭圆盘$\{|z|\le1\}$不是开集。以圆周上的点为圆心的圆盘，总有一部分在外面。
- $\{z:\Re z\ne0\}$是开集，可它分成左右两半，不是区域。
- 去掉原点的平面$\{z:z\ne0\}$是区域。

### 极限与连续

::anchor{id="def-complex-limit"}
设$f$在$z_0$附近有定义，$z_0$处可以没有定义，$L$是:term[复数]{id="math.complex-analysis.complex-number"}。如果对任意给定的正数$\varepsilon$，只要$|z-z_0|$足够小但不为$0$，就有$|f(z)-L|<\varepsilon$，就说$z\to z_0$时$f(z)$的极限是$L$，记作$\lim_{z\to z_0}f(z)=L$。如果$f$在$z_0$处有定义，并且$\lim_{z\to z_0}f(z)=f(z_0)$，就说$f$在$z_0$处连续（continuous）。

读法：不管$z$从哪边、怎样靠近$z_0$，函数值都靠近同一个数$L$。

为什么这样定义：$|z-z_0|$就是平面上两点的距离。记${f=u+iv}$，$u$、$v$是两个二元实函数。$f$的极限，说的就是这两个函数的二重极限（double limit）。由

$$
\begin{aligned}
|\Re(f-L)|&\le|f-L|,\qquad|\Im(f-L)|\le|f-L|,\\
|f-L|&\le|\Re(f-L)|+|\Im(f-L)|,
\end{aligned}
$$

$f(z)\to L$当且仅当${u\to\Re L}$且${v\to\Im L}$。

极限的四则运算法则（limit laws）照样成立，商的法则要求分母的极限不为$0$。证明和实函数的一样，只把绝对值换成:term[模]{id="math.complex-analysis.modulus"}（modulus），:term[三角不等式]{id="math.complex-analysis.triangle-inequality"}（triangle inequality）照用。

于是多项式处处连续，分式在分母不为$0$处连续。$e^z$、$\sin z$的:term[实部]{id="math.complex-analysis.real-part"}（real part）和:term[虚部]{id="math.complex-analysis.imaginary-part"}（imaginary part）都处处连续，所以它们也处处连续。

边界情况：${f(z)=\frac{\bar z}z}$在$0$处没有极限。沿:term[正实轴]{id="math.complex-analysis.real-axis"}（positive real axis）趋近时它是$1$，沿:term[虚轴]{id="math.complex-analysis.imaginary-axis"}（imaginary axis）趋近时它是$-1$。

### 复导数

::anchor{id="def-complex-derivative"}
设$f$在以$z_0$为圆心的某个:term[开圆盘]{id="math.complex-analysis.open-disc"}上有定义。如果极限$\lim_{h\to0}\frac{f(z_0+h)-f(z_0)}h$存在，$h$取:term[复数]{id="math.complex-analysis.complex-number"}，就说$f$在$z_0$处复可导（complex differentiable），这个极限叫作$f$在$z_0$处的:term[复导数]{id="math.complex-analysis.complex-derivative"}（complex derivative），记作$f'(z_0)$。

读法：差商是两个复数相除。不管$h$怎样缩到$0$，这个商都要靠近同一个复数。

为什么这样定义：形式和实函数的导数一模一样。可$h$要从平面上所有方向趋于$0$，沿每个方向的极限都得相同，这是很强的要求。

$z^n$（$n$是正整数）经得起这个要求。由二项式展开，

$$
(z+h)^n-z^n=nz^{n-1}h+h^2q(z,h),
$$

$q$是$z$、$h$的多项式。除以$h$，再令${h\to0}$，得${(z^n)'=nz^{n-1}}$。

边界情况：${f(z)=\bar z}$的差商是$\frac{\bar h}h$。$h$取正实数时它是$1$，取:term[纯虚数]{id="math.complex-analysis.purely-imaginary"}（purely imaginary number）时它是$-1$。所以$\bar z$处处不复可导，尽管${u=x}$、${v=-y}$再光滑不过。

### 求导法则

::anchor{id="thm-derivative-rules"}
**定理**　设$f$、$g$在$z_0$处:term[复可导]{id="math.complex-analysis.complex-derivative"}。则$(f\pm g)'=f'\pm g'$，$(fg)'=f'g+fg'$，$g(z_0)\ne0$时$\bigl(\frac fg\bigr)'=\frac{f'g-fg'}{g^2}$，等式左边的函数都在$z_0$处复可导。若$F$在$f(z_0)$处复可导，则$(F\circ f)'(z_0)=F'(f(z_0))f'(z_0)$。若实变量的:term[复值函数]{id="math.complex-analysis.complex-valued-function"}（complex-valued function）$z(t)$在$t_0$处可导，$f$在$z(t_0)$处复可导，则$f(z(t))$在$t_0$处的导数是$f'(z(t_0))z'(t_0)$。

读法：实函数求和、差、积、商和复合函数的导数的法则，照搬过来都对。最后一条说，点沿曲线走时，像的速度等于原来的速度乘上$f'$。

:::proof
**证明**：先看复可导推出连续：

$$
f(z_0+h)-f(z_0)=h\cdot\frac{f(z_0+h)-f(z_0)}h\to0\cdot f'(z_0)=0 .
$$

和、积、商的法则，证明和一元实函数的一字不差，只用到极限的四则运算和这个连续性。

复合的法则：记${w_0=f(z_0)}$。${w\ne w_0}$时令${\varphi(w)=\frac{F(w)-F(w_0)}{w-w_0}}$，再令${\varphi(w_0)=F'(w_0)}$。那么$\varphi$在$w_0$处连续。并且对$F$有定义的每个$w$，都有

$$
F(w)-F(w_0)=\varphi(w)(w-w_0).
$$

取${w=f(z_0+h)}$，除以$h$，

$$
\frac{F(f(z_0+h))-F(w_0)}h=\varphi\bigl(f(z_0+h)\bigr)\cdot\frac{f(z_0+h)-f(z_0)}h .
$$

${h\to0}$时${f(z_0+h)\to w_0}$，所以右边趋于$F'(w_0)f'(z_0)$。

沿曲线的法则同理：里层的函数换成$z(t)$，外层的$F$换成$f$。分母里的$h$换成实数$t-t_0$。
:::

为什么有用：多项式、分式在有定义的地方都复可导，求导公式和实数时一样，例如${\bigl(\frac1z\bigr)'=-\frac1{z^2}}$（例 1）。沿曲线的法则以后常用：一是用:term[原函数]{id="math.complex-analysis.antiderivative"}（antiderivative）算:term[复积分]{id="math.complex-analysis.contour-integral"}（contour integral），二是看:term[映射]{id="math.logic-sets.map"}（map）是否保持角度。

边界情况：$e^z$、$\sin z$也复可导。可它们不是由$z$和常数做有限次加减乘除得来的，这些法则管不到，要等[柯西-黎曼方程与全纯函数](lesson:math.complex-analysis.holomorphic)一节。

### 复导数的几何意义

::anchor{id="thm-local-linear"}
**定理**　设$f$在$z_0$附近有定义。$f$在$z_0$处:term[复可导]{id="math.complex-analysis.complex-derivative"}，当且仅当有:term[复数]{id="math.complex-analysis.complex-number"}$A$，使$f(z_0+h)=f(z_0)+Ah+\varepsilon(h)h$，其中$h\to0$时$\varepsilon(h)\to0$。这时$A=f'(z_0)$。

:::proof
**证明**：复可导时，${h\ne0}$时取

$$
\varepsilon(h)=\frac{f(z_0+h)-f(z_0)}h-f'(z_0),
$$

再取${\varepsilon(0)=0}$即可。反过来，有这样的$A$时，差商等于$A+\varepsilon(h)$，趋于$A$。
:::

读法：从$z_0$挪动一点点$h$，函数值就大约挪动$f'(z_0)h$。误差比$|h|$小得多。

为什么有用：${f'(z_0)\ne0}$时，乘以它就是绕原点转$\arg f'(z_0)$角、伸缩为$|f'(z_0)|$倍，见[乘法是旋转加伸缩](lesson:math.complex-analysis.complex-numbers#thm-multiplication)。所以$z_0$附近很小的正方形，被$f$变成近似的正方形，只是转了一个角、伸缩了一个倍数。

二元函数可微（differentiable），说的也是附近有线性的近似。复可导要求得更多，多在哪里，第 8 题要问。

边界情况：${f'(z_0)=0}$时不能这样读，$0$没有:term[辐角]{id="math.complex-analysis.argument"}（argument），也见第 8 题。

## 几何图像

![左右两个刻度相同的面板。左边 z 平面上，以点 z₀ = 1 + 0.5i 为中心的小方格，由蓝色竖线和绿色横线组成；右边 w 平面上是它在 w = z² 下的像，蓝线、绿线微微弯曲，仍然交成直角。右边的虚线正方形是线性近似下大方格的像，比左边的方格转了约 27 度、放大约 2.24 倍，和弯曲的像很接近。两个圆点分别是 z₀ 和它的像。](local-square.svg)

左边是${z_0=1+0.5i}$附近边长$0.4$的小方格，蓝色的是竖线，绿色的是横线。右边是它在${w=z^2}$下的像（image），两边刻度相同。${f'(z_0)=2z_0=2+i}$，:term[模]{id="math.complex-analysis.modulus"}是${\sqrt5\approx2.24}$，:term[辐角]{id="math.complex-analysis.argument"}约是$26.6^\circ$。

虚线正方形是线性近似${w=f(z_0)+f'(z_0)(z-z_0)}$下大方格的像。弯曲的网格和它很接近，相差最多的是四个角，也不到虚线正方形边长的一成。方格越小，相差占边长的比例越小。

## 例题

### 例 1　$\frac1z$的导数

用定义求$f(z)=\frac1z$在$z_0\ne0$处的:term[复导数]{id="math.complex-analysis.complex-derivative"}。

**为什么想到这么做**：差商通分以后，分子里的$h$能约掉。

**推导**：取${0<|h|<|z_0|}$，这时${z_0+h\ne0}$，

$$
\frac{f(z_0+h)-f(z_0)}h=\frac1h\Bigl(\frac1{z_0+h}-\frac1{z_0}\Bigr)=-\frac1{z_0(z_0+h)}.
$$

${h\to0}$时${z_0+h\to z_0}$。由极限的四则运算，差商趋于$-\frac1{z_0^2}$，所以${f'(z_0)=-\frac1{z_0^2}}$，和实数时的公式一样。

这说明，$\frac1z$在$z_0$附近的伸缩倍数是$\frac1{|z_0|^2}$。离原点越近，这个倍数越大。${|z_0|<1}$时小图形被放大，${|z_0|>1}$时被缩小。

### 例 2　$|z|^2$在哪里复可导

求$f(z)=|z|^2$:term[复可导]{id="math.complex-analysis.complex-derivative"}的点。

**为什么想到这么做**：${|z|^2=z\bar z}$，差商里会出现$\frac{\bar h}h$，它沿不同方向的极限不同。所以要看它前面的系数能不能为$0$。

**推导**：把$(z_0+h)(\bar z_0+\bar h)$展开，减去$z_0\bar z_0$，得$\bar z_0h+z_0\bar h+h\bar h$。所以

$$
\frac{f(z_0+h)-f(z_0)}h=\bar z_0+z_0\frac{\bar h}h+\bar h.
$$

${h\to0}$时${\bar h\to0}$。而$\frac{\bar h}h$沿:term[实轴]{id="math.complex-analysis.real-axis"}是$1$、沿:term[虚轴]{id="math.complex-analysis.imaginary-axis"}是$-1$。分两种情况：

- ${z_0\ne0}$时，差商沿这两个方向的极限分别是$\bar z_0+z_0$和$\bar z_0-z_0$。它们相差$2z_0$，不相等，所以不复可导。
- ${z_0=0}$时，差商就是$\bar h$，趋于$0$。

所以$|z|^2$只在$0$处复可导，${f'(0)=0}$。

这就回答了开头的问题。$h$是非零实数时，$\frac{\bar h}h$总是$1$，在实轴上看不出毛病。

$h$能朝各个方向走以后，$\frac{\bar h}h$随方向变。只要它前面的系数$z_0$不是$0$，极限就没有了。$z^2$的差商里没有$\bar h$，所以不出这个问题。

## 常见误区

- 「$u$、$v$都可微，$f$就:term[复可导]{id="math.complex-analysis.complex-derivative"}。」$\bar z$的${u=x}$、${v=-y}$处处可微，它却处处不复可导。还要满足:term[柯西-黎曼方程]{id="math.complex-analysis.cauchy-riemann-equations"}（Cauchy-Riemann equations），见[柯西-黎曼方程与全纯函数](lesson:math.complex-analysis.holomorphic)。
- 「沿:term[实轴]{id="math.complex-analysis.real-axis"}方向的差商有极限，$f$就复可导。」$\bar z$沿实轴的差商恒为$1$，沿:term[虚轴]{id="math.complex-analysis.imaginary-axis"}却是$-1$。复可导要求$h$不管沿什么路线趋于$0$，差商都趋于同一个数。
- 「复可导的函数在$z_0$附近把小正方形变成近似的正方形。」要${f'(z_0)\ne0}$才行。例如常数函数处处复可导，却把整个正方形变成一个点。
