# 批次 37 · 凝聚态物理：小节清单的决定稿

2026-12-25 起草、核稿、定稿，待用户过目。新领域 `physics.condensed-matter`「凝聚态物理」。只写了这一份稿子，没有改 `content/`、plan.md、TODO.md、代码，没有碰 `progress/`。

文中约定：

- 和批次 36（`batch-36-quantum-field-theory.md`，量子场论）一起设计。两个领域共用的小节写在那一份里，这里只引，见 4.1。
- 没写领域名的小节是凝聚态的。别的领域写简称：`qm` 量子力学、`tp` 热学统计、`em` 电磁学、`am` 分析力学、`sr` 狭义相对论、`ow` 振动与波、`op` 光学、`rep` 群表示论、`la` 线性代数、`pde` 偏微分方程、`cv` 变分法、`dg` 微分几何、`top` 拓扑、`pr` 概率论、`ode` 常微分方程。
- `小节 pN` 指第 N 题，`#锚点` 指锚点，`小节:行号` 指那一节的 `lesson.md`，行号是 2026-12-25 的。
- 主线每条后面标深浅：**【全】** 给定前置就推得出；**【思路】** 推到看得出为什么，细处不补；**【叙述】** 只说结论，正文写明「这里不推」。
- 题目点子：◇ 历史题，◆ 真情境。易、中、难、思是难度档。
- 数和史实的来源：〔算〕用 node 算过；〔搜〕今天联网只看到搜索结果的摘要；〔原〕打开网页读到；〔记〕自己记得，没有核到。写稿时〔搜〕〔记〕都要再核。
- 层级是页面上的「第 N 层」，用只读脚本试算，落盘时以构建为准。

---

## 批准和补充

用户答复（2026-12-25）：「照推荐全建」。第 6 节两条都照推荐：23 节照建（甲），`spin-glasses` 也加，共 24 节。大纲当天落盘。下面「等用户定」的话是答复以前写的。

2026-12-25 起草、两份核稿、定稿都做完了。**等用户定的有两件**，写在第 6 节：

1. 开不开这个领域，23 个小节 id 照不照下面的建（撤不回）。推荐照建。
2. 要不要再加一节 `spin-glasses`「自旋玻璃与记忆」（撤不回）。推荐加。清单和总分钟里现在没有算它。

用户点头以前，不建目录，不写正文。

写到后面几节时已经变了的（2026-12-25 记）：

- `topological-insulators` 已写完（6194 字、120 分钟），**这个领域 24 节全写完了**：锚点 `def-time-reversal`、`thm-reversed-solution`、`thm-kramers`、`thm-no-backscatter`（禁掉的只是不交出能量的掉头）、`thm-helical-contacts`（一去一回各一条时的接点规矩）、`def-topological-insulator`（不管怎样修边，只要守着时间反演、能隙不关，总有线从下连到上）。3.21 点子 2「要冷到多低才看得见」不对：石墨烯那 42.2 微电子伏是在 1.4 到 4.2 开用微波量到的，靠边导电才要冷到能隙的十分之一。用掉了剪刀、醋酸铜、石墨烯三次估计、藏着的接点、28 毫特、纳米管的奇数条路、砷化铟-锑化镓假的边、只掺一面的半个整数。
- `fractional-quantum-hall` 已写完（6407 字、124 分钟）：锚点 `def-fractional-quantum-hall-effect`、`def-magnetic-length`、`thm-lowest-level`、`thm-two-electrons`、`def-laughlin-wave-function`、`thm-one-third-filling`、`thm-fractional-charge`、`def-quasihole`、`thm-braiding-phase`（平均个数是没有这个准空穴时的）、`def-anyon`。译名全站用「劳克林」。磁场取背着我们，只出现 $x+iy$，和 `integer-quantum-hall` 的图相反，正文写明了。准空穴和准电子成对地造，花能量的是准电子那一头。不加磁场的分数平台只叙述，没有起名。用掉了两根手指和「夸克」、噪声读电荷、石墨烯干涉仪自己跳、只罚一次方的排斥、Tao 和索利斯被放弃的图、贾因绑两份磁通量、普渡的条纹。
- `chern-insulators` 已写完（6329 字、122 分钟）：锚点 `thm-seam-state`、`thm-anomalous-velocity`、`thm-tknn`、`thm-half-integer`、`thm-haldane-model`、`def-chern-insulator`、`def-qah`、`thm-seam-lanes`（只管净条数）。约定 $\vb J=C\frac{e^2}h\uv z\times\vb E$，沿缝走，整数大的一边在右手；霍尔丹模型第二近写 $-t_2$、沿六边形逆时针乘 $e^{i\phi}$，低带在 $0<\phi<\pi$ 是 $+1$。倒放、左右照镜子、绕平面里的轴翻面各使陈数变一次号，在第 3 题。第 8 题说过两个角的路「难撞回来，不是不能」，时间反演护着的由 `topological-insulators` 说清差在哪里。`hall-resistance` 的简介改成管得到不加磁场的情形。用掉了 2013 年的读数、圆膜的五圈缝、霍尔丹的两份磁场、东京的磁针尖、聚乙炔、赤道波、斯密特之争和铁的 751、双层石墨烯的缝、苏黎世摇的激光。
- `unconventional-superconductors` 已写完（6467 字、125 分钟）：锚点 `thm-repulsive-pairing`、`def-d-wave`、`thm-junction-sign`、`thm-half-flux`、`def-pseudogap`、`def-moire`。「d 波超导」「莫尔花样」进术语表。一圈里只有一只弱结时，才有「$2\pi LI_{\mathrm c}/\Phi_0$ 大于 1 才自己有磁通」的门槛（2、10、50 时 0.30、0.45、0.49 份）；三只一样的结没有门槛，是 0.19、0.38、0.47 份。现状写到 2026 年 12 月底，会过时的在讲解第一小节、验消息那一段和第 8 题。用掉了三晶环、转角石墨烯数电子、2023 年的铅磷灰石、热到 1000 开的电阻、三块费米面、减背景之争、1987 年的五种猜法、镧钪氢的几次说法。
- `ginzburg-landau` 已写完（6084 字、117 分钟，正好压线，再动字要重数）：锚点 `def-gl-free-energy`、`thm-gl-equations`、`def-gl-coherence-length`、`def-gl-parameter`（$\kappa=\lambda/\xi$）、`thm-wall-energy`、`def-flux-vortex`、`def-type-ii`、`thm-vortex-flux`（$\Phi_0=\frac h{2e}$，量子霍尔几节的一份是 $\frac he$，要写全）、`thm-lower-critical-field`、`thm-upper-critical-field`、`def-flux-pinning`。「梯度项」进了术语表，定义在 `landau-theory` 的 `def-gradient-energy`。涡旋横穿一次出多少电压没有推；高温超导体里涡旋格子会化开，只说「那要另讲」。用掉了朗道不信涡旋、芯片怕冻进涡旋、阿布里科索夫挑反格子、舒布尼科夫的铅铊合金、利特尔和帕克斯的锡管、$\kappa=\frac1{\sqrt2}$ 的配方、铌三锡和铌钛线、金兹堡和朗道争有效电荷。
- `integer-quantum-hall` 已写完（5863 字、113 分钟）：锚点 `def-hall-resistance`、`def-landau-level`、`def-filling-factor`、`thm-clean-line`（连电子之间的作用也管，分数的平台一样要靠杂质）、`def-localized-extended`、`def-quantum-hall-effect`、`def-edge-state`、`thm-contact-rule`（只管单行道；$V_{j-1}$ 是电子来的上一站，磁场朝着我们时上边往右）、`thm-laughlin-pump`（费米能那里全是局域态）、`thm-both-zero`。没有出现陈数，只说正负号照约定。能量最低的状态不止一个才留得出分数的余地，只说了没有证。第 8 题提示说过晶格里可以有送电子方向相反的扩展态。用掉了改题目的论文、室温的比赛、动剪刀的长条、德拉哈耶的导线、1992 年的圆环、液氦膜看发热、1978 年的图、扩展态往上跑。
- `spin-waves` 已写完（5598 字、108 分钟）：锚点 `def-heisenberg-model`、`thm-fully-aligned`、`thm-one-magnon`、`def-spin-wave`、`thm-bloch-law`、`def-antiferromagnetism`、`thm-antiferromagnetic-wave`、`thm-magnetic-scattering`。反铁磁性、尼尔温度、海森伯模型、磁振子进了表。戈德斯通定理只叙述了，写了「铁磁体一种波、反铁磁体两种」，为什么总在一起留给量子场论的 `spontaneous-symmetry-breaking`。用掉了氧化锰和氧化亚铁的新线、布洛赫的墙、贝特的一对和慕尼黑的两道波前、霍尔丹退稿、尼尔和朗道、明斯特的磁振子凝聚、氧化铕、两根芯子浸液氮。
- `josephson-effect` 已写完（5959 字、115 分钟）：锚点 `def-phase-difference`、`thm-josephson-current`、`def-josephson-junction`、`thm-josephson-voltage`、`def-josephson-effect`、`thm-josephson-energy`、`def-gauge-invariant-phase`、`thm-loop-phase`、`thm-two-junctions`、`def-squid`、`thm-one-junction`、`thm-shapiro-steps`。电流用 $\theta_2-\theta_1$，由右向左为正；有磁场时的相位差是 $\theta_2-\theta_1+\frac{2e}\hbar\int\vb A\cdot\dd\vb l$。第 6 题（2）说过正中间是低谷就一定有的地方反着流，`unconventional-superconductors` 回指。下面 3.16 节点子 4 的「平方」是皮帕德的，不是巴丁的；例 2 的 9.3 吉赫没有来源，查到的是 9.75。用掉了吉埃弗的短路、1967 年的精细结构常数、10 伏的芯片、心跳、巴丁和皮帕德、伯克利的结、戴恩斯和富尔顿。
- 本领域选择题正确字母到这里是 A 8、B 7、C 7、D 8、E 8（写完 18 节）。
- `quantized-vortices` 已写完（6470 字、125 分钟）：锚点 `thm-superfluid-velocity`、`thm-quantized-circulation`、`def-quantized-vortex`、`thm-vortex-energy`（中性的流体，$\ln\frac Ra$ 一路铺到边上；带电的在穿透深度处截断，许给 `ginzburg-landau`）、`thm-vortex-density`、`def-long-range-order`、`thm-phase-power-law`、`def-kt-transition`、`thm-universal-jump`。这里 $\kappa$ 是一份环量 $\frac hm$，`ginzburg-landau` 的 $\kappa$ 是两个长度的比，当场说明；薄膜的超流面密度记作 $\sigma_{\mathrm s}$。一条涡旋横穿过去，两边的相位差少一整圈，`josephson-effect` 可回指。第 5 题用「能量减去 $\Omega$ 乘角动量」求头一条涡旋，下临界场可以对照。用掉了奥斯本的桶、维嫩的细丝、一圈氦量地球自转、涡旋环、赫斯和费尔班克、1979 年的涡旋照片、格勒诺布尔的氢屑、毕晓普和雷皮、斯坦利和卡普兰、船帆座脉冲星（天体物理的稿子要避开）。
- `anderson-localization` 已写完（6754 字、130 分钟，离上限只差 6 个字，别再往里加）：锚点 `thm-ray-stack`、`thm-wave-pair`、`def-typical-transmission`、`thm-log-average`、`thm-almost-every-stack`、`def-localization-length`、`def-anderson-localization`、`def-phase-coherence-length`、`def-conducting-channel`（一条通道已经连自旋的方向一起算，不要再乘 2）、`thm-landauer`（一条通道、绝对零度、两头是大的接触、电压很小；左边接电源的负极，左边电子高出 $eV$）、`def-dimensionless-conductance`、`def-beta-function`、`thm-scaling-argument`、`thm-return-doubling`、`def-weak-localization`。二维没有真的金属，条件是没有磁场、没有自旋-轨道耦合、电子之间不推；有自旋-轨道耦合时正反两圈互相抵消，只说「有例外」，`topological-insulators` 可接。丢相位的除了声子、别的电子，还有磁性杂质。用掉了塑料片和盖玻片、镀镁和镀锂的细管、鲱鱼的银光、费赫尔的自旋、三种平均、砷化镓粉末的官司、1994 年硅片里的二维金属。
- `mott-insulators` 已写完（6399 字、124 分钟）：锚点 `def-hubbard-model`、`def-mott-insulator`、`thm-two-site-hubbard`、`thm-superexchange`、`def-superexchange`、`thm-four-site-ring`、`thm-nagaoka`。有效模型写成 $J\sum\bigl(\frac{\hat{\vb S}_i\cdot\hat{\vb S}_j}{\hbar^2}-\frac14\bigr)$，每对只数一次，$J=\frac{4t^2}U>0$ 是相反的低；单态低 $J$，单独一上一下平均只低 $\frac J2$。反铁磁只用过形容词，由 `spin-waves` 起名进表，进表后这一节要补标。铜氧化镧的 $J$ 是 $0.146\,\mathrm{eV}$（2001 年那篇，10 开）；下面 3.7 节写的 143 是 2010 年另一篇的值。用掉了慕尼黑和美因茨的光格子、因斯布鲁克分不开的一对、代尔夫特的四个量子点、哈佛的磁泡、波恩的吸引原子、三分之十定律和氧化锰 118 开、氧化钴和锇酸钠、海特勒和洪德之争。
- `bcs-theory` 已写完（6042 字、117 分钟，没有拆）：锚点 `thm-cooper-pair`、`def-cooper-pair`、`def-bcs-state`、`thm-gap-equation`、`def-bcs-theory`、`def-superconducting-gap`、`thm-bcs-ratio`、`def-rigidity`。每一对的相位写成 $e^{i\varphi}v$；例 1 的 $\xi_0=\frac{\hbar v_{\mathrm F}}{\pi\Delta}$，`ginzburg-landau` 可回指。没有推两块之间的电流，留给 `josephson-effect`：第 3 题用了一边普通、两边超导时电流升起来的电压，第 6 题（1）说过没有电压时电流成对地过接头。铝的转变温度这里和 `landau-theory` 用 1.18 开，`meissner-effect` 的表是 1.14 开，两个数都有人用，不统一。用掉了汞的同位素、吉埃弗和红外线、爱因斯坦的分子链和 24 段的环、最好的导线不超导、哈佛的铝岛。
- `superfluidity` 已写完（6146 字、119 分钟）：锚点 `def-two-fluid-model`、`def-superfluidity`、`def-elementary-excitation`、`thm-landau-criterion`、`def-condensate-wave-function`、`def-gross-pitaevskii`（只管稀薄、几乎全部凝聚的气体，液氦不能照搬）、`thm-bogoliubov-spectrum`、`thm-bogoliubov-transformation`（玻色子，$u^2-w^2=1$）、`def-roton`、`thm-fountain-pressure`、`def-second-sound`。它许诺给 `quantized-vortices`：涡旋的能量和动量之比小得多所以先冒出来（没有推、没有给数），管子粗细会改临界速度；速度等于 $\frac\hbar m\nabla\theta$ 也没有推。氦-3 结对和电子相近，许给 `bcs-theory`。用掉了葫芦形的杯子和爬行的膜、五十片铝片、航天飞机的泵、激光搅钠、锂-7 的珠子、第二声之争、固态氦、兰开斯特的离子、魏茨曼的铷。
- `pn-junction` 已写完（6149 字、119 分钟）：锚点 `def-conduction-valence`、`def-fermi-level`（只对平衡态下定义）、`thm-carrier-density`、`def-intrinsic-density`、`def-doping`、`def-majority-minority`、`def-pn-junction`、`thm-built-in-potential`、`def-diffusion-length`、`thm-diode-equation`、`def-open-circuit-voltage`、`def-field-effect-transistor`、`def-inversion-layer`、`thm-subthreshold-limit`。`integer-quantum-hall` 引二维电子用 `def-inversion-layer`；砷化镓异质结里的二维电子不是反型层，`fractional-quantum-hall` 别叫错。用掉了奥尔的裂缝、富勒、当温度计的二极管、登纳德、肖克利 1945 年的失败和巴丁的表面态、布里渊的二极管、230% 的发光二极管、夏夫的锗楔。
- `real-space-renormalization` 已写完（5603 字、108 分钟）：锚点 `def-critical-exponent`、`def-percolation`、`def-percolation-threshold`、`def-renormalization-group`、`def-rg-fixed-point`、`def-rg-flow`、`thm-fixed-point-exponent`（只管一个数、推人的不动点）、`thm-chain-decimation`、`def-bond-moving`、`def-relevant-irrelevant`、`def-universality`。这里的流是一步一步往大处看：`anderson-localization` 写成连续地变时说一句两种写法的关系，没有推人的不动点就没有界线；`asymptotic-freedom` 往高能走，方向相反，写一句。液氦的关联长度、薄了就不像一大罐在第 4 题，航天飞机上的液氦热容在第 8 题，`quantized-vortices` 避开。
- `berry-phase` 已写完（6070 字、117 分钟）：锚点 `thm-real-sign`、`thm-adiabatic`、`def-adiabatic-approximation`、`thm-berry-phase`、`def-berry-phase`、`def-berry-curvature`、`thm-curvature-formula`、`thm-patch-phase`、`thm-spin-half-phase`、`def-chern-number`、`thm-chern-integer`。约定 $\gamma=i\oint\braket{u}{\nabla u}\cdot\dd\vb R$，$\boldsymbol\Omega=\nabla\times\boldsymbol{\mathcal A}$，$C=\frac1{2\pi}\iint\Omega$；朝着 $\vb R$ 的一级 $C=-1$，低的一级 $+1$。石墨烯加 $m\hat\sigma_z$，低的一带在 $\vb K$ 是 $-\frac m{2E^3}$，在 $-\vb K$ 是 $+\frac m{2E^3}$，两处抵消。贝里相位进昂萨格的常数时，正负号按面对磁场的逆时针算。曲率在 $\vb k$、$-\vb k$ 相反或相同没有说，留给 `chern-insulators` 第 1 题；数格点求陈数在第 6 题用掉了；外尔点只在第 8 题参考解答里有名字。
- `electrical-resistivity` 已写完（5950 字、115 分钟）：锚点 `def-relaxation-time`、`thm-shifted-sphere`、`def-electron-mean-free-path`、`thm-thomas-fermi-screening`、`thm-no-empty-states`、`def-quasiparticle`、`thm-high-temperature-resistivity`、`thm-low-temperature-resistivity`、`thm-matthiessens-rule`、`def-residual-resistivity`。准粒子从费米能量起，`superfluidity`、`bcs-theory` 用别的激发时要说能量从哪里量起；平均自由程是定向动量丢掉大半的路程，没有说过相位，`anderson-localization` 自己说；$\frac\hbar{\kB T}$ 的比较只在第 8 题（3）用过。用掉了塞库拉的铜丝、1907 年的金丝、马西森 1864 年的表、铁铬叠层和读头、电阻最低点和近藤、古尔日的细丝、开尔文和昂内斯的两种猜法、铈铝三。
- `fermi-surfaces` 已写完（5897 字、114 分钟）：锚点 `def-crystal-fermi-surface`、`thm-fermi-volume`、`thm-two-orbits`、`def-closed-orbit`、`thm-cyclotron-period`、`def-cyclotron-mass`、`thm-onsager`（条件是中心对称、晶体自己没有磁性，去掉哪一条 $\gamma$ 都会变，`berry-phase`、`chern-insulators` 从这里接）、`def-quantum-oscillations`、`thm-oscillation-period`。第 4 题解答推出石墨烯的 $v\sqrt{2ne\hbar B}$，`integer-quantum-hall` 可引，那个负号的来历许诺给 `berry-phase`；第 3 题用掉了铜氧化物的 530 T、1.9%、四个小圈对不上，`unconventional-superconductors` 只引。用掉了铀化合物里的铜线圈、间隔变 4 倍、朗道和舍恩伯格、镁的磁击穿、利夫希茨听形状、六硼化钐。
- `phonons` 已写完（6755 字，离上限只差 5 个字，别再往里加）：锚点 `thm-diatomic-chain`、`def-acoustic-optical`、`thm-branch-count`、`thm-lattice-oscillators`、`def-phonon`、`thm-mean-square-displacement`、`thm-kicked-oscillator`、`def-recoil-energy`、`thm-recoilless`、`def-mossbauer-effect`、`thm-debye-waller`、`def-debye-waller-factor`、`thm-one-phonon`、`def-crystal-momentum`、`def-umklapp`。高温时抖动和 $T$ 成正比、和原子轻重无关，`electrical-resistivity` 正好用来讲电阻和 $T$ 成正比；翻转过程那里只叙述。二维按对数发散、石墨烯没有推翻佩尔斯和朗道，在它第 5 题说过，`quantized-vortices` 第 4 题避开；固态氦的抖动在第 4 题，`superfluidity` 回指。用掉了因斯布鲁克的离子、马德隆、林德曼、能斯特 1913 年的零点能、提纯的金刚石和硅、拉曼和玻恩之争。
- `tight-binding` 已写完（6237 字）：锚点 `def-tight-binding`、`thm-bloch-lattice`、`thm-one-atom-band`、`thm-honeycomb-bands`、`thm-dirac-points`、`def-dirac-point`、`thm-dirac-cone`、`thm-sublattice-gap`。$\vb K=\frac13(\vb b_1-\vb b_2)$ 在右下方的角，附近 $f$ 正比于 $q_x+iq_y$，后面算陈数时正负号照这个接。它许诺：方格子填一半「对面两条边整条平移能叠上、最容易站不稳」归 `mott-insulators`；弄坏取共轭开的隙归 `chern-insulators`；自旋轨道的缝约十万分之几 eV 归 `topological-insulators`；转一整圈的相位归 `berry-phase`。`fermi-surfaces` 可直接引方格子的斜正方形、鞍点和例 2 的 $n=\frac{q^2}\pi$。用掉了一氧化碳分子拼的蜂窝、笼目格子、1998 年荷兰的碳管、217.5 nm 的星光、一紧一松的原子链（两头的零能态，`topological-insulators` 回指）、派尔斯的一维金属、苏黎世 2012 年的激光蜂窝、华莱士和双层石墨烯。
- `spin-glasses` 已写完（5861 字）：锚点 `def-frustration`、`thm-frustration`、`def-spin-glass`、`def-overlap`、`def-sk-model`、`def-hopfield-network`、`thm-one-pattern`、`thm-energy-descent`、`thm-crosstalk`。那里 $J$ 为正是拉齐，海森伯模型反过来，引用时写一句。用掉了坎内拉和迈多什的尖峰、万尼尔的三角格子、六国同盟、做梦猜想、宴会分两桌。
- `crystal-diffraction` 已写完：倒格子一律 $\vb a_i\cdot\vb b_j=2\pi\delta_{ij}$，相位写 $e^{-i\vb q\cdot\vb r}$，${\vb q=\vb k-\vb k_0}$。锚点 `def-lattice`（蜂窝不是点阵、一格两个碳原子已讲）、`thm-lattice-sum`、`def-reciprocal-lattice`、`thm-laue-condition`、`thm-bragg`、`def-structure-factor`、`def-brillouin-zone`、`thm-zone-boundary`。它把「抖动会不会把斑点抖糊」许诺给 `phonons`。用掉了赫尔的铁粉、费米的石墨滤中子、氯化钾、比尔登和密立根、准晶、鲍林和帕特森、劳厄和布拉格的硫化锌、火星土、手机屏。
- `landau-theory` 已写完：锚点 `def-order-parameter`、`def-spontaneous-symmetry-breaking`、`def-landau-free-energy`、`thm-landau-continuous`、`thm-cubic-jump`、`def-gradient-energy`、`thm-correlation-function`、`def-correlation-length`、`thm-ginzburg-criterion`。冷的一侧关联长度变短只对只能朝上朝下的成立，方向的起伏按 $\frac1r$ 变小，后面讲超流、磁铁、希格斯时别说反。用掉了液晶、临界乳光、铝和液氦的热容、体心立方的三角形、居里、一层氦。
- `meissner-effect` 已写完：锚点 `def-perfect-conductor`、`def-meissner-effect`、`def-critical-field`、`thm-condensation-energy`、`thm-latent-heat`、`def-london-equation`、`thm-penetration`。用掉了两根圆柱之间的线圈、昂内斯的铅线、旧表里锡的一行、转动的铌球（引力探测器 B）、水银薄膜、伦敦兄弟的电的一半、悬浮的磁铁。

写稿子的会话定的（能撤，不同意直接改）：

- `topological-insulators` 拆成两节，多一个 id `chern-insulators`。两份核稿都说现在就拆。
- 三节补了前置：`fermi-surfaces` 加 `qm.wkb-approximation`，`electrical-resistivity` 加 `em.poisson-equation`，`bcs-theory` 加 `qm.tunneling`。不补的话，正文里说「推全」的几处推不出来。
- 换掉、改写三十来处题目和例题：有的答案已经被本节的讲解说掉，有的只是一步代公式，有的和旧节撞了。逐条见第 7 节。
- 核稿指出的错都改了（食盐里的弹簧、转罐子的转速、铝的涨落、一处证不出的题），也在第 7 节。
- 换掉 5 个开头，不再一上来就是「某年某人」。
- 段三的名字由「互相排斥，排出次序」改成「一起排队，一起散掉」：液晶、渗流里一个电子也没有。
- `bcs-theory` 最容易写过 130 分钟。先照一节写，守 130。真超了再来问，拆的地方已经想好（第 3.15 节）。
- 克拉默斯-克勒尼希关系、一般的线性响应，两个领域这一批都不讲。以后要补，就在 `em.dispersion` 后面单开一节。

---

## 0. 一页摘要

- **23 节，约 2784 分钟，46.4 小时。** 每节 108 到 130 分钟，分 7 波写。第 27 到 44 层。
- 另外要借共用的一节 `qm.second-quantization`「产生与湮灭算符」，它在批次 36 里。第一、二波的 8 节都不等它，可以先动手。
- 一条线走到底：先看见晶体；再看电子在里面怎样走；许多东西怎样一起排队、又怎样一起散掉；换一种排法，就不带阻力地流；弄脏了，反而量出更准的整数；最后是还没有答案的。
- 每节先写好了 4 到 6 个题目点子，一共 113 个，历史题 82 个，每节至少 3 个。

| 段 | 节 | 这一段讲什么 |
| --- | --- | --- |
| 一　晶体怎样被看见 | 2 | 没有人见过原子排队，怎么知道它们这样排、这样抖？衍射、声子 |
| 二　电子在晶体里怎样走 | 4 | 同样是电子，为什么有的材料当导线，有的当开关？能带、费米面、电阻、晶体管 |
| 三　一起排队，一起散掉 | 4 | 许多东西怎样一起排成次序，又怎样一起散掉？磁性、液晶、临界点、重整化群 |
| 四　不带阻力地流 | 6 | 为什么有的东西流起来就不停？超流、超导 |
| 五　越脏越准：拓扑 | 6 | 一块脏样品，凭什么量得出准到十亿分之一的整数？量子霍尔、贝里相位、拓扑绝缘体 |
| 六　还没有答案 | 1 | 高温超导、转角石墨烯，哪些事到今天也没有人懂？ |

最精彩的五个悬念：

1. 一块绝缘的磁体，拿走一个电子，剩下的全朝了一个方向。四格的小环就算得出来，2020 年真的做出来了（`mott-insulators`）。
2. 阿布里科索夫把涡旋的格子排错了。两个指数级数各加三项，差 $2\%$，读者自己抓得到（`ginzburg-landau`）。
3. 透明片叠得够多会变成镜子。照光线算，100 张还透 $10\%$；照波算，只透万分之二（`anderson-localization`）。
4. 量子霍尔的平台非有杂质不可。样品要是完美的，一个平台也没有，两行就证得出（`integer-quantum-hall`）。
5. 赤道上有两种波只往东送能量，道理和拓扑绝缘体的边一样（`chern-insulators`）。

**从哪里进都行。** 它有五个门，都不用等别的新节：

- `landau-theory`：学完热学就能读，不要量子力学。后面接着就是 `real-space-renormalization`。
- `crystal-diffraction`：学完玻恩近似。
- `meissner-effect`、`berry-phase`：学完阿哈罗诺夫-玻姆效应，后一节还要自旋进动。
- `pn-junction`：学完布洛赫电子和量子统计。

最深的一条链是 7 节：`crystal-diffraction`、`phonons`、`electrical-resistivity`、`anderson-localization`、`integer-quantum-hall`、`chern-insulators`、`topological-insulators`。

---

## 1. 写哪几节

### 1.1 总表

「波」是写稿的先后，同一波互不为前置。

| # | 段 | id | 标题 | 层 | 分钟 | 波 | 新概念 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 一 | `crystal-diffraction` | 晶体衍射与倒格子 | 35 | 120 | 1 | 倒格子；结构因子 |
| 2 | 一 | `phonons` | 晶格振动与声子 | 36 | 122 | 2 | 声子；光学支 |
| 3 | 二 | `tight-binding` | 紧束缚近似与石墨烯 | 40 | 120 | 2 | 紧束缚；狄拉克点 |
| 4 | 二 | `fermi-surfaces` | 费米面与量子振荡 | 41 | 118 | 3 | 量子振荡 |
| 5 | 二 | `electrical-resistivity` | 金属的电阻与准粒子 | 40 | 128 | 3 | 准粒子；弛豫时间 |
| 6 | 二 | `pn-junction` | 掺杂、pn 结与晶体管 | 40 | 128 | 1 | 掺杂；pn 结 |
| 7 | 三 | `mott-insulators` | 莫特绝缘体与哈伯德模型 | 41 | 118 | 3 | 哈伯德模型；超交换 |
| 8 | 三 | `spin-waves` | 海森伯模型与自旋波 | 42 | 122 | 4 | 自旋波；反铁磁 |
| 9 | 三 | `landau-theory` | 序参量与朗道理论 | 27 | 122 | 1 | 序参量（带出对称破缺）；关联长度 |
| 10 | 三 | `real-space-renormalization` | 临界点与重整化群 | 28 | 125 | 2 | 临界指数；重整化群的不动点 |
| 11 | 四 | `superfluidity` | 超流 | 40 | 125 | 3 | 临界速度；两种流体 |
| 12 | 四 | `quantized-vortices` | 量子涡旋与二维的相变 | 41 | 115 | 4 | 量子涡旋；涡旋成对散开 |
| 13 | 四 | `meissner-effect` | 迈斯纳效应与伦敦方程 | 36 | 108 | 1 | 迈斯纳效应；伦敦穿透深度 |
| 14 | 四 | `ginzburg-landau` | 金兹堡-朗道理论与磁通涡旋 | 42 | 125 | 5 | 两类超导体；磁通涡旋 |
| 15 | 四 | `bcs-theory` | 库珀对与 BCS 理论 | 40 | 130 | 3 | 库珀对；超导能隙 |
| 16 | 四 | `josephson-effect` | 约瑟夫森效应 | 41 | 118 | 4 | 约瑟夫森结 |
| 17 | 五 | `anderson-localization` | 安德森局域化 | 41 | 120 | 4 | 局域化长度；兰道尔公式 |
| 18 | 五 | `integer-quantum-hall` | 整数量子霍尔效应 | 42 | 125 | 5 | 霍尔平台；边上的状态 |
| 19 | 五 | `berry-phase` | 贝里相位与陈数 | 37 | 120 | 1 | 贝里相位；陈数 |
| 20 | 五 | `chern-insulators` | 陈绝缘体与量子反常霍尔效应 | 43 | 120 | 6 | 陈绝缘体 |
| 21 | 五 | `topological-insulators` | 时间反演与拓扑绝缘体 | 44 | 110 | 7 | 克拉默斯简并；拓扑绝缘体 |
| 22 | 五 | `fractional-quantum-hall` | 分数量子霍尔效应 | 43 | 125 | 6 | 劳克林波函数；任意子 |
| 23 | 六 | `unconventional-superconductors` | 还没有答案的超导 | 42 | 120 | 5 | $d$ 波配对 |

别的词（弛豫时间近似、马西森定则、第二声之类）只加锚点，不当新概念讲。`landau-theory`、`real-space-renormalization` 的概念最多：前一节的「对称破缺」只用三句话带出，后一节的「渗流」是例子，「有关、无关」只加锚点。

写稿的分波：

| 波 | 节 | 这一波分钟 |
| --- | --- | --- |
| 1 | `landau-theory`、`crystal-diffraction`、`meissner-effect`、`berry-phase`、`pn-junction` | 598 |
| 2 | `real-space-renormalization`、`phonons`、`tight-binding` | 367 |
| 3 | `electrical-resistivity`、`superfluidity`、`bcs-theory`、`fermi-surfaces`、`mott-insulators` | 619 |
| 4 | `quantized-vortices`、`josephson-effect`、`anderson-localization`、`spin-waves` | 475 |
| 5 | `ginzburg-landau`、`integer-quantum-hall`、`unconventional-superconductors` | 370 |
| 6 | `chern-insulators`、`fractional-quantum-hall` | 245 |
| 7 | `topological-insulators` | 110 |

`landau-theory` 要早写：量子场论的 `spontaneous-symmetry-breaking` 拿它当前置。最好讲、可以先写来试味道的是 `anderson-localization` 前半、`mott-insulators`、`josephson-effect`。

### 1.2 为什么是这 23 节

合并的：

- 德鲁德模型不单开。公式、热容、霍尔反号，站里三处讲过了。`electrical-resistivity` 开头把三处毛病摆在一起，接着讲新的：到底谁在挡电子。朗道费米液体也并进这一节，因为「别的电子为什么不挡」正是它的核心。
- 晶体结构、倒格子、X 射线衍射合成一节。对偶基、光栅、形状因子都有了，只差把它们接上。
- 半导体、pn 结、场效应管、发光二极管合成一节，都从同一个 $e^{eV/\kB T}$ 出来。
- 库珀对和 BCS 合成一节。库珀的一页是全节的门。
- 转角石墨烯和高温超导并成最后一节，都属于「还没有答案」。

拆开的：

- 迈斯纳和金兹堡-朗道不合。合起来估 170 分钟以上。
- 超流和涡旋不合。临界速度、准粒子是一件事，环流量子化和二维相变是另一件事。
- 陈绝缘体和拓扑绝缘体不合。原稿是一节，里面有四件新东西：横着走的速度、整数、边、时间反演。核稿估 170 分钟上下。拆开以后，前一节讲「不加磁场的整数」，后一节讲「整数是 0，边上照样导电」。
- 重整化群单开。站里有三处许诺要还，它也是全领域最漂亮的一节之一。

嫌多的话，先推迟 `fermi-surfaces` 和 `spin-waves`：别的节都不以它们为前置，以后补也不用改别的。代价是欠着 `tp.fermi-gas:94`、`em.magnetization:152` 两处许诺。不推荐：这两节的历史题最好。

### 1.3 故意不讲的，以后再加

| 不讲 | 理由 | 以后怎样加 |
| --- | --- | --- |
| 近藤效应 | 对数要三阶微扰，讲透还要重整化。这一批只在 `electrical-resistivity` 摆出三十年的谜，旁白指到量子场论的 `asymptotic-freedom`：都是越冷（离得越远）越强，同一种公式 | `kondo-effect`。这个领域第一个该补的 |
| 线性响应、克拉默斯-克勒尼希、涨落-耗散 | 23 节里没有一节非它不可；量子场论也只用一处，在那里自己证 | `linear-response`，放在 `em.dispersion` 后面。时间因子的正负号要先定 |
| 半导体器件 | 晶体管只讲场效应一种的道理 | `field-effect-transistors`、`solar-cells`、`semiconductor-lasers` |
| 许多粒子的格林函数、松原频率 | 一整套技术，和实验隔得远 | 另开一段，前置量子场论的费曼图 |
| 朗道费米液体的相互作用参数、零声 | 只讲准粒子为什么在 | 接在 `electrical-resistivity` 后 |
| 外尔半金属、拓扑超导、马约拉纳 | 马约拉纳的实验有撤稿、有争议 | 等有公认的实验 |
| 重费米子、电荷密度波、自旋液体、斯格明子 | 各要一节才讲得清 | 单开。`qm.adding-angular-momenta` p6 是阻挫的引子 |
| 自旋电子学 | 巨磁阻已经放进 `electrical-resistivity` 的一道题 | `giant-magnetoresistance` |
| 科斯特利茨-索利斯的重整化、$\epsilon$ 展开、共形场论 | 属于研究生统计力学 | 留给以后的 `statistical-mechanics` |
| 软物质、玻璃、聚合物 | 液晶只当引子 | 要的话另开领域 |
| 空间群、晶体的点群 | 群表示论正在写点群 | 接在群表示论后面 |

---

## 2. 大纲

### 2.1 goal 和前置

「新」指这一批里的，「共」指写在批次 36 里的共用小节。

| 节 | goal | 前置 |
| --- | --- | --- |
| `crystal-diffraction` | 会用倒格子写出晶体衍射的条件，并由斑点或圆环的位置和强弱判断原子怎样排。 | `qm.born-approximation`、`la.dual-space`、`op.diffraction-gratings` |
| `phonons` | 会求两种原子的链的振动频率，把晶格振动数成一份一份的声子，并说明晶体为什么有时能整个接住一次后坐力。 | 新 `crystal-diffraction`；`tp.debye-model`、`am.small-oscillations`、`qm.oscillator-ladder` |
| `tight-binding` | 会由相邻原子之间的跳动写出二维格子的能带，并说明石墨烯的两个带为什么正好在几个点上相碰。 | 新 `crystal-diffraction`；`qm.bloch-electrons` |
| `fermi-surfaces` | 会由磁场里的轨道和量子条件推出振荡的周期，并由周期量出费米面的截面积。 | 新 `tight-binding`；`tp.fermi-gas`、`qm.aharonov-bohm`、`qm.wkb-approximation` |
| `electrical-resistivity` | 会说明低温下电子为什么能走上一毫米不撞，并由杂质、声子和电子互撞推出电阻随温度怎样变。 | 新 `phonons`；`tp.fermi-gas`、`qm.bloch-electrons`、`qm.fermi-golden-rule`、`em.poisson-equation` |
| `pn-junction` | 会由费米能级求载流子的多少和 pn 结两边的电势差，推出二极管的电流公式，并说明场效应晶体管和发光二极管怎样工作。 | `qm.bloch-electrons`、`tp.quantum-statistics`、`tp.density-of-states`、`tp.brownian-motion`、`em.gauss-differential` |
| `mott-insulators` | 会用哈伯德模型说明排斥怎样把该导电的电子卡在原地，并由两个格点算出反铁磁的耦合。 | 新 `tight-binding`；共 `qm.second-quantization`；`qm.degenerate-perturbation` |
| `spin-waves` | 会求海森伯模型里翻转一个自旋的能量，由自旋波推出低温磁化的二分之三次方律，并说明反铁磁怎样被中子看见。 | 新 `mott-insulators`；`tp.bose-einstein-condensation`、`tp.ising-model` |
| `landau-theory` | 会用序参量和对称性写出相变附近的自由能，判断相变是连续的还是跳变的，并求出关联长度。 | `tp.ising-model`、`tp.fluctuations`、`pde.greens-functions`、`pde.fourier-transform`、`cv.multivariable-functionals` |
| `real-space-renormalization` | 会把格子一块一块并起来看，由并块的不动点估算临界点和临界指数，并说明不同的东西为什么有同一个指数。 | 新 `landau-theory`；`tp.van-der-waals` |
| `superfluidity` | 会用朗道判据求出超流能跑多快，说明理想气体的凝聚为什么不是超流，并用两种流体解释喷泉效应。 | 新 `phonons`；共 `qm.second-quantization`；`tp.bose-einstein-condensation` |
| `quantized-vortices` | 会推出超流的环流是一份一份的，算出转动的液氦里有多少条涡旋，并说明薄膜怎样靠涡旋成对散开而失去超流。 | 新 `superfluidity`、`landau-theory` |
| `meissner-effect` | 会分清超导体和只是没有电阻的导体，由临界磁场求出超导省下的能量，并由伦敦方程求磁场钻进多深。 | `qm.aharonov-bohm`、`em.skin-effect`、`tp.phase-transitions` |
| `ginzburg-landau` | 会用复的序参量推出超导的两个长度，由此分出两类超导体，并求磁通涡旋的磁通和上临界磁场。 | 新 `meissner-effect`、`quantized-vortices` |
| `bcs-theory` | 会证明费米海上两个电子只要有一点吸引就会成对，由 BCS 状态求出能隙和转变温度，并说明实验怎样看见能隙。 | 新 `meissner-effect`、`phonons`；共 `qm.second-quantization`；`tp.fermi-gas`、`qm.variational-method`、`qm.tunneling` |
| `josephson-effect` | 会推出两块超导体之间的电流由相位差决定、加上电压就来回振荡，并用它量电压、量磁场。 | 新 `bcs-theory` |
| `anderson-localization` | 会证明一维里再弱的无序也使波传不远，把它和欧姆定律对照，并说明磁场为什么能让脏金属的电阻振荡。 | 新 `electrical-resistivity`、`real-space-renormalization`；`qm.aharonov-bohm` |
| `integer-quantum-hall` | 会由朗道能级求出霍尔电阻的整数值，说明平台为什么非有杂质不可，并用边上的电流解释它为什么这样准。 | 新 `anderson-localization` |
| `berry-phase` | 会求一个状态慢慢绕一圈带回来的相位，用球面上的面积算自旋的情形，并证明整个闭曲面上的总和是整数。 | `qm.aharonov-bohm`、`qm.spin-precession`、`qm.time-dependent-perturbation` |
| `chern-insulators` | 会由能带的贝里曲率求霍尔电导，说明能隙不关、整数就不变，并由此推出两块不同的绝缘体交界处为什么一定导电。 | 新 `integer-quantum-hall`、`berry-phase`、`tight-binding` |
| `topological-insulators` | 会用时间反演说明能级为什么成对、边上的电子为什么撞不回头，并由边上状态的对数是奇是偶，判断一块绝缘体的边导不导电。 | 新 `chern-insulators`；`qm.spin-orbit-coupling` |
| `fractional-quantum-hall` | 会写出劳克林波函数并数出它占满三分之一，推出三分之一的电荷和交换一圈的相位，并说明实验怎样看见它们。 | 新 `integer-quantum-hall`、`berry-phase` |
| `unconventional-superconductors` | 会说出铜氧化物里哪些事已经定了、哪些还在争，用相位的实验判断配对的样子，并会查一条「室温超导」的消息缺了哪几样证据。 | 新 `mott-insulators`、`josephson-effect`、`electrical-resistivity` |

### 2.2 试算

清单在 scratchpad 的 `ph/cmp.json`，和量子场论的 `ph/qft.json` 合起来跑 `graph.mjs`：

- 两份合起来新加 46 节（量子场论 21 节，共用 2 节，凝聚态 23 节），全站 730 节变 776 节。**多余前置 0，环 0，id 重名 0，没有不存在的前置，没有一节过 130 分钟。** 已写小节的层级一节不变。
- 全站最深由第 40 层变第 47 层，那是量子场论的。只加凝聚态和它借的一节，最深第 44 层。
- 两个领域之间只有四条线：`mott-insulators`、`superfluidity`、`bcs-theory` 要共用的 `second-quantization`；量子场论的 `spontaneous-symmetry-breaking` 要这边的 `landau-theory`。所以量子场论的清单不能撇开这一份单独落盘。
- 这份清单里没有后续的 7 节：`fermi-surfaces`、`pn-junction`、`spin-waves`、`ginzburg-landau`、`topological-insulators`、`fractional-quantum-hall`、`unconventional-superconductors`。它们随时可以缓一缓。
- `second-quantization` 的前置照批次 36 的写法（`qm.identical-particles`、`qm.heisenberg-picture`），第 38 层。

读的次序和层级不完全一样。`landau-theory`、`real-space-renormalization` 不要量子力学，层级很低，星图上会排在左边。它们放在段三是照意思排的。

领域文件 `_domain.yaml`：`id: physics.condensed-matter`，标题「凝聚态物理」，`proofPolicy: sketch`。宏从量子力学、热学照抄，不新设。

---

## 3. 每节的内容安排

### 3.0 各节共用

- **一个好故事只派给一处。** 开头只用它提问，不给数；例题和题目分两个题材。讲解推全的那一条，题目不再问。
- **每节落到一个量到的数**，写明和算的差多少。下面每节都有「量到的数」一行。
- **先做最小的一个。** 两格、三个电子、一对 $\vb k$、三点一块。最小的算到底，再说「许多个也这样」。
- **先说反的结果会怎样。** 先算光线叠起来透多少，再算波。先证干净样品没有平台，再请杂质。
- **推不全的，把缺的那一步写成一句话。** 读者能指着它说：这里我是信的，不是推的。
- **开头不要一连串「某年某人」。** 23 个开头里，先给看得见、摸得着的东西，年份放第二句或题目里。
- 写稿时每节要凑够 2 易、2 中、2 难、2 思。下面标了难度，缺哪一档就补哪一档，补的也要有趣，别拿一步代公式的凑数。

### 段一　晶体怎样被看见

### 3.1 `crystal-diffraction` 晶体衍射与倒格子（第 35 层，120 分钟）

- **开头的问题**：火星车往一撮土里打 X 射线，得到几圈环。地球上的人看完说：里面有斜长石、辉石、橄榄石，像夏威夷的火山土。几圈环怎么认得出矿物？（好奇号，2012 年 10 月〔搜〕）
- **讲解主线**：
  1. 先平面，再立体。绿激光穿过一块纱布，墙上是一片方格的亮点。把纱布斜着扯，格子歪了，亮点往反方向歪。读者自己看出「倒」字是什么意思。
  2. 晶体 = 点阵加上每一格里的一组原子。定义点阵、原胞。反例：蜂窝格子不是点阵，每格有两个原子。这给后面的石墨烯留门。
  3. 散射的幅度是电子密度的傅里叶变换（引 `qm.born-approximation#thm-form-factor`）。对全部格点求和，就是三个方向的光栅。**【全】**
  4. 劳厄条件：波矢的改变 $\vb q$ 对每个格矢 $\vb R$ 都满足 ${\vb q\cdot\vb R=2\pi n}$。满足的 $\vb q$ 自己排成一个点阵，叫倒格子，就是对偶基乘 $2\pi$（引 `la.dual-space`，那里没有起名）。**【全】**
  5. 和布拉格的「一层层原子面反射」是同一件事：${2d\sin\theta=n\lambda}$，${d=\frac{2\pi}{|\vb G|}}$。**【全】**
  6. 结构因子：一格里几个原子互相抵消，有些斑点就没了。只推体心缺哪些 **【全】**，面心留给题 5。
  7. 粉末为什么成环，$\sin^2\theta$ 之比是整数之比。**【全】**
  8. 三维的布里渊区：正好满足衍射条件的面围出来的那一块。旁白：电子的能隙也开在这些面上（`qm.band-structure`，不在链上）。
- **例题**：例 1 由氯化钠的环求原子间距，再倒推阿伏伽德罗常量。例 2 火星土的一圈环，层间距 $3.20\,\text{Å}$，合斜长石〔算〕。
- **量到的数**：由铁的环定出体心，算出密度 $7.87\,\mathrm{g/cm^3}$，和称出来的一样。
- **题目点子**：
  1. ◇ 中 **第七圈。** 1916 年，赫尔用铁粉照 X 射线。有人看前六圈，说铁原子排成最简单的立方。七圈的偏转角 $2\theta$ 是 $20.2^\circ$、$28.7^\circ$、$35.4^\circ$、$41.1^\circ$、$46.2^\circ$、$50.9^\circ$、$55.3^\circ$。判一判。答：$\sin^2\theta$ 是 ${1:2:\cdots:7}$，7 不是三个平方数的和，简单立方排除，是体心。第二条路：照简单立方算，密度是 $11.1\,\mathrm{g/cm^3}$，太重〔算〕。史实：他的助手算错，报告说和哪种立方都不合；他后来自己重算，和体心合得很好〔搜，他的回忆〕。
  2. ◇ 中 **食盐有、氯化钾没有的那一圈。** 1913 年布拉格父子看到，(111) 那一圈食盐有，氯化钾没有。X 射线的一半只回指 `la.span-subspaces` p3。主问：换成中子，氯化钾的这一圈回得来吗？答：回得来，约 $20\%$，原子核不看电子数〔算〕。
  3. ◇ 难 **越滤越冷。** 1946 年，费米他们让室温的中子穿过 23 厘米石墨，出来的慢得像二十开以下的气体〔搜〕。石墨是室温的，谁给中子降了温？答：谁也没有降。波长超过 ${2d_{\max}=6.69\,\text{Å}}$ 的，一个衍射条件也满足不了，直穿过去；快的都被打偏了。界线是 $1.83\,\mathrm{meV}$，约 $21$ 开，每秒 $591$ 米。留下的只有千分之二点五〔算〕。
  4. ◆ 易 **数手机的像素。** 关灯，绿激光笔斜照黑屏的手机，墙上出来一片方格的亮点。两米远处，相邻两点隔 $1.9\,\mathrm{cm}$。每英寸多少像素？答：约 $460$〔算〕。屏幕是晶体，墙上是它的倒格子，读者今晚就能做。写明别看反射的光点；有的屏红蓝点排得稀一倍，会多出斑点，正好讲结构因子。
  5. ◇ 中 **劳厄配错了。** 1912 年劳厄把硫化锌当成最简单的立方，斑点对不上，就说 X 射线里只有几种波长。22 岁的布拉格说：波长什么都有，是格子认错了〔搜〕。给几组该有却没看到的斑点，读者判谁对。答：指数有奇有偶的全缺，每个面的中心还有一个原子。
- **难处**：不难，怕散。守住一句话：斑点的位置看点阵，强弱看格子里装了什么。激光照手机只出在题 4，讲解用纱布。

### 3.2 `phonons` 晶格振动与声子（第 36 层，122 分钟）

- **开头的问题**：原子核放出 $\gamma$ 射线，像开枪，要往后退一步，能量就少一点。穆斯堡尔把铱源冷下去，本来等着共振吸收变弱，结果反而变强。有一部分核开了枪却没有退。谁替它接住了？
- **讲解主线**：
  1. 两种原子的一维链：声学支和光学支，中间有一道频率的空档。**【全】** 只有一种原子的链引 `ow.dispersion-relations#thm-chain-dispersion`。
  2. 数一数：每格 $p$ 个原子，三维有 $3p$ 支，其中 3 支是声学的。还上 `tp.debye-model:28` 的「$3N$ 个简正模当已知」。
  3. 每个简正模是一个振子，能量一份一份，一份叫一个声子。**【全】**（简正坐标引 `am.small-oscillations#thm-normal-coordinates`）
  4. 中子撞晶体，少掉的能量正好是一份，动量差一个倒格矢。能量守恒当已知（晶体自己的能量变了，玻恩近似的那条定理不够用），动量那一半由格点求和 **【全】**。「晶体动量」不是动量，只差到倒格矢为止。
  5. 不发声子的机会：一个频率时 ${P_0=e^{-E_R/\hbar\omega}}$，德拜模型在零温是 ${e^{-3E_R/2\kB\Theta}}$。**【全】**，只用振子基态的高斯波函数。这就是衍射斑点变暗的同一个因子。
  6. 非线性一开，声子才互相撞，热才传得有限快。翻转过程 **【叙述】**。
- **例题**：例 1 食盐在红外 $61\,\mu\mathrm m$ 处不透明，反推原子间的弹簧。每个原子两边各一根，光学支在 ${k=0}$ 是 ${\omega^2=2C\bigl(\frac1{m_1}+\frac1{m_2}\bigr)}$，得 ${C\approx11\,\mathrm{N/m}}$〔算〕，和一根软弹簧差不多。例 2 中子画出来的曲线：给入射、出射的能量和偏转角，求一份声子的能量和动量，点到第 1 条的曲线上。1955 年起布罗克豪斯在铝里这样量〔搜，1955、1957 两篇〕，全节只有它是直接看见声子的。
- **量到的数**：铝里三个方向的声子曲线，和照弹簧算的、由 X 射线得的合得很好〔搜〕。
- **题目点子**：
  1. ◇ 难 **会不会抖糊了。** 1912 年，劳厄想用晶体衍射 X 射线，索末菲和维恩都说不行：原子一直在抖，图样早抖糊了〔搜〕。谁对？答：各对一半。证明斑点的位置和宽窄都不变，只是每个乘上 $e^{-\langle(\vb q\cdot\vb u)^2\rangle}$，少掉的光摊成一片底子。
  2. ◇ 中 **铱和铁。** 铱的 $129\,\mathrm{keV}$ 射线，300 开时不后退的只有 $0.3\%$，88 开时 $8\%$；铁-57 的 $14.4\,\mathrm{keV}$ 在室温就有 $82\%$。给两个 $E_R$（$0.047\,\mathrm{eV}$、$0.0020\,\mathrm{eV}$）和两个德拜温度（$420$、$470$ 开），求零温的机会，说出后来为什么人人改用铁。答：$14\%$、$93\%$〔算〕。
  3. ◇ 中 **剩下的那一种光。** 十九世纪末，鲁本斯他们让光在盐晶体上来回反射五次，就得到一种很纯的长波〔记，次数要核〕。只反射，为什么能挑颜色？答：那个频率反射九成，别的只有 $4\%$，五次以后是 $0.59$ 对 $10^{-7}$，差五百多万倍。再由食盐的 $61\,\mu\mathrm m$ 估溴化钾：同样的弹簧，$84\,\mu\mathrm m$〔算〕。
  4. ◇ 思 **掺了百分之一的重碳。** 1990 年前后，有人把金刚石里的碳-13 从 $1.1\%$ 减到约千分之一，室温导热好了五成左右〔搜〕。别的材料这样提纯几乎没用。金刚石特别在哪里？答：它的 $\Theta$ 高，室温算冷，声子自己互撞的那一份冻住了，百分之一的重原子才显得出来。
  5. 难 一条 $N$ 个原子的链，头尾相距的起伏随 $N$ 怎样长？零温 $\ln N$，有温度时正比于 $N$。所以一维没有真正的晶体。给 `quantized-vortices` 铺路。
- **难处**：第 4、5 条容易变成求和号。先算一个振子，讲明白了再说许多个。

### 段二　电子在晶体里怎样走

### 3.3 `tight-binding` 紧束缚近似与石墨烯（第 40 层，120 分钟）

- **开头的问题**：1947 年，加拿大的华莱士在给核反应堆的石墨算账：中子会怎样打坏它〔搜〕。石墨太难，他先只算一层。那时谁也没想到一层能单独拿出来。57 年后真的拿出来了，他算的那条能带照样能用。
- **讲解主线**：
  1. 三维、二维的布洛赫定理，每个方向各用一次。**【全】** 补上 `qm.band-structure` 欠的。
  2. 从原子出发：电子只跳到隔壁，矩阵元 $-t$。一维是 ${E=E_0-2t\cos ka}$（引 `qm.band-structure` p5）。方格子、立方格子 **【全】**。带宽 $2zt$：邻居越多、跳得越快，带越宽。
  3. 方格子填一半，费米线正好是一个斜放的正方形。一句话留给莫特和铜氧化物。
  4. 蜂窝格子每格两个原子，得到二阶矩阵，${E=\pm t\lvert1+e^{i\vb k\cdot\vb a_1}+e^{i\vb k\cdot\vb a_2}\rvert}$。三个长度一样的箭头加起来是 0，只有一种排法（左右各一），所以恰好两个点相碰。**【全】**
  5. 点附近能量是直线，${v=\frac{3ta_{\mathrm{cc}}}{2\hbar}\approx0.9\times10^6\,\mathrm{m/s}}$。**【全】** 还上 `qm.bloch-electrons` p7 当已知的那条式子。
  6. 两个位置换成不同的原子，立刻开隙：${E=\pm\sqrt{\Delta^2+t^2|f|^2}}$。**【全】** 为什么两个一样时碰得这么牢：反转和时间反演合起来，不许对角的那一项。旁白：高台阶挡不住正对着来的电子，量子场论的 `klein-paradox` 有同样的事。
- **例题**：例 1 方格子的带宽和有效质量。例 2 电压一加，石墨烯每平方厘米多出 $10^{12}$ 个电子，费米能量升多少？数点附近的状态（两个点、两种自旋），速度取 $10^6\,\mathrm{m/s}$，得 $0.12\,\mathrm{eV}$，合一千三百多开〔算〕。所以室温下它照样像金属，拿它当开关关不断。
- **量到的数**：2005 年由回旋质量量到的速度约 $10^6\,\mathrm{m/s}$（`qm.bloch-electrons` p7），和算的 $0.9\times10^6$ 差一成。
- **题目点子**：
  1. ◇ 中 **三根一样粗的管子。** 1992 年先有理论说，碳管是金属还是半导体，只看卷的方向〔记〕；六年以后才量到。给 $(10,10)$、$(12,8)$、$(15,4)$ 三根，直径都约 $1.36\,\mathrm{nm}$，哪根导电？答：${n-m}$ 是 3 的倍数才行，只有第一根。另两根有约 $0.55\,\mathrm{eV}$ 的能隙〔算〕。随便卷，三分之一是金属。规则由读者自己从「相碰的点在不在允许的线上」推出，讲解不先说。
  2. ◆ 易 **从铅笔到粉底。** 氮化硼和石墨的结构一样，都是一层层蜂窝。一个黑，一个白得能做化妆品。答：两个位置的原子不同，开隙 $5.9\,\mathrm{eV}$，$210\,\mathrm{nm}$ 以上的光全放过〔算〕。
  3. ◇ 难 **一维的金属站不住。** 派尔斯整理书稿时发现，原子等距的一维链，半满时一定会自己两两靠拢，变成绝缘体。他自己也吃了一惊，还觉得没有什么用〔搜〕。证：开隙省下的能量像 $\delta^2\ln\frac1\delta$，弹性多花的只有 $\delta^2$。省下的除以 $\delta^2$ 依次是 $2.04$、$2.47$、$3.06$、$3.50$（${\delta=0.1}$、$0.05$、$0.02$、$0.01$）〔算〕，越小越大，总是合算。回指 `qm.band-structure` p1 的二氧化钒。
  4. ◇ 难 **拉不断的蜂窝。** 2009 年有人算过：要把石墨烯沿一个方向拉长两成以上，两个相碰的点才并到一起、开出能隙〔搜〕，谁也不敢真拉。2012 年，苏黎世的人用激光拼出一张蜂窝，里面跑的是钾原子，三个方向的跳动随便拧，亲眼看见两个点并掉了〔搜〕。把一个方向的跳动改成 $t'$，拧到什么时候？答：${t'=2t}$，看三根箭头还能不能拼成三角形〔算〕。追问：跳动照 $e^{-3.37(\ell/\ell_0-1)}$ 变小〔记〕，另两根键要长出多少才减半？$20.6\%$，正是那两成。
  5. ◆ 难 **两种拉手。** 一排人两两拉手，松紧相间。紧的那只手从第一个人开始拉，或者从第二个人开始。只有后一种，两头各剩一个人。写成跳动 $t_1$、$t_2$，证明 ${t_1<t_2}$ 时两头各有一个几乎零能的状态，往里每格小 $\frac{t_1}{t_2}$ 倍。20 个原子、比值一半时，能量只有 $0.0007t_2$，别的都在 $0.55t_2$ 以外〔算〕。接题 3，给 `chern-insulators` 铺路。和 `qm.band-structure` p6 的表面态对照：那里要解微分方程，这里数人就行。
- **难处**：二阶矩阵不要直接给。先让读者自己写「A 只能跳到 B」，矩阵自然只有非对角的两格。

### 3.4 `fermi-surfaces` 费米面与量子振荡（第 41 层，118 分钟）

- **开头的问题**：1930 年，莱顿的德哈斯和范阿尔芬慢慢加大磁场，铋的磁性忽强忽弱，来回摆。同一年，朗道在另一座城市算出金属的磁性该有这种摆动。两边互不知道。它在说什么？
- **讲解主线**：
  1. 真的费米面不是球。由紧束缚画出：填得少像球，填得多撑到布里渊区的边，长出脖子。体积由电子数定。
  2. 磁场里 ${\hbar\dot{\vb k}=-e\vb v\times\vb B}$，当已知（`qm.bloch-electrons:149` 已说明要证得多做准备）。$\vb k$ 沿等能面的一圈走，真实的轨道是这一圈转 $90^\circ$、乘 $\frac\hbar{eB}$。**【全】**
  3. 绕一圈的时间 ${T=\frac{\hbar^2}{eB}\dv AE}$，定义回旋质量。**【全】**
  4. 昂萨格的量子条件：轨道圈住的磁通量是 ${(n+\gamma)\frac he}$，${A_n=(n+\gamma)\frac{2\pi eB}\hbar}$。用玻尔-索末菲（`qm.wkb-approximation`）加上磁通量的相位 **【全】**，再拿 `qm.aharonov-bohm` p6 的朗道能级核对，${\gamma=\frac12}$。
  5. 每当一级掠过费米面最胖或最细的一圈，磁性就摆一次。${\Delta\bigl(\frac1B\bigr)=\frac{2\pi e}{\hbar A}}$。**【全】**
  6. 要看见它：又冷又干净又匀。${\kB T\ll\hbar\omega_{\mathrm c}}$，${\omega_{\mathrm c}\tau>1}$。热怎样抹平的因子只给出，**【叙述】**。
- **例题**：例 1 自由电子的铜该有多大的频率：${6.1\times10^4\,\mathrm T}$，量到肚子 ${5.8\times10^4\,\mathrm T}$〔算，记〕。例 2 方格子的一条能带，画出开的和闭的轨道。
- **量到的数**：铜的肚子和自由电子算的只差 $5\%$。
- **题目点子**：
  1. ◇ 难 **以为只有铋里看得见。** 1938 年还有人写，这种摆动大约只有铋里看得见〔搜，核稿查到，原话写稿时取〕。读者算：铜从 $1.99\,\mathrm T$ 到 $2.00\,\mathrm T$ 就摆 146 次，磁场要匀到十万分之三，$14$ 开的热还会把它压到 $e^{-142}$（取铜的回旋质量 $1.38m_{\mathrm e}$，写进题面）；铋的频率只有几特斯拉，一两次摆动就跨过整个量程〔算〕。铋特别在哪里？朗道 1930 年说看不见的那句话没有查到，查不到就不写。
  2. ◇ 易 **脖子有多粗。** 1957 年皮帕德由微波推断，铜的费米面往八个方向伸出脖子。几年后磁场对着脖子，量到两个频率 $58100\,\mathrm T$ 和 $2170\,\mathrm T$〔记〕。脖子的半径是肚子的几分之一？$0.19$〔算〕。
  3. ◇ 中 **大海变成小水塘。** 2007 年，铜氧化物里头一次看到振荡，频率只有 $530\,\mathrm T$〔搜〕。照能带论，费米面该占布里渊区的一大半。算出来只占 $1.9\%$。两个自旋算上，只装得下 $0.038$ 个载流子，可是掺了 $0.10$ 个〔算〕。对不上的地方说明什么？到现在没有定论，`unconventional-superconductors` 再讲。
  4. ◇ 中 **直线从哪里起。** 把电阻的峰编号，对 $\frac1B$ 画直线。平常的二维电子，直线往回延长到 ${\frac1B=0}$，编号落在 $-\frac12$；2005 年石墨烯落在 0〔搜：论文说相位差了 $\pi$〕。只凭这个 0，由量子条件推出能级 $v\sqrt{2ne\hbar B}$。`integer-quantum-hall` 题 3 当已知用的正是它。为什么是 0，`berry-phase` 见。
  5. 思 只能量「最胖和最细的一圈」的面积。一只球和一只哑铃，转着样品量，怎样分出来？
- **难处**：两个空间来回换。全节只用一张图：左边 $k$ 空间的一圈，右边真实空间转了 $90^\circ$ 的一圈。

### 3.5 `electrical-resistivity` 金属的电阻与准粒子（第 40 层，128 分钟）

- **开头的问题**：1900 年，德鲁德说电子撞在一个个原子上，电阻就是这样来的。今天最纯的金属冷到几开，电子要走一毫米才撞一次，路过几百万个原子，身边还挤着同样多的别的电子。它凭什么不撞？
- **讲解主线**：
  1. 把德鲁德的三处毛病摆在一起：走得太远、热容小了几十倍、霍尔电压会反号。三处都只引（`tp.mean-free-path` p7 不在链上，当旁白）。他的 ${\sigma=\frac{ne^2\tau}m}$ 为什么还对：移动的是整个费米球，出力的只有表面一层。用弛豫时间近似 **【全】**，${\ell=v_{\mathrm F}\tau}$，室温的铜约 $39\,\mathrm{nm}$，150 个原子。
  2. 整齐的格子不挡路（引布洛赫）。
  3. 别的电子为什么不挡，第一层：排斥被屏蔽，托马斯-费米长度 $0.055\,\mathrm{nm}$，不到一个原子。**【全】**，照 `em.poisson-equation` 例 2，换成简并的电子。
  4. 第二层：泡利不让撞。能量高出费米面 $\varepsilon$ 的电子，撞完三个都要找空位，机会正比于 $\varepsilon^2$。数空位 **【全】**。
  5. 定义准粒子：寿命比 $\frac\hbar\varepsilon$ 长得多，就能当一个一个的东西数。朗道 1956。相互作用只改几个数，比如质量。氦-3 约 $3$ 倍，铈的化合物上千倍，**【叙述】**。旁白：电子互撞不改总动量，单靠它生不出电阻，要格子来接。
  6. 真正挡路的两样。杂质：和温度无关。声子：高温正比于 $T$，低温正比于 $T^5$（声子数 $T^3$，每次只拐小角，再乘 $T^2$）。**【全】** 到幂次，系数不推。
  7. 马西森定则：两样相加。剩下的那一份就是纯度计。
- **例题**：例 1 室温和 4 开的铜，$\ell$ 各多长。例 2 室温里电子互撞要隔 $0.7\,\mathrm{ps}$，声子只隔 $0.025\,\mathrm{ps}$，差 28 倍〔算〕。
- **量到的数**：配一条实测的线（钠或铜，写稿时取原始数据），标出哪一段是 $T^5$、哪一段是 $T$。
- **题目点子**：
  1. ◇ 易 **凭几根金丝。** 昂内斯冷却铂丝和几根纯度不同的金丝，电阻都停在一个数上，越纯停得越低。当时有三种猜法：降到 0；停住不动；像开尔文说的，先降后升到无穷大〔搜〕。凭这几根金丝，排除得了哪一种？（选汞因为蒸得纯，`qm.bloch-electrons` p8 说过，不再问。）
  2. ◇ 难 **冷了反而更难走。** 1934 年，莱顿的人发现有些金丝冷到几开以下，电阻又往上走〔搜〕。先证：杂质加声子，怎样凑也凑不出最低点。再给一项 $-c\ln T$，求最低点：${T_{\min}\propto c^{1/5}}$，杂质多到 32 倍，它才升一倍。三十年以后，近藤才算出这个对数从哪里来。来历这里不推，旁白指到 `asymptotic-freedom`。
  3. ◇ 中 **不用化学分析。** 十九世纪中叶，海底电缆的铜有好有坏，马西森去查为什么。给两根铜丝在室温和冰点的电阻，读者说出哪根掺了杂质、掺了多少。千分之一的砷就让室温的电阻多出四成〔算，每个百分点的系数记〕。
  4. ◇ 中 **硬盘的读头。** 1988 年，巴黎的人把铁和铬一层层叠起来，加上 $2\,\mathrm T$ 的磁场，电阻少了将近一半〔搜〕。相邻铁层的磁化一正一反，加磁场才拉齐。自旋朝上、朝下的电子各走各的路，各撞各的，像两根并联的电线。少掉一半，说明两种自旋的电阻差几倍？答：${3+2\sqrt2\approx5.8}$ 倍〔算〕。后来的硬盘就靠它读数据。
  5. 中 **省下来的一千倍。** 不理会泡利，屏蔽以后的电子当成半径 $0.055\,\mathrm{nm}$ 的圆片，走 $1.2\,\mathrm{nm}$ 就要撞一次。例 2 的室温电子走多远？少撞约一千倍。再冷到 4 开呢？答：约 $1\,\mu\mathrm m$；$6\,\mathrm{mm}$〔算〕。所以开头那一毫米里，挡路的已经不是别的电子。
- **难处**：三种散射各是一套积分。只数「撞完能去的空位有几个」，三种都是数幂次，不写布洛赫-格林艾森的积分。

### 3.6 `pn-junction` 掺杂、pn 结与晶体管（第 40 层，128 分钟）

- **开头的问题**：一只红色发光二极管，什么电源也不接。拿手电筒照着它，两脚之间量得出一伏多的电压〔记，写稿时照着量一次〕。它本来是花电发光的，怎么倒过来了？
- **讲解主线**：
  1. 能隙两边的电子和空穴数：${np=n_{\mathrm i}^2}$，和掺什么、掺多少无关。**【全】**
  2. 掺杂把费米能级推向一边。施主、受主各引一处旧例（`qm.bloch-electrons` p6、`tp.quantum-statistics` p3）。
  3. 接起来：费米能级要拉平，两边就差出 ${V_{\mathrm{bi}}=\frac{\kB T}e\ln\frac{N_{\mathrm A}N_{\mathrm D}}{n_{\mathrm i}^2}}$。**【全】** 电荷层多厚引 `em.gauss-differential` 例 2。
  4. 二极管：${I=I_0\bigl(e^{eV/\kB T}-1\bigr)}$。多数的一边要爬坡，少数的一边只管滑下去。解一维的扩散方程 **【全】**，条件写明（注入少、耗尽层里不复合）。
  5. 倒着用：光照产生电子和空穴，就是太阳能电池；通电让它们相遇放光，就是发光二极管。硅为什么不亮：带底和带顶的 $k$ 不同，要声子帮忙。
  6. 场效应管：用电压把一层电子吸到表面，当开关。关断时每降 $10$ 倍电流至少要 ${\frac{\kB T}e\ln10=60\,\mathrm{mV}}$，由玻尔兹曼因子 **【全】**。这一层电子就是 `integer-quantum-hall` 的二维电子。
  7. 双极的晶体管一句话带过：基区薄得少数载流子来不及复合。不讲增益，不画等效电路。
- **例题**：例 1 一只掺得不对称的硅结的 $V_{\mathrm{bi}}$ 和正反向电流之比。例 2 屋顶的太阳能板为什么要串 60 片：短路电流每平方厘米 $40\,\mathrm{mA}$，${I_0}$ 每平方厘米 $10^{-13}\,\mathrm A$，一片只给 $0.69\,\mathrm V$，60 片才 $41\,\mathrm V$〔算〕。
- **量到的数**：室温每十倍电流 $60\,\mathrm{mV}$。真的晶体管总比它多一点，从来没有更少。
- **题目点子**：
  1. ◇ 易 **哪头是哪头。** 1940 年，贝尔实验室的奥尔有一根裂了缝的硅棒，灯一照就有电压，比当时的光电池大得多〔搜〕。熔化的硅慢慢凝固，两种杂质一头多一头少。设上头是正的，哪头是 p 型？毛病出在缝上，还是缝两边不一样？开路电压为什么一定小于 $V_{\mathrm{bi}}$（两边各 $10^{16}\,\mathrm{cm^{-3}}$ 时是 $0.71\,\mathrm V$）？
  2. ◆ 中 **手机怎么知道自己发烫。** 芯片里没有温度计，只有一只二极管。同一只管子先后通 $1$ 份和 $8$ 份电流，电压差 $53.8\,\mathrm{mV}$ 是多少度？换成 $62.7\,\mathrm{mV}$ 呢？$300$、$350$ 开〔算〕。妙在 $I_0$、材料、大小全约掉了。
  3. ◇ 中 **主频停在哪一年。** 1974 年登纳德写下规矩：尺寸减半，电压也减半，就能又快又不热。二十多年里照着做，到 2005 年前后停了〔搜〕。门限电压降 $0.2\,\mathrm V$，漏电涨到几倍？两千三百倍〔算〕。不是工艺不行，是室温的 $\kB T$ 不肯跟着减半。
  4. ◇ 难 **算得都对，就是不动。** 1945 年，肖克利想用外面的电场管住硅片里的电流，照算早该看见，一点动静也没有。巴丁猜表面上有一层电子把电场挡住了〔搜〕。要挡掉 $10^7\,\mathrm{V/m}$，每多少个表面原子有一个就够？约一万两千个里有一个〔算〕。
  5. ◇ 思 2012 年，有人报告一只很暗的发光二极管，放出的光比用掉的电还多〔搜〕。骗局吗？答：不是。电压低于光子能量时，差的那份从晶格的热里拿，它在给自己降温。能量守恒、第二定律各管住什么？为什么这样只能很暗？
- **难处**：东西多。只认一条线：处处是同一个 $e^{eV/\kB T}$。

### 段三　一起排队，一起散掉

### 3.7 `mott-insulators` 莫特绝缘体与哈伯德模型（第 41 层，118 分钟）

- **开头的问题**：四个格子围成一圈，放三个电子，排斥大得不许两个挤一格。空着的一格一跑起来，三个电子的自旋全朝了同一边。没有磁铁，也没有哪一项写着「自旋要平行」。是什么把它们拉齐的？
- **讲解主线**：
  1. 接氧化钴（引 `qm.band-structure:352`），问要算哪两个数：跳一次省多少，挤一下贵多少。
  2. 哈伯德模型：${\hat H=-t\sum\hat c_{i\sigma}^\dagger\hat c_{j\sigma}+U\sum\hat n_{i\uparrow}\hat n_{i\downarrow}}$。两头：${U=0}$ 是能带，${t=0}$ 是每格一个、谁也不动。中间在 $U$ 和带宽差不多时换，**【思路】**，写明是估，不是证明。
  3. 两格两个电子，准确解：单态 ${\frac U2-\sqrt{\frac{U^2}4+4t^2}}$，三重态 $0$。**【全】**
  4. $U$ 大时差 ${J=\frac{4t^2}U}$，相反的自旋能借道跳一跳，平行的不行。满格子的有效模型是反铁磁的海森伯模型，由 `qm.degenerate-perturbation` p5 的公式 **【全】**。
  5. 一个空位：长冈的定理。四格环 **【全】**，一般的 **【叙述】**，写明条件（$U$ 无穷大、恰好一个空位、合适的格子）。
  6. 冷原子：同一个模型，$t$ 和 $U$ 都能拧。玻色子版的转变点 **【叙述】**，平均场给 ${\frac U{zJ}=3+2\sqrt2}$。
- **例题**：例 1 两格的准确解，画出两条能级。例 2 铜氧化物：${t=0.4\,\mathrm{eV}}$、${U=8\,\mathrm{eV}}$，${J=0.08\,\mathrm{eV}}$，约 $930$ 开；而两个磁矩隔 $3.8\,\text{Å}$ 的磁力只值 $0.011$ 开〔算〕。磁性不是磁力给的。
- **量到的数**：中子量到铜氧化镧的 $J$ 是 $143\,\mathrm{meV}$〔搜，2001 年那篇的拟合值〕，合约 $1660$ 开。例 2 只算出一半多，说明 $t$、$U$ 是粗估的，隔着氧原子的那一步也没有算。
- **题目点子**：
  1. ◇ 中 **把氢分子拉开。** 1927 年起有两派：一派说两个电子各守一个原子，一派说两个都住进公共的轨道。把两个质子慢慢拉远，照后一派，两个电子挤在同一个原子上的机会永远是一半。用两格的准确解算：${t=\frac U{20}}$ 时不到 $1\%$，${t=\frac U4}$ 时 $15\%$，${t=U}$ 时 $38\%$〔算〕。两派各在哪一头对？
  2. ◇ 难 **不存在的磁铁。** 1966 年长冈证明了开头那件事，2020 年代尔夫特用四个量子点做了出来，剪断一处，磁性就没了〔搜〕。讲解算过四格环。读者算两件：剪断成一条链，三个格子的环放两个电子。答：剪断以后两种一样低；三格的环反过来，平行的反而贵，$-t$ 对 $-2t$〔算〕。理由：空位绕一圈，四格是三个电子轮换（偶置换），三格是两个电子对调（奇置换）。旁白回指 `math.abstract-algebra.permutation-parity` 里的十五数码：也是空格走一圈，看换了奇数次还是偶数次。
  3. ◇ 易 **图样没了，是量子性没了吗？** 2002 年，慕尼黑的人把凝聚的原子放进光格子，格子加深到某个地方，干涉条纹忽然没了〔搜〕。有人说是加热弄坏的。他们再做一步就驳倒了这句话，做的是什么？答：把格子再放浅，条纹回来了。
  4. ◇ 中 **互相排斥，却分不开。** 2006 年，因斯布鲁克的人让两个互相排斥的铷原子挤在光格子的同一格里，它们很久也不散〔搜〕。为什么？排斥要多大才分不开？答：散开要放出 $U$ 这么多能量，可是两个原子在带里跑，合起来最多只能高出带的中央一个带宽。$U$ 比带宽大，就没有地方放。三维的格子里，$U$ 过了带宽的三分之二就分不开。一维的更怪：只要 ${U>0}$ 就分不开，那一对的能量是 $\sqrt{U^2+16J^2}$，永远高过带顶的 $4J$〔算，$J$ 是一个原子的跳动〕。读者一定猜错。
- **难处**：读者会问「电子到底动不动」。讲清楚：动，只是借道一跳就回来，这一跳才给出 $J$。2026 年还有人争氧化钴该不该叫莫特绝缘体，话别说满。

### 3.8 `spin-waves` 海森伯模型与自旋波（第 42 层，122 分钟）

- **开头的问题**：把氧化锰冷到一百来开以下，中子照出几条新的线。照线的位置，晶体的一格大了一倍。X 射线再照，一格还是原来那么大。谁也没有动，什么东西变了？
- **讲解主线**：
  1. 模型 ${\hat H=J\sum\hat{\vb S}_i\cdot\hat{\vb S}_j}$，每对只数一次。正负号的来历：交换能（`qm.identical-particles#def-exchange-energy`）和 `mott-insulators` 的 $J$。
  2. 铁磁：全朝上是准确的本征态。翻一个自旋不是本征态，它会跑。${\hbar\omega=2\lvert J\rvert S(1-\cos ka)}$。**【全】** 一份叫磁振子，带走 1 份自旋。
  3. 长波几乎不花能量。连续的对称破了，就有这种波；只许朝上朝下的伊辛模型没有。戈德斯通定理 **【叙述】**，指到量子场论的 `spontaneous-symmetry-breaking`。
  4. 数一数有几个磁振子：少掉的磁化正比于 $T^{3/2}$。**【全】**，用玻色分布和态密度，积分和凝聚那一节的一样。二维、一维发散，所以排不齐。
  5. 反铁磁：一正一反不是本征态。照经典的转动方程推自旋波，${\hbar\omega=2JS\lvert\sin ka\rvert}$，长波是直线。**【全】**（写明是半经典）
  6. 中子自己有磁矩，看得见自旋的格子。
- **例题**：例 1 镍的磁化冷到 77 开还差多少：$0.5\%$；平均场只给 $10^{-7}$〔算，系数记〕。例 2 氧化铕：中子量到长波的 ${\hbar\omega=Dq^2}$，${D\approx11.5\,\mathrm{meV\cdot\text{Å}^2}}$，格子边长 $5.14\,\text{Å}$，${S=\frac72}$。全当成 12 个近邻的，倒推 ${\lvert J\rvert\approx1.45}$ 开，再照平均场估转变温度：$91$ 开〔算〕。
- **量到的数**：氧化铕的转变温度是 $69.15$ 开〔搜〕。平均场多估了三成，和 `tp.ising-model:264` 说的「丢掉起伏，就把排齐说得太容易」合。
- **题目点子**：
  1. ◇ 中 **那条多出来的线。** 1949 年，沙尔和斯马特，80 开。原子的一格 $4.43\,\text{Å}$，中子波长 $1.057\,\text{Å}$。头一条新线的偏转角 $2\theta$ 是多少？答：自旋的一格是 $8.86\,\text{Å}$，$11.9^\circ$；原来的头一条在 $23.9^\circ$〔算〕。为什么 X 射线看不见它？
  2. ◇ 思 **尼尔和朗道。** 尼尔说相邻的自旋一正一反。朗道后来不信：反铁磁的基态总自旋是 0，哪一格也不朝上〔搜〕。四格的环算一算：一正一反的能量是 $-J$，真的基态是 $-2J$〔算〕。那么中子看见的一正一反是什么？答：晶体大，整体翻过来要极久；真的基态是各个方向的叠加，一碰就选定一个。
  3. ◇ 难 **审稿人不信。** 1981 年，霍尔丹说整数自旋的链有能隙，半整数的没有，被几家杂志退了〔搜〕。读者做一个容易想的版本：每个自旋 1 拆成两个二分之一，和左右邻居各配一对。链剪断以后两头剩下什么？各冒出半个自旋。和 `tight-binding` 题 5 剩下的人是一个道理。
  4. ◆ 易 **磁铁冷了会不会更有劲？** 一块铁芯已经磁化到顶的电磁铁，从室温丢进液氮，吸力能大几成？猜一猜再算。答：只大约 $3\%$。室温时离全朝一边只差 $1.7\%$〔系数搜，算〕。
  5. ◇ 难 一维铁磁链里翻转两个自旋。挨着只断两根键，分开断四根。它们会粘在一起走吗？1931 年贝特算出会：${S=\frac12}$ 时一对的能量是 ${\frac{\lvert J\rvert}2(1-\cos K)}$〔记，当已知给出〕，读者证它总不高于两个分开走的最低能量 ${2\lvert J\rvert\bigl(1-\cos\frac K2\bigr)}$。
- **难处**：别从霍尔斯坦-普里马科夫的展开讲起。「翻一个，看它往哪里跑」三行就够。

### 3.9 `landau-theory` 序参量与朗道理论（第 27 层，122 分钟）

- **开头的问题**：1888 年，植物学家莱尼策尔加热一种胆固醇的化合物。到 $145.5\,^\circ\mathrm C$ 化成浑的，到 $178.5\,^\circ\mathrm C$ 忽然变清〔搜〕。一种东西怎么会有两个熔点？浑的那一种是什么？
- **讲解主线**：
  1. 磁铁、合金、液晶，冷下来都有一个量从 0 变成不是 0，起名叫序参量。写不出来的反例：气和液，绕过临界点就分不出（引 `tp.phase-transitions` p8），差的只是密度。
  2. 对称性破了：规律没变，状态挑了一边。
  3. 只靠两件事写自由能：它对序参量光滑，它守对称性。${f=\frac a2(T-T_{\mathrm c})m^2+\frac c4m^4}$。得出 $\frac12$ 次方、磁化率 $\frac1{T-T_{\mathrm c}}$、热容跳一下。伊辛模型的双谷是它的特例。**【全】**
  4. 对称性许可三次项 $-\frac b3m^3$，就一定跳变。跳到 ${m=\frac{2b}{3c}}$，相变点比「原来那一相完全站不住」的温度 $T^*$ 高 $\frac{2b^2}{9ac}$。**【全】**（写明 ${c>0}$，展开到四次为止）
  5. 加上 $\frac g2\lvert\nabla m\rvert^2$：关联长度 ${\xi=\sqrt{\frac g{a(T-T_{\mathrm c})}}}$（在 $T_{\mathrm c}$ 以上），关联函数 $\frac{e^{-r/\xi}}r$，散射 $\frac1{q^2+\xi^{-2}}$。**【全】** 格林函数照 `pde.greens-functions` p8 的办法自己验：${\bigl(-\Delta+\xi^{-2}\bigr)\frac{e^{-r/\xi}}{4\pi r}=\delta^3}$，两行。不引汤川势，那一节不在链上。
  6. 还上 `tp.fluctuations:178`：$\xi$ 长到光的波长，就乳白了。
  7. 什么时候不能信它：涨落大过序参量自己。维数低于 4，越靠近越不能信。**【思路】**
- **例题**：例 1 开头的液晶。棒状的分子「更朝一个方向」和「更躺在一个平面里」不是一回事，$s$ 和 $-s$ 不等价，三次项就在，所以一定跳；算跳多少，潜热多少。例 2 两个区之间的墙：${m=m_0\tanh\frac x{\sqrt2\,\xi'}}$，厚度和能量。
- **量到的数**：液晶变清以前散射光的倒数对温度是一条直线，外推的 $T^*$ 比真的转变低 1 度上下〔记；有一处综述写千分之一，合 0.3 度〕，写稿时由 1970 年的原文取。
- **题目点子**：
  1. 易 **哪一边是冷的？** 有人只交来一张图：磁化率的倒数对温度，两条直线在横轴上碰头，一条比另一条陡一倍。没有标哪边热。读者认出来。答：陡的那一条是冷的一侧。由双谷谷底的弯曲程度算。
  2. ◇ 难 **晶体是不是都该排成体心立方？** 1978 年一篇论文的题目就是这句问话〔搜〕。结晶是几个方向的密度波一起长出来，三次项要三个波矢加起来是 0 才不等于 0，也就是箭头要拼得成三角形。给三组一样长的箭头：指向面心的 6 个、体对角的 8 个、棱中点的 12 个。各拼得出几个三角形？答：0、0、8〔算〕。12 个的那一组长出来的正是体心立方。真的：钛、锆、铁这些金属，熔化以前多是体心〔搜〕。追问：铝、铜不是，论证漏了什么？（后来有人说它只在离跳变很近时管用。）
  3. ◇ 中 **安德鲁斯看见的乳光。** 1869 年，二氧化碳临界点附近忽然变浑。取 ${\xi=1.5\,\text{Å}\cdot t^{-0.63}}$，离临界点多近 $\xi$ 到 $500\,\mathrm{nm}$？$0.8\,\mathrm{mK}$。照朗道理论的 $\frac12$ 次方要近到 $0.03\,\mathrm{mK}$〔算〕。哪个更像做得到的实验？
  4. 中 **为什么普通超导体听朗道的话，液氦不听？** 在一个相干体积里，热容一共跳了几个 $\kB$？铝：相干长度 $1.6\,\mu\mathrm m$，约 ${7\times10^7}$ 个；液氦约 1 个〔算〕。跳的份数多，起伏平均掉了；只有一个，就全是起伏。
  5. ◇ 难 **永远到不了的温度。** 1970 年斯廷森和利特斯特量液晶变浑以前的散射光〔搜〕，光强的倒数外推到 0 是 $T^*$。可是冷到离它还差一截，液晶抢先跳了。（1）为什么总是抢先？（2）跳了多少、潜热多少、差几度，三个量到的数能不能把 $a$、$b$、$c$ 全定出来？（3）反过来加热，浑的最多能过热多少？答：（2）能。（3）只有那一截的八分之一〔算〕。所以过冷好做，过热几乎看不到。
- **难处**：不难算，难在「凭什么这样写」。每加一项都先问对称性许不许，不许就划掉。

### 3.10 `real-space-renormalization` 临界点与重整化群（第 28 层，125 分钟）

- **开头的问题**：给一张临界点上的黑白图，黑点朝上，白点朝下。再给它自己放大十倍的图。哪张是原图？没有人分得出。这句话能拿来算数吗？
- **讲解主线**：
  1. 定义临界指数，列一张实测的表。更怪的是，液气和磁铁的指数差不多一样。它们有什么一样？（八种流体的数据留给题 4，表里不列。）
  2. 先不碰磁铁，看渗流：格子上每个点以机会 $p$ 是通的，多大才能从一头通到另一头？三点并一块，三个里两个通就算通：${p'=p^3+3p^2(1-p)}$。不动点 $\frac12$，碰巧就是准确值。指数 ${\nu=\frac{\ln\sqrt3}{\ln\frac32}=1.355}$，准确是 $\frac43$。**【全】**
  3. 定义不动点、流。比不动点大的越并越通，小的越并越断。只有正好站在上面，才放大多少倍都一个样。重整化群这个名字在这里起。
  4. 指数从哪里来：在不动点旁边量一量每并一次走远几倍。**【全】**
  5. 伊辛模型一维：隔一个抹掉一个，${K'=\frac12\ln\cosh2K}$。**【全】** 怎样都流到 0，所以没有相变，${\xi=-\frac1{\ln\tanh K}}$。
  6. 二维：先挪键再抹掉，${K'=\frac12\ln\cosh4K}$（近似，写明）。${\frac{\kB T_{\mathrm c}}J=3.28}$，准确 $2.27$，平均场 $4$；${\nu=1.34}$，准确 $1$，平均场 $\frac12$。
  7. 有关和无关：并几次，绝大多数细节就没了，剩下的只看维数和对称性。这就是第 1 条的答案。威尔逊 1971、$\epsilon$ 展开 **【叙述】**。
- **例题**：例 1 三点并块，读者先手画两次。例 2 二维伊辛。
- **量到的数**：流体的 $\beta$ 约 $0.325$，单轴的磁铁也约 $0.325$〔记〕；朗道理论说都是 $0.5$。
- **题目点子**：
  1. 中 **黄金分割。** 方格子四点并一块，上下通就算通。不动点是多少？${p'=2p^2-p^4}$，${p^*=\frac{\sqrt5-1}2=0.618}$，准确 $0.593$。指数 $1.64$，准确 $1.33$〔算〕。
  2. ◇ 易 **防毒面具。** 1950 年代，布罗德本特在煤炭研究所算面具里的炭粒：孔要密到什么程度，气体才钻得进去？他问了数学家哈默斯利，这才有了渗流〔搜〕。读者用三点并块说：为什么有一个分明的界线，而不是越密越容易钻一点？
  3. ◇ 中 **为什么要上太空。** 1992 年，一罐液氦坐航天飞机上天，只为把转变点附近的热容量到十亿分之二开〔搜〕。地上为什么不行？罐里高低差 1 厘米，压强就使转变点差 $1.3\,\mu\mathrm K$。要好到 $2\,\mathrm{nK}$，罐子只许 $16\,\mu\mathrm m$ 高〔算〕。
  4. ◇ 中 **两点就分得出。** 1945 年，古根海姆把八种流体的密度画在一起，全落在一条线上〔搜〕。在 ${1-\frac T{T_{\mathrm c}}=0.01}$ 和 $0.1$ 处，液和气的约化密度差约是 $0.754$ 和 $1.62$。范德瓦耳斯给 $0.40$ 和 $1.26$。由两点求指数。答：$\frac13$，不是 $\frac12$〔算〕。单看一点，能不能说是常数没取好？
  5. 难 一维链从 ${K=2}$ 起，一次次抹掉一半：${2\to1.65\to1.31\to0.96\to0.63\to0.32\to\cdots}$〔算〕。说出为什么远看总比近看热，再由此推 $\xi$。
- **难处**：读者不知道在算什么：不是解方程，是看方程怎样变。守住「先渗流、后磁铁」。不出现「泛函」「截断」「圈」。

### 段四　不带阻力地流

### 3.11 `superfluidity` 超流（第 40 层，125 分钟）

- **开头的问题**：一只装液氦的杯子，没有洞，也没有盖。冷过一个温度，它自己爬上杯壁，从杯底一滴一滴漏光。普通液体也浸湿杯壁，为什么不会爬空？第二段接着问：让它从细缝里流过去，量不出粘度；放一只圆盘进去慢慢转，圆盘照样被拖慢。谁量错了？
- **讲解主线**：
  1. 两种流体：一份没有粘度、不带熵，一份是普通的液体。细缝只放过前一份，圆盘只受后一份的拖。谁也没有量错。
  2. 朗道判据：流着的液体要慢下来，得先放得出一个激发。能量和动量守恒给出 ${v_{\mathrm c}=\min\frac{\varepsilon(p)}p}$。**【全】**
  3. 理想气体的 ${\varepsilon=\frac{p^2}{2m}}$，${v_{\mathrm c}=0}$。凝聚了不等于超流。
  4. 有一点排斥就变了。博戈留波夫 1947：${E=\sqrt{\varepsilon(\varepsilon+2gn)}}$，长波变成声波，${v_{\mathrm c}=\sqrt{\frac{gn}m}}$。先用经典的办法：在均匀的液体上加一点起伏，写两条线性方程，得到这条色散。再说算符的写法是同一件事，只做一对 $\vb k$ 和 $-\vb k$。承认「最低的状态上人太多，它的算符当作一个数」，其余 **【全】**。
  5. 液氦的曲线有一个坑，叫旋子。切线给出约 $58\,\mathrm{m/s}$（$59$ 是坑底的能量除以动量，不是切线，2026-12-29 改）。平常的液氦慢得多就停了，因为先冒出涡旋（`quantized-vortices`）。判据错了吗？没有，见「量到的数」。
  6. 喷泉效应：热的一头压强高，${\Delta P=\rho s\,\Delta T}$。由化学势相等 **【全】**。第二声 **【叙述】**。
- **例题**：例 1 钠原子的凝聚体，声速几毫米每秒。例 2 $1.6$ 开时两边差千分之一开，液面差 $2.9\,\mathrm{cm}$〔算，熵的数记〕。
- **量到的数**：兰开斯特的人用离子拖过加压的液氦，涡旋来不及冒出来。1977 年起量到的和朗道的理论合；1985 年在 $80\,\mathrm{mK}$、$13$ 到 $25$ 个大气压上下，差不到 $1.5\%$〔搜〕。这是全节的收尾。
- **题目点子**：
  1. ◇ 中 **五十片铝箔。** 安德罗尼卡什维利把五十片铝箔隔 $0.21\,\mathrm{mm}$ 串起来，吊在液氦里来回扭〔搜，1946 或 1948，两说〕。空的、全拖着走的、中间某个温度，三个周期是 $20.0$、$25.0$、$22.2$ 秒（数是设的）。这时有几成是普通液体？$41\%$〔算〕。$0.21\,\mathrm{mm}$ 是怎样定的？答：普通液体被拖动的厚度约 $0.4\,\mathrm{mm}$〔算，粘度记〕，比缝宽，才整片跟着走。
  2. ◇ 难 **拿激光去搅。** 1999 年，麻省理工的人用一束光在钠原子团里来回划，慢的时候什么事也没有，快过 $1.6\,\mathrm{mm/s}$ 就发热。论文自己给的声速是 $6.2\,\mathrm{mm/s}$〔搜〕。朗道判据错了吗？答：判据给的是上限，光束边上流得更快，又先冒涡旋。
  3. ◇ 易 **提高了也不快。** 1939 年，牛津的道恩特和门德尔松量这层爬行的膜：杯沿每一厘米，每秒过去 $7.5\times10^{-5}\,\mathrm{cm^3}$，和杯子提多高几乎无关〔搜，1948 年的综述〕。杯口周长 $6.3\,\mathrm{cm}$、装 $10\,\mathrm{cm^3}$ 的杯子，提离液面 1 厘米和 10 厘米，各多久漏光？答：都是约 6 小时〔算〕。膜厚约 $30\,\mathrm{nm}$，它跑多快？每秒 25 厘米。坡更陡，为什么不更快？它已经到了自己的上限。
  4. 难 把 $gn$ 从 0 慢慢加大，说清长波的曲线怎样由抛物线变成直线，在多长的波处换过来。
- **难处**：博戈留波夫变换像变戏法。先走经典的那条路，读者先信结果。

### 3.12 `quantized-vortices` 量子涡旋与二维的相变（第 41 层，115 分钟）

- **开头的问题**：超流的速度是一个相位的梯度，旋度处处是 0，照理转不起来。1950 年，奥斯本把一桶液氦转起来，冷到转变点以下，液面照样凹成抛物面，和水一模一样〔搜〕。它到底转没转？
- **讲解主线**：
  1. ${\vb v=\frac\hbar m\nabla\theta}$。绕一圈相位要接得上，环流是 $\frac hm$ 的整数倍，${\kappa=9.97\times10^{-8}\,\mathrm{m^2/s}}$。**【全】** 旁白：和 `qm.aharonov-bohm` 的磁通量子化是同一个道理（不在链上，推理不靠它）。
  2. 一条涡旋线的能量，每米 ${\frac{\rho\kappa^2}{4\pi}\ln\frac Ra}$。**【全】**
  3. 转的桶里排满涡旋，每平方米 $\frac{2\Omega}\kappa$ 条，平均起来就像整块在转。**【全】** 所以液面凹下去，奥斯本看见的没有错。
  4. 二维：相位的起伏随距离按对数长，没有长程的次序。**【全】**（算法照 `phonons` 题 5）
  5. 可是涡旋还成对绑着。一个单独的涡旋，能量和熵都正比于 $\ln\frac Ra$，谁大由温度定。科斯特利茨和索利斯的一行：${\kB T=\frac{\rho_{\mathrm s}\kappa^2}{8\pi}}$。**【全】**（写明是估计，准确的要用重整化群）
  6. 转变点上 ${\frac{\rho_{\mathrm s}}T=\frac{2m^2\kB}{\pi\hbar^2}=3.49\times10^{-8}\,\mathrm{kg/(m^2\cdot K)}}$，和材料无关。
- **例题**：例 1 每秒转 1 弧度，每平方厘米两千条，相距 $0.22\,\mathrm{mm}$〔算〕。例 2 $1$ 开时，膜里的超流部分至少多厚？$2.4\,\text{Å}$，不到一层原子〔算〕。
- **量到的数**：1978 年，不同厚度的薄膜，转变点上的 $\frac{\rho_{\mathrm s}}T$ 都落在同一个数上〔记，写稿时取原图的读数〕。
- **题目点子**：
  1. ◇ 中 **越给力越慢。** 1964 年，雷菲尔德和里夫让一个离子挂在涡旋环上，用电场推它。能量越大，它跑得越慢〔搜〕。为什么？由 ${E\propto R\ln R}$、${v\propto\frac{\ln R}R}$ 说明；能量 $10\,\mathrm{eV}$ 时 $27\,\mathrm{cm/s}$，$40\,\mathrm{eV}$ 时 $8.9\,\mathrm{cm/s}$〔算，不是原文的读数〕，由这一对数反推一份环流。
  2. ◇ 难 **冷下去，桶反而转快了。** 1967 年，赫斯和费尔班克让一小罐液氦慢慢转着，冷过转变点，罐子自己转快了〔搜〕。里面的液氦呢？停下来了。要转得多慢才看得见（设罐子半径 $1\,\mathrm{mm}$）？答：比每秒 $0.25$ 弧度慢，也就是一分钟两圈多〔算〕。办法：能量减去 $\Omega$ 乘角动量，小于 0 才长得出头一条涡旋。这和超导体赶走磁场有什么一样？
  3. ◇ 难 **星星忽然转快。** 1969 年 3 月，船帆座的脉冲星越转越慢时忽然快了约百万分之二〔搜，数记〕。中子星里的中子是成对的超流，转一圈 $89\,\mathrm{ms}$。里面有多少条涡旋？约 $10^{17}$ 条〔算〕。要转慢，涡旋得往外走；它们被钉住，又忽然一起松开。设超流的那一份占整颗星转动惯量的百分之一，它们一起往外挪了多远？约 1 米〔算，估〕。
  4. ◇ 思 1966 年有人证明二维里没有长程的次序。不少人就说二维没有这种相变。定理没有错，推论错在哪一步？
  5. 中 两条涡旋，转向相反的会并排直走，转向相同的会互相绕。算出快慢。
- **难处**：读者容易把「没有长程次序」听成「乱」。画两张图：一张乱的，一张慢慢拧的。

### 3.13 `meissner-effect` 迈斯纳效应与伦敦方程（第 36 层，108 分钟）

- **开头的问题**：没有电阻，磁场就进不来也出不去，会原样冻在里面。超导发现以后，二十多年里人人这样想，没有人去量。1933 年，迈斯纳和奥克森费尔德把一只小线圈放在两根圆柱中间，再冷下去〔搜〕。读数变了。
- **讲解主线**：
  1. 理想导体：${\pdv{\vb B}t=0}$，先冷后加场、先加场后冷，结果不一样。**【全】** 超导体：两条路结果一样，里面都是 0。它是热力学的一个相。
  2. 省下多少能量：$\frac{B_{\mathrm c}^2}{2\mu_0}$。**【全】**，走一圈磁化做的功。由 $B_{\mathrm c}(T)$ 的斜率得熵差、潜热、热容的跳变，照克拉珀龙的路。
  3. 伦敦方程。所有的对共用一个波函数，磁场不强时它的样子不变（「刚」），电流就是 ${\vb J=-\frac{n_{\mathrm s}e^2}m\vb A}$（库仑规范）。代进麦克斯韦方程，${\nabla^2\vb B=\frac{\vb B}{\lambda^2}}$，${\lambda=\sqrt{\frac m{\mu_0n_{\mathrm s}e^2}}}$。**【全】**
  4. 和趋肤深度对照：一个随频率变，一个不随。
  5. 还上 `qm.aharonov-bohm:303` 四条里的「磁场只进表面」「电流正比于概率流」。「成对」「同一个波函数」留给 `bcs-theory`。
  6. 光子在里面像是有了质量：${\omega^2=\omega_{\mathrm p}^2+c^2k^2}$，和 `ow.dispersion-relations` 例 2 弹性基底上的弦一样。安德森 1963 从这里想到粒子物理。**【叙述】**，指到量子场论的 `spontaneous-symmetry-breaking`。
- **例题**：例 1 照铜的电子密度估 ${\lambda\approx18\,\mathrm{nm}}$，量到的是几十纳米，差在哪里。例 2 4.2 开的铅最多托得起多重的磁铁：每平方厘米 $11\,\mathrm g$，钕磁铁不能厚过 $1.5\,\mathrm{cm}$〔算〕。
- **量到的数**：由锡的 $B_{\mathrm c}(T)$ 算出的热容跳变，和量热计量到的合，见题 3。
- **题目点子**：
  1. ◇ 易 **线圈该怎样变。** 两根 $3\,\mathrm{mm}$ 的圆柱隔 $1.5\,\mathrm{mm}$，加 ${5\times10^{-4}\,\mathrm T}$，再冷下去〔搜〕。冻住的话，读数怎样变？赶走的话呢？为什么把线圈放在两根中间，而不是一根旁边？答：冻住不变；赶走的话，磁感线挤进中间，变大。
  2. ◇ 中 **自己长出磁场的球。** 引力探测器 B 上的石英球包了一层铌，每秒转 80 圈。不带电，也没有磁铁，却有约 ${5.7\times10^{-9}\,\mathrm T}$ 的磁场，正对着转轴，陀螺的朝向就靠它读〔搜〕。推出 ${B=\frac{2m\omega}e}$。能不能由它看出电子是成对的？不能，$\frac{2m}{2e}$ 约掉了。
  3. ◇ 中 **没有资格用的公式。** 磁场要是冻住的，超导的转变就不可逆，热力学管不着。可是 1933 年前后，荷兰的几个人照样拿热力学去算〔记，拉特杰斯的公式有说 1934 年的，先后要核〕。锡在 $3.72$ 开，临界磁场每开降约 $15\,\mathrm{mT}$，每摩尔 $16.3\,\mathrm{cm^3}$。热容该跳多少？答：约 $11\,\mathrm{mJ/(mol\cdot K)}$〔算〕，和量热计的读数合〔记〕。数对上了，这件事本身说明了什么？
  4. 难 平板厚 $d$，两面加场。求里面的磁场，再说为什么很薄的膜能扛住比 $B_{\mathrm c}$ 大得多的场。
  5. 思 静止的磁场在超导体里按指数变小，汤川的力也按指数变小。两件事是同一条方程吗？
- **难处**：「刚」字要讲清楚：普通金属里加上 $\vb A$，波函数会跟着变，正好把电流抵掉。

### 3.14 `ginzburg-landau` 金兹堡-朗道理论与磁通涡旋（第 42 层，125 分钟）

- **开头的问题**：医院里的磁共振、对撞机里的磁铁，用的超导线都有一个怪脾气：磁场大了，它不是一下子放弃超导，而是让磁场一点一点钻进来。磁场是怎样钻进去的？这件事 1930 年代就有人在哈尔科夫的铅合金里量到了。量它的舒布尼科夫 1937 年被捕，几个月后被处死，论文没有人看〔搜〕。
- **讲解主线**：
  1. 序参量是复数 $\psi$。自由能 ${\alpha|\psi|^2+\frac\beta2|\psi|^4+\frac1{2m^*}\bigl|(-i\hbar\nabla-q\vb A)\psi\bigr|^2+\frac{B^2}{2\mu_0}}$，每一项都由对称性、规范不变性许可。
  2. 变分得到两条方程，第二条就是伦敦方程。**【全】** 泛函导数的记号在这里用半页交代。垫一句：$\psi$ 和 $\psi^*$ 互相决定，怎么能分开变？写成实部、虚部两个未知函数各变一次，加减一下就是这两条，只是省事的写法。
  3. 两个长度：$\psi$ 恢复要 $\xi$，磁场变小要 $\lambda$。${\kappa=\frac\lambda\xi}$。
  4. 正常和超导的边界要花钱还是赚钱：${\kappa<\frac1{\sqrt2}}$ 花钱，大于就赚钱，于是边界越多越好。大小两头 **【全】**，正好为 0 的那一点放难题。
  5. 一条涡旋：芯子里 ${\psi=0}$，外面电流绕着转，总共带一份 $\Phi_0$。**【全】** 下临界场 ${\approx\frac{\Phi_0}{4\pi\lambda^2}\ln\kappa}$，照 `quantized-vortices` 第 2 条的算法。
  6. 上临界场：把方程去掉四次项，就是朗道能级的最低一级，${B_{\mathrm c2}=\frac{\Phi_0}{2\pi\xi^2}}$。**【全】**，引 `qm.aharonov-bohm` p6。
  7. 涡旋排成格子。一动就发热。怎样排、怎样叫它不动，留给题 1、题 4。
- **例题**：例 1 铌钛的 $B_{\mathrm c2}$ 约 $14.5\,\mathrm T$，${\xi=4.8\,\mathrm{nm}}$〔算〕。例 2 对撞机磁铁 $8.33\,\mathrm T$，相邻两条涡旋隔 $17\,\mathrm{nm}$〔算〕。
- **量到的数**：细管的转变点随磁场摆，周期正好是 $\frac h{2e}$（题 3）。
- **题目点子**：
  1. ◇ 中 **排错了的格子。** 阿布里科索夫 1957 年说涡旋排成方格子。1964 年有人发现他算错了，三角的更省〔搜〕。比的是一个数，越小越省：方格子是 ${\sum e^{-\pi(m^2+n^2)}}$，三角格子是 ${\sum e^{-\frac{2\pi}{\sqrt3}(m^2+mn+n^2)}}$。读者各取三项，算出 $1.1803$ 和 $1.1596$〔算〕。只差 $2\%$，难怪看不出。
  2. ◇ 易 **抽屉里的四年。** 1953 年，阿布里科索夫把涡旋拿给朗道看。朗道不同意：电动力学里没有线状的奇点。他把稿子收了起来，等到液氦的涡旋有人写了才发表〔搜〕。朗道的话在哪里不成立？答：芯子里 ${\psi=0}$，没有奇点。
  3. ◇ 难 **一根细管的转变点。** 1962 年，利特尔和帕克斯给一根直径 $1\,\mu\mathrm m$ 的薄壁小管加磁场，转变温度一上一下地摆〔搜〕。推出 ${\frac{\Delta T_{\mathrm c}}{T_{\mathrm c}}=\frac{\xi_0^2}{R^2}\min_n\bigl(n-\frac\Phi{\Phi_0}\bigr)^2}$。每 $2.6\,\mathrm{mT}$ 摆一次，由此倒推电荷是 $2e$〔算〕。
  4. ◆ 思 **为什么要故意弄脏。** 放在强磁场里，很纯的第二类超导体一通大电流就发热，掺了杂质的反而不会。涡旋和杂质各在做什么？
  5. 难 ${\kappa=\frac1{\sqrt2}}$ 时，把自由能配成几个平方的和，证明涡旋之间不吸也不斥。
- **难处**：自由能四项，长度两个。两张图：正常和超导的交界，一张 $\xi$ 长、一张 $\lambda$ 长。哪边先恢复，边界就花钱还是赚钱。

### 3.15 `bcs-theory` 库珀对与 BCS 理论（第 40 层，130 分钟）

- **开头的问题**：1950 年，有人把汞的同位素分开，一个一个量。原子核重一点的那一份，要冷得更低一点才失去电阻。电子还是那些电子。电阻关原子核什么事？（数留给题 1）
- **讲解主线**：
  1. 吸引从哪里来：电子过去了，离子慢慢才围拢，后面来的一个被吸过去。**【叙述】**，给出量级，「慢」字是关键。
  2. 库珀 1956：费米海上面两个电子，${E=-2\hbar\omega_{\mathrm D}e^{-\frac2{N(0)V}}}$，再弱的吸引也成对。**【全】** 对照：空的三维空间里，吸引太弱就捆不住。差别全在费米面附近状态多得是。
  3. 垫一步：电子数怎么会不定？先看两个小盒子、一对电子，左右各一半的机会，每盒的个数就不定。再说大块里个数的起伏约是 $\sqrt N$，占的比例小到看不见。末了说清：真要固定个数也做得到，只是式子难写。
  4. 只有一对不行，要所有的一起。只问一对 $\vb k$、$-\vb k$：要么都有，要么都没有，两个数 $u$、$v$，和自旋二分之一一模一样。BCS 状态 ${\prod(u_{\vb k}+v_{\vb k}\hat c^\dagger_{\vb k\uparrow}\hat c^\dagger_{-\vb k\downarrow})\ket0}$，变分得能隙方程，${\Delta=2\hbar\omega_{\mathrm D}e^{-\frac1{N(0)V}}}$。**【全】**（模型：费米面附近一层里吸引是常数）
  5. 拆散一对至少要 $2\Delta$。激发的能量 $\sqrt{\epsilon^2+\Delta^2}$。
  6. 有温度时，被热打散的对不再出力，能隙方程里每一对多乘一个 $\tanh\frac E{2\kB T}$ **【思路】**。${\kB T_{\mathrm c}=1.13\,\hbar\omega_{\mathrm D}e^{-\frac1{N(0)V}}}$，${2\Delta=3.53\,\kB T_{\mathrm c}}$，材料全约掉；两个积分只给数。旁白：和平均场的伊辛模型一个写法（`tp.ising-model`，不在链上）。
  7. 同位素：${\omega_{\mathrm D}\propto M^{-1/2}}$，开头那件事就有了。
  8. 四条事实全还上：成对、同一个波函数、电流、只进表面。「刚」的完整证明 **【叙述】**。
  - 旁白：$e^{-1/N(0)V}$ 按吸引一阶一阶展开，每一阶都是 0。量子场论里强作用的尺度、电场撕开真空，都是这个样子。
- **例题**：例 1 铝：一对电子大小约 $2\,\mu\mathrm m$，这么大的地方里还有上千万对〔算〕。它们不是一颗颗小分子。例 2 铝膜对哪种微波透明：由 ${T_{\mathrm c}=1.18}$ 开算出界线约 $87\,\mathrm{GHz}$〔算〕，低的不吸收，高的吸收。
- **量到的数**：1957 年起由微波量铝，$2\Delta$ 在 $3.04$ 到 $3.50$ 个 $\kB T_{\mathrm c}$ 之间〔搜〕，理论说 $3.53$。
- **题目点子**：
  1. ◇ 易 **指数是多少。** 平均质量从 $199.5$ 换成 $203.4$，转变温度从 $4.185$ 开降到 $4.146$ 开〔记，教科书里常见，原文要核〕。求 ${T_{\mathrm c}\propto M^{-\alpha}}$ 的 $\alpha$。$0.48$〔算〕。两组的温度只差 $0.04$ 开，这个指数靠得住几位？
  2. ◇ 思 **导电最好的反而不超导。** 铜、银、金冷到多低也没有超导，铅和汞在常温下导电很差，偏偏会。为什么？室温的电阻和成对靠的是同一样东西。耦合 $N(0)V$ 从 $0.3$ 降到 $0.1$，铜的 $T_{\mathrm c}$ 落到 $0.02$ 开以下〔算〕。
  3. ◇ 中 **一个机械工程师的结。** 1960 年，吉埃弗在铝和铅之间留一层氧化膜，电压不够就没有电流。由 ${T_{\mathrm c}=7.19}$ 开，理论给铅 ${2\Delta=2.19\,\mathrm{meV}}$；量到约 $2.7$〔记〕。多出来的说明什么？答：铅里的吸引不弱，模型的「弱」不成立，不是整套错了。
  4. ◇ 难 **都能被推翻。** 布洛赫开玩笑说，任何超导理论都能被推翻。爱因斯坦 1922 年也猜过一个：电流沿着一条条首尾相接的分子链走。他自己说出一个能检验的后果，昂内斯一做就否掉了〔搜〕。换两种金属接起来，照他的说法会怎样，照 BCS 会怎样？
  5. 难 把费米海拿走，三维里两个电子要多强的吸引才捆得住？用同一条方程，换成 $\sqrt\epsilon$ 的态密度。
- **难处**：全领域最难的一节，三道坎连着。第一道（吸引的来历）不推，只要读者信「慢」。第二道是全节的心，用能量的格子画一张图：费米海把低处占满，剩下的状态紧挨着费米面，密密一排，所以再弱也捆得住。第三道只问一对。
- **写超了怎样拆**：在第 2、3 条之间断开，前一节叫 `cooper-pairs`「库珀对」（第 1、2、7 条和同位素），后一节还叫 `bcs-theory`。这个 id 现在不占，真要拆再来问。

### 3.16 `josephson-effect` 约瑟夫森效应（第 41 层，118 分钟）

- **开头的问题**：剑桥一个 22 岁的研究生算出，成对的电子能一起钻过绝缘层，不加电压也有电流。拿过诺贝尔奖的巴丁在论文里加了一句，说这不可能。1962 年 9 月，两个人在伦敦的会上当面对质〔搜〕。谁对？
- **讲解主线**：
  1. 两块各有一个相位。写两个状态的方程，${I=I_{\mathrm c}\sin\varphi}$，${\dot\varphi=\frac{2eV}\hbar}$。**【全】**
  2. 不加电压有电流，加了电压反而来回振荡，每微伏 $483.6\,\mathrm{MHz}$。
  3. 磁场穿过一个结：和单缝衍射一样的图样，${I_{\mathrm c}\left|\frac{\sin\pi\Phi/\Phi_0}{\pi\Phi/\Phi_0}\right|}$。两个结并联：双缝。**【全】**
  4. 反过来照微波，电压排成台阶。2019 年起，$h$、$e$ 是定义值，伏特就靠它。
  5. 能量 $-E_J\cos\varphi$：一只摆。非简谐，所以能只用最低两级。旁白：`qm.perturbation-theory` p3 里那个没有来历的余弦就是它（不在链上）。
  6. 很大的东西也会隧穿：2025 年诺贝尔奖〔搜〕。
- **例题**：例 1 两个结并成一圈，电流随磁场摆。圈的面积 $1\,\mathrm{mm^2}$，心脏的磁场约 $10^{-10}\,\mathrm T$，够摆一整下的二十分之一〔算〕，所以量得到心跳。例 2 1963 年夏皮罗给结照微波，电压排成台阶〔搜〕。频率取 $9.3\,\mathrm{GHz}$〔记〕，台阶隔 $19.2\,\mu\mathrm V$，倒推 $\frac{2e}h$〔算〕。
- **量到的数**：用它量出的 $\frac{2e}h$ 把精细结构常数改了百万分之二十一（题 2）。
- **题目点子**：
  1. ◇ 中 **原来早就看见过。** 在罗厄尔认出它以前，做隧道结的人已经见过不加电压的电流，都当作膜穿了孔。1963 年他怎样证明不是短路？加一点磁场：$0.1\,\mathrm{mm}$ 宽的结，$2.6$ 高斯就掉到 0〔算，膜的厚度取 $80\,\mathrm{nm}$〕，地磁场也够添乱。短路不怕这点磁场。
  2. ◇ 中 **一块冷金属改了量子电动力学。** 1967 年以前，精细结构常数取 $\frac1{137.0388}$，氢的超精细分裂和理论对不上几十个百万分之一。用约瑟夫森结量了 $\frac{2e}h$，换成 $\frac1{137.0359}$〔搜〕。两个数差 21 个百万分之一，分裂正比于它的平方，改了多少？42 个〔算〕。错的原来是哪一边？
  3. ◆ 易 **10 伏要串几个。** 一个结照 $75\,\mathrm{GHz}$ 的微波，一级是 $155\,\mu\mathrm V$。要凑出 $10$ 伏，只用第一级，串多少个？六万四千多个〔算〕，一片芯片上全得好用。为什么不同材料、不同大小的结，台阶一点不差？
  4. ◇ 思 **巴丁的道理。** 他说：一个电子钻过去的机会很小，两个一起钻，机会该是平方，小到看不见。这句话漏了什么？答：两块共用的相位使两步的振幅相加，电流和一步的同一级。
  5. ◇ 难 1985 年的电路，多冷才看得见隧穿？冷到 ${T^*=\frac{\hbar\omega_{\mathrm p}}{2\pi\kB}}$ 以下。小摆动取 $3\,\mathrm{GHz}$，$23\,\mathrm{mK}$〔算〕。再冷，逃出来的快慢就不变了，这说明什么？
- **难处**：不难，式子少，是段四的甜点。

### 段五　越脏越准：拓扑

### 3.17 `anderson-localization` 安德森局域化（第 41 层，120 分钟）

- **开头的问题**：一张透明片挡掉 $8\%$ 的光。一百张叠起来还透多少？1862 年斯托克斯按光线算，还有一成。1997 年有人真拿一叠透明片照了照：是一面镜子〔搜〕。
- **讲解主线**：
  1. 两张之间来回反射。不管相位，$\frac RT$ 相加，${T=\frac1{1+N\frac{R_1}{T_1}}}$。**【全】** 这就是欧姆定律：电阻正比于长度。
  2. 管相位：${T_{12}=\frac{T_1T_2}{|1-\sqrt{R_1R_2}\,e^{i\theta}|^2}}$。间隔乱，$\theta$ 均匀地乱，$\ln|1-ae^{i\theta}|$ 的平均是 0（展开成级数，各项平均都是 0）。于是 $\langle\ln T\rangle$ 相加，${T_{\text{典型}}=T_1^N}$。**【全】**
  3. 定义局域化长度。欧姆定律是把相位弄丢以后才有的。
  4. 兰道尔公式：一条通道的电导是 $\frac{e^2}hT$。**【全】** `integer-quantum-hall` 还要用。
  5. 二维、三维：安德森 1958 的问题；1979 年四个人的标度论证，${\beta(g)=\dv{\ln g}{\ln L}}$，$g$ 大时是 ${d-2}$，$g$ 小时是 $\ln g$，中间连起来。一维、二维全局域，三维有一个门槛。**【思路】**，论证写全，写明不是证明，没有磁场、没有自旋-轨道耦合。
  6. 弱局域化：一圈正着走、倒着走相位总一样，回到原处的机会翻倍。**【全】** 加磁场就破坏它。
- **例题**：例 1 一百张透明片：光线 $10\%$，波 $0.024\%$〔算〕。例 2 一根 $50\,\mathrm{nm}$ 见方的铜丝，要 $3.8\,\mathrm{mm}$ 长电阻才到 $\frac h{e^2}$〔算〕，那以前相位早丢了，所以平常看不见。
- **量到的数**：2016 年一个大学的教学实验室，拿 0 到 100 张透明片一张张加，透过的光照 $e^{-0.064N}$ 往下掉，一路都是指数；光线的式子对不上〔原，arXiv:1603.07913〕。贝里和克莱因 1997 年自己量到多少，没有查到，写稿时查原文。
- **题目点子**：
  1. ◇ 中 **不超导，为什么也是 $2e$？** 1981 年，沙尔文父子在一根石英丝上镀了一层镁，沿轴加磁场，电阻来回摆，周期是 $\frac h{2e}$〔搜〕。镁不超导。是不是也有成对的电子？答：不是。同一圈正着走和倒着走，相位各差 ${\pm2\pi\frac{e\Phi}h}$，两者之差是两倍。
  2. ◇ 思 **二十年的官司。** 1997 年有人说，在砷化镓粉末里看到光被局域化，透过的光随厚度按指数变小。有人说这只是被吸收了。后来另一组改看时间，又被查出是材料自己发的荧光〔搜〕。读者设计：量什么，才分得开「被吸收」和「被困住」？（2023 年，计算说介质小球做不到，金属小球能。）
  3. ◆ 易 **买一叠回来照。** 60 张，典型的透过率是 $0.67\%$，许多叠的平均却是 $6.7\%$，差十倍〔算〕。你手上这一叠，看到的多半是哪一个？
  4. ◇ 难 **没有几个人信。** 安德森 1958 年的论文，头十年只被引了三十来次。起头是一个实验：硅里施主的自旋，过了几秒几分钟还守在原地〔搜〕。照扩散算早该散开了。读者由「隔壁的能量对不上」说明它为什么不走。
  5. 难 证明 ${\frac2T-1}$ 平均以后相乘，所以 $\langle\frac1T\rangle$ 也按指数长，长得比 $\frac1{T_{\text{典型}}}$ 快。再给一张算好的 $\langle T\rangle$ 的图：三种平均给出三种长度。平均的 $T$ 是哪些样品撑起来的？和题 3 对着看。
- **难处**：「平均」有好几种。先光后电子。让读者自己发现平均的 $T$ 骗人，再定义典型的 $T$。

### 3.18 `integer-quantum-hall` 整数量子霍尔效应（第 42 层，125 分钟）

- **开头的问题**：电阻表上是 $25812.807\,\Omega$ 的整数分之一。样品换一块，脏一点，剪歪了，还是这个数。电阻怎么会不看样品？
- **讲解主线**：
  1. 二维的电子从哪里来（场效应管、两种半导体的界面），半页。电阻、电导都是二阶矩阵，$\rho_{xx}$ 和 $\sigma_{xx}$ 能同时是 0。**【全】**
  2. 放满 $\nu$ 级：${n=\nu\frac{eB}h}$（引 `qm.aharonov-bohm` p6），经典公式给 ${R_{\mathrm H}=\frac h{\nu e^2}}$。**【全】** 可是这只在一个点上。
  3. 没有杂质就没有平台。换到以 $\frac EB$ 运动的参考系，电场没了，${\vb J=ne\vb v}$，${\rho_{xy}=\frac B{ne}}$ 永远是一条斜线，电子之间怎样作用都一样。**【全】**，两行。
  4. 杂质把大多数状态困在等高线上，不运电流，只当水库。费米能级在它们中间移动时，电流不变。`anderson-localization` 的用处就在这里。
  5. 边上：电子沿墙跳着走，只有一个方向，碰到杂质也没有地方可退。兰道尔公式给 ${R_{xx}=0}$、${R_{\mathrm H}=\frac h{\nu e^2}}$。**【全】**
  6. 劳克林的泵：把样品卷成圈，加进一份磁通量，一切复原，只能有整数个电子从这边送到那边。**【全】**，条件写明（费米能级处的状态都被困住）。
  7. 今天的电阻标准：${R_{\mathrm K}=25812.807\ldots\,\Omega}$，2019 年起是准确的定义值。
- **例题**：例 1 ${n=4\times10^{15}\,\mathrm{m^{-2}}}$，第四个平台的中心在 $4.1\,\mathrm T$〔算〕。例 2 四个接点的样品，由边上的电流求各处的电压。
- **量到的数**：1980 年量到 $25812.68(8)\,\Omega$〔搜〕，和今天的定义值差百万分之五。
- **题目点子**：
  1. ◇ 难 **没有边，还有没有？** 有人说全靠边上的电流。1992 年，莫斯科附近的一个组和冯·克利青用圆环做。内圈、外圈之间没有一条连着的边〔搜，只见条目和后来的转述，内容写稿时读原文〕。电压加在内外圈之间，平台上电流是 0。再慢慢改磁场，电荷却一份一份从内圈到了外圈。每多一份 $\frac he$，过去几个？答：放满几级就几个。这就是劳克林的泵。
  2. ◇ 易 **一块硅片量出 $\frac1{137}$。** 1980 年那篇论文的题目不是「量子霍尔」，是「定精细结构常数的新办法」〔搜〕。由他量到的 $25812.68(8)\,\Omega$ 和光速、真空磁导率（那时是定义值）求 $\frac1\alpha$。答：$137.0353$〔2026-12-29 重算，原来写的 $137.0354$ 末位不对〕。第二问：长宽只知道百分之一，为什么不要紧？二维的霍尔电阻里长和宽正好约掉。
  3. ◇ 中 **不用冷的一次。** 2007 年，石墨烯在室温、$45\,\mathrm T$ 下看到平台〔搜〕。头一道空档 $v\sqrt{2e\hbar B}$（当已知，来历见 `fermi-surfaces` 题 4）合 $2800$ 开。砷化镓同样的磁场里也有 $900$ 开〔算〕，比室温高得多，室温下却看不见，还差什么条件？
  4. 难 ${\sigma_{xx}=0}$ 时，沿电流方向的电压是 0。那它是理想导体吗？求两个接点之间真正耗掉的功率，说出热从哪里出来（对角的两个角）。
  5. ◇ 思 1975 年已经有人算到放满时电导该是整数倍〔搜〕。为什么那不算预言了这个实验？要做一只更好的电阻标准，样品是越纯越好吗？
- **难处**：平台的道理。一定要先做主线第 3 条，让读者看到干净反而不行。

### 3.19 `berry-phase` 贝里相位与陈数（第 37 层，120 分钟）

- **开头的问题**：磁场慢慢转一圈，转回原样，一丝不差。跟着它转的中子却没有回到原样。少了什么，还是多了什么？第二段：几十年里，教科书说慢慢变的时候多出来的那个相位可以约掉；1984 年，贝里算了一下，约不掉〔教科书的原话没有查到，写转述〕。手臂走过八分之一个球面、手心转 $90^\circ$ 的戏法是 `rep.lie-algebras` 的开头，这里只回指。
- **讲解主线**：
  1. 慢慢变，留在同一级：绝热近似。用一阶微扰估出要多慢 **【全】**，定理 **【叙述】**。
  2. 走完一圈，除了 $e^{-\frac i\hbar\int E\dd t}$，还多一个 ${\gamma=i\oint\braket{u}{\nabla u}\cdot\dd\vb R}$。**【全】**
  3. 每一点的相位随便改，走不闭合的路时 $\gamma$ 可以改没；闭合一圈时改不掉：乘上去的相位走完一圈接不上头。**【全】** 老办法错在这里。
  4. 贝里曲率：由斯托克斯公式把一圈变成一片。另一条式子不用对状态求导，只要矩阵元。**【全】**
  5. 自旋二分之一：${\gamma=\mp\frac12\times}$ 立体角。**【全】** 像一个磁单极子坐在能级相碰的地方。
  6. 阿哈罗诺夫-玻姆是它的特例。平行移动（`dg.covariant-derivative`）是它的亲戚，写成旁白。
  7. 闭曲面上的总和是 $2\pi$ 乘整数，叫陈数。两片接起来，接缝上的相位要转整数圈。**【全】**，不讲丛。
- **例题**：例 1 实的二阶矩阵 $\begin{pmatrix}x&y\\y&-x\end{pmatrix}$，绕原点一圈，本征矢变号。拿纸笔就能走一遍。例 2 自旋跟着锥形转的磁场，磁场和轴的夹角 $60^\circ$，相位是 $-\frac\pi2$〔算〕。
- **量到的数**：1987 年中子的读数对立体角是一条直线（题 1）。
- **题目点子**：
  1. ◇ 中 **斜率是一半还是一？** 1987 年，比特和杜伯斯让中子穿过扭成一整圈螺旋的磁场，改变磁场的倾角，就改变那一圈张开的立体角〔搜〕。每个状态带回的是立体角的一半。他们画出的直线，斜率却是 1。错了吗？答：没有。量到的是自旋转过的角，等于朝上、朝下两个状态的相位之差，一个 $+\frac12$，一个 $-\frac12$。头几个点偏低，因为那里转得不够慢〔原，arXiv:2308.01608〕。
  2. ◇ 中 **绕着弹簧走的光。** 1986 年，富田和乔瑞宇让光穿过绕成螺旋的光纤。光纤自己不改变偏振，出来的偏振面却转了〔搜〕。一圈长 $s$、螺距 $p$ 时转 $2\pi\bigl(1-\frac ps\bigr)$。${\frac ps=0.8}$，转 $72^\circ$〔算〕。把螺旋压扁一点、方向走的一圈面积不变，结果变不变？
  3. ◇ 易 **早了二十八年。** 1956 年，班加罗尔的潘查拉特南让一束光的偏振依次变成三种，再变回来，发现相位多了一点，等于球面三角形面积的一半。贝里当时不知道〔搜〕。读者用自旋二分之一的结果算一个八分之一球面：$\frac\pi4$。
  4. 难 磁场转一圈，自旋是 $j$ 的状态带回 ${-m\times}$ 立体角。证它，再说光子为什么是整份、中子为什么是半份。
  5. 思 两级相碰的点搬到圈外，相位怎样变？为什么要变就得穿过那个点？
- **难处**：式子短，意思难抓。先做例 1，箭头反了。再问怎样预先知道会反。定义在这以后。
- **约定**：$\gamma$ 的正负号照第 2 条定死。以后各节的 $\sigma_{xy}$ 只管大小，见 5.2。

### 3.20 `chern-insulators` 陈绝缘体与量子反常霍尔效应（第 43 层，120 分钟）

- **开头的问题**：量子霍尔要好几特斯拉的磁场。把磁场关掉，那个整数还能不能留下来？1988 年，霍尔丹在蜂窝格子上写了一个模型：能。二十五年以后，清华的薛其坤和同事在一层磁性薄膜里量到了〔搜〕。
- **讲解主线**：
  1. 先数两头剩谁。照 `tight-binding` 题 5 的两种拉手：里面一样是绝缘体，两头一种剩、一种不剩，中间不断开一次就换不过去。这是最小的例子，纸笔就能做。
  2. 把两种链接在一起，接缝处能量的正负变号。用 `tight-binding` 第 5、6 条的直线能带写成一维的两行方程，解出接缝上那个零能的状态，不管变号的地方怎样弯。**【全】** 两行自己写，不引量子场论的 `dirac-equation`，它不在链上。
  3. 二维。电场使 $\vb k$ 慢慢移动，状态带进一点别的带，多出一份横着走的速度：${-\dot{\vb k}\times\vb\Omega}$。用一阶微扰 **【全】**。这改了 `qm.bloch-electrons:149` 那条「当已知」的公式。
  4. 填满的带：$\sigma_{xy}$ 的大小是 $C\frac{e^2}h$，$C$ 是陈数。1982 年，索利斯他们四个人。**【全】** 布里渊区首尾相接，是一个环面，所以是整数。还上 `qm.bloch-electrons:63` 的「$u_{\vb k}$ 可以选得光滑」：一维可以，二维有时不行。
  5. 有一点质量的狄拉克锥，曲率的总和是 $\pm\frac12$，看质量的正负号。**【全】** 霍尔丹的模型有两个锥：同号抵消，异号凑成 1。
  6. 要改整数，非关一次能隙不可。所以两块陈数不同的绝缘体挨着，缝上一定有零隙的状态：就是第 2 条的那一个，沿着缝跑起来。**【全】** 真空也算一块，陈数 0。
- **例题**：例 1 霍尔丹模型的相图：${\lvert M\rvert<3\sqrt3\,t_2\lvert\sin\phi\rvert}$ 时陈数是 $\pm1$〔算，格点上数过〕。例 2 陈数是 2 和 $-1$ 的两块挨着，缝上有几条路、各往哪边走：三条，全往一边。
- **量到的数**：2013 年，$30\,\mathrm{mK}$、不加磁场，霍尔电阻约 $\frac h{e^2}$（题 4）。
- **题目点子**：
  1. ◇ 中 **为什么要正反两份磁场。** 霍尔丹在每个六边形里放了磁场，一处朝上，一处朝下，加起来正好是 0。总数是 0，为什么还非放不可？答：时间倒过来还一样的话，$\vb k$ 和 $-\vb k$ 的曲率正好相反，加起来总是 0。要整数，就得把时间反演弄坏，不必真有磁场。
  2. ◇ 难 **赤道上的波。** 2017 年，三个人算了地球大气和海洋的波：科里奥利力过赤道变号，像质量变号〔搜〕。两边的陈数差 2，所以赤道上恰好有两种波只往东送能量。厄尔尼诺以前，暖水就是跟着其中一种往东走的。海岸、风暴挡得住它吗？说出哪一步和霍尔丹的模型一样。
  3. ◇ 难 **半个电子。** 1979 年苏武沛、施里弗、黑格算聚乙炔：两种拉手的交界处有一个零能的状态，它从上下两条带里各借走半个〔搜〕。填上、不填，电荷各是多少？算上两种自旋呢？答：带电的没有自旋，有自旋的不带电。电子的两样性质拆开了。
  4. ◇ 易 **差一点到整数。** 2013 年的数：$\rho_{yx}$ 约 $\frac h{e^2}$，$\rho_{xx}$ 还剩 $0.098\frac h{e^2}$〔搜〕。算 $\sigma_{xy}$，约 $0.99\frac{e^2}h$〔算〕。剩下的 $\rho_{xx}$ 从哪里来，还要不要紧？
- **难处**：一张图贯到底：两块平原中间一道沟。横轴是位置，纵轴是能隙的正负，沟底就是边上的状态。陈数只当平原的编号。先做第 1、2 条，它们最具体。

### 3.21 `topological-insulators` 时间反演与拓扑绝缘体（第 44 层，110 分钟）

- **开头的问题**：一块绝缘体，切窄一半，电导不变；再切窄，还是不变。电流根本没走中间，只走两条边。`chern-insulators` 说过，不弄坏时间反演，整数就是 0。整数是 0，边上凭什么还导电？
- **讲解主线**：
  1. 时间反演：把录像倒着放。自旋反过来，动量反过来，$i$ 变成 $-i$。还上 `qm.symmetries:224` 的反酉变换。
  2. 自旋二分之一的 ${\hat\Theta^2=-1}$，所以每一级至少两重（克拉默斯）。**【全】**，五行。
  3. 两种自旋可以一个陈数 $+1$、一个 $-1$，加起来是 0。边上一去一回，自旋相反。
  4. 普通的杂质散射不了：${\bra{\Theta\psi}\hat V\ket\psi=0}$。**【全】**
  5. 边上状态多了会怎样：能量随 $k$ 的线，在 ${k=0}$ 和区边上都得成对。怎样连，决定去不去得掉。讲解只讲连的规矩，数奇偶留给题 5。
  6. 碲化汞：薄了是普通绝缘体，厚过 $6.3\,\mathrm{nm}$ 就翻过来。自旋-轨道耦合为什么要重元素（引 `qm.spin-orbit-coupling`）。
  7. 三维的表面态 **【叙述】**：表面上只有一个锥。
- **例题**：例 1 一个自旋二分之一的电子在任意的电势和自旋-轨道耦合里，证明它的能级成对，加一点磁场就分开。例 2 碲化汞的两端电阻 ${\frac h{2e^2}=12.9\,\mathrm{k\Omega}}$，再把接点放成四个、六个，各量到多少。
- **量到的数**：1 微米长的样品，电导约 $\frac{2e^2}h$，和宽度无关〔原，arXiv:0710.0582〕。
- **题目点子**：
  1. ◇ 易 **切窄了电阻不变。** 2007 年，维尔茨堡的人把碲化汞的样品做成 $1.0\times1.0$、$1.0\times0.5$ 微米两种，电导都约 $\frac{2e^2}h$〔原〕。这说明电流在哪里？薄于 $6.3\,\mathrm{nm}$ 的对照片为什么要做？20 微米长的那一只只剩 $0.3\frac{e^2}h$，是道理错了吗？
  2. ◇ 中 **猜对了道理，挑错了材料。** 2005 年，凯恩和梅莱说石墨烯就是这样的绝缘体。2019 年真的量到了它的能隙：$42.2\,\mu\mathrm{eV}$〔搜〕。要冷到多低才看得见？约半开〔算〕。碳是 6 号，汞是 80 号，自旋-轨道耦合大致按 $Z$ 的四次方长，差几倍？三万倍。换材料的人想的就是这个。
  3. ◇ 难 **一点点磁场。** 1.4 开时，垂直加上半高宽只有 $28\,\mathrm{mT}$ 的磁场，边上的电流就断了〔原〕。照自由电子算，这点磁场给一个自旋的能量只有热能的 $3\%$ 上下〔算〕。它不是推，是解除了一条禁令。哪一条？为什么普通的金属不在乎？
  4. ◇ 中 **数一数电子是奇是偶。** 1930 年克拉默斯发现，电子的个数是奇数的离子，不管周围多不对称，能级总是至少两重〔记〕。铈离子的 $4f$ 层有 1 个电子，镨离子有 2 个。冷到底，哪一种可以完全没有磁性？要拿绝热去磁冷到千分之几开，挑哪一种？答：镨可以没有；挑铈。`tp.paramagnetism` p8 里的硝酸铈镁就是它。
  5. 思 一对边上的状态杀不掉，两对就能凑成能隙。画出能量随 $k$ 的线，数它们过费米能级几次，说出为什么只分奇偶。
  6. 思 石墨烯总有两个锥，拓扑绝缘体的表面只有一个。为什么一张真正的二维薄片做不到一个？没有磁场时，把两个面拆开看，另一个锥去哪里了？
- **难处**：读者会把第 3 条听成「两份量子霍尔」。要讲清：自旋不守恒时也站得住，靠的是第 2 条，不是自旋。

### 3.22 `fractional-quantum-hall` 分数量子霍尔效应（第 43 层，125 分钟）

- **开头的问题**：1981 年 10 月，崔琦和施特默把更干净的样品放进更强的磁场，本想看电子排成晶体。在三分之一的地方冒出一个平台。整数的道理要整数个电子，这里哪来的三分之一？
- **讲解主线**：
  1. 填三分之一，最低一级里空位多的是，动能人人一样，微扰论无从下手。只剩排斥说了算。
  2. 最低一级的波函数是 $f(z)e^{-|z|^2/4\ell^2}$，$f$ 是多项式。对称规范下 **【全】**。
  3. 就讲「猜」。三条要求：在最低一级、反对称、两两躲开。两个电子是 $(z_1-z_2)^m$，$m$ 是奇数；许多个就是 $\prod(z_i-z_j)^m$，拉夫林 1983。数最高次，占满 $\frac1m$。**【全】** 密度均匀靠和等离子体的比方，**【叙述】**，只画图。
  4. 三分之一的电荷：在一点加进一份磁通量，由 $\sigma_{xy}$ 推走的电荷正好是 $\frac em$。**【全】**
  5. 一个绕另一个一圈，多出的相位是 $\frac{2\pi}m$。用贝里相位、数圈里少了多少电子 **【全】**。二维里绕一圈不等于没绕，所以不必是玻色子或费米子。
  6. 实验：1997 年由噪声量到 $\frac e3$；2020 年量到 $\frac{2\pi}3$〔搜〕。
  7. 不加磁场的版本：2023 年转角的二碲化钼，2024 年五层石墨烯〔搜〕。填 $\frac52$ 的那一个、非阿贝尔的，到 2026 年 12 月还没有查到公认的编织实验。**【叙述】**，写稿时重核。
- **例题**：例 1 三个电子的劳克林波函数，展开看每个电子怎样看别人。例 2 $15\,\mathrm T$ 下，排斥约 $200$ 开、能级的空档约 $300$ 开〔算〕，为什么还能只看最低一级。
- **量到的数**：$\frac e3$，由噪声。
- **题目点子**：
  1. ◇ 中 **听雨点有多大。** 雨打在铁皮上，听声音知道雨点大小。电流也一样：噪声 ${S=2qI}$。1997 年两个组就这样量〔搜〕。通 $100\,\mathrm{pA}$，噪声是 ${1.07\times10^{-29}\,\mathrm{A^2/Hz}}$（设的数），每一滴带多少电？$\frac e3$〔算〕。为什么一定要弱弱地漏过去，不能正常地流？
  2. ◇ 易 **桌上量出三分之一。** 当年的样品 ${n=1.23\times10^{15}\,\mathrm{m^{-2}}}$。整数 1 的平台中心该在几特斯拉？新平台中心在 $15.3\,\mathrm T$，填了几分之几？答：$5.1\,\mathrm T$，三分之一〔算〕。
  3. ◇ 思 **在强磁场里走直线。** 填一半时，磁场有十来特斯拉，电子却像没有磁场一样走直线。1989 年贾因说：每个电子绑上两份磁通量，剩下的场正好是 0。照这个主意，别的平台该在哪些分数？答：$\frac p{2p\pm1}$：$\frac13$、$\frac25$、$\frac37$……$\frac23$、$\frac35$……和量到的比。
  4. 难 证 $\prod(z_i-z_j)^3$ 里，任意两个电子靠近时，概率按距离的六次方变小。和放满一级时的二次方比。
  5. 思 为什么三维里没有这种粒子？把绕一圈的绳子从上面提过去。
- **难处**：微扰论帮不上忙，波函数是猜的。`qm.aharonov-bohm` p1 用过 2019 年的干涉仪和 $\frac e3$，这里不重问，只回指。

### 段六　还没有答案

### 3.23 `unconventional-superconductors` 还没有答案的超导（第 42 层，120 分钟）

- **开头的问题**：三块晶体转成不同的角度，拼在一起，上面刻一只小环。冷下去，没有加磁场，环里自己有了半份磁通量。普通的超导环只许整份。半份从哪里来？
- **讲解主线**：
  1. 1986 年以后的一张表：铜氧化物、铁的、镍的、加高压的氢化物、转角石墨烯。每一格写两列：定了什么，没定什么。近几年的几条消息也放进这张表，表要能单独改。
  2. 定了的：还是成对，一对是 $2e$（磁通量子）；母体是莫特绝缘体，掺一点就好，掺多了又没了。
  3. 对的样子：${\Delta(\vb k)\propto\cos k_xa-\cos k_ya}$，四个瓣，正负相间。绕三个结的环多出一个 $\pi$，最省的是半份磁通量。**【全】** 旁边的 0 个、2 个结的环留给题 2，正文不说。
  4. 排斥也能配对，只要能隙在两处取相反的号。两块费米面的能隙方程 **【全】**。所以不一定要声子。
  5. 没定的：赝能隙是什么；电阻为什么从很低到很高一直正比于 $T$；费米面怎么变成小水塘。写明现在有哪几派，不替谁下结论。
  6. 转角石墨烯：转 $\theta$ 角，花样的格子大 $\frac1{2\sin(\theta/2)}$ 倍。$1.05^\circ$ 时 $13.4\,\mathrm{nm}$，一格一万两千个原子〔算〕。能带在约 $1.1^\circ$ 变平，用「跳一次省多少、层间耦合多大」估 **【思路】**，准确的 **【叙述】**。
  7. 怎样验一条消息：零电阻、赶走磁场（冷进去也要赶）、转变随磁场移动、同位素、别人做得出、原始数据给得出。
- **例题**：例 1 转角石墨烯的格子。例 2 三个结的环，电流够大才有半份：${\frac{2\pi LI_{\mathrm c}}{\Phi_0}>1}$〔算〕。
- **量到的数**：三晶环里的半份磁通量，1994 年〔搜〕，写稿时取原文的读数和误差。
- **题目点子**：
  1. ◇ 中 **2023 年夏天的那块石头。** 有人说一种掺铜的铅磷灰石在室温常压下超导。证据：$104\,^\circ\mathrm C$ 附近电阻忽然掉下去；一小片斜着浮在磁铁上。几个星期以后别的组找到了真凶〔搜〕。读者推：样品里混着硫化亚铜，它在约 $104\,^\circ\mathrm C$ 换一种结构，电阻掉三四个数量级，升温降温还不重合。哪一条一开始就不够？
  2. ◇ 易 **三块晶体。** 1994 年崔章琪和柯特利做开头那件事。旁边还刻了有 0 个、2 个结的环，都没有半份〔搜〕。为什么要做它们？数每只环里正负号翻了几次。
  3. ◇ 难 **减掉背景以后。** 一篇 2020 年说含碳的硫化氢在室温超导的论文，2022 年被期刊撤回，理由是处理数据的办法没有说清楚；作者不同意撤〔搜〕。争的是：公布的曲线，和减去的背景、和原始读数对不对得上。给三列数：读数、背景、相减以后的（数是设的）。问哪一列不可能是真的原始数据。答：看零碎的起伏，相减以后的该最大，要是有一列「原始」读数反而最平，次序就反了。只写论文，不写人名。
  4. 中 $300$ 开时，照 $\frac\hbar{\kB T}$ 撞一次，隔 ${2.5\times10^{-14}\,\mathrm s}$，电子只走约 $50\,\text{Å}$〔算，速度取 $2\times10^5\,\mathrm{m/s}$〕。再热一些，走的路比一个原子还短，电阻该停住不涨了。铜氧化物不停。这句「该停住」用了什么假设？
  5. 思 高温超导和普通超导，哪几条实验结果一样，所以 BCS 哪一部分一定还对？
- **难处**：不变成新闻。每条都问「怎么知道的」，不问「多少度」。**写稿时整节的现状要重新联网核。**

---

## 4. 和已写小节的衔接

### 4.1 和量子场论（批次 36）的分工

共用小节的 id、放法照核稿意见，写在批次 36 里，这里只引：

| 工具 | 放哪里 | 这边怎样用 |
| --- | --- | --- |
| 二次量子化 | `physics.quantum-mechanics.second-quantization`「产生与湮灭算符」，第 38 层，写在批次 36 | 三节列为前置：`mott-insulators`、`superfluidity`、`bcs-theory` |
| 路径积分 | `physics.quantum-mechanics.path-integrals`「路径积分」，写在批次 36 | 这 23 节一处也不用 |
| 格林函数 | 不单开 | 静态的引 `pde.greens-functions`。许多粒子的格林函数、图形展开不讲 |

`second-quantization` 要讲到四件，这边才接得上，写稿、审稿时逐条对：

1. 两类算符的对易、反对易关系。
2. 单体、两体算符的写法，带自旋下标。
3. 格点上的算符和动量的算符互换：${\hat c_{\vb k}=\frac1{\sqrt N}\sum_{\vb R}e^{-i\vb k\cdot\vb R}\hat c_{\vb R}}$，跳动的能量变成对角。
4. 费米海写成一串 $\hat c^\dagger$ 作用在真空上。`bcs-theory` 从头到尾靠它。

别的东西谁先讲、谁来引：

| 内容 | 在哪里下定义 | 另一边 |
| --- | --- | --- |
| 序参量、自发对称破缺 | `landau-theory` | 量子场论的 `spontaneous-symmetry-breaking` 列它为前置。戈德斯通定理由那边证，`spin-waves` 给例子 |
| 重整化群、不动点、有关和无关 | `real-space-renormalization` | 量子场论只定义「跑动的耦合」，旁白提一句，不列前置 |
| 光子在超导体里变重 | `meissner-effect` 末尾 | 给量子场论的希格斯机制当现成的例子 |
| 相对论的朗道能级 | 量子场论的 `dirac-equation` | 石墨烯的那条由 `fermi-surfaces` 题 4 从量子条件推，不靠那边；旁白可以指过去 |
| 贝里相位、陈数 | `berry-phase` | 量子场论要用时引这里 |
| 狄拉克方程的一维写法、质量变号 | 两边各写两行，旁白互指 | `chern-insulators` 不在 `dirac-equation` 后面，不能引 |
| 克拉默斯-克勒尼希 | 两边都不单设 | 量子场论的 `vacuum-polarization` 自己证要用的一条 |
| 铁磁体只有一种波、反铁磁有两种 | `spin-waves` 正文讲 | 量子场论只问为什么 ${\omega\propto k^2}$ 和少一种总在一起 |

两边都写安德森那篇文章时，统一写 1963 年（1962 年 11 月收稿）。

### 4.2 还上哪些旧许诺

| 旧处 | 由哪一节还 |
| --- | --- |
| `qm.aharonov-bohm:303` 四条事实 | 磁场只进表面、电流正比于概率流：`meissner-effect`。成对、同一个波函数：`bcs-theory`。两块之间的相位：`josephson-effect` |
| `qm.bloch-electrons` p8、`em.dc-circuits` p8 超导的机理 | `bcs-theory` |
| `em.magnetization:136`、`em.magnetic-intensity:243` 挡住磁场 | `meissner-effect` |
| `tp.bose-einstein-condensation:295` 二维的另一种转变 | `quantized-vortices` |
| `tp.bose-einstein-condensation:344`、p7 流动没有阻力 | `superfluidity` |
| `tp.ising-model:262` 到 `:272` 的指数、`tp.van-der-waals` p8 | `real-space-renormalization`。昂萨格的解仍旧不证 |
| `tp.fluctuations:178`、`:186` 疏密的团 | `landau-theory` |
| `tp.debye-model:28`、`:36` 简正模的个数、声子 | `phonons` |
| `qm.band-structure:352` 氧化钴 | `mott-insulators` |
| `qm.band-structure:357`、`tp.mean-free-path` p7 电阻的来历 | `electrical-resistivity` |
| `qm.bloch-electrons:63` 选得光滑 | `berry-phase` 证一片一片接不上，`chern-insulators` 用到能带上 |
| `qm.bloch-electrons:149` 磁场里的两条公式 | `fermi-surfaces` 仍当已知，写明；`chern-insulators` 补上漏掉的那一项 |
| `tp.fermi-gas:94` 铜的脖子 | `fermi-surfaces` |
| `em.magnetization:152`、`qm.identical-particles:312` 排齐 | `mott-insulators`、`spin-waves` |
| `qm.symmetries:224` 反酉的变换 | `topological-insulators`，只讲时间反演 |
| `qm.symmetries` p8（3）中子的动量只改几个值 | `crystal-diffraction` |
| `qm.aharonov-bohm` p1、p6 | `integer-quantum-hall`、`fractional-quantum-hall` |
| `qm.perturbation-theory` p3 没有来历的余弦 | `josephson-effect` |

还不上的：`qm.bloch-electrons:137`（不换带的条件）、`:172`（三维的有效质量张量，只在 `fermi-surfaces` 带一句）、`qm.band-structure:265`。

这些旧节写完新节以后要不要加回指，收尾时一起定。动正文的，照规矩退回 `written` 再复核。

### 4.3 不在链上、只能当旁白的

下面这些在学到那一节时不一定学过。只能写成旁白，或者把要用的一句写进题面当已知，推理不能靠它们。

| 节 | 不在链上的 |
| --- | --- |
| `crystal-diffraction` | `qm.band-structure`、`op.fourier-optics` |
| `phonons` | `qm.fermi-golden-rule` |
| `electrical-resistivity` | `tp.mean-free-path`、`em.magnetization`（题 4 的「铁磁」写进题面） |
| `mott-insulators` | `math.abstract-algebra.permutation-parity` |
| `landau-theory` | 一切量子力学；`tp.maxwell-construction` |
| `superfluidity`、`quantized-vortices` | `qm.aharonov-bohm` |
| `bcs-theory` | `tp.ising-model` |
| `josephson-effect` | `qm.perturbation-theory` |
| `anderson-localization` | `op.fabry-perot`（两张之间来回反射自己写三行） |
| `integer-quantum-hall` | `fermi-surfaces`（题 3 的能级当已知） |
| `berry-phase` | `dg.covariant-derivative`、`dg.gauss-bonnet`、`rep.lie-algebras` |

### 4.4 已写小节用过、这里别再问的

- 磁通量子的四条事实、迪弗和费尔班克、外村彰的磁环：`qm.aharonov-bohm`。
- 超导是不是碰撞的尽头，汞为什么蒸得纯：`qm.bloch-electrons` p8。
- 冰和水有没有近路：`tp.phase-transitions` p8。
- 极小的液滴为什么难长出来：`tp.maxwell-construction` p7。
- 食盐和氯化钾排法一样：`la.span-subspaces` p3。
- 二氧化钒的配对、表面态：`qm.band-structure` p1、p6。
- 石墨烯的电子有没有质量：`qm.bloch-electrons` p7。
- 2019 年的分数电荷干涉仪：`qm.aharonov-bohm` p1。
- 两团凝聚体的相位差是不是看出来的：`tp.bose-einstein-condensation` p8。
- 三个自旋的阻挫：`qm.adding-angular-momenta` p6。
- 费曼的故事已经用得够多，这里不拿他当主角。

---

## 5. 术语、记号、单位制

### 5.1 单位

SI，$\hbar$、$c$、$\kB$ 全写，不用自然单位（量子场论那边用）。温度、能量对照时给开和 eV 两种数。磁场用特斯拉；史料里的高斯照原文写一次，再换算。

### 5.2 记号

- 产生、湮灭算符写 $\hat c^\dagger_{i\sigma}$、$\hat b^\dagger_{\vb k}$，跟 `second-quantization` 的写法。和振子一节的 $\hat a_+$、$\hat a_-$ 对照一句。
- 电子 ${q=-e}$，${e>0}$。规范变换、协变导数的正负号照 `qm.aharonov-bohm`。
- 超导一对的电荷是 $-2e$，磁通量子 ${\Phi_0=\frac h{2e}}$。量子霍尔里用的是 $\frac he$，两个都写全，不共用一个记号。
- **$\sigma_{xy}$ 的正负号**要看陈数怎样定、电子带负电。全领域只管大小，写一句「正负号照约定」。贝里相位的正负号在 `berry-phase` 定死。
- 耦合的正负：`tp.ising-model` 里 ${J>0}$ 是拉齐。海森伯模型统一写 ${\hat H=J\sum\hat{\vb S}_i\cdot\hat{\vb S}_j}$，每对数一次，${J>0}$ 是反铁磁。两处相反，每次都要写一句。查文献的 $J$ 时看清一对算一次还是两次。
- 衍射题给的角度都是偏转角 $2\theta$，题面写明。
- 一个字母两处用的要当场说明：$\kappa$ 在 `quantized-vortices` 是一份环流，在 `ginzburg-landau` 是两个长度的比；$\xi$ 是关联长度或相干长度，`bcs-theory` 里从费米能起算的能量改写 $\epsilon$；$\gamma$ 在 `fermi-surfaces` 是量子条件里的常数，在 `berry-phase` 是贝里相位；$C$ 在 `phonons` 是弹簧，在 `chern-insulators` 是陈数；冷原子的跳动写 $J$，和自旋的耦合撞，`mott-insulators` 题 4 写明。
- 伊辛链的「转移矩阵」、`pr.markov-chains` 的同名概念不用，避开。

### 5.3 术语进表的打算

全站术语表现在两千两百多条，下面这些一条也没有，照这里的译名进表。id 写稿时定，前缀都是 `physics.condensed-matter.`。

| 节 | 进表 |
| --- | --- |
| `crystal-diffraction` | 点阵 lattice、原胞 unit cell、倒格子 reciprocal lattice、布拉格定律 Bragg's law、结构因子 structure factor |
| `phonons` | 声子 phonon、光学支 optical branch、声学支 acoustic branch |
| `tight-binding` | 紧束缚近似 tight-binding approximation、狄拉克点 Dirac point |
| `fermi-surfaces` | 量子振荡 quantum oscillations、回旋质量 cyclotron mass |
| `electrical-resistivity` | 弛豫时间 relaxation time、托马斯-费米屏蔽 Thomas–Fermi screening、准粒子 quasiparticle、马西森定则 Matthiessen's rule |
| `pn-junction` | 掺杂 doping、施主 donor、受主 acceptor、pn 结 p–n junction、耗尽层 depletion region、场效应晶体管 field-effect transistor |
| `mott-insulators` | 莫特绝缘体 Mott insulator、哈伯德模型 Hubbard model、超交换 superexchange |
| `spin-waves` | 海森伯模型 Heisenberg model、反铁磁性 antiferromagnetism、自旋波 spin wave、磁振子 magnon |
| `landau-theory` | 序参量 order parameter、自发对称破缺 spontaneous symmetry breaking、关联长度 correlation length |
| `real-space-renormalization` | 临界指数 critical exponent、渗流 percolation、重整化群 renormalization group、不动点（重整化群的）RG fixed point、普适性 universality |
| `superfluidity` | 超流 superfluidity、二流体模型 two-fluid model、朗道临界速度 Landau critical velocity |
| `quantized-vortices` | 量子涡旋 quantized vortex、科斯特利茨-索利斯转变 Kosterlitz–Thouless transition |
| `meissner-effect` | 超导 superconductivity、迈斯纳效应 Meissner effect、临界磁场 critical field、伦敦穿透深度 London penetration depth |
| `ginzburg-landau` | 超导相干长度 superconducting coherence length、第二类超导体 type-II superconductor、磁通涡旋 flux vortex |
| `bcs-theory` | 库珀对 Cooper pair、BCS 理论 BCS theory、超导能隙 superconducting gap |
| `josephson-effect` | 约瑟夫森效应 Josephson effect、超导量子干涉仪 SQUID |
| `anderson-localization` | 安德森局域化 Anderson localization、局域化长度 localization length、兰道尔公式 Landauer formula |
| `integer-quantum-hall` | 朗道能级 Landau level、填充因子 filling factor、量子霍尔效应 quantum Hall effect、边缘态 edge state |
| `berry-phase` | 贝里相位 Berry phase、贝里曲率 Berry curvature、陈数 Chern number |
| `chern-insulators` | 陈绝缘体 Chern insulator、量子反常霍尔效应 quantum anomalous Hall effect |
| `topological-insulators` | 时间反演 time reversal、克拉默斯简并 Kramers degeneracy、拓扑绝缘体 topological insulator |
| `fractional-quantum-hall` | 劳克林波函数 Laughlin wave function、任意子 anyon |
| `unconventional-superconductors` | $d$ 波超导 d-wave superconductivity、莫尔花样 moiré pattern |

和旧词撞、要按意思分开标的：`physics.quantum-mechanics.penetration-depth`（隧穿的）和伦敦穿透深度；`physics.optics.coherence-length`（光的）和超导相干长度；`physics.quantum-mechanics.screening`（原子里的）和托马斯-费米屏蔽；`physics.quantum-mechanics.band-gap` 和超导能隙；`physics.electromagnetism.cyclotron-frequency` 已进表，这里只引；热学的「绝热」（不传热）和 `berry-phase` 的「绝热」（慢慢变）不是一回事，正文写一句。「不动点」在别的领域若已进表，也分开。

---

## 6. 要用户定的

**第 1 条　开不开「凝聚态物理」，23 个 id 照不照第 1 节建（撤不回）**

- **甲（推荐）：照建 23 节。** 一条线从头到尾不断，拓扑、超导两段各自走得完。约 46.4 小时。
- 乙：先建 21 节，推迟 `fermi-surfaces`、`spin-waves`。省 4 小时。别的节不受影响，以后随时能补。丢掉的是历史题最好的两节。
- 丙：先建第一、二波的 8 节（965 分钟，约 16 小时），写完看喜不喜欢再定后面的。它们都不等量子场论那份。注意量子场论的 `spontaneous-symmetry-breaking` 要用 `landau-theory`，它在这 8 节里。
- 名字里要特别看一眼的三个：`real-space-renormalization`（故意不叫 `renormalization-group`，把那个名字留给以后的统计力学）、`chern-insulators`（核稿时拆出来的）、`unconventional-superconductors`（内容会过时，名字不会）。
- 标题、goal、前置、次序以后都能改，只有 id 写成以后改不得。

**第 2 条　要不要再加 `spin-glasses`「自旋玻璃与记忆」（新 id，撤不回）**

核稿的人最推荐加这一节，原稿没有。推荐加：它不要量子力学，只要 `landau-theory`，落在第 28 层，约 115 分钟，算进第 2 波，不拖任何一节。加了是 24 节，约 48.3 小时，多余前置 0。不加也不影响别的节，以后随时能补。

- goal：会说明正负号乱着来的键为什么使自旋怎样排都有人不满意，并把同一个模型倒过来用，把图案存进键里，再从残缺的图认回原图。
- 前置：`landau-theory`。段三。
- 开头：一张遮掉一半的图，丢进一堆互相拉扯的小磁针，它自己长回原样。磁针怎么记得住一张图？
- 主线：
  1. 三个自旋两两拉手，两根键要朝同一边，一根要朝反边：怎样排都有一根不满意。**【全】**
  2. 键的正负号随便来，许多个自旋：没有整齐的次序，冷下去却冻住了。怎样量「冻住」：两份样品的重合度。
  3. 随机的无穷大模型，帕里西 1979。**【叙述】**
  4. 倒过来用：要它记住图案 $\boldsymbol\xi$，就取 ${J_{ij}=\frac1N\xi_i\xi_j}$，能量最低的正是它。**【全】**
  5. 存许多张，互相干扰：噪声照中心极限定理估，存得越多越容易认错。**【全】**（估）约能存 $0.14N$ 张，**【叙述】**。
- 量到的数：我用 400 个自旋试过，存 20 张，遮掉一半，6 次全认回来；存 56 张（$0.14N$），6 次只认回 1 次〔算〕。
- 题目点子：
  1. ◆ 100 个人，两两之间不是朋友就是对头，随机的。分坐两桌，想让朋友同桌、对头分开，最好也只能让几成的关系合意？答：约 $57\%$，比乱坐的 $50\%$ 好不了多少〔算，常数 $0.763$ 记〕。
  2. ◇ 1972 年，金里掺一点点铁，磁化率在某个温度冒出一个尖峰，热容却什么也没有〔记〕。是不是普通的磁铁？差在哪里？
  3. ◇ 1982 年霍普菲尔德的论文里，记住一张图，它的底片也被记住了。为什么？存三张时，三张按少数服从多数拼出来的一张谁也没存过，它也稳。这算不算记错？
  4. ◇ 2021、2024 年的诺贝尔物理学奖，一个给自旋玻璃，一个给这种网络〔记〕。同一个能量式子，两边各把哪一半当已知？

---

## 7. 核稿意见怎样处理

两份核稿在 scratchpad 的 `ph/critic-physics.md`、`ph/critic-reader.md`。下面只记和凝聚态有关的。

### 7.1 采纳了的

**算错、说错的**

- `phonons` 例 1 的弹簧由 $22$ 改成 $11\,\mathrm{N/m}$，写明每个原子两边各一根。
- `quantized-vortices` 题 2 的转速由每秒 $0.008$ 改成 $0.25$ 弧度。原来的数是窄环的。
- `landau-theory` 题 4 不再说铝的 $10^{-22}$，改问一个相干体积里热容跳了几个 $\kB$。
- `landau-theory` 第 5 条不引汤川势，自己验那条格林函数。
- `anderson-localization` 题 5 只证 $\langle\frac1T\rangle$，$\langle T\rangle$ 给图。
- `electrical-resistivity` 题 5 写明截面怎样取，$0.4\,\mathrm{nm}$ 改成 $1.2\,\mathrm{nm}$，倍数改成约一千。
- `phonons` 第 4 条分清哪一半是推的、哪一半当已知；题 2 补上两个德拜温度。
- `fermi-surfaces` 题 1 写明铜的回旋质量，改靠 1938 年那句话；`crystal-diffraction`、`spin-waves` 写明角度是 $2\theta$；`berry-phase` 例 2 写成「夹角」；`superfluidity` 题 2 的声速用原文的 $6.2$。
- 赫尔的史实、奥尔的硅棒哪头是正的、金刚石提纯到多少、安德森的年份，照核稿改。

**前置、拆并、分工**

- 三节补前置；拆出 `chern-insulators`；`second-quantization` 补两件；线性响应两边都不讲；重整化群、对称破缺在这边下定义。
- `pn-junction` 只留场效应管，主频只在题 3 问一次。总表补「新概念」一栏。

**题目、例题**

| 位置 | 原来 | 现在 |
| --- | --- | --- |
| `crystal-diffraction` 4、5 | 火星土代一步；证垂直平分面 | 数手机的像素；劳厄配错了 |
| `phonons` 例 2 | 和题 2 是同一次计算 | 中子画声子的曲线 |
| `tight-binding` 4、5 | 拉石墨烯没有来历；华莱士凭什么扔掉层间 | 2009 年的计算、2012 年的冷原子；两种拉手 |
| `fermi-surfaces` 4 | 就是主线第 4 条 | 直线从哪里起 |
| `electrical-resistivity` 4 | 作文 | 硬盘的读头 |
| `mott-insulators` 2、4 | 四格环讲解已推；正文已答 | 只问剪断和三格；互相排斥却分不开 |
| `spin-waves` 例 2、4 | 和题 1 同一次计算；$8^{1.5}$ | 氧化铕；磁铁冷了更有劲吗 |
| `landau-theory` 例 1、2、5 | 和题 3 同一次计算；`tp.phase-transitions` p8 做过；清单 | 开头的液晶；晶体该不该都是体心；永远到不了的温度 |
| `bcs-theory` 例 2 | 和题 3 同一次计算 | 铝膜对哪种微波透明 |
| `josephson-effect` 例 1 | 和题 1 同一只结 | 两个结量心跳 |
| `integer-quantum-hall` 1、2 | 就是主线第 3 条；没有人也没有年份 | 没有边的圆环；一块硅片量出 $\frac1{137}$ |
| `berry-phase` 1 | 就是主线第 3 条 | 斜率是一半还是一 |
| `chern-insulators` 3，`topological-insulators` 2 到 4、6 | 就是主线两条；新节要补题 | 半个电子；挑错了材料、一点点磁场、克拉默斯、一个锥 |
| `unconventional-superconductors` 3 | 六条消息的清单 | 减掉背景以后 |

**讲法**

- 垫的几步都加了：`bcs-theory` 电子数怎么会不定，`crystal-diffraction` 先平面再立体，`chern-insulators` 先数两头剩谁，`ginzburg-landau` 对 $\psi$ 和 $\psi^*$ 分别变分。
- 每节补一行「量到的数」。`superfluidity` 用兰开斯特的离子收尾。
- 换掉五个开头：`berry-phase`、`superfluidity`、`integer-quantum-hall`、`real-space-renormalization`、`pn-junction`。段三改问话。摘要里写了从哪里进。
- 点子都标了难度。`bcs-theory` 和量子场论里同一种指数互相指一句。

### 7.2 没有照办的，理由

| 意见 | 没有照办的地方 | 理由 |
| --- | --- | --- |
| 读者稿：`landau-theory` 题 5 加一问，纯净的水为什么 $-38\,^\circ\mathrm C$ 一定冻 | 不加 | `tp.maxwell-construction` p7 已经问过极小的液滴为什么难长出来，是同一套算法 |
| 读者稿：`landau-theory` 例 1 把「差几度」也算完，题 1 留作易题 | 例 1 只算跳多少和潜热；题 1 换成「哪一边是冷的」 | 不然例 1 会先说掉题 1 和题 5 |
| 读者稿：`crystal-diffraction` 的讲解也用激光照手机屏 | 讲解改用纱布 | 手机留给题 4，一个题材只用一处 |
| 读者稿：左右两份的一维方程写一次，三处引 | `chern-insulators` 自己写两行 | 量子场论的 `dirac-equation` 不在它的链上，不能引 |
| 读者稿：克拉默斯-克勒尼希在 `em.dispersion` 后面单开一节 | 这一批不开 | 物理稿查过，只有量子场论一节用一处。它不属于这两个领域，以后要补再单独问 |
| 读者稿：要守住 22 节就推迟 `fermi-surfaces` | 不推迟 | 那一节的历史题最好，还欠着一处许诺。乙案留给用户 |
| 读者稿：最推荐加 `spin-glasses` | 没有直接加，放在第 6 节第 2 条 | 新 id 撤不回，用户没有提过，请用户定 |
| 读者稿：`josephson-effect` 例 1 并进例 2 | 并了，另补一道例 2（微波台阶） | 规矩是一般两道例题 |
| 读者稿：`mott-insulators` 题 4 的答案是「$U$ 大过两倍带宽」 | 改了答案 | 我算过：两个原子合起来最多高出带中央一个带宽；三维 $U$ 过带宽的三分之二就分不开，一维多小都分不开 |
| 读者稿：铜氧化镧的 $J$ 约 $1500$ 开 | 写 $143\,\mathrm{meV}$、约 $1660$ 开 | 照 2001 年中子的拟合值 |
| 物理稿：`bcs-theory` 估 145 分钟，「真超了再拆」 | 照办，不先占 `cooper-pairs` | 有温度的那一段已经压成两个数。写超 130 再问 |
| 两份稿：拆开以后两节的标题 | 都没有用，另起了两个 | 前一节用新闻里的叫法「量子反常霍尔效应」，读者认得；后一节把「时间反演」写进标题，一眼看出和前一节差在哪里。标题能改 |
| 物理稿：$\langle\ln T\rangle$ 也放进 `anderson-localization` 题 5 | 只证 $\langle\frac1T\rangle$ | $\langle\ln T\rangle$ 正文已经证了 |

---

## 8. 史料和现状：核到哪一步

多数只读到搜索结果给的摘要，没有逐页打开原文。写稿时要用的句子，照 `docs/briefs/swap.md` 的规矩再核一遍。

### 8.1 有来源的

| 用在哪里 | 说法 | 来源 |
| --- | --- | --- |
| 晶体 题 1 | 赫尔 1916 年报告铁是体心立方；起先算错 | `cambridge.org` *Powder Diffraction*「100 years since Albert W. Hull's contributions」；`iucr.org/people/crystallographers/hull` |
| 晶体 题 2、3、5 | (111) 食盐有、氯化钾没有；石墨 23 厘米；劳厄的简单立方和几种波长 | `journals.iucr.org/e/issues/2026/02/00/oi2031`；*Phys. Rev.* 70, 815；`iucr.org` 五十年文集第 5 章 |
| 晶体 开头 | 2012 年 10 月，斜长石、橄榄石、辉石 | `ntrs.nasa.gov/citations/20130009935` |
| 声子 题 1、2、4，例 2 | 拿热振动反对；冷到 88 开反而变强；提纯碳-13；1955、1957 年的铝 | `iucr.org` 五十年文集第 4 章；诺贝尔演讲；arXiv:2112.07171（**百分数各处不同**）；*Phys. Rev.* 106, 1168，`iucr.org` 布罗克豪斯的讣告 |
| 紧束缚 开头，题 3、4 | 华莱士 1947；派尔斯自己吃惊；拉长两成以上；2012 年并掉两个点 | `mcgill.ca`；`courses.physics.ucsd.edu` 211a 的 peierls.pdf；arXiv:0811.4396；arXiv:1111.5020 |
| 费米面 题 3、4 | $530\pm10\,\mathrm T$；石墨烯相位差 $\pi$ | *Nature* 447, 565；arXiv:cond-mat/0509330 |
| 电阻 题 1、2、4 | 三种猜法；1934 年莱顿；铁铬叠层加 $2\,\mathrm T$ | *Physics Today* 2010 年 9 月；arXiv:2312.13181（**有一处说 1930 年已经看到**）；*PRL* 61, 2472 |
| pn 结 题 1、3、4、5 | 奥尔 1940（**也有说 1939 年**）；登纳德 1974；巴丁的表面态；发光超过用电 | `computerhistory.org`、`pbs.org/transistor`；维基 Dennard scaling；巴丁的诺贝尔演讲；*PRL* 108, 097403 |
| 莫特 题 2、3、4，量到的数 | 2020 年的四个量子点；2002 年；2006 年的排斥对；$J=143(2)\,\mathrm{meV}$ | arXiv:1904.05680；*Nature* 415, 39；arXiv:cond-mat/0605196；arXiv:cond-mat/0006384 和后来的综述 |
| 自旋波 题 1、2、3，例 2，题 4 | 1949 年；朗道不信；退稿；$69.15$ 开；铁的系数 $3.4\times10^{-6}$（别的论文转述，另有写 $4.4\times10^{-6}$ 的） | *Phys. Rev.* 76, 1256（**转变温度各处写 115 到 122 开**）；arXiv:1605.06993；arXiv:1612.00076；*Phys. Rev. B* 14, 4897（只定得出两个耦合之和，正好够用）；arXiv:cond-mat/0610160 |
| 朗道 开头，题 2、5 | $145.5$、$178.5\,^\circ\mathrm C$；该不该都是体心；1970 年的散射光 | `kent.edu`；*PRL* 41, 702，反对的见 arXiv:cond-mat/0104342；*PRL* 25, 503 |
| 重整化 题 2、3、4 | 布罗德本特；1992 年 10 月约 2 纳开；八种物质 | 维基 Percolation theory；arXiv:cond-mat/0310163；arXiv:1002.2985 |
| 超流 题 1、2、3，量到的数 | 五十片；$1.6\,\mathrm{mm/s}$、$6.2\,\mathrm{mm/s}$；$7.5\times10^{-5}$ 和高低无关；$1.5\%$ | 维基 Andronikashvili；arXiv:cond-mat/9909109；*Nature* 161, 925（1948，也说有的装置里会变）；`eprints.lancs.ac.uk` 32514、32378 |
| 涡旋 开头，题 1、2、3 | 1950；1964；1967；1969 | arXiv:2505.08826；*Phys. Rev.* 136, A1194；*PRL* 19, 216；arXiv:1801.04332 |
| 迈斯纳 开头，题 1、2 | 两根圆柱；80 赫兹 | `courses.physics.ucsd.edu` 139 的英译；arXiv:1105.3456 |
| GL 开头，题 1、2、3 | 舒布尼科夫；算错、1964 年改正；朗道不同意；细管 | *Europhysics News* 2008 年第 3 期；arXiv:0911.2432、arXiv:0806.1058；维基 Little–Parks effect |
| BCS 题 4，量到的数 | 布洛赫的玩笑、爱因斯坦 1922；铝的能隙 | arXiv:1008.0447；*Phys. Rev.* 108, 495 和后来的几篇 |
| 约瑟夫森 开头，题 1、2、5，例 2 | 当面争论；$137.0388$ 换成 $137.0359$；2025 年诺贝尔奖；微波台阶 | *Physics Today* 2001 年 7 月、1967 年 4 月；`nobelprize.org`；*PRL* 11, 80 |
| 局域化 开头，题 1、2、4，量到的数 | 斯托克斯 1862；沙尔文 1981；光的官司；被引三十来次；0 到 100 张透明片 | arXiv:0907.5557；*Physics Today* 1986 年 1 月；arXiv:1601.07848；*Physics Today* 2009 年 8 月；arXiv:1603.07913 |
| 霍尔 题 1、2、3、5 | 圆环；论文题目和 $25812.68(8)$；室温 $45\,\mathrm T$；安藤 1975 | *Phys. Rev. B* 46, 12560（只见条目）、arXiv:cond-mat/0104429；arXiv:1102.5250；arXiv:cond-mat/0702408；诺贝尔颁奖词 |
| 贝里 题 1、2、3 | 1987 年的中子；螺旋光纤；潘查拉特南 | *PRL* 59, 251、arXiv:2308.01608；*PRL* 57, 937；arXiv:2301.04359 |
| 陈绝缘体 题 2、3、4 | 赤道波；半个电子（二手）；$0.098$ | arXiv:1702.07583；arXiv:2003.11131；*Science* 340, 167 |
| 拓扑绝缘体 题 1、2、3 | $6.3\,\mathrm{nm}$、$0.3\frac{e^2}h$、$28\,\mathrm{mT}$；$42.2\,\mu\mathrm{eV}$（只有这一个组量过） | arXiv:0710.0582；*PRL* 122, 046403 |
| 分数 题 1，主线 6、7 | 1997 年两组；2020 年 $\frac{2\pi}3$；2023、2024 年不加磁场 | arXiv:cond-mat/9706307；arXiv:2006.14115；arXiv:2308.06177；*Nature* 626, 759 |
| 还没有答案 题 3 | 2022 年撤稿，作者不同意 | *Nature* 610, 804；`chemistryworld.com` |

### 8.2 近几年的结果，2026 年 12 月 25 日查到的现状

- **镧钪氢 $298$ 开**：2025 年 10 月的预印本。$298$ 是起始温度，各样品 $271$ 到 $298$ 开，$195$ 到 $266$ 吉帕。2026 年 5 月另一组的预印本（arXiv:2605.29985）说在 $250$ 到 $280$ 吉帕没有做出来，$245$ 到 $300$ 开没有一点超导的样子。**当时没有独立证实；2026 年 12 月 16 日《自然》登出三篇，起始都在 $270$ 开上下，见 `unconventional-superconductors` 第 8 题。**
- **汞系铜氧化物常压 $151$ 开**：2026 年 3 月，arXiv:2603.12437，加压后急冷留住；《物理世界》说已登在《美国科学院院刊》。原来的常压纪录约 $133$ 开。没有查到别的组重复。
- **镍氧化物薄膜常压约 $63$ 开**：2025 年 12 月的预印本（arXiv:2512.04708），是起始温度，不是零电阻的温度。
- **两篇撤稿**：碳硫氢 2022 年 9 月 26 日由 *Nature* 撤回；掺氮的镥氢 2023 年撤回，十一位作者里八位要求撤。
- **硫化亚铜**：约 $104\,^\circ\mathrm C$ 换结构，$385$ 开附近电阻掉三四个数量级（arXiv:2308.04353）。
- **非阿贝尔的编织**：2026 年 3 月还有两篇预印本（arXiv:2603.11162、2603.11182）在讲怎样控制，没有查到已经做成的报道。
- **转角石墨烯怎样配对**：仍在争。
- **莫特还是斯莱特**：2026 年还有人说氧化镍、氧化钴不该叫莫特绝缘体（arXiv:2611.19888）。

### 8.3 没有查到，或者只是我记得的

写稿时要重新找，找不到就标「（暂找不到来源）」，或者换掉：

- 朗道 1930 年说摆动看不见：没有查到，已经不用。
- 铜的 $58100\,\mathrm T$、$2170\,\mathrm T$，铋的几特斯拉；$1.6$ 开时液氦的熵。
- 汞的四个数（$199.5$、$4.185$；$203.4$、$4.146$）；铅的能隙约 $2.7\,\mathrm{meV}$。
- 液晶的 $T^*$ 差几度：我记得约 1 度，一处综述写千分之一（约 $0.3$ 度）。以 1970 年的原文为准。
- 1933 年前后用热力学算超导的是谁、早于还是晚于迈斯纳：查到一处写拉特杰斯 1934 年。锡的斜率、热容也是我记得的。
- 鲁本斯反射几次；碳管 1992 年的理论；贝特 1931 年一对自旋的公式（不等式我验过）。
- 夏皮罗 1963 年的频率；船帆座转快了百万分之几；1978 年薄膜的读数；克拉默斯 1930 年的论文。
- 贝里和克莱因 1997 年量到的透过率；1992 年圆环实验的细节；因斯布鲁克那一对原子活多久。
- 教科书怎样写「那个相位可以约掉」：原话没有查到，只写转述。
- 红色发光二极管对着手电筒的电压：写稿时量一次。
- 朱经武的稿子把钇写成镱、崔琦说「夸克」、霍尔丹说「不太可能直接做出来」：没有查到原话，没有用。

---

## 9. 给写稿会话的提醒

- **最容易写过 130 分钟的**：`bcs-theory`、`pn-junction`、`electrical-resistivity`、`integer-quantum-hall`。分钟是照旧节的字数估的。
- **三节最难讲**：`bcs-theory`（三道坎）、`real-space-renormalization`（读者不知道在算什么）、`fractional-quantum-hall`（波函数是猜的）。做法写在各节的「难处」里。
- **`unconventional-superconductors` 会过时。** 第 1 条的表要能单独改。
- 数都是我用 node 算过的，脚本在 scratchpad 的 `ph/`（`cmp-calc.mjs`、`cmp-calc2.mjs`、`fin-calc.mjs`、`fin-hop.mjs`）。那个目录是临时的，写稿、审稿照流程独立重算。
