---
id: physics.quantum-field-theory.spontaneous-symmetry-breaking
title: |
  自发对称破缺和希格斯机制
goal: |
  会数出连续对称破缺以后有几种没有质量的粒子，并说明规范场怎样把它们吃掉、自己变重。
prerequisites: [physics.quantum-field-theory.non-abelian-gauge-fields, physics.condensed-matter.landau-theory]
minutes: 114
summary: |
  真空挑了一边，多出没有质量的粒子；规范场吃掉它，自己变重。
status: reviewed
---

## 这一节要回答的问题

拿一根圆的竹筷，竖着立在桌上，用手掌往下压。压到十来公斤力，它忽然弯了。

往哪边弯，没有人告诉过它。弯了以后，捏住中间绕着轴推一圈，几乎不费力。

筷子四面八方都一样，结果却挑了一边。这样一件小事，怎么会和「粒子为什么有质量」扯在一起？

## 讲解

### 弯了的筷子，有两种动法

筷子正中间那一点往旁边偏了多少，记作$(x,y)$。圆筷子不分方向，所以能量只看$x^2+y^2$。压力过了头，最低的两项是

$$
U=-\frac a2\,(x^2+y^2)+\frac c4\,(x^2+y^2)^2 ,\qquad a,c>0 .
$$

正中间是坡顶。最低的地方是一整圈，${x^2+y^2=\frac ac}$。样子像酒瓶的底，当中鼓起，四周凹下去一圈。

现在停在圈上的一点，推一推它。往外推、往里推，都要爬坡，一松手就来回振。沿着圈推，没有坡，推到哪里就停在哪里。

换成一把扁尺子，它只能朝左弯或者朝右弯。往哪边推都要爬坡，不费力的那种动法就没有了。

规律一视同仁，状态挑了一个，这叫自发对称破缺（spontaneous symmetry breaking）。[序参量与朗道理论](lesson:physics.condensed-matter.landau-theory#def-spontaneous-symmetry-breaking)下过定义。偏出去的$(x,y)$，就是那里说的序参量（order parameter）。

那里还留着一句话没有讲完。棒可以朝任何方向时，把它们一起慢慢转，几乎不花能量。这件事的后果，这里来讲。

场是什么？设想空间的每一点都立着一根这样的筷子，相邻的互相牵着。它们一起弯向同一边，就是场的:term[真空]{id="physics.quantum-field-theory.vacuum"}（vacuum）自己挑了一边。

自由场的真空里，场的平均值是 0。现在能量最低的地方不在 0，所以真空里处处有一个不是 0 的场。没有谁放在那里，它也不是一群粒子，它就是最省能量的样子。

### 挑了以后，为什么不翻回去

氨分子也有两个谷，氮原子却从不老实待在一边。它[隧穿](lesson:physics.quantum-mechanics.tunneling)过去，约$2\times10^{-11}$秒翻一回。[能量最低的状态](lesson:physics.quantum-mechanics.parity-and-nodes#thm-doublet)左右各半，谁也没有挑。场为什么不这样？

氨分子只有一个。空间却有许多格，牵在一起，要翻就得一起翻。设每一格从左翻到右，靠的是大小为$\Gamma$的一项能量。只翻这一格，邻居不翻，就多花大约$\varDelta$，${\Gamma\ll\varDelta}$。

$N$格都要翻一次，用[微扰](lesson:physics.quantum-mechanics.perturbation-theory)去算，到第$N$阶才接得通。最低两个能级的差大约是

$$
\delta E\sim\varDelta\Bigl(\frac\Gamma\varDelta\Bigr)^N=\varDelta\,e^{-cN},\qquad c=\ln\frac\varDelta\Gamma .
$$

翻的次序有许多种，中间花的能量也各不相同。这些会改动$c$，改不了「按指数变小」。这是估计，不是证明。

能级差越小，来回一趟越久，两者成反比。设每添一格，时间变为原来的 10 倍。从氨分子的$2\times10^{-11}$秒起步，一百格就要约$2\times10^{88}$秒。宇宙的年龄才$4\times10^{17}$秒，空间里的格数又远不止一百，所以:term[真空]{id="physics.quantum-field-theory.vacuum"}挑了一边，就等不到它翻回来。

谷底连成一圈时，没有坡要翻。可是整片得一起转，惯性正比于格数，格数越多，转得越慢。这回时间只和格数成正比地变长，不像前面那样按指数。要格数大到没有边，才算真的停住。

不费力又动得起来的，是各处转得不一样多的那种花样，也就是波。

### 酒瓶底

把筷子写成场。取[复标量场](lesson:physics.quantum-field-theory.scalar-field-quantization#def-complex-scalar)（complex scalar field），仍用:term[自然单位]{id="physics.quantum-field-theory.natural-units"}（natural units），${\hbar=c=1}$：

$$
\mathcal L=\partial_\mu\phi^*\partial^\mu\phi-V,\qquad V=\lambda\Bigl(\phi^*\phi-\frac{v^2}2\Bigr)^2,\qquad\lambda,v>0 .
$$

写成实分量，${\phi=\frac1{\sqrt2}(\phi_1+i\phi_2)}$，势能是${\frac\lambda4(\phi_1^2+\phi_2^2-v^2)^2}$。以后有几个实分量，都照这一种写法。别的书里$\lambda$前面的系数不一样，抄数以前先对一对。

${\phi\to e^{-is}\phi}$不改动$\mathcal L$。谷底是半径为$v$的一圈。:term[真空]{id="physics.quantum-field-theory.vacuum"}挑其中一点，取${\phi_1=v}$，${\phi_2=0}$。

::anchor{id="thm-valley-modes"}
**定理（谷底的两种动法）**　设复:term[标量场]{id="physics.quantum-field-theory.scalar-field"}（scalar field）的势能是${V=\lambda(\phi^*\phi-\frac{v^2}2)^2}$，$\lambda$、$v$都是正数，真空是谷底上的一点。写成${\phi=\frac{v+h}{\sqrt2}e^{i\theta}}$，只留离开真空的二次项，不计更高次的作用。那么$h$的:term[量子]{id="physics.quantum-field-theory.field-quantum"}（quantum of the field）质量是$\sqrt{2\lambda}\,v$，$v\theta$的量子没有质量。

:::proof
**证明**：先看导数的一项。模平方里，$e^{i\theta}$的相位消掉，

$$
\partial_\mu\phi^*\partial^\mu\phi=\frac12\,\partial_\mu h\,\partial^\mu h+\frac12(v+h)^2\,\partial_\mu\theta\,\partial^\mu\theta .
$$

再看势能，

$$
V=\lambda\Bigl(vh+\frac{h^2}2\Bigr)^2=\lambda v^2h^2+\lambda v\,h^3+\frac\lambda4h^4 .
$$

自由标量场的势能一项是$\frac12m^2h^2$。两边一对，${m_H^2=2\lambda v^2}$。

$\theta$在势能里没有露面。二次项里它只有${\frac12v^2\partial_\mu\theta\,\partial^\mu\theta}$，把$v\theta$当作场，就是质量为 0 的自由场。
:::

读法：径向要爬坡，坡有多陡，粒子就有多重。沿着谷底没有坡，那种粒子就没有质量。

[标量场那一节](lesson:physics.quantum-field-theory.scalar-field-quantization#def-field-quantum)说过，海绵越硬，粒子越重。那里的海绵把球拉回 0。这里把$\phi$拉回谷底，沿着谷底却没有海绵。

$\theta$只带着导数出现。各处的$\theta$变得越缓，它和别的东西越不打交道。处处一样时，只是换了一个真空，什么也没有发生。

边界情况：$h$一直低到$-v$的地方，箭头缩成一点，方向就没有意义了。所以这样写，只用在离谷底不远处。

### 破掉几种转法，就有几种

圈只是一种谷底。场要是有好几个分量，谷底可以是球面，或者更高维的面。那时有几种不费力的动法？

把$N$个实:term[标量场]{id="physics.quantum-field-theory.scalar-field"}排成一列$\Phi$，势能是$V(\Phi)$。一种转法，就是把$\Phi$换成${\Phi+sT\Phi}$，$s$很小。$T$是反对称的实矩阵。反对称保证长度不变，导数那一项也就不变。

圆筷子有一种转法。空间里的箭头有三种，绕三根轴各一种。

:term[真空]{id="physics.quantum-field-theory.vacuum"}挑了$\Phi_0$。如果${T\Phi_0=0}$，这种转法动不了真空，它没有破。如果${T\Phi_0\ne0}$，真空被它挪走了，就说这种转法破掉了。

::anchor{id="thm-goldstone"}
**戈德斯通定理（Goldstone's theorem），不计量子修正的样子**　设${\mathcal L=\frac12\partial_\mu\Phi\cdot\partial^\mu\Phi-V(\Phi)}$，$V$有连续的二阶偏导数，在一组连续的转法下不变，每种转法处处、时时转得一样多，没有规范场。真空是处处均匀的$\Phi_0$，它是$V$的最低点。只留离开$\Phi_0$的二次项。让$T$走遍这组转法，$T\Phi_0$里线性无关的有$n$个，那么没有质量的标量粒子至少有$n$种。

:::proof
**证明**：转一点点，$V$不变，所以对每一个$\Phi$都有

$$
\sum_i\pdv V{\phi_i}\,(T\Phi)_i=0 .
$$

再对$\phi_j$求一次偏导，然后代入${\Phi=\Phi_0}$。那里是最低点，$\pdv V{\phi_i}$都是 0，剩下

$$
\sum_iM_{ji}\,(T\Phi_0)_i=0,\qquad M_{ji}=\frac{\partial^2V}{\partial\phi_j\partial\phi_i}\Big|_{\Phi_0} .
$$

离开真空$\delta\Phi$，势能的二次项是${\frac12\sum M_{ji}\,\delta\phi_j\delta\phi_i}$。没有规范场，二次项里除了它，就只有导数的平方。$M$是实对称矩阵。转到它的本征方向，每个方向各是一种自由场，本征值就是粒子质量的平方。

上式说，每个不为 0 的$T\Phi_0$都是本征值为 0 的本征矢量。线性无关的有$n$个，质量是 0 的就至少有$n$种。
:::

读法：真空不费力地能往几个方向挪，就有几种没有质量的粒子。要数的是破掉的转法。原来有的转法，减去还能让$\Phi_0$不动的，就是破掉的。

::anchor{id="def-goldstone-boson"}
连续的对称自发破缺，又没有规范场管着它时，沿着谷底挪动的那种场，它的没有质量的量子叫作:term[戈德斯通粒子]{id="physics.quantum-field-theory.goldstone-boson"}（Goldstone boson）。也有人在前面加上南部的名字。

为什么单独起名：它没有质量，不靠谁去调准一个数，是对称逼出来的。看见这样一种粒子，就可以倒过来问，是什么对称破了。

边界情况：

- 谷底只是几个分开的点，像扁尺子那样，就没有这种粒子。对称本来就差一点点，它就有一点点质量，例 1 就是。
- 谷底也可能碰巧是平的。例如${V=\frac\lambda4(\phi_1^2+2\phi_2^2-v^2)^2}$，谷底是一圈椭圆，沿着走也不费力。把椭圆压回圆再转，$V$是不变，导数那一项却变了，所以没有哪种转法在保它。算上量子修正，这样的谷底一般会起坡。
- 没有相对论的地方，数目可以对不上，见第 5 题。合相对论的场，空间只有一维时，连续的对称破不了，起伏会把挑好的方向抹掉。科尔曼（Sidney Coleman）1973 年证明了这一点，这里不证。

真的场有起伏，不能只看$V$的最低点。1962 年，戈德斯通、萨拉姆（Abdus Salam）和温伯格（Steven Weinberg）给了不靠近似的证明。连续的对称自发破缺，理论合相对论，又没有规范场，就一定有质量为 0 的粒子。这是定理，这里不证。

「没有规范场」这一条要紧，后面的出路就在这里。

### 认几个熟人

这种不要钱的波，早就见过。

晶体冷凝时挑了一个位置停下。把整块晶体挪一挪，能量不变。所以波长很长的:term[声子]{id="physics.condensed-matter.phonon"}（phonon），能量趋于 0。

磁铁挑了一个方向。把所有的自旋一起转，能量也不变。所以有:term[自旋波]{id="physics.condensed-matter.spin-wave"}（spin wave），见[海森伯模型与自旋波](lesson:physics.condensed-matter.spin-waves)。

晶体其实也挑了自己的朝向，却没有因此再添几种波。朝向要各处转得不一样多，原子就得各处挪得不一样多，那已经是声子了。上面的定理只管场的分量之间的转动，平移和空间里的转动不能照它一种一种地数。

波很长时，近处看不出场在变，和整片一起挪几乎一样。整片挪不花能量，所以波越长，一份越便宜。这几样东西的道理都在这里。

1960 年，南部阳一郎把这个想法从:term[超导]{id="physics.condensed-matter.superconductivity"}（superconductivity）搬到了粒子上。他猜，质子、中子的质量也是:term[真空]{id="physics.quantum-field-theory.vacuum"}挑了一边带来的。那就该有一种没有质量的伙伴。

真找得到一种特别轻的，那就是$\pi$介子（pion）。它约$138\,\mathrm{MeV}$，质子是$938\,\mathrm{MeV}$。轻是轻，毕竟不是 0，差的这一点归例 1。

### 两个坏消息

1960 年代初，想用场论讲弱作用和强作用的人，手里有两个坏消息。

第一个，照:term[规范原理]{id="physics.quantum-field-theory.gauge-principle"}（gauge principle）带出来的场，质量项不许写。泡利在黑板前问倒杨振宁的，就是这件事。

第二个，对称一破，就冒出没有质量的标量粒子。

除了光子，这两种没有质量的粒子一个也没有人见过。

1963 年，安德森（Philip Anderson）从:term[超导体]{id="physics.condensed-matter.superconductivity"}里看出一点门道。那里也破了对称，却没有这种没有质量的波。他说，戈德斯通的麻烦多半不要紧，大概正好可以拿杨-米尔斯的那个麻烦去抵掉。

粒子物理的人不大信。超导体里有一群实实在在的电子，它们静止的那个参考系与众不同。:term[真空]{id="physics.quantum-field-theory.vacuum"}里可没有。1964 年，吉尔伯特（Walter Gilbert）写文章说，有了相对论，这条路就堵死了。

同一年，三组人各自写出了合相对论的例子。各人写了什么、没写什么，第 7 题去读。这里先自己走一遍。

### 谷底的那一种，去了哪里

让酒瓶底也守:term[规范原理]{id="physics.quantum-field-theory.gauge-principle"}：$\phi$的相位各处各定。照[规范原理那一节](lesson:physics.quantum-field-theory.non-abelian-gauge-fields#def-gauge-principle)，添上规范场$A_\mu$，普通导数换成:term[协变导数]{id="physics.quantum-field-theory.covariant-derivative"}（covariant derivative）${D_\mu=\partial_\mu+iqA_\mu}$：

$$
\mathcal L=(D_\mu\phi)^*D^\mu\phi-\lambda\Bigl(\phi^*\phi-\frac{v^2}2\Bigr)^2-\frac14F_{\mu\nu}F^{\mu\nu} .
$$

先别算，数一数。设$q$是 0，两样东西各过各的。动量取定以后，一个粒子有几种状态？

标量有两种，$h$和$\theta$。光有两种:term[偏振]{id="physics.electromagnetism.wave-polarization"}（polarization），[洛伦兹群的有限维表示](lesson:math.representation-theory.lorentz-representations)第 8 题说过为什么。一共四种。

现在把$q$慢慢开大。四种状态会变成什么样，会不会少掉一种？先猜，再往下看。

把${\phi=\frac{v+h}{\sqrt2}e^{i\theta}}$代进协变导数，

$$
D_\mu\phi=\frac{e^{i\theta}}{\sqrt2}\bigl[\partial_\mu h+i(v+h)(\partial_\mu\theta+qA_\mu)\bigr] .
$$

$\theta$和$A_\mu$只凑在一起出现。把这个组合记作

$$
B_\mu=A_\mu+\frac1q\,\partial_\mu\theta .
$$

这不是随手凑的。约定转掉$s$，$A_\mu$就要加上$\frac1q\partial_\mu s$，这是规范原理定下的。各处都取${s=\theta}$，$\phi$就处处朝着同一个方向。这时$A_\mu$正好变成$B_\mu$。

$\theta$被一次换约定抹掉了。场强不变，${F_{\mu\nu}=\partial_\mu B_\nu-\partial_\nu B_\mu}$。$\phi$里剩下的，只有大小$h$。

::anchor{id="thm-massive-photon"}
**定理（光子变重）**　设${\mathcal L=(D_\mu\phi)^*D^\mu\phi-\lambda(\phi^*\phi-\frac{v^2}2)^2-\frac14F_{\mu\nu}F^{\mu\nu}}$，${D_\mu=\partial_\mu+iqA_\mu}$，$q$不是 0，$\lambda$、$v$都是正数。围着谷底上的一点，只留二次项，不计量子修正，那么粒子只有两种。一种自旋是 1，质量${m_A=|q|v}$，有三种偏振。一种没有自旋，质量${m_H=\sqrt{2\lambda}\,v}$。

:::proof
**证明**：换过约定以后，

$$
\mathcal L=\frac12\,\partial_\mu h\,\partial^\mu h-V(h)-\frac14F_{\mu\nu}F^{\mu\nu}+\frac12q^2(v+h)^2B_\mu B^\mu .
$$

$h$的二次项和没有规范场时一样，质量是$\sqrt{2\lambda}\,v$。$B$的二次项是${\frac12q^2v^2B_\mu B^\mu}$，正是那个不许写的质量项。对$B_\nu$变分，

$$
\partial_\mu F^{\mu\nu}+q^2v^2B^\nu=0 .
$$

两边取$\partial_\nu$。$F^{\mu\nu}$对调指标变号，第一项给出 0，所以${\partial_\nu B^\nu=0}$。代回去，

$$
\bigl(\partial_\mu\partial^\mu+q^2v^2\bigr)B^\nu=0 .
$$

每个分量都合质量为$|q|v$的方程。四个分量，一个条件。粒子静止时${B^\nu\propto e^{-im_At}}$，条件说${B^0=0}$，剩下空间的三个方向，也就是三种偏振。
:::

数一数：原来是${2+2}$，现在是${3+1}$。一种也没有丢。

$\theta$成了光子的第三种偏振。粒子飞起来时，它就是场顺着动量抖的那一种。

有质量，非有三种不可。静止的粒子不认哪个方向特别。沿三根轴的抖动可以互相转过去，少一个都不成。没有质量的光子永远追不上，没有静止的时候，才容得下只有两种。

所以质量不能白给。两种偏振的光子要变重，必须从别处找来一种状态。谷底那一种没有质量的标量，正好补上。

光子有了质量，力也就伸不远了。[两个静止的电荷](lesson:physics.quantum-field-theory.propagators#thm-vector-repulsion)之间，$\frac1r$后面多出一个$e^{-m_Ar}$。:term[真空]{id="physics.quantum-field-theory.vacuum"}里处处不是 0 的$\phi$带着电荷，把远处的电场挡住了。

两个坏消息，就这样互相抵掉了。那种没有质量的标量粒子不见了，没有质量的规范粒子也不见了。

那么戈德斯通定理怎么失效的？回头看它的证明。沿着谷底，$M$的本征值是 0，这一步有了规范场也照样对。坏在另一步：把本征值当成质量的平方，要二次项里除了它只有导数的平方。

现在二次项里多了${qv^2A^\mu\partial_\mu\theta}$。$\theta$和$A_\mu$搅在一起，本征值是 0 的那个方向，自己就不再是一种粒子。

换成筷子来说。没有规范场时，$\theta$从这里到那里慢慢地变，各处的筷子就真的朝着不同的方向。这是一种真的波。

有了规范场，相邻两处怎样算「同向」，要由$A_\mu$来说。$\theta$变一点，$A_\mu$跟着改一点，就又处处同向了。只有两样合在一起的$B_\mu$才是真的。单独一种沿着谷底的波，已经不存在。

::anchor{id="def-higgs-mechanism"}
对称守规范原理，又有一个场在真空里处处不是 0，把这个对称挑破了。这时沿谷底挪动的那种自由度并进规范场，规范场的:term[量子]{id="physics.quantum-field-theory.field-quantum"}有了质量，多出一种偏振。这叫作:term[希格斯机制]{id="physics.quantum-field-theory.higgs-mechanism"}（Higgs mechanism）。

读法：规范场吃掉了一种:term[戈德斯通粒子]{id="physics.quantum-field-theory.goldstone-boson"}，自己就变重了。

为什么不直接把质量项写进去：写进去就破坏了规范原理。绕这一圈，$\mathcal L$里每一项都守规矩，偏向一边的只是真空。1971 年，特霍夫特（Gerard 't Hooft）证明，这样得来的质量不会毁掉高阶的计算。

边界情况：$v$是 0 时，光子没有质量，标量是一对带电的粒子，也是四种状态。$q$趋于 0 时，$m_A$趋于 0，第三种偏振又变回自由的$\theta$。

### 剩下的一种

$h$抹不掉。换约定只能转动箭头，改不了箭头的长短。

::anchor{id="def-higgs-boson"}
:term[希格斯机制]{id="physics.quantum-field-theory.higgs-mechanism"}里，那个在:term[真空]{id="physics.quantum-field-theory.vacuum"}里不是 0 的场，大小会在真空值上下起伏。这种起伏的:term[量子]{id="physics.quantum-field-theory.field-quantum"}叫作:term[希格斯粒子]{id="physics.quantum-field-theory.higgs-boson"}（Higgs boson）。它没有自旋。势能取${\lambda(\phi^*\phi-\frac{v^2}2)^2}$，不计量子修正时，质量是$\sqrt{2\lambda}\,v$。

读法：真空里处处有一个$v$。希格斯粒子不是这个$v$，是$v$晃了一下。

它跟谁打交道，也定下来了。光子的质量项是${\frac12q^2(v+h)^2B_\mu B^\mu}$，也就是说，$h$每高一点，质量按同样的比例大一点。凡是质量从$v$来的粒子都这样，所以越重的，和它越亲。

[相互作用和衰变率](lesson:physics.quantum-field-theory.decay-rates)例 1 把这句话当已知，算过它变成一对 τ 子的快慢。

它和自己的作用也没有余地。由质量和$v$算得出$\lambda$。$\lambda$一定，三次项的系数$\lambda v$、四次项的$\frac\lambda4$就都定了。这是一条可以拿去考实验的预言。

边界情况：势能不是这个样子，$h$的质量和这两个系数就要另算。模型里要是不止一组这样的场，剩下的标量粒子也不止一种。

### 好几种规范场一起来

箭头有几种转法，每一种都各处各定，就有几种规范场。哪些变重，哪些不变？

这里的场是实的。所以把[规范原理那一节](lesson:physics.quantum-field-theory.non-abelian-gauge-fields#thm-matrix-gauge)的$i$和厄米矩阵合起来，直接写成反对称的实矩阵$T^a$。

::anchor{id="thm-mass-counting"}
**定理（破掉一种，重一种）**　$N$个实:term[标量场]{id="physics.quantum-field-theory.scalar-field"}排成$\Phi$，共有$G$种独立的转法$T^a$，每一种都守:term[规范原理]{id="physics.quantum-field-theory.gauge-principle"}，各带一种规范场，${D_\mu\Phi=\partial_\mu\Phi+gA^a_\mu T^a\Phi}$，${g\ne0}$。:term[真空]{id="physics.quantum-field-theory.vacuum"}是均匀的$\Phi_0$，$T^a\Phi_0$里线性无关的有$n$个。只留二次项，不计量子修正，那么规范粒子里有$n$种有质量，其余${G-n}$种没有，标量粒子还剩${N-n}$种。

:::proof
**证明思路**：真空里导数是 0，质量项只能来自

$$
\frac12g^2\,\Bigl|\sum_aA^a_\mu T^a\Phi_0\Bigr|^2 ,
$$

平方照度规配对。把各种$A^a$混合起来，使${\sum_aA^aT^a\Phi_0=0}$的混法有${G-n}$种独立的，它们没有质量项。和它们垂直的$n$种，平方总是正的，都有质量。

再换约定。离真空不远时，可以各处挑好转角，让$\Phi$偏离$\Phi_0$的部分和每个$T^a\Phi_0$垂直。办法是把$\Phi$转到离$\Phi_0$最近的地方。

最近时，再转一点点，距离的改变是 0，得${\Phi\cdot T^a\Phi_0=0}$。$T^a$反对称，所以$\Phi_0$自己也和$T^a\Phi_0$垂直。两样相减，偏离正好和每个$T^a\Phi_0$垂直。

偏离少了$n$个方向，标量剩下${N-n}$种。
:::

读法：每破掉一种转法，就有一种规范粒子变重，同时一种标量不见了。

账总是平的。原来有${2G+N}$种状态，后来是${3n+2(G-n)+(N-n)}$，两个数相等。

泡利 1954 年问，这个场的质量是多少。现在答得出一半。规范粒子可以有质量，规范原理一个字也不用改，质量从真空里来。弱作用走的就是这条路，怎样走见[弱作用和标准模型](lesson:physics.quantum-field-theory.electroweak-theory)。

另一半是:term[胶子]{id="physics.quantum-field-theory.gluon"}（gluon）。强作用的那片真空没有挑破:term[颜色]{id="physics.quantum-field-theory.color-charge"}（color），胶子没有质量，它们是被关住的。

### 超导体里早就有，2012 年才在真空里找到

安德森看出门道的地方，是:term[超导体]{id="physics.condensed-matter.superconductivity"}（superconductor）。[迈斯纳效应与伦敦方程](lesson:physics.condensed-matter.meissner-effect)末尾算过，铅里的光子静止时也有约$3.5\,\mathrm{eV}$。

那里的$\phi$是电子对的场，$q$是两份电子电荷。把$3.5\,\mathrm{eV}$折成长度$\frac{\hbar c}{3.5\,\mathrm{eV}}$，不到六十纳米，这就是照:term[伦敦方程]{id="physics.condensed-matter.london-equation"}（London equation），磁场钻得进去的深度。磁场走不远，和光子变重，是一回事。

把整个宇宙想成一块这样的超导体，挡住的不是磁场，是弱作用，就是粒子物理里的样子。

比方到这里为止。超导体里那片场是什么做的，拆得开、数得清。:term[真空]{id="physics.quantum-field-theory.vacuum"}里这片场是什么做的，至今没有更深的答案。

2012 年 7 月 4 日，欧洲核子研究中心的两组人宣布，在$125\,\mathrm{GeV}$附近找到一种新粒子。它后来的表现，量过的都像:term[希格斯粒子]{id="physics.quantum-field-theory.higgs-boson"}。

2026 年粒子数据组的平均是${m_H=125.13\pm0.11\,\mathrm{GeV}}$。$v$由 μ 子（muon）的寿命定出，是$246.2\,\mathrm{GeV}$，怎样定归[弱作用和标准模型](lesson:physics.quantum-field-theory.electroweak-theory)讲。于是

$$
\lambda=\frac{m_H^2}{2v^2}=0.129 .
$$

那么三次项对不对？要看它，得一次造出两个希格斯粒子，极稀少。2026 年 9 月，两组人把数据合起来发表。量到的三次项，是预言的$-0.7$倍到$6.1$倍之间（九成五的把握）。

连「根本没有三次项」都还没有排除。谷底附近有多陡，已经量得很准。酒瓶底别处是不是这个形状，还没有人真的看到。

## 几何图像

![左右两幅。左幅从上往下看酒瓶底，横轴标 φ1，纵轴标 φ2。一个蓝色的圆是谷底，圆心在原点，标着坡顶。圆的最右边有一个圆点，标着真空。从圆点往右有一支箭头，标着 h，要爬坡。从圆点沿着圆往上有一支弯箭头，标着 θ，不费力。右幅是沿横轴切开的势能曲线，左右对称，正中间鼓起，两边在负 v 和正 v 处各有一个谷底，坡顶高四分之一 λ v 的四次方，右边的谷底上有一个圆点](bottle.svg)

左边是俯视，右边是沿$\phi_1$切开的一刀，两幅的横向比例相同。离开圆点，只有顺着蓝圈走不用爬坡。

![上下两行方格。上一行标着 q 等于 0，左边两个绿色方格写着 h 和 θ，标着标量，右边两个蓝色方格写着偏振 1 和偏振 2，标着没有质量的光子。下一行标着 q 不等于 0，左边一个绿色方格写着 h，标着希格斯粒子，右边三个蓝色方格写着偏振 3、偏振 1、偏振 2，标着有质量的光子。从上一行的 θ 有一支箭头指向下一行的偏振 3](ledger.svg)

上下都是四格。$\theta$没有消失，只是换了主人。

## 例题

### 例 1　$\pi$介子为什么偏偏这么轻

1960 年，盖尔曼（Murray Gell-Mann）和莱维（Maurice Lévy）写了一个模型。四个实场排成一列，${\Phi=(\sigma,\pi_1,\pi_2,\pi_3)}$。势能是${\frac\lambda4(\Phi\cdot\Phi-f^2)^2}$，再加上小小的一项$-\varepsilon\sigma$，$\varepsilon$是正的。

（1）没有$\varepsilon$时，:term[真空]{id="physics.quantum-field-theory.vacuum"}取在$\sigma$方向，有几种没有质量的粒子？

（2）有了$\varepsilon$，它们的质量是多少？

**为什么想到这么做**：先当对称是严格的，用数转法的办法。再把酒瓶稍稍放歪，看谷底起了多大的坡。

**推导**：（1）四维空间里，每挑两根轴，就有一个平面可以转，一共${\frac{4\times3}2=6}$种。让$\sigma$轴不动的，只能在另外三根轴里挑，有 3 种。破掉${6-3=3}$种，所以有三种没有质量的粒子，就是三个$\pi$。

（2）势能往$\sigma$的方向歪了一点。最低点移到$\sigma_0$，那里对$\sigma$的导数是 0：

$$
\lambda(\sigma_0^2-f^2)\,\sigma_0=\varepsilon .
$$

再看$\pi$方向。$\pi^2$前面的系数，由平方里的交叉项得来，是${\frac\lambda2(\sigma_0^2-f^2)}$。和$\frac12m^2\pi^2$一对，再用上式，

$$
m_\pi^2=\lambda(\sigma_0^2-f^2)=\frac\varepsilon{\sigma_0}\approx\frac\varepsilon f .
$$

三种一样重。$\varepsilon$减到 0，质量就减到 0。

**白话**：$\pi$介子轻，因为它本来该是 0。真空的谷底稍稍歪了一点，它才有了一点质量。和歪的程度成正比的，是质量的平方，不是质量。

拿也由上、下:term[夸克]{id="physics.quantum-field-theory.quark"}（quark）和反夸克做成、自旋是 1 的介子 ρ 来比，它约$775\,\mathrm{MeV}$。质量的平方之比是${(\frac{138}{775})^2\approx3\%}$。照这把尺子，真空只歪了一点点。

歪的那一点从哪里来？今天知道，来自上、下两种夸克（quark）自己小小的质量。这个模型不管$\pi$里面有夸克，只用在波长比$\pi$大得多的地方。

### 例 2　对撞机能不能把真空烧回坡顶

大型强子对撞机（Large Hadron Collider）一次碰撞的总能量是$13.6\,\mathrm{TeV}$，够造一百多个静止的:term[希格斯粒子]{id="physics.quantum-field-theory.higgs-boson"}。那么碰撞的地方，场是不是已经被掀回坡顶，回到没有挑边的样子？取${m_H=125.1\,\mathrm{GeV}}$，${v=246.2\,\mathrm{GeV}}$。

（1）坡顶比谷底高多少？

（2）把一立方飞米的场整块搬到坡顶，要多少能量？

（3）$13.6\,\mathrm{TeV}$最多够搬多大一块？

**为什么想到这么做**：造一个希格斯粒子，只是在谷底轻轻晃一下。要翻到坡顶，得看单位体积要付多少，再乘体积。

**推导**：（1）坡顶${\phi=0}$，

$$
V(0)=\frac\lambda4v^4=\frac{m_H^2v^2}8\approx1.19\times10^8\,\mathrm{GeV^4} .
$$

（2）${1\,\mathrm{fm}=\frac1{0.1973\,\mathrm{GeV}}}$，所以一立方飞米是$130\,\mathrm{GeV^{-3}}$。相乘，得约$1.5\times10^{10}\,\mathrm{GeV}$，也就是一次碰撞的一百万倍。

（3）${\frac{1.36\times10^4}{1.19\times10^8}\approx1.15\times10^{-4}\,\mathrm{GeV^{-3}}}$，合成一个边长约$0.0096\,\mathrm{fm}$的方块。这还没有算场从坡顶变到谷底的那层壳要花的能量，所以是往大里估。

**白话**：掀不动。就算能量一点不浪费，也只搬得起不到质子百分之一大小的一粒。它的边长只有$\frac1{m_H}$的六倍，边上从坡顶变到谷底的那层壳，自己就有几个$\frac1{m_H}$厚。所以连这一粒也是往大里说的。

真要把:term[真空]{id="physics.quantum-field-theory.vacuum"}整片烧回坡顶，得处处都热到$\kB T$有一百六十来个吉电子伏，约$2\times10^{15}$开。大爆炸后头一千亿分之一秒里是这样热的。那时还没有挑边，挑边是后来冷下来的事。照今天的计算，这一步是平滑地过去的，不像铁那样有一个分明的临界温度。

## 常见误区

- 「:term[希格斯粒子]{id="physics.quantum-field-theory.higgs-boson"}给了别的粒子质量。」给质量的是:term[真空]{id="physics.quantum-field-theory.vacuum"}里处处都有的$v$。希格斯粒子是$v$的晃动，造出来不到$10^{-21}$秒就没有了。
- 「希格斯场像糖浆，粒子穿过时被拖住，所以有质量。」糖浆会让东西越走越慢，最后停下。真空不会，有质量的粒子不受力时照样匀速飞。
- 「我的体重是希格斯场给的。」质子里两个上:term[夸克]{id="physics.quantum-field-theory.quark"}、一个下夸克，自己的质量加起来约$9\,\mathrm{MeV}$，质子却有$938\,\mathrm{MeV}$。大头来自强作用，见[格点上的场和夸克禁闭](lesson:physics.quantum-field-theory.quark-confinement)。
- 「真空挑了一边，:term[规范原理]{id="physics.quantum-field-theory.gauge-principle"}就坏了。」$\mathcal L$里每一处照样可以各定约定，一条也没有少。平常说「规范对称破了」，这一节也说「挑破」，意思只是那片场在真空里不是 0。改约定的自由没有丢，变的是粒子的单子。
