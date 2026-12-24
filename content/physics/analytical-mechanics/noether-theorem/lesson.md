---
id: physics.analytical-mechanics.noether-theorem
title: |
  诺特定理
goal: |
  会用诺特定理从拉格朗日量的连续对称性得到守恒量，例如平移对应动量、转动对应角动量。
prerequisites: [physics.analytical-mechanics.energy-function, physics.analytical-mechanics.hamiltons-principle]
minutes: 51
summary: |
  拉格朗日量的每个连续对称性都给出一个守恒量$\sum_jp_jK_j$。
status: reviewed
---

## 这一节要回答的问题

把一根很长的塑料丝绕成螺旋，像拉开的弹簧，固定住，再让它均匀地带上电。一个带电的小球在旁边飞，被丝的电场推来推去。

小球沿轴方向的动量会变，绕轴的角动量也会变。两样都不守恒。

可是这里还藏着一个守恒的量，和丝绕得多密有关。不解运动方程，怎么把它找出来？

## 讲解

### 连续对称性

先看太阳系。太阳和行星互相吸引，势能只和它们两两之间的距离有关。

- 把所有天体一起平移同样一段，距离不变，势能也不变。速度也没有变。所以:term[拉格朗日量]{id="physics.analytical-mechanics.lagrangian"}（Lagrangian）不变。
- 把所有天体绕同一根轴一起转过一个角度，距离不变，势能也不变。速度的方向变了，大小没有变。所以拉格朗日量还是不变。

平移多远、转多大的角度，都可以连续地改变，也可以要多小有多小。

::anchor{id="def-continuous-symmetry"}
设有一族变换$q\mapsto Q(q,s)$，实数参数$s$在$0$附近取值，$Q(q,0)=q$，$Q$有连续的二阶偏导数。如果对每个$s$和任意路径$q(t)$，把路径换成$Q(q(t),s)$以后拉格朗日量的值不变，即$L(Q,\dot Q,t)=L(q,\dot q,t)$，就说拉格朗日量有一个:term[连续对称性]{id="physics.analytical-mechanics.continuous-symmetry"}（continuous symmetry）。$K_j(q)=\frac{\partial Q_j}{\partial s}\big|_{s=0}$叫作这族变换的生成元（generator）。

读法：照着一个动作去挪系统，挪得多、挪得少，$L$都没有察觉。生成元说的是，刚开始挪的时候，每个坐标往哪边走、走多快，${Q_j\approx q_j+sK_j(q)}$。

为什么要一整族、可以任意小的变换：守恒量来自对$s$求导。单摆转过整整一圈，$L$也不变，可这只是一个固定的变换，没有导数可求，推不出守恒量。

具体用到的，只是${s=0}$处的导数。${L(Q,\dot Q,t)}$不随$s$变，对$s$求导就是零。求导时要用到

$$
\frac{\partial\dot Q_j}{\partial s}\Big|_{s=0}=\dv{}{t}K_j(q(t)) ,
$$

这是因为对$s$和对$t$求导可以交换次序。右边记作$\dot K_j$。由链式法则（chain rule），得到

$$
\sum_j\Bigl(\frac{\partial L}{\partial q_j}K_j+\frac{\partial L}{\partial\dot q_j}\dot K_j\Bigr)=0 .
$$

读法：无穷小地挪一下，$L$的改变是零。

反例：冰球在光滑的冰面上滑，势能处处一样。用极坐标描述它，把$r$换成$r+s$，势能当然不变。动能$\frac12m(\dot r^2+r^2\dot\varphi^2)$里却有$r^2$，它变了。所以这不是对称性，动能和势能都要看。

### 诺特定理

::anchor{id="def-noether"}
:term[诺特定理]{id="physics.analytical-mechanics.noether-theorem"}（Noether's theorem）：设系统的运动满足:term[拉格朗日方程]{id="physics.analytical-mechanics.lagrange-equations"}（Lagrange's equations），:term[拉格朗日量]{id="physics.analytical-mechanics.lagrangian"}有一个:term[连续对称性]{id="physics.analytical-mechanics.continuous-symmetry"}，生成元是$K(q)$。那么沿着每一个真实运动，$I=\sum_jp_jK_j(q)$守恒，其中$p_j=\frac{\partial L}{\partial\dot q_j}$是:term[广义动量]{id="physics.analytical-mechanics.generalized-momentum"}（generalized momentum）。

读法：每找到一种挪了也看不出来的动作，就白得一个守恒量。把各个动量乘上这个动作里各坐标的快慢，再加起来就是。

:::proof
**证明**：由乘积的求导法则，

$$
\dv{I}{t}=\sum_j\bigl(\dot p_jK_j+p_j\dot K_j\bigr) .
$$

拉格朗日方程说${\dot p_j=\frac{\partial L}{\partial q_j}}$，又有${p_j=\frac{\partial L}{\partial\dot q_j}}$。所以

$$
\dv{I}{t}=\sum_j\Bigl(\frac{\partial L}{\partial q_j}K_j+\frac{\partial L}{\partial\dot q_j}\dot K_j\Bigr) .
$$

由上一小段的式子，它等于零。
:::

拉格朗日方程成立的条件，这里照样要。:term[约束]{id="physics.analytical-mechanics.constraint"}（constraint）要完整而且理想，:term[主动力]{id="physics.analytical-mechanics.applied-force"}（applied force）要保守。有摩擦时，$L$的对称性还在，守恒量一般却没有了。

这个定理是数学家埃米·诺特（Emmy Noether）1918 年发表的。

[循环坐标的守恒定理](lesson:physics.analytical-mechanics.cyclic-coordinates#thm-cyclic-conservation)是它的特例。说$q_k$是:term[循环坐标]{id="physics.analytical-mechanics.cyclic-coordinate"}（cyclic coordinate），就是说只把它换成$q_k+s$时，$L$不变。生成元的第$k$个分量是 1，别的都是 0，于是${I=p_k}$。

可是循环坐标要看坐标怎么选，对称性说的却是变换本身。[广义动量与循环坐标](lesson:physics.analytical-mechanics.cyclic-coordinates)例 2 里，滑块的水平坐标$x$和斜面的位置$X$都不是循环坐标。那里换了一组坐标，循环坐标才露出来。

用诺特定理就不必换。两个物体一起水平平移，两个坐标都加上$s$，生成元是$(1,1)$。直接写出

$$
I=p_x+p_X=m\dot x+M\dot X ,
$$

$p_x$、$p_X$里含$\tan^2\alpha$的两项，正好相消。

### 平移与动量，转动与角动量

用$N$个质点的直角坐标作:term[广义坐标]{id="physics.analytical-mechanics.generalized-coordinates"}（generalized coordinates），${L=\sum_i\frac12m_i\dot{\vb{r}}_i^2-V}$。

先看平移。把所有质点沿单位矢量$\vb{n}$平移$s$，每个质点的生成元都是$\vb{n}$。动能不变。若$V$也不变，:term[诺特定理]{id="physics.analytical-mechanics.noether-theorem"}给出

$$
I=\sum_im_i\dot{\vb{r}}_i\cdot\vb{n}=\vb{P}\cdot\vb{n} .
$$

这是总动量$\vb{P}$沿$\vb{n}$的分量。$V$沿哪个方向平移都不变时，总动量守恒。

再看转动。取$z$轴为转轴，转过$s$角时

$$
(x,\ y,\ z)\mapsto(x\cos s-y\sin s,\ x\sin s+y\cos s,\ z) .
$$

对$s$求导，再令${s=0}$，每个质点的生成元是${(-y_i,x_i,0)=\uv{z}\times\vb{r}_i}$。动能在转动下不变。若$V$也不变，则

$$
I=\sum_im_i\dot{\vb{r}}_i\cdot(\uv{z}\times\vb{r}_i)=\uv{z}\cdot\sum_i\vb{r}_i\times m_i\dot{\vb{r}}_i=L_z .
$$

这里用了${\vb{a}\cdot(\vb{b}\times\vb{c})=\vb{b}\cdot(\vb{c}\times\vb{a})}$。这是总角动量$\vb{L}$沿转轴的分量。绕哪根过原点的轴转动都不变时，总角动量守恒。

回到太阳系。不计别的恒星，它平移、转动以后，$L$都不变。所以它的总动量和总角动量都守恒，不管里面的行星怎样互相牵扯。

### 只差一个全导数，以及时间平移

[哈密顿原理](lesson:physics.analytical-mechanics.hamiltons-principle)那一节说过，给$L$加上一个全导数，运动方程不变。所以对$L$的要求可以放宽：无穷小地挪一下，它的改变不必是零，是一个全导数就行。

::anchor{id="thm-noether-total-derivative"}
定理（推广的:term[诺特定理]{id="physics.analytical-mechanics.noether-theorem"}）：设系统的运动满足:term[拉格朗日方程]{id="physics.analytical-mechanics.lagrange-equations"}，$K_j$和$G$都是$q$、$\dot q$、$t$的可导函数。把任意路径$q(t)$换成$q+sK$，如果总有$\frac{\partial L}{\partial s}\big|_{s=0}=\dv{G}{t}$，那么沿着每一个真实运动，$I=\sum_jp_jK_j-G$守恒。

:::proof
**证明**：同前面一样，沿着真实运动，

$$
\dv{}{t}\sum_jp_jK_j=\sum_j\Bigl(\frac{\partial L}{\partial q_j}K_j+\frac{\partial L}{\partial\dot q_j}\dot K_j\Bigr)=\frac{\partial L}{\partial s}\Big|_{s=0}=\dv{G}{t} .
$$

移项就是要证的。
:::

读法：挪了以后$L$有改变，但改变是一笔算得清的账$G$。从原来的量里减掉这笔账，剩下的仍然守恒。这时也说$L$有一个:term[连续对称性]{id="physics.analytical-mechanics.continuous-symmetry"}，只是差一个全导数。

这里的$K$放宽了，可以显含时间，也可以依赖速度。证明里只用到路径改变的快慢是$K$，没有用到它是坐标的函数。

例如把两个用弹簧连着的球抛出去，空气阻力不计。弹簧的势能只和两球的相对位置有关。把两球一起竖直抬高$s$，重力势能增加$Mgs$，$M$是总质量。所以

$$
\frac{\partial L}{\partial s}=-Mg=\dv{}{t}(-Mgt) .
$$

$G$是$-Mgt$，守恒的是$P_y+Mgt$。也就是说，总动量的竖直分量以$Mg$的速率减少，和弹簧怎样拉扯两球无关。

再看时间平移。把整个运动在时间上挪动，${q_s(t)=q(t+s)}$，生成元是${K_j=\dot q_j}$。$L$不显含时间时，

$$
\frac{\partial}{\partial s}L\bigl(q(t+s),\dot q(t+s)\bigr)\Big|_{s=0}=\sum_j\Bigl(\frac{\partial L}{\partial q_j}\dot q_j+\frac{\partial L}{\partial\dot q_j}\ddot q_j\Bigr)=\dv{L}{t} .
$$

所以${G=L}$，守恒量是$\sum_jp_j\dot q_j-L$，正是:term[能量函数]{id="physics.analytical-mechanics.energy-function"}（energy function）$h$。早一点开始、晚一点开始，运动都一样，这就是能量守恒的来历。

| 对称性 | 生成元 | 守恒量 |
| --- | --- | --- |
| 沿$\vb{n}$平移 | 每个质点都是$\vb{n}$ | $\vb{P}\cdot\vb{n}$ |
| 绕$\vb{n}$转动 | $\vb{n}\times\vb{r}_i$ | $\vb{L}\cdot\vb{n}$ |
| 时间平移 | $\dot q_j$ | $h$ |

## 几何图像

![两组等势线。左边是同心圆，势能是 ½k(x² + y²)，四个绿色箭头都贴着圆走。右边是一圈圈横着放的椭圆，势能是 ½k(x² + 4y²)，四个绿色箭头斜着穿过椭圆。箭头都按逆时针方向](rotation-symmetry.svg)

曲线是等势线，箭头是绕中心无穷小转动的方向。

- 左边的势能各个方向都一样。箭头始终沿着等势线，转一下势能不变。这是:term[连续对称性]{id="physics.analytical-mechanics.continuous-symmetry"}，所以$L_z$守恒。
- 右边的势能在$y$方向更陡。箭头穿过等势线，转一下势能就变了。这不是对称性，$L_z$也就不守恒。

:::anim{component="function-plot"}
range: { x: [0, 20], y: [-1.6, 1.6] }
functions:
  - expr: "cos(x)*cos(r*x) + sin(r*x)*sin(x)/r"
    label: |
      $L_z$
  - expr: "1"
    label: |
      $E$
sliders:
  - name: r
    min: 0.5
    max: 1.8
    step: 0.05
    default: 1.3
    label: |
      $\omega_y/\omega_x$
:::

这是平面振子${V=\frac12m(\omega_x^2x^2+\omega_y^2y^2)}$的一个运动，取${m=1}$、${\omega_x=1}$。它从$(1,0)$以速度$(0,1)$出发，横轴是时间，图上写作 x。

拖动$\omega_y/\omega_x$。只有它等于$1$，势能各个方向都一样时，$L_z$才是一条水平线。能量$E$却一直是水平线，因为无论取什么值，$L$都不显含时间。

## 例题

### 例 1　螺旋形的带电丝

回到开头的小球，质量是$m$，不计重力。取丝的轴为$z$轴，用柱坐标$(\rho,\varphi,z)$。

丝无限长，沿轴每前进$\frac{2\pi}{k}$绕一圈，${k\ne0}$。所以小球的势能是$V(\rho,\ \varphi-kz)$的样子，第二个自变量增加$2\pi$时$V$不变。

这种势能绕$z$轴转任意一个角度都不变吗？沿$z$轴平移呢？找出一个守恒量。

**为什么想到这么做**：转动把$\varphi$换成$\varphi+s$，$\varphi-kz$就变了。平移改变$z$，$\varphi-kz$也变。所以两样一般都改变势能。

但是一边转$s$，一边沿轴前进$\frac{s}{k}$，$\varphi-kz$就不变，像拧螺丝一样。对称性是这种螺旋运动，用:term[诺特定理]{id="physics.analytical-mechanics.noether-theorem"}直接写出守恒量。

**推导**：柱坐标里

$$
L=\frac12m\bigl(\dot\rho^2+\rho^2\dot\varphi^2+\dot z^2\bigr)-V(\rho,\ \varphi-kz).
$$

取变换${\varphi\mapsto\varphi+s}$、${z\mapsto z+\frac{s}{k}}$，$\rho$不变：

- 动能只含$\rho$和三个速度，它们都不变。
- 势能的第二个自变量是${(\varphi+s)-k\bigl(z+\frac{s}{k}\bigr)=\varphi-kz}$，也不变。

生成元是${(K_\rho,K_\varphi,K_z)=\bigl(0,1,\frac1k\bigr)}$，守恒量是

$$
I=p_\varphi+\frac{p_z}{k}=m\rho^2\dot\varphi+\frac{m\dot z}{k}=L_z+\frac{p_z}{k}.
$$

直接验证一下。把$V$对第二个自变量的偏导数记作$V_2$，那么

$$
\dot p_\varphi=-V_2,\qquad \dot p_z=kV_2,\qquad \dot p_\varphi+\frac{\dot p_z}{k}=0 .
$$

这就是开头要找的量。角动量和沿轴的动量一般都在变，变的多少却总是搭配好的。丝的电场让$L_z$少一份，就让$\frac{p_z}{k}$多一份。

看两个极端。丝绕得很密，$k$很大，$I$就接近$L_z$，丝像一个均匀带电的圆筒。丝拉得很直，$k$很小，$kI$就接近$p_z$，丝像一根直线。

柱坐标的$\rho$、$\varphi$、$z$里，没有一个是:term[循环坐标]{id="physics.analytical-mechanics.cyclic-coordinate"}。要换成${u=\varphi-kz}$和$z$，$z$才成为循环坐标。诺特定理不需要换。

### 例 2　转动圆环上的珠子有哪些对称性

竖直的光滑圆环半径是$R$，绕竖直直径以恒定的$\omega$转动。质量$m$的珠子套在环上，$\theta$从最低点量起。[能量函数与能量守恒](lesson:physics.analytical-mechanics.energy-function)写过它的:term[拉格朗日量]{id="physics.analytical-mechanics.lagrangian"}：

$$
L=\frac12mR^2\bigl(\dot\theta^2+\omega^2\sin^2\theta\bigr)+mgR\cos\theta .
$$

它的:term[能量函数]{id="physics.analytical-mechanics.energy-function"}$h$守恒，对应什么对称性？珠子绕竖直轴的角动量守恒吗？

**为什么想到这么做**：对每一个守恒量，都去找对应的:term[连续对称性]{id="physics.analytical-mechanics.continuous-symmetry"}。反过来，看起来有对称性的地方，要确认它真的是珠子的:term[广义坐标]{id="physics.analytical-mechanics.generalized-coordinates"}的变换。

**推导**：$L$不显含$t$，系统有时间平移对称性。圆环匀速转动，任何时刻开始做实验，珠子相对圆环的运动都一样。由讲解里的推导，对应的守恒量就是$h$。

绕竖直轴转动，却不是珠子的对称性。珠子只有一个坐标$\theta$。方位角${\varphi=\omega t}$是电机规定好的，不能拿来做变换。

珠子绕竖直轴的角动量是$mR^2\sin^2\theta\,\omega$。$\theta$变化时它跟着变，不守恒。多出来的角动量，来自电机的力矩。

所以「装置看起来绕轴对称」和「拉格朗日量在绕轴转动下不变」是两回事，:term[诺特定理]{id="physics.analytical-mechanics.noether-theorem"}只认后者。

## 常见误区

- 「势能在变换下不变，就是对称性。」整个:term[拉格朗日量]{id="physics.analytical-mechanics.lagrangian"}都要不变，或者只差一个全导数。动能也要看，冰球的$r$换成$r+s$就是例子。
- 「没有:term[循环坐标]{id="physics.analytical-mechanics.cyclic-coordinate"}，:term[诺特定理]{id="physics.analytical-mechanics.noether-theorem"}就用不上。」循环坐标只是它的特例。螺旋对称给出的$L_z+\frac{p_z}{k}$，在柱坐标里就没有对应的循环坐标。
- 「镜像反射这样的对称性，也由诺特定理给出守恒量。」反射只有做和不做两种，不能任意小地做，没有生成元。诺特定理管不到它。
- 「时间平移也是一个${q\mapsto Q(q,s)}$这样的坐标变换。」它把整个运动在时间上挪动。生成元$\dot q$依赖速度，$L$也不是不变，而是差一个全导数$\dv{L}{t}$。
