---
id: math.complex-analysis.higher-derivatives
title: |
  高阶导数与莫雷拉定理
goal: |
  会用高阶导数公式计算积分，知道全纯函数可以无穷次求导、导数自动连续，并会用莫雷拉定理判断函数全纯。
prerequisites: [math.complex-analysis.cauchy-integral-formula]
minutes: 32
summary: |
  $f^{(n)}(z)=\frac{n!}{2\pi i}\oint\frac{f(\zeta)}{(\zeta-z)^{n+1}}\dd\zeta$；全纯函数无穷次可导。
status: reviewed
---

## 这一节要回答的问题

[古尔萨定理](lesson:math.complex-analysis.goursat)一节开头担心过一件事。实函数$x^2\sin\frac1x$（在$0$处规定为$0$）处处可导，导数在原点却不连续，更不用说再求一次导。

:term[全纯]{id="math.complex-analysis.holomorphic-function"}（holomorphic）也只要求处处:term[复可导]{id="math.complex-analysis.complex-derivative"}（complex differentiable）一次。只凭这一条，能保证还能再求一次导吗？能求一百次吗？

这里还牵涉到一笔欠账。:term[柯西积分定理]{id="math.complex-analysis.cauchy-theorem"}（Cauchy's integral theorem）和变形积分路径都假设了$f'$连续，这个条件能不能去掉？反过来，不求导，只算积分，能不能判断一个函数全纯？

## 讲解

### 柯西型积分

::anchor{id="thm-cauchy-type"}
**定理**　设$C_r$是圆周$|\zeta-a|=r$，取逆时针方向，$\varphi$在$C_r$上连续，$n$是正整数。令$F_n(z)=\oint_{C_r}\frac{\varphi(\zeta)}{(\zeta-z)^n}\,\dd\zeta$，则$F_n$在:term[开圆盘]{id="math.complex-analysis.open-disc"}（open disc）$|z-a|<r$上:term[全纯]{id="math.complex-analysis.holomorphic-function"}，并且$F_n'=nF_{n+1}$。这样的积分叫作柯西型积分（Cauchy-type integral）。

读法：圆周上随便放一个连续函数，照这个式子积出来的，都是$z$的全纯函数。对$z$求导，可以搬到积分号里面去做。

:::proof
**证明**：第一步，和圆周拉开距离。固定$z$，记${\delta=r-|z-a|}$。在圆周$C_r$上，${|\zeta-z|\ge\delta}$。取${0<|h|<\frac\delta2}$，则$z+h$也在圆盘里，并且${|\zeta-z-h|>\frac\delta2}$。

第二步，估计两个分式之差。记${A=\zeta-z}$、${B=\zeta-z-h}$，则${A-B=h}$。设$m$是正整数。由${A^m-B^m=(A-B)\sum_{j=0}^{m-1}A^{m-1-j}B^j}$，

$$
\frac1{B^m}-\frac1{A^m}=\frac{A^m-B^m}{A^mB^m}=h\sum_{j=0}^{m-1}\frac1{A^{j+1}B^{m-j}}.
$$

右边和式里每一项的:term[模]{id="math.complex-analysis.modulus"}（modulus）不超过$\frac1{\delta^{j+1}}\bigl(\frac2\delta\bigr)^{m-j}$，也就不超过$\frac{2^m}{\delta^{m+1}}$。一共$m$项，所以

$$
\Bigl|\frac1{B^m}-\frac1{A^m}\Bigr|\le\frac{m2^m}{\delta^{m+1}}|h|.
$$

第三步，估计差商和候选导数之差。在上面的等式里取${m=n}$，两边除以$h$，再减去$\frac n{A^{n+1}}$。减去的数也拆成$n$项，${\frac n{A^{n+1}}=\sum_{k=0}^{n-1}\frac1{A^{k+1}A^{n-k}}}$。逐项相减，得

$$
\frac1h\Bigl(\frac1{B^n}-\frac1{A^n}\Bigr)-\frac n{A^{n+1}}=\sum_{k=0}^{n-1}\frac1{A^{k+1}}\Bigl(\frac1{B^{n-k}}-\frac1{A^{n-k}}\Bigr).
$$

对每个括号用第二步的估计，$m$取$n-k$。于是第$k$项的模不超过

$$
\frac1{\delta^{k+1}}\cdot\frac{(n-k)2^{n-k}}{\delta^{n-k+1}}|h|\le\frac{n2^n}{\delta^{n+2}}|h|.
$$

$n$项合起来，右边的模不超过$K|h|$，其中${K=\frac{n^22^n}{\delta^{n+2}}}$。$K$和$\zeta$无关，这是关键。

第四步，积分。$\varphi(a+re^{it})$是$[0,2\pi]$上的连续函数，所以有界，设${|\varphi|\le M}$。由:term[ML 不等式]{id="math.complex-analysis.ml-inequality"}（ML inequality），

$$
\begin{aligned}
\Bigl|\frac{F_n(z+h)-F_n(z)}h-nF_{n+1}(z)\Bigr|&=\Bigl|\oint_{C_r}\varphi(\zeta)\Bigl[\frac1h\Bigl(\frac1{B^n}-\frac1{A^n}\Bigr)-\frac n{A^{n+1}}\Bigr]\dd\zeta\Bigr|\\
&\le MK|h|\cdot2\pi r .
\end{aligned}
$$

${h\to0}$时它趋于$0$，所以${F_n'(z)=nF_{n+1}(z)}$。
:::

为什么想到这么做：求导就是让${h\to0}$，难处在把极限搬进积分号里。$\zeta$在圆周上，$z$在圆内，两者的距离至少是$\delta$。所以差商和它的极限之差，能对所有$\zeta$统一地用$K|h|$管住。ML 不等式再把这个界带到积分上。

为什么有用：把$\varphi$取成全纯函数在圆周上的值，就得到下面的:term[高阶导数公式]{id="math.complex-analysis.higher-derivative-formula"}（Cauchy's integral formula for derivatives）。

边界情况：$\varphi$只要连续，不必是哪个全纯函数在圆周上的值，$F_n$照样全纯。只是$F_1$和$\varphi$未必有简单的关系。例如在单位圆周上取${\varphi(\zeta)=\bar\zeta}$，$F_1$在圆内恒为$0$（[柯西积分公式](lesson:math.complex-analysis.cauchy-integral-formula)第 7 题）。

### 高阶导数公式

::anchor{id="thm-higher-derivatives"}
**定理（:term[高阶导数公式]{id="math.complex-analysis.higher-derivative-formula"}）**　设$f$在以$a$为圆心、半径为$R$的:term[开圆盘]{id="math.complex-analysis.open-disc"}$\Delta$上:term[全纯]{id="math.complex-analysis.holomorphic-function"}，$0<r<R$，$C_r$是圆周$|\zeta-a|=r$，取逆时针方向。则$f$在$\Delta$上无穷次:term[复可导]{id="math.complex-analysis.complex-derivative"}，并且对满足${|z-a|<r}$的$z$和每个正整数$n$，$f^{(n)}(z)=\frac{n!}{2\pi i}\oint_{C_r}\frac{f(\zeta)}{(\zeta-z)^{n+1}}\,\dd\zeta$。

读法：圆里一点的各阶导数，也只由圆周上的值决定。要求第$n$阶，就把分母升到$n+1$次，再乘$n!$。

:::proof
**证明**：由:term[柯西积分公式]{id="math.complex-analysis.cauchy-integral-formula"}（Cauchy's integral formula），${|z-a|<r}$时${f(z)=\frac1{2\pi i}F_1(z)}$。这里的$\varphi$就是圆周上的$f$。

由柯西型积分的定理，${F_1'=F_2}$，${F_2'=2F_3}$，${F_3'=3F_4}$。一步步做下去，得${F_1^{(n)}=n!\,F_{n+1}}$。所以在${|z-a|<r}$里$f$无穷次复可导，${f^{(n)}=\frac{n!}{2\pi i}F_{n+1}}$。

$\Delta$里每一点$z$都满足${|z-a|<R}$。取${|z-a|<r<R}$，$z$就在$C_r$里面。所以$f$在整个$\Delta$上无穷次复可导。
:::

为什么有用：它把全纯函数的各阶导数写成圆周上的积分。反过来，可以用求导来算积分（例 1）：

$$
\oint_{C_r}\frac{f(\zeta)}{(\zeta-z)^{n+1}}\,\dd\zeta=\frac{2\pi i}{n!}f^{(n)}(z).
$$

[刘维尔定理与代数基本定理](lesson:math.complex-analysis.liouville)一节还要用它估计导数的大小。把${n=0}$代进去，约定${0!=1}$、${f^{(0)}=f}$，就是柯西积分公式。

边界情况：公式要$z$在圆内。$z$在圆周外面时，被积函数在开圆盘${|\zeta-a|<\min\{|z-a|,R\}}$上全纯，积分是$0$。

### 导数自动连续

::anchor{id="thm-derivative-continuous"}
**定理**　设$f$在:term[开集]{id="math.complex-analysis.open-set"}（open set）$D$上:term[全纯]{id="math.complex-analysis.holomorphic-function"}。则$f$在$D$上无穷次可导，每一阶导数都在$D$上全纯，特别地$f'$连续。

读法：只要处处能求一次导，就能求任意多次。每求一次，得到的函数仍然全纯，自然也连续。

:::proof
**证明**：$D$里每一点$z_0$，都是某个含在$D$里的:term[开圆盘]{id="math.complex-analysis.open-disc"}的圆心。对这个圆盘用:term[高阶导数公式]{id="math.complex-analysis.higher-derivative-formula"}的定理，$f$在$z_0$附近无穷次:term[复可导]{id="math.complex-analysis.complex-derivative"}。

所以每一阶导数$f^{(n)}$在$D$上处处复可导，即全纯。复可导的函数是连续的，所以$f^{(n)}$连续。
:::

这就回答了开头的担心。实函数$x^2\sin\frac1x$的毛病，全纯函数不会有。能求一次导，就能求一百次。

为什么有用：欠账也还清了。有三条定理假设过$f'$连续，现在这个条件自动满足，可以删掉。

- :term[柯西积分定理]{id="math.complex-analysis.cauchy-theorem"}。
- [变形积分路径](lesson:math.complex-analysis.cauchy-theorem#thm-deformation)的定理。
- [柯西积分公式](lesson:math.complex-analysis.cauchy-integral-formula#thm-cauchy-formula-curve)一节换成一般闭曲线的定理。

拿第一条来说，设$C$是分段光滑（piecewise smooth）的简单闭曲线（simple closed curve）。只要$f$在一个包含$C$和它围成的部分的开集上全纯，就有${\oint_Cf\,\dd z=0}$。[柯西积分定理](lesson:math.complex-analysis.cauchy-theorem)一节说过以后会证明导数自动连续，这里兑现了。

边界情况：要在开集上处处复可导，只在一点复可导不够。$|z|^2$在原点复可导，在别的点都不复可导，在原点也就谈不上再求一次导。

### 莫雷拉定理

::anchor{id="thm-morera"}
**定理（:term[莫雷拉定理]{id="math.complex-analysis.morera-theorem"}，Morera's theorem）**　设$f$在:term[开集]{id="math.complex-analysis.open-set"}$D$上连续，并且对每个连同内部都在$D$里的三角形$T$，$\oint_{\partial T}f\,\dd z=0$。则$f$在$D$上:term[全纯]{id="math.complex-analysis.holomorphic-function"}。

读法：连续函数，只要沿$D$里每个实心三角形的边界走一圈，积分都是$0$，就处处能求导。

:::proof
**证明**：任取$D$里一点$z_0$。以它为圆心，取含在$D$里的:term[开圆盘]{id="math.complex-analysis.open-disc"}$\Delta$。由[圆盘里的原函数](lesson:math.complex-analysis.goursat#thm-disc-antiderivative)，${F(z)=\int_{[z_0,z]}f(\zeta)\,\dd\zeta}$在$\Delta$上全纯，${F'=f}$。

$F$全纯，由导数自动连续的定理，它的导数$f$在$\Delta$上也全纯。特别地，$f$在$z_0$处:term[复可导]{id="math.complex-analysis.complex-derivative"}。
:::

为什么有用：它是:term[古尔萨定理]{id="math.complex-analysis.goursat-theorem"}（Goursat's theorem）倒过来的说法。不用求导，只看积分，就能判断函数全纯。这回答了开头的最后一个问题。

它和[允许一个例外点](lesson:math.complex-analysis.goursat#thm-goursat-point)的定理可以合起来用。$f$在开集$D$上连续、除一点外全纯，就在整个$D$上全纯，那个点其实并不例外（例 2）。

边界情况：连续不能去掉。设${z\ne0}$时${f(z)=0}$，而${f(0)=1}$。沿每个三角形的积分都是$0$，因为被积函数至多在一点不为$0$。可$f$在$0$处不连续，当然不全纯。

## 几何图像

![蓝色圆周 C_r，圆心 a。圆内一点 z，以 z 为圆心的虚线圆和蓝色圆周内切，z 到切点的线段标作 δ；以 z 为圆心、半径为 δ 的一半的绿色小圆盘里有一点 z + h。圆周上一点 ζ 用两条灰色线段分别连到 z 和 z + h。](distances.svg)

这是柯西型积分的证明里的第一步。$z$固定在圆周$C_r$里面，到圆周的最短距离是$\delta$，也就是虚线圆的半径。$z+h$落在绿色小圆盘里，它的半径是$\frac\delta2$。

两条灰色线段都不会太短。圆周上每一点到$z$的距离至少是$\delta$，到$z+h$的距离大于它的一半。所以被积函数的分母离$0$有一段统一的距离。差商和它的极限之差，对所有$\zeta$都不超过$K|h|$。

## 例题

### 例 1　用高阶导数公式算积分

设$C$是圆周$|z|=2$，取逆时针方向。求$\oint_C\frac{e^{2z}}{(z-1)^3}\,\dd z$。

**为什么想到这么做**：分母是$(z-1)^3$，$1$在$C$里面。分子$e^{2z}$是:term[整函数]{id="math.complex-analysis.entire-function"}（entire function）。这正是:term[高阶导数公式]{id="math.complex-analysis.higher-derivative-formula"}里${n=2}$的形状。

**推导**：记${f(z)=e^{2z}}$，则${f''(z)=4e^{2z}}$。由高阶导数公式（${a=0}$、${r=2}$），

$$
\oint_C\frac{e^{2z}}{(z-1)^3}\,\dd z=\frac{2\pi i}{2!}f''(1)=\pi i\cdot4e^2=4\pi ie^2.
$$

一个沿曲线的积分，变成了在$1$处求两次导。分母是三次，求导是两次，再除以$2!$，这三个数别配错。

### 例 2　$\frac{\sin z}z$在$0$处也全纯

设$z\ne0$时$f(z)=\frac{\sin z}z$，$f(0)=1$。证明$f$是:term[整函数]{id="math.complex-analysis.entire-function"}，并求$f'(0)$。

**为什么想到这么做**：[古尔萨定理](lesson:math.complex-analysis.goursat)一节例 2 已经证明，$f$在$0$处连续，在别处:term[全纯]{id="math.complex-analysis.holomorphic-function"}。所以正好用:term[莫雷拉定理]{id="math.complex-analysis.morera-theorem"}。求$f'(0)$用:term[高阶导数公式]{id="math.complex-analysis.higher-derivative-formula"}，在圆周上把$f(\zeta)$换回$\frac{\sin\zeta}\zeta$。

**推导**：由[允许一个例外点](lesson:math.complex-analysis.goursat#thm-goursat-point)的定理，$f$沿每个三角形的边界积分为$0$。$f$又处处连续，由莫雷拉定理，它在$\C$上全纯。

由高阶导数公式（${a=0}$、${r=1}$、${n=1}$），

$$
f'(0)=\frac1{2\pi i}\oint_{|\zeta|=1}\frac{f(\zeta)}{\zeta^2}\,\dd\zeta=\frac1{2\pi i}\oint_{|\zeta|=1}\frac{\sin\zeta}{\zeta^3}\,\dd\zeta.
$$

右边又是高阶导数公式的形状，这回是对$\sin\zeta$、${n=2}$。所以

$$
f'(0)=\frac{\sin''(0)}{2!}=-\frac{\sin0}2=0 .
$$

只看实数$x$，$\frac{\sin x}x$是偶函数，图像在$0$处是平的，和这个结果对得上。

[古尔萨定理](lesson:math.complex-analysis.goursat)一节说过「以后会知道，$f$在$0$处其实也全纯」，这里兑现了。分母在$0$处为$0$，只是写法上的毛病，函数本身在那里没有毛病。

## 常见误区

- 「${\oint_{C_r}\frac{f(\zeta)}{(\zeta-z)^{n+1}}\dd\zeta=2\pi if^{(n)}(z)}$。」少了$\frac1{n!}$。取${f(\zeta)=\zeta^2}$、${z=0}$、${n=2}$试一试。左边是${\oint_{|\zeta|=1}\frac{\dd\zeta}\zeta=2\pi i}$，右边却是${2\pi if''(0)=4\pi i}$。
- 「沿一条闭曲线积分为$0$，函数就:term[全纯]{id="math.complex-analysis.holomorphic-function"}。」:term[莫雷拉定理]{id="math.complex-analysis.morera-theorem"}要的是沿每个三角形的积分都为$0$。$|z|^2$沿单位圆周的积分是${\oint_{|z|=1}\dd z=0}$，可它只在原点:term[复可导]{id="math.complex-analysis.complex-derivative"}，不全纯。
- 「:term[高阶导数公式]{id="math.complex-analysis.higher-derivative-formula"}只对圆周成立。」导数自动连续以后，变形积分路径对$\frac{f(\zeta)}{(\zeta-z)^{n+1}}$也能用。只要$f$在曲线上和它里面处处全纯，圆周就可以换成绕着$z$的分段光滑简单闭曲线（第 6 题）。
