---
id: physics.newtonian-mechanics.two-body-problem
title: |
  二体问题与约化质量
goal: |
  会用质心和约化质量把二体问题化成单体问题。
prerequisites: [physics.newtonian-mechanics.kepler-orbits, physics.newtonian-mechanics.center-of-mass-frame]
minutes: 42
summary: |
  两个物体的相对运动，就像约化质量$\mu=\frac{m_1m_2}{m_1+m_2}$的质点受固定力心的力。
status: reviewed
---

## 这一节要回答的问题

都说行星绕着太阳转，太阳自己不动。可是木星拉太阳的:term[力]{id="physics.newtonian-mechanics.force"}（force），和太阳拉木星的力一样大。太阳真的不动吗？如果它也在转圈，这个圈有多大？

天文学家正是靠恒星这样的晃动，发现了太阳系外的许多行星。两个物体互相吸引、都在运动时，怎样求它们的运动？

## 讲解

### 质心运动和相对运动

在:term[惯性系]{id="physics.newtonian-mechanics.inertial-frame"}（inertial frame）里看两个质点，例如太阳和木星。它们的:term[质量]{id="physics.newtonian-mechanics.mass"}（mass）是$m_1$、$m_2$，只受彼此的:term[力]{id="physics.newtonian-mechanics.force"}。设$m_2$对$m_1$的力是$\vb F$。由:term[牛顿第三定律]{id="physics.newtonian-mechanics.newtons-third-law"}（Newton's third law），$m_1$对$m_2$的力是$-\vb F$。

直接解$\vb r_1$、$\vb r_2$很麻烦，因为两个都在动，力又由两者的相对位置决定。所以换两个新的变量。一个是:term[质心]{id="physics.newtonian-mechanics.center-of-mass"}（center of mass）的位置$\vb r_{\mathrm C}$，另一个是相对位置$\vb r$。记${M=m_1+m_2}$，

$$
\vb r_{\mathrm C}=\frac{m_1\vb r_1+m_2\vb r_2}M,\qquad \vb r=\vb r_1-\vb r_2 .
$$

知道了这两个，就能反解出原来的位置：

$$
\vb r_1=\vb r_{\mathrm C}+\frac{m_2}M\vb r,\qquad \vb r_2=\vb r_{\mathrm C}-\frac{m_1}M\vb r .
$$

::anchor{id="def-reduced-mass"}
质量为$m_1$、$m_2$的两个质点，${\mu=\frac{m_1m_2}{m_1+m_2}}$叫作它们的:term[约化质量]{id="physics.newtonian-mechanics.reduced-mass"}（reduced mass）。

读法：两个质量合成一个，拿它来算相对运动。

为什么这样定义：由下面的定理，相对位置$\vb r$的运动，就像一个质量为$\mu$的质点受力$\vb F$。两个物体的问题，化成了一个物体的问题。

又有${\frac1\mu=\frac1{m_1}+\frac1{m_2}}$，所以$\mu$比两个质量都小。

边界情况有两种：

- 一个比另一个重得多，${m_2\gg m_1}$时，${\mu\approx m_1}$。重的那个几乎不动，这就回到把它当作固定力心的做法。
- 两个质量相等时，$\mu$是其中一个的一半。

::anchor{id="thm-two-body"}
定理：在惯性系里，质点$m_1$、$m_2$只受彼此的力。$\vb F$是$m_2$对$m_1$的力，${\vb r=\vb r_1-\vb r_2}$。这时质心做匀速直线运动或者静止，相对位置满足${\mu\dv{^2\vb r}{t^2}=\vb F}$。

读法：两个质点的运动拆成两份。整体的一份是匀速的，不用解，只剩相对的一份。

:::proof
**证明思路**：两个质点组成的系统不受:term[外力]{id="physics.newtonian-mechanics.external-force"}（external force）。由[质心与动量守恒](lesson:physics.newtonian-mechanics.momentum-conservation#thm-cm-motion)里的定理，质心的:term[加速度]{id="physics.newtonian-mechanics.acceleration"}（acceleration）为零。

再看相对位置。由${m_1\vb a_1=\vb F}$，${m_2\vb a_2=-\vb F}$，

$$
\vb a_1-\vb a_2=\Bigl(\frac1{m_1}+\frac1{m_2}\Bigr)\vb F=\frac{\vb F}\mu .
$$

左边正是$\dv{^2\vb r}{t^2}$。
:::

边界情况：「只受彼此的力」这个条件不能少。旁边还有第三个天体在拉时，质心和相对位置的运动一般都要另算。

设$\vb F$沿两者的连线，大小和指向只由距离$r$决定。对相对运动来说，它就是一个:term[有心力]{id="physics.newtonian-mechanics.central-force"}（central force），力心是另一个质点所在的地方。

[有心力与有效势](lesson:physics.newtonian-mechanics.central-forces)里的结论可以照搬，质点的质量$m$换成$\mu$。力和:term[势能]{id="physics.newtonian-mechanics.potential-energy"}（potential energy）本身不变。例如两个质点之间的引力，大小仍是$\frac{Gm_1m_2}{r^2}$，那里的$k$就仍是$Gm_1m_2$，里面的质量不换。

### 能量和角动量

:term[质心]{id="physics.newtonian-mechanics.center-of-mass"}做匀速直线运动或者静止，所以:term[质心系]{id="physics.newtonian-mechanics.center-of-mass-frame"}（center-of-mass frame）也是:term[惯性系]{id="physics.newtonian-mechanics.inertial-frame"}。在质心系里，

$$
\vb r_1'=\frac{m_2}M\vb r,\qquad \vb r_2'=-\frac{m_1}M\vb r .
$$

两个质点总在质心的两侧，和质心在一条直线上。

::anchor{id="thm-two-body-energy"}
定理：两个质点的总:term[动能]{id="physics.newtonian-mechanics.kinetic-energy"}（kinetic energy）是$\frac12Mv_{\mathrm C}^2+\frac12\mu v^2$，${M=m_1+m_2}$，$v_{\mathrm C}$是质心的:term[速率]{id="physics.newtonian-mechanics.speed"}（speed），${\vb v=\dv{\vb r}t}$是:term[相对速度]{id="physics.newtonian-mechanics.velocity"}（relative velocity）。在质心系里，两个质点对质心的:term[角动量]{id="physics.newtonian-mechanics.angular-momentum"}（angular momentum）之和是$\mu\vb r\times\vb v$。两个质点只受彼此的力，力又沿着两者的连线时，这个角动量保持不变。

读法：整体往前走的一份动能，加上相对运动的一份。相对运动的动能和角动量，都像只有一个质量为$\mu$的质点。

:::proof
**证明思路**：由:term[柯尼希定理]{id="physics.newtonian-mechanics.koenigs-theorem"}（König's theorem，见[质心系](lesson:physics.newtonian-mechanics.center-of-mass-frame#thm-koenig)），总动能是质心的动能加上质心系里的动能。质心系里${\vb v_1'=\frac{m_2}M\vb v}$，${\vb v_2'=-\frac{m_1}M\vb v}$，动能是

$$
\frac12m_1\frac{m_2^2}{M^2}v^2+\frac12m_2\frac{m_1^2}{M^2}v^2=\frac12\mu v^2 .
$$

角动量的算法一样：

$$
m_1\vb r_1'\times\vb v_1'+m_2\vb r_2'\times\vb v_2'=\mu\vb r\times\vb v .
$$

力沿两者的连线，这条连线又过质心。所以两个力对质心的:term[力矩]{id="physics.newtonian-mechanics.torque"}（torque）都为零，每个质点对质心的角动量都不变，和也不变。
:::

力的大小和指向只由$r$决定时，还有:term[势能]{id="physics.newtonian-mechanics.potential-energy"}$U(r)$，相对运动的能量$\frac12\mu v^2+U(r)$也守恒。这时:term[有效势]{id="physics.newtonian-mechanics.effective-potential"}（effective potential）是$U(r)+\frac{L^2}{2\mu r^2}$，$L$是$\mu\vb r\times\vb v$的大小。

### 引力下的二体问题

::anchor{id="thm-two-body-gravity"}
定理：在惯性系里，两个质点只受彼此的:term[万有引力]{id="physics.newtonian-mechanics.gravitation"}（gravitation）。相对位置的运动，和一个质点绕固定不动、:term[质量]{id="physics.newtonian-mechanics.mass"}为$m_1+m_2$的天体的运动一样。相对运动的角动量不是零、轨道又有界时，相对轨道是椭圆（圆算作特殊的椭圆），周期$T$和半长轴$a$满足${T^2=\frac{4\pi^2a^3}{G(m_1+m_2)}}$。这时在:term[质心系]{id="physics.newtonian-mechanics.center-of-mass-frame"}里，两个质点各自沿相似的椭圆绕:term[质心]{id="physics.newtonian-mechanics.center-of-mass"}运动，焦点都在质心，$m_1$的椭圆和$m_2$的椭圆大小之比是${m_2:m_1}$。

读法：站在一个质点上看另一个，它就像绕着一个不动的天体转，那个天体的质量是两者之和。站在质心上看，两个各走各的椭圆，形状一样，大小不同。

:::proof
**证明思路**：记${\uv r=\frac{\vb r}r}$，引力是${\vb F=-\frac{Gm_1m_2}{r^2}\uv r}$。除以$\mu$，

$$
\dv{^2\vb r}{t^2}=\frac{\vb F}\mu=-\frac{G(m_1+m_2)}{r^2}\uv r .
$$

这正是质点绕固定的、质量为$m_1+m_2$的天体运动的方程，质点自己的质量约掉了。由[开普勒定律与轨道方程](lesson:physics.newtonian-mechanics.kepler-orbits)，有界的轨道是焦点在${\vb r=\vb 0}$的椭圆，周期满足上式。

质心系里${\vb r_1'=\frac{m_2}M\vb r}$，${\vb r_2'=-\frac{m_1}M\vb r}$。它们是把相对轨道按比例缩小得到的，后一个还掉转了方向。
:::

所以严格地说，:term[开普勒第三定律]{id="physics.newtonian-mechanics.keplers-third-law"}（Kepler's third law）里的$\frac{T^2}{a^3}$是$\frac{4\pi^2}{G(M_{\text{日}}+m)}$，$m$是行星的质量。它对各个行星略有不同。木星最重，质量也只有太阳的$\frac1{1047}$，所以差别最多千分之一。

边界情况：相对运动的角动量是零时，轨道不是椭圆。在质心系里看，两个质点沿着连线运动，见第 5 题。

## 几何图像

![两个天体只受彼此的引力，绕共同的质心 C 运动，m1 的质量是 m2 的两倍。两者的轨道是相似的椭圆，焦点都在 C：m1 的椭圆只有 m2 的一半大，两个椭圆朝相反的方向伸展。图里画出两个时刻的位置：每个时刻，m1、C、m2 都在一条直线上，m1 到 C 的距离总是 m2 到 C 的一半](two-body.svg)

这是在:term[质心系]{id="physics.newtonian-mechanics.center-of-mass-frame"}里看，$m_1$的:term[质量]{id="physics.newtonian-mechanics.mass"}是$m_2$的两倍。

虚线连着同一时刻的两个天体，它总通过:term[质心]{id="physics.newtonian-mechanics.center-of-mass"}$C$。$C$把它分成两段，$m_1$那一段是$m_2$那一段的一半。

两条轨道都是焦点在$C$的椭圆，偏心率相同，朝相反的方向伸展。$m_1$的椭圆，长和宽都是$m_2$的一半。

相对位置${\vb r=\vb r_1-\vb r_2}$走的是一个更大的椭圆，图里没有画。它的半长轴，是这两条轨道的半长轴之和。

## 例题

### 例 1　双星的质量

两颗恒星绕共同的:term[质心]{id="physics.newtonian-mechanics.center-of-mass"}做:term[匀速圆周运动]{id="physics.newtonian-mechanics.uniform-circular-motion"}（uniform circular motion），这样的一对叫作双星（binary star）。它们的周期是 10 年，相距$10\,\mathrm{AU}$，星 1 到质心的距离是星 2 的一半。

两颗星的:term[质量]{id="physics.newtonian-mechanics.mass"}各是太阳的多少倍？地球绕太阳的轨道近似是半径$1\,\mathrm{AU}$的圆，周期 1 年，地球的质量相对太阳可以不计。

**为什么想到这么做**：相对轨道是半径$10\,\mathrm{AU}$的圆。由周期和半长轴的关系求出总质量，拿地球和太阳作比较。再由两颗星到质心的距离之比，求出质量之比。

**推导**：对地球和太阳，以年和$\mathrm{AU}$为单位，${GM_{\text{日}}=4\pi^2}$。对双星，

$$
\frac{m_1+m_2}{M_{\text{日}}}=\frac{a^3}{T^2}=\frac{10^3}{10^2}=10 .
$$

两颗星到质心的距离$r_1$、$r_2$满足${m_1r_1=m_2r_2}$。已知${r_1=\frac{r_2}2}$，所以${m_1=2m_2}$。

总质量是太阳的 10 倍，于是${m_1\approx6.7M_{\text{日}}}$，${m_2\approx3.3M_{\text{日}}}$。

恒星没法放到秤上称。直接量恒星的质量，主要就靠双星。只量出相对轨道，只能得到总质量。要分出各自的质量，还得看它们各自绕质心转多大的圈。

### 例 2　太阳也在转

木星的:term[质量]{id="physics.newtonian-mechanics.mass"}约是太阳的$\frac1{1047}$。它的轨道半长轴约$7.78\times10^{11}\,\mathrm m$，周期约 11.9 年，把轨道当作圆。

只考虑木星，太阳绕两者的:term[质心]{id="physics.newtonian-mechanics.center-of-mass"}转的半径和:term[速率]{id="physics.newtonian-mechanics.speed"}各是多少？太阳的半径约$6.96\times10^8\,\mathrm m$，1 年取$3.16\times10^7\,\mathrm s$。

**为什么想到这么做**：太阳和木星各自绕质心转，到质心的距离和质量成反比。两者转一圈的时间相同，有了半径就有速率。

**推导**：太阳到质心的距离是

$$
\frac{m_{\text{木}}}{M_{\text{日}}+m_{\text{木}}}a=\frac{7.78\times10^{11}}{1048}\,\mathrm m\approx7.42\times10^8\,\mathrm m .
$$

它比太阳的半径还大一点，质心在太阳表面的外面。所以太阳不是不动的，它绕着自己身外的一点转，转的圈比它自己还大一点。

太阳的速率是

$$
\frac{2\pi\times7.42\times10^8}{11.9\times3.16\times10^7}\,\mathrm{m/s}\approx12.4\,\mathrm{m/s} .
$$

这和短跑名将冲刺的速率差不多。从很远的地方、在木星的轨道平面里看过来，太阳时而靠近，时而远离，最快就是这个速率。大约 12 年重复一次。

看不见木星，也能由此断定，有一颗木星那样的行星在绕它转。寻找:term[太阳系外的行星]{id="physics.astrophysics.exoplanet"}（exoplanet），有一种办法就是量恒星的这种晃动。

## 常见误区

- 「:term[约化质量]{id="physics.newtonian-mechanics.reduced-mass"}是两个:term[质量]{id="physics.newtonian-mechanics.mass"}的平均值。」平均值在两者之间，约化质量比两个质量都小，因为${\frac1\mu=\frac1{m_1}+\frac1{m_2}}$。
- 「地球绕着太阳的中心转。」只看地球和太阳，两者都绕:term[质心]{id="physics.newtonian-mechanics.center-of-mass"}转。质心不在太阳的中心，只是离得很近，约$450\,\mathrm{km}$，还不到太阳半径的千分之一。所以把太阳当作不动的误差很小。
- 「两颗星质量不同，绕质心一周的时间也就不同。」两者总在质心的两侧，和质心在一条直线上。一个转完一圈，另一个也正好转完一圈。
