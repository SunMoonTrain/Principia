---
id: math.pde.sturm-liouville-problems
title: |
  斯图姆-刘维尔问题
goal: |
  会把二阶线性边值问题写成斯图姆-刘维尔形式，并说明它的特征值是实数、属于不同特征值的特征函数带权正交。
prerequisites: [math.pde.separation-of-variables, math.linear-algebra.spectral-theorem]
minutes: 41
summary: |
  $-(p\,y')'+q\,y=\lambda w\,y\ (p,w>0)$，两端$\alpha_1y+\alpha_2y'=0$：特征值是实数，不同特征值的特征函数按权$w$正交。
status: reviewed
---

## 这一节要回答的问题

一根杆长为$1$，左端保持 0 度，右端向 0 度的空气散热。照[分离变量法](lesson:math.pde.separation-of-variables)去解，会碰到$\sin\mu x$。散热的系数取$1$时，$\mu$要满足${\tan\mu=-\mu}$。

这个方程没有求根的公式。数值算出来，前两个正根约是$2.0288$和$4.9132$。把这两个没头没脑的数放进积分：

$$
\int_0^1\sin(2.0288x)\sin(4.9132x)\dd x\approx0.000001 .
$$

几乎就是零。把$4.9132$换成整整齐齐的$5$，积分却约是$-0.0197$，绝对值是刚才的近两万倍。

两个连公式都没有的数，凭什么配得这样准？要是杆各处的材料不一样，连正弦也没有了，还有这样的事吗？

## 讲解

### 斯图姆-刘维尔形式

侧面绝热的杆，比热容$c$（不是波速）、密度$\rho$、:term[热导率]{id="math.pde.thermal-conductivity"}（thermal conductivity）$\kappa$都随位置变。照[热方程的推导](lesson:math.pde.heat-equation)一节做，只是$\kappa$要留在求导号里。能量守恒给出

$$
c\rho\,u_t=(\kappa u_x)_x .
$$

设${u=X(x)T(t)}$。在$X$、$T$不为零的地方，两边除以$c\rho XT$：

$$
\frac{T'}T=\frac{(\kappa X')'}{c\rho X}=-\lambda .
$$

左边只含$t$，中间只含$x$，所以都是常数，记作$-\lambda$。于是

$$
-(\kappa X')'=\lambda c\rho X .
$$

$X$、$T$为零的地方它也成立，道理见[分离变量法](lesson:math.pde.separation-of-variables#def-separation-constant)。侧面再向$0$度的周围散热时，左边还多一项$qX$，见[热方程的推导](lesson:math.pde.heat-equation)第 6 题。

::anchor{id="def-sturm-liouville"}
设$[a,b]$上$p$、$p'$、$q$、$w$是连续的实函数，$p>0$、$w>0$。两端各有一个齐次的边界条件（homogeneous boundary condition）$\alpha_1y+\alpha_2y'=0$，其中$\alpha_1$、$\alpha_2$是不全为零的实数，两端可以不同。求$\lambda$，使${-(p\,y')'+q\,y=\lambda w\,y}$有满足两端条件、不恒为零的解$y$，这叫作:term[斯图姆-刘维尔问题]{id="math.pde.sturm-liouville-problem"}（Sturm–Liouville problem）。$\lambda$、$y$仍叫:term[特征值]{id="math.pde.eigenvalue"}（eigenvalue）、:term[特征函数]{id="math.pde.eigenfunction"}（eigenfunction），方程叫作斯图姆-刘维尔方程（Sturm–Liouville equation），这种写法叫作斯图姆-刘维尔形式（Sturm–Liouville form）。

::anchor{id="def-regular"}
像这样一端一个的边界条件，叫作分离型的（separated）。像这样连同两端$p$、$w$都为正的斯图姆-刘维尔问题，叫作正则的（regular）。

读法：拿杆来说，左边管热怎样流走，右边管各处能存多少热。$\lambda$挑得对，才有一个形状，能让各处的温度按同一个比例一起变。

为什么这样定义：

- $p$在求导号里面，是流进减流出的样子。下面的推导全靠它。
- $w$随位置变，因为比热容、密度各处不同。

边界情况：${p=w=1}$、${q=0}$，就是[分离变量法](lesson:math.pde.separation-of-variables#def-eigen)一节的${-X''=\lambda X}$。$p$在某一端为零的，见下面的「端点$p=0$」。

别的二阶线性方程，也能化成这样。先把首项系数除成$1$，写成

$$
y''+P(x)y'+Q(x)y+\lambda R(x)y=0 ,
$$

其中$P,Q,R$连续，${R>0}$。再乘积分因子（integrating factor，见[一阶线性方程与积分因子](lesson:math.ode.linear-first-order#def-integrating-factor)）${p=e^{\int P\dd x}}$。这时${p'=Pp}$，前两项合成$(p\,y')'$。所以

$$
q=-pQ,\qquad w=pR .
$$

例如${y''+2y'+\lambda y=0}$，${p=e^{2x}}$，化成${-(e^{2x}y')'=\lambda e^{2x}y}$。

### 边界条件

恒温是:term[狄利克雷边界条件]{id="math.pde.dirichlet-boundary-condition"}（Dirichlet boundary condition）${y=0}$，绝热是:term[诺伊曼边界条件]{id="math.pde.neumann-boundary-condition"}（Neumann boundary condition）${y'=0}$。

右端向室温$u_0$的空气散热时，热流和温差成正比：

$$
-\kappa u_x=H(u-u_0) .
$$

设左端的条件也不随时间变。减去:term[稳态]{id="math.pde.steady-state"}（steady state），$u_0$就换成$0$。再除以$\kappa$，得${u_x+hu=0}$，其中${h=\frac H\kappa}$。[分离变量法](lesson:math.pde.separation-of-variables)第 7 题的$h$，是这里的$H$。

::anchor{id="def-robin"}
设$\vb n$是外法向（outward normal），$h\ne0$。边界上给定$\nabla u\cdot\vb n+hu$的值，叫作:term[罗宾边界条件]{id="math.pde.robin-boundary-condition"}（Robin boundary condition），也叫第三类边界条件。在杆的右端，它给定$u_x+hu$。左端的$\vb n$指向左，它给定$-u_x+hu$。

读法：表面上的温度、表面流过的热，不单独规定哪一个，只规定两者怎样搭配。

为什么这样定义：散热的表面，自己有多热、流走多少热，事先都不知道。知道的只是越热流得越快。${h>0}$越大，散得越快。

边界情况：${h\to0}$成了绝热。除以$h$再令${h\to+\infty}$，成了恒温。

落到$X$上，右端是${X'+hX=0}$，也是${\alpha_1y+\alpha_2y'=0}$的样子。

### 对称

先看${-y''}$，设$y$、$z$两端为零。分部积分（integration by parts）两次，得

$$
\int_0^L(-y'')z\,\dd x=\int_0^Ly\,(-z'')\,\dd x ,
$$

见变分法[瑞利商与特征值的变分刻画](lesson:math.calculus-of-variations.rayleigh-quotient)第 5 题。一般的也一样。

::anchor{id="thm-symmetric"}
**定理 1**　设$y$、$z$有连续的二阶导数（second derivative），都满足:term[斯图姆-刘维尔问题]{id="math.pde.sturm-liouville-problem"}两端的条件，则$\int_a^b\bigl[-(p\,y')'+q\,y\bigr]z\,\dd x=\int_a^by\bigl[-(p\,z')'+q\,z\bigr]\dd x$成立，这个性质叫作对称（symmetric）。

读法：方程左边那一串运算，作用在哪一个函数上都行，再乘另一个，积分是一样的。

:::proof
**证明**：$q$的项两边相同。由乘积的求导法则（product rule），

$$
(p\,y')'z-y\,(p\,z')'=\bigl[p(y'z-yz')\bigr]' .
$$

所以左边减右边是$-\bigl[p(y'z-yz')\bigr]_a^b$，只剩两端的值。

看${x=a}$这一端。$y$、$z$满足同一个条件：

$$
\alpha_1y+\alpha_2y'=0,\qquad\alpha_1z+\alpha_2z'=0 .
$$

把它看成$\alpha_1$、$\alpha_2$的方程组。它有不全为零的解，所以行列式（determinant）${yz'-y'z=0}$。${x=b}$这一端同理。
:::

为什么叫对称：把${y\mapsto-(p\,y')'+q\,y}$看成满足两端条件的函数上的「矩阵」。定理 1 说，它能从积分的一边挪到另一边。这正是[实对称矩阵的谱定理](lesson:math.linear-algebra.spectral-theorem)一节的${A\vb x\cdot\vb y=\vb x\cdot A\vb y}$。

两端为零的$-X''$换成差分（finite difference），得到的真是一个对称的矩阵，见[分离变量法](lesson:math.pde.separation-of-variables)第 8 题。它就是[特征值与特征向量](lesson:math.linear-algebra.eigenvalues)第 7 题的矩阵，除以分点间距的平方。

边界情况：条件不是分离型的，就未必成立。例如${p=1}$，条件是${y(b)=2y(a)}$、${y'(b)=y'(a)}$。这时$\bigl[y'z-yz'\bigr]_a^b$是${y'(a)z(a)-y(a)z'(a)}$，一般不为零。

### 特征值是实数，特征函数带权正交

把:term[特征函数]{id="math.pde.eigenfunction"}代进定理 1，$-(p\,y')'+q\,y$就换成$\lambda wy$，积分里出现了$w$。

::anchor{id="def-weight"}
设$w$、$f$、$g$在$[a,b]$上连续，$a<x<b$时$w>0$。记$\langle f,g\rangle_w=\int_a^bf(x)g(x)w(x)\,\dd x$，$\|f\|_w=\sqrt{\langle f,f\rangle_w}$，$w$叫作:term[权函数]{id="math.pde.weight-function"}（weight function）。$\langle f,g\rangle_w=0$时，说$f$、$g$在$[a,b]$上按权$w$正交（orthogonal with respect to the weight $w$）。

读法：两个函数逐点相乘再加起来，只是各处的分量不一样，$w$大的地方算得重。

为什么这样定义：${w>0}$时它是内积（inner product），见[内积空间](lesson:math.linear-algebra.inner-product-spaces#thm-integral-inner-product)，证明和${w=1}$时一样。平面向量也可以带权，例如${w_1u_1v_1+w_2u_2v_2}$，两个权都是正数。

边界情况：${w=1}$是普通的正交。换了$w$，正交一般也跟着变，见下面的例子。

::anchor{id="thm-real-eigenvalues"}
**定理 2**　就算允许$\lambda$和解取复数值，:term[斯图姆-刘维尔问题]{id="math.pde.sturm-liouville-problem"}的:term[特征值]{id="math.pde.eigenvalue"}也都是实数，特征函数可以取成实函数。

读法：找特征值时，只在实数里找就够了。

:::proof
**证明**：复值函数（complex-valued function）按实部、虚部求导、积分，见[欧拉公式与复指数](lesson:math.complex-analysis.complex-exponential#def-complex-valued-function)。这时定理 1 照样成立。

设$y$属于$\lambda$。系数和条件都是实的，两边取共轭（complex conjugate），可知$\bar y$属于$\bar\lambda$。定理 1 取${z=\bar y}$，得

$$
\lambda\int_a^bw|y|^2\dd x=\bar\lambda\int_a^bw|y|^2\dd x .
$$

$w|y|^2$连续、不小于零、不恒为零，积分大于$0$。所以${\lambda=\bar\lambda}$，$\lambda$是实数。

于是$y$的实部、虚部都满足方程和条件。两者不会都恒为零，不恒为零的那个就是实的特征函数。
:::

::anchor{id="thm-weighted-orthogonal"}
**定理 3**　设$y$、$z$是斯图姆-刘维尔问题属于不同特征值$\lambda_1$、$\lambda_2$的（实的）特征函数，则$\langle y,z\rangle_w=0$。

读法：只要两个特征值不相等，特征函数就按权$w$正交。不用知道特征值是多少。

:::proof
**证明**：由定理 1，

$$
\begin{aligned}
\lambda_1\langle y,z\rangle_w&=\int_a^b\bigl[-(p\,y')'+q\,y\bigr]z\,\dd x\\
&=\int_a^by\bigl[-(p\,z')'+q\,z\bigr]\dd x=\lambda_2\langle y,z\rangle_w .
\end{aligned}
$$

而${\lambda_1\ne\lambda_2}$，所以${\langle y,z\rangle_w=0}$。
:::

和[实对称矩阵的谱定理](lesson:math.linear-algebra.spectral-theorem)一节对照：

| 实对称矩阵（real symmetric matrix） | 斯图姆-刘维尔问题 |
| --- | --- |
| ${A\vb x\cdot\vb y=\vb x\cdot A\vb y}$ | 定理 1 |
| 点积（dot product）${\vb x\cdot\vb y}$ | ${\langle y,z\rangle_w}$ |
| [特征值都是实数](lesson:math.linear-algebra.spectral-theorem#thm-real-eigenvalues) | 定理 2 |
| [不同特征值的特征向量（eigenvector）正交](lesson:math.linear-algebra.spectral-theorem#thm-orthogonal-eigenvectors) | 定理 3 |

带上权，左边的$A$对应${y\mapsto\frac1w\bigl[-(p\,y')'+q\,y\bigr]}$。它和$z$的带权内积，就是定理 1 里的积分。

实对称矩阵的特征向量，有限个就张成整个空间。这里却有无穷多个，例 1 就是。一般的情形怎样，够不够展开一切函数，见[斯图姆-刘维尔理论](lesson:math.pde.sturm-liouville)。

例如${y''+2y'+\lambda y=0}$、${y(0)=y(\pi)=0}$。它的特征值是${n^2+1}$，特征函数是${e^{-x}\sin nx}$。它们按权$e^{2x}$正交，权正好消掉两个$e^{-x}$。不带权就不正交。

有限个点的版本，见振动与波[耦合振子与简正模](lesson:physics.oscillations-waves.normal-modes)第 5 题。那里两个物块的质量是$m$和$2m$，两种振动的形状按质量加权正交：

$$
m\cdot1\cdot1+2m\cdot1.37\cdot(-0.37)\approx0 .
$$

### 端点$p=0$

::anchor{id="def-singular-endpoint"}
$-(p\,y')'+q\,y=\lambda w\,y$里的$p$在某一端为零时，仍叫:term[斯图姆-刘维尔问题]{id="math.pde.sturm-liouville-problem"}，只是不是正则的。在这一端，$q$可以无界，$w$可以为零，条件换成「$y$、$y'$在端点附近有界」。

读法：这一端不另给条件，只要求解在那里不出毛病。

为什么这样定义：边界项$p(y'z-yz')$在这一端趋于零。只要各个积分收敛，定理 1 到定理 3 就照样成立。

两个例子：

- :term[勒让德方程]{id="math.pde.legendre-equation"}（Legendre's equation）${-\bigl((1-x^2)y'\bigr)'=\lambda y}$。${p=1-x^2}$在两端${x=\pm1}$处为零。解见[球坐标下的分离变量与勒让德多项式](lesson:math.pde.legendre-polynomials)。
- 圆膜里的${-(x\,y')'+\frac{m^2}x\,y=\lambda x\,y}$，${m=0,1,2,\dots}$。${p=w=x}$，在${x=0}$处为零。${\lambda>0}$时令${s=\sqrt\lambda\,x}$，就是:term[贝塞尔方程]{id="math.ode.bessel-equation"}（Bessel's equation）。解见[圆膜振动与贝塞尔函数](lesson:math.pde.bessel-functions)。

边界情况：有界不能省。例如$\ln x$满足${-(x\,y')'=0}$。可它的$p\,y'$恒等于$1$，在${x=0}$处不趋于零。

## 几何图像

:::anim{component="function-plot"}
range: { x: [0, 10], y: [-6, 6] }
functions:
  - expr: "tan(x) + 0*sqrt(abs(cos(x)) - 0.05)"
    label: |
      $\tan\mu$
  - expr: "-x/h"
    label: |
      $-\frac\mu h$
sliders:
  - name: h
    min: 2
    max: 10
    step: 0.5
    default: 4
    label: |
      散热系数$h$
:::

这是例 1 的图解，取${L=1}$。横轴图上写作 x，是$\mu$。

从$\frac\pi2$往右，每一支蓝线和橙线交一次。第$n$个交点在$(n-\frac12)\pi$和$n\pi$之间。原点处的交点${\mu=0}$不算，因为${\lambda=0}$不是:term[特征值]{id="math.pde.eigenvalue"}。

- 拖动$h$。$h$变大，橙线变平，交点移向$n\pi$，右端越来越像恒温。
- 取定$h$，往右看。$n$越大，交点越靠近$(n-\frac12)\pi$，右端越来越像绝热。

## 例题

### 例 1　一端散热的杆

杆的左端保持$0$度，右端散热，${h>0}$。求下面这个问题的:term[特征值]{id="math.pde.eigenvalue"}和:term[特征函数]{id="math.pde.eigenfunction"}：

$$
-y''=\lambda y\quad(0<x<L),\qquad y(0)=0,\qquad y'(L)+hy(L)=0 .
$$

**为什么想到这么做**：它是${p=w=1}$、${q=0}$的:term[斯图姆-刘维尔问题]{id="math.pde.sturm-liouville-problem"}。由定理 2，$\lambda$是实数，所以照[分离变量法](lesson:math.pde.separation-of-variables)一节，按符号分三种情形。${\lambda>0}$的那种没有现成的公式，就画图看根在哪里。

**推导**：下面的$y$都只写到差一个常数倍。

- ${\lambda=0}$时，${y=x}$，${y'(L)+hy(L)=1+hL\ne0}$。所以$0$不是特征值。
- ${\lambda=-k^2<0}$（${k>0}$）时，${y=e^{kx}-e^{-kx}}$，

  $$
  y'(L)+hy(L)=k\bigl(e^{kL}+e^{-kL}\bigr)+h\bigl(e^{kL}-e^{-kL}\bigr)>0 ,
  $$

  也不是特征值。
- ${\lambda=\mu^2>0}$（${\mu>0}$）时，${y=\sin\mu x}$。右端的条件是${\mu\cos\mu L+h\sin\mu L=0}$。${\cos\mu L=0}$时它不成立，所以可以写成

  $$
  \tan\mu L=-\frac\mu h .
  $$

看$\mu L$从$(n-\frac12)\pi$增大到$n\pi$的这一段。左边从$-\infty$增到$0$，右边是负数，一直递减，所以恰有一个解${\mu=\mu_n}$。在别处，左边不小于零，没有解。

所以特征值是${\lambda_n=\mu_n^2}$，特征函数是$\sin\mu_nx$，${n=1,2,\dots}$。由定理 3，它们两两正交，尽管不知道$\mu_n$等于多少。

开头的问题就有了答案。那里${L=h=1}$，两个根给出两个不同的特征值，所以积分正好是零。算出来还差一点点，是因为两个根都只取了五位数。$5$不是根，$\sin5x$不合右端的条件，也就没有理由正交。

材料不均匀时，解一般不是正弦，特征值也没有公式。定理 3 照样管用，只是积分要带上权$c\rho$。

## 常见误区

- 「属于不同:term[特征值]{id="math.pde.eigenvalue"}的:term[特征函数]{id="math.pde.eigenfunction"}正交，就是${\int_a^byz\,\dd x=0}$。」一般要带权。例如$e^{-x}\sin x$和$e^{-x}\sin2x$按权$e^{2x}$正交，不带权的积分却不是零：

  $$
  \int_0^\pi e^{-2x}\sin x\sin2x\,\dd x\approx0.123 .
  $$

- 「特征值总可以写成$n$的公式。」例 1 的$\mu_n$没有现成的公式，要用图或数值去求。正交却照样成立，不用知道它们是多少。
