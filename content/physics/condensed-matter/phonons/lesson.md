---
id: physics.condensed-matter.phonons
title: |
  晶格振动与声子
goal: |
  会求两种原子的链的振动频率，把晶格振动数成一份一份的声子，并说明晶体为什么有时能整个接住一次后坐力。
prerequisites: [physics.condensed-matter.crystal-diffraction, physics.thermal-physics.debye-model, physics.analytical-mechanics.small-oscillations, physics.quantum-mechanics.oscillator-ladder]
minutes: 130
summary: |
  晶体的振动按份算，有时一份也不收，由整块晶体接住后坐力。
status: reviewed
---

## 这一节要回答的问题

原子核放出一粒γ射线（gamma ray），像开了一枪，自己要往后退一步。退一步要用掉一点能量，γ射线带走的就少一点。所以同样的核多半接不住它，差的那一点补不上。

1957 年，穆斯堡尔（Rudolf Mössbauer）为博士论文做实验，拿铱的γ射线照铱。他把铱冷到液氮的温度，本来等着吸收变弱，结果反而变强了。

有一部分核开了枪，却一步也没有退。谁替它们接住了后坐力？

## 讲解

### 两种原子轮着排

核把后坐力交给了谁？先弄清楚晶体怎样抖。

食盐里，沿着立方体的一条棱看过去，钠、氯、钠、氯轮着排。假设每个离子只和左右两个邻居用弹簧连着，弹簧都一样硬，劲度系数（spring constant）是$C$。离子只沿这条直线动。

这是一个模型。真的离子带电，隔得很远也互相推拉，这里没有算。

钠的质量是$m_1$，氯的是$m_2$，${m_1<m_2}$。从一个钠到下一个钠的距离是$a$。先不列一般的方程，看几种最整齐的动法。

![四行，每行都是八个原子，小圆圈是钠，大圆点是氯，轮着排。蓝色箭头是某一刻的位移。甲行所有原子都向右，一样远。乙行钠都向右，氯都向左，钠动得远一些。丙行钠都不动，相邻的氯一个向右一个向左。丁行氯都不动，相邻的钠一个向右一个向左](chain.svg)

甲：大家一起往一边走，一样远。弹簧都没有伸缩，没有回复力，角频率是 0。

乙：钠都往右$u$，氯都往左，位移是$v$，$v$是负的。每个离子两边各有一根弹簧，一根伸长$u-v$，一根缩短$u-v$，都把它往回推。所以

$$
m_1\ddot u=-2C(u-v),\qquad m_2\ddot v=-2C(v-u) .
$$

两式各除以质量再相减，${u-v}$自己满足简谐运动的方程，${\omega^2=2C\Bigl(\frac1{m_1}+\frac1{m_2}\Bigr)}$。

丙：相邻两格的动法正好相反。每个钠左右两个氯，一个推一个拉，抵消了，钠不动。每个氯夹在两个不动的钠中间，${\omega^2=\frac{2C}{m_2}}$。

丁：换成氯不动，钠动，${\omega^2=\frac{2C}{m_1}}$。

丙慢，丁快一些，乙最快。甲和乙是相邻两格步调一致，丙和丁是相邻两格步调相反。中间的步调呢？写成波来算。

::anchor{id="thm-diatomic-chain"}
**定理（两种原子的链）**　质量$m_1$、$m_2$的原子轮着排在一条直线上，链无限长，每格长$a$，各有一个。只有相邻的原子用劲度系数为$C$的弹簧相连，原子只沿直线作微小的振动。那么波矢是$k$的波，角频率满足${\omega^2=C\Bigl(\frac1{m_1}+\frac1{m_2}\Bigr)\pm C\sqrt{\Bigl(\frac1{m_1}+\frac1{m_2}\Bigr)^2-\frac{4}{m_1m_2}\sin^2\frac{ka}2}}$。每个$k$有两个频率。

:::proof
**证明**：第$n$格里，左边的原子是$m_1$，位移记作$u_n$。右边的是$m_2$，位移记作$v_n$。每个原子受左右两根弹簧的力，

$$
m_1\ddot u_n=C(v_n+v_{n-1}-2u_n),\qquad m_2\ddot v_n=C(u_{n+1}+u_n-2v_n) .
$$

代入${u_n=Ae^{i(kna-\omega t)}}$、${v_n=Be^{i(kna-\omega t)}}$，最后取实部。往右挪一格，就多乘一个$e^{ika}$。于是

$$
(2C-m_1\omega^2)A=C(1+e^{-ika})B,\qquad (2C-m_2\omega^2)B=C(1+e^{ika})A .
$$

$A$、$B$不全是 0，就要${(2C-m_1\omega^2)(2C-m_2\omega^2)=C^2|1+e^{ika}|^2}$。右边是$4C^2\cos^2\frac{ka}2$。展开整理，

$$
m_1m_2\omega^4-2C(m_1+m_2)\omega^2+4C^2\sin^2\frac{ka}2=0 .
$$

这是$\omega^2$的二次方程，解出来就是要证的。
:::

读法：正弦是 0 时，两个根就是甲和乙。${ka=\pi}$时，正弦是 1，两个根是$\frac{2C}{m_1}$和$\frac{2C}{m_2}$，就是丁和丙。

和一种原子的链一样，$k$加上$\frac{2\pi}a$，每个原子的运动都不变，道理见[色散关系](lesson:physics.oscillations-waves.dispersion-relations)的第 8 题。所以$k$只用在:term[布里渊区]{id="physics.condensed-matter.brillouin-zone"}（Brillouin zone）里取，从$-\frac\pi a$到$\frac\pi a$。

两条曲线各有名字。

::anchor{id="def-acoustic-optical"}
晶体振动的频率随波矢连续地变，分成几条曲线，每一条叫一支（branch）。$\vb k$趋于 0 时频率趋于 0 的，叫作:term[声学支]{id="physics.condensed-matter.acoustic-branch"}（acoustic branch）。$\vb k$趋于 0 时频率趋于一个不为 0 的数的，叫作:term[光学支]{id="physics.condensed-matter.optical-branch"}（optical branch）。

读法：波长很长时，声学支是一格里的原子一起走，光学支是一格里的原子对着走。

为什么这样叫：声学支的长波就是声音。$k$很小时，根号展开到一次，得

$$
\omega\approx k\,a\sqrt{\frac C{2(m_1+m_2)}} ,
$$

和$k$成正比，后面的一串就是声速。它只看总质量，因为一格是一起动的。

光学支里，带正电的钠和带负电的氯反着走。光的电场推它们，正好也是一个往左、一个往右，所以食盐会吸收和反射这个频率的光。例 1 就用它来量弹簧。

边界情况：两种质量相等时，${k=\frac\pi a}$处的两个频率碰到一起，中间的空档就没有了。这时链其实只有一种原子，最短的重复长度是$\frac a2$，本来只该有一支。一格要取:term[原胞]{id="physics.condensed-matter.primitive-cell"}（primitive cell），支数才数得对。

质量不等时，两支之间有一段频率，哪个$k$都没有。从链的一头用这样的频率去推，波传不进去。

:::anim{component="function-plot"}
range: { x: [0, 1], y: [0, 3] }
functions:
  - expr: "sqrt(1 + 1/r + sqrt((1 + 1/r)^2 - 4/r*(sin(pi*x/2))^2))"
    label: |
      光学支
  - expr: "sqrt(max(0, 1 + 1/r - sqrt((1 + 1/r)^2 - 4/r*(sin(pi*x/2))^2)))"
    label: |
      声学支
sliders:
  - name: r
    min: 0.3
    max: 1
    step: 0.01
    default: 0.65
    label: |
      轻重两种原子的质量比$\frac{m_1}{m_2}$
:::

横轴（图上写作 x）是$\frac{ka}\pi$，右端是布里渊区的边界。纵轴（图上写作 y）是角频率，以$\sqrt{\frac C{m_2}}$为单位。$m_2$和$C$取定，滑块只改$m_1$。推到 1，右端的空档就合上了。

### 一共有多少种抖法

后坐的能量，有多少种抖法可以收？[德拜模型](lesson:physics.thermal-physics.debye-model)说，$N$个原子的晶体有$3N$个简正模（normal mode），那里当作已知。现在可以数清楚了。

::anchor{id="thm-branch-count"}
**定理（支数）**　晶体有$N$个:term[原胞]{id="physics.condensed-matter.primitive-cell"}，每个里有$p$个原子，原子在稳定的平衡位置附近作微小的振动，边界照周期性的办法接起来。那么一共有$3pN$个简正模，:term[布里渊区]{id="physics.condensed-matter.brillouin-zone"}里有$N$个许可的波矢，每个波矢有$3p$个频率（相同的按重数算）。所以有$3p$支，其中 3 支是:term[声学支]{id="physics.condensed-matter.acoustic-branch"}，${3p-3}$支是:term[光学支]{id="physics.condensed-matter.optical-branch"}。

:::proof
**证明思路**：$pN$个原子，每个三个坐标，一共$3pN$个坐标。[简正坐标的定理](lesson:physics.analytical-mechanics.small-oscillations#thm-normal-coordinates)说，有几个坐标就有几个简正模。

再数波矢。拿链来看，头尾相接，走$N$格要回到原样，${e^{ikNa}=1}$，所以${k=\frac{2\pi}{Na}}$乘整数。布里渊区长$\frac{2\pi}a$，正好装下$N$个。三维时三个方向各这样数，总数是格数之积，还是$N$。

每一格的动法只差一个因子$e^{i\vb k\cdot\vb R}$，$\vb R$是格矢。所以只要管一格里的$3p$个分量，它们满足一组线性方程，和链上的两个方程一个样子。它给出$3p$个$\omega^2$，合起来正好$3pN$个。

最后数声学支。$\vb k$是 0 时各格步调一致。整块晶体往三个方向平移，弹簧都不伸缩，频率是 0，这样的有 3 个。别的动法里一格之内有相对的位移，平衡又是稳定的，频率就不是 0。
:::

读法：$p$个原子各走各的，三个方向，一共$3p$个数。一起走的占掉 3 个，剩下的都是互相错动。

食盐一格两个离子，3 支声学，3 支光学。铜一格一个原子，只有 3 支声学。石英一格 9 个原子，光学支多到 24 支。

边界情况：真的晶体没有头尾相接，表面附近的动法不一样。晶体很大时，表面上的原子只占极小的一份。

### 一份一份的

每一种抖法能收多少能量？经典力学说多小都行，量子力学不许。

::anchor{id="thm-lattice-oscillators"}
**定理（晶体是一堆振子）**　晶体的原子在稳定的平衡位置附近作微小的振动，边界照周期性的办法接起来，势能只保留到位移的二次项。除了整块平移的 3 个以外，简正模的角频率记作$\omega_s$，$s$是编号。那么振动的能级是${E=\sum_s\bigl(n_s+\frac12\bigr)\hbar\omega_s}$，每个$n_s$各自取遍${0,1,2,\dots}$。

:::proof
**证明**：用[简正坐标](lesson:physics.analytical-mechanics.small-oscillations#thm-normal-coordinates)（normal coordinates）$\Theta_s$，能量是${\sum_s\frac12\bigl(\dot\Theta_s^2+\omega_s^2\Theta_s^2\bigr)}$，没有交叉项。原子的直角坐标乘上质量的平方根，再作一次正交变换，就是$\Theta_s$。动能是平方和，换坐标以后还是平方和，所以每个$\Theta_s$就像质量为 1 的粒子的坐标。

于是哈密顿算符（Hamiltonian operator）是许多项之和，每一项只管一个$\Theta_s$，都是一个[谐振子](lesson:physics.quantum-mechanics.oscillator-ladder#thm-oscillator-levels)。波函数取各个谐振子波函数之积，能量就是各项之和。这一步和[三维势箱](lesson:physics.quantum-mechanics.three-dimensional-box#thm-box-levels)里分开三个方向一样。
:::

::anchor{id="def-phonon"}
晶体的一个角频率为$\omega$的简正模，处在从最低算起的第$n$级时，就说它有$n$个:term[声子]{id="physics.condensed-matter.phonon"}（phonon）。一个声子是这个简正模的一份振动能量，大小是$\hbar\omega$。

读法：不说「第$s$个振子升到第 3 级」，改说「多了 3 个声子」。

为什么这样定义：一级和一级一样高，数级数就等于数东西。[温度为$T$时平均有几份](lesson:physics.thermal-physics.einstein-solid#thm-oscillator-mean-energy)也算过，是

$$
\bar n=\frac1{e^{\hbar\omega/\kB T}-1} .
$$

边界情况：

- 声子没有固定的个数，加热就多，冷却就少。温度远高于德拜温度时，每个简正模约有$\frac{\kB T}{\hbar\omega}$个，总数和$T$成正比。温度很低时，一份能量远大于$\kB T$的都冻住了。照德拜模型数，醒着的简正模和$T^3$成正比，声子的总数也和$T^3$成正比。
- 一个声子不在哪一个原子上。整块晶体的原子都有份。
- 绝对零度时一个声子也没有，每个简正模仍有$\frac12\hbar\omega$的零点能（zero-point energy）。原子还在抖。

整块平移的 3 个不是振子，没有弹簧拉着。它们合起来，就是一个质量等于整块晶体的自由粒子。先记住它，后坐力就落在它头上。

### 原子抖得有多厉害

::anchor{id="thm-mean-square-displacement"}
**定理（抖动的大小）**　立方晶体由一种原子组成，每个:term[原胞]{id="physics.condensed-matter.primitive-cell"}一个，原子质量是$m$，振动微小，合德拜模型，德拜温度是$\theta_{\mathrm D}$。$u_x$是一个原子沿$x$方向离开平衡位置的位移。那么绝对零度时${\expval{u_x^2}=\frac{3\hbar^2}{4m\kB\theta_{\mathrm D}}}$，温度$T$比$\theta_{\mathrm D}$高得多时${\expval{u_x^2}\approx\frac{3\hbar^2T}{m\kB\theta_{\mathrm D}^2}}$。

:::proof
**证明**：$N$个原子的动能之和，用简正坐标写是$\sum_s\frac12\dot\Theta_s^2$。速度和位移用的是同一个换元，所以位移也有${\sum_jm|\vb u_j|^2=\sum_s\Theta_s^2}$，$j$数原子。整块平移的不算，位移从晶体的质心量起。

各个原子的处境一样，立方晶体的三个方向也一样。取平均，左边是$3Nm\expval{u_x^2}$。

右边用谐振子的结果。第$n$级里，[势能的平均是总能量的一半](lesson:physics.quantum-mechanics.oscillator-ladder)（那一节的例 2），所以${\frac12\omega_s^2\expval{\Theta_s^2}=\frac12\bigl(n_s+\frac12\bigr)\hbar\omega_s}$。于是

$$
\expval{u_x^2}=\frac1{3Nm}\sum_s\frac{\hbar}{2\omega_s}(2\bar n_s+1) .
$$

德拜模型里，角频率在$\omega$附近的简正模，每单位频率有$\frac{9N\omega^2}{\omega_{\mathrm D}^3}$个，${\hbar\omega_{\mathrm D}=\kB\theta_{\mathrm D}}$。换成积分，

$$
\expval{u_x^2}=\frac{3\hbar}{2m\omega_{\mathrm D}^3}\int_0^{\omega_{\mathrm D}}\omega(2\bar n+1)\,\dd\omega .
$$

绝对零度时${\bar n=0}$，积分是$\frac{\omega_{\mathrm D}^2}2$。温度很高时${2\bar n+1\approx\frac{2\kB T}{\hbar\omega}}$，积分是$\frac{2\kB T\omega_{\mathrm D}}\hbar$。代进去就是两个结果。
:::

读法：弹簧越软，抖得越厉害。冷到底也不会停，还剩零点的一份。原子的轻重要小心，$\theta_{\mathrm D}$里也藏着质量，第 2 题会用到。

拿铝来算，$\theta_{\mathrm D}$取$428\,\mathrm K$。室温时，一个方向上的方均根位移是$9.7\,\mathrm{pm}$，是照中间那个完整的积分算的。最近的两个铝原子隔$286\,\mathrm{pm}$，所以抖动只有间距的百分之几。

边界情况：几种原子混着的晶体，各种原子抖得不一样，不能只用一个$m$。抖动占到间距的两三成时，就说不上微小了，式子只能给个大概。

### 一个振子，挨一下踢

回到开枪的核。先不管晶体，设只有一个原子，质量是$m$，被弹簧拴着，角频率是$\omega$，处在基态（ground state）。它放出一粒波矢是$q$的γ射线，自己得到$\hbar q$的动量，只看大小。

::anchor{id="def-recoil-energy"}
质量为$m$的自由的原子原来不动，得到动量$\hbar q$以后的动能${E_R=\frac{\hbar^2q^2}{2m}}$，叫作反冲能量（recoil energy）。

这是没有弹簧的时候。有弹簧时，它只能一份一份地收，每份$\hbar\omega$。要是$E_R$还不到一份，怎么办？

::anchor{id="thm-kicked-oscillator"}
**定理（挨踢的谐振子）**　质量为$m$、角频率为$\omega$的谐振子处在基态，沿振动的方向突然得到动量$\hbar q$。记${E_R=\frac{\hbar^2q^2}{2m}}$。那么它的能量平均增加$E_R$，而它仍留在基态的概率是${P_0=e^{-E_R/\hbar\omega}}$。

:::proof
**证明**：突然得到动量$\hbar q$，就是波函数从$\psi_0$变成$e^{iqx}\psi_0$。因为动量算符（momentum operator）作用上去，${\hat p\,(e^{iqx}\psi_0)=e^{iqx}(\hat p+\hbar q)\psi_0}$，每一种动量都加了$\hbar q$。

先算能量。$|\psi|^2$没有变，势能的平均不变。动能的平均变成$\frac1{2m}\expval{(\hat p+\hbar q)^2}$，基态里${\expval p=0}$，交叉项没有了，只多出$E_R$。

再算概率。把$e^{iqx}\psi_0$按各个定态展开。测能量时仍得到最低一级的概率，是$\psi_0$前面的系数的模平方。这一条见[测量与统计诠释](lesson:physics.quantum-mechanics.measurement)，这里当已知。

系数是

$$
\int\psi_0^*\,e^{iqx}\,\psi_0\,\dd x=\int|\psi_0|^2e^{iqx}\,\dd x .
$$

$|\psi_0|^2$是[正态分布的密度](lesson:physics.quantum-mechanics.oscillator-ladder#thm-oscillator-ground)，方差是${\sigma^2=\frac\hbar{2m\omega}}$。由[高斯函数的傅里叶变换](lesson:math.pde.fourier-inversion#thm-gaussian-transform)，积分是$e^{-q^2\sigma^2/2}$。平方得$e^{-q^2\sigma^2}$，而${q^2\sigma^2=\frac{\hbar q^2}{2m\omega}=\frac{E_R}{\hbar\omega}}$。
:::

读法：平均下来，该收的能量一点没少，每次收的却是整份。$\hbar\omega$比$E_R$大得多时，它多数时候一点不收，偶尔收一份。反过来，$E_R$比一份大得多时，一点不收的机会就几乎没有。

头一种情形，好比一台只收整张百元钞的机器，平均每次该收五块钱。它就二十次里大约收一次一百。

动量呢？动量一定要有人接。弹簧的另一头拴在哪里，动量就交到哪里。

### 整块晶体接住了

真的晶体里，一个原子连着$10^{23}$个简正模。每一个都只分到它的位移的一点点。

这么多振子，难道不是一定会惊动一个？每个升级的机会大约也只有$10^{-23}$，合起来还是一个平常的数。

::anchor{id="thm-recoilless"}
**定理（不惊动晶体的概率）**　晶体很大，原子作微小的振动，处在平衡，一个原子突然得到动量$\hbar\vb q$。那么晶体里每个振动都没有升降的概率是${P=e^{-\expval{(\vb q\cdot\vb u)^2}}}$，$\vb u$是这个原子得到动量以前的位移。又设晶体满足[抖动的大小](lesson:physics.condensed-matter.phonons#thm-mean-square-displacement)那条定理的条件，记${E_R=\frac{\hbar^2q^2}{2m}}$。那么绝对零度时${P=e^{-\frac{3E_R}{2\kB\theta_{\mathrm D}}}}$，温度比$\theta_{\mathrm D}$高得多时${P\approx e^{-\frac{6E_RT}{\kB\theta_{\mathrm D}^2}}}$。

:::proof
**证明**：把位移沿$\vb q$的分量写成简正坐标的组合，${\vb q\cdot\vb u=\sum_sc_s\Theta_s}$。波函数乘上$e^{i\vb q\cdot\vb u}$，就是每个振子各乘一个$e^{ic_s\Theta_s}$。所以概率是各个振子不升不降的概率之积。

晶体很大，每个$c_s\Theta_s$都极小。第$n_s$级里，${\expval{\Theta_s}=0}$，展开到二次，不升不降的概率是

$$
\Bigl|1-\frac12c_s^2\expval{\Theta_s^2}\Bigr|^2\approx1-c_s^2\expval{\Theta_s^2}\approx e^{-c_s^2\expval{\Theta_s^2}} .
$$

热平衡时还要对$n_s$取平均。各个$n_s$互相独立，积的平均就是平均的积。式子不变，$\expval{\Theta_s^2}$改指热平衡的平均。

连乘起来，指数相加。各个振子互不相干，平均又都是 0，所以${\sum_sc_s^2\expval{\Theta_s^2}=\expval{(\vb q\cdot\vb u)^2}}$。

立方晶体里它是$q^2\expval{u_x^2}$。代入抖动的两个结果，再用${q^2=\frac{2mE_R}{\hbar^2}}$，就得到后两个式子。
:::

读法：原子本来抖得越小，踢它一脚越不容易惊动晶体。这条不要求原子在基态，多少度都成立。

动量去了哪里？振动的平均动量总是 0，接不住恒定的动量。只剩整块平移的那个自由粒子，它的质量是整块晶体。一克铱接住同样的动量，动能只有约$10^{-23}\,\mathrm{eV}$，实在可以不计。

现在算铱。γ射线的能量是$129\,\mathrm{keV}$，光子的动量是能量除以$c$。一个铱核要是单独后退，${E_R=\frac{(129\,\mathrm{keV})^2}{2mc^2}\approx0.047\,\mathrm{eV}}$。这条谱线自己只有百万分之几电子伏宽，差了一万倍，当然接不住。

铱的德拜温度取$420\,\mathrm K$，折成能量是$0.036\,\mathrm{eV}$，和$E_R$差不多。照完整的积分算，不带后坐力的概率是

| 温度 | $300\,\mathrm K$ | $88\,\mathrm K$ | $0\,\mathrm K$ |
| --- | --- | --- | --- |
| $P$ | $0.3\%$ | $8\%$ | $14\%$ |

::anchor{id="def-mossbauer-effect"}
固体里的原子核放出或吸收γ射线时，有一部分不激起也不吸收:term[声子]{id="physics.condensed-matter.phonon"}。后坐的动量由整块固体接住，γ射线的能量几乎一点不少。这叫作穆斯堡尔效应（Mössbauer effect）。

读法：核和整块晶体一起开枪，枪重得推不动。为什么单独起名：这样的γ射线，能量准得只剩谱线自己的宽度。边界情况：气体和平常的液体里，原子没有固定的平衡位置，就看不到它。

穆斯堡尔原来为什么等着变弱？带后坐力的那些，能量被热运动搅得很宽，碰巧还有一点能对上。冷下来，搅得少了，对上的也少。

他等的是这一部分，它也确实变少。没有料到的是，不后退的那一部分从千分之三涨到百分之八，盖过了它。

后来用得最多的是铁-57。它的γ射线只有$14.4\,\mathrm{keV}$，$E_R$只有铱的二十几分之一。室温下就有八成不带后坐力。

### 斑点会不会抖糊

[晶体衍射](lesson:physics.condensed-matter.crystal-diffraction)那一节把原子钉死了，还留下一句话：抖动会不会把斑点抖糊？

1912 年，劳厄想拿晶体去衍射 X 射线，索末菲（Arnold Sommerfeld）不看好。厄瓦尔德（Paul Ewald）等人几十年后回忆，理由是原子的热运动。1969 年，历史学家福曼（Paul Forman）查了早年的文献，认为这个理由多半是事后加上去的。厄瓦尔德写文章反驳。

问题本身是真的。原子一直在乱抖，不再整整齐齐，相位还对得上吗？

拿一个简单的模型来算。原子本该在格矢$\vb R$处，这一刻在${\vb R+\vb u_{\vb R}}$。各个原子的抖动互不相干，每个位移的分量都是平均为 0 的正态分布，散得一样开。

::anchor{id="thm-debye-waller"}
**定理（斑点变暗）**　在这个模型里，每个原子的散射振幅取作 1，共$N$个，记${D=e^{-\expval{(\vb q\cdot\vb u)^2}}}$。那么光强的平均是${\expval I=D\,\Bigl|\sum_{\vb R}e^{-i\vb q\cdot\vb R}\Bigr|^2+N(1-D)}$。

:::proof
**证明**：振幅是${\sum_{\vb R}e^{-i\vb q\cdot\vb R}e^{-i\vb q\cdot\vb u_{\vb R}}}$。取模的平方，是成对的项之和。$\vb R$、$\vb R'$不同时，两个抖动互不相干，平均可以分开取，每个都是

$$
\expval{e^{-i\vb q\cdot\vb u}}=e^{-\frac12\expval{(\vb q\cdot\vb u)^2}}=\sqrt D .
$$

所以这一对是$D\,e^{-i\vb q\cdot(\vb R-\vb R')}$。自己和自己成对的，抖动正好抵消，总是 1，不是$D$。

自己和自己成对的有$N$项。先把它们也按$D$算，就凑成整个求和的$D$倍。每一项少算了$1-D$，再补上$N(1-D)$。
:::

读法：第一项是钉死的晶体的图样，整个乘上一个小于 1 的数。斑点的位置不变，宽窄也不变，只是暗了。第二项是一片没有尖峰的底子，$\vb q$越长越亮。

$D$和不惊动晶体的概率是同一个式子。这不是巧合。X 射线给晶体一份动量$\hbar\vb q$，晶体的振动要是一点没有升降，光就和各格同相。升降了，就掉进底子里。

所以担心热运动的人，说对了一半：图样会受损，可是抖不糊。

还是拿室温的铝看。$(200)$的倒格矢长$31\,\mathrm{nm^{-1}}$，亮度剩下$91\%$。$(800)$的倒格矢是它的 4 倍，指数是 16 倍，亮度只剩$24\%$。倒格矢越长的斑点丢得越多。

::anchor{id="def-debye-waller-factor"}
各个原子抖得一样时，波矢改变是$\vb q$的斑点，光强因抖动乘上${D=e^{-\expval{(\vb q\cdot\vb u)^2}}}$，叫作德拜-瓦勒因子（Debye–Waller factor）。$\vb u$是一个原子的位移。

边界情况：真的晶体里，相邻的原子一起抖，不是互不相干。这时底子在斑点附近会鼓起来。前面乘的$D$照旧。

### 直接看见一份

以上都是「一份也没有收」。能不能看见晶体收下的那一份？

X 射线的一个光子有上万电子伏，:term[声子]{id="physics.condensed-matter.phonon"}只有百分之几电子伏，当年很难量出少了这么一点。慢中子（neutron）正合适。它的波长和原子间距差不多时，能量也只有几十毫电子伏，和一份声子一样大。

::anchor{id="thm-one-phonon"}
**定理（一个声子的散射）**　中子射进大晶体，散射很弱，波矢从$\vb k_0$变成$\vb k$，能量从$E_0$变成$E$。设晶体的能量只变了一个声子，它的波矢是$\vb K$，角频率是$\omega$。那么${|E_0-E|=\hbar\omega}$，而且${\vb k-\vb k_0=\vb G+\vb K}$或${\vb G-\vb K}$，$\vb G$是某个倒格矢。

:::proof
**证明思路**：能量的一半，是中子和晶体合起来能量守恒，当已知用。

波矢的一半由格点求和得到。记${\vb q=\vb k-\vb k_0}$。原子在${\vb R+\vb u_{\vb R}}$，抖动很小，

$$
\sum_{\vb R}e^{-i\vb q\cdot\vb R}e^{-i\vb q\cdot\vb u_{\vb R}}\approx\sum_{\vb R}e^{-i\vb q\cdot\vb R}\bigl(1-i\vb q\cdot\vb u_{\vb R}\bigr) .
$$

第一项是老的斑点，晶体没有动。

第二项里，$\vb u_{\vb R}$是各个简正模的坐标$\Theta_s$的组合，每一项只碰一个简正模。$\Theta_s$又和升、降两个算符之和成正比，见[升降算符](lesson:physics.quantum-mechanics.oscillator-ladder#thm-ladder-coefficients)。作用一次，正好升一级或降一级，也就是收放一个声子。

波矢是$\vb K$的那些，从一格到另一格，只差一个因子$e^{i\vb K\cdot\vb R}$或$e^{-i\vb K\cdot\vb R}$。

于是要做的是$\sum_{\vb R}e^{-i(\vb q\mp\vb K)\cdot\vb R}$。由[格点求和的定理](lesson:physics.condensed-matter.crystal-diffraction#thm-lattice-sum)，只有${\vb q\mp\vb K}$是倒格矢时它才大。一格有几个原子时，各求一次这样的和，结论不变。
:::

读法：弹性的斑点只在:term[倒格子]{id="physics.condensed-matter.reciprocal-lattice"}（reciprocal lattice）上。丢了或得了一份能量的中子，离倒格点正好差一个$\vb K$。量下能量和方向，就在频率对波矢的图上点了一个点。

$\hbar\vb K$看着像声子的动量，守恒式里也像。它却不是。

::anchor{id="def-crystal-momentum"}
波矢是$\vb K$的声子，$\hbar\vb K$叫作它的晶体动量（crystal momentum），$\vb K$在:term[布里渊区]{id="physics.condensed-matter.brillouin-zone"}里取。

读法：它是记相位的账，说的是相邻两格的振动差多少步。为什么起名：中子的动量差多少，要用它来对账，只对到差一个$\hbar\vb G$为止。

边界情况：它不是原子的动量之和。${\vb K\ne0}$时，各格的动量随$e^{i\vb K\cdot\vb R}$轮着变号，全部加起来是 0。中子丢掉的动量，全由整块晶体的平移接住，和核开枪的那一次一样。

1955 年，加拿大乔克河的布罗克豪斯（Bertram Brockhouse）和斯图尔特（Alec Stewart）照这个办法量了铝的单晶。1957 年，另一组人也用中子量了铝，得到了频率随波矢怎样变。

![横轴是波矢，沿立方体的一条棱，从 0 到布里渊区的边界；纵轴是一份声子的能量，从 0 到 40 多毫电子伏。上面一条蓝线标着纵波，从原点升到边界处约 42；下面一条标着横波，两支重合，升到边界处约 22。两条线都是先直后弯，在边界处变平。圆点是中子量到的，纵波的点在右半边比线低一点，横波的点比线高一点](aluminum.svg)

图上的线没有一个数是照圆点凑出来的。沿立方体的棱看，铝是一层层同样的原子，层距$b$是晶格常数的一半。把一层当作一个小球，就是[一种原子的链](lesson:physics.oscillations-waves.dispersion-relations#thm-chain-dispersion)，${\omega=\frac{2v}b\sin\frac{kb}2}$。

只要给出声速$v$，整条线就定了。低温的铝，纵波每秒$6.4$千米，横波每秒$3.4$千米。

圆点取自 1997 年一篇论文画的中子数据。平常的声音波长以米计，它的速度竟预言了波长只有$0.4\,\mathrm{nm}$的振动，差不到一成。没有对准的那点，多半因为隔一层的原子之间也有力。

### 声子怎样互相撞

一块不导电的晶体，一头烧热，另一头要过一阵才烫手。是什么在路上拦着送热的:term[声子]{id="physics.condensed-matter.phonon"}？

照前面的式子，什么也没有。势能只留到位移的二次项，各个简正模互不相干，一个声子走到头也不会被别的拦下。热要像声音那样一下子冲到另一头，导热好得没有边。

真的势能还有三次项。它把三个简正模连在一起，两个声子可以并成一个，一个也可以裂成两个。这里不推，只说两条后果。

第一条，波矢的账还是对到差一个$\vb G$。两个声子的$\vb K$都不小时，加起来跑出:term[布里渊区]{id="physics.condensed-matter.brillouin-zone"}，要减去一个$\vb G$才回得来。本来都往右走，并成的一个却往左走。

::anchor{id="def-umklapp"}
两个声子并成一个，或者一个裂成两个，波矢都在布里渊区里取。前后波矢之和差一个不为 0 的倒格矢$\vb G$的，叫作翻转过程（umklapp process）。

它才真正拦得住热流。要两个声子这样并成一个，波矢得够大，能量和$\kB\theta_{\mathrm D}$差不多，冷了就少。

第二条，整齐被打破的地方也拦声子。同一种元素有轻有重的同位素（isotope）混在一起，就是一种。波长比原子间距长得多的声子，绕得过去，几乎不觉得。

两次被拦之间平均走的路记作$\ell$，叫作:term[平均自由程]{id="physics.thermal-physics.mean-free-path"}（mean free path）。热导率（thermal conductivity）约是${\frac13cv\ell}$，$c$是每单位体积的热容，$v$是声速。这和气体导热是一个算法，见[热传导与扩散](lesson:physics.thermal-physics.heat-conduction-diffusion)，这里当已知。几种拦法各自每走一米撞几次，次数相加，所以${\frac1\ell=\frac1{\ell_1}+\frac1{\ell_2}+\cdots}$。

### 这些结果有多可靠

- 支数、:term[声子]{id="physics.condensed-matter.phonon"}一份是$\hbar\omega$、中子的两条守恒，只要振动微小就成立，和弹簧怎样连无关。
- 链的式子是模型。真的食盐里，离子隔得很远也有电的作用。长波的:term[光学支]{id="physics.condensed-matter.optical-branch"}，纵波的频率约是横波的 1.6 倍。光吸收得最厉害的是横波的那个频率。
- 德拜模型给的概率，指数上大约准到一两成。铱、铁这样一种原子的金属合用。
- 离熔点不远时，抖动大了，三次项不再是小小的改正。

## 几何图像

讲解里的两幅图再看一眼。链的那幅，甲、乙是${k=0}$的:term[声学支]{id="physics.condensed-matter.acoustic-branch"}和:term[光学支]{id="physics.condensed-matter.optical-branch"}，丙、丁是${k=\frac\pi a}$的两支。乙里两种箭头的长短，和质量成反比，所以一格的质心不动。

铝的那幅，右端的虚线是:term[布里渊区]{id="physics.condensed-matter.brillouin-zone"}的边界。线和点到那里都变平。相邻两层在那里正好反着动，波不往前走，成了驻波（standing wave）。

下面是抖动的晶体给出的斑点。

:::anim{component="function-plot"}
range: { x: [0.3, 4.6], y: [0, 1.05] }
functions:
  - expr: "exp(-(2*pi*s*x)^2)*(sin(8*pi*x + 0.00008)/(8*sin(pi*x + 0.00001)))^2 + (1 - exp(-(2*pi*s*x)^2))/8"
    label: |
      平均的光强
sliders:
  - name: s
    min: 0
    max: 0.15
    step: 0.005
    default: 0.05
    label: |
      抖动的方均根是间距的几倍
:::

一排 8 个原子，抖动互不相干。横轴（图上写作 x）是$\frac{qa}{2\pi}$，纵轴（图上写作 y）是平均的光强，以钉死时最亮的为 1。

推动滑块，右边的峰先矮下去，底子慢慢抬高，没有一个峰挪开或者变宽。原子只有 8 个，底子才看得这么清楚。

## 例题

### 例 1　食盐里的弹簧有多硬

食盐晶体对波长$61\,\mu\mathrm m$的远红外光吸收得最厉害。用讲解的链，求连着钠和氯的弹簧有多硬。再问：光的波矢不是 0，凭什么用${k=0}$的频率？

原子质量取${m_1=23.0\,\mathrm u}$、${m_2=35.5\,\mathrm u}$，${1\,\mathrm u=1.661\times10^{-27}\,\mathrm{kg}}$。

**为什么想到这么做**：光的电场把正负离子往两边推，正是图里的乙。它的频率只含弹簧和两个质量。质量知道，频率量得到，弹簧就算得出。

**推导**：光的波矢是${k=\frac{2\pi}{61\,\mu\mathrm m}}$。:term[布里渊区]{id="physics.condensed-matter.brillouin-zone"}的边界是$\frac\pi a$，${a=0.564\,\mathrm{nm}}$。两者之比是$\frac{2a}{61\,\mu\mathrm m}$，不到五万分之一。在:term[光学支]{id="physics.condensed-matter.optical-branch"}上，这就是${k=0}$，相邻几千格步调都一致。

角频率是${\omega=\frac{2\pi c}\lambda\approx3.09\times10^{13}\,\mathrm{s^{-1}}}$。由${\omega^2=2C\bigl(\frac1{m_1}+\frac1{m_2}\bigr)}$，

$$
C=\frac{\omega^2}2\cdot\frac{m_1m_2}{m_1+m_2}\approx\frac{(3.09\times10^{13})^2}2\times2.32\times10^{-26}\,\mathrm{N/m}\approx11\,\mathrm{N/m} .
$$

挂一个一两重的鸡蛋，这样的弹簧要伸长四五厘米。原子之间的弹簧一点也不硬，振得快只是因为原子轻。

系数 2 不能漏。每个离子两边各有一根弹簧，不像[一氧化碳分子](lesson:physics.quantum-mechanics.oscillator-ladder)那样只有一根。

### 例 2　一粒中子点出一个点

用冷却的铝单晶做一次中子散射，下面的数是照真的曲线设的。中子进来时能量是$60.0\,\mathrm{meV}$，出去时是$31.6\,\mathrm{meV}$，方向偏了$46.1^\circ$。晶体摆得使波矢的改变正好沿立方体的一条棱。

铝是:term[面心立方]{id="physics.condensed-matter.face-centered-cubic"}（face-centered cubic），晶格常数${a=0.405\,\mathrm{nm}}$。沿这个方向，倒格矢的长度是$\frac{2\pi}a$的偶数倍，:term[布里渊区]{id="physics.condensed-matter.brillouin-zone"}的边界在$\frac{2\pi}a$。这粒中子留下的:term[声子]{id="physics.condensed-matter.phonon"}，能量和波矢各是多少？它落在上面那幅图的哪里？

**为什么想到这么做**：能量差给出$\hbar\omega$。两支波矢的长度由能量算，夹角已知，用余弦定理就得到$|\vb q|$。减去最近的倒格矢，剩下的是声子的波矢。

**推导**：中子的能量少了${60.0-31.6=28.4\,\mathrm{meV}}$，晶体多了一个这么大的声子。

中子的波矢长${k=\frac{\sqrt{2m_{\mathrm n}E}}\hbar}$，能量用毫电子伏时，是$6.947\sqrt E\,\mathrm{nm^{-1}}$。所以${k_0\approx53.8\,\mathrm{nm^{-1}}}$，${k\approx39.1\,\mathrm{nm^{-1}}}$，

$$
|\vb q|=\sqrt{53.8^2+39.1^2-2\times53.8\times39.1\cos46.1^\circ}\,\mathrm{nm^{-1}}\approx38.8\,\mathrm{nm^{-1}} .
$$

${\frac{2\pi}a\approx15.5\,\mathrm{nm^{-1}}}$，两者之比是$2.50$。最近的倒格矢是 2，剩下$0.50$。声子的波矢正好在 0 和边界的正中间，长约$7.8\,\mathrm{nm^{-1}}$。

图上这个位置，纵波的线在 30 上下，圆点在 28 上下，对得上。横波的只有 16，所以这是一个纵波的声子。这样摆，本来也看不见横波：横波的$\vb u$垂直于$\vb q$，讲解里的$\vb q\cdot\vb u$是 0。

中子丢掉的动量有$2.50$份，声子的晶体动量只有$0.50$份。另外 2 份是倒格矢的，连同那半份，其实都由整块晶体接住了。

再转动晶体，换个角度去收，就点出下一个点。一条曲线就是这样一粒一粒数出来的。

## 常见误区

- 「平均要丢$E_R$，所以每次都丢$E_R$。」平均没有错，每次却是整份整份地丢。有时一份也不丢，有时丢得比$E_R$多。一份不丢的占多少，要看$E_R$和一份哪个大：室温下铁-57 有八成，铱不到百分之一。
- 「核没有后退，动量就不守恒了。」动量一点不少，由整块晶体接住。质量大，同样的动量只要极小的能量。
- 「一个:term[声子]{id="physics.condensed-matter.phonon"}就是一个原子在抖。」它是一个简正模升了一级，全部原子都参加。每个原子分到的不过是$10^{-23}$份。
- 「温度越高，斑点越宽。」斑点只变暗，宽窄由晶体的大小定。热膨胀会让斑点挪一点位置，那是格子的平均间距变了，不是抖动本身。
