---
id: math.analysis.gamma-function
title: |
  伽马函数
goal: |
  会用积分定义伽马函数，推出$\Gamma(x+1)=x\Gamma(x)$和$\Gamma(\frac{1}{2})=\sqrt{\pi}$，并用它计算$\int_0^{\infty}x^ne^{-x}\dd x$这类积分。
prerequisites: [math.analysis.parameter-integrals, math.calculus.improper-unbounded, math.calculus.integration-by-parts, math.calculus.substitution]
minutes: 22
summary: |
  $\Gamma(x)=\int_0^\infty t^{x-1}e^{-t}\dd t$把阶乘推广到正实数：$\Gamma(n+1)=n!$。
status: reviewed
---

## 这一节要回答的问题

$3$的阶乘是${3\times2\times1=6}$。那$\frac12$的阶乘是多少？阶乘是从$1$一路乘到$n$，$n$不是整数，这话听上去就没有意思。

可有的计算器肯算。在 Windows 自带的科学型计算器里输入$0.5$，按阶乘键，得到的约是$0.8862$。把它平方，再乘$4$，约是$3.14$，像是$\pi$。

计算器算的是什么？几个整数连乘，又怎么会乘出$\pi$来？1729 年，欧拉（Leonhard Euler）写信给哥德巴赫（Christian Goldbach），谈的就是怎样把阶乘推广到分数。$\frac12$处的$\pi$，他那时就算出来了。

## 讲解

### 伽马函数的定义

先把阶乘写成别的样子。用分部积分（integration by parts）可以算出

$$
\begin{aligned}
\int_0^\infty e^{-t}\dd t&=1,&\int_0^\infty te^{-t}\dd t&=1,\\
\int_0^\infty t^2e^{-t}\dd t&=2,&\int_0^\infty t^3e^{-t}\dd t&=6 .
\end{aligned}
$$

$t$的指数是$n$时，积分是$n!$，后面的定理 2 会证。右边的$n$只能是整数，左边的指数却可以换成别的实数。这样就得到一个新的函数。

::anchor{id="def-gamma"}
对$x>0$，令$\Gamma(x)=\int_0^\infty t^{x-1}e^{-t}\dd t$，这个:term[含参变量积分]{id="math.analysis.parameter-integral"}（integral depending on a parameter）叫作:term[伽马函数]{id="math.analysis.gamma-function"}（gamma function）。

读法：曲线${y=t^{x-1}e^{-t}}$和$t$轴之间，从$0$到无穷远的面积。换一个$x$，曲线变了，面积也跟着变。

::anchor{id="thm-gamma-converges"}
**定理 1**　$x>0$时这个反常积分（improper integral）收敛（convergent），$x\le0$时发散（divergent）。

读法：远处有$e^{-t}$压着，总没有问题。能不能积，只看$0$附近冲得有多快。

:::proof
**证明**：拆成$\int_0^1$和$\int_1^\infty$两段。先设${x>0}$。

在$(0,1]$上${0<t^{x-1}e^{-t}\le t^{x-1}}$，而${\int_0^1t^{x-1}\dd t=\frac1x}$。所以第一段收敛。

再看$[1,+\infty)$。取一个整数${m\ge x+1}$。由[微分中值定理](lesson:math.calculus.mean-value-theorem)第 5 题的${e^u\ge1+u}$，得${e^{t/m}>\frac tm}$。两边取$m$次方，得${t^me^{-t}<m^m}$。

记${K=m^m}$。${t\ge1}$时${t^{x+1}\le t^m}$，所以

$$
t^{x+1}e^{-t}<K,\qquad\text{即}\quad t^{x-1}e^{-t}<\frac{K}{t^2} .
$$

和$\frac1{t^2}$比较，第二段也收敛。

最后设${x\le0}$。在$(0,1]$上${t^{x-1}e^{-t}\ge e^{-1}t^{-1}}$，而$\int_0^1\frac{\dd t}{t}$发散。所以整个积分发散。
:::

为什么这样定义：指数写成$x-1$而不是$x$，是历史上勒让德（Adrien-Marie Legendre）定下的记号。代价是错开一位，${\Gamma(n)=(n-1)!}$。好处是有些公式更整齐，比如第 6 题里贝塔函数（beta function）的公式。

边界情况：${x\to0^+}$时，

$$
\Gamma(x)\ge\int_0^1t^{x-1}e^{-1}\dd t=\frac{1}{ex}\to+\infty .
$$

所以$\Gamma$在$0$处没有定义，也没有办法补上一个值使它:term[连续]{id="math.analysis.continuous-function"}（continuous）。

### 递推公式

::anchor{id="thm-gamma-recursion"}
**定理 2**　$x>0$时$\Gamma(x+1)=x\Gamma(x)$；$\Gamma(1)=1$；因此正整数$n$满足$\Gamma(n+1)=n!$。

读法：自变量加$1$，函数值就乘上原来的自变量。阶乘的规律${n!=n\cdot(n-1)!}$，对正实数照样成立。

:::proof
**证明**：由乘积的求导法则，${\bigl(t^xe^{-t}\bigr)'=xt^{x-1}e^{-t}-t^xe^{-t}}$。设${0<\varepsilon<1<A}$，在$[\varepsilon,A]$上用:term[牛顿-莱布尼茨公式]{id="math.analysis.newton-leibniz-formula"}（Newton-Leibniz formula），

$$
A^xe^{-A}-\varepsilon^xe^{-\varepsilon}=x\int_\varepsilon^At^{x-1}e^{-t}\dd t-\int_\varepsilon^At^xe^{-t}\dd t .
$$

令${\varepsilon\to0^+}$，${A\to+\infty}$。${x>0}$，所以${\varepsilon^xe^{-\varepsilon}\to0}$。由定理 1 的证明，${A^xe^{-A}<\frac KA\to0}$。左边趋于$0$，于是${0=x\Gamma(x)-\Gamma(x+1)}$。

又${\Gamma(1)=\int_0^\infty e^{-t}\dd t=1}$。由数学归纳法（mathematical induction），${\Gamma(n+1)=n\Gamma(n)=\cdots=n!}$。
:::

为什么想到这么做：这就是分部积分，见[分部积分法](lesson:math.calculus.integration-by-parts#thm-parts-definite)。把$t^x$求导，幂次降一。把$e^{-t}$积分，只差一个负号。$x$是不是整数，在这里没有关系。

反复用定理 2，就能把${x>1}$处的值一步步降下来，最后化成$\Gamma(x')$乘一串因子，${0<x'\le1}$。

### $\Gamma(\frac12)$

::anchor{id="thm-gamma-half"}
**定理 3**　$\Gamma\bigl(\frac12\bigr)=\sqrt\pi$。

读法：这块面积，和钟形曲线${y=e^{-u^2}}$下的整块面积一样大。

:::proof
**证明**：换元（substitution）${t=u^2}$，${u>0}$。先在$[\varepsilon,A]$上换元再取极限，换元公式见[换元积分法](lesson:math.calculus.substitution#thm-substitution-definite)。${\dd t=2u\dd u}$，所以

$$
\begin{aligned}
\Gamma\Bigl(\frac12\Bigr)&=\int_0^\infty t^{-1/2}e^{-t}\dd t=\int_0^\infty\frac1ue^{-u^2}\cdot2u\dd u\\
&=2\int_0^\infty e^{-u^2}\dd u=\int_{-\infty}^\infty e^{-u^2}\dd u .
\end{aligned}
$$

最后一步是因为$e^{-u^2}$是偶函数（even function）。由[极坐标下的二重积分](lesson:math.vector-calculus.polar-double-integrals#thm-gaussian)，右边等于$\sqrt\pi$。
:::

再用定理 2，${\Gamma\bigl(\frac32\bigr)=\frac12\sqrt\pi}$，${\Gamma\bigl(\frac52\bigr)=\frac32\cdot\frac12\sqrt\pi}$，依此类推。$\frac12$加上自然数，这些点处的值都是$\sqrt\pi$的有理数倍。

现在回答开头的问题。${n!=\Gamma(n+1)}$，右边对$\frac12$也有意义。计算器给出的就是${\Gamma\bigl(\frac32\bigr)=\frac{\sqrt\pi}2\approx0.8862}$，它的平方乘$4$正好是$\pi$。

$\pi$不是几个整数乘出来的。阶乘推广以后是积分，换元得到$e^{-u^2}$。它的积分要到平面上用极坐标去算，圆就在那里进来了。

### 可导性

::anchor{id="thm-gamma-smooth"}
**定理 4**　$\Gamma$在$(0,+\infty)$上:term[可导]{id="math.analysis.differentiable-function"}（differentiable），$\Gamma'(x)=\int_0^\infty t^{x-1}\ln t\,e^{-t}\dd t$。

读法：求导可以直接搬进积分号里。$t^{x-1}$对$x$求导，多出一个因子$\ln t$。

:::proof
**证明**：任取$x$所在的一段$[c,d]$，${0<c<d}$。把$\Gamma$拆成$\int_1^\infty$和$\int_0^1$。下面用[含参变量积分](lesson:math.analysis.parameter-integrals#thm-leibniz-improper)的定理 4。这里$t$是积分变量，$x$是参变量。

第一段。被积函数对$x$的偏导数是$t^{x-1}\ln t\,e^{-t}$。${t\ge1}$时${0\le\ln t\le t}$，所以

$$
0\le t^{x-1}\ln t\,e^{-t}\le t^xe^{-t}\le t^de^{-t} .
$$

由定理 1，$\int_1^\infty t^de^{-t}\dd t$收敛。所以这一段可以:term[积分号下求导]{id="math.analysis.differentiation-under-integral"}（differentiation under the integral sign）。

第二段。换元${t=\frac1s}$，

$$
\int_0^1t^{x-1}e^{-t}\dd t=\int_1^\infty s^{-x-1}e^{-1/s}\dd s .
$$

右边的被积函数对$x$的偏导数是$-s^{-x-1}\ln s\,e^{-1/s}$，绝对值不超过$s^{-c-1}\ln s$。又${\ln s=\frac2c\ln s^{c/2}\le\frac2cs^{c/2}}$，所以它不超过$\frac2cs^{-1-c/2}$。指数比$-1$小，积分收敛，这一段也可以求导。

换回$t$，第二段的导数是$\int_0^1t^{x-1}\ln t\,e^{-t}\dd t$。两段合起来，就是要证的式子。
:::

为什么想到这么做：含参变量积分的定理 4 只管$[a,+\infty)$这种区间。$\int_0^1$的麻烦在${t=0}$附近，换元${t=\frac1s}$把它搬到了无穷远处。

可导的函数一定:term[连续]{id="math.analysis.continuous-function"}，所以$\Gamma$是连续函数。再求一次导会得到什么，见第 5 题。

## 几何图像

:::anim{component="function-plot"}
range: { x: [0, 12], y: [0, 1.5] }
functions:
  - expr: "x^(s - 1) * exp(-x)"
    label: |
      被积函数$y=x^{s-1}e^{-x}$
sliders:
  - name: s
    min: 0.3
    max: 4
    step: 0.1
    default: 2.5
    label: |
      $s$
:::

图里的曲线是${y=x^{s-1}e^{-x}}$。它和横轴之间（${x>0}$）的面积，就是$\Gamma(s)$。拖动$s$：

- ${s<1}$时，曲线在${x=0}$附近无界，冲出画面。面积却仍然有限（定理 1）。
- ${s=1}$时，曲线就是$e^{-x}$，从高度$1$一路下降。
- ${s>1}$时，曲线是一个鼓包。最高点在${x=s-1}$，高度是$\bigl(\frac{s-1}{e}\bigr)^{s-1}$。

$s$越大，鼓包越往右，高度却先降后升。${s=1.1}$时高约$0.72$。${s=2}$时降到最低，是${\frac1e\approx0.37}$。再往后又越来越高，${s=4}$时约是$1.34$。

![y = Γ(x) 的图像：在 x = 1, 2, 3, 4 处分别等于 0!、1!、2!、3!，在 x = 1/2 处等于 √π；最小值点约在 (1.46, 0.89)；x 趋于 0 时 Γ 趋于无穷](gamma-curve.svg)

:term[伽马函数]{id="math.analysis.gamma-function"}在正整数$n$处等于$(n-1)!$，把阶乘连成了一条光滑曲线。${\Gamma\bigl(\frac12\bigr)=\sqrt\pi\approx1.77}$。曲线在$(1,2)$里有最低点，${x\to0^+}$时冲向无穷。

## 例题

### 例 1　把积分化成伽马函数

用:term[伽马函数]{id="math.analysis.gamma-function"}表示$\int_0^\infty e^{-x^3}\dd x$。

**为什么想到这么做**：$\Gamma$的被积函数里是$e^{-t}$，这里是$e^{-x^3}$。换元${t=x^3}$就能凑成那个样子，$\dd x$里多出来的是$t$的幂。

**推导**：令${t=x^3}$，则${x=t^{1/3}}$，${\dd x=\frac13t^{-2/3}\dd t}$。所以

$$
\int_0^\infty e^{-x^3}\dd x=\frac13\int_0^\infty t^{-2/3}e^{-t}\dd t=\frac13\Gamma\Bigl(\frac13\Bigr) .
$$

由定理 2，它也等于${\Gamma\bigl(\frac43\bigr)\approx0.893}$。

$\Gamma\bigl(\frac13\bigr)$不像$\Gamma\bigl(\frac12\bigr)$那样能用$\pi$写出来。已经证明，从$\pi$和整数出发，只用加减乘除和开方，得不到它。这是定理，这里不证。所以伽马函数在这里省不掉，答案写成$\Gamma\bigl(\frac43\bigr)$，就算写完了。

### 例 2　用伽马函数再算一次$\int_0^\infty x^2e^{-x^2}\dd x$

用:term[伽马函数]{id="math.analysis.gamma-function"}计算$\int_0^\infty x^2e^{-x^2}\dd x$。

**为什么想到这么做**：[含参变量积分](lesson:math.analysis.parameter-integrals)的例 2 用:term[积分号下求导]{id="math.analysis.differentiation-under-integral"}算过这个积分（${a=1}$）。这里换一条路，换元${t=x^2}$化成伽马函数。

**推导**：令${t=x^2}$，则${x^2=t}$，${\dd x=\frac{1}{2\sqrt t}\dd t}$。所以

$$
\begin{aligned}
\int_0^\infty x^2e^{-x^2}\dd x&=\frac12\int_0^\infty t^{1/2}e^{-t}\dd t\\
&=\frac12\Gamma\Bigl(\frac32\Bigr)=\frac12\cdot\frac{\sqrt\pi}{2}=\frac{\sqrt\pi}{4} .
\end{aligned}
$$

那里的结果是$\frac{\sqrt\pi}{4}a^{-3/2}$，${a=1}$时和这里一致。

两条路用处不同。那里每求一次导，幂次加$2$，只能得到偶数次幂。这里$x^2$换成$x^3$、$x^{1/2}$，同样一步就化成伽马函数。

## 常见误区

- 「${\Gamma(n)=n!}$。」差了一位。${\Gamma(n)=(n-1)!}$，${\Gamma(n+1)=n!}$（定理 2）。
- 「$\Gamma(x)$对所有实数$x$都由这个积分定义。」不对，积分只在${x>0}$时收敛（定理 1）。负数处能不能用别的办法给$\Gamma$一个值，见第 7 题。
- 「满足${f(x+1)=xf(x)}$、${f(1)=1}$的光滑函数只有$\Gamma$。」不对，还差一个条件（第 8 题）。
