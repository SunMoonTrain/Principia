---
id: physics.quantum-field-theory.electroweak-theory
title: |
  弱作用和标准模型
goal: |
  会说明费米的理论在哪个能量垮掉，由混合角算出 W、Z 的质量，并读懂标准模型的粒子表。
prerequisites: [physics.quantum-field-theory.spontaneous-symmetry-breaking, physics.quantum-field-theory.decay-rates, physics.quantum-mechanics.partial-waves]
minutes: 108
summary: |
  弱，因为 W 重；真空挑一边，四种规范场只剩光子没有质量。
status: reviewed
---

## 这一节要回答的问题

日内瓦有一只装满重液体的大罐子，叫气泡室（bubble chamber）。一束束看不见的反中微子穿过去，照相机一张张地拍。

1972 年 12 月，亚琛的人在扫描照片时，翻到一条孤零零的电子径迹。它凭空开始，朝着束流的方向走，旁边什么也没有。扫描员记下的是一个 μ 子加一个光子。研究生哈泽特（Franz-Josef Hasert）看出不对，那是一个电子。

到第二年夏天，约三十六万张反中微子的照片都扫过了，这样的只有这一张。照片上看不出有什么碰过它。是谁推了这个电子一下？

## 讲解

### 四个粒子碰在一点

中子会变成质子，放出一个电子和一个反中微子（antineutrino）。这靠的是弱作用（weak interaction）。1933 年底，费米（Enrico Fermi）给它写了一个理论，全文第二年登出来。他照着电子放光的样子写：四个粒子的场在同一点上乘起来，乘上一个常数。

μ 子（muon）的衰变也能这样写。[相互作用和衰变率](lesson:physics.quantum-field-theory.decay-rates#thm-fifth-power)数过单位：这个常数是能量的$-2$次方，衰变率正比于它的平方和质量的五次方。系数$\frac1{192\pi^3}$在那里当已知用过，这里也一样。

下面要算出，这个理论用到多高的能量就会垮。那个能量由常数的大小定，前面的系数错一倍，它也跟着错。所以先把式子连系数写准。不想细看的，记住形状就够：四个场，一个常数。

费米没有说左右手。1957 年以后才弄清楚，这类弱作用里轻子（lepton）只有左手的一份参加。照今天的写法，μ 子、电子和两种中微子（neutrino）的作用是

$$
\hat W=\frac{4G_F}{\sqrt2}\int\bigl(\hat\mu_L^\dagger\bar\sigma^\alpha\hat\nu_{\mu L}\bigr)\bigl(\hat\nu_{eL}^\dagger\bar\sigma_\alpha\hat e_L\bigr)\,\dd^3x+(\text{共轭}),\qquad\bar\sigma^\alpha=(1,-\boldsymbol\sigma) .
$$

$\bar\sigma^\alpha$把两个左手的场拼成一个四维矢量，时间的一份是 1，空间的三份是$-\sigma_i$。两个括号照度规相乘，就和惯性系无关。前面的$\frac4{\sqrt2}$是老习惯留下来的。

::anchor{id="def-fermi-constant"}
μ 子变成电子和两个中微子，不计光子的修正和电子的质量，衰变率写成${\Gamma=\frac{G_F^2m_\mu^5}{192\pi^3}}$。式子里的$G_F$叫作:term[费米常数]{id="physics.quantum-field-theory.fermi-constant"}（Fermi constant），也就是上式里的$G_F$。由量到的寿命，把这两样修正也算进去，定出的是${1.1663788\times10^{-5}\,\mathrm{GeV^{-2}}}$。

为什么拿 μ 子来定：这里面没有:term[夸克]{id="physics.quantum-field-theory.quark"}（quark），光子的修正算得很准，寿命又量到了百万分之一。

读法：$G_F$带着单位，它自己不说弱作用是强是弱。要乘上能量的平方，才成一个数。在 1 吉电子伏，这个数只有十万分之一。

边界情况：原子核的 β 衰变里，中子变质子的那个常数比$G_F$小一点，不到 3%，道理见[三代的混合](lesson:physics.quantum-field-theory.flavor-mixing)。

带着单位，就有后果。拿中微子去撞电子，能量很高，各种质量都略去不计。截面（cross section）是能量的$-2$次方，手里只有$G_F^2$，它是$-4$次方。差的 2 次方只能由质心能量的平方$s$来补，所以${\sigma\propto G_F^2s}$。

能量越高，越容易撞出事来。系数也不难算。

::anchor{id="thm-fermi-cross-section"}
**定理（费米理论的截面）**　照上面的四粒子作用，只算到最低一次，${\nu_\mu+e^-\to\mu^-+\nu_e}$，$s$是质心能量的平方，比$m_\mu^2$大得多，各种质量略去。入射的电子是左手的时，截面是${\sigma=\frac{2G_F^2s}\pi}$，和方向无关。电子的自旋没有挑过时，减半。

:::proof
**证明**：用总动量是 0 的参考系，每个粒子的能量是$E$，${s=4E^2}$。没有质量的左手粒子，[平面波](lesson:physics.quantum-field-theory.dirac-equation#thm-dirac-plane-waves)是$\sqrt{2E}\,\xi$，自旋逆着运动。

两个入射粒子迎面来，所以两个自旋相反。两个出射粒子也是。

第一个括号拿走中微子的自旋，换上 μ 子的。第二个拿走电子的，换上$\nu_e$的。所以把入射的两个自旋并排，看成一对，写作${\xi_\nu\otimes\xi_e}$。出射的 μ 子和$\nu_e$照样并排，μ 子接中微子的位置。

这样，两个括号相乘，就是作用在一对自旋上的${1-\sum_i\sigma_i\otimes\sigma_i}$。[两个自旋的点积](lesson:physics.quantum-mechanics.adding-angular-momenta#thm-spin-dot-product)说，后面的和在三重态（triplet state）里是 1，在单态（singlet state）里是$-3$。所以整个是 0 或 4，只有单态的一份留下。

一对相反的自旋，在单态上的分量大小是$\frac1{\sqrt2}$。进来一次，出去一次，再乘上四个$\sqrt{2E}$：

$$
|\mathcal M|=\frac{4G_F}{\sqrt2}\cdot4\cdot\frac12\cdot4E^2=4\sqrt2\,G_Fs .
$$

它和方向无关。代进两体的截面${\sigma=\frac{|\mathcal M|^2}{16\pi s}}$（[相互作用和衰变率](lesson:physics.quantum-field-theory.decay-rates)第 6 题推过，始末动量大小相同），就是定理。右手的电子不参加，自旋没有挑过时一半落空。
:::

读法：能量加倍，截面变成 4 倍。起反应的只是总角动量为 0 的那一份，这一条马上要用。

### 理论自己说出在哪里垮

一直涨下去行不行？不行。[幺正极限](lesson:physics.quantum-mechanics.partial-waves#thm-unitarity-limit)（unitarity limit）说过，每一种角动量带进来的粒子只有这么多，全吃掉也只算这么大的截面。

那条定理是对球对称的靶、不计自旋写的，$k$是动量。搬到两个带自旋的粒子上，要重数一遍：总角动量是 0 的，一共带进来多少。左手的中微子和左手的电子，自旋各只有一种取法，正好相反。这样的一对，单态和三重态各占一半。

单态的一半，要配上${l=0}$。那条定理的证明数过，$l$的一份带进来$\frac{\pi(2l+1)}{k^2}$，所以这里是${\frac12\cdot\frac\pi{k^2}}$。

三重态的一半，自旋是 1，要配上${l=1}$才合得成 0。${l=1}$带进来$\frac{3\pi}{k^2}$，其中只有一部分合成 0。

合成 0 的态朝哪边看都一样，所以三种配法在里面各占三分之一。射来的是其中一种，沿着飞的方向，轨道和自旋都是 0。照[克莱布什-戈尔丹系数](lesson:physics.quantum-mechanics.adding-angular-momenta#def-clebsch-gordan)反过来读，它合成 0 的也占三分之一。所以又是${\frac12\cdot\frac\pi{k^2}}$。

加起来正好是$\frac\pi{k^2}$，和没有自旋时${l=0}$的一份一样。μ 子和$\nu_e$是新的粒子，在原来的两个看来，就是被吸收了。总角动量守恒，出来的不能比进来的多，所以上限是第（2）条里的$\frac\pi{k^2}$，不是弹性的$\frac{4\pi}{k^2}$。

质心系里${k^2=\frac s4}$，上限就是$\frac{4\pi}s$。

一条线随$s$往上走，一条随$s$往下走，总要相交。过了那一点，照费米的式子算，变成 μ 子的机会比 1 还大。交点在哪里，例 1 去算。

这不是实验推翻了它，那时的能量还差得远。是理论自己写着，用到哪里为止。

有人会说，那是因为只算了一次，把两次、三次也加上就好了。麻烦在这里：每多一次，就多一个$G_F$，也就多出能量的平方。更高的次数带来更凶的无穷大，每一级都要多量几样新东西去抵。

这样的理论减不完。无穷大怎样减，见[圈图、重整化和跑动的电荷](lesson:physics.quantum-field-theory.vacuum-polarization)。

### 中间站着一个很重的

电磁也让两个粒子互相推，却没有这个毛病。那里不是四个粒子碰在一点，中间换了一个光子，耦合没有单位。弱作用能不能也是这样？

β 衰变搬走一份电荷，所以中间那个粒子得带电，叫它$W$。它还得很重。重的东西伸不远，远远看去，两头就像碰在一点上。

把各种轻子的同一种拼法加起来，记作${K^\alpha=\hat\nu_{eL}^\dagger\bar\sigma^\alpha\hat e_L+\hat\nu_{\mu L}^\dagger\bar\sigma^\alpha\hat\mu_L}$。让$W$和它打交道，强弱写成$\frac g{\sqrt2}$，$g$没有单位。

::anchor{id="thm-heavy-exchange"}
**定理（重的一换，就像碰在一点）**　$W_\alpha$是带电的矢量场，质量是$m_W$，和$K^\alpha$的作用在拉格朗日密度里是${-\frac g{\sqrt2}\bigl(W_\alpha K^\alpha+(\text{共轭})\bigr)}$。换过去的能量和动量都比$m_W$小得多时，交换一个$W$的结果，和四粒子作用一样，${\frac{G_F}{\sqrt2}=\frac{g^2}{8m_W^2}}$。

:::proof
**证明**：变得很缓时，$W$的导数那几项比质量项小得多，略去。剩下的是

$$
m_W^2W_\alpha^\dagger W^\alpha-\frac g{\sqrt2}\bigl(W_\alpha K^\alpha+W_\alpha^\dagger K^{\alpha\dagger}\bigr) .
$$

对$W_\alpha^\dagger$变分，得${W^\alpha=\frac g{\sqrt2\,m_W^2}K^{\alpha\dagger}}$。$W$没有自己的动静，它只是跟着$K$走。代回去，剩下${-\frac{g^2}{2m_W^2}K_\alpha^\dagger K^\alpha}$。

$K^\dagger K$里，μ 子配电子的那一项和它的共轭，正是上一段的$\hat W$。拉格朗日密度里的作用，和能量差一个负号，所以${\frac{g^2}{2m_W^2}=\frac{4G_F}{\sqrt2}}$。
:::

读法：$G_F$很小，可以是$g$小，也可以是$m_W$大。只看$G_F$，分不出来。

边界情况：能量和$m_W$差不多时，导数不能丢。换过去的四维动量是$q$，[传播子](lesson:physics.quantum-field-theory.propagators#thm-feynman-propagator)（propagator）使振幅多一个因子$\frac{m_W^2}{m_W^2-q^2}$。

拿${\nu_\mu+e^-\to\mu^-+\nu_e}$来看。偏转的角是$\theta$时，${-q^2=\frac s2(1-\cos\theta)}$。方向均匀，它就在 0 到$s$之间均匀分布。把因子的平方对它取平均：

$$
\sigma=\frac{2G_F^2s}\pi\cdot\frac1s\int_0^s\frac{m_W^4}{(m_W^2+u)^2}\,\dd u=\frac{2G_F^2s}\pi\cdot\frac{m_W^2}{m_W^2+s} .
$$

能量低时，后一个因子是 1，费米是对的。能量高时，截面不再涨，停在$\frac{2G_F^2m_W^2}\pi$。

这个因子真的看得见。德国的 HERA 让正电子（positron）撞质子。正电子变成反中微子的那一类碰撞，动量换得越多，就越比费米的式子少。2003 年 ZEUS 组由少掉的多少，倒推出中间那个粒子约重$79\,\mathrm{GeV}$，误差约$3\,\mathrm{GeV}$。

还没有完。硬给$W$写一个质量，:term[规范原理]{id="physics.quantum-field-theory.gauge-principle"}（gauge principle）就破了，两个$W$相撞的截面又会涨过头。上一次遇到这种事，出路是让:term[真空]{id="physics.quantum-field-theory.vacuum"}（vacuum）去挑一边。

### 四种规范场

$W$把电子变成中微子，把中微子变成电子。这正是:term[杨-米尔斯场]{id="physics.quantum-field-theory.yang-mills-field"}（Yang–Mills field）里不在对角线上的那两格。于是把左手的中微子和左手的电子排成一对，让人在各处各定「哪个叫中微子」：

$$
\begin{pmatrix}\nu_L\\e_L\end{pmatrix},\qquad
\frac12\begin{pmatrix}W^3_\mu&W^1_\mu-iW^2_\mu\\W^1_\mu+iW^2_\mu&-W^3_\mu\end{pmatrix} .
$$

取${W_\mu=\frac1{\sqrt2}(W^1_\mu-iW^2_\mu)}$，右上角一格就是$\frac1{\sqrt2}W_\mu$，和上面写的$\frac g{\sqrt2}$合上了。

右手的电子没有伙伴，这三种场都不碰它。成对的能不能只带半份，[规范原理那一节](lesson:physics.quantum-field-theory.non-abelian-gauge-fields)第 5 题证过：只有 0 份和 1 份。

对角线上多出一个$W^3$，它不带电。它是光子吗？

不是。它碰中微子和碰电子一样强，只差正负号，光子却不碰中微子。它也不碰右手的电子，光子碰。

1961 年，格拉肖（Sheldon Glashow）再添一种最简单的规范场$B_\mu$。它像光那样只改相位，另有自己的耦合$g'$。每种粒子对它带几份，配得使电荷正好对。

::anchor{id="def-weak-charges"}
成对的场（左手的粒子，还有后面要添的标量），上面一个的:term[弱同位旋]{id="physics.quantum-field-theory.weak-isospin"}（weak isospin）${T_3=\frac12}$，下面一个${T_3=-\frac12}$，不成对的是 0。以$e$为单位的电荷记作$Q$，${Y=Q-T_3}$叫作:term[弱超荷]{id="physics.quantum-field-theory.weak-hypercharge"}（weak hypercharge）。:term[协变导数]{id="physics.quantum-field-theory.covariant-derivative"}（covariant derivative）是${D_\mu=\partial_\mu+igW^a_\mu\frac{\sigma_a}2+ig'YB_\mu}$，不成对的没有中间一项。

读法：$T_3$和$Y$各是一种荷，电荷是它们的和。左手的中微子和电子都是${Y=-\frac12}$，右手的电子是${Y=-1}$。

为什么一对里两个的$Y$相同：$B$只改相位，不认上下两格。要是上下不同，它就和$W$的转法合不来。

（不少书的$Y$是这里的 2 倍，那时${Q=T_3+\frac Y2}$。）

规范场一共四种，三种$W$，一种$B$。光子在哪里，质量从哪里来，还都不知道。

### 让真空挑一边，再找光子

左手的电子和右手的电子，$Y$不同。给电子写质量，要把左右两份相乘，约定一改就变，所以也不许写。规范粒子和电子，两边都缺质量。

1967 年，温伯格（Steven Weinberg）用一样东西补两个缺。第二年萨拉姆（Abdus Salam）也独立地讲了同一个理论。他们添一对:term[标量场]{id="physics.quantum-field-theory.scalar-field"}（scalar field），下面一个不带电，所以${Y=\frac12}$。势能照[酒瓶底](lesson:physics.quantum-field-theory.spontaneous-symmetry-breaking#thm-valley-modes)写成${\lambda\bigl(\phi^\dagger\phi-\frac{v^2}2\bigr)^2}$。

:term[真空]{id="physics.quantum-field-theory.vacuum"}挑不带电的那一格：

$$
\phi_0=\frac1{\sqrt2}\begin{pmatrix}0\\v\end{pmatrix} .
$$

质量项来自${|D_\mu\phi_0|^2}$。真空处处一样，导数是 0，剩下

$$
\Bigl(gW^a_\mu\frac{\sigma_a}2+\frac{g'}2B_\mu\Bigr)\phi_0=\frac v{2\sqrt2}\begin{pmatrix}g(W^1_\mu-iW^2_\mu)\\-gW^3_\mu+g'B_\mu\end{pmatrix} .
$$

取模的平方，分成两块。一块只有$W^1$和$W^2$，是${\frac{g^2v^2}8\bigl((W^1)^2+(W^2)^2\bigr)}$。另一块把$W^3$和$B$缠在一起，写成矩阵：

$$
\frac12\begin{pmatrix}W^3&B\end{pmatrix}\;\frac{v^2}4\begin{pmatrix}g^2&-gg'\\-gg'&g'^2\end{pmatrix}\;\begin{pmatrix}W^3\\B\end{pmatrix} .
$$

本征值就是质量的平方。先别急着解，看一眼它的行列式。

$g^2g'^2$减去$g^2g'^2$，是 0。两个本征值相乘是 0，那么有一个就是 0。不管$g$和$g'$是多少，总有一种混法没有质量。光子自己冒出来了，谁也没有去调它。

[破掉一种，重一种](lesson:physics.quantum-field-theory.spontaneous-symmetry-breaking#thm-mass-counting)也数得出来。转法有四种，动不了$\phi_0$的只有一种，就是照电荷转相位，因为$\phi_0$那一格不带电。破掉三种，三种变重。标量原有四个实分量，被吃掉三个，剩下一个就是:term[希格斯粒子]{id="physics.quantum-field-theory.higgs-boson"}（Higgs boson）。

::anchor{id="thm-weak-boson-masses"}
**定理（三种重的，一种没有质量的）**　规范场是${W^1,W^2,W^3}$和$B$，耦合$g$、$g'$都是正数，质量来自一对${Y=\frac12}$的标量场，真空是${\phi_0=\frac1{\sqrt2}\binom0v}$，算到最低一级。那么$W^\pm$的质量是${m_W=\frac{gv}2}$。${Z=\frac{gW^3-g'B}{\sqrt{g^2+g'^2}}}$的质量是${m_Z=\frac v2\sqrt{g^2+g'^2}}$。和它垂直的${A=\frac{g'W^3+gB}{\sqrt{g^2+g'^2}}}$没有质量。

:::proof
**证明**：带电的场，质量项是${m^2W^\dagger_\mu W^\mu}$。第一块用$W$写正好是${\frac{g^2v^2}4W^\dagger_\mu W^\mu}$，所以${m_W=\frac{gv}2}$。

第二块其实是一个完全平方，${\frac{v^2}8(gW^3-g'B)^2=\frac{v^2}8(g^2+g'^2)Z^2}$。和$\frac12m^2Z^2$一对，得$m_Z$。$A$不在里面，它没有质量。

从原来的两种场换到$Z$和$A$，只是把两根轴转了一个角。导数的那几项里，两种场各出一份平方，前面的系数相同。转轴不改平方和，就像${x^2+y^2}$不改样，所以换过以后还是各管各的，读到的本征值就是质量的平方。
:::

读法：两个耦合取什么正数都行，$A$总是没有质量，$Z$总比$W$重。

转了多少，值得起个名字。

::anchor{id="def-weak-mixing-angle"}
$W^3$、$B$两种规范场的耦合是$g$、$g'$，由${\tan\theta_W=\frac{g'}g}$、${0<\theta_W<\frac\pi2}$定出的角$\theta_W$，叫作:term[弱混合角]{id="physics.quantum-field-theory.weak-mixing-angle"}（weak mixing angle），也叫温伯格角。于是${Z=W^3\cos\theta_W-B\sin\theta_W}$，${A=W^3\sin\theta_W+B\cos\theta_W}$。算到最低一级，${m_W=m_Z\cos\theta_W}$。

读法：光子里有多少是$W^3$，看$\sin\theta_W$。

它是多少，理论不说，要量。最好的一批数来自$Z$的衰变。折成今天通行的一种定义，${\sin^2\theta_W=0.2312}$，角约$28.7^\circ$。

（直接由$Z$的衰变来定义，是$0.2315$。两种定义差在更高级的修正，这一节不分。）

边界情况：$g'$趋于 0 时，角是 0，$W$和$Z$一样重。标量要是换成三个一组的，$\frac{m_W}{m_Z}$就不再是$\cos\theta_W$，所以量这个比，也是在查真空里那个场排成几个一组。

$A$真的是光子吗？还得看它碰谁。

::anchor{id="thm-electroweak-couplings"}
**定理（谁碰光子，谁碰 Z）**　在上面的理论里，$T_3$、$Q$取定的粒子，:term[协变导数]{id="physics.quantum-field-theory.covariant-derivative"}里和$A_\mu$相乘的是$ieQ$，${e=g\sin\theta_W=g'\cos\theta_W}$。和$Z_\mu$相乘的是${\frac{ig}{\cos\theta_W}\bigl(T_3-Q\sin^2\theta_W\bigr)}$。

:::proof
**证明**：把${W^3=Z\cos\theta_W+A\sin\theta_W}$、${B=A\cos\theta_W-Z\sin\theta_W}$代进${gT_3W^3+g'YB}$。$A$前面是${gT_3\sin\theta_W+g'Y\cos\theta_W}$。由角的定义，$g\sin\theta_W$和$g'\cos\theta_W$相等，提出来，剩下${T_3+Y=Q}$。

$Z$前面是${gT_3\cos\theta_W-g'(Q-T_3)\sin\theta_W}$。用${g'=g\tan\theta_W}$，合起来就是定理。
:::

读法：光子只看电荷，左右手一视同仁。$Z$还看$T_3$，所以左右手不一样。边界情况：中微子的${Q=0}$，光子不碰它，$Z$碰，份数是$\frac12$。

现在可以回答弱作用为什么弱。${G_F=\frac{\sqrt2g^2}{8m_W^2}}$，${m_W=\frac{gv}2}$，合起来是

$$
v=\frac1{\sqrt{\sqrt2\,G_F}}=246.22\,\mathrm{GeV} .
$$

[自发对称破缺](lesson:physics.quantum-field-theory.spontaneous-symmetry-breaking)里说$v$由 μ 子的寿命定出，就是这样定的。寿命给出$G_F$，$G_F$给出$v$。

再由量到的${m_W=80.36\,\mathrm{GeV}}$，得${g=\frac{2m_W}v=0.653}$。拿它和电磁比，要比同样的写法：

$$
\frac{g^2}{4\pi}=0.034,\qquad\frac{e^2}{4\pi}=\frac1{137}=0.0073 .
$$

弱作用的耦合，是电磁的四倍半还多。它弱，是因为中间的粒子太重。这句话还能再追一层，见第 1 题。

μ 子衰变时，能用的能量不过$0.1\,\mathrm{GeV}$，和$80\,\mathrm{GeV}$一比，四次方就把速率压到了一万亿分之几。它伸出去的长度$\frac{\hbar c}{m_W}$，也只有质子半径的三百多分之一。

### 看见不带电的弱作用

回到那张照片。来的是反中微子，绝大多数是$\bar\nu_\mu$，它不带电，光子不碰它。

换一个$W$行不行？$\bar\nu_\mu$交出或者收下一份电荷，就变成了$\mu^+$。照片上没有 μ 子，$\bar\nu_\mu$还是$\bar\nu_\mu$，不带电地走了。能这样推电子一下的，只有$Z$。

温伯格的文章早就写着这种粒子。可是头几年几乎没有人理。大家不知道，质量从:term[真空]{id="physics.quantum-field-theory.vacuum"}里来的理论，高阶算不算得下去。1971 年特霍夫特（Gerard 't Hooft）证明算得下去，去找它才成了要紧的事。

1973 年 7 月，日内瓦的人宣布找到了。除了这一个电子，还有一百多个只碰出强子（hadron）、不见 μ 子的事例。没有 μ 子的和有 μ 子的，次数之比是$0.21\pm0.03$，用反中微子打是$0.45\pm0.09$。

同年 8 月，美国的一组也报告看到了，比是$0.29\pm0.09$。为了收住更多的 μ 子，他们随后改了仪器。11 月他们说没有了，比是$0.05\pm0.05$。

后来弄清楚，改过的仪器让一些强子也穿了过去，被当成了 μ 子。1974 年 4 月他们发表更正的数，$0.11\pm0.05$和$0.32\pm0.09$，又有了。日内瓦的人那几个月里没有撤回。

一张照片究竟能说明多少，见第 7 题。

### 还没见过 W，先算出它多重

有了$\theta_W$，$W$的质量就躲不掉了。

::anchor{id="thm-w-mass"}
**定理（W 该多重）**　在上面的理论里算到最低一级，${m_W=\frac{ev}{2\sin\theta_W}=\sqrt{\frac{\pi\alpha}{\sqrt2\,G_F}}\;\frac1{\sin\theta_W}}$，${\alpha=\frac{e^2}{4\pi}}$。

:::proof
**证明**：把${g=\frac e{\sin\theta_W}}$代进${m_W=\frac{gv}2}$，得第一式。再用${v^2=\frac1{\sqrt2\,G_F}}$和${e^2=4\pi\alpha}$，得第二式。
:::

读法：右边三个数，没有一个要用$W$去量。1970 年代还没有找到$Z$，$\theta_W$由不带电的弱作用占几成推出来。照这个式子，当时的人就知道该去八十吉电子伏上下找。1983 年真的找到了，怎样称的见第 5 题。

今天量到的是${80.3625\pm0.0077\,\mathrm{GeV}}$，这是粒子数据组 2026 年 5 月的平均。有一组人的数和它很不一样，见第 3 题。例 2 把算的和量的摆在一起。

### 费米子的质量也从真空来

两个缺口，才补上一个。电子的质量呢？

要写它，得让左右两份配得起来。左手的一对先和$\phi$拼成一个数，再去配右手的电子。$Y$加起来正好是 0，约定怎样改都不变。

::anchor{id="thm-fermion-mass"}
**定理（质量和亲近的程度成正比）**　电子的质量只来自${-\sqrt2\,y\bigl[(\bar\nu_L\;\;\bar e_L)\phi\,e_R+(\text{共轭})\bigr]}$这样一项，$\phi$在:term[真空]{id="physics.quantum-field-theory.vacuum"}里是${\frac1{\sqrt2}\binom0v}$。那么算到最低一级，${m=yv}$，:term[希格斯粒子]{id="physics.quantum-field-theory.higgs-boson"}的场$h$碰电子的一项是${-y\,h\,\bar ee}$，${y=\frac mv}$。

:::proof
**证明**：用换约定转掉三个，只留大小，${\phi=\frac1{\sqrt2}\binom0{v+h}}$。代进去，中微子的一格乘 0，剩下${-y(v+h)(\bar e_Le_R+\bar e_Re_L)=-y(v+h)\bar ee}$。
:::

（教科书多半把$\sqrt2$并进去，写${y=\frac{\sqrt2m}v}$。）

读法：质量和希格斯粒子跟它亲不亲，是同一个数。$y$是多少，理论不说。顶夸克（top quark）约$0.70$，电子只有$2.1\times10^{-6}$，没有人知道为什么。

边界情况：这一项要有右手的一份来配。没有右手的中微子，中微子就从这里得不到质量。量到的中微子却有一点点质量，它从哪里来，至今不知道。

这句话可以去考实验。把各种粒子的质量和量到的亲近程度画在一张图上，该落在一条直线上。$W$、$Z$和它打交道的强弱正比于质量的平方，要先开方，才画得到同一条线上。

$W$、$Z$、顶夸克、底夸克（bottom quark）、τ 子（tau lepton）都已经落上去了，误差几个百分点到百分之十几。μ 子刚刚看出一点，电子还远远够不着。

### 一张表

到这里都齐了，一张表就装得下。:term[夸克]{id="physics.quantum-field-theory.quark"}也是左手的成对，右手的不成对。最轻的一对，是上夸克（up quark）和下夸克（down quark）。

::anchor{id="def-standard-model"}
规范场管三样东西：夸克的三种:term[颜色]{id="physics.quantum-field-theory.color-charge"}（color）、左手粒子的一对、:term[弱超荷]{id="physics.quantum-field-theory.weak-hypercharge"}。物质是下表的五行，照样重复三代，再加一对:term[标量场]{id="physics.quantum-field-theory.scalar-field"}$\phi$，它在:term[真空]{id="physics.quantum-field-theory.vacuum"}里不是 0。这样一个理论叫作:term[标准模型]{id="physics.quantum-field-theory.standard-model"}（Standard Model）。

| | 颜色 | $T_3$ | $Y$ | $Q$ |
| --- | --- | --- | --- | --- |
| 左手的中微子、电子 | 没有 | $+\frac12$、$-\frac12$ | $-\frac12$ | 0、$-1$ |
| 右手的电子 | 没有 | 0 | $-1$ | $-1$ |
| 左手的上、下夸克 | 三种 | $+\frac12$、$-\frac12$ | $+\frac16$ | $+\frac23$、$-\frac13$ |
| 右手的上夸克 | 三种 | 0 | $+\frac23$ | $+\frac23$ |
| 右手的下夸克 | 三种 | 0 | $-\frac13$ | $-\frac13$ |
| 标量$\phi$ | 没有 | $+\frac12$、$-\frac12$ | $+\frac12$ | $+1$、0 |

第二代把电子换成 μ 子，上、下夸克换成粲夸克（charm quark）和奇异夸克（strange quark）。第三代是 τ 子和顶、底夸克。

读法：一行念三样，有没有颜色，成不成对，$Y$是几份。:term[胶子]{id="physics.quantum-field-theory.gluon"}（gluon）碰有颜色的，$W$碰成对的。光子碰带电的，$Z$看${T_3-Q\sin^2\theta_W}$。

边界情况：要是真有右手的中微子，它三样都是 0。胶子、$W$、光子、$Z$，谁也碰不到它，所以表里少了它，这些实验也看不出来。

为什么用「模型」这个谦虚的词：有 19 个数它自己说不出，要靠量。三个耦合，$v$和$\lambda$，九个费米子的质量，夸克三代之间[混合的四个数](lesson:physics.quantum-field-theory.flavor-mixing#thm-phase-count)，还有强作用的一个角。中微子的质量没有算在内。

它也不解释：引力在哪里，:term[暗物质]{id="physics.general-relativity.dark-matter"}（dark matter）是什么，为什么是三代。那些$Y$看着毫无章法，其实彼此牵得很紧，见[手征反常](lesson:physics.quantum-field-theory.chiral-anomaly)。

## 几何图像

![对数坐标图，横轴是质心能量，从 10 到 5000 吉电子伏，纵轴是截面，从 1 到一百万皮靶。一条红色直线从左下往右上，标着费米的式子。一条灰色虚线从左上往右下，标着上限。两条线在约 617 吉电子伏相交，交点有一个圆点。一条蓝色曲线起先和红线重合，过了约 80 吉电子伏就弯平，停在约 218 皮靶，标着中间换一个 W，在最右端碰到灰色虚线](cross-section.svg)

两根轴都取对数，横轴、纵轴每大格是 10 倍。红线和灰线都是直的，斜率一正一负。蓝线弯平的地方，就在$W$的质量附近。

最右边，蓝线也碰到了灰线，这不要紧。那时多半只偏一点点，许多种角动量一起出力，灰线管的只是总角动量是 0 的一种。费米的式子却全挤在这一种里。

![平面上两根互相垂直的轴，横的标 W³，竖的标 B。蓝色箭头从原点往右下，标着 Z，和横轴夹 28.7 度。绿色箭头从原点往右上，标着 A，光子，和竖轴夹 28.7 度。许多条灰色细线都和绿色箭头平行](mixing.svg)

横轴是$W^3$，竖轴是$B$。同一条灰线上，$gW^3-g'B$处处一样，质量那一项也就一样大。沿着绿箭头走，它不变，这就是没有质量的光子。朝蓝箭头走，它变得最快。

## 例题

### 例 1　费米的式子用到哪里为止

${\nu_\mu+e^-\to\mu^-+\nu_e}$，电子是左手的。

（1）费米的截面在多大的质心能量碰到上限？（2）1960 年代，这样的碰撞质心能量还不到$1\,\mathrm{GeV}$。那时截面是上限的几分之几？（3）换成中间有$W$，在（1）的能量处截面是上限的几分之几？

**为什么想到这么做**：一个随$s$往上，一个随$s$往下。两边相等，就是理论自己画的界。

**推导**：（1）令两边相等，

$$
\frac{2G_F^2s}\pi=\frac{4\pi}s\quad\Longrightarrow\quad s=\frac{\sqrt2\,\pi}{G_F}=3.81\times10^5\,\mathrm{GeV^2},\qquad\sqrt s=617\,\mathrm{GeV} .
$$

（2）截面除以上限正比于$s^2$，也就是能量的四次方。$1\,\mathrm{GeV}$时是${617^{-4}\approx7\times10^{-12}}$。

（3）多乘一个$\frac{m_W^2}{m_W^2+s}$，取${m_W=80.4\,\mathrm{GeV}}$，

$$
\frac{80.4^2}{80.4^2+617^2}=0.017 .
$$

**白话**：在当年的能量，离上限至少还有十一个数量级，实验觉不出毛病。可是式子自己写着，到六百多吉电子伏，只算最低一次的办法就不能再信。

不能再信，可以是有新的粒子，也可以是作用变得很强，得换一种算法。真的世界给的是$W$，它在八十吉电子伏就来了，比期限早得多。

### 例 2　两个 α，两个答案

由${G_F=1.16638\times10^{-5}\,\mathrm{GeV^{-2}}}$和${\sin^2\theta_W=0.2312}$，$W$该多重？和量到的$80.36\,\mathrm{GeV}$比。

**为什么想到这么做**：式子里没有一个数是在$W$身上量的，算出来才叫预言。

**推导**：先用平常的${\alpha=\frac1{137.036}}$：

$$
m_W=\sqrt{\frac{\pi}{\sqrt2\times137.036\times1.16638\times10^{-5}\times0.2312}}=77.5\,\mathrm{GeV} .
$$

少了 3.5%。这么大的差，不能怪仪器。

毛病在$\alpha$。$\frac1{137}$是在很远处量到的。凑到近处去量，电荷会显得大一点。

在 91 吉电子伏上下，由别的实验定出的是$\frac1{128.9}$。这里当已知，不推，来历见[跑动的电荷](lesson:physics.quantum-field-theory.vacuum-polarization)。换上它：

$$
m_W=77.53\times\sqrt{\frac{137.036}{128.9}}=79.9\,\mathrm{GeV} .
$$

只差 0.5%。

**白话**：一个数来自静电，一个来自 μ 子的寿命，一个来自$Z$的衰变，拼起来说中了第四样东西的重量。

剩下的 0.5% 也有来头。这个式子只算到最低一级。$W$在飞的途中会变成一对别的粒子又变回来，μ 子衰变和$Z$的衰变也各有这样的修正。

都算上，粒子数据组 2026 年的预言是$80.357\pm0.006\,\mathrm{GeV}$，和量到的合。这一步这里不算。

## 常见误区

- 「电和弱合成了一种力，所以只剩一个耦合。」$g$和$g'$还是两个互不相干的数，$\theta_W$要靠量。合在一起的，是光子和$Z$怎样由$W^3$和$B$混出来。
- 「$Z$就是一种很重的光子。」光子不碰中微子，$Z$碰。光子对左右手一样，$Z$不一样。
- 「费米的理论是错的，被$W$取代了。」能量$E$比$m_W$低得多时，它只差$\bigl(\frac E{m_W}\bigr)^2$这么一点。算 μ 子的寿命，这一份约是百万分之一。
- 「:term[弱混合角]{id="physics.quantum-field-theory.weak-mixing-angle"}是空间里的一个角。」它说的是两种场各取几份来叠加，房间里没有哪个方向和它有关。
