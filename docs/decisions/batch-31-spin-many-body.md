# 批次 31 甲 · 角动量、自旋、多粒子和量子统计：决定稿

起草于 2026-12-23，同一天由另一个会话核过一遍（改了什么、还有哪些意见，见第 9 节），2026-12-23 用户批准。范围是用户定的 17 节：量子力学 14 节、热学 3 节。另一份 `batch-31-approximation-scattering.md`（稿子乙，13 节）接着这一份写。只写了这一份稿子，没有改 `content/`、plan.md、TODO.md、代码；`progress/` 误列过一次目录名，没有读里面的文件，也没有改。

**批准和补充**（写代码的会话记；正文原话不改，以这里为准）：

- 2026-12-23 用户批了：范围 17 节；第 6 节两条都取甲（新建 `bloch-electrons`、热学 `white-dwarfs`）；第 9.2 节第 6 条也取甲，**再新建 `composite-systems`「两个系统合起来」**。这份稿子变成 20 节。第 2 节的标题、goal、前置照写的全改，大纲已落盘（全站 726 节）。
- `composite-systems` 的安排在第 3.20 节。它收走第 3.9 节第 1 到 3 步、第 3.10 节第 1、2、4 步；3.9、3.10 讲到这些只引、不重讲。`adding-angular-momenta` 的前置 `tensor-product` 换成它。第 3.0 节「哪个结论归哪一节」里，「复合系统、$\hat A\otimes1$」「只测一个粒子、不能传信息」「直积态和纠缠的判据」都归它。
- 第 9.2 节其余各条采纳：
  - 第 1、2 条点名的题和选项都换，替换的草案可以照用，也可以换别的，在汇报里写明；选择题的字母不变。
  - 第 3 条：电子偶素、天狼星 B、21 厘米线留着；其余点名的旧情境能换就换。每节照严口径补够 4 道有情境的题。
  - 第 5 条：记录器在 `entanglement` 只写状态、式子和一句「两种记录正交，条纹全没」；对比度、许多个粒子、看起来像混合都放 `density-matrix`。`angular-momentum` 第 9、10 步并成一段。
  - 第 7 条：「半导体」不进术语表。
  - `composite-systems` 核稿留的（2026-12-23）：写稿时照严口径补够 4 道有情境的题（第 1 题不算，第 4 题要写深）；第 3 题和例 2 后一半是同一个算法，第一片换个角度或者系数带$i$；误区第二条和第 8 步、图、例 2 重复，换掉；图的左半回指 `tensor-product` 的图，只画例 2 的投影。`entanglement` 第 2 题 A 是第 2 步的原话，换一个也对的说法；第 4 题的故事写深，凑够 4 道。
  - 正文里「批准和补充」说的 3.9、3.10 的步号是旧号，新旧对照在第 9.4 节。
  - 第 8 条：拉比振荡在 `time-dependent-perturbation` 照一般的两能级系统讲，自旋只当旁白。
- **篇幅**：130 分钟以内写足就留着，由写代码的会话判断；超过 130 分钟才去问用户拆不拆（用户 2026-12-23 由 120 放宽，下文写「过 120」的都照 130）。不为压篇幅省略，也不注水。
- 第 9.1 节是已经改在正文里的错，别再照旧写。
- 写下来以后查出的稿子的毛病、前面各节留下的提醒，接着记在这里（全文在各节审查报告「给后面的节的提醒」）：

约定：

- 小节名不带领域的，按上下文是量子力学的；热学和别的领域写全或写明。`小节#锚点` 是锚点，`小节:行号` 是今天（提交 3083103）那一节 `lesson.md` 的行号。
- 层级照 plan.md 的口径。脚本在 `C:\Users\sunmo\AppData\Local\Temp\claude\s\587376800599\scratchpad\research-b31-jia`：`trial.mjs` 试算层级和多余前置，`chain2.mjs` 查谁的链上有什么，`n1.mjs` 到 `n3.mjs` 算数，`refs.mjs` 查稿里提到的小节在不在链上、锚点存不存在。
- 「链上」都按**改完前置以后**的图查（第 2 节）。
- 题目草案后面写「情境」的照严口径算数。没写位数的数值题都是三位有效数字、`tolerance: { rel: 5.0e-3 }`，整数题 `exact: true`。
- 「我替你定的」：小事，按推荐写进正文，列在第 6 节末尾。
- 标「（暂找不到来源）」的，写稿时原样在那一句末尾括注。

---

## 0. 一页摘要

- 用户定 17 节，批了以后是 **20 节**：新建三个 id（写成 `written` 以后**撤不回**），量子力学 `bloch-electrons`「能带中的电子与有效质量」、`composite-systems`「两个系统合起来」，热学 `white-dwarfs`「白矮星与钱德拉塞卡极限」。不拆，`band-structure`、`fermi-gas` 各估 150 分钟上下，都超过 120；`composite-systems` 是从 `adding-angular-momenta`、`entanglement` 里分出来的，后面有四节引它。
- 分 8 波，最长的链是 `generalized-uncertainty` → `angular-momentum` → `spin` → `adding-angular-momenta` → `identical-particles` → `quantum-statistics` → `fermi-gas` → `white-dwarfs`。估的合计约 2020 分钟，每节 85 到 118。
- 前置改 9 节，已写的各节层级一节不变，多余前置 0→0。最要紧的三条：`spin` 加电磁学 `magnetic-force-on-currents`（磁矩、磁矩的势能，现在的链上没有电磁学的磁场部分）；`symmetries` 加 `parity-and-nodes`；`band-structure` 加 `symmetries`（布洛赫定理就是平移算符和哈密顿量对易）。
- 分工：对易子推出的不等式和「能不能换着测」归 `generalized-uncertainty`；平均值怎样变、守恒量、能量和时间归 `time-evolution`；$e^{-i\hat Ht/\hbar}$归 `heisenberg-picture`；平移、转动、宇称算符和简并归 `symmetries`。
- **两个系统合起来的状态空间在 `composite-systems` 第一次讲**，连同直积态和纠缠的判据、只测其中一个、不能传信息（第 3.20 节）。`adding-angular-momenta`、`entanglement`、`density-matrix`、`identical-particles` 都引它，不重讲。
- 「转一圈变号」归 `spin-precession`，不归 `spin`；拉比振荡归稿子乙的 `time-dependent-perturbation`。
- 贝尔不等式取 CHSH 的形式。局域隐变量的前提写全三条，结论只说「满足这三条的理论」。
- 不要新的动画组件，全部用 `function-plot` 和 SVG。
- 进表：量子力学 60 条（「半导体」照批准不进），热学 10 条（第 4.4 节）。收尾只有规矩 C 补标和两条简介；要不要为补标退回几节，见第 5 节第 2、3 条。

---

## 1. 这一批写哪几节

`proofPolicy` 都是领域的 `sketch`。分钟数照批次 30 写成的比：`oscillator-ladder`（5 个定义、6 条定理、2 例）98，`central-potentials`（3 定义、5 定理）105，`hilbert-space`（7 定义、3 定理）113，`observables`（7 定义、5 定理）119，`measurement`（4 定义、3 定理）120，`scattering-states`（3 定义、3 定理）64，`debye-model`（2 定义、2 定理）80。

| 波 | id | 标题 | 直接前置（改后；不带领域的是量子力学） | 层 | 分钟 | 新概念 |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | `generalized-uncertainty` | 一般的不确定关系 | `measurement`、`oscillator-ladder`、`uncertainty-wave-packets`（加） | 32 | 95 | 一般的不确定关系、相容的可观测量 |
| 1 | `momentum-space` | 动量表象 | `measurement`、`free-particle`、`three-dimensional-box`（加）、单变量微积分 `dirac-delta`（加） | 32 | 100 | 动量空间的波函数、$\delta$函数归一化 |
| 2 | `composite-systems`（新建） | 两个系统合起来 | `measurement`、线性代数 `tensor-product` | 32 | 85 | 复合系统的状态空间、纠缠态 |
| 2 | `time-evolution` | 时间演化与守恒量 | `generalized-uncertainty` | 33 | 95 | 守恒量、埃伦费斯特定理 |
| 2 | `angular-momentum` | 角动量算符 | `generalized-uncertainty`、`central-potentials` | 33 | 115 | 角动量算符、它的本征值 |
| 3 | `heisenberg-picture` | 薛定谔绘景与海森伯绘景 | `time-evolution`、常微分方程 `matrix-exponential` | 34 | 85 | 时间演化算符、海森伯绘景 |
| 3 | `symmetries` | 对称性与守恒量 | `time-evolution`、`angular-momentum`、`parity-and-nodes`（加） | 34 | 105 | 平移、转动、宇称算符，生成元 |
| 3 | `spin` | 自旋与泡利矩阵 | `angular-momentum`、电磁学 `magnetic-force-on-currents`（加） | 34 | 115 | 自旋、泡利矩阵（g 因子顺带） |
| 4 | `spin-precession` | 磁场中的自旋 | `spin`、`time-evolution` | 35 | 95 | 拉莫尔进动、转一圈变号 |
| 4 | `adding-angular-momenta` | 角动量的耦合 | `spin`、`composite-systems`（换掉线性代数 `tensor-product`） | 35 | 98 | 单态和三重态、克莱布什-戈尔丹系数 |
| 5 | `entanglement` | 纠缠与贝尔不等式 | `adding-angular-momenta` | 36 | 100 | 局域隐变量、贝尔不等式 |
| 5 | `identical-particles` | 全同粒子 | `adding-angular-momenta` | 36 | 118 | 玻色子和费米子、泡利不相容原理 |
| 6 | `density-matrix` | 密度矩阵与混合态 | `entanglement`、`time-evolution`（加）、概率论 `entropy`（加） | 37 | 112 | 密度算符、部分迹 |
| 6 | `atoms` | 多电子原子与元素周期表 | `identical-particles`、`hydrogen-wavefunctions`、电磁学 `gauss-law`（加） | 37 | 105 | 中心场近似、电子组态 |
| 6 | `band-structure` | 周期势与能带 | `identical-particles`、`delta-potential`、`symmetries`（加） | 37 | 108 | 布洛赫定理、能带和能隙 |
| 6 | 热学 `quantum-statistics` | 费米-狄拉克分布与玻色-爱因斯坦分布 | 热学 `grand-canonical`、`identical-particles`、热学 `ideal-gas-partition-function`（加） | 37 | 100 | 两种分布 |
| 7 | `bloch-electrons`（新建） | 能带中的电子与有效质量 | `band-structure`、`finite-well` | 38 | 90 | 布洛赫态的速度、空穴 |
| 7 | 热学 `fermi-gas` | 简并费米气体 | 热学 `quantum-statistics`、热学 `density-of-states` | 38 | 105 | 费米能、简并压 |
| 7 | 热学 `bose-einstein-condensation` | 玻色-爱因斯坦凝聚 | 热学 `quantum-statistics`、热学 `density-of-states` | 38 | 108 | 玻色-爱因斯坦凝聚 |
| 8 | 热学 `white-dwarfs`（新建） | 白矮星与钱德拉塞卡极限 | 热学 `fermi-gas`、牛顿力学 `shell-theorem`、狭义相对论 `four-momentum` | 39 | 85 | 钱德拉塞卡极限 |

- 合计约 2019 分钟，20 节。`composite-systems` 和第 1 波的两节同一层，排第 1、第 2 波都行；和稿子乙合排时第 1 波已经有 6 节，所以放第 2 波（加上它正好 6 节）。引它的最早在第 4 波，来得及。
- 同一波里的节互不为前置，稿里也不互相引；尤其 `composite-systems` 和 `time-evolution`、`angular-momentum`，`heisenberg-picture` 和 `symmetries`、`entanglement` 和 `identical-particles`、`fermi-gas` 和 `bose-einstein-condensation`，只能当旁白链过去。
- **和稿子乙的先后**：乙里只等批次 30 的节（`variational-method`、`wkb-approximation`、`perturbation-theory`、`cross-sections`）可以和第 1、2 波并排。`time-dependent-perturbation`、`aharonov-bohm` 等 `time-evolution`；`fine-structure` 等 `adding-angular-momenta`、`spin-precession`。
- 跨领域前置都已 `reviewed`，不用等。

---

## 2. 大纲改动清单

一次落盘，单独一个提交。改完跑 `npm run content`，看没有多余前置的警告，再核层级和第 1 节的表一致。

### 2.1 新建的节（撤不回，第 6 节第 1、2 条，第 9.2 节第 6 条）

1. `physics.quantum-mechanics.bloch-electrons`，标题「能带中的电子与有效质量」，goal「会由能带求电子的平均速度和有效质量，并说明电子和空穴在外力下怎样运动。」，前置 `[physics.quantum-mechanics.band-structure, physics.quantum-mechanics.finite-well]`，`status: outline`。
2. `physics.thermal-physics.white-dwarfs`，标题「白矮星与钱德拉塞卡极限」，goal「会由简并压和引力的平衡求白矮星的大小，并说明它的质量为什么有上限。」，前置 `[physics.thermal-physics.fermi-gas, physics.newtonian-mechanics.shell-theorem, physics.special-relativity.four-momentum]`，`status: outline`。
3. `physics.quantum-mechanics.composite-systems`，标题「两个系统合起来」，goal「会用张量积写出两个系统合起来的状态，并求只测其中一个时的概率和测后状态。」，前置 `[physics.quantum-mechanics.measurement, math.linear-algebra.tensor-product]`，`status: outline`。

### 2.2 标题、goal 改动

| 节 | 改什么 | 改成 | 理由 |
| --- | --- | --- | --- |
| 热学 `fermi-gas` | goal | 会求费米能和简并压，并说明金属里的电子为什么几乎不分担热容。 | 白矮星归新节。不拆就不改 |
| 热学 `bose-einstein-condensation` | goal | 会求理想玻色气体的凝聚温度，并说明为什么要把能量最低的状态单独拿出来。 | 原来写「说明凝聚是怎样发生的」，太宽，容易被读成讲凝聚的动力学 |

`composite-systems` 分出来以后，还有两条 goal 要改（2026-12-23 都照建议落盘了，能撤）：「是不是纠缠」的判据挪走了，`entanglement` 的 goal 前一半落空。

| 节 | 现在 | 建议 |
| --- | --- | --- |
| `entanglement` | 会判断两粒子的态是否纠缠，并说明贝尔不等式为什么能区分量子力学和局域隐变量理论。 | 会求单态里两边读数的关联，并说明贝尔不等式为什么能区分量子力学和局域隐变量理论。 |
| `composite-systems` | 会用张量积写出两个系统合起来的状态，并求只测其中一个时的概率和测后状态。 | 会用张量积写出两个系统合起来的状态，判断它是不是纠缠态，并求只测其中一个时的概率和测后状态。 |

其余各节的标题、goal 逐条对过。`adding-angular-momenta` 的 goal 只说单态、三重态和系数，挪走三步以后正合用，不改。`time-evolution` 的 goal 里$\dv{}{t}\expval Q=\frac i\hbar\expval{\comm HQ}$，算符没有戴帽，正文戴；它只管$\hat Q$不显含时间的情形，正文写出多的一项，goal 不改。`band-structure` 的 goal 拆不拆都合用，不改。`spin` 的 goal 写「计算施特恩-格拉赫实验中各个结果的概率」，够用。

### 2.3 前置改动：本领域

| 节 | 现在 | 改成 | 理由 |
| --- | --- | --- | --- |
| `generalized-uncertainty` | `measurement`、`oscillator-ladder` | 加 `uncertainty-wave-packets` | 换一条路重推$\sigma_x\sigma_p\ge\frac\hbar2$，要和原来的定理对条件；现在链上没有 |
| `momentum-space` | `measurement`、`free-particle` | 加 `three-dimensional-box`、单变量微积分 `dirac-delta` | 氢原子的动量分布要三维的动量算符；$\delta$函数归一化要$\delta$函数的定义 |
| `symmetries` | `time-evolution`、`angular-momentum` | 加 `parity-and-nodes` | 「宇称」在那里起名，goal 又要讲宇称算符 |
| `spin` | `angular-momentum` | 加电磁学 `magnetic-force-on-currents` | 磁矩、$U=-\vb m\cdot\vb B$、磁矩和角动量的比，goal 里的施特恩-格拉赫实验全靠它。现在 `spin` 往下的链上没有一节磁学 |
| `adding-angular-momenta` | `spin`、线性代数 `tensor-product` | `tensor-product` 换成 `composite-systems` | 复合系统的状态空间、只管一个系统的算符挪到那一节；`tensor-product` 经它仍在链上，留着就多余 |
| `density-matrix` | `entanglement` | 加 `time-evolution`、概率论 `entropy` | $\hat\rho$怎样随时间变，要一般的薛定谔方程；混合得多厉害用熵量。现在链上两样都没有 |
| `atoms` | `identical-particles`、`hydrogen-wavefunctions` | 加电磁学 `gauss-law` | 屏蔽：球对称的电子云在外面像全在中心，在里面不起作用。链上只有库仑定律和电势 |
| `band-structure` | `identical-particles`、`delta-potential` | 加 `symmetries` | 布洛赫定理由「平移一格」的算符和$\hat H$对易推出；`symmetries` 又带来 `time-evolution`，`bloch-electrons` 要用 |
| 热学 `quantum-statistics` | `grand-canonical`、`identical-particles` | 加热学 `ideal-gas-partition-function` | goal 的后一半「高温下趋于经典分布」，要和$\frac{Z_1^N}{N!}$对上，给出那里只说「零点几倍」的准确系数 |

### 2.4 前置改动：别的领域、稿子乙的节指向这里的

都不改。试算过：`fine-structure` ← `adding-angular-momenta`、`spin-precession`，群表示论 `su2-representations` ← `angular-momentum`、`clebsch-gordan` ← `adding-angular-momenta`，`time-dependent-perturbation`、`aharonov-bohm` ← `time-evolution`，都没有变成多余的。

### 2.5 讨论过、不改的前置

- `entanglement` 加狭义相对论 `relativity-of-simultaneity`：不加。「不能传信息」由张量积和测量规则就推得出；「类空间隔」只在说实验时用一次，写成「光也来不及从这边跑到那边」。
- 热学 `fermi-gas` 把 `density-of-states` 换成 `debye-model`：不换。铜的电子热容只引实测的一个数，$T^3$一项当旁白链到 `debye-model` 第 8 题，不拿来推理。
- 热学 `quantum-statistics` 加 `photon-gas`：不加。三处的$\frac1{e^x-1}$在这一节当场推出，再回指。
- `spin` 加电磁学 `magnetic-dipole`：不加。不均匀磁场里的力由势能$-\vb m\cdot\vb B$求导，当场一句。
- `spin-precession` 加牛顿力学 `gyroscopes`：不加，和陀螺对照当旁白。加 `symmetries`：不加，那是同一层的节，会多一波。
- `heisenberg-picture` 做 `symmetries` 的前置：不做。$e^{-i\hat Ht/\hbar}$和$e^{-ia\hat p/\hbar}$各在各的节讲，互相旁白。
- `band-structure` 加热学 `density-of-states`：不加。周期性边界由 `observables` 例 1 的圆环现成，数$k$的个数当场数。

### 2.6 试算

`node trial.mjs`（全部改完）：已有各节的层级**一节也不变**，另有新建两节（38、39 层）；多余前置 0→0；没有成环。只取其中一部分改动，结果一样。`bloch-electrons`、`white-dwarfs` 是叶子，不建也不影响别的节。

`composite-systems` 加进来以后，大纲已经落盘，照文件里现在的前置又算了一遍（`composite-draft/chain.mjs`）：它在 32 层，`adding-angular-momenta` 仍是 35，`entanglement`、`identical-particles` 仍是 36，全站 726 节多余前置 0，没有成环。直接引它的只有 `adding-angular-momenta`，别的经这一节拿到。

---

## 3. 每节的内容安排

### 3.0 各节共用

**情境归属。** 归别的节的不用，包括拿来当一句话的例子。已写小节用过、这一批不再当主情境的：批次 30 决定稿第 3.0 节的两张表全部，加上写成时换进去的（用 `inventory.mjs` 重列过）：三片偏振片、KamLAND、BB84、量子芝诺、$\mathrm{C_{70}}$、气泡室、半导体小环、乙烯、环丙烯正离子、甲醛、苯环、黑尔戈兰岛；飞行时间法、铷和铯原子团放开；里德伯铷原子、钠黄光；钠原子团的幻数；高压冰、手性分子；一氧化碳中毒、磁共振成像、硫酸铜钾、负温度的质子；声子、施罗德频率、碳纳米管。

**核稿查出的例外**：下面的表里有几处其实用了上面这些旧情境，留不留由写代码的会话定（第 9.2 节第 3 条）：电子偶素（3.9 开头、例 1；`bohr-model` 第 6 题）、阿罗什的里德伯原子（3.4 第 1 题；`hydrogen-energy-levels` 第 1 题）、放开的原子团（3.1 第 6 题；`free-particle`）、小环上的电子（3.1 第 4 题；`observables` 例 1）、镜面上弹跳的中子（3.3 第 4 题；`bound-states` 例 1、`parity-and-nodes` 第 5 题）、盒形光阱（3.2 第 1 题、3.11 第 3 题；`infinite-well` 例 2）、21 厘米线和氘（3.9 第 1、3 题）、天狼星 B（3.19；`gravitational-redshift` 第 8 题）。

| 节 | 主情境（开头、例题） | 题目里的情境 |
| --- | --- | --- |
| `generalized-uncertainty` | LIGO 里的压缩光；圆偏振光 | 15 分贝的压缩光、小环上先测能量再测动量、放开以后散开的原子团、2012 年的中子实验 |
| `momentum-space` | 把氢原子的电子打出来量它原来的动量；一个$\delta$势里的电子 | 突然拆掉光墙的原子、两团凝聚体的条纹、只由两张照片定不下状态 |
| `time-evolution` | 显像管里的电子；阿秒脉冲 | 四极以外的离子阱、中子弹跳的平均高度、汤川的估计、土卫七 |
| `angular-momentum` | $p_x$轨道里测$L_z$；木星上的氢分子发的红外线 | 绕核转的圆形里德伯态、铀-238 的转动能级、教科书里的矢量模型、液氦滴里的 OCS 分子 |
| `heisenberg-picture` | 松开一半的离子阱；LIGO 镜子的标准量子极限 | LISA 探路者的测试块、光晶格突然变浅、不严格是抛物线的离子阱、绕开标准量子极限 |
| `symmetries` | 实验搬到隔壁；氢分子离子的四种标记 | 晶体里的 d 轨道、原子穿过光栅、吴健雄的钴-60、皮球撞墙 |
| `spin` | 1922 年的银原子束；连着几台分析器 | 极化中子、量出一个自旋朝哪边、1927 年的氢原子束、泡利为什么反对「自转」、自由电子做不了 |
| `spin-precession` | 中子转两圈才复原；μ 子停在铜里 | 质子磁强计、自旋回波、2021 年的 g−2 |
| `composite-systems` | 墨子号 2017：德令哈和丽江各收一个光子；两块晶体叠成的光子对光源 | 250 PB 的硬盘存得下几个、读不出来的铝离子、1997 年的隐形传态、300 个比特存了多少东西、玻恩脚注里的平方 |
| `adding-angular-momenta` | 电子偶素的两种寿命；碱金属的$j$ | 21 厘米线、氘原子的超精细分裂、三个互相拧着的自旋、质子里的三个夸克、正仲氢散射中子 |
| `entanglement` | 贝特曼的袜子；三个方向的指令卡；代尔夫特 2015 | 不干净的光源、相隔很远接着测两次、赫伯特的超光速电报、贝尔实验的漏洞 |
| `identical-particles` | 锂的第三个电子；重核里的核子；氦的两套谱线 | 盒形光阱里的两个冷原子、谱线强弱定核自旋、1929 年的氮分子、隔着银河系的两个电子 |
| `density-matrix` | 炉子里出来的银原子；记了路的电子 | 掺了两种来源的束、量子比特的退相干、吉布斯佯谬的中间值、薛定谔的猫 |
| `atoms` | 氖和钠只差一个电子；莫塞莱 1913 | 43 号元素、钠的第二电离能、碳原子的外层、铬和铜、没有自旋的世界 |
| `band-structure` | 铜和金刚石；硅和锗 | 硅升温十度、金属表面上的状态、金刚石透明、没有晶格也有能隙吗 |
| `bloch-electrons` | 锌的霍尔电压反了号；锶原子在光晶格里来回 | 半导体超晶格、晶体里的施主、石墨烯里没有质量的电子、金属为什么不来回振 |
| `quantum-statistics` | 氦-3 和氦-4；2007 年的氦原子扎堆 | 掺杂能级占了几成、氦-3 气的压强、狄拉克数格子、星光的扎堆 |
| `fermi-gas` | 铜里的电子冷到零开还在跑；电子只收六十分之一的热 | 钠、液态氦-3、金属有多硬、传导电子的磁化 |
| `bose-einstein-condensation` | 一百万个铷原子的磁阱；凝聚的比例 | 二十万个铷原子、电子偶素气体、液氦、两团凝聚体的条纹 |
| `white-dwarfs` | 天狼星伴星；重一点就小一点 | 铁做的白矮星、Ia 型超新星、中子星、1935 年的争论 |

**哪个结论归哪一节讲一次**（别处只引）：

| 结论 | 归哪一节 |
| --- | --- |
| $\sigma_A\sigma_B$的下限；对易就有共同的本征态；能不能换着测 | `generalized-uncertainty` |
| 动量的概率密度；分立和连续混在一起怎样写 | `momentum-space` |
| 一般的薛定谔方程、内积不变、平均值的变化率、守恒量、能量和时间 | `time-evolution` |
| $\hat U(t)=e^{-i\hat Ht/\hbar}$、它是酉的、海森伯运动方程 | `heisenberg-picture` |
| 平移、转动、宇称算符；对称给出守恒和简并 | `symmetries`（时间平移一句话指到 `heisenberg-picture`） |
| $j$、$m$的取值，升降的系数，轨道角动量只取整数 | `angular-momentum`；自旋只引 |
| 磁矩、g 因子、玻尔磁子 | `spin` |
| 转一圈变号、半角的物理后果、斜着的静磁场里翻转的概率 | `spin-precession` |
| 复合系统的状态空间和内积、$\hat A\otimes1$、两边一起测的概率、直积态和纠缠态的判据、只测其中一个、不能传信息 | `composite-systems` |
| $\hat{\vb S}_1\cdot\hat{\vb S}_2$、单态和三重态、$j$从哪取到哪 | `adding-angular-momenta` |
| 单态里两边读数的关联、局域隐变量、CHSH、记录器使条纹消失的式子 | `entanglement` |
| 部分迹、相干和退相干、冯·诺伊曼熵 | `density-matrix` |
| 对称化假设、占据数、泡利不相容、交换能 | `identical-particles` |
| 平均场、屏蔽、填充 | `atoms` |

**选择题的字母。** 每节第 2 题是多选题，5 个选项。量子力学已写 27 道是 A13 B12 C13 D12 E12，加上这 16 道变成 A21 B20 C19 D19 E19；热学 44 道是 A20 B20 C21 D20 E20，加上这 4 道变成 A22 B22 C21 D22 E22。稿子乙原来在 A20 B19 C19 D19 E19 的底上配了 14 道，配完是 A25 B25 C26 D26 E26；`composite-systems` 取 A、B，两份合起来正好各 26 次，乙的字母不用动。

| 节 | 正确 | 节 | 正确 | 节 | 正确 |
| --- | --- | --- | --- | --- | --- |
| `generalized-uncertainty` | B、D | `spin` | C、E | `atoms` | A、B |
| `momentum-space` | A、E | `spin-precession` | A、D | `band-structure` | C、D |
| `time-evolution` | C、D、E | `adding-angular-momenta` | B、C、E | `bloch-electrons` | A、B、E |
| `angular-momentum` | B、E | `entanglement` | A、C | `quantum-statistics` | B、E |
| `heisenberg-picture` | A、C | `density-matrix` | B、D | `fermi-gas` | A、D |
| `symmetries` | A、B、D | `identical-particles` | D、E | `bose-einstein-condensation` | A、B |
| `composite-systems` | A、B | | | `white-dwarfs` | D、E |

**题目的共同要求。** 思考题是给写稿的方向，小问的措辞写稿时定。凡是「已知」两个字标出来的，题干里照写。稿里标「情境」的每节都有 4 道以上，写稿时照严口径自己再数；`momentum-space` 第 3 题、`band-structure` 第 6 题、`bloch-electrons` 第 6 题、`white-dwarfs` 第 3 题最容易算不上，故事要写到读者得多想一步，不然另换。两团凝聚体的条纹用了两处：`momentum-space` 第 4 题只算间隔，`bose-einstein-condensation` 第 8 题只问相位，后一题写稿时回指前一题。

### 3.1 `generalized-uncertainty` 一般的不确定关系

- **问题**：2019 年起，LIGO 往干涉仪里送进一种特制的光。它把测量要用的那个量的起伏，压得比真空里的还小。代价是另一个量的起伏变大。为什么这笔账非付不可？
- **链**：有 `observables`、`measurement`、`oscillator-ladder`、`uncertainty-wave-packets`（加）、柯西-施瓦茨（`hermitian-unitary#def-complex-inner-product`）。没有 `free-particle`、角动量、自旋、傅里叶变换以外的光学；光的两个量$\hat X$、$\hat P$当已知给出（$\comm{\hat X}{\hat P}=i$，和谐振子的$\frac{\hat x}\ell$、$\frac{\ell\hat p}\hbar$一样，`observables` 第 7 题提过）。圆偏振也不在链上（光学 `polarization`、`jones-calculus` 都在链外，`measurement` 只讲了线偏振）：例 2 当场写明「圆偏振光的状态是$\frac1{\sqrt2}(\ket x\pm i\ket y)$」当已知。
- **主线**：
  1. $\sigma_A$是矢量$(\hat A-\expval A)\ket\psi$的长度（`observables#thm-determinate-state`）。两个量，就是两个矢量。
  2. 定理（`thm-generalized-uncertainty`）：$\hat A$、$\hat B$厄米，$\ket\psi$归一化，在两者的定义域里，那么$\sigma_A\sigma_B\ge\frac12\bigl\lvert\braket{\hat A\psi}{\hat B\psi}-\braket{\hat B\psi}{\hat A\psi}\bigr\rvert$。如果$\hat B\ket\psi$又在$\hat A$的定义域里，$\hat A\ket\psi$又在$\hat B$的定义域里，右边就是$\frac12\bigl\lvert\expval{\comm{\hat A}{\hat B}}\bigr\rvert$。证明短，写完：柯西-施瓦茨，再用$\lvert z\rvert\ge\lvert\Im z\rvert$。**先写不要第二个条件的那一式**，圆环才讲得清。罗伯逊（Howard Robertson）1929 年。
  3. $\hat x$、$\hat p$：右边是$\frac\hbar2$，和 `uncertainty-wave-packets#thm-uncertainty` 对上；两边的条件逐条比。取等号的条件$(\hat A-\expval A)\ket\psi=i\lambda(\hat B-\expval B)\ket\psi$（$\lambda$实数，设$\sigma_B\ne0$；$\sigma_B=0$时两边都是 0，也取等号，却写不成这样），代进去就是高斯波包，能归一化要$\lambda<0$。
  4. 边界情况，圆环（`observables` 例 1）：$\psi_n$里$\sigma_p=0$、$\sigma_x$有限。$\hat x\psi$在接头处不再首尾相接，不在$\hat p$的定义域里。右边实际是$\frac\hbar2\bigl\lvert1-C\lvert\psi(C)\rvert^2\bigr\rvert$，对$\psi_n$正好是 0。
  5. 下限一般随状态变，可以是 0。**别说「不对易就不能同时确定」**：两能级里$\ket1$对$\hat A$确定，$\hat B$不确定，下限照样是 0。不对易只说「不是每个状态都能展开成两者共同的本征态」。
  6. 定义（`def-compatible-observables`，相容）：$\hat A$、$\hat B$对易。定理（`thm-common-eigenbasis`）：有限维时，$\hat A$、$\hat B$对易，当且仅当有一组正交规范基，每个基矢同时是两者的本征态。证明写完：$\hat B$把$\hat A$的本征空间变到自己里面，在里面再用 `observables#thm-finite-eigenbasis`。无穷维：两者的本征态都够用、$\hat A$的每个本征空间都是有限维时，同样的证明管用；别的情形照物理的办法用（`free-particle` 那句话）。
  7. 定理（`thm-exchange-measurement`，兑现 `measurement:225`）：有限维、理想的测量。先测$A$、再测$B$、又测$A$，对每个初态、每种读数，第三次都和第一次一样，当且仅当$\hat A$、$\hat B$对易；这时「$A$得$a$、$B$得$b$」的概率和先后无关，等于在共同的本征空间上的投影的长度平方。
  8. 一个量的本征值有重复时，再加一个和它对易的量，把状态分开；加到每组读数只剩一个状态，叫作对易可观测量的完全集（`def-complete-set`）。以后用$n$、$l$、$m$三个数给状态编号就是这样，见角动量算符（旁白；`central-potentials` 不在链上）。
  9. 它说的是同一个状态的两个分布，不是「先测一个把另一个搅乱」（`uncertainty-wave-packets` 第 7 题分过，这里一句回指）。
- **例题**：
  - 例 1（压缩光）：压到真空的一半功率（约 3 分贝，LIGO 2019 年大致的水平）。证明$\psi_s\propto e^{-X^2/(2s^2)}$取等号，$\sigma_X=\frac s{\sqrt2}$、$\sigma_P=\frac1{s\sqrt2}$。$s^2=\frac12$，另一个量的功率至少加倍。白话：乘积的账付得一点不多，叫最小不确定态。
  - 例 2（圆偏振光）：$\hat A=\ket x\bra x-\ket y\bra y$，$\hat B$是对$\pm45^\circ$的，$\hat C$是左、右圆偏振的，$\comm{\hat A}{\hat B}=2i\hat C$。圆偏振光里$\sigma_A=\sigma_B=1$，正好取等号；$30^\circ$的线偏振光里，下限是 0，两个量却都不确定。白话：下限是 0，不等于确定。
- **图**：SVG：左，$X$—$P$平面上的圆（真空）和两个扁的椭圆，面积一样；右，两组轴重合与不重合的示意。
- **术语**：进表 `compatible-observables`、`generalized-uncertainty-relation`。「完全集」只加锚点；「本征空间」这里第二次当名词用，进表（锚点 `measurement#def-eigenspace`）。
- **题目**：
  1. 易：$\hat A=\begin{pmatrix}1&0\\0&-1\end{pmatrix}$、$\hat B=\begin{pmatrix}0&1\\1&0\end{pmatrix}$，状态正比于$\ket1+(1+i)\ket2$。由定理，$\sigma_A\sigma_B$至少是多少？$\frac23$（实际$0.703$）。
  2. 易，多选，选 B、D：A「$\hat A$、$\hat B$不对易，就没有哪个状态里两者都确定」；B「有限维，$\hat A$、$\hat B$对易，$a$没有重复，那么属于$a$的本征态也是$\hat B$的本征态」；C「有限维，$\hat A$、$\hat B$对易，$\hat A$的每个本征态都是$\hat B$的本征态」；D「有限维，$\comm{\hat A}{\hat B}$的平均在每个状态里都是 0，那么它们对易」；E「某个状态里下限是 0，那么两者至少有一个是确定的」。
  3. 中（情境）：2016 年实验室里做到 15 分贝的压缩：功率是真空的$10^{-1.5}$，另一个量按最省的算。接收机量的是$\hat X\cos\alpha+\hat P\sin\alpha$，$\alpha$偏了$1.0^\circ$，$X$、$P$的交叉项是 0（已知）。还剩多少分贝？$13.8$。偏$2^\circ$只剩$11.5$，写进解答。
  4. 中（情境）：小环里的电子，状态正比于$\psi_0+3\psi_1+\sqrt2\,\psi_{-1}$。先测动能，得到第一激发能级的概率是多少？接着测动量，得$+\frac hC$的概率是多少？$\left(\frac{11}{12},\frac9{11}\right)$；解答说倒过来测，两个读数一起出现的概率也是$\frac9{12}$。
  5. 难：圆环。推出第 4 步的式子；再用$\cos\frac{2\pi x}C$、$\sin\frac{2\pi x}C$代替$x$，证明$\sigma_{\sin}\,\sigma_p\ge\frac{\pi\hbar}C\lvert\expval{\cos}\rvert$，说明它在环上处处能用。
  6. 难（情境）：一团原子从阱里放开，过一会儿散开了，$\sigma_x\sigma_p$比$\frac\hbar2$大得多，可是照一下激光又能让它重新聚拢。多出来的那一份在哪里？薛定谔 1930 年的更强的不等式，多出$\frac12\expval{\hat A\hat B+\hat B\hat A}-\expval A\expval B$的平方。证明它；散开的一团是$\psi\propto e^{-(1-i\beta)x^2/(4\sigma^2)}$（已知），算两边，说明它取等号而第 2 步的不取。
  7. 思考（情境）：2012 年有实验用中子的自旋量出「误差乘扰动小于$\frac\hbar2$那样的界」，新闻标题说「海森伯错了」。这一节的定理被推翻了吗？它管的是什么，那个实验管的又是什么？
  8. 思考：为什么用乘积$\sigma_A\sigma_B$来写？两能级里证明第 1 题的$\hat A$、$\hat B$和$\hat C$满足$\sigma_A^2+\sigma_B^2+\sigma_C^2=2$，所以任两个的平方和不小于 1。它说出了乘积那一式没说的什么？
- **误区候选**：「把仪器做精，就能突破」；「能量、角动量都量得准，所以别的量也行」。
- **留给后面**：角动量三个分量的对易子；能量和时间（写一句「时间不是可观测量，这条不能照搬」，指到 `time-evolution`）。
- **篇幅风险**：中（95）。

### 3.2 `momentum-space` 动量表象

- **问题**：1981 年，弗林德斯大学的人用快电子把氢原子里的电子打出来，由飞出的两个电子倒推它原来的动量。攒出的分布，和 1s 波函数的傅里叶变换的平方一点不差。照片拍的是位置，动量的分布藏在同一个$\psi$的哪里？（年份和单位有八九成把握，写稿时照规矩括注。）
- **链**：有 `free-particle`、`uncertainty-wave-packets`、`fourier-inversion`（普朗歇尔）、`three-dimensional-box`（加）、`dirac-delta`（加）、球坐标。**没有** `oscillator-ladder`、`delta-potential`、氢原子两节：1s 的$\psi=\frac1{\sqrt{\pi a^3}}e^{-r/a}$当已知写出、链过去。
- **主线**：
  1. 定义（`def-momentum-wave-function`）：$\phi(p)=\frac1{\sqrt{2\pi\hbar}}\int\psi(x)e^{-ipx/\hbar}\dd x=\frac1{\sqrt\hbar}\tilde\psi\bigl(\frac p\hbar\bigr)$。为什么换成$p$：$\lvert\phi\rvert^2$的单位是「每单位动量」。$\psi$只平方可积时，按$[-L,L]$上积分的长度极限来理解。凡是「内积在两边相等」的话，先对够好的$\psi$证，再说怎样推到补全的空间（`hilbert-space` 审查留的）。
  2. 假设（`def-momentum-born-rule`）：测动量落在$[p_1,p_2]$的概率是$\int_{p_1}^{p_2}\lvert\phi\rvert^2\dd p$，对每个归一化的$\psi$，有跳跃的也算。兑现 `uncertainty-wave-packets:81`。为什么这样假设：（甲）够好的$\psi$，它给出的平均、平方平均正是原来的（`#thm-wavenumber-distribution`）；（乙）下一条定理。
  3. 定理（`thm-time-of-flight`）：满足 `free-particle#thm-free-solution` 的条件，$t\to+\infty$时，$\frac{mx}t$落在$[p_1,p_2]$的概率趋于$\int_{p_1}^{p_2}\lvert\phi\rvert^2\dd p$。证明思路：精确地有$\Psi(x,t)=\sqrt{\frac m{it}}e^{imx^2/(2\hbar t)}\frac1{\sqrt{2\pi\hbar}}\int\psi(y)e^{imy^2/(2\hbar t)}e^{-imxy/(\hbar t)}\dd y$，$t$大时积分号里的$e^{imy^2/(2\hbar t)}\to1$。所以「飞得很远再看」就是测动量，兑现 `measurement:182`。写明：它只用玻恩规则和薛定谔方程，没有用第 2 步。
  4. 定理（`thm-momentum-space-operators`）：$\psi$够光滑、降得够快时，$\hat p\psi$对应$p\,\phi$，$\hat x\psi$对应$i\hbar\dv\phi p$。于是$\expval x=\int\phi^*\,i\hbar\dv\phi p\,\dd p$，势能是多项式时方程也能在动量里写。
  5. $\ket p$、$\ket x$（`def-delta-normalization`，$\delta$函数归一化）：$\braket xp=\frac1{\sqrt{2\pi\hbar}}e^{ipx/\hbar}$，$\braket p{p'}=\delta(p-p')$，$\int\ket p\bra p\,\dd p=1$，$\braket x{x'}=\delta(x-x')$。老实说清：它们不在希尔伯特空间里，不描述状态；这几个式子只在两边和够好的$\psi$作内积、再积分时才有意思，准确的内容就是反演公式和普朗歇尔定理。不引 `hilbert-space#def-completeness-relation`，那条只管排成一列的基。兑现 `hilbert-space:160`、`observables:273`。
  6. 分立和连续混在一起（`def-mixed-expansion`，兑现 `measurement` 第「位置这类连续的读数」块）：$\ket\psi=\sum_nc_n\ket n+\int c(E)\ket E\,\dd E$，$\sum\lvert c_n\rvert^2+\int\lvert c(E)\rvert^2\dd E=1$；读数落在一段里，测后状态把这一段以外的剪掉、再归一化（和 `measurement` 位置那一段同一个办法，当假设写）。
  7. 相位不能丢：$\lvert\psi\rvert^2$和$\lvert\phi\rvert^2$各少一半消息。
- **例题**：
  - 例 1（$\delta$势里的电子）：$\psi=\sqrt\kappa\,e^{-\kappa\lvert x\rvert}$（已知）。$\lvert\phi\rvert^2=\frac{2\hbar^3\kappa^3}{\pi(p^2+\hbar^2\kappa^2)^2}$，动量的大小不超过$\hbar\kappa$的概率是$\frac12+\frac1\pi\approx0.818$。尖角使$\lvert\phi\rvert^2$在远处只按$p^{-4}$降，$\expval{p^2}$还有，$\expval{p^4}$就没有了。
  - 例 2（氢原子 1s）：三维$\phi(\vb p)=\frac1{(2\pi\hbar)^{3/2}}\iiint\psi e^{-i\vb p\cdot\vb r/\hbar}\dd^3r$，先对方向积分。$q=\frac{pa}\hbar$，大小的分布是$\frac{32}\pi\frac{q^2}{(1+q^2)^4}$，最可能的$q=\frac1{\sqrt3}\approx0.577$，平均$\frac8{3\pi}\approx0.849$。白话：玻尔说动量总是$\frac\hbar a$，其实多数时候比它小，偶尔大得多。
- **图**：`function-plot`：左$\lvert\psi\rvert^2$、右$\lvert\phi\rvert^2$（高斯型，滑块$\sigma$），看一个窄一个宽；SVG：放开以后的一团，早、晚两刻，标$\frac{mx}t$的刻度。
- **术语**：进表 `momentum-space-wave-function`、`delta-function-normalization`。
- **题目**：
  1. 易（情境）：原子在宽$a$的盒形光阱的基态，光墙突然全撤掉。$p=0$处动量的概率密度是多少$\frac a\hbar$？$\frac4{\pi^3}\approx0.129$。
  2. 易，多选，选 A、E：A「$\psi$乘常数相位，$\lvert\phi\rvert^2$不变」；B「把$\psi$整个挪一段，$\phi$不变」；C「$\lvert\psi\rvert^2$相同，$\lvert\phi\rvert^2$就相同」；D「处在$\ket p$的粒子，$\sigma_x=0$」；E「$\psi$取实数值，$\lvert\phi(p)\rvert^2=\lvert\phi(-p)\rvert^2$」。
  3. 中（情境）：开头那个实验里，有多大比例的氢原子，电子原来的动量超过玻尔说的$\frac\hbar a$的两倍？$0.0337$（要会做$\int\frac{q^2}{(1+q^2)^4}\dd q$，或在题干里给出原函数；写稿时补 7 位）。
  4. 中（情境）：1997 年有人把两团钠凝聚体隔开放着，同时放开，飞$40\,\mathrm{ms}$以后重叠处出现间隔$15\,\mu\mathrm m$的条纹。照第 3 步，两团原来相距多少$\mu\mathrm m$？$\frac{ht}{m\Delta}\approx46.3$（$m=3.818\times10^{-26}\,\mathrm{kg}$）。
  5. 难：证明第 4 步两条，写明分部积分要什么；再证$\int\lvert\phi\rvert^2\dd p=1$可以由例 1 直接验。
  6. 难：匀强力场$V=-Fx$。在动量里解薛定谔方程，证明$\lvert\phi(p,t)\rvert^2=\lvert\phi(p-Ft,0)\rvert^2$：整个分布平移，一点不变形。用经典的话说说为什么。
  7. 思考（情境）：1933 年泡利问：知道位置的分布，也知道动量的分布，状态定下来了吗？拿$\psi_\pm\propto e^{-(1\pm i\beta)x^2}$验证两种分布都相同。它们在以后哪一刻显出差别？
  8. 思考：长$L$的盒子里（周期性边界），动量一格一格，间隔$\frac hL$。让$L\to\infty$，求和怎样变成积分，$\delta_{pp'}$怎样变成$\delta(p-p')$？「每$h$一个状态」是什么意思？平面波「密度处处一样」在这里是什么意思？
- **误区候选**：「$\lvert\phi\rvert^2$是另一个波，和$\psi$各描述粒子的一面」；「$\ket x$是位置确定的状态」。
- **篇幅风险**：中（100）。第 3 步的证明写思路。

### 3.3 `time-evolution` 时间演化与守恒量

- **问题**：老式显像管的工程师设计电子的路线，用的是牛顿第二定律，从没解过薛定谔方程。电子是波，为什么这样算也对？
- **链**：有 `generalized-uncertainty`（所以有 `uncertainty-wave-packets`）、`momentum-operator`、`infinite-well`。没有 `free-particle`、`three-dimensional-box`、角动量、`matrix-exponential`。
- **主线**：
  1. 假设（`def-general-schrodinger`）：系统的状态满足$i\hbar\dv{}t\ket\psi=\hat H\ket\psi$，$\hat H$厄米，可以含时间。前面的波函数是特例；没有$x$的系统（两能级）也照这条。
  2. 定理（`thm-inner-product-preserved`）：两个解的内积不随时间变。一行：$\hat H$从一边挪到另一边。兑现 `measurement`「两个状态分不分得清」里「一般的证明这里不给」。
  3. 定理（`thm-expectation-rate`）：$\dv{}t\expval Q=\frac i\hbar\bigl(\braket{\hat H\psi}{\hat Q\psi}-\braket{\hat Q\psi}{\hat H\psi}\bigr)+\expval{\pdv{\hat Q}t}$。$\hat Q\ket\psi$又在$\hat H$的定义域里、$\hat H\ket\psi$又在$\hat Q$的定义域里时，前一项是$\frac i\hbar\expval{\comm{\hat H}{\hat Q}}$。有限维是定理；无穷维要能逐项求导，照物理的办法用，写明。
  4. 边界情况：无限深方势阱里形式上$\comm{\hat H}{\hat p}=0$，$\expval p$却会变。$\hat p\psi$在墙上不是 0，不在$\hat H$的定义域里；多出的正是墙的推力（`infinite-well` 第 8 题）。
  5. 定义（`def-conserved-quantity`，守恒量）：$\hat Q$不显含时间，和$\hat H$对易。定理（`thm-conserved-distribution`）：这时不论什么状态，平均、标准差、每个读数的概率都不随时间变。取$\hat Q=\hat H$：能量守恒。**分清**：某个状态里$\expval Q$碰巧不变，不等于守恒（定态里什么都不变）。
  6. 定理（`thm-ehrenfest`，埃伦费斯特定理）：$\dv{}t\expval x=\frac{\expval p}m$，$\dv{}t\expval p=-\expval{V'}$。前一式 `momentum-operator#thm-mean-velocity` 推过，这里用对易子一行得到、不重证；后一式是新的。埃伦费斯特 1927 年。
  7. 它不是牛顿定律：右边是$\expval{V'(x)}$，不是$V'(\expval x)$。势能至多二次时两者相等，中心严格走经典的路线。一般地两者约差$\frac12V'''\sigma_x^2$，波包比势能变化的尺度窄得多才略得去；波包散宽以后就不行。回答开头。
  8. 定理（`thm-energy-time`）：$\hat Q$不显含时间，此刻$\dv{\expval Q}t\ne0$。$\tau_Q=\sigma_Q\big/\bigl\lvert\dv{\expval Q}t\bigr\rvert$是$\expval Q$挪动一个标准差要的时间，$\sigma_H\tau_Q\ge\frac\hbar2$。说清：$t$不是可观测量，没有「时间的标准差」；它**没有说**能量可以借一会儿。寿命$\tau$和谱线宽$\frac\hbar\tau$是同一类的事，跃迁那几节讲。
- **例题**：
  - 例 1（显像管）：10 keV 的电子，匀强偏转场里$V'''=0$，严格合牛顿；聚焦的边缘场在约$1\,\mathrm{cm}$里变，波包宽取$1\,\mu\mathrm m$，力差约$10^{-8}$倍。白话：工程师没有错，是因为束够细。
  - 例 2（阿秒脉冲）：2017 年做到 43 阿秒（按强度的半高全宽，约合标准差$18.3$阿秒）。脉冲经过一处的快慢就是$\tau_Q$，光子能量的标准差至少$18.0\,\mathrm{eV}$，半高全宽约$42\,\mathrm{eV}$。白话：可见光一个光子才两三个电子伏，装不下这样的散布，所以这样短的脉冲只能是极紫外或更短的光。写明把定理用到光上当已知。
- **图**：`function-plot`：势能$V=x^2+\beta x^4$（滑块$\beta$、中心、宽度），标$V'(\expval x)$和高斯型波包的$\expval{V'}$；SVG：两个能级叠加时$\expval Q$来回晃，标出$\tau_Q$。
- **术语**：进表 `conserved-quantity`、`ehrenfest-theorem`、`energy-time-uncertainty`。
- **题目**：
  1. 易：两能级，$E_1-E_2=2.00\,\mu\mathrm{eV}$，$\hat Q=\begin{pmatrix}0&1\\1&0\end{pmatrix}$，此刻状态是$\frac1{\sqrt2}(\ket1+i\ket2)$。$\dv{\expval Q}t$是多少（以$10^9\,\mathrm{s^{-1}}$为单位）？$-3.04$。
  2. 易，多选，选 C、D、E：A「$\expval Q$在某个状态里一直不变，那么$\hat Q$和$\hat H$对易」；B「总有$m\dv{^2}{t^2}\expval x=-V'(\expval x)$」；C「$\hat H$、$\hat Q$都不含时间，两者对易，每个读数的概率不变」；D「有限维，$\hat H$不含时间，$\sigma_H$不变」；E「$V$是$x$的二次式，$\expval x$和经典质点走得一样」。
  3. 中（情境）：有的离子阱中心很平，$V=\beta x^4$。波包是高斯型，$\expval x=2.00$、$\sigma_x=0.600$（微米）。$-\expval{V'}$是$-V'(\expval x)$的几倍？$1+\frac{3\sigma^2}{x_0^2}=1.27$。
  4. 中（情境）：中子在镜面上弹跳，基态能量$1.41\,\mathrm{peV}$。由$\dv{}t\expval{\hat z\hat p+\hat p\hat z}=0$推出$2\expval K=\expval{zV'}$，求平均高度，以$\mu\mathrm m$为单位。$\frac{2E}{3mg}\approx9.17$（取$m=1.675\times10^{-27}\,\mathrm{kg}$、$g=9.80$）。解答说墙在$z=0$处为什么不坏事：$z$这个因子在墙上是 0。
  5. 难：把第 7 步的误差写成不等式：$V'''$的大小处处不超过$M$时，差不超过$\frac M2\sigma_x^2$。再用于起伏的势能$V=V_0\cos qx$（$M=V_0q^3$）：波包比$\frac1q$窄多少，差才在百分之一以内。四次项$\beta x^4$的$V'''=24\beta x$没有上界，**不能套这个不等式**，要直接展开，差是$4\beta\bigl(3\expval x\sigma_x^2+\expval{(x-\expval x)^3}\bigr)$。
  6. 难（情境，曼德尔施塔姆-塔姆 1945）：取$\hat Q=\ket{\psi(0)}\bra{\psi(0)}$，证明$\lvert\braket{\psi(0)}{\psi(t)}\rvert^2\ge\cos^2\frac{\sigma_Ht}\hbar$（$\sigma_Ht\le\frac{\pi\hbar}2$），所以翻到正交的状态至少要$\frac{\pi\hbar}{2\sigma_H}$。两个相差$5\,\mathrm{GHz}$的能级各半叠加，最快约$0.1\,\mathrm{ns}$，说明它取等号。
  7. 思考（情境）：1935 年汤川由核力的距离约$2\,\mathrm{fm}$估出一种新粒子的质量约$100\,\mathrm{MeV}$，常这样讲：「向真空借能量$\Delta E$，在$\frac\hbar{\Delta E}$以内还。」照第 5 步，能量的分布变过没有？这个讲法算出的数为什么还对？
  8. 思考（情境）：土卫七翻滚得乱，初始的小差别约每一百天放大到$e$倍（已知）。照薛定谔方程，它的朝向从最窄的散布涨到满圈要多久？（$\ln10^{58}\approx134$，几十年，倍数随估法变，写量级。）为什么从来没见过它「同时朝各个方向」？（方向：被阳光和尘埃不停地「看」。数取自祖雷克等人的估计，暂找不到来源。）
- **误区候选**：「$\Delta E\Delta t\ge\frac\hbar2$说能量守恒可以破坏一小会儿」；「守恒量就是有确定值的量」。
- **留给后面**：$e^{-i\hat Ht/\hbar}$；守恒量从对称性来；寿命和谱线宽。
- **篇幅风险**：中（95）。

### 3.4 `angular-momentum` 角动量算符

- **问题**：氢原子里$m=l$的状态，角动量在$z$轴上的分量已经最大。照理说它整个指着$z$轴了。可是算出来，角动量的大小总比这个分量还大一截。为什么它从来不肯完全指向一个方向？
- **链**：有 `central-potentials`、`spherical-harmonics`、`three-dimensional-box#def-momentum-3d`、`oscillator-ladder`、`generalized-uncertainty`、牛顿力学 `angular-momentum`、`cross-product`。没有氢原子两节、`time-evolution`（同一波）、转动算符，**也没有转动惯量**（牛顿力学 `fixed-axis-rotation`、`rotation-law`、`rotational-energy` 都在链外；下面 `spin` 也一样）。例 2 因此直接用离心项，不出现$I$；第 4 题要用，就在题干里写明当已知。
- **主线**：
  1. 定义（`def-angular-momentum-operator`）：$\hat{\vb L}=\hat{\vb r}\times\hat{\vb p}$，$\hat L_z=\hat x\hat p_y-\hat y\hat p_x$等。相乘的两个因子方向不同，对易，次序不成问题，所以是厄米的。
  2. 定理（`thm-angular-commutators`）：$\comm{\hat L_x}{\hat L_y}=i\hbar\hat L_z$，轮换；$\comm{\hat L^2}{\hat L_z}=0$。**由$\comm{\hat x}{\hat p}=i\hbar$推**，算一个，其余轮换。旁白：空间的转动不能随便换次序，也推得出同样的式子，见对称性那一节。
  3. 三个分量两两不相容：$\sigma_{L_x}\sigma_{L_y}\ge\frac\hbar2\lvert\expval{L_z}\rvert$。边界情况：$l=0$的状态三个都是 0。回答开头的一半：真要全指着$z$轴，$L_x$、$L_y$就都确定是 0，除非$L_z$也是 0，否则不许。
  4. 定义（`def-general-angular-momentum`）：三个厄米算符$\hat J_x$、$\hat J_y$、$\hat J_z$满足同样的对易关系，就说它们是一组角动量算符。后面只用对易关系，自旋和合成都套得上。$\hat J_\pm=\hat J_x\pm i\hat J_y$，$\comm{\hat J_z}{\hat J_\pm}=\pm\hbar\hat J_\pm$，$\comm{\hat J^2}{\hat J_\pm}=0$，$\hat J_\mp\hat J_\pm=\hat J^2-\hat J_z^2\mp\hbar\hat J_z$。
  5. 定理（`thm-angular-spectrum`）：设$\ket\psi$归一化，同时满足$\hat J^2\ket\psi=\lambda\hbar^2\ket\psi$、$\hat J_z\ket\psi=m\hbar\ket\psi$，又设$\hat J_\pm$能反复作用在它上面，结果仍在空间里。那么$\lambda=j(j+1)$，$2j$是非负整数，$m$是$-j,-j+1,\dots,j$中的一个，由$\ket\psi$升降能得到全部$2j+1$个。证明写完。**「梯子为什么有头」分三小步**：（a）$\lVert\hat J_\pm\ket\psi\rVert^2=\hbar^2(\lambda-m^2\mp m)$不能是负数；（b）所以$m$越升越高时，这个数迟早变负，只能在变负以前正好得到零矢量；（c）得零的那一级满足$\lambda=m_{\max}(m_{\max}+1)$，另一头$\lambda=m_{\min}(m_{\min}-1)$，$m_{\max}-m_{\min}$是整数。不许先假定「存在最高的态」。边界情况：定理没有说每个$j$都真的出现。
  6. 定理（`thm-angular-ladder-coefficients`）：$\hat J_\pm\ket{j,m}=\hbar\sqrt{j(j+1)-m(m\pm1)}\,\ket{j,m\pm1}$，相位取得使系数为正。
  7. 定理（`thm-orbital-angular-momentum`）：球坐标里$\hat L_z=-i\hbar\pdv{}\varphi$，$\hat L^2=-\hbar^2\Delta_S$，所以$Y_l^m$是共同的本征函数，本征值$l(l+1)\hbar^2$、$m\hbar$（`spherical-harmonics#thm-sh-eigen`）。$\hat L_\pm=\hbar e^{\pm i\varphi}\bigl(\pm\pdv{}\theta+i\frac{\cos\theta}{\sin\theta}\pdv{}\varphi\bigr)$，作用在$Y_l^m$上，系数正好是第 6 步的正号：康登-肖特利相位就是这样约定的，拿$Y_1^0\to Y_1^1$验一次。
  8. 轨道角动量只有整数：绕$z$轴一圈回到同一点，波函数要接上。半整数代数上许可，这里出不来，自旋里才有。
  9. 兑现：离心项就是$\frac{\hat L^2}{2\mu r^2}$（`central-potentials#def-radial-equation`）；$n,l,m$是$\hat H$、$\hat L^2$、$\hat L_z$的编号。
  10. 和玻尔 1913 年「圆轨道的$L=n\hbar$」不是一回事：基态$l=0$。「角动量的量子化」说第 5 步的结论，不当玻尔量子化条件的别名（TODO）。
- **例题**：
  - 例 1（$p_x$轨道）：$\frac xrR(r)$里测$L_z$，得$\pm\hbar$各一半、得不到 0；测$L_x$，一定是 0。白话：图上沿$x$轴的两瓣，不是「绕着$x$轴转」。
  - 例 2（木星上的氢分子）：两个原子核相距$r_0$不变，当刚性转子：离心项里$r$固定在$r_0$，$E=\frac{\hbar^2l(l+1)}{2\mu r_0^2}$，$\mu$是两核的约化质量。木星的红外光谱里有$28.22\,\mu\mathrm m$（$l=2\to0$）和$17.03\,\mu\mathrm m$（$3\to1$）。由前一条求两核的距离：$0.0753\,\mathrm{nm}$（光谱学的平均值约$0.075$）。预言两条的频率比$\frac53$，实测$1.657$：转得快，键被拉长一点。为什么每次变 2，这里当已知。
- **图**：SVG：$l=2$的五个圆锥，长$\sqrt6$、高$-2$到$2$，图注写明锥只表示「$L_z$确定、$L_x$和$L_y$铺开」，不是在转；另一幅梯子，标系数。
- **术语**：进表 `angular-momentum-operator`。「升降算符」这个 id 只管谐振子，这里写「角动量的升降算符」只加锚点（`def-angular-ladder`，放第 4 步）；「刚性转子」只加锚点。
- **题目**：
  1. 易（情境）：阿罗什小组的「圆形」里德伯态，$l=m=49$。角动量和$z$轴至少夹几度（用$\cos\alpha=\frac m{\sqrt{l(l+1)}}$）？$8.13$。
  2. 易，多选，选 B、E：A「$\hat L_x$、$\hat L_z$没有共同的本征态」；B「$l\ge1$时，$L_z$的最大读数小于$\sqrt{l(l+1)}\,\hbar$」；C「$m=0$，角动量就是 0」；D「测得$L_z=\hbar$以后测$L_x$，一定得 0」；E「$\hat L_+$作用以后不是零矢量时，$\hat L^2$的本征值不变」。
  3. 中：处在$Y_1^1$的状态，测$L_x$得$\hbar$、0、$-\hbar$的概率依次是多少？$\bigl(\frac14,\frac12,\frac14\bigr)$。
  4. 中（情境）：铀-238 的核是长的，会转。第一激发态$l=2$，$44.9\,\mathrm{keV}$。当作刚性转子，$l=4$的能级在多少 keV？$150$（实测$148$）。再和半径$1.2A^{1/3}\,\mathrm{fm}$的均匀硬球比，转动惯量是它的几成？$0.530$（$M=238\,\mathrm u$）。题干写明当已知、链到牛顿力学 `rotation-law`：转动的能量是$\frac{L^2}{2I}$，$I$叫转动惯量，均匀球绕过中心的轴是$\frac25MR^2$。说明核不是整块在转。
  5. 难：（1）由$[\hat x,\hat p]$推$\comm{\hat L_y}{\hat L_z}$；（2）证明$\comm{\hat L_z}{\hat x}=i\hbar\hat y$、$\comm{\hat L_z}{\hat r^2}=\comm{\hat L_z}{\hat p^2}=0$；（3）$\ket{l,m}$里$\expval{L_x}=0$，$\expval{L_x^2}=\frac{\hbar^2}2[l(l+1)-m^2]$。
  6. 难：硬要$l=\frac12$：取$f=\sqrt{\sin\theta}\,e^{i\varphi/2}$，验证$\hat L_+f=0$；再算$\hat L_-f$、$\hat L_-^2f$，说明梯子在下头没有停住（$\hat L_-^2f\propto(\sin\theta)^{-3/2}$，不是 0，也不能归一化）。所以$l=\frac12$出不来，不必只靠「单值」这句话。只证了$\frac12$，别的半整数写「同样算得出来，这里不证」。
  7. 思考（情境）：教科书常画「矢量模型」：长$\sqrt{l(l+1)}$的箭头沿圆锥匀速绕$z$轴转。哪些话对，哪些错？$l$很大时呢？
  8. 思考（情境）：1998 年有人把 OCS 分子放进液氦的小滴，它的谱线仍旧一条条分得清，说明在液体里自由地转；间隔却只有真空里的约三分之一。放进液态氦-3 的滴里，谱线就糊成一片。（1）间隔说明什么？（2）能级分立要求什么？（3）这能说明氦-4 的什么性质？（数据暂找不到来源。）
- **误区候选**：「$l=0$就是电子不动」（`central-potentials` 已驳，换成「$l=0$的状态没有角动量，所以电子沿直线穿过原子核来回」）；「量$L_z$会让角动量转到$z$轴上」。
- **篇幅风险**：偏高（115）。超过 120 先把第 9、10 步压成两句，不删例题。

### 3.5 `heisenberg-picture` 薛定谔绘景与海森伯绘景

- **问题**：同一个实验，一本书说状态在变、算符不动，另一本书说状态不动、算符在变。两本书算出的每一个数都一样。到底是什么在变？
- **链**：有 `time-evolution`、`matrix-exponential`、`oscillator-ladder`、`observables` 第 8 题。没有 `free-particle`、`angular-momentum`、`symmetries`。
- **主线**：
  1. 定义（`def-time-evolution-operator`）：$\hat H$不含时间，$\hat U(t)=e^{-i\hat Ht/\hbar}$。有限维照 `matrix-exponential#def-matrix-exponential`；无穷维、本征态够用时，规定$\hat U(t)=\sum_ne^{-iE_nt/\hbar}\ket n\bra n$，和前面各节展开的办法是一回事（不把指数级数作用到任意的$\ket\psi$上）。
  2. 定理（`thm-evolution-unitary`）：$(e^A)^\dagger=e^{A^\dagger}$，逐项取共轭转置（TODO 要交代的一句）；所以$\hat U^\dagger=\hat U(-t)=\hat U^{-1}$，$\hat U$是酉的。$\hat U(t+s)=\hat U(t)\hat U(s)$。$\dagger$第一次出现：就是线性代数的共轭转置，那里用别的记号（正文别写 `\HT`，见第 4.3 节第 3 条），规定$\braket{\hat A^\dagger\phi}\psi=\braket\phi{\hat A\psi}$。
  3. 定义（`def-heisenberg-picture`）：$\hat A_{\mathrm H}(t)=\hat U^\dagger\hat A\hat U$，状态停在$\ket{\psi(0)}$。原来的叫薛定谔绘景（`def-schrodinger-picture`）。定理（`thm-pictures-agree`）：每个平均、每个读数的概率都一样；本征值不变，本征态变成$\hat U^\dagger\ket a$。
  4. 定理（`thm-heisenberg-equation`）：$\dv{\hat A_{\mathrm H}}t=\frac i\hbar\comm{\hat H}{\hat A_{\mathrm H}}+\bigl(\pdv{\hat A}t\bigr)_{\mathrm H}$。有限维证明写完。$(\hat A\hat B)_{\mathrm H}=\hat A_{\mathrm H}\hat B_{\mathrm H}$，所以同一时刻的对易子不变：$\comm{\hat x_{\mathrm H}(t)}{\hat p_{\mathrm H}(t)}=i\hbar$。**不同时刻的一般不对易**。
  5. 解三个例子：自由粒子$\hat x_{\mathrm H}(t)=\hat x+\frac{\hat pt}m$，恒力，谐振子$\hat x_{\mathrm H}=\hat x\cos\omega t+\frac{\hat p}{m\omega}\sin\omega t$。样子和牛顿的一样，字母的意思不同：是算符，带着$\hbar$。势能高于二次时，方程里出现$\hat x_{\mathrm H}^3$这样的项，一般没有现成的解。
  6. 和矩阵力学：$\bigl(\hat x_{\mathrm H}\bigr)_{mn}=x_{mn}e^{i(E_m-E_n)t/\hbar}$，正是 1925 年那张转动的表（`observables` 第 8 题，回指不重推）。
  7. $\hat H$含时间时，$\hat U$一般不是一个指数；各时刻的$\hat H$两两对易时才能写$e^{-\frac i\hbar\int\hat H\dd t}$。相互作用绘景一句话，归稿子乙。经典的对照：泊松括号，旁白链分析力学 `poisson-brackets`。
- **例题**：
  - 例 1（松开一半的离子阱）：离子在角频率$\omega_1$的基态，阱突然换成$\omega_2$。$\sigma_x^2(t)=\sigma_0^2\bigl(\cos^2\omega_2t+\frac{\omega_1^2}{\omega_2^2}\sin^2\omega_2t\bigr)$：中心不动，宽度一胀一缩，每半个周期复原。白话：不必展开成无穷多个定态，两行就算完。
  - 例 2（标准量子极限）：$\comm{\hat x_{\mathrm H}(0)}{\hat x_{\mathrm H}(t)}=\frac{i\hbar t}m$，所以$\sigma_x(0)\sigma_x(t)\ge\frac{\hbar t}{2m}$。LIGO 的镜子$40\,\mathrm{kg}$，$t$取$10\,\mathrm{ms}$，两次位置都要准，每次至多准到约$1.1\times10^{-19}\,\mathrm m$。写明把镜子当自由的、用两次位置来比，是最简单的一种估法。
- **图**：SVG：左右两幅箭头和坐标轴：左边轴不动箭头转，右边箭头不动轴倒着转，夹角每刻相同；`function-plot`：例 1 的$\sigma_x(t)$，滑块$\frac{\omega_2}{\omega_1}$。
- **术语**：进表 `time-evolution-operator`、`heisenberg-picture`、`schrodinger-picture`、`heisenberg-equation`。
- **题目**：
  1. 易：两能级，$\hat H$的本征值是$\pm\frac12\hbar\omega$（$\ket1$的高），$\hat A$的矩阵元$A_{12}=2$。$\omega t=\frac\pi3$时，$\bigl(\hat A_{\mathrm H}\bigr)_{12}$的实部是多少？$1$（exact）。
  2. 易，多选，选 A、C：A「两种绘景里每个读数的概率相同」；B「$\hat A$不显含时间，$\hat A_{\mathrm H}(t)$的本征值随时间变」；C「每一时刻$\comm{\hat x_{\mathrm H}(t)}{\hat p_{\mathrm H}(t)}=i\hbar$」；D「$\comm{\hat x_{\mathrm H}(0)}{\hat x_{\mathrm H}(t)}$总是 0」；E「对任何势能，$\expval{\hat x_{\mathrm H}(t)}$都和经典质点的位置一样」。
  3. 中（情境）：2015 年上天的 LISA 探路者，舱里浮着$1.93\,\mathrm{kg}$的金铂方块。相隔$1000\,\mathrm s$两次量位置，两次的标准差一样大时至少是多少（以$10^{-16}\,\mathrm m$为单位）？$1.65$。
  4. 中（情境）：铷-87 原子在光晶格的一格里，当作$30.0\,\mathrm{kHz}$的谐振子，处在基态。激光突然减弱，深度剩$\frac19$，频率剩$\frac13$。以后位置的标准差最大是多少 nm？$132$。
  5. 难：（1）证明第 2 步；（2）$\hat A$、$\hat B$在薛定谔绘景里对易，在海森伯绘景里同一时刻也对易；（3）证明守恒量$\hat Q_{\mathrm H}(t)=\hat Q$，和 `time-evolution#thm-conserved-distribution` 对上。
  6. 难：$e^{\hat A}\hat Be^{-\hat A}=\hat B+\comm{\hat A}{\hat B}+\frac1{2!}\comm{\hat A}{\comm{\hat A}{\hat B}}+\cdots$（有限维）。证明它，用它形式地得出自由粒子、谐振子的$\hat x_{\mathrm H}(t)$。
  7. 思考（情境）：真实的离子阱，势能不严格是抛物线。海森伯方程和牛顿方程长得一样，那么「量子力学就是经典力学加上对易子」吗？取$V=\beta x^4$，写出$\hat x_{\mathrm H}$、$\hat p_{\mathrm H}$的方程，取平均，哪一步回不到经典？
  8. 思考（情境）：20 世纪 70 年代布拉金斯基等人发现例 2 的极限绕得过去：别量位置，量动量。用对易子说明自由粒子的动量可以反复量而不被自己打乱；谐振子里哪一个量也是这样？为什么这不违反不确定关系？
- **误区候选**：「海森伯绘景里状态不变，所以什么也没有发生」；「$\hat x_{\mathrm H}(t)$就是$t$时刻粒子的位置」。
- **篇幅风险**：低（85）。

### 3.6 `symmetries` 对称性与守恒量

- **问题**：把整套实验搬到隔壁房间，结果一样。这话听着像废话。可是由它就推得出动量守恒。凭什么？
- **链**：有 `time-evolution`、`angular-momentum`、`parity-and-nodes`（加）、`three-dimensional-box`、`observables` 例 1。没有氢原子两节（`hydrogen-energy-levels`、`hydrogen-wavefunctions`）、`heisenberg-picture`（同一波）、自旋、群。
- **主线**：
  1. 定义（`def-translation-operator`）：$(\hat T(a)\psi)(x)=\psi(x-a)$，把状态往右挪$a$。它保持内积，$\hat T(a)\hat T(b)=\hat T(a+b)$。定理（`thm-momentum-generates`）：$\psi$够光滑时$i\hbar\pdv{}a\hat T(a)\psi=\hat p\,\hat T(a)\psi$，所以写成$\hat T(a)=e^{-ia\hat p/\hbar}$；在动量的本征函数上，它就是乘$e^{-iap/\hbar}$（圆环上是真的本征态，这一句完全严格）。说动量是平移的生成元（`def-generator`）。
  2. 定义（`def-rotation-operator`）：绕$z$轴转$\alpha$，$\hat R_z(\alpha)=e^{-i\alpha\hat L_z/\hbar}$；在$Y_l^m$上乘$e^{-im\alpha}$。绕两根不同的轴转，次序要紧；小角度算到二阶，差的正是绕第三根轴转一点，由此又得$\comm{\hat L_x}{\hat L_y}=i\hbar\hat L_z$（角动量那一节许诺的第二条路，证明思路，算在第 5 题）。
  3. 定义（`def-parity-operator`）：$(\hat\Pi\psi)(\vb r)=\psi(-\vb r)$。既厄米又酉，本征值只有$\pm1$；三维里$Y_l^m$的宇称是$(-1)^l$。和 `parity-and-nodes#def-parity` 对上。$\hat\Pi\hat{\vb r}\hat\Pi=-\hat{\vb r}$、$\hat\Pi\hat{\vb L}\hat\Pi=\hat{\vb L}$：角动量不变号。
  4. 定义（`def-symmetry`）：酉算符$\hat U$和$\hat H$对易，就说$\hat U$是系统的一种对称性。意思：先挪再等，和先等再挪，得到同一个状态。旁白：保持$\lvert\braket\phi\psi\rvert^2$的变换也可以是反酉的，时间反演就是，这里不讲。
  5. 定理（`thm-symmetry-conservation`）：$\hat G$厄米，$e^{-is\hat G/\hbar}$对每个$s$都和$\hat H$对易，当且仅当$\hat G$和$\hat H$对易，也就是$G$守恒（有限维证；一般的照物理的办法用）。列表：平移—动量，绕$z$轴转—$L_z$，任意转—$\hat{\vb L}$和$\hat L^2$，宇称—宇称读数，时间平移—能量（见 `heisenberg-picture`，旁白）。读法：对称有连续的一族，才给出一个取连续族生成的守恒量；宇称是分立的，守恒的是读数$\pm1$。经典的说法是诺特定理，旁白链分析力学 `noether-theorem`。
  6. 只剩一部分对称时：匀强电场里$L_z$还守恒，$L^2$、宇称不守恒。
  7. 定理（`thm-symmetry-degeneracy`）：$\hat A$、$\hat B$都和$\hat H$对易。能量为$E$的某个定态$\psi$满足$\comm{\hat A}{\hat B}\psi\ne0$，那么$E$简并。证明一行：不简并时$\psi$同时是两者的本征态。用到$\hat L_x$、$\hat L_y$，$l\ge1$必简并。这条定理只给「简并」，不给几重；至少$2l+1$重的来历另说一句：$\hat L_\pm$也和$\hat H$对易，从一个$m$升降就得到全部$2l+1$个，能量都一样。**反过来不说**：简并不一定来自看得见的对称（`hydrogen-energy-levels` 第 7 题问过椭圆的长轴指向，留了话说要找能把 2s 变成 2p 的量；那一节在链外，这里旁白指过去，和第 6 题对照）。
  8. 定理（`thm-parity-selection`）：$\hat\Pi\hat Q\hat\Pi=-\hat Q$时，宇称相同的两个状态之间$\mel{m}{\hat Q}n=0$。电偶极矩就是这样的；选择定则归稿子乙。
  9. 界线：把所有对称收成一个群、按它给状态分类，是群表示论的事。这里不说「不可约表示」，只在这一句旁白里提到 `representations` 那个领域。
- **例题**：
  - 例 1（隔壁房间）：$\hat H=\frac{\hat p^2}{2m}+V$，$V$是常数、匀强场、周期势，分别查和$\hat T(a)$对不对易；匀强场里$\hat T(a)\hat H\hat T(a)^{-1}=\hat H+Fa$，差一个常数，动量均匀地变。白话：「搬到隔壁一样」的隔壁，得连地球一起搬。
  - 例 2（氢分子离子的四种标记）：两个质子固定，电子的状态用$\lvert m\rvert$（记σ、π）和宇称（记 g、u）来标。哪些量守恒，$1\sigma_{\mathrm g}$、$1\sigma_{\mathrm u}$是什么意思，π 的能级为什么至少两重、σ 的可以不简并（$\hat L_z$和过轴的镜面不对易）。
- **图**：SVG：一条曲线、挪过的曲线、转过的$p_x$、翻过的，三格各配算符；另一格画绕$x$、$z$轴各转$90^\circ$、两种次序结果不同的一本书。
- **术语**：进表 `translation-operator`、`rotation-operator`、`parity-operator`、`symmetry`（id 用 `quantum-symmetry`）、`generator`（id 用 `symmetry-generator`）。
- **题目**：
  1. 易：把$p_x$轨道绕$z$轴转$30^\circ$，再测「是不是$p_x$」，概率是多少？$0.75$。
  2. 易，多选，选 A、B、D：A「酉算符$\hat U$和$\hat H$对易，$\hat U$把定态变成同一能量的定态」；B「势能只看$r$，$\hat\Pi$和$\hat H$对易」；C「$\hat H$有某种对称，它的每个定态就都有这种对称」；D「$\hat\Pi$和$\hat H$对易，某个束缚态的能级不简并，它就有确定的宇称」；E「势能每隔$a$重复一次，动量守恒」。
  3. 中（情境）：自由的过渡金属离子，$l=2$的五个状态能量相同。放进晶体，把周围的电荷近似当作绕$z$轴转多少度都不变，又对含$z$轴的平面成镜像（题干写明是理想模型：真的晶体只转几个特定的角度才复原，分出的能级可以更多）。五重的能级最多分成几个（整数）？$3$。
  4. 中（情境）：1988 年，钠原子束穿过每$200\,\mathrm{nm}$重复一次的光栅，速度$1000\,\mathrm{m/s}$。光栅对平移$d$不变，横向动量就只能变$\frac hd$的整数倍（先证明）。第一级偏多少微弧度？$86.8$（$m=3.818\times10^{-26}\,\mathrm{kg}$）。
  5. 难：（1）由$\hat T(a)$保持内积、$\hat T(a)=1-\frac{ia}\hbar\hat p+\cdots$推$\hat p$厄米；（2）用$3\times3$转动矩阵验证：算到$\varepsilon^2$，$R_x(\varepsilon)R_y(\varepsilon)-R_y(\varepsilon)R_x(\varepsilon)=R_z(\varepsilon^2)-1$，也就是先绕$y$转$\varepsilon$、再绕$x$转$\varepsilon$，和反过来，差的是绕$z$转$+\varepsilon^2$（次序别写反，反了差一个负号），由此写出对易关系。
  6. 难：二维谐振子$\hat H=\hbar\omega(\hat a_+\hat a_-+\hat b_+\hat b_-+1)$。证明$\hat a_+\hat b_-$、$\hat b_+\hat a_-$和$\hat H$对易，用第 7 步解释第$N$级为什么$N+1$重。转动对称只解释得了二重，多出来的对称是什么？
  7. 思考（情境）：1956 年 12 月，吴健雄等人把钴-60 的核自旋沿磁场排好，电子多半往自旋的反方向飞。自旋和角动量一样，照镜子（宇称）不变号（已知）。为什么这一个事实就说明管$\beta$衰变的作用和$\hat\Pi$不对易？要是排不齐核自旋，还看得出来吗？（`parity-and-nodes` 第 7 题的参考内容里提过一句，这里问的是推理。）
  8. 思考（情境）：皮球撞墙弹回来，动量没有守恒。慢中子穿过晶体，动量只变几个特定的值。放在空地里，动量才守恒。三种情形各剩下什么对称？「动量守恒」说的是谁的动量？
- **误区候选**：「守恒律是碰巧发现的经验，和空间没有关系」；「基态一定和$\hat H$一样对称」（只有不简并时）。
- **篇幅风险**：偏高（105）。

### 3.7 `spin` 自旋与泡利矩阵

- **问题**：1922 年，施特恩（Otto Stern）和格拉赫（Walther Gerlach）让一束银原子穿过不均匀的磁场。磁矩朝哪边的都有，屏上该是一片。看到的是分开的两条。照轨道角动量，条数是$2l+1$，总是奇数。两条从哪里来？
- **链**：有 `angular-momentum`、`hilbert-space`、`measurement`、`magnetic-force-on-currents`（加，磁矩$\vb m$、$U=-\vb m\cdot\vb B$、例 2 的$\vb m=-\frac e{2m_{\mathrm e}}\vb L$）、`lorentz-force`。没有 `time-evolution`、`symmetries`、氢原子两节、`magnetic-dipole`、相对论。
- **主线**（由实验引进，代数接住）：
  1. 实验：磁矩在不均匀磁场里受力$F_z=\mu_z\pdv{B_z}z$（由势能求导，当场一句）。落点就是$\mu_z$的读数。两条，所以$2j+1=2$，$j=\frac12$：角动量那一节的代数许可半整数，轨道运动用不上，这里用上了。
  2. 定义（`def-spin`）：粒子除了轨道角动量，还带有一份和位置、动量都无关的角动量，叫自旋$\hat{\vb S}$，满足同样的对易关系。$\hat S^2$的本征值$s(s+1)\hbar^2$，$s$由粒子的种类定，不能改变。电子、质子、中子$s=\frac12$。状态空间二维（`hilbert-space#def-two-level-system`），基$\ket\uparrow$、$\ket\downarrow$是$\hat S_z=\pm\frac\hbar2$的。这是假设，不从$\hat{\vb r}\times\hat{\vb p}$来。
  3. 定义（`def-pauli-matrices`）：$\hat{\vb S}=\frac\hbar2\hat{\boldsymbol\sigma}$，三个矩阵由 `angular-momentum#thm-angular-ladder-coefficients` 算出，写出来。定理（`thm-pauli-algebra`）：$\hat\sigma_x^2=1$等，$\hat\sigma_x\hat\sigma_y=i\hat\sigma_z$轮换，不同的两个反对易，$(\vb a\cdot\hat{\boldsymbol\sigma})(\vb b\cdot\hat{\boldsymbol\sigma})=\vb a\cdot\vb b+i(\vb a\times\vb b)\cdot\hat{\boldsymbol\sigma}$。$\hat\sigma$戴帽，和标准差$\sigma_x$分开。
  4. 定理（`thm-spin-direction`）：单位矢量$\uv n$的方向角是$\theta$、$\varphi$，$\uv n\cdot\hat{\boldsymbol\sigma}$的本征值$\pm1$，$\ket{\uv n+}=\cos\frac\theta2\ket\uparrow+e^{i\varphi}\sin\frac\theta2\ket\downarrow$。处在$\ket{\uv n+}$，沿夹角$\alpha$的另一方向测，朝上的概率是$\cos^2\frac\alpha2$。相反的两个方向正交，不是「相差一个负号」。
  5. 定理（`thm-every-spin-state-points`）：二维空间里每个状态都是某个$\uv n$的$\ket{\uv n+}$，$\expval{\hat{\boldsymbol\sigma}}=\uv n$。边界情况：只对自旋$\frac12$成立；一群准备得不一样的自旋、和别的粒子纠缠的自旋，没有这样的方向（见密度矩阵）。
  6. 磁矩（`def-g-factor`、`def-bohr-magneton`）：$\hat{\boldsymbol\mu}=-g_{\mathrm e}\frac{\mu_{\mathrm B}}\hbar\hat{\vb S}$，$\mu_{\mathrm B}=\frac{e\hbar}{2m_{\mathrm e}}$，$g_{\mathrm e}\approx2.0023$；轨道的是$g=1$。$g=2$从哪来要相对论的狄拉克方程，零头要量子电动力学，这里不讲。质子$g\approx5.586$，单位换成核磁子（约是玻尔磁子的$\frac1{1836}$）。兑现热学三节的「磁矩沿磁场只有两个值」。这里磁矩写$\boldsymbol\mu$，说一句电磁学写$\vb m$。
  7. 带自旋的电子：$\psi_\uparrow(\vb r)$、$\psi_\downarrow(\vb r)$两个函数，概率相加；所以氢的简并度是$2n^2$（`hydrogen-energy-levels:273`，旁白），`density-of-states` 的「乘 2」也是它。
  8. 历史分寸：1922 年两人以为验证的是旧量子论的「空间量子化」；自旋是乌伦贝克（George Uhlenbeck）和古德斯密特（Samuel Goudsmit）1925 年提出的；1927 年的氢原子（$l=0$）才说清那两条来自自旋。
- **例题**：
  - 例 1（银原子束）：磁场梯度$1.0\times10^3\,\mathrm{T/m}$，磁极长$3.5\,\mathrm{cm}$，原子速率约$550\,\mathrm{m/s}$，质量$1.79\times10^{-25}\,\mathrm{kg}$，只算磁极里。每条偏$0.10\,\mathrm{mm}$，两条隔$0.21\,\mathrm{mm}$，和当年的$0.2\,\mathrm{mm}$对得上（梯度、长度是照论文的量级取的，暂找不到来源）。
  - 例 2（连着三台）：先沿$z$挑出朝上的，再沿$x$挑朝上的，再沿$z$测：朝下的又占一半。中间那台换成把两束合回来、不看走哪束，最后全朝上。和偏振片（`measurement` 例 1）比：那里正交是$90^\circ$，这里是$180^\circ$，角度折半。
- **图**：SVG：实验的示意（炉、狭缝、磁极、屏，左「经典的一片」右「两条」）；球面上的$\uv n$和$\theta$、$\varphi$，标六个常用状态。
- **术语**：进表 `spin`、`pauli-matrices`、`stern-gerlach-experiment`、`g-factor`、`bohr-magneton`。核磁子只加锚点。
- **题目**：
  1. 易（情境）：一束中子全朝同一方向极化，穿过一台只放行「沿$\uv n$朝上」的分析器，$\uv n$和极化方向夹$40^\circ$。放行的占几成？$0.883$。
  2. 易，多选，选 C、E：A「自旋$\frac12$，是说电子每转两圈才算一圈」；B「$\frac1{\sqrt2}(\ket\uparrow+\ket\downarrow)$里，自旋的大小是 0」；C「一个自旋$\frac12$的任何（归一化的）状态，都有一个方向，沿它测一定朝上」；D「$\expval{S_x}=0$，就是说测$S_x$得 0」；E「$\ket{\uv n+}$和$\ket{-\uv n+}$正交」。
  3. 中（情境）：同样准备的许多电子，分三堆沿$x$、$y$、$z$测，朝上的占$0.68$、$0.74$、$0.90$。方向角$\theta$、$\varphi$各多少度？$(36.9,\ 53.1)$。
  4. 中（情境）：1927 年菲普斯和泰勒用基态氢原子束做同样的实验。设磁场梯度$1200\,\mathrm{T/m}$、磁极长$3.00\,\mathrm{cm}$、速率$2200\,\mathrm{m/s}$，刚出磁极时两条隔$1.24\,\mathrm{mm}$（数是为好算取的）。磁矩沿磁场的分量是多少$10^{-24}\,\mathrm{J/T}$？$9.30$（$m=1.674\times10^{-27}\,\mathrm{kg}$）。解答：氢的$l=0$，所以这一个玻尔磁子只能是自旋的。
  5. 难：证明第 3、4、5 步；再证和三个$\hat\sigma$都对易的$2\times2$矩阵只有常数倍的单位矩阵。
  6. 难：$s=1$。由升降系数写出$\hat S_x$、$\hat S_y$、$\hat S_z$，求$\hat S_x$的三个本征态；举一个状态，三个分量的平均都是 0，所以没有「朝向」：第 5 步只管$\frac12$。
  7. 思考（情境）：1925 年克罗尼格先想到电子会转，被泡利劝退。把电子当半径$2.8\times10^{-15}\,\mathrm m$的均匀球，角动量$\frac\hbar2$，赤道的速率是多少（约$170c$；均匀球的$L=\frac25MRv$链外，题干里给出）？这驳倒了什么，没有驳倒什么？自旋既然不是转动，凭什么叫角动量？（提示方向：和$\hat{\vb L}$合起来才守恒；1915 年爱因斯坦-德哈斯的铁棒，磁化一反转就真的转起来。）
  8. 思考（情境）：为什么用银原子，不直接用电子束？电子带电，横向的洛伦兹力有多大？用$\sigma_x\sigma_p\ge\frac\hbar2$估出束的宽度带来的糊，和要看的分裂比一比（玻尔、泡利当年的论证）。它说明「测不出」，还是只说明「这样测不出」？
- **误区候选**：「自旋朝上，就是箭头正好指着$z$轴」（大小$\frac{\sqrt3}2\hbar$）；「自旋$\frac12$的磁矩是半个玻尔磁子」。
- **留给后面**：转$360^\circ$变号（只指出公式里是半角，写「$\theta$加$360^\circ$，式子变号，是不是真的有后果，见磁场中的自旋」）；两个自旋；自旋和统计。
- **篇幅风险**：高（115）。超过 120 先看第 8 步能不能并进问题和例 1。

### 3.8 `spin-precession` 磁场中的自旋

- **问题**：把一样东西转一圈，它就复原了。1975 年，两个实验组用中子做了这件事：转一圈，它没有复原，条纹告诉人们它差了一个负号。要转两圈才复原。负号怎么看得见？
- **链**：有 `spin`、`time-evolution`、`magnetic-force-on-currents`。没有 `heisenberg-picture`、`symmetries`、牛顿力学 `gyroscopes`、相对论。$e^{-i\hat Ht/\hbar}$不当已知，两个定态各乘时间因子就够。
- **主线**：
  1. $\hat H=-\hat{\boldsymbol\mu}\cdot\vb B=-\gamma\hat{\vb S}\cdot\vb B$，$\gamma$叫旋磁比（`def-gyromagnetic-ratio`），电子的是负的，质子的是正的，中子的是负的。沿$z$的匀强静磁场，两个能级差$\hbar\lvert\gamma\rvert B$。
  2. 定理（`thm-spin-precession`，拉莫尔进动）：开始沿$\uv n(\theta,\varphi)$，以后$\theta$不变，$\varphi$按$-\gamma B$匀速变；角频率$\omega_{\mathrm L}=\lvert\gamma\rvert B$（`def-larmor-frequency`），和$\theta$、和自旋是几都无关。
  3. 换一条路：由 `time-evolution#thm-expectation-rate`，$\dv{}t\expval{\hat{\vb S}}=\gamma\expval{\hat{\vb S}}\times\vb B$，对随时间变的磁场、对任何$s$都成立，正是磁矩受力矩的经典方程。和陀螺一样，只绕着转，不倒下来。边界情况：真的样品里磁矩最后会顺着磁场排，那是和别的东西交换能量，这个方程里没有。
  4. 「拉莫尔进动」和电磁学的「拉莫尔公式」（加速电荷的辐射）是两回事，只是同一个人。**不标 `larmor-formula` 那个 id**（TODO）。
  5. 定理（`thm-two-pi-sign`）：绕磁场转了角$\alpha$，状态变成$\cos\frac\alpha2-i\sin\frac\alpha2\,\uv n\cdot\hat{\boldsymbol\sigma}$作用在原来的上面。$\alpha=2\pi$是$-1$，$4\pi$是$1$。单独一个自旋，整个乘$-1$，什么测量都不变。只让分成两路的一路经过磁场，它就是相对相位，亮条纹变成暗条纹。
  6. 定理（`thm-spin-flip-tilted`）：磁场和$z$轴夹$\theta$，开始朝上，$t$时刻朝下的概率是$\sin^2\theta\sin^2\frac{\omega_{\mathrm L}t}2$。边界情况：磁场横着才翻得彻底。交变磁场怎样翻、共振和拉比振荡，见以后的含时微扰论（稿子乙）。
- **例题**：
  - 例 1（中子转两圈）：波长$0.182\,\mathrm{nm}$的中子一束分两路，一路过长$2.0\,\mathrm{cm}$的磁场。转一圈要$\frac{Bl}{v}\gamma=2\pi$，$B\approx3.7\,\mathrm{mT}$。条纹每隔两倍这么多才重复一次：当年测出的周期是$720^\circ$上下。写明当年两个组：劳赫（Helmut Rauch）和沃纳（Samuel Werner）。
  - 例 2（μ 子停在铜里）：1957 年，加温、莱德曼和温里克让极化的正 μ 子停在靶里，加上几毫特的磁场（这里取铜靶、$5.0\,\mathrm{mT}$）。正 μ 子衰变时，正电子多半沿自旋的方向飞（已知），所以某个方向上的计数一起一伏。频率$0.678\,\mathrm{MHz}$，平均寿命$2.2\,\mu\mathrm s$里转约一圈半。由频率反推$g\approx2$。今天用它当探针量晶体里面的磁场。
- **图**：SVG：绕$\vb B$的圆锥和四个时刻的箭头；一路带磁场的干涉仪和三条条纹（$0$、$360^\circ$、$720^\circ$）；`function-plot`：朝下的概率随时间，滑块$\theta$。
- **术语**：进表 `larmor-precession`、`gyromagnetic-ratio`。
- **题目**：
  1. 易（情境）：考古队用质子磁强计找地下的窑址。质子的$\frac\gamma{2\pi}=42.58\,\mathrm{MHz/T}$，读数$2044\,\mathrm{Hz}$，磁场是多少$\mu\mathrm T$？$48.0$。
  2. 易，多选，选 A、D：A「匀强静磁场里，$\expval{\hat{\vb S}}$和磁场的夹角不变」；B「等得够久，自旋总会转到顺着磁场」（题干写明只有这个磁场）；C「两路里一路多转了一圈，另一路没转，条纹不变」；D「$\omega_{\mathrm L}$和自旋跟磁场的夹角无关」；E「孤零零一个自旋转了$360^\circ$，测各个方向的概率变了」。
  3. 中（情境）：例 1 的干涉仪，$\lambda=0.182\,\mathrm{nm}$，$\gamma=1.832\times10^8\,\mathrm{s^{-1}T^{-1}}$。条纹每重复一次，$Bl$要增加多少$\mu\mathrm{T\cdot m}$？$149$（用$360^\circ$算的只有一半）。
  4. 中：电子开始朝上，$1.00\,\mathrm{mT}$的磁场和$z$轴夹$40^\circ$（$\frac{\lvert\gamma\rvert}{2\pi}=28.02\,\mathrm{GHz/T}$）。朝下的概率最大是多少？最早在多少 ns 达到？$(0.413,\ 17.8)$。
  5. 难：证明$(\uv n\cdot\hat{\boldsymbol\sigma})^2=1$，由此推第 5 步的式子；证明绕$x$转$180^\circ$、再绕$y$转$180^\circ$，等于绕$z$转$180^\circ$（差一个常数相位）。
  6. 难（情境）：1950 年哈恩（Erwin Hahn）的自旋回波。各处磁场略有不同，横着的自旋散成一把扇子，信号没了。$\tau$时刻把它们全绕$x$轴翻$180^\circ$，证明$2\tau$时刻又全聚在一起。什么样的扰乱它救不回来？
  7. 思考（情境）：有人说「整个宇宙转一圈，波函数变号，我们却看不出来，所以这个负号没有意义」。干涉仪里看见的是什么？一个杯子转一圈（几个$10^{23}$个自旋$\frac12$，奇数还是偶数个）呢？
  8. 思考（情境）：μ 子在匀强磁场里转圈，动量的方向转动的角速度是$\frac{eB}m$（当低速的），自旋的是$\frac{geB}{2m}$。$g$正好是 2 会怎样？2021 年费米实验室发表的结果里，$B=1.45\,\mathrm T$，两者每秒错开约$2.29\times10^5$圈（接近光速时差值仍是$\frac{g-2}2\frac{eB}m$，已知）。求$\frac{g-2}2$（约$0.00117$）。为什么量差值，不直接量$g$？
- **误区候选**：「自旋进动会辐射，所以越转越慢」（混了拉莫尔公式）；「磁场对磁矩有力矩，磁矩就倒向磁场」。
- **篇幅风险**：中（95）。

### 3.9 `adding-angular-momenta` 角动量的耦合

- **问题**：一个电子和一个正电子能绕着对方转，成一个原子，叫电子偶素。它有两种：一种平均活约$0.125\,\mathrm{ns}$，另一种活$142\,\mathrm{ns}$，长一千多倍；造出来的个数是 1 比 3。成分一模一样，差在哪里？
- **链**：有 `spin`、`angular-momentum`、`composite-systems`（又带来 `measurement`、线性代数 `tensor-product`）。没有 `time-evolution`、氢原子两节、`identical-particles`。电子和正电子不是同一种粒子，正好避开对称化。
- **主线**：
  1. 两个自旋合起来的状态空间，引 `composite-systems#def-composite-system`、`#def-composite-inner-product`（第 3、5 步的正交和系数都用它）、`#def-operator-on-factor`，单测一个自旋（例 2、第 2 题 B、第 4 题）引 `#thm-partial-measurement`，不重讲。只写用到这里的样子：两个自旋$\frac12$有四个基矢$\ket{\uparrow\uparrow}$、$\ket{\uparrow\downarrow}$、$\ket{\downarrow\uparrow}$、$\ket{\downarrow\downarrow}$，先写的是 1；$\hat{\vb S}_1$只管 1，和$\hat{\vb S}_2$对易。
  2. 定义（`def-total-angular-momentum`）：总角动量$\hat{\vb J}=\hat{\vb J}_1+\hat{\vb J}_2$。1 的分量和 2 的分量对易，所以它又满足对易关系，`angular-momentum#thm-angular-spectrum` 直接能用。相容的两套量：$\hat J_1^2,\hat J_2^2,\hat J_{1z},\hat J_{2z}$，和$\hat J_1^2,\hat J_2^2,\hat J^2,\hat J_z$。$\hat J^2$和$\hat J_{1z}$不对易。
  3. 定理（`thm-singlet-triplet`）：两个自旋$\frac12$，$\hat S^2$的本征值只有$2\hbar^2$（三个，三重态，$\ket{\uparrow\uparrow}$、$\frac1{\sqrt2}(\ket{\uparrow\downarrow}+\ket{\downarrow\uparrow})$、$\ket{\downarrow\downarrow}$）和 0（一个，单态，$\frac1{\sqrt2}(\ket{\uparrow\downarrow}-\ket{\downarrow\uparrow})$）。证明写完：从$\ket{\uparrow\uparrow}$往下降，剩下的一个和它正交。起名（`def-singlet-triplet`）。交换两个自旋，三重态不变，单态变号（留给全同粒子用）。
  4. 定理（`thm-spin-dot-product`）：$\hat{\vb S}_1\cdot\hat{\vb S}_2=\frac12(\hat S^2-\hat S_1^2-\hat S_2^2)$，三重态里是$\frac{\hbar^2}4$，单态里是$-\frac{3\hbar^2}4$。按个数加权平均是 0。
  5. 定义（`def-clebsch-gordan`）：$\braket{j_1m_1;j_2m_2}{jm}$，两组基之间的展开系数，取实数，相位照通行的约定（最高一级里$m_1=j_1$的系数为正）。定理（`thm-angular-momentum-addition`，**只叙述**）：$j$取$\lvert j_1-j_2\rvert$到$j_1+j_2$，隔 1 一个，每个恰好一次。验个数$\sum(2j+1)=(2j_1+1)(2j_2+1)$。「这是定理，这里不证」，证明归群表示论 `clebsch-gordan`。讲到两个$\frac12$、$l\otimes\frac12$为止，再大的查表。
  6. $j=l\pm\frac12$，同样的办法得$\hat{\vb L}\cdot\hat{\vb S}$的两个值（$\frac{\hbar^2}2l$、$-\frac{\hbar^2}2(l+1)$）。给精细结构备好。光谱记号$\mathrm{^2P_{3/2}}$只加锚点（`def-term-symbol`）。
- **例题**：
  - 例 1（电子偶素）：两种就是单态（125 ps，放两个光子）和三重态（142 ns，至少三个光子；为什么这里当已知）。1 比 3 就是状态的个数。能量差$8.4\times10^{-4}\,\mathrm{eV}$（约$203\,\mathrm{GHz}$），作用写成$A\hat{\vb S}_1\cdot\hat{\vb S}_2$，求$A\hbar^2$，说出哪一种高；**两级各离平均多远不在这里说**，那是第 1 题问的。白话：没有「两个自旋一上一下就是单态」这回事，$\ket{\uparrow\downarrow}$里单态、三重态各半。
  - 例 2（$l=1$配$s=\frac12$）：碱金属的$p$电子。由$\ket{1,1}\ket\uparrow$往下降，得$\ket{\frac32,\frac12}=\sqrt{\frac23}\ket{1,0}\ket\uparrow+\sqrt{\frac13}\ket{1,1}\ket\downarrow$，再写出和它正交的$\ket{\frac12,\frac12}$（符号照约定）。处在后者，自旋朝上的概率是$\frac13$。
- **图**：SVG：左四个格（$\uparrow\uparrow$、$\uparrow\downarrow$、$\downarrow\uparrow$、$\downarrow\downarrow$），右三加一，中间连线标系数；另一幅画$l=1$、$s=\frac12$的$m$表格，一斜线一斜线地分成 4 和 2。
- **术语**：进表 `total-angular-momentum`、`singlet-state`、`triplet-state`、`clebsch-gordan-coefficient`。「复合系统」「直积态」由 `composite-systems` 起名，照同领域的词标；「张量积」链上，只括注。
- **题目**：
  1. 易（情境）：氢原子基态，电子和质子的自旋作用$A\hat{\vb S}_1\cdot\hat{\vb S}_2$，三重态比单态高$1420.4\,\mathrm{MHz}$（21 厘米线，`hydrogen-wavefunctions` 第 1 题用过，这里讲来历）。单态比没有这项作用时低多少 MHz？$1065$。
  2. 易，多选，选 B、C、E：A「$\ket{\uparrow\downarrow}$的总自旋是 0」；B「处在三重态的$m=0$，单测第一个自旋，朝上朝下各一半」；C「$\hat{\vb S}_1\cdot\hat{\vb S}_2$和$\hat S^2$对易」；D「$\hat S_{1z}$和$\hat S^2$对易」；E「$j_1=1$和$j_2=\frac12$合起来，一共 6 个线性无关的状态」。
  3. 中（情境）：氘核的自旋是 1。氘原子基态的两级相差$327.4\,\mathrm{MHz}$，作用的形式同上。高的、低的各比没有作用时高多少 MHz？$(109,\ -218)$。
  4. 中：$l=2$、$m=2$的电子，自旋朝下。对$\hat J^2$作一次理想的测量，不看读数，马上测$\hat S_z$，朝上的概率？$0.320$（不测$\hat J^2$就是 0）。例 2 的展开式里读不出来，要自己由$\ket{2,2}\ket\uparrow$往下降一级：得$j=\frac52$的概率是$0.200$，这时朝上占$0.800$；得$j=\frac32$的是$0.800$，朝上占$0.200$。
  5. 难：$l$配$\frac12$。证明$m_j$取定时至多两个状态；在这二维里把$\hat{\vb L}\cdot\hat{\vb S}$写成矩阵，求本征值，得$j=l\pm\frac12$，再求出$j=l+\frac12$的两个系数。题干不写出系数的式子；第 3 级提示、参考解答里写（提示网页上看得见，所以第 4 题不只问一个系数的平方）：自旋朝上的那一项是$\sqrt{\frac{l+m_j+\frac12}{2l+1}}$，朝下的是$\sqrt{\frac{l-m_j+\frac12}{2l+1}}$。
  6. 难（情境）：三个自旋$\frac12$两两之间都有$\mathcal J\hat{\vb S}_i\cdot\hat{\vb S}_k$，$\mathcal J>0$，摆成三角形。用总自旋求能级和各有几个状态；最低的一级有四重，为什么说它们「拧着」？
  7. 思考（情境）：质子由三个自旋$\frac12$的夸克组成，自旋是$\frac12$。三个$\frac12$能合成哪些？1987 年量出夸克的自旋只占质子自旋的一小部分，加起来的规则错了吗？
  8. 思考（情境）：慢中子射进低温的氢，仲氢（两个质子是单态）散射得很弱，正氢强几十倍。1937 年施温格和特勒指出，由此能断定中子和质子之间的力和自旋的配法有关。为什么？和氘核只有三重态（`finite-well` 例 2 当已知的那条）合不合？
- **误区候选**：「自旋$\frac12$加自旋$\frac12$，等于 1」；「$m=0$的三重态就是单态」。
- **留给后面**：单态里两边读数的关联（`entanglement`）；交换对称（`identical-particles`）；精细结构、超精细结构的来历（稿子乙）。
- **篇幅风险**：中（98）。原来估 112，三步挪去 `composite-systems`，这里只剩一段回指。

### 3.10 `entanglement` 纠缠与贝尔不等式

- **问题**：物理学家贝特曼（Reinhold Bertlmann）两只脚的袜子颜色总不一样。看见一只是粉红的，立刻知道另一只不是，没有人觉得神秘。两个处在单态的电子，各沿同一方向测，结果也总相反。这和袜子是一回事吗？
- **链**：有 `adding-angular-momenta`、`composite-systems`、`measurement`、概率论 `conditional-probability`、`expectation`。没有 `time-evolution`、`density-matrix`、`identical-particles`、相对论、概率论 `covariance`。
- **主线**：
  1. 纠缠态、判据、只测其中一个、不能传信息，引 `composite-systems#def-entangled-state`、`#thm-product-criterion`、`#thm-partial-measurement`、`#thm-no-signalling`，不重讲，条件照抄（理想的测量，粒子没有被吸收，概率大于 0）。用在单态上：$0\cdot0\ne\frac1{\sqrt2}\cdot\bigl(-\frac1{\sqrt2}\bigr)$，所以是纠缠态；测了一边，变的只是「知道读数以后，另一边的条件概率」，袜子也是这样。所以单凭这些，还分不出它和袜子。
  2. 单态对每个方向都是同一个样子（`thm-singlet-rotation`）：$\frac1{\sqrt2}(\ket{\uv n+}\ket{\uv n-}-\ket{\uv n-}\ket{\uv n+})$，至多差一个常数相位。所以一边沿$\uv a$、一边沿$\uv b$测，单看哪边都是各半；两个读数（记$\pm1$）乘积的平均是$E(\uv a,\uv b)=-\cos\theta_{ab}$（`thm-singlet-correlation`）。两边一起测的概率引 `composite-systems#thm-joint-probability`；第 5 题（3）用的「直积态里乘积的平均等于平均的乘积」也在那一条里。
  3. 它和袜子的差别要拿一个能检验的说法来比。定义（`def-local-hidden-variables`，局域隐变量理论），**三条写全**：（甲）每一对粒子出发时带着$\lambda$，读数是$A(\uv a,\lambda)=\pm1$、$B(\uv b,\lambda)=\pm1$；（乙）局域：$A$不依赖$\uv b$，$B$不依赖$\uv a$；（丙）$\lambda$的分布和选哪个方向无关。读数由$\lambda$只定概率、不定死的，推广见第 6 题。
  4. 定理（`thm-chsh`，克劳泽、霍恩、希莫尼、霍尔特 1969）：$\mathcal S=E(\uv a,\uv b)+E(\uv a,\uv b')+E(\uv a',\uv b)-E(\uv a',\uv b')$，满足上面三条的理论有$\lvert\mathcal S\rvert\le2$。证明两行：$A(B+B')+A'(B-B')=\pm2$，再平均。取 CHSH、不取贝尔 1964 年的原式：不要求完全反相关，实验直接用它。
  5. 量子力学：$\uv a'$、$\uv b$、$\uv a$、$\uv b'$依次隔$45^\circ$（所以$\uv a'$和$\uv b'$隔$135^\circ$），$\lvert\mathcal S\rvert=2\sqrt2\approx2.83$。$2\sqrt2$是量子力学里的上限（齐列尔松，「这是定理，这里不证」）。
  6. 实验史：弗里德曼和克劳泽 1972，阿斯佩 1981—1982（飞行中换方向），1998 年因斯布鲁克，2015 年代尔夫特、维也纳、博尔德三处同时堵上探测和局域两个漏洞；2022 年诺贝尔奖给克劳泽、阿斯佩、蔡林格。
  7. **说准，别说满**：排除的是同时满足三条的理论。不排除放弃局域的（玻姆 1952 的理论给出和量子力学一样的概率），也不排除放弃（丙）的。没有说「客观实在不存在」，也没有说「超光速影响已被证实」。兑现 `measurement` 误区 1、`wavefunction` 第 8 题。
  8. 记录器（兑现 `wavefunction` 第 7 题、`measurement` 第 8 题（4））。两个系统怎样写进一个状态、只看其中一个怎样算，`composite-systems` 讲过；这里把它用在电子和记录器上，只写三样：状态$\frac1{\sqrt2}(\ket{\psi_1}\ket{R_1}+\ket{\psi_2}\ket{R_2})$；只看电子，对记录器的一组基求和，干涉项乘上$\braket{R_1}{R_2}$（位置没有本征态，`thm-joint-probability` 直接管不到，照 `measurement`「位置这类连续的读数」把它读成「在不在这一小段里」，条件就满足了）；一句「两种记录正交，条纹全没」。对比度、许多个粒子、看起来像混合，见密度矩阵（`density-matrix`），那里也说「为什么每次只有一个结果，它没有回答」。
- **例题**：
  - 例 1（指令卡）：三个方向互隔$120^\circ$，两边各随便选一个。想用「出发时带着指令卡」解释：同方向必相反，就得两张卡处处相反；三格$\pm$只有两类。方向不同时，读数相反的机会至少$\frac13$。单态给$\frac14$。白话：不是找不到好的卡，是哪种卡都不行。（默明的办法。）
  - 例 2（代尔夫特 2015）：两块金刚石里的电子相隔$1.3\,\mathrm{km}$，光走过去要$4.3\,\mu\mathrm s$，选方向和读数在这以内做完。245 次，$\mathcal S=2.42\pm0.20$，比 2 高两个标准差多一点。理想值$2.83$，差在状态不纯。照记录算一遍$\mathcal S$怎样由四种比例得来。
- **图**：`function-plot`：$E(\theta)$两条，量子的$-\cos\theta$和一种指令卡模型的直线$-1+\frac{2\theta}\pi$，$0$、$90^\circ$、$180^\circ$处相同；SVG：四个方向的扇形和实验两端的时空示意。
- **术语**：进表 `local-hidden-variables`、`bell-inequality`。「纠缠」「直积态」由 `composite-systems` 起名，照同领域的词标。
- **题目**：
  1. 易：两个电子处在单态。两边各选一个方向，测了许多对，两个读数（记$\pm1$）乘积的平均是$-0.800$。读数相同的占几成？两个方向夹几度（取$0^\circ$到$180^\circ$）？依次填$(0.100,\ 36.9)$。
  2. 易，多选，选 A、C：A「单态里单看一个粒子，沿哪个方向测都是各一半」；B「$\lvert\mathcal S\rvert\le2$是由量子力学推出来的」；C「测出$\lvert\mathcal S\rvert=1.5$，单凭这个数，不能断定两个粒子没有纠缠」；D「实验违反了不等式，所以一切带隐变量的理论都错了」；E「处在单态时，两边都沿$z$测，读数总相反；两边都沿$x$测，读数总相同」（后一半是三重态$m=0$的事）。
  3. 中（情境）：光源不干净，每个$E$都是理想值的$V$倍。要$\lvert\mathcal S\rvert=2.50$，$V$是多少？$0.884$；解答说$V\le\frac1{\sqrt2}$就看不出违反。
  4. 中（情境）：代尔夫特那样相隔很远的两个电子处在单态。一边沿$z$测得朝上。另一边先沿和$z$夹$50^\circ$的方向测，再沿$z$测，两次都朝上的概率？$0.147$。
  5. 难：不是单态，也能违反吗？取$\cos\beta\ket{\uparrow\downarrow}-\sin\beta\ket{\downarrow\uparrow}$，两边的方向都在$x$—$z$平面里，和$z$轴的夹角是$\alpha_1$、$\alpha_2$。（1）证明$E=-\cos\alpha_1\cos\alpha_2-\sin2\beta\sin\alpha_1\sin\alpha_2$。（2）$\sin2\beta\ne0$时，选出四个方向使$\lvert\mathcal S\rvert=2\sqrt{1+\sin^22\beta}>2$（$\uv a$沿$z$，$\uv a'$沿$x$，$\uv b$、$\uv b'$在$z$轴两旁各偏$\chi$，$\tan\chi=\sin2\beta$）。（3）证明直积态总有$\lvert\mathcal S\rvert\le2$，由此说明这一族状态里，能违反不等式的正好是纠缠态。
  6. 难：读数由$\lambda$只定概率，写成平均值$\bar A(\uv a,\lambda)\in[-1,1]$，证明$\lvert\mathcal S\rvert\le2$照旧；再造一个满足三条的模型，让它在$0$、$90^\circ$、$180^\circ$和量子力学全一样（图里的直线），说明只测这三个角分不出来。
  7. 思考（情境）：1982 年赫伯特提出一种电报：1 那边选测$z$还是$x$，2 那边把手里的粒子复制很多份，就看得出选的是哪个。照「不能传信息」的定理（`composite-systems#thm-no-signalling`）它一定不行，毛病出在哪一步？（回指 `measurement` 第 7 题的不可克隆，一般的机器在 `composite-systems` 第 5 步补全了；这里问的是它和那条定理的关系：要是能克隆，定理就破了。）
  8. 思考（情境）：早年的实验留着两个漏洞：只探测到一小部分粒子；选方向太早，消息来得及传过去。各要怎样的「阴谋」，局域隐变量才混得过去？2016 年有十万人在网上随手按 0 和 1 来选方向，2018 年有人用类星体的光来选。它们想堵的是三条里的哪一条，能完全堵死吗？
  - 备用（算过）：哈代 1993 年的办法，不用不等式。状态$\frac1{\sqrt3}(\ket{\uparrow\uparrow}+\ket{\uparrow\downarrow}+\ket{\downarrow\uparrow})$，两边各测$z$或$x$：「两边沿$z$都朝下」「一边沿$z$朝上、另一边沿$x$朝负」都从不出现，「两边沿$x$都朝负」却有$\frac1{12}$。带着指令卡的说法一次也不许它出现。写稿时可以拿它换第 6 题；`density-matrix` 第 3 题照第 9.2 节换的话用的是同一个状态，两处问的不是一件事，后一处回指一句。
- **误区候选**：「实验违反了不等式，就证明有超光速的影响」；「两个粒子出发时已经约好了，只是我们不知道」。「测了这边，那边马上看得出来」归 `composite-systems` 的误区，这里不再写。
- **篇幅风险**：中（100）。原来估 118，三步和半道难题挪去 `composite-systems`，记录器只留三样。

### 3.11 `identical-particles` 全同粒子

- **问题**：锂有三个电子。两个在 1s，再来的一个也去 1s，能量会低得多。它却待在高得多的 2s，电离它只要$5.4\,\mathrm{eV}$。没有哪种力拦着它。为什么下不去？
- **链**：有 `composite-systems`（两个粒子合起来的状态空间，两元的波函数$\Psi(x_1,x_2)$，只管一个粒子的算符）、`adding-angular-momenta`（只用单态、三重态）、`three-dimensional-box`、`central-potentials`、`infinite-well`、行列式的性质。没有 `entanglement`（同一波，别引）、`density-of-states`、氢原子两节（1s、2s 当已知用词，链过去）、对称群、热学。
- **主线**：
  1. 先接上 `composite-systems#def-composite-system`：那里的两个系统拿路或别的特征编了号，两个粒子挤在一起时编号没有依据，所以要另加规矩。同种粒子的一切性质都相同，$\hat H$里对调编号不变。交换算符（`def-exchange-operator`）$\hat P_{12}$：对调两个粒子的全部坐标（位置连自旋），$\hat P_{12}^2=1$，本征值$\pm1$，和$\hat H$对易。**光凭这些推不出只有$\pm1$**：叠加也是状态，而且「换一下是同一个状态」只在一维空间里给$\pm1$。真要的是下面的假设。
  2. 假设（`def-symmetrization-postulate`）：一种粒子，对调任意两个，波函数或者都不变，叫玻色子；或者都变号，叫费米子（`def-boson-fermion`）。自旋是整数的是玻色子，半整数的是费米子：这是相对论量子场论的定理，这里不证，当事实。复合的粒子看里面费米子的个数是偶是奇，条件是间距比自身大得多、里面不被激发：氦-4 是玻色子，氦-3 是费米子。
  3. 两个粒子，单粒子状态$a$、$b$正交：$\frac1{\sqrt2}\bigl(a(1)b(2)\pm b(1)a(2)\bigr)$。定理（`thm-pauli`，泡利不相容原理）：两个费米子不能处在同一个单粒子状态（含自旋）里。1925 年泡利先由光谱提出，那时没有波函数。
  4. $N$个：费米子写成行列式（`def-slater-determinant`），两列相同就是 0，两行对调就变号（`determinant-properties`）。玻色子把所有排列加起来，归一化要带各状态的个数。三个以上时，还有别的对称型（对调有的变号、有的不变、有的混在一起），数学上存在，假设把它们排除了；归群表示论 `young-diagrams`，旁白。
  5. 定理（`thm-occupation-numbers`）：$N$个全同粒子不计相互作用时，一个多粒子的状态由「每个单粒子状态里有几个」定死：玻色子可取$0,1,2,\dots$，费米子只有$0,1$。**兑现**：`ideal-gas-partition-function`「交换不算新的微观态」、除以$N!$在错开时为什么对；`classical-probability` 第 8 题三种规定里（2）是玻色子、（3）是费米子；没有哪一种粒子照（1），宏观物体能当作照（1），是因为它们各处在分得开的状态里。「2 个粒子放进 3 个格子」的 6 种、3 种、$\frac{3^2}{2!}$，热学 `ideal-gas-partition-function` 第 8 题已经并排比过，这一节和 `quantum-statistics` 都只回指，别再出成题。
  6. 空间和自旋：两个电子，整个反对称，所以空间对称配单态，空间反对称配三重态（`thm-space-spin-pairing`）。同一个空间状态里至多两个电子，自旋是单态；准确的话不是「一上一下」。
  7. 「交换力」（`thm-exchange-separation`）：$\expval{(x_1-x_2)^2}_\pm=\expval{(x_1-x_2)^2}_{\text{分得清}}\mp2\lvert\mel a{\hat x}b\rvert^2$，上面的符号对空间对称的。诚实地讲：$\hat H$里没有多出一项力，变的是波函数，所以平均距离变；再乘上本来就有的静电排斥，能量才变。$a$、$b$不重叠时矩阵元是 0，反不反对称化没有差别，所以不必管月球上的电子。
  8. 交换能（`def-exchange-energy`）：静电排斥的平均是$\mathcal D\pm\mathcal K$，单态高、三重态低，差$2\mathcal K$，等效成$-\frac{2\mathcal K}{\hbar^2}\hat{\vb S}_1\cdot\hat{\vb S}_2$加常数。海森伯 1928 年用它解释铁磁性：这就是 `magnetization`、`ising-model` 说的交换作用，来自静电和对称化，不是磁力。边界情况：两个原子之间共用电子成键时，反倒是单态低（氢分子），所以铁磁的物质不多。
- **例题**：
  - 例 1（重核里的核子，兑现 `momentum-operator:348`）：核子数 72，当作装在和直径$10\,\mathrm{fm}$的球一样大的立方盒子里（$\frac{\hbar^2}{2m}=20.7\,\mathrm{MeV\cdot fm^2}$，$E_0=\frac{\pi^2\hbar^2}{2mL^2}\approx3.14\,\mathrm{MeV}$）。都挤在最低状态，平均$3E_0\approx9.4\,\mathrm{MeV}$；质子、中子各 36 个，每个空间状态放两个，照$n_x^2+n_y^2+n_z^2$往上填到第 18 个空间状态，平均约$34\,\mathrm{MeV}$。硬墙把它抬高了，大块核物质约$22\,\mathrm{MeV}$（见 `fermi-gas`，旁白）。白话：动能大，不是因为热，是因为低处没有空位。
  - 例 2（氦的两套谱线）：氦的 1s2s 有两级，比基态高$19.82$和$20.62\,\mathrm{eV}$。哪个是三重态？差$0.80\,\mathrm{eV}$；两个电子磁矩之间的磁能在$0.1\,\mathrm{nm}$处才约$10^{-4}\,\mathrm{eV}$，差几千倍。当年以为是两种氦。
- **图**：SVG：一维盒子里两个粒子$(x_1,x_2)$平面上的$\lvert\psi\rvert^2$，分得清、对称、反对称三格，后者沿对角线是空的。
- **术语**：进表 `identical-particles`、`boson`、`fermion`、`pauli-exclusion-principle`、`slater-determinant`、`exchange-energy`、`occupation-number`。
- **题目**：
  1. 易：宽$a$的无限深势阱里放 4 个电子，不计相互作用，最低的总能量是几个$E_1$？$10$（exact）。
  2. 易，多选，选 D、E：A「两个电子自旋不同，也不能处在同一个空间状态」；B「交换力是电子之间静电力以外的一种新力」；C「氦-3 原子由五个费米子组成，所以是玻色子」；D「两个电子处在同一个空间状态，自旋一定是单态」；E「两个同种玻色子可以处在同一个单粒子状态」。
  3. 中（情境）：两个冷原子关在宽$a$的盒形光阱里，各占$n=1$、$n=2$，不计作用。相距的方均根是几个$a$？依次填空间对称的、反对称的。$(0.196,\ 0.410)$（分得清时$0.321$）。
  4. 中（情境）：双原子分子转动的$l$是偶是奇，由两个相同原子核的自旋配法定（空间部分的交换就是$(-1)^l$，已知）。先证明核自旋是$I$时，对称的自旋状态和反对称的个数比是$\frac{I+1}I$。某种分子相邻谱线的强弱是$5:3$，它的核自旋是多少？$1.5$。解答接氢：$3:1$就是正氢和仲氢（`microstates` 第 7 题）。
  5. 难：证明行列式反对称、已归一化；证明不计相互作用时$N$个费米子的最低总能量就是从低往上填；玻色子的归一化常数。
  6. 难：推第 7 步的式子；用于$\hat x$换成任意单粒子的量；证明$a$、$b$在空间上不重叠时，一切只看位置附近的测量，反对称化和不做结果一样。
  7. 思考（情境）：1929 年拉塞蒂量氮分子（$^{14}\mathrm N_2$）的转动光谱，偶数$l$的线强，是奇数的两倍。那时以为核由 14 个质子和 7 个电子组成。这样的核是玻色子还是费米子？光谱说是哪种？三年以后发现的中子怎样解了围？
  8. 思考（情境）：银河系两头各一个电子，波函数也要反对称吗？要是忘了，会算错什么？那么「同种粒子不可分辨」和「我手上这个电子」怎样都对？
- **误区候选**：「泡利原理是电子互相排斥的结果」；「费米子挨近就会受到斥力」。
- **留给后面**：平均占几个（`quantum-statistics`）；原子怎样填（`atoms`）；金属（`fermi-gas`）。
- **篇幅风险**：很高（118）。

### 3.12 `density-matrix` 密度矩阵与混合态

- **问题**：炉子里飞出的银原子，沿$z$测，朝上朝下各一半；换成$x$、换成任何方向，还是各一半。可是每个右矢都有一个方向，沿它测一定朝上。炉子里的原子处在哪个状态？
- **链**：有 `composite-systems`（合起来的状态空间、$\hat A\otimes1$、只测其中一个，第 7 步全靠它）、`entanglement`（第 8 步的记录器）、`spin`、`time-evolution`（加）、线性代数 `eigenvalues#def-trace`、概率论 `entropy`（加）。没有 `heisenberg-picture`、热学、`identical-particles`、概率论 `covariance`。
- **主线**：
  1. 定义（`def-density-operator`）：以概率$p_k$准备成$\ket{\psi_k}$，$\hat\rho=\sum_kp_k\ket{\psi_k}\bra{\psi_k}$。定理（`thm-density-average`）：$\expval A=\tr(\hat\rho\hat A)$，读数$a$的概率是$\tr(\hat\rho\hat P_a)$。只讲有限维；迹和换基无关、$\tr(AB)=\tr(BA)$当场证。$\hat\rho$和概率密度$\rho$只在这一节同名，戴帽分开。
  2. 定理（`thm-density-properties`）：厄米，本征值不是负数，迹是 1；反过来满足三条的都是某个混合。定义（`def-pure-mixed`）：能写成一个$\ket\psi\bra\psi$的是纯态，当且仅当$\hat\rho^2=\hat\rho$，当且仅当$\tr\hat\rho^2=1$。
  3. 定理（`thm-same-density`）：两种准备法给出同一个$\hat\rho$，就没有任何测量分得出。「一半朝上一半朝下」和「一半朝左一半朝右」是同一束。所以$\hat\rho$才是全部能测的，准备法不是。
  4. 两能级（`def-bloch-vector`）：$\hat\rho=\frac12(1+\vb r\cdot\hat{\boldsymbol\sigma})$，$\lvert\vb r\rvert\le1$，球面上是纯态，球里是混合态，球心就是炉子里的银。回答开头。
  5. 混合和叠加：$\frac1{\sqrt2}(\ket\uparrow+\ket\downarrow)$和「各一半」主对角元相同，差在非对角元（相干，`def-coherence`）。非对角元要指明是哪组基。
  6. 随时间变：$i\hbar\dv{\hat\rho}t=\comm{\hat H}{\hat\rho}$（由各个$\ket{\psi_k}$的方程，`time-evolution#def-general-schrodinger`；和海森伯方程差一个负号，因为转的是状态），$\tr\hat\rho^2$不变：孤立的系统不会自己由纯变混。
  7. 定义（`def-partial-trace`，部分迹）：$\hat\rho_1=\tr_2\hat\rho$，对 2 的一组基求和。`composite-systems` 第 7 步说过，纠缠态里单独一个系统写不出自己的右矢，这里给出代替它的东西。定理（`thm-reduced-state`）：只测 1 的一切结果（`composite-systems#def-operator-on-factor`）都由$\hat\rho_1$给出，$\hat\rho_1$和用哪组基无关；不能传信息（`composite-systems#thm-no-signalling`）重新得一遍。单态的$\hat\rho_1=\frac12$。定理（`thm-entangled-iff-mixed`）：整体是纯态时，它是纠缠的，当且仅当$\hat\rho_1$是混合态。读法：整体知道得不能再全，部分却一无所知。
  8. 退相干（`def-decoherence`）：路和环境纠缠以后，$\hat\rho_1$的非对角元乘上$\braket{R_2}{R_1}$（记录器的状态、「正交就全没」在 `entanglement` 第 8 步写过，这里回指，接着讲对比度和许多个粒子）。环境有许多个粒子时，这个数很快趋于 0，于是「看起来像」混合。兑现 `measurement` 第 8 题。**没说的**：它没有解释为什么得到这一个结果；整体仍是纯的叠加。
  9. 冯·诺伊曼熵（`def-von-neumann-entropy`）：$S_{\mathrm{vN}}=-\kB\sum_i\lambda_i\ln\lambda_i$，$\lambda_i$是$\hat\rho$的本征值，换成$\log_2$、去掉$\kB$就是信息熵（`entropy#def-information-entropy`）。纯态 0，$N$维里最大$\kB\ln N$（`#thm-max-entropy`）。热平衡时$\hat\rho=\frac1Ze^{-\hat H/\kB T}$，它就是热学的吉布斯熵（旁白，标热学 `gibbs-entropy`，链外）。单态：整体 0，每一半$\kB\ln2$，经典的熵没有这种事。
- **例题**：
  - 例 1（掺了两种来源的束）：$\frac34$沿$z$朝上、$\frac14$沿$x$朝上。写$\hat\rho$、$\vb r$，沿哪个方向测最偏？能不能再用一台分析器把两种分开（不能，不正交）？
  - 例 2（记了路的电子）：双缝，$\braket{R_1}{R_2}=v$。求条纹的对比度$\lvert v\rvert$；一个光子只能把两条路分清一点时，$n$个独立的光子使它变成$v^n$。
- **图**：SVG：布洛赫球的截面，球面、球里、球心各一点，标矩阵；$2\times2$矩阵的色块，非对角元随时间淡去。
- **术语**：进表 `density-operator`、`pure-state`、`mixed-state`、`partial-trace`、`decoherence`、`bloch-vector`、`von-neumann-entropy`。
- **题目**：
  1. 易（情境）：一束中子里$70\%$沿$z$朝上、$30\%$朝下。沿和$z$夹$60^\circ$的方向测，朝上的占几成？$0.600$。
  2. 易，多选，选 B、D：A「$\tr\hat\rho=1$，所以是纯态」；B「两种混合的$\hat\rho$相同，就没有测量分得出它们」；C「混合态就是几个状态的叠加，只是不知道系数」；D「$\hat\rho$是纯态，当且仅当$\hat\rho^2=\hat\rho$」；E「两个粒子合起来处在纯态，每个粒子也各处在纯态」。
  3. 中（情境）：两台源混成一束，$\frac23$沿$z$朝上、$\frac13$沿$x$朝上。沿哪个方向测，朝上的占得最多？填这个方向和$z$轴夹几度、占几成。$(26.6,\ 0.873)$。
  4. 中（情境）：量子比特存在$\frac1{\sqrt2}(\ket1+\ket2)$里，能量差带来的转动已扣掉，非对角元按$e^{-t/T_2}$变小，$T_2=250\,\mu\mathrm s$。存了$100\,\mu\mathrm s$，再问「还是不是原来那个状态」，答「是」的概率？$\tr\hat\rho^2$？$(0.835,\ 0.725)$。
  5. 难：证明第 2 步的两个方向；证明第 7 步$\hat\rho_1$和基无关。
  6. 难：施密特分解：两个两能级系统的每个纯态都能写成$\sqrt{\lambda_1}\ket{a_1}\ket{b_1}+\sqrt{\lambda_2}\ket{a_2}\ket{b_2}$，两边各正交。由此证明两半的熵相等，反过来每个混合态都是一个更大系统的纯态的一半。
  7. 思考（情境，接 `ideal-gas-partition-function` 第 7 题）：两瓶气体原子相同，只是一瓶的内部状态是$\ket\uparrow$，另一瓶是$\cos\frac\theta2\ket\uparrow+\sin\frac\theta2\ket\downarrow$。抽掉隔板，每个原子内部的$\hat\rho$是什么？熵多出多少（$\theta=60^\circ$时是正交时的$0.35$倍）？吉布斯说「相像的程度没有中间值」，哪里漏了？（热学整个在链外：「每个原子的混合熵就是它内部$\hat\rho$的$S_{\mathrm{vN}}$」这一条写进题干当已知；$0.35$由$\hat\rho$的本征值$\frac12\bigl(1\pm\cos\frac\theta2\bigr)$算出。）
  8. 思考（情境）：薛定谔 1935 年的猫。照第 8 步，箱子里的空气分子早就把「死」和「活」记下了，猫的$\hat\rho$几乎没有非对角元。那么问题解决了吗？「猫要么死要么活，只是不知道」和部分迹得来的混合，在什么测量下还分得出？
- **误区候选**：「混合态是量子力学版的「不知道」，没有别的」；「退相干就是坍缩」。
- **篇幅风险**：高（112）。第 9 步只留定义、两头的值和单态一句。

### 3.13 `atoms` 多电子原子与元素周期表

- **问题**：氖有 10 个电子，钠有 11 个，只差一个。从氖拿走一个电子要$21.6\,\mathrm{eV}$，从钠只要$5.1\,\mathrm{eV}$。氖几乎什么也不和它化合，钠掉进水里会着火。多一个电子，怎么差得这么多？
- **链**：有 `identical-particles`、`hydrogen-wavefunctions`、`hydrogen-energy-levels`、`central-potentials`、`gauss-law`（加）。没有 `oscillator-series`（哈特里的打靶法在它例 2，只当旁白）、`variational-method`、相对论、`band-structure`。
- **主线**：
  1. 真正的方程：每个电子受核吸引，两两相斥，谁也解不出。中心场近似（`def-central-field-approximation`）：每个电子各自在核和其余电子合成的平均势$V(r)$里走，$V$只看距离。平均势由波函数算出，波函数又由平均势解出，来回到不变为止，叫自洽场（`def-self-consistent-field`，哈特里 1928 年前后）。近似在哪里：排斥本来看两个电子的距离，平均以后只看各自离核多远。
  2. 屏蔽（`def-screening`、`def-effective-nuclear-charge`）：由高斯定律，球对称的电子云在外面像全在中心，在里面不起作用。所以$V$在核附近像$-\frac{Ze^2}{4\pi\varepsilon_0r}$，在远处像$-\frac{(Z-N+1)e^2}{4\pi\varepsilon_0r}$，中性原子最外面的电子远远看去只见$+e$。
  3. 同一个$n$里能量随$l$升高：$l$小的钻得进内层，能量低。**照抄 `hydrogen-wavefunctions` 例 2 的先后：先钻得进去，能量才低，然后才收拢**；不说「$l$小的离得近，所以能量低」。钠的 3s、3p、3d 平均约$0.2$、$0.3$、$0.55\,\mathrm{nm}$，回指。
  4. 定义（`def-electron-configuration`，电子组态）：壳层（$n$相同）、支壳层（$n$、$l$相同，至多$2(2l+1)$个）。写法$1s^22s^22p^6$。它由中心场近似和泡利原理合成；严格地说，原子的状态是几个组态的混合，写的是最主要的一个。
  5. 填充次序：1s 2s 2p 3s 3p 4s 3d 4p 5s 4d 5p 6s 4f 5d 6p 7s 5f 6d 7p，$n+l$小的先，相同时$n$小的先（`def-madelung-rule`，马德隆规则）。**是经验规则，不是定理**，说清三件：（甲）例外约二十种：铬$3d^54s^1$、铜$3d^{10}4s^1$、钯$4d^{10}$；（乙）3d 和 4s 谁低随$Z$变：钾里 4s 低，钪以后 3d 其实更低，电子数也在变，所以铁失去的先是 4s；（丙）整个原子的总能量才说了算，不是单个能级的高低。
  6. 周期表：每行的长度 2、8、8、18、18、32，是 s、p、d、f 支壳层拼出来的。稀有气体除了氦（1s 填满），都出在 p 支壳层填满时：再来一个只能去下一个壳层，被屏蔽得很好，松松地挂着。回答开头。电离能沿一行大体升高，在硼、氧两处回落（新开一个支壳层；开始配对）。
  7. 洪德第一定则（`thm-hunds-rule`，经验规则）：同一支壳层里，自旋先尽量排成同向。来源是对称化加静电（`identical-particles` 的交换能）；常见的讲法「平行的离得远、所以排斥小」只说了一半，较准的计算说要紧的是它们因此收得离核更近（一句，不展开）。
  8. 满的支壳层，概率密度是圆的，$L$、$S$都是 0（`central-potentials` 第 7 题、`spherical-harmonics`）。
- **例题**：
  - 例 1（氖和钠）：由$5.14\,\mathrm{eV}$和$n=3$倒推钠最外层电子的有效核电荷$Z_{\text{eff}}=3\sqrt{\frac{5.14}{13.6}}\approx1.84$，不是 1（钻进去一点），更不是 11。氖的 2p 是$2\sqrt{\frac{21.6}{13.6}}\approx2.5$。写明这是把能量套进氢的式子得来的一个等效的数。锂$1.26$、钾$2.26$列表对照。
  - 例 2（莫塞莱 1913）：内层少一个 1s 电子，2p 的补进来，放出 X 射线，$h\nu\approx\frac34(13.6\,\mathrm{eV})(Z-1)^2$。铜$8.00\,\mathrm{keV}$（实测$8.05$）。为什么减 1：另一个 1s 电子还挡着。$\sqrt\nu$对$Z$画成直线，第一次按$Z$、不按原子量排元素，钴和镍的次序因此定下来。
- **图**：SVG：周期表的轮廓按 s、p、d、f 分四色，各块写支壳层；`function-plot`：$-\frac{Z_{\text{eff}}(r)}r$和两头的极限，滑块$Z$（内层电子云取指数函数的模型）。
- **术语**：进表 `central-field-approximation`、`electron-configuration`、`electron-shell`、`screening`、`effective-nuclear-charge`。支壳层、自洽场、马德隆规则、洪德定则只加锚点。
- **题目**：
  1. 易：砷（$Z=33$），一共有几个 p 电子？$15$（exact）。
  2. 易，多选，选 A、B：A「d 支壳层至多放 10 个电子」；B「碳原子里，2s 电子被内层屏蔽得比 2p 电子差一些」；C「中性原子都严格照$n+l$的次序填」；D「铁原子失去两个电子时，先失去 3d 的」；E「$l$小的电子平均离核近，所以能量低」。
  3. 中（情境）：莫塞莱的直线在$Z=43$处空着。照例 2 的式子，这种元素该发出波长多少 nm 的线？$0.0689$（取$13.6\,\mathrm{eV}$、$hc=1240\,\mathrm{eV\cdot nm}$）。解答：1937 年造出来的锝，实测约$0.0675$。
  4. 中（情境）：钠的第二个电子要$47.3\,\mathrm{eV}$才拿得走。它是哪个壳层的，$Z_{\text{eff}}$多大？$3.73$（$n=2$）。解答：所以食盐里是$\mathrm{Na^+}$，没有$\mathrm{Na^{2+}}$。
  5. 难：内层$Z-1$个电子的云当作密度正比于$e^{-2r/b}$的球。由高斯定律求$V(r)$，验证两头的极限，证明$V$处处低于$-\frac{e^2}{4\pi\varepsilon_0r}$，因而取定$l$以后，最低的一级都比氢的低，$l$越大差得越少（用径向函数在原点附近像$r^{l+1}$说理）。要用的一条写进题干当已知：取定$l$，满足边界条件的归一化$u$，能量的平均不低于最低一级。链上只有 `parity-and-nodes` 第 6 题叙述过这一类话，那里要$V$在墙边有界，径向方程在$r\to0$处不合，不能直接引；它也只管最低一级，别说「每个能级」。
  6. 难（情境）：碳的$2p^2$。15 个状态分成总轨道角动量、总自旋的三组：9、5、1。用对称的配法说明为什么没有别的组合，洪德定则挑哪一组。
  7. 思考（情境）：铬、铜是例外，钨不是，镧系里一串例外。「规则有例外」和「规则没有用」差在哪里？1869 年门捷列夫没有电子也排出了周期表，还预言了锗，他靠的是什么，量子力学添了什么？
  8. 思考：假如电子没有自旋（或者自旋是$\frac32$），周期表每行多长，第一个「稀有气体」是几号？假如没有泡利原理呢？原子的大小随$Z$怎样变？（最后一问只要量级。）
- **误区候选**：「电子先填满 4s，所以 4s 总比 3d 低」；「电子像住旅馆，各住各的格子」（组态只是中心场近似里的话）。
- **留给后面**：精细结构、$LS$耦合的分裂；选择定则；分子。
- **篇幅风险**：偏高（105）。

### 3.14 `band-structure` 周期势与能带

- **问题**：铜和金刚石都是电子挤得满满的晶体。铜导电，金刚石几乎不导，差二十个上下的数量级。更怪的是铜：电子要穿过一百多层离子才撞一次（热学 `mean-free-path` 第 7 题）。排得满满的离子，怎么好像不存在？
- **链**：有 `symmetries`（加，$\hat T(a)$）、`identical-particles`、`delta-potential`、`observables` 例 1（圆环）、`generalized-uncertainty#thm-common-eigenbasis`。没有 `tunneling`、`scattering-states`、`finite-well`、`atoms`、热学（$\kB T$、玻尔兹曼因子当已知，链过去）、热学 `density-of-states`。
- **主线**：
  1. 模型：独立电子，势能$V(x+a)=V(x)$，$N$个原胞接成一圈（周期性边界，就是 `observables` 例 1 的圆环；热学 `density-of-states` 第 8 题说过为什么可以，旁白）。只讲一维，三维说一句。
  2. 定理（`thm-bloch`，布洛赫定理）：$\hat H$的定态可以选成满足$\psi(x+a)=e^{ika}\psi(x)$的，也就是$\psi=e^{ikx}u(x)$，$u$以$a$为周期；$ka$是$\frac{2\pi}N$的整数倍。**证明写完**：$\hat\tau=\hat T(-a)$和$\hat H$对易，$\hat\tau^N=1$；能量为$E$的定态，用$\frac1N\sum_ne^{-inka}\hat\tau^n$拆成至多$N$份，每份仍是能量$E$的解，或者是 0。不用无穷维的谱定理。读法：每过一格，只多一个相位，概率密度格格相同。边界情况：说的是「可以选成」，简并时$\psi_k$和$\psi_{-k}$的组合不是这个样子。
  3. 起名（`def-bloch-state`、`def-crystal-momentum`、`def-brillouin-zone`）：$\hbar k$叫晶体动量，不是动量的平均值；$k$和$k+\frac{2\pi}a$说的是同一个$\hat\tau$本征值，取$-\frac\pi a<k\le\frac\pi a$。
  4. 这种状态不叫束缚态，也不叫散射态（`bound-states` 约定过）。
  5. 定理（`thm-kronig-penney`）：$V=\beta\sum_n\delta(x-na)$，$q=\frac{\sqrt{2mE}}\hbar$，$P=\frac{m\beta a}{\hbar^2}$，$E>0$时$\cos ka=\cos qa+P\frac{\sin qa}{qa}$。接头用 `delta-potential#def-delta-equation`（那里$\alpha=-\beta$）；它是逐个接头的要求，无穷多个也照用，不引只管有限个的`#thm-delta-cancel`。
  6. 右边超出$[-1,1]$的那些$E$没有状态：能带（`def-energy-band`）、能隙（`def-band-gap`）。能隙里方程仍有解，只是每一个都至少在一头飞涨。定理（`thm-band-edges`）：$P>0$时每个能带的顶都在$qa=n\pi$，$P\to0$能隙闭合成自由粒子，$P\to\infty$能带缩成一条线，回到宽$a$的势阱。
  7. 定理（`thm-band-capacity`）：每个能带恰有$N$个$k$，连自旋放$2N$个电子。
  8. 满带不导电：$E(k)=E(-k)$，$\pm k$的概率流相消，加一点电场，每个状态都占着，没有空位可挪。所以（`def-metal-insulator`）：最高的有电子的带没有满，是金属；正好满、上面隔着能隙，是绝缘体；能隙不大，热能抬上去一点，叫半导体。回答开头的前一半：离子排得整齐，布洛赫波的概率密度格格相同，没有被弹散。
  9. 边界情况：每个原胞电子数是奇数，独立电子的模型一定给金属；是偶数不一定绝缘，三维里带会重叠（镁）。电子互相排斥得厉害时，模型自己会错（氧化钴：每个化学式$27+8=35$个电子，照奇偶该导电，却是绝缘体，旁白。别举氧化镍，它是 36 个，奇偶那条管不到它）。
- **例题**：
  - 例 1（$P=2$、$a=0.30\,\mathrm{nm}$的一列墙）：第一能带从$1.25$到$4.18\,\mathrm{eV}$，能隙$2.79\,\mathrm{eV}$，第二能带到$16.7\,\mathrm{eV}$。每格一个电子，填到第一带的一半，是金属；每格两个，正好填满。
  - 例 2（硅和锗）：能隙$1.12$、$0.67\,\mathrm{eV}$。热激发的载流子个数主要按$e^{-E_{\mathrm g}/2\kB T}$变（当已知），室温下锗约是硅的六千倍；金刚石$5.5\,\mathrm{eV}$，几乎一个也没有。为什么指数里是一半：电子和空位成对出现（一句）。
- **图**：`function-plot`：(1)$\cos x+P\frac{\sin x}x$和$\pm1$两条线，滑块$P$；(2)SVG：$E(k)$在布里渊区里的前三个带，旁边金属、绝缘体、半导体三种填法。图不画第 3 题的$P=\frac{3\pi}2$。
- **术语**：进表 `bloch-theorem`、`crystal-momentum`、`brillouin-zone`、`energy-band`、`band-gap`、`semiconductor`。
- **题目**：
  1. 易：$1.0\,\mathrm{cm}$长的一列原子，相邻$0.25\,\mathrm{nm}$，一个能带连自旋一共放得下多少个电子？$8.0\times10^7$（以$10^7$为单位）。
  2. 易，多选，选 C、D：A「能量在能隙里时，定态薛定谔方程没有解」；B「$N$个原胞的晶体，一个能带至多放$N$个电子」；C「独立电子的模型里，每个原胞有奇数个电子，一定有不满的带」；D「$k$和$k+\frac{2\pi}a$给出同一批布洛赫态」；E「每个原胞有偶数个电子的晶体一定是绝缘体」。
  3. 中：$P=\frac{3\pi}2$、$a=0.250\,\mathrm{nm}$。第一个能隙有多宽？$7.52\,\mathrm{eV}$（上沿正好在$qa=\frac{3\pi}2$，不用数值解；$\frac{\hbar^2}{2m_{\mathrm e}}=0.0381\,\mathrm{eV\cdot nm^2}$）。
  4. 中（情境）：芯片由$300\,\mathrm K$热到$310\,\mathrm K$，硅里热激发的载流子变为几倍（只算指数，$E_{\mathrm g}=1.12\,\mathrm{eV}$）？$2.01$。
  5. 难：推克勒尼希-彭尼的式子；$P$很小时，证明第$n$个能隙约是$\frac{2\beta}a$，和$n$无关。
  6. 难：用一格的转移矩阵证明一般的周期势也有$\cos ka=\frac12\tr M(E)$，$\det M=1$（有$\delta$时，两个解拼成的$W$过每个接头不变，`delta-potential#thm-delta-cancel` 证明里的那一步逐个接头照用，个数不限）；说明能隙里的解每过一格变为同一个倍数。（情境）晶体有尽头，这样的解在表面上就不必扔掉：说明为什么金属、半导体的表面可以有只待在表面的状态（塔姆 1932）。
  7. 思考（情境）：金刚石透明，硅不透明，铜发亮。由能隙各说一句（可见光$1.7$到$3.1\,\mathrm{eV}$）。纯净的刚玉无色，掺一点铬就成红宝石，这个模型少了什么？
  8. 思考（情境）：玻璃没有周期，布洛赫定理用不上，玻璃却也透明、也绝缘。那么能隙到底靠不靠周期？（方向：从一排原子各自的能级靠拢的角度看；只要求说出「周期给$k$，近邻的重叠给带」。）
- **误区候选**：「能隙是晶体里到处有墙挡着」；「绝缘体里没有能动的电子，因为电子都被原子抓牢了」。
- **篇幅风险**：偏高（108）。速度、有效质量、外力下的运动全归下一节，这里一句「见能带中的电子与有效质量」。

### 3.15 `bloch-electrons` 能带中的电子与有效质量（新建）

- **问题**：把锌片放进磁场量霍尔电压，符号反了：好像里面跑的是带正电的东西。锌里能动的只有电子。正电是哪里来的？（电磁学 `magnetic-force-on-currents:64` 许诺由能带理论解释。）
- **链**：有 `band-structure`、`finite-well#def-effective-mass`、`symmetries`、`time-evolution`、霍尔效应（经 `spin`）。没有 `free-particle`、群速度、热学。
- **主线**：
  1. 定理（`thm-bloch-velocity`）：布洛赫态的平均速度是$v=\frac{\expval p}m=\frac1\hbar\dv Ek$。证明写完：$u_k$满足$\bigl[\frac{(\hat p+\hbar k)^2}{2m}+V\bigr]u_k=E_ku_k$，对$k$求导，和$u_k$作内积。读法：它在理想的晶体里不随时间变，没有电阻；电阻来自热振动、杂质（`mean-free-path` 第 7 题）。带边速度是 0。
  2. 定理（`thm-crystal-momentum-force`）：加上匀强力$F$，$\hbar\dv kt=F$。精确的部分：$\comm{\hat H-F\hat x}{\hat\tau}=Fa\hat\tau$，所以$\expval{\hat\tau}$的相位每秒转$\frac{Fa}\hbar$，对任何波包都对；「一直待在同一个带里」是近似，力不太强、能隙不太小时成立。
  3. 定义（`def-band-effective-mass`，沿用 `finite-well` 的「有效质量」，术语仍标那一条）：$\frac1{m^*}=\frac1{\hbar^2}\dv{^2E}{k^2}$，由前两条$m^*\dv vt=F$。**兑现「为什么能并进一个数」**：带底附近$E\approx E_0+\frac{\hbar^2k^2}{2m^*}$；波包由带底附近的$k$拼成时，$\psi\approx u_0(x)\,f(x)$，慢慢变的$f$满足质量是$m^*$的薛定谔方程，外加的势能只要在一格里几乎不变，就原样加进去（思路，完整的在第 6 题）。所以施主、量子阱里可以把电子当自由粒子。它管不到：离带底远；势能一格之内就跳（`finite-well` 的墙边要另说）。
  4. 带顶附近$m^*<0$：推它，它往反方向加速。
  5. 定义（`def-hole`，空穴）：满带缺一个电子。满带总速度是 0，缺了速度为$v$的一个，剩下的合起来是$-v$乘$-e$，正好是一个带$+e$、以$v$运动、质量$-m^*>0$的粒子。回答开头：锌的带填到接近顶。二价、三价的金属两样都有，霍尔电压看谁多。
  6. 布洛赫振荡（`def-bloch-oscillation`）：$k$匀速走，走完一个布里渊区又回来，电子来回振，周期$\frac h{\lvert F\rvert a}$，走不远。为什么导线里看不见：没转完一圈就撞了。
- **例题**：
  - 例 1（$E=E_0-2A\cos ka$）：带底、带顶的$m^*=\pm\frac{\hbar^2}{2Aa^2}$，最大速度$\frac{2Aa}\hbar$。带越窄越「重」。白话：质量说的是电子跳到下一格有多容易，不是电子自己变了。
  - 例 2（锶原子在光晶格里）：激光驻波每$266\,\mathrm{nm}$重复一次，竖直放着。原子受重力，本该掉下去，却来回振动，频率$\frac{mga}h=574\,\mathrm{Hz}$（$m=1.460\times10^{-25}\,\mathrm{kg}$）。2006 年有人数了几千次振动来量$g$。
- **图**：`function-plot`：$E(k)$、$v(k)$、$\frac1{m^*}$三条，滑块带宽；SVG：几乎满的带里一个空位在外力下和电子一起挪，标出空穴的速度。
- **术语**：进表 `hole`、`bloch-oscillation`。「有效质量」仍归 `finite-well`，简介补一句（第 4.4 节）。
- **题目**：
  1. 易：$E=E_0-2A\cos ka$，$A=0.50\,\mathrm{eV}$、$a=0.30\,\mathrm{nm}$。带底的有效质量是$m_{\mathrm e}$的几倍？$0.847$。
  2. 易，多选，选 A、B、E：A「填满的带，全部电子的平均速度是 0」；B「带顶处$\dv{^2E}{k^2}<0$，有效质量是负的」；C「有效质量小，是因为晶体里的电子真的变轻了」；D「$\hbar k$就是电子动量的平均值」；E「没有外力时，理想晶体里布洛赫态的平均速度不随时间变」。
  3. 中：同一个带，电子最快能跑多少？以$10^5\,\mathrm{m/s}$为单位，$4.56$。
  4. 中（情境）：砷化镓和铝镓砷一层一层交替长，人为造出$10.0\,\mathrm{nm}$的周期。加$1.00\times10^6\,\mathrm{V/m}$，布洛赫振荡的频率是多少太赫？$2.42$。每$0.2\,\mathrm{ps}$碰撞一次时看得到吗？换成$a=0.3\,\mathrm{nm}$的天然晶体呢？
  5. 难：补全第 1、2 步；证明一个带里$\frac1{m^*}$对所有$k$求和是 0，所以满带加上外力仍不动。
  6. 难（情境）：$V_{\text{外}}$在一格里几乎不变时，证明第 3 步的包络方程（按带底的$k$展开，略去带间的项，说清略了什么）。晶体里一个杂质的吸引在一格里变得有多快？由此说明砷化镓里的施主为什么可以当成一个大氢原子（半径约$10\,\mathrm{nm}$，已知），金刚石里的为什么差得多。
  7. 思考（情境）：石墨烯里电子的能量近似是$E=\pm\hbar v_0\lvert k-k_0\rvert$，$v_0\approx10^6\,\mathrm{m/s}$。照定义，有效质量是多少？「没有质量的电子」是什么意思，它能被电场加速吗？
  8. 思考（情境）：$0.02\,\mathrm{V/m}$的电场下，铜里一次布洛赫振荡要约$0.6\,\mathrm{ms}$，碰撞隔$2.5\times10^{-14}\,\mathrm s$。把碰撞全去掉，铜会变成超导体，还是绝缘体？（方向：来回振，没有稳定的电流；所以「没有碰撞就导得最好」不对，超导另有来历。）
- **误区候选**：「空穴是一种真的带正电的粒子」；「有效质量是负的，说明能量可以无限低」。
- **篇幅风险**：中（90）。

### 3.16 热学 `quantum-statistics` 费米-狄拉克分布与玻色-爱因斯坦分布

- **问题**：氦-3 和氦-4 化学上没有分别，原子之间的力也一样。冷到$2\,\mathrm K$，氦-4 忽然能毫无阻力地钻过细缝，氦-3 要再冷到千分之几开。差别只在核里多不多一个中子。一个中子怎么管得了整瓶液体？
- **链**：有热学 `grand-canonical`、`ideal-gas-partition-function`（加）、`partition-function`、量子力学 `identical-particles`。没有热学 `density-of-states`、`einstein-solid`、`blackbody-radiation`、`photon-gas`、`fluctuations`、`paramagnetism`：和它们对照都只当旁白，式子当场推出。
- **主线**：
  1. 换系统：不看一个粒子，看**一个单粒子状态**。它和其余的交换粒子，微观态由占据数$n_s$给出（`identical-particles#thm-occupation-numbers`），能量$n_s\varepsilon_s$。定理（`thm-xi-factorizes`）：粒子间不计作用，$\Xi=\prod_s\Xi_s$，各状态的占据数互相独立。`grand-canonical#thm-grand-canonical` 的「系统」取成一个状态，牵连的能量是 0。
  2. 定理（`thm-fermi-dirac`）：$\langle n\rangle=\frac1{e^{(\varepsilon-\mu)/\kB T}+1}$。正是 `grand-canonical` 第 1 题的样子，说穿。$\varepsilon=\mu$时是$\frac12$；$T\to0$变成台阶；$\varepsilon$、$\mu$挪同一个零点不变。
  3. 定理（`thm-bose-einstein`）：$\langle n\rangle=\frac1{e^{(\varepsilon-\mu)/\kB T}-1}$，**要$\mu$低于最低的$\varepsilon$**，不然和不收敛（`grand-canonical` 提过一句）。
  4. 说穿三处：振子的$\langle n\rangle$（热学 `einstein-solid`）、每个模式的平均光子数（`blackbody-radiation`、`photon-gas` 例 2）就是$\mu=0$的玻色分布，$n$份能量看成$n$个玻色子。$\mu=0$是因为光子数不守恒（`photon-gas#thm-photon-thermodynamics` 的证明），这里只指过去。
  5. 定理（`thm-classical-limit`）：$e^{(\varepsilon-\mu)/\kB T}\gg1$对每个状态都成立时，两种都约是$e^{-(\varepsilon-\mu)/\kB T}$，相对误差约$\langle n\rangle$；对气体，这等价于$\frac NV\lambda_{\mathrm{th}}^3\ll1$，$\ln\Xi$、$\ln Z$回到$\frac{Z_1^N}{N!}$。所以真正的界线是「平均占不到一个」，不是「温度高」：同样冷，稀的气体仍是经典的。
  6. 定理（`thm-quantum-virial`）：内部只有一个状态、没有作用的气体，$\frac{pV}{N\kB T}\approx1\pm\frac{N\lambda_{\mathrm{th}}^3}{2^{5/2}V}$，费米子取正、玻色子取负；对应$\ln Z$多或少$\frac{N^2\lambda_{\mathrm{th}}^3}{2^{5/2}V}$。兑现 `ideal-gas-partition-function` 那句「零点几倍」（$2^{-3/2}\approx0.354$再除以 2）。自旋$\frac12$时再除以 2。用的是$Z_1\bigl(\frac T2\bigr)$，链上现成。
  7. $\mu$由总粒子数定：$N=\sum_s\langle n_s\rangle$。粒子数固定的真实气体，照 `grand-canonical` 第 8 题的说法，大系统里没有差别。
  8. 起伏：$\langle n^2\rangle-\langle n\rangle^2=\langle n\rangle(1\mp\langle n\rangle)$，费米子比经典的小，玻色子的大。玻色的那一个，`photon-gas` 第 7 题已经对一个模式的光证过（$\sigma_\varepsilon^2=h\nu\langle\varepsilon\rangle+\langle\varepsilon\rangle^2$，也说过光子爱挤在同一个模式里），那一节在链外，这里照自己的办法推，旁白回指；第 8 题别再问同一层。
- **例题**：
  - 例 1（同一条线，三种数法）：$\frac{\varepsilon-\mu}{\kB T}$取 1、2、5，列费米、玻耳兹曼、玻色三个数（1 处：$0.269$、$0.368$、$0.582$），说明到 5 时只差不到百分之一。
  - 例 2（氦原子扎堆）：2007 年，把冷的亚稳态氦-4、氦-3 原子团先后落到同一个探测器上，数同时到达的对数。氦-4 比碰巧的多，氦-3 比碰巧的少。由第 8 步解释，写明原子之间的力帮不上忙（两种一样），理想的极限是 2 倍和 0，实际因为分辨不够只差百分之几。
- **图**：`function-plot`：三条$\langle n\rangle$随$\frac{\varepsilon-\mu}{\kB T}$，玻色的只画正的一侧；另一幅费米分布，滑块$T$。
- **术语**：进表 `fermi-dirac-distribution`、`bose-einstein-distribution`。「占据数」链上，标热学没有，标量子力学的 id。
- **题目**：
  1. 易（情境）：半导体里一个只放得下一个电子的杂质能级（不计自旋的重数），比$\mu$高$0.100\,\mathrm{eV}$，$300\,\mathrm K$。占着的概率？$0.0205$（取$\kB=8.617\times10^{-5}\,\mathrm{eV/K}$）。
  2. 易，多选，选 B、E：A「费米子的平均占据数可以大于 1」；B「费米子，$\varepsilon=\mu$的状态平均占一半（$T>0$）」；C「玻色气体的$\mu$可以高于最低的能级」；D「$T\to0$时费米分布处处趋于$\frac12$」；E「$e^{(\varepsilon-\mu)/\kB T}\gg1$时，两种分布都近似是玻尔兹曼的样子」。
  3. 中：一个玻色子状态平均占 5 个。$\frac{\varepsilon-\mu}{\kB T}$是多少？正好空着的概率？$(0.182,\ 0.167)$。解答点出：平均是 5，最可能的却是 0。
  4. 中（情境）：低温实验用氦-3 气。$4.2\,\mathrm K$、1 标准大气压，当理想气体（自旋$\frac12$），$\frac{pV}{N\kB T}$比 1 高百分之几？$1.82$。解答：真实的氦因为原子相吸，偏离更大，这只是量子统计那一份。
  5. 难：证明第 1、8 步；对巨势求导得$p$，证明$pV=\frac23U$对两种气体都成立（$\varepsilon\propto V^{-2/3}$）。
  6. 难：由$\ln\Xi=\pm\sum_s\ln\bigl(1\pm e^{(\mu-\varepsilon_s)/\kB T}\bigr)$展开到第二项，消去$\mu$，推第 6 步。
  7. 思考（情境）：1924 年玻色把光子一格一格地数，一个「看起来的错误」（不把两个光子编号）得出了普朗克定律；1926 年费米、狄拉克得到另一种。`classical-probability` 第 8 题说三种规定里选哪一种要问实验。读完全同粒子，还是要问实验吗？问的是什么？
  8. 思考（情境）：1956 年汉伯里·布朗和特威斯用两台探照灯反射镜对准天狼星，靠光子「扎堆」量出它的角直径。许多人不信：两个光子互不影响，怎么会一起来？用第 8 步答。激光为什么不扎堆？
- **误区候选**：「$\mu$是费米子能量的上限」；「玻色子互相吸引，所以爱挤在一起」。
- **留给后面**：费米能、简并（`fermi-gas`）；$\mu$碰到最低能级（`bose-einstein-condensation`）。
- **篇幅风险**：中（100）。

### 3.17 热学 `fermi-gas` 简并费米气体

- **问题**：照能量均分，铜里能跑的电子该给热容添$\frac32R$，和原子振动的一半一样多。实测只有它的六十分之一（`debye-model` 第 8 题）。可是这些电子跑得飞快，每秒一千多千米，是热运动该有的十几倍。跑得这么快，为什么却不收热？
- **链**：有热学 `quantum-statistics`、`density-of-states`、数学分析 `fourier-convergence`（$\sum\frac{(-1)^{n+1}}{n^2}$）。没有电磁学 `magnetization`（磁化率$\chi=\frac{\mu_0M}B$在第 8 题当场写明）、`debye-model`、`photon-gas`、`paramagnetism`、`mean-free-path`、能带两节：旁白。
- **主线**：
  1. 模型：把金属里能跑的电子当盒子里的自由电子，不计离子和彼此的排斥。写明这很大胆，为什么还管用一半：离子排得整齐（量子力学 `band-structure`），排斥被屏蔽（旁白）。
  2. 定义（`def-fermi-energy`）：$T=0$时从低往上填，填到的能量$\varepsilon_{\mathrm F}$。定理（`thm-fermi-energy`）：$\varepsilon_{\mathrm F}=\frac{\hbar^2}{2m}\bigl(3\pi^2\frac NV\bigr)^{2/3}$，由 `density-of-states#thm-dos-particle` 乘自旋的 2（`#thm-dos-multiplicity`）。$k_{\mathrm F}$、$v_{\mathrm F}$、$T_{\mathrm F}=\frac{\varepsilon_{\mathrm F}}{\kB}$；波数空间里的费米球（`def-fermi-surface`）。只看数密度，不看多大一块。
  3. 定义（`def-degenerate-gas`）：$T\ll T_{\mathrm F}$叫简并的费米气体。**「简并」在这里和「简并度」是两回事**，说一句。
  4. 定理（`thm-fermi-ground-energy`）：平均能量$\frac35\varepsilon_{\mathrm F}$。定理（`thm-degeneracy-pressure`，简并压）：$p=\frac25\frac NV\varepsilon_{\mathrm F}\propto\bigl(\frac NV\bigr)^{5/3}$，由$-\pdvc UVN$。绝对零度也有；不来自静电，也不来自热。兑现 `infinite-well` 第 8 题。
  5. 粗估热容：只有$\varepsilon_{\mathrm F}$上下$\kB T$以内的能挪，约占$\frac T{T_{\mathrm F}}$，每个收$\kB T$，所以$C\sim N\kB\frac T{T_{\mathrm F}}$。回答开头。
  6. 定理（`thm-electron-heat-capacity`）：$T\ll T_{\mathrm F}$，$C_V\approx\frac{\pi^2}3\kB^2T\,g(\varepsilon_{\mathrm F})=\frac{\pi^2}2N\kB\frac T{T_{\mathrm F}}$，相对误差$\bigl(\frac T{T_{\mathrm F}}\bigr)^2$的量级。**证最低一阶，不证一般的索末菲展开**：$\varepsilon_{\mathrm F}$附近$g$当常数，$\int\frac{x^2e^x}{(e^x+1)^2}\dd x=\frac{\pi^2}3$（几何级数加$\sum\frac{(-1)^{n+1}}{n^2}=\frac{\pi^2}{12}$：$x^2$的傅里叶级数在$x=0$处取值，见数学分析 `fourier-convergence` 第 3 题，依据是那里的 `#thm-dirichlet`；经 `parseval` 在链上。不引 `parseval#thm-parseval-continuous`：由它求$\sum\frac1{n^2}$要取$f(x)=x$，延拓以后有跳跃，它不管）。$g$的斜率只在下一阶进来，连同$\mu\approx\varepsilon_{\mathrm F}\bigl[1-\frac{\pi^2}{12}\bigl(\frac T{T_{\mathrm F}}\bigr)^2\bigr]$放第 6 题。起名索末菲展开，只加锚点。
  7. 边界情况：$T\gg T_{\mathrm F}$回到经典气体；普通的费米气体要么极冷要么极密才简并。
- **例题**：
  - 例 1（铜）：$\frac NV=8.5\times10^{28}\,\mathrm{m^{-3}}$，$\varepsilon_{\mathrm F}=7.05\,\mathrm{eV}$、$T_{\mathrm F}=8.2\times10^4\,\mathrm K$、$v_{\mathrm F}=1.57\times10^6\,\mathrm{m/s}$（兑现 `mean-free-path` 第 7 题的$1.6\times10^6$）、简并压约$38\,\mathrm{GPa}$，三十多万个大气压。电子为什么不冲出来：离子拉着。
  - 例 2（六十分之一）：铜的$C_{\text{电子}}=\gamma_{\mathrm e}T$，算出$\gamma_{\mathrm e}=0.50\,\mathrm{mJ/(mol\cdot K^2)}$，实测$0.69$；室温是$\frac32R$的$1.2\%$（算）、$1.7\%$（测），正是六十分之一。差的 1.4 倍说明电子的有效质量不等于$m_{\mathrm e}$（旁白）。原子振动那一项见 `debye-model`，不重写。
- **图**：SVG：波数空间的费米球（切面，圆边上一圈薄层涂色）；`function-plot`：$g(\varepsilon)f(\varepsilon)$，滑块$\frac T{T_{\mathrm F}}$，看只有边上变。
- **术语**：进表 `fermi-energy`、`fermi-temperature`、`degenerate-fermi-gas`、`degeneracy-pressure`。「费米球」「索末菲展开」只加锚点；「波数空间」已在表里，标。
- **题目**：
  1. 易：钠每立方米有$2.54\times10^{28}$个能跑的电子，费米能是多少 eV？$3.15$。
  2. 易，多选，选 A、D：A「数密度变为 2 倍，费米能变为$2^{2/3}$倍」；B「绝对零度时，金属里的电子都停下来」；C「简并压来自电子之间的静电排斥」；D「温度远低于$T_{\mathrm F}$，体积不变，电子的热容近似和$T$成正比」；E「室温下，铜里一个能跑的电子平均动能约是$\frac32\kB T$」。
  3. 中（情境）：液态氦-3 的密度是$81.9\,\mathrm{kg/m^3}$，原子自旋$\frac12$，质量$3.016\,\mathrm u$。当作没有作用的费米气体，$T_{\mathrm F}$是多少开？$4.96$。解答：所以它要冷到远低于几开才是简并的，和氦-4 不一样。
  4. 中（情境）：钠的$\gamma_{\mathrm e}$实测是$1.38\,\mathrm{mJ/(mol\cdot K^2)}$。要自由电子的式子对得上，电子的质量得取$m_{\mathrm e}$的几倍（$\gamma_{\mathrm e}\propto m$）？$1.23$。
  5. 难（情境）：体积模量$B=-V\pdvc pV{T,N}=\frac53p$。算钠、铝、铜，得$8.5$、$226$、$64\,\mathrm{GPa}$，和实测的约$6.3$、$76$、$140\,\mathrm{GPa}$比。量级都对，倍数差在哪里？（离子也在拉、在挤：钠偏高一点，铝高到三倍，铜却低一半多，因为里面 d 电子的满壳层互相顶着。）
  6. 难：$\mu$随温度的变化和$g$的斜率都算进来，重证第 6 步；二维（$g$是常数）时$\mu$怎样变，能精确写出来吗？
  7. 思考（情境）：19 世纪末，德鲁德用电子气说通了导电、导热，两者之比和实验差不多，热容却差几十倍。索末菲 1928 年换成费米分布，为什么热容改了，比值几乎没变？（方向：两处错差不多相消：室温下热容只有经典值的约$\frac1{80}$，速率的平方却是经典值的一百多倍，比值只差两倍上下。）
  8. 思考（情境）：传导电子各带一个玻尔磁子，却不服从居里定律，磁化几乎不随温度变，也弱得多。照「只有边上能动」解释，估出$\chi\sim\mu_0\mu_{\mathrm B}^2g(\varepsilon_{\mathrm F})/V\approx1.2\times10^{-5}$。它和热容是不是同一件事？（`paramagnetism` 的定理为什么要写「各占一个格点」，回指。）
- **误区候选**：「费米能是电子热运动的能量」；「加热就能让所有电子都动得更快」。
- **留给后面**：白矮星（一句指过去）；超导不提。
- **篇幅风险**：偏高（105）。

### 3.18 热学 `bose-einstein-condensation` 玻色-爱因斯坦凝聚

- **问题**：1995 年，人们把一团铷原子冷到一千万分之一开上下。磁阱里，最低两级只差几个十亿分之一开。照玻尔兹曼的算法，原子该摊在上万个状态里（$\bigl(\frac{\kB T}{\hbar\bar\omega}\bigr)^3$，$100\,\mathrm{Hz}$的阱在$10^{-7}\,\mathrm K$约九千，在$2\times10^{-7}\,\mathrm K$约七万）。实际上一大半挤进了同一个。为什么「太热」的时候就全挤下去了？
- **链**：有热学 `quantum-statistics`、`density-of-states`、`ideal-gas-partition-function`（第 1、4 题）、量子力学 `oscillator-ladder`、`three-dimensional-box`。没有 `fermi-gas`（同一波）、`photon-gas`、`phase-transitions`、`fluctuations`、量子力学 `free-particle`。
- **主线**：
  1. 粒子数固定，降温时$\mu$往上爬，但不能碰到最低的能级$\varepsilon_0$。所以$\mu$爬到头时，激发态至多装多少，是有数的。
  2. 定理（`thm-excited-capacity`）：匀强箱、内部一个状态，激发态至多装$N_{\text{激}}^{\max}=2.612\frac V{\lambda_{\mathrm{th}}^3}$。用`density-of-states#thm-dos-particle`，$\int_0^\infty\frac{\sqrt x}{e^x-1}\dd x=\frac{\sqrt\pi}2\sum n^{-3/2}$，展开成几何级数逐项积分（各项为正，可以换次序，说一句）。
  3. **为什么要把最低的状态单独拿出来**，三句分开说：（甲）换成积分时，$g(\varepsilon)\propto\sqrt\varepsilon$在 0 处是 0，等于把它丢了（回指 `density-of-states:125` 那句「积分看不见」）；平时丢一个状态不要紧。（乙）$\mu$离$\varepsilon_0$只差$\frac{\kB T}{N_0}$时，它一个就装$N_0\sim N$个。（丙）别的状态不用单独拿：第一激发态离$\varepsilon_0$隔着$\frac{h^2}{mV^{2/3}}$的量级，至多装$N^{2/3}$的量级，占的份额随$N$变大趋于 0，积分照旧管用。例：边长$100\,\mu\mathrm m$的箱、$10^7$个铷原子、$\frac{T_{\mathrm c}}2$，基态约$6.5\times10^6$个，第一激发态每个状态约五千个。
  4. 定义（`def-bose-einstein-condensation`）、定理（`thm-condensation-temperature`）：$T_{\mathrm c}=\frac{h^2}{2\pi m\kB}\Bigl(\frac N{2.612V}\Bigr)^{2/3}$，等价于$\frac NV\lambda_{\mathrm{th}}^3=2.612$（兑现 `ideal-gas-partition-function` 第 1 题「热波长追上间距」）。$T<T_{\mathrm c}$时$\frac{N_0}N=1-\bigl(\frac T{T_{\mathrm c}}\bigr)^{3/2}$。严格的转折只在$N\to\infty$、密度不变时才有；有限个原子是陡但光滑的。
  5. $T<T_{\mathrm c}$时压强只和温度有关（多出来的都进了基态，不出力）：理想气体的假象，压缩不费力，真实的原子相斥才稳得住。
  6. 二维匀强箱（`thm-no-2d-condensation`）：$g$是常数，$\int_0\frac{\dd x}{e^x-1}$在 0 处发散，激发态装得下任意多，$T>0$都不凝聚。一维更是。
  7. 谐振子阱（`thm-trap-condensation`）：$g(\varepsilon)=\frac{\varepsilon^2}{2(\hbar\bar\omega)^3}$（数三个非负整数的和，当场数），$\kB T_{\mathrm c}=0.941\,\hbar\bar\omega N^{1/3}$，$\frac{N_0}N=1-\bigl(\frac T{T_{\mathrm c}}\bigr)^3$，$\bar\omega$是三个角频率的几何平均。和匀强箱的差别：幂不同；二维的阱反而可以凝聚；凝聚的原子挤在阱心，照片上中间冒出一个尖峰。
  8. 界线：理想气体不管原子间的作用。真实的凝聚体里作用使凝聚的一团胀大几倍，$T_{\mathrm c}$只低百分之几。液氦作用太强，只能说「有关」。光子数不守恒，冷下去是变少，不凝聚。
- **例题**：
  - 例 1（一百万个铷原子）：$\bar\omega=2\pi\times100\,\mathrm{Hz}$，$N=1.0\times10^6$，$T_{\mathrm c}=451\,\mathrm{nK}$，是能级间隔（$4.8\,\mathrm{nK}$）的九十多倍。阱心的密度约$1.2\times10^{20}\,\mathrm{m^{-3}}$，只有空气的二十万分之一。这是这类实验常见的数。白话：凝聚不是「冷到只剩最低一级可占」，是上面装不下了。
  - 例 2（量凝聚的比例）：关掉阱让原子飞开，热的散成圆而宽的一团，凝聚的在中间、按阱的形状先扁后长。给出$T=0.7T_{\mathrm c}$，阱里$66\%$、匀强箱里$41\%$。1995 年康奈尔、维曼（铷）和克特勒（钠），2001 年诺贝尔奖；爱因斯坦 1924—1925 年由玻色的数法预言。
- **图**：`function-plot`：$\frac{N_0}N$随$\frac T{T_{\mathrm c}}$两条（$\frac32$次和 3 次）；SVG：装不下的「架子」示意：激发态的容量随温度缩小，多出来的落到最下面一层。
- **术语**：进表 `bose-einstein-condensation`、`condensation-temperature`。
- **题目**：
  1. 易：匀强箱里的理想玻色气体，$75.0\%$的原子在基态，$\frac T{T_{\mathrm c}}$是多少？$0.397$。
  2. 易，多选，选 A、B：A「$T<T_{\mathrm c}$，体积和温度不变，再加原子，激发态里的总数几乎不变」；B「二维匀强箱里的理想玻色气体，大到可以换成积分时，$T>0$都不凝聚」；C「要凝聚，$\kB T$得比最低两级的间隔小」；D「凝聚靠的是原子之间的吸引」；E「空腔里的光子，冷到够低也会凝聚到最低的模式」。
  3. 中（情境）：$2.00\times10^5$个铷-87，阱的平均频率$80.0\,\mathrm{Hz}$。$T_{\mathrm c}$是多少 nK？$211$（取$0.941$这个系数时答案同，写稿时按题面算）。
  4. 中（情境）：有人想让电子偶素凝聚：它的质量只有$2m_{\mathrm e}$，寿命却只有$142\,\mathrm{ns}$。做到每立方米$1.00\times10^{24}$个、自旋都取同一个状态，$T_{\mathrm c}$是多少开？$14.6$（$\frac NV$、$m$照题面，写稿时重算到位）。和铷比，高在哪里？
  5. 难：算第 2 步的积分；证明$T<T_{\mathrm c}$时$U=0.770\,N\kB T_{\mathrm c}\bigl(\frac T{T_{\mathrm c}}\bigr)^{5/2}$，热容在$T_{\mathrm c}$处约$1.93N\kB$，比经典的$\frac32$还大。
  6. 难：证明第 3 步（丙）：长$L$的箱，最低的几个激发态各装$N^{2/3}$的量级；推$d$维、$\varepsilon\propto k^s$时凝聚的条件是$d>s$，和谐振子阱的条件对照。
  7. 思考（情境）：液氦-4 当理想气体，$T_{\mathrm c}=3.13\,\mathrm K$，它变成超流的温度是$2.17\,\mathrm K$（`ideal-gas-partition-function` 第 4 题给过另一个估法）。1938 年伦敦凭这个接近说超流和凝聚有关。这个证据强不强？还要什么证据？（方向：氦-3 在同样温度不超流；中子散射说基态只占约一成，暂找不到来源。）
  8. 思考（情境）：1997 年两团独立造出来的凝聚体，叠在一起出现明暗条纹。两只独立的灯泡不会。为什么凝聚体可以？「相位」是谁的相位，每次做条纹的位置一样吗？
- **误区候选**：「凝聚就是变成液体」；「所有的原子都停在同一个地方」（同一个状态，不是同一点）。
- **篇幅风险**：偏高（108）。

### 3.19 热学 `white-dwarfs` 白矮星与钱德拉塞卡极限（新建）

- **问题**：天狼星旁边有一颗伴星，质量和太阳差不多，个头却和地球差不多。它早已不烧了，还在一年年变冷。普通的星星靠热的气体撑着，它冷下去，为什么不塌？
- **链**：有热学 `fermi-gas`、牛顿力学 `shell-theorem`、狭义相对论 `four-momentum#thm-energy-momentum`、`gravitational-potential`。没有广义相对论、流体静力学（`fluid-statics` 在链上，但不用微分方程）、核物理。
- **主线**：
  1. 里面有什么：平均$2.8\times10^9\,\mathrm{kg/m^3}$，原子早挤碎了，电子公有。每两个核子配一个电子（碳、氧），$N_{\mathrm e}=\frac M{2m_{\mathrm u}}$。电子的$\varepsilon_{\mathrm F}$约二三百$\mathrm{keV}$（准确的数是第 3 题的答案，讲解里不写），中心温度取$10^7\,\mathrm K$的量级，$\kB T$约$1\,\mathrm{keV}$：表面热得发白，电子却是「冷」的。所以变冷几乎不影响压强。回答开头。核子重得多，简并压小得多，只管重量。
  2. 定理（`thm-self-gravity`）：均匀球把自己从无穷远一层层搬拢，引力势能$-\frac{3GM^2}{5R}$（球壳定理，写完）。
  3. 模型：当作均匀的球，总能量$E(R)=\frac A{R^2}-\frac B R$，$A=\frac35N_{\mathrm e}\frac{\hbar^2}{2m_{\mathrm e}}\bigl(\frac{9\pi}4N_{\mathrm e}\bigr)^{2/3}$，$B=\frac35GM^2$。最低处$R=\frac{2A}B$。定理（`thm-white-dwarf-radius`）：$R\propto M^{-1/3}$，越重越小。写明模型：密度均匀，不计静电、转动；真的密度由里往外降，系数差一两成，幂不变。
  4. 压紧以后电子变快。$p_{\mathrm F}=\hbar(3\pi^2n_{\mathrm e})^{1/3}$和$m_{\mathrm e}c$比：太阳质量那么重时已经差不多（约$1.1$）。所以要用$\varepsilon=\sqrt{p^2c^2+m_{\mathrm e}^2c^4}$，电子没有非相对论时那么「硬」。
  5. 极端相对论时$\varepsilon\approx pc$，总能量$E\approx\frac{A'-B}R$，两项都按$\frac1R$：$A'>B$就胀开、回到非相对论的一段再停住，$A'<B$就一直缩。定理（`thm-chandrasekhar`，均匀球的模型）：$M_{\text{限}}=\frac{\text{常数}}{(2m_{\mathrm u})^2}\Bigl(\frac{\hbar c}G\Bigr)^{3/2}\approx1.75M_\odot$；密度照实际的分布算是$1.44M_\odot$（当已知）。读法：$R$不出现，所以没有哪个半径能救它；只由$\hbar$、$c$、$G$和核子质量定。
  6. 超过以后：电子压进质子变成中子，中子简并压加核力撑住，成中子星，半径十几千米；再重连它也撑不住，见广义相对论 `black-holes`（旁白）。中子星上引力强到牛顿的式子要改，这里的办法只给量级。
- **例题**：
  - 例 1（天狼星 B）：$1.02M_\odot$。非相对论的均匀球给$7.2\times10^3\,\mathrm{km}$，实测约$5.6\times10^3$（和已写的广义相对论 `gravitational-redshift` 第 8 题一致：那里由引力红移$80\,\mathrm{km/s}$算出这个数），地球$6.4\times10^3$。用相对论的能量数值求最低处，得$5.0\times10^3$。说明每一步改了什么。
  - 例 2（上限）：把$A'=\frac34\hbar cN_{\mathrm e}\bigl(\frac{9\pi}4N_{\mathrm e}\bigr)^{1/3}$代进去，算出$1.75M_\odot$。1930 年钱德拉塞卡十九岁，去英国的船上算出上限（准确的系数他后来才给出）。
- **图**：`function-plot`：(1)$E(R)$三条（质量小、近极限、超过），滑块$M$；(2)$R$随$M$，非相对论的$M^{-1/3}$和到$M_{\text{限}}$处落到 0 的那条。
- **术语**：进表 `white-dwarf`、`chandrasekhar-limit`。
- **题目**：
  1. 易：两颗白矮星，质量$0.60$、$1.02M_\odot$，都当非相对论的。轻的半径是重的几倍？$1.19$。
  2. 易，多选，选 D、E：A「白矮星越重越大」；B「撑住它的主要是热气体的压强」；C「上限来自离子之间的静电排斥有限」；D「电子都远低于光速时，半径和$M^{-1/3}$成正比（成分相同）」；E「它慢慢变冷，几乎不改变大小」。
  3. 中（情境）：天狼星 B 的质量、半径都量得出来，算得平均每立方米有$8.3\times10^{35}$个电子，这时$\frac{p_{\mathrm F}}{m_{\mathrm e}c}=1.123$。费米动能（总能量减去静能$511\,\mathrm{keV}$）是多少 keV？$257$。和中心的$\kB T$（$10^7\,\mathrm K$，约$0.9\,\mathrm{keV}$）比，它是冷的还是热的？
  4. 中（情境）：换成铁做的（每 56 个核子配 26 个电子），上限是碳氧的几倍？$0.862$。
  5. 难：证明第 2 步；推$E(R)$的两个系数，验算例 1。
  6. 难：$\frac{\hbar c}{G}$和核子质量拼出$M_{\text{限}}$的量级、半径的量级$\frac\hbar{m_{\mathrm e}c}\bigl(\frac{\hbar c}{Gm_{\mathrm u}^2}\bigr)^{1/2}$；证明极端相对论时$p=\frac13u$，所以压强的幂是$\frac43$，正好和引力要的幂一样。
  7. 思考（情境）：Ia 型超新星：白矮星从伴星吸来物质，接近$1.4M_\odot$时整颗炸掉，亮度差不多都一样，天文学家拿它当量距离的标准烛光。为什么「差不多一样」说得通？哪些事会让它不那么一样？（实际炸的时候多半还没真到极限，另有两颗相撞的说法，口径写成「一种说法」。）
  8. 思考（情境）：1935 年 1 月爱丁顿当众说，自然里该有一条定律，不许星星做这样荒唐的事。他还怀疑极端相对论的式子用错了。当时该拿什么来判断？后来哪些观测说了话？（引语照大意转述，不加引号。）
- **误区候选**：「不相容原理是一种力，所以可以无限大」；「冷了就该塌」。
- **篇幅风险**：低到中（85）。

### 3.20 `composite-systems` 两个系统合起来（新建，用户 2026-12-23 批的）

内容是从第 3.9 节（原来的第 1 到 3 步）、第 3.10 节（原来的第 1、2、4 步）挪来的，锚点名沿用，另补一条内积的定义和一条「两边一起测」的定理。排在第 2 波。

- **问题**：2017 年，卫星「墨子号」把成对的光子分开送，一个到青海德令哈，一个到云南丽江，两地相隔约 1200 千米。德令哈的人一测，丽江那个光子的状态马上变了。那么德令哈的人换一种测法，丽江的人看得出来吗？
- **链**：有 `measurement`、`observables`、`hilbert-space`、`wavefunction`、`photons`、`infinite-well`、`momentum-operator`（对易子）、线性代数 `tensor-product`、概率论 `independence`、`conditional-probability`、`expectation`。没有自旋、角动量、`time-evolution`、`generalized-uncertainty`（同层，别引）、`central-potentials`、`three-dimensional-box`、`free-particle`、概率论 `linearity-of-expectation`、`covariance`、光学 `polarization`、`jones-calculus`。所以两能级系统只用光子的线偏振（`measurement` 第一段给的$\ket x$、$\ket y$、$\ket\theta$）和一般的两能级系统；圆偏振、波片、自旋都不用，连一句话的例子也不举。
- **主线**：
  1. 各写各的，够不够？两个互不相干的光子，偏振沿$\theta_1$、$\theta_2$，各遇一片沿$x$的偏振片，都过去的概率是$\cos^2\theta_1\cos^2\theta_2$。所以「1 在$\ket{\theta_1}$、2 在$\ket{\theta_2}$」写成$\ket{\theta_1}\ket{\theta_2}$，像括号相乘那样展开，系数正好也相乘。`measurement` 第 7 题当已知用过这种写法，这里说来历。再看墨子号那种光子对（理想化，两边都沿$x$测，总是一个过一个不过；都沿$45^\circ$测，总是同过同不过）。没有一个$\ket a\ket b$合得上：沿$x$从不同过，就有一个光子沿$y$；从不同不过，就有一个沿$x$；于是只能是$\ket x\ket y$或$\ket y\ket x$，沿$45^\circ$测却是四种读数各$\frac14$。状态空间得比「各写各的」大。
  2. 假设（`def-composite-system`，复合系统）：系统 1、2 的状态空间是$V_1$、$V_2$，合起来的状态空间是$V_1\otimes V_2$（`tensor-product#def-tensor-product`），$\ket a\otimes\ket b$表示「1 在$\ket a$、2 在$\ket b$」，简写$\ket a\ket b$、$\ket{ab}$。为什么是乘不是加：每个基矢配每个基矢，都是可以处在的状态；叠加又都算状态（`hilbert-space#def-quantum-state`）。维数相乘，$n$个两能级系统是$2^n$维。边界情况四条：先后有别，$\ket{xy}$和$\ket{yx}$是两个状态（`tensor-product` 误区 3）；三个以上照样乘下去，也可以先把其中两个并成一个；「系统」不必是两个粒子，一个光子的偏振和它走哪条路也行；两个光子要有办法编号，这里拿走的路来编，两个同种粒子挤在一起时另有规矩，见全同粒子（旁白）。两个粒子在直线上，$V_1\otimes V_2$里的矢量就是两元函数$\Psi(x_1,x_2)$，$\ket a\ket b$是$\psi_a(x_1)\psi_b(x_2)$，$\lvert\Psi\rvert^2$是两个位置合在一起的概率密度（二重积分在链上，概率论 `joint-distributions` 不在，当场说一句：在一块区域上积分，就是两个位置落在那里的概率）；`central-potentials` 第 5 题当已知用的就是它（旁白，不在链上）。
  3. 定义（`def-composite-inner-product`）：$(\bra a\bra b)(\ket c\ket d)=\braket ac\braket bd$，再按线性推广。为什么：两边各不相干时，「1 是不是$\ket a$、2 是不是$\ket b$」的概率该相乘。两边的正交规范基两两相乘，就是合起来的正交规范基，当场一行证完。顺带规定只和一边作内积：$(\bra a\otimes1)\ket c\ket d=\braket ac\ket d$，剩下的是 2 的一个矢量，$1\otimes\bra b$同样；第 7、8 步要用。`tensor-product` 是有限维、实数写的，这里换成复数、照样成立；无穷维说「按长度收敛补全」，照物理的办法用。
  4. 定义（`def-operator-on-factor`）：$(\hat A\otimes1)\ket a\ket b=(\hat A\ket a)\ket b$，按线性推广，简写$\hat A_1$；只管 2 的写$\hat B_2$。仍是厄米的，本征值和$\hat A$的一样，每个的本征空间却大了$\dim V_2$倍，所以只测一个，本征值必有重复。$\hat A_1$和$\hat B_2$总对易。$\hat A_1\hat B_2$的读数是两边读数的乘积，$\hat A_1+\hat B_2$的是和（以后的总角动量就是后一种，旁白）。只对 1、只对 2 各做各的，直积态还是直积态；要变成别的，得有把两个连在一起的作用。
  5. 定义（`def-entangled-state`）：写得成一个$\ket a\ket b$的叫直积态，写不成的叫纠缠态（薛定谔 1935 年起的名）。定理（`thm-product-criterion`）：两个两能级系统，$\sum c_{jk}\ket{e_j}\ket{f_k}$是直积态，当且仅当$c_{11}c_{22}=c_{12}c_{21}$，用哪组正交规范基都一样。讲解给思路：系数表的一行是另一行的倍数（秩是 1），完整证明是第 5 题（1）。维数更高时看秩是不是 1（`tensor-product` 第 6 题）。「写成了两项之和」不说明什么，$\ket x\ket x+\ket x\ket y$并得成一项。边界情况：纠缠不纠缠，要先说清分成哪两个系统。顺带补上 `measurement` 第 7 题「更一般的机器结论也一样，这里不证」：机器带着自己的状态，把$\ket x$、$\ket y$各抄成两份，放进$\ket{45^\circ}$，出来的里面没有$\ket x\ket y$这一项；两份$\ket{45^\circ}$却有，不管机器最后停在什么状态。
  6. 定理（`thm-joint-probability`）：$\hat A$、$\hat B$各有一组本征态组成正交规范基，状态归一化，1 上测$A$、2 上测$B$，得到$a$、$b$的概率是$\bigl\lvert(\bra a\bra b)\ket\psi\bigr\rvert^2$，本征值有重复时把相应的项加起来。证明：两个读数一起记，就是按$\ket a\ket b$这组基作一次测量：给每一对读数配一个不同的数作本征值，用 `measurement#def-measurement-rule`。别拿$\hat A_1\hat B_2$当这个量：几对读数的乘积可能相同，那时测它比分别测两边知道得少，测后状态也可能不一样。直积态里，它等于两边各自的概率相乘，读数独立（`independence#def-independent`），$\expval{\hat A_1\hat B_2}=\expval{\hat A}\expval{\hat B}$（直接由内积拆开，不引概率论的定理，那条不在链上）。纠缠态里一般不相乘，开头那对就是。光子测完被吸收也不要紧，概率照算。
  7. 定理（`thm-partial-measurement`）：把状态按 1 的本征态收拾成$\ket\psi=\sum_n\ket{a_n}\ket{\phi_n}$，$\ket{\phi_n}=(\bra{a_n}\otimes1)\ket\psi$，不归一化。只测$A$，得$a_n$（没有重复）的概率是$\lVert\phi_n\rVert^2$，测后是$\ket{a_n}\ket{\phi_n}$再归一化；有重复时留下所有读数相符的项。证明：就是测$\hat A\otimes1$，用 `measurement#def-measurement-rule`、`#def-collapse` 的投影写法。条件照抄：$\hat A$有一组本征态组成正交规范基，状态归一化，测量理想，系统没有被吸收，概率大于 0。读法：1 的每个读数后面，跟着 2 的一个状态。边界情况：直积态里各个$\ket{\phi_n}$成倍数，2 没有变；各个$\ket{\phi_n}$一般不正交；1 被吸收时测后状态那一条管不到，但是由第 6 步和乘法公式，2 的条件概率照旧由$\ket{\phi_n}$给出，所以用偏振片也能谈。纠缠态里，找不到一个$\ket a$，使「1 是不是$\ket a$」一定答「是」，否则整个状态就是$\ket a\ket\phi$：单独一个系统写不出自己的右矢。拿什么来代替，见密度矩阵（旁白）。
  8. 定理（`thm-no-signalling`）：条件同第 6 步，1 那边测不测、测哪个量，都不改变 2 那边每种读数的概率。证明写完：对 1 的各个结果求和，由完备性关系（`hilbert-space#def-completeness-relation`），$\sum_n\bigl\lvert(\bra{a_n}\bra b)\ket\psi\bigr\rvert^2=\lVert(1\otimes\bra b)\ket\psi\rVert^2$，右边和测哪个量无关，正是 1 不测时的概率。读法：变的是「知道 1 的读数以后」的条件概率；丽江的人不知道德令哈的读数，看不出任何差别，要等两边用普通的办法对过记录才看得出关联。回答开头。
- **例题**：
  - 例 1（两块晶体叠成的光源，1999 年克维亚特（Paul Kwiat）等人）：两块很薄的晶体贴在一起。第一块把沿$y$偏振的紫外光子变成一对沿$x$的，第二块把沿$x$的变成一对沿$y$的，两种的相位已经调到相同（当已知）。紫外光的偏振和$x$轴成$\varphi$角（$0\le\varphi\le90^\circ$），出来的一对是$\sin\varphi\ket{xx}+\cos\varphi\ket{yy}$。什么时候是直积态？两边各放一片沿$45^\circ$的偏振片，都过去的概率？只有$\varphi=0$、$90^\circ$是直积态；概率是$\frac14(1+\sin2\varphi)$，$\varphi=45^\circ$时是$\frac12$。要是光源只是有时放一对$\ket{xx}$、有时放一对$\ket{yy}$，$\varphi$取什么都是$\frac14$。白话：转一转入射光的偏振，纠缠就能调；它不是两种光子对混在一起。
  - 例 2（德令哈和丽江，把开头的问题算一遍）：源没有调匀，状态是$\frac12(\sqrt3\ket{xy}+\ket{yx})$，先写的是德令哈的。丽江放一片沿$30^\circ$的偏振片。德令哈测「沿$x$还是沿$y$」：有$\frac34$丽江处在$\ket y$，有$\frac14$处在$\ket x$，通过的占$\frac34\cdot\frac14+\frac14\cdot\frac34=0.375$。改测「沿$45^\circ$还是沿$135^\circ$」：各一半，丽江处在$\ket{60^\circ}$或$\ket{120^\circ}$，通过的占$\frac12\cdot\frac34+\frac12\cdot0=0.375$。白话：丽江那边每个光子落到的状态换了一套，合起来的比例一点没变。
- **图**：SVG：左，两张$2\times2$的系数表，一张两行成倍数（直积态），一张只有对角线（纠缠态）；右，例 2 的丽江光子，两种测法各画两支箭头，长度是$\lVert\phi_n\rVert$（$0.87$、$0.50$；$0.71$、$0.71$），再垂直投到$30^\circ$的轴上，两边投影长度的平方加起来都是$0.375$。
- **术语**：进表 `composite-system`（`def-composite-system`）、`product-state`、`entanglement`（两条都指 `def-entangled-state`）。「不能传信息」只加锚点，括注 no-signalling；「不可克隆」不进表，指 `measurement` 第 7 题。「张量积」链上，只括注。
- **题目**：
  1. 易（情境）：2019 年谷歌用 53 个两能级系统做了一次计算，IBM 说，把状态整个存进一台超级计算机的硬盘，也算得出来。那台机器的硬盘约 250 PB（$1\,\mathrm{PB}=10^{15}$字节）。每个复系数占 8 字节（两个单精度的数），系数一个不省，最多存得下几个两能级系统合起来的状态？$54$（exact；54 个要 144 PB，再加一个就要 288 PB）。别改成 16 字节：那样答案是 53，题干里已经写着。
  2. 易，多选，选 A、B。题干写明：两个两能级系统，状态归一化，系数都对两边的正交规范基说。A「四个系数里恰好有一个是 0，这个状态一定是纠缠态」；B「对 1 作理想的测量，没有被吸收，读数$a$作为$\hat A$的本征值没有重复。刚测完时，两个系统处在直积态里」；C「四个系数的模都是$\frac12$，这个状态一定是直积态」；D「处在纠缠态里，那么不论两边各测哪个量，两个读数都不独立」；E「先测 1 的$A$、再测 2 的$B$，和倒过来先测 2、再测 1，得到同一对读数的概率一般不同」。反例：C 取$\frac12(1,1,1,-1)$；D 取$\frac1{\sqrt2}(\ket{xx}+\ket{yy})$，一边测$x$、$y$，一边测$45^\circ$、$135^\circ$。讲解、图里别举这两个。
  3. 中：两个光子处在$\frac13(\ket{xx}+2\ket{xy}+2\ket{yx})$。第一个遇到沿$45^\circ$的偏振片，通过的概率？通过以后，第二个遇到沿$x$的，通过的概率？$(0.722,\ 0.692)$，即$\frac{13}{18}$、$\frac9{13}$。只拿第一个沿$x$、沿$y$的比例去算，会得$0.500$，丢了相对相位。
  4. 中（情境）：有一种原子钟用铝离子，它的两个状态$\ket g$、$\ket e$没法直接看。2005 年起的办法是旁边放一个好读的离子，用激光把两个连起来做一步操作：铝处在$\ket g$时，辅助离子变成$\sqrt{0.9}\ket1+\sqrt{0.1}\ket2$，处在$\ket e$时变成$\sqrt{0.1}\ket1+\sqrt{0.9}\ket2$（$\ket1$会亮，$\ket2$不亮），铝的状态不动（对叠加照样叠加，当已知；数是为了好算编的）。然后只看辅助离子。铝原来在$\sqrt{0.6}\ket g+\sqrt{0.4}\ket e$。第一次读到「亮」的概率？把辅助离子重新备好再来一遍，两次都读到「亮」以后，铝处在$\ket g$的概率？$(0.580,\ 0.992)$（只读一次是$0.931$）。解答说：不直接去看铝离子，只读辅助离子，读几遍就把一个不太准的读法变准了。
  5. 难。题干写明：两个两能级系统，状态归一化。（1）证明判据的两个方向。（2）设不论 1 测哪个量、2 测哪个量，两边的读数都独立，证明状态是直积态。关键：把第一行系数$(c_{11},c_{12})$当作 2 的一个矢量，拿它的方向作 2 的第一个基矢，于是新的$c_{12}=0$，由独立得$\lvert c_{11}\rvert^2\lvert c_{22}\rvert^2=0$；第一行是零矢量时直接就是直积态。
  6. 难（情境）：1993 年本内特等人提出隐形传态，1997 年因斯布鲁克的实验组用光子做到。光子 1 处在归一化的$\alpha\ket x+\beta\ket y$，$\alpha$、$\beta$谁也不知道；光子 2、3 处在$\frac1{\sqrt2}(\ket{xx}+\ket{yy})$。对 1、2 一起测，分的是$\frac1{\sqrt2}(\ket{xx}\pm\ket{yy})$、$\frac1{\sqrt2}(\ket{xy}\pm\ket{yx})$这四个状态。（1）证明它们是正交规范基。（2）求每种读数的概率，和这时光子 3 的状态。（3）怎样由读数把光子 3 改成$\alpha\ket x+\beta\ket y$？为什么非得把读数告诉那边不可？（4）原来的状态有没有变成两份？概率里为什么不该出现$\alpha$、$\beta$？答：各$\frac14$；光子 3 依次是$\alpha\ket x\pm\beta\ket y$、$\beta\ket x\pm\alpha\ket y$（至多差一个常数相位），把$\ket y$的系数变号、或把$x$、$y$对调，或两样都做；光子 1 已经不在原来的状态里，和不可克隆合得上。1997 年的实验只认得四种里的一种，所以最多四次里成一次。
  7. 思考（情境）：常听说「300 个量子比特，存下的数比宇宙里的原子还多」（$2^{300}\approx2.0\times10^{90}$，原子约$10^{80}$个）。1981 年费曼也说，用普通的计算机去模拟量子系统，会难到做不下去。（1）这句话对在哪里？要是 300 个都处在各自的状态里，互不纠缠，写下来只要几个数？（2）它误导在哪里？状态已经备好，你去测一遍，最多读出多少？一次测量保证分得清的状态最多有几个（用 `measurement#thm-distinguish-states`）？（3）那么多出来的系数是不是没有用？要点：一般的状态要$2^{300}$个复系数，互不纠缠的只要$2\times300$个实数；两两正交的状态至多$2^{300}$个，所以保证读得出的不过 300 个「是或否」；系数管着各种测法的比例和干涉，读不出来，却在起作用。
  8. 思考（情境）：玻恩 1926 年先写概率由振幅决定，校样时才更正成平方（`wavefunction` 讲过）。能不能是别的次方？设想两边一起测时，概率正比于振幅的模的四次方，再除以总和。状态是$\frac12(\sqrt3\ket{xx}+\ket{yy})$，2 总是问「沿$30^\circ$还是沿$120^\circ$」。（1）1 问「沿$x$还是沿$y$」和问「沿$45^\circ$还是沿$135^\circ$」，2 得到$30^\circ$的概率各是多少？$0.820$和$0.654$。这样的世界里，能用它做什么？（2）换回平方，两个都是$0.625$。「不能传信息」的证明里，哪一步非用平方不可？（3）这算不算推出了平方？另外用到了什么？要点：一次方也不行（$0.536$、$0.634$）；关键是正交规范基下分量的模的平方加起来等于长度的平方，和选哪组基无关；它说的是平方和「不能传信息」合得上，前提里已经假定概率只由那一个振幅的模决定，平方本身仍靠实验。
- **误区候选**：「两个系统合起来，状态就是两个状态摆在一起，各管各的」；「德令哈一测，丽江那个光子的状态就变了，所以丽江马上看得出来」。
- **情境**：第 1、4、6、7、8 题五道。第 1、4 题去掉故事也算得出，写稿时照严口径再数；只算后三道不够 4 道，第 4 题的故事要写到读者得自己看出「重新备好」就是又乘进一个新的系统。
- **两个粒子放进同一个状态，这笔许诺怎样分**（已写小节的链接都不改）：

| 哪里说的 | 这一节兑现 | 留给 `entanglement` |
| --- | --- | --- |
| `measurement` 第 7 题（2）：$\ket x\ket y$的写法、四个组成基、括号相乘，当已知 | 全部：第 1 到 3 步给来历；带着机器状态的不可克隆在第 5 步补上 | 赫伯特的电报（第 7 题） |
| `measurement` 第 8 题（4）：把两个粒子放进同一个状态 | 怎样写进一个状态、只看其中一个怎样算（第 2、6、7 步）。这里不拿气体分子、记录器当例子 | 用在记录器上：状态、干涉项乘上$\braket{R_1}{R_2}$、正交就全没（第 8 步）。对比度、许多个粒子再留给 `density-matrix` |
| `wavefunction` 第 7 题（2）：把记录器和电子放进同一个波函数，「这是以后的事」 | 同上，两元的波函数$\Psi(x_1,x_2)$（第 2 步） | 同上，「不加波函数、改加概率」由式子得出 |
| `wavefunction` 第 8 题（4）、`measurement` 误区 1：用两个粒子排除更大的一类想法 | 不兑现。第 8 步末尾写一句：单凭这一节，还说不出它和「出发时就约好」差在哪里 | 全部（第 3 到 7 步） |

- **留给后面**：读数的关联和「出发时就约好」差在哪里（`entanglement`）；两个自旋（`adding-angular-momenta`）；同种粒子（`identical-particles`）；单独一个系统的状态怎样写（`density-matrix`）。第 6 题别用「纠缠能超光速」当小问，那是第 8 步的定理。
- **篇幅风险**：中（85）。4 个定义、4 条定理，照第 9.2 节第 4 条的比法是 90 分钟上下。

---

## 4. 和已写小节的衔接

### 4.1 上游按名字引的定理、定义

锚点用 `refs.mjs` 逐个查过存在，条件读过原文。写稿时再核一遍。

| 引的 | 用在哪 | 条件要留意 |
| --- | --- | --- |
| `observables#def-hermitian-operator`、`#def-observable`、`#def-observable-deviation`、`#thm-determinate-state`、`#thm-hermitian-eigen`、`#thm-finite-eigenbasis`、`#thm-matrix-basis-change` | `generalized-uncertainty` 起各节 | 归一化、在定义域里；$\sigma_A$只要$\hat A$作用一次；无穷维时本征态够用是假设 `#def-complete-eigenstates` |
| `measurement#def-measurement-rule`、`#def-collapse`、`#def-eigenspace`、`#thm-measurement-average`、`#thm-certain-reading` | `generalized-uncertainty`、`composite-systems`、`spin`、`entanglement`、`density-matrix` | 本征态组成基；理想的测量、没有被吸收、$P(a)>0$；重复的本征值用投影 |
| `measurement#thm-distinguish-states`、`hilbert-space#def-quantum-state`、`#def-completeness-relation`、`#def-two-level-system`、`momentum-operator#def-commutator` | `composite-systems` | 分得清那条只管本征态够用的可观测量；完备性关系在有无穷多项时按长度收敛 |
| 线性代数 `tensor-product#def-tensor-product`，概率论 `independence#def-independent`、`conditional-probability#thm-multiplication-rule` | `composite-systems` | 张量积那一节写实数、有限维；独立是对事件说的，两个读数独立要写成「每一对读数都相乘」；乘法公式要前一个概率大于 0 |
| `uncertainty-wave-packets#def-wavenumber-components`、`#thm-wavenumber-distribution`、`#thm-uncertainty`、`#def-gaussian-packet` | `generalized-uncertainty`、`momentum-space` | 三条分布只对够好的$\psi$证过；$\psi$要绝对可积 |
| `free-particle#thm-free-solution`、`#thm-free-momentum`、`#def-plane-wave-idealization` | `momentum-space` | $\tilde\psi$二阶导数连续、降得够快 |
| `momentum-operator#def-well-behaved`、`#thm-canonical-commutator`、`#thm-mean-velocity`、`#def-commutator` | 各节 | 平均速度那条要整段时间满足 |
| `three-dimensional-box#def-schrodinger-3d`、`#def-momentum-3d`、`#def-stationary-3d`、`#def-degeneracy`、`#thm-box-levels` | `momentum-space`、`angular-momentum`、`symmetries`、`identical-particles` | 三维定态只指能归一化的 |
| `central-potentials#def-angular-quantum-numbers`、`#def-radial-equation`、`#thm-m-degeneracy`、`#thm-near-origin` | `angular-momentum`、`atoms` | $V$在$r>0$分段连续、$rV$在原点附近是收敛的幂级数 |
| 偏微分方程 `spherical-harmonics#def-spherical-harmonic`、`#thm-sh-eigen`、`#thm-sh-orthonormal` | `angular-momentum`、`symmetries` | $Y_l^m$带康登-肖特利相位；那里共轭写横线 |
| `oscillator-ladder#def-ladder-operators`、`#thm-ladder-coefficients`、`#def-oscillator-length` | `generalized-uncertainty`、`heisenberg-picture`、`symmetries`、`bose-einstein-condensation` | $n$从 0 起 |
| `parity-and-nodes#def-parity`、`#thm-parity` | `symmetries` | 一维、一整段区间、$V$的条件照抄；不简并才推得出 |
| `delta-potential#def-delta-equation`、`#thm-derivative-jump` | `band-structure` | $V=-\alpha\delta$，$\alpha=-\beta$；`#thm-delta-cancel` 只管有限个，不引 |
| `finite-well#def-effective-mass` | `bloch-electrons` | 简介只说电子，要补空穴 |
| `hydrogen-energy-levels#def-principal-quantum-number`、`#def-spectroscopic-letters`，`hydrogen-wavefunctions#thm-hydrogen-radial-functions`、`#def-atomic-orbital` | `atoms` | 长度是$a_\mu$ |
| 线性代数 `hermitian-unitary#def-complex-inner-product`、`#def-hermitian`、`#def-unitary`、`#thm-hermitian-spectral`，`eigenvalues#def-trace` | 各节 | 有限维；张量积的两条挪到上面 `composite-systems` 那一行 |
| 常微分方程 `matrix-exponential#def-matrix-exponential`、`#thm-matrix-exponential` | `heisenberg-picture` | 有限维；$(e^A)^\dagger$那里没讲 |
| 电磁学 `magnetic-force-on-currents#def-magnetic-moment`、`#thm-magnetic-energy`、`#thm-torque`、`#thm-hall`、例 2 | `spin`、`spin-precession`、`bloch-electrons` | 匀强磁场；那里磁矩写$\vb m$ |
| 电磁学 `gauss-law#thm-gauss-law` | `atoms` | 球对称才能一步得场 |
| 单变量微积分 `dirac-delta#def-dirac-delta`、`#thm-sifting`、`#thm-delta-scaling` | `momentum-space` | 放在积分里、$f$连续 |
| 概率论 `entropy#def-information-entropy`、`#thm-max-entropy` | `density-matrix` | 按比特，这里按$\ln$ |
| 热学 `grand-canonical#thm-grand-canonical`、`#def-grand-partition-function`、`#thm-mean-number`、`#def-grand-potential`、`#thm-grand-potential` | `quantum-statistics` | 和要收敛；牵连的能量不计 |
| 热学 `ideal-gas-partition-function#def-thermal-wavelength`、`#thm-ideal-gas-partition`、`#thm-ideal-gas-mu` | `quantum-statistics`、`bose-einstein-condensation` | 稀薄；内部只有一个状态 |
| 热学 `density-of-states#def-k-space`、`#def-density-of-states`、`#thm-dos-particle`、`#thm-dos-multiplicity` | `fermi-gas`、`bose-einstein-condensation`、`white-dwarfs` | 那一小段里有很多个状态；最低的一头不准。`#thm-dos-particle` 要速率远小于光速：`white-dwarfs` 只能由波数空间数状态（$k_{\mathrm F}$、$p_{\mathrm F}$照旧），不能用$g(\varepsilon)$ |
| 数学分析 `fourier-convergence#thm-dirichlet`（第 3 题） | `fermi-gas` | 周期、分段光滑；取$x^2$，延拓以后连续，在$x=0$处取值得$\sum\frac{(-1)^{n+1}}{n^2}=\frac{\pi^2}{12}$ |
| 牛顿力学 `shell-theorem#thm-shell`、`#thm-solid-sphere`，`gravitational-potential#def-gravitational-potential`；狭义相对论 `four-momentum#thm-energy-momentum` | `white-dwarfs` | 均匀球 |

给后面的节备好的锚点（写稿时照这里起，改名要报）：`thm-generalized-uncertainty`、`thm-common-eigenbasis`、`def-general-schrodinger`、`thm-inner-product-preserved`、`thm-expectation-rate`、`thm-conserved-distribution`、`def-general-angular-momentum`、`thm-angular-spectrum`、`thm-angular-ladder-coefficients`、`def-time-evolution-operator`、`def-translation-operator`、`thm-parity-selection`、`def-spin`、`def-pauli-matrices`、`def-bohr-magneton`、`thm-spin-precession`、`thm-spin-flip-tilted`、`composite-systems` 的 `def-composite-system`、`def-composite-inner-product`、`def-operator-on-factor`、`def-entangled-state`、`thm-product-criterion`、`thm-joint-probability`、`thm-partial-measurement`、`thm-no-signalling`，`def-total-angular-momentum`、`thm-singlet-triplet`、`thm-angular-momentum-addition`、`def-symmetrization-postulate`、`thm-occupation-numbers`、`def-density-operator`、`thm-bloch`、`thm-fermi-dirac`、`thm-bose-einstein`、`thm-degeneracy-pressure`。

### 4.2 已写小节里指向这一批的各处

| 哪里 | 说了什么 | 落在 |
| --- | --- | --- |
| `measurement:225` | 哪两个量可以换着测，看有没有足够多共同的本征态 | 3.1 第 6、7 步 |
| `uncertainty-wave-packets:149` | 有些别的物理量也有这样的关系 | 3.1 第 2 步 |
| `uncertainty-wave-packets:81`、`measurement:182` | $\lvert\tilde\psi\rvert^2$确实是概率密度；飞很久再看就是测动量；一部分分立一部分连续 | 3.2 第 2、3、6 步 |
| `hilbert-space:160`、`observables:273` | $\ket x$怎样用；求和换成积分 | 3.2 第 5 步 |
| `measurement`「两个状态分不分得清」 | 内积不变，那里不证 | 3.3 第 2 步 |
| `central-potentials:81`、`hydrogen-energy-levels:296` | $l$、$m$管着角动量 | 3.4 第 7、9 步 |
| 常微分方程 `matrix-exponential:47` | 时间演化算符是矩阵指数 | 3.5 第 1 步 |
| `hilbert-space:249`、`hydrogen-energy-levels:273`、热学 `density-of-states:222`、`microstates:22`、`negative-temperature:24`、`paramagnetism:26`、`ising-model:39` | 自旋是两能级系统；状态要算两份；磁矩只有两个值 | 3.7 第 1、2、6、7 步 |
| `measurement:369`、`measurement` 第 8 题（`problems.yaml:458`）、`wavefunction` 第 7、8 题（`problems.yaml:350`） | 更周到的「本来就有确定的值」；把记录器放进同一个状态；用两个粒子排除更大的一类想法 | 3.10 第 3 到 8 步；两个系统怎样写进一个状态在 3.20，各兑现哪一半见那一节末尾的表 |
| `measurement` 第 7 题（`problems.yaml:337`、`:380`）、`central-potentials` 第 5 题（`problems.yaml:189`） | $\ket x\ket y$的写法、两个粒子的波函数当已知；更一般的克隆机器「这里不证」 | 3.20 第 1 到 3 步、第 5 步 |
| `infinite-well:228`、`momentum-operator:348`、`central-potentials` 第 7、8 题 | 每个能级至多两个电子；核子不能都挤在最低的状态 | 3.11 第 3、6 步、例 1 |
| 概率论 `classical-probability` 第 8 题（`problems.yaml:195`）、热学 `ideal-gas-partition-function:79` | 三种数法哪种粒子合哪种；交换不算新的微观态 | 3.11 第 5 步 |
| 电磁学 `magnetization:64`、热学 `ising-model:26`、`paramagnetism:61` | 交换作用拉齐磁矩 | 3.11 第 8 步 |
| `finite-well` 例 2 | 自旋换一种配法，吸引弱一些 | 3.9 第 8 题 |
| 热学 `microstates` 第 7 题 | 正氢、仲氢约 3 比 1 | 3.11 第 4 题 |
| `hydrogen-energy-levels:446`、`hydrogen-wavefunctions:206` | 4s 比 3d 低；原子轨道是近似 | 3.13 第 1、3、5 步 |
| `bound-states:56`、热学 `mean-free-path` 第 7 题 | 周期势归能带；电子不被整齐的离子散射 | 3.14 第 4、8 步 |
| `finite-well#def-effective-mass`、电磁学 `magnetic-force-on-currents:64` | 有效质量当已知；有的材料霍尔电压反号 | 3.15 第 3、5 步 |
| 热学 `ideal-gas-partition-function:132`、`grand-canonical` 第 1 题、`blackbody-radiation`「以后还会看到」 | 同格的怎样数；$\frac1{e^x\pm1}$没有说穿 | 3.16 第 2、4、6 步 |
| `infinite-well` 第 8 题（`problems.yaml:419`）、热学 `ideal-gas-partition-function:145`、`debye-model` 第 8 题（`problems.yaml:415`）、`mean-free-path` 第 7 题 | 简并压；铜里的电子；为什么只有一小部分收能量；$1.6\times10^6\,\mathrm{m/s}$ | 3.17 第 4、5、6 步，例 1、2 |
| 热学 `density-of-states:125`、`ideal-gas-partition-function` 第 1 题（`problems.yaml:29`） | 积分看不见最低的状态；热波长追上间距 | 3.18 第 3、4 步 |

### 4.3 记号和约定

照批次 30 两份稿子的第 4.3 节，这里只写新加的和会撞的。

1. 严格程度沿用那句话：「这里照物理的办法用，严格的说法要泛函分析（functional analysis），这里不讲。」这一批管的事：$\delta$函数归一化；无穷维里相容的量有共同的基；无穷维的$e^{-i\hat Ht/\hbar}$按本征态展开来规定；平移算符写成指数；无穷维的张量积。
2. **$\sigma$三个意思**：标准差$\sigma_A$总带下标；泡利矩阵写$\hat\sigma_x$、$\hat{\boldsymbol\sigma}$，戴帽；斯特藩-玻尔兹曼常量不出现。`spin` 里标准差写成$\sigma_{S_x}$。
3. $\dagger$：在 `heisenberg-picture` 第一次用，说一次就是线性代数的共轭转置。量子力学的表里没有 `\HT` 这个宏，正文用文字说，不写$A\HT$（写了公式编译不过；真要写，得给量子力学的表加宏）。`spin`、`adding-angular-momenta`、`density-matrix` 的链上没有那一节，要用时当场再说半句，或写成矩阵的共轭转置。
4. 角动量：$\hat L$轨道、$\hat S$自旋、$\hat J$一般的或合起来的。量子数$l,m$、$s,m_s$、$j,m_j$。$m$是磁量子数时，质量写$\mu$或带下标（$m_{\mathrm e}$、$m_{\mathrm n}$）。$\boldsymbol\mu$是磁矩，$\mu_{\mathrm B}$是玻尔磁子，$\mu$在中心势里是约化质量、在热学三节是化学势，各在节首说。
5. $S$：自旋；CHSH 的组合写$\mathcal S$；熵写$S$（热学）、$S_{\mathrm{vN}}$（密度矩阵）。交换能写$\mathcal K$、直接的那一份写$\mathcal D$，不用$K$（动能）、$J$（概率流、伊辛模型的耦合）。三个自旋那题的耦合写$\mathcal J$。
6. 算符：$\hat T(a)$平移（$T$还是透射系数、温度、转置，都不戴帽）；$\hat R_z(\alpha)$转动；$\hat\Pi$宇称；$\hat P_{12}$交换；$\hat U(t)$演化。平移照「把状态往右挪」定，所以$\hat T(a)=e^{-ia\hat p/\hbar}$；能带里的$\hat\tau$是$\hat T(-a)$。
7. $\ket\uparrow$、$\ket\downarrow$是$\hat S_z=\pm\frac\hbar2$，矩阵里$\ket\uparrow$排第一。单态的符号$\frac1{\sqrt2}(\ket{\uparrow\downarrow}-\ket{\downarrow\uparrow})$。克莱布什-戈尔丹系数照康登-肖特利的约定。$\theta$、$\varphi$是方向角；动量空间的波函数写$\phi(p)$，不和$\varphi$混；赤道面、方位角照球谐函数。
8. 能带：$k$在布里渊区里，自由的波数写$q$；$P=\frac{m\beta a}{\hbar^2}$只在 `band-structure` 用，概率写$P(\cdots)$。
9. 热学三节：单粒子能量$\varepsilon$，平均占据数$\langle n\rangle$，数密度写$\frac NV$（`white-dwarfs` 里$n_{\mathrm e}$说一句），费米波数$k_{\mathrm F}$，$\lambda_{\mathrm{th}}$带下标，态密度总带括号。$\zeta(\frac32)$不起名，写$\sum n^{-3/2}\approx2.612$。万有引力常量$G$和吉布斯自由能不在同一节。
10. 用词：「酉」照线性代数，第一次说物理书常叫「幺正」；「简并」三个意思（能级简并、热学的简并度、简并气体）在 `fermi-gas` 说一次；「拉莫尔进动」和「拉莫尔公式」分开。
11. 两个系统：编号 1、2，写在算符的下标（$\hat A_1=\hat A\otimes1$），状态按次序写，先写的是 1，不另加下标。$\ket1$、$\ket2$是两能级系统的基矢，和系统的编号会混：`composite-systems` 里两边的基矢写$\ket x$、$\ket y$或$\ket{e_j}$、$\ket{f_k}$，只有第 4 题的辅助离子用$\ket1$、$\ket2$。$\ket{\phi_n}$不归一化，第一次出现时说。偏振方向的角写$\theta$，例 1 里入射光的角写$\varphi$。

### 4.4 术语表

量子力学新进表，`id` 前缀 `physics.quantum-mechanics.`，`definedIn` 是那一节，共 60 条：

| 节 | id（中文） |
| --- | --- |
| `measurement`（已写，`def-eigenspace`） | `eigenspace` 本征空间 |
| `generalized-uncertainty` | `generalized-uncertainty-relation` 一般的不确定关系；`compatible-observables` 相容的可观测量 |
| `momentum-space` | `momentum-space-wave-function` 动量空间的波函数；`delta-function-normalization` δ 函数归一化 |
| `time-evolution` | `conserved-quantity` 守恒量；`ehrenfest-theorem` 埃伦费斯特定理；`energy-time-uncertainty` 能量-时间不确定关系 |
| `angular-momentum` | `angular-momentum-operator` 角动量算符 |
| `heisenberg-picture` | `time-evolution-operator` 时间演化算符；`heisenberg-picture` 海森伯绘景；`schrodinger-picture` 薛定谔绘景；`heisenberg-equation` 海森伯运动方程 |
| `symmetries` | `quantum-symmetry` 对称性；`translation-operator` 平移算符；`rotation-operator` 转动算符；`parity-operator` 宇称算符；`symmetry-generator` 生成元 |
| `spin` | `spin` 自旋；`pauli-matrices` 泡利矩阵；`stern-gerlach-experiment` 施特恩-格拉赫实验；`g-factor` g 因子；`bohr-magneton` 玻尔磁子 |
| `spin-precession` | `larmor-precession` 拉莫尔进动；`gyromagnetic-ratio` 旋磁比 |
| `composite-systems` | `composite-system` 复合系统（`def-composite-system`）；`product-state` 直积态、`entanglement` 纠缠（都是 `def-entangled-state`） |
| `adding-angular-momenta` | `total-angular-momentum` 总角动量（`def-total-angular-momentum`）；`singlet-state` 单态；`triplet-state` 三重态；`clebsch-gordan-coefficient` 克莱布什-戈尔丹系数 |
| `entanglement` | `local-hidden-variables` 局域隐变量；`bell-inequality` 贝尔不等式 |
| `density-matrix` | `density-operator` 密度算符；`pure-state` 纯态；`mixed-state` 混合态；`partial-trace` 部分迹；`decoherence` 退相干；`bloch-vector` 布洛赫矢量；`von-neumann-entropy` 冯·诺伊曼熵 |
| `identical-particles` | `identical-particles` 全同粒子；`boson` 玻色子；`fermion` 费米子；`pauli-exclusion-principle` 泡利不相容原理；`slater-determinant` 斯莱特行列式；`occupation-number` 占据数；`exchange-energy` 交换能 |
| `atoms` | `central-field-approximation` 中心场近似；`electron-shell` 壳层；`electron-configuration` 电子组态；`screening` 屏蔽；`effective-nuclear-charge` 有效核电荷 |
| `band-structure` | `bloch-theorem` 布洛赫定理；`crystal-momentum` 晶体动量；`brillouin-zone` 布里渊区；`energy-band` 能带；`band-gap` 能隙（「半导体」照批准不进表，只在 `def-metal-insulator` 加锚点） |
| `bloch-electrons` | `hole` 空穴；`bloch-oscillation` 布洛赫振荡 |

热学新进表，前缀 `physics.thermal-physics.`：`fermi-dirac-distribution`、`bose-einstein-distribution`（`quantum-statistics`）；`fermi-energy`、`fermi-temperature`、`degenerate-fermi-gas`、`degeneracy-pressure`（`fermi-gas`）；`bose-einstein-condensation`、`condensation-temperature`（`bose-einstein-condensation`）；`white-dwarf`、`chandrasekhar-limit`（`white-dwarfs`）。

- **玻尔磁子进量子力学的表**，`definedIn` 是 `spin#def-bohr-magneton`。它在电磁学 `magnetic-force-on-currents` 只在例题里起过名、没有锚点，概念又要靠自旋才用得开。电磁学、热学已写的几处在链外，按规矩 C 标。
- 「交换作用」收尾那边已打算进电磁学的表（`magnetization#def-ferromagnetism`）；这里另立「交换能」，讲清来历，两个词互相指。
- 要改的简介（只动 `_domain.yaml`，不退回）：`effective-mass` 改成「晶体里能量不太高的电子，或它们留下的空缺，常常像换了质量的自由粒子那样运动；换上的质量就是有效质量，随材料而变。」（56 字。照 rules.md 3.4，简介只能用定义它的 `finite-well` 链上的概念，「能带」不在那条链上，不写。）`magnetic-quantum-number` 末尾可加「角动量在$z$轴上的分量是$m\hbar$」，数字数，超 60 就不加。
- 只加锚点、括注英文：完全集、生成元以外的群词、核磁子、光谱记号、自洽场、支壳层、马德隆规则、洪德定则、费米球、索末菲展开、相互作用绘景、包络函数。写完按实际用法再数。
- 「纠缠」「直积态」「复合系统」由 `composite-systems` 起名，`definedIn` 都指它；`entanglement` 这个 id 和小节 `entanglement` 同名，两回事，别因为名字指到那一节去。
- 同名各标各的：「简并」；「两能级系统」；「平均场」（热学 `mean-field-approximation` 是伊辛模型的，`atoms` 写「中心场近似」「自洽场」，不标它）；「守恒量」（表里已有常微分方程 `math.ode.conserved-quantity`，说的是沿解不变的函数，和这里不是一回事，不标它；牛顿力学、分析力学没有这个 id）；「对称性」（`three-dimensional-box:252`「盒子的对称性」已经括注过 symmetry，说的是形状，抽象代数另有 `symmetry`；都不标 `quantum-symmetry`）；「生成元」（抽象代数循环群的 `generator` 是另一回事，不标）。

扫补标时的排除：「自旋」当经典的转动（牛顿力学「自转」不算）；「纠缠」「屏蔽」（电磁学静电屏蔽、磁屏蔽不是）；「能带」作动词短语「能带动」「能带走」；「单态」；「空穴」；「壳层」（牛顿力学、静电学的「球壳」不是）。

---

## 5. 收尾要动的已写小节

1. `content/physics/quantum-mechanics/_domain.yaml`、`content/physics/thermal-physics/_domain.yaml`：末尾加第 4.4 节的条目，改两条简介。量子力学的表用到的宏都有；`\HT` 只在线性代数的表里，这一批写$\dagger$，不用加。
2. 本领域补标、要退回 `written` 的：`measurement`「本征空间」进表以后，除定义段外的几块补标，`observables` 例 1 以后没有这个词，不动。这一处可做可不做；做就随这一批复核。**别的已写小节里「自旋」「泡利不相容原理」「能带」「空穴」「交换作用」都在链外或只指路**，按第 3 条办。
3. 规矩 C 补标（`status` 不动）：
   - 「自旋」：热学 `microstates:22`、`negative-temperature:24`、`paramagnetism:26`、`density-of-states:219`、`ising-model:31`（第一次出现在这里，不在 :39；那里的「自旋」是只取$\pm1$的变量，标不标收尾时看）；电磁学 `magnetization:22`、`magnetic-dipole:54`（稿子原来漏了）。
   - 「玻尔磁子」：电磁学 `magnetic-force-on-currents:101`、`magnetization:22`（TODO）、热学 `paramagnetism:24`、`ising-model:33`。
   - 「费米能」「简并压」「玻色-爱因斯坦凝聚」：题目文字里的可标可不标。「白矮星」（广义相对论 `gravitational-redshift` 第 8 题，已括注英文）同样。
   - 「半导体」（稿子原来漏了）：第 4.4 节要进表，已写的用到它的有：量子力学 `bound-states:343`、`hilbert-space:251`、`hydrogen-energy-levels:391`、`observables:324`、`three-dimensional-box:317`（同领域，照 3.6 要补标、退回），电磁学 `conductors`、`current-density`、`magnetic-force-on-currents`，光学 `lasers`（规矩 C）。要么当中学基础词，不进表、只在 `band-structure#def-metal-insulator` 加锚点，要么照补。见第 9.2 节第 7 条。
   - 「能带理论」：电磁学 `magnetic-force-on-currents:64` 标 `energy-band`，并可把「这要用量子力学的能带理论解释」链到 `bloch-electrons`；加链接改了 `reviewed` 的小节，嫌为一句退回不值就只标不链。
   - 同领域（量子力学）里 `infinite-well:228`「泡利不相容原理」、`hydrogen-energy-levels:273`、`observables`「电子的自旋」、`finite-well` 例 2、第 7 题「空穴」：是本领域后面的词，已经写成旁白加链接、括注了英文，照 3.6 要补标就得退回。核稿数过，「自旋」还有 `hilbert-space:158`、`hydrogen-energy-levels:37`（比 :273 早）、`hydrogen-wavefunctions:26`，一共是六节，不是四节。**我替你定的：不为它们退回**，等哪一节另有改动时一起补；要是你要求照 3.6 办，这六节退回只动标记。
4. 链接目标的标题：`bound-states:56` 的链接文字是「能带」，当描述用，不必改。`fermi-gas`、`bose-einstein-condensation` 标题没有变，已写的四处链接不动。
5. `docs/plan.md`、`TODO.md` 写回时：划掉 TODO「量子力学」里 `spin-precession`、`heisenberg-picture`、`angular-momentum`、玻尔磁子四条。

---

## 6. 要用户定的事

都撤不回（写成 `written` 以后）；没写以前能撤。

**第 1 条　能带要不要拆成两节，新建 `bloch-electrons`「能带中的电子与有效质量」**

- 甲（推荐）：拆。`band-structure` 讲布洛赫定理、克勒尼希-彭尼、能隙、金属和绝缘体（估 108 分钟）；新节讲电子在能带里怎样跑、有效质量为什么能并成一个数、空穴、布洛赫振荡（估 90 分钟）。goal 整个留在前一节，两节各有两道例题。理由：不拆估 150 分钟上下，超过 120；而且 `finite-well`、霍尔效应那一节都许诺过后一半。
- 乙：不拆，有效质量只给定义和一道题，空穴、布洛赫振荡不讲。约 125 分钟，「为什么能并进一个数」兑现不了。
- 丙：不拆，全写，约 150 分钟，破例。

**第 2 条　白矮星要不要从 `fermi-gas` 拆出来，新建热学 `white-dwarfs`「白矮星与钱德拉塞卡极限」**

- 甲（推荐）：拆。`fermi-gas` 只讲金属里的电子气（估 105 分钟），goal 去掉白矮星；新节讲引力和简并压的平衡、质量上限（估 85 分钟）。理由：白矮星要另外用球壳定理和相对论的能量-动量关系，和金属的热容是两件不相干的事；不拆估 150 分钟上下。
- 乙：不拆，白矮星只写成一道例题（非相对论，$R\propto M^{-1/3}$），上限放一道思考题。约 125 分钟，goal 不用改。
- 丙：不拆，全写，约 150 分钟，破例。

我替你定的（写在正文里，不同意就说）：前置照第 2.3 节改 9 节；`bose-einstein-condensation` 的 goal 收窄；`composite-systems` 排第 2 波，另立内积的定义、两边一起测的定理两个锚点，开头用墨子号；自旋由施特恩-格拉赫实验引进；转一圈变号放 `spin-precession`；贝尔不等式用 CHSH；密度矩阵只讲有限维，冯·诺伊曼熵只留定义和两头的值；索末菲展开只证最低一阶；玻尔磁子进量子力学的表；`thm-hunds-rule` 用定理的锚点名但写明是经验规则；拉比振荡、相互作用绘景归稿子乙；估在 105 到 118 分钟的九节不拆。

---

## 7. 和线索的对照

| 线索 | 落在哪 | 照做还是改了 |
| --- | --- | --- |
| TODO：`spin-precession`「拉莫尔进动」不标 `larmor-formula` | 3.8 第 4 步 | 照做 |
| TODO：`heisenberg-picture` 用到$(e^A)^\dagger=e^{A^\dagger}$交代一句 | 3.5 第 2 步 | 照做，写成定理的一半 |
| TODO：「角动量的量子化」不当玻尔量子化条件的别名 | 3.4 第 10 步 | 照做 |
| TODO：玻尔磁子进表，补标电磁学两处 | 3.7 第 6 步、4.4、第 5 节 | 照做；另有热学两处 |
| 批次 30：`angular-momentum`、`radiative-transitions` 别再问 1s、2p 叠加的云往哪边转 | 3.4 | 没有用 |
| 批次 30：$\sigma_x\sigma_p$在圆环上不能照搬；引 `#thm-oscillator-minimum` | 3.1 第 4 步 | 圆环照做；谐振子那条没有用上（它说的是能量的下限） |
| 批次 30：`observables` 第 5、7 题证过的别重问 | 3.1 | 照做，第 5 题换成用$\sin$、$\cos$代替$x$ |
| 批次 30：`momentum-space` 接「直线上没有本征态，换成积分」，不引排成一列的基 | 3.2 第 5 步 | 照做 |
| 批次 30：读数一部分连续时，测后状态那里没说 | 3.2 第 6 步 | 照做 |
| 批次 30：`momentum-operator` 推过平均速度，别重做 | 3.3 第 6 步 | 照做，一行带过 |
| 批次 30：自旋、纠缠引概率规则、投影写法，条件照抄 | 3.7、3.20 第 7 步；3.10 第 1 步只引 | 照做 |
| 批次 30：`hilbert-space` 第 5 题三组互相无偏的基就是$x$、$y$、$z$，可以回指 | 3.7 第 4 步的图 | 写稿时回指一句 |
| 批次 30：有限维厄米算符就是厄米矩阵；沿$y$的基带$i$，共轭留意 | 3.7 第 3、4 步 | 照做 |
| 批次 30：21 厘米线没有讲磁矩 | 3.9 第 1 题 | 照做 |
| 批次 30：`identical-particles` 接正仲氢、核子、$N!$ | 3.11 第 5 步、例 1、第 4 题 | 照做。交代里写的「`microstates` 第 8 题」是洗牌，讲正仲氢的是第 7 题，照第 7 题接 |
| 批次 30：同一种原子内部状态不正交时，混合熵有中间值，那一节或讲密度算符的节可以补 | 3.12 第 7 题 | 照做 |
| 批次 30：`atoms` 别说「$l$小的离得近，所以能量低」；钠的三个平均距离可回指 | 3.13 第 3 步、第 2 题 E | 照做 |
| 批次 30：`band-structure` 的$\delta$有无穷多个；$R+T=1$不能引；状态另起名；有效质量要讲来历；空穴时回看简介 | 3.14 第 4、5 步，3.15 第 3、5 步，4.4 | 照做 |
| 批次 30：两道垒低于垒顶也能$T=1$，那里没有证 | 不接 | `band-structure` 用不上，留给以后 |
| 批次 30：周期性边界条件在热学 `density-of-states` 第 8 题 | 3.14 第 1 步 | 那一节不在链上，改由 `observables` 例 1 的圆环接，旁白指过去 |
| 批次 30：`quantum-statistics` 的系数$\frac{N^2\lambda_{\mathrm{th}}^3}{2^{5/2}V}$；三处$\frac1{e^x\pm1}$说穿；$\mu=0$回指 | 3.16 第 4、6 步 | 照做，加了前置 `ideal-gas-partition-function` |
| 批次 30：`fermi-gas` 铜的$6.8\times10^3$没计自旋的 2；引`debye-model#thm-t-cubed`照抄条件；兑现第 8 题（3） | 3.17 第 5、6 步，例 2 | 后两条照做；$T^3$定律只当旁白，不推理，条件不用抄。$6.8\times10^3$写稿时一句带过 |
| 批次 30：传导电子的磁化不合居里定律 | 3.17 第 8 题 | 照做 |
| 批次 30：`density-of-states` 第 4 题二维是常数；「积分看不见」可回指 | 3.17 第 6 题、3.18 第 3 步 | 照做 |
| 批次 30（核稿补）：2 个粒子、3 个格子的三种数法，`ideal-gas-partition-function` 第 8 题比过了 | 3.11 第 5 步、3.16 第 7 题 | 只回指，不再出题 |
| 批次 30（核稿补）：光子「更喜欢挤在同一个模式里」、起伏的式子在 `photon-gas` 第 7 题 | 3.16 第 8 步、第 8 题 | 旁白回指，不重问 |
| 批次 30（核稿补）：氢的隐藏守恒量（长轴指向），`hydrogen-energy-levels` 第 7 题只说了要找什么量 | 3.6 第 7 步、第 6 题 | 旁白指过去，不写算符 |
| 批次 30（核稿补）：$W$、$j$过每个$\delta$接头不变的那一步，个数不限，可以照用 | 3.14 第 6 题 | 照做 |
| 批次 30（核稿补）：`hilbert-space`「内积相等的结论先对够好的$\psi$证，再说怎样推到补全的空间」 | 3.2 第 1 步 | 照做 |
| 批次 30（核稿补）：`observables` 第 7 题（3）的$\hat N$就是降算符差一个常数，$f_d$是相干态 | 3.5 第 5 步 | 可以回指一句；相干态不起名 |
| 批次 30（核稿补）：`grand-canonical` 第 1 题的样子就是费米分布 | 3.16 第 1 题 | **草案撞了**，见第 9.2 节第 1 条 |
| 交代：群表示论的界线 | 3.6 第 9 步、3.9 第 5 步、3.11 第 4 步 | 只叙述，不证，证明归 `clebsch-gordan`、`young-diagrams` |

---

## 8. 没查到、拿不准的地方

1. **读到什么程度**（和交代不一样，请留意）：`observables`、`measurement`、`oscillator-ladder`、`central-potentials` 的 `lesson.md` 和题干全读了。量子力学其余 23 节读了全部带锚点的段落、误区和一部分题干，正文只读了要引的几块。热学和这三节有关的 8 节（`density-of-states`、`grand-canonical`、`ideal-gas-partition-function`、`photon-gas`、`debye-model`、`paramagnetism`、`einstein-solid`、`chemical-potential`）同样；其余热学节只看了情境清单。交代要求全读，没有做到。写稿的会话照规矩把直接前置读全，和这里冲突时以正文为准。
2. **篇幅**仍是比着估的。最险的是 `identical-particles`（118）、`angular-momentum`、`spin`（115）、`density-matrix`（112）。上一批审查以后又长 2 到 8 分钟，这四节可能过 120，到时照规矩问。`adding-angular-momenta`、`entanglement` 原来也在里面，分出 `composite-systems` 以后是 98、100。
3. 写稿时那一句末尾要括注「（暂找不到来源）」的（核得了就去掉）：
   - 用快电子打出氢原子里电子的实验是 1981 年、弗林德斯大学（3.2 开头）；
   - LIGO 2019 年压缩约 3 分贝（3.1 例 1）；2016 年的 15 分贝较有把握；
   - 土卫七的初值敏感时间约一百天、涨满要几十年（3.3 第 8 题）；
   - OCS 在液氦滴里转动常数约是三分之一（3.4 第 8 题）；
   - 施特恩-格拉赫的磁场梯度和磁极长度（3.7 例 1）；
   - 液氦-4 的基态占约一成（3.18 第 7 题）；
   - 正氢、仲氢散射慢中子差几十倍（3.9 第 8 题）；
   - 2006 年锶原子布洛赫振荡数了几千次（3.15 例 2）。
4. 有把握、照写的：施特恩-格拉赫 1922；乌伦贝克、古德斯密特 1925；泡利 1925；埃伦费斯特 1927；罗伯逊 1929；拉塞蒂 1929；莫塞莱 1913；汤川 1935；EPR 和薛定谔的猫 1935；CHSH 1969；中子转$720^\circ$ 1975；阿斯佩 1981—1982；1995 年的凝聚体；2015 年三组无漏洞的贝尔实验；2021 年 μ 子 g−2；钱德拉塞卡 1930、爱丁顿 1935。第 3.20 节的：墨子号 2017 年德令哈和丽江约 1200 千米；克维亚特 1999 年的两块晶体；谷歌 2019 年 53 个、IBM 说的 250 PB 硬盘；铝离子的读法 2005 年；隐形传态 1993 年提出、1997 年因斯布鲁克；费曼 1981 年的讲演；玻恩 1926 年的脚注（`wavefunction` 已经写过）。第 3.10 节备用的哈代 1993。
5. 实测的数凭记忆：钠、铜的$\gamma_{\mathrm e}$（1.38、0.69），体积模量（6.3、76、140 GPa），氦 1s2s 的 19.82、20.62 eV，铀-238 的 44.9、148.4 keV，木星氢线 28.22、17.03 μm，天狼星 B 的质量和半径。都有八九成把握。
6. 选择题的错误选项只在脑子里过了反例。`atoms` 第 2 题 B「2s 比 2p 屏蔽得差」对碳成立，写稿时别改成对一切原子。`time-evolution` 第 2 题 D、`angular-momentum` 第 2 题 E 的条件（有限维、不是零矢量）别丢。
7. 数都用脚本算过（`n1.mjs`、`n2.mjs`、`n3.mjs`），题面的常数和脚本里的 CODATA 值略有出入的，写稿时按题面重算。没有用脚本算的：3.12 例 1、3.8 第 7 题这类只要方向的。
8. `progress/` 照要求没有查；两个新 id 不涉及迁移，17 节都还是 `outline`，有没有它们的记录由写代码的会话查。

---

## 9. 核稿记录

2026-12-23，由没有参与起草的会话核。数、链、锚点都另写脚本算过，没有用起草会话的脚本（`C:\Users\sunmo\AppData\Local\Temp\claude\s\587376800599\scratchpad\check-b31-jia`：`g.mjs`、`lv.mjs` 算层级和多余前置，`ch.mjs`、`cc.mjs` 查链，`an.mjs`、`pr.mjs` 读锚点和题目原文，`n1.mjs` 到 `n4.mjs` 算数）。只改了这份稿子。

### 9.1 改了什么（已经改在上面）

1. **3.3 第 5 题**：原来先设「$V'''$的大小处处不超过$M$」，再「用于谐振子上叠加一个小的四次项」。四次项的$V'''=24\beta x$没有上界，条件不满足。改成用于$V_0\cos qx$（$M=V_0q^3$），四次项单独写出精确的差。
2. **3.17 第 6 步和 4.1 表**：$\sum\frac1{n^2}$原来引 `parseval#thm-parseval-continuous`。那条要周期延拓以后连续，由它求这个和要取$f(x)=x$，在$\pm\pi$处有跳跃，管不到。改引 `fourier-convergence#thm-dirichlet`（$x^2$的级数在$x=0$处取值，直接就是$\frac{\pi^2}{12}$），经 `parseval` 在链上。
3. **3.14 第 9 步**：原来举氧化镍，说「照奇偶该导电的却不导」。它每个化学式$28+8=36$个电子，是偶数。换成氧化钴（35 个）。
4. **3.4 例 2、第 4 题，3.7 第 7 题**：用了转动惯量、均匀球的$\frac25MR^2$，牛顿力学讲它的几节都不在链上，稿子的「链」一条没有写。例 2 改用离心项（$r$固定在$r_0$），结果不变，仍是$0.0753\,\mathrm{nm}$；两道题写明在题干里给出。
5. **3.19 天狼星 B**：原来半径$5.8\times10^3\,\mathrm{km}$、密度$2.4\times10^9$、$7.3\times10^{35}$个电子，三个数彼此差几个百分点，又和已写的 `gravitational-redshift` 第 8 题（$5.6\times10^3\,\mathrm{km}$）不一致。统一成$5.6\times10^3\,\mathrm{km}$、$2.8\times10^9\,\mathrm{kg/m^3}$、$8.3\times10^{35}$个，$\frac{p_{\mathrm F}}{m_{\mathrm e}c}=1.123$，第 3 题的答案由$240$变成$257$。第 1 步原来写着「约$240\,\mathrm{keV}$」，正是第 3 题的答案，改成只写量级。
6. **3.18 开头**：$10^{-7}\,\mathrm K$、间隔几$\mathrm{nK}$时，$(\kB T/\hbar\bar\omega)^3$约九千，原来写「几十万个以上」（那是例 1 的$451\,\mathrm{nK}$的数）。改成「上万个」。
7. **3.11 例 1**：$E_0=3.145\,\mathrm{MeV}$，最低状态的平均是$3E_0=9.43$，原来写$9.5$，改成$9.4$（$E_0$写$3.14$）。
8. **3.1 例 2**：圆偏振不在链上，补一句当已知写出它的状态。**3.1 第 3 步**：取等号的写法要$\sigma_B\ne0$，补上。
9. **3.13**：「稀有气体出在 p 支壳层填满时」漏了氦，补。第 5 题「每个$l$的能级都比氢的低」要用「平均能量不低于最低一级」，链上没有能直接引的，也只管最低一级；补条件，写进题干。
10. **3.6 第 7 步**：定理只推得出「简并」，推不出$2l+1$重，补上$\hat L_\pm$和$\hat H$对易那一句。**第 3 题**：「绕$z$轴转多少度都不变」不是真的晶体，写明是理想模型。**第 5 题**：两个转动的次序补清，反了差一个负号（用数值验过）。
11. **3.3**：能量-时间那条定理补「$\hat Q$不显含时间、$\dv{\expval Q}t\ne0$」；第 2 题 C 补「$\hat Q$不含时间」。**3.4 第 6 题**：只证了$\frac12$，结论收到$\frac12$。
12. **4.1 表**：`density-of-states#thm-dos-particle` 要速率远小于光速，`white-dwarfs` 不能引$g(\varepsilon)$，补上。
13. **4.3 第 3 条、3.5 第 2 步**：量子力学的表没有 `\HT`，正文写了会编译不过，改成用文字说。
14. **4.4**：`effective-mass` 的新简介用了「能带」，不在 `finite-well` 的链上，换一版（56 字）。同名的补两条：`math.ode.conserved-quantity`，`three-dimensional-box` 的「对称性」。
15. **第 5 节**：规矩 C 补标漏了 `magnetic-dipole:54`；`ising-model` 第一次出现在 :31；同领域写着「自旋」这类后面的词的是六节，不是四节；「半导体」要进表，已写的五节量子力学和四节别的领域没有列。
16. **第 7 节**：补七条漏接的线索（三种数法、`photon-gas` 第 7 题的起伏、氢的隐藏守恒量、$W$过接头不变、内积相等先对够好的$\psi$证、`observables` 第 7 题的$\hat N$、`grand-canonical` 第 1 题），在相应的步里也写了一句。
17. **3.0**：稿子说旧情境不再当主情境，自己却用了八处，列在情境那一段后面。

**2026-12-23 补核 `composite-systems`**（没有参与起草第 3.20 节的会话核的，数另写脚本重算过，在 `C:\Users\sunmo\AppData\Local\Temp\claude\s\587376800599\scratchpad\composite-check`：`g.mjs`、`n.mjs`）。改了这些：

1. **3.20 第 1 题**：答案 53 就写在题干里（「谷歌用 53 个」）。每个系数改成 8 字节，答案变成 54。
2. **3.20 第 6 步**：证明没有说读数有重复时怎样归成一次测量。补上「每一对读数配一个不同的数」，并提醒不能拿$\hat A_1\hat B_2$代替。
3. **3.20 第 3 步**：第 7、8 步用的$\bra a\otimes1$没有规定过（第 4 步只规定了$\hat A\otimes1$），补一句。
4. **3.20 第 2 步**：两个位置合在一起的概率密度，概率论 `joint-distributions` 不在链上，补一句当场交代。
5. **3.20 例 1、第 4 到 6 题**：补$\varphi$的范围；「不碰铝离子」不对（激光照过它），改成「不直接去看」；补「两个两能级系统，状态归一化」「归一化的」。
6. **3.9 第 4 题**：第 5 题第 3 级提示写着系数的一般式子，网页上看得见，原来的问法一步代入就得$0.200$（rules.md 2.8）。改成先测$\hat J^2$再测$\hat S_z$，答案$0.320$。
7. **漏引**：3.9 第 1 步补 `#def-composite-inner-product`、`#thm-partial-measurement`；3.10 第 2 步和第 5 题（3）补 `#thm-joint-probability`。
8. **3.10 第 8 步**：电子的位置没有本征态，`thm-joint-probability` 的条件不满足，补一句怎样绕过去。
9. **第 0 节**：引 `composite-systems` 的是四节，不是五节。**9.4**：稿子乙要跟着改的补两处。

### 9.2 设计上的意见（没有改，由写代码的会话定）

1. **题目和例题、讲解或链上的题是同一个算式**，照 rules.md 2.8、4.3 要换。替换的草案都算过：
   - 3.8 第 3 题：例 1 已经给出同样波长、同样$\gamma$转一圈的$Bl$，又说了「每隔两倍才重复」，答案就是它的两倍。建议换：波长$0.144\,\mathrm{nm}$，$Bl=150\,\mu\mathrm{T\cdot m}$，原来最亮的地方，亮度变成几成（$\frac12(1+\cos\frac\alpha2)$，$\alpha\approx573^\circ$）？$0.643$。
   - 3.12 第 3 题：和例 1 同一种算法，只换了比例。建议换成：两个电子处在$\frac1{\sqrt3}(\ket{\uparrow\uparrow}+\ket{\uparrow\downarrow}+\ket{\downarrow\uparrow})$，只看第一个，沿和$z$夹几度的方向测朝上的最多，占几成？$(63.4,\ 0.873)$，要先求部分迹。
   - 3.9 第 1 题：例 1 问「两级各离平均多远」，是同一问；例 1 只留能量差和个数比。第 4 题：答案$\frac13$可以从例 2 的展开式直接读出，第 5 题的题干又写出了一般系数。建议第 4 题换成$l=2$、$m=2$、自旋朝下，得$j=\frac52$的概率$0.200$；第 5 题的题干只说「求出系数」。
   - 3.13 第 3、4 题：就是例 2、例 1 的式子换数。建议第 3 题换成 3p 的电子补 1s 的空位，频率是 2p 补进来时的几倍（照莫塞莱的办法，减数都取 1）？$1.19$，铜的实测是$1.11$，差在 3p 被挡得更多。第 4 题可以让读者由$\mathrm{Ne}$（$21.6$）、$\mathrm{Na^+}$（$47.3$）的$Z_{\text{eff}}$外推镁的第三电离能：约$83\,\mathrm{eV}$，实测$80.1$。
   - 3.15 第 1、3、4 题：都是例 1、第 6 步的式子代一次。至少第 3 题要换。建议：$E=E_0-2A_1\cos ka-2A_2\cos2ka$，$A_1=0.50$、$A_2=0.20\,\mathrm{eV}$，带宽多少？$2.11\,\mathrm{eV}$（带顶在$\cos ka=-\frac58$，不在$ka=\pi$；想当然的答案是$2.00$）。
   - 3.16 第 1 题：就是热学 `grand-canonical` 第 1 题换数（那里$0.05\,\mathrm{eV}$、$300\,\mathrm K$）。建议换：一个状态有$90\%$的机会被费米子占着，它比$\mu$低几个$\kB T$？$\ln9\approx2.20$。
   - 3.5 第 3 题：例 2 的式子换数。建议换成吊着的镜子（$40\,\mathrm{kg}$、摆的频率$0.600\,\mathrm{Hz}$、相隔$0.200\,\mathrm s$），要自己算谐振子的$\comm{\hat x_{\mathrm H}(0)}{\hat x_{\mathrm H}(t)}$，下限$4.89\times10^{-19}\,\mathrm m$（当成自由的是$5.13$，容差分得开）；LISA 可以留给第 8 题。
   - 3.17 第 1 题和例 1 只换了金属，第 5 题的提示又会写出钠的$3.15$。建议第 1 题换成银：数密度$5.86\times10^{28}$，费米能是铜的几倍？$0.780$。3.18 第 3 题和例 1 只换了数，建议再走一步：凝聚的占$60.0\%$时温度是多少？$156\,\mathrm{nK}$。3.10 第 3 题、3.14 第 4 题也只有一步，可以留在简单题。
   - 3.13 第 5 题后一半（$l$越大差得越少，用$r^{l+1}$说理），`hydrogen-energy-levels` 例 2 已经这样讲过，在链上。前一半（求$V(r)$、两头的极限）是新的，留前一半。
2. **选择题的错误选项**：3.7 第 2 题 A「自旋$\frac12$，是说每转两圈才算一圈」不算干净地错，下一节正好讲要转两圈才复原，换一个（例如「自旋$\frac12$，是说测$S_z$得$\frac12\hbar$或 0」）。3.13 第 2 题 E 混了一真一假两半（钠里 3s 确实近），改成「氢原子里，$n$相同时$l$小的电子平均离核近」就干净地错。3.1 第 2 题 A、E，3.5 第 2 题 C、D，第 5 步、例 2、第 4 步已经原样判过，写稿时换。
3. **情境**：（1）3.0 里列的八处旧情境，建议留电子偶素（问的是寿命，`bohr-model` 问的是约化质量）、天狼星 B（换个别的白矮星没有这么全的数据）、21 厘米线（这里才讲来历）；3.1 第 4、6 题、3.2 第 1 题、3.3 第 4 题、3.4 第 1 题、3.11 第 3 题能换就换。（2）照严口径，去掉故事题目照样成立的，除稿子自己点名的四处以外，还有 3.1 第 4 题、3.2 第 1 题、3.11 第 3 题、3.13 第 6 题、3.16 第 1 题。这样 3.2 只剩 2 道，3.1、3.11、3.13、3.14、3.15、3.16、3.19 各剩 3 道，写稿时要补到 4 道。两道思考题至少一道接真问题，各节都做到了。
4. **篇幅**：拿批次 30 写好的 40 节（60 分钟以上）回归，分钟数约是$68+2.7\times$（定义和定理的个数），这里各节照它算是 76 到 100，稿子估的 85 到 118 大多高出一成到三成。所以这次的估法比上一批靠得住，不用再乘 1.6。但是个数算不出步子的多少，下面几节的主线有 8 到 10 步：`entanglement`（10 步、6 条定理、两段史实）、`density-matrix`（9 步、7 个定义，稿子只估 112）、`identical-particles`、`angular-momentum`、`spin`、`adding-angular-momenta`。我估前三节有一半可能超过 120，后三节在 110 到 125 之间。`band-structure`、`fermi-gas` 拆开以后不会超。
5. **先减重复，再谈拆**：`entanglement` 第 10 步（记录器）和 `density-matrix` 第 8 步（退相干）讲的是同一个$\braket{R_1}{R_2}$。`measurement` 第 8 题、`wavefunction` 第 7 题的链接指着 `entanglement`，所以那里要兑现，只写状态、式子和一句「两种记录正交，条纹全没」，对比度、许多个粒子、看起来像混合都放 `density-matrix`。`angular-momentum` 第 9、10 步并成一段。没有哪两节该并；还可以拆的只有下一条说的那一处。
6. **复合系统要不要单独成一节（该问用户，新 id 撤不回）**：放在 `adding-angular-momenta` 讲得通，但它的标题、goal 都没有提这件事，后面五节却都引它。最该拆的其实是这里：新建一节 `composite-systems`「两个系统合起来」，前置 `measurement`、线性代数 `tensor-product`，收 3.9 的第 1 到 3 步和 3.10 的第 1、2、4 步（直积态和纠缠的判据、只测一个粒子、不能传信息）；`adding-angular-momenta` 的 `tensor-product` 换成它。试算过：它在 32 层，可以和第 1 波并排写，已有各节的层级一节不变，多余前置 0，不多一波。goal 可以是「会用张量积写出两个系统合起来的状态，并求只测其中一个时的概率和测后状态。」估 70 到 80 分钟，3.9、3.10 各减到 95 到 105。两个办法：（甲）现在就建，最可能超过 120 的一节不用再冒险；（乙）先不建，`adding-angular-momenta` 的 goal 加半句，`entanglement` 写出来超了再问。照「120 以内不拆」的口径乙也站得住；我偏向甲，因为等 `entanglement` 写超的时候，3.9 已经写成，再挪就要返工。
7. **「半导体」进不进表**：中学物理就讲，建议当基础词，不进表，不为它退回五节；第 4.4 节的 61 条就成 60 条。
8. **给稿子乙**：`time-dependent-perturbation` 的链上没有 `spin`、`spin-precession`。拉比振荡在那里只能照一般的两能级系统讲，自旋当旁白；要用自旋当主例子，得加前置。`fermi-golden-rule` 往后同样。

### 9.3 核过没有问题的

- **大纲**：19 节的层级（32 到 39）、分波、「已写的节一节不变」、多余前置 0、没有成环，都和稿子一致；稿子标「加」的前置逐条查过，现在的链上确实没有，加了也不多余。合计 1966 分钟，术语 61 条加 10 条，对。
- **链**：稿子每节「有」「没有」两串，除第 9.1 节第 4、8 条以外都对。同一波的节没有互相拿来推理的。
- **数**：第 3 节的答案、例题和讲解里的数，除第 9.1 节列的以外都重算过，照题面的位数都对。矩阵这一类（$L_x$的概率、克莱布什-戈尔丹系数、CHSH 的$2\sqrt2$、斜着的磁场里翻转的概率、三个自旋的迹）用数值矩阵验过。$P=\frac{3\pi}2$时第一个能隙里确实没有别的带。相位、符号（$\hat L_\pm$和康登-肖特利、单态、$\hat T(a)$、$\comm{\hat H-F\hat x}{\hat\tau}$、进动的方向）前后一致。
- **引用**：4.1 表的锚点都存在，除 `parseval` 一条以外，说的都是要用的那件事；4.2 表的行号、题号都对得上，全站指向这 17 节的 32 处链接没有漏。
- **选择题字母**：已写的 27 道、44 道重数过，加上稿子的 15 道、4 道，和稿子写的一样，两个领域都匀。
- **核不了的**：史实只凭已有知识，没有查到有把握是错的。第 8 节第 3 条标的八处，我对 1981 年弗林德斯大学的实验、OCS 的约三分之一、2006 年锶原子的几千次也有八九成把握，照旧括注。没有核的：各题的提示和解答（稿子只有答案）；`_domain.yaml` 里新条目的英文名和简介（稿子没写）。

### 9.4 批准以后补的：`composite-systems`

2026-12-23，由另一个会话写第 3.20 节，并把 3.9、3.10 理顺。第 9.1 到 9.3 节是核稿时的记录（第 9.1 节末尾的补核除外），没有改，里面的步号、分钟数、「19 节」「61 条」都是旧的。脚本在 `C:\Users\sunmo\AppData\Local\Temp\claude\s\587376800599\scratchpad\composite-draft`：`chain.mjs` 算层级、多余前置和链，`n.mjs` 算数、分钟、字母，`refs.mjs` 核锚点。

步号的新旧对照（开头「批准和补充」里说的也是旧号）：

| 节 | 旧 → 新 |
| --- | --- |
| 3.9 | 1、2、3 → 3.20 第 2、3、4 步，原处留一段回指（新的第 1 步）；4→2，5→3，6→4，7→5，8→6 |
| 3.10 | 1 → 3.20 第 5 步；2 → 3.20 第 7 步；4 → 3.20 第 8 步，原处留一段回指（新的第 1 步）；3→2，5→3，6→4，7→5，8→6，9→7，10→8 |

- **题目**：3.9 第 4 题换成$l=2$（补核时又多加一步，见第 9.1 节末尾），第 5 题的题干不写系数，例 1 去掉「各离平均多远」。3.10 第 1 题换新（原题改了系数、改了测法，成了 3.20 第 3 题）；第 5 题前一半（判据）挪到 3.20 第 5 题，换成求$E$和$2\sqrt{1+\sin^22\beta}$；第 2 题 B、E 的内容挪走，换新；C 原来被第 5 题的题干说掉了，也换新。字母都没有变。第 9.2 节第 1 条对 3.10 第 3 题的意见是「可以留」，没有动。
- **误区**：3.10 第一条和 3.20 的撞，换了一条。
- **稿子乙里要跟着改的**（这次只许改这一份，没有动它）：第 1.2 节的波次表，第 2 波加 `composite-systems` 85，`adding-angular-momenta` 改 98，`entanglement` 改 100；第 3.0 节的字母，底改成 A21 B20 C19 D19 E19，合计改成各 26；第 4.1 节写着「$\hat{\vb L}\cdot\hat{\vb S}$的两个值在它第 8 步」，现在是第 6 步，同一行开头的「第 5、8 步」是现在的第 3、6 步；第 8 节第 2 条说分钟数、步号、字母底数「都没有变」，也过时了。引第 1 题、第 5 题的地方内容没有变，系数的式子现在写在第 5 题的第 3 级提示里。
- **没有动的**：3.12 第 3 题等第 9.2 节第 1 条点名的别的题，照批准由写稿时换。
