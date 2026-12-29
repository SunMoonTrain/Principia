---
id: physics.quantum-field-theory.flavor-mixing
title: |
  三代的混合：CP 破坏和中微子
goal: |
  会数出混合矩阵里去不掉的相位，说明为什么至少要三代才有 CP 破坏，并用三种中微子的混合解释太阳中微子的缺失。
prerequisites: [physics.quantum-field-theory.electroweak-theory]
minutes: 112
summary: |
  夸克到了三代，混合矩阵里才留得下抹不掉的相位，W 才破坏 CP。
status: reviewed
---

## 这一节要回答的问题

1964 年，有人看到粒子和:term[反粒子]{id="physics.quantum-field-theory.antiparticle"}（antiparticle）的规矩不完全一样。1972 年，京都大学的小林诚（Makoto Kobayashi）和益川敏英（Toshihide Maskawa）想把这件怪事写进新的弱作用理论。

他们假定:term[夸克]{id="physics.quantum-field-theory.quark"}（quark）有四种。那时多数人只承认三种。可是怎样写，正反粒子都一样。

益川后来回忆，有天晚上他泡在澡盆里，把同一道数数题换成六种夸克，在心里又数了一遍。这一次有位置了。两个人在稿子末尾添上约半页。文章 1973 年登出来，第五种夸克四年以后才找到，第六种等到 1995 年。

他们没有新数据，只做了一道数数题。数的是什么？为什么四种不行，六种就行？

## 讲解

### W 认的下夸克是一个混合

[标准模型](lesson:physics.quantum-field-theory.electroweak-theory#def-standard-model)的表里，左手的上夸克和下夸克成对。和上夸克配对的到底是谁？

有两种认人的办法。一种看质量：质量确定的那一个，叫下夸克。另一种看 W：W 把上夸克变成谁，谁就是它的伙伴。没有哪条道理说，两种办法认出的是同一个人。

原子核已经露过马脚。:term[规范原理]{id="physics.quantum-field-theory.gauge-principle"}（gauge principle）要求成对的两个强弱正好一份，中子变质子的常数却只有 0.974 份。

设:term[夸克]{id="physics.quantum-field-theory.quark"}有$n$代，照 W 的办法认，左手的下夸克是$d'_1$到$d'_n$。从这里起，场不再戴帽子。质量来自:term[真空]{id="physics.quantum-field-theory.vacuum"}（vacuum），$y$的两头现在各有编号，成了一张表：

$$
-\sum_{i,j}\bigl(d_{iL}'^{\dagger}\,M_{ij}\,d'_{jR}+(\text{共轭})\bigr) .
$$

$M$是$n$阶的复矩阵，理论不说它长什么样。上夸克另有一张。

::anchor{id="thm-mixing-matrix"}
**定理（两种认法差一个酉矩阵）**　夸克有$n$代，电荷$\frac23$的和$-\frac13$的，各由一个可逆的复矩阵给出质量，弱作用照:term[标准模型]{id="physics.quantum-field-theory.standard-model"}（Standard Model）。那么可以换一组左手场和右手场，使每个夸克的质量都确定而且是正数。这时 W 碰的是${K^\alpha=\sum_{i,j}u_{iL}^\dagger\bar\sigma^\alpha V_{ij}\,d_{jL}}$，$V$是$n$阶酉矩阵（unitary matrix）。

:::proof
**证明**：$MM^\dagger$是厄米矩阵，本征值都是正数。由[谱定理](lesson:math.linear-algebra.hermitian-unitary#thm-hermitian-spectral)，${MM^\dagger=AD^2A^\dagger}$，$A$是酉矩阵，$D$是对角的，元素取正。

令${B^\dagger=D^{-1}A^\dagger M}$。直接乘得${B^\dagger B=D^{-1}A^\dagger MM^\dagger AD^{-1}=1}$，$B$也是酉矩阵，而且${M=ADB^\dagger}$。

左手的场换成${d'_L=A\,d_L}$，右手的换成${d'_R=B\,d_R}$。质量项就成了$d_L^\dagger D\,d_R$，每个夸克的质量都确定。酉矩阵不改平方和，所以场的动能项照旧。

上夸克同样换，左手的用$A_u$。W 碰的${\sum_iu_{iL}'^\dagger\bar\sigma^\alpha d'_{iL}}$就变成$u_L^\dagger\bar\sigma^\alpha A_u^\dagger A\,d_L$，${V=A_u^\dagger A}$。
:::

::anchor{id="def-mixing-matrix"}
质量确定的一组粒子，和被 W 配成对的一组，两组之间差的那个酉矩阵，叫作:term[混合矩阵]{id="physics.quantum-field-theory.mixing-matrix"}（mixing matrix）。夸克的记作$V$，中微子（neutrino）的记作$U$。

读法：一行一种上夸克，一列一种下夸克，格子$V_{ij}$管着后者变成前者。振幅多乘一个$V_{ij}$，快慢多乘一个$|V_{ij}|^2$。

为什么混合出现在 W 这里：上、下两种夸克各转各的，W 同时碰两种，看得见两次转动的差。光子（photon）、Z 会不会也在同类之间换代，第 7 题去问。

边界情况：只有一代时，$V$是一个长度为 1 的复数，没有混合可言。

这就还了[弱作用和标准模型](lesson:physics.quantum-field-theory.electroweak-theory#def-fermi-constant)欠的账。中子变质子，管事的是$G_F|V_{ud}|$，不是:term[费米常数]{id="physics.quantum-field-theory.fermi-constant"}（Fermi constant）$G_F$。${|V_{ud}|=0.974}$，所以小了不到 3%。少掉的去了哪里，见第 1 题。

下面是粒子数据组（Particle Data Group）2026 年由全部数据合出来的九个大小。行是上、粲、顶（up、charm、top），列是下、奇异、底（down、strange、bottom）：

$$
|V|=\begin{pmatrix}0.974&0.225&0.0038\\0.225&0.973&0.042\\0.0086&0.041&0.999\end{pmatrix} .
$$

对角线上都接近 1，越往角落越小。为什么是这个样子，没有人知道。

### 把相位一个个抹掉

小林和益川要的，是$V$里一个抹不掉的虚部。为什么非要它，下一段就证：:term[反粒子]{id="physics.quantum-field-theory.antiparticle"}碰到的是$V^*$。$V$要是能写成全是实数，正反就没有分别。

拿两代动手试。$V$有四格：

$$
V=\begin{pmatrix}V_{ud}&V_{us}\\V_{cd}&V_{cs}\end{pmatrix} .
$$

给一个:term[夸克]{id="physics.quantum-field-theory.quark"}的场乘上不变的相位，左右手一起乘。质量、光子、:term[胶子]{id="physics.quantum-field-theory.gluon"}（gluon）都觉不出来，W 觉得出：$V$的那一行或那一列跟着转。

所以可以随手挑：

- 转 d，使$V_{ud}$成为正数。
- 转 s，使$V_{us}$成为正数。
- 转 c，使$V_{cd}$成为正数。

还剩一个 u 没有转。转它，头两格又乱了，d、s 得跟着转回去，c 再跟着 d 转。四个一起转同一个角，$V$一点没变。所以四个场里有用的相位是三个，已经用完了。

$V_{cs}$还没有碰。不必碰，它已经没有自由，因为两行要正交：

$$
V_{ud}V_{cd}+V_{us}V_{cs}^*=0 .
$$

另外三个都是正数，$V_{cs}$非是实数不可。四格全是实数，剩下一个角，就是卡比博（Nicola Cabibbo）1963 年用的那一个。两个人就在这里碰了壁。

（$V_{us}$是 0 时，两代各管各的，再转一下 s，也全成了实数。）

几代都可以照这样数。

::anchor{id="thm-phase-count"}
**定理（剩几个相位）**　有$n$代夸克，电荷相同的质量各不相同，都不是 0。$V$是$n$阶酉矩阵，可以给每个夸克场任意乘一个不变的相位。那么$V$里去不掉的数最多有$(n-1)^2$个，其中$\frac{n(n-1)}2$个是角，$\frac{(n-1)(n-2)}2$个是相位。一般的$V$正好有这么多。

:::proof
**证明**：$n$阶复矩阵有$2n^2$个实数。每行长度是 1，去掉$n$个。每两行正交是一个复的等式，去掉$n(n-1)$个。剩下$n^2$个。

$2n$个场各有一个相位。全体一起转，$V$不变，所以起作用的是$2n-1$个。${n^2-(2n-1)=(n-1)^2}$。

其中有几个是角？$V$全是实数时，它是正交矩阵，原来有$n^2$个实数。长度的条件有$n$个，正交的条件有$\frac{n(n-1)}2$个，都去掉，剩$\frac{n(n-1)}2$个。其余的是相位。
:::

| 代数 | 1 | 2 | 3 | 4 |
| --- | --- | --- | --- | --- |
| 角 | 0 | 1 | 3 | 6 |
| 相位 | 0 | 0 | 1 | 3 |

读法：代数从二到三，相位才从没有变成有一个。九格复数，能抹的都抹掉，还剩一个角度，怎样改约定都在。

边界情况：质量各不相同这一条不能少。要是下夸克和奇异夸克一样重，两个可以随意混，混出来的还是质量确定的。多了这份自由，三代时那一个相位也抹得掉。

眼前的$V$写满了$i$，怎样看出抹不抹得干净？挑两行、两列，把四格这样乘：

$$
V_{us}V_{cb}V_{ub}^*V_{cs}^* .
$$

每个夸克的相位都是一次正、一次反，正好抵消，所以这个积不看约定。它有虚部，$V$就变不成实数。

1985 年雅尔斯科格（Cecilia Jarlskog）指出，三代时不管挑哪两行、哪两列，虚部的大小都一样。因为行和行、列和列都正交。这个大小记作$J$。反过来，三代时${J=0}$，$V$就能抹成实的，这里不证。

话也别说满。1973 年的文章没有说「一定有六种夸克」。它证的是，四种夸克又不添别的场，就写不出那件怪事。六种夸克是他们列的几条出路里的一条，后来找到的正是这一条。

### 反粒子碰到的是另一个矩阵

[电荷共轭](lesson:physics.quantum-field-theory.dirac-field#def-charge-conjugation)（charge conjugation，C）把粒子换成:term[反粒子]{id="physics.quantum-field-theory.antiparticle"}，动量和自旋都不动。左手的中微子照出来，是左手的反中微子。可是 W 只碰左手的粒子和右手的反粒子，所以单照 C 不行。

再照一次空间反射（parity，P）。动量反过来，自旋不变，左手就成了右手。右手的反中微子，W 又认得了。两面一起照，叫 CP。

::anchor{id="def-cp-violation"}
把粒子都换成反粒子，再把空间左右、上下、前后都翻过来，规律要是变了样，就叫作:term[CP 破坏]{id="physics.quantum-field-theory.cp-violation"}（CP violation）。

读法：拍一段影片，正反粒子对调，再左右翻过来放。放出来的事要是和真的发生得不一样快，这面镜子就照不准。

边界情况：单把 C 或者 P 弄坏，1957 年就看到了，那还不是 CP 破坏。左手的中微子换成右手的反中微子，W 照碰不误。

::anchor{id="thm-cp-real"}
**定理（正反有别，要一个抹不掉的虚部）**　照:term[标准模型]{id="physics.quantum-field-theory.standard-model"}，电荷相同的:term[夸克]{id="physics.quantum-field-theory.quark"}质量各不相同，都不是 0。W 和夸克的作用在 CP 下不变，当且仅当改夸克的相位，能把:term[混合矩阵]{id="physics.quantum-field-theory.mixing-matrix"}$V$变成实的。

:::proof
**证明**：两面一起照，左手的场变成${\chi(\vb x)\to-\varepsilon\chi^*(-\vb x)}$，还可以乘一个相位。用${\varepsilon^{-1}\sigma_j\varepsilon=-\sigma_j^*}$，再把两个反对易的场对调，$\chi^\dagger\bar\sigma^\alpha\eta$就变成$\eta^\dagger\bar\sigma^\alpha\chi$，时间的一份反号，空间的三份不变。

令$W_\alpha$变成$W_\alpha^\dagger$，正负号照样配。那么$W_\alpha u_i^\dagger\bar\sigma^\alpha V_{ij}d_j$变成$V_{ij}W_\alpha^\dagger d_j^\dagger\bar\sigma^\alpha u_i$。原来的共轭项里，同一个位置上是$V_{ij}^*$。所以照过以后，就是把$V$换成$V^*$。

质量各不相同，每个场只能变回自己，至多带一个相位。不变，就是${V_{ij}^*=e^{-i\alpha_i}V_{ij}e^{i\beta_j}}$。这时把每个场改掉一半的相位，新的矩阵是$e^{-i\alpha_i/2}V_{ij}e^{i\beta_j/2}$，它等于自己的共轭，是实的。反过来，$V$是实的，自然不变。
:::

读法：夸克变身带着$V_{ij}$，反夸克变身带着$V_{ij}^*$。大小相同，角度相反。

两条定理合起来，就答了开头的问题。只靠 W，至少要三代。

### 要有两条路，才看得见

只有一条路时，快慢正比于$|V_{ij}|^2$，正反一样。角度差了也看不见。要让角度显出来，得有两条路通到同一个结果，让它们干涉。

::anchor{id="thm-two-paths"}
**定理（两条路的干涉）**　一个过程有两条路，振幅是${a_1+a_2e^{i\varphi}e^{i\delta}}$，$a_1$、$a_2$是正数。换成:term[反粒子]{id="physics.quantum-field-theory.antiparticle"}，来自$V$的角$\varphi$反号，别处来的角$\delta$不变。那么粒子的概率减去反粒子的，是${-4a_1a_2\sin\varphi\sin\delta}$。

:::proof
**证明**：两个平方是${a_1^2+a_2^2+2a_1a_2\cos(\delta\pm\varphi)}$，正号是粒子的。相减，${\cos(\delta+\varphi)-\cos(\delta-\varphi)=-2\sin\delta\sin\varphi}$。
:::

读法：三样都要有。两条路，$V$给的角不同，再加一个正反都一样的角。少一样，差就是 0。

$\delta$从哪里来？粒子飞着，$e^{-iEt}$就在转，正反一样转。强作用也能给一份，它不分正反。

所以人们去找这样的粒子：飞着飞着能变成自己的反粒子，天生就有两条路。

### 1964 年：长命的 K 坏了规矩

中性的 K 介子（kaon）有两种，$K^0$是下夸克配反奇异夸克，$\bar K^0$反过来。弱作用能让一个慢慢变成另一个。两个状态来回变，就要问哪两个叠加的能量确定。

假如 CP 是好的，取${\mathrm{CP}\ket{K^0}=\ket{\bar K^0}}$，那两个就是

$$
\ket{K_1}=\frac{\ket{K^0}+\ket{\bar K^0}}{\sqrt2},\qquad\ket{K_2}=\frac{\ket{K^0}-\ket{\bar K^0}}{\sqrt2} .
$$

照 CP，一个不变，一个反号。K 介子没有自旋，变出的$\pi^+\pi^-$也没有角动量。C 把两个 π 对调，P 也把它们对调，合起来不变。所以变成两个 π 是$K_1$的专利。

$K_2$多半得变成三个粒子，例如三个 π。能量要分给三家，路窄得多，衰变就慢。于是短命的一种，静止时平均活$0.090\,\mathrm{ns}$。长命的一种活$51\,\mathrm{ns}$，差五百多倍。

1964 年，普林斯顿的克里斯滕森、克罗宁、菲奇、特莱（James Christenson、James Cronin、Val Fitch、René Turlay）等在离靶十几米的地方。那里飞着的是长命的一种。他们本来想把「变成两个 π」的上限压低，却真的看到了。

所以长命的不是纯的$K_2$，里面混了一点$K_1$，规矩坏了。坏了多少，会不会是别的东西冒充，见第 3 题。照小林和益川的说法，$K^0$变成$\bar K^0$的半路上，几种上夸克都能露一下面，各带各的相位。这就是两条路。

### 2001 年：换成 B 介子，差得很大

此后三十多年，看到:term[CP 破坏]{id="physics.quantum-field-theory.cp-violation"}的一直是 K 介子，差的不过千分之几。照同一个矩阵，还该有一处差得很大：$B^0$，下夸克配反底夸克。

$B^0$和$\bar B^0$也来回变，两种确定的能量差$\Delta m$，寿命几乎一样。它们又都能变成$J/\psi$加一个短命的 K。所以一个$B^0$有两条路：直接变，或者先变成$\bar B^0$再变。

这是一个两能级系统，对角线上相同，对角线外的大小是$\frac{\Delta m}2$。飞了$t$以后，还是自己的振幅是$\cos\frac{\Delta m\,t}2$。变成另一个的是$i\sin\frac{\Delta m\,t}2$，再乘上一个来自$V$的相位。

后一条路里那个$i$，就是正反都一样的$\delta$，正好$90^\circ$。$V$给的角是$2\beta$，$\beta$是例 1 那个三角形的一个角。

2 从哪里来？$B^0$变成$\bar B^0$，下夸克、底夸克那两条线各要换一次身份，要紧的是都经过顶夸克的那条路。所以$V_{td}$那一格用了两次。

照通行的记法，$V_{td}$带的角，大小就是$\beta$。这里用到的别的几格几乎都是实的，所以两次就是$2\beta$。经过上夸克、粲夸克的路为什么可以略去，这里不推。

代进定理，总的正负号照实验通行的约定写，

$$
\frac{\bar N(t)-N(t)}{\bar N(t)+N(t)}=\sin2\beta\,\sin(\Delta m\,t) .
$$

$N$、$\bar N$是在$t$这一刻这样衰变的个数。前者从$B^0$出发，后者从$\bar B^0$出发，出发时两边一样多。差多少随时间摆动，摆幅就是$\sin2\beta$。怎样知道零时刻它是谁，见第 6 题。

2001 年夏天，斯坦福的 BABAR 组量到$0.59\pm0.14$，日本的 Belle 组量到$0.99\pm0.14$。两个数都明显不是 0。今天的平均是$0.710\pm0.011$。这不再是千分之几，摆到最大时，正反的个数约是一比六。

2025 年，欧洲核子研究中心的 LHCb 组在重子（baryon）身上也看到了正反之差。带底夸克的$\Lambda_b$变成$pK^-\pi^+\pi^-$，机会和它的:term[反粒子]{id="physics.quantum-field-theory.antiparticle"}不同，差是和的$(2.45\pm0.47)\%$。

### 中微子混得更凶

轻子（lepton）那边也有一个:term[混合矩阵]{id="physics.quantum-field-theory.mixing-matrix"}。W 把电子变成的叫电子中微子$\nu_e$，质量确定的编号 1、2、3，叫$\nu_i$。两种认法之间也差三个角，大小和:term[夸克]{id="physics.quantum-field-theory.quark"}那边很不一样：

| | 1、2 之间 | 2、3 之间 | 1、3 之间 |
| --- | --- | --- | --- |
| 夸克 | $13^\circ$ | $2.4^\circ$ | $0.2^\circ$ |
| 中微子 | $34^\circ$ | $43^\circ$到$49^\circ$ | $8.6^\circ$ |

于是中微子飞着飞着就换了样子。两种的来回变，[测量那一节](lesson:physics.quantum-mechanics.measurement)例 2 推过。那里说第三种影响很小，略去了。现在一起算。

场是$\nu_\alpha=\sum_iU_{\alpha i}\nu_i$。造出一个中微子，用的是场的共轭，所以状态带$U^*$，${\ket{\nu_\alpha}=\sum_iU_{\alpha i}^*\ket{\nu_i}}$。

::anchor{id="thm-neutrino-oscillation"}
**定理（几种中微子的来回变）**　中微子有$n$种，出发时是$\nu_\alpha$，各种质量的一份动量相同，能量$E$远大于质量，路上是:term[真空]{id="physics.quantum-field-theory.vacuum"}。记${\Delta m^2_{ij}=m_i^2-m_j^2}$，${X_{ij}=U_{\alpha i}^*U_{\beta i}U_{\alpha j}U_{\beta j}^*}$。飞了$L$以后测到$\nu_\beta$的概率是${P=\delta_{\alpha\beta}-4\sum_{i>j}\Re(X_{ij})\sin^2\frac{\Delta m^2_{ij}L}{4E}+2\sum_{i>j}\Im(X_{ij})\sin\frac{\Delta m^2_{ij}L}{2E}}$。

:::proof
**证明**：${E_i=\sqrt{p^2+m_i^2}\approx p+\frac{m_i^2}{2E}}$，${t\approx L}$。去掉公共的相位，

$$
\braket{\nu_\beta}{\nu(L)}=\sum_iU_{\beta i}U_{\alpha i}^*\,e^{-im_i^2L/2E} .
$$

取模的平方，是$X_{ij}e^{-i\Delta m_{ij}^2L/2E}$对全部$i$、$j$求和。${i<j}$的项是${i>j}$的共轭，两项合成${2\Re X_{ij}\cos\frac{\Delta m^2_{ij}L}{2E}+2\Im X_{ij}\sin\frac{\Delta m^2_{ij}L}{2E}}$。

再写${\cos\theta=1-2\sin^2\frac\theta2}$。${L=0}$时概率是$\delta_{\alpha\beta}$，它正是所有不含正弦的项加起来。
:::

读法：每一对质量给一种波，波长是$\frac{4\pi E}{|\Delta m^2_{ij}|}$。看得见的是质量平方的差，不是质量本身。换成反中微子，$U$变$U^*$，最后一项反号，别的不动。

边界情况：质量全相同，就什么也不变。看到来回变，就知道至少有一种中微子有质量。「动量相同」是简化，认真用波包（wave packet）做，得到同样的式子。飞得太远，几份波包错开，剩下的是平均。

量到的差有两个，一小一大：

$$
\Delta m^2_{21}\approx7.5\times10^{-5}\,\mathrm{eV^2},\qquad|\Delta m^2_{31}|\approx2.5\times10^{-3}\,\mathrm{eV^2} .
$$

反应堆的中微子约$4\,\mathrm{MeV}$，两种波长约是 130 千米和 4 千米。大亚湾的探测器离反应堆不到 2 千米，2012 年由短的那种波头一次确定，1、3 之间的角不是 0。江门的离了 52.5 千米，看得见长波，也看得见骑在上面的短波。

1、2 之间的角记作$\theta_{12}$。江门 2025 年开始取数，头 59 天就量出${\sin^2\theta_{12}=0.3092\pm0.0087}$，比以前所有实验合起来还准。2026 年 9 月他们用 207 天的数据报了$0.304\pm0.006$，两次合得上。

### 太阳里有人推了一把

1960 年代末起，太阳来的中微子一直不够数，例 2 就去数。能不能说，路上来回变，平均掉了一半上下？能量低的确实是这样。

能量高的却连一半都不到。只有两种来回变时，平均起来无论如何不会少于一半。

差在太阳里面。那里挤满电子，没有 μ 子，没有 τ 子。$\nu_e$碰上电子，可以换一个 W，别的中微子不行。Z 对三种一视同仁，不算。

::anchor{id="thm-matter-potential"}
**定理（电子推电子中微子）**　中微子和电子碰撞的质心能量远小于$m_W$。电子静止，自旋没有排齐，密度是$n_e$。换 W 使$\nu_e$的能量多出${\sqrt2\,G_Fn_e}$，$G_F$是:term[费米常数]{id="physics.quantum-field-theory.fermi-constant"}。$\nu_\mu$、$\nu_\tau$没有这一份，$\bar\nu_e$的反号。

:::proof
**证明**：先看结果该长什么样。电子静止，自旋又没有排齐，指不出任何一个方向。

对电子取平均以后，电子那边只剩下密度$n_e$，中微子这边只能剩下$\nu^\dagger\nu$。它数的是中微子的个数减去反中微子的。所以结果是一个系数乘上$G_Fn_e\,\nu^\dagger\nu$，反中微子反号。

再算系数。能量低时，能量密度里有$\frac{4G_F}{\sqrt2}(e_L^\dagger\bar\sigma^\alpha\nu)(\nu^\dagger\bar\sigma_\alpha e_L)$（[重的一换](lesson:physics.quantum-field-theory.electroweak-theory#thm-heavy-exchange)）。按分量写，四个场的次序是电子、中微子、中微子、电子。

第一步，把后一个电子的场挪到前一个旁边。它跨过两个中微子的场，变两次号，等于没变。

第二步，对电子取平均。静止的电子左右手各占一半，自旋朝哪边也各占一半，所以$e_{La}^\dagger e_{Lb}$的平均是$\frac{n_e}4\delta_{ab}$。

这样一来，两个矩阵就直接乘在一起。时间的一份给 1，空间的三份各给$-1$，${\bar\sigma_\alpha\bar\sigma^\alpha=1-3=-2}$。到这里得到的是${-\frac{n_e}2}$，乘上前一个中微子的场和后一个的共轭。

第三步，把这两个中微子的场对调成$\nu^\dagger\nu$的次序，再变一次号，外加一个常数。负号没了，剩$\frac{n_e}2\nu^\dagger\nu$。乘上$\frac{4G_F}{\sqrt2}$，正是$\sqrt2\,G_Fn_e\,\nu^\dagger\nu$。
:::

读法：$\nu_e$在电子堆里像站在一级台阶上，台阶的高低正比于电子有多密。

太阳中心每立方厘米约有$6\times10^{25}$个电子，算出来是$7.6\times10^{-12}\,\mathrm{eV}$。小得可笑。可是要和它比的$\frac{\Delta m^2_{21}}{2E}$同样小，$10\,\mathrm{MeV}$时是$3.8\times10^{-12}\,\mathrm{eV}$。

第三种先放下，看$\nu_e$和另一种。记${\Delta=\frac{\Delta m^2_{21}}{2E}}$，那一级台阶记作${V_e=\sqrt2\,G_Fn_e}$，去掉公共的一份，

$$
\hat H=\frac12\begin{pmatrix}V_e-\Delta\cos2\theta_{12}&\Delta\sin2\theta_{12}\\\Delta\sin2\theta_{12}&\Delta\cos2\theta_{12}-V_e\end{pmatrix} .
$$

这个矩阵见过。[含时微扰那一节](lesson:physics.quantum-mechanics.time-dependent-perturbation)第 8 题里，电波的频率慢慢扫过共振，用的就是它。对照着看，两个字母是${\Omega=\Delta\sin2\theta_{12}}$和${\delta=V_e-\Delta\cos2\theta_{12}}$。中微子从中心往外飞，电子越来越稀，$\delta$就从正扫到负，自己扫过共振。

那道题的结论是：扫得够慢，状态就一直跟着同一条能级走。直觉是这样：台阶变得慢，状态来得及一路调整，时时贴着同一条线。变得太快，它来不及动，线已经从脚下换掉了。

够慢，指$\delta$每单位时间的变化远小于$\Omega^2$。太阳的电子密度每往外六七万千米才降到$\frac1e$。代进去，$10\,\mathrm{MeV}$的扫过共振时，前者不到后者的千分之一，够慢了。

::anchor{id="thm-solar-neutrinos"}
**定理（出太阳时剩几成）**　只计两种中微子，电子密度变得够慢，出生处的$V_e$是$V_0$，到地球时两种质量之间的干涉已经平均掉。${V_0\gg\Delta}$时，测到$\nu_e$的概率是$\sin^2\theta_{12}$。${V_0\ll\Delta}$时，是${1-\frac12\sin^22\theta_{12}}$。

:::proof
**证明**：${V_0\gg\Delta}$时，$\nu_e$在出生处就是上面的那条能级。它跟着上面的走，走到太阳外面，上面的那条是重一些的$\nu_2$。$\nu_2$的能量确定，路上不再变。它里面$\nu_e$占$|U_{e2}|^2$，只计两种时就是$\sin^2\theta_{12}$。

${V_0\ll\Delta}$时，台阶不起作用。出生时两种质量各占$\cos^2\theta_{12}$和$\sin^2\theta_{12}$，各走各的。干涉平均掉，剩${\cos^4\theta_{12}+\sin^4\theta_{12}}$，就是第二个式子。
:::

读法：低能的走到半路还在来回变，平均掉了。高能的整个被送进了第二种，不再变。

代进反应堆量出的 0.309：高能的剩 0.31，低能的剩 0.57。分界在$2\,\mathrm{MeV}$上下。

$10\,\mathrm{MeV}$时，中心的$\nu_e$有九成多在上面的那条线上，准确算是 0.33。第三种再分走一点，几个数各小约百分之四。

和实验比：意大利的 Borexino 量低能的，约是一半多，合得上。高能的由加拿大的萨德伯里和日本的超级神冈去量，见第 4 题。做完那一题，拿算出来的几成和这里的 0.31 比一比。

### 还不知道的

**谁最重**：短波告诉我们$\Delta m^2_{31}$的大小，没有说正负。所以$\nu_3$可以最重，也可以最轻。到 2026 年底还没有定论。几家合起来的分析偏向最重，可是换一批数据来合，偏得就不明显了。

**正反有没有别**：$U$里也有一个相位，中微子里有没有:term[CP 破坏]{id="physics.quantum-field-theory.cp-violation"}，也还不知道。它和谁最重缠在一起，怎样拆开，见第 8 题。

**物质从哪里多出来的**：宇宙里几乎只剩物质，光靠$V$里那一个相位不够。照通行的估计，差了许多个数量级。

**它是谁的:term[反粒子]{id="physics.quantum-field-theory.antiparticle"}**：中微子也许就是自己的反粒子。实验怎样查，见[狄拉克场](lesson:physics.quantum-field-theory.dirac-field)第 6 题。要是，那道数数题的答案得改，见第 8 题。

## 几何图像

![两个三角形共用一条水平的底边，底边长标 1。上面蓝色的标着夸克的三角形，顶点靠左，左边长 0.41，右边长 0.94。下面绿色的标着反夸克的三角形，是上面的倒影。右端的角标着 β](triangle.svg)

例 1 的三条箭头首尾相接，底边缩成 1。反夸克的三条箭头取了共轭，拼成倒影。两个三角形的边一样长，朝向相反。顶点要是压到底边上，两个就叠在一起，:term[CP 破坏]{id="physics.quantum-field-theory.cp-violation"}也就没有了。

:::anim{component="function-plot"}
range: { x: [0, 70], y: [0, 1.05] }
functions:
  - expr: "1 - ((1+sqrt(1-s))/2)^2*0.854*sin(0.02376*x)^2 - s*(0.691*sin(0.8014*x)^2 + 0.309*sin(0.7776*x)^2)"
    label: |
      还是电子型的概率
sliders:
  - name: s
    min: 0
    max: 0.2
    step: 0.001
    default: 0.087
    label: |
      短波的摆幅${\sin^22\theta_{13}}$
:::

反应堆的反中微子，能量取$4\,\mathrm{MeV}$，横轴是飞过的千米数。大起大落的是长波，骑在上面的细纹是短波。把滑块推到 0，第三种不参加，细纹就没有了。真实的摆幅约是$0.087$。

![横轴从太阳中心到太阳外面，电子越来越稀，纵轴是能级。两条虚线，一条标着电子中微子，从左上斜到右下，一条标着另外的那种，是水平的，两条在右边相交。两条实线不相交。上面蓝色的从左边贴着电子中微子的虚线，走到右边的 ν₂。下面绿色的从左边贴着水平的虚线，走到右边的 ν₁。相交处的上方和下方之间画着一条短竖线，标着最近](sun-levels.svg)

$10\,\mathrm{MeV}$的中微子，横轴照$V_e$的大小画，不是照路程。它在左端几乎就在蓝线上。电子稀下去，它跟着蓝线走，出来时是$\nu_2$。两条虚线会相交，两条实线不会。

## 例题

### 例 1　量三条边，算出正反差多少

$V$的第一列和第三列正交，给出

$$
V_{ud}V_{ub}^*+V_{cd}V_{cb}^*+V_{td}V_{tb}^*=0 .
$$

三个复数加起来是 0，在平面上首尾相接，就是一个三角形。粒子数据组 2026 年列出直接量到的六个大小：

$$
\begin{aligned}
|V_{ud}|&=0.9737,&|V_{cd}|&=0.2247,&|V_{td}|&=0.0086,\\
|V_{ub}|&=0.00389,&|V_{cb}|&=0.0407,&|V_{tb}|&=1.00 .
\end{aligned}
$$

（1）改:term[夸克]{id="physics.quantum-field-theory.quark"}的相位，三角形怎样变？（2）三条边各多长？（3）$\beta$是后两条边的夹角。照它算，$B$介子的正反之差最多到几成？

**为什么想到这么做**：六个数都是大小，来自衰变的快慢和$B$介子来回变的快慢。量的时候不用分正反。三条边一定，三个角就跟着定了。

**推导**：（1）每一项里，上、粲、顶夸克的相位都是一正一反，已经抵消。d 和 b 的相位在三项里相同，把整个三角形转一个角。边长、角都不变。

（2）两两相乘，以$10^{-3}$为单位，依次是 3.79、9.15、8.60。除以中间那条，是 0.41、1、0.94。

（3）由余弦定理，

$$
\cos\beta=\frac{9.15^2+8.60^2-3.79^2}{2\times9.15\times8.60}=0.911,\qquad\beta=24.4^\circ .
$$

所以${\sin2\beta=0.75}$，最多差到七成半。六个数的误差带来约$0.03$。

**白话**：直接去量正反之差，得到的是$0.710\pm0.011$，相差一个多误差。一边从头到尾没有比过正反，另一边专门比正反，两个数合上了。

三角形的面积是$\frac J2$，${J\approx3\times10^{-5}}$。这么小，是因为边都短。它却不扁，所以找对了地方，差别就很大。

### 例 2　六百吨里的二十几个

戴维斯（Raymond Davis）在美国一座金矿底下放了 615 吨洗涤剂四氯乙烯。氯-37 吃下一个$\nu_e$，变成氩-37。扣掉宇宙线造的，平均每天多出 0.48 个。氩-37 的半衰期是 35 天。

（1）一直等下去，罐里总共有几个这样的氩原子？（2）他大约每年抽五次。抽干净以后等 73 天，有几个？

**为什么想到这么做**：一边添，一边减。个数越多，每天衰变掉的越多，到两边相等就不再涨。

**推导**：（1）每天衰变掉的是个数乘上$\frac{\ln2}{35}$。它等于 0.48 时，

$$
N=\frac{0.48\times35}{\ln2}=24 .
$$

（2）离平衡还差的那一份，照半衰期减少。所以

$$
N=24.2\times\bigl(1-2^{-73/35}\bigr)=19 .
$$

**白话**：等一万年也不过二十几个，混在六百多吨液体里。他用氦气把液体吹一遍，把氩带出来冻住。每次先放进一点不会衰变的氩当记号，看收回几成，就知道漏掉了多少。

从 1970 年到 1994 年，他数到的约是太阳模型预言的三分之一。人们疑心过他的罐子，也疑心过太阳。

## 常见误区

- 「太阳中微子少了，是因为飞到地球的路上来回变。」高能的不是。它出太阳时已经是$\nu_2$，能量确定，后面一亿五千万千米里不再变。
- 「有:term[CP 破坏]{id="physics.quantum-field-theory.cp-violation"}，正:term[反粒子]{id="physics.quantum-field-theory.antiparticle"}的质量和寿命就不同。」[CPT 定理](lesson:physics.quantum-field-theory.dirac-field#thm-cpt)管着它们，还是相同。不同的是走某一条路的机会。
- 「:term[混合矩阵]{id="physics.quantum-field-theory.mixing-matrix"}里写着$i$，就有 CP 破坏。」$i$可能只是约定没有挑好。要看改相位抹不抹得掉。
