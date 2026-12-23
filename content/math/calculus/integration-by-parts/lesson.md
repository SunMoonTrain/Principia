---
id: math.calculus.integration-by-parts
title: |
  分部积分法
goal: |
  会用分部积分法求被积函数是乘积形式的不定积分和定积分。
prerequisites: [math.calculus.fundamental-theorem]
minutes: 18
summary: |
  $\int uv'\,\dd x=uv-\int u'v\,\dd x$：把导数从一个因子挪到另一个因子上。
status: reviewed
---

## 这一节要回答的问题

在$[0,1]$上，曲线${y=x^8e^x}$没有一处低于横轴。它下面的面积是正数，还不到$0.31$。

有人从$\int_0^1e^x\,\dd x$起，用一条完全正确的公式一步步推到$\int_0^1x^8e^x\,\dd x$。他把$e$取作$2.718$，别的计算都没有算错，得到的却是$-3.9$。这条公式是怎么来的？错出在哪里？

要推出这条公式，先得会积两个函数的乘积，这并不简单。看$x\cos x$。两个因子的:term[原函数]{id="math.calculus.antiderivative"}（antiderivative）都好找，$\frac{x^2}2$和$\sin x$就是。可把它们乘起来，$\frac{x^2}2\sin x$求导得不到$x\cos x$。

求导时，有:term[乘积法则]{id="math.calculus.product-rule"}（product rule）对付乘积。把它倒过来，能不能求乘积的积分？

## 讲解

### 分部积分公式

::anchor{id="thm-integration-by-parts"}
**定理（:term[分部积分法]{id="math.calculus.integration-by-parts"}，integration by parts）**　设$u(x)$、$v(x)$在一个区间上有:term[连续]{id="math.calculus.continuous"}（continuous）的:term[导数]{id="math.calculus.derivative"}（derivative），则在这个区间上$\int u(x)v'(x)\,\dd x=u(x)v(x)-\int u'(x)v(x)\,\dd x$。

读法：积分号里原来是$v$带着导数。公式把导数挪给$u$，代价是先拿出一项$uv$，剩下的积分前面添一个负号。

道理：由:term[乘积法则]{id="math.calculus.product-rule"}，${(uv)'=u'v+uv'}$。所以$uv$是${u'v+uv'}$的一个:term[原函数]{id="math.calculus.antiderivative"}，

$$
\int u'v\,\dd x+\int uv'\,\dd x=uv+C.
$$

$u'v$和$uv'$都连续，各自都有原函数，所以左边可以拆成两个积分。把第一个积分移到右边，常数并进剩下的:term[不定积分]{id="math.calculus.indefinite-integral"}（indefinite integral）里，就是要证的式子。

形式上把$v'(x)\,\dd x$写成$\dd v$，公式也写成${\int u\,\dd v=uv-\int v\,\dd u}$。

为什么有用：公式把一个积分换成另一个积分。换来的那个更好积，才算划算。所以把:term[被积函数]{id="math.calculus.integrand"}（integrand）拆成$u$和$v'$两个因子时，照两条来挑：

- $u$选求导以后变简单的。
- $v'$选好积分的。

求$\int x\cos x\,\dd x$，取${u=x}$，${v'=\cos x}$。于是${v=\sin x}$，

$$
\int x\cos x\,\dd x=x\sin x-\int\sin x\,\dd x=x\sin x+\cos x+C.
$$

$\ln x$看上去不是乘积，可以把它看成$\ln x\cdot1$。设${x>0}$，取${u=\ln x}$，${v'=1}$。于是${v=x}$，

$$
\int\ln x\,\dd x=x\ln x-\int x\cdot\frac1x\,\dd x=x\ln x-x+C.
$$

边界情况：选反了会越积越难。还是$\int x\cos x\,\dd x$，这回取${u=\cos x}$，${v'=x}$。于是${v=\frac{x^2}2}$，

$$
\int x\cos x\,\dd x=\frac{x^2}2\cos x+\int\frac{x^2}2\sin x\,\dd x.
$$

等式没有错，可剩下的积分比原来的还复杂。

### 反复用，或者回到原式

多项式乘指数函数$e^x$，或者乘正弦、余弦时，取多项式当$u$。每用一次，多项式降一次。$n$次多项式要用$n$次。例如

$$
\begin{aligned}
\int x^2e^x\,\dd x&=x^2e^x-2\int xe^x\,\dd x\\
&=x^2e^x-2\Bigl(xe^x-\int e^x\,\dd x\Bigr)\\
&=\bigl(x^2-2x+2\bigr)e^x+C.
\end{aligned}
$$

$e^x\sin x$不一样。它的两个因子，求导、积分都不变简单。可用两次以后，会回到原来的积分。

记${I=\int e^x\sin x\,\dd x}$，两次都取三角函数当$u$：

$$
\begin{aligned}
I&=e^x\sin x-\int e^x\cos x\,\dd x\\
&=e^x\sin x-\Bigl(e^x\cos x+\int e^x\sin x\,\dd x\Bigr)\\
&=e^x(\sin x-\cos x)-I.
\end{aligned}
$$

右边又出现了$I$，前面却是负号。看上去绕了一圈白忙，其实得到了一个关于$I$的方程。把$I$移到左边，解出

$$
I=\frac12e^x(\sin x-\cos x)+C.
$$

边界情况：第二次要接着取三角函数当$u$。第二次改取$e^x$当$u$，就把第一次的结果原样退了回去，只得到${I=I}$。

### 定积分的分部积分

::anchor{id="thm-parts-definite"}
**定理**　设$u$、$v$在$[a,b]$上有:term[连续]{id="math.calculus.continuous"}的:term[导数]{id="math.calculus.derivative"}，则$\int_a^bu(x)v'(x)\,\dd x=u(x)v(x)\Big|_a^b-\int_a^bu'(x)v(x)\,\dd x$。

读法：和前面的公式一样，只是拿出来的那一项$uv$，要算它在两端的差。

道理：${(uv)'=u'v+uv'}$在$[a,b]$上连续。由:term[牛顿-莱布尼茨公式]{id="math.calculus.newton-leibniz-formula"}（Newton-Leibniz formula），

$$
\int_a^b(u'v+uv')\,\dd x=uv\Big|_a^b.
$$

再用:term[定积分]{id="math.calculus.definite-integral"}（definite integral）的线性（linearity）拆开、移项。比如取${u=x}$，${v'=\sin x}$，${v=-\cos x}$，

$$
\int_0^\pi x\sin x\,\dd x=-x\cos x\Big|_0^\pi+\int_0^\pi\cos x\,\dd x=\pi+0=\pi.
$$

为什么重要：$uv$在两端都是$0$时，端点项$uv\Big|_a^b$消失，只剩

$$
\int_a^buv'\,\dd x=-\int_a^bu'v\,\dd x.
$$

导数从一个因子挪到了另一个因子上，只差一个负号。变分法里常这样用，见[第一变分与欧拉-拉格朗日方程](lesson:math.calculus-of-variations.euler-lagrange)。

边界情况：端点项不为$0$时不能丢。$\int_0^1xe^x\,\dd x$的端点项是${xe^x\Big|_0^1=e}$。丢了它，结果就成了${-\int_0^1e^x\,\dd x=-(e-1)}$，是负的。可:term[被积函数]{id="math.calculus.integrand"}在$(0,1]$上是正的，积分不会是负数。

端点项有时正是要找的东西。[拉普拉斯变换](lesson:math.ode.laplace-transform)里对导数这样做，函数的初始值就是从端点项里来的。

## 几何图像

![横轴是 v、纵轴是 u，一条上升的曲线从 x = a 处的点 (v₁, u₁) 走到 x = b 处的点 (v₂, u₂)。曲线和横轴之间、v₁ 到 v₂ 的一块涂成蓝色，写着 ∫u dv；曲线和纵轴之间、u₁ 到 u₂ 的一块涂成绿色，写着 ∫v du；左下角从原点到 (v₁, u₁) 的小长方形涂成灰色，写着 u₁v₁。](parts-area.svg)

图里$u$、$v$都取正值，都随$x$递增。$x$变动时，点$\bigl(v(x),u(x)\bigr)$画出这条曲线。

蓝色一块在曲线和横轴之间，把它切成竖条。$x$处的一条，高是$u(x)$。它的宽就是$v$增加的那一点，约是$v'(x)\,\dd x$。加起来，面积是${\int u\,\dd v=\int_a^bu(x)v'(x)\,\dd x}$。

绿色一块在曲线和纵轴之间，改切成横条。同样的道理，面积是${\int v\,\dd u=\int_a^bv(x)u'(x)\,\dd x}$。

蓝、绿、灰三块拼起来是什么图形？从这张拼图可以直接读出:term[分部积分]{id="math.calculus.integration-by-parts"}的公式，见第 7 题。

## 例题

### 例 1　对数乘幂函数

求$\int x\ln x\,\dd x$（${x>0}$）。

**为什么想到这么做**：$\ln x$求导变成$\frac1x$，简单得多。$x$好积分。所以取${u=\ln x}$，${v'=x}$。反过来取，就要先积$\ln x$，绕远了。

**推导**：${v=\frac{x^2}2}$，

$$
\int x\ln x\,\dd x=\frac{x^2}2\ln x-\int\frac{x^2}2\cdot\frac1x\,\dd x=\frac{x^2}2\ln x-\frac{x^2}4+C.
$$

求导验一下，正好得回$x\ln x$。对数求导以后成了$\frac1x$，和$\frac{x^2}2$约掉一次。剩下的只是一个幂函数的积分，所以一步就完。

### 例 2　递推公式

记${I_n=\int_0^1x^ne^x\,\dd x}$（${n=0,1,2,\dots}$）。求$I_n$和$I_{n-1}$的关系，并算出$I_3$。

**为什么想到这么做**：取${u=x^n}$，${v'=e^x}$，:term[分部积分]{id="math.calculus.integration-by-parts"}一次。$x^n$降成$x^{n-1}$，剩下的积分正是$I_{n-1}$。端点项也好算：${n\ge1}$时，$x^ne^x$从 0 变到$e$。

**推导**：${n\ge1}$时，

$$
I_n=x^ne^x\Big|_0^1-n\int_0^1x^{n-1}e^x\,\dd x=e-nI_{n-1}.
$$

${I_0=\int_0^1e^x\,\dd x=e-1}$，从它起一步步推：

$$
\begin{aligned}
I_1&=e-I_0=1,\\
I_2&=e-2I_1=e-2,\\
I_3&=e-3I_2=6-2e\approx0.563.
\end{aligned}
$$

估一估大小：在$[0,1]$上${x^3\le x^3e^x\le ex^3}$，所以${\frac14\le I_3\le\frac e4\approx0.68}$。算出的数对得上。

开头那个人用的就是${I_n=e-nI_{n-1}}$。留着字母$e$，一直推到${n=8}$，

$$
I_8=14833e-40320\approx0.274.
$$

这才是那块面积。把$e$取作$2.718$，只少了约$0.0003$。可$e$前面乘着一万多，这一点误差就放大成了$4$左右。公式没有错，错在一开始就取了近似值：每推一步，上一步的误差都要乘上$n$。

## 常见误区

- 「$\int uv'\,\dd x=uv+\int u'v\,\dd x$。」符号错了。${(uv)'=u'v+uv'}$里，$u'v$那一项移到另一边要变号。
- 「哪个因子当$u$都一样。」公式对两种取法都成立，剩下的积分却难易不同。$\int x\cos x\,\dd x$取${u=\cos x}$，就越积越难。
- 「:term[定积分]{id="math.calculus.definite-integral"}:term[分部积分]{id="math.calculus.integration-by-parts"}时，只换掉积分，$uv$不用代上下限。」定积分是一个数。写成$uv-\int_a^bu'v\,\dd x$，结果里就混进了$x$。正确的是$uv\Big|_a^b-\int_a^bu'v\,\dd x$。
