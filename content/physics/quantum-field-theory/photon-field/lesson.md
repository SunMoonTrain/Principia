---
id: physics.quantum-field-theory.photon-field
title: |
  光子场和自发辐射
goal: |
  会把电磁场量子化，算出原子放光的速率正比于光子数加一，由此得到自发辐射的寿命，并说出哪些实验真的非有光子不可。
prerequisites: [physics.quantum-field-theory.scalar-field-quantization, physics.quantum-mechanics.radiative-transitions]
minutes: 116
summary: |
  原子往有$n$个光子的模式里放光，速率正比于$n+1$。
status: reviewed
---

## 这一节要回答的问题

把一个激发的氢原子放进一只漆黑的盒子。没有光照它，没有东西碰它。它处在 2p，平均只过$1.6\,\mathrm{ns}$，就放出一个光子（photon），落到 1s。

量子力学说，定态永远不变，2p 就是定态。那么是谁动了它？

## 讲解

### 光的振子，多了一个方向

[标量场的量子化](lesson:physics.quantum-field-theory.scalar-field-quantization)把一个场拆成许多振子。一架梯子升一档，就多一个粒子。光也是场，照样拆就行。

差别只有一处。:term[标量场]{id="physics.quantum-field-theory.scalar-field"}（scalar field）在每一点是一个数，光的电场还带着方向。这一节只讲方向添出来的事。

先说单位。推导用:term[自然单位]{id="physics.quantum-field-theory.natural-units"}（natural units），${\hbar=c=1}$，电磁学再取${\varepsilon_0=\mu_0=1}$。这时${\alpha=\frac{e^2}{4\pi}\approx\frac1{137}}$，就是:term[精细结构常数]{id="physics.quantum-mechanics.fine-structure-constant"}（fine-structure constant）。

要和旧小节对照的定理，两种单位各写一遍。例题和实验的数，都换回国际单位。

电场记作$\boldsymbol{\mathcal E}$，$E$留给能量。电场、磁场合起来有六个分量，彼此牵着，不好直接当坐标。改用矢势（vector potential）$\vb A$。没有电荷时，[库仑规范](lesson:physics.electromagnetism.gauge-potentials#thm-coulomb-gauge)（Coulomb gauge）可以取标势是 0，只剩

$$
\nabla\cdot\vb A=0,\qquad \boldsymbol{\mathcal E}=-\dot{\vb A},\qquad \vb B=\nabla\times\vb A .
$$

把$\vb A$拆成平面波。含$e^{i\vb k\cdot\vb x}$的那一份，系数是矢量$\vb A_{\vb k}$。${\nabla\cdot\vb A=0}$就成了${\vb k\cdot\vb A_{\vb k}=0}$。空间有三个方向，沿着$\vb k$的那一个没有了，剩下两个。

::anchor{id="def-photon-mode"}
没有电荷的电磁场放在边长$L$、对边相接的箱子里，取库仑规范。给每个波矢${\vb k\ne0}$选定两个单位矢量$\vb e_{\vb k1}$、$\vb e_{\vb k2}$，它们都垂直于$\vb k$，也互相垂直，$-\vb k$用同一对。$\vb A$里随$e^{i\vb k\cdot\vb x}$变、沿$\vb e_{\vb k\lambda}$方向的一份，叫作光的一个模式（mode），${\lambda=1,2}$说的是偏振（polarization）。

读法：说定往哪边走、波长多长，再说定电场沿哪条线抖。

为什么只有两种：沿着$\vb k$抖的一份，散度不是 0，规范不许。换个办法也看得出，没有电荷时${\nabla\cdot\boldsymbol{\mathcal E}=0}$，光的电场本来就是横的。

边界情况：${\vb k=0}$是处处均匀的场，不是波，拿掉不算。那一对单位矢量可以绕$\vb k$转着另取，模式换了名字，还是两个。

拿一个具体的$\vb k$看。光沿$z$轴走，$\vb A$的$z$分量必须是 0。剩下$x$、$y$两个分量，各是一种偏振。

[数空腔里的模式](lesson:physics.thermal-physics.blackbody-radiation#thm-cavity-modes)时乘的那个 2，就是这两种。那里数的是驻波，这里换成行波，一共有多少个不变。

这一对也可以合成${\frac1{\sqrt2}(\vb e_{\vb k1}\pm i\vb e_{\vb k2})}$。那是:term[圆偏振]{id="physics.optics.circular-polarization"}（circular polarization）的两种，电场转着圈，[原子的辐射跃迁](lesson:physics.quantum-mechanics.radiative-transitions)里见过。

[电磁场的拉格朗日量](lesson:physics.analytical-mechanics.field-lagrangian)（Lagrangian）是下面这个，那一节第 8 题用过：

$$
L=\frac12\int\bigl(|\boldsymbol{\mathcal E}|^2-|\vb B|^2\bigr)\,\dd^3x .
$$

把沿$\vb e_{\vb k\lambda}$的分量记作$A_{\vb k\lambda}$，电场给出$|\dot A_{\vb k\lambda}|^2$。取旋度，每个平面波多出一个$i\vb k\times$。$\vb e_{\vb k\lambda}$垂直于$\vb k$，叉乘只把长度变成$|\vb k|$倍，两种偏振的仍旧互相垂直。所以两种偏振没有交叉的项，各成一份

$$
\frac12\sum_{\vb k}\bigl(|\dot A_{\vb k\lambda}|^2-|\vb k|^2|A_{\vb k\lambda}|^2\bigr) .
$$

标量场里管海绵有多硬的$m^2$那一项，这里没有。所以这正是${m=0}$的标量场。光就是两份没有质量的标量场，加上两个方向。

::anchor{id="thm-photon-oscillators"}
**定理（光也是一堆振子）**　没有电荷的电磁场取库仑规范，放在体积$V$、对边相接的箱子里，去掉${\vb k=0}$，$A_{\vb k\lambda}$和它的动量照:term[量子场]{id="physics.quantum-field-theory.quantum-field"}（quantum field）的规矩取对易关系。那么每个模式有一对算符，${\comm{\hat a_{\vb k\lambda}}{\hat a_{\vb k'\lambda'}^\dagger}=\delta_{\vb k\vb k'}\delta_{\lambda\lambda'}}$，两个$\hat a$之间对易，${\hat H=\sum_{\vb k,\lambda}\omega_k\bigl(\hat a_{\vb k\lambda}^\dagger\hat a_{\vb k\lambda}+\frac12\bigr)}$，${\omega_k=|\vb k|}$。补回单位，是${\hat H=\sum_{\vb k,\lambda}\hbar\omega_k\bigl(\hat a_{\vb k\lambda}^\dagger\hat a_{\vb k\lambda}+\frac12\bigr)}$，${\omega_k=c|\vb k|}$。

:::proof
**证明**：$\vb A$是实的，$\pm\vb k$用同一对单位矢量，所以${\hat A_{-\vb k\lambda}=\hat A_{\vb k\lambda}^\dagger}$，和标量场一样。每个$\lambda$的拉格朗日量，就是${m=0}$的标量场的。

[标量场的拆法](lesson:physics.quantum-field-theory.scalar-field-quantization#thm-field-oscillators)于是逐字照搬。那里${m=0}$时只有${\vb k=0}$出毛病，这里已经去掉。不同$\lambda$的坐标和动量本来就对易。
:::

读法：朝一个方向走的一种波长，有两架梯子，偏振各一架。

电场也写得出来。照标量场的展开，$\boldsymbol{\mathcal E}$等于$-\dot{\vb A}$，在${t=0}$时

$$
\hat{\boldsymbol{\mathcal E}}(\vb x)=i\sum_{\vb k,\lambda}\varepsilon_k\,\vb e_{\vb k\lambda}\bigl(\hat a_{\vb k\lambda}e^{i\vb k\cdot\vb x}-\hat a_{\vb k\lambda}^\dagger e^{-i\vb k\cdot\vb x}\bigr),\qquad \varepsilon_k=\sqrt{\frac{\omega_k}{2V}} .
$$

国际单位里，${\varepsilon_k=\sqrt{\frac{\hbar\omega_k}{2\varepsilon_0V}}}$。后面处处要用它，它是一把尺子，说的是一份光子牵着多强的电场。验一验单位：$\varepsilon_0$乘电场的平方，是能量除以体积，对得上。箱子越大，一份摊得越薄，$\varepsilon_k$越小。

### 一份，就是一个光子

一档的能量是$\omega_k$，动量呢？平移对称给出的动量，每个偏振各算各的，仍是[标量场的那条](lesson:physics.quantum-field-theory.scalar-field-quantization#thm-field-momentum)：一档带$\vb k$。

::anchor{id="def-photon-quantum"}
光的一个模式$(\vb k,\lambda)$的振子，每升一档添上的那一份:term[场的量子]{id="physics.quantum-field-theory.field-quantum"}（quantum of the field），就是一个光子。它的能量是$\omega_k$，动量是$\vb k$，偏振是$\vb e_{\vb k\lambda}$。补回单位，是$\hbar\omega_k$和$\hbar\vb k$。

读法：光子不是装在光里的小球，它是光的一架梯子多升了一档。

为什么这样就算数：1905 年起，能量$h\nu$、动量$\frac h\lambda$是[单独加进来的假设](lesson:physics.quantum-mechanics.photons#def-photon)。现在两样都由振子算出来了。${E=|\vb p|}$，所以质量是 0。

边界情况：一份只在一个模式上时，它铺满整个箱子，说不出在哪里。

先升哪架梯子，结果都一样。所以光子是[玻色子](lesson:physics.quantum-field-theory.scalar-field-quantization#thm-quanta-bosons)（boson），道理和标量场的一样。

光子还有自旋（spin）。:term[圆偏振]{id="physics.optics.circular-polarization"}的一份，顺着运动方向的自旋是$\pm\hbar$，没有 0 那一种。少的正是被规范去掉的第三个方向。这里只说不证，要用转动不变去算。

自旋是 1 的粒子，本该有三种。有质量的可以停下来，停下来就分不出哪个方向特别，三种缺不得。光子停不下来，才少得了一种。

### 漆黑的盒子里，电场是多少

盒子里一个光子也没有，每架梯子都在最低一级，这是光的:term[真空]{id="physics.quantum-field-theory.vacuum"}（vacuum）。去量电场，会读到 0 吗？

$\hat{\boldsymbol{\mathcal E}}$的每一项，不是取走一份，就是添上一份。所以读数的平均是 0。平方的平均却不是：先添一份，再取走它，又回到原处。每个模式留下一份

$$
\mel0{\hat{\boldsymbol{\mathcal E}}^2}0=\sum_{\vb k,\lambda}\varepsilon_k^2 .
$$

代个数看看。一只边长$1\,\mathrm{\mu m}$的理想盒子，只看波长$550\,\mathrm{nm}$的一个模式，${\varepsilon_k\approx1.4\times10^5\,\mathrm{V/m}}$。干燥的空气约$3\times10^6\,\mathrm{V/m}$就打火花，这已经是它的二十分之一。

[原子的辐射跃迁](lesson:physics.quantum-mechanics.radiative-transitions)那一节说，没有光时电场「并不老老实实地等于 0」，说的就是这件事。要当心字面。真空这个状态并不随时间变。散开的是读数，同样的盒子准备许多只，各量一次，读数有正有负。

模式没有尽头，全部加起来是无穷大。能量里的$\frac12\omega_k$也一样。它们什么时候要紧，留给[真空的能量和卡西米尔力](lesson:physics.quantum-field-theory.casimir-effect)。

### 让原子和光碰面

现在把原子和光写进同一个能量：

$$
\hat H=\hat H_{\text{原子}}+\hat H_{\text{光}}+\hat W,\qquad \hat W=-\hat{\vb d}\cdot\hat{\boldsymbol{\mathcal E}}(0) .
$$

原子放在原点。$\hat W$还是[电偶极近似](lesson:physics.quantum-mechanics.radiative-transitions#def-electric-dipole-approximation)（electric dipole approximation），$\hat{\vb d}$是原子的电偶极矩。只改了一处：电场从前是外面给定的函数，现在是算符，自己也在状态里。

近似略去了什么，先交代。原子里各处的电场不完全一样，磁场的力也没有算。氢的 2p 到 1s 这条线上，两样单独引起的跃迁，速率不到它的千分之一。原子大小和波长差不多时，这样写就不行了。

开头的问题，这时已经看得出一半。「2p，没有光子」只是前两项的定态。它经过$\hat W$，就掺进「1s，一个光子」，所以不是整个$\hat H$的定态。

[定态那一节](lesson:physics.quantum-mechanics.stationary-states)、[氢原子的能级](lesson:physics.quantum-mechanics.hydrogen-energy-levels)都没有算错。那里的方程只写了原子，漏了光。

掺得多快？先看一个模式，拿最小的数试。

电场里有$\hat a$，也有$\hat a^\dagger$。模式里一个光子也没有时，$\hat a$得 0，只剩$\hat a^\dagger$，它给出 1 个光子，系数是 1。所以吸收不成，放光却行。

里面已有 1 个时，取走它的系数是 1，再添一个的系数是$\sqrt2$。平方以后，吸收 1 份，放光 2 份。里面有 2 个时，吸收 2 份，放光 3 份。规律露出来了：放光总比吸收多 1 份。

::anchor{id="thm-n-plus-one"}
**定理（吸收看$n$，放光看${n+1}$）**　原子的$\ket1$、$\ket2$是互相正交、归一化的本征态，${E_2-E_1=\omega>0}$，${\vb d_{21}=\mel2{\hat{\vb d}}1}$，光对原子的作用合乎电偶极近似。模式$(\vb k,\lambda)$里正好有$n$个光子，单位矢量$\vb e_{\vb k\lambda}$取实的，记${g^2=\varepsilon_k^2\,|\vb d_{21}\cdot\vb e_{\vb k\lambda}|^2}$。那么从「$\ket1$，$n$个」到「$\ket2$，${n-1}$个」，$\hat W$的矩阵元的模平方是$g^2n$，从「$\ket2$，$n$个」到「$\ket1$，${n+1}$个」，是$g^2(n+1)$。两种情形里，别的模式的光子数都不变。

:::proof
**证明**：$\hat{\boldsymbol{\mathcal E}}(0)$里，改动这个模式的只有它自己的两项。由[加一减一的系数](lesson:physics.quantum-mechanics.second-quantization#thm-boson-ladder)，${\hat a\ket n=\sqrt n\,\ket{n-1}}$，${\hat a^\dagger\ket n=\sqrt{n+1}\,\ket{n+1}}$。

再乘上原子那一半。${\vb d_{12}\cdot\vb e}$和${\vb d_{21}\cdot\vb e}$互为共轭，模相同。取模的平方就是结论。别的模式的项，改的是别的模式里的个数，和这里的末态正交，不出力。
:::

读法：里面已有$n$个，往里放就有${n+1}$份力气，往外取只有$n$份。

${n+1}$拆成两半看。$n$那一半跟着照来的光走，就是受激辐射（stimulated emission）。1 那一半谁也不靠，没有光也在，就是自发辐射（spontaneous emission）。

受激放出的光子为什么和照来的一模一样？旧账在[三种过程](lesson:physics.quantum-mechanics.radiative-transitions#def-stimulated-emission)那里。答案只有一句话：同一架梯子升了一档。

方向、频率、偏振都是这架梯子的，步子就是这个振子的步子。梯子上也没有「原来的$n$个」和「新来的一个」之分，数得出的只有${n+1}$。

单独一个模式，末态只有一个，概率会来回变，说不上速率。要有速率，得让一片频率、各个方向的模式一起来，再用[黄金规则](lesson:physics.quantum-mechanics.fermi-golden-rule#thm-golden-rule)（Fermi's golden rule）。

设照来的光朝各个方向、各种偏振一样多，频率连成一片。原子的频率附近，每个模式平均有$\bar n$个光子。

一个模式出的力是$g^2(n+1)$，对$n$是一次的。个数忽多忽少，取平均以后只留下$g^2(\bar n+1)$，起伏有多大都不要紧。黄金规则只用到原子频率附近的模式，那里的$\bar n$几乎不变，可以提到求和外面。

剩下的求和，和一个光子也没有时一样，总数记作$A$。那么

$$
\text{放光的速率}=A(\bar n+1),\qquad \text{吸收的速率}=A\bar n .
$$

不用热平衡，受激和自发之比就是$\bar n$。[爱因斯坦系数的关系](lesson:physics.quantum-mechanics.radiative-transitions#thm-einstein-relations)给出的，也是这个比。

那个 1 还守着热平衡。上去的和落下的一样多，要${N_1\bar n=N_2(\bar n+1)}$，$N_1$、$N_2$是两级上的原子数。$\frac{N_1}{N_2}$是$e^{\hbar\omega/\kB T}$时，正好解出普朗克的$\bar n$。那一节拿普朗克定律当已知，倒推出自发辐射，这里的 1 却是对易关系给的。

### 没有光时，那一份有多大

剩下$A$自己。末态是落下来的原子，加上一个朝某方向、有某种偏振的光子。每个末态的矩阵元已经有了，只差去数末态。

::anchor{id="thm-spontaneous-emission"}
**定理（自发辐射的速率）**　原子四周空旷，没有光子，处在归一化的本征态$\ket2$，$\ket1$是比它低${\omega>0}$的另一个本征态，放出的光合乎电偶极近似，算出的速率远小于$\omega$。那么放出一个光子、落到$\ket1$的速率是${A=\frac{\omega^3|\vb d_{21}|^2}{3\pi}}$。其中朝单位矢量$\uv k$附近立体角$\dd\Omega$里去的，两种偏振合起来占${\frac{\omega^3}{8\pi^2}\bigl(|\vb d_{21}|^2-|\uv k\cdot\vb d_{21}|^2\bigr)\dd\Omega}$。补回单位，${A=\frac{\omega^3|\vb d_{21}|^2}{3\pi\varepsilon_0\hbar c^3}}$，$\omega$是角频率。

:::proof
**证明**：第一步，数末态。箱子里$\vb k$的小块$\dd^3k$中，每种偏振有${\frac{V\dd^3k}{(2\pi)^3}}$个模式，见[标量场的量子化](lesson:physics.quantum-field-theory.scalar-field-quantization#def-continuum-normalization)。光子的能量是${|\vb k|}$，所以朝$\dd\Omega$里去的，每单位能量有

$$
g_{\dd\Omega}(\omega)=\frac{V\omega^2}{(2\pi)^3}\,\dd\Omega .
$$

对整个球面积分，是${\frac{V\omega^2}{2\pi^2}}$，和[态密度](lesson:physics.thermal-physics.density-of-states#def-density-of-states)（density of states）的老结果一样。

第二步，一个方向、一种偏振。矩阵元的模平方是上一条定理里${n=0}$的$g^2$。由黄金规则，

$$
2\pi\cdot\frac{\omega}{2V}\,|\vb d_{21}\cdot\vb e_{\vb k\lambda}|^2\cdot\frac{V\omega^2}{(2\pi)^3}\,\dd\Omega=\frac{\omega^3}{8\pi^2}\,|\vb d_{21}\cdot\vb e_{\vb k\lambda}|^2\,\dd\Omega .
$$

箱子的体积约掉了。

第三步，两种偏振相加。两个偏振的方向和$\uv k$两两垂直，合成一副直角坐标。$\vb d_{21}$在三个方向上的分量，模平方加起来是$|\vb d_{21}|^2$。所以

$$
\sum_{\lambda=1,2}|\vb d_{21}\cdot\vb e_{\vb k\lambda}|^2=|\vb d_{21}|^2-|\uv k\cdot\vb d_{21}|^2 .
$$

第四步，对方向积分。$\uv k$朝各个方向转一遍，$|\uv k\cdot\vb d_{21}|^2$的平均是$\frac13|\vb d_{21}|^2$，留下三分之二：

$$
A=\frac{\omega^3}{8\pi^2}\cdot4\pi\cdot\frac23|\vb d_{21}|^2=\frac{\omega^3|\vb d_{21}|^2}{3\pi} .
$$

各个方向是[一组一组的末态](lesson:physics.quantum-mechanics.fermi-golden-rule#thm-golden-rule-groups)，速率可以相加。光子能量越高，末态越密，照字面不合黄金规则的条件（1）。[那里](lesson:physics.quantum-mechanics.fermi-golden-rule#def-golden-rule-window)说明了为什么照样能用。
:::

读法：三个$\omega$各有来历。两个来自路多，频率越高，能去的模式越密。一个来自光子自己，频率越高，一份的电场越强。

$\vb d_{21}$是实矢量时，设光的方向和它成$\theta$角，那边的光就正比于$\sin^2\theta$。顺着$\vb d_{21}$一点也没有，横着最强。[天线](lesson:physics.electromagnetism.dipole-radiation#thm-dipole-power)也是这样。

只有一个电子时，${\hat{\vb d}=-e\hat{\vb r}}$。用$\alpha$写，更好记，补回单位只要再除以$c^2$：

$$
A=\frac{4\alpha}3\,\omega^3\,|\vb r_{21}|^2 .
$$

边界情况：四周有板、有空腔时，光能去的模式变了，第一步就得重数。模式少了，原子就等得更久，[原子的辐射跃迁](lesson:physics.quantum-mechanics.radiative-transitions)第 8 题讲过一个真的实验。所以寿命不全是原子自己的事，四周的空间也有份。

误差有多大：黄金规则要的窗口，靠$\frac A\omega$很小才开得出来。氢的 2p，这个比只有亿分之几。相对论的修正约是$\alpha^2$，十万分之几。

国际单位的那个式子，和[原来的定理](lesson:physics.quantum-mechanics.radiative-transitions#thm-spontaneous-rate)一字不差，走的路却不同。那里照爱因斯坦的办法，借了温度，借了普朗克定律（Planck's law），由热平衡去推。这里只有一个原子，一只空盒子，没有温度。那一节的「这一步这里只指出，不算」，算完了。

1927 年，狄拉克（Paul Dirac）头一个这样算。他把光当作一堆量子的振子，去推原子，爱因斯坦的几个系数就一起出来了。量子场论是从这里开始的。

[黄金规则那一节](lesson:physics.quantum-mechanics.fermi-golden-rule)也说，原子放光要把光也算进来，那时还做不到。现在开头的问题可以答全：

- 「2p，没有光子」本来就不是整个系统的定态。
- 和它能量差不多的「1s，一个光子」多得数不清，往哪边飞的都有。

为什么掺进去就回不来？各份光子的频率略有高低，相位转得有快有慢。刚掺进去时步子一致，过一会儿就散了。要回到「2p，没有光子」，各份的振幅得加在一起，步子一散，加起来几乎全抵消。

四周空旷时，频率连成一片，散了的步子再也凑不齐。只出不回，这就是[指数衰变](lesson:physics.quantum-mechanics.fermi-golden-rule#thm-exponential-decay)。

所以谁也没有来碰它。是我们从前写漏了一项，把一个会变的状态当成了定态。

常听人说，是:term[真空]{id="physics.quantum-field-theory.vacuum"}的抖动把原子推了下来。这句话对几分，第 8 题去算。

原子还可以放出一个光子，再自己收回来。这不改变它在哪一级，却会把能级挪动一点，见[兰姆移位](lesson:physics.quantum-field-theory.lamb-shift)。

### 怎样的状态，像一列经典的波

电台的电波里，电场老老实实地一起一落。可是光子数说定的状态，不论有几个，电场的平均都是 0。

[标量场那一节](lesson:physics.quantum-field-theory.scalar-field-quantization)第 2 题已经露了一手：0 份和 1 份各半的叠加，平均反而是一列往前走的波。要紧的是差一份的两部分，相位说得定。

把这个想法做到底。电场里取走一份的那一半是$\hat a$。要是有一种状态，取走一个光子以后还是它自己，那么$\hat a$就可以当一个数来看，电场就成了经典的波。

::anchor{id="def-coherent-state"}
光的一个模式里，满足${\hat a\ket\alpha=\alpha\ket\alpha}$的归一化状态$\ket\alpha$，叫作:term[相干态]{id="physics.quantum-field-theory.coherent-state"}（coherent state），$\alpha$是任意一个复数。

读法：取走一个光子，状态不变，只多乘一个数。（这里的$\alpha$不是$\frac1{137}$。）

为什么这样定义：经典的波，挡掉一点点，剩下的还是原来的样子。这个式子把这句话写到了一个光子。

边界情况：${\alpha=0}$就是:term[真空]{id="physics.quantum-field-theory.vacuum"}，它也算。正好有 1 个光子的状态不算，取走一个就空了。

::anchor{id="thm-coherent-state"}
**定理（相干态的样子）**　光的一个模式，角频率是$\omega$，别的模式里都没有光子。对每个复数$\alpha$，相干态不计整个的相位只有一个，是${\ket\alpha=e^{-|\alpha|^2/2}\sum_{n\ge0}\frac{\alpha^n}{\sqrt{n!}}\ket n}$。它有三条性质：（1）光子数服从平均是$|\alpha|^2$的泊松分布（Poisson distribution），（2）没有电荷时，过了时间$t$，它是参数为$\alpha e^{-i\omega t}$的相干态，不计整个的相位，（3）这个模式的电场，平均是一列振幅为$2\varepsilon_k|\alpha|$的行波，在每一处读数的方差都和真空里一样。

:::proof
**证明**：设${\ket\alpha=\sum c_n\ket n}$。${\hat a\ket\alpha=\alpha\ket\alpha}$逐项比较，得${\sqrt{n+1}\,c_{n+1}=\alpha c_n}$，所以${c_n=\frac{\alpha^n}{\sqrt{n!}}c_0}$。归一化要${|c_0|^2e^{|\alpha|^2}=1}$，这就定下了状态。

（1）有$n$个的概率是${|c_n|^2=e^{-|\alpha|^2}\frac{|\alpha|^{2n}}{n!}}$，正是[泊松分布](lesson:math.probability.poisson-distribution#def-poisson-distribution)。

（2）过了$t$，$\ket n$多乘$e^{-in\omega t}$，另有一个共同的相位。它和$\alpha^n$合成$(\alpha e^{-i\omega t})^n$。

（3）沿$\vb e_{\vb k\lambda}$的电场是${\hat{\mathcal E}=i\varepsilon_k(\hat au-\hat a^\dagger u^*)}$，${u=e^{i\vb k\cdot\vb x}}$。求平均时，$\hat a$往右作用，换成$\alpha$。$\hat a^\dagger$往左作用，换成$\alpha^*$。于是

$$
\expval{\hat{\mathcal E}}=i\varepsilon_k(\alpha u-\alpha^*u^*)=-2\varepsilon_k\Im(\alpha u) .
$$

$\alpha$照（2）转，这就是一列行波，振幅是$2\varepsilon_k|\alpha|$。再看平方，把$\hat a\hat a^\dagger$写成${\hat a^\dagger\hat a+1}$：

$$
\expval{\hat{\mathcal E}^2}=\expval{\hat{\mathcal E}}^2+\varepsilon_k^2 .
$$

多出的$\varepsilon_k^2$来自那个 1，和$\alpha$无关。真空里也是它。
:::

读法：$|\alpha|$管波有多高，$\alpha$的辐角管波走到哪一步。抖动总是真空的那么一点，不随波变大。

平均有$\bar n$个光子时，波高是抖动的$2\sqrt{\bar n}$倍。电台的电波，边长一个波长的方块里就有几十亿个，抖动就看不见了，剩下的是麦克斯韦的波。

光子数却说不定。平均 4 个时，正好数到 4 个的机会只有约$0.20$，一个也没有的机会还有约$0.018$。个数的标准差是$\sqrt{\bar n}$，光越强，相对的起伏越小。所以强的激光照在探测器上，看着又稳又匀。

相位和个数，只能顾一头。个数说死的状态，电场的步子完全说不定。步子说得准的，个数就散开。

$|\alpha|$很小时，只留头两项，${\ket\alpha\approx\ket0+\alpha\ket1}$，就是那个 0 份和 1 份的叠加。它是相干态的开头。

稳稳振荡的电流，在没有别的来往时，送出的就是相干态。激光远远超过起振的门槛时，光也近似是它，只是相位会慢慢漂走。这两句这里只说不证。

### 哪些实验，真的要光子

探测器响了一下，是不是就证明光是一份一份的？光电效应算不算证据？先别急着答，第 5 题去判。

最好找一件经典的波绝对做不到的事。拿一块半透镜，两个出口各放一只探测器，数两边同时响的次数。

::anchor{id="thm-classical-coincidence"}
**定理（经典的波，同时响有个下限）**　一次一次地开门看光，每次来的是一列经典的波，能量是$w$，各次可以不同，平均不为 0。半透镜按固定的比例把它分到两边，两只探测器各自响的概率正比于自己分到的能量，都很小，$w$说定以后两边互不相干。一次开门里，左边响、右边响、两边都响的概率记作$p_1$、$p_2$、$p_{12}$。那么${p_{12}\ge p_1p_2}$，各次的$w$都相同时取等号。

:::proof
**证明**：能量说定时，两边响的概率是$aw$和$bw$，都响的是$abw^2$。$a$、$b$是常数，各次一样。对各次开门取平均，${p_1p_2=ab\expval w^2}$，${p_{12}=ab\expval{w^2}}$。方差${\expval{w^2}-\expval w^2}$不会是负的。
:::

读法：经典的波到了镜子，两边总都有份。波忽强忽弱，两边只会更爱一起响。

换成光子再算。半透镜把一个模式的光分成两路，照[半透镜的换法](lesson:physics.quantum-mechanics.second-quantization)（那一节例 1），两个出口的湮灭算符是

$$
\hat b_1=\tfrac1{\sqrt2}(\hat a+\hat v),\qquad \hat b_2=\tfrac1{\sqrt2}(\hat a-\hat v) .
$$

$\hat a$管照来的光。$\hat v$管另一个入口，那里空着，$\hat v$作用上去得 0。

::anchor{id="thm-photon-coincidence"}
**定理（光子同时响的次数）**　每次开门，来的光都在同一个模式里，$n$是光子数，半透镜对半分，另一个入口没有光子。探测器取走一个光子就响一下，概率很小，正比于$\hat b_i^\dagger\hat b_i$的平均，两边都响的正比于$\hat b_1^\dagger\hat b_2^\dagger\hat b_2\hat b_1$的平均。那么${\frac{p_{12}}{p_1p_2}=\frac{\expval{n(n-1)}}{\expval n^2}}$。来的是:term[相干态]{id="physics.quantum-field-theory.coherent-state"}$\ket\alpha$时，两个出口各是一个相干态，参数都是$\frac\alpha{\sqrt2}$，两边的光子数互不相干。

:::proof
**证明**：${\hat b_2\hat b_1=\frac12(\hat a^2-\hat v^2)}$，$\hat v$那一项得 0。所以${p_{12}\propto\frac14\expval{\hat a^\dagger\hat a^\dagger\hat a\hat a}}$。两边各自响的，都正比于$\frac12\expval{\hat a^\dagger\hat a}$。在$\ket n$里连取两个，长度的平方是$n(n-1)$，相除就是第一条。

照来的是相干态时，$\hat b_1$、$\hat b_2$作用上去，都是乘上$\frac\alpha{\sqrt2}$。把状态按两个出口的光子数展开，照单个模式那样逐项比较。同时满足这两条的只有一个，不计整个的相位。它就是两个出口各一个相干态的乘积。
:::

读法：要两边都响，得有两个光子可取。先取走一个，再取时只剩${n-1}$个。

| 照来的光 | $\dfrac{p_{12}}{p_1p_2}$ |
| --- | --- |
| 正好 1 个光子 | 0 |
| 正好$n$个光子 | $1-\frac1n$ |
| 相干态 | 1 |
| 经典的波 | 不小于 1 |

比 1 小，经典的波就怎么也凑不出来。这才是非有光子不可的地方。

1986 年，格朗吉耶（Philippe Grangier）、罗歇（Gérard Roger）和阿斯佩（Alain Aspect）做到了。他们用的是单个原子放出的光子，量到的比远在 1 以下，数留给第 4 题。

同一个光源，再接一台干涉仪，条纹照样清清楚楚。一个光子过半透镜，要么这边响，要么那边响，从不劈成两半。可是没有人去问它走哪边时，两条路都算数。

## 几何图像

![左右两幅图。左图里波矢 k 水平朝右，单位矢量 e1 竖直朝上，e2 在原点画成带点的小圆，指向纸外。蓝色的箭头 d 从原点往右上方去，和 k 的夹角是 θ。从 d 的尖端引一条水平虚线到 e1 轴，轴旁一段绿色竖线标着 d sin θ，下面写着只有绿色的一段使得上劲。右图里蓝色箭头 d 竖直朝上，绿色的曲线围成左右两瓣，像躺着的 8 字，两边标着最强，顺着 d 的上方标着朝这边没有光，下面写着曲线离中心多远那边就有多强](two-polarizations.svg)

左图把$\vb e_{\vb k1}$选在$\vb d$和$\vb k$的平面里。这时$\vb e_{\vb k2}$那种偏振分不到光，$\vb e_{\vb k1}$那种占全部。右图是合起来的$\sin^2\theta$。绕着$\vb d$转一圈，就是空间里的样子，像一只没有洞的面包圈。

![三幅并排的图，竖轴都是电场，横轴是时间。第一幅是真空，一条水平线在 0 上，上下各有一条浅蓝色的窄带。第二幅是正好 1 个光子，也是 0 上的水平线，浅蓝色的带比第一幅宽。第三幅是相干态，平均 4 个光子，线是一起一伏的波，浅蓝色的带跟着它起伏，上下的宽度和真空的一样](three-states.svg)

同一处的电场，随时间怎样变。粗线是平均，浅色的带是读数的标准差。1 个光子不是一列小小的波，它只让抖动变大，是:term[真空]{id="physics.quantum-field-theory.vacuum"}的$\sqrt3$倍。:term[相干态]{id="physics.quantum-field-theory.coherent-state"}才有波，抖动却和真空一样。

## 例题

### 例 1　一个数定下的寿命

氢的 2p 放一次光，要等一两纳秒。可是它放出的光，抖一下只要$4\times10^{-16}$秒。为什么要等这么多下？只用$\alpha$和电子的质量$m$，写出氢的 2p 放光的速率，再换成秒。

已知玻尔半径（Bohr radius）${a=\frac1{\alpha m}}$，2p 比 1s 高${\frac38\alpha^2m}$，${|\vb r_{21}|^2=\frac{2^{15}}{3^{10}}a^2}$。最后一个数就是[那里算过的](lesson:physics.quantum-mechanics.radiative-transitions)${(0.745a)^2}$。原子核当作不动。

**为什么想到这么做**：在:term[自然单位]{id="physics.quantum-field-theory.natural-units"}里，速率和质量是同一种单位。氢原子里只有$m$一把尺子，所以答案一定是$m$乘一个只含$\alpha$的数。这个数有多小，就是要等多久。

**推导**：代进${A=\frac{4\alpha}3\omega^3|\vb r_{21}|^2}$，

$$
A=\frac{4\alpha}3\cdot\Bigl(\frac38\alpha^2m\Bigr)^3\cdot\frac{2^{15}}{3^{10}}\cdot\frac1{\alpha^2m^2}=\Bigl(\frac23\Bigr)^8\alpha^5m .
$$

$\alpha$的五次方是这样来的：频率给六次，矩阵元倒扣两次，再加上耦合的一次。

换回去。${mc^2=0.5110\,\mathrm{MeV}}$，${\alpha^5=2.069\times10^{-11}}$，

$$
A=0.03902\times2.069\times10^{-11}\times0.5110\,\mathrm{MeV}\approx4.13\times10^{-13}\,\mathrm{MeV} .
$$

除以${\hbar=6.582\times10^{-22}\,\mathrm{MeV\cdot s}}$，得${A\approx6.27\times10^8\,\mathrm{s^{-1}}}$，寿命约$1.595\,\mathrm{ns}$。把原子核也在动算进去，是$1.596\,\mathrm{ns}$。

1966 年，比克尔和古德曼（Bickel、Goodman）让高速的氢离子穿过一层薄箔，出来时有的带着激发的电子。一路飞，一路暗下去，由暗下去的快慢就读出寿命。他们量到$1.600\,\mathrm{ns}$，误差$0.004$，算的和量的对得上。

再拿它和频率比：

$$
\frac A\omega=\Bigl(\frac23\Bigr)^8\cdot\frac83\,\alpha^3\approx0.10\,\alpha^3\approx4\times10^{-8} .
$$

所以要等那么多下，是因为$\alpha$小，而且要乘三次。

假如电荷大到 10 倍，$\alpha$就大到 100 倍。照这个式子粗估，2p 放的光只抖约四下就散了，谱线的宽是频率的百分之四。真的氢，这个数是亿分之四。谱线这样细，靠的是电磁作用很弱。

### 例 2　把激光调暗，够不够

:term[量子密钥分发]{id="physics.quantum-information.quantum-key-distribution"}（quantum key distribution）要求一个脉冲只带一个光子。带了两个，偷听的人就能扣下一个，不留痕迹（怎样防，见[量子密钥分发](lesson:physics.quantum-information.quantum-key-distribution#def-decoy-state)）。实际做的时候，早年常常是把激光调暗，平均每个脉冲只有$0.1$个光子。

（1）不空的脉冲里，有几成带着两个以上？（2）调到平均$0.01$个，好多少，代价是什么？（3）换成单个原子放出的光子呢？脉冲当作:term[相干态]{id="physics.quantum-field-theory.coherent-state"}。

**为什么想到这么做**：相干态的光子数是泊松分布，空的、一个的、更多的，概率都写得出来。

**推导**：（1）空的占${e^{-0.1}\approx0.9048}$，一个的占${0.1\,e^{-0.1}\approx0.0905}$，剩下的是两个以上：

$$
\frac{1-0.9048-0.0905}{1-0.9048}\approx\frac{0.00468}{0.0952}\approx4.9\% .
$$

（2）平均很小时，这个比约是平均数的一半，所以降到约$0.5\%$。代价是 99% 的脉冲都空着，密钥来得极慢。

（3）一个原子放完一个光子，就落了下去，要重新激发，才放得出第二个。所以一次激发至多一个，不必靠调暗。

单靠调暗，两个一起来的变少，一个单独来的也变少，安全要拿速度去换。一个原子放光，却生来就是一个一个的。

## 常见误区

- 「光子放出来以前，已经藏在原子里。」原子里没有光子。$\hat a^\dagger$让光的一架梯子升一档，光子是这一下才有的。原子少掉的是能量。
- 「有光照着时，就只剩受激辐射。」${n+1}$里的 1 一直都在。光很强时，它只是相对显得小。照来的光不管的那些模式，也各有自己的 1。
- 「:term[真空]{id="physics.quantum-field-theory.vacuum"}里电场在抖，拿个好天线就能收出能量来。」盒子和里面的东西都不动时，真空已经是最低的一级。没有更低的地方可去，一点也取不出来。
