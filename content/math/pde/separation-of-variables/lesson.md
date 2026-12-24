---
id: math.pde.separation-of-variables
title: |
  分离变量法
goal: |
  会用分离变量法解有界区间上的热方程，并把解写成傅里叶级数。
prerequisites: [math.pde.heat-equation, math.analysis.fourier-convergence, math.ode.constant-coefficients, math.linear-algebra.eigenvalues]
minutes: 42
summary: |
  乘积解加齐次边界条件给出特征值，再叠加成傅里叶级数形式的解。
status: reviewed
---

## 这一节要回答的问题

一杯搅匀的热水放在 0 度的环境里，温差每减半一次，用的时间一样长。从 100 度降到 50 度要多久，从 50 度降到 25 度也要多久。

换成一根 30 厘米长的铁棒。它侧面绝热，原来处处是 100 度，两端忽然浸进冰水，一直保持 0 度。正中间的温度头一次减半，和第二次减半，用的时间还一样长吗？

[热方程的推导](lesson:math.pde.heat-equation)一节写出了温度满足的:term[热方程]{id="math.pde.heat-equation"}（heat equation）和条件。要回答这个问题，得把解写出来。

## 讲解

### 乘积形式的解

要解的问题是：在${0<x<L}$、${t>0}$上，

$$
u_t=Du_{xx},\qquad u(0,t)=u(L,t)=0,\qquad u(x,0)=\varphi(x).
$$

这是一个:term[初边值问题]{id="math.pde.initial-boundary-value-problem"}（initial-boundary value problem），两端是:term[狄利克雷边界条件]{id="math.pde.dirichlet-boundary-condition"}（Dirichlet boundary condition）。$D$是:term[扩散系数]{id="math.pde.diffusion-coefficient"}（diffusion coefficient）。

先找形状不变、只按比例变高变矮的解${u=X(x)T(t)}$，$X$、$T$都不恒为零。代进:term[热方程]{id="math.pde.heat-equation"}，得${XT'=DX''T}$。在$X$、$T$不为零的地方，两边除以$DXT$：

$$
\frac{T'(t)}{DT(t)}=\frac{X''(x)}{X(x)}.
$$

左边只含$t$，右边只含$x$。固定$x$、改变$t$，右边不变，所以左边是常数，右边也等于它。

::anchor{id="def-separation-constant"}
上式两边共同等于的这个常数，叫作:term[分离常数]{id="math.pde.separation-constant"}（separation constant）；把它记作$-\lambda$，就得到${T'=-D\lambda T}$和${X''+\lambda X=0}$。

读法：一边只跟时间走，一边只跟位置走，却要处处相等，只好都不变。

为什么这样定义：有了它，一个:term[偏微分方程]{id="math.pde.pde"}（partial differential equation）就拆成两个常微分方程（ordinary differential equation）。记作$-\lambda$，是因为下面用得上的$\lambda$都不小于零。

边界情况：$X$或$T$为零的地方不能除，可是两个方程在那里照样成立。取一点$x_0$，使${X(x_0)\ne0}$，令${-\lambda=\frac{X''(x_0)}{X(x_0)}}$。${XT'=DX''T}$在$x_0$处就是${T'=-D\lambda T}$。它对一切$t$都成立。

再取一个${T(t_0)\ne0}$的时刻，同样得${X''+\lambda X=0}$，对一切$x$都成立。反过来，满足这两个方程的$X$、$T$，乘起来就满足热方程。

有两处和它名字相近或想法相近：

- 常微分方程里把$x$、$y$移到等号两边，见[可分离变量的方程](lesson:math.ode.separable)。那是另一回事。
- 分析力学里把$W$拆成几个函数的和，见[哈密顿-雅可比方程](lesson:physics.analytical-mechanics.hamilton-jacobi)。想法和这里相同，只是拆成的是和，不是乘积。

两端的条件也落到$X$上。${u(0,t)=X(0)T(t)=0}$对一切${t>0}$成立。$T$不恒为零，所以${X(0)=0}$。同样${X(L)=0}$。

### 特征值问题

${X''+\lambda X=0}$的特征方程（characteristic equation）是${r^2+\lambda=0}$。照[常系数齐次方程的解法](lesson:math.ode.constant-coefficients#thm-constant-coefficients)，分三种情形。

- ${\lambda<0}$：${X=C_1e^{\sqrt{-\lambda}x}+C_2e^{-\sqrt{-\lambda}x}}$。${X(0)=0}$给出${C_2=-C_1}$。${X(L)=0}$又给出${C_1\bigl(e^{\sqrt{-\lambda}L}-e^{-\sqrt{-\lambda}L}\bigr)=0}$。括号里不为零，所以${C_1=C_2=0}$。
- ${\lambda=0}$：${X=C_1+C_2x}$。两端为零，同样给出${C_1=C_2=0}$。
- ${\lambda>0}$：${X=C_1\cos\sqrt\lambda x+C_2\sin\sqrt\lambda x}$。${X(0)=0}$给出${C_1=0}$。要解不恒为零，就得${C_2\ne0}$，${X(L)=0}$于是要求${\sin\sqrt\lambda L=0}$。所以${\lambda=\bigl(\frac{n\pi}L\bigr)^2}$，${n=1,2,\dots}$。

::anchor{id="def-eigen"}
设$X$在$[0,L]$上满足${-X''=\lambda X}$，两端附带齐次（右边为零）的边界条件（boundary condition），如${X(0)=X(L)=0}$。使这个:term[边值问题]{id="math.pde.boundary-value-problem"}（boundary value problem）有不恒为零的解的$\lambda$，叫作它的:term[特征值]{id="math.pde.eigenvalue"}（eigenvalue）；这些不恒为零的解，叫作属于$\lambda$的:term[特征函数]{id="math.pde.eigenfunction"}（eigenfunction）。

读法：$\lambda$挑得对，才有一条不全贴在横轴上的曲线，同时合得上两端的条件。

为什么这样定义：${-X''=\lambda X}$和[特征值与特征向量](lesson:math.linear-algebra.eigenvalues#def-eigen)一节的${A\vb v=\lambda\vb v}$是同一个样子。$-\dv{^2}{x^2}$起矩阵的作用，特征函数就是它的「特征向量」（eigenvector）。${X\equiv0}$对任何$\lambda$都满足，所以要求不恒为零。

边界情况：

- 上面的${\lambda\le0}$都不是特征值。
- 边界条件变了，特征值也跟着变，见下面的两端绝热。
- 这里的$\lambda$是特征值，不是波长。[驻波](lesson:physics.oscillations-waves.standing-waves)一节的$\lambda$是波长。

于是两端为零时，特征值是${\lambda_n=\bigl(\frac{n\pi}L\bigr)^2}$，特征函数是$\sin\frac{n\pi x}L$的非零常数倍。

时间因子由:term[分离常数]{id="math.pde.separation-constant"}定。${T'=-D\lambda_nT}$给出$e^{-D\lambda_nt}$，所以乘积解是

$$
u_n(x,t)=e^{-D(n\pi/L)^2t}\sin\frac{n\pi x}L .
$$

它形状不变，高度按指数衰减。$n$越大，起伏越密，衰减越快。起伏的间距减半，衰减的快慢就变成 4 倍。

### 叠加成级数

先看初温是有限个$\sin\frac{n\pi x}L$的组合的情形，例如${\varphi=\sin\frac{\pi x}L+\frac13\sin\frac{3\pi x}L}$。把对应的乘积解照样组合起来，由:term[叠加原理]{id="math.pde.superposition-principle"}（superposition principle），它满足方程和两端的条件。${t=0}$时它就是$\varphi$，也满足初始条件（initial condition）。

一般的$\varphi$要用无穷多项：

$$
u(x,t)=\sum_{n=1}^\infty b_ne^{-D(n\pi/L)^2t}\sin\frac{n\pi x}L .
$$

${t=0}$时，要${\varphi(x)=\sum_{n=1}^\infty b_n\sin\frac{n\pi x}L}$（${0<x<L}$）。$\varphi$只在$(0,L)$上给出。要用傅里叶级数（Fourier series），先得把它延到对称的区间上。

::anchor{id="def-extension"}
把$(0,L)$上的函数$\varphi$按${\varphi(-x)=-\varphi(x)}$延到$(-L,0)$上，叫作:term[奇延拓]{id="math.pde.odd-extension"}（odd extension）；按${\varphi(-x)=\varphi(x)}$延到$(-L,0)$上，叫作:term[偶延拓]{id="math.pde.even-extension"}（even extension）。

读法：奇延拓把曲线绕原点转半圈，偶延拓把曲线照着纵轴翻过去。

为什么这样定义：奇延拓后是奇函数。由[傅里叶级数](lesson:math.analysis.fourier-series#thm-parity)一节的定理 3，它的傅里叶级数只含正弦项，是正弦级数（sine series）。换成[周期$2L$的公式](lesson:math.analysis.fourier-series#def-fourier-series-2l)，系数是

$$
b_n=\frac2L\int_0^L\varphi(x)\sin\frac{n\pi x}L\dd x ,
$$

正是上面要的。偶延拓同样给出只含余弦项和常数项的余弦级数（cosine series）。

边界情况：延拓后，再按周期$2L$延到整条直线上。${\varphi(0^+)\ne0}$时，奇延拓在左端点处跳跃，级数在那里的和是$0$。

::anchor{id="thm-heat-series"}
**定理**　设$\varphi$在$[0,L]$上分段光滑（piecewise smooth），$b_n=\frac2L\int_0^L\varphi(x)\sin\frac{n\pi x}L\dd x$。则${t>0}$时上面的级数收敛，它的和$u$满足${u_t=Du_{xx}}$和${u(0,t)=u(L,t)=0}$；${t=0}$时，级数在${0<x<L}$的每一点收敛到$\frac{\varphi(x^-)+\varphi(x^+)}2$，在$\varphi$连续的点就是$\varphi(x)$。

读法：把初温拆成一个个正弦，各按各的快慢变小，再加起来，就是以后的温度。

:::proof
**证明思路**：先看${t=0}$。这时级数是$\varphi$奇延拓后的傅里叶级数，延拓后仍分段光滑。由狄利克雷定理（Dirichlet's theorem，见[傅里叶级数的收敛](lesson:math.analysis.fourier-convergence#thm-dirichlet)），就得到${t=0}$时的结论。那里的周期是$2\pi$，换成$2L$同理。

再看${t\ge t_0>0}$。系数有界，${|b_n|\le C=\frac2L\int_0^L|\varphi|\dd x}$。把级数逐项对$t$求一次导数，或者对$x$求一次、两次导数。求导前后，各项的绝对值都不超过某个常数乘$n^2e^{-D(n\pi/L)^2t_0}$。

由比值判别法（ratio test），这些数的和收敛。由:term[魏尔斯特拉斯判别法]{id="math.analysis.weierstrass-m-test"}（Weierstrass M-test，见[函数项级数与魏尔斯特拉斯判别法](lesson:math.analysis.function-series#thm-weierstrass-m-test)），这几个级数都一致收敛（uniform convergence）。

各项的导数都连续，所以可以逐项求导，见[一致收敛与极限交换](lesson:math.analysis.uniform-limit-theorems#thm-derivative-interchange)的定理 3。每一项满足的方程和两端的条件，和也满足。完整的证明见第 5 题。
:::

还有一件事要问：${t\to0^+}$时，$u$接得上初温吗？只在${t=0}$这一刻相等还不够，不然初温等于没给。

- $\varphi$连续，并且${\varphi(0)=\varphi(L)=0}$时，$\sum|b_n|$收敛，见[傅里叶级数的收敛](lesson:math.analysis.fourier-convergence#thm-fourier-uniform)定理 2 的证明。级数在${0\le x\le L}$、${t\ge0}$上一致收敛，所以$u$连续，接得上。像它这样连续、${t>0}$时一直光滑到两端的解，只有这一个，见[能量方法](lesson:math.pde.energy-method#thm-heat-decay)的定理 4。
- 初温有跳跃，或者两端不为零时，在杆的里面、初温连续的点，$u$仍趋于$\varphi(x)$。这时要再加上「$u$有界」，解才只有这一个。这两句这里不证。

设${b_1\ne0}$。$t$大了以后，第一项远大于其余各项之和，

$$
u\approx b_1e^{-D\pi^2t/L^2}\sin\frac{\pi x}L .
$$

形状变成半个正弦波，整体按指数衰减，快慢由$\frac{D\pi^2}{L^2}$决定。到了这时，它就像热水和室温的温差了，见[一阶线性方程与积分因子](lesson:math.ode.linear-first-order)。

两端保持不为零的温度时，先减去:term[稳态]{id="math.pde.steady-state"}（steady state），见第 4 题。

### 两端绝热

两端绝热是:term[诺伊曼边界条件]{id="math.pde.neumann-boundary-condition"}（Neumann boundary condition）${u_x(0,t)=u_x(L,t)=0}$，落到$X$上是${X'(0)=X'(L)=0}$。照样分三种情形：

- ${\lambda<0}$：只有零解。
- ${\lambda=0}$：常数${X=1}$满足条件，所以$0$也是:term[特征值]{id="math.pde.eigenvalue"}。
- ${\lambda>0}$：${X'(0)=0}$给出${C_2=0}$。${X'(L)=0}$又要求${\sin\sqrt\lambda L=0}$。

合起来，特征值是$\bigl(\frac{n\pi}L\bigr)^2$，:term[特征函数]{id="math.pde.eigenfunction"}是$\cos\frac{n\pi x}L$（${n=0,1,2,\dots}$）。

初值要:term[偶延拓]{id="math.pde.even-extension"}，展开成含常数项的余弦级数：

$$
u(x,t)=\frac{a_0}2+\sum_{n=1}^\infty a_ne^{-D(n\pi/L)^2t}\cos\frac{n\pi x}L,\qquad a_n=\frac2L\int_0^L\varphi(x)\cos\frac{n\pi x}L\dd x .
$$

${t\to+\infty}$时，只剩常数项：

$$
u\to\frac{a_0}2=\frac1L\int_0^L\varphi(x)\dd x .
$$

这正是初温的平均值。热量出不去，只在杆里摊匀。

### 一般的步骤

::anchor{id="def-separation-of-variables"}
像这样设解是各含一个自变量的函数的乘积，用:term[分离常数]{id="math.pde.separation-constant"}把方程化成几个常微分方程，由齐次的边界条件定出:term[特征值]{id="math.pde.eigenvalue"}和:term[特征函数]{id="math.pde.eigenfunction"}，再把乘积解叠加起来满足初始条件等其余的条件，这个办法叫作:term[分离变量法]{id="math.pde.separation-of-variables"}（separation of variables）。

读法：先找出一批零件，每个都合得上方程和两端的条件。再配好各用多少，拼出给定的初值。

为什么这样定义：方程和边界条件都齐次，由:term[叠加原理]{id="math.pde.superposition-principle"}，乘积解的线性组合（linear combination）仍满足它们。无穷多项要像上面的定理那样另外验证。

系数靠特征函数两两正交（orthogonal）来求：${m\ne n}$时，

$$
\int_0^L\sin\frac{m\pi x}L\sin\frac{n\pi x}L\dd x=0 .
$$

把初值按特征函数展开，两边乘$\sin\frac{m\pi x}L$再积分。能逐项积分时，就只剩$b_m$那一项。

边界情况：

- 有几个空间变量时，逐个分离，例如设${u=X(x)Y(y)T(t)}$（第 6 题）。
- 圆形鼓面的振动，要在极坐标（polar coordinates）下这样分离，见[圆膜振动与贝塞尔函数](lesson:math.pde.bessel-functions)。

## 几何图像

![两栏示意图。左栏标着「两端为零」，从上到下画出 n = 1、2、3 时的 sin(nπx/L)，每条曲线在 x = 0 和 x = L 两端都落在横轴上；右栏标着「两端绝热」，从上到下画出 n = 0、1、2 时的 cos(nπx/L)，n = 0 是一条水平线，每条曲线在两端都是水平的。n 越大，起伏越密。](eigenfunctions.svg)

左栏是两端为零时的:term[特征函数]{id="math.pde.eigenfunction"}$\sin\frac{n\pi x}L$（${n=1,2,3}$），在两端取零值。右栏是两端绝热时的$\cos\frac{n\pi x}L$（${n=0,1,2}$），在两端切线水平。

两栏的:term[特征值]{id="math.pde.eigenvalue"}都是$\bigl(\frac{n\pi}L\bigr)^2$。$n$越大，起伏越密，对应的乘积解衰减得越快。

:::anim{component="function-plot"}
range: { x: [0, 3.1416], y: [-0.15, 1.35] }
functions:
  - expr: "4/pi * sum(k, 1, N, exp(-(2k-1)^2*s) * sin((2k-1)*x) / (2k-1))"
    label: |
      前$N$项的部分和
  - expr: "4/pi * exp(-s) * sin(x)"
    label: |
      只取第一项
sliders:
  - name: N
    min: 1
    max: 40
    step: 1
    default: 10
    label: |
      项数$N$
  - name: s
    min: 0
    max: 1.5
    step: 0.01
    default: 0
    label: |
      时间$t$（$D=1$）
:::

这幅图是例 1 的杆，取${L=\pi}$、${D=1}$、${u_0=1}$。初温处处是$1$，两端保持$0$。蓝线是级数前$N$个不为零的项之和，橙线只取第一项$\frac4\pi e^{-t}\sin x$。

${t=0}$、$N$较大时，蓝线贴近$1$。两端旁边冲过头，是吉布斯现象（Gibbs phenomenon），见[傅里叶级数的收敛](lesson:math.analysis.fourier-convergence#def-gibbs)。项数再多，冲过头的尖角也不消失，只是越来越窄。

拖动时间滑块，尖角和细小的起伏很快消失，因为$\sin nx$那一项按$e^{-n^2t}$衰减。蓝线很快和橙线重合，整体变矮。$t$在$0.93$左右时，中点降到约$\frac12$，和例 1 的估计一致。

## 例题

### 例 1　初温均匀的杆

长$L$的杆侧面绝热，初温处处是$u_0$，两端保持$0$。求$u(x,t)$，并估计杆中点的温度降到$\frac{u_0}2$要多久。

**为什么想到这么做**：常数的:term[奇延拓]{id="math.pde.odd-extension"}就是[傅里叶级数](lesson:math.analysis.fourier-series)一节例 2 的方波乘$u_0$，系数现成，只要把周期换成$2L$。时间稍长时，只有第一项要紧。

**推导**：系数是

$$
b_n=\frac{2u_0}L\int_0^L\sin\frac{n\pi x}L\dd x=\frac{2u_0}{n\pi}(1-\cos n\pi).
$$

$n$为奇数时它是$\frac{4u_0}{n\pi}$，为偶数时是$0$，所以

$$
u(x,t)=\frac{4u_0}\pi\sum_{k=1}^\infty\frac1{2k-1}e^{-(2k-1)^2\pi^2Dt/L^2}\sin\frac{(2k-1)\pi x}L .
$$

在中点只取第一项，令${\frac{4u_0}\pi e^{-\pi^2Dt/L^2}=\frac{u_0}2}$，得

$$
t=\frac{L^2}{\pi^2D}\ln\frac8\pi\approx0.095\,\frac{L^2}D .
$$

略去别的项行不行？这时${k=2}$的项和第一项之比的绝对值是${\frac13\bigl(\frac\pi8\bigr)^8\approx2\times10^{-4}}$。后面的项更小，可以不计。

开头的铁棒长$0.30\,\mathrm m$，${D\approx2.3\times10^{-5}\,\mathrm{m^2/s}}$。它的正中间从 100 度降到 50 度，约要$370\,\mathrm s$。

再减半一次呢？这时只有第一项要紧，它减半要

$$
\frac{L^2}{\pi^2D}\ln2\approx0.070\,\frac{L^2}D ,
$$

约$275\,\mathrm s$。以后每次减半，也都是这么久。所以两次不一样长，头一次多用了约一分半钟。

多出来的时间，花在等上。热从两端流走，先凉的是两头，刚开始时正中间还几乎没有动静。热水搅匀了，处处一起变凉，就没有这一段等待。

## 常见误区

- 「:term[分离常数]{id="math.pde.separation-constant"}取什么值都行。」$\lambda$不是:term[特征值]{id="math.pde.eigenvalue"}时，${X''+\lambda X=0}$满足两端条件的解只有${X\equiv0}$，乘积解也就是零。只有特征值给出有用的乘积解。
- 「两端保持不为零的温度时，也可以直接把乘积解叠加。」这时边界条件不是齐次的。两个都满足${u(0,t)=a}$（${a\ne0}$）的解相加，左端变成$2a$。要先减去:term[稳态]{id="math.pde.steady-state"}，化成两端为零的问题（第 4 题）。
