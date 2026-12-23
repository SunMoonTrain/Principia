---
id: physics.quantum-mechanics.atoms
title: |
  多电子原子与元素周期表
goal: |
  会按壳层的填充规律写出原子的电子组态，并解释元素周期表的结构。
prerequisites: [physics.quantum-mechanics.identical-particles, physics.quantum-mechanics.hydrogen-wavefunctions, physics.electromagnetism.gauss-law]
minutes: 114
summary: |
  中心场近似里电子按支壳层填；$n$相同时，多半$l$小的低。
status: reviewed
---

## 这一节要回答的问题

氖（neon）有 10 个电子，钠有 11 个，只差一个。从氖原子拿走一个电子，要$21.6\,\mathrm{eV}$。从钠原子拿走一个，只要$5.1\,\mathrm{eV}$。

氖几乎什么也不和它化合。钠掉进水里，反应猛烈，常常起火。

钠的原子核还多带一份正电，照说该把电子拉得更紧。只多一个电子，怎么差得这么多？

## 讲解

### 每个电子各走各的

原子核带$+Ze$，外面有$N$个电子。中性原子里${N=Z}$。核比电子重得多，当它不动，长度就用:term[玻尔半径]{id="physics.quantum-mechanics.bohr-radius"}（Bohr radius）$a_0$来量。先只算静电作用，磁的作用和相对论的修正都不计。

能量里，每个电子有一份动能、一份核的吸引。每两个电子之间，还有一份排斥$\frac{e^2}{4\pi\varepsilon_0|\vb r_i-\vb r_j|}$。难就难在排斥：第 1 个电子受多大的力，要看第 2 个在哪里。氖有 10 个电子，:term[波函数]{id="physics.quantum-mechanics.wave-function"}（wave function）要管 30 个坐标，写不出现成的解。

办法是把排斥换成平均的。别的电子当作一团铺开的电荷。一个电子只感到这团云整个的排斥，不去追问每个电子在哪里。

::anchor{id="def-central-field-approximation"}
设原子核不动，外面有$N$个电子，各自在同一个:term[中心势]{id="physics.quantum-mechanics.central-potential"}（central potential）$V(r)$里。$V$是核的吸引，加上其余${N-1}$个电子的电荷云的排斥，排斥已经对各个方向取了平均。整个原子的状态，写成由这些单电子:term[定态]{id="physics.quantum-mechanics.stationary-state"}（stationary state）排出的:term[斯莱特行列式]{id="physics.quantum-mechanics.slater-determinant"}（Slater determinant），或者单电子能量之和相同的几个这样的行列式的:term[叠加]{id="physics.quantum-mechanics.superposition"}（superposition）。这种近似叫作:term[中心场近似]{id="physics.quantum-mechanics.central-field-approximation"}（central field approximation）。

读法：电子之间只剩两件事相干。它们一起造出$V$，它们又都守:term[泡利不相容原理]{id="physics.quantum-mechanics.pauli-exclusion-principle"}（Pauli exclusion principle）。

为什么取只看$r$的势能：这样，[中心势](lesson:physics.quantum-mechanics.central-potentials)里学的都能用。单个电子的定态写成$\frac{u(r)}rY_l^m$，再配上:term[自旋]{id="physics.quantum-mechanics.spin"}（spin）朝上或朝下。编号借用氢原子的，[${n=n_r+l+1}$](lesson:physics.quantum-mechanics.hydrogen-energy-levels#def-principal-quantum-number)，$n_r$是$u$的:term[节点]{id="physics.quantum-mechanics.node"}（node）数。$n$、$l$相同，只有$m$和自旋不同的，[能量也相同](lesson:physics.quantum-mechanics.central-potentials#thm-m-degeneracy)。

单个电子的这种定态，不连自旋，就是:term[原子轨道]{id="physics.quantum-mechanics.atomic-orbital"}（atomic orbital）。[氢原子的波函数](lesson:physics.quantum-mechanics.hydrogen-wavefunctions#def-atomic-orbital)说，原子里有好几个电子时，它是近似，近似的就是把排斥换成$V(r)$这一步。所以在多电子原子里，说一个电子在哪个轨道上，是中心场近似里的话。

上面说能量也相同，那条定理对$V$有要求：在${r>0}$处分段连续，$rV$在原点附近能写成收敛的幂级数。点电荷的吸引，加上由这些波函数算出的电荷云，做得到这两条，这里当已知。

丢掉的是电子的躲让。真实的排斥看两个电子的距离，一个在左边时，另一个多半在右边。平均以后，就只看各自离核多远了。

误差有多大，拿氦来看。两个电子放进同一个函数，[最好也只算得$-77.9\,\mathrm{eV}$](lesson:physics.quantum-mechanics.variational-method)，实测是$-79.0\,\mathrm{eV}$。差$1.1\,\mathrm{eV}$，只占总能量的 1.4%，却和化学反应里的能量变化差不多大。所以它擅长说电子怎样排，不擅长把能量算到零点几电子伏。

边界情况：

- 只有一个电子时，没有别的云，它就是准确的。
- 每个电子的「其余」不一样，各自的$V$其实略有不同。这里当成同一个。
- 云不圆的时候，对方向取平均又是一层近似。
- 很重的原子里，相对论的修正不小。金原子最内层的电子，速率超过光速的一半。

### 算到前后对得上

$V$要由别的电子的云算出来。云由:term[波函数]{id="physics.quantum-mechanics.wave-function"}算出来，波函数又要先有$V$才解得出。1928 年前后，哈特里（Douglas Hartree）让两头互相凑。

::anchor{id="def-self-consistent-field"}
先说定哪些单电子状态有电子占着，再猜一个$V$。由$V$解出这些状态的波函数，由波函数算出新的$V$，这样来回地做。做到再算一遍，$V$的变化小得可以不计，这时的$V$叫作自洽场（self-consistent field）。

读法：电子照着$V$排好以后，造出来的正好还是这个$V$。

为什么要它：$V$里没有可以随意调的数，核电荷和占法定了，它就由计算定。每一轮要在$V$里找能量，用的就是[哈特里的打靶法](lesson:physics.quantum-mechanics.oscillator-series)，见那一节例 2。

边界情况：占法不同，收出来的$V$也不同。所以自洽场不会自己告诉我们该占哪些状态，要把几种占法的总能量拿来比。

哈特里起初没有计入对调变号，后来福克（Vladimir Fock）和斯莱特（John Slater）补上了。这一节里写着「本站算过」的数，用的是补上以后的一种简化算法。

### 内层把核挡住多少

设其余电子的云是圆的。以核为心、半径$r$作一个球面，电场（electric field）在面上处处沿半径，大小同是$E$。平均有$q(r)$个别的电子在球面里面，[高斯定律](lesson:physics.electromagnetism.gauss-law#thm-gauss-law)（Gauss's law）给出

$$
E\cdot4\pi r^2=\frac{[Z-q(r)]e}{\varepsilon_0} .
$$

所以在$r$处的电子，受的拉力和一个电荷是$[Z-q(r)]e$的点电荷给的一样。被球面圈进去的云，像全在中心，替核挡掉一份吸引。球面外的云不使劲。

把无穷远处的势能取作 0，两头就看得清楚。

- 离核很远，别的${N-1}$个电子全圈在里面。这时$V$像${-\frac{(Z-N+1)e^2}{4\pi\varepsilon_0r}}$。中性原子里${N=Z}$，电子走到这么远，只感到一个$+e$，和氢原子里一样。
- 离核很近，一个也没有圈进来，拉力就是整个核的。这时$V$像${-\frac{Ze^2}{4\pi\varepsilon_0r}+C}$。$C$是整团云在中心处的排斥势能，是正的常数。它不使劲，却把里面各级的能量一起抬高。

写出一个具体的$V$，把两头验一遍，是第 5 题。

::anchor{id="def-screening"}
原子里，其余电子的负电荷抵消掉核的一部分吸引，使一个电子受的拉力弱于电荷为$Ze$的核单独给它的。这叫作:term[屏蔽]{id="physics.quantum-mechanics.screening"}（screening）。

读法：挡在里面的电子越多，外面感到的核就越弱。

为什么说「挡在里面的」：上面看到，球面外的圆的云在里面不使劲。边界情况：挡掉几份不是一个定数，电子走到哪里，就挡掉那里的$q(r)$份。

各种原子放在一起比，最好有一个数，说出总的来说挡得怎样。

::anchor{id="def-effective-nuclear-charge"}
设从:term[基态]{id="physics.quantum-mechanics.ground-state"}（ground state）的中性原子或正离子里，拿走一个:term[主量子数]{id="physics.quantum-mechanics.principal-quantum-number"}（principal quantum number）是$n$的电子，最少要能量$I$。使${I=13.6\,\mathrm{eV}\times\frac{Z_{\text{eff}}^2}{n^2}}$成立的正数$Z_{\text{eff}}$，叫作这个电子的:term[有效核电荷]{id="physics.quantum-mechanics.effective-nuclear-charge"}（effective nuclear charge）。

读法：把这个电子当成类氢离子（hydrogen-like ion）里的，仍在第$n$级。核要带几份$e$，拿走它才正好费这么多？

为什么这样定义：核带$+Ze$、外面只有一个电子时，:term[能级]{id="physics.quantum-mechanics.energy-level"}（energy level）是${-13.6\,\mathrm{eV}\times\frac{Z^2}{n^2}}$，见[玻尔模型](lesson:physics.quantum-mechanics.bohr-model)第 4 题。除掉$n$的那一份影响，剩下的就是核露出来多少。

边界情况有两个：

- 它是由能量折算出来的一个等效的数，中心并没有这么多电荷。
- 折算的办法不同，数就不同。氦照这里算是 1.34。[变分法](lesson:physics.quantum-mechanics.variational-method)里的 1.69，是使总能量最低的参数，两个数不能混用。

### 第三个电子为什么在 2s

[全同粒子](lesson:physics.quantum-mechanics.identical-particles)说，锂的第三个电子进不了 1s，最低的空位在 2s。氢原子里 2s 和 2p 一样高，锂里为什么是 2s？

先看实测。以拿走这个电子为 0，锂的 2s 在$-5.39\,\mathrm{eV}$，2p 在$-3.54\,\mathrm{eV}$。氢的两个都在$-3.40\,\mathrm{eV}$。锂的 2p 几乎和氢的一样高，2s 却低了一大截。

锂核带$+3e$，两个 1s 电子大多在离核$a_0$以内。第三个电子在它们外面，感到的是$+e$，和氢一样。钻到里面，感到的拉力就大起来，最多到$+3e$。

谁钻得进去？原点附近$u$像$r^{l+1}$。$l$越大，它在那里越贴近 0。所以$l$小的，在里面的机会大。

拿氢的状态来算，离核在$a_0$以内的机会，2s 是 3.4%，2p 只有 0.37%。2s 去得多，能量就低得多。

::anchor{id="thm-penetration"}
**经验规则（钻入，penetration）**　在多电子原子里，$n$相同的单电子状态，多半是:term[角量子数]{id="physics.quantum-mechanics.azimuthal-quantum-number"}（azimuthal quantum number）$l$小的能量低，因为它在内层里面的机会多，被:term[屏蔽]{id="physics.quantum-mechanics.screening"}得少。

读法：同是第$n$级，要看谁常到核跟前去。

先后要分清。[氢原子的波函数](lesson:physics.quantum-mechanics.hydrogen-wavefunctions)例 2 说过：先是钻得进去，能量才低，然后整个状态才收拢。

边界情况：$l$大的几个，差别可以小到几乎看不出。钠的 3d，和氢的只差$0.01\,\mathrm{eV}$。$n$不同时，次序还会交错。钾原子里，最外层的电子在 4s 是$-4.3\,\mathrm{eV}$，在 3d 只有$-1.7\,\mathrm{eV}$。

所以两件事各管各的。:term[泡利不相容原理]{id="physics.quantum-mechanics.pauli-exclusion-principle"}把第三个电子赶出 1s。赶出来以后去 2s 而不去 2p，是静电的吸引定的。

### 壳层和组态

::anchor{id="def-electron-shell"}
在:term[中心场近似]{id="physics.quantum-mechanics.central-field-approximation"}里，:term[主量子数]{id="physics.quantum-mechanics.principal-quantum-number"}$n$相同的全部单电子状态，合起来叫作一个:term[壳层]{id="physics.quantum-mechanics.electron-shell"}（electron shell）。其中$l$也相同的，叫作一个支壳层（subshell），用$n$加[光谱学的字母](lesson:physics.quantum-mechanics.hydrogen-energy-levels#def-spectroscopic-letters)记作 1s、2s、2p 等。一个支壳层有${2(2l+1)}$个状态，:term[自旋]{id="physics.quantum-mechanics.spin"}的两种已经算在内，所以至多放这么多个电子。

| 支壳层 | $l$ | 至多放几个 |
| --- | --- | --- |
| s | 0 | 2 |
| p | 1 | 6 |
| d | 2 | 10 |
| f | 3 | 14 |

读法：$m$有$2l+1$种，每种配上自旋朝上、朝下，一个状态放一个电子。

为什么分得比$n$细：一个支壳层里的状态共用一个$u$，能量相同。$l$不同，能量就分开了。边界情况：壳层是一批状态，不是有内外两道边的球壳。2s 的云就有一小份在 1s 的云里面。

::anchor{id="def-electron-configuration"}
在中心场近似里，写明原子的每个支壳层各有几个电子，叫作这个原子的:term[电子组态]{id="physics.quantum-mechanics.electron-configuration"}（electron configuration）。个数写在支壳层记号的右上角，空着的不写。

例如碳是$1s^22s^22p^2$，念作「1s 二，2s 二，2p 二」。钠是$1s^22s^22p^63s^1$，前 10 个和氖一样，常简写成$[\mathrm{Ne}]3s^1$。

为什么这样记：[占据数](lesson:physics.quantum-mechanics.identical-particles#thm-occupation-numbers)（occupation number）定下状态，不必说哪个电子在哪里。同一个支壳层里的能量相同，先合起来记一个总数。

边界情况有两个：

- 组态一般还定不下状态。钠的 3s 电子，自旋朝上朝下，组态都是$[\mathrm{Ne}]3s^1$。
- 电子互相躲让，真实的状态是许多个行列式的:term[叠加]{id="physics.quantum-mechanics.superposition"}，一般不只含一个组态。写出来的，是其中最主要的一个。

### 放满的支壳层

::anchor{id="thm-filled-subshell"}
**定理（满的:term[支壳层]{id="physics.quantum-mechanics.electron-shell"}）**　设原子的状态是一个:term[斯莱特行列式]{id="physics.quantum-mechanics.slater-determinant"}$\Psi$，由同一个:term[中心势]{id="physics.quantum-mechanics.central-potential"}里互相正交、:term[归一化]{id="physics.quantum-mechanics.normalization"}（normalization）的单电子状态$\frac{u(r)}rY_l^m$配上:term[自旋]{id="physics.quantum-mechanics.spin"}朝上或朝下排成，其中某个支壳层的$2(2l+1)$个状态全都占着。那么：（1）这个支壳层的概率密度加起来只和$r$有关；（2）求$\hat{\vb L}\Psi$、$\hat{\vb S}\Psi$时，这个支壳层的那几份加起来是 0。$\hat{\vb L}$、$\hat{\vb S}$是全部电子的轨道角动量和自旋之和。

:::proof
**证明**：（1）各个状态互相正交，算概率密度时交叉的项积出来是 0，剩下各个状态的$|\psi|^2$相加。[球谐函数](lesson:math.pde.spherical-harmonics)第 8 题（3）给出${\sum_m|Y_l^m|^2=\frac{2l+1}{4\pi}}$，和方向无关。两种自旋各一份，合起来是

$$
2\cdot\frac{2l+1}{4\pi}\,\frac{|u(r)|^2}{r^2} .
$$

（2）取$\hat{\vb L}$、$\hat{\vb S}$的任一个分量，它是每个电子各一份之和${\hat O=\sum_i\hat o_i}$。作用在行列式上，得到许多个行列式相加，每个里有一列$\psi_j$换成了$\hat o\psi_j$。

$\hat o$不改变$l$和$u$。所以$\psi_j$在满的支壳层里时，$\hat o\psi_j$仍由这个支壳层的状态组合成。组合里不是$\psi_j$的，行列式里已经有同样的一列，两列相同就是 0。剩下的是$\mel{\psi_j}{\hat o}{\psi_j}\,\Psi$。

最后对支壳层里的$j$相加。$\hat o$取$z$分量时，各个$m$两两抵消，自旋朝上和朝下也抵消。

$\hat o$取另外两个分量时，它由:term[升降算符]{id="physics.quantum-mechanics.ladder-operators"}（ladder operators）组成，会把$m$或自旋换掉。所以每个$\mel{\psi_j}{\hat o}{\psi_j}$都是 0。
:::

读法：满的支壳层是圆的，也不带角动量。算整个原子的$L$、$S$，只看没放满的就行。

状态是几个行列式的:term[叠加]{id="physics.quantum-mechanics.superposition"}时，只要这个支壳层在每一个里都放满，两条照样成立。第（2）条对每个行列式成立，加起来也成立。第（1）条要多算交叉的项，它们只由两个行列式里不同的那些状态拼成，不同的都在这个支壳层的外面。

每个支壳层都放满时，$\hat{\vb L}\Psi$、$\hat{\vb S}\Psi$的每个分量都是 0。所以量总的轨道角动量、总的自旋、总的角动量，都必定读到 0。磁矩的:term[算符]{id="physics.quantum-mechanics.operator"}（operator）是${-\frac{\mu_{\mathrm B}}\hbar(\hat{\vb L}+g_{\mathrm e}\hat{\vb S})}$，作用上去也是 0。

这就补上了[自旋](lesson:physics.quantum-mechanics.spin)那一节的已知。银有 47 个电子，光谱定出的:term[组态]{id="physics.quantum-mechanics.electron-configuration"}是

$$
1s^22s^22p^63s^23p^63d^{10}4s^24p^64d^{10}5s^1 .
$$

前面九个支壳层都是满的，共 46 个电子，角动量和磁矩都是 0。剩下的一个在 5s，${l=0}$。所以银原子束分成两条，全靠这个电子的自旋。

边界情况：满的支壳层里，每个电子仍有自己的$l$，抵消的是总和。没有放满的，几份角动量加得出的$L$、$S$，也不都许可，因为整个状态还要[对调变号](lesson:physics.quantum-mechanics.identical-particles#def-symmetric-wavefunction)。两个电子都在 1s 时，$S$就只能是 0。碳的$2p^2$有哪几种，见第 6 题。

[光谱记号](lesson:physics.quantum-mechanics.adding-angular-momenta#def-term-symbol)（term symbol）在那里只写到${L=3}$的 F。再大就接着写 G、H、I，跳过 J。

### 先填哪个

元素一个接一个往下排，核电荷每次加 1，电子也多一个。多出的电子去哪个:term[支壳层]{id="physics.quantum-mechanics.electron-shell"}？把光谱定出的:term[电子组态]{id="physics.quantum-mechanics.electron-configuration"}排在一起，看得出一条次序。

::anchor{id="def-madelung-rule"}
**经验规则（马德隆规则，Madelung rule）**　中性原子处在:term[基态]{id="physics.quantum-mechanics.ground-state"}时，电子大多依次放进 1s、2s、2p、3s、3p、4s、3d、4p、5s、4d、5p、6s、4f、5d、6p、7s、5f、6d、7p。次序是$n+l$小的在先，$n+l$相同时$n$小的在先。

读法：3d 的${n+l=5}$，4s 的是 4，所以 4s 在前。4p 的也是 5，排在 3d 后面。

为什么要它：一条规则就能写出大部分元素的组态。例如铁有 26 个电子，照次序放，得$[\mathrm{Ar}]3d^64s^2$。

它是归纳出来的，不是定理。有三点要说清。

- 有例外，约二十种。铬是$[\mathrm{Ar}]3d^54s^1$，铜是$[\mathrm{Ar}]3d^{10}4s^1$，钯是$[\mathrm{Kr}]4d^{10}$，5s 一个也没有。上面的银也是。
- 3d 和 4s 谁低，随核电荷变，没有一个总成立的次序。
- 说了算的是整个原子的总能量，不是哪个单电子的:term[能级]{id="physics.quantum-mechanics.energy-level"}（energy level）低。

第二点有现成的实验。下面三种都是 18 个电子的内层，外加一个电子。把这一个放在 3d，再放在 4s，看能量差多少：

| | 核电荷 | 3d 比 4s |
| --- | --- | --- |
| $\mathrm K$ | 19 | 高$2.7\,\mathrm{eV}$ |
| $\mathrm{Ca^+}$ | 20 | 高$1.7\,\mathrm{eV}$ |
| $\mathrm{Sc^{2+}}$ | 21 | 低$3.2\,\mathrm{eV}$ |

核电荷小时，${l=2}$的离心项（centrifugal term）把 3d 挡在内层外面。核电荷大到一定程度，它就整个收进去，能量一下子降得很快。

那么钪原子为什么是$[\mathrm{Ar}]3d^14s^2$，不是三个都在 3d？3d 收得紧，几个电子挤在里面，互相排斥得厉害。4s 的云在外面，放两个在那里，总能量反而低。本站算过铁，4s 的平均离核约是 3d 的 3 倍。

所以「先填谁」和「先失去谁」是两个问题。先填谁，是从一种元素到下一种，核电荷也在变。先失去谁，核电荷不变，只是电子少了。

铁变成$\mathrm{Fe^{2+}}$，失去的是两个 4s 电子，剩下$[\mathrm{Ar}]3d^6$。电子少了，剩下的被核拉得更紧，3d 降得更多，位置就更稳。第四行从钪到锌都是这样，先丢 4s 的。

### 自旋先尽量同向

氮的$2p^3$有三个电子，三个$m$，两种:term[自旋]{id="physics.quantum-mechanics.spin"}，占法很多。能量最低的是哪一种？

::anchor{id="thm-hunds-rule"}
**经验规则（洪德第一定则，Hund's first rule）**　设原子的:term[基态]{id="physics.quantum-mechanics.ground-state"}:term[组态]{id="physics.quantum-mechanics.electron-configuration"}已经知道，其中只有一个:term[支壳层]{id="physics.quantum-mechanics.electron-shell"}没有放满。这个组态的各种许可的状态里，:term[总自旋]{id="physics.quantum-mechanics.total-spin"}（total spin）$S$最大的能量最低。

读法：电子先分头占不同的空间状态，自旋尽量排成同向。p 支壳层的头三个能同向，氮的$S$是$\frac32$。第四个再来，就只好和其中一个待在同一个空间状态里，自旋相反。

来源是静电加上对调变号，不是磁力。两个 p 电子的自旋合成${S=1}$时，空间部分反对称，两个不会在同一点。两个空间状态取定时，排斥能比合成${S=0}$时少[两份交换能](lesson:physics.quantum-mechanics.identical-particles#def-exchange-energy)（exchange energy）。

常见的讲法到此为止：「同向的离得远，所以排斥小。」这只说对了一半，因为:term[波函数]{id="physics.quantum-mechanics.wave-function"}并不是取定的。对碳、氧这样的原子，较准的计算说，自旋同向时，这些电子还会一起往里收。能量低，主要来自核的吸引变强，它们之间的排斥反倒常常更大。

边界情况：

- 只管最低的一组。别的几组谁高谁低，它不说。
- :term[激发态]{id="physics.quantum-mechanics.excited-state"}（excited state）的组态，它有时会错。
- 它也不是定理。1925 年前后，洪德（Friedrich Hund）由光谱归纳出来，另外还有两条管$L$和$J$，这里不用。

### 周期表就是这样排出来的

元素周期表（periodic table）的轮廓见下面的第一幅图。每一行从一个新的 s :term[支壳层]{id="physics.quantum-mechanics.electron-shell"}开头，到 p 支壳层放满为止。第 1 行没有 1p，1s 放满就完了。

中间插进哪些支壳层，看马德隆规则。所以各行的长度是

$$
2,\quad 2+6,\quad 2+6,\quad 2+10+6,\quad 2+10+6,\quad 2+14+10+6,\quad 2+14+10+6 .
$$

也就是 2、8、8、18、18、32、32。

::anchor{id="def-periodic-blocks"}
照填充次序，把最后放进的支壳层是 s、p、d、f 的元素，各归成一块，叫作周期表的 s 区、p 区、d 区、f 区（block）。行的末尾，1s 放满的氦和 p 支壳层放满的氖、氩、氪、氙、氡，叫作稀有气体（noble gas）。

读法：看一种元素在哪一块，就知道照次序最后放进的电子，$l$是几。

为什么这样分：一列里的元素，最外面的支壳层大多同类，电子的个数也相同，只是$n$不同。它们的性质因此大多相近。锂、钠、钾都是外面孤零零一个 s 电子，都容易失去它。

边界情况：

- 分区照的是规则，例外的元素仍归在原来的格子里。钯没有 5s 电子，它还在第 5 行的 d 区。
- 氦的电子像 s 区的，性质却像 p 区末尾的，习惯上放在右边。
- 氢也在第一列，也只有一个 s 电子。可是它的 1s 离核近，拿走要$13.6\,\mathrm{eV}$，性质不像锂和钠。
- 第 7 行末尾的 Og 只造出过几个原子，它的化学性质还没有量过。

再看拿走一个电子要的能量，也就是:term[电离能]{id="physics.quantum-mechanics.ionization-energy"}（ionization energy），见下面的第三幅图。

沿一行往右，它大体升高。同一个壳层里的电子离核差不多远，互相只挡得住一小部分。核电荷每加 1，各个电子都多感到一截。

中间有两处回落。硼比铍低，因为铍的 2s 满了，硼的第五个电子要去高一些的 2p。

氧比氮低，因为氮的三个 p 电子分头占着，:term[自旋]{id="physics.quantum-mechanics.spin"}同向。氧的第四个得和其中一个挤在同一个空间状态里，排斥多出一截。

现在回答开头的问题。氖的最后一个电子在 2p，和它同壳层的都挡不好核，它被拉得很紧。钠多出一个电子，${n=2}$的壳层已经满了，它只能去 3s。

3s 大半在外面，里面 10 个电子几乎全挡在它和核之间。核虽然多带一份电，它感到的却比氖的外层电子弱得多。壳层高了一层，:term[屏蔽]{id="physics.quantum-mechanics.screening"}又好了许多，两样合起来，见例 1。

氖也不容易收下一个电子。多出的要去 3s，而中性的氖放在那里，远处看去电荷是 0，抓不住它。拿走难，添上也难，所以氖几乎不和别的东西化合。

## 几何图像

![周期表的轮廓，一共 7 行，左边写着行号 1 到 7，右边写着每行几格，依次是 2、8、8、18、18、32、32。最左两列是蓝色的 s 区，写着 1s 到 7s，第一列的元素是 H、Li、Na、K、Rb、Cs、Fr。中间十列是橙色的 d 区，在第 4 到 7 行，写着 3d、4d、5d、6d。右边六列是绿色的 p 区，在第 2 到 7 行，写着 2p 到 7p，最右一列的元素是 Ne、Ar、Kr、Xe、Rn、Og。右上角单独一格蓝色的 He，旁边写着 1s。下面另有两行紫色的 f 区，每行 14 格，写着 4f 和 5f，旁边注明插在第 6 行、第 7 行。一条紫色的粗线从第 6、7 行的 s 区和 d 区之间一直通到 f 区的左边](table.svg)

每一格是一种元素，格子里只写了每行头尾的两个。从左到右、从上到下，填的:term[支壳层]{id="physics.quantum-mechanics.electron-shell"}就照马德隆规则的次序走。粗线处插进 f 区的 14 格，第 6、7 行才够 32 格。

f 区和 d 区在哪一格分界，各种表画得不一样，有的把 d 区的第一格也画到下面去。

:::anim{component="function-plot"}
range: { x: [0, 9], y: [0, 3.2] }
functions:
  - expr: "1 + 2*exp(-5.375*x)*(1 + 5.375*x + (5.375*x)^2/2)"
    label: |
      在这个距离上感到的净电荷，以$e$为单位
  - expr: "10*x^2*(1 - x/2)^2*exp(-x)/2"
    label: |
      氢的 2s 的$D$，放大 10 倍
  - expr: "10*x^4*exp(-x)/24"
    label: |
      氢的 2p 的$D$，放大 10 倍
:::

这是锂。横轴是到核的距离，以$a_0$为单位，图上写作 x，纵轴写作 y。第一条曲线从 3 降到 1，是核的$+3e$被两个 1s 电子挡过以后的净电荷。两个 1s 电子的云，取了变分法里的样子，每个的核电荷参数是 2.69。

另外两条是氢的:term[径向概率密度]{id="physics.quantum-mechanics.radial-probability-density"}（radial probability density），单位是$\frac1{a_0}$，用来看谁进得去。离核在$a_0$以内，净电荷明显比 1 大，2s 在那里有一个小峰，2p 的曲线低得多。锂自己的 2s 还会再往里收一些，图上没有画。

![氢到钙 20 种元素的第一电离能，纵轴从 0 到 25 多一点，单位 eV，相邻两点用线连起来。氦 24.6 最高，锂 5.4 陡然落下，往右大体升到氖 21.6，钠 5.1 又陡然落下，往右大体升到氩 15.8，钾 4.3 再落下。硼、氧、铝、硫四处是空心的圆圈，都比左边的一种低一点。三条竖的虚线在氦和锂、氖和钠、氩和钾之间，把元素分成第 1 到第 4 行](ionization.svg)

这是实测的:term[电离能]{id="physics.quantum-mechanics.ionization-energy"}。竖的虚线隔开周期表的各行，每过一条，就落下一大截。空心的圆圈是行中间回落的地方。第 3 行的铝和硫，理由和第 2 行的硼和氧一样。

## 例题

### 例 1　氖和钠差在哪里

从氖拿走一个电子要$21.6\,\mathrm{eV}$，从钠要$5.14\,\mathrm{eV}$。锂是$5.39\,\mathrm{eV}$，钾是$4.34\,\mathrm{eV}$。求这四种原子最外面的电子的:term[有效核电荷]{id="physics.quantum-mechanics.effective-nuclear-charge"}。氖的:term[电离能]{id="physics.quantum-mechanics.ionization-energy"}是钠的 4.2 倍，这个倍数是怎样来的？

**为什么想到这么做**：能量里混着两件事，电子在第几个:term[壳层]{id="physics.quantum-mechanics.electron-shell"}，核露出来多少。有效核电荷把后一件单独拿出来，两种原子才好比。

**推导**：由定义，${Z_{\text{eff}}=n\sqrt{\frac I{13.6\,\mathrm{eV}}}}$。钠的在 3s，氖的在 2p：

$$
\text{钠：}\ 3\sqrt{\frac{5.14}{13.6}}\approx1.84,\qquad \text{氖：}\ 2\sqrt{\frac{21.6}{13.6}}\approx2.52 .
$$

锂的在 2s，钾的在 4s，照样算：

| | 核电荷 | $n$ | $Z_{\text{eff}}$ |
| --- | --- | --- | --- |
| 锂 | 3 | 2 | 1.26 |
| 氖 | 10 | 2 | 2.52 |
| 钠 | 11 | 3 | 1.84 |
| 钾 | 19 | 4 | 2.26 |

钠的核有 11 份电，里面 10 个电子要是挡得干干净净，剩下 1。算出来是 1.84，因为 3s 会钻进内层，那里挡得不全。离 11 则远得很。

再拆那个倍数。能量正比于$Z_{\text{eff}}^2$，反比于$n^2$，

$$
\frac{21.6}{5.14}\approx\Bigl(\frac{2.520}{1.844}\Bigr)^2\times\Bigl(\frac32\Bigr)^2\approx1.87\times2.25\approx4.2 .
$$

两样差不多各占一半：钠的这个电子高了一个壳层，又被内层挡得好得多。多出来的一份核电荷，远远补不回来。

从锂到钾，$Z_{\text{eff}}$越来越大，电离能却越来越小。$n$涨得更快，电子待得更远，还是更容易拿走。

### 例 2　莫塞莱给元素编号

1913 年，莫塞莱（Henry Moseley）用电子轰击各种金属，量它们放出的 X 射线。每种元素都有一条很强的线。它是这样来的：内层的一个 1s 电子被打掉，2p 的电子补进空位，放出一个:term[光子]{id="physics.quantum-mechanics.photon"}（photon）。

当时元素按原子量排队。钴的原子量是 58.93，镍的是 58.69，照原子量，镍该在前。

这条线的光子能量，实测是钴$6.93\,\mathrm{keV}$，镍$7.48\,\mathrm{keV}$，铜$8.05\,\mathrm{keV}$。估算它随核电荷怎样变，再说说钴和镍谁该在前。

**为什么想到这么做**：最外层怎样，和邻近的原子有关，说不清。1s、2p 紧挨着核，感到的几乎只有核，所以这条线直接报出核电荷。

**推导**：1s 本来有两个电子，打掉一个，还剩一个。2p 的电子往里看，核的$Z$份电被它挡掉约一份，当作类氢离子，核电荷取$Z-1$。由:term[频率条件]{id="physics.quantum-mechanics.frequency-condition"}（frequency condition），

$$
h\nu\approx13.6\,\mathrm{eV}\times(Z-1)^2\Bigl(\frac1{1^2}-\frac1{2^2}\Bigr)=10.2\,\mathrm{eV}\times(Z-1)^2 .
$$

所以$\sqrt\nu$随$Z$按直线变。代入三个核电荷：

| $Z$ | 算得 | 实测 |
| --- | --- | --- |
| 27 | $6.90\,\mathrm{keV}$ | 钴$6.93\,\mathrm{keV}$ |
| 28 | $7.44\,\mathrm{keV}$ | 镍$7.48\,\mathrm{keV}$ |
| 29 | $8.00\,\mathrm{keV}$ | 铜$8.05\,\mathrm{keV}$ |

都只差不到 1%。钴是 27 号，镍是 28 号。照原子量对调过来，两个都差 7% 以上。

这样粗的模型，为什么这么准？单看一个:term[能级]{id="physics.quantum-mechanics.energy-level"}，它其实错得多。铜的 1s 算得$-10.7\,\mathrm{keV}$，实测约$-9.0\,\mathrm{keV}$。2p 算得$-2.7\,\mathrm{keV}$，实测约$-0.9\,\mathrm{keV}$。

两级都比算得的高了约$1.7\,\mathrm{keV}$。主要的来历和讲解里的常数$C$一样：外面的云不使劲，却把里面的能量一起抬高。两级抬得差不多，相减时几乎抵光。

抵得这样干净，却有运气。2p 自己也在${n=2}$的云里，被这层云抬得少一些。「挡掉约一份」又取得粗，两处的出入碰巧大致相抵。

从此元素的号数不再是排队的次序，而是量得出的核电荷。队伍里有没有空位，空在哪里，一看便知。

## 常见误区

- 「电子像住旅馆，各住各的格子，1s 住这两个，2s 住那两个。」格子是:term[中心场近似]{id="physics.quantum-mechanics.central-field-approximation"}里的话。

  电子分不清，只说得出每个状态里有几个。电子又互相躲让，真实的状态是许多张格子图的:term[叠加]{id="physics.quantum-mechanics.superposition"}，写出来的是最主要的一张。
- 「稀有气体特别稳，是因为最外面的:term[壳层]{id="physics.quantum-mechanics.electron-shell"}放满了。」

  氩的:term[组态]{id="physics.quantum-mechanics.electron-configuration"}是$[\mathrm{Ne}]3s^23p^6$。${n=3}$的壳层还有 3d，十个位置全空着。

  要紧的是下一个空位高出一大截。再来一个电子，得去 4s 或者 3d，这时两个都在外面，被挡得很好。
