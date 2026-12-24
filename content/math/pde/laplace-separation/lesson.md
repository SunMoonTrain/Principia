---
id: math.pde.laplace-separation
title: |
  矩形与圆盘上的拉普拉斯方程
goal: |
  会在矩形区域和圆盘上用分离变量法解拉普拉斯方程。
prerequisites: [math.pde.laplace-equation, math.pde.separation-of-variables, math.vector-calculus.curvilinear-coordinates, math.calculus.hyperbolic-functions]
minutes: 38
summary: |
  矩形三边为零时正弦配双曲正弦，圆盘上$r^n\cos n\theta$、$r^n\sin n\theta$，叠加满足边界值。
status: reviewed
---

## 这一节要回答的问题

一块正方形薄板，上下两面绝热，三条边泡在冰水里，保持 0 度。第四条边的正中间是 100 度，往两头照抛物线降到 0 度。过很久，板的正中心约是 20.5 度。

换一块板，宽不变，高是原来的两倍，四条边照样。正中心离热的那条边远了一倍，还剩多少度？10 度左右吗？

再换成圆板，边上一圈的温度给定，里面又怎么算？[拉普拉斯方程与调和函数](lesson:math.pde.laplace-equation)一节证明了解至多一个。这一节把它写出来。

## 讲解

### 矩形

薄板占${0<x<a}$、${0<y<b}$。不再变化的温度$u$满足:term[拉普拉斯方程]{id="math.pde.laplace-equation"}（Laplace's equation）${\Delta u=0}$。左、右、下三条边上${u=0}$，上边${u(x,b)=g(x)}$。$\Delta$就是[拉普拉斯算子](lesson:math.vector-calculus.vector-identities#def-laplacian)（Laplacian）$\nabla^2$，平面上${\Delta u=u_{xx}+u_{yy}}$。

用:term[分离变量法]{id="math.pde.separation-of-variables"}（separation of variables），设${u=X(x)Y(y)}$，代入后除以$XY$：

$$
\frac{X''(x)}{X(x)}=-\frac{Y''(y)}{Y(y)}=-\lambda .
$$

先看$x$方向。左、右两边给出${X(0)=X(a)=0}$，由[分离变量法](lesson:math.pde.separation-of-variables#def-eigen)一节：

- :term[特征值]{id="math.pde.eigenvalue"}（eigenvalue）是${\lambda=\bigl(\frac{n\pi}a\bigr)^2}$，${n=1,2,\dots}$。
- :term[特征函数]{id="math.pde.eigenfunction"}（eigenfunction）是$\sin\frac{n\pi x}a$。

再看$y$方向。这时${Y''=\bigl(\frac{n\pi}a\bigr)^2Y}$，下边给出${Y(0)=0}$。这样的解是$\sinh\frac{n\pi y}a$的常数倍。双曲正弦（hyperbolic sine）求两次导回到自己，见[双曲函数](lesson:math.calculus.hyperbolic-functions#thm-hyperbolic-derivatives)。

$\frac{X''}X$、$\frac{Y''}Y$一负一正。$x$方向两端为零，来回起伏。$y$方向就只能越弯越远。$n$越大，离开上边衰减得越快。

照:term[叠加原理]{id="math.pde.superposition-principle"}（superposition principle）把乘积解相加，无穷多项由定理 1 验证。每一项都除以$\sinh\frac{n\pi b}a$，使${y=b}$时正好是$g$的正弦级数（sine series）：

$$
u(x,y)=\sum_{n=1}^\infty b_n\frac{\sinh(n\pi y/a)}{\sinh(n\pi b/a)}\sin\frac{n\pi x}a,\qquad b_n=\frac2a\int_0^ag(x)\sin\frac{n\pi x}a\dd x .
$$

::anchor{id="thm-rectangle"}
**定理 1**　设$g$在$[0,a]$上分段光滑（piecewise smooth）。则${0\le x\le a}$、${0\le y<b}$时上面的级数收敛，它的和$u$在矩形里满足${\Delta u=0}$，在左、右、下三条边上是$0$；${y=b}$时，级数在${0<x<a}$的每一点收敛到$\frac{g(x^-)+g(x^+)}2$。如果$g$还连续、${g(0)=g(a)=0}$，$u$就在矩形连同边界上连续，是这个:term[狄利克雷问题]{id="math.pde.dirichlet-problem"}（Dirichlet problem）唯一的解。

读法：把上边的温度拆成一个个正弦。每个往下走，都按自己的快慢变小。加起来就是板里的温度。

:::proof
**证明思路**：记${k=\frac{n\pi}a}$。${0\le y\le b}$时，

$$
\frac{\sinh ky}{\sinh kb}=e^{-k(b-y)}\,\frac{1-e^{-2ky}}{1-e^{-2kb}} ,
$$

它在$0$和$e^{-k(b-y)}$之间。求导出现的$\frac{\cosh ky}{\sinh kb}$，也不超过常数乘$e^{-k(b-y)}$。又$|b_n|$有界。

取${\delta>0}$，只看${y\le b-\delta}$。各项连同两次以内的偏导数（partial derivative），大小都不超过常数乘$n^2e^{-n\pi\delta/a}$。由比值判别法（ratio test），这些数的和收敛。由:term[魏尔斯特拉斯判别法]{id="math.analysis.weierstrass-m-test"}（Weierstrass M-test，见[函数项级数与魏尔斯特拉斯判别法](lesson:math.analysis.function-series#thm-weierstrass-m-test)），这些级数都一致收敛（uniform convergence）。

各项的导数连续，所以可以逐项求导，导数也连续，见[一致收敛与极限交换](lesson:math.analysis.uniform-limit-theorems#thm-derivative-interchange)的定理 3、定理 1，二元同理。每一项满足的方程和三边的条件，和也满足。

${y=b}$时，级数是$g$:term[奇延拓]{id="math.pde.odd-extension"}（odd extension）后的傅里叶级数（Fourier series）。用狄利克雷定理（Dirichlet's theorem，见[傅里叶级数的收敛](lesson:math.analysis.fourier-convergence#thm-dirichlet)），就得到上边的结论。周期换成$2a$同理，下同。

最后设$g$连续、两端为零。奇延拓后连续、分段光滑，所以$\sum|b_n|$收敛，见[傅里叶级数的收敛](lesson:math.analysis.fourier-convergence#thm-fourier-uniform)定理 2 的证明。级数就在矩形连同边界上一致收敛，和连续。唯一见[拉普拉斯方程与调和函数](lesson:math.pde.laplace-equation#thm-dirichlet-unique)的定理 4。
:::

边界情况：看${g=1}$，边界值在上面两角跳跃，级数在角上是$0$。$n$为奇数的${b_n=\frac4{n\pi}}$，别的是$0$。电磁学[分离变量法解静电问题](lesson:physics.electromagnetism.electrostatic-separation)第 5 题用到它。

在边界值连续的地方，$u$仍连续地取到它，这里不证。这时要说解唯一，得再加上「$u$有界」，见[拉普拉斯方程与调和函数](lesson:math.pde.laplace-equation#def-dirichlet-problem)。

四条边都不为零时，拆成四个问题，每个只留一条边不为零，再把解相加：

- 留下边，就把$y$换成$b-y$。
- 留右边，就把$x$和$y$对调，边长也对调。
- 留左边，再把$x$换成$a-x$。

角上的值不为零时，先减去一个调和（harmonic）的$A+Bx+Cy+Dxy$，使四角为$0$。

左、右两边也可以换成:term[诺伊曼边界条件]{id="math.pde.neumann-boundary-condition"}（Neumann boundary condition）${u_x=0}$，下边不变。照[分离变量法](lesson:math.pde.separation-of-variables)里的两端绝热，${X=\cos\frac{n\pi x}a}$，${n=0,1,2,\dots}$。${n=0}$时${Y''=0}$，取${Y=y}$。

方程换成${\Delta u+\mu u=0}$（$\mu$是常数），做法相同。这时${\frac{X''}X+\frac{Y''}Y=-\mu}$，两个方向可以都起伏。电磁学[波导](lesson:physics.electromagnetism.waveguides#thm-te-modes)里的$\cos\frac{m\pi x}a$就是这样来的。

### 圆盘

圆盘的半径也写$a$，和矩形的宽无关。极坐标（polar coordinates）$(r,\theta)$就是[柱坐标与球坐标下的梯度、散度和旋度](lesson:math.vector-calculus.curvilinear-coordinates#thm-curvilinear-laplacian)一节的$(s,\varphi)$。圆盘里要${\Delta u=0}$，圆周上要${u(a,\theta)=g(\theta)}$。$g$以$2\pi$为周期。

${g=\cos2\theta}$时，一眼看得出解：

$$
\frac{x^2-y^2}{a^2}=\Bigl(\frac ra\Bigr)^2\cos2\theta .
$$

它调和，正是那一节第 8 题的$s^k\cos k\varphi$。一般的$g$，要先把这样的函数都找出来。

极坐标下${\Delta u=u_{rr}+\frac1ru_r+\frac1{r^2}u_{\theta\theta}}$。设${u=R(r)\Theta(\theta)}$，代入后乘$\frac{r^2}{R\Theta}$：

$$
\frac{r^2R''+rR'}R=-\frac{\Theta''}\Theta=\lambda .
$$

这里没有两端。可是$\theta$转一圈回到同一点，$\Theta$要以$2\pi$为周期。分三种情形：

- ${\lambda<0}$：解是$e^{\sqrt{-\lambda}\,\theta}$、$e^{-\sqrt{-\lambda}\,\theta}$的组合。以$2\pi$为周期的，只有零解。
- ${\lambda=0}$：解是$C_1+C_2\theta$。以$2\pi$为周期的，只有常数。
- ${\lambda>0}$：解是$\cos\sqrt\lambda\,\theta$、$\sin\sqrt\lambda\,\theta$的组合。要以$2\pi$为周期，$\sqrt\lambda$得是正整数。

所以${\lambda=n^2}$，${n=0,1,2,\dots}$。$\Theta$是$\cos n\theta$、$\sin n\theta$的组合。

径向的方程是${r^2R''+rR'-n^2R=0}$，它是欧拉方程（Cauchy–Euler equation，见[常系数齐次线性方程](lesson:math.ode.constant-coefficients)第 6 题）。${n\ge1}$时，解是$r^n$、$r^{-n}$的组合。${n=0}$时，解是$1$、$\ln r$的组合。圆盘含圆心，要求$u$在圆心附近有界，就只留下$1$和$r^n$。

为什么加「有界」：极坐标在圆心失效，分离出来的方程管不到那里。而$u$在圆心也要满足${\Delta u=0}$，至少得有界。

边界情况：圆环（annulus）${r_1<r<r_2}$不含圆心，$r^{-n}$（第 4 题）、$\ln r$都要。

::anchor{id="thm-disk"}
**定理 2**　设$g$连续、以$2\pi$为周期，傅里叶系数（Fourier coefficients）是$a_n$、$b_n$。则${r<a}$时级数${u=\frac{a_0}2+\sum_{n=1}^\infty\bigl(\frac ra\bigr)^n(a_n\cos n\theta+b_n\sin n\theta)}$收敛，和满足${\Delta u=0}$；${r\to a}$、${\theta\to\theta_0}$时${u\to g(\theta_0)}$，圆周上补成$g$，$u$就在圆盘连同圆周上连续，是这个:term[狄利克雷问题]{id="math.pde.dirichlet-problem"}唯一的解。

读法：把圆周上的温度写成傅里叶级数，走到半径$r$处，第$n$项乘上$\bigl(\frac ra\bigr)^n$就行。

:::proof
**证明思路**：先看每一项。$r^n\cos n\theta$、$r^n\sin n\theta$是${(x+iy)^n=r^ne^{in\theta}}$的实部、虚部，所以都是多项式。$(x+iy)^n$对$x$求两次导，是$n(n-1)(x+iy)^{n-2}$。对$y$求两次导，还要乘${i^2=-1}$，两者相加为$0$，在圆心也对。

再看级数。系数有界。取${\rho<a}$，只看${r\le\rho}$的点，各项连同两次以内的偏导数，大小不超过常数乘$n^2\bigl(\frac\rho a\bigr)^n$。所以像定理 1 那样可以逐项求导。

${r\to a}$的极限见第 5 题（3），唯一同定理 1。
:::

边界情况：${r=a}$时级数未必处处收敛，见[傅里叶级数的收敛](lesson:math.analysis.fourier-convergence)第 7 题，所以圆周上要补成$g$。

边界值有跳跃时，定理 2 管不到，解却还可以是这样的级数。复分析[用共形映射解平面调和问题](lesson:math.complex-analysis.conformal-applications)例 2 的边界值在${\theta=0}$、${\theta=\pi}$处跳跃，那里的解是（${a=1}$）

$$
50+\frac{200}\pi\sum_{n\ \text{奇}}\frac{r^n\sin n\theta}n .
$$

任给连续的$g$，都恰好有一个解。$g$改一点，解处处至多改那么一点，见[拉普拉斯方程与调和函数](lesson:math.pde.laplace-equation#thm-dirichlet-unique)的定理 4。所以圆盘上的狄利克雷问题是:term[适定]{id="math.pde.well-posed"}（well-posed）的。

圆心的值是圆周上的平均值（average value）：

$$
\frac{a_0}2=\frac1{2\pi}\int_{-\pi}^\pi g(\theta)\dd\theta .
$$

这和:term[平均值性质]{id="math.pde.mean-value-property"}（mean value property）一致：对半径${r<a}$的圆用它，再令${r\to a}$。

有的$g$虽然连续，可是凡边界值为$g$、在圆盘里光滑的函数，:term[狄利克雷积分]{id="math.calculus-of-variations.dirichlet-integral"}（Dirichlet integral）都是无穷大。这是变分法[多元函数的变分问题](lesson:math.calculus-of-variations.multivariable-functionals)第 7 题说的。那时级数解仍在。

矩形、圆盘是同一个办法，分三步：

- 一个方向由齐次（homogeneous，右边为零）条件，或者由周期，定出:term[特征值]{id="math.pde.eigenvalue"}。
- 另一个方向由剩下的齐次条件，或者由有界，只留一个解。
- 再叠加起来，满足边界值。

## 几何图像

![示意图，矩形的高约是宽的 0.64 倍。左下是矩形，下边两头标着 0 和 a，左上角标着 b，里面写着 Δu = 0；左、右、下三条边旁标着 u = 0，上边画成粗线，标着 u = g(x)。矩形上方是和它左右对齐的小图，标着「x 方向 sin(nπx/a)」，n = 1 的蓝线是一个拱，n = 2 的绿线先正后负，两端都是 0。矩形右边是和它上下对齐的小图，标着「y 方向 sinh(nπy/a) / sinh(nπb/a)」，横向从 0 到 1，竖向从 y = 0 到 y = b；两条曲线都从左下角的 0 弯到右上角的 1，n = 2 的绿线比 n = 1 的蓝线更贴近左边，到上边附近才弯过去。](rectangle-edges.svg)

这是三边为零、上边给定$g$的矩形，和两个方向的因子。

上方的小图和矩形左右对齐，是$x$方向的$\sin\frac{n\pi x}a$，两端为零，来回起伏。右边的小图和矩形上下对齐，是$y$方向的$\frac{\sinh(n\pi y/a)}{\sinh(n\pi b/a)}$。它从下边的$0$一路弯到上边的$1$。${n=2}$（绿）起伏更密，也更紧地贴着上边。

:::anim{component="function-plot"}
range: { x: [-3.1416, 3.1416], y: [0, 3.3] }
functions:
  - expr: "pi/2 - 4/pi*sum(k, 1, 30, q^(2*k-1)*cos((2*k-1)*x)/(2*k-1)^2)"
    label: |
      半径$r$的圆上的$u$
  - expr: "abs(x)"
    label: |
      边界值$g(\theta)=|\theta|$
sliders:
  - name: q
    min: 0
    max: 1
    step: 0.05
    default: 0.6
    label: |
      $\frac ra$
:::

这是例 2 的圆盘。横轴图上写作 x，是$\theta$。纵轴图上写作 y，是$u$。橙线是边界值$|\theta|$，蓝线是半径$r$的圆上的$u$，级数取前 30 项。

把$\frac ra$从$1$往小拖，蓝线的尖角最先磨圆，然后整条变平。${\frac ra=0}$就是圆心，蓝线成了水平线${u=\frac\pi2}$，正是边界值的平均。${\frac ra=1}$时蓝线和橙线几乎重合，差得最多的是尖角处，约$0.01$。

## 例题

### 例 1　上边的值是抛物线

矩形还是${0<x<a}$、${0<y<b}$。里面${\Delta u=0}$，$u$连同边界连续。上边${u(x,b)=x(a-x)}$，另外三边${u=0}$。求$u$，并估计${b=a}$时中心的值。

**为什么想到这么做**：$x(a-x)$连续、两端为零，定理 1 的后半句管用。它求两次导是常数，分部积分（integration by parts）两次就得出$b_n$。

**推导**：记${g=x(a-x)}$，${k=\frac{n\pi}a}$。$g$和$\sin kx$在两端都是零，所以两次分部积分都没有边界项。又${g''=-2}$，于是

$$
\begin{aligned}
b_n&=\frac2a\int_0^ag\sin kx\dd x=-\frac2{ak^2}\int_0^ag''\sin kx\dd x\\
&=\frac4{ak^3}(1-\cos n\pi) .
\end{aligned}
$$

$n$为奇数时它是$\frac{8a^2}{n^3\pi^3}$，为偶数时是$0$：

$$
u=\frac{8a^2}{\pi^3}\sum_{n\ \text{奇}}\frac1{n^3}\,\frac{\sinh(n\pi y/a)}{\sinh(n\pi b/a)}\sin\frac{n\pi x}a .
$$

${b=a}$时，中心处${\frac{\sinh(n\pi/2)}{\sinh n\pi}=\frac1{2\cosh(n\pi/2)}}$。首项是

$$
\frac{4a^2}{\pi^3\cosh(\pi/2)}\approx0.0514a^2 .
$$

${n=3}$的项约$-9\times10^{-5}a^2$，后面的更小，所以中心的值约$0.0513a^2$。上边中点的值是$0.25a^2$，中心约是它的$\frac15$。

开头的两块板就是它。上边中点按 100 度算，正方形的中心约是 20.5 度。高的那块${b=2a}$，中心处${\frac{\sinh n\pi}{\sinh2n\pi}=\frac1{2\cosh n\pi}}$，首项变成

$$
\frac{4a^2}{\pi^3\cosh\pi}\approx0.0111a^2 .
$$

后面的项更小，不计。它只有上边中点的约$0.045$倍，也就是约 4.5 度，不到 10 度的一半。离热边远一倍，温度掉得比减半厉害得多。热在往里走的路上，不断地流进两边的冰水。

### 例 2　边界值有尖角的圆盘

圆盘${r<a}$里${\Delta u=0}$，$u$连同圆周连续。圆周上的值，在${-\pi\le\theta\le\pi}$时是${u(a,\theta)=|\theta|}$，再按周期$2\pi$延拓。求$u$。

**为什么想到这么做**：$|\theta|$延拓后连续，由定理 2，只要求傅里叶系数。它是偶函数（even function），只有余弦项。

**推导**：${a_0=\frac2\pi\int_0^\pi\theta\dd\theta=\pi}$。由[傅里叶级数](lesson:math.analysis.fourier-series)第 3 题，${n\ge1}$时

$$
a_n=\frac2\pi\int_0^\pi\theta\cos n\theta\dd\theta=\frac{2\bigl((-1)^n-1\bigr)}{\pi n^2} .
$$

所以

$$
u=\frac\pi2-\frac4\pi\sum_{n\ \text{奇}}\frac1{n^2}\Bigl(\frac ra\Bigr)^n\cos n\theta .
$$

圆心的值$\frac\pi2$是$|\theta|$的平均值。

${\theta=\pm\frac\pi2}$时，式子里的每个${\cos n\theta=0}$，整条直径上${u=\frac\pi2}$。不看级数也说得通。把圆盘左右对调，边界值$|\theta|$变成$\pi-|\theta|$，解就变成$\pi-u$，而这条直径上的点不动。

圆板一边冷、一边热，正中的分界线上处处是平均温度。

## 常见误区

- 「四条边都不为零，也可以直接设${u=X(x)Y(y)}$求解。」要有一对对边的条件是齐次的，才定得出:term[特征值]{id="math.pde.eigenvalue"}，叠加以后也才仍满足这一对边的条件。先拆成四个问题，每个只留一条边不为零。
- 「圆盘上的解也可以有$r^{-n}$和$\ln r$，系数由边界值定。」边界值的每个傅里叶系数只定得出一个系数，另一个由圆心附近有界定为$0$。圆环有里外两圈边界值，两组才都要、都定得出来。
