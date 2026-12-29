---
id: math.complex-analysis.rouche-theorem
title: |
  儒歇定理
goal: |
  会用儒歇定理比较两个函数在闭曲线内的零点个数，并确定多项式的零点落在哪个圆环里。
prerequisites: [math.complex-analysis.argument-principle, math.complex-analysis.liouville]
minutes: 32
summary: |
  $f$、$g$全纯，$C$上$|g|<|f|$时，$f+g$和$f$在$C$里的零点一样多（按阶计）。
status: reviewed
---

## 这一节要回答的问题

$z^5+3z+1$有几个根落在单位圆盘${|z|<1}$里？

解方程指望不上：一般的五次方程，没有只用四则运算和开方写成的求根公式，见[五次方程没有求根公式](lesson:math.abstract-algebra.quintic)。[辐角原理](lesson:math.complex-analysis.argument-principle)一节给过一个不解方程的办法，沿边界走一圈，跟踪:term[辐角]{id="math.complex-analysis.argument"}（argument）怎样变。可那要一段一段地估计。

看看单位圆周上三项的大小。$3z$的:term[模]{id="math.complex-analysis.modulus"}（modulus）是$3$，另外两项合起来${|z^5+1|\le2}$。只凭「$3$比$2$大」这一点，就能断定圆盘里恰好有一个根。凭什么？

## 讲解

### 儒歇定理

设$C$是逆时针的单位圆周。取${f(z)=3z}$，${g(z)=z^5+1}$，那个多项式就是$f+g$。在$C$上，${|g(z)|\le2<3=|f(z)|}$。这就是说，$f(z)+g(z)$到$f(z)$的距离，总比$f(z)$到原点的距离短。

好比人牵着狗绕一棵树走，树在原点。人沿像曲线（image curve）$f(C)$绕树一圈，狗沿${(f+g)(C)}$走。狗绳总比人到树的距离短。狗就没法从树的另一侧绕回来，只能跟着人绕树一圈（见几何图像）。

绕几圈和零点有什么关系？设函数没有:term[极点]{id="math.complex-analysis.pole"}（pole）。由:term[辐角原理]{id="math.complex-analysis.argument-principle"}（argument principle），像曲线绕原点几圈，它在$C$里面就有几个零点（按阶计）。道理见[像曲线绕原点的圈数](lesson:math.complex-analysis.argument-principle#thm-argument-winding)那条定理。

$3z$只有零点$0$，人绕树一圈。狗也绕一圈，所以$f+g$也恰好有一个零点。

下面的定理把「狗绳比人到树的距离短」这件事说准确。

::anchor{id="thm-rouche"}
**定理（:term[儒歇定理]{id="math.complex-analysis.rouche-theorem"}，Rouché's theorem）**　设$C$是分段光滑（piecewise smooth）的简单闭曲线（simple closed curve），$f$、$g$在一个包含$C$和它围成的部分的:term[开集]{id="math.complex-analysis.open-set"}（open set）上:term[全纯]{id="math.complex-analysis.holomorphic-function"}（holomorphic），在$C$上处处$|g(z)|<|f(z)|$。则$f+g$和$f$在$C$里面的零点个数相同，零点都按阶计，:term[$m$阶零点]{id="math.complex-analysis.order-of-zero"}（zero of order m）算$m$个。

读法：给$f$加上一个函数，只要在$C$上它的:term[模]{id="math.complex-analysis.modulus"}处处比$|f|$小，里面的零点不多也不少。零点的位置可以变，个数不变。

:::proof
**证明**：让$C$取逆时针方向，零点个数和方向无关。

先看$C$上。${|f|>|g|\ge0}$，所以$f$不为$0$。由:term[三角不等式]{id="math.complex-analysis.triangle-inequality"}（triangle inequality），${|f+g|\ge|f|-|g|>0}$，所以$f+g$也不为$0$。

再把个数写成积分。两个函数都没有极点。由辐角原理，它们在$C$里面的零点个数分别是

$$
\frac1{2\pi i}\oint_C\frac{f'}f\,\dd z,\qquad\frac1{2\pi i}\oint_C\frac{(f+g)'}{f+g}\,\dd z .
$$

只要证明这两个积分相等。

记定理里的开集为$D$。$D$里满足${|g(z)|<|f(z)|}$的点，组成集合$U$。$U$包含$C$，在它上面${f\ne0}$。

$U$还是开集。任取$U$里一点，$|f|-|g|$在那里为正。它连续，所以在这一点附近的一个:term[开圆盘]{id="math.complex-analysis.open-disc"}（open disc）上都为正。这个圆盘可以取得含在$D$里。

在$U$上令${h=1+\frac gf}$，它全纯。又${\Re h\ge1-\bigl|\frac gf\bigr|>0}$，所以$h$的值都在右半平面（right half-plane）里，碰不到原点和:term[负实轴]{id="math.complex-analysis.real-axis"}（negative real axis）。

由[对数的导数](lesson:math.complex-analysis.complex-logarithm#thm-log-derivative)，:term[对数主值]{id="math.complex-analysis.principal-logarithm"}（principal logarithm）$\Log$在去掉原点和负实轴的平面上全纯，导数是$\frac1w$。再由复合函数的[求导法则](lesson:math.complex-analysis.complex-derivative#thm-derivative-rules)，$\Log h$在$U$上全纯，导数是$\frac{h'}h$。

$h'$也全纯（[导数自动连续](lesson:math.complex-analysis.higher-derivatives#thm-derivative-continuous)）。$h$又没有零点，所以$\frac{h'}h$连续。在$U$上，$\Log h$是它的:term[原函数]{id="math.complex-analysis.antiderivative"}（antiderivative）。

$C$是$U$里的闭曲线。由[有原函数时的积分](lesson:math.complex-analysis.cauchy-theorem#thm-antiderivative-integral)那条定理，${\oint_C\frac{h'}h\,\dd z=0}$。

而${h=\frac{f+g}f}$，直接求导可得

$$
\frac{h'}h=\frac{(f+g)'}{f+g}-\frac{f'}f .
$$

:term[对数导数]{id="math.complex-analysis.logarithmic-derivative"}（logarithmic derivative）把商变成了差。沿$C$积分，左边是$0$，所以上面两个积分相等。
:::

为什么有用：要数一个函数在$C$里面的零点，就把它拆成$f+g$。$f$取在$C$上占上风、零点又好数的那一部分。不用解方程，也不用跟踪:term[辐角]{id="math.complex-analysis.argument"}（例 1、例 2）。

边界情况：$f$、$g$要在$C$围成的整块上全纯。在单位圆周上取${f(z)=1}$、${g(z)=\frac1{2z}}$，则${|g|=\frac12<|f|}$。可是${f+g=\frac{2z+1}{2z}}$在圆里有零点$-\frac12$，$f$却没有零点。

毛病出在$g$在$0$处有极点。这时辐角原理数出的，是零点个数减极点个数，两边都是$0$。

$C$上的不等号也要严格，见常见误区。

### 再证代数基本定理

:term[代数基本定理]{id="math.complex-analysis.fundamental-theorem-of-algebra"}（fundamental theorem of algebra）已经[证过一次](lesson:math.complex-analysis.liouville#thm-fundamental-algebra)，用的是:term[刘维尔定理]{id="math.complex-analysis.liouville-theorem"}（Liouville's theorem）。用:term[儒歇定理]{id="math.complex-analysis.rouche-theorem"}也能证：把多项式和它的最高次项比一比。记号照那一节。

::anchor{id="thm-fta-rouche"}
**定理**　设$p(z)=a_nz^n+\dots+a_1z+a_0$是复系数多项式，$n\ge1$，$a_n\ne0$；记$A=|a_0|+\dots+|a_{n-1}|$，$\rho=\max\bigl\{1,\frac{2A}{|a_n|}\bigr\}$。则$p$恰好有$n$个根，重根按重数计，并且都在:term[开圆盘]{id="math.complex-analysis.open-disc"}$|z|<\rho$里。

读法：离原点远的地方，最高次项说了算，多项式的根就和$a_nz^n$的一样多。

:::proof
**证明**：设${R\ge\rho}$，取${f(z)=a_nz^n}$，${g=p-f}$。先在圆周${|z|=R}$上比较大小。

因为${R\ge1}$，低次项都满足${|a_kz^k|\le|a_k|R^{n-1}}$，所以${|g(z)|\le AR^{n-1}}$。分两种情形：

- ${A>0}$时，${|a_n|R\ge|a_n|\rho\ge2A>A}$，于是${|g(z)|<|a_n|R^n=|f(z)|}$。
- ${A=0}$时，${g=0}$，${|g(z)|<|f(z)|}$也成立。

在${|z|<R}$里，$f$的零点只有原点，它是:term[$n$阶零点]{id="math.complex-analysis.order-of-zero"}。由儒歇定理，$p$在${|z|<R}$里恰有$n$个零点，按阶计。多项式的$m$重根正是$m$阶零点（见[零点的阶](lesson:math.complex-analysis.identity-theorem#def-zero-order)），所以这就是重根按重数计的$n$个根。

取${R=\rho}$，这$n$个根都在${|z|<\rho}$里。$R$取得再大，${|z|<R}$里也只有这$n$个。圆周${|z|=\rho}$上又有${|p|\ge|f|-|g|>0}$，没有根。所以${|z|\ge\rho}$处没有根。
:::

为什么有用：求近似根时，只要在一个有限的圆盘里找。重根按重数计，找齐$n$个就可以停了。

[平均值性质与最大模原理](lesson:math.complex-analysis.maximum-modulus)一节第 6 题用$|p|$在圆盘上的最小值，又证过一次代数基本定理。前两种证法只推出「有根」，这里一步数出$n$个。

边界情况：圆周取小了，占上风的可能换成别的项。看$z^2-2$。这时${\rho=4}$，根$\pm\sqrt2$确实在圆盘${|z|<4}$里。在${|z|=1}$上却是常数项占上风：${|z^2|=1<2}$，而常数$-2$没有零点，所以里面没有根。

由此得到一个常用的办法。设在圆周${|z|=r}$上，某一项$a_jz^j$的:term[模]{id="math.complex-analysis.modulus"}大于其余各项的模之和，即

$$
|a_j|r^j>\sum_{k\ne j}|a_k|r^k .
$$

由儒歇定理，$p$在${|z|<r}$里恰有$j$个根，圆周上没有根。在两个圆周上各这样数一次，再相减。得到的就是两个圆周之间的:term[圆环]{id="math.complex-analysis.annulus"}（annulus）里有几个根（例 1）。

不和$a_nz^n$比，换成和另一个多项式比，还能说明多项式的根随系数连续地变，见第 5 题。

## 几何图像

![一个细的圆周绕着中间标着「树」的圆点，是人走的路 f(C)；一条蓝色的闭曲线也绕着这个圆点，是狗走的路 (f+g)(C)，它在左边凹进圆周里面、离树最近，在上、下、右三边伸到圆周外面。四段绿色短线在四个时刻把人（圆周上的圆点）和狗（蓝色曲线上的蓝色圆点）连起来，表示狗绳，右边那一段旁标着「人」「狗」「狗绳」。两条路上的箭头都沿逆时针方向，各绕树一圈。](dog-walk.svg)

$C$是逆时针的单位圆周，${f(z)=2z}$，${g(z)=0.9z^2+0.3}$。

- 细的圆周是人走的路$f(C)$，蓝色曲线是狗走的路${(f+g)(C)}$。
- 四段绿色短线是四个时刻的狗绳，从人（圆周上的圆点）连到狗（蓝色圆点），长度是$|g(z)|$。

$C$上${|g|\le1.2<2=|f|}$。在左边，狗离树（原点）只有$0.8$，比人离得还近。可狗绳总比人到树的距离短，狗绕不到树的另一侧，两条路都绕树一圈。由:term[儒歇定理]{id="math.complex-analysis.rouche-theorem"}，$f+g$和$f$一样，在单位圆里只有一个零点。

## 例题

### 例 1　根落在哪个圆环里

开头的${p(z)=z^5+3z+1}$，在${|z|<1}$里、在:term[圆环]{id="math.complex-analysis.annulus"}${1<|z|<2}$里各有几个根？

**为什么想到这么做**：照讲解末尾的办法，在两个圆周上各数一次。半径变了，占上风的项也会变。单位圆周上是$3z$，${|z|=2}$上$z^5$大得多。

**推导**：先看单位圆周。${|z^5+1|\le2<3=|3z|}$，$3z$在圆里有一个根。由:term[儒歇定理]{id="math.complex-analysis.rouche-theorem"}，$p$在${|z|<1}$里有$1$个根。单位圆周上${|p|\ge3-2>0}$，没有根。

再看${|z|=2}$，那里${|3z+1|\le7<32=|z^5|}$。原点是$z^5$的:term[五阶零点]{id="math.complex-analysis.order-of-zero"}，所以$p$在${|z|<2}$里有五个根。

相减，圆环${1<|z|<2}$里有$4$个根。$p$是五次的，一共就$5$个根。所以它的根一个在单位圆里，其余四个都在这个圆环里。没有解方程，只比了两次大小。

### 例 2　右半平面里的根

方程${z+e^{-z}=2}$在右半平面${\Re z>0}$里有几个根？

**为什么想到这么做**：右半平面里${|e^{-z}|=e^{-\Re z}<1}$，离$2$稍远就比$|z-2|$小。而$z-2$在右半平面里只有一个根$2$。

右半平面无界，不能直接用定理。照[辐角原理](lesson:math.complex-analysis.argument-principle)一节例 1 的办法，先换成一个大的右半圆盘，在它的边界上比较:term[模]{id="math.complex-analysis.modulus"}。

**推导**：取${f(z)=z-2}$，${g(z)=e^{-z}}$。设${\rho>3}$。右半圆盘${|z|<\rho}$、${\Re z>0}$的边界记作$C$，分两段比较：

- 在:term[虚轴]{id="math.complex-analysis.imaginary-axis"}（imaginary axis）那一段上${z=iy}$，${|g|=1<2\le|iy-2|}$。
- 在半圆周上${\Re z\ge0}$，${|g|\le1<\rho-2\le|z-2|}$。

$f$在$C$里面只有一个根$2$。由:term[儒歇定理]{id="math.complex-analysis.rouche-theorem"}，$f+g$在那里也只有一个根。

$\rho$可以任意大，右半平面里的每个根都在某个这样的$C$里面。所以右半平面里只有一个根。

它在哪里？令${\varphi(x)=x+e^{-x}-2}$，则${\varphi(1)=e^{-1}-1<0}$，${\varphi(2)=e^{-2}>0}$。由零点定理（Bolzano's theorem），$(1,2)$里有一个实根，它就是那唯一的根，约是$1.84$。在右半平面里，小小的一项$e^{-z}$只把$2$这个根稍稍挪动了一点，没有添出新的根。

## 常见误区

- 「$C$上${|g|\le|f|}$就够了。」等号会出问题。在单位圆周上取${f(z)=z}$、${g(z)=-z}$，两者的模处处相等。可是$f+g$恒为$0$，零点个数无从谈起。
- 「${|g|<|f|}$要在$C$围成的整块上都成立。」只要求在$C$上成立。讲解开头的${f(z)=3z}$、${g(z)=z^5+1}$，在原点处${|g|=1>0=|f|}$，结论照样成立。
- 「:term[儒歇定理]{id="math.complex-analysis.rouche-theorem"}说明了$f+g$的根在哪里。」它只说个数一样多，不说位置一样。$z^5+3z+1$在单位圆里的根约是$-0.33$，$3z$的根却是原点。要把位置定得更准，可以换更小的圆周或别的曲线去夹。
