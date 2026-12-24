---
id: physics.analytical-mechanics.heavy-symmetric-top
title: |
  重对称陀螺
goal: |
  会用欧拉角写出重对称陀螺的拉格朗日量，并分析它的进动和章动。
prerequisites: [physics.analytical-mechanics.euler-equations, physics.analytical-mechanics.cyclic-coordinates, physics.newtonian-mechanics.gyroscopes]
minutes: 58
summary: |
  陀螺的倾角在一维有效势里运动：进动之外还有章动。
status: reviewed
---

## 这一节要回答的问题

一个小陀螺竖直地立在桌上转，稳得几乎看不出它在动。人们说它睡着了。

过了一分多钟，谁也没有碰它，它忽然摇晃起来，越晃越厉害，最后倒下。

摩擦一直在让它变慢，可是每一秒只慢一点点。它为什么不是一点一点地歪下去，而是到了某一刻才突然「醒」过来？那一刻由什么决定？

## 讲解

### 拉格朗日量和三个守恒量

先看斜着转的陀螺（top）。转得很快时，它不倒下，对称轴（symmetry axis）绕着竖直线慢慢兜圈子，这叫[进动](lesson:physics.newtonian-mechanics.gyroscopes#def-precession)（precession）。仔细看，对称轴还会上下点头。

::anchor{id="def-heavy-symmetric-top"}
设:term[对称陀螺]{id="physics.analytical-mechanics.symmetric-top"}（symmetric top）的一点$O$固定不动，质心（center of mass）在对称轴上，离$O$的距离是$l>0$。它只受重力和作用在$O$的力，不计摩擦。这样的刚体叫作重对称陀螺（heavy symmetric top）。

读法：把尖端定在一处、又没有摩擦的理想陀螺。

为什么这样定义：$O$不动，那里的力就不做功，对$O$也没有力矩（torque）。质心在对称轴上，重力的作用就只和倾角有关。两条合起来，问题才算得动。

边界情况：${l=0}$时，重力对$O$没有力矩，它就是[自由对称陀螺](lesson:physics.analytical-mechanics.euler-equations#thm-free-symmetric-top)。尖端在桌面上滑来滑去的陀螺，不满足这个定义。

陀螺的质量是$M$。对$O$的主转动惯量（principal moments of inertia）是${I_1=I_2}$和$I_3$。取$z$轴竖直向上，$3'$轴沿对称轴，从$O$指向质心。

用:term[欧拉角]{id="physics.analytical-mechanics.euler-angles"}（Euler angles）描述取向：

- $\theta$是对称轴偏离竖直线的角。
- $\varphi$管对称轴朝哪个方位。它和对称轴的方位角（azimuth）只差一个固定的直角。
- $\psi$是陀螺绕对称轴自转的角。

[刚体的角速度与欧拉角](lesson:physics.analytical-mechanics.rigid-body-kinematics)给出了:term[角速度]{id="physics.analytical-mechanics.angular-velocity"}（angular velocity）的体分量。由它们算得

$$
(\omega'_1)^2+(\omega'_2)^2=\dot\theta^2+\dot\varphi^2\sin^2\theta,\qquad \omega'_3=\dot\psi+\dot\varphi\cos\theta .
$$

下面把$\omega'_3$简写成$\omega_3$。陀螺绕固定点转动，[动能](lesson:physics.analytical-mechanics.inertia-tensor#thm-rotational-kinetic-energy)是$\frac12I_1\bigl((\omega'_1)^2+(\omega'_2)^2\bigr)+\frac12I_3\omega_3^2$。取$O$的高度为势能的零点，势能是$Mgl\cos\theta$。所以:term[拉格朗日量]{id="physics.analytical-mechanics.lagrangian"}（Lagrangian）是

$$
L=\frac12I_1\bigl(\dot\theta^2+\dot\varphi^2\sin^2\theta\bigr)+\frac12I_3\bigl(\dot\psi+\dot\varphi\cos\theta\bigr)^2-Mgl\cos\theta .
$$

$\varphi$、$\psi$都不出现在$L$里，是:term[循环坐标]{id="physics.analytical-mechanics.cyclic-coordinate"}（cyclic coordinate）。对应的两个:term[广义动量]{id="physics.analytical-mechanics.generalized-momentum"}（generalized momentum）[守恒](lesson:physics.analytical-mechanics.cyclic-coordinates#thm-cyclic-conservation)：

$$
p_\psi=I_3(\dot\psi+\dot\varphi\cos\theta)=I_3\omega_3,\qquad p_\varphi=I_1\dot\varphi\sin^2\theta+I_3\omega_3\cos\theta .
$$

坐标是系统绕一根轴的转角时，广义动量就是绕这根轴的角动量（angular momentum）。只变$\psi$，陀螺绕对称轴转，所以$p_\psi$是角动量沿对称轴的分量。只变$\varphi$，整个陀螺绕竖直线转，所以$p_\varphi$是角动量的竖直分量$L_z$。不用拉格朗日量，也能直接从力矩看出它们守恒，见第 6 题。

$O$点的:term[约束力]{id="physics.analytical-mechanics.constraint-force"}（constraint force）不做功，重力是保守力（conservative force），所以能量也守恒：

$$
E=\frac12I_1(\dot\theta^2+\dot\varphi^2\sin^2\theta)+\frac{p_\psi^2}{2I_3}+Mgl\cos\theta .
$$

三个角，三个守恒量，问题就能化成一维的。

### 有效势

::anchor{id="thm-top-effective-potential"}
定理：重对称陀螺的倾角在$0<\theta<\pi$里时，记${E'=E-\frac{p_\psi^2}{2I_3}}$，那么${\frac12I_1\dot\theta^2+U(\theta)=E'}$，其中${U(\theta)=\frac{(p_\varphi-p_\psi\cos\theta)^2}{2I_1\sin^2\theta}+Mgl\cos\theta}$。另外两个角的变化率是${\dot\varphi=\frac{p_\varphi-p_\psi\cos\theta}{I_1\sin^2\theta}}$和${\dot\psi=\frac{p_\psi}{I_3}-\dot\varphi\cos\theta}$。

:::proof
**证明**：由$p_\varphi$的式子解出$\dot\varphi$，就是上面写的那个。代进$E$，

$$
\frac12I_1\dot\varphi^2\sin^2\theta=\frac{(p_\varphi-p_\psi\cos\theta)^2}{2I_1\sin^2\theta} .
$$

把$\frac{p_\psi^2}{2I_3}$移到左边，就得到倾角的方程。$\dot\psi$由${p_\psi=I_3(\dot\psi+\dot\varphi\cos\theta)}$解出。
:::

读法：三个角的问题，只剩下倾角一个。倾角像一个质点，在势能$U(\theta)$里做一维运动。另外两个角跟着它走。

这和[有心力与有效势](lesson:physics.newtonian-mechanics.central-forces#def-effective-potential)里径向运动的处理一样。守恒的动量把$\varphi$、$\psi$消掉，$U$就是有效势（effective potential）。倾角只能取${U(\theta)\le E'}$的值。

设${|p_\varphi|\ne|p_\psi|}$。倾角趋于$0$或$\pi$时，$U$的分子不趋于零，分母趋于零，所以它趋于正无穷。两头都是墙，倾角总在两个转折角（turning points）之间，${\theta_1\le\theta\le\theta_2}$。在转折角上${U(\theta)=E'}$，${\dot\theta=0}$。

### 匀速进动

::anchor{id="thm-steady-precession"}
定理：设$0<\theta_0<\frac\pi2$。重对称陀螺能保持倾角$\theta_0$、以不变的$\dot\varphi$进动，当且仅当$I_3^2\omega_3^2\ge4I_1Mgl\cos\theta_0$。这时的$\dot\varphi$就是二次方程$I_1\cos\theta_0\,\dot\varphi^2-I_3\omega_3\,\dot\varphi+Mgl=0$的根。

读法：转得够快，才能匀速地兜圈子。兜圈的快慢也不能随便，最多只有两种。

:::proof
**证明**：$\theta$的:term[拉格朗日方程]{id="physics.analytical-mechanics.lagrange-equations"}（Lagrange's equations）是

$$
I_1\ddot\theta=I_1\dot\varphi^2\sin\theta\cos\theta-I_3\omega_3\dot\varphi\sin\theta+Mgl\sin\theta .
$$

中间一项来自$\frac12I_3(\dot\psi+\dot\varphi\cos\theta)^2$，对$\theta$求偏导时，里面的$\cos\theta$也要求导。

倾角不变时，左边是零。约去${\sin\theta_0\ne0}$，就得到那个二次方程。

反过来，设$\dot\varphi$满足它。取${\theta=\theta_0}$，$\dot\varphi$、$\dot\psi$都是常数。这时$p_\varphi$、$p_\psi$不变，$\theta$的方程也成立，所以三个方程都满足。

二次方程有实根，当且仅当判别式（discriminant）${I_3^2\omega_3^2-4I_1Mgl\cos\theta_0\ge0}$。
:::

::anchor{id="def-fast-top"}
$I_3^2\omega_3^2$远大于$4I_1Mgl$的重对称陀螺，叫作快陀螺（fast top）。

读法：自转的作用远远压过重力。平常玩的陀螺，刚甩出去时就接近这样。

用${\sqrt{1-x}\approx1-\frac x2}$（${|x|\ll1}$），快陀螺的两个根近似是

$$
\dot\varphi\approx\frac{Mgl}{I_3\omega_3}\qquad\text{和}\qquad\dot\varphi\approx\frac{I_3\omega_3}{I_1\cos\theta_0} .
$$

- 慢的那个，正是[陀螺与进动](lesson:physics.newtonian-mechanics.gyroscopes#thm-precession)里由陀螺仪近似得到的结果。
- 快的那个和重力几乎无关。这时$\vb{L}$几乎竖直，它就是自由:term[对称陀螺]{id="physics.analytical-mechanics.symmetric-top"}绕$\vb{L}$转动的:term[角速度]{id="physics.analytical-mechanics.angular-velocity"}$\frac{|\vb{L}|}{I_1}$。

平常看到的是慢的那种。要让陀螺照快的那种转，起初就得给对称轴一个很大的侧向速度。

边界情况有两种：

- 转得不够快，判别式是负的。这样的倾角上根本不能匀速进动，陀螺要么倒下，要么大幅度地上下晃。
- 对称轴低于水平，${\theta_0>\frac\pi2}$，陀螺像吊着一样。这时判别式总是正的，不自转也能匀速兜圈子，就像[圆锥摆](lesson:physics.analytical-mechanics.cyclic-coordinates)那样。

### 章动

::anchor{id="def-nutation"}
一般的运动里，$\theta$在两个转折角$\theta_1$、$\theta_2$之间周期性地来回变化，对称轴一边进动、一边上下点头，这种运动叫作:term[章动]{id="physics.analytical-mechanics.nutation"}（nutation）。

读法：进动是兜圈子，章动是点头。

为什么这样定义：进动只说对称轴绕竖直线转。倾角是另一个:term[自由度]{id="physics.analytical-mechanics.degrees-of-freedom"}（degrees of freedom），它的振动也要有个名字。两者合起来，才是对称轴的完整运动。

天文学里也用这个词。地球的自转轴约$2.6$万年兜一圈，同时还有小幅的点头。它从哪里来，见第 7 题。

边界情况：${\theta_1=\theta_2}$就是匀速进动，没有章动。用手扶着斜放、再放开的陀螺，一般都会章动。

进动往哪边走，由${\dot\varphi=\frac{p_\varphi-p_\psi\cos\theta}{I_1\sin^2\theta}}$的分子定。对称轴画出的轨迹有三种样子：

- 分子在$\theta_1$到$\theta_2$之间一直不变号。对称轴总向同一个方向进动，轨迹是波浪。
- 分子在中间变号。对称轴时进时退，轨迹打圈。
- 分子恰好在一个转折角上是零。这一刻$\dot\theta$和$\dot\varphi$都是零，对称轴停了一下，轨迹出现尖点（cusp）。

快陀螺从静止放开时，自转越快，章动越小，也越快。肉眼看去，它就像在匀速进动。幅度和频率各是多少，见第 5 题。

### 竖直的陀螺

现在让对称轴竖直，质心在上方。这时$L_z$就是角动量沿对称轴的分量，所以${p_\varphi=p_\psi}$。

说这样的转动稳定，意思是：不管要求倾角小于多小的$\varepsilon$，都做得到。只要起初对称轴离竖直线足够近、晃动足够慢，倾角以后就一直小于$\varepsilon$。

::anchor{id="thm-sleeping-top"}
定理（睡陀螺，sleeping top）：重对称陀螺的对称轴竖直、质心在上方，$p_\varphi=p_\psi=I_3\omega_3$。若$I_3^2\omega_3^2>4I_1Mgl$，$\theta=0$是$U(\theta)$的严格极小点，竖直的转动稳定。若$I_3^2\omega_3^2<4I_1Mgl$，$\theta=0$是$U$的严格极大点，竖直的转动不稳定。

读法：转得够快，竖直的位置是碗底。转得慢了，碗底翻成了山顶。

:::proof
**证明**：${p_\varphi=p_\psi}$时，

$$
\frac{p_\varphi-p_\psi\cos\theta}{\sin\theta}=p_\psi\frac{1-\cos\theta}{\sin\theta}=p_\psi\tan\frac\theta2 .
$$

所以

$$
U(\theta)=\frac{p_\psi^2}{2I_1}\tan^2\frac\theta2+Mgl\cos\theta ,
$$

它在${\theta=0}$处也有定义。由泰勒公式（Taylor's formula），${\tan^2\frac\theta2=\frac{\theta^2}{4}+O(\theta^4)}$，${\cos\theta=1-\frac{\theta^2}{2}+O(\theta^4)}$。于是

$$
U(\theta)=Mgl+\frac12\Bigl(\frac{p_\psi^2}{4I_1}-Mgl\Bigr)\theta^2+O(\theta^4) .
$$

二次项的系数为正，${\theta=0}$就是严格极小点。为负，就是严格极大点。

先看极小的情形。取$\varepsilon$足够小，使${U(\varepsilon)>U(0)=Mgl}$。起初的偏离很小时，$p_\varphi$、$p_\psi$只改变一点点，不一定还相等。$\varepsilon$处的$U$随它们连续变化，所以仍然比$Mgl$大一截。

$E'$是横向转动的动能加上$Mgl\cos\theta$，最多比$Mgl$大一点点。所以${E'<U(\varepsilon)}$，$\theta$到不了$\varepsilon$，转动稳定。

再看极大的情形。取一个角度$\delta$，使$U$从竖直的位置到这里一直下降。对称轴在竖直位置时，轻轻推它一下，给它一个很小的$\dot\theta$。这时仍有${p_\varphi=p_\psi}$，而${E'>U(0)}$。

往外走时，${\frac12I_1\dot\theta^2=E'-U(\theta)}$越来越大，所以倾角一定会走到$\delta$。不管开始推得多轻都是这样，所以不稳定。
:::

边界情况：${I_3^2\omega_3^2=4I_1Mgl}$时，二次项没有了，要看四次项。它是$\frac18Mgl\,\theta^4$，仍然是正的，所以${\theta=0}$还是极小点，竖直的转动仍然稳定。

因此，要竖直立住，转速至少是${\omega_3=\frac{2\sqrt{I_1Mgl}}{I_3}}$。真实的陀螺受摩擦，转速慢慢降低。一旦低于这个值，它就开始摇晃，最后倒下。

## 几何图像

![重对称陀螺对称轴方向的三种轨迹，横轴是进动角 φ，纵轴是倾角，向下增大。每幅里的两条虚线是转折角 θ₁、θ₂，θ₁ 在上。（a）轨迹是平滑的波浪，一直向右。（b）轨迹在上面的虚线附近往回绕，打成一个个圈。（c）轨迹每次碰到上面的虚线，都有一个朝上的尖点](nutation-loci.svg)

横轴是进动角$\varphi$，纵轴是倾角$\theta$，越往下$\theta$越大，对称轴越低。曲线是对称轴的方向随时间画出的轨迹，由数值积分得到。

$\theta$总在两条虚线$\theta_1$、$\theta_2$之间来回，这就是:term[章动]{id="physics.analytical-mechanics.nutation"}。每幅图的纵向，按各自的$\theta_1$、$\theta_2$拉伸过。

三幅都取${I_1=1}$、${Mgl=1}$、${I_3\omega_3=3}$。起初都有${\theta=0.6}$、${\dot\theta=0}$，不同的只有起初的$\dot\varphi$。哪一种起初的$\dot\varphi$画出哪一幅，见第 8 题。

:::anim{component="function-plot"}
range: { x: [0, 3.1416], y: [-1.5, 2.5] }
functions:
  - expr: "s^2*(cos(a) - cos(x))^2/(2*sin(x)^2) + cos(x)"
    label: |
      $U(\theta)$
  - expr: "cos(a)"
    label: |
      $E'$
points:
  - { x: "a", y: "cos(a)" }
  - { x: "acos((s^2 - sqrt(s^4 - 8*(s^2*cos(a) - 2)))/4)", y: "cos(a)" }
sliders:
  - name: s
    min: 0
    max: 6
    step: 0.1
    default: 3
    label: |
      自转$I_3\omega_3=s$
  - name: a
    min: 0.2
    max: 1.4
    step: 0.05
    default: 0.6
    label: |
      放手时的倾角$\theta_0=a$
:::

第二张图画的是有效势，单位取${I_1=1}$、${Mgl=1}$，横轴是$\theta$（图上写作 x）。陀螺在倾角$\theta_0$处从静止放开，只在自转。这时${p_\varphi=p_\psi\cos\theta_0}$，${E'=Mgl\cos\theta_0}$。

曲线是$U(\theta)$，水平线是$E'$。$\theta$只能在曲线不高于水平线的范围里，也就是两个点之间。左边的点是放手的位置，右边的点是对称轴掉到的最低处。

- $s$越大，两点越靠近，章动越小。
- ${s=0}$时，陀螺根本不转，右边的点到了${\theta=\pi}$。它像摆一样，一直倒到正下方。

## 例题

### 例 1　玩具陀螺的两种匀速进动

一个玩具陀螺，质量${M=0.5\,\mathrm{kg}}$，质心离尖端${l=4\,\mathrm{cm}}$。对尖端的主转动惯量是${I_1=1.0\times10^{-3}\,\mathrm{kg\cdot m^2}}$和${I_3=2.0\times10^{-4}\,\mathrm{kg\cdot m^2}}$。它以${\omega_3=300\,\mathrm{rad/s}}$自转，对称轴倾斜${\theta_0=30^\circ}$。重力加速度取$9.8\,\mathrm{m/s^2}$。

求两种匀速进动的:term[角速度]{id="physics.analytical-mechanics.angular-velocity"}，并和$\frac{Mgl}{I_3\omega_3}$比较。

**为什么想到这么做**：匀速进动的$\dot\varphi$由讲解里的二次方程决定，直接解它。再看慢的那个根，和陀螺仪近似差多少。

**推导**：先算两个常用的量，${Mgl=0.196\,\mathrm{N\cdot m}}$，${I_3\omega_3=0.06\,\mathrm{kg\cdot m^2/s}}$。以下都用国际单位，不再写出。

$$
4I_1Mgl\cos\theta_0\approx6.79\times10^{-4},\qquad I_3^2\omega_3^2-4I_1Mgl\cos\theta_0\approx2.92\times10^{-3} .
$$

判别式开方，约$0.0540$。又有${2I_1\cos\theta_0\approx1.732\times10^{-3}}$，所以

$$
\dot\varphi\approx\frac{0.06\mp0.0540}{1.732\times10^{-3}} .
$$

两个根约是$3.44\,\mathrm{rad/s}$和$65.8\,\mathrm{rad/s}$。陀螺仪近似给出${\frac{Mgl}{I_3\omega_3}\approx3.27\,\mathrm{rad/s}}$，比慢的那个小约$5\%$。转得越快，差得越少。

慢的那种，对称轴不到两秒兜一圈，平常看到的就是它。快的那种，一秒兜十圈多。

最后看它要转多快才能匀速进动。判别式不能为负，

$$
\omega_3\ge\frac{2\sqrt{I_1Mgl\cos\theta_0}}{I_3}\approx130\,\mathrm{rad/s} .
$$

### 例 2　睡着的陀螺什么时候醒

例 1 的陀螺竖直地转，转速至少要多大？设摩擦使它每秒损失$1\%$的转速，即${\omega_3=300e^{-0.01t}\,\mathrm{rad/s}}$，大约多久以后它开始摇晃？刚醒的时候，它会歪到多大的角度？

**为什么想到这么做**：竖直时${\theta=0}$，看有效势在${\theta=0}$处是极小还是极大，就是讲解里睡陀螺的条件。歪到哪里为止，看$U$从山顶降下去以后，在哪里又升回原来的高度。

**推导**：转速至少是

$$
\frac{2\sqrt{I_1Mgl}}{I_3}=\frac{2\sqrt{1.0\times10^{-3}\times0.196}}{2.0\times10^{-4}}\,\mathrm{rad/s}=140\,\mathrm{rad/s} .
$$

转速降到$140\,\mathrm{rad/s}$，要${t=100\ln\frac{300}{140}\,\mathrm s\approx76\,\mathrm s}$。此后竖直的转动不再稳定，一点扰动就会让它歪出去。

再看歪到哪里。转速降得很慢，歪出去的这一小会儿，把$\omega_3$当作不变。扰动很小，${E'\approx U(0)}$，所以到${U(\theta)=U(0)}$的地方就折回：

$$
\frac{p_\psi^2}{2I_1}\tan^2\frac\theta2=Mgl(1-\cos\theta)=2Mgl\sin^2\frac\theta2 .
$$

约去$\sin^2\frac\theta2$，得${\cos^2\frac\theta2=\frac{I_3^2\omega_3^2}{4I_1Mgl}}$，也就是${\cos\frac\theta2=\frac{\omega_3}{140\,\mathrm{rad/s}}}$。

转速只比这个值低$1\%$，就有${\cos\frac\theta2=0.99}$，${\theta\approx16^\circ}$。低$5\%$时，它能歪到约$36^\circ$。

这就回答了开头的问题。前 76 秒里，竖直的位置一直是碗底，陀螺每秒慢一点，看上去却什么也没有发生。碗底一翻成山顶，转速再低一点点，就能歪出去一大截。醒来的那一刻，由重力矩、转动惯量和转速一起决定。

真实的陀螺，尖端会滑动，摩擦也不只让它变慢，所以这两个数只是估计。

## 常见误区

- 「陀螺不倒，是因为转动把重力抵消了。」重力的力矩一直在改变$\vb{L}$的水平部分，造成进动。能量也守恒。从静止放开的陀螺，对称轴先往下掉一点，:term[章动]{id="physics.analytical-mechanics.nutation"}时的平均倾角比放手时大。
- 「进动的:term[角速度]{id="physics.analytical-mechanics.angular-velocity"}就是$\frac{Mgl}{I_3\omega_3}$。」这是快陀螺慢进动的近似。对称轴高于水平时，严格的匀速进动一般有两个解，转得不够快时一个也没有。
- 「斜着放开转动的陀螺，马上就会匀速进动。」从静止放开时${\dot\varphi=0}$，陀螺先往下掉，再回来。要匀速进动，放手时必须同时给它恰好的$\dot\varphi$。
- 「$\omega_3$就是$\dot\psi$。」${\omega_3=\dot\psi+\dot\varphi\cos\theta}$，守恒的是它，不是$\dot\psi$。进动也贡献了一部分绕对称轴的转动。
