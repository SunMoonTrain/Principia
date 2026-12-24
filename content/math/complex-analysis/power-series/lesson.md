---
id: math.complex-analysis.power-series
title: |
  全纯函数的幂级数展开
goal: |
  会证明全纯函数在圆盘内可以展开成幂级数，并由离中心最近的不全纯点判断收敛半径。
prerequisites: [math.complex-analysis.cauchy-integral-formula, math.complex-analysis.complex-power-series, math.complex-analysis.complex-logarithm]
minutes: 40
summary: |
  圆盘里全纯就能展开成幂级数，收敛半径至少到最近的不全纯点。
status: reviewed
---

## 这一节要回答的问题

实函数$\frac1{1+x^2}$处处光滑，它在$0$处的展开式却只在${|x|<1}$里成立。[复幂级数](lesson:math.complex-analysis.complex-power-series)一节第 6 题说明了原因：毛病出在:term[实轴]{id="math.complex-analysis.real-axis"}（real axis）以外的$\pm i$。

现在换到$1$处，把同一个函数按$x-1$的幂展开。在实轴上看，它往两边都没有异样。展开式还是会停下来。一个系数也不算，能不能说出它停在哪里？

再问一般的。幂级数（power series）在:term[收敛圆盘]{id="math.complex-analysis.disc-of-convergence"}（disc of convergence）里:term[全纯]{id="math.complex-analysis.holomorphic-function"}（holomorphic）。反过来，全纯函数在每一点附近都能写成幂级数吗？

## 讲解

### 全纯函数的泰勒展开

::anchor{id="thm-taylor"}
**定理**　设$f$在以$a$为圆心、半径为$R$的:term[开圆盘]{id="math.complex-analysis.open-disc"}（open disc）$\Delta$上:term[全纯]{id="math.complex-analysis.holomorphic-function"}，${0<R\le+\infty}$，${R=+\infty}$时$\Delta$是整个平面。则$f$在$\Delta$上无穷次可导，并且对$\Delta$里的每个$z$，${f(z)=\sum_{n=0}^\infty a_n(z-a)^n}$，其中${a_n=\frac{f^{(n)}(a)}{n!}}$。右边叫作$f$在$a$处的泰勒级数（Taylor series），系数也可以写成${a_n=\frac1{2\pi i}\oint_{C_r}\frac{f(\zeta)}{(\zeta-a)^{n+1}}\,\dd\zeta}$，$C_r$是圆周${|\zeta-a|=r}$，${0<r<R}$，取逆时针方向。

读法：在一个圆盘里全纯的函数，在整个圆盘里都等于自己在圆心处的泰勒级数。

:::proof
**证明**：取定$r$，再取定$C_r$里面的一点$z$。记${\rho=|z-a|}$，它小于$r$。对$C_r$上的$\zeta$，记${q=\frac{z-a}{\zeta-a}}$。这时${|q|=\frac\rho r<1}$。

把$\frac1{\zeta-z}$写成$\frac1{\zeta-a}\cdot\frac1{1-q}$，再用等比数列求和

$$
\frac1{1-q}=\sum_{n=0}^{N-1}q^n+\frac{q^N}{1-q},
$$

就得到

$$
\frac1{\zeta-z}=\sum_{n=0}^{N-1}\frac{(z-a)^n}{(\zeta-a)^{n+1}}+\frac{(z-a)^N}{(\zeta-a)^N(\zeta-z)}.
$$

两边乘以$\frac{f(\zeta)}{2\pi i}$，沿$C_r$积分。由:term[柯西积分公式]{id="math.complex-analysis.cauchy-integral-formula"}（Cauchy's integral formula），左边是$f(z)$，所以

$$
f(z)=\sum_{n=0}^{N-1}c_n(z-a)^n+E_N,
$$

其中

$$
\begin{aligned}
c_n&=\frac1{2\pi i}\oint_{C_r}\frac{f(\zeta)}{(\zeta-a)^{n+1}}\,\dd\zeta,\\
E_N&=\frac1{2\pi i}\oint_{C_r}\frac{f(\zeta)(z-a)^N}{(\zeta-a)^N(\zeta-z)}\,\dd\zeta.
\end{aligned}
$$

再说明$E_N$趋于$0$。$f$在$C_r$上连续，所以有界，设那里${|f|\le M}$。圆周上的点到$z$的距离不小于$r-\rho$。由:term[ML 不等式]{id="math.complex-analysis.ml-inequality"}（ML inequality），

$$
|E_N|\le\frac1{2\pi}\cdot\frac{M\rho^N}{r^N(r-\rho)}\cdot2\pi r=\frac{Mr}{r-\rho}\Bigl(\frac\rho r\Bigr)^N.
$$

${N\to\infty}$时右边趋于$0$。$z$是$C_r$里面的任一点，所以

$$
f(z)=\sum_{n=0}^\infty c_n(z-a)^n\qquad(|z-a|<r).
$$

然后求$c_n$。上面的级数在${|z-a|<r}$里收敛，收敛半径（radius of convergence）至少是$r$。由[逐项求导的定理](lesson:math.complex-analysis.complex-power-series#thm-termwise-complex)，它的和$f$在${|z-a|<r}$里无穷次可导，并且${f^{(n)}(a)=n!\,c_n}$。所以${c_n=\frac{f^{(n)}(a)}{n!}}$，和$r$取多大无关。

最后，$\Delta$里每一点到圆心的距离都小于$R$。在这个距离和$R$之间取$r$，这一点就在$C_r$里面。所以展开式在整个$\Delta$里成立。
:::

为什么想到这么做：柯西积分公式里，$z$只出现在$\frac1{\zeta-z}$里。把它展开成等比级数，再逐项积分，就得到幂级数。

为什么有用：全纯函数在圆盘里的值，由它在圆心的各阶导数完全决定。

展开式又是唯一的。假如在圆心附近，$f$还等于幂级数$\sum b_n(z-a)^n$的和。由逐项求导，$b_n$也等于$\frac{f^{(n)}(a)}{n!}$。所以不管用什么办法，只要得到了一个以$a$为中心、和是$f$的幂级数，它就是泰勒级数。

边界情况：要整个圆盘都落在全纯的范围里，才保证展开式成立。$\frac1z$在去掉原点的平面上全纯。以$1$为圆心、不含原点的圆盘，半径最多是$1$。函数在$1$处的展开式是$\sum(-1)^n(z-1)^n$，也只在${|z-1|<1}$里收敛。

### 全纯与解析

::anchor{id="def-analytic"}
设$D$是:term[开集]{id="math.complex-analysis.open-set"}（open set）。如果对$D$里每一点$z_0$，$f$在以$z_0$为圆心的某个:term[开圆盘]{id="math.complex-analysis.open-disc"}里等于一个幂级数$\sum b_n(z-z_0)^n$的和，就说$f$在$D$上解析，$f$叫作$D$上的:term[解析函数]{id="math.complex-analysis.analytic-function"}（analytic function）。

读法：在每一点附近，函数都能用一个以这点为中心的幂级数表示。

为什么这样定义：一个级数的:term[收敛圆盘]{id="math.complex-analysis.disc-of-convergence"}可能盖不住整个$D$，像上面的$\frac1z$。所以不要求一个级数管到底，只要求每一点附近各有一个。

边界情况：实函数无穷次可导，还不能保证这样表示，例子是[泰勒级数](lesson:math.calculus.taylor-series#thm-taylor-series-sum)一节的$e^{-1/x^2}$。换成复变量，沿虚轴靠近$0$，它却是${e^{1/y^2}\to+\infty}$。所以它在$0$处不全纯。

::anchor{id="thm-holomorphic-analytic"}
**定理**　$f$在开集$D$上:term[全纯]{id="math.complex-analysis.holomorphic-function"}，当且仅当$f$在$D$上解析。

读法：全纯只要求每一点能求导一次，解析要求每一点附近都是幂级数。后者看上去强得多，其实是一回事。

:::proof
**证明**：先设$f$在$D$上全纯。$D$是开集，它的每一点$z_0$都是某个含在$D$里的开圆盘的圆心。由泰勒展开的定理，$f$在这个圆盘里等于它在$z_0$处的泰勒级数，所以解析。

再设$f$在$D$上解析。任取一点$z_0$，$f$在它附近等于一个幂级数的和。由[逐项求导的定理](lesson:math.complex-analysis.complex-power-series#thm-termwise-complex)，这个和在收敛圆盘里全纯，所以$f$在$z_0$处全纯。
:::

为什么有用：[柯西-黎曼方程与全纯函数](lesson:math.complex-analysis.holomorphic#def-holomorphic)一节说过两者等价，这里兑现了。从此「全纯」和「解析」可以互换。

边界情况：等价说的是在开集上。$|z|^2$只在$0$这一点:term[复可导]{id="math.complex-analysis.complex-derivative"}（complex differentiable），在$0$附近不全纯。所以不管圆盘取多小，它在$0$附近都不等于一个以$0$为中心的幂级数的和。

### 收敛半径和最近的不全纯点

::anchor{id="thm-radius-nearest"}
**定理**　设$f$在以$a$为圆心、半径为$R$的:term[开圆盘]{id="math.complex-analysis.open-disc"}上:term[全纯]{id="math.complex-analysis.holomorphic-function"}，则$f$在$a$处的泰勒级数的收敛半径至少是$R$。如果圆周${|z-a|=R}$上有一点$p$，使$z$在圆盘里趋于$p$时${|f(z)|\to+\infty}$，收敛半径就恰好是$R$。

读法：圆盘里全纯，级数就在整个圆盘里收敛。圆盘边上要是有一点，函数在那里冲向无穷大，级数也就到此为止。

:::proof
**证明**：由泰勒展开的定理，级数在整个圆盘里收敛，所以收敛半径至少是$R$。

再设圆周上有这样的点$p$。假如收敛半径比$R$大，级数就在一个含$p$的更大的圆盘里收敛。它的和$S$在那里全纯，所以在$p$处连续。于是在$p$附近，${|S|\le|S(p)|+1}$。

可是在原来的圆盘里${S=f}$。所以$z$在圆盘里趋于$p$时，$|f(z)|$有界。这和它趋于$+\infty$矛盾。
:::

为什么有用：估计泰勒级数在哪里收敛，不必求系数。先找离$a$最近的、$f$不全纯的点，它到$a$的距离是收敛半径的下界。再看$f$在那里是不是趋于无穷大。如果是，收敛半径就恰好是这个距离（例 1）。

实函数的展开式在:term[实轴]{id="math.complex-analysis.real-axis"}上停下来，原因常常是:term[复平面]{id="math.complex-analysis.complex-plane"}（complex plane）上的这种点。

边界情况：后一半的条件不能省。$f$在最近的不全纯点附近没有趋于无穷大时，收敛半径可以比这个距离大，见第 8 题。

还有，公式没有定义的点不一定不全纯。看$\frac{\sin z}z$在$0$处的样子。${z\ne0}$时，把$\sin z$的级数除以$z$，

$$
\frac{\sin z}z=\sum_{n=0}^\infty\frac{(-1)^nz^{2n}}{(2n+1)!}.
$$

右边对一切$z$收敛，在$0$处等于$1$。所以补上${f(0)=1}$以后，$f$是:term[整函数]{id="math.complex-analysis.entire-function"}（entire function），收敛半径是$+\infty$。[古尔萨定理](lesson:math.complex-analysis.goursat)一节例 2 说过「以后会知道」的，就是这件事。

### 导数为零的点附近

::anchor{id="thm-local-form"}
**定理**　设$f$在以$z_0$为圆心的:term[开圆盘]{id="math.complex-analysis.open-disc"}$\Delta$上:term[全纯]{id="math.complex-analysis.holomorphic-function"}，不是常数，$n$是使${f^{(n)}(z_0)\ne0}$的最小正整数。则${f(z)-f(z_0)=(z-z_0)^ng(z)}$，其中$g$在$\Delta$上全纯，${g(z_0)=\frac{f^{(n)}(z_0)}{n!}\ne0}$。

读法：离开$z_0$一点点时，函数值的改变量差不多就是一个不为零的常数乘以$(z-z_0)^n$。

:::proof
**证明**：由泰勒展开的定理，在$\Delta$里

$$
f(z)-f(z_0)=\sum_{k\ge1}a_k(z-z_0)^k,\qquad a_k=\frac{f^{(k)}(z_0)}{k!}.
$$

假如这些$a_k$全是$0$，函数在$\Delta$上就是常数。所以总有不为$0$的系数，这样的$n$存在，它前面的系数都是$0$。令

$$
g(z)=\sum_{k\ge n}a_k(z-z_0)^{k-n}.
$$

${z\ne z_0}$时，它的各项就是上面级数的各项除以$(z-z_0)^n$。所以它也收敛，和是$\frac{f(z)-f(z_0)}{(z-z_0)^n}$。

于是$g$的级数在整个$\Delta$里收敛。由逐项求导的定理，$g$在$\Delta$上全纯。又${g(z_0)=a_n}$，不为$0$。
:::

为什么有用：它说明了导数为零的点怎样改变夹角。设曲线$z(t)$从$z_0$出发，在那里的切向量$z'(0)$不为零。它的像（image）是${w(t)=f(z(t))}$。$t$从正的一侧趋于$0$时，

$$
\frac{w(t)-f(z_0)}{t^n}=\Bigl(\frac{z(t)-z_0}t\Bigr)^ng(z(t))\to z'(0)^ng(z_0).
$$

右边不为$0$，所以像从$f(z_0)$出发时有确定的方向，:term[辐角]{id="math.complex-analysis.argument"}（argument）是${n\arg z'(0)+\arg g(z_0)}$。两条曲线的像都多转了同一个$\arg g(z_0)$，相减时抵消。所以夹角变成原来的$n$倍，差$2\pi$的整数倍不计。[共形映射](lesson:math.complex-analysis.conformal-maps)一节提前用过这个说法，这里兑现了。

边界情况：${n=1}$就是${f'(z_0)\ne0}$，夹角不变，回到共形的情形。

## 几何图像

![复平面上两个圆盘：以 0 为圆心、半径为 1 的蓝色圆盘，以 1 为圆心、半径为 √2 的绿色圆盘。两个圆周都经过圆点 i 和 −i。圆心 0、1 也画成圆点。绿色圆周和实轴交于两个圆点，左边的写着 1 − √2，右边的写着 1 + √2。](discs.svg)

$\frac1{1+z^2}$在$\pm i$处分母为$0$，在别处:term[全纯]{id="math.complex-analysis.holomorphic-function"}。以$0$为中心，$\pm i$的距离是$1$，泰勒级数在蓝色圆盘里收敛。以$1$为中心，$\pm i$的距离是$\sqrt2$，泰勒级数在绿色圆盘里收敛。

两个圆周都正好碰到$\pm i$。${z\to\pm i}$时${|f(z)|\to+\infty}$，所以半径不能再大。只看:term[实轴]{id="math.complex-analysis.real-axis"}，只看得到圆盘截出的两段，看不到是谁挡住了它们。

## 例题

### 例 1　$\frac1{1+z^2}$的收敛半径

求$\frac1{1+z^2}$在$0$处和在$1$处的泰勒级数的收敛半径。再写出它在$0$处的泰勒级数。

**为什么想到这么做**：不必求系数，找离中心最近的、函数不:term[全纯]{id="math.complex-analysis.holomorphic-function"}的点。再看函数在那里是不是趋于无穷大。

**推导**：${1+z^2=0}$只在${z=\pm i}$处成立，函数在别处全纯。$z$趋于这两点时，分母趋于$0$，所以函数的:term[模]{id="math.complex-analysis.modulus"}（modulus）趋于$+\infty$。

以$0$为中心，它们的距离都是$1$。以$1$为中心，距离都是$\sqrt2$。所以两个收敛半径分别是$1$和$\sqrt2$。

${|z|<1}$时，这个函数是公比为$-z^2$的等比级数的和，

$$
\frac1{1+z^2}=\sum_{n=0}^\infty(-z^2)^n=\sum_{n=0}^\infty(-1)^nz^{2n}.
$$

展开式是唯一的，所以这就是它在$0$处的泰勒级数。

开头的问题也有了答案。把$\frac1{1+x^2}$按$x-1$的幂展开，展开式在$(1-\sqrt2,\,1+\sqrt2)$里成立。这一段大约是从$-0.41$到$2.41$，再往外就发散。停在哪里，由:term[实轴]{id="math.complex-analysis.real-axis"}外的两个点决定。

### 例 2　$e^z$的泰勒级数

求$e^z$在$0$处的泰勒级数。

**为什么想到这么做**：$e^z$是:term[整函数]{id="math.complex-analysis.entire-function"}，展开式在整个平面上成立。各阶导数又都是它自己，系数马上就能写出来。

**推导**：各阶导数都是$e^z$，在$0$处都等于$1$。所以${a_n=\frac1{n!}}$。对一切$z$，

$$
e^z=\sum_{n=0}^\infty\frac{z^n}{n!},
$$

收敛半径是$+\infty$。

[欧拉公式与复指数](lesson:math.complex-analysis.complex-exponential#def-complex-exp)一节说过，以后会换一条路得到这个结果，就是这里。它只用到两件事：$e^z$处处:term[全纯]{id="math.complex-analysis.holomorphic-function"}，求导以后不变。整函数在一点的各阶导数知道了，它在整个平面上的值就全定了。

## 常见误区

- 「实函数在整个:term[实轴]{id="math.complex-analysis.real-axis"}上无穷次可导，泰勒级数就在整个实轴上收敛。」$\frac1{1+x^2}$在$0$处的泰勒级数只在${|x|<1}$里收敛。挡住它的是:term[复平面]{id="math.complex-analysis.complex-plane"}上的$\pm i$。
- 「泰勒级数在整个:term[收敛圆盘]{id="math.complex-analysis.disc-of-convergence"}里都等于原来的函数。」函数在整个收敛圆盘里:term[全纯]{id="math.complex-analysis.holomorphic-function"}时，才保证这样。反例是$\Log z$在$-1+i$处的泰勒级数。它的收敛圆盘越过了负实轴，越过去以后，和就不再是$\Log z$，差多少见第 8 题。
- 「泰勒级数的系数要先求出各阶导数才能算。」也可以借已知的级数。$\frac1{1+z^2}$的由等比级数得到，$\frac{\sin z}z$的由正弦的级数除以$z$得到。展开式是唯一的，它们就是泰勒级数。
