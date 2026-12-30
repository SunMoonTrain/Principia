---
id: physics.thermal-physics.white-dwarfs
title: |
  白矮星与钱德拉塞卡极限
goal: |
  会由简并压和引力的平衡求白矮星的大小，并说明它的质量为什么有上限。
prerequisites: [physics.thermal-physics.fermi-gas, physics.newtonian-mechanics.shell-theorem, physics.special-relativity.four-momentum]
minutes: 100
summary: |
  不转的冷白矮星靠电子简并压撑住，越重越小，到约$1.4M_\odot$就撑不住。
status: reviewed
---

## 这一节要回答的问题

天狼星（Sirius）旁边有一颗很暗的伴星，叫作天狼星 B。它和太阳差不多重，个头却比地球还小一点。它的一小勺物质，就有十来吨重。

它里面早就不烧了，正在一点一点变冷。普通的恒星靠炽热的气体撑着，才没有被自己的引力（gravitation）压垮。天狼星 B 冷下去，为什么不塌？要是再往它上面添东西，是不是添多少都撑得住？

## 讲解

### 一颗又小又重的星

1844 年，贝塞尔（Friedrich Bessel）发现天狼星在天上走得歪歪扭扭。他断定旁边有一个看不见的同伴在拉它。1862 年，克拉克（Alvan Graham Clark）从一架新造的望远镜里看到了这个同伴。

两颗星互相绕着转，由轨道算得出它有多重。太阳的质量记作$M_\odot$，约是$1.99\times10^{30}\,\mathrm{kg}$。天狼星 B 约是$1.02M_\odot$，也就是$2.03\times10^{30}\,\mathrm{kg}$。

它发出的光有:term[引力红移]{id="physics.general-relativity.gravitational-redshift"}（gravitational redshift），由此估得出半径，约$5.6\times10^3\,\mathrm{km}$，见[引力红移](lesson:physics.general-relativity.gravitational-redshift)第 8 题。地球的半径是$6.4\times10^3\,\mathrm{km}$。两个数合起来，平均密度是

$$
\frac{2.03\times10^{30}\,\mathrm{kg}}{\frac43\pi\,(5.6\times10^6\,\mathrm m)^3}\approx2.8\times10^9\,\mathrm{kg/m^3} .
$$

一立方厘米就有 2.8 吨。

::anchor{id="def-white-dwarf"}
恒星把中心能烧的都烧完以后，留下一团又小又密的芯，它靠电子的:term[简并压]{id="physics.thermal-physics.degeneracy-pressure"}（degeneracy pressure）撑住自己的重量，这样的星叫作:term[白矮星]{id="physics.thermal-physics.white-dwarf"}（white dwarf）。

这里的「烧」指核聚变（nuclear fusion）。能不能烧，看够不够热。碳和氧要热得多才烧得起来，所以常常剩了下来。

为什么这样定义：它看两样，靠什么撑着，从哪里来。靠热撑着的星，冷了就要缩。靠简并压撑着的，冷了照样站得住，这才是另一类。写明来历，是要把从来没有当过恒星的分出去，颜色不管。

读法：一颗烧完了的星，剩下的芯靠电子挤着，不再往里塌。

边界情况：

- 「白」不是条件。最早认出的几颗又白又热，才有了这个名字。冷得久的，颜色可以发黄、发红。
- 木星和褐矮星（brown dwarf）里，电子的简并压也出一份力。它们不是恒星烧完以后留下的，不算白矮星。
- 比它密得多的:term[中子星]{id="physics.astrophysics.neutron-star"}（neutron star）也不算，那里主要不靠电子。

### 热得发白，电子却是冷的

天狼星 B 的里面多半是碳和氧。照上面的密度，相邻的原子核只隔约$0.002\,\mathrm{nm}$。碳原子最里层的电子，离核也有约$0.009\,\mathrm{nm}$。原子早就挤碎了，电子不再属于哪一个核，全都公有。

碳有 12 个核子（nucleon），配 6 个电子。氧有 16 个核子，配 8 个电子。都是每两个核子配一个。核子的质量取${m_{\mathrm u}=1.66\times10^{-27}\,\mathrm{kg}}$，电子的质量不计，那么质量为$M$的星里，电子的个数是

$$
N_{\mathrm e}=\frac M{2m_{\mathrm u}} .
$$

天狼星 B 约有$6.1\times10^{56}$个电子，平均每立方米$8.3\times10^{35}$个。这个:term[数密度]{id="physics.thermal-physics.number-density"}（number density）记作$n_{\mathrm e}$，就是[简并费米气体](lesson:physics.thermal-physics.fermi-gas)里的$\frac NV$。它约是铜里的一千万倍。

电子是费米子（fermion），挤得这样紧，:term[费米能]{id="physics.thermal-physics.fermi-energy"}（Fermi energy）高得惊人。第 3 题会算出，它在一百$\mathrm{keV}$以上。中心的:term[温度]{id="physics.thermal-physics.temperature"}（temperature）估计有一两千万开，$\kB T$只有一两个$\mathrm{keV}$。

所以真实的温度，还不到:term[费米温度]{id="physics.thermal-physics.fermi-temperature"}（Fermi temperature）的百分之二。表面热得发白，里面的电子却冷得很，是一团:term[简并费米气体]{id="physics.thermal-physics.degenerate-fermi-gas"}（degenerate Fermi gas）。

:term[简并压]{id="physics.thermal-physics.degeneracy-pressure"}几乎不看温度。热给电子的压强添的那一份，大约是$\bigl(\frac T{T_{\mathrm F}}\bigr)^2$的量级，至多千分之一二。原子核也在:term[热运动]{id="physics.thermal-physics.thermal-motion"}（thermal motion），添的压强不到百分之一。

开头的第一问有了答案。天狼星 B 本来就不靠热撑着。它一年年变冷，散掉的是余热，撑住它的东西没有少，所以不塌。

1926 年底，福勒（Ralph Fowler）第一个看出了这一点。那时:term[费米-狄拉克分布]{id="physics.thermal-physics.fermi-dirac-distribution"}（Fermi–Dirac distribution）发表才几个月。

原子核在这里做什么？它们重得多，动能小得多，对压强几乎没有贡献，管的是重量。撑着的是电子，压着的是原子核。电子跑不掉，原子核也落不下去，靠的是两者之间的静电。

### 引力有多想把它压小

要和电子比，先把引力的一边算成能量。

::anchor{id="thm-self-gravity"}
**定理（均匀球的引力势能）**　设质量为$M$、半径为$R$的球密度处处相同，各部分之间的引力照万有引力定律算，全都分开到相距无穷远时，势能取 0。那么各部分两两之间的引力势能（gravitational potential energy）加起来是${U_{\mathrm g}=-\frac{3GM^2}{5R}}$，$G$是万有引力常量。

:::proof
**证明**：引力势能只看各部分现在在哪里，和怎样搬来的无关。所以挑一个好算的搬法：由里往外，一层一层从无穷远搬来，每层都是很薄的均匀球壳。

设已经搬好半径为$r$的一个球，质量是${m=M\frac{r^3}{R^3}}$。再搬来一层，质量是

$$
\dd m=\frac{3Mr^2}{R^3}\,\dd r .
$$

由[均匀球体的引力](lesson:physics.newtonian-mechanics.shell-theorem#thm-solid-sphere)（球壳定理，shell theorem），这一层还在外面时，每一小块受的引力都和$m$集中在球心时一样。所以它贴到半径$r$处，和里面的球之间的[引力势能](lesson:physics.newtonian-mechanics.gravitational-potential#def-gravitational-potential)是$-\frac{Gm\,\dd m}r$。

这一层自己各部分之间的势能和$(\dd m)^2$成正比，层分得越薄，加起来越不要紧，极限里没有它。把各层加起来：

$$
U_{\mathrm g}=-\int_0^R\frac Gr\cdot\frac{Mr^3}{R^3}\cdot\frac{3Mr^2}{R^3}\,\dd r=-\frac{3GM^2}{R^6}\int_0^Rr^4\,\dd r=-\frac{3GM^2}{5R} .
$$
:::

读法：球缩小一半，势能就低到原来的 2 倍那么深。引力总想把它压小。

边界情况：密度由里往外降的球，物质更靠近中心，同样的$M$、$R$，势能还要低一些。$\frac35$换成更大的数，$\frac{GM^2}R$这个样子不变。

### 把星当作一个均匀的球

真的星越往里越密。先把它简化到能用一个数$R$说清。

::anchor{id="def-uniform-star"}
把:term[白矮星]{id="physics.thermal-physics.white-dwarf"}当作一个静止的球，质量是$M$，半径是$R$，密度处处相同，:term[温度]{id="physics.thermal-physics.temperature"}当作 0。每两个核子配一个电子，核子的质量都取$m_{\mathrm u}$，电子的质量不计入$M$。总能量只算两样：电子的动能和牛顿的引力势能，离子的静电、原子核的动能、转动、广义相对论的修正都不计。这一节把它叫作均匀球的模型。

为什么这样定义：密度均匀时，星的样子只由$M$和$R$定。$M$取定，总能量就只是$R$的函数，画得出来，也比得出高低。

读法：星只剩一个旋钮，就是半径。看它自己愿意停在哪里。

边界情况：省掉的东西各有多大，拿天狼星 B 来估。

- 密度均匀错得最多。照真实的分布，中心比平均密十来倍。由它带来的差，半径是一两成，质量的上限也是两成。
- 温度当作 0，压强差不到百分之一。
- 离子的静电使压强小百分之二三。这不奇怪，[电子压得越密，越像没有作用](lesson:physics.thermal-physics.fermi-gas#thm-degeneracy-pressure)。电子接近光速以后，动能也和间距成反比，两样涨得一样快。这个比例就停在百分之一二，不再往下降。
- 广义相对论的修正，粗看是$\frac{GM}{Rc^2}$的量级，约万分之三。只有很接近质量的上限时才要紧。
- 不计转动。一般的白矮星几个小时到几天转一圈，不要紧。几秒就转一圈的，不能这样算。

### 往外推的和往里拉的，停在哪里

先设电子的速率都远小于光速。

[费米气体的几条定理](lesson:physics.thermal-physics.fermi-gas#thm-fermi-ground-energy)都写着「没有外力」，星里却有引力。办法是把星切成小块。边长一微米的一块，比$\frac1{k_{\mathrm F}}$宽几百万倍，里面有几十亿亿个电子。

在这么小的一块里，引力势能几乎处处一样，和没有外力差不多。电子彼此的作用照模型不计，两种自旋的能量也相同，定理的别的条件都合。每一块的最低能量照定理算，各块的密度又相同，加起来就是整颗星的。引力另外算进总能量里。

星里的:term[费米波数]{id="physics.thermal-physics.fermi-wavenumber"}（Fermi wavenumber）是${k_{\mathrm F}=(3\pi^2n_{\mathrm e})^{1/3}}$。体积是$\frac43\pi R^3$，所以

$$
k_{\mathrm F}=\Bigl(\frac{9\pi}4N_{\mathrm e}\Bigr)^{1/3}\frac1R .
$$

半径减半，每个波数就加倍。电子的动能一共是$\frac35N_{\mathrm e}\cdot\frac{\hbar^2k_{\mathrm F}^2}{2m_{\mathrm e}}$，和$\frac1{R^2}$成正比。引力势能和$\frac1R$成正比。

::anchor{id="thm-white-dwarf-radius"}
**定理（:term[白矮星]{id="physics.thermal-physics.white-dwarf"}的半径）**　照均匀球的模型，质量$M$取定，电子的速率都远小于光速。那么总能量是${E(R)=\frac A{R^2}-\frac BR}$，其中${A=\frac35N_{\mathrm e}\frac{\hbar^2}{2m_{\mathrm e}}\bigl(\frac{9\pi}4N_{\mathrm e}\bigr)^{2/3}}$，${B=\frac35GM^2}$，${N_{\mathrm e}=\frac M{2m_{\mathrm u}}}$。它恰好在一个半径处最低，${R=\frac{2A}B=\bigl(\frac{9\pi}4\bigr)^{2/3}\frac{\hbar^2}{Gm_{\mathrm e}(2m_{\mathrm u})^{5/3}}M^{-1/3}}$，那里是稳定的平衡。

:::proof
**证明**：$A$、$B$就是上面两份能量的系数。把$E$配成平方：

$$
E=A\Bigl(\frac1R-\frac B{2A}\Bigr)^2-\frac{B^2}{4A} .
$$

平方不小于 0，所以${\frac1R=\frac B{2A}}$时最低，也只有这一处最低。

电子的个数和质量成正比，所以$A$和$M^{5/3}$成正比。$B$和$M^2$成正比。两样相除，幂是$-\frac13$。

再看稳不稳。半径比它大时，缩一点能量就降，引力占上风，星往里缩。半径比它小时，胀一点能量就降，电子占上风，星往外胀。两边都把它推回来。
:::

读法：越重的白矮星越小。石头堆成的球，添料就变大。白矮星添了料，引力和$M^2$成正比地涨，电子的动能跟不上，要缩小一些才重新打平。

为什么总能打平？缩小时，电子的能量按$\frac1{R^2}$涨，引力只按$\frac1R$加深。不管起先差多少，缩到够小，电子总会赢。这句话靠的是$\frac1{R^2}$，下面会看到它靠不住。

边界情况：

- 每个电子要驮的核子越多，星越小。铁的核里每个电子配两个多核子，铁做的白矮星就比同样重的碳氧的小。
- 质量小到行星那样时，静电不能再略，这个式子不能一直用下去，见第 6 题。
- 质量大到太阳那样时，电子已经很快，半径比这个式子给的更小。
- 换成照真实分布的密度，系数大两成多。电子很慢时，幂仍是$-\frac13$。

### 压得越紧，电子越快

天狼星 B 的电子有多快？动量的大小是$\hbar k$，$p$这个字母留给压强。最快的电子，$\hbar k_{\mathrm F}$和$m_{\mathrm e}c$已经差不多大。再当它们慢，就不对了。

在:term[波数空间]{id="physics.thermal-physics.k-space"}（k-space）里数状态，没有用到能量怎样随波数变，只要求$k$越大能量越高。别的条件也没有变：作用不计，两种自旋的能量相同，小块比$\frac1{k_{\mathrm F}}$宽得多，块里引力势能几乎处处一样。

所以[费米波数的定理](lesson:physics.thermal-physics.fermi-gas#thm-fermi-wavenumber)照旧能用。要换的是能量，由[能量-动量关系](lesson:physics.special-relativity.four-momentum#thm-energy-momentum)（energy–momentum relation），

$$
\varepsilon=\sqrt{\hbar^2k^2c^2+m_{\mathrm e}^2c^4} .
$$

[电子静止时也有能量](lesson:physics.special-relativity.four-momentum#def-four-momentum)$m_{\mathrm e}c^2$，叫作:term[静能]{id="physics.special-relativity.rest-energy"}（rest energy），这里的$\varepsilon$连它也算在内。静能的总和不随半径变，比较高低时减掉就行。

占着的状态，波数不超过$k$的个数和$k^3$成正比。所以整团电子的能量是

$$
U_0=\int_0^{k_{\mathrm F}}\varepsilon(k)\cdot\frac{3N_{\mathrm e}k^2}{k_{\mathrm F}^3}\,\dd k .
$$

压得极紧时，静能可以不管，$\varepsilon$约是$\hbar kc$。这一头算得干净。

::anchor{id="thm-ultrarelativistic-pressure"}
**定理（极端相对论的:term[简并压]{id="physics.thermal-physics.degeneracy-pressure"}）**　设体积为$V$的盒子里有$N$个自旋$\frac12$（spin）、质量为$m$的全同费米子，$N$很大，彼此作用不计，没有外力，两种自旋的能量相同，盒子处处都比$\frac1{k_{\mathrm F}}$宽得多，处在:term[平衡态]{id="physics.thermal-physics.equilibrium-state"}（equilibrium state），:term[温度]{id="physics.thermal-physics.temperature"}趋于 0。如果${\hbar k_{\mathrm F}\gg mc}$，那么总能量是${U_0\approx\frac34N\hbar ck_{\mathrm F}}$，压强是${p\approx\frac{U_0}{3V}=\frac{(3\pi^2)^{1/3}}4\hbar c\Bigl(\frac NV\Bigr)^{4/3}}$。

:::proof
**证明**：能量约是$\hbar ck$，$k$的平均是

$$
\int_0^{k_{\mathrm F}}k\cdot\frac{3k^2}{k_{\mathrm F}^3}\,\dd k=\frac34k_{\mathrm F} ,
$$

乘$N\hbar c$就是$U_0$。和[速率小时](lesson:physics.thermal-physics.fermi-gas#thm-degeneracy-pressure)一样，温度趋于 0 时，${p=-\pdvc{U_0}VN}$。

粒子数不变，$k_{\mathrm F}$和$V^{-1/3}$成正比，$U_0$也一样。求导得${p=\frac{U_0}{3V}}$。代进${k_{\mathrm F}=\bigl(3\pi^2\frac NV\bigr)^{1/3}}$，就是后一式。
:::

读法：密度变为 8 倍，压强只变为 16 倍。电子慢的时候，是 32 倍。压强的幂由$\frac53$降到了$\frac43$。

为什么变软了？密度大了，墙边的电子就多，这一份快慢都一样。差别在每个电子。

压缩使每个电子的动量变大。电子慢的时候，动量大了，速率也跟着大，它撞得更重，也撞得更勤。快到接近光速，速率涨不上去，它就只剩撞得更重这一样。

边界情况：

- 略去静能，$U_0$偏小，压强偏大，相对误差都约是$\bigl(\frac{mc}{\hbar k_{\mathrm F}}\bigr)^2$。$\hbar k_{\mathrm F}$是$mc$的十倍时，差百分之一。这里比的$U_0$连静能也算在内。
- $\hbar k_{\mathrm F}$和$mc$差不多时，两头的式子都不准，要把上面的积分算出来。天狼星 B 就在这中间。
- 压强没有封顶。电子的速率有上限，动量没有，密度越大压强照样越大。只是它涨得慢了。

### 质量的上限

现在把两样放在一起。设星缩得很小，电子绝大多数都接近光速，总能量约是

$$
E\approx\frac{A'-B}R,\qquad A'=\frac34\hbar cN_{\mathrm e}\Bigl(\frac{9\pi}4N_{\mathrm e}\Bigr)^{1/3} .
$$

两份都按$\frac1R$变。缩小时，电子不再比引力涨得快，谁大就一直是谁大。

谁大由质量定。电子的一份$A'$和$M^{4/3}$成正比，引力的一份$B$和质量的平方成正比。后一个涨得快，所以质量大到一定的数，引力的一份就超过电子的。

::anchor{id="thm-chandrasekhar"}
**定理（:term[钱德拉塞卡极限]{id="physics.thermal-physics.chandrasekhar-limit"}，Chandrasekhar limit）**　冷的、不转的星，靠电子的:term[简并压]{id="physics.thermal-physics.degeneracy-pressure"}撑得住的质量有一个上限，叫作钱德拉塞卡极限，每两个核子配一个电子时，照真实的密度分布算，约是$1.4M_\odot$多一点，$M_\odot$是太阳的质量。照均匀球的模型，密度当作处处相同，电子的能量用${\varepsilon=\sqrt{\hbar^2k^2c^2+m_{\mathrm e}^2c^4}}$算，上限偏高一些，是${M_{\mathrm{Ch}}=\frac{15\sqrt{5\pi}}{16}\cdot\frac1{(2m_{\mathrm u})^2}\Bigl(\frac{\hbar c}G\Bigr)^{3/2}\approx1.75M_\odot}$。在这个模型里，${M<M_{\mathrm{Ch}}}$时，恰好有一个半径使总能量最低，那里是稳定的平衡。${M\ge M_{\mathrm{Ch}}}$时，没有平衡的半径，越小总能量越低。

:::proof
**证明思路**：总能量里减掉静能，看两头。

$R$很大时，电子很慢，电子的一份按$\frac1{R^2}$减小，引力占优。$E$约是$-\frac BR$，是负的，往里缩就下降。

$R$很小时，$E$约是$\frac{A'-B}R$。${A'>B}$时，它随$R$变小冲向正无穷。一头往里缩时下降，另一头冲上去，中间必有最低处。

${A'<B}$时，$E$在小的一头降向负无穷，那里没有东西挡住。

${A'=B}$是分界。消去公因子，解出$M$：

$$
\frac34\hbar c\Bigl(\frac{9\pi}4\Bigr)^{1/3}\Bigl(\frac M{2m_{\mathrm u}}\Bigr)^{4/3}=\frac35GM^2\quad\Longrightarrow\quad M^{2/3}=\frac54\Bigl(\frac{9\pi}4\Bigr)^{1/3}\frac{\hbar c}{G(2m_{\mathrm u})^{4/3}} .
$$

两边取$\frac32$次方，${\bigl(\frac54\bigr)^{3/2}\bigl(\frac{9\pi}4\bigr)^{1/2}=\frac{15\sqrt{5\pi}}{16}}$。

还差两件事。一是质量小于上限时，最低处恰好一个。二是${M\ge M_{\mathrm{Ch}}}$时，中途也没有停得住的地方。证明见第 5 题。
:::

读法：星太重时，缩到哪里都打不平，所以找不到一个半径来救它。

再说一遍稳不稳。质量小于上限，星缩得太小时电子占上风，把它推回来。质量大于上限，往里缩一点能量就低一点，低了还能再低。模型里没有东西叫它停，它就一直缩。

用压强也说得通。同一颗星缩小时，抵住引力要的压强按密度的$\frac43$次方涨，这一条第 6 题来证。电子慢时给的是$\frac53$次方，迟早追上。电子快时也是$\frac43$次方，差几倍就永远差几倍。

边界情况：

- 1.75 是均匀球给的数，真实的密度分布给的为什么更低，见例 2。
- 质量越接近上限，半径越小，趋于 0。真的星走不到那一步，电子和原子核先要起变化，广义相对论也要插进来。
- 上限和成分有关，每个电子驮的核子越多，上限越低。它还假定星不转。转得极快的星，能撑得更重一些。

开头的第二问也有了答案。往:term[白矮星]{id="physics.thermal-physics.white-dwarf"}上添东西，它越添越小，添到约 1.4 倍太阳质量就撑不住了。

### 撑不住以后

这一段只是旁白，前面的模型管不到这里。

碳氧的:term[白矮星]{id="physics.thermal-physics.white-dwarf"}，还可能先烧起来、炸掉，见第 7 题。没有炸的，或者恒星中心的铁核，走的是另一条路。

密度再高，电子的能量够大，就会被压进原子核，和质子（proton）变成中子（neutron）。电子少了，撑的力气也少了，星塌得更快。塌到原子核挨着原子核，中子自己的:term[简并压]{id="physics.thermal-physics.degeneracy-pressure"}，再加上核力（nuclear force），可能把它挡住。

这样留下的是:term[中子星]{id="physics.astrophysics.neutron-star"}，质量和太阳差不多，半径只有十来千米。那里的引力强到牛顿的式子要改，这一节的办法只给得出量级。

中子星也有[质量的上限](lesson:physics.astrophysics.neutron-stars#thm-neutron-star-limit)，约是太阳的两倍多一点。再重，就没有已知的东西撑得住，见[视界与黑洞](lesson:physics.general-relativity.black-holes)。

## 几何图像

![横轴是质量，从 0 到 2 倍太阳质量，纵轴是半径，从 0 到 14 千千米。三条曲线都往右下走。虚线是一直用非相对论式子的均匀球，越来越平，到 2 倍太阳质量处半径还有 5.8 千千米。蓝线是电子照相对论算的均匀球，一直在虚线下面，越来越陡，到 1.75 处落到 0。绿线是照算出来的密度分布画的，质量小时在最上面，到 1.46 处落到 0。两个圆点是天狼星 B 和波江座 40 B，都落在绿线上](mass-radius.svg)

:term[白矮星]{id="physics.thermal-physics.white-dwarf"}的半径怎样随质量变。虚线把电子一直当作慢的，多重都有半径。另两条线用了相对论的能量，到了:term[钱德拉塞卡极限]{id="physics.thermal-physics.chandrasekhar-limit"}就落到 0。

绿线不假定密度均匀，由里往外一层一层地要求压强托住上面的重量，用电脑算出来，上限那一点怎样算见[辐射压强与最重的星](lesson:physics.astrophysics.eddington-limit#thm-polytrope-mass)。两个圆点是真的白矮星，质量和半径都量过。

:::anim{component="function-plot"}
range: { x: [0.8, 14], y: [-1.2, 0.3] }
functions:
  - expr: "3/(8*(7.522*(M/1.7466)^(1/3)/x)^3)*((7.522*(M/1.7466)^(1/3)/x)*(1+2*(7.522*(M/1.7466)^(1/3)/x)^2)*sqrt(1+(7.522*(M/1.7466)^(1/3)/x)^2)-asinh(7.522*(M/1.7466)^(1/3)/x))-1-0.75*(M/1.7466)^(2/3)*(7.522*(M/1.7466)^(1/3)/x)"
    label: |
      用相对论的能量
  - expr: "0.3*(7.522*(M/1.7466)^(1/3)/x)^2-0.75*(M/1.7466)^(2/3)*(7.522*(M/1.7466)^(1/3)/x)"
    label: |
      一直用非相对论的式子
sliders:
  - name: M
    min: 0.3
    max: 2
    step: 0.05
    default: 0.8
    label: |
      质量$M$（以太阳的质量为单位）
:::

均匀球的总能量怎样随半径变。横轴（图上写作 x）是半径，以千千米为单位。纵轴（图上写作 y）是总能量除以电子的个数，静能不算，以$m_{\mathrm e}c^2$为单位。

把滑块从小往大拖。非相对论的那条，左边总会翘起来，谷底一直都在。相对论的那条，谷底往左移，越来越深。滑块过了 1.75，左边不再翘起来，谷底没有了，曲线朝着左下一路掉下去。

## 例题

### 例 1　天狼星 B 该有多大

天狼星 B 的质量是$1.02M_\odot$。照均匀球的模型，它的半径是多少？先把电子当作慢的，再用相对论的能量。和量出来的$5.6\times10^3\,\mathrm{km}$比，差在哪里？

**为什么想到这么做**：总能量最低的地方就是半径。慢的一种有现成的式子。快的一种没有简单的式子，就把总能量对一串半径算出来，挑最低的。

**推导**：${M=2.03\times10^{30}\,\mathrm{kg}}$，${N_{\mathrm e}=6.11\times10^{56}}$。[半径的定理](lesson:physics.thermal-physics.white-dwarfs#thm-white-dwarf-radius)里的两个系数是

$$
A\approx5.94\times10^{56}\,\mathrm{J\cdot m^2},\qquad B\approx1.65\times10^{50}\,\mathrm{J\cdot m} .
$$

所以

$$
R=\frac{2A}B\approx7.2\times10^6\,\mathrm m=7.2\times10^3\,\mathrm{km} .
$$

量级对了，可是比量出来的大近三成。照这个半径算，$\frac{\hbar k_{\mathrm F}}{m_{\mathrm e}c}$约是 0.87，电子一点也不慢，这个式子用错了地方。

改用相对论的能量。总能量$E$里，电子的一份是讲解里$U_0$的积分，减掉静能，用电脑算。引力的一份仍是$-\frac BR$。再除以电子的个数，就是平均每个电子分到多少：

| $R$（$10^3\,\mathrm{km}$） | 4.0 | 4.5 | 5.0 | 5.5 | 6.0 | 7.2 |
| --- | --- | --- | --- | --- | --- | --- |
| $\frac E{N_{\mathrm e}m_{\mathrm e}c^2}$ | $-0.263$ | $-0.270$ | $-0.271$ | $-0.270$ | $-0.266$ | $-0.253$ |

最低在$5.0\times10^3\,\mathrm{km}$附近，算细一点是$4.97\times10^3\,\mathrm{km}$。

比起$7.2$，它小了三成。电子快了以后没有原来那么硬，引力就把星压得更小。

现在又比量出来的小了一成多，这是密度均匀带来的。照真实的密度分布重算，得约$5.57\times10^3\,\mathrm{km}$，和量出来的合得上。

所以两样改正都少不了，而且方向相反。只改密度的分布，电子仍当作慢的，会算出约$8.8\times10^3\,\mathrm{km}$，比什么都不改还差。

### 例 2　上限有多重

算出均匀球的:term[钱德拉塞卡极限]{id="physics.thermal-physics.chandrasekhar-limit"}，以太阳的质量为单位。照真实的密度分布算出的上限是$1.46M_\odot$，它为什么比均匀球的小？

**为什么想到这么做**：式子里没有任何一颗星的数据，直接代常量。第二问不必重算，比较能量的高低就行。

**推导**：先算

$$
\frac{\hbar c}G=\frac{1.0546\times10^{-34}\times2.998\times10^8}{6.674\times10^{-11}}\,\mathrm{kg^2}\approx4.737\times10^{-16}\,\mathrm{kg^2} ,
$$

它的$\frac32$次方约是$1.031\times10^{-23}\,\mathrm{kg^3}$。核子的质量多取一位，${2m_{\mathrm u}\approx3.321\times10^{-27}\,\mathrm{kg}}$。系数$\frac{15\sqrt{5\pi}}{16}$约是 3.716。所以

$$
M_{\mathrm{Ch}}\approx3.716\times\frac{1.031\times10^{-23}}{(3.321\times10^{-27})^2}\,\mathrm{kg}\approx3.474\times10^{30}\,\mathrm{kg}\approx1.75M_\odot .
$$

三个到处都一样的常量，加上一个核子的质量，拼出来的竟是一颗恒星那么重的东西。它约合$2\times10^{57}$个核子。

第二问只改密度的分布，别的省略照旧。均匀只是物质许多种摆法里的一种。让密度自己去调，总能量能降到的最低处只会更低，不会更高。

所以均匀的球已经能无限降下去的质量，密度自己去调时也能，总能量没有最低处。半路上也没有别的停得住的地方，这里不证。这样算出的上限就不会比 1.75 高，它果然低一些。

这个 1.46，书上常写成 1.44，或者约 1.4。零头不同，是因为核子的质量取得略有出入，有的还计入了静电和广义相对论的小修正。

1930 年，斯托纳（Edmund Stoner）用均匀的球算出过这样的上限。同一年夏天，十九岁的钱德拉塞卡（Subrahmanyan Chandrasekhar）坐船从印度去英国读书，在船上独自想到了上限。密度由里往外怎样变，电子不快不慢时又怎样，这些都算周全的结果，他后来几年才给出。

## 常见误区

- 「两个电子不能占同一个状态，所以压到头总有压不动的时候。」

  泡利不相容原理（Pauli exclusion principle）只说不能占同一个状态，没有说不能再压。压小了，每个状态的波长跟着变短，照样一个状态放一个。代价是能量变高，涨得够不够快，要和引力比。电子接近光速以后，它和引力涨得一样快，星太重就撑不住了。
- 「比 1.4 倍太阳质量重的星，都要塌掉。」

  天狼星自己就约有两倍太阳质量，好好地亮着。上限管的是冷下来、只靠电子撑着的星。还在烧的星靠热的气体撑着，不受它管。这样的星老了以后，多半还要吹掉大半的外层，留下的芯常常比上限轻，照样成为:term[白矮星]{id="physics.thermal-physics.white-dwarf"}。
