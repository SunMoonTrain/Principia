# 批次 36 · 量子场论：决定稿

2026-12-25 起草、核稿、定稿，待用户过目。这一步只定小节清单，不写正文。没有改 `content/`、plan.md、TODO.md、代码。

文中约定：

- 和批次 37（`batch-37-condensed-matter.md`，凝聚态物理）是一对。两边共用的工具写在这一份里，那边只引。
- `qm`、`tp`、`em`、`am`、`sr`、`gr`、`op`、`rep`、`an`、`ca`、`pde`、`la`、`dg` 是领域简称：量子力学、热学、电磁学、分析力学、狭义相对论、广义相对论、光学、群表示论、数学分析、复分析、偏微分方程、线性代数、微分几何。`cm` 是凝聚态物理。没写领域的小节是量子场论的。
- `小节 pN` 指第 N 题，`#锚点` 指锚点，`小节:行号` 指那一节的 `lesson.md`，`yaml:行号` 指 `problems.yaml`。
- 层级是页面上的「第 N 层」（根是第 1 层），用只读脚本试算，落盘时以构建为准。
- 主线每条后面标深浅：**【全】** 推全；**【思路】** 推到看得出为什么，细处不补；**【叙述】** 只说结论，正文写明「这里不推」。
- 题目点子前的字是难度档：易、中、难、思（思考题）。◇ 历史题，◆ 真情境。带数的答案用 node 算过，核稿的会话又独立算过一遍，定稿新添的数再算过一遍。
- 史实的来源标记：〔原〕打开原文读到的，〔搜〕只看到搜索结果的摘要，〔记〕自己记得、没有核到的。〔搜〕〔记〕写稿时都要再核。

---

## 批准和补充

等用户定的三件事，写在第 6 节：

1. **23 个小节 id**（写成以后撤不回）。推荐全要。
2. **从第二节起用自然单位 $\hbar=c=1$**。全站头一次。推荐用。
3. **要不要再加一节「黑洞会不会发光」**。推荐这一批不加。

用户答复（2026-12-25）：「照推荐全建」。23 个 id 全建，从第二节起用自然单位，「黑洞会不会发光」这一批不加。大纲当天落盘，全站 777 节，多余前置 0，已写小节层级不变。写作和抽象代数、群表示论同时进行。

写到后面几节时已经变了的（2026-12-25 记）：

- `quark-confinement` 已写完（6760 字、130 分钟，正好在上限，再添字要先删字）：锚点 `thm-field-ring`、`thm-gaussian-source`、`thm-decay-energy`、`thm-plaquette`、`def-lattice-gauge-field`、`def-wilson-loop`、`thm-loop-energy`、`def-confinement`（分两句：现实里见到的一句，没有会动的夸克时算得出来的一句）、`thm-z2-area-law`、`thm-strong-coupling`、`thm-rotating-string`。3.23 要改：开头「别的组重做，没有看到」漏了 2000 年的一滴和 1988 年的磁干扰；点子 1 的 $2\times10^{20}$ 是 1996 年的数，2002 年的上限小四十倍；点子 4「没有水」不成立，重氢还在；例 2 的 155 现在是 156.5±1.5。二维的正负模型在讲解里推全了，凝聚态要是讲拓扑序，引它和第 5 题。用掉了斯坦福的铌球和硅油、丘 1962 年的直线、韦格纳 1971 年的模型、转着的 Y 字弦、一样重的 u 和 d、拿全世界一年的能量拉一对夸克、哈格多恩的温度。
- `asymptotic-freedom` 已写完（5535 字、107 分钟）：锚点 `thm-vacuum-magnetism`、`thm-spin-running`（$\kappa=\frac{(-1)^{2S}}3\sum(1-12s^2)$）、`thm-qcd-running`、`def-asymptotic-freedom`、`def-qcd-scale`（前半的 $\Lambda$ 是开关的上限，后半才是强作用的尺度）。$\alpha_s$ 用 2026 年登出来的 0.1188(6)，细算的 $\Lambda$ 是 344±9 兆电子伏（三味）。鬼场在这里补了一句（只叙述）。3.21 要改：点子 1「觉得荒唐，归罪于理论有病」没有依据，原话只说极不合人意；点子 2 说 `gr.einstein-field-equations` 问过引力变弱，那道题早已换掉；点子 6「大约占一成」不对，1979 年扣掉碰巧的只占 4.6%。用掉了 16 味的世界、斯坦福的电子撞质子、甲醇、1965 年的 −7、TASSO 的第三股、狄拉克的大数、1992 年的胶微子、波利策和科尔曼的电话。
- `anomalous-moment` 已写完（5422 字上下、105 分钟）：锚点 `def-anomalous-magnetic-moment`、`thm-vertex-form`、`thm-feynman-parameters`、`thm-loop-integral`、`thm-schwinger-term`（费曼参数和威克转动在这里推全）。「反常磁矩」进了表，和 `chiral-anomaly` 的「反常」是两回事，正文写明了。3.20 三处要改：点子 3 施温格信里对的是 0.00118(3)，0.00119(5) 是 1948 年的平均；点子 1 旧实验的年份说法不一，正文称「旧实验」；点子 2 要算上核的磁矩也是用电子标定的，零头少一半。用掉了施温格的信、克兰、内夫和纳尔逊的氢氘、铯和铷、卡普勒斯和克罗尔、1968 年的重光子、2007 年的 α、μ 子三次对不上。
- `chiral-anomaly` 已写完（6389 字、123 分钟）：锚点 `def-chirality`、`thm-classical-chirality`、`thm-line-anomaly`、`thm-lowest-level`、`thm-chiral-anomaly`、`def-anomaly`、`thm-pion-width`、`thm-gauge-anomaly-free`、`thm-charge-quantization`。「手征」「反常」「弱同位旋」「弱超荷」进了表，后两个的定义在 `electroweak-theory` 的 `def-weak-charges`。$f_\pi$ 取 92.28 兆电子伏的约定。第 6 题证了格子上往左、往右的必定成对，`quark-confinement` 讲格点上放夸克时回指。3.18 四处要改：点子 1「寿命和今天一样」不对，快慢差六成多，一样的只是电荷那一份；点子 2 的人名是巴尔和维泽，不是贝尔；第 6 条要加「一代自己就平」的前提；第 7 条松开以后氢原子仍旧中性，带电的是中子和中微子。用掉了斯坦伯格的质子圈、3 和 4 和 5、被电荷撑开的宇宙、1977 年缺的一味夸克、看不看得见颜色、格子上没有中微子、π⁰ 本来不该衰变、物质会不会没掉、温伯格的《一个轻子的模型》、1985 年的两片箔。
- `flavor-mixing` 已写完（5780 字、112 分钟）：锚点 `thm-mixing-matrix`、`def-mixing-matrix`、`thm-phase-count`、`def-cp-violation`、`thm-cp-real`、`thm-two-paths`、`thm-neutrino-oscillation`、`thm-matter-potential`、`thm-solar-neutrinos`。「混合矩阵」「CP 破坏」进了表，「中微子振荡」没有。3.17 三处要改：「至少要有六种」说满了（只证了四种不够）；点子 3 的 ±10 是液氢靶的另一批；点子 5 卡比博是当假设提的。现状写到 2026 年底：谁最重、相位多大都没有定论。批次 39 的 `solar-neutrinos` 注意：戴维斯罐子里的 24 个、萨德伯里 2001 和 2002 年的数、低能剩 0.57 高能剩 0.31、$\sqrt2G_{\mathrm F}n_{\mathrm e}$ 都在这里用了。用掉了益川的澡盆、卡比博和氧 14、1964 年的 45 个和长程场的退路、死光了又活过来的 K、不一样的两束、第四种夸克和 ARGUS、NOvA 和 T2K 的破案题。
- `vacuum-polarization` 已写完（5537 字、107 分钟）：锚点 `def-vacuum-polarization`、`thm-vacuum-absorption`（$\operatorname{Im}\chi=\alpha_0R/3$）、`thm-subtracted-dispersion`、`def-charge-renormalization`、`thm-effective-charge`、`thm-uehling`、`thm-log-running`（写成 $\mu\frac{\dd\alpha}{\dd\mu}=\frac{2\alpha^2}{3\pi}\sum N_{\mathrm c}q^2$，只有自旋 $\frac12$ 的圈）、`def-running-coupling`。用的是介电的说法（$\chi$、$1+\chi$），没有用 $\Pi$。三种轻子一圈在 91.19 吉电子伏是 0.0314（稿子的 0.0315 连着更高阶），加强子 0.0276 得 1/128.9。外线的归一化和跨过点的圈在电荷上抵消（沃德，只叙述），留下一点磁矩许诺给 `anomalous-moment`；第 4 题说朗道「漏了什么」由 `asymptotic-freedom` 讲。用掉了爱丁顿的 136 和 137、帕斯特纳克、1949 年的兰姆、朗道的危机、OPAL 2005、阳光对撞、王力军的脉冲、TOPAZ、μ 子氢。
- `pair-annihilation` 已写完（5051 字、98 分钟）：锚点 `thm-crossing`、`thm-polarization-sum`、`thm-thomson`、`thm-klein-nishina`、`thm-slow-annihilation`、`thm-bound-annihilation`、`thm-two-photon-threshold`、`def-pair-production`。「交叉对称」「汤姆孙截面」「对产生」进了表。三重态先并成一个光子再变回来、把能级抬高一点，只说了一句；单态寿命的一圈修正只叙述过。3.13 点子 1 的第二个数离理论是 5.1 个标准差，不是 5.2；点子 3「铝里几乎看不见」不准，原表里铝多 5.4%。用掉了日冕的暗线、断层扫描、汤姆孙数电子、赵忠尧的吸收表、抽空盒子里的电子偶素、镭和金核、拉索的光子、瓦勒的提醒、银河系中心的错线、吴健雄和沙克诺夫。
- `electroweak-theory` 已写完（5607 字、108 分钟）：锚点 `def-fermi-constant`、`thm-fermi-cross-section`、`thm-heavy-exchange`、`def-weak-charges`（$Y=Q-T_3$，左手轻子 $-\frac12$、左手夸克 $+\frac16$，右手的写成右手场自己的荷；弱同位旋、弱超荷没有进表）、`thm-weak-boson-masses`、`def-weak-mixing-angle`（0.2312 是一种通行的定义，另一种 0.2315）、`thm-electroweak-couplings`、`thm-w-mass`、`thm-fermion-mass`、`def-standard-model`。3.16 三处要改：例 2 剩下的 0.5% 不能说主要来自顶夸克（用这三个输入时几乎抵消）；点子 4「太阳寿命短得多」不成立，只是胀大、中心变凉；点子 3 的事例，登出来的文章里是六个。许诺给别节：β 衰变的常数小不到 3%（`flavor-mixing`），那些 $Y$ 彼此牵得很紧（`chiral-anomaly`），1/128.9 的来历、这样的理论减不完（`vacuum-polarization`）。用掉了那张照片、美国那组人的反复、戴森的卡子、温伯格的 80、CDF 的 W、格拉肖的共振、UA1 的六个电子、斯坦福的左右之差、第四代夸克。
- `qed-processes` 已写完（5627 字、109 分钟）：锚点 `def-quantum-electrodynamics`、`thm-photon-line`、`thm-qed-rules`、`thm-qed-external-lines`、`thm-fermion-signs`（闭合圈的 −1 在这里，正文写明这一节用不到）、`thm-helicity-angle`、`thm-two-body-cross-section`（末态两个一样时积分除以 2）、`thm-gamma-traces`、`thm-muon-pair`（带质量的因子，给 `vacuum-polarization`）、`thm-point-cross-section`、`def-quark`、`thm-r-ratio`。「夸克」「量子电动力学」「颜色」进了表，颜色的定义在 `non-abelian-gauge-fields` 的 `def-color-charge`。3.12 点子 2 的两个数是里克特 1974 年会上的汇总，剑桥论文自己报的略小；点子 5「截面会少掉」不对，类时的 s 处偏离可多可少。第 7 题的 $\Gamma_{ee}$ 正比于碰面的机会是当已知，由 `pair-annihilation` 讲。例 2 提到 2025 年 μ 子磁矩的理论汇总，`anomalous-moment` 接着讲。用掉了第六种夸克的猜测、摆弄自旋、剑桥的两个点、横着的自旋、整数电荷、β 粒子弹回来、PLUTO 的 Υ、拉比的 μ 子。
- `spontaneous-symmetry-breaking` 已写完（5902 字、114 分钟）：锚点 `thm-valley-modes`、`thm-goldstone`（至少 n 种，条件里有「没有规范场」）、`def-goldstone-boson`、`thm-massive-photon`、`def-higgs-mechanism`、`def-higgs-boson`、`thm-mass-counting`（思路；$T^a$ 取反对称的实矩阵，和 `non-abelian-gauge-fields` 的厄米矩阵不同，写明了）。势能写 $\lambda(\phi^*\phi-\frac{v^2}2)^2$，$m_H=\sqrt{2\lambda}v$，$m_H$ 取 2026 年的 125.13（`decay-rates` 用 125.2，差在误差附近）。W、Z 的质量没有推；$v$ 怎样由 μ 子寿命定出，许诺给 `electroweak-theory`。3.15 点子 5 原来的答案不对：真空寿命两稿差 22 位，改的是指数前面的系数，不是顶夸克的质量。用掉了 1972 年的省钱模型、加压的铊铜晶体、26 倍的奇异夸克、真空墙、铁磁体少一种波、萨斯坎德的世界、希格斯的退稿、真空寿命。
- `feynman-diagrams` 已写完（5256 字、102 分钟）：锚点 `thm-handshakes`、`thm-vacuum-cancel`、`thm-wick`、`def-feynman-diagram`、`thm-feynman-rules`（点是 $-ig$）、`def-mandelstam`（$s$、$t$、$u$ 没有进表）、`thm-yukawa-limit`、`thm-identical-scattering`。有没有 $u$ 图，看点上换不换身份，不看两个粒子分不分得清。截面只在例 1 写了进出动量一样大的情形，一般的归 `qed-processes`。费米子的维克定理只说「每对调一次变号」，没有证，狄拉克场的传播子和外线由 `qed-processes` 写。圈图发散、外线上挂的圈、宽度藏在圈里，都许诺给 `vacuum-polarization`。第 5 题已证一个点的场论一定发散、误差最好约 $e^{-3/(2\lambda)}$，`anomalous-moment` 回指。用掉了斯洛特尼克、弗里定理、伯克利的中子打氢、莫特和查德威克、凯默和 π⁰、波科诺、斯蒂尔杰斯的减半、φ 介子。
- `non-abelian-gauge-fields` 已写完（6419 字、124 分钟）：锚点 `thm-dirac-lagrangian`、`thm-forced-field`、`def-gauge-principle`（也管协变导数）、`thm-maxwell-forced`、`thm-matrix-gauge`、`def-yang-mills-field`、`thm-field-strength`、`thm-yang-mills-equation`、`thm-vector-moment`（给 `asymptotic-freedom`：没有质量时只有自旋顺、逆磁场的两种算数，投影是 0 的那一支和约定的多余部分抵消，不要数成三种；最低一级 $E^2=-gB$ 是负的）、`def-color-charge`（色单态在这里）、`def-gluon`、`thm-color-swap`、`thm-one-gluon`。鬼场删掉了没有提，由 `asymptotic-freedom` 补一句（只叙述）。ρ 一串亲戚的四个质量（775、1318、1689、1967 兆电子伏）和「平方等距」在第 7 题（2）用掉了，`quark-confinement` 只问斜率和张力，回指这里。第 5 题证了成对的粒子弱作用的份数只能是 0 或 1，0.974 只说到「配对的伙伴是一个混合」；第 2 题用了 $W$ 的临界磁场；两个三夸克团之间这一份颜色力正好是 0，在第 4 题。用掉了泡利那一问、1955 年查重子数的推力、贾菲的六夸克团、普皮三角形、汇率换成矩阵的市场、樱井的 ρ、第九种胶子。
- `decay-rates` 已写完（5778 字、112 分钟）：锚点 `def-time-ordering`、`thm-dyson-series`、`def-s-matrix`、`def-invariant-amplitude`（不变振幅进了术语表）、`def-invariant-phase-space`、`thm-decay-rate`、`thm-two-body-rate`、`thm-helicity-suppression`、`thm-fifth-power`。符号：$\mel f{(\hat S-1)}i=i(2\pi)^4\delta^4\mathcal M$，作用写成能量 $\hat W=+g\int\cdots$，一次的 $\mathcal M=-g$，所以 `feynman-diagrams` 的点是 $-ig$；`propagators` 的源写 $+j\phi$，那边开头说一句。两体到两体的截面 $\sigma=\frac1{16\pi E^2}\frac{p_f}{p_i}|\mathcal M|^2$ 只在第 6 题，`qed-processes` 要在讲解里自己写；三体相空间在第 5 题。希格斯粒子到一对费米子的宽度在例 1，三份颜色没有数；五次方的系数 $\frac1{192\pi^3}$ 没有推。用掉了 π 介子变电子、北京谱仪的 τ 子、达利茨图和 τ-θ、π 的自旋、中子寿命、1976 年的道歉、PIONEER、萨金特。
- `dirac-field` 已写完（6141 字、119 分钟）：锚点 `thm-dirac-no-floor`、`def-dirac-field`、`thm-dirac-quanta`、`thm-pauli-from-field`、`def-dirac-continuum`（单粒子态乘 $\sqrt{2E_p}$）、`thm-spin-sums`（$u\bar u$ 之和是 $\gamma\cdot p+m$，$v\bar v$ 之和是 $\gamma\cdot p-m$）、`thm-dirac-microcausality`、`thm-scalar-wrong-statistics`、`thm-spin-statistics`（证了自旋 0 和 $\frac12$）、`def-charge-conjugation`、`thm-cpt`（只叙述）。没有写狄拉克场的拉格朗日密度，`decay-rates`、`non-abelian-gauge-fields` 用到时自己写。三重态放不出两个光子在例 2 由电荷共轭推出，`pair-annihilation` 直接引；朗道-杨的推理在第 5 题。马约拉纳条件、无中微子双 β 衰变在第 6 题。用掉了泡利的零点能、1975 年的两个光子、兰伯格和斯诺、活了几微秒的反质子、125 GeV 的自旋、三条让电子当玻色子的路、没有电子波的电台。
- `dirac-equation` 已写完（5487 字、106 分钟）：锚点 `thm-line-dirac`、`def-weyl-equation`、`def-dirac-equation`、`thm-dirac-squares`、`thm-dirac-plane-waves`、`thm-dirac-moment`、`thm-dirac-spin-orbit`、`def-dirac-sea`。负能解照动量 $\vb p$、时间因子 $e^{+iE_pt}$ 写，$\psi_L=\sqrt{E_p+\boldsymbol\sigma\cdot\vb p}\,\xi$，$\psi_R=-\sqrt{E_p-\boldsymbol\sigma\cdot\vb p}\,\xi$；`dirac-field` 换成反粒子的 $v(\vb p)$ 要把动量反号，开头交代一句。归一 $\bar uu=2m$。空位的电荷和质量在第 8 题（4）推过，只回指。第 4 题用了慢速的湮灭机会 $\pi\alpha^2(\frac\hbar{mc})^2c\,n$（自旋平均过），当已知，`pair-annihilation` 要推出它；第 6 题（4）用了两个光子背靠背。例 2 是磁场里最低的一级 $E^2=m^2+p_z^2$，`chiral-anomaly` 接。例 1 说了翻身和转圈的频率差就是零头，`anomalous-moment` 接着讲怎样量。
- `lamb-shift` 已写完（5174 字、100 分钟）：锚点 `thm-emission-absorption-shift`、`def-mass-renormalization`（质量重整化，进表）、`def-average-excitation-energy`、`thm-momentum-sum-rule`、`thm-bethe-formula`。贡献表里真空极化在 2s 上约 $-27$ 兆赫，反常磁矩在两级之差里约 $+68$ 兆赫（2s 约 $+51$，$2p_{1/2}$ 约 $-17$），`vacuum-polarization`、`anomalous-moment` 照着接。第 2 题说 μ 子氢「还有别的效应，比这一份大得多」，没说是哪一样、方向反过来，留给 `vacuum-polarization`。用掉了第 13 号脚注、魏斯科普夫和弗里、汤姆孙的电磁质量和气泡、铷的热光移动、狄拉克的不服、氦离子的预言。
- `path-integrals`（量子力学）已写完（5299 字、102 分钟）：锚点 `def-kernel`、`thm-short-step`、`def-path-integral`、`thm-free-kernel`、`thm-classical-limit`、`thm-quadratic-action`、`thm-oscillator-kernel`、`def-imaginary-time`、`thm-ring-of-beads`。珠子圈的弹簧随温度变，`quark-confinement` 推广到场时，格点上那个系数同样含着步长和 $\beta$，别写成「同一个经典系统」。用掉了三缝实验、碳 60 鼓出去多远、没有超流的液氢、费曼的动能、古依、中子干涉仪和 1983 年的加速、绕圈的路和任意子（`fractional-quantum-hall` 只引）。
- 群表示论 `lorentz-representations` 已写完，`dirac-equation` 的前置齐了：外尔旋量、狄拉克旋量、左右和 $(a,b)$ 的约定照它（见 `batch-34-lie-groups.md` 开头）；$\chi\HT\psi$ 不变在它第 2 题证过，质量项从那里接；$\frac12(1-\beta)$ 在第 3 题，`decay-rates` 可引；光子为什么只有两种偏振在第 8 题第（5）（6）问；第 7 题问过质量的两条来路、电子为什么不行，`dirac-field` 草案第 4 题（马约拉纳 1937）从「条件怎样写、还剩几种状态」问起。
- `propagators` 已写完（6008 字、116 分钟）：锚点 `thm-invariant-measure`、`thm-spacelike-decay`、`thm-microcausality`、`def-microcausality`、`def-propagator`、`thm-feynman-propagator`、`def-virtual-particle`、`thm-retarded-response`、`def-iepsilon`、`thm-static-source`、`thm-scalar-attraction`、`thm-vector-repulsion`。约定：$D(x)$ 是不编时的平均；$D_F$ 是编时的，$\frac{i}{p^2-m^2+i\varepsilon}$，$i$ 在分子上；$D_R=i[\hat\phi,\hat\phi]$（$t>0$）是推迟响应；度规 $(+,-,-,-)$；源的一项写 $+j\phi$，线的一头乘 $ig$，`feynman-diagrams` 的点要是 $-ig$，说明差在相互作用项的正负号。「编时」只在定义里说了一句，正式起名归 `decay-rates`；「虚粒子」只有锚点，后面当名词用就进表。它许诺：费米子的场在光锥外不对易、成对拼出的可观测量才对易，归 `dirac-field`；会动的电子躲不开「推自己」的那一份，归 `lamb-shift`；胶子没有质量、力却伸不远，归 `quark-confinement`；光子线和自旋 2 写明不证。用掉了换 π 介子谁先谁后、真空里的赌局、光子质量的两个上限、铅坠、费米的两个原子、巴斯和薛定谔、麦克斯韦停笔和标量引力、第五种力。
- `casimir-effect` 已写完（5500 字、106 分钟）：锚点 `thm-plate-modes`、`def-casimir-effect`、`thm-casimir`、`thm-sphere-plate`。三行小表的写法（减掉的是什么、谁量过它、剩下的和什么比）从这里起，`lamb-shift`、`vacuum-polarization`、`asymptotic-freedom` 用同一张。它说了「处处一样的抖动对原子没有力，却照样能把能级挪动，各级挪得不一样多」，指到 `lamb-shift`。1978 年范布洛克兰和奥弗贝克才是金属之间头一次明确量到。用掉了奥弗贝克的石英粉和玻尔的一句话、拉莫罗 1997 年的电压和 5%、福沃德的电池、泡利的月亮、博耶的磁性板和球壳、海上的船、贾菲的旋钮、阿基米德天平。
- `photon-field` 已写完（5983 字、116 分钟）：锚点 `def-photon-mode`、`thm-photon-oscillators`、`def-photon-quantum`、`thm-n-plus-one`、`thm-spontaneous-emission`、`def-coherent-state`、`thm-coherent-state`、`thm-classical-coincidence`、`thm-photon-coincidence`。电场算符写花体 $\hat{\boldsymbol{\mathcal E}}$，每个模式的场强尺子 $\sqrt{\frac{\omega}{2V}}$，国际单位是 $\sqrt{\frac{\hbar\omega}{2\varepsilon_0V}}$，电磁用 $\varepsilon_0=\mu_0=1$、$\alpha=\frac{e^2}{4\pi}$。它许诺：真空里电场平方的平均和零点能加起来是无穷大，「什么时候要紧」归 `casimir-effect`；原子放出一个光子再收回来，会把能级挪动一点，归 `lamb-shift`（那里要由 $-\vb d\cdot\boldsymbol{\mathcal E}$ 换成 $\vb p-q\vb A$，自己交代换法）。能斯特 1916 年给每个模式的是一整份 $\hbar\omega$，不是一半，`casimir-effect` 讲历史时别写错。用掉了 1979 年钠的高激发态和室温的墙、光子复印机、1986 年的 9 次、不用光子的光电效应、迪克的旁观者和 1996 年两个钡离子、泰勒的暗光、能斯特的零点辐射。
- `second-quantization` 已写完：锚点 `def-fock-space`、`def-annihilation-operator`、`def-creation-operator`、`thm-boson-ladder`、`thm-boson-commutators`、`def-fermion-ordering`、`thm-fermion-anticommutators`、`thm-one-body-operator`、`thm-two-body-operator`、`def-fermi-sea`、`def-fermi-sea-hole`（要求箱子首尾相接）、`thm-operator-basis-change`、`def-field-operator`、`thm-lattice-momentum`、`thm-hopping-energy`（跳动的能量记作 $J$）、`thm-field-equation`。它许诺：受激辐射的 $n+1$ 倍在 `photon-field`，振子升到第 $n$ 级就是 $n$ 个粒子在 `scalar-field-quantization`，电子自己的那一份怎样对付在 `lamb-shift`。第 7 题（4）用一个振子配方，看见「推自己」和「互相推」一起出来，`propagators` 接着讲时回指。
- `scalar-field-quantization` 已写完（6749 字，离上限只差 11 个字，别再往里加）：锚点 `thm-mode-quanta`、`def-scalar-field`、`def-quantum-field`、`thm-field-oscillators`、`thm-field-momentum`、`def-field-quantum`、`thm-quanta-bosons`、`thm-field-noether`、`def-conserved-current`、`def-complex-scalar`（转动约定 $\phi\to e^{-is}\phi$）、`thm-charge-counting`、`def-antiparticle`、`def-field-vacuum`、`def-continuum-normalization`（单粒子态乘了 $\sqrt{2E}$，$\langle0|\hat\phi|\vb p\rangle$ 正好是平面波）。「标量场」「真空」进了本领域术语表。它许诺：$\frac{\dd^3p}{2E}$ 不变的证明归 `propagators`；箱子的壁一挪零点能的差看得见归 `casimir-effect`；电子对调为什么变号、正反粒子寿命相等靠 CPT、电子也可以不用海归 `dirac-field`；0 份和 1 份各半的叠加（第 2 题 E 项）是相干态的引子，归 `photon-field`。用掉了反质子的两颗星、耶鲁的蓝宝石片、朗道和玻尔争一点上的场、约当 1926 的方差、反狄拉克论文、惠勒的电话、1997 年钠原子条纹。
- `klein-paradox` 已写完：锚点 `def-reduced-compton-wavelength`、`def-klein-gordon`、`thm-charge-flow`、`thm-klein-step`、`thm-pair-exponent`、`def-schwinger-field`、`def-natural-units`（怎样换单位在这里讲，后面只引）。场强写花体 $\mathcal E$，能量写 $E$。它把「漏到光锥外面」许诺给 `propagators`，第 8 题用了费曼 1986 年的演讲。用掉了玻尔的界线、u 夸克和粲夸克、伽莫夫的骷髅、达姆施塔特的正电子线、E144、漏看群速度的教科书。

我替用户定的小事，照推荐写进了正文，不同意直接改：标题、次序、分段、前置、每节分钟、哪道题放哪一节。这些写成以前都改得动。

---

## 0. 一页摘要

- **量子场论 21 节，2550 分钟，约 42.5 小时。** 另有 2 节共用工具接在量子力学后面，240 分钟，4 小时。合起来 23 节，46.5 小时，分 10 波写。
- 一条线走到底：**粒子是场的振动升了一级**。由它回答四个问题：粒子从哪里来，力从哪里来，算出无穷大怎么办，世上的几种力为什么是现在这个样子。

| 段 | 节 | 这一段讲什么 |
| --- | --- | --- |
| 入门（放在量子力学） | 1 | 许多一样的粒子怎样记账？两个光子为什么总从半透镜的同一边出来？ |
| 一　光子和真空 | 5 | 为什么非有场不可？原子怎样自己放光，两面镜子在真空里为什么相吸？ |
| 二　反粒子和力 | 3 | 反粒子、泡利不相容、相吸相斥，能不能从道理上推出来？ |
| 三　画图算碰撞 | 4 | 粒子怎样变成别的粒子，机会多大？光能不能变成物质？ |
| 四　质量和弱作用 | 5 | 质量从哪里来？为什么有三代？原子为什么正好不带电？ |
| 五　无穷大和强作用 | 5 | 圈图发散，凭什么还能和实验对到十二位？夸克为什么关得住？ |

- **最精彩的五个悬念：**
  1. 理论家都会算，算出来是无穷大。贝特坐一趟火车，下车时纸上有了一个数，和实验差不到 2%（`lamb-shift`）。
  2. 理论算错了七年，实验还和它「符合」（`anomalous-moment`）。
  3. 数两种事例的比，就数出夸克有三种颜色（`qed-processes`）。可是教科书上另一个有名的数法，2001 年被指出其实数不出来（`chiral-anomaly`）。
  4. 实验室里只见过三种夸克的时候，两个人凭一道数数题说：至少有六种（`flavor-mixing`）。
  5. 1977 年，斯坦福的一颗铌球上量到了 0.337 个电子电荷。找到夸克了吗（`quark-confinement`）？
- **两条走法。** 学完入门、段一的头两节和段二，路就分开。想早点看到希格斯粒子的，直接走段四：希格斯那一节前面只要新学 7 节，外加凝聚态的 `landau-theory`。想看十二位数怎样对上的，读完段一、段三，走段五。从头顺着读也行，次序已经排好，不用往前跳。
- **试算**：从第 35 层到第 47 层，全站最深从第 40 层变成第 47 层。已写的小节层级一节不变。多余前置 0，环 0，重名 0，没有一节估过 130 分钟。

---

## 1. 写哪几节

### 1.1 总表

| # | 小节 id 末段 | 标题 | 层 | 分钟 | 波 | 新概念 |
| --- | --- | --- | --- | --- | --- | --- |
| | **入门** | | | | | |
| A | `qm.second-quantization` | 产生与湮灭算符 | 38 | 115 | 1 | 产生、湮灭算符；场算符 |
| | **一　光子和真空** | | | | | |
| 1 | `klein-paradox` | 克莱因佯谬：一个粒子不够用 | 35 | 110 | 1 | 临界电场；自然单位 |
| 2 | `scalar-field-quantization` | 标量场的量子化 | 39 | 125 | 2 | 场的量子；场的守恒流 |
| 3 | `photon-field` | 光子场和自发辐射 | 40 | 125 | 3 | 光子场；相干态 |
| 4 | `casimir-effect` | 真空的能量和卡西米尔力 | 41 | 100 | 4 | 卡西米尔力 |
| 5 | `lamb-shift` | 兰姆移位：第一次对付无穷大 | 41 | 115 | 4 | 质量重整化 |
| | **二　反粒子和力** | | | | | |
| 6 | `propagators` | 传播子、因果和力 | 40 | 120 | 3 | 传播子；微观因果 |
| 7 | `dirac-equation` | 狄拉克方程 | 39 | 130 | 2 | 狄拉克方程；负能解 |
| 8 | `dirac-field` | 狄拉克场：反粒子和自旋统计 | 41 | 115 | 4 | 反对易的场；CPT |
| | **三　画图算碰撞** | | | | | |
| 9 | `decay-rates` | 相互作用和衰变率 | 42 | 130 | 5 | 编时级数；不变相空间 |
| 10 | `feynman-diagrams` | 维克定理和费曼图 | 43 | 130 | 6 | 维克定理；费曼图 |
| 11 | `qed-processes` | 量子电动力学的树图 | 44 | 120 | 7 | 量子电动力学的规则；颜色的个数 |
| 12 | `pair-annihilation` | 湮灭、造对和康普顿散射 | 45 | 110 | 8 | （用规则）；同一张图转个身 |
| | **四　质量和弱作用** | | | | | |
| 13 | `non-abelian-gauge-fields` | 规范原理和杨-米尔斯场 | 42 | 125 | 5 | 规范原理；杨-米尔斯场 |
| 14 | `spontaneous-symmetry-breaking` | 自发对称破缺和希格斯机制 | 43 | 120 | 6 | 戈德斯通粒子；希格斯机制 |
| 15 | `electroweak-theory` | 弱作用和标准模型 | 44 | 130 | 7 | 混合角；（标准模型的表） |
| 16 | `flavor-mixing` | 三代的混合：CP 破坏和中微子 | 45 | 125 | 8 | 混合矩阵 |
| 17 | `chiral-anomaly` | 手征反常 | 45 | 115 | 8 | 反常 |
| | **五　无穷大和强作用** | | | | | |
| 18 | `vacuum-polarization` | 圈图、重整化和跑动的电荷 | 45 | 130 | 8 | 电荷重整化；跑动的耦合 |
| 19 | `anomalous-moment` | 反常磁矩 | 46 | 125 | 9 | 顶角的圈 |
| 20 | `asymptotic-freedom` | 渐近自由 | 46 | 125 | 9 | 反屏蔽；强作用的尺度 |
| B | `qm.path-integrals` | 路径积分 | 36 | 125 | 1 | 路径积分；虚时间 |
| 21 | `quark-confinement` | 格点上的场和夸克禁闭 | 47 | 125 | 10 | 格点规范场；威尔逊圈 |

- 分钟照物理的尺子估（全节汉字 ÷ 52）。对照：量子力学、热学后半已写成的节，多在 100 到 130。标 130 的 5 节是真会顶到上限的，退路写在各节的「篇幅」一行。
- **`qm.path-integrals` 学完量子力学随时可读。** 它在 `quark-confinement` 以前一次也用不到，所以排在那一节前面，别让人以为非先读它不可。入门只有 `second-quantization` 是必读的。

### 1.2 波次

同一波的节互不为前置，别互相引。

| 波 | 节 | 分钟 |
| --- | --- | --- |
| 1 | `second-quantization`、`path-integrals`、`klein-paradox` | 350 |
| 2 | `scalar-field-quantization`、`dirac-equation` | 255 |
| 3 | `photon-field`、`propagators` | 245 |
| 4 | `casimir-effect`、`lamb-shift`、`dirac-field` | 330 |
| 5 | `decay-rates`、`non-abelian-gauge-fields` | 255 |
| 6 | `feynman-diagrams`、`spontaneous-symmetry-breaking` | 250 |
| 7 | `qed-processes`、`electroweak-theory` | 250 |
| 8 | `pair-annihilation`、`flavor-mixing`、`chiral-anomaly`、`vacuum-polarization` | 480 |
| 9 | `anomalous-moment`、`asymptotic-freedom` | 250 |
| 10 | `quark-confinement` | 125 |

等别处的两件：第 2 波的 `dirac-equation` 等群表示论的 `lorentz-representations`（批次 34 第 10 波，还是大纲）。第 6 波的 `spontaneous-symmetry-breaking` 等凝聚态的 `landau-theory`（那边第 1 波，不要量子力学）。

### 1.3 取舍的理由

- **不单设「经典场和诺特定理」。** 开头就遇上一整节没有实验的拉格朗日量，读者会走掉，而且大半是引。拆成两处用：场的守恒流归 `scalar-field-quantization`，规范原理归 `non-abelian-gauge-fields`。
- **兰姆移位单独成节，放在圈图以前。** 它只要非相对论的原子加量子化的光场。「减去自由电子的同一份，剩下的是有限的」这个想法，在这里第一次见，比在四维积分里见清楚得多。
- **相互作用拆成四节**：衰变率（一级）、费曼图（二级）、量子电动力学的规则和 μ 子对、外线是光子的那些过程。核稿估原来的 `qed-processes` 要 170 分钟，所以拆出 `pair-annihilation`。最好的几道题（电子偶素、光变物质、赵忠尧）全在后一节。
- **希格斯提前。** 规范原理只要狄拉克场和协变的麦克斯韦方程，不要迹，不要截面。原稿把它排在 `qed-processes` 后面，非先学完 11 节新课不可。放宽以后只要 7 节，从第 46 层提到第 43 层。
- **圈图用「吸收定折射」的办法讲**，不从四维积分开始。真空的「吸收」就是光子变成正负粒子对，那是树图刚算完的。实部由柯西积分公式得到。
- **渐近自由用「真空是磁介质」的办法讲**（尼尔森 1981〔记〕）。照这条路 $\frac{11}3$ 能推全。用费曼图推要鬼场和十来张图，推不全。
- **场的路径积分不单设一节**，归 `quark-confinement`：耦合大到图不管用时，才需要它。
- **CP 破坏和中微子合成一节**：两件事是同一个矩阵的数数题。
- **手征反常留着。** 靠最低朗道能级能推全，回报最大：原子为什么不带电。

### 1.4 共用工具放哪里

照核稿意见定。

| 工具 | 放哪里 | 理由 |
| --- | --- | --- |
| 产生、湮灭算符 | `qm.second-quantization`，一节 | 只要全同粒子，不要相对论。凝聚态从 `mott-insulators` 起就用，那边直接列前置。那边点名要的四件（两类关系、单体两体算符、格点和动量互换、费米海）都写进主线 |
| 路径积分 | `qm.path-integrals`，一节 | 单个粒子的，含虚时间和配分函数。凝聚态一处也不用。场的那一半归 `quark-confinement` |
| 格林函数 | 不单设 | 静态的 `pde.greens-functions` 有了。非相对论的核在 `path-integrals`，相对论的传播子在 `propagators`。许多粒子的那一整套两边都不讲 |
| 戴森级数、编时乘积 | `decay-rates` | 接 `qm.time-dependent-perturbation#def-interaction-picture` |
| 线性响应、克拉默斯-克勒尼希 | 两边都不单设 | 只有 `vacuum-polarization` 用到一条，它自己证减一次的那条。以后要开，叫 `linear-response` |
| 序参量、自发对称破缺 | 凝聚态 `landau-theory` 下定义 | `spontaneous-symmetry-breaking` 列它为前置，不再从双谷讲起 |
| 重整化群、不动点 | 凝聚态 `real-space-renormalization` 下定义 | 这里只定义「跑动的耦合」，旁白提一句那边的名字 |
| 相干态 | `photon-field` | 凝聚态不用它 |
| 相对论的朗道能级 | `dirac-equation` 例 2，只推一次 | `chiral-anomaly`、`asymptotic-freedom` 引它，凝聚态讲石墨烯时也引它（当已知给出） |

---

## 2. 大纲

### 2.1 新建的 id（等用户点头，写成以后撤不回）

- 新领域 `physics.quantum-field-theory`「量子场论」。这个 id 是批次 0 就定好的。`proofPolicy` 取 `sketch`，和别的物理领域一样。
- 领域里 21 节，加上 `physics.quantum-mechanics` 里 2 节。全站没有同名的 id。

### 2.2 goal 和前置

| 节 | goal | 直接前置 |
| --- | --- | --- |
| `qm.second-quantization` | 会用产生、湮灭算符改写许多全同粒子的状态和能量，由对易、反对易关系得出玻色子扎堆、费米子互斥，并算出两个粒子撞上半透镜的结果。 | qm `identical-particles`、`heisenberg-picture` |
| `qm.path-integrals` | 会把传播子写成对一切路径的求和，由它推出薛定谔方程和经典极限，并把虚时间的路径积分认作配分函数。 | qm `heisenberg-picture`、`wkb-approximation`；am `hamiltons-principle`；ca `jordan-lemma`；tp `boltzmann-distribution` |
| `klein-paradox` | 会说明把粒子关进康普顿波长以内、或台阶高过两份静能时，为什么不能再只讲一个粒子，会算没有自旋的粒子在高台阶上的反射，并会用自然单位换算。 | qm `wkb-approximation`；sr `relativistic-collisions` |
| `scalar-field-quantization` | 会把标量场拆成一个个振子，说明粒子就是振子升了一级，并由复场的守恒流认出反粒子。 | `klein-paradox`；qm `second-quantization`；am `field-lagrangian`、`noether-theorem`、`small-oscillations` |
| `photon-field` | 会把电磁场量子化，算出原子放光的速率正比于光子数加一，由此得到自发辐射的寿命，并说出哪些实验真的非有光子不可。 | `scalar-field-quantization`；qm `radiative-transitions` |
| `casimir-effect` | 会由两块板之间的零点能算出卡西米尔力，说明实验怎样量、量得多准，并说清真空的能量哪些看得见、哪些还没有人懂。 | `photon-field`；an `euler-maclaurin` |
| `lamb-shift` | 会用二阶微扰算原子放出又收回光子带来的能级移动，说明减去自由电子的同一份以后为什么剩下有限的数，并估出兰姆移位。 | `photon-field`；qm `fine-structure`、`aharonov-bohm` |
| `propagators` | 会算标量场的传播子，说明光锥外的关联为什么传不了信号，并由交换粒子推出同号的电荷相斥、同号的标量源相吸。 | `scalar-field-quantization`；qm `born-approximation`；sr `covariant-maxwell`；ca `jordan-lemma` |
| `dirac-equation` | 会用质量把左手、右手旋量连成狄拉克方程，由它推出磁矩的 2 倍和自旋-轨道耦合，并说明负能的解为什么丢不掉。 | `klein-paradox`；rep `lorentz-representations`；qm `fine-structure`、`aharonov-bohm`、`identical-particles` |
| `dirac-field` | 会把狄拉克场量子化，说明为什么只能用反对易关系，得出反粒子和泡利不相容原理，并说出自旋统计定理和 CPT 定理的内容。 | `dirac-equation`、`propagators` |
| `decay-rates` | 会把演化写成编时的级数，用相对论不变的相空间算衰变率，并由此说明带电 π 介子为什么几乎不变成电子。 | `dirac-field`；qm `fermi-golden-rule` |
| `feynman-diagrams` | 会用两两配对算真空里场的乘积，由此写出费曼图的规则，并算两个粒子交换第三个粒子的散射。 | `decay-rates` |
| `qed-processes` | 会读出量子电动力学的规则，用迹算正负电子变成 μ 子对的截面，并由此数出夸克有几种颜色。 | `feynman-diagrams`、`photon-field` |
| `pair-annihilation` | 会把同一张树图转个身，算光子撞电子的截面、正负电子湮灭的快慢和电子偶素的寿命，并说明光在什么条件下能变成一对电子。 | `qed-processes`；qm `compton-scattering` |
| `non-abelian-gauge-fields` | 会由「各处的相位可以各自改」推出电磁场，把相位换成矩阵得到杨-米尔斯场，并说明胶子为什么自己带颜色。 | `dirac-field` |
| `spontaneous-symmetry-breaking` | 会数出连续对称破缺以后有几种没有质量的粒子，并说明规范场怎样把它们吃掉、自己变重。 | `non-abelian-gauge-fields`；cm `landau-theory` |
| `electroweak-theory` | 会说明费米的理论在哪个能量垮掉，由混合角算出 W、Z 的质量，并读懂标准模型的粒子表。 | `spontaneous-symmetry-breaking`、`decay-rates`；qm `partial-waves` |
| `flavor-mixing` | 会数出混合矩阵里去不掉的相位，说明为什么至少要三代才有 CP 破坏，并用三种中微子的混合解释太阳中微子的缺失。 | `electroweak-theory` |
| `chiral-anomaly` | 会用最低朗道能级算出左手、右手粒子数怎样被电磁场改变，说明规范理论为什么不许有反常，并由此解释原子为什么正好不带电。 | `electroweak-theory` |
| `vacuum-polarization` | 会由正负粒子对的产生率算出真空极化，用一次测量把无穷大换掉，并说明电荷为什么随距离变。 | `qed-processes`、`lamb-shift`；ca `cauchy-principal-value`；em `dispersion` |
| `anomalous-moment` | 会算出电子磁矩的第一级修正，说明高阶怎样排、实验怎样对，并讲清 μ 子那场二十年的争论现在到了哪里。 | `vacuum-polarization` |
| `asymptotic-freedom` | 会把真空当作磁介质算出耦合随能量变的快慢，说明自旋 1 的粒子为什么使耦合变弱，并由一个测得的耦合算出强作用的尺度。 | `non-abelian-gauge-fields`、`vacuum-polarization`；an `euler-maclaurin` |
| `quark-confinement` | 会把场的路径积分放到格点上，用强耦合展开算出威尔逊圈的面积律，并说明质子的质量是怎样算出来的。 | `asymptotic-freedom`；qm `path-integrals`；tp `ising-model` |

### 2.3 试算结果

清单在 `ph/qft.json`，和 `ph/cmp.json` 合起来跑 `graph.mjs`：

- 层级见 1.1 的表。
- **多余前置：无。环：无。id 重名、前置不存在：无。没有超过 130 分钟的。**
- 两份合起来 46 节，5574 分钟，约 93 小时：量子场论 21 节，凝聚态 23 节，共用 2 节。全站 730 节变 776 节，最深由第 40 层变第 47 层，最深的一节是 `quark-confinement`。
- 已写小节的层级一节不变。
- 两份互相列为前置的有两样：这一份的 `spontaneous-symmetry-breaking` 挂那边的 `landau-theory`；那边挂这一份的 `qm.second-quantization`。
- 没有后续的新节 6 个：`casimir-effect`、`pair-annihilation`、`flavor-mixing`、`chiral-anomaly`、`anomalous-moment`、`quark-confinement`。要删节，只能从这里删。

### 2.4 照新前置，哪些东西不在链上了

前置放宽是有代价的。下面这些只能当旁白，或者把要用的一句写进正文、题面，标明「当已知」和出处，不能拿来推理。用脚本逐个查过。

| 节 | 不在链上、容易以为学过的 | 怎样办 |
| --- | --- | --- |
| `qm.path-integrals` | `qm.identical-particles`、`qm.aharonov-bohm`、`pde.heat-kernel` | 例 2、点子 4 写明「一样的玻色子，圈可以首尾换接，当已知」。另两处是旁白 |
| `klein-paradox` | `qm.compton-scattering`、`qm.fine-structure` | $\bar\lambda$ 自己写；重核的准确能级是旁白 |
| `scalar-field-quantization` | `tp.boltzmann-distribution`、`tp.quantum-statistics` | 「热平衡时平均有几份」的式子当已知 |
| `photon-field` | `tp.quantum-statistics`、`op.lasers`、`op.coherence` | 旁白 |
| `propagators` | `qm.perturbation-theory`、`ode.convolution-impulse` | 主线第 5 条用配方，不用二阶微扰；带阻尼的振子自己解 |
| `dirac-field` | `qm.atoms` | 点子 2 只回指 |
| `decay-rates` | `qm.symmetries`、`photon-field` | 宇称不守恒当已知 |
| `non-abelian-gauge-fields` | `qed-processes`、`decay-rates` | 不用截面。三股喷注的题搬走了 |
| **`electroweak-theory`** | **`vacuum-polarization`**、`qed-processes`、`photon-field` | 主线第 6 条要 $91\,\mathrm{GeV}$ 处的 $\alpha\approx\frac1{128.9}$。它是量得出来的数，**当已知给出**，来历链到 `vacuum-polarization`，写明「这里不推」 |
| `chiral-anomaly` | `qed-processes` | 「颜色有三种」当已知，数法只回指 |
| `asymptotic-freedom` | `tp.fermi-gas`、`tp.paramagnetism` | 旁白 |

---

## 3. 每节的内容安排

### 3.0 各节共用

- **一个故事一节里只用一次。** 最好的那个故事先派给一处。开头只用它提问，不给数。例题和题目分两个题材。题目不问主线推全的那一条，也不问例题算过的数。
- **每节都落到「量到的数」**：量到多少，和算的差多少，为什么信它。数已经派给题目的，正文只说量了什么。
- **减掉无穷大用同一个格式。** 减以前先写三行：减掉的是什么，谁量过它，剩下的和什么比。`casimir-effect`、`lamb-shift`、`vacuum-polarization`、`asymptotic-freedom` 四节照同一张小表写，读者第二次就不慌了。
- **同一个指数，互相指一句。** `klein-paradox` 的 $e^{-\pi E_{\mathrm c}/E}$、`asymptotic-freedom` 的 $e^{-2\pi/b_0\alpha_s}$、凝聚态 `bcs-theory` 的那个指数，都是「很弱，却一阶一阶算永远算不出来」。
- **开头不要全是「某年某人」。** 23 个开头里，第一句就是年份的只留 7 个。`scalar-field-quantization`、`propagators`、`pair-annihilation`、`spontaneous-symmetry-breaking`、`asymptotic-freedom` 都换成先看见一样东西。
- 每节的点子有 5 到 6 个，其中历史题至少 3 个。写稿时补足 8 道，凑成 2 易、2 中、2 难、2 思。易题、中等题要网页能判。

---

### 入门　许多一样的粒子怎样记账？

### 3.1 `qm.second-quantization` 产生与湮灭算符（第 38 层，115 分钟）

- **开头的问题**：两个一样的光子，从两边同时撞上一块半透镜。各走各的，该有一半机会从不同的两边出来。1987 年洪、区、曼德尔一量，几乎一次也没有。换成电子，却正好反过来。
- **讲解主线**：
  1. 不问「哪个粒子在哪里」，只问「每个状态有几个」。占据数定下状态，引 `qm.identical-particles#thm-occupation-numbers`。
  2. 玻色子的 $\hat a_j^\dagger$、$\hat a_j$。系数 $\sqrt{n+1}$、$\sqrt n$ 由对称化的归一化得出（`qm.identical-particles` p5），和振子的升降系数正好一样。得 $[\hat a_i,\hat a_j^\dagger]=\delta_{ij}$。**【全】**
  3. 费米子的 $\hat c_j^\dagger$：给状态排个次序，前面每占一个就乘 $-1$。得反对易关系，$(\hat c^\dagger)^2=0$ 就是泡利不相容。**【全】** 为什么要那串正负号，见点子 2。
  4. **费米海**：把最低的 $N$ 个状态一个个填上，写成一串 $\hat c_{\vb k\sigma}^\dagger$ 作用在真空上，带自旋下标。从海里拿走一个，就是一个空穴。**【全】** 凝聚态从头到尾靠这一条。
  5. 换一组单粒子状态，关系式的样子不变。**【全】** 两个用处。一是取位置的状态，得场算符 $\hat\psi(\vb r)$ 和密度 $\hat\psi^\dagger\hat\psi$。二是格点和动量互换：$N$ 个格点，${\hat c_{\vb k}=\frac1{\sqrt N}\sum_{\vb R} e^{-i\vb k\cdot\vb R}\hat c_{\vb R}}$，跳动的能量变成对角。
  6. 单体的能量 $\sum h_{ij}\hat a_i^\dagger\hat a_j$，两体的作用 $\frac12\sum U_{ijkl}\hat a_i^\dagger\hat a_j^\dagger\hat a_l\hat a_k$。用场算符核对它和 $\sum_{i<j}U(\vb r_i-\vb r_j)$ 相同。**【全】**
  7. 海森伯绘景里 $\hat\psi$ 满足的方程，长得和薛定谔方程一个样。「二次量子化」的名字由此来。它没有量子化两遍，只是换了记账的办法。**【全】**
  8. 好处：粒子数可以变。能量里可以单独出现一个 $\hat a^\dagger$。光、声子、场都等着这一步。
- **例题**：例 1 半透镜，${\hat a^\dagger\hat b^\dagger\to\frac12(\hat c^{\dagger2}-\hat d^{\dagger2})}$，换成费米子得 $\hat c^\dagger\hat d^\dagger$。对上三个实验：光子（1987）、氦-4 原子（2015）、电子（2013）。例 2 四个格子围成一圈，粒子能跳来跳去，用第 5 条变成对角，玻色和费米各填一遍。
- **量到的数**：同时到达两边的次数降到接近 0。
- **题目点子**：
  1. ◇（中）**一个电子会不会推自己？** 1927 年约当和克莱因发现，把相互作用写成 $\frac12\iint U\hat\rho\hat\rho$，一个电子也会和自己作用；把算符的次序调一下，这一份就没有了〔记〕。求两种写法差多少。答：差 $\frac12U(0)\hat N$。只有一个粒子时，次序调好的那种给 0。
  2. ◇（难）**只许一个格子最多放一个，够不够？** 有人想省掉约当和维格纳 1928 年那串正负号：同一个格子的 $\hat b^{\dagger2}=0$，不同格子的照样对易。错在哪里？答：换一组状态，${\bigl(\frac{\hat b_1^\dagger+\hat b_2^\dagger}{\sqrt2}\bigr)^2=\hat b_1^\dagger\hat b_2^\dagger\ne0}$，两个粒子进了同一个状态。不相容原理要对每一组状态都成立，非反对易不可。
  3. ◆（中）**三个光子、三进三出。** 每个入口进一个，出口处每条路的振幅大小都是 $\frac1{\sqrt3}$，相位按 $e^{2\pi ijk/3}$ 排。哪种结果永远看不到？答：「两个在一处、一个在另一处」一次也没有。三处各一个的机会是 $\frac13$，三个全挤在某一处的机会各 $\frac29$。算法：对 6 种走法求和。
  4. ◇（思）**「九章」凭什么难算？** 2020 年「九章」一次最多数到 76 个光子〔搜〕。玻色子的振幅是不带正负号的行列式（积和式），已知最好的算法约要 $n2^n$ 步；费米子的带正负号，约 $n^3$ 步。（1）$n=76$ 时各多少？答：$5.7\times10^{24}$ 对 $4.4\times10^5$。（2）把一行加到另一行，行列式不变，积和式变不变？消元法凭的就是这一条。差一串正负号，难易天差地别。（「九章」用的是压缩光，准确的说法写稿时说明。）
  5. ◇（易）洪、区、曼德尔当年的题目不是「光子扎堆」，而是「量两个光子相隔不到一皮秒的时间」〔搜，论文题目〕。探测器比这慢上千倍，怎样量？答：慢慢挪动一面镜子，看同时到的次数在哪里掉下去。挪 $1\,\mu\mathrm m$ 就是 $3.3\,\mathrm{fs}$。
- **篇幅**：不紧。第 4、5 条是照凝聚态的要求加的，例 2 并了原来的「两个格子」，分钟不变。

---

### 段一　光子和真空：为什么非有场不可？

### 3.2 `klein-paradox` 克莱因佯谬：一个粒子不够用（第 35 层，110 分钟）

- **开头的问题**：一堵墙，加高，电子过不去。再加高，还是过不去。1929 年克莱因拿刚出炉的狄拉克方程一算：高过约一百万电子伏以后，电子又过去了，墙再高也拦不住。
- 开头以后马上交代一句：自旋先不管，拿没有自旋的粒子算。两种粒子的结论在第 4 条并排给出。
- **讲解主线**：
  1. **先挤。** 把粒子关进 ${\bar\lambda=\frac\hbar{mc}=386\,\mathrm{fm}}$ 以内，能量不确定到够造一对（引 `qm.uncertainty-wave-packets#thm-confinement-energy` 的想法，相对论的写法自己估）。所以「一个粒子的位置」只准到 $\bar\lambda$。**【思路】** 读者十分钟就拿到「一个粒子不够用」。
  2. 能量的两个根 ${E=\pm\sqrt{p^2c^2+m^2c^4}}$。只引 `qm.schrodinger-equation` p7：$|\psi|^2$ 不守恒，$Q$ 会变负。这里补的是：负的那支丢不掉。
  3. **再撞墙。** 用克莱因-戈尔登方程算台阶的反射。**【全】** 分三段：低的过得去，中间一段全反射，高过 ${E+mc^2}$ 又过得去。中间那扇窗只有 $2mc^2$ 宽。该取哪个波，看群速度朝哪边。取对以后，反射回来的比射进去的还多，多出来的和墙里反着走的一份正好配对。**【全】**
  4. 两行小表：没有自旋的，反射率大于 1；电子，反射率小于 1。两种都是成对产生。电子那一行 **【叙述】**，推导在 `dirac-equation` 点子 5。
  5. **墙要多陡。** 换成匀强电场，能隙是一段斜的势垒，用 WKB：每次尝试的机会约 ${\exp\Bigl(-\frac{\pi E_{\mathrm c}}{E}\Bigr)}$，${E_{\mathrm c}=\frac{m^2c^3}{e\hbar}=1.3\times10^{18}\,\mathrm{V/m}}$。**【全】**（只算指数）
  6. **最后说漏出光锥。** 只留正能，粒子会漏到光锥外面，振幅约按 $e^{-r/\bar\lambda}$ 掉。**【叙述】**，要挪积分的路线，`propagators` 第 1 条补上。
  7. 结论：要找一个能装 0 个、1 个、2 个……粒子的东西。那就是场。
  8. 自然单位怎样换，三个数、三个小例子（见第 5 节）。
- **例题**：例 1 台阶高 $V$，画出反射率随 $V$ 的变化。例 2 点电荷 $Z$ 边上的电子，只估：${E=\sqrt{p^2+m^2}-\frac{Z\alpha}r}$，$p\sim\frac1r$，$Z\alpha>1$ 时没有底。写明这是估，准确的门槛看方程（没有自旋的在 $\frac12$ 就坏，狄拉克的在 1）。
- **量到的数**：静止的真空还没有被电场撕开过，最强的激光也只到临界电场的千分之一上下。1997 年斯坦福的 E144 让激光迎头撞高速的电子，第一次数到了正电子（数归点子 4）。
- **题目点子**：
  1. ◇（难）**达姆施塔特的正电子线。** 1980 年代，两个组让铀和锔擦身而过，正电子的能谱上冒出 $300$ 到 $400\,\mathrm{keV}$ 的窄线。有人猜：真空真的裂开了。后来在总电荷不够大的铅对铅里也看到了线。这说明什么？有人改猜一种质量约 $1.8\,\mathrm{MeV}$ 的新粒子。要用正电子打静止的电子去造它，动能要多大？答：$2.25\,\mathrm{MeV}$（按 $1.83\,\mathrm{MeV}$ 算）。查了没有。各组重做都没有看到那些线，来历没有定论，有人提过原子核的内转换〔搜〕。
  2. ◇（中）**核里的电子关得住吗？** 发现中子以前，铋核被当成 209 个质子加 126 个电子〔搜，伽莫夫 1934〕。要把 $40\,\mathrm{MeV}$ 的电子关在核里，墙得多高？答：只有 $39.5$ 到 $40.5\,\mathrm{MeV}$ 这一小段。矮了翻过去，高了又穿过去。
  3. ◇（易）**1931 年，玻尔猜对了。** 他猜：墙的坡要是比康普顿波长宽得多，怪事就没有了。索特算出确实如此〔记〕。电场是临界值的 $1\%$ 时，指数是多少？答：$e^{-314}$，约 $10^{-136}$。
  4. ◇（难）**1997 年真的点着了一点点。** 激光自己的电场只有临界的四十多万分之一。它撞的是 $46.6\,\mathrm{GeV}$ 的电子，绿光光子 $2.35\,\mathrm{eV}$，数到 $106\pm14$ 个正电子〔搜〕。先把一个光子撞成高能的，最多多少？再要几个绿光光子才凑得出一对？答：$29\,\mathrm{GeV}$；至少 4 个，连头一个共 5 个。追问：量到正电子数随光强的 $5.1\pm0.2$ 次方变〔搜，二手综述引的拟合〕，对得上吗？在电子看来，电场涨到临界的四成。
  5. ◆（思）**超光速的那一点点。** 单粒子理论里，电子出现在光锥外 $1\,\text{Å}$ 处的振幅约多大？答：约 $10^{-112}$。小成这样，为什么还是不能容忍？接 `propagators`。
- **篇幅**：不紧。

### 3.3 `scalar-field-quantization` 标量场的量子化（第 39 层，125 分钟）

- **开头的问题**：一片小薄片，每秒抖六十亿次。2010 年，圣塔芭芭拉的人把它冷到几乎一动不动，然后往里放了**一份**振动，不多不少。一片由亿万个原子做成的东西，怎么能「只多抖一份」？
- **讲解主线**：
  1. 粘在海绵上的弦（`am.field-lagrangian` 例 1）切成 $N$ 个球，照简正坐标拆开，每个模式一个量子的振子。能级 $\sum\hbar\omega_k(n_k+\frac12)$。**【全】** 开头的问题就在这里回答。先拿两个弱耦合的振子做：一份能量来回跳，就是粒子在两个格子间搬家。
  2. **停一页：$\hat\phi(\vb x)$ 不是波函数。** 一张两栏的小表。$\psi(x)$ 里的 $x$ 是粒子的位置，是量出来的。$\hat\phi(x)$ 里的 $x$ 只是第几个球的编号，量出来的是那个球离开多远。接着问：第 7 个球的波函数长什么样？
  3. 连成场：$\mathcal L=\frac12(\partial\phi)^2-\frac12m^2\phi^2$，$[\hat\phi(\vb x),\hat\pi(\vb y)]=i\delta^3$，模式展开，$\hat H=\sum\omega_k(\hat a_k^\dagger\hat a_k+\frac12)$。**【全】** 海绵的硬度就是质量。从 $N$ 个球到连续的场，画图，多停一页。
  4. 动量算符：每份带 $\vb k$。能量和动量合 $E^2=p^2+m^2$。所以升一级就是多一个质量 $m$ 的粒子。**【全】**
  5. 同一个场升出来的粒子，对调不变，自动是玻色子。「一模一样」不是巧合。**【全】** 费米子怎么办，留给 `dirac-field`。
  6. 两条路会合：慢的粒子，$\hat\phi$ 变成 `second-quantization` 的 $\hat\psi$。**【思路】**
  7. 场的对称和守恒流：重走一遍 `am.noether-theorem` 的证明。复场的相位对称给出守恒的 $\hat Q=N_a-N_b$：两种粒子，质量一样，电荷相反。**【全】** 克莱因-戈尔登的「负概率」在这里还清：它本来就是电荷。
  8. 真空：$\langle\hat\phi\rangle=0$，$\langle\hat\phi^2\rangle\ne0$，零点能之和是无穷大。先减掉，下两节再问。
- **例题**：例 1 开头的薄片：$6.2\,\mathrm{GHz}$，室温下平均约 $1000$ 份，要冷到 $0.11$ 开才剩 $0.07$ 份（平均份数的式子当已知）。例 2 带电 π 介子：$\pi^+$、$\pi^-$ 是同一个场的两种量子，质量、寿命该一样，和量到的对一对。
- **量到的数**：薄片冷到不足 $0.07$ 份〔搜〕。$\pi^+$ 和 $\pi^-$ 的质量、寿命各差到第几位，写稿时查粒子数据组。
- **题目点子**：
  1. ◇（思）**同一个电子。** 惠勒打电话给学生费曼，说他知道天下的电子为什么一模一样了：世界上只有一条世界线，来回打结，往回走的那一段就是正电子。费曼当场反驳：正电子没有那么多。惠勒说，也许藏在质子里〔原〕。场的图像怎样回答「为什么一样」？怎样回答「为什么电子多」？哪个问题它也答不了？末了指明：电子还差一个正负号，`dirac-field` 见。
  2. ◇（难）**泡利的「反狄拉克论文」。** 1934 年泡利和魏斯科普夫把克莱因-戈尔登方程救活了〔搜〕。狄拉克说反粒子是填满的海里的一个洞。对玻色子，这个说法哪里讲不通？答：玻色子填不满，海没有底。可是 $\pi^+$、$\pi^-$ 明明互为反粒子。
  3. ◇（中）**波还是粒子，1909 年和 1926 年。** 爱因斯坦由热力学推出，一个模式的能量涨落有两项，一项像粒子，一项像波。约当 1926 年把弦量子化，一步得到两项〔记〕。请重做。答：$\sigma_n^2=\bar n+\bar n^2$。只有波给 $\bar n^2$，只有粒子给 $\bar n$。
  4. ◆（中）**真空有多吵？** 用边长 $L$ 的窗口量场的平均值。没有质量时，涨落随 $L$ 怎样变？答：$\sqrt{\langle\phi_L^2\rangle}\sim\frac1L$。窗口越小越吵。
  5. ◆（思）**量子化了两遍吗？** 薛定谔方程里有 $\hbar$，克莱因-戈尔登方程里质量项也有 $\hbar$。把 $\hbar\to0$，电磁场还在，电子的场呢？为什么日常看得到电磁波，看不到「电子波」当经典场？答：费米子一个模式最多一份，堆不成大振幅。
- **篇幅**：中。真超了，第 6 条压成两句。

### 3.4 `photon-field` 光子场和自发辐射（第 40 层，125 分钟）

- **开头的问题**：把一个激发的氢原子放进一只漆黑的盒子，没有任何光推它，它平均 $1.6\,\mathrm{ns}$ 后放出光子。定态是不会变的，是谁动了它？
- **讲解主线**：
  1. 库仑规范（引 `em.gauge-potentials#thm-coulomb-gauge`），每个 $\vb k$ 两种偏振，各一个振子。场的能量变成振子之和。**【全】** 写出 $\hat{\vb E}$，定出 $\sqrt{\frac{\hbar\omega}{2\varepsilon_0V}}$。
  2. 一份光子：能量 $\hbar\omega$，动量 $\hbar\vb k$。**【全】** 自旋沿运动方向 $\pm\hbar$，**【叙述】**。
  3. 真空里 $\langle\hat{\vb E}\rangle=0$，$\langle\hat E^2\rangle\ne0$。还 `qm.radiative-transitions:236`。
  4. 原子加光场，用黄金规则。吸收正比于 $n$，放光正比于 $n+1$，放出的光子就在同一个模式里。**【全】** 受激辐射为什么一模一样，还 `:125`。
  5. ${n=0}$ 也有一份：${A_{21}=\frac{\omega^3|\vb d_{21}|^2}{3\pi\varepsilon_0\hbar c^3}}$。**【全】** 和爱因斯坦由热平衡倒推的一样。还三处「这里不证」。自然单位和 SI 各写一遍。
  6. 相干态：怎样的状态像一列经典的波。光子数是泊松分布。**【全】**
  7. 哪些实验真的要光子。经典的光过半透镜，两边同时响的次数有个下限（柯西-施瓦茨）。**【全】** 单个光子低过它。
- **例题**：例 1 氢的 2p：由矩阵元算出 $1.596\,\mathrm{ns}$。例 2 调暗的激光：每个脉冲平均 $0.1$ 个光子，响了的脉冲里有几成藏着两个以上？约 $5\%$。和单个原子放的光对照。
- **量到的数**：$1.596\,\mathrm{ns}$。单个光子同时响的次数远低于经典的下限（数归点子 1）。
- **题目点子**：
  1. ◇（中）**9 次。** 1986 年格朗吉耶、罗歇、阿斯佩：每秒触发 $8800$ 次，两边各每秒响 5 次，数 5 小时。光要是经典的波，同时响至少几次？他们数到 9 次〔原〕。答：$\frac{5\times5}{8800}\times18000\approx51$。
  2. ◇（思）**把灯调暗，得到的是一个一个的光子吗？** 1909 年泰勒把煤气灯挡得极暗，曝光三个月（剑桥的底片记录写 400 小时，两说不一〔搜〕），缝衣针影子边上的条纹还在。这证明了「光子自己和自己干涉」吗？答：条纹不靠它证明光子。灯光再暗，同时响的次数之比还是 1，不会低于 1。暗光不等于单光子。（`qm.photons` p8 问过极弱的光怎样显出一份一份，回指一句。）
  3. ◇（难）**光电效应证明了光子吗？** 1969 年兰姆和斯库利指出，把光当经典的波、只把原子当量子的，也推得出截止频率和「一照就有」〔记〕。哪一条推得出，哪一条推不出？用黄金规则判。
  4. ◇（难）**两个原子靠在一起。** 1954 年迪克的问题。两个一样的原子隔得比波长近得多，只点亮了左边那个。它什么时候放光？答：一半的机会，快一倍地放；另一半的机会，永远不放。因为「左亮」是对称和反对称两种状态各一半，一种放光加倍，一种一点也不放。1996 年用两个钡离子看到了苗头，相隔约 $1.4$ 到 $1.5$ 微米，快慢只差 $1\%$ 多〔搜〕。
  5. ◇（易）**为什么没人早点造出激光？** 受激和自发之比是 $\bar n$。灯丝 $2800\,\mathrm K$，黄绿光里 $\bar n$ 约 $8\times10^{-5}$；室温下 $24\,\mathrm{GHz}$ 的微波里却有 260。先有微波激射（1954），后有激光（1960）。
- **篇幅**：会顶到上限。退路：第 2 条的自旋一句带过，第 6 条只留泊松分布。

### 3.5 `casimir-effect` 真空的能量和卡西米尔力（第 41 层，100 分钟）

- **开头的问题**：两面镜子，不带电，放在真空里，隔开十纳米。它们互相吸，每平方厘米约 13 牛，比一个大气压还大。是谁在推？
- **讲解主线**：
  1. 两板之间，顺着垂直方向只容得下整数个半波。零点能是无穷大，可是板距一改，变的是有限的。照 3.0 的格式写三行。
  2. 求和化成 `an.euler-maclaurin` p8 的 $S$，引它的 $-\frac1{360}$，怎样压高频都一样。得 ${\frac EA=-\frac{\pi^2\hbar c}{720d^3}}$，${\frac FA=\frac{\pi^2\hbar c}{240d^4}}$。**【全】**（求和的一步引）最低的一个模式只有一种偏振，要数对。
  3. 为什么高频可以压：真的金属挡不住 X 射线。
  4. 怎样量：两块平板对不平，改用一个球对一块板，${F=2\pi R\,\frac EA}$。**【全】**
  5. 量了多准：1958 年斯帕尔奈只能说「不矛盾」；1997 年拉莫罗；1998 年起到 $1\%$；2002 年布雷西用真的平板，约 $15\%$〔后几个记〕。
  6. 另一种读法：它就是原子之间的范德瓦耳斯力，隔远了光来不及跑。$\frac1{r^6}$ 变成 $\frac1{r^7}$（`qm.perturbation-theory` p8 的参考里提过，引它）。**【思路】** 所以它不等于「证明了真空的能量是真的」。
  7. 真空的能量压不压得弯时空：照普朗克尺度截断，比量到的大 120 个数量级。没有人知道为什么。
- **例题**：例 1 板距多少时等于一个大气压：$10.6\,\mathrm{nm}$。例 2 拉莫罗的球：半径 $12.4$ 到 $12.5\,\mathrm{cm}$（用更正以后的值），隔 $1\,\mu\mathrm m$，力约 $3.4\times10^{-10}\,\mathrm N$。
- **量到的数**：球对板到 $1\%$，平板对平板约 $15\%$。
- **题目点子**：
  1. ◇（思）**船会不会互相吸？** 常见的故事：1836 年一本航海书说，并排的两条船在涌浪里会靠拢，这就是海上的卡西米尔效应。1996 年有人算出两条七百吨的船之间相当于两吨的重量；2006 年《自然》报道，有人翻了原书，说这个比方站不住〔搜。原书没有查到，转述里说是没有风、有大的涌浪〕。把两边一条条对起来：谁当「零点振动」，谁挡住了波？哪一条对不上？
  2. ◇（难）**「符合到 $5\%$」。** 1997 年的实验说和理论合到 $5\%$。后来拉莫罗自己发现，球面的半径弄错，由实验折算出来的力该低约 $10\%$；真的金属又该让理论值低一两成〔原，他 2010 年的回顾〕。他把题目写成「演示」，不写「测量」。两处都错了，凭什么当初会合得上？这样的「符合」值多少？
  3. ◇（中）**泡利的月亮。** 1920 年代，泡利拿零点能去喂爱因斯坦的静态宇宙，在经典电子半径处截断，说「世界连月亮都够不着」〔搜〕。算宇宙的半径。答：约 $31\,\mathrm{km}$。取 $k=\frac{2\pi}{r_e}$，${\rho=\frac{\hbar k^4}{8\pi^2c}}$，${R=\frac c{\sqrt{4\pi G\rho}}}$（后两条当已知）。
  4. ◇（中）**真空电池。** 1984 年福沃德提出：让带电的薄片被卡西米尔力慢慢压拢，就能取出能量〔记〕。能不能一圈一圈取下去？答：能取一次。力只看距离，合拢取出多少，拉开要还多少。
  5. ◇（难）**卡西米尔的电子。** 1953 年他想：电子要是一个带电的小球壳，电荷要把它撑开，真空要把它压拢，两边都正比于 $\frac1a$，半径约掉，只剩一个数，应该就是 $\frac1{137}$。把球壳粗看成两片半径 $a$、隔开 $a$ 的圆板，估出这个数。答：约 $\frac1{12}$。1968 年博耶真的算了球壳：大小差不多，$0.092$，可是正负号反了，真空把球往外推〔搜〕。问：这个主意还剩什么？一句话：同样是真空，板是吸，球是撑。（「定出 $\frac1{137}$」这句照平衡推的，综述怎样说要再查。）
- **篇幅**：松。

### 3.6 `lamb-shift` 兰姆移位：第一次对付无穷大（第 41 层，115 分钟）

- **开头的问题**：1947 年 6 月，二十几个人在谢尔特岛开会。兰姆报告：氢的 2s 比 2p 高约一千兆赫，照狄拉克方程该是 0。理论家早就会算，算出来是无穷大。会后贝特坐火车去斯克内克塔迪，下车时纸上写着一个有限的数〔搜〕。他减掉了什么？
- **讲解主线**：
  1. 原子和光场的耦合由 $\hat{\vb p}-q\vb A$ 来（引 `qm.aharonov-bohm`）。$A^2$ 那一项对每个能级一样，能级之差里没有它。二阶微扰：放出一个光子，再收回来。得 ${\Delta E_n=-\frac{2\alpha}{3\pi m^2}\sum_{n'}|\vb p_{n'n}|^2\int_0^K\frac{k\,\dd k}{E_{n'}-E_n+k}}$，随 $K$ 线性发散。**【全】** 写一句：别用 $q\vb E\cdot\vb r$ 的写法，它发散得更凶，减法也不一样。
  2. 自由电子也有这一份，正比于 $p^2$，和 $\frac{p^2}{2m}$ 分不开。它就是质量的一部分。秤上称出来的，早把它算进去了。照 3.0 的格式写三行。**【全】**（克喇末的主意）
  3. 减掉以后只剩对数发散，在 $K\approx m$ 处切断：再往上，非相对论不能用了。**【全】**
  4. 求和 $\sum|\vb p|^2(E_{n'}-E_n)$ 由两次对易子变成 $2\pi\alpha|\psi(0)|^2$。只有 s 态有。**【全】**
  5. 剩一个平均激发能，要数值算，约 $16.6$ 个里德伯，**【叙述】**。贝特当时用 $17.8$〔搜〕。
  6. 另一幅画（韦尔顿 1948）：真空的电场推着电子抖，原子核的吸引被抹匀，s 态抬高。同一个式子再推一遍。**【全】**
  7. 没算的：相对论的部分、磁矩的零头、真空极化。它们要到第五段。
- **例题**：例 1 照贝特的数走一遍：$135.6\,\mathrm{MHz}\times7.65=1038\,\mathrm{MHz}$，他写的是 $1040$。例 2 韦尔顿的抖动，约 $7\times10^{-14}\,\mathrm m$。
- **量到的数**：$1057.8\,\mathrm{MHz}$，和贝特的差不到 $2\%$。
- **题目点子**：
  1. ◇（中）**第 13 号脚注。** 弗伦奇和魏斯科普夫先算对了完整的兰姆移位，可是和费曼、施温格的都不同，两位名家又彼此一致，他们不敢发表。后来发现是两位名家在低能、高能两段的接缝上犯了同一个错。费曼在文章的第 13 号脚注里道歉，说这个号码编得正好〔搜〕。错只是对数里差了 $\frac16$〔记〕。差多少兆赫？当时的实验看得出来吗？答：$\frac{135.6}6=22.6\,\mathrm{MHz}$。1948 年前后误差约 $5\,\mathrm{MHz}$〔记〕，看得出。
  2. ◇（中）**无穷大其实有多大？** 1930 年奥本海默算过同一件事，得到无穷大，以为理论垮了〔记〕。把积分切在 $K=m$，被减掉的质量占电子质量的几分之几？答：$\frac{4\alpha}{3\pi}=0.3\%$。切在普朗克能量呢（相对论的准确式子是对数，给出）？约 $18\%$。
  3. ◇（思）**汤姆孙 1881 年的电磁质量。** 带电的球更难推动，多出来的「质量」和球的大小成反比。它和这里减掉的那一份是一回事吗？接 `em.electrostatic-energy` p7、p8。
  4. ◆（易）**剥光的铀。** 氢的 1s 移位是 $8172\,\mathrm{MHz}$。照 $Z^4$ 放大到铀，得多少？量到约 $460\,\mathrm{eV}$〔记〕。答：$2.4\,\mathrm{keV}$，大了五倍。差在哪里？对数变小了，$Z\alpha=0.67$ 也不再是小量。
  5. ◆（思）**为什么 2p 几乎不动？** 用韦尔顿的画，一句话说清。再问：μ 子氢里，移动的方向为什么反过来？留给 `vacuum-polarization`。
- **篇幅**：不紧。

---

### 段二　反粒子和力：能不能从道理上推出来？

### 3.7 `propagators` 传播子、因果和力（第 40 层，120 分钟）

- **开头的问题**：两个电子相斥，两块质量相吸，质子和中子也相吸。都是靠场传的，差在哪里？
- **讲解主线**：
  1. $\frac{\dd^3p}{2E}$ 在各惯性系里一样，两行证完。**【全】** 然后写 ${D(x)=\langle0|\hat\phi(x)\hat\phi(0)|0\rangle}$：这里造一个，那里收到它的振幅。光锥外不是 0，约按 $e^{-mr}$ 掉。**【全】**（指数；系数不求）还 `klein-paradox` 第 6 条。
  2. 对易子 ${[\hat\phi(x),\hat\phi(0)]=D(x)-D(-x)}$，光锥外正好抵消。**【全】** 所以那边量什么都不受影响。复场里，抵消的那一份是反粒子走的。没有反粒子，因果就保不住。
  3. **先做一只振子。** 它对推力的响应是 $\frac1{\omega_0^2-\omega^2}$，分母会等于 0。加一点点阻尼，极点往一边挪，绕哪边就定了。场是许多振子，照抄，得编时的传播子 ${\frac{i}{p^2-m^2+i\varepsilon}}$。**【全】** 四种绕法只讲两种，另两种放表里。接 `pde.greens-functions` p8。
  4. 一个静止的源：解出 ${\frac{g}{4\pi r}e^{-mr}}$，就是汤川势，和 `qm.born-approximation#thm-born-yukawa` 的 $\frac1{q^2+\kappa^2}$ 对上。**【全】** 站内批评过的「借能量」，在这里换成正经的说法。
  5. 两个静止的源。源只把每个振子的平衡位置挪一挪，配方就完，不用微扰。相互作用能 $-\frac{g_1g_2}{4\pi r}e^{-mr}$：同号相吸。**【全】** 第一次出现「标量的力相吸」时说清：指同号的源。
  6. 换成矢量场：$A^0$ 那一份的正负号反过来，同号相斥。没有质量的用库仑规范 **【全】**，有质量的 **【思路】**。自旋 2 又是相吸，**【叙述】**。
  7. 力的远近给出粒子的质量。
- **例题**：例 1 把 $p^0$ 的积分用留数做掉，看出「两种先后次序」合成一个传播子。例 2 扭秤量到 $52\,\mu\mathrm m$，还没有看到引力走样。引力强度的汤川力，力程不超过 $38.6\,\mu\mathrm m$，相应的粒子重过 $5.1\,\mathrm{meV}$〔搜，论文摘要〕。
- **量到的数**：扭秤的界线，$52\,\mu\mathrm m$。
- **题目点子**：
  1. ◇（难）**费米的两个原子。** 1932 年费米问：甲原子激发着，乙原子在远处不动。乙要等 $\frac rc$ 才会动吗？他算出「是」。1994 年黑格费尔特指出他的算法有毛病，准确算，乙一开始就有一点点机会是激发的；布赫霍尔茨和英瓦松随即回答：因果没有破〔搜〕。两边都对，怎么可能？答：真空里本来就有关联，乙自己也会「响」。要看的是「有甲」和「没有甲」之差，那一份由对易子管，光锥外是 0。
  2. ◇（思）**第五种力。** 1986 年菲施巴赫重读厄特沃什的老数据，看出不同材料下落差一点，说有一种力程约百米、强度约引力 $1\%$ 的新力〔搜〕。为什么老式的扭秤在平地上感觉不到它，在悬崖边就能？它要是真的，为什么会看材料？结果：后来的实验没有证实。
  3. ◇（中）**谁先谁后。** 两件事在光锥外，换个参考系，先后就倒过来。甲放出一个带正电的粒子，乙收到。在另一个参考系里，是乙先「收到」。那位观察者怎样讲这件事？答：乙放出一个带负电的，甲收到。反粒子非有不可。（斯蒂克尔贝格 1941、费曼 1949〔记〕）
  4. ◇（思）**麦克斯韦停笔的地方。** 1865 年他想拿自己的场去讲引力，算出来场的能量是负的，写道自己看不懂这样的介质，就此停笔〔搜〕。照电场的办法给引力场写能量密度，正负号是什么？标量场传的力也相吸，它的能量密度却是正的。怎么两样都行？答：源和场的作用能抵过了头，总的仍是相吸。
  5. ◆（易）**光子要是有一点点质量。** 库仑力变成汤川力，磁场在远处也要变弱。太阳风里的磁场在十亿千米外还照旧，光子的质量最多多大？取力程 $2\times10^{11}\,\mathrm m$，答：约 $10^{-18}\,\mathrm{eV}$，和现在公认的上限同一量级〔记〕。
- **篇幅**：不紧。

### 3.8 `dirac-equation` 狄拉克方程（第 39 层，130 分钟）

- **开头的问题**：`qm.spin` 里，电子的 $g=2$ 是实验塞给我们的。1928 年狄拉克只想要一个对时间一阶的方程，没有放进自旋，也没有放进磁矩。解出来一看，两样都在里面。
- **讲解主线**：
  1. **先做一维的，一页。** 朝右跑的一份、朝左跑的一份，各自以光速跑。加一项把两者来回倒换，立刻得 $E^2=p^2+m^2$。**【全】** 质量就是「左右倒换得有多勤」。这两行，`chiral-anomaly` 第 2 条、凝聚态的石墨烯和陈绝缘体都要用，写在这里，别处引。
  2. 三维：左手、右手旋量怎样变换，引 `rep.lorentz-representations`。由它找对时间一阶、各惯性系里样子一样的方程，得 ${i\bar\sigma\cdot\partial\,\psi_L=0}$、${i\sigma\cdot\partial\,\psi_R=0}$（外尔方程）。**【全】**（那一节的决定稿写明不讲方程，所以在这里推。）翻转空间，两样对调。
  3. 质量把它们连起来：${i\bar\sigma\cdot\partial\,\psi_L=m\psi_R}$，${i\sigma\cdot\partial\,\psi_R=m\psi_L}$。合写成 ${(i\gamma^\mu\partial_\mu-m)\psi=0}$。**【全】** 「为什么要四行」站内问过三次，只引。
  4. 再作用一次，每个分量满足克莱因-戈尔登。守恒流，密度 $\psi^\dagger\psi\ge0$。平面波解：两个正能，两个负能，静止时、飞快时各长什么样。**【全】**
  5. 放进电磁场，慢速展开：${(\boldsymbol\sigma\cdot\boldsymbol\pi)^2=\pi^2-q\hbar\,\boldsymbol\sigma\cdot\vb B}$，磁矩出来了，$g=2$。**【全】** 还 `qm.spin:282`。
  6. 再往下一级：自旋-轨道项，连同那个 $\frac12$。**【全】** 还 `qm.fine-structure:147`。达尔文项（`:152`）、准确能级只看 $n$ 和 $j$，**【叙述】**。
  7. 负能：不能扔。狄拉克的海靠泡利不相容填满（引 `qm.identical-particles#thm-pauli`），洞就是反粒子。1930 年他先说洞是质子。这幅画能用，可是对玻色子不通，下一节换掉。
- **例题**：例 1 把第 5 条走一遍，写开成矩阵。例 2 匀强磁场里的相对论能级：${E^2=m^2+p_z^2+(2n+1)eB\mp eB}$。最低一级是 $E^2=m^2+p_z^2$，和 $B$ 无关。所以磁星的磁场再强，也不会凭空冒出电子对。后面两节要用这条。
- **量到的数**：$g=2.0023$，差千分之一，留给 `anomalous-moment`。
- **题目点子**：
  1. ◇（难）**赵忠尧多量到的射线。** 1930 年，赵忠尧在加州理工让 $2.6\,\mathrm{MeV}$ 的 γ 射线穿过铅。重元素吸收得比克莱因-仁科公式多，轻元素却正好〔搜〕。他接着发现，铅还朝四面八方均匀地放出约 $0.5\,\mathrm{MeV}$ 的射线。那时没有人知道正电子。从「约 $0.5\,\mathrm{MeV}$」「各个方向一样」「重元素才有」三条线索，倒推发生了什么。答：γ 变成正负电子对；正电子停下来，和电子湮灭成两个 $0.511\,\mathrm{MeV}$ 的光子。
  2. ◇（中）**洞是质子吗？** 狄拉克 1930 年说，海里的洞就是质子。那么氢原子里，电子随时会掉进洞里。照湮灭的速率（公式给出），氢能活多久？答：$\frac1{\alpha^5m}\approx6\times10^{-11}\,\mathrm s$。奥本海默当年也这样反驳〔记〕。还有一条更简单的：洞的质量该是多少？
  3. ◇（思）**斯特恩偏要量质子。** 照狄拉克方程，质子的磁矩该正好一个核磁子。相传泡利劝斯特恩别浪费时间〔记〕。1933 年他们一量，是两三倍〔预言见他们的来信，搜；量到的数，记〕。这说明狄拉克方程错了吗？中子不带电，照方程该是多少，实际呢？
  4. ◇（思）**$g=2$ 是相对论的功劳吗？** 有人把薛定谔方程里的 $p^2$ 写成 $(\boldsymbol\sigma\cdot\vb p)^2$，再放进磁场，也得到 $g=2$，没有用到光速〔莱维-勒布隆 1967，记〕。那么狄拉克方程到底多说了什么？答：$g=2$ 来自「一阶加旋量」；自旋-轨道的系数、反粒子才非要相对论。
  5. ◇（难）**克莱因 1929 年的原题。** 墙加到无限高，总能量 $1\,\mathrm{MeV}$ 的电子有几成过去？答：${\frac{2p}{E+p}}$，$92\%$。墙越高过得越多，$V=1.6\,\mathrm{MeV}$ 时才 $48\%$。反射率小于 1，透过去的是负能的一支。这里还上 `klein-paradox` 第 4 条的账。
  6. ◆（易）**一根香蕉。** 里面的钾-40 有极小一份会放出正电子。活度约 13 贝可，放正电子的约十万分之一〔都是记的，写稿时核〕。多久放出一个？答：一两个小时。
- **篇幅**：紧。退路：第 6 条的达尔文项只留一句，第 4 条「飞快时」移进图注。

### 3.9 `dirac-field` 狄拉克场：反粒子和自旋统计（第 41 层，115 分钟）

- **开头的问题**：没有两个电子能处在同一个状态。这条原理撑起了元素周期表，撑住了白矮星。学到现在，它一直是假设。能不能证？
- **讲解主线**：
  1. 把 $\psi$ 照平面波展开，每个模式一个 $\hat b$、一个 $\hat d^\dagger$。
  2. 先照标量场的办法用对易关系：能量成了 $\sum E(\hat b^\dagger\hat b-\hat d^\dagger\hat d)$，越造粒子能量越低，没有底。**【全】**
  3. 改用反对易关系：正负号翻过来，能量全是正的。$(\hat b^\dagger)^2=0$，泡利不相容原理掉了出来。**【全】**
  4. $\hat d^\dagger$ 造的粒子，质量、自旋一样，电荷相反。不用海了，也没有无穷大的负电荷。**【全】**
  5. 倒过来：标量场用反对易关系，光锥外就不为 0，因果破了。**【全】**
  6. 自旋统计定理：洛伦兹不变、能量有底、光锥外互不影响，三条合起来，整数自旋是玻色子，半整数是费米子。这里只证了自旋 0 和 $\frac12$ 两种，一般的 **【叙述】**。还 `qm.identical-particles:101`。
  7. C、P、T 各是什么；CPT 合起来总是对的，**【叙述】**。推论：粒子和反粒子质量、寿命严格相等。
- **例题**：例 1 只有一个模式，两种关系各算一遍能量。例 2 电子偶素：电荷共轭的正负号是 $(-1)^{l+s}$，光子是 $-1$。所以单态放两个光子，三重态至少三个。还 `qm.adding-angular-momenta:343`。
- **量到的数**：质子和反质子的荷质比，差不到一千亿分之二（BASE 2022，$1.6\times10^{-11}$〔记〕）。另一样「真的有一个东西活了下来」的，归点子 5。
- **题目点子**：
  1. ◇（中）**通电找例外。** 1990 年兰伯格和斯诺给铜条通大电流，盯着看有没有不该有的 X 射线：一个电子掉进已经装了两个的最里层。他们得出，机会不到 $1.7\times10^{-26}$；后来格兰萨索的 VIP 压到 $10^{-29}$ 量级〔搜〕。为什么要通电，不能拿一块铜干等？那条 X 射线的能量，为什么比平常的铜线低一点？答：老电子的对称类型早已定死，变不了，要用新来的电子去问。里面已有两个，多挡了一份核电荷。
  2. ◇（思）**假如电子是玻色子。** 只引 `qm.atoms` p8 已讲的戴森和莱纳德，这里问另一半：能量有没有底？答：自旋 $\frac12$ 又是玻色子，连一个自由的场都没有底，轮不到讲原子。
  3. ◇（难）**那个东西的自旋不是 1。** 2012 年 7 月，$125\,\mathrm{GeV}$ 的东西变成两个光子，当天的论文就排除了自旋 1。凭的是朗道 1948、杨振宁 1950 的一段推理〔搜〕：拿两个偏振 $\vb e_1$、$\vb e_2$ 和方向 $\vb k$ 去拼一个矢量，要对两个光子的对调不变。逐个试，一个也拼不出来。顺便看见：三重态的电子偶素不能只放两个，又多了一条理由。
  4. ◇（难）**马约拉纳 1937。** 电子和正电子电荷相反，分得清。不带电的粒子，自己可以是自己的反粒子吗？写出条件，数一数还剩几种状态。答：两种。中微子是不是，还不知道。
  5. ◇（中）**活了三微秒的反质子。** 反质子停进普通东西里，一皮秒就没了。1991 年，日本的人让它停在液氦里，有 $3\%$ 活了几微秒〔搜〕。它顶掉一个电子，坐在电子原来那么大的轨道上。它的 $n$ 是多少？答：$\sqrt{\frac\mu{m_e}}\approx38$。为什么 $n$ 这样大就掉不下来？由它的谱线能称出反质子，和质子对到第九、十位〔搜〕。
- **篇幅**：不紧。

---

### 段三　画图算碰撞：粒子怎样变成别的粒子，机会多大？

### 3.10 `decay-rates` 相互作用和衰变率（第 42 层，130 分钟）

- **开头的问题**：带电的 π 介子可以变成 μ 子，也可以变成电子。电子轻得多，多出来的能量多，照理更容易。可是一万个里只有一个变成电子。1950 年代中，两个组去找，一个也没有找到。刚提出来的弱作用理论眼看要垮。
- **讲解主线**：
  1. 相互作用绘景（引 `qm.time-dependent-perturbation#def-interaction-picture`）。一阶推到各阶：反复代入，次序排好，得编时的级数。**【全】** 散射矩阵。
  2. 相互作用写在一点上：积分给出四维动量守恒。**【全】** $\delta^4$ 的平方读者会停住。全程留在箱子里、时间取有限，照 `qm.fermi-golden-rule#def-golden-rule-window` 的窗口走，末了才放大。
  3. 归一化的对照表：箱子里的、站内 $\delta(p-p')$ 的、这里 $\sqrt{2E}$ 的，三栏。一份末态 $\frac{\dd^3p}{(2\pi)^32E}$（不变性在 `propagators` 第 1 条证过）。衰变率 ${\Gamma=\frac1{2M}\int|\mathcal M|^2\dd\Phi}$，由黄金规则逐步写出。**【全】** 飞着的粒子活得长，自动出来。
  4. 两体：${\Gamma=\frac{|\vb p|}{8\pi M^2}|\mathcal M|^2}$。**【全】**
  5. π 介子。弱作用只认左手的轻子（当已知）。π 的自旋是 0，轻子被迫取「反着」的那一面。左手的一份里，自旋和运动同向的机会是 $\frac12\bigl(1-\frac vc\bigr)$（引 `rep.lorentz-representations` p3 的结果，写稿时照落盘的核）。配上 $E+p=m_\pi$，两行就得 $\frac{m^2}{2Em_\pi}$：代价正比于质量的平方。**【全】** 不用迹。
  6. 只看单位就知道：弱作用的衰变率正比于质量的五次方。**【全】**（次数；系数 $\frac1{192\pi^3}$ **【叙述】**）
- **例题**：例 1 最简单的真例子，希格斯变成一对费米子：直接代 `dirac-equation` 的平面波，${\Gamma=\frac{N_cy^2m_H}{8\pi}\beta^3}$，$y=\frac mv$，越重越爱去。希格斯是什么先当已知，$N_c$ 先写「夸克有三份，后面数出来」。例 2 把第 5 条换成数：${\frac{\Gamma_e}{\Gamma_\mu}=\frac{m_e^2}{m_\mu^2}\Bigl(\frac{m_\pi^2-m_e^2}{m_\pi^2-m_\mu^2}\Bigr)^2=1.283\times10^{-4}}$。
- **量到的数**：$(1.2344\pm0.0023\pm0.0019)\times10^{-4}$，添上 $-3.7\%$ 的光子修正以后理论是 $1.235\times10^{-4}$〔搜，PIENU 2015〕。
- **题目点子**：
  1. ◇（中）**1958 年夏天。** 左手的弱作用该有 $1.28\times10^{-4}$（例 2 算过，当已知）。要是弱作用换一种样子（赝标量），质量的那份代价就没有了，比是多少？先前的两个实验说一个也没看到。欧洲核子研究中心第一台加速器刚开动，拍到 40 个〔搜〕。这 40 个事例判了谁的案？答：$5.49$。换一种样子，电子反而多。
  2. ◇（难）**同一个质量，两个名字。** 三体衰变，振幅是常数时，在两个能量的平面上均匀铺开。请先推出这一条。1953 年达利茨把 τ 介子变成三个 π 的事例点在一张三角图上，点子铺得均匀〔记〕。这说明三个 π 之间没有角动量，宇称是负的。可是同样重的 θ 变成两个 π，宇称是正的。怎样收场？（吴健雄的实验 `qm.symmetries` p7 讲过，不在链上，写成当已知。）
  3. ◇（中）**三种轻子，一把尺子。** 1933 年萨金特看出 β 衰变的快慢有规律〔记〕。只用 μ 子的寿命 $2.197\,\mu\mathrm s$、两个质量和 τ 子变成电子的份额 $17.8\%$，预言 τ 子的寿命。答：$291\,\mathrm{fs}$。量到 $290\,\mathrm{fs}$。这说明了什么？
  4. ◆（思）**中子活多久，差了十秒。** 关在瓶子里数剩下的，是 $877.8\,\mathrm s$；让一束中子飞过、数出来的质子，是 $888.1\pm2.0\,\mathrm s$，差约五个标准差，到 2026 年初还没有解决〔搜〕。要是有一小部分中子变成看不见的东西，哪种办法量得长？要多大一份？答：数质子的长；约 $1.2\%$。
  5. ◆（易）**希格斯认不认得 μ 子？** 照 $y=\frac mv$，去 μ 子和去 τ 子的机会之比是多少？答：$0.35\%$。所以难看见：2020 年 CMS 报了 $3.0$ 个标准差，2025 年 ATLAS 两轮数据合起来 $3.4$ 个（预期只有 $2.5$）〔搜，写稿时查最新〕。两个组各三个标准差，能不能说「看到了」？
- **篇幅**：紧。原来八条主线并成六条，三体挪进点子 2，希格斯和 π 介子的数各归一道例题。再超，砍第 6 条的系数。

### 3.11 `feynman-diagrams` 维克定理和费曼图（第 43 层，130 分钟）

- **开头的问题**：1949 年前后的一次物理学会会议上，斯洛特尼克报告了电子撞中子的一个计算。费曼回旅馆算了一晚上，第二天找他对答案。斯洛特尼克说：「你说昨晚算的是什么意思？我用了六个月！」〔原，诺贝尔演讲〕他手里有什么？
- **讲解主线**：
  1. **先做一个点的场论。** 用普通的积分 ${\frac1{\sqrt{2\pi}}\int e^{-x^2/2-\lambda x^4/24}\dd x}$ 代替整个时空。展开，要 $\langle x^4\rangle=3$、$\langle x^8\rangle=105$。3 就是四个人两两握手的办法。每种握手画一张图，数对称的重数，看连不出去的图怎样约掉。算到第二阶，和计算机的准确值比。**【全】** 费曼图是什么，在一个数里全看得见。
  2. 一个有趣的小世界：带电的 $\chi$，不带电的 $\phi$，${\mathcal L_{\text{作用}}=-g\,\phi\chi^\dagger\chi}$。全节只算它，没有自旋，没有光子。
  3. 维克定理：编时乘积的真空平均，等于一切两两配对的传播子乘起来再相加。**【全】**（归纳，先两个场后多个场）
  4. 每种配对画一张图。线是传播子，点是 $-ig$。$\frac1{n!}$ 和点的排法抵消。换到动量：每个点动量守恒。规则表放在算完两张图以后，由读者自己归纳。**【全】**（到二阶；一般的照样，**【思路】**）
  5. 三种交换：$t$、$u$、$s$。玻恩级数「折转 $n$ 次」（`qm.born-approximation#def-born-series`）就是其中一族。慢的时候回到汤川势。**【全】**
  6. 一样的粒子要加交换的那张图，还 `qm.born-approximation:274`。**【全】** 数归点子 5。
  7. 图不是照片：中间的线不在质量壳上，一张图里含着所有的先后次序。
- **例题**：例 1 $\chi\chi$ 散射两张图，算截面，看慢的极限。例 2 $\chi\bar\chi$ 撞出 $\phi$ 再变回去：$m_\phi>2m_\chi$ 时，能量扫过 $\phi$ 的质量，冒出一个峰。峰有多宽，树图自己给不出，引 `qm.fermi-golden-rule#thm-level-shape`。
- **量到的数**：1948 年伯克利的中子撞质子。写稿时从 1949 年的论文里取正前方和 90 度处两个截面，给出比值（现在还没有查到数）。
- **题目点子**：
  1. ◇（中）**撞过去的是谁？** 1948 年伯克利用 $90\,\mathrm{MeV}$ 的中子打氢。照理轻轻一碰，中子该往前、质子该往旁边。可是往正前方飞的质子特别多〔搜〕。画出两张图说明。答：$u$ 那张图：两个粒子交换一个带电的 π，中子变成质子，一路往前。
  2. ◇（易）**两张旧图合成一张。** 1930 年代的算法要分先后：先放后收、先收后放，分母是 $\frac1{E-\omega}$、$\frac1{E+\omega}$。证明两张加起来是 ${\frac{1}{2\omega}\Bigl(\frac1{E-\omega}-\frac1{E+\omega}\Bigr)=\frac1{E^2-\omega^2}}$。八个顶点的一张费曼图，抵旧图多少张？答：$8!=40320$。「一个晚上」的秘密就在这里。
  3. ◇（思）**斯洛特尼克少了什么？** 他只有动量转移为 0 的值，费曼的答案多一个变量〔原〕。由那一个数，能知道中子里电荷怎样分布吗？多了那个变量 $Q$，能多知道什么？接 `qm.born-approximation#thm-form-factor`。
  4. ◆（难）**哪一阶最准？** 一个点的场论取 $\lambda=0.5$，准确值 $0.9519$，从第 0 阶加到第 8 阶是 $1$、$0.9375$、$0.9603$、$0.9446$、$0.9605$、$0.9391$、$0.9750$、$0.9029$、$1.0718$。哪一阶最准？为什么越算越坏？$\lambda$ 减半，最准的挪到第几阶？答：第 3 阶；八个人握手有 105 种办法，这个数长得比什么都快；第 6 阶。`qm.perturbation-theory` p7 说的「多半发散」，这回亲眼看见。
  5. ◇（中）**一样的粒子对撞。** 1930 年莫特说，α 粒子打氦，偏 45 度的该是卢瑟福公式的两倍。查德威克去量，果然约两倍〔搜〕。同一处，碳-12 打碳-12 是几倍？碳-13 打碳-13 呢？氘打氘呢？答：$2$、$\frac12$、$\frac43$。多一个中子，两倍变一半。
- **篇幅**：紧。退路：第 7 条只留一句，不砍例 2。

### 3.12 `qed-processes` 量子电动力学的树图（第 44 层，120 分钟）

- **开头的问题**：正负电子对撞，有时变成一对 μ 子，有时变成一堆强子。数一数两种事例，相除，得到一个数。这个数里藏着夸克有几种「颜色」，而颜色从来没有人看见过。
- **讲解主线**：
  1. 从 $-j_\mu A^\mu$ 读出规则：顶角 $-iq\gamma^\mu$，光子线 $\frac{-ig_{\mu\nu}}{q^2}$，外线的旋量。光子线的样子 **【思路】**（接 `propagators` 第 6 条）。
  2. **先猜角分布，再上迹。** 电子飞快时，左手、右手各管各。正负电子沿束流的角动量只能是 $\pm1$，变成 μ 子以后也是 $\pm1$，方向差 $\theta$。两个自旋 $\frac12$ 各转 $\theta$，得振幅 $1\pm\cos\theta$，平方相加正好 $2(1+\cos^2\theta)$。五行，用不到一条迹。**【全】**
  3. 自旋不看，就求和、平均，变成矩阵的迹。只要三条迹的规则。**【全】** 迹只用来定前面的系数。
  4. 两体到两体的截面公式。**【全】**
  5. 正负电子到 μ 子对，末态的质量留着，只略去电子的：${\sigma=\frac{4\pi\alpha^2}{3s}\sqrt{1-\frac{4m^2}s}\Bigl(1+\frac{2m^2}s\Bigr)}$。**【全】** 高能的极限是 ${\frac{4\pi\alpha^2}{3s}}$，换成数是 $\frac{86.9\,\mathrm{nb}}{s/\mathrm{GeV^2}}$。带质量的那个因子，`vacuum-polarization` 要直接拿去用，别漏。
  6. 换成夸克：只改电荷、乘上颜色数，${R=N_c\sum Q^2}$。**【全】**
- **例题**：例 1 μ 子对的截面，从头到尾。例 2 $R$ 的台阶：三种夸克时 2，四种 $\frac{10}3$，五种 $\frac{11}3$；没有颜色时小到三分之一。对着量到的数看。
- **量到的数**：$R$ 的台阶，写稿时取粒子数据组的图。
- **题目点子**：
  1. ◇（中）**夸克的自旋。** 1975 年斯坦福的 SPEAR 看见强子成两股飞出，两股的方向按 $1+(0.78\pm0.12)\cos^2\theta$ 分布〔搜，论文摘要〕。夸克的自旋是 0 时该是 $1-\cos^2\theta$，是 $\frac12$ 时该是 $1+\cos^2\theta$。离两个预言各几个标准差？答：近 $15$ 个和 $1.8$ 个。后来的综述引的是 $0.97\pm0.14$〔搜〕，再算一次。
  2. ◇（中）**没有人肯信的两个点。** 1973 年底，剑桥电子加速器量到 $R=4.9\pm1.1$（$4\,\mathrm{GeV}$）和 $6.2\pm1.6$（$5\,\mathrm{GeV}$）〔搜〕。三种夸克只该有 2。各差几个标准差？该怪理论，还是怪那台机器？答：都是 $2.6$ 个。大家先怪机器。一年以后找到了第四种夸克，门槛约 $3.7\,\mathrm{GeV}$，就在这两个点下面一点。追问：换成四种夸克，$5\,\mathrm{GeV}$ 那个点还差几个？
  3. ◇（难）**夸克要是带整数的电。** 1965 年韩和南部说，夸克有九个，电荷都是 0 和 $\pm1$〔记〕。$R$ 该是多少？为什么能量不够高的时候，它和分数电荷的算出来一样，一下子判不了？答：4；颜色没有激发出来时，每三个取平均，正好是 $\frac23$、$-\frac13$，得 2。（1974 年夏天伦敦的会上，埃利斯列过一张表，各家给 $R$ 的预言从零点几排到无穷大〔有这张表，搜；两头的数，记〕。）
  4. ◆（易）**第六种夸克打开以后。** 顶夸克的电荷是 $\frac23$。能量够高时 $R$ 该跳到多少？为什么至今没有对撞机看到这一跳？答：$5$；要到 $350\,\mathrm{GeV}$ 上下，而且那里 Z 早已掺进来。
  5. ◆（中）**μ 子有多大？** 汉堡的对撞机在 $35\,\mathrm{GeV}$ 量 μ 子对，和点状的公式差不到 $3\%$〔记，写稿时查〕。μ 子要是一小团，截面会少掉 $\frac{2s}{\Lambda^2}$ 这么一份（给出）。它最多多大？答：$\Lambda>286\,\mathrm{GeV}$，不到 $7\times10^{-19}\,\mathrm m$，比质子的千分之一还小。
- **篇幅**：不紧。这是拆开以后的样子。

### 3.13 `pair-annihilation` 湮灭、造对和康普顿散射（第 45 层，110 分钟）

- **开头的问题**：日全食的时候，黑太阳外面有一圈白光。把它摊成光谱，颜色和太阳光一样，可是太阳光里那几百条细细的暗线全不见了。是谁把光送过来，又顺手把暗线抹掉了？
- **讲解主线**：
  1. 同一张图转个身，就是另一个过程：光子撞电子、湮灭、造对。把一条进来的线换成一条出去的反粒子线，动量变号，式子照用。**【全】**（树图）
  2. 外线是光子：偏振怎样求和。为什么可以换成 $-g_{\mu\nu}$，用规范不变核一遍。**【全】**
  3. 光子撞慢的电子：汤姆孙截面 $\frac{8\pi}3\alpha^2\bar\lambda^2=0.665\,\mathrm b$。**【全】** 它和颜色无关，所以散射出来的太阳光还是白的。和经典的电偶极辐射一样。
  4. 光子的能量大了：克莱因-仁科公式，**【叙述】**，画图。能量和角度的关系引 `qm.compton-scattering#thm-compton-shift`。
  5. 慢的正负电子湮灭成两个光子：${\sigma v=\frac{\pi\alpha^2}{m^2}}$（对自旋平均）。**【全】** 只有单态放得出两个，所以单态的是它的 4 倍。乘上碰面的机会 $|\psi(0)|^2$，得单态电子偶素 ${\Gamma=\frac12\alpha^5m}$。**【全】**
  6. 倒过来，两个光子变成一对电子：$E_1E_2\ge m^2$（迎头撞）。一个光子不行，要有原子核接住动量，机会正比于 $Z^2$，**【叙述】**。
- **例题**：例 1 日冕的暗线。钙的那条在 $393.4\,\mathrm{nm}$。散射它的电子在乱跑，颜色就抹开。六千度的电子只抹开约 6 埃，一百万度的抹开约 70 埃，和旁边的线全糊在一起。（格罗特里安 1931 年注意到这件事〔搜〕。）例 2 电子偶素：$0.1245\,\mathrm{ns}$。
- **量到的数**：单态电子偶素 $0.125\,\mathrm{ns}$。
- **题目点子**：
  1. ◇（中）**电子偶素活得太短。** 三重态的理论是每微秒 $7.040$ 次。密歇根的几次测量是 $7.0514\pm0.0014$、$7.0482\pm0.0016$〔记〕，各差几个标准差？有人为此猜新粒子。2003 年他们换了做法，得 $7.0404$，东京得 $7.0396$〔搜〕。毛病出在电子偶素没有冷下来。为什么「太热」会让它显得短命？答：$8.2$ 个和 $5.2$ 个；快的更常撞墙，被墙里的电子湮灭。
  2. ◇（难）**把光变成物质。** 1934 年布赖特和惠勒算出两个光子能撞出一对电子，说实验室里没有指望。2021 年 STAR 让金核擦肩而过，数到 $6085$ 对〔搜，论文摘要〕。为什么金核能当光源？天上也在发生：$13\,\mathrm{TeV}$ 的光子要撞上多长波长的光才会消失？答：迎头撞，$62\,\mu\mathrm m$ 以下的。2022 年拉索收到过这样的光子，来自红移 $0.15$ 的爆发〔搜〕，它凭什么没被吃掉？
  3. ◇（中）**赵忠尧的四成，这回能算了。** $2.6\,\mathrm{MeV}$ 时，克莱因-仁科公式给每个电子 $0.125\,\mathrm b$。铅原子该有多少？多出来的四成〔搜，写稿时去他的学位论文取原数〕，为什么在铝里几乎看不见？答：$10.3\,\mathrm b$；造对正比于 $Z^2$，平摊到每个电子正比于 $Z$。
  4. ◇（思）**银河系中心送来的一条错线。** 1972 年，休斯敦的人用气球在银河系中心的方向看见一条 γ 射线，$473\pm30\,\mathrm{keV}$，不是 $511$；再测一次还是偏低，$485\pm35$〔搜，两处综述的数略有出入〕。有人猜引力红移，有人猜是铍-7 的 $478$。1973 年莱文索尔给了第三种说法。他说的是什么？答：正负电子先结成电子偶素。每四个里有三个是三重态，放三个光子，能量摊在 $511$ 以下。探测器分不细，线和底子糊在一起，重心就低了。求摊开的光子和正好 $511$ 的光子个数之比：$9:2$。1978 年换了锗探测器，量到 $510.7\pm0.5$〔搜〕。
  5. ◆（易）**医院里的湮灭。** 病人身上的正电子停下来，两个 $511\,\mathrm{keV}$ 的光子背对背飞出去，两边的探测器差 $200\,\mathrm{ps}$ 响。病灶离正中多远？答：$3\,\mathrm{cm}$。
- **篇幅**：不紧。

---

### 段四　质量和弱作用：质量从哪里来，为什么有三代，原子为什么不带电？

### 3.14 `non-abelian-gauge-fields` 规范原理和杨-米尔斯场（第 42 层，125 分钟）

- **开头的问题**：1954 年 2 月，杨振宁在普林斯顿报告新理论，刚写下第一个式子，泡利就问：这个场的质量是多少？杨说不知道。泡利追问不放，杨坐了下来，是奥本海默请他讲下去〔搜，杨的回忆〕。泡利为什么一开口就问这个？
- **讲解主线**：
  1. 倒过来看 `qm.aharonov-bohm#thm-gauge-covariance`：不从电磁场出发，只要求电子场各处的相位能各改各的。导数坏了，要补一个 $A_\mu$ 才行。电磁场是被逼出来的。**【全】**
  2. $A_\mu$ 自己怎样动：允许的最简单的一项只有 $-\frac14F_{\mu\nu}F^{\mu\nu}$。变分得麦克斯韦方程。**【全】** 还 `am.field-lagrangian` p8。质量项 $\frac12m^2A^2$ 过不了规范变换。**【全】** 真有这种长程的力，早该看到了：泡利问的就是这个。1953 年底他自己写出过几乎一样的理论，又放下了〔搜〕。
  3. 杨和米尔斯：质子、中子只是同一个粒子的两个状态。哪个叫质子，也该能各处各定。相位换成 $\SU(2)$ 矩阵。**【全】**（$D_\mu$、场强、变换规则）
  4. 矩阵不对易，场强多出一项 $A$ 乘 $A$。所以这种场自己是自己的源：三条线、四条线碰在一个点。**【全】** 再走半步：把一个分量当成外加的磁场，$A$ 乘 $A$ 的那一项给另外两个分量的正是 $g=2$ 的磁矩。**【全】** `asymptotic-freedom` 全靠这一条。
  5. 用错了地方，用对了东西：同位旋不是它，颜色才是。$\SU(3)$、8 种胶子。夸克之间交换胶子（接 `propagators` 的「交换一个粒子传力」），颜色因子由生成元直接算。**【全】**（$C_F=\frac43$；$\SU(n)$ 的表示不讲，只写开 8 个矩阵里要用的）
  6. 量子化多出来的麻烦（鬼场），**【叙述】**。
  7. 泡利的问题，两个答案都要等：`spontaneous-symmetry-breaking`、`quark-confinement`。
- **例题**：例 1 $\SU(2)$ 的场强，照对易子写开。例 2 夸克和反夸克：单态相吸（$-\frac43$），八重态相斥（$+\frac16$）。再加一行两个夸克：反三重态相吸（$-\frac23$），所以质子里两两相吸。
- **量到的数**：由 μ 子的衰变和由原子核的 β 衰变，各定一次弱作用的强弱，差不到 $3\%$。为什么该一样，归点子 1。差的那一点点，正好留给 `flavor-mixing`。
- **题目点子**：
  1. ◇（难）**三件事一样强。** 1948 年前后，好几个人看出，μ 子衰变、μ 子被核抓走、中子衰变，强弱几乎一样（普皮的三角形）〔搜，谁先画的有争议〕。电荷可以各带各的，它们凭什么一样？答：矩阵要合 $[T^a,T^b]=if^{abc}T^c$，全体乘 $\lambda$，左边是 $\lambda^2$，右边是 $\lambda$，只能 $\lambda=1$。电磁的那种只有一个数，没有这条约束。
  2. ◇（中）**重子数也是一种「电荷」吗？** 重子数守恒。照规范原理，它也该带出一种没有质量的场，核子之间就多一种长程的斥力。1955 年李政道和杨振宁拿厄特沃什的扭秤来查它〔搜〕。铜和铅每单位质量含的核子数只差约千分之一，扭秤说两种材料下落的差别不到十亿分之一。这种力最多是引力的几分之一？答：约百万分之一。（扭秤的精度〔记〕；他们自己写的界线各处转述不一，写稿时查原文。`propagators` 点子 2 是三十年后的事，回指。）
  3. ◆（思）**第九种胶子。** 3 种颜色配 3 种反色，该有 9 种，为什么只有 8 种？假设第九种真有，世界会怎样？答：它不带颜色，关不住，会在核子之间传一种长程的力。它像引力一样到处都有、按核子数加起来，可是相斥，又强得多，物质聚不成块。接 `propagators`：矢量场，同号相斥。
  4. ◇（中）**ρ 介子是不是他们要的？** 杨和米尔斯想要的是传核力的粒子：自旋 1、三种一组、电荷 $+1,0,-1$。1961 年真的找到了 ρ 介子，样样都合〔记〕，只是重 $775\,\mathrm{MeV}$。当年樱井纯就这样猜过。怎样看出它不是？答：它撞得散，是一对夸克。追问：真有带电又没有质量的粒子，拿一束普通的光照物质，会看到什么？
  5. ◆（思）**换汇的骗局。** 只回指 `dg.exterior-derivative` p8：绕一圈钱变多，就是「场强不为 0」。这里问：汇率换成矩阵，先换哪家后换哪家有了分别，会多出什么？
- **篇幅**：会顶到上限。退路：第 6 条一句带过。

### 3.15 `spontaneous-symmetry-breaking` 自发对称破缺和希格斯机制（第 43 层，120 分钟）

- **开头的问题**：竖着压一根圆筷子，压到某个力，它忽然弯了。朝哪边弯，没有人告诉过它。弯了以后，绕着轴推它，一点力也不费。规律四面八方都一样，结果却挑了一边。这样一件小事，怎么会和「粒子为什么有质量」扯在一起？
- **讲解主线**：
  1. 对称没变，状态挑了一边。序参量、双谷，全引 `cm.landau-theory`，不重讲。这里只加一句：在场论里，挑了一边的是真空。
  2. 为什么不像氨分子那样来回隧穿？要整个空间一起翻，$N$ 个格子要 $N$ 阶微扰，分裂按 $e^{-cN}$ 掉。**【思路】**
  3. 酒瓶底：连续的对称。沿径向走要爬坡，沿谷底走不要。一种重的，一种没有质量的。**【全】** 开头的筷子正是这样。
  4. 戈德斯通定理：破掉几个生成元，就有几种没有质量的标量。**【全】**（经典势的二阶导数；量子的证明 **【叙述】**）先认几个熟人：声子、自旋波；π 介子是「差一点点」的。
  5. 1960 年代初有两个坏消息：规范理论里的粒子没有质量，破掉的对称也冒出没有质量的粒子，两样都没见过。1963 年安德森说：这两样毛病也许能互相抵掉〔记〕。换成规范场，用最简单的 $\mathrm U(1)$ 算：谷底的那个自由度可以用规范变换抹掉，它变成了光子的第三种偏振。$2+2=3+1$。$m_A=qv$。**【全】**
  6. 剩下一种径向的振动，抹不掉，就是希格斯粒子。${m_H=\sqrt{2\lambda}\,v}$。**【全】**
  7. 它真的发生过：超导体里光子有质量，磁场只进得去零点一微米。凝聚态 `meissner-effect` 细讲，这里是旁白。
  8. 2012 年 7 月 4 日，$125\,\mathrm{GeV}$。
- **例题**：例 1 $\mathrm O(3)$ 的矢量场破成绕一根轴的转动，数出 2 种。例 2 $\mathrm U(1)$ 的希格斯机制，数自由度。
- **量到的数**：$m_H=125.2\,\mathrm{GeV}$，由此 $\lambda=0.13$。
- **题目点子**：
  1. ◇（中）**没有见过的夸克怎样称？** π 介子差一点点没有质量，$m_\pi^2$ 正比于夸克的质量，$K$ 也一样〔盖尔曼、奥克斯、伦纳 1968，记〕。只用两个质量，奇异夸克是上下夸克平均的几倍？答：${\frac{2m_K^2}{m_\pi^2}-1\approx26}$（综述写 $25.9$〔搜〕）。
  2. ◇（中）**一堵墙压垮宇宙。** 1974 年，泽尔多维奇、科布扎列夫、奥肯问：要是定律左右对称、早期的宇宙各处各选一边，交界处会留下墙〔搜〕。取 $v=246\,\mathrm{GeV}$，一平方米的墙多重？一堵横过可见宇宙的墙，和里面全部物质比？答：$2\times10^{11}\,\mathrm{kg}$；约 $10^{11}$ 倍。所以离散的对称不能这样破。连续的为什么没有这个麻烦？
  3. ◇（难）**少了一种，又慢了一截。** 转动对称破了两个方向，铁磁体却只有一种没有能隙的波，而且 $\omega\propto k^2$，不是 $\propto k$。为什么这两件怪事总是一起出现？答：没有洛伦兹不变时，两个方向可以互为坐标和动量，两个合成一种，方程对时间就只有一阶。（尼尔森、查达 1976〔记〕。「只有一种」凝聚态 `spin-waves` 正文讲，这里当已知，只问为什么。）
  4. ◇（思）**退稿退出来的粒子。** 1964 年，希格斯的第二篇文章被退了回来。他添上几句话，说这个理论还该有一种新粒子，改投美国的期刊，登了〔记〕。照本节的账，他添的是哪一个自由度？同一年另两组人的文章没有明说这一点，算不算漏了东西？
  5. ◆（思）**我们的真空也许是个浅谷。** 照现在的数，希格斯的势在极高处又弯下去。2018 年一篇论文算真空的寿命，登在期刊上的是 $10^{139}$ 年；同年 5 月作者又改了一版，注明「数改了」，成了 $10^{161}$ 年，另说有 95% 的把握超过 $10^{65}$〔搜〕。一个数怎么会差出二十几位？答：它在指数上，对顶夸克的质量太敏感。早期的宇宙热得多，怎么没有掉下去？
- **篇幅**：第 1 条改成引，省出十来分钟，给第 2 条和第 5 条。

### 3.16 `electroweak-theory` 弱作用和标准模型（第 44 层，130 分钟）

- **开头的问题**：1972 年 12 月，日内瓦的气泡室里，一张照片上有一个电子忽然动了起来，旁边什么也没有。扫了三十六万张反中微子的照片，只有这一张〔搜〕。是谁推了它一下？
- **讲解主线**：
  1. 费米 1934：四个粒子碰在一点，${G_F=1.166\times10^{-5}\,\mathrm{GeV^{-2}}}$。只看单位，截面正比于 $G_F^2s$，能量越高越大。**【全】** 旁白：耦合带单位，每多算一阶就要多量一样东西，这样的理论减不完。怎样减，`vacuum-polarization` 讲。
  2. 理论自己说出了自己在哪里垮。写明两件事。（1）只有左手的电子参加，它的截面是 $\frac{2G_F^2s}\pi$，对自旋平均以后才少一半。（2）这个反应变了粒子，上限是 `qm.partial-waves#thm-unitarity-limit` 第（2）条的 $\frac\pi{k^2}$，不是 $\frac{4\pi}{k^2}$，$k^2=\frac s4$。那条定理不计自旋，这里照用，说一句。**【全】** 交点归例 1。
  3. 补救：中间换一个重的粒子。${\frac{G_F}{\sqrt2}=\frac{g^2}{8m_W^2}}$。弱，不是耦合小，是 W 重。**【全】**
  4. 只有左手的成对。电磁和弱混在一起：$\SU(2)\times\mathrm U(1)$，用上一节的机制破掉。写出质量矩阵：一种没有质量的，就是光子；${m_W=m_Z\cos\theta_W}$，${e=g\sin\theta_W}$。**【全】**
  5. 多出一种不带电的弱作用：开头的那张照片。
  6. 由 $\alpha$、$G_F$、$\sin^2\theta_W$ 能算 $m_W$。式子 **【全】**，数归例 2。
  7. 费米子的质量也从 $v$ 来，$y=\frac mv$（教科书常写 $y=\frac{\sqrt2m}v$，提一句）。各种粒子点在一条直线上。
  8. 标准模型一张表：每个粒子的三种荷，有多少个数要靠量。它不解释什么：引力、暗物质、为什么三代。**【叙述】** 粒子表放最后，当作清点。
- **例题**：例 1 第 2 条的交点：${s=\frac{\sqrt2\pi}{G_F}}$，$617\,\mathrm{GeV}$。例 2 预言 $m_W$：用 $\frac1{137}$ 得 $77.5\,\mathrm{GeV}$；用 $91\,\mathrm{GeV}$ 处量到的 $\frac1{128.9}$（当已知）得 $79.9$。和量到的还差 $0.5\%$，剩下的来自别的圈，顶夸克最大，这里不算。
- **量到的数**：$m_W=80.3625\pm0.0077\,\mathrm{GeV}$（2026 年 5 月的平均，不含 CDF）〔搜，粒子数据组综述〕。
- **题目点子**：
  1. ◇（思）**一张照片够不够？** 电子的能量约 $385\,\mathrm{MeV}$，沿着束流的方向。为什么从质子、中子的事例里不敢下结论，一个电子却够了？还有什么能冒充它？（本底约 $0.03$ 个〔记〕）碰巧看到一个的机会多大？
  2. ◇（中）**差了七个标准差的 W。** 2022 年 CDF 报 $80433.5\pm9.4\,\mathrm{MeV}$，别的实验平均是 $80362.5\pm7.7$〔搜〕。标题上的「七」是和理论比。和别的实验比，差几个？平均数该不该把它算进去？粒子数据组没有算，理由是什么？答：$5.8$ 个。
  3. ◇（难）**中微子跑了，W 怎样称？** 1983 年 1 月，五个事例：一个电子，对面少了一份动量〔搜〕。W 慢慢地飞，电子横着的动量最多是多少？为什么恰好在那个最大的数上堆得最多？答：$\frac{m_W}2$，约 $40\,\mathrm{GeV}$；方向均匀，投影到边上最密。他们就这样得到 $81\pm5$〔搜〕。
  4. ◆（易）**太阳为什么慢慢烧？** 两个质子相碰，要在碰上的一瞬间让一个变成中子。假如 $m_W$ 只有一半，反应快几倍？答：$G_F$ 变 4 倍，反应率 16 倍。太阳会先胀开再找新的平衡，寿命短得多。
  5. ◆（思）**为什么先在两个光子里看到希格斯？** 它变成两个光子的机会约千分之二，变成底夸克的过半。2012 年偏偏靠前一种。为什么？光子又不和质量打交道，这条路是怎么走通的？
- **篇幅**：紧。第 8 条只写一张表，不逐个介绍粒子。

### 3.17 `flavor-mixing` 三代的混合：CP 破坏和中微子（第 45 层，125 分钟）

- **开头的问题**：1973 年，实验室里只见过三种夸克。小林诚和益川敏英写了一篇短文，说至少要有六种。他们没有新数据，只做了一道数数题〔搜〕。
- **讲解主线**：
  1. 有确定质量的，和成对参加弱作用的，不是同一组。差一个酉矩阵 $V$。**【全】**
  2. 数一数：$n^2$ 个实数，各个夸克场的相位抹掉 $2n-1$ 个，剩 $\frac{n(n-1)}2$ 个角、$\frac{(n-1)(n-2)}2$ 个相位。**【全】** 两代、三代各剩几个，归例 1。
  3. 去不掉的相位等于正反粒子不对称：反粒子用 $V^*$。要看到它，得有两条路干涉。**【全】**
  4. 1964 年：长命的 $K$ 介子，该只变成三个 π，偏有一些变成了两个。$K^0$、$\bar K^0$ 的来回变，引两能级和 `qm.measurement` 例 2。
  5. 2001 年 $B$ 介子上验证；2025 年第一次在重子上看到（$5.2$ 个标准差）〔搜〕。可是这一份远不够解释宇宙里为什么没有反物质，**【叙述】**。
  6. 中微子也一样，角大得多。$n$ 种中微子的一般公式。**【全】** 两种的 `qm.measurement` 推过，不重讲。两个质量差，两种波长。
  7. 太阳里：电子多，只推电子中微子一把。密度慢慢变小，照 `qm.time-dependent-perturbation` p8 扫过共振，出来时全是第二种。高能的剩 $\sin^2\theta_{12}\approx0.31$，低能的剩约 $0.57$。**【全】**（绝热的条件引那道题）
  8. 还不知道的：哪种最重、相位多大、是不是自己的反粒子。2025 年 T2K 和 NOvA 合起来，两种排法都说不上占优；江门靠五十多千米外的反应堆，看能谱上细密的波纹来分〔搜〕。写稿时重查现状。
- **例题**：例 1 两代、三代的数数，把相位一个个抹掉：两代没有，三代恰好一个。例 2 戴维斯的罐子：$615$ 吨洗涤剂，每天多出 $0.48$ 个氩原子〔搜〕，氩的半衰期 35 天。一直等下去，罐里总共有几个？24 个。他要从六百吨里把它们数出来。
- **量到的数**：$\sin^2\theta_{12}=0.3092\pm0.0087$、${\Delta m^2_{21}=(7.50\pm0.12)\times10^{-5}\,\mathrm{eV^2}}$（江门，59 天的数据）〔搜，论文摘要〕。
- **题目点子**：
  1. ◇（中）**萨德伯里的三个数。** 2002 年，同一池重水，三种反应各量一个流量：只认电子中微子的 $1.76$，三种都认的 $5.09$，大多认电子的 $2.39$（单位 $10^6\,\mathrm{cm^{-2}s^{-1}}$）〔搜〕。第三种对另两种中微子的灵敏度是 $0.154$。三个数互相合不合？太阳出了毛病，还是中微子变了？答：另两种由中性流得 $3.33$，由散射得 $4.1$，在误差里相合；总数和太阳模型的一致。
  2. ◇（难）**死光了又活过来。** 1955 年派斯和皮乔尼说：中性 $K$ 介子飞久了，短命的那种死光，只剩长命的。让它穿过一块板，短命的又冒出来〔搜〕。为什么？板要是把 $\bar K^0$ 全吃掉、$K^0$ 全放过，冒出几成？答：四分之一。和两片正交的偏振片中间斜插一片是一回事。
  3. ◇（中）**五百分之一。** 1964 年普林斯顿的组在 $22700$ 个事例里找到 $45\pm9$ 个两体的〔搜，另一处写 $\pm10$〕。短命的那种平均飞几厘米就没了，离靶十七米还剩多少？答：约 $e^{-300}$。所以不可能是它们混进来的。还得排除什么？
  4. ◇（思）**为什么要第四种夸克。** 1970 年格拉肖、伊利奥普洛斯、马亚尼说，奇异夸克直接变成下夸克太少见，非得再有一种夸克来抵消。用 $V$ 是酉矩阵说明抵消。1974 年果然找到了。
  5. ◇（易）**少掉的百分之五。** 上夸克变成下夸克的机会是 μ 子那边的 $0.948$，变成奇异夸克的是 $0.050$〔由粒子数据组的矩阵元算，记，要核〕。加起来该是多少？1963 年卡比博看出是 1。今天加出来约 $0.998$，差两三个误差，还没有人说得清。
- **篇幅**：不紧。

### 3.18 `chiral-anomaly` 手征反常（第 45 层，115 分钟）

- **开头的问题**：一颗氢原子里，质子和电子的电荷互相抵消，准到 $10^{-21}$〔搜〕。一个由夸克搭成，一个是轻子，谁和谁商量过？
- **讲解主线**：
  1. 没有质量的电子，左手的和右手的各管各，个数各自守恒（诺特，经典）。
  2. 一维（引 `dirac-equation` 第 1 条）：能级是两条斜线，都填到零。加一个电场，所有状态一起往右挪：右手的多出来，左手的少掉。没有人造粒子，是「海」没有底。${\frac{\dd}{\dd t}(N_R-N_L)=\frac{qEL}{\pi}}$。**【全】**
  3. 三维加磁场：别的朗道能级成对，抵消。最低一级只有一个方向，正好是一维。乘上简并度，得 ${\frac{q^2}{2\pi^2}\vb E\cdot\vb B}$。**【全】**（能级引 `dirac-equation` 例 2，简并度引 `qm.aharonov-bohm` p6）
  4. 经典守恒的，量子化以后不守恒。这叫反常。它不是算错，换什么截断都躲不掉，**【思路】**。
  5. π⁰ 靠它变成两个光子：${\Gamma=\frac{\alpha^2m_\pi^3}{64\pi^3f_\pi^2}\Bigl(\frac{N_c}3\Bigr)^2}$。系数由第 3 条的量来，衔接处 **【思路】**。
  6. 规范场连着的流，不许有反常，不然理论自相矛盾。各种粒子的贡献要正好抵消。先写明两个条件：**中微子只有左手的，费米子的质量都从希格斯来**。逐条消掉未知数，三次方的那一条化成 $(Y_L+\frac12)^3=0$，只有一个解。**【全】** 于是质子的电荷正好等于正电子的。
  7. 话不能说过头。中微子要是有右手的伙伴，那一条就恒等于 0，电荷可以错开任意一点点。这时还得中微子是自己的反粒子，才定得死。接 `flavor-mixing` 第 8 条。
- **例题**：例 1 一代粒子的反常逐条加起来：${3\bigl(\frac23-\frac13\bigr)+0-1=0}$，三次方的那一条也核一遍。少了一种颜色，或少了轻子，都不行。例 2 π⁰ 的宽度，$7.75\,\mathrm{eV}$。
- **量到的数**：π⁰ 的宽度约 $7.8\,\mathrm{eV}$，误差 $1.5\%$〔搜〕。
- **题目点子**：
  1. ◇（中）**算对了，用的却是质子。** 1949 年，还没有夸克，斯坦伯格让 π⁰ 经过一圈质子变成两个光子，算出的寿命和今天的夸克模型一样〔搜〕。凑巧吗？答：${3\Bigl[\bigl(\frac23\bigr)^2-\bigl(\frac13\bigr)^2\Bigr]=1}$，正好等于一个质子的 $1^2$。
  2. ◇（难）**教科书说，它数出了三种颜色。** $N_c=1$ 时宽度只有 $0.86\,\mathrm{eV}$，差九倍，所以颜色有三种。2001 年贝尔和维泽说：不对〔搜，论文摘要〕。要是颜色有 5 种，原子又要中性，夸克的电荷该是多少？那时 π⁰ 的宽度呢？答：${Q_u=\frac12\bigl(1+\frac1{N_c}\bigr)}$，${Q_d=\frac12\bigl(\frac1{N_c}-1\bigr)}$，${N_c(Q_u^2-Q_d^2)=1}$，宽度一点不变。它数出的其实是电荷。
  3. ◇（易）**宇宙是被电荷撑开的吗？** 1959 年利特尔顿和邦迪猜，质子的电荷比电子大一点点，斥力就能撑开宇宙，他们取 $2\times10^{-18}$〔搜〕。氢原子之间斥力正好等于引力时，差多少？答：$9\times10^{-19}$。他们取的在界线上面，说得通。现在的上限呢？
  4. ◇（思）**π⁰ 本来不该衰变。** 1967 年，萨瑟兰、韦尔特曼由「左手右手各自守恒」推出 π⁰ 几乎不能变成两个光子〔记〕。可是它一诞生就变了。推理每一步都对，错在哪个前提？
  5. ◆（思）**物质也会消失吗？** 弱作用的反常使重子数也不守恒。特霍夫特 1976 年估出，机会约 $10^{-161}$。拿整个宇宙的核子和它的年龄来等，等得到一次吗？宇宙刚诞生、热到 $100\,\mathrm{GeV}$ 以上时呢？答：整个宇宙约 $10^{80}$ 个核子，等到今天也等不到一次。热到那样，可以从坎上翻过去，不用穿。
- **篇幅**：不紧。

---

### 段五　无穷大和强作用：发散的圈图怎样变成数，夸克为什么关得住？

### 3.19 `vacuum-polarization` 圈图、重整化和跑动的电荷（第 45 层，130 分钟）

- **开头的问题**：精细结构常数是 $\frac1{137.036}$，量到了十位以上。可是在能量 $91\,\mathrm{GeV}$ 的对撞机里，它是 $\frac1{129}$。常数怎么会变？
- **讲解主线**：
  1. 光子线中间可以冒出一对正负电子再合上。这是第一个圈，图里多一个没有定下来的动量。
  2. **先看一张图：吸收为什么能定折射。** 一个尖脉冲到来以前，各种频率的波正好全抵消。一副眼镜要是只吃掉其中一种频率、别的一概不动，抵消就坏了：脉冲还没到，眼镜后面先亮了。所以吃掉一种颜色，别的颜色一定得跟着错开相位。先看图，再写柯西积分。介质里的样子引 `em.dispersion#thm-oscillator-model`，提醒一句：那边的时间因子相反，$\operatorname{Im}$ 的正负号也相反。
  3. 真空的「吸收」有多大。放一个外加的、来回振的势，用黄金规则算每秒造出多少对正负电子，等于它丢掉的功率。得 ${\operatorname{Im}\Pi}$ 的大小是 $\frac\alpha3R(s)$，$R(s)$ 就是 `qed-processes` 第 5 条带质量的那个因子。**【全】**
  4. 由柯西积分公式，减一次：${\Delta\alpha(Q^2)=\frac{\alpha}{3\pi}Q^2\int_{4m^2}^\infty\frac{R(s)\,\dd s}{s(s+Q^2)}}$。**【全】**（$\Pi$ 除一条割线外解析，当已知）
  5. 不减，积分对数发散。照 3.0 的格式写三行：减掉的是无穷远处看到的电荷的改动；谁量过它，每一只库仑扭秤都量过；剩下的是两次测量的差。裸电荷一出场就说清它量不到。这就是电荷重整化，和 `lamb-shift` 减去质量是同一招。**【全】**
  6. 靠得近：${V(\vb q)=-\frac{4\pi\alpha}{\vb q^2}\Bigl(1+\frac{\alpha\vb q^2}{15\pi m^2}\Bigr)}$，s 态的能级跟着降。**【全】** 只推公式，数归点子 1。
  7. 离得更近、能量更高：${\frac1{\alpha(Q)}=\frac1\alpha-\frac1{3\pi}\sum N_cq^2\Bigl(\ln\frac{Q^2}{m^2}-\frac53\Bigr)}$。电子周围的虚粒子对像电介质，挡掉一部分电荷；钻进去，看到的更多。**【全】**
  8. 写成 $\mu\frac{\dd\alpha}{\dd\mu}=\frac{2\alpha^2}{3\pi}+\cdots$：不管从哪里起步，都走同一条线。这叫跑动的耦合。旁白：凝聚态 `real-space-renormalization` 把这类做法叫重整化群。
- **例题**：例 1 夸克算不准，就把量到的 $R$ 直接放进积分：三种轻子给 $0.0315$，强子给约 $0.0276$，合起来 $\frac1{128.9}$。例 2 μ 子氢：μ 子离核近两百倍，真空极化从配角变成主角，2s 反而比 2p 低约 $0.2\,\mathrm{eV}$。
- **量到的数**：$91\,\mathrm{GeV}$ 处的 $\frac1{129}$。没有第 6 条，氢的兰姆移位就对不上。
- **题目点子**：
  1. ◇（中）**猜对了原因，猜错了方向。** 1935 年尤林算出真空极化使 2s 移动。1938 年起有人看出氢的谱线不对劲。能不能归功于尤林？算出大小和方向，和兰姆 1947 年量到的 $+1058$ 比。答：$-27.1\,\mathrm{MHz}$，方向相反，大小四十分之一。可是现在的实验准到几千赫，少了它就差出去了。
  2. ◇（中）**朗道宣布场论死了。** 1955 年，朗道和波梅兰丘克指出，照这条公式，能量再高，$\alpha$ 会变成无穷大〔搜〕。只算电子，那是多高的能量？把标准模型里带电的费米子全算上呢？答：$10^{277}\,\mathrm{GeV}$；约 $10^{35}\,\mathrm{GeV}$。普朗克能量是 $10^{19}$。该不该为它发愁？他的推理漏了什么，等到 `asymptotic-freedom`。
  3. ◇（难）**只有轻子，还差三个标准差。** 2005 年 OPAL 只数小角度的正负电子散射，得 $Q^2$ 从 $1.81$ 到 $6.07\,\mathrm{GeV^2}$，$\Delta\alpha$ 变了 $(440\pm58\pm43\pm30)\times10^{-5}$〔搜，论文摘要〕。只算三种轻子该是多少？答：$202\times10^{-5}$，差 $3.0$ 个标准差。差的是谁？夸克。不撞出一个强子，也知道有夸克。
  4. ◇（易）**爱丁顿先说 136，后说 137。** 1930 年代他用一番论证「证明」${\frac1\alpha}$ 是整数〔记〕。在哪个能量上，$\frac1\alpha$ 正好是 136？答：只算电子约 $155\,\mathrm{MeV}$，加上 μ 子约 $135\,\mathrm{MeV}$。他两个数都对，只是没有说在哪里量。
  5. ◇（思）**光会不会撞上光？** 1935 年海森伯的学生欧拉算过〔记〕：能量低的时候，机会正比于能量的六次方。两支 5 毫瓦的绿激光笔对着照一米，多久撞上一次（低能的截面给出，光束粗 1 毫米）？答：约 $10^{29}$ 年。2019 年，对撞机让铅核擦肩而过，数到 59 次，本底 12 次〔搜〕。能量换成几个 $\mathrm{GeV}$，为什么就看得见？
- **篇幅**：紧。「哪些理论减得完」已经挪给 `electroweak-theory` 第 1 条，强子的一份做成了例 1。再超，例 2 压短。

### 3.20 `anomalous-moment` 反常磁矩（第 46 层，125 分钟）

- **开头的问题**：施温格的墓碑上刻着一个式子：$\frac\alpha{2\pi}$〔记〕。为什么一个人一生做了那么多事，墓碑上只留这一个分数？它回答的是 `dirac-equation` 留下的零头。
- **讲解主线**：
  1. 电子和外磁场的一般顶角，只有两个函数 $F_1$、$F_2$（戈登恒等式）。${g=2+2F_2(0)}$。**【全】**
  2. 一张图：电子放出光子，被磁场推一下，再收回光子。$F_1$ 发散，归到电荷里，正好抵掉，**【思路】**。$F_2$ 从头到尾是有限的。
  3. 四维积分的两件工具，只为它备：把几个分母合成一个（费曼参数），把能量的积分转到虚轴。**【全】**
  4. ${F_2(0)=\frac\alpha{2\pi}=0.0011614}$。**【全】**，约四页，分四步。每步开头写「这一步要扔掉什么、为什么扔得掉」。
  5. 高阶：$\bigl(\frac\alpha\pi\bigr)^n$ 前面的系数是 $\frac12$、$-0.3285$、$1.1812$、$-1.912$，图数 1、7、72、891。**【叙述】** 加到四阶，和实验合到小数点后十二位。
  6. 微扰级数迟早发散（`qm.perturbation-theory` p7，`feynman-diagrams` 点子 4），现在还远。
  7. μ 子：重粒子的贡献正比于 $\frac{m_\mu^2}{M^2}$，比电子灵敏四万多倍。2021 年理论和实验差 $4.2$ 个标准差；2025 年两边都更新了，差 $38(63)\times10^{-11}$，不到一个标准差〔搜〕。变的主要是理论：强子的那一份，由格点算的和由对撞数据算的不一样，这件事还没有了结。
- **例题**：例 1 第 4 条的计算。例 2 倒过来用：由电子自己的磁矩称出 $\frac1\alpha$。只用第一项得 $137.24$，加上第二项得 $137.034$。
- **量到的数**：电子 $0.001\,159\,652\,180\,59(13)$〔记，2023〕。
- **题目点子**：
  1. ◇（难）**算错七年，实验还「符合」。** 1950 年卡普勒斯和克罗尔算出二阶系数 $-2.973$，和 1949 年量到的 $1.001146(12)$ 严丝合缝。1956 年新实验给 $1.001165(11)$。1957 年彼得曼、佐默费尔德查出算错了，该是 $-0.328$〔搜，历史论文；误差记〕。把两种系数代进去，看各自离两次实验多远。答：$1.0011454$ 和 $1.0011596$。旧理论离旧实验近，离新实验 $1.8$ 个误差；新理论离旧实验也只差 $1.1$ 个误差。「符合」说明了什么？
  2. ◇（中）**先露馅的是氢。** 1947 年内夫、纳尔逊、拉比量氢的超精细，$1420.4\,\mathrm{MHz}$，比用 $g=2$ 算的大千分之一上下〔搜〕。用今天的常数，$g=2$ 给 $1418.84\,\mathrm{MHz}$。由此推 $\frac{g-2}2$。答：$1.10\times10^{-3}$。和 $\frac\alpha{2\pi}$ 还差 $5\%$，差在质子不是一个点、还有高阶。（当年算出的数更低，是常数不准，写稿时查。）
  3. ◇（易）**该不该为下一项发愁？** 1947 年 12 月施温格寄出一页纸，对上库施、弗利刚量到的 $0.00119(5)$〔搜、记〕。当时他要不要为下一项发愁？今天呢？算第二项、第三项各改动第几位。
  4. ◆（中）**等一个更准的 $\alpha$。** 用铯和用铷量出的 $\frac1\alpha$ 是 $137.035999046(27)$ 和 $137.035999206(11)$，差 $5.5$ 个标准差〔搜〕。代进理论，电子磁矩的预言差多少？比实验误差大几倍？答：$1.35\times10^{-12}$，10 倍。所以现在检验量子电动力学，卡在两个原子反冲实验谁对。
  5. ◇（思）**没有人重做实验，常数却变了。** 2006 年由电子磁矩定出 $\frac1\alpha=137.035999710(96)$。2007 年木下东一郎他们发现，四阶里没有闭合电子圈的 518 张图，并成 47 个积分，有 2 个处理错了，那个系数从约 $-1.728$〔记〕改成 $-1.914$〔搜〕。$\frac1\alpha$ 变成多少？答：小了 $6.4\times10^{-7}$，$137.035999070$。和点子 1 正好一对：这一回错的又是算的人。
- **篇幅**：会顶到上限。中间的代数放进证明块，读者可以跳过，只看四个小标题。

### 3.21 `asymptotic-freedom` 渐近自由（第 46 层，125 分钟）

- **开头的问题**：你重 60 公斤。把身体里的夸克一个个称出来，加在一起只有半公斤多。其余的是什么？
- **讲解主线**：
  1. 1960 年代末，斯坦福用电子猛撞质子，电子弹回来的样子，像撞上了几个自由自在的小颗粒。可是用多大的力，也没有把一个小颗粒撞出来过。抓得这样紧，怎么又这样自由？**【思路】** 数归点子 5。
  2. 真空里 $\varepsilon\mu=1$。电荷被挡掉（$\varepsilon>1$），就等于真空抗磁（$\mu<1$）。算磁的那边更容易。（抗磁、顺磁引 `em.magnetization`。）
  3. 真空的能量是零点能之和。加一个磁场，能级变成相对论的朗道能级。求和减积分，用欧拉-麦克劳林，留下 $B^2\ln$ 的一项。照 3.0 的格式写三行。**【全】**
  4. 每种自旋投影 $s$ 给磁化率的贡献，正比于 ${(-1)^{2S}(12s^2-1)}$。对玻色子，$-1$ 来自轨道，抗磁；$12s^2$ 来自自旋，顺磁，它要每份自旋都照 $g=2$ 移动能级：自旋 $\frac12$ 的由 `dirac-equation` 来，胶子的由 `non-abelian-gauge-fields` 第 4 条来。费米子的零点能是负的，整个反号。**【全】** 折成耦合跑动的系数，要乘 $-\frac13$：标量是 $+\frac13$。
  5. 自旋 $\frac12$：加起来是 $+\frac43$，和 `vacuum-polarization` 的一样，方法对上了。**【全】** 自旋 1、没有质量：$-\frac{22}3$，正负号翻了。胶子像小磁针，把真空变成顺磁的。没有质量、自旋 1 时最低一级会变成虚数的毛病，写明一句，不展开。
  6. 凑齐颜色：${b_0=11-\frac23n_f}$。**【全】** 朗道说场论总会撞上无穷大，这就是反例。
  7. ${\alpha_s(Q)=\frac{2\pi}{b_0\ln(Q/\Lambda)}}$。一个没有单位的数，换来了一个能量。**【全】** 照这个只算一圈的式子，$\Lambda$ 在 $0.1\,\mathrm{GeV}$ 上下（五味 $88$，三味约 $140\,\mathrm{MeV}$）；算得更细是两三百 $\mathrm{MeV}$。它的准数看约定。
  8. 回到开头：质子 $938\,\mathrm{MeV}$，三个夸克自己只占 $1\%$。其余是这个尺度。
- **例题**：例 1 第 3、4 条的计算，先做自旋 0，再做 $\frac12$。例 2 从 $\alpha_s(M_Z)=0.118$ 走到 τ 子的质量，得约 $0.28$（只算一圈），量到约 $0.31$。
- **量到的数**：从 $1.8\,\mathrm{GeV}$ 到 $1\,\mathrm{TeV}$ 以上，十几种实验落在一条曲线上。四股喷注的角分布给 $C_A=2.89\pm0.21$（统计误差两处写的不一，写稿时核），该是 3；胶子要是像光子一样不带颜色，就是 0。
- **题目点子**：
  1. ◇（难）**1965 年的 7。** 瓦尼亚申和捷连季耶夫算带电、有质量的自旋 1 粒子，系数是 $-7$，正负号和别人都相反。他们觉得荒唐，归罪于理论有病〔搜，希夫曼的回顾〕。用第 4 条验算这个 7。答：$s=+1,0,-1$，${\frac{11+11-1}3=7}$。没有质量时是 $\frac{22}3$，差的 $\frac13$ 就是吃进去的那个标量。他们没有算错。（1969 年赫里普洛维奇、1971 到 1972 年特霍夫特也得到过负号，1973 年格罗斯、维尔切克、波利策才说出它意味着什么，写进解答。）
  2. ◇（思）**质子为什么这样轻？** 1937 年狄拉克为一个大数发愁：两个质子之间，电的斥力是引力的约 $10^{36}$ 倍。他猜引力在变弱（那一半 `gr.einstein-field-equations` 问过，只回指）。换个问法：质子为什么只有普朗克质量的 $10^{19}$ 分之一？由 $\alpha_s(M_Z)$ 往上走到普朗克能量，$\frac1{\alpha_s}$ 是多少？再照第 7 条走回来。答：约 52，一点也不极端；强作用的尺度是普朗克能量的 $e^{-47}$，三万亿亿分之一上下。一个 52，放到指数上，就有了二十个零（维尔切克 2001 年起这样讲〔搜〕）。
  3. ◆（易）**夸克不能太多。** 夸克要有多少种，强作用就不再渐近自由？答：17 种。现在是 6 种。
  4. ◆（中）**质子对什么最敏感？** 高能处的 $\alpha_s$ 大 $1\%$，质子重多少？重夸克的质量不动，所以跨过它们时，$\frac{2\pi}{\alpha_s}$ 的改变量一路带到底，最后除的是三种轻夸克的 $b_0=9$。答：约 $5.9\%$。电子重 $1\%$ 呢？几乎不变。哪个数定下了你的体重？
  5. ◇（中）**卢瑟福的办法再用一次。** 1960 年代末，电子撞质子。电荷要是均匀抹开的，动量转移 $Q^2=4\,\mathrm{GeV^2}$ 时该比点状的少多少？用形状因子 $\bigl(1+\frac{Q^2}{0.71}\bigr)^{-2}$。答：约两千分之一。实际撞碎质子的电子几乎没有少。里面有什么？和 1911 年一条条对。
  6. ◇（难）**第三股。** 1979 年 6 月，汉堡的 TASSO 找到第一个三股喷注的事例，编号 13177〔搜〕。正负电子撞出夸克对，只该有两股。第三股为什么不会是又一对夸克？怎样由三股的能量看出它的自旋？为什么这样的事例大约占一成？
- **篇幅**：不紧，但是题多，写稿时挑 5 道。

### 3.22 `qm.path-integrals` 路径积分（第 36 层，125 分钟）

- **开头的问题**：1933 年狄拉克写道，从一处到另一处的振幅「相当于」$e^{iS/\hbar}$。几年后，费曼在普林斯顿的酒馆里遇见一位刚从欧洲来的客人耶勒。第二天在图书馆，耶勒把这篇文章翻给他看。费曼问：「相当于」是什么意思？他当场在黑板上算了起来〔原，诺贝尔演讲；年份〔记〕〕。
- **讲解主线**：
  1. 双缝加成三缝、十缝，再加几层屏，最后屏上全是缝：每条折线都算一份。
  2. 走一小步的振幅是 ${Ae^{iS/\hbar}}$，$A$ 由「推得出薛定谔方程」定下来：${A=\sqrt{\frac m{2\pi i\hbar\varepsilon}}}$。费曼的结论：不是相当于，是成正比。误差 $O(\varepsilon^2)$。**【全】** 条件写全：$V$ 光滑，$V'$、$V''$ 有界，波函数也光滑（菲涅耳积分引 `ca.jordan-lemma` p6）。边界情况：势有跳跃，误差大一些（拿台阶试，约 $\varepsilon^{1.25}$），照样趋于 0。
  3. 许多小步连乘，得对路径的求和。极限存不存在，**【叙述】**，写明照物理的办法用。始终用折线、有限步。
  4. 自由粒子的核。**【全】** 旁白：把 $t$ 换成 $-i\tau$，就是热传导的核。
  5. 经典极限：作用量不动的路附近，相位一致；别处互相抵消。定出「附近」有多宽。**【思路】** 还 `am.hamiltons-principle` p7。
  6. 作用量是二次式时，指数上只有经典的那条路。振子的核。**【全】**
  7. 虚时间：$\operatorname{tr}e^{-\beta\hat H}$ 是对一切闭合路径求和。一个量子粒子，等于一圈用弹簧串起来的珠子。用振子核对出 ${Z=\frac1{2\sinh(\beta\hbar\omega/2)}}$。**【全】**
  8. 隧穿：把势倒过来，经典的路就有了。指数和 WKB 的一样。**【思路】**
- **例题**：例 1 1975 年的中子干涉仪：一路高、一路低，由面积、波长算相位差的式子 ${\Delta\phi=\frac{2\pi m^2gA\lambda}{h^2}}$。例 2 液氦里的一个原子。$2.17\,\mathrm K$ 时热波长 $5.9\,\text{Å}$，可是圈的半径只约 $1.2\,\text{Å}$，比间距 $3.6\,\text{Å}$ 小。换头看的不是圈够不够大，是权重：每个原子挪到邻居那里，乘 $e^{-\pi d^2/\lambda^2}$，在 $2.17\,\mathrm K$ 是 $0.32$，两个对换是 $0.1$，不再小得可以不管。（一样的玻色子，圈可以首尾换接，当已知。）
- **量到的数**：中子的引力相位。
- **题目点子**：
  1. ◇（难）**费曼的路有多皱？** 每一小步 $\varepsilon$ 约走 $\sqrt{\frac{\hbar\varepsilon}m}$，步子切成一半，总路程变 $\sqrt2$ 倍，没有速度可言（和佩兰 1909 年说布朗运动没有切线是一个意思）。电子的 $\varepsilon$ 切到多细，路就比光还快？答：$1.3\times10^{-21}\,\mathrm s$，那一步正好走 $386\,\mathrm{fm}$，就是 `klein-paradox` 的 $\bar\lambda$。式子自己说出了它在哪里不能用。
  2. ◇（中）**中子知道重力吗？** 1975 年科莱拉、奥弗豪瑟、沃纳转动干涉仪，使一路高一路低。取 $1.445\,\text{Å}$、$10.13\,\mathrm{cm^2}$，差多少条纹？答：约 $58\,\mathrm{rad}$，9 条（两个数〔记〕，没有查到，写稿时核原文）。追问：式子里有 $m$，等效原理还对吗？
  3. ◆（易）**电子和灰尘。** 从一处走到另一处，中间最多偏出多远，相位才差到 $\pi$？取 ${x=x_0\sin\frac{\pi t}T}$。答：${x_0=\sqrt{\frac{4\hbar T}{\pi m}}}$。电子走 $10\,\mathrm{ns}$ 是 $1.2\,\mu\mathrm m$，一微克的灰尘走一秒是 $4\times10^{-13}\,\mathrm m$。所以看不到灰尘「走许多条路」。
  4. ◇（中）**氢比氦轻一半，为什么没有超流的液氢？** 1972 年金兹堡和索比亚宁问的〔搜〕。照例 2 的权重算：氢冻住的 $13.8$ 开时是多少？要和液氦在 $2.17$ 开时一样，得冷到几开？答：$0.03$，只有液氦的十分之一；约 $4.5$ 开。它先冻上了。2025 年有人把十几个氢分子藏进 $0.4$ 开的氦滴，转起来真的没有阻力〔搜〕。
  5. ◆（思）**圆环上绕了几圈。** 路按绕过的圈数分类，每类可以另乘一个相位。哪些乘法不和「先走一段、再走一段」冲突？答：只有 $e^{in\theta}$。$\theta$ 就是环里的磁通量，正是阿哈罗诺夫-玻姆（回指 `qm.aharonov-bohm`）。
- **篇幅**：会顶到上限。退路：第 8 条压成一段。

### 3.23 `quark-confinement` 格点上的场和夸克禁闭（第 47 层，125 分钟）

- **开头的问题**：1977 年，斯坦福的一个组把铌球浮在磁场上量电荷。三个球，读数是 $+0.337\pm0.009$、$-0.001\pm0.025$、$-0.331\pm0.070$ 个电子电荷〔搜，论文摘要〕。找到夸克了吗？（正文交代：还有五个处理过的球都接近 0，别的组重做，没有看到。）
- **讲解主线**：
  1. 耦合大了，图不管用。回到路径积分：每个时空点一个积分。
  2. 用虚时间，$e^{iS}$ 变成 $e^{-S}$：四维的量子场，就是四维的统计力学。**【全】**（自由标量场，从 `path-integrals` 的一圈珠子推广；高斯积分带源的公式先从 $n$ 个变量做起）
  3. 规范场放在格子的边上，每条边一个群元素；四条边围一格，绕一圈乘起来，就是场强。**【全】**
  4. 威尔逊圈：一对夸克造出来、拉开 $r$、过了 $T$ 再合上。夸克当作不动的，也没有会动的夸克时，${\langle W\rangle\sim e^{-V(r)T}}$。**【全】** 面积律就是 $V=\sigma r$，周长律就是关不住。
  5. 每条边只取 $\pm1$ 的最小模型：二维准确可解，${\langle W\rangle=(\tanh\beta)^A}$。**【全】** 高维强耦合时，头一项一样。$\SU(3)$ 照样，**【思路】**。
  6. 弱耦合会不会忽然变成另一相？数值上没有；一般的证明还没有，是百万美元的那道题。**【叙述】**
  7. 弦有多紧。拉断了就多出一对夸克，引 `qm.bound-states` p7。这时圈再大也变回周长律，夸克照样关着：回头指一句第 4 条的条件。转着的弦 $J=\frac{M^2}{2\pi\sigma}$。**【全】** 数归点子 2。
  8. 用计算机摇：每条边随机地换。2008 年算出质子的质量，只用了三个输入，误差几个百分点〔记〕；2015 年算出中子比质子重多少〔搜〕。
- **例题**：例 1 二维 $\pm1$ 模型从头算。例 2 **最高的温度**（哈格多恩 1965〔记〕）：弦长一截要能量 $\sigma L$，多出的走法有 $z^{L/a}$ 种。冷的时候短的合算，热到 ${T=\frac{\sigma a}{\ln z}}$，再长也不花钱，夸克散了。格点算出约 $155\,\mathrm{MeV}$〔记〕。对撞机里的夸克胶子等离子体就是它。（$a$、$z$ 是粗估里自己挑的：$z=5$ 时要取 $a\approx0.27\,\mathrm{fm}$ 才对上，写明。）
- **量到的数**：$\rho$、$a_2$、$\rho_3$、$a_4$ 的 $M^2$ 对自旋一画是一条直线（斜率归点子 2）。
- **题目点子**：
  1. ◇（思）**一滴油里也没有。** 有人查了硅油，$2\times10^{20}$ 个核子里不到一个散着的夸克〔搜〕。一个也没看到，凭什么敢写上限？拿这个上限去算一桶海水（10 升），最多还能藏多少个？答：约三千万个。「没有看到」和「没有」差得还远。
  2. ◇（中）**一条画了六十年的直线。** 1962 年丘和弗劳奇把粒子的自旋对质量平方画图。四个质量是 $0.775$、$1.318$、$1.689$、$1.967\,\mathrm{GeV}$，自旋 1 到 4。求斜率，再求弦的张力是几吨。答：$0.915\,\mathrm{GeV^{-2}}$，$0.88\,\mathrm{GeV/fm}$，约 $14$ 吨。为什么夸克的质量不用知道？
  3. ◇（难）**1971 年韦格纳的模型。** 每条边 $\pm1$，换任何一个格点周围的正负号，能量不变。它没有磁化，却有相变。没有磁化，怎样分两相？答：看圈，面积律还是周长律。
  4. ◆（思）**中子要是轻一点点。** 2015 年的格点计算说，中子比质子重，夸克质量之差给 $+2.52$，电荷给 $-1.00\,\mathrm{MeV}$〔搜〕。两种轻夸克一样重时会怎样？答：质子重 $1\,\mathrm{MeV}$，氢原子里的质子会吃掉电子。没有水，没有恒星的今天。
  5. ◆（易）**拉开一毫米要多少能量？** 设弦不断，每拉开 $1\,\mathrm{fm}$ 要 $1\,\mathrm{GeV}$。答：$160\,\mathrm J$，够把一只苹果举起一百多米。一对夸克之间哪里来这么多能量？所以它早早断了。
- **篇幅**：不紧。

---

## 4. 和已写小节的衔接

### 4.1 许诺过的，谁还

行号是 2026-12-25 的，文件改过以后按原话找。

| 许诺在哪里 | 谁还 | 还多少 |
| --- | --- | --- |
| `qm.identical-particles:101`、`:103`；`tp.quantum-statistics` yaml:384、:408（自旋统计） | `dirac-field` 第 2、3、5、6 条 | 自旋 0、$\frac12$ 证全，一般的只叙述，要写明 |
| `qm.spin:282`（$g=2$ 和零头） | `dirac-equation` 第 5 条；`anomalous-moment` | 全还 |
| `qm.fine-structure:147`、`:152`（三项、达尔文项） | `dirac-equation` 第 6 条 | 自旋-轨道全还，达尔文项仍只叙述，写明 |
| `qm.fine-structure:296`、yaml:420（兰姆移位、无穷大） | `lamb-shift`，零头归 `vacuum-polarization` | 算到 $1040$，差的来源说清 |
| `qm.radiative-transitions:125`、`:236`、`:238`；`qm.hydrogen-energy-levels:319`、`qm.stationary-states:194`、`qm.fermi-golden-rule:26` | `photon-field` 第 3、4、5 条 | 全还 |
| `tp.quantum-statistics` p8（4）（相干态、泊松） | `photon-field` 第 6 条 | 全还；它不在链上，回指当旁白 |
| `qm.adding-angular-momenta:343`（两个还是三个光子） | `dirac-field` 例 2；`pair-annihilation` 第 5 条 | 全还 |
| `qm.adding-angular-momenta:363`（湮灭的那一份） | 不还 | `pair-annihilation` 提一句 |
| `qm.born-approximation:274`（一样的粒子散射） | `feynman-diagrams` 第 6 条、点子 5 | 全还 |
| `qm.schrodinger-equation` p7（换了读法） | `scalar-field-quantization` 第 7 条 | 全还 |
| `qm.time-evolution` p7（「借能量」站不住） | `propagators` 第 4 条 | 全还 |
| `qm.perturbation-theory` p7（级数多半发散） | `feynman-diagrams` 点子 4、`anomalous-moment` 第 6 条 | 用一个数看见，不证 |
| `qm.spin-precession` p8（4）（没见过的粒子） | `anomalous-moment` 第 7 条 | 照 2025 年的现状写 |
| `am.field-lagrangian` p8（电磁场的密度） | `non-abelian-gauge-fields` 第 2 条 | 变分出麦克斯韦方程 |
| `am.hamiltons-principle` p7（更深的解释） | `path-integrals` 第 5 条 | 全还 |
| `tp.photon-gas:159`（卡西米尔） | `casimir-effect` | 全还 |
| `rep.lorentz-representations`（决定稿写明方程、规范场不讲） | `dirac-equation` 第 2、3 条；`non-abelian-gauge-fields` | 全还 |

### 4.2 只引，不重讲

- 四个矩阵为什么要四行（`la.hermitian-unitary` p3、`qm.spin` p5、`rep.regular-representation` p6）。
- 克莱因-戈尔登的 $|\psi|^2$ 和 $Q$（`qm.schrodinger-equation` p7）。`klein-paradox` 只补负能和台阶。
- $-\frac1{360}$（`an.euler-maclaurin` p8）；朗道能级和简并度（`qm.aharonov-bohm` p6）；磁单极子（p8）。
- 两种中微子的振荡（`qm.measurement` 例 2）；断弦、粲偶素（`qm.bound-states` p7）；Z 的峰和三种中微子（`ca.real-integrals` p7）；自由电子不能放光（`sr.relativistic-collisions` p6）；康普顿公式（`qm.compton-scattering`）。
- 吴健雄的实验（`qm.symmetries` p7）：不在链上，写成当已知。
- 汤川、μ 子氢的质子半径、μ 子 $g-2$ 的量法、外尔 1918 年和爱因斯坦的争论（`dg.levi-civita-connection` p8）、换汇（`dg.exterior-derivative` p8）、铅核擦肩而过变成金（`em` 运动点电荷的场 p1），都用掉了。这里换了角度或只回指。
- 费曼的故事站里用得够多。拿他当主角的只留三处：`path-integrals` 和 `feynman-diagrams` 的开头，`scalar-field-quantization` 点子 1。别处换别人。

### 4.3 和凝聚态那一份分工

| 题材 | 归谁 | 另一边怎样提 |
| --- | --- | --- |
| 产生、湮灭算符 | `qm.second-quantization`，写在本稿 | 凝聚态直接列前置 |
| 序参量、自发对称破缺 | 凝聚态 `landau-theory` 下定义 | `spontaneous-symmetry-breaking` 列它为前置。戈德斯通定理由本领域证 |
| 自旋波、「铁磁体只有一种波」 | 凝聚态 `spin-waves` 正文 | 本领域点子 3 只问「少一种」和「$\omega\propto k^2$」为什么总在一起 |
| 迈斯纳效应、穿透深度 | 凝聚态 `meissner-effect` | 本领域一句「光子在超导体里变重」。安德森统一写 1963 年（文章 1962 年 11 月收到） |
| 重整化群、不动点、并块 | 凝聚态 `real-space-renormalization` 下定义 | 本领域只讲「跑动的耦合」 |
| 一维的狄拉克方程、质量变号 | 方程写在 `dirac-equation` 第 1 条 | 凝聚态的 `tight-binding`、`chern-insulators` 不以它为前置，自己写两行，旁白互指 |
| 石墨烯里的克莱因隧穿 | 凝聚态，旁白 | 本领域不出题 |
| 近藤效应 | 两边都不讲 | 凝聚态提一句：和 `asymptotic-freedom` 是同一种公式 |
| $\pm1$ 的规范模型 | 本领域 `quark-confinement` | 凝聚态要是讲拓扑序，引它 |

### 4.4 收尾要动的已写小节

都撤得回，写完那一波再动。改正文的退回 `written`，随那一批复核。

1. 4.1 表里各处「这里不证」「这里不讲」后面补一句链接，指到还账的那一节。
2. `qm.spin-precession` p8 说的是 2021 年的差。要不要加一句 2025 年的现状，写 `anomalous-moment` 时定。
3. `an.euler-maclaurin` p8、`dg.exterior-derivative` p8 各加一句回指，可加可不加。
4. 全站扫一次旁白里的「传播子」「重整化」「反常磁矩」「路径积分」，照规矩 C 补标术语。

---

## 5. 术语、记号、单位制

### 5.1 单位制

- **自然单位 $\hbar=c=1$，从 `scalar-field-quantization` 起用。** `klein-paradox` 全用 SI，末尾拿一段讲怎样换：
  $$\hbar c=197.327\,\mathrm{MeV\cdot fm},\qquad 1\,\mathrm{GeV^{-2}}=0.3894\,\mathrm{mb},\qquad \frac{\hbar}{1\,\mathrm{GeV}}=6.58\times10^{-25}\,\mathrm s .$$
- 理由：全站一直写 $\hbar$、$c$。可是从散射振幅起，每个式子要多背五六个因子，读者看不见结构。
- 规矩两条。定理卡片里凡是要和前面已写小节对照的（自发辐射、卡西米尔、兰姆移位），自然单位和 SI 各写一遍。每个和实验比的数，都换回去算。
- `qm.second-quantization`、`qm.path-integrals` 属于量子力学，照旧用 SI。
- 电磁用 $\varepsilon_0=\mu_0=1$，${\alpha=\frac{e^2}{4\pi}}$，和 SI 的 ${\alpha=\frac{e^2}{4\pi\varepsilon_0\hbar c}}$ 是同一个数。

### 5.2 记号（全领域一种约定，核稿逐条对过站内，合）

- 度规 $(+,-,-,-)$，$p\cdot x=Et-\vb p\cdot\vb x$，和狭义相对论一样。时间因子 $e^{-iEt}$，和量子力学一样，和电磁学的 $e^{i\omega t}$ 相反。`vacuum-polarization` 讲「吸收」时要提醒。
- 协变导数 ${D_\mu=\partial_\mu+iqA_\mu}$。它由站内的 ${\Psi'=e^{iq\chi/\hbar}\Psi}$、${A^\mu\to A^\mu-\partial^\mu\chi}$ 定下来。电子 $q=-e$，$e>0$。顶角因子 $-iq\gamma^\mu$，$\mathcal L=-j_\mu A^\mu$。
- 杨-米尔斯：${D_\mu=\partial_\mu+igA^a_\mu T^a}$，${F^a_{\mu\nu}=\partial_\mu A^a_\nu-\partial_\nu A^a_\mu-gf^{abc}A^b_\mu A^c_\nu}$。教科书有一半写反号，正文提一句。
- 升降算符改写成 $\hat a^\dagger$、$\hat a$。`second-quantization` 开头写一句对照：$\hat a_+$ 就是 $\hat a^\dagger$，$\hat a_-$ 就是 $\hat a$。费米子用 $\hat c$，狄拉克场用 $\hat b$、$\hat d$。
- 归一化：箱子里 $[\hat a_{\vb k},\hat a^\dagger_{\vb k'}]=\delta_{\vb k\vb k'}$，先在箱子里推。箱子放大后 ${[\hat a_{\vb p},\hat a^\dagger_{\vb q}]=(2\pi)^3\delta^3(\vb p-\vb q)}$，${\ket{\vb p}=\sqrt{2E}\,\hat a^\dagger_{\vb p}\ket0}$。旋量 ${\bar uu=2m}$。振幅 $S=1+i(2\pi)^4\delta^4\mathcal M$。站内动量右矢归一化成 $\delta(p-p')$，两边的对照表放 `decay-rates`。
- $\gamma$ 矩阵用手征表示，${\psi=(\psi_L,\psi_R)}$。推进下 ${\psi_R\mapsto A\psi_R}$、${\psi_L\mapsto(A^\dagger)^{-1}\psi_L}$，和 `rep.lorentz-representations` 的决定稿合。那一节还没写完，写稿时照落盘的核。
- 希格斯：$\phi=\frac{v+h}{\sqrt2}$，$v=246\,\mathrm{GeV}$，$y=\frac mv$，$m_A=qv$，$m_H=\sqrt{2\lambda}v$。
- 场算符戴帽子，到 `feynman-diagrams` 起不戴，写明一句。不用费曼的斜线记号，写全 $\gamma^\mu p_\mu$。
- 一个字母两处用的当场说明：$s$ 是自旋投影，也是质心能量的平方；$\Lambda$ 是强作用的尺度，也是「点状」检验里的截断；$\phi$ 是场，也是角。
- 作用量写 $S$，散射矩阵也写 $S$。同一节里撞上时，作用量照狭义相对论写 $\mathcal S$。
- 宏：从量子力学照抄 `\ket`、`\bra`、`\braket`、`\mel`、`\expval`、`\comm`、`\dd`、`\dv`、`\pdv`、`\vb`、`\uv`、`\tr`、`\kB`，从群表示论照抄 `\SU`、`\SO`、`\su`、`\SL`，一字不差。

### 5.3 术语表（进表的）

`physics.quantum-mechanics.` 下面：

- `second-quantization`：`second-quantization` 二次量子化 second quantization、`creation-operator` 产生算符 creation operator、`annihilation-operator` 湮灭算符 annihilation operator、`field-operator` 场算符 field operator、`fermi-sea` 费米海 Fermi sea
- `path-integrals`：`path-integral` 路径积分 path integral、`imaginary-time` 虚时间 imaginary time

`physics.quantum-field-theory.` 下面：

- `klein-paradox`：`klein-gordon-equation` 克莱因-戈尔登方程、`klein-paradox` 克莱因佯谬、`schwinger-field` 临界电场 Schwinger critical field、`natural-units` 自然单位
- `scalar-field-quantization`：`quantum-field` 量子场、`field-quantum` 场的量子、`conserved-current` 守恒流、`antiparticle` 反粒子
- `photon-field`：`coherent-state` 相干态。`casimir-effect`：`casimir-effect` 卡西米尔效应。`lamb-shift`：`mass-renormalization` 质量重整化
- `propagators`：`propagator` 传播子、`microcausality` 微观因果
- `dirac-equation`：`weyl-equation` 外尔方程、`dirac-equation` 狄拉克方程、`dirac-sea` 狄拉克海
- `dirac-field`：`spin-statistics-theorem` 自旋统计定理、`charge-conjugation` 电荷共轭、`cpt-theorem` CPT 定理
- `decay-rates`：`time-ordering` 编时、`s-matrix` 散射矩阵、`invariant-phase-space` 不变相空间
- `feynman-diagrams`：`wick-theorem` 维克定理、`feynman-diagram` 费曼图。`qed-processes`：`quantum-electrodynamics` 量子电动力学、`quark` 夸克、`color-charge` 颜色
- `pair-annihilation`：`thomson-cross-section` 汤姆孙截面、`pair-production` 对产生、`crossing` 交叉对称
- `non-abelian-gauge-fields`：`gauge-principle` 规范原理、`yang-mills-field` 杨-米尔斯场、`gluon` 胶子
- `spontaneous-symmetry-breaking`：`goldstone-boson` 戈德斯通粒子、`higgs-mechanism` 希格斯机制
- `electroweak-theory`：`fermi-constant` 费米常数、`weak-mixing-angle` 弱混合角、`standard-model` 标准模型
- `flavor-mixing`：`mixing-matrix` 混合矩阵、`cp-violation` CP 破坏。`chiral-anomaly`：`chirality` 手征、`anomaly` 反常
- `vacuum-polarization`：`vacuum-polarization` 真空极化、`charge-renormalization` 电荷重整化、`running-coupling` 跑动的耦合。`anomalous-moment`：`anomalous-magnetic-moment` 反常磁矩
- `asymptotic-freedom`：`asymptotic-freedom` 渐近自由、`qcd-scale` 强作用的尺度。`quark-confinement`：`lattice-gauge-theory` 格点规范场、`wilson-loop` 威尔逊圈、`confinement` 禁闭

要分开的：

- 「光子」「费米子」「玻色子」「汤川势」「能级宽度」「占据数」「精细结构常数」量子力学已进表，不再进。
- 「规范变换」电磁学已进表，这里不再进，「规范原理」另立。
- 「外尔旋量」「狄拉克旋量」归群表示论。「序参量」「自发对称破缺」「重整化群」归凝聚态。
- 「反常」和电磁学的「反常色散」、量子力学的「反常塞曼」不是一回事，说一句。「传播子」和偏微分方程的「有限传播速度」不相干。

---

## 6. 要用户定的

**第 1 条　23 个小节 id（撤不回）**

- 甲（推荐）：全建。清单就是 1.1 的表：量子力学 2 个，新领域 21 个。
- 乙：想少一点。只能从后面没有别的节靠着的 6 节里删（2.3 最后一条），先删 `casimir-effect`，把力的公式挪进 `photon-field` 的例题；再删 `chiral-anomaly`。各省两小时，少了的是「镜子在真空里相吸」和「原子为什么不带电」。
- `pair-annihilation` 是核稿时拆出来的。不拆，`qed-processes` 要写到 170 分钟，过线。

**第 2 条　自然单位用不用（写了几节以后很难回头）**

- 甲（推荐）：从 `scalar-field-quantization` 起用 $\hbar=c=1$。旧节对得上的定理两种单位都写，每个实验数都换回去算。
- 乙：全领域照旧写 $\hbar$、$c$。和前面九个物理领域一致，代价是散射振幅、截面、圈图的式子都长出一截，也和所有的教科书、论文对不上。

**第 3 条　要不要加一节「黑洞会不会发光」（新 id，撤不回）**

- 甲（推荐）：这一批不加。它要 `propagators` 和广义相对论的 `black-holes`，等这两边都写稳了再单加，不影响现在的任何一节。
- 乙：现在就加，约 120 分钟，排在第 4 波以后。它对读者的吸引力在前三名，核稿建议「要加节，先加它」。

---

## 7. 故意不讲的，以后再加

- **严格的那一面**：场是什么样的数学对象、微扰级数的意义、散射矩阵怎样由场推出来（LSZ）、重整化对各阶都行的证明。正文写明「照物理的办法用」。
- **非阿贝尔场怎样量子化**：鬼场、BRST。只叙述有这件事。
- **费米子的路径积分、格拉斯曼数**：格点那节不放夸克场，整章用不到。
- **两圈以上的计算**、整套的有效场论、手征微扰论、部分子分布怎样演化。
- **瞬子、θ 角、强 CP 问题、轴子**；大统一、质子衰变、超对称、弦。将来可以合成一节「标准模型以外：质子会不会衰变」，前置 `electroweak-theory`、`asymptotic-freedom`。
- **弯曲时空里的场**：霍金辐射、安鲁效应、暴胀的种子。见第 6 节第 3 条。
- **线性响应、克拉默斯-克勒尼希单开一节**：以后可以叫 `linear-response`，接在 `em.dispersion`、`ca.cauchy-principal-value` 后面。那时 `vacuum-polarization` 第 2 条改成引。
- **量子光学**：压缩光、腔里的原子、退相干。留给 `quantum-optics`，`photon-field` 只讲到相干态和单光子。
- **共形场论、临界点上的场论**：留给以后的统计力学。

---

## 8. 史料和数据：核到哪一步

### 8.1 打开原文读到的〔原〕

- 费曼 1965 年诺贝尔演讲（华盛顿大学课程页上的副本，`faculty.washington.edu/seattle/physics541/2012-feynman-diagrams/feynman-nobel.pdf`）：酒馆里的耶勒和「相当于」；惠勒的电话、正电子没有那么多、「也许藏在质子里」；斯洛特尼克六个月对一个晚上，他只有 $Q\to0$ 的值。
- 格朗吉耶、罗歇、阿斯佩 1986（伊利诺伊大学课程页上的副本）：每秒 $8800$、两边各 $5$、5 小时、9 次、经典至少 50 次、$0.18\pm0.06$。
- 拉莫罗 2010 年回顾（arXiv:1008.3640）：精度 5%，准确度未知，球面半径弄错使力低约 10%，金属修正 10% 到 30%，题目用「演示」。

### 8.2 只看到摘要或搜索转述的〔搜〕

| 事 | 来源 |
| --- | --- |
| μ 子 $g-2$ | 理论 arXiv:2505.21476；实验最终值 2025 年 6 月，arXiv:2606.17323 |
| 卡普勒斯-克罗尔的错 | arXiv:2010.10345 |
| 四阶系数改错，$-1.914$ | arXiv:0706.3496、0801.0028。旧值 $-1.728$ 没有查到 |
| 第 13 号脚注 | arXiv:hep-ph/0101197；webofstories.com 的口述。$\frac16$ 要核费曼 1949 原文 |
| 贝特的火车、$1040$、$17.8$ | physicstoday.aip.org「Hans Bethe and quantum electrodynamics」；physics.umd.edu 上的贝特 1947 |
| 达姆施塔特的正电子线 | arXiv:0910.0974、nucl-ex/0004009 |
| E144：$106\pm14$、$46.6\,\mathrm{GeV}$、$527\,\mathrm{nm}$ | osti.gov/biblio/491608；PRL 79, 1626。随光强的 $5.1\pm0.2$ 次方见综述 arXiv:0910.0974 |
| 六十亿赫兹的薄片 | nature.com/articles/nature08967 |
| 迪克、两个钡离子 | research.ibm.com 的论文目录：$+1.5\%$、$-1.2\%$ |
| 卡西米尔的电子、博耶的正负号 | arXiv:hep-th/9901011、hep-th/9811054 |
| 船的故事 | nature.com/articles/news060501-7 只看到摘要；原书没有查到 |
| 泡利的月亮 | arXiv:gr-qc/0208027。$31\,\mathrm{km}$ 自己算出来的，和二手文献一致 |
| 费米的两个原子 | arXiv:hep-th/9403027、quant-ph/9707016 |
| 扭秤 | arXiv:2002.11761 |
| 麦克斯韦停笔 | arXiv:1709.06876 引的原话 |
| 赵忠尧 | encyclopedia.com 的传记；论文 Phys. Rev. 36, 1519 打不开。「四成」「$0.5\,\mathrm{MeV}$」没有查实，去加州理工网站上他的学位论文里取数 |
| 兰伯格-斯诺、VIP | arXiv:1804.04446、1705.02165 |
| 自旋 1 变不成两个光子 | en.wikipedia.org「Landau–Yang theorem」；arXiv:1309.0721 |
| 反质子氦 | arXiv:0709.1408；jstage.jst.go.jp（pjab 96-10） |
| $\pi\to e\nu$ 的历史、PIENU | home.cern「CERN70: A first discovery」；PRL 1, 247；arXiv:1506.05845 |
| 中子寿命的争论 | cerncourier.com「The beam-bottle debate at PSI」，2026 年 1 月 |
| 1948 年的中子撞质子 | 伯克利实验室报告（escholarship.org），Phys. Rev. 75, 555（1949）。两个截面的数还没有取 |
| 莫特和查德威克 1930 | scilit.net 上的论文条目 |
| 喷注的角分布 | LBL-4287，1975（$0.78\pm0.12$）；arXiv:1012.2288（$0.97\pm0.14$） |
| 剑桥电子加速器的 $4.9\pm1.1$、$6.2\pm1.6$ | 定稿时搜到的转述，来源在 arXiv:2507.14275、hep-ex/0306039 一类的回顾里。写稿时逐字核 |
| 埃利斯 1974 年的表 | 只查到有这张表；表里两头的数、韩和南部的 $R=4$ 是记得的、自己算的 |
| 日冕的暗线、格罗特里安 1931 | arXiv:2103.02369 一类的回顾 |
| 银河系中心的 $473\pm30$、$485\pm35$，1978 年的 $510.7\pm0.5$ | arXiv:1009.4620 等综述。另一处写 $476\pm24$ |
| 三重态电子偶素 2003 年的值 | arXiv:hep-ph/0506213、physicsworld.com |
| STAR 的 6085 对、拉索的 $13\,\mathrm{TeV}$ | PRL 127, 052302；arXiv:2310.08845 |
| 泡利和杨振宁 | arXiv:hep-ph/9609230；泡利给派斯的信 1953 年 12 月 6 日 |
| 普皮的三角形 | cerncourier.com「Puppi: promoting new horizons in physics」 |
| 李政道、杨振宁 1955 | 定稿时搜到的转述（arXiv:1901.11163、1005.3250）：用厄特沃什的数据给界线。界线的数各处不一 |
| 夸克质量之比 $25.9$ | arXiv:hep-ph/9609467 |
| 1974 年的墙 | arXiv:1703.02576 的综述 |
| 真空的寿命 | 期刊和 arXiv 摘要页是 $10^{139}$ 年，2018 年 5 月改的一版是 $10^{161}$ 年 |
| 气泡室的电子、UA1、W 的质量 | home.cern「Forty years of neutral currents」；arXiv:2307.02921；粒子数据组 2026 年综述 |
| 小林-益川、克罗宁-菲奇、$K$ 介子再生 | JAXA 的访谈；斯坦福哲学百科「Experiment in Physics」；link.springer.com/article/10.1007/BF02904480 |
| 萨德伯里、戴维斯 | arXiv:nucl-ex/0204008、hep-ex/0509024；hep-ph/0303075 |
| 江门、T2K-NOvA | arXiv:2511.14593，《自然》2026 年 6 月；《自然》646, 818（2025） |
| 数颜色、斯坦伯格、π⁰ 宽度 | arXiv:hep-ph/0105258；1112.4809；Science 2020，doi 10.1126/science.aay6641 |
| 电荷相等的上限、利特尔顿-邦迪 | arXiv:1102.2766；Nature 184, 892 |
| OPAL 的跑动、光撞光 | arXiv:hep-ex/0505072；PRL 123, 052001 |
| 瓦尼亚申-捷连季耶夫 | arXiv:2203.12030（希夫曼） |
| 质子为什么轻 | arXiv:hep-ph/0201222；*Physics Today* 2001 年 6 月 |
| 铌球、散着的夸克 | PRL 38, 1011 的摘要；en.wikipedia.org「Oil drop experiment」 |
| 泰勒的暗光、九章、氢的超流 | cudl.lib.cam.ac.uk；pubmed 33273064；arXiv:1206.3035 和 science.ubc.ca 2025 年 2 月的新闻 |

### 8.3 只凭记忆的〔记〕，写稿前必须核

约当-克莱因 1927、约当 1926、奥本海默 1930、索特 1931 和玻尔的猜测、铀的 1s 移位 $460\,\mathrm{eV}$、泡利劝斯特恩、兰姆和斯库利 1969、中子干涉仪的波长和面积（核稿时专门查过，没有查到）、安德森的原话、萨瑟兰-韦尔特曼 1967、施温格的墓碑、希格斯的退稿、哈格多恩 1965、欧拉 1935、香蕉的活度、汉堡量 μ 子对的 $3\%$、$V_{ud}$ 和 $V_{us}$。

### 8.4 2026 年仍有争议、写稿时重查的

μ 子 $g-2$ 的强子份额；铯和铷的 $\alpha$；中子寿命；W 的质量；中微子谁重；希格斯认不认得 μ 子；混合矩阵第一行加起来是不是 1。

---

## 9. 核稿意见怎样处理的

两份核稿：`critic-physics.md`（物理、数学、依赖）33 条「必须改」，`critic-reader.md`（读者想不想学）10 条「必须改」。归这一份的，除下面列的，全部照改。

### 9.1 改了的大处

- 式子、条件、答案：`path-integrals` 的误差条件和「圈有多大」；`electroweak-theory` 的 $617\,\mathrm{GeV}$ 和 $79.9\,\mathrm{GeV}$；`non-abelian-gauge-fields` 例 2 和第九种胶子的正负号；`asymptotic-freedom` 的 $\Lambda$ 和 $5.9\%$；`chiral-anomaly` 少的条件；`quark-confinement` 的周长律。
- 「推全」缺的步子：`vacuum-polarization` 补第 3 条；`qed-processes` 留住质量；`decay-rates` 不用迹；胶子的 $g=2$ 归 `non-abelian-gauge-fields`；`lamb-shift`、`propagators`、`dirac-equation`、`vacuum-polarization` 四节补前置。
- 结构：拆出 `pair-annihilation`；希格斯从第 46 层提到第 43 层；开头两节重排；`second-quantization` 补费米海和格点。
- 题目：撞了讲解的、平的、作文的换掉二十多道。

### 9.2 没有照办、或只照办一半的

1. **核口味的分段里，强作用（段四）排在弱作用（段五）前面。** 我把两段对调。它自己也写了「`asymptotic-freedom` 要等段五的第一节」。对调以后，从头顺着读就不用往前跳，希格斯也来得更早。
2. **核口味给 `non-abelian-gauge-fields` 开的前置是 `dirac-field` 加 `sr.covariant-maxwell`。** 核物理又要把 `covariant-maxwell` 挂到 `propagators`。两样一起做，前者就多余了。只留 `dirac-field`。
3. **放宽前置带来一处两份核稿都没有提的缺口。** `electroweak-theory` 第 6 条要用跑动过的 $\alpha$，可是 `vacuum-polarization` 已经不在它的链上。我没有把前置加回去，那样 `electroweak-theory` 和它后面两节又要退回第 46、47 层。改成把 $\frac1{128.9}$ 当量到的数给出，写明来历。
4. **核物理说 `scalar-field-quantization` 第 7 条（相对论的归一化）整条挪到 `decay-rates`。** 只挪一半。$\frac{\dd^3p}{2E}$ 不变这件事，`propagators` 第 1 条马上要用，在那里证。对照表归 `decay-rates`。
5. **核物理说 `pair-annihilation` 的前置只要 `qed-processes`。** 我多挂一个 `qm.compton-scattering`：第 4 条把它的结论换个办法重讲，照规矩该列。试过，层级不变，不多余。
6. **核口味建议 `dirac-field` 「量到的数」换成反质子氦。** 那个故事派给了点子 5，照「一个故事只用一次」，「量到的数」仍写荷质比。
7. **核口味的「医院里的湮灭」放 `qed-processes` 点子 5。** 拆节以后湮灭归 `pair-annihilation`，跟着搬过去。`qed-processes` 空出来的位置另补三道（剑桥的两个点、整数电荷的夸克、μ 子有多大），`pair-annihilation` 补一道（银河系中心的错线）。
8. **搬走「第三股」以后，`non-abelian-gauge-fields` 少一道历史题。** 补了李政道、杨振宁 1955 年那一道。
9. **核口味 C1：克拉默斯-克勒尼希单开一节。** 不开。核物理查过 42 节，只有 `vacuum-polarization` 一处要。写进第 7 节，以后再说。
10. **「黑洞会不会发光」。** 不自作主张，列进第 6 节请用户挑。
11. **核口味要 `feynman-diagrams` 给出 1949 年两个截面的比。** 照办，可是数还没有查到，写明写稿时取。
12. **核物理估 `vacuum-polarization` 150 分钟、`decay-rates` 150 分钟。** 照它给的办法压过，仍标 130。两节都写了再超时砍什么。真过了 130，照老规矩去问用户。

### 9.3 三节最难讲，怎样不变成堆公式

- `feynman-diagrams`：先用一个数把配对、画图、发散全看一遍，再搬到时空里。规则表由读者自己归纳。
- `vacuum-polarization`：树图直接喂进去，减一次就完。全节反复只问一句：这个式子里，哪些是量得到的？
- `anomalous-moment`：全领域唯一一次把圈积分老老实实做完，分四步，每步先说要扔掉什么。

读者最可能卡住的五处，都在主线里留了整页：$\hat\phi(x)$ 是什么（`scalar-field-quantization` 第 2 条）；绕哪边（`propagators` 第 3 条）；先做一维（`dirac-equation` 第 1 条）；$\delta$ 的平方和归一化（`decay-rates` 第 2、3 条）；吸收为什么能定折射（`vacuum-polarization` 第 2 条）。
