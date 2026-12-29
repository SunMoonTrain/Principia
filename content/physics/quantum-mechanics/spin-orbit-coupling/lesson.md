---
id: physics.quantum-mechanics.spin-orbit-coupling
title: |
  自旋-轨道耦合
goal: |
  会由电子的磁矩写出自旋-轨道耦合，并用它求碱金属双线和氢原子 2p 能级的分裂。
prerequisites: [physics.quantum-mechanics.degenerate-perturbation, physics.quantum-mechanics.adding-angular-momenta, physics.quantum-mechanics.spin-precession, physics.electromagnetism.biot-savart]
minutes: 100
summary: |
  自旋-轨道耦合把${l\ge1}$的能级按${j=l\pm\frac12}$分成两级。
status: reviewed
---

## 这一节要回答的问题

钠灯的黄光，用好一点的分光镜去看，不是一条，是靠得很近的两条。波长是$589.0$和$589.6\,\mathrm{nm}$。[氢原子的能级](lesson:physics.quantum-mechanics.hydrogen-energy-levels)例 2 提过一句：「钠的 3p 其实是靠得很近的两级」。

钠的最外层只有一个电子。原子核和内层电子合起来是圆的，用电力拉着它，拉得多紧只看离核多远。外面也没有加磁场。一级怎么会分成两级？

## 讲解

### 坐在电子上看

先看氢原子，照经典的图像想。电子绕着原子核转。换到电子上去看，电子不动，是带正电的原子核绕着它转。

转圈的电荷就是一圈电流，圆心处有磁场（magnetic field）。圆心正好是电子所在的地方。

电子有:term[自旋]{id="physics.quantum-mechanics.spin"}（spin），也就带着磁矩（magnetic dipole moment）。磁矩在磁场里，朝哪边，能量就不同。所以同一个轨道，配上不同的自旋，能量会差一点。磁场来自轨道，磁矩来自自旋。

磁场有多强？设电子的速度是$\vb v$，比光速低得多。在电子看来，周围的每个电荷都多了一份速度$-\vb v$。

低速的点电荷产生的磁场，[毕奥-萨伐尔定律](lesson:physics.electromagnetism.biot-savart#def-biot-savart)那一节给过式子。设电荷$q$的速度是$\vb w$，$\vb R$从它指向电子。它在电子处产生的电场（electric field）和磁场是

$$
\vb E_q=\frac q{4\pi\varepsilon_0}\frac{\vb R}{R^3},\qquad
\vb B_q=\frac{\mu_0}{4\pi}\frac{q\,\vb w\times\vb R}{R^3} .
$$

再用[${\mu_0\varepsilon_0=\frac1{c^2}}$](lesson:physics.electromagnetism.em-waves)，两式一比，得${\vb B_q=\frac1{c^2}\vb w\times\vb E_q}$。

现在取${\vb w=-\vb v}$，把所有电荷加起来。内层电子自己也在动，可是它们合起来没有净的转动，这一份平均下来是 0。于是电子处的磁场是

$$
\vb B=-\frac1{c^2}\,\vb v\times\vb E ,
$$

$\vb E$是电子处的总电场。

设电子的势能是:term[中心势]{id="physics.quantum-mechanics.central-potential"}（central potential）$V(r)$。电子带电$-e$，受的力是${-e\vb E=-\dv Vr\uv r}$，所以${\vb E=\frac1e\dv Vr\uv r}$。代进去，把叉积的次序换过来，用${\vb L=m_{\mathrm e}\vb r\times\vb v}$：

$$
\vb B=\frac1{ec^2}\,\frac1r\dv Vr\;\vb r\times\vb v=\frac1{m_{\mathrm e}ec^2}\,\frac1r\dv Vr\,\vb L .
$$

读法：电子被拉得越紧，绕得越快，它看到的磁场就越强。

方向用右手定则核对一次。让$\vb L$指着你的眼睛，电子逆时针转。电子看到的原子核，也是逆时针转。原子核带正电，电流就是逆时针的，圆心处的磁场也指着你的眼睛。

再看式子。电子被往里拉时，$\dv Vr$是正的，式子也说$\vb B$和$\vb L$同向，对得上。

这里略去了三样。磁场的式子只准到$\frac vc$的一次方。原子核当作不动，在氢原子里差约两千分之一。还有一样要先记下：电子在拐弯，跟着它走的参考系不是惯性系。

### 直接去算，大了一倍

磁矩在磁场里的势能是[${U=-\boldsymbol\mu\cdot\vb B}$](lesson:physics.electromagnetism.magnetic-force-on-currents#thm-magnetic-energy)。电子的磁矩是[${-g_{\mathrm e}\frac{\mu_{\mathrm B}}\hbar\hat{\vb S}}$](lesson:physics.quantum-mechanics.spin#def-g-factor)，$\mu_{\mathrm B}$是:term[玻尔磁子]{id="physics.quantum-mechanics.bohr-magneton"}（Bohr magneton）。:term[g 因子]{id="physics.quantum-mechanics.g-factor"}（g-factor）$g_{\mathrm e}$约是 2.002，这里取 2，磁矩就是$-\frac e{m_{\mathrm e}}\hat{\vb S}$。

把磁场代进去，角动量换成:term[算符]{id="physics.quantum-mechanics.operator"}（operator），得到

$$
\frac1{m_{\mathrm e}^2c^2}\,\frac1r\dv Vr\,\hat{\vb L}\cdot\hat{\vb S} .
$$

两个负号抵消了。:term[自旋]{id="physics.quantum-mechanics.spin"}和轨道同向时，磁矩逆着磁场，能量就高。

可是拿氢原子一比，照它算出的分裂，几乎正好是实测的两倍，例 2 有数。

毛病在「跟着电子走」这一步。相对论里，两次不在一条直线上的变速接在一起，并不等于一次变速，还多出一个转动。电子拐弯，就是一连串这样的变速。

::anchor{id="def-thomas-precession"}
设一个粒子的速度方向在变。有一个参考系跟着它走，每一刻都只随着它变速，自己不另外加转动。照狭义相对论，从原来的惯性系看，这个参考系的坐标轴仍会转过去，这叫作:term[托马斯进动]{id="physics.quantum-mechanics.thomas-precession"}（Thomas precession）。它只由粒子怎样运动决定，和粒子有没有磁矩无关。

读法：一路拐弯，一路小心地不转身，绕一圈回来，朝向一般还是偏了。

为什么要讲它：上面的能量，是在跟着电子走的参考系里算的。磁场让自旋绕着它转，参考系自己又往反方向转。

在原子里，让电子拐弯的是电力。$g_{\mathrm e}$取 2，后者的快慢就正好是前者的一半。从原子核那边看，自旋只转得一半快，这一项能量也就只有一半。

边界情况：速度的方向不变，只有快慢在变时，没有托马斯进动。速率比光速低得多时，它也很慢，每绕一圈只偏转约$\frac{v^2}{2c^2}$圈。

托马斯（Llewellyn Thomas）1926 年算出了这一半。这是相对论的结论，这里不证，推导见[洛伦兹群](lesson:math.representation-theory.lorentz-group#thm-thomas-rate)。

它也不是为了对上实验凑出来的。狄拉克（Paul Dirac）1928 年写出了电子的相对论方程。由[那个方程](lesson:physics.quantum-field-theory.dirac-equation#thm-dirac-spin-orbit)，不用另外考虑这件事，直接就得到带$\frac12$的式子。

::anchor{id="def-spin-orbit"}
设一个电子在:term[中心势]{id="physics.quantum-mechanics.central-potential"}（central potential）$V(r)$里运动，$V$来自电场，速率比光速低得多，力心当作不动，电子的 g 因子取 2，$\hat{\vb L}$是它对力心的轨道角动量（orbital angular momentum），$\hat{\vb S}$是它的自旋。:term[哈密顿算符]{id="physics.quantum-mechanics.hamiltonian-operator"}（Hamiltonian operator）里的${\hat H_{\mathrm{SO}}=\frac1{2m_{\mathrm e}^2c^2}\,\frac1r\dv Vr\,\hat{\vb L}\cdot\hat{\vb S}}$这一项，叫作:term[自旋-轨道耦合]{id="physics.quantum-mechanics.spin-orbit-coupling"}（spin–orbit coupling）。

读法：自旋和轨道同向还是反向，能量不同。差多少，看电子被拉得多紧。

为什么叫耦合：没有这一项，轨道归轨道，自旋归自旋，各管各的。有了它，两份角动量就牵在一起，单独一份不再守恒。

三个因子两两:term[对易]{id="physics.quantum-mechanics.commutator"}（commute）：$\hat{\vb L}$只对方向求导，碰不到$r$，自旋又和位置无关。所以谁写在前面都一样。

边界情况有四个：

- 自由的电子，$V$是常数，这一项是 0。单有自旋、单有运动都不够，要有力在拉它。
- g 因子的零头约千分之一。补上它，这一项约多千分之二。
- 离原子核太近时，这个式子不能用。那里势能的大小赶上了$m_{\mathrm e}c^2$，电子不再是低速的。对氢原子，这个距离约是$3\times10^{-15}\,\mathrm m$，核电荷是$Ze$时约是它的$Z$倍。
- 电子看到的磁场正比于$\hat{\vb L}$，自己也在变。[磁场中的自旋](lesson:physics.quantum-mechanics.spin-precession#thm-spin-precession)那条定理要的是外面给定的、不变的磁场，这里不能套，见第 6 题。

### 该从哪些状态出发

这一项很弱。氢原子里它只有$10^{-5}\,\mathrm{eV}$上下，钠里也只有毫电子伏，都比:term[能级]{id="physics.quantum-mechanics.energy-level"}（energy level）的间隔小得多。所以把它当作微扰（perturbation），$\hat H_0$取动能加$V(r)$，只算一阶。

$\hat H_0$里没有:term[自旋]{id="physics.quantum-mechanics.spin"}。径向部分和:term[角量子数]{id="physics.quantum-mechanics.azimuthal-quantum-number"}（azimuthal quantum number）$l$取定以后，还有${2(2l+1)}$个状态能量相同。$\ket{l,m_l}\ket\uparrow$和$\ket{l,m_l}\ket\downarrow$就是其中的两个。

能级是:term[简并]{id="physics.quantum-mechanics.degeneracy"}（degeneracy）的，要先挑出:term[好的零级状态]{id="physics.quantum-mechanics.good-states"}（good zeroth-order states）。

不必去写大矩阵。[简并微扰论](lesson:physics.quantum-mechanics.degenerate-perturbation#thm-good-quantum-number)里有一条定理，教人找一个帮手$\hat A$来挑状态。帮手要做到三件事：

- 它是:term[厄米算符]{id="physics.quantum-mechanics.hermitian-operator"}（Hermitian operator）；
- 它和$\hat H_0$:term[对易]{id="physics.quantum-mechanics.commutator"}（commute）；
- 它和微扰也对易。

三件都做到，$\hat A$的:term[本征值]{id="physics.quantum-mechanics.eigenvalue"}（eigenvalue）不同的状态之间，:term[矩阵元]{id="physics.quantum-mechanics.matrix-element"}（matrix element）就是 0。

先试$\hat L_z$和$\hat S_z$。前两件都做到了，第三件不行。${l\ge1}$时，单独的$\hat L_z$、单独的$\hat S_z$和那个点积[不对易](lesson:physics.quantum-mechanics.adding-angular-momenta#thm-orbital-spin-product)。所以$m_l$、$m_s$不是:term[好量子数]{id="physics.quantum-mechanics.good-quantum-number"}（good quantum number）。

再试:term[总角动量]{id="physics.quantum-mechanics.total-angular-momentum"}（total angular momentum）${\hat{\vb J}=\hat{\vb L}+\hat{\vb S}}$。取$\hat J^2$、$\hat J_z$、$\hat L^2$三个，逐条查：

- 三个都是厄米算符。
- 和$\hat H_0$对易。$\hat H_0$对方向的求导，只以$\hat L^2$的样子出现，它和$\hat{\vb L}$的每个分量对易。$\hat H_0$里又没有自旋。所以$\hat H_0$和$\hat{\vb L}$、$\hat{\vb S}$的每个分量都对易。
- 和$\hat H_{\mathrm{SO}}$对易。$\frac1r\dv Vr$只看$r$，和三者都对易。剩下的点积是${\frac12(\hat J^2-\hat L^2-\hat S^2)}$，这几个:term[算符]{id="physics.quantum-mechanics.operator"}（operator）[两两对易](lesson:physics.quantum-mechanics.adding-angular-momenta#thm-coupled-compatible)。

所以好的零级状态用三个数编号，写成$\ket{l,j,m_j}$。$J_z$的读数是$m_j\hbar$。[角动量的耦合](lesson:physics.quantum-mechanics.adding-angular-momenta)那一节里，它写作$m$。这里添上下标，免得和$m_l$混。

够不够挑？取定径向部分和$l$，每一对$(j,m_j)$只有一个状态，两两不同。氢原子的一个能级里还有好几个$l$，$\hat L^2$又把它们分开。所以矩阵已经是对角的，各个主对角元（diagonal element）就是一阶修正。

再看用:term[微扰论]{id="physics.quantum-mechanics.perturbation-theory"}（perturbation theory）的条件齐不齐。

- 氢原子的:term[束缚态]{id="physics.quantum-mechanics.bound-state"}（bound state）组不成一组基。[简并微扰论](lesson:physics.quantum-mechanics.degenerate-perturbation#thm-degenerate-perturbation)说过，只算一阶用不到这一条。
- 每个能级的简并度有限，别的能级和它隔开一段距离，这都满足。好的零级状态存在，这里当已知。
- 那条定理还要求，这些状态在微扰的定义域里。照字面，这一条常常不满足。原子核当作点电荷时，微扰里的$\frac1r\dv Vr$在原点附近正比于$\frac1{r^3}$，升得太快。${l=0}$、${l=1}$的:term[波函数]{id="physics.quantum-mechanics.wave-function"}（wave function）乘上它，平方的积分都发散。

最后一条要补救。离核极近时，式子本来就不能用。设想在那以内，$\frac1r\dv Vr$就停在边界上的那个数，不再变大，这里叫作把它截平。截平以后，这些状态就在定义域里了。

截平不影响前面查过的对易，因为它仍旧只看$r$。${l\ge1}$的波函数在原点附近本来就很小，算出的平均几乎不变。氢的 2p，差不到一亿分之一。

### 两级各移动多少

剩下的只是求平均。${l\ge1}$时，点积的[两个值](lesson:physics.quantum-mechanics.adding-angular-momenta#thm-orbital-spin-product)已经知道了：

$$
j=l+\tfrac12:\quad\hat{\vb L}\cdot\hat{\vb S}=\frac l2\hbar^2,\qquad\qquad
j=l-\tfrac12:\quad\hat{\vb L}\cdot\hat{\vb S}=-\frac{l+1}2\hbar^2 .
$$

::anchor{id="thm-spin-orbit-splitting"}
**定理（两级的移动）**　设一个电子在:term[中心势]{id="physics.quantum-mechanics.central-potential"}（central potential）$V(r)$里，$V$来自电场，没有外磁场，$\hat H_0$是动能加$V$，不计:term[自旋]{id="physics.quantum-mechanics.spin"}，看它的一个:term[能级]{id="physics.quantum-mechanics.energy-level"}，简并度有限，和别的能级隔开。把:term[自旋-轨道耦合]{id="physics.quantum-mechanics.spin-orbit-coupling"}当作微扰，其中的$\frac1r\dv Vr$在离核极近处已经截平，也就是在那以内取成一个常数，不再变大，:term[好的零级状态]{id="physics.quantum-mechanics.good-states"}存在，只算一阶。在这个能级里取定${l\ge1}$和:term[归一化]{id="physics.quantum-mechanics.normalization"}（normalization）的径向部分$\frac{u(r)}r$，记${\zeta=\frac{\hbar^2}{2m_{\mathrm e}^2c^2}\expval{\frac1r\dv Vr}}$，平均是对$|u|^2$积分。那么${j=l+\frac12}$的$2l+2$个状态，能量都移动$\frac l2\zeta$，${j=l-\frac12}$的$2l$个状态，能量都移动$-\frac{l+1}2\zeta$，两级相差$\bigl(l+\frac12\bigr)\zeta$。

:::proof
**证明**：好的零级状态是$\ket{l,j,m_j}$，上面查过。一阶修正是$\hat H_{\mathrm{SO}}$在它里面的平均。

这个状态是径向部分乘上方向和自旋的部分。$\frac1r\dv Vr$只管前者，$\hat{\vb L}\cdot\hat{\vb S}$只管后者，后者又必定读到一个数。所以平均拆成两个因子相乘：

$$
\frac1{2m_{\mathrm e}^2c^2}\expval{\frac1r\dv Vr}\times\Bigl(\frac l2\hbar^2\text{ 或 }-\frac{l+1}2\hbar^2\Bigr) .
$$

把$\zeta$代进去，就是两个移动。相减得${\frac l2\zeta+\frac{l+1}2\zeta=\bigl(l+\frac12\bigr)\zeta}$。
:::

读法：$\zeta$是一个能量，可正可负，由径向部分定。两级的移动各是$\zeta$的几倍，由角动量定。

拿${l=1}$来看。${j=\frac32}$的一级有 4 个状态，移动$\frac12\zeta$。${j=\frac12}$的一级有 2 个，移动$-\zeta$。$\zeta$是正的时，前一级升一份，后一级降两份。

个数正好补上：${4\times\frac12-2\times1=0}$。对一般的$l$也是这样，

$$
(2l+2)\cdot\frac l2\zeta-2l\cdot\frac{l+1}2\zeta=0 .
$$

所以这一项只把状态分开，不改变全部状态的平均能量。没有它时能级在哪里，把两级按状态个数加权平均就知道。

哪一级高，看$\zeta$的正负，也就是看$\frac1r\dv Vr$的平均。电子要是处处被往里拉，$\dv Vr$处处是正的，平均就是正的，$j$大的一级高。氢原子的 2p、钠的 3p 都是这样。势能在某一段把电子往外推时，那一段的份就是负的，平均可正可负。

真的原子里，还有这个模型管不到的事。钠的 3d 就反过来，${j=\frac52}$的一级反而低，只低约$6\,\mu\mathrm{eV}$。

内层电子也会被外层电子微微带动，这一份没法写进只看$r$的$V(r)$。3d 离内层很远，本来的分裂极小，它就盖过去了。所以不能一见到吸引就说$j$大的高。

再说几条边界。

- 同一个$j$的$2j+1$个状态，能量还是一样。空间里没有哪个方向特殊，$m_j$是几不要紧。
- 加上外磁场，$j$就未必还管用。电子总的磁矩是${-\frac{\mu_{\mathrm B}}\hbar(\hat{\vb L}+2\hat{\vb S})}$，和$\hat{\vb J}$不成正比，见[塞曼效应](lesson:physics.quantum-mechanics.zeeman-effect)。
- ${l=0}$不在定理里，要单独说。

${l=0}$时，$\hat{\vb L}$的三个分量作用上去都是 0。$j$也只有$\frac12$一个值。没有第二级，就谈不上分裂。钠的 3s 就是一级。

可是不能接着说「点积是 0，所以这一项的平均就是 0」。${l=0}$的:term[波函数]{id="physics.quantum-mechanics.wave-function"}，在原点一般不是 0。电荷当作点时，原点附近$\frac1r\dv Vr$正比于$\frac1{r^3}$。乘上球壳的面积，剩下$\frac1r$，从 0 积起来是发散的。

0 乘无穷大，没有意义。毛病出在原点附近，那里这个式子本来就不能用。

照前面那样截平，平均就有限，乘上点积的 0，得 0。可是截平换掉的正是原点近旁，所以这个 0 说明不了那里真正发生什么。${l\ge1}$时不要紧，因为波函数在那里很小。偏偏${l=0}$的电子，在那里还有不小的概率密度。

那里的效果由另一项来管，叫达尔文项（Darwin term），见[氢原子的精细结构](lesson:physics.quantum-mechanics.fine-structure)。它使${l=0}$的能级整个移动，不把它分开。

### $\frac1{r^2}$和$\frac1{r^3}$的平均

氢原子的${V=-\frac{e^2}{4\pi\varepsilon_0r}}$，$\frac1r\dv Vr$正比于$\frac1{r^3}$。要算$\zeta$，就要它的平均。下面$a_\mu$是用约化质量（reduced mass）算的:term[玻尔半径]{id="physics.quantum-mechanics.bohr-radius"}（Bohr radius），见[氢原子的波函数](lesson:physics.quantum-mechanics.hydrogen-wavefunctions)。

::anchor{id="thm-inverse-powers"}
**定理**　设氢原子处在:term[归一化]{id="physics.quantum-mechanics.normalization"}（normalization）的:term[定态]{id="physics.quantum-mechanics.stationary-state"}（stationary state）$\frac{u(r)}rY_l^m$里，:term[主量子数]{id="physics.quantum-mechanics.principal-quantum-number"}（principal quantum number）是$n$，质子当作点电荷，不计:term[自旋]{id="physics.quantum-mechanics.spin"}和相对论的修正。那么（1）对${l=0,1,\dots,n-1}$，${\expval{\frac1{r^2}}=\frac1{n^3(l+\frac12)a_\mu^2}}$。（2）${l\ge1}$时，${\expval{\frac1{r^3}}=\frac1{n^3l(l+\frac12)(l+1)a_\mu^3}}$，${l=0}$时这个积分发散。

:::proof
**证明思路**：（1）看:term[径向方程]{id="physics.quantum-mechanics.radial-equation"}（radial equation）。$l$只出现在[离心项](lesson:physics.quantum-mechanics.central-potentials#def-radial-equation)（centrifugal term）$\frac{\hbar^2l(l+1)}{2\mu r^2}$里。把那里的$l$换成一个连续变的实数$s$。它就成了:term[哈密顿算符]{id="physics.quantum-mechanics.hamiltonian-operator"}里的一个参数。

$s$不是整数时，方程照样解得出。取定$u$的:term[节点]{id="physics.quantum-mechanics.node"}（node）数$n_r$，[照原来的递推](lesson:physics.quantum-mechanics.hydrogen-energy-levels#thm-hydrogen-levels)，级数断在第$n_r$项，得到

$$
E(s)=-\frac{\hbar^2}{2\mu a_\mu^2(n_r+s+1)^2} .
$$

现在用[赫尔曼-费曼定理](lesson:physics.quantum-mechanics.perturbation-theory#thm-hellmann-feynman)：能量对参数的导数，等于哈密顿算符对参数的导数的平均。取${s=l}$，这时${n_r+l+1=n}$，两边是

$$
\frac{\hbar^2}{\mu a_\mu^2n^3}=\frac{\hbar^2(2l+1)}{2\mu}\expval{\frac1{r^2}} .
$$

整理就是（1）。

定理有条件：定义域不随参数变，归一化的状态和能量对参数可导，导数仍在定义域里。取${l\ge1}$，让$s$在$l$附近变。定义域里的$u$，要使$u''$和$\frac u{r^2}$都:term[平方可积]{id="physics.quantum-mechanics.square-integrable"}（square-integrable）。这个要求和$s$无关。

我们的$u$在原点附近像$r^{s+1}$，满足它。对$s$求导，那里只多出一个$\ln r$，仍旧满足。所以能用。

${l=0}$就不行。$u$像$r$，$\frac u{r^2}$不平方可积。$s$从 0 挪开一点，对$u$在原点的要求就变了。

这时（1）仍旧成立，要换一种算法，见第 5 题。1s 可以直接积分来核对，得到$\frac2{a_\mu^2}$，和公式一样。

（2）取$u$是实的，把径向方程的两边都乘$u'$，从 0 积到无穷远。${l\ge1}$时，两头的项都是 0，剩下

$$
l(l+1)\expval{\frac1{r^3}}=\frac1{a_\mu}\expval{\frac1{r^2}} .
$$

把（1）代进去就是。${l=0}$时，$|u|^2$在原点附近像$r^2$。被积函数就像$\frac1r$，所以发散。每一步怎样来的，见第 5 题。
:::

读法：$n$越大，:term[电子云]{id="physics.quantum-mechanics.electron-cloud"}（electron cloud）摊得越开，离核近的机会越少，两个平均都按$n$的三次方变小。同一个$n$里，$l$越大，电子越被挡在外面，平均也越小。

（2）的那个等式有一句力学的意思。两边都乘$\frac{\hbar^2}\mu$，左边是离心的力的平均，右边是原子核的拉力的平均。${l\ge1}$的定态里，两者正好相等：电子不会一直往外走，也不会一直往里掉。

### 氢原子，和只剩一个电子的离子

把两条定理合起来。原子核当作不动，$a_\mu$换成:term[玻尔半径]{id="physics.quantum-mechanics.bohr-radius"}（Bohr radius）$a_0$，约化质量换成$m_{\mathrm e}$，差约两千分之一。用${|E_1|=\frac{\hbar^2}{2m_{\mathrm e}a_0^2}}$整理，${l\ge1}$的两级相差

$$
\Bigl(l+\frac12\Bigr)\zeta=\Bigl(\frac{e^2}{4\pi\varepsilon_0\hbar c}\Bigr)^2\frac{|E_1|}{n^3\,l(l+1)} .
$$

括号里是一个没有单位的数，约$\frac1{137}$。它就是[玻尔模型](lesson:physics.quantum-mechanics.bohr-model)里，${n=1}$的电子的速率和光速之比。所以分裂比能量小四五个数量级，道理在电子的速率：它离光速还远，看到的磁场就弱。这个数有自己的名字，留到[氢原子的精细结构](lesson:physics.quantum-mechanics.fine-structure)再说。

和它一样大的，还有别的相对论修正。那些修正不看:term[自旋]{id="physics.quantum-mechanics.spin"}，${l\ge1}$时，同一个$n$、$l$的两级一起移动。所以算到这一步，两级的间隔全由:term[自旋-轨道耦合]{id="physics.quantum-mechanics.spin-orbit-coupling"}来定。

再看原子核带$Ze$、只剩一个电子的离子，也就是类氢离子（hydrogen-like ion）。[原子光谱与玻尔模型](lesson:physics.quantum-mechanics.bohr-model)第 4 题里见过它。

在同样的距离上，拉力是原来的$Z$倍。尺寸是原来的$\frac1Z$，$\frac1{r^3}$的平均就是$Z^3$倍。合起来，分裂正比于$Z^4$。

能量本身只正比于$Z^2$，所以$Z$越大，分裂占的比例越大。

边界情况：$Z$大了，电子的速率也大，和光速之比约是$\frac Z{137}$。这个比不再远小于 1 时，低速的近似和一阶的算法都不够用。它是 0.2 时，算出的 2p 分裂差约百分之二三。

## 几何图像

![左右两幅。左边标着在原子核看来：圆心是带加号的原子核，电子在圆周的最右边，速度 v 向上，圆周上的箭头是逆时针的。原子核旁边有一个圈里带点的记号，标着 L。右边标着在电子看来：圆心是电子，带加号的原子核在圆周的最左边，速度是负 v，向下，圆周上的箭头也是逆时针的。电子旁边有一个圈里带点的记号，标着 B](frames.svg)

同一时刻，从两边看。左边，电子在原子核的右边，往上走。右边，换到电子上，原子核在电子的左边，往下走。两边都是逆时针转。

圈里带点的记号表示指向你的眼睛。$\vb L$和$\vb B$都朝着你。电子的磁矩和:term[自旋]{id="physics.quantum-mechanics.spin"}反向，所以自旋也朝着你时，磁矩逆着磁场，能量高。

![左边一条短横线标着 3p，不计自旋-轨道耦合，6 个状态。它往右分成两条，用虚线连着。上面一条标着 j 等于二分之三，4 个状态，离原来的高度是间隔的三分之一。下面一条标着 j 等于二分之一，2 个状态，离原来的高度是间隔的三分之二。下方远处有一条横线标着 3s，j 等于二分之一，2 个状态。两支向下的箭头从 3p 的两级画到 3s，左边一支从上面一级出发，标着 589.0 nm，右边一支从下面一级出发，标着 589.6 nm](levels.svg)

钠的两条黄线。3p 分成两级，3s 只有一级，所以是两条，不是四条。状态多的一级挪得少，状态少的挪得多。

上半幅里，两段距离按 1 比 2 画。3p 到 3s 其实有$2.1\,\mathrm{eV}$，约是两级间隔的一千倍，图上没有按比例。

:::anim{component="function-plot"}
range: { x: [0, 14], y: [0, 0.4] }
functions:
  - expr: "x^4*exp(-x)/24"
    label: |
      电子在哪里
  - expr: "x*exp(-x)"
    label: |
      自旋-轨道耦合来自哪里
:::

氢的 2p。横轴（图上写作 x）是到质子的距离，以$a_\mu$为单位。一条是:term[径向概率密度]{id="physics.quantum-mechanics.radial-probability-density"}（radial probability density）。另一条是它乘上$\frac1{r^3}$，再乘一个常数，使曲线下的面积也是 1。

电子最常在$4a_\mu$处，贡献却多半来自离质子两三个$a_\mu$以内。所以:term[自旋-轨道耦合]{id="physics.quantum-mechanics.spin-orbit-coupling"}有多强，要看电子去不去得了核的近旁。

## 例题

### 例 1　钠的两条黄线

在空气里仔细量，钠的两条黄线是$588.995$和$589.592\,\mathrm{nm}$。它们都落到 3s，3s 只有一级。

（1）3p 的两级相差多少？哪一条来自${j=\frac32}$？

（2）假如没有:term[自旋-轨道耦合]{id="physics.quantum-mechanics.spin-orbit-coupling"}，黄线只有一条，波长是多少？3p 的两级各离那时的位置多远？

（3）把这个分裂折成磁场，大约多强？取${\mu_{\mathrm B}=5.79\times10^{-5}\,\mathrm{eV/T}}$。

**为什么想到这么做**：钠的势能$V(r)$没有简单的式子，$\zeta$算不出来。可是间隔怎样分给两级，只由角动量定。所以倒过来，由量到的间隔求$\zeta$，再推出别的。

**推导**：（1）:term[光子]{id="physics.quantum-mechanics.photon"}（photon）的能量是$\frac{hc}\lambda$。光谱学常用$\frac1\lambda$来记能量，单位写$\mathrm{cm^{-1}}$。一个这样的单位合$0.1240\,\mathrm{meV}$。

$$
\frac1{588.995\,\mathrm{nm}}-\frac1{589.592\,\mathrm{nm}}\approx17.2\,\mathrm{cm^{-1}},\qquad
17.2\times0.1240\,\mathrm{meV}\approx2.13\,\mathrm{meV} .
$$

外层电子处处被往里拉，$\zeta$是正的，${j=\frac32}$的高。高的一级放出的光子能量大，波长短。所以它发的是$588.995\,\mathrm{nm}$的那条。

（2）${l=1}$，间隔是$\frac32\zeta$，所以${\zeta\approx1.42\,\mathrm{meV}}$。高的一级升了${\frac12\zeta\approx0.71\,\mathrm{meV}}$，低的一级降了${\zeta\approx1.42\,\mathrm{meV}}$。

没有耦合时的位置，离高的一级是间隔的三分之一。波长的差很小，可以按比例分：

$$
588.995\,\mathrm{nm}+\frac13\times0.597\,\mathrm{nm}\approx589.19\,\mathrm{nm} .
$$

它不在两条的正中间，偏向来自${j=\frac32}$的那条。那一级有 4 个状态，另一级只有 2 个，平均就偏过去。

（3）电子的磁矩约是一个:term[玻尔磁子]{id="physics.quantum-mechanics.bohr-magneton"}（Bohr magneton）。它从顺着磁场翻到逆着磁场，能量差$2\mu_{\mathrm B}B$。令它等于$2.13\,\mathrm{meV}$，

$$
B\approx\frac{2.13\times10^{-3}}{2\times5.79\times10^{-5}}\,\mathrm T\approx18\,\mathrm T .
$$

这只是量级。真正的磁场跟着$\hat{\vb L}$变，没有一个固定的方向，式子里又多一个$\frac12$。

所以两条黄线之差，说的是原子里面有十特斯拉量级的磁场。没有谁从外面加它，是电子自己绕着带电的核跑出来的。医院里的磁共振，磁场通常也只有一到三特斯拉。

### 例 2　氢原子的 2p

:term[自旋]{id="physics.quantum-mechanics.spin"}那一节说，真的氢原子里，自旋和轨道之间还有一点牵连。现在把它算出来。

（1）用 2p 的:term[波函数]{id="physics.quantum-mechanics.wave-function"}（wave function）直接积分，求$\expval{\frac1{r^3}}$，和定理比一比。

（2）2p 的两级相差多少？折成频率是多少？取${|E_1|=13.6\,\mathrm{eV}}$，${\frac{e^2}{4\pi\varepsilon_0\hbar c}=\frac1{137}}$。

（3）[毕奥-萨伐尔定律](lesson:physics.electromagnetism.biot-savart)例 2 算过，照:term[玻尔模型]{id="physics.quantum-mechanics.bohr-model"}（Bohr model），${n=1}$时，磁场约$12.5\,\mathrm T$。2p 的电子看到的磁场大约多强？为什么比钠弱得多？

**为什么想到这么做**：氢原子的$V$和$u$都有式子，$\zeta$能从头算起。（3）里，磁场正比于$\frac L{r^3}$，拿现成的$12.5\,\mathrm T$去乘比例就行。

**推导**：（1）2p 的${u=rR_{21}}$，照[波函数的表](lesson:physics.quantum-mechanics.hydrogen-wavefunctions#thm-hydrogen-radial-functions)，${u^2=\frac{r^4}{24a_\mu^5}e^{-r/a_\mu}}$。所以

$$
\expval{\frac1{r^3}}=\frac1{24a_\mu^5}\int_0^\infty re^{-r/a_\mu}\,\dd r=\frac1{24a_\mu^3} .
$$

定理里取${n=2}$、${l=1}$，分母是${8\times1\times\frac32\times2=24}$，一样。

（2）代进氢原子的式子，

$$
\Bigl(\frac1{137}\Bigr)^2\times\frac{13.6\,\mathrm{eV}}{8\times1\times2}\approx4.53\times10^{-5}\,\mathrm{eV} .
$$

除以$h$，约是$10.95\,\mathrm{GHz}$，是微波的频率。实测的是$10.97\,\mathrm{GHz}$。差约千分之二，主要因为 g 因子不正好是 2。漏掉因子$\frac12$，就会算成$21.9\,\mathrm{GHz}$。

（3）玻尔的${n=1}$里，角动量是$\hbar$，半径是$a_0$。在 2p 里取${L_z=\hbar}$的状态，角动量一样，只要把$\frac1{r^3}$换成平均。所以磁场沿$z$轴的分量要乘$\frac1{24}$：

$$
12.5\,\mathrm T\times\frac1{24}\approx0.52\,\mathrm T .
$$

分裂只有 2p 能量的十万分之一左右。[简并微扰论](lesson:physics.quantum-mechanics.degenerate-perturbation)里说，真实的${n=2}$最多相差约$4.5\times10^{-5}\,\mathrm{eV}$，来历就在这里。

钠的 3p 分裂$2.13\,\mathrm{meV}$，是它的 47 倍。两者的$l$都是 1，磁场也就是 47 倍，照这里的办法折，是二十几特斯拉。例 1 的折法不同，得$18\,\mathrm T$。两个数都只是量级。

强在哪里？钠的外层电子大多在内层电子外面，那时感到的只是一个$+e$。可是它有一小份机会钻到里面去，离核近了，核的 11 个正电荷没有被挡全。

那里拉力大，$\frac1r$又大。机会虽小，分裂却大多由那里来。

## 常见误区

- 「原子核是一块小磁铁，:term[自旋-轨道耦合]{id="physics.quantum-mechanics.spin-orbit-coupling"}就是电子的磁矩处在它的磁场里。」磁场来自原子核的电荷，和它有没有磁矩无关。氦-4 的原子核，:term[自旋]{id="physics.quantum-mechanics.spin"}是 0，磁矩也是 0。只剩一个电子的氦离子，2p 照样分裂，还是氢的 16 倍。

  原子核要是有磁矩，也会和电子作用。那是另一项，在氢原子里弱得多，见[氢原子的精细结构](lesson:physics.quantum-mechanics.fine-structure)。
- 「磁场来自轨道运动，所以$l$越大，分裂越大。」$l$大，$\hat{\vb L}\cdot\hat{\vb S}$的两个值确实隔得开一些。可是同一个$n$里，$l$越大，电子离核越远，$\frac1{r^3}$的平均小得更快。

  氢原子里两样合起来，分裂正比于$\frac1{l(l+1)}$。3d 的分裂只有 3p 的三分之一。
