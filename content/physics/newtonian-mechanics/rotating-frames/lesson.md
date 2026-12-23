---
id: physics.newtonian-mechanics.rotating-frames
title: |
  转动参考系：离心力与科里奥利力
goal: |
  会写出转动参考系里的离心力和科里奥利力，并用它们分析转盘上物体的运动。
prerequisites: [physics.newtonian-mechanics.accelerating-frames, physics.newtonian-mechanics.circular-dynamics, math.linear-algebra.cross-product]
minutes: 40
summary: |
  在以$\boldsymbol\omega$转动的参考系里，要加上离心力${-m\boldsymbol\omega\times(\boldsymbol\omega\times\vb r')}$和科里奥利力$-2m\boldsymbol\omega\times\vb v'$。
status: reviewed
---

## 这一节要回答的问题

旋转木马转着，你坐在上面，把球朝正对面的同伴直直地抛过去。球飞到半路，却拐向一边。没有谁碰过它，是什么把它推歪了？

再坐上一把飞快转动的转椅，人又觉得在被往外甩。往外拉他的:term[力]{id="physics.newtonian-mechanics.force"}（force），又是谁施加的？

## 讲解

### 角速度矢量

转盘上各点转得一样快，跑得却不一样快，方向也各不相同。有一个办法，能用一个式子说清每一点怎样动。

::anchor{id="def-angular-velocity-vector"}
:term[参考系]{id="physics.newtonian-mechanics.reference-frame"}（reference frame）绕一根固定的轴转动，:term[角速度]{id="physics.newtonian-mechanics.angular-velocity"}（angular velocity）是$\omega$时，把它写成矢量$\boldsymbol\omega$：大小是$|\omega|$，方向沿转轴，按右手定则（right-hand rule）确定，右手四指顺着转动的方向弯曲，拇指的指向就是$\boldsymbol\omega$的方向。这个矢量叫作:term[角速度矢量]{id="physics.newtonian-mechanics.angular-velocity-vector"}（angular velocity vector）。

读法：箭头立在转轴上，长短说转得多快，指向说往哪边转。从上往下看逆时针转动时，箭头朝上。

为什么这样定义：这样写，每一点的:term[速度]{id="physics.newtonian-mechanics.velocity"}（velocity）就是一个叉积（cross product）。取固定在转动的参考系里的一点，它相对轴上某一点的位置是$\vb r$。$\vb r$和$\boldsymbol\omega$的夹角记作$\alpha$。这一点到转轴的距离就是${\rho=r\sin\alpha}$。

这一点绕轴做圆周运动，:term[速率]{id="physics.newtonian-mechanics.speed"}（speed）是$|\omega|\rho$。叉积$\boldsymbol\omega\times\vb r$的大小是$|\omega|r\sin\alpha$，正好相等。它又垂直于转轴和$\vb r$，指向这一点前进的方向。所以速度就是$\boldsymbol\omega\times\vb r$。

边界情况：转轴上的点，$\vb r$平行于$\boldsymbol\omega$，叉积是零，这一点不动。

### 矢量在两个参考系里的变化率

::anchor{id="def-rotating-frame"}
相对:term[惯性系]{id="physics.newtonian-mechanics.inertial-frame"}（inertial frame）绕一根固定的轴转动的:term[参考系]{id="physics.newtonian-mechanics.reference-frame"}，叫作:term[转动参考系]{id="physics.newtonian-mechanics.rotating-frame"}（rotating frame）。

读法：站在转盘上、把转盘当作不动的人，用的就是它。

为什么这样定义：转盘、旋转木马、自转的地球，都是这样的参考系。除了转轴上的点，它里面的点都在做圆周运动，有:term[加速度]{id="physics.newtonian-mechanics.acceleration"}（acceleration）。所以它是:term[非惯性系]{id="physics.newtonian-mechanics.noninertial-frame"}（non-inertial frame）。

各处的加速度还不一样。[平动加速参考系与惯性力](lesson:physics.newtonian-mechanics.accelerating-frames)里那种处处朝同一个方向的:term[惯性力]{id="physics.newtonian-mechanics.inertial-force"}（inertial force），在这里就不够用了。

边界情况：${\boldsymbol\omega=\vb 0}$时，它相对惯性系静止，自己也是惯性系。

::anchor{id="thm-rotating-derivative"}
定理：转动参考系$S'$绕惯性系$S$里一根固定的轴转动，:term[角速度矢量]{id="physics.newtonian-mechanics.angular-velocity-vector"}是$\boldsymbol\omega$（大小可以随时间变化）。同一个矢量$\vb A$在$S$里看的变化率，和在$S'$里看的变化率相差$\boldsymbol\omega\times\vb A$：$\Bigl(\dv{\vb A}t\Bigr)_S=\Bigl(\dv{\vb A}t\Bigr)_{S'}+\boldsymbol\omega\times\vb A$。

:::proof
**证明思路**：取三个互相垂直、固定在$S'$里的单位矢量$\vb e_i'$，把$\vb A$写成

$$
\vb A=A_1'\vb e_1'+A_2'\vb e_2'+A_3'\vb e_3' .
$$

在$S'$里看，这三个矢量都不变，$\vb A$的变化率就是$\sum_i\dv{A_i'}t\vb e_i'$。

在$S$里看，$\vb e_i'$跟着转。把它的起点放在转轴上，末端就是固定在$S'$里的点。由上面的结论，${\dv{\vb e_i'}t=\boldsymbol\omega\times\vb e_i'}$。

用乘积法则（product rule）求导，多出来的一项是

$$
\sum_iA_i'\,\boldsymbol\omega\times\vb e_i'=\boldsymbol\omega\times\vb A .
$$
:::

读法：在转盘上看不动的箭头，在地面上看却跟着转盘在转。$\boldsymbol\omega\times\vb A$就是跟着转的这一份。

固定在$S'$里的矢量，在$S$里的变化率就只剩$\boldsymbol\omega\times\vb A$。分析力学的[欧拉方程与自由刚体](lesson:physics.analytical-mechanics.euler-equations)用的正是这个关系。

### 转动参考系里的牛顿第二定律

::anchor{id="thm-rotating-newton"}
定理：$S$是:term[惯性系]{id="physics.newtonian-mechanics.inertial-frame"}，$S'$绕过$S$的原点的固定轴以不变的$\boldsymbol\omega$转动，两个:term[参考系]{id="physics.newtonian-mechanics.reference-frame"}的原点重合。质点在$S'$里的位置、:term[速度]{id="physics.newtonian-mechanics.velocity"}、:term[加速度]{id="physics.newtonian-mechanics.acceleration"}记作$\vb r'$、$\vb v'$、$\vb a'$，则在$S'$里${m\vb a'=\vb F-2m\boldsymbol\omega\times\vb v'-m\boldsymbol\omega\times(\boldsymbol\omega\times\vb r')}$，$\vb F$是质点受的真实的:term[力]{id="physics.newtonian-mechanics.force"}的:term[合力]{id="physics.newtonian-mechanics.net-force"}（net force）。

:::proof
**证明思路**：用两个参考系里变化率的关系。先用在位置矢量上，${\vb v=\vb v'+\boldsymbol\omega\times\vb r'}$。对$\vb v$再用一次，

$$
\vb a=\Bigl(\dv{\vb v}t\Bigr)_{S'}+\boldsymbol\omega\times\vb v .
$$

$\boldsymbol\omega$不变，所以${\Bigl(\dv{\vb v}t\Bigr)_{S'}=\vb a'+\boldsymbol\omega\times\vb v'}$。代进去，

$$
\vb a=\vb a'+2\boldsymbol\omega\times\vb v'+\boldsymbol\omega\times(\boldsymbol\omega\times\vb r') .
$$

再代入惯性系里的${m\vb a=\vb F}$，移项就得到结论。
:::

读法：在转盘上照用:term[牛顿第二定律]{id="physics.newtonian-mechanics.newtons-second-law"}（Newton's second law），只要在真实的力之外再加两项。对给定的物体和转盘，一项只看物体在哪里，另一项只看它相对转盘怎样动。

边界情况：转盘正在加速或减速时，$\boldsymbol\omega$在变，还要再多加一项。这一节只讲匀速转动的。

### 离心力和科里奥利力

::anchor{id="def-centrifugal-force"}
$-m\boldsymbol\omega\times(\boldsymbol\omega\times\vb r')$叫作:term[离心力]{id="physics.newtonian-mechanics.centrifugal-force"}（centrifugal force）。它背离转轴，大小是$m\omega^2\rho$，$\rho$是质点到转轴的距离。

读法：离轴越远，转得越快，被往外拉得越厉害。

为什么这样定义：设想固定在$S'$里、和质点同在一处的一点。它绕轴做圆周运动，$\boldsymbol\omega\times(\boldsymbol\omega\times\vb r')$就是它的:term[向心加速度]{id="physics.newtonian-mechanics.centripetal-acceleration"}（centripetal acceleration），指向转轴。前面带上负号，就背离转轴。

一个物体相对$S'$静止时，真实的:term[力]{id="physics.newtonian-mechanics.force"}要和离心力平衡。换到:term[惯性系]{id="physics.newtonian-mechanics.inertial-frame"}里看，没有离心力，这些真实的力合起来，正是它跟着转圈所需的:term[向心力]{id="physics.newtonian-mechanics.centripetal-force"}（centripetal force）。

边界情况有两种：

- 离心力只在:term[转动参考系]{id="physics.newtonian-mechanics.rotating-frame"}里出现。在惯性系里分析圆周运动时，不能加它（见[圆周运动的动力学](lesson:physics.newtonian-mechanics.circular-dynamics)）。
- 转轴上的物体不受离心力。

::anchor{id="def-coriolis-force"}
$-2m\boldsymbol\omega\times\vb v'$叫作:term[科里奥利力]{id="physics.newtonian-mechanics.coriolis-force"}（Coriolis force）。

读法：只要物体相对转盘在动，方向又不沿着转轴，就多受一个往旁边推的力。动得越快，推得越厉害。

为什么这样定义：物体相对$S'$运动时，单靠离心力解释不了它的轨迹。从上往下看逆时针转动时，$\boldsymbol\omega$向上。沿盘面运动的物体，受的科里奥利力总指向它前进方向的右边。

只看科里奥利力，轨迹就向右弯。真实的轨迹还要看离心力和别的力。

科里奥利力垂直于$\vb v'$，只改变运动的方向，不改变:term[速率]{id="physics.newtonian-mechanics.speed"}。

边界情况：相对$S'$静止，或者沿着转轴运动时，它是零。

离心力和科里奥利力都来自:term[参考系]{id="physics.newtonian-mechanics.reference-frame"}的转动。它们和:term[质量]{id="physics.newtonian-mechanics.mass"}（mass）成正比，不是哪个物体施加的，也就没有反作用力。所以它们都是:term[惯性力]{id="physics.newtonian-mechanics.inertial-force"}。

开头的两个问题有了答案。把抛出去的球推歪的，是科里奥利力。把转椅上的人往外甩的，是离心力。找不到谁在推，因为本来就没有谁，它们只是转动着的人看到的样子。

## 几何图像

![光滑转盘从上往下看逆时针转动，冰球从中心沿半径滑出，滑到盘边时转盘正好转过四分之一圈。左图在地面上看：冰球沿直线匀速前进，五个点是相等时间间隔的位置，盘上画的一条半径跟着转到了上方。右图在转盘上看：那条半径不动，冰球的轨迹是一条向右弯的螺线，中间一点画出了指向前进方向右边的科里奥利力](turntable.svg)

盘面光滑，冰球在水平方向不受真实的:term[力]{id="physics.newtonian-mechanics.force"}。在地面上看，它沿直线匀速滑出。

在转盘上看，它离中心越来越远，同时相对转盘往后转，轨迹向右弯。使它右弯的是:term[科里奥利力]{id="physics.newtonian-mechanics.coriolis-force"}，使它越滑越快的是:term[离心力]{id="physics.newtonian-mechanics.centrifugal-force"}。

## 例题

### 例 1　空间站里的人造重力

设想一座圆环形的空间站，半径$100\,\mathrm m$，绕中心轴转动。人站在环最外侧的地板上，头朝着转轴。$g$取$9.8\,\mathrm{m/s^2}$。

要让人感到和在地面上一样重，转动的周期是多少？人以$2.0\,\mathrm{m/s}$的:term[速率]{id="physics.newtonian-mechanics.speed"}顺着转动的方向沿环走，会觉得自己变重还是变轻，差多少？

**为什么想到这么做**：人感到自己有多重，看地板顶他的:term[支持力]{id="physics.newtonian-mechanics.normal-force"}（normal force）有多大。在随空间站转动的:term[参考系]{id="physics.newtonian-mechanics.reference-frame"}里，静止的人受支持力和:term[离心力]{id="physics.newtonian-mechanics.centrifugal-force"}，离心力就像:term[重力]{id="physics.newtonian-mechanics.weight"}（weight）。人走动时，还要加上:term[科里奥利力]{id="physics.newtonian-mechanics.coriolis-force"}。

**推导**：静止时，支持力和离心力平衡，${N=m\omega^2R}$。要它等于$mg$，

$$
\omega=\sqrt{\frac gR}=\sqrt{\frac{9.8}{100}}\,\mathrm{rad/s}\approx0.313\,\mathrm{rad/s},\qquad \frac{2\pi}\omega\approx20\,\mathrm s .
$$

顺着转动的方向走时，$\vb v'$沿着切线。科里奥利力$-2m\boldsymbol\omega\times\vb v'$背离转轴，大小是$2m\omega v'$。

人在:term[转动参考系]{id="physics.newtonian-mechanics.rotating-frame"}里还在沿半径$R$的圆走，需要指向轴的:term[合力]{id="physics.newtonian-mechanics.net-force"}$\frac{mv'^2}R$。所以

$$
N-m\omega^2R-2m\omega v'=\frac{mv'^2}R .
$$

解出支持力，代入数，

$$
\frac Nm=\omega^2R+2\omega v'+\frac{v'^2}R\approx(9.8+1.25+0.04)\,\mathrm{m/s^2}\approx11.1\,\mathrm{m/s^2} .
$$

人觉得自己重了约$13\%$。逆着转动的方向走，中间一项变号，就轻了约$12\%$。

在这座空间站里散步，换个方向，体重好像就变了。在地面上没有这种感觉，因为地球转得慢多了。

## 常见误区

- 「:term[离心力]{id="physics.newtonian-mechanics.centrifugal-force"}是:term[向心力]{id="physics.newtonian-mechanics.centripetal-force"}的反作用力。」向心力来自真实的:term[力]{id="physics.newtonian-mechanics.force"}，这些力的反作用力作用在别的物体上。离心力作用在物体自己身上，而且只在:term[转动参考系]{id="physics.newtonian-mechanics.rotating-frame"}里出现。
- 「:term[科里奥利力]{id="physics.newtonian-mechanics.coriolis-force"}会让物体变快或变慢。」它垂直于物体相对转动参考系的:term[速度]{id="physics.newtonian-mechanics.velocity"}，只改变速度的方向，不改变:term[速率]{id="physics.newtonian-mechanics.speed"}。
- 「在转动参考系里静止的物体，不受:term[惯性力]{id="physics.newtonian-mechanics.inertial-force"}。」只要不在转轴上，它就受离心力。正因为离心力和真实的力平衡，它才静止。
