---
id: physics.quantum-mechanics.spin-precession
title: |
  磁场中的自旋
goal: |
  会求自旋在磁场中的时间演化，并解释拉莫尔进动。
prerequisites: [physics.quantum-mechanics.spin, physics.quantum-mechanics.time-evolution]
minutes: 90
summary: |
  匀强静磁场里，自旋以角频率$|\gamma|B$绕磁场转；自旋$\frac12$转一圈变号。
status: reviewed
---

## 这一节要回答的问题

把一样东西转一圈，它就复原了。1975 年，两个实验组用中子（neutron）去试。

一束中子分成两路，只让其中一路的:term[自旋]{id="physics.quantum-mechanics.spin"}（spin）在磁场里转一圈，再把两路合起来。原来最亮的地方，变成了最暗的。转满两圈，才又亮回来。

中子转过一圈，朝向和原来一样，沿哪个方向去测，结果都没有变。那么变了的是什么？

## 讲解

### 磁矩和自旋成正比

[自旋与泡利矩阵](lesson:physics.quantum-mechanics.spin)那一节里，不均匀的磁场（magnetic field）把:term[自旋]{id="physics.quantum-mechanics.spin"}朝上和朝下的原子推向两边。换成匀强的磁场，合力没有了，力矩（torque）还在。自旋会怎样动？

先把磁矩（magnetic dipole moment）和自旋的关系写成统一的样子。电子、质子、中子的磁矩都和自旋成正比，只是有的同向，有的反向。

::anchor{id="def-gyromagnetic-ratio"}
设一种粒子的磁矩来自它的自旋，磁矩的:term[算符]{id="physics.quantum-mechanics.operator"}（operator）是${\hat{\boldsymbol\mu}=\gamma\hat{\vb S}}$，$\gamma$是由粒子的种类定的实数。$\gamma$叫作这种粒子的:term[旋磁比]{id="physics.quantum-mechanics.gyromagnetic-ratio"}（gyromagnetic ratio），单位是$\mathrm{s^{-1}\,T^{-1}}$。${\gamma>0}$时磁矩和自旋同向，${\gamma<0}$时两者反向。

读法：同样一份角动量（angular momentum），配上多大的磁矩，朝哪一边，都由$\gamma$说。

由:term[g 因子]{id="physics.quantum-mechanics.g-factor"}（g-factor）可以算出它。照[那里的规定](lesson:physics.quantum-mechanics.spin#def-g-factor)，$g$总取正数，正负号写在外面：

$$
\gamma_{\mathrm e}=-g_{\mathrm e}\frac{\mu_{\mathrm B}}\hbar=-g_{\mathrm e}\frac e{2m_{\mathrm e}},\qquad
\gamma_{\mathrm p}=g_{\mathrm p}\frac{\mu_{\mathrm N}}\hbar,\qquad
\gamma_{\mathrm n}=-g_{\mathrm n}\frac{\mu_{\mathrm N}}\hbar .
$$

$\mu_{\mathrm B}$是:term[玻尔磁子]{id="physics.quantum-mechanics.bohr-magneton"}（Bohr magneton），$\mu_{\mathrm N}$是核磁子（nuclear magneton）。中子的${g_{\mathrm n}\approx3.826}$。下表列出常用的几个，正$\mu$子（muon）例 2 要用。

| 粒子 | $\gamma$（$10^8\,\mathrm{s^{-1}\,T^{-1}}$） | $\frac{\lvert\gamma\rvert}{2\pi}$ | 磁矩和自旋 |
| --- | --- | --- | --- |
| 电子 | $-1761$ | $28.02\,\mathrm{GHz/T}$ | 反向 |
| 质子 | $+2.675$ | $42.58\,\mathrm{MHz/T}$ | 同向 |
| 中子 | $-1.832$ | $29.16\,\mathrm{MHz/T}$ | 反向 |
| 正$\mu$子 | $+8.516$ | $135.5\,\mathrm{MHz/T}$ | 同向 |

为什么带着正负号：自旋往哪边转，要靠它。有的书把负号写在公式里，$\gamma$只取正数，看书时要先认清。

边界情况：电子的轨道运动也有磁矩，它是轨道角动量的$-\frac e{2m_{\mathrm e}}$倍。这个比值约是电子自旋的一半。一个原子里两种角动量都有时，总的磁矩一般就不和总的角动量成正比。这时定义不能直接用，见[塞曼效应](lesson:physics.quantum-mechanics.zeeman-effect)。

磁矩在磁场里的势能是[${U=-\boldsymbol\mu\cdot\vb B}$](lesson:physics.electromagnetism.magnetic-force-on-currents#thm-magnetic-energy)。换成算符，就得到自旋这一部分的:term[哈密顿算符]{id="physics.quantum-mechanics.hamiltonian-operator"}（Hamiltonian operator）：

$$
\hat H=-\hat{\boldsymbol\mu}\cdot\vb B=-\gamma\,\hat{\vb S}\cdot\vb B .
$$

粒子占的范围里，磁场要是匀强的，这一项就和粒子在哪里无关。粒子怎样移动，自旋怎样转，可以分开算。这一节只算自旋。磁场当作外面给定的，粒子对磁铁的反作用略去不计。

### 朝向绕着磁场转

取$z$轴沿着磁场，${\vb B=B\uv z}$，${B>0}$，不随时间变。这时${\hat H=-\gamma B\hat S_z}$，$\ket\uparrow$、$\ket\downarrow$就是能量确定的两个:term[定态]{id="physics.quantum-mechanics.stationary-state"}（stationary state）：

$$
E_\uparrow=-\tfrac12\gamma\hbar B,\qquad E_\downarrow=+\tfrac12\gamma\hbar B .
$$

两个:term[能级]{id="physics.quantum-mechanics.energy-level"}（energy level）相差$\hbar|\gamma|B$。磁矩顺着磁场的那个低：质子是朝上的低，电子和中子是朝下的低。在$1\,\mathrm T$的磁场里，电子的两级相差约$1.2\times10^{-4}\,\mathrm{eV}$，质子的只有$1.8\times10^{-7}\,\mathrm{eV}$。

斜着的:term[自旋]{id="physics.quantum-mechanics.spin"}，状态就是这两个定态的:term[叠加]{id="physics.quantum-mechanics.superposition"}（superposition）。能量不同，两项的相位转得快慢不同。

::anchor{id="thm-spin-precession"}
**定理（自旋在磁场里的转动）**　设一个自旋$\frac12$的粒子，磁矩的:term[算符]{id="physics.quantum-mechanics.operator"}是$\gamma\hat{\vb S}$，$\gamma$带正负号。自旋只受沿$z$轴的匀强静磁场${\vb B=B\uv z}$，${B>0}$，其间没有测量。开始时自旋朝着$(\theta,\varphi_0)$的方向，$\theta$是和$z$轴的夹角，$\varphi_0$是从$x$轴往$y$轴转过去的角。那么在时刻$t$，自旋朝着$(\theta,\varphi_0-\gamma Bt)$的方向。

:::proof
**证明**：由[朝$\uv n$的自旋](lesson:physics.quantum-mechanics.spin#thm-spin-direction)，开始时的状态是${\cos\frac\theta2\ket\uparrow+e^{i\varphi_0}\sin\frac\theta2\ket\downarrow}$。状态空间是二维的，$\hat H$不随时间变，所以[两个定态各乘自己的时间因子](lesson:physics.quantum-mechanics.time-evolution#thm-energy-basis-evolution)：

$$
\ket{\chi(t)}=e^{i\gamma Bt/2}\cos\tfrac\theta2\ket\uparrow+e^{-i\gamma Bt/2}e^{i\varphi_0}\sin\tfrac\theta2\ket\downarrow .
$$

把$e^{i\gamma Bt/2}$提到外面，它是整个状态的常数相位，不影响朝向。剩下的是

$$
\cos\tfrac\theta2\ket\uparrow+e^{i(\varphi_0-\gamma Bt)}\sin\tfrac\theta2\ket\downarrow .
$$

和开始时相比，只有$\varphi_0$换成了${\varphi_0-\gamma Bt}$。
:::

读法：自旋和磁场的夹角不变，朝向绕着磁场匀速转，画出一个圆锥。

往哪边转，看$\gamma$的正负。让磁场指着你的眼睛。质子的${\gamma>0}$，$\varphi$越来越小，看上去顺时针转。电子、中子的${\gamma<0}$，逆时针转。

两种情形合成一句：右手拇指顺着$-\gamma\vb B$，四指弯的方向就是转的方向。磁矩总和自旋在同一条直线上，所以也往同一边转。

::anchor{id="def-larmor-frequency"}
设自旋的磁矩算符是$\gamma\hat{\vb S}$，只受大小是$B$的匀强静磁场，$\gamma$、$B$都不是 0，其间没有测量。自旋三个分量的平均排成矢量$\expval{\hat{\vb S}}$。这个矢量不是 0、又不和磁场平行时，绕着磁场匀速转，这种转动叫作:term[拉莫尔进动]{id="physics.quantum-mechanics.larmor-precession"}（Larmor precession）。它的角频率${\omega_{\mathrm L}=|\gamma|B}$叫作拉莫尔频率（Larmor frequency）。

自旋$\frac12$的粒子处在一个确定的自旋状态里时，$\expval{\hat{\vb S}}$的长度是$\frac\hbar2$，方向就是自旋的朝向。所以[自旋在磁场里的转动](lesson:physics.quantum-mechanics.spin-precession#thm-spin-precession)那条定理，说的正是它。自旋更大时，$\expval{\hat{\vb S}}$也这样转，理由见[平均自旋的方程](lesson:physics.quantum-mechanics.spin-precession#thm-mean-spin-torque)。自旋$\frac12$的，写出一个分量来看，

$$
\expval{S_x}=\frac\hbar2\sin\theta\cos(\varphi_0-\gamma Bt) .
$$

为什么这样起名：$\omega_{\mathrm L}$和夹角$\theta$没有关系。斜得多、斜得少，转得一样快。所以量出转的快慢，再知道$\gamma$，就知道磁场有多强。反过来，知道磁场，就量出了$\gamma$。

从能量看也一样，$\hbar\omega_{\mathrm L}$正是两级之差。磁场换成$1\,\mathrm T$，电子每秒转 280 亿圈，质子每秒转四千多万圈。

边界情况有三个：

- 自旋正好顺着磁场，或者正好反着，$\expval{\hat{\vb S}}$就停着不动。自旋$\frac12$的，这时状态本身就是定态，只多出一个常数相位。
- 轨道角动量也有同样的事。取$l$和径向部分相同、$m$相差 1 的两个状态，加上磁场，它们的能量就分开了。把两者叠加起来，$\expval{L_x}$便来回变，道理和这里一样。单独一个$m$确定的状态，不会这样。
- 施特恩和格拉赫的磁铁里，磁场不匀强，[横着也有一个力](lesson:physics.quantum-mechanics.spin)，正比于磁矩的横向分量。取磁场约$1\,\mathrm T$，银原子的磁矩照电子的算，它飞过磁极的六十几微秒里转了约一百八十万圈。

  横向分量每半圈变一次号。往左推一下，又往右推一下，几乎全抵消了。沿磁场的分量不变，所以留下来的是沿磁场的力。

### 和经典的磁矩走得一样

定理是对:term[自旋]{id="physics.quantum-mechanics.spin"}$\frac12$、不变的磁场证的。自旋更大，或者磁场在变，也有一条方程管着平均值。

::anchor{id="thm-mean-spin-torque"}
**定理（平均自旋的方程）**　设粒子的自旋量子数（spin quantum number）是$s$，$s$取多少都行。磁矩的:term[算符]{id="physics.quantum-mechanics.operator"}是$\gamma\hat{\vb S}$，磁场$\vb B(t)$在粒子占的范围里匀强，大小和方向都可以随时间变。自旋只受这个磁场，状态已经:term[归一化]{id="physics.quantum-mechanics.normalization"}（normalization），其间没有测量。那么${\dv{}t\expval{\hat{\vb S}}=\gamma\expval{\hat{\vb S}}\times\vb B=\expval{\hat{\boldsymbol\mu}}\times\vb B}$。

:::proof
**证明**：状态空间是$2s+1$维的，$\hat S_x$不随时间变。所以用[有限维的变化率](lesson:physics.quantum-mechanics.time-evolution#thm-expectation-rate-finite)，$\hat H$随时间变也不要紧：

$$
\dv{}t\expval{S_x}=\frac i\hbar\expval{\comm{\hat H}{\hat S_x}},\qquad \hat H=-\gamma\bigl(B_x\hat S_x+B_y\hat S_y+B_z\hat S_z\bigr) .
$$

由${\comm{\hat S_y}{\hat S_x}=-i\hbar\hat S_z}$和${\comm{\hat S_z}{\hat S_x}=i\hbar\hat S_y}$，

$$
\comm{\hat H}{\hat S_x}=-\gamma\bigl(-i\hbar B_y\hat S_z+i\hbar B_z\hat S_y\bigr) .
$$

乘上$\frac i\hbar$，得${\dv{}t\expval{S_x}=\gamma\bigl(\expval{S_y}B_z-\expval{S_z}B_y\bigr)}$。右边是叉积（cross product）的$x$分量。另两个分量，把$x$、$y$、$z$轮换就得到。
:::

读法：平均角动量的变化率，等于磁场给平均磁矩的力矩。经典的磁矩受的[力矩是磁矩叉乘磁场](lesson:physics.electromagnetism.magnetic-force-on-currents#thm-torque)，[力矩又是角动量的变化率](lesson:physics.newtonian-mechanics.angular-momentum#thm-angular-momentum)，写出来是同一条方程。

它为什么只绕着转，不倒下来，看方程就知道。右边总和$\expval{\hat{\vb S}}$垂直，所以长度不变。磁场不变时，右边又和$\vb B$垂直，所以沿磁场的分量不变，夹角也就不变。横着的一份一直被往旁边推，绕着磁场转，角频率还是$|\gamma|B$，和$s$是几无关。

快速自转的陀螺也是这样。重力的力矩和它的角动量垂直，它就绕着竖直线转，这叫:term[进动]{id="physics.newtonian-mechanics.precession"}（precession），见[陀螺与进动](lesson:physics.newtonian-mechanics.gyroscopes)。

边界情况有两个：

- $s$更大时，哪怕处在一个确定的状态里，$\expval{\hat{\vb S}}$也可以是 0。这时方程照样成立，只是没有箭头在转。
- 放在磁场里的一块样品，等得够久，磁矩合起来会偏向磁场的方向。单靠外面这一个不变的磁场，这条方程解释不了它。沿磁场的分量要变，磁矩就得和周围的原子交换能量。$\hat H$里没有写进这些。

「拉莫尔」这个名字在电磁学里也有。[拉莫尔公式](lesson:physics.electromagnetism.larmor-formula)算的是加速的电荷辐射出多大的功率。它和这里的转动是同一个人的两项工作，两回事。

### 转满一圈，多一个负号

:term[自旋]{id="physics.quantum-mechanics.spin"}$\frac12$的朝向，完全照经典的方程走。状态里除了朝向，还有一样东西，经典方程里没有，就是整个状态的常数相位。前面证明里提到外面的$e^{i\gamma Bt/2}$，正是它。

转满一圈，${|\gamma|Bt=2\pi}$。朝向复原了，$e^{i\gamma Bt/2}$却是$e^{\pm i\pi}$，等于$-1$。[朝向的公式里那个负号](lesson:physics.quantum-mechanics.spin)，现在是真的转出来的。

把它写成对任何方向的磁场都能用的样子。$\hat{\boldsymbol\sigma}$的三个分量是:term[泡利矩阵]{id="physics.quantum-mechanics.pauli-matrices"}（Pauli matrices）。

::anchor{id="thm-two-pi-sign"}
**定理（转一圈变号）**　设自旋$\frac12$，磁矩的:term[算符]{id="physics.quantum-mechanics.operator"}是$\gamma\hat{\vb S}$，只受匀强磁场${\vb B(t)=B(t)\uv n}$，单位矢量$\uv n$不变，$B(t)$是实数，随时间连续地变，其间没有测量。记${\alpha=-\gamma\int_0^tB(t')\,\dd t'}$。那么自旋的朝向绕$\uv n$照右手转过$\alpha$，状态变成${\ket{\chi(t)}=\bigl(\cos\frac\alpha2-i\sin\frac\alpha2\,\uv n\cdot\hat{\boldsymbol\sigma}\bigr)\ket{\chi(0)}}$。特别地，${\alpha=\pm2\pi}$时${\ket{\chi(t)}=-\ket{\chi(0)}}$，${\alpha=\pm4\pi}$时${\ket{\chi(t)}=\ket{\chi(0)}}$。

:::proof
**证明**：${\hat H=-\frac12\gamma\hbar B(t)\,\uv n\cdot\hat{\boldsymbol\sigma}}$。沿$\uv n$朝上、朝下的状态，记作$\ket{\uv n+}$、$\ket{-\uv n+}$。它们在每一时刻都是$\hat H$的:term[本征态]{id="physics.quantum-mechanics.eigenstate"}（eigenstate），能量依次是${\mp\frac12\gamma\hbar B(t)}$。

设${\ket{\chi(0)}=a\ket{\uv n+}+b\ket{-\uv n+}}$。试一试

$$
\ket{\chi(t)}=a\,e^{-i\alpha/2}\ket{\uv n+}+b\,e^{i\alpha/2}\ket{-\uv n+} .
$$

因为${\dv\alpha t=-\gamma B(t)}$，两项求导再乘$i\hbar$，得到的正好是各自的能量乘上那一项。所以它满足:term[薛定谔方程]{id="physics.quantum-mechanics.schrodinger-equation"}（Schrödinger equation）。

开始的状态给定，解只有一个。因为两个解的差也满足这个方程，[长度不随时间变](lesson:physics.quantum-mechanics.time-evolution#thm-inner-product-preserved)。开始时差是 0，就一直是 0。所以试出来的这一个，就是要求的$\ket{\chi(t)}$。

再看定理里的算符。${\uv n\cdot\hat{\boldsymbol\sigma}}$给$\ket{\uv n+}$乘上 1。它给$\ket{-\uv n+}$乘上$-1$。所以整个算符给两者乘上的，依次是${\cos\frac\alpha2\mp i\sin\frac\alpha2}$，正是$e^{-i\alpha/2}$和$e^{i\alpha/2}$。

最后看朝向。改取$\uv n$作$z$轴。第二项和第一项相比，相位多出了$\alpha$。也就是说，绕$\uv n$的方位角增加了$\alpha$。
:::

读法：转过的角是$\alpha$，状态里出现的是$\frac\alpha2$。所以要转两圈，状态矢量才转完一圈。

单独一个自旋，看不出这个负号。整个状态乘上$-1$，仍是[同一个状态](lesson:physics.quantum-mechanics.hilbert-space#def-quantum-state)，沿哪个方向测，概率都不变。

可是量子力学里，一个中子能走两路。两路一样强，只让第二路经过磁场。挑一个出口，没有磁场时两路到这里步调正好一致。

自旋的状态记作$\ket\chi$，两路各带来一半。合起来的状态，依次是

$$
\begin{aligned}
\text{没有磁场：}&\quad\tfrac12\ket\chi+\tfrac12\ket\chi=\ket\chi ,\\
\text{第二路转一圈：}&\quad\tfrac12\ket\chi-\tfrac12\ket\chi=0 ,\\
\text{第二路转两圈：}&\quad\tfrac12\ket\chi+\tfrac12\ket\chi=\ket\chi .
\end{aligned}
$$

转一圈，这个出口就从最亮变成全暗。中子没有丢，都从另一个出口走了。

开头的问题有了答案。变了的不是中子的朝向，是第二路和第一路之间的:term[相对相位]{id="physics.quantum-mechanics.relative-phase"}（relative phase）。负号要有东西来比，才看得见。这里拿来比的，是没有转的第一路。

不管$\ket\chi$朝哪边，乘上的都是$-1$。所以束里的中子用不着事先排好方向。

边界情况有三个：

- $\alpha$不是整圈时，第二路带来的既不是$\frac12\ket\chi$，也不是$-\frac12\ket\chi$。所以两路既加不满，也抵消不干净。自旋顺着或逆着磁场时，朝向停着不动，只多出一个常数相位，结果也是这样。亮度是多少，第 3 题去算。
- 自旋更大时，照样把状态拆开。沿$\uv n$的读数是$m\hbar$的一项，乘上$e^{-im\alpha}$。转一圈，$m$是整数的项乘 1，$m$是半整数的项乘$-1$。所以$s$是整数的，转一圈就复原，$s$是半整数的，都要转两圈。
- 轨道运动的$m$只取整数，转一圈也没有负号，见[对称性与守恒量](lesson:physics.quantum-mechanics.symmetries)。

### 磁场斜着，朝上的会翻下去

磁场沿$z$轴，开始时朝着$z$轴的:term[自旋]{id="physics.quantum-mechanics.spin"}就停着不动。磁场要是斜着，它就绕着斜的轴转。这时沿$z$轴测，便会读到朝下。

::anchor{id="thm-spin-flip-tilted"}
**定理（斜磁场里的翻转）**　设自旋$\frac12$，磁矩的:term[算符]{id="physics.quantum-mechanics.operator"}是$\gamma\hat{\vb S}$。自旋只受匀强静磁场，大小是$B$，方向和$z$轴夹$\theta$角，${\omega_{\mathrm L}=|\gamma|B}$。开始时处在$\ket\uparrow$里，其间没有测量。那么在时刻$t$沿$z$轴测，读到朝下的概率是${P(t)=\sin^2\theta\,\sin^2\frac{\omega_{\mathrm L}t}2}$。

:::proof
**证明**：磁场的方向写成${\uv n=(\sin\theta\cos\varphi,\sin\theta\sin\varphi,\cos\theta)}$。由转一圈变号的定理，状态是${\bigl(\cos\frac\alpha2-i\sin\frac\alpha2\,\uv n\cdot\hat{\boldsymbol\sigma}\bigr)\ket\uparrow}$，${\alpha=-\gamma Bt}$。

第一项里没有$\ket\downarrow$。第二项里，$\uv n\cdot\hat{\boldsymbol\sigma}$把$\ket\uparrow$变成${\cos\theta\ket\uparrow+e^{i\varphi}\sin\theta\ket\downarrow}$。所以$\ket\downarrow$前面的系数是${-ie^{i\varphi}\sin\theta\sin\frac\alpha2}$。取模的平方，${|\alpha|=\omega_{\mathrm L}t}$，就得到要证的。
:::

读法：第一个因子说最多能翻多少，只看磁场的方向。第二个因子说翻到了哪一步。

用朝向也看得出来。设$\theta$不超过$90^\circ$。自旋绕着斜轴转半圈时，偏得最远，和$z$轴夹$2\theta$角。这时朝下的概率是${\sin^2\frac{2\theta}2=\sin^2\theta}$，对得上。

边界情况：磁场横着，${\theta=90^\circ}$，才翻得彻底。磁场沿$z$轴，不论正反，一点也不翻。磁场再强，方向不改，也只是翻得更快，不会翻得更多。

[测量与统计诠释](lesson:physics.quantum-mechanics.measurement)例 2 的中微子（neutrino），概率也是这个样子。那也是一个:term[两能级系统]{id="physics.quantum-mechanics.two-level-system"}（two-level system），开始时不在:term[定态]{id="physics.quantum-mechanics.stationary-state"}里，走着走着就变了样。那里的$2\vartheta$，换成了这里的$\theta$。

这里的磁场是不变的。真要翻转原子核的自旋，常在很强的静磁场以外，再加一个很弱的、来回变的磁场。变得合拍，也能翻得彻底。那是另一种情形，要解随时间变的$\hat H$，见[含时微扰论](lesson:physics.quantum-mechanics.time-dependent-perturbation)。

## 几何图像

![左边，竖直向上的轴标作 B，四支一样长的蓝箭头从同一点出发，尖端落在一个水平的圆上，和 B 都夹 θ 角。它们依次标着 t = 0、T/4、T/2、3T/4，第一支在右前方，往后依次在左前方、左后方、右后方。圆上的小箭头指出转的方向。右边上下两个圆，圆心画着小圈加一点。上面标着质子，自旋 S 和磁矩 μ 同向，圆周上的箭头是顺时针的。下面标着电子，S 和 μ 反向，圆周上的箭头是逆时针的](precession.svg)

左边是质子的:term[拉莫尔进动]{id="physics.quantum-mechanics.larmor-precession"}，$T$是转一圈的时间，四支箭头是同一个:term[自旋]{id="physics.quantum-mechanics.spin"}在四个时刻的朝向，长短一样。

右边迎着磁场看，自旋都和磁场垂直。质子顺时针转，电子逆时针转。箭头的长短不按比例，电子的磁矩其实是质子的六百多倍。

![上半是中子干涉仪的侧面图。一束中子从左边射来，在第一片竖板上分成两路，在第二片竖板上各自折回，在第三片竖板上会合，又分成两个出口。蓝色的第二路在下面，穿过一个标着磁场的虚线方框。上面的出口标着在这里数中子。下半是三条曲线，都是两个周期的余弦形。没有磁场时，正中间的虚线处最亮。第二路转一圈时，那里最暗。转两圈时，又是最亮](interferometer.svg)

三片竖板是从一整块硅晶体上切出来的，位置极准，两路的步调才稳得住。另外让一路多走一点，就能把步调差慢慢调过去，数出一条明暗相间的曲线。

第二路的自旋转一圈，亮的和暗的整个对调。转两圈，曲线才和原来一样。图上画的是理想的情形，真的仪器里暗处也有一些计数。

:::anim{component="function-plot"}
range: { x: [0, 2], y: [0, 1.05] }
functions:
  - expr: "sin(q*pi/180)^2*sin(pi*x)^2"
    label: |
      读到朝下的概率
sliders:
  - name: q
    min: 0
    max: 180
    step: 5
    default: 50
    label: |
      磁场和$z$轴的夹角$\theta$（度）
:::

横轴（图上写作 x）是绕着磁场转过的圈数，纵轴（图上写作 y）是沿$z$轴读到朝下的概率。拖动$\theta$，变的是峰有多高。峰总在半圈、一圈半的地方。只有$90^\circ$时，峰顶到得了 1。

## 例题

### 例 1　中子转两圈才复原

照 1975 年的样子取数。中子的波长是$0.182\,\mathrm{nm}$，两路里的一路穿过长$2.0\,\mathrm{cm}$的匀强磁场。中子的质量是${1.675\times10^{-27}\,\mathrm{kg}}$，${|\gamma|=1.832\times10^8\,\mathrm{s^{-1}\,T^{-1}}}$。磁场进出口的过渡段略去不计。

（1）要让这一路的:term[自旋]{id="physics.quantum-mechanics.spin"}正好转一圈，磁场要多强？

（2）慢慢加大磁场，盯着一个出口数中子。照这一节的定理，磁场每加多少，亮度重复一次？要是转一圈就真的复原，又该是多少？

**为什么想到这么做**：转过的角是$|\gamma|B$乘上在磁场里的时间。时间由路程和速率来，速率由:term[德布罗意波长]{id="physics.quantum-mechanics.de-broglie-wavelength"}（de Broglie wavelength）来。

中子当作一个小小的:term[波包]{id="physics.quantum-mechanics.wave-packet"}（wave packet），照速率$v$匀速飞过去。进了磁场，它的能量只差${2\times10^{-10}\,\mathrm{eV}}$左右。动能是$0.025\,\mathrm{eV}$，前者约是后者的一亿分之一。所以路线和速率都当作不变。

**推导**：（1）速率是

$$
v=\frac h{m_{\mathrm n}\lambda}=\frac{6.626\times10^{-34}}{1.675\times10^{-27}\times0.182\times10^{-9}}\,\mathrm{m/s}\approx2.17\times10^3\,\mathrm{m/s} .
$$

穿过磁场要${t=\frac{0.020}v\approx9.2\,\mu\mathrm s}$。由${|\gamma|Bt=2\pi}$，

$$
B=\frac{2\pi}{|\gamma|t}\approx3.7\times10^{-3}\,\mathrm T=3.7\,\mathrm{mT} .
$$

这只是地磁场的几十倍，一个小线圈就做得到。

略去的过渡段，要是占到路程的一成，转过的角也会差到一成左右。磁场的方向不变时，照转一圈变号的定理，要紧的只是磁场对时间的积分。所以真的实验要量出沿路的磁场，再积分。

（2）转一圈多出$-1$，亮变成暗。转两圈才回到原来的亮度。所以每加$7.5\,\mathrm{mT}$重复一次。要是转一圈就复原，每加$3.7\,\mathrm{mT}$就该重复一次，正好密一倍。

1975 年，劳赫（Helmut Rauch）等人和沃纳（Samuel Werner）等人先后做成了这个实验。他们把重复一次的磁场换算成转过的角。劳赫组得到$704^\circ$，误差$38^\circ$，沃纳组的也在$720^\circ$上下。$360^\circ$被排除了。

真的束里，中子有快有慢，转过的角就不全一样。圈数越多，差得越大，明暗也就越淡。所以磁场不能一直加下去，还指望看得清。

### 例 2　$\mu$子停在铜里

1957 年，加温（Richard Garwin）、莱德曼（Leon Lederman）和温里克（Marcel Weinrich）做了一个实验。他们让一束正$\mu$子停在靶里，外面加一个磁场。正$\mu$子带正电，质量是电子的 207 倍，:term[自旋]{id="physics.quantum-mechanics.spin"}是$\frac12$，平均寿命$2.2\,\mu\mathrm s$。

加速器送来的正$\mu$子，自旋是排好的。它衰变时放出一个正电子（positron），多半沿着自旋此刻的方向飞出。这两件事当已知。

设靶是一块铜，自旋开始时都沿$x$轴的正方向，磁场沿$z$轴的正方向，${B=5.00\,\mathrm{mT}}$。$+y$和$-y$两边各放一个探测器。除去$\mu$子越来越少的影响，两边的计数都一起一伏，每秒$6.78\times10^5$次。

（1）正$\mu$子的:term[g 因子]{id="physics.quantum-mechanics.g-factor"}是多少？它的质量是${1.884\times10^{-28}\,\mathrm{kg}}$。（2）平均寿命里，自旋转了几圈？（3）哪一边的计数先到最高？

**为什么想到这么做**：看不见自旋，却看得见正电子往哪边飞得多。自旋像灯塔的光，转一圈，每一边就亮一次。所以计数起伏的频率，就是:term[拉莫尔进动]{id="physics.quantum-mechanics.larmor-precession"}的频率。

**推导**：（1）以$\frac{e\hbar}{2m_\mu}$为磁矩的单位，磁矩和自旋又同向，所以${\gamma=g\frac e{2m_\mu}}$。由${2\pi f=\gamma B}$，

$$
g=\frac{4\pi m_\mu f}{eB}=\frac{4\pi\times1.884\times10^{-28}\times6.78\times10^5}{1.602\times10^{-19}\times5.00\times10^{-3}}\approx2.00 .
$$

（2）${2.2\,\mu\mathrm s\times6.78\times10^5\,\mathrm{s^{-1}}\approx1.5}$，约一圈半。多数$\mu$子来得及转上一阵再衰变，起伏才看得到。

（3）$\gamma$是正的，迎着磁场看，顺时针转。从$+x$出发，四分之一圈以后朝着$-y$。所以$-y$那一边先到最高，在开始以后约$0.37\,\mu\mathrm s$。单说自旋，换成负$\mu$子，$\gamma$是负的，就往另一边转。

$\mu$子也有约等于 2 的 g 因子，和电子一样。1957 年的三个人主要用石墨作靶，得到$2.00\pm0.10$。同一个实验还告诉人们，$\mu$子衰变时左右不对称，那是另一个故事。

今天，这个办法倒过来用。把正$\mu$子停在一块晶体里，量它转得多快，就知道那一点的磁场有多强。

## 常见误区

- 「磁场对磁矩有力矩，磁矩就会倒向磁场，像罗盘的针那样。」力矩改变的是角动量，方向和磁场垂直。粒子的磁矩带着成比例的角动量，力矩只让它绕着磁场转。

  罗盘的针里，也有排齐了的电子:term[自旋]{id="physics.quantum-mechanics.spin"}。可是针那么重，这一份角动量相比之下太小了。针就像普通的杆子一样，先摆来摆去，再由摩擦停在北边。
- 「既然叫:term[拉莫尔进动]{id="physics.quantum-mechanics.larmor-precession"}，用拉莫尔公式就能算出它辐射多少能量。」那条公式要的是电荷和它的加速度。中子不带电，照样进动。停在原处的$\mu$子也没有加速度，照样进动。

  转动的磁矩确实也会发出一点辐射，要用别的公式算，弱得多，这一节一概不计。
