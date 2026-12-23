---
id: math.calculus.trig-integrals
title: |
  三角函数的积分
goal: |
  会求三角函数的幂和乘积的积分，并用万能代换把三角函数有理式的积分化成有理函数的积分。
prerequisites: [math.calculus.partial-fractions]
minutes: 22
summary: |
  奇次幂凑微分，偶次幂降幂，乘积积化和差；$t=\tan\frac x2$化成有理函数。
status: reviewed
---

## 这一节要回答的问题

$\sin x$的曲线在$[0,\pi]$上拱起一块，下面的面积是$2$。先平方再算，面积是$\frac\pi2$。先立方再算，又成了$\frac43$。

平方的时候冒出一个$\pi$，到了立方又不见了。这是为什么？

三角函数的恒等式有一大堆，哪些能帮着积分？碰到$\frac1{1+\sin x+\cos x}$这样的，它的:term[原函数]{id="math.calculus.antiderivative"}（antiderivative）又该怎么求？有没有一个办法，对所有由$\sin x$、$\cos x$做四则运算得到的函数都管用？

## 讲解

### 奇次幂：分出一个因子

求$\int\sin^mx\cos^nx\,\dd x$，$m$、$n$是非负整数。先看$n$是奇数的情形。令${u=\sin x}$，则${\dd u=\cos x\,\dd x}$。所以分出一个$\cos x$，去和$\dd x$凑成$\dd u$。

剩下的$\cos^{n-1}x$是偶次幂，用${\cos^2x=1-\sin^2x}$写成$u$的多项式。这是:term[第一类换元法]{id="math.calculus.substitution-first-kind"}（substitution of the first kind）。比如

$$
\begin{aligned}
\int\sin^2x\cos^3x\,\dd x&=\int\sin^2x\bigl(1-\sin^2x\bigr)\cos x\,\dd x\\
&=\int\bigl(u^2-u^4\bigr)\dd u=\frac{\sin^3x}3-\frac{\sin^5x}5+C.
\end{aligned}
$$

$m$是奇数时也一样。分出一个$\sin x$，令${u=\cos x}$，这时${\dd u=-\sin x\,\dd x}$：

$$
\int\sin^3x\,\dd x=\int\bigl(1-\cos^2x\bigr)\sin x\,\dd x=-\cos x+\frac{\cos^3x}3+C.
$$

奇次幂总能匀出一个因子去凑$\dd u$，余下的凑成一对一对的平方。

开头的立方就是这样算的：

$$
\int_0^\pi\sin^3x\,\dd x=\Bigl(1-\frac13\Bigr)-\Bigl(-1+\frac13\Bigr)=\frac43.
$$

换元以后要积的是多项式，$u$的上下限又是$\pm1$，没有地方冒出$\pi$。

边界情况：$m$、$n$都是偶数时，分出一个因子，剩下的是奇次幂，写不成$u$的多项式。要用下面的办法。

### 偶次幂：降幂

二倍角公式是${\cos2x=1-2\sin^2x=2\cos^2x-1}$。从里面解出两个平方：

$$
\sin^2x=\frac{1-\cos2x}2,\qquad\cos^2x=\frac{1+\cos2x}2.
$$

次数减半，代价是角度加倍，这叫降幂。比如

$$
\int\sin^2x\,\dd x=\int\frac{1-\cos2x}2\,\dd x=\frac x2-\frac{\sin2x}4+C.
$$

右边多出一项$\frac x2$，开头的$\pi$就是从它来的。$x$从 0 走到$\pi$，$\sin2x$在两端都是 0。$\frac x2$却从 0 涨到$\frac\pi2$。

平方里藏着一个常数$\frac12$。常数积出来，是它乘区间的长，而区间的长正是$\pi$。

次数更高时，反复降幂。四次方要降两次：

$$
\begin{aligned}
\cos^4x&=\Bigl(\frac{1+\cos2x}2\Bigr)^2=\frac14+\frac{\cos2x}2+\frac{\cos^22x}4\\
&=\frac38+\frac{\cos2x}2+\frac{\cos4x}8.
\end{aligned}
$$

这时每一项都能直接积：

$$
\int\cos^4x\,\dd x=\frac{3x}8+\frac{\sin2x}4+\frac{\sin4x}{32}+C.
$$

一般地，$m$、$n$都是偶数时，把每个平方都换成$\cos2x$的式子，再展开。展开以后各看各的：

- 还有$\cos2x$的偶次幂，就再降一次。
- 有$\cos^32x$这样的奇次幂，就用前面分出一个因子的办法。

每降一次，次数至少减半，所以总会做完。

边界情况：$\sin x$在一个周期上积分是$0$，$\sin^2x$不是。它总不小于$0$，没有负的来抵消。它在$[0,2\pi]$上的:term[平均值]{id="math.calculus.average-value"}（average value）是$\frac12$，所以${\int_0^{2\pi}\sin^2x\,\dd x=\pi}$。

### 积化和差

两个角度不同的三角函数相乘，用积化和差写成和：

$$
\begin{aligned}
\sin\alpha\cos\beta&=\frac{\sin(\alpha+\beta)+\sin(\alpha-\beta)}2,\\
\sin\alpha\sin\beta&=\frac{\cos(\alpha-\beta)-\cos(\alpha+\beta)}2,\\
\cos\alpha\cos\beta&=\frac{\cos(\alpha-\beta)+\cos(\alpha+\beta)}2.
\end{aligned}
$$

把右边用和角公式展开，就能验证。读法：两个角的函数相乘，化成角之和、角之差的函数，各占一半。乘积不好积，和却可以一项一项地积。比如

$$
\int\sin3x\cos2x\,\dd x=\frac12\int(\sin5x+\sin x)\,\dd x=-\frac{\cos5x}{10}-\frac{\cos x}2+C.
$$

边界情况：两个角相同也能用。${\alpha=\beta}$时，后两个式子就是上面的降幂公式。

$\sin mx\sin nx$在$[-\pi,\pi]$上的积分有个特别的性质，见第 7 题。以后数学分析里的[傅里叶级数](lesson:math.analysis.fourier-series)要用到它。

### 万能代换

::anchor{id="def-rational-trig"}
由$\sin x$、$\cos x$和常数经过有限次四则运算得到的函数，叫作:term[三角函数有理式]{id="math.calculus.rational-trig-function"}（rational function of sine and cosine），记作$R(\sin x,\cos x)$。

读法：原料只有$\sin x$、$\cos x$和常数，加工只有加减乘除。

为什么单独起名：前面三种办法各管一类。$\frac1{2+\cos x}$、$\frac{\sin x}{1+\sin x}$哪一类都不是，需要一个对整类都管用的办法。

边界情况：$\sin x^2$、$x\sin x$都不是三角函数有理式。前者正弦里装的是$x^2$，后者乘了$x$本身。$\sin3x$、$\cos2x$却是。用和角公式、二倍角公式展开，就只剩$x$的正弦、余弦相乘相加。

::anchor{id="thm-universal-substitution"}
**定理（万能代换，universal substitution）**　设区间$I$含在$(-\pi,\pi)$里，$R(\sin x,\cos x)$在$I$上处处有定义。令$t=\tan\frac x2$，则$\sin x=\frac{2t}{1+t^2}$，$\cos x=\frac{1-t^2}{1+t^2}$，$\dd x=\frac{2\,\dd t}{1+t^2}$，在$I$上$\int R(\sin x,\cos x)\,\dd x$化成$t$的有理函数的积分。

读法：正弦、余弦和$\dd x$用的是同一个$t$，换完都是$t$的有理函数，三角函数一个也不剩。

道理：先算半角的余弦，

$$
\cos^2\frac x2=\frac1{1+\tan^2\frac x2}=\frac1{1+t^2}.
$$

再由二倍角公式，

$$
\begin{aligned}
\sin x&=2\tan\frac x2\cos^2\frac x2=\frac{2t}{1+t^2},\\
\cos x&=\Bigl(1-\tan^2\frac x2\Bigr)\cos^2\frac x2=\frac{1-t^2}{1+t^2}.
\end{aligned}
$$

最后看$\dd x$。${x=2\arctan t}$，由:term[反正切函数]{id="math.calculus.arctangent"}（arctangent）的:term[导数]{id="math.calculus.derivative"}（derivative），${\dd x=\frac{2\,\dd t}{1+t^2}}$。

这是:term[第二类换元法]{id="math.calculus.substitution-second-kind"}（substitution of the second kind）。它要的条件都满足：$2\arctan t$严格递增，导数:term[连续]{id="math.calculus.continuous"}（continuous），:term[被积函数]{id="math.calculus.integrand"}（integrand）在$I$上也连续。化成$t$的有理函数以后，拆成:term[部分分式]{id="math.calculus.partial-fraction"}（partial fractions）就能积出来。

为什么叫万能：三角函数有理式都能这样化。不过化出来的有理函数常常很繁，能用前面的办法，就先用前面的。

边界情况：$\tan\frac x2$在$\pi$的奇数倍处没有定义。:term[积分区间]{id="math.calculus.interval-of-integration"}（interval of integration）跨过这些点时，要在那里拆开。不拆开就换上下限，可能得到荒唐的结果，见第 6 题。

## 几何图像

![单位圆，圆心 O。点 (−1, 0) 在圆的最左边，从它画一条蓝色直线，经过纵轴上的点 (0, t)，和圆交于另一点 (cos x, sin x)。圆心处半径和横轴的夹角标着 x，点 (−1, 0) 处直线和横轴的夹角标着 x/2。从 (cos x, sin x) 向横轴画一条竖直的虚线，横轴上 O 到垂足的一段标着 cos x，虚线旁标着 sin x。](half-angle.svg)

过点$(-1,0)$画一条直线，和纵轴交于$(0,t)$，和单位圆交于另一点$\bigl(\cos x,\sin x\bigr)$。圆心角是$x$，同一段弧所对的圆周角是它的一半，所以直线和横轴的夹角是$\frac x2$。它的斜率就是${t=\tan\frac x2}$。

反过来，给定斜率$t$，把直线方程代入圆的方程，解出另一个交点。它的横坐标是$\frac{1-t^2}{1+t^2}$，纵坐标是$\frac{2t}{1+t^2}$。

所以万能代换是给圆上的点编号，号码就是过$(-1,0)$的直线的斜率。只有$(-1,0)$自己没有号码，它对应${x=\pm\pi}$，$t$在那里正好没有定义。

## 例题

### 例 1　两个偶次幂相乘

求$\int\sin^2x\cos^2x\,\dd x$。

**为什么想到这么做**：两个都是偶次幂，分出一个因子行不通，要降幂。先用${\sin x\cos x=\frac12\sin2x}$把乘积合成一项，只需降一次。

**推导**：先化:term[被积函数]{id="math.calculus.integrand"}，

$$
\sin^2x\cos^2x=\frac14\sin^22x=\frac{1-\cos4x}8.
$$

所以

$$
\int\sin^2x\cos^2x\,\dd x=\int\frac{1-\cos4x}8\,\dd x=\frac x8-\frac{\sin4x}{32}+C.
$$

被积函数在$0$和$\frac14$之间来回摆，平均是$\frac18$。所以:term[原函数]{id="math.calculus.antiderivative"}大体上按$\frac x8$往上涨，$\sin4x$那一项只是小小的起伏。

### 例 2　用万能代换

求$\int\frac{\dd x}{1+\sin x+\cos x}$（$-\frac\pi2<x<\pi$）。

**为什么想到这么做**：分母里$\sin x$、$\cos x$都是一次，分不出因子，也不是乘积，前三种办法都用不上。它是:term[三角函数有理式]{id="math.calculus.rational-trig-function"}，用万能代换。在所给的范围里$\tan\frac x2$有定义，分母也不为$0$。

**推导**：令${t=\tan\frac x2}$，分母成为

$$
1+\frac{2t}{1+t^2}+\frac{1-t^2}{1+t^2}=\frac{2+2t}{1+t^2}.
$$

所以

$$
\begin{aligned}
\int\frac{\dd x}{1+\sin x+\cos x}&=\int\frac{1+t^2}{2(1+t)}\cdot\frac{2\,\dd t}{1+t^2}=\int\frac{\dd t}{1+t}\\
&=\ln\Bigl|1+\tan\frac x2\Bigr|+C.
\end{aligned}
$$

两处的$1+t^2$正好约掉，只剩一个最简单的分式。在所给的范围里${t>-1}$，绝对值里总是正的，不写绝对值也行。

## 常见误区

- 「$\int\sin^2x\,\dd x=\frac{\sin^3x}3+C$。」求导验算：${\Bigl(\frac{\sin^3x}3\Bigr)'=\sin^2x\cos x}$，多了因子$\cos x$。幂函数的积分公式说的是:term[积分变量]{id="math.calculus.integration-variable"}（variable of integration）本身的幂，这里的底数却是$\sin x$。
- 「用万能代换算:term[定积分]{id="math.calculus.definite-integral"}（definite integral），上下限代进$\tan\frac x2$就行。」区间里不含$\pi$的奇数倍时才行。跨过$\pi$时要拆开，因为$\tan\frac x2$在那里没有定义。
- 「三角函数的积分用万能代换最省事。」$\int\sin x\cos^2x\,\dd x$令${u=\cos x}$，一步得到$-\frac{\cos^3x}3+C$。用万能代换，要积一个分母是$(1+t^2)^4$的有理函数。
