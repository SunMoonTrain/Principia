---
id: math.complex-analysis.cauchy-integral-formula
title: |
  柯西积分公式
goal: |
  会用柯西积分公式计算积分，并知道全纯函数在圆盘内的值由圆周上的值决定。
prerequisites: [math.complex-analysis.goursat]
minutes: 27
summary: |
  $f(z)=\frac1{2\pi i}\oint\frac{f(\zeta)}{\zeta-z}\dd\zeta$：圆盘里的值由圆周上的值决定。
status: reviewed
---

## 这一节要回答的问题

有一个:term[全纯函数]{id="math.complex-analysis.holomorphic-function"}（holomorphic function），它在圆里面的值全被盖住了，只看得见圆周上的值。能不能只凭这一圈的值，算出圆心处的值？圆里随便哪一点的值呢？圆周上一个圆内的点也没有，这件事听上去不可能。

答案藏在一个积分里。[古尔萨定理](lesson:math.complex-analysis.goursat)一节说明，全纯函数在圆盘里沿分段光滑的闭曲线积分，结果都是$0$。把被积函数除以$\zeta-z$，在${\zeta=z}$处分母就为$0$。这时积分还是$0$吗，如果不是，它等于什么？

## 讲解

### 圆盘上的柯西积分公式

::anchor{id="thm-cauchy-formula"}
**定理（:term[柯西积分公式]{id="math.complex-analysis.cauchy-integral-formula"}，Cauchy's integral formula）**　设$f$在以$a$为圆心、半径为$R$的:term[开圆盘]{id="math.complex-analysis.open-disc"}（open disc）$\Delta$上:term[全纯]{id="math.complex-analysis.holomorphic-function"}，$0<r<R$，$C_r$是圆周$|\zeta-a|=r$，取逆时针方向。则对满足$|z-a|<r$的每个$z$，$f(z)=\frac1{2\pi i}\oint_{C_r}\frac{f(\zeta)}{\zeta-z}\,\dd\zeta$。

读法：把圆周上每一点的值乘上$\frac1{\zeta-z}$，沿圆周积一圈，再除以$2\pi i$，就得到圆里$z$处的值。

:::proof
**证明**：固定$z$。令

$$
g(\zeta)=\begin{cases}\dfrac{f(\zeta)-f(z)}{\zeta-z},&\zeta\ne z,\\[2ex]f'(z),&\zeta=z.\end{cases}
$$

由导数的定义，${\zeta\to z}$时${g(\zeta)\to f'(z)}$，所以$g$在这一点连续。在$\Delta$里别的点，$g$是两个全纯函数的商，分母不为$0$，所以全纯。

由[允许一个例外点](lesson:math.complex-analysis.goursat#thm-goursat-point)的定理，$g$沿$\Delta$里每个三角形的边界积分为$0$。再由[圆盘里的原函数](lesson:math.complex-analysis.goursat#thm-disc-antiderivative)，${\oint_{C_r}g\,\dd\zeta=0}$。圆周不经过$z$，把$g$写开，就是

$$
\oint_{C_r}\frac{f(\zeta)}{\zeta-z}\,\dd\zeta=f(z)\oint_{C_r}\frac{\dd\zeta}{\zeta-z}.
$$

右边的积分里，$z$在$C_r$里面。$\frac1{\zeta-z}$在去掉$z$的平面上全纯，导数$-\frac1{(\zeta-z)^2}$连续。由[变形积分路径](lesson:math.complex-analysis.cauchy-theorem#thm-deformation)，它等于$2\pi i$。两边除以$2\pi i$，就是公式。
:::

为什么想到这么做：$\frac{f(\zeta)}{\zeta-z}$在${\zeta=z}$处分母为$0$，不能直接用圆盘里的:term[原函数]{id="math.complex-analysis.antiderivative"}（antiderivative）。减去$\frac{f(z)}{\zeta-z}$，分子在${\zeta=z}$处也为$0$，商就变得连续。这时只剩一个点不知道全不全纯，[古尔萨定理](lesson:math.complex-analysis.goursat)一节正是为这一步准备的。减掉的部分是常数$f(z)$乘$\frac1{\zeta-z}$，积分可以直接算。

这就回答了开头的问题。公式右边只用到$f$在圆周$C_r$上的值。所以圆周上的值知道了，圆里每一点的值就都定了，而且算得出来。除以$\zeta-z$以后，积分一般也不再是$0$，它等于$2\pi if(z)$。

为什么有用：它也是算积分的工具。先把被积函数写成$\frac{f(\zeta)}{\zeta-z}$的形状。只要$f$在一个包含圆周的开圆盘上全纯，$z$又在圆周里面，积分就是$2\pi if(z)$（例 1）。

后面还有两节要从它出发。[高阶导数与莫雷拉定理](lesson:math.complex-analysis.higher-derivatives)用它证明全纯函数可以无穷次求导。[全纯函数的幂级数展开](lesson:math.complex-analysis.power-series)用它证明全纯函数能展开成幂级数（power series）。

边界情况：

- $z$在圆周外面时，$\frac{f(\zeta)}{\zeta-z}$在开圆盘${|\zeta-a|<\min\{|z-a|,R\}}$上全纯。这个圆盘包含$C_r$，所以积分是$0$，和$f(z)$没有关系。
- $z$在圆周上时，被积函数在${\zeta=z}$处没有定义，公式管不到。

### 圆心处的值是圆周上的平均值

::anchor{id="thm-mean-on-circle"}
**定理**　设$f$在以$a$为圆心、半径为$R$的:term[开圆盘]{id="math.complex-analysis.open-disc"}$\Delta$上:term[全纯]{id="math.complex-analysis.holomorphic-function"}，$0<r<R$，$C_r$是圆周$|\zeta-a|=r$。则$f(a)=\frac1{2\pi}\int_0^{2\pi}f(a+re^{it})\,\dd t$，即$f$在圆心的值等于它在圆周$C_r$上的平均值（average value）。

读法：把圆周上各处的值平均起来，就是圆心处的值。半径取多大都行，只要圆周还在$\Delta$里。

:::proof
**证明**：在:term[柯西积分公式]{id="math.complex-analysis.cauchy-integral-formula"}里取${z=a}$。$C_r$写成${\zeta=a+re^{it}}$，${0\le t\le2\pi}$。这时${\dd\zeta=ire^{it}\,\dd t}$，${\zeta-a=re^{it}}$，所以

$$
f(a)=\frac1{2\pi i}\int_0^{2\pi}\frac{f(a+re^{it})}{re^{it}}\,ire^{it}\,\dd t=\frac1{2\pi}\int_0^{2\pi}f(a+re^{it})\,\dd t.
$$
:::

为什么有用：分别取:term[实部]{id="math.complex-analysis.real-part"}（real part）和:term[虚部]{id="math.complex-analysis.imaginary-part"}（imaginary part），两者在圆心的值也都等于各自在圆周上的平均值。这能用来算一些实积分（例 2）。[平均值性质与最大模原理](lesson:math.complex-analysis.maximum-modulus)一节还要由它证明：不是常数的全纯函数，$|f|$在圆盘内部取不到最大值。

边界情况：这样简单的形式，只对圆心有保证。换成圆内别的点$z$，把公式写成对$t$的积分，圆周上各处的值要先乘上$\frac{re^{it}}{a+re^{it}-z}$。这个因子随$t$变化，不再是常数$1$，所以$f(z)$一般不是圆周上的平均值。例如${f(z)=z}$在单位圆周上的平均值是$0$，在$\frac12$处的值却不是零。

### 换成一般的闭曲线

::anchor{id="thm-cauchy-formula-curve"}
**定理**　设$C$是分段光滑（piecewise smooth）的简单闭曲线（simple closed curve），取逆时针方向，$f$在一个包含$C$和它围成的部分的:term[开集]{id="math.complex-analysis.open-set"}（open set）$D$上:term[全纯]{id="math.complex-analysis.holomorphic-function"}、$f'$连续，$z$在$C$围成的部分里面。则$f(z)=\frac1{2\pi i}\oint_C\frac{f(\zeta)}{\zeta-z}\,\dd\zeta$。

读法：曲线不必是圆。只要它不自交、把$z$围在里面，$f$在曲线上和它里面又处处全纯，公式就照样成立。$f'$连续这一条，眼下还得带着。

:::proof
**证明**：记$C_\rho$为圆周${|\zeta-z|=\rho}$，也取逆时针方向。$z$在$C$围成的部分里面，所以$\rho$足够小时，小圆周也在里面。

$D$去掉$z$仍是开集。$\frac{f(\zeta)}{\zeta-z}$在上面全纯，导数$\frac{f'(\zeta)}{\zeta-z}-\frac{f(\zeta)}{(\zeta-z)^2}$连续。由[变形积分路径](lesson:math.complex-analysis.cauchy-theorem#thm-deformation)，对每个足够小的$\rho$，

$$
\oint_C\frac{f(\zeta)}{\zeta-z}\,\dd\zeta=\oint_{C_\rho}\frac{f(\zeta)}{\zeta-z}\,\dd\zeta .
$$

左边和$\rho$无关。$f$在$z$处连续，可以用[复积分](lesson:math.complex-analysis.contour-integrals)第 6 题的极限。${\rho\to0^+}$时，右边趋于$2\pi if(z)$。所以左边就等于这个数。
:::

为什么有用：圆周可以换成正方形、椭圆这类绕着$z$的简单闭曲线。条件「$f'$连续」不难满足。多项式、$e^z$、$\sin z$、$\cos z$，以及它们的和、积，导数都明显连续。它们的商也是，只要分母在$C$上和$C$里面处处不为$0$。

这个条件只是为了能用变形积分路径。[高阶导数与莫雷拉定理](lesson:math.complex-analysis.higher-derivatives)一节会证明，全纯函数的导数自动连续，那时它就去掉了。

边界情况：$z$在曲线外面时，$D$去掉这一点，仍是包含$C$和它围成的部分的开集。$\frac{f(\zeta)}{\zeta-z}$在上面全纯、导数连续。由:term[柯西积分定理]{id="math.complex-analysis.cauchy-theorem"}（Cauchy's integral theorem），积分是$0$。

## 几何图像

:::anim{component="function-plot"}
range: { x: [0, 6.3], y: [-4, 6.5] }
functions:
  - expr: "exp(r*cos(x))*cos(r*sin(x))"
    label: |
      实部
  - expr: "exp(r*cos(x))*sin(r*sin(x))"
    label: |
      虚部
  - expr: "1"
    label: |
      圆心处的值$1$
sliders:
  - name: r
    min: 0.2
    max: 1.8
    step: 0.1
    default: 1
    label: |
      半径$r$
:::

横轴是圆周${|\zeta|=r}$上的参数$t$（图上写作 x），${\zeta=re^{it}}$。三条线是：

- 蓝线：$e^\zeta$的:term[实部]{id="math.complex-analysis.real-part"}$e^{r\cos t}\cos(r\sin t)$。
- 橙线：$e^\zeta$的:term[虚部]{id="math.complex-analysis.imaginary-part"}$e^{r\cos t}\sin(r\sin t)$。
- 绿色横线：$1$。

把$r$往大拖，两条曲线的起伏越来越大。可实部在$[0,2\pi]$上的平均值始终是$1$，虚部的平均值始终是$0$。合起来，正是$e^\zeta$在圆心$0$处的值$1$。

## 例题

### 例 1　用公式算积分

设$C$是圆周$|z-1|=1$，取逆时针方向。求$\oint_C\frac{e^z}{z^2-1}\,\dd z$。

**为什么想到这么做**：被积函数在$\pm1$处分母为$0$。$1$是圆心，在$C$里面。$-1$到圆心的距离是$2$，在外面。把在$C$上和$C$里面都:term[全纯]{id="math.complex-analysis.holomorphic-function"}的因子并进分子，写成$\frac{f(z)}{z-1}$，就能用:term[柯西积分公式]{id="math.complex-analysis.cauchy-integral-formula"}。

**推导**：${\frac{e^z}{z^2-1}=\frac{f(z)}{z-1}}$，其中${f(z)=\frac{e^z}{z+1}}$在:term[开圆盘]{id="math.complex-analysis.open-disc"}${|z-1|<2}$上全纯。取${a=1}$、${R=2}$、${r=1}$，由柯西积分公式，

$$
\oint_C\frac{e^z}{z^2-1}\,\dd z=2\pi if(1)=2\pi i\cdot\frac e2=\pi ie.
$$

一整条曲线上的积分，只要在圆心$1$处算一次$f$就得到了。

### 例 2　用平均值算实积分

求$\int_0^{2\pi}e^{\cos t}\cos(\sin t)\,\dd t$。

**为什么想到这么做**：${e^{\cos t}e^{i\sin t}=e^{e^{it}}}$，被积函数是它的:term[实部]{id="math.complex-analysis.real-part"}。而$e^{e^{it}}$是:term[整函数]{id="math.complex-analysis.entire-function"}（entire function）$e^z$在单位圆周上的值，正好用圆心处的平均值公式。

**推导**：$e^z$在整个平面上:term[全纯]{id="math.complex-analysis.holomorphic-function"}，取${a=0}$、${r=1}$，

$$
\frac1{2\pi}\int_0^{2\pi}e^{e^{it}}\,\dd t=e^0=1.
$$

两边取实部，得${\int_0^{2\pi}e^{\cos t}\cos(\sin t)\,\dd t=2\pi}$。取:term[虚部]{id="math.complex-analysis.imaginary-part"}，还顺带得到${\int_0^{2\pi}e^{\cos t}\sin(\sin t)\,\dd t=0}$。

直接对$t$积分，不知从哪里下手。看成一圈的平均值，就只要算圆心处的$e^0$。

## 常见误区

- 「$\frac1{2\pi i}\oint_C\frac{f(\zeta)}{\zeta-z}\dd\zeta$总等于$f(z)$。」要$z$在$C$围成的部分里面。$z$在$C$外面时，积分是$0$。例如取${f(\zeta)=\zeta^2+1}$，${\oint_{|\zeta|=1}\frac{\zeta^2+1}{\zeta-3}\dd\zeta=0}$，而${f(3)=10}$。
- 「分子$f$在圆周上:term[全纯]{id="math.complex-analysis.holomorphic-function"}，就能用公式。」$f$在圆里面也要处处全纯。对$\oint_{|\zeta|=1}\frac{\dd\zeta}{\zeta(\zeta-\frac12)}$，把$\frac1\zeta$当分子用公式，会得到$4\pi i$，可它在原点不全纯。拆成$2\bigl(\frac1{\zeta-\frac12}-\frac1\zeta\bigr)$算，实际积分是$0$。
- 「:term[柯西积分公式]{id="math.complex-analysis.cauchy-integral-formula"}的证明用到变形积分路径，所以也要假设$f'$连续。」圆盘上的公式不用。变形积分路径只用在$\frac1{\zeta-z}$上，它的导数明显连续。对$f$本身，只用了[古尔萨定理](lesson:math.complex-analysis.goursat)一节的两个定理，换成一般的闭曲线时才暂时要$f'$连续。
