---
id: physics.quantum-mechanics.fine-structure
title: |
  氢原子的精细结构
goal: |
  会用微扰论求相对论修正和达尔文项，合上自旋-轨道耦合，写出氢原子的精细结构。
prerequisites: [physics.quantum-mechanics.spin-orbit-coupling, physics.special-relativity.four-momentum]
minutes: 105
summary: |
  只算一阶，三项修正合起来只看$n$和$j$，氢的第$n$级分成$n$级。
status: reviewed
---

## 这一节要回答的问题

氢原子发的红光叫$\mathrm H_\alpha$，波长是$656.3\,\mathrm{nm}$。1887 年，迈克耳孙（Albert Michelson）和莫雷（Edward Morley）用干涉仪（interferometer）去看它。它不是一条，是挨得极近的两条。后来量得，两条只隔约$0.014\,\mathrm{nm}$，是波长的五万分之一。

这条谱线（spectral line）是原子从${n=3}$落到${n=2}$发出的。照[氢原子的能级](lesson:physics.quantum-mechanics.hydrogen-energy-levels)，$n$取定，能量就只有一个。两个数相减，只该有一种光。多出来的五万分之一，从哪里来？

## 讲解

### 电子有多快

[玻尔模型](lesson:physics.quantum-mechanics.bohr-model#thm-bohr-levels)里，${n=1}$的电子满足${m_{\mathrm e}v_1a_0=\hbar}$，$a_0$是:term[玻尔半径]{id="physics.quantum-mechanics.bohr-radius"}（Bohr radius）。把$a_0$代进去，它的速率和光速之比是

$$
\frac{v_1}c=\frac{e^2}{4\pi\varepsilon_0\hbar c}\approx\frac1{137} .
$$

右边只有自然常量，没有电子的质量。[自旋-轨道耦合](lesson:physics.quantum-mechanics.spin-orbit-coupling)那一节末尾，2p 的分裂正比于它的平方。它一再出现，该有个名字。

::anchor{id="def-fine-structure-constant"}
设$e$是电子电荷的大小，$\varepsilon_0$是真空电容率，$c$是光速。${\alpha=\frac{e^2}{4\pi\varepsilon_0\hbar c}}$叫作:term[精细结构常数]{id="physics.quantum-mechanics.fine-structure-constant"}（fine-structure constant）。它没有单位，约是$\frac1{137.036}$。

读法：它说的是氢原子里的电子有多快，用光速来量。

为什么这样定义：右边的四个常量各有单位，换一套单位，数就变了。这样拼起来，单位全部消掉。不管用哪一套单位，得到的都是同一个数。

有了它，氢原子的几个量写起来很短：

$$
v_1=\alpha c,\qquad a_0=\frac\hbar{\alpha m_{\mathrm e}c},\qquad E_1=-\frac12\alpha^2m_{\mathrm e}c^2 .
$$

$m_{\mathrm e}c^2$是[电子静止时的能量](lesson:physics.special-relativity.four-momentum#def-four-momentum)，约$0.511\,\mathrm{MeV}$。最后一式说，把电子拉走要的能量，只有它的十万分之几。

边界情况有三条：

- 原子核带$Ze$时，式子里的一个$e$换成$Ze$。于是凡有$\alpha$的地方，都换成$Z\alpha$。铀的$Z$是 92，$Z\alpha$约 0.67，电子就不慢了。
- $\alpha c$只是速率的尺度。:term[定态]{id="physics.quantum-mechanics.stationary-state"}（stationary state）里，速率没有确定的值。$n$大时，尺度还要再除以$n$。
- 字母$\alpha$在别处另有用处。[δ 势阱](lesson:physics.quantum-mechanics.delta-potential)的强度、$\alpha$粒子、几何里的角$\alpha$，都和它无关。这一节的$\alpha$只指这个数。

相对论的修正，大小是$\frac{v^2}{c^2}$，也就是$\alpha^2$，十万分之五左右。它和开头的五万分之一差得不远。所以下面的目标很清楚：把能量里$\alpha^2$倍的东西找全，加起来。

这样的东西一共有三样。原子核一律当作不动，长度用$a_0$，质量用$m_{\mathrm e}$。这样带来的误差，约是所求修正的千分之一。

### 动能多出的一项

先看动能。自由质点的能量和动量满足[${E^2=p^2c^2+m^2c^4}$](lesson:physics.special-relativity.four-momentum#thm-energy-momentum)。减掉静止时就有的$m_{\mathrm e}c^2$，剩下的是动能：

$$
\sqrt{p^2c^2+m_{\mathrm e}^2c^4}-m_{\mathrm e}c^2=\frac{p^2}{2m_{\mathrm e}}-\frac{p^4}{8m_{\mathrm e}^3c^2}+\frac{p^6}{16m_{\mathrm e}^5c^4}-\cdots .
$$

第一项是牛顿力学的动能。第二项是负的：动量一样时，相对论的动能小一点。电子还受着电力，势能$V$另外加上去。

${\hat H_0=\frac{\hat p^2}{2m_{\mathrm e}}+V}$照旧，第二项当作微扰（perturbation）。${V=-\frac{\alpha\hbar c}r}$，$\hat H_0$的能量是${E_n=-\frac{|E_1|}{n^2}}$。

:term[能级]{id="physics.quantum-mechanics.energy-level"}（energy level）是:term[简并]{id="physics.quantum-mechanics.degeneracy"}（degeneracy）的，要先挑状态。这一项里只有$\hat p^2$，不分方向，也不碰:term[自旋]{id="physics.quantum-mechanics.spin"}（spin）。它和$\hat L^2$、$\hat L_z$、$\hat S_z$都:term[对易]{id="physics.quantum-mechanics.commutator"}（commute）。所以$l$、$m_l$、$m_s$都是:term[好量子数]{id="physics.quantum-mechanics.good-quantum-number"}（good quantum number）。

同一个$n$里，这三个数一起，正好把$2n^2$个状态一一分清。所以矩阵已经是对角的，一阶修正就是[在各个状态里求平均](lesson:physics.quantum-mechanics.degenerate-perturbation#thm-degenerate-perturbation)。

要求的是$\expval{p^4}$。硬去求四次导数很麻烦。$\hat p^2$是:term[厄米算符]{id="physics.quantum-mechanics.hermitian-operator"}（Hermitian operator），可以分一个给左边的$\psi$：

$$
\expval{p^4}=\iiint\bigl|\hat p^2\psi\bigr|^2\,\dd^3r .
$$

而$\hat p^2\psi$不用求导就知道。$\psi$是$\hat H_0$的:term[定态]{id="physics.quantum-mechanics.stationary-state"}，所以${\hat p^2\psi=2m_{\mathrm e}(E_n-V)\psi}$。

::anchor{id="thm-relativistic-correction"}
**定理（动能的相对论修正）**　设氢原子的原子核是不动的点电荷，不计自旋，电子处在:term[归一化]{id="physics.quantum-mechanics.normalization"}（normalization）的定态$\frac{u(r)}rY_l^m$里，:term[主量子数]{id="physics.quantum-mechanics.principal-quantum-number"}（principal quantum number）是$n$，能量是$E_n$。规定${\expval{p^4}=\iiint|\hat p^2\psi|^2\,\dd^3r}$。那么微扰$-\frac{\hat p^4}{8m_{\mathrm e}^3c^2}$的一阶修正是${-\frac{E_n^2}{2m_{\mathrm e}c^2}\Bigl(\frac{4n}{l+\frac12}-3\Bigr)}$，也就是${\frac{\alpha^2}{n^2}\Bigl(\frac n{l+\frac12}-\frac34\Bigr)E_n}$。

:::proof
**证明**：把${\hat p^2\psi=2m_{\mathrm e}(E_n-V)\psi}$代进$\expval{p^4}$，

$$
-\frac{\expval{p^4}}{8m_{\mathrm e}^3c^2}=-\frac1{2m_{\mathrm e}c^2}\Bigl(E_n^2-2E_n\expval V+\expval{V^2}\Bigr) .
$$

$\expval V$要$\frac1r$的平均。[氢原子的波函数](lesson:physics.quantum-mechanics.hydrogen-wavefunctions)第 6 题（2）证过${\expval{\frac1r}=\frac1{n^2a_0}}$，所以${\expval V=2E_n}$。那里用的是约化质量（reduced mass），这里换成$m_{\mathrm e}$。

$\expval{V^2}$要$\frac1{r^2}$的平均。[自旋-轨道耦合](lesson:physics.quantum-mechanics.spin-orbit-coupling#thm-inverse-powers)那一节的式子是${\expval{\frac1{r^2}}=\frac1{n^3(l+\frac12)a_0^2}}$，${l=0}$也在内。再用${E_n=-\frac{\alpha\hbar c}{2n^2a_0}}$，

$$
\expval{V^2}=\frac{\alpha^2\hbar^2c^2}{n^3(l+\frac12)a_0^2}=\frac{4n}{l+\frac12}E_n^2 .
$$

括号里合起来是${E_n^2\Bigl(1-4+\frac{4n}{l+\frac12}\Bigr)}$，这就是第一种写法。${|E_n|=\frac{\alpha^2}{2n^2}m_{\mathrm e}c^2}$，拿它换掉一个$E_n$，就是第二种。
:::

读法：每一级都降低，$l$越小，降得越多。$l$小的电子去得了质子近旁，在那里跑得快，相对论的修正就大。

拿 1s 看，括号里是${8-3=5}$，修正约是$-9\times10^{-4}\,\mathrm{eV}$。这不到$13.6\,\mathrm{eV}$的万分之一，当作微扰够弱。

展开式的第三项丢掉了。它约是第二项的$\frac{p^2}{2m_{\mathrm e}^2c^2}$倍。${l\ge1}$时，这只有$\alpha^2$的量级。氢的 2p 算出来是十万分之六。

原点附近，有两件事要小心。

第一，为什么要把$\hat p^2$分到两边？${l=0}$的:term[波函数]{id="physics.quantum-mechanics.wave-function"}（wave function）在原点有尖角，$\hat p^2\psi$在那附近就像$\frac1r$。它的平方积得出来。再对它求两次导数，原点那里却没有意义。

[动量算符](lesson:physics.quantum-mechanics.momentum-operator#def-kinetic-with-corners)那一节见过同样的事。波函数有尖角时，逐段求二阶导数再积分，会把尖角漏掉。这里丢开原点不管，也会漏掉一份。漏掉多少，分到两边又为什么对，见第 5 题。

第二，:term[微扰论]{id="physics.quantum-mechanics.perturbation-theory"}（perturbation theory）的定理要求状态在微扰的定义域里。照字面，$l$是 0 和 1 的状态，都不在$\hat p^4$的定义域里，毛病出在不同的地方。

${l=0}$时，$\hat p^2\psi$在原点没有界。$\hat p^2$作用得上去的函数，在原点都有界，所以第二次就作用不上去。这正是第一件事。

${l=1}$时，$\hat p^2\psi$在原点附近有界。可是再作用一次，得到的函数在那里像$\frac1{r^2}$，平方积不出来。

好在$-\frac{\hat p^4}{8m_{\mathrm e}^3c^2}$只是近似。真正的微扰，是没有展开的整个动能减去$\frac{\hat p^2}{2m_{\mathrm e}}$。动量很大时，它只像$-\frac{\hat p^2}{2m_{\mathrm e}}$，长得没有$p^4$快，这些状态都在它的定义域里。展开只是用来估它的平均。

${l=0}$的电子，在质子近旁动量很大，展开就差一些。1s 的这一项，展开和不展开差不到百分之二。

可是不能只把这一项换成不展开的。别处也丢掉了差不多一样大的一点，方向相反，合起来几乎抵消，后面有数。

### 自旋和轨道的一份

第二样是现成的，就是:term[自旋-轨道耦合]{id="physics.quantum-mechanics.spin-orbit-coupling"}（spin–orbit coupling）。[它的式子](lesson:physics.quantum-mechanics.spin-orbit-coupling#def-spin-orbit)里，因子$\frac12$已经算上了，不要再乘一次。势能来自质子的电场，所以[两级移动的定理](lesson:physics.quantum-mechanics.spin-orbit-coupling#thm-spin-orbit-splitting)能用。

那里的条件照抄：没有外磁场，g 因子（g-factor）取 2，只算一阶。离核极近处，式子要截平。

好的状态用三个数$l$、$j$、$m_j$编号。$j$是:term[总角动量]{id="physics.quantum-mechanics.total-angular-momentum"}（total angular momentum）的编号。${l\ge1}$时，

$$
j=l+\tfrac12:\ \ \frac l2\zeta,\qquad j=l-\tfrac12:\ \ -\frac{l+1}2\zeta,\qquad
\zeta=\frac{\alpha^2|E_1|}{n^3\,l(l+\frac12)(l+1)} .
$$

它和动能的那一项一样大，都是能量的$\alpha^2$倍上下。所以要么都算，要么都不算，只挑一样就错了。

${l=0}$时，$\hat{\vb L}\cdot\hat{\vb S}$总读到 0。照截平的式子算，这一份就是 0。

可是那一节提醒过，这个 0 说明不了原点近旁的事。截平换掉的正是那里，而${l=0}$的电子在那里有不小的概率密度。该在那里发生的事，要另外交代。

### 原点近旁的一份

狄拉克（Paul Dirac）1928 年写出了电子的相对论方程，叫作:term[狄拉克方程]{id="physics.quantum-field-theory.dirac-equation"}（Dirac equation）。把它按$\frac vc$展开，到二次方为止，$\hat H_0$后面跟着三项。头两项就是上面两样。第三项是新的。

::anchor{id="thm-darwin-term"}
**定理（达尔文项）**　设氢原子的原子核是不动的点电荷，电子的速率比光速低得多。狄拉克方程展开到$\frac{v^2}{c^2}$，除了动能的$-\frac{\hat p^4}{8m_{\mathrm e}^3c^2}$和:term[自旋-轨道耦合]{id="physics.quantum-mechanics.spin-orbit-coupling"}（spin–orbit coupling），还有一项，叫作达尔文项（Darwin term）。它在:term[归一化]{id="physics.quantum-mechanics.normalization"}（normalization）的状态$\psi$里的平均是${\frac{\hbar^2e^2}{8m_{\mathrm e}^2c^2\varepsilon_0}|\psi(0)|^2}$。对$\hat H_0$的:term[定态]{id="physics.quantum-mechanics.stationary-state"}（stationary state），${l\ge1}$时它是 0，${l=0}$时它是${\frac{2nE_n^2}{m_{\mathrm e}c^2}=\frac{\alpha^2}n|E_n|}$。

这一项的式子是相对论的结论，这里不证，推导见[狄拉克方程](lesson:physics.quantum-field-theory.dirac-equation#thm-dirac-spin-orbit)。它和自旋-轨道耦合里的因子$\frac12$来历相同，都由狄拉克方程一起给出。

后半句可以核对。${l\ge1}$时，[${\psi(0)=0}$](lesson:physics.quantum-mechanics.hydrogen-wavefunctions#thm-inside-nucleus)，所以是 0。${l=0}$时，[自旋-轨道耦合](lesson:physics.quantum-mechanics.spin-orbit-coupling)第 5 题（4）求出过${|\psi(0)|^2=\frac1{\pi n^3a_0^3}}$。用${\frac{e^2}{\varepsilon_0}=4\pi\alpha\hbar c}$和${\frac\hbar{m_{\mathrm e}c}=\alpha a_0}$，

$$
\frac{\hbar^2e^2}{8m_{\mathrm e}^2c^2\varepsilon_0}\cdot\frac1{\pi n^3a_0^3}=\frac{\alpha^2}{n^3}\cdot\frac{\alpha\hbar c}{2a_0}=\frac{\alpha^2|E_1|}{n^3}=\frac{\alpha^2}n|E_n| .
$$

读法：电子在质子处的概率密度越大，:term[能级]{id="physics.quantum-mechanics.energy-level"}抬得越高。

为什么会有它？常用一幅图像来想。电子的位置，只能定到约${\frac\hbar{m_{\mathrm e}c}\approx3.9\times10^{-13}\,\mathrm m}$，这是:term[玻尔半径]{id="physics.quantum-mechanics.bohr-radius"}的$\alpha$倍。所以它感到的不是一点上的势能，是一小团地方的平均。

拿最简单的一小团来试：以电子为中心、半径$b$的球面。质子到电子的距离是$r$，球面上各点到质子的距离倒数，平均是

$$
\frac12\int_{-1}^1\frac{\dd s}{\sqrt{r^2+b^2-2rbs}}=\frac{r+b-|r-b|}{2rb} .
$$

${r>b}$时它就是$\frac1r$，和没有平均一样。${r<b}$时它是$\frac1b$，不再变大。所以势能只在质子跟前变浅了，别处不动。

${l\ge1}$的电子在那里几乎没有份，能级差不多不受影响。${l=0}$的能级就被抬高：

$$
|\psi(0)|^2\int_0^b\alpha\hbar c\Bigl(\frac1r-\frac1b\Bigr)4\pi r^2\,\dd r=\frac{2\pi}3\alpha\hbar c\,b^2|\psi(0)|^2 .
$$

它和达尔文项的样子一样。取${b\approx0.87\frac\hbar{m_{\mathrm e}c}}$，大小也相等。

这是帮助想象的图，不是推导。$b$该取多少，图像自己说不出来。

边界情况：

- 它不碰:term[自旋]{id="physics.quantum-mechanics.spin"}，只把${l=0}$的能级整个抬高，不把它分开。
- 它不是因为耦合项在${l=0}$时发散，才换上来顶替的。三项本来就都在展开式里，各管各的事。

### 三项加起来

三项都是能量的$\alpha^2$倍上下，要放在一起当作微扰。先问它们有没有共同的好状态。

用$l$、$j$、$m_j$编号的那一组就行。它靠的是$\hat J^2$、$\hat J_z$、$\hat L^2$。动能的一项和$\hat{\vb L}$、$\hat{\vb S}$的每个分量都:term[对易]{id="physics.quantum-mechanics.commutator"}，自然和这三个也对易。耦合的一项，[那一节](lesson:physics.quantum-mechanics.spin-orbit-coupling)查过。

达尔文项只问电子在不在原点，绕原点转一转不变，也不碰:term[自旋]{id="physics.quantum-mechanics.spin"}。所以它和三者也对易。

照字面，它只在一个点上起作用，连定义域都说不上。补救的办法，是换成前面那幅图里的微扰，也就是取过平均的势能减去原来的势能。$b$照那里取。它只看$r$，对易照旧。

它只在质子跟前不是 0，在那里像$\frac1r$。这些状态在原点都有界，乘上它，平方仍积得出来，所以都在它的定义域里。换了以后，${l=0}$的平均只差不到百分之一，${l\ge1}$的仍几乎是 0。

一阶修正是平均。和的平均，等于平均的和。于是三份可以各算各的，再相加。

::anchor{id="thm-fine-structure"}
**定理（三项之和）**　设氢原子的原子核是不动的点电荷，不计它的自旋，没有外场，电子的 g 因子（g-factor）取 2，电子和原子核之间只算静电吸引，不把电磁场也照量子力学来处理。把动能的相对论修正（求平均时，$\hat p^2$左右各分一个）、:term[自旋-轨道耦合]{id="physics.quantum-mechanics.spin-orbit-coupling"}（spin–orbit coupling，离核极近处截平）、达尔文项一起当作微扰，:term[好的零级状态]{id="physics.quantum-mechanics.good-states"}（good zeroth-order states）存在，只算一阶。那么原来能量是$E_n$的状态，能量变成${E_{nj}=E_n\Bigl[1+\frac{\alpha^2}{n^2}\Bigl(\frac n{j+\frac12}-\frac34\Bigr)\Bigr]}$，只看$n$和$j$，不另看$l$。

:::proof
**证明**：三份都以${\Delta_n=\frac{\alpha^2}n|E_n|=\frac{\alpha^2|E_1|}{n^3}}$为单位来写。动能的一份是${-\frac1{l+\frac12}+\frac3{4n}}$，其中$\frac3{4n}$对每个状态一样，先放在一边。

动能和达尔文项的两条定理，都是对$\frac urY_l^m$算的，不计自旋。这里的状态，由一个或两个这样的状态配上自旋，按比例合成。它们的$n$、$l$和径向部分都相同。不同的是$m_l$、$m_s$，自旋一上一下，彼此正交。

合成以后，仍有${\hat p^2\psi=2m_{\mathrm e}(E_n-V)\psi}$，平均里只剩$r$的函数。所以动能的一份还是原来的数。

达尔文项只看原点。${l\ge1}$时，各部分在那里都是 0。${l=0}$时，$m_l$只能是 0，本来就只有一个。所以它也还是原来的数。

现在分三种情形。${l=0}$，这时${j=\frac12}$。动能给$-2$，耦合给 0，达尔文项给$+1$：

$$
-2+0+1=-1=-\frac1{j+\frac12} .
$$

${l\ge1}$，${j=l+\frac12}$。耦合给$\frac l2\zeta$，也就是$\frac1{(2l+1)(l+1)}$：

$$
-\frac2{2l+1}+\frac1{(2l+1)(l+1)}=-\frac{2l+1}{(2l+1)(l+1)}=-\frac1{l+1}=-\frac1{j+\frac12} .
$$

${l\ge1}$，${j=l-\frac12}$。耦合给$-\frac{l+1}2\zeta$，也就是$-\frac1{l(2l+1)}$：

$$
-\frac2{2l+1}-\frac1{l(2l+1)}=-\frac{2l+1}{l(2l+1)}=-\frac1l=-\frac1{j+\frac12} .
$$

三种情形都是同一个式子。添回$\frac3{4n}$，移动是${-\Delta_n\Bigl(\frac1{j+\frac12}-\frac3{4n}\Bigr)}$。把${\Delta_n=-\frac{\alpha^2}nE_n}$代进去，就是要证的。
:::

读法：每一份单独看，都和$l$有关。加起来，$l$只剩下借$j$露面。三样来历不同的东西，合成了一个更简单的结果。

再看高低。$j$最大是${n-\frac12}$，所以${\frac n{j+\frac12}\ge1}$，圆括号里总是正的。$E_n$是负的，所以每一级都比原来低。同一个$n$里，$j$大的降得少，也就高一些。

修正占能量多少？1s 约是$1.3\times10^{-5}$。${n=2}$的两级，约是$1.7\times10^{-5}$和$3.3\times10^{-6}$。[氢原子的能级](lesson:physics.quantum-mechanics.hydrogen-energy-levels)说「约是能量的十万分之一」，就是指它。

$l$为什么会不见？狄拉克方程对点电荷可以准确解出，答案本来就只看$n$和$j$。按$\alpha$展开，头两项正是这个定理。

1s 离$E_1$移动了多少？定理给出的，和狄拉克方程的准确:term[能级]{id="physics.quantum-mechanics.energy-level"}给出的，只差这份移动的十万分之三。可是单看动能一项，展开和不展开就差约百分之一点六。

两个数不矛盾。动能丢掉的一点，几乎正好被别处丢掉的抵消。要是只把动能换成不展开的，另两份照旧，加起来离准确的移动就差近百分之八。所以三项要一起展开到$\alpha^2$，不能只把一项算得更细。

式子其实出现得更早。1916 年，索末菲（Arnold Sommerfeld）手里还没有:term[薛定谔方程]{id="physics.quantum-mechanics.schrodinger-equation"}（Schrödinger equation），也不知道自旋。他让电子沿椭圆轨道跑，用旧的规则挑轨道，再放进相对论。得到的能级，和狄拉克方程的一样。

图像不对，能级怎么会对，见第 6 题。

边界情况：

- 原子核带$Ze$时，能量是氢的$Z^2$倍。$\alpha^2$又换成$Z^2\alpha^2$，再添一个$Z^2$。两样相乘，移动就是氢的$Z^4$倍。
- $Z\alpha$不再远小于 1 时，只算一阶就不够了，见第 6 题。
- 这个定理只管一个电子的原子。钠的 3s、3p 早就不一样高，那里没有「只看$n$、$j$」这回事。

### 分成几级

先说记号。单个电子的状态，例如写成$2p_{3/2}$。前面是$n$，中间的字母是$l$，右下角是$j$。

[角动量的耦合](lesson:physics.quantum-mechanics.adding-angular-momenta#def-term-symbol)里的${}^2\mathrm P_{3/2}$，说的是整个原子。左上角的 2 是:term[自旋]{id="physics.quantum-mechanics.spin"}的重数，不是$n$。氢只有一个电子，它处在$2p_{3/2}$时，整个原子就是${}^2\mathrm P_{3/2}$。外层有两个以上电子时，两种记号一般就对不上了。

::anchor{id="def-fine-structure"}
计入电子的相对论修正和:term[自旋-轨道耦合]{id="physics.quantum-mechanics.spin-orbit-coupling"}（spin–orbit coupling）以后，原子的:term[能级]{id="physics.quantum-mechanics.energy-level"}（energy level）分成靠得很近的几级，谱线也跟着分成靠得很近的几条。这样的分裂叫作:term[精细结构]{id="physics.quantum-mechanics.fine-structure"}（fine structure）。

读法：远看是一级，凑近了看是一小簇。

为什么起这个名字：它是在谱线上先看到的，要很精细的仪器才分得开。钠的两条黄线也是精细结构。

边界情况：氢的${n=1}$只有${j=\frac12}$，它整个降低，却不分开，看不到分裂。可是这份移动和别的级来历相同，算能量时照样要计入。

所以平常说「计入精细结构」，指的是把这些修正都算上，分不分开都一样。对氢，就是那三项。

氢的第$n$级里，$j$从半份取到${n-\frac12}$。一共有$n$个值，所以分成$n$级。

拿${n=2}$来数。$2p_{3/2}$有 4 个状态，单独一级。$2s_{1/2}$有 2 个，$2p_{1/2}$有 2 个，正好重合，在下面。两级相差

$$
\Delta_2\Bigl(1-\frac12\Bigr)=\frac{\alpha^2|E_1|}{16}\approx4.53\times10^{-5}\,\mathrm{eV},
$$

折成频率是$10.95\,\mathrm{GHz}$。[简并微扰论](lesson:physics.quantum-mechanics.degenerate-perturbation)说${n=2}$的几级最多差约$4.5\times10^{-5}\,\mathrm{eV}$，就是这个数。

它和单算自旋-轨道耦合时 2p 的分裂一样大。动能那一项只看$l$，2p 的两级一起移动，间隔不变。

### 还没有完

到这一步，$2s_{1/2}$和$2p_{1/2}$还重合。狄拉克方程的准确解也说它们重合。真实的氢原子里，它们差一点点。

1947 年，兰姆（Willis Lamb）和雷瑟福（Robert Retherford）用微波量出了这个差。这位雷瑟福不是发现原子核的那位。后来更准的值是$1057.8\,\mathrm{MHz}$，常说成约$1058\,\mathrm{MHz}$。

::anchor{id="def-lamb-shift"}
把电磁场也照量子力学来处理，电子和它的作用，使原子的:term[能级]{id="physics.quantum-mechanics.energy-level"}（energy level）偏离狄拉克方程给出的值。这份移动叫作:term[兰姆移位]{id="physics.quantum-mechanics.lamb-shift"}（Lamb shift）。氢原子的$2s_{1/2}$因此比$2p_{1/2}$高约$1057.8\,\mathrm{MHz}$，合$4.37\,\mu\mathrm{eV}$。

读法：没有光的地方，电磁场也在微微起伏，电子躲不开它。

为什么单独起名：它不在上面三项里，也不在狄拉克方程里。要算它，得用:term[量子电动力学]{id="physics.quantum-field-theory.quantum-electrodynamics"}（quantum electrodynamics），见[兰姆移位](lesson:physics.quantum-field-theory.lamb-shift)。

边界情况：它也不只在 2s 上。1s 的更大，别的状态也有一点，${l=0}$的最明显。

还有一样东西一直没有算：质子也有:term[自旋]{id="physics.quantum-mechanics.spin"}，也带磁矩（magnetic dipole moment）。

::anchor{id="def-hyperfine"}
原子核有自旋时，一般也带磁矩。它和电子的作用，使原子的一级再分成靠得更近的几级，叫作:term[超精细结构]{id="physics.quantum-mechanics.hyperfine-structure"}（hyperfine structure）。

读法：:term[精细结构]{id="physics.quantum-mechanics.fine-structure"}的一级，再凑近看，又是一小簇。

为什么小得多：[质子的 g 因子](lesson:physics.quantum-mechanics.spin#def-nuclear-magneton)约 5.59，比电子的大。可是它的单位是核磁子（nuclear magneton），只有:term[玻尔磁子]{id="physics.quantum-mechanics.bohr-magneton"}（Bohr magneton）的$\frac1{1836}$。合起来，质子的磁矩约是电子的$\frac1{660}$。

边界情况：氦-4 的原子核没有自旋，氦-4 的离子就没有超精细结构。

氢的 1s 分成两级。电子和质子的自旋合成:term[三重态]{id="physics.quantum-mechanics.triplet-state"}（triplet state）的高，合成:term[单态]{id="physics.quantum-mechanics.singlet-state"}（singlet state）的低。间隔的式子当已知，质子仍当作不动的点：

$$
\frac23\mu_0\,(g_{\mathrm e}\mu_{\mathrm B})(g_{\mathrm p}\mu_{\mathrm N})\,|\psi(0)|^2 .
$$

把${|\psi(0)|^2=\frac1{\pi a_0^3}}$代进去，得$5.88\,\mu\mathrm{eV}$，约$1.42\,\mathrm{GHz}$，波长 21 厘米。冷氢气发出的那条无线电波，来历就在这里。[角动量的耦合](lesson:physics.quantum-mechanics.adding-angular-momenta)有一道题拿它当例子，那里自旋之间的作用，正是这一项。

质子还有大小，它使${l=0}$的能级再升高极小的一点，这里不算。

几样东西排在一起，都看${n=2}$：

| 是什么 | 大小 | 来历 |
| --- | --- | --- |
| 能量本身 | $3.4\,\mathrm{eV}$ | 动能和静电吸引 |
| 精细结构 | $4.5\times10^{-5}\,\mathrm{eV}$ | 电子的相对论修正和自旋 |
| 兰姆移位 | $4.4\times10^{-6}\,\mathrm{eV}$ | 电磁场也是量子的 |
| 2s 的超精细结构 | $7.3\times10^{-7}\,\mathrm{eV}$ | 质子的磁矩 |

每往下一行，就多看清一样前面略去的东西。

## 几何图像

![四栏能级，高度按同一比例画。第一栏标着玻尔，2s 和 2p 并排在同一高度，一条横的点线从这里往右拉到第四栏。第二栏标着加动能的修正，2p 略微降低，2s 降得多得多，落在最下面。第三栏标着加自旋-轨道耦合，2p 分成两条，2p 3/2 升高一点，2p 1/2 降低一些，2s 不动。第四栏标着加达尔文项，2p 的两条不动，2s 升上来，和 2p 1/2 并排在同一高度。最右边的竖线标出上下两级相差 10.95 GHz](steps.svg)

氢的${n=2}$，三项一项一项地加。纵向都用同一个比例。最上面那条横的点线，是原来的高度。

$l$不同的，先被动能的一项拆散。2p 又被:term[自旋-轨道耦合]{id="physics.quantum-mechanics.spin-orbit-coupling"}拆成两条。最后，达尔文项把 2s 抬上来，正好停在$2p_{1/2}$旁边。

:::anim{component="function-plot"}
range: { x: [-12, 20], y: [0, 1.4] }
functions:
  - expr: "exp(-x^2/(0.0383*T)) + 0.111*exp(-(x+1.08)^2/(0.0383*T)) + 0.022*exp(-(x+4.33)^2/(0.0383*T)) + 0.127*exp(-(x-6.62)^2/(0.0383*T)) + 0.787*exp(-(x-9.87)^2/(0.0383*T))"
    label: |
      温度是$T$时
  - expr: "exp(-x^2/0.1915) + 0.111*exp(-(x+1.08)^2/0.1915) + 0.022*exp(-(x+4.33)^2/0.1915) + 0.127*exp(-(x-6.62)^2/0.1915) + 0.787*exp(-(x-9.87)^2/0.1915)"
    label: |
      冷到$5\,\mathrm K$时
sliders:
  - name: T
    min: 20
    max: 1200
    step: 20
    default: 300
    label: |
      温度$T$（$\mathrm K$）
:::

$\mathrm H_\alpha$的样子，见例 2。横轴（图上写作 x）是频率，从最强的一条量起，单位是$\mathrm{GHz}$。纵轴是光的强弱。

原子在热运动里各跑各的，每条线都被抹宽。冷到$5\,\mathrm K$，五条线都看得出来，两条高，三条矮，最左边的一条几乎贴着横轴。到了室温，只剩两个分不干净的峰。热到约$900\,\mathrm K$，两个峰也并成了一个。

两条曲线只比形状，不比高矮。五条的强弱，照${n=3}$的每个状态上原子一样多来画。

## 例题

### 例 1　反氢的精细结构

反氢（antihydrogen）由反质子和正电子组成。照现有的理论，它的:term[能级]{id="physics.quantum-mechanics.energy-level"}和氢一模一样。

2020 年，欧洲核子研究中心的 ALPHA 合作组量了它的:term[精细结构]{id="physics.quantum-mechanics.fine-structure"}。他们用$121.6\,\mathrm{nm}$的激光，把它从 1s 分别送到$2p_{1/2}$和$2p_{3/2}$。

（1）没有外磁场时，两种光的频率、波长各差多少？哪一种频率高？

（2）1s 自己也降低了。它影响（1）吗？

（3）原子跑来跑去，会把谱线抹宽。氢原子在$300\,\mathrm K$时，这条线宽约$30\,\mathrm{GHz}$，宽度和$\sqrt T$成正比。实验里用磁场关住反氢，关得住的都冷到了$0.5\,\mathrm K$以下。这对分清两种光有什么好处？

取${|E_1|=13.6\,\mathrm{eV}}$，${\alpha=\frac1{137}}$，${h=4.136\times10^{-15}\,\mathrm{eV\cdot s}}$。

**为什么想到这么做**：两种光从同一级出发，到两个不同的末态。频率之差，就是两个末态之差，1s 在哪里不要紧。

**推导**：（1）两级之差是

$$
\frac{\alpha^2|E_1|}{16}=\frac{13.6\,\mathrm{eV}}{137^2\times16}\approx4.53\times10^{-5}\,\mathrm{eV},\qquad
\Delta\nu\approx10.95\,\mathrm{GHz} .
$$

$2p_{3/2}$在上面，所以到它的光频率高。由${\nu=\frac c\lambda}$，波长之差是

$$
\Delta\lambda\approx\frac{\lambda^2}c\Delta\nu=\frac{(1.216\times10^{-7}\,\mathrm m)^2\times1.095\times10^{10}\,\mathrm{Hz}}{3.00\times10^8\,\mathrm{m/s}}\approx5.4\times10^{-13}\,\mathrm m .
$$

也就是$5.4\times10^{-4}\,\mathrm{nm}$，约是波长的二十万分之一。

（2）1s 降低${\frac14\alpha^2|E_1|\approx1.81\times10^{-4}\,\mathrm{eV}}$，是两级之差的四倍。可是两种光都从它出发，两个频率一齐变大同样多，差不变。只看差，看不出 1s 动过。

（3）$0.5\,\mathrm K$时，宽度约是

$$
30\,\mathrm{GHz}\times\sqrt{\frac{0.5}{300}}\approx1.2\,\mathrm{GHz} .
$$

室温下，宽度是两条间隔的近三倍，两条糊成一条。冷下来，宽度只有间隔的九分之一，就分得清清楚楚。

反氢冷到这样，本来是因为磁场关得不牢，热一点的都跑掉了。那里的磁场约$1\,\mathrm T$，能级还要因它再挪。他们把这一份扣掉以后，精细结构和氢的相符，误差约百分之二。在这个精度上，反氢和氢看不出差别。

### 例 2　$\mathrm H_\alpha$为什么是两条

现在回答开头的问题。氢原子从${n=3}$落到${n=2}$，要守一条:term[选择定则]{id="physics.quantum-mechanics.selection-rule"}（selection rule）。它说$l$变化正好 1，$j$变化不超过 1，这里都当已知。

$l$的一条，来历见[原子的辐射跃迁与选择定则](lesson:physics.quantum-mechanics.radiative-transitions)。$j$的一条那里没有讲。它的道理是，这样发光时，光带走的角动量相当于${l=1}$的一份。照[角动量的耦合](lesson:physics.quantum-mechanics.adding-angular-momenta#thm-angular-momentum-addition)，$j$也就至多差 1。

（1）一共有几种频率？

（2）最强的两条，照计算是$3d_{5/2}\to2p_{3/2}$，和$3d_{3/2}\to2p_{1/2}$，这也当已知。它们差多少？

（3）室温下，每条线约有$6\,\mathrm{GHz}$宽。看上去是什么样子？

**为什么想到这么做**：:term[能级]{id="physics.quantum-mechanics.energy-level"}只看$n$、$j$，所以先数$j$，再配对。只要频率之差，就挑一条当起点，别的从它量起，不必算每一级的位置。

**推导**：（1）${n=3}$分成三级，${j=\frac12,\frac32,\frac52}$。${n=2}$分成两级，${j=\frac12,\frac32}$。六种配法里，$\frac52$到$\frac12$变了 2，不许。剩下的五种，都找得到$l$也合规矩的状态。

算各级的间隔。${n=2}$的两级差$10.95\,\mathrm{GHz}$。${n=3}$的单位${\Delta_3=\frac{\alpha^2|E_1|}{27}}$，折成频率是$6.49\,\mathrm{GHz}$。从下往上，两个间隔是

$$
\Delta_3\Bigl(1-\frac12\Bigr)\approx3.24\,\mathrm{GHz},\qquad \Delta_3\Bigl(\frac12-\frac13\Bigr)\approx1.08\,\mathrm{GHz} .
$$

把$\frac52\to\frac32$的频率当作 0，别的从它量起：

| ${n=3}$的$j$ | ${n=2}$的$j$ | 频率（$\mathrm{GHz}$） |
| --- | --- | --- |
| $\frac12$ | $\frac32$ | $-4.33$ |
| $\frac32$ | $\frac32$ | $-1.08$ |
| $\frac52$ | $\frac32$ | 0 |
| $\frac12$ | $\frac12$ | $6.62$ |
| $\frac32$ | $\frac12$ | $9.87$ |

五个数各不相同，所以有五种频率。

（2）最强的两条是第三行和第五行，差$9.87\,\mathrm{GHz}$。折成波长，

$$
\Delta\lambda\approx\frac{\lambda^2}c\Delta\nu=\frac{(6.563\times10^{-7}\,\mathrm m)^2\times9.87\times10^9\,\mathrm{Hz}}{3.00\times10^8\,\mathrm{m/s}}\approx1.42\times10^{-11}\,\mathrm m .
$$

就是$0.0142\,\mathrm{nm}$，和开头的$0.014\,\mathrm{nm}$对上了。

（3）两条差$9.87\,\mathrm{GHz}$，各宽$6\,\mathrm{GHz}$，分得开，却分不干净。另外三条弱，又挤在它们旁边，单独看不出来。所以看上去是两条，中间没有全暗。

开头的两条线，间隔里有两样东西：主要是${n=2}$的分裂，再减去${n=3}$的一点。1887 年，还没有人知道有电子，更没有相对论。那两条线从哪里来，要到四十年以后才说得清楚。

## 常见误区

- 「:term[精细结构]{id="physics.quantum-mechanics.fine-structure"}是相对论效应，所以和:term[自旋]{id="physics.quantum-mechanics.spin"}无关。」不是二选一。三份里就有一份是自旋和轨道的耦合，它和动能的修正一样大。写电子的相对论方程，自旋和 g 因子 2 会一起出来。
- 「$2s_{1/2}$和$2p_{1/2}$重合，说明精细结构没有碰它们。」两级都降了，只是降得一样多。2s 靠的是动能的修正，再由达尔文项抬回来一些。$2p_{1/2}$靠的是动能的修正，再加上自旋和轨道的耦合。
- 「达尔文项是因为:term[自旋-轨道耦合]{id="physics.quantum-mechanics.spin-orbit-coupling"}在${l=0}$时发散，才补上去的。」发散的地方，低速的近似本来就不能用。两项各有各的来历，在狄拉克方程的展开式里并排出现。
