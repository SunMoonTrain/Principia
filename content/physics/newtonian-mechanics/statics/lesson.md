---
id: physics.newtonian-mechanics.statics
title: |
  刚体的平衡
goal: |
  会用「合力为零、合力矩为零」解刚体的平衡问题。
prerequisites: [physics.newtonian-mechanics.fixed-axis-rotation, physics.newtonian-mechanics.friction]
minutes: 36
summary: |
  刚体静止要求外力之和为零，对任一点的力矩之和也为零。
status: reviewed
---

## 这一节要回答的问题

梯子靠在墙上，踩上最低的几级，稳稳当当。人慢慢往上爬，梯子没有挪过，地面也没有变滑。快到顶时，梯子脚却突然滑了出去。人是往上爬的，怎么会让下面打滑？

## 讲解

### 平衡条件

双手转方向盘，一只手推，一只手拉。两个:term[力]{id="physics.newtonian-mechanics.force"}（force）加起来是零，方向盘却转了起来。可见物体要保持静止，光是受的力加起来为零还不够。

::anchor{id="thm-equilibrium"}
定理：在:term[惯性系]{id="physics.newtonian-mechanics.inertial-frame"}（inertial frame）里，:term[刚体]{id="physics.newtonian-mechanics.rigid-body"}（rigid body）保持静止，:term[外力]{id="physics.newtonian-mechanics.external-force"}（external force）之和必须为零，外力对任一点的:term[力矩]{id="physics.newtonian-mechanics.torque"}（torque）之和也必须为零。

读法：力加起来是零，管的是整体不动。力矩加起来是零，管的是不转。两条缺一不可。

:::proof
**证明思路**：刚体静止，:term[质心]{id="physics.newtonian-mechanics.center-of-mass"}（center of mass）的:term[加速度]{id="physics.newtonian-mechanics.acceleration"}（acceleration）为零。由:term[质心运动定理]{id="physics.newtonian-mechanics.center-of-mass-theorem"}（center-of-mass theorem），外力之和为零。

对任一固定点，:term[角动量]{id="physics.newtonian-mechanics.angular-momentum"}（angular momentum）也一直是零。由[质点系的角动量守恒](lesson:physics.newtonian-mechanics.angular-momentum-systems#thm-system-angular-momentum)里的定理，外力矩之和为零。
:::

反过来，这两条也够用。设刚体原来静止，两条一直满足。这时质心不会动起来。在平面问题里，刚体绕质心的角动量$I_{\mathrm C}\omega$也一直是零，不会转起来。

边界情况：只知道两条满足，还断不定它静止。箱子不转动，匀速前进，外力之和、外力矩之和也都是零。

::anchor{id="thm-any-point"}
推论：外力之和为零时，外力对任意两点的力矩之和相等。

读法：力加起来是零，力矩就不管对谁算，都是同一个数。

:::proof
**证明思路**：设${\vb a=\overrightarrow{O'O}}$。第$i$个力的作用点，相对$O$的位置是$\vb r_i$。它相对$O'$的位置就是$\vb a+\vb r_i$。所以对$O'$的力矩之和是

$$
\sum_i(\vb a+\vb r_i)\times\vb F_i=\vb a\times\sum_i\vb F_i+\sum_i\vb r_i\times\vb F_i .
$$

外力之和为零时，右边第一项是零，剩下的正是对$O$的力矩之和。
:::

所以力矩可以对任意一点取。最方便的，是取在未知力的作用线上。它的:term[力臂]{id="physics.newtonian-mechanics.moment-arm"}（moment arm）是零，方程里就没有它。

所有力都在一个平面里时，独立的方程最多有三个。两个方向的力之和为零，是两个。对一点的力矩之和为零，是一个。

边界情况：方程就这么几个。未知的力比方程还多时会怎样，见第 8 题。

### 重心

物体的每一小块都受:term[重力]{id="physics.newtonian-mechanics.weight"}（weight）。算:term[力矩]{id="physics.newtonian-mechanics.torque"}时要一块一块地加，太麻烦。能不能用一个:term[力]{id="physics.newtonian-mechanics.force"}代替它们？

::anchor{id="def-center-of-gravity"}
重力对:term[刚体]{id="physics.newtonian-mechanics.rigid-body"}各部分的力矩之和，等于把总重力作用在相对刚体固定的某一点上产生的力矩，而且不论物体怎样摆放都成立，这一点叫作:term[重心]{id="physics.newtonian-mechanics.center-of-gravity"}（center of gravity）。:term[重力加速度]{id="physics.newtonian-mechanics.gravitational-acceleration"}（gravitational acceleration）处处相同时，重心就是:term[质心]{id="physics.newtonian-mechanics.center-of-mass"}。

读法：算重力的力矩时，好像全部重力都作用在重心上。

为什么是质心：$\vb g$处处相同，可以提到求和号外面，

$$
\sum_i\vb r_i\times m_i\vb g=\Bigl(\sum_im_i\vb r_i\Bigr)\times\vb g=\vb r_{\mathrm C}\times M\vb g .
$$

重心还能用实验找。用绳子吊起一个物体，静止时重心在吊点的正下方，否则重力对吊点有力矩。沿绳子的方向在物体上画一条线，换一个吊点再画一条，两条线的交点就是重心。

边界情况：

- 重心不一定在物体上。圆环的重心在环的中心，那里是空的。
- 物体大到各处的重力明显不同时，一般就找不到这样一个点，对各种摆法都管用。

### 杠杆

::anchor{id="def-lever"}
能绕一个固定点转动的硬棒叫作:term[杠杆]{id="physics.newtonian-mechanics.lever"}（lever），这个固定点叫作支点（fulcrum）。支点光滑，不计杠杆受的:term[重力]{id="physics.newtonian-mechanics.weight"}，另有两个:term[力]{id="physics.newtonian-mechanics.force"}使它往相反的方向转。这时它平衡的条件是$F_1l_1=F_2l_2$，$l_1$、$l_2$是两个力的:term[力臂]{id="physics.newtonian-mechanics.moment-arm"}。

读法：力臂长的那一边，用小力就够了。力臂长到几倍，力就只要几分之一。

为什么这样定义：撬棍、剪刀、跷跷板都是绕着一点转的，可以一起处理。对支点取:term[力矩]{id="physics.newtonian-mechanics.torque"}，支点的力不出现。平衡就是两个力的力矩大小相等、方向相反。

人用力的那一边力臂长，就能用小力撬起重物。反过来，费力却省距离，比如筷子。

边界情况：杠杆受的重力不能忽略时，还要算上它作用在:term[重心]{id="physics.newtonian-mechanics.center-of-gravity"}上的力矩。

## 几何图像

![靠在光滑竖直墙上的梯子，和墙成 θ 角。梯子受四个力：重力 G 作用在梯子中点，竖直向下；地面的支持力 N2 作用在下端，竖直向上，和 G 一样长；地面的静摩擦力 f 作用在下端，水平指向墙；墙的支持力 N1 作用在上端，水平离开墙，和 f 一样长，比 G 短得多](ladder.svg)

按例 2 的数画，${\theta=30^\circ}$，箭头的长短和:term[力]{id="physics.newtonian-mechanics.force"}的大小成正比。

- 竖直方向，:term[支持力]{id="physics.newtonian-mechanics.normal-force"}（normal force）$N_2$和:term[重力]{id="physics.newtonian-mechanics.weight"}$G$平衡。
- 水平方向，:term[静摩擦力]{id="physics.newtonian-mechanics.static-friction"}（static friction）$f$和墙的支持力$N_1$平衡。

再看转动。$N_1$和$f$组成一个:term[力偶]{id="physics.newtonian-mechanics.couple"}（couple），力小，隔得远。$N_2$和$G$组成另一个，力大，隔得近。两者的:term[力矩]{id="physics.newtonian-mechanics.torque"}抵消，梯子才不转。

## 例题

### 例 1　斜拉着的横杆

店铺的招牌常挂在墙上伸出的横杆上。设横杆均匀，长$1.2\,\mathrm m$，:term[质量]{id="physics.newtonian-mechanics.mass"}（mass）$4.0\,\mathrm{kg}$，保持水平。

它的一端用光滑的铰链（hinge）装在竖直的墙上。另一端用绳子斜拉到上方的墙上，绳子和杆成$30^\circ$角。有绳子的这一端还挂着$6.0\,\mathrm{kg}$的招牌。

$g$取$9.8\,\mathrm{m/s^2}$。绳子的:term[拉力]{id="physics.newtonian-mechanics.tension"}（tension）和铰链对杆的:term[力]{id="physics.newtonian-mechanics.force"}各是多少？

**为什么想到这么做**：铰链的力，大小、方向都不知道。对铰链取:term[力矩]{id="physics.newtonian-mechanics.torque"}，它就不出现，一个方程就解出拉力。再由水平、竖直方向的力之和为零，求铰链的力。杆受的:term[重力]{id="physics.newtonian-mechanics.weight"}作用在中点。

**推导**：对铰链取力矩，

$$
T\sin30^\circ\times1.2=4.0\times9.8\times0.6+6.0\times9.8\times1.2,\qquad T=156.8\,\mathrm N .
$$

铰链的力，水平分量是${H=T\cos30^\circ\approx136\,\mathrm N}$，指向离开墙的方向。竖直分量向上，是

$$
V=(4.0+6.0)\times9.8-T\sin30^\circ=19.6\,\mathrm N .
$$

合起来约$137\,\mathrm N$，并不沿着杆。

杆和招牌合起来只重$98\,\mathrm N$，绳子的拉力却是它的 1.6 倍。绳子和杆的夹角小，拉力的大部分都用来把杆往墙上压了。

### 例 2　靠墙的梯子

长$l$、:term[质量]{id="physics.newtonian-mechanics.mass"}$m$的均匀梯子靠在光滑的竖直墙上，下端放在粗糙的水平地面上。梯子和墙成$\theta$角静止。

地面对梯子的:term[摩擦力]{id="physics.newtonian-mechanics.friction"}（friction）多大？${\theta=30^\circ}$时，地面的:term[静摩擦因数]{id="physics.newtonian-mechanics.coefficient-of-static-friction"}（coefficient of static friction）$\mu_{\mathrm s}$至少要多大？

**为什么想到这么做**：梯子受的:term[重力]{id="physics.newtonian-mechanics.weight"}作用在中点。墙光滑，只有水平的:term[支持力]{id="physics.newtonian-mechanics.normal-force"}$N_1$。地面有支持力$N_2$和摩擦力$f$。对下端取:term[力矩]{id="physics.newtonian-mechanics.torque"}，$N_2$和$f$都不出现。

**推导**：竖直方向${N_2=mg}$，水平方向${f=N_1}$。对下端，

$$
N_1l\cos\theta=mg\cdot\frac l2\sin\theta,\qquad f=N_1=\frac12mg\tan\theta .
$$

不滑动要求${f\le\mu_{\mathrm s}N_2}$，就是${\mu_{\mathrm s}\ge\frac12\tan\theta}$。${\theta=30^\circ}$时约为$0.289$。梯子放得越斜，要的摩擦力越大。

再看开头那个往上爬的人。梯子很轻，质量不计。人的质量是$m'$，站在沿梯子离下端$s$处。

地面的支持力是$m'g$，和他爬到哪里无关。对下端取力矩，

$$
N_1l\cos\theta=m'g\,s\sin\theta,\qquad f=N_1=m'g\,\frac sl\tan\theta .
$$

人爬得越高，$s$越大，他的重力对下端的力矩越大。墙就得推得越用力，地面也得用同样大的摩擦力抵住。

可是地面最多只给得出$\mu_{\mathrm s}m'g$，这个数一直没有变。需要的一超过它，梯子脚就滑了出去。所以爬梯子时，要有人在下面扶住梯子脚。

## 常见误区

- 「:term[外力]{id="physics.newtonian-mechanics.external-force"}之和为零，物体就保持静止。」原来静止的物体，还要:term[力矩]{id="physics.newtonian-mechanics.torque"}之和为零。:term[力偶]{id="physics.newtonian-mechanics.couple"}的两个:term[力]{id="physics.newtonian-mechanics.force"}之和为零，却能让物体转起来。
- 「力矩一定要对支点或转轴取。」外力之和为零时，对哪一点取都一样。取在未知力最多的那一点，最省事。
- 「:term[重心]{id="physics.newtonian-mechanics.center-of-gravity"}一定在物体上。」弯成 U 形的铁丝，重心就在两臂之间的空处。
