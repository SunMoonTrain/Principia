---
id: math.pde.bessel-functions
title: |
  圆膜振动与贝塞尔函数
goal: |
  会在极坐标下分离变量解圆膜的振动，并用贝塞尔函数的零点求固有频率。
prerequisites: [math.pde.string-modes, math.pde.laplace-separation, math.ode.frobenius, math.pde.sturm-liouville]
minutes: 37
summary: |
  边缘固定的圆膜$u_{tt}=c^2\Delta u\ (r<a)$，简正模角频率是$\frac{c\,j_{mn}}a$，$j_{mn}$是$J_m$的第$n$个正零点。
status: reviewed
---

## 这一节要回答的问题

拨弦有明确的音高，敲鼓多半只听见「咚」的一声。差别在哪里？

[弦振动与简正模](lesson:math.pde.string-modes)里，弦的固有频率都是最低那个的整数倍。所以弦不管弄成什么形状，松手以后过一个周期，总恢复原样。

换成边缘固定的圆形鼓面。它有哪些原地起伏的振动，频率又成什么比？松手以后，过了最低那种振动的一个周期，它也恢复原样吗？

## 讲解

### 膜的方程

鼓皮是绷得均匀的膜（membrane），静止时在$xy$平面上。$u(x,y,t)$是离开平面的位移。沿膜上任取一条短线，两边互相拉。拉力沿着膜面、和线垂直，大小和线长成正比。

取一小块膜，它在平面上占$D$，$\vb n$是$D$的外法向（outward normal）。边上长$\dd s$的一段受到拉力，大小约是单位长度的张力乘$\dd s$。

我们要的是垂直于平面的分量。斜率很小时，它约是拉力的大小乘沿$\vb n$的斜率。这个斜率就是方向导数（directional derivative）$\nabla u\cdot\vb n$。

沿边加起来，由[格林公式](lesson:math.vector-calculus.greens-theorem#thm-green-flux)（Green's theorem）的通量（flux）形式，

$$
\oint_{\partial D}\nabla u\cdot\vb n\,\dd s=\iint_D\Delta u\,\dd A .
$$

$\Delta$就是[拉普拉斯算子](lesson:math.vector-calculus.vector-identities#def-laplacian)（Laplacian）$\nabla^2$。

合力等于质量乘加速度。所以单位长度的张力乘右边，等于面密度（surface density，单位面积的质量）乘$\iint_Du_{tt}\,\dd A$。它对每一块$D$成立，被积函数（integrand）又连续，只能处处相等。

::anchor{id="thm-membrane-equation"}
**膜的方程**　均匀的膜，单位长度的张力处处、沿各个方向都一样，斜率很小，不计重力、空气和膜的硬度，位移$u$的二阶偏导数（second-order partial derivative）连续时，$u_{tt}=c^2\Delta u$，$c^2$是单位长度的张力除以面密度。

读法：膜上一点比周围的平均低，就往上加速。比周围的平均高，就往下加速。绷得越紧、皮越轻，$c$越大。

$u$不随$y$变时，它就是弦的:term[波动方程]{id="math.pde.wave-equation"}（wave equation）${u_{tt}=c^2u_{xx}}$。$c$是波速。

边界情况：

- 张力沿两个坐标轴方向不同时，$u_{xx}$、$u_{yy}$前的系数也不同。
- 边框稍有起伏时，静止的膜满足${\Delta u=0}$。变分法[多元函数的变分问题](lesson:math.calculus-of-variations.multivariable-functionals)在取同样边界值的函数里，让:term[狄利克雷积分]{id="math.calculus-of-variations.dirichlet-integral"}（Dirichlet integral）最小，得到的也是它。

### 分离变量

圆形鼓面占${r<a}$，$(r,\theta)$是极坐标（polar coordinates）。边缘固定，${r=a}$处${u=0}$。先设${u=v(r,\theta)T(t)}$，$v$是空间因子，不是波速。:term[分离常数]{id="math.pde.separation-constant"}（separation constant）记作$-\lambda$：

$$
\frac{T''}{c^2T}=\frac{\Delta v}v=-\lambda .
$$

再设${v=R(r)\Theta(\theta)}$。把${\Delta v=v_{rr}+\frac1rv_r+\frac1{r^2}v_{\theta\theta}}$代进${\Delta v+\lambda v=0}$，乘$\frac{r^2}{R\Theta}$：

$$
\frac{r^2R''+rR'}R+\lambda r^2=-\frac{\Theta''}\Theta .
$$

两边是同一个常数。$\theta$绕一圈回到原处，和[矩形与圆盘上的拉普拉斯方程](lesson:math.pde.laplace-separation)的圆盘一样。所以这个常数是$m^2$（$m=0,1,2,\dots$），那里写$n^2$。

$\Theta$是$\cos m\theta$、$\sin m\theta$的组合。$R$满足

$$
-(rR')'+\frac{m^2}rR=\lambda rR,\qquad R(a)=0 .
$$

这是:term[斯图姆-刘维尔方程]{id="math.pde.sturm-liouville-problem"}（Sturm–Liouville equation），${p=w=r}$，在圆心处为零。圆心不是边缘，$v$在那里也光滑。所以那一端的条件是$R$、$R'$有界，见[斯图姆-刘维尔问题](lesson:math.pde.sturm-liouville-problems#def-singular-endpoint)讲解最后的「端点$p=0$」。

先看$\lambda$的号。方程乘$R$，从$0$到$a$积分，第一项分部积分（integration by parts）。$rRR'$在两端都是$0$，所以

$$
\lambda\int_0^arR^2\,\dd r=\int_0^a\Bigl(rR'^2+\frac{m^2}rR^2\Bigr)\dd r .
$$

右边不小于$0$。要是等于$0$，$R$就是常数。而${R(a)=0}$，$R$就恒为零。所以$R$不恒为零时${\lambda>0}$。

记${\lambda=k^2}$（$k>0$）、${s=kr}$。由链式法则（chain rule），${rR'=s\dv Rs}$，${r^2R''=s^2\dv{^2R}{s^2}}$。方程成为

$$
s^2\dv{^2R}{s^2}+s\dv Rs+(s^2-m^2)R=0 .
$$

这是$m$阶的贝塞尔方程（Bessel's equation）。它在$0$处有界的解，都是贝塞尔函数（Bessel function）$J_m(s)$的倍数，见[弗罗贝尼乌斯方法与贝塞尔方程](lesson:math.ode.frobenius#def-bessel)。自变量那里写$x$，阶写$\nu$。

别的解为什么在$0$处都无界，也可以用阿贝尔公式（Abel's formula，见[二阶线性方程的解的结构](lesson:math.ode.second-order-linear#thm-abel)）看出来。任一解$y$在$0$附近满足

$$
\Bigl(\frac y{J_m}\Bigr)'=\frac C{sJ_m^2} ,
$$

$C$是常数。${s\to0}$时，$J_m$像$s^m$的倍数。设${C\ne0}$：

- ${m\ge1}$时，$y$像$s^{-m}$的倍数。
- ${m=0}$时，$y$像$\ln s$的倍数。对数的来历，见弗罗贝尼乌斯那一节第 7 题。

所以对每个$m$，$R$只能是$J_m(kr)$的倍数。${R(a)=0}$就是${J_m(ka)=0}$。

### 零点与简正模

$J_m$有无穷多个正零点，相邻的间隔越来越接近$\pi$，证明见第 6 题。从小到大记作${j_{m1}<j_{m2}<\cdots}$，最前面的是：

| | $J_0$ | $J_1$ | $J_2$ | $J_3$ |
| --- | --- | --- | --- | --- |
| $j_{m1}$ | $2.405$ | $3.832$ | $5.136$ | $6.380$ |
| $j_{m2}$ | $5.520$ | $7.016$ | $8.417$ | $9.761$ |

::anchor{id="thm-drum-modes"}
**定理 1**　半径$a$、边缘固定的圆膜，$u_{tt}=c^2\Delta u$的、二阶偏导数连续的乘积解$R(r)\Theta(\theta)T(t)$是$J_m\bigl(\frac{j_{mn}r}a\bigr)(A\cos m\theta+B\sin m\theta)\cos(\omega_{mn}t-\alpha)$，其中$\omega_{mn}=\frac{c\,j_{mn}}a$（$j_{mn}$是$J_m$的第$n$个正零点），$m=0,1,2,\dots$，$n=1,2,\dots$，$A$、$B$、$\alpha$是任意常数；此外没有别的。不恒为零的也叫:term[简正模]{id="math.pde.normal-mode"}（normal mode），记作$(m,n)$模。

读法：鼓面原地起伏的振动，由两个整数编号。$m$数绕一圈起伏几次，$n$说边缘落在第几个正零点上。频率和这个零点成正比。

:::proof
**证明**：${J_m(ka)=0}$给出${k=\frac{j_{mn}}a}$，${T''=-c^2k^2T}$给出时间因子。

反过来，还要看圆心处好不好。$J_m(kr)\cos m\theta$是$r^m\cos m\theta$乘$x^2+y^2$的幂级数（power series）。前一个因子是多项式，见[矩形与圆盘上的拉普拉斯方程](lesson:math.pde.laplace-separation#thm-disk)。所以乘积在圆心处也光滑，由连续性也满足方程。

含$\sin m\theta$的同理。
:::

和弦一样，在一个模里，动的各点都以同一个角频率振动，形状只整体伸缩。${f_{mn}=\frac{\omega_{mn}}{2\pi}}$是固有频率。从小到大，头六个模依次是

$$
(0,1),\quad(1,1),\quad(2,1),\quad(0,2),\quad(3,1),\quad(1,2) ,
$$

频率之比是

$$
1:1.593:2.136:2.295:2.653:2.917:\cdots .
$$

弦的是$1:2:3:\cdots$。鼓的不是整数倍，几个模叠起来，一般就不按最低那个的周期重复，音高不明确。开头说的差别，原因就在这里。

[弗罗贝尼乌斯方法与贝塞尔方程](lesson:math.ode.frobenius)第 8 题只看绕中心对称的模，$1$和$2.295$之间漏了两个。

再看形状。$(0,2)$模在${r=\frac{j_{01}}{j_{02}}a\approx0.436a}$处为零。这一圈上的点始终不动，里外一上一下。

::anchor{id="def-nodal-line"}
膜按一个简正模振动时，始终不动的点组成的线叫作:term[节线]{id="math.pde.nodal-line"}（nodal line）。定理 1 的圆膜，$(m,n)$模的节线是$m$条直径和$n$个圆，分别叫节径（nodal diameter）、节圆（nodal circle）；节圆的半径是$\frac{j_{ml}}{j_{mn}}a$（$l=1,\dots,n$），边缘算一个。

读法：鼓面一上一下地翻，一直停在原处的那些线就是节线。

为什么这样定义：它是弦上:term[波节]{id="physics.oscillations-waves.node"}（node）的二维版本，里面的节线两侧一上一下。数出节径、节圆，就认得出是哪个模。

边界情况：$(0,1)$只有边缘这一个节圆。${m\ge1}$时换一组$A$、$B$，节径整体转一个角，仍是同一个编号的模。

### 叠加

由:term[叠加原理]{id="math.pde.superposition-principle"}（superposition principle），有限个:term[简正模]{id="math.pde.normal-mode"}之和仍是解。一般的初位移$\varphi$要用无穷多个，从静止放开时是

$$
u=\sum_{m=0}^\infty\sum_{n=1}^\infty J_m\Bigl(\frac{j_{mn}r}a\Bigr)(A_{mn}\cos m\theta+B_{mn}\sin m\theta)\cos\omega_{mn}t ,
$$

收敛要另外验证。系数分两步求：

- 先把$\varphi$对$\theta$展成傅里叶级数（Fourier series）。$\cos m\theta$、$\sin m\theta$的系数是$r$的函数。
- 再把这些函数按$J_m\bigl(\frac{j_{m1}r}a\bigr)$、$J_m\bigl(\frac{j_{m2}r}a\bigr)$、…展开。

有初速度$\psi$时，同样展开，再乘$\frac{\sin\omega_{mn}t}{\omega_{mn}}$。

::anchor{id="thm-bessel-orthogonality"}
**定理 2**　记号同定理 1，固定$m$，令$R_n(r)=J_m\bigl(\frac{j_{mn}r}a\bigr)$。$n\ne l$时$\int_0^aR_nR_l\,r\,\dd r=0$，又$\int_0^aR_n^2\,r\,\dd r=\frac{a^2}2J_{m+1}(j_{mn})^2$。所以$f=\sum c_nR_n$、乘上$rR_l$又能逐项积分时，$c_n=\frac2{a^2J_{m+1}(j_{mn})^2}\int_0^afR_n\,r\,\dd r$；以它为系数的级数叫作$f$的傅里叶-贝塞尔级数（Fourier–Bessel series）。

读法：$m$相同、$n$不同的两个形状，乘起来在圆盘上按面积积分是零。所以系数可以一个一个地求。

:::proof
**证明思路**：$R_n$是上面那个方程属于${\lambda=\bigl(\frac{j_{mn}}a\bigr)^2}$的:term[特征函数]{id="math.pde.eigenfunction"}（eigenfunction）。${p=r}$在圆心处为零，${R_n(a)=0}$，端点项都没有了。照[斯图姆-刘维尔问题](lesson:math.pde.sturm-liouville-problems#thm-weighted-orthogonal)的定理 3，它们按:term[权函数]{id="math.pde.weight-function"}（weight function）$r$正交（orthogonal）。

第二个式子，${m=0}$的见第 5 题，一般的这里不证。
:::

为什么带着$r$：它正是面积元（area element）$r\,\dd r\,\dd\theta$里的那个。

边界情况：$m$不同，展开同一个$f$用的函数就不同。用哪个$m$，由$\cos m\theta$、$\sin m\theta$定。

$f$分段光滑（piecewise smooth）时，级数在${0<r<a}$里收敛到左右极限（one-sided limits）的平均，这里不证。[斯图姆-刘维尔理论](lesson:math.pde.sturm-liouville#thm-completeness)的定理 3 要连同两端${p>0}$，不能直接套。

## 几何图像

![两行三列六个圆膜，边缘都画成粗圈，标着 + 的部分涂淡蓝色，标着 − 的部分不涂色。上排从左到右：(0, 1) 整个是 +；(1, 1) 有一条竖的蓝色直径，右边 +，左边 −；(2, 1) 有两条互相垂直的蓝色直径，左右两块 +，上下两块 −。下排从左到右：(0, 2) 里面有一个绿圈，半径约是边缘的 0.44 倍，圈里 +，圈外 −；(3, 1) 有三条蓝色直径，六块 + − 相间；(1, 2) 有一条竖的蓝色直径和一个绿圈，绿圈的半径约是边缘的 0.55 倍，圈里右边 +、左边 −，圈外右边 −、左边 +。](drum-modes.svg)

六个:term[简正模]{id="math.pde.normal-mode"}的形状，按频率从低到高排。:term[节线]{id="math.pde.nodal-line"}照半径的比例画：粗圈是边缘，蓝线是节径，绿圈是里面的节圆。

标$+$、$-$的部分一上一下，涂色的是这一刻向上的部分，过半个周期互换。

:::anim{component="function-plot"}
range: { x: [0, 16], y: [-0.6, 1.1] }
functions:
  - expr: "sqrt(2/(pi*max(x, 1)))*cos(x - m*pi/2 - pi/4) + 0*sqrt(x - 2)"
    label: |
      $\sqrt{\frac2{\pi s}}\cos\bigl(s-\frac{m\pi}2-\frac\pi4\bigr)$
  - expr: "sum(k, 0, 59, cos(m*pi*(k+0.5)/60 - x*sin(pi*(k+0.5)/60)))/60"
    label: |
      $J_m(s)$
sliders:
  - name: m
    min: 0
    max: 4
    step: 1
    default: 0
    label: |
      阶数$m$
:::

横轴图上写作 x，是$s$，纵轴写作 y。橙线是$J_m(s)$，${m=0}$时从$1$出发。$m$更大时从$0$出发。

$m$越大越晚才开始起伏，第一个正零点也越靠后，证明见第 3 题的解答。

蓝线从${s=2}$画起。$s$比$m^2$大得多时，它几乎被橙线盖住，这里不证。所以$J_m$像振幅慢慢变小的余弦，零点一个接一个，间隔越来越接近$\pi$。

$J_1$的第一个正零点，除以$\pi$约是$1.22$。光学里:term[艾里斑]{id="physics.optics.airy-disk"}（Airy disk）的那个$1.22$就是它，见[圆孔衍射与分辨本领](lesson:physics.optics.resolving-power)。

## 例题

### 例 1　最低的四个模

鼓面半径$0.25\,\mathrm m$，边缘固定，波速${c=80\,\mathrm{m/s}}$。按频率从小到大写出最低的四个:term[简正模]{id="math.pde.normal-mode"}，各是多少赫兹？

**为什么想到这么做**：${f_{mn}=\frac{c\,j_{mn}}{2\pi a}}$，频率的次序就是零点的次序。$m$不同的零点要混在一起排。

**推导**：${\frac c{2\pi a}=\frac{80}{2\pi\times0.25}\,\mathrm{Hz}\approx50.93\,\mathrm{Hz}}$。最小的四个零点依次乘上它：

| 模 | $j_{mn}$ | 频率 |
| --- | --- | --- |
| $(0,1)$ | $2.405$ | ${122\,\mathrm{Hz}}$ |
| $(1,1)$ | $3.832$ | ${195\,\mathrm{Hz}}$ |
| $(2,1)$ | $5.136$ | ${262\,\mathrm{Hz}}$ |
| $(0,2)$ | $5.520$ | ${281\,\mathrm{Hz}}$ |

最低频率的两倍约是$245\,\mathrm{Hz}$，表里没有。同样最低频率的弦，前四个固有频率要排到约$490\,\mathrm{Hz}$，鼓的四个却全挤在$300\,\mathrm{Hz}$以下。

### 例 2　从静止放开

把鼓面弄成下面的形状，静止着松手：

$$
J_0\Bigl(\frac{j_{01}r}a\Bigr)+\frac12J_1\Bigl(\frac{j_{11}r}a\Bigr)\cos\theta .
$$

求$u$。$(0,1)$模振动一个周期时，鼓面回到原样了吗？

**为什么想到这么做**：开始的形状已经是两个:term[简正模]{id="math.pde.normal-mode"}的形状之和。初速度为$0$，各自乘上$\cos\omega_{mn}t$。

**推导**：

$$
u=J_0\Bigl(\frac{j_{01}r}a\Bigr)\cos\omega_{01}t+\frac12J_1\Bigl(\frac{j_{11}r}a\Bigr)\cos\theta\cos\omega_{11}t .
$$

${t=\frac{2\pi}{\omega_{01}}}$时，第一项回到原样。这时${\omega_{11}t=2\pi\times1.593}$，${\cos\omega_{11}t\approx-0.83}$，第二项差不多翻了过来。所以鼓面没有回到开始的形状。

开头的问题就有了答案：弦过了最低那种振动的一个周期，总恢复原样。鼓面一般不会。差别就在频率成不成整数倍。

## 常见误区

- 「${n=1}$的模频率都比${n=2}$的低。」频率的次序是零点$j_{mn}$的次序，$(0,2)$模就排在$(3,1)$模前面。
- 「$(m,n)$模的$n$数的是膜里面的:term[节圆]{id="math.pde.nodal-line"}。」边缘也算一个：$(0,1)$模里面一个节圆也没有。
