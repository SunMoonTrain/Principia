---
id: physics.analytical-mechanics.hamiltons-equations
title: |
  哈密顿正则方程
goal: |
  会用勒让德变换由拉格朗日量得到哈密顿量，并写出正则方程。
prerequisites: [physics.analytical-mechanics.energy-function, math.vector-calculus.legendre-transform]
minutes: 49
summary: |
  把能量函数改用$q$、$p$表示就是$H$，它给出$2n$个一阶的正则方程。
status: reviewed
---

## 这一节要回答的问题

一颗彗星朝太阳落过来，越落越快，却没有撞上去。它绕过太阳，又飞走了。

[广义动量与循环坐标](lesson:physics.analytical-mechanics.cyclic-coordinates)讲过，挡住它的是守恒的角动量$p_\varphi$。用$p_\varphi$把$\dot\varphi$换掉，彗星靠近太阳时就像遇到一堵墙。

那里也提醒过一个陷阱。要是先把$\dot\varphi$代进:term[拉格朗日量]{id="physics.analytical-mechanics.lagrangian"}（Lagrangian），再写运动方程，墙就变成了往里吸的坑。照这样算，彗星会一头栽进太阳。

有没有另一个函数，说的是同样的力学，守恒量却可以直接代进去？

## 讲解

### 从速度换成动量

:term[拉格朗日方程]{id="physics.analytical-mechanics.lagrange-equations"}（Lagrange's equations）用坐标和速度描述系统。现在换一种描述，用坐标和动量。

先看最简单的情形。质点沿一条直线运动，${L=\frac12m\dot q^2-V(q)}$。它的:term[广义动量]{id="physics.analytical-mechanics.generalized-momentum"}（generalized momentum）是${p=m\dot q}$，:term[能量函数]{id="physics.analytical-mechanics.energy-function"}（energy function）是

$$
h=p\dot q-L=\frac12m\dot q^2+V(q) .
$$

把${\dot q=\frac{p}{m}}$代进去，得到一个以$q$、$p$为自变量的函数

$$
H(q,p)=\frac{p^2}{2m}+V(q).
$$

它的两个偏导数，恰好说出质点怎样运动：

- ${\frac{\partial H}{\partial p}=\frac{p}{m}}$，这就是$\dot q$。
- ${\frac{\partial H}{\partial q}=V'(q)}$。拉格朗日方程说${\dot p=\frac{\partial L}{\partial q}=-V'(q)}$，所以${\dot p=-\frac{\partial H}{\partial q}}$。

一个二阶方程${m\ddot q=-V'(q)}$，变成了两个一阶方程。动量说位置往哪边变，势能的坡度说动量往哪边变。

一般地，$L(q,\dot q,t)$给出$n$个广义动量${p_j=\frac{\partial L}{\partial\dot q_j}}$。要把它们倒过来，用坐标、动量和时间表示每个:term[广义速度]{id="physics.analytical-mechanics.generalized-velocity"}（generalized velocity）$\dot q_j$。

这做得到吗？设${L=T-V}$，势能不含速度。[能量函数与能量守恒](lesson:physics.analytical-mechanics.energy-function)把动能按速度的次数分成${T=T_2+T_1+T_0}$，其中${T_2=\frac12\sum_{j,k}a_{jk}\dot q_j\dot q_k}$。所以

$$
p_j=\sum_ka_{jk}\dot q_k+b_j .
$$

系数$a_{jk}$和$b_j$里没有速度。这是$n$个一次方程，未知数是$n$个广义速度。

解至多有一组。设两组速度给出同一组动量，它们的差是$d$。两组方程相减，$b_j$消掉，得到${\sum_ka_{jk}d_k=0}$。每个方程乘上$d_j$再相加，左边正好是$2T_2(d)$。

$T_2$也可以写成${\frac12\sum_im_i\bigl|\sum_k\frac{\partial\vb{r}_i}{\partial q_k}\dot q_k\bigr|^2}$，它不会是负的。各个广义速度不全为零时，一般总有质点跟着动，这时${T_2>0}$。所以$d$只能是零。

一次方程和未知数一样多，解又至多有一组时，对任何$p$都[恰好有一组解](lesson:math.linear-algebra.linear-systems#thm-square)。所以实际做的时候，解一组一次方程就行（例 2）。

例外是坐标不好的点。例如平面极坐标的原点，$\varphi$怎样变，质点都不动。${p_\varphi=mr^2\dot\varphi}$在那里总是零，解不出$\dot\varphi$。以下都避开这样的点。

::anchor{id="def-hamiltonian"}
设由$p_j=\frac{\partial L}{\partial\dot q_j}$能唯一地解出全部广义速度，写成$q$、$p$、$t$的函数。把它们代进能量函数，得到的$H(q,p,t)=\sum_jp_j\dot q_j-L$叫作系统的:term[哈密顿量]{id="physics.analytical-mechanics.hamiltonian"}（Hamiltonian），式中的$\dot q_j$都已用$q$、$p$、$t$表示。

读法：$H$就是能量函数，只是不许再提速度，一切都用坐标和动量来写。

从$L(q,\dot q,t)$到$H(q,p,t)$的这一步，是对广义速度做[勒让德变换](lesson:math.vector-calculus.legendre-transform)（Legendre transform）。$q$和$t$只是旁观的参数。换掉的是$\dot q$，换上来的是$L$对它的导数$p$。

为什么这样定义，有两个理由：

- 勒让德变换换掉自变量，却不丢信息。由$H$还能把$L$变回来。
- 换成$p$以后，运动方程里$q$和$p$的地位几乎对称，只差一个负号。

$H$和$h$的值处处相同，只是自变量不同。所以$h$的两条结论，$H$都照样有：

- $L$不显含时间时，$H$守恒。
- 各质点的位置不显含时间、势能不含速度时，$H$等于机械能。

反例：${L=a(q)\dot q-V(q)}$对$\dot q$是一次的。这时${p=a(q)}$，里面根本没有$\dot q$。给定$p$解不出速度，就没有哈密顿量。这样的$L$没有速度的二次项，不会是前面那种${T-V}$。

边界情况：$H$和$h$的值相同，偏导数却可以不同，因为求偏导数时保持不变的量不同。以平面上的质点为例，用极坐标：

$$
h=\frac12m(\dot r^2+r^2\dot\varphi^2)+V(r),\qquad H=\frac{p_r^2}{2m}+\frac{p_\varphi^2}{2mr^2}+V(r).
$$

- 对$h$求导时，$\dot\varphi$不变，${\frac{\partial h}{\partial r}=mr\dot\varphi^2+V'(r)}$。
- 对$H$求导时，$p_\varphi$不变，${\frac{\partial H}{\partial r}=-mr\dot\varphi^2+V'(r)}$。

离心的那一项，符号正好相反。这个差别，就是开头那个陷阱的来历。

### 正则方程

::anchor{id="def-hamiltons-equations"}
定理：设由$p_j=\frac{\partial L}{\partial\dot q_j}$能唯一地解出全部:term[广义速度]{id="physics.analytical-mechanics.generalized-velocity"}，解出的式子有连续的偏导数。设$q(t)$满足:term[拉格朗日方程]{id="physics.analytical-mechanics.lagrange-equations"}，$p(t)$是沿着运动的:term[广义动量]{id="physics.analytical-mechanics.generalized-momentum"}。那么它们满足:term[哈密顿正则方程]{id="physics.analytical-mechanics.hamiltons-equations"}（Hamilton's canonical equations），简称正则方程：$\dot q_j=\frac{\partial H}{\partial p_j}$，$\dot p_j=-\frac{\partial H}{\partial q_j}$，$j=1,\dots,n$。反过来，满足正则方程的$q(t)$也满足拉格朗日方程，$p(t)$就是它的广义动量。

读法：只要一个函数$H$。它对动量求导，得到坐标怎样变。它对坐标求导再反号，得到动量怎样变。

:::proof
**证明**：第一步，先求$H$的偏导数。这几个等式对任何$(q,p,t)$都成立，和运动无关。

把解出来的广义速度记作$v_k(q,p,t)$，于是${H=\sum_kp_kv_k-L(q,v,t)}$。由[链式法则](lesson:math.vector-calculus.multivariable-chain-rule)（chain rule），

$$
\frac{\partial H}{\partial p_j}=v_j+\sum_k\Bigl(p_k-\frac{\partial L}{\partial\dot q_k}\Bigr)\frac{\partial v_k}{\partial p_j}=v_j .
$$

括号里是零，因为$v$正是让${\frac{\partial L}{\partial\dot q_k}=p_k}$的速度。对$q_j$、对$t$求导时，同样的括号也是零，剩下

$$
\frac{\partial H}{\partial q_j}=-\frac{\partial L}{\partial q_j},\qquad \frac{\partial H}{\partial t}=-\frac{\partial L}{\partial t}.
$$

右边是保持$\dot q$不变的偏导数，在${\dot q=v}$处取值。

第二步，看运动。设$q(t)$满足拉格朗日方程，$p(t)$是它的广义动量，那么${\dot q_j=v_j}$。由第一个等式，${\dot q_j=\frac{\partial H}{\partial p_j}}$。拉格朗日方程说${\dot p_j=\frac{\partial L}{\partial q_j}}$，由第二个等式，它等于$-\frac{\partial H}{\partial q_j}$。

反过来，设$q(t)$、$p(t)$满足正则方程。第一组方程说${\dot q_j=v_j}$，也就是${p_j=\frac{\partial L}{\partial\dot q_j}}$，$p$是广义动量。第二组方程再由第二个等式，变回拉格朗日方程。
:::

::anchor{id="thm-hamiltonian-conservation"}
定理：沿着满足正则方程的运动，$\dv{H}{t}=\frac{\partial H}{\partial t}=-\frac{\partial L}{\partial t}$。所以$H$不显含时间时，$H$守恒。

:::proof
**证明**：由链式法则，

$$
\dv{H}{t}=\sum_j\Bigl(\frac{\partial H}{\partial q_j}\dot q_j+\frac{\partial H}{\partial p_j}\dot p_j\Bigr)+\frac{\partial H}{\partial t}.
$$

把正则方程代进去，括号里是${\frac{\partial H}{\partial q_j}\frac{\partial H}{\partial p_j}-\frac{\partial H}{\partial p_j}\frac{\partial H}{\partial q_j}=0}$，只剩下最后一项。它等于$-\frac{\partial L}{\partial t}$，前面已经证过。
:::

读法：坐标的变化和动量的变化对$H$的影响，总是正好抵消。能让$H$变的，只有式子里明写的时间。这和:term[能量函数]{id="physics.analytical-mechanics.energy-function"}的${\dv{h}{t}=-\frac{\partial L}{\partial t}}$是一回事。

### 用哈密顿量写方程

求:term[哈密顿量]{id="physics.analytical-mechanics.hamiltonian"}的步骤是：

1. 写出$L$。
2. 求出${p_j=\frac{\partial L}{\partial\dot q_j}}$，由此解出各个$\dot q_j$。
3. 代进$\sum_jp_j\dot q_j-L$，一个$\dot q_j$也不留。

各质点的位置不显含时间、势能不含速度时，$H$就是机械能$T+V$。这时第 3 步可以省事，只要把动能改用动量写，例如把$\frac12m\dot q^2$写成$\frac{p^2}{2m}$。

:term[循环坐标]{id="physics.analytical-mechanics.cyclic-coordinate"}（cyclic coordinate）在$H$里同样不出现。理由是${\frac{\partial H}{\partial q_k}=-\frac{\partial L}{\partial q_k}}$，右边是零，左边就是零。这时:term[正则方程]{id="physics.analytical-mechanics.hamiltons-equations"}给出${\dot p_k=0}$，$p_k$是常数。

这个常数可以直接代进$H$。别的变量的方程，只要$H$对别的$q$、$p$的偏导数。求这些偏导数时，$p_k$本来就保持不变，先代后代都一样。

代进$L$一般却不行。$L$的偏导数是保持$\dot q_k$不变的。$\dot q_k$用守恒量换掉以后，里面常常混进别的坐标，再求导就多算了一份。

## 几何图像

![勒让德变换。横轴是广义速度，纵轴是 L，抛物线是 L 的曲线。蓝色直线是斜率为 p 的切线，切点在抛物线的右半边，那里 L 的斜率是 p。切线和纵轴交在原点下方，截距标着 −H，左边绿色的线段标出长度 H](legendre-tangent.svg)

固定$q$和$t$，看$L$怎样随:term[广义速度]{id="physics.analytical-mechanics.generalized-velocity"}变化。图里的曲线是${L=\frac12m\dot q^2-V}$，取${m=1}$、${V=1}$。

给定斜率$p$，只有一条切线，只有一个切点。切点的横坐标，就是满足${\frac{\partial L}{\partial\dot q}=p}$的速度。切线在纵轴上的截距是${L-p\dot q=-H}$。

:::anim{component="function-plot"}
range: { x: [-3, 3.5], y: [-4.5, 3] }
functions:
  - expr: "x^2/2 - 1"
    label: |
      $L=\frac12\dot q^2-1$
  - expr: "p*x - (p^2/2 + 1)"
    label: |
      斜率为$p$的切线
points:
  - { x: "p", y: "p^2/2 - 1" }
  - { x: "0", y: "-(p^2/2 + 1)" }
sliders:
  - name: p
    min: -2.5
    max: 2.5
    step: 0.05
    default: 1.5
    label: |
      广义动量$p$
:::

横轴是广义速度$\dot q$（图上写作 x）。拖动$p$，切点跟着移到${\dot q=p}$处。纵轴上的截距${-H=-\bigl(\frac{p^2}{2}+1\bigr)}$随之上下移动，$H$正是动能加势能。

曲线向上弯，每个斜率只对应一个切点，所以从$p$能唯一地找回$\dot q$。要是$L$对$\dot q$是一次式，曲线就成了直线，处处是同一个斜率，勒让德变换便做不了。

## 例题

### 例 1　挡住彗星的墙

质量$m$的质点在平面上受有心力（central force），势能是$V(r)$。开头的彗星受太阳的引力，${V=-\frac{GMm}{r}}$，$M$是太阳的质量。太阳重得多，当作不动。

用极坐标写出:term[哈密顿量]{id="physics.analytical-mechanics.hamiltonian"}和:term[正则方程]{id="physics.analytical-mechanics.hamiltons-equations"}，并由它们得到$r$满足的一维问题。

**为什么想到这么做**：质点的位置$(r\cos\varphi,\ r\sin\varphi)$不显含时间，势能只依赖位置，所以${H=T+V}$，只要把动能改用动量写。$\varphi$是:term[循环坐标]{id="physics.analytical-mechanics.cyclic-coordinate"}，$p_\varphi$守恒，可以直接代进$H$。

**推导**：${L=\frac12m(\dot r^2+r^2\dot\varphi^2)-V(r)}$，两个动量是${p_r=m\dot r}$和${p_\varphi=mr^2\dot\varphi}$。反解得${\dot r=\frac{p_r}{m}}$，${\dot\varphi=\frac{p_\varphi}{mr^2}}$，所以

$$
H=\frac{p_r^2}{2m}+\frac{p_\varphi^2}{2mr^2}+V(r).
$$

正则方程是

$$
\dot r=\frac{p_r}{m},\qquad \dot\varphi=\frac{p_\varphi}{mr^2},\qquad \dot p_r=\frac{p_\varphi^2}{mr^3}-V'(r),\qquad \dot p_\varphi=0 .
$$

$p_\varphi$是常数。$r$和$p_r$的两个方程，正是下面这个一维运动的正则方程：

$$
H_r=\frac{p_r^2}{2m}+V(r)+\frac{p_\varphi^2}{2mr^2} .
$$

后两项之和，就是[有效势](lesson:physics.newtonian-mechanics.central-forces#def-effective-potential)（effective potential）。

现在看开头的彗星。$\dot p_r$里的$+\frac{p_\varphi^2}{mr^3}$是正的，方向向外，符号没有弄反。

设${p_\varphi\ne0}$。越靠近太阳，$\frac{1}{r^2}$的墙就越压过$\frac1r$的引力势能。所以彗星到不了力心，落到某个距离就折回。

真的太阳有大小。折回的距离比太阳的半径还小时，彗星照样会撞上去，角动量很小的就会这样。

开头要找的函数就是$H$。守恒的角动量代进去，得到的是墙，不是坑。

### 例 2　光滑地面上的斜面和滑块

回到[拉格朗日方程](lesson:physics.analytical-mechanics.lagrange-equations)例 1 的系统。质量$M$、倾角$\alpha$的斜面放在光滑地面上，质量$m$的滑块从光滑斜面上滑下。:term[广义坐标]{id="physics.analytical-mechanics.generalized-coordinates"}（generalized coordinates）是斜面的位置$X$，和滑块沿斜面下滑的距离$s$。

求:term[哈密顿量]{id="physics.analytical-mechanics.hamiltonian"}，再用:term[正则方程]{id="physics.analytical-mechanics.hamiltons-equations"}求滑块沿斜面的加速度。

**为什么想到这么做**：这里两个:term[广义动量]{id="physics.analytical-mechanics.generalized-momentum"}都混着两个速度，要解一组一次方程，才能把速度换成动量。换好以后就简单了。$X$是:term[循环坐标]{id="physics.analytical-mechanics.cyclic-coordinate"}，$p_X$守恒。$s$只在势能里出现，而且是一次的，所以$\dot p_s$是常数。

**推导**：那里已经求得

$$
L=\frac12(M+m)\dot X^2+m\cos\alpha\,\dot X\dot s+\frac12m\dot s^2+mgs\sin\alpha .
$$

两个动量是

$$
p_X=(M+m)\dot X+m\cos\alpha\,\dot s,\qquad p_s=m\cos\alpha\,\dot X+m\dot s .
$$

由第二式，${\dot s=\frac{p_s}{m}-\cos\alpha\,\dot X}$。代进第一式解出$\dot X$，记${D=M+m\sin^2\alpha}$：

$$
\dot X=\frac{p_X-\cos\alpha\,p_s}{D},\qquad \dot s=\frac{(M+m)\,p_s-m\cos\alpha\,p_X}{mD}.
$$

位置不显含时间，势能只依赖位置，所以${H=T+V}$。这时动能只有二次的一部分，${T=T_2}$。

[能量函数与能量守恒](lesson:physics.analytical-mechanics.energy-function)里算过，${\sum_j\dot q_j\frac{\partial T_2}{\partial\dot q_j}=2T_2}$。这里${p_j=\frac{\partial T}{\partial\dot q_j}}$，所以${T=\frac12(p_X\dot X+p_s\dot s)}$。代进去，

$$
H=\frac{m\,p_X^2-2m\cos\alpha\,p_Xp_s+(M+m)\,p_s^2}{2mD}-mgs\sin\alpha .
$$

$H$不含$X$，所以${\dot p_X=0}$。$H$只在势能里含$s$，所以${\dot p_s=-\frac{\partial H}{\partial s}=mg\sin\alpha}$。两个动量的变化都知道了，对上面$\dot s$的式子求导：

$$
\ddot s=\frac{(M+m)\,\dot p_s}{mD}=\frac{(M+m)\,g\sin\alpha}{M+m\sin^2\alpha}.
$$

这和那里算的一样。

两个动量变得都很简单：一个不变，一个匀速增加。复杂的地方，全搬进了由动量求速度的那一步。

## 常见误区

- 「:term[哈密顿量]{id="physics.analytical-mechanics.hamiltonian"}就是把:term[能量函数]{id="physics.analytical-mechanics.energy-function"}里的$\dot q$换成$\frac{p}{m}$。」只有${p=m\dot q}$时才这么简单。一般要从${p_j=\frac{\partial L}{\partial\dot q_j}}$解出速度。例 2 的两个动量，都混着两个速度。
- 「$H$和$h$的值一样，所以${\frac{\partial H}{\partial q}=\frac{\partial h}{\partial q}}$。」求导时保持不变的量不同，一个是动量，一个是速度。极坐标里，两者的离心项符号相反。
- 「$H$总是动能加势能。」条件和能量函数一样，要各质点的位置不显含时间、势能不含速度。珠子套在匀速转动的直铁丝上时，${H=\frac{p^2}{2m}-\frac12ms^2\omega^2}$守恒，却不是机械能。
- 「:term[正则方程]{id="physics.analytical-mechanics.hamiltons-equations"}有$2n$个，比:term[拉格朗日方程]{id="physics.analytical-mechanics.lagrange-equations"}多，包含的信息也更多。」$n$个二阶方程和$2n$个一阶方程等价。前$n$个只是把$p$的定义倒过来写。
