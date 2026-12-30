---
id: physics.astrophysics.stellar-evolution
title: |
  恒星的老年
goal: |
  会由星团的断口读出年龄，说明氢烧完以后星为什么又胀又红，并说出轻的星和重的星各走到哪里。
prerequisites: [physics.astrophysics.stellar-fusion, physics.astrophysics.stellar-convection, physics.thermal-physics.white-dwarfs]
minutes: 118
summary: |
  断口报出星团的年龄；轻的星剩下白矮星，重的烧到铁核。
status: reviewed
---

## 这一节要回答的问题

一个星团（star cluster）里的星，差不多是同一天出生的。把杜鹃座 47（47 Tucanae）的星一颗颗画到:term[赫罗图]{id="physics.astrophysics.hertzsprung-russell-diagram"}（Hertzsprung–Russell diagram）上。:term[主序]{id="physics.astrophysics.main-sequence"}（main sequence）从右下往左上走，走到太阳旁边就断了。再往上，又热又亮的那一长截几乎全空着，像给剪刀剪掉了。

断口旁边拐出另一条路，通到右上角，那里是一群又大又红的星。昴星团（Pleiades）也有断口，位置却高得多。

剪掉的星去了哪里？剪在哪里，又是谁定的？

## 讲解

### 剪在哪里，看年纪

越重的星越短命。一颗星靠氢能亮${t=\frac{qX\eta M}L}$，见[能亮多久](lesson:physics.astrophysics.mass-luminosity#thm-stellar-lifetime)。$M$是质量，$L$是:term[光度]{id="physics.astrophysics.luminosity"}（luminosity），$q$是烧得到的那一份占几成。

同一个星团的星，成分一样，每千克氢放的热$\eta$也一样，要比的只有$q$和$\frac ML$。从太阳到角宿一，质量大到十一倍，光度的次方平均约是 4，所以$\frac ML$大致按$M^{-3}$降。

$q$却在涨。太阳只烧得到一成多的氢。重的星[中间在翻滚](lesson:physics.astrophysics.stellar-convection#def-convection-zone)，烧得到两三成。补回这一点，寿命大致按$M^{-2.5}$降。

::anchor{id="def-turnoff"}
一个星团的:term[赫罗图]{id="physics.astrophysics.hertzsprung-russell-diagram"}上，:term[主序]{id="physics.astrophysics.main-sequence"}又热又亮的一头断在哪里，那里就叫作主序断口（main-sequence turnoff），下面简称断口。

读法：断口以下的星还在烧中间的氢，断口上的那几颗正好烧完。

边界情况：很年轻的星团，最重的星也还没有烧完，就没有断口。断口上面偶尔有几颗又蓝又亮的，多半是两颗星并成的，见[星团怎样老去](lesson:physics.astrophysics.cluster-relaxation)第 4 题。

::anchor{id="thm-turnoff-clock"}
**定理（断口是一只钟）**　星团里的星同一天出生，成分相同，生下来以后没有并过，也没有从别处接过气体。质量越大，中间的氢烧完得越早。那么断口上的星，烧氢的寿命就等于星团的年龄。成分和太阳相近，断口上的星重$M$，在太阳的一倍到十倍之间时，年龄粗略是${t\approx10^{10}\,\text{年}\times\Bigl(\frac M{M_\odot}\Bigr)^{-2.5}}$。

:::proof
**证明**：寿命比年龄短的，已经离开了主序，它们都比断口上的重。寿命比年龄长的还留着，它们都轻。两边一夹，断口上的寿命只能等于年龄。

次方$-2.5$是上面由光度和烧得到的份额估的。系数由太阳定：质量是$M_\odot$，寿命约一百亿年。
:::

读法：不必知道一颗星怎样变老。看这一班人里谁刚好退休，就知道这一班几岁。

这个比例有多粗？拿细算的恒星模型来比。用的是 2000 年赫尔利（Jarrod Hurley）等人拟合好的式子，成分和太阳一样。从生下来算到走完往右的那一段、开始往上爬为止，比烧完中间的氢晚百分之几：

| 质量（太阳） | 照比例 | 细算 |
| --- | --- | --- |
| $10$ | $3200$万年 | $2400$万年 |
| $5$ | $1.8$亿年 | $1.0$亿年 |
| $2$ | $18$亿年 | $12$亿年 |
| $1$ | $100$亿年 | $116$亿年 |

最多差到一倍七。所以它只管量级，真要定年龄得用细算的模型。

边界情况：重元素少的星，气体透光，漏得快，同样重也死得早。老式的星团正是这样，照比例会算得偏老，见例 1。

### 火灭了，中间剩下一只氦球

断口还留下一个怪处。几亿岁的星团里，断口右边有一段空。左边是:term[主序]{id="physics.astrophysics.main-sequence"}，右边是又大又红的那一群，中间几乎一颗也没有。星总得从左边走到右边，怎么拍不到？

要看星的里面。

太阳那样的星，火在静的中间。氢变成氦，氦就留在原地。中心的氢先烧完，火没了，剩下一只氦球。球外面一层还有氢，也够热，接着烧，叫作壳层燃烧（shell burning）。

氦球自己不发热。没有热要往外送，里面就不会有温差，[热只从热处渗到冷处](lesson:physics.astrophysics.radiative-transfer#thm-radiative-diffusion)。等它安定下来，从里到外一样热，和贴着它的壳层同温。

麻烦来了。它得托住外面所有的气，越往里压强就得越大。里外一样热，压强要大，只有越往里越密这一条路。壳层的氦灰又不断落下来，它越来越重，托得住吗？

::anchor{id="thm-schonberg-chandrasekhar"}
**定理（申贝格-钱德拉塞卡极限，Schönberg–Chandrasekhar limit）**　一颗重$M$的星处在:term[流体静力平衡]{id="physics.astrophysics.hydrostatic-equilibrium"}（hydrostatic equilibrium），中间是重$M_{\mathrm c}$、处处一样热、自己不发热的核。核比整颗星轻得多，和紧贴着它的外壳一样热。核和外壳都是理想气体，粒子的平均质量各是$\bar m_{\text{核}}$和$\bar m_{\text{壳}}$，光压不计。那么核托得住外壳，要求$\frac{M_{\mathrm c}}M$不超过约${0.37\,\Bigl(\frac{\bar m_{\text{壳}}}{\bar m_{\text{核}}}\Bigr)^2}$。

:::proof
**证明思路**：先问核最多托得起多大的压强。核的半径是$R_{\mathrm c}$，温度是$T$，表面的压强是$p_{\mathrm s}$。当作密度均匀，由:term[维里定理]{id="physics.astrophysics.virial-theorem"}（virial theorem）[带表面压强的一版](lesson:physics.astrophysics.virial-theorem#thm-virial-gas)，

$$
4\pi R_{\mathrm c}^3p_{\mathrm s}=\frac{3M_{\mathrm c}\kB T}{\bar m_{\text{核}}}-\frac{3GM_{\mathrm c}^2}{5R_{\mathrm c}} .
$$

右边前一项是热往外推，后一项是自己的重量往里拉。核很大，压强摊薄了。核很小，力气全用来托自己。所以中间有一个最大值，对$R_{\mathrm c}$求导，

$$
p_{\text{最大}}\approx3.1\,\frac{(\kB T)^4}{G^3M_{\mathrm c}^2\,\bar m_{\text{核}}^4} .
$$

外壳要多大的压强？整颗星也是一只气球，${p\sim\frac{GM^2}{R^4}}$，${\kB T\sim\frac{GM\bar m_{\text{壳}}}R}$。消去$R$，是同一个样子，

$$
p_{\text{要}}\sim\frac{(\kB T)^4}{G^3M^2\,\bar m_{\text{壳}}^4} .
$$

两边的$T$约掉了。要${p_{\text{最大}}\ge p_{\text{要}}}$，就是$\frac{M_{\mathrm c}}M$不超过一个数乘上$\bigl(\frac{\bar m_{\text{壳}}}{\bar m_{\text{核}}}\bigr)^2$。这个数要把里外的密度一层层积出来，约是$0.37$，这里当已知。
:::

读法：核越重，托得起的反而越少，因为它先得托住自己。变热也帮不上忙，外壳要的压强跟着一起涨。

代数进去。外壳里平均每个粒子重$0.6$个原子质量单位（atomic mass unit）。氦核里一个氦加两个电子是三个粒子，平均$1.33$个。于是${0.37\times\bigl(\frac{0.6}{1.33}\bigr)^2\approx0.08}$。

1942 年，申贝格（Mário Schönberg）和钱德拉塞卡（Subrahmanyan Chandrasekhar）用当时的模型算出约一成。数都是粗的，记住一成上下就够了。氦核长过这个数，就托不住。

托不住会怎样？核往里缩。理想气体的核有:term[负热容]{id="physics.astrophysics.negative-heat-capacity"}（negative heat capacity），缩了更热，热又往外漏，就接着缩。这一回没有新的火来拦，快慢只看漏热。

五个太阳重的星，在主序上待了一亿年，这一段只要一两百万年。走得这样快，拍照难得碰上，断口右边就空出一段。

边界情况有两头。重的星中间翻滚，氢是一大团一起烧完的，核一露面就超过一成，马上缩。轻的星不照这条定理走，它的核撑得住，靠的不是热，后面单说。

### 里面缩，外面胀

核一缩，外壳反而胀开。这是把平衡、漏光、核反应几条式子放在一起，一步步积出来的结果。天上也真是这样。

::anchor{id="def-red-giant"}
恒星中间的氢烧完以后，外层胀到原来的好几倍到几百倍，表面凉到五千开上下或者更低，看上去发红，这样的星叫作:term[红巨星]{id="physics.astrophysics.red-giant"}（red giant）。

读法：又大又红，是老了的样子。边界情况：:term[红矮星]{id="physics.astrophysics.red-dwarf"}（red dwarf）也红，那是因为轻，它还年轻得很。刚出生、还在往里缩的星也又大又红，它的氢一点没有烧，不算。特别重、特别亮的那些，叫红超巨星（red supergiant）。

「红」好说。:term[光度]{id="physics.astrophysics.luminosity"}、半径、:term[有效温度]{id="physics.astrophysics.effective-temperature"}（effective temperature）有[一条式子](lesson:physics.astrophysics.stellar-spectra#thm-radius-lines)连着，${T\propto L^{1/4}R^{-1/2}}$。

2008 年有人算过太阳的将来。它第一次胀到顶，约有今天的$2700$倍亮。表面到了$1.2$个日地距离，约$258$个太阳半径。于是

$$
T\approx5772\times\frac{2700^{1/4}}{\sqrt{258}}\,\mathrm K\approx2600\,\mathrm K .
$$

亮了两千多倍，摊到六万多倍大的表面上，每平方米反而少，所以凉，所以红。

「胀」却没有一句话的理由。写进书里的说法有好几种，每一种都漏了一块：

- 「核缩的时候放出引力能，把外壳推开了。」外壳只收到热，认不出热从哪里来。这时壳层烧氢放的热，比核缩放的多得多。一团气体云缩成恒星时，也一路放引力能，却是整个一起缩。
- 「壳层烧得更旺，光太亮，把外面撑大了。」重的:term[主序]{id="physics.astrophysics.main-sequence"}星亮得多，也没有胀成这样。五个太阳重的星走这一段时，光度还降了一些，半径照样大到好几倍。
- 「壳层像一面镜子，里面缩，外面就胀。」算出来的星多半是这样。可是这句话说的就是那个现象本身，没有说为什么。

真要算，得同时管住壳层、外壳的漏光和翻滚。几条式子互相牵着，不容易拆成一前一后的因果。

不断有人想把它说圆。1992 年，伦齐尼（Alvio Renzini）等人说，要紧的是外壳凉下来以后更挡光，热憋在里面。2022 年有人造了一个简化的模型，另给一种讲法。2023 年伦齐尼写文章反驳。

到 2026 年底，还没有大家都认的一句话。

所以这里照实说：它会胀，算得出，也看得见。为什么，这一节讲不圆。

### 轻的星：核挤紧了

不到两个太阳重的星，中间又凉又密。氦球没有缩多少，里面的电子就已经挤满了，成了简并费米气体（degenerate Fermi gas）。撑住它的是[简并压](lesson:physics.thermal-physics.white-dwarfs)（degeneracy pressure），不看温度，所以它不怕没有火，也没有一成的坎。

于是肚子里藏着一颗氦做的白矮星（white dwarf）。壳层的灰不断落上去，它一点点变重，[越重越小](lesson:physics.thermal-physics.white-dwarfs#thm-white-dwarf-radius)。这时壳层有多热？

::anchor{id="thm-shell-temperature"}
**定理（壳层多热，看里面的核）**　一颗星中间是重$M_{\mathrm c}$的核，核外一段理想气体很稀，自己的质量和光压不计，粒子的平均质量是$\bar m$。这段气体处在:term[流体静力平衡]{id="physics.astrophysics.hydrostatic-equilibrium"}，热全靠光送，:term[不透明度]{id="physics.astrophysics.opacity"}（opacity）和每秒穿过的能量处处一样。往外走，压强和温度都降到和里面比可以不计。那么离中心$r$处${T=\frac{G\bar mM_{\mathrm c}}{4\kB r}}$。

:::proof
**证明**：由:term[辐射扩散]{id="physics.astrophysics.radiative-diffusion"}（radiative diffusion）和静力平衡，

$$
\dv{}{r}\Bigl(\tfrac13aT^4\Bigr)=-\frac{\kappa\rho L}{4\pi cr^2},\qquad\dv pr=-\frac{GM_{\mathrm c}\rho}{r^2} .
$$

两式相除，右边只剩常数。外头两样都近乎零，所以$p$和$T^4$成正比，${\dv pr=\frac{4p}T\dv Tr}$。

理想气体的${\frac pT=\frac{\rho\kB}{\bar m}}$，代进后一式，

$$
\frac{4\kB}{\bar m}\dv Tr=-\frac{GM_{\mathrm c}}{r^2} .
$$

从外头往里积分就是。
:::

读法：外壳有多重、胀得多大，式子里都没有。壳层只认里面那颗核。

模型里，壳层一直停在约$0.03$个太阳半径处，也就是$2\times10^7$米。核长到$0.2$个太阳重，壳层是$2400$万开。长到$0.47$个，是$5600$万开。取的是${\bar m=0.6}$个原子质量单位。

壳层热，烧得就快。它靠的是:term[碳氮氧循环]{id="physics.astrophysics.cno-cycle"}（CNO cycle），墙高，[特别怕冷](lesson:physics.astrophysics.stellar-fusion#thm-temperature-exponent)。热一成，就快到原来的三到五倍。

模型里，核重一倍，:term[光度]{id="physics.astrophysics.luminosity"}大到几十倍。所以:term[红巨星]{id="physics.astrophysics.red-giant"}越走越亮，核越长越快，最后一段走得飞快。

边界情况：外壳更远处是翻滚的，定理管不到。好在那里已经很凉，不影响里面。

氦核里面本来和壳层差不多热。灰不断落下来，把它压紧，又添一截热。细算下来，核长到约$0.47$个太阳重时，里面到了约一亿开。这时，氦也能烧了。

### 三个氦，靠一级正好的台阶

够热了，可是怎么烧？氦-4 撞氦-4，并成的核马上又散开，约$10^{-16}$秒。得有第三个氦核恰好赶到，才并成碳-12。这本来几乎没有指望。

救场的是碳-12 的一个能级，只比三个分开的氦核高一点点，${E\approx379.5\,\mathrm{keV}}$。它是怎样被猜出来的，造出来以后又怎样落下去，见[维格纳-埃卡特定理](lesson:math.representation-theory.wigner-eckart)第 6 题。这里只问，造碳的快慢随温度怎样变。

::anchor{id="thm-triple-alpha"}
**定理（三个氦并成碳，随温度怎样变）**　一团氦气处在热平衡，密度取定，原子核当作理想气体。碳-12 有一个比三个分开的氦核高$E$的能级，三个氦核来回凑成它，绝大多数又散回去，只有很小的、不随温度变的一份真成了碳。那么造碳的快慢正比于$T^{-3}e^{-E/\kB T}$。温度只变一点点时，正比于$T^{E/\kB T-3}$。

:::proof
**证明思路**：几乎每次都散回去，凑和散就近乎平衡，可以照[萨哈方程](lesson:physics.astrophysics.stellar-spectra#thm-saha)（Saha equation）那样算账。一边是三个氦核，一边是一个这样的碳核，化学势（chemical potential）相等。

两边的热波长（thermal wavelength）都正比于$T^{-1/2}$。三个粒子变成一个，留下六次方，也就是$T^{-3}$。能量高出$E$，添上$e^{-E/\kB T}$。取对数，对$\ln T$求导，得$-3+\frac E{\kB T}$。
:::

一亿开时，$\kB T$是$8.62\,\mathrm{keV}$，指数是${44-3=41}$。热百分之一，就快一半。热一成，就快到四十倍。

读法：和[墙越高越怕冷](lesson:physics.astrophysics.stellar-fusion#thm-temperature-exponent)不是一回事。那里靠穿墙，这里墙早不是关口，难的是凑得齐这份能量。$\kB T$只有它的几十分之一，凑得齐的极少，所以差一点温度就差许多。

边界情况：指数随温度降得快。到两亿开，只剩$19$。

### 点着了，却胀不开

[恒星平常会自己调火](lesson:physics.astrophysics.stellar-fusion)：烧快了就胀，一胀就凉。简并的核没有这个本事。压强不看温度，热了不胀，不胀就凉不下来。快慢又按 41 次方涨。

::anchor{id="def-helium-flash"}
恒星的氦核靠电子的简并压撑着，这时氦点着了，越烧越热，越热越快，猛烧一阵，叫作:term[氦闪]{id="physics.astrophysics.helium-flash"}（helium flash）。

读法：火点在一个不会胀的炉子里。猛到什么程度？2012 年有人算一颗$1.3$个太阳重的星，最猛时核里每秒放的能量约是太阳的$2\times10^9$倍。这样猛只有几天。

它怎样停？温度冲到两三亿开，电子不再挤满，压强又认得温度了。着火的那一层胀开，凉下来。

模型里，头一次闪以后多半还有几次小的。前后约两百万年，整个核才全部松开，回到会调火的老样子。

边界情况：再重一些的星，两个多太阳重，核还没有挤满就热到了一亿开。它的氦是平平安安点着的，没有氦闪。

闪过以后，星缩小、变暗，安静地在中心烧氦，约一亿年。碳再抓一个氦，变成氧。最后中间剩下一只碳和氧的球，外面又是两层壳，它再胀一次。

这一回两层壳轮流烧。外层烧氢，氦灰攒在底下，压得够紧了，里层的氦就猛地点着一阵，烧完再攒。攒一回，短的上千年，长的十几万年。它就这样一回回点着，直到外壳快吹光。

氦闪前的一刻有个用处。这类星的核都是约$0.47$个太阳重，壳层只认核。所以这时的:term[光度]{id="physics.astrophysics.luminosity"}也几乎一样，约是太阳的两千多倍。

因此最亮的那几颗:term[红巨星]{id="physics.astrophysics.red-giant"}能当尺子量星系，见[四把尺子的表](lesson:physics.astrophysics.stellar-distances#def-ladder-table)。重元素的多少会叫它差一点，要另外改正。

### 重的星：越烧越急

八到十个太阳以上的星，碳氧球也能缩到够热，把碳点着。碳的灰再缩，再点着，一层套一层，像洋葱。二十五个太阳重的星，一份常引的模型是这样：

| 烧什么 | 剩下 | 每千克放（焦） | 多久 |
| --- | --- | --- | --- |
| 氢 | 氦 | $6.4\times10^{14}$ | 七百万年 |
| 氦 | 碳、氧 | 约$7\times10^{13}$ | 五十万年 |
| 碳 | 氖、镁 | 约$5\times10^{13}$ | 六百年 |
| 氖 | 氧、镁 | 更少 | 约一年 |
| 氧 | 硅、硫 | 约$5\times10^{13}$ | 半年 |
| 硅 | 铁一类 | 约$2\times10^{13}$ | 一天 |

每千克放的热只少到几分之一、几十分之一，时间却短到几十亿分之一。光靠燃料差，说不通。

拿碳算一笔。就算有一个太阳重的碳可烧，共$10^{44}$焦。这颗星的:term[光度]{id="physics.astrophysics.luminosity"}约是太阳的$25$万倍，也就是$9.6\times10^{31}$瓦。

::anchor{id="thm-stage-time"}
**定理（一段能烧多久）**　恒星中间一批燃料一共放出能量$Q$。这一段里，光每秒带走$L$，中微子每秒带走$L_\nu$，两样都取平均，星别处的能量没有多大变化。那么这一段长${t=\frac Q{L+L_\nu}}$。

证明就是记账：放出的都被带走。要是只有光，

$$
t=\frac{10^{44}}{9.6\times10^{31}}\,\mathrm s\approx1\times10^{12}\,\mathrm s ,
$$

约三万年。模型却说六百年。所以带走能量的主要不是光，是光的几十倍的别的东西。

那是中微子（neutrino）。这里当已知：到了五亿开以上，光子会互相撞出电子和正电子（positron）。这两样偶尔湮灭成一对中微子，不受挡，直接从中心飞走。越热造得越多，而且涨得很猛。

读法：从前热要一层层渗出去，外壳像一床被子。现在中心开了一扇直通外面的窗。

丢得越多，核缩得越紧，就越热，中微子又越多。后面的几步就一步比一步急。边界情况：烧氢、烧氦的时候没有这么热，中微子带走的是小头，时间还是由光定。

烧到铁一类就到头了，[再并也放不出能量](lesson:physics.astrophysics.stellar-fusion)。

### 各走到哪里

轻的星，火不够热，停在碳和氧。外壳又松又大，一阵阵往外吹，最后几乎吹光，只剩薄薄一层裹着中间的球。这一层再烧薄，滚烫的球才露出来。球越轻，烧得越慢，热起来也越慢。

::anchor{id="def-planetary-nebula"}
老年的恒星把外壳吹散在四周，中间剩下的核很烫，照得这圈气体发光，叫作:term[行星状星云]{id="physics.astrophysics.planetary-nebula"}（planetary nebula）。

读法：名字里有行星，其实和行星没有关系，只是当年的望远镜里看着圆圆的像。边界情况：气体散光了，或者中间的核凉了，就看不见了，剩下一颗白矮星慢慢凉下去。大质量恒星炸开的碎片也是一团亮气，不算这一种。

| 生下来多重（太阳） | 老了怎样 | 留下什么 |
| --- | --- | --- |
| 不到约$0.5$ | 点不着氦 | 氦的白矮星，今天还没有一颗单独的星走到 |
| 约$0.5$到$2$ | :term[氦闪]{id="physics.astrophysics.helium-flash"} | 碳氧白矮星，多在$0.5$到$0.6$个太阳 |
| 约$2$到$8$ | 安静地点着氦 | 碳氧白矮星，到约$1.1$个太阳 |
| 八到十以上 | 一层层烧到铁 | 铁核，撑不住就塌 |

几条界线都只准到一两成，还看成分。八到十之间，碳点得着，再往后就不一定，究竟怎样还在研究。

八个太阳重的星，凭什么做得成白矮星？[冷的球最多约$1.4$个太阳重](lesson:physics.thermal-physics.white-dwarfs#thm-chandrasekhar)。这是照真实的密度积出来的，细算是[$1.456$个](lesson:physics.astrophysics.eddington-limit#thm-polytrope-mass)。它靠的是舍得丢：大半的质量都吹走了，留下的核轻过这道线。

重的那一头，丢得再多，核也过了线。铁核不发热，只靠电子撑着，硅的灰还在往上落。往下的事见[核坍缩超新星](lesson:physics.astrophysics.core-collapse-supernovae)。

### 谁也没有看着一颗星变老

一颗星的一生，短的也有几百万年。上面这些话凭什么说？

凭许多同岁的星。好比外星人只来地球一天。他看不到谁长大，可是他拍得到满街的人，老的少的都在。

星团更好用。那是同岁的一班，差别几乎只在轻重。重的先走，轻的后走，一张照片就排出了先后。

这张照片里能动手量的有三样。一是颜色和亮度，给出:term[赫罗图]{id="physics.astrophysics.hertzsprung-russell-diagram"}上的位置。二是:term[食双星]{id="physics.astrophysics.eclipsing-binary"}（eclipsing binary），不靠任何模型就称得出断口上的星多重。

三是星震。:term[红巨星]{id="physics.astrophysics.red-giant"}整个在微微地颤，颤得最深的那几种波一直走到核里。2011 年，开普勒卫星（Kepler）看了几百颗红巨星。它们的波，周期一档一档隔开，有一群隔约五十秒，另一群隔一百到三百秒。

前一群只有壳层在烧，后一群中心已经点着了氦。两群在外面看几乎一样。核里有没有火，今天真的听得出来。

## 几何图像

![赫罗图，横轴是有效温度，从左边的 30000 开到右边的 3000 开，竖轴是光度，从太阳的百分之一到一万倍。一条主序从左上斜到右下，上面有四个刻度：10 个太阳重处写 2400 万年，5 个处写 1 亿年，2 个处写 12 亿年，1 个处写 116 亿年。昴星团的断口在 5 到 6 个太阳重处，用一个实心圆点标着。杜鹃座 47 的断口在 0.9 个太阳重处，从那里拐出一条粗线，先向右，再向右上，通到光度两千多倍的地方，标着红巨星](turnoff.svg)

:term[主序]{id="physics.astrophysics.main-sequence"}就是钟面。断口走过哪个刻度，星团就多大岁数。刻度上写的是细算的寿命，成分照太阳。杜鹃座 47 重元素少，寿命短一些，位置也偏一点，图上只画大概。

![赫罗图上太阳的一生，横轴从左边的 120000 开到右边的 2500 开，竖轴从太阳的千分之一到一万倍。从今天的太阳出发，线先略往上，再往右上升到两千七百倍亮，那里标氦闪。然后落回四五十倍亮处，标安静地烧氦，再升到右上，向左横穿到十万开，这一段标吹散外壳，最后往下、往右落，标白矮星](sun-track.svg)

太阳从今天起要走的路。各段走多久差得很远。主序上还有五六十亿年，中心烧氦约一亿年，从右边横穿到左上角只要几千到几万年。线只画大概，:term[氦闪]{id="physics.astrophysics.helium-flash"}以后落回来的一段走得很快，画成虚线。

2008 年算太阳将来的那篇还说，太阳最后吹出的气太少，未必成得了一个像样的:term[行星状星云]{id="physics.astrophysics.planetary-nebula"}。

## 例题

### 例 1　给两个星团看钟

昴星团里最亮的昴宿六（Alcyone）约$6$个太阳重，是由光谱和模型估的，它刚离开:term[主序]{id="physics.astrophysics.main-sequence"}。杜鹃座 47 里有一对:term[食双星]{id="physics.astrophysics.eclipsing-binary"} V69。2010 年称出来，重的一颗是$0.876$个太阳重，半径$1.315$个太阳。轻的一颗是$0.859$个太阳重，半径$1.162$个太阳。

V69 的两颗，凭什么说重的那颗正好在断口上？两个星团各多老？

**为什么想到这么做**：断口上的星是钟的指针，称出它多重，[断口是一只钟](lesson:physics.astrophysics.stellar-evolution#thm-turnoff-clock)就给出年龄。是不是指针，要看它有没有开始胀。

**推导**：主序上，轻重差$2\%$，大小也只差百分之二上下。这一对却差了$13\%$。它们同一天生，重的多烧掉一点，已经胀开了，轻的还没有。所以断口就在这里。

$$
t_{\text{昴}}\approx10^{10}\times6^{-2.5}\,\text{年}\approx1.1\times10^8\,\text{年},
$$

$$
t_{47}\approx10^{10}\times0.876^{-2.5}\,\text{年}\approx1.4\times10^{10}\,\text{年} .
$$

另有不靠断口的办法。很小的星，表面的锂（lithium）烧到了哪一档，也看得出年纪。昴星团 2015 年这样得$1.12$亿年，和这里正好相符。

不过有点运气。细算的模型说，六个太阳重的星只能亮七千万年，昴宿六就显得太年轻。它是不是两颗星并成的，还没有定论。

杜鹃座 47 算得一百四十亿年，比宇宙的一百三十八亿年还老，当然不对。断口上的星不到一个太阳重，已经出了比例管的范围。它的重元素又只有太阳的约五分之一，活得短，道理见[质光关系与恒星的寿命](lesson:physics.astrophysics.mass-luminosity)第 2 题。用合它成分的模型，V69 给出约$113$亿年，误差约九亿年。

最老的星团曾经比宇宙还老，那场官司见[宇宙的膨胀历史](lesson:physics.general-relativity.cosmic-expansion-history)例 1。

**白话**：两个星团，一个一亿岁出头，一个一百多亿岁。凭的只是，谁刚刚开始发胖。

### 例 2　里面炸了，外面怎么不知道

:term[氦闪]{id="physics.astrophysics.helium-flash"}前，氦核重$0.47$个太阳，半径约$1.1\times10^7$米，差不多是一颗白矮星。闪完，当作它胀到$3.5$倍大。要烧掉几成的氦，才付得起这笔账？

[白矮星](lesson:physics.thermal-physics.white-dwarfs)第 7 题里，差不多的一把火把整颗星炸散了。这里为什么没有？

**为什么想到这么做**：核胀开，是把自己从引力里抬出来。抬要花多少，由引力势能（gravitational potential energy）和:term[维里定理]{id="physics.astrophysics.virial-theorem"}算得出。再和氦每千克放的热比。

**推导**：慢电子的球，密度里浓外淡，引力势能约是${-\frac67\cdot\frac{GM^2}R}$，这个系数当已知。${GM^2\approx5.83\times10^{49}}$，所以它约是$-4.5\times10^{42}$焦。

慢电子的压强也是动能密度的三分之二，和单原子气体一样。所以总能量总是势能的一半，外面压着它的那一点不计。半径变成$3.5$倍，

$$
\Delta E=\frac12\times4.5\times10^{42}\times\Bigl(1-\frac1{3.5}\Bigr)\,\mathrm J\approx1.6\times10^{42}\,\mathrm J .
$$

三个氦并成一个碳，放$7.275\,\mathrm{MeV}$，每千克约$5.8\times10^{13}$焦。要烧

$$
\frac{1.6\times10^{42}}{5.8\times10^{13}}\,\mathrm{kg}\approx2.8\times10^{28}\,\mathrm{kg} ,
$$

约占核的$3\%$。模型里分几次烧，一共也就百分之几。

太阳要一亿多年才放得出这些能量。它却几乎全花在把核撑松上。外面还裹着一亿多千米厚的气，漏到星面上的微乎其微。

为什么没有炸散？不是因为绑得紧。把这颗核整个拆散，也只要烧掉约$4\%$的氦。差别在快慢：最猛时每秒放约$8\times10^{35}$焦，就算一直这样猛，攒够撑松它的那一份也要二十多天。

核受了推，重新站稳却只要${\sqrt{\frac{R^3}{GM}}\approx5}$秒。所以它烧一点、胀一点，一路都站得稳。胀开以后，电子不再挤满，压强认得温度，火自己就小了。那颗白矮星里，火快得星来不及胀，才炸开。

**白话**：一颗星肚子里，有几天抵得上十几亿个太阳，外面看还是老样子。力气没有少，全拿去给自己松绑了。

## 常见误区

- 「星老了，燃料快没了，所以越来越暗。」中间的氢烧完以后，太阳会亮到两千多倍。火从中心搬到了壳层，壳层更热，烧得更急。快没油的时候，油门踩得最深。
- 「:term[红巨星]{id="physics.astrophysics.red-giant"}那么大，一定比太阳重得多。」最常见的那些，就是太阳那样的星变的，一路往外吹气，比年轻时还轻一些。外壳稀得很，太阳胀到顶时，平均密度还不到水的千万分之一。
- 「太阳最后会炸掉。」它的氦核点着时是猛，可是没有炸散。碳它点不着，也攒不出铁核。它会吹散外壳，留下一颗约半个太阳重的白矮星。
