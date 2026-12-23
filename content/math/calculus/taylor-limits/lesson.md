---
id: math.calculus.taylor-limits
title: |
  用泰勒公式求极限
goal: |
  会用带佩亚诺余项的泰勒公式展开复合函数，并用它求不定式的极限、确定无穷小的阶。
prerequisites: [math.calculus.taylor-polynomial]
minutes: 21
summary: |
  把$\frac00$型的分子、分母展开到第一个不抵消的项，就能求出极限。
status: reviewed
---

## 这一节要回答的问题

画出${y=\cos x}$和${y=e^{-x^2/2}}$，两条曲线在$0$附近几乎分不开。${x=0.1}$时，一个是$0.9950042$，一个是$0.9950125$，前四位小数全都一样。哪一条在上面？$x$缩小到十分之一，它们的差会缩小到几分之一？

光看两个函数各趋于什么没有用，它们都趋于$1$。可以把差除以$x^4$，求

$$
\lim_{x\to0}\frac{\cos x-e^{-x^2/2}}{x^4}.
$$

用:term[洛必达法则]{id="math.calculus.lhopital-rule"}（L'Hôpital's rule）要连求四次导，一次比一次繁。为什么恰好除以$x^4$，也看不出来。有了带:term[佩亚诺余项]{id="math.calculus.peano-remainder"}（Peano remainder）的:term[泰勒公式]{id="math.calculus.taylor-formula"}（Taylor's formula），能不能一眼看出这个:term[极限]{id="math.calculus.limit"}（limit，lim）？

## 讲解

### $o$的运算

$o(x^n)$不是一个确定的量，它代表「某个比$x^n$:term[高阶的无穷小]{id="math.calculus.higher-order-infinitesimal"}（higher-order infinitesimal）」。把几个展开式相加、相乘时，要知道这些$o$合起来是什么。

::anchor{id="thm-o-rules"}
**定理**　${x\to0}$时，设$m$、$n$是正整数。（1）${m>n}$时，$x^m$和$o(x^m)$都是$o(x^n)$。（2）${o(x^n)\pm o(x^n)=o(x^n)}$，常数乘以$o(x^n)$还是$o(x^n)$。（3）${x^m\cdot o(x^n)=o(x^{m+n})}$，${o(x^m)\cdot o(x^n)=o(x^{m+n})}$。

读法：几个误差加在一起，只能保证其中最低的那一阶。误差乘上$x^m$，保证的阶数就加$m$。

道理：都从定义出发，除一下。比如（1），

$$
\frac{o(x^m)}{x^n}=\frac{o(x^m)}{x^m}\cdot x^{m-n}\to0.
$$

又如（3），设$\alpha$是$o(x^n)$，即${\frac\alpha{x^n}\to0}$，则

$$
\frac{x^m\alpha}{x^{m+n}}=\frac\alpha{x^n}\to0.
$$

这些等式要从左往右读：左边的量，都属于右边说的那一类。[无穷小的比较](lesson:math.calculus.infinitesimal-orders)第 8 题用过其中几条。

边界情况：规则里没有两个$o$相除。$x^3$和$x^4$都是$o(x^2)$。${x\to0}$时，${\frac{x^4}{x^3}\to0}$，$\frac{x^3}{x^4}$却是:term[无穷大]{id="math.calculus.infinity"}（infinity）。所以分母不能只剩一个$o$，要展开到看得见第一项为止。

### 展开复合函数

**乘积**：把两个展开式乘开，次数超过要保留的阶的项都并进$o$。例如保留到$x^3$：

$$
\begin{aligned}
e^x\sin x&=\Bigl(1+x+\frac{x^2}2+o(x^2)\Bigr)\Bigl(x-\frac{x^3}6+o(x^3)\Bigr)\\
&=x+x^2+\frac{x^3}3+o(x^3).
\end{aligned}
$$

第一个因子只展开到$x^2$就够了，因为第二个因子至少带一个$x$，${x\cdot o(x^2)=o(x^3)}$。

**复合**：看$e^{\sin x}$，令${u=\sin x}$。它和$x$一起趋于$0$，可以代进$e^u$的展开式：

$$
e^u=1+u+\frac{u^2}2+\frac{u^3}6+o(u^3).
$$

保留到$x^3$，各项是：

- ${u=x-\frac{x^3}6+o(x^3)}$
- ${u^2=x^2+o(x^3)}$
- ${u^3=x^3+o(x^3)}$，所以${o(u^3)=o(x^3)}$

$x^3$的系数是${-\frac16+\frac16=0}$，正好抵消。所以${e^{\sin x}=1+x+\frac{x^2}2+o(x^3)}$。

**商**：化成乘积来做。先求$\frac1{\cos x}$，令${v=1-\cos x}$。${v=\frac{x^2}2+o(x^3)}$，${v^2=o(x^3)}$，所以

$$
\frac1{\cos x}=\frac1{1-v}=1+v+v^2+o(v^2)=1+\frac{x^2}2+o(x^3).
$$

再乘上$\sin x$的展开式，

$$
\tan x=\sin x\cdot\frac1{\cos x}=\Bigl(x-\frac{x^3}6\Bigr)\Bigl(1+\frac{x^2}2\Bigr)+o(x^3)=x+\frac{x^3}3+o(x^3).
$$

这样乘出来、代出来的多项式，和一次次求导算出来的是不是同一个？下面的定理说是。

::anchor{id="thm-taylor-unique"}
**定理**　设$f$在$0$处$n$阶:term[可导]{id="math.calculus.differentiable"}（differentiable）。如果${x\to0}$时${f(x)=P(x)+o(x^n)}$，$P$是次数不超过$n$的多项式，那么$P$就是$f$的$n$阶:term[麦克劳林多项式]{id="math.calculus.maclaurin-polynomial"}（Maclaurin polynomial）。

读法：不管用什么办法，只要写成了「多项式加$o(x^n)$」，那个多项式就是麦克劳林多项式。

道理：设$T_n$是$f$的麦克劳林多项式，${f(x)=T_n(x)+o(x^n)}$也成立。两式相减，

$$
P(x)-T_n(x)=o(x^n).
$$

左边是次数不超过$n$的多项式。假如它不是零多项式，设它最低的一项是$cx^k$，${c\ne0}$，${k\le n}$。两边除以$x^k$，左边趋于$c$，右边趋于$0$，矛盾。所以${P=T_n}$。

为什么有用：求高阶:term[导数]{id="math.calculus.derivative"}（derivative）可以不用求导。$x^k$的系数乘以$k!$，就是在 0 处的$k$阶导数。由${\tan x=x+\frac{x^3}3+o(x^3)}$，立刻得${\tan'''(0)=3!\cdot\frac13=2}$。

边界情况有两条：

- $P$的次数不能超过$n$。多出的高次项本来就可以并进$o(x^n)$，谈不上唯一。
- 可导要事先知道，不能从展开式倒推。${f(x)=x^3\sin\frac1x}$，再规定${f(0)=0}$，它等于${0+o(x^2)}$。可它在$0$处没有:term[二阶导数]{id="math.calculus.second-derivative"}（second derivative）。

### 求极限、确定阶

求:term[$\frac00$型]{id="math.calculus.zero-over-zero"}（indeterminate form 0/0）的:term[极限]{id="math.calculus.limit"}，分三步：

1. 展开分母，找出第一个不为零的项$cx^k$。
2. 把分子也展开到$x^k$。
3. 相除。分子低于$k$次的项都抵消了，剩下${ax^k+o(x^k)}$时，极限就是$\frac ac$。

$a$可以是$0$，这时极限是$0$。分子里还剩着低于$k$次的项，比值就是:term[无穷大]{id="math.calculus.infinity"}。

确定一个:term[无穷小]{id="math.calculus.infinitesimal"}（infinitesimal）的阶，也是这样展开。第一个不为零的项是$cx^k$，它就是:term[$k$阶无穷小]{id="math.calculus.infinitesimal-order"}（infinitesimal of order k），和$cx^k$:term[等价]{id="math.calculus.equivalent-infinitesimal"}（equivalent）。例如

$$
\begin{aligned}
\tan x-\sin x&=\Bigl(x+\frac{x^3}3\Bigr)-\Bigl(x-\frac{x^3}6\Bigr)+o(x^3)\\
&=\frac{x^3}2+o(x^3),
\end{aligned}
$$

它是三阶无穷小，和$\frac{x^3}2$等价。

[无穷小的比较](lesson:math.calculus.infinitesimal-orders)里说过，这个差里的$\tan x$、$\sin x$不能都换成$x$。现在看得更清楚：一换，$x$项抵消了，剩下的正是被扔掉的$x^3$项。两项的主要部分相减不抵消时，各自换成等价无穷小倒是可以的，条件见那一节第 5 题。

${x\to+\infty}$的极限，可以令${t=\frac1x}$，化成${t\to0^+}$的情形（第 3 题）。能不能接着展开，要看化出来的函数。

## 几何图像

:::anim{component="function-plot"}
range: { x: [-1.2, 1.2], y: [-1.8, 1.8] }
functions:
  - expr: "(tan(s*x) - sin(s*x))/s^3"
    label: |
      $y=\frac{\tan sx-\sin sx}{s^3}$
  - expr: "x^3/2"
    label: |
      $y=\frac{x^3}2$
sliders:
  - name: s
    min: 0.05
    max: 1
    step: 0.05
    default: 1
    label: |
      缩放比例$s$
:::

蓝色曲线由$\tan x-\sin x$的图像放大得到，横向放大到$\frac1s$倍，纵向放大到$\frac1{s^3}$倍。橙色是它的主要部分$\frac{x^3}2$。

${s=1}$时没有放大，两条曲线在${x=\pm1}$附近明显分开。把$s$调小，相当于只看$0$附近越来越小的一段，蓝色曲线贴到了橙色曲线上。${x\to0}$时$\tan x-\sin x$和$\frac{x^3}2$:term[等价]{id="math.calculus.equivalent-infinitesimal"}，说的就是这件事。

## 例题

### 例 1　四次导不用求

求$\lim_{x\to0}\frac{\cos x-e^{-x^2/2}}{x^4}$。

**为什么想到这么做**：分母是$x^4$，把分子的两项都展开到$x^4$。$e^{-x^2/2}$不必求导，在$e^u$的展开里代入${u=-\frac{x^2}2}$就行。

**推导**：

$$
\begin{aligned}
\cos x&=1-\frac{x^2}2+\frac{x^4}{24}+o(x^4),\\
e^{-x^2/2}&=1-\frac{x^2}2+\frac12\Bigl(\frac{x^2}2\Bigr)^2+o(x^4)\\
&=1-\frac{x^2}2+\frac{x^4}8+o(x^4).
\end{aligned}
$$

相减，常数项和$x^2$项都抵消，

$$
\cos x-e^{-x^2/2}=\Bigl(\frac1{24}-\frac18\Bigr)x^4+o(x^4)=-\frac{x^4}{12}+o(x^4),
$$

所以:term[极限]{id="math.calculus.limit"}是$-\frac1{12}$。

开头的问题也有了答案。在$0$附近，两个函数的差约是$-\frac{x^4}{12}$，$\cos x$在下面。$x$缩小到十分之一，差大约缩小到一万分之一。${x=0.1}$时${\frac{x^4}{12}\approx8.33\times10^{-6}}$，实际的差是$8.31\times10^{-6}$。

除以$x^4$的道理也看见了：低于四次的项全都抵消，$x^4$是第一个留下来的。

### 例 2　定出无穷小的阶

${x\to0}$时，:term[无穷小]{id="math.calculus.infinitesimal"}$\sin x-x\cos x$的主要部分是什么，它是几阶的？

**为什么想到这么做**：两项的主要部分都是$x$，会抵消，要展开到更高的阶。$x\cos x$是乘积，用$x$去乘$\cos x$的展开就行。

**推导**：

$$
\begin{aligned}
\sin x&=x-\frac{x^3}6+o(x^3),\\
x\cos x&=x\Bigl(1-\frac{x^2}2+o(x^2)\Bigr)=x-\frac{x^3}2+o(x^3).
\end{aligned}
$$

相减，

$$
\sin x-x\cos x=\Bigl(\frac12-\frac16\Bigr)x^3+o(x^3)=\frac{x^3}3+o(x^3).
$$

所以它是:term[三阶无穷小]{id="math.calculus.infinitesimal-order"}，和$\frac{x^3}3$:term[等价]{id="math.calculus.equivalent-infinitesimal"}。两个一阶的量相减，得到一个三阶的量。差的阶数只看两项的阶是看不出来的，要展开到第一个不抵消的项。

## 常见误区

- 「$o$反正很小，展开时可以省掉不写。」由${e^x=1+x+o(x)}$，有人省掉$o(x)$，两边平方，得到${e^{2x}=1+2x+x^2}$。$x^2$的系数其实是$2$，不是$1$。留着$o(x)$，就看得出可信的只有常数项和$x$项。
- 「加减里的项也能放心换成:term[等价无穷小]{id="math.calculus.equivalent-infinitesimal"}。」把$\tan x-\sin x$里的两项都换成$x$，会得到$0$。两项的主要部分抵消时不能这样换，展开以后才看得到留下的是$\frac{x^3}2$。
