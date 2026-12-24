---
id: physics.analytical-mechanics.action-angle-variables
title: |
  作用量-角变量
goal: |
  会为周期运动求出作用量-角变量，并由此直接得到运动的频率。
prerequisites: [physics.analytical-mechanics.hamilton-jacobi, physics.analytical-mechanics.phase-space-liouville]
minutes: 38
summary: |
  周期运动里$I=\frac{1}{2\pi}\oint p\,\dd q$守恒，$H$只依赖$I$，频率是$\omega=\dv{H}{I}$。
status: reviewed
---

## 这一节要回答的问题

乒乓球掉在桌上，嗒、嗒、嗒嗒嗒，越弹越低，声音越来越密。没人推的秋千也越荡越低，来回一趟的时间却差不多不变。

两样东西都在丢能量，一个来回的时间，怎么一个变短，一个几乎不变？能不能不解出运动，只算一个面积，就知道周期随能量怎样变？

## 讲解

### 作用量变量

先看例子。谐振子的:term[哈密顿量]{id="physics.analytical-mechanics.hamiltonian"}（Hamiltonian）是

$$
H=\frac{p^2}{2m}+\frac12m\omega^2q^2 .
$$

能量是$E$的:term[相轨道]{id="physics.analytical-mechanics.phase-trajectory"}（phase trajectory）是椭圆，两个半轴是$\sqrt{2E/(m\omega^2)}$和$\sqrt{2mE}$。它围成的面积是$\frac{2\pi E}{\omega}$。

把面积除以$2\pi$，记作${I=\frac{E}{\omega}}$。哈密顿量就写成${H=\omega I}$，而${\dv{H}{I}=\omega}$正是振动的角频率。下面会看到，这不是巧合。

::anchor{id="def-action-variable"}
设系统只有一个:term[自由度]{id="physics.analytical-mechanics.degrees-of-freedom"}（degrees of freedom），$H(q,p)$不显含时间，正做着能量为$E$的周期运动。顺着运动的方向，沿它的相轨道积分一个周期，$I(E)=\frac{1}{2\pi}\oint p\,\dd q$叫作:term[作用量变量]{id="physics.analytical-mechanics.action-variable"}（action variable）。来回运动时，相轨道是闭曲线，只要$p>0$时$q$在增大，$I$就等于它围成的面积除以$2\pi$。单摆绕悬点转圈时，摆角转过$2\pi$算一个周期。

读法：来回运动时，$I$说的是相轨道圈住了多大一块地方。圈子越大，$I$越大。

为什么这样定义：在势能的坑里来回时，能量变大，相轨道就往外扩，面积跟着变大。所以知道$I$就知道$E$。哈密顿量可以写成$I$的函数。

来回运动时还有一个好处。一个自由度的:term[正则变换]{id="physics.analytical-mechanics.canonical-transformation"}（canonical transformation）[保持面积](lesson:physics.analytical-mechanics.canonical-transformations#thm-canonical-invariance)，所以换一组在整个圈里都能用的正则变量，$I$不变。它是相轨道本身的属性。

名字来自量纲，$\oint p\,\dd q$和:term[作用量]{id="physics.analytical-mechanics.action"}（action）的量纲相同。它就是:term[特征函数]{id="physics.analytical-mechanics.characteristic-function"}（Hamilton's characteristic function）${W=\int p\,\dd q}$走完一圈的增量。

边界情况有三种：

- 质点跑向无穷远，相轨道不闭合，没有$I$。
- 相点落在单摆的[分界线](lesson:physics.analytical-mechanics.phase-space-liouville#def-separatrix)（separatrix）上，永远走不完一圈，不是周期运动。
- 势能有两个坑，同一个能量就可能有两条闭曲线，一边一条。这时要分开算，各有各的$I(E)$。

### 频率

::anchor{id="thm-period"}
定理：设一族周期运动的能量$E$连续变化，:term[相轨道]{id="physics.analytical-mechanics.phase-trajectory"}上都没有平衡点，$H$的偏导数连续。那么周期$T=2\pi\dv{I}{E}$。来回运动、而且$p>0$时$q$在增大的话，它就是相轨道围成的面积对能量的导数。

读法：能量加一点，圈子多出一圈边。这圈边的面积越大，走一圈用的时间就越长。

:::proof
**证明**：先给$q$、$p$各选一个单位，把它们当作平面上的两个数，就可以量长度和面积。

看能量为$E$和${E+\dd E}$的两条相轨道。它们之间夹着一条窄带，面积是${\dd A=2\pi\,\dd I}$。转圈时，窄带取摆角从$0$到$2\pi$的那一段。

$H$沿垂直于相轨道的方向变化最快，变化率是$|\nabla H|$。所以窄带在某处的宽度是$\frac{\dd E}{|\nabla H|}$。用$\dd s$表示沿相轨道的弧长，

$$
\dd A=\dd E\oint\frac{\dd s}{|\nabla H|} .
$$

再看相点走得多快。它的速度是$\bigl(\frac{\partial H}{\partial p},\,-\frac{\partial H}{\partial q}\bigr)$，大小正好也是$|\nabla H|$。所以$\frac{\dd s}{|\nabla H|}$就是走过这段弧长用的时间$\dd t$。于是

$$
\dv{A}{E}=\oint\dd t=T .
$$

相轨道上没有平衡点，$|\nabla H|$就处处不为零，上面的除法才做得成。
:::

谐振子的${I=\frac E\omega}$，所以${T=\frac{2\pi}{\omega}}$，和振幅无关。$I$不是$E$的一次函数时，这个导数随能量变，周期也就随能量变。

### 角变量

$E$只依赖$I$，就可以拿$I$作新动量，造一个:term[正则变换]{id="physics.analytical-mechanics.canonical-transformation"}。$F_2$型的:term[生成函数]{id="physics.analytical-mechanics.generating-function"}（generating function）取成

$$
W(q,I)=\int^qp\bigl(q',E(I)\bigr)\,\dd q' .
$$

它就是:term[特征函数]{id="physics.analytical-mechanics.characteristic-function"}，只是把常数$E$换成了$I$。它不显含时间，新的:term[哈密顿量]{id="physics.analytical-mechanics.hamiltonian"}是${K=E(I)}$，不含新坐标。

::anchor{id="def-angle-variable"}
以$I$为新动量、$W(q,I)$为生成函数，新坐标$\theta=\frac{\partial W}{\partial I}$叫作:term[角变量]{id="physics.analytical-mechanics.angle-variable"}（angle variable）。:term[正则方程]{id="physics.analytical-mechanics.hamiltons-equations"}（Hamilton's canonical equations）给出$\dot I=-\frac{\partial K}{\partial\theta}=0$，$\dot\theta=\frac{\partial K}{\partial I}=\omega(I)$，其中$\omega(I)=\dv{H}{I}$。所以$I$守恒，$\theta=\omega t+\theta_0$均匀增加。

读法：一个数不动，说明在哪一圈上。另一个数匀速往前走，说明走到了这一圈的哪里。

由上面的定理，

$$
\omega=\dv{E}{I}=\frac{2\pi}{T} .
$$

每过一个周期，$\theta$正好增加$2\pi$。它像一个角度，转一圈，系统就回到原来的状态。所以$\omega$就是运动的角频率。只要算出$I(E)$，求一次导数就得到它，不用解出$q(t)$。

为什么这样定义：$I$不变，$\theta$匀速转，周期运动没有比这更简单的写法了。复杂的地方，全藏进了换元$q(\theta,I)$里。

边界情况：$\theta$不是几何上的角。单摆来回摆时，$\theta$匀速增加。摆角却有快有慢，到了两头还要停一下（几何图像）。

几个:term[自由度]{id="physics.analytical-mechanics.degrees-of-freedom"}互不耦合，又都在做周期运动时，

$$
H=H_1(q_1,p_1)+H_2(q_2,p_2)+\cdots .
$$

每个自由度各有自己的:term[作用量变量]{id="physics.analytical-mechanics.action-variable"}和角变量，频率是${\omega_k=\frac{\partial H}{\partial I_k}}$，见第 6 题。

## 几何图像

![单摆的两条相轨道，横轴是摆角 ϕ，纵轴是 p。内圈小，接近椭圆，上面的 12 个点分布得很匀。外圈大，左右两头尖一些，上面的 12 个点在上下两段隔得开，在左右两头挤得近。外圈里面涂成绿色，标着面积 2πI](equal-time-marks.svg)

为了和:term[角变量]{id="physics.analytical-mechanics.angle-variable"}区分，这里把摆角记作$\phi$。取${m=l=g=1}$，${H=\frac{p^2}{2}-\cos\phi}$。

每条:term[相轨道]{id="physics.analytical-mechanics.phase-trajectory"}上有 12 个点，相邻两点隔同样的时间，也就是角变量相差$\frac{\pi}{6}$。内圈的振幅约$37^\circ$，几乎是椭圆，点分布得很匀。外圈的振幅是$120^\circ$，点在两头挤在一起。绿色区域的面积是外圈的$2\pi I$。

:::anim{component="phase-portrait"}
system: { phi: "p", p: "-k*sin(phi)" }
range: { phi: [-3.3, 3.3], p: [-3.6, 3.6] }
dt: 0.01
initial:
  - [0.3, 0]
  - [1.2, 0]
  - [2.0, 0]
  - [2.8, 0]
sliders:
  - name: k
    min: 0.5
    max: 3
    step: 0.1
    default: 1
    label: |
      $g/l$
:::

四个点同时从静止出发，都是来回摆。横轴是摆角$\phi$（图上写作 phi）。越靠外的圈，:term[作用量变量]{id="physics.analytical-mechanics.action-variable"}$I$越大，转一圈用的时间也越长，外圈的点慢慢落在后面。

也就是说，来回摆时，${\omega=\dv{H}{I}}$随$I$增大而减小。拖动$g/l$再从同样的地方出发，各圈的频率一起按$\sqrt{g/l}$变。

## 例题

### 例 1　盒子里的粒子

质量是$m$的粒子在长$L$的盒子里来回运动。碰到两壁时速度反向、大小不变，盒子里不受力。求:term[作用量变量]{id="physics.analytical-mechanics.action-variable"}$I(E)$和运动的角频率。

**为什么想到这么做**：动量的大小$\sqrt{2mE}$在盒子里不变，只在碰壁时变号。所以:term[相轨道]{id="physics.analytical-mechanics.phase-trajectory"}是一个矩形，面积一眼就能算出来。频率再由${\omega=\dv{E}{I}}$得到。

**推导**：相轨道是横宽$L$、竖高$2\sqrt{2mE}$的矩形，面积是$2L\sqrt{2mE}$。所以

$$
I=\frac{L}{\pi}\sqrt{2mE},\qquad E=\frac{\pi^2I^2}{2mL^2} .
$$

求一次导数，记粒子的速率为${v=\sqrt{2E/m}}$：

$$
\omega=\dv{E}{I}=\frac{\pi^2I}{mL^2}=\frac{\pi v}{L},\qquad T=\frac{2\pi}{\omega}=\frac{2L}{v} .
$$

$\frac{2L}{v}$正是来回一趟的时间。和谐振子不同，这里能量越大，频率越高，跑得快的来回得也快。

两壁是突然挡住粒子的，势能在那里不光滑。可以把它看成很陡的势能的极限，定理照用，结果也和直接算的一致。

### 例 2　弹跳的小球

质量是$m$的小球在水平地面上竖直地弹跳。每次落地都以原速率弹起，空中只受重力。用:term[作用量变量]{id="physics.analytical-mechanics.action-variable"}求弹跳的周期，以及它怎样随能量变化。

**为什么想到这么做**：小球在${0\le q\le\frac{E}{mg}}$之间来回，动量是${p=\pm\sqrt{2m(E-mgq)}}$。:term[相轨道]{id="physics.analytical-mechanics.phase-trajectory"}由一段抛物线和一段竖直线围成，面积可以直接积分。再由${T=2\pi\dv{I}{E}}$得到周期。

**推导**：上下两半面积相等，

$$
\begin{aligned}
I&=\frac{1}{2\pi}\cdot2\int_0^{E/(mg)}\sqrt{2m(E-mgq)}\,\dd q\\
&=\frac{1}{\pi}\cdot\frac{\sqrt{2m}}{mg}\cdot\frac23E^{3/2}=\frac{2\sqrt{2m}}{3\pi mg}E^{3/2} .
\end{aligned}
$$

所以

$$
T=2\pi\dv{I}{E}=\frac{2\sqrt{2m}}{mg}E^{1/2}=\frac{2v_0}{g},\qquad v_0=\sqrt{\frac{2E}{m}} .
$$

这正是以速率$v_0$竖直上抛、再落回地面的时间。能量越大，周期越长，和$\sqrt E$成正比。

现在回答开头的问题。乒乓球每碰一次桌子，都丢掉一些能量。下一次弹起的能量小了，在空中的时间就短，所以声音越来越密。

秋千荡得不太高时，近似是谐振子。它的$I$正比于$E$，$\dv{I}{E}$是常数，周期就几乎不随能量变。差别全在面积$2\pi I$怎样随能量增大。

## 常见误区

- 「:term[作用量变量]{id="physics.analytical-mechanics.action-variable"}就是:term[作用量]{id="physics.analytical-mechanics.action"}${S=\int L\,\dd t}$。」$I$是守恒量，$S$一般沿运动一直在变。$I$是:term[特征函数]{id="physics.analytical-mechanics.characteristic-function"}$W$每走一圈的增量除以$2\pi$。
- 「:term[角变量]{id="physics.analytical-mechanics.angle-variable"}就是几何上的角度。」角变量随时间均匀增加。来回摆的单摆，摆角就不是这样。
- 「能量越大，周期一定越长。」来回摆的单摆是这样，谐振子的周期却不变。盒子里的粒子（例 1）和绕着悬点转圈的单摆，能量越大，周期越短。
- 「只要运动有界，就能用作用量-角变量。」一个:term[自由度]{id="physics.analytical-mechanics.degrees-of-freedom"}时，还要:term[相轨道]{id="physics.analytical-mechanics.phase-trajectory"}闭合、不经过平衡点。$n$个自由度时，要有$n$个互相独立、两两的:term[泊松括号]{id="physics.analytical-mechanics.poisson-bracket"}（Poisson bracket）为零的守恒量，能分离变量时就有。[混沌的运动](lesson:physics.analytical-mechanics.hamiltonian-chaos)就没有这样的变量。
