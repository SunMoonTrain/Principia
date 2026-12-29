---
id: physics.quantum-field-theory.qed-processes
title: |
  量子电动力学的树图
goal: |
  会读出量子电动力学的规则，用迹算正负电子变成 μ 子对的截面，并由此数出夸克有几种颜色。
prerequisites: [physics.quantum-field-theory.feynman-diagrams, physics.quantum-field-theory.photon-field]
minutes: 109
summary: |
  算准正负电子变 μ 子对的截面，拿它当尺子，数出夸克的颜色。
status: reviewed
---

## 这一节要回答的问题

正电子和电子迎头对撞，有时两个都不见了，飞出一对 μ 子（muon）。有时飞出一堆强子（hadron），就是 π 介子、质子这一类。

数一数两种事例，相除，得到一个数。这个数里藏着:term[夸克]{id="physics.quantum-field-theory.quark"}（quark）有几种「:term[颜色]{id="physics.quantum-field-theory.color-charge"}」（color）。

颜色从来没有人看见过，单独一个夸克也没有人抓到过。只数了两种碰撞，怎么就数得出来？

## 讲解

### 只有一张图

强子先放一边，看最干净的一件事：正电子和电子变成一对 μ 子。μ 子和电子的电荷相同，质量是$105.7\,\mathrm{MeV}$，约是电子的 207 倍。

画图。电子和 μ 子是两种场，光在一个点上只碰其中一种。所以进来的两条线只能先并到一个点上，变成光子，再分成 μ 子对。最低一次，只有一张图。

这张图有两个点，四条外面的线，一条中间的线。[费曼图的规则](lesson:physics.quantum-field-theory.feynman-diagrams#thm-feynman-rules)说，看着图从头乘到尾，就是振幅。可是那些规则是给一个小世界写的，那里的粒子没有自旋。

换成真的电子和光，还缺三样东西：点上乘什么，外面的线乘什么，中间的线乘什么。一样一样去要。

### 电子和光，在一点上碰头

用:term[自然单位]{id="physics.quantum-field-theory.natural-units"}（natural units），电磁学取${\varepsilon_0=1}$，所以${\alpha=\frac{e^2}{4\pi}\approx\frac1{137}}$，$e$是正的。场算符不戴帽子。

先看点。电磁场进:term[狄拉克方程]{id="physics.quantum-field-theory.dirac-equation"}（Dirac equation）的办法，是把$\partial_\mu$换成[$\partial_\mu+iqA_\mu$](lesson:physics.quantum-field-theory.dirac-equation#thm-dirac-moment)。解出对时间的导数，右边就多了一份：

$$
i\partial_t\psi=(\text{自由的一份})+q\,\gamma^0\gamma^\mu A_\mu\,\psi .
$$

这一份就是单个粒子和光碰头的能量。照:term[狄拉克场]{id="physics.quantum-field-theory.dirac-field"}（Dirac field）的老办法，把它夹在$\psi^\dagger$和$\psi$当中，对空间积分：

$$
W=q\int\bar\psi\gamma^\mu\psi\,A_\mu\,\dd^3x .
$$

::anchor{id="def-quantum-electrodynamics"}
带电的狄拉克场和电磁场都量子化，两者只照${W=\int j^\mu A_\mu\,\dd^3x}$互相作用，${j^\mu=q\bar\psi\gamma^\mu\psi}$。有几种带电的粒子，就把几份$j^\mu$加起来。这套理论叫作:term[量子电动力学]{id="physics.quantum-field-theory.quantum-electrodynamics"}（quantum electrodynamics，QED）。

读法：$\bar\psi\gamma^\mu\psi$是粒子的流，乘上电荷就是电流。电流碰上电磁场，只有这一种碰法。

为什么是这个样子：静止的电荷只剩${j^0A^0}$，正是电荷乘电势。[不动的两个电荷](lesson:physics.quantum-field-theory.propagators#thm-vector-repulsion)用的也是它，只是那里写在拉格朗日密度里，差一个负号。

边界情况：电子的${q=-e}$。带电却没有自旋的粒子，点上的数不是这样。中子不带电，却有磁矩，也不归这一条管。

小世界里${W=g\int\phi\chi^\dagger\chi\,\dd^3x}$，点上乘$-ig$。照样读，这里的点乘$-iq\gamma^\mu$。它是一个矩阵，还带着一个指标，等着和光子线的指标配上。

再看外面的线。[展开式](lesson:physics.quantum-field-theory.dirac-field#def-dirac-continuum)里已经写好了：

- $\psi$取走一个电子，留下$u(\vb p)e^{-ip\cdot x}$。它也造出正电子，留下$v(\vb p)e^{+ip\cdot x}$。
- $\bar\psi$造出一个电子，留下$\bar u(\vb p)e^{+ip\cdot x}$。它也取走正电子，留下$\bar v(\vb p)e^{-ip\cdot x}$。

所以小世界里外线乘 1，这里乘一个旋量。箭头照旧跟着粒子数走，正电子的箭头逆着它飞的方向。

### 光子的线

只剩中间那条光子线了，它麻烦一些。[光子那一节](lesson:physics.quantum-field-theory.photon-field#def-photon-mode)取的是库仑规范（Coulomb gauge），只有两种横的偏振（polarization）会振动。$A^0$不振动，它被电荷死死定住，当场就给出库仑的能量。

所以两股电流之间有两份来往，要加起来。

::anchor{id="thm-photon-line"}
**定理（光子线）**　最低一次，两股电流${J^\mu}$、${J'^\mu}$经电磁场互相作用，都满足守恒${k_\mu J^\mu=k_\mu J'^\mu=0}$，$k$是传过去的四维动量。那么横的偏振和库仑能量两份合起来，等于每头乘$-iJ$，中间的线乘${\frac{-ig_{\mu\nu}}{k^2+i\varepsilon}}$。

:::proof
**证明思路**：横的两种偏振，各是一个没有质量的[标量场](lesson:physics.quantum-field-theory.photon-field#thm-photon-oscillators)，:term[传播子]{id="physics.quantum-field-theory.propagator"}（propagator）是$\frac i{k^2}$。两头的作用是$-\vb J\cdot\vb A$，点上各乘$+i$。两种偏振加起来，只留下横的部分。记${\rho=J^0}$，

$$
-\frac i{k^2}\Bigl(\vb J\cdot\vb J'-\frac{(\vb k\cdot\vb J)(\vb k\cdot\vb J')}{|\vb k|^2}\Bigr) .
$$

库仑的一份是电荷乘电荷，除以$|\vb k|^2$，前面是$-i$，写成${-i\frac{\rho\rho'}{|\vb k|^2}}$。

守恒说${\vb k\cdot\vb J=k^0\rho}$，另一股也一样。代进去，含$\rho\rho'$的几项合成

$$
\frac{-i\rho\rho'}{k^2|\vb k|^2}\bigl(k^2-(k^0)^2\bigr)=\frac{+i\rho\rho'}{k^2} ,
$$

因为${k^2=(k^0)^2-|\vb k|^2}$。总共是${\frac i{k^2}(\rho\rho'-\vb J\cdot\vb J')=\frac{i\,J_\mu J'^\mu}{k^2}}$，和定理写的一样。
:::

读法：分开看，一份是瞬时的，另一份要跑路。合起来，四个分量平等，换惯性系样子不变。

$-g_{\mu\nu}$的正负号也说得通。三个空间的分量，线是$+\frac i{k^2}$，和没有质量的:term[标量场]{id="physics.quantum-field-theory.scalar-field"}（scalar field）一样。时间的那个反号，所以同号的电荷相斥。

边界情况：电流守恒这一条，树图里的外线自己保证。拿下面要用的$\bar v\gamma^\mu u$来看，${k=p_1+p_2}$。由:term[狄拉克方程]{id="physics.quantum-field-theory.dirac-equation"}，${\gamma^\mu p_{1\mu}u=mu}$，${\bar v\gamma^\mu p_{2\mu}=-m\bar v}$，加起来正好是 0。

### 规则齐了，写那张图

三样都有了，收成两张卡片。

::anchor{id="thm-qed-rules"}
**定理（:term[量子电动力学]{id="physics.quantum-field-theory.quantum-electrodynamics"}的规则）**　作用是${W=\sum q\int\bar\psi\gamma^\mu\psi A_\mu\,\dd^3x}$，只取连成一片、外线上不另挂圈的图，$i\mathcal M$是它们连同正负号的和，算到有圈的阶时，外线的归一化还要另外修正。每个点乘$-iq\gamma^\mu$，四维动量在点上守恒。光子线乘${\frac{-ig_{\mu\nu}}{k^2+i\varepsilon}}$，带电粒子的线乘${\frac{i(\gamma^\mu p_\mu+m)}{p^2-m^2+i\varepsilon}}$，$p$顺着箭头。守恒定不下来的动量，照旧各添一个${\int\frac{\dd^4k}{(2\pi)^4}}$。

::anchor{id="thm-qed-external-lines"}
**定理（外线）**　量子电动力学的图里，进来的粒子乘$u$，出去的乘$\bar u$。进来的:term[反粒子]{id="physics.quantum-field-theory.antiparticle"}（antiparticle）乘$\bar v$，出去的乘$v$。光子乘偏振矢量，出去的取共轭。沿着一条带箭头的线写矩阵，从箭头指着的那一头写起，逆着箭头一路写回去。

:::proof
**证明思路**：点、外线、光子线，上面都读过了。带电粒子的线，是$\psi$和$\bar\psi$的:term[编时]{id="physics.quantum-field-theory.time-ordering"}（time ordering）平均。$\psi$的时刻较晚时，它是[$(i\gamma^\mu\partial_\mu+m)D(x)$](lesson:physics.quantum-field-theory.dirac-field#thm-dirac-microcausality)。

$\bar\psi$的时刻较晚时，编时添一个负号，反粒子的一份成了${+(i\gamma^\mu\partial_\mu+m)D(-x)}$。两份合成${(i\gamma^\mu\partial_\mu+m)D_{\mathrm F}(x)}$，动量里就是那个式子。
:::

读法：和小世界一样，看图写式子。多出来的只是矩阵，它们逆着箭头写。

多换一个光子，多两个点，机会里多乘约$\frac{\alpha}\pi$，千分之几。能量比电子的:term[静能]{id="physics.special-relativity.rest-energy"}（rest energy）高得多时，常常还要乘上一个对数，会到百分之几。所以只画头几张图就很准。

回到那张图。记电子、正电子的四维动量是$p_1$、$p_2$。出去的 μ 子带负电的是$k_1$，带正电的是$k_2$。

总能量的平方是${s=(p_1+p_2)^2}$，见[三个数](lesson:physics.quantum-field-theory.feynman-diagrams#def-mandelstam)那里，它正是光子线的$k^2$。照规则写，

$$
i\mathcal M=\bigl[\bar v(\vb p_2)\,ie\gamma^\mu u(\vb p_1)\bigr]\frac{-ig_{\mu\nu}}s\bigl[\bar u(\vb k_1)\,ie\gamma^\nu v(\vb k_2)\bigr] .
$$

三个$i$收拾一下，:term[不变振幅]{id="physics.quantum-field-theory.invariant-amplitude"}（invariant amplitude）是

$$
\mathcal M=\frac{e^2}s\,\bigl[\bar v(\vb p_2)\gamma^\mu u(\vb p_1)\bigr]\bigl[\bar u(\vb k_1)\gamma_\mu v(\vb k_2)\bigr] .
$$

两个方括号，一个管进来的一对，一个管出去的一对，中间一个光子。

规则里还差一条正负号。这一节只有一张图，用不到它，后面的节要用，先记在这里。

::anchor{id="thm-fermion-signs"}
**定理（费米子的正负号）**　量子电动力学的两张图，只差对调两条同种费米子的外线时，相差一个负号。进来的反粒子和出去的粒子，也算同种。每个闭合的费米子圈再乘$-1$，圈上的矩阵取迹（trace），也就是对角线上的数加起来。

:::proof
**证明思路**：费米子的:term[维克定理]{id="physics.quantum-field-theory.wick-theorem"}（Wick's theorem）每对调一次变号。对调两条外线，正好多对调一次。

圈上的线首尾相接，场的次序是${\bar\psi\psi\,\bar\psi\psi\cdots}$。要把最前面的$\bar\psi$搬到最后面，才配得成一对对的$\psi\bar\psi$。它跨过奇数个场，所以有$-1$。
:::

读法：只有一张图时，它改不了机会。两张图相加时，加和减就是两个答案，两个电子互相弹开就有这样的两张。圈的$-1$，见[圈图、重整化和跑动的电荷](lesson:physics.quantum-field-theory.vacuum-polarization)。

### 先猜角分布

先不急着算。能量很高，电子、μ 子都快得像没有质量。只看自旋和角动量，就猜得出 μ 子爱往哪边飞。

没有质量时，左手和右手[各走各的](lesson:physics.quantum-field-theory.dirac-equation#def-weyl-equation)。流也是各自一份，${\bar\psi\gamma^\mu\psi}$里没有左手配右手的项。

先看右手的一份。它取走的电子，自旋顺着运动。

它取走的正电子呢？[π 介子那里](lesson:physics.quantum-field-theory.decay-rates#thm-helicity-suppression)见过，左手场的反中微子，自旋顺着运动。把左右对调，右手场的:term[反粒子]{id="physics.quantum-field-theory.antiparticle"}就逆着运动。

电子朝右飞，自旋朝右。正电子朝左飞，自旋逆着它，也朝右。两份$\frac12$加起来，沿束流的角动量是$+1$。换成左手的一份，是$-1$。

μ 子对也一样。沿着 μ 子飞的那条线看，角动量不是$+1$就是$-1$。

![左边是费曼图：e⁻ 和 e⁺ 的线从左边并到一个点，一条波浪线标着光子，到右边的点再分成 μ⁻ 和 μ⁺。右边是碰撞的样子：e⁻ 从左、e⁺ 从右飞向正中，两支粗箭头都朝右，表示自旋。μ⁻ 沿着和束流成 60 度的方向往右上飞，μ⁺ 往左下飞，两支粗箭头都朝右上](spins.svg)

细箭头是运动，粗箭头是自旋。左边进来的合成朝右的 1，出去的合成朝 μ 子方向的 1。两个方向差$\theta$，光子的角动量要从一个方向读到另一个方向。

::anchor{id="thm-helicity-angle"}
**定理（角分布）**　正负电子经一个光子变成 μ 子对，总动量是 0，两种粒子的质量都略去。$\theta$是$\mu^-$和$e^-$两个飞行方向的夹角。那么自旋确定的过程只有四种的振幅不是 0：电子、$\mu^-$同是右手或者同是左手时，大小正比于${1+\cos\theta}$，一左一右时正比于${1-\cos\theta}$，比例系数相同。各种自旋加起来，机会正比于${1+\cos^2\theta}$。

:::proof
**证明**：光子线的四维动量是${(\sqrt s,\vb 0)}$。电流守恒说${\sqrt s\,J^0=0}$，只剩三个空间分量，转动时像一个矢量，所以角动量是 1。

现在要把它换个方向去读。转动时怎样变，只看角动量是几、沿轴是几，不管它由什么拼成。所以挑一个最好算的来代替。[两个自旋$\frac12$都朝着束流](lesson:physics.quantum-mechanics.adding-angular-momenta#thm-singlet-triplet)，合起来角动量也是 1，沿束流也是$+1$。

转$\theta$以后去读，[每个朝新方向的振幅](lesson:physics.quantum-mechanics.spin#thm-spin-direction)是$\cos\frac\theta2$，朝反方向的是$\sin\frac\theta2$。

两个都要对上，所以是乘积：

$$
\cos^2\frac\theta2=\frac{1+\cos\theta}2,\qquad\sin^2\frac\theta2=\frac{1-\cos\theta}2 .
$$

前面的系数呢？电磁作用不认左右，而且两个点各自不认，可以各照各的镜子。

单看右边那个点，光子变成右手的一对，照镜子就是变成左手的一对，大小相同。左边的点也一样。所以四种的系数相同。

四种平方加起来，是${2(1+\cos\theta)^2+2(1-\cos\theta)^2=4(1+\cos^2\theta)}$。
:::

读法：电子的自旋往哪边，出来的就尽量往哪边。右手的电子爱变成往前飞的右手$\mu^-$，正后方一个也没有。

没有挑过自旋时，左右各半，前后就一样多了。沿束流的方向，是垂直方向的两倍。

边界情况：这里没有用到迹，也不知道总数是多少。质量不能略时，左右会混，见后面。

### 两个撞两个，截面是多少

要知道总数，得把$|\mathcal M|^2$变成截面（cross section）。衰变率那一节只在题里推过一条，要求各个方向一样。现在方向不一样，进来和出去的动量大小也可以不同。

::anchor{id="thm-two-body-cross-section"}
**定理（两体到两体的截面）**　两个粒子碰撞，变成两个不同的粒子，总动量是 0，总能量是$\sqrt s$。碰前、碰后每个粒子的动量大小是$p_i$、$p_f$，${p_i>0}$，:term[不变振幅]{id="physics.quantum-field-theory.invariant-amplitude"}是$\mathcal M$，只算到最低一次。那么微分截面是${\dv\sigma\Omega=\frac1{64\pi^2s}\,\frac{p_f}{p_i}\,|\mathcal M|^2}$。没有挑过始态的自旋就取平均，不看末态的自旋就求和。

:::proof
**证明**：箱子体积是$V$，里面各有一个粒子，能量是$E_1$、$E_2$。照[衰变率的证明](lesson:physics.quantum-field-theory.decay-rates#thm-decay-rate)再数一遍，始态多一个粒子，就多一个$\frac1{2E_2V}$。单位时间里碰出结果的机会是

$$
\frac1{4E_1E_2V}\int|\mathcal M|^2\,\dd\Phi_2 .
$$

它又等于$\frac{\sigma v}V$，这是[截面的定义](lesson:physics.quantum-mechanics.cross-sections#def-scattering-cross-section)：一个靶，单位面积每秒穿过$\frac vV$个。$v$是相对速率，两个迎面来，${v=\frac{p_i}{E_1}+\frac{p_i}{E_2}=\frac{p_i\sqrt s}{E_1E_2}}$。所以${\sigma=\frac1{4p_i\sqrt s}\int|\mathcal M|^2\,\dd\Phi_2}$。

再看末态。[两体衰变率](lesson:physics.quantum-field-theory.decay-rates#thm-two-body-rate)的证明里，全部方向的:term[不变相空间]{id="physics.quantum-field-theory.invariant-phase-space"}（Lorentz-invariant phase space）是$\frac{p_f}{4\pi\sqrt s}$。各个方向平摊，每单位立体角是$\frac{p_f}{16\pi^2\sqrt s}$。乘起来就是结论。
:::

读法：$|\mathcal M|^2$说多好走，$p_f$说末态有多少路，$\frac1{p_i}$说慢的粒子彼此待得久。

边界情况：末态两个粒子一样时，对全部方向积分要再除以 2。${p_i\to0}$时式子变成无穷大，那是因为截面拿速率去除，单位时间的机会仍旧有限。

### 自旋不看，就变成迹

进来的有四种自旋搭配，出去的也有四种。逐个算太烦。有一个窍门：先平方，再加起来，旋量就全不见了。

看第一个方括号。取共轭时，用${\gamma^0(\gamma^\nu)^\dagger\gamma^0=\gamma^\nu}$，${(\bar v\gamma^\nu u)^*=\bar u\gamma^\nu v}$。所以

$$
\sum_{\text{自旋}}(\bar v\gamma^\mu u)(\bar v\gamma^\nu u)^*=\sum_{\text{自旋}}\bar v\,\gamma^\mu\,u\bar u\,\gamma^\nu\,v .
$$

中间的$u\bar u$对自旋求和，[已经算过](lesson:physics.quantum-field-theory.dirac-field#thm-spin-sums)，是${\gamma\cdot p_1+m}$。这里${\gamma\cdot p}$是$\gamma^\mu p_\mu$的简写。

头上的$\bar v$和尾上的$v$也想凑成$v\bar v$。一行乘一列是一个数，等于那一列乘那一行得到的矩阵的迹，所以可以把$v$搬到最前面：

$$
\sum_{\text{自旋}}(\bar v\gamma^\mu u)(\bar v\gamma^\nu u)^*=\tr\bigl[(\gamma\cdot p_2-m)\,\gamma^\mu\,(\gamma\cdot p_1+m)\,\gamma^\nu\bigr] .
$$

旋量没有了，剩下几个:term[伽马矩阵]{id="physics.quantum-field-theory.gamma-matrices"}（gamma matrices）乘积的迹。只要三条规则。

::anchor{id="thm-gamma-traces"}
**定理（三条迹）**　对:term[狄拉克方程]{id="physics.quantum-field-theory.dirac-equation"}里的$\gamma^\mu$：奇数个相乘，迹是 0。两个相乘，${\tr(\gamma^\mu\gamma^\nu)=4g^{\mu\nu}}$。四个相乘，${\tr(\gamma^\mu\gamma^\nu\gamma^\rho\gamma^\sigma)=4(g^{\mu\nu}g^{\rho\sigma}-g^{\mu\rho}g^{\nu\sigma}+g^{\mu\sigma}g^{\nu\rho})}$。

:::proof
**证明**：每个$\gamma^\mu$都把左手换成右手，右手换成左手，两块在对角线上都是 0。奇数个乘起来还是换边，所以迹是 0。

两个：迹里可以把最前面的挪到最后面，所以${\tr(\gamma^\mu\gamma^\nu)}$是${\frac12\tr(\gamma^\mu\gamma^\nu+\gamma^\nu\gamma^\mu)=g^{\mu\nu}\tr1=4g^{\mu\nu}}$。

四个：让$\gamma^\mu$往右一步步挪，每越过一个，变一次号，多出一份$2g$。越过三个以后，

$$
\begin{aligned}
\tr(\gamma^\mu\gamma^\nu\gamma^\rho\gamma^\sigma)={}&2g^{\mu\nu}\tr(\gamma^\rho\gamma^\sigma)-2g^{\mu\rho}\tr(\gamma^\nu\gamma^\sigma)\\
&+2g^{\mu\sigma}\tr(\gamma^\nu\gamma^\rho)-\tr(\gamma^\nu\gamma^\rho\gamma^\sigma\gamma^\mu) .
\end{aligned}
$$

最后一项把$\gamma^\mu$从尾挪回头，就是左边自己。移过去，除以 2，再用两个的那条。
:::

读法：四个指标两两配对，一共三种配法，中间交叉的那种带负号。又是握手。

边界情况：这里的乘积里不能夹着只认左手的东西。弱作用要那样的迹，见[弱作用和标准模型](lesson:physics.quantum-field-theory.electroweak-theory)。

### 把 μ 子对算出来

电子的质量可以丢。丢掉的相对大小是$\frac{m_e^2}s$，能量有几个$\mathrm{GeV}$时，不到千万分之一。μ 子的质量$m$留着。

进来的一对，记作$L^{\mu\nu}$。里面有四个:term[伽马矩阵]{id="physics.quantum-field-theory.gamma-matrices"}，用四个的那条迹：

$$
\begin{aligned}
L^{\mu\nu}&=p_{2\alpha}\,p_{1\beta}\,\tr(\gamma^\alpha\gamma^\mu\gamma^\beta\gamma^\nu)\\
&=4\,p_{2\alpha}\,p_{1\beta}\bigl(g^{\alpha\mu}g^{\beta\nu}-g^{\alpha\beta}g^{\mu\nu}+g^{\alpha\nu}g^{\mu\beta}\bigr)\\
&=4\bigl[p_2^\mu p_1^\nu+p_1^\mu p_2^\nu-g^{\mu\nu}\,p_1\cdot p_2\bigr] .
\end{aligned}
$$

出去的一对照样算，只多一项。两个质量一正一负，相乘是$-m^2$，再乘两个的那条迹：

$$
N_{\mu\nu}=4\bigl[k_{1\mu}k_{2\nu}+k_{2\mu}k_{1\nu}-g_{\mu\nu}(k_1\cdot k_2+m^2)\bigr] .
$$

两样乘在一起，指标配上。前面的${4\times4}$先放一边，记${A=p_1\cdot p_2}$，${B=k_1\cdot k_2}$。不含$g$的几项，给出${2(p_1\cdot k_1)(p_2\cdot k_2)+2(p_1\cdot k_2)(p_2\cdot k_1)}$。含$g$的有三项：

- 进来的一对出$g$，出去的一对出头两项，得$-2AB$。
- 反过来，进来的出头两项，出去的出$g$，得$-2A(B+m^2)$。
- 两边都出$g$，${g^{\mu\nu}g_{\mu\nu}=4}$，得$+4A(B+m^2)$。

加起来，$AB$全抵消，只剩$2Am^2$。所以

$$
L^{\mu\nu}N_{\mu\nu}=32\bigl[(p_1\cdot k_1)(p_2\cdot k_2)+(p_1\cdot k_2)(p_2\cdot k_1)+m^2\,p_1\cdot p_2\bigr] .
$$

代动量。每个粒子的能量都是${E=\frac{\sqrt s}2}$，μ 子的速率是${\beta=\sqrt{1-\frac{4m^2}s}}$。于是

$$
p_1\cdot p_2=2E^2,\qquad p_1\cdot k_1=p_2\cdot k_2=E^2(1-\beta\cos\theta) ,
$$

另外两个把$-$换成$+$。进来的四种自旋取平均，除以 4，

$$
\frac14\sum|\mathcal M|^2=\frac{e^4}{4s^2}L^{\mu\nu}N_{\mu\nu}=e^4\Bigl[1+\frac{4m^2}s+\Bigl(1-\frac{4m^2}s\Bigr)\cos^2\theta\Bigr] .
$$

能量很高时，方括号就是${1+\cos^2\theta}$，猜对了。有质量时，把它改写成${(1+\cos^2\theta)+\frac{4m^2}s\sin^2\theta}$。多出的一项，正是左右手混起来以后，沿 μ 子方向的角动量也可以是 0。

套上截面的式子，${\frac{p_f}{p_i}=\beta}$，对方向积分。${\cos^2\theta}$的平均是$\frac13$，所以：

::anchor{id="thm-muon-pair"}
**定理（μ 子对的截面）**　总动量是 0 的参考系里，正负电子对撞，自旋没有挑过，只算一个光子的树图，略去电子的质量。μ 子的质量是$m$，${s>4m^2}$。那么${\dv\sigma\Omega=\frac{\alpha^2}{4s}\sqrt{1-\frac{4m^2}s}\,\bigl[1+\frac{4m^2}s+\bigl(1-\frac{4m^2}s\bigr)\cos^2\theta\bigr]}$，总截面是${\sigma=\frac{4\pi\alpha^2}{3s}\sqrt{1-\frac{4m^2}s}\,\Bigl(1+\frac{2m^2}s\Bigr)}$。

::anchor{id="thm-point-cross-section"}
**定理（高能的极限）**　条件同[μ 子对的截面](lesson:physics.quantum-field-theory.qed-processes#thm-muon-pair)，${s\gg m^2}$时，总截面趋于${\sigma_0=\frac{4\pi\alpha^2}{3s}}$。换成数，是${\frac{86.9\,\mathrm{nb}}{s/\mathrm{GeV^2}}}$，$1\,\mathrm{nb}$是$10^{-9}$靶恩（barn），也就是$10^{-33}\,\mathrm{cm^2}$。

读法：不看质量，$\sigma$只能是$\frac{\alpha^2}s$乘一个数，因为面积是能量的$-2$次方。费这么多力气，算的就是$\frac{4\pi}3$。

带质量的因子$\sqrt{1-\frac{4m^2}s}\bigl(1+\frac{2m^2}s\bigr)$，两头都有意思。刚过门槛时，前一个根号近于 0，没有路可走，各个方向一样多。

能量高时，根号近似少掉$\frac{2m^2}s$，后一个括号正好补回来。所以能量高时，它离 1 只差$\frac{m^4}{s^2}$的量级。[真空极化](lesson:physics.quantum-field-theory.vacuum-polarization)会直接用这个因子。

边界情况有两个：

- 多画的图里有圈，也可以多放出一个光子，把结果挪动百分之几。实验先照理论扣掉这些，再来比。
- 能量到几十$\mathrm{GeV}$，还有一种很重的$Z$粒子也能走光子的位置。总数先不大动，前后却不再一样多，见[弱作用和标准模型](lesson:physics.quantum-field-theory.electroweak-theory)。

### 换成夸克，只改两个数

::anchor{id="def-quark"}
自旋是$\frac12$、受强作用、至今看不出里面还有东西的一类粒子，叫作:term[夸克]{id="physics.quantum-field-theory.quark"}（quark）。质子、中子、π 介子这些强子，就由它们拼成。夸克已知有六味（flavor）。以$e$为单位，u、c、t 的电荷是$\frac23$，d、s、b 的是$-\frac13$，反夸克的正好反号。

读法：质子是两个 u、一个 d，${\frac23+\frac23-\frac13=1}$。中子是一个 u、两个 d，加起来是 0。

为什么单立一类：强子有几百种，它们不过是这几味的各种拼法。电子和 μ 子不受强作用，不算夸克。1964 年盖尔曼（Murray Gell-Mann）和茨威格（George Zweig）各自提出来，那时只要 u、d、s 三味。

边界情况：没有人见过单独一个夸克。它们总是几个一起，合成整数的电荷。

每一味还分几种:term[颜色]{id="physics.quantum-field-theory.color-charge"}（color）。名字在[规范原理那一节](lesson:physics.quantum-field-theory.non-abelian-gauge-fields#def-color-charge)起过，和看得见的颜色无关。那里说有三种。这里先不信，记作$N_{\mathrm c}$种，让实验来数。

正负电子变成一对夸克，还是那张图。夸克也是自旋$\frac12$，只是电荷不同。第二个点上的$-e$换成${Q_fe}$，下标说的是哪一味。

只换这一个数，是有前提的：夸克要像 μ 子一样，是一个点。它要是一小团，点上的数就会随能量变。μ 子自己是不是一个点，第 8 题去查。

::anchor{id="thm-r-ratio"}
**定理（数颜色）**　正负电子对撞，只算一个光子的树图，夸克当作一个点，略去它的质量和:term[胶子]{id="physics.quantum-field-theory.gluon"}（gluon）的作用，总能量避开各味的门槛和共振的峰。设每一味有$N_{\mathrm c}$种颜色，电荷都是$Q_fe$，造出的夸克对总会变成强子。那么变成强子的截面和${\frac{4\pi\alpha^2}{3s}}$之比是${R=N_{\mathrm c}\sum_fQ_f^2}$，对造得出来的各味求和。

:::proof
**证明**：一味、一种颜色的夸克对，振幅是 μ 子对的$-Q_f$倍，截面是$Q_f^2$倍。味不同、颜色不同，是不同的末态，机会相加。光子不认颜色，每种颜色给出一样多，所以乘$N_{\mathrm c}$。
:::

读法：μ 子对是一把尺子。截面里算不准的、亮度里量不准的，一除就没有了，剩下的只是数人头。

夸克飞不出来，凭什么能这样数？造出一对夸克，只要约$\frac1{\sqrt s}$这么久。总能量$3\,\mathrm{GeV}$时，光在这段时间里走不到十分之一飞米。

它们飞开约一飞米，才被强作用揪住，拼成强子。那时生米已成熟饭：变成哪些强子，后来的事说了算，变不变，前面早已定了。这是道理，不是证明。

误差有多大？强作用在这么短的距离里也不是 0，夸克会放出胶子。最低一次，$R$要乘${1+\frac{\alpha_s}\pi}$（只叙述）。

$\alpha_s$说强作用有多强，好比电磁的$\alpha$。$3\,\mathrm{GeV}$处它约是$0.25$，所以$R$多出近一成。能量越高，它越小，见[渐近自由](lesson:physics.quantum-field-theory.asymptotic-freedom)。

门槛和峰附近，这个道理不管用。那里夸克飞得慢，来得及互相拉扯，$R$忽高忽低。

## 几何图像

![横轴是总能量，从 2 到 50 吉电子伏，刻度按倍数排。纵轴是 R，从 0 到 5。实线是三种颜色的三级台阶，高 2、3.33、3.67，在 3.7 和 10.6 处升高。虚线是没有颜色的台阶，高 0.67、1.11、1.22。北京谱仪的四个点在 2.2 到 2.35 之间，CLEO 的四个点在 3.5 到 3.6 之间，JADE 的一条横杠在 4.13，都靠近实线、略高一些](r-steps.svg)

$R$量了半个世纪，这里只挑了三家。实线是三种:term[颜色]{id="physics.quantum-field-theory.color-charge"}的树图，虚线是没有颜色的。点都比实线高一点，CLEO 最后的一点紧挨着第三级台阶，还没有跨上去。竖线是误差，北京谱仪和 CLEO 的差不多都被圆点盖住了。

3.7 到 5 之间量到的$R$忽高忽低，那里的点没有画。几处极窄的峰也没有画。

:::anim{component="function-plot"}
range: { x: [0, 180], y: [0, 2.2] }
functions:
  - expr: "1 + a^2 + (1-a^2)*cos(x*pi/180)^2"
    label: |
      每单位立体角里的多少
sliders:
  - name: a
    min: 0
    max: 1
    step: 0.1
    default: 0
    label: |
      $\frac{2m}{\sqrt s}$
:::

横轴（图上写作 x）是$\mu^-$偏开电子方向的角度，单位是度。纵轴（图上写作 y）是${1+\frac{4m^2}s+(1-\frac{4m^2}s)\cos^2\theta}$，前面共同的因子没有画。滑块在最左边时，质量不起作用，两头是中间的两倍。拉到最右边，刚到门槛，成了一条平线。

## 例题

### 例 1　北京的对撞机，一秒出几对 μ 子

北京正负电子对撞机（BEPCII）2016 年达到设计的亮度（luminosity），每秒每平方厘米$1.0\times10^{33}$。亮度乘截面，就是每秒的次数。总能量取$3.773\,\mathrm{GeV}$，只算树图。

（1）每秒出几对 μ 子？μ 子的质量改动了多少？

（2）谱仪约只看得见${|\cos\theta|<0.93}$的径迹。它收得到几成？

**为什么想到这么做**：截面的式子现成，只要看清质量那个因子离 1 多远。第二问不能拿角度的份额直接乘，因为 μ 子不是各个方向一样多。

**推导**：（1）${s=14.24\,\mathrm{GeV^2}}$，${\sigma_0=\frac{86.9}{14.24}=6.10\,\mathrm{nb}}$，就是$6.10\times10^{-33}\,\mathrm{cm^2}$。乘上亮度，每秒约 6 对。

${\frac{4m^2}s=0.0031}$，记作$x$。因子${\sqrt{1-x}\,(1+\frac x2)}$展开，一次项抵消，剩下约${-\frac38x^2}$，是$-4\times10^{-6}$。质量完全看不出来。

（2）记${c=\cos\theta}$。方向按${1+c^2}$分布，收到的份额是

$$
\frac{\int_{-0.93}^{0.93}(1+c^2)\,\dd c}{\int_{-1}^1(1+c^2)\,\dd c}=\frac34\Bigl(0.93+\frac{0.93^3}3\Bigr)=0.90 .
$$

所以每秒收到五对半。各个方向一样多的话，份额会是$0.93$。

**白话**：两束里各有几万亿个粒子，每秒对穿上亿次，一秒只碰出六对 μ 子。可是六对已经够多，一天就是五十万对，这把尺子可以量得很细。

μ 子爱贴着束流飞，丢掉的就比想的多一些。拿错了角分布，尺子当场就偏了百分之三。实验里和强子比的那个分母，因此常用算出来的截面，不直接数 μ 子。

### 例 2　数台阶

（1）三种:term[颜色]{id="physics.quantum-field-theory.color-charge"}时，$R$在各段能量里该是多少？没有颜色呢？u、d、s 都轻，c 的门槛约在$3.7\,\mathrm{GeV}$，b 的约在$10.6\,\mathrm{GeV}$。

（2）和量到的比：北京谱仪（BESIII）2022 年发表，$3.08\,\mathrm{GeV}$处${2.28\pm0.05}$。CLEO 2007 年发表，$8.38\,\mathrm{GeV}$处${3.58\pm0.07}$。汉堡的 JADE 1980 年代在 40 到 47 GeV 之间平均得${4.13\pm0.16}$。

**为什么想到这么做**：$R$只看电荷的平方和。能量每过一道门槛，和里就多一项。$N_{\mathrm c}$是总的倍数，所以每一级都能单独把它数一遍。

**推导**：（1）电荷的平方，u、c 是$\frac49$，d、s、b 是$\frac19$。

| 总能量 | 造得出来的 | ${\sum Q_f^2}$ | ${N_{\mathrm c}=3}$时的$R$ |
| --- | --- | --- | --- |
| 3.7 GeV 以下 | u、d、s | $\frac23$ | $2$ |
| 3.7 到 10.6 GeV | 再加 c | $\frac{10}9$ | $\frac{10}3$ |
| 10.6 GeV 以上 | 再加 b | $\frac{11}9$ | $\frac{11}3$ |

没有颜色时，$R$就是第三列，只有第四列的三分之一。

（2）量到的除以第三列，得$N_{\mathrm c}$：

$$
\frac{2.28}{2/3}=3.42,\qquad\frac{3.58}{10/9}=3.22,\qquad\frac{4.13}{11/9}=3.38 .
$$

三个数都比 3 大一成上下。拿:term[胶子]{id="physics.quantum-field-theory.gluon"}那一项来比，方向对，大小也差不多。$3\,\mathrm{GeV}$处多一成，$8\,\mathrm{GeV}$处$\alpha_s$小了，就只多百分之几。40 GeV 以上又多一些，那里$Z$粒子已经掺进来几个百分点。

扣掉这些，三级台阶给出同一个 3。2 和 4 都差得太远。

**白话**：没有一个探测器看得见颜色，也没有人抓到过单独的:term[夸克]{id="physics.quantum-field-theory.quark"}。可是每种颜色都给机会添了一份，数目骗不了人。

不过还没有完全了结。北京谱仪在 3.4 到 3.6 GeV 之间的平均，比理论高了 2.7 个标准差，要等更准的测量。

更低的能量上争得更凶。2023 年，新西伯利亚的 CMD-3 量「变成一对 π 介子」这一路，比从前各家都高。

[μ 子磁矩](lesson:physics.quantum-field-theory.anomalous-moment)的理论值，从前要靠这样的数。各家对不上，2025 年的理论汇总里，这一份就改用计算机直接从强作用的理论算出的结果。为什么对不上，到 2026 年底还没有理清。

## 常见误区

- 「两个自旋要一正一反，加起来是 0，才湮灭得掉。」变成一个光子时正好相反。光子线带着角动量 1，飞得快的正负电子，自旋要朝同一边，沿束流合成$\pm1$。变成两个光子是另一回事，见[湮灭、造对和康普顿散射](lesson:physics.quantum-field-theory.pair-annihilation)。
- 「中间那条线是光子，光子没有质量，所以${q^2=0}$。」这里${q^2=s}$，一点也不是 0。${q^2=0}$只管飞得出去的光子。线只是一对配上的场，不必满足它。
- 「$R$是平均飞出几个强子。」$R$数的是事例，不是粒子。一次碰撞飞出二十个强子，也只算一次。
- 「量到${R\approx2}$，就证明了有三种:term[颜色]{id="physics.quantum-field-theory.color-charge"}，别的什么也不用。」它还靠着:term[夸克]{id="physics.quantum-field-theory.quark"}的电荷是$\frac23$和$-\frac13$。电荷要是另一种配法，得数会怎样，见第 5 题。
