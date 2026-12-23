---
id: physics.newtonian-mechanics.angular-momentum-systems
title: |
  质点系的角动量守恒
goal: |
  会把质点系的角动量分成质心部分和相对质心的部分，并用角动量守恒解题。
prerequisites: [physics.newtonian-mechanics.angular-momentum, physics.newtonian-mechanics.momentum-conservation, physics.newtonian-mechanics.work-energy]
minutes: 41
summary: |
  内力不改变总角动量；总角动量等于质心的部分加相对质心的部分。
status: reviewed
---

## 这一节要回答的问题

太空里静静漂着一只哑铃。一团油泥飞来，粘在它身上。

油泥要是打在杆的正中，哑铃就被带着往前漂。换一次，同样的油泥以同样的:term[速度]{id="physics.newtonian-mechanics.velocity"}（velocity）打在一端的球上。这次哑铃一边往前漂，一边翻跟头。

翻跟头也要:term[动能]{id="physics.newtonian-mechanics.kinetic-energy"}（kinetic energy）。第二次往前漂得会不会慢一些？

## 讲解

### 质点系的角动量定理

翻跟头的哑铃，两个球各有各的:term[角动量]{id="physics.newtonian-mechanics.angular-momentum"}（angular momentum）。要说整只哑铃转得怎样，就把它们加起来。

::anchor{id="def-system-angular-momentum"}
:term[质点系]{id="physics.newtonian-mechanics.system-of-particles"}（system of particles）里各个质点对同一点$O$的角动量之和$\vb L=\sum_i\vb r_i\times m_i\vb v_i$，叫作质点系对$O$的角动量。

读法：参考点选定一个，大家共用。每个质点各算各的，再按矢量相加。

为什么这样定义：和总:term[动量]{id="physics.newtonian-mechanics.momentum"}（momentum）一样，质点之间相互作用的效果，在求和时两两抵消。剩下的这个和，刻画的是质点系整体的转动。

边界情况：同一个质点系，对不同的点，角动量一般不同。总动量为零时比较特别，见第 5 题。

::anchor{id="thm-system-angular-momentum"}
定理：在:term[惯性系]{id="physics.newtonian-mechanics.inertial-frame"}（inertial frame）里，:term[内力]{id="physics.newtonian-mechanics.internal-force"}（internal force）都满足:term[牛顿第三定律]{id="physics.newtonian-mechanics.newtons-third-law"}（Newton's third law）时，对固定点$O$，质点系角动量的变化率等于所有:term[外力]{id="physics.newtonian-mechanics.external-force"}（external force）对$O$的:term[力矩]{id="physics.newtonian-mechanics.torque"}（torque）之和：$\dv{\vb L}t=\boldsymbol\tau_{\text{外}}$。

:::proof
**证明思路**：第$i$个质点受的外力记作$\vb F_i$，第$j$个质点对它的内力记作$\vb f_{ij}$。对每个质点用[力矩与角动量](lesson:physics.newtonian-mechanics.angular-momentum#thm-angular-momentum)里的定理，再相加：

$$
\dv{\vb L}t=\sum_i\vb r_i\times\vb F_i+\sum_{i\ne j}\vb r_i\times\vb f_{ij} .
$$

由牛顿第三定律，$\vb f_{ji}=-\vb f_{ij}$，两者又都在两个质点的连线上。所以一对内力的力矩之和是零：

$$
\vb r_i\times\vb f_{ij}+\vb r_j\times\vb f_{ji}=(\vb r_i-\vb r_j)\times\vb f_{ij}=\vb 0 .
$$

右边就只剩外力的力矩。
:::

读法：质点系里面怎样互相推拉，总角动量都不变。要改变它，得从外面来拧。

边界情况：运动的电荷之间，:term[力]{id="physics.newtonian-mechanics.force"}（force）一般不满足[牛顿第三定律](lesson:physics.newtonian-mechanics.newtons-laws#thm-third-law)。证明里的抵消就不成立，这个定理不能照搬。

::anchor{id="thm-system-conservation"}
推论：外力对$O$的力矩之和一直为零时，质点系对$O$的角动量不变，这就是质点系的:term[角动量守恒]{id="physics.newtonian-mechanics.conservation-of-angular-momentum"}（conservation of angular momentum）。

定理是矢量的等式，沿每个固定的方向都成立。所以外力矩只要沿某个方向的分量一直为零，角动量沿这个方向的分量就不变。

溜冰的人收拢手臂时，手臂和身体之间的力是内力。冰很滑，绕竖直方向的外力矩小得可以忽略，总角动量的竖直分量就不变。手臂离转轴近了，人只好转得更快。

### 角动量的分解

开头第二次的哑铃，既往前漂，又翻跟头。这两件事能不能分开算？

::anchor{id="thm-decomposition"}
定理：设:term[质点系]{id="physics.newtonian-mechanics.system-of-particles"}的总:term[质量]{id="physics.newtonian-mechanics.mass"}（mass）是$M$，:term[质心]{id="physics.newtonian-mechanics.center-of-mass"}（center of mass）的位置和:term[速度]{id="physics.newtonian-mechanics.velocity"}是$\vb r_{\mathrm C}$、$\vb v_{\mathrm C}$，第$i$个质点相对质心的位置和速度是$\vb r_i'=\vb r_i-\vb r_{\mathrm C}$、$\vb v_i'=\vb v_i-\vb v_{\mathrm C}$。则质点系对$O$的:term[角动量]{id="physics.newtonian-mechanics.angular-momentum"}$\vb L=\vb r_{\mathrm C}\times M\vb v_{\mathrm C}+\vb L'$，其中$\vb L'=\sum_i\vb r_i'\times m_i\vb v_i'$叫作对质心的角动量。

读法：总角动量分成两份。第一份好像把全部质量集中在质心，跟着质心走。第二份只看各质点相对质心怎样动。

:::proof
**证明思路**：把${\vb r_i=\vb r_{\mathrm C}+\vb r_i'}$和${\vb v_i=\vb v_{\mathrm C}+\vb v_i'}$代入角动量的定义，展开得四项：

$$
\vb L=\vb r_{\mathrm C}\times M\vb v_{\mathrm C}+\vb r_{\mathrm C}\times\sum_im_i\vb v_i'+\Bigl(\sum_im_i\vb r_i'\Bigr)\times\vb v_{\mathrm C}+\vb L' .
$$

由质心的定义，${\sum_im_i\vb r_i'=\vb 0}$。对时间求导，又有${\sum_im_i\vb v_i'=\vb 0}$。所以中间两项都是零。
:::

例如对太阳中心来说，地球公转的角动量是第一份，自转的角动量是第二份。

边界情况：第二份的参考点是质心，和$O$选在哪里无关。换一个$O$，会变的只有第一份。

### 对质心的角动量定理

::anchor{id="thm-cm-torque"}
定理：在:term[惯性系]{id="physics.newtonian-mechanics.inertial-frame"}里，:term[内力]{id="physics.newtonian-mechanics.internal-force"}都满足:term[牛顿第三定律]{id="physics.newtonian-mechanics.newtons-third-law"}时，不论:term[质心]{id="physics.newtonian-mechanics.center-of-mass"}是否加速，对质心的:term[角动量]{id="physics.newtonian-mechanics.angular-momentum"}的变化率都等于:term[外力]{id="physics.newtonian-mechanics.external-force"}对质心的:term[力矩]{id="physics.newtonian-mechanics.torque"}之和：$\dv{\vb L'}t=\sum_i\vb r_i'\times\vb F_i$。

读法：要知道绕质心的转动怎样变，只看外力对质心的力矩。质心自己在怎样动，不用管。

:::proof
**证明思路**：把角动量的分解代入对固定点$O$的角动量定理：

$$
\dv{}t(\vb r_{\mathrm C}\times M\vb v_{\mathrm C})+\dv{\vb L'}t=\vb r_{\mathrm C}\times\vb F_{\text{外}}+\sum_i\vb r_i'\times\vb F_i .
$$

左边第一项求导，得到${\vb v_{\mathrm C}\times M\vb v_{\mathrm C}+\vb r_{\mathrm C}\times M\vb a_{\mathrm C}}$。前一个叉积（cross product）的两个矢量平行，是零。

由[质心与动量守恒](lesson:physics.newtonian-mechanics.momentum-conservation#thm-cm-motion)里的:term[质心运动定理]{id="physics.newtonian-mechanics.center-of-mass-theorem"}（center-of-mass theorem），${M\vb a_{\mathrm C}=\vb F_{\text{外}}}$。后一个叉积就和右边第一项消去，剩下的正是要证的。
:::

所以质心的运动和绕质心的转动可以分开处理：

- 质心像一个受全部外力的质点那样运动。
- 绕质心的转动，只由外力对质心的力矩决定。

边界情况：参考点换成别的加速运动的点，一般就不能这样写，会多出一项。

:term[动能]{id="physics.newtonian-mechanics.kinetic-energy"}也能这样分成两部分，见[质心系](lesson:physics.newtonian-mechanics.center-of-mass-frame)里的:term[柯尼希定理]{id="physics.newtonian-mechanics.koenigs-theorem"}（König's theorem）。

## 几何图像

![太空里一边前进一边转动的哑铃，大球的质量是小球的两倍。图里是相等时间间隔的四个位置：质心 C 沿直线匀速前进，哑铃绕 C 匀速转动。第三个位置上标出了从固定点 O 到质心的 rC、质心的速度 vC 和大球相对质心的位置 r1′](dumbbell.svg)

哑铃不受:term[外力]{id="physics.newtonian-mechanics.external-force"}，大球的:term[质量]{id="physics.newtonian-mechanics.mass"}是小球的两倍。:term[质心]{id="physics.newtonian-mechanics.center-of-mass"}$C$沿直线匀速前进，哑铃绕$C$匀速转动。

对固定点$O$，总:term[角动量]{id="physics.newtonian-mechanics.angular-momentum"}的两份各自不变：

- $\vb r_{\mathrm C}\times M\vb v_{\mathrm C}$好像全部质量集中在$C$。$\vb r_{\mathrm C}$只沿着$\vb v_{\mathrm C}$的方向变，叉积不变。
- $\vb L'$只看两个球绕$C$的转动。没有外力矩，它也不变。

## 例题

### 例 1　拉近的宇航员

太空中，两个宇航员各抓着绳子的一端，绕绳子的中点转动。两人的:term[质量]{id="physics.newtonian-mechanics.mass"}都是$70\,\mathrm{kg}$，:term[速率]{id="physics.newtonian-mechanics.speed"}（speed）都是$2.0\,\mathrm{m/s}$。绳子长$10\,\mathrm m$，质量不计，人当作质点。

两人沿绳子把彼此拉近，拉到相距$5.0\,\mathrm m$就停手，抓紧绳子接着转。这时各自的速率是多少？两人一共做了多少:term[功]{id="physics.newtonian-mechanics.work"}（work）？

**为什么想到这么做**：两人之间的作用沿着绳子，是:term[内力]{id="physics.newtonian-mechanics.internal-force"}，又没有:term[外力]{id="physics.newtonian-mechanics.external-force"}。:term[质心]{id="physics.newtonian-mechanics.center-of-mass"}就是绳子的中点，一直不动，两人对中点的总:term[角动量]{id="physics.newtonian-mechanics.angular-momentum"}守恒。拉近以前和停手以后，两人的:term[速度]{id="physics.newtonian-mechanics.velocity"}都垂直于绳子，角动量好算。

**推导**：设停手以后的速率是$v'$，前后的总角动量相等：

$$
2\times70\times5.0\times2.0=2\times70\times2.5\times v' .
$$

所以${v'=4.0\,\mathrm{m/s}}$，转得更快了。

总:term[动能]{id="physics.newtonian-mechanics.kinetic-energy"}原来是${2\times\frac12\times70\times2.0^2=280\,\mathrm J}$，后来是$1120\,\mathrm J$。增加的$840\,\mathrm J$，是两人拉绳时肌肉做的功。

两人是对着中点拉的，怎么会跑得更快？因为拉近的时候，人也在往里走，拉他的力就做了正功。内力改变不了总角动量，却可以做功。

### 例 2　撞上哑铃的油泥

太空中静止着一个哑铃，一根长$1.0\,\mathrm m$的轻杆，两端各装一个$1.0\,\mathrm{kg}$的小球。一团$0.50\,\mathrm{kg}$的油泥以$6.0\,\mathrm{m/s}$的:term[速度]{id="physics.newtonian-mechanics.velocity"}垂直于杆飞来，撞上一端的小球并粘在上面。球和油泥都当作质点。

之后整体的:term[质心]{id="physics.newtonian-mechanics.center-of-mass"}怎样运动？绕质心转动的:term[角速度]{id="physics.newtonian-mechanics.angular-velocity"}（angular velocity）是多少？

**为什么想到这么做**：把油泥和哑铃合起来看，撞击时只有:term[内力]{id="physics.newtonian-mechanics.internal-force"}。总:term[动量]{id="physics.newtonian-mechanics.momentum"}守恒，由它定出质心的速度。

总:term[角动量]{id="physics.newtonian-mechanics.angular-momentum"}也守恒，参考点取撞击时质心所在的那一点最方便。这时${\vb r_{\mathrm C}=\vb 0}$，总角动量就是对质心的角动量。

**推导**：质心的速度沿油泥原来的方向，大小是

$$
v_{\mathrm C}=\frac{0.50\times6.0}{2.5}=1.2\,\mathrm{m/s} .
$$

粘上以后，一端是$1.5\,\mathrm{kg}$，另一端是$1.0\,\mathrm{kg}$。质心离油泥那端$0.40\,\mathrm m$，离另一端$0.60\,\mathrm m$。撞前只有油泥在动，对这一点的角动量是

$$
0.50\times6.0\times0.40=1.2\,\mathrm{kg\cdot m^2/s} .
$$

撞后两端绕质心以同一个角速度$\omega$转，角动量是

$$
(1.5\times0.40^2+1.0\times0.60^2)\,\omega=(0.60\,\mathrm{kg\cdot m^2})\,\omega .
$$

两者相等，所以${\omega=2.0\,\mathrm{rad/s}}$，大约 3 秒翻一个跟头。之后没有:term[外力]{id="physics.newtonian-mechanics.external-force"}，质心一直以$1.2\,\mathrm{m/s}$匀速前进，哑铃绕质心匀速转动。

现在回答开头的问题。油泥打在杆的正中时，带来的动量一样多，总:term[质量]{id="physics.newtonian-mechanics.mass"}也一样，质心的速度还是$1.2\,\mathrm{m/s}$。油泥正对着质心飞来，对质心没有角动量，哑铃就不转。所以两次往前漂得一样快，翻跟头没有让它慢下来。

翻跟头的:term[动能]{id="physics.newtonian-mechanics.kinetic-energy"}从哪里来？油泥粘上去时，有一部分动能变成了热。打在一端时，变成热的那部分少一些，省下的就是转动的动能。

## 常见误区

- 「两个人互相一拉，:term[内力]{id="physics.newtonian-mechanics.internal-force"}做了:term[功]{id="physics.newtonian-mechanics.work"}，总:term[角动量]{id="physics.newtonian-mechanics.angular-momentum"}也就变了。」内力做功，改变的是:term[动能]{id="physics.newtonian-mechanics.kinetic-energy"}。一对内力等大反向、在同一条直线上，:term[力矩]{id="physics.newtonian-mechanics.torque"}之和为零，总角动量不变。
- 「:term[质点系]{id="physics.newtonian-mechanics.system-of-particles"}的:term[角动量守恒]{id="physics.newtonian-mechanics.conservation-of-angular-momentum"}，转动的:term[角速度]{id="physics.newtonian-mechanics.angular-velocity"}也就不变。」:term[质量]{id="physics.newtonian-mechanics.mass"}的分布会变。例 1 里两人拉近以后，总角动量不变，角速度却变大了。
- 「参考点在加速，就一定不能用角动量定理。」:term[质心]{id="physics.newtonian-mechanics.center-of-mass"}是例外。不论质心是否加速，对质心的角动量的变化率都等于:term[外力]{id="physics.newtonian-mechanics.external-force"}对质心的力矩之和。
