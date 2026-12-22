# 批次 30 · 热学统计力学：决定稿

2026-12-22 起草、由另一个会话核过（第 9 节），当天用户批准。范围是用户当天定的 16 节；量子力学 19 节由另一个会话同时起草，两边互相看不到，接口只有一处：热学 `density-of-states` 挂量子力学 `three-dimensional-box`。没有改 `content/`、plan.md、TODO.md、代码，没有碰 `progress/`。

**批准和补充**（写代码的会话记；正文原话不改，以这里为准）：

- 2026-12-22 用户批了：第 6 节各条照推荐，都取甲（负温度、光子气体各单独成节；挂中心极限定理；用 `matter-waves` 的驻波数态）。第 5 条照核稿的意见放宽：这一批 68 分钟以内写足就留着，不再问；超过 68 分钟，或者新概念有三个以上，照实报，由写代码的会话去问用户。60 分钟这条线本身没有改，`npm run check` 照旧会报，写进审查报告就行。
- **篇幅上限 2026-12-22 再放宽到 120 分钟（6240 字）**，用户当天定的，原话：「长度到120分钟前 你觉得不拆好那就不拆 不用问我 超过了再说」。下面写 80、75、68 分钟的都以这里为准，「新概念有三个以上就问」也不再单独问。120 分钟以内由写代码的会话判断，觉得不拆好就留着；觉得该拆的仍要先问，因为新建的小节 id 撤不回。照旧不注水。
- **篇幅上限 2026-12-22 放宽到 80 分钟（4160 字）**，用户当天定的（先放到 75，第二波写完再放到 80），上面一条里的 68 分钟以这里为准：80 分钟以内写足就留着，不再问；再长才由写代码的会话去问拆不拆。原因是第 1 波实写比估的长：`wavefunction` 估 46、写成 74，`microstates` 估 52、写成 68，`brownian-motion` 估 58、写成 70（修订后、复核前的数）；第 2、3 波 `schrodinger-equation` 估 48、写成 77，`stirling-approximation` 估 58、写成 70，`statistical-entropy` 估 60、写成 78。审查以后的修订会让一节再长 2 到 7 分钟，初稿写到 73 分钟上下就要留意。后面各节的估计也按偏低看待。
- **`ideal-gas-partition-function` 修订后 86 分钟（4471 字），用户 2026-12-22 定：留着不拆。** 多出来的主要是「为什么可以除以$N!$」的证明，原稿那一句推不出来，由 38 字补成 245 字。
- 大纲已落盘（全站 718 节）。在第 2.3 节以外另加两条（第 9.2 节的建议）：`fluctuations` 加 `phase-transitions`（24→25），`debye-model` 加 `third-law`。`ideal-gas-partition-function` 不加 `third-law`，那句旁白照旁白写。量子力学那边改了前置，`density-of-states` 是第 30 层，`blackbody-radiation` 31，`photon-gas`、`debye-model` 32；分波不变。
- 第 9.2 节「题目撞了，写稿时要换的」各条全部采纳：写那一节的会话照着换，换成什么自己定，在汇报里写明。「情境照严口径不足 4 道的」五节（`microstates`、`stirling-approximation`、`paramagnetism`、`ising-model`、`fluctuations`）要补够 4 道。
- `ising-model` 复核留的（2026-12-22）：引「自发磁化」时，定义说的是「一片」，不是整块，短链、几条链并排都不算；说到铁的热容，尖峰是有限高的。它的讲解回指 `fluctuations` 的临界乳光，那一节不用改。
- 第六波审查留给后面的（2026-12-22）：
  - `ising-model`：引 `paramagnetism#thm-two-level-partition`、`#thm-curie-law`，要换掉的条件是「互不影响」。那一节的$m$是平均自旋，`paramagnetism` 第 6 题的$m$是磁矩大小，第一次用时说一句。熵只由$x$决定这一条，有自发磁化时不能照搬。普通硫酸铜是反铁磁的，三个分量都起作用，不是$J>0$的伊辛链，要当例子得说清。`paramagnetism` 许诺了：铁不合居里定律，高温下是另一个样子（居里-外斯定律），要兑现。「团块越长越大」`fluctuations` 只当作已知，可以回指；涨落大的原因分清两种：冰水那样能量差得开，是因为自由能相等，居里点附近是因为热容、磁化率大。`fluctuations` 不在这一节的前置链上，只能链过去。
  - `blackbody-radiation`：引 `einstein-solid#thm-oscillator-mean-energy` 不用补条件，低频一头引 `#thm-oscillator-limits`，第二项$-\frac12h\nu$来自零点取在最低一级。腔里的频率没有上限，`einstein-solid` 第 7 题「振子个数有限，总有一份最小的」不能照搬。
  - `debye-model`：`einstein-solid` 第 7 题问过「能量连续为什么不行」「频率有高有低，热容为什么仍趋于零」，思考题别再问；直接从「各种频率各有多少」讲起。$T^3$管的是温度远高于最小那一份能量的一段，要说一句。`paramagnetism` 说了晶体振动的热容在 1 K 上下每摩尔约千分之几焦每开，数要对得上。
  - `photon-gas`：第 7 题引 `fluctuations#thm-energy-fluctuation` 可以，条件都满足；记号那里是$\sigma_E^2$，说一句是同一个量。光子数不守恒，不能套$\frac{Z_1^N}{N!}$；$\mu=0$和 `ideal-gas-partition-function` 的「$\mu$是负的」来历不同，别混。
  - `density-of-states`：$Z_1=\frac V{\lambda_{\mathrm{th}}^3}$在 `ideal-gas-partition-function` 讲解「格子有多大」里，那一式没有锚点，链到小节就行。那里例 1 数的态数和「格数」不是同一个数，要说一句；不能说「没有两个分子处在同一个态」。
  - `fermi-gas`（这一批不写）：`ideal-gas-partition-function` 表里铜的$6.8\times10^3$没有计自旋的 2；「平均每有一对，$\ln Z$约差 1」只在稀薄时成立。`quantum-statistics` 可以回来给准确的系数$\frac{N^2\lambda_{\mathrm{th}}^3}{2^{5/2}V}$。
- `density-of-states` 审查、复核留的（2026-12-22）：
  - `blackbody-radiation`：引 `#thm-dos-wave`（按频率的一式，$v$换成$c$）和 `#thm-dos-multiplicity`（${w=2}$），条件照抄：盒子处处比波长宽得多，波速和频率无关。种数按空间的样子数，乘的 2 是偏振，不是$\cos$和$\sin$；光的一个振子要连偏振一起说。金属壁上电场的条件和剩几种偏振，写在 `#thm-dos-multiplicity` 后面的边界情况里，没有单独的锚点，链到那条定理。按频率和按波长换变量要带导数，波长取绝对值，回指「换成能量」一段。
  - `photon-gas`：乘 2 是振子的个数乘 2，自由能、内能跟着乘 2，不是 `partition-function#thm-degeneracy-factor`。
  - `debye-model`：引 `#thm-dos-multiplicity` 的后一式，三种波速不同就分别数再相加；纵横波在表面互相转化，改动的个数至多和表面积、频率的平方成正比，那里写了，回指。式子要求波速和频率无关，接近$\omega_{\mathrm D}$时真实的晶体不满足，写明是德拜的近似。二维、一维的数法在它第 4、6 题，周期性边界条件（玻恩、冯·卡门）在第 8 题讲过。
  - 以后：`fermi-gas` 自旋乘 2 在它的表里，二维是常数见第 4 题，用「波数空间」时进表（锚点 `#def-k-space`）并补标；`bose-einstein-condensation` 要用的「积分看不见能量最低的那个状态」它说过，可以回指；`fermi-golden-rule` 引 `#def-density-of-states`，条件是那一小段里有很多个状态。
- `blackbody-radiation` 审查、复核留的（2026-12-22）：
  - `photon-gas`：总能量由 `#thm-planck-law` 对$\nu$积分，条件照抄（真空、空腔处处比波长宽得多、光和腔壁平衡、不含最低一级的能量）；积到低频时说一句，波长和空腔差不多的那一段只占极小的一份。漏光的比例$\frac c4$在这里算，乘在 `#thm-blackbody-emission` 上，它现在写明「四周是真空」「每秒、每单位面积、每单位频率」。发射率接「不是黑体的东西」那一段。积分的数值 6.494 在那里没有给来历，$\frac{\pi^4}{15}$归这里。「黑体辐射」当名词用时进表。每个模式的平均光子数那里只说「以后还会看到」。`chemical-potential` 第 8 题、`thermodynamic-potentials` 第 4 题的链接，这一节写好以后改指它。
  - `debye-model`：一个模式是一个振子，引 `#def-cavity-mode`。光的模式没有上限，晶体有，正好对照；腔里零点能加起来是无穷大、那里绕开了，这里晶体有上限，加起来有限。德拜 1910 年的做法在「年份」一段提过。
  - `radiative-transitions` 引 `#thm-planck-law` 时，$u$是每单位体积、每赫兹，换成角频率要除以$2\pi$。
- `photon-gas`、`debye-model` 审查、复核留的（2026-12-23），给以后各批：
  - `quantum-statistics`：每个模式的平均光子数、个数和$T^3$成正比在 `photon-gas` 例 2，光子爱挤在同一个模式里在第 7 题，${\mu=0}$的理由（收走一个能量大的光子，放出两个能量小的）在 `#thm-photon-thermodynamics` 的证明里，都可以回指。
  - 引 `photon-gas#thm-stefan-boltzmann`：四周是真空，表面处处比$\frac{hc}{\kB T}$大得多，只算发出的。引 `#thm-photon-thermodynamics`：真空、空腔够宽、和腔壁平衡、能量从最低一级算起。发射率、温室效应没有进表，第二节用到时再进。
  - `fermi-gas`：引 `debye-model#thm-t-cubed`，照抄两头的条件（温度远低于$\theta_{\mathrm D}$，又远高于最低频那一份能量）。要兑现第 8 题（3）留下的「为什么只有一小部分电子在收能量」；铜的电子热容、两项在 3.8 开相等、室温不到 1%、约是能量均分的六十分之一已经用过。
  - 引 `debye-model#def-debye-model`：同种原子、微小振动、波速和频率及方向无关、总数恰好$3N$。说它「低温时很准」要带三个条件：只算原子的振动；真的晶体往往要冷到$\theta_{\mathrm D}$的几十分之一；又没有冷到样品大小要紧。「十分之一处误差约 3%」只是模型内部的比较。
  - 再提能斯特和林德曼两个频率的式子时，口径是「能检验，但弱」：弱在一半减半是看着数据挑的。
  - 「波数空间」进了热学的表（`k-space`，定义在 `density-of-states#def-k-space`），后面的热学小节用到要标。
- 和量子力学同名的词：「简并」「两能级系统」两边各进各的表，各标各的 id。
- `three-dimensional-box` 的锚点（`thm-box-levels`、`def-degeneracy`）以那一节写成以后的正文为准。
  - 已写成（2026-12-22）。`density-of-states` 引 `#thm-box-levels`：长方体、墙无限高、里面$V=0$、编号是正整数，（2）说定态已经查全。引 `#thm-box-degeneracy`：状态的个数等于正整数组的个数，次序不同的算不同的组，不计自旋，要乘 2 时另说。$E=\frac{\hbar^2|\vb k|^2}{2m}$和「分量只取正数」在它后面的正文里，没有锚点，链到小节；为什么只取正数那里说过，不必重讲。
- 写下来以后查出的稿子的毛病，接着记在这里：
  - 第 3.6 节 `boltzmann-distribution` 第 6 题写「`microstates` 第 3 题的一般情形」：`microstates` 的第 3 题换成了分子自己断键（问至少 6 份能量集中在指定振动上），这句话不能照写，写那一节时打开 `microstates` 的正文重新对。
  - 第 3.2 节 `brownian-motion` 第 8 题的神经轴突和 `random-walks` 第 3 题是同一道，已换成氧的扩散（血液循环、组织能有多厚、昆虫的气管）；后面各节别再用这几个。
  - 第 3.0 节的情境单子漏了概率论 `conditional-expectation` 第 8 题（猴子敲书）。`stirling-approximation` 用掉的情境：替换密码、弗吉尼亚选举平票、巴黎的男女婴数、相机像素的光子数、扫描页编号、爱丁顿的猴子；洗牌归 `microstates` 第 8 题。
  - 第 3.11 节 `fluctuations` 草案的图用的一组数（100 和 10000）和 `stirling-approximation` 第 6 题相同，写那一节时换掉。
  - `stirling-approximation#thm-energy-sharing-peak` 只管两块一样大的爱因斯坦固体；`statistical-entropy` 要一般的情形，自己推一句。
  - `statistical-entropy#thm-entropies-agree` 只管统计温度为正的系统。`negative-temperature` 的$T$直接用 `#def-statistical-temperature`，不能说「就是热力学温度」；`boltzmann-distribution` 里热库的$T$由它等于热力学温度，引一句。
  - `statistical-entropy` 用掉的情境和数：硅里掺磷、1 TB 硬盘、橡皮筋和高分子链、黑洞、西拉德热机和兰道尔、冰的剩余熵、铅块（$\varepsilon=1.0\times10^{-21}\,\mathrm J$，`einstein-solid` 别用同一组数）。格子多大、同种分子怎样数，留给 `ideal-gas-partition-function`。
  - `negative-temperature` 审查（2026-12-22）查出第 3.5 节的错：开头的实验不是在强磁场里突然反向，是「强磁场 → 弱磁场里突然反向 → 放回强磁场」；理想气体没有负温度，要数能量在$U$附近那一层的微观态，不能数「能量不超过$U$」的累计个数。
  - `paramagnetism`：`negative-temperature` 已写了「室温下低能级上的质子只多百万分之几」和极化靶（高能级 85%），那一节的超极化情境换一个角度问。两能级热容公式在它第 6 题推过，热容的峰没有提，留给 `paramagnetism`。
  - `boltzmann-distribution` 审查（2026-12-22）查出第 3.6 节的错：「等可能的小格」和热库的情形矛盾，要说「一格算一个微观态，格子均匀」；配分函数读作「够得着的微观态有多少」还缺一个条件，高处的微观态不能多得惊人（它第 4 题的蛋白质、`partition-function` 第 5 题的拉链都是反例）。第 3.0 节的情境单子漏了两处：二氧化碳弯曲振动（`equipartition` 例 1）、太阳的巴耳末线（`bohr-model` 第 8 题）。
  - `partition-function`：简并度带下标$g_j$，不带下标的$g$是重力加速度（第 3.7 节第 5 步写的$g$要改）；「够得着的微观态」带上条件引，拉链模型回指 `boltzmann-distribution` 第 4 题一句，别重讲。`density-of-states` 的$g(\varepsilon)$带括号，第一次用时说一句和$g_j$不是一回事。
  - `maxwell-speed-distribution` 引 `boltzmann-distribution#thm-boltzmann-density`（液体里要把整块液体当系统，势能才只和位置有关）。`grand-canonical` 的近似和误差指到 `#thm-boltzmann-distribution` 的证明。`ideal-gas-partition-function` 讲萨哈时可以兑现它第 7 题的$2\times10^7$（$10^4\,\mathrm K$、电子数密度$10^{20}\,\mathrm{m^{-3}}$）。
  - 第 3.8 节第 4 步的错：「六分之一」的粗估不在 `kinetic-theory`，在 `viscosity`、`heat-conduction-diffusion`。第 3.9 节草案的两处毛病：第 2 题 B 有两种读法，第 6 题题干露出第 3 题的 81（审查时已换）。
  - `einstein-solid`：零点能引 `partition-function#thm-energy-shift`，$3N$个振子引 `#thm-independent-product`。偏振、纵横波是振子个数乘 2、乘 3，不是 `#thm-degeneracy-factor`（`density-of-states`、`photon-gas`、`debye-model` 同）。
  - `fluctuations`：说清「大系统的能量通常在平均值附近」，带上例外（拉链在$T_{\mathrm c}$时能量从头到尾机会相等），$\frac1{\sqrt N}$要热容和$N$成正比；密度起伏的后果 `grand-canonical` 第 5 题（4）指着它，但 `grand-canonical` 不在它的链上，只能链接。
  - `ideal-gas-partition-function`：`partition-function#thm-gibbs-entropy-agrees` 的常数可以和$N$有关，要接住；讲$N!$时说清重复计数整个落在平动那一份里，兑现「分子内部运动可以逐个分子相乘」；${Z_N=\frac{Z_1^N}{N!}}$的来历 `grand-canonical` 第 5 题指着它；怎样判断经典力学适不适用（$\frac NV\lambda_{\mathrm{th}}^3\ll1$）`maxwell-speed-distribution` 指着它，拿金属里的电子算一次。
  - `paramagnetism`：两能级热容的峰 `partition-function` 没有说，留给这一节；磁场代替体积时，`#thm-gibbs-entropy-agrees` 只管体积变化的功，要自己说一句。`photon-gas`：引 `maxwell-speed-distribution#thm-effusion` 得$\frac14uc$。
  - 又用掉的情境：正丁烷、二氯乙烷、铜的空位、DNA 拉链、铁 57、氢分子的正仲氢；铀浓缩、银的蒸气压、大气逃逸、太阳中心、出汗；一氧化碳中毒、高压氧、肌红蛋白、抽烟的人、多孔粉末的表面积。「粒子库」进了术语表（`grand-canonical#def-particle-reservoir`，我定的）。

约定：

- 层级照 plan.md 的口径（根节点第 0 层，层级 = 1 + 前置的最大层级），用脚本在今天的 713 节上算，改动写成 JSON 套上去再算。脚本和数都在 scratchpad 的 `research-b30-stat/`（临时目录）：`lv.mjs`（层级、多余前置）、`trial.mjs`（逐条单独试算）、`chain.mjs`（列前置链）、`n1.mjs` 到 `n4.mjs`（草案里的数）。
- 小节名不带领域的是热学的，别的领域写全。`小节:行号` 是今天那一节 `lesson.md` 的行号，`小节#锚点` 是锚点。
- 「链上」都是套上第 2 节的改动以后、用脚本沿 `prerequisites` 走出来的。每节单列一条「链」，写明容易以为有、其实没有的。
- 草案里的 ★ 按严口径标（去掉故事就不成立，或者故事要读者多想一步）。写稿时仍要自己再数。
- 「我替你定的」：小事，按推荐直接写进正文，不进第 6 节。
- 物理常量用 CODATA 值；题面给了近似值的，照题面算。

---

## 0. 一页摘要

- 写 16 节，建议拆成 **18 节**，分 9 波，合计约 1000 分钟（每节 46 到 60）。写完以后热学只剩 3 节（`quantum-statistics`、`fermi-gas`、`bose-einstein-condensation`），等量子力学的 `identical-particles`。
- **撤不回的改动：新建两节**（第 2.1 节，要用户定）。`negative-temperature`「负温度」从 `statistical-entropy` 拆出来；`photon-gas`「光子气体与斯特藩-玻尔兹曼定律」从 `blackbody-radiation` 拆出来。两节照原样写分别估 64 分钟、75 分钟，而且各有三个以上新概念。
- 改前置 11 节（第 2.3 节），**层级只变 `stirling-approximation` 一节（10→18）**，它下游的层级全不变；已写 0 节；多余前置 0→0。最要紧的一条是 `stirling-approximation` 挂 `math.probability.central-limit-theorem`：一条边就把方差、和的方差、大数定律、正态分布、矩母函数、高斯积分全带进统计力学的链，后面三节原来各自挂的概率论前置因此变多余、去掉。
- 主线：数微观态 → 对数变成熵 → 熵对能量的导数是温度 → 和热库接触就得到玻尔兹曼分布 → 配分函数 → 各种系统。三个熵的关系：玻尔兹曼熵 $S=\kB\ln\Omega$ 在 `statistical-entropy`（和热力学熵、信息熵各对一次），不等概率时的 $S=-\kB\sum P_i\ln P_i$ 在 `partition-function`。
- 配分函数一条线分工：`partition-function` 只给一般公式；`einstein-solid` 用它求热容；`fluctuations` 独占能量涨落和热容的关系；`paramagnetism` 独占磁化和两能级热容的峰；`ideal-gas-partition-function` 独占 $N!$ 和熵的绝对值。
- 态的数法两处：`ideal-gas-partition-function` 用一维驻波数（加前置 `matter-waves`，已写已审，层级 0 变），`density-of-states` 用三维势箱在波数空间里数、讲透，`blackbody-radiation`、`debye-model` 只引。偏振的 2 和 3 在 `density-of-states` 说清来历。
- 新进表的术语：热学 48 条，概率论 1 条（第 4.4 节）。收尾要退回 `written` 再审的已写小节：热学 5 节（`kinetic-theory`、`internal-energy`、`heat-conduction-diffusion` 补标，`thermodynamic-potentials`、`chemical-potential` 改链接，后两节只在拆出 `photon-gas` 时），概率论 1 节（`random-walks`，「均方根距离」进表后补标）。
- 不要新的动画组件：13 节用 `function-plot`，5 节画 SVG（`brownian-motion`、`fluctuations`、`ideal-gas-partition-function`、`density-of-states`、`photon-gas`）。

---

## 1. 这一批写哪几节

proofPolicy 都是领域的 `sketch`。分钟数按「全节汉字 ÷ 52」（物理的算法，比数学多数开头的问题、图的说明和误区三块）。

**怎样估的**：上一批写好的概率论，换成物理的数法重数了一遍：`law-of-large-numbers`（1 个定义、3 条定理、2 道例题）3068 字、59 分钟；`normal-distribution`（3 定义 5 定理 2 例）2699 字、52 分钟；`exponential-distribution`（2 定义 2 定理 2 例）2588 字、50 分钟；`random-walks`（2 定义 4 定理 2 例）3507 字、68 分钟；振动与波 `membrane-modes`（2 定义 1 定理 2 例）2821 字、55 分钟。热学旧的 25 节是压在 30 分钟里写的，不能拿来比。所以按「开头、图、误区、两道例题约 1170 字，讲解里每个定义或定理连同读法、为什么、边界约 330 字」估，讲解有 6 块左右就到 60 分钟。

| 波 | id | 标题 | 直接前置（改后） | 层 | 分钟 | 新概念 |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | `microstates` | 微观态与多重性 | `temperature`（加）、概率论 `classical-probability` | 9 | 52 | 微观态（宏观态）、多重性 |
| 1 | `brownian-motion` | 布朗运动与扩散 | `equipartition`、`heat-conduction-diffusion`（加）、概率论 `random-walks`、牛顿力学 `drag` | 19 | 58 | 布朗运动、爱因斯坦关系 |
| 2 | `stirling-approximation` | 斯特林公式与大数统计 | `microstates`、概率论 `central-limit-theorem`（加；去掉两条） | 18 | 58 | 斯特林公式 |
| 3 | `statistical-entropy` | 玻尔兹曼熵与统计温度 | `stirling-approximation`、`entropy`、概率论 `entropy`（加） | 21 | 60 | 玻尔兹曼熵、统计温度 |
| 4 | `negative-temperature`（新） | 负温度 | `statistical-entropy`、`entropy-increase` | 22 | 46 | 负温度 |
| 4 | `boltzmann-distribution` | 玻尔兹曼分布与配分函数 | `statistical-entropy`、`equipartition`（加） | 22 | 58 | 玻尔兹曼分布、配分函数（简并度顺带） |
| 5 | `partition-function` | 由配分函数求热力学量 | `boltzmann-distribution`、`thermodynamic-potentials` | 23 | 57 | 吉布斯熵 |
| 5 | `maxwell-speed-distribution` | 麦克斯韦速率分布 | `boltzmann-distribution`、多变量微积分 `cylindrical-spherical`（去掉一条） | 23 | 57 | 麦克斯韦速率分布、最概然速率 |
| 5 | `grand-canonical` | 巨正则分布 | `boltzmann-distribution`、`chemical-potential` | 24 | 55 | 巨正则分布、巨配分函数 |
| 6 | `einstein-solid` | 爱因斯坦固体与热容 | `partition-function`、量子力学 `photons`（加；去掉一条） | 24 | 55 | 爱因斯坦温度 |
| 6 | `fluctuations` | 涨落 | `partition-function`（去掉一条） | 24 | 52 | 涨落 |
| 6 | `ideal-gas-partition-function` | 理想气体的配分函数 | `partition-function`、`chemical-potential`（加）、量子力学 `matter-waves`（加；去掉一条） | 24 | 60 | 热波长、吉布斯佯谬 |
| 6 | `paramagnetism` | 两能级系统与顺磁性 | `partition-function`、`third-law`（加）、单变量微积分 `hyperbolic-functions`、电磁学 `magnetization`（加） | 24 | 56 | 居里定律 |
| 7 | `ising-model` | 伊辛模型与平均场近似 | `paramagnetism`、`phase-transitions`、`free-energy-criteria`（加） | 25 | 60 | 伊辛模型、平均场近似 |
| 7 | `density-of-states` | 态密度 | `ideal-gas-partition-function`、量子力学 `three-dimensional-box` | 29 | 52 | 态密度 |
| 8 | `blackbody-radiation` | 黑体辐射与普朗克定律 | `density-of-states`、`einstein-solid`、电磁学 `em-waves` | 30 | 56 | 黑体（谱能量密度）、普朗克定律 |
| 9 | `photon-gas`（新） | 光子气体与斯特藩-玻尔兹曼定律 | `blackbody-radiation`、`maxwell-speed-distribution` | 31 | 54 | 光子气体、斯特藩-玻尔兹曼定律 |
| 9 | `debye-model` | 德拜模型 | `blackbody-radiation`、振动与波 `dispersion-relations` | 31 | 54 | 德拜模型、德拜温度 |

- 本批内的先后：第 2 波 ← `microstates`；第 3 波 ← 第 2 波；第 4 波 ← 第 3 波；第 5 波 ← `boltzmann-distribution`；第 6 波 ← `partition-function`；`ising-model` ← `paramagnetism`；`density-of-states` ← `ideal-gas-partition-function`；`blackbody-radiation` ← `density-of-states`、`einstein-solid`；第 9 波 ← `blackbody-radiation`，其中 `photon-gas` 还 ← `maxwell-speed-distribution`。每波至多 4 节。
- **和量子力学那 19 节的先后**：只有第 7 波的 `density-of-states` 要等量子力学 `three-dimensional-box` 写完审过（照量子力学那份稿子改过的前置，它在那条链的第 6 环：`wavefunction` → `schrodinger-equation` → `momentum-operator` → `stationary-states` → `infinite-well` → `three-dimensional-box`，是量子力学的第 6 波；`separation-of-variables`、`parseval` 已写）。那份稿子把 `three-dimensional-box` 由 28 层推到 29 层，所以上表 `density-of-states`、`blackbody-radiation`、`photon-gas`、`debye-model` 的层在两份都落盘以后各加 1（30、31、32、32），分波不变。热学前 6 波可以和量子力学的前几波并排发。万一 `three-dimensional-box` 晚了，先发 `ising-model`，第 7 波后一半往后挪，别的节不受影响。
- 别的跨领域前置都已 `reviewed`（概率论 `classical-probability`、`central-limit-theorem`、`entropy`、`random-walks`，牛顿力学 `drag`，单变量微积分 `hyperbolic-functions`，多变量微积分 `cylindrical-spherical`，电磁学 `magnetization`、`em-waves`，振动与波 `dispersion-relations`，量子力学 `photons`、`matter-waves`），不用等。
- 估到 60 分钟的 3 节（`statistical-entropy`、`ideal-gas-partition-function`、`ising-model`）和 58 的 3 节是最险的，各节「篇幅风险」写了超了先看哪里，第 2.7 节写了备用的拆法。

---

## 2. 大纲改动清单

一次落盘，单独一个提交；用编辑工具改文件头，改完跑 `npm run content`，看没有多余前置的警告，再核对层级和第 1 节的表一致。

### 2.1 新建的节（撤不回，第 6 节第 1、2 条）

```yaml
id: physics.thermal-physics.negative-temperature
title: |
  负温度
goal: |
  会由两能级系统的熵说明负温度是什么意思，并判断负温度的系统和别的系统接触时热量往哪边流。
prerequisites: [physics.thermal-physics.statistical-entropy, physics.thermal-physics.entropy-increase]
status: outline
```

```yaml
id: physics.thermal-physics.photon-gas
title: |
  光子气体与斯特藩-玻尔兹曼定律
goal: |
  会由普朗克定律求光子气体的内能、压强和熵，并推出斯特藩-玻尔兹曼定律。
prerequisites: [physics.thermal-physics.blackbody-radiation, physics.thermal-physics.maxwell-speed-distribution]
status: outline
```

### 2.2 标题、goal 改动

| 节 | 现在 | 改成 | 理由 |
| --- | --- | --- | --- |
| `blackbody-radiation` 的 goal | 会由腔内电磁波的模式数和量子化的能量推出普朗克定律，并得到斯特藩-玻尔兹曼定律和维恩位移定律。 | 会由腔内电磁波的模式数和量子化的能量推出普朗克定律，并得到维恩位移定律。 | 斯特藩-玻尔兹曼定律随 `photon-gas` 走。不拆就不改。 |

别的标题、goal 逐条对过要讲的内容，都对得上，不改。`statistical-entropy` 的 goal 里没有负温度，拆出去不用改。

### 2.3 前置改动：本领域

| 节 | 现在 | 改成 | 理由 | 层级 |
| --- | --- | --- | --- | --- |
| `microstates` | `classical-probability` | 加 `temperature` | 要用「平衡态」「系统」「外界」，现在的链上一节热学也没有。`temperature` 是根节点，加了不花层级。 | 9 不变 |
| `stirling-approximation` | `microstates`、`taylor-polynomial`、`fundamental-theorem` | `microstates`、概率论 `central-limit-theorem` | goal 的后一半「为什么大系统的多重性集中在最可能的宏观态附近」就是大数定律和中心极限定理在 $p=\frac12$ 的二项分布上说的事，斯特林公式再补上它们管不到的「离得很远时有多小」。中心极限定理带进来泰勒多项式、微积分基本定理、分部积分、高斯积分、方差、协方差、正态分布、矩母函数，原来两条因此变多余、去掉。 | 10→18 |
| `statistical-entropy` | `stirling-approximation`、`entropy` | 加概率论 `entropy` | 要说玻尔兹曼熵和信息熵的关系，要用等可能时信息熵最大（`#thm-max-entropy`）。概率论决定稿第 2.4 节留给这一批定的三条之一。 | 21 不变 |
| `boltzmann-distribution` | `statistical-entropy` | 加 `equipartition` | `equipartition:54` 和第 8 题把「平方项为什么分到$\frac12\kB T$」的证明许给了这一节。换方法重证别的节的结论，要列前置。 | 22 不变 |
| `maxwell-speed-distribution` | `boltzmann-distribution`、概率论 `normal-distribution`、`cylindrical-spherical` | 去掉 `normal-distribution` | 经 `stirling-approximation` 已在链上，留着就多余。概率论决定稿建议加的 `joint-distributions` 也已在链上，不用加。 | 23 不变 |
| `einstein-solid` | `partition-function`、`equipartition` | `partition-function`、量子力学 `photons` | `equipartition` 经 `boltzmann-distribution` 在链上，变多余。加 `photons`：要用$h$和「能量按$h\nu$一份一份」。TODO 里待定的「挂 `photons` 还是 `bohr-model`」照「只用$h\nu$就挂 `photons`」定（我替你定的，两种都是 0 节变）。 | 24 不变 |
| `fluctuations` | `partition-function`、概率论 `variance` | 去掉 `variance` | 已在链上，变多余；概率论决定稿建议换成的 `covariance`（$\sqrt N$定律）也已在链上。 | 24 不变 |
| `ideal-gas-partition-function` | `partition-function`、多变量微积分 `polar-double-integrals` | `partition-function`、`chemical-potential`、量子力学 `matter-waves` | 高斯积分已在链上，`polar-double-integrals` 变多余。加 `chemical-potential`：要兑现它第 7 题（3）许诺的「常温常压下气体的化学势是负的」。加 `matter-waves`：态要数得出来，得有$\lambda=\frac hp$和驻波（第 6 节第 4 条）。 | 24 不变 |
| `paramagnetism` | `partition-function`、`hyperbolic-functions` | 加电磁学 `magnetization`、`third-law` | 磁化强度、顺磁性、磁矩的势能$-\vb m\cdot\vb B$要在链上；`third-law` 讲过等温、绝热交替降温，这一节用具体的熵重算，照「换方法重讲」列前置。 | 24 不变 |
| `ising-model` | `paramagnetism`、`phase-transitions` | 加 `free-energy-criteria` | 低温时自洽方程有三个解，要用「自由能最小」挑出哪一个。TODO 待定的一条，这份定下来加（我替你定的）。 | 25 不变 |
| `brownian-motion` | `equipartition`、概率论 `random-walks`、牛顿力学 `drag` | 加 `heat-conduction-diffusion` | 照 TODO：要接扩散系数$D$和$t\approx\frac{L^2}D$；黏度$\eta$也由它带进来。 | 19 不变 |

不改的：`partition-function`、`grand-canonical`、`density-of-states`、`blackbody-radiation`、`debye-model`，以及留到以后的 3 节。

### 2.4 前置改动：别的领域指向这里的

都不用改。以这 16 节为前置的别的领域小节有两节，都是量子力学大纲：`fermi-golden-rule` ← `density-of-states`（34 层，只看这份稿子不变），`radiative-transitions` ← `blackbody-radiation`（35 层，不变；它要的是普朗克定律，拆出 `photon-gas` 以后仍挂对）。概率论决定稿第 2.4 节留给批次 30 的三条（`fluctuations` 换 `covariance`、`statistical-entropy` 加 `entropy`、`maxwell-speed-distribution` 加 `joint-distributions`）：中间一条照做，前后两条因为挂了中心极限定理已自动满足。

### 2.5 讨论过、不改的前置

在改完的图上逐条单独试算（括号里是层级变了几节、多余前置怎样变）：

- `microstates` 加 `photons` 或 `bohr-model`（加 `bohr-model` 变 13 节，`microstates` 9→23，整条线推后 4 层）：为的只是「能量一份一份」。不取：这一节把等间隔的能量当作模型写明，来历当旁白链过去。
- `stirling-approximation` 只挂 `law-of-large-numbers`（1 节，18→17）：少一层，可「宽度约$\sqrt N$、形状是正态」就没有依据，后面几节还得各自挂正态分布、矩母函数。不取。
- `statistical-entropy` 加 `entropy-increase`（10 节各推后 1 层，出 2 条多余）：不取。这一节由概率推出「总多重性最大」，熵增原理当旁白；`negative-temperature` 要用它推热量的流向，在那里加（0 节变）。
- `ideal-gas-partition-function` 改挂 `three-dimensional-box`（5 节各推后 1 层，出 1 条多余）：见第 6 节第 4 条。
- `ising-model` 加 `van-der-waals`（25→26）或 `maxwell-construction`（25→27，出 2 条多余）：两者都是平均场，只当旁白对照，不加。
- `debye-model` 改挂 `density-of-states`、`einstein-solid`，不挂 `blackbody-radiation`（31→30，0 多余）：可行，但德拜的做法就是「照黑体辐射数一遍，再截断」，挂着读起来顺；它没有下游，早一层没有好处。不改。
- `debye-model` 改挂 `photon-gas`（31→32）：为的只是$\int_0^\infty\frac{x^3}{e^x-1}\dd x$的值。不改，那个值在 `debye-model` 里再叙述一遍。
- `photon-gas` 加 `maxwell-relations`（0 节）：玻尔兹曼 1884 年由$p=\frac u3$推$u\propto T^4$要用能量方程，放难题里从熵的恰当性推，链上有 `exact-equations`。不加。
- `photon-gas` 加 `fluctuations`（0 节）：第 7 题用到涨落公式，题干写出式子并链过去就够。不加。
- `fluctuations` 加 `grand-canonical`（24→25）：粒子数的涨落由二项分布直接算，一般的式子放在 `grand-canonical` 第 5 题。不加。
- `brownian-motion` 加 `boltzmann-distribution`（19→23）：爱因斯坦 1905 年的推法要用外力下的平衡分布，放难题、把分布写进题干。不加，这一节留在第 1 波。
- `maxwell-speed-distribution` 加概率论 `multivariate-normal`（0 节，出 1 条多余）：它的第 7 题只当旁白回指。不加。
- `grand-canonical` 加 `partition-function`（0 节，出 1 条多余）：巨势只类比$F=-\kB T\ln Z$，当场推，不加；两节可以同一波写。
- `einstein-solid` 加 `third-law`（0 节）：低温热容趋于零只当对照，不加。

### 2.6 试算

```json
{ "new": {
    "negative-temperature": ["statistical-entropy", "entropy-increase"],
    "photon-gas": ["blackbody-radiation", "maxwell-speed-distribution"] },
  "add": {
    "microstates": ["temperature"],
    "stirling-approximation": ["math.probability.central-limit-theorem"],
    "statistical-entropy": ["math.probability.entropy"],
    "boltzmann-distribution": ["equipartition"],
    "einstein-solid": ["physics.quantum-mechanics.photons"],
    "ideal-gas-partition-function": ["chemical-potential", "physics.quantum-mechanics.matter-waves"],
    "paramagnetism": ["third-law", "physics.electromagnetism.magnetization"],
    "ising-model": ["free-energy-criteria"],
    "brownian-motion": ["heat-conduction-diffusion"] },
  "remove": {
    "stirling-approximation": ["math.calculus.taylor-polynomial", "math.calculus.fundamental-theorem"],
    "maxwell-speed-distribution": ["math.probability.normal-distribution"],
    "einstein-solid": ["equipartition"],
    "fluctuations": ["math.probability.variance"],
    "ideal-gas-partition-function": ["math.vector-calculus.polar-double-integrals"] } }
```

（不带领域前缀的指热学。）结果：层级变 1 节（`stirling-approximation` 10→18），两个新节是第 22、31 层；已写 0 节；多余前置改前 0、改后 0；光学 `lasers` 仍是 36，`quantum-statistics` 36、`fermi-gas` 和 `bose-einstein-condensation` 37 不变。两个新节只要一个，或都不要，别的节的层级都一样。

### 2.7 拆不拆

- **建议现在就拆的两处**：
  - `statistical-entropy`：照原样写有玻尔兹曼熵、统计温度、和热力学熵一致、和信息熵的关系、连续系统怎样数、负温度六块，新概念三个，估 64 分钟。负温度自成一个问题，有自己的例子和历史，拆出去两节都是一两个新概念。`carnot-theorem` 第 7 题指过来的链接不用改：`statistical-entropy` 仍留一句并链到新节。
  - `blackbody-radiation`：普朗克定律一条线（空腔、模式数、经典的困难、普朗克定律、两头的极限、位移定律）已有 6 块；斯特藩-玻尔兹曼定律一条线（总能量、压强、熵、化学势、流出去的能流）又有 5 块。合起来估 75 分钟。拆开以后每节都有两道例题，goal 各占一半。
- **估到 60、先不拆的**，写出来超了再报：
  - `ideal-gas-partition-function`：备用的拆法是把「吉布斯佯谬」单独成节（前一节到熵的公式、化学势，后一节讲$N!$从哪来、佯谬、什么时候不能除）。现在不建议拆：$N!$的理由和熵的公式是同一件事的两面，拆了前一节要先用一个没说理由的$N!$。
  - `ising-model`：备用的拆法是「一维伊辛模型的严格解」单独成节。goal 只要平均场，一维放难题、二维只叙述，不拆。
  - `boltzmann-distribution`：备用的拆法是把「连续的状态和能量均分」并到 `maxwell-speed-distribution` 前面单独成节。估 58，先不拆。

---

## 3. 每节的内容安排

### 3.0 各节共用

- 结构、证明块、句子、情境都照 `docs/briefs/rules.md`。`sketch` 的主线定理写「**证明思路**」，短的写完整「**证明**」。写 20 到 60 分钟，内容写足，不为篇幅删例题、边界情况、读法和证明里的步子。
- 每条定义都要有「为什么」「读法」「边界情况」，下面只在有特别内容时写出来，没写的不等于不要。
- 近似要写清三件事：略去了什么，在什么条件下可以略，误差大约多大。这一批几乎每节都有近似，这是审查会盯的地方。
- **记号**见第 4.3 节。最容易乱的三个：$P$ 只写概率、$p$ 只写压强；$g_j$（带下标）是简并度、$g(\varepsilon)$ 是态密度、不带的 $g$ 是重力加速度；$\Omega$ 是多重性，不是样本空间，也不是巨势。
- **平均**：$\langle\ \rangle$ 在 `kinetic-theory` 里是「同一时刻对所有分子求平均」。统计力学里是按概率求的期望。第一次用的节（`boltzmann-distribution`）说一句两者的关系：分子很多、互不影响时，由大数定律，两种平均几乎相等。概率论的 `\E`、`\Var` 不进热学的宏，涨落写 $\langle(\Delta E)^2\rangle$，写明就是方差。
- **能量量子化怎么交代**：`microstates` 到 `boltzmann-distribution` 的链上没有量子力学。写成模型的设定（「设一个振子的能量只能是 $0$、$\varepsilon$、$2\varepsilon$……」），旁白说一句这是量子力学的结论，链 [量子谐振子：升降算符](lesson:physics.quantum-mechanics.oscillator-ladder)，不拿来推理。「能级」「基态」「激发态」「量子化」按中学基础词，不标、第一次括注英文。

**已写小节用过的情境**（不再当主情境，也别落到同一组数上；用 `inventory.mjs` 和题干逐道看过）：

- 热学：热水冷水混合、铁栏杆与木椅；轮胎打气、潜水气瓶、探空气球、热气球；墨水散开、月球没有大气；香水、真空室里的平均自由程、光风车、铜里电子的平均自由程；平行板拖拽、羽绒服、保温瓶、冰箱门、热水管；水烧成汽、焦耳叶轮、过冷水结冰、冷却的铜块；柴油机、瓶口白雾、上升的空气；汽油机、海洋温差、热泵、空调；橡皮筋（`free-energy-criteria` 第 7 题，只问力和温度的关系，微观解释留给了这一批）；燃料电池；高山上水的沸点、冰刀、珠峰；氩的临界点、云室；绝热去磁（只当场景）；挂在细丝上的小镜子抖动（`equipartition` 第 6 题）；大气里分子的平均重力势能（同一节第 8 题）；麦克斯韦妖（`second-law` 第 8 题）。
- 概率论：生日、扑克、摸球、装信封、粒子放格子（`classical-probability` 第 8 题）、糖果隔板法（`counting` 第 5 题）；DNA 碱基、口令、十二球（`entropy`）；马踢死士兵、彩票、错字；热线、卢瑟福和盖革；螺栓、新生儿体重；民调、电梯；轮盘、湖的面积；艾伦菲斯特罐（`stationary-distributions` 第 7 题，已经用来回答「分子迟早回到开始的样子」）；高分子链、股票、太阳里的光子（`random-walks`）；有限个能级的配分函数（`moment-generating-functions` 第 7 题）；麦克斯韦 1860 年的两条假设（`multivariate-normal` 第 7 题）。
- 别的领域：大气层外的太阳光 $1361\,\mathrm{W/m^2}$（电磁学、狭义相对论几处当已知数用，这里照用这个数，不重讲它）；汞在 $4.2\,\mathrm K$ 超导；天空为什么是蓝的（电磁学 `dipole-radiation` 的开头和例 2）；氦氖激光器两个能级的原子数之比（光学 `lasers` 例 1）；宇宙微波背景的重复像（微分几何，题目里一句）。

**这一批的主情境**（同一波的节之间不重复；表里没有的情境写稿时要用，先查这张表和上面的单子）：

| 波 | 节 | 开头和例题 | 题目里另用的 |
| --- | --- | --- | --- |
| 1 | `microstates` | 两块小晶体分能量；一小块磁性晶体里的 10 个磁矩 | 铜金合金的有序排列、正氢和仲氢、洗乱的牌 |
| 1 | `brownian-motion` | 布朗 1827 年的花粉；1 微米的小球；佩兰测玻尔兹曼常量 | 钾离子在水里、动态光散射量蛋白质、神经里的运输、布朗怎样排除「活力」 |
| 2 | `stirling-approximation` | 屋里的空气为什么不会全到左半边；1 摩尔铅里分能量的办法数 | 洗牌、计数器、压缩文件 |
| 3 | `statistical-entropy` | 两块金属接触；铅块；硬盘里的信息熵和热学熵 | 硅里掺杂、黑洞、高分子链的弹力、西拉德引擎和兰道尔、冰的剩余熵 |
| 4 | `negative-temperature` | 珀塞尔和庞德 1951 年的氟化锂；磁场里的质子 | 红宝石激光、混合两群自旋、负温度热库的热机、2013 年的冷原子 |
| 4 | `boltzmann-distribution` | 温度升十度反应快一倍；太阳光谱里的氢线 | 二氧化碳的弯曲振动、星际一氧化碳当温度计、蛋白质变性、恒星光谱（佩恩） |
| 5 | `partition-function` | 正丁烷的三种扭转；屋里和大气里空气的平均高度 | 一氧化碳的转动、二氯乙烷、空位、DNA 拉链、太阳中心的原子核 |
| 5 | `maxwell-speed-distribution` | 宇宙里最多的氢，大气里为什么几乎没有；真空里的表面多久沾满气体 | 铀的同位素分离、努森池量蒸气压、泻流的分子束、太阳里的聚变、蒸发变凉 |
| 5 | `grand-canonical` | 一氧化碳中毒；表面吸附（朗缪尔） | 肌红蛋白和血红蛋白、高压氧、协同结合 |
| 6 | `einstein-solid` | 金刚石的热容为什么小；氮气的振动 | 碘分子、铜、麦克斯韦为热容发愁、爱因斯坦 1907 |
| 6 | `fluctuations` | 临界点附近忽然变乳白的二氧化碳；一杯水、一粒纳米金；空气里半微米的小格 | 蛋白质分子、电容上的热噪声、薛定谔的 $\sqrt n$ |
| 6 | `ideal-gas-partition-function` | 吉布斯佯谬；氪气熵的绝对值和量热的结果对照；氮气的化学势 | 超冷铷原子、液氦、氢的电离（萨哈）、同位素混合 |
| 6 | `paramagnetism` | 居里 1895；磁共振成像里只有百万分之几的质子在出力；绝热去磁算到多少 | 稀释制冷机里的顺磁盐、朗之万的经典模型、超极化 |
| 7 | `ising-model` | 铁升到 1043 K 失去磁性；外斯的「分子场」 | 镍、居里-外斯定律、伊辛 1925 年的误判、从众 |
| 7 | `density-of-states` | 音乐厅里 440 Hz 附近有多少个共振；一升氮气有多少个态可占 | 房间声学（施罗德频率）、半导体里的二维电子、洛伦兹的赌（听鼓声） |
| 8 | `blackbody-radiation` | 炉子由红变白；太阳和人体的峰值波长 | 双色测温、宇宙微波背景的峰、「紫外灾难」的史实、星星为什么没有绿的 |
| 9 | `photon-gas` | 太阳表面温度、地球该有多冷；宇宙微波背景的光子数 | 太阳黑子、人体散热、宇宙膨胀、爱因斯坦 1909、放大镜能不能比太阳更热 |
| 9 | `debye-model` | 用铜的声速预言它的热容；和 `third-law` 例 1 的数对上 | 铅和金刚石、银、铝、石墨、能斯特的实验 |

**正确选项的字母**：已写的 26 道选择题 A 到 E 各 12。这一批 18 道（每节第 2 题，都是多选、5 个选项）照下表排，写完是 A 20、B 20、C 21、D 20、E 20。只写 16 节时去掉 `negative-temperature`（BE）、`photon-gas`（AE）两行，是 A 19、B 19、C 21、D 20、E 18，C 和 E 差 3，要把别的一节的一个 C 换成 E（例如 `debye-model` 改成 DE），收尾再数。

| 节 | 字母 | 节 | 字母 | 节 | 字母 |
| --- | --- | --- | --- | --- | --- |
| `microstates` | BD | `grand-canonical` | CE | `density-of-states` | BD |
| `stirling-approximation` | ACE | `maxwell-speed-distribution` | BC | `ising-model` | ADE |
| `statistical-entropy` | AD | `einstein-solid` | ADE | `blackbody-radiation` | BC |
| `negative-temperature` | BE | `fluctuations` | AC | `photon-gas` | AE |
| `boltzmann-distribution` | CD | `ideal-gas-partition-function` | BDE | `debye-model` | CD |
| `partition-function` | ABE | `paramagnetism` | AC | `brownian-motion` | BC |

（下面各节草案里先列对的、再列错的，字母照这张表排。）

### 3.1 `microstates` 微观态与多重性

- **问题**：两块一样的小晶体挨在一起，能量一份一份地在原子之间倒来倒去，没有谁在指挥。为什么过一会儿，两边总是分得差不多？能量全挤到一边的机会有多大？
- **链**：热学只有 `temperature`；概率论只到 `classical-probability`、`counting`。没有内能、热量、熵，没有随机变量、期望、独立、二项式定理，没有二阶导数以上的微积分。所以能量就叫「能量」，不写$U$；不说「平均值」是期望，只比各种情形的概率。
- **主线**：
  1. 例子先行：4 个小磁针（磁性晶体里的原子像小磁针），每个只能朝上或朝下。列出 16 种情形，按朝上的个数归类：1、4、6、4、1。
  2. 定义（`def-microstate`）：把系统的每一个组成部分处在什么状态都说清楚，这样的一种情形叫作微观态（microstate）；只用能量、体积、粒子数这些宏观量说出来的状态叫作宏观态（macrostate）。为什么要分：看得见的是宏观态，力学管的是微观态。边界情况：哪些量算宏观量，要先说定（第 8 题追问）；同一种原子换个位置算不算新的微观态，这里的原子各占一个格点，算；气体里的分子不同，见[理想气体的配分函数](lesson:physics.thermal-physics.ideal-gas-partition-function)（提前提到）。
  3. 定义（`def-multiplicity`）：一个宏观态包含的微观态的个数叫作它的多重性（multiplicity），也叫微观态数，记作$\Omega$。说明这里的$\Omega$不是概率论的样本空间。
  4. 等概率假设（`def-equal-probability`）：能量、体积、粒子数都不变、和外界不来往的系统处在平衡态时，能到达的每个微观态机会相等。这是统计力学的出发点，写明是假设，不由力学推出（和 `classical-probability#def-classical-model` 对照：那里也是先假定等可能）。所以宏观态的概率 $=\frac{\Omega}{\text{总的微观态数}}$。边界情况：刚碰上、还没到平衡的系统不适用；「能到达」三个字要紧（第 7 题）。
  5. 定理（`thm-two-state-multiplicity`）：$N$个各有两种状态的部分，恰有$n_1$个处在第一种状态的微观态有$\binom N{n_1}$个，总共$2^N$个。证明一句（乘法原理、组合数）。给这类模型起名「两能级系统（two-level system）」，在同一段。
  6. 爱因斯坦固体（`def-einstein-solid`）：固体里的原子在平衡位置附近振动，一个原子当作三个互不影响的振子；每个振子的能量从最低的算起只能是$0,\varepsilon,2\varepsilon,\dots$。$N$个振子一共有$q$份能量。定理（`thm-einstein-multiplicity`）：$\Omega(N,q)=\binom{q+N-1}q$。证明写完：$q$个圆点和$N-1$根隔板排一行，和 `counting` 第 5 题分糖果是同一种数法，回指。
  7. 白话收束：两块晶体各是一个爱因斯坦固体时，分法的个数是两边多重性的乘积；乘积在哪里最大，见例 2。人越多越集中，见[斯特林公式与大数统计](lesson:physics.thermal-physics.stirling-approximation)。
- **例题**：例 1　一小块磁性晶体里 10 个原子磁矩，没有外磁场，朝上朝下能量一样。恰好 5 个朝上的概率$\frac{252}{1024}\approx0.246$，4 到 6 个朝上的约$0.656$。最可能的宏观态也不到四分之一。例 2　两块晶体各 3 个振子（各相当于一个原子），一共 6 份能量：总数$\binom{11}6=462$；A 分到$0,1,\dots,6$份的多重性乘积依次是 28、63、90、100、90、63、28。平分的机会约$0.216$，全挤到指定的一边约$0.061$，挤到任一边约$0.121$。份数少，挤到一边并不稀奇。
- **图**：`function-plot` 的 `sequences`，画 A 分到$n$份能量的概率：两块各$N$个振子、共 60 份，滑块$N$从 2 到 40，式子用 `prod` 写三个组合数之比，纵轴到$0.09$。说明：$N$大了，柱子收到中间。$N=30$时全挤到指定一边的概率约$5\times10^{-12}$（标准差约 5.4 份，可方差不在这一节的链上，图的说明里不说「标准差」，说「大多落在 30 上下十来份以内」）。横轴图上写作 n，是 A 分到的份数。
- **术语**：进表 `microstate`、`macrostate`（都在 `def-microstate`）、`multiplicity`、`equal-probability-postulate` 等概率假设（fundamental postulate of statistical mechanics）、`two-level-system` 两能级系统、`einstein-solid` 爱因斯坦固体。
- **题目**：
  - p1 简单 ★：锂离子电池充电时，锂离子一个个嵌进石墨的空位。取很小的一片，12 个空位，每个至多嵌一个，嵌在哪里随便。充到一半（嵌 6 个）时的微观态数，是充到四分之一（嵌 3 个）时的几倍：$\frac{924}{220}=4.2$；解答说充到哪里微观态最多，电压曲线也和它有关（只说一句）。
  - p2 选择（BD）：对的——两块互不来往的系统，合起来的多重性是两边的乘积；能量给定、处在平衡态的爱因斯坦固体，「全部能量都在第 1 个振子上」和「能量平均分给各个振子」这两种具体的分法机会一样。错的——多重性大的宏观态，它的每个微观态机会也大；$N$个振子只有一份能量时多重性是 1；朝上的个数越多，两能级系统的多重性越大。
  - p3 中等：2 个原子的固体（6 个振子）共有 4 份能量，指定的一个振子一份能量也没有的概率：$\frac{\binom84}{\binom94}=\frac59\approx0.556$。解答说：能量低的情形机会反而大，因为剩下的能量有更多分法；这是[玻尔兹曼分布](lesson:physics.thermal-physics.boltzmann-distribution)的影子。
  - p4 中等 ★：铜金合金 CuAu：8 个铜原子、8 个金原子占 16 个格点，其中 8 个是甲类、8 个是乙类。高温时随便占。甲类格点上恰好一半是铜的概率：$\frac{\binom84^2}{\binom{16}8}=\frac{4900}{12870}\approx0.381$；解答对照全是铜的概率$\frac1{12870}$，低温时却真会排成这样，因为能量有高低，等概率假设里的「能量不变」不再成立。
  - p5 难：（1）用两种数法证明$\sum_{j=0}^q\Omega(N_1,j)\,\Omega(N_2,q-j)=\Omega(N_1+N_2,q)$；（2）说出它在两块晶体接触时的意思。
  - p6 难：两块爱因斯坦固体$N_1$、$N_2$个振子，共$q$份能量。（1）写出 A 从$j$份变到$j+1$份时乘积的比；（2）证明乘积先增后减（$N_1,N_2\ge2$）；（3）份数很大时，最可能的分法使两边每个振子平均分到的能量近似相等。（讲解不说第（3）条，只说「见第 6 题」；`statistical-entropy` 接着用。）
  - p7 思考 ★（历史）：氢分子有两种，正氢和仲氢，两者平时几乎不互变。常温的氢气里约$3:1$；急速冷到$20\,\mathrm K$以后好几天里还是这个比例，加了催化剂才变成几乎全是仲氢，并放出热来，液氢因此会自己蒸发掉一部分。（1）没有催化剂时，「能到达的微观态」少了哪些？（2）这时等概率假设错了，还是用法错了？（3）怎样规定「系统」和「能到达」，才让假设在两种时间尺度上都能用？
  - p8 思考 ★：刚拆封的一副牌按顺序排好，洗乱以后，得到任何一种指定的排列，机会都是$\frac1{52!}$。（1）那为什么觉得「洗乱」了，不觉得每次都得到了一件极稀奇的事？（2）换一套分类（例如把某个人刚洗出的那一种排列也起个名字），「整齐」还特殊吗？（3）物理里的宏观态是谁规定的，能不能随便换？
- **误区**：「能量平均分给每个振子的那种分法最可能，所以每个振子分到的都差不多。」（每一种具体的分法机会都一样，p2 也问，二处为限）；「等概率假设说每个宏观态机会相等。」
- **留给后面**：对数、熵、温度一个字不说；「大系统极集中」只看图，道理归 `stirling-approximation`；两边平均能量相等只在 p6。
- **篇幅风险**：中（52）。

### 3.2 `brownian-motion` 布朗运动与扩散

- **问题**：1827 年，植物学家布朗在显微镜下看见水里的花粉微粒抖个不停。有人说它们是活的，他换成玻璃粉、石粉，照样抖。一颗 1 微米的小球，一分钟能抖出多远？从它抖得多远，怎样数得出一摩尔有多少个分子？
- **链**：有 `equipartition`、`heat-conduction-diffusion`（所以有 `viscosity`、扩散系数、菲克定律）、`random-walks`、`drag`。没有熵、玻尔兹曼分布、热力学第二定律、化学势，没有一阶线性方程那一节（`linear-first-order`）；`separable` 在链上，$\dot y=a-by$按分离变量解。
- **主线**：
  1. 起名（`def-brownian-motion`）：悬浮在液体或气体里的微小颗粒，被周围分子不停撞击而做的无规则运动叫作布朗运动（Brownian motion）。为什么大颗粒不抖：撞的次数多，来回抵消。边界情况：灰尘在阳光里翻飞主要是气流，不是布朗运动。
  2. 接随机游走：`random-walks#thm-rw-diffusion` 说一个方向上$\langle x^2\rangle=2Dt$，三个方向加起来是$6Dt$（由$r^2=x^2+y^2+z^2$直接加，不必用 `#thm-rw-vector`；用它时$\ell^2=6D\tau$，和一维的$a^2=2D\tau$别混）。起名「均方位移（mean square displacement）」，说明它是「均方根距离」（`random-walks#def-rms-distance`）的平方。$\langle\ \rangle$在这里是对许多颗粒、或对许多次重复的观测求平均。
  3. 剩下的问题：$D$由什么决定？颗粒受两种力，水分子杂乱的撞击$F_{\text{杂}}$和阻力$-bv$（`drag#def-drag`）。小球在黏性流体里慢慢运动，比流体分子大得多，离器壁和别的颗粒都远时，$b=6\pi\eta r$（斯托克斯定律，Stokes' law；条件写进定理，这里不证，$\eta$是黏度，`viscosity#def-viscosity`）。
  4. 定理（`thm-einstein-relation`，爱因斯坦关系）：颗粒和周围流体处在温度为$T$的平衡态、阻力和速度成正比、杂乱的撞击和颗粒当时的位置无关时，时间比$\frac mb$长得多以后，$\langle x^2\rangle\approx\frac{2\kB T}bt$，所以$D=\frac{\kB T}b$；小球$D=\frac{\kB T}{6\pi\eta r}$。证明（朗之万 1908 年的办法，写完整）：$m\ddot x=-b\dot x+F_{\text{杂}}$两边乘$x$，$\frac{\dd}{\dd t}(x\dot x)=\dot x^2+x\ddot x$；对颗粒求平均，$\langle xF_{\text{杂}}\rangle=0$，由能量均分$\frac12m\langle\dot x^2\rangle=\frac12\kB T$（颗粒当一个大「分子」，`equipartition#thm-equipartition`）。记$y=\langle x\dot x\rangle$，$m\dot y=\kB T-by$，$y=\frac{\kB T}b(1-e^{-bt/m})$；$\langle x^2\rangle$的导数是$2y$。每一步写明平均和求导为什么能换（有限个颗粒的平均是有限和）。
  5. 读法：$D$里有$T$（撞得多猛）和$b$（拖得多狠），撞和拖是同一群分子干的，所以两者连在一起。边界情况：时间比$\frac mb$短时不成立（第 6 题；`random-walks` 第 5 题的离散模型说过短时间里位移和时间成正比，回指，不重讲）；和颗粒的质量无关。
  6. 佩兰：1908 年起，佩兰在显微镜下量藤黄树脂小球的位移，由$\langle x^2\rangle$反算$\kB$，再由$R=N_{\mathrm A}\kB$得$N_{\mathrm A}$，和别的办法得到的一致，连怀疑原子的人也服了；他因此得 1926 年诺贝尔物理学奖。
- **例题**：例 1　直径$1.0\,\mu\mathrm m$的小球在$25\,^\circ\mathrm C$的水里（$\eta=0.89\times10^{-3}\,\mathrm{Pa\cdot s}$）：$D\approx4.9\times10^{-13}\,\mathrm{m^2/s}$，1 秒里一个方向上的方均根位移约$0.99\,\mu\mathrm m$，和自己的直径一样大；1 分钟约$7.7\,\mu\mathrm m$。再算热运动的方均根速率约$4.7\,\mathrm{mm/s}$（密度取$1.05\times10^3\,\mathrm{kg/m^3}$）和$\frac mb\approx6.6\times10^{-8}\,\mathrm s$：速度每过这么一点时间就被打乱，每次只挪约$0.3\,\mathrm{nm}$，所以看到的远比$4.7\,\mathrm{mm/s}$慢。例 2　接 `heat-conduction-diffusion` 例 2 的$t\approx\frac{L^2}D$：半径$100\,\mathrm{nm}$的墨粒$D\approx2.5\times10^{-12}\,\mathrm{m^2/s}$，一个方向上的方均根位移到$1\,\mathrm{cm}$要$\frac{L^2}{2D}\approx2.0\times10^7\,\mathrm s$，大半年；一滴墨几分钟就散开，靠的是水的流动。说明两个式子差的因子 2 来自「典型距离」怎样定。
- **图**：SVG。左：一颗小球每隔 30 秒的位置连成的折线（脚本模拟，写明是模拟）；右：$\langle x^2\rangle$随$t$的双对数示意，短时间斜率 2、长时间斜率 1，拐在$\frac mb$。
- **术语**：进表 `brownian-motion` 布朗运动、`einstein-relation` 爱因斯坦关系（Einstein relation；和爱因斯坦的别的式子无关）、`mean-square-displacement` 均方位移。概率论「均方根距离」（`math.probability.rms-distance`，锚点 `def-rms-distance`）在这里第二次当名词用，进概率论的表、`random-walks` 补标（第 5 节）。斯托克斯定律只在这一节用，只加锚点 `thm-stokes-drag`。
- **题目**：
  - p1 简单 ★：显微镜下一颗小球 1 秒里一个方向上的方均根位移是$1.0\,\mu\mathrm m$，要到$10\,\mu\mathrm m$约需多少秒：$100$。
  - p2 选择（BC）：对的——同一种液体里，半径减半，同样时间里的均方位移变为 2 倍；颗粒在三个方向上的均方位移相等时，空间里的均方位移是一个方向上的 3 倍。错的——颗粒越重（大小不变）$D$越小；观察的时间减半、步子就减半，所以量出的方均根位移和时间成正比；水温升高 1%（热力学温度）、$\eta$不变时，方均根位移也增大 1%。
  - p3 中等 ★（史实里的办法，数是设的）：佩兰式的测量。小球半径$0.53\,\mu\mathrm m$，水温$290\,\mathrm K$，$\eta=1.1\times10^{-3}\,\mathrm{Pa\cdot s}$，每隔 30 秒量一次，一个方向上位移的平方平均是$23.0\,\mu\mathrm m^2$。取$R=8.314\,\mathrm{J/(mol\cdot K)}$，由此算$N_{\mathrm A}$（以$10^{23}\,\mathrm{mol^{-1}}$为单位，三位有效数字）：$5.72$。解答说误差主要来自半径、次数不够多。
  - p4 中等 ★：钾离子在水里的漂移：电场$E$中受力$eE$，稳定速度和$E$成正比，$v=\mu_{\mathrm e}E$，$25\,^\circ\mathrm C$时量得$\mu_{\mathrm e}=7.62\times10^{-8}\,\mathrm{m^2/(V\cdot s)}$。求它的扩散系数（$10^{-9}\,\mathrm{m^2/s}$，三位）：$b=\frac e{\mu_{\mathrm e}}$，$D=\frac{\kB T\mu_{\mathrm e}}e\approx1.96$。神经信号靠钾离子的扩散和漂移。
  - p5 难（爱因斯坦 1905 年的推法）：颗粒受向下的恒力$F$，在液体里到了平衡时数密度按$\rho(z)=\rho_0e^{-Fz/\kB T}$分布（写明这是[玻尔兹曼分布](lesson:physics.thermal-physics.boltzmann-distribution)的结论，和 `equipartition` 第 8 题大气的式子同形，这里当已知）。（1）写出漂移和扩散各带过多少颗粒；（2）由两者抵消推出$D=\frac{\kB T}b$；（3）推导里没有提到颗粒怎样抖，为什么也能得到抖动的快慢？
  - p6 难：解出$\langle x^2\rangle=\frac{2\kB T}b\Bigl[t-\frac mb\bigl(1-e^{-bt/m}\bigr)\Bigr]$（$t=0$时都在原点）；证明$t\ll\frac mb$时约是$\frac{\kB T}mt^2$、$t\gg\frac mb$时约是$2Dt$，说出两头各像什么运动；代例 1 的数，问为什么佩兰那时看不到前一段。
  - p7 思考 ★（历史）：布朗换过玻璃粉、石粉，还用封在石英里多年的水。（1）这些对照各排除了什么说法？（2）爱因斯坦的式子里，哪几条是能拿去量、可能被推翻的预言？（3）为什么「量$N_{\mathrm A}$」比「看见它在抖」更能说服怀疑原子的人？
  - p8 思考 ★（现实）：人的运动神经从脊髓到脚约 1 米，蛋白质在细胞里$D$约$10^{-11}\,\mathrm{m^2/s}$。（1）只靠扩散要多久？（约$1.6\times10^3$年。）（2）突触的间隙约$20\,\mathrm{nm}$，递质$D$约$3\times10^{-10}\,\mathrm{m^2/s}$，要多久？（约$0.7\,\mu\mathrm s$。）（3）细胞什么时候靠扩散、什么时候要花能量用马达蛋白搬？大型动物为什么要有血液循环？
- **误区**：「颗粒抖动是因为它自己的分子在动。」；「布朗运动就是分子的热运动，显微镜下看见的是分子。」；「平均下来撞击互相抵消，所以颗粒不动。」
- **留给后面**：平衡分布从哪来归 `boltzmann-distribution`；涨落和耗散的一般关系不提名字。
- **篇幅风险**：高（58）。超了先把佩兰一段和误区压短，第 6 步的史实保留人名和结论。

### 3.3 `stirling-approximation` 斯特林公式与大数统计

- **问题**：屋里每个空气分子在左半边、右半边的机会各半。只有 100 个分子时，左半边不多于 40 个或不少于 60 个的机会约$5.7\%$，不算稀奇。屋里有约$10^{27}$个分子，为什么谁也没见过左半边占到$51\%$？$10^{27}$的阶乘，计算器连一位也给不出，怎样算？
- **链**：概率论到 `central-limit-theorem`；微积分有 `taylor-polynomial`、`improper-integrals`、`integration-by-parts`，没有换元积分法（`substitution`）、没有数学分析的伽马函数、没有概率论的 `entropy`；热学只有 `microstates`、`temperature`。
- **主线**：
  1. 定理 1（`thm-log-factorial`）：$N\ge1$时$N\ln N-N+1\le\ln N!\le N\ln N-N+1+\ln N$。证明写完：$\ln N!=\sum_{k=1}^N\ln k$，$\ln x$递增，和曲线下的面积$\int_1^N\ln x\,\dd x=N\ln N-N+1$夹着比（原函数$x\ln x-x$当场求导核对）。于是$\ln N!\approx N\ln N-N$，相对误差趋于 0。拿数看：$N=10$差$14\%$，$100$差$0.9\%$，$1000$差$0.07\%$。
  2. 定理 2（`thm-stirling`，斯特林公式）：$N\to\infty$时$\frac{N!}{\sqrt{2\pi N}\,N^Ne^{-N}}\to1$。证明思路：$N!=\int_0^\infty x^Ne^{-x}\dd x$（分部积分，归纳；数学分析 `gamma-function:22` 有这个式子，只当旁白），被积函数的峰在$x=N$，$N\ln x-x$在峰处展开到二次，得$N\ln N-N-\frac{(x-N)^2}{2N}$，剩一个钟形下的面积$\sqrt{2\pi N}$（换元积分法不在链上，`#thm-gaussian` 又只有$e^{-x^2}$，所以引 `normal-distribution` 证过的「$e^{-(x-\mu)^2/(2\sigma^2)}$下的面积是$\sqrt{2\pi}\,\sigma$」，取$\mu=\sigma^2=N$，不重新换元）；写明略去的三次项和两侧的尾巴在$N$大时可以略，这一步不证。直接用它：$10!$误差$0.8\%$，相对误差约$\frac1{12N}$（只叙述）。
  3. 什么时候要$\sqrt{2\pi N}$：取对数时它只添$\frac12\ln(2\pi N)$，$N=10^{23}$时约 27，和$10^{24}$级的$\ln N!$比不值一提；算「恰好」的概率时却不能丢（第 4 步）。这一条说清，读者以后才不乱。
  4. 定理 3（`thm-binary-multiplicity`）：两能级系统$N$个部分，$xN$个处在第一种状态（$0<x<1$取定，$xN$是整数），$\ln\Omega=N\,h(x)+(\text{最多和}\ln N\text{同量级的项})$，$h(x)=-x\ln x-(1-x)\ln(1-x)$。证明：代定理 1。说一句$h$和概率论信息熵的式子一个样，只是用自然对数，联系在[玻尔兹曼熵与统计温度](lesson:physics.thermal-physics.statistical-entropy)。边界情况：$x=0$、$1$时$\Omega=1$，$h$按极限取 0，也对。
  5. 峰有多窄：$x=\frac12+\delta$，$h\approx\ln2-2\delta^2$，所以$\frac{\Omega}{\Omega_{\max}}\approx e^{-2N\delta^2}$。朝上的个数的标准差是$\frac{\sqrt N}2$，占总数的$\frac1{2\sqrt N}$。和已有的两条定理对上：往$\frac12$集中是伯努利大数定律（`law-of-large-numbers#thm-bernoulli-lln`），形状是正态是棣莫弗-拉普拉斯定理（`central-limit-theorem#thm-de-moivre-laplace`）。开头的$10^{27}$个分子、左半边占$51\%$（$\delta=0.01$）：指数里是$-2\times10^{23}$这样的数。
  6. 离峰很远时：中心极限定理说的是「几个标准差」以内，它没说极小的概率。取定$x\ne\frac12$，要用定理 3：$\ln P\approx-N[\ln2-h(x)]$，和$-2N\delta^2$不是一回事。拿$N=1000$、700 个朝上比，两边要同样对待指数前面的系数：准确值$\ln P\approx-85.9$；只比指数，$-N[\ln2-h]\approx-82.3$，$-2N\delta^2=-80$；都带上前面的系数（$\frac1{\sqrt{2\pi Nx(1-x)}}$和正态密度的峰高），是$-85.9$和$-83.7$，正态大了约 9 倍。（别拿不带系数的$-82.3$去和带系数的$-83.7$比，那样看上去反而是正态更准。）所以说「多重性极小」时引斯特林公式，不引正态近似。
- **例题**：例 1　开头的屋子：一升空气约$2.5\times10^{22}$个分子，取$N=10^{22}$：左右两半的分子数各偏离一半达百万分之一（$\delta=10^{-6}$）时，多重性只有最大值的$e^{-2\times10^{10}}$，约$10^{-8.7\times10^9}$；写出来小数点后有八十多亿个零。说明这里$\delta$很小，指数里再下一项约$\frac43N\delta^4\approx0.01$，可以略。例 2　1 摩尔铅有$3N_{\mathrm A}$个振子，平均每个分到 2 份能量，$\ln\Omega\approx3N_{\mathrm A}(3\ln3-2\ln2)\approx3.45\times10^{24}$，$\Omega$是一个约有$1.5\times10^{24}$位的数。推导先由`thm-einstein-multiplicity`得$\ln\Omega\approx N[(1+\bar q)\ln(1+\bar q)-\bar q\ln\bar q]$（$\bar q=\frac qN$），这个式子加锚点放在讲解里（`thm-einstein-multiplicity-large`），`statistical-entropy` 要引。
- **图**：`function-plot` 画$\frac\Omega{\Omega_{\max}}=e^{N(h(x)-\ln2)}$，滑块$N$从 10 到 5000（步长让 10、100 附近取得到），横轴$x$从 0 到 1：越来越像一根针。
- **术语**：进表 `stirling-approximation` 斯特林公式（锚点 `thm-stirling`；简介写$\ln N!\approx N\ln N-N$和带$\sqrt{2\pi N}$的两种，写明$N$很大）。
- **题目**：
  - p1 简单 ★：一副牌 52 张有$52!$种顺序。用斯特林公式（带$\sqrt{2\pi N}$的）求$52!$（以$10^{67}$为单位，三位有效数字）：$8.05$（精确$8.07$）；解答说一秒洗一次、从宇宙诞生洗到现在也只洗过$10^{18}$次的量级，几乎可以肯定每次洗出的都是没出现过的顺序。
  - p2 选择（ACE）：对的——$\ln N!\approx N\ln N-N$的相对误差随$N$增大趋于 0；$N$个两能级的部分，朝上的个数的标准差和$\sqrt N$成正比；$N$增到 4 倍，「朝上的比例落在$\frac12\pm0.01$以内」的概率变大（$N$很大时）。错的——$N$越大，恰好一半朝上的概率越大；$\ln N!$和$N\ln N-N$的差随$N$增大趋于 0。
  - p3 中等：$N=10^6$个两能级的部分，朝上比一半多 1000 个的多重性是最大值的几倍：$e^{-2}\approx0.135$。
  - p4 中等 ★：$250000$个气体分子随机分在容器的两半，恰好各一半的概率（保留三位有效数字）：$\sqrt{\frac2{\pi N}}\approx0.00160$；解答说最可能的情形也只有千分之一点六，可它附近几百个情形合起来几乎是 1。
  - p5 难：不靠定理 2 的积分，另证常数是$\sqrt{2\pi}$：（1）设$a_N=\frac{N!}{\sqrt N\,N^Ne^{-N}}$，证明$\ln a_N-\ln a_{N+1}=(N+\frac12)\ln(1+\frac1N)-1$，它是正的，从而$a_N$递减、有极限$a$（题干给$2t<\ln\frac{1+t}{1-t}<2t+\frac{2t^3}{3(1-t^2)}$可用，$0<t<1$，取$t=\frac1{2N+1}$；右半用来得到差小于$\frac1{12N(N+1)}$、加起来有限，所以$a>0$，少了这一步第（2）问不能相除）；（2）用棣莫弗-拉普拉斯定理里$P(S_{2N}=N)$的大小定出$a=\sqrt{2\pi}$（题干说明可以用「中间那根柱子的高约是密度乘宽」，写明这里不要求严格）。
  - p6 难 ★：探测器每秒平均数到$N$个光子，个数服从参数为$N$的泊松分布（`poisson-distribution` 在链上）。（1）证明恰好数到$N$个的概率约$\frac1{\sqrt{2\pi N}}$，$N=10^4$时约$0.0040$；（2）证明数到$N+k$个（$|k|\ll N^{2/3}$）的概率约是它的$e^{-k^2/(2N)}$倍；（3）说读数的起伏约是$\sqrt N$。
  - p7 思考 ★（现实）：1000 个二进制位的文件，每一位是 1 的概率是$0.1$，互不影响。（1）恰好 100 个 1 的文件有多少个？写成$2$的多少次方（约$2^{464}$，粗算$2^{469}$）。（2）为什么说几乎每次遇到的都是 1 的个数在 100 上下的文件，可以给它们编短一些的号？（3）最多能把文件压到原来的几成？一位一位单独压，压得下来吗？（引到[信息熵](lesson:math.probability.entropy)，只链接。）
  - p8 思考：$N$个分子全在左半边，准确的概率是$2^{-N}$。（1）拿正态密度去估，会得到指数里是$-\frac N2$的数。$N=100$时两者各约多大？（准确的约$7.9\times10^{-31}$；只看指数$e^{-50}\approx1.9\times10^{-22}$，带上密度的峰高是$1.5\times10^{-23}$，差七八个数量级。题面写明按哪一个估。）（2）中心极限定理错了吗？它承诺的是什么？（3）什么样的问题里，这种差别真的要紧？举一个你熟悉的、关心「极少见的事」的例子。（讲解第 6 步只给 700 那个例子，不说全在一边。）
- **误区**：「$N$越大，正好一半对一半的机会越大。」；「大数定律说朝上朝下的个数之差趋于 0。」（差的典型大小约$\sqrt N$，趋于 0 的是比例）
- **留给后面**：熵、信息熵的名字；玻意耳式的「不可逆」；不重提艾伦菲斯特罐和「迟早回到开始」。
- **篇幅风险**：高（58）。超了先看第 5、6 步有没有把同一件事说两遍；定理 2 的思路不删。

### 3.4 `statistical-entropy` 玻尔兹曼熵与统计温度

- **问题**：[克劳修斯不等式与熵](lesson:physics.thermal-physics.entropy)里的熵由热量除以温度算出来，单位是$\mathrm{J/K}$。维也纳中央公墓玻尔兹曼的墓碑上却刻着$S=k\log W$，$W$只是一个个数。数一数情形，怎么会和量热量得到同一样东西？
- **链**：有 `entropy`、`carnot-theorem`、`first-law`（自由膨胀）、`kinetic-theory`、概率论 `entropy`。没有 `entropy-increase`、`third-law`、`equipartition`、`thermodynamic-potentials`；「孤立系统」「熵增原理」只能当旁白（同领域，提前提到的写法不适用，它们已写：括注英文、标 id、链过去，不拿来推）。
- **主线**：
  1. 两个系统合起来，多重性相乘；熵是广延的，要相加。把乘变成加的只有对数（底和系数待定，这里不证「只有」，写「对数正好做到」）。定义（`def-boltzmann-entropy`）：能量、体积、粒子数给定的系统处在平衡态，$S=\kB\ln\Omega$，$\Omega$是符合这些条件的微观态数，叫作玻尔兹曼熵（Boltzmann entropy），也叫统计熵。为什么乘$\kB$：为了和$\mathrm{J/K}$的熵对上（第 4 步）。读法。边界情况：$\Omega=1$时$S=0$，熵有了自然的零点（和 `third-law` 的约定对照，旁白）。
  2. 连续的系统怎样数：气体分子的位置、动量连续地变，能量正好等于$U$的情形谈不上「个数」。办法两条：能量允许在$U$到$U+\delta U$之间（$\delta U$叫能量的宽容度，不起名）；位置和动量分成小格，一格算一个微观态。说清两件事都不要紧：$\delta U$放大 10 倍，$\ln\Omega$只多约$\ln10\approx2.3$，和$10^{23}$级的$\ln\Omega$比可以不计；格子大小只给每个粒子的熵添一个常数，熵变里抵消（量子力学定出格子的大小，见[理想气体的配分函数](lesson:physics.thermal-physics.ideal-gas-partition-function)）。写到这里为止，不提相空间（分析力学的词，`adiabatic-invariants` 第 7 题说过「相空间体积」，旁白一句回指）。
  3. 两块物体接触：总能量不变，A 有能量$U_{\mathrm A}$的概率正比于$\Omega_{\mathrm A}(U_{\mathrm A})\,\Omega_{\mathrm B}(U-U_{\mathrm A})$，取对数就是总熵；由[斯特林公式与大数统计](lesson:physics.thermal-physics.stirling-approximation)看到的那种极窄的峰，几乎总停在总熵最大处。定理（`thm-equal-temperature`）：这时两边的$\pdvc SU{V,N}$相等。定义（`def-statistical-temperature`）：$\frac1T=\pdvc SU{V,N}$，这样定的$T$叫作统计温度（statistical temperature）。为什么取倒数：能量由$\pdvc SU{}$小的流向大的，取倒数以后就是由热流向冷。边界情况：$S$随$U$减小的系统，$T$是负的，见[负温度](lesson:physics.thermal-physics.negative-temperature)（只这一句，接住 `carnot-theorem` 第 7 题）。
  4. 定理（`thm-entropies-agree`）：统计温度就是热力学温度，体积不变时玻尔兹曼熵和热力学熵只差一个常数。证明思路分三句：互相接触到平衡的系统两种温度各自相等，所以统计温度是热力学温度的函数；拿一个算得出的系统定这个函数，单原子理想气体$\Omega\propto V^NU^{3N/2}$（第 5 题细算），$\frac1T=\frac{3N\kB}{2U}$，和 `kinetic-theory#thm-temperature-ke` 的$U=\frac32N\kB T$一样，所以两者是同一个数，这也说明系数为什么取$\kB$；于是体积不变时$\dd S=\frac{\dd U}T$，和 `entropy#thm-fundamental-relation` 给的一样。体积也变时，理想气体的$\pdvc SV{U,N}=\frac{N\kB}V=\frac pT$，对得上；一般的系统这里不证。
  5. 三个熵对照（表）：热力学熵（由可逆吸热定义，只定到差一个常数）、玻尔兹曼熵（由$\Omega$定义）、概率论的信息熵。$\Omega$个微观态等可能时，信息熵$H=\log_2\Omega$比特，所以$S=(\kB\ln2)H$：熵是「知道了能量、体积、粒子数以后，还差多少信息才说得清是哪个微观态」，1 比特合$\kB\ln2\approx9.57\times10^{-24}\,\mathrm{J/K}$。由信息熵最大的定理（`math.probability.entropy#thm-max-entropy`），等可能时这个值最大。微观态不等可能时怎样写，见[由配分函数求热力学量](lesson:physics.thermal-physics.partition-function)。两个 id 各标各的。
  6. 兑现前面的四处：自由膨胀体积加倍，每个分子的位置多一倍，$\Omega$变为$2^N$倍，$\Delta S=N\kB\ln2=nR\ln2$，和 `entropy-increase` 算的一样；倒回去的机会是$2^{-N}$（`second-law` 第 8 题（1）），所以熵增是「几乎必然」，不是力学禁止。熵数的是微观态，位置和能量的分法都算，不是看着整不整齐（`entropy-increase` 第 8 题（3））。
- **例题**：例 1　铅块：$N$个振子的爱因斯坦固体，每份$\varepsilon$，由 `#thm-einstein-multiplicity-large` 求$S(U)$、$T(U)$，得$\frac1T=\frac{\kB}\varepsilon\ln\bigl(1+\frac{N\varepsilon}U\bigr)$；温度高、每个振子分到许多份时$U\approx N\kB T$，每个原子$3\kB T$。只说到这里，完整的$U(T)$和热容归 `einstein-solid`（那里从配分函数再得一次，回指这里）。例 2　一块$1\,\mathrm{TB}$的硬盘写满互不相干的数据，$8\times10^{12}$比特，信息熵换成热学单位是$7.7\times10^{-11}\,\mathrm{J/K}$；室温下和它相当的热量只有约$2.3\times10^{-8}\,\mathrm J$。硬盘上可分辨的 0、1 只占它全部微观态的极小一份，所以两个熵的算法一样、数的东西不一样。
- **图**：`function-plot`：A、B 两块物体的熵$a\ln x$、$b\ln(10-x)$和它们的和，滑块改 A 的大小；和的最高点处两条曲线的斜率大小相等。横轴写作 x，是 A 的能量。
- **术语**：进表 `boltzmann-entropy` 玻尔兹曼熵（别名统计熵）、`statistical-temperature` 统计温度。热学的「熵」照旧标 `physics.thermal-physics.entropy`，信息熵标 `math.probability.information-entropy`。
- **题目**：
  - p1 简单 ★：$300\,\mathrm K$的一大池水吸收$1\,\mathrm J$，它的多重性的自然对数增加多少（以$10^{20}$为单位，三位有效数字）：$2.41$；解答说多重性变为原来的$e^{2.4\times10^{20}}$倍，可见多出来一点点能量就多出多少种分法。
  - p2 选择（AD）：对的——两个互不来往的系统，合起来的玻尔兹曼熵是两者之和；能量的宽容度$\delta U$放大 100 倍，1 摩尔气体的熵几乎不变。错的——多重性加倍，熵也加倍；两块接触着、和外界隔绝的物体，$S_{\mathrm A}(U_{\mathrm A})+S_{\mathrm B}(U-U_{\mathrm A})$一瞬间也不会减少（极小的减少随时在发生；不能写成「孤立的系统里熵一瞬间也不会减少」：照本节的定义，能量、体积、粒子数给定的平衡态，$S=\kB\ln\Omega$是一个固定的数，那句话反而对）；两块物体接触到平衡时，两边的熵相等。
  - p3 中等 ★：半导体工业往硅里掺磷，每一百万个硅格点里换进一个磷原子，位置随机。每摩尔格点因此多出的熵（以$10^{-4}\,\mathrm{J/K}$为单位，三位）：$R[-x\ln x-(1-x)\ln(1-x)]\approx1.23$；解答说正是这点熵让材料难以提纯到底。
  - p4 中等 ★：霍金 1974 年得到，质量为$M$的黑洞有熵$S=\frac{4\pi\kB GM^2}{\hbar c}$，能量是$Mc^2$（当已知）。由统计温度的定义求一个太阳质量（$1.99\times10^{30}\,\mathrm{kg}$）的黑洞的温度，题面给常数，以$10^{-8}\,\mathrm K$为单位、三位有效数字：$T=\frac{\hbar c^3}{8\pi GM\kB}\approx6.19$（题面给$\hbar=1.055\times10^{-34}$、$c=3.00\times10^8$、$G=6.67\times10^{-11}$、$\kB=1.38\times10^{-23}$）；解答顺带说质量越大温度越低。
  - p5 难：单原子理想气体。（1）说明能量在$U$到$U+\delta U$之间时，$\Omega\propto V^N\cdot R^{3N-1}\delta R$，$R=\sqrt{2mU}$是$3N$维动量空间里球壳的半径（题干说明$n$维球的体积和半径的$n$次方成正比）；（2）推出$S=N\kB\ln V+\frac32N\kB\ln U+\text{常数}$，求$T$、$p$，得$pV=N\kB T$；（3）宽容度$\delta U$在哪一步丢掉，丢掉了多少？
  - p6 难 ★（兑现 `free-energy-criteria` 第 7 题）：高分子链当作$N$节、每节长$a$、沿拉的方向只能朝前或朝后的一维链，长度是$L=(n_+-n_-)a$，各种取向能量相同。（1）写出$S(L)$，证明$L\ll Na$时$S\approx S_0-\frac{\kB L^2}{2Na^2}$；（2）内能和长度无关、温度不变时，慢慢拉长做的功$f\dd L$全变成热交出去（由$\dd U=T\dd S+f\,\dd L$，这里的链上没有自由能，不用$F$），证明拉力$f\approx\frac{\kB T}{Na^2}L$：像弹簧，劲度系数和温度成正比；（3）迅速拉长时为什么变热？和那道题的答案对一遍。
  - p7 思考 ★（历史）：西拉德 1929 年设想：盒子里只有一个分子，插进隔板，看一眼它在哪边，再让它推着隔板等温膨胀。（1）膨胀最多对外做多少功？$300\,\mathrm K$时约几焦？（$\kB T\ln2\approx2.87\times10^{-21}\,\mathrm J$。）（2）只靠一个热库做了功，违反热力学第二定律吗？「看一眼」给了多少比特？（3）兰道尔 1961 年指出，擦掉 1 比特的记录至少要放出$\kB T\ln2$的热。这怎样把账补平？（`second-law` 第 8 题（2）只问了哪一种表述，这里问数量。）
  - p8 思考 ★（历史）：水结成冰以后，每个氧原子周围 4 个氢，两近两远。鲍林 1935 年数了数：每个水分子的两个氢可以选 6 种朝向，每根氢键上「恰有一个氢」又只有一半的机会满足。（1）由此说明 1 摩尔冰的多重性约$\bigl(\frac32\bigr)^{N_{\mathrm A}}$，求熵（$R\ln\frac32\approx3.37\,\mathrm{J/(mol\cdot K)}$）。（2）量热实验发现冰冷到接近绝对零度时还剩约$3.4\,\mathrm{J/(mol\cdot K)}$。这说明什么？（3）[热力学第三定律](lesson:physics.thermal-physics.third-law#thm-nernst)说各个平衡态的熵趋于同一个值。矛盾吗？
- **误区**：「熵就是混乱程度，看着整齐熵就小。」（已在 `entropy-increase` 说过比方粗略，这里只从数微观态的角度说一句，不重复结冰的例子）；「能量流向低温物体，是因为低温物体『缺』能量。」（每一次交换两个方向都有，只是一头的分法多得多）；「信息熵和热力学熵是同一个量。」
- **留给后面**：负温度的内容；不等概率的熵；理想气体熵里的常数和$N!$；爱因斯坦固体的热容。
- **篇幅风险**：很高（60）。第 6 步是兑现旧账，写成一段，不另起例子；第 5 步的表代替文字。超了先看例 2 的白话。

### 3.5 `negative-temperature` 负温度（新节，第 6 节第 1 条）

- **问题**：1951 年，珀塞尔和庞德把一块氟化锂晶体放进强磁场，再让磁场突然反向，晶体里的核自旋有几分钟处在「负温度」。它们比绝对零度还冷吗？拿它碰一块热铁，热量往哪边流？
- **链**：有 `statistical-entropy`、`entropy-increase`、`carnot-theorem`、`second-law`、`stirling-approximation`。没有玻尔兹曼分布（同一波的另一节，别引）、没有 `third-law`、没有电磁学；磁矩在磁场里两种能量写成设定，旁白链电磁学 `magnetic-force-on-currents#thm-magnetic-energy`。
- **主线**：
  1. $N$个两能级的部分，低能级 0、高能级$\varepsilon$，高能级上有$n_2=xN$个，$U=xN\varepsilon$，由 `stirling-approximation#thm-binary-multiplicity`，$S=N\kB h(x)$。画出来是一座拱：$U$从 0 起熵增大，过了一半能量，再加能量熵反而减小。
  2. 定理（`thm-two-level-temperature`）：$\frac1T=\frac{\kB}\varepsilon\ln\frac{n_1}{n_2}$，即$\frac{n_2}{n_1}=e^{-\varepsilon/(\kB T)}$。证明：$h'(x)=\ln\frac{1-x}x$。读法：低能级上的多，$T$为正；一样多，$\frac1T=0$，温度无穷大；高能级上的多，$T$为负。
  3. 定义（`def-negative-temperature`）：系统的$\pdvc SU{V,N}<0$时，它的统计温度是负的，叫作负温度（negative temperature）。为什么这样定义：不是新规定，照`def-statistical-temperature`算出来就是负的。边界情况：要有负温度，得有一段能量，加能量反而减少分法。一杯气体的动能、整块晶体的振动没有上限，加能量总是多出分法，不会有负温度。（只说这两个例子，不写「能量没有上限的系统都不会有负温度」：昂萨格 1949 年的点涡模型能量没有上限，也有负温度。）
  4. 定理（`thm-negative-is-hotter`）：两个系统接触、只交换能量，热量从$\frac1T$小的流向$\frac1T$大的。所以负温度的系统和任何正温度的接触都放热，它更热。证明：$\dd S_{\text{总}}=\bigl(\frac1{T_{\mathrm A}}-\frac1{T_{\mathrm B}}\bigr)\dd U_{\mathrm A}$，和 `entropy-increase`「过程能否自发进行」那一块的式子一样，只是现在$\frac1T$可以取负值；由熵增原理。从冷到热的次序：$0^+$、300 K、$\pm\infty$、$-300\,\mathrm K$、$0^-$。用$-\frac1T$当数轴就顺了。
  5. 自旋怎样满足条件：每个自旋的能量有上限（实验里的负温度都靠这一条）；这群自旋彼此交换能量很快，和晶格交换得慢，几分钟里能单独当一个系统。反转磁场以前朝着磁场的多，反转以后就成了逆着磁场的多。
  6. 和已有的话对上：`carnot-theorem` 第 7 题说的「热力学温度都是正的」，推理用了「一定要向低温热库放热」，负温度的热库不满足（第 7 题）。激光里的粒子数反转（population inversion，光学 `lasers`）也常说成负温度，可激光介质靠外界不断供能维持，不是平衡态，只是借这个比值说话。
- **例题**：例 1　磁场$1.0\,\mathrm T$里的质子，两个能量相差$\varepsilon=2.82\times10^{-26}\,\mathrm J$（$\frac\varepsilon{\kB}\approx2.04\,\mathrm{mK}$）。$300\,\mathrm K$时低能级比高能级只多约百万分之七；磁场反向以后，两边的个数对调，温度是$-300\,\mathrm K$。相差这样小，核磁信号才那么弱。例 2　氟化锂里锂核和氟核是两群自旋，会互相交换能量（简化成$\varepsilon$相同、个数相同的两群，写明是简化）：一群高能级占$0.40$，另一群占$0.70$，混合以后都是$0.55$，$T=\frac{\varepsilon}{\kB\ln(0.45/0.55)}\approx-4.98\frac\varepsilon{\kB}$。一个正温度、一个负温度，合出来是负温度；求的是能量守恒，不是把两个温度平均。史实：阿布拉加姆和普罗克特 1958 年用氟化锂做过这类实验（暂找不到来源）。
- **图**：`function-plot`：拱形的$\frac S{N\kB}=h(x)$，加一条切线，滑块移动切点；切线朝上是正温度，水平是无穷大，朝下是负温度。
- **术语**：进表 `negative-temperature`（锚点 `def-negative-temperature`）。「粒子数反转」标光学的 id（规矩 C，写稿时在光学的表里核）。
- **题目**：
  - p1 简单 ★：核磁实验里用射频脉冲把质子搅得高能级占 60%、低能级占 40%，$\frac\varepsilon{\kB}=2.04\,\mathrm{mK}$。这群自旋的温度是多少（mK，三位有效数字）：$-5.03$。
  - p2 选择（BE）：对的——温度由$+\infty$变到$-\infty$时，两能级系统的能量不跳变；负温度的系统再吸热，温度的绝对值变小。错的——负温度的系统比绝对零度冷；理想气体加热到足够高也会到负温度；负温度的系统熵是负的。
  - p3 中等：两群同样的自旋，甲有$3N$个、高能级占$0.30$，乙有$N$个、占$0.80$。合在一起到平衡后的温度，以$\frac\varepsilon{\kB}$为单位：$3.31$（合起来占$0.425$）；解答说乙是负温度，甲人多，合出来是正的。
  - p4 中等 ★：1960 年梅曼的红宝石激光器用闪光灯把铬离子抽到高能级，两个能级相差$1.79\,\mathrm{eV}$。某一刻高能级上的个数是低能级的$1.20$倍，按本节的比值算，「温度」是多少（以$10^5\,\mathrm K$为单位，三位）：$-1.14$；对照室温下的比值约$10^{-30}$。
  - p5 难：不用斯特林公式。（1）把一个部分从低能级提到高能级，$\ln\Omega$变化$\ln\frac{n_1}{n_2+1}$；（2）由此直接得到第 2 步的定理，说清哪里用了$n_1$、$n_2$很大；（3）$N=4$时照这个办法各步的「$\frac1T$」是多少？小系统的温度为什么说不准？
  - p6 难：（1）求两能级系统的热容$C=N\kB\frac{y^2e^y}{(e^y+1)^2}$，$y=\frac\varepsilon{\kB T}$，并证明$T$和$-T$时相同、总是正的；（2）从$T=0^+$一路加热到$0^-$，一共要多少热量？（3）加热经过$T=\pm\infty$时发生了什么特别的事吗？
  - p7 思考 ★（历史）：拉姆齐 1956 年讨论负温度的热力学。（1）用温度为$T_{\mathrm H}<0$和$T_{\mathrm L}>0$的两个热库开可逆热机，由$\frac{Q_{\mathrm H}}{T_{\mathrm H}}-\frac{Q_{\mathrm L}}{T_{\mathrm L}}=0$说明两个热库都在放热。（2）开尔文表述「不可能从单一热库吸热，使之完全变成功」对负温度的热库还成立吗？该怎样改？（3）这样的热机能不能解决能源问题？负温度的热库从哪里来？
  - p8 思考 ★（现实）：2013 年，慕尼黑的一个小组让光晶格里的原子处在负温度，新闻标题常写「比绝对零度更冷」。（1）标题错在哪里？（2）原子在自由空间里动能没有上限，他们用光晶格做什么，才让能量有了上限？（题干给：晶格里的原子能量落在一条有宽度的带里。）（3）写一个正确又吸引人的标题。
- **误区**：「负温度比绝对零度低。」；「负温度违反热力学第三定律。」（到负温度走的是无穷大那一头，不经过零）
- **篇幅风险**：低（46）。

### 3.6 `boltzmann-distribution` 玻尔兹曼分布与配分函数

- **问题**：厨房里的经验：温度高十度，食物坏得快一倍左右，许多化学反应也是。可由$25\,^\circ\mathrm C$升到$35\,^\circ\mathrm C$，分子的平均能量只多了 3.4%。为什么差这么多？
- **链**：`statistical-entropy` 以上加 `equipartition`。没有自由能、熵增原理、化学势、量子力学、三重积分。「热库」在链上（`quasi-static-processes#def-heat-reservoir`）。
- **主线**：
  1. 换一个问法：`microstates` 到 `statistical-entropy` 说的是能量固定的系统；现在盯住一个小系统（一个分子、一个原子，也可以是一整块晶体），它和大热库接触，能量时多时少。总能量$E_{\text{总}}$固定，两者之间的耦合很弱、耦合能不计。
  2. 定理（`thm-boltzmann-distribution`，玻尔兹曼分布）：系统处在能量为$E_i$的那个微观态的概率$P_i=\frac1Ze^{-E_i/(\kB T)}$。推导写完：小系统定在微观态$i$时，剩下的是热库的分法，$P_i\propto\Omega_{\text{库}}(E_{\text{总}}-E_i)$；取对数再展开，$\ln\Omega_{\text{库}}(E_{\text{总}}-E_i)=\ln\Omega_{\text{库}}(E_{\text{总}})-\frac{E_i}{\kB T}-\frac{E_i^2}{2\kB T^2C_{\text{库}}}+\cdots$。第二项用了统计温度的定义，第三项由$\pdvc{(1/T)}UV=-\frac1{T^2C}$。**近似用在哪、误差多大**：$E_i$和$\kB T$同量级时，第三项约是$\frac{\kB}{2C_{\text{库}}}$，一杯水当热库时约$10^{-26}$；热库无限大时严格成立。**为什么先取对数再展开**：$\Omega_{\text{库}}$本身随能量变得极快，直接对它展开，一次项和常数项之比是$-\frac{E_i}{\kB T}$，$E_i$和$\kB T$差不多大时就不小，不能截断。
  3. 起名（同一张卡片或紧跟一张 `def-boltzmann-factor`）：$e^{-E_i/(\kB T)}$叫玻尔兹曼因子（Boltzmann factor）；$\beta=\frac1{\kB T}$；这样的分布也叫正则分布（canonical distribution）。旁白一句：课本把「许多份同样的系统摆在一起看」叫系综（ensemble），能量固定的、和热库接触的分别叫微正则系综、正则系综；本领域不用这个词（我替你定的：只括注一次，不加锚点）。
  4. 定义（`def-partition-function`）：$Z=\sum_ie^{-\beta E_i}$，对所有微观态求和，叫作配分函数（partition function）。为什么这样定义：让概率加起来是 1；它是$T$的函数，也经由$E_i$依赖体积。读法：能量从最低的那一级算起时，大致是「在这个温度下够得着的微观态有多少个」（$\kB T$很小时约是最低那一层的个数，很大时每个态都算 1）。边界情况：能量整体挪一个常数，$Z$乘一个因子，概率不变；能级无穷多时要级数收敛。
  5. 简并度（`def-degeneracy`）：能量同为$E_j$的微观态有$g_j$个，叫作这个能级的简并度（degeneracy）。求和按微观态写不带$g$，按能级写要带：$Z=\sum_jg_je^{-\beta E_j}$，$P(\text{能级}j)=\frac{g_j}Ze^{-\beta E_j}$。这一条每次求和都要先问「求的是态还是能级」。
  6. 连续的状态：位置、动量连续变时，概率密度正比于$e^{-\beta E}$。两个用处：外力场里的密度$\propto e^{-mgz/(\kB T)}$，正是 `equipartition` 第 8 题的大气；定理（`thm-equipartition-proof`）：能量里含一个平方项$au^2$（$a>0$，其余部分和$u$无关；$u$是位置坐标、动量或速度的分量，取遍实数，等可能的小格在$u$上是均匀的），$\langle au^2\rangle=\frac12\kB T$。最后一个条件不能省：换成别的变量，小格不均匀，密度就要多一个因子（速率就是例子，见 `maxwell-speed-distribution`）。证明三行：$u$的密度正比于$e^{-\beta au^2}$，是方差为$\frac1{2\beta a}$的正态分布（`normal-distribution#thm-normal-moments`）。这就是 `equipartition#thm-equipartition` 的证明，兑现那里的话；一次项和更一般的见第 5 题。条件也看得清了：能量要能连续地变，一份一份时不成立（留给 `einstein-solid`）。
- **例题**：例 1　太阳表面约$5772\,\mathrm K$。氢原子$n=2$的能级比基态高$10.2\,\mathrm{eV}$，两个能级的简并度取$2$和$8$（以后在量子力学里数出来，这里当已知）：个数之比$4e^{-20.5}\approx5.0\times10^{-9}$。太阳光谱里照样有明显的巴耳末吸收线，因为氢原子实在多，十亿分之五也不少。例 2　开头的问题：反应要求相撞的分子有不少于$E_{\mathrm a}$的能量，够格的比例大致按$e^{-E_{\mathrm a}/(\kB T)}$变（阿伦尼乌斯 1889 年总结的规律）；$E_{\mathrm a}=0.55\,\mathrm{eV}$时，$25$到$35\,^\circ\mathrm C$快到$2.0$倍。平均能量没怎么变，变的是尾巴上那一小撮。写明实际反应还有别的因素，$E_{\mathrm a}$不同倍数也不同。
- **图**：`function-plot` 的 `sequences`：等间隔能级$n=0,1,2,\dots$上的概率$(1-e^{-1/s})e^{-n/s}$，滑块$s=\frac{\kB T}\varepsilon$从$0.2$到 5：低温全在最低一级，高温摊开，可是总是越高越少。
- **术语**：进表 `boltzmann-distribution` 玻尔兹曼分布（别名正则分布）、`boltzmann-factor`、`partition-function` 配分函数、`degeneracy` 简并度（量子力学那边另有自己的 id，各标各的）。
- **题目**：
  - p1 简单 ★：二氧化碳分子弯曲振动的第一激发态比基态高$0.0827\,\mathrm{eV}$，只看这个振动的一种方式、两个态简并度都是 1。$300\,\mathrm K$时这两个态的分子数之比：$0.0408$（取$\kB=8.617\times10^{-5}\,\mathrm{eV/K}$）；解答说它吸收波长约$15\,\mu\mathrm m$的红外线，正落在地面热辐射最强的一带。
  - p2 选择（CD）：对的——同一个能级的各个微观态概率相等；温度趋于无穷大时，只有有限个微观态的系统，各微观态的概率趋于相等。错的——能量最低的能级，概率一定最大（简并度能翻盘）；热库换成同温度的另一种物质，系统的分布会变；$P_i$里的$E_i$挪一个零点，概率就变。
  - p3 中等 ★：星际云里的一氧化碳：$J=1$能级比$J=0$高$\kB\times5.53\,\mathrm K$，简并度$3$和$1$。射电望远镜量出两个能级上的分子数之比是$1.50$，云的温度：$\frac{5.53}{\ln2}\approx7.98\,\mathrm K$（三位）。
  - p4 中等 ★：一种蛋白质折叠好只有一个态，展开的能量高$300\,\mathrm{kJ/mol}$，可展开的样子约有$10^{45}$种。多高的温度时，折叠和展开各占一半：$T=\frac{300000}{R\cdot45\ln10}\approx348\,\mathrm K$（三位）；解答说约$75\,^\circ\mathrm C$，和煮鸡蛋蛋白凝固的温度差不多，转变还很陡。写明是两态的粗模型。
  - p5 难（兑现 `equipartition` 第 8 题（2）的猜想）：势能$V(x)=c|x|^s$（$c,s>0$），证明$\langle V\rangle=\frac{\kB T}s$，用$s=1$、$s=2$核对；再推广到$n$个互不影响的坐标，说出$s\to\infty$是什么情形。
  - p6 难：热库不够大时差多少。把一个振子看成小系统，其余$N-1$个振子当热库，共$q$份能量（`microstates` 第 3 题的一般情形）。（1）写出它有$j$份的准确概率；（2）取定$\bar q=\frac qN$、$j$，让$N\to\infty$，证明趋于$\frac1{1+\bar q}\bigl(\frac{\bar q}{1+\bar q}\bigr)^j$，认出它是玻尔兹曼分布；（3）$\bar q=1$、$N=100$时，$j=0$到 3 的准确值（$0.4975$、$0.2513$、$0.1263$、$0.0631$）和极限差多少？
  - p7 思考 ★（历史）：巴耳末吸收线在约一万开的恒星上最强，更热的蓝星反而弱。（1）由例 1 的算法，温度升高，$n=2$上的比例怎样变？这解释得了哪一半？（2）更热时氢原子大多电离了。电离要$13.6\,\mathrm{eV}$，比$10.2$还多，为什么一万多开就能电离大半？（电离后的电子有极多的态可占，简并度大得惊人。）（3）1925 年佩恩由此算出太阳几乎全是氢，当时没人信。光看谱线强弱，为什么会以为氢不多？
  - p8 思考：（1）玻尔兹曼因子随能量减小，为什么一大块物体的能量却不在最低处，而在一个远高于最低值的地方？（2）「一个分子的温度」说不通（`temperature` 第 8 题），可玻尔兹曼分布用在一个分子上，式子里有$T$。这个$T$是谁的？（3）把同一个分子放进真空、不再和任何东西接触，它还有玻尔兹曼分布吗？
- **误区**：「能量高的分子少，是因为能量不够分。」；「配分函数是一个概率。」；「两个能级的个数之比就是$e^{-\Delta E/(\kB T)}$。」（简并度）
- **留给后面**：$U=-\pdv{\ln Z}\beta$和自由能归 `partition-function`；分子速率的分布归 `maxwell-speed-distribution`；粒子数能变归 `grand-canonical`；能量起伏的大小归 `fluctuations`。
- **篇幅风险**：高（58）。第 6 步只写到平方项，大气一句带过。

### 3.7 `partition-function` 由配分函数求热力学量

- **问题**：正丁烷的分子链能绕中间的键扭转，有三种稳定的样子，其中两种的能量高$3.8\,\mathrm{kJ/mol}$。只告诉你这几个数，能不能说出室温下它有多少内能、多少熵、多大的热容？
- **链**：有 `thermodynamic-potentials`、`entropy-increase`、`boltzmann-distribution`、概率论 `entropy` 和 `moment-generating-functions`。没有 `free-energy-criteria`、`chemical-potential`、`maxwell-relations`、量子力学。最大功、「等温等容时$F$最小」只能当旁白。
- **主线**：
  1. 定理（`thm-mean-energy`）：$U=\langle E\rangle=-\pdv{\ln Z}\beta=\kB T^2\pdv{\ln Z}T$，求导时各个$E_i$不变（体积、粒子数不变，写成`\pdvc`）。`moment-generating-functions` 第 7 题对有限个能级证过，回指；能级无穷多时要能逐项求导，写明条件，这里不证。为什么把$\langle E\rangle$当作内能$U$：大系统的能量几乎总在平均值附近，道理见[涨落](lesson:physics.thermal-physics.fluctuations)（只说这一句，不说大小和热容有关）。
  2. 不等概率时的熵。定义（`def-gibbs-entropy`）：系统处在各个微观态的概率是$P_i$时，$S=-\kB\sum_iP_i\ln P_i$，叫作吉布斯熵（Gibbs entropy）。为什么这样定义：$\Omega$个微观态等可能时它就是$\kB\ln\Omega$；它是$\kB\ln2$乘概率论的信息熵。边界情况：$P_i=0$的项按 0 算；只有一个可能的微观态时是 0。
  3. 定理（`thm-free-energy`）：对玻尔兹曼分布，$F=U-TS=-\kB T\ln Z$。证明两行：$\ln P_i=-\beta E_i-\ln Z$代进熵的定义。再说明它就是[热力学势](lesson:physics.thermal-physics.thermodynamic-potentials#def-helmholtz)里的$F$：$E_i$不变时，由吉布斯熵$\dd S=\frac1T\sum E_i\dd P_i=\frac{\dd U}T$，正是体积不变时的热力学熵；体积变时，$p=-\Bigl\langle\pdv{E_i}V\Bigr\rangle=\kB T\pdvc{\ln Z}VT$。所以$\dd F=-S\dd T-p\,\dd V$成立。和 `thermodynamic-potentials` 第 5 题的$U=-T^2\pdvc{(F/T)}TV$对上：两式是同一件事。
  4. 一张用法表：由$F(T,V)$，$S=-\pdvc FTV$，$p=-\pdvc FVT$，$C_V=T\pdvc STV=-T\frac{\partial^2F}{\partial T^2}$。步骤：列微观态 → 求$Z$ → 取对数 → 求导。
  5. 定理（`thm-energy-shift`）：每个微观态的能量都加上同一个常数$E_0$，$F$、$U$各加$E_0$，$S$、$C_V$、概率不变；$E_0$不随体积变时$p$也不变。每个能级的简并度都乘上同一个$g$，$S$多$\kB\ln g$，$F$少$\kB T\ln g$，$U$、$C_V$不变。`einstein-solid` 的零点能靠前一半。后一半说的是整个系统的每个能级：$N$个各带$g$个内部状态的粒子，要乘$g^N$，$S$多$N\kB\ln g$。光的偏振、声波的一纵两横不是这一条，那是振子的个数乘 2、乘 3，$\ln Z$、$F$、$U$、$S$、$C_V$都乘 2、乘 3。
  6. 定理（`thm-independent-product`）：两个系统互不影响、能分得清，能量相加时，$Z=Z_1Z_2$，自由能、内能、熵相加；$N$个分得清的同样的系统$Z=Z_1^N$。边界情况：气体的分子分不清，不能直接用，见[理想气体的配分函数](lesson:physics.thermal-physics.ideal-gas-partition-function)。
  7. 按能级求和$Z=\sum_jg_je^{-\beta E_j}=\sum_je^{-\beta(E_j-T\kB\ln g_j)}$：能量低和态多两件事在争，温度定胜负。括号里正是只看这一个能级时的自由能。
- **例题**：例 1　正丁烷：反式能量 0、两种旁式各$3.8\,\mathrm{kJ/mol}$，$25\,^\circ\mathrm C$。$Z=1+2\times0.216\approx1.43$，反式占约$69.8\%$，每摩尔$U\approx1.15\,\mathrm{kJ}$，$F\approx-0.890\,\mathrm{kJ}$，$S\approx6.83\,\mathrm{J/K}$。白话：能量多占了一点，熵也多了一点，换来自由能更低。写明只算这个扭转的自由度。例 2　高$H$的一段空气柱，按单个分子算$\langle z\rangle$：$Z\propto\int_0^He^{-\beta mgz}\dd z$，求导得$\langle z\rangle=\frac{\kB T}{mg}-\frac H{e^{mgH/(\kB T)}-1}$。屋里$H=3\,\mathrm m$得$1.50\,\mathrm m$，几乎正中；$15\,^\circ\mathrm C$、$H=10\,\mathrm{km}$时约$4.03\,\mathrm{km}$，低于正中；$H\to\infty$时$\frac{\kB T}{mg}\approx8.4\,\mathrm{km}$，回到 `equipartition` 第 8 题。
- **图**：`function-plot`：两个能级、高能级简并度为$g$的$\frac F\varepsilon$、$\frac U\varepsilon$随$\frac{\kB T}\varepsilon$变，滑块$g$从 1 到 20；两条线的间距是$\frac{TS}\varepsilon$。
- **术语**：进表 `gibbs-entropy` 吉布斯熵。「自由能」按 `helmholtz-free-energy` 的别名标。
- **题目**：
  - p1 简单 ★：$300\,\mathrm K$时一氧化碳分子转动部分的配分函数约$108$。每摩尔转动部分的亥姆霍兹自由能（$\mathrm{kJ}$，三位）：$-RT\ln108\approx-11.7$；解答说转动的能级很密，够得着的有一百来个。
  - p2 选择（ABE）：对的——两个互不影响的系统合起来，$\ln Z$相加；所有能量都加$E_0$，热容不变；知道了$Z(T,V)$，就能求出压强。错的——$T\to0$时$F$趋于$-\infty$；吉布斯熵只对玻尔兹曼分布有意义。
  - p3 中等 ★：1,2-二氯乙烷溶在某种溶剂里，$300\,\mathrm K$时测得反式占$75\%$，两种旁式能量相同、各占$12.5\%$。假设能量差不随温度变，$400\,\mathrm K$时反式占百分之几（写成小数，三位）：$0.657$。数是设的。
  - p4 中等 ★：铜里的空位：拿走一个格点上的原子要$1.0\,\mathrm{eV}$，每个格点当作互不影响的两能级系统。$1200\,\mathrm K$时空位占格点的比例（以$10^{-5}$为单位，三位）、空位使每摩尔热容增加多少（$\mathrm{J/K}$，三位）：$(6.31,\ 0.0491)$，题面给$\kB=8.617\times10^{-5}\,\mathrm{eV/K}$、$R=8.314\,\mathrm{J/(mol\cdot K)}$。
  - p5 难 ★：DNA 解链的「拉链模型」（基特尔 1969 年）：$N$个链节，只能从一头依次打开，开一节要能量$\varepsilon$，开着的一节有$G$种取向。（1）写出$Z$；（2）求平均打开的节数；（3）证明$N$很大时它在$\kB T_{\mathrm c}=\frac\varepsilon{\ln G}$附近突然由很少变成几乎全开，说出这和「能量与态数在争」的关系；（4）为什么$G=1$时没有这样的转变？
  - p6 难：取定各个$E_i$和$T$，对任意一组概率$P_i$定义$F[P]=\sum P_iE_i-T\Bigl(-\kB\sum P_i\ln P_i\Bigr)$。（1）证明$F[P]\ge-\kB T\ln Z$，等号当且仅当$P_i$是玻尔兹曼分布（用$\ln x\le x-1$，概率论[信息熵](lesson:math.probability.entropy#thm-max-entropy)那一节证过）；（2）由此说明平均能量取定时，熵最大的分布就是玻尔兹曼分布；（3）和[自由能判据与最大功](lesson:physics.thermal-physics.free-energy-criteria)的「$F$最小」是一回事吗？差在哪里？
  - p7 思考 ★（现实）：给一杯水列配分函数，要不要把原子核算进去？（1）室温下一个原子核的静能$mc^2$比$\kB T$大十个数量级以上（质子约$3.6\times10^{10}$倍；电子只有约$2\times10^7$倍），为什么可以不管？（2）原子核也有激发态，常见的在$1\,\mathrm{MeV}$上下。室温下、太阳中心（$1.57\times10^7\,\mathrm K$）各要不要算？（3）「这个自由度可以不算」的判据是什么？以后发现了更小的内部结构，今天算的热容会错吗？
  - p8 思考：（1）为什么说$Z(\beta)$里存着全部能级和简并度？只知道$Z$在某一个温度的值，行吗？知道整个函数呢？（和 `moment-generating-functions#thm-mgf-uniqueness` 对照。）（2）实验只能在一段温度里量$C_V$，从它能读出哪些、读不出哪些？
- **误区**：「配分函数是对能级求和，每个能级一项。」（按能级写要乘简并度）；「$F=-\kB T\ln Z$，所以$Z$翻倍$F$也翻倍。」
- **留给后面**：能量的方差和热容的关系（一个字不提）归 `fluctuations`；两能级热容的峰归 `paramagnetism`；振子归 `einstein-solid`；$N!$归 `ideal-gas-partition-function`；例 1 只求$U$、$F$、$S$，不求热容。
- **篇幅风险**：高（57）。第 7 步压成两句。

### 3.8 `maxwell-speed-distribution` 麦克斯韦速率分布

- **问题**：氢是宇宙里最多的元素，地球大气里却几乎没有氢气。可常温下氢分子的方均根速率只有约$1.93\,\mathrm{km/s}$，离逃逸速度$11.2\,\mathrm{km/s}$远得很。它们是怎样跑光的？
- **链**：有 `boltzmann-distribution`、`cylindrical-spherical`、正态分布、`joint-distributions`（只定义了二维的联合密度）、方差。没有 `mean-free-path`（只能链过去）、`multivariate-normal`、熵增原理。
- **主线**：
  1. 由玻尔兹曼分布：分子的能量是平动动能加别的（转动、振动、势能），指数能拆开，速度这一部分的概率密度$\propto e^{-\beta mv^2/2}$。定理（`thm-velocity-distribution`）：温度为$T$的平衡态里，经典力学适用时，速度的每个分量服从$N\bigl(0,\frac{\kB T}m\bigr)$，三个分量相互独立；速度落在$(v_x,v_y,v_z)$附近小块里的概率是$\Bigl(\frac m{2\pi\kB T}\Bigr)^{3/2}e^{-mv^2/(2\kB T)}\,\dd v_x\dd v_y\dd v_z$。三维的密度当场说清（概率论只定义了二维的，道理一样）。读法：不管分子之间有没有相互作用，液体里也成立，因为势能只和位置有关。旁白回指 `multivariate-normal` 第 7 题：麦克斯韦 1860 年从「各方向一样、三个分量独立」两条假设出发，这里两条都是推出来的。
  2. 从速度到速率：速率在$v$到$v+\dd v$之间，是速度空间里半径$v$、厚$\dd v$的球壳，体积$4\pi v^2\dd v$（`cylindrical-spherical#thm-spherical`，第 8 题说过，兑现）。定理（`thm-maxwell-speed`，麦克斯韦速率分布）：$f(v)=4\pi\Bigl(\frac m{2\pi\kB T}\Bigr)^{3/2}v^2e^{-mv^2/(2\kB T)}$（$v\ge0$）。起名在这一段。边界情况：速度最可能是零附近，速率却不是；量子效应显著的气体不服从（热波长，见 `ideal-gas-partition-function`）。这里的$f$是概率密度，不是平方项的个数。
  3. 定理（`thm-three-speeds`）：最概然速率$v_{\mathrm p}=\sqrt{\frac{2\kB T}m}$，平均速率$\langle v\rangle=\sqrt{\frac{8\kB T}{\pi m}}$，方均根速率$\sqrt{\frac{3\kB T}m}$，依次约是$1:1.128:1.225$。推导各一行（求导；$\int_0^\infty v^3e^{-av^2}\dd v=\frac1{2a^2}$；方均根由三个分量的方差直接得，和 `kinetic-theory#def-rms-speed` 一致）。
  4. 定理（`thm-effusion`）：各个方向机会均等的气体，单位时间撞到单位面积器壁上的分子数是$\frac14\cdot\frac NV\langle v\rangle$。证明：$\cos\theta$在$[-1,1]$上均匀分布，朝向器壁的一半平均给出$\frac14$；对速率怎样分布没有要求，只要各向同性（`photon-gas` 用在光子上）。兑现 `kinetic-theory` 里粗估的「六分之一」。小孔比平均自由程小得多时，漏出去的也是这么多，叫泻流（effusion，只加锚点）；孔比平均自由程大时是成股地喷，不能用。
  5. 尾巴：速率超过$v_{\mathrm p}$几倍的分子，比例按$e^{-v^2/v_{\mathrm p}^2}$很快变小，可不是零。回到开头：高层大气约$1000\,\mathrm K$，那里的氢是一个个原子，$v_{\mathrm p}\approx4.06\,\mathrm{km/s}$，超过逃逸速度（那么高处约$10.8\,\mathrm{km/s}$）的约占$0.27\%$；氧分子那一头，指数是$-224$。漏得慢，可几十亿年够久了。写明是粗略的图景，实际还有别的逃逸途径。
- **例题**：例 1　$300\,\mathrm K$的氮气，三个速率依次约$422$、$476$、$517\,\mathrm{m/s}$；速率超过$1000\,\mathrm{m/s}$的约占$1.05\%$（积分用计算机算，写出式子）。例 2　真空室抽到$1.0\times10^{-6}\,\mathrm{Pa}$、$300\,\mathrm K$，剩下的当作氮气：每平方米每秒撞上$\frac p{\sqrt{2\pi m\kB T}}\approx2.9\times10^{16}$个；表面每平方米约有$10^{19}$个位置，要是撞上就粘住，约 350 秒就铺满一层。所以研究干净的表面要更高的真空。
- **图**：`function-plot`：$f(v)$，滑块调温度（100 到 1000 K），再画一条 300 K 的氮气对照；说明面积总是 1，温度越高越矮越宽。
- **术语**：进表 `maxwell-speed-distribution` 麦克斯韦速率分布、`maxwell-velocity-distribution` 麦克斯韦速度分布、`most-probable-speed` 最概然速率、`mean-speed` 平均速率。泻流只加锚点；`photon-gas` 用的是定理不是这个词。
- **题目**：
  - p1 简单：$300\,\mathrm K$的氦气的最概然速率，和多少开的氩气的相同（摩尔质量取$4.003$、$39.95\,\mathrm{g/mol}$，三位有效数字）：$2.99\times10^3\,\mathrm K$。
  - p2 选择（BC）：对的——同一温度下，$\langle\varepsilon_{\mathrm t}\rangle$和$\frac12m\langle v\rangle^2$不相等；把容器里的气体抽走一半、温度不变，速率分布不变。错的——大多数分子的速率正好是$v_{\mathrm p}$；$v_x$的最可能值是$v_{\mathrm p}$；温度加倍，速率超过$v_{\mathrm p}$（各自温度下的）的比例也加倍。
  - p3 中等 ★：气体扩散法分离铀：六氟化铀（$^{235}\mathrm{UF_6}$、$^{238}\mathrm{UF_6}$的摩尔质量取$349$、$352\,\mathrm{g/mol}$）透过满是小孔的膜，理想情形下每过一级，$^{235}\mathrm U$与$^{238}\mathrm U$的个数之比乘上两者透过快慢之比。要让这个比变为原来的 4 倍，至少几级：$324$（exact）。解答说第二次世界大战时的工厂真是上千级地接起来的。
  - p4 中等 ★：努森 1909 年前后的办法：$1300\,\mathrm K$的密闭坩埚里装着银，盖子上有个$1.0\,\mathrm{mm^2}$的小孔，放在真空里，1 小时轻了$3.0\,\mathrm{mg}$。银蒸气当作单原子气体，摩尔质量$107.9\,\mathrm{g/mol}$，坩埚里银的蒸气压是多少（$\mathrm{Pa}$，两位有效数字）：$0.66$。数是设的，量级和手册接近（暂找不到来源）。
  - p5 难：（1）由速率分布求平动动能$\varepsilon$的概率密度$\frac2{\sqrt\pi}(\kB T)^{-3/2}\sqrt\varepsilon\,e^{-\varepsilon/\kB T}$（单调变换当场推，写成分布函数再求导）；（2）最可能的动能是$\frac12\kB T$，不等于$\frac12mv_{\mathrm p}^2$，为什么不矛盾？（3）动能超过$3\kB T$的分子占多少？写成一元积分（约$11\%$）。
  - p6 难 ★：分子从小孔泻流出去。（1）跑出去的分子里，速率的密度正比于$v^3e^{-mv^2/(2\kB T)}$，为什么多一个$v$？（2）证明它们的平均动能是$2\kB T$；（3）容器包着绝热层、不再加热，剩下的气体温度怎样变？（4）米勒和库施 1955 年用转动的带槽圆筒挑选速率，验证的是$v^2$还是$v^3$的式子？
  - p7 思考 ★（历史）：太阳中心约$1.57\times10^7\,\mathrm K$，$\kB T\approx1.35\,\mathrm{keV}$，两个质子要靠到能反应，按经典力学得翻过约$1\,\mathrm{MeV}$的势垒。（1）尾巴上够得着的比例大约是多少的几次方？（$e^{-739}$，约$10^{-321}$。）（2）太阳里约有$10^{57}$个质子，够不够？（3）爱丁顿 20 世纪 20 年代坚持恒星靠聚变发光，别人说恒星不够热。后来是什么救了他？（只要求说出方向：量子力学的隧穿，链 [势垒与隧穿](lesson:physics.quantum-mechanics.tunneling)。）
  - p8 思考 ★（生活）：出汗能降温，夏天泼水地面变凉。（1）跑出水面的是什么样的分子？剩下的水为什么变凉？（2）液体里分子互相吸引，讲解说速度分布照样是麦克斯韦的，为什么？（3）敞口的热水为什么越凉凉得越慢？
- **误区**：「最概然速率就是大多数分子的速率。」；「温度一样，轻分子平均动能大。」
- **留给后面**：光子的能流；热波长；费米-狄拉克分布。
- **篇幅风险**：高（57）。第 5 步的逃逸只写一段。

### 3.9 `grand-canonical` 巨正则分布

- **问题**：空气里有五分之一是氧气。混进千分之一的一氧化碳，人就会昏迷：血红蛋白上的位置有一半被它占了。千分之一的东西凭什么抢得过五分之一的？
- **链**：有 `boltzmann-distribution`、`chemical-potential`（理想气体的$\mu(T,p)$在它例 1）、`thermodynamic-potentials`、泊松分布。没有 `partition-function`（同一波，别引；要用的求导当场做）、`free-energy-criteria`、量子力学。
- **主线**：
  1. 换一种接触：小系统和大热库既交换能量、也交换粒子（热库同时是粒子库，particle reservoir）。例：血红蛋白上的一个位置，周围是溶着氧的血；固体表面的一个吸附位置，上方是气体；一屋子空气里划出的一小块。
  2. 定理（`thm-grand-canonical`，巨正则分布）：小系统处在能量$E_i$、粒子数$N_i$的微观态的概率$P_i=\frac1{\Xi}e^{-(E_i-\mu N_i)/(\kB T)}$。推导照 `boltzmann-distribution`，多出$N$这一个自变量：由 `chemical-potential` 的$\dd S=\frac{\dd U+p\,\dd V-\mu\,\dd N}T$，$\pdvc SN{U,V}=-\frac\mu T$；一次项的近似、误差和那里一样，写一句。$\mu$按每个粒子。
  3. 起名（`def-gibbs-factor`）：$e^{-(E-\mu N)/(\kB T)}$叫吉布斯因子（Gibbs factor）；（`def-grand-partition-function`）$\Xi=\sum_ie^{-(E_i-\mu N_i)/(\kB T)}$叫巨配分函数（grand partition function），对所有粒子数、所有微观态求和。为什么这样定义；读法：多占一个粒子，能量上付出$E$、从粒子库领走$\mu$。边界情况：粒子数不能变时退回玻尔兹曼分布；有几种粒子时$\mu N$换成$\sum_j\mu_jN_j$。
  4. 定理（`thm-mean-number`）：$\langle N\rangle=\kB T\pdvc{\ln\Xi}\mu{T,V}$。证明一行。起名巨势（grand potential）$\Phi_{\mathrm G}=-\kB T\ln\Xi$（`def-grand-potential`）：类比$F$，$\Phi_{\mathrm G}=U-TS-\mu N$，大的均匀系统里等于$-pV$（由 `chemical-potential#thm-g-mu-n`）。写明别的书常记$\Omega$，本领域$\Omega$是多重性。
  5. 定理（`thm-langmuir`，朗缪尔等温式）：一个位置至多占一个粒子、占了能量是$\varepsilon$，粒子来自压强为$p$的理想气体，占着的比例$\theta=\frac{p}{p+p_{1/2}}$，$p_{1/2}$只和温度有关。推导用$\mu=\mu(T,p_0)+\kB T\ln\frac p{p_0}$。朗缪尔 1918 年。边界情况：假定各位置互不影响、只铺一层。这里$\theta$是占据比例，不是角度。
- **例题**：例 1　一氧化碳中毒：一个位置空着、占氧、占一氧化碳三种可能，占着的两种个数之比是$M\frac{p_{\mathrm{CO}}}{p_{\mathrm{O_2}}}$，温度取定时$M$是常数，由两种结合的能量之差，和两种气体在同一压强下的化学势之差（质量、转动、氧分子的简并度）一起定，不只是能量之差；人的血红蛋白$M\approx230$（20 世纪初起就有人量过，是谁、哪年先量的暂找不到来源）。$p_{\mathrm{CO}}$是空气的千分之一、$p_{\mathrm{O_2}}$是$0.21$时，比值约$1.10$，被占的位置里过半是一氧化碳。$\kB T\ln230$在体温下只有约$0.15\,\mathrm{eV}$：两者合起来的「价钱」只差这么一点（不说成结合能之差），指数一放大就要命。写明把四个位置当作互不影响的。例 2　朗缪尔的吸附：由占一半时的压强$p_{1/2}$，问占到$90\%$、$99\%$各要多大的压强（9 倍、99 倍），说明为什么最后一点空位极难填满；同一条曲线也是酶、药物和受体结合的样子。
- **图**：`function-plot`：占据比例随$\frac p{p_{1/2}}$变，一条是一个位置的，一条是两个互相帮忙的位置（$\frac{x+\alpha x^2}{1+2x+\alpha x^2}$），滑块$\alpha$从 1 到 50；说明第二条起初平、中间陡。说明里不给第 6 题的结论。
- **术语**：进表 `grand-canonical-distribution` 巨正则分布、`gibbs-factor` 吉布斯因子、`grand-partition-function` 巨配分函数、`grand-potential` 巨势。朗缪尔等温式只加锚点。
- **题目**：
  - p1 简单：一个位置至多占一个粒子，占了能量是$-0.50\,\mathrm{eV}$，$\mu=-0.55\,\mathrm{eV}$，$300\,\mathrm K$，占着的概率（取$\kB=8.617\times10^{-5}\,\mathrm{eV/K}$，三位有效数字）：$0.126$。
  - p2 选择（CE）：对的——温度、体积不变，粒子库的$\mu$升高，小系统里粒子数的平均值不会减少；吉布斯因子里能量和化学势一起挪同一个零点（每个粒子加同一个常数），概率不变。错的——粒子数固定的系统也必须用巨正则分布；$\Xi$里每个粒子数只占一项；化学势为负时，占着的概率一定小于一半。
  - p3 中等 ★：肌红蛋白只有一个位置，合朗缪尔等温式。氧的压强从让它占$10\%$变到占$90\%$，要变为原来的几倍：$81$（exact）；解答说血红蛋白实测只要约 5 倍，四个位置在互相帮忙，才能在肺里装满、到组织里放下（第 6 题）。
  - p4 中等 ★：一位病人被占的位置里$30\%$是一氧化碳，$p_{\mathrm{O_2}}=13.3\,\mathrm{kPa}$，$M=230$。血液里和它平衡的$p_{\mathrm{CO}}$是多少（$\mathrm{kPa}$，三位）？进高压氧舱，$p_{\mathrm{O_2}}$升到$280\,\mathrm{kPa}$、$p_{\mathrm{CO}}$暂时不变，平衡时一氧化碳占被占位置的比例（三位）：$(0.0248,\ 0.0200)$。
  - p5 难：（1）证明$\langle N^2\rangle-\langle N\rangle^2=\kB T\pdvc{\langle N\rangle}\mu{T,V}$；（2）理想气体里划出一小块，已知其中恰有$N$个分子时的配分函数是$\frac{z^N}{N!}$（$z$和$N$无关，题干给出），求$\Xi$，证明$N$服从泊松分布，涨落是$\sqrt{\langle N\rangle}$；（3）把（1）换成等温压缩系数写出来，说明气体在临界点附近涨落为什么特别大（$\kappa_T\to\infty$）。[涨落](lesson:physics.thermal-physics.fluctuations)引这一题。
  - p6 难 ★：血红蛋白的协同。两个位置，两个都占时能量再降低$\Delta$。（1）写出$\Xi=1+2x+\alpha x^2$，说出$x$、$\alpha$的意思；（2）证明占据比例从$10\%$到$90\%$所需的压强比总小于 81（$\alpha>1$时），$\alpha\to\infty$时趋于 9；（3）推广到 4 个位置，最少能到多少？和实测的约 5 倍比，说明什么？
  - p7 思考 ★（现实）：抢救一氧化碳中毒用高浓度氧甚至高压氧。（1）由占据的式子说明为什么不是「把一氧化碳赶走」，而是「抢」。（2）一氧化碳没有气味，血红蛋白占了一半，人已经很危险；贫血的人血红蛋白也少一半，却能走动。差在哪里？（题干提示：剩下的位置还放不放得下氧。）（3）吸烟的人血里常有百分之几的一氧化碳血红蛋白，这个式子能告诉你什么？
  - p8 思考：（1）一瓶密封的气体，粒子数明明不变，为什么也常用巨正则分布算？什么时候两种算法结果一样？（2）只有几个粒子的系统呢？（3）化学势是「再放进一个粒子的价钱」，这个比方哪里合适，哪里不合适？
- **误区**：「粒子数越多的状态概率越小，因为能量高。」；「平衡时每个位置里的粒子数都等于平均值。」
- **留给后面（写明）**：「一个态上平均占几个」这种问法、费米-狄拉克和玻色-爱因斯坦分布、高温下趋于经典分布，全留给 `quantum-statistics`；第 1 题的形状和费米-狄拉克分布一样，这里不说。
- **篇幅风险**：中（55）。

### 3.10 `einstein-solid` 爱因斯坦固体与热容

- **问题**：由能量均分，每摩尔固体的热容该是$3R\approx24.9\,\mathrm{J/(mol\cdot K)}$，铜、铅都差不多。金刚石在室温下却只有$6.1$，冷下去还要小。同样是原子在振动，能量均分错在哪里？
- **链**：有 `partition-function`、`equipartition`（经 `boltzmann-distribution`）、`photons`。没有 `third-law`、玻尔模型、薛定谔方程、`fluctuations`、`ideal-gas-partition-function`。
- **主线**：
  1. 模型（`def-einstein-model` 不另立，回指 `microstates#def-einstein-solid`，这里只补「每份是$h\nu$」）：$N$个原子当作$3N$个互不影响的振子，频率都是$\nu$，能量从最低的算起只能是$0,h\nu,2h\nu,\dots$。来历：普朗克、爱因斯坦的光子一份$h\nu$（`photons#def-photon`），爱因斯坦 1907 年设想原子的振动也这样；等间隔的能级以后在量子力学里推出来（旁白链）。最低一级其实是$\frac12h\nu$，由 `partition-function#thm-energy-shift`，热容、熵不受影响。
  2. 定理（`thm-oscillator-mean-energy`）：一个振子$Z_1=\frac1{1-e^{-\beta h\nu}}$（等比级数），平均能量$\langle\varepsilon\rangle=\frac{h\nu}{e^{h\nu/(\kB T)}-1}$，平均份数$\langle n\rangle=\frac1{e^{h\nu/(\kB T)}-1}$。证明写完。和 `statistical-entropy` 例 1 由数微观态得到的一样，回指。**这条定理是 `blackbody-radiation`、`debye-model` 都要引的，锚点和条件写全**（频率为$\nu$的一个振子、和热库接触）。
  3. 定理（`thm-einstein-heat-capacity`）：$C_{V,\mathrm m}=3R\frac{x^2e^x}{(e^x-1)^2}$，$x=\frac{\theta_{\mathrm E}}T$。定义（`def-einstein-temperature`）：$\theta_{\mathrm E}=\frac{h\nu}{\kB}$叫作爱因斯坦温度。为什么这样定义：一种固体只剩一个数，不同固体的曲线缩放后重合。
  4. 高温：$x\ll1$，$\langle\varepsilon\rangle\approx\kB T-\frac12h\nu$，热容趋于$3R$，杜隆-珀蒂定律（`equipartition#thm-dulong-petit`）回来了。低温：$x\gg1$，$C\approx3Rx^2e^{-x}$，很快趋于零。
  5. 能量均分错在哪里：它的证明（`boltzmann-distribution#thm-equipartition-proof`）把能量当连续的来积分。一份$h\nu$比$\kB T$大得多时，热库给得出一份的机会只有$e^{-h\nu/\kB T}$，这个振子几乎总停在最低一级，加热也不收。碳原子轻、键硬，$\nu$大，所以金刚石室温下就「冻住」。
  6. 同一个式子管分子的振动：双原子分子的振动给热容添$R\frac{x^2e^x}{(e^x-1)^2}$，氮的$\frac{h\nu}{\kB}\approx3.4\times10^3\,\mathrm K$。转动也是一份一份的，氢分子转动惯量小，最小的一份约合$170\,\mathrm K$，冷到几十开就冻住（`equipartition` 那句兑现；不推转动的能级，写「这里不证」）。
  7. 和低温实验比：爱因斯坦的热容按指数趋于零，实测是$T^3$，慢得多。原因是原子的振动互相牵连、频率有高有低，见[德拜模型](lesson:physics.thermal-physics.debye-model)。
- **例题**：例 1　由金刚石$25\,^\circ\mathrm C$时的$6.1\,\mathrm{J/(mol\cdot K)}$定出$\theta_{\mathrm E}\approx1.31\times10^3\,\mathrm K$，再预言$1000\,\mathrm K$时约$21.7$、$100\,\mathrm K$时只有约$0.009$。前一个和韦伯 19 世纪 70 年代测到的「高温时接近$3R$」对得上。例 2　氮气的振动对$C_{V,\mathrm m}$的贡献：$300\,\mathrm K$约$0.0016R$，$1000\,\mathrm K$约$0.41R$，$2000\,\mathrm K$约$0.79R$（取$3390\,\mathrm K$），所以室温下是$\frac52R$、上千开时明显变大；并核对 `equipartition` 例 1 那句「弯曲振动各约$0.45R$」（$960\,\mathrm K$、$300\,\mathrm K$时$0.454$）。
- **图**：`function-plot`：$\frac{C_{V,\mathrm m}}{3R}$随$\frac T{\theta_{\mathrm E}}$，写成$\Bigl(\frac{1/(2x)}{\sinh(1/(2x))}\Bigr)^2$免得$x$小时溢出，再画水平线 1；滑块不用，或标出例 1 的点。
- **术语**：进表 `einstein-temperature` 爱因斯坦温度。`einstein-solid` 在 `microstates` 已进表。「冻结」只说「冻住」，不起名。
- **题目**：
  - p1 简单 ★：碘分子振动的$\frac{h\nu}{\kB}=309\,\mathrm K$。$300\,\mathrm K$时一个分子的振动平均有几份能量（三位有效数字）：$0.555$。
  - p2 选择（ADE）：对的——温度比$\theta_{\mathrm E}$高得多时，每个振子的平均能量接近$\kB T$；原子间的「弹簧」更硬、原子更轻，$\theta_{\mathrm E}$更高；最低能级取作$0$还是$\frac12h\nu$，热容一样。错的——$T\to0$时每个振子的平均份数趋于 1；爱因斯坦模型里热容随温度升高先增后减。
  - p3 中等 ★：铜的$\theta_{\mathrm E}$取$240\,\mathrm K$。$150\,\mathrm K$时铜的摩尔热容（$\mathrm{J/(mol\cdot K)}$，三位）：$20.2$；解答和$3R$、和实测的约$20$比（实测值写稿时核）。
  - p4 中等 ★：金刚石的$\theta_{\mathrm E}$取$1310\,\mathrm K$。多高的温度时，它的热容达到$3R$的一半（题面给：$\frac{x^2e^x}{(e^x-1)^2}=\frac12$的解是$x\approx2.983$；三位）：$439\,\mathrm K$。
  - p5 难：从微观态再来一遍：由$\Omega(N,q)$和斯特林公式求$S(U)$、$T$，证明得到同一个$\langle\varepsilon\rangle$（`statistical-entropy` 例 1 只走到高温）；再求熵$S(T)$，证明$T\to0$时$S\to0$，$T$大时$S\approx N\kB\ln\frac T{\theta_{\mathrm E}}+N\kB$（$N$是振子数）。
  - p6 难：（1）证明$x\to0$时$\frac{x^2e^x}{(e^x-1)^2}=1-\frac{x^2}{12}+\cdots$（用$\frac{x/2}{\sinh(x/2)}$，$\sinh$用指数写出来）；（2）由此说明「热容比$3R$小百分之一」时的温度约是$2.9\,\theta_{\mathrm E}$；（3）只知道高温一侧的热容，怎样求$\theta_{\mathrm E}$？
  - p7 思考 ★（历史）：爱因斯坦 1907 年发表这个模型时，量子的想法只用在光上，没几个人当真。（1）他拿什么数据检验？只调一个参数就对上一条曲线，和调十个参数对上，分量一样吗？（2）能斯特本来在量低温热容，想检验自己的热定理，后来成了量子论的有力支持者。为什么这条曲线对他特别要紧？（3）模型在低温下其实对不准。对不准，为什么还说它抓住了要害？
  - p8 思考 ★（历史）：麦克斯韦、开尔文为气体的热容发愁多年：双原子分子要是把振动算上，$C_{V,\mathrm m}$该是$\frac72R$，量出来却是$\frac52R$。（1）当时有人说「分子就是刚性的」。这个说法和分子光谱里的许多谱线矛盾吗？（2）用这一节的话解释为什么「有这种运动」却「不占热容」。（3）那么温度高到多少，水蒸气、二氧化碳这样的气体热容会明显变大？这和发动机、火箭有什么关系？
- **误区**：「低温时原子停止了振动。」（停在最低一级，那一级仍有零点能）；「$\theta_{\mathrm E}$是一个相变温度。」
- **留给后面**：$T^3$、弹性波归 `debye-model`；一种频率一个振子「装」多少份光归 `blackbody-radiation`；$\langle n\rangle$的式子和玻色-爱因斯坦分布的关系不说。
- **篇幅风险**：中（55）。

### 3.11 `fluctuations` 涨落

- **问题**：封在厚玻璃管里的二氧化碳清澈透明，慢慢加热到$31\,^\circ\mathrm C$附近，忽然变得一片乳白，再热一点又清了。没有杂质，也没有气泡，白从哪里来？平时为什么从来看不见？
- **链**：有 `partition-function`、方差、协方差、二项分布、泊松分布。没有 `grand-canonical`、`einstein-solid`、`chemical-potential`、`maxwell-relations`、`random-walks`、光的散射，也没有 `phase-transitions`、`van-der-waals`：「临界点」「压缩系数在临界点趋于无穷大」都在链外，开头的问题和第 6 步要用它（加不加前置见第 9 节）。
- **主线**：
  1. 起名（`def-fluctuation`）：平衡态里，一个量在它的平均值附近不停的起伏叫作涨落（fluctuation）；大小用标准差量，$\Delta E=\sqrt{\langle(E-\langle E\rangle)^2\rangle}$，和平均值之比叫相对涨落。写明$\Delta E$在别处表示改变量，这一节表示标准差（或写$\sigma_E$；我替你定的：写$\sigma_E$，免得和$\Delta U$混）。边界情况：它不是测量误差，也不是没到平衡。
  2. 定理（`thm-energy-fluctuation`）：和温度为$T$的热库接触、体积和粒子数不变的系统，$\sigma_E^2=\langle E^2\rangle-\langle E\rangle^2=\kB T^2C_V$。证明写完：$\langle E\rangle=\frac1Z\sum E_ie^{-\beta E_i}$对$\beta$再求一次导。`moment-generating-functions` 第 7 题（3）对有限个状态得到过，回指。读法：吸热本领越大的系统，自己的能量晃得也越厉害；一个量静态时怎么晃，和你去推它一把时怎么响应，是同一件事。推论：$C_V\ge0$，对任何和热库接触的系统都对。
  3. 定理（`thm-relative-fluctuation`）：能量、热容和粒子数成正比的系统，$\frac{\sigma_E}{U}$和$\frac1{\sqrt N}$成正比。两条来路：由上一条；或由$N$个互不影响的部分方差相加（`covariance#thm-variance-of-sum`；它对$N$个相加的那一半只证了离散型，能级分立时可以直接引，连续的要说一句「照样成立，这里不证」）。所以$10^{23}$个粒子的系统相对涨落约$10^{-12}$。
  4. 说清一件悬着的事：能量固定的系统（`statistical-entropy`）和跟热库接触的系统（`partition-function`），算出来的热力学量为什么一样？因为后者的能量虽说能变，实际上几乎不变。小系统就不一样。
  5. 定理（`thm-density-fluctuation`）：$N_0$个互不影响的分子在体积$V$里，其中一小块体积$v$里的个数服从二项分布，平均$\bar N=N_0\frac vV$，$v\ll V$时标准差约$\sqrt{\bar N}$，相对涨落$\frac1{\sqrt{\bar N}}$。空气：每边半微米（光的波长那么大）的小格里约有$3\times10^6$个分子，相对起伏约万分之六。电磁学 `dipole-radiation:52` 讲过天空为什么偏蓝，它按一个个分子各自散射算；这里只补一句它没说的：空气要是处处均匀，各处散开的光会互相抵消，正是密度的起伏让抵消不干净（写明只说起伏的来源，散射的强弱这里不推）。
  6. 什么时候涨落大得看得见：系统小；或者很容易被推动，如临界点附近的流体压缩系数趋于无穷大，密度起伏大到能散射可见光，乳白一片，这就是开头看到的（临界乳光，critical opalescence，`van-der-waals` 第 8 题问过，兑现）；式子在 `grand-canonical` 第 5 题。
- **例题**：例 1　$1\,\mathrm g$、$300\,\mathrm K$的水，$C\approx4.18\,\mathrm{J/K}$，$\sigma_E\approx2.3\times10^{-9}\,\mathrm J$，和它升温$1\,\mathrm K$要的$4.18\,\mathrm J$比，相当于温度晃$5\times10^{-10}\,\mathrm K$。直径$3\,\mathrm{nm}$的金颗粒约 830 个原子（每个原子$3\kB$的热容），$\sigma_E$除以热容约$6\,\mathrm K$，是温度的$2\%$。例 2　空气里的一小格：$15\,^\circ\mathrm C$、1 标准大气压，每边$500\,\mathrm{nm}$，$\bar N\approx3.2\times10^6$，相对涨落$5.6\times10^{-4}$；每边$1\,\mathrm{mm}$时$\bar N\approx2.5\times10^{16}$，只有$6\times10^{-9}$。
- **图**：SVG：两条模拟的「小格里的分子数除以平均值」随时间变的折线，平均 100 个和平均 10000 个，同一把尺子；旁边画$\pm\frac1{\sqrt{\bar N}}$两条虚线。脚本模拟，写明。
- **术语**：进表 `fluctuation` 涨落；相对涨落同段。`mechanics` 里「张力涨落」「潮水的涨落」进排除表。
- **题目**：
  - p1 简单 ★：显微镜视野里一小格溶液平均有 400 个荧光分子，互不影响，格子比整杯溶液小得多。某一刻数到的个数，标准差约占平均值的百分之几：$5$。（写成小数$0.05$。）
  - p2 选择（AC）：对的——两个互不影响的系统合起来，能量的方差相加；甲、乙两个系统和同一个热库接触，甲的热容是乙的 2 倍，甲的$\sigma_E$就是乙的$\sqrt2$倍。错的——温度趋于零时，能量的涨落趋于一个正的常数；和外界隔绝的系统，总能量也按$\sqrt{\kB T^2C_V}$涨落；相对涨落小，说明粒子动得慢。
  - p3 中等 ★：一个蛋白质分子在水里，热容约合每摩尔$25\,\mathrm{kJ/K}$。$300\,\mathrm K$时它的能量涨落合每摩尔多少$\mathrm{kJ}$（三位有效数字）：$\sqrt{RT^2C_{\mathrm m}}\approx137$；解答说这和把它拆散所需的几百$\mathrm{kJ/mol}$是一个量级，所以蛋白质时常「松一松」。
  - p4 中等 ★：电容两端的电压也在涨落。电容器存的能量是$\frac12CV^2$（链电磁学 `capacitors`，链外，题干写出式子；这里的$V$是电压、$C$是电容，写明），$V$能取一切实数，能量是平方项。$300\,\mathrm K$时$1.0\,\mathrm{pF}$的电容，电压的方均根是多少$\mu\mathrm V$（三位）：$\sqrt{\frac{\kB T}C}\approx64.4$；解答说这就是数码相机、放大器读数里去不掉的热噪声，约翰孙 1928 年量到电阻上的热噪声、奈奎斯特同年解释。
  - p5 难：两个物体 A、B 只和对方交换能量，热容$C_{\mathrm A}$、$C_{\mathrm B}$在这一小段温度里不变。（1）由总多重性在峰附近展开到二次，证明$\sigma_{U_{\mathrm A}}^2=\kB T^2\frac{C_{\mathrm A}C_{\mathrm B}}{C_{\mathrm A}+C_{\mathrm B}}$；（2）$C_{\mathrm B}\to\infty$时回到定理；（3）两块一样大时，涨落是和热库接触时的几倍？
  - p6 难：气体装在带活塞的气缸里，外面的压强恒为$p$、温度恒为$T$，体积能涨落，体积为$V$的概率正比于$e^{-(F(T,V)+pV)/(\kB T)}$（题干给出，并说一句来历）。（1）在最可能的体积附近展开，证明$\langle(V-\bar V)^2\rangle=\kB T\bar V\kappa_T$，$\kappa_T=-\frac1V\pdvc VpT$；（2）理想气体的相对涨落是多少？和定理 3 的$\frac1{\sqrt{\bar N}}$为什么一样？
  - p7 思考 ★（历史）：薛定谔 1944 年在《生命是什么》里问：原子那么小，我们的身体为什么非这么大不可？他的回答是「$\sqrt n$律」。（1）用这一节的话说清他的意思；（2）细胞里有的蛋白质只有几十个，一条遗传信息只有一两份拷贝，它们怎样可靠？（薛定谔由此猜遗传物质是「非周期性晶体」，靠的是能量的台阶，不是人多。）（3）举一种生物利用涨落、而不是躲开它的例子。
  - p8 思考：（1）有人由$\sigma_E^2=\kB T^2C_V$定义「温度的涨落」$\sigma_T=T\sqrt{\frac{\kB}{C_V}}$。可热库的温度是给定的，晃的是什么？（2）量一个只有几百个原子的颗粒，说「它现在$305\,\mathrm K$」有没有意义？（3）用这么小的颗粒当温度计，去量一个大物体，读数靠得住吗？怎样补救？
- **误区**：「平衡就是一切都不动。」；「系统越大，涨落越小。」（相对的变小，绝对的$\sqrt N$地变大）
- **留给后面**：光的能量涨落（爱因斯坦 1909）归 `photon-gas` 第 7 题；临界点附近的理论不讲。
- **篇幅风险**：中（52）。

### 3.12 `ideal-gas-partition-function` 理想气体的配分函数

- **问题**：两瓶不同的气体，抽掉中间的隔板，熵增加了。两瓶同一种气体，抽掉隔板，熵不该变。可每个分子能去的地方都多了一倍，按多重性数，熵怎么会不增加？
- **链**：有 `partition-function`、`chemical-potential`、`matter-waves`（所以有`standing-waves`、玻尔模型）、`entropy-increase`、高斯积分。没有 `cylindrical-spherical`（三维积分写成三个一维的乘积就不用它）、势箱和薛定谔方程、全同粒子、`maxwell-speed-distribution`、`einstein-solid`、`third-law`（第 5 步的边界情况只能当旁白回指）。
- **主线**：
  1. 在盒子里数态。先看一条长$L$的线：质量$m$的原子，物质波（`matter-waves#def-de-broglie`）在两壁之间要成驻波（`standing-waves#thm-string-modes`），$\lambda_n=\frac{2L}n$，动量大小$p_n=\frac{nh}{2L}$（这里$p$是动量，只在这一步出现，改写成「动量大小$\frac{nh}{2L}$」不设字母），能量$\varepsilon_n=\frac{n^2h^2}{8mL^2}$，$n=1,2,\dots$。这几个式子 `matter-waves` 第 6 题（1）对盒子里的电子已经推过，这里回指、叙述一遍，不当成新推导。写明：这是把物质波当作两端固定的弦的图像，薛定谔方程给的结果一样，见[无限深方势阱](lesson:physics.quantum-mechanics.infinite-well)。
  2. 求和变积分：$Z_{\text{线}}=\sum_ne^{-\varepsilon_n/(\kB T)}\approx\int_0^\infty e^{-n^2h^2/(8mL^2\kB T)}\dd n=\frac{L}{\lambda_{\mathrm{th}}}$。定义（`def-thermal-wavelength`）：$\lambda_{\mathrm{th}}=\frac h{\sqrt{2\pi m\kB T}}$，叫作热波长（thermal wavelength）。为什么这样定义：大致是以热运动的速率飞的原子的德布罗意波长。什么时候能换成积分：相邻两项几乎相等，即$L\gg\lambda_{\mathrm{th}}$；误差约$\frac12$（级数被积分夹着，函数递减），和$\frac L{\lambda_{\mathrm{th}}}$比可以不计。拿数看：$300\,\mathrm K$的氦$\lambda_{\mathrm{th}}\approx0.050\,\mathrm{nm}$，$L$只有$1\,\mathrm{nm}$时精确和$19.35$、积分$19.85$。
  3. 三维：$Z_1=\frac V{\lambda_{\mathrm{th}}^3}$。读法：盒子切成边长一个热波长的小格，$Z_1$就是格子数。这回答了 `statistical-entropy` 留下的「格子多大」。
  4. $N$个原子。先问能不能写$Z_1^N$。**老实说清**：（a）量子力学规定，两个同种原子交换，得到的不是一个新的微观态，道理以后在[全同粒子](lesson:physics.quantum-mechanics.identical-particles)讲，这里当作已知的事实；（b）$Z_1^N$把「1 号在这格、2 号在那格」和反过来的当成两个，$N$个原子各在不同的格子里时恰好多数了$N!$倍；（c）两个原子落在同一格的情形，多数的不是$N!$倍。格子数$\frac V{\lambda_{\mathrm{th}}^3}$远大于$N$时，对某一个原子来说，有别人和它同格的机会很小，约$\frac NV\lambda_{\mathrm{th}}^3$（常温常压的氦约$3\times10^{-6}$）。**不能说「有两个原子同格的情形占得极少」**：$N$极大，$1\,\mathrm{mol}$氦里同格的约有$10^{18}$对，全都错开的情形反而几乎没有。小的是摊到每个原子的误差，不是$Z$本身的相对误差。定理（`thm-ideal-gas-partition`）：$\frac NV\lambda_{\mathrm{th}}^3\ll1$、$N$很大时，单原子理想气体每个原子的$\frac1N\ln Z$和$\frac1N\ln\Bigl[\frac1{N!}\Bigl(\frac V{\lambda_{\mathrm{th}}^3}\Bigr)^N\Bigr]$相差和$\frac NV\lambda_{\mathrm{th}}^3$同量级，可以不计；求$F$、$p$、$U$、$S$、$\mu$时就写$Z\approx\frac1{N!}\Bigl(\frac V{\lambda_{\mathrm{th}}^3}\Bigr)^N$。常温常压的氦$\frac{Z_1}N\approx3.2\times10^5$。不说玻色子、费米子怎样改（留给 `quantum-statistics`）。单原子、不计电子和核的内部状态，写进条件。
  5. 推论：$F=-N\kB T\Bigl[\ln\frac V{N\lambda_{\mathrm{th}}^3}+1\Bigr]$（用斯特林公式），$p=\frac{N\kB T}V$，$U=\frac32N\kB T$。定理（`thm-sackur-tetrode`，萨克尔-泰特罗德公式）：$S=N\kB\Bigl[\ln\frac V{N\lambda_{\mathrm{th}}^3}+\frac52\Bigr]$。和 `entropy` 里$nC_{V,\mathrm m}\ln T+nR\ln V+\text{常数}$对上：量子力学把那个常数定出来了，1912 年前后由两人各自得到。边界情况：$T\to0$时它趋于$-\infty$，因为那时条件早不成立了（`third-law` 第 7 题问过，兑现）。
  6. 吉布斯佯谬（`def-gibbs-paradox`）：不除$N!$，两瓶同种气体合起来熵多出$2N\kB\ln2$，等于说熵不是广延量，抽隔板、插隔板就能让熵来回变；除了以后，不同种仍增加$2N\kB\ln2$，同种不增加。兑现 `entropy-increase` 第 6 题（3）。
  7. 化学势：$\mu=\pdvc FN{T,V}=-\kB T\ln\frac{V}{N\lambda_{\mathrm{th}}^3}$。以一个静止的原子能量为零、熵按上面的绝对值算，条件$\frac NV\lambda_{\mathrm{th}}^3\ll1$成立时它是负的。兑现 `chemical-potential` 第 7 题（3），并和它例 1 的$\mu(T,p)$对上（$\kB T\ln p$那一项）。
- **例题**：例 1　$298.15\,\mathrm K$、$1.00\times10^5\,\mathrm{Pa}$的氪气（$M=83.80\,\mathrm{g/mol}$），每摩尔的熵按公式是$164.1\,\mathrm{J/(mol\cdot K)}$；由低温固体起把$\frac CT$一路积上来，再加熔化、汽化两段的熵变，量热得到的约$163.9$，误差零点几（暂找不到来源）。一个从一点点热量积起来，一个从$h$、$m$、$\kB$算出来。（不能拿氦的$126.15$说「手册由量热测得」：热化学手册上稀有气体的熵本来就是用这个公式算的，拿它核对是拿自己核对自己；氦在常压下又不结冰，量热也难。）例 2　$300\,\mathrm K$、1 标准大气压的氮气，只算平动，每个分子的化学势约$-0.40\,\mathrm{eV}$，约$-16\kB T$；说明转动会再添一项，化学势更低，只影响数、不影响正负。
- **图**：SVG 两幅。左：长$L$的盒子里前四个驻波；右：两个原子、三个格子，「1 号在甲 2 号在乙」和「2 号在甲 1 号在乙」并成一种，写明同一格的两种只算一次、不该除以 2。
- **术语**：进表 `thermal-wavelength` 热波长、`gibbs-paradox` 吉布斯佯谬、`sackur-tetrode-equation` 萨克尔-泰特罗德公式。
- **题目**：
  - p1 简单 ★：1995 年得到的铷原子凝聚体温度约$100\,\mathrm{nK}$（题设取$1.0\times10^{-7}\,\mathrm K$）。铷 87 的质量取$1.443\times10^{-25}\,\mathrm{kg}$，热波长是多少$\mathrm{nm}$（三位有效数字）：$592$；解答说原子之间的距离比它还小，每个原子的「格子」互相重叠了，见[玻色-爱因斯坦凝聚](lesson:physics.thermal-physics.bose-einstein-condensation)。（写稿时用题面的质量重算。）
  - p2 选择（BDE）：对的——温度变为 4 倍，热波长减半；同温同压下，原子重的单原子气体每摩尔的熵大；体积、温度不变，抽走一半气体，剩下的气体化学势降低。错的——除以$N!$以后压强变为原来的$\frac1{N!}$；室温下空气的热波长比分子的间距大。
  - p3 中等 ★：手册上$25\,^\circ\mathrm C$、同一压强下氩气的摩尔熵比氦气的大多少（$\mathrm{J/(mol\cdot K)}$，摩尔质量取$39.95$、$4.003$，三位）：$\frac32R\ln\frac{39.95}{4.003}\approx28.7$；解答对照手册上$154.8-126.2$，写明手册的这两个值也是用本节的公式算的，只核对算得对不对，不算实验检验。
  - p4 中等 ★：液氦的密度约$145\,\mathrm{kg/m^3}$。把它当作理想气体估算，温度降到多少开时$\frac NV\lambda_{\mathrm{th}}^3=1$（两位有效数字，题面给氦原子质量$6.65\times10^{-27}\,\mathrm{kg}$）：$5.9$（三位在$5.94$和$5.95$的交界上，随质量取几位而变，所以只要两位）；解答说实际在$2.17\,\mathrm K$变成超流体，量级对，说明这时经典的数法已经不能用。
  - p5 难：（1）用$Z=\frac{Z_1^N}{N!}$和$Z=Z_1^N$各算一遍两瓶气体合起来的熵变，同种、不同种两种情形共四个结果；（2）证明除了$N!$以后$F(T,\lambda V,\lambda N)\approx\lambda F(T,V,N)$，不除就不成立；（3）两瓶气体是同一元素的两种同位素呢？
  - p6 难 ★（萨哈 1920 年）：氢原子电离成质子和电子，电离能$I=13.6\,\mathrm{eV}$。三种粒子都当理想气体，平衡时$\mu_{\text{原子}}=\mu_{\text{质子}}+\mu_{\text{电子}}$（题干说明来历；自旋的简并度相乘后正好抵消，题干给出）。（1）推出$\frac{n_{\mathrm e}n_{\mathrm p}}{n_{\mathrm H}}\approx\frac1{\lambda_{\mathrm{th,e}}^3}e^{-I/\kB T}$（题里$n$带下标是数密度，写明）；（2）没电离的原子和质子合起来每立方米$10^{20}$个、$10^4\,\mathrm K$时电离了几成？（约$81\%$；只写「总数密度」会有第二种读法，把电子也算进去是$88\%$）（3）$\kB T$只有$I$的十六分之一，为什么已经电离了大半？（接 `boltzmann-distribution` 第 7 题。）
  - p7 思考 ★（历史）：吉布斯 1870 年代注意到：两种气体再像，只要不同，混合熵就是$2N\kB\ln2$，完全相同时却一下子变成 0，没有中间值。（1）「不同」的程度没有进入式子，为什么？（2）要是当时分不出两种同位素，他算的熵变就是 0，他错了吗？用它做实验会不会出矛盾？（3）由此说说，熵是物体自己的性质，还是和「我们能控制、能分辨什么」有关？
  - p8 思考：（1）讲解说除以$N!$只在稀薄时对。拿 2 个粒子、3 个格子数一遍（`classical-probability` 第 8 题数过三种放法），$\frac{3^2}{2!}$等于多少？为什么不是整数？（2）格子换成 100 个、10000 个呢？（3）晶体里的原子也是全同的，`microstates` 数爱因斯坦固体时却不除$N!$，为什么？（引 `microstates#def-einstein-solid`；`einstein-solid` 是同一波的节，不在链上。）
- **误区**：「除以$N!$是为了凑出对的答案。」（历史上先由广延性要求它，量子力学后来说明了理由）；「热波长就是每个原子的德布罗意波长。」
- **留给后面**：波数空间里数态、$g(\varepsilon)$归 `density-of-states`；玻色子、费米子怎样数，$N!$失效以后怎么办，归 `quantum-statistics`。
- **篇幅风险**：很高（60）。第 6 步和第 5 题、第 7 步和例 2 分好，不说两遍；超了照第 2.7 节报。

### 3.13 `paramagnetism` 两能级系统与顺磁性

- **问题**：做磁共振成像时，人躺在$1.5\,\mathrm T$的磁场里，身体里氢核的磁矩本该都顺着磁场，实际上每一百万个里只多出约 5 个。为什么磁场这样强，还是几乎排不齐？
- **链**：有 `partition-function`、`third-law`、`hyperbolic-functions`、电磁学 `magnetization`（所以有`magnetic-force-on-currents`）。没有量子力学（自旋只在 `magnetization:22` 提过名字）、`negative-temperature`、`free-energy-criteria`。
- **主线**：
  1. 模型：$N$个互不影响的磁矩，每个沿磁场方向的分量只能是$+\mu_{\mathrm B}$或$-\mu_{\mathrm B}$，$\mu_{\mathrm B}$是玻尔磁子，由$U=-\vb m\cdot\vb B$（`magnetic-force-on-currents#thm-magnetic-energy`），能量是$\mp\mu_{\mathrm B}B$。只有两个值是量子力学的结论（自旋$\frac12$，链 [自旋与泡利矩阵](lesson:physics.quantum-mechanics.spin)），经典的任意方向放第 6 题。写明$\mu_{\mathrm B}$是一个磁矩的大小，不是化学势。
  2. 定理（`thm-two-level-partition`）：$Z_1=2\cosh x$，$x=\frac{\mu_{\mathrm B}B}{\kB T}$；平均磁矩$\mu_{\mathrm B}\tanh x$；磁化强度（`magnetization#def-magnetization`）$M=\frac NV\mu_{\mathrm B}\tanh\frac{\mu_{\mathrm B}B}{\kB T}$。推导写完。式子里全部的物理是一个比：磁能比热能。
  3. 定理（`thm-curie-law`，居里定律）：$\mu_{\mathrm B}B\ll\kB T$时$M\approx\frac NV\cdot\frac{\mu_{\mathrm B}^2B}{\kB T}$，和$B$成正比、和$T$成反比。兑现 `magnetization:57`「磁化和绝对温度成反比」。拿数看：$1\,\mathrm T$、$300\,\mathrm K$时$x\approx0.0022$，每一千个磁矩里净多出两个朝上。边界情况：相互作用强的（铁）在高温下是另一个样子，见[伊辛模型与平均场近似](lesson:physics.thermal-physics.ising-model)。
  4. 低温、强场：$x\gg1$，$\tanh x\to1$，全排齐，叫饱和（saturation）；$1\,\mathrm T$时$1\,\mathrm K$已到$59\%$。所以居里定律不能一直用到$T\to0$（`third-law` 的要求）。
  5. 能量和热容：$U=-N\mu_{\mathrm B}B\tanh x$，$C_B=N\kB\frac{x^2}{\cosh^2x}$。两头都趋于零、中间有一个峰，叫肖特基峰（Schottky anomaly，只加锚点）：太冷时提不上去，太热时两级已经一样多、提不动了。和振子不同：振子能级无穷多，高温热容趋于$\kB$。峰的位置在第 5 题。
  6. 熵只是$x$的函数：$S=N\kB[\ln(2\cosh x)-x\tanh x]$。所以可逆绝热地减弱磁场时$\frac BT$不变，$T$跟着$B$成比例地降：绝热去磁（adiabatic demagnetization），`third-law` 里画过台阶，这里算出每一级降多少。边界情况：$B\to0$似乎能到$T=0$，其实磁矩之间总有微弱的相互作用，相当于去不掉的剩余磁场（第 4 题）。
- **例题**：例 1　开头：质子的磁矩小，两个能量之差约是同样磁场里电子的$\frac1{660}$，用和第 2 步同形的式子（换成质子的磁矩），$1.5\,\mathrm T$、$37\,^\circ\mathrm C$时多出的比例约$4.9\times10^{-6}$；$7\,\mathrm T$时约$2.3\times10^{-5}$。信号靠的是人体里约$10^{27}$个氢核，不靠排得齐。例 2　一种顺磁盐，$5\,\mathrm T$、$4.2\,\mathrm K$：$x\approx0.80$，排齐到$66\%$，不能用居里定律；由零场等温加到$5\,\mathrm T$，每摩尔磁矩放热$T\bigl[R\ln2-S(x)\bigr]\approx8.4\,\mathrm J$。白话：放给热库的正是熵减少的那一份。
- **图**：`function-plot`：$\tanh x$和它的切线$y=x$，再画$\frac{x^2}{\cosh^2x}$；说明$x$小时两线贴合（居里定律），$x$大时一条压平。图上不标峰的位置（第 5 题）。
- **术语**：进表 `curies-law` 居里定律。顺磁性、磁化强度在链上，只括注。肖特基峰、饱和只加锚点。
- **题目**：
  - p1 简单 ★：某种顺磁晶体每立方米有$2.0\times10^{27}$个磁矩，每个大小是$\mu_{\mathrm B}=9.27\times10^{-24}\,\mathrm{J/T}$。$1.0\,\mathrm T$、$4.2\,\mathrm K$时的磁化强度（$10^3\,\mathrm{A/m}$，三位）：$2.94$；解答说和铁饱和时的$1.7\times10^6$比。
  - p2 选择（AC）：对的——磁场和热力学温度都加倍，磁化强度不变；温度趋于无穷大时，热容趋于零。错的——磁场加倍，磁化强度总是加倍；温度趋于零时热容趋于$N\kB$；没有磁场时，这个模型里每个磁矩的熵是零。
  - p3 中等 ★：要在$5.0\,\mathrm T$的磁场里让磁矩排齐到$90\%$，得冷到多少开（取$\frac{\mu_{\mathrm B}}{\kB}=0.6717\,\mathrm{K/T}$，三位）：$2.28$。
  - p4 中等 ★：核绝热去磁的前级：$1.5\,\mathrm K$、$6.0\,\mathrm T$的顺磁盐，隔热后可逆地把磁场撤到零。磁矩之间的相互作用相当于一个去不掉的$0.030\,\mathrm T$，即有效磁场由$6.0$降到$0.030\,\mathrm T$。末温多少$\mathrm{mK}$（两位有效数字）：$7.5$。
  - p5 难：（1）证明热容$N\kB\frac{x^2}{\cosh^2x}$的最大值在$x\tanh x=1$处，$x\approx1.20$，最大值约$0.439N\kB$；（2）实验在$0.05\,\mathrm K$处量到一个这样的峰，能级差多大？（3）为什么低温物理学家看见热容有峰，就猜到有一对靠得很近的能级？
  - p6 难（朗之万 1905 年的经典模型）：磁矩大小为$m$，能取空间任何方向，势能$-mB\cos\theta$，方向机会均等（$\cos\theta$在$[-1,1]$上均匀）。（1）求$Z_1$和平均磁矩$m\bigl(\coth x-\frac1x\bigr)$，$x=\frac{mB}{\kB T}$；（2）证明$x$小时是$\frac{m^2B}{3\kB T}$，和两能级的比，系数差 3，说出为什么；（3）经典模型的熵在$T\to0$时怎样？哪个模型合乎热力学第三定律？（用等比例的写法求，$\coth$当场定义。）
  - p7 思考 ★（现实）：（1）磁共振的磁场由$1.5\,\mathrm T$提到$3\,\mathrm T$、$7\,\mathrm T$，信号为什么变强？（2）把病人冷下去也能增强，为什么不行？（3）有一种「超极化」技术，把含碳 13 的药先在$1\,\mathrm K$左右、强磁场里极化好，再快速化开注射，信号能强上万倍。它靠的是哪一步没有达到平衡？为什么只能用一两分钟？
  - p8 思考：两能级系统和爱因斯坦固体的振子都由一份$\varepsilon$的能量决定。（1）低温时两者的热容为什么一样？（2）高温时一个趋于 0、一个趋于$\kB$，差别从哪来？（3）同一个原子里的两个能级什么时候可以只看两个、不管更高的？
- **误区**：「磁场越强，磁化强度就按比例越大。」；「温度越低热容越小，所以低温下加一点热就升温很多，对任何系统都对。」（肖特基峰一带相反）
- **留给后面**：相互作用、自发磁化归 `ising-model`；负温度归 `negative-temperature`（同在链外，只一句）；传导电子的顺磁性不提。
- **篇幅风险**：中（56）。

### 3.14 `density-of-states` 态密度

- **问题**：音乐厅里敲一下 440 Hz 的音叉，厅里的空气会跟着共振。一间$200\,\mathrm{m^3}$的屋子，440 Hz 上下 1 赫兹里有多少种共振的方式？这样的问题，数电子、数光、数固体的振动时都会碰到，能不能一次数清？
- **链**：有 `ideal-gas-partition-function`、量子力学 `three-dimensional-box`（所以有薛定谔方程、`infinite-well`、数学分析的傅里叶级数）、`waves-in-3d`（波矢）、`cylindrical-spherical`、`standing-waves`。没有 `em-waves`、`sound-waves`、`dispersion-relations`、`membrane-modes`、`maxwell-speed-distribution`；声音的驻波当场写出条件、链过去，电磁波的偏振写成「下一节要用的因子」。
- **和量子力学的接口**：要 `three-dimensional-box` 提供的只有三样：波函数是三个正弦的乘积；$k_x=\frac{n_x\pi}L$等三式，$n_x,n_y,n_z$是正整数；$\varepsilon=\frac{\hbar^2k^2}{2m}$。锚点名等那一节写完再填。简并度那一节也数，记号可能不同，这里只用「态的个数」。
- **主线**：
  1. 每个态是一个点。边长$L$的盒子里，允许的$\vb k=\frac\pi L(n_x,n_y,n_z)$，三个数都是正整数，在波数空间里排成边长$\frac\pi L$的方格，只占第一卦限。
  2. 定理（`thm-counting-k`）：$k\le K$的态的个数约是$\frac18\cdot\frac43\pi K^3\big/\bigl(\frac\pi L\bigr)^3=\frac{VK^3}{6\pi^2}$，$KL\gg1$时相对误差约和$\frac1{KL}$同量级。证明思路：一个点配一个小方格，球面切到的方格数和球面积成正比。拿数验：$n_x^2+n_y^2+n_z^2\le r^2$的正整数点，$r=10$时$410$个，公式给$524$；$r=30$时$13100$比$14137$；$r=100$时$511776$比$523599$，差$2\%$。为什么要正整数：负号给的是同一个波函数。边界情况：长方体、别的形状结果一样，只看体积（第 7 题）；$K$小到只有几个态时不能用。
  3. 定义（`def-density-of-states`）：波数在$k$到$k+\dd k$之间的态有$g(k)\,\dd k$个，$g(k)=\frac{Vk^2}{2\pi^2}$叫作按波数的态密度（density of states）；换成别的变量时个数不变：$g(\varepsilon)\,\dd\varepsilon=g(k)\,\dd k$。为什么这样定义：对态求和从此变成一元积分，$\sum_{\text{态}}\to\int g(\varepsilon)(\cdots)\dd\varepsilon$。读法：「每单位能量里挤着多少个态」。边界情况：它是把一根根分立的能级抹平以后的说法，$\dd\varepsilon$里要有很多个态。换变量时$g$的函数样子变了，记号仍写$g$，靠括号里的字母分。
  4. 两种色散：（a）自由粒子$\varepsilon=\frac{\hbar^2k^2}{2m}$：$g(\varepsilon)=\frac V{4\pi^2}\Bigl(\frac{2m}{\hbar^2}\Bigr)^{3/2}\sqrt\varepsilon$。（b）波速为$v$、不色散的波$\omega=vk$：$g(\omega)=\frac{V\omega^2}{2\pi^2v^3}$，按频率$g(\nu)=\frac{4\pi V\nu^2}{v^3}$。定理锚点 `thm-dos-particle`、`thm-dos-wave`，后两节只引后一条。
  5. **因子 2 和 3 从哪来**（`thm-dos-multiplicity`）：上面数的是「空间部分的样子」有几种。每一种样子还能配几个互相独立的内部方式，就乘几。电磁波对每个$\vb k$有两个互相垂直的偏振，乘 2；弹性固体里的声波对每个$\vb k$有三个（一个纵的、两个横的），乘 3，三个的波速还可以不同，要分别数再相加；电子有自旋的两个取向，乘 2；没有内部方式的（如氦原子）乘 1。为什么是乘：样子和内部方式独立地选。空气里的声音只有纵的，乘 1。边界情况：两端夹死还是自由，某一个偏振的$n$是从 0 还是从 1 数起，会差出「面」和「棱」上的态，占的比例和第 2 步的误差同量级，$V$大时不管。
  6. 对两件旧事：（a）$\int_0^\infty g(\varepsilon)e^{-\beta\varepsilon}\dd\varepsilon=\frac V{\lambda_{\mathrm{th}}^3}$，正是 `ideal-gas-partition-function` 用一维驻波得到的$Z_1$；（b）动量$\hbar k$，态数是$\frac{V\cdot(\text{动量空间的体积})}{h^3}$：位置和动量合起来每$h^3$一个态，这就是 `statistical-entropy` 说的「格子多大」。
- **例题**：例 1　一升$300\,\mathrm K$、1 标准大气压的氮气：动能不超过$\frac32\kB T$的平动态约$2.0\times10^{29}$个，分子只有约$2.4\times10^{22}$个，平均八百万个态才有一个分子。所以对任一个分子来说，别人占着同一个态的机会极小（不说「没有两个分子在同一个态」，分子太多，总有），`ideal-gas-partition-function` 除以$N!$才靠得住。例 2　开头的屋子：$v=343\,\mathrm{m/s}$，$g(440\,\mathrm{Hz})=\frac{4\pi\times200\times440^2}{343^3}\approx12$个每赫兹。低于$100\,\mathrm{Hz}$却一共只有三四十个：低音稀稀落落，有的音特别响、有的听不见，高音挤成一片。写明墙面当作硬的。**低频一头不能用第 2 步的式子**：代进去只有约 21 个，可硬墙的驻波是余弦，某个方向的$n$能取 0，「面」「棱」上的样子也算；直接数，$8\times6.25\times4\,\mathrm{m}$的屋子是 38 个，$10\times5\times4$的是 37 个。这时$KL$只有 11 左右，正是第 2 步、第 5 步说的「$K$小时误差大」。440 Hz 附近直接数约 13.5 个每赫兹，式子少一成。写成一个例子：高频放心用，低频要一个一个数。
- **图**：SVG：波数平面（二维示意）第一象限里的点阵，画半径$K$的四分之一圆，圆里的点涂色，旁边放大一个边长$\frac\pi L$的小方格；另一小幅画$k$到$k+\dd k$的四分之一圆环。
- **术语**：进表 `density-of-states` 态密度。
- **题目**：
  - p1 简单 ★：上面那类屋子，频率低于$1000\,\mathrm{Hz}$的所有共振方式里，落在$900$到$1000\,\mathrm{Hz}$之间的占几成（题面写明按「个数和体积成正比」的式子估，写成小数，三位）：$1-0.9^3=0.271$（直接数是$0.267$）。
  - p2 选择（BD）：对的——盒子体积加倍，每个能量附近的态密度加倍；同一个盒子里，把$0$到$\varepsilon$的态数看成$\varepsilon$的函数，自由粒子的和$\varepsilon^{3/2}$成正比。错的——$g(\varepsilon)$是粒子处在能量$\varepsilon$的概率；$\vb k$和$-\vb k$在硬壁盒子里是两个不同的态；态密度随温度升高而增大。
  - p3 中等 ★：施罗德 20 世纪 50 年代提出，房间里每个共振都有一点宽度$\Delta\nu$；当一个宽度里平均挤进 3 个共振时，声音就听不出一个个峰了。$V=50\,\mathrm{m^3}$、$\Delta\nu=4.4\,\mathrm{Hz}$、$v=343\,\mathrm{m/s}$，这个频率是多少$\mathrm{Hz}$（三位）：$209$；解答说更低的频率就是小房间「低频难调」的一段。
  - p4 中等 ★：半导体砷化镓的薄层里，电子只能在平面里跑，有效质量是电子质量的$0.067$倍，自旋给因子 2。每平方厘米、每电子伏特有多少个态（以$10^{13}$为单位，三位）：$\frac{m}{\pi\hbar^2}\approx2.80$；解答说二维时态密度和能量无关。题干给$\hbar$、$m_{\mathrm e}$。
  - p5 难：第 2 步的误差。（1）说明只数正整数点时，漏算了坐标面上的点；由三个四分之一圆盘估出修正，得个数约$\frac{\pi r^3}6-\frac{3\pi r^2}8$；（2）用$r=100$检验（$511776$）；（3）换成体积$V$、表面积$A$的盒子，写成$\frac{VK^3}{6\pi^2}-\frac{AK^2}{16\pi}$；边长$1\,\mathrm{cm}$的盒子、可见光的波数，修正占多少？
  - p6 难：（1）证明$d$维（$d=1,2,3$）自由粒子的$g(\varepsilon)\propto\varepsilon^{d/2-1}$；（2）$\varepsilon=\hbar vk$时呢？（3）一维时$g(\varepsilon)$在$\varepsilon\to0$趋于无穷大，个数会不会无穷？求出从 0 到$\varepsilon$的个数。
  - p7 思考 ★（历史）：1910 年，洛伦兹在哥廷根演讲，提出一个问题：不管容器是什么形状，高频的共振个数是不是都只看体积？希尔伯特说他有生之年看不到证明，学生外尔一年多就证出来了。（1）物理学家为什么相信只看体积？（想想用小立方块把容器填满。）（2）它要是不对，黑体辐射会怎样？（3）反过来，听见全部共振频率，能知道容器的体积吗？形状呢？（卡茨 1966 年问「能听出鼓的形状吗」，1992 年有人找出两面形状不同、频率全同的鼓。）
  - p8 思考：（1）课本里也常用另一种数法：假设波在盒子两头接上（周期性边界），$\vb k=\frac{2\pi}L(n_x,n_y,n_z)$，整数可正可负。证明数出的$g(k)$一样。（2）两种数法的「态」一一对应吗？为什么结果还相同？（3）哪些问题里盒子的壁真的要紧？
- **误区**：「态密度大的能量上，粒子就多。」（还要乘占着的概率）；「换变量只要把$k$换成$\omega$代进去。」（漏掉$\dd k$）
- **留给后面**：玻尔兹曼分布下的平均、辐射、热容归后两节；电子在态上怎样排、费米能归 `fermi-gas`；例子不碰金属里的电子。
- **篇幅风险**：中（52）。第 5 步要写足，后两节都靠它。

### 3.15 `ising-model` 伊辛模型与平均场近似

- **问题**：铁钉烧到约$1043\,\mathrm K$，磁铁就吸不起来了，冷下来又行。水沸腾、冰熔化都要吸一大份潜热，铁失去磁性却不要。磁性是一点一点没的，还是一下子没的？为什么偏在这个温度？
- **链**：有 `paramagnetism`、`phase-transitions`、`free-energy-criteria`、电磁学 `magnetization`（铁磁性、居里温度、外斯 1907）。没有 `van-der-waals`、`maxwell-construction`、`fluctuations`、`grand-canonical`、`matrix-powers`；对照范德瓦耳斯只当旁白。
- **主线**：
  1. `paramagnetism` 里磁矩互不理会，磁场一撤就散。铁不一样，邻居会互相拉齐。定义（`def-ising-model`）：格点上各有一个自旋（spin）$s_i=\pm1$，相邻的两个同向能量是$-J$、反向是$+J$（$J>0$），$E=-J\sum_{\text{相邻}}s_is_j$，叫作伊辛模型（Ising model）；有外磁场时再加$-b\sum_is_i$（$b$是磁能，不设$h$，免得和普朗克常量混）。为什么这样定义：只留「邻居想一致」和「热把它们打乱」两件事。读法、边界情况：$J=0$回到两能级系统；$J$的来历是量子力学的交换作用，不是磁力（`magnetization:64`说过）。
  2. 平均场近似（`def-mean-field`）：每个自旋有$z$个邻居，把邻居换成它们的平均值$m=\langle s\rangle$，一个自旋就像处在磁能为$zJm$的场里，两能级系统的结果直接用：定理（`thm-mean-field-equation`，自洽方程）$m=\tanh\frac{zJm}{\kB T}$。近似在哪：丢掉了「我朝上时，邻居更可能朝上」这种关联。这一节的$m$是平均自旋，不是磁矩、不是质量。
  3. 图解：直线$y=m$和曲线$\tanh$的交点。定理（`thm-critical-temperature`）：$\kB T_{\mathrm c}=zJ$。$T\ge T_{\mathrm c}$只有$m=0$；$T<T_{\mathrm c}$还有一对$\pm m_0$。证明：比原点的斜率，用$\tanh$的凹性（$m>0$时）。
  4. 三个解选哪个？没有外场时，温度给定、不做别的功，看自由能（`free-energy-criteria#thm-helmholtz-criterion`）：每个自旋$\frac FN=-\frac12zJm^2-\kB T\,h\bigl(\frac{1+m}2\bigr)$，$h$是 `stirling-approximation` 的那个函数，$\frac12$是因为每一对只算一次。$T>T_{\mathrm c}$一个谷在$0$；$T<T_{\mathrm c}$，$m=0$成了坡顶，两边各一个谷。求导等于零又得到自洽方程。所以低温下就算没有外磁场，也会朝一边排齐：自发磁化（spontaneous magnetization，`def-spontaneous-magnetization`）。朝哪边由偶然决定。边界情况：两个谷一样深，有限大的系统会在两边来回跳，个数大时等不到。
  5. 定理（`thm-order-parameter`）：$T$略低于$T_{\mathrm c}$时$m_0\approx\sqrt{3\Bigl(1-\frac T{T_{\mathrm c}}\Bigr)}$。证明思路：$\tanh u\approx u-\frac{u^3}3$。白话：磁性连续地降到零，越靠近降得越陡，斜率无穷大。
  6. 和有潜热的相变对照：越过$T_{\mathrm c}$时$m$、内能、熵都不跳，没有潜热，跳的是热容。这样的叫连续相变（continuous phase transition），冰熔化那样的叫一级相变（first-order phase transition），在同一段起名（`def-continuous-transition`）。兑现 `phase-transitions:71`。旁白：范德瓦耳斯方程也把邻居换成平均（`van-der-waals` 第 8 题），临界点附近的样子也像，那里的公切线、亚稳态对应有外场时一深一浅的两个谷。
  7. 近似有多好（只叙述，写明是定理、这里不证）：一维（$z=2$）平均场说$\kB T_{\mathrm c}=2J$，严格的结果是任何$T>0$都没有自发磁化；二维正方格子平均场给$4J$，昂萨格 1944 年严格解出$\frac{2J}{\ln(1+\sqrt2)}\approx2.269J$，靠近$T_{\mathrm c}$时$m$按$(T_{\mathrm c}-T)^{1/8}$而不是$\frac12$次方；三维简单立方平均场给$6J$，数值计算约$4.51J$。邻居越多、维数越高，平均场越准。表格列出。
- **例题**：例 1　铁：$T_{\mathrm c}=1043\,\mathrm K$，每个原子 8 个最近邻，按平均场$J=\frac{\kB T_{\mathrm c}}8\approx11\,\mathrm{meV}$，合$130\,\mathrm K$。两个玻尔磁子相距$0.25\,\mathrm{nm}$时的磁相互作用只合约$0.08\,\mathrm K$，差三个数量级：把磁矩拉齐的不可能是磁力。例 2　$T=0.9T_{\mathrm c}$时，由$m=\tanh\frac m{0.9}$逐次代入求$m\approx0.525$，平方根的近似给$0.548$；$T=0.5T_{\mathrm c}$时约$0.958$：冷到一半，已经几乎全排齐。
- **图**：`function-plot` 两个：一是$y=x$和$y=\tanh\frac xs$，滑块$s=\frac T{T_{\mathrm c}}$从$0.5$到$1.5$；二是每个自旋的自由能（以$zJ$为单位）$-\frac12x^2-s\,h\bigl(\frac{1+x}2\bigr)$，同一个滑块的范围，看一个谷变成两个谷。滑块别停在第 3 题的值上。
- **术语**：进表 `ising-model` 伊辛模型、`mean-field-approximation` 平均场近似、`spontaneous-magnetization` 自发磁化、`first-order-phase-transition` 一级相变、`continuous-phase-transition` 连续相变。临界温度标已有的 `critical-temperature`：它的简介第一句「临界点的温度$T_{\mathrm c}$；对气液临界点……」照字面管得到（我替你定的，简介不改）。自旋按规矩 C 标量子力学的 id（那时有没有进表，写稿时查）。
- **题目**：
  - p1 简单：正方格子（每个 4 个邻居）里自旋全朝上，把里面一个翻下来，能量增加$J$的几倍？取$\frac J{\kB T}=0.5$，两种情形的概率之比是多少？填后一个数（三位有效数字）：$e^{-4}\approx0.0183$。
  - p2 选择（ADE）：对的——平均场里$T_{\mathrm c}$和邻居个数成正比；高于$T_{\mathrm c}$、没有外场时，平均自旋是零；平均场的$T_{\mathrm c}$比二维正方格子的严格值高。错的——低于$T_{\mathrm c}$时，$m=0$不满足自洽方程；铁越过居里温度时要吸收一份潜热。
  - p3 中等 ★：镍的居里温度约$627\,\mathrm K$。按平均场，多高的温度时自发磁化是完全排齐时的$80\%$（三位）：$T=\frac{0.8}{\operatorname{artanh}0.8}T_{\mathrm c}\approx457\,\mathrm K$。
  - p4 中等 ★：高于$T_{\mathrm c}$时加一个很弱的磁场，$m=\tanh\frac{zJm+b}{\kB T}$。同一温度下，它的磁化是磁矩互不影响时的几倍？求$T=1.2T_{\mathrm c}$时的值：$\frac T{T-T_{\mathrm c}}=6$；解答起名居里-外斯定律（Curie–Weiss law），和 `paramagnetism` 的居里定律比。
  - p5 难：（1）在$T_{\mathrm c}$上加弱磁场，证明$m\propto b^{1/3}$；（2）求$T$略低于$T_{\mathrm c}$时的内能，证明热容在$T_{\mathrm c}$处跳$\frac32N\kB$；（3）说明内能和熵在$T_{\mathrm c}$处连续，所以没有潜热。
  - p6 难：一维为什么排不齐。$N$个自旋一条线，全朝上，再插进一道「墙」，左边朝上、右边朝下。（1）一道墙能量增加多少？有几个位置可放？（2）算自由能的改变，证明任何$T>0$，$N$够大时插墙合算；（3）两维时墙是一条长$\ell$的折线，能量$2J\ell$，形状大约有$3^\ell$种以内。用同样的办法说明低温时长墙不合算；（派尔斯 1936 年的想法）（4）由此说说维数为什么要紧。
  - p7 思考 ★（历史）：伊辛 1925 年在博士论文里解出一维的情形没有相变，便推断三维也没有，此后离开了研究。（1）他由一维推三维，用的什么理由？错在哪里？（2）平均场说一维也有相变，也错。两种错的方向正好相反，各忽略了什么？（3）1944 年昂萨格的严格解为什么轰动：平均场明明早就「解释」了铁磁性。
  - p8 思考 ★（现实）：有人用伊辛模型说从众：每个人的意见$\pm1$，和朋友一致心里舒服，$T$代表各人自己的主意有多随机。（1）按平均场，社会会突然「一边倒」吗？由什么决定？（2）外面稍有一点宣传，在$T$接近$T_{\mathrm c}$和远高于$T_{\mathrm c}$时效果差多少？（3）这个比方在哪几处最靠不住？（朋友关系不是格子；人会变；「平衡」「能量」是什么。）
- **误区**：「低于居里温度，铁块一定显出磁性。」（磁畴方向各异，`magnetization` 说过）；「平均场近似就是把每个自旋都当成$m$。」；「没有潜热就不算相变。」
- **留给后面**：重整化、临界指数的一般理论不提；转移矩阵不提名字。
- **篇幅风险**：很高（60）。第 7 步用表格；第 6 步的旁白只留两句。

### 3.16 `blackbody-radiation` 黑体辐射与普朗克定律

- **问题**：铁匠看火色：铁先暗红，再橙黄，再白得刺眼。陶瓷、煤块、铁，材料不同，同一温度下炉膛里的颜色却一样。这一片光由什么决定？为什么 1900 年以前的物理怎么算都算不对？
- **链**：有 `density-of-states`、`einstein-solid`、`photons`、`em-waves`、`partition-function`。没有 `em-wave-energy`（能量密度的式子、第 8 题，只能链过去）、`maxwell-speed-distribution`、`dispersion-relations`、`photon-gas`。
- **主线**：
  1. 热辐射（`internal-energy` 只括注过，这里起名，`def-thermal-radiation`）：物体因为有温度而发出的电磁波。空腔：内壁各处同温，腔里充满来回反射的光，到了平衡。定义（`def-spectral-energy-density`）：单位体积里、频率在$\nu$到$\nu+\dd\nu$之间的辐射能量是$u(\nu,T)\,\dd\nu$，$u(\nu,T)$叫作谱能量密度（spectral energy density）。它和腔壁的材料、形状无关：否则把两个同温的空腔用只透过一种频率的窗口连起来，能量就会自己从一边流到另一边，温度拉开，违反热力学第二定律（基尔霍夫 1859 年的论证）。黑体（`def-blackbody`，blackbody）：射到它上面的光全部吸收、一点不反射的物体；空腔上开一个小孔，射进去的光出不来，小孔就是黑体，漏出来的正是腔里的光。边界情况：黑体不一定看着黑，太阳近似是黑体。
  2. 腔里的光是一堆振子。每一种驻波样式（模式）的电场随时间作简谐振动，相当于一个频率为$\nu$的振子。个数由 `density-of-states#thm-dos-wave`、`#thm-dos-multiplicity`：$v$换成$c$，乘两个偏振（`em-waves#def-wave-polarization`），$\frac{8\pi V\nu^2}{c^3}\,\dd\nu$。只引，不重数；一句话说金属壁的边界条件和势箱不同，$V$大时个数一样。
  3. 照经典物理：每个振子两个平方项，平均$\kB T$，得$u=\frac{8\pi\nu^2}{c^3}\kB T$，叫瑞利-金斯公式（Rayleigh–Jeans law，`thm-rayleigh-jeans`）。低频处和实验合，高频处一直涨，各频率加起来是无穷大：炉子一打开就该是致命的强光。
  4. 能量一份一份：每个振子的能量只能是$h\nu$的整数倍（零点能不计），由 `einstein-solid#thm-oscillator-mean-energy`，平均是$\frac{h\nu}{e^{h\nu/\kB T}-1}$。定理（`thm-planck-law`，普朗克定律）：$u(\nu,T)=\frac{8\pi h\nu^3}{c^3}\cdot\frac1{e^{h\nu/(\kB T)}-1}$。读法：低频的振子一份很小，热库给得起，照能量均分；高频的一份太贵，几乎都空着。「一份一份」说的就是光子（`photons`），每个模式里平均有$\frac1{e^{h\nu/\kB T}-1}$个。
  5. 两头：$h\nu\ll\kB T$回到瑞利-金斯公式；$h\nu\gg\kB T$是$\frac{8\pi h\nu^3}{c^3}e^{-h\nu/\kB T}$，维恩 1896 年的式子。
  6. 定理（`thm-wien`，维恩位移定律）：按波长画的谱$u_\lambda$的峰在$\lambda_{\max}T=2.898\times10^{-3}\,\mathrm{m\cdot K}$；按频率画的峰在$h\nu_{\max}\approx2.821\kB T$。推导：$x=\frac{hc}{\lambda\kB T}$，方程$x=5(1-e^{-x})$、$x=3(1-e^{-x})$的数值解$4.965$、$2.821$。**两个峰不是同一处的光**：$\nu_{\max}\lambda_{\max}\ne c$，因为「每赫兹」和「每纳米」不是一把尺（换变量要带$\dd\nu$，和 `density-of-states` 的提醒一样）。
  7. 史实照实写：普朗克 1900 年 10 月先由两头的实验结果凑出内插公式，12 月 14 日才给出推导，把振子的能量分成一份份的$h\nu$，他当时没有当真认为能量不连续；瑞利 1900 年写出低频的式子，金斯 1905 年改正系数；「紫外灾难」是埃伦费斯特 1911 年起的名字，不是普朗克动手的原因。爱因斯坦 1905 年才说光本身是一份份的。
- **例题**：例 1　太阳表面当作$5772\,\mathrm K$的黑体：$\lambda_{\max}\approx502\,\mathrm{nm}$，在绿光里；按频率画，峰在$3.39\times10^{14}\,\mathrm{Hz}$，对应波长$883\,\mathrm{nm}$，在红外。所以「太阳最强的光是绿光」要看按什么画。人体约$310\,\mathrm K$：峰在$9.3\,\mu\mathrm m$，热像仪看的就是这一带。例 2　白炽灯丝$2800\,\mathrm K$：峰在$1035\,\mathrm{nm}$；可见光（400 到 700 nm）只占全部辐射的约$6\%$，太阳有约$37\%$（数值积分，写出积分式）。烧得更热钨就化了，这是白炽灯被淘汰的原因。
- **图**：`function-plot`：$T$为滑块（3000 到 6000 K），横轴波长（$\mu\mathrm m$），画普朗克的$u_\lambda$和瑞利-金斯的曲线，竖直标出可见光两端；说明里写峰随温度升高往短波移、整条变高，瑞利-金斯在长波处贴合。算式避免溢出：$\frac1{e^x-1}$在$x$很大时没问题，$\lambda\to0$处限定义域。
- **术语**：进表 `thermal-radiation` 热辐射、`blackbody` 黑体、`spectral-energy-density` 谱能量密度、`planck-law` 普朗克定律、`wien-displacement-law` 维恩位移定律。瑞利-金斯公式只加锚点；「紫外灾难」只括注 ultraviolet catastrophe。「热辐射」中学课本有（选择性必修三讲黑体辐射），别的领域按基础词，不补标；「普朗克常量」别扫进来。
- **题目**：
  - p1 简单 ★：$5772\,\mathrm K$的辐射里，波长$500\,\mathrm{nm}$的一个模式平均有几个光子（取$\frac{hc}{\kB}=1.4388\times10^{-2}\,\mathrm{m\cdot K}$，三位有效数字）：$0.00688$；解答说远小于 1，所以阳光的光子稀稀落落，激光一个模式里却有上亿个。
  - p2 选择（BC）：对的——同一温度下，两个材料不同的空腔开的小孔，看上去颜色和亮度一样；温度升高，每一个频率上的$u(\nu,T)$都增大。错的——黑体不发光，所以是黑的；瑞利-金斯公式在高频处和实验合；峰值波长减半，说明温度减半。
  - p3 中等 ★：炼钢用双色测温：钢水比黑体暗一些，可两种波长暗的程度差不多，就只比$650\,\mathrm{nm}$、$450\,\mathrm{nm}$两处按波长算的谱能量密度之比。量得是$30.0$，用高频近似（维恩的式子，题面给$\frac{hc}{\kB}=1.4388\times10^{-2}\,\mathrm{m\cdot K}$），温度是多少（$10^3\,\mathrm K$，三位）：$1.88$；解答用普朗克的式子核对，比值只差$0.1\%$。（原来的$4.00$算出$3050\,\mathrm K$，钢水只有$1900\,\mathrm K$上下，不合实际；「发射率」到 `photon-gas` 才起名，这里不用。）
  - p4 中等 ★：宇宙微波背景的谱，按频率画的峰在$160.2\,\mathrm{GHz}$。依次求温度（$\mathrm K$，四位）、按波长画的峰在多少毫米（四位）：$(2.725,\ 1.063)$；解答说$\frac c{\nu_{\max}}=1.87\,\mathrm{mm}$，不等于第二个数。
  - p5 难：（1）由$u(\nu,T)$换成$u_\lambda(\lambda,T)=\frac{8\pi hc}{\lambda^5}\cdot\frac1{e^{hc/(\lambda\kB T)}-1}$，写清$\dd\nu$怎样换；（2）推出两个峰的方程，证明各只有一个正根，用逐次代入算到四位；（3）不求解，只由$u(\nu,T)=\nu^3G\bigl(\frac\nu T\bigr)$的样子证明$\lambda_{\max}T$是常数（维恩 1893 年用热力学得到的正是这个样子）。
  - p6 难 ★（历史）：普朗克 1900 年 10 月的内插。记一个振子的平均能量$\varepsilon$、熵$S(\varepsilon)$，$\frac{\dd S}{\dd\varepsilon}=\frac1T$。（1）维恩的式子对应$\frac{\dd^2S}{\dd\varepsilon^2}=-\frac{\kB}{h\nu\,\varepsilon}$，经典的$\varepsilon=\kB T$对应$-\frac{\kB}{\varepsilon^2}$，各自验证；（2）普朗克把两者合成$-\frac{\kB}{\varepsilon(\varepsilon+h\nu)}$，积分得到他的定律；（3）凑出来的公式处处合实验，他说接下来的几星期是一生中最紧张的工作（暂找不到来源）。还缺什么？
  - p7 思考 ★（历史）：许多书说：经典物理算出「紫外灾难」，普朗克为了挽救它提出量子。（1）对着讲解里的年份，这个说法哪里不通？（2）普朗克手里真正的矛盾是什么？（3）1900 年的时候，瑞利为什么不把式子当成严重的危机？（他只说它适用于低频，能量均分在别处也不灵，见 `einstein-solid` 第 8 题。）（4）把历史讲「顺」有什么害处？
  - p8 思考 ★（生活）：（1）炉火由暗红到橙到白，为什么没有绿的一段？峰在绿光里的太阳为什么看着是白的？（2）恒星有红的、黄的、白的、蓝的，为什么没有绿的？（3）火焰里的蓝色、霓虹灯的红色，能用这一节的温度去算吗？
- **误区**：「黑体就是黑色的物体。」；「普朗克定律里的$h\nu$说明光子的能量随温度变。」；「峰值波长处的光子最多。」（按光子数画又是另一个峰）
- **留给后面**：总能量、$T^4$、能流、压强一个字不算，只说「总能量是有限的，见[光子气体与斯特藩-玻尔兹曼定律](lesson:physics.thermal-physics.photon-gas)」；每个模式的平均光子数就是玻色-爱因斯坦分布，留给 `quantum-statistics`；接 `em-wave-energy` 第 8 题「一份一份才显露出来」一句，说这里先在平衡辐射里看见了它。
- **不拆时**：第 6 步后面加上 `photon-gas` 第 1、4 步，例 2 换成地球温度，压强和熵放难题，估 75 分钟。
- **篇幅风险**：高（56）。第 7 步压成四句以内。

### 3.17 `photon-gas` 光子气体与斯特藩-玻尔兹曼定律（新节，第 6 节第 2 条）

- **问题**：没有人去过太阳，怎么知道它的表面是$5800\,\mathrm K$？地球离太阳一亿五千万公里，不算大气的话，该有多冷？
- **链**：有 `blackbody-radiation`、`maxwell-speed-distribution`（$\frac14$）、`chemical-potential`、`thermodynamic-potentials`、`kinetic-theory`（第 7 题$p=\frac\varepsilon3$）。没有 `free-energy-criteria`、`maxwell-relations`、`em-wave-energy`、`fluctuations`。
- **主线**：
  1. 定理（`thm-radiation-energy`）：$u=\int_0^\infty u(\nu,T)\,\dd\nu=aT^4$，$a=\frac{8\pi^5\kB^4}{15h^3c^3}\approx7.566\times10^{-16}\,\mathrm{J/(m^3\cdot K^4)}$。换元后剩$\int_0^\infty\frac{x^3}{e^x-1}\dd x=\frac{\pi^4}{15}$：展成$\sum e^{-nx}$逐项积分得$6\sum\frac1{n^4}$，再用$\sum\frac1{n^4}=\frac{\pi^4}{90}$（数学分析 `parseval` 例 1）；逐项积分这里不证。$T^4$不用算积分也看得出（换元提出$T^4$）。
  2. 光子气体（`def-photon-gas`）：把空腔里的平衡辐射看成光子组成的气体。和装在瓶里的气体不同，光子数不守恒，由温度和体积定。
  3. 定理（`thm-photon-thermodynamics`）：$F=-\frac13aVT^4$，$S=\frac43aVT^3$，$p=\frac13u$，$G=0$，$\mu=0$。推导：对每个模式$F=\kB T\ln(1-e^{-h\nu/\kB T})$求和、分部积分。兑现 `thermodynamic-potentials` 第 4 题的$F$、`chemical-potential` 第 8 题的$\mu=0$；$p=\frac u3$和 `kinetic-theory` 第 7 题由撞壁算的一样。读法：室温下$u\approx6.1\times10^{-6}\,\mathrm{J/m^3}$，微不足道；它按四次方涨，约$1.4\times10^5\,\mathrm K$时压强才到一个大气压。
  4. 定理（`thm-stefan-boltzmann`，斯特藩-玻尔兹曼定律）：黑体单位面积、单位时间发出的能量$J=\sigma T^4$，$\sigma=\frac{ac}4\approx5.670\times10^{-8}\,\mathrm{W/(m^2\cdot K^4)}$。证明：小孔漏出的能流是$\frac14uc$，用 `maxwell-speed-distribution#thm-effusion` 的$\frac14$（光子速率都是$c$，各向同性）；黑体和小孔发得一样多，否则同温的两者面对面会有净热流。写明这里的$\sigma$不是碰撞截面。
  5. 不是黑体的物体：发射率（emissivity，`def-emissivity`）$e\le1$，发出$e\sigma T^4$；同一频率上，吸收得多的发得也多（基尔霍夫定律，写明条件：同温、同频率、同方向，这里说大意）。所以保温瓶镀银既少吸也少发（`heat-conduction-diffusion` 第 7 题，回指）。净散热是$e\sigma(T^4-T_0^4)$乘面积。
- **例题**：例 1　从地球量到的阳光是每平方米$1361\,\mathrm W$，日地距离是太阳半径的约 215 倍，太阳表面每平方米发出$1361\times215^2\approx6.29\times10^7\,\mathrm W$，$T\approx5.77\times10^3\,\mathrm K$（用这几个数算是$5771$，所以写三位，和别处的$5772$不冲突）。再倒过来求地球：吸收$70\%$、朝四面八方发，$T=\Bigl(\frac{0.70\times1361}{4\sigma}\Bigr)^{1/4}\approx255\,\mathrm K$，约$-18\,^\circ\mathrm C$；实际平均约$288\,\mathrm K$，差的 33 度来自大气的温室效应（第 6 题）。例 2　宇宙微波背景$2.725\,\mathrm K$：光子数密度$n_\gamma=16\pi\zeta(3)\bigl(\frac{\kB T}{hc}\bigr)^3$，$\zeta(3)=\sum\frac1{n^3}\approx1.202$，每立方厘米约 411 个；平均每个光子$2.70\kB T$。宇宙里每个原子核子摊到约十几亿个光子（重子数密度约$0.25\,\mathrm{m^{-3}}$，暂找不到来源）。
- **图**：SVG：左，太阳和地球，标出$4\pi$摊开、地球截面$\pi R^2$收、整个球面$4\pi R^2$发；右，小孔漏光，朝外的一半方向和$\cos\theta$。
- **术语**：进表 `photon-gas` 光子气体、`stefan-boltzmann-law` 斯特藩-玻尔兹曼定律。发射率只加锚点。
- **题目**：
  - p1 简单 ★：太阳黑子约$4000\,\mathrm K$，周围$5772\,\mathrm K$，单位面积发出的能量，黑子是周围的几倍（三位）：$0.231$；解答说黑子单独放在夜空里比满月亮得多，只是被衬黑了。
  - p2 选择（AE）：对的——空腔体积加倍、温度不变，压强不变；可逆绝热地膨胀时，$VT^3$不变。错的——光子气体的压强和体积成反比；温度加倍，光子数变为 2 倍；光子的化学势是零，说明光子没有能量。
  - p3 中等 ★：人体当作发射率$0.97$、皮肤$33\,^\circ\mathrm C$、面积$1.8\,\mathrm{m^2}$，站在四壁$20\,^\circ\mathrm C$的屋里不穿衣服，净辐射多少瓦（三位，$0\,^\circ\mathrm C=273.15\,\mathrm K$）：$139$；解答说比静坐时身体产的热还多，所以要穿衣服。
  - p4 中等 ★：宇宙膨胀时，微波背景的波长跟着拉长，谱仍是普朗克的样子。宇宙的尺度是现在的$\frac1{1100}$时，它的温度（$10^3\,\mathrm K$，三位）、每立方米的光子数（$10^{17}$，三位）各是多少：$(3.00,\ 5.47)$（题面给现在的$2.725\,\mathrm K$、每立方米$4.11\times10^8$个）；接 `ideal-gas-partition-function` 第 6 题：这时氢刚好变成中性。
  - p5 难 ★（玻尔兹曼 1884 年）：那时没有量子论，只知道$p=\frac13u$、$u$只和$T$有关。（1）写出沿可逆过程的$\dd S$，用[恰当方程](lesson:math.ode.exact-equations#thm-exactness-test)的条件证明$T\dv uT=4u$；（2）得$u=aT^4$；（3）这个办法给不出什么？
  - p6 难 ★：温室效应的一层玻璃模型：大气当作一层，让阳光全透过、把地面的红外线全吸收，自己上下两面都发。（1）列出地面和大气各自的能量平衡，证明地面温度是没有大气时的$2^{1/4}$倍，约$303\,\mathrm K$；（2）$k$层时呢？（3）和实际的$288\,\mathrm K$比，模型丢了什么？（对流、水汽、云，有的红外能直接出去。）
  - p7 思考 ★（历史）：爱因斯坦 1909 年由涨落看光。一个模式的平均能量是$\varepsilon=\frac{h\nu}{e^{h\nu/\kB T}-1}$，由$\langle(\Delta\varepsilon)^2\rangle=\kB T^2\dv\varepsilon T$（见[涨落](lesson:physics.thermal-physics.fluctuations#thm-energy-fluctuation)）。（1）证明它等于$h\nu\,\varepsilon+\varepsilon^2$；（2）高频时只剩第一项，像什么在涨落？低频时只剩第二项，又像什么？（3）两项同时在，那时谁也不知道怎么理解。今天怎样说？
  - p8 思考 ★（生活）：（1）用一面很大的放大镜把阳光聚起来，能不能把东西加热到比太阳表面还热？用热力学第二定律回答。（2）那聚焦到底增加了什么？为什么月光聚得再狠也点不着纸？（3）激光却能把靶子加热到上亿开。矛盾吗？
- **误区**：「温度加倍，辐射也加倍。」；「冷的物体不辐射。」；「光子气体压缩一半，压强加倍。」（等温时光子会被吸收）
- **篇幅风险**：中（54）。

### 3.18 `debye-model` 德拜模型

- **问题**：给你铜的密度和声音在铜里跑多快，不碰温度计，能不能算出它在$10\,\mathrm K$时的热容？
- **链**：有 `blackbody-radiation`、`density-of-states`、`einstein-solid`、`dispersion-relations`（一维链）。没有 `photon-gas`（同一波）、`third-law`、`equipartition` 以外的低温数据、弹性力学、`sound-waves`。`normal-modes`、`beaded-string` 经 `photons` 在链上（两个振子、一维链的简正模）；「$N$个原子$3N$个」是它们的推广，当场说清。
- **主线**：
  1. 爱因斯坦模型错在各原子各振各的。原子连着，运动是整块晶体的简正模：$N$个原子$3N$个（引 `normal-modes#def-normal-mode`），每个简正模是一个振子，照样$\frac{\hbar\omega}{e^{\hbar\omega/\kB T}-1}$。和光对照：光是电磁场的模，这里是晶体的声波。一份$\hbar\omega$叫声子（phonon，只括注、不进推理）。
  2. 德拜 1912 年的两条简化（`def-debye-model`）：（a）色散关系都取$\omega=vk$，$v$是声速，长波时对（`dispersion-relations#thm-chain-dispersion` 说一维链$ka\ll1$时如此）；（b）只到一个最高的$\omega_{\mathrm D}$为止，让总数恰好$3N$。由 `density-of-states`，$g(\omega)=\frac{3V\omega^2}{2\pi^2v^3}$（因子 3：一纵两横；三个声速不同时$\frac3{v^3}$换成$\frac1{v_{\mathrm l}^3}+\frac2{v_{\mathrm t}^3}$），$\int_0^{\omega_{\mathrm D}}g\,\dd\omega=3N$，得$\omega_{\mathrm D}=v\Bigl(\frac{6\pi^2N}V\Bigr)^{1/3}$。为什么要截断：波长比原子间距的两倍还短的振动在格点上没有新意思（`dispersion-relations:42`）。
  3. 定义（`def-debye-temperature`）：$\theta_{\mathrm D}=\frac{\hbar\omega_{\mathrm D}}{\kB}$，德拜温度。
  4. 定理（`thm-debye-heat-capacity`）：$C_{V,\mathrm m}=9R\Bigl(\frac T{\theta_{\mathrm D}}\Bigr)^3\int_0^{\theta_{\mathrm D}/T}\frac{x^4e^x}{(e^x-1)^2}\dd x$。推导写完。
  5. 高温：每个模$\kB T$，回到$3R$。低温：定理（`thm-t-cubed`，$T^3$定律）$C_{V,\mathrm m}\approx\frac{12\pi^4}5R\Bigl(\frac T{\theta_{\mathrm D}}\Bigr)^3\approx1944\Bigl(\frac T{\theta_{\mathrm D}}\Bigr)^3\,\mathrm{J/(mol\cdot K)}$，$T\lesssim\frac{\theta_{\mathrm D}}{10}$时可用（在$\frac1{10}$处差约$3\%$）。积分$\int_0^\infty\frac{x^4e^x}{(e^x-1)^2}\dd x=\frac{4\pi^4}{15}$分部积分化成$\int\frac{x^3}{e^x-1}\dd x=\frac{\pi^4}{15}$，值只叙述。**一眼看出$T^3$的说法**：低温时只有$\hbar\omega\lesssim\kB T$的模醒着，个数和$T^3$成正比，每个约分到$\kB T$，能量$\propto T^4$。兑现 `third-law:36` 的$C\approx aT^3$。
  6. 和爱因斯坦模型比：总有频率很低的长波，热库再冷也给得起，所以热容不按指数掉下去。为什么低温时反而准：醒着的都是长波，两条简化都对。中间温度差一些，因为真实晶体的$g(\omega)$不是一条抛物线。
- **例题**：例 1　铜：纵波$4760\,\mathrm{m/s}$、横波$2325\,\mathrm{m/s}$，数密度$8.49\times10^{28}\,\mathrm{m^{-3}}$，得$\theta_{\mathrm D}\approx342\,\mathrm K$，$10\,\mathrm K$时$C_{V,\mathrm m}\approx0.049\,\mathrm{J/(mol\cdot K)}$。例 2　反过来：[热力学第三定律](lesson:physics.thermal-physics.third-law)例 1 的晶体$a=4.8\times10^{-5}\,\mathrm{J/(mol\cdot K^4)}$，由$T^3$定律$\theta_{\mathrm D}=\Bigl(\frac{12\pi^4R}{5a}\Bigr)^{1/3}\approx343\,\mathrm K$。一个用秒表量声速，一个用量热器量热，两个数对上了：那块晶体很像是铜。
- **图**：`function-plot`：$\frac{C_{V,\mathrm m}}{3R}$随$\frac T\theta$，德拜（积分写成 200 项中点和，被积函数写成$x^2\bigl(\frac{x/2}{\sinh(x/2)}\bigr)^2$的样子）和爱因斯坦两条，横轴 0 到$1.2$；说明左下角一条贴着轴、一条先抬起来。
- **术语**：进表 `debye-model` 德拜模型、`debye-temperature` 德拜温度、`t-cubed-law` $T^3$定律。声子只括注（量子力学、场论以后定）。
- **题目**：
  - p1 简单 ★：铅的$\theta_{\mathrm D}\approx105\,\mathrm K$，金刚石约$2230\,\mathrm K$。$4\,\mathrm K$时每摩尔铅的热容是金刚石的几倍（$10^3$，三位）：$9.58$。
  - p2 选择（CD）：对的——声速越大、原子越密的固体，$\theta_{\mathrm D}$越高；低温下由热容的$T^3$系数能反推声速。错的——温度升到$\theta_{\mathrm D}$时固体熔化；德拜模型里每个简正模的频率都是$\omega_{\mathrm D}$；$T^3$定律在室温下对铜、铅也准。
  - p3 中等 ★：银在$4.0\,\mathrm K$时，晶格振动的摩尔热容是$0.0109\,\mathrm{J/(mol\cdot K)}$，求$\theta_{\mathrm D}$（三位）：$225\,\mathrm K$。写明已减去电子的贡献。
  - p4 中等 ★：铝的纵波、横波声速是$6420$、$3040\,\mathrm{m/s}$，每立方米$6.03\times10^{28}$个原子，求$\theta_{\mathrm D}$（三位，题干给$\frac3{v^3}=\frac1{v_{\mathrm l}^3}+\frac2{v_{\mathrm t}^3}$）：约$399\,\mathrm K$；量热得到的约$428\,\mathrm K$，差$7\%$，说原因。（写稿时用题面数重算。）
  - p5 难：（1）高温时把被积函数展开，证明$C_{V,\mathrm m}\approx3R\Bigl[1-\frac1{20}\Bigl(\frac{\theta_{\mathrm D}}T\Bigr)^2\Bigr]$；（2）和爱因斯坦模型的$1-\frac1{12}\bigl(\frac{\theta_{\mathrm E}}T\bigr)^2$比，两条曲线在高温处重合要求$\frac{\theta_{\mathrm E}}{\theta_{\mathrm D}}$是多少（$\sqrt{\frac35}\approx0.775$）；（3）为什么高温时分不出两个模型？
  - p6 难 ★：石墨一层层之间拉得很松，低温下近似是许多互不相干的二维晶体。（1）仿照讲解求二维的$g(\omega)$和$\omega_{\mathrm D}$；（2）证明低温热容$\propto T^2$；（3）实验在很低的温度又变回$T^3$，为什么？（4）链状的聚合物呢？
  - p7 思考 ★（历史）：爱因斯坦早就知道自己的模型在低温不准，1911 年还试过改进。（1）能斯特的小组量到低温热容后，曾用两个频率的凑合式子去拟合。它和德拜的做法差在哪里？（2）德拜几乎没有新的物理，只是把两件现成的东西接起来。是哪两件？（3）玻恩和冯·卡门同一年从格点力学算出更真实的频率分布，为什么课本仍先讲德拜？
  - p8 思考：（1）瑞利-金斯那里，光的模式数没有上限；德拜这里为什么有？光的情形要不要也截断？（2）金属在$1\,\mathrm K$上下，热容多出和$T$成正比的一项（`third-law` 第 1 题），德拜模型给不出。它来自谁？为什么在室温下看不出来？（只要求方向，链 [简并费米气体](lesson:physics.thermal-physics.fermi-gas)。）（3）玻璃在低温下不服从$T^3$，你猜和什么有关？
- **误区**：「德拜温度以上固体才有热容$3R$，以下突然变小。」；「低温时热容趋于零，是因为原子不动了。」
- **留给后面**：金属里电子的热容归 `fermi-gas`；声子的化学势、玻色统计不提。
- **篇幅风险**：中（54）。

---

## 4. 和已写小节的衔接

### 4.1 上游按名字引的定理、定义（小节 id 和锚点，用脚本逐个查过存在，条件对过原文）

| 用在 | 引的 | 锚点和条件 |
| --- | --- | --- |
| `microstates` | 平衡态、系统；古典概型；组合数；隔板法 | `temperature#def-equilibrium-state`、`#def-state-variable`；`math.probability.classical-probability#def-classical-model`、`#thm-classical`；`math.probability.counting#def-binomial-coefficient`，第 5 题（没有锚点，按题号引） |
| `brownian-motion` | 随机游走和扩散；方均根距离；线性阻力；黏度；扩散系数；能量均分 | `math.probability.random-walks#thm-rw-diffusion`（只管一个方向、$t=n\tau$的时刻）、`#def-rms-distance`、第 5 题；`physics.newtonian-mechanics.drag#def-drag`；`viscosity#def-viscosity`；`heat-conduction-diffusion#def-diffusion`；`equipartition#thm-equipartition` |
| `stirling-approximation` | 大数定律、中心极限定理；牛顿-莱布尼茨；反常积分；高斯积分；泰勒 | `math.probability.law-of-large-numbers#thm-bernoulli-lln`；`math.probability.central-limit-theorem#thm-de-moivre-laplace`（$p$取定、对每个取定的$x$求极限，**不管离得远的概率**）；`math.calculus.fundamental-theorem#thm-newton-leibniz`；`math.calculus.integral-properties#thm-monotone-integral`；`math.vector-calculus.polar-double-integrals#thm-gaussian`；`math.calculus.taylor-polynomial#thm-peano` |
| `statistical-entropy` | 热力学熵、基本方程；自由膨胀；温度的微观意义；信息熵最大 | `entropy#def-entropy`、`#thm-fundamental-relation`；`first-law#def-free-expansion`；`kinetic-theory#thm-temperature-ke`；`carnot-theorem#def-thermodynamic-scale`；`math.probability.entropy#def-information-entropy`（按比特）、`#thm-max-entropy`（只管取值至多$n$个） |
| `negative-temperature` | 熵增原理；热力学基本方程 | `entropy-increase#thm-entropy-increase`、`#def-isolated-system`；`entropy#thm-fundamental-relation` |
| `boltzmann-distribution` | 热库；能量均分；正态分布的方差；泰勒 | `quasi-static-processes#def-heat-reservoir`；`equipartition#thm-equipartition`、`#def-quadratic-term`、第 8 题；`math.probability.normal-distribution#thm-normal-moments` |
| `partition-function` | 亥姆霍兹自由能；吉布斯-亥姆霍兹方程；有限个能级的情形 | `thermodynamic-potentials#def-helmholtz`、`#def-thermodynamic-potential`、第 5 题；`math.probability.moment-generating-functions` 第 7 题（只有有限个状态）、`#thm-mgf-uniqueness` |
| `maxwell-speed-distribution` | 正态分布；球坐标；方均根速率 | `math.probability.normal-distribution#thm-normal-moments`；`math.vector-calculus.cylindrical-spherical#thm-spherical`、第 8 题；`kinetic-theory#def-rms-speed`；`math.probability.joint-distributions#thm-independence-criteria`（只有二维，三维当场说） |
| `grand-canonical` | 开放系统；化学势和熵；理想气体的$\mu$；$G=\mu N$；泊松分布 | `chemical-potential#def-open-system`、`#def-chemical-potential`、`#thm-g-mu-n`、例 1；`math.probability.poisson-distribution#def-poisson-distribution`、`#thm-poisson-moments` |
| `einstein-solid` | 光子的能量；杜隆-珀蒂；等比级数 | `physics.quantum-mechanics.photons#def-photon`；`equipartition#thm-dulong-petit`；`math.calculus.series#thm-geometric-series` |
| `fluctuations` | 和的方差；二项分布的方差 | `math.probability.covariance#thm-variance-of-sum`（两个相加的管离散型和有联合密度的，$n$个相加的只管离散型）；`math.probability.variance#thm-binomial-variance` |
| `ideal-gas-partition-function` | 德布罗意；驻波；化学势；熵变；理想气体的熵 | `physics.quantum-mechanics.matter-waves#def-de-broglie`、第 6 题（1）（一维盒子的能量已经推过）；`physics.oscillations-waves.standing-waves#thm-string-modes`；`chemical-potential#thm-mu-free-energy`、第 7 题；`entropy-increase` 第 6 题；`math.vector-calculus.polar-double-integrals#thm-gaussian` |
| `paramagnetism` | 磁矩的势能；磁化强度；双曲函数；绝对零度 | `physics.electromagnetism.magnetic-force-on-currents#thm-magnetic-energy`；`physics.electromagnetism.magnetization#def-magnetization`、`#def-para-dia`；`math.calculus.hyperbolic-functions#def-hyperbolic`、`#thm-hyperbolic-derivatives`；`third-law#thm-nernst`、`#thm-unattainability` |
| `density-of-states` | 三维势箱的态；波矢；球坐标 | `physics.quantum-mechanics.three-dimensional-box`（锚点等那一节写完）；`physics.oscillations-waves.waves-in-3d#def-wave-vector`；`math.vector-calculus.cylindrical-spherical#thm-spherical` |
| `ising-model` | 自由能判据；相变；铁磁性 | `free-energy-criteria#thm-helmholtz-criterion`；`phase-transitions#def-phase`、`#def-latent-heat`、`#def-critical-point`；`physics.electromagnetism.magnetization#def-ferromagnetism` |
| `blackbody-radiation` | 电磁波的偏振；光子 | `physics.electromagnetism.em-waves#def-wave-polarization`、`#thm-plane-wave`；`physics.quantum-mechanics.photons#def-photon`；`second-law#thm-clausius` |
| `photon-gas` | 级数的和；化学势；压强 | `math.analysis.parseval` 例 1（$\sum\frac1{n^4}$，链外，只链出处）；`chemical-potential` 第 8 题；`thermodynamic-potentials` 第 4 题；`kinetic-theory` 第 7 题；`math.ode.exact-equations#thm-exactness-test` |
| `debye-model` | 一维链的色散关系 | `physics.oscillations-waves.dispersion-relations#thm-chain-dispersion`、`#def-dispersion-relation` |

概率论决定稿第 4.5 节的锚点逐个在现在的正文核过：上表用到的都没有换家（拆节只动了 `bivariate-normal`、`gamblers-ruin`，热学用不到）；那张表给 `brownian-motion` 少列了 `random-walks#thm-rw-vector`。没用上的：马尔可夫链（细致平衡不讲）、泊松过程、条件期望、单调变换的密度（`functions-of-random-variables` 不在链上，速率和能量的分布当场求）、多元正态。

### 4.2 已写小节里指向这一批的各处

| 文件 | 说了什么 | 哪一节接住 |
| --- | --- | --- |
| `kinetic-theory:22` | 布朗运动「见布朗运动与扩散」 | `brownian-motion`；收尾补标（第 5 节） |
| `heat-conduction-diffusion:115` | $t\propto L^2$，随机游走「见布朗运动与扩散」 | `brownian-motion` 例 2 |
| 概率论 `random-walks:178` | 爱因斯坦这样解释布朗运动，「详细的见」 | `brownian-motion` 第 2–4 步 |
| `kinetic-theory:85`、第 4 题第 3 级提示 | 分子速率相差很远，「见麦克斯韦速率分布」；氢、氦的方均根速率是逃逸速度的几分之几 | `maxwell-speed-distribution` 第 2、5 步 |
| `viscosity`、`heat-conduction-diffusion` 粗估「六分之一的分子朝每个方向跑」 | 没有链接，精确的是$\frac14\langle v\rangle$ | `maxwell-speed-distribution#thm-effusion`；`heat-conduction-diffusion` 第 8 题（2）问的速率有快有慢，回指一句 |
| `equipartition:54`、第 8 题第 3 级提示 | 平方项分到$\frac12\kB T$、一次项$\kB T$，「可以用玻尔兹曼分布证明」 | `boltzmann-distribution#thm-equipartition-proof`、第 5 题 |
| `equipartition:56`、`:70`、`:77`、例 1 | 转动、振动「几乎被冻住」；氢气几十开以下；金刚石$6.1$；弯曲振动各约$0.45R$ | `einstein-solid` 第 5、6 步，例 1、例 2 |
| `heat-capacity` 的热容表 | 氢$20.5$略低于$\frac52R$ | `einstein-solid` 第 6 步可以旁白 |
| `third-law:36` | 晶体在几开以下$C\approx aT^3$，「来历见德拜模型」；冻住「细节见爱因斯坦固体」 | `debye-model#thm-t-cubed`、例 2；`einstein-solid` |
| `third-law` 第 1 题 | 金属电子的热容$\propto T$ | `debye-model` 第 8 题点到，内容留给 `fermi-gas` |
| `third-law` 第 7 题 | 经典理想气体的熵在$T\to0$时出问题 | `ideal-gas-partition-function` 第 5 步的边界情况 |
| `third-law`「绝对零度不能达到」一块 | 顺磁盐的绝热去磁 | `paramagnetism` 第 6 步、第 4 题 |
| `carnot-theorem` 第 7 题第 3 级提示 | 「有的系统能处在『负温度』……见玻尔兹曼熵与统计温度」 | `statistical-entropy` 第 3 步一句，转到 `negative-temperature`；链接不改 |
| `second-law` 第 8 题第 3 级提示 | 宏观过程的方向来自统计规律 | `statistical-entropy` 第 6 步 |
| `entropy-increase` 第 8 题第 3 级提示 | 「混乱程度」只是粗略的比方，熵的统计意义见…… | `statistical-entropy` 第 6 步 |
| `free-energy-criteria` 第 7 题第 3 级提示 | 橡皮筋的分子链拉直，熵就小了；熵弹性 | `statistical-entropy` 第 6 题 |
| 概率论 `entropy:54` | 热学的熵另有定义，「两者的联系见」 | `statistical-entropy` 第 5 步 |
| `entropy-increase` 第 6 题（3）第 3 级提示、参考解答 | 吉布斯佯谬，「统计力学用『同种分子不可分辨』解释它」 | `ideal-gas-partition-function#def-gibbs-paradox` |
| `chemical-potential` 第 7 题第 3 级提示 | 按通常约定，常温常压下气体的化学势是负的 | `ideal-gas-partition-function` 第 7 步、例 2 |
| `chemical-potential` 第 8 题第 3 级提示 | 「光子气体的更多性质见以后的黑体辐射与普朗克定律」 | `photon-gas`；拆了就改链接（第 5 节） |
| `thermodynamic-potentials` 第 4 题题干 | 热辐射的$F=-\frac13aVT^4$，「来历见以后的黑体辐射与普朗克定律」 | `photon-gas#thm-photon-thermodynamics`；拆了就改链接 |
| 电磁学 `em-wave-energy` 第 8 题参考解答 | 光极弱时「一份一份」才显露，「见黑体辐射与普朗克定律」 | `blackbody-radiation` 第 4 步；链接不改 |
| 量子力学 `photons:52` | $h$是普朗克 1900 年研究热辐射时引入的 | `blackbody-radiation` 第 7 步；链接不改 |
| `van-der-waals` 第 8 题第 3 级提示 | 平均场见 `ising-model`；「物理量的起伏怎样算，见涨落」；临界乳光 | `ising-model` 第 2、6 步；`fluctuations` 第 5、6 步 |
| `phase-transitions:71` | 没有潜热的相变，如铁升到约$1043\,\mathrm K$ | `ising-model` 第 6 步 |
| 电磁学 `magnetization:57`、`:62`、`:64` | 磁化和绝对温度成反比；居里温度；外斯 1907；拉齐磁矩的不是磁力 | `paramagnetism#thm-curie-law`；`ising-model` 例 1 |
| 电磁学 `electric-dipole:95`、`polarization` 的取向极化 | 极性分子在电场里的能量很小，热运动容易把它们打乱；温度越高，顺着电场的程度越低（都没有链接；plan.md 批次 24 那一项写了「取向程度随温度怎样变留给 `paramagnetism`、`boltzmann-distribution`」） | `paramagnetism` 第 6 题（朗之万的经典模型）可以回指一句：把$mB$换成$pE$就是它 |
| 量子力学 `matter-waves` 第 6 题（1） | 长$\ell$的一维盒子，$E_n=\frac{n^2h^2}{8m\ell^2}$ | `ideal-gas-partition-function` 第 1 步，回指 |
| 多变量微积分 `cylindrical-spherical` 第 8 题参考解答 | 麦克斯韦速率分布多出的$4\pi v^2$ | `maxwell-speed-distribution` 第 2 步 |
| 多变量微积分 `polar-double-integrals` 第 7 题参考解答 | $\int e^{-ax^2}$在热学的配分函数里会用到 | `ideal-gas-partition-function` 第 2 步 |
| 概率论 `moment-generating-functions` 第 7 题 | 有限个能级：平均能量、方差、热容 | `partition-function` 第 1 步只引平均能量；`fluctuations` 第 2 步引方差和热容 |
| 概率论 `multivariate-normal` 第 7 题 | 麦克斯韦 1860 年的两条假设 | `maxwell-speed-distribution` 第 1 步旁白 |
| 光学 `lasers:31`、`:109`、`:113` | 按玻尔兹曼分布，两个能级的原子数之比；简并度相同 | `boltzmann-distribution`；写稿时按例 1 的式子核一遍它的数，不改它 |
| 分析力学 `field-lagrangian` 第 7 题 | 低温时短波振动被冻结，影响固体的比热 | `debye-model` 第 6 步可以旁白 |
| 分析力学 `adiabatic-invariants` 第 7 题 | 熵由能到达的相空间体积决定 | `statistical-entropy` 第 2 步旁白 |
| `mean-free-path` 第 7 题 | 铜里电子的速率比经典的大得多，「差别来自量子力学」 | 不接，留给 `fermi-gas` |

### 4.3 记号约定

照批次 24、25 定的热学记号，这一批新加的：

- 概率写$P$、$P_i$，压强写$p$；谱、分布的密度写成函数（$f(v)$、$u(\nu,T)$、$g(\varepsilon)$）。
- $\Omega$只表示多重性；样本空间不出现；巨势写$\Phi_{\mathrm G}$。$Z$配分函数（$Z_1$是一个粒子的），$\Xi$巨配分函数，$\beta=\frac1{\kB T}$。
- 系统的能量写$E$（微观态的能量$E_i$），一个粒子、一个振子的能量写$\varepsilon$，内能$U=\langle E\rangle$。这里的$E$不是电场；`brownian-motion` 第 4 题的电场当场说明。
- $N$粒子数，$n$仍只表示物质的量。能级、量子数的编号在 `ideal-gas-partition-function`、`density-of-states` 不得不写$n$、$n_x$，开头说一句；两能级的个数写$n_1$、$n_2$，也说一句。数密度写$\frac NV$，萨哈那一题的$n_{\mathrm e}$写在题里说明。
- 简并度$g_j$总带下标；态密度$g(k)$、$g(\varepsilon)$、$g(\omega)$、$g(\nu)$总带括号；重力加速度$g$。
- $x$：各节常拿它当无量纲的比（$\frac{h\nu}{\kB T}$、$\frac{\mu_{\mathrm B}B}{\kB T}$），每次当场定义；`microstates` 到 `negative-temperature` 里$x$是比例。
- 频率：`einstein-solid`、`blackbody-radiation`、`photon-gas` 用$\nu$、$h\nu$（接 `photons` 和史实），`density-of-states` 两种都给，`debye-model` 用$\omega$、$\hbar\omega$（接 `dispersion-relations`）。$k$是波数，玻尔兹曼常量一律$\kB$。
- 热波长$\lambda_{\mathrm{th}}$总带下标；$\lambda$在 `blackbody-radiation` 是波长；这一批不用平均自由程的$\lambda$。
- $\mu$化学势；$\mu_{\mathrm B}$玻尔磁子；`paramagnetism` 里不出现化学势，开头说一句。$M$磁化强度（`paramagnetism`）、摩尔质量（`maxwell-speed-distribution`、`einstein-solid`），不在同一节。$m$分子质量；`ising-model` 里是平均自旋。
- $\sigma$：能量的标准差$\sigma_E$（带下标）、斯特藩-玻尔兹曼常量$\sigma$（`photon-gas`），碰撞截面这一批不用。$\theta_{\mathrm E}$、$\theta_{\mathrm D}$是温度，`grand-canonical` 的$\theta$是占据比例，`maxwell-speed-distribution`、`photon-gas` 的$\theta$是角。
- 阻力系数$b$、黏度$\eta$、扩散系数$D$照 `drag`、`viscosity`、`heat-conduction-diffusion`；`ising-model` 的外场写$b$，两节不相干。
- 二阶偏导写`\frac{\partial^2F}{\partial T^2}`，带固定量时照 `thermodynamic-potentials`。不加新宏：`\hbar` 是 KaTeX 自带的，$\Xi$直接写；`\pdvc`、`\kB`、`\vb` 已有。
- 和量子力学撞的字母（那边的稿子看不到，各在自己节首说明）：$\psi$、$V(x)$势能（热学$V$是体积，热学这边势能用文字或$E$）、$E_n$、$k$、$g$、$\langle\ \rangle$（两边都是期望，意思相同）。

### 4.4 术语表总表与扫补标的排除表

进热学的表（103 条之后往后加，`definedIn` 是写它的那一节）：

- `microstates`：`microstate`、`macrostate`、`multiplicity`、`equal-probability-postulate`、`two-level-system`、`einstein-solid`
- `brownian-motion`：`brownian-motion`、`einstein-relation`、`mean-square-displacement`
- `stirling-approximation`：`stirling-approximation`
- `statistical-entropy`：`boltzmann-entropy`、`statistical-temperature`
- `negative-temperature`：`negative-temperature`
- `boltzmann-distribution`：`boltzmann-distribution`、`boltzmann-factor`、`partition-function`、`degeneracy`
- `partition-function`：`gibbs-entropy`
- `maxwell-speed-distribution`：`maxwell-speed-distribution`、`maxwell-velocity-distribution`、`most-probable-speed`、`mean-speed`
- `grand-canonical`：`grand-canonical-distribution`、`gibbs-factor`、`grand-partition-function`、`grand-potential`
- `einstein-solid`：`einstein-temperature`
- `fluctuations`：`fluctuation`
- `ideal-gas-partition-function`：`thermal-wavelength`、`gibbs-paradox`、`sackur-tetrode-equation`
- `paramagnetism`：`curies-law`
- `density-of-states`：`density-of-states`
- `ising-model`：`ising-model`、`mean-field-approximation`、`spontaneous-magnetization`、`first-order-phase-transition`、`continuous-phase-transition`
- `blackbody-radiation`：`thermal-radiation`、`blackbody`、`spectral-energy-density`、`planck-law`、`wien-displacement-law`
- `photon-gas`：`photon-gas`、`stefan-boltzmann-law`
- `debye-model`：`debye-model`、`debye-temperature`、`t-cubed-law`

共 48 条。概率论的表加 1 条：`math.probability.rms-distance` 均方根距离（root-mean-square distance，`definedIn: math.probability.random-walks`，`anchor: def-rms-distance`）。

只加锚点的：能量的宽容度（不起名）、斯托克斯定律、泻流、朗缪尔等温式、肖特基峰、饱和、瑞利-金斯公式、发射率、居里-外斯定律（只在题目里）。只括注的：系综、紫外灾难、声子、拉链模型、临界乳光（`van-der-waals` 已括注）。写完按实际用法再数。

两个熵、两个简并度各标各的：热学的熵 `physics.thermal-physics.entropy`、玻尔兹曼熵、吉布斯熵是热学的三个 id，信息熵是概率论的；热学的 `degeneracy` 和量子力学那边以后起名的各在各的表里（`density-of-states` 以后同一领域优先标热学的）。

**扫补标的排除表**：

- 「涨落」：振动与波 `plucked-string` 的张力涨落、牛顿力学 `shell-theorem` 的海水涨落不是；`second-law`、`van-der-waals` 的题目文字可标可不标。
- 「简并」：分析力学 `small-oscillations`、`action-angle-variables`，振动与波 `membrane-modes` 的频率简并不是「简并度」；光学 `lasers:22`「简并度」是，按规矩 C 标（第 5 节）。
- 「平均速率」：单变量微积分 `parametric-curves`、`em-wave-energy` 第 8 题里的不是。
- 「正则」：正则曲线、正则曲面、正则链、正则性都不是「正则分布」。
- 「配分函数」「玻尔兹曼分布」：光学 `lasers:31` 是，按规矩 C 标；题目文字不标。
- 「布朗」：人名；「爱因斯坦」的光电效应、广义相对论各处不是「爱因斯坦关系」。
- 「温度」「温标」里的「负」：摄氏零下不是负温度。
- 「热辐射」：中学词，别的领域不补标；热学 `internal-energy`、`heat-conduction-diffusion` 同领域要补（第 5 节）。
- 「自发磁化」：`magnetization:62`「自发地排成」是动词用法，不标。
- 「平均场」：`van-der-waals` 第 8 题是题目文字。「模式」不是术语。

---

## 5. 收尾要动的已写小节

1. `kinetic-theory:22`：「布朗运动（Brownian motion，见……）」标 `brownian-motion`；汉字不变，退回 `written` 随这一批复核。
2. `internal-energy:47`、`heat-conduction-diffusion:29`：「热辐射（thermal radiation）」标 `thermal-radiation`；各退回 `written`。这两处可做可不做：是同领域第一次出现的地方，照 3.6 要补。
3. 概率论 `random-walks`：「均方根距离」进表，正文第一次出现的各块补标；`:149`「布朗运动（Brownian motion）」是链外、热学的词，按规矩 C 标热学的 id，`status` 不因它变；因为补本领域的标，退回 `written`。
4. 拆出 `photon-gas` 时：`thermodynamic-potentials` 第 4 题题干、`chemical-potential` 第 8 题第 3 级提示的链接改指 `photon-gas`，链接文字换成新标题。都是题目文字，答案不变，不算改题号；按规矩改了 `reviewed` 的小节要退回再核，建议和第 1、2 条一起做。不拆就不动。
5. 规矩 C 补标（`status` 不动）：光学 `lasers:22`「简并度」、`:31`「玻尔兹曼分布」；写代码的会话扫全站时再查一遍。
6. `drag`、`heat-kernel`、`equipartition`、`third-law`、`entropy`、`carnot-theorem` 的正文都不用动（链接目标的 id、标题没有变）。
7. `docs/plan.md`、`TODO.md`：写回时把 TODO「热学统计力学」一段的 12 条、待定的 2 条划掉，热学变成 46 节（拆两节时）、写了 43 节。

---

## 6. 要用户定的事

撤不回的排前面。

**第 1 条　负温度单独成一节吗（新 id，撤不回）**

- 甲（推荐）：现在就建 `negative-temperature`「负温度」，挂 `statistical-entropy`、`entropy-increase`，第 22 层，叶子，约 46 分钟。理由：留在 `statistical-entropy` 里就有三个新概念，估 64 分钟；负温度自己有好问题、好史实，八道题也出得满。
- 乙：不建，负温度写成 `statistical-entropy` 的例 2 和一道思考题，删掉硬盘那道例题。约 62 分钟，多半还要再拆一次。
- 丙：不建，只留一句「有的系统$S$随$U$减小，温度是负的」。`carnot-theorem` 第 7 题许诺的只算勉强兑现。
- 撤回：乙、丙以后随时能改成甲；甲的 id 写成以后撤不回。

**第 2 条　光子气体单独成一节吗（新 id，撤不回）**

- 甲（推荐）：现在就建 `photon-gas`「光子气体与斯特藩-玻尔兹曼定律」，挂 `blackbody-radiation`、`maxwell-speed-distribution`，第 31 层，叶子；`blackbody-radiation` 的 goal 去掉斯特藩-玻尔兹曼定律。两节 56、54 分钟。理由：合成一节估 75 分钟，超得远；拆开的地方正好在 goal 的「和」字上，每边都有两道例题。
- 乙：先合着写，超了再拆。上一批四次都是这样，每次多花一倍工夫。
- 撤回：同上。

**第 3 条　`stirling-approximation` 挂中心极限定理（能撤）**

- 甲（推荐）：挂 `central-limit-theorem`，层级 10→18，下游全不变。理由：goal 的后一半就是它说的事；一条边把后面八九节要用的概率论都带上，三节各自挂的前置能去掉。代价是学统计力学以前必须先学完概率论主干（到第 17 层），不过现在的大纲里 `maxwell-speed-distribution`、`brownian-motion` 本来也要。
- 乙：照旧只挂泰勒多项式和微积分基本定理，正态的形状当场由斯特林公式推，和概率论的联系只当旁白。后面 `boltzmann-distribution`、`maxwell-speed-distribution`、`fluctuations` 各挂各的。
- 撤回：能撤，写之前都是大纲。

**第 4 条　理想气体的态怎样数（能撤，影响两节怎么写）**

- 甲（推荐）：挂已写已审的 `matter-waves`，用一维的物质波驻波数态，三维相乘。24 层不变，不必等量子力学这一批。理由：读者能自己数出来，不用背$h^3$；和薛定谔方程的结果完全一样；三维波数空间的数法留给 `density-of-states`，两节不重样。
- 乙：挂 `three-dimensional-box`，等量子力学写完再写。推导最正规，可是层级 24→29，连着推后 5 节，前置多出一条要去掉，两节都从势箱讲起，重复。
- 丙：都不挂，直接规定「位置和动量每$h^3$一格」。最短，但$h$从天上掉下来。
- 撤回：能撤。

**第 5 条　估到 60 分钟的三节先不拆，行不行（能撤）**

- 甲（推荐）：`statistical-entropy`（拆出负温度以后）、`ideal-gas-partition-function`、`ising-model` 照这份写，写稿会话超了照实报，再按第 2.7 节备好的拆法来问。理由：三节的内容各是一条推理链，中间切开前一节就没有像样的例题。
- 乙：现在就把「吉布斯佯谬」「一维伊辛模型」也拆出来，变成 20 节。
- 丙：允许这三节写到 65 分钟左右，不再问。
- 撤回：甲、丙能改；乙新建的 id 撤不回。

我替你定的（写在正文里，不同意就说）：`einstein-solid` 挂 `photons` 不挂 `bohr-model`；`ising-model` 加 `free-energy-criteria`；`boltzmann-distribution` 加 `equipartition`、`microstates` 加 `temperature`、`paramagnetism` 加 `third-law` 和 `magnetization`；「系综」只括注一次、不起名，用「玻尔兹曼分布（也叫正则分布）」；巨势写$\Phi_{\mathrm G}$；能量的标准差写$\sigma_E$；磁矩大小直接用玻尔磁子$\mu_{\mathrm B}$；伊辛模型的外场写$b$；`critical-temperature` 的简介不改；黑体一条线用$\nu$、德拜用$\omega$；`debye-model` 仍挂 `blackbody-radiation`；`photon-gas` 第 7 题引 `fluctuations` 只加链接；选择题字母表（第 3.0 节）。

---

## 7. 和线索的对照

| 线索 | 结果 |
| --- | --- |
| TODO：`statistical-entropy` 接 `entropy#thm-fundamental-relation`，兑现已写的四道题 | 照做：第 3.4 节第 4、6 步、第 6 题；`carnot-theorem` 第 7 题的负温度转到新节。 |
| TODO：`partition-function` 的自由能就是$F=U-TS$，自然变量$(T,V)$，对上 `thermodynamic-potentials` 第 5 题；接多变量微积分两道题对配分函数的预告 | 照做：第 3.7 节第 3、4 步。预告配分函数的其实只有 `polar-double-integrals` 第 7 题一道，由 `ideal-gas-partition-function` 接；另一道（`cylindrical-spherical` 第 8 题）说的是麦克斯韦速率分布。 |
| TODO：`maxwell-speed-distribution` 接两道题的预告 | 照做（第 3.8 节第 2 步）；`multivariate-normal` 第 7 题只回指，这里换角度从玻尔兹曼分布推。 |
| TODO：`blackbody-radiation` 兑现$F=-\frac13aVT^4$，接 `em-wave-energy` 第 8 题 | 前一半随 `photon-gas` 走，后一半在 `blackbody-radiation` 第 4 步。 |
| TODO：`ideal-gas-partition-function` 兑现吉布斯佯谬等两道题 | 照做（第 3.12 节第 6、7 步）。 |
| TODO：`einstein-solid`、`debye-model` 兑现低温热容 | 照做；`debye-model` 例 2 直接用 `third-law` 例 1 的$a$，得$343\,\mathrm K$，和由铜的声速算的$342\,\mathrm K$对上。 |
| TODO：`ising-model` 一级相变、连续相变进表；兑现两处；可用亚稳态、公切线、不稳定段 | 进表、兑现照做；公切线等只当旁白（`maxwell-construction` 不在链上）。 |
| TODO：`grand-canonical` 吉布斯因子另起 id；巨势别写$\Omega$；$\mu$按每个粒子；开放系统链 `def-open-system` | 照做。 |
| TODO：`fluctuations` 兑现 `van-der-waals` 第 8 题 | 照做（第 5、6 步）；临界点附近的式子在 `grand-canonical` 第 5 题。 |
| TODO：`brownian-motion` 加前置 `heat-conduction-diffusion`；自己交代$b=6\pi\eta r$；接$D$、$t\approx\frac{L^2}D$ | 照做，试算层级不变。 |
| TODO、`random-walks` 审查报告：$\langle x^2\rangle=2Dt$是一个方向的，空间$6Dt$；均方根距离进表补标；$D$和温度、阻力的关系留给这一节；第 5 题说过短时间的情形、别重讲 | 照做（第 3.2 节第 2、4 步，第 6 题换成连续的解）。 |
| TODO：「量子数」「德布罗意波长」用到时按课本核一次 | 「德布罗意波长」在 `ideal-gas-partition-function` 用到，那一节链上有 `matter-waves`，只括注英文，算不算基础词不影响写法；「量子数」只在 `density-of-states` 可能出现，链上也有。人教版选择性必修三讲过德布罗意波长、物质波，没有把「量子数」当重点（凭记忆，没有课本可查）。 |
| TODO：热接触、导热壁没起名，用的节自己交代 | `statistical-entropy` 说「接触、只交换能量」，不起名。 |
| TODO：密部、疏部 | 这一批用不到。 |
| TODO：`heat-kernel` 引了热学原话，改到时一起核 | 第 5 节要改的几处不是它引的那几句。 |
| TODO：`microstates` 自己起头讲等概率假设，可链 `def-classical-model`；别重复 `classical-probability` 第 8 题 | 照做；那道题在 `ideal-gas-partition-function` 第 8 题当已知引。 |
| TODO 待定：`ising-model` 加不加 `free-energy-criteria` | 加（层级 0 节变，多余 0）。 |
| TODO 待定：`einstein-solid` 挂 `photons` 还是 `bohr-model` | 挂 `photons`。 |
| 概率论决定稿：$p$、$f$、$\mu$、$F$、$\Omega$、$P$和热学相撞时节首说明 | 第 4.3 节；各节首说自己用到的。 |
| 概率论第四波的提醒：`thm-weak-lln` 只管离散型；`#thm-weak-lln-general` 管独立同分布的一般情形 | 这一批引的是伯努利大数定律（二项分布），够用。 |
| `moment-generating-functions` 审查：无穷多个能级时要先说配分函数收敛 | 写进第 3.6 节第 4 步、第 3.7 节第 1 步。 |
| plan.md 批次 24：极性分子的取向程度随温度怎样变，留给 `paramagnetism`、`boltzmann-distribution`（起草时漏接，核稿时补） | `paramagnetism` 第 6 题回指一句（第 4.2 节）。 |
| 消息里的交代：正则分布的近似用在哪、误差多大 | 第 3.6 节第 2 步，误差写到$\frac{\kB}{2C_{\text{库}}}$。 |
| 消息：「集中在最可能的宏观态附近」和中心极限定理的关系，极小概率不能用正态 | 第 3.3 节第 5、6 步，第 8 题。 |
| 消息：配分函数一条线别互相先说掉 | 第 0 节的分工；`partition-function` 例题不求热容，`fluctuations` 独占方差。 |
| 消息：不安排新组件 | 照做。 |
| 消息：还剩 3 节，哪些话留给它们 | `quantum-statistics`：一个态上平均占几个、玻色子和费米子怎样数、$N!$失效以后、$\frac1{e^x\pm1}$的统一写法（`einstein-solid`、`blackbody-radiation`、`grand-canonical` 第 1 题三处各出现一个样子，都不说穿）。`fermi-gas`：金属里的电子、$\gamma T$的热容、`mean-free-path` 第 7 题的速率。`bose-einstein-condensation`：$\frac NV\lambda_{\mathrm{th}}^3$到 1 以后；液氦、铷只在题里点到。 |

和原来的安排不一样的（用户批的时候留意）：多两节；`stirling-approximation` 晚学 8 层；`blackbody-radiation` 的 goal 短了一半。

---

## 8. 没查到、拿不准的地方

- **读到什么程度**：热学 25 节的 `lesson.md` 全读了；25 份 `problems.yaml` 读了全部题干、选项、答案，提示和解答只读了指向这一批的那些。别的领域的直接前置：`random-walks`、`central-limit-theorem`、概率论 `entropy`、`matter-waves`、`photons`、`drag`、`magnetization` 读了正文（后四节只到例题前后），其余（`em-waves`、`dispersion-relations`、`cylindrical-spherical`、`hyperbolic-functions`、`standing-waves`）只读了锚点和要引的几段。各节写稿时照规矩把直接前置读全。
- **分钟数**没有动笔验证过。照新写的概率论比着估，热学的公式多、汉字少，可能偏高；史实和情境多，又可能偏低。
- **`three-dimensional-box` 还没写**，要的三样东西写在第 3.14 节；两份稿子对不上时以那一节的正文为准，`density-of-states` 自己补一句。
- **链接文字**：指向量子力学大纲节的标题照现在的文件头写，那边的稿子可能改标题，写稿时再核一遍。
- **「热辐射」算不算中学词**：凭记忆选择性必修三有「热辐射」「黑体」「黑体辐射」，没有课本可查。按这个判断，别的领域不补标；判断错了就多补 `photons:52`、偏微分方程 `heat-equation:27` 两处。
- 稿子里拿不准、写稿时那一句末尾要括注「（暂找不到来源）」的（核得了就去掉）：
  - 阿布拉加姆和普罗克特 1958 年用氟化锂混合两群自旋（第 3.5 节例 2）；
  - 一氧化碳对血红蛋白的$M\approx230$，由谁、哪年量出（第 3.9 节例 1，不写具体年份）；
  - 银在$1300\,\mathrm K$的蒸气压量级（第 3.8 节第 4 题）；
  - 韦伯 19 世纪 70 年代测金刚石高温热容接近$3R$（第 3.10 节例 1）；
  - 普朗克「一生中最紧张的几星期」（第 3.16 节第 6 题）；
  - 氪气由量热得到的熵约$163.9\,\mathrm{J/(mol\cdot K)}$（第 3.12 节例 1，核稿时换的例子）；
  - 宇宙的重子数密度约$0.25\,\mathrm{m^{-3}}$（第 3.17 节例 2）；
  - 布朗用过石英里封着的水（第 3.2 节第 7 题）；
  - 一氧化碳固体的剩余熵没有用；
  - 德拜以前能斯特和林德曼用两个频率的式子（第 3.18 节第 7 题，不写人名林德曼也行）；
  - 施罗德频率的年份（第 3.14 节第 3 题，写「20 世纪 50 年代」）；
  - 希尔伯特「有生之年看不到证明」（第 3.14 节第 7 题，转述，不加引号）；
  - 正仲氢急冷以后「好几天」的时间尺度（第 3.1 节第 7 题）；
  - 蛋白质展开的$10^{45}$种、$300\,\mathrm{kJ/mol}$是设的数，写「设」。
- 史实里有把握、照写的：布朗 1827；玻尔兹曼的墓碑；普朗克 1900 年 10 月 19 日、12 月 14 日；瑞利 1900、金斯 1905、埃伦费斯特 1911；爱因斯坦 1905（光量子、布朗运动）、1907（固体）、1909（涨落）；朗之万 1905（顺磁）、1908（布朗运动）；佩兰 1926 年诺贝尔奖；德拜 1912；外斯 1907；居里 1895；伊辛 1925、昂萨格 1944、派尔斯 1936；珀塞尔和庞德 1951、拉姆齐 1956；朗缪尔 1918；萨哈 1920、佩恩 1925；鲍林 1935；西拉德 1929、兰道尔 1961；霍金 1974；米勒和库施 1955；外尔 1911；卡茨 1966；薛定谔 1944；基特尔 1969。
- 数都用脚本算过（`n1.mjs` 到 `n4.mjs`）。第 3.18 节第 4 题的$399\,\mathrm K$是用$2700\,\mathrm{kg/m^3}$、$26.98\,\mathrm{g/mol}$算的$6.027\times10^{28}$，题面写$6.03\times10^{28}$，写稿时按题面重算。
- `fluctuations` 说「空气均匀就不散射」，和电磁学 `dipole-radiation` 按单个分子算散射的说法要接得上（分子位置杂乱时两种算法结果一样），写稿时对着那一节的原文措辞。
- 二氧化碳临界乳光的演示温度写「$31\,^\circ\mathrm C$附近」，和 `phase-transitions` 的临界点$31.0\,^\circ\mathrm C$一致；要求管里装的量恰好使密度接近临界密度，写稿时说一句。
- 选择题的错误选项都只在脑子里过了一遍反例，写稿时照规矩用脚本或具体例子逐条核。
- `progress/` 照要求没查：新建节、改前置不涉及迁移；这 16 节都还是 `outline`，`progress/` 里有没有它们的记录由写代码的会话查。

---

## 9. 核稿记录

2026-12-22，由没有参与起草的会话核。数、式子、锚点、链的错直接改在正文里，列在 9.1；设计上的意见没有改正文，列在 9.2，由写代码的会话定。脚本在 scratchpad 的 `check-b30-stat/`（临时目录）：`g.mjs`、`lv.mjs`、`trial.mjs`、`t2.mjs`（认新前置的层级、多余前置、链）、`off.mjs`、`anch.mjs`（链外的节、锚点原文）、`n.mjs`、`n2.mjs`（数）、`han.mjs`（汉字数）。

### 9.1 改了正文的（原来 → 改成，理由）

物理和逻辑：

1. **第 3.12 节第 4 步，$N!$的条件**。原来说格子数远大于$N$时「两个原子落在同一格的情形占得极少」，定理写成$Z\approx\frac1{N!}(\cdots)^N$。对大的$N$不成立：$1\,\mathrm{mol}$常温常压的氦，$\frac NV\lambda_{\mathrm{th}}^3\approx3.1\times10^{-6}$，同格的平均约$\frac N2\times3.1\times10^{-6}\approx9\times10^{17}$对；直接算$N=10^6$个、$10^9$格，全部错开的机会是$e^{-500}$，$Z$本身的比也差$e^{500}$倍，可摊到每个原子的$\ln Z$只差$5\times10^{-4}$。改成「每个原子的$\frac1N\ln Z$误差和$\frac NV\lambda_{\mathrm{th}}^3$同量级」。`density-of-states` 例 1 的同一句话跟着改。
2. **第 3.12 节例 1，熵和手册对照**。原来说氦的$126.15$是「手册由量热测得」。手册上稀有气体的熵就是用萨克尔-泰特罗德公式算的，这是循环。换成氪：公式算得$164.09$，量热约$163.9$（暂找不到来源，进了第 8 节的单子）。第 3 题解答也写明手册值是算出来的。
3. **第 3.14 节例 2，低频的共振个数**。原来说低于$100\,\mathrm{Hz}$「一共只有约 21 个」。墙面当硬的时，$n$可以取 0；直接数$8\times6.25\times4$、$10\times5\times4\,\mathrm{m}$两间屋子是 38、37 个，21 少算近一半（$KL\approx11$，本来就是第 2 步说的不能用的地方）。改成「三四十个」并写明为什么。440 Hz 处直接数约 13.5，式子 12，可以。
4. **第 3.7 节第 5 步，简并度乘$g$**。原来说 `density-of-states` 的偏振靠「简并度乘同一个$g$，$S$多$\kB\ln g$」。偏振是振子个数加倍，$\ln Z$、$U$、$C_V$都加倍，不是这一条。改了，并写明$N$个粒子各带$g$个内部状态时乘$g^N$。
5. **第 3.5 节第 3、5 步**。「能量没有上限就不会有负温度」说满了，点涡模型是反例。改成只说气体、晶格振动两个例子。
6. **第 3.9 节例 1**。$M$不「只由两种能量之差和温度定」，还有两种气体自己的性质；$\kB T\ln230$也不是结合能之差。
7. **第 3.6 节**：第 2 步「一次项就比常数项大」改成两者之比是$\frac{E_i}{\kB T}$；第 4 步的读法补「能量从最低的那一级算起」（挪零点$Z$就变）；第 6 步的定理补「小格在$u$上均匀」（不补的话，$u$取速率就是反例）。
8. **第 3.3 节第 6 步**。$-N[\ln2-h]$在$N=1000$、700 个朝上时是$-82.3$，比正态带系数的$-83.7$离准确值$-85.9$还远，照原来写读者一算就反了。补上「带不带系数要一样比」和四个数。
9. **第 3.4 节第 2 题的错误选项**「孤立的系统里熵一瞬间也不会减少」照本节的定义反而对，换成两块接触的物体的总熵。
10. **第 3.16 节第 3 题**。$4.00$算出$3050\,\mathrm K$，不是钢水的温度。改成$30.0$，得$1.88\times10^3\,\mathrm K$（普朗克的式子核对比值差$0.14\%$）；去掉还没起名的「发射率」。
11. 第 3.7 节第 7 题：静能比$\kB T$大「十几个数量级」，质子$3.6\times10^{10}$倍、电子$2\times10^7$倍，改成「十个数量级以上」。第 3.2 节第 3 步：斯托克斯定律补条件。

数和题面：

12. 第 3.18 节例 1：$0.048\to0.049$（$0.0487$；$0.048$是例 2 那块晶体的）。第 3.17 节例 1：照给的数是$5771$，写$5.77\times10^3$。
13. 第 3.12 节第 4 题：三位有效数字在$5.94$、$5.95$的交界上，改成两位$5.9$、题面给质量。第 6 题：「总数密度」有两种读法（$81\%$或$88\%$），写明是原子加质子。第 8 题（3）：引的 `einstein-solid` 是同一波的节，改引 `microstates`。
14. 第 3.3 节第 5 题：$a>0$没有根据，给了要用的不等式。第 8 题：$10^{-22}$是不带系数的，写清。第 2 步：换元积分法不在链上，改引 `normal-distribution` 证过的面积。
15. 第 3.7 节第 4 题补给$R$；第 3.9、3.11 节第 2 题的选项补前提；第 3.14 节第 1 题写明按哪个式子估，第 3 题的年份照第 8 节改成「20 世纪 50 年代」。

链、引用和线索：

16. 第 2.4 节原来说没有别的领域以这 16 节为前置。实际有量子力学大纲 `fermi-golden-rule`（挂 `density-of-states`）、`radiative-transitions`（挂 `blackbody-radiation`），层级都不变。
17. 第 1 节：量子力学那份稿子给 `stationary-states` 加了 `momentum-operator`，`three-dimensional-box` 在第 6 环、多一层，这边第 7 波后一半起的 4 节各加 1 层。
18. 第 3.0 节：只写 16 节时去掉两行，C 21、E 18，差 3，不是「仍不超过 2」。
19. 第 3.1 节图的说明用了「标准差」，不在链上。第 3.11 节的「链」漏写 `phase-transitions`、`van-der-waals` 不在链上。第 3.12 节漏写 `third-law` 不在链上。
20. 第 4.1 节：`covariance#thm-variance-of-sum` 对$n$个相加只证了离散型，写上。第 3.12 节第 1 步的一维盒子能量，`matter-waves` 第 6 题（1）已经推过，改成回指。
21. 第 4.2、7 节补一条漏接的线索：plan.md 批次 24 把「极性分子的取向随温度怎样变」留给 `paramagnetism`、`boltzmann-distribution`。

### 9.2 设计上的意见（没改正文，要定）

**前置**（都试算过，0 条多余、不成环）：

- `fluctuations` 加 `phase-transitions`（只有它自己 24→25）：开头的问题、第 6 步的答案、`grand-canonical` 第 5 题（3）都靠「临界点」，现在的链上没有。建议加；不加，开头换成一粒纳米金或电容的噪声，临界乳光降成旁白。
- `debye-model` 加 `third-law`（0 节变）：例 2 重算它例 1 的晶体，又兑现它的$C\approx aT^3$，和 `paramagnetism` 加它同一个理由。建议加。
- `ideal-gas-partition-function` 加 `third-law`（0 节变）：只有一句旁白，可加可不加。

**题目撞了，写稿时要换的**：

- `debye-model` 第 3 题就是例 2 换数（由$T^3$的系数求$\theta_{\mathrm D}$），第 4 题就是例 1 换成铝。两道中等题都要换。可以问：某个温度下，用$T^3$定律代替完整的积分差多少；铅、金刚石两条曲线怎样由一条缩放得到；给两种温度的热容判断能不能用同一个$\theta_{\mathrm D}$。
- `negative-temperature` 第 1、4 题是同一个算式（比值求温度），第 3 题是例 2 换数。留一道，另外两道换成多想一步的，例如正温度的一群要多大才能把负温度的一群拉回正温度、反转以后放热多少。
- `stirling-approximation` 第 3 题是讲解第 5 步$e^{-2N\delta^2}$的一步代入，不到中等。
- `einstein-solid` 第 3 题是$C$的式子一步代入；第 5 题前半（由$\Omega$求$\langle\varepsilon\rangle$）在 `statistical-entropy` 例 1 已经得到$\frac1T=\frac{\kB}\varepsilon\ln(1+\frac{N\varepsilon}U)$，再解一步就完，只留求熵的后半；第 8 题（2）和讲解第 5 步是同一句话。
- `blackbody-radiation` 第 7 题的主要结论，讲解第 7 步已经说了（「不是普朗克动手的原因」）。讲解只列年份，这半句留给题目。
- `maxwell-speed-distribution` 第 8 题（2）的答案在讲解第 1 步（「势能只和位置有关」）。
- `photon-gas` 第 2 题「体积加倍、压强不变」和误区第 3 条，`thermodynamic-potentials` 第 4 题的解答已经写了。可以换成「体积加倍、温度不变，光子数加倍」。
- 同一波撞数：第 5 波 `partition-function` 第 7 题（2）和 `maxwell-speed-distribution` 第 7 题（1）都是太阳中心、$1\,\mathrm{MeV}$、$e^{-739}$。前者可以换成铁 57 的$14.4\,\mathrm{keV}$能级，那时约$2\times10^{-5}$，也更有意思。
- `photon-gas` 第 8 题（2）：月光是反射的阳光，「月面不够热」不能直接当理由，要说聚光不能把亮度变大。
- `brownian-motion` 第 6 题：短时间那一段，水跟着小球动的惯性和小球自己的质量同量级，朗之万的式子在这里只是模型，题面写明。
- `ideal-gas-partition-function` 第 8 题（2）只换格子、不换粒子数，会让人以为错开总是占多数。加一问：$1000$个粒子、$10^6$格，全部错开的机会多大（约$0.61$）；粒子、格子都再变成 1000 倍呢（$e^{-500}$）。

**情境照严口径不足 4 道的**：`microstates`（第 1 题只是给组合数换名字，算得上的是第 7、8 题，第 4 题勉强）；`stirling-approximation`（第 4、6 题去掉故事照样成立）；`paramagnetism`（第 1、3 题题干里没有情境，只剩第 4、7 题，第 6 题可以算历史）；`ising-model`（第 4 题没有情境，剩第 3、7、8 题）；`fluctuations`（第 1 题是换名字，剩第 3、4、7 题）。每节两道思考题至少一道接真问题，18 节都够。

**篇幅**：第 1 节的数偏低。拿上一批 14 节（概率论 13 节、`membrane-modes`）重数：开头、图、例题、误区平均 1070 字，讲解每个三级标题平均 360 字；所以讲解 5、6、7 块约是 55、62、69 分钟。稿子自己的算法（1170 加每块 330）得 54、61、67，可表里 7 块的几节只估了 52 到 60。照主线的块数、短的块打折扣，我的估计：

| 节 | 稿子 | 核稿 | 节 | 稿子 | 核稿 | 节 | 稿子 | 核稿 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `microstates` | 52 | 54 | `partition-function` | 57 | 62 | `paramagnetism` | 56 | 58 |
| `brownian-motion` | 58 | 60 | `maxwell-speed-distribution` | 57 | 57 | `ising-model` | 60 | 66 |
| `stirling-approximation` | 58 | 63 | `grand-canonical` | 55 | 57 | `density-of-states` | 52 | 60 |
| `statistical-entropy` | 60 | 65 | `einstein-solid` | 55 | 58 | `blackbody-radiation` | 56 | 64 |
| `negative-temperature` | 46 | 52 | `fluctuations` | 52 | 57 | `photon-gas` | 54 | 56 |
| `boltzmann-distribution` | 58 | 62 | `ideal-gas-partition-function` | 60 | 68 | `debye-model` | 54 | 58 |

约 7 节会在 62 到 68 之间，不是 3 节。都没有动笔验证，误差 5 分钟左右。

**第 6 节各条**：

- 第 1 条，同意甲。它是 18 节里内容最薄的，可有一个完整的问题、一条自己的定理（谁比谁热）和两件史实，goal 站得住；并回 `statistical-entropy` 会到 70 分钟以上。不建议改并到 `paramagnetism`：那一节也快满了，`carnot-theorem` 第 7 题的链接还要跟着改。
- 第 2 条，同意甲。合着写要 90 分钟以上（按上表 64 加 56，减去重复的开头和误区）。
- 第 3 条，同意甲。层级自己算过，只有它一节变，下游 21 节都不变：`statistical-entropy` 本来就被 `entropy` 顶在 21 层。
- 第 4 条，同意甲，条件是照上面第 20 点回指 `matter-waves` 第 6 题。
- 第 5 条，不同意只对三节开口子。会超的估计有 7 节，建议选丙并放宽成「这一批写到 68 分钟以内都不用再问，超了照实报」（上一批 61 到 65 的三节也是留着的）。选甲的话要准备好问六七次。乙不取：一维伊辛模型的严格解要转移矩阵或另一套推导，goal 里没有；$N!$和佯谬拆开以后前一节没有理由。

### 9.3 核过、没有问题的

- 层级、多余前置、分波：第 2.6 节的结果、第 2.5 节逐条试算的数都对得上；没有环，同一波里没有互为前置的。
- 第 3 节其余的数：18 节的简单题、中等题答案和例题、讲解里的数自己另算了一遍（微观态、格点、共振直接枚举，朗之万的均方位移用随机模拟，分布的尾巴、普朗克谱、德拜积分用数值积分），除 9.1 列的都对。难题、思考题只核了给出的数和关键式子，没有逐步写完参考解答。
- 锚点：第 3、4 节引的已写锚点都存在，原文读过，条件除 9.1 第 20 点以外都对；中心极限定理、`random-walks` 的向量定理、矩母函数第 7 题的条件稿子写对了。唯一的例外是第 2.3 节里省略了节名的 `#thm-max-entropy`，它是概率论 `entropy` 的，不是热学的。
- 链接文字：第 251、280 行「玻尔兹曼分布」不是节标题，是当名词用，可以。
- 物理：等概率假设、能量壳的宽容度、负温度的次序、热库展开的误差、$\frac14\langle v\rangle$、波数空间里$\frac18$和驻波、行波两种数法、偏振的 2、光子$\mu=0$、两个峰不是同一处的光、德拜截止、平均场在一维给错的临界温度（稿子当成近似的失败写明了）、爱因斯坦关系的推导（朗之万的办法不用$D$的结论，不循环）都站得住。
- 动画用到的 `sum`、`prod`、`sinh`、`cosh`、`tanh` 组件都有。
- 术语 48 条、热学表 103 条、选择题 26 道各字母 12，数过。
