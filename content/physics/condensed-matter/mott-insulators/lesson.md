---
id: physics.condensed-matter.mott-insulators
title: |
  莫特绝缘体与哈伯德模型
goal: |
  会用哈伯德模型说明排斥怎样把该导电的电子卡在原地，并由两个格点算出反铁磁的耦合。
prerequisites: [physics.condensed-matter.tight-binding, physics.quantum-mechanics.second-quantization, physics.quantum-mechanics.degenerate-perturbation]
minutes: 124
summary: |
  排斥使电子各守一格，借道跳一跳又使相邻的自旋相反。
status: reviewed
---

## 这一节要回答的问题

四个格子围成一圈，放进三个电子。设排斥大得不许两个电子挤在同一格，所以总有一格空着。隔壁的电子能跳进空格，空格就绕着圈跑。

2020 年，代尔夫特的一组人用四个量子点（quantum dot）搭出了这样的一圈。能量最低时，三个电子的自旋（spin）排得整整齐齐。

这里没有磁铁，能量里也没有哪一项写着「自旋要平行」。是什么把它们拉齐的？

## 讲解

### 跳一次省多少，挤一下贵多少

先看一笔旧账。氧化钴（cobalt oxide）每格的电子数是奇数，照[数电子的办法](lesson:physics.quantum-mechanics.band-structure#def-metal-insulator)，总有能带（energy band）填不满，它该是金属。实际上它是很好的绝缘体（insulator）。

1937 年，德布尔（Jan de Boer）和费尔韦（Evert Verwey）在布里斯托尔的一个会上摆出了这类氧化物。派尔斯（Rudolf Peierls）当场指了一条路：别忘了电子互相排斥。莫特（Nevill Mott）后来接着想了许多年。

要算的只有两笔。第一笔，铺开省多少。拿方格子来说，电子守在一格里，能量是$E_0$。它要是能铺满整片，照[紧束缚的能带](lesson:physics.condensed-matter.tight-binding#thm-one-atom-band)，最低能到${E_0-4t}$，$t$是跳动的能量。

第二笔，挤一下贵多少。铺开的电子互相不躲，常有两个落在同一格，每碰上一次要多付一份$U$。

从每格恰好一个电子出发，搬走一个，放到远处的格子上。那里挤了两个，付$U$。

这样一来，多出来的电子能跑，留下的空格也能跑。设能带宽$W$，它们各自至多省下约半个带宽。净花的大约是

$$
U-W .
$$

$U$比$W$大得多，搬动一个总要花钱，电子就各守一格。$U$比$W$小得多，搬动反而省钱，电子自己就散开了。所以分界该在两者差不多大的地方。

这是估计，不是证明。空格跑过去，身后的电子都挪了一格，自旋的次序乱了，它省的到不了半个带宽。有的格子很特别，$U$再小也不导电，后面就会碰到。

钴离子最外面那些电子伸得不远，搭到隔壁的只有一点点，$t$小。它们又挤在很小的地方，$U$大。氧化钴落在各守一格的那一头。

### 哈伯德模型

两笔账可以写进一个式子。跳动是一份[单体算符](lesson:physics.quantum-mechanics.second-quantization#thm-one-body-operator)。同一格的排斥，由[两体算符](lesson:physics.quantum-mechanics.second-quantization#thm-two-body-operator)推出过，是${U\sum\hat n_{i\uparrow}\hat n_{i\downarrow}}$。

::anchor{id="def-hubbard-model"}
设晶体的每一格只留一个状态，每种自旋至多放一个电子，电子只跳到最近的邻居，两个电子挤在同一格时才互相排斥。能量从电子守在一格里量起，写成${\hat H=-t\sum_{\langle ij\rangle,\sigma}\bigl(\hat c_{i\sigma}^\dagger\hat c_{j\sigma}+\hat c_{j\sigma}^\dagger\hat c_{i\sigma}\bigr)+U\sum_i\hat n_{i\uparrow}\hat n_{i\downarrow}}$，$\langle ij\rangle$走遍相邻的两格，每对只数一次，${t>0}$，${U>0}$。这叫作:term[哈伯德模型]{id="physics.condensed-matter.hubbard-model"}（Hubbard model）。

读法：跳一次，值$t$。挤一下，罚$U$。别的都不管。

跳动的能量，[产生与湮灭算符](lesson:physics.quantum-mechanics.second-quantization#thm-hopping-energy)那一节记作$J$。这一节照固体的习惯写$t$，它不是时间。$J$留给自旋之间的耦合。跳动前面的号取负，后面有一处结论要靠它，用到时再说。

为什么这样定义：能带要电子能跑，绝缘要电子怕挤，少了哪一项都看不见两者的争斗。1963 年，哈伯德（John Hubbard）、古茨维勒（Martin Gutzwiller）、金森顺次郎（Junjiro Kanamori）三个人各自写下了它。

它是模型，略去了两样：每个原子别的能级，和隔着格子的排斥。别的电子会跑过来，把排斥挡掉一部分，旁边的原子也会分担。所以$U$不是孤零零一个离子里的排斥能，它要小得多。$t$和$U$多半靠实验来定，例 1 会看到差出多少。

边界情况：两头都好办。${U=0}$时，电子各走各的，回到能带，方格子每格一个电子时正好填一半，是金属。${t=0}$时每格一个，谁也不动。夹在中间就难了，一长串格子的情形 1968 年才有准确解，方格子的至今没有。

::anchor{id="def-mott-insulator"}
设晶体每格的粒子数是整数。照不计排斥的算法，粒子该能流动。实际上同一格里的排斥太贵，粒子各守各的格子，搬动一个要花一份有限的能量，所以冷的时候不流动。这样的物质叫作:term[莫特绝缘体]{id="physics.condensed-matter.mott-insulator"}（Mott insulator）。

读法：普通的绝缘体是座位全满，莫特绝缘体是座位明明空着一半，谁也不肯挤过去。

为什么单独起名：两者动不了的原因不同。前者怨[泡利不相容原理](lesson:physics.quantum-mechanics.identical-particles#thm-pauli)，后者怨排斥。假如能把排斥关掉，后者就通了，前者还是不通。

边界情况：每格的个数要是整数。平均每格 0.9 个，总有空格能跑。定义里写「粒子」，因为冷原子也算，那里的粒子可以是玻色子（boson）。

真的氧化物比模型复杂。要在钴上多放一个电子，可以从另一个钴上拿，也可以从旁边的氧上拿。后者可能更便宜，所以有人把氧化钴另归一类。

还有一场更老的争论：绝缘究竟该怪排斥，还是怪磁矩排出来的花样？2026 年还有人在争，见第 7 题。

### 最小的晶体：两格

一整块晶体解不动，先解两格。左右两格，放两个电子。

两个自旋都朝上时，每一格里已经有一个朝上的。泡利不相容原理（Pauli exclusion principle）不许再进一个，谁也跳不动，能量就是 0。

一上一下时，跳得过去。先把次序写定，

$$
\ket{\uparrow,\downarrow}=\hat c_{1\uparrow}^\dagger\hat c_{2\downarrow}^\dagger\ket0,\quad
\ket{\downarrow,\uparrow}=\hat c_{1\downarrow}^\dagger\hat c_{2\uparrow}^\dagger\ket0,\quad
\ket{2,0}=\hat c_{1\uparrow}^\dagger\hat c_{1\downarrow}^\dagger\ket0,\quad
\ket{0,2}=\hat c_{2\uparrow}^\dagger\hat c_{2\downarrow}^\dagger\ket0 .
$$

把跳动作用在前两个上。$\ket{\uparrow,\downarrow}$里，左边的跳到右边，得$\ket{0,2}$，右边的跳到左边，得$\ket{2,0}$。$\ket{\downarrow,\uparrow}$里，跳完以后朝下的排在前面，换回规定的次序要变一次号。所以

$$
\begin{aligned}
\hat H\ket{\uparrow,\downarrow}&=-t\bigl(\ket{2,0}+\ket{0,2}\bigr),\\
\hat H\ket{\downarrow,\uparrow}&=+t\bigl(\ket{2,0}+\ket{0,2}\bigr) .
\end{aligned}
$$

两式相加，得 0。${\ket{\uparrow,\downarrow}+\ket{\downarrow,\uparrow}}$属于[三重态](lesson:physics.quantum-mechanics.adding-angular-momenta#def-singlet-triplet)（triplet state），它和两个都朝上的一样，跳不动。两式相减就不抵消，那是单态（singlet state）。

::anchor{id="thm-two-site-hubbard"}
**定理（两格两个电子）**　设:term[哈伯德模型]{id="physics.condensed-matter.hubbard-model"}只有两格，放两个电子，能量从各守一格量起。那么三重态的三个状态，能量都是 0。单态有三个能量，是$U$和${\frac U2\pm\sqrt{\frac{U^2}4+4t^2}}$。最低的是${E_{\mathrm s}=\frac U2-\sqrt{\frac{U^2}4+4t^2}}$，它总小于 0。

:::proof
**证明**：三重态上面已经看过，两个电子各守一格，跳动作用上去是 0，排斥也是 0。

单态里取三个正交、长度是 1 的状态，

$$
\ket s=\tfrac1{\sqrt2}\bigl(\ket{\uparrow,\downarrow}-\ket{\downarrow,\uparrow}\bigr),\qquad
\ket{d_\pm}=\tfrac1{\sqrt2}\bigl(\ket{2,0}\pm\ket{0,2}\bigr) .
$$

由上面两式，${\hat H\ket s=-\sqrt2\,t\bigl(\ket{2,0}+\ket{0,2}\bigr)=-2t\ket{d_+}}$。算符是厄米的，所以${\hat H\ket{d_+}=U\ket{d_+}-2t\ket s}$。$\ket{d_-}$连不到$\ket s$，它自己就是定态，能量是$U$。剩下的是二阶矩阵

$$
\begin{pmatrix}0&-2t\\-2t&U\end{pmatrix} ,
$$

用[两能级的准确解](lesson:physics.quantum-mechanics.perturbation-theory#thm-two-level-exact)，就得到那两个能量。六个状态，三个三重的，三个单的，齐了。
:::

读法：自旋相反的一对有路可走，自旋相同的一对没有。有路就能省能量，所以相反的总比相同的低。

能量里一个字也没有提到自旋。差别全从「同一格里容不下两个同样的」来。

两头看一看。${U=0}$时，${E_{\mathrm s}=-2t}$，两个电子都进了铺在两格上的那个低的状态，各省$t$。$U$比$t$大得多时，把根号展开，

$$
E_{\mathrm s}\approx-\frac{4t^2}U .
$$

$U$再大也不是 0。

### 借道跳一跳

第二头值得慢慢看。$U$远大于$t$，挤在一格要付的$U$，电子付不起。可是它可以跳过去马上跳回来，能量因此低一点。

[简并微扰论](lesson:physics.quantum-mechanics.degenerate-perturbation)第 5 题里，电子隔着高处的一站从左端到右端，也是这样借的道。

自旋相同的两个，连借道也不许。所以每一对邻居都偏爱相反。

这句话可以写成一个只含自旋的算符。排斥很强时，每格一个的那些状态，能量就约等于这个算符的能量。严格的说法是下面的定理，除以$\frac{t^2}U$是为了把这点很小的能量放大了看。

::anchor{id="thm-superexchange"}
**定理（每格一个，排斥很强）**　设:term[哈伯德模型]{id="physics.condensed-matter.hubbard-model"}的格子数有限，电子数正好等于格子数。${t=0}$时，能量最低的是每格恰好一个的各个状态，能量都是 0。加上跳动，这些能量在${\frac tU\to0}$时除以$\frac{t^2}U$的极限，等于${\hat H_{\text{有效}}=J\sum_{\langle ij\rangle}\Bigl(\frac{\hat{\vb S}_i\cdot\hat{\vb S}_j}{\hbar^2}-\frac14\Bigr)}$的本征值除以$\frac{t^2}U$，其中${J=\frac{4t^2}U}$，$\hat{\vb S}_i$是第$i$格上电子的自旋。

:::proof
**证明**：把跳动当作微扰。从每格一个出发，跳一次，总有一格挤了两个，一格空着，能量高出$U$。所以每格一个的状态彼此之间，一次跳动连不上，要用那道第 5 题证过的二阶矩阵

$$
M_{kj}=\sum_m\frac{H'_{km}H'_{mj}}{0-U} .
$$

$m$是跳了一次以后的状态。跳第二次，要回到每格一个，只能从挤着的那格搬一个到空着的那格。所以来回用的是同一对邻居，每一对各算各的，加起来就行。

看一对邻居。把它们的两个产生算符换到最前面，至多添一个公共的正负号，剩下的就是两格的问题。三重态跳不动，给 0。单态跳过去成为$-2t\ket{d_+}$，再跳回来，给${-\frac{(2t)^2}U=-J}$。

再看[两个自旋的点积](lesson:physics.quantum-mechanics.adding-angular-momenta#thm-spin-dot-product)。它除以$\hbar^2$，在三重态里是$\frac14$，在单态里是$-\frac34$。各减去$\frac14$，正好是 0 和$-1$。乘上$J$，就和刚才的两个数一样。
:::

读法：电子各守一格以后，剩下的只有自旋。它们之间好像多了一项作用，一对邻居配成单态，就低$J$。光是一个朝上、一个朝下还不是单态。它是单态和三重态各一半，平均只低$\frac J2$。

::anchor{id="def-superexchange"}
粒子都守着自己的格子，却借道能量较高的、挤在一起的状态来回跳，相邻的自旋之间因此有了一项等效的作用。这种作用叫作:term[超交换]{id="physics.condensed-matter.superexchange"}（superexchange）。

读法：谁也没有真的搬过去。只是有的自旋排法借得到道，有的借不到，能量就差了一点。

为什么带个「超」字：真的氧化物里，两个金属离子中间隔着一个氧。电子要借氧的道，比直接碰上的交换多绕一层。

1934 年，克拉默斯（Hendrik Kramers）先提出它。1950 年代，安德森（Philip Anderson）把它讲清楚了。

边界情况有三条：

- 这里${J>0}$，说的是相反的低。[伊辛模型](lesson:physics.thermal-physics.ising-model)、[自旋玻璃与记忆](lesson:physics.condensed-matter.spin-glasses)里${J>0}$是拉齐，两处的约定正好相反，查书时先看$J$前面的号。
- 借道的路不同，正负也会变。隔着氧拐了直角的，有的反倒爱平行。把电子换成玻色子，也会翻过来，见例 2。
- 它不是把[同一对状态里的排斥能](lesson:physics.quantum-mechanics.identical-particles#def-exchange-energy)换个名字。那里两个电子已经待在两个状态里，三重态躲得开，所以低。这里比的是谁跳得动，单态低。

磁学里有一句话，说的是铁磁：[让相邻磁矩排齐的不是磁力](lesson:physics.electromagnetism.magnetization#def-exchange-interaction)。这里的超交换给的是一正一反，来历同样不是磁力，例 1 拿数来比。

只有两格时，一对单态就到底了。格子一多就为难：每个自旋有好几个邻居，却只能和一个结成单态。方格子上的结果是一正一反地排开，黑格朝上，白格朝下。

这样的次序是:term[反铁磁的]{id="physics.condensed-matter.antiferromagnetism"}（antiferromagnetic）。它怎样抖动，见[海森伯模型与自旋波](lesson:physics.condensed-matter.spin-waves)。

### 空出一格，就全排齐了

回到开头的那一圈。四格，三个电子，$U$取无穷大，挤是不许的，借道也就没有了，${J=0}$。能省能量的只剩空格的跑动。

先翻到「几何图像」里的第一张图。空格绕了一圈，甲、乙、丙的座次变了。下面把这件事写成式子。

从空格后面一格开始，顺时针念三个电子的自旋，记作$\ket{h;s_1s_2s_3}$，$h$是空格的位置。空格顺时针挪一步，就是第一个电子往回跳进空格。再从新的空格往后念，次序成了${s_2s_3s_1}$。

正负号怎样？产生算符照念的次序写，第一个电子现在排到了最后，要越过另外两个。变两次号，等于没变。所以空格往哪边挪，都是干干净净的一份$-t$。

::anchor{id="thm-four-site-ring"}
**定理（四格一圈，三个电子）**　设:term[哈伯德模型]{id="physics.condensed-matter.hubbard-model"}是四格一圈，放三个电子，${U=\infty}$，${t>0}$。那么最低的能量是$-2t$，处在这个能量的，恰好是总自旋为$\frac32$的一组四个状态，不计整个的朝向只有一种。总自旋是$\frac12$的状态，能量至少是$-\sqrt3\,t$。

:::proof
**证明**：空格顺时针挪一步，记作$\hat T$，${\hat T\ket{h;s_1s_2s_3}=\ket{h+1;s_2s_3s_1}}$。它把基矢换成基矢，保持长度，逆就是倒着挪，所以${\hat H=-t(\hat T+\hat T^\dagger)}$。

$\hat T$的本征值是$e^{i\theta}$，能量是$-2t\cos\theta$。所以能量不低于$-2t$，等号只在${\hat T\ket\psi=\ket\psi}$时成立。

连挪四步，空格回到原位，三个自旋却轮换了一次，$s_1s_2s_3$成了$s_2s_3s_1$。所以${\hat T\ket\psi=\ket\psi}$要求轮换不改变自旋的状态。这样的自旋状态一共四个：

$$
\uparrow\uparrow\uparrow,\quad
\uparrow\uparrow\downarrow+\uparrow\downarrow\uparrow+\downarrow\uparrow\uparrow,\quad
\uparrow\downarrow\downarrow+\downarrow\uparrow\downarrow+\downarrow\downarrow\uparrow,\quad
\downarrow\downarrow\downarrow .
$$

从第一个起，用总自旋的降算符一级级降下来，得到的正是这四个，所以总自旋是$\frac32$。空格在一处时的状态定了，用$\hat T$推到别处也就定了。

自旋状态一共八维，和上面四个正交的还剩四维，在那里轮换一次乘上$e^{\pm2\pi i/3}$。三个自旋$\frac12$，先合两个得 1 或 0，再[加上第三个](lesson:physics.quantum-mechanics.adding-angular-momenta#thm-angular-momentum-addition)，总自旋只有$\frac32$和$\frac12$两种。$\frac32$的一组已经用完，所以剩下的都是$\frac12$。

这时${4\theta=\pm120^\circ}$，可以差$360^\circ$的整数倍。$\theta$离 0 最近的是$\pm30^\circ$，能量最低是${-2t\cos30^\circ=-\sqrt3\,t}$。
:::

读法：空格跑一圈，把三个电子的座次轮换了一遍。自旋排得齐，换了座次看不出来，各条路叠在一起加强。排得不齐，换过以后不是原来的样子，加强就打了折扣。

这就是开头的答案。拉齐它们的，是空格想跑得畅快。

四格的圈能涂成黑白两色。把空格落在白格上的状态统统反号，$-t$就变成$+t$，所以跳动的号在这里不要紧。涂不成黑白的格子，号就要紧了，前面写明${t>0}$，为的是那种时候。

一整块晶体呢？

::anchor{id="thm-nagaoka"}
**定理（长冈，Nagaoka's theorem）**　设哈伯德模型的格子是有限大的简单立方或:term[体心立方]{id="physics.condensed-matter.body-centered-cubic"}（body-centered cubic）格子，首尾相接，仍能涂成黑白两色，${U=\infty}$，电子比格子恰好少一个。那么能量最低时总自旋取到最大，不计整个的朝向，这样的状态只有一种。

读法：一整块晶体，空出一格，所有的自旋就全朝了同一边。

这是 1966 年长冈洋介（Yosuke Nagaoka）证的，一般的情形这里不证。道理和四格一样。空格沿各种小圈走，能把上下的排法换来换去。朝上的个数相同的，一种总能变成另一种。

负号怎样消掉？空格只有一个，算符换次序出的号就只看它从哪格挪到哪格。给空格的每个位置配好一个号，每一步的号就都一样。

这个号要是不合意，再照四格那样，把空格落在白格上的状态统统反号。这一步靠的是涂得成黑白两色。号一齐，各条路就都加强。

1989 年，田崎晴明（Hal Tasaki）把证明推广了，方格子也在内。换成别的圈会怎样，见第 5 题。

边界情况：恰好少一个，这一条硬，多空几格定理就不管了。$U$倒不必真的无穷大，格子的大小取定以后，够大就行。多大才够，要看格子有多大，见第 8 题。每格恰好一个时，$U$无穷大，谁也不动，各种排法一样低，什么也拉不齐。

$U$有限时，:term[超交换]{id="physics.condensed-matter.superexchange"}又回来了，它要相反。两边在四格的圈上较劲，准确算出来，$U$要超过$18.6t$，排齐的才赢。

代尔夫特的四个量子点，跳动的能量约$16\,\mathrm{\mu eV}$，排斥约$2.9\,\mathrm{meV}$。后者是前者的 180 倍，过了这条线。

排齐的比不齐的低得不多，只有${(2-\sqrt3)t}$上下，合不到$0.05\,\mathrm K$。量子点里的电子却有约$0.07\,\mathrm K$。所以他们没有干等它落到最低。他们改变电压，有时快，有时慢，看自旋跟不跟得上，由此认出了排齐的状态。

### 排斥很弱，方格子也站不稳

借道和空格，说的是排斥很强的一头。另一头呢？前面的估计说，$U$比带宽小得多时该是金属。

可是[紧束缚近似与石墨烯](lesson:physics.condensed-matter.tight-binding)留过一句话。方格子填一半，填满和空着的边界是斜放的正方形。对面两条边整条平移就能叠上，最容易站不稳。现在来看它怎样倒下。

叠上去要挪${\vb Q=\bigl(\frac\pi a,\frac\pi a\bigr)}$。由${E(\vb k)=-2t(\cos k_xa+\cos k_ya)}$，两个余弦都变号，所以

$$
E(\vb k+\vb Q)=-E(\vb k) .
$$

边界上能量是 0，挪过去还是 0。整条边界，每一点都配着一个能量相同的伙伴。

设自旋悄悄排出一点花样：黑格上朝上的平均多$m$个，朝下的少$m$个，白格反过来。朝上的电子到了白格，碰见的朝下的多，挨的罚就重。罚照平均值算，它看见的势能一格高一格低，高低各差${\Delta=Um}$。

这种一格一变的势能，正好把$\vb k$和${\vb k+\vb Q}$连起来，两者之间的矩阵元是$\Delta$，正负号不要紧。于是

$$
\begin{pmatrix}E&\Delta\\\Delta&-E\end{pmatrix}\quad\Rightarrow\quad\pm\sqrt{E^2+\Delta^2} .
$$

这和[氮化硼的蜂窝](lesson:physics.condensed-matter.tight-binding#thm-sublattice-gap)是同一笔算术。那里两种原子天生不同，这里的不同是电子自己排出来的。整条边界上同时裂开$2\Delta$，电子正好填满下面一半，成了绝缘体。

花样划不划算？先把填满的能量加起来。

可是一上一下碰在一格，只该罚一次。算朝上的电子时，罚记在它的势能里，算朝下的时候又记了一回。所以要扣回一份。

平均每格的排斥是${U\bigl(\frac12+m\bigr)\bigl(\frac12-m\bigr)}$，扣掉它以后，账是

$$
\underbrace{-\Bigl\langle\sqrt{E^2+\Delta^2}\Bigr\rangle}_{\text{省的}}\ \underbrace{{}+\frac{\Delta^2}U}_{\text{花的}}+\text{常数} ,
$$

尖括号是对所有$\vb k$平均。

花的是$\Delta^2$乘一个固定的数$\frac1U$。省的要把所有的$\vb k$加起来。$|E|$比$\Delta$大得多的状态，每个省约$\frac{\Delta^2}{2|E|}$。这也是$\Delta^2$乘一个数，离边界越近，这个数越大。

所以要看的是，这些数一路加到边界，加不加得到头。

一段一段地加就看得出。$|E|$最大是$4t$，从那里往下，每减一半算一段，

$$
4t\to2t\to t\to\cdots ,
$$

直到$|E|$不再比$\Delta$大得多为止。

往下挪一段，每个状态省的多一倍。状态的个数却至多少一半，因为方格子的状态越靠近边界越挤。两样一乘，下面一段省的不会比上面一段少。

$\Delta$越小，能分的段数越多，要多少有多少。花的却始终只有$\frac{\Delta^2}U$这一份。所以不管$U$有多小，花样小的时候总是省的压过花的。没有花样的那个金属，站不稳。

用平均值把账算完，结果是这样：

| $U$ | $t$ | $2t$ | $4t$ |
| --- | --- | --- | --- |
| $\Delta$ | $0.06t$ | $0.38t$ | $1.4t$ |

$U$小一点，缝就小得多，稍微热一点就看不出来了。

条件要说全：每格一个，只跳到最近的邻居，温度是零，又把别的电子只当平均值。跳到第二近的也算进来，两条边就叠不严，$U$要够大才行。

这样，绝缘有了两条路。排斥强的，电子先守住格子，再商量自旋怎么排。排斥弱的，自旋先排出花样，缝才跟着裂开。后一条是斯莱特（John Slater）1951 年提出的。

### 同一个模型，用光搭出来

固体里的$t$、$U$天生就定了，冷原子不是这样。几束激光叠成驻波（standing wave），亮暗相间，就是一片格子，叫作光格子（optical lattice）。光越强，格子越深，$t$越小，$U$还略大一点。要哪一个比值，拧光强就行。

2002 年，慕尼黑的一组人把铷-87 原子放进立方的光格子。铷-87 是玻色子，一格里$n$个，两两一对，排斥是${\frac U2n(n-1)}$。格子浅时，每个原子铺在许多格上。拧深到某一处，每格的个数定死了，成了:term[莫特绝缘体]{id="physics.condensed-matter.mott-insulator"}。

个数和步调此消彼长。原子铺得开时，各格的波步调一致，每格此刻有几个却说不准。个数说准了，步调就说不准。

分界在哪里？把邻居只当平均值来算，每格平均一个时，

$$
\frac U{zt}=3+2\sqrt2\approx5.83 ,
$$

$z$是邻居的个数，怎样算这里不推。立方格子${z=6}$，分界在${U\approx35t}$。

实验上，变化开始出现的地方，$\frac Ut$在二十几到三十几之间，对得上。2007 年有人不用平均值，用大规模的数值计算算到$29.3t$，平均值多估了约两成。

实验为什么没有看出这两成？光阱中间密、边上稀，各处不是同时变的。$\frac Ut$随光强又变得极快，读出来的只能是一段。这一段对得上 35，也容得下 29。

## 几何图像

![并排五幅小图，每幅是两行两列的四个方格。第一幅写着开始，左上格空着，右上是甲，右下是乙，左下是丙。第二幅写着挪一步，甲到了左上，右上空着。第三幅写着挪两步，乙到了右上，右下空着。第四幅写着挪三步，丙到了右下，左下空着。第五幅写着挪四步，甲到了左下，左上又空着，右上是乙，右下是丙。空着的格子画成虚线框](ring-walk.svg)

空格顺时针跑一圈，每一步都是隔壁的电子跳进来。空格回到了左上，三个电子却各往前换了一个座位。从空格往后念，甲乙丙成了乙丙甲。三个自旋朝同一边时，第一幅和第五幅分不出来。

![上下两行。上面一行标着自旋相反：第一对方格里左边朝上、右边朝下，箭头指向第二对方格，左格空着，右格里一上一下，再一个箭头指向第三对方格，左边朝下、右边朝上。三对方格下面依次写着能量 0、U、0。下面一行标着自旋相同：第一对方格里都朝上，箭头中间打了叉，第二对方格的左格空着，右格里两个都朝上，画成虚线，旁边写着放不下](borrowed-hop.svg)

借道跳一跳。相反的一对，能经过挤在一起的状态，来回都行，还能顺便对换。相同的一对，第一步就被拦住。

:::anim{component="function-plot"}
range: { x: [0, 1.05], y: [-1.75, 2.75] }
functions:
  - expr: "0.5 - sqrt(0.25 + 4*x^2)"
    label: |
      单态，最低的一条
  - expr: "0*x"
    label: |
      三重态
  - expr: "0.5 + sqrt(0.25 + 4*x^2)"
    label: |
      单态，最高的一条
  - expr: "1 + 0*x"
    label: |
      单态，中间的一条
  - expr: "-4*x^2 + 0*sqrt(1.75 - 4*x^2)"
    label: |
      只算借道一次
:::

两格两个电子的全部能量。横轴（图上写作 x）是$\frac tU$，纵轴（图上写作 y）是能量，以$U$为单位。三重态是一条平线，单态最低的一条总在它下面。

「只算借道一次」的那条是$-\frac{4t^2}U$。左边两条贴在一起，往右它掉得太快，那时电子不是偶尔借道，而是真的铺开了。

## 例题

### 例 1　是磁力排的队吗

铜氧化镧（lanthanum cuprate）$\mathrm{La_2CuO_4}$，每个铜离子上有一个没配对的电子，各守一格，自旋一正一反。2001 年，一组人用中子量它的自旋怎样抖动，定出在$10\,\mathrm K$时相邻两个铜之间${J=0.146\,\mathrm{eV}}$。

电子自己带磁矩（magnetic dipole moment），大小约一个玻尔磁子，${\mu_{\mathrm B}=9.27\times10^{-24}\,\mathrm{J/T}}$。相邻两个铜隔$3.8\,\text{Å}$。

（1）两根小磁针隔这么远，磁的能量有多大？排得起这个队吗？

（2）粗估${t=0.4\,\mathrm{eV}}$，铜离子上挤一下${U=8\,\mathrm{eV}}$，:term[超交换]{id="physics.condensed-matter.superexchange"}有多大？

（3）差的那些，差在哪里？

**为什么想到这么做**：两种来历各给一个能量。把它们都化成温度，和量到的比，看得出谁在管事。

**推导**：（1）借用[磁偶极子的磁场](lesson:physics.electromagnetism.magnetic-dipole#thm-dipole-field)。两个磁矩都垂直于连线，一正一反，互相作用的能量大小是

$$
\frac{\mu_0\mu_{\mathrm B}^2}{4\pi r^3}=\frac{10^{-7}\times(9.27\times10^{-24})^2}{(3.8\times10^{-10})^3}\,\mathrm J\approx1.6\times10^{-25}\,\mathrm J ,
$$

合$0.011\,\mathrm K$，也就是$1\times10^{-6}\,\mathrm{eV}$。两个都顺着连线时，再乘 2，还是这个量级。这样的队，冷到百分之一开上下才排得住。

（2）代进去，

$$
J=\frac{4t^2}U=\frac{4\times0.4^2}8\,\mathrm{eV}=0.08\,\mathrm{eV} ,
$$

除以玻尔兹曼常量，约$930\,\mathrm K$。量到的$0.146\,\mathrm{eV}$合$1.7\times10^3\,\mathrm K$，是磁力的十几万倍。

（3）粗估只有量到的一半多。$8\,\mathrm{eV}$是把两个电子硬挤在铜上的价钱。实际上多出来的空位大半落在旁边的氧上，便宜得多。

那组人把两个数都当作未知数，拿整条曲线去配，得到${t=0.30\,\mathrm{eV}}$，${U=2.2\,\mathrm{eV}}$。这时$\frac{4t^2}U$是$0.164\,\mathrm{eV}$，比量到的高出一成多。

再往后算一步，跳四次的路要扣掉$\frac{24t^4}{U^3}$，约$0.018\,\mathrm{eV}$，剩$0.145\,\mathrm{eV}$，和量到的差不到百分之一。这个系数是他们引用的，这里不推。$t$、$U$本来就是照这组数据配的，所以对上了不算独立的检验。

磁性的来历不是磁力，是电的排斥加上泡利原理。

### 例 2　看着两个自旋对换

2008 年，美因茨的一组人把光格子做成一对一对的，每对两格，各放一个铷-87 原子。原子有两种内部状态，充当朝上和朝下。他们让左边的朝上，右边的朝下，再把中间的墙放低一些。两个原子慢慢变成左下右上，又变回来。

墙仍旧较高、${\frac tU=0.023}$的那一次，来回一趟的频率是$4.8\,\mathrm{Hz}$。

（1）铷-87 是玻色子。两格里谁的能量低，是三重态还是单态？

（2）对换一次要多久？

（3）$t$和$U$各是多少？只有一个原子时，它从左跳到右要多久？

**为什么想到这么做**：起先的状态是三重态和单态各一半的叠加（superposition）。两者能量差一点，相位就慢慢错开，错到半圈，加号变成减号，左右就换过来了。

**推导**：（1）照讲解里的办法重做。玻色子的产生算符换次序不变号，所以$\ket{\uparrow,\downarrow}$和$\ket{\downarrow,\uparrow}$跳出来的东西号相同：

$$
\hat H\ket{\uparrow,\downarrow}=\hat H\ket{\downarrow,\uparrow}=-t\bigl(\ket{2,0}+\ket{0,2}\bigr) .
$$

相减得 0，单态跳不动。相加才跳得动，三重态降了$\frac{4t^2}U$。两个都朝上的也一样。跳过去以后，一格里有两个同样的玻色子，系数多一个$\sqrt2$，矩阵元正好也是$-2t$。

所以玻色子倒过来，平行的低。同样借道，电子要相反，铷原子要相同。

（2）两级相差$h\times4.8\,\mathrm{Hz}$。相位错开半圈，要半个周期，

$$
\frac1{2\times4.8\,\mathrm{Hz}}\approx0.10\,\mathrm s .
$$

（3）由${\frac{4t^2}U=h\times4.8\,\mathrm{Hz}}$，

$$
\frac th=\frac{4.8}{4\times0.023}\,\mathrm{Hz}\approx52\,\mathrm{Hz},\qquad
\frac Uh=\frac{52}{0.023}\,\mathrm{Hz}\approx2.3\,\mathrm{kHz} .
$$

一个原子在两格里，两级是$\pm t$，相差$2t$，从左到右也是半个周期，${\frac h{4t}\approx5\,\mathrm{ms}}$。

自旋对换要$0.1\,\mathrm s$，是一个原子自己跳过去的二十来倍。这一路上，左右两格的原子数始终一样多。自旋流了过去，原子没有流过去。

## 常见误区

- **「:term[莫特绝缘体]{id="physics.condensed-matter.mott-insulator"}里的电子一动不动。」** 真的不动，跳动就省不出能量，自旋的各种排法也就一样低。能量最低的状态里，电子总有一点机会待在隔壁。没有的只是平均下来的电流。
- **「$U$无穷大，电子就排齐。」** 排齐靠的是空格跑来跳去。每格恰好一个时没有空格，$U$无穷大只会让谁也不管谁。
- **「排斥只管把电子推开，和自旋无关。」** 能量里确实没有自旋。可是许不许挤过去，要看两个自旋怎样配，排斥就这样变成了自旋的事。
- **「照单个离子的排斥能代进去，就是晶体的$U$。」** 模型里的$U$，是把别的电子、旁边的原子的反应都算进去以后剩下的。拿铜来说，在两个孤零零的二价离子之间搬一个电子，要约$16.5\,\mathrm{eV}$，在晶体里的铜上挤一下约$8\,\mathrm{eV}$。例 1 里照实验配出来的，只有$2.2\,\mathrm{eV}$。
