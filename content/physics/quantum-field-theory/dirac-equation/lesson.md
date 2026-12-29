---
id: physics.quantum-field-theory.dirac-equation
title: |
  狄拉克方程
goal: |
  会用质量把左手、右手旋量连成狄拉克方程，由它推出磁矩的 2 倍和自旋-轨道耦合，并说明负能的解为什么丢不掉。
prerequisites: [physics.quantum-field-theory.klein-paradox, math.representation-theory.lorentz-representations, physics.quantum-mechanics.fine-structure, physics.quantum-mechanics.aharonov-bohm, physics.quantum-mechanics.identical-particles]
minutes: 106
summary: |
  质量把左手、右手旋量连成一个方程，里面自带$g=2$和负能的解。
status: reviewed
---

## 这一节要回答的问题

电子像一根小磁针。同样大小的角动量，自旋（spin）带来的磁矩是轨道运动的两倍。这个 2 一直当作量出来的数用。[自旋那一节](lesson:physics.quantum-mechanics.spin#def-g-factor)只说它出自狄拉克的方程，没有推。

1928 年，狄拉克（Paul Dirac）想要的是另一样东西：电子的相对论方程，对时间只求一次导数。磁矩他一个字也没有放进去。方程解出来，那个 2 就在里面。

里面还多出一半解，能量是负的，谁也不想要。为什么偏偏丢不掉？

## 讲解

### 先走一条直线

用:term[自然单位]{id="physics.quantum-field-theory.natural-units"}（natural units），${\hbar=c=1}$。和实验比的时候再换回去。

[没有自旋的粒子](lesson:physics.quantum-field-theory.klein-paradox#def-klein-gordon)满足:term[克莱因-戈尔登方程]{id="physics.quantum-field-theory.klein-gordon-equation"}（Klein–Gordon equation）。它对时间求两次导数，守恒的密度能正能负，当不了概率。只求一次导数的方程，会不会好一些？

先看最简单的：波在一条直线上，以光速跑。朝右跑的记作$R$，朝左跑的记作$L$。形状不变，只是平移，所以

$$
i\Bigl(\pdv{}t+\pdv{}x\Bigr)R=0,\qquad i\Bigl(\pdv{}t-\pdv{}x\Bigr)L=0 .
$$

前面的$i$是为了后面方便。两份各跑各的，都是没有质量的粒子。

各跑各的，永远是光速。电子却跑不到光速，还能停下来。每一份都不肯慢，整体要慢，就得时时掉头。

那就让它们来回倒换。朝右的不断变成朝左的，朝左的又不断变成朝右的：

$$
i\Bigl(\pdv{}t+\pdv{}x\Bigr)R=mL,\qquad i\Bigl(\pdv{}t-\pdv{}x\Bigr)L=mR .
$$

$m$是一个常数，说的是倒换得多勤。拿平面波试一试，$R$、$L$都正比于$e^{-i(Et-px)}$，

$$
(E-p)R=mL,\qquad(E+p)L=mR .
$$

两式相乘，约掉$RL$，得${E^2-p^2=m^2}$。这正是质量为$m$的粒子的能量和动量。

::anchor{id="thm-line-dirac"}
**定理（一条直线上）**　设$R$、$L$是$t$、$x$的复值函数，二阶偏导数连续，满足${i(\partial_t+\partial_x)R=mL}$，${i(\partial_t-\partial_x)L=mR}$，常数${m>0}$。那么$R$、$L$各自满足${\partial_t^2f-\partial_x^2f+m^2f=0}$，平面波解的能量和动量满足${E^2=p^2+m^2}$。

:::proof
**证明**：第一式两边再作用$i(\partial_t-\partial_x)$。右边是${m\,i(\partial_t-\partial_x)L=m^2R}$，左边是${-(\partial_t^2-\partial_x^2)R}$，移项就是结论。$L$同样。代进平面波，得到能量和动量的关系。
:::

读法：质量就是左右倒换得有多勤。跑的每一份都是光速，可是一会儿朝右、一会儿朝左，整体就慢了下来。

静止时最清楚。${p=0}$，两式成了${ER=mL}$，${EL=mR}$。能量是$m$时，${R=L}$。能量是$-m$时，${R=-L}$。

两种解里，两份都一样多，朝右的和朝左的抵消，粒子就停在原地。

动起来又怎样？拿$0.6$倍光速的电子试一次。

它的${E=1.25m}$，${p=0.75m}$。由${(E-p)R=mL}$，$L$是$R$的一半，大小的平方是一比四。所以朝右的占八成，朝左的占两成。

八成减两成，正好是$0.6$。每一份都跑光速，差多少，整体就走多快。

边界情况：把$m$换成$-m$，再把$L$反个号，方程又变回原样。所以处处一样的$m$，正负没有分别。两块地方的$m$一正一负，接缝处才有新鲜事，凝聚态的[陈绝缘体](lesson:physics.condensed-matter.chern-insulators)会讲。

负能的解在这里已经露面了。先放一放，把直线换成空间。

### 三维里的左和右

空间里不止朝左、朝右两个方向，粒子还带着自旋。代替$L$和$R$的，是群表示论里的左手、右手外尔旋量（Weyl spinor）。它们记作$\psi_L$和$\psi_R$，各有两个复分量。

[那一节的约定](lesson:math.representation-theory.lorentz-representations#def-weyl-spinor)照抄。换惯性系（inertial frame）用行列式是 1 的二阶矩阵$A$，坐标拼成${t+\vb x\cdot\boldsymbol\sigma}$，照${X\mapsto AXA\HT}$变。右手的照${\psi_R\mapsto A\psi_R}$变，左手的照${\psi_L\mapsto(A\HT)^{-1}\psi_L}$变。

要找的方程，换到哪个惯性系，样子都一样。那么先看求一次导以后，旋量变成了什么。

对坐标的四个偏导数，[升指标以后](lesson:physics.special-relativity.field-tensor#thm-field-from-potential)是${(\pdv{}t,-\nabla)}$，和坐标的变法相同。拼成矩阵，

$$
\bar D=\pdv{}t-\boldsymbol\sigma\cdot\nabla\ \mapsto\ A\bar DA\HT .
$$

作用在左手旋量上，中间正好抵消：

$$
\bar D\psi_L\ \mapsto\ A\bar DA\HT(A\HT)^{-1}\psi_L=A\,\bar D\psi_L .
$$

结果照右手旋量变。左手的求一次导，成了右手的。

所以${\bar D\psi_L=m\psi_L}$这样的方程写不得：左边是右手的，右边是左手的，换个惯性系就不成立。

换一种求法也不行。看[两个编号](lesson:math.representation-theory.lorentz-representations#def-ab-representation)就知道：求一次导，是给旋量多乘一个四维矢量$(\frac12,\frac12)$。左手的后一个编号是 0，乘过以后成了$\frac12$，不会再是左手的。

那么$\bar D\psi_L$该等于什么？解要能叠加，方程就得是线性的，右边只能是现成的一个右手旋量，乘上一个数。

手里只有$\psi_L$时，不求导就能造出来的右手旋量，要取共轭，见[那一节](lesson:math.representation-theory.lorentz-representations)第 7 题。取了共轭，电荷就反号，带电的电子用不上。右边没有东西可放，只好等于 0。

::anchor{id="def-weyl-equation"}
记${\sigma^\mu=(1,\boldsymbol\sigma)}$，${\bar\sigma^\mu=(1,-\boldsymbol\sigma)}$，${\partial_\mu=(\pdv{}t,\nabla)}$，取${\hbar=c=1}$。左手旋量的方程${i\bar\sigma^\mu\partial_\mu\psi_L=0}$和右手旋量的方程${i\sigma^\mu\partial_\mu\psi_R=0}$，都叫作:term[外尔方程]{id="physics.quantum-field-theory.weyl-equation"}（Weyl equation）。

写开来，是${i\bigl(\pdv{}t-\boldsymbol\sigma\cdot\nabla\bigr)\psi_L=0}$和${i\bigl(\pdv{}t+\boldsymbol\sigma\cdot\nabla\bigr)\psi_R=0}$。

读法：代进平面波$e^{-i(Et-\vb p\cdot\vb x)}$，左手的是${E=-\boldsymbol\sigma\cdot\vb p}$，右手的是${E=\boldsymbol\sigma\cdot\vb p}$。能量为正时，左手的自旋逆着动量，右手的顺着动量，都以光速飞。

为什么右手的也对？二阶矩阵${a+\vb b\cdot\boldsymbol\sigma}$，把$\vb b$反号，两个相乘得${a^2-\vb b\cdot\vb b}$，正好是行列式。所以反号就是行列式乘上逆矩阵。

拿它用在上面$\bar D$的变法上。乘积取逆，次序要倒过来，而$A$的行列式是 1。所以${D=\pdv{}t+\boldsymbol\sigma\cdot\nabla}$照

$$
D\ \mapsto\ (A\HT)^{-1}DA^{-1}
$$

变，$D\psi_R$就照左手旋量变。右手的求一次导，成了左手的。

边界情况：每条方程也都有负能的解，自旋和动量的关系正好反过来。再有，把空间翻过去，$\nabla$反号，两条方程就对调。只留一条，照镜子就不对了。

### 质量是一根连线

左右两份都用上，右边就有东西可放了。$\bar D\psi_L$是右手的，让它等于右手的一份，乘上一个数。$D\psi_R$是左手的，让它等于左手的一份，也乘上一个数。

照镜子时左右对调，方程要保持原样，两个数就得相同。它的平方等于${E^2-|\vb p|^2}$，所以就是质量，记作$m$：

$$
i\bar\sigma^\mu\partial_\mu\psi_L=m\psi_R,\qquad i\sigma^\mu\partial_\mu\psi_R=m\psi_L .
$$

和直线上的两条一模一样。质量仍旧是倒换得多勤，只是现在倒换的是左手和右手。

::anchor{id="def-dirac-equation"}
设${\psi=(\psi_L,\psi_R)}$是狄拉克旋量（Dirac spinor），${m\ge0}$，取${\hbar=c=1}$。方程${(i\gamma^\mu\partial_\mu-m)\psi=0}$叫作:term[狄拉克方程]{id="physics.quantum-field-theory.dirac-equation"}（Dirac equation），说的就是${i\bar\sigma^\mu\partial_\mu\psi_L=m\psi_R}$和${i\sigma^\mu\partial_\mu\psi_R=m\psi_L}$。其中${\gamma^\mu=\begin{pmatrix}0&\sigma^\mu\\\bar\sigma^\mu&0\end{pmatrix}}$是四个四阶矩阵，叫作:term[伽马矩阵]{id="physics.quantum-field-theory.gamma-matrices"}（gamma matrices）。

具体写出来，

$$
\gamma^0=\begin{pmatrix}0&1\\1&0\end{pmatrix},\qquad
\gamma^j=\begin{pmatrix}0&\sigma_j\\-\sigma_j&0\end{pmatrix},\qquad j=1,2,3 ,
$$

里面的 0 和 1 都是二阶矩阵。

读法：四个数，两个管自旋，再乘二，给左和右。矩阵的格子都不在对角线上，因为求一次导总要换边。

为什么用$\gamma^\mu$：两条并成一条，写起来短。直接相乘就知道，它们满足

$$
\gamma^\mu\gamma^\nu+\gamma^\nu\gamma^\mu=2g^{\mu\nu},\qquad g^{\mu\nu}=\operatorname{diag}(1,-1,-1,-1) .
$$

狄拉克当年是倒着走的：先定下矩阵要满足的式子，再去凑矩阵。二阶的凑不出四个，见[自旋](lesson:physics.quantum-mechanics.spin)第 5 题。

边界情况：${m=0}$时连线断开，回到两条:term[外尔方程]{id="physics.quantum-field-theory.weyl-equation"}，左右各走各的。

这个领域一律用上面这一种写法，叫作手征表示（chiral representation）。别的书换一种写法，能量和机会都一样，讲解末尾有一张对照的表。

### 四种解

再作用一次，就看得见质量。

::anchor{id="thm-dirac-squares"}
**定理**　设$\psi$满足自由的:term[狄拉克方程]{id="physics.quantum-field-theory.dirac-equation"}，二阶偏导数连续。那么它的每个分量都满足:term[克莱因-戈尔登方程]{id="physics.quantum-field-theory.klein-gordon-equation"}${\pdv{^2\psi}{t^2}-\nabla^2\psi+m^2\psi=0}$。记${\rho=\psi^\dagger\psi}$，${\vb j=\psi_R^\dagger\boldsymbol\sigma\psi_R-\psi_L^\dagger\boldsymbol\sigma\psi_L}$，则${\rho\ge0}$，${\pdv\rho t+\nabla\cdot\vb j=0}$。

:::proof
**证明**：给第一条左乘$i\sigma^\mu\partial_\mu$。右边是$m^2\psi_L$。左边两个括号里的矩阵只差$\boldsymbol\sigma\cdot\nabla$的正负号，而${(\boldsymbol\sigma\cdot\nabla)^2=\nabla^2}$，所以左边是${-\bigl(\pdv{^2}{t^2}-\nabla^2\bigr)\psi_L}$。$\psi_R$同样。

再看$\rho$。由方程，

$$
\pdv{\psi_L}t=\boldsymbol\sigma\cdot\nabla\psi_L-im\psi_R,\qquad\pdv{\psi_R}t=-\boldsymbol\sigma\cdot\nabla\psi_R-im\psi_L .
$$

代进${\pdv{}t(\psi_L^\dagger\psi_L+\psi_R^\dagger\psi_R)}$。带导数的项合成${\nabla\cdot(\psi_L^\dagger\boldsymbol\sigma\psi_L)-\nabla\cdot(\psi_R^\dagger\boldsymbol\sigma\psi_R)=-\nabla\cdot\vb j}$。带$m$的四项两两抵消。
:::

读法：$\rho$是四个模的平方加起来，不会是负的，这回可以当概率密度了。右手的一份顺着自旋流，左手的一份逆着自旋流。

常把$\psi^\dagger\gamma^0$记作$\bar\psi$。这样写，$\rho$和$\vb j$合成一个四维矢量${j^\mu=\bar\psi\gamma^\mu\psi}$。换个惯性系，$\rho$会变，因为同样的机会装进了缩短的长度里。

不变的是${\bar\psi\psi=\psi_L^\dagger\psi_R+\psi_R^\dagger\psi_L}$。它一只脚踩在左手，一只脚踩在右手，[群表示论里](lesson:math.representation-theory.lorentz-representations)第 2 题算过。给方程左乘$\bar\psi$，$m$乘的正是它。

动量$\vb p$取定，一共有几种解？记${E_p=\sqrt{|\vb p|^2+m^2}}$。静止的解一看就有，让它飞起来，就得到别的。

让自旋顺着运动方向的电子飞起来，右手的一份乘$e^{\zeta/2}$，左手的乘$e^{-\zeta/2}$。$\zeta$是快度（rapidity），见[群表示论那一节](lesson:math.representation-theory.lorentz-representations)例 2。

静止时两份都取$\sqrt m$。由${me^{\pm\zeta}=E_p\pm|\vb p|}$，飞起来就是$\sqrt{E_p+|\vb p|}$和$\sqrt{E_p-|\vb p|}$。一般的写法从这里来。

::anchor{id="thm-dirac-plane-waves"}
**定理（平面波）**　设${m>0}$，$\xi$是任意的两分量常矢量，${\xi^\dagger\xi=1}$，动量$\vb p$取定。自由的狄拉克方程有两族平面波解：正能的，$e^{-i(E_pt-\vb p\cdot\vb x)}$乘上${\psi_L=\sqrt{E_p-\boldsymbol\sigma\cdot\vb p}\;\xi}$，${\psi_R=\sqrt{E_p+\boldsymbol\sigma\cdot\vb p}\;\xi}$。负能的，$e^{-i(-E_pt-\vb p\cdot\vb x)}$乘上${\psi_L=\sqrt{E_p+\boldsymbol\sigma\cdot\vb p}\;\xi}$，${\psi_R=-\sqrt{E_p-\boldsymbol\sigma\cdot\vb p}\;\xi}$。每一族里$\xi$有两种独立的取法，这四种叠加出全部动量是$\vb p$的解。

矩阵的根号这样理解：$\boldsymbol\sigma\cdot\vb p$在自旋顺着动量时是$|\vb p|$，逆着时是$-|\vb p|$，在这两种状态上各自开方。

:::proof
**证明**：平面波代进方程，是${(E+\boldsymbol\sigma\cdot\vb p)\psi_L=m\psi_R}$和${(E-\boldsymbol\sigma\cdot\vb p)\psi_R=m\psi_L}$。根号里两个数相乘是${E_p^2-|\vb p|^2=m^2}$，所以两个根号相乘是$m$。正能的代进第一条，左边是${(E_p+\boldsymbol\sigma\cdot\vb p)\sqrt{E_p-\boldsymbol\sigma\cdot\vb p}\,\xi=m\sqrt{E_p+\boldsymbol\sigma\cdot\vb p}\,\xi}$，正是右边。其余三次代入一样。

$\psi$只有四个分量，这四种又线性无关，所以没有别的了。
:::

读法：两种能量，各配两种自旋，正好用完四个分量。

静止时，正能的${\psi_L=\psi_R}$，负能的${\psi_L=-\psi_R}$，和直线上一样。飞快时，自旋顺着运动方向的，正能的一份几乎全是右手，见「几何图像」。

照这样写，${\rho=2E_p}$，正能的${\bar\psi\psi=2m}$，后面几节都用这个大小。拿流除以密度，得到速度。正能的是$\frac{\vb p}{E_p}$，负能的是$-\frac{\vb p}{E_p}$，走的方向和动量相反。两样都等于能量对动量的导数，也就是群速度（group velocity）。

所以换成一次的方程，概率密度的毛病治好了，负能的解却一个也没有少。

### 放进磁场，2 就出来了

把负能的先搁着，看看正能的电子在电磁场里怎样动。记号换一种更顺手的。

和[薛定谔方程里](lesson:physics.quantum-mechanics.aharonov-bohm#def-charged-hamiltonian)一样，电荷是$q$的粒子，把能量换成${i\pdv{}t-q\varphi}$，把动量换成${\boldsymbol\pi=-i\nabla-q\vb A}$。用四个指标写，就是$\partial_\mu$换成${D_\mu=\partial_\mu+iqA_\mu}$。

左右两份在慢的时候差不多一样大，不好用。换成它们的和与差：

$$
\Phi=\frac{\psi_R+\psi_L}{\sqrt2},\qquad\eta=\frac{\psi_R-\psi_L}{\sqrt2} .
$$

静止的正能电子只有$\Phi$，没有$\eta$。两条方程相加、相减，记${K=i\pdv{}t-q\varphi}$，得到

$$
(K-m)\Phi=\boldsymbol\sigma\cdot\boldsymbol\pi\,\eta,\qquad(K+m)\eta=\boldsymbol\sigma\cdot\boldsymbol\pi\,\Phi .
$$

电子慢时，$K$差不多就是$m$，第二条左边约是$2m\eta$。所以

$$
\eta\approx\frac{\boldsymbol\sigma\cdot\boldsymbol\pi}{2m}\Phi .
$$

它只有$\Phi$的$\frac v{2c}$上下，所以常把两份叫作大的分量和小的分量。代回第一条，$\Phi$就有了自己的方程。

::anchor{id="thm-dirac-moment"}
**定理（磁矩）**　设电荷是$q$、质量是$m$的粒子在外加的电磁场里满足:term[狄拉克方程]{id="physics.quantum-field-theory.dirac-equation"}（$\partial_\mu$换成${\partial_\mu+iqA_\mu}$）。又设粒子处在正能的一支，速率远小于光速，$|q\varphi|$远小于静能，场变化得缓。只留最低的一级，扣掉静能以后，大的两个分量$\Phi$满足${i\hbar\pdv\Phi t=\bigl[\frac{\boldsymbol\pi^2}{2m}+q\varphi-\frac{q\hbar}{2m}\boldsymbol\sigma\cdot\vb B\bigr]\Phi}$，${\boldsymbol\pi=-i\hbar\nabla-q\vb A}$。所以自旋${\hat{\vb S}=\frac\hbar2\boldsymbol\sigma}$带来的磁矩是${\hat{\boldsymbol\mu}=2\cdot\frac q{2m}\hat{\vb S}}$，g 因子（g-factor）是 2。

:::proof
**证明**：先把$e^{-imt}$从两份里提出来，$K$就成了${m+K'}$。$K'$是动能那么大的量。

第二条左边是${(2m+K')\eta}$。丢掉$K'$，相对的误差是${\frac{K'}{2m}}$。解出$\eta$，代进第一条：

$$
K'\Phi=\frac{(\boldsymbol\sigma\cdot\boldsymbol\pi)^2}{2m}\Phi .
$$

剩下算这个平方。泡利矩阵相乘，${\sigma_j\sigma_k=\delta_{jk}+i\sum_l\varepsilon_{jkl}\sigma_l}$，所以

$$
(\boldsymbol\sigma\cdot\boldsymbol\pi)^2=\boldsymbol\pi^2+i\boldsymbol\sigma\cdot(\boldsymbol\pi\times\boldsymbol\pi) .
$$

$\boldsymbol\pi$的分量是数的话，自己叉自己是 0。它们却是算符，次序换不得。把$\hbar$补上，作用在任一函数$f$上，

$$
(\boldsymbol\pi\times\boldsymbol\pi)f=iq\hbar\bigl[\nabla\times(\vb Af)+\vb A\times\nabla f\bigr]=iq\hbar\,(\nabla\times\vb A)f=iq\hbar\vb Bf .
$$

所以${(\boldsymbol\sigma\cdot\boldsymbol\pi)^2=\boldsymbol\pi^2-q\hbar\,\boldsymbol\sigma\cdot\vb B}$。磁矩在磁场里的能量是$-\hat{\boldsymbol\mu}\cdot\vb B$，对一对就读出$\hat{\boldsymbol\mu}$。
:::

读法：方程里没有写磁矩两个字。动量的几个分量不能随便换次序，磁场就从这里钻了出来，还正好碰上自旋。

电子的${q=-e}$，磁矩是${-2\,\frac{\mu_{\mathrm B}}\hbar\hat{\vb S}}$，$\mu_{\mathrm B}$是玻尔磁子（Bohr magneton）。算出来是 2，量出来是 2.0023，差千分之一多一点。这点零头不是展开时丢掉的，来自电子和自己周围的场打交道，见[反常磁矩](lesson:physics.quantum-field-theory.anomalous-moment)。

2 从哪一步来，和相对论有多大关系，见第 7 题。

边界情况：定理管的是最低一级。粒子快了，再高的各级都要算，和磁场有关的也不止这一项。

### 再往下一级

氢原子里，电子的速率约是光速的$\frac1{137}$。再多留一级，得到的修正是动能的万分之一上下，正好是[精细结构](lesson:physics.quantum-mechanics.fine-structure)那么大。

::anchor{id="thm-dirac-spin-orbit"}
**定理（自旋-轨道耦合）**　设电子在静止的电场里，势能是中心对称的$V(r)$，没有磁场，速率远小于光速，$|V|$远小于静能。:term[狄拉克方程]{id="physics.quantum-field-theory.dirac-equation"}展开到$\frac{v^2}{c^2}$，大的两个分量的能量里和自旋有关的只有一项：${\frac1{2m^2c^2}\,\frac1r\dv Vr\,\hat{\vb L}\cdot\hat{\vb S}}$。

:::proof
**证明**：能量写成${m+\varepsilon}$，${\boldsymbol\pi=\vb p}$。这回不扔掉小的一份，${\eta=\frac1{2m+\varepsilon-V}\boldsymbol\sigma\cdot\vb p\,\Phi}$。分母展开到下一级，代进第一条：

$$
(\varepsilon-V)\Phi=\frac{\vb p^2}{2m}\Phi-\boldsymbol\sigma\cdot\vb p\,\frac{\varepsilon-V}{4m^2}\,\boldsymbol\sigma\cdot\vb p\,\Phi .
$$

$\varepsilon$是数，那一份里${(\boldsymbol\sigma\cdot\vb p)^2=\vb p^2}$，没有自旋。$V$夹在当中，就不能直接平方了：

$$
\boldsymbol\sigma\cdot\vb p\,V\,\boldsymbol\sigma\cdot\vb p=\vb p\cdot V\vb p+i\boldsymbol\sigma\cdot(\vb p\times V\vb p) .
$$

${\vb p=-i\nabla}$作用到$V$上，多出$-i\nabla V$，其余的叉积是 0。所以后一项是${\boldsymbol\sigma\cdot(\nabla V\times\vb p)}$。中心势有${\nabla V=\frac1r\dv Vr\vb r}$，${\vb r\times\vb p=\hat{\vb L}}$，于是这一项给出

$$
\frac1{4m^2}\,\frac1r\dv Vr\,\boldsymbol\sigma\cdot\hat{\vb L}=\frac1{2m^2}\,\frac1r\dv Vr\,\hat{\vb L}\cdot\hat{\vb S} .
$$

还有一笔账。总概率要算上$\eta$的一份，${\eta\approx\frac{\boldsymbol\sigma\cdot\vb p}{2m}\Phi}$，加起来是

$$
\int\Phi^\dagger\Bigl(1+\frac{\vb p^2}{4m^2}\Bigr)\Phi\,\dd^3x .
$$

所以归一的不是$\Phi$，是${\Psi=\bigl(1+\frac{\vb p^2}{8m^2}\bigr)\Phi}$，再高的级丢掉。换成$\Psi$来写，只添上不带自旋的项，上面的一项不动。补回$c$，就是定理。
:::

读法：$\frac12$直接在里面。[自旋-轨道耦合那一节](lesson:physics.quantum-mechanics.spin-orbit-coupling#def-spin-orbit)要先算磁针在磁场里的能量，再用[坐标轴自己的转动](lesson:math.representation-theory.lorentz-group#thm-thomas-rate)减掉一半。这里两步并成了一步，因为方程从头就合相对论。

边界情况：${V}$是常数时没有这一项。离核极近，$|V|$赶上了静能，展开也不能用。

同一级里，不带自旋的还有两样，账也只差几步。把上面$\Phi$的方程里含$\varepsilon$的都移到左边，不带自旋的部分是

$$
\varepsilon\Bigl(1+\frac{\vb p^2}{4m^2}\Bigr)\Phi=\Bigl[\frac{\vb p^2}{2m}+V+\frac{\vb p\cdot V\vb p}{4m^2}\Bigr]\Phi .
$$

代进${\Phi=\bigl(1-\frac{\vb p^2}{8m^2}\bigr)\Psi}$，再从左边乘上${1-\frac{\vb p^2}{8m^2}}$。这样每一项的左右各多出一份$-\frac{\vb p^2}{8m^2}$，再高的级丢掉。

左边多出的两份，正好消去$\varepsilon\frac{\vb p^2}{4m^2}$，只剩$\varepsilon\Psi$。右边的$\frac{\vb p^2}{2m}$，两份合成$-\frac{\vb p^4}{8m^3}$。$V$不能和$\vb p$换次序，两份分开写：

$$
\varepsilon\Psi=\Bigl[\frac{\vb p^2}{2m}-\frac{\vb p^4}{8m^3}+V+\frac{\vb p\cdot V\vb p}{4m^2}-\frac{\vb p^2V+V\vb p^2}{8m^2}\Bigr]\Psi .
$$

第二项是动能的相对论修正。末尾两项要是能随便换次序，正好抵消。换不得，就多出一点。${\vb p=-i\nabla}$，求导作用在乘积上，

$$
\begin{aligned}
\vb p^2(V\Psi)&=V\vb p^2\Psi-2\nabla V\cdot\nabla\Psi-(\nabla^2V)\Psi,\\
\vb p\cdot V\vb p\,\Psi&=V\vb p^2\Psi-\nabla V\cdot\nabla\Psi .
\end{aligned}
$$

代进去，含$\nabla\Psi$的抵消，含$V\vb p^2\Psi$的也抵消，剩下${\frac{\nabla^2V}{8m^2}\Psi}$。补回单位，这一项是

$$
\frac{\hbar^2}{8m^2c^2}\nabla^2V .
$$

氢原子里，$\nabla^2V$只在质子那里不是 0，总量是$\frac{e^2}{\varepsilon_0}$，这是高斯定律（Gauss's law）。取平均，得${\frac{\hbar^2e^2}{8m^2c^2\varepsilon_0}|\psi(0)|^2}$，正是[达尔文项](lesson:physics.quantum-mechanics.fine-structure#thm-darwin-term)（Darwin term）。那一节把它当已知，现在有了来历。

三样合起来，[只看$n$和$j$](lesson:physics.quantum-mechanics.fine-structure#thm-fine-structure)。点电荷的电场里，狄拉克方程还可以不用展开，准确地解出来，能级照样只看$n$和$j$。这里不推，式子在精细结构那一节第 6 题。

所以照这个方程，氢的$2s_{1/2}$和$2p_{1/2}$正好一样高。真的氢原子里差一点点，那又是电子和自己周围的场打交道的事，见[兰姆移位](lesson:physics.quantum-field-theory.lamb-shift)。

### 丢不掉的一半

到这里，方程把旧账都还清了。只剩负能的一半。

牛顿力学里也常常多出一个根，看一眼没有意义，划掉就是。这里能不能照办？有三条理由不许：

- 数目不够。一处的$\psi$有四个分量，正能的平面波每个动量只有两种。许多开头的状态，单用正能的拼不出来。
- 外加的场会把两半连起来。墙够高时，[墙里只剩负能的波](lesson:physics.quantum-field-theory.klein-paradox)。电子碰上这样的墙，克莱因 1929 年算过，见第 5 题。
- 电子会放光。氢原子里的电子，能从高的一级落到低的一级，光子（photon）带走能量。下面要是还有负能的状态，它就该接着往下落，一直落下去，没有底。

第三条最要命。照它说，原子一眨眼就完了。可是原子好好的。是什么拦住了电子？

狄拉克想起了[泡利不相容原理](lesson:physics.quantum-mechanics.identical-particles#thm-pauli)（Pauli exclusion principle）：一个状态里只容得下一个电子。位子要是都有人坐着，就落不下去了。

::anchor{id="def-dirac-sea"}
假设：没有粒子的空间里，自由的:term[狄拉克方程]{id="physics.quantum-field-theory.dirac-equation"}的负能状态全部有电子占着，一个状态一个，正能的状态全部空着。占满的这一整片负能电子，叫作:term[狄拉克海]{id="physics.quantum-field-theory.dirac-sea"}（Dirac sea）。

读法：所谓什么也没有，是下面全满，上面全空。

为什么这样假设：满了，就没有空位可落，正能的电子才待得住。海到处一样，也就不显出什么电场。我们量的能量和电荷，都是从这个底往上数的。

从海里拉一个电子上来，会怎样？它原来的能量是$-E_1$，后来是$E_2$，两个数都不小于$mc^2$。所以要付${E_1+E_2}$，至少$2mc^2$，也就是$1.02\,\mathrm{MeV}$。

付得起的光子，在原子核旁边做得到这件事。上面多了一个电子，下面留下一个空位，叫作洞（hole）。

洞是什么样子？少了一份负的能量，总能量就高出$E_1$。少了一份负的电荷，就多出一份正的。所以洞像一个粒子：电荷是$+e$，能量是$+E_1$，至少有$mc^2$。

反过来，海上的电子遇到洞，就会落进去。两样一起不见，至少$2mc^2$的能量以光子的样子放出来。

那么它是哪一种粒子？1930 年，不能再拆的带正电的粒子，大家只认得质子。狄拉克就说，洞是质子。

质子重得多，这是个麻烦，他是知道的。第 4 题照这句话往下算一步。

1931 年，他改了口：洞是一种还没有人见过的粒子，和电子一样重，电荷相反。1932 年，安德森（Carl Anderson）在宇宙射线的照片里看到了它。它就是正电子（positron），见[四维速度与四维动量](lesson:physics.special-relativity.four-momentum)第 3 题。它是电子的:term[反粒子]{id="physics.quantum-field-theory.antiparticle"}（antiparticle）。

边界情况：这幅画靠的是一个状态只坐一个。$\pi^-$介子（negative pion）没有这条规矩，海永远填不满，可是它一样有反粒子。所以海只能算脚手架。

不用海，照样说得清负能的解，也不必让:term[真空]{id="physics.quantum-field-theory.vacuum"}（vacuum）里挤满电子。那要把$\psi$当作场，照振子一份一份地数，见[狄拉克场](lesson:physics.quantum-field-theory.dirac-field)。那里还会看到，为什么电子非得一个状态只坐一个。

### 读别的书，先对一张表

:term[伽马矩阵]{id="physics.quantum-field-theory.gamma-matrices"}有许多写法。满足${\gamma^\mu\gamma^\nu+\gamma^\nu\gamma^\mu=2g^{\mu\nu}}$的四阶矩阵，[彼此只差一次换基](lesson:math.representation-theory.regular-representation)，那一节第 6 题证过。

（那里四个矩阵的平方都是$I$。这里后三个的平方是$-I$，各乘一个$i$就对上了。）常见的有三种：

| | 四个分量的次序 | $\gamma^0$ | $\gamma^j$ |
| --- | --- | --- | --- |
| 本站，佩斯金、施罗德（Peskin, Schroeder） | $(\psi_L,\psi_R)$ | $\begin{pmatrix}0&1\\1&0\end{pmatrix}$ | $\begin{pmatrix}0&\sigma_j\\-\sigma_j&0\end{pmatrix}$ |
| 赖德（Ryder） | $(\psi_R,\psi_L)$ | $\begin{pmatrix}0&1\\1&0\end{pmatrix}$ | $\begin{pmatrix}0&-\sigma_j\\\sigma_j&0\end{pmatrix}$ |
| 比约肯、德雷尔（Bjorken, Drell），叫作狄拉克表示 | ${\frac1{\sqrt2}(\psi_R+\psi_L,\ \psi_R-\psi_L)}$ | $\begin{pmatrix}1&0\\0&-1\end{pmatrix}$ | $\begin{pmatrix}0&\sigma_j\\-\sigma_j&0\end{pmatrix}$ |

三家的度规都是$(+,-,-,-)$。第三种的四个分量，就是算磁矩时用的$\Phi$和$\eta$。

## 几何图像

:::anim{component="function-plot"}
range: { x: [-3, 3], y: [-3.6, 3.6] }
functions:
  - expr: "sqrt(x^2+m^2)"
    label: |
      正能
  - expr: "-sqrt(x^2+m^2)"
    label: |
      负能
sliders:
  - name: m
    min: 0
    max: 2
    step: 0.1
    default: 1
    label: |
      质量$m$
:::

横轴是动量（图上写作 x），纵轴是能量（图上写作 y）。先把$m$拖到 0，两条折线在原点碰上，其实是两条直线交叉：往右上的是$R$，往右下的是$L$。

$m$一不是 0，左右开始倒换，交叉处就断开，中间空出$2m$高的一段。

![三对并排的条子，每对左边一条是右手的一份，右边一条是左手的一份。静止时两条一样高。0.6 倍光速时，右手的一条高得多，是左手的四倍。0.98 倍光速时，几乎只剩右手的一条。后两对下面各有一个朝右的箭头](shares.svg)

条子的高矮是$\psi_R$、$\psi_L$大小的平方，每对加起来画成一样高。左右各占多少，随速率变。自旋逆着运动方向时，两条对调。

不管多快，矮的一条都不会是 0。有质量，连线就在，左右就分不干净。

![两幅并排的能量图。每幅上面一块从正的静能往上，下面一块从负的静能往下，中间一段空着。左幅标着真空，下面一块排满圆点，上面空着。右幅下面一块的最上一排少了一个圆点，换成一个空圈，标着洞。一条朝上的箭头从空圈伸到上面一块里的一个圆点，圆点标着电子，箭头旁写着光子](sea.svg)

圆点是电子。海其实没有底，图里只画了最上面几层。箭头的长短，就是光子付的能量，比中间空着的一段长。

## 例题

### 例 1　翻个身和多转一圈

把一个电子关在 1 特斯拉的匀强磁场里，不管它沿磁场的运动。它有两种办法多得一份能量：绕磁场转得快一级，或者自旋翻个身。两种要的能量，哪个大？

**为什么想到这么做**：两样都装在$(\boldsymbol\sigma\cdot\boldsymbol\pi)^2$里。把它写成矩阵，直接看两个对角元。

**推导**：磁场沿$z$轴，记${\pi_\pm=\pi_x\pm i\pi_y}$。不管$z$方向，

$$
\boldsymbol\sigma\cdot\boldsymbol\pi=\begin{pmatrix}0&\pi_-\\\pi_+&0\end{pmatrix},\qquad
(\boldsymbol\sigma\cdot\boldsymbol\pi)^2=\begin{pmatrix}\pi_-\pi_+&0\\0&\pi_+\pi_-\end{pmatrix} .
$$

电子的${q=-e}$，直接算得${\pi_x\pi_y-\pi_y\pi_x=-ie\hbar B}$。所以

$$
\pi_-\pi_+=\pi_x^2+\pi_y^2+e\hbar B,\qquad\pi_+\pi_-=\pi_x^2+\pi_y^2-e\hbar B .
$$

${\frac1{2m}(\pi_x^2+\pi_y^2)}$的能级，[阿哈罗诺夫-玻姆那一节](lesson:physics.quantum-mechanics.aharonov-bohm)第 6 题算过，是${\hbar\omega_{\mathrm c}(n+\frac12)}$。其中${\omega_{\mathrm c}=\frac{eB}m}$，$n$取${0,1,2,\dots}$。加上自旋，

$$
\text{自旋朝上：}\hbar\omega_{\mathrm c}(n+1),\qquad\text{自旋朝下：}\hbar\omega_{\mathrm c}\,n .
$$

所以一样大。1 特斯拉时都是$\hbar\omega_{\mathrm c}$，约$1.16\times10^{-4}\,\mathrm{eV}$，频率是$27.99\,\mathrm{GHz}$。

**白话**：不管圆心在哪里，除了最低的一级，每一级都有两种，能量正好相同。一种转得慢，自旋朝上。一种转得快，自旋朝下。${g=2}$，才会对得这样齐。

真去量，翻身的频率是$28.02\,\mathrm{GHz}$，比转圈的高千分之一多。方程说应当一样，那么两个频率的差，量到的就全是那点零头。电子的磁矩能量得那样准，靠的就是这个办法。

### 例 2　磁星会不会撕开真空

有一种中子星叫磁星（magnetar）。1998 年，由自转变慢的快慢推算，SGR 1806−20 表面的磁场约有$8\times10^{10}\,\mathrm T$，是地磁场的一千多万亿倍。

电子磁矩顺着这样的磁场，能量降低${\mu_{\mathrm B}B}$，约$4.6\,\mathrm{MeV}$，是两份静能的四倍多。那么在这里造一对正负电子，是不是不但不花能量，还有得赚？

**为什么想到这么做**：降低这么多，早就不是小修正了，不能用慢速的式子。回到没有展开的方程。没有电场，$E$只是一个数，方程可以准确地平方。

**推导**：${\varphi=0}$，磁场不随时间变。能量是$E$时，$\Phi$、$\eta$的两条方程是

$$
(E-m)\Phi=\boldsymbol\sigma\cdot\boldsymbol\pi\,\eta,\qquad(E+m)\eta=\boldsymbol\sigma\cdot\boldsymbol\pi\,\Phi .
$$

第一条乘上${E+m}$，再用第二条，不用近似就得到${(E^2-m^2)\Phi=(\boldsymbol\sigma\cdot\boldsymbol\pi)^2\Phi}$。这回留着$z$方向，$(\boldsymbol\sigma\cdot\boldsymbol\pi)^2$比例 1 多一个$p_z^2$。用例 1 的结果，

$$
E^2=m^2+p_z^2+(2n+1)eB\pm eB ,
$$

自旋朝上取正号，朝下取负号。最低是${n=0}$、自旋朝下、${p_z=0}$。这时${eB-eB=0}$，

$$
E^2=m^2 .
$$

和$B$没有关系。再高一级是${E=\sqrt{m^2+2eB}}$。在这颗磁星上，$eB$约是$m^2$的 18 倍，所以这一级约$3.1\,\mathrm{MeV}$。

**白话**：没得赚。磁矩顺着磁场省下的能量，正好被另一笔抵掉。电子关在磁场里，最安静也得转一点，转的能量也随磁场涨。最低一级一直停在静能上，造一对还是要付两份静能。

所以匀强的磁场和电场不同，再强也撕不开:term[真空]{id="physics.quantum-field-theory.vacuum"}。这里$g$取的是 2。电子和自己周围的场打交道，会把最低一级再挪一点。在这样的磁场里，粗估那不到静能的百分之一，不改变结论。

最低一级只有一种自旋，也只沿着磁场走。这件事后面还要用，见[手征反常](lesson:physics.quantum-field-theory.chiral-anomaly)。

## 常见误区

- 「四个分量对应时间和空间四个方向。」两者只是数目相同。这里是两种自旋乘上左右两份。换惯性系时，它也不照四维矢量变。
- 「小的两个分量$\eta$就是:term[反粒子]{id="physics.quantum-field-theory.antiparticle"}。」正能的电子一动起来，就有$\eta$。它是同一个电子的一部分，慢的时候小，快的时候和$\Phi$差不多大。
- 「负能的电子就是正电子。」坐在海里的是电子，电荷是负的。空出来的那个位子才像正电子，能量是正的。
