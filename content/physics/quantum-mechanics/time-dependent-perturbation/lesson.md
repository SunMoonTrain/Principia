---
id: physics.quantum-mechanics.time-dependent-perturbation
title: |
  含时微扰论
goal: |
  会用含时微扰论求二能级系统的跃迁概率，并分析拉比振荡。
prerequisites: [physics.quantum-mechanics.perturbation-theory, physics.quantum-mechanics.time-evolution]
minutes: 115
summary: |
  共振时概率来回变；外力弱时，跃迁概率看外力里合拍的那一份。
status: reviewed
---

## 这一节要回答的问题

铷（rubidium）原子有两个靠得很近的:term[能级]{id="physics.quantum-mechanics.energy-level"}（energy level）。先把原子都准备在低的一级，再用微波（microwave）去照，频率正好对上。原子就被抬到高的一级。照得越久，抬上去的越多，听着理所当然。

实验不是这样。照到某一刻，原子几乎全上去了。再照下去，又一个个回来，最后几乎全回到低的一级。微波一直在送，从来没有停过，原子为什么往回走？

## 讲解

### 先扣掉自己会转的那一份

[定态微扰论](lesson:physics.quantum-mechanics.perturbation-theory#def-perturbation)里，添上去的那一点不随时间变。微波不一样，它一直在振荡。

把这样的外力写成:term[算符]{id="physics.quantum-mechanics.operator"}（operator）$\hat W(t)$，总的:term[哈密顿算符]{id="physics.quantum-mechanics.hamiltonian-operator"}（Hamiltonian operator）是${\hat H=\hat H_0+\hat W(t)}$。$\hat H_0$是没有外力时的，不随时间变。那一节的$W$是两个:term[能级]{id="physics.quantum-mechanics.energy-level"}之间的一个数，这里的$\hat W(t)$是随时间变的外力，别混。

$\hat H_0$的:term[本征态]{id="physics.quantum-mechanics.eigenstate"}（eigenstate）记作$\ket n$，能量是$E_n$。没有外力时，[每一项各转各的](lesson:physics.quantum-mechanics.time-evolution#thm-energy-basis-evolution)：

$$
\ket{\Psi(t)}=\sum_nc_n\,e^{-iE_nt/\hbar}\ket n ,
$$

系数$c_n$是常数。照这个方程，原子单独放着，在哪一级的概率永远不变。

有了外力，每一时刻仍旧可以这样展开，只是系数要跟着时间变。于是要问的只剩一件事：$c_n(t)$怎样变？

::anchor{id="thm-coefficient-equations"}
定理（系数的方程）：设状态空间是有限维的，$\hat H_0$、$\hat W(t)$都是:term[厄米算符]{id="physics.quantum-mechanics.hermitian-operator"}（Hermitian operator），$\hat H_0$不随时间变，$\hat W(t)$的:term[矩阵元]{id="physics.quantum-mechanics.matrix-element"}（matrix element）${W_{mn}(t)=\mel m{\hat W(t)}n}$随时间连续地变。$\ket n$是$\hat H_0$的本征态组成的正交规范基（orthonormal basis），能量是$E_n$，记${\omega_{mn}=\frac{E_m-E_n}\hbar}$。那么${\ket{\Psi(t)}=\sum_nc_n(t)\,e^{-iE_nt/\hbar}\ket n}$满足一般的:term[薛定谔方程]{id="physics.quantum-mechanics.schrodinger-equation"}（Schrödinger equation），当且仅当对每个$m$都有${i\hbar\dv{c_m}t=\sum_nW_{mn}(t)\,e^{i\omega_{mn}t}\,c_n}$。

:::proof
**证明**：$\hat H$随时间变时，[一般的薛定谔方程](lesson:physics.quantum-mechanics.time-evolution#def-general-schrodinger)照样管用。把展开式代进去，

$$
\sum_n\Bigl(i\hbar\dv{c_n}t+E_nc_n\Bigr)e^{-iE_nt/\hbar}\ket n=\sum_nc_n\,e^{-iE_nt/\hbar}\bigl(E_n+\hat W\bigr)\ket n .
$$

两边含$E_n$的项相同，消去。用$\bra m$作内积，再乘上$e^{iE_mt/\hbar}$，就是要证的式子。每一步都能倒着走。
:::

读法：左边是$\ket m$的系数变得多快。右边说，它靠外力从别的状态那里得到份额。$W_{mn}$是从$\ket n$送到$\ket m$的强弱。两级自己转得不一样快，因子$e^{i\omega_{mn}t}$就是这样来的相位差。

到这里没有任何近似，只是换了一组未知数。$\hat H$是厄米的，[状态的长度不变](lesson:physics.quantum-mechanics.time-evolution#thm-inner-product-preserved)，所以$|c_n|^2$加起来一直是 1。

状态空间是无穷维时，也这样展开、逐项求导。这里照物理的办法用，严格的说法要泛函分析（functional analysis），这里不讲。

::anchor{id="def-transition-probability"}
设没有外力时的哈密顿算符$\hat H_0$不随时间变，它的本征态组成正交规范基，$\ket i$、$\ket f$是其中不同的两个。系统在${t=0}$时处在$\ket i$，外力从这时起作用。到了时刻$t$，状态是$\ket{\Psi(t)}$。这时去问系统在不在$\ket f$，答「在」的概率${P_{i\to f}(t)=|\braket f{\Psi(t)}|^2}$，叫作从$\ket i$到$\ket f$的:term[跃迁概率]{id="physics.quantum-mechanics.transition-probability"}（transition probability）。

读法：$i$是开始（initial），$f$是最后（final）。时间因子的模是 1，所以这个概率就是$|c_f(t)|^2$，只看系数就够了。

为什么这样定义：实验多半是照一段时间，撤掉外力，再去测在哪一级。撤掉以后，每个$|c_n|^2$都不再变，什么时候测都一样。

边界情况有三条：

- 能量是$E_f$的状态有好几个时，测得能量是$E_f$的概率，要把到它们各自的概率加起来。
- 它说的是在时刻$t$去问，答「在」的概率。$t$往后推，它可以涨，也可以落回来。
- 它不是每秒钟的机会。概率在一段时间里大致匀速地涨时，才好说每秒的机会是多少。例如末态很多、能量挨得很密，到它们的概率加起来就可以这样，见[费米黄金规则](lesson:physics.quantum-mechanics.fermi-golden-rule)。又如照来的光，各种频率连成一片，步调又互不相关，见[原子的辐射跃迁与选择定则](lesson:physics.quantum-mechanics.radiative-transitions)。

::anchor{id="def-interaction-picture"}
设${\hat H=\hat H_0+\hat W(t)}$，$\hat W(t)$是外力，$\hat H_0$不随时间变，它的本征态$\ket n$组成正交规范基，能量是$E_n$。把状态写成${\ket{\Psi(t)}=\sum_nc_n(t)\,e^{-iE_nt/\hbar}\ket n}$，再把系数排成一个矢量${\ket{\Psi_{\mathrm I}(t)}=\sum_nc_n(t)\ket n}$。用它代替$\ket{\Psi(t)}$来描述系统，叫作相互作用绘景（interaction picture）。$\hat H_0$带来的转动已经扣掉，它的变化只来自外力。

读法：像站到转盘上，看转盘上的东西。没有外力时，$\ket{\Psi_{\mathrm I}}$一动不动。

为什么要扣掉：铷的这两级相差约$6.8\,\mathrm{GHz}$，相位差每秒自己转 68 亿圈。微波推动它，每秒只来回几万趟。扣掉快的，才看得清慢的。

边界情况：问系统在不在某个$\ket n$，用$\ket\Psi$还是$\ket{\Psi_{\mathrm I}}$，概率一样。问别的量时，那个量的矩阵元也要带上因子$e^{i\omega_{mn}t}$，系数的方程里的$\hat W$就是这样。还有一种办法，把全部的变化都交给算符，见[海森伯绘景](lesson:physics.quantum-mechanics.heisenberg-picture)。

### 一对能级，来回变

现在只看铷的这两级，把它当作:term[两能级系统]{id="physics.quantum-mechanics.two-level-system"}（two-level system）。低的是$\ket1$，高的是$\ket2$。为什么可以不管别的:term[能级]{id="physics.quantum-mechanics.energy-level"}，后面会说。

先取最容易解的一种外力。它的:term[矩阵元]{id="physics.quantum-mechanics.matrix-element"}大小不变，相位匀速地转，

$$
W_{21}(t)=\frac{\hbar\Omega}2\,e^{-i\omega t},\qquad W_{12}=W_{21}^*,\qquad W_{11}=W_{22}=0,\qquad \Omega>0 .
$$

$\omega$是外力的角频率，$\Omega$说它有多强。主对角元（diagonal element）是 0，意思是外力只把两级连起来，不挪动它们自己的能量。匀速转圈的磁场，对有的粒子就是这样作用的。真实的微波多半是来回振荡的，后面再说。

::anchor{id="def-detuning"}
两能级系统的两级相差$\hbar\omega_{21}$，${\omega_{21}>0}$，外力的角频率是$\omega$。${\delta=\omega-\omega_{21}}$叫作失谐（detuning）。${\delta=0}$时，说外力和这两级共振（resonance）。

读法：$\delta$是频率偏了多少，偏高是正的，偏低是负的。

为什么看它：系数的方程里，$e^{-i\omega t}$和$e^{i\omega_{21}t}$总是相乘，合成$e^{-i\delta t}$。两个都转得飞快，起作用的只是快慢之差。

边界情况：共振时，这个差是 0，外力和两级的相位差一直合拍。力学里[受迫振动的共振](lesson:physics.oscillations-waves.driven-oscillations#def-resonance)说的是稳定下来以后的振幅很大。这里没有阻力，也没有稳定下来的时候，结果很不一样。

::anchor{id="thm-rabi"}
定理（拉比公式，Rabi formula）：设两能级系统的$\hat H_0$不随时间变，$\ket1$、$\ket2$是它的:term[本征态]{id="physics.quantum-mechanics.eigenstate"}，组成正交规范基，能量${E_1<E_2}$。外力的矩阵元是${W_{11}=W_{22}=0}$，${W_{21}=\frac{\hbar\Omega}2e^{-i\omega t}}$，$W_{12}$是它的共轭，$\omega$和${\Omega>0}$都是常数。记${\omega_{21}=\frac{E_2-E_1}\hbar}$，${\delta=\omega-\omega_{21}}$，${\Omega_\delta=\sqrt{\Omega^2+\delta^2}}$。系统在${t=0}$时处在$\ket1$，那么:term[跃迁概率]{id="physics.quantum-mechanics.transition-probability"}准确地是${P_{1\to2}(t)=\frac{\Omega^2}{\Omega_\delta^2}\sin^2\frac{\Omega_\delta t}2}$。

:::proof
**证明**：代进系数的方程，两个指数合成一个：

$$
i\dv{c_1}t=\frac\Omega2e^{i\delta t}c_2,\qquad i\dv{c_2}t=\frac\Omega2e^{-i\delta t}c_1 .
$$

右边还有随时间转的因子，把它们平分到两边。令${c_1=a_1e^{i\delta t/2}}$，${c_2=a_2e^{-i\delta t/2}}$，代进去，指数全部约掉：

$$
i\dv{a_1}t=\frac\delta2a_1+\frac\Omega2a_2,\qquad i\dv{a_2}t=\frac\Omega2a_1-\frac\delta2a_2 .
$$

系数都是常数了。后一式再求一次导，把两式代回去，$a_1$的两项抵消，剩下

$$
\dv{^2a_2}{t^2}=-\frac{\Omega^2+\delta^2}4\,a_2=-\Bigl(\frac{\Omega_\delta}2\Bigr)^2a_2 .
$$

开始时${a_1=1}$，${a_2=0}$。由后一式，$a_2$这时的变化率是$-\frac{i\Omega}2$。实部、虚部各满足这个方程，[给定这两个数，解只有一个](lesson:math.ode.second-order-linear#thm-existence-linear)。再由后一式求出$a_1$：

$$
a_2=-i\,\frac\Omega{\Omega_\delta}\sin\frac{\Omega_\delta t}2,\qquad
a_1=\cos\frac{\Omega_\delta t}2-i\,\frac\delta{\Omega_\delta}\sin\frac{\Omega_\delta t}2 .
$$

它们满足前一式，代进去就能验证。${|c_2|=|a_2|}$，平方就是要证的式子。
:::

读法：概率从 0 升到顶，再落回 0，一趟一趟地重复。顶有多高，看$\delta$和$\Omega$谁大。来回得多快，看$\Omega_\delta$。

共振时，${P_{1\to2}=\sin^2\frac{\Omega t}2}$，顶是 1。${t=\frac\pi\Omega}$时原子全到了高的一级，${t=\frac{2\pi}\Omega}$时又全回来。开头的现象就在这里。

从$\ket2$出发时，把方程里的 1、2 对调，$\delta$换成$-\delta$，样子和原来一样。拉比公式里只有$\delta^2$，所以$P_{2\to1}(t)$是同一个式子。共振时，两个系数也只要对调。

[测量与统计诠释](lesson:physics.quantum-mechanics.measurement)第 5 题里，照着无线电波的离子处在${\cos\frac{\Omega t}2\ket1-i\sin\frac{\Omega t}2\ket2}$，那里当作已知。现在推出来了，它就是共振时的$c_1$、$c_2$。那里略去的相位，是$\hat H_0$给两级各自的时间因子。

::anchor{id="def-rabi-oscillation"}
两能级系统受到角频率是$\omega$的周期变化的外力，处在高低两级的概率随时间一趟一趟地来回变，这种现象叫作:term[拉比振荡]{id="physics.quantum-mechanics.rabi-oscillation"}（Rabi oscillation）。把外力从低级到高级的矩阵元$W_{21}$里形如$e^{-i\omega t}$的那一份，大小写成$\frac{\hbar\Omega}2$，${\Omega>0}$，$\Omega$叫作:term[拉比频率]{id="physics.quantum-mechanics.rabi-frequency"}（Rabi frequency），它是角频率。

读法：$\Omega$量的是外力把两级连得多紧。1937 年，拉比（Isidor Rabi）算原子核的小磁针在转动的磁场里怎样翻转，得到了上面的式子。

为什么带$\frac12$：${\sin^2\frac{\Omega t}2=\frac12(1-\cos\Omega t)}$。这样写，共振时概率来回变的角频率正好是$\Omega$。

边界情况：

- $\Omega$和$\omega$是两回事。铷的例子里，$\omega$是$\Omega$的十万多倍。
- 偏离共振时，概率来回变的角频率是$\Omega_\delta$，不是$\Omega$。
- $\Omega$正比于外力的振幅。微波的功率变为 4 倍，振幅变为 2 倍，$\Omega$也变为 2 倍。

原子为什么往回走？看共振时的方程，${\dv{c_2}t=-\frac{i\Omega}2c_1}$。每一小段时间，$\ket1$送过去一点，它的相位跟着$-ic_1$。开头$c_1$是正的，送去的一份份和$c_2$同相，越加越多。

到${t=\frac\pi\Omega}$，$c_1$减到 0，没有东西可送了。可是${\dv{c_1}t=-\frac{i\Omega}2c_2}$，这时$c_2$最大，$c_1$还要接着变，就变成负的。从这以后，送过去的每一份都和$c_2$反相，一点一点把它抵消掉。

外力前后一样，变的是原子自己的相位。前半程，原子从微波里拿走能量。后半程，它又一份份还给微波。$\hat H$随时间变时，[原子的能量一般不守恒](lesson:physics.quantum-mechanics.time-evolution#def-conserved-quantity)，这里正是这样。

::anchor{id="def-pi-pulse"}
对两能级系统，共振的外力只作用一段时间$T$，拉比频率$\Omega$在这段时间里不变，${\Omega T=\pi}$。这样的一次作用叫作$\pi$脉冲（$\pi$ pulse）。${\Omega T=\frac\pi2}$时，叫作$\frac\pi2$脉冲。

读法：从$\ket1$出发，$\pi$脉冲正好把它全部翻到$\ket2$。$\frac\pi2$脉冲只翻一半，两级的概率各是$\frac12$。

为什么这样起名：共振时，结果只看$\Omega T$。推得强就短些，推得弱就长些，名字里就写乘积是多少。

边界情况：$\Omega T$差了一点$\varepsilon$，没有翻过去的概率是${\sin^2\frac\varepsilon2\approx\frac{\varepsilon^2}4}$。强弱或时间差了一成，就约有$2.5\%$没有翻过去。

### 真实的微波，只有一半用得上

真实的微波多半来回振荡，不转圈。这时:term[矩阵元]{id="physics.quantum-mechanics.matrix-element"}里是余弦，可以拆成两半：

$$
W_{21}=\hbar\Omega\cos\omega t=\frac{\hbar\Omega}2e^{-i\omega t}+\frac{\hbar\Omega}2e^{i\omega t} .
$$

两半一样大，转的方向相反。代进系数的方程，

$$
i\dv{c_2}t=\frac\Omega2\Bigl(e^{-i\delta t}+e^{i(\omega+\omega_{21})t}\Bigr)c_1 .
$$

共振附近，第一项几乎不转，送来的份额攒得起来。第二项转得飞快，刚送来一点，马上又抵消掉。

::anchor{id="def-rotating-wave"}
设:term[两能级系统]{id="physics.quantum-mechanics.two-level-system"}的两级相差$\hbar\omega_{21}$，${\omega_{21}>0}$，外力有${W_{11}=W_{22}=0}$，${W_{21}=\hbar\Omega\cos\omega t}$，失谐是${\delta=\omega-\omega_{21}}$，并且${\Omega\ll\omega_{21}}$，${|\delta|\ll\omega_{21}}$。把余弦拆成转向相反的两半，只留下$\frac{\hbar\Omega}2e^{-i\omega t}$，丢掉另一半，叫作:term[旋转波近似]{id="physics.quantum-mechanics.rotating-wave-approximation"}（rotating-wave approximation）。

读法：留下的一半，和两级自己的相位差朝同一个方向转，合得上拍。丢掉以后，正好是拉比公式里的外力，$\Omega$就是:term[拉比频率]{id="physics.quantum-mechanics.rabi-frequency"}。

为什么可以丢：$c_1$变得慢，先把它当作常数，大小不超过 1。丢掉的那一项，从头加到$t$，不超过

$$
\frac\Omega2\Bigl|\int_0^te^{i(\omega+\omega_{21})t'}\,\dd t'\Bigr|\le\frac\Omega{\omega+\omega_{21}}\approx\frac\Omega{2\omega_{21}} .
$$

留下的那一项，共振时攒得到 1。偏得远时，也攒得到约$\frac\Omega{|\delta|}$。两个条件，正是要丢掉的远小于留下的。

误差有两份，这里只说大小，不证：

- 概率曲线上多出细小的抖动。来回一趟以内，概率大约错$\frac\Omega{\omega_{21}}$的几分之一。
- 丢掉的一半还把共振的位置推高约$\frac{\Omega^2}{4\omega_{21}}$。它很小，可是照得久了会攒起来。要一直不管它，还得${\frac{\Omega^2t}{\omega_{21}}\ll1}$。

边界情况：外力强到$\Omega$和$\omega_{21}$差不多时，两半都要留。频率偏得和$\omega_{21}$一样多时，也是这样。

### 外力弱，系统随便有多少级

:term[能级]{id="physics.quantum-mechanics.energy-level"}一多，外力的样子又随便，系数的方程一般解不出来。可是外力弱时，系数还来不及变多少。方程右边的$c_n$，就拿开始时的值来代替。

::anchor{id="thm-first-order-transition"}
定理（一阶跃迁概率）：设状态空间是有限维的，$\hat H_0$不随时间变，它的:term[本征态]{id="physics.quantum-mechanics.eigenstate"}$\ket n$组成正交规范基，能量是$E_n$，${\omega_{mn}=\frac{E_m-E_n}\hbar}$。系统在${t=0}$时处在$\ket i$，外力$\hat W(t)$从这时起作用，它是:term[厄米算符]{id="physics.quantum-mechanics.hermitian-operator"}，:term[矩阵元]{id="physics.quantum-mechanics.matrix-element"}随时间连续地变，从 0 到$t$，每一行的$|W_{mn}|$加起来都不超过常数$K$。那么对${f\ne i}$，${c_f(t)=-\frac i\hbar\int_0^tW_{fi}(t')\,e^{i\omega_{fi}t'}\,\dd t'+r}$，${|r|\le\frac12\Bigl(\frac{Kt}\hbar\Bigr)^2}$。所以${\frac{Kt}\hbar\ll1}$时，:term[跃迁概率]{id="physics.quantum-mechanics.transition-probability"}${P_{i\to f}(t)\approx\frac1{\hbar^2}\Bigl|\int_0^tW_{fi}(t')\,e^{i\omega_{fi}t'}\,\dd t'\Bigr|^2}$，略去的是含三个以上$\hat W$的项，两边之差不超过${\Bigl(\frac{Kt}\hbar\Bigr)^3+\frac14\Bigl(\frac{Kt}\hbar\Bigr)^4}$。

:::proof
**证明**：开始时，$c_i$是 1，别的系数都是 0。把这些开始时的值记作$c_n(0)$。系数的方程从 0 积到$t$，

$$
c_m(t)-c_m(0)=-\frac i\hbar\int_0^t\sum_nW_{mn}(t')\,e^{i\omega_{mn}t'}\,c_n(t')\,\dd t' .
$$

每个$|c_n|$都不超过 1，所以左边的大小不超过$\frac{Kt}\hbar$。这是说，每个系数都还离开始的值不远。

取${m=f}$，把右边的$c_n(t')$换成$c_n(0)$。求和里就只剩${n=i}$一项，正是要证的积分。换掉以后差多少？每个系数至多错$\frac{Kt'}\hbar$，所以

$$
|r|\le\frac1\hbar\int_0^tK\cdot\frac{Kt'}\hbar\,\dd t'=\frac12\Bigl(\frac{Kt}\hbar\Bigr)^2 .
$$

积分里有一个$\hat W$，$r$里至少有两个。取模的平方，头一项含两个，其余的至少含三个。

其余的有多大？$|W_{fi}|$不超过$K$，所以积分的那一份，大小不超过$\frac{Kt}\hbar$。取模的平方时，它和$r$相乘的部分，加上$|r|^2$，不超过

$$
2\cdot\frac{Kt}\hbar\cdot\frac12\Bigl(\frac{Kt}\hbar\Bigr)^2+\frac14\Bigl(\frac{Kt}\hbar\Bigr)^4 .
$$
:::

读法：把时间切成许多小段。每一段，外力给$c_f$添上一支小箭头，长短看$|W_{fi}|$，方向由外力和$e^{i\omega_{fi}t'}$一起定。箭头方向一致，才接得长。

约等号说的是两边之差很小，错的比例不一定小。积分本身很小时，这个差可以比积分给出的还大。

换一种说法，把 0 到$t$以外的外力当作 0。这个积分就是$W_{fi}$的[傅里叶变换](lesson:math.pde.fourier-transform#def-fourier-transform)（Fourier transform），在$-\omega_{fi}$处取值。所以:term[跃迁]{id="physics.quantum-mechanics.transition"}（transition）的概率，看外力里角频率是$|\omega_{fi}|$的那一份有多强。力一样大，合拍和不合拍，概率可以差很多倍。

$i$、$f$对调，$W_{fi}$变成它的共轭，指数也变成共轭，积分的模不变。所以在一阶，外力把系统往上推，和往下推一样容易。

边界情况有三条：

- 外力不必振荡。一个恒定的力，从 0 时刻突然加上，也算在里面。
- $W_{fi}$一直是 0，或者积分正好抵消时，一阶的概率是 0。准确的概率不一定是 0，系统可能先到别的状态、再到$\ket f$，那要算到更高的阶。
- 状态空间是无穷维时，常数$K$不一定有，公式照物理的办法用。例 2 就是这样。

### 一阶的公式能信到哪里

外力弱，还要照得不太久。拿准确的拉比公式来比，才看得出「不太久」是多久。取${W_{21}=\frac{\hbar\Omega}2e^{-i\omega t}}$，积分是

$$
P_{1\to2}\approx\frac{\Omega^2}4\Bigl|\int_0^te^{-i\delta t'}\,\dd t'\Bigr|^2=\frac{\Omega^2}{\delta^2}\sin^2\frac{\delta t}2 ,
$$

${\delta=0}$时是$\frac{\Omega^2t^2}4$。它和准确解的样子一样，只是$\Omega_\delta$都换成了$|\delta|$。真实的微波是余弦，照:term[旋转波近似]{id="physics.quantum-mechanics.rotating-wave-approximation"}，结果也是它。

先看共振，${\delta=0}$。

| $\Omega t$ | 0.2 | 0.5 | 1 | 2 | $2\pi$ |
| --- | --- | --- | --- | --- | --- |
| 准确 | 0.00997 | 0.0612 | 0.230 | 0.708 | 0 |
| 一阶 | 0.01 | 0.0625 | 0.25 | 1 | 9.87 |

只有${\Omega t\ll1}$时能用。一阶不知道原子会往回走，算出来的数一路涨上去，超过了 1。

再看偏得远，${|\delta|\gg\Omega}$。取${\delta=10\,\Omega}$，概率以$10^{-3}$为单位：

| $\Omega t$ | 0.3 | 1 | 3 | 20 |
| --- | --- | --- | --- | --- |
| $\Omega^2t/\lvert\delta\rvert$ | 0.03 | 0.1 | 0.3 | 2 |
| 准确 | 9.86 | 8.96 | 3.47 | 0.01 |
| 一阶 | 9.95 | 9.20 | 4.23 | 2.56 |

两样东西要分开说。

一是顶有多高。准确的概率，不论照多久，都不超过$\frac{\Omega^2}{\Omega_\delta^2}$，自然也不超过一阶给出的$\frac{\Omega^2}{\delta^2}$。${|\delta|\gg\Omega}$时两者几乎相等。所以拿一阶的公式估计概率的上限，照多久都行。

二是某一刻的值。真正来回变的角频率是${\Omega_\delta\approx|\delta|+\frac{\Omega^2}{2|\delta|}}$，一阶用的是$|\delta|$。快慢只差一点点，照久了，节拍还是会错开。要某一刻的值也对，还得${\frac{\Omega^2t}{|\delta|}\ll1}$，证明见第 5 题。

表里最后一列，准确解已经回到底，一阶的还没有，两个数差了两百多倍。所以，算出的概率远小于 1，只是必要的，还不够。

顶的高度还回答了前面留下的问题。别的:term[能级]{id="physics.quantum-mechanics.energy-level"}和微波差得远，失谐远大于各自的:term[拉比频率]{id="physics.quantum-mechanics.rabi-frequency"}，跑到那里去的概率，大约不超过$\frac{\Omega^2}{\delta^2}$。所以铷原子可以只算两级。

### 照得越久，频率分得越清

现在取定照射的时间$t$，改变微波的频率。外力弱时，把一阶的结果写成

$$
P_{1\to2}\approx\frac{\Omega^2t^2}4\Bigl(\frac{\sin(\delta t/2)}{\delta t/2}\Bigr)^2 .
$$

它在${\delta=0}$处是一个峰，到${|\delta|t=2\pi}$降到 0，再往外只有矮得多的小峰。$\delta$是角频率，换成每秒多少次，就是频率偏了$\frac1t$时推不动。

所以只照$t$秒，频率偏了不到约$\frac1t$的，也推得动。两条谱线要是隔得比$\frac1t$还近，两个峰就叠在一起，很难分出是两条。要分清相差$1\,\mathrm{Hz}$的两条线，约要照一秒以上。这句话容易读过头，见第 7 题。

为什么会这样：只开$t$秒的微波，已经不是单一频率的波。照[傅里叶变换](lesson:math.pde.fourier-transform#def-fourier-transform)拆开，它的频率铺开约$\frac1t$那么宽。这和:term[波包]{id="physics.quantum-mechanics.wave-packet"}（wave packet）一样，波列越短，频率散得越开。频率偏了的微波里，本来就有正好合拍的一份。

能量没有凭空多出来。上去的原子，得到的总是$\hbar\omega_{21}$，不管微波标称的频率是多少。这份能量来自外力。照射时外力在振荡，又有一开一关，原子的$\hat H$随时间变，单看原子，能量本来就不守恒。

它和[能量-时间不确定关系](lesson:physics.quantum-mechanics.time-evolution#thm-energy-time)是同一类事，都是时间短、频率或能量就散得开。可是说的东西不同，别把数代错地方：

- 那里的$\sigma_H$，是系统自己的能量读数散开多少。$\tau_Q$是某个平均值要变多久，才看得出来。
- 这里的$t$，是外力照了多久。散开的是外力的频率。
- :term[激发态]{id="physics.quantum-mechanics.excited-state"}（excited state）的寿命又是另一样东西，不是$t$，也不是$\tau_Q$，见[费米黄金规则](lesson:physics.quantum-mechanics.fermi-golden-rule)。

### 推得很慢，推得很快

不振荡的外力，只是推一下，也会引起:term[跃迁]{id="physics.quantum-mechanics.transition"}。推得多快，要和$\frac1{|\omega_{fi}|}$比。这里看两头。

外力弱，每一刻都比原来那一级和别的各级的间隔小得多。它慢慢加上，又慢慢撤掉，在$\frac1{|\omega_{fi}|}$这么长的时间里几乎没有变。这时积分里的$e^{i\omega_{fi}t'}$转了许多圈，外力却几乎一样，前后抵消。:term[跃迁概率]{id="physics.quantum-mechanics.transition-probability"}就小得多，例 2 会算出小多少。

推的时间长，$\frac{Kt}\hbar$不一定小，前面证的条件不够用。结论仍旧成立：这样的外力变得够慢，系统最后就几乎总在原来那一级。这是定理，这里不证。

另一头，外力不无限大，却在极短的时间$\tau$里，把$\hat H_0$换成了另一个$\hat H$。照一阶公式证明里的估计，这段时间里每个系数的改变不超过$\frac{K\tau}\hbar$。$\tau$趋于 0，它也趋于 0。状态来不及变。

变了的是能量的那组基。要把原来的状态，按新的$\hat H$的:term[本征态]{id="physics.quantum-mechanics.eigenstate"}重新展开，系数的模平方，才是测新能量时的概率。[δ 势阱](lesson:physics.quantum-mechanics.delta-potential)第 3 题的氚（tritium）就是这样：核一下子变成氦的核，外面的电子还是老样子。

边界情况：快和慢，是对某一对:term[能级]{id="physics.quantum-mechanics.energy-level"}说的。同样的一推，间隔大的两级觉得它慢，间隔小的两级觉得它快。

## 几何图像

![三幅图，每幅都由八支一样长的小箭头首尾相接。左边一幅标着 δ 等于 0，八支箭头都朝上，接成一条直线，旁边一支蓝色长箭头和它一样长，写着越接越长。中间一幅标着 δ 的大小乘 t 等于 π，箭头一支比一支往右多转一点，接成半圈，蓝色箭头从起点横着指到终点，长度约是左边那支的 0.64 倍，写着弯成半圈。右边一幅标着 δ 的大小乘 t 等于 2π，八支箭头接成一个八边形，回到起点，没有蓝色箭头，写着转回起点](phasor-sum.svg)

一阶公式里的积分，切成八段来加。每支小箭头是一小段时间里添给$c_2$的一份。三幅的外力一样强，照的时间也一样长，所以小箭头一样长。只有频率不同。

蓝色的是加起来的结果，它的长度平方是:term[跃迁概率]{id="physics.quantum-mechanics.transition-probability"}。开头朝哪边，只差一个公共的相位，这里取作朝上。

频率对上，箭头排成直线。频率偏了，每支都比前一支多转同样的角度，接成一段弧。偏到正好转满一圈，就白推了。

:::anim{component="function-plot"}
range: { x: [0, 14], y: [0, 1.2] }
functions:
  - expr: "sin(sqrt(1 + d^2)*x/2)^2/(1 + d^2)"
    label: |
      准确
  - expr: "(x/2*sum(j, 0, 47, cos(d*x/2*(j + 0.5)/48))/48)^2 + 0*sqrt(1.2 - (x/2*sum(j, 0, 47, cos(d*x/2*(j + 0.5)/48))/48)^2)"
    label: |
      一阶
sliders:
  - name: d
    min: 0
    max: 3
    step: 0.5
    default: 0
    label: |
      $\delta/\Omega$
:::

跃迁概率随时间怎样变，外力是转动的那一种。横轴（图上写作 x）是$\Omega t$，纵轴（图上写作 y）是$P_{1\to2}$。滑块是失谐，以$\Omega$为单位。

共振时，一阶的那条只在开头贴着准确的，一出图就不画了。把失谐拖大，两条都矮下来，高度越来越接近。往右看，节拍仍旧慢慢错开。

:::anim{component="function-plot"}
range: { x: [-10, 10], y: [0, 1.1] }
functions:
  - expr: "sin(sqrt(1 + x^2)*T/2)^2/(1 + x^2)"
    label: |
      准确的$P_{1\to2}$
sliders:
  - name: T
    min: 1
    max: 3
    step: 0.5
    default: 1
    label: |
      $\Omega t$
:::

照一样长的时间，概率随失谐怎样变。横轴（图上写作 x）是$\delta/\Omega$，纵轴（图上写作 y）是$P_{1\to2}$。滑块是照射的时间，以$\frac1\Omega$为单位。照得越久，中间的峰越高，也越窄。

## 例题

### 例 1　翻转一群铷原子

铷-87 原子有两个靠得很近的:term[能级]{id="physics.quantum-mechanics.energy-level"}（energy level），频率相差$6.835\,\mathrm{GHz}$。每一级其实有好几个状态，加上弱磁场，把它们错开。只用其中一对，当作:term[两能级系统]{id="physics.quantum-mechanics.two-level-system"}。微波在这一对之间的:term[矩阵元]{id="physics.quantum-mechanics.matrix-element"}是$\hbar\Omega\cos\omega t$，设${\frac\Omega{2\pi}=50\,\mathrm{kHz}}$。

（1）频率正好对上，原子都从低的一级出发。照多久全到高的一级？多久又全回来？

（2）频率偏了$50\,\mathrm{kHz}$，最多有几成到高的一级？照到全翻上去要的那么久，又有几成？

（3）:term[旋转波近似]{id="physics.quantum-mechanics.rotating-wave-approximation"}错多少？设磁场使最近的另一对状态，频率离开$3.5\,\mathrm{MHz}$，$\Omega$差不多大。跑到那里去的有多少？

**为什么想到这么做**：$\Omega$比$\omega_{21}$小得多，可以用旋转波近似，再套准确的拉比公式。跑到别的状态的很少，用一阶公式估计上限就够了。

**推导**：（1）全翻上去是一个$\pi$脉冲，${\Omega T=\pi}$，

$$
T=\frac\pi\Omega=\frac1{2\times50\,\mathrm{kHz}}=10\,\mu\mathrm s .
$$

再照同样久，${\Omega t=2\pi}$，全回到低的一级。所以是$20\,\mu\mathrm s$。

（2）${|\delta|=\Omega}$，顶是${\frac{\Omega^2}{\Omega^2+\delta^2}=\frac12}$，最多五成。照$10\,\mu\mathrm s$时，${\Omega_\delta t=\sqrt2\,\pi}$，

$$
P_{1\to2}=\frac12\sin^2\frac{\sqrt2\,\pi}2\approx0.32 .
$$

到顶是在约$7\,\mu\mathrm s$，这时已经往回走了。

（3）${\frac\Omega{\omega_{21}}=\frac{50\,\mathrm{kHz}}{6.835\,\mathrm{GHz}}\approx7\times10^{-6}}$，概率只错百万分之几。照得久了要管的那一项，${\frac{\Omega^2T}{\omega_{21}}=\pi\frac\Omega{\omega_{21}}\approx2\times10^{-5}}$，也可以不管。另一对状态，上限是

$$
\frac{\Omega^2}{\delta^2}=\Bigl(\frac{50}{3500}\Bigr)^2\approx2\times10^{-4} .
$$

一万个原子里最多约有两个。

这$10\,\mu\mathrm s$里，微波振动了近七万次。每一次给$c_2$添的都极少，只因为次次合拍，才把原子整个翻过去。频率偏了不到十万分之一，就只能上去一半。

（1）里照到一半就停，是$\frac\pi2$脉冲，每个原子都成了两级各半的:term[叠加]{id="physics.quantum-mechanics.superposition"}（superposition）。原子钟和不少量子计算的装置，都要用到这一步。真实的实验里，各处的微波强弱有差别。来回多趟以后，原子之间步调就乱了，这里没有算。

### 例 2　从旁边飞过的质子

质子治疗（proton therapy）用快质子去打肿瘤。质子快要停下时，动能只剩约$1\,\mathrm{MeV}$，一路从许多分子旁边飞过。它在离分子$b$的地方飞过，就推了分子一下，推的时间约是${t_0=\frac bv}$。

把分子里碳、氢两个原子的相对振动当作:term[量子谐振子]{id="physics.quantum-mechanics.quantum-harmonic-oscillator"}（quantum harmonic oscillator）。约化质量（reduced mass）是$m$，角频率是$\omega_0$，${\hbar\omega_0=0.37\,\mathrm{eV}}$。设推力是${F(t)=F_0e^{-t^2/t_0^2}}$。这个形状是为了好算取的，真实的推力形状不同。

（1）开始时振子在最低一级。算到一阶，质子飞过以后，它升到上一级的概率是多少？（2）质子大约要从多近处飞过，才激得起这个振动？要是换成把$10\,\mathrm{eV}$交给分子里的电子呢？

**为什么想到这么做**：推力弱，用一阶公式。公式问的是，推力里角频率是$\omega_0$的那一份有多强。推力是钟形的，它的傅里叶变换也是钟形的，现成。

**推导**：（1）外力是${\hat W=-F(t)\hat x}$。由[升降算符](lesson:physics.quantum-mechanics.oscillator-ladder#thm-ladder-coefficients)，${\hat x=\frac\ell{\sqrt2}(\hat a_++\hat a_-)}$，${\ell^2=\frac\hbar{m\omega_0}}$，所以

$$
W_{10}=-F(t)\,\mel1{\hat x}0=-\frac{\ell}{\sqrt2}\,F(t) .
$$

很早和很晚时，推力几乎是 0。所以积分从$-\infty$积到$+\infty$，这里照物理的办法用。由[高斯函数的变换](lesson:math.pde.fourier-inversion#thm-gaussian-transform)，

$$
\int_{-\infty}^{+\infty}e^{-t^2/t_0^2}\,e^{i\omega_0t}\,\dd t=\sqrt\pi\,t_0\,e^{-\omega_0^2t_0^2/4} .
$$

合起来，

$$
P_{0\to1}\approx\frac{F_0^2\ell^2}{2\hbar^2}\,\pi t_0^2\,e^{-\omega_0^2t_0^2/2}=\frac{\pi F_0^2t_0^2}{2m\hbar\omega_0}\,e^{-\omega_0^2t_0^2/2} .
$$

看一看前面的系数。推力的总冲量是${p=\int F\,\dd t=\sqrt\pi F_0t_0}$，所以系数正是$\frac{p^2}{2m}$除以$\hbar\omega_0$。把一个不动的:term[自由粒子]{id="physics.quantum-mechanics.free-particle"}（free particle）推这么一下，它得到的动能就是$\frac{p^2}{2m}$，系数说这份动能值几份$\hbar\omega_0$。指数则说，推得慢了，要打多少折扣。

（2）${\omega_0t_0}$比 1 大不少时，折扣很重。${\omega_0t_0=3}$时，指数已经只有约$0.011$。所以界线大约在${b\approx\frac v{\omega_0}}$。质子的$m_{\mathrm p}c^2$是$938\,\mathrm{MeV}$，

$$
\frac vc=\sqrt{\frac{2\times1}{938}}\approx0.046,\qquad v\approx1.4\times10^7\,\mathrm{m/s} .
$$

${\hbar\omega_0=0.37\,\mathrm{eV}}$时，${\omega_0\approx5.6\times10^{14}\,\mathrm{s^{-1}}}$，${\frac v{\omega_0}\approx25\,\mathrm{nm}}$。换成$10\,\mathrm{eV}$，只剩约$0.9\,\mathrm{nm}$。

同一个质子，从几纳米外飞过，对分子的振动是突然的一推。对要拿$10\,\mathrm{eV}$的电子，它慢得几乎没有感觉。

1913 年，玻尔算带电粒子怎样在物质里慢下来，把电子当作经典的振子，用的就是这个判据。飞过的时间比电子振动的周期长得多，电子就几乎拿不到能量。

还要查一查，一阶公式用得对不对。粗略地取${F_0=\frac{e^2}{4\pi\varepsilon_0b^2}}$，$m$取氢原子的质量，${b=1\,\mathrm{nm}}$。代进去，$P_{0\to1}$约是$4\times10^{-6}$，远小于 1。而且推只有一下，没有长时间攒起来的误差，所以可以用。

真实的推力两头拖得长一些。${b\gg\frac v{\omega_0}}$时，概率也按指数变小，只是没有钟形那样快。界线的位置，量级不变。

## 常见误区

- 「原子又落回低的一级，是因为它在高的一级待不久，自己放光掉下来了。」不对。把它推回来的，就是把它推上去的那一束微波。$\pi$脉冲一结束就关掉微波，原子就留在高的一级。

  这一节没有算自发放光，对铷的这两级，它慢得可以完全不管。
- 「频率差一点不要紧。外力弱，就上得慢些，照久了，总会全部上去。」外力是转动的那一种，或者可以用:term[旋转波近似]{id="physics.quantum-mechanics.rotating-wave-approximation"}时，失谐不是 0，概率就有一个小于 1 的顶。照得再久，也只是在 0 和这个顶之间来回。
