---
id: math.analysis.fourier-series
title: |
  傅里叶级数
goal: |
  会利用三角函数系的正交性求函数的傅里叶系数，并写出它的傅里叶级数。
prerequisites: [math.calculus.integration-by-parts, math.calculus.series, math.calculus.substitution]
minutes: 25
summary: |
  三角函数系两两正交，傅里叶系数是$f$乘$\cos nx$、$\sin nx$的积分。
status: reviewed
---

## 这一节要回答的问题

电子合成器发出每秒重复 440 次的方波（square wave）：每个周期里，前一半时间电压是$1$，后一半是$-1$。里面有没有每秒 880 次的:term[正弦]{id="math.analysis.sine"}（sine，sin）成分？每秒 1320 次的呢，有多强？只看波形，能把它们算出来吗？

先把一个周期换算成$2\pi$。:term[泰勒级数]{id="math.calculus.taylor-series"}（Taylor series）用$x$的幂去逼近函数。对周期函数，更自然的是用同样以$2\pi$为周期的$\cos nx$、$\sin nx$去拼：

$$
f(x)=\frac{a_0}{2}+\sum_{n=1}^\infty(a_n\cos nx+b_n\sin nx) .
$$

要是能这样写，系数该怎么求？

## 讲解

### 三角函数系的正交性

先算几个积分：

$$
\int_{-\pi}^{\pi}\sin x\cos x\dd x=0,\qquad
\int_{-\pi}^{\pi}\sin x\sin2x\dd x=0,\qquad
\int_{-\pi}^{\pi}\sin^2x\dd x=\pi .
$$

$\sin x$乘$\cos x$、乘$\sin2x$，在一个周期上正负相消。它乘自己，处处不小于$0$，消不掉。别的$\cos nx$、$\sin nx$也是这样。

::anchor{id="def-trig-system"}
函数列$1,\ \cos x,\ \sin x,\ \cos2x,\ \sin2x,\ \dots,\ \cos nx,\ \sin nx,\ \dots$叫作:term[三角函数系]{id="math.analysis.trig-system"}（trigonometric system）。

它们都以$2\pi$为周期，乘上常数再相加，周期还是$2\pi$。边界情况：$\cos\frac x2$不在里面，$x$增加$2\pi$，它变成了相反数。

::anchor{id="def-orthogonal"}
设$f$、$g$在$[-\pi,\pi]$上:term[可积]{id="math.analysis.riemann-integral"}（Riemann integrable）。若$\int_{-\pi}^{\pi}f(x)g(x)\dd x=0$，就说$f$与$g$在$[-\pi,\pi]$上正交（orthogonal）。

读法：两个函数相乘再积分，正的地方和负的地方正好抵消。

为什么这样定义：平面上两个非零向量$(u_1,u_2)$、$(v_1,v_2)$垂直，当且仅当${u_1v_1+u_2v_2=0}$。左边叫作点积（dot product），见[点积、长度与夹角](lesson:math.linear-algebra.dot-product)。把函数在每一点的值看成它的「坐标」，求和换成积分，就得到${\int fg=0}$。

边界情况：正交和区间有关。$\sin x$与$\cos x$在$[-\pi,\pi]$上正交。在$\bigl[0,\frac{\pi}{2}\bigr]$上，乘积的积分是$\frac12$，就不正交。

::anchor{id="thm-orthogonality"}
**定理 1**　三角函数系里任意两个不同的函数在$[-\pi,\pi]$上正交；并且对正整数$n$，$\int_{-\pi}^{\pi}\cos^2nx\dd x=\int_{-\pi}^{\pi}\sin^2nx\dd x=\pi$，$\int_{-\pi}^{\pi}1^2\dd x=2\pi$。

读法：系里的函数，只有乘自己时积分才不是$0$。

:::proof
**证明**：设$k$是非零整数。$\cos kx$的原函数$\frac{\sin kx}k$在两端都是 0。$\sin kx$的原函数$-\frac{\cos kx}k$在两端的值相等。所以

$$
\int_{-\pi}^{\pi}\cos kx\dd x=0,\qquad\int_{-\pi}^{\pi}\sin kx\dd x=0 .
$$

再用积化和差公式（product-to-sum formulas），把右边用和角公式展开就能验证：

$$
\begin{aligned}
\cos mx\cos nx&=\tfrac12[\cos(m-n)x+\cos(m+n)x],\\
\sin mx\sin nx&=\tfrac12[\cos(m-n)x-\cos(m+n)x],\\
\sin mx\cos nx&=\tfrac12[\sin(m+n)x+\sin(m-n)x].
\end{aligned}
$$

先设$m$、$n$是不相等的非负整数。这时$m-n$、$m+n$都不是 0，右边每一项的积分都是 0。${n=0}$时$\cos nx$就是$1$，所以常数和别的函数的乘积也算在内。

再设${m=n\ge1}$。这时${\sin nx\cos nx=\frac12\sin2nx}$，积分也是$0$。平方是

$$
\cos^2nx=\tfrac12(1+\cos2nx),\qquad\sin^2nx=\tfrac12(1-\cos2nx) .
$$

含$\cos2nx$的项积分是$0$，剩下的积分是${\frac12\cdot2\pi=\pi}$。常数$1$的平方，积分是$2\pi$。
:::

### 傅里叶系数

假设$f$真能写成开头那个式子，并且两边乘上$\cos mx$以后可以逐项积分。由定理 1，${m\ge1}$时右边只剩$a_m\cos^2mx$这一项，积分是$\pi a_m$。${m=0}$时只剩常数项，积分是${\frac{a_0}{2}\cdot2\pi=\pi a_0}$。所以

$$
a_m=\frac1\pi\int_{-\pi}^{\pi}f(x)\cos mx\dd x .
$$

乘上$\sin mx$，同理求出$b_m$。在这个假设下，系数只能是这样的。

::anchor{id="def-fourier-series"}
设$f$在$[-\pi,\pi]$上:term[可积]{id="math.analysis.riemann-integral"}。$a_n=\frac1\pi\int_{-\pi}^{\pi}f(x)\cos nx\dd x$（$n\ge0$）和$b_n=\frac1\pi\int_{-\pi}^{\pi}f(x)\sin nx\dd x$（$n\ge1$）叫作$f$的:term[傅里叶系数]{id="math.analysis.fourier-coefficients"}（Fourier coefficients）。:term[级数]{id="math.analysis.series"}（series）${\frac{a_0}{2}+\sum_{n=1}^\infty(a_n\cos nx+b_n\sin nx)}$叫作$f$的:term[傅里叶级数]{id="math.analysis.fourier-series"}（Fourier series），记作$f(x)\sim\frac{a_0}{2}+\sum_{n=1}^\infty(a_n\cos nx+b_n\sin nx)$。

读法：想知道$f$里$\cos nx$占多少，就拿它去乘$f$，再积分。

为什么这样定义：上面说过，$f$能写成这样的级数、又可以逐项积分时，系数只能是这些。常数项写成$\frac{a_0}{2}$，是为了让$a_n$的公式在${n=0}$时也成立。

边界情况：中间用的是「$\sim$」，不是「$=$」。改变$f$在一点的值，积分不变，系数和级数也都不变。改前、改后是两个不同的函数，级数至多和其中一个处处相等。级数什么时候:term[收敛]{id="math.analysis.convergent-series"}（convergent series）、收敛到什么，是[傅里叶级数的收敛](lesson:math.analysis.fourier-convergence)的问题。

::anchor{id="thm-trig-polynomial"}
**定理 2**　设$T(x)=\frac{A_0}{2}+\sum_{n=1}^N(A_n\cos nx+B_n\sin nx)$，这样的有限和叫作三角多项式（trigonometric polynomial）。$T$的傅里叶系数，$n\le N$时就是$A_n$、$B_n$，$n>N$时都是$0$。

读法：已经写成这种有限和的函数，不用再积分，系数直接读出来。

:::proof
**证明**：有限和可以逐项积分。把$T(x)\cos mx$展开，在$[-\pi,\pi]$上积分。

- ${1\le m\le N}$时，由定理 1，只剩$A_m\cos^2mx$这一项，积分是$\pi A_m$。
- ${m=0}$时只剩常数项，积分是$\pi A_0$。
- ${m>N}$时一项也不剩。

除以$\pi$，就是要证的$a_m$。乘上$\sin mx$，$b_m$同理。
:::

### 奇函数与偶函数

::anchor{id="thm-parity"}
**定理 3**　设$f$在$[-\pi,\pi]$上:term[可积]{id="math.analysis.riemann-integral"}。若$f$是偶函数（even function），则$b_n=0$，$a_n=\frac2\pi\int_0^\pi f(x)\cos nx\dd x$，:term[傅里叶级数]{id="math.analysis.fourier-series"}只含常数项和:term[余弦]{id="math.analysis.cosine"}（cosine，cos）项，叫作:term[余弦级数]{id="math.analysis.cosine-series"}（cosine series）；若$f$是奇函数（odd function），则$a_n=0$，$b_n=\frac2\pi\int_0^\pi f(x)\sin nx\dd x$，级数只含:term[正弦]{id="math.analysis.sine"}项，叫作:term[正弦级数]{id="math.analysis.sine-series"}（sine series）。

读法：偶函数用不着正弦，奇函数用不着余弦，积分也只要算右半边。

:::proof
**证明**：设$f$是偶函数。$f(x)\sin nx$是奇函数，在对称区间上的积分是$0$。$f(x)\cos nx$是偶函数，整个区间上的积分是右半边的$2$倍。$f$是奇函数时反过来。
:::

### 一般的周期

设周期是$2L$（${L>0}$）。令${x=\frac{\pi t}{L}}$，$[-L,L]$就变成$[-\pi,\pi]$。对$f\bigl(\frac{Lx}{\pi}\bigr)$用上面的公式，再[换元](lesson:math.calculus.substitution)换回$t$，积分号前就成了$\frac1L$。这样的换元只把横坐标伸缩一下，对可积的函数也成立。

::anchor{id="def-fourier-series-2l"}
设$L>0$，$f$在$[-L,L]$上:term[可积]{id="math.analysis.riemann-integral"}，$a_n=\frac1L\int_{-L}^{L}f(t)\cos\frac{n\pi t}{L}\dd t$，$b_n=\frac1L\int_{-L}^{L}f(t)\sin\frac{n\pi t}{L}\dd t$，$f$的:term[傅里叶级数]{id="math.analysis.fourier-series"}是$\frac{a_0}{2}+\sum_{n=1}^\infty\bigl(a_n\cos\frac{n\pi t}{L}+b_n\sin\frac{n\pi t}{L}\bigr)$。

读法：第$n$项在一个周期$2L$里正好振动$n$次。

为什么这样定义：$\cos\frac{n\pi t}{L}$、$\sin\frac{n\pi t}{L}$在$[-L,L]$上照样两两正交。它们平方的积分是$L$，所以系数前面是$\frac1L$。边界情况：${L=\pi}$时就是前面的定义。

## 几何图像

:::anim{component="function-plot"}
range: { x: [-10, 10], y: [-4, 4] }
functions:
  - expr: "x - 2*pi*floor((x + pi) / (2*pi))"
    label: |
      周期延拓后的$f(x)=x$
  - expr: "2 * sum(k, 1, N, (-1)^(k + 1) * sin(k*x) / k)"
    label: |
      部分和$y=2\sum_{k=1}^{N}\frac{(-1)^{k+1}\sin kx}{k}$
sliders:
  - name: N
    min: 1
    max: 30
    step: 1
    default: 3
    label: |
      项数$N$
:::

这是例 1 的锯齿波和它的:term[傅里叶级数]{id="math.analysis.fourier-series"}的:term[部分和]{id="math.analysis.partial-sum"}（partial sum）。拖动$N$，看两个地方：

- 在$(-\pi,\pi)$内部、离两端远一点的地方，项数多了，部分和就贴近直线${y=x}$。
- 在跳跃点${x=\pm\pi}$处，每个部分和都是$0$，正好是跳跃两侧的中点。

从${N=5}$起，跳跃点旁边的部分和会冲出锯齿波的取值范围。$N$再大，这个冲过头的尖角也不消失，只是越来越窄。这叫:term[吉布斯现象]{id="math.analysis.gibbs-phenomenon"}（Gibbs phenomenon），见[傅里叶级数的收敛](lesson:math.analysis.fourier-convergence)。

## 例题

### 例 1　锯齿波

设$f(x)=x$（$-\pi<x<\pi$），求它的:term[傅里叶级数]{id="math.analysis.fourier-series"}。

**为什么想到这么做**：$f$是奇函数，由定理 3，只要算$b_n$。被积函数$x\sin nx$是多项式乘三角函数，用分部积分（integration by parts）。

**推导**：$f$在$\pm\pi$处没有定义，随便补上值，不影响积分。${a_n=0}$，而

$$
\begin{aligned}
b_n&=\frac2\pi\int_0^\pi x\sin nx\dd x\\
&=\frac2\pi\Bigl[-\frac{x\cos nx}{n}\Bigr]_0^\pi+\frac{2}{n\pi}\int_0^\pi\cos nx\dd x\\
&=-\frac{2\cos n\pi}{n}=\frac{2(-1)^{n+1}}{n} .
\end{aligned}
$$

所以

$$
x\sim2\Bigl(\sin x-\frac{\sin2x}{2}+\frac{\sin3x}{3}-\cdots\Bigr)=2\sum_{n=1}^\infty\frac{(-1)^{n+1}\sin nx}{n}.
$$

第十项的振幅还有第一项的十分之一，减得很慢。所以要很多项加起来，才像锯齿。

### 例 2　方波

方波在$(-\pi,0)$上等于$-1$，在$(0,\pi)$上等于 1。把它记作$f$，求它的:term[傅里叶级数]{id="math.analysis.fourier-series"}。

**为什么想到这么做**：$f$也是奇函数，只要算$b_n$。它在$(0,\pi)$上是常数$1$，积分直接算得出来。

**推导**：在$0$、$\pm\pi$处随便补上值，不影响积分。

$$
b_n=\frac2\pi\int_0^\pi\sin nx\dd x=\frac{2}{n\pi}(1-\cos n\pi) .
$$

$n$为奇数时，${b_n=\frac{4}{n\pi}}$。$n$为偶数时，${b_n=0}$。所以

$$
f(x)\sim\frac4\pi\Bigl(\sin x+\frac{\sin3x}{3}+\frac{\sin5x}{5}+\cdots\Bigr)=\frac4\pi\sum_{k=1}^\infty\frac{\sin(2k-1)x}{2k-1}.
$$

回到开头的合成器。方波每秒重复 440 次，第$n$项就是每秒$440n$次的:term[正弦]{id="math.analysis.sine"}。${b_2=0}$，所以每秒 880 次的成分一点也没有。每秒 1320 次的有，振幅$b_3$是$b_1$的三分之一。

$f(0)$没有定义。可:term[级数]{id="math.analysis.series"}在${x=0}$处每一项都是$0$，和是$0$，这又是跳跃两侧的中点。

## 常见误区

- 「$f$的:term[傅里叶级数]{id="math.analysis.fourier-series"}一定等于$f$。」不一定，所以先写「$\sim$」。:term[级数]{id="math.analysis.series"}可能不:term[收敛]{id="math.analysis.convergent-series"}，收敛了也可能不等于$f$。把例 2 的$f(0)$补成$1$，级数在那里的和仍是$0$。
- 「$a_0$就是级数的常数项。」常数项是$\frac{a_0}{2}$，它等于$f$在一个周期上的平均值$\frac{1}{2\pi}\int_{-\pi}^{\pi}f(x)\dd x$。
- 「正交是两个函数本身的性质。」正交还和区间有关：$\sin x$与$\cos x$在$\bigl[0,\frac{\pi}{2}\bigr]$上就不正交。
