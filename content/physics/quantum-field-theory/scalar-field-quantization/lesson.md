---
id: physics.quantum-field-theory.scalar-field-quantization
title: |
  标量场的量子化
goal: |
  会把标量场拆成一个个振子，说明粒子就是振子升了一级，并由复场的守恒流认出反粒子。
prerequisites: [physics.quantum-field-theory.klein-paradox, physics.quantum-mechanics.second-quantization, physics.analytical-mechanics.field-lagrangian, physics.analytical-mechanics.noether-theorem, physics.analytical-mechanics.small-oscillations]
minutes: 130
summary: |
  场拆成许多振子，一个振子升一级就多一个粒子。
status: reviewed
---

## 这一节要回答的问题

一片小薄片，和头发丝差不多宽，自己一胀一缩，每秒约六十亿次。2010 年，圣塔芭芭拉的人把它冷到几乎一动不动，然后往里放了一份振动。不多，不少，就一份。

薄片里少说有上万亿个原子，个个都在跟着抖。那么这最小的一份，归谁？归某一个原子，别的为什么也动？人人都分到一点，那一点岂不比最小的一份还小？

## 讲解

### 两个振子，一份能量

原子太多，先看两个。从这里起用[自然单位](lesson:physics.quantum-field-theory.klein-paradox#def-natural-units)（natural units），${\hbar=c=1}$。和实验比的时候，再换回去。

两个一样的振子，质量都取作 1，中间连一根很软的弹簧。位移是$x_1$、$x_2$。动量是$p_1$、$p_2$。能量是

$$
H=\tfrac12(p_1^2+p_2^2)+\tfrac12\omega_0^2(x_1^2+x_2^2)+\tfrac12g(x_1-x_2)^2 ,\qquad 0<g\ll\omega_0^2 .
$$

最后一项把两个位移缠在一起。换成简正坐标（normal coordinates），它们就分开了：

$$
\Theta_\pm=\tfrac1{\sqrt2}(x_1\pm x_2),\qquad \Pi_\pm=\tfrac1{\sqrt2}(p_1\pm p_2) .
$$

加号是一起动，弹簧不伸缩，频率${\omega_+=\omega_0}$。减号是对着动，${\omega_-=\sqrt{\omega_0^2+2g}}$，快一点点。

换到量子力学，只要看对易关系。由${\comm{x_i}{p_j}=i\delta_{ij}}$，直接算得${\comm{\Theta_+}{\Pi_+}=\frac12(i+i)=i}$。一正一负的那种搭配，两项抵消，是 0。

所以新的两对，规矩和原来的一样。能量成了

$$
\hat H=\tfrac12\bigl(\hat\Pi_+^2+\omega_+^2\hat\Theta_+^2\bigr)+\tfrac12\bigl(\hat\Pi_-^2+\omega_-^2\hat\Theta_-^2\bigr) .
$$

这是两个互不相干的量子谐振子（quantum harmonic oscillator）。能级（energy level）[早已算过](lesson:physics.quantum-mechanics.oscillator-ladder#thm-oscillator-levels)，各是各的：

$$
E=\omega_+\bigl(n_++\tfrac12\bigr)+\omega_-\bigl(n_-+\tfrac12\bigr) .
$$

能量确实是一份一份的。可是一份属于「一起动」，或者属于「对着动」。它不属于左边的球，也不属于右边的球。

硬要把一份放在左边，会怎样？左边那个振子自己的湮灭算符（annihilation operator）记作$\hat a_1$。弹簧很软，两个频率几乎相同，所以

$$
\hat a_1\approx\tfrac1{\sqrt2}(\hat a_++\hat a_-) ,
$$

漏掉的只有$\frac g{\omega_0^2}$那么大的小项。把$\hat a_1^\dagger$作用在最低的状态上，得到两种动法各一半的叠加（superposition）。

两半的能量差一点，相位就慢慢错开。过了时间$t$，这一份仍在左边的机会是

$$
\cos^2\frac{(\omega_--\omega_+)t}2 .
$$

它从 1 降到 0，又回到 1。这一份整个搬到右边，再整个搬回来。

换一个样子看。一个粒子，只有左、右两个格子。照[跳动的能量](lesson:physics.quantum-mechanics.second-quantization#thm-hopping-energy)那样写，只是格子不围成圈：

$$
-J\bigl(\hat c_{\text左}^\dagger\hat c_{\text右}+\hat c_{\text右}^\dagger\hat c_{\text左}\bigr) .
$$

左右相加的状态，能量是$-J$，相减的是$+J$。从左边出发，还在左边的机会也是$\cos^2Jt$。这个$J$，就是前面的$\frac{\omega_--\omega_+}2$。

一份能量换了振子，和一个粒子换了格子，在这个近似里是同一个算式。

圣塔芭芭拉的薄片旁边，接着一个小小的超导电路，它也存得下一份能量。他们真的看到，一份能量在薄片和电路之间来回搬了好几趟。

### 每个简正模一架梯子

两个振子能拆开，许多个也能。经典的拆法[小振动那一节](lesson:physics.analytical-mechanics.small-oscillations#thm-normal-coordinates)证过，这里只要再看一眼动量。

::anchor{id="thm-mode-quanta"}
**定理（简正模的能级）**　设系统有$n$个自由度，拉格朗日量（Lagrangian）是${L=\frac12\dot\eta\T T\dot\eta-\frac12\eta\T V\eta}$，$T$、$V$是正定的常数对称矩阵，简正频率是${\omega_1,\dots,\omega_n}$。动量${p=T\dot\eta}$，量子化时取${\comm{\hat\eta_i}{\hat p_j}=i\delta_{ij}}$。那么它的能级是${\sum_k\omega_k\bigl(n_k+\frac12\bigr)}$，各个$n_k$互不相干，都可以取${0,1,2,\dots}$。补回$\hbar$，就是${\sum_k\hbar\omega_k\bigl(n_k+\frac12\bigr)}$。

:::proof
**证明**：取换元${\eta=A\Theta}$，使$L$变成${\frac12\sum_k(\dot\Theta_k^2-\omega_k^2\Theta_k^2)}$。这时${A\T TA}$是单位矩阵。令${\Pi=A\T p}$，那么${\Pi=A\T TA\dot\Theta=\dot\Theta}$，正是和$\Theta$配对的动量。

再看对易关系。${\Theta=A^{-1}\eta}$，所以

$$
\comm{\hat\Theta_k}{\hat\Pi_l}=\sum_{i,j}(A^{-1})_{ki}A_{jl}\comm{\hat\eta_i}{\hat p_j}=i\sum_j(A^{-1})_{kj}A_{jl}=i\delta_{kl} .
$$

能量是${\hat H=\frac12\sum_k(\hat\Pi_k^2+\omega_k^2\hat\Theta_k^2)}$，也就是$n$个互不相干的谐振子。能量相加，每个振子的能级照旧。
:::

读法：每个简正模是一架梯子，各爬各的。第$k$架的档距是$\omega_k$。

开头的问题就答完了。原子当作弹簧连着的球，薄片的一胀一缩是其中一个简正模。放进一份，是这架梯子升了一档。

所以「归哪个原子」问错了。原子没有各自的梯子。它们按固定的比例一起动，合起来才是一架。

为什么这么要紧：它没有问东西多大，是什么做的。在稳定的平衡位置附近轻轻振动，就有这些梯子。冷到什么地步才看得出来，例 1 去算。

边界情况有两个。真的力不是严格的弹簧，振得厉害了，档距就不再均匀。$V$只是半正定时，会有${\omega_k=0}$的模，例如整片东西平着飘走。它不是振子，没有梯子。

### 停一停：$x$是谁的位置

下一步要把球排成一串，再连成场。这里最容易走岔，先停一下。

取一串球，编号 1 到$N$。第$j$个球离开平衡位置的位移记作$\phi_j$，量子化以后是算符（operator）$\hat\phi_j$。球越排越密，编号就换成了连续的$x$，算符写成$\hat\phi(x)$。

$\hat\phi(x)$和波函数（wave function）$\psi(x)$长得很像，意思却完全不同。

| | 波函数$\psi(x)$ | 场$\hat\phi(x)$ |
| --- | --- | --- |
| $x$是什么 | 粒子的位置，要去量才知道 | 第几个球，开头就编好的号 |
| 这一处放着什么 | 一个复数 | 一个可以去量的量 |
| 去量，得到什么 | 粒子在不在这附近 | 这个球离开了多远 |
| 说没说出系统的状态 | 说全了 | 没有说，状态要另写 |

拿熟悉的东西比。一个粒子有三个坐标$\hat x_1$、$\hat x_2$、$\hat x_3$，1、2、3 是编号，没有人问「编号 2 出现的机会是多少」。$\hat\phi(x)$里的$x$，地位和这个下标一样。

那么状态写成什么？$N$个球的波函数有$N$个变量：

$$
\Psi(\phi_1,\phi_2,\dots,\phi_N) .
$$

$|\Psi|^2$是概率密度，说的是第 1 个球正好偏$\phi_1$、第 2 个球正好偏$\phi_2$……的机会。

现在考自己一句：第 7 个球的波函数，长什么样？试试从$\Psi$里单独挑出$\phi_7$的那一份，想过再往下读。

一般挑不出来，没有这样东西。球和邻居连着，$\Psi$拆不成每个球各一个函数的乘积。这就是纠缠（entanglement）。能拆开的是简正坐标，最低的状态是

$$
\Psi_0\propto\exp\Bigl(-\frac12\sum_k\omega_k\Theta_k^2\Bigr) ,
$$

每个$\Theta_k$各占一个因子，$\phi_7$没有自己的因子。第 7 个球只有位移的概率分布：去量它，读数时大时小，平均是 0，画出来也是一个钟形。

把每个球的分布都给你，还是拼不回$\Psi$。球和球之间怎样牵连，不在里面。

连成场以后，$\Psi$的变量成了一整条曲线。每一条曲线$\phi(x)$，配一个振幅。这样的东西写不下，所以下面只用算符。

还有一件事值得记住。到现在为止，一个粒子也没有出场。放在那里的只有球，和球的位移。

### 从一串球到场

取[粘在海绵上的弦](lesson:physics.analytical-mechanics.field-lagrangian)，那一节例 1 写过它。先退回一串球：$N$个，${N\ge3}$，间距$a$，首尾相接围成一圈。围成圈，波才能一直往一个方向走。（$a$是间距，戴帽子的$\hat a$才是湮灭算符。）

弦的张力是$T$，线密度是$\mu$，每单位长度的海绵给出回复力$-\kappa y$。（从这里起$T$是张力，不再是那个矩阵。）第$j$个球偏了$y_j$，拉格朗日量是

$$
L=\sum_ja\Bigl[\tfrac12\mu\dot y_j^2-\tfrac12T\Bigl(\frac{y_{j+1}-y_j}a\Bigr)^2-\tfrac12\kappa y_j^2\Bigr] .
$$

把位移乘上$\sqrt T$，记作$\phi_j$。三项的系数各除以$T$，第二个成了 1。弦上的波速是$\sqrt{\frac T\mu}$，把它取作 1，第一个${\frac\mu T}$也成了 1。只剩一个参数：

$$
L=\sum_ja\Bigl[\tfrac12\dot\phi_j^2-\tfrac12\Bigl(\frac{\phi_{j+1}-\phi_j}a\Bigr)^2-\tfrac12m^2\phi_j^2\Bigr] ,\qquad m^2=\frac\kappa T .
$$

现在$m$只说海绵有多硬。它为什么叫$m$，很快就看得出。

第$j$个球的动量是${a\dot\phi_j}$。除以$a$，记作$\pi_j$，就是[动量密度](lesson:physics.analytical-mechanics.field-lagrangian#def-hamiltonian-density)（momentum density）。对易关系${\comm{\hat\phi_i}{a\hat\pi_j}=i\delta_{ij}}$，两边除以$a$：

$$
\comm{\hat\phi_i}{\hat\pi_j}=i\,\frac{\delta_{ij}}a .
$$

让$a$趋于 0，看右边变成什么。拿它乘上任意一串数$f_j$，照$\sum_ja$求和，正好得到$f_i$。[δ 函数](lesson:math.calculus.dirac-delta)（delta function）做的就是这件事，所以

$$
\frac{\delta_{ij}}a\ \to\ \delta(x-y) .
$$

这就是全部的过渡。${\comm{\hat x}{\hat p}=i}$没有改，只是坐标多得连成了片。

空间是三维的，就在每个小格子里放一个振子，和前后、左右、上下六个邻居连着。$\phi$仍是一个数，不带方向，也不是空间里真的有东西在往哪边挪。下面都写三维的。

::anchor{id="def-scalar-field"}
每一点、每一时刻只有一个数$\phi(\vb x,t)$，换惯性系时，同一个事件上的这个数不变，这样的场叫作:term[标量场]{id="physics.quantum-field-theory.scalar-field"}（scalar field）。取实数的叫实标量场。自由的实标量场，拉格朗日密度（Lagrangian density）是${\mathcal L=\frac12\dot\phi^2-\frac12|\nabla\phi|^2-\frac12m^2\phi^2}$，${m\ge0}$是常数。

读法：三项依次是抖得多快，和邻居错开多少，离开平衡位置多远。

为什么这样写：前两项合起来像时空间隔，时间的平方减空间的平方，换惯性系不变。第三项只含$\phi$，也不变。所以由它得出的规律合相对论。

边界情况：电磁场一处不止一个数，不是标量场。电荷密度一处只有一个数，也不是。换一个惯性系，长度缩短，密度就跟着变。

[场的欧拉-拉格朗日方程](lesson:physics.analytical-mechanics.field-lagrangian#thm-field-euler-lagrange)把对$x$的一项换成三项，就给出

$$
\ddot\phi-\nabla^2\phi+m^2\phi=0 .
$$

正是没有静电势能时的:term[克莱因-戈尔登方程]{id="physics.quantum-field-theory.klein-gordon-equation"}（Klein–Gordon equation）。[克莱因佯谬](lesson:physics.quantum-field-theory.klein-paradox)那一节把它的解当作一个粒子的波函数，碰了壁。这里它说的是一片振子怎样抖。

::anchor{id="def-quantum-field"}
把场在每一点的值当作算符，叫作:term[量子场]{id="physics.quantum-field-theory.quantum-field"}（quantum field）。实标量场的$\hat\phi(\vb x)$和动量密度$\hat\pi(\vb x)$都是厄米算符，同一时刻满足${\comm{\hat\phi(\vb x)}{\hat\pi(\vb y)}=i\delta^3(\vb x-\vb y)}$，两个$\hat\phi$之间、两个$\hat\pi$之间对易。

读法：空间的每一点，放着一个可以去量的量。不同点上的，此刻互不妨碍。

为什么这样定：它就是一格一个振子，格子缩小的极限。

边界情况：真的仪器总有大小，量到的是$\hat\phi(\vb x)$在一小块地方上的平均。这块地方缩成一点时会出什么事，第 4 题去算。

### 场就是一堆振子

现在拆。能量由[哈密顿密度](lesson:physics.analytical-mechanics.field-lagrangian#def-hamiltonian-density)（Hamiltonian density）积分得到：

$$
\hat H=\int\Bigl(\tfrac12\hat\pi^2+\tfrac12|\nabla\hat\phi|^2+\tfrac12m^2\hat\phi^2\Bigr)\dd^3x .
$$

取边长$L$的箱子，体积${V=L^3}$，对边首尾相接。（从这里起$L$是长度，$V$是体积，和前面的不同。）波矢$\vb k$的三个分量都是$\frac{2\pi}L$的整数倍。

波长相同的驻波有两种，$\cos$和$\sin$，频率一样。把它们合成往两头走的行波，更好用。于是照${e^{i\vb k\cdot\vb x}}$展开，记${\omega_k=\sqrt{|\vb k|^2+m^2}}$：

$$
\begin{aligned}
\hat\phi(\vb x)&=\sum_{\vb k}\frac1{\sqrt{2\omega_kV}}\bigl(\hat a_{\vb k}e^{i\vb k\cdot\vb x}+\hat a_{\vb k}^\dagger e^{-i\vb k\cdot\vb x}\bigr) ,\\
\hat\pi(\vb x)&=-i\sum_{\vb k}\sqrt{\frac{\omega_k}{2V}}\bigl(\hat a_{\vb k}e^{i\vb k\cdot\vb x}-\hat a_{\vb k}^\dagger e^{-i\vb k\cdot\vb x}\bigr) .
\end{aligned}
$$

这两行就是$\hat a_{\vb k}$的规定。两个式子，两种未知，解得出来。

::anchor{id="thm-field-oscillators"}
**定理（场就是一堆振子）**　自由的实:term[标量场]{id="physics.quantum-field-theory.scalar-field"}放在体积$V$、对边相接的箱子里，${m>0}$。把$\hat\phi$、$\hat\pi$照平面波展开，规定${\hat a_{\vb k}=\frac1{\sqrt{2\omega_kV}}\int(\omega_k\hat\phi+i\hat\pi)e^{-i\vb k\cdot\vb x}\,\dd^3x}$，${\omega_k=\sqrt{|\vb k|^2+m^2}}$。那么${\comm{\hat a_{\vb k}}{\hat a_{\vb k'}^\dagger}=\delta_{\vb k\vb k'}}$，${\comm{\hat a_{\vb k}}{\hat a_{\vb k'}}=0}$，${\hat H=\sum_{\vb k}\omega_k\bigl(\hat a_{\vb k}^\dagger\hat a_{\vb k}+\frac12\bigr)}$。补回$\hbar$、$c$，是${\hat H=\sum_{\vb k}\hbar\omega_k\bigl(\hat a_{\vb k}^\dagger\hat a_{\vb k}+\frac12\bigr)}$，${(\hbar\omega_k)^2=(\hbar c|\vb k|)^2+m^2c^4}$。

:::proof
**证明**：先取出每个平面波的系数，

$$
\hat\Phi_{\vb k}=\frac1{\sqrt V}\int\hat\phi\,e^{-i\vb k\cdot\vb x}\,\dd^3x,\qquad \hat P_{\vb k}=\frac1{\sqrt V}\int\hat\pi\,e^{-i\vb k\cdot\vb x}\,\dd^3x .
$$

$\hat\phi$是厄米的，所以${\hat\Phi_{\vb k}^\dagger=\hat\Phi_{-\vb k}}$，$\hat P$也一样。由场的对易关系，不同的平面波正交，得${\comm{\hat\Phi_{\vb k}}{\hat P_{\vb k'}^\dagger}=i\delta_{\vb k\vb k'}}$。照规定，${\hat a_{\vb k}=\sqrt{\frac{\omega_k}2}\bigl(\hat\Phi_{\vb k}+\frac i{\omega_k}\hat P_{\vb k}\bigr)}$。反过来解，

$$
\hat\Phi_{\vb k}=\frac{\hat a_{\vb k}+\hat a_{-\vb k}^\dagger}{\sqrt{2\omega_k}},\qquad \hat P_{\vb k}=-i\sqrt{\frac{\omega_k}2}\bigl(\hat a_{\vb k}-\hat a_{-\vb k}^\dagger\bigr) ,
$$

正是上面的展开。再算对易关系，$\vb k$相同时，

$$
\comm{\hat a_{\vb k}}{\hat a_{\vb k}^\dagger}=\frac{\omega_k}2\Bigl(-\frac i{\omega_k}\comm{\hat\Phi_{\vb k}}{\hat P_{\vb k}^\dagger}+\frac i{\omega_k}\comm{\hat P_{\vb k}}{\hat\Phi_{\vb k}^\dagger}\Bigr)=\frac12(1+1)=1 .
$$

$\vb k$不同时是 0。两个$\hat a$之间，只有$\vb k$和$-\vb k$要当心，那里两项一正一负，也得 0。

最后是能量。对空间积分，不同的平面波正交，梯度给出$|\vb k|^2$：

$$
\hat H=\tfrac12\sum_{\vb k}\bigl(\hat P_{\vb k}^\dagger\hat P_{\vb k}+\omega_k^2\hat\Phi_{\vb k}^\dagger\hat\Phi_{\vb k}\bigr)=\sum_{\vb k}\frac{\omega_k}2\bigl(\hat a_{\vb k}^\dagger\hat a_{\vb k}+\hat a_{-\vb k}\hat a_{-\vb k}^\dagger\bigr) .
$$

代入时，$\hat a\hat a$、$\hat a^\dagger\hat a^\dagger$的项各有两份，一份来自动能，一份来自势能，正好抵消。后一项把$-\vb k$改叫$\vb k$，再换一次次序，多出 1，就是要证的。
:::

读法：每个波矢一架梯子，档距是$\omega_k$。海绵越硬，档距越大。

边界情况：${m=0}$时，${\vb k=0}$的那一个没有回复力，不是振子，要单独拿出来。别的照旧。

在海森伯绘景（Heisenberg picture）里，$\hat a_{\vb k}$随时间只多一个因子$e^{-i\omega_kt}$。所以

$$
\hat\phi(\vb x,t)=\sum_{\vb k}\frac1{\sqrt{2\omega_kV}}\bigl(\hat a_{\vb k}e^{-i\omega_kt+i\vb k\cdot\vb x}+\hat a_{\vb k}^\dagger e^{i\omega_kt-i\vb k\cdot\vb x}\bigr) .
$$

方程的两个根都在里面。$e^{-i\omega_kt}$带着湮灭算符，$e^{+i\omega_kt}$带着产生算符。能量只有$\omega_k$这一种，都是正的。

### 升一档，就是多一个粒子

一档有能量$\omega_k$。它有没有动量，够不够格叫粒子？质量是$m$的粒子要合${E^2-|\vb p|^2=m^2}$，光有能量不算数。先猜：一档该带多少动量？

动量是平移对称给出来的守恒量，用诺特定理（Noether's theorem）[去找](lesson:physics.analytical-mechanics.noether-theorem#def-noether)。

把场的整个图样沿单位矢量$\vb n$挪动$s$，拉格朗日量不变。这就是把$\phi(\vb x)$换成${\phi(\vb x-s\vb n)}$。每一点的$\phi$是一个坐标，挪动的快慢是${-\vb n\cdot\nabla\phi}$。

照定理，把动量乘上快慢，逐点加起来。对各个方向合起来写：

$$
\hat{\vb P}=-\int\hat\pi\,\nabla\hat\phi\,\dd^3x .
$$

::anchor{id="thm-field-momentum"}
**定理（场的动量）**　自由的实:term[标量场]{id="physics.quantum-field-theory.scalar-field"}放在对边相接的箱子里，${m>0}$，$\hat a_{\vb k}$照平面波展开规定。那么平移对称给出的动量是${\hat{\vb P}=\sum_{\vb k}\vb k\,\hat a_{\vb k}^\dagger\hat a_{\vb k}}$。补回$\hbar$，每一档的动量是$\hbar\vb k$。

:::proof
**证明**：用上一条证明里的$\hat\Phi_{\vb k}$、$\hat P_{\vb k}$，${\hat{\vb P}=-\sum_{\vb k}i\vb k\,\hat P_{\vb k}^\dagger\hat\Phi_{\vb k}}$。换成$\hat a$以后，会有$\hat a_{-\vb k}\hat a_{\vb k}$、$\hat a_{\vb k}^\dagger\hat a_{-\vb k}^\dagger$这样的项。它们在$\vb k$换成$-\vb k$时不变，乘上$\vb k$求和得 0。剩下的是

$$
\hat{\vb P}=\sum_{\vb k}\frac{\vb k}2\bigl(\hat a_{\vb k}^\dagger\hat a_{\vb k}-\hat a_{-\vb k}\hat a_{-\vb k}^\dagger\bigr)=\sum_{\vb k}\frac{\vb k}2\bigl(\hat a_{\vb k}^\dagger\hat a_{\vb k}+\hat a_{\vb k}\hat a_{\vb k}^\dagger\bigr) .
$$

换一次次序多出的${\frac12\sum\vb k}$，两两抵消，就是结论。
:::

把两条定理放在一起看。第$\vb k$架梯子每升一档，能量多$\omega_k$，动量多$\vb k$。${\omega_k^2-|\vb k|^2=m^2}$，对上了。升一档，就是多出了一个质量是$m$的粒子。

::anchor{id="def-field-quantum"}
自由的:term[量子场]{id="physics.quantum-field-theory.quantum-field"}里，一个模式的振子每升一级添上的那一份，叫作:term[场的量子]{id="physics.quantum-field-theory.field-quantum"}（quantum of the field）。标量场的一份带能量${\omega_k=\sqrt{|\vb k|^2+m^2}}$、动量$\vb k$，就是一个质量为$m$、没有自旋的粒子。

读法：粒子不是放在场里的东西，它是场的振动多了一份。

为什么敢叫它粒子：它一个一个地来，能量和动量都对，两个加起来就是两份。仪器认粒子，认的就是这些。没有自旋这一点，这里只说不证。

边界情况：一份只在一个波矢上时，它铺满整个箱子，没有位置。要一个待在某处的粒子，就把许多个$\vb k$叠加起来，总数仍是一份。

[产生与湮灭算符](lesson:physics.quantum-mechanics.second-quantization#thm-boson-ladder)那一节留下一个巧合。振子升到第$n$级，和一个状态里放了$n$个玻色子（boson），算起来分毫不差。现在两边说的是同一件事：

- 能量：第$n$级比最低一级高$n\omega_k$，就是$n$个粒子的能量。
- 动量：$n\vb k$，也是$n$个粒子的。
- 算符：$\hat a_{\vb k}$、$\hat a_{\vb k}^\dagger$满足的关系，和[取走、添上玻色子](lesson:physics.quantum-mechanics.second-quantization#thm-boson-commutators)的一样。

那里从粒子出发，数每个状态有几个，数出了振子。这里从振子出发，一档一档往上爬，爬出了粒子。振子升到第$n$级，就是有$n$个粒子。

海绵的硬度也有了着落。${\vb k=0}$时所有的球一齐动，邻居之间不拉扯，往回拉的只有海绵。这时一档的能量是$m$，正是:term[静能]{id="physics.special-relativity.rest-energy"}（rest energy）。

海绵越硬，粒子越重。没有海绵，粒子就没有质量。

弦上也有同样的式子，不过$c$要换成弦上的波速，$\hbar\vb k$是图样的动量，不是球自己在往前走。真的场下面有没有「球」，没有人见过。球只是帮我们走到场的脚手架。

### 为什么一模一样

世界上的$\pi^0$介子，为什么个个一样重，分不出谁是谁？[全同粒子那一节](lesson:physics.quantum-mechanics.identical-particles#def-symmetrization-postulate)把「对调不变」当作一条假设。现在不用假设了。

::anchor{id="thm-quanta-bosons"}
**定理（量子自动对称）**　自由的实:term[标量场]{id="physics.quantum-field-theory.scalar-field"}里有两份量子，状态是${\sum_{\vb k,\vb k'}f(\vb k,\vb k')\,\hat a_{\vb k}^\dagger\hat a_{\vb k'}^\dagger\ket0}$，系数$f$只有有限个不是 0。那么把$f(\vb k,\vb k')$换成${\frac12[f(\vb k,\vb k')+f(\vb k',\vb k)]}$，状态一点也不变。更多份时也一样。

:::proof
**证明**：由${\comm{\hat a_{\vb k}}{\hat a_{\vb k'}}=0}$，取共轭转置，得${\hat a_{\vb k}^\dagger\hat a_{\vb k'}^\dagger=\hat a_{\vb k'}^\dagger\hat a_{\vb k}^\dagger}$。所以$f(\vb k,\vb k')$和$f(\vb k',\vb k)$乘在同一个状态上，起作用的只有它们的和。
:::

读法：反对称的那一半，写进去也自己消掉。剩下的都是对称的，也就是玻色子。

白话说，「两架梯子各升了一档」是一件事。先升哪架，结果一样，根本没有「1 号」「2 号」可以对调。

质量相同也不用解释。它们是同一个场的振动，用的是同一个$m$。

电子也个个一样，可是它是费米子（fermion），对调要变号，这样的梯子造不出来。怎样改，见[狄拉克场](lesson:physics.quantum-field-theory.dirac-field)。

### 慢下来，波函数又回来了

那么$\psi(x)$去了哪里？它还在，要到慢的粒子里去找。

设用到的$|\vb k|$都比$m$小得多。${\omega_k\approx m+\frac{|\vb k|^2}{2m}}$，大头是静能，每一份都带着同一个$e^{-imt}$。把它提出来，把湮灭算符的那一半记作

$$
\hat\psi(\vb x,t)=\sum_{\vb k}\frac1{\sqrt V}\,\hat a_{\vb k}\,e^{i\vb k\cdot\vb x-i|\vb k|^2t/2m} ,
$$

根号里的$\omega_k$近似取$m$，就有

$$
\hat\phi\approx\frac1{\sqrt{2m}}\bigl(\hat\psi\,e^{-imt}+\hat\psi^\dagger e^{imt}\bigr) .
$$

$\hat\psi$正是二次量子化（second quantization）里的[场算符](lesson:physics.quantum-mechanics.second-quantization#def-field-operator)（field operator），也满足自由粒子的薛定谔方程（Schrödinger equation）。两条路在这里会合。

只有一份时，状态记作$\ket1$，那么${\psi(\vb x,t)=\mel0{\hat\psi(\vb x,t)}1}$就是量子力学里那个粒子的波函数。它说的是，这一份在各个$\vb k$上怎样分配。

这样做丢掉了多大一点？动能和系数的相对误差，都不超过$\frac{|\vb k|^2}{m^2}$，也就是速度和光速之比的平方。时间很长时，相位里的小差别会攒起来，要另外算。粒子一快，或者一变多变少，就得回到$\hat\phi$。

### 每个对称，一份流

再来还一笔旧账。[克莱因佯谬那一节](lesson:physics.quantum-field-theory.klein-paradox#thm-charge-flow)有一个$\rho$，总量守恒，却能正能负。那里只好把它读成电荷。它从哪里来？

诺特定理说，一个对称给一个守恒的总量。场分布在空间里，还能问得更细：守恒的东西从哪里流到哪里？把那一节的证明在每一点上重走一遍就行。

::anchor{id="thm-field-noether"}
**定理（场的诺特定理）**　设$\mathcal L$含几个场$\phi_i$和它们的一阶偏导数，都有连续的二阶偏导数，各场满足欧拉-拉格朗日方程。把$\phi_i$换成${\phi_i+sK_i}$，$K_i$是各场的可导函数，不显含位置和时间。如果总有${\pdv{\mathcal L}s\big|_{s=0}=0}$，那么${\rho=\sum_i\pi_iK_i}$和${\vb j=\sum_i\pdv{\mathcal L}{(\nabla\phi_i)}K_i}$满足${\pdv\rho t+\nabla\cdot\vb j=0}$，其中${\pi_i=\pdv{\mathcal L}{\dot\phi_i}}$。

:::proof
**证明**：$\mathcal L$不变，写出来是

$$
\sum_i\Bigl(\pdv{\mathcal L}{\phi_i}K_i+\pi_i\dot K_i+\pdv{\mathcal L}{(\nabla\phi_i)}\cdot\nabla K_i\Bigr)=0 .
$$

欧拉-拉格朗日方程说${\pdv{\mathcal L}{\phi_i}=\dot\pi_i+\nabla\cdot\pdv{\mathcal L}{(\nabla\phi_i)}}$。代进第一项，再照乘积的求导法则两两合并，左边就是${\pdv\rho t+\nabla\cdot\vb j}$。
:::

读法：和[原来的证明](lesson:physics.analytical-mechanics.noether-theorem#def-noether)只差一处。那里只有$\dot p_j$一项，这里多了一个散度，它管流动。

::anchor{id="def-conserved-current"}
处处满足${\pdv\rho t+\nabla\cdot\vb j=0}$的一对$(\rho,\vb j)$，叫作:term[守恒流]{id="physics.quantum-field-theory.conserved-current"}（conserved current）。$\rho$的总量${Q=\int\rho\,\dd^3x}$叫作它的荷（charge）。流不从远处或边界漏走时，$Q$不随时间变。

读法：一处变多，必定是从旁边流过来的。

为什么要这么细的说法：总量不变，还容得下「这里没了，远处同时冒出来」。换一个惯性系，「同时」就不成立，总量会断开一截。逐点守恒的才经得起换惯性系。

边界情况：加上一对自己就守恒的东西，例如静止的$\rho_0(\vb x)$，式子仍旧成立。守恒流不唯一，要紧的是它由哪个对称来。

### 两个场转着圈

一个取实数的场，没有相位可转。拿两个来，$\phi_1$、$\phi_2$，$m$相同，合写成一个复数。

::anchor{id="def-complex-scalar"}
${\phi=\frac1{\sqrt2}(\phi_1+i\phi_2)}$叫作复:term[标量场]{id="physics.quantum-field-theory.scalar-field"}（complex scalar field），$\phi_1$、$\phi_2$是$m$相同的两个实标量场。自由时，它的拉格朗日密度是${\mathcal L=\dot\phi^*\dot\phi-\nabla\phi^*\cdot\nabla\phi-m^2\phi^*\phi}$。

读法：每一点放着平面上的一个箭头，$\phi_1$、$\phi_2$是它的两个分量。

为什么要两个：把$\phi$换成$e^{-is}\phi$，每一点的箭头都转同一个角度，$\mathcal L$不变。这是新的对称。

边界情况：$m$不同，转一转$\mathcal L$就变了，对称没有了，例 2 就用到它。

转动的快慢是${K_1=\phi_2}$，${K_2=-\phi_1}$。代进定理，

$$
\begin{aligned}
\rho&=\phi_2\pi_1-\phi_1\pi_2=i\bigl(\phi^*\dot\phi-\phi\dot\phi^*\bigr) ,\\
\vb j&=\phi_1\nabla\phi_2-\phi_2\nabla\phi_1=-i\bigl(\phi^*\nabla\phi-\phi\nabla\phi^*\bigr) .
\end{aligned}
$$

这正是[薛定谔方程](lesson:physics.quantum-mechanics.schrodinger-equation)第 7 题里的$Q$。台阶那里的$\psi$取成$\sqrt{2m}\,\phi$，两边的$\rho$也一样。

现在量子化。两个实场各有一套梯子，$\hat a_{1\vb k}$和$\hat a_{2\vb k}$。因为$\rho$里要紧的是转圈，换成两种转法：

$$
\hat a_{\vb k}=\tfrac1{\sqrt2}(\hat a_{1\vb k}+i\hat a_{2\vb k}),\qquad \hat b_{\vb k}=\tfrac1{\sqrt2}(\hat a_{1\vb k}-i\hat a_{2\vb k}) .
$$

::anchor{id="thm-charge-counting"}
**定理（荷就是两种粒子的个数之差）**　自由的复标量场放在对边相接的箱子里，${m>0}$。那么$\hat a_{\vb k}$、$\hat b_{\vb k}$各自满足玻色子的对易关系，$\hat a$类和$\hat b$类互相对易，${\hat H=\sum_{\vb k}\omega_k(\hat a_{\vb k}^\dagger\hat a_{\vb k}+\hat b_{\vb k}^\dagger\hat b_{\vb k}+1)}$，相位对称的荷是${\hat Q=\sum_{\vb k}(\hat a_{\vb k}^\dagger\hat a_{\vb k}-\hat b_{\vb k}^\dagger\hat b_{\vb k})=\hat N_a-\hat N_b}$。

:::proof
**证明**：下标$\vb k$省去。${\comm{\hat a}{\hat a^\dagger}=\frac12(1+1)=1}$，$\hat b$也一样。${\comm{\hat a}{\hat b^\dagger}=\frac12(1+i\cdot i)=0}$，${\comm{\hat a}{\hat b}=0}$。直接乘开，

$$
\begin{aligned}
\hat a^\dagger\hat a+\hat b^\dagger\hat b&=\hat a_1^\dagger\hat a_1+\hat a_2^\dagger\hat a_2 ,\\
\hat a^\dagger\hat a-\hat b^\dagger\hat b&=i\bigl(\hat a_1^\dagger\hat a_2-\hat a_2^\dagger\hat a_1\bigr) .
\end{aligned}
$$

第一行给出$\hat H$。再算${\hat Q=\int(\hat\phi_2\hat\pi_1-\hat\phi_1\hat\pi_2)\,\dd^3x}$。这里每一项的两个算符属于不同的场，本来就对易，没有次序的麻烦。把两个场的展开代进去，$\hat a_1\hat a_2$、$\hat a_1^\dagger\hat a_2^\dagger$那样的项抵消，剩下的正是第二行。
:::

读法：$\hat a$那一种，每份带荷$+1$。$\hat b$那一种，每份带荷$-1$。两种一样重，能量都是正的。

展开式也换了样子。把两个实场的展开代进${\phi=\frac1{\sqrt2}(\phi_1+i\phi_2)}$，两半的系数分别是

$$
\tfrac1{\sqrt2}(\hat a_{1\vb k}+i\hat a_{2\vb k})=\hat a_{\vb k},\qquad \tfrac1{\sqrt2}(\hat a_{1\vb k}^\dagger+i\hat a_{2\vb k}^\dagger)=\hat b_{\vb k}^\dagger .
$$

取共轭转置时$i$要变号，所以第二个不是$\hat a_{\vb k}^\dagger$。于是

$$
\hat\phi(\vb x,t)=\sum_{\vb k}\frac1{\sqrt{2\omega_kV}}\bigl(\hat a_{\vb k}e^{-i\omega_kt+i\vb k\cdot\vb x}+\hat b_{\vb k}^\dagger e^{i\omega_kt-i\vb k\cdot\vb x}\bigr) .
$$

旧账可以结了。负根的波$e^{+i\omega_kt}$，说的是$\hat b$那一种粒子。它的荷是$-1$，能量是$+\omega_k$。总量$Q$是负的，就是$\hat b$种的多，不是有什么负的概率。

一处一处地看，还要当心。取一个$\hat a$种的粒子，把波矢大小是 0 和$3m$的两种叠加起来，机会各半。这时有一条条窄带，那里的$\rho$反复去量，平均是负的。每条宽约$\frac{0.36}m$。

那里并没有$\hat b$种的粒子。在比$\frac1m$还小的一块里，「这里有几个」[本来就说不准](lesson:physics.quantum-field-theory.klein-paradox#def-reduced-compton-wavelength)。说得准的是总数，$Q$正好是 1。

它为什么是电荷？让粒子处在静电势能里，记作$U$（台阶那里写作$V$，这里$V$是体积）。$\dot\phi$要换成${D\phi=\dot\phi+iU\phi}$，[那里](lesson:physics.quantum-field-theory.klein-paradox#thm-charge-flow)的$D\psi$就是这样写的。

代进$\mathcal L$，多出两项：一次项$-U\rho$，和一个含$U^2$的。一次项里有$\dot\phi$，不是普通的势能，不能直接当成付出的能量。换成用动量密度${\pi=(D\phi)^*}$去写能量，$U^2$那一项正好消掉：

$$
\mathcal H=\pi^*\pi+|\nabla\phi|^2+m^2|\phi|^2+U\rho .
$$

这里的$\rho$也和那里一样，$\dot\phi$都换成了$D\phi$。多出来的就是$U\rho$，电荷放在电势里，付的正是这样一份。所以$\rho$乘上一个粒子的电荷，就是电荷密度。

::anchor{id="def-antiparticle"}
质量相同、守恒的荷样样相反的两种粒子，互相叫作对方的:term[反粒子]{id="physics.quantum-field-theory.antiparticle"}（antiparticle）。复标量场的两种:term[场的量子]{id="physics.quantum-field-theory.field-quantum"}就是一对。实标量场只有一种量子，没有这样的荷，它的反粒子就是它自己。

读法：同一个场，往一边转是粒子，往另一边转是反粒子。

为什么总是一对：两个实场各有一套梯子，合成一个复场，还是两套。

边界情况：谁算粒子，谁算反粒子，是约定。把$\phi$和$\phi^*$对调，名字就全换过来。

### 真空不是什么也没有

每架梯子都停在最低一级，这时还剩下什么？

::anchor{id="def-field-vacuum"}
对每个模式的湮灭算符都有${\hat a_{\vb k}\ket0=0}$的状态，叫作自由场的:term[真空]{id="physics.quantum-field-theory.vacuum"}（vacuum）。复:term[标量场]{id="physics.quantum-field-theory.scalar-field"}还要${\hat b_{\vb k}\ket0=0}$。

读法：一个粒子也没有，能量最低。它就是[福克空间](lesson:physics.quantum-mechanics.second-quantization#def-fock-space)（Fock space）最底下的那个真空态。

为什么单独起名：它是一个状态，不是零。场还在，每个振子还带着最低一级的抖动。

边界情况：它只说自己比别的状态低，能量的零点取在哪里，另外再定。

去量$\hat\phi(\vb x)$，平均得 0。每个振子停在最低一级，都是左右对称的钟形，偏正、偏负的机会一样。平方的平均却不是 0：

$$
\mel0{\hat\phi(\vb x)^2}0=\sum_{\vb k}\frac1{2\omega_kV} .
$$

球只有$N$个时，这是有限的数。连成场会怎样，第 4 题去看。能量更直白：波长没有下限，$\sum_{\vb k}\frac12\omega_k$加起来是无穷大。

现在的办法很省事。能量只看差，把最低的那一份减掉，从真空算起：

$$
\hat H=\sum_{\vb k}\omega_k\,\hat a_{\vb k}^\dagger\hat a_{\vb k} .
$$

减掉的到底是什么，有没有人量过？箱子的壁一挪，$\omega_k$就变，减掉的也跟着变，这个差是看得见的。[真空的能量和卡西米尔力](lesson:physics.quantum-field-theory.casimir-effect)从这里问起。

### 把箱子放大

碰撞的实验里没有箱子，要把$V$放大到无穷。

$\vb k$越来越密，每一小块${\dd^3k}$里有${\frac{V\dd^3k}{(2\pi)^3}}$个。求和换成积分，多出一个$V$，和展开式里的$\frac1{\sqrt V}$合成$\sqrt V$。把它并进算符，$\sqrt V\hat a_{\vb k}$改记作$\hat a_{\vb p}$：

$$
\hat\phi(\vb x)=\int\frac{\dd^3p}{(2\pi)^3}\frac1{\sqrt{2E_p}}\bigl(\hat a_{\vb p}e^{i\vb p\cdot\vb x}+\hat a_{\vb p}^\dagger e^{-i\vb p\cdot\vb x}\bigr),\qquad E_p=\sqrt{|\vb p|^2+m^2} .
$$

::anchor{id="def-continuum-normalization"}
体积放大到无穷以后，自由的实:term[标量场]{id="physics.quantum-field-theory.scalar-field"}取${\comm{\hat a_{\vb p}}{\hat a_{\vb q}^\dagger}=(2\pi)^3\delta^3(\vb p-\vb q)}$，一个粒子的状态取${\ket{\vb p}=\sqrt{2E_p}\,\hat a_{\vb p}^\dagger\ket0}$。

读法：$V\delta_{\vb k\vb k'}$变成了$(2\pi)^3\delta^3$。总数还是数得出，把$\hat a_{\vb p}^\dagger\hat a_{\vb p}$乘上$\frac{\dd^3p}{(2\pi)^3}$加起来就行。

为什么乘$\sqrt{2E_p}$：这样一来，${\mel0{\hat\phi(\vb x,t)}{\vb p}}$正好是${e^{-iE_pt+i\vb p\cdot\vb x}}$，换惯性系也不变。

边界情况：$\ket{\vb p}$的长度是无穷大，不是真的状态，要叠加成波包才是。

## 几何图像

![上下两行，画的是同一个形状。上面一行是 12 个圆点，用折线连着，每个圆点到一条水平虚线有一段竖直的细线。第 7 个圆点是蓝色的，它的竖直线段也是蓝色的，下面写着第 7 个球。下面一行是一条光滑的曲线，和上面的圆点一样起伏。同一个水平位置上有一段蓝色的竖直线段，旁边写着 φ(x)，下面写着 x。右端分别标着编号和位置 x](balls-to-field.svg)

横着的是编号，竖着的才是量出来的位移。球排密了，编号换成$x$，蓝色的那一段就是$\phi(x)$。

:::anim{component="oscillator"}
masses: [1, 1]
springs: [1, c, 1]
initial: [1, 0]
dt: 0.01
sliders:
  - name: c
    min: 0.05
    max: 0.4
    step: 0.05
    default: 0.3
    label: |
      中间弹簧的劲度系数
:::

经典的两个振子，只拉开左边一个。能量几乎整个搬到右边，又搬回来。中间的弹簧越软，搬得越慢，也搬得越干净。量子的那一份也照这个节奏来回，只是「在左边」成了机会。

![四架并排的梯子，竖直方向是能量，从最低一级算起。每架梯子自己的档距均匀，从左到右档距越来越大。下面依次标着 k 等于 0、k1、2k1、3k1。圆点标出每架梯子停在哪一级：第一架在最低一级，第二架在第二级，第三架在最低一级，第四架在第一级。圆点下面依次写着 0 个粒子、2 个粒子、0 个粒子、1 个粒子](mode-ladders.svg)

:term[场的量子]{id="physics.quantum-field-theory.field-quantum"}就是这样数的。圆点一共升了三档，这个状态有三个粒子。波长越短，档距越大，一个粒子的能量越高。最左边一架的档距是$m$。

![两个大小相同的圆，各画在一副坐标轴上，横轴标 φ1，纵轴标 φ2。左边的圆是蓝色的，圆上四个箭头顺时针，下面写着 a 一种，顺时针，荷是正 1。右边的圆是绿色的，四个箭头逆时针，下面写着 b 一种，逆时针，荷是负 1](charge-rotation.svg)

复:term[标量场]{id="physics.quantum-field-theory.scalar-field"}在一点上的箭头。两种转法一样快，所以两种粒子一样重。转向相反，所以荷相反。

## 例题

### 例 1　把一片薄片冷到底

2010 年的那片薄片，胀缩的频率约$6.2\,\mathrm{GHz}$。

（1）在$295\,\mathrm K$的室温里，这个简正模平均有几份？

（2）要冷到多少开，平均才只剩$0.07$份？

（3）实验里的冰箱是$25\,\mathrm{mK}$，这时该剩几份？为什么偏要挑每秒六十亿次的东西，拿一根每秒振 100 次的琴弦行不行？

**为什么想到这么做**：整片的胀缩是一架梯子，档距是$h\nu$。温度给得起几档，就看$\kB T$和$h\nu$谁大（$T$在这里是温度）。:term[热平衡]{id="physics.thermal-physics.thermal-equilibrium"}（thermal equilibrium）时平均的份数，[热学里算过](lesson:physics.thermal-physics.einstein-solid#thm-oscillator-mean-energy)，这里当已知：

$$
\bar n=\frac1{e^{h\nu/\kB T}-1} .
$$

**推导**：一档的能量${h\nu\approx26\,\mathrm{\mu eV}}$，换成温度是${\frac{h\nu}{\kB}\approx0.298\,\mathrm K}$。

（1）${\frac{0.298}{295}}$很小，${\bar n\approx\frac{295}{0.298}\approx9.9\times10^2}$。一千份里多一份，看不出来。

（2）${\bar n=0.07}$时，${e^{h\nu/\kB T}=1+\frac1{0.07}\approx15.3}$，取对数得 2.73，

$$
T=\frac{0.298\,\mathrm K}{2.73}\approx0.11\,\mathrm K .
$$

（3）$25\,\mathrm{mK}$时，指数是 11.9，${\bar n\approx7\times10^{-6}}$。照理几乎总在最低一级。他们用超导电路去探，只敢说不超过$0.07$份，这已经是说，九成三以上的机会停在最低一级。

琴弦的一档只值$4.8\times10^{-9}\,\mathrm K$。要冷到同样的程度，得到$1.8\times10^{-9}\,\mathrm K$，冰箱差一千万倍。档距要大，就得振得快，薄片也就得薄。

所以平常看不见「一份」，不是因为东西太大，是因为太热，档又太密。冷透了，肉眼勉强看得见的一片东西，也老老实实一档一档地爬。

### 例 2　三种$\pi$介子，要几个场

$\pi$介子（pion）没有自旋，有三种：

| | $\pi^+$ | $\pi^0$ | $\pi^-$ |
| --- | --- | --- | --- |
| 电荷 | $+1$ | 0 | $-1$ |
| 质量（$\mathrm{MeV}$） | 139.57 | 134.98 | 139.57 |

$\pi$介子里面还有:term[夸克]{id="physics.quantum-field-theory.quark"}（quark）。这里只看波长比它的大小长得多的情形，把它当作没有内部结构的粒子。

（1）要几个实:term[标量场]{id="physics.quantum-field-theory.scalar-field"}才装得下？

（2）假如合成复场的$\phi_1$、$\phi_2$质量差一点点，会出什么事？

（3）和量到的对一对。

**为什么想到这么做**：带电的要能转圈，所以两个实场一组。质量不同就转不圆，荷大概会漏。漏多少，拿运动方程去算${\pdv\rho t+\nabla\cdot\vb j}$就知道。

**推导**：（1）$\pi^+$、$\pi^-$是一个复场的两种量子，用掉两个实场。$\pi^0$不带电，质量也不同，自己用一个。一共三个。

（2）设质量是$m_1$、$m_2$。${\rho=\phi_2\dot\phi_1-\phi_1\dot\phi_2}$，对时间求导，$\dot\phi_1\dot\phi_2$的两项抵消，剩下的用各自的方程：

$$
\begin{aligned}
\pdv\rho t&=\phi_2\bigl(\nabla^2\phi_1-m_1^2\phi_1\bigr)-\phi_1\bigl(\nabla^2\phi_2-m_2^2\phi_2\bigr)\\
&=-\nabla\cdot\vb j+(m_2^2-m_1^2)\,\phi_1\phi_2 .
\end{aligned}
$$

右边多出一项，电荷就会凭空变多变少。所以只要电荷守恒，两个质量就得分毫不差。

两个实场一样重，才合得成一个转圈的场。它的两种量子共用一个$m$，所以$\pi^+$、$\pi^-$一样重，不是谁调出来的。

（3）1971 年，艾尔斯（David Ayres）等人拿两种$\pi$介子来比，质量相差${(2\pm5)\times10^{-4}}$，约合${0.03\pm0.07\,\mathrm{MeV}}$，和 0 相合。寿命都约是$26\,\mathrm{ns}$，相差${(5.5\pm7.1)\times10^{-4}}$，也看不出差别。2019 年，有人把两种介子的质量比得更细，只差百万分之几，也说和 0 相合。

$\pi^0$却轻了$4.59\,\mathrm{MeV}$，是带电的一对的百分之三。它不在那个圈里，没有哪条严格的对称叫它一样重。差得这样少，另有一个近似的对称在管，这里不讲。

寿命相等，自由的场说不出，因为自由的粒子不衰变。那要靠[狄拉克场](lesson:physics.quantum-field-theory.dirac-field)那一节的:term[CPT 定理]{id="physics.quantum-field-theory.cpt-theorem"}（CPT theorem）。

## 常见误区

- 「量子化，就是把空间或者时间切成一格一格。」切成格子只是推导时的脚手架，$a$最后趋于 0。一份一份的，是每个模式的能量。空间和时间在这里一直是连续的。
- 「粒子是场里的一个小鼓包。」鼓包说的是位移，多一个粒子说的是梯子升了一档，是两件事。梯子升了档，位移会怎样，第 2 题拿 8 个球去试。
- 「:term[反粒子]{id="physics.quantum-field-theory.antiparticle"}的能量是负的。」负的是荷。造一个$\hat b$种的粒子，要付$+\omega_k$，和造$\hat a$种的一样贵。
- 「不带电的粒子，都是自己的反粒子。」$K^0$介子不带电，却有另一种守恒的荷，叫奇异数（strangeness），强作用和电磁作用里都不变。$K^0$和$\bar K^0$的一正一负，所以是两种粒子，要用复场来装。
