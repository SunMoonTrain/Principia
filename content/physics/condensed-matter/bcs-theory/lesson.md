---
id: physics.condensed-matter.bcs-theory
title: |
  库珀对与 BCS 理论
goal: |
  会证明费米海上两个电子只要有一点吸引就会成对，由 BCS 状态求出能隙和转变温度，并说明实验怎样看见能隙。
prerequisites: [physics.condensed-matter.meissner-effect, physics.condensed-matter.phonons, physics.quantum-mechanics.second-quantization, physics.thermal-physics.fermi-gas, physics.quantum-mechanics.variational-method, physics.quantum-mechanics.tunneling]
minutes: 117
summary: |
  吸引弱时，拆开一对最少要$2\Delta$，绝对零度时约是$3.53\,\kB T_{\mathrm c}$。
status: reviewed
---

## 这一节要回答的问题

1950 年，美国有两组人拿到几份汞，同位素（isotope）的多少各不一样，一份一份地量。原子核重一点的那一份，要冷得更低一点，才变成:term[超导体]{id="physics.condensed-matter.superconductivity"}（superconductor），没有电阻（resistance）。

几份汞里的电子一模一样，原子的排法也一样。变的只有原子核的重量，核又只在格点附近抖动，哪里也不去。

电流是电子带的。电阻消失得早还是晚，关原子核什么事？

## 讲解

### 一点吸引，来得很慢

电子都带负电，本该互相推开。可是要有:term[超导]{id="physics.condensed-matter.superconductivity"}（superconductivity），先得有一点吸引。它从原子核那里来。

一个电子从几个正离子中间飞过，把它们往中间拉一下。离子很重，电子早飞走了，它们才慢慢靠拢。那里就多出一点正电，后面来的电子被它吸过去。

关键在「慢」字。拿铝来算。照德拜模型（Debye model），铝最快的振动，一份能量是${\hbar\omega_{\mathrm D}=36.9\,\mathrm{meV}}$，周期约$1.1\times10^{-13}\,\mathrm s$。离子靠到最拢，大约要半个周期。

头一个电子每秒走两千公里，这时已经在$0.1\,\mu\mathrm m$以外，隔着四百来个原子。

两个电子先后路过同一处，却不同时在那里。它们之间的排斥，被周围的电子挡得只剩很近的一段，于是几乎碰不上。吸引留在原地，等着后来的那一个。

这一段只是叙述。真要算，得让一个电子放出一个:term[声子]{id="physics.condensed-matter.phonon"}（phonon），由另一个电子收进去。这些过程加起来，再和剩下的排斥比大小。那要用量子场论的办法，这里不推。

有的金属里排斥赢了，下面的事就没有了。

下面只借用两条：

- 合起来是吸引，虽然很弱。
- 它只管:term[费米面]{id="physics.condensed-matter.fermi-surface"}（Fermi surface）附近的一层，能量离费米能（Fermi energy）约$\hbar\omega_{\mathrm D}$以内。一个声子带的能量，至多这么大。

### 海面上的两个电子

这样弱的吸引，捆得住两个电子吗？在空的三维盒子里，范围有限的吸引太弱时，[抓不住粒子](lesson:physics.quantum-mechanics.delta-potential)。

1955 年底，库珀（Leon Cooper）坐十七个小时的火车去纽约过圣诞节。许多电子一起算，谁也算不动，他就在路上把问题往最小里缩。缩到后来只剩一问：在填满的费米海（Fermi sea）上面放两个电子，会怎样？

先做一个更小的。设两个电子有$M$种放法，能量都是 0。由任何一种变到任何一种，包括变到自己，矩阵元（matrix element）都是$-V$。第$j$种放法的系数记作$g_j$，能量$E$要满足

$$
-V(g_1+g_2+\dots+g_M)=E\,g_j .
$$

各个$g_j$都相等时，${E=-MV}$。别的解里，全部$g_j$加起来是 0，能量还是 0。

$M$种放法各有一份吸引，合起来把一个状态压低了$M$份，别的一个也不动。$V$再小，$M$大就行。

1956 年春天，洛（Francis Low）问库珀：金属块越大，两个电子越难碰上，$V$和体积成反比。那压低的能量怎么会和块的大小无关？看$MV$就明白了。块大一倍，$V$减半，状态的个数$M$也多一倍，正好抵消。

哪些放法彼此搬得最勤？两个电子碰一下，总动量不变。总动量是 0 时，$\pm\vb k$的一对可以变成那一层里任何$\pm\vb k'$的一对，海面上整整一圈都去得。总动量不是 0，要两个电子都落在层里，能去的就少得多。

再者，这种吸引要两个电子能碰到一处，空间的部分就得是对称的。照[空间和自旋的配合](lesson:physics.quantum-mechanics.identical-particles#thm-space-spin-pairing)，两个自旋（spin）合成 0，一上一下。

记号要先换一下。从这里起，单个电子的能量从费米能量起：

$$
\epsilon_{\vb k}=\frac{\hbar^2k^2}{2m}-\varepsilon_{\mathrm F} .
$$

$N(0)$记${\epsilon=0}$处、一种自旋的态密度（density of states），是整块金属里每单位能量的状态数。它是[两种自旋合起来的$g(\varepsilon_{\mathrm F})$](lesson:physics.thermal-physics.fermi-gas#thm-fermi-energy)的一半。

::anchor{id="thm-cooper-pair"}
**定理（库珀，1956 年）**　设自由电子填成费米海，海里的电子都不许动。另有两个电子只许待在海面以上，动量相反，自旋合成 0，由$\vb k$、$-\vb k$变到$\vb k'$、$-\vb k'$的矩阵元，在${0<\epsilon<\hbar\omega_{\mathrm D}}$的一层里都是$-V$，${V>0}$，在别处是 0，层里的态密度都是$N(0)$。总能量从两个电子都在:term[费米面]{id="physics.condensed-matter.fermi-surface"}上算起，那么不论$N(0)V$多小，都有一个状态，能量是${E=-\frac{2\hbar\omega_{\mathrm D}}{e^{2/N(0)V}-1}}$，比 0 低。${N(0)V\ll1}$时，${E\approx-2\hbar\omega_{\mathrm D}\,e^{-2/N(0)V}}$。

:::proof
**证明**：状态写成${\sum_{\vb k}g_{\vb k}\,\hat c^\dagger_{\vb k\uparrow}\hat c^\dagger_{-\vb k\downarrow}\ket{\mathrm{FS}}}$，$\ket{\mathrm{FS}}$是费米海，$\vb k$在那一层里。系数满足

$$
2\epsilon_{\vb k}\,g_{\vb k}-V\sum_{\vb k'}g_{\vb k'}=E\,g_{\vb k} .
$$

式中的求和和$\vb k$无关。它要是 0，$E$就等于某个$2\epsilon_{\vb k}$，不会低于 0。现在找${E<0}$的解，所以它不是 0，$g_{\vb k}$正比于$\frac1{2\epsilon_{\vb k}-E}$。代回去，两边约掉同一个数：

$$
1=V\sum_{\vb k}\frac1{2\epsilon_{\vb k}-E} .
$$

写${E=-|E|}$。状态很密，求和换成积分：

$$
1=N(0)V\int_0^{\hbar\omega_{\mathrm D}}\frac{\dd\epsilon}{2\epsilon+|E|}=\frac{N(0)V}2\ln\frac{2\hbar\omega_{\mathrm D}+|E|}{|E|} .
$$

$|E|$趋于 0 时，对数要多大有多大。所以$V$再小也有解，解出来就是要证的式子。
:::

读法：两个电子不搭理对方时，最低的能量是 0。现在低于 0，它们捆住了。$N(0)V$没有单位，量的是吸引有多强。

费米海帮了什么忙？看这张图。

![左右两幅，画的是同一架能量梯子，越往上横线越密。左幅写着空盒子，全空着，两个电子待在最低一级，从底下起涂色的一层里只有 2 级。右幅写着铺着费米海，下面 40 级占满了，两个电子只好待在费米能上面，从费米能起涂色的一层和左边一样宽，里面有 11 级](ladder.svg)

空盒子里，两个电子待在最底下，那里状态稀稀拉拉，$M$凑不大。铺上费米海，低处全占满了，它们只好从海面起步，那里的状态密密一排。海没有另外添一份力，只是把电子逼到了状态多的地方。

真的海面，比图里又密得多。把海拿走，吸引要多强才捆得住，第 5 题来算。

::anchor{id="def-cooper-pair"}
金属冷到:term[超导]{id="physics.condensed-matter.superconductivity"}时，费米面附近的电子靠一点吸引两个两个地结合，这样的两个电子叫作一个:term[库珀对]{id="physics.condensed-matter.cooper-pair"}（Cooper pair）。它的电荷是$-2e$。这一节只讲最常见的一种，两个电子动量相反，自旋也相反。

读法：两个电子搭伴，说的是它们在动量上怎样配，不是在空间里挨得多近。

为什么单独起名：单个电子做不到的事，成了对就做得到，后面一样一样地看。

边界情况：没有费米海也能捆成的两个粒子，像氢分子里的两个原子，不叫库珀对。

那个指数也值得看一眼。把$e^{-2/N(0)V}$在${V=0}$处展开成$V$的幂级数，每一项的系数都是 0，和[强电场撕开真空](lesson:physics.quantum-field-theory.klein-paradox)的指数一个样子。所以把吸引当成小小的修正，一阶一阶地加，加到多少阶也看不见超导。五十年代中期，真有人这样细细算过，没有算出来。

库珀的模型还有一处是假的。海里的电子也互相吸引，凭什么不许动？一对肯结伴，别的也肯，费米海自己先就站不住了。得让全部电子一起来。

### 电子数可以不定

全部的对一起写，有一样东西要先放开，就是电子的总数。

看两只小盒子，一共只有一对电子，在左、在右各一半的机会：

$$
\tfrac1{\sqrt2}\bigl(\ket{1,0}+\ket{0,1}\bigr) .
$$

总数是 1 对，清清楚楚。可是只看左边一只，0 对和 1 对都有份，个数就不定。电子没有无中生有，只是两只盒子有来往。

一大块:term[超导体]{id="physics.condensed-matter.superconductivity"}里，随手划出一块来，也是这样。[个数不同的状态](lesson:physics.quantum-mechanics.second-quantization#def-fock-space)本来就可以叠加，用产生算符（creation operator）写起来很方便。

不放心总数乱跑，可以查一查它的起伏。和总数比，起伏小得看不见。这样写是为了好算，总数能不能真的定死，是另一个问题。两件事都放在第 8 题。

### 一对一对地问

费米海里，$\vb k\uparrow$和$-\vb k\downarrow$这一对位子，要么坐着一对电子，要么空着。把这样的一对位子叫作一格。1957 年初，研究生施里弗（Robert Schrieffer）在纽约的地铁上想出一个写法：让每一格停在「有」和「空」的叠加里。

::anchor{id="def-bcs-state"}
${\ket{\mathrm{BCS}}=\prod_{\vb k}\bigl(u_{\vb k}+v_{\vb k}\,\hat c^\dagger_{\vb k\uparrow}\hat c^\dagger_{-\vb k\downarrow}\bigr)\ket0}$叫作 BCS 状态（BCS state），其中$\ket0$是真空态，${|u_{\vb k}|^2+|v_{\vb k}|^2=1}$。$|v_{\vb k}|^2$是这一格坐着一对电子的机会，$|u_{\vb k}|^2$是空着的机会。

读法：每一格是一个[两能级系统](lesson:physics.quantum-mechanics.hilbert-space#def-two-level-system)（two-level system），用两个数说尽，和自旋$\frac12$的数学一模一样。

为什么这样写：格和格只是相乘，算平均值时可以一格一格地来。整对的算符互相对易，连乘的次序也不必管。

边界情况：费米海也在里面。海里的格${v=1}$，海外的格${u=1}$，没有一格是叠加。

能量也按格来写，$u$、$v$先都取实数。坐着一对，要付$2\epsilon_{\vb k}$。吸引做的事，是把一对从一格搬到另一格。

搬以前，$\vb l$格有，$\vb k$格空，这两格在 BCS 状态里的系数是$v_{\vb l}u_{\vb k}$。搬以后倒过来，系数是$u_{\vb l}v_{\vb k}$。

矩阵元$-V$连着搬以前和搬以后。算平均值，两头的系数都要乘上，四个数就都在里面。别的格没有动，各给一个 1：

$$
W=2\sum_{\vb k}\epsilon_{\vb k}v_{\vb k}^2-V\sum_{\vb k\ne\vb l}u_{\vb k}v_{\vb k}\,u_{\vb l}v_{\vb l} .
$$

前一项有个 2，因为一对有两个电子。后一项没有 2，因为搬过去和搬回来是两回事，求和里本来就各算了一次。

$W$是能量减去$\varepsilon_{\mathrm F}$乘电子数，这样电子数多一点少一点，都不占便宜。

看后一项。费米海里，每一格的$uv$都是 0，搬不动。只有既像有、又像空的格子，才出得上力。

可是要变成这样，海面以上就得坐上一点，海面以下就得空出一点。这样合不合算，每一格歪多少最好，要算一笔账。

算以前先画个样子。把每一格想成一支箭头，朝上是空，朝下是有，从朝上起歪了$\theta_{\vb k}$角。写成式子，就是

$$
u_{\vb k}=\cos\frac{\theta_{\vb k}}2,\qquad v_{\vb k}=\sin\frac{\theta_{\vb k}}2 .
$$

箭头竖直的一份是${\cos\theta_{\vb k}=u_{\vb k}^2-v_{\vb k}^2}$，水平的一份是${\sin\theta_{\vb k}=2u_{\vb k}v_{\vb k}}$。动能要海面以上的箭头朝上，海面以下的朝下。吸引要大家都往水平里倒。

::anchor{id="thm-gap-equation"}
**定理（能隙方程，gap equation）**　设能量只有动能和成对的吸引，把一对电子由一格搬到另一格的矩阵元，在${|\epsilon|<\hbar\omega_{\mathrm D}}$的一层里都是$-V$，${V>0}$，在别处是 0，层里一种自旋的态密度都是$N(0)$，金属块很大。在全部 BCS 状态里，$W$最低的那些，在层里满足${|v_{\vb k}|^2=\frac12\Bigl(1-\frac{\epsilon_{\vb k}}{E_{\vb k}}\Bigr)}$，${E_{\vb k}=\sqrt{\epsilon_{\vb k}^2+\Delta^2}}$，${\Delta>0}$由${1=N(0)V\int_0^{\hbar\omega_{\mathrm D}}\frac{\dd\epsilon}{\sqrt{\epsilon^2+\Delta^2}}}$定。${N(0)V\ll1}$时，${\Delta\approx2\hbar\omega_{\mathrm D}\,e^{-1/N(0)V}}$，它比费米海低${\frac12N(0)\Delta^2}$。

:::proof
**证明**：各格的$uv$相位都相同时，吸引那一项最低，所以取实数就够了。换成箭头歪的角度，

$$
W=\sum_{\vb k}\epsilon_{\vb k}(1-\cos\theta_{\vb k})-\frac V4\Bigl(\sum_{\vb k}\sin\theta_{\vb k}\Bigr)^2 .
$$

这里把${\vb k=\vb l}$的项也添了进去。它只占格数分之一，块很大时不计。

记${\Delta=V\sum_{\vb k}u_{\vb k}v_{\vb k}=\frac V2\sum_{\vb k}\sin\theta_{\vb k}}$。各个$\theta_{\vb k}$一起反号，$W$不变，所以取${\Delta\ge0}$。对$\theta_{\vb k}$求导，令它等于 0：

$$
\epsilon_{\vb k}\sin\theta_{\vb k}=\Delta\cos\theta_{\vb k} .
$$

这个方程有两支，箭头顺着水平是$\Delta$、竖直是$\epsilon_{\vb k}$的那个方向，或者背着它。取哪一支？把$\Delta$停在这时的值，记

$$
W_\Delta=\sum_{\vb k}\bigl[\epsilon_{\vb k}(1-\cos\theta_{\vb k})-\Delta\sin\theta_{\vb k}\bigr]+\frac{\Delta^2}V .
$$

$W_\Delta-W$是一个平方。所以不管箭头怎样转，${W\le W_\Delta}$，还没有转时两者相等。要是有一格背着，把它转到顺着，$W_\Delta$变低，$W$只会跟着更低。

所以最低的状态里，每一格都顺着：${\cos\theta_{\vb k}=\frac{\epsilon_{\vb k}}{E_{\vb k}}}$，${\sin\theta_{\vb k}=\frac\Delta{E_{\vb k}}}$。前一个给出$|v_{\vb k}|^2$，后一个代回$\Delta$的定义：

$$
\Delta=\frac V2\sum_{\vb k}\frac\Delta{E_{\vb k}} .
$$

$\Delta$不是 0 时约掉它。海面上下对称，求和换成积分，就是定理里的方程。积分随$\Delta$变大而变小，所以大于 0 的解只有一个。积分是${\operatorname{arsinh}\frac{\hbar\omega_{\mathrm D}}\Delta}$，所以${\Delta=\frac{\hbar\omega_{\mathrm D}}{\sinh(1/N(0)V)}}$，$N(0)V$很小时就是那个指数。

再比能量。BCS 状态里，一格的$\epsilon$项是${\epsilon-\frac{\epsilon^2}E}$，费米海里是${\epsilon-|\epsilon|}$。相减，每格多出${|\epsilon|-\frac{\epsilon^2}E}$。吸引那一项是$-\frac{\Delta^2}V$，其中的$\frac1V$用能隙方程换掉。

积分要用到${\int_0^a\frac{\epsilon^2}{\sqrt{\epsilon^2+\Delta^2}}\dd\epsilon=\frac12\Bigl(a\sqrt{a^2+\Delta^2}-\Delta^2\operatorname{arsinh}\frac a\Delta\Bigr)}$，对右边求导就能验。两处的$\operatorname{arsinh}$正好抵消：

$$
W-W_{\mathrm{FS}}=N(0)\Bigl[(\hbar\omega_{\mathrm D})^2-\hbar\omega_{\mathrm D}\sqrt{(\hbar\omega_{\mathrm D})^2+\Delta^2}\Bigr]\approx-\tfrac12N(0)\Delta^2 .
$$

${\Delta=0}$也是一个解，就是费米海。它的能量高一些。
:::

读法：每支箭头都像小磁针，顺着一个「磁场」站好。竖直的一份由自己的$\epsilon$给，水平的一份$\Delta$由别的格一起给。别的格越歪，$\Delta$越大，自己也就越歪。

挑几格看看，$\epsilon$以$\Delta$为单位：

| $\epsilon$ | $-2.4$ | $-0.75$ | $0$ | $0.75$ | $2.4$ |
| --- | --- | --- | --- | --- | --- |
| 有一对的机会$v^2$ | 0.96 | 0.80 | 0.50 | 0.20 | 0.04 |
| 出力的大小$uv$ | 0.19 | 0.40 | 0.50 | 0.40 | 0.19 |

正在海面上的一格最拿不定主意，出力也最大。深处的几乎总是有，高处的几乎总是空，力气都小。

一格单独歪不起来，要歪就一起歪。让大家合起来造一个场，每一个再单独去顺从它，这样的办法叫作平均场（mean field）。[磁铁](lesson:physics.thermal-physics.ising-model)怎样自己排齐，也是这样算的。

指数是$-\frac1{N(0)V}$，库珀的那个是$-\frac2{N(0)V}$，差了一倍。为什么，第 5 题来想。

::anchor{id="def-bcs-theory"}
金属里的电子靠:term[声子]{id="physics.condensed-matter.phonon"}得到一点吸引，结成:term[库珀对]{id="physics.condensed-matter.cooper-pair"}，所有的对处在同一个 BCS 状态里，由此推出:term[超导]{id="physics.condensed-matter.superconductivity"}的各种性质，这样的理论叫作:term[BCS 理论]{id="physics.condensed-matter.bcs-theory"}（BCS theory）。1957 年，巴丁（John Bardeen）、库珀、施里弗发表了它，名字就取自三人的姓。

边界情况：真的吸引不会到$\hbar\omega_{\mathrm D}$就忽然没有，也不会处处一样大。这样假设只为算得出来。吸引弱时，下面几个比值几乎不受影响。

现在可以还一笔账了。超导省下的能量，摊到每个原子为什么那么小？

真正歪了的，只有离海面约$\Delta$以内的格，大约$N(0)\Delta$个，每格省下约一个$\Delta$。合起来就是$\Delta^2$乘一个态密度。由${N(0)=\frac{3N}{4\varepsilon_{\mathrm F}}}$，摊到每个电子是$\frac38\cdot\frac{\Delta^2}{\varepsilon_{\mathrm F}}$。

铅的费米能约$9.5\,\mathrm{eV}$，$\Delta$照下面的定理约$1.1\,\mathrm{meV}$，每个原子 4 个电子。算出来，每个原子省下约$2\times10^{-7}\,\mathrm{eV}$。[由临界磁场量到的](lesson:physics.condensed-matter.meissner-effect#thm-condensation-energy)约$5\times10^{-7}\,\mathrm{eV}$。

量到的是算的两倍半，因为铅的吸引不算弱，状态也比自由电子的密。量级是对的。

电子之间的静电能，每个原子约有几个电子伏。这点能量藏在里面，难怪找了四十多年。

### 拆开一对要多少

:term[BCS 理论]{id="physics.condensed-matter.bcs-theory"}说的「对」，看不见摸不着。怎样去量？拆一对试试。

设$\vb k\uparrow$坐着一个落单的电子，$-\vb k\downarrow$空着。这一格就再也坐不进一对，别的对也搬不进来。它原来给$W$的一份是

$$
2\epsilon v^2-2\Delta uv=\epsilon\Bigl(1-\frac\epsilon E\Bigr)-\frac{\Delta^2}E=\epsilon-E .
$$

现在只剩落单的那个电子的$\epsilon$。两者相减，正好是$E$。别的格原来都站在最合适的角度上，缺了一格也几乎不用动。

::anchor{id="def-superconducting-gap"}
在 BCS 状态里添出一个落单的电子，$W$要高出${E_{\vb k}=\sqrt{\epsilon_{\vb k}^2+\Delta^2}}$，至少是$\Delta$。这个$\Delta$叫作:term[超导能隙]{id="physics.condensed-matter.superconducting-gap"}（superconducting gap）。总数不变，拆开一对得到两个落单的，至少要$2\Delta$。

读法：普通金属里，要多小的能量都挑得动一个电子。这里最便宜的一份，也要$2\Delta$。

为什么要紧：$\Delta$身兼两职。它量大家歪得多齐，又量落单要罚多少。前一样看不见，后一样量得到。例 2 用微波去拆，第 3 题让电子隔着一层绝缘膜钻进去。

边界情况：有的书把$2\Delta$叫作能隙，查表时先看清是哪一个。这个能隙正好开在:term[费米面]{id="physics.condensed-matter.fermi-surface"}上，由电子自己合力撑着，一热就缩。晶体里:term[能带]{id="physics.quantum-mechanics.energy-band"}（energy band）之间的:term[能隙]{id="physics.quantum-mechanics.band-gap"}（band gap）由格子定，不是一回事。

落单的这些激发也叫:term[准粒子]{id="physics.condensed-matter.quasiparticle"}（quasiparticle）。[金属的电阻与准粒子](lesson:physics.condensed-matter.electrical-resistivity)里，准粒子的能量从费米能量起。这里的$E_{\vb k}$从整块:term[超导体]{id="physics.condensed-matter.superconductivity"}最低的那个状态量起，在费米面上也不是 0。

[能带中的电子与有效质量](lesson:physics.quantum-mechanics.bloch-electrons)第 8 题问过，超导是不是碰撞越来越少的尽头。有了$2\Delta$，电阻为什么是 0，说得出大概了。

让每一对的总动量都是同样的一小份，整块就带着电流。普通金属里，杂质一次挡下一个电子，电流一点一点地漏掉。这里要挡下一个，先得拆开一对，付出$2\Delta$。

省得回来吗？拿铝来算，每平方毫米走$100\,\mathrm A$，全部电子每秒只挪三毫米多。把一个电子从最前头挡到最后头，最多省下约$8\times10^{-8}\,\mathrm{eV}$。拆一对却要$3.6\times10^{-4}\,\mathrm{eV}$，是它的四千多倍，杂质拆不动。

不拆，把一对整个挡到别的动量上去，行不行？那一对就和大家的步子不合，别的对搬不进来，它也搬不出去，成对省下的那一份就丢了。所以要停就得大家一起停，一两个杂质办不到。

温度不是 0 时，已经有一些电子落单，它们照样会撞。可是成对的那些不停，电流由它们带着走，电阻还是 0。

### 热起来，对就散了

有温度，一格就有四种情形，记${x=e^{-E/\kB T}}$：

| 情形 | 能量 | 权重 | 出力 |
| --- | --- | --- | --- |
| 最低的状态 | 0 | $1$ | 正常 |
| $\vb k\uparrow$落单 | $E$ | $x$ | 不出力 |
| $-\vb k\downarrow$落单 | $E$ | $x$ | 不出力 |
| 两样激发都有 | $2E$ | $x^2$ | 倒着出力 |

第四种仍是「有」和「空」的叠加。把两种并排写出来，$\ket0$在这里只说这一格空着：

$$
\begin{aligned}
\text{最低的状态：}&\quad\bigl(u+v\,\hat c^\dagger_{\vb k\uparrow}\hat c^\dagger_{-\vb k\downarrow}\bigr)\ket0,\\
\text{两样激发都有：}&\quad\bigl(-v+u\,\hat c^\dagger_{\vb k\uparrow}\hat c^\dagger_{-\vb k\downarrow}\bigr)\ket0 .
\end{aligned}
$$

两者正交。出力看两个系数的乘积，前一个是$uv$，后一个是$-uv$，大小一样，方向倒了过来。平均下来，这一格的力气打了折扣：

$$
\frac{1-x^2}{(1+x)^2}=\frac{1-x}{1+x}=\tanh\frac E{2\kB T} .
$$

落单的越多，$\Delta$越小。$\Delta$越小，落单又越便宜。所以越热垮得越快，到某一个温度就垮光了。

::anchor{id="thm-bcs-ratio"}
**定理（能隙和转变温度）**　设能隙方程那条定理的条件都满足，${N(0)V\ll1}$，金属处在平衡。那么温度$T$时的$\Delta$由${1=N(0)V\int_0^{\hbar\omega_{\mathrm D}}\frac1E\tanh\frac E{2\kB T}\dd\epsilon}$定，${E=\sqrt{\epsilon^2+\Delta^2}}$。$\Delta$随温度升高而变小，到${\kB T_{\mathrm c}\approx1.13\,\hbar\omega_{\mathrm D}\,e^{-1/N(0)V}}$时降到 0。绝对零度时的$\Delta$满足${2\Delta\approx3.53\,\kB T_{\mathrm c}}$。

:::proof
**证明思路**：把每格的折扣乘进${\Delta=V\sum uv}$，照旧约掉$\Delta$，得到第一个方程。

温度升高，$\tanh$变小，积分就变小。等号要保住，$\Delta$只好跟着变小，把积分补回来。

到了转变温度，$\Delta$是 0，$E$就是$\epsilon$。吸引弱时$\hbar\omega_{\mathrm D}$比$\kB T_{\mathrm c}$大得多，这个积分用数值算出来是

$$
\int_0^{\hbar\omega_{\mathrm D}}\frac1\epsilon\tanh\frac\epsilon{2\kB T_{\mathrm c}}\dd\epsilon\approx\ln\frac{1.134\,\hbar\omega_{\mathrm D}}{\kB T_{\mathrm c}} .
$$

它等于$\frac1{N(0)V}$，解出$T_{\mathrm c}$。再和绝对零度的$2\hbar\omega_{\mathrm D}e^{-1/N(0)V}$相除，指数、$\omega_{\mathrm D}$都约掉，只剩${\frac4{1.134}\approx3.53}$。
:::

读法：$\omega_{\mathrm D}$、$N(0)$、$V$，每种金属各不相同，算准哪一个都难。可是把两个量到的数相除，它们全没有了。

和实验对一对，看$2\Delta$是$\kB T_{\mathrm c}$的几倍。纯铝量到 3.4，锡量到 3.5 到 3.7。式子里一个可调的数也没有。铅、汞的吸引不算弱，对得就差些，铅是 4.4。

开头的问题也有了答案。$T_{\mathrm c}$正比于$\omega_{\mathrm D}$。离子之间的弹簧不变，质量$M$变大，$\omega_{\mathrm D}$就照$M^{-1/2}$变小。

原子核不带电流，它管的是电子之间的那点吸引。核越重，晶格越迟钝，吸引管得到的那一层就越薄。

其实 1922 年，昂内斯（Heike Kamerlingh Onnes）和蒂恩（Willem Tuyn）就拿两种来历的铅比过，铀矿里的铅轻一点。他们没有看出差别。1951 年有人回头估算，照平方根的规律，只该差约$0.025$开。

边界情况：平方根的规律，靠的是$N(0)V$不随质量变。真的金属里，剩下的排斥也和$\omega_{\mathrm D}$有关，指数就会偏离$\frac12$。钌的几乎是 0。

### 欠着的四件事

[超导环](lesson:physics.quantum-mechanics.aharonov-bohm#thm-flux-quantization)那里借过四条事实，[迈斯纳效应与伦敦方程](lesson:physics.condensed-matter.meissner-effect)又留下一个「刚」字。现在对一对。

- 电子成对。每对的电荷是$-2e$，磁通量就是$\frac h{2e}$一份。
- 所有的对共用一个波函数。每一格的「有」和「空」之间可以差一个相位，把$v_{\vb k}$换成$e^{i\varphi}v_{\vb k}$就是。各格的$\varphi$不一样，出的力就互相抵消，$\Delta$变小。所以大家都用同一个$\varphi$，它就是共用的波函数的相位。
- 电流正比于概率流。$\varphi$随地方慢慢变，就是每一对都带着同样的一份动量，电流照电荷$-2e$的粒子去算。
- 磁场只进表面。这一条靠的是「刚」。

::anchor{id="def-rigidity"}
磁场想改动波函数，得把别的状态掺进来。照:term[BCS 理论]{id="physics.condensed-matter.bcs-theory"}，绝对零度时，别的状态至少高出$2\Delta$。磁场又弱、又变得缓，掺进来的就少得可以不计，波函数几乎原样不动，这就是「刚」（rigidity）。

波函数不动，表面就起一层电流，把磁场挡住，:term[伦敦方程]{id="physics.condensed-matter.london-equation"}（London equation）说的就是这件事。普通金属的电子也有这样一份电流，磁场却照样进去。因为那里的状态一个挨着一个，随便一推就掺进来一堆，它们另给出一份反着的电流。

两份几乎抵消，剩下的一点点挡不住磁场。各有多少，要用微扰一项项加，篇幅很长，这里只叙述，不推。

接近$T_{\mathrm c}$时，落单的越来越多，它们不刚。伦敦方程里的$n_{\mathrm s}$跟着变小，磁场就钻得越来越深。

四条里还剩一点没有用上。一块:term[超导体]{id="physics.condensed-matter.superconductivity"}有自己的$\varphi$，两块挨在一起，两个$\varphi$不一样时会怎样？见[约瑟夫森效应](lesson:physics.condensed-matter.josephson-effect)。

## 几何图像

:::anim{component="function-plot"}
range: { x: [-3.5, 3.5], y: [-0.05, 1.1] }
functions:
  - expr: "(1 - x/sqrt(x^2 + 0.00001))/2"
    label: |
      费米海
  - expr: "(1 - x/sqrt(x^2 + 1))/2"
    label: |
      BCS 状态
:::

横轴是一格里每个电子的能量$\epsilon$，以$\Delta$为单位，0 就是:term[费米面]{id="physics.condensed-matter.fermi-surface"}。纵轴是这一格坐着一对电子的机会$|v|^2$。

费米海是一级台阶，左边全有，右边全空。BCS 状态把台阶抹成了斜坡，斜坡上的格才是既像有、又像空的。离海面远的地方，两条线几乎重合，深处的电子好像什么事也没有发生。

:::anim{component="function-plot"}
range: { x: [-5, 5], y: [0, 5.2] }
functions:
  - expr: "abs(x)"
    label: |
      普通金属
  - expr: "sqrt(x^2 + 1)"
    label: |
      超导体
:::

添出一个落单的电子，或者留下一个空位，至少要多少能量。横轴同上，纵轴也以$\Delta$为单位。

普通金属的两条斜线在费米面上碰到 0。:term[超导体]{id="physics.condensed-matter.superconductivity"}的一条在那里抬了起来，最低也有 1，这就是:term[超导能隙]{id="physics.condensed-matter.superconducting-gap"}。远处两条线又合到一起，能量高的电子不在乎这道隙。

## 例题

### 例 1　一对电子有多大

铝在$1.18\,\mathrm K$变成:term[超导体]{id="physics.condensed-matter.superconductivity"}。每立方米铝有$1.81\times10^{29}$个能跑的电子，费米能是$11.7\,\mathrm{eV}$，费米速率照自由电子算是${v_{\mathrm F}=2.03\times10^6\,\mathrm{m/s}}$。

一个:term[库珀对]{id="physics.condensed-matter.cooper-pair"}里的两个电子，大约离多远？边长这么大的一小块铝里，一共挤着多少对？

**为什么想到这么做**：一对电子由许多格拼成，要紧的是离:term[费米面]{id="physics.condensed-matter.fermi-surface"}约$\Delta$以内的那些。能量的范围窄，波矢（wave vector）的范围就窄。范围窄的波拼出来的波包（wave packet）很宽，所以大小可以由$\Delta$倒推。

**推导**：由${2\Delta=3.53\,\kB T_{\mathrm c}}$，铝的${\Delta\approx0.18\,\mathrm{meV}}$。铝的$T_{\mathrm c}$，各家的表不全一样。这一节都取$1.18\,\mathrm K$，和[序参量与朗道理论](lesson:physics.condensed-matter.landau-theory)第 4 题是同一个数。[迈斯纳效应与伦敦方程](lesson:physics.condensed-matter.meissner-effect)的表里是$1.14\,\mathrm K$，换成它，下面的数只变百分之三四。

能量宽$\Delta$，波矢约宽$\frac\Delta{\hbar v_{\mathrm F}}$，所以大小约是$\frac{\hbar v_{\mathrm F}}\Delta$。书上习惯再除以$\pi$：

$$
\xi_0=\frac{\hbar v_{\mathrm F}}{\pi\Delta}=\frac{6.58\times10^{-16}\times2.03\times10^6}{\pi\times1.79\times10^{-4}}\,\mathrm m\approx2.4\,\mu\mathrm m .
$$

铝里的电子，由热容看，约比自由电子重一半，速率就要小一些，这样算出约$1.6\,\mu\mathrm m$。取个整数，$2\,\mu\mathrm m$，约七千个原子排成一行。

再数对。每立方米、每电子伏，一种自旋的状态有

$$
N(0)=\frac{3\times1.81\times10^{29}}{4\times11.7}\approx1.16\times10^{28} .
$$

真正歪了的格，取宽$\Delta$的一段来估。边长$2\,\mu\mathrm m$的一块，体积是$8\times10^{-18}\,\mathrm{m^3}$：

$$
1.16\times10^{28}\times1.79\times10^{-4}\times8\times10^{-18}\approx1.7\times10^7 .
$$

段取多宽算「歪了」，是人为的，所以这个数差几倍也不奇怪。

一对电子占的地方里，还叠着一千多万对别的。它们不是一颗颗小分子。倒像一个大舞池，每个人的舞伴都在老远的地方，中间隔着无数别的人。

1956 年，库珀自己估的也是这样：一对摊开约$10^{-4}\,\mathrm{cm}$，同一处叠着百万到千万对。

### 例 2　铝不吃哪种微波

1957 年，比昂迪（Manfred Biondi）、加芬克尔（Myron Garfunkel）、麦库布里（A. O. McCoubrey）发表了一项测量。他们用微波（microwave）照冷到:term[超导]{id="physics.condensed-matter.superconductivity"}的铝。频率高过某一处，吸收忽然变强。

铝的转变温度是$1.18\,\mathrm K$。冷到接近绝对零度，界线在哪个频率？没有那么冷时，界线往哪边挪？

**为什么想到这么做**：吸收一个光子，就要把它的能量交给电子。最便宜的一笔是拆开一对。光子付不起，就只好被弹回去。

**推导**：光子的能量是$hf$。绝对零度时，没有落单的电子，吸收只能靠拆对，要${hf\ge2\Delta}$。由:term[BCS 理论]{id="physics.condensed-matter.bcs-theory"}的比值，

$$
2\Delta=3.53\times8.617\times10^{-5}\times1.18\,\mathrm{eV}\approx0.359\,\mathrm{meV} .
$$

除以${h=4.136\times10^{-15}\,\mathrm{eV\cdot s}}$，${f\approx87\,\mathrm{GHz}}$，波长约$3.5\,\mathrm{mm}$。频率更低的弹回来，更高的才被吃进去一部分。

热起来，$\Delta$变小，界线往低频挪，到$T_{\mathrm c}$挪到 0。这时已经有落单的电子，它们不用拆对，低频的也收得下一点。所以界线以下的吸收不再是 0。

后来有人换一条路，由纯铝的:term[临界磁场]{id="physics.condensed-matter.critical-field"}（critical field）随温度怎样变来推。各个方向平均，$2\Delta$约是$3.43\,\kB T_{\mathrm c}$，合$84\,\mathrm{GHz}$，和算的只差百分之三。

无线电波段的光，每个光子只有可见光的几千分之一那么大的能量。拆开一对，这就够了。

## 常见误区

- 「电子之间冒出了一种新的、互相吸引的力。」从头到尾只有正负电荷之间的力。第一个电子拉离子，离子再拉第二个，中间隔了一会儿，算总账时成了吸引。
- 「$2\Delta$是两个电子捆在一起的能量，是它们俩之间的事。」它由所有的格一起定。别的对拆得多了，剩下的一对也变得好拆，到$T_{\mathrm c}$就一点也不用付了。
- 「只要成了对，电阻自然就没有。」还要所有的对共用一个相位。有些很脏的薄膜，冷下来电子成了对，相位却各走各的，结果是绝缘体。
