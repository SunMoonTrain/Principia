---
id: math.pde.pde-basics
title: |
  偏微分方程与分类
goal: |
  会判断偏微分方程的阶和线性性，并把二阶线性偏微分方程分成椭圆型、抛物型和双曲型。
prerequisites: [math.vector-calculus.partial-derivatives, math.ode.what-is-ode]
minutes: 45
summary: |
  $Au_{xx}+2Bu_{xy}+Cu_{yy}+\cdots=f$在$B^2-AC<0$、$=0$、$>0$的点分别是椭圆、抛物、双曲型。
status: reviewed
---

## 这一节要回答的问题

一根铁杆，两端的温度一直保持 0 度。一根琴弦，两端固定不动。两样东西都从${x=0}$伸到${x=\pi}$。

开始时，杆上各处的温度和弦的形状都是$\sin x$。选好单位，杆的温度满足${u_t=u_{xx}}$，弦的位移满足${u_{tt}=u_{xx}}$，两个方程只差左边的一个下标。

到${t=2\pi}$时，铁杆上的温度只剩开始时的千分之二左右。弦要是从静止松手，这时却回到了开始的样子，一点不差。只看方程，能不能事先看出它们的脾气不同？

还有一处不一样。知道了杆开始时的温度，以后的温度就定下来了。只知道弦开始时的形状，却定不下它以后的运动。这又是为什么？

## 讲解

### 偏微分方程

先看三个典型的方程：

- :term[热方程]{id="math.pde.heat-equation"}（heat equation）${u_t=u_{xx}}$，也叫热传导方程。杆上的温度满足${u_t=Du_{xx}}$，$D$是正的常数。换一下时间的单位，就约掉了$D$。
- :term[波动方程]{id="math.pde.wave-equation"}（wave equation）${u_{tt}=c^2u_{xx}}$，$c$是正的常数。绷紧的弦轻轻振动时，位移满足它。
- :term[拉普拉斯方程]{id="math.pde.laplace-equation"}（Laplace's equation）${u_{xx}+u_{yy}=0}$。均匀的平板里面没有热源，温度又不再随时间变化时，满足它。

::anchor{id="def-pde"}
含有未知多元函数（function of several variables）的偏导数（partial derivative）的方程，叫作:term[偏微分方程]{id="math.pde.pde"}（partial differential equation，PDE）；方程里出现的偏导数最高是几阶，方程就是几阶（order）的。

读法：线索是各个方向上的变化率，要找的是一个多元函数。上面三个方程都是二阶的。

为什么这样定义：常微分方程（ordinary differential equation）的未知函数只有一个自变量。自变量有两个以上时，变化率要沿各个方向分别算，就是偏导数。规律写出来，就是含偏导数的微分方程（differential equation）。

边界情况：${u_x=0}$是最简单的一个。它在整个平面上的解，恰好是只依赖$y$的函数$F(y)$，$F$可以任取。常微分方程的通解（general solution）里是任意常数，这里是任意函数。

::anchor{id="def-solution"}
设$u$在某个范围里有方程中出现的各个偏导数，代进方程后在这个范围里处处成立，就说$u$是方程在这个范围里的解（solution）。

读法：是不是解，代进去就知道。拿开头的铁杆和弦试一试：

- 铁杆的温度是${u=e^{-t}\sin x}$。这时$u_t$和$u_{xx}$都等于$-u$，方程成立。
- 从静止松手的弦是${u=\cos t\sin x}$。这时$u_{tt}$和$u_{xx}$都等于$-u$，方程也成立。

两个函数开始时都是$\sin x$，在两端都一直是$0$。${t=2\pi}$时，前一个变为开始时的${e^{-2\pi}\approx0.0019}$倍，后一个正好复原。

为什么这样定义：和常微分方程一样，要说清解在哪里成立。边界情况：[偏导数](lesson:math.vector-calculus.partial-derivatives)例 2 的${\ln(x^2+y^2)}$满足${u_{xx}+u_{yy}=0}$，可它在原点没有定义。它只是去掉原点的平面上的解。

### 线性与叠加原理

$e^{-t}\sin x$和$e^{-4t}\sin2x$都满足:term[热方程]{id="math.pde.heat-equation"}${u_t=u_{xx}}$。它们的和满足，各自的常数倍也满足。

换一个方程${u_t+uu_x=0}$，就没有这么好的事。${u=\frac x{1+t}}$满足它：

$$
u_t=-\frac x{(1+t)^2},\qquad uu_x=\frac x{1+t}\cdot\frac1{1+t} .
$$

两者相加，正好是$0$。把它乘以$2$，记${v=2u}$，代进去却是

$$
v_t+vv_x=-\frac{2x}{(1+t)^2}+\frac{4x}{(1+t)^2}=\frac{2x}{(1+t)^2} ,
$$

不恒为$0$。解的$2$倍不再是解。

::anchor{id="def-linear-pde"}
把$u$和它的各阶偏导数各乘一个只依赖自变量的系数再相加，记作$L[u]$。形如$L[u]=f$（$f$只依赖自变量）的:term[偏微分方程]{id="math.pde.pde"}，叫作:term[线性偏微分方程]{id="math.pde.linear-pde"}（linear partial differential equation）；$f$恒为$0$时叫作齐次（homogeneous）的，否则叫作非齐次（nonhomogeneous）的。

读法：「线性」指$u$和它的偏导数都只以一次的形式出现。它们不互相乘，不平方，也不放进别的函数里。

为什么这样定义：这时$L$保持加法和数乘，解就能叠加。上面的${u_t+uu_x=0}$里，$u$乘了$u_x$，就不行。边界情况：系数可以随自变量变化，${e^xu_{xx}+u_{yy}=0}$仍是线性的。

::anchor{id="thm-superposition"}
**:term[叠加原理]{id="math.pde.superposition-principle"}（superposition principle）**　设$L[u]=0$是齐次线性偏微分方程。（1）$u_1$、$u_2$是它在同一个范围里的解，$c_1$、$c_2$是常数，则$c_1u_1+c_2u_2$也是解。（2）$u_{\mathrm p}$是$L[u]=f$的一个解，则在同一个范围里，$L[u]=f$的解恰好是$u_{\mathrm p}$加上$L[u]=0$的解。

读法：齐次方程的解可以随意相加、乘常数。非齐次方程只要找到一个解，其余的都靠齐次方程的解补上。

:::proof
**证明思路**：求偏导数、乘只依赖自变量的系数，都保持加法和数乘。所以

$$
L[c_1u_1+c_2u_2]=c_1L[u_1]+c_2L[u_2] .
$$

（1）由此得出。（2）用的是${L[u]-f=L[u-u_{\mathrm p}]}$。完整证明见第 5 题。
:::

这里只管有限个解相加。无穷多个解叠加起来，还要验证:term[级数]{id="math.calculus.series"}（series）收敛、能一项一项地求导，见[分离变量法](lesson:math.pde.separation-of-variables)。

### 二阶方程的分类

椭圆、抛物线、双曲线的方程都是二次的。三个典型的方程和它们有一种对应。

对第一个自变量求几次导，就写$\xi$的几次方。对第二个自变量求几次，就写$\eta$的几次方。例如$u_{xx}$换成$\xi^2$，$u_{yy}$照样换。

- :term[拉普拉斯方程]{id="math.pde.laplace-equation"}的左边换成${\xi^2+\eta^2}$，像椭圆${\xi^2+\eta^2=1}$。
- :term[热方程]{id="math.pde.heat-equation"}写成${u_{xx}-u_t=0}$，左边换成${\xi^2-\eta}$，像抛物线${\xi^2-\eta=0}$。
- :term[波动方程]{id="math.pde.wave-equation"}写成${c^2u_{xx}-u_{tt}=0}$，左边换成${c^2\xi^2-\eta^2}$，像双曲线${c^2\xi^2-\eta^2=1}$。

怎样从系数上认出它们？把二阶部分写成${Au_{xx}+2Bu_{xy}+Cu_{yy}}$。第二个自变量是时间时，就把$y$换成$t$。三个方程的系数是：

| 方程 | $A$ | $B$ | $C$ | $B^2-AC$ |
| --- | --- | --- | --- | --- |
| 拉普拉斯方程 | $1$ | $0$ | $1$ | $-1$ |
| 热方程 | $1$ | $0$ | $0$ | $0$ |
| 波动方程 | $c^2$ | $0$ | $-1$ | $c^2$ |

最后一列正好是负、零、正。

::anchor{id="def-classification"}
两个自变量的:term[二阶线性偏微分方程]{id="math.pde.linear-pde"}写成$Au_{xx}+2Bu_{xy}+Cu_{yy}+\cdots=f$，$A$、$B$、$C$在每一点不全为$0$，「$\cdots$」是$u_x$、$u_y$、$u$各乘系数的低阶项（lower-order terms），系数和$f$都只依赖自变量。在$B^2-AC<0$、$=0$、$>0$的点，方程分别叫作:term[椭圆型]{id="math.pde.elliptic-equation"}（elliptic）、:term[抛物型]{id="math.pde.parabolic-equation"}（parabolic）、:term[双曲型]{id="math.pde.hyperbolic-equation"}（hyperbolic）的；在所考虑的范围里处处是同一型，就叫作椭圆型方程（elliptic equation）、抛物型方程（parabolic equation）、双曲型方程（hyperbolic equation）。

读法：只看二阶部分的三个系数，算出$B^2-AC$这一个数，看它是负、是零还是正。注意$u_{xy}$的系数是$2B$，不是$B$。

为什么这样定义：名字来自上面的对应。要紧的是，不同类型的方程，解的表现很不一样。以后各节会看到：

- 波动方程的扰动以有限的速度传开。
- 热方程把起伏抹平。
- 拉普拉斯方程描述不随时间变化的状态。

这些主要由二阶部分决定。所以开头的第一问可以回答：看得出来。铁杆的方程${B^2-AC=0}$，是抛物型。弦的方程${B^2-AC=1}$，是双曲型。

[多元函数的极值](lesson:math.vector-calculus.extrema)一节的判别式$f_{xx}f_{yy}-f_{xy}^2$也来自二次的式子，号和这里相反。那里判别式为负时是:term[鞍点]{id="math.vector-calculus.saddle-point"}（saddle point），对应这里的${B^2-AC>0}$。

边界情况有三种：

- 系数随自变量变化时，同一个方程在不同的点可以是不同的型（第 3 题）。
- 换自变量时，类型不变，这里不证。要求是新旧自变量都取实数，可以互相表示，并且都有连续的二阶偏导数（second-order partial derivative）。
- 自变量有$n$个时，要看二阶部分对应的:term[二次型]{id="math.linear-algebra.quadratic-form"}（quadratic form），数它的矩阵有几个正的、几个负的:term[特征值]{id="math.linear-algebra.eigenvalue"}（eigenvalue）。

### 定解条件

${u_{tt}=c^2u_{xx}}$的解有无穷多个。$F$、$G$二阶可导（twice differentiable）时，${F(x-ct)+G(x+ct)}$都是解，见[偏导数](lesson:math.vector-calculus.partial-derivatives)第 5 题。反过来，整个$(x,t)$平面上二阶偏导数连续的解都是这样，见[一维波动方程与达朗贝尔公式](lesson:math.pde.wave-dalembert)。

怎样挑出弦的一种运动？看开头那根弦。下面两个函数都满足${u_{tt}=u_{xx}}$，两端也都一直是$0$：

$$
\cos t\sin x,\qquad (\cos t+\sin t)\sin x .
$$

${t=0}$时，它们的形状都是$\sin x$，以后却不一样。差在开始时的速度$u_t(x,0)$：前一个是$0$，后一个是$\sin x$。前一根弦从静止松手，后一根已经在动。所以光有开始时的形状不够，还要给开始时的速度：

$$
u(x,0)=\varphi(x),\qquad u_t(x,0)=\psi(x) .
$$

弦长为$L$、两端固定时，还要${u(0,t)=u(L,t)=0}$。

::anchor{id="def-ivp-bvp"}
给出$t=0$时$u$的值（方程对$t$是二阶时再给$u_t$的值），叫作初始条件（initial condition）；在自变量取值范围的边界上给出$u$或它的导数要满足的条件，叫作边界条件（boundary condition）；两者统称定解条件（auxiliary conditions）。只给初始条件、求以后的解，叫作:term[初值问题]{id="math.pde.initial-value-problem"}（initial value problem），也叫柯西问题（Cauchy problem）；只给边界条件、求范围里的解，叫作:term[边值问题]{id="math.pde.boundary-value-problem"}（boundary value problem）。

读法：初始条件说开始时怎样，边界条件说边上怎样。开头的铁杆和弦两样都给，叫作:term[初边值问题]{id="math.pde.initial-boundary-value-problem"}（initial-boundary value problem），见[热方程的推导](lesson:math.pde.heat-equation#def-ibvp)。

为什么这样定义：常微分方程的初始条件给的是数，如${y(x_0)=y_0}$（见[微分方程与方向场](lesson:math.ode.what-is-ode#def-ivp)）。这里给的是函数，因为每个$x$处都有开始时的值。

边值问题在常微分方程里也有。例如方程${u''=0}$，两端给定${u(0)=a}$、${u(L)=b}$。它的解是${u=a+\frac{(b-a)x}L}$。

这里两个条件分在两头。换成初值问题，条件是${u(0)=a}$、${u'(0)=b}$，都在同一头。

边界情况：:term[热方程]{id="math.pde.heat-equation"}的初始条件只给$u(x,0)$。铁杆两端的温度已经给定，再知道开始时的温度，以后的就定下来了，这里不证。:term[波动方程]{id="math.pde.wave-equation"}要给$u(x,0)$和$u_t(x,0)$两个。为什么差这一个，见第 7 题。

## 几何图像

:::anim{component="function-plot"}
range: { x: [-2.2, 2.2], y: [-2.5, 4.5] }
functions:
  - expr: "x^2"
    label: |
      $C=B^2$（抛物型）
points:
  - { x: "0", y: "1" }
  - { x: "0", y: "0" }
  - { x: "0", y: "-1" }
  - { x: "B", y: "C" }
sliders:
  - name: B
    min: -2
    max: 2
    step: 0.1
    default: 1
    label: |
      $B$
  - name: C
    min: -2
    max: 4
    step: 0.1
    default: 2
    label: |
      $C$
:::

图上是$(B,C)$平面。横轴写作 x，是$B$。纵轴写作 y，是$C$。

${A\ne0}$时，方程两边同除以$A$，就能取${A=1}$。这时${B^2-AC=B^2-C}$。

蓝色的抛物线${C=B^2}$上是:term[抛物型]{id="math.pde.parabolic-equation"}，它上方是:term[椭圆型]{id="math.pde.elliptic-equation"}，下方是:term[双曲型]{id="math.pde.hyperbolic-equation"}。纵轴上有三个固定的圆点，从上到下是：

- :term[拉普拉斯方程]{id="math.pde.laplace-equation"}
- 以$x$、$t$为自变量的:term[热方程]{id="math.pde.heat-equation"}
- ${c=1}$的:term[波动方程]{id="math.pde.wave-equation"}

拖动滑块$B$、$C$，第四个圆点跟着走。看它越过抛物线时，类型怎样变。

## 例题

### 例 1　阶和线性

下面三个方程各是几阶的，是不是线性的？线性的再说是不是齐次的。

$$
u_t=u_{xx}+\sin x,\qquad u_{xx}u_{yy}-u_{xy}^2=1,\qquad (u_x)^2+(u_y)^2=1 .
$$

**为什么想到这么做**：阶看出现的偏导数最高是几阶。线性看$u$和它的偏导数是不是都只以一次的形式出现。

**推导**：

- 第一个是二阶的。写成${u_t-u_{xx}=\sin x}$，左边是$L[u]$，所以是线性的。右边不恒为$0$，是非齐次的。
- 第二个是二阶的。$u_{xx}$乘了$u_{yy}$，不是线性的。
- 第三个只含一阶偏导数，是一阶的。导数带了平方，不改变阶数，却使它不是线性的。

三个方程里，:term[叠加原理]{id="math.pde.superposition-principle"}只能用在第一个上。第一个描述的是有热源的杆，各处发热的强弱是$\sin x$，负的地方是吸热。

### 例 2　判断类型

判断${u_{xx}+4u_{xy}+3u_{yy}+u_y=0}$和${2u_{xx}+2u_{xy}+u_{yy}=0}$的类型。

**为什么想到这么做**：先把$u_{xy}$的系数写成$2B$，再算$B^2-AC$。$u_y$是低阶项，不影响类型。

**推导**：第一个方程里，${A=1}$，${C=3}$。由${2B=4}$得${B=2}$，所以

$$
B^2-AC=4-3=1>0 ,
$$

处处是:term[双曲型]{id="math.pde.hyperbolic-equation"}。

第二个方程里，${A=2}$，${C=1}$。由${2B=2}$得${B=1}$，所以

$$
B^2-AC=1-2=-1<0 ,
$$

处处是:term[椭圆型]{id="math.pde.elliptic-equation"}。

两个方程的系数全是正的，看上去差不多，类型却不同。前一个和弦的方程同类，后一个和:term[拉普拉斯方程]{id="math.pde.laplace-equation"}同类。

## 常见误区

- 「方程里出现$u^2$，就是二阶方程。」阶只看出现的偏导数最高是几阶，${u_t=u_x+u^2}$是一阶的。
- 「把$u_{xy}$的系数当成$B$。」$u_{xy}$的系数是$2B$。例 2 第二个方程要是取${B=2}$，会算出${4-2=2>0}$，错判成:term[双曲型]{id="math.pde.hyperbolic-equation"}。
- 「:term[抛物型方程]{id="math.pde.parabolic-equation"}的解，图像像抛物线。」名字来自方程和抛物线方程的类比，说的不是解的图像。:term[热方程]{id="math.pde.heat-equation"}的解$e^{-t}\sin x$在每个时刻都是正弦曲线。
