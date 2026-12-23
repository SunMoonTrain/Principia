---
id: math.ode.constant-coefficients
title: |
  常系数齐次线性方程
goal: |
  会由特征方程的根写出常系数齐次线性方程的通解，包括复根和重根的情形。
prerequisites: [math.ode.second-order-linear, math.complex-analysis.complex-exponential]
minutes: 21
summary: |
  试$y=e^{rx}$得特征方程；实根、重根、复根各给出一个基本解组。
status: reviewed
---

## 这一节要回答的问题

把汽车的车头往下按一下，再松手。减震器完好的车，晃一两下就稳住。减震器漏了油的车，要上下晃好几下。

两辆车近似满足同一种方程${my''+cy'+ky=0}$，三个系数都是常数，差别主要在阻尼系数$c$。不画出曲线，只看$m$、$c$、$k$三个数，能不能知道车会不会来回晃、要晃多久？

要解这个方程，自然会先试指数函数，因为它求导以后还是它自己的常数倍。可是$r$是实数时，$e^{rt}$从不掉头：要么一路变大，要么一路变小，要么一直不变。来回的晃动，怎么能从它里面出来？

## 讲解

### 特征方程

对常系数的齐次方程（homogeneous equation）${y''+ay'+by=0}$，试${y=e^{rx}}$。这里$a$、$b$是实常数。每求一次导，就多乘一个$r$，代入得

$$
(r^2+ar+b)e^{rx}=0 .
$$

$e^{rx}$不为零，所以它是解，当且仅当$r$满足一个二次方程。

::anchor{id="def-characteristic-equation"}
方程$r^2+ar+b=0$叫作$y''+ay'+by=0$的:term[特征方程]{id="math.ode.characteristic-equation"}（characteristic equation），它的根叫作特征根（characteristic root）。

读法：求几次导，就换成$r$的几次方。$y$本身没有求导，换成$1$。

为什么这样定义：求导把$e^{rx}$变成$re^{rx}$，于是:term[微分方程]{id="math.ode.differential-equation"}（differential equation）变成了关于$r$的代数方程。解微分方程，变成了解二次方程。首项系数不是$1$时也一样，${my''+cy'+ky=0}$的特征方程是${mr^2+cr+k=0}$。

边界情况：${y''+y=0}$的特征方程${r^2+1=0}$没有实根。这时要用复数根$\pm i$，再借助欧拉公式（Euler's formula）取实部和虚部。

::anchor{id="thm-constant-coefficients"}
**常系数齐次方程的解法**　设$a$、$b$是实数，特征方程$r^2+ar+b=0$的两个根是$r_1$、$r_2$。(1) $r_1\ne r_2$都是实数时，:term[通解]{id="math.ode.general-solution"}（general solution）是$y=C_1e^{r_1x}+C_2e^{r_2x}$；(2) ${r_1=r_2=r}$时，通解是$y=(C_1+C_2x)e^{rx}$；(3) $r_{1,2}=\alpha\pm\beta i$（$\beta>0$）时，通解是$y=e^{\alpha x}(C_1\cos\beta x+C_2\sin\beta x)$。

读法：两个根各给一个解，通解是它们的组合。两个根重合时，第二个解是第一个乘上$x$。根是复数时，解来回振荡，$\beta$定振荡的快慢，$\alpha$定振幅变大、变小还是不变。

来回的晃动就是从复数根里出来的。指数是实数时，$e^{rx}$从不掉头。指数是$(\alpha+\beta i)x$时，$e^{(\alpha+\beta i)x}$在复平面上绕着原点转，它的实部就一正一负地摆。

:::proof
**证明思路**：由[解空间是二维的](lesson:math.ode.second-order-linear#thm-solution-space)，只要找出两个线性无关的解。看它们的:term[朗斯基行列式]{id="math.ode.wronskian"}（Wronskian）不为零即可。

(1) ${W(e^{r_1x},e^{r_2x})=(r_2-r_1)e^{(r_1+r_2)x}\ne0}$。

(2) 重根时${r=-\frac a2}$，代入可以验证$xe^{rx}$也是解（第 5 题）。${W(e^{rx},xe^{rx})=e^{2rx}\ne0}$。

(3) 由[欧拉公式](lesson:math.complex-analysis.complex-exponential#def-complex-exp)，

$$
e^{(\alpha+\beta i)x}=e^{\alpha x}(\cos\beta x+i\sin\beta x) .
$$

它满足方程。系数是实数，所以它的实部和虚部各自满足方程（第 5 题）。这两个解的朗斯基行列式是${\beta e^{2\alpha x}\ne0}$。
:::

系数是实数的$n$阶方程${y^{(n)}+a_{n-1}y^{(n-1)}+\dots+a_0y=0}$也一样，特征方程是$n$次方程：

- 设实根$r$是$k$重的。它给出$k$个解：$e^{rx},\,xe^{rx},\,\dots,\,x^{k-1}e^{rx}$。
- 设一对复根$\alpha\pm\beta i$是$k$重的。它们给出$2k$个实的解。写出$e^{\alpha x}\cos\beta x$和$e^{\alpha x}\sin\beta x$，各乘上$1,x,\dots,x^{k-1}$就是。

合起来正好$n$个线性无关的解，通解是它们的线性组合。这是定理，这里不证。

### 阻尼振动

弹簧振子${my''+cy'+ky=0}$里，$y$是$t$时刻的位移，撇号是对时间求导。质量$m$和弹簧的$k$都是正数，阻尼系数${c\ge0}$。它的:term[特征方程]{id="math.ode.characteristic-equation"}${mr^2+cr+k=0}$的判别式是$c^2-4mk$，按它的符号分三种情形。

::anchor{id="def-damping-cases"}
$c>0$、$c^2<4mk$时，特征根是一对共轭复根（complex conjugate roots）$-\frac{c}{2m}\pm\beta i$，不恒为零的解是振幅按$e^{-\frac{c}{2m}t}$衰减的振荡，叫作:term[欠阻尼]{id="math.ode.underdamped"}（underdamped）；$c^2=4mk$时是负的重根，叫作:term[临界阻尼]{id="math.ode.critically-damped"}（critically damped）；$c^2>4mk$时是两个负实根，叫作:term[过阻尼]{id="math.ode.overdamped"}（overdamped）。后两种情形，解不振荡。

读法：阻尼小，来回晃着停下。阻尼大，不来回晃，至多冲过头一次就慢慢挪回去。临界阻尼正好在分界上。

为什么这样定义：三种情形的分界是判别式为零，解的样子在那里由振荡变成不振荡。「不振荡」的意思是：只要不是一直静止，解至多越过平衡位置一次，最后单调地趋于平衡位置。这是因为$(C_1+C_2t)e^{rt}$和$C_1e^{r_1t}+C_2e^{r_2t}$都至多有一个零点。它们的导数又是同样的形式，至多变一次号。

边界情况：${c=0}$时没有阻尼，特征根是$\pm\sqrt{k/m}\,i$。解是振幅不变的简谐振动（simple harmonic motion），角频率是$\sqrt{k/m}$。

回到开头的两辆车。会不会来回晃，只要比一比$c^2$和$4mk$。来回晃的话，每过$\frac{2m}c$这么长的时间，振幅变为原来的$\frac1e$。减震器漏了油，$c$变小，这段时间就变长，所以要晃好几下才停。

## 几何图像

![三条曲线：y″ + cy′ + y = 0 在 y(0) = 1、y′(0) = 0 时的解，横轴 t 从 0 到 12。c = 0.5 的欠阻尼解在 0 上下来回振荡、振幅逐渐变小；c = 2 的临界阻尼解和 c = 4 的过阻尼解都不越过 0，过阻尼的解回去得更慢](damping-curves.svg)

三条曲线的初始位移和初速度相同，只有阻尼不同：

- :term[欠阻尼]{id="math.ode.underdamped"}（${c=0.5}$）的解在平衡位置两侧来回振荡。
- :term[临界阻尼]{id="math.ode.critically-damped"}（${c=2}$）和:term[过阻尼]{id="math.ode.overdamped"}（${c=4}$）的解都不越过平衡位置。这两条里，过阻尼的那条回去得更慢。

:::anim{component="oscillator"}
masses: [1]
springs: [1, 0]
damping: c
initial: [1]
dt: 0.01
sliders:
  - name: c
    min: 0
    max: 4
    step: 0.1
    default: 0.5
    label: |
      阻尼系数$c$
:::

这是${y''+cy'+y=0}$，物块从位移$1$处静止释放。下面的曲线是位移随时间的变化，纵轴是位移$y$（图上写作 x）。

${c=0}$时，物块一直以同样的振幅振动。$c$在$0$和$2$之间时来回振荡，振幅越来越小。${c=2}$时是临界阻尼，物块不越过平衡位置。再往大拖，看看它回去得快了还是慢了，第 7 题要用。

## 例题

### 例 1　两个实根

求${y''-y'-6y=0}$满足${y(0)=0}$、${y'(0)=5}$的解。

**为什么想到这么做**：常系数齐次方程，先解:term[特征方程]{id="math.ode.characteristic-equation"}，再用初值定出两个常数。

**推导**：特征方程${r^2-r-6=(r-3)(r+2)=0}$，特征根是$3$、$-2$。所以:term[通解]{id="math.ode.general-solution"}是${y=C_1e^{3x}+C_2e^{-2x}}$。由初值，

$$
C_1+C_2=0,\qquad 3C_1-2C_2=5 .
$$

解得${C_1=1}$、${C_2=-1}$，所以${y=e^{3x}-e^{-2x}}$。

两个特征根一正一负。$x$大了以后，$e^{-2x}$几乎没有了，解跟着$e^{3x}$一路变大。

### 例 2　一对复根

求${y''+2y'+10y=0}$满足${y(0)=1}$、${y'(0)=-1}$的解。

**为什么想到这么做**：:term[特征方程]{id="math.ode.characteristic-equation"}的判别式${4-40<0}$，是一对共轭复根，用实形式的:term[通解]{id="math.ode.general-solution"}。

**推导**：${r^2+2r+10=0}$的根是$-1\pm3i$，通解是${y=e^{-x}(C_1\cos3x+C_2\sin3x)}$。由${y(0)=1}$，得${C_1=1}$。求导，

$$
\begin{aligned}
y'={}&-e^{-x}(C_1\cos3x+C_2\sin3x)\\
&+e^{-x}(-3C_1\sin3x+3C_2\cos3x) .
\end{aligned}
$$

所以${y'(0)=-C_1+3C_2=-1}$，得${C_2=0}$。解是${y=e^{-x}\cos3x}$。

这是角频率为$3$的振荡，振幅按$e^{-x}$衰减。它衰减得很快。走完一个来回，$x$增加$\frac{2\pi}3$，振幅要乘上${e^{-2\pi/3}\approx0.12}$，只剩一成多。

## 常见误区

- 「:term[特征方程]{id="math.ode.characteristic-equation"}没有实根，方程就没有实数解。」一对复根$\alpha\pm\beta i$给出$e^{\alpha x}\cos\beta x$、$e^{\alpha x}\sin\beta x$两个实数解。
- 「重根时:term[通解]{id="math.ode.general-solution"}是$C_1e^{rx}+C_2e^{rx}$。」这只是$(C_1+C_2)e^{rx}$，只用到一个解。第二个解是$xe^{rx}$。
- 「阻尼越大，回到平衡位置越快。」不一定：图里${c=4}$的那条，就比${c=2}$的回去得慢。阻尼多大时最快，见第 7 题。
- 「复根时只能写复数形式的通解。」复数形式是$C_1e^{(\alpha+\beta i)x}+C_2e^{(\alpha-\beta i)x}$。其中${C_2=\overline{C_1}}$的那些是实数解，和实形式的通解是同一族函数。
