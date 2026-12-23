---
id: math.complex-analysis.complex-exponential
title: |
  欧拉公式与复指数
goal: |
  会用泰勒级数理解欧拉公式$e^{i\theta}=\cos\theta+i\sin\theta$，并会对$e^{\lambda t}$（$\lambda$是复数）求导和积分。
prerequisites: [math.complex-analysis.complex-numbers, math.calculus.taylor-series]
minutes: 32
summary: |
  $e^{i\theta}=\cos\theta+i\sin\theta$；$e^{x+iy}=e^xe^{iy}$，$(e^{\lambda t})'=\lambda e^{\lambda t}$。
status: reviewed
---

## 这一节要回答的问题

$e$的实数次方总是正数。可是照[复数与复平面](lesson:math.complex-analysis.complex-numbers#def-exponential-form)里的记号，$e^{i\pi}$却等于$-1$。那里把${\cos\theta+i\sin\theta}$记作$e^{i\theta}$，理由只是它守着和指数一样的乘法法则。这会不会只是记号凑巧？

换个办法来试。$e^x$有泰勒级数（Taylor series）$1+x+\frac{x^2}{2!}+\cdots$。把$x$换成$i\pi$，一项一项加下去，加出来的真的是$-1$吗？

要是这条路走得通，指数是一般的:term[复数]{id="math.complex-analysis.complex-number"}（complex number）时，$e^z$又该怎样定义，怎样求导？

## 讲解

### 复数项级数

::anchor{id="def-complex-series"}
设$z_n=a_n+ib_n$，$a_n$、$b_n$是实数。如果$\sum a_n$和$\sum b_n$都收敛，和分别是$A$、$B$，就说:term[复数项级数]{id="math.complex-analysis.complex-series"}（series of complex numbers）$\sum z_n$收敛，和是$A+iB$。否则说它发散。

读法：把每一项拆成两半，带$i$的和不带$i$的，各加各的。两边都加得出来，才算加得出来。

为什么这样定义：:term[复数]{id="math.complex-analysis.complex-number"}由:term[实部]{id="math.complex-analysis.real-part"}（real part）、:term[虚部]{id="math.complex-analysis.imaginary-part"}（imaginary part）两个实数决定。在图上看，部分和（partial sum）是平面上的一串点。实部、虚部两列数分别收敛，就是这串点与$A+iB$的距离趋于$0$。

判断收敛有个省事的办法：先把各项都取:term[模]{id="math.complex-analysis.modulus"}（modulus）。如果$\sum|z_n|$收敛，$\sum z_n$就一定收敛。理由是$|a_n|$、$|b_n|$都不超过$|z_n|$。由比较判别法（comparison test），$\sum a_n$、$\sum b_n$都绝对收敛（absolute convergence），所以都收敛。

边界情况：反过来不成立。$\sum_{n=1}^\infty\frac{i^n}n$收敛。它的实部、虚部去掉等于$0$的项以后，都是交错级数（alternating series），各项的绝对值递减趋于$0$。可是各项取模以后，得到的是发散的调和级数（harmonic series）。

::anchor{id="thm-exp-series"}
**定理**　对每个复数$z$，级数$\sum_{n=0}^\infty\frac{z^n}{n!}$收敛。

读法：不管$z$离原点多远，朝哪个方向，这样加下去总有一个确定的和。$n$为$0$的那一项约定是$1$。

:::proof
**证明**：各项取模，得${\bigl|\frac{z^n}{n!}\bigr|=\frac{|z|^n}{n!}}$。级数$\sum\frac{|z|^n}{n!}$就是$e^x$的泰勒级数在${x=|z|}$处的样子，收敛（见[泰勒级数](lesson:math.calculus.taylor-series#thm-exp-sin-cos-series)）。由上面的办法，原级数收敛。
:::

### 欧拉公式

::anchor{id="thm-euler"}
**定理（:term[欧拉公式]{id="math.complex-analysis.euler-formula"}，Euler's formula）**　对每个实数$\theta$，${\sum_{n=0}^\infty\frac{(i\theta)^n}{n!}=\cos\theta+i\sin\theta}$。

:::proof
**证明**：$i$的乘方四个一循环，${i^{2k}=(-1)^k}$，${i^{2k+1}=(-1)^ki}$。所以这个级数前$2m+2$项的和是

$$
\sum_{n=0}^{2m+1}\frac{(i\theta)^n}{n!}=\sum_{k=0}^{m}\frac{(-1)^k\theta^{2k}}{(2k)!}+i\sum_{k=0}^{m}\frac{(-1)^k\theta^{2k+1}}{(2k+1)!}.
$$

它的:term[实部]{id="math.complex-analysis.real-part"}、:term[虚部]{id="math.complex-analysis.imaginary-part"}，正是$\cos\theta$、$\sin\theta$的麦克劳林多项式（Maclaurin polynomial）。由[泰勒级数](lesson:math.calculus.taylor-series#thm-exp-sin-cos-series)，${m\to\infty}$时它们分别趋于$\cos\theta$和$\sin\theta$。

级数收敛，部分和趋于它的和。上面只取了一部分部分和，它们也趋于同一个和，所以和是$\cos\theta+i\sin\theta$。
:::

读法：$e^x$的级数里，$i$的偶数次方是$\pm1$，拼出余弦。奇数次方是$\pm i$，拼出正弦。

现在回答开头的问题。取${\theta=\pi}$，照级数一项一项加，得到的和依次约是

$$
\begin{aligned}
&1,\quad 1+3.14i,\quad -3.93+3.14i,\\
&-3.93-2.03i,\quad 0.12-2.03i,\quad \dots
\end{aligned}
$$

开头几步跑得很远。加到第十项约是$-0.976+0.007i$，再加三项，约是$-0.9999-0.0004i$。它真的收在$-1$上，也就是${e^{i\pi}+1=0}$。

为什么重要：$e^x$等于它的级数，本来只对实数$x$说过。把同一个级数用到${x=i\theta}$上，得到的正是[复数与复平面](lesson:math.complex-analysis.complex-numbers#def-exponential-form)里记作$e^{i\theta}$的那个数。所以那个记号不是凑巧：它就是$e^x$的级数在$i\theta$处的和。

边界情况：公式里的$\theta$是实数。$\theta$是:term[复数]{id="math.complex-analysis.complex-number"}时，右边的$\cos\theta$、$\sin\theta$还没有定义。要到[复变函数与映射](lesson:math.complex-analysis.complex-functions#def-complex-sin-cos)里，才用复指数来定义。

### 复指数函数

::anchor{id="def-complex-exp"}
对:term[复数]{id="math.complex-analysis.complex-number"}${z=x+iy}$（$x$、$y$是实数），规定${e^z=e^xe^{iy}=e^x(\cos y+i\sin y)}$。函数${z\mapsto e^z}$叫作:term[复指数函数]{id="math.complex-analysis.complex-exponential"}（complex exponential function），也记作$\exp z$。

读法：$x$管大小，$y$管方向。$e^z$离原点的距离是$e^x$，方向是从:term[正实轴]{id="math.complex-analysis.real-axis"}（positive real axis）转过$y$角。

为什么这样定义：${y=0}$时它就是实的$e^x$，${x=0}$时就是:term[欧拉公式]{id="math.complex-analysis.euler-formula"}。更要紧的是，指数法则照样成立，见下面的定理。

也可以直接用级数$\sum\frac{z^n}{n!}$来定义，两种定义给出同一个函数。这可以由级数相乘看出来，以后[全纯函数的幂级数展开](lesson:math.complex-analysis.power-series)会换一条路，得到同一个结果。

级数相乘的办法是这样的。[用幂级数定义指数函数与对数](lesson:math.analysis.exp-log-construction#thm-exp-addition)一节把两个级数相乘，证明了实数的${\exp(x+y)=\exp x\cdot\exp y}$。同样的证明对复数也成立。取$x$和$iy$，再用欧拉公式，级数的和就是$e^x(\cos y+i\sin y)$。

边界情况：${|e^z|=e^x}$是正数，所以$e^z$永远不是$0$。$y$是$e^z$的一个:term[辐角]{id="math.complex-analysis.argument"}（argument）。$y$每增加$2\pi$，$e^z$就回到原处。

::anchor{id="thm-exp-addition"}
**定理**　对任意复数$z$、$w$，${e^{z+w}=e^ze^w}$。特别地，${e^{z+2\pi i}=e^z}$。另外，${e^z=1}$当且仅当${z=2k\pi i}$，$k$是整数。

读法：指数相加，函数值相乘，和实数时一样。和实数不一样的是，它有周期，沿竖直方向每走$2\pi$就重复一遍。

:::proof
**证明**：设${z=x+iy}$，${w=u+iv}$。由[乘法是旋转加伸缩](lesson:math.complex-analysis.complex-numbers#thm-multiplication)，${e^{iy}e^{iv}=e^{i(y+v)}}$。再用实数的指数法则，

$$
e^{z+w}=e^{x+u}e^{i(y+v)}=e^xe^u\,e^{iy}e^{iv}=e^ze^w.
$$

${e^{2\pi i}=\cos2\pi+i\sin2\pi=1}$，取${w=2\pi i}$，就得到${e^{z+2\pi i}=e^z}$。

设${e^z=1}$。两边取:term[模]{id="math.complex-analysis.modulus"}得${e^x=1}$，所以${x=0}$。剩下${\cos y+i\sin y=1}$，这要求$y$是$2\pi$的整数倍。反过来，${z=2k\pi i}$时显然${e^z=1}$。
:::

为什么有用：除法和乘方都跟着有了，${e^{-z}=\frac1{e^z}}$，${(e^z)^n=e^{nz}}$（$n$是整数）。特别地，${(e^{i\theta})^n=e^{in\theta}}$。求复数的:term[$n$次方根]{id="math.complex-analysis.nth-root"}（nth root）就靠它，见[复数的$n$次方根](lesson:math.complex-analysis.complex-roots)。

边界情况：由${e^z=e^w}$，只能推出$z-w$是$2\pi i$的整数倍，推不出两个数相等。实数的$e^x$在不同的点取不同的值，复数的$e^z$不是这样。

### 实变量的复值函数

::anchor{id="def-complex-valued-function"}
设$u$、$v$是区间$I$上的实函数，${g(t)=u(t)+iv(t)}$叫作实变量的:term[复值函数]{id="math.complex-analysis.complex-valued-function"}（complex-valued function）。$u$、$v$都可导时，规定$g'(t)=u'(t)+iv'(t)$。$u$、$v$在$[a,b]$上可积（integrable）时，规定$\int_a^bg(t)\,\dd t=\int_a^bu(t)\,\dd t+i\int_a^bv(t)\,\dd t$。

读法：把$t$想成时间，$g(t)$就是平面上一个动点的位置，$g'(t)$就是它的速度。求导、积分都是:term[实部]{id="math.complex-analysis.real-part"}、:term[虚部]{id="math.complex-analysis.imaginary-part"}各做各的。

为什么这样定义：这样规定的$g'(t)$，仍是差商（difference quotient）$\frac{g(t+h)-g(t)}h$的极限。实函数的几条规矩也都照样成立：

- 求导和积分的线性性，系数可以是:term[复数]{id="math.complex-analysis.complex-number"}。
- 乘积法则（product rule）。
- $g'$连续时，牛顿-莱布尼茨公式（Newton-Leibniz formula）$\int_a^bg'(t)\,\dd t=g(b)-g(a)$。

前两条把实部、虚部展开就能验证，第三条对实部、虚部分别用实函数的公式。

边界情况：复数不比大小，所以「单调」「最大值」这些说法，对$g$本身没有意义。只能对$|g|$、$\Re g$这些实函数说。

::anchor{id="thm-exp-derivative"}
**定理**　设$\lambda$是复数，$t$是实变量，则${(e^{\lambda t})'=\lambda e^{\lambda t}}$。${\lambda\ne0}$时，${\int_a^be^{\lambda t}\,\dd t=\frac{e^{\lambda b}-e^{\lambda a}}\lambda}$。

读法：和实数时的公式一字不差。求导一次，就乘以一个$\lambda$。积分一次，就除以一个$\lambda$。

:::proof
**证明**：设${\lambda=\alpha+i\beta}$，则${e^{\lambda t}=e^{\alpha t}\cos\beta t+ie^{\alpha t}\sin\beta t}$。实部、虚部分别求导，

$$
\begin{aligned}
\Re\,(e^{\lambda t})'&=\alpha e^{\alpha t}\cos\beta t-\beta e^{\alpha t}\sin\beta t,\\
\Im\,(e^{\lambda t})'&=\alpha e^{\alpha t}\sin\beta t+\beta e^{\alpha t}\cos\beta t.
\end{aligned}
$$

另一方面，$\lambda e^{\lambda t}$是${(\alpha+i\beta)e^{\alpha t}(\cos\beta t+i\sin\beta t)}$。展开以后，实部、虚部和上面两行相同。

再看积分。$\frac{e^{\lambda t}}\lambda$的导数是$e^{\lambda t}$，用牛顿-莱布尼茨公式即得。
:::

为什么有用：:term[常微分方程]{id="math.ode.ode"}（ordinary differential equation，ODE）里试${y=e^{\lambda x}}$时，复数$\lambda$也照样代。求两次导就乘两次$\lambda$，所以

$$
y''+ay'+by=(\lambda^2+a\lambda+b)e^{\lambda x},
$$

见[常系数齐次线性方程](lesson:math.ode.constant-coefficients)。积分公式还给出$\int_0^{2\pi}e^{int}\,\dd t=0$，其中$n$是非零整数。以后算:term[复积分]{id="math.complex-analysis.contour-integral"}（contour integral）常用到它。

边界情况：${\lambda=0}$时，积分公式的分母是$0$，不能用。这时被积函数恒等于$1$，积分直接就是$b-a$。

## 几何图像

:::anim{component="function-plot"}
range: { x: [-2, 2], y: [-0.2, 2.2] }
functions:
  - expr: "sqrt(max(0, 1 - x^2)) + 0*sqrt(1.01 - abs(x))"
    label: |
      单位圆的上半
points:
  - { x: "1", y: "0" }
  - { x: "1", y: "th" }
  - { x: "1 - th^2/2", y: "th" }
  - { x: "1 - th^2/2", y: "th - th^3/6" }
  - { x: "1 - th^2/2 + th^4/24", y: "th - th^3/6" }
  - { x: "1 - th^2/2 + th^4/24", y: "th - th^3/6 + th^5/120" }
  - { x: "1 - th^2/2 + th^4/24 - th^6/720", y: "th - th^3/6 + th^5/120" }
  - { x: "1 - th^2/2 + th^4/24 - th^6/720", y: "th - th^3/6 + th^5/120 - th^7/5040" }
  - { x: "1 - th^2/2 + th^4/24 - th^6/720 + th^8/40320", y: "th - th^3/6 + th^5/120 - th^7/5040" }
  - { x: "1 - th^2/2 + th^4/24 - th^6/720 + th^8/40320", y: "th - th^3/6 + th^5/120 - th^7/5040 + th^9/362880" }
sliders:
  - name: th
    min: 0
    max: 2
    step: 0.05
    default: 1.5
    label: |
      $\theta$
:::

蓝线是单位圆的上半。十个圆点依次是级数$\sum\frac{(i\theta)^n}{n!}$的部分和$S_0$到$S_9$，开头三个是

$$
S_0=1,\qquad S_1=1+i\theta,\qquad S_2=1+i\theta-\frac{\theta^2}2 .
$$

每加一项，走的方向比上一步向左转$90^\circ$，因为多乘了一个$i$。第$n$步的步长是$\frac{\theta^n}{n!}$，头两步以后，一步比一步短。

拖动$\theta$，圆点绕着弯，聚到单位圆上:term[辐角]{id="math.complex-analysis.argument"}为$\theta$的那一点，也就是$\cos\theta+i\sin\theta$。$\theta$越大，开头几步走得越远，要更多项才聚拢。

## 例题

### 例 1　三倍角公式

用:term[欧拉公式]{id="math.complex-analysis.euler-formula"}，把$\cos3\theta$和$\sin3\theta$用$\theta$的余弦、正弦表示出来。

**为什么想到这么做**：指数法则给出${e^{3i\theta}=(e^{i\theta})^3}$。左边是$\cos3\theta+i\sin3\theta$，右边用二项式展开，再比较:term[实部]{id="math.complex-analysis.real-part"}和:term[虚部]{id="math.complex-analysis.imaginary-part"}。

**推导**：记${c=\cos\theta}$，${s=\sin\theta}$，

$$
\begin{aligned}
(c+is)^3&=c^3+3c^2(is)+3c(is)^2+(is)^3\\
&=(c^3-3cs^2)+i(3c^2s-s^3).
\end{aligned}
$$

比较实部、虚部，再用${c^2+s^2=1}$，

$$
\begin{aligned}
\cos3\theta&=c^3-3cs^2=4\cos^3\theta-3\cos\theta,\\
\sin3\theta&=3c^2s-s^3=3\sin\theta-4\sin^3\theta.
\end{aligned}
$$

一个:term[复数]{id="math.complex-analysis.complex-number"}等式顶两个实数等式，一次展开就同时得到两个公式。换成别的正整数倍角，办法一样。

### 例 2　用复指数算积分

求$\int_0^\pi e^{2t}\cos3t\,\dd t$。

**为什么想到这么做**：$e^{2t}\cos3t$是$e^{(2+3i)t}$的:term[实部]{id="math.complex-analysis.real-part"}。用分部积分，要做两次再解方程。换成:term[复值函数]{id="math.complex-analysis.complex-valued-function"}$e^{(2+3i)t}$，一步就积出来，最后取实部。

**推导**：由上面的积分公式和${e^{3\pi i}=-1}$，

$$
\begin{aligned}
\int_0^\pi e^{(2+3i)t}\,\dd t&=\frac{e^{(2+3i)\pi}-1}{2+3i}=\frac{-e^{2\pi}-1}{2+3i}\\
&=-\frac{(e^{2\pi}+1)(2-3i)}{13}.
\end{aligned}
$$

积分的实部就是实部的积分，所以

$$
\int_0^\pi e^{2t}\cos3t\,\dd t=-\frac{2(e^{2\pi}+1)}{13}\approx-82.54 .
$$

顺带，:term[虚部]{id="math.complex-analysis.imaginary-part"}给出$\int_0^\pi e^{2t}\sin3t\,\dd t=\frac{3(e^{2\pi}+1)}{13}$。

积分是负的，看得出道理。$e^{2t}$长得很快，靠近$\pi$的那一段最要紧。$\cos3t$在$\bigl(\frac{5\pi}6,\pi\bigr]$上正好是负的。

## 常见误区

- 「$e^z$总是正数。」$e^z$一般不是实数，比如$e^{i\pi/4}$的:term[虚部]{id="math.complex-analysis.imaginary-part"}是$\frac{\sqrt2}2$。只有$z$的虚部是$\pi$的整数倍时，它才是实数，而且也可以是负的，比如$e^{i\pi}$。
- 「${e^z=e^w}$推出${z=w}$。」只能推出$z$、$w$相差$2\pi i$的整数倍。例如$e^{2\pi i}$和$e^0$都是$1$。
- 「${|e^z|=e^{|z|}}$。」应当是${|e^z|=e^{\Re z}}$。例如${|e^{i\pi}|=1}$，而${e^{|i\pi|}=e^\pi\approx23.1}$。
