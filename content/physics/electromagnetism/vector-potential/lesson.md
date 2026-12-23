---
id: physics.electromagnetism.vector-potential
title: |
  磁矢势
goal: |
  会求磁矢势，并知道给它加上任意函数的梯度不改变磁场（规范自由度）。
prerequisites: [physics.electromagnetism.ampere-law, math.vector-calculus.potentials]
minutes: 47
summary: |
  磁场是磁矢势的旋度；磁矢势可以差一个梯度。
status: reviewed
---

## 这一节要回答的问题

一根很长的:term[螺线管]{id="physics.electromagnetism.solenoid"}（solenoid），导线密密地绕过去一层，再绕回来一层，通上电。管里的:term[磁场]{id="physics.electromagnetism.magnetic-field"}（magnetic field）很强，管外几乎没有。拿指南针在管外绕一圈，指针照旧指着北，觉察不到管里的磁场。

管外的空间里，真的没有留下一点痕迹吗？有没有一个量，只要沿管外走一圈，就能知道管里穿过多少:term[磁通量]{id="physics.electromagnetism.magnetic-flux"}（magnetic flux）？

## 讲解

### 磁矢势

:term[静电场]{id="physics.electromagnetism.electric-field"}（electrostatic field）的旋度为零，所以能写成:term[电势]{id="physics.electromagnetism.electric-potential"}（electric potential）的负梯度。:term[静磁场]{id="physics.electromagnetism.magnetic-field"}（magnetostatic field）的旋度一般不是零，散度却处处为零，见[安培环路定理](lesson:physics.electromagnetism.ampere-law#thm-ampere-differential)那一节。

旋度的散度恒为零。反过来，全空间上散度为零的矢量场，一定是某个矢量场的旋度，见[标量势与矢量势](lesson:math.vector-calculus.potentials#thm-vector-potential)。长方体这样简单的区域上也是如此。所以磁场也能由一个「势」导出。

::anchor{id="def-vector-potential"}
满足${\vb B=\curl\vb A}$的矢量场$\vb A$，叫作磁场$\vb B$的:term[磁矢势]{id="physics.electromagnetism.vector-potential"}（magnetic vector potential）。它的单位是$\mathrm{T\,m}$，也就是$\mathrm{Wb/m}$。

读法：电势怎样升降，给出电场。磁矢势怎样旋转，给出磁场。

为什么这样定义：这样写出的磁场，散度自动为零，因为${\divg(\curl\vb A)=0}$。要解的方程只剩下${\curl\vb B=\mu_0\vb J}$。

它和电势一样是「势」，却不是标量，有三个分量。为什么不像电场那样，只用一个标量函数？见第 8 题。

边界情况：三个分量，并不比磁场本身省事。磁矢势的好处在别处：

- 它的积分公式比磁场的简单，见下面的定理。
- 在带电粒子的:term[拉格朗日量]{id="physics.analytical-mechanics.lagrangian"}（Lagrangian）、量子力学和电磁辐射里，直接出场的是它。

### 由电流算磁矢势

::anchor{id="thm-vector-potential-integral"}
定理（:term[磁矢势]{id="physics.electromagnetism.vector-potential"}的积分公式）：真空里，:term[恒定电流]{id="physics.electromagnetism.steady-current"}（steady current）分布在有限的区域里。它的:term[磁场]{id="physics.electromagnetism.magnetic-field"}可以取${\vb A(\vb r)=\frac{\mu_0}{4\pi}\int\frac{\vb J(\vb r')}{|\vb r-\vb r'|}\dd V'}$作磁矢势。细导线回路里通有:term[电流]{id="physics.electromagnetism.electric-current"}（electric current）$I$时，磁矢势是${\vb A(\vb r)=\frac{\mu_0}{4\pi}\oint\frac{I\,\dd\vb l'}{|\vb r-\vb r'|}}$。这样取的$\vb A$还满足${\divg\vb A=0}$。

:::proof
**证明思路**：先求旋度。对场点$\vb r$求梯度，

$$
\nabla\frac{1}{|\vb r-\vb r'|}=-\frac{\vb r-\vb r'}{|\vb r-\vb r'|^3}.
$$

$\vb J(\vb r')$和$\vb r$无关，由[向量微分恒等式](lesson:math.vector-calculus.vector-identities)，

$$
\curl\frac{\vb J(\vb r')}{|\vb r-\vb r'|}=\nabla\frac{1}{|\vb r-\vb r'|}\times\vb J(\vb r')=\frac{\vb J(\vb r')\times(\vb r-\vb r')}{|\vb r-\vb r'|^3}.
$$

把旋度移进积分号，对$\vb r'$积分。右边正是[毕奥-萨伐尔定律](lesson:physics.electromagnetism.biot-savart#def-biot-savart)（Biot–Savart law）给出的$\vb B$。

场点在电流外面时，被积函数光滑，可以这样移，见[积分号下求导](lesson:math.analysis.parameter-integrals#thm-leibniz-rule)。场点在电流里面时，被积函数有奇点，但奇点可积，结论仍然成立，这里不证。下面求散度也是这样。

再求散度。$\nabla'$表示对$\vb r'$求导。$\frac{1}{|\vb r-\vb r'|}$只和两点之差有关，对$\vb r$、对$\vb r'$求梯度，只差一个负号。所以

$$
\begin{aligned}
\divg\frac{\vb J(\vb r')}{|\vb r-\vb r'|}&=-\vb J\cdot\nabla'\frac{1}{|\vb r-\vb r'|}\\
&=-\nabla'\cdot\frac{\vb J}{|\vb r-\vb r'|}+\frac{\nabla'\cdot\vb J}{|\vb r-\vb r'|}.
\end{aligned}
$$

恒定电流满足${\nabla'\cdot\vb J=0}$，最后一项是零。

前一项对$\vb r'$积分，由高斯公式（divergence theorem），变成穿过一个大曲面的通量。这个曲面包住全部电流，它上面${\vb J=\vb 0}$，通量是零。所以${\divg\vb A=0}$。
:::

读法：每一小段电流，都给周围添上一份和自己同方向的$\vb A$，离得越远，添得越少。各处的贡献加起来，就是总的磁矢势。

边界情况：电流伸到无穷远时，积分可能发散。无限长直导线就是这样，见例 1。

拿它和:term[电势]{id="physics.electromagnetism.electric-potential"}的[积分公式](lesson:physics.electromagnetism.electric-potential#thm-point-potential)对照：

$$
\varphi=\frac{1}{4\pi\varepsilon_0}\int\frac{\rho(\vb r')}{|\vb r-\vb r'|}\dd V',\qquad A_x=\frac{\mu_0}{4\pi}\int\frac{J_x(\vb r')}{|\vb r-\vb r'|}\dd V'.
$$

两个式子的样子一模一样。把$J_x$当作:term[电荷密度]{id="physics.electromagnetism.charge-density"}（charge density），把$\frac1{\varepsilon_0}$换成$\mu_0$。这样算出的「电势」就是$A_x$，另两个分量也一样。

电势满足:term[泊松方程]{id="physics.electromagnetism.poisson-equation"}（Poisson's equation），见[泊松方程与拉普拉斯方程](lesson:physics.electromagnetism.poisson-equation)。所以积分公式给出的$\vb A$，也满足${\nabla^2A_x=-\mu_0J_x}$，另两个分量同样。

### 规范自由度

::anchor{id="thm-gauge"}
定理（:term[规范变换]{id="physics.electromagnetism.gauge-transformation"}，gauge transformation）：任取一个光滑的标量函数$\chi$，${\vb A'=\vb A+\nabla\chi}$和$\vb A$给出同样的:term[磁场]{id="physics.electromagnetism.magnetic-field"}。反过来，在全空间给出同样磁场的两个:term[磁矢势]{id="physics.electromagnetism.vector-potential"}，相差某个函数的梯度。

:::proof
**证明思路**：梯度的旋度为零，${\curl\nabla\chi=\vb 0}$，所以${\curl\vb A'=\curl\vb A}$。

反过来，给出同样磁场的两个磁矢势，满足${\curl(\vb A'-\vb A)=\vb 0}$。旋度为零的场，在全空间上是某个函数的梯度，见[标量势与矢量势](lesson:math.vector-calculus.potentials#thm-scalar-potential)。
:::

读法：磁场只管$\vb A$怎样旋转。往$\vb A$上叠一个不旋转的梯度场，磁场觉察不到。

边界情况：后一半说的是全空间。区域里有洞时要小心，见第 6 题。

::anchor{id="def-gauge-freedom"}
给定磁场，磁矢势还可以加上任意一个函数的梯度，这种选择的余地叫作规范自由度（gauge freedom）。选取满足${\divg\vb A=0}$的磁矢势，叫作取:term[库仑规范]{id="physics.electromagnetism.coulomb-gauge"}（Coulomb gauge）。

所以磁矢势不唯一。:term[电势]{id="physics.electromagnetism.electric-potential"}也有类似的余地：加上一个常数，:term[电场]{id="physics.electromagnetism.electric-field"}不变。磁矢势的余地大得多，任意函数的梯度都可以加。

上面的积分公式给出的磁矢势，就满足库仑规范。别的磁矢势也能化成这样：解:term[泊松方程]{id="physics.electromagnetism.poisson-equation"}${\nabla^2\chi=-\divg\vb A}$，再加上$\nabla\chi$。这个方程在全空间总有解，这里不证。

例如匀强磁场${\vb B=B\uv z}$，可以取${\vb A_1=(-By,\ 0,\ 0)}$，也可以取${\vb A_2=\frac B2(-y,\ x,\ 0)}$。后一个就是$\frac12\vb B\times\vb r$。直接求旋度，两者都得到$B\uv z$。它们相差哪个函数的梯度，见第 5 题。

$\vb A_1$处处平行于$x$轴，$\vb A_2$绕着原点转。两个样子完全不同的场，说的是同一个磁场。分析力学里，这两种选法各有用处，见[电磁场中带电粒子的拉格朗日量](lesson:physics.analytical-mechanics.charged-particle-lagrangian)例 2。

### 磁矢势和磁通量

::anchor{id="thm-flux-circulation"}
定理（:term[磁矢势]{id="physics.electromagnetism.vector-potential"}的环量）：沿任一闭合曲线$C$，${\oint_C\vb A\cdot\dd\vb l=\Phi}$。这里$\Phi$是穿过以$C$为边界的曲面的:term[磁通量]{id="physics.electromagnetism.magnetic-flux"}（magnetic flux），曲面的方向和$C$的绕向按右手定则对应。

:::proof
**证明思路**：由斯托克斯公式（Stokes' theorem），

$$
\oint_C\vb A\cdot\dd\vb l=\int_S(\curl\vb A)\cdot\dd\vb a=\int_S\vb B\cdot\dd\vb a=\Phi .
$$
:::

读法：沿一圈把$\vb A$加起来，就知道圈里穿过多少磁通量，不必走到圈里去。

这和:term[安培环路定理]{id="physics.electromagnetism.ampere-law"}（Ampère's circuital law）${\oint_C\vb B\cdot\dd\vb l=\mu_0I}$形式相同。:term[磁场]{id="physics.electromagnetism.magnetic-field"}绕着:term[电流]{id="physics.electromagnetism.electric-current"}转，磁矢势又绕着磁场转。所以求磁场的那套对称性办法，也能用来求磁矢势，见例 2。

现在可以回答开头的问题。在长:term[螺线管]{id="physics.electromagnetism.solenoid"}外面绕管走一圈，沿途没有磁场，$\vb A$的环量却等于管里的磁通量。所以磁场为零的地方，磁矢势可以不为零，它就是管外留下的痕迹。

指南针只受磁场的作用，当然觉察不到它。这个痕迹倒不只是算式。管里的磁通量变化时，套在管外的线圈里会出现电流，见[感生电场](lesson:physics.electromagnetism.induced-electric-field)。

## 几何图像

![左：螺线管横截面上的磁矢势，沿圆周逆时针，管内越往外越大，管外越往外越小；右：磁矢势和磁场的大小随离轴距离的变化](solenoid-A.svg)

左图是无限长:term[螺线管]{id="physics.electromagnetism.solenoid"}的横截面。管内的:term[磁场]{id="physics.electromagnetism.magnetic-field"}$B_0$垂直纸面向外，管外没有磁场。:term[磁矢势]{id="physics.electromagnetism.vector-potential"}沿圆周绕着轴转，像一个旋涡，箭头的长度和它的大小成正比。

右图是大小随离轴距离$s$的变化。管内$A_\psi$随$s$成正比地增大，到管壁处最大，管外按$\frac1s$减小。磁场一出管壁就是零，磁矢势却还在。这两段的式子在例 2 里求出。

:::anim{component="vector-field-2d"}
field: { x: "-(1 - a) * y", y: "a * x" }
range: { x: [-3, 3], y: [-3, 3] }
dt: 0.02
particles: 300
sliders:
  - name: a
    min: 0
    max: 1
    step: 0.25
    default: 0.5
    label: |
      规范的参数$a$
:::

动画画的是匀强磁场$B\uv z$的一族磁矢势${\vb A=B\bigl(-(1-a)y,\ ax,\ 0\bigr)}$，以$B$为单位。它们的旋度都是

$$
\partial_xA_y-\partial_yA_x=aB+(1-a)B=B .
$$

所以它们给出同一个磁场，两两只差一次:term[规范变换]{id="physics.electromagnetism.gauge-transformation"}。拖动滑块看三种情形：

- ${a=0}$：$\vb A$沿水平方向，上下两半方向相反。
- ${a=\frac12}$：绕原点转的对称形式。
- ${a=1}$：$\vb A$沿竖直方向，左右两半方向相反。

粒子流动的样子完全不同，磁场却一样。单看某一点的$\vb A$指向哪里、有多大，看不出那里的磁场，要看它怎样旋转。

## 例题

### 例 1　长直导线的磁矢势

无限长的细直导线沿$z$轴，通有:term[电流]{id="physics.electromagnetism.electric-current"}$I$。求导线外的一个:term[磁矢势]{id="physics.electromagnetism.vector-potential"}。

**为什么想到这么做**：每一小段电流添上的$\vb A$，都和电流同方向。所以试${\vb A=g(s)\uv z}$，$s$是到轴的距离。再要求它的旋度等于已知的:term[磁场]{id="physics.electromagnetism.magnetic-field"}$\frac{\mu_0I}{2\pi s}\uv\psi$。

直接用积分公式不行。导线伸到无穷远，$\int\frac{\dd z'}{\sqrt{s^2+z'^2}}$发散。求无限长带电直线的:term[电势]{id="physics.electromagnetism.electric-potential"}时，也碰到过这件事，见[电势](lesson:physics.electromagnetism.electric-potential)第 5 题。

**推导**：$g$只依赖${s=\sqrt{x^2+y^2}}$，所以

$$
\curl(g\uv z)=(\partial_yg,\,-\partial_xg,\,0)=g'(s)\Bigl(\frac ys,\,-\frac xs,\,0\Bigr)=-g'(s)\uv\psi .
$$

它要等于已知的磁场，就得${g'(s)=-\frac{\mu_0I}{2\pi s}}$。积分得到

$$
\vb A=-\frac{\mu_0I}{2\pi}\ln\frac{s}{s_0}\,\uv z .
$$

$s_0$是任取的参考距离。换一个$s_0$，只给$\vb A$加上一个常矢量$\vb c$。而${\vb c=\nabla(\vb c\cdot\vb r)}$，所以这也是一次:term[规范变换]{id="physics.electromagnetism.gauge-transformation"}。

离导线越远，$A_z$越小，一直减下去，没有尽头。所以没法规定「无穷远处为零」，只好任选一处当零点。零点选在哪里，磁场都一样。

### 例 2　螺线管的磁矢势

半径为$R$的无限长:term[螺线管]{id="physics.electromagnetism.solenoid"}，管内的:term[磁场]{id="physics.electromagnetism.magnetic-field"}是均匀的$B_0$，沿轴，管外为零。求管内、管外的一个:term[磁矢势]{id="physics.electromagnetism.vector-potential"}。

**为什么想到这么做**：:term[电流]{id="physics.electromagnetism.electric-current"}绕着轴转，每一小段又添上和自己同方向的$\vb A$。所以试绕着轴转的${\vb A=A_\psi(s)\uv\psi}$。

再用「环量等于:term[磁通量]{id="physics.electromagnetism.magnetic-flux"}」，就像用:term[安培环路定理]{id="physics.electromagnetism.ampere-law"}求磁场一样。回路取以轴为心、半径为$s$的圆。

**推导**：环量是${\oint\vb A\cdot\dd\vb l=2\pi sA_\psi}$。

- 管内，回路包住的磁通量是$\pi s^2B_0$，所以${A_\psi=\frac{B_0s}{2}}$。
- 管外，回路包住整根管子里的磁通量$\pi R^2B_0$，所以${A_\psi=\frac{B_0R^2}{2s}}$。

核对一下旋度。管内的$\vb A$就是$\frac12\vb B\times\vb r$，旋度是$\vb B$。管外的$\vb A$和$\frac{(-y,\,x,\,0)}{x^2+y^2}$成正比，[旋度是零](lesson:math.vector-calculus.potentials)，也对。

管外没有磁场，$\vb A$却不是零，离管越远越小。圆周的长度正比于$s$，$A_\psi$反比于$s$，两者相乘不变。所以绕大圈、绕小圈，得到的都是管里的磁通量。

## 常见误区

- 「:term[磁矢势]{id="physics.electromagnetism.vector-potential"}由:term[磁场]{id="physics.electromagnetism.magnetic-field"}唯一确定。」加上任意函数的梯度，磁场不变。同一个磁场有无穷多个磁矢势。
- 「磁场为零的地方，磁矢势也为零。」管外没有磁场，绕:term[螺线管]{id="physics.electromagnetism.solenoid"}一圈的环量却不是零，所以磁矢势不会处处为零。
- 「磁矢势的方向就是磁场的方向。」长直导线的磁矢势可以取成和导线平行，磁场却绕着导线转，两者互相垂直。再做一次:term[规范变换]{id="physics.electromagnetism.gauge-transformation"}，磁矢势的方向还会变，磁场不变。
- 「磁矢势只是计算用的工具，实验里不会留下它的影响。」只用经典力学时，确实可以这样看。1959 年有人提出一个实验，专门来问这件事，见第 7 题。
