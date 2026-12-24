---
id: math.pde.sturm-liouville
title: |
  斯图姆-刘维尔理论
goal: |
  会用斯图姆-刘维尔问题的特征函数展开函数，并由展开式说明最小特征值是瑞利商的最小值。
prerequisites: [math.pde.sturm-liouville-problems, math.calculus-of-variations.rayleigh-quotient, math.analysis.parseval]
minutes: 37
summary: |
  连同两端$p,w>0$，分段光滑的$f$按特征函数展开，$\lambda_1$是瑞利商的最小值。
status: reviewed
---

## 这一节要回答的问题

一根 1 米长的不锈钢棒，侧面绝热，原来处处 100 度。左端浸进冰水，右端露在 0 度的空气里散热。七个小时以后，各处的温度几乎按同一个比例往下降，每过一段固定的时间减半一次。这段时间有多长？

照[斯图姆-刘维尔问题](lesson:math.pde.sturm-liouville-problems)例 1，要先解${\tan\mu=-\mu}$，它没有求根的公式。能不能不解方程，只挑一条抛物线、算两个积分，就估到误差只有百分之一左右？估出来的，是偏长还是偏短？

先得弄清楚另一件事。一端散热的杆，材料不均匀的杆，都不再是正弦级数（sine series）的样子。初温还能不能按:term[特征函数]{id="math.pde.eigenfunction"}（eigenfunction）展开？

## 讲解

### 特征值与零点

先看${-y''=\lambda y}$。两端为零时，:term[特征函数]{id="math.pde.eigenfunction"}$\sin\frac{n\pi x}L$在$(0,L)$里有$n-1$个零点。两端绝热时，从${y_1=1}$数起，${y_n=\cos\frac{(n-1)\pi x}L}$也有$n-1$个。连同两端$p$、$w$都为正的:term[斯图姆-刘维尔问题]{id="math.pde.sturm-liouville-problem"}（Sturm–Liouville problem），也是这样。

::anchor{id="thm-spectrum"}
**定理 1**　设$[a,b]$上$p$、$p'$、$q$、$w$连续，连同两端$p>0$、$w>0$。斯图姆-刘维尔问题的:term[特征值]{id="math.pde.eigenvalue"}（eigenvalue）有无穷多个，可以排成$\lambda_1<\lambda_2<\lambda_3<\cdots$，$\lambda_n\to+\infty$；属于$\lambda_n$的特征函数只差常数倍，取一个记作$y_n$，它在$(a,b)$里恰有$n-1$个零点。

读法：特征值一级一级往上，没有尽头。每上一级，特征函数恰好多穿过零一次。

这里不证，道理大致是这样。取满足左端条件的解。$\lambda$越大，它起伏越密，零点往左移，从右端一个接一个地进来。每多进来一个零点，右端的条件就恰好再满足一次。

$\lambda$不变、只换左端的条件，零点只是和原来的交错，见[二阶线性方程的解的结构](lesson:math.ode.second-order-linear)第 6 题。

边界情况有两种：

- 条件要各管一端。条件把两端连在一起时，例如周期的，一个特征值可以有两个线性无关（linearly independent）的特征函数。见[斯图姆-刘维尔问题](lesson:math.pde.sturm-liouville-problems)第 6 题。
- $p$在端点为零的问题，不归它管。见[球坐标下的分离变量与勒让德多项式](lesson:math.pde.legendre-polynomials)、[圆膜振动与贝塞尔函数](lesson:math.pde.bessel-functions)。

### 按特征函数展开

正弦级数的系数是$\frac2L\int_0^Lf\sin\frac{n\pi x}L\dd x$。积分是$f$和第$n$个正弦的内积（inner product），除以的$\frac L2$是这个正弦和自己的内积。换成带权的内积，写法不变。

::anchor{id="def-generalized-fourier-series"}
设$f$在$[a,b]$上连续或分段光滑（piecewise smooth），$y_1,y_2,\dots$如定理 1，:term[权函数]{id="math.pde.weight-function"}（weight function）是$w$，$\langle f,g\rangle_w=\int_a^bf(x)g(x)w(x)\,\dd x$。令$c_n=\frac{\langle f,y_n\rangle_w}{\langle y_n,y_n\rangle_w}$，级数$\sum_{n=1}^\infty c_ny_n$叫作$f$的:term[广义傅里叶级数]{id="math.pde.generalized-fourier-series"}（generalized Fourier series）。

读法：$c_n$是$f$在第$n$条坐标轴上的坐标，级数就是把各个分量加回来。

为什么这样定义：假如${f=\sum_{n=1}^\infty c_ny_n}$，两边乘$wy_k$，又能逐项积分。由[斯图姆-刘维尔问题](lesson:math.pde.sturm-liouville-problems#thm-weighted-orthogonal)的定理 3，只留下$c_k\langle y_k,y_k\rangle_w$。所以系数只能这样取。至于和是不是$f$，要另外证。

$c_ny_n$是$f$在$y_n$上的正交投影（orthogonal projection），每个系数各算各的。

边界情况：$y_n$换成它的非零常数倍，$c_ny_n$不变。

::anchor{id="thm-weighted-bessel"}
**定理 2（贝塞尔不等式，Bessel's inequality）**　设$f$、$y_n$、$c_n$同上面的定义。$\sum_{n=1}^\infty c_n^2\|y_n\|_w^2$收敛，和不超过$\|f\|_w^2$（$\|f\|_w=\sqrt{\langle f,f\rangle_w}$）。

读法：各个分量长度的平方加起来，不超过$f$自己长度的平方。

:::proof
**证明**：照[正交补与正交投影](lesson:math.linear-algebra.orthogonal-projection)第 7 题，把内积换成带权的。不同的$y_n$按权$w$正交（orthogonal），又${\langle f,y_n\rangle_w=c_n\|y_n\|_w^2}$。展开得

$$
0\le\Bigl\|f-\sum_{n=1}^Nc_ny_n\Bigr\|_w^2=\|f\|_w^2-\sum_{n=1}^Nc_n^2\|y_n\|_w^2 .
$$

$N$是任意的。各项不小于零，部分和递增，又有上界（upper bound），所以收敛。
:::

### 完备

定理 2 什么时候取等号？去掉$y_1$，剩下的:term[特征函数]{id="math.pde.eigenfunction"}还有无穷多个。可${f=y_1}$和它们都按权$w$正交，系数全是$0$，怎么也凑不出来。三角函数的情形，见[贝塞尔不等式与帕塞瓦尔等式](lesson:math.analysis.parseval)第 7 题。

::anchor{id="def-complete"}
设$[a,b]$上的一列函数按权$w$两两正交，都不恒为零。如果对每个连续的$f$和每个$\varepsilon>0$，都有其中有限个的线性组合（linear combination）$S$，使$\|f-S\|_w<\varepsilon$，就说这列函数:term[完备]{id="math.pde.complete"}（complete）。

读法：这些坐标轴够用。随便哪个连续函数，都能拿它们拼到误差要多小有多小。误差是按带权的平方平均来量的。

为什么这样定义：完备说的是没有漏掉哪个方向。假如连续的$f$和它们都按权$w$正交，那么它和组合$S$也正交。由勾股定理（Pythagorean theorem），

$$
\|f-S\|_w^2=\|f\|_w^2+\|S\|_w^2\ge\|f\|_w^2 .
$$

左边可以任意小，所以${\|f\|_w=0}$，$f$只能处处是零。

有限维（finite-dimensional）时，两两正交、个数等于维数（dimension）就够了。见[正交规范基与施密特正交化](lesson:math.linear-algebra.gram-schmidt)。这里数个数没有用。

边界情况：上面去掉$y_1$剩下的，就不完备。实数的完备性（completeness of the real numbers）只是用了同一个词。

::anchor{id="thm-completeness"}
**定理 3**　条件同定理 1，$c_n$是$f$的系数。（1）$f$连续或分段光滑时，${\bigl\|f-\sum_{n=1}^Nc_ny_n\bigr\|_w\to0}$（$N\to\infty$），所以$\sum_{n=1}^\infty c_n^2\|y_n\|_w^2=\|f\|_w^2$；$y_1,y_2,\dots$完备。（2）如果$p$、$w$的二阶导数（second derivative）也连续，$f$分段光滑，那么在$(a,b)$里每一点，$\sum_{n=1}^\infty c_ny_n$收敛到$\frac{f(x^-)+f(x^+)}2$。

读法：特征函数一个也不缺，就够用。从整体的误差看，级数拼得出$f$。系数和$f$再光滑一些，在区间里面逐点看也拼得出，只在跳跃处取两边的平均。

这是定理，这里不证。

- （1）说的是带权的平方平均收敛（convergence in mean square）。那个等式相当于帕塞瓦尔等式（Parseval's identity）。
- （2）不要求$f$满足两端的条件。在给定${y=0}$的一端，每一项都是零，和也是零，哪怕$f$在那里不是零。

每一个这样的:term[斯图姆-刘维尔问题]{id="math.pde.sturm-liouville-problem"}，都给出一套坐标轴，这是[傅里叶级数](lesson:math.analysis.fourier-series)第 8 题的比喻。有限个点的版本，见振动与波[一维链与连续极限](lesson:physics.oscillations-waves.beaded-string)第 5 题。

### 瑞利商

[瑞利商与特征值的变分刻画](lesson:math.calculus-of-variations.rayleigh-quotient)里，实对称矩阵（real symmetric matrix）的$\lambda_1$是$\frac{\vb x\cdot A\vb x}{\vb x\cdot\vb x}$的最小值。

::anchor{id="def-rayleigh-quotient"}
条件同定理 1。设$y$的二阶导数连续，满足两端的条件，不恒为零，${R[y]=\frac1{\|y\|_w^2}\int_a^b\bigl[-(p\,y')'+q\,y\bigr]y\,\dd x}$也叫作$y$的瑞利商（Rayleigh quotient）。

读法：分子看$y$起伏得多厉害，分母看它本身有多大。拿杆来说，商越小，凉得越慢。

为什么这样定义：照矩阵的商，$A\vb x$换成${-(p\,y')'+q\,y}$，点积（dot product）换成积分，分母带上权。分部积分（integration by parts）得

$$
R[y]=\frac{\int_a^b\bigl(p\,y'^2+q\,y^2\bigr)\dd x-\bigl[p\,y\,y'\bigr]_a^b}{\|y\|_w^2} .
$$

边界情况：

- ${y=0}$或${y'=0}$的端，没有端点项。变分法里两端为零，就是这样。
- 散热的右端${y'(b)=-hy(b)}$（${h>0}$），多出${hp(b)y(b)^2}$。左端同样。这一项不能漏，见几何图像。

::anchor{id="thm-rayleigh-minimum"}
**定理 4**　条件同定理 1。设$y$的二阶导数连续，满足两端的条件，不恒为零，$c_n$是它的系数，则$R[y]=\frac{\sum_{n=1}^\infty\lambda_nc_n^2\|y_n\|_w^2}{\sum_{n=1}^\infty c_n^2\|y_n\|_w^2}\ge\lambda_1$，等号只在$y$是$y_1$的常数倍时成立。如果$y$和$y_1,\dots,y_k$都按权$w$正交，则$R[y]\ge\lambda_{k+1}$，$y_{k+1}$取到它。

读法：$R[y]$是各个$\lambda_n$的加权平均，$y$里哪个分量多，哪个就算得重。平均数不会比最小的那个还小。

:::proof
**证明**：令${F=\frac{-(p\,y')'+q\,y}w}$。它是连续的，$R$的分子就是$\langle F,y\rangle_w$。由[斯图姆-刘维尔问题](lesson:math.pde.sturm-liouville-problems#thm-symmetric)的定理 1，

$$
\begin{aligned}
\langle F,y_n\rangle_w&=\int_a^by\bigl[-(p\,y_n')'+q\,y_n\bigr]\dd x\\
&=\lambda_n\langle y,y_n\rangle_w=\lambda_nc_n\|y_n\|_w^2 .
\end{aligned}
$$

记${S_N=\sum_{n=1}^Nc_ny_n}$，于是${\langle F,S_N\rangle_w=\sum_{n=1}^N\lambda_nc_n^2\|y_n\|_w^2}$。由柯西-施瓦茨不等式（Cauchy-Schwarz inequality）和定理 3，

$$
|\langle F,y-S_N\rangle_w|\le\|F\|_w\|y-S_N\|_w\to0 .
$$

所以${\langle F,y\rangle_w=\sum_{n=1}^\infty\lambda_nc_n^2\|y_n\|_w^2}$。分母用定理 3 的等式。

${\lambda_n\ge\lambda_1}$给出不等式。${n\ge2}$时${\lambda_n>\lambda_1}$，所以取等号要${c_2=c_3=\cdots=0}$。这时${\|y-c_1y_1\|_w=0}$，${y=c_1y_1}$。后半句里，$c_1,\dots,c_k$都是零，同理。
:::

这正是${\frac{\vb x\cdot A\vb x}{\vb x\cdot\vb x}=\frac{\sum\lambda_ic_i^2}{\sum c_i^2}}$的函数版本。[瑞利商与特征值的变分刻画](lesson:math.calculus-of-variations.rayleigh-quotient)留下的两处，由此得出：

- 带系数时，最小值取得到，就是$\lambda_1$。
- 两端为零、${p=w=1}$、${q=0}$时，看和$\sin\frac{\pi x}L$正交的函数。其中$R$的最小值是${\lambda_2=\frac{4\pi^2}{L^2}}$。

所以满足条件的试探函数（trial function），给出$\lambda_1$的上界。那一节的容许函数（admissible function）只要求导数连续，结论照样成立，证明见第 5 题。

## 几何图像

:::anim{component="function-plot"}
range: { x: [0, 1], y: [0, 1.35] }
functions:
  - expr: "sum(k, 1, N, 2*h*(1-cos((k*pi-atan((k*pi-atan((k*pi-atan((k*pi-atan((k*pi-atan((k-0.25)*pi/h))/h))/h))/h))/h))))/((k*pi-atan((k*pi-atan((k*pi-atan((k*pi-atan((k*pi-atan((k-0.25)*pi/h))/h))/h))/h))/h))*(h+cos((k*pi-atan((k*pi-atan((k*pi-atan((k*pi-atan((k*pi-atan((k-0.25)*pi/h))/h))/h))/h))/h)))^2))*exp(-(k*pi-atan((k*pi-atan((k*pi-atan((k*pi-atan((k*pi-atan((k-0.25)*pi/h))/h))/h))/h))/h))^2*s)*sin((k*pi-atan((k*pi-atan((k*pi-atan((k*pi-atan((k*pi-atan((k-0.25)*pi/h))/h))/h))/h))/h))*x))"
    label: |
      前$N$项的和
  - expr: "sum(k, 1, 1, 2*h*(1-cos((k*pi-atan((k*pi-atan((k*pi-atan((k*pi-atan((k*pi-atan((k-0.25)*pi/h))/h))/h))/h))/h))))/((k*pi-atan((k*pi-atan((k*pi-atan((k*pi-atan((k*pi-atan((k-0.25)*pi/h))/h))/h))/h))/h))*(h+cos((k*pi-atan((k*pi-atan((k*pi-atan((k*pi-atan((k*pi-atan((k-0.25)*pi/h))/h))/h))/h))/h)))^2))*exp(-(k*pi-atan((k*pi-atan((k*pi-atan((k*pi-atan((k*pi-atan((k-0.25)*pi/h))/h))/h))/h))/h))^2*s)*sin((k*pi-atan((k*pi-atan((k*pi-atan((k*pi-atan((k*pi-atan((k-0.25)*pi/h))/h))/h))/h))/h))*x))"
    label: |
      只取第一项
  - expr: "1"
    label: |
      初温$1$
sliders:
  - name: N
    min: 1
    max: 20
    step: 1
    default: 5
    label: |
      项数$N$
  - name: h
    min: 0.5
    max: 10
    step: 0.5
    default: 1
    label: |
      散热系数$h$
  - name: s
    min: 0
    max: 0.3
    step: 0.01
    default: 0
    label: |
      时间$t$（$D=1$）
:::

这是例 1 的杆，取${L=1}$、${D=1}$。横轴是位置$x$，纵轴图上写作 y，是温度$u$。蓝线是级数的前$N$项，橙线只取第一项，绿线是初温。

$\mu_n$不是等间隔的，靠:term[奇延拓]{id="math.pde.odd-extension"}（odd extension）化成傅里叶级数（Fourier series）的办法用不上。展开靠的是定理 3。

${t=0}$时增大$N$，蓝线在$(0,1)$里贴近绿线。两端的样子不同：

- 左端每一项都是$0$。$N$大了，近旁仍冲过头约$0.18$，只是越来越窄。这是吉布斯现象（Gibbs phenomenon）。
- 右端的初温也不满足散热的条件。那里的偏差时大时小，$N$越来越大时趋于零。

拖动时间，细小的起伏很快消失，蓝线和橙线重合。以后形状不变，只是变矮。

:::anim{component="function-plot"}
range: { x: [0, 1], y: [0.2, 3.1] }
functions:
  - expr: "(1-2*x+4*x^2/3+h*(1-x)^2)/((1/3-x/2+x^2/5)*(pi-atan((pi-atan((pi-atan((pi-atan((pi-atan(0.75*pi/h))/h))/h))/h))/h))^2)"
    label: |
      $R/\lambda_1$
  - expr: "(1-2*x+4*x^2/3)/((1/3-x/2+x^2/5)*(pi-atan((pi-atan((pi-atan((pi-atan((pi-atan(0.75*pi/h))/h))/h))/h))/h))^2)"
    label: |
      漏掉端点项
  - expr: "1"
    label: |
      比值$1$
sliders:
  - name: h
    min: 0.5
    max: 5
    step: 0.5
    default: 1
    label: |
      散热系数$h$
:::

这是例 1 用${y=x-\beta x^2}$估计$\lambda_1$，取${L=1}$。横轴图上写作 x，是$\beta$。纵轴图上写作 y，是算出的$R$和$\lambda_1$之比。

- 蓝线的分子带端点项$hy(1)^2$。不论$\beta$取多少，它都在绿线上面。${\beta=\frac{1+h}{2+h}}$时正合右端的条件，那里只高出约百分之一。别的$\beta$不合，照第 5 题算。
- 橙线漏掉了端点项，大半落到绿线下面，给不出上界。

## 例题

### 例 1　一端散热的杆

杆的温度满足:term[热方程]{id="math.pde.heat-equation"}（heat equation）${u_t=Du_{xx}}$，${0<x<L}$。左端${u(0,t)=0}$，右端散热${u_x(L,t)+hu(L,t)=0}$（${h>0}$）。初温是${u(x,0)=1}$，也就是拿原来的温度当单位。

求$u$。再取${L=h=1}$，不解${\tan\mu=-\mu}$，估计过一会儿它按多快衰减。

**为什么想到这么做**：[斯图姆-刘维尔问题](lesson:math.pde.sturm-liouville-problems)例 1 已求出:term[特征函数]{id="math.pde.eigenfunction"}$\sin\mu_nx$，其中${\tan\mu_nL=-\frac{\mu_n}h}$，${\lambda_n=\mu_n^2}$。把初温按它们展开，每一项乘上自己的$e^{-D\lambda_nt}$。过一会儿只剩第一项，快慢由$\lambda_1$定，用试探函数估计。

**推导**：先算系数。${\int_0^L\sin\mu_nx\,\dd x=\frac{1-\cos\mu_nL}{\mu_n}}$。又由${\sin\mu_nL=-\frac{\mu_n}h\cos\mu_nL}$，

$$
\int_0^L\sin^2\mu_nx\,\dd x=\frac L2-\frac{\sin\mu_nL\cos\mu_nL}{2\mu_n}=\frac12\Bigl(L+\frac{\cos^2\mu_nL}h\Bigr) .
$$

两者相除，得

$$
u=\sum_{n=1}^\infty c_ne^{-D\mu_n^2t}\sin\mu_nx,\qquad c_n=\frac{2h(1-\cos\mu_nL)}{\mu_n(hL+\cos^2\mu_nL)} .
$$

${t=0}$时，由定理 3，它在$(0,L)$里收敛到$1$。${t>0}$时可以逐项求导：$|c_n|$有界，${\mu_n>(n-\frac12)\frac\pi L}$。道理同[分离变量法](lesson:math.pde.separation-of-variables#thm-heat-series)的定理。

初温是$1$，和左端的$0$度对不上。和那一节一样，要再加上「$u$有界」，解才只有这一个，这里不证。

再估计$\lambda_1$。取${L=h=1}$，试${y=x-\frac23x^2}$。它满足${y(0)=0}$，右端也满足${y'(1)+y(1)=-\frac13+\frac13=0}$。所以

$$
R[y]=\frac{\int_0^1y'^2\,\dd x+y(1)^2}{\int_0^1y^2\,\dd x}=\frac{\frac7{27}+\frac19}{\frac4{45}}=\frac{25}6\approx4.17 .
$$

由定理 4，${\lambda_1\le\frac{25}6}$。数值解是${\lambda_1\approx4.116}$，只高了约$1.2\%$。

过多久才算只剩第一项？前三项的数是

| $n$ | 1 | 2 | 3 |
| --- | --- | --- | --- |
| $\mu_n$ | 2.029 | 4.913 | 7.979 |
| $c_n$ | 1.189 | 0.313 | 0.278 |

${Dt\ge0.1}$时，第二项的振幅不到第一项的$4\%$。温度差不多是${1.189e^{-4.12Dt}\sin\mu_1x}$。

开头的不锈钢棒，${D\approx4\times10^{-6}\,\mathrm{m^2/s}}$，${h\approx1\,\mathrm{m^{-1}}}$。${Dt=0.1}$约合七个小时。以后每次减半要$\frac{\ln2}{D\lambda_1}$。拿$\frac{25}6$当$\lambda_1$，约是 11.6 小时，用数值解算，约是 11.7 小时。

所以一条抛物线就估到了百分之一左右。而且一定偏短，不会偏长：试探函数给出的是$\lambda_1$的上界，照它算，凉得比实际的快。

## 常见误区

- 「无穷多个两两正交的函数，就够展开一切函数。」去掉一个还有无穷多个，去掉的那个却展不开。:term[完备]{id="math.pde.complete"}要另外证明。
- 「$f$满足两端的条件才能展开。」定理 3 不要求。例 1 的${f=1}$在左端不是零，级数在$(0,L)$里照样收敛到$1$，只在左端是零。
- 「一端散热时，瑞利商的分子还是${\int_a^b(p\,y'^2+q\,y^2)\,\dd x}$。」例 1 里漏掉$y(1)^2$，得${\frac{35}{12}\approx2.92}$，比$\lambda_1$还小，不是上界。
