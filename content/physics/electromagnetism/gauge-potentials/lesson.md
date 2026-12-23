---
id: physics.electromagnetism.gauge-potentials
title: |
  电磁势与规范变换
goal: |
  会用标势和矢势表示随时间变化的电磁场，并在库仑规范和洛伦茨规范下写出势满足的方程。
prerequisites: [physics.electromagnetism.maxwell-equations, physics.electromagnetism.vector-potential]
minutes: 40
summary: |
  随时间变化的场也能由标势和矢势给出；选规范可以简化势的方程。
status: reviewed
---

## 这一节要回答的问题

两块带电的平行板静静地摆着，中间是匀强的:term[静电场]{id="physics.electromagnetism.electric-field"}（electrostatic field）。甲说：一块板的:term[电势]{id="physics.electromagnetism.electric-potential"}（electric potential）比另一块高 100 伏，别的什么也没有。乙说：两块板的势一样高，处处都是零。可是板间有一个:term[磁矢势]{id="physics.electromagnetism.vector-potential"}（magnetic vector potential），每过一秒就增大一截，永远不停。

板子明明什么也没变，乙的说法听上去很荒唐。可是照他的势算出来的电场，和甲的处处相同。这是怎么回事？场真的随时间变的时候，势又该怎样写？

## 讲解

### 标势和矢势

先回顾两件事。:term[静电场]{id="physics.electromagnetism.electric-field"}是:term[电势]{id="physics.electromagnetism.electric-potential"}的负梯度，${\vb E=-\nabla\varphi}$。:term[恒定电流]{id="physics.electromagnetism.steady-current"}（steady current）的:term[磁场]{id="physics.electromagnetism.magnetic-field"}（magnetic field）是:term[磁矢势]{id="physics.electromagnetism.vector-potential"}的旋度，${\vb B=\curl\vb A}$。

场随时间变化时，第二条照样能用。由${\divg\vb B=0}$，全空间里的磁场总可以写成某个矢量场的旋度，${\vb B=\curl\vb A}$（见[标量势与矢量势](lesson:math.vector-calculus.potentials)）。只是$\vb A$现在也随时间变。

第一条却不行了。由:term[法拉第定律]{id="physics.electromagnetism.faraday-law"}（Faraday's law of induction），${\curl\vb E=-\pdv{\vb B}t}$，电场的旋度一般不为零。补救的办法，是把${\vb B=\curl\vb A}$代进去：

$$
\curl\Bigl(\vb E+\pdv{\vb A}t\Bigr)=\vb 0 .
$$

括号里的场旋度为零，全空间里可以写成某个函数的负梯度$-\nabla\varphi$。

::anchor{id="def-em-potentials"}
随时间变化的电磁场可以写成${\vb E=-\nabla\varphi-\pdv{\vb A}t}$，${\vb B=\curl\vb A}$。$\varphi$叫作标势（scalar potential），$\vb A$叫作矢势（vector potential），两者合起来叫作电磁势（electromagnetic potentials）。

读法：电场有两个来路，一份来自标势的高低不平，一份来自矢势随时间的变化。

为什么这样定义：有了势，:term[麦克斯韦方程组]{id="physics.electromagnetism.maxwell-equations"}（Maxwell's equations）里的${\divg\vb B=0}$和${\curl\vb E=-\pdv{\vb B}t}$自动成立，剩下的两个方程成了势满足的方程。要求的量，也从电场、磁场的六个分量减少到四个函数。

边界情况：场不随时间变时，可以挑不随时间变的势。这时$\varphi$就是静电学里的电势，$\vb A$就是静磁学里的磁矢势。说「可以挑」，是因为场不变，势也未必不变，例 1 就是这样。

场随时间变化时，$\varphi$在两点的差，一般不再等于电场沿一条路径对单位:term[电荷]{id="physics.electromagnetism.electric-charge"}（electric charge）做的功。电场里还有$-\pdv{\vb A}t$那一份。

### 规范变换

::anchor{id="thm-gauge-general"}
定理（:term[规范变换]{id="physics.electromagnetism.gauge-transformation"}，gauge transformation）：任取函数$\chi(\vb r,t)$，二阶偏导数都连续。把电磁势换成${\varphi'=\varphi-\pdv\chi t}$、${\vb A'=\vb A+\nabla\chi}$，:term[电场]{id="physics.electromagnetism.electric-field"}和:term[磁场]{id="physics.electromagnetism.magnetic-field"}都不变。

读法：标势和矢势按同一个$\chi$一起改，改掉的部分在电场里正好抵消。

:::proof
**证明思路**：梯度的旋度为零，所以

$$
\curl\vb A'=\curl\vb A+\curl(\nabla\chi)=\curl\vb A .
$$

电场是

$$
-\nabla\varphi'-\pdv{\vb A'}t=-\nabla\varphi+\nabla\pdv\chi t-\pdv{\vb A}t-\pdv{}{t}\nabla\chi .
$$

含$\chi$的两项抵消，因为对时间求导和对坐标求导可以交换次序。
:::

静磁场里，规范变换只有${\vb A\to\vb A+\nabla\chi}$（见[磁矢势](lesson:physics.electromagnetism.vector-potential#thm-gauge)）。$\nabla\chi$随时间变，会让电场多出$-\pdv{}{t}\nabla\chi$。标势同时减去$\pdv\chi t$，正好把它抵消。

边界情况：$\chi$随时间变时，只改矢势、不改标势，电场就可能被改掉。

分析力学里，带电粒子的:term[拉格朗日量]{id="physics.analytical-mechanics.lagrangian"}（Lagrangian）用的也是这套正负号，见[电磁场中带电粒子的拉格朗日量](lesson:physics.analytical-mechanics.charged-particle-lagrangian)。狭义相对论写成${A^\mu\to A^\mu-\partial^\mu\chi}$，也和它一致，见[电磁场张量](lesson:physics.special-relativity.field-tensor)。

### 库仑规范和洛伦茨规范

剩下的两个方程是:term[高斯定律]{id="physics.electromagnetism.gauss-law"}（Gauss's law）和:term[安培-麦克斯韦定律]{id="physics.electromagnetism.ampere-maxwell-law"}（Ampère–Maxwell law）。把场用势写出，代进去，再用${\curl(\curl\vb A)=\nabla(\divg\vb A)-\lap\vb A}$和${c^2=\frac{1}{\mu_0\varepsilon_0}}$，得到

$$
\begin{aligned}
\lap\varphi+\pdv{}{t}(\divg\vb A)&=-\frac{\rho}{\varepsilon_0},\\
\lap\vb A-\frac{1}{c^2}\frac{\partial^2\vb A}{\partial t^2}-\nabla\Bigl(\divg\vb A+\frac{1}{c^2}\pdv\varphi t\Bigr)&=-\mu_0\vb J.
\end{aligned}
$$

两个方程缠在一起。:term[规范变换]{id="physics.electromagnetism.gauge-transformation"}把$\divg\vb A$变成$\divg\vb A+\lap\chi$。所以可以挑一个$\chi$，让$\divg\vb A$满足一个方便的条件，把方程拆开。

::anchor{id="thm-coulomb-gauge"}
定理（:term[库仑规范]{id="physics.electromagnetism.coulomb-gauge"}（Coulomb gauge）下势的方程）：电磁势满足库仑规范${\divg\vb A=0}$时，${\lap\varphi=-\frac{\rho}{\varepsilon_0}}$，${\lap\vb A-\frac{1}{c^2}\frac{\partial^2\vb A}{\partial t^2}=-\mu_0\vb J+\frac{1}{c^2}\nabla\pdv\varphi t}$。

读法：标势先单独解出来，和静电学里一样解。再把它代进第二个方程，去求矢势。

:::proof
**证明思路**：在上面两个方程里令${\divg\vb A=0}$。
:::

库仑规范下，标势满足静电学的:term[泊松方程]{id="physics.electromagnetism.poisson-equation"}（Poisson's equation）。每一时刻的$\varphi$，由这一时刻的:term[电荷]{id="physics.electromagnetism.electric-charge"}分布决定，再远的地方也不迟到。这和「没有比光更快的作用」矛盾不矛盾，第 8 题来谈。

没有电荷的区域里，库仑规范下还可以取${\varphi=0}$。讲:term[电磁波]{id="physics.electromagnetism.em-wave"}（electromagnetic wave）时常这样做。

::anchor{id="def-lorenz-gauge"}
满足${\divg\vb A+\frac{1}{c^2}\pdv\varphi t=0}$的电磁势，叫作处在:term[洛伦茨规范]{id="physics.electromagnetism.lorenz-gauge"}（Lorenz gauge）下。这时上面两个方程分开，成为${\lap\varphi-\frac{1}{c^2}\frac{\partial^2\varphi}{\partial t^2}=-\frac{\rho}{\varepsilon_0}}$、${\lap\vb A-\frac{1}{c^2}\frac{\partial^2\vb A}{\partial t^2}=-\mu_0\vb J}$。

读法：标势只由电荷产生，矢势只由:term[电流]{id="physics.electromagnetism.electric-current"}（electric current）产生，两边的写法一模一样。

为什么这样定义：$\varphi$和$\vb A$的三个分量，一共四个方程。它们都是以速度$c$传播的有源:term[波动方程]{id="math.pde.wave-equation"}（wave equation）。没有源的地方，它的解就是以$c$传开的波。

下一步求:term[推迟势]{id="physics.electromagnetism.retarded-potentials"}（retarded potentials），就从它们出发（见[推迟势](lesson:physics.electromagnetism.retarded-potentials)）。任给一组电磁势，总能变到洛伦茨规范，第 5 题来证。

边界情况：势都不随时间变时，洛伦茨规范就是库仑规范。光是场不随时间变还不够。第 4 题的场不变，那里的势满足洛伦茨规范，却不满足库仑规范。

名字来自丹麦物理学家洛伦茨（Ludvig Lorenz）。他在 1867 年写出了带推迟效应的势，这个条件在他的结果里成立。它常被误写成荷兰物理学家洛伦兹（Hendrik Lorentz）的名字，后者后来也用这个条件来选定势。

洛伦茨规范在狭义相对论里写成${\partial_\mu A^\mu=0}$，在每个惯性系里形式相同（见[麦克斯韦方程组的协变形式](lesson:physics.special-relativity.covariant-maxwell)）。

## 几何图像

:::anim{component="vector-field-2d"}
field: { x: "-(1 - s/2)*y", y: "s*x/2" }
range: { x: [-3, 3], y: [-3, 3] }
dt: 0.02
particles: 300
sliders:
  - name: s
    min: 0
    max: 1
    step: 0.25
    default: 0.5
    label: |
      规范函数$\chi=\frac{s}{2}Bxy$里的$s$
:::

动画画的是同一个匀强:term[磁场]{id="physics.electromagnetism.magnetic-field"}${\vb B=B\uv z}$的一族矢势。磁场垂直屏幕向外，取${B=1}$，矢势是

$$
\vb A_s=\Bigl(-\bigl(1-\frac s2\bigr)By,\ \frac s2Bx,\ 0\Bigr) .
$$

小点沿着矢势的方向流动，只是为了看清矢势的样子。${s=0}$时，矢势是$(-By,0,0)$，各处都平行于$x$轴。${s=1}$时，它是对称的$\frac12\vb B\times\vb r$，绕原点转圈。

不管$s$取多少，$\curl\vb A_s$都是$B\uv z$。它们和${s=0}$的矢势只差一个梯度$\nabla\chi$。磁场一点没变，变的只是势。

## 例题

### 例 1　同一个匀强电场的两组势

开头的平行板之间，有匀强:term[电场]{id="physics.electromagnetism.electric-field"}${\vb E=E_0\uv x}$，没有:term[磁场]{id="physics.electromagnetism.magnetic-field"}。

（1）写出一组${\vb A=\vb 0}$的电磁势。

（2）找一个:term[规范变换]{id="physics.electromagnetism.gauge-transformation"}，使新的标势处处为零，写出新的矢势。

（3）两组势各满足哪种规范？

**为什么想到这么做**：静电场只用标势就够了。要让标势为零，就得用规范变换把它「挪」到矢势里，由${\varphi'=\varphi-\pdv\chi t=0}$定出$\chi$。

**推导**：（1）取${\varphi=-E_0x}$，${\vb A=\vb 0}$。

（2）要${\pdv\chi t=\varphi=-E_0x}$，取${\chi=-E_0xt}$。于是

$$
\varphi'=0,\qquad \vb A'=\nabla\chi=-E_0t\,\uv x .
$$

核对一下。$-\pdv{\vb A'}t$是$E_0\uv x$，正是原来的电场。${\curl\vb A'=\vb 0}$，磁场仍为零。

（3）两组势的$\divg\vb A$和$\pdv\varphi t$都是零。所以它们都同时满足:term[库仑规范]{id="physics.electromagnetism.coulomb-gauge"}和:term[洛伦茨规范]{id="physics.electromagnetism.lorenz-gauge"}。规范条件并没有把势完全定死。

开头甲说的就是第一组，乙说的就是第二组。两个人都对。矢势一直在增大，不是板子在变，只是记账的办法不同。照两本账算出的电场和磁场，处处相同。

### 例 2　平面波的势

在没有:term[电荷]{id="physics.electromagnetism.electric-charge"}和:term[电流]{id="physics.electromagnetism.electric-current"}的真空里，取${\varphi=0}$，${\vb A=A_0\cos(kz-\omega t)\,\uv x}$。

求:term[电场]{id="physics.electromagnetism.electric-field"}和:term[磁场]{id="physics.electromagnetism.magnetic-field"}。再说明$\omega$和$k$满足什么关系时，这组势满足:term[洛伦茨规范]{id="physics.electromagnetism.lorenz-gauge"}下的方程。

**为什么想到这么做**：这里${\varphi=0}$，${\divg\vb A=\pdv{A_x}x=0}$，规范条件自动满足。场由势直接求导算出，剩下的只是检查$\vb A$的方程。

**推导**：先求场。

$$
\begin{aligned}
\vb E&=-\pdv{\vb A}t=-\omega A_0\sin(kz-\omega t)\,\uv x,\\
\vb B&=\curl\vb A=\pdv{A_x}z\,\uv y=-kA_0\sin(kz-\omega t)\,\uv y .
\end{aligned}
$$

没有源时，$\vb A$的方程右边是零。代进去，

$$
\lap\vb A-\frac{1}{c^2}\frac{\partial^2\vb A}{\partial t^2}=\Bigl(-k^2+\frac{\omega^2}{c^2}\Bigr)\vb A=\vb 0 ,
$$

所以要${\omega=ck}$。

这时电场和磁场互相垂直，都垂直于$z$轴，大小之比是${\frac{\omega}{k}=c}$。这是一列沿$z$方向传播的:term[电磁波]{id="physics.electromagnetism.em-wave"}（见[真空中的电磁波](lesson:physics.electromagnetism.em-waves)）。电场、磁场本来各写一个式子，用势只写一个就够了。

## 常见误区

- 「矢势只在有:term[磁场]{id="physics.electromagnetism.magnetic-field"}的地方才不为零。」磁场为零的地方，矢势也可以不为零，例如长:term[螺线管]{id="physics.electromagnetism.solenoid"}（solenoid）外面（见[感生电场](lesson:physics.electromagnetism.induced-electric-field)第 8 题）。例 1 里磁场处处为零，换一个规范，矢势却随时间增长。
- 「标势就是:term[电势]{id="physics.electromagnetism.electric-potential"}，两点的标势差，就是单位:term[电荷]{id="physics.electromagnetism.electric-charge"}从一点移到另一点时:term[电场]{id="physics.electromagnetism.electric-field"}做的功。」场随时间变化时，电场里有$-\pdv{\vb A}t$，它沿闭合路径的积分一般不为零。功和路径有关，标势差只是其中一部分。
- 「:term[库仑规范]{id="physics.electromagnetism.coulomb-gauge"}下标势满足静电学的方程，所以库仑规范只能用来描述静电场。」规范条件限制的是势的选法，不是场。随时间变化的场也能用它，变化的那部分写在矢势的方程里。
- 「选定了:term[洛伦茨规范]{id="physics.electromagnetism.lorenz-gauge"}，势就唯一了。」例 1 里两组势描述同一个电场，都满足洛伦茨规范。还剩多少选择的余地，见第 5 题。
