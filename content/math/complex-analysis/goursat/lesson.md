---
id: math.complex-analysis.goursat
title: |
  古尔萨定理
goal: |
  知道全纯函数沿三角形边界的积分为零不必假设导数连续，并会用它在圆盘里造出原函数。
prerequisites: [math.complex-analysis.cauchy-theorem, math.analysis.nested-intervals]
minutes: 34
summary: |
  全纯函数沿三角形边界积分为$0$，不必$f'$连续；圆盘里有原函数。
status: reviewed
---

## 这一节要回答的问题

实函数可以处处可导，导数却不连续。例如$x^2\sin\frac1x$，规定它在$0$处取$0$。它的导数在$0$附近来回摆动，没有极限（见[可导性与链式法则的证明](lesson:math.analysis.differentiability)第 8 题）。

:term[柯西积分定理]{id="math.complex-analysis.cauchy-theorem"}（Cauchy's integral theorem，见[同名的一节](lesson:math.complex-analysis.cauchy-theorem#thm-cauchy)）要求$f'$连续。可是:term[全纯]{id="math.complex-analysis.holomorphic-function"}（holomorphic）只要求处处:term[复可导]{id="math.complex-analysis.complex-derivative"}（complex differentiable），没有提导数连不连续。万一有一个全纯函数，它的导数也这样乱摆，那条定理就管不到它。这时沿闭曲线的积分还是$0$吗？

## 讲解

### 古尔萨定理

::anchor{id="thm-goursat"}
**定理（:term[古尔萨定理]{id="math.complex-analysis.goursat-theorem"}，Goursat's theorem）**　设$f$在:term[开集]{id="math.complex-analysis.open-set"}（open set）$D$上:term[全纯]{id="math.complex-analysis.holomorphic-function"}，三角形$T$连同内部都在$D$里，$\partial T$是$T$的边界，取逆时针方向。则${\oint_{\partial T}f(z)\,\dd z=0}$。这里不假设$f'$连续。

读法：只要在每一点都能求导，沿三角形走一圈的积分就是零。导数本身怎样变，不用管。

:::proof
**证明**：记${I=\bigl|\oint_{\partial T}f\,\dd z\bigr|}$。设$T$的周长为$L$，直径（最长的边）为$d$。

第一步，细分。连接三边的中点，把$T$分成四个小三角形，各取逆时针方向。三条中位线上，相邻的两个小三角形各走一遍，方向相反，积分抵消。所以沿$\partial T$的积分，等于沿四个小三角形边界的积分之和。

四个积分里至少有一个，:term[模]{id="math.complex-analysis.modulus"}（modulus）不小于$\frac I4$，否则四个的模加起来小于$I$。把这个小三角形记作$T_1$。对$T_1$重复这个做法，再对$T_2$重复，一直做下去，得到一个套一个的三角形：

$$
T\supset T_1\supset T_2\supset\cdots,\qquad\Bigl|\oint_{\partial T_n}f\,\dd z\Bigr|\ge\frac I{4^n}.
$$

每分一次，边长减半。所以$T_n$的周长是$\frac L{2^n}$，直径是$\frac d{2^n}$。

第二步，找出它们缩向哪一点。取$T_n$的一个顶点$p_n$。$T_n$里各点的:term[实部]{id="math.complex-analysis.real-part"}（real part）组成一个闭区间，$\Re p_n$就在里面。这些闭区间一个套一个，长度不超过$\frac d{2^n}$。

由闭区间套定理（nested interval theorem），$\Re p_n$趋于一个数$x_0$。:term[虚部]{id="math.complex-analysis.imaginary-part"}（imaginary part）同理，$\Im p_n$趋于一个数$y_0$。记${z_0=x_0+iy_0}$，它是$p_n$的极限。

取定$n$。后面的三角形都套在$T_n$里，所以从$p_n$往后，各个顶点都在$T_n$里。$T_n$连同边界是闭的，所以极限$z_0$也在$T_n$里。这对每个$n$都成立。

第三步，在$z_0$附近把$f$换成一次函数。$f$在$z_0$处:term[复可导]{id="math.complex-analysis.complex-derivative"}，由[局部线性近似](lesson:math.complex-analysis.complex-derivative#thm-local-linear)，

$$
f(z)=f(z_0)+f'(z_0)(z-z_0)+\varepsilon(z)(z-z_0),
$$

其中${z\to z_0}$时${\varepsilon(z)\to0}$，并规定${\varepsilon(z_0)=0}$。前两项合起来是一次函数，它是多项式${P(z)=f(z_0)z+\frac12f'(z_0)(z-z_0)^2}$的导数。由[原函数的定理](lesson:math.complex-analysis.cauchy-theorem#thm-antiderivative-integral)，它沿闭曲线的积分是$0$。所以

$$
\oint_{\partial T_n}f\,\dd z=\oint_{\partial T_n}\varepsilon(z)(z-z_0)\,\dd z .
$$

第四步，估计。任给${\eta>0}$，$n$足够大时，${|\varepsilon(z)|<\eta}$在整个小三角形上成立。$z_0$在$T_n$里，所以边界上${|z-z_0|\le\frac d{2^n}}$。由:term[ML 不等式]{id="math.complex-analysis.ml-inequality"}（ML inequality），

$$
\frac I{4^n}\le\Bigl|\oint_{\partial T_n}f\,\dd z\Bigr|\le\eta\cdot\frac d{2^n}\cdot\frac L{2^n}.
$$

两边乘以$4^n$，得${I\le\eta dL}$。$\eta$可以任意小，所以${I=0}$。
:::

为什么想到这么做：积分没法直接估计，就把三角形越分越小，挤到一点$z_0$附近。在那里$f$几乎是一次函数，一次函数沿闭曲线的积分是$0$。剩下的余项（remainder）比$|z-z_0|$小得多。

每分一次，积分的模至少剩下$\frac14$。余项给出的界却比$\frac1{4^n}$小得多，所以原来的积分只能是$0$。整个证明没有用格林公式（Green's theorem），也没有用$f'$连续。

### 允许一个例外点

::anchor{id="thm-goursat-point"}
**定理**　设$f$在:term[开集]{id="math.complex-analysis.open-set"}$D$上连续，在$D$里除一点$p$外都:term[全纯]{id="math.complex-analysis.holomorphic-function"}，三角形$T$连同内部都在$D$里。则${\oint_{\partial T}f\,\dd z=0}$。

读法：有一个点拿不准全不全纯，只要函数在那里连续，结论就不受影响。

:::proof
**证明**：分三种情形。

第一种，$p$不在$T$上，也不在它的内部。$D$去掉$p$仍是开集，$f$在上面全纯。$T$连同内部在这个开集里，由:term[古尔萨定理]{id="math.complex-analysis.goursat-theorem"}即得。

第二种，$p$是$T$的一个顶点。设另两个顶点是$b$、$c$。

在边$[p,b]$上取一点$b'$。在边$[p,c]$上取一点$c'$。两点都靠近$p$。

再连接$b'c'$和$b'c$，就分成了三个三角形。它们是$pb'c'$、$b'bc$和$b'cc'$。后两个不含$p$，积分为$0$。内部的边上，积分两两抵消，所以

$$
\oint_{\partial T}f\,\dd z=\oint_{\partial(pb'c')}f\,\dd z .
$$

$f$在例外点连续，所以$p$附近${|f|\le|f(p)|+1}$。由:term[ML 不等式]{id="math.complex-analysis.ml-inequality"}，右边的:term[模]{id="math.complex-analysis.modulus"}不超过${|f(p)|+1}$乘三角形$pb'c'$的周长。让新取的两点都趋于$p$，周长就趋于$0$。左边和这两点怎样取无关，所以它是$0$。

第三种，$p$在$T$的边上或内部。添几条线段，就能化成第二种，见第 5 题。
:::

为什么需要它：[柯西积分公式](lesson:math.complex-analysis.cauchy-integral-formula)一节要对$\frac{f(\zeta)-f(z)}{\zeta-z}$用这个结论。这个函数在${\zeta=z}$处没有定义，补上值$f'(z)$以后就连续了。可它在那里是不是全纯，还不知道。

边界情况：定理要求$f$在例外点连续，这个条件不能干脆去掉。$\frac1z$在原点补上什么值都不连续。沿把原点围在里面的三角形，取逆时针方向，它的积分是$2\pi i$，不是$0$（见[变形积分路径](lesson:math.complex-analysis.cauchy-theorem#thm-deformation)）。

### 圆盘里的原函数

::anchor{id="thm-disc-antiderivative"}
**定理**　设$\Delta$是:term[开圆盘]{id="math.complex-analysis.open-disc"}（open disc），圆心为$a$，$f$在$\Delta$上连续，并且沿$\Delta$里每个三角形的边界积分为$0$（例如$f$在$\Delta$上:term[全纯]{id="math.complex-analysis.holomorphic-function"}，或者连续、除一点外全纯）。令${F(z)=\int_{[a,z]}f(\zeta)\,\dd\zeta}$，积分沿从$a$到$z$的线段。则$F$在$\Delta$上全纯，${F'=f}$，即$F$是$f$在$\Delta$上的:term[原函数]{id="math.complex-analysis.antiderivative"}（antiderivative），因而沿$\Delta$里任何分段光滑（piecewise smooth）的闭曲线，${\oint f\,\dd z=0}$。

读法：在圆盘里，从圆心沿直线积分到$z$，得到的函数就是原函数。

:::proof
**证明**：设$z$、$z+h$是$\Delta$里不同的两点。看以$a$、$z$、$z+h$为顶点的三角形。圆盘里任意两点间的线段都在圆盘里，所以这个三角形连同内部都在$\Delta$里。

沿它边界的积分为$0$。三点共线时，三角形退化成线段，来回抵消，积分也是$0$。把三条边分开写，就是

$$
F(z+h)-F(z)=\int_{[z,z+h]}f(\zeta)\,\dd\zeta .
$$

又${\int_{[z,z+h]}\dd\zeta=h}$，所以

$$
\frac{F(z+h)-F(z)}h-f(z)=\frac1h\int_{[z,z+h]}\bigl(f(\zeta)-f(z)\bigr)\,\dd\zeta .
$$

线段$[z,z+h]$的长度是$|h|$。由:term[ML 不等式]{id="math.complex-analysis.ml-inequality"}，右边的:term[模]{id="math.complex-analysis.modulus"}不超过$|f(\zeta)-f(z)|$在这条线段上的最大值。$f$连续，所以${h\to0}$时它趋于$0$。这就是${F'(z)=f(z)}$。

有了原函数，由[原函数的定理](lesson:math.complex-analysis.cauchy-theorem#thm-antiderivative-integral)，沿$\Delta$里任何分段光滑的闭曲线，积分都是$0$。
:::

为什么有用：开头的问题在圆盘里有了答案。全纯函数在圆盘里沿任何分段光滑的闭曲线积分，结果都是$0$，不管$f'$连不连续。圆盘上的:term[柯西积分定理]{id="math.complex-analysis.cauchy-theorem"}，从此不用再带这个附加条件。

边界情况：定理是对圆盘说的，换成别的:term[区域]{id="math.complex-analysis.domain"}（domain）就不一定成立。$\frac1z$在去掉原点的平面上全纯，在那里却没有原函数（见[原函数的定理](lesson:math.complex-analysis.cauchy-theorem#thm-antiderivative-integral)后面的边界情况）。上面的证明为什么搬不过去，见第 6 题。

## 几何图像

![一个大三角形 T₀，三边中点的连线把它分成四个小三角形，其中右下的一个 T₁ 涂成浅蓝色；T₁ 又被绿色的中点连线分成四个更小的三角形，其中上面的一个 T₂ 涂得更深。](subdivide.svg)

图里的$T_0$就是证明里的$T$。连接三边的中点，把它分成四个。积分的:term[模]{id="math.complex-analysis.modulus"}最大的那个作$T_1$，涂成浅蓝色。$T_1$再用绿色的中位线分成四个，选出$T_2$，颜色深一些。

一直分下去，三角形缩向一点$z_0$。每分一次，周长减半，积分的模至少剩下上一个的$\frac14$。

## 例题

### 例 1　条件不能少

三角形$T$的顶点是原点、$1$和$i$，边界取逆时针方向。求${\oint_{\partial T}\bar z\,\dd z}$。

**为什么想到这么做**：$\bar z$不:term[全纯]{id="math.complex-analysis.holomorphic-function"}，结果不必是$0$，只能直接算。三条边都是线段，分别写出参数，${0\le t\le1}$。

**推导**：从$0$到$1$，取${z=t}$，积分是

$$
\int_0^1t\,\dd t=\frac12 .
$$

从$1$到$i$，取${z=1+t(i-1)}$。这时${\bar z=1-t-it}$，${z'(t)=i-1}$，积分是

$$
\int_0^1(1-t-it)(i-1)\,\dd t=\int_0^1(i-1+2t)\,\dd t=i .
$$

从$i$到$0$，取${z=i(1-t)}$。这时${\bar z=-i(1-t)}$，${z'(t)=-i}$，积分是

$$
\int_0^1(-i)(1-t)(-i)\,\dd t=-\int_0^1(1-t)\,\dd t=-\frac12 .
$$

三段相加，${\oint_{\partial T}\bar z\,\dd z=i}$，不是$0$。$\bar z$的:term[实部]{id="math.complex-analysis.real-part"}$x$、:term[虚部]{id="math.complex-analysis.imaginary-part"}$-y$都是最简单的一次函数，缺的只是:term[复可导]{id="math.complex-analysis.complex-derivative"}。所以:term[古尔萨定理]{id="math.complex-analysis.goursat-theorem"}里「全纯」这个条件不能去掉。

### 例 2　看起来不全纯的点

设${z\ne0}$时${f(z)=\frac{\sin z}z}$，并规定${f(0)=1}$。求${\oint_{|z|=1}f(z)\,\dd z}$。

**为什么想到这么做**：$f$在原点以外都:term[全纯]{id="math.complex-analysis.holomorphic-function"}，可疑的只有原点。只要$f$在原点连续，就能用允许一个例外点的定理，再在圆盘里造出:term[原函数]{id="math.complex-analysis.antiderivative"}。

**推导**：把$\frac{\sin z}z$看成差商，

$$
\frac{\sin z}z=\frac{\sin z-\sin0}{z-0}.
$$

${z\to0}$时，它趋于$\sin z$在原点的导数，也就是${\cos0=1}$。这正好等于$f(0)$，所以$f$在原点连续。

取:term[开圆盘]{id="math.complex-analysis.open-disc"}${|z|<2}$，单位圆整个在里面。$f$在这个圆盘上连续，除$0$外全纯。由允许一个例外点的定理，它沿圆盘里每个三角形的边界积分为$0$。再由圆盘里的原函数的定理，它沿单位圆的积分是$0$。

分母在圆心处为零，积分却照样是零，和处处全纯的函数一样。以后会知道，$f$在$0$处其实也全纯。

## 常见误区

- 「:term[古尔萨定理]{id="math.complex-analysis.goursat-theorem"}只是:term[柯西积分定理]{id="math.complex-analysis.cauchy-theorem"}换了个证法。」它去掉了$f'$连续这个条件。[柯西积分公式](lesson:math.complex-analysis.cauchy-integral-formula)一节要对任意的:term[全纯函数]{id="math.complex-analysis.holomorphic-function"}用它，那时还不知道$f'$连不连续。
- 「沿三角形的积分都为$0$，就一定有:term[原函数]{id="math.complex-analysis.antiderivative"}。」定理说的是圆盘。换成去掉原点的平面，三角形连同内部都在里面时，$\frac1z$沿它的积分是$0$。可$\frac1z$在那里没有原函数。
- 「例外点处$f$怎样都行。」定理要求$f$在例外点连续，只在别处全纯不够。要是原点也能当$\frac1z$的例外点，它在圆盘${|z|<2}$里就有原函数。沿单位圆的积分就该是$0$，可实际是$2\pi i$。
