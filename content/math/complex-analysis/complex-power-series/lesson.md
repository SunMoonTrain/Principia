---
id: math.complex-analysis.complex-power-series
title: |
  复幂级数
goal: |
  会求复幂级数的收敛圆盘，并知道幂级数在收敛圆盘内全纯、可以逐项求导。
prerequisites: [math.complex-analysis.holomorphic, math.analysis.power-series-theory]
minutes: 28
summary: |
  $\sum a_n(z-a)^n$在收敛圆盘内绝对收敛、全纯，导数就是逐项求导的级数。
status: reviewed
---

## 这一节要回答的问题

实数的幂级数（power series）$\sum_{n=1}^\infty\frac{(x-1)^n}{n\cdot2^n}$在${-1\le x<3}$时收敛。现在把$x$换成:term[复数]{id="math.complex-analysis.complex-number"}（complex number）$z$。

拿$2+2i$和$1-1.9i$两个点来试。它们的:term[实部]{id="math.complex-analysis.real-part"}（real part）都在这一段里，离:term[实轴]{id="math.complex-analysis.real-axis"}（real axis）也差不多远。可是级数在其中一点收敛，在另一点发散。

不逐项去算，能看出是哪一点收敛吗？平面上收敛的点合起来是什么形状？级数收敛时，和函数（sum function）在复数的意义下可导吗，能不能一项一项地求导？

## 讲解

### 收敛圆盘

::anchor{id="thm-complex-abel"}
**定理**　设$a$、$z_1$、$a_n$都是:term[复数]{id="math.complex-analysis.complex-number"}，${z_1\ne a}$，并且数列$\{a_n(z_1-a)^n\}$有界，比如${\sum a_n(z_1-a)^n}$收敛。则对满足${|z-a|<|z_1-a|}$的每个$z$，$\sum a_n(z-a)^n$绝对收敛（absolute convergence）。这是复数版的阿贝尔引理（Abel's lemma）。

读法：级数在一点收敛，离中心比它近的点就都绝对收敛，不管这些点在中心的哪个方向。

:::proof
**证明**：设对一切$n$都有${|a_n(z_1-a)^n|\le M}$。记${q=\frac{|z-a|}{|z_1-a|}}$，则${0\le q<1}$，并且

$$
|a_n(z-a)^n|=|a_n(z_1-a)^n|\,q^n\le Mq^n .
$$

等比级数$\sum Mq^n$收敛。由比较判别法（comparison test），${\sum|a_n(z-a)^n|}$收敛。各项取:term[模]{id="math.complex-analysis.modulus"}（modulus）以后收敛的:term[复数项级数]{id="math.complex-analysis.complex-series"}（series of complex numbers）一定收敛（见[欧拉公式与复指数](lesson:math.complex-analysis.complex-exponential#def-complex-series)）。
:::

::anchor{id="def-disc-of-convergence"}
对复系数的幂级数$\sum a_n(z-a)^n$，取实幂级数$\sum|a_n|x^n$的收敛半径（radius of convergence）$R$（${0\le R\le+\infty}$）。圆盘$\{z:|z-a|<R\}$叫作它的:term[收敛圆盘]{id="math.complex-analysis.disc-of-convergence"}（disc of convergence），$R$也叫这个复幂级数的收敛半径。

读法：把每个系数换成它的模，得到一个实幂级数。实幂级数的收敛半径，就是圆盘的半径。

为什么这样定义：由下面的定理，级数在圆盘里面绝对收敛，在圆盘和它的圆周以外发散。名字正是由此而来。

怎样算$R$：它只和$|a_n|$有关，可以用[柯西-阿达马公式](lesson:math.analysis.power-series-theory#thm-cauchy-hadamard)（Cauchy-Hadamard formula）。记${\rho=\limsup\sqrt[n]{|a_n|}}$，则${R=\frac1\rho}$。分母是$0$时，约定$R$是$+\infty$。分母是$+\infty$时，约定$R$是$0$。

边界情况有三种：

- ${R=0}$时圆盘是空集，级数只在中心$a$收敛。
- ${R=+\infty}$时圆盘是整个平面。
- ${0<R<+\infty}$时，圆周${|z-a|=R}$叫作收敛圆周（circle of convergence）。定理管不到圆周上的点，要另外判断。例 1 的级数在圆周上有的点收敛，有的点发散。

::anchor{id="thm-disc-of-convergence"}
**定理**　设$R$是$\sum a_n(z-a)^n$的收敛半径。${|z-a|<R}$时级数绝对收敛，${|z-a|>R}$时级数发散。

读法：点不在圆周上时，级数收不收敛，只看这个点离中心多远。

:::proof
**证明**：先设${|z-a|<R}$。由实幂级数[收敛半径的定义](lesson:math.analysis.power-series-theory#def-radius)，$\sum|a_n|x^n$在${x=|z-a|}$处收敛。它就是原级数各项取模以后的级数，所以原级数绝对收敛。

再设${|z-a|>R}$。假如原级数在这个$z$处收敛，取$r$满足${R<r<|z-a|}$。点$a+r$离中心比$z$近。

由复数版的阿贝尔引理，级数在$a+r$处绝对收敛，也就是$\sum|a_n|r^n$收敛。可是${r>R}$，这和$R$是$\sum|a_n|x^n$的收敛半径矛盾。
:::

### 逐项求导

::anchor{id="thm-termwise-complex"}
**定理**　设$\sum a_n(z-a)^n$的收敛半径${R>0}$，和函数是$f(z)$。则$f$在:term[收敛圆盘]{id="math.complex-analysis.disc-of-convergence"}里:term[全纯]{id="math.complex-analysis.holomorphic-function"}（holomorphic），${f'(z)=\sum_{n\ge1}na_n(z-a)^{n-1}}$，右边的收敛半径也是$R$。

读法：在收敛圆盘里，幂级数可以像多项式那样一项一项地求导，收敛半径不变。

:::proof
**证明**：不妨设${a=0}$。由[逐项求导的定理](lesson:math.analysis.power-series-theory#thm-termwise)的（1），实幂级数逐项求导，收敛半径不变。对$\sum|a_n|x^n$逐项求导两次，先后得到

$$
\sum n|a_n|x^{n-1},\qquad\sum n(n-1)|a_n|x^{n-2}.
$$

它们的收敛半径都是$R$。前一个说明，定理右边那个级数的收敛半径是$R$。

在收敛圆盘里取定$z$，再取$r$满足${|z|<r<R}$。设$h$是:term[复数]{id="math.complex-analysis.complex-number"}，${0<|h|\le r-|z|}$。${n\ge2}$时，由二项式定理（binomial theorem），

$$
\frac{(z+h)^n-z^n}h-nz^{n-1}=\sum_{k=2}^n\binom nkz^{n-k}h^{k-1}.
$$

${n=0}$、${n=1}$时左边是$0$。要估计右边，先看系数。${k\ge2}$时，

$$
\binom nk=\frac{n(n-1)}{k(k-1)}\binom{n-2}{k-2}\le\frac{n(n-1)}2\binom{n-2}{k-2}.
$$

从右边每一项里提出一个$|h|$，剩下的合起来又是一个二项展开。所以右边的:term[模]{id="math.complex-analysis.modulus"}不超过

$$
|h|\cdot\frac{n(n-1)}2(|z|+|h|)^{n-2}\le|h|\cdot\frac{n(n-1)}2r^{n-2}.
$$

乘以$|a_n|$，再对$n$求和，

$$
\Bigl|\frac{f(z+h)-f(z)}h-\sum_{n\ge1}na_nz^{n-1}\Bigr|\le|h|\sum_{n\ge2}\frac{n(n-1)}2|a_n|r^{n-2}.
$$

${r<R}$，所以右边的级数收敛，它的和与$h$无关。${h\to0}$时右边趋于$0$，左边也趋于$0$。这就是说$f'(z)$存在，等于$\sum_{n\ge1}na_nz^{n-1}$。
:::

为什么有用：导数还是幂级数，收敛半径还是$R$，所以可以一直求下去。$f$在收敛圆盘里无穷次可导。逐项求导$k$次再令${z=a}$，只剩下常数项，得${f^{(k)}(a)=k!\,a_k}$。系数就可以从和函数在中心的各阶导数读出来，第 8 题接着用它。

边界情况：收敛半径不变，圆周上的收敛性却可能变坏。$\sum\frac{z^n}n$在${z=-1}$处收敛。逐项求导得$\sum z^{n-1}$，它在${z=-1}$处各项是$\pm1$，发散。

### 指数函数的幂级数

::anchor{id="thm-exp-power-series"}
**定理**　对一切:term[复数]{id="math.complex-analysis.complex-number"}$z$，${e^z=\sum_{n=0}^\infty\frac{z^n}{n!}}$。

读法：把$e^x$的展开式里的实数$x$直接换成复数，等式照样成立。

:::proof
**证明**：记右边为$E(z)$。它对每个$z$都收敛（见[欧拉公式与复指数](lesson:math.complex-analysis.complex-exponential#thm-exp-series)），所以收敛半径是$+\infty$。由逐项求导的定理，$E$处处:term[全纯]{id="math.complex-analysis.holomorphic-function"}，并且

$$
E'(z)=\sum_{n\ge1}\frac{nz^{n-1}}{n!}=\sum_{n\ge1}\frac{z^{n-1}}{(n-1)!}=E(z).
$$

令${g(z)=E(z)e^{-z}}$。由乘积的求导法则，

$$
g'(z)=E(z)e^{-z}-E(z)e^{-z}=0 .
$$

再说明$g$是常数。取定$z$，令${\varphi(t)=g(tz)}$，${0\le t\le1}$。它的导数是${g'(tz)z=0}$。所以$\varphi$的:term[实部]{id="math.complex-analysis.real-part"}、:term[虚部]{id="math.complex-analysis.imaginary-part"}（imaginary part）都是导数为$0$的实函数，也就都是常数，

$$
g(z)=\varphi(1)=\varphi(0)=E(0)e^0=1 .
$$

两边乘以$e^z$，由${e^{-z}e^z=1}$，得${E(z)=e^z}$。
:::

为什么有用：:term[复指数函数]{id="math.complex-analysis.complex-exponential"}（complex exponential function）先用$e^x(\cos y+i\sin y)$定义。这里证明，它和级数$\sum\frac{z^n}{n!}$是同一个函数。[欧拉公式与复指数](lesson:math.complex-analysis.complex-exponential#def-complex-exp)一节说「两种定义给出同一个函数」，这里兑现了。

把$iz$、$-iz$代进去，两个级数相加、相减，又得到

$$
\cos z=\sum_{n=0}^\infty\frac{(-1)^nz^{2n}}{(2n)!},\qquad\sin z=\sum_{n=0}^\infty\frac{(-1)^nz^{2n+1}}{(2n+1)!}.
$$

它们也对一切复数成立。

边界情况：证明要用到${E'=E}$在整个:term[复平面]{id="math.complex-analysis.complex-plane"}（complex plane）上成立。假如只知道在一段:term[实轴]{id="math.complex-analysis.real-axis"}上${E(x)=e^x}$，现在还推不出整个复平面上相等。以后[零点的孤立性与唯一性定理](lesson:math.complex-analysis.identity-theorem)一节会说明，其实推得出。

## 几何图像

![复平面上以 1 为圆心、半径为 2 的圆盘涂成淡蓝色，圆周是蓝色，左下方写着 |z − 1| = 2。圆盘里、靠近最低处的圆点是 1 − 1.9i，写着收敛。圆盘外右上方的圆点是 2 + 2i，写着发散。圆周和实轴交于两个圆点：3 写着发散，−1 写着收敛。圆心 1 也画成圆点。](disc.svg)

涂色的是级数$\sum\frac{(z-1)^n}{n\cdot2^n}$的:term[收敛圆盘]{id="math.complex-analysis.disc-of-convergence"}${|z-1|<2}$。里面每一点都绝对收敛，圆周外面每一点都发散。开头的两个点，一个在里面，一个在外面。

圆周上的点要另外看。${z=3}$处是调和级数（harmonic series），发散。${z=-1}$处是交错调和级数（alternating harmonic series），收敛。

## 例题

### 例 1　求收敛圆盘

求$\sum_{n=1}^\infty\frac{(z-1)^n}{n\cdot2^n}$的:term[收敛圆盘]{id="math.complex-analysis.disc-of-convergence"}。判断它在${z=3}$、${z=-1}$处是否收敛。再判断开头的两个点$2+2i$、$1-1.9i$。

**为什么想到这么做**：收敛半径只看${|a_n|=\frac1{n\cdot2^n}}$，用柯西-阿达马公式。圆周上的点定理管不到，代进去单独判断。

**推导**：${\sqrt[n]{|a_n|}=\frac1{2\sqrt[n]n}\to\frac12}$，所以${R=2}$，收敛圆盘是${|z-1|<2}$。

- ${z=3}$时级数是$\sum\frac1n$，发散。
- ${z=-1}$时级数是$\sum\frac{(-1)^n}n$，收敛。

这两点都在圆周上，结果却不同。再看开头的两个点，算它们到中心$1$的距离：

$$
|(2+2i)-1|=\sqrt5\approx2.24,\qquad|(1-1.9i)-1|=1.9 .
$$

所以级数在$2+2i$处发散，在$1-1.9i$处收敛。要比的是到中心的距离。只看:term[实部]{id="math.complex-analysis.real-part"}落在哪一段，看不出来。

### 例 2　用逐项求导求和

求$\sum_{n=1}^\infty nz^n$的:term[收敛圆盘]{id="math.complex-analysis.disc-of-convergence"}和它的和。

**为什么想到这么做**：${nz^n=z\cdot nz^{n-1}}$，而$nz^{n-1}$是$z^n$的导数。所以先求$\sum z^n$的和，再逐项求导。

**推导**：${|z|<1}$时${|z^{N+1}|\to0}$，所以

$$
\sum_{n=0}^Nz^n=\frac{1-z^{N+1}}{1-z}\to\frac1{1-z}\qquad(N\to\infty).
$$

这个级数的系数都是$1$，收敛半径是$1$。由逐项求导的定理，${|z|<1}$时

$$
\sum_{n\ge1}nz^{n-1}=\Bigl(\frac1{1-z}\Bigr)'=\frac1{(1-z)^2}.
$$

两边乘以$z$，得${\sum_{n=1}^\infty nz^n=\frac z{(1-z)^2}}$。乘以$z$不改变在哪里收敛，所以收敛圆盘是${|z|<1}$。

例如${z=\frac12}$时，${\frac12+\frac24+\frac38+\cdots=2}$。无穷多项的和，靠一次求导就变成了一个简单的分式。

## 常见误区

- 「复幂级数在收敛圆周上要么处处收敛，要么处处发散。」例 1 的级数在${z=3}$处发散，在${z=-1}$处收敛。
- 「实幂级数在一段区间里收敛，把$x$换成$z$以后，收敛的点也只在:term[实轴]{id="math.complex-analysis.real-axis"}上。」例 1 的级数在$1-1.9i$处就收敛，这一点不在实轴上。
- 「逐项求导以后，收敛的范围连圆周上的点也不变。」收敛半径不变，圆周上却可能变。例 1 的级数在${z=-1}$处收敛，逐项求导以后各项在那里是$\pm\frac12$，发散。
