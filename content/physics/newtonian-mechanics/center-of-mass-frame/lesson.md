---
id: physics.newtonian-mechanics.center-of-mass-frame
title: |
  质心系
goal: |
  会把质点系的动能分成质心的动能和相对质心的动能，并在质心系里分析碰撞。
prerequisites: [physics.newtonian-mechanics.collisions]
minutes: 30
summary: |
  动能等于质心的动能加质心系里的动能，碰撞能改变的只有后者。
status: reviewed
---

## 这一节要回答的问题

两辆同样的车各以$15\,\mathrm{m/s}$迎面相撞。另一次，一辆车以$30\,\mathrm{m/s}$撞上停着的另一辆。算一算，第二次撞击前的总:term[动能]{id="physics.newtonian-mechanics.kinetic-energy"}（kinetic energy）是第一次的两倍，它也撞得更狠吗？

台球斜着撞上静止的球，两个球朝不同的方向飞开，看起来没有什么规律。换一个:term[参考系]{id="physics.newtonian-mechanics.reference-frame"}（reference frame），碰撞能不能变得简单些？

## 讲解

### 质心系

::anchor{id="def-cm-frame"}
原点随:term[质心]{id="physics.newtonian-mechanics.center-of-mass"}（center of mass）运动、坐标轴方向不变的:term[参考系]{id="physics.newtonian-mechanics.reference-frame"}，叫作:term[质心系]{id="physics.newtonian-mechanics.center-of-mass-frame"}（center-of-mass frame）。在质心系里，:term[质点系]{id="physics.newtonian-mechanics.system-of-particles"}（system of particles）的总:term[动量]{id="physics.newtonian-mechanics.momentum"}（momentum）为零。

读法：跟着质心一起走，看到的各个质点怎样动。

为什么总动量为零：总动量等于总:term[质量]{id="physics.newtonian-mechanics.mass"}（mass）乘质心的:term[速度]{id="physics.newtonian-mechanics.velocity"}（velocity）。在质心系里，质心不动。

为什么这样定义：两个物体的动量在质心系里总是等大反向，碰撞看起来最对称。:term[外力]{id="physics.newtonian-mechanics.external-force"}（external force）之和为零时，质心做匀速直线运动或者静止。所以质心系相对:term[惯性系]{id="physics.newtonian-mechanics.inertial-frame"}（inertial frame）匀速平动，它也是惯性系。

边界情况：外力之和不为零时，质心在加速，质心系就不是惯性系了。见[平动加速参考系与惯性力](lesson:physics.newtonian-mechanics.accelerating-frames)。

### 柯尼希定理

::anchor{id="thm-koenig"}
定理（:term[柯尼希定理]{id="physics.newtonian-mechanics.koenigs-theorem"}，König's theorem）：:term[质点系]{id="physics.newtonian-mechanics.system-of-particles"}的总:term[动能]{id="physics.newtonian-mechanics.kinetic-energy"}等于:term[质心]{id="physics.newtonian-mechanics.center-of-mass"}的动能$\frac12Mv_{\mathrm C}^2$加上它在:term[质心系]{id="physics.newtonian-mechanics.center-of-mass-frame"}里的动能$K'$，即${K=\frac12Mv_{\mathrm C}^2+K'}$。这里$M$是总:term[质量]{id="physics.newtonian-mechanics.mass"}，$\vb v_{\mathrm C}$是质心的:term[速度]{id="physics.newtonian-mechanics.velocity"}。

读法：总动能分成两份。一份属于整体往前走，另一份属于各部分之间的相对运动。

:::proof
**证明思路**：由:term[伽利略变换]{id="physics.newtonian-mechanics.galilean-transformation"}（Galilean transformation），第$i$个质点的速度是${\vb v_i=\vb v_{\mathrm C}+\vb u_i}$，$\vb u_i$是它在质心系里的速度。代入${K=\sum\frac12m_iv_i^2}$展开：

$$
K=\frac12Mv_{\mathrm C}^2+\vb v_{\mathrm C}\cdot\sum m_i\vb u_i+\sum\frac12m_iu_i^2 .
$$

质心系里总:term[动量]{id="physics.newtonian-mechanics.momentum"}为零，所以中间的交叉项是零。剩下的两项正是定理。
:::

再看两个质点。由质心的定义，

$$
\vb u_1=\frac{m_2}{m_1+m_2}(\vb v_1-\vb v_2),\qquad \vb u_2=-\frac{m_1}{m_1+m_2}(\vb v_1-\vb v_2) .
$$

代入，得

$$
K'=\frac{m_1m_2}{2(m_1+m_2)}|\vb v_1-\vb v_2|^2 .
$$

它只和两个质量、相对速度有关。

碰撞时，:term[外力]{id="physics.newtonian-mechanics.external-force"}的:term[冲量]{id="physics.newtonian-mechanics.impulse"}（impulse）可以忽略，$\vb v_{\mathrm C}$不变，质心的动能也就不变。所以碰撞能改变的只有$K'$。

:term[完全非弹性碰撞]{id="physics.newtonian-mechanics.perfectly-inelastic-collision"}（perfectly inelastic collision）后，两者在质心系里都静止，$K'$全部损失。[碰撞](lesson:physics.newtonian-mechanics.collisions#thm-perfectly-inelastic)里的$\Delta K$就是这样来的。动能不会是负的，$K'$最多减到零，所以这也是能损失的最多的动能。

### 在质心系里看碰撞

::anchor{id="thm-cm-collision"}
定理：两个物体发生:term[弹性碰撞]{id="physics.newtonian-mechanics.elastic-collision"}（elastic collision），:term[外力]{id="physics.newtonian-mechanics.external-force"}的:term[冲量]{id="physics.newtonian-mechanics.impulse"}可以忽略。在:term[质心系]{id="physics.newtonian-mechanics.center-of-mass-frame"}里看，每个物体碰后的:term[速率]{id="physics.newtonian-mechanics.speed"}（speed）和碰前相同，两者的:term[速度]{id="physics.newtonian-mechanics.velocity"}一起转过同一个角度，仍然方向相反。一维时速度反向，换回原来的:term[参考系]{id="physics.newtonian-mechanics.reference-frame"}就是${v'=2v_{\mathrm C}-v}$。

读法：在质心系里，弹性碰撞只是把两个速度的方向转一转，快慢都不变。

:::proof
**证明思路**：质心系里碰撞前后，总:term[动量]{id="physics.newtonian-mechanics.momentum"}都为零，两个物体的动量等大反向。大小记为$p$，则

$$
K'=\frac{p^2}{2m_1}+\frac{p^2}{2m_2} .
$$

弹性碰撞前后$K$不变，:term[质心]{id="physics.newtonian-mechanics.center-of-mass"}的:term[动能]{id="physics.newtonian-mechanics.kinetic-energy"}也不变，所以$K'$不变。$p$也就不变，每个物体的速率都不变。

一维时，速度不变就等于没有碰，只能反向，${u'=-u}$。于是${v'=v_{\mathrm C}+u'=2v_{\mathrm C}-v}$，这就是[碰撞](lesson:physics.newtonian-mechanics.collisions#thm-elastic-1d)里的末速度公式。
:::

边界情况：斜着撞时，转过多大的角，定理没有说。它由两个物体怎样错开着撞上决定，光靠动量和动能算不出来。

## 几何图像

![两幅图看两个质量相等的球的弹性碰撞。左图是质心系：碰前两个球以大小相等的速度 u 沿水平线相向而行；碰后两个球仍以速率 u 背向飞开，速度方向转过了同一个角度，仍在一条直线上。右图是原来的参考系里的速度图：从原点 O 画出撞上去的球原来的速度 v1，它的中点是质心速度 vC 的末端；以这一点为圆心、u 为半径画一个圆，它经过 O 和 v1 的末端；碰后两个球的速度 v1′、v2′ 从 O 指向圆上一条直径的两端，两者互相垂直](cm-frame.svg)

左图：:term[质心系]{id="physics.newtonian-mechanics.center-of-mass-frame"}里，两个:term[质量]{id="physics.newtonian-mechanics.mass"}相等的球碰撞前后:term[速率]{id="physics.newtonian-mechanics.speed"}都是$u$，只是方向转了。

右图：被撞的球原来静止，所以${\vb v_{\mathrm C}=\frac12\vb v_1}$，${u=\frac12v_1}$。碰后的两个:term[速度]{id="physics.newtonian-mechanics.velocity"}是$\vb v_{\mathrm C}$加上、减去同一个长为$u$的矢量，从$O$指向圆的一条直径的两端。

$O$也在圆上，直径所对的圆周角是直角。所以只要不是正碰，碰后两个球的速度就互相垂直。斜着飞开的台球，原来有这样的规律。

## 例题

### 例 1　两种撞法

两辆:term[质量]{id="physics.newtonian-mechanics.mass"}都是$1000\,\mathrm{kg}$的车。一种情况是各以$15\,\mathrm{m/s}$迎面相撞，另一种是一辆以$30\,\mathrm{m/s}$撞上停着的另一辆。两种情况下，两车都卡在一起。各损失多少:term[动能]{id="physics.newtonian-mechanics.kinetic-energy"}？

**为什么想到这么做**：由:term[柯尼希定理]{id="physics.newtonian-mechanics.koenigs-theorem"}，卡在一起以后$K'$全部损失。$K'$只和质量、:term[相对速度]{id="physics.newtonian-mechanics.velocity"}有关，两种情况的相对速度都是$30\,\mathrm{m/s}$。

**推导**：两种情况都是

$$
K'=\frac{1000\times1000}{2\times2000}\times30^2\,\mathrm J=2.25\times10^5\,\mathrm J ,
$$

损失的动能一样多。

- 迎面相撞：:term[质心]{id="physics.newtonian-mechanics.center-of-mass"}静止，原来的动能就是这么多，全部损失。
- 撞上停着的车：质心以$15\,\mathrm{m/s}$运动，原来的动能是$4.5\times10^5\,\mathrm J$，只损失一半。另一半是质心的动能，碰后两车带着它一起往前滑。

第二种撞法多出来的动能，没有用在撞击上。两种撞法损失的动能一样，车的变形也差不多，撞得一样狠。每辆车的速度也都改变了$15\,\mathrm{m/s}$。

### 例 2　台球的斜碰

台球以$4.0\,\mathrm{m/s}$斜着撞上一个静止的同样的球，碰撞是:term[弹性碰撞]{id="physics.newtonian-mechanics.elastic-collision"}，球的转动不计。撞上去的球偏离原来的方向$30^\circ$。碰后两个球的:term[速率]{id="physics.newtonian-mechanics.speed"}各是多少，被撞的球朝哪个方向运动？

**为什么想到这么做**：由几何图像，:term[质量]{id="physics.newtonian-mechanics.mass"}相等、被撞的球原来静止时，碰后两个:term[速度]{id="physics.newtonian-mechanics.velocity"}互相垂直。两个速度相加又等于原来的速度，构成一个直角三角形。

**推导**：质量相等，:term[动量守恒]{id="physics.newtonian-mechanics.conservation-of-momentum"}（conservation of momentum）给出${\vb v_1=\vb v_1'+\vb v_2'}$。直角三角形的斜边是$4.0\,\mathrm{m/s}$，所以

$$
v_1'=4.0\cos30^\circ\,\mathrm{m/s}\approx3.46\,\mathrm{m/s} ,
$$

$$
v_2'=4.0\sin30^\circ\,\mathrm{m/s}=2.0\,\mathrm{m/s} .
$$

被撞的球在原方向的另一侧，偏离$60^\circ$。两个球里，偏离原方向少的那个跑得快。

验算：${3.46^2+2.0^2\approx16}$，:term[动能]{id="physics.newtonian-mechanics.kinetic-energy"}守恒。

不用:term[质心系]{id="physics.newtonian-mechanics.center-of-mass-frame"}也能看出垂直。动能守恒给出${v_1^2=v_1'^2+v_2'^2}$，正是勾股定理。

## 常见误区

- 「:term[质心系]{id="physics.newtonian-mechanics.center-of-mass-frame"}里的:term[动能]{id="physics.newtonian-mechanics.kinetic-energy"}和原来:term[参考系]{id="physics.newtonian-mechanics.reference-frame"}里的一样。」两者差了:term[质心]{id="physics.newtonian-mechanics.center-of-mass"}的动能$\frac12Mv_{\mathrm C}^2$，只有质心静止时才相等。
- 「:term[质量]{id="physics.newtonian-mechanics.mass"}相等的两个球发生:term[弹性碰撞]{id="physics.newtonian-mechanics.elastic-collision"}，总是互相垂直地飞开。」要求被撞的球原来静止。就算这样，正碰时撞上去的球停了下来，也谈不上夹角。
- 「:term[完全非弹性碰撞]{id="physics.newtonian-mechanics.perfectly-inelastic-collision"}后，系统的动能全部损失了。」损失的只是$K'$，质心的动能留了下来。例 1 里撞上停着的车，就留下了一半。
