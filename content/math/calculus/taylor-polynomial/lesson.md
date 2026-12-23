---
id: math.calculus.taylor-polynomial
title: |
  泰勒公式
goal: |
  会写出函数在一点的泰勒多项式，知道它和函数只差一个比$(x-a)^n$高阶的无穷小。
prerequisites: [math.calculus.lhopital, math.calculus.higher-derivatives, math.calculus.infinitesimal-orders]
minutes: 27
summary: |
  $f$在$a$处$n$阶可导，则${x\to a}$时$f(x)=\sum_{k=0}^n\frac{f^{(k)}(a)}{k!}(x-a)^k+o\bigl((x-a)^n\bigr)$。
status: reviewed
---

## 这一节要回答的问题

正弦是用圆或三角形定义的。不画圆，不量角，只用加减乘除，能算出$1$弧度的正弦吗？拿下面这个式子试一试：

$$
1-\frac{1^3}6+\frac{1^5}{120}=0.84166\cdots .
$$

计算器给出${\sin1=0.84147\cdots}$。只算了三项，两者只差$0.0002$。

把$1$换成$x$，就是多项式$x-\frac{x^3}6+\frac{x^5}{120}$。它从哪里来？$6$和$120$这两个数，和圆有什么关系？

## 讲解

### 泰勒多项式

$x$很小时，${\cos x\approx1}$。这是用$y=\cos x$在$0$处的:term[切线]{id="math.calculus.tangent-line"}（tangent line）${y=1}$代替曲线。可$\cos0.3$约是$0.9553$，切线给出$1$，差得不少。

切线在切点处的值、斜率都和曲线相同。想要更准，就再加一项$cx^2$，让:term[二阶导数]{id="math.calculus.second-derivative"}（second derivative）也相同。

$1+cx^2$的二阶导数是$2c$。$\cos x$在$0$处的二阶导数是$-1$。所以${c=-\frac12}$。

这样得到$1-\frac{x^2}2$。${x=0.3}$时它是$0.955$，误差只有$0.0003$多一点。

一般的$f$、一般的点$a$，也照这个办法做。让两者在这一点的值和前$n$阶:term[导数]{id="math.calculus.derivative"}（derivative）都相同，$(x-a)^k$的系数就得是$\frac{f^{(k)}(a)}{k!}$。${a=0}$的情形，见[高阶导数](lesson:math.calculus.higher-derivatives)第 8 题。把$x$换成$x-a$，道理一样。

::anchor{id="def-taylor-polynomial"}
设$f$在$a$处$n$阶:term[可导]{id="math.calculus.differentiable"}（differentiable）。多项式$T_n(x)=\sum_{k=0}^n\frac{f^{(k)}(a)}{k!}(x-a)^k$叫作$f$在$a$处的$n$阶:term[泰勒多项式]{id="math.calculus.taylor-polynomial"}（Taylor polynomial）；$a=0$时，也叫:term[麦克劳林多项式]{id="math.calculus.maclaurin-polynomial"}（Maclaurin polynomial）。

写开就是

$$
T_n(x)=f(a)+f'(a)(x-a)+\frac{f''(a)}{2!}(x-a)^2+\cdots+\frac{f^{(n)}(a)}{n!}(x-a)^n.
$$

读法：用一个多项式去贴一条曲线。在$a$这一点，让两者的高度相同、斜率相同、弯曲的快慢相同，一直对到第$n$阶。

为什么这样定义：在$a$处，$T_n$的值和前$n$阶导数都和原来的函数一样。次数不超过$n$的多项式里，只有它做得到。${n=1}$时，它就是切线。

为什么要除以阶乘：$(x-a)^k$求$k$次导，得到$k!$。先除掉它，第$k$阶导数才正好是$f^{(k)}(a)$。

边界情况有两种：

- $f$要在$a$处$n$阶可导。$|x|$在$0$处不可导，连一阶的泰勒多项式都没有。
- $f$本身是次数不超过$n$的多项式时，$T_n$就是它自己。

### 常见函数的麦克劳林多项式

先求各阶:term[导数]{id="math.calculus.derivative"}在$0$处的值，再除以$k!$，就得到:term[麦克劳林多项式]{id="math.calculus.maclaurin-polynomial"}的系数。五个常见函数的导数是：

| 函数 | $k$阶导数 | 在$0$处的值 |
| --- | --- | --- |
| $e^x$ | $e^x$ | 都是$1$ |
| $\sin x$ | $\sin\bigl(x+\frac{k\pi}2\bigr)$ | 从${k=0}$起，$0,1,0,-1$循环 |
| $\cos x$ | $\cos\bigl(x+\frac{k\pi}2\bigr)$ | 从${k=0}$起，$1,0,-1,0$循环 |
| $\ln(1+x)$（${k\ge1}$） | $\frac{(-1)^{k-1}(k-1)!}{(1+x)^k}$ | $(-1)^{k-1}(k-1)!$ |
| $(1+x)^\alpha$（${k\ge1}$） | $\alpha(\alpha-1)\cdots(\alpha-k+1)(1+x)^{\alpha-k}$ | $\alpha(\alpha-1)\cdots(\alpha-k+1)$ |

前四行见[高阶导数](lesson:math.calculus.higher-derivatives)。最后一行照幂函数的公式，一次一次求导就得到。五个函数的展开，列在下一部分的末尾。

$\sin x$的偶数阶导数在$0$处都是$0$，所以它只有奇次项。同理，$\cos x$只有偶次项。这样一来，$\sin x$的$T_5$和$T_6$是同一个多项式。一般地，$T_{2m+1}$和$T_{2m+2}$相同。

开头的式子就是$\sin x$的$T_5$：

$$
T_5(x)=x-\frac{x^3}{3!}+\frac{x^5}{5!}=x-\frac{x^3}6+\frac{x^5}{120}.
$$

分母是$3!$和$5!$，只和求导的次数有关，和圆没有关系。圆的那一份，都在$0,1,0,-1$这几个导数值里。${(\sin x)'=\cos x}$是靠圆推出来的，推出来以后，就不用再画圆了。

$\alpha$是正整数时，$(1+x)^\alpha$的展开取到$\alpha$阶，就是二项式展开（binomial expansion）。$\alpha$不是正整数时，麦克劳林多项式照样存在。${\alpha=-\frac12}$时，前两项是$1-\frac x2$。

### 带佩亚诺余项的泰勒公式

::anchor{id="def-remainder"}
$R_n(x)=f(x)-T_n(x)$叫作$f$在$a$处的$n$阶:term[余项]{id="math.calculus.remainder"}（remainder），它就是用$T_n(x)$近似$f(x)$的误差。

读法：余项就是真正的值减去近似的值，还差多少。余项为正，说明近似得小了。

::anchor{id="thm-peano"}
**定理**　设$n$是正整数，$f$在$a$处$n$阶:term[可导]{id="math.calculus.differentiable"}，则$x\to a$时$R_n(x)=o\bigl((x-a)^n\bigr)$，即$f(x)=T_n(x)+o\bigl((x-a)^n\bigr)$。这个等式叫作带:term[佩亚诺余项]{id="math.calculus.peano-remainder"}（Peano remainder）的:term[泰勒公式]{id="math.calculus.taylor-formula"}（Taylor's formula），$o\bigl((x-a)^n\bigr)$就是佩亚诺余项。

读法：$x$趋于$a$时，误差趋于零，而且比$(x-a)^n$还要快得多。

道理：$T_n$和$f$在展开点处的值相同，直到$n$阶的:term[导数]{id="math.calculus.derivative"}也都相同。所以$R_n$和它的前$n$阶导数，在那里都是零。要证的是$\frac{R_n(x)}{(x-a)^n}$趋于$0$，它是:term[$\frac00$型]{id="math.calculus.zero-over-zero"}（indeterminate form 0/0）。

$n$阶导数在$a$处存在，附近就有直到$n-1$阶的导数。于是可以接连用$n-1$次:term[洛必达法则]{id="math.calculus.lhopital-rule"}（L'Hôpital's rule）。分子变成$R_n^{(n-1)}(x)$，分母变成$n!\,(x-a)$。

最后一步不能再用法则，因为$f^{(n)}$在$a$以外可能不存在。改用导数的定义。$R_n^{(n-1)}(a)$是$0$，所以${x\to a}$时

$$
\frac{R_n^{(n-1)}(x)}{n!\,(x-a)}=\frac1{n!}\cdot\frac{R_n^{(n-1)}(x)-R_n^{(n-1)}(a)}{x-a}\to\frac{R_n^{(n)}(a)}{n!}=0 .
$$

为什么有用：误差是比$(x-a)^n$:term[高阶的无穷小]{id="math.calculus.higher-order-infinitesimal"}（higher-order infinitesimal）。$n$取得越大，对误差的保证就越强。[无穷小的比较](lesson:math.calculus.infinitesimal-orders)里的两个式子，都是它的特例：

$$
\sin x=x+o(x),\qquad 1-\cos x=\frac12x^2+o(x^2).
$$

边界情况：定理只说${x\to a}$时的情形，不说某个固定的$x$处误差多大。开头的$0.0002$，是和计算器比出来的。不靠计算器，也想知道误差最多有多大，得用:term[拉格朗日余项]{id="math.calculus.lagrange-remainder"}（Lagrange remainder，见[泰勒公式的余项与误差估计](lesson:math.calculus.taylor-remainder)）。

五个常见函数在$0$处的展开（$x\to0$）：

$$
\begin{aligned}
e^x&=1+x+\frac{x^2}{2!}+\cdots+\frac{x^n}{n!}+o(x^n),\\
\sin x&=x-\frac{x^3}{3!}+\frac{x^5}{5!}-\cdots+(-1)^m\frac{x^{2m+1}}{(2m+1)!}+o(x^{2m+2}),\\
\cos x&=1-\frac{x^2}{2!}+\frac{x^4}{4!}-\cdots+(-1)^m\frac{x^{2m}}{(2m)!}+o(x^{2m+1}),\\
\ln(1+x)&=x-\frac{x^2}2+\frac{x^3}3-\cdots+(-1)^{n-1}\frac{x^n}n+o(x^n),\\
(1+x)^\alpha&=1+\alpha x+\frac{\alpha(\alpha-1)}{2!}x^2+\cdots+\frac{\alpha(\alpha-1)\cdots(\alpha-n+1)}{n!}x^n+o(x^n).
\end{aligned}
$$

$\sin x$只写到$2m+1$次，余项却是$o(x^{2m+2})$，因为多取一阶，多项式不变。$\cos x$同理。

这些式子里的$x$，可以换成别的量$u$。条件是$u$趋于$0$，并且在附近不等于$0$。余项还是比$u^n$高阶的:term[无穷小]{id="math.calculus.infinitesimal"}（infinitesimal）。例如取${u=x^2}$，$o(u^2)$就是$o(x^4)$，所以

$$
\ln(1+x^2)=x^2-\frac{x^4}2+o(x^4).
$$

右边的多项式，正是$\ln(1+x^2)$的四阶:term[麦克劳林多项式]{id="math.calculus.maclaurin-polynomial"}。为什么代出来的一定是它，见[用泰勒公式求极限](lesson:math.calculus.taylor-limits#thm-taylor-unique)。

$u$也可以跟着正整数$N$变。${N\to\infty}$时取${u=\frac1N}$，

$$
\ln\Bigl(1+\frac1N\Bigr)=\frac1N-\frac1{2N^2}+o\Bigl(\frac1{N^2}\Bigr).
$$

两边乘以$N$，得

$$
N\ln\Bigl(1+\frac1N\Bigr)=1-\frac1{2N}+o\Bigl(\frac1N\Bigr).
$$

## 几何图像

:::anim{component="function-plot"}
range: { x: [-4, 4], y: [-2, 8] }
functions:
  - expr: "exp(x)"
    label: |
      $y=e^x$
  - expr: "exp(a) * sum(k, 0, m, prod(j, 1, k, (x - a)/j))"
    label: |
      $e^x$在$a$处的$m$阶泰勒多项式
points:
  - { x: "a", y: "exp(a)" }
sliders:
  - name: m
    min: 1
    max: 8
    step: 1
    default: 2
    label: |
      阶数$m$
  - name: a
    min: -2
    max: 2
    step: 0.1
    default: 0
    label: |
      展开点$a$
:::

蓝色是$e^x$，橙色是它在$a$处的$m$阶:term[泰勒多项式]{id="math.calculus.taylor-polynomial"}。

先拖动$m$。$m$加大，橙色曲线在$a$附近贴得更紧，看上去贴住的范围也更宽。离$a$远了，它还是会离开$e^x$。

再拖动$a$，圆点跟着在蓝色曲线上移动。橙色曲线总是贴着圆点附近的那一段。

## 例题

### 例 1　在$a\ne0$处展开

写出$\sqrt[3]x$在$8$处的二阶:term[泰勒多项式]{id="math.calculus.taylor-polynomial"}，并用它近似$\sqrt[3]9$。

**为什么想到这么做**：$9$离$8$近，${\sqrt[3]8=2}$又好算。在$8$处展开，$x-8$只有$1$。二次项在:term[切线]{id="math.calculus.tangent-line"}的基础上，再修正一步。

**推导**：先求导，

$$
f(x)=x^{\frac13},\qquad f'(x)=\frac13x^{-\frac23},\qquad f''(x)=-\frac29x^{-\frac53}.
$$

代入$8$，三个值是

$$
f(8)=2,\qquad f'(8)=\frac1{12},\qquad f''(8)=-\frac1{144}.
$$

二次项的系数还要除以$2!$，所以

$$
T_2(x)=2+\frac{x-8}{12}-\frac{(x-8)^2}{288}.
$$

取${x=9}$，${T_2(9)=2+\frac1{12}-\frac1{288}\approx2.07986}$。准确的值是${\sqrt[3]9=2.08008\cdots}$。

只用切线，得到的是$2.08333$，误差约$0.0032$。加上二次项，误差约$0.0002$，不到原来的十分之一。多做的只是求一次导，再算一个分数。

### 例 2　驻点处的符号

设$f$在$a$处二阶:term[可导]{id="math.calculus.differentiable"}。又设${f'(a)=0}$，${f''(a)>0}$。说明$a$是极小值点。

**为什么想到这么做**：${f'(a)=0}$，:term[泰勒公式]{id="math.calculus.taylor-formula"}里没有一次项。$f(x)-f(a)$的主要部分就是二次项，它在$a$的两侧都是正的。

**推导**：由带:term[佩亚诺余项]{id="math.calculus.peano-remainder"}的泰勒公式，

$$
\begin{aligned}
f(x)-f(a)&=\frac{f''(a)}2(x-a)^2+o\bigl((x-a)^2\bigr)\\
&=(x-a)^2\Bigl[\frac{f''(a)}2+\varepsilon(x)\Bigr],
\end{aligned}
$$

其中${x\to a}$时${\varepsilon(x)\to0}$。

方括号趋于正数$\frac{f''(a)}2$，所以$x$离$a$很近时，它是正的。这时只要${x\ne a}$，就有${f(x)>f(a)}$。所以$a$是:term[极值点]{id="math.calculus.extremum-point"}（extremum point），而且是极小值点。

这就是:term[二阶导数判别法]{id="math.calculus.second-derivative-test"}（second derivative test，见[凹凸性与拐点](lesson:math.calculus.concavity)）。换成泰勒公式来看，道理很直白。在这一点附近，曲线像一条开口朝上的抛物线，这一点就是它的底。多变量微积分判断:term[极值]{id="math.calculus.local-extremum"}（local extremum），看的也是展开式里的二次项。

## 常见误区

- 「:term[泰勒多项式]{id="math.calculus.taylor-polynomial"}的系数是$f^{(k)}(a)$。」漏了$k!$。$e^x$的麦克劳林多项式里，二次项是$\frac{x^2}2$，不是$x^2$。
- 「阶数越高，$T_n$在哪里都越准。」:term[佩亚诺余项]{id="math.calculus.peano-remainder"}只管${x\to a}$。例如$\sin5$约是$-0.96$。用$\sin x$的麦克劳林多项式去算，一阶的给出$5$，三阶的给出约$-15.8$，差得更远了。
- 「$(1+x)^\alpha$的展开只对正整数$\alpha$成立。」那是二项式定理（binomial theorem）。$\alpha$是任何实数，带佩亚诺余项的展开都成立，比如$\sqrt{1+x}=1+\frac x2-\frac{x^2}8+o(x^2)$。
