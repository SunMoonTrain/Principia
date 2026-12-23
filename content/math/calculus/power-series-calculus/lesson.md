---
id: math.calculus.power-series-calculus
title: |
  幂级数的逐项求导与逐项积分
goal: |
  会对幂级数逐项求导和逐项积分，并用它求$\arctan x$等函数的展开式和一些级数的和。
prerequisites: [math.calculus.taylor-series, math.calculus.implicit-differentiation]
minutes: 27
summary: |
  收敛区间里幂级数可逐项求导、积分，收敛半径不变；$\arctan x$在$|x|\le1$展开。
status: reviewed
---

## 这一节要回答的问题

不画圆，只用分数加加减减，也能算出圆周率：

$$
\frac\pi4=1-\frac13+\frac15-\frac17+\cdots.
$$

右边只有奇数的倒数，没有圆，也没有角。$\pi$是从哪里冒出来的？

真要用它来算，却慢得出奇。取前$1000$项，乘以$4$，得到$3.1406$，第三位小数就不对了。1706 年，梅钦（John Machin）也用这一类:term[级数]{id="math.calculus.series"}（series），却把$\pi$算到了小数点后$100$位。他改了什么？

线索在${\frac1{1-x}=1+x+x^2+\cdots}$里。多项式求导、积分，一项一项做就行。:term[幂级数]{id="math.calculus.power-series"}（power series）有无穷多项，也能这样做吗？

## 讲解

### 逐项求导与逐项积分

先拿$\sin x$的展开式试一试：

$$
\sin x=x-\frac{x^3}{3!}+\frac{x^5}{5!}-\cdots.
$$

右边一项一项求导，得

$$
1-\frac{x^2}{2!}+\frac{x^4}{4!}-\cdots.
$$

这正是$\cos x$的展开式，和${(\sin x)'=\cos x}$对得上。这不是碰巧。

::anchor{id="thm-termwise"}
**定理**　设:term[幂级数]{id="math.calculus.power-series"}$\sum_{n=0}^\infty a_n(x-x_0)^n$的:term[收敛半径]{id="math.calculus.radius-of-convergence"}（radius of convergence）$R>0$，:term[和函数]{id="math.calculus.sum-function"}（sum function）为$S(x)$。则在:term[收敛区间]{id="math.calculus.interval-of-convergence"}（interval of convergence）$(x_0-R,x_0+R)$里，$S$:term[可导]{id="math.calculus.differentiable"}（differentiable），$S'(x)=\sum_{n=1}^\infty na_n(x-x_0)^{n-1}$，并且$\int_{x_0}^xS(t)\,\dd t=\sum_{n=0}^\infty\frac{a_n}{n+1}(x-x_0)^{n+1}$；逐项求导、逐项积分得到的两个:term[级数]{id="math.calculus.series"}，收敛半径都还是$R$。

读法：在收敛区间里，可以把幂级数当成一个很长的多项式。求导、积分都能分到每一项上去做，做完以后收敛半径不变。

道理（只说思路）：先看逐项求导以后的级数。取$r$使${|x-x_0|<r<R}$。$\sum a_nr^n$收敛，通项趋于$0$，所以有界，设${|a_nr^n|\le M}$。

记${q=\frac{|x-x_0|}r}$，则${0\le q<1}$，并且

$$
|na_n(x-x_0)^{n-1}|=\frac nr\,|a_nr^n|\,q^{n-1}\le\frac Mr\,nq^{n-1}.
$$

由:term[比值判别法]{id="math.calculus.ratio-test"}（ratio test），$\sum nq^{n-1}$收敛。所以求导后的级数在收敛区间里:term[绝对收敛]{id="math.calculus.absolute-convergence"}（absolute convergence），它的收敛半径不小于$R$。

它也不会大于$R$。${n\ge1}$时

$$
|a_n(x-x_0)^n|\le|x-x_0|\cdot|na_n(x-x_0)^{n-1}| .
$$

求导后的级数在哪里绝对收敛，原来的级数在那里也绝对收敛。所以两者的收敛半径相同。

再看逐项积分以后的级数。把它逐项求导，就回到原来的级数。由刚才的结论，它们的收敛半径也相同。

还差一步：和函数的:term[导数]{id="math.calculus.derivative"}（derivative）、积分，正好等于逐项求导、逐项积分得到的和。这一步通常用:term[一致收敛]{id="math.analysis.uniform-convergence"}（uniform convergence）来证。这里不证，见数学分析的[幂级数的收敛理论](lesson:math.analysis.power-series-theory#thm-termwise)。

为什么有用：定理可以反复用，所以$S$在收敛区间里任意阶可导。求$n$次导，再代${x=x_0}$，只剩下常数项$n!\,a_n$，即

$$
a_n=\frac{S^{(n)}(x_0)}{n!}.
$$

所以一个函数在$x_0$附近要是能写成$x-x_0$的幂级数，它只能是这个函数的:term[泰勒级数]{id="math.calculus.taylor-series"}（Taylor series）。不管用什么办法求出来，都是同一个。

边界情况：收敛半径不变，端点处却可能变。$\sum_{n=1}^\infty\frac{x^{2n}}{n^2}$的:term[收敛域]{id="math.calculus.domain-of-convergence"}（domain of convergence）是$[-1,1]$。

逐项求导，得$\sum_{n=1}^\infty\frac{2x^{2n-1}}n$。${x=1}$时各项是$\frac2n$，${x=-1}$时只差一个负号，两端都发散。所以收敛域变成了$(-1,1)$。

### 从几何级数出发

$|x|<1$时，:term[几何级数]{id="math.calculus.geometric-series"}（geometric series）的和是

$$
\frac1{1-x}=\sum_{n=0}^\infty x^n.
$$

逐项求导，得

$$
\frac1{(1-x)^2}=\sum_{n=1}^\infty nx^{n-1}=1+2x+3x^2+\cdots\qquad(|x|<1).
$$

从$0$到$x$逐项积分，得

$$
-\ln(1-x)=\sum_{n=1}^\infty\frac{x^n}n=x+\frac{x^2}2+\frac{x^3}3+\cdots\qquad(|x|<1).
$$

为什么有用：很多:term[级数]{id="math.calculus.series"}的和由此算出来。比如$\sum_{n=1}^\infty\frac n{2^n}$，提出$\frac12$，剩下$\sum_{n=1}^\infty n\bigl(\frac12\bigr)^{n-1}$。它是求导得到的式子在${x=\frac12}$处的值，等于$4$。所以原来的和是$2$。

把积分得到的式子里的$x$换成$-x$，两边变号，就是[泰勒级数](lesson:math.calculus.taylor-series#thm-log-series)里$\ln(1+x)$的展开式。那里靠估计:term[余项]{id="math.calculus.remainder"}（remainder），这里靠逐项积分，得到同一个级数。前面说过，展开式只能有一个。

边界情况：积分得到的式子在${x=-1}$处也成立，那就是$\ln2$的级数。可逐项积分的定理只管$|x|<1$，端点要另外证明。下面$\arctan x$的展开式就是连端点一起证的。

### $\arctan x$的展开式

::anchor{id="thm-arctan-series"}
**定理**　$|x|\le1$时，$\arctan x=\sum_{n=0}^\infty\frac{(-1)^nx^{2n+1}}{2n+1}$，即$x-\frac{x^3}3+\frac{x^5}5-\cdots$。特别地，$\frac\pi4=1-\frac13+\frac15-\frac17+\cdots$。

读法：$\arctan x$是一个角，却可以只用$x$的加减乘除去算，加的项越多越准。$x$从$-1$到$1$都行，两个端点也算在内。

道理：$|t|<1$时，$\frac1{1+t^2}$是公比为$-t^2$的:term[几何级数]{id="math.calculus.geometric-series"}的和。先只写有限项，把剩下的部分留着，这样对一切$t$都成立：

$$
\frac1{1+t^2}=\sum_{k=0}^{n-1}(-1)^kt^{2k}+\frac{(-1)^nt^{2n}}{1+t^2}.
$$

:term[反正切函数]{id="math.calculus.arctangent"}（arctangent）$\arctan t$的:term[导数]{id="math.calculus.derivative"}正是$\frac1{1+t^2}$。两边从$0$到$x$积分，

$$
\arctan x=\sum_{k=0}^{n-1}\frac{(-1)^kx^{2k+1}}{2k+1}+(-1)^n\int_0^x\frac{t^{2n}}{1+t^2}\,\dd t.
$$

最后一项就是误差。分母不小于$1$，所以它的绝对值不超过

$$
\Bigl|\int_0^xt^{2n}\,\dd t\Bigr|=\frac{|x|^{2n+1}}{2n+1}.
$$

$|x|\le1$时，它不超过$\frac1{2n+1}$，趋于$0$。展开式成立。取${x=1}$，${\arctan1=\frac\pi4}$，就得到开头的式子。

只看$|x|<1$，这就是对$\sum(-1)^nt^{2n}$逐项积分。写成有限项加:term[余项]{id="math.calculus.remainder"}，是为了把端点${x=\pm1}$也一并证完。

开头的第一个问题有了答案。$\pi$来自$\arctan1$，这是正切等于$1$的角。$\arctan x$的导数$\frac1{1+x^2}$里却没有角，只有$x$的加法、乘法和除法。它展开成$x$的幂，再逐项积分，取${x=1}$就只剩分数。

为什么有用：可以用来算$\pi$，只是${x=1}$时收敛得很慢。这时相邻两项差不多大，和大约落在相邻两个:term[部分和]{id="math.calculus.partial-sum"}（partial sum）的正中间。所以取前$n$项，误差约是第一个丢掉的项$\frac1{2n+1}$的一半。要误差小于$10^{-4}$，得取约$2500$项。

改进的办法是让$x$小下来。例如

$$
\frac\pi4=\arctan\frac12+\arctan\frac13.
$$

用正切的和角公式验证：两个角之和的正切是${\frac{1/2+1/3}{1-1/6}=1}$。两个角都在$0$和$\frac\pi4$之间，所以和就是$\frac\pi4$。

梅钦用的是同一个想法，验证的办法也一样：

$$
\frac\pi4=4\arctan\frac15-\arctan\frac1{239}.
$$

${x=\frac15}$时，每一项都不到前一项的$\frac1{25}$。两个:term[级数]{id="math.calculus.series"}各取$3$项，算出的$\pi$只差约$0.00003$。要算到$100$位，两个级数的项加起来还不到$100$项。

边界情况：$\arctan x$对一切$x$都有定义，展开式却只在$|x|\le1$成立。$|x|>1$时，通项的绝对值$\frac{|x|^{2n+1}}{2n+1}$不趋于$0$，级数发散。

函数好好的，展开式为什么会停在这里？它的导数$\frac1{1+x^2}$的展开式，:term[收敛半径]{id="math.calculus.radius-of-convergence"}也是$1$。原因见[泰勒级数](lesson:math.calculus.taylor-series)第 8 题。

## 几何图像

:::anim{component="function-plot"}
range: { x: [-2, 2], y: [-2, 2] }
functions:
  - expr: "atan(x)"
    label: |
      $y=\arctan x$
  - expr: "sum(k, 0, m, (-1)^k*x^(2*k + 1)/(2*k + 1))"
    label: |
      展开式的前$m+1$项之和
points:
  - { x: "1", y: "pi/4" }
  - { x: "-1", y: "-pi/4" }
sliders:
  - name: m
    min: 0
    max: 30
    step: 1
    default: 3
    label: |
      $m$
:::

蓝线是$\arctan x$，橙线是它的展开式的前$m+1$项之和。两个圆点是$\bigl(\pm1,\pm\frac\pi4\bigr)$。增大$m$，分三处看：

- 在$(-1,1)$里，橙线越来越贴近蓝线。
- 在端点，橙线一上一下地逼近圆点，逼近得很慢。这正是${1-\frac13+\frac15-\cdots}$收敛得慢。
- 出了$[-1,1]$，$m$大了以后，橙线甩得越来越远。蓝线却一直平平地延伸，$\arctan x$在那里好好的，只是这个:term[幂级数]{id="math.calculus.power-series"}管不到。

## 例题

### 例 1　求$\sum\frac{n^2}{2^n}$

求$\sum_{n=1}^\infty\frac{n^2}{2^n}$。

**为什么想到这么做**：$n^2x^n$可以由$x^n$求两次导、乘两次$x$得到。从$\sum x^n$出发，在:term[收敛区间]{id="math.calculus.interval-of-convergence"}里逐项求导，最后代${x=\frac12}$。

**推导**：把${\sum_{n=1}^\infty nx^{n-1}=\frac1{(1-x)^2}}$两边乘$x$，得

$$
\sum_{n=1}^\infty nx^n=\frac x{(1-x)^2}.
$$

再逐项求导，乘$x$：

$$
\begin{aligned}
\sum_{n=1}^\infty n^2x^{n-1}&=\Bigl(\frac x{(1-x)^2}\Bigr)'=\frac{1+x}{(1-x)^3},\\
\sum_{n=1}^\infty n^2x^n&=\frac{x(1+x)}{(1-x)^3}.
\end{aligned}
$$

${x=\frac12}$在收敛区间$(-1,1)$里，代入得

$$
\sum_{n=1}^\infty\frac{n^2}{2^n}=\frac{\frac12\cdot\frac32}{\frac18}=6 .
$$

直接加一加来核对。前 10 项的和约是$5.857$，前 20 项的和约是$5.9995$。分子一直在变大，却赶不上分母，加出来正好是一个整数。

### 例 2　算$\int_0^1e^{-x^2}\,\dd x$

$e^{-x^2}$的:term[原函数]{id="math.calculus.antiderivative"}（antiderivative）不是:term[初等函数]{id="math.calculus.elementary-function"}（elementary function），这里不证。用:term[级数]{id="math.calculus.series"}算$\int_0^1e^{-x^2}\,\dd x$，误差不超过$0.0005$。

**为什么想到这么做**：${e^u=\sum\frac{u^n}{n!}}$对一切$u$成立。代入${u=-x^2}$，得到的:term[幂级数]{id="math.calculus.power-series"}处处收敛。$[0,1]$在它的:term[收敛区间]{id="math.calculus.interval-of-convergence"}里，可以逐项积分。

**推导**：代入得${e^{-x^2}=\sum_{n=0}^\infty\frac{(-1)^nx^{2n}}{n!}}$。逐项积分，

$$
\begin{aligned}
\int_0^1e^{-x^2}\,\dd x&=\sum_{n=0}^\infty\frac{(-1)^n}{n!\,(2n+1)}\\
&=1-\frac13+\frac1{10}-\frac1{42}+\frac1{216}-\frac1{1320}+\frac1{9360}-\cdots.
\end{aligned}
$$

各项的绝对值递减趋于$0$。由:term[交错级数判别法]{id="math.calculus.alternating-series-test"}（alternating series test），误差不超过第一个丢掉的项。

${\frac1{1320}\approx0.00076}$还不够小，${\frac1{9360}\approx0.00011}$够了。所以取前$6$项：

$$
1-\frac13+\frac1{10}-\frac1{42}+\frac1{216}-\frac1{1320}\approx0.7467 .
$$

实际值约是$0.74682$。原函数写不成初等函数，不妨碍把这块面积算出来。再多取几项，误差还可以更小。

## 常见误区

- 「逐项求导以后，:term[收敛域]{id="math.calculus.domain-of-convergence"}不变。」不变的是:term[收敛半径]{id="math.calculus.radius-of-convergence"}，端点处可能变。$\sum\frac{x^{2n}}{n^2}$在${x=1}$处收敛。求导后各项是$\frac2n$，成了:term[调和级数]{id="math.calculus.harmonic-series"}（harmonic series）的$2$倍，发散。
- 「$\arctan x$处处有定义，它的展开式也处处成立。」只在$|x|\le1$成立。例如${x=2}$时，:term[级数]{id="math.calculus.series"}的通项不趋于$0$。
- 「$\sum_{n=1}^\infty nx^n=\frac1{(1-x)^2}$。」差一个因子$x$。右边是$\sum nx^{n-1}$的和，$\sum nx^n$的和是$\frac x{(1-x)^2}$。
