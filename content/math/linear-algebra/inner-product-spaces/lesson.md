---
id: math.linear-algebra.inner-product-spaces
title: |
  内积空间
goal: |
  会验证一个运算是不是内积（包括函数的积分内积），并使用柯西-施瓦茨不等式。
prerequisites: [math.linear-algebra.vector-spaces, math.linear-algebra.dot-product, math.calculus.fundamental-theorem]
minutes: 33
summary: |
  把点积的运算律当作定义，多项式、函数也就有了长度和夹角。
status: reviewed
---

## 这一节要回答的问题

只看区间$[0,1]$。常数函数$1$和函数$x$，:term[夹角]{id="math.linear-algebra.angle"}（angle）是多少度？

画在纸上，一条是水平线，一条是斜线，交成 45 度。可那是两条图线的夹角。[抽象向量空间](lesson:math.linear-algebra.vector-spaces)里说，函数本身也是向量。这里要量的，是这两个向量的夹角，答案不是 45 度。

函数没有现成的:term[分量]{id="math.linear-algebra.component"}（component），不能照[点积、长度与夹角](lesson:math.linear-algebra.dot-product)里的办法，把分量相乘再相加。那么量:term[长度]{id="math.linear-algebra.length"}（length）和夹角，究竟要用到:term[点积]{id="math.linear-algebra.dot-product"}（dot product）的哪几条性质？

## 讲解

### 内积

[点积的运算律](lesson:math.linear-algebra.dot-product#thm-dot-laws)说了三件事：

- :term[点积]{id="math.linear-algebra.dot-product"}对两个向量是对称的。
- 它对每个变量是线性的。
- 向量和自己的点积不小于$0$，只有$\vb 0$和自己的点积是$0$。

在$\R^n$里规定:term[长度]{id="math.linear-algebra.length"}、:term[夹角]{id="math.linear-algebra.angle"}、:term[正交]{id="math.linear-algebra.orthogonal"}（orthogonal）和:term[投影]{id="math.linear-algebra.projection"}（projection），靠的都只是这几条。所以在别的:term[向量空间]{id="math.linear-algebra.vector-space"}（vector space）里，只要规定一种满足这几条的运算，就能照样量长度、判断垂直。

::anchor{id="def-inner-product"}
设$V$是向量空间。如果对$V$中任意两个向量$\vb u$、$\vb v$规定了一个实数$\langle\vb u,\vb v\rangle$，并且对任意$\vb u,\vb v,\vb w\in V$和数$c$满足：(1) $\langle\vb u,\vb v\rangle=\langle\vb v,\vb u\rangle$；(2) $\langle\vb u+\vb w,\vb v\rangle=\langle\vb u,\vb v\rangle+\langle\vb w,\vb v\rangle$，$\langle c\vb u,\vb v\rangle=c\langle\vb u,\vb v\rangle$；(3) $\langle\vb v,\vb v\rangle\ge0$，并且只有$\vb v=\vb 0$时等于$0$，就说$\langle\ ,\ \rangle$是$V$上的一个:term[内积]{id="math.linear-algebra.inner-product"}（inner product），$V$连同这个内积叫作:term[内积空间]{id="math.linear-algebra.inner-product-space"}（inner product space）。

读法：内积给每两个向量配一个数。次序可以换，和可以拆开，倍数可以提出来，非零向量和自己配出的数是正的。

为什么这样定义：这三条正是点积的运算律。在$\R^n$里取${\langle\vb u,\vb v\rangle=\vb u\cdot\vb v}$，就是一个内积。由 (1)、(2)，内积对第二个变量也是线性的。第 (3) 条保证非零向量和自己的内积是正数，开平方才能当长度。

边界情况：在$\R^2$里只看第一个:term[分量]{id="math.linear-algebra.component"}，规定${\langle\vb u,\vb v\rangle=u_1v_1}$。它满足 (1)、(2)，却不满足 (3)：$(0,1)$不是$\vb 0$，和自己算出来却是 0。所以这不是内积。

同一个向量空间可以有不同的内积。在$\R^2$里取定两个正数$a$、$b$，规定

$$
\langle\vb u,\vb v\rangle=au_1v_1+bu_2v_2 .
$$

它是内积。(1)、(2) 看式子就知道成立。(3) 也成立，因为$au_1^2+bu_2^2$不小于 0，并且只在${u_1=u_2=0}$时为 0。

另一个例子是

$$
\langle\vb u,\vb v\rangle=u_1v_1+u_1v_2+u_2v_1+2u_2v_2 .
$$

例 1 验证它是内积。几何图像里会看到，它让$(1,0)$和$(-1,1)$互相正交。

### 函数的积分内积

多项式、函数组成的:term[向量空间]{id="math.linear-algebra.vector-space"}里没有现成的:term[分量]{id="math.linear-algebra.component"}，:term[内积]{id="math.linear-algebra.inner-product"}要换一种写法。先在$[a,b]$上均匀地取一些点$x_1,\dots,x_n$，相邻两点相距$\Delta x$。把函数在这些点上的值排成一列，当作分量。

两个连续函数$f$、$g$各得一列数。对应相乘、相加，再乘$\Delta x$，得$\sum f(x_i)g(x_i)\Delta x$。点取得越密，它越接近积分$\int_a^bf(x)g(x)\dd x$。

::anchor{id="thm-integral-inner-product"}
**积分给出内积**　设${a<b}$，在$[a,b]$上连续的函数全体记作$C[a,b]$，它是一个向量空间。对$f,g\in C[a,b]$，$\langle f,g\rangle=\int_a^bf(x)g(x)\dd x$是$C[a,b]$上的内积。

读法：两个函数逐点相乘，再在整个区间上积分，得到的数和点积有同样的三条性质。

:::proof
**证明思路**：(1) 来自${fg=gf}$，(2) 来自积分的线性性质。

再看 (3)。${f^2\ge0}$，所以${\int_a^bf^2\dd x\ge0}$。

设某一点$x_0$处${f(x_0)\ne0}$。由连续，在$x_0$附近的一小段上${f(x)^2>\frac12f(x_0)^2}$。这一小段上的积分是正的，别处的不是负的，合起来就大于 0。所以积分为 0 时，$f$处处为 0。
:::

这里要求连续，是为了第 (3) 条。要是允许不连续的函数，就有只在一个点不为$0$的函数。它不是零函数，平方的积分却是$0$。

例如在$[-\pi,\pi]$上，

$$
\begin{aligned}
\langle\sin x,\cos x\rangle&=\int_{-\pi}^{\pi}\sin x\cos x\dd x=0,\\
\langle\sin x,\sin x\rangle&=\int_{-\pi}^{\pi}\sin^2x\dd x=\pi .
\end{aligned}
$$

第一个内积是 0。照$\R^n$里的说法，$\sin x$和$\cos x$:term[正交]{id="math.linear-algebra.orthogonal"}。[傅里叶级数](lesson:math.analysis.fourier-series)里三角函数两两正交，说的正是这个内积。

### 范数、柯西-施瓦茨不等式与夹角

::anchor{id="def-norm"}
设$V$是:term[内积空间]{id="math.linear-algebra.inner-product-space"}。$\|\vb v\|=\sqrt{\langle\vb v,\vb v\rangle}$叫作$\vb v$的:term[范数]{id="math.linear-algebra.norm"}（norm），也叫:term[长度]{id="math.linear-algebra.length"}；$\|\vb v\|=1$的向量叫作:term[单位向量]{id="math.linear-algebra.unit-vector"}（unit vector）。$\langle\vb u,\vb v\rangle=0$时，说$\vb u$与$\vb v$:term[正交]{id="math.linear-algebra.orthogonal"}。

读法：长度是自己和自己的:term[内积]{id="math.linear-algebra.inner-product"}再开平方，正交就是内积为$0$。

为什么这样定义：在$\R^n$里取:term[点积]{id="math.linear-algebra.dot-product"}，$\|\vb v\|$就是原来的长度$|\vb v|$。这里用双竖线，是为了和数的绝对值区分。由 (2)、(3)，${\|c\vb v\|=|c|\,\|\vb v\|}$，并且只有$\vb 0$的范数是$0$。

在$C[a,b]$里，

$$
\|f-g\|^2=\int_a^b\bigl(f(x)-g(x)\bigr)^2\dd x .
$$

它量的是两个函数在整个区间上差多少，而不只是某一点的差。

边界情况：正交不要求两个向量非零，$\vb 0$和每个向量都正交。

::anchor{id="thm-pythagorean"}
**勾股定理（Pythagorean theorem）**　若$\vb u$与$\vb v$正交，则$\|\vb u+\vb v\|^2=\|\vb u\|^2+\|\vb v\|^2$。

读法：两条直角边的平方和等于斜边的平方。这在每个内积空间里都成立，对函数也一样。

:::proof
**证明思路**：按内积的线性展开，

$$
\|\vb u+\vb v\|^2=\|\vb u\|^2+2\langle\vb u,\vb v\rangle+\|\vb v\|^2 ,
$$

中间一项是$0$。
:::

::anchor{id="thm-cauchy-schwarz"}
**:term[柯西-施瓦茨不等式]{id="math.linear-algebra.cauchy-schwarz-inequality"}（Cauchy-Schwarz inequality）**　在内积空间里，$|\langle\vb u,\vb v\rangle|\le\|\vb u\|\,\|\vb v\|$，等号当且仅当$\vb u$、$\vb v$:term[线性相关]{id="math.linear-algebra.linearly-dependent"}（linearly dependent）时成立。

读法：内积的绝对值不超过两个长度之积。只有一个向量是另一个的倍数时，才取等号。

:::proof
**证明思路**：${\vb v=\vb 0}$时两边都是$0$，两个向量也线性相关。下面设${\vb v\ne\vb 0}$，取

$$
t=\frac{\langle\vb u,\vb v\rangle}{\|\vb v\|^2}.
$$

$t\vb v$就是$\vb u$在$\vb v$上的:term[投影]{id="math.linear-algebra.projection"}。直接算内积就知道，$\vb u-t\vb v$和$\vb v$正交。由勾股定理，

$$
\|\vb u\|^2=\|\vb u-t\vb v\|^2+t^2\|\vb v\|^2\ge t^2\|\vb v\|^2=\frac{\langle\vb u,\vb v\rangle^2}{\|\vb v\|^2}.
$$

两边乘$\|\vb v\|^2$再开平方，就是要证的不等式。等号成立，当且仅当${\vb u-t\vb v=\vb 0}$，也就是$\vb u$是$\vb v$的倍数。
:::

用到$C[a,b]$上，这个不等式说

$$
\Bigl(\int_a^bfg\dd x\Bigr)^2\le\int_a^bf^2\dd x\cdot\int_a^bg^2\dd x .
$$

单看积分，不容易想到它。把函数当成向量，它就只是「内积的绝对值不超过长度之积」。

有了这个不等式，就能照点积的办法规定:term[夹角]{id="math.linear-algebra.angle"}。

::anchor{id="def-angle"}
设$\vb u$、$\vb v$是内积空间里的两个非零向量。由$\cos\theta=\frac{\langle\vb u,\vb v\rangle}{\|\vb u\|\,\|\vb v\|}$、$0\le\theta\le\pi$确定的$\theta$，叫作$\vb u$与$\vb v$的夹角。

读法：用内积除以两个长度，得到的是夹角的余弦。

为什么这样定义：在$\R^n$里取点积，它就是原来的夹角。由柯西-施瓦茨不等式，右边总在$-1$和$1$之间，所以$\theta$恰好有一个。边界情况：$\vb 0$的长度是$0$，不能作除数，和它谈不上夹角。

::anchor{id="thm-triangle"}
**三角不等式（triangle inequality）**　在内积空间里，$\|\vb u+\vb v\|\le\|\vb u\|+\|\vb v\|$：两个向量之和的长度，不超过各自长度之和。

读法：先走$\vb u$再走$\vb v$，走过的路不会比直接走到终点短。

:::proof
**证明思路**：由柯西-施瓦茨不等式，${\langle\vb u,\vb v\rangle\le\|\vb u\|\,\|\vb v\|}$，所以

$$
\begin{aligned}
\|\vb u+\vb v\|^2&=\|\vb u\|^2+2\langle\vb u,\vb v\rangle+\|\vb v\|^2\\
&\le\|\vb u\|^2+2\|\vb u\|\,\|\vb v\|+\|\vb v\|^2\\
&=\bigl(\|\vb u\|+\|\vb v\|\bigr)^2 .
\end{aligned}
$$

两边开平方就得到结论。
:::

## 几何图像

![两幅平面图。左图标题「点积：单位圆」，画单位圆和两个基向量 e₁、e₂，下方写「e₁·e₂ = 0，长度都是 1」。右图标题「另一个内积：单位『圆』是椭圆」，画一个倾斜的椭圆和两个向量 (1, 0)、(−1, 1)，它们的终点都在椭圆上，在纸面上夹角是 135°，下方写「两个向量的内积为 0，长度都是 1」。](unit-circles.svg)

左图是$\R^2$里的:term[点积]{id="math.linear-algebra.dot-product"}。:term[长度]{id="math.linear-algebra.length"}为$1$的向量，终点组成单位圆。$\vb e_1$、$\vb e_2$长度都是$1$，互相:term[正交]{id="math.linear-algebra.orthogonal"}。

右图换成例 1 的:term[内积]{id="math.linear-algebra.inner-product"}${\langle\vb u,\vb v\rangle=u_1v_1+u_1v_2+u_2v_1+2u_2v_2}$。长度为$1$的向量，终点组成椭圆${u_1^2+2u_1u_2+2u_2^2=1}$。$(1,0)$和$(-1,1)$的终点都在椭圆上，两者的内积是

$$
1\cdot(-1)+1\cdot1+0\cdot(-1)+2\cdot0\cdot1=0 .
$$

在这个内积下，它们是一对互相正交的:term[单位向量]{id="math.linear-algebra.unit-vector"}，尽管在纸面上:term[夹角]{id="math.linear-algebra.angle"}是 135 度。换了内积，长度、垂直都跟着换。画在纸上看到的长短和角度，只是点积的量法。

## 例题

### 例 1　验证一个内积

在$\R^2$里规定$\langle\vb u,\vb v\rangle=u_1v_1+u_1v_2+u_2v_1+2u_2v_2$。验证它是:term[内积]{id="math.linear-algebra.inner-product"}，并求$\vb e_1$、$\vb e_2$在这个内积下的:term[长度]{id="math.linear-algebra.length"}和:term[夹角]{id="math.linear-algebra.angle"}。

**为什么想到这么做**：(1)、(2) 看式子就能验证。第 (3) 条要说明$\langle\vb u,\vb u\rangle$不会是负数，并且只在${\vb u=\vb 0}$时为$0$，配方最直接。

**推导**：交换$\vb u$、$\vb v$，中间两项互换，式子不变，(1) 成立。每一项对$\vb u$的分量都是一次的，(2) 成立。对第 (3) 条配方，

$$
\langle\vb u,\vb u\rangle=u_1^2+2u_1u_2+2u_2^2=(u_1+u_2)^2+u_2^2\ge0 .
$$

它等于 0 时，${u_2=0}$，${u_1+u_2=0}$，于是${\vb u=\vb 0}$。(3) 也成立。

再把$\vb e_1$、$\vb e_2$代进去，

$$
\|\vb e_1\|^2=1,\qquad\|\vb e_2\|^2=2,\qquad\langle\vb e_1,\vb e_2\rangle=1 .
$$

所以长度分别是$1$和$\sqrt2$，${\cos\theta=\frac1{\sqrt2}}$，夹角是 45 度。

这两个:term[标准基向量]{id="math.linear-algebra.standard-basis-vector"}（standard basis vectors）在这个内积下不再一样长，也不再互相垂直。

### 例 2　函数的长度和夹角

在$C[0,1]$里取:term[积分内积]{id="math.linear-algebra.inner-product"}${\langle f,g\rangle=\int_0^1f(x)g(x)\dd x}$。求$1$和$x$的:term[长度]{id="math.linear-algebra.length"}、:term[夹角]{id="math.linear-algebra.angle"}。再求常数$c$，使$x-c$和$1$:term[正交]{id="math.linear-algebra.orthogonal"}。

**为什么想到这么做**：长度和夹角按定义算积分就行。正交就是内积为$0$，这给出$c$的一次方程。

**推导**：先算三个积分，

$$
\begin{aligned}
\|1\|^2&=\int_0^11\dd x=1,\\
\|x\|^2&=\int_0^1x^2\dd x=\frac13,\\
\langle1,x\rangle&=\int_0^1x\dd x=\frac12 .
\end{aligned}
$$

所以长度分别是$1$和$\frac1{\sqrt3}$，

$$
\cos\theta=\frac{1/2}{1\cdot1/\sqrt3}=\frac{\sqrt3}2 ,\qquad\theta=30^\circ .
$$

这就是开头那个问题的答案：在$[0,1]$上，$1$和$x$的夹角是 30 度。纸上的 45 度，是两条图线的方向$(1,0)$、$(1,1)$在点积下的夹角，量的是另一对向量。函数的夹角还和区间有关。换成$[-1,1]$，$x$的积分是$0$，两个函数就正交了。

再求$c$。${\langle x-c,1\rangle=\frac12-c=0}$，得${c=\frac12}$。$x-\frac12$在$[0,1]$上的平均值是$0$：减去平均值，剩下的部分就和常数函数正交。

:term[柯西-施瓦茨不等式]{id="math.linear-algebra.cauchy-schwarz-inequality"}也对得上：${\langle1,x\rangle^2=\frac14}$，不超过${\|1\|^2\|x\|^2=\frac13}$。

## 常见误区

- 「:term[内积]{id="math.linear-algebra.inner-product"}就是对应:term[分量]{id="math.linear-algebra.component"}相乘再相加。」那只是$\R^n$里的:term[点积]{id="math.linear-algebra.dot-product"}。同一个$\R^2$上有许多内积（例 1）。函数没有现成的分量，$C[a,b]$里的内积用积分来算。
- 「满足对称和线性，就是内积。」还要第 (3) 条。给$\R^2$里的点积添一个负号，规定${\langle\vb u,\vb v\rangle=-\vb u\cdot\vb v}$，它照样对称、线性。可每个非零向量和自己算出来都是负数，开不了平方，不是内积。
- 「两个函数:term[正交]{id="math.linear-algebra.orthogonal"}，说明它们总有一个在每一点都等于 0。」$\sin x$、$\cos x$在$[-\pi,\pi]$上各自只在几个点为 0，内积却是 0。它们的乘积有正有负，积分时抵消了。
- 「两个向量正交不正交，和内积无关。」$(1,0)$、$(-1,1)$在例 1 的内积下正交，在点积下:term[夹角]{id="math.linear-algebra.angle"}是 135 度。
