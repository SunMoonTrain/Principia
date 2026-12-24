---
id: math.ode.convolution-impulse
title: |
  阶跃函数、冲激与卷积
goal: |
  会用阶跃函数和$\delta$函数描述突然加上的力和冲击，并用卷积写出系统的响应。
prerequisites: [math.ode.laplace-ivp, math.calculus.dirac-delta, math.vector-calculus.double-integrals]
minutes: 25
summary: |
  阶跃描述接通，$\delta$描述敲击；响应等于冲激响应与输入的卷积。
status: reviewed
---

## 这一节要回答的问题

在空荡荡的大教堂里戳破一个气球，把「啪」的一声和它的回响录下来。只凭这一段录音，录音师就能让录音棚里唱的一首歌，听起来像是在那座教堂里唱的。

戳破气球只有一瞬间。歌有好几分钟，高高低低，和「啪」的一声全不一样。一声响里，怎么会有整首歌需要的东西？

要回答它，先得会写突然的作用。开关在某一刻接通，锤子在某一刻敲下。这样的外力怎样写进方程，又怎样用:term[拉普拉斯变换]{id="math.ode.laplace-transform"}（Laplace transform）来处理？

## 讲解

### 阶跃函数

::anchor{id="def-step"}
设$c\ge0$。函数$u_c(t)=\begin{cases}0,&t<c\\1,&t\ge c\end{cases}$叫作:term[单位阶跃函数]{id="math.ode.unit-step-function"}（unit step function，也叫 Heaviside function），它表示在$t=c$时刻接通的开关。

读法：接通以前是$0$，从$c$起一直是$1$。

为什么这样定义：分段给出的外力，用它可以写成一个式子。

- 乘上$u_c(t)$，就把一个函数在$c$以前关掉。
- 一个作用$f$推迟到$c$时刻才开始，写成$u_c(t)f(t-c)$。${t<c}$时，这个乘积规定为$0$。
- 设${0\le a<b}$。只在$[a,b)$上等于$1$的方波，是${u_a(t)-u_b(t)}$。

边界情况：$u_0(t)$在${t\ge0}$上一直是$1$。所以它的变换就是$\frac1s$。

::anchor{id="thm-second-shift"}
**时间平移**　设$c\ge0$，$\mathcal L\{f\}=F$。则在$F(s)$存在的$s$处，$\mathcal L\{u_c(t)f(t-c)\}=e^{-cs}F(s)$。特别地，$s>0$时，$\mathcal L\{u_c(t)\}=\frac{e^{-cs}}{s}$。

读法：同一个作用晚$c$才开始，变换就乘上$e^{-cs}$。

:::proof
**证明思路**：$c$以前乘积是$0$，所以积分从$c$开始。令${\tau=t-c}$，

$$
\int_c^{+\infty}e^{-st}f(t-c)\dd t=e^{-cs}\int_0^{+\infty}e^{-s\tau}f(\tau)\dd\tau=e^{-cs}F(s) .
$$

取${f\equiv1}$，就得到$u_c$的变换。
:::

和[乘$e^{at}$的平移](lesson:math.ode.laplace-transform#thm-laplace-shift)对照着看。在$t$这边乘$e^{at}$，$s$那边平移。在$t$这边平移，$s$那边乘$e^{-cs}$。

### 冲激

锤子在${t=c}$时刻敲一下。力很大，作用的时间很短。力对时间的积分叫作冲量（impulse），设它是$1$。

这样的力可以看成$[c,c+\varepsilon]$上高$\frac1\varepsilon$的矩形，再让${\varepsilon\to0^+}$。极限用狄拉克$\delta$函数（Dirac delta function）写，记作$\delta(t-c)$，见[狄拉克 δ 函数](lesson:math.calculus.dirac-delta#def-dirac-delta)。它不是普通的函数，只在积分里有意义。它的变换是：

- ${c>0}$时，由[筛选性质](lesson:math.calculus.dirac-delta#thm-sifting)（sifting property），${\int_0^{+\infty}e^{-st}\delta(t-c)\dd t=e^{-cs}}$。所以${\mathcal L\{\delta(t-c)\}=e^{-cs}}$。
- ${c=0}$时，敲的时刻正好是积分的端点，要另外约定。力从$0$时刻才开始，所以用$[0,\varepsilon]$上的矩形来算。${\varepsilon\to0^+}$时，积分趋于$1$。于是约定${\mathcal L\{\delta(t)\}=1}$。

::anchor{id="def-impulse-response"}
设$a$、$b$是常数，系统在敲之前静止，初值都为零。这时方程$y''+ay'+by=\delta(t)$的解$h(t)$叫作这个方程的:term[冲激响应]{id="math.ode.impulse-response"}（impulse response）。它的变换就是:term[传递函数]{id="math.ode.transfer-function"}（transfer function）$H(s)=\frac{1}{s^2+as+b}$。

读法：静止的系统，在$0$时刻挨了冲量为$1$的一下，以后怎么动，$h$就是什么。

为什么这样定义：右边不是普通的函数，方程要照变换来理解。右边的变换是$1$，所以${Y=H\cdot1=H}$，${h=\mathcal L^{-1}\{H\}}$。

$h$也可以不用$\delta$来说。由[用变换求解](lesson:math.ode.laplace-ivp#thm-laplace-ivp)的公式，齐次方程（homogeneous equation）满足${y(0)=0}$、${y'(0)=1}$的解，变换也是$H$。所以$h$就是这个解。敲一下，位移来不及变，速度从$0$突变到$1$，以后不再受力。

边界情况：初值都为零，说的是敲之前。例如${y''+y=\delta(t)}$的冲激响应是$\sin t$，它在开头的导数已经是$1$。

### 卷积

外力$g$一直在变时，把它切成一连串小冲击：

- $\tau$时刻附近的一小段$\dd\tau$里，冲量是$g(\tau)\dd\tau$。
- 它在后来的$t$时刻引起的响应，是$h(t-\tau)g(\tau)\dd\tau$。
- 方程是线性的，全部加起来，总响应是$\int_0^th(t-\tau)g(\tau)\dd\tau$。

这样的积分有一个名字。

::anchor{id="def-convolution"}
设$f$、$g$在$[0,+\infty)$上分段连续（piecewise continuous）。函数${(f*g)(t)=\int_0^tf(\tau)g(t-\tau)\dd\tau}$叫作$f$和$g$的:term[卷积]{id="math.ode.convolution"}（convolution）。

读法：把$t$分成两段，一段放进$f$，一段放进$g$，乘起来，再对所有的分法相加。

为什么这样定义：它正是上面那个总响应，总响应写成$h*g$。换元${\sigma=t-\tau}$，两个函数就交换了位置，所以${f*g=g*f}$。

边界情况：和常数$1$卷积，${f*1=\int_0^tf(\tau)\dd\tau}$，就是从$0$开始积分。

::anchor{id="thm-convolution"}
**卷积定理**　设$f$、$g$在$[0,+\infty)$上分段连续，又都是:term[指数阶]{id="math.ode.exponential-order"}（exponential order）的：$t$足够大时，$|f(t)|$、$|g(t)|$都不超过$Me^{at}$。则$s>a$时，$\mathcal L\{f*g\}=F(s)G(s)$。

读法：在$t$这边做卷积，在$s$那边只是相乘。

:::proof
**证明思路**：把两个变换写成一个二重积分（double integral），

$$
F(s)G(s)=\int_0^{+\infty}\!\!\int_0^{+\infty}e^{-s(\tau+\sigma)}f(\tau)g(\sigma)\dd\sigma\dd\tau .
$$

令${t=\tau+\sigma}$，再交换积分次序，它变成

$$
\int_0^{+\infty}e^{-st}\Bigl(\int_0^tf(\tau)g(t-\tau)\dd\tau\Bigr)\dd t=\mathcal L\{f*g\} .
$$

积分区域无界。只要被积函数的绝对值在区域上的积分有限，就可以这样交换，这里不证。${s>a}$时这一条满足，详细的推导见第 5 题。
:::

::anchor{id="thm-zero-state-response"}
**从静止开始的响应**　设$g$分段连续，是指数阶的，$h$是方程$y''+ay'+by=g$的:term[冲激响应]{id="math.ode.impulse-response"}。则这个方程满足$y(0)=y'(0)=0$的解是$y=h*g$，即$y(t)=\int_0^th(t-\tau)g(\tau)\dd\tau$。

读法：知道了敲一下的响应，任何这样的外力，从静止开始的响应都能算出来。

理由很短。初值都为零，所以${Y=H(s)G(s)}$。由卷积定理，$h*g$的变换也是它。两个函数都连续，变换相同，它们就相等。

例如${y''+y=g}$，${h=\sin t}$，所以${y=\int_0^t\sin(t-\tau)g(\tau)\dd\tau}$。这和:term[常数变易法]{id="math.ode.variation-of-parameters-method"}（variation of parameters）给出的积分一样，见[常数变易法](lesson:math.ode.variation-of-parameters)。

现在回答开头的问题。气球「啪」的一声近似是一个冲激，录下的回响近似就是教堂的$h$。一首歌$g$可以切成一连串极短的「啪」。每一下引起一段同样的回响，只有大小、早晚不同，加起来就是$h*g$。

录音师让计算机算的正是这个积分。教堂的回响不满足本节这样的二阶方程，可是同样的叠加近似成立。它靠的是哪些性质，见第 8 题。

## 几何图像

:::anim{component="function-plot"}
range: { x: [0, 12], y: [-0.5, 2.5] }
functions:
  - expr: "1 - cos(x)"
    label: |
      常力的响应$1-\cos t$
  - expr: "sum(k, 0, floor(x/d), d*sin(x - k*d))"
    label: |
      每隔$d$敲一下的响应
sliders:
  - name: d
    min: 0.1
    max: 1.5
    step: 0.1
    default: 1
    label: |
      敲击的间隔$d$
:::

横轴是$t$，图上写作 x。一条曲线是${y''+y=1}$从静止开始的解$1-\cos t$，外力一直是$1$。

另一条把常力换成敲击：从${t=0}$起，每隔$d$敲一下，每下的冲量是$d$。$kd$时刻的那一下，引起的响应是$d\sin(t-kd)$。到$t$为止敲过的，全部叠加起来。

把$d$往小拖。敲得越来越密，每下越来越轻，叠加出来的曲线贴向$1-\cos t$。:term[卷积]{id="math.ode.convolution"}${\int_0^t\sin(t-\tau)\cdot1\dd\tau}$就是这样来的。

## 例题

### 例 1　中途接通的常力

解${y''+y=u_1(t)}$，${y(0)=y'(0)=0}$。

**为什么想到这么做**：右边是${t=1}$时接通的:term[单位阶跃函数]{id="math.ode.unit-step-function"}，变换是$\frac{e^{-s}}{s}$。变回去时用时间平移。

**推导**：两边取变换，得${(s^2+1)Y=\frac{e^{-s}}{s}}$，所以

$$
Y=e^{-s}\cdot\frac{1}{s(s^2+1)}=e^{-s}\Bigl(\frac1s-\frac{s}{s^2+1}\Bigr) .
$$

括号里的是$1-\cos t$的变换。乘上$e^{-s}$，对应推迟$1$，所以${y=u_1(t)\bigl(1-\cos(t-1)\bigr)}$。

${t<1}$时它一直静止。接通以后，它绕着新的平衡位置$1$来回振荡，和从$0$时刻就接通时一模一样，只是晚了$1$。

### 例 2　敲一下有阻尼的振子

解${y''+2y'+2y=\delta(t-\pi)}$，敲之前静止，${y(0)=y'(0)=0}$。

**为什么想到这么做**：先求:term[冲激响应]{id="math.ode.impulse-response"}${h=\mathcal L^{-1}\{H\}}$。在${t=\pi}$敲一下，响应就是$h$推迟$\pi$。

**推导**：配方，

$$
H=\frac{1}{s^2+2s+2}=\frac{1}{(s+1)^2+1} ,
$$

所以${h(t)=e^{-t}\sin t}$。右边的变换是$e^{-\pi s}$，于是${Y=e^{-\pi s}H(s)}$。由时间平移，

$$
y=u_\pi(t)\,e^{-(t-\pi)}\sin(t-\pi) .
$$

$\pi$以前什么也没发生。敲过以后，振子来回振荡，幅度很快衰减下去。敲得晚，不改变响应的样子，只让它晚一点开始。

## 常见误区

- 「$u_c(t)f(t)$的变换是$e^{-cs}F(s)$。」公式里是$u_c(t)f(t-c)$，$f$也跟着推迟了。$u_c(t)f(t)$只是关掉前一段，要先把$f(t)$写成$t-c$的函数，再用公式。
- 「$\delta$函数是一个在$c$处取很大值的普通函数。」普通的函数，不管在一点取多大的值，积分都不变。$\delta$函数只在积分里有意义，用的是筛选性质。
- 「:term[卷积]{id="math.ode.convolution"}就是乘积。」${\mathcal L\{f*g\}=FG}$，可$f*g$一般不等于$fg$。例如${1*1=t}$，而${1\cdot1=1}$。
- 「:term[冲激响应]{id="math.ode.impulse-response"}满足${h'(0)=0}$。」敲之前速度是$0$，敲过以后突变为$1$。$h$是齐次方程满足${h(0)=0}$、${h'(0)=1}$的解。
