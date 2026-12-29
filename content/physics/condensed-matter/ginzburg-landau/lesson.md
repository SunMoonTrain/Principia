---
id: physics.condensed-matter.ginzburg-landau
title: |
  金兹堡-朗道理论与磁通涡旋
goal: |
  会用复的序参量推出超导的两个长度，由此分出两类超导体，并求磁通涡旋的磁通和上临界磁场。
prerequisites: [physics.condensed-matter.meissner-effect, physics.condensed-matter.quantized-vortices]
minutes: 117
summary: |
  ${\lambda>\frac\xi{\sqrt2}}$时，磁场成一条条涡旋钻进超导体，每条带$\frac h{2e}$。
status: reviewed
---

## 这一节要回答的问题

大型强子对撞机里的磁铁，是用铌钛合金的线绕成的，泡在液氦（liquid helium）里。磁铁开到$8.33\,\mathrm T$，线里没有电阻（resistance）。医院里许多磁共振（magnetic resonance imaging）机器，用的也是这种线。

铅只扛得住$0.08\,\mathrm T$。铌钛凭什么强一百倍？它并没有把磁场（magnetic field）挡得更牢。开机的时候，磁场早就进了线里，里面几乎处处都是八特。

磁场都进来了，怎么还是:term[超导]{id="physics.condensed-matter.superconductivity"}（superconductivity）？

## 讲解

### 铅里掺一点铊

1936 年，哈尔科夫的舒布尼科夫（Lev Shubnikov）和同事在铅里掺铊。他们炼成单晶，在快要熔化的温度下慢慢烘，让两种原子混得很匀。然后做成长棒，顺着磁场放，看磁场什么时候进去。

- 掺 0.8% 的铊，和纯铅一样。磁场全挡在外面，加到某一处，一下子全进来。
- 掺 2.5% 的铊，约$2\,\mathrm K$。加到七百多高斯，磁场开始进来。再加，进来得越来越多。到一千一百多高斯，才全进来，:term[超导]{id="physics.condensed-matter.superconductivity"}也才没有了。

掺到三成为止，掺得越多，开始得越早，结束得越晚。[临界磁场](lesson:physics.condensed-matter.meissner-effect#def-critical-field)（critical field）不再是一个数，裂成了两个。

当时许多人说，合金里不匀，像一块海绵，磁场先漏进坏的地方。朗道（Lev Landau）也这样看。1937 年 8 月，舒布尼科夫因捏造的罪名被捕，11 月被枪决。这篇论文，此后二十来年几乎没有人接着做。

今天知道，合金没有毛病，这是另一类超导体。要看懂它，得先能算「超导和正常挨在一起」的地方。

### 让电子对的多少也能变

[伦敦方程](lesson:physics.condensed-matter.meissner-effect#def-london-equation)（London equation）假设，参加:term[超导]{id="physics.condensed-matter.superconductivity"}的电子处处一样多。可是超导和正常挨在一起时，一边有，一边没有，中间总得变过去。

1950 年，金兹堡（Vitaly Ginzburg）和朗道把它写成相变（phase transition）的问题。他们取的:term[序参量]{id="physics.condensed-matter.order-parameter"}（order parameter）是一个复数$\psi(\vb r)$。

用今天的话说，$\psi$就是全部电子对共用的那个波函数（wave function）。$|\psi|^2$是每单位体积的对数，辐角是大家共用的相位（phase）。正常态里${\psi=0}$。

那时没有人知道电子成对，$\psi$是什么只能猜。所以他们把一个粒子的电荷、质量写成$q$、$m^*$，留着不定。我们取${q=-2e}$，${m^*=2m}$，$m$是电子的质量。

自由能（free energy）里该有哪几项？照[朗道的办法](lesson:physics.condensed-matter.landau-theory#def-landau-free-energy)，一项一项问对称性许不许。

- 所有的相位一起转同一个角，状态没有变。所以均匀的一份只能由$|\psi|^2$组成，最低两次是$|\psi|^2$和$|\psi|^4$。
- $\psi$不均匀要花能量，照:term[梯度项]{id="physics.condensed-matter.gradient-term"}（gradient term）该写$|\nabla\psi|^2$。可是作[规范变换](lesson:physics.quantum-mechanics.aharonov-bohm#thm-gauge-covariance)（gauge transformation）时，$\nabla\psi$会多出一项。把$-i\hbar\nabla\psi$换成$(-i\hbar\nabla-q\vb A)\psi$，就只多一个模是 1 的因子，平方以后看不出来。
- 磁场自己的能量是$\frac{B^2}{2\mu_0}$。

::anchor{id="def-gl-free-energy"}
设复数$\psi(\vb r)$的$|\psi|^2$是每单位体积里电子对的个数，每对的电荷是$q$、质量是$m^*$，$\vb A$是矢势，${\vb B=\nabla\times\vb A}$。离$T_{\mathrm c}$不远、$\psi$变得慢时，超导体每单位体积的自由能，比没有磁场的正常态多${\alpha|\psi|^2+\frac\beta2|\psi|^4+\frac1{2m^*}\bigl|(-i\hbar\nabla-q\vb A)\psi\bigr|^2+\frac{B^2}{2\mu_0}}$。这叫作:term[金兹堡-朗道自由能]{id="physics.condensed-matter.gl-free-energy"}（Ginzburg–Landau free energy）。$\beta$是正的常数，$\alpha$正比于${T-T_{\mathrm c}}$，冷过$T_{\mathrm c}$就是负的。

读法：第一项说，变成超导能省多少。第二项说，对数太多就不再省。第三项说，不均匀、有流动都要花钱。第四项是磁场的钱。

第三项再拆开看。写成${\psi=|\psi|e^{i\theta}}$，代进去，

$$
\frac{\hbar^2}{2m^*}\bigl(\nabla|\psi|\bigr)^2+|\psi|^2\cdot\frac12m^*v^2,\qquad \vb v=\frac{\hbar\nabla\theta-q\vb A}{m^*} .
$$

前一份，是对数在变要付的。后一份，是每对以速度$\vb v$流动的动能。这个速度，就是[概率流](lesson:physics.quantum-mechanics.aharonov-bohm#thm-charged-current)（probability current）除以概率密度。

没有磁场、处处均匀时，只剩前两项。最低处在${|\psi_0|^2=\frac{|\alpha|}\beta}$，那里省下$\frac{\alpha^2}{2\beta}$。它应当等于[超导省下的能量](lesson:physics.condensed-matter.meissner-effect#thm-condensation-energy)，所以

$$
\frac{\alpha^2}{2\beta}=\frac{B_{\mathrm c}^2}{2\mu_0} .
$$

以后凡写$B_{\mathrm c}$，都指这个式子给出的数。掺了铊的铅不在$B_{\mathrm c}$垮掉，这个数照样有意思：它量的是能量。

边界情况：这是相变附近的展开，离$T_{\mathrm c}$远了只能看个大概。

### 先用在一片薄膜上

先不解方程，挑一个$\psi$处处一样的例子，看「对数也能变」这一条单独能改掉什么。开头那根线里，磁场早就进来了，薄膜也是这样。

薄膜厚$d$，比磁场钻进的深度$\lambda$小得多。磁场$B$顺着膜面，几乎全穿过去。膜又薄到$\psi$在里面来不及变，这要$d$比后面说的相干长度$\xi$也小。

坐标$x$从膜的正中量起，矢势取${A=Bx}$，沿着膜面，$\psi$取实数。为什么这样取：$\psi$是实数时，电流密度和$-A$成正比，左右两半正好相反。膜没有接电源，总的电流就该是 0。

这时:term[梯度项]{id="physics.condensed-matter.gradient-term"}里只剩$\frac{q^2A^2}{2m^*}|\psi|^2$。$x^2$在膜里的平均是$\frac{d^2}{12}$，所以每单位体积是

$$
\Bigl(-|\alpha|+\frac{q^2B^2d^2}{24m^*}\Bigr)|\psi|^2+\frac\beta2|\psi|^4 .
$$

磁场的作用，就是让$|\alpha|$变小。$B$加大，最省的$|\psi|^2$一路变小。括号变成 0 时，它正好减到 0：

$$
B_{\mathrm f}^2=\frac{24m^*|\alpha|}{q^2d^2} .
$$

换成量得到的数。$n_{\mathrm s}$换成对数的两倍，[伦敦穿透深度](lesson:physics.condensed-matter.meissner-effect#thm-penetration)（London penetration depth）就是${\lambda^2=\frac{m^*}{\mu_0q^2|\psi_0|^2}}$。和$B_{\mathrm c}$的式子乘起来，

$$
\lambda^2B_{\mathrm c}^2=\frac{m^*|\alpha|}{q^2},\qquad B_{\mathrm f}=2\sqrt6\,\frac\lambda dB_{\mathrm c} .
$$

[迈斯纳效应与伦敦方程](lesson:physics.condensed-matter.meissner-effect)第 5 题算过同一片膜，系数是$2\sqrt3$。那里假设电子对的个数不受磁场影响，熬到最后一下子垮掉。这里让它变，它就一点一点退让，反而多熬了$\sqrt2$倍。

退到 0 才变成正常态，没有一步跳过去，所以也没有潜热（latent heat）。

### 哪一个$\psi$最省

薄膜里$\psi$处处一样，比一比就知道取多大。:term[超导]{id="physics.condensed-matter.superconductivity"}和正常挨在一起时，想知道的是：由没有到长满，电子对要走多远？磁场由强到没有，又要走多远？这就得找出$\psi$、$\vb A$随位置变化的方程。

找的办法还是比谁最省。总的自由能$F$，是把那四项对体积积分。平衡时，$F$对任何微小的改动都不再变小。

办法和[欧拉-拉格朗日方程](lesson:math.calculus-of-variations.multivariable-functionals#thm-el-2d)（Euler–Lagrange equation）一样。把函数改一点，看$F$变多少，写成「改动量乘一个系数」的积分。这个系数处处得是 0。书上把它记作$\frac{\delta F}{\delta\psi}$，叫泛函导数（functional derivative）。

::anchor{id="thm-gl-equations"}
**定理（金兹堡-朗道方程，Ginzburg–Landau equations）**　设$\psi$、$\vb A$足够光滑，$F$是:term[金兹堡-朗道自由能]{id="physics.condensed-matter.gl-free-energy"}对体积的积分。如果对在边界上是 0 的任何微小改动，$F$的一阶变化都是 0，那么处处有${\alpha\psi+\beta|\psi|^2\psi+\frac1{2m^*}(-i\hbar\nabla-q\vb A)^2\psi=0}$，和${\nabla\times\vb B=\mu_0\vb J}$，其中${\vb J=\frac q{m^*}\Re\bigl[\psi^*(-i\hbar\nabla-q\vb A)\psi\bigr]}$。

:::proof
**证明**：先改$\psi$，换成${\psi+\eta}$，$\eta$很小。前两项的变化是${2\Re[\eta^*(\alpha\psi+\beta|\psi|^2\psi)]}$。

第三项记${\hat{\vb D}=-i\hbar\nabla-q\vb A}$，它的变化是$\frac1{m^*}\Re[(\hat{\vb D}\eta)^*\cdot\hat{\vb D}\psi]$。分部积分，边界上${\eta=0}$。导数从$\eta^*$挪到$\hat{\vb D}\psi$上，添一个负号。$-i$取了共轭是$i$，又变回$-i$，所以

$$
\int(\hat{\vb D}\eta)^*\cdot\hat{\vb D}\psi\,\dd V=\int\eta^*\,\hat{\vb D}^2\psi\,\dd V .
$$

合起来，

$$
\delta F=2\Re\int\eta^*G\,\dd V,\qquad G=\alpha\psi+\beta|\psi|^2\psi+\frac1{2m^*}\hat{\vb D}^2\psi .
$$

$\eta$取实数，得$G$的实部处处是 0。$\eta$取纯虚数，得虚部处处是 0。所以${G=0}$，这是第一条。

再改$\vb A$，换成${\vb A+\vb a}$。第三项的变化是$-\frac q{m^*}\Re[\psi^*\hat{\vb D}\psi]\cdot\vb a$，就是$-\vb J\cdot\vb a$。第四项的变化是$\frac1{\mu_0}\vb B\cdot(\nabla\times\vb a)$，分部积分以后是$\frac1{\mu_0}(\nabla\times\vb B)\cdot\vb a$。两项的系数相加处处是 0，这是第二条。
:::

$\psi$是一个复数，也就是两个实的未知函数，所以要变两次。书上常写「把$\psi$和$\psi^*$当作互不相干的，对$\psi^*$变分」。两者明明互相决定，怎么能分开变？那只是省事的写法：实部、虚部各变一次，两条加减一下，就是它。

读法：第一条像[薛定谔方程](lesson:physics.quantum-mechanics.schrodinger-equation)（Schrödinger equation），多了一项$\beta|\psi|^2\psi$。对数多的地方，再添一对就更贵。第二条是安培定律（Ampère's law），电流该是多少，由最省钱自己定了出来。

由${\vb J=q|\psi|^2\vb v}$，在$|\psi|$处处一样的地方取旋度（curl），正好是:term[伦敦方程]{id="physics.condensed-matter.london-equation"}（London equation）。它的假设，现在成了一种特别情形：磁场不强，又离交界远，$|\psi|$才不变。

### 两个长度

先不管磁场，看$\psi$在交界处怎样恢复。设${x=0}$处${\psi=0}$，往右:term[超导]{id="physics.condensed-matter.superconductivity"}一步步长好。$\psi$取实数，写成${\psi=\psi_0f(x)}$，第一条方程成了

$$
-\xi^2f''-f+f^3=0,\qquad \xi=\frac\hbar{\sqrt{2m^*|\alpha|}} .
$$

解是${f=\tanh\frac x{\sqrt2\,\xi}}$。这个方程和[序参量与朗道理论](lesson:physics.condensed-matter.landau-theory)例 2 里二氧化碳的液面是同一个，那里核对过。

::anchor{id="def-gl-coherence-length"}
在$T_{\mathrm c}$以下，由:term[金兹堡-朗道自由能]{id="physics.condensed-matter.gl-free-energy"}的系数算出的长度${\xi=\frac\hbar{\sqrt{2m^*|\alpha|}}}$，叫作:term[超导相干长度]{id="physics.condensed-matter.superconducting-coherence-length"}（superconducting coherence length）。

读法：在某处把$\psi$压到 0，往旁边走两三个$\xi$，它就差不多恢复了。前面的薄膜要比$\xi$薄，$\psi$才能当作处处一样。

为什么是这个组合：变得急，第三项贵。变得慢，压低的地方宽，第一项吃亏。两样折中就是$\xi$。

边界情况：靠近$T_{\mathrm c}$时$\alpha$趋于 0，$\xi$越来越长。[库珀对与 BCS 理论](lesson:physics.condensed-matter.bcs-theory)例 1 里的$\xi_0$是一对电子有多大，和这里的$\xi$不是同一个。干净的材料离$T_{\mathrm c}$很远时，两者才差不多。

磁场变小要另一个长度，就是前面的$\lambda$，:term[伦敦穿透深度]{id="physics.condensed-matter.london-penetration-depth"}（London penetration depth）。两个长度各管各的：一个管电子对，一个管磁场。

::anchor{id="def-gl-parameter"}
同一材料、同一温度下，伦敦穿透深度和超导相干长度之比${\kappa=\frac\lambda\xi}$，叫作金兹堡-朗道参数（Ginzburg–Landau parameter）。

读法：$\kappa$小，磁场钻得浅，电子对恢复得慢。$\kappa$大就反过来。它没有单位，和[量子涡旋](lesson:physics.condensed-matter.quantized-vortices)那一节的$\kappa$不是一回事，那里是一份环量。

为什么取比值：靠近$T_{\mathrm c}$，两个长度都按$\frac1{\sqrt{T_{\mathrm c}-T}}$变长，相除就约掉了。所以在那附近，$\kappa$是材料的数，不随温度跑。

记${\Phi_0=\frac h{2e}}$。前面有${\lambda B_{\mathrm c}=\frac{\sqrt{m^*|\alpha|}}{|q|}}$。乘上$\xi$，质量和$\alpha$都约掉：

$$
\lambda\,\xi\,B_{\mathrm c}=\frac\hbar{\sqrt2\,|q|}=\frac{\Phi_0}{2\sqrt2\,\pi} .
$$

三个量里知道两个，第三个就有了。

$\kappa$是多少，各家的表出入不小，只看量级：

| | 纯铝 | 纯铅 | 铌 | 铌钛 |
| --- | --- | --- | --- | --- |
| $\kappa$ | 约 0.03 | 零点几 | 约 1 | 几十 |

掺进杂质，电子走不了多远就撞，$\xi$变短，$\lambda$变长，$\kappa$就大了。铅里掺铊，变的就是它。

### 交界要花钱，还是赚钱

把一块:term[超导体]{id="physics.condensed-matter.superconductivity"}放进正好等于$B_{\mathrm c}$的磁场。超导和正常一样省，两种可以并排放着。那么中间的交界呢？

算账要连电源一起算。外面的磁场$B_0$由线圈维持，每米长的线圈，电流合起来是$\frac{B_0}{\mu_0}$。样品里多进来磁通量（magnetic flux）$\Delta\Phi$，线圈里就有感应电动势。每米长的线圈，电源得多做功$\frac{B_0}{\mu_0}\Delta\Phi$。

所以该比的，是自由能减去$\frac{B_0}{\mu_0}\Phi$。摊到每单位体积，就是减去$\frac{B_0B}{\mu_0}$。

取${B_0=B_{\mathrm c}}$，磁场的一份连电源合起来，再以超导的深处为零点，是

$$
\frac{B^2}{2\mu_0}-\frac{B_{\mathrm c}B}{\mu_0}+\frac{B_{\mathrm c}^2}{2\mu_0}=\frac{(B_{\mathrm c}-B)^2}{2\mu_0} .
$$

读法：磁场被赶走多少，就付多少钱。全赶走付足$\frac{B_{\mathrm c}^2}{2\mu_0}$，正好是超导省下的。

交界上，两样东西各自慢慢变。要是磁场先没了，电子对还没长出来，那一段就付了钱、没省到。要是磁场还在，电子对已经长好，那一段就省到了、没付钱。谁先谁后，看哪个长度长。

::anchor{id="thm-wall-energy"}
**定理（交界的能量）**　设外磁场等于$B_{\mathrm c}$，平的交界一侧深处是正常态，一侧深处是超导态，磁场和交界平行，按:term[金兹堡-朗道自由能]{id="physics.condensed-matter.gl-free-energy"}算，连电源做的功一起计。每单位面积的交界多出的能量记作$\sigma$。那么${\lambda\ll\xi}$时，${\sigma\approx\frac{4\sqrt2}3\,\xi\cdot\frac{B_{\mathrm c}^2}{2\mu_0}}$，是正的。不论$\kappa$多大，都有${\sigma\le\bigl(\frac{4\sqrt2}3\xi-\lambda\bigr)\frac{B_{\mathrm c}^2}{2\mu_0}}$，所以${\kappa>\frac{4\sqrt2}3\approx1.9}$时，$\sigma$一定是负的。

:::proof
**证明**：能量都以$\frac{B_{\mathrm c}^2}{2\mu_0}$为单位，${\psi=\psi_0f}$，矢势沿着交界。

先换系数。由${|\psi_0|^2=\frac{|\alpha|}\beta}$，$|\alpha||\psi_0|^2$等于$\frac{\alpha^2}\beta$。它是$\frac{\alpha^2}{2\beta}$的两倍，也就是$\frac{B_{\mathrm c}^2}{\mu_0}$。于是每单位体积多出的是

$$
-2f^2+f^4+2\xi^2f'^2+\frac{A^2}{\lambda^2B_{\mathrm c}^2}f^2+\Bigl(1-\frac B{B_{\mathrm c}}\Bigr)^2 .
$$

头两项是变成超导省下的，第三项是对数在变，第四项是流动，最后一项是赶走磁场。

**先看$\lambda\ll\xi$。** 磁场钻进的一层略去不计。${x<0}$处没有电子对，磁场是$B_{\mathrm c}$，多出的是 0。${x>0}$处磁场和矢势都是 0，剩下${(1-f^2)^2+2\xi^2f'^2}$。

最省的$f$就是$\tanh\frac x{\sqrt2\,\xi}$，这时两项相等。把$\dd x$换成$\dd f$，

$$
\int_0^\infty2(1-f^2)^2\,\dd x=2\sqrt2\,\xi\int_0^1(1-f^2)\,\dd f=\frac{4\sqrt2}3\,\xi .
$$

**再看一般的$\kappa$。** 真实的交界是最省的一种，所以随便猜一种，算出来的只会更多，不会更少。猜$f$不变，磁场在右边是${B=B_{\mathrm c}e^{-x/\lambda}}$，${A=-\lambda B_{\mathrm c}e^{-x/\lambda}}$。

和上面相比，最后一项由 1 变成$(1-e^{-x/\lambda})^2$，倒数第二项由 0 变成$e^{-2x/\lambda}f^2$。${f^2\le1}$，所以一共多出的不超过

$$
\int_0^\infty\bigl(-2e^{-x/\lambda}+2e^{-2x/\lambda}\bigr)\dd x=-2\lambda+\lambda=-\lambda .
$$

加上$\frac{4\sqrt2}3\xi$，就是要证的界。
:::

读法：$\xi$长，交界花钱。$\lambda$长，交界赚钱。

$\sigma$以$\frac{B_{\mathrm c}^2}{2\mu_0}$为单位，就是一个长度。数值解出来，${\kappa=0.2}$时约是$+0.94\xi$，才到定理里极限值的一半，可见趋近得很慢。${\kappa=5}$时约是$-1.05\lambda$。

正好为 0 的那一点是${\kappa=\frac1{\sqrt2}}$，1950 年的论文里已经写了，第 6 题来证。

金兹堡和朗道当时手头的纯金属，$\kappa$都很小。$\kappa$大的一边，他们觉得和实验对不上，就没有往下算。

### 一条一条地进来

交界要是赚钱，磁场进来时就想造出越多交界越好。它会把自己切得越来越细。切到多细为止？

绕着一缕磁场走一圈，$\psi$的相位得接得上。[磁通量量子化](lesson:physics.quantum-mechanics.aharonov-bohm#thm-flux-quantization)（flux quantization）说，这一缕至少是一份$\Phi_0$，不能再切。

::anchor{id="def-flux-vortex"}
:term[超导体]{id="physics.condensed-matter.superconductivity"}里有一根细线，线上${\psi=0}$，绕它一圈，$\psi$的相位转$N$整圈，$N$是不为 0 的整数，电流绕着线转。旁边没有别的涡旋时，离线远得多的地方电流趋于 0。这叫作一条:term[磁通涡旋]{id="physics.condensed-matter.flux-vortex"}（flux vortex），也叫阿布里科索夫涡旋（Abrikosov vortex）。线周围$|\psi|$明显变小的一圈是它的芯子（vortex core），半径约是$\xi$。

读法：一根正常的细芯，外面裹着一圈圈转的电子对，像一只极细的螺线管（solenoid），把磁场拢在中间。

为什么线上$\psi$得是 0：绕它一圈，相位转了整圈。圈收成一点时，相位没有一个说得清的值，$\psi$是 0 才不矛盾。算下来，相位转一整圈时，紧靠着线，$|\psi|$和离线的距离$r$成正比。

边界情况：[量子涡旋](lesson:physics.condensed-matter.quantized-vortices#def-quantized-vortex)（quantized vortex）是它不带电的亲戚。那里处处不打转，这里有磁场的地方，流动是打转的。

::anchor{id="def-type-ii"}
交界的能量是正的超导体，叫作:term[第一类超导体]{id="physics.condensed-matter.type-i-superconductor"}（type-I superconductor）。交界的能量是负的，叫作:term[第二类超导体]{id="physics.condensed-matter.type-ii-superconductor"}（type-II superconductor），磁场强到一定程度，就成一条条磁通涡旋进到里面，材料仍旧超导。照金兹堡-朗道理论，${\kappa<\frac1{\sqrt2}}$是第一类，${\kappa>\frac1{\sqrt2}}$是第二类。

读法：第一类要么全挡，要么全放。第二类能放一部分。涡旋占着、又还超导的样子，叫作混合态（mixed state），也叫舒布尼科夫相（Shubnikov phase）。量子力学里另有一个:term[混合态]{id="physics.quantum-mechanics.mixed-state"}，和它不是一回事。

边界情况：第一类的球或薄片垂直放在磁场里，也会一块超导、一块正常。那是一大片一大片的，不是每条一份。很薄的膜垂直放着，第一类的材料也会放进一条一条的涡旋。

一条涡旋里的流动，和液氦的比一比。直的涡旋，离线$r$处，相位的梯度是$\frac Nr$。记$r$以内的磁通量是$\Phi(r)$，矢势绕圈的分量就是$\frac{\Phi(r)}{2\pi r}$。所以

$$
v=\frac{N\hbar}{m^*r}\Bigl(1-\frac{\Phi(r)}{Nh/q}\Bigr) .
$$

前面的因子和液氦里一模一样，越远越慢，没有尽头。括号是带电才有的：圈里的磁通量攒够$N$份，流动就停。

::anchor{id="thm-vortex-flux"}
**定理（涡旋的磁通量和能量）**　设很大的第二类超导体里只有一条直的磁通涡旋，相位绕它转$N$整圈。（1）它带的磁通量的大小是${|N|\frac h{2e}}$。（2）${\kappa\gg1}$、${N=\pm1}$时，它每单位长度的能量约是${\varepsilon=\frac{\Phi_0^2}{4\pi\mu_0\lambda^2}\ln\kappa}$，相对误差约是$\frac1{\ln\kappa}$的量级。

:::proof
**证明思路**：（1）画一个很大的圈，圈上没有电流，${v=0}$，由上面的式子${\Phi=\frac{Nh}q}$，${|q|=2e}$。

（2）芯子外面$|\psi|$不变，磁场照:term[伦敦方程]{id="physics.condensed-matter.london-equation"}在$\lambda$左右变小。$r$比$\lambda$小得多时，圈里的磁通量还很少，流动和液氦的一样，${v=\frac\hbar{m^*r}}$。$r$比$\lambda$大得多时，流动已经停了。

所以动能只要由$\xi$积到$\lambda$，和[液氦的涡旋](lesson:physics.condensed-matter.quantized-vortices#thm-vortex-energy)是同一个积分：

$$
\int_\xi^\lambda|\psi_0|^2\cdot\frac{m^*}2\Bigl(\frac\hbar{m^*r}\Bigr)^2\,2\pi r\,\dd r=\frac{\pi\hbar^2|\psi_0|^2}{m^*}\ln\frac\lambda\xi .
$$

用$\lambda$换掉$|\psi_0|^2$，就是结论。两头截得粗，芯子、磁场自己的能量没有算，都只给$\ln\kappa$添一个和 1 差不多的数。
:::

液氦那一节说过，涡旋的$\ln\frac Ra$一路铺到桶边，带了电就另有一套。就是这一套：流动只铺到$\lambda$，样品再大，一条涡旋也不会更贵。

$\kappa$大时，能量大致还是和$N^2$成正比，所以两份的涡旋会散成两条一份的。

什么时候第一条进得来？多一条，自由能多$\varepsilon$，电源多出力$\frac{B_0}{\mu_0}\Phi_0$。后者大过前者，就划算了。

::anchor{id="thm-lower-critical-field"}
**定理（下临界磁场，lower critical field）**　很粗的长棒顺着外磁场$B_0$放，材料是第二类超导体，${\kappa\gg1}$，没有杂质拦阻，达到平衡。外磁场超过${B_{\mathrm c1}\approx\frac{\Phi_0}{4\pi\lambda^2}\ln\kappa}$，涡旋才开始进来。$B_{\mathrm c1}$叫作:term[下临界磁场]{id="physics.condensed-matter.lower-critical-field"}。

:::proof
**证明**：样品很大，头一条进来时，旁边没有别的涡旋。每单位长度的得失是${\varepsilon-\frac{B_0\Phi_0}{\mu_0}}$，变成负的，就在${B_0=\frac{\mu_0\varepsilon}{\Phi_0}}$。代入$\varepsilon$。
:::

读法：$\lambda$见方的一片，外面的磁场凑得出零点几份磁通量，涡旋就进得来。$\lambda$越长，界限越低。更细的算法把$\ln\kappa$换成${\ln\kappa+0.5}$，这里不推。

[量子涡旋与二维的相变](lesson:physics.condensed-matter.quantized-vortices)第 5 题，比的是能量减去$\Omega$乘角动量。这里是能量减去$\frac{B_0}{\mu_0}$乘磁通量。转桶和加磁场，走的是同一条路。不同的是，那里桶越大界限越低，这里有$\lambda$管着，界限和样品多大无关。

### 磁场多强才全垮

磁场再加，涡旋越挤越密，$\psi$处处变小。快要没有的时候，$\beta|\psi|^2\psi$这一项小得可以扔掉，:term[超导]{id="physics.condensed-matter.superconductivity"}的电流也小得改不动磁场。剩下的是

$$
\frac1{2m^*}(-i\hbar\nabla-q\vb A)^2\psi=|\alpha|\,\psi .
$$

这正是匀强磁场里一个粒子的薛定谔方程，$|\alpha|$站在能量的位置上。[电磁势与阿哈罗诺夫-玻姆效应](lesson:physics.quantum-mechanics.aharonov-bohm)第 6 题解过它。垂直磁场的运动，能量是一级一级的，叫朗道能级（Landau level）。最低一级是$\frac12\hbar\omega_{\mathrm c}$，${\omega_{\mathrm c}=\frac{|q|B}{m^*}}$。

$\psi$想要的能量，最多只有$|\alpha|$。磁场一强，连最低一级也够不着，$\psi$就只好是 0。

::anchor{id="thm-upper-critical-field"}
**定理（上临界磁场，upper critical field）**　设超导体很大，不计表面，磁场$B$在里面当作均匀的，按:term[金兹堡-朗道自由能]{id="physics.condensed-matter.gl-free-energy"}算。那么${B\ge B_{\mathrm c2}=\frac{\Phi_0}{2\pi\xi^2}}$时，最省的是${\psi=0}$。${B<B_{\mathrm c2}}$时，${\psi\ne0}$更省。$B_{\mathrm c2}$叫作:term[上临界磁场]{id="physics.condensed-matter.upper-critical-field"}，它等于$\sqrt2\,\kappa B_{\mathrm c}$。

:::proof
**证明**：能量的平均值不会低于最低一级，顺着磁场跑只会添能量，所以对任何$\psi$，

$$
\int\frac1{2m^*}\bigl|(-i\hbar\nabla-q\vb A)\psi\bigr|^2\dd V\ge\frac{\hbar|q|B}{2m^*}\int|\psi|^2\,\dd V .
$$

于是有$\psi$时多出的自由能不小于${\int\bigl[\bigl(\frac{\hbar|q|B}{2m^*}-|\alpha|\bigr)|\psi|^2+\frac\beta2|\psi|^4\bigr]\dd V}$。圆括号不是负的时，最省的只有${\psi=0}$。

圆括号是负的时，取最低一级里的一个$\psi$，乘上很小的数。四次项比二次项小得多，总和是负的，比${\psi=0}$省。

分界在${\frac{\hbar|q|B}{2m^*}=|\alpha|=\frac{\hbar^2}{2m^*\xi^2}}$，也就是${B=\frac\hbar{|q|\xi^2}=\frac{\Phi_0}{2\pi\xi^2}}$。再用${\lambda\xi B_{\mathrm c}=\frac{\Phi_0}{2\sqrt2\,\pi}}$换掉一个$\xi$，得$\sqrt2\,\kappa B_{\mathrm c}$。
:::

读法：每条涡旋分到的面积，挤到只剩$2\pi\xi^2$，芯子挨着芯子，中间再没有长得好的地方。$\xi$越短，芯子越细，越挤得下。

边界情况：

- ${\kappa=\frac1{\sqrt2}}$时，${B_{\mathrm c2}=B_{\mathrm c}}$，和两类的分界正好对上。$\kappa$更小时$B_{\mathrm c2}$比$B_{\mathrm c}$还低，加磁场轮不到它，先一下子全垮了。
- 贴着表面的薄薄一层，能多撑到$1.7B_{\mathrm c2}$，这里不管。
- 磁场还会拉电子的自旋（spin），想把一对拆开。$B_{\mathrm c2}$很高的材料要另算这一笔。

拿 1936 年的数来对。铅里掺 30% 的铊，约$2.4\,\mathrm K$，由发表的图上读，两个磁场约是 280 和 4290 高斯。同一温度下，纯铅的$B_{\mathrm c}$约 770 高斯。舒布尼科夫他们发现，掺了铊，超导省下的能量几乎不变，所以合金的$B_{\mathrm c}$也取 770。

由上面一个数，${\kappa=\frac{4290}{\sqrt2\times770}\approx3.9}$。再用它算下面一个数，

$$
B_{\mathrm c1}\approx\frac{\ln\kappa+0.5}{\sqrt2\,\kappa}B_{\mathrm c}\approx260\ \text{高斯} .
$$

量到的是 280，差不到一成，一个数也没有调。差的这一点，是$\ln\kappa+0.5$在$\kappa$不大时偏低。把一条涡旋的两条方程直接用数值解出来，是 283。不过图上读数有几十高斯的出入，温度离$T_{\mathrm c}$也不近，合得这样好，有几分运气。

### 排成格子，一动就发热

混合态里，里外的磁场差不多时，每平方米有${n_{\mathrm v}=\frac B{\Phi_0}}$条:term[磁通涡旋]{id="physics.condensed-matter.flux-vortex"}，转向都一样。

$\kappa$大时，两条凑得越近，就越像一条两份的。流动叠成两倍，动能是一条的 4 倍，分开待着只要 2 倍。所以它们互相推开，排成整齐的格子。

1957 年，阿布里科索夫（Alexei Abrikosov）发表了涡旋排成格子的理论。他拿自己的曲线和舒布尼科夫的合金去比，合得很好。十年以后，有人把极细的铁粒撒在:term[超导体]{id="physics.condensed-matter.superconductivity"}表面，铁粒聚在涡旋露头的地方，拍出了照片。格子是什么样，见第 3 题。

现在给它通电。电流和磁场垂直，密度是$J$。每单位体积受力$JB$，摊给$n_{\mathrm v}$条，每条每单位长度受力$J\Phi_0$，横着推。

推的是涡旋，不是直接推晶格。晶格里要是有东西拉住涡旋，力再由它传给晶格。

没有东西拉住它，涡旋就横着走。[量子涡旋与二维的相变](lesson:physics.condensed-matter.quantized-vortices)的图里说过，一条涡旋从一边穿到另一边，两头的相位差就少一整圈。流动便慢一点。要维持电流，就得有电压去补，于是发热。

所以混合态有一个尴尬的地方。它是超导，$\psi$还在，可是涡旋一动，就又有了电阻。要拿它绕磁铁，得有办法叫涡旋别动。

::anchor{id="def-flux-pinning"}
材料里的缺陷把涡旋拉住，电流不太大时它们不走，这叫作:term[磁通钉扎]{id="physics.condensed-matter.flux-pinning"}（flux pinning）。

读法：钉住了，直流的电阻才又没有了。为什么缺陷拉得住，拉得多紧，见第 7 题。

边界情况：钉子不是无限牢的。电流大过一个限度，涡旋一齐滑动，超导线就忽然发热。这个限度叫临界电流密度（critical current density），看的是钉得好不好，不是$B_{\mathrm c2}$。

### 这些结果管到哪里

- 自由能是在$T_{\mathrm c}$附近展开的。1959 年，戈里科夫（Lev Gor'kov）由:term[BCS 理论]{id="physics.condensed-matter.bcs-theory"}（BCS theory）推出了它，也定下了一对的电荷是$2e$。这里不推。
- 一条涡旋带一份$\frac h{2e}$，相位绕$2\pi$就够了，不靠展开。所以冷透了也对。
- 普通:term[超导体]{id="physics.condensed-matter.superconductivity"}的涡旋格子很结实。高温超导体里热运动强，格子会化开，那要另讲。

## 几何图像

![左右两幅曲线图，横轴是位置，左边是正常态，右边是超导态，虚线是磁场，实线是电子对，都画成由 0 到 1。左幅的 λ 是 ξ 的五分之一：由左往右，磁场先很快降到 0，电子对才慢慢长出来，两条线在不到一半高的地方相交。右幅的 λ 是 ξ 的 5 倍：电子对先很快长满，磁场才慢慢降到 0，两条线在约四分之三高的地方相交。图下方用线段标出各幅里 ξ 和 λ 的长短](walls.svg)

外磁场正好是$B_{\mathrm c}$，两幅都是数值解出的交界。虚线是$\frac B{B_{\mathrm c}}$，实线是$\frac{|\psi|}{\psi_0}$。

左幅，两条线在不到一半高的地方相交。中间一段磁场没了，电子对也不多，付了钱没省到。右幅，相交处约有四分之三高。那一段电子对长好了，磁场还在，省到了没付钱。

![左右两幅磁场对温度的示意图。左幅标着第一类，一条曲线由纵轴上的 Bc 往右下落到横轴，曲线下面磁场全挡在外，上面是正常态。右幅标着第二类，有上下两条实线和中间一条虚线，都落到横轴的同一点。最下一条的下面磁场全挡在外，上下两条实线之间涡旋一条条进来，最上一条的上面是正常态](fields.svg)

右幅取${\kappa=2}$，虚线是$B_{\mathrm c}$。两块材料的$B_{\mathrm c}$一样，:term[超导]{id="physics.condensed-matter.superconductivity"}省下的能量就一样。:term[第二类超导体]{id="physics.condensed-matter.type-ii-superconductor"}凭什么撑到高得多的磁场，见第 4 题。

## 例题

### 例 1　铌钛的三个磁场

铌钛冷到接近绝对零度，:term[上临界磁场]{id="physics.condensed-matter.upper-critical-field"}约$14.5\,\mathrm T$。$\lambda$各家的表从一百多到三百纳米都有，取$200\,\mathrm{nm}$。

（1）它的$\xi$是多少？（2）磁场多强时开始有涡旋进来？（3）要是它像铅那样要么全挡、要么全垮，会在多少特垮掉？

**为什么想到这么做**：$B_{\mathrm c2}$只和$\xi$有关，倒过来就是$\xi$。有了$\lambda$和$\xi$，另外两个磁场都有式子。第（3）问就是$B_{\mathrm c}$，它只看省下多少能量。

**推导**：取${\Phi_0=2.068\times10^{-15}\,\mathrm{Wb}}$。

（1）由${B_{\mathrm c2}=\frac{\Phi_0}{2\pi\xi^2}}$，

$$
\xi=\sqrt{\frac{2.068\times10^{-15}}{2\pi\times14.5}}\,\mathrm m\approx4.8\,\mathrm{nm} .
$$

（2）${\kappa=\frac{200}{4.8}\approx42}$，${\ln\kappa\approx3.7}$，

$$
B_{\mathrm c1}\approx\frac{2.068\times10^{-15}}{4\pi\times(2.0\times10^{-7})^2}\times3.7\,\mathrm T\approx15\,\mathrm{mT} .
$$

（3）${B_{\mathrm c}=\frac{\Phi_0}{2\sqrt2\,\pi\lambda\xi}\approx0.24\,\mathrm T}$。

所以铌钛开始放磁场进来，比铅还早得多，铅要到$80\,\mathrm{mT}$。照能量算，它本该在$0.24\,\mathrm T$垮掉，结果撑到 60 倍的磁场。能量就这么多，怎么撑得到？见第 4 题。

$\xi$约合十几个原子那么宽。芯子细，磁场就能从许多细缝里过去，缝与缝之间还是:term[超导]{id="physics.condensed-matter.superconductivity"}。

这是用$T_{\mathrm c}$附近的式子去算绝对零度，数只当量级看。要当真的，是三个磁场一个比一个大十几倍、几十倍。

### 例 2　8.33 特时线里是什么样

对撞机的磁铁冷到$1.9\,\mathrm K$，那里铌钛的$B_{\mathrm c2}$约$13.5\,\mathrm T$。铌钛拉成极细的丝，直径约$7\,\mu\mathrm m$，埋在铜里。设磁场是$8.33\,\mathrm T$，顺着其中一根丝。

（1）一根丝的截面上有多少条涡旋？（2）相邻两条隔多远？（3）半径是$\xi$的芯子，占去截面的几成？

**为什么想到这么做**：每条带一份$\Phi_0$，总的磁通量除以一份就是条数。每条分到的面积定下来，再看怎样排。

**推导**：（1）每平方米有${\frac{8.33}{2.068\times10^{-15}}\approx4.03\times10^{15}}$条。截面是$3.85\times10^{-11}\,\mathrm{m^2}$，约有十五万五千条。

（2）每条分到$248\,\mathrm{nm^2}$。排成方格子，边长是它的平方根，约$15.8\,\mathrm{nm}$。排成正三角形的格子，边长$a$满足${\frac{\sqrt3}2a^2=248\,\mathrm{nm^2}}$，约$16.9\,\mathrm{nm}$。

（3）芯子的面积是$\pi\xi^2$，每条分到$\frac{\Phi_0}B$。由${\xi^2=\frac{\Phi_0}{2\pi B_{\mathrm c2}}}$，

$$
\frac{\pi\xi^2B}{\Phi_0}=\frac B{2B_{\mathrm c2}}=\frac{8.33}{2\times13.5}\approx0.31 .
$$

三成的地方，:term[超导]{id="physics.condensed-matter.superconductivity"}差不多已经没有了。剩下的七成连成一片，电流从那里走。

两条隔十几纳米，$\lambda$却有两百纳米左右。每一条的磁场都漫过几百条邻居，叠起来几乎是平的。所以隔远了量，线里的磁场处处八特多，和一根铜线没有两样。

再想涡旋横着受的力：十五万条，每一条都得有东西拉住。做超导线的本事，全在这里。

## 常见误区

- 「:term[第二类超导体]{id="physics.condensed-matter.type-ii-superconductor"}更能挡磁场。」它开始放磁场进来的界限，常比铅的:term[临界磁场]{id="physics.condensed-matter.critical-field"}（critical field）还低。例 1 里的铌钛就是这样，它却比铅撑得久得多。
- 「磁场在混合态里只待在芯子里，芯子外面没有磁场。」芯子约宽$\xi$，磁场约宽$\lambda$。$\kappa$是几十时，磁场大半在芯子外面。
- 「:term[上临界磁场]{id="physics.condensed-matter.upper-critical-field"}高，就带得动大电流。」$B_{\mathrm c2}$说的是$\psi$什么时候没有。涡旋没有钉住，$B_{\mathrm c2}$再高，一通电流也发热。
