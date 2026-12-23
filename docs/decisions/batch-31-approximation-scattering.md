# 批次 31 乙 · 近似方法、跃迁和散射：决定稿

起草于 2026-12-23，同一天由另一个会话核过一遍（改了什么、还有哪些意见，见第 9 节），2026-12-23 用户批准。范围是用户定的 13 节，都是量子力学。甲稿是 `batch-31-spin-many-body.md`（17 节，建议写成 19 节），共用的概念、记号、锚点名、情境归属以它为准。两份合起来算一批。只写了这一份稿子，没有改 `content/`、plan.md、TODO.md、代码、甲稿。`progress/` 误列过一次目录名（输出丢弃了，没有看），没有读里面的文件，也没有改。

**批准和补充**（写代码的会话记；正文原话不改，以这里为准）：

- 2026-12-23 用户批了：范围 13 节；第 6 节第 1 条取甲（新建 `spin-orbit-coupling`）。甲稿另外多建一节 `composite-systems`，不影响这里的层级和波次。第 2 节的 goal、前置照写的全改，大纲已落盘（全站 726 节）。
- 第 9.2 节各条采纳：
  - 第 2 条：`radiative-transitions` 的第 7 到 9 步放在最后，前六步不引它们；开头的问题写成两半（为什么 2p 只活$1.6\,\mathrm{ns}$，为什么 2s 不）。写过 120 分钟时，拆选择定则那一半，要先问用户。
  - 第 3 条：`wkb-approximation` 写过 120 分钟时，从「垒的指数、$\alpha$衰变」处拆，要先问用户。
  - 第 4 条点名的题和选项都换，替换的草案可以照用，也可以换别的，在汇报里写明；选择题的字母不变。
  - 第 5 条：「散射」「吸收」「平均寿命」不进术语表，只在 `cross-sections`、`radiative-transitions` 加锚点。
  - 第 6 条：`spin-orbit-coupling`、`aharonov-bohm` 各补一道有情境的题。
  - 第 8 条：引甲稿的题按内容找，别按题号。
- **篇幅**：130 分钟以内写足就留着，由写代码的会话判断；超过 130 分钟才去问用户拆不拆（用户 2026-12-23 由 120 放宽，下文写「过 120」的都照 130）。不为压篇幅省略，也不注水。
- 第 9.1 节是已经改在正文里的错，别再照旧写。
- 写下来以后查出的稿子的毛病、前面各节留下的提醒，接着记在这里（全文在各节审查报告「给后面的节的提醒」）：

约定：

- 小节名不带领域的是量子力学的，别的领域写明。`小节#锚点` 是锚点，`小节:行号` 是今天（提交 3083103）那一节 `lesson.md` 的行号，题目写「第 N 题」。
- 脚本在 `C:\Users\sunmo\AppData\Local\Temp\claude\s\587376800599\scratchpad\research-b31-yi`：`trial.mjs` 试算层级和多余前置（底图是甲稿改完以后的），`has2.mjs` 查谁的链上有什么，`n1.mjs` 到 `n8.mjs` 算数，`refs.mjs` 查稿里提到的小节在不在链上、锚点存不存在。
- 「链上」都按**两份稿子的前置全改完以后**的图查。
- 题目后面写「情境」的照严口径算数。没写位数的数值题都是三位有效数字、`tolerance: { rel: 5.0e-3 }`，整数题 `exact: true`。
- 「我替你定的」：小事，按推荐写进正文，列在第 6 节末尾。标「（暂找不到来源）」的，写稿时原样在那一句末尾括注。

---

## 0. 一页摘要

- 用户定 13 节，稿子建议写成 **14 节**：新建一个 id（**撤不回**）`spin-orbit-coupling`「自旋-轨道耦合」。不拆，`fine-structure` 一节要装托马斯因子、两个径向平均、三项修正、碱金属双线和兰姆移位，估 140 到 150 分钟。
- 估的合计约 1456 分钟，每节 92 到 118。和甲稿合起来 33 节、约 3420 分钟，**仍是 8 波**，一波不超过 6 节：乙的 4 节只等批次 30，和甲的第 1 波并排。
- 前置改 8 节，已写的小节层级一节不变（光学 `lasers` 仍是 37），多余前置 0→0。`cross-sections` 照上一批说过的改挂 `scattering-states`，散射三节各降一层。
- 近似方法怎样分工：变分法只给上界，不要求「小」；微扰论要求差别小，给逐阶修正；WKB 要求势能变得缓，不要求差别小。三节各在开头说一句自己管什么。
- 微扰级数老实说：一阶、二阶是「差别趋于 0 时的渐近」，整条级数常常发散（谐振子加$x^4$，对每个正的强度都发散），写成边界情况，不写「阶数越高越准」。
- 含时的一条线：两能级准确解（拉比）→ 一阶微扰 → 许多末态加起来成黄金规则 → 辐射。黄金规则写明时间的两头：不太短（能量窗要窄），不太长（概率要小、还没有走到盒子尽头再回来）。
- 自发辐射的速率靠爱因斯坦 1917 年的关系得到，不讲量子化的光场；和电磁学 `dipole-radiation` 的功率用$p_0=2\lvert\mel f{q\vb r}i\rvert$对上，**一分不差**（不只是量级）。
- 选择定则由球谐函数的积分得出，用调和多项式的一个恒等式证完，不靠角动量算符（它不在链上）。
- 散射：往外走的波取$e^{ikr}$（时间因子是$e^{-iEt/\hbar}$）；分波不引球贝塞尔函数，用勒让德展开加分部积分得到远处的样子。
- 不要新的动画组件。进表 51 条（第 4.4 节）。

---

## 1. 这一批写哪几节

`proofPolicy` 都是领域的 `sketch`。分钟数照批次 30 写成的比：`oscillator-ladder`（4 个定义、7 条定理）98，`hydrogen-energy-levels` 96，`central-potentials`（3 定义、4 定理）105，`tunneling` 82，热学 `blackbody-radiation` 115，`measurement` 120，`scattering-states` 64。

### 1.1 乙的 14 节

| id | 标题 | 直接前置（改后） | 层 | 分钟 | 新概念 |
| --- | --- | --- | --- | --- | --- |
| `variational-method` | 用变分法估算基态能量 | `measurement`、变分法 `rayleigh-quotient`、`hydrogen-wavefunctions` | 33 | 100 | 变分原理、试探波函数 |
| `wkb-approximation` | WKB 近似 | `tunneling`、`oscillator-ladder`（加）、`central-potentials`（加） | 33 | 118 | WKB 近似、连接公式（$\alpha$衰变） |
| `perturbation-theory` | 定态微扰论 | `measurement`、`oscillator-ladder`（加） | 32 | 110 | 微扰、一阶和二阶修正 |
| `degenerate-perturbation` | 简并微扰论 | `perturbation-theory`、`hydrogen-wavefunctions`（加） | 33 | 98 | 好的零级状态、斯塔克效应 |
| `spin-orbit-coupling`（新建） | 自旋-轨道耦合 | `degenerate-perturbation`、`adding-angular-momenta`、`spin-precession`、电磁学 `biot-savart` | 36 | 98 | 自旋-轨道耦合 |
| `fine-structure` | 氢原子的精细结构 | `spin-orbit-coupling`（换）、狭义相对论 `four-momentum` | 37 | 102 | 精细结构、精细结构常数 |
| `zeeman-effect` | 塞曼效应 | `fine-structure`、`radiative-transitions`（加） | 38 | 95 | 塞曼效应、朗德 g 因子 |
| `time-dependent-perturbation` | 含时微扰论 | `perturbation-theory`、`time-evolution` | 34 | 108 | 拉比振荡、跃迁概率 |
| `fermi-golden-rule` | 费米黄金规则 | `time-dependent-perturbation`、热学 `density-of-states` | 35 | 100 | 黄金规则、能级宽度 |
| `radiative-transitions` | 原子的辐射跃迁与选择定则 | `fermi-golden-rule`、`hydrogen-wavefunctions`、热学 `blackbody-radiation`、电磁学 `dipole-radiation`（加）、`em-wave-energy`（加） | 36 | 118 | 爱因斯坦系数、选择定则 |
| `aharonov-bohm` | 电磁势与阿哈罗诺夫-玻姆效应 | `time-evolution`、`three-dimensional-box`（加）、分析力学 `charged-particle-lagrangian`（换掉 `gauge-potentials`） | 34 | 102 | 量子力学里的规范变换、AB 效应 |
| `cross-sections` | 散射截面 | `scattering-states`（换掉 `tunneling`）、`central-potentials`、电磁学 `gauss-law`（加） | 32 | 105 | 微分截面、散射振幅 |
| `born-approximation` | 玻恩近似 | `cross-sections`、偏微分方程 `greens-functions` | 33 | 92 | 玻恩近似（形状因子顺带） |
| `partial-waves` | 分波法 | `cross-sections` | 33 | 110 | 分波、相移、散射长度 |

### 1.2 全批的波次（两份合排）

| 波 | 甲（分钟） | 乙（分钟） | 节数 |
| --- | --- | --- | --- |
| 1 | `generalized-uncertainty` 95、`momentum-space` 100 | `perturbation-theory` 110、`variational-method` 100、`wkb-approximation` 118、`cross-sections` 105 | 6 |
| 2 | `composite-systems` 85、`time-evolution` 95、`angular-momentum` 115 | `degenerate-perturbation` 98、`born-approximation` 92、`partial-waves` 110 | 6 |
| 3 | `heisenberg-picture` 85、`symmetries` 105、`spin` 115 | `time-dependent-perturbation` 108、`aharonov-bohm` 102 | 5 |
| 4 | `spin-precession` 95、`adding-angular-momenta` 98 | `fermi-golden-rule` 100 | 3 |
| 5 | `entanglement` 100、`identical-particles` 118 | `radiative-transitions` 118、`spin-orbit-coupling` 98 | 4 |
| 6 | `density-matrix` 112、`atoms` 105、`band-structure` 108、热学 `quantum-statistics` 100 | `fine-structure` 102 | 5 |
| 7 | `bloch-electrons` 90、热学 `fermi-gas` 105、热学 `bose-einstein-condensation` 108 | `zeeman-effect` 95 | 4 |
| 8 | 热学 `white-dwarfs` 85 | — | 1 |

- 每一节开写时它的前置都已经写完。第 5 波四节平均 113 分钟，单节最长；合计最长的是第 1 波（6 节，628 分钟）。
- 同一波里的节互不为前置，互不引：`variational-method` 和 `wkb-approximation`、`perturbation-theory`；`born-approximation` 和 `partial-waves`；`fermi-golden-rule` 和甲的 `adding-angular-momenta`；`atoms` 和 `fine-structure`。只能当旁白链过去。
- 用户不批新建 id 时：第 5 波的新节换成 `fine-structure`（节数不变，第 6 波少一节），`zeeman-effect` 挪到第 6 波，层级回到 36、37。
- 甲稿改了波次的话，乙只要守住：`time-dependent-perturbation`、`aharonov-bohm` 在 `time-evolution` 之后，`spin-orbit-coupling` 在 `spin-precession`、`adding-angular-momenta` 之后。

---

## 2. 大纲改动清单

和甲稿的一起一次落盘。改完跑 `npm run content`，看没有多余前置的警告。

### 2.1 新建的节（撤不回，第 6 节第 1 条）

`physics.quantum-mechanics.spin-orbit-coupling`，标题「自旋-轨道耦合」，goal「会由电子的磁矩写出自旋-轨道耦合，并用它求碱金属双线和氢原子 2p 能级的分裂。」，前置 `[physics.quantum-mechanics.degenerate-perturbation, physics.quantum-mechanics.adding-angular-momenta, physics.quantum-mechanics.spin-precession, physics.electromagnetism.biot-savart]`，`status: outline`。

### 2.2 标题、goal 改动

| 节 | 改什么 | 改成 | 理由 |
| --- | --- | --- | --- |
| `fine-structure` | goal | 会用微扰论求相对论修正和达尔文项，合上自旋-轨道耦合，写出氢原子的精细结构。 | 自旋-轨道耦合归新节。不拆就不改 |

其余逐条对过，不改。`time-dependent-perturbation` 的 goal 先说跃迁概率、再说拉比振荡，正文次序相反（先准确解，后近似），goal 照旧成立。`radiative-transitions` 标题里有「选择定则」，六处已写的链接用着这个标题，不改。

### 2.3 前置改动

| 节 | 现在 | 改成 | 理由 |
| --- | --- | --- | --- |
| `wkb-approximation` | `tunneling` | 加 `oscillator-ladder`、`central-potentials` | 量子化条件要拿谐振子核对（它第 8 题正问旧规则的$\frac12$）；$\alpha$衰变是${l=0}$的径向方程。经后一节，常微分方程 `series-solutions` 里的艾里方程也到了链上 |
| `perturbation-theory` | `measurement` | 加 `oscillator-ladder` | 三次项、四次项的矩阵元用升降算符算；链上现在没有谐振子 |
| `degenerate-perturbation` | `perturbation-theory` | 加 `hydrogen-wavefunctions` | 斯塔克效应要 2s、2p 的波函数；「简并度」的定义在 `three-dimensional-box`，也由它带来 |
| `fine-structure` | 5 个 | `spin-orbit-coupling`、`four-momentum` | 其余三个量子力学的前置经新节已在链上 |
| `zeeman-effect` | `fine-structure` | 加 `radiative-transitions` | 「谱线分成几条、哪几条看得见」要$\Delta m$的规则。层级不变 |
| `radiative-transitions` | 3 个 | 加电磁学 `dipole-radiation`、`em-wave-energy` | 光的能量密度和场强的关系、经典功率，都要拿来推，不只是旁白。两节在 26、25 层，不影响层级 |
| `aharonov-bohm` | `time-evolution`、`gauge-potentials` | `time-evolution`、`three-dimensional-box`、分析力学 `charged-particle-lagrangian` | goal 第一句「写出带电粒子的哈密顿量」就是把那一节的经典式子戴上帽子，它又带来 `gauge-potentials`。三维的薛定谔方程原来不在链上 |
| `cross-sections` | `tunneling`、`central-potentials` | `scattering-states`、`central-potentials`、电磁学 `gauss-law` | 真正要的是概率流的比值；上一批第 2.4 节说过到这一批定。「立体角」在 `gauss-law` 起名，现在不在链上 |

`variational-method`、`time-dependent-perturbation`、`fermi-golden-rule`、`born-approximation`、`partial-waves` 不改。

### 2.4 讨论过、不改的前置

- `variational-method` 加 `identical-particles`：不加。层级 33 变 37，第 1 波挪到第 6 波。上界对**一切**两粒子波函数成立，用不着对称化；试探函数对调两个电子不变，自旋怎样配才许这样放，写一句旁白链过去（3.1 第 5 步）。
- `spin-orbit-coupling` 加狭义相对论 `field-tensor`：不加。电子「看到」的磁场用 `biot-savart` 例 2 的运动点电荷公式得到，精度到$\frac{v}{c}$的一次方，够用。
- `radiative-transitions` 加 `angular-momentum`：不加。规则由积分得出；「光子带走一份角动量」当旁白。
- `radiative-transitions` 加 `larmor-formula`：不加。`dipole-radiation` 的功率就是它的平均，要对照的一句给链接。
- `fermi-golden-rule` 加 `hydrogen-wavefunctions`：不加，例子避开氢原子的电离。
- `partial-waves` 加 `born-approximation`：不加，两节同一波，互相旁白。
- `partial-waves` 加偏微分方程 `bessel-functions`：不加。见 3.14 第 2 步。
- `wkb-approximation` 加 `oscillator-series`、`hydrogen-energy-levels`：不加。前者第 8 题（2）指过去，这一节从自己这边回指一句；氢原子的对照放第 8 题，玻尔的能级 `bohr-model` 在链上。

### 2.5 试算

`node trial.mjs`（底图含甲稿全部改动）：`cross-sections` 33→32，`born-approximation`、`partial-waves` 34→33，`fine-structure` 36→37，`zeeman-effect` 37→38，新节 36。已写的小节**一节也不变**，光学 `lasers` 仍是 37。多余前置 0→0，没有成环。不建新节时，`fine-structure` 的前置要写成 `degenerate-perturbation`、`adding-angular-momenta`、`spin-precession`、`four-momentum`、电磁学 `biot-savart`（`hydrogen-wavefunctions` 经第一个已在链上，留着就多余），别的照改，也没有多余的。

---

## 3. 每节的内容安排

### 3.0 各节共用

**情境归属。** 归别的节的不用，包括拿来当一句话的例子。甲稿第 3.0 节的表照守。已写小节用过、不再当主情境的：扫描隧道显微镜、闪存、场发射、氨分子、电子泡、一氧化碳和氯化氢的振动、色心、施主、钠的 2.10 eV、氢分子离子、中子弹跳、铯钟、喷泉钟、偏振片、中微子、量子芝诺。

| 节 | 主情境（开头、例题） | 题目里的情境 |
| --- | --- | --- |
| `variational-method` | 氦的 79.0 eV（海勒拉斯 1929）；量子化学里的高斯型函数 | 高电子迁移率晶体管里的薄层电子、$\mathrm{H^-}$的一个参数不够、在量子计算机上量能量 |
| `wkb-approximation` | 铀-238 和钋-212 的半衰期；氙二聚体有几级 | 质子穿过反应的垒、1977 年的$\Upsilon$粒子、钋的几种同位素、太阳里的质子、伽莫夫 1928、索末菲的旧规则 |
| `perturbation-theory` | 碘蒸气的荧光；量子阱光调制器 | 超导量子比特、两个能级靠近、固体受热膨胀、戴森 1952 的论证、惰性气体原子的吸引 |
| `degenerate-perturbation` | 斯塔克 1913；原子落到晶体表面上的 p 状态 | $B_s$介子来回变、等离子体里的谱线变宽、二氧化碳的费米共振、2s 原子一碰电场就掉下去、水分子的「永久」电偶极矩 |
| `spin-orbit-coupling` | 钠黄光为什么是两条 | 钾的双线、星系团热气体里的铁、原子核的幻数、托马斯 1926 |
| `fine-structure` | 迈克耳孙和莫雷 1887 年看$\mathrm H_\alpha$；莱曼$\alpha$ | 由微波频率定$\alpha$、帕邢 1916 年的氦离子、兰姆 1947、$\alpha$会不会随年代变 |
| `zeeman-effect` | 塞曼 1896；黑子里的铁线（黑尔 1908） | 太阳磁像仪、磁白矮星、「反常」这个名字、磁场能把原子压扁吗 |
| `time-dependent-perturbation` | 铷原子的微波$\pi$脉冲；带电粒子从分子旁边飞过 | 超导量子比特的脉冲、阱里挪动离子不许它晃、拉姆齐 1949、看多久才分得清频率、磁共振里慢慢扫过共振 |
| `fermi-golden-rule` | 激发的原子不分老幼；量子点里漏掉的电子；氚的$\beta$谱（费米 1934） | 氦的双激发态、谱的末端和中微子的质量、两条出路、太阳为什么看不透（$\mathrm H^-$）、盖革计数器盯着放射源 |
| `radiative-transitions` | 2s 和 2p 差一亿倍的寿命；$n=3$的三种状态怎样落下来 | 激光冷却、托卡马克里的氩离子、爱因斯坦 1917、星云里认不出的两条绿线、镜子之间的原子 |
| `aharonov-bohm` | 外村彰的环形磁体；1985 年的金环 | 超导干涉仪、电子全息、朗道能级、只有 0 和$\pi$的结果、狄拉克的磁单极 |
| `cross-sections` | 氙-135 停住的反应堆；铂板上的八千分之一 | 镉控制棒、盖革-马斯登 1913 的数表、氙-135 和汉福德、「总截面无穷大」 |
| `born-approximation` | 电子显微镜里的原子；用电子量出原子核有多大（霍夫斯塔特） | 屏蔽长度、金核、气体分子的电子衍射、$\alpha$粒子能量高了就不合卢瑟福、血红蛋白的相位 |
| `partial-waves` | 慢粒子眼里的硬球；冉绍尔 1921 | 中子和质子的 20.4 靶恩、氙-135 离极限有多远、影子散射、中子镜告诉你的正负号 |

氙在三处出现，各是各的事：`wkb-approximation` 是两个原子连成的分子，`cross-sections`、`partial-waves` 是同一个原子核的吸收（前一节提出问题，后一节回答，不重复算）。$\mathrm{H^-}$在 `delta-potential` 例 1 用过一维模型，这里用在两道题里，问的是别的事。

核稿查出的例外：甲稿第 3.0 节把「钠黄光」列在用过的旧情境里，这里的 `spin-orbit-coupling` 开头、例 1 和 `zeeman-effect` 例 1 仍用它；`hydrogen-energy-levels` 例 2 只说过「3p 其实是靠得很近的两级」，为什么分成两级正要在这里讲，留着。碘的那一份振动能量在热学 `einstein-solid` 第 1 题出现过（只当数据）。太阳里的质子在热学 `maxwell-speed-distribution` 第 7 题问过，见 3.2 第 6 题。

**哪个结论归哪一节讲一次**（别处只引）：

| 结论 | 归哪一节 |
| --- | --- |
| $\expval H\ge E_1$，误差是波函数误差的二次 | `variational-method` |
| 半经典的波、转折点的零头、垒的指数、每撞一次漏掉$T$ | `wkb-approximation` |
| 两个能级靠近时的准确式子$\pm\sqrt{(\frac\Delta2)^2+\lvert W\rvert^2}$、能级互相排斥 | `perturbation-theory` |
| $\dv{E}{\lambda}=\expval{\pdv{\hat H}\lambda}$（赫尔曼-费曼） | `perturbation-theory` |
| 在简并的状态里先挑好的零级状态；守恒量帮着挑 | `degenerate-perturbation` |
| $\expval{\frac1{r^2}}$、$\expval{\frac1{r^3}}$、因子$\frac12$ | `spin-orbit-coupling` |
| $\alpha=\frac{e^2}{4\pi\varepsilon_0\hbar c}$、三项之和只看$n$、$j$ | `fine-structure` |
| 一对能级在振荡的外力下的准确解、一阶跃迁概率 | `time-dependent-perturbation` |
| 按直线增长的跃迁、寿命和宽度$\Gamma=\frac\hbar\tau$ | `fermi-golden-rule` |
| $A$、$B$系数，$\Delta l=\pm1$ | `radiative-transitions` |
| 相位变换和势的变换配套；环上能级随磁通量变 | `aharonov-bohm` |
| $\dv\sigma\Omega=\lvert f\rvert^2$、卢瑟福公式的经典推导 | `cross-sections`；`born-approximation` 只比较 |
| 光学定理、幺正极限、散射长度 | `partial-waves` |

**选择题的字母。** 每节第 2 题是多选题，5 个选项。甲稿写完以后量子力学是 A21 B20 C19 D19 E19，加上这 14 道变成 **A26 B26 C26 D26 E26**。

| 节 | 正确 | 节 | 正确 | 节 | 正确 |
| --- | --- | --- | --- | --- | --- |
| `variational-method` | B、D | `fine-structure` | B、C | `aharonov-bohm` | B、D |
| `wkb-approximation` | A、C | `zeeman-effect` | A、E | `cross-sections` | A、C、E |
| `perturbation-theory` | C、E | `time-dependent-perturbation` | B、C、D | `born-approximation` | B、C |
| `degenerate-perturbation` | A、B、D | `fermi-golden-rule` | C、E | `partial-waves` | D、E |
| `spin-orbit-coupling` | D、E | `radiative-transitions` | A、D、E | | |

**题目的共同要求。** 思考题是给写稿的方向，小问的措辞写稿时定。标「已知」的，题干里照写。答案都用脚本算过，写稿时按题面的常数重算。

### 3.1 `variational-method` 用变分法估算基态能量

- **问题**：氦只比氢多一个电子，薛定谔方程就解不出来了。1929 年，海勒拉斯（Egil Hylleraas）却把两个电子都拿走要的能量算到和实验几乎没有差别，约$79.0\,\mathrm{eV}$。没有解出方程，他凭什么知道自己算得准？
- **链**：有 `measurement`、`hydrogen-wavefunctions`、`parity-and-nodes`、`infinite-well`、变分法 `rayleigh-quotient`、`three-dimensional-box`、勒让德多项式。没有 `oscillator-ladder`、自旋、全同粒子、微扰、电磁学 `gauss-law` 和 `shell-theorem`。
- **主线**：
  1. 任取一个状态，测能量，每次的读数都不低于最低的一个，平均当然也不低。这就是全部道理。
  2. 定理（`thm-variational-principle`，变分原理）：设$\ket\psi$归一化，在$\hat H$的定义域里，$E_1$是能量读数里最低的一个。那么$\expval H\ge E_1$，取等号当且仅当$\ket\psi$在$E_1$的本征空间里。本征态组成正交规范基时证完：$\expval H=\sum E_n\lvert c_n\rvert^2$（`measurement#thm-measurement-average`）。
  3. 边界情况：原子的能量有连续的一段，上面的证明不够用。一维的写成 `parity-and-nodes` 第 6 题那条，条件照抄：粒子能到的是一整段区间，$V$分段连续、有下界、在墙边有界，伸到无穷远的一头趋于有限的数或$+\infty$，$E_1<V_\infty$，$\varphi$取实值、连续、分段光滑、墙上是 0、已归一化；动能写$\frac{\hbar^2}{2m}\int\lvert\varphi'\rvert^2\dd x$，有尖角也能用。氢原子有现成的 `hydrogen-energy-levels#thm-hydrogen-lower-bound`。氦的照物理的办法用，写明。
  4. 起名试探波函数（`def-trial-wave-function`）。定理（`thm-variational-error`）：$\ket\psi=\sqrt{1-\varepsilon^2}\,\ket{\psi_1}+\varepsilon\ket\phi$，$\ket\phi$和$\ket{\psi_1}$正交，那么$\expval H-E_1=\varepsilon^2\bigl(\mel\phi{\hat H}\phi-E_1\bigr)$。读法：误差按平方变小，波函数差一成，能量差的只是百分之一乘上「混进来的那一份高出多少」。所以能量准不等于波函数准。和 `rayleigh-quotient` 第 8 题说的「曲线在底部很平」是一回事。
  5. 氦：$\hat H$写出五项。**两个电子放在同一个空间状态里许不许**：（甲）变分原理对每个$\Psi(\vb r_1,\vb r_2)$都成立，所以算出的总是上界，和许不许没有关系；（乙）取的函数对调两个电子不变，真实的氦最低的状态也正是这样，自旋怎样配合才许，见全同粒子（旁白）。氦原子为什么只到两个电子为止、锂为什么不能这样放，归甲的 `identical-particles`、`atoms`，这里一句也不推。
  6. 定理（`thm-electron-repulsion`）：两个电子都处在$\sqrt{\frac{Z^3}{\pi a^3}}e^{-Zr/a}$，$\expval{\frac1{r_{12}}}=\frac{5Z}{8a}$。证明思路：固定$\vb r_1$，对$\vb r_2$的方向积分，$\frac1{r_{12}}$的平均是$\frac1{\max(r_1,r_2)}$（一元积分，当场做），再对两个半径积分。
  7. 只改一个参数时，先改「伸缩」：$\psi$整个缩放$s$倍，$K\propto s^2$，库仑势能$\propto s$，最好的一个满足$\expval V=2E$、$\expval K=-E$（对上 `hydrogen-wavefunctions` 第 6 题的结果）。算完拿它核对。
  8. 参数进在系数里（线性变分，里茨 1909）：几个函数的组合，最低上界是矩阵的最低本征值；多放一个函数只会更低或不变（第 6 题）。
  9. 界线：只给上界，不说离得多近；激发态要另有办法（和更低的正交，或者换宇称）。
- **例题**：
  - 例 1（高斯型函数）：量子化学的程序多半不用$e^{-r/a}$，用$e^{-br^2}$，因为几个原子核上的高斯函数相乘还是高斯函数（博伊斯 1950）。对氢原子试$e^{-br^2}$，$E=\frac{3\hbar^2b}{2\mu}-\frac{e^2}{4\pi\varepsilon_0}\sqrt{\frac{8b}\pi}$，最好的是$\frac8{3\pi}E_1\approx-11.5\,\mathrm{eV}$，差一成半。白话：错在质子处没有尖角、尾巴又收得太快，可是能量只差一成半。
  - 例 2（氦）：取$Z'$当参数，$E=2\lvert E_1\rvert\bigl(Z'^2-\frac{27}8Z'\bigr)$，$Z'=\frac{27}{16}$，$E\approx-77.5\,\mathrm{eV}$，实测$-79.0$。取$Z'=2$是$-74.8$。第一电离能$77.5-54.4=23.1$（实测$24.6$）。白话：另一个电子替核挡掉了约$\frac5{16}$份$e$（核电荷是 2 份，等效剩 1.69 份）。注意电离能是两个数相减：$\mathrm{He^+}$的能量$-54.4$是准确的，氦的是上界，所以算出的$23.1$是第一电离能的**下界**（实测$24.6$，合）。要是两个数都由变分法估来，相减就什么界也不是。
- **图**：`function-plot`：氦的$E(Z')$和实测的一条横线，滑块核电荷$Z$（2 到 4）；SVG：能级和一个试探状态的份额，平均总在最低一级上面。
- **术语**：进表 `variational-principle`、`trial-wave-function`。变分法那边的 `trial-function` 另是一条，链上，不标。
- **题目**：
  1. 易：宽$a$的无限深方势阱里，试探函数正比于$\psi_1+0.200\,\psi_3$。$\expval H$是几个$E_1$？$1.31$。解答：振幅差两成，能量差三成，因为混进来的那一级很高。
  2. 易，多选，选 B、D：A「波函数差百分之几，能量也就差百分之几」；B「试探函数多添一个参数，原来的仍取得到，最好的上界不会升高」；C「算出的能量比准确的测量值低，说明试探函数挑得特别好」（题干写明$\hat H$没有漏项）；D「一维、$V$左右对称、条件都满足时，任取归一化的奇试探函数，$\expval H$不低于最低的奇束缚态的能量」；E「两个试探函数里能量低的那个，算出的$\expval{r^2}$也一定更准」。
  3. 中（情境）：晶体管的薄层里，电子一边是墙，另一边受匀强力，${V=eFz}$。1966 年方和霍华德取${\psi=Cze^{-bz/2}}$。$m=0.067m_{\mathrm e}$，$F=5.0\times10^6\,\mathrm{V/m}$，最好的上界是多少 meV？$60.0$（准确值$56.6$，高$5.9\%$）。用到$E=\frac{\hbar^2b^2}{8m}+\frac{3eF}b$。
  4. 中（情境）：例 2 的函数给$-77.49\,\mathrm{eV}$，实测$-79.005$。已知和它空间对称一样的下一级至少高$19.8\,\mathrm{eV}$。例 2 的状态里，基态的份额$\lvert c_1\rvert^2$至少是多少？$0.923$。
  5. 难：证明第 2、4 步；再证：$\ket\phi$和$\ket{\psi_1}$正交时$\mel\phi{\hat H}\phi\ge E_2$；要是$\psi_1$只知道一个近似，正交了还能不能保证？
  6. 难：里茨法。两个正交规范的函数，$\hat H$的$2\times2$矩阵的本征值${\lambda_1\le\lambda_2}$。证明$\lambda_1\le\min(H_{11},H_{22})$，$\lambda_1\ge E_1$，$\lambda_2\ge E_2$。
  7. 思考（情境）：对$\mathrm{H^-}$照例 2 做，得$-12.9\,\mathrm{eV}$，比氢原子加一个远处的电子（$-13.6$）还高。有人由此说「$\mathrm{H^-}$不存在」。错在哪里？实验说拆开它要$0.754\,\mathrm{eV}$。1944 年钱德拉塞卡让两个电子的参数不一样，就得到比$-13.6$低的数，这时为什么一个计算就能下结论？
  8. 思考（情境）：有一种用法：在量子计算机上准备带参数的状态，量$\expval H$，再由普通计算机调参数。读数有噪声，机器也会出错。哪些错误会破坏「总在上面」，哪些不会？没有准确答案可比时，你怎样判断该停了？
- **误区候选**：「能量算准了，波函数就准了」；「变分法就是微扰论，要求试探函数已经很接近」。
- **留给后面**：对称化（`identical-particles`）；平均场、屏蔽（`atoms`）；氦的激发态。
- **篇幅风险**：中（100）。

### 3.2 `wkb-approximation` WKB 近似

- **问题**：铀-238 放出的$\alpha$粒子，衰变能是$4.27\,\mathrm{MeV}$，钋-212 的是$8.95\,\mathrm{MeV}$，只差一倍。半衰期一个是 45 亿年，一个是$0.3\,\mu\mathrm s$，差了约$5\times10^{23}$倍。什么样的规律，能把两倍变成这么多？
- **链**：有 `tunneling`、`oscillator-ladder`、`central-potentials`、`scattering-states`、`bohr-model`、`parity-and-nodes`、常微分方程 `series-solutions`（艾里方程的级数解，例 1）。没有 `oscillator-series`、`hydrogen-energy-levels`、概率论 `exponential-distribution`、微扰、变分。半衰期是平均寿命的$\ln2$倍，当场说一句。
- **主线**：
  1. 势能变得缓：在几个波长里几乎不变，那么处处都像平面波，只是波数$k(x)=\frac{p(x)}\hbar$慢慢变，$p=\sqrt{2m(E-V)}$。
  2. 定义（`def-wkb`）：$\psi\approx\frac C{\sqrt{p(x)}}e^{\pm\frac i\hbar\int p\,\dd x}$；经典禁区里$p$换成$\hbar\kappa$，$\psi\approx\frac C{\sqrt\kappa}e^{\pm\int\kappa\,\dd x}$。条件：$\bigl\lvert\dv{}x\frac1{k(x)}\bigr\rvert\ll1$。推导：$\psi=e^{iS/\hbar}$，按$\hbar$展开，留两阶（第 5 题写完）。读法：$\frac1{\sqrt p}$就是「跑得慢的地方待得久」，概率流不变。
  3. 边界情况：转折点上$p=0$，条件一定不满足，式子还会冲到无穷大。能量再高也躲不开。
  4. **连接公式证到哪一步**：（甲）转折点附近把$V$当直线，方程化成艾里方程$y''=xy$，链上解过级数；（乙）收得住的那个解，在禁区里像$\frac1{2x^{1/4}}e^{-\frac23x^{3/2}}$时，在另一边像$\frac1{\lvert x\rvert^{1/4}}\sin\bigl(\frac23\lvert x\rvert^{3/2}+\frac\pi4\bigr)$。定理（`thm-connection`）写这一条，**「这是定理，这里不证」**：要用艾里函数的积分表示，不在链上；拿级数算两边几个点核对，列表（$x=1$、2、4：里面准确$0.1353$、$0.0349$、$0.000952$，近似$0.1448$、$0.0360$、$0.000963$；外面准确$0.536$、$0.227$、$-0.0703$，近似$0.560$、$0.215$、$-0.0653$；数是照艾里函数通常的归一化写的）。（丙）于是$\frac1\hbar\int p\,\dd x$在每一头各添一份零头：平缓的转折点添$\frac\pi4$，硬墙添$\frac\pi2$（墙上$\psi=0$，这一半当场证）。
  5. 定理（`thm-wkb-quantization`）：阱的两头都是平缓的转折点$x_1$、$x_2$，$\int_{x_1}^{x_2}p\,\dd x=\bigl(n+\frac12\bigr)\pi\hbar$，$n=0,1,2,\dots$；一头是硬墙，$n+\frac34$；两头都是，$n+1$。接 `oscillator-ladder` 第 8 题：旧规则的$nh$为什么缺$\frac12$，势阱为什么又不缺。和 `bohr-model` 的$L=n\hbar$同出一源（圆轨道上$\oint p\,\dd x=nh$），氢原子的零头在第 8 题。
  6. 误差：对光滑的势，能级的相对误差约按$\frac1{(n+\frac12)^2}$变小（这是定理，这里不证）。列$V\propto x^4$的表：$n=0$到 4，相对误差$18\%$、$1.3\%$、$0.56\%$、$0.29\%$、$0.17\%$。谐振子、势阱碰巧全对，说明碰巧（抛物线上高阶项正好抵消，这里不证）。
  7. 定理（`thm-level-spacing`）：$n$大时$E_{n+1}-E_n\approx h\nu(E)$，$\nu$是这个能量的经典频率。对$E$求导，$\dv{}E\int p\,\dd x$正是半个周期。兑现 `oscillator-series` 第 8 题（2）「谷开得比抛物线快，间隔往上变小」：谷宽了，来回一趟就慢（只指过去）。`bohr-model` 第 5 题证过氢的圆轨道是它的特例，回指一句，别重证。
  8. 定理（`thm-wkb-tunneling`）：$T\approx e^{-2\gamma}$，$\gamma=\int_{x_1}^{x_2}\kappa\,\dd x$，条件是垒缓、$\gamma\gg1$。兑现 `tunneling:147` 的「条件和做法」。和方垒的$\frac{16E(V_0-E)}{V_0^2}e^{-2\kappa a}$比：指数一样，系数不同，因为方垒的边不缓。「斜的垒顶量到的约是两边逸出功的平均」（`tunneling` 第 4 题）：$5.0$降到$4.0\,\mathrm{eV}$、宽$0.60\,\mathrm{nm}$，$2\gamma=13.035$，取平均是$13.041$。
  9. 定理（`thm-decay-rate`）：关在垒里的粒子，每秒漏掉的概率约是$\frac T{\tau_0}$，$\tau_0$是来回一趟的时间。兑现 `tunneling:111`：由里面的 WKB 波归一化，再算外面的概率流，正好得到「每撞一次漏掉$T$」。所以剩下的按$e^{-t/\tau}$减少，$\tau\approx\frac{\tau_0}T$。
- **例题**：
  - 例 1（氙二聚体有几级）：两个氙原子的势能取$V=4\epsilon\bigl[(\frac sr)^{12}-(\frac sr)^6\bigr]$，$\epsilon=24.4\,\mathrm{meV}$，$s=0.389\,\mathrm{nm}$。让$E\to0$，$n_{\max}+\frac12\approx\frac{s\sqrt{2\mu\epsilon}}{\pi\hbar}\times0.841$（积分数值给出），约 28.8，所以有 29 级上下。换成氖只有两三级。白话：不解方程就数得出有几级。更准的势能给出二十几级（暂找不到来源）；离分开很近时 WKB 也不准，写明。
  - 例 2（$\alpha$衰变）：核里平底，外面是库仑垒，${l=0}$，$2\gamma=\frac{2\sqrt{2\mu Q}}\hbar b\bigl[\arccos\sqrt{\frac Rb}-\sqrt{\frac Rb(1-\frac Rb)}\bigr]$，$b=\frac{2Z_{\mathrm d}e^2}{4\pi\varepsilon_0Q}$（$Z_{\mathrm d}$是剩下的核的）。取$R=1.2(A_{\mathrm d}^{1/3}+4^{1/3})\,\mathrm{fm}$：铀-238 $R=9.30$、$b=60.7\,\mathrm{fm}$，$2\gamma=88.0$，$T\approx6\times10^{-39}$，每秒撞$8\times10^{20}$次，半衰期算出$1.5\times10^{17}\,\mathrm s$（实测$1.41\times10^{17}$）；钋-212 $2\gamma=32.3$，算出$6\times10^{-8}\,\mathrm s$（实测$3\times10^{-7}$）。**写明**：$R$差$0.1\,\mathrm{fm}$，铀的结果变约 1.5 倍；差一成，变约四十倍。核里先要有现成的$\alpha$粒子也没有算，所以对得这么好有运气；靠得住的是指数的规律。
- **图**：SVG：平缓的转折点两侧，准确解和 WKB 的两段叠在一起，标出失效的一段；`function-plot`：$\log_{10}t$对$\frac1{\sqrt Q}$，几条$Z$，滑块$Z$，不画第 4 题的三个点。
- **术语**：进表 `wkb-approximation`、`connection-formula`、`alpha-decay`（锚点 `def-alpha-decay`）。「转折点」牛顿力学已经有条目（`physics.newtonian-mechanics.turning-point`，`energy-diagrams#def-turning-point`，在链上），`bound-states`、`finite-well`、`oscillator-series` 和 `oscillator-ladder` 第 4 题也都写「转折点」：直接用，括注英文，不另立条目，不换别的叫法。「伽莫夫因子」只加锚点。
- **题目**：
  1. 易（情境）：有的反应里，一个质子从一处跳到近旁，不必翻过垒顶。垒顶附近近似是倒过来的抛物线$V_0-\frac12m\omega^2x^2$，$V_0-E=0.200\,\mathrm{eV}$，$\hbar\omega=0.124\,\mathrm{eV}$。$T$约是多少（以$10^{-5}$为单位）？$3.97$（$\gamma=\frac{\pi(V_0-E)}{\hbar\omega}$，半个椭圆的面积）。
  2. 易，多选，选 A、C：A「垒的样子和能量不变，粒子越重，$e^{-2\gamma}$越小」；B「能量足够高时，WKB 的式子在转折点上也准」；C「两头平缓的阱里，$n$很大时相邻能级的间隔约是$h$乘经典的频率」；D「不管阱的两头是什么样，规则里都要加$\frac12$」；E「$\alpha$粒子先得到一些能量，翻过垒顶，再落下来」。
  3. 中（情境）：1977 年发现的$\Upsilon$是一对很重的夸克绕着对方。有人发现，它们的能级间隔和更轻的一对几乎一样，好像势能是$V_0\ln\frac r{r_0}$。${l=0}$时用径向方程（$r=0$处当硬墙；$rV$在原点附近不是幂级数，`central-potentials` 的定理管不到对数势，这一条写进题干当已知）。已知第二级比第一级高$563\,\mathrm{MeV}$，第三级比第一级高多少 MeV？$863$（实测$895$）。解答点出：$E_n-E_1=V_0\ln\frac{n-1/4}{3/4}$，和质量无关。
  4. 中（情境，盖革-努塔尔 1911）：同一种元素的$\log_{10}t_{1/2}$对$\frac1{\sqrt Q}$近似是直线（由例 2 说明为什么）。钋-218：$Q=6.115\,\mathrm{MeV}$，$186\,\mathrm s$；钋-214：$7.833\,\mathrm{MeV}$，$1.635\times10^{-4}\,\mathrm s$。估钋-212（$8.954\,\mathrm{MeV}$）的$\log_{10}(t_{1/2}/\mathrm s)$。$-6.76$（实测$-6.52$）。
  5. 难：由$\psi=e^{iS/\hbar}$推第 2 步；写出丢掉的一项，证明它和留下的之比就是条件里的那个量；验证概率流处处相等。
  6. 难（情境）：太阳中心$\kB T=1.35\,\mathrm{keV}$，两个质子的库仑垒约$1\,\mathrm{MeV}$高。证明$2\gamma\approx\sqrt{\frac{E_{\mathrm G}}E}$（$E\ll$垒高），两个质子的$E_{\mathrm G}=493\,\mathrm{keV}$。热分布$e^{-E/\kB T}$（已知）乘$T$，峰在哪里？约$6.1\,\mathrm{keV}$，是平均$\frac32\kB T$的几倍（3 倍）。太阳为什么不一下子炸掉？热学 `maxwell-speed-distribution` 第 7 题（链外）的提示已经说了「约$6\,\mathrm{keV}$，是$\kB T$的四五倍」，只给结论没有推：题干写明出处，只问怎样推出来，别再问「主要是哪些质子」。
  7. 思考（情境）：1928 年伽莫夫，和格尼、康登，各自这样解释了$\alpha$衰变。把铀加热、加压、化合，半衰期都不变。隧穿的图像怎样说明这一点？「某一个核还要等多久」呢？$R$差一成结果就差几十倍，为什么这仍算一次成功？
  8. 思考（情境，接 `bohr-model`）：索末菲 1916 年用旧规则算氢，能级全对，没有添$\frac12$。照这一节该添。径向方程里$r\to0$不是平缓的转折点，把$l(l+1)$换成$(l+\frac12)^2$再用$n_r+\frac12$（兰格 1937，已知），得到什么？两个「错」怎样正好抵消？这算不算旧理论的功劳？
- **误区候选**：「WKB 只对高能量有用」（要的是势能变得缓）；「半衰期长，是因为$\alpha$粒子撞墙撞得慢」。
- **留给后面**：散射里的库仑势；聚变只到第 6 题。
- **篇幅风险**：很高（118）。超过 120 照规矩报；先看第 6 步的表和第 7 步能不能并进例 1。不拆：goal 把三件事写在一起，拆出$\alpha$衰变以后前一节没有像样的例子。

### 3.3 `perturbation-theory` 定态微扰论

- **问题**：一束绿光照进碘蒸气，它发出的荧光拆开来是一长串谱线，几乎等间隔，离原来的绿光越远，越密一点点。这些线是由同一个高的状态落到碘分子最低的那些振动能级上来的，线的间隔就是振动能级的间隔。照谐振子该完全等间隔。真实的势能在谷底左边陡、右边缓，多出一个三次项。三次项左负右正，平均下来正好是 0。平均是 0 的东西，怎么也能挪动能级？
- **链**：有 `measurement`、`observables`、`hilbert-space`、`infinite-well`、`oscillator-ladder`。没有 `three-dimensional-box`（简并度）、氢原子、`parity-and-nodes`、`delta-potential`、`time-evolution`、自旋。所以「不简并」当场用「只差常数倍」说。
- **主线**：
  1. 从准确解得出的两能级开始：$\hat H=\begin{pmatrix}E_1&W\\W^*&E_2\end{pmatrix}$，本征值$\frac{E_1+E_2}2\pm\sqrt{\bigl(\frac\Delta2\bigr)^2+\lvert W\rvert^2}$，$\Delta=E_2-E_1$（`thm-two-level-exact`）。$\lvert W\rvert\ll\Delta$时低的一级约降$\frac{\lvert W\rvert^2}\Delta$，高的升同样多：**互相推开**（`def-level-repulsion`）。$\Delta\to0$时变成$\pm\lvert W\rvert$，和$\lvert W\rvert$的一次方成正比。一次看全两头，也给下一节铺好过渡。
  2. 设置（`def-perturbation`）：$\hat H=\hat H_0+\lambda\hat H'$，$\hat H_0$解得出，$\lambda$只用来数阶数，最后取 1。记$H'_{mn}=\mel m{\hat H'}n$，带撇的$H'$不是导数。
  3. 定理（`thm-first-order`、`thm-second-order`）：$\hat H_0$的本征态组成正交规范基，$E_n$不简并，本征值不在$E_n$旁边挤成一堆。那么$E_n(\lambda)=E_n+\lambda H'_{nn}+\lambda^2\sum_{m\ne n}\frac{\lvert H'_{mn}\rvert^2}{E_n-E_m}+\cdots$；状态的一阶修正$\sum_{m\ne n}\frac{H'_{mn}}{E_n-E_m}\ket m$（`thm-first-order-state`）。推导写完：按$\lambda$比较，和$\bra n$、$\bra m$作内积。
  4. **条件老实说**：有限维时，$\lambda$够小，级数真的收敛（定理，不证；两能级的例子里收敛的界线是$\lvert\lambda W\rvert<\frac\Delta2$，看得出）。无穷维时，这几式照物理的办法用；对这一节的例子，说「$\lambda\to0$时，算到二阶的误差比$\lambda^2$小」。实际用时看$\lvert H'_{mn}\rvert\ll\lvert E_n-E_m\rvert$。
  5. 读法：一阶是「拿旧状态去量新能量」，对基态就是一个上界（旁白链变分法）；二阶是别的能级推它：高的往下推，低的往上推。所以基态的二阶修正不大于 0；别的级不一定。
  6. 边界情况，**级数可以处处发散**：谐振子加$g x^4$（$\hbar\omega=\ell=1$），$E_0=\frac12+\frac34g-\frac{21}8g^2+\frac{333}{16}g^3-\cdots$，$g=0.1$时准确值$0.5591$，部分和依次$0.500$、$0.575$、$0.549$、$0.570$、$0.545$、$0.581$、$0.517$：先靠近，再走远。头几项照样好用。
  7. 能级很近时，分母小，公式给出荒唐的大数。那不是能级真的飞走，是展开错了地方，要用第 1 步的办法把靠近的几个一起对角化，见简并微扰论。
  8. 定理（`thm-hellmann-feynman`，赫尔曼-费曼）：$\hat H$光滑地随参数$\lambda$变，$\ket{\psi(\lambda)}$是归一化的本征态，那么$\dv E\lambda=\mel\psi{\pdv{\hat H}\lambda}\psi$。它对每个$\lambda$准确，不是近似。`infinite-well` 第 8 题「墙受的力」是同一类话。后面求$\expval{\frac1{r^2}}$要用。
- **例题**：
  - 例 1（用电压调光）：砷化镓量子阱厚$10\,\mathrm{nm}$，$m=0.067m_{\mathrm e}$，沿厚度加$5.0\times10^6\,\mathrm{V/m}$。当无限深方势阱，坐标从正中间量，一阶是 0，二阶$-0.0108\frac{(e\mathcal Ea)^2}{E_1}\approx-0.48\,\mathrm{meV}$（准确的系数是$-\frac{15-\pi^2}{48\pi^2}\approx-0.01083$，和到$n=2$一项就有$-0.01082$）。光纤通信用的调制器就靠电场挪动吸收的边（1984 年）。真的里还有空穴、墙有限高、激子，写明只算了电子。
  - 例 2（碘的荧光，回答开头。别写成可见光的吸收带：那一串的间隔是**高的**电子状态里的振动，只有$125\,\mathrm{cm^{-1}}$上下，而且一路缩到 0，和下面用的$214.5$对不上）：$V=\frac12\mu\omega^2x^2-cx^3+dx^4$，照莫尔斯的曲线取$c$、$d$（$\varepsilon=\frac{(\hbar\omega)^2}{4D}$，$D$是谷深）。四次项的一阶是$\frac7{16}\varepsilon(2n^2+2n+1)$，三次项的二阶是$-\frac\varepsilon{16}(30n^2+30n+11)$，**两者一样大，必须一起算**，合起来$-\varepsilon\bigl(n+\frac12\bigr)^2$。碘：$\hbar\omega=214.5\,\mathrm{cm^{-1}}$，$D\approx1.25\times10^4\,\mathrm{cm^{-1}}$，间隔每级少约$1.8$，实测约$1.2$。白话：三次项把状态往右推了一点，推过去的状态能量低。
- **图**：`function-plot`：两能级$E$随$\Delta$变的两条准确曲线、二阶近似（$\Delta$小处飞走）和一阶的$\pm\lvert W\rvert$，滑块$\lvert W\rvert$；第二幅$V=x^2$加三次、四次项。
- **术语**：进表 `perturbation-theory`、`level-repulsion`、`hellmann-feynman-theorem`。「非谐」只括注。
- **题目**：
  1. 易：$\hat H_0$的三级是 0、10、30（meV），${H'_{11}=0.50}$，$\lvert H'_{21}\rvert=1.0$，$\lvert H'_{31}\rvert=1.5$。算到二阶，最低一级在哪里（meV）？$0.325$。
  2. 易，多选，选 C、E：A「二阶修正总使能级降低」；B「$\hat H'$的主对角元全是 0，能级就不动」；C「基态不简并，它的二阶修正不会是正的」；D「算到的阶数越高，结果一定越准」；E「$\hat H'$换成$-\hat H'$，一阶修正变号，二阶修正不变」。
  3. 中（情境）：有一种超导量子比特，动能项是$4E_Cn^2$（$n$和$\varphi$像动量和位置，$\comm{\hat\varphi}{\hat n}=i$），势能是$E_J(1-\cos\varphi)$，$\varphi$很小。$\frac{E_J}h=15.0\,\mathrm{GHz}$，$\frac{E_C}h=0.250\,\mathrm{GHz}$。展开到$\varphi^4$，算到一阶，从最低一级到第二级、从第二级到第三级的频率各是多少 GHz？$(5.23,\ 4.98)$。解答：差一点点，才能只推动最低两级，不碰第三级。
  4. 中（情境）：在两个相邻的能级上做实验，$W$不变，用电压调$\Delta$。要使二阶公式$\frac{\lvert W\rvert^2}\Delta$比准确的移动至多大$10\%$，$\Delta$至少是$\lvert W\rvert$的几倍？$3.02$。
  5. 难：推第 3 步；三阶的能量只要状态的一阶就够，写出来；说明为什么规定一阶修正和$\ket n$正交不丢东西。
  6. 难（情境）：三次项$-cx^3$（单独加上它，势能往右一头没有底，严格说没有定态；题干写明它只代表谷底附近的样子，公式照用，和例 2 一样远处另有四次项托住）。求每一级里$\expval x$的一阶修正，证明它正比于$n+\frac12$。所以平均间距随能量增大，固体受热就膨胀；严格的抛物线不会膨胀。再用准确解$V=\frac12m\omega^2x^2-Fx$核对一阶、二阶修正：能量从三阶起全是 0。
  7. 思考（情境）：1952 年戴森说：要是级数对小的正$g$收敛，对小的负$g$也该收敛。$g<0$时$gx^4$在远处往下掉，会怎样？由此说说第 6 步的级数为什么不可能收敛。只有头几项好用，那么「用到第几项」该怎样定？精确到十几位的计算用的也是这种级数，你信它吗？
  8. 思考（情境）：两个氩原子都不带电，平均的电偶极矩都是 0，却互相吸引，液氩就靠它。把每个原子当一个谐振子，两者的耦合正比于$\frac{x_1x_2}{R^3}$（已知）。二阶修正按$R$的几次方变？为什么「平均是 0」拦不住它？和开头的三次项是不是一回事？（伦敦 1930；换成${x_1\pm x_2}$可以准确解，拿来核对。）
- **误区候选**：「微扰小，就是说$\hat H'$这个算符小」（$x^4$在远处要多大有多大，看的是矩阵元）；「一阶修正是 0，微扰就没有作用」。
- **接住的提醒**：`delta-potential` 第 6 题（薄层放在别处也是$\beta\lvert\psi_n\rvert^2$）在第 3 步证过以后回指一句（链外，旁白）；`oscillator-series` 第 8 题（3）四次项的作用，例 2 指过去。
- **篇幅风险**：偏高（110）。

### 3.4 `degenerate-perturbation` 简并微扰论

- **问题**：1913 年，斯塔克（Johannes Stark）把发光的氢放进强电场，谱线分成好几条，而且分开的多少和场强成正比。别的原子多半只和场强的平方成正比。能量和场强成正比，说明原子像一根现成的电针，有正头和负头。可是氢的每个$\psi_{nlm}$，正负电荷的中心都重合。电针从哪里来？
- **链**：有 `perturbation-theory`、`hydrogen-wavefunctions`、`three-dimensional-box#def-degeneracy`、`central-potentials`、`measurement`。没有 `angular-momentum`（$\hat L_z$）、`symmetries`、自旋、`time-dependent-perturbation`。所以$m$只当$e^{im\varphi}$的标号，正交由对$\varphi$积分得出。
- **主线**：
  1. 分母是 0，公式不能用。毛病不在微扰大，在选错了起点：$E_n$简并时，$\hat H_0$定不下该从哪一组状态出发，微扰来定。
  2. 定义（`def-good-states`，好的零级状态）：$\lambda\to0$时，真正的状态趋于的那一组。定理（`thm-degenerate-perturbation`）：$E$有$g$重，在这$g$维里写出$\hat H'$的矩阵，一阶修正就是它的本征值，好的零级状态就是它的本征矢。证明写完（一阶的方程和简并子空间里每个$\bra k$作内积）。矩阵的本征值还有重复时，一阶定不下，要看二阶（旁白）。
  3. 几个能级只是靠近时，照样一起对角化，把它们的差放进主对角元。这就把上一节的两头接成一条：差远大于矩阵元，回到二阶公式；差远小于，回到这里。
  4. 定理（`thm-good-quantum-number`）：$\hat A$和$\hat H_0$、$\hat H'$都对易，简并的两个状态是$\hat A$的本征态、本征值不同，它们之间$H'$的矩阵元是 0。先找这样的$\hat A$，矩阵就小了。
  5. 斯塔克效应（`def-stark-effect`）：势能$e\mathcal Ez$（电子带$-e$；`central-potentials` 第 5 题写成$-q\mathcal Ez$，$z$指向哪边说清）。$n=2$的四个状态里，$m$不同的矩阵元是 0；同宇称的是 0；只剩$\mel{2s}z{2p_0}=-3a_\mu$。**负号来自 `hydrogen-wavefunctions` 的约定（$R_{20}$在质子处取正，外面为负）**，换约定就变号，能量不变。
  6. 定理（`thm-linear-stark`）：能级分成$\pm3e\mathcal Ea_\mu$和两个不动的。好的状态是$\frac1{\sqrt2}(\psi_{200}\pm\psi_{210})$，正负电荷中心错开$3a_\mu$。回答开头：电针来自两个简并的状态混在一起，要多小的电场都混得动。基态不简并，只有二次的。
  7. **边界情况三条**：（甲）严格说，加了均匀电场就没有能归一化的定态了，$z$的一头势能没有底（`central-potentials` 第 5 题（4））；电子会漏走，场弱时要极久，「能级移动」是这个意义上的近似。（乙）真实的 2s、2p 还差约$4.5\times10^{-5}\,\mathrm{eV}$（精细结构，旁白），场强要远高于$3\times10^5\,\mathrm{V/m}$才用这里的式子，更弱时又成了平方。（丙）场也不能强到把电子直接拉出来。
- **例题**：
  - 例 1（斯塔克 1913）：$1.0\times10^7\,\mathrm{V/m}$，$n=2$的能级各移$\pm1.59\,\mathrm{meV}$，莱曼$\alpha$（$121.57\,\mathrm{nm}$）分成三条，外面两条各离中间$0.0189\,\mathrm{nm}$。基态的移动小得多，按$\mathcal E^2$。
  - 例 2（化学书为什么画哑铃）：原子落到晶体表面，周围的电荷使 p 电子多出$A(3z^2-r^2)+B(x^2-y^2)$。在$Y_1^m$里写矩阵：$m=0$单独一个，$m=\pm1$之间有非主对角元，来自$B$。对角化得到的正是$p_x$、$p_y$、$p_z$。`hydrogen-wavefunctions` 说过「旁边的原子定下了方向，用哑铃方便」，这里看到是微扰挑出来的。
- **图**：`function-plot`：两个靠近的能级随场强变，低场抛物线、高场直线，滑块原来的差；SVG：$\frac1{\sqrt2}(\psi_{200}\pm\psi_{210})$过$z$轴的截面，标出质子和电子云的中心。
- **术语**：进表 `good-states`、`stark-effect`。
- **题目**：
  1. 易（情境）：$B_s$介子和它的反粒子质量相同，却会来回变，每秒变的相位是$17.77\times10^{12}\,\mathrm{rad}$（两个好的状态能量差除以$\hbar$）。$\hat H'$在两者之间的矩阵元的大小是多少 meV？$5.85$（$\hbar=6.582\times10^{-16}\,\mathrm{eV\cdot s}$）。
  2. 易，多选，选 A、B、D：A「$\hat H'$在简并的状态里的矩阵是单位矩阵的常数倍，一阶不分裂」；B「简并的两个状态是$\hat A$的本征态，本征值不同，$\hat A$厄米、和$\hat H'$对易，$\hat H'$在它们之间的矩阵元是 0」；C「好的零级状态，只看$\hat H_0$就定得下来」；D「氢原子$n=2$的四个状态（不计自旋和精细结构），在弱的匀强电场里有两个一阶不动」；E「能量差一点点，就只能用非简并的公式」。
  3. 中（情境）：等离子体里，每个发光的氢原子都处在邻近离子的电场里。典型的场强取$2.60\frac{e}{4\pi\varepsilon_0}N^{2/3}$，$N=1.00\times10^{23}\,\mathrm{m^{-3}}$。$n=2$的能级最高和最低相差多少 meV？$2.56$。解答：天文学家由谱线的宽度反过来量恒星表面有多密。
  4. 中（情境，费米 1931）：二氧化碳有两种振动，能量碰巧几乎相等，相差约$16.7\,\mathrm{cm^{-1}}$。量到的两条却隔$102.8\,\mathrm{cm^{-1}}$。两者之间的矩阵元是多少$\mathrm{cm^{-1}}$？高的一级里，原来能量高的那种占几成？$(50.7,\ 0.581)$。
  5. 难：证明第 2、4 步；再证一阶修正之和等于$\hat H'$在这$g$维里的迹，和挑哪组状态无关。
  6. 难（情境）：把 2s 和其中一个 2p 状态的差$\delta=4.37\,\mu\mathrm{eV}$放进来，矩阵元取$\sqrt3e\mathcal Ea_\mu$（已知）。求能级，说明弱场平方、强场直线，转折约在哪里（$2.4\times10^4\,\mathrm{V/m}$）。这时好的状态里 2p 占多少？孤立的 2s 活得很久，2p 只活$1.6\,\mathrm{ns}$（已知），所以一束 2s 原子进到几百$\mathrm{V/cm}$的电场里就亮起来。
  7. 思考（情境）：化学书说水分子有「永久」的电偶极矩。可是孤立的水分子处在转动的最低一级时，平均的电偶极矩是 0，弱场里的移动和场强的平方成正比。两句话矛盾吗？拿$n=2$的氢、氨分子的一对能级来对照，「永久」到底是什么意思？
  8. 思考：同一个微扰，有人不先对角化，拿$\psi_{211}$、$\psi_{2,1,-1}$、$\psi_{210}$、$\psi_{200}$直接套非简并的公式，哪几步出错，哪几步碰巧没错？加上什么样的微扰，$2l+1$重会全分开、分一部分、一点不分？
- **误区候选**：「简并就是能级糊在一起，分不清是哪个」；「加了微扰，状态跳到了好的状态上」（微扰极小时状态几乎没有变，变的是我们该用哪组来说它）。
- **留给后面**：精细结构、磁场（后三节）；2s 怎样活得久（`radiative-transitions`）。
- **篇幅风险**：中（98）。

### 3.5 `spin-orbit-coupling` 自旋-轨道耦合（新建）

- **问题**：钠灯的黄光用好一点的分光镜看，是靠得很近的两条，$589.0$和$589.6\,\mathrm{nm}$。`hydrogen-energy-levels` 例 2 说过「钠的 3p 其实是靠得很近的两级」。原子核只用电力拉电子，没有外加的磁场。是什么把一级分成了两级？
- **链**：有 `degenerate-perturbation`、`adding-angular-momenta`（$j=l\pm\frac12$、$\hat{\vb L}\cdot\hat{\vb S}$的两个值）、`spin`、`spin-precession`、`angular-momentum`、`hydrogen-wavefunctions`、`perturbation-theory#thm-hellmann-feynman`、电磁学 `biot-savart`、`magnetic-force-on-currents`。没有相对论、`identical-particles`、`atoms`、含时的几节、`radiative-transitions`。「钠最外层只有一个电子，里面的合起来是圆的」当已知（`hydrogen-energy-levels` 例 2）。
- **主线**：
  1. 坐在电子上看，原子核绕着它转，是一圈电流，在电子处有磁场（`biot-savart` 例 2 倒过来看）。电子有磁矩，朝哪边能量就不同。这就是「自旋-轨道」：磁场来自轨道，磁矩来自自旋。
  2. 写成式子：$\vb B=\frac1{m_{\mathrm e}ec^2}\frac1r\dv Vr\vb L$（$V$是电子的势能；质子的情形由运动点电荷的公式得出，一般的中心势照样，说明一句）。照这样直接算，$\hat H'=\frac1{m_{\mathrm e}^2c^2}\frac1r\dv Vr\hat{\vb L}\cdot\hat{\vb S}$。
  3. **因子$\frac12$怎样交代**：和实验比，正好大一倍。原因：跟着电子走的参考系在拐弯，相对论里拐弯的参考系自己还会慢慢转，抵掉一半，叫托马斯进动（1926）。「这是相对论的结论，这里不证」。定义（`def-spin-orbit`）：$\hat H_{\mathrm{SO}}=\frac1{2m_{\mathrm e}^2c^2}\frac1r\dv Vr\,\hat{\vb L}\cdot\hat{\vb S}$，$g_{\mathrm e}$取 2。不许写成「凑出来的」，也不许装作推出来了。
  4. 好的零级状态：$\hat{\vb L}\cdot\hat{\vb S}$和$\hat L_z$、$\hat S_z$不对易，和$\hat J^2$、$\hat J_z$、$\hat L^2$对易（用 `degenerate-perturbation#thm-good-quantum-number`），所以用$j$、$m_j$。
  5. 定理（`thm-spin-orbit-splitting`）：$l\ge1$，记$\zeta=\frac{\hbar^2}{2m_{\mathrm e}^2c^2}\expval{\frac1r\dv Vr}$，$j=l+\frac12$移动$\frac{\zeta l}2$，$j=l-\frac12$移动$-\frac{\zeta(l+1)}2$，相差$\zeta\bigl(l+\frac12\bigr)$。按状态个数$2j+1$加权，移动之和是 0。$\expval{\frac1r\dv Vr}>0$时$j$大的高（库仑吸引、钠的 3p 都是）；别写成「吸引就一定」，内层电子的影响有时会把次序倒过来（钠的 3d），旁白一句。
  6. $l=0$没有：$\hat{\vb L}\cdot\hat{\vb S}$是 0。可是$\expval{\frac1{r^3}}$这时发散，「0 乘无穷大」不能就算 0，那一份由达尔文项负责，见精细结构（一句）。
  7. 定理（`thm-inverse-powers`）：氢原子$\expval{\frac1{r^2}}=\frac1{n^3(l+\frac12)a_\mu^2}$，$l\ge1$时$\expval{\frac1{r^3}}=\frac1{n^3l(l+\frac12)(l+1)a_\mu^3}$。证明思路：前一个把径向方程里的$l$当连续的参数，取定$n_r$，$E=-\frac{\hbar^2}{2\mu a_\mu^2(n_r+l+1)^2}$，用赫尔曼-费曼；后一个由径向方程乘$u'$积分，得$l(l+1)\expval{\frac1{r^3}}=\frac1{a_\mu}\expval{\frac1{r^2}}$。完整的在第 5 题。
  8. 氢原子：分裂$\frac{\alpha^2\lvert E_1\rvert}{n^3l(l+1)}$，这里先写成$\bigl(\frac{e^2}{4\pi\varepsilon_0\hbar c}\bigr)^2$，**精细结构常数这个名字留给下一节**。类氢离子按$Z^4$。
- **例题**：
  - 例 1（钠的双线）：两条差$17.2\,\mathrm{cm^{-1}}$，$2.13\,\mathrm{meV}$。上一级升$\frac13$、下一级降$\frac23$，由状态个数 4 比 2 说明为什么这样分。折成磁场：$2\mu_{\mathrm B}B=2.13\,\mathrm{meV}$，约$18\,\mathrm T$。两级按状态个数加权平均，就是不计自旋的那一级。
  - 例 2（氢的 2p）：由第 7、8 步，$4.53\times10^{-5}\,\mathrm{eV}$，$10.9\,\mathrm{GHz}$。和 `biot-savart` 例 2 的$12.5\,\mathrm T$对一对：那是半径$a_0$处；2p 里$\expval{\frac1{r^3}}=\frac1{24a^3}$，磁场只剩约$0.5\,\mathrm T$，分裂就小。白话：钠大得多，因为电子会钻到没有被挡住的 11 个正电荷跟前。
- **图**：SVG：左，质子参考系里电子绕圈；右，电子参考系里质子绕圈，标$\vb L$、$\vb B$的方向（按右手定则判一次）；能级图：$l=1$一级分成 4 和 2，标$+\frac13$、$-\frac23$。
- **术语**：进表 `spin-orbit-coupling`、`thomas-precession`。
- **题目**：
  1. 易（情境）：钾的双线差$57.7\,\mathrm{cm^{-1}}$。$j=\frac32$的一级比没有自旋-轨道耦合时高多少$\mathrm{cm^{-1}}$？$19.2$。
  2. 易，多选，选 D、E：A「自旋-轨道耦合，是电子的磁矩处在质子的磁矩的磁场里」；B「$\hat L_z$和$\hat{\vb L}\cdot\hat{\vb S}$对易」；C「p 能级分成的两级，离原来的位置一样远」；D「$l=0$的状态没有自旋-轨道分裂」；E「同一个$n$、$l$的全部状态，自旋-轨道的一阶移动加起来是 0」（题干写明一个电子、中心势、$l\ge1$时）。
  3. 中：氢原子 3p 的两级差多少 GHz？$3.24$（由公式和 2p 的比，或直接算）。
  4. 中（情境）：X 射线望远镜对着星系团的热气体，看到只剩一个电子的铁离子（$Z=26$）的两条线，能量差约$21\,\mathrm{eV}$。照$Z^4$估 2p 的分裂。$20.7\,\mathrm{eV}$。解答：$\frac vc\approx0.19$，再往上微扰就嫌粗。
  5. 难：证明第 7 步两式，写明$l$为什么可以当连续的参数（递推到断开的论证只用到$l>-\frac12$）、两端的项为什么是 0。
  6. 难：$l=1$的六个状态，在$\ket{m_l}\ket\uparrow$、$\ket{m_l}\ket\downarrow$里写出$\hat{\vb L}\cdot\hat{\vb S}$的矩阵，分块对角化，和第 5 步核对；算$\ket{\frac32,\frac32}$以外的好状态里$\expval{S_z}$，说明「自旋朝上」不再是一个能级的标号。
  7. 思考（情境）：1949 年，迈耶、延森等人发现，给核子加上很强的、符号和原子里相反的自旋-轨道耦合，就能解释为什么 28、50、82、126 个核子特别稳。原子里它来自磁力。拿大小估一估：核子的磁矩只有电子的几百到一千分之一（质子约$\frac1{660}$，中子约$\frac1{960}$；近两千分之一的是核磁子），核里的能级差是$\mathrm{MeV}$，磁力够不够？那么同样的式子为什么照样能用？
  8. 思考（情境）：1926 年以前，人们算出的分裂总是大一倍，有人因此怀疑自旋不存在。凭当时已有的实验，你怎样分辨「自旋的想法错了」和「少算了一样东西」？在质子参考系里看，电子处根本没有磁场，分裂又从哪里来？（方向：运动的磁矩在电场里也受力矩。）
- **误区候选**：「原子核处的磁场作用在电子上」；「$j=l+\frac12$就是自旋和轨道正好同向」。
- **留给后面**：其余两项和总的式子；`atoms` 那边的多电子怎样合（LS 耦合）不讲，只说外层一个电子。
- **篇幅风险**：中（98）。

### 3.6 `fine-structure` 氢原子的精细结构

- **问题**：1887 年，迈克耳孙和莫雷用他们的干涉仪看氢的红线$\mathrm H_\alpha$，发现它其实是挨得极近的两条，只隔约$0.014\,\mathrm{nm}$。按`hydrogen-energy-levels`，$n=3$、$n=2$各只有一个能量。差的这五万分之一从哪里来？
- **链**：有 `spin-orbit-coupling`、`four-momentum#thm-energy-momentum`、`hydrogen-wavefunctions`、`degenerate-perturbation`、`bohr-model`。没有 `radiative-transitions`（选择定则当已知）、`dirac-delta`、电磁学 `magnetic-dipole`、`identical-particles`。
- **主线**：
  1. 定义（`def-fine-structure-constant`）：$\alpha=\frac{e^2}{4\pi\varepsilon_0\hbar c}\approx\frac1{137.036}$，纯数。`bohr-model:59` 的$\frac{v_1}c\approx\frac1{137}$就是它；$E_1=-\frac12\alpha^2m_{\mathrm e}c^2$。读法：电子有多「快」。所以相对论的修正约是能量的$\alpha^2$倍，十万分之五。`delta-potential:41` 说过它和$\delta$势的强度没有关系。
  2. 相对论的动能（`thm-relativistic-correction`）：$\sqrt{p^2c^2+m_{\mathrm e}^2c^4}-m_{\mathrm e}c^2\approx\frac{p^2}{2m_{\mathrm e}}-\frac{p^4}{8m_{\mathrm e}^3c^2}$。它是圆的，也不碰自旋，$l$、$m$就是好的标号，一阶是$-\frac1{2m_{\mathrm e}c^2}\expval{(E_n-V)^2}$。用$\expval{\frac1r}$（`hydrogen-wavefunctions` 第 6 题（2），写明出处）、$\expval{\frac1{r^2}}$，得$-\frac{E_n^2}{2m_{\mathrm e}c^2}\Bigl(\frac{4n}{l+\frac12}-3\Bigr)$。**边界**：$l=0$时$\hat p^4\psi$在原点不好，所以把$\hat p^2$左右各作用一次来规定（照 `momentum-operator#def-kinetic-with-corners` 的办法）。
  3. 自旋-轨道：引上一节，$l\ge1$。
  4. 达尔文项（`thm-darwin-term`）：$\hat H'$只对$l=0$不是 0，移动$\frac{\hbar^2e^2}{8m_{\mathrm e}^2c^2\varepsilon_0}\lvert\psi(0)\rvert^2=\frac{2nE_n^2}{m_{\mathrm e}c^2}$。**式子当已知给出**：它和因子$\frac12$一样，来自相对论的狄拉克方程（1928），这里不讲；图像是电子的位置只能定到约$\frac\hbar{m_{\mathrm e}c}$，感到的是一小团里平均的势能。
  5. 定理（`thm-fine-structure`）：三项之和$E_{nj}=E_n\Bigl[1+\frac{\alpha^2}{n^2}\Bigl(\frac n{j+\frac12}-\frac34\Bigr)\Bigr]$。对$l=0$、$j=l\pm\frac12$三种情形各合一次，结果只看$n$和$j$。怪事：三样来历不同的东西，加起来$l$不见了；狄拉克方程一步得到它（展开到$\alpha^4$）。
  6. 分裂的样子：$n=2$成了$2p_{3/2}$一级和$2s_{1/2}$、$2p_{1/2}$重合的一级，差$10.95\,\mathrm{GHz}$；记号$2p_{3/2}$是单个电子的写法（$n$、$l$的字母、下标$j$），在这里说一次；甲稿 `adding-angular-momenta#def-term-symbol` 起名的$\mathrm{^2P_{3/2}}$是整个原子的，两样别混。所有能级都降低。
  7. 还没完，列表，大小各差多少：能级$\alpha^0$；精细结构$\alpha^2$；兰姆移位（`def-lamb-shift`，1947，$2s_{1/2}$比$2p_{1/2}$高$1058\,\mathrm{MHz}$），来自和电磁场的作用，这里不讲；超精细结构（`def-hyperfine`）：质子的磁矩只有电子的约$\frac1{660}$（甲稿 `spin` 第 6 步：核磁子是玻尔磁子的$\frac1{1836}$，质子的$g\approx5.586$）。1s 的分裂由$\Delta E=\frac23\mu_0\cdot g_{\mathrm e}\mu_{\mathrm B}\cdot g_{\mathrm p}\mu_{\mathrm N}\lvert\psi(0)\rvert^2$（式子当已知）得$5.88\,\mu\mathrm{eV}$，$1.42\,\mathrm{GHz}$，就是甲稿 `adding-angular-momenta` 第 1 题的 21 厘米线的来历；质子当点、核不动这些近似都在里面。质子有大小，也使 s 能级略微升高，`hydrogen-wavefunctions` 第 4 题只比了概率，这里一句带过，不算。
- **例题**：
  - 例 1（莱曼$\alpha$的双线）：$2p_{3/2}\to1s$、$2p_{1/2}\to1s$，波长差$5.4\times10^{-4}\,\mathrm{nm}$，两条强弱大致 2 比 1（状态个数，当已知）。1s 自己降了$1.81\times10^{-4}\,\mathrm{eV}$，两条一齐挪，看不出。
  - 例 2（$\mathrm H_\alpha$，回答开头）：$n=3$三级、$n=2$两级，照选择定则（已知）能有五种能量差。最强的两条是$3d_{5/2}\to2p_{3/2}$、$3d_{3/2}\to2p_{1/2}$，差$9.87\,\mathrm{GHz}$，$0.0142\,\mathrm{nm}$。室温下氢原子跑得快，谱线自己就有约$6\,\mathrm{GHz}$的多普勒宽度，所以看去是没有完全分开的两条。
- **图**：SVG：$n=2$从左到右四栏：玻尔、加相对论动能、加自旋-轨道和达尔文、合起来，$l$不同的先散开又合拢，纵向按比例；`function-plot` 不用。
- **术语**：进表 `fine-structure`、`fine-structure-constant`、`lamb-shift`、`hyperfine-structure`。达尔文项只加锚点。
- **题目**：
  1. 易：照第 5 步，氢的 2s 比不计精细结构时降低多少$10^{-5}\,\mathrm{eV}$（$\alpha=\frac1{137.0}$，$\lvert E_1\rvert=13.61\,\mathrm{eV}$）？$5.67$。（原来问 1s，答案$1.81\times10^{-4}$在例 1 里写着。）
  2. 易，多选，选 B、C：A「计入精细结构以后，2s 和$2p_{3/2}$仍重合」；B「类氢离子的$Z$加倍（仍不太大），$n$、$j$相同的状态，精细结构的移动变为 16 倍」；C「只算到精细结构，$n$、$j$相同的状态能量相同」；D「达尔文项对每个$l$都有贡献」；E「相对论的动能修正使能级升高」。
  3. 中（情境）：微波把氢由$2p_{1/2}$一级送到$2p_{3/2}$，频率是$10.969\,\mathrm{GHz}$。照第 5 步倒推$\frac1\alpha$。$137$（算出$136.9$；差千分之一，因为电子的$g$不正好是 2）。
  4. 中（情境）：1916 年，帕邢用氦离子的谱线检验索末菲刚算出的精细结构，没有先用氢。氦离子$n=3$的能级分成几级？最高和最低差多少 GHz？$(3,\ 69.2)$。解答：氢的只有$4.33$，和谱线自己的宽度差不多；$Z^4$给了 16 倍。
  5. 难：推第 2 步的式子；$l=0$时为什么把$\hat p^2$分到两边？直接用$\hat p^4$、又把原点丢开不管，会漏掉什么？漏的那一份是$-\frac{\pi\hbar^4}{m_{\mathrm e}^3c^2a}\lvert\psi(0)\rvert^2$，和达尔文项同一类，正好是它的$-2$倍。（$\nabla^2\psi$在原点附近是$-\frac{2\psi(0)}{ar}$，再求一次就在原点多出$\frac{8\pi\psi(0)}a\delta^3(\vb r)$。1s 核过：以$\frac{\hbar^4}{a^4}$为单位，$\expval{p^4}$准确是 5，丢开原点只得$-3$。）
  6. 难：把三项合成第 5 步，三种情形都做；由$j$最大和最小估一估$\alpha Z$多大时微扰不能用。
  7. 思考（情境）：1947 年，兰姆和雷瑟福（Robert Retherford）用微波量出$2s_{1/2}$、$2p_{1/2}$差$1058\,\mathrm{MHz}$，照狄拉克该是 0。这比精细结构小一个量级，光学的办法看了十年没有定论，为什么微波一下就行？为什么这么小的一个差，会让人重做整套理论？
  8. 思考（情境）：有人比较几十亿年前类星体的谱线和今天的，想看$\alpha$有没有变过。只量一条线的波长不行，为什么？要挑什么样的两条？爱丁顿曾经「证明」$\frac1\alpha$正好是 136，后来改成 137，这种事该怎样看？（有没有变过，至今没有公认的肯定结果。）
- **误区候选**：「精细结构是相对论效应，所以和自旋无关」；「$\alpha$小，所以精细结构量不准」。
- **接住的提醒**：`hydrogen-energy-levels:37` 说「两样合起来约是能量的十万分之一」：1s 是$1.3\times10^{-5}$，$n=2$是$1.7\times10^{-5}$和$3.3\times10^{-6}$，对得上。
- **篇幅风险**：偏高（102）。第 7 步的超精细结构别展开。

### 3.7 `zeeman-effect` 塞曼效应

- **问题**：1908 年，黑尔（George Hale）对着太阳黑子看谱线，有些线分成了几条。他由此断定黑子里有很强的磁场，一亿五千万千米以外，没有谁去放过磁针。一条谱线凭什么能当磁针？又为什么钠的两条黄线不是照简单的算法各分成 3 条，而是分成 4 条和 6 条？
- **链**：有 `fine-structure`、`spin-orbit-coupling`、`adding-angular-momenta`、`spin`、`radiative-transitions`（加，$\Delta m$和偏振）、`degenerate-perturbation`。没有 `aharonov-bohm`（$\hat{\vb p}-q\vb A$）、`identical-particles`。
- **主线**：
  1. $\hat H'_{\mathrm Z}=\frac{\mu_{\mathrm B}}\hbar(\hat L_z+g_{\mathrm e}\hat S_z)B$，$g_{\mathrm e}$取 2。来历：两份磁矩各乘$B$（`spin#def-g-factor`）。略去和$B^2$成正比的一项（由$\hat{\vb p}-q\vb A$的平方来），条件：基态要到$10^5\,\mathrm T$的量级才可比，$n$大时早得多（第 8 题）。
  2. 三种情形，看外磁场和原子内部的比谁大：$\mu_{\mathrm B}B$对自旋-轨道的分裂。氢 2p 的界线约$0.8\,\mathrm T$，钠的 3p 约$37\,\mathrm T$（取$\mu_{\mathrm B}B$等于分裂来算，写明这是量级，不是一刀切）。
  3. 弱场：好的标号是$j$、$m_j$。定理（`thm-lande`，朗德 g 因子）：$\Delta E=g_J\mu_{\mathrm B}m_jB$，$g_J=1+\frac{j(j+1)+\frac34-l(l+1)}{2j(j+1)}$。证明思路：只要$\expval{S_z}$，用甲稿 `adding-angular-momenta` 第 5 题的系数直接算，$\expval{S_z}=\pm\frac{m_j\hbar}{2l+1}$，不引投影定理。$s_{1/2}$是 2，$p_{1/2}$是$\frac23$，$p_{3/2}$是$\frac43$。
  4. 强场（`def-paschen-back`，帕邢-巴克效应）：好的标号换成$m_l$、$m_s$，$\Delta E=\mu_{\mathrm B}B(m_l+2m_s)$，自旋-轨道只剩$\zeta m_lm_s$。
  5. 中间：把两样一起放进简并的状态里对角化。$m_j$始终守恒，所以至多$2\times2$。$l=1$、$m_j=\frac12$做一遍，两头接上弱场和强场。
  6. 谱线：`radiative-transitions#thm-dipole-selection` 不计自旋，给的是$\Delta m_l=0,\pm1$；电偶极矩不碰自旋，$m_s$不变，所以计入自旋后$\Delta m_j=0,\pm1$，这一步当场说。圆偏振链上没有起过名（只在光学），说一句是电场的方向在转。定理（`thm-normal-zeeman`，正常塞曼效应）：自旋不起作用时（两个电子的自旋合成 0 的那类状态，或者强场），不论从哪级到哪级，都只分成三条，间隔$\frac{\mu_{\mathrm B}B}h=14.0\,\mathrm{GHz}$每特斯拉。这正是洛伦兹 1896 年用经典电子算出的，塞曼由它得出荷质比。沿磁场看两条圆偏振的，横着看三条。
  7. 为什么叫「反常」：大多数谱线不是三条，因为上下两级的$g_J$不同。没有自旋的年代无从解释，所以叫反常，其实是常情。
- **例题**：
  - 例 1（钠的$4+6$条）：$3s_{1/2}$、$3p_{1/2}$、$3p_{3/2}$的$g_J$是$2$、$\frac23$、$\frac43$。数满足$\Delta m_j=0,\pm1$的跃迁：$p_{1/2}$的线 4 条，$p_{3/2}$的 6 条。列出各条的移动，以$\mu_{\mathrm B}B$为单位：$\pm\frac23,\pm\frac43$；$\pm\frac13,\pm1,\pm\frac53$。
  - 例 2（氢 2p 从弱到强）：$m_j=\frac12$的$2\times2$，$B=0.1$、$1$、$3\,\mathrm T$各算一次，和两头的近似比（以$\mu\mathrm{eV}$为单位，从不计自旋-轨道的 2p 量起，$\zeta=30.2$）：准确$(-28.4,\ 19.1)$、$(-20.9,\ 63.7)$、$(-17.5,\ 176.0)$；弱场式$(-28.3,\ 19.0)$、$(-10.9,\ 53.7)$、$(27.7,\ 130.9)$；强场式$(-15.1,\ 5.8)$、$(-15.1,\ 57.9)$、$(-15.1,\ 173.7)$。白话：没有一个地方突然换标号，两个标号慢慢交班。
- **图**：`function-plot`：2p 六条能级随$\frac{\mu_{\mathrm B}B}\zeta$变，标出两头的斜率；SVG：钠的两条线怎样分成 4 和 6。
- **术语**：进表 `zeeman-effect`、`lande-g-factor`、`paschen-back-effect`。
- **题目**：
  1. 易：d 电子（$l=2$）的$j=\frac52$，$g_J$是多少？$1.2$。
  2. 易，多选，选 A、E：A「弱磁场里，$p_{3/2}$的一级分成间隔相等的 4 级」；B「弱磁场里，$m_l$和$m_s$都是好的标号」；C「磁场极强时，自旋-轨道耦合就消失了」；D「$g_J$总在 1 和 2 之间」；E「正常塞曼效应里，相邻两条的频率差和是哪条谱线无关」。
  3. 中（情境）：量太阳磁场常用铁的$630.25\,\mathrm{nm}$线，它分成三条，外面两条各移$2.5\mu_{\mathrm B}B$。在黑子里量得外面两条相距$0.0232\,\mathrm{nm}$。磁场是多少特斯拉？$0.250$。
  4. 中（情境）：有的白矮星，$\mathrm H_\alpha$分成$640.0$、$656.3$、$673.4\,\mathrm{nm}$三条。照强磁场里的三条线估$B$，以$\mathrm T$为单位，用外面两条的能量差算。$830$。解答：几万倍于实验室的铁磁铁；再强，$B^2$那一项就不能丢了。
  5. 难：推朗德的式子；推广到两份角动量各有自己的 g 因子。
  6. 难：$l=1$六个状态，对任意$B$求能级；证明六级之和不随$B$变；找出不同$m_j$的能级在哪个$B$相交（$m_j=-\frac32$的一条先后穿过下面两条，在$\mu_{\mathrm B}B=\frac23\zeta$和$\zeta$，氢 2p 是$0.35$和$0.52\,\mathrm T$），说明为什么相同$m_j$的不会相交。
  7. 思考（情境）：1896 年塞曼看到谱线变宽，洛伦兹几天内给出解释，由间隔算出的荷质比是带负电、比氢离子大一千多倍，比汤姆孙发表电子的数据还早几个月。那时没有量子力学，经典的算法为什么恰好算对？它在哪里注定出错？泡利为它苦恼，1925 年的自旋怎样解了围？
  8. 思考（情境）：第 1 步丢掉的一项对$n$大的状态长得很快（按$n^4$）。估一估$n=30$的氢原子在$5\,\mathrm T$里它和$\mu_{\mathrm B}B$谁大。中子星表面有$10^8\,\mathrm T$，原子会是什么形状？
- **误区候选**：「磁场把原子撕成了几份」；「谱线分成几条，就说明上面那级分成几级」。
- **篇幅风险**：中（95）。

### 3.8 `time-dependent-perturbation` 含时微扰论

- **问题**：把频率正好对上的微波照到原子上，照得越久，被抬上去的原子就越多，听着理所当然。实验不是这样：照到某一刻，原子全上去了；再照下去，又一个个回来了，最后回到原处。能量一直在送，原子为什么往回走？
- **链**：有 `perturbation-theory`、`time-evolution`（一般的薛定谔方程、能量和时间）、`oscillator-ladder`、`stationary-states`、`measurement`、`uncertainty-wave-packets`。没有氢原子、自旋和 `spin-precession`（磁共振只能当旁白：斜着的静磁场那条$\sin^2$是同一种算法）、`heisenberg-picture`、`density-of-states`。「两能级系统」在 `hilbert-space`。
- **主线**：
  1. 定理（`thm-coefficient-equations`）：$\hat H=\hat H_0+\hat W(t)$，$\ket\Psi=\sum c_n(t)e^{-iE_nt/\hbar}\ket n$，那么$i\hbar\dot c_m=\sum_nW_{mn}(t)e^{i\omega_{mn}t}c_n$，$\omega_{mn}=\frac{E_m-E_n}\hbar$。准确，还没有近似。把$\hat H_0$带来的转动先扣掉，这叫相互作用绘景（只加锚点，甲稿说归这里；链上没有海森伯绘景，当场说一句）。
  2. 两能级，$W_{21}=\frac{\hbar\Omega}2e^{-i\omega t}$，$W_{11}=W_{22}=0$（转动的外力）。定理（`thm-rabi`，拉比公式）：开始在低的一级，$P_{1\to2}(t)=\frac{\Omega^2}{\Omega^2+\delta^2}\sin^2\frac{\sqrt{\Omega^2+\delta^2}\,t}2$，$\delta=\omega-\omega_{21}$。**准确解，证完**。来回变叫拉比振荡（`def-rabi-oscillation`），$\Omega$叫拉比频率。回答开头：到顶以后，外力和原子的相位使它一份份交还。`measurement` 第 5 题（链上）把共振时的$\cos\frac{\Omega t}2\ket1-i\sin\frac{\Omega t}2\ket2$当已知用过，这里推出来，回指。
  3. 真实的外力多半是$\cos\omega t$，两个转动各一半。$\Omega\ll\omega_{21}$、$\lvert\delta\rvert\ll\omega_{21}$时丢掉转得快的一半（`def-rotating-wave`，旋转波近似），误差约$\frac\Omega{\omega_{21}}$。
  4. 定理（`thm-first-order-transition`）：$\hat W$弱，$P_{i\to f}(t)\approx\frac1{\hbar^2}\Bigl\lvert\int_0^tW_{fi}(t')e^{i\omega_{fi}t'}\dd t'\Bigr\rvert^2$，条件是算出的概率远小于 1。读法：外力里频率是$\omega_{fi}$的那一份有多强。
  5. 和准确解并排比：对$\cos$型外力，一阶给出$\frac{\Omega^2}{\delta^2}\sin^2\frac{\delta t}2$。偏得远（$\lvert\delta\rvert\gg\Omega$）时，概率不论多久都不超过约$\frac{\Omega^2}{\delta^2}$，**大小总对**；可是真正晃动的频率是$\sqrt{\Omega^2+\delta^2}\approx\lvert\delta\rvert+\frac{\Omega^2}{2\lvert\delta\rvert}$，照得久到$\frac{\Omega^2t}{\lvert\delta\rvert}$不再远小于 1，节拍就错开了，某一刻的概率可以差很多倍（$\delta=10\,\Omega$、$\Omega t=314.5$时，准确$1.5\times10^{-4}$，一阶$9.8\times10^{-3}$）。不许写「多久都对」。正好对上时，它按$\frac{\Omega^2t^2}4$涨，只在$\Omega t\ll1$时对，涨过 1 就荒唐了。
  6. 只照时间$t$，频率分得清的程度约$\frac1t$：$\lvert\delta\rvert t\lesssim2\pi$的都推得动。这和 `time-evolution#thm-energy-time` 是同一类事，不是能量不守恒：外力在$t$里不是单一频率。
  7. 两个极端：外力变得极慢，跃迁的机会小得多（绝热）；突然一推，状态来不及变，只是换了一组基来展开（`delta-potential` 第 3 题的氚是这一类，链外，旁白）。
- **例题**：
  - 例 1（$\pi$脉冲）：铷-87 的两个超精细能级差$6.835\,\mathrm{GHz}$，$\frac\Omega{2\pi}=50\,\mathrm{kHz}$的微波，$10\,\mu\mathrm s$全翻上去，$20\,\mu\mathrm s$回来。频率偏$50\,\mathrm{kHz}$，最多只有一半。照$5\,\mu\mathrm s$就停，两级各半：原子钟和量子计算都从这一步开始。旋转波近似的误差约$10^{-5}$。
  - 例 2（从旁边飞过的质子）：带电粒子飞过一个分子，相当于推一下，推的时间约$\frac bv$。推力取$F_0e^{-t^2/t_0^2}$，对谐振子由$n=0$到 1 的概率是$\frac{\pi F_0^2t_0^2}{2m\hbar\omega}e^{-\omega^2t_0^2/2}$。$\omega t_0\gg1$时小得可以不计。$1\,\mathrm{MeV}$的质子（$v=1.4\times10^7\,\mathrm{m/s}$），要激起$0.36\,\mathrm{eV}$的振动，得从约$25\,\mathrm{nm}$以内飞过；要给电子$10\,\mathrm{eV}$，得在约$1\,\mathrm{nm}$以内（玻尔 1913 年算粒子怎样慢下来时用的就是这个判据）。推力的形状是为好算取的。
- **图**：`function-plot`：$P(t)$，准确的和一阶的两条，滑块$\frac\delta\Omega$；另一幅$P$随$\delta$，滑块$\Omega t$，看越久越窄。
- **术语**：进表 `rabi-oscillation`、`rabi-frequency`、`rotating-wave-approximation`、`transition-probability`。相互作用绘景只加锚点。
- **题目**：
  1. 易（情境）：共振的微波脉冲照$20.0\,\mathrm{ns}$，超导量子比特从低的一级变成两级各半。$\frac\Omega{2\pi}$是多少 MHz？$12.5$。
  2. 易，多选，选 B、C、D：A「外力的频率和$\omega_{21}$不正好相等，原子就完全不动」；B「共振的外力照得更久，处在高的一级的概率不一定更大」；C「共振、$\Omega t\ll1$时，跃迁的概率约和$t^2$成正比」；D「一阶公式算出的概率接近或超过 1，说明这时不能用它」；E「外力越强，共振的频率越高」（题干写明用拉比公式）。
  3. 中（情境）：照例 1 调好的$\pi$脉冲（$\frac\Omega{2\pi}=50.0\,\mathrm{kHz}$），微波频率偏了$30.0\,\mathrm{kHz}$。原子翻上去的概率？$0.686$。
  4. 中（情境）：把离子从阱的一处搬到另一处，搬的时候等于加一个恒力，搬完撤掉。阱频率$1.30\,\mathrm{MHz}$，开始在最低一级。恒力至少加多久（不为 0），撤掉时离子正好一点不晃（一阶）？$0.769\,\mu\mathrm s$。解答：这时力里没有阱频率的那一份；对谐振子，准确的结果也是这样。
  5. 难：推第 1、2 步；证明两头都回到一阶公式：$\Omega t\ll1$；或者$\lvert\delta\rvert\gg\Omega$而且$\frac{\Omega^2t}{\lvert\delta\rvert}\ll1$（后一个条件漏了就不成立，见第 5 步）。
  6. 难（情境）：1949 年拉姆齐改成先照一下（$\Omega t=\frac\pi2$），停$T_0$，再照一下。脉冲极短时，证明最后翻上去的概率是$\cos^2\frac{\delta T_0}2$。条纹有多窄？为什么比一直照$T_0$省事（一直照得把磁场在整条路上调匀）？
  7. 思考（情境）：有人说：「一秒钟的脉冲把频率差$0.5\,\mathrm{Hz}$的原子也推了上去，多出的能量是向不确定关系借的。」能量从哪里来？这一秒钟的光里有哪些频率？要分清差$1\,\mathrm{Hz}$的两条线，至少要照多久？
  8. 思考（情境）：核磁共振里有一种办法，不去凑准频率，让频率慢慢扫过共振，自旋就几乎全翻过来，场强不匀也不怕。拿 `perturbation-theory` 开头两个能级随$\Delta$变的那幅图来想：扫得慢，状态沿着哪条线走？扫得快呢？和$\pi$脉冲比，各要小心什么？
- **误区候选**：「拉比振荡就是原子不停地吸光、发光」（这里没有自发辐射，也没有光子一个个地数）；「外力越弱，跃迁越慢但总会上去」（偏离共振时有上限）。
- **篇幅风险**：偏高（108）。

### 3.9 `fermi-golden-rule` 费米黄金规则

- **问题**：放射性的核、激发的原子，每一秒衰变的机会都一样，和它已经活了多久没有关系。可是含时微扰论算出的概率，先按$t^2$慢慢起步，后来又会回头。不分老幼的规律，从哪里冒出来？
- **链**：有 `time-dependent-perturbation`、热学 `density-of-states`、`three-dimensional-box`、概率论 `exponential-distribution`、`photons`、`uncertainty-wave-packets`。没有氢原子、`delta-potential`、相对论（中微子$E=pc$、不计质量当已知）、`tunneling`、`radiative-transitions`。
- **主线**：
  1. 一个末态，概率来回变。末态有许多个、能量挨得很密，各自来回变的快慢不同，加起来就不回头了。
  2. 一阶概率对末态求和：$P(t)=\sum_f\frac{\lvert W_{fi}\rvert^2}{\hbar^2}\frac{\sin^2(\omega_{fi}t/2)}{(\omega_{fi}/2)^2}$。以$E_f$为横轴，它是一个高$t^2$、宽约$\frac h t$的峰，面积按$t$长。积分$\int\frac{\sin^2x}{x^2}\dd x=\pi$（证明在第 5 题）。
  3. 定理（`thm-golden-rule`，费米黄金规则）：不随时间变的弱作用，$\frac1\tau=\frac{2\pi}\hbar\lvert W\rvert^2g(E_i)$。振荡的外力${\hat W=\hat ve^{-i\omega t}+\text{共轭}}$，$E_f=E_i\pm\hbar\omega$，$W$换成$v_{fi}$。态密度$g$数末态，$W$是到其中一个末态的矩阵元；末态按方向、内部方式不同时，分组求和。
  4. **条件，两头都写**（`def-golden-rule-window`）：（甲）$t$不太短：$\frac\hbar t$比$\lvert W\rvert^2g$变化的能量范围小得多，不然窗口太宽；（乙）$t$不太长：$\frac t\tau\ll1$，一阶才管用；（丙）窗口里要有许多末态：$\frac\hbar t$比能级间隔$\frac1g$大得多，也就是$t\ll hg$。盒子里这正是「跑到墙边再回来」的时间。
  5. 态密度的条件照抄热学那一节：那一小段里有很多个状态。盒子变大一倍，$g$加倍，$\lvert W\rvert^2$减半，速率不变；真的依赖盒子的大小，就是算错了。
  6. 指数衰减：每一小段重新用一次黄金规则，机会都一样，就得指数分布（`exponential-distribution`）。这一步要「出去的不回来」，比一阶多要一点；有一个能准确解的模型：末态等间隔、矩阵元都相同，从$-\infty$排到$+\infty$，在电子跑回来以前正好是$e^{-t/\tau}$（结论当已知写；数值核过，概率从 1 降到万分之一，和指数的差始终不到千分之一）。
  7. 定义（`def-level-width`，能级宽度）：$\Gamma=\frac\hbar\tau$，量出的能量铺开这么宽，形状是$\frac1{(E-E_0)^2+(\Gamma/2)^2}$。$\Gamma$沿用 `schrodinger-equation` 第 5 题的记号，是能量，不是速率。`bound-states` 第 7 题（4）「宽度大，表示衰变得快」在这里有了式子，回指一句。
  8. 历史：狄拉克 1927 年先推出，费米在讲义里叫它「黄金规则」。
- **例题**：
  - 例 1（量子点里漏掉的电子）：小块里一级，挨着一根长$L$的细导线。导线里$g=\frac L{\pi\hbar v}$，$\lvert W\rvert^2=\frac{w^2}L$，$\frac1\tau=\frac{2w^2}{\hbar^2v}$，$L$消掉。$L=20\,\mu\mathrm m$、$v=2.0\times10^5\,\mathrm{m/s}$，来回一趟$0.20\,\mathrm{ns}$，间隔$21\,\mu\mathrm{eV}$：$\tau$要比$0.2\,\mathrm{ns}$短，电子才真的一去不回，不然它从那头弹回来，又成了来回振荡。
  - 例 2（氚的$\beta$谱）：核放出一个电子和一个中微子，费米 1934 年设矩阵元和两者怎样分能量无关。放出的电子能量是$T$（比$511\,\mathrm{keV}$小得多）时，速率$\propto\sqrt T\,(Q-T)^2$：电子的态密度给$\sqrt T$，中微子$E=pc$的给$(Q-T)^2$。$Q=18.6\,\mathrm{keV}$，平均$T=\frac Q3=6.2\,\mathrm{keV}$（实测约$5.7$，差在没有算核对电子的吸引）。白话：能谱的样子几乎全由「有多少种出路」定。泡利 1930 年正是从电子的能量连续、有长有短，猜到还有一个看不见的粒子。
- **图**：`function-plot`：$\frac{\sin^2(xt/2)}{(x/2)^2}$，滑块$t$，看又高又窄、面积按$t$长；第二幅$\sqrt T(Q-T)^2$。SVG：许多末态各自的$P(t)$和它们的和。
- **术语**：进表 `fermi-golden-rule`、`level-width`、`lifetime`（平均寿命；现在没有哪个领域的表里有它）。
- **题目**：
  1. 易（情境）：1963 年，人们看到氦的两个电子一齐被抬高的状态，谱线宽$37.3\,\mathrm{meV}$。它放出一个电子就散了。平均活多少飞秒？$17.6$。
  2. 易，多选，选 C、E：A「照黄金规则，跃迁的概率会一直按直线长下去」；B「任何时刻，末态的能量都正好等于初态的」；C「矩阵元的大小变为$\sqrt2$倍，平均寿命减半」；D「盒子的体积加倍，态密度加倍，速率就加倍」；E「初态的能量上一个末态也没有，一阶就不会衰变」。
  3. 中（情境）：有实验守着氚谱的最末端，想称出中微子有多重。照例 2 的式子（中微子没有质量），电子能量落在最末$10.0\,\mathrm{eV}$里的占几成（以$10^{-10}$为单位）？$3.40$。
  4. 中：一个激发态有两条出路，都放出一个慢电子，矩阵元相同，放出的能量是$1.00$和$4.00\,\mathrm{eV}$。平均寿命$3.00\,\mathrm{ps}$。只剩第一条时，寿命是多少 ps？$9.00$。
  5. 难：证明$\int_{-\infty}^{+\infty}\frac{\sin^2x}{x^2}\dd x=\pi$（对一个方波用普朗歇尔等式，偏微分方程 `fourier-inversion` 在链上），推黄金规则，标出三个条件各用在哪一步。
  6. 难（情境）：太阳的表面看上去有一条清楚的边。1939 年维尔特指出，挡住光的是$\mathrm H^-$，每一亿个氢原子里只有几个。它的外层电子近似是$\psi\propto\frac{e^{-\kappa r}}r$，$\frac{\hbar^2\kappa^2}{2m}=0.754\,\mathrm{eV}$，光的作用取$-e\mathcal E_0z\cos\omega t$，放出的电子当平面波。证明吸收的机会（每个光子）$\propto\frac{k^3}{(k^2+\kappa^2)^3}$，在$k=\kappa$处最大，$822\,\mathrm{nm}$（实测约$850$），$1644\,\mathrm{nm}$以外不吸收。
  7. 思考（情境）：第 3 题的实验里，中微子要是有质量$m_\nu$，谱的末端怎样变？为什么要用$Q$这么小的氚？为什么宁愿只用百亿分之几的电子？（到 2025 年前后，上限约$0.45\,\mathrm{eV}$，暂找不到来源。）
  8. 思考（情境）：`measurement` 第 5 题：反复地看，能把状态按住不动。盖革计数器日夜盯着放射源，为什么衰变一点没有慢？（方向：按$t^2$起步的那一段有多短？看的间隔要短到多少才有用？）
- **误区候选**：「黄金规则说能量不守恒了一点」；「寿命是$\tau$，所以过了$\tau$就衰变」。
- **篇幅风险**：中（100）。

### 3.10 `radiative-transitions` 原子的辐射跃迁与选择定则

- **问题**：氢原子的 2s 和 2p 能量几乎一样，都在 1s 上面$10.2\,\mathrm{eV}$。2p 平均只活$1.6\,\mathrm{ns}$就放出一个光子落下去，2s 却能待约$0.12\,\mathrm s$，将近一亿倍。能量一样，为什么一个急着走，一个走不了？
- **链**：有 `fermi-golden-rule`、`time-dependent-perturbation`、`hydrogen-wavefunctions`、`oscillator-ladder`、热学 `blackbody-radiation`、`boltzmann-distribution`、电磁学 `dipole-radiation`、`em-wave-energy`（两个都加）、偏微分方程 `spherical-harmonics`。没有 `angular-momentum`、`symmetries`、自旋、`fine-structure`、`larmor-formula`、光学。光子的自旋、角动量只当旁白。
- **主线**：
  1. 电偶极近似（`def-electric-dipole-approximation`）：光的波长几百纳米，原子十分之几纳米，电场在原子里处处一样，$\hat W=-\hat{\vb d}\cdot\vb E(t)$，$\hat{\vb d}=q\hat{\vb r}$（多个电荷相加，两个粒子取相对坐标，用 `central-potentials` 第 5 题（4））。略去的是磁场和电场的不均匀，按$\frac{a}{\lambda}$小一千倍上下。边界：X 射线、原子核放$\gamma$，另说。
  2. 照在各种频率、各个方向的光里（空腔里的光就是），不同频率、不同方向的光没有固定的相位关系，概率相加，不加振幅。定理（`thm-absorption-rate`）：$1\to2$每秒的机会是$\frac{\pi}{3\varepsilon_0\hbar^2}\lvert\vb d_{21}\rvert^2u_\omega(\omega_{21})$，$\vb d_{21}=\mel2{\hat{\vb d}}1$，$\lvert\vb d_{21}\rvert^2$是三个分量的模的平方之和，$\frac13$来自方向的平均。推导和黄金规则是一回事，只是这里连成一片的是光的频率。$2\to1$的一样：**有光照着，往上和往下一样容易**。
  3. 换成每赫兹：$u_\omega=\frac u{2\pi}$（`blackbody-radiation` 的$u$是每单位体积、每赫兹）。定义（`def-einstein-coefficients`，爱因斯坦系数）：$1\to2$每秒$B_{12}u(\nu)$（吸收），$2\to1$每秒$B_{21}u(\nu)$（受激辐射，`def-stimulated-emission`），没有光也有的$A_{21}$（自发辐射，`def-spontaneous-emission`）。所以$B=\frac{\lvert\vb d_{21}\rvert^2}{6\varepsilon_0\hbar^2}$（单个状态到单个状态）。
  4. **自发辐射怎样得到**：我们的方程里没有它（`hydrogen-energy-levels` 说过：每个定态都永远不变）。爱因斯坦 1917 年换了一条路：让原子和黑体辐射处在平衡，一定要能给出普朗克定律。定理（`thm-einstein-relations`）：$g_1B_{12}=g_2B_{21}$，$A_{21}=\frac{8\pi h\nu^3}{c^3}B_{21}$。证明写完：平衡时上下相等，配上玻尔兹曼分布，对每个温度成立。读法：两级的个数相同时$B_{12}=B_{21}$，兑现光学 `lasers:22`；$\frac AB\propto\nu^3$，兑现 `lasers` 第 8 题。系数是原子自己的，和是不是平衡无关，这一步说明白。
  5. 定理（`thm-spontaneous-rate`）：$A=\frac{\omega^3\lvert\vb d_{21}\rvert^2}{3\pi\varepsilon_0\hbar c^3}$。末态有几个就相加，初态有几个就取平均。
  6. 和经典对照：把原子当天线，振幅$p_0=2\lvert\vb d_{21}\rvert$，照 `dipole-radiation#thm-dipole-power`，$\frac{\mu_0p_0^2\omega^4}{12\pi c}$除以$\hbar\omega$，**正好是$A$**。那个 2：$\expval{\vb d}$在两级各半的叠加里来回，振幅是$\lvert\vb d_{21}\rvert$；用复数写的$\vb d_{21}e^{-i\omega t}$加共轭，振幅才是它的 2 倍。写明这是借对应的想法选的，不是证明；量级和$\omega$的几次方不靠它。拉莫尔公式估的 1s 塌缩$1.6\times10^{-11}\,\mathrm s$，量子的 1s 没有更低的地方可去。
  7. 选择定则（`def-selection-rule`）。定理（`thm-dipole-selection`）：中心势、一个粒子，不计自旋，$\vb d_{fi}\ne0$只在$\Delta l=\pm1$、$\Delta m=0,\pm1$时。**证明写完，用多项式**：$P$是$l$次齐次调和多项式，那么$xP=\bigl(xP-\frac{r^2}{2l+1}\pdv Px\bigr)+\frac{r^2}{2l+1}\pdv Px$，前一项是$l+1$次调和的，后一项是$r^2$乘$l-1$次调和的（$\lap(xP)=2\pdv Px$，直接验）。再用 `spherical-harmonics#thm-harmonic-polynomials`、`#thm-sh-orthonormal`。$\Delta m$由$z$和$x\pm iy$里的$e^{0}$、$e^{\pm i\varphi}$得出，顺带得到偏振：$\Delta m=0$的光沿$z$轴振动（$\Delta m=\pm1$的圆偏振链上没有起过名，当场说一句）。只看宇称（$l$的奇偶）就能知道 2s 到 1s 不行。旁白：光子带走一份角动量，说的是同一件事。
  8. 谐振子的规则一并收在这里，兑现 `oscillator-ladder:356`：势能是抛物线、电偶极矩随距离按直线变、光很弱，只升降一级；那里当已知的「机会正比于$\lvert\int\psi_md\psi_n\dd x\rvert^2$」就是第 2 步。
  9. 「不许」说的是电偶极这一条路。磁偶极、电四极、一次放两个光子，机会小几个到十几个数量级。孤立的 2s 几乎都是一次放两个光子落下去（光子能量加起来$10.2\,\mathrm{eV}$；一次放一个的磁偶极那一路还要小几个数量级），所以活$0.12\,\mathrm s$。这样的叫亚稳态（`def-metastable-state`）。回答开头。
  10. 为什么「没有光也会落下来」：电磁场自己也是一堆振子，最低一级也不是静止的。要把场也量子化才算得出，这里只指出，不算。寿命和宽度：$\frac1\tau=\sum A$，自然宽度$\frac1{2\pi\tau}$。
- **例题**：
  - 例 1（2p 的寿命）：$\lvert\mel{1s}z{2p_0}\rvert^2=\frac{2^{15}}{3^{10}}a^2\approx0.555a^2$，$A=6.27\times10^8\,\mathrm{s^{-1}}$，$1.60\,\mathrm{ns}$，和 `hydrogen-energy-levels` 写的一样。三个$m$的寿命相同。在这期间原子「振动」了约四百万次，所以谱线很细。
  - 例 2（$n=3$怎样落下来）：3s 只能到 2p，$6.3\times10^6\,\mathrm{s^{-1}}$，$158\,\mathrm{ns}$；3d 只能到 2p，$6.47\times10^7$，$15.5\,\mathrm{ns}$；3p 能到 1s（$1.67\times10^8$）和 2s（$2.25\times10^7$），$5.3\,\mathrm{ns}$，$88\%$直接到 1s，$12\%$放出$\mathrm H_\alpha$。白话：同一条红线，来自三种状态，快慢差几十倍。矩阵元的积分给出数值，不必手算：$\Bigl(\int_0^\infty R_{n'l'}R_{nl}r^3\dd r\Bigr)^2$以$a^2$为单位，3s 到 2p 是$\frac{2^{15}3^8}{5^{12}}=0.881$，3d 到 2p 是$\frac{2^{22}3^8}{5^{13}}=22.5$，3p 到 1s 是$\frac{3^7}{2^{13}}=0.267$，3p 到 2s 是$\frac{2^{20}3^7}{5^{12}}=9.39$；末态相加、初态平均以后$\lvert\vb d\rvert^2$是$e^2$乘它再乘$\frac{\max(l,l')}{2l+1}$，$l$是初态的。
- **图**：SVG：氢$n\le4$、按$l$分栏的能级图，只画许可的斜线，2s 旁边标「走不了」；`function-plot`：1s 加 2p 的$\lvert\Psi\rvert^2$在$z$轴上来回（组件没有时间演化，用一个「几分之几个周期」的滑块，名字不能叫`t`），标出振幅。云绕$z$轴转那件事（`hydrogen-wavefunctions` 第 8 题）不再问。
- **术语**：进表 `einstein-coefficients`、`spontaneous-emission`、`stimulated-emission`、`selection-rule`、`electric-dipole-approximation`、`metastable-state`、`absorption`（查光学、电磁学有没有同名的，写稿时定）。光学 `lasers` 在下游，那边只括注，不用改。
- **题目**：
  1. 易（情境）：钠的 3p 平均活$16.2\,\mathrm{ns}$。黄线的自然宽度$\frac1{2\pi\tau}$是多少 MHz？$9.82$。解答：钠灯的线宽一百多倍，那是原子在跑。
  2. 易，多选，选 A、D、E：A「孤立的 2s 不能靠电偶极辐射落到 1s」；B「周围的光越强，自发辐射越快」；C「两级的简并度不同时，$B_{12}$和$B_{21}$照样相等」；D「氢原子的 3d 靠电偶极辐射，只能落到 2p」（不计自旋和精细结构）；E「$\lvert\vb d_{21}\rvert$不变，频率加倍，$A$变为 8 倍」。
  3. 中（情境）：激光冷却用迎面来的光推铷原子，每次吸收一个光子，速度减$\frac h{m\lambda}$，再靠自发辐射放掉。光再强，也至多有一半的原子在上面（两级简并度当作相同）。最大的减速度是多少（以$10^5\,\mathrm{m/s^2}$为单位）？$\lambda=780\,\mathrm{nm}$，$\tau=26.2\,\mathrm{ns}$，$m=1.443\times10^{-25}\,\mathrm{kg}$。$1.12$。解答：为什么受激辐射帮不上忙。
  4. 中（情境）：聚变装置里测温度，用只剩一个电子的氩离子（$Z=18$）的 X 射线。2p 的寿命是氢的$\frac1{Z^4}$（先由$\omega$、$\vb d$怎样随$Z$变证明），是多少飞秒（氢取$1.596\,\mathrm{ns}$）？$15.2$。
  5. 难：补全第 7 步的恒等式和$\Delta m$；再证明：由$l$的某个$m$落到$l-1$的各个$m'$，加起来的速率和$m$无关（对$l=1$、2 验证）。
  6. 难（情境）：倒过来走爱因斯坦的路：假设有$A$、$B_{12}$、$B_{21}$三个系数，加上高温时回到瑞利-金斯公式，推出普朗克定律。去掉受激辐射，得到谁的式子（维恩的）？1917 年还没有人见过受激辐射，这个推理凭什么可信？
  7. 思考（情境）：1864 年起，天文学家在星云里看到两条绿线，$495.9$和$500.7\,\mathrm{nm}$，地上的元素都对不上，一度以为是新元素。1927 年鲍恩（Ira Bowen）认出是两次电离的氧，由一个活几十秒的状态落下来。地上的实验室里为什么从来没见过？要多稀薄才看得见？「禁戒」这个词该怎样理解？
  8. 思考（情境）：有人把原子送进两面镜子之间，间隔小于半个波长，原子就几乎不发光了；换一个合适的空腔，又发得比平常快。自发辐射的快慢，是原子自己的性质吗？第 4 步的推理里，哪一个因子属于原子，哪一个属于周围的空间？
- **误区候选**：「选择定则说不许，就是绝对不会」；「受激辐射是光子把电子撞下来」。
- **接住的提醒**：「频率条件」已在表里，标。
- **篇幅风险**：很高（118）。过了 120 先把第 8 步压成两句、第 6 步的解释挪一半进例 1；还过，就照备好的拆法去问用户：新建 `selection-rules`「选择定则」，拿走第 7 到 9 步、例 2、第 2、5、7 题，挂 `radiative-transitions`。**现在不推荐拆**：六处已写的链接写着这个标题，拆了都要改。

### 3.11 `aharonov-bohm` 电磁势与阿哈罗诺夫-玻姆效应

- **问题**：1986 年，外村彰等人把一个几微米的磁环用超导体整个包起来，磁场一点也漏不出来。电子一半从环心穿过，一半从环外绕过，两边都没有磁场。会合以后，条纹却错开了整整半条。没有碰到磁场的电子，怎么知道环里有磁通量？
- **链**：有 `time-evolution`、`three-dimensional-box`（加）、分析力学 `charged-particle-lagrangian`（加，$H=\frac{\lvert\vb p-q\vb A\rvert^2}{2m}+q\varphi$、规范变换）、电磁学 `gauge-potentials`、`vector-potential`、`wavefunction#def-two-paths`、`oscillator-ladder`、`observables` 例 1（圆环）、多变量微积分 `potentials`、`stokes-theorem`。没有 `free-particle`、`scattering-states`、`spin`、超导（配对当已知）、`momentum-space`。
- **已经写过、别重做的**：`vector-potential` 第 7 题（一条条纹要$\frac he$、$1\,\mu\mathrm m$的螺线管要多大磁场）、第 6 题（管外$\vb A$局部是梯度，绕一圈不是）、`gauge-potentials` 第 7 题、`charged-particle-lagrangian` 第 7 题（经典上无后果、量子上有相位）。这几处给出了相位差的式子，都没有推。这一节推出来。
- **主线**：
  1. 假设（`def-charged-hamiltonian`）：$\hat H=\frac1{2m}(\hat{\vb p}-q\vb A)^2+q\varphi$，$\hat{\vb p}=-i\hbar\nabla$。把平方展开，$\hat{\vb p}$和$\vb A$次序要紧，差$-i\hbar q\nabla\cdot\vb A$。$\hat{\vb p}$是正则动量，速度是$\frac{\hat{\vb p}-q\vb A}m$，概率流跟着改（`thm-charged-current`），总概率照样守恒。自旋的那一项另加（`charged-particle-lagrangian#def-minimal-coupling` 说过，旁白）。
  2. 定理（`thm-gauge-covariance`）：$\Psi$满足用$\varphi$、$\vb A$写的薛定谔方程，那么$\Psi'=e^{iq\chi/\hbar}\Psi$满足用$\varphi'=\varphi-\pdv\chi t$、$\vb A'=\vb A+\nabla\chi$写的。证明写完：$(\hat{\vb p}-q\vb A')\Psi'=e^{iq\chi/\hbar}(\hat{\vb p}-q\vb A)\Psi$。**正负号和 `gauge-potentials#thm-gauge-general` 配套**，两边一起变，$\lvert\Psi\rvert^2$、概率流、能级都不变。读法：波函数各处的相位可以随便重新规定，代价是势跟着改。只改一边就错。
  3. 定理（`thm-local-phase`）：一块没有洞的（单连通）区域里$\vb B=0$，势不随时间变，那里的解是$\Psi=e^{\frac{iq}\hbar\int_{\vb r_0}^{\vb r}\vb A\cdot\dd\vb l}\,\Psi_0$，$\Psi_0$是$\vb A=0$时的解。绕着磁场的区域有洞，积分和路径有关，整个区域写不成一个。
  4. 两条路：每一条在自己那半边都用得上第 3 步。定理（`thm-ab-phase`）：两路的相位差多出$\frac q\hbar\oint\vb A\cdot\dd\vb l=\frac{q\Phi}\hbar$，方向照右手定则，电子$q=-e$。只和$\Phi$有关，换规范不变，$\Phi$每增加$\frac h{\lvert q\rvert}$（`def-flux-quantum`，磁通量子）条纹复原。
  5. **「电子没有经过有磁场的地方」说准**：（甲）条件是墙把电子挡在有磁场的区域外面，$\Psi$在里面是 0；没有挡住，只能说「磁场区里几乎为 0」。（乙）电子一路上不受力，两路的包络不挪，挪的是包络里的条纹；匀强磁场里两路受力弯了，连包络一起挪，是另一回事。（丙）**没有说$\vb A$本身量得出来**：量得出的是绕一圈的$\oint\vb A\cdot\dd\vb l$，而且只到$\frac he$的整数倍为止。（丁）所以经典的说法「只有场才有用」不够，「势才是真的」又过了头。
  6. 不必有两条路：圆环上的一个电子，环心穿过$\Phi$，环上$\vb B=0$。定理（`thm-ring-flux`）：$E_n=\frac{\hbar^2}{2mR^2}\Bigl(n-\frac{q\Phi}h\Bigr)^2$。能级随$\Phi$每$\frac h{\lvert q\rvert}$重复；$\Phi$不是$\frac h{\lvert q\rvert}$的整数倍时，最低一级也带着一股电流（持续电流，旁白），大小由$-\dv E\Phi$给出。`observables` 例 1 是$\Phi=0$。
  7. 磁通量量子化（**接，只到这里**）：超导的厚环深处没有电流，整个凝聚体共用一个相位，成对的电子$q=-2e$（都当已知），绕一圈相位只能变$2\pi$的整数倍，所以$\Phi=n\frac h{2e}$（`thm-flux-quantization`）。和第 4 步要分清：正常的电子绕着走，$\Phi$可以是任意值；超导环自己把$\Phi$逼成整数份。1961 年量出的是$2e$，成了配对的证据。
  8. 电的那一半：一路穿过电势不同的金属筒，相位多$-\frac{q\Delta\varphi\,t}\hbar$，`schrodinger-equation` 第 3 题算过，回指。
- **例题**：
  - 例 1（金环）：1985 年，韦布（Richard Webb）等人把直径$0.78\,\mu\mathrm m$的金环冷到零点几开，电阻随磁场来回起伏，每$7.6\,\mathrm{mT}$上下一次。算$\frac{h/e}{\pi R^2}=8.7\,\mathrm{mT}$（$R=0.39\,\mu\mathrm m$，$8.655$），差在环有宽度，外圈面积大。白话：电子在金属里碰了又碰，只要碰的时候没有改动别的东西，相位就还在。
  - 例 2（一个电子的环）：半径$0.50\,\mu\mathrm m$，$\Phi=0.30\frac he$，电子$q=-e$。最低三级是$n=0$、$-1$、$1$，$0.0137$、$0.0747$、$0.258\,\mu\mathrm{eV}$；没有磁通量时后两级本来重合。求最低一级的电流朝哪边。白话：环上没有磁场，能级照样动了。2009 年前后有人在冷到零点几开的金属环里量到了这种不停的电流。
- **图**：SVG：两条路绕过磁环，标没有磁场的区域和条纹；`function-plot`：环上$n=-2$到 2 的五条抛物线，横轴$\frac{\Phi}{h/e}$，最低的包络成一串拱。
- **术语**：进表 `aharonov-bohm-effect`、`magnetic-flux-quantum`、`flux-quantization`。「正则动量」「规范变换」用链上的。
- **题目**：
  1. 易（情境）：超导干涉仪每多一份$\frac h{2e}$起伏一次。环的面积是$1.00\times10^{-8}\,\mathrm{m^2}$，磁场变多少 nT 起伏一次？$207$。
  2. 易，多选，选 B、D：A「螺线管外$\vb A\ne0$，所以那里有磁场」；B「势做规范变换，波函数同时乘上$e^{iq\chi/\hbar}$，概率密度不变」；C「条纹移动多少，和选哪种规范有关」；D「管里的磁通量增加$\frac he$，电子的条纹和原来一样」；E「条纹移动了，说明电子在管外受到力」（题干写明管外没有电磁场）。
  3. 中：半径$R$的环上一个电子，环心穿过$0.300\frac he$。第一激发能和$\Phi=0$时的比是多少？$0.400$（$(0.7^2-0.3^2)=0.40$，原来是 1）。
  4. 中（情境）：电子全息用绕过细磁针两侧的电子量磁通量。条纹比不加磁针时错开$0.912$条（已知不到 1 条），磁针的半径$1.00\,\mu\mathrm m$、里面匀强。磁场是多少 mT？$1.20$。
  5. 难：证明第 2 步；推概率流，证明它不随规范变；举一个只变$\vb A$不变$\Psi$的例子，说明概率流会错成什么。
  6. 难：匀强磁场，取$\vb A=(0,Bx,0)$，设$\Psi=e^{iky}u(x)$，化成谐振子，得$E=\hbar\omega_{\mathrm c}(n+\frac12)$（朗道 1930）。每单位面积每级有$\frac{eB}h$个状态，也就是每份磁通量子一个。换$\vb A=(-By,0,0)$，波函数全变了样，哪些没有变？
  7. 思考（情境）：外村的磁环外面包着超导体，冷下去以后量到的相位差只有两种：0 和$\pi$，从来没有别的值。为什么？这个结果同时说明了哪两件事？要是有人怀疑「磁场还是漏出来了一点」，它怎样答复？
  8. 思考（情境）：1931 年狄拉克设想有单独的磁极。它的矢势非要有一根「弦」不可，像一根无限细的螺线管。照第 4 步，弦要让任何电子都看不见，磁荷得满足什么？由此说说：只要宇宙里有一个磁单极，所有的电荷就都得是一份一份的。至今没有人找到，这个推理还有价值吗？
- **误区候选**：「$\vb A$可以直接测」；「规范变换改了波函数，所以改了状态」（两样一起改，描述的是同一个状态）。
- **篇幅风险**：偏高（102）。

### 3.12 `cross-sections` 散射截面

- **问题**：1944 年，美国汉福德的反应堆开起来几个小时，自己停了。祸首是裂变生成的氙-135。它的原子核半径约$6\,\mathrm{fm}$，正对着看只有约$1.2$靶恩大（1 靶恩是$10^{-28}\,\mathrm{m^2}$），可是对慢中子，它挡住的面积像有$2.6\times10^6$靶恩，大了两百万倍。一个靶子怎么能比自己大这么多？「多大」又是怎样量出来的？
- **链**：有 `scattering-states`、`central-potentials`、电磁学 `gauss-law#def-solid-angle`（加）、`free-particle`、`delta-potential`、牛顿力学 `kepler-orbits`、`central-forces`、`two-body-problem`。没有 `tunneling`、`hydrogen-wavefunctions`、`greens-functions`、热学 `mean-free-path`（「碰撞截面」是那边的词）、`compton-scattering`。
- **主线**：
  1. 一个粒子打不打得中，只能数许多个。定义（`def-scattering-cross-section`，总截面）：均匀的一束，每单位面积每秒来$J$个，一个靶粒子每秒使$N$个偏开，$\sigma=\frac NJ$。单位是面积；不是几何的大小，是「等效挡住多大」。和入射的能量有关。
  2. 定义（`def-differential-cross-section`，微分截面）：偏到方向$(\theta,\varphi)$附近立体角$\dd\Omega$里的，$\dd N=J\dv\sigma\Omega\dd\Omega$。$\theta$叫散射角（术语用 `compton-scattering` 的条目，见第 4.4 节；那一节不在链上，意思当场说全）。靶绕入射方向对称时$\sigma=2\pi\int_0^\pi\dv\sigma\Omega\sin\theta\,\dd\theta$。正前方$\theta=0$分不开没有偏的，量不到，要外推。
  3. 一叠靶：$\dv Jx=-n\sigma J$，$J=J_0e^{-n\sigma x}$；薄时偏开的比例$n\sigma x$。条件：各靶粒子互不遮挡、不干涉。
  4. 经典：瞄准距离$b$（`def-impact-parameter`）定下$\theta$，$\dv\sigma\Omega=\frac b{\sin\theta}\Bigl\lvert\dv b\theta\Bigr\rvert$（`thm-classical-cross-section`）；几个$b$给同一个$\theta$时相加。硬球：$b=a\cos\frac\theta2$，$\dv\sigma\Omega=\frac{a^2}4$，各向一样，$\sigma=\pi a^2$。
  5. 定理（`thm-rutherford`，卢瑟福公式）：库仑斥力，$\tan\frac\theta2=\frac d{2b}$，$d=\frac{Z_1Z_2e^2}{4\pi\varepsilon_0E}$是正对着撞最近的距离，$\dv\sigma\Omega=\frac{(d/4)^2}{\sin^4(\theta/2)}$。推导写完：动量的改变沿轨道的对称轴，$2p\sin\frac\theta2$等于力沿轴的冲量，用角动量守恒把$\dd t$换成角度。`kepler-orbits` 第 6 题（2）说过轨道是双曲线，（3）求过最近的距离，回指。总截面无穷大：再远也偏一点。真实的原子有电子挡着，远处截住了。
  6. 量子：没有瞄准距离可说。用散射态，远处的样子规定成$\psi\to e^{ikz}+f(\theta,\varphi)\frac{e^{ikr}}r$（`def-scattering-amplitude`，散射振幅$f$，长度）。为什么是$\frac{e^{ikr}}r$：配上$e^{-iEt/\hbar}$，波峰往外走；除以$r$，穿过大球面的概率才不随$r$变。前提：势能在远处比$\frac1r$降得快。平面波代替波包，条件照 `free-particle#def-plane-wave-idealization`：波包要比靶宽得多，又比量的距离窄。
  7. 定理（`thm-amplitude-cross-section`）：$\dv\sigma\Omega=\lvert f\rvert^2$。证明：球面波的径向概率流是$\frac{\hbar k}m\frac{\lvert f\rvert^2}{r^2}$，除以入射的$\frac{\hbar k}m$。**干涉项到哪里去了**：不在正前方时，波包有限宽，两份碰不到；正前方有，那正是影子，见分波法的光学定理。
  8. 三维和一维不同：没有「弹回」「过去」两份，$R+T=1$搬不过来；`central-potentials:278` 说的「没有墙、$E$高于远处的$V$」在这里兑现：这样的能量上只有不能归一化的解。
  9. 两个粒子互相散射：换成约化质量$\mu$的一个粒子。角度是质心系里的；靶重得多时和实验室里的一样，相差不多时要换算（说明，不推）。
  10. 开头的问题先答一半：量子的粒子铺开一个波长，靶子能碰到的范围可以到$\lambda$那么大，慢中子的波长是核的一万多倍。到顶是多少，见分波法。冉绍尔效应也留给那里。
- **例题**：
  - 例 1（铂板上的八千分之一）：$7.7\,\mathrm{MeV}$的$\alpha$粒子打铂，$d=29.2\,\mathrm{fm}$，偏过$90^\circ$要$b<\frac d2$，截面$6.7$靶恩。铂每立方米$6.62\times10^{28}$个原子，要八千分之一，约等于穿过$2.8\,\mu\mathrm m$的铂。盖革和马斯登 1909 年用的是铂板，$\alpha$粒子只有表面几微米里的能弹回来，量级对得上。写明能量在里面会损失，没有算。
  - 例 2（慢中子打碳核）：力只在几飞米以内，中子的波长是它的几万倍，核对它像一个点，$f$和方向无关，记作$-a_{\mathrm s}$。碳的$a_{\mathrm s}=6.65\,\mathrm{fm}$（已知），$\sigma=4\pi a_{\mathrm s}^2=5.56$靶恩，和实测的$5.55$合。各个方向一样多，和卢瑟福的图样正好是两个极端。白话：由图样的形状，先看出靶子比波长大还是小。
- **图**：SVG：$b$到$\theta$的示意（几条双曲线，环带$2\pi b\,\dd b$映到球带）；平面波加球面波的波峰，标正前方。`function-plot`：$\log_{10}\frac1{\sin^4(\theta/2)}$（组件没有对数坐标轴，直接画对数），附 1913 年的点（第 3 题的两点不画，画面里也别让图例读得出那两处的比）。
- **术语**：进表 `scattering`、`scattering-angle`（`definedIn` 写 `compton-scattering`，锚点 `def-compton-scattering`）、`scattering-cross-section`、`differential-cross-section`、`scattering-amplitude`、`impact-parameter`、`rutherford-formula`。
- **题目**：
  1. 易（情境）：反应堆用镉棒吸掉慢中子。镉每立方米$4.63\times10^{28}$个原子，每个的截面$2.45\times10^3$靶恩。慢中子要剩千分之一，镉要多少毫米厚？$0.609$。
  2. 易，多选，选 A、C、E：A「总截面可以比靶粒子的几何大小大得多」；B「一种靶粒子的截面是固定的，和射来的粒子快慢无关」；C「散射振幅的单位是长度，它的模的平方是微分截面」；D「某个方向上微分截面是 0，总截面就是 0」；E「靶够薄时，偏开的比例约是每单位体积的靶粒子数、总截面、厚度三者的积」。
  3. 中（情境）：1913 年，盖革和马斯登把计数屏放在不同角度，一样的时间里数金箔打出的闪光。$120^\circ$处$51.9$个。照卢瑟福公式，$45^\circ$处该有多少个（填到个位，容差$0.5\%$）？$1361$（当年数到$1435$）。
  4. 中：某个能量上$f=\bigl(3.00+1.00i+2.00\cos\theta\bigr)\,\mathrm{fm}$。总截面是多少靶恩？偏向前半球的占几成？$(1.42,\ 0.765)$。
  5. 难：推第 5 步；再求经典硬球、和「软一点的球」（里面匀势能$V_0<E$）的$b$和$\theta$的关系，后者只写方程。
  6. 难：由概率流证明第 7 步；写出干涉项的径向流，说明除了正前方，它随方向变得越来越快，对任何一小片角度取平均，$r$很大时趋于 0。
  7. 思考（情境）：汉福德的反应堆停了几小时又自己恢复，过后又停。氙-135 由碘-135 衰变而来（约 7 小时减半），自己又衰变（约 9 小时），也会吸收中子变成别的。用截面说明：反应堆功率一降，为什么氙反而先增多？那时的人怎样救的（他们多留了装燃料的管子）？
  8. 思考（情境）：卢瑟福公式的总截面是无穷大。这是说每个$\alpha$粒子都一定被每个核偏开吗？金箔里真的有一个「无穷大的靶」吗？实验上问「总截面多大」，该怎样问才有答案？
- **误区候选**：「截面就是靶子的横截面积」；「散射角大，说明力强」。
- **篇幅风险**：偏高（105）。

### 3.13 `born-approximation` 玻恩近似

- **问题**：盖革和马斯登打的是一颗颗的$\alpha$粒子，卢瑟福拿牛顿力学算。电子显微镜里用的是电子波，原子对它来说是一小团模糊的势能。不解出整个方程，能不能由势能的样子直接读出图样？倒过来，由图样能不能读出原子核有多大？
- **链**：有 `cross-sections`、偏微分方程 `greens-functions`、`fourier-transform`、多变量微积分 `delta-3d`。没有 `partial-waves`（同一波）、`perturbation-theory`、`fermi-golden-rule`、`hydrogen-wavefunctions`。所以「弱」用迭代来说，和黄金规则一致只当旁白。
- **主线**：
  1. 把方程写成$-(\nabla^2+k^2)\psi=-\frac{2\mu}{\hbar^2}V\psi$，右边当「源」。`greens-functions` 第 8 题（3）：点源的响应乘上源再积分。那里两个响应$\frac{e^{\pm ikr}}{4\pi r}$都合格；**这里选$e^{+ikr}$**，因为时间因子是$e^{-iEt/\hbar}$，波要往外走。
  2. 定理（`thm-integral-equation`）：$\psi(\vb r)=e^{i\vb k_0\cdot\vb r}-\frac\mu{2\pi\hbar^2}\int\frac{e^{ik\lvert\vb r-\vb r'\rvert}}{\lvert\vb r-\vb r'\rvert}V(\vb r')\psi(\vb r')\dd^3r'$。它还不是答案，两边都有$\psi$。齐次解加哪一个，由「入射是平面波」定。
  3. 远处$\lvert\vb r-\vb r'\rvert\approx r-\uv r\cdot\vb r'$，得到准确的$f=-\frac\mu{2\pi\hbar^2}\int e^{-i\vb k\cdot\vb r'}V\psi\,\dd^3r'$。
  4. 定义（`def-born-approximation`，玻恩近似）：里面的$\psi$换成入射波，$f\approx-\frac\mu{2\pi\hbar^2}\int e^{-i\vb q\cdot\vb r'}V(\vb r')\dd^3r'$，$\vb q=\vb k-\vb k_0$，$q=2k\sin\frac\theta2$。读法：图样是势能的傅里叶变换（偏微分方程那两节只写了一元的，三维的当场说一句：三个方向各做一次）；每一小块势能各发一个小球面波，按路程差相加，和光的衍射一样。中心势：$f=-\frac{2\mu}{\hbar^2q}\int_0^\infty rV\sin qr\,\dd r$（`thm-born-central`）。
  5. 条件（`thm-born-condition`，估计）：散射波在势能里比入射波小得多。慢粒子：$\frac{\mu\lvert V_0\rvert R^2}{\hbar^2}\ll1$，也就是连一个束缚态都差得远；快粒子放宽到$\frac{\lvert V_0\rvert R}{\hbar v}\ll1$。所以能量越高越好用。
  6. 屏蔽库仑势（`def-yukawa-potential`）$V=\frac Cre^{-\kappa r}$：$f=-\frac{2\mu C}{\hbar^2}\frac1{q^2+\kappa^2}$。原子里$\frac1\kappa$是电子云的大小；汤川 1935 年用同样的式子讲核力。
  7. 让$\kappa\to0$：$\dv\sigma\Omega=\Bigl(\frac C{4E}\Bigr)^2\frac1{\sin^4(\theta/2)}$，**和经典的一字不差**（`thm-rutherford-limit`）。说准：库仑势不满足「比$\frac1r$降得快」，不能直接套，是先屏蔽再取极限；准确解的$\lvert f\rvert^2$也是它，只多一个随角度变的相位（已知）。三种算法碰巧相同，换别的势能就不同。
  8. 形状因子（`def-form-factor`）：靶是一团电荷$\rho$时，$f=f_{\text{点}}F(q)$，$F(q)=\frac1Q\int\rho e^{-i\vb q\cdot\vb r}\dd^3r$，$F(0)=1$，小$q$时$1-\frac{q^2\expval{r^2}}6$。
  9. 它丢掉了什么：$f$是实的，所以看不出$V$的正负；也不满足光学定理（分波法，旁白）。
- **例题**：
  - 例 1（$50\,\mathrm{keV}$的电子打碳原子）：$k=1146\,\mathrm{nm^{-1}}$，$\frac1\kappa\approx0.0258\,\mathrm{nm}$，图样集中在$\frac\kappa k\approx0.034\,\mathrm{rad}\approx1.9^\circ$以内：所以电子显微镜的透镜只要收很窄的一束。大角度回到卢瑟福。条件里的$\frac{Ze^2}{4\pi\varepsilon_0\hbar v}\approx0.10$，好用；换成金就不好了。速度已到光速的四成，相对论的修正没有算，写明。
  - 例 2（原子核有多大）：均匀带电的球，$F=\frac{3(\sin x-x\cos x)}{x^3}$，$x=qR$，第一个零点$x=4.493$。用很快的电子（$E\approx\hbar ck$，已知），钙-40、$250\,\mathrm{MeV}$，设第一个极小在$46^\circ$，$q=0.990\,\mathrm{fm^{-1}}$，$R=4.54\,\mathrm{fm}$，$\sqrt{\expval{r^2}}=3.52\,\mathrm{fm}$（公认约$3.48$）。1953 年起霍夫斯塔特（Robert Hofstadter）这样量了一批核，重一点的核得$R\approx1.2A^{1/3}\,\mathrm{fm}$，1961 年诺贝尔奖。写明钙不正好合：$1.2\times40^{1/3}=4.1$，比这里的$4.54$小一成，因为轻的核里边缘模糊的一层占的份大，当成均匀球算出的等效半径就偏大。
- **图**：`function-plot`：$\log_{10}\lvert F(q)\rvert^2$（组件没有对数坐标轴；零点处会冲到$-\infty$，纵轴截断），滑块$R$；SVG：$\vb k_0$、$\vb k$、$\vb q$的三角形，和两小块势能的路程差。
- **术语**：进表 `born-approximation`、`momentum-transfer`、`yukawa-potential`、`form-factor`。
- **题目**：
  1. 易：$\frac{\hbar^2k^2}{2\mu}$对应的$k=5.00\,\mathrm{nm^{-1}}$，屏蔽库仑势$\frac1\kappa=0.200\,\mathrm{nm}$。$60^\circ$处的微分截面是正前方的几成？$0.250$（$q=k=\kappa$）。
  2. 易，多选，选 B、C：A「射来的粒子越慢，玻恩近似越好」；B「中心势里，玻恩近似的$f$只通过$q$和角度、能量有关」；C「$V$处处变为 2 倍，玻恩近似的微分截面变为 4 倍」；D「由玻恩近似的截面，看得出势能是吸引还是排斥」；E「屏蔽库仑势和库仑势的总截面都是有限的」。
  3. 中（情境）：$200\,\mathrm{MeV}$的电子打金核，第一个极小设在$38.0^\circ$。当均匀带电球，$R$是多少 fm（$E=\hbar ck$，$\hbar c=197.3\,\mathrm{MeV\cdot fm}$）？$6.81$。
  4. 中（情境）：例 1 的原子和电子。偏角小于$\frac\kappa k$的，占全部被散射的几成（$k\gg\kappa$）？$0.500$。解答顺带：总截面在能量高时按$\frac1E$变小。
  5. 难：推第 2、3 步，说明略去的项有多大；证明屏蔽库仑势的总截面是$\frac{4\pi(2\mu C/\hbar^2)^2}{\kappa^2(\kappa^2+4k^2)}$。
  6. 难（情境）：气体里的双原子分子，两个一样的原子相距$R$、朝向混乱。证明图样是单个原子的乘上$2\bigl(1+\frac{\sin qR}{qR}\bigr)$。第一个极小在$qR=4.49$，第二个极大在$7.73$。1930 年马克和维尔由此量出气体分子的键长。为什么不要晶体也看得出条纹？
  7. 思考（情境）：1961 年前后，人们用$27\,\mathrm{MeV}$以上的$\alpha$粒子打铅，$60^\circ$处的计数开始低于卢瑟福公式。这时最近的距离约$13\,\mathrm{fm}$（$\frac d2\bigl(1+\frac1{\sin30^\circ}\bigr)$，$27\,\mathrm{MeV}$是$13.1$，$28\,\mathrm{MeV}$是$12.7$），铅核约$7.1$、$\alpha$约$1.7$，加起来$8.8\,\mathrm{fm}$。为什么没有碰到就已经不合？低于公式说明什么，高于呢？卢瑟福当年能不能由「处处都合」说出核有多大？
  8. 思考（情境）：用 X 射线定蛋白质的结构，照片上只有各个方向的强弱，没有相位，几十年里算不出原子在哪里；1950 年代，佩鲁茨往晶体里塞进重原子，再照一次，才解开血红蛋白。只由$\lvert f\rvert^2$为什么倒推不出$V$？傅里叶变换缺了什么？多一个已知的散射体，怎样就把缺的补上了？第 9 步的正负号也补得上吗？
- **误区候选**：「玻恩近似就是只碰一次，所以粒子真的只碰了一下」；「和经典公式一样，说明电子走的是双曲线」。
- **篇幅风险**：中（92）。

### 3.14 `partial-waves` 分波法

- **问题**：一颗半径$a$的硬球，正对着看面积是$\pi a^2$。拿很慢的粒子去打，量子力学算出的截面是$4\pi a^2$，整个球的表面积。换成极快的，经典力学该管用了，得到的却是$2\pi a^2$，还是两倍。多出来的是什么？
- **链**：有 `cross-sections`、`scattering-states`、`central-potentials`（例 2 有${l=1}$的自由解）、`delta-potential`、偏微分方程 `legendre-polynomials`、`spherical-harmonics`。没有 `born-approximation`、`tunneling`、`finite-well`、偏微分方程 `bessel-functions`、自旋（中子和质子的$\frac34$、$\frac14$当已知）。
- **主线**：
  1. 中心势里$l$守恒，每个$l$各自散射，不必一次解三维方程。经典的想法：瞄准距离$b$对应$l\approx kb$，力程是$R$的势，只有$l\lesssim kR$的感觉得到。慢时只剩$l=0$。
  2. 平面波拆开（`thm-plane-wave-expansion`）：$e^{ikr\cos\theta}=\sum_{l}(2l+1)i^lj_l(kr)P_l(\cos\theta)$，系数由 `legendre-polynomials#thm-legendre-orthogonality` 得$i^lj_l(x)=\frac12\int_{-1}^1P_l(s)e^{ixs}\dd s$。**拿这个积分当$j_l$的定义，不用球贝塞尔函数的理论**：分部积分一次就得到远处$j_l(x)\to\frac{\sin(x-l\pi/2)}x$，$r j_l(kr)$满足自由的径向方程（平面波满足方程，逐个$l$挑出来）。写出$j_0$、$j_1$，和 `central-potentials` 例 2 对上。读法：每个$l$都是一列往里、一列往外的球面波，一样强。
  3. 定义（`def-phase-shift`，相移）：势能在远处比$\frac1r$降得快（库仑势除外），径向方程在原点收住的解，远处是$u_l\to C\sin\bigl(kr-\frac{l\pi}2+\delta_l\bigr)$。只有往外的一列改了相位，$e^{2i\delta_l}$倍，强弱不变，因为进去多少出来多少。吸引把波往里拉，$\delta_l>0$；排斥往外推，$\delta_l<0$（$V$不变号、不太强时）。加$\pi$不改变什么。
  4. 定理（`thm-partial-wave-amplitude`）：$f(\theta)=\frac1k\sum_l(2l+1)e^{i\delta_l}\sin\delta_l\,P_l(\cos\theta)$，$\sigma=\frac{4\pi}{k^2}\sum_l(2l+1)\sin^2\delta_l$。证明写完：远处两边比较往里的一列，再比往外的。总截面里各$l$不打架，微分截面里会。
  5. 定理（`thm-optical`，光学定理）：$\sigma=\frac{4\pi}k\Im f(0)$。一行得到。读法：往前走的少掉的，正是偏开的；`cross-sections` 留下的「正前方的干涉」就是影子。它不限于中心势（不证）。
  6. 上限（`thm-unitarity-limit`）：每个$l$至多$\frac{4\pi(2l+1)}{k^2}$。粒子还能被吸收时，每个$l$吸收的至多$\frac{\pi(2l+1)}{k^2}$（往外的一列变弱，当场推）。回答 `cross-sections` 的开头：尺度是$\lambda^2$，不是核的面积（第 4 题）。
  7. 硬球（`thm-hard-sphere`）：$l=0$，$u=\sin k(r-a)$，$\delta_0=-ka$准确。$ka\ll1$时别的$l$按$(ka)^{2l+1}$小，$\sigma\to4\pi a^2$。四倍从哪里来：波把整个球面都裹住，正面背面都算；$\lambda\gg a$时没有「侧面投影」可说。$ka\gg1$时$\sigma\to2\pi a^2$（当已知，数值：$ka=10$、$30$时$2.40$、$2.20$倍$\pi a^2$，慢慢降）：一半是弹开的，一半是影子，绕到球后把没挡住的波抵消掉的那份，偏角只有$\frac1{ka}$上下，经典力学不把它算散射。
  8. 低能的一般说法（`def-scattering-length`，散射长度）：$k\to0$时$\delta_0\approx-ka_{\mathrm s}$，$f\to-a_{\mathrm s}$，$\sigma\to4\pi a_{\mathrm s}^2$。零能量的$u$在势能外面是直线，延长到横轴的交点就是$a_{\mathrm s}$。硬球正好是半径；吸引的可正可负，阱里刚好要多装下一个束缚态时冲到无穷大（只就方阱算给看）。于是低能时势能的细节全看不见，只剩一个数。
  9. 共振：$\delta_l$很快地穿过$\frac\pi2$，截面冲到上限，过后落回来。一维只打个比方：`scattering-states`、`tunneling` 的共振透射是$T=1$，说的是「一点不弹回」；三维里对应的「像不存在」是$\delta=n\pi$，不是$\frac\pi2$，**别把一维的条件$k_2a=n\pi$搬过来**。
- **例题**：
  - 例 1（慢粒子和硬球）：$ka=0.1$、$0.5$、$1$，只算$l=0$和全部加起来（数值）：$3.99$、$3.68$、$2.83$对$3.99$、$3.74$、$3.38$，以$\pi a^2$为单位。白话：到$ka\approx1$，别的$l$就不能丢了。
  - 例 2（冉绍尔 1921）：氩对$0.3\,\mathrm{eV}$上下的电子几乎透明。把氩当半径$0.20\,\mathrm{nm}$的球形方阱，要$l=0$的$\delta_0=n\pi$，$\frac{\tan k_{\text{内}}R}{k_{\text{内}}}=\frac{\tan kR}k$，深度约$19.1\,\mathrm{eV}$，这时$\delta_0$正好是$\pi$：阱里多弯了一整个半波，出来以后和没有势能时重合。这时只剩$l=1$以上，约$1.7\times10^{-20}\,\mathrm{m^2}$，是几何面积的七分之一上下。`tunneling` 第 3 题用一维方阱比方过、要$3.54\,\mathrm{eV}$，写明为什么两边的条件不同。方阱只是模型，剩下的算不准：照它算$l=1$占$1.15\times10^{-20}$，$l=2$占$0.54\times10^{-20}$，后一份来自这个深度碰巧快装得下一个$l=2$的状态，阱深差$1\,\mathrm{eV}$就几乎没有了。
- **图**：`function-plot`：$u(r)$和没有势能时的$\sin kr$，滑块阱深，看$\delta_0$怎样挪；另一幅硬球$\frac{\sigma_{l=0}}{\pi a^2}$随$ka$。SVG：硬球后面的影子和绕过去的波。
- **术语**：进表 `partial-wave`、`phase-shift`、`optical-theorem`、`scattering-length`。「幺正极限」只加锚点。
- **题目**：
  1. 易：某个能量$k=0.400\,\mathrm{fm^{-1}}$，只有$l=0$，$\delta_0=30.0^\circ$。总截面是多少$\mathrm{fm^2}$？$19.6$。
  2. 易，多选，选 D、E：A「相移是负的，说明势能是吸引的」；B「极慢的粒子打硬球，截面趋于$\pi a^2$」；C「$\delta_l=\pi$时，这一份的截面最大」；D「弹性散射里，知道正前方的$f(0)$，就知道总截面」；E「势能只在一小段里、散射长度不是 0、又没有碰上共振时，粒子够慢就只要算$l=0$」。
  3. 中（情境）：慢中子打氢里的质子，截面是$20.4$靶恩。两个自旋的配法：$\frac34$的机会是三重态，由氘核定出散射长度$5.42\,\mathrm{fm}$；$\frac14$是单态。单态的散射长度大小是多少 fm？$23.7$。解答：1935 年维格纳由此断定核力和自旋的配法有关；单看截面分不出正负（实为负，没有束缚态）。
  4. 中（情境）：热中子的波长$0.180\,\mathrm{nm}$。$l=0$时吸收的截面至多是多少（以$10^7$靶恩为单位）？氙-135 的$2.65\times10^6$靶恩是它的几成？$(2.58,\ 0.103)$。
  5. 难：由第 2 步的积分推$j_l$远处的样子；证明第 4 步；推弹性和吸收各自的上限。
  6. 难：球形方阱深$V_0$、半径$R$，$l=0$。求$\delta_0$、$a_{\mathrm s}=R\bigl(1-\frac{\tan\gamma}\gamma\bigr)$，$\gamma=\frac{\sqrt{2\mu V_0}R}\hbar$。画$a_{\mathrm s}$随$V_0$变，说明$\gamma$穿过$\frac\pi2$时发生了什么；再看第 3 题的两个散射长度，三重态和单态各在哪一边（氘核见 `finite-well` 例 2，链外，指过去）。
  7. 思考（情境）：一架望远镜用一块圆板挡住远处的星，照几何光学，板拿走的光正好是照在板上的那些。照第 7 步该是两倍。你站在板后面近处看，和在几千千米外看，各得到多少？「两倍」要在什么条件下量？（和光的衍射：等面积的孔和板图样相同，见光学，旁白。）
  8. 思考（情境）：`scattering-states` 例 1 的镍镜，对中子是$252\,\mathrm{neV}$的台阶。照「许多散射长度的平均」，台阶高$\frac{2\pi\hbar^2}{m}Na_{\mathrm s}$（已知），由镍的$N=9.13\times10^{28}\,\mathrm{m^{-3}}$估$a_{\mathrm s}$。钛对中子却是负的台阶。单个核的截面分不出正负，镜子为什么分得出？
- **误区候选**：「相移就是粒子被耽搁的角度」（和散射角混）；「$l=0$的波各向均匀，所以粒子真的朝各个方向同时飞」。
- **篇幅风险**：偏高（110）。第 9 步不展开。

---

## 4. 和已写小节的衔接

### 4.1 上游按名字引的定理、定义

锚点用 `refs.mjs` 逐个查过存在。写稿时再对一遍条件。

| 引的 | 用在哪 | 条件要留意 |
| --- | --- | --- |
| `measurement#thm-measurement-average`、`#def-measurement-rule`，`observables#def-measured-values` | `variational-method`、`perturbation-theory` | 在定义域里、本征态组成正交规范基；氢原子不满足后一条 |
| `hydrogen-energy-levels#thm-hydrogen-lower-bound`、`#thm-hydrogen-levels`、`#thm-hydrogen-degeneracy` | `variational-method`、`degenerate-perturbation`、`spin-orbit-coupling` | $\psi$在原点以外一阶偏导数连续、在原点有界、远处不超过$\frac C{r^2}$；不计自旋是$n^2$重 |
| `hydrogen-wavefunctions#thm-hydrogen-radial-functions`、`#thm-inside-nucleus`、`#def-real-p-orbitals` | `degenerate-perturbation`、`fine-structure`、`radiative-transitions` | 长度是$a_\mu$；$R_{20}$在原点取正；$\psi_{2,1,\pm1}$带$\mp$ |
| 变分法 `rayleigh-quotient#def-trial-function`、`#thm-min-eigenvalue` | `variational-method` | 有限区间、两端为零 |
| `tunneling#thm-barrier-transmission`、`#thm-thick-barrier`、`#def-tunneling` | `wkb-approximation` | 方势垒、里外质量一样、$0<E<V_0$；前面的系数只对方势垒成立 |
| `oscillator-ladder#thm-oscillator-levels`、`#thm-ladder-coefficients`、`#def-oscillator-length`、`#def-ladder-operators` | `wkb-approximation`、`perturbation-theory`、`time-dependent-perturbation`、`radiative-transitions`、`aharonov-bohm` | $n$从 0 起，$\hat a_+$是升 |
| `central-potentials#def-radial-equation`、`#thm-near-origin`、`#thm-radial-equation` | `wkb-approximation`、`cross-sections`、`partial-waves`、`spin-orbit-coupling` | $rV$在原点附近是收敛的幂级数；定态的四条只管能归一化的，散射时只用「在原点收住」 |
| `infinite-well#thm-infinite-well`、`hilbert-space#def-two-level-system`、`observables#thm-finite-eigenbasis` | `perturbation-theory`、`time-dependent-perturbation` | 有限维 |
| `three-dimensional-box#def-degeneracy`、`#def-schrodinger-3d`、`#thm-same-energy-combination` | `degenerate-perturbation`、`aharonov-bohm`、`radiative-transitions` | 三维定态只指能归一化的 |
| 甲稿 `adding-angular-momenta` 第 3、6 步，`angular-momentum#thm-angular-spectrum`，`spin#def-g-factor`、`#def-bohr-magneton`、`#def-pauli-matrices` | `spin-orbit-coupling`、`zeeman-effect` | 锚点照甲稿第 4.1 节末尾；$\hat{\vb L}\cdot\hat{\vb S}$的两个值在它第 6 步，没有锚点，写稿时按正文引 |
| 甲稿 `time-evolution#def-general-schrodinger`、`#thm-energy-time` | `time-dependent-perturbation`、`aharonov-bohm` | $\hat H$厄米，可以含时间 |
| 电磁学 `biot-savart#def-biot-savart`、例 2，`magnetic-force-on-currents#thm-magnetic-energy` | `spin-orbit-coupling` | 低速；匀强磁场里的势能 |
| 狭义相对论 `four-momentum#thm-energy-momentum` | `fine-structure` | 自由质点；势能另加，说一句 |
| 热学 `density-of-states#def-density-of-states`、`#thm-dos-particle`、`#thm-dos-multiplicity` | `fermi-golden-rule` | 那一小段里有很多个状态；最低的一头不准 |
| 概率论 `exponential-distribution`，`wavefunction#def-two-paths`、`#thm-interference-term` | `fermi-golden-rule`、`aharonov-bohm` | 每一小段的机会相同 |
| 热学 `blackbody-radiation#thm-planck-law`、`#thm-rayleigh-jeans`、`#def-spectral-energy-density`，`boltzmann-distribution` | `radiative-transitions` | $u$是每单位体积、每赫兹；换成角频率除以$2\pi$ |
| 电磁学 `dipole-radiation#thm-dipole-power`、`em-wave-energy#thm-wave-energy` | `radiative-transitions` | $p_0$是振幅；沿一条直线振荡 |
| 偏微分方程 `spherical-harmonics#thm-harmonic-polynomials`、`#thm-sh-orthonormal`、`#thm-sh-eigen` | `radiative-transitions`、`partial-waves` | 那里共轭写横线 |
| 分析力学 `charged-particle-lagrangian#thm-charged-hamiltonian`、`#def-minimal-coupling`，电磁学 `gauge-potentials#thm-gauge-general`、`vector-potential#thm-flux-circulation` | `aharonov-bohm` | $\varphi'=\varphi-\pdv\chi t$、$\vb A'=\vb A+\nabla\chi$ |
| `scattering-states#def-incident-state`、`#def-reflection-transmission`，`free-particle#def-plane-wave-idealization`，`schrodinger-equation#thm-two-wave-current`，电磁学 `gauss-law#def-solid-angle` | `cross-sections` | 前两条只管一维，只作对照；波数散布够小 |
| 偏微分方程 `greens-functions` 第 8 题、`#def-fundamental-solution` | `born-approximation` | 第 8 题是思考题，结论要在正文里重写一遍，不只引题 |
| 偏微分方程 `legendre-polynomials#thm-legendre-orthogonality`、`#def-legendre-polynomial` | `partial-waves` | 无穷级数的收敛那里不证 |
| 常微分方程 `series-solutions` 例 1、偏微分方程 `fourier-inversion#thm-plancherel` | `wkb-approximation`、`fermi-golden-rule` | 只有级数解，没有远处的样子 |

给后面的节备好的锚点（写稿时照这里起，改名要报）：`thm-variational-principle`、`thm-wkb-quantization`、`thm-wkb-tunneling`、`thm-first-order`、`thm-second-order`、`thm-hellmann-feynman`、`thm-degenerate-perturbation`、`thm-good-quantum-number`、`def-spin-orbit`、`thm-inverse-powers`、`def-fine-structure-constant`、`thm-fine-structure`、`thm-first-order-transition`、`thm-rabi`、`thm-golden-rule`、`def-level-width`、`def-einstein-coefficients`、`thm-spontaneous-rate`、`thm-dipole-selection`、`thm-gauge-covariance`、`def-scattering-amplitude`、`thm-amplitude-cross-section`、`thm-rutherford`、`def-born-approximation`、`def-phase-shift`、`thm-optical`、`def-scattering-length`。

### 4.2 已写小节里指向这一批的各处

| 哪里 | 说了什么 | 落在 |
| --- | --- | --- |
| `tunneling:147`、`:111` | 切薄片的条件和做法见 WKB；每撞一次漏掉$T$，这里不证 | 3.2 第 8、9 步 |
| `bohr-model:80`、`hydrogen-energy-levels:37` | 精细结构；约是能量的十万分之一；超精细结构 | 3.6 |
| `bohr-model:59`、`delta-potential:41` | $\frac1{137}$；精细结构常数和$\delta$势的$\alpha$没有关系 | 3.6 第 1 步 |
| `central-potentials:81` | 加上磁场，$m$不同的状态分开 | 3.7 |
| `stationary-states:194`、`hydrogen-energy-levels:319`、`oscillator-ladder:356` | 把光算进来才有跃迁；自发的有多快、哪些会发生；选择定则 | 3.10 |
| `three-dimensional-box` 第 7 题（`problems.yaml:360`） | 光的电场沿$z$轴，变的只能是$n_z$ | 3.10 第 1、2 步的直接推论，写稿时一句回指 |
| 光学 `lasers:22`、第 8 题 | 三种过程；简并度相同时系数相等；$\frac AB\propto\nu^3$ | 3.10 第 3、4 步 |
| 电磁学 `larmor-formula` 第 8 题（`problems.yaml:168`） | 真正的解释要等到量子力学 | 3.10 第 6 步 |
| 电磁学 `gauge-potentials` 第 7 题（`problems.yaml:146`）、`vector-potential` 第 7 题、分析力学 `charged-particle-lagrangian` 第 7 题 | AB 效应的结论和外村的实验 | 3.11 |
| `central-potentials:278`、`compton-scattering:80` | 不能归一化的解归散射；汤姆孙的散射截面 | 3.12 第 8 步；汤姆孙截面$6.65\times10^{-29}\,\mathrm{m^2}$约$0.67$靶恩，第 1 步举例可用 |
| 偏微分方程 `greens-functions` 第 8 题（`problems.yaml:249`） | 哪一个响应往外走，量子力学里再选 | 3.13 第 1 步 |
| 牛顿力学 `kepler-orbits` 第 6 题 | 卢瑟福用双曲线分析$\alpha$粒子 | 3.12 第 5 步 |
| `hydrogen-spectrum:63`、第 5 题 | 八千分之一被弹回，铂板 | 3.12 例 1 |

已写小节没有指过来、只在审查报告或决定稿里许诺的，列在第 7 节。

### 4.3 记号和约定

照批次 30 和甲稿的第 4.3 节，这里只写新加的和会撞的。

1. 严格程度沿用那句话：「这里照物理的办法用，严格的说法要泛函分析（functional analysis），这里不讲。」这几节管的事：能量有连续一段时的变分原理；无穷维的微扰展开；含时方程按无穷多个定态展开、逐项求导；散射态和它的完备。**是定理而不证的**写「这是定理，这里不证」：连接公式、WKB 误差的阶、有限维微扰级数收敛、相移存在、快粒子硬球的$2\pi a^2$。来自相对论而只给结论的：因子$\frac12$、达尔文项。
2. **$\alpha$**：精细结构常数从 `fine-structure` 起。$\alpha$粒子照写，$\alpha$衰变只在 `wkb-approximation`。散射三节不用$\alpha$当角。
3. **$\Gamma$是能量**（`schrodinger-equation` 第 5 题：$e^{-\Gamma t/\hbar}$），速率写$\frac1\tau$或$A$。
4. **$\Omega$**：`time-dependent-perturbation` 里是拉比频率，散射里是立体角，两处不同节。$\delta$是失谐、$\delta_l$是相移、$\delta$函数不和它们同节出现。
5. 微扰写$\hat H'$，矩阵元$H'_{mn}$；含时的外力写$\hat W$，矩阵元$W_{mn}$。节首说明撇不是导数。带撇的$\vb r'$只在玻恩近似。
6. 电场强度写$\mathcal E$（照 `central-potentials` 第 5 题），能量写$E$，矢势$\vb A$，电势$\varphi$，方位角在有$\varphi$当电势的那一节改用文字或$\vartheta$。规范函数$\chi$。电偶极矩写$\vb d$（照 `oscillator-ladder` 第 5 题；电磁学写$\vb p$，说一句）。
7. $A$、$B$：爱因斯坦系数带下标；平面波的振幅不在那一节用。
8. 散射：入射波矢$\vb k_0$，散射波矢$\vb k$，$\vb q=\vb k-\vb k_0$，电荷不写$q$、写$Ze$。$f$是振幅，$F$是形状因子，$\sigma$是截面（标准差带下标，这几节不出现；泡利矩阵不出现）。$a$是半径，散射长度带下标$a_{\mathrm s}$。最近距离$d$、瞄准距离$b$。质量写$\mu$（约化）。每单位体积的个数写$n$，和量子数不同节，节首说明。
9. 往外走的球面波是$\frac{e^{ikr}}r$，因为时间因子取$e^{-iEt/\hbar}$；振动与波（`phasors`）用$e^{i\omega t}$，那时往外走的是$\frac{e^{-ikr}}r$，正好相反，`cross-sections` 说一次。`greens-functions` 第 8 题没有取定时间因子，只说「要看时间因子怎么取」。
10. 截面的单位「靶恩」$1\,\mathrm b=10^{-28}\,\mathrm{m^2}$，`cross-sections` 起名，只加锚点。
11. 用词：「跃迁」照 `bohr-model`；「能级宽度」不叫「线宽」（谱线的宽度另说）；「好的零级状态」固定这个说法；WKB 写全一次 Wentzel–Kramers–Brillouin。「共振」：含时那节是外力的频率对上，散射里是$\delta_l$穿过$\frac\pi2$，各说一次。

### 4.4 术语表

新进表 51 条，`id` 前缀 `physics.quantum-mechanics.`，`definedIn` 是那一节：

| 节 | id（中文） |
| --- | --- |
| `variational-method` | `variational-principle` 变分原理；`trial-wave-function` 试探波函数 |
| `wkb-approximation` | `wkb-approximation` WKB 近似；`connection-formula` 连接公式；`alpha-decay` α 衰变 |
| `perturbation-theory` | `perturbation-theory` 微扰论；`level-repulsion` 能级排斥；`hellmann-feynman-theorem` 赫尔曼-费曼定理 |
| `degenerate-perturbation` | `good-states` 好的零级状态；`stark-effect` 斯塔克效应 |
| `spin-orbit-coupling` | `spin-orbit-coupling` 自旋-轨道耦合；`thomas-precession` 托马斯进动 |
| `fine-structure` | `fine-structure` 精细结构；`fine-structure-constant` 精细结构常数；`lamb-shift` 兰姆移位；`hyperfine-structure` 超精细结构 |
| `zeeman-effect` | `zeeman-effect` 塞曼效应；`lande-g-factor` 朗德 g 因子；`paschen-back-effect` 帕邢-巴克效应 |
| `time-dependent-perturbation` | `rabi-oscillation` 拉比振荡；`rabi-frequency` 拉比频率；`rotating-wave-approximation` 旋转波近似；`transition-probability` 跃迁概率 |
| `fermi-golden-rule` | `fermi-golden-rule` 费米黄金规则；`level-width` 能级宽度；`lifetime` 平均寿命 |
| `radiative-transitions` | `einstein-coefficients` 爱因斯坦系数；`spontaneous-emission` 自发辐射；`stimulated-emission` 受激辐射；`absorption` 吸收；`selection-rule` 选择定则；`electric-dipole-approximation` 电偶极近似；`metastable-state` 亚稳态 |
| `aharonov-bohm` | `aharonov-bohm-effect` 阿哈罗诺夫-玻姆效应；`magnetic-flux-quantum` 磁通量子；`flux-quantization` 磁通量量子化 |
| `compton-scattering`（已写，`def-compton-scattering`） | `scattering-angle` 散射角 |
| `cross-sections` | `scattering` 散射；`scattering-cross-section` 散射截面；`differential-cross-section` 微分截面；`scattering-amplitude` 散射振幅；`impact-parameter` 瞄准距离；`rutherford-formula` 卢瑟福公式 |
| `born-approximation` | `born-approximation` 玻恩近似；`momentum-transfer` 动量转移；`yukawa-potential` 汤川势；`form-factor` 形状因子 |
| `partial-waves` | `partial-wave` 分波；`phase-shift` 相移；`optical-theorem` 光学定理；`scattering-length` 散射长度 |

- 进表的词要有起名的锚点，主线里有十条没有写，照这里起：`def-alpha-decay`（3.2 第 9 步）、`def-thomas-precession`（3.5 第 3 步）、`def-fine-structure`（3.6 第 6 步）、`def-zeeman-effect`（3.7 第 1 步）、`def-transition-probability`（3.8 第 2 步）、`def-lifetime`（3.9 第 6 步）、`def-aharonov-bohm-effect`（3.11 第 4 步）、`def-scattering`（3.12 第 1 步）、`def-momentum-transfer`（3.13 第 4 步）、`def-partial-wave`（3.14 第 1 步）。
- 只加锚点、括注英文：伽莫夫因子、非谐、达尔文项、相互作用绘景、靶恩、幺正极限、持续电流。写完按实际用法再数。
- 同名各标各的：热学 `collision-cross-section`「碰撞截面」（硬球的几何面积，在 `cross-sections` 旁白提一句）；变分法「试探函数」；数学的「分波」没有。光学、电磁学现在没有「吸收」「受激辐射」的条目（查过），放量子力学的表。
- 已有条目要不要改简介：`effective-mass` 等甲稿已列的不重复。这一份不要求改别的。

---

## 5. 收尾要动的已写小节

1. `content/physics/quantum-mechanics/_domain.yaml`：末尾加第 4.4 节的条目。用到的宏都有（`\divg`、`\curl` 在电磁学的表里，全站通用，`aharonov-bohm` 写$\nabla\cdot\vb A$也行）。
2. 「散射角」进表：`compton-scattering` 的定义段已经有锚点；同一节别的块第一次出现处要补标，它是 `reviewed`，退回 `written`，随这一批复核。同领域别处（`hydrogen-spectrum` 第 5 题用「偏转角」）不动。
3. 规矩 C 补标（`status` 不动）：「散射截面」电磁学 `larmor-formula` 第 5 题（题目文字，可标可不标）；「精细结构」「超精细结构」电磁学 `magnetic-dipole` 第 7 题、`magnetization` 第 7 题（题目文字，同上）；「磁通量子」电磁学 `vector-potential` 第 7 题（同上）；「阿哈罗诺夫-玻姆效应」`gauge-potentials` 第 7 题、分析力学 `charged-particle-lagrangian` 第 7 题（同上）。讲解里的：电磁学 `magnetic-dipole:54` 的「超精细结构」要标。原稿漏了三样：「自发辐射」热学 `entropy-increase:64`；「平均寿命」狭义相对论 `length-contraction:55`、`spacetime-interval:123`、`time-dilation:67`，概率论 `exponential-distribution:104`（那里才是起名的地方）；「散射」电磁学 `dipole-radiation:52`、光学 `polarization:57` 和 `total-internal-reflection:107`、热学 `fluctuations:170`。后两样进不进表见第 9.2 节第 5 条，不进就不用标。
4. 本领域已写小节提前提到的词（`bohr-model:80`「精细结构」「超精细结构」、`delta-potential:41`「精细结构常数」、`oscillator-ladder:356`「选择定则」、「散射」在 `bound-states:49`、`central-potentials:278`、`hydrogen-energy-levels:107`、`hydrogen-spectrum:63`、`matter-waves:41`、`compton-scattering:16`）：大多括注过英文、是旁白或指路。**我替你定的，和甲稿第 5 节第 3 条一样：不为补标退回**，等别的改动时一起补；要照规矩 3.6 办，这几节（`bohr-model`、`delta-potential`、`oscillator-ladder`、`hydrogen-energy-levels`，「散射」进表的话再加上面五节）退回只动标记。
5. 光学 `lasers`：在下游，词都括注过，不改。它的 id、前置不动。
6. `docs/plan.md`、`TODO.md` 写回：划掉 TODO「量子力学」里 `radiative-transitions` 两条、`aharonov-bohm`、`fine-structure`、`cross-sections` 等三节的「散射角」、`born-approximation` 各条。

---

## 6. 要用户定的事

**第 1 条　`fine-structure` 要不要拆出「自旋-轨道耦合」，新建 `spin-orbit-coupling`**（写成 `written` 以后撤不回；没写以前能撤）

- 甲（推荐）：拆。新节讲磁矩在自己轨道的磁场里、因子$\frac12$、钠的双线、$\expval{\frac1{r^2}}$和$\expval{\frac1{r^3}}$（估 98 分钟）；`fine-structure` 讲相对论的动能、达尔文项、三项之和、兰姆移位（估 102 分钟）。理由：不拆估 140 到 150 分钟，超过 120；前一半不只属于氢，钠、原子核都用得上，两节各有自己的例题和 goal。
- 乙：不拆，删掉钠的双线，两个平均的证明全放难题，约 125 分钟。goal 里「自旋-轨道耦合引起的分裂」照旧，仍可能超。
- 丙：不拆，全写，约 145 分钟，破例。

没有别的要你拿主意的。

我替你定的（写在正文里，不同意就说）：前置照第 2.3 节改；`radiative-transitions`、`wkb-approximation` 估 118 分钟，不拆，写过了 120 再问；自发辐射靠爱因斯坦的关系，不讲量子化的场；选择定则用球谐函数的积分；氦的自旋只说一句旁白；托马斯因子、达尔文项当相对论的结论给出；连接公式不证；分波不引球贝塞尔函数；磁通量量子化接到「配对当已知」为止；朗道能级只放难题；两份稿子合排成 8 波；$\mathrm{H^-}$再用于两道题。

---

## 7. 和线索的对照

| 线索 | 落在哪 | 照做还是改了 |
| --- | --- | --- |
| TODO：`radiative-transitions` 接 `larmor-formula`、`dipole-radiation`，$p_0=2\lvert\mel f{q\vb r}i\rvert$，数要一致；爱因斯坦系数；$\frac AB\propto\nu^3$ | 3.10 第 3、4、6 步 | 照做，代进去**正好相等**。说明 2 从哪里来，写明不是证明 |
| TODO：`aharonov-bohm` 的正负号配套 | 3.11 第 2 步 | 照做，验算过 |
| TODO：`fine-structure` 起名精细结构常数，对上$\frac1{137}$ | 3.6 第 1 步 | 照做。新节里先不起名 |
| TODO：「散射角」进表；引「约八千分之一」写铂板 | 4.4、3.12 例 1 | 照做 |
| TODO：`born-approximation` 讲成点源的响应乘源再积分，往外走的由量子力学定 | 3.13 第 1、2 步 | 照做，取$e^{+ikr}$，写明因为$e^{-iEt/\hbar}$ |
| TODO：「频率条件」 | 3.10 | 已在表里，只标 |
| 批次 30 决定稿 2.4：`cross-sections` 可改挂 `scattering-states` | 2.3 | 照做，另加 `gauss-law`。交代写的「2.5」其实在 2.4 |
| 批次 30：WKB 厚垒的界、切薄片、斜垒顶、漏出去的机会 | 3.2 第 8、9 步 | 照做；斜垒顶用 5.0 到 4.0 eV 算给看。三角形垒的指数在 `tunneling` 第 7 题，不重做，第 8 步可回指 |
| 批次 30：`oscillator-series` 第 8 题（2）补理由 | 3.2 第 7 步 | 照做，写成定理。那一节不在链上，只指过去 |
| 交代写的「谐振子第 8 题（2）」 | 3.2 第 5、7 步 | 有两处都是第 8 题：`oscillator-series` 第 8 题（2）是间隔，`oscillator-ladder` 第 8 题是旧规则的$\frac12$。两处都接了 |
| 批次 30：$\alpha$衰变没有提 | 3.2 开头、例 2 | 照做 |
| 批次 30：`cross-sections` 接冉绍尔 | 3.14 例 2 | 改了归属：要相移才说得清，`cross-sections` 只留一句 |
| 批次 30：三维没有「弹回、过去」；没有墙、$E$高于远处的$V$归这一节 | 3.12 第 8 步 | 照做 |
| 批次 30：斯塔克效应接 `central-potentials` 第 5 题（4）；2s、2p 的正负号 | 3.4 第 5、7 步 | 照做，$-3a_\mu$用脚本核过 |
| 批次 30：氢的第 8 题说过变号次数加$\lvert m\rvert$等于$n-1$ | 3.4 | 没有用上，只在写稿时留意别重说 |
| 批次 30：$\expval{\frac1r}$证过是难题，另两个没有 | 3.5 第 7 步、3.6 第 2 步 | 照做，另两个在新节证 |
| 批次 30：自发跃迁有多快、哪些会发生；$u$每赫兹；选择定则的三个条件；「机会正比于」要讲 | 3.10 第 2、3、7、8 步 | 照做 |
| 批次 30：1s 和 2p 叠加的云往哪边转别再问 | 3.10 | 没有用 |
| 批次 30：变分法条件照 `parity-and-nodes` 第 6 题抄；1s 的$\expval V=2E_1$ | 3.1 第 3、7 步 | 照做 |
| 批次 30：别重问「格子有限等于多立两堵墙」、打靶法 | 3.1 | 没有用 |
| 批次 30：`perturbation-theory` 回指 `delta-potential` 第 6 题、`oscillator-series` 第 8 题（3） | 3.3 末尾 | 照做 |
| 热学：黄金规则引态密度，那一段里要有很多个状态 | 3.9 第 4、5 步 | 照做，写成三个条件 |
| 批次 30：两道垒低于垒顶也能$T=1$，没有证 | 不接 | 3.14 第 9 步只提共振，不证 |
| （核稿补）批次 30：`measurement` 第 5 题把共振时的$\cos\frac{\Omega t}2\ket1-i\sin\frac{\Omega t}2\ket2$当已知用过 | 3.8 第 2 步 | 原来漏了，推出来以后回指。相位一致（$W_{21}=\frac{\hbar\Omega}2e^{-i\omega t}$时正好是$-i$） |
| （核稿补）批次 30：质子有大小使能级挪动，`hydrogen-wavefunctions` 第 4 题只比了概率，没有算挪多少 | 3.6 第 7 步 | 原来漏了，一句带过，不算 |
| （核稿补）批次 30：`bound-states` 第 7 题（4）用「宽度」说衰变的快慢 | 3.9 第 7 步 | 原来漏了，回指 |
| （核稿补）批次 26：`bohr-model` 第 5 题证过$n$大时跃迁的频率趋于绕核的频率 | 3.2 第 7 步 | 原来漏了，回指，别重证 |
| （核稿补）批次 30：热学 `maxwell-speed-distribution` 第 7 题说过太阳里聚变的质子动能约$6\,\mathrm{keV}$ | 3.2 第 6 题 | 原来漏了，题干写明出处，只问推导 |
| （核稿补）批次 14：`lienard-wiechert` 例 2、`biot-savart` 例 2 的$12.5\,\mathrm T$，数要一致 | 3.5 例 2 | 一致，算过$12.5$、$0.52$ |
| 甲稿：拉比振荡、相互作用绘景归这里 | 3.8 第 1、2 步 | 照做 |
| 甲稿：精细、超精细结构的来历归这里 | 3.5、3.6 第 7 步 | 照做；超精细只给式子和数 |
| 甲稿：寿命和谱线宽、选择定则归这里 | 3.9 第 7 步、3.10 | 照做 |
| 甲稿：`identical-particles` 用氦的 1s2s，`atoms` 用平均场 | 3.1 | 只算氦的最低一级，不碰 1s2s，不说屏蔽的一般做法 |
| 甲稿：`adding-angular-momenta` 第 8 题正仲氢散射中子 | 3.14 第 3 题 | 不重复：那里问为什么和自旋有关，这里算单态的散射长度 |

---

## 8. 没查到、拿不准的地方

1. **读到什么程度**（和交代不一样，请留意）：量子力学全文读了 11 节：`stationary-states`、`parity-and-nodes`（开头几段除外）、`oscillator-ladder`、`central-potentials`、`observables`、`measurement`、`scattering-states`、`tunneling`、`hydrogen-energy-levels`、`hydrogen-wavefunctions`、`bohr-model`，另有 `compton-scattering`。其余已写的只读了带锚点的段落或情境清单，和点到的题。跨领域的 `gauge-potentials`、`larmor-formula`、`dipole-radiation`、`lasers`、`blackbody-radiation`、`density-of-states`、`greens-functions`、`spherical-harmonics` 全读，`rayleigh-quotient` 读了讲解和例题，`legendre-polynomials`、`charged-particle-lagrangian`、`em-wave-energy` 读了要引的几块。交代要求领域里 27 节全读，没有做到。写稿的会话照规矩把直接前置读全，冲突时以正文为准。
2. 起草时甲稿读的是核稿以前的样子。核稿时已经对过甲稿核后的一份：锚点名、步子的编号、波次、分钟数、字母底数（A20 B19 C19 D19 E19）都没有变，对得上。（2026-12-23 批准后甲稿加了 `composite-systems`：3.9、3.10 的步号、分钟数、字母底数变了，这份稿子里引到的几处已经跟着改，新旧对照见甲稿第 9.4 节。）甲稿第 9.2 节还有几条没定的意见会动到这里引的地方，见第 9.2 节第 8 条。
3. 写稿时那一句末尾要括注「（暂找不到来源）」的（核得了就去掉）：氙二聚体用更准的势能有二十几级（3.2 例 1）；中微子质量的上限约$0.45\,\mathrm{eV}$（3.9 第 7 题）。
4. 凭记忆、有八九成把握的数：氦$79.005\,\mathrm{eV}$；铀-238、钋各同位素的衰变能和半衰期；碘的$214.5$、$1.2\,\mathrm{cm^{-1}}$和谷深；二氧化碳的$102.8$、$16.7\,\mathrm{cm^{-1}}$；$B_s$的$17.77\,\mathrm{ps^{-1}}$；钾的双线$57.7\,\mathrm{cm^{-1}}$；氦的$37.3\,\mathrm{meV}$；1913 年的计数$51.9$、$1435$；氙-135 的$2.65\times10^6$靶恩；中子和质子的$20.4$靶恩、$5.42\,\mathrm{fm}$；碳的$6.65\,\mathrm{fm}$、$5.55$靶恩；1985 年金环的$7.6\,\mathrm{mT}$。
5. 有把握、照写的史实：海勒拉斯 1929；伽莫夫、格尼和康登 1928；盖革-努塔尔 1911；斯塔克 1913；塞曼 1896；黑尔 1908；迈克耳孙和莫雷 1887；托马斯 1926；兰姆 1947；拉姆齐 1949；费米 1934 的$\beta$衰变；爱因斯坦 1917；鲍恩 1927；帕邢 1916；马克和维尔 1930；外村 1986；狄拉克 1931；冉绍尔 1921；霍夫斯塔特 1961 年得奖；汉福德 1944。
6. $\alpha$衰变的算例对得太好：半径取$1.2(A_{\mathrm d}^{1/3}+4^{1/3})$，铀差$4\%$，钋差 5 倍。半径差$0.1\,\mathrm{fm}$铀变 1.5 倍，差一成变约四十倍（`n7.mjs`），正文写明有运气的成分。
7. 起草时还没有算的三样，核稿时都补进了正文：3.6 第 5 题漏掉的那一份、3.10 例 2 的分数、3.7 例 2 的数。
8. 选择题的错误选项只在脑子里过了反例。`partial-waves` 第 2 题 A 要写明「$V$不变号、不太强」，不然相移可以差整数个$\pi$。`fine-structure` 第 2 题 B 的「$Z$仍不太大」、`degenerate-perturbation` 第 2 题 D 的「不计自旋和精细结构」、`partial-waves` 第 2 题 E 的「散射长度不是 0」、`variational-method` 第 2 题 C 的「$\hat H$没有漏项」别丢。
9. 篇幅仍是比着估的。最险的是 `wkb-approximation`、`radiative-transitions`（118），其次 `perturbation-theory`、`partial-waves`（110）、`time-dependent-perturbation`（108）。
10. `progress/` 照要求没有查；13 节都还是 `outline`，新 id 不涉及迁移，有没有记录由写代码的会话查。

---

## 9. 核稿记录

2026-12-23，由没有参与起草的会话核。数、链、锚点都另写脚本算过，没有用起草会话的脚本（`C:\Users\sunmo\AppData\Local\Temp\claude\s\587376800599\scratchpad\check-b31-yi`：`g.mjs`、`lv.mjs`、`oldc.mjs`、`who.mjs` 算层级和链，`ch.mjs` 逐节对「有」「没有」，`anch.mjs`、`pr.mjs`、`ln.mjs` 读锚点、题目、行号的原文，`n1.mjs` 到 `n4.mjs` 算数，`mins.mjs`、`mins2.mjs` 比篇幅）。只改了这份稿子，甲稿没有动。

### 9.1 改了什么（已经改在上面）

讲错、说满、漏条件的：

1. **3.8 第 5 步、第 5 题**：原来说失谐远大于$\Omega$时一阶公式「多久都对」。不对：准确的晃动频率是$\sqrt{\Omega^2+\delta^2}$，久了节拍错开，$\delta=10\,\Omega$、$\Omega t=314.5$时两个概率差 67 倍。改成「大小的上限总对，某一刻的值要$\frac{\Omega^2t}{\lvert\delta\rvert}\ll1$」，第 5 题补上这个条件，不然证不出来。
2. **3.1 例 2**：原来说算出的电离能「不是上界也不是下界」。$\mathrm{He^+}$的能量是准确的，氦的是上界，相减得到的$23.1$正是**下界**（实测$24.6$）。又说「挡掉了核电荷的约三成」，其实是$\frac5{16}$份$e$，核电荷是 2 份。两处都改。
3. **3.3 开头、例 2、3.0 表**：原来把碘蒸气可见光的吸收带当作基态的振动。那一串是高的电子状态的振动（间隔约$125\,\mathrm{cm^{-1}}$，一路缩到 0），和例 2 用的$214.5$不是一回事。换成单色光照出来的荧光，那一串线的间隔才是基态的。
4. **3.6 第 7 步、3.5 第 7 题**：原来说质子（核子）的磁矩「小近两千倍」。那是核磁子和玻尔磁子的比；质子是$\frac1{658}$，中子是$\frac1{961}$。改。
5. **3.5 第 5 步**：「吸引时$j$大的高」改成按$\expval{\frac1r\dv Vr}$的正负说。**3.10 第 9 步**：2s「只能」放两个光子，改成「几乎都是」。
6. **3.2 第 3 题**：对数势的$rV$在原点不是幂级数，`central-potentials#thm-radial-equation` 管不到，写进题干当已知。**3.3 第 6 题**：单独一个$-cx^3$没有底，没有定态，补说明；「二阶以后全是 0」改成「三阶起」。**3.1 第 3 步**：照抄的条件漏了四样，补齐。**3.14 第 2 题 E**：漏了「散射长度不是 0」，它是 0 时$l=0$、$l=1$一样小，补。

数：

7. **3.11 例 1**：$R=0.39\,\mu\mathrm m$时$\frac{h/e}{\pi R^2}=8.655\,\mathrm{mT}$，写$8.7$，不是$8.6$。
8. **3.14 例 2**：$1.7\times10^{-20}$对，可是说成只有$l=1$算不准。$l=1$是$1.15$，$l=2$是$0.54$，后者碰巧靠近一个$l=2$的共振，写明。
9. **3.13 第 7 题**：最近的距离$27$到$28\,\mathrm{MeV}$是$13.1$到$12.7$，写「约 13」。**3.13 例 2**：前面算出钙的$R=4.54$，后面说$R\approx1.2A^{1/3}$（得$4.1$），差一成，补一句为什么。
10. 补上起草时没有算的三样：3.6 第 5 题漏的一份是达尔文项的$-2$倍（1s 的$\expval{p^4}$准确 5、丢开原点是$-3$，核过）；3.10 例 2 四个径向积分的分数；3.7 例 2 的三组能级。
11. **第 1 节**：比照用的个数写错（`oscillator-ladder` 是 4 个定义、7 条定理，`central-potentials` 是 3 和 4）；「第 5 波最重」是按单节说的，合计最长的是第 1 波；不拆时第 5 波的节数不变。

引用、术语、题目：

12. **「转折点」**：原稿用「折返点」，还要新建条目 `turning-point`。牛顿力学早有 `physics.newtonian-mechanics.turning-point`「转折点」，在每一节的链上，量子力学四节也都写「转折点」。全文改名，不建新条目，进表 52 条变 51 条。
13. **3.6 第 1 题**：问 1s 降低多少，例 1 已经写着$1.81\times10^{-4}$。换成 2s，$5.67\times10^{-5}\,\mathrm{eV}$。
14. **3.6 第 6 步**：$2p_{3/2}$不是甲稿的写法，甲稿起名的是$\mathrm{^2P_{3/2}}$，说清两样。**3.12 第 5 步**：双曲线在 `kepler-orbits` 第 6 题（2），不是（3）。**4.3 第 9 条**：`greens-functions` 没有用$e^{i\omega t}$。
15. **链**：圆偏振、三维的傅里叶变换都不在链上，3.7、3.10、3.13 各补一句当场交代；3.7 引的选择定则不计自旋，补上$m_s$不变所以$\Delta m_j=0,\pm1$这一步。
16. **图**：`function-plot` 没有对数坐标轴，也没有时间演化，3.10、3.12、3.13 的安排改成画得出的。
17. **3.0 表**：「氪外之线」不成话，改；钾、铯只用了钾。补一段情境的例外（钠黄光、碘、太阳里的质子）。
18. **4.4**：进表的词里有十条没有起名的锚点，补锚点名。**第 5 节**：规矩 C 补标漏了「自发辐射」「平均寿命」「散射」；本领域用过「散射」的是六节。
19. **第 7 节**：补六条漏接的线索，相应的步里也写了一句。

### 9.2 设计上的意见（没有改，由写代码的会话定）

1. **篇幅**：拿定义、定理的个数回归，这 14 节是 76 到 95 分钟，稿子估 92 到 118。但是个数看不出步子多少。换一种比法：批次 30 的稿子里主线加例题平均约 400 个汉字，写成 64 到 120 分钟；这里 `radiative-transitions` 有 877 个，`cross-sections` 782，`partial-waves` 745，`wkb-approximation` 730，`aharonov-bohm` 727，`variational-method` 684，都比上一批任何一节多。我估 `radiative-transitions` 125 到 145，`wkb-approximation` 115 到 135，`cross-sections`、`partial-waves` 105 到 125，这四节都可能过 120；`aharonov-bohm`、`variational-method` 100 到 120；其余 80 到 110，稿子估的偏高一点。合计 1456 左右不变。
2. **`radiative-transitions` 备好的拆法有两处接不上**：开头的问题（2s 为什么走不了）要靠第 7、9 步回答，拿走以后要另换开头；`zeeman-effect` 要的是选择定则，拆了以后它的前置得换成新节。好在晚拆不吃亏：新节 37 层，排第 6 波，`zeeman-effect` 仍在第 7 波、38 层，别的节不动。所以照稿子说的先写、过了 120 再问，站得住。写的时候把第 7 到 9 步放在最后，前六步不引它们，开头的问题写成两半（为什么 2p 只活$1.6\,\mathrm{ns}$，为什么 2s 不）。
3. **`wkb-approximation` 比稿子说的好拆**：稿子说拆出$\alpha$衰变以后前一节没有像样的例子。其实前一半（连接公式、量子化条件、氙二聚体、第 3 和第 8 题）和后一半（垒的指数、漏出的快慢、$\alpha$衰变、第 1、4、6、7 题）各有例题、各有题目。写过了 120 就这样拆，新节可以叫 `alpha-decay`「势垒的 WKB 估计与$\alpha$衰变」，挂 `wkb-approximation`，34 层。
4. **题目撞了讲解、例题的算式**，照 rules.md 2.8 要换，替换的草案都算过：
   - 3.13 第 3 题就是例 2 换数。换成：$200\,\mathrm{MeV}$的电子打金核，第一个极小在$38.0^\circ$，第二个极小在几度（均匀带电球的第二个零点$x=7.725$）？$68.1$。不必先求$R$，想当然按角度的比算得$65.3$，容差分得开。
   - 3.5 第 3 题是第 8 步的式子代一次。换成：氢的 3p 分裂是$3.244\,\mathrm{GHz}$，钠的 3p 是$17.2\,\mathrm{cm^{-1}}$，照$Z^4$，钠的那个电子等效看见几份核电荷？$3.55$。这样还多一道有情境的。
   - 3.2 第 4 题：钋-212 的半衰期开头和例 2 都写过，读者一查就知道该是多少。换成估钋-216（$Q=6.906\,\mathrm{MeV}$）：$\log_{10}=-0.80$，实测$0.145\,\mathrm s$，$-0.84$。数接近 0，题面要写绝对容差，或者改问半衰期$0.159\,\mathrm s$。
   - 3.8 第 1 题和例 1 的「照$5\,\mu\mathrm s$两级各半」同一步。换成：$20.0\,\mathrm{ns}$时头一次到四分之三在上面，$\frac\Omega{2\pi}=16.7\,\mathrm{MHz}$。
   - 多选题里，3.5 第 2 题的五项讲解第 1、4、5、6 步全判过，3.14 第 2 题的 A 到 D 也是；3.10 第 2 题 D 就是例 2 的原话，可换成「5g 一步只能落到 4f」（对，字母不变）。
5. **进不进表**：「散射」「吸收」是中学和光学里就用的词，好几个领域都写过，进表要在九节以上补标、退回五六节，建议两条都不进，只在 `cross-sections`、`radiative-transitions` 加锚点。「平均寿命」概率论 `exponential-distribution` 早就起过名，和这里是同一个概念，又在 `fermi-golden-rule` 的链上；真要进表，进概率论的表更合适，这里不另立。照这样 51 条成 48 条。
6. **情境**：照严口径，3.5 第 1 题（钾）、3.11 第 1 题（干涉仪）、3.3 第 4 题去掉故事照样成立。3.5、3.11 因此各只剩 3 道，要各补一道；3.3 还有 4 道。别的节都够，两道思考题至少一道接真问题，十四节都做到了。
7. **第 3.8 节的链上没有自旋**（甲稿第 9.2 节第 8 条提醒过）：稿子照一般的两能级讲，自旋只当旁白，合。第 8 题说「自旋就几乎全翻过来」，题干改说「两能级」或写明当已知。
8. **甲稿还没定的几条会动到这里**：它第 9.2 节第 1 条建议换 3.9 的第 1、4 题，第 5 题的题干不再写出系数。这里 3.6 第 7 步引它第 1 题（21 厘米线）、3.7 第 3 步引它第 5 题的系数，写稿时按内容找，别按题号。它第 6 条想新建 `composite-systems`，试算过，不影响这里的层级和波次。

### 9.3 核过没有问题的

- **大纲**：14 节的层级（32 到 38）、合排的 8 波、每波节数、合计 1456 加 1966 分钟，都和自己算的一致；已写的节一节不变，`lasers` 仍是 37；多余前置 0，没有成环；不建新节的那一种也试过。标「加」的前置逐条查过，现在的链上确实没有，加了也不多余。
- **链**：每节「有」「没有」两串全对，稿里别处提到的链外的节都只当旁白或写明当已知。同一波的节没有互相拿来推理的。
- **数**：第 3 节的答案、例题、讲解里的数，除第 9.1 节列的以外都重算过，照题面的位数都对。氙二聚体用数值解数过，正好 29 级；四次方势、$gx^4$的能级、方和霍华德的准确值用数值解核过；硬球截面用全部分波加起来核过；等间隔末态的模型用准确的本征值核过；自发辐射的$A$和$B$、和经典功率的 2、选择定则的多项式恒等式、$\expval{r^{-2}}$和$\expval{r^{-3}}$、三项之和手推过。符号（$-3a_\mu$、规范变换、环上的能级、$e^{+ikr}$、相移的正负）前后一致。
- **引用**：第 4.1 节的锚点都存在，说的是要用的那件事；第 4.2 节的行号、题号都对，全站指向这 13 节的 14 处链接没有漏。
- **选择题字母**：和甲稿合起来是 A25 B25 C26 D26 E26，和各节写的一致。
- **史实**：只凭已有知识，没有查到有把握是错的（第 9.1 节第 3、4 条是物理说法）。第 8 节第 3、4 条标得够；3.13 第 7 题的 1961 年、3.12 第 7 题汉福德多留的管子，我也有八九成把握。
- **没有核的**：各题的提示和解答（稿子只有答案）；新条目的英文名和简介（稿子没写）；旋转波近似误差的具体倍数，只核了量级。
