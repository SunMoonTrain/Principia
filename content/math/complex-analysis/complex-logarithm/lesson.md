---
id: math.complex-analysis.complex-logarithm
title: |
  复对数与幂函数
goal: |
  会处理复对数的多值性，选取分支并计算$z^a$。
prerequisites: [math.complex-analysis.holomorphic, math.calculus.implicit-differentiation, math.complex-analysis.complex-roots]
minutes: 32
summary: |
  $\log z=\ln|z|+i\arg z$多值；主值$\Log z$在去掉负实轴处全纯，导数$\frac1z$。
status: reviewed
---

## 这一节要回答的问题

1712 年前后，莱布尼茨（Gottfried Wilhelm Leibniz）和约翰·伯努利（Johann Bernoulli）为负数的对数争了起来。伯努利一边有这样的理由：${(-1)^2=1}$，两边取对数，${2\ln(-1)=\ln1=0}$，所以${\ln(-1)=0}$。可$e^0$是$1$，不是$-1$。错在哪一步？

往下还有两个问题。${e^w=z}$在:term[复数]{id="math.complex-analysis.complex-number"}（complex number）里有多少个解，能不能挑出一个，像$\ln x$那样连续、可导？$(-8)^{1/3}$、$(-1)^i$这样的式子又该怎样算？

## 讲解

### 多值的对数

::anchor{id="def-complex-log"}
设$z\ne0$。满足$e^w=z$的:term[复数]{id="math.complex-analysis.complex-number"}$w$都叫作$z$的:term[复对数]{id="math.complex-analysis.complex-logarithm"}（complex logarithm），记作$\log z$。

为什么这样定义：实数里，$\ln$就是$e^x$的反函数。这里照样办，把:term[复指数函数]{id="math.complex-analysis.complex-exponential"}（complex exponential function）反过来。

写${w=u+iv}$，则${e^w=e^ue^{iv}}$。它等于$z$，当且仅当${e^u=|z|}$，并且$v$是这个点的一个:term[辐角]{id="math.complex-analysis.argument"}（argument）。所以

$$
\log z=\ln|z|+i\arg z.
$$

读法：:term[实部]{id="math.complex-analysis.real-part"}（real part）只有一个取法，:term[虚部]{id="math.complex-analysis.imaginary-part"}（imaginary part）是辐角，有无穷多个取法。所以每个非零的数都有无穷多个对数，两两相差$2\pi i$的整数倍。例如

$$
\log(-1)=(2k+1)\pi i,\qquad\log1=2k\pi i\qquad(k\text{ 是整数}).
$$

这就回答了开头的问题。1749 年，欧拉（Leonhard Euler）写文章指出，一个非零的数有无穷多个对数。

$-1$的对数乘以$2$，得$(4k+2)\pi i$。它们确实都是$1$的对数，却没有一个是$0$。错就错在把$\log1$当成只有$0$一个值。

边界情况：$0$没有对数，因为${|e^w|=e^{\Re w}>0}$。正实数$x$的对数里，虚部为$0$的那一个正是$\ln x$。

::anchor{id="def-principal-log"}
设$z\ne0$。取:term[辐角主值]{id="math.complex-analysis.principal-argument"}（principal argument）得到的$\Log z=\ln|z|+i\Arg z$叫作$z$的:term[对数主值]{id="math.complex-analysis.principal-logarithm"}（principal logarithm），它的虚部在$(-\pi,\pi]$里。

为什么这样定义：从无穷多个值里固定挑一个，才能当函数用。和辐角主值配套，正实数$x$的对数主值就是$\ln x$。又如${\Log(-1)=\pi i}$，${\Log i=\frac{\pi i}2}$。

$\Log$是$e^w$在带形${-\pi<\Im w\le\pi}$上的反函数。这个带形和去掉原点的平面一一对应，见[复变函数与映射](lesson:math.complex-analysis.complex-functions)。所以两个方向要分开说：

- ${e^{\Log z}=z}$对一切${z\ne0}$成立。
- ${\Log e^w=w}$只在$w$落在这个带形里时成立。

边界情况：$\Log(z_1z_2)$和${\Log z_1+\Log z_2}$可以不相等，只能说两者差$2\pi i$的整数倍。例子见常见误区。

### 分支与支割线

::anchor{id="thm-arg-continuous"}
**定理**　记$D=\C\setminus(-\infty,0]$，即去掉原点和:term[负实轴]{id="math.complex-analysis.real-axis"}（negative real axis）的平面。对$D$里的$z=x+iy$，$\Arg z=2\arctan\frac y{|z|+x}$，所以$\Arg z$和$\Log z$都在$D$上连续。在负实轴上的每一点，$\Arg z$都不连续。

读法：把平面沿负实轴剪开，剩下的地方$\Arg z$连续地变。毛病全在剪开的那条线上：从上方走近是$\pi$，从下方走近是$-\pi$。

:::proof
**证明**：设${z=re^{i\theta}}$在$D$里，${\theta=\Arg z}$。这时${-\pi<\theta<\pi}$，${\cos\theta\ne-1}$。由半角公式，

$$
\tan\frac\theta2=\frac{\sin\theta}{1+\cos\theta}=\frac y{r+x}.
$$

$\frac\theta2$落在$\bigl(-\frac\pi2,\frac\pi2\bigr)$里，正是反正切函数（arctangent）的值域，所以${\theta=2\arctan\frac y{r+x}}$。

分母$r+x$总是正的。${x>0}$时显然。${x\le0}$时，负实轴和原点已经去掉，所以${y\ne0}$，${r>|x|}$。

于是$\Arg z$由连续函数复合而成，在$D$上连续。$\ln|z|$也连续，所以$\Log z$连续。

再看负实轴上的点$-a$，${a>0}$。那里${\Arg(-a)=\pi}$，可${\varepsilon\to0^+}$时${\Arg(-a-i\varepsilon)\to-\pi}$。所以$\Arg z$在那里不连续。
:::

::anchor{id="def-branch"}
设$G$是:term[区域]{id="math.complex-analysis.domain"}（domain），$F$在$G$上连续，并且对$G$里的每个$z$都有$e^{F(z)}=z$，就说$F$是$\log z$在$G$上的一个:term[分支]{id="math.complex-analysis.branch"}（branch）。为了得到分支而从平面上去掉的曲线叫作:term[支割线]{id="math.complex-analysis.branch-cut"}（branch cut）。

为什么这样定义：多值的$\log z$没法直接谈连续、求导。在每一点挑出一个值，挑得连续，就可以谈了。

$\Log$在$D$上连续，所以它就是一个分支，支割线是负实轴。${\Log z+2k\pi i}$也是。支割线可以换。比如去掉原点和:term[负虚轴]{id="math.complex-analysis.imaginary-axis"}（negative imaginary axis），让:term[辐角]{id="math.complex-analysis.argument"}取在$\bigl(-\frac\pi2,\frac{3\pi}2\bigr)$里，又得到别的分支。

边界情况：去掉原点的整个平面上，一个分支也没有。假如有分支$F$，沿单位圆看${n(t)=\Im F(e^{it})-t}$，${0\le t\le2\pi}$。

- $n(t)$是同一点$e^{it}$的两个辐角之差，只取$2\pi$的整数倍。它又连续，由介值定理（intermediate value theorem），它是常数。
- 可走完一圈回到出发点，$\Im F$的值不变，$t$却增加了$2\pi$。所以$n(0)$和$n(2\pi)$不相等，矛盾。

### 对数的导数

::anchor{id="thm-log-derivative"}
**定理**　$\log z$在:term[区域]{id="math.complex-analysis.domain"}$G$上的任何一个:term[分支]{id="math.complex-analysis.branch"}$F$都在$G$上:term[全纯]{id="math.complex-analysis.holomorphic-function"}（holomorphic），并且$F'(z)=\frac1z$。特别地，$\Log$在$D$上全纯，$(\Log z)'=\frac1z$。

读法：分支的定义只要求连续，可导是白送的。不管挑哪个分支，导数都是$\frac1z$。

:::proof
**证明**：设${z_0\in G}$，${w_0=F(z_0)}$。取$G$里另一点$z$，记${w=F(z)}$。${e^w=z\ne z_0}$，所以${w\ne w_0}$，可以写

$$
\frac{F(z)-F(z_0)}{z-z_0}=\frac{w-w_0}{e^w-e^{w_0}}.
$$

${z\to z_0}$时，由$F$连续，${w\to w_0}$。指数函数在$w_0$处的:term[复导数]{id="math.complex-analysis.complex-derivative"}（complex derivative）是$e^{w_0}$，见[$e^z$全纯](lesson:math.complex-analysis.holomorphic#thm-exp-holomorphic)。它不为$0$。所以右边趋于$\frac1{e^{w_0}}$，即$\frac1{z_0}$。
:::

这和实数里的[反函数的求导法则](lesson:math.calculus.implicit-differentiation#thm-inverse-derivative)（inverse function rule）是同一个道理。只是这里要先有连续的分支，「$w\to w_0$」才说得通。

边界情况：$\Log$在:term[负实轴]{id="math.complex-analysis.real-axis"}上不连续，更谈不上可导，尽管$\frac1z$在那里好好的。

### 复数的幂

::anchor{id="def-power"}
设$a$是:term[复数]{id="math.complex-analysis.complex-number"}。对$z\ne0$，规定$z^a=e^{a\log z}$，它的值随$\log z$的取法而定。$z\mapsto z^a$叫作:term[幂函数]{id="math.complex-analysis.power-function"}（power function），取$\Log z$得到的$e^{a\Log z}$叫作$z^a$的主值。

为什么这样定义：实数里${x^a=e^{a\ln x}}$（${x>0}$），这里把$\ln$换成:term[复对数]{id="math.complex-analysis.complex-logarithm"}。这样连指数是虚数的幂也有了意义。

主值在$D$上:term[全纯]{id="math.complex-analysis.holomorphic-function"}，求导公式也和实数时一样。由[求导法则](lesson:math.complex-analysis.complex-derivative#thm-derivative-rules)，

$$
\bigl(e^{a\Log z}\bigr)'=e^{a\Log z}\cdot\frac az=ae^{(a-1)\Log z},
$$

即$z^a$的导数是$az^{a-1}$，都取主值。

边界情况：$a$不是整数时，主值在:term[负实轴]{id="math.complex-analysis.real-axis"}上不连续。比如看$z^{1/3}$的主值在$-1$附近的样子。$z$从上方走近$-1$时，它趋于$e^{\pi i/3}$。从下方走近时，它趋于$e^{-\pi i/3}$。

::anchor{id="thm-power-values"}
**定理**　设$z\ne0$。$a$是整数时，$z^a$只有一个值，就是平常的整数次幂（$z^0=1$）。$a$是最简分数$\frac pq$（$q\ge2$）时，$z^a$恰有$q$个值，就是$z^p$的全部:term[$q$次方根]{id="math.complex-analysis.nth-root"}（nth root）。$a$是无理数或者不是实数时，$z^a$有无穷多个值。

读法：对数有无穷多个取法，乘上$a$再取指数，有的会变成同一个数。$a$是整数时全都相同，是分数时剩下有限个，别的情形两两不同。

:::proof
**证明**：$z^a$的各个值是

$$
e^{a(\Log z+2k\pi i)}=e^{a\Log z}e^{2k\pi ia}\qquad(k\text{ 是整数}).
$$

${e^w=1}$当且仅当$w$是$2\pi i$的整数倍，见[指数法则](lesson:math.complex-analysis.complex-exponential#thm-exp-addition)。所以$k$、$m$给出的值相同，当且仅当${(k-m)a}$是整数。分三种情形：

- $a$是整数。这对一切$k$、$m$都成立，只有一个值。由指数法则，它就是$e^{\Log z}$的$a$次幂，即平常的$z^a$。
- ${a=\frac pq}$是最简分数。这当且仅当$q$整除${k-m}$，所以恰有$q$个不同的值。它们的$q$次方都是${e^{p\Log z}=z^p}$。而$z^p$的$q$次方根也正好有$q$个，所以就是全部。
- $a$是无理数或不是实数。只有${k=m}$时才成立，值两两不同，有无穷多个。
:::

为什么有用：指数是虚数的幂也算得出来了。例如

$$
(-1)^i=e^{i\log(-1)}=e^{i(2k+1)\pi i}=e^{-(2k+1)\pi}.
$$

它有无穷多个值，每一个都是正实数。主值取${k=0}$，是$e^{-\pi}\approx0.043$。

${a=\frac1n}$时，$z^a$的各个值正是[复数的$n$次方根](lesson:math.complex-analysis.complex-roots#thm-nth-roots)一节的那些方根。主值是:term[辐角]{id="math.complex-analysis.argument"}在$\bigl(-\frac\pi n,\frac\pi n\bigr]$里的那一个。

边界情况：${z^az^b=z^{a+b}}$对主值成立，两边都是$e^{(a+b)\Log z}$。${(z^a)^b=z^{ab}}$却不一定，见常见误区。

## 几何图像

![两栏图。左边 z 平面去掉了负实轴（粗灰线），画着三个以原点为圆心的蓝色圆和七条从原点出发的绿色射线；右边 w 平面上是它们在 w = Log z 下的像：三个圆变成三条竖直的蓝色线段，七条射线变成七条水平的绿色线段，都落在两条虚线 Im w = π 和 Im w = −π 之间的带形里。](log-map.svg)

左边是去掉:term[负实轴]{id="math.complex-analysis.real-axis"}以后的$z$平面。蓝色的圆是${|z|=\frac12,1,2}$，绿色的射线:term[辐角]{id="math.complex-analysis.argument"}是$\frac{k\pi}4$（${k=-3,\dots,3}$）。右边是它们在$\Log$下的像（image）。

- 圆变成竖直线段${\Re w=\ln|z|}$，从$-\pi$走到$\pi$。
- 射线变成水平线段${\Im w=\theta}$，$\theta$是射线的辐角。

负实轴的上岸贴到带形的上边${\Im w=\pi}$，下岸贴到下边${\Im w=-\pi}$。两边相距$2\pi$，所以$\Log$在那里断开。

## 例题

### 例 1　解$e^z=1+\sqrt3i$

求满足方程的全部$z$，并指出哪一个是$1+\sqrt3i$的:term[对数主值]{id="math.complex-analysis.principal-logarithm"}。

**为什么想到这么做**：满足${e^z=w}$的$z$正是$w$的:term[复对数]{id="math.complex-analysis.complex-logarithm"}。先把$w$写成:term[指数形式]{id="math.complex-analysis.exponential-form"}（exponential form），就能照公式写出对数。

**推导**：${1+\sqrt3i=2e^{i\pi/3}}$，所以

$$
z=\log(1+\sqrt3i)=\ln2+i\Bigl(\frac\pi3+2k\pi\Bigr)\qquad(k\text{ 是整数}).
$$

对数主值取${k=0}$，是$\ln2+\frac{\pi i}3$。验算：${e^{\ln2+\pi i/3}=2\bigl(\cos\frac\pi3+i\sin\frac\pi3\bigr)=1+\sqrt3i}$。

这些解排在一条竖直线上，相邻两个隔$2\pi$。实数里${e^x=a}$（${a>0}$）只有一个解，这里变成了一整列。

### 例 2　$(-8)^{1/3}$的主值

求$(-8)^{1/3}$的主值和它的全部值。

**为什么想到这么做**：照定义，主值是$e^{\frac13\Log(-8)}$。全部的值就是$-8$的三个立方根。

**推导**：${\Log(-8)=\ln8+\pi i}$，所以主值是

$$
e^{\frac13\ln8+\frac{\pi i}3}=2e^{\pi i/3}=1+\sqrt3i.
$$

全部的值是$2e^{i(\pi+2k\pi)/3}$，${k=0,1,2}$，依次是

$$
1+\sqrt3i,\qquad-2,\qquad1-\sqrt3i.
$$

它们和[复数的$n$次方根](lesson:math.complex-analysis.complex-roots)一节的例 1 一致。

实数立方根$-2$不是主值。主值的:term[辐角]{id="math.complex-analysis.argument"}是${\frac13\Arg(-8)=\frac\pi3}$，而$-2$的辐角是$\pi$。所以计算器、程序按主值算$(-8)^{1/3}$时，给出的会是一个虚数。

## 常见误区

- 「${\Log(z_1z_2)=\Log z_1+\Log z_2}$。」只能说两边差$2\pi i$的整数倍。${\Log(-1)+\Log(-1)=2\pi i}$，而${\Log\bigl((-1)(-1)\bigr)=0}$。
- 「${(z^a)^b=z^{ab}}$。」对主值不一定成立。$\bigl((-1)^2\bigr)^{1/2}$的主值是${1^{1/2}=1}$，而${(-1)^1=-1}$。
- 「${(-8)^{1/3}=-2}$。」当作:term[复数]{id="math.complex-analysis.complex-number"}的幂，它有三个值，$-2$只是其中一个，主值是$1+\sqrt3i$（例 2）。在实数里约定立方根取实数，才把它写成$-2$。
