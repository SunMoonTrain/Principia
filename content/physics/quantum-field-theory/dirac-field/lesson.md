---
id: physics.quantum-field-theory.dirac-field
title: |
  狄拉克场：反粒子和自旋统计
goal: |
  会把狄拉克场量子化，说明为什么只能用反对易关系，得出反粒子和泡利不相容原理，并说出自旋统计定理和 CPT 定理的内容。
prerequisites: [physics.quantum-field-theory.dirac-equation, physics.quantum-field-theory.propagators]
minutes: 119
summary: |
  要能量有底、因果不破，狄拉克场只能用反对易关系。
status: reviewed
---

## 这一节要回答的问题

没有两个电子能处在同一个状态。元素周期表一行一行地排，靠它。:term[白矮星]{id="physics.thermal-physics.white-dwarf"}（white dwarf）的燃料早已烧完，没有塌下去，也靠它。

可是学到现在，它一直是一条假设。泡利 1925 年把它写下来，是因为光谱非这样讲不通。

电子为什么偏要这样，光子（photon）为什么偏不？这条规矩能不能不靠规定，从别的道理里推出来？

## 讲解

### 先看一个静止的模式

:term[狄拉克方程]{id="physics.quantum-field-theory.dirac-equation"}（Dirac equation）给每个动量[两族平面波](lesson:physics.quantum-field-theory.dirac-equation#thm-dirac-plane-waves)。负能的那一族，只好靠一片填满的海来安顿。这一节不用海，把$\psi$当作场，照:term[标量场]{id="physics.quantum-field-theory.scalar-field"}（scalar field）的[办法](lesson:physics.quantum-field-theory.scalar-field-quantization)一份一份地数。

仍用:term[自然单位]{id="physics.quantum-field-theory.natural-units"}（natural units），${\hbar=c=1}$。先挑最简单的：电子静止，自旋（spin）朝上。这样的解有两个，能量是$m$和$-m$。

[二次量子化](lesson:physics.quantum-mechanics.second-quantization#def-field-operator)（second quantization）的办法，是给每个单粒子状态配一个湮灭算符（annihilation operator）。正能的叫$\hat b$，负能的先叫$\hat c$。总能量就是每个状态的能量，乘上里面坐着几个，再加起来：

$$
\hat H=m\,(\hat b^\dagger\hat b-\hat c^\dagger\hat c) .
$$

到这里，还没有说$\hat b$、$\hat c$对调次序会怎样。电子要归哪一类，就看这一步。

### 照标量场的办法，塌了

照:term[标量场]{id="physics.quantum-field-theory.scalar-field"}的办法，用对易关系（commutation relation）${\comm{\hat b}{\hat b^\dagger}=1}$，${\comm{\hat c}{\hat c^\dagger}=1}$。那么$\hat b^\dagger\hat b$和$\hat c^\dagger\hat c$各是一架梯子，读数是${0,1,2,\dots}$，没有上限。

$\hat b$的梯子每上一级，能量多一个$m$。$\hat c$的梯子每上一级，能量反而少一个$m$。放一百份，是$-100m$。再放，再少。

原子里的电子会放光，放一次，能量就低一些。下面没有底，就永远停不下来，原子一眨眼就没了。

会不会是记号没有选好？把$\hat c$和$\hat c^\dagger$的名字对调试试。

::anchor{id="thm-dirac-no-floor"}
**定理（对易关系没有底）**　设一个模式的能量算符是$-E\hat c^\dagger\hat c$，常数${E>0}$，$\hat c^\dagger$是$\hat c$的共轭转置，状态长度的平方都不小于 0。如果${\comm{\hat c}{\hat c^\dagger}=\kappa}$，$\kappa$是不等于 0 的实数，那么能量没有下限。

:::proof
**证明**：设${\kappa>0}$。$\frac{\hat c}{\sqrt\kappa}$和它的共轭转置满足[振子升降算符](lesson:physics.quantum-mechanics.oscillator-ladder#thm-oscillator-levels)的关系。长度的平方不小于 0，所以往下走必定停在 0，往上走不会停。

于是$\hat c^\dagger\hat c$的读数是$\kappa n$，${n=0,1,2,\dots}$。能量是$-\kappa nE$，没有下限。

设${\kappa<0}$。改名${\hat d=\hat c^\dagger}$，就有${\comm{\hat d}{\hat d^\dagger}=|\kappa|}$，这回$\hat d$是好好的梯子。${\hat c^\dagger\hat c=\hat d\hat d^\dagger=\hat d^\dagger\hat d+|\kappa|}$，能量是${-|\kappa|(n+1)E}$，照样没有下限。
:::

读法：叫什么名字都一样，梯子总有一头伸到无穷，前面又带着负号。

边界情况：标量场也有$e^{+i\omega t}$的一半，为什么没事？那里的能量由几个平方项加起来，两半都是正的。:term[狄拉克方程]{id="physics.quantum-field-theory.dirac-equation"}对时间只求一次导，能量里也只有一次，正负号就露了出来。

「长度的平方不小于 0」这一条也不能丢。丢了它，另有一条看似能走的路，见第 7 题。

### 换一个正负号

[费米子的产生、湮灭算符](lesson:physics.quantum-mechanics.second-quantization#thm-fermion-anticommutators)满足的不是对易关系，是[反对易](lesson:physics.quantum-mechanics.second-quantization#def-anticommutator)关系（anticommutation relation），${\{\hat A,\hat B\}=\hat A\hat B+\hat B\hat A}$。还是那一个模式，换上它：

$$
\{\hat c,\hat c^\dagger\}=1,\qquad\hat c^2=(\hat c^\dagger)^2=0 .
$$

于是${-\hat c^\dagger\hat c=\hat c\hat c^\dagger-1}$。改名${\hat d=\hat c^\dagger}$，

$$
\hat H=m\,(\hat b^\dagger\hat b+\hat d^\dagger\hat d-1) .
$$

负号翻了过来。而且${(\hat d^\dagger)^2=0}$，这架梯子只有两级，0 份或者 1 份。四种状态，能量是$-m$、0、0、$m$。底有了。

刚才的对易关系也许可改名，改完负号仍在。差别就在换次序时那个正负号。

### 把全部模式写出来

静止的一个救了回来。动起来的照办，只是要先把平面波写好。[狄拉克方程那一节](lesson:physics.quantum-field-theory.dirac-equation#thm-dirac-plane-waves)里，负能的一族记作动量$\vb p$，跟着时间因子$e^{+iE_pt}$。这里改一处。

少掉一个动量是$\vb p$的负能电子，总动量变了$-\vb p$。以后要数的是「少掉的」，所以从头就把动量反个号，写成

$$
e^{+i(E_pt-\vb p\cdot\vb x)}\,v(\vb p),\qquad
v(\vb p)=\begin{pmatrix}\sqrt{E_p-\boldsymbol\sigma\cdot\vb p}\;\eta\\-\sqrt{E_p+\boldsymbol\sigma\cdot\vb p}\;\eta\end{pmatrix} .
$$

正能的照旧，是${e^{-i(E_pt-\vb p\cdot\vb x)}\,u(\vb p)}$，

$$
u(\vb p)=\begin{pmatrix}\sqrt{E_p-\boldsymbol\sigma\cdot\vb p}\;\xi\\\sqrt{E_p+\boldsymbol\sigma\cdot\vb p}\;\xi\end{pmatrix} .
$$

$\xi$、$\eta$是两个分量的常矢量，长度是 1。每个动量各有两种，用$s$编号，写作$\uparrow$、$\downarrow$：

$$
\xi_\uparrow=\begin{pmatrix}1\\0\end{pmatrix},\quad\xi_\downarrow=\begin{pmatrix}0\\1\end{pmatrix},\qquad
\eta_\uparrow=\begin{pmatrix}0\\1\end{pmatrix},\quad\eta_\downarrow=\begin{pmatrix}-1\\0\end{pmatrix} .
$$

$\eta$的次序是反的：少掉一个朝下的，自旋就多出一份朝上的。这样编号，后面就不用再换。

放进边长$L$、对边首尾相接的箱子，${V=L^3}$。乘上$\frac1{\sqrt{2E_pV}}$以后，这些平面波个个长度是 1，两两正交。任何一个$\psi$都拼得出来。每个平面波仍配一个湮灭算符：

$$
\hat\psi=\sum_{\vb p,s}\frac1{\sqrt{2E_pV}}\bigl(\hat b_{\vb ps}\,u_s\,e^{-iE_pt+i\vb p\cdot\vb x}+\hat c_{\vb ps}\,v_s\,e^{iE_pt-i\vb p\cdot\vb x}\bigr) .
$$

总能量是把单个粒子的能量夹在$\hat\psi^\dagger$和$\hat\psi$当中，再积分。每个平面波的能量是确定的，$E_p$或者$-E_p$，所以

$$
\hat H=\sum_{\vb p,s}E_p\bigl(\hat b_{\vb ps}^\dagger\hat b_{\vb ps}-\hat c_{\vb ps}^\dagger\hat c_{\vb ps}\bigr) .
$$

每个模式都用刚才的反对易关系，再改名${\hat d=\hat c^\dagger}$。写成场的话：

::anchor{id="def-dirac-field"}
每一点有四个分量$\hat\psi_a(\vb x,t)$，满足:term[狄拉克方程]{id="physics.quantum-field-theory.dirac-equation"}（Dirac equation），同一时刻满足${\{\hat\psi_a(\vb x),\hat\psi_b^\dagger(\vb y)\}=\delta_{ab}\,\delta^3(\vb x-\vb y)}$、${\{\hat\psi_a(\vb x),\hat\psi_b(\vb y)\}=0}$的:term[量子场]{id="physics.quantum-field-theory.quantum-field"}（quantum field），叫作:term[狄拉克场]{id="physics.quantum-field-theory.dirac-field"}（Dirac field）。不受别的作用时，说它是自由的。

读法：和:term[标量场]{id="physics.quantum-field-theory.scalar-field"}的规定一个样子，方括号换成了花括号。

为什么这样定：$\hat\psi^\dagger(\vb y)$在$\vb y$这一点添一个。$\hat\psi(\vb x)$在$\vb x$这一点取一个。[费米子的场算符](lesson:physics.quantum-mechanics.second-quantization#def-field-operator)（field operator）本来就满足这两条，这里只是把负能的状态也算了进去。

边界情况：能量、电荷这些量，都由成对的$\hat\psi$拼出来。单独一个$\hat\psi$量不量得到，留给第 8 题。

再看荷。[守恒流](lesson:physics.quantum-field-theory.dirac-equation#thm-dirac-squares)的密度是$\psi^\dagger\psi$，写成算符时，两个因子谁先谁后，式子自己没有说。前后各取一半：

$$
\hat Q=\frac12\int\sum_a\bigl(\hat\psi_a^\dagger\hat\psi_a-\hat\psi_a\hat\psi_a^\dagger\bigr)\dd^3x .
$$

因为反对易，后一种次序带负号。两种次序只差一个常数，所以守恒照旧。

::anchor{id="thm-dirac-quanta"}
**定理（两种粒子，能量都是正的）**　自由的狄拉克场放在体积$V$、对边相接的箱子里，${m>0}$，照平面波展开成${\hat\psi=\sum_{\vb p,s}\frac1{\sqrt{2E_pV}}\bigl(\hat b_{\vb ps}u_se^{-iE_pt+i\vb p\cdot\vb x}+\hat d_{\vb ps}^\dagger v_se^{iE_pt-i\vb p\cdot\vb x}\bigr)}$。那么$\hat b$类、$\hat d$类各自满足费米子的反对易关系，两类之间都反对易。能量是${\hat H=\sum_{\vb p,s}E_p(\hat b_{\vb ps}^\dagger\hat b_{\vb ps}+\hat d_{\vb ps}^\dagger\hat d_{\vb ps}-1)}$，动量是${\hat{\vb P}=\sum_{\vb p,s}\vb p\,(\hat b_{\vb ps}^\dagger\hat b_{\vb ps}+\hat d_{\vb ps}^\dagger\hat d_{\vb ps})}$，前后各取一半的荷是${\hat Q=\sum_{\vb p,s}(\hat b_{\vb ps}^\dagger\hat b_{\vb ps}-\hat d_{\vb ps}^\dagger\hat d_{\vb ps})}$。

:::proof
**证明**：平面波是一组正交规范基，场的反对易关系照[换基的定理](lesson:physics.quantum-mechanics.second-quantization#thm-operator-basis-change)变成$\hat b$、$\hat c$的。${\hat d=\hat c^\dagger}$，关系的样子不变。

能量已经写过，把${-\hat c^\dagger\hat c=\hat d^\dagger\hat d-1}$代进去。动量同样。$\hat c$对应的平面波动量是$-\vb p$，给出${-\vb p\,\hat c^\dagger\hat c=\vb p\,\hat d^\dagger\hat d-\vb p}$。常数的一份在$\vb p$和$-\vb p$之间抵消。

荷：每个$\hat b$的模式给出${\frac12(\hat b^\dagger\hat b-\hat b\hat b^\dagger)=\hat b^\dagger\hat b-\frac12}$。每个$\hat c$的模式给出${\hat c^\dagger\hat c-\frac12=\frac12-\hat d^\dagger\hat d}$。两类模式一样多，一对一对地加，常数正好消掉。
:::

读法：$\hat b^\dagger$造一种，$\hat d^\dagger$造另一种。能量都要付$E_p$，荷一正一负。

::anchor{id="thm-pauli-from-field"}
**定理（不相容是推出来的）**　自由的狄拉克场里，${(\hat b_{\vb ps}^\dagger)^2=0}$，${(\hat d_{\vb ps}^\dagger)^2=0}$。同种的:term[量子]{id="physics.quantum-field-theory.field-quantum"}（quantum of the field）有两份时，状态写成${\sum f(\vb ps,\vb p's')\,\hat b_{\vb ps}^\dagger\hat b_{\vb p's'}^\dagger\ket0}$，系数$f$里起作用的只有反对称的一半。所以这两种粒子是费米子（fermion），一个状态里最多坐一个。

:::proof
**证明**：${\{\hat b_1^\dagger,\hat b_2^\dagger\}=0}$。两个下标相同时，就是${2(\hat b_1^\dagger)^2=0}$。不同时，${\hat b_1^\dagger\hat b_2^\dagger=-\hat b_2^\dagger\hat b_1^\dagger}$，$f$里对称的一半自己消掉。
:::

读法：标量场的两份，先造哪一份都一样，所以对称。这里先后差一个负号，所以反对称。

全世界的电子都是同一个场的量子，所以个个一样。这一条和标量场相同，不同的只是正负号。[标量场那一节](lesson:physics.quantum-field-theory.scalar-field-quantization#thm-quanta-bosons)说电子的梯子造不出来，这就是改法：一架只有两级的梯子。

边界情况：状态要连自旋一起算。自旋一上一下，是两个状态，所以最里层坐得下两个电子。

### 没有海，也有正电子

:term[真空]{id="physics.quantum-field-theory.vacuum"}（vacuum）$\ket0$现在这样定：对每个动量、每种自旋，都有${\hat b_{\vb ps}\ket0=0}$，${\hat d_{\vb ps}\ket0=0}$。它的荷是 0，动量是 0，没有哪个状态的能量比它低。

$\hat d_{\vb ps}^\dagger\ket0$是什么？逐项读定理：

- 能量是$E_p$，动量是$\vb p$，所以质量也是$m$。它和电子的分毫不差，因为方程里只有一个质量。
- 荷是$-1$。电子的荷算$+1$、电荷是$-e$，那么它的电荷是$+e$。
- 自旋也是$\frac12$。静止时，编号$\uparrow$的那一种，自旋朝上，上面给$\eta$编号时已经算好。

这就是正电子（positron），电子的:term[反粒子]{id="physics.quantum-field-theory.antiparticle"}（antiparticle）。和[洞的说法](lesson:physics.quantum-field-theory.dirac-equation#def-dirac-sea)逐条对得上，那一节第 8 题还推过空位怎样加速。

两幅图记的是同一本账。「$\hat c$的状态坐着一个负能电子」，换个名字就是「$\hat d$种的粒子有 0 个」。1934 年前后，弗里、奥本海默（Wendell Furry、Robert Oppenheimer）等人这样改写以后，海就不必再提了。

改写有一样好处。海里有无穷多的负电荷，要先说好不算。现在前后各取一半，常数自己消掉，真空的荷就是 0。

海只对费米子讲得通，这里的写法却和:term[标量场]{id="physics.quantum-field-theory.scalar-field"}一样。没有自旋的$\pi^+$和$\pi^-$，有自旋的电子和正电子，来历是一个：把方程里$e^{+iEt}$的一半，读成「造出一个反粒子」。

还剩一个常数，每个$\vb p$、$s$有一份$-E_p$。[复标量场](lesson:physics.quantum-field-theory.scalar-field-quantization#thm-charge-counting)每个波矢剩的是$+\omega_k$。那里两架梯子各剩$+\frac12\omega_k$，这里两架各剩$-\frac12E_p$，正负号相反。

照旧从真空算起，把它减掉。一正一负，两类粒子剩下的能不能自己抵消，第 1 题去数。

箱子放大，和标量场一样，把$\sqrt V$并进算符：

::anchor{id="def-dirac-continuum"}
体积放大到无穷以后，自由的:term[狄拉克场]{id="physics.quantum-field-theory.dirac-field"}写成${\hat\psi(x)=\int\frac{\dd^3p}{(2\pi)^3\sqrt{2E_p}}\sum_s\bigl(\hat b_{\vb ps}u_s(\vb p)e^{-ip\cdot x}+\hat d_{\vb ps}^\dagger v_s(\vb p)e^{ip\cdot x}\bigr)}$，取${\{\hat b_{\vb ps},\hat b_{\vb qs'}^\dagger\}=\{\hat d_{\vb ps},\hat d_{\vb qs'}^\dagger\}=(2\pi)^3\delta^3(\vb p-\vb q)\,\delta_{ss'}}$，其余的反对易子都是 0。一个粒子的状态取${\sqrt{2E_p}\,\hat b_{\vb ps}^\dagger\ket0}$，一个反粒子的取${\sqrt{2E_p}\,\hat d_{\vb ps}^\dagger\ket0}$。

读法：$\hat\psi$取走一个粒子，或者造出一个反粒子。两样都使荷少 1。

为什么乘$\sqrt{2E_p}$：和[标量场的取法](lesson:physics.quantum-field-theory.scalar-field-quantization#def-continuum-normalization)一样，换惯性系时不变。

边界情况：动量完全确定的状态，长度是无穷大，真的粒子是波包。

### 光锥外面怎样了

能量有底了。还有一关，叫:term[微观因果]{id="physics.quantum-field-theory.microcausality"}（microcausality）：两处相隔类空（spacelike），量得到的东西[必须对易](lesson:physics.quantum-field-theory.propagators#def-microcausality)。

:term[标量场]{id="physics.quantum-field-theory.scalar-field"}是靠$D(x)$和$D(-x)$在:term[光锥]{id="physics.special-relativity.light-cone"}（light cone）外抵消过的关。${D(x)=\int\frac{\dd^3p}{(2\pi)^32E_p}e^{-ip\cdot x}}$，前一份是粒子走的，后一份是:term[反粒子]{id="physics.quantum-field-theory.antiparticle"}走的。

:term[狄拉克场]{id="physics.quantum-field-theory.dirac-field"}多了旋量，要先把两种自旋加起来。记${\bar\psi=\psi^\dagger\gamma^0}$，${\gamma^\mu p_\mu=\gamma^0E_p-\boldsymbol\gamma\cdot\vb p}$，$\gamma^\mu$是:term[伽马矩阵]{id="physics.quantum-field-theory.gamma-matrices"}（gamma matrices）。

::anchor{id="thm-spin-sums"}
**定理（两种自旋加起来）**　设${m>0}$，$u_s(\vb p)$、$v_s(\vb p)$照上面的写法，对$s$的两种取法求和。那么${\sum_su_s\bar u_s=\gamma^\mu p_\mu+m}$，${\sum_sv_s\bar v_s=\gamma^\mu p_\mu-m}$。

:::proof
**证明**：两个$\xi$凑成${\sum_s\xi_s\xi_s^\dagger=1}$。两个根号相乘是$m$，所以

$$
\sum_su_su_s^\dagger=\begin{pmatrix}E_p-\boldsymbol\sigma\cdot\vb p&m\\m&E_p+\boldsymbol\sigma\cdot\vb p\end{pmatrix} .
$$

右边乘上$\gamma^0$，就是把左右两列对调：$m$到了对角线上，另外两块拼成$\gamma^\mu p_\mu$。$v$的下半多一个负号，所以$m$那两块反号，别的不动。
:::

读法：粒子和反粒子的式子只差$m$前面的正负号。

现在算两处的场。先让两种算符都当好好的梯子，再分别用两种关系。把动量换成求导，$u$的一份是${(i\gamma^\mu\partial_\mu+m)e^{-ip\cdot x}}$。$v$的一份呢？

$$
(\gamma^\mu p_\mu-m)\,e^{ip\cdot x}=-(i\gamma^\mu\partial_\mu+m)\,e^{ip\cdot x} .
$$

多出一个负号。它来自求了一次导：$e^{ip\cdot x}$和$e^{-ip\cdot x}$求导，得数的正负号相反。标量场那里没有求导，就没有这个负号。

::anchor{id="thm-dirac-microcausality"}
**定理（狄拉克场合微观因果）**　自由的狄拉克场，${m>0}$。任意两个时空点之间，${\{\hat\psi_a(x),\hat{\bar\psi}_b(0)\}=\bigl[(i\gamma^\mu\partial_\mu+m)\bigl(D(x)-D(-x)\bigr)\bigr]_{ab}}$，${\{\hat\psi_a(x),\hat\psi_b(0)\}=0}$。$x$和原点相隔类空时，前一个也是 0。所以由${\hat\psi^\dagger M\hat\psi}$这样成对拼出的量，在相隔类空的两处对易，$M$是任意四阶的常数矩阵。

:::proof
**证明**：代进展开式。$\hat b$的一份给出$(\gamma^\mu p_\mu+m)e^{-ip\cdot x}$，合成$(i\gamma^\mu\partial_\mu+m)D(x)$。$\hat d$的一份给出$(\gamma^\mu p_\mu-m)e^{ip\cdot x}$，合成${-(i\gamma^\mu\partial_\mu+m)D(-x)}$。第二条里，$\hat b$只碰上$\hat b$和$\hat d^\dagger$，全是 0。

整片类空的地方，${D(x)-D(-x)}$[处处是 0](lesson:physics.quantum-field-theory.propagators#thm-microcausality)，求导以后还是 0。

成对的量：把一对搬过另一对，每个$\hat\psi$要跨过两个，每跨一个变一次号。一共变四次，等于没变，所以对易。
:::

读法：单个的$\hat\psi$，在光锥外对调要变号。成双成对的，对调没有事。能量、电荷密度、电流都是成对的，所以两处互不妨碍。[传播子那一节](lesson:physics.quantum-field-theory.propagators#def-microcausality)许下的就是这一条。

要是硬用对易关系，让两种算符都当好好的玻色子（boson）梯子呢？${\comm{\hat d}{\hat d^\dagger}}$是正的，$\hat d$和$\hat d^\dagger$倒过来写就又添一个负号。两个负号相遇，得到的是${D(x)+D(-x)}$，光锥外不是 0。所以这样做，能量没有底，因果也破了。

### 倒过来试：让标量场反对易

那么能不能反过来，让没有自旋的粒子也一个状态只坐一个？

::anchor{id="thm-scalar-wrong-statistics"}
**定理（没有自旋就不能反对易）**　自由的复:term[标量场]{id="physics.quantum-field-theory.scalar-field"}（complex scalar field），${m>0}$，展开式照旧，只把对易关系改成${\{\hat a_{\vb p},\hat a_{\vb q}^\dagger\}=\{\hat b_{\vb p},\hat b_{\vb q}^\dagger\}=(2\pi)^3\delta^3(\vb p-\vb q)}$，其余的反对易子都是 0。那么$x$和原点相隔类空时，${\{\hat\phi(x),\hat\phi^\dagger(0)\}=2D(x)>0}$，成对拼出的$\hat\phi^\dagger\hat\phi$在这两处也不对易，:term[微观因果]{id="physics.quantum-field-theory.microcausality"}不成立。

:::proof
**证明**：$\hat a$的一份给出$D(x)$。$\hat b$的一份是${\{\hat b^\dagger,\hat b\}}$，次序对调不变号，给出$+D(-x)$。相隔类空时${D(x)=D(-x)}$，它[是正数](lesson:physics.quantum-field-theory.propagators#thm-spacelike-decay)，所以和是$2D(x)$。

再看成对的。要算的是对易子，手里现成的却只有反对易子。所以把前者拆成后者，四个算符有恒等式

$$
\comm{AB}{CD}=A\{B,C\}D-AC\{B,D\}+\{A,C\}DB-C\{A,D\}B ,
$$

乘开就能验证。前两个取${A=\hat\phi^\dagger(x)}$，${B=\hat\phi(x)}$。后两个取${C=\hat\phi^\dagger(0)}$，${D=\hat\phi(0)}$，这里的$D$是算符，不是函数。中间两项是 0，剩下

$$
2D(x)\,\bigl[\hat\phi^\dagger(x)\hat\phi(0)-\hat\phi^\dagger(0)\hat\phi(x)\bigr] .
$$

方括号不是 0。拿它作用在一个粒子加一个:term[反粒子]{id="physics.quantum-field-theory.antiparticle"}的状态${\hat a_{\vb p}^\dagger\hat b_{\vb q}^\dagger\ket0}$上，回到:term[真空]{id="physics.quantum-field-theory.vacuum"}的振幅正比于${e^{-iq\cdot x}-e^{-ip\cdot x}}$。两个动量不同时，一般不是 0。
:::

读法：在这里数一数，光还没到，那里的读数就变了。

两边放在一起看。表里都让两种粒子当好好的梯子，写出的是相隔类空的两处得到什么：

| | 对易关系 | 反对易关系 |
| --- | --- | --- |
| 标量场，自旋 0 | ${D(x)-D(-x)=0}$ | ${D(x)+D(-x)\ne0}$ |
| :term[狄拉克场]{id="physics.quantum-field-theory.dirac-field"}，自旋$\frac12$ | ${(i\gamma^\mu\partial_\mu+m)\bigl(D(x)+D(-x)\bigr)\ne0}$ | ${(i\gamma^\mu\partial_\mu+m)\bigl(D(x)-D(-x)\bigr)=0}$ |

正反两种粒子的两份，在:term[光锥]{id="physics.special-relativity.light-cone"}外必须抵消。标量场要一个负号，对易关系正好给一个。狄拉克场因为求了一次导，已经带着一个，只能用不再添负号的反对易关系。

### 自旋统计定理

现在回答开头的问题。能证，不过要说清证了什么，又靠了什么。

靠的是这几样：

- 电子是一个场的:term[量子]{id="physics.quantum-field-theory.field-quantum"}，自由的场满足:term[狄拉克方程]{id="physics.quantum-field-theory.dirac-equation"}，各惯性系里样子一样。
- 能量有下限，状态长度的平方不小于 0。
- 相隔类空的两处，量得到的东西互不妨碍。
- 对调次序的办法，只在对易和反对易两种里挑。

由这些推出：自旋$\frac12$的:term[狄拉克场]{id="physics.quantum-field-theory.dirac-field"}只能反对易，自旋 0 的:term[标量场]{id="physics.quantum-field-theory.scalar-field"}只能对易。泡利不相容原理（Pauli exclusion principle），就是前半句的一个推论。

::anchor{id="thm-spin-statistics"}
**定理（自旋统计）**　三维空间里的:term[量子场]{id="physics.quantum-field-theory.quantum-field"}，合狭义相对论，能量有下限，状态长度的平方不小于 0，相隔类空的可观测量对易，场和场之间或者对易、或者反对易。那么自旋是整数的粒子是玻色子，自旋是整数加一半的粒子是费米子。这叫作:term[自旋统计定理]{id="physics.quantum-field-theory.spin-statistics-theorem"}（spin–statistics theorem）。

读法：自旋是哪一种，对调时变不变号就跟着定了，没有第二个选择。

这里只证了自由的、自旋 0 和$\frac12$的两种。光子的自旋是 1，它为什么是玻色子，归一般的定理管。一般的自旋，还有带着作用的场，要用更多的工具，这里不证。1939 年菲尔茨（Markus Fierz）、1940 年泡利先后给出自由场的一般证明。

不过道理已经看得见了。只看左手的两个分量，和它们自己的共轭配对。粒子、:term[反粒子]{id="physics.quantum-field-theory.antiparticle"}给出的都是${E_p-\boldsymbol\sigma\cdot\vb p}$，能量、动量出现一次，换成求导就是一个负号。

一般的自旋也这样配对。自旋是整数加一半时，能量、动量总出现奇数次，两份之间就差一个负号。自旋是整数时出现偶数次，没有这个负号。

光子的自旋是 1，可以当例子。它的电场正比于$\omega$，有两种:term[偏振]{id="physics.electromagnetism.wave-polarization"}（polarization），都垂直于$\vb k$。拿电场的第$i$个分量和第$j$个分量配对，两种偏振加起来，正比于${\omega^2\delta_{ij}-k_ik_j}$。每一项里，能量、动量都出现两次，换成求导，两个负号抵消了。

这也还了[全同粒子那一节](lesson:physics.quantum-mechanics.identical-particles#def-spin-statistics)的账。那里把总是变号、总是不变号两种当作假设，把电子归进哪一类交给实验。现在归类不用再问实验，由自旋就定了。

为什么要相对论：反粒子的一份、:term[光锥]{id="physics.special-relativity.light-cone"}，都是相对论带来的。单看薛定谔方程（Schrödinger equation），两种关系都说得通。所以量子力学里它只能是假设。

边界情况：「只有两种关系」是这里挑定的范围，不是推出来的。只在一个平面里动的东西，对调还可以有别的样子，见[路径积分](lesson:physics.quantum-mechanics.path-integrals)第 8 题。

### 三面镜子

凭什么说:term[反粒子]{id="physics.quantum-field-theory.antiparticle"}和粒子一样重，连寿命也一样？自由的场里，一样重是看得见的，因为方程里只有一个质量。可是自由的粒子不会衰变，谈不上寿命。真的粒子有作用，会衰变，那时谁来担保？

不能一种粒子一种粒子地去算，得找一条管住一切作用的道理。它来自三种「照镜子」：

- 空间反射（parity），记作 P：把左右、上下、前后都翻过来，$\vb x$换成$-\vb x$。动量反向，自旋不反。
- :term[时间反演]{id="physics.condensed-matter.time-reversal"}（time reversal），记作 T：把影片倒着放。动量和自旋都反向。
- 正反互换，记作 C：粒子换成反粒子，反粒子换成粒子。

前两种动的是时空。第三种要另外写明。[狄拉克方程](lesson:physics.quantum-field-theory.dirac-equation#thm-dirac-moment)里，电荷从${\partial_\mu+iqA_\mu}$进来。取一次复共轭，$i$变号，正好像把$q$反了号。

可是泡利矩阵也跟着取了共轭，方程走了样。取${\varepsilon=\begin{pmatrix}0&1\\-1&0\end{pmatrix}}$，直接乘就知道${\varepsilon\sigma_j^*\varepsilon^{-1}=-\sigma_j}$。用它左右一夹，泡利矩阵回来了，还多一个负号。

左手的方程就成了右手的，右手的成了左手的。所以取共轭、乘$\varepsilon$以后，左右两份还得对调。

::anchor{id="def-charge-conjugation"}
记${\varepsilon=\begin{pmatrix}0&1\\-1&0\end{pmatrix}}$，${\psi^*}$是各分量取共轭（算符取共轭转置，不排成行）。把${\psi=(\psi_L,\psi_R)}$换成${\psi^{\mathrm c}=(-\varepsilon\psi_R^*,\ \varepsilon\psi_L^*)}$，叫作:term[电荷共轭]{id="physics.quantum-field-theory.charge-conjugation"}（charge conjugation）。对自由的:term[狄拉克场]{id="physics.quantum-field-theory.dirac-field"}，它就是把$\hat b_{\vb ps}$和$\hat d_{\vb ps}$对调：动量、自旋不动，每个粒子换成它的反粒子。

读法：每个电子换成一样飞、一样转的正电子，每个正电子换成电子。

为什么是这个式子：照上面的三步做，$\psi^{\mathrm c}$的方程和$\psi$的一样，只是电荷反了号。上半多出的负号，是为了让质量$m$不变号。直接代平面波，${u_s(\vb p)}$变成的正是$v_s(\vb p)$，编号$\eta_s$就是为此挑的。

边界情况：不带电的粒子也可以有反粒子，中子就是。换过来以后是不是自己，要看有没有别的荷，见第 6 题。

单照一面镜子，世界不一定认。电磁作用和强作用，三面都认，至今没有看到例外。弱作用偏向左手的电子，单照 P、单照 C 都不对。1964 年以后知道，C 和 P 一起照，[也差一点点](lesson:physics.quantum-field-theory.flavor-mixing#def-cp-violation)。

可是三面一起照，谁也躲不过。

::anchor{id="thm-cpt"}
**定理（CPT）**　设一个理论由:term[量子场]{id="physics.quantum-field-theory.quantum-field"}写成，合狭义相对论，作用写在一点上，能量算符是厄米的而且有下限，整数自旋的场用对易关系，整数加一半的用反对易关系。那么把 C、P、T 三种变换合在一起做，规律不变。这叫作:term[CPT 定理]{id="physics.quantum-field-theory.cpt-theorem"}（CPT theorem）。

读法：把影片里的粒子全换成反粒子，左右翻过来，再倒着放。放出来的仍是真会发生的事。

这是定理，这里不证。1950 年代，吕德斯（Gerhart Lüders）、泡利等人给出了证明。单照一面为什么没有保证，三面合起来为什么有，要看场在各种变换下怎样变，得另花一整节。

由它得到严格的推论。静止的粒子照过这三面镜子，是静止的反粒子，自旋朝相反的方向。能量不变，所以粒子和反粒子质量相同。

不稳定的，平均寿命也相同。电荷、磁矩大小相同，正负相反。

:term[标量场]{id="physics.quantum-field-theory.scalar-field"}那一节说，$\pi^+$和$\pi^-$[寿命相等](lesson:physics.quantum-field-theory.scalar-field-quantization)，自由的场说不出。凭的就是这一条。

边界情况：说的是总的寿命。能变成好几种东西的粒子，走每条路的机会，和它的反粒子不必一样。

只要有一处量出正反粒子的质量不同，前提就得有一条作废：狭义相对论、一点上的作用，或者量子场论本身。所以人们拼命去量。

2022 年，欧洲核子研究中心的 BASE 实验报告，反质子（antiproton）和质子的电荷与质量之比，大小之比是${1.000000000003(16)}$。括号里是末两位的误差，也就是不到一千亿分之二。例 1 去看这个数是怎样来的。

## 几何图像

![左右两幅能量图，竖直方向是能量，中间一条虚线是零。左幅标着对易关系，两架梯子并排。b 一架从零往上，每级高 E，顶上有朝上的箭头。c 一架从零往下，每级低 E，底下有朝下的箭头，旁边写着没有底。右幅标着反对易关系，从真空算起，两架梯子都只有两级，零处写着 0 份，上面 E 处写着 1 份，左边一架标 b，右边一架标 d](ladders.svg)

一个模式的两种量子化（图里的字母不戴帽子）。左幅的$c$往下伸到无穷。右幅把「坐着一个$c$」改叫「有 0 份$d$」。空位就成了一份$d$，梯子上下颠倒，正好只有两级。

![五张并排的小图，每张有一个圆圈，圈里写着粒子，圈上面的箭头是运动方向，圈下面的箭头是自旋方向。原来：电子，运动朝右，自旋朝右。C：正电子，运动朝右，自旋朝右。P：电子，运动朝左，自旋朝右。T：电子，运动朝左，自旋朝左。CPT：正电子，运动朝右，自旋朝左](mirrors.svg)

一个电子照三面镜子。三面一起照过，电子成了正电子，飞的方向不变，自旋反了过来。

## 例题

### 例 1　拿氢离子替质子

照:term[CPT 定理]{id="physics.quantum-field-theory.cpt-theorem"}（CPT theorem），反质子和质子一样重。BASE 的人把粒子关在磁场里转圈。电荷是$q$、质量是$m$，慢的时候每秒转${f=\frac{|q|B}{2\pi m}}$圈，所以比频率就是比质量。

可是质子带正电，反质子带负电，关它们的电压得反过来，仪器就不是原来的仪器了。他们改用负氢离子$\mathrm{H^-}$（negative hydrogen ion）：一个质子，外加两个电子。

（1）他们的磁场是$1.945\,\mathrm T$，反质子每秒转多少圈？

（2）假如反质子和质子分毫不差，反质子的频率该是$\mathrm{H^-}$的几倍？算到小数点后第十一位。

（3）他们量得有多准？

**为什么想到这么做**：同样的电荷、同样的磁场，频率之比就是质量的反比。$\mathrm{H^-}$比质子多两个电子。多出来的是多少，可以另外算准，不必靠猜。

**推导**：（1）代进去，

$$
f=\frac{1.602\times10^{-19}\times1.945}{2\pi\times1.673\times10^{-27}}\,\mathrm{Hz}\approx2.96\times10^7\,\mathrm{Hz} ,
$$

每秒约三千万圈。

（2）用质子的质量作单位，$m_e$是${\frac1{1836.152673}}$，两个电子是$0.00108923404$。

只加这一份还不行。电子粘在质子上，放掉了:term[结合能]{id="physics.special-relativity.binding-energy"}（binding energy），质量就轻一点。头一个放掉$13.60\,\mathrm{eV}$，第二个放掉$0.75\,\mathrm{eV}$，和质子的:term[静能]{id="physics.special-relativity.rest-energy"}（rest energy）$938.3\,\mathrm{MeV}$相比，是

$$
\frac{13.60+0.75}{9.383\times10^8}\approx1.53\times10^{-8} .
$$

所以

$$
\frac{m(\mathrm{H^-})}{m_p}\approx1+0.00108923404-0.00000001530=1.00108921874 .
$$

离子在磁场里转，还会被拉得稍稍变形，也算进去，末位再加 1，成了$1.00108921875$。

（3）他们比了两万四千多次，扣掉这个倍数以后，两者之比是$1.000000000003(16)$。

拿误差$1.6\times10^{-11}$去比刚才的$1.53\times10^{-8}$：结合能那一份是误差的九百多倍。忘了减它，就会郑重宣布反物质和物质不一样重。

**白话**：反质子和质子，在小数点后第十位以前看不出差别。准到这个地步，连氢原子那一点点结合能都称得出来。它没有证明 CPT 定理，只是这样准的一查也没有查出毛病。

### 例 2　两个光子，还是三个

[电子偶素](lesson:physics.quantum-mechanics.adding-angular-momenta)（positronium）是一个电子和一个正电子绕在一起。自旋合成单态（singlet state）的，$0.125\,\mathrm{ns}$就没有了，放出两个光子。合成三重态（triplet state）的活$142\,\mathrm{ns}$，至少放三个。

那一节把这件事当已知。为什么两个不行？

**为什么想到这么做**：能量、动量都不拦着，两个光子背靠背飞走就行。拦着它的得是别的守恒。电磁作用照 C 这面镜子不变，电子偶素和光子照过以后，又都还是自己，至多差一个正负号。那么这个正负号前后得一样。

**推导**：先看光子。电荷全部反号，电流就反号，它产生的电磁场也反号。所以一个光子照过去，得$-1$。$n$个是$(-1)^n$。

再看电子偶素。取总动量是 0。这里自旋的编号写作$r$、$r'$，$s$留给总自旋。状态写成

$$
\sum f(\vb p)\,\chi_{rr'}\,\hat b_{\vb pr}^\dagger\,\hat d_{-\vb pr'}^\dagger\ket0 .
$$

照 C，$\hat b$和$\hat d$对调，成了$\hat d_{\vb pr}^\dagger\hat b_{-\vb pr'}^\dagger$。要变回原来的样子，得做三件事，每件带一个正负号：

- 两个算符换次序，反对易，得$-1$。
- $\vb p$改叫$-\vb p$，两个粒子的位置对调。轨道角动量（orbital angular momentum）是$l$时，得$(-1)^l$。
- $r$和$r'$对调。三重态对称，得$+1$。单态反对称，得$-1$。总自旋$s$是 0 或 1，合起来写成$(-1)^{s+1}$。

三个乘起来，是

$$
(-1)\cdot(-1)^l\cdot(-1)^{s+1}=(-1)^{l+s} .
$$

最低的一级${l=0}$。单态得$+1$，放两个光子正好。三重态得$-1$，光子只能是奇数个。

一个又不行。电子偶素静止时动量是 0，单独一个光子总有动量。所以至少三个。

**白话**：三重态不是「不容易」放两个，是根本不许。多出来的那个光子，要电子和电磁场多打一次交道，机会小得多，所以它的寿命是单态的一千多倍。

头一个$-1$全靠反对易。假如电子是玻色子，三个正负号就少一个，单态得$-1$，也放不出两个光子。实验里，一眨眼就放出两个光子的占四分之一，正是只有一个状态的单态。所以这种短命的，也在替反对易关系作证。

## 常见误区

- 「$\hat\psi$的$e^{+iE_pt}$那一半，说的是能量为负的粒子。」它带着$\hat d^\dagger$，说的是造出一个:term[反粒子]{id="physics.quantum-field-theory.antiparticle"}，要付$+E_p$。没有哪个状态的能量比:term[真空]{id="physics.quantum-field-theory.vacuum"}（vacuum）低。
- 「单个$\hat\psi$在:term[光锥]{id="physics.special-relativity.light-cone"}外不对易，电子就能比光先送到信。」它在那里是反对易的。要送信，那一头得量得出差别，能去量的能量、电荷这些都成对，成对的在光锥外对易。
- 「CPT 定理保证正反物质样样对称。」它要三面镜子一起照，只保证质量、总的寿命这些量相同。同一条衰变的路，正反粒子走的机会可以不同，实验里真的看到过。
