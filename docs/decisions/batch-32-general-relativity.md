# 批次 32 · 广义相对论剩下的 18 节：决定稿（丁）

2026-12-23 起草。只写了这一份稿子，没有改 `content/`、plan.md、TODO.md、代码、别的稿子，没有碰 `progress/`。

**批准和补充**（写代码的会话记；正文原话不改，以这里为准）：

- 2026-12-23 用户批了：范围 18 节；第 6 节两条都取甲（新建 `gravitational-wave-sources`、`gravitational-lensing`）。第 2 节的标题、goal、前置照写的全改，大纲已落盘（全站 726 节）。
- 第 1.2 节的波次总表管整个批次 32。
- 第 9.2 节各条采纳：
  - 第 1、2 条点名的题和选项都换，替换的草案可以照用，也可以换别的，在汇报里写明；选择题的字母不变。
  - 第 3 条：每节照严口径补够 4 道有情境的题，点名的六节要补。
  - 第 4 条：`geodesic-equation` 例 1 写明「就是那座空间站」；p3 换别的情境。
  - 第 5 条：进表的词都要有带锚点的定义段；致密双星、标准烛光、哈勃常数之争只有一节用，不进表。
  - 第 6 条：`black-holes` 写过 120 分钟时，照「坐标和视界」「掉进去和从外面看」拆，要先问用户。
  - 第 7 条：点名的三道中等题多加一步。
  - 第 8 条：多选题的五个选项写稿时写全，审查时逐项过；正确的字母照稿子的表。
- **篇幅**：130 分钟以内写足就留着，由写代码的会话判断；超过 130 分钟才去问用户拆不拆（用户 2026-12-23 由 120 放宽，下文写「过 120」的都照 130）。不为压篇幅省略，也不注水。
- 第 9.1 节是已经改在正文里的错，别再照旧写。
- 写下来以后查出的稿子的毛病、前面各节留下的提醒，接着记在这里（全文在各节审查报告「给后面的节的提醒」）：
  - **第 4.3 节第 5 条说宽了**（写代码的会话 2026-12-23 定）：「$r$ 是面积半径」只管角的部分写成 $r^2(\dd\theta^2+\sin^2\theta\,\dd\varphi^2)$ 的球对称线元。`flrw-metric` 的 $r$ 是共动坐标，面积半径是 $a(t)r$；`kerr-black-holes` 的 $r$ 是博耶-林德奎斯特坐标，也不是面积半径。两节各自写明。
  - `spacetime-metric`（2026-12-23）：静态、稳态的定义都不要求一套坐标盖住整块时空；稳态另加「两片重叠处，空间坐标之间的换算不含 $t$」，引它照这个条件。度规含 $t$ 时不能直接引 `#def-proper-distance`。均匀加速的系里 $x=-c^2/\alpha$（$\alpha$ 照 `four-force`，不写 $g$）。
  - `spacetime-metric` 复核留的：`kerr-black-holes` 不要写「能层不是稳态的」（能层里窄窄一圈换用随着转的角 $\varphi-\omega t$ 又合格），写「相对远处静止的那批钟，伸不进能层」。「光速随地点变」里站得住的是来回的时间和尺量的长度之比，坐标速度要看用哪套坐标，`newtonian-limit`、`light-deflection` 照这个说法接。
  - `levi-civita-connection` 的例子 $x^2\dd t^2-\dd x^2$ 是平坦的，就是匀加速参考系看到的闵可夫斯基平面，别当弯曲的例子。
  - `geodesic-equation` 初审留的（2026-12-23）：第 3.2 节第 8 条没有说「$P$沿路平行」也是假设，正文写成假设，零测地线和仿射参数作结论。它第 6 题已经说了「往钟走得慢的地方掉」「光有空间的几何不够」，`newtonian-limit` 的误区要避开。

文中约定：

- `小节:行号` 指那一节的 `lesson.md`；`小节 pN` 指第 N 题；`#锚点` 指锚点。没写领域名的小节是广义相对论的。「稿子丙」指 `docs/decisions/batch-32-differential-geometry.md`，记号、符号、锚点名以它为准。起草期间它核过一遍（它的第 9 节），改动已经对过：前置多两处、数和条件改了几处，都不影响这里的层级、波次和引的定理；以后再改，由核这一份的会话对。
- 层级是页面上的「第 N 层」，用只读脚本试算（scratchpad `research-b32-ding/g2.mjs`，已把稿子丙的前置改动算进去），落盘时以构建为准。
- 「我替你定的」：小事，照推荐写进正文，不同意直接改。
- 讲解、例题、题目里的数都用 node 脚本算过（`num.mjs`）；度规的里奇张量、黎曼张量的式子用数值微分核过（`geo2.mjs`）。写稿、审查照流程独立重算。

---

## 0. 一页摘要

- 范围 18 节。我建议**拆出 2 节，变成 20 节**，合计约 **2121 分钟**，每节 92 到 118 分钟。和稿子丙的 17 节合起来，批次 32 是 37 节、约 3717 分钟，全站 718 → 722 节。
- 拆的两处（新 id，撤不回，等用户定，第 6 节）：
  1. `gravitational-waves` 装不下「波本身和怎样探测」与「波从哪里来、带走多少能量」，后一半新建 `gravitational-wave-sources`「引力波的产生与双星并合」。
  2. `light-deflection` 装不下「光在太阳旁边走什么路」与「透镜成像、称量天体」，后一半新建 `gravitational-lensing`「引力透镜」。
- 全批 14 波，每波 1 到 5 节（第 1.2 节的总表）。前 5 波只有微分几何；从第 6 波起两边穿插。最长的一条链是 14 节，压不短，把有松动的节挪开以后已经排平。
- 已有大纲里前置改 10 节，goal 改 9 节，标题改 1 节。层级变 4 节：`stress-energy-curved` 24 → 26、`flrw-metric` 24 → 26、`cosmological-redshift` 25 → 27、`light-deflection` 30 → 29；已写的节、别的领域都不变；多余前置改前 0、改后 0。
- 全领域统一的约定（第 4.3 节）。最要紧的几条：
  - $c$、$G$ 一律写出来，不取 1。$\dd s^2=g_{\mu\nu}\dd x^\mu\dd x^\nu$，$x^0=ct$，号差 $(+,-,-,-)$，$\dd s^2$ 的单位是米的平方。
  - 场方程 $G_{\mu\nu}-\Lambda g_{\mu\nu}=\frac{8\pi G}{c^4}T_{\mu\nu}$。右边正号，$\Lambda$ 前面是负号；多数书用 $(-,+,+,+)$，那里是 $+\Lambda g_{\mu\nu}$，物理一样。
  - 坐标时只是标签，固有时才是钟的读数；半径 $r$ 是「圆周长除以 $2\pi$」，不是到中心的距离。四个词在 `spacetime-metric` 起名，后面每一节照用。
- 场方程的引进：`einstein-field-equations` 里做成一张「哪一步是推理、哪一步是假设」的表。作用量的推法不讲，写明不讲；宇宙学常数在这一节作为「推理允许的一项」引进，作用留给宇宙学。
- 史瓦西解：讲解列出里奇张量的四个分量、由它解出度规；从 $\Gamma$ 一步步算出这四个分量放难题。伯克霍夫定理在讲解给思路，要用的那一个分量也放难题。
- 克尔度规只给出、不推；引力波的辐射功率只给出、不推，应变的四极公式推出来；克鲁斯卡图、霍金辐射只当旁白。
- 不做新的动画组件。有效势、光子的有效势、宇宙的膨胀用 `function-plot`，其余画静态 SVG。

---

## 1. 这一批写哪几节

`proofPolicy` 照领域的 `sketch`。例外（我替你定的，写在各节里，不改文件头）：测地偏离方程、尘埃走测地线、由场方程系数对上泊松方程、史瓦西解由里奇分量解出、红移和尺度因子的关系，这五条讲解里证全，它们是主线，也都不长。

### 1.1 次序、层级、分钟

估法：看批次 30 量子力学、热学后半写成的节，`hydrogen-energy-levels` 6 个锚点 96 分钟，`bound-states` 7 个 112，`photon-gas` 7 个 92，`ising-model` 8 个 105，`finite-well` 8 个 99，平均约 13.5 分钟一个。照这个乘锚点个数，再按推导长短增减。物理按全节汉字 ÷ 52。

| 波 | id | 标题 | 层 | 分钟 | 新概念 |
| --- | --- | --- | --- | --- | --- |
| 6 | `spacetime-metric` | 度规与弯曲时空 | 23 | 100 | 时空的度规；坐标时、固有距离 |
| 8 | `geodesic-equation` | 测地线方程与自由下落 | 24 | 100 | 测地线假设 |
| 9 | `newtonian-limit` | 牛顿极限 | 25 | 98 | 弱场近似 |
| 10 | `stress-energy-curved` | 弯曲时空中的能量-动量张量 | 26 | 92 | 最小耦合；协变守恒 |
| 10 | `geodesic-deviation` | 潮汐力与测地偏离 | 26 | 100 | 测地偏离；潮汐张量 |
| 10 | `flrw-metric` | 宇宙学原理与 FLRW 度规 | 26 | 104 | 共动坐标、尺度因子；哈勃定律 |
| 11 | `einstein-field-equations` | 爱因斯坦场方程 | 27 | 116 | 爱因斯坦场方程；宇宙学常数 |
| 11 | `cosmological-redshift` | 宇宙学红移 | 27 | 110 | 宇宙学红移；光度距离、角直径距离 |
| 12 | `schwarzschild-solution` | 史瓦西解 | 28 | 117 | 史瓦西度规、史瓦西半径 |
| 12 | `linearized-gravity` | 线性化引力 | 28 | 104 | 引力的规范变换；洛伦茨规范 |
| 12 | `friedmann-equations` | 弗里德曼方程 | 28 | 112 | 弗里德曼方程；临界密度 |
| 13 | `schwarzschild-orbits` | 史瓦西时空中的轨道 | 29 | 106 | 最内稳定圆轨道 |
| 13 | `light-deflection` | 光线偏折（改题） | 29 | 110 | 光子球；引力偏折 |
| 13 | `black-holes` | 视界与黑洞 | 29 | 118 | 坐标奇点；事件视界 |
| 13 | `gravitational-waves` | 引力波 | 29 | 108 | 引力波、两种偏振 |
| 14 | `perihelion-precession` | 水星近日点的进动 | 30 | 96 | 轨道进动 |
| 14 | `gravitational-lensing`（新） | 引力透镜 | 30 | 96 | 透镜方程、爱因斯坦环 |
| 14 | `kerr-black-holes` | 旋转黑洞 | 30 | 106 | 能层；参考系拖曳 |
| 14 | `gravitational-wave-sources`（新） | 引力波的产生与双星并合 | 30 | 112 | 四极公式；啁啾质量 |
| 14 | `cosmic-expansion-history` | 宇宙的膨胀历史 | 29 | 116 | 暗能量主导、宇宙年龄 |

合计 2121 分钟。同一波里的节互不为前置（脚本查过），别互相引，要用同一件事就回指它们共同的前置。

### 1.2 全批的波次总表（丙、丁合起来）

稿子丙第 1.1、1.2 节的次序照旧，只把两节有松动的往后挪（`integration-on-manifolds` 6 → 7，`stokes-on-manifolds` 7 → 10），给第 6、7 波腾出位置。

| 波 | 微分几何（丙） | 广义相对论（丁） | 节数 | 约分钟 |
| --- | --- | --- | --- | --- |
| 1 | `manifolds`、`gauss-bonnet` | | 2 | 178 |
| 2 | `tangent-spaces` | | 1 | 88 |
| 3 | `cotangent-spaces`、`vector-fields-flows` | | 2 | 168 |
| 4 | `tensor-fields` | | 1 | 98 |
| 5 | `riemannian-metrics`、`differential-forms` | | 2 | 198 |
| 6 | `levi-civita-connection`、`exterior-derivative` | `spacetime-metric` | 3 | 295 |
| 7 | `tensor-covariant-derivative`、`geodesics-on-manifolds`、`integration-on-manifolds` | | 3 | 282 |
| 8 | `riemann-curvature`、`lie-derivative` | `geodesic-equation` | 3 | 304 |
| 9 | `ricci-curvature` | `newtonian-limit` | 2 | 193 |
| 10 | `stokes-on-manifolds` | `stress-energy-curved`、`geodesic-deviation`、`flrw-metric` | 4 | 386 |
| 11 | | `einstein-field-equations`、`cosmological-redshift` | 2 | 226 |
| 12 | | `schwarzschild-solution`、`linearized-gravity`、`friedmann-equations` | 3 | 333 |
| 13 | | `schwarzschild-orbits`、`light-deflection`、`black-holes`、`gravitational-waves` | 4 | 442 |
| 14 | | `perihelion-precession`、`gravitational-lensing`、`kerr-black-holes`、`gravitational-wave-sources`、`cosmic-expansion-history` | 5 | 526 |

- 14 波是下限：`manifolds` → `tangent-spaces` → `cotangent-spaces` → `tensor-fields` → `riemannian-metrics` → `levi-civita-connection` → `geodesics-on-manifolds` → `geodesic-equation` → `newtonian-limit` → `geodesic-deviation` → `einstein-field-equations` → `schwarzschild-solution` → `schwarzschild-orbits` → `perihelion-precession`（别的第 14 波同理），一节卡一节。
- 想过省一波：让 `geodesic-deviation` 不等 `newtonian-limit`。那样潮汐张量和 $\partial_i\partial_j\Phi$ 的对照要挪进 `einstein-field-equations`，那一节已经 116 分钟，不取。（核稿：`stress-energy-curved` 现在也挂 `newtonian-limit`，光挪潮汐张量省不出一波了。）
- 还有松动的：`gauss-bonnet`、`stokes-on-manifolds` 可以放到任何一个有空的波；`friedmann-equations` 可以到第 13 波，`cosmic-expansion-history` 第 13、14 波都行。前几波窄，可以和批次 31 的波并着发。
- 核稿要是改了稿子丙的拆法或前置，这张表重算（核稿改过前置以后，用 scratchpad `check-b32-ding/chain-new.mjs`，它列出每节最早、最晚的波；`g2.mjs` 里是旧前置）。

---

## 2. 大纲改动清单

### 2.1 新建的 id（撤不回，等用户定）

1. **`physics.general-relativity.gravitational-wave-sources`「引力波的产生与双星并合」**，挂 `gravitational-waves`、电磁学 `dipole-radiation`、牛顿力学 `two-body-problem`，第 30 层。
   - goal：「会用四极公式求双星发出的引力波的振幅和带走的能量，并由频率变化的快慢求双星的啁啾质量。」
   - 从 `gravitational-waves` 拆出。合起来有 13 个以上带锚点的定义、定理，估 200 分钟以上。两件事也分得开：前一节是真空里的波和它对物质的作用，后一节是源。各有两道例题。
   - 挂 `dipole-radiation`：那里有推迟势和「数一数哪一阶先不为零」的做法，这一节照着做一遍引力的。挂 `two-body-problem`：双星的能量、周期。
2. **`physics.general-relativity.gravitational-lensing`「引力透镜」**，挂 `light-deflection`，第 30 层。
   - goal：「会用透镜方程求像的位置、爱因斯坦环的大小和放大率，并由它们估计透镜天体的质量。」
   - 从 `light-deflection` 拆出。原 goal「会求光线经过太阳附近时的偏折角，并解释引力透镜」本来就是两半。不拆的话，光子球、黑洞的影子只能塞进 `schwarzschild-orbits`，那一节和这一节都会顶到 120 分钟，写长一点就要停下来问；拆了以后三节都在 96 到 110。

`progress/` 照交代没查。两节都是新建，不改已有 id，不用迁移脚本。

### 2.2 标题、goal

| 节 | 改动 |
| --- | --- |
| `light-deflection` | 标题改「光线偏折」；goal 改「会求光线经过太阳附近时的偏折角，并说明光子球和黑洞的影子有多大。」 |
| `spacetime-metric` | goal 改「会用度规写出时空的线元，由它求固有时和固有距离，并说清坐标时、坐标半径各是什么意思。」 |
| `newtonian-limit` | goal 里「和引力势的关系」后加「（静态时钟的快慢、光的频移由它直接得出）」 |
| `geodesic-deviation` | goal 末尾加「，并说明怎样判断一处有没有真正的引力」 |
| `einstein-field-equations` | goal 改「会写出爱因斯坦场方程，说清它是怎样猜出来的、哪些是假设，并说明它在弱场极限下回到泊松方程。」 |
| `schwarzschild-solution` | goal 改「会由球对称的真空推出史瓦西度规，求史瓦西半径、球面上光的红移，并写出沿测地线不变的能量和角动量。」 |
| `gravitational-waves` | goal 改「会求引力波的两种偏振，并说明它怎样使一圈自由粒子伸缩、干涉仪怎样量出它。」 |
| `flrw-metric` | goal 改「会由均匀和各向同性写出 FLRW 度规，说明空间的三种曲率，并由尺度因子得到哈勃定律。」 |
| `cosmic-expansion-history` | goal 末尾加「，说出暗物质、暗能量是由什么观测推断的」 |

其余 9 节 goal 不变。

### 2.3 前置（都撤得回）

| 节 | 现在 | 改成 | 理由 |
| --- | --- | --- | --- |
| `geodesic-equation` | `spacetime-metric`、`geodesics-on-manifolds` | 加牛顿力学 `rotating-frames` | 例 1 要把 $\Gamma$ 项和离心力、科里奥利力逐项对上，链上只有平动的参考系。层级不变 |
| `stress-energy-curved` | `spacetime-metric`、狭义相对论 `stress-energy-tensor`、`levi-civita-connection` | `newtonian-limit`、`stress-energy-tensor`、`tensor-covariant-derivative` | 稿子丙已换最后一条；「尘埃走测地线」要用 `geodesic-equation`，它和 `spacetime-metric` 经 `newtonian-limit` 在链上。（核稿改：原来挂的是 `geodesic-equation`，可讲解第 5、7 条、例 1、p3、p5 都用 $g_{00}\approx1+\frac{2\Phi}{c^2}$ 和引力势，两样都不在那条链上，而 `newtonian-limit` 又排在同一波。）24 → 26，总波数不变 |
| `schwarzschild-solution` | `einstein-field-equations` | 加微分几何 `lie-derivative`、牛顿力学 `angular-momentum` | 守恒的能量、角动量挪到这一节讲一次，下面四节都用。（核稿加后一条：goal 要「角动量」，原来的链上没有。）层级不变 |
| `linearized-gravity` | `einstein-field-equations` | 加牛顿力学 `angular-momentum` | （核稿加）第 7 条、p4、p6 都由转动球的角动量 $J$ 算，原来的链上没有。层级不变 |
| `schwarzschild-orbits` | `schwarzschild-solution`、`lie-derivative`、`central-forces` | 去掉 `lie-derivative` | 上一条以后多余 |
| `light-deflection` | `schwarzschild-orbits` | `schwarzschild-solution`、牛顿力学 `central-forces` | 用到的只有守恒量和有效势的看法，不用有质量粒子的轨道；早一波写。30 → 29 |
| `kerr-black-holes` | `black-holes`、`schwarzschild-orbits` | 加 `linearized-gravity` | 参数 $J$ 是角动量、参考系拖曳的大小，都由转动的弱场源读出来。层级不变 |
| `gravitational-waves` | `linearized-gravity` | 加光学 `michelson-interferometer` | goal 里「怎样被探测到」要用两臂的光程差推理，链上没有干涉仪。层级不变 |
| `flrw-metric` | `spacetime-metric` | `geodesic-equation`、微分几何 `ricci-curvature` | 稿子丙第 4.5 节点名：常曲率不在链上，三维空间的形状只能当旁白。加上就能推；`geodesic-equation` 用来验静止的星系在自由下落。24 → 26 |
| `cosmological-redshift` | `flrw-metric`、`geodesic-equation` | `flrw-metric`、`gravitational-redshift` | `geodesic-equation` 经 `flrw-metric` 在链上；数波峰的办法、多普勒公式、误区 2 都在 `gravitational-redshift`。25 → 27 |
| `gravitational-lensing`、`gravitational-wave-sources` | 新节 | 见 2.1 | |

不改的：`spacetime-metric`、`newtonian-limit`、`geodesic-deviation`、`einstein-field-equations`、`perihelion-precession`、`black-holes`、`friedmann-equations`、`cosmic-expansion-history`。讨论过不改的：

- `spacetime-metric` 不挂 `tensor-covariant-derivative`：「一点处一阶导数也能消掉」留给 `geodesic-equation`（稿子丙第 4.5 节的前一种办法）。也不挂 `gravitational-redshift`：钟的快慢和引力势的关系归 `newtonian-limit`，这一节不提前说。
- `einstein-field-equations` 不挂偏微分方程 `laplace-equation`：泊松方程在 `newtonian-limit` 由散度定理推出来，读者用的是那条式子；名字按意思标 `math.pde.poisson-equation`（TODO 点名），是旁白。
- `linearized-gravity` 不挂 `gauge-potentials`：和电磁学的对照只当旁白；推导自己走完。
- `cosmic-expansion-history` 不挂热学 `photon-gas`：挂了它从第 29 层跳到第 34 层，还拖进整条统计物理。辐射占的比例 $\Omega_{\mathrm r}$、复合时约 $3000\,\mathrm K$ 当观测数据给出，链接过去。
- `black-holes` 不挂 `statistical-entropy`：霍金温度只当旁白。
- `perihelion-precession` 不直接挂 `undetermined-coefficients`：经 `kepler-orbits` 在链上。`light-deflection` 的链上没有它（`central-forces` 不带常微分方程那几节），也不加：那里的特解写成「给出式子、代回去验证」（第 3.10 节第 4 条）。
- `spacetime-metric` 不挂光学的干涉：链上连波都没有，例 1 的相位、p3 的条纹在题面里交代清楚（第 3.1 节）。`newtonian-limit` 不挂振动与波 `pendulums`：例 2 只用「摆的快慢正比于 $\sqrt g$」，当已知、加链接。

### 2.4 稿子丙没有给够、这里自己补的

| 要用的 | 稿子丙里的情况 | 这里怎样办 |
| --- | --- | --- |
| 测地偏离方程的推导 | 只给式子（第 4.5 节） | `geodesic-deviation` 讲解里证全 |
| $J^\mu=T^{\mu\nu}\xi_\nu$ 守恒 | `lie-derivative` 第 9 条旁白，没有锚点；`lie-derivative` 也不在 `stress-energy-curved` 的链上 | `stress-energy-curved` p5 自己证，把 $\nabla_\mu\xi_\nu+\nabla_\nu\xi_\mu=0$ 写成题设 |
| 黎曼张量的二阶导数式子用在 $\Gamma\ne0$ 的地方 | `riemann-curvature#thm-riemann-symmetries` 只在 $\Gamma(p)=0$ 的坐标里成立 | `linearized-gravity` 自己推：$\Gamma$ 是一阶小量，$\Gamma\Gamma$ 项是二阶，形式相同、理由不同，写明 |
| 「处处各向同性的三维空间是常曲率的」「常曲率的只有这三种」 | `ricci-curvature` 只验了反过来的一半；$R_{ij}=\lambda g_{ij}$ 推出 $\lambda$ 是常数在 p6 | `flrw-metric` 由球对称的写法加 $R_{ij}=2kg_{ij}$ 直接解出 $f=1-kr^2$（不能只用标量曲率是常数，那样多一项 $\frac Cr$，脚本核过） |
| 时空里一块区域的守恒（斯托克斯定理） | `stokes-on-manifolds` 不在链上 | 不用；只在小区域、共动体积上说 |
| 不定度规下「一阶导数为零」以后剩多少 | 没有二阶展开式 | 只说「偏差和曲率乘长度的平方同量级」，由泰勒公式，不写 $\frac13$ 那个系数 |
| 零测地线的参数和光的频率 | `geodesics-on-manifolds` 只有仿射参数 | `geodesic-equation` 补「光的四维动量沿自己平行」和 $E=g_{\mu\nu}P^\mu U^\nu$ |
| 协变导数的「逗号变分号」 | 只在旁白提记号 | `stress-energy-curved` 起名最小耦合 |

要稿子丙顺手做的（不做也写得下去）：`lie-derivative` 第 9 条旁白加一个锚点 `thm-killing-current`；`ricci-curvature` 的 `def-constant-curvature` 里 $\frac{\dd r^2}{1-kr^2}+r^2\dd\Omega^2$ 写成有锚点的定理段，这里要按名字引。

---

## 3. 每节的内容安排

### 3.0 各节共用

- **坐标和读数分开说**：每一节凡是写到 $t$、$r$，先说它是标签，再说哪只钟、哪把尺量得到什么。这是全领域头号误区，写稿时每节自查一遍含「时间」「距离」「速度」「半径」的句子。
- **每个大结论标明身份**：是由前面推出来的、是假设、还是「这是定理，这里不证」。
- 黑洞、中子星、宇宙学的数写明取值；拿不准来源的在第 8 节标出，写稿时在那一句末尾括注「（暂找不到来源）」。
- 推导允许只留一阶时，写明丢掉的是什么量级。
- 题目草案只写骨架，写稿照 rules.md 补足位数、容差、三级提示；讲解、例题已经用同一个式子算过数的，简单题也要换成多一步的。标 ◆ 的是有真实情境的题（严口径）。常数统一用：$G=6.674\times10^{-11}$，$c=2.998\times10^8$，太阳的 $\frac{GM_\odot}{c^2}=1.477\,\mathrm{km}$，地球的 $\frac{GM_\oplus}{c^2}=4.435\,\mathrm{mm}$；已写四节用 $6.67$、$3.00$，题面各写各的。

**已写的节用过的情境**（不再当主情境）：

- 本领域四节：下落的落塔和 MICROSCOPE、厄缶扭秤、失重飞机、加速舱里横穿的光、落向中子星的宇航员、洛希极限、自由下落舱里的卡文迪什扭秤、庞德-雷布卡、哈费尔-基廷、引力探测器 A、天狼星 B、太阳谱线的引力红移、永动机思想实验、GPS 卫星、同步卫星的钟、月球上的钟、海平面上的钟和测高。
- 狭义相对论：缪子、双生子、车库、爱伦费斯特圆盘（`length-contraction` p8）、贝尔飞船、仙女座的「此刻」、光压、箱子里的光脉冲。
- 别的领域：LIGO 的臂为什么长、怎样量小于一个条纹（`michelson-interferometer` p7）；事件视界望远镜的分辨率（`resolving-power` p7）；米切尔的暗星（`gravitational-potential` p6）；水星轨道长期会不会失稳（`hamiltonian-chaos`）；光子红移和能量守恒（`noether-theorem` p8）；黑洞的温度（`statistical-entropy` p4）；微波背景的温度、每立方厘米 410 个光子（`blackbody-radiation` p4、`photon-gas` 例 2）；微波背景早就在加热星际的分子（量子力学 `central-potentials` 的题）；人造重力的圆环空间站（`rotating-frames` 例 1、p1，现在是 `geodesic-equation` 的直接前置）；飞船后方那条光追不上的界线（`four-force` p6）；卷起来的宇宙（`first-fundamental-form` p8、`surfaces` p7）；白矮星的质量上限（批次 31 `white-dwarfs`）。
- 稿子丙占了的：海啸、星系计数、虫洞的截面、三维球面宇宙的体积、板块、两本教材号差相反、1915 年 11 月的两版方程、诺特 1918 年。

**情境归属**（一个情境只归一节；没列的先报写代码的会话）：

| 节 | 归它的情境 |
| --- | --- |
| `spacetime-metric` | 萨尼亚克效应和光纤陀螺、1925 年迈克耳孙和盖尔量地球自转、转子上的钟、绕赤道逐站对钟、国际原子时、爱因斯坦 1911 年「光速随地点变」 |
| `geodesic-equation` | 环形太空城、费曼的「让钟走得最多」、LISA 探路者的无拖曳卫星 |
| `newtonian-limit` | 篮球和子弹、1854 年艾里在煤矿井底量重力、海底重力测量、地心比地面年轻多少、牛顿给本特利的信 |
| `stress-energy-curved` | 装满光的箱子有多重、中子星里的压强、低处更热的热平衡、松手的石头动能从哪来、水电站的能量存在哪 |
| `geodesic-deviation` | GOCE 重力梯度卫星、海潮（月亮和太阳各占多少）、木卫一、GRACE 双星找地下水 |
| `flrw-metric` | 斯里弗、勒梅特、哈勃 1929 年的图；奥伯斯佯谬；稳恒态宇宙 |
| `einstein-field-equations` | 地球的半径比由表面积算出的长 1.5 毫米、光和尘埃谁引力大、诺德斯特伦 1913 年的标量理论、曲速引擎、本星系群的边界 |
| `cosmological-redshift` | 韦布望远镜看到的 $z\approx14$ 的星系、超新星光变曲线拉长、越远反而看着越大的星系、「光累了」 |
| `schwarzschild-solution` | 太阳突然塌成黑洞地球会怎样、中子星表面的谱线、1960 年代类星体红移之争、博物馆里的橡皮膜 |
| `linearized-gravity` | 两束平行的光会不会互相吸引、拉普拉斯 1805 年估引力传多快、南极的傅科摆 |
| `friedmann-equations` | 弗里德曼和爱因斯坦 1922、1923 年的往来、爱因斯坦的静态宇宙、平坦得太巧 |
| `schwarzschild-orbits` | 类星体的能源、银心黑洞旁边 45 分钟一圈的亮斑、X 射线双星 450 赫兹的闪烁、贴着黑洞转圈的飞船 |
| `light-deflection` | 1919 年日食、索尔德纳 1801 年、1914 年没做成的日食观测、木星掩类星体、盖亚星表、卡西尼的雷达回波、M87* 和银心黑洞的影子 |
| `black-holes` | 掉进不同大小的黑洞、从外面看越来越暗、奥本海默和斯奈德 1939 年、爱因斯坦 1939 年「证明」黑洞不存在、天鹅座 X-1 |
| `gravitational-waves` | GW150914 那一刻的应变和能流、LISA、费曼的珠子、GW170817 和伽马射线相差 1.7 秒、1936 年爱因斯坦以为引力波不存在、韦伯 1969 年 |
| `perihelion-precession` | 水星、勒维耶和火神星、S2 恒星、双脉冲星、伊卡洛斯小行星、太阳扁不扁、霍尔 1894 年改幂次 |
| `gravitational-lensing` | 1979 年的双类星体、爱因斯坦十字、微引力透镜、2017 年用白矮星透镜称重、爱因斯坦 1936 年说看不到、子弹星系团 |
| `kerr-black-holes` | 引力探测器 B、脉冲星塌成黑洞转多快、从旋转黑洞取能量、牛顿的水桶 |
| `gravitational-wave-sources` | 赫尔斯-泰勒双星、GW150914 的质量、HM Cancri 白矮星双星、地球绕太阳辐射 200 瓦、爱丁顿「以思想的速度传播」 |
| `cosmic-expansion-history` | 最老的星团比宇宙还老、1998 年的超新星、哈勃常数的两种量法、银河系的转动曲线、一千亿年后的天文学家 |

银心黑洞在三节出现（亮斑、影子、S2），问的是三件不同的事，各节只说自己的一件，质量统一取 $4.3\times10^6M_\odot$。GW150914 在 `gravitational-waves` 只用应变和频率，质量、距离留给 `gravitational-wave-sources`。

**选择题正确项的字母**（写稿时照这张表排选项；已写 4 道是 A2 B2 C2 D2 E2，加上这一批是 A11 B11 C12 D12 E12）：

| 节 | 题 | 字母 | 节 | 题 | 字母 | 节 | 题 | 字母 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `spacetime-metric` | p2 | B D E | `cosmological-redshift` | p2 | B C E | `gravitational-waves` | p2 | A B D |
| `geodesic-equation` | p2 | A C | `schwarzschild-solution` | p2 | A C E | `perihelion-precession` | p2 | A D E |
| `newtonian-limit` | p2 | C E | `linearized-gravity` | p2 | C D | `gravitational-lensing` | p2 | A E |
| `stress-energy-curved` | p2 | B C | `friedmann-equations` | p2 | A B | `kerr-black-holes` | p2 | B E |
| `geodesic-deviation` | p2 | A B D | `schwarzschild-orbits` | p2 | B D | `gravitational-wave-sources` | p2 | C E |
| `flrw-metric` | p2 | A D | `light-deflection` | p2 | B C | `cosmic-expansion-history` | p2 | C D E |
| `einstein-field-equations` | p2 | D E | `black-holes` | p2 | A C D | | | |

**哪个结论归哪一节讲一次**：

- 坐标时、固有时、固有距离、面积半径的意思：`spacetime-metric`。静态时空里光的频移的准确式子 $\frac{f_{\text{收}}}{f_{\text{发}}}=\sqrt{\frac{g_{00}(\text{发})}{g_{00}(\text{收})}}$：`newtonian-limit`；`schwarzschild-solution`、`black-holes` 只代。
- $g_{00}\approx1+\frac{2\Phi}{c^2}$、$\nabla^2\Phi=4\pi G\rho$：`newtonian-limit`。空间部分 $-(1-\frac{2\Phi}{c^2})$：`linearized-gravity`（`schwarzschild-solution` 只有自己的坐标里的写法）。
- 潮汐张量就是 $c^2R^i{}_{0j0}$：`geodesic-deviation`。
- 史瓦西时空里的守恒量 $\mathcal E$、$\ell$：`schwarzschild-solution`；轨道、偏折、下落、进动都引它。
- 有质量粒子的有效势、最内稳定圆轨道：`schwarzschild-orbits`；光的有效势、光子球、影子：`light-deflection`；掉进去要多久、视界单向：`black-holes`。
- 参考系拖曳：弱场的大小归 `linearized-gravity` p6，强场和引力探测器 B 归 `kerr-black-holes`。
- 应变对自由粒子的作用：`gravitational-waves`；应变从哪来、能量带走多少：`gravitational-wave-sources`。能流的式子归前一节（只给出）。
- $1+z=\frac{a_0}{a}$ 和三种距离：`cosmological-redshift`。$\rho\propto a^{-3},a^{-4}$、临界密度：`friedmann-equations`。年龄、开始加速的时刻、暗物质和暗能量的证据：`cosmic-expansion-history`。

---

### 3.1 `spacetime-metric` 度规与弯曲时空（第 23 层，约 100 分钟）

- **要回答的问题**：把一圈光纤装在转台上，同一时刻从同一点朝两个方向各发一束光。光速都是 $c$，路也一样长，两束光却不同时回来。飞机里的光纤陀螺就靠这点时间差知道自己在转。站在转台上看，时间和距离到底该怎样量？
- **讲解主线**：
  1. 先例子：平直时空换成跟着转台转的坐标 $\varphi=\varphi'+\Omega t$，线元变成 $\dd s^2=(c^2-\Omega^2\rho^2)\dd t^2-2\Omega\rho^2\dd\varphi'\dd t-\dd\rho^2-\rho^2\dd\varphi'^2-\dd z^2$。时空没变，式子却有了交叉项，系数也随地点变。
  2. `def-spacetime-metric` 时空是四维流形，带一个号差 $(+,-,-,-)$ 的度规，$\dd s^2=g_{\mu\nu}\dd x^\mu\dd x^\nu$，$x^0=ct$（引 `riemannian-metrics#def-pseudo-metric`、`#def-signature`）。接 `einstein-equivalence-principle`：在局部惯性系里线元就是 `four-vectors#def-minkowski-metric` 的 $\eta$（TODO 点名）。
  3. `thm-metric-at-point` 任一点可取坐标使 $g_{\mu\nu}=\eta_{\mu\nu}$（引 `riemannian-metrics#thm-orthonormal-frame`）。写明只管一点；「附近也几乎是 $\eta$」要一阶导数也为零，见 `geodesic-equation`。
  4. `def-coordinate-time` 坐标时：坐标 $t$ 只是给事件贴的标签，不一定是哪只钟的读数。反例：转台上半径 $\rho$ 处静止的钟，$\dd\tau=\sqrt{1-\Omega^2\rho^2/c^2}\,\dd t$；只有轴上的钟读数正好是 $t$。GPS 那一节故意没起这个名字，这里补上（TODO 点名），只说名字，不引那一节。
  5. `thm-proper-time` 类时世界线上钟的读数 $\tau=\frac1c\int\sqrt{g_{\mu\nu}\dot x^\mu\dot x^\nu}\,\dd\sigma$，和参数、坐标都无关；静止的钟 $\dd\tau=\sqrt{g_{00}}\,\dd t$（要 $g_{00}>0$）。用到时钟假设（`spacetime-interval#def-clock-hypothesis`）。
  6. `def-static-spacetime` 静态时空：有一套坐标，$g_{00}>0$（$t$ 真的是时间），$g_{\mu\nu}$ 不含 $t$，$g_{0i}=0$。$g_{00}>0$ 不能省：史瓦西的式子在视界里面照样不含 $t$，那里却不是静态的。转台坐标里的度规不含 $t$ 却有 $g_{0i}\ne0$，叫稳态（stationary）。边界情况：转台的时空本身是平直的、当然是静态的，只是这套坐标没有显出来。
  7. `def-proper-distance` 固有距离：静态坐标里，同一 $t$ 上相邻两点的固有距离 $\dd\ell=\sqrt{-g_{ij}\dd x^i\dd x^j}$，是静止的尺一段段接起来量到的。$g_{0i}\ne0$ 时不能这样算，改用雷达量，见 p5。远处两点之间「现在相距多远」没有不依赖取法的答案。
  8. `def-areal-radius` 球对称时坐标 $r$ 由「圆周长除以 $2\pi$」规定（面积半径）；它不是到中心的距离，两个 $r$ 之差也不是两层之间的距离，那是 $\int\sqrt{-g_{rr}}\,\dd r$。中心可以根本不在这块时空里。
  9. `thm-null-worldline` 光满足 $\dd s^2=0$；$\dv rt$ 可以不等于 $c$，在当地用尺和钟量仍是 $c$（取第 3 条的坐标）。小结「坐标弯」和「时空弯」是两回事：转台度规复杂，时空是平的；怎样判断留给 `geodesic-deviation`。
- **例题**：例 1 转台上的光：由 $\dd s^2=0$ 解出两束光各用 $\frac{2\pi\rho}{c\mp\Omega\rho}$，差 $\frac{4\pi\rho^2\Omega}{c^2-\Omega^2\rho^2}\approx\frac{4A\Omega}{c^2}$，和用惯性系算的对上；半径 $5$ cm、绕 $1$ km 光纤，跟着地球转（$7.292\times10^{-5}\,\mathrm{rad/s}$）时差 $8.1\times10^{-20}$ s，换成 $1.55\,\mu$m 光的相位约 $1\times10^{-4}$ rad，量得出（两束光叠在一起，时差每多一个周期，亮暗就轮一遍，这一轮算 $2\pi$；干涉不在链上，这一句当场说，链 `two-beam-interference`）。例 2 匀加速火箭 $\dd s^2=\bigl(1+\frac{gx}{c^2}\bigr)^2c^2\dd t^2-\dd x^2$，底到顶的固有距离是 $h$；底部的人用雷达量得 $\frac{c^2}g\ln\bigl(1+\frac{gh}{c^2}\bigr)<h$，顶部的人量得比 $h$ 大。三个数都对，问的不是同一件事。
- **图**：SVG：左，转台上同时发出的两束光的世界线绕在圆柱上，一先一后回到起点；右，同心球壳的切面，标出「周长除以 $2\pi$」和「两层之间的固有距离」。
- **术语**：进表 `spacetime-metric` 时空度规 spacetime metric、`coordinate-time` 坐标时 coordinate time、`proper-distance` 固有距离 proper distance、`areal-radius` 面积半径 areal radius、`static-spacetime` 静态时空 static spacetime。只加锚点：稳态、萨尼亚克效应（Sagnac effect）。
- **题目草案**：
  - p1 简单 ◆：检验运动的钟变慢，可以把放射源装在高速转子的边上、接收器放在轴上。转子每秒转 $1000$ 圈，源离轴 $10$ cm。按转台的度规，源的钟比轴上的慢的相对量，以 $10^{-12}$ 为单位：$2.20$（取 $c=2.998\times10^8$；保留三位有效数字）。
  - p2 简单（多选，B D E）：坐标时、固有时、固有距离、$r$ 各说一句对错。错项放「$t$ 相差 $1$ 秒，那里的钟就走 $1$ 秒」「$r=5$ km 的球面离中心 $5$ km」。
  - p3 中等 ◆：1925 年迈克耳孙和盖尔（Henry Gale）在芝加哥附近铺了 $612.6\times339.2$ 米的长方形管道，让两束光反着绕，量地球的自转。那里北纬 $41.77^\circ$，光的波长约 $570$ nm。两束光差多少个条纹：$0.236$。题干写明「光程差每变一个波长，条纹移一条」（干涉不在链上）；他们量到的 $0.230\pm0.005$ 放解答，写进题干就把答案说了大半。关键：不是圆也成立，只有面积在赤道面上的投影算数。
  - p4 中等 ◆：沿赤道排一圈钟，每只都用光和西边的邻居对准（按在地面上量光速是 $c$ 来对），绕一圈回到第一只，差多少纳秒：$207$（赤道半径 $6378$ km）。解答点出：所以各国对钟时要统一用不转的参考系里的时间。
  - p5 难：任意度规里相邻两点的雷达距离：证 $\dd\ell^2=\bigl(-g_{ij}+\frac{g_{0i}g_{0j}}{g_{00}}\bigr)\dd x^i\dd x^j$，用到转台上得圆周长 $\frac{2\pi\rho}{\sqrt{1-\Omega^2\rho^2/c^2}}$。和 `length-contraction` p8 说的一致，题干写明那里是用尺一段段收缩讲的。
  - p6 难：由双曲运动（`four-force#thm-hyperbolic-proper-time`）推出例 2 的度规。「从火箭后方某处以后发出的光永远追不上火箭」是链上 `four-force` p6 证过的，写成已知、加链接；这里问新的：那道面在这套坐标里是 $x=-\frac{c^2}g$，$g_{00}$ 在那里是多少，光从面外一点点的地方朝火箭走要多少坐标时（趋于无穷），这套坐标盖住了平直时空的哪一块。`black-holes` 第 1 条引的就是这几问。
  - p7 思考 ◆：国际原子时由几十个国家的几百只原子钟合成。每只钟的读数要先按所在的海拔改过，再平均。改成的是谁的固有时？不改行不行？为什么宁可用一个「不是哪只钟的读数」的时间？
  - p8 思考 ◆：1911 年爱因斯坦写过，引力场里的光速随地点变，像穿过折射率不均匀的介质。现在又说在哪里量真空里的光速都是 $c$。两句话各在说什么？哪一句换了坐标就变？
- **误区候选**：「度规不是 $\mathrm{diag}(1,-1,-1,-1)$，时空就是弯的」；「$t$ 相同就是同时发生」；「光的坐标速度超过 $c$，违反相对论」。
- **留给后面**：弯没弯怎样判断归 `geodesic-deviation`；$g_{00}$ 和引力势归 `newtonian-limit`；自由下落归 `geodesic-equation`。
- **篇幅风险**：中。超了先把例 2 的雷达部分压成一张小表。

### 3.2 `geodesic-equation` 测地线方程与自由下落（第 24 层，约 100 分钟）

- **要回答的问题**：你坐在椅子上看书，空间站里的宇航员以每秒 $7.7$ 千米绕着地球转弯。谁在走直线？拿加速度计一量：你手里的读 $9.8\,\mathrm{m/s^2}$，他手里的读零。
- **讲解主线**：
  1. 先例子：自由下落的小舱里，松手的球满足 $\dv{^2\xi^\mu}{\tau^2}=0$。换成任意坐标，链式法则多出一项，$\ddot x^\mu+\Gamma^\mu_{\nu\rho}\dot x^\nu\dot x^\rho=0$，正是 `geodesics-on-manifolds#thm-geodesic-equation-manifold`。
  2. `thm-local-inertial-coordinates` 任一点有坐标使 $g_{\mu\nu}=\eta_{\mu\nu}$ 且 $\Gamma^\mu_{\nu\rho}=0$（引 `geodesics-on-manifolds#thm-normal-coordinates`），这就是局部惯性系的数学写法。离开这一点，偏差是距离平方的量级（泰勒公式），所以只在小范围里是。
  3. `def-geodesic-postulate` 测地线假设：只受引力、又小又不自转的物体，走类时测地线。身份写清：这是由爱因斯坦等效原理猜出来的假设；尘埃的情形以后能由守恒推出（`stress-energy-curved`）。边界情况：自转的物体、大到潮汐不能忽略的物体不严格走测地线。
  4. `thm-timelike-geodesic` 用固有时作参数：$U^\nu\nabla_\nu U^\mu=0$，$U\cdot U=c^2$ 沿途不变（引 `#thm-geodesic-speed-manifold`）。
  5. `def-accelerometer` 不自由下落时，$A^\mu=\frac{DU^\mu}{\dd\tau}$，$\sqrt{-A\cdot A}$ 是固有加速度，就是加速度计的读数（接 `four-force#def-four-acceleration`、`#thm-four-acceleration`）。所以「椅子把你从测地线上推开」。
  6. $\Gamma$ 项就是惯性力：例 1 逐项对上。为什么能这样：它只看位置和速度，和质量无关；任一点都能用换坐标消掉。一点处分不出「引力」和「坐标在加速」，和等效原理是同一句话。
  7. `thm-extremal-proper-time` 两个事件之间，自由下落的世界线使固有时取驻值；近处的，在邻近的类时世界线里最长（引 `#thm-indefinite-geodesics`，那里只陈述；特殊情形例 2 自己算）。远了不一定，见 p8。
  8. `thm-light-geodesic` 光走零测地线。固有时用不上，用仿射参数，取成四维动量 $P^\mu=\dv{x^\mu}\lambda$，$P^\nu\nabla_\nu P^\mu=0$，$P\cdot P=0$（接 `four-momentum#def-massless-particle`）。
  9. `thm-measured-energy` 四维速度为 $U$ 的观察者量到的能量是 $E=g_{\mu\nu}P^\mu U^\nu$：在他的局部惯性系里就是 $P^0c$，两边都不随坐标变。光的频率和能量成正比，频移都用它算。这条正比关系是量子力学的内容（`four-momentum:62` 只说到「频率越高能量越大」，`gravitational-redshift` p7 当已知用过），链上没有，写明是借来的已知、链接量子力学 `photons`。
- **例题**：例 1 转动的太空城里写测地线方程：$\Gamma^\rho_{00}=-\frac{\Omega^2\rho}{c^2}$、$\Gamma^\rho_{0\varphi}=-\frac{\Omega\rho}c$、$\Gamma^\varphi_{0\rho}=\frac\Omega{c\rho}$，低速时得 $\Omega^2\rho$ 和 $2\Omega\times$速度，正是 `rotating-frames` 的离心力、科里奥利力；离心力向外、和你站的「地面」正好对上。例 2 费曼给爱因斯坦的一位助手出过一道题：火箭带着钟上天再回来，地面的钟走满 $T$ 时回到地面，怎样飞才能让火箭上的钟走得最多？用例子里的均匀场算 $\frac1{c^2}\int\bigl(gx-\frac12v^2\bigr)\dd t$，最多的正是竖直上抛：比地面的钟多 $\frac{g^2T^3}{24c^2}$。
- **图**：SVG：同一段时空里三条世界线（放在地上的钟、上抛的钟、匀速上去再匀速下来的钟），标出各多走多少；旁边小图：转动参考系里一条直线怎样看成弯的。
- **术语**：进表 `geodesic-principle` 测地线假设 geodesic principle。「自由下落」前四节一直当普通词用，不进表。零测地线、仿射参数用稿子丙的条目；四维加速度、固有加速度用狭义相对论的。
- **题目草案**：
  - p1 简单：例 2 的火箭度规里，在 $\frac{gx}{c^2}=\frac14$ 处从静止松手，$\dv{^2x}{\tau^2}$ 的大小是 $g$ 的几倍：$0.8$（先求 $\Gamma^x_{00}$）。
  - p2 简单（多选，A C）：加速度计读零的有哪些：关掉发动机往上飞的火箭（不计空气）、匀速爬升的电梯里的人、绕地球转的卫星、静止在地面上的石头、匀速下降的跳伞员。
  - p3 中等 ◆：1975 年设计过一座环形太空城，半径 $895$ 米，每分钟转一圈。有人爬上辐条，在离轴一半半径处松开一个小球。它落在外圈上，离辐条的底端多少米：$613$，落在转动的反方向一侧。关键：小球走的是直线，转的是城。
  - p4 中等 ◆：例 2 换一条笨办法：匀速升到高 $H$、立刻匀速落回，共用 $T=100$ 秒。$H$ 取多少千米时火箭上的钟走得最多，多走的是最好的飞法的几分之几：$(12.25,\ 0.75)$。
  - p5 难：由局部惯性系里的 $\dv{^2\xi^\mu}{\tau^2}=0$ 换坐标，证 $\Gamma^\mu_{\nu\rho}=\pdv{x^\mu}{\xi^\alpha}\frac{\partial^2\xi^\alpha}{\partial x^\nu\partial x^\rho}$，并由一阶导数为零证它正是度规算出的克里斯托费尔符号。
  - p6 难：静态时空里静止的观察者，固有加速度的大小是 $\frac{c^2}2\lvert\nabla\ln g_{00}\rvert$（用固有距离算的变化率）；反过来，静止在某一点的东西走测地线，当且仅当这个量在那一点为零。提示里别把它代到例 2 的火箭上（那是 p1 的答案）。光的频移不在这里证，归 `newtonian-limit`。
  - p7 思考 ◆：2015 年底升空的 LISA 探路者里有两块金铂合金的立方体，悬在舱里谁也不碰；飞船量它们的位置，自己喷气躲着它们走。为什么不把金属块固定在船上？外面的阳光、稀薄的气体推的是谁？这样造出来的是什么？
  - p8 思考 ◆：卫星绕地球一圈回到塔顶旁边；同时有一颗弹从塔顶竖直上抛，正好也在这一刻落回。两者都自由下落，钟的读数却不同，和塔上的钟也不同。「自由下落的钟走得最多」错在哪？哪两只比了近处、哪两只没有？
- **误区候选**：「测地线是空间里的直线（或最短的路）」；「$\Gamma$ 不为零就有引力」；「光走零测地线，所以光的能量是零」。
- **留给后面**：$g_{00}$ 等于什么归 `newtonian-limit`；对称性给守恒量归 `schwarzschild-solution`（引微分几何 `lie-derivative`），这里不提。
- **篇幅风险**：中。

### 3.3 `newtonian-limit` 牛顿极限（第 25 层，约 98 分钟）

- **要回答的问题**：从同一点扔出一个篮球、打出一颗子弹，都落在 $10$ 米外。篮球划一道高高的弧，子弹几乎走直线。要是引力就是时空弯曲，两者怎么弯得这么不一样？
- **讲解主线**：
  1. 先把问题答一半：把时间轴也画上（$ct$，$1$ 秒是 $30$ 万千米），两条路都是极浅的弧，弯曲的半径都约 $\frac{c^2}g$，将近 $1$ 光年（例 1）。
  2. `def-weak-field` 弱场近似：$g_{\mu\nu}=\eta_{\mu\nu}+h_{\mu\nu}$，$\lvert h_{\mu\nu}\rvert\ll1$；再加低速（$v\ll c$）、静态。三个条件各写在哪一步用到。
  3. `thm-newtonian-geodesic` 此时测地线方程的空间部分是 $\dv{^2x^i}{t^2}=-\frac{c^2}2\partial_ih_{00}$。推导：$\dot x^0\approx c$ 远大于 $\dot x^i$，只剩 $\Gamma^i_{00}=\frac12\partial_ih_{00}$（逆度规的负号写清）。
  4. `thm-g00-potential` 和 $\vb a=-\nabla\Phi$ 对上，远处 $h_{00}\to0$、$\Phi\to0$，得 $g_{00}\approx1+\frac{2\Phi}{c^2}$。接 `gravitational-redshift#def-gravitational-potential`（TODO 点名）。
  5. `thm-static-redshift` 静态时空里（精确）：静止的光源发、静止的接收器收，$\frac{f_{\text{收}}}{f_{\text{发}}}=\sqrt{\frac{g_{00}(\text{发})}{g_{00}(\text{收})}}$。证明：$g$ 不含 $t$，后一个波峰走的路就是前一个平移一段坐标时，两处相邻波峰的 $\Delta t$ 相同，再各乘 $\sqrt{g_{00}}$。弱场时正是 `gravitational-redshift#thm-redshift-potential` 和 $\dv\tau t\approx1+\frac\Phi{c^2}$，两条独立的路对上了。
  6. 尺度表：$\frac{\lvert\Phi\rvert}{c^2}$ 在地面 $7.0\times10^{-10}$、太阳表面 $2.1\times10^{-6}$、天狼星 B $2.7\times10^{-4}$、中子星 $0.17$（后两个引 `gravitational-redshift` p8）。空间部分的 $h_{ij}$ 对慢的物体只贡献主项的 $\frac{v^2}{c^2}$ 那么大的修正；光走得快，另说。
  7. `thm-gravity-flux` 引力场穿出闭曲面的通量是 $-4\pi GM_{\text{内}}$；`thm-poisson-gravity` 由散度定理 $\nabla^2\Phi=4\pi G\rho$。推导只用散度定理：小球面上直接算出 $-4\pi Gm$，小球面和任意外面的闭曲面之间 $\nabla\cdot\vb g=0$，所以通量一样；质点在外面时是零；许多质点叠加。（`delta-3d` 不在链上，不引。）名字标 `math.pde.poisson-equation`（按意思，规矩 C）。
  8. 牛顿的方程差在哪：左边只对空间求导，源一动处处立刻变；右边的 $\rho$ 换参考系就变。这两条正是 `einstein-field-equations` 要补的。
- **例题**：例 1 篮球（飞 $2$ 秒，弧高 $4.9$ 米）和子弹（$500$ 米每秒，弧高 $0.49$ 毫米）：横轴用 $ct$ 时两条弧的半径都是 $\frac{(cT)^2}{8h}=\frac{c^2}g\approx9.2\times10^{15}$ 米。例 2 1854 年艾里（George Airy）在英国一口 $383$ 米深的煤矿井底放摆，发现那里的摆每天比井口快 $2.24$ 秒。摆的快慢正比于 $\sqrt g$（`pendulums`，不在链上，当已知、加链接）。由通量定理求 $\frac1g\dv gr=\frac1R\bigl(\frac{3\rho}{\bar\rho}-2\bigr)$，取岩石密度 $2.5$（水为 $1$），得地球平均密度约 $6.6$（今天的值是 $5.5$，差在岩层的密度没量准）。白话：越往下 $g$ 反而大，说明地球里面比地面的石头重得多。
- **图**：SVG：左，空间里两条高低悬殊的弧；右，同样两条在 $(x,ct)$ 里，竖轴写明缩小的倍数，两条弧一样弯。
- **术语**：进表 `weak-field-approximation` 弱场近似 weak-field approximation、`newtonian-limit` 牛顿极限 Newtonian limit、`gauss-law-gravity` 引力的高斯定律 Gauss's law for gravity。
- **题目草案**：
  - p1 简单 ◆：木星云顶（离中心 $7.149\times10^7$ 米）的 $g_{00}$ 只比 $1$ 小 $3.944\times10^{-8}$，云顶以外这个差和 $r$ 成反比。在云顶松手的物体加速度多大（$c=2.998\times10^8$）：$24.8\ \mathrm{m/s^2}$。解答点出：偏离这么小，却是地面重力的两倍半。
  - p2 简单（多选，C E）：各条件、各项谁大谁小；错项放「$g_{00}>1$ 的地方引力更强」「弱场近似里物体走的是空间里的测地线」。
  - p3 中等 ◆：把重力仪沉到 $1000$ 米深的海里，海水密度 $1.03\times10^3\ \mathrm{kg/m^3}$，读数比海面大多少毫伽（$1$ 毫伽是 $10^{-5}\ \mathrm{m/s^2}$，$g=9.81$，$R=6371$ km）：$222$（通量定理；海水那一层本身要扣掉）。
  - p4 中等 ◆：地球有 $45$ 亿年。把它当作密度均匀的球，地心比地面年轻多少年：$1.57$（题面给 $\frac{GM_\oplus}{c^2}=4.435$ 毫米、$R=6371$ 千米；用 $g=9.8$ 算是 $1.563$，会落到 $1.56$，`tolerance` 取 `abs: 0.02`）。先用通量定理求地球里面的 $\Phi$。解答说：按实际密度算约 $2.5$ 年（乌厄霍伊等 2016 年的文章，U. I. Uggerhøj，《The young centre of the Earth》，均匀球的 $1.5$ 年、实际密度的 $2.5$ 年都是那里给的），因为质量更集中在里面。
  - p5 难：把第 3 条丢掉的各项逐一估出量级（$\Gamma^i_{0j}v^j$、$\Gamma^i_{jk}v^jv^k$、$\tau$ 和 $t$ 的差、$h$ 随时间变），对地球卫星说明最大的是哪一项。
  - p6 难：真空里 $\Phi$ 没有极小：若一点四周 $\nabla\Phi$ 都朝外，算小球面的通量得矛盾。所以摆多少块石头，都造不出一处真空让东西稳稳停住。
  - p7 思考 ◆：1692、1693 年间牛顿给本特利（Richard Bentley）写信说，一个物体隔着真空、不经任何中介就作用到另一个，在他看来荒谬。$\nabla^2\Phi=4\pi G\rho$ 有没有解决他的不满？太阳要是忽然挪开，按这个方程地球什么时候知道？
  - p8 思考：落体、钟、光，三类实验各探到度规的哪几个分量？只做落体和钟的实验，能不能把 $\dd s^2=\bigl(1+\frac{2\Phi}{c^2}\bigr)c^2\dd t^2-\dd\vb x^2$ 和别的写法分开？（只要求说出要用跑得快的东西去量，答案是哪一种留给 `light-deflection`。）
- **误区候选**：「物体往下掉，是因为空间在地球旁边凹下去了」（慢的物体几乎只受 $g_{00}$ 管）；「$h_{00}$ 只有 $10^{-9}$，效果该很小」（乘的是 $c^2$）。
- **留给后面**：$h_{ij}$ 是多少归 `linearized-gravity`、`schwarzschild-solution`；光偏多少归 `light-deflection`。
- **篇幅风险**：低到中。

### 3.4 `stress-energy-curved` 弯曲时空中的能量-动量张量（第 26 层，约 92 分钟）

- **要回答的问题**：松手的石头越落越快，动能从零长到几十焦。狭义相对论说能量不会凭空出现，只能从旁边流过来（$\partial_\mu T^{\mu\nu}=0$）。可石头周围是真空，什么也没流过来。这些动能是哪来的？
- **讲解主线**：
  1. 先例子：一小团尘埃在电梯里看静止不动，$\partial_\mu T^{\mu\nu}=0$ 对；在地面看它越来越快，$\partial_\mu T^{\mu\nu}\ne0$。同一件事，换了参考系守恒式就坏了，要换一个写法。
  2. `def-minimal-coupling` 最小耦合：把狭义相对论的定律写成张量等式，$\eta\to g$、$\partial\to\nabla$，就是弯曲时空里的定律。道理：局部惯性系的那一点两种写法一样，而张量等式换坐标不变（`tensor-covariant-derivative#thm-coordinates-at-point`）。身份：等效原理加上「不额外带曲率」的假设；出现二阶导数时次序有歧义，差一项曲率，说一句。
  3. 弯曲时空里的 $T^{\mu\nu}$：意思仍按局部惯性系读（`stress-energy-tensor#def-stress-energy-tensor`）；理想流体 $T^{\mu\nu}=(\varepsilon+p)\frac{U^\mu U^\nu}{c^2}-p\,g^{\mu\nu}$，尘埃 $\rho U^\mu U^\nu$。易错：$T^{00}$ 是坐标分量，静止时它等于 $\frac{\varepsilon}{g_{00}}$，能量密度要用 $\frac1{c^2}T_{\mu\nu}U^\mu U^\nu$ 算。
  4. `thm-covariant-conservation` 协变守恒 $\nabla_\mu T^{\mu\nu}=0$。写开：$\partial_\mu T^{\mu\nu}+\Gamma^\mu_{\mu\lambda}T^{\lambda\nu}+\Gamma^\nu_{\mu\lambda}T^{\mu\lambda}=0$（引 `tensor-covariant-derivative#thm-tensor-derivative-formula`、`#thm-divergence-formula`）。前两项合成散度，最后一项像外力。
  5. 弱场低速下回到牛顿：$\nu=i$ 给 $\pdv{(\rho v^i)}t+\partial_j(\rho v^iv^j)=-\rho\,\partial_i\Phi$；例 1 接着说能量。
  6. `thm-dust-geodesic` 尘埃满足 $\nabla_\mu(\rho U^\mu U^\nu)=0$，则 $\nabla_\mu(\rho U^\mu)=0$，且 $U^\mu\nabla_\mu U^\nu=0$。**证全**：展开、和 $U_\nu$ 缩并、用 $U_\nu\nabla_\mu U^\nu=0$。意义：对尘埃，测地线假设不是另加的，由守恒推出来。
  7. `thm-hydrostatic` 静态时空里静止的理想流体：$\nabla p=-(\varepsilon+p)\nabla\ln\sqrt{g_{00}}$，弱场时 $-\rho\nabla\Phi$。压强也有「重量」。
  8. 总能量：$\nabla_\mu T^{\mu\nu}=0$ 不能积成「总量不变」，两处的矢量没法相加（回答 `stress-energy-tensor` p8 留下的话）；度规不随时间变时能救回一个，见 p5。
- **例题**：例 1 均匀引力场里一团尘埃从静止落下：$\nu=0$ 那一式给出动能密度的增长率 $-\rho\,\vb v\cdot\nabla\Phi$，正是牛顿力学里重力的功率；同一件事在局部惯性系里两边都是零。所以「动能从引力场来」是换了坐标以后记账的说法。例 2 一柱静止的光（$p=\frac\varepsilon3$）竖在引力场里，由第 7 条解出 $\varepsilon\,g_{00}^2$ 处处相同；用到能量密度和温度四次方成正比（链 `photon-gas`，当已知），$T\sqrt{g_{00}}$ 处处相同：热平衡时低处反而更热。这是托尔曼（Richard Tolman）1930 年指出的。地面上每低 $10$ 米只热 $10^{-15}$，中子星表面（$g_{00}=0.655$）比远处热 $24\%$。白话：热也有重量，往下沉。
- **图**：SVG：同一团尘埃，左边局部惯性系里世界线竖直、右边地面坐标里世界线弯，画出一小块时空盒子流进流出的量。
- **术语**：进表 `minimal-coupling` 最小耦合 minimal coupling、`covariant-conservation` 协变守恒 covariant conservation。尘埃、理想流体用狭义相对论的。
- **题目草案**：
  - p1 简单：静态坐标里某处 $g_{00}=0.81$，那里静止的尘埃能量密度是 $\varepsilon$。$T^{00}$、$T_{00}$、$T^0{}_0$ 各是 $\varepsilon$ 的几倍：$(1.2346,\ 0.81,\ 1)$。
  - p2 简单（多选，B C）：判断 $\nabla_\mu T^{\mu\nu}=0$ 说了什么、没说什么。
  - p3 中等 ◆：把太阳中心那样热的辐射（$1.57\times10^7$ K，能量密度 $4.60\times10^{13}\ \mathrm{J/m^3}$，压强是它的三分之一）装进 $10$ 米高的箱子，放在地面上。箱底的压强比箱顶大多少帕：$0.0669$（题面给 $g=9.80$、$c=2.998\times10^8$，三位有效数字）。只算「能量除以 $c^2$ 的重量」得 $0.0502$，差在哪写进解答。
  - p4 中等 ◆：中子星里某处 $\varepsilon=1.0\times10^{35}$、$p=2.0\times10^{34}\ \mathrm{J/m^3}$，静止在那里的加速度计读 $2.0\times10^{12}\ \mathrm{m/s^2}$。往里走 $1$ 厘米（固有距离），压强增加多少，以 $10^{28}$ Pa 为单位：$2.67$（$c=3.00\times10^8$）。关键：加速度计读的正是 $c^2\lvert\nabla\ln\sqrt{g_{00}}\rvert$（`geodesic-equation` p6）；只算能量密度得 $2.22$，少了六分之一。
  - p5 难：设向量场 $\xi$ 满足 $\nabla_\mu\xi_\nu+\nabla_\nu\xi_\mu=0$。证 $J^\mu=T^{\mu\nu}\xi_\nu$ 满足 $\nabla_\mu J^\mu=0$；静态时空里取 $\xi=\partial_t$，写出守恒的总能量，弱场时它等于静能加动能加引力势能。
  - p6 难：对理想流体，把 $\nabla_\mu T^{\mu\nu}=0$ 投影到垂直于 $U$ 的方向，得 $\frac{\varepsilon+p}{c^2}A^\mu=\bigl(g^{\mu\nu}-\frac{U^\mu U^\nu}{c^2}\bigr)\partial_\nu p$；静止时给出第 7 条。（沿 $U$ 的那一半 `stress-energy-tensor` p6 做过，题干写成已知。）
  - p7 思考 ◆：一只结实的箱子，里面装满光，总能量 $E$。照 p3 的办法，光对箱底、箱顶的压力差对应 $\frac43\frac E{c^2}$ 的重量，可称出来箱子只重了 $\frac E{c^2}$。多出来的三分之一去了哪里？（箱壁被光往外撑，壁里是拉力，也就是负的压强。静止的箱子里各方向的应力合起来正好抵消：$\int_{\text{壁}}T^{zz}\dd V=-pV=-\frac E3$。所以壁的重量少了 $\frac13\frac E{c^2}$，和光多出来的那份相抵。）
  - p8 思考 ◆：水电站把水放下去发电。学校里说能量原来存在水和地球的引力势能里。存在哪一处？在自由下落的舱里去找，找得到吗？为什么写不出一个「引力能量密度」的张量？
- **误区候选**：「$\nabla_\mu T^{\mu\nu}=0$ 就是能量守恒」；「真空里 $T^{\mu\nu}=0$，所以真空里没有引力」；「压强只会往外推，不会增加重量」。
- **留给后面**：引力由谁产生归 `einstein-field-equations`；膨胀宇宙里的能量归 `cosmological-redshift`、`friedmann-equations`。
- **篇幅风险**：低到中。

### 3.5 `geodesic-deviation` 潮汐力与测地偏离（第 26 层，约 100 分钟）

- **要回答的问题**：2009 年升空的 GOCE 卫星一直在自由下落，舱里什么都失重，看不见地面，也不用雷达。它却画出了地下哪里密、哪里疏。在一个「引力消失」的舱里，怎样量出引力？
- **讲解主线**：
  1. 先例子：舱里相隔 $\vb\xi$ 的两个小球，牛顿力学给 $\ddot\xi^i=-\mathcal E_{ij}\xi^j$，$\mathcal E_{ij}=\partial_i\partial_j\Phi$。`def-tidal-tensor` 潮汐张量。对球形天体算出来：竖直 $-\frac{2GM}{r^3}$，水平两个 $\frac{GM}{r^3}$，重新得到 `einstein-equivalence-principle#thm-tidal-estimate` 的 $\frac{2gh}R$、$\frac{gd}R$（TODO 点名）。
  2. 二维的样子：球面上两条起初平行的大圆越走越近，$\xi''=-K\xi$。舱里两球「起初平行、后来靠拢」是同一件事，只是时间也算一维。
  3. `thm-geodesic-deviation` 测地偏离方程：$\frac{D^2\xi^\rho}{\dd\tau^2}=R^\rho{}_{\sigma\mu\nu}U^\sigma U^\mu\xi^\nu$（指标次序照稿子丙）。**证全**：取一族测地线 $x(\tau,\sigma)$，$U=\partial_\tau$、$\xi=\partial_\sigma$ 可交换，$\nabla_U\nabla_U\xi=\nabla_U\nabla_\xi U=R(U,\xi)U+\nabla_\xi\nabla_UU$，最后一项是零（引 `riemann-curvature#def-riemann-tensor`、挠率为零）。条件：$\xi$ 很小、相对速度很小。
  4. `thm-tidal-riemann` 局部惯性系里、自由下落的人看，$\ddot\xi^i=-c^2R^i{}_{0j0}\xi^j$；弱场低速时 $c^2R^i{}_{0j0}\approx\partial_i\partial_j\Phi$。所以牛顿的潮汐张量就是曲率的六个分量。推导放 p6，正负号在讲解里拿球形天体核一遍。
  5. `thm-tidal-trace` 对角元之和 $c^2R_{00}=\nabla^2\Phi=4\pi G\rho$（$R_{00}=R^i{}_{0i0}$）。真空里和为零：往一个方向拉长多少，另两个方向合起来就压扁多少，一小团自由的球体积（到二阶）不变；有物质时才整体往里缩。这是场方程的第一块料。
  6. `def-true-gravity` 有没有真正的引力，看黎曼张量是不是零：不是零，任何坐标都消不掉（张量）；一片区域里处处是零，附近就能取到 $g=\eta$（引 `riemann-curvature#thm-flat`）。转台、匀加速火箭的度规看着复杂，黎曼张量是零。
  7. 局部惯性系能有多大：偏差约是（曲率）乘（尺寸）的平方；要在时间 $T$ 里看不出，要 $cT$、尺寸都远小于曲率半径，见 p4。
- **例题**：例 1 GOCE 在 $255$ 千米高处，竖直方向的梯度 $\frac{2GM}{r^3}=2.74\times10^{-6}\ \mathrm{s^{-2}}$，相距半米的两块金属相对加速度 $1.4\times10^{-6}\ \mathrm{m/s^2}$。脚下多一片山系（设一百千米见方、平均高两千米），梯度约变 $4\times10^{-10}\ \mathrm{s^{-2}}$，是总量的万分之一二；仪器能分辨 $10^{-11}$ 到 $10^{-12}\ \mathrm{s^{-2}}$（暂找不到来源）。例 2 海潮：月亮、太阳在地球表面造成的潮汐加速度分别是 $1.10\times10^{-6}$、$0.51\times10^{-6}\ \mathrm{m/s^2}$，月亮约是太阳的 $2.2$ 倍，尽管太阳的引力大得多：比的是距离的三次方。初一、十五两者同向，所以大潮。
- **图**：SVG：左，球面上两条由平行而靠拢的大圆；右，绕地球自由下落的一圈小球，过一会儿变成竖着的椭圆，标出伸长是压扁的两倍。
- **术语**：进表 `tidal-tensor` 潮汐张量 tidal tensor、`geodesic-deviation-equation` 测地偏离方程 geodesic deviation equation、`spacetime-curvature` 时空弯曲 spacetime curvature（`einstein-equivalence-principle:59` 已括注过英文，收尾补标）。
- **题目草案**：
  - p1 简单 ◆：重力梯度仪沿三个互相垂直的方向各装一对加速度计，在真空的轨道上读出 $\mathcal E_{xx}=0.548$、$\mathcal E_{yy}=0.959$（$10^{-6}\ \mathrm{s^{-2}}$），第三对坏了。$\mathcal E_{zz}$ 是多少：$-1.507$。
  - p2 简单（多选，A B D）：什么情形黎曼张量一定是零、什么情形不是。
  - p3 中等 ◆：木卫一总用同一面对着木星，绕一圈 $1.769$ 天，半径 $1822$ 千米。不给木星的质量和距离，求它表面正对木星那一点上，木星的潮汐加速度（相对中心）：$6.16\times10^{-3}\ \mathrm{m/s^2}$，是月亮在地球上的五千多倍。关键：圆轨道上 $\frac{GM}{r^3}=\omega^2$。
  - p4 中等 ◆：把 $\frac1{\sqrt{\lvert R^r{}_{0r0}\rvert}}$ 当作「曲率半径」，地面附近的时空弯得有多厉害，以日地距离为单位：$1.14$。和 `newtonian-limit` 例 1 的 $1$ 光年不是一回事，解答说清那个是椅子推出来的。
  - p5 难：不用算子写法，由两条相邻测地线的坐标方程相减，在 $\Gamma=0$ 的点推出测地偏离方程。
  - p6 难：静态弱场里算 $R^i{}_{0j0}=\frac1{c^2}\partial_i\partial_j\Phi$，再算 $R_{00}$；说明丢掉了哪些项。
  - p7 思考 ◆：GRACE 是 2002 年起一前一后飞的两颗卫星，相距约 $220$ 千米，只量彼此的距离。前一颗先飞近一片地下水多的地方，会先怎样？后一颗跟上来以后呢？为什么每个月量一遍，就能看出印度北部的地下水在变少？
  - p8 思考：在一个很厚的空心球壳里面，处处测不到潮汐，物体也不往哪边落。那里有没有引力？壳里的钟和很远处的钟走得一样快吗？「有没有真正的引力」这句话要怎样说才不出错？
- **误区候选**：「自由下落的舱里测不出引力」；「时空弯不弯看 $\Gamma$（或看 $g_{\mu\nu}$ 是不是常数）」；「潮汐是月亮把海水往上吸」（对着和背着两边都鼓，`shell-theorem` 说过，这里给数）。
- **留给后面**：$R_{00}$ 等于什么普遍的东西归 `einstein-field-equations`；引力波使一圈小球变形归 `gravitational-waves`。
- **篇幅风险**：中。

### 3.6 `einstein-field-equations` 爱因斯坦场方程（第 27 层，约 116 分钟）

- **要回答的问题**：把地球的表面积量准，照 $4\pi R^2$ 算出半径，再真的从地面打一口井到地心去量。费曼说，井会比算出来的长 $1.5$ 毫米。多出来的这点长度正比于里面的物质。是哪一条定律规定了物质让空间多出多少？
- **讲解主线**：
  1. 手上有的：$\nabla^2\Phi=4\pi G\rho$、$c^2R_{00}=\nabla^2\Phi$，所以静止的尘埃旁边 $R_{00}=\frac{4\pi G}{c^4}T_{00}$。它只是一个分量，还只在尘埃静止的那个参考系里。
  2. 一步步猜，做成表，每行标明推理或假设：
     - 假设 1：定律是张量等式（等效原理要它在局部惯性系里、任何坐标里都对）。
     - 推理（由假设 1）：源只能由 $T_{\mu\nu}$ 造。能量密度换参考系时带两个 $\gamma$（`stress-energy-tensor`），单独的 $\rho$ 不是张量，它是 $T_{\mu\nu}$ 的一个分量。
     - 假设 1′：右边取整个 $T_{\mu\nu}$，不只取它的迹。由假设 1 推不出这一步：只取迹 $T^\mu{}_\mu$ 也是一条合乎张量要求的路，就是 p7 的诺德斯特伦理论，要靠实验否掉。取 $T_{\mu\nu}$ 的提示来自第 1 条：左边手上有的 $R_{00}$ 本来就是一个两指标张量的分量。
     - 假设 2：左边只用度规和它的一、二阶导数，对二阶导数是一次的（泊松方程就是这样）。
     - 引用：满足它的对称张量只有 $aR_{\mu\nu}+bRg_{\mu\nu}+eg_{\mu\nu}$（这是定理，这里不证）。
     - 推理：$\nabla^\mu T_{\mu\nu}=0$ 要求左边的散度处处为零。由 `ricci-curvature#thm-contracted-bianchi` 得 $b=-\frac a2$，$e$ 是常数。$R_{\mu\nu}=\kappa T_{\mu\nu}$ 就不行（`ricci-curvature` p7 讲过那段历史，只回指）。
     - 推理：弱场回到泊松方程，定出 $a$。
  3. `def-einstein-equations` 爱因斯坦场方程 $G_{\mu\nu}-\Lambda g_{\mu\nu}=\frac{8\pi G}{c^4}T_{\mu\nu}$。`def-cosmological-constant` $\Lambda$：推理允许、实验定大小，约 $1.1\times10^{-52}\ \mathrm{m^{-2}}$，太阳系里完全不计；以下先取零。号差说明一段：别的书写 $+\Lambda g_{\mu\nu}$（引 `ricci-curvature#thm-sign-flip`）。
  4. `thm-trace-reversed` 取迹 $R=-\frac{8\pi G}{c^4}T$（$\Lambda=0$），等价形式 $R_{\mu\nu}=\frac{8\pi G}{c^4}\bigl(T_{\mu\nu}-\frac12Tg_{\mu\nu}\bigr)$。`def-vacuum-equations` 真空 $R_{\mu\nu}=0$；黎曼张量不必是零。
  5. `thm-field-newtonian` 弱场、慢的源：$00$ 分量给 $\nabla^2\Phi=4\pi G\rho$。**系数在这里定出来，证全**：$T\approx\rho c^2$，右边 $\frac{8\pi G}{c^4}\cdot\frac12\rho c^2$。
  6. `thm-pressure-gravitates` 理想流体静止时 $c^2R_{00}=\frac{4\pi G}{c^2}(\varepsilon+3p)-\Lambda c^2$。一小团静止的自由粒子体积满足 $\frac{\ddot V}V=-c^2R_{00}$。压强也吸引，$\Lambda$ 排斥。
  7. 数方程：10 个方程，散度恒为零占去 4 个，正好留下换坐标的 4 份自由。非线性：引力场本身也是源，两个解不能相加。守恒是场方程推出来的，不用另加。
  8. 说明不讲什么：1915 年希尔伯特（David Hilbert）由一个作用量也得到它，那条推法这里不讲。
- **例题**：例 1 一大片均匀的光（$p=\frac\varepsilon3$）和能量密度一样的尘埃，中间各放一小团静止的粒子，光里那一团收缩的加速度是尘埃里的 $2$ 倍。提醒：装光的箱子的壁有拉力，合起来就不多了（接 `stress-energy-curved` p7）。例 2 地球的井：静态、弱场时场方程的 $00$ 分量说空间的标量曲率（按正的度规算）是 $\frac{16\pi G\rho}{c^2}$，均匀的球半径多出 $\frac{GM}{3c^2}$：地球 $1.48$ 毫米，太阳 $492$ 米。推导放 p6，例题里只代入数、讲意思。
- **图**：SVG：一张流程图，从泊松方程、守恒、比安基恒等式三条线汇到场方程，假设的框用虚线、推理的用实线。
- **术语**：进表 `einstein-field-equations` 爱因斯坦场方程 Einstein field equations、`cosmological-constant` 宇宙学常数 cosmological constant、`vacuum-field-equations` 真空场方程 vacuum field equations。泊松方程标 `math.pde.poisson-equation`（TODO 点名）。
- **题目草案**：
  - p1 简单 ◆：一杯水里（密度 $1000\ \mathrm{kg/m^3}$，压强不计），时空的标量曲率 $R$ 是多少，以 $10^{-23}\ \mathrm{m^{-2}}$ 为单位：$-1.87$。解答说这个负号来自号差。
  - p2 简单（多选，D E）：真空、源、符号、守恒各一条。
  - p3 中等 ◆：中子星中心 $p=0.20\,\varepsilon$。让四周物质往里缩的那一项里，压强贡献了几分之几：$0.375$。解答说：压强越大反而越撑不住，这是中子星有质量上限的一个原因。
  - p4 中等 ◆：银河系和仙女座等组成的本星系群质量约 $2\times10^{12}$ 个太阳。离它多远，$\Lambda$ 的推斥正好抵消它的吸引（$\Lambda=1.1\times10^{-52}$，按弱场、球形算），以百万秒差距为单位：$1.40$。再远的星系就跟着膨胀走了。
  - p5 难：第 2 条里 $a$、$b$、$e$ 的推理写完整，包括「对一切度规都要成立」怎样用。
  - p6 难：静态球对称、$-g_{rr}=\bigl(1-\frac{2Gm(r)}{rc^2}\bigr)^{-1}$，由 $00$ 分量得 $m'(r)=4\pi r^2\rho$；推出均匀球的半径盈余 $\frac{GM}{3c^2}$。
  - p7 思考 ◆：1913 年诺德斯特伦（Gunnar Nordström）提出过只用一个标量势的相对论引力，源取 $T^\mu{}_\mu$。它满足弱等效原理；算出来水星的近日点每世纪倒退约 $7$ 角秒（当已知，读者在这里算不出）。光的 $T^\mu{}_\mu$ 是多少，光会不会受太阳影响而拐弯？用什么实验能一次否掉它？
  - p8 思考 ◆：1994 年阿尔库别雷（Miguel Alcubierre）写了一个度规，飞船坐在一个「泡」里比外面的光还快。随便写一个度规，代进场方程左边，总能算出一个 $T_{\mu\nu}$，这算不算「找到了解」？算出来的物质要能量密度为负，说明了什么？
- **误区候选**：「场方程是从更基本的东西证明出来的」；「$R_{\mu\nu}=0$ 说明时空是平的」；「只有质量产生引力」。
- **留给后面**：真空里的解归 `schwarzschild-solution`；$\Lambda$ 和宇宙归 `friedmann-equations`；弱场的全部分量归 `linearized-gravity`。
- **篇幅风险**：高。写到 118 以上时，先把第 7 条数方程压成两句，再把例 1 并进第 6 条。

### 3.7 `schwarzschild-solution` 史瓦西解（第 28 层，约 117 分钟）

- **要回答的问题**：太阳要是今晚忽然塌成一个半径 $3$ 千米的东西，八分钟后天就黑了。地球会不会被它吸进去？
- **讲解主线**：
  1. 球对称、静态、真空，要找的度规：$\dd s^2=A(r)c^2\dd t^2-B(r)\dd r^2-r^2(\dd\theta^2+\sin^2\theta\,\dd\varphi^2)$。为什么最一般的就是这样：$r$ 用面积半径规定（`spacetime-metric#def-areal-radius`），静态去掉交叉项。
  2. 非零的 $\Gamma$ 列成表（用 `geodesics-on-manifolds#thm-energy-variation` 的拉格朗日量法读出）；里奇张量的分量直接给出，计算放 p5：
     $R_{00}=\frac{A''}{2B}-\frac{A'}{4B}\bigl(\frac{A'}A+\frac{B'}B\bigr)+\frac{A'}{rB}$，$R_{rr}=-\frac{A''}{2A}+\frac{A'}{4A}\bigl(\frac{A'}A+\frac{B'}B\bigr)+\frac{B'}{rB}$，$R_{\theta\theta}=1-\frac1B-\frac r{2B}\bigl(\frac{A'}A-\frac{B'}B\bigr)$，$R_{\varphi\varphi}=\sin^2\theta\,R_{\theta\theta}$。
  3. `thm-schwarzschild-metric` **证全**：$\frac BAR_{00}+R_{rr}=0$ 给 $(AB)'=0$，远处平直给 $AB=1$；$R_{\theta\theta}=0$ 给 $(rA)'=1$，$A=1-\frac{r_{\mathrm s}}r$；别的分量自动满足。远处和 $1+\frac{2\Phi}{c^2}$ 对上，$r_{\mathrm s}=\frac{2GM}{c^2}$。
  4. `def-schwarzschild-radius` 史瓦西半径，附表：地球 $8.87$ 毫米、太阳 $2.95$ 千米、$1.4$ 个太阳的中子星 $4.14$ 千米（星半径约 $12$ 千米）、银心黑洞 $0.085$ 天文单位、M87* $128$ 天文单位。管的范围：星体外面、$r>r_{\mathrm s}$；$r=r_{\mathrm s}$ 处的毛病留给 `black-holes`。$M$ 的意思：远处的轨道量出来的质量，星体内部的引力能也算在里面。
  5. `thm-birkhoff` 伯克霍夫定理：球对称的真空，不假定静态，也只有这一个解。思路：$A$、$B$ 含 $t$ 时 $R_{0r}=\frac1{crB}\pdv Bt=0$，所以 $B$ 不随时间变，$A$ 里剩下的时间因子换一下 $t$ 就吸收掉（完整见 p6）。推论：球对称的塌缩、脉动在外面什么都不改，地球照旧转。回答开头。
  6. `thm-schwarzschild-redshift` $r$ 处静止的光源发光，远处收到 $\frac f{f_0}=\sqrt{1-\frac{r_{\mathrm s}}r}$（代 `newtonian-limit#thm-static-redshift`）。
  7. 径向的固有距离 $\int\frac{\dd r}{\sqrt{1-r_{\mathrm s}/r}}$ 比 $\Delta r$ 大；赤道面空间部分可以画成一个喇叭面 $z^2=4r_{\mathrm s}(r-r_{\mathrm s})$，写明它不是橡皮膜，竖直方向没有物理意义。
  8. `thm-schwarzschild-conserved` 沿测地线（光也算）：$\mathcal E=\bigl(1-\frac{r_{\mathrm s}}r\bigr)\dv t\tau$、$\ell=r^2\sin^2\theta\,\dv\varphi\tau$ 不变（$\partial_t$、$\partial_\varphi$ 是基灵向量场，引 `lie-derivative#thm-killing-conserved`）；光把 $\tau$ 换成仿射参数。意思：$\mathcal E$ 是远处量的能量除以 $mc^2$，$\ell$ 是每千克的角动量。轨道总在过中心的一个平面里，取 $\theta=\frac\pi2$。
  9. 史实：1915 年底史瓦西（Karl Schwarzschild）在俄国前线服役时写出来，1916 年刊出，当年 5 月病逝。
- **例题**：例 1 兑现 `gravitational-redshift` p8（TODO 点名）：$2.8\times10^{30}$ 千克、半径 $12$ 千米的中子星，$r_{\mathrm s}=4.15$ 千米，$\frac f{f_0}=0.809$，低了 $19.1\%$；那里的一阶式子给 $17.3\%$。例 2 $1.4$ 个太阳的星，$r=12$ 千米和 $24$ 千米两层球面之间真的拉尺量是 $13.8$ 千米，不是 $12$；反过来说，只凭两圈的周长，住在外面的人就知道空间不是平的。
- **图**：SVG：喇叭面的剖面，标 $r$、固有距离；旁边画星体（内部另接一段圆滑的底，标明内部不是这个解）。
- **术语**：进表 `schwarzschild-metric` 史瓦西度规 Schwarzschild metric（`gravitational-redshift` p8 括注过「史瓦西解」，当别名）、`schwarzschild-radius` 史瓦西半径 Schwarzschild radius、`birkhoff-theorem` 伯克霍夫定理 Birkhoff's theorem。
- **题目草案**：
  - p1 简单 ◆：M87 星系中心的黑洞质量是 $6.5\times10^9$ 个太阳。把质量除以 $\frac43\pi r_{\mathrm s}^3$（只当一个量级，里面的体积不是这个），得多少 $\mathrm{kg/m^3}$：$0.436$，比空气还稀。造一个大黑洞用不着把东西压得很密。
  - p2 简单（多选，A C E）：$r$、$t$、$M$、适用范围各一条。
  - p3 中等 ◆：$1.4$ 个太阳质量的中子星，表面发出的一条谱线到远处波长变为 $1.25$ 倍。星的半径（面积半径）多少千米：$11.5$。
  - p4 中等 ◆：飞船开着发动机悬停在银心黑洞（$4.3\times10^6M_\odot$）外 $r=3r_{\mathrm s}$ 处。船上的加速度计读多少，以 $10^5\ \mathrm{m/s^2}$ 为单位：$4.81$（用 `geodesic-equation` p6 的式子；只按 $\frac{GM}{r^2}$ 算得 $3.93$）。
  - p5 难：由 $\Gamma$ 算出 $R_{00}$、$R_{rr}$、$R_{\theta\theta}$。
  - p6 难：$A$、$B$ 都随 $t$ 变时算 $R_{0r}$，把伯克霍夫定理证完；说明换 $t$ 那一步为什么行。
  - p7 思考 ◆：1965 年已知一颗类星体的红移到了 $2.01$。当时有人说这是强引力造成的，不是离得远。1959 年布赫达尔（Hans Buchdahl）证过：密度往外不增大的静止星体，半径一定大于 $\frac98r_{\mathrm s}$（当已知）。由此能排除什么？还剩下什么漏洞？
  - p8 思考 ◆：科学馆里常用一张绷紧的橡皮膜，中间放铁球，让小球绕着转。它哪里像、哪里不像史瓦西时空？小球靠什么往中间走？地面附近让苹果落地的，主要是膜没画出来的哪一部分？
- **误区候选**：「太阳变成黑洞会把行星都吸进去」；「$r$ 是到中心的距离」；「$M$ 是组成星体的原子质量之和」（差一份结合能）。
- **留给后面**：轨道归 `schwarzschild-orbits`；$r=r_{\mathrm s}$ 里外归 `black-holes`；星体内部不讲，说一句。
- **篇幅风险**：高。写到 119 以上时，第 7 条的喇叭面挪进 p8 题干，史实压成一句。

### 3.8 `schwarzschild-orbits` 史瓦西时空中的轨道（第 29 层，约 106 分钟）

- **要回答的问题**：在牛顿的引力里，只要绕得够快，离中心多近都掉不进去：角动量筑起一堵墙，越近越高。黑洞旁边，这堵墙会自己塌下来。塌在哪里？
- **讲解主线**：
  1. 先回忆 `central-forces#def-effective-potential` 的墙 $\frac{\ell^2}{2r^2}$。
  2. `def-gr-effective-potential` 由 $U\cdot U=c^2$ 和两个守恒量：$\frac12\bigl(\dv r\tau\bigr)^2+V_{\text{eff}}=\frac{c^2}2(\mathcal E^2-1)$，$V_{\text{eff}}=-\frac{GM}r+\frac{\ell^2}{2r^2}-\frac{GM\ell^2}{c^2r^3}$。只比牛顿多最后一项；它在 $r\to0$ 时赢过离心的那一项。写明横轴是固有时、$r$ 是面积半径，所以「像一维运动」是数学上的像。
  3. `thm-circular-orbits` 圆轨道 $r_\pm=\frac{\ell^2}{2GM}\Bigl(1\pm\sqrt{1-\frac{12G^2M^2}{c^2\ell^2}}\Bigr)$，外面的稳定、里面的不稳定；$\ell<\frac{\sqrt{12}\,GM}c$ 时没有圆轨道。
  4. `thm-isco` 最内稳定圆轨道 $r=\frac{6GM}{c^2}=3r_{\mathrm s}$（innermost stable circular orbit，ISCO）。思路：两个根并在一起；完整见 p5。边界情况：$3GM/c^2<r<6GM/c^2$ 有圆轨道但一碰就走；再往里连圆轨道都没有。
  5. `thm-circular-clock` 圆轨道上 $\bigl(\dv\varphi t\bigr)^2=\frac{GM}{r^3}$（用坐标时和面积半径，恰好和开普勒第三定律一样），$\dv\tau t=\sqrt{1-\frac{3GM}{c^2r}}$；弱场时回到 `gps-clocks` 的 $1-\frac{3GM}{2rc^2}$（那一节不在链上，只在末尾对一句）。
  6. `thm-isco-energy` 最内稳定圆轨道上 $\mathcal E=\sqrt{\frac89}$，物质从远处慢慢盘旋到这里，要放出静能的 $5.7\%$；氢聚变成氦只放出 $0.7\%$。
  7. `thm-orbit-types-gr` 从很远处几乎静止地落来的：$\ell>\frac{4GM}c$ 的绕过去再回到远处，更小的一去不回。和牛顿的「只要 $\ell\ne0$ 就碰不到中心」比。
  8. `thm-orbit-shape` 轨道的形状方程：$u=\frac1r$，$\dv{^2u}{\varphi^2}+u=\frac{GM}{\ell^2}+\frac{3GM}{c^2}u^2$。近日点的进动由它来，留给 `perihelion-precession`。
- **例题**：例 1 类星体一般有 $10^{39}$ 瓦，在太阳系那么大的地方发出来。靠吸积（accretion）到最内稳定圆轨道为止，每年要吞约 $3.1$ 个太阳；靠氢聚变要二十几个。例 2 2018 年 GRAVITY 干涉仪看见银心黑洞旁边有亮斑约 $45$ 分钟绕一圈（暂找不到来源）。照 $\frac{GM}{r^3}$，$r\approx7.4\frac{GM}{c^2}$；最内稳定圆轨道上是 $33$ 分钟，正好在它外面一点。
- **图**：`function-plot`：$V_{\text{eff}}$ 以 $\frac{GM}{c^2}$、$c^2$ 为单位，滑块调 $\ell$，同时画牛顿的有效势对照；说明里不报 $r_\pm$ 的数，滑块的默认值避开 p3。
- **术语**：进表 `isco` 最内稳定圆轨道 innermost stable circular orbit（ISCO）、`accretion` 吸积 accretion。有效势用牛顿力学的条目（链上，不标，括注英文）。
- **题目草案**：
  - p1 简单 ◆：银心黑洞（$4.3\times10^6M_\odot$，不计转动）的最内稳定圆轨道上有一座观测站。它绕一圈，站里的钟走几分钟：$23.1$（远处的人数是 $32.6$ 分钟）。
  - p2 简单（多选，B D）：各区域有没有圆轨道、稳不稳。
  - p3 中等：$\frac{c\ell}{GM}$ 的平方是 $12.8$，两个圆轨道的半径（以 $\frac{GM}{c^2}$ 为单位）：$(8,\ 4.8)$。
  - p4 中等 ◆：X 射线双星 GRO J1655−40 的亮度有时每秒闪 $450$ 次。假定这是黑洞旁边稳定的圆轨道上绕圈的物质，黑洞又不转，它最多几个太阳重：$4.88$。由伴星的运动量出它约 $6.3$ 个太阳，说明了什么？（多半在转，见 `kerr-black-holes`。）
  - p5 难：圆轨道的条件、稳定的条件、最内稳定圆轨道和 $\mathcal E$，写完整。
  - p6 难 ◆：很远处以 $v\ll c$ 飞来的星际尘埃，瞄准距离（impact parameter）多大以内会被直接吞掉？截面是 $\frac{16\pi G^2M^2}{c^2v^2}$。对银心黑洞、$v=200$ 千米每秒，这个半径约是 $r_{\mathrm s}$ 的三千倍（$\frac{2c}v$）。
  - p7 思考 ◆：物质从远处笔直掉进黑洞，一路上放得出多少能量？为什么吸积要先成一个盘？盘里的物质要丢掉什么才能往里走，丢给谁？
  - p8 思考 ◆：飞船在离黑洞很近处绕圈，用发动机调节快慢。远处的经验是绕得越快、往外推的力越小。算一算 $r<\frac32r_{\mathrm s}$ 时会怎样：绕得越快，反而要往外推得越使劲。怎样理解「离心力」掉了头？
- **误区候选**：「黑洞旁边什么都会被吸进去」；「最内稳定圆轨道就是黑洞的边缘」；「$\frac{GM}{r^3}=\omega^2$ 准确成立，所以牛顿力学在那里也对」（$r$、$t$ 的意思变了）。
- **留给后面**：光归 `light-deflection`；进动归 `perihelion-precession`；转动的归 `kerr-black-holes`；掉进去归 `black-holes`。
- **篇幅风险**：中。

### 3.9 `perihelion-precession` 水星近日点的进动（第 30 层，约 96 分钟）

- **要回答的问题**：水星的椭圆自己也在慢慢转。把已知的原因全扣掉，每一百年还多转 $43$ 角秒，也就是 $4.8$ 千米外一根一米长的横杆张的角。19 世纪的人为它找过一颗新行星。为什么这么小的零头没有人敢放过？
- **讲解主线**：
  1. 为什么牛顿的椭圆不转：$\dv{^2u}{\varphi^2}+u=\frac{GM}{\ell^2}$ 的周期正好是 $2\pi$（`kepler-orbits#thm-orbit-equation`）。力随距离的变化稍微偏离平方反比，椭圆一般就会转（只把 $GM$ 改大改小不会：右边仍是常数）。
  2. 账本：观测到的 $5600''$ 每世纪里，$5025''$ 是地球的轴在进动、坐标自己在转；行星的牵引 $532''$，其中金星 $278''$、木星 $154''$、地球 $90''$；剩 $43''$（1947 年克莱门斯的数）。「500 多角秒」和「5600 角秒」分清楚。
  3. `thm-orbit-equation-gr` 由 `schwarzschild-orbits#thm-orbit-shape` 多一项 $\frac{3GM}{c^2}u^2$；它和 $u$ 之比是 $\frac{3GM}{c^2r}\approx8\times10^{-8}$。
  4. `thm-precession` 微扰法：代入零阶解，右边多出 $\propto e\cos\varphi$ 的一项和齐次解同频率，特解是 $\varphi\sin\varphi$，越积越大（引 `undetermined-coefficients#def-resonance`）。并回去，$u\approx\frac{GM}{\ell^2}\bigl[1+e\cos(\varphi-\delta\varphi)\bigr]$，每圈前移 $\Delta\varphi=\frac{6\pi GM}{c^2a(1-e^2)}$。说清只留到一阶，常数项和 $\cos2\varphi$ 项只让椭圆略变形。
  5. 哪颗行星最明显：$a$ 小、$e$ 大、圈数多。金星每世纪 $8.6''$，可是它的轨道太圆，近日点本身难定。地球的留给 p1，这里不报数。
  6. 史实：1859 年勒维耶（Urbain Le Verrier）报出 $38''$，有人声称看到了火神星（Vulcan）；纽康（Simon Newcomb）改为 $43''$；1915 年 11 月 18 日爱因斯坦的报告算出它，没有一个可调的数。
- **例题**：例 1 水星：$a=0.3871$ 天文单位、$e=0.2056$、周期 $87.97$ 天，每圈 $0.1035''$，每世纪 $43.0''$（照统一的 $1.477$ 千米算得 $42.99''$，常见的 $42.98''$ 用的是 $1.4766$，写三位两边一样）。例 2 恒星 S2 绕银心黑洞：$a=1039$ 天文单位、$e=0.885$、$16.1$ 年一圈，每圈转 $12.2'$，是水星每圈的七千倍；2020 年量出来了。最近时离黑洞 $120$ 天文单位。
- **图**：SVG：放大了几万倍的花瓣形轨道，标出相邻两次近日点的夹角；写明夸大。另一幅横条图：$5600''$ 的账本，按比例画。
- **术语**：进表 `apsidal-precession` 轨道进动 apsidal precession（别名近日点进动）。
- **题目草案**：
  - p1 简单 ◆：地球轨道每世纪的相对论进动：$3.84''$。
  - p2 简单（多选，A D E）：换行星、换偏心率、换中心质量，进动怎样变。
  - p3 中等 ◆：双脉冲星 J0737−3039 的两颗星 $2.454$ 小时绕一圈，$e=0.088$，轨道每年转 $16.90^\circ$。不靠别的，求两星质量之和是几个太阳：$2.59$（$a$ 用开普勒第三定律消掉）。题干要给两件当已知：两颗星一样重时，进动的式子和开普勒第三定律里的 $M$ 都换成两星质量之和（`two-body-problem` 不在链上；讲解只推了绕不动的中心）。
  - p4 中等 ◆：太阳要是有点扁，也会让水星的轨道转：每圈多 $\Delta\varphi=3\pi J_2\frac{R_\odot^2}{a^2(1-e^2)^2}$（当已知）。1967 年有人量得太阳相当扁，要是对，相对论就不准了。现在的 $J_2\approx2.2\times10^{-7}$，每世纪只给多少角秒：$0.0279$。
  - p5 难：微扰法写完整，证明丢掉的是 $\bigl(\frac{GM}{c^2p}\bigr)^2$ 量级，其中 $p=a(1-e^2)$。
  - p6 难 ◆：1894 年霍尔（Asaph Hall）提出把引力的幂次由 $2$ 改成 $2+\delta$。证明近圆轨道每圈转 $\pi\delta$，由水星定出 $\delta=1.6\times10^{-7}$；再算月亮每世纪该多转 $139''$（用取整后的 $\delta$；不取整是 $138''$，周期取恒星月 $27.32$ 天），和月球的观测不合（布朗，Ernest Brown，1903 年由月球的理论排除了它；当时能分辨到几角秒，暂找不到来源）。
  - p7 思考 ◆：1846 年由天王星走得不对，算出了海王星；1859 年由水星走得不对，算出的火神星却不存在。同样的办法，一次添物质对了、一次要改定律。事先怎样判断？星系转得太快这件事现在像哪一次？
  - p8 思考 ◆：只用狭义相对论、势能仍取 $-\frac{GMm}r$，算出来的进动是广义相对论的 $\frac16$，约 $7''$（当已知）。少掉的部分来自哪些没算的东西？为什么不能说「相对论效应」就是质量变大？
- **误区候选**：「水星每世纪总共只进动 $43$ 角秒」；「别的行星没有相对论进动」；「进动说明轨道不稳定」。
- **留给后面**：`action-angle-variables` 提过「水星近日点的进动，一部分来自广义相对论」，末尾回指一句。引力波使双星轨道缩小归 `gravitational-wave-sources`。
- **篇幅风险**：低到中。

### 3.10 `light-deflection` 光线偏折（第 29 层，约 110 分钟）

- **要回答的问题**：只用等效原理，能算出擦过太阳的星光偏 $0.87$ 角秒。1915 年以后爱因斯坦说是 $1.75$ 角秒，正好两倍。漏掉的那一半是什么？1919 年的日食怎样判了这个案？
- **讲解主线**：
  1. `def-impact-parameter` 瞄准距离 $b$：远处光线的延长线离中心多远；$b=\frac{\ell}{c\,\mathcal E}$（两个守恒量之比，和仿射参数怎样取无关）。
  2. `thm-photon-potential` 光的径向方程：$\bigl(\dv r\lambda\bigr)^2+\bigl(1-\frac{r_{\mathrm s}}r\bigr)\frac{\ell^2}{r^2}=c^2\mathcal E^2$，$\lambda$ 是仿射参数。墙的形状和能量无关，只有 $b$ 说了算。
  3. `thm-photon-sphere` 光子球：$r=\frac32r_{\mathrm s}$ 处光能绕圈，不稳定。`thm-critical-impact` $b_{\mathrm c}=\frac{3\sqrt3}2r_{\mathrm s}$：更小的都掉进去，所以远处看黑洞是一个比视界大的黑影。
  4. `thm-light-deflection` 形状方程 $\dv{^2u}{\varphi^2}+u=\frac{3GM}{c^2}u^2$（由第 2 条直接推），$b\gg r_{\mathrm s}$ 时微扰得 $\delta=\frac{4GM}{c^2b}$。非齐次方程的解法不在链上，写成：零阶是直线 $u_0=\frac{\sin\varphi}b$（$u''+u=0$ 由 `simple-harmonic-motion` 认得），一阶的修正直接给出 $u_1=\frac{GM}{c^2b^2}(1+\cos^2\varphi)$，代回去验证 $u_1''+u_1=\frac{3GM}{c^2}u_0^2$，再由 $u=0$ 读两头的角。思路给全，二阶的估计放 p5。
  5. 两倍从哪来：$\dd s^2=0$ 里时间那一项和空间那一项的系数偏离 $1$ 一样多。只改时间那一项，就是等效原理（`einstein-equivalence-principle` 例 1、误区 2）给的一半；另一半是空间弯了，在一个小舱里看不出来。慢的物体几乎只受前一半（`newtonian-limit` p8）。
  6. 1919 年 5 月 29 日的日食：爱丁顿（Arthur Eddington）在普林西比得 $1.61''\pm0.30''$，索布拉尔的一架望远镜得 $1.98''\pm0.12''$；索布拉尔另一架因晒热走焦、像不清，得 $0.93''$，没有采用，后来一直有人议论，1979 年重量底片支持当年的取舍（暂找不到来源）。现在射电干涉量类星体，和预言符合到万分之几。
  7. 边界情况：$b$ 只比 $b_{\mathrm c}$ 大一点时，光能绕黑洞转几圈再出来，弱偏折的式子完全不能用。
- **例题**：例 1 擦过太阳边缘：$b=R_\odot$，$\delta=1.75''$；把底片上星的位移按 $\frac1b$ 往外画，才能和望远镜没对准、底片热胀分开。例 2 M87* 的影子：直径张角 $\frac{2b_{\mathrm c}}D$，$6.5\times10^9M_\odot$、$16.8$ 百万秒差距，得 $39.7$ 微角秒；2019 年公布的亮环约 $42\pm3$ 微角秒。写明：这个质量本身就由这张照片定得最准，真正的核对是和恒星运动量出的质量比。
- **图**：`function-plot`：光的墙 $\bigl(1-\frac1x\bigr)\frac1{x^2}$（$x=\frac r{r_{\mathrm s}}$），水平线是 $\frac1{b^2}$，滑块调 $b$，说明里不报 $b_{\mathrm c}$ 的数；SVG：一束平行光射向黑洞，近的掉进去、稍远的绕圈、更远的只弯一点（形状用脚本算出来再画）。
- **术语**：进表 `impact-parameter` 瞄准距离 impact parameter（批次 31 稿子乙 `cross-sections` 也会要，两边各自定义各标自己的）、`photon-sphere` 光子球 photon sphere、`gravitational-light-deflection` 引力偏折 gravitational deflection of light、`black-hole-shadow` 黑洞的影子 black hole shadow。只加锚点：夏皮罗延迟（在 p6 起名）。
- **题目草案**：
  - p1 简单 ◆：2002 年木星从一颗类星体旁边经过。光要是擦着木星边缘过（质量 $1.898\times10^{27}$ 千克，半径 $7.149\times10^7$ 米），偏多少毫角秒：$16.3$。
  - p2 简单（多选，B C）：偏折和颜色、和 $b$、和质量的关系。
  - p3 中等 ◆：盖亚卫星（Gaia）给十几亿颗星定位置，误差小到百分之几毫角秒，整个天空都要改。一颗星和太阳正好相隔 $90^\circ$，光到地球时（离太阳 $1$ 天文单位）一共偏了多少毫角秒：$4.07$。关键：光只走完了全程的一半。
  - p4 中等：在 $r=2r_{\mathrm s}$ 处悬停往四面看，黑洞占住一个圆锥，圆锥的半顶角多少度：$66.7$（用当地的尺和钟换算 $b=\frac{r\sin\psi}{\sqrt{1-r_{\mathrm s}/r}}$）。解答点出：在 $\frac32r_{\mathrm s}$ 处正好占掉半个天。
  - p5 难：由形状方程做到二阶，证 $\delta=\frac{4GM}{c^2b}$，并估出丢掉的相对大小是 $\frac{r_{\mathrm s}}b$ 量级。
  - p6 难 ◆：1964 年夏皮罗（Irwin Shapiro）提出第四种检验：雷达波从太阳旁边来回，会迟到。推出往返多出约 $\frac{4GM}{c^3}\ln\frac{4r_1r_2}{b^2}$；对 2002 年卡西尼探测器（$r_1=1$、$r_2=8.43$ 天文单位，$b=1.6R_\odot$）是 $262$ 微秒。光在当地总是 $c$，为什么还会迟到？
  - p7 思考 ◆：1801 年索尔德纳（Johann Georg von Soldner）把光当成以 $c$ 飞的小球，用牛顿力学也算出 $0.87''$。1911 年爱因斯坦由等效原理得到同一个数。1914 年 8 月一支德国队去克里米亚拍日食，战争爆发没拍成。要是拍成了，量到 $1.7''$，爱因斯坦会怎样？「碰巧相同的错答案」该怎样看？
  - p8 思考 ◆：太阳外面有一层稀薄的等离子体，也会使无线电波拐弯。怎样把它和引力的偏折分开？（引力的偏折和频率无关，等离子体的大致和频率的平方成反比，题干给出。）为什么卡西尼要同时用两种频率？
- **误区候选**：「光有质量，所以被太阳吸引」（`einstein-equivalence-principle` 误区 2 说过，这里补上「照牛顿算也只有一半」）；「黑影就是视界」；「光在太阳旁边慢了，所以违反光速不变」。
- **留给后面**：几条光路到同一只眼睛归 `gravitational-lensing`。
- **篇幅风险**：中。

### 3.11 `gravitational-lensing` 引力透镜（新节，第 30 层，约 96 分钟）

- **要回答的问题**：1979 年，天文学家发现天上相隔 $6$ 角秒的两颗类星体，光谱一模一样。是双胞胎，还是同一颗被看见了两次？
- **讲解主线**：
  1. 一条光路偏 $\delta=\frac{4GM}{c^2b}$（`light-deflection#thm-light-deflection`）。离轴越远偏得越少，和玻璃透镜正相反，所以它没有焦点，会成两个像、一个环。
  2. `def-lens-equation` 薄透镜近似和透镜方程：源的真方向 $\beta$、像的方向 $\theta$，$\beta=\theta-\frac{D_{\mathrm{LS}}}{D_{\mathrm S}}\delta$。三个距离在近处就是普通的距离；宇宙学尺度上要用角直径距离，那时 $D_{\mathrm{LS}}\ne D_{\mathrm S}-D_{\mathrm L}$（旁白，链 `cosmological-redshift`）。薄：偏折只发生在透镜附近，远小于全程。
  3. `def-einstein-radius` 点质量：$\theta_{\mathrm E}=\sqrt{\frac{4GM}{c^2}\frac{D_{\mathrm{LS}}}{D_{\mathrm L}D_{\mathrm S}}}$；$\beta=0$ 时像是整个环，爱因斯坦环。
  4. `thm-two-images` $\theta_\pm=\frac12\bigl(\beta\pm\sqrt{\beta^2+4\theta_{\mathrm E}^2}\bigr)$，一个在环外、一个在环里、分在两边。
  5. `thm-magnification` 放大率：透镜不改变面亮度（这是定理，这里不证），像的面积变了多少就亮了多少；两像合起来 $\mu=\frac{u^2+2}{u\sqrt{u^2+4}}$，$u=\frac\beta{\theta_{\mathrm E}}$。分不开两个像时，只看见一颗星变亮又变暗：`def-microlensing` 微引力透镜。
  6. `thm-lens-mass` 对称的透镜，环里的质量由 $\theta_{\mathrm E}$ 直接定出，不问它发不发光。星系、星系团量出来的比看得见的多好几倍，暗物质最直接的证据之一；这里只说观测到什么，合起来看归 `cosmic-expansion-history`。
  7. 真实的透镜不是点、也不圆，会成四个像、弧；两条光路长短不同，源一闪，几个像先后闪，能用来量哈勃常数（旁白）。
- **例题**：例 1 爱因斯坦十字：一个近处的星系（约 $160$ 百万秒差距）周围有同一颗类星体的四个像，离中心约 $0.9''$。类星体远得多，$\frac{D_{\mathrm{LS}}}{D_{\mathrm S}}\approx1$，环里的质量约 $1.6\times10^{10}M_\odot$。例 2 银河系里一颗太阳那么重的暗星走到 $8$ 千秒差距外一颗星的前面（自己在 $4$ 千秒差距）：$\theta_{\mathrm E}=1.0$ 毫角秒，两个像根本分不开；可是以 $200$ 千米每秒走过一个 $\theta_{\mathrm E}$ 要 $35$ 天（横穿整个环两个多月），这期间亮度的起落量得出。
- **图**：`function-plot`：总放大率随 $u$ 的变化，滑块调最近时的 $u_0$，画出光变曲线，说明里不报 p3 的数；SVG：透镜的几何，标 $\beta$、$\theta$、$\delta$ 和三个距离，角度夸大。
- **术语**：进表 `gravitational-lens` 引力透镜 gravitational lens、`lens-equation` 透镜方程 lens equation、`einstein-ring` 爱因斯坦环 Einstein ring、`microlensing` 微引力透镜 microlensing。
- **题目草案**：
  - p1 简单 ◆：2017 年哈勃望远镜用一颗 $5.55$ 秒差距外的白矮星（Stein 2051 B）当透镜，由背景星的位移得出它的爱因斯坦环半径 $31.5$ 毫角秒。它的质量是几个太阳：$0.676$（背景星远得多）。
  - p2 简单（多选，A E）：和玻璃透镜比、和颜色、像的个数。
  - p3 中等 ◆：巡天看到一颗星平稳地变亮，最亮时是平时的 $3$ 倍，两种颜色变得一样多，再对称地暗回去。最近时源离透镜的方向差几个 $\theta_{\mathrm E}$：$0.348$。
  - p4 中等 ◆：一颗类星体的两个像在透镜星系两侧，离它 $5.0''$ 和 $1.0''$，当作点质量透镜。求 $\theta_{\mathrm E}$、源的真位置 $\beta$（角秒）、两像亮度之比：$(2.236,\ 4.0,\ 25)$。
  - p5 难：由面亮度不变推出放大率；证两像放大率之差（带号相加的大小）恰是 $1$，和 $u$ 无关。
  - p6 难 ◆：转动曲线平的星系，偏折角和 $b$ 无关，是 $\frac{4\pi\sigma^2}{c^2}$（$\sigma$ 是恒星的速度弥散，当已知）。求环的大小、$\beta$ 多大时只剩一个像；$\sigma=220$ 千米每秒时偏多少角秒（$1.40$）？
  - p7 思考 ◆：1936 年爱因斯坦应一位业余爱好者曼德尔（Rudi Mandl）的请求算出一颗星给另一颗星当透镜，结论是「没有多大希望」真的看到。他算得没错。后来人是靠哪两件他没想到的事看到的？
  - p8 思考 ◆：2006 年的子弹星系团：两个星系团对穿而过，热气体（普通物质的大头）撞在一起留在中间，透镜量出的质量却跟着星系走到了两边。这能说明什么？「把引力定律改一改，不要暗物质」这种想法要怎样才能对付它？
- **误区候选**：「引力透镜像放大镜一样把远处聚成一个清楚的像」；「看不见透镜就量不出它」；「爱因斯坦环的大小就是黑洞的大小」。
- **留给后面**：角直径距离归 `cosmological-redshift`（同一批更早的波，不在链上）。
- **篇幅风险**：低到中。

### 3.12 `black-holes` 视界与黑洞（第 29 层，约 118 分钟）

- **要回答的问题**：从远处看，掉向黑洞的人越来越慢，永远停在视界外面一点点。掉进去的人自己的表却照常走，几十微秒就过去了。两个说法都对。那么他到底掉没掉进去？
- **讲解主线**：
  1. $r=r_{\mathrm s}$ 处 $g_{00}=0$、$g_{rr}$ 无穷大，是坐标坏了还是时空坏了？先看熟的例子：匀加速火箭后面那道面（`spacetime-metric` p6），时空平平常常，只是坐标到了头。
  2. `def-curvature-singularity` 看不随坐标变的量：$R_{\mu\nu\rho\sigma}R^{\mu\nu\rho\sigma}=\frac{12r_{\mathrm s}^2}{r^6}$，在 $r_{\mathrm s}$ 处有限，在 $r=0$ 趋于无穷。前者是坐标奇点，后者是真的（曲率奇点）。
  3. `thm-infall-time` 从远处静止落下：$\mathcal E=1$、$\ell=0$，$\dv r\tau=-c\sqrt{\frac{r_{\mathrm s}}r}$，和牛顿的一样；从 $r_{\mathrm s}$ 到 $0$ 用固有时 $\frac{2r_{\mathrm s}}{3c}$。坐标时到 $r_{\mathrm s}$ 却发散。
  4. `def-eddington-finkelstein` 向内的爱丁顿-芬克尔斯坦坐标：$v=ct+r+r_{\mathrm s}\ln\bigl\lvert\frac r{r_{\mathrm s}}-1\bigr\rvert$，沿向内的光不变。$\dd s^2=\bigl(1-\frac{r_{\mathrm s}}r\bigr)\dd v^2-2\,\dd v\,\dd r-r^2\dd\Omega^2$，在 $r_{\mathrm s}$ 处好好的，仍是真空解。为什么可以把它当成更大的时空：场方程在 $r_{\mathrm s}$ 两边都成立，原来那套坐标在 $r>r_{\mathrm s}$ 的一片只盖住视界外面（$r<r_{\mathrm s}$ 是另一片，两片在 $r_{\mathrm s}$ 处接不上）。
  5. `thm-horizon-one-way` 光锥：向内的光 $\dd v=0$，另一支 $\dv rv=\frac12\bigl(1-\frac{r_{\mathrm s}}r\bigr)$。外面能往外走，$r_{\mathrm s}$ 上原地不动，里面也往里走。所以进得去、出不来，信号也出不来。
  6. `def-event-horizon` 事件视界：发出的光再也到不了远处的那些事件的边界。`def-black-hole` 视界里面的区域叫黑洞。边界情况：视界上没有墙、没有标记，经过时量不出来；它由全部的将来决定，单凭当地的实验不能断定。
  7. `thm-inside` 里面 $r$ 成了时间：任何不超光速的世界线 $r$ 只能变小，从视界到 $r=0$ 至多 $\frac{\pi r_{\mathrm s}}{2c}$（p6）。奇点不是「一个地方」，是将来的一个时刻。
  8. `thm-fading` 从外面看：最后的光越来越红、越来越稀，亮度按 $e^{-t/\tau}$ 的样子掉，$\tau$ 是 $\frac{r_{\mathrm s}}c$ 量级。几毫秒以后（恒星那么重的），什么都看不见了。所以「停在那里」不是一幅看得见的画面。
  9. 视界上的潮汐是 $\frac{c^2}{r_{\mathrm s}^2}$ 每米：越大的黑洞越温和。
  10. 怎样形成、在哪里：1939 年奥本海默（J. R. Oppenheimer）和斯奈德（Hartland Snyder）算出没有压强的尘埃球一直塌进去；天鹅座 X-1（1971 年前后）、银心、M87*。观测到的是「这么小的地方有这么重、又不发光」，没有哪个观测直接看见视界。旁白各一句：克鲁斯卡（Kruskal）坐标把整个解盖全，多出白洞，塌缩形成的黑洞没有那一半；霍金辐射使黑洞有温度，恒星那么重的比微波背景还冷，没有测到（链 `statistical-entropy` p4）。
- **例题**：例 1 三个黑洞，从视界到奇点（从远处静止落下的人）：$10$ 个太阳的 $66$ 微秒，银心的 $28$ 秒，M87* 的 $11.9$ 小时；视界上每米的潮汐加速度 $1.0\times10^8$、$5.6\times10^{-4}$、$2.4\times10^{-10}\ \mathrm{m/s^2}$。掉进前一个还没到就散了，掉进后两个过视界时毫无感觉。例 2 掉落的人每秒向外发一个闪光，远处收到的间隔怎样拉长：由第 4 条的坐标求出越靠近视界、收到的时刻按 $-\frac{2r_{\mathrm s}}c\ln(\dots)$ 推后，对 $10$ 个太阳的黑洞，每过 $0.2$ 毫秒光的频率就降为原来的 $\frac1e$。
- **图**：SVG：爱丁顿-芬克尔斯坦图，横轴 $r$、纵轴 $v-r$，画出几个光锥往里倒、向外的光线在视界两边分开、一条落下的世界线（用脚本算出再画）；旁边小图是同一条世界线在 $(r,ct)$ 里贴着 $r_{\mathrm s}$ 往上走。
- **术语**：进表 `black-hole` 黑洞 black hole、`event-horizon` 事件视界 event horizon、`coordinate-singularity` 坐标奇点 coordinate singularity、`curvature-singularity` 曲率奇点 curvature singularity、`eddington-finkelstein-coordinates` 爱丁顿-芬克尔斯坦坐标 Eddington–Finkelstein coordinates。
- **题目草案**：
  - p1 简单 ◆：飞船误入 M87*（$r_{\mathrm s}=1.92\times10^{13}$ 米）的视界。不管怎样开发动机，船上的钟最多还能走几小时：$27.9$。
  - p2 简单（多选，A C D）：坐标奇点、视界、外面看到什么。
  - p3 中等 ◆：一个人（$2$ 米）从远处脚朝下落进黑洞。到视界时头脚的相对加速度正好是 $10g$（$98\ \mathrm{m/s^2}$），黑洞几个太阳重，以 $10^4$ 为单位：$1.45$。
  - p4 中等：$10$ 个太阳的黑洞，$r=1.001r_{\mathrm s}$ 处往外发一束光，坐标时过多少毫秒到 $2r_{\mathrm s}$：$0.779$。平直空间里只要它的八分之一左右。
  - p5 难：由史瓦西度规换到 $v$，验证第 4 条；求两支光线，说明为什么里面两支都朝里。
  - p6 难：证从视界到 $r=0$ 的固有时至多 $\frac{\pi r_{\mathrm s}}{2c}$，并说明开发动机往外冲为什么一般只会更短。
  - p7 思考 ◆：1783 年米切尔的暗星（`gravitational-potential` p6）半径公式和 $r_{\mathrm s}$ 一样。站在暗星上往外照手电，和在黑洞里往外照，光各会怎样？坐火箭慢慢往外爬呢？两者最要紧的分别是哪一条？
  - p8 思考 ◆：1939 年爱因斯坦发表一篇文章：一群质点绕共同的中心做圆周运动，凭自身的引力成团；团还没有缩到史瓦西半径，质点的速度就要到光速了。他由此说「史瓦西奇点」在自然里不存在。同一年奥本海默和斯奈德得出相反的结论。爱因斯坦的计算没有错，错在哪一步推断？
- **误区候选**：「黑洞是一个密度无穷大的球」；「掉进去的人在视界上撞到什么」；「视界里面光速变成零」；「时间在视界上停止」。
- **留给后面**：转动的归 `kerr-black-holes`；影子归 `light-deflection`（同一波，别互引）。
- **篇幅风险**：高。写到 119 以上时，例 2 的推导压短，第 10 条的旁白各留半句。真写过 120 再来问（可拆出「黑洞的形成与观测」）。

### 3.13 `kerr-black-holes` 旋转黑洞（第 30 层，约 106 分钟）

- **要回答的问题**：2004 年，一颗卫星带着四只极圆的陀螺绕着地球飞了一年多。没有任何东西碰它们，陀螺的轴却跟着地球的自转歪了，一年约百万分之十度。换成一个飞快旋转的黑洞，连光都不能不跟着转。空间怎么会被「带着转」？
- **讲解主线**：
  1. 弱场的样子：转动的球在外面给出 $g_{0\varphi}$，大小由角动量 $J$ 定（`linearized-gravity` p6）。
  2. `def-kerr-metric` 克尔度规（1963 年，罗伊·克尔，Roy Kerr）用博耶-林德奎斯特坐标写出，$a=\frac J{Mc}$，$\Sigma=r^2+a^2\cos^2\theta$，$\Delta=r^2-\frac{2GM}{c^2}r+a^2$。写明：这是真空解，这里只给出、不推；$a=0$ 回到史瓦西，$r$ 很大时读出 $M$ 和 $J$。球对称的星体外面处处就是史瓦西解，克尔解却一般不是转动星体外面的场（星体转起来会鼓，各有各的样子），这里没有伯克霍夫那样的定理。
  3. `thm-kerr-horizon` 视界 $r_+=\frac{GM}{c^2}+\sqrt{\bigl(\frac{GM}{c^2}\bigr)^2-a^2}$，要 $a\le\frac{GM}{c^2}$。无量纲的 $a_*=\frac{cJ}{GM^2}$ 在 $0$ 到 $1$ 之间。
  4. `def-frame-dragging` 参考系拖曳：角动量为零的东西角速度是 $\omega=-\frac{c\,g_{0\varphi}}{g_{\varphi\varphi}}$，不是零；远处约 $\frac{2GJ}{c^2r^3}$。在视界上一切都以同一个 $\Omega_{\mathrm H}=\frac{ac}{r_+^2+a^2}$ 转。
  5. `def-ergosphere` 能层：视界外面 $g_{00}<0$ 的区域，外边界 $r_{\mathrm E}=\frac{GM}{c^2}+\sqrt{\bigl(\frac{GM}{c^2}\bigr)^2-a^2\cos^2\theta}$。`thm-no-static` 里面没有任何东西能静止（对远处），连光也得顺着转；可是还能出来，所以它不是视界。
  6. `thm-penrose-process` 彭罗斯过程（1969 年）：能层里可以有守恒能量为负的轨道，一块东西分成两半，负的掉进去，另一半带着比原来多的能量出来。取的是转动的能量；最多能取 $M-M_{\mathrm{ir}}$，$M_{\mathrm{ir}}^2=\frac{M^2}2\bigl(1+\sqrt{1-a_*^2}\bigr)$，至多 $29\%$（用到「视界面积不减」，这是定理，这里不证）。
  7. 顺着转的最内稳定圆轨道更近，$a_*\to1$ 时到 $\frac{GM}{c^2}$，吸积放出的能量由 $5.7\%$ 升到 $42\%$（只给出）。由此量黑洞的自转；`schwarzschild-orbits` p4 的 $6.3$ 个太阳对上了。
  8. 引力探测器 B：测地进动预言 $6606$、测得 $6601.8\pm18.3$；拖曳预言 $39.2$、测得 $37.2\pm7.2$，单位都是毫角秒每年（2011 年公布）。写明身份：自由下落的理想陀螺，自转轴沿轨道自己平行移动，这是等效原理带来的假设；由它算出这两个转速的过程不推，只给结果。
  9. 旁白：只由 $M$、$J$（和电荷）决定，「没有毛发」；喷流可能从转动取能量。
- **例题**：例 1 $10$ 个太阳、$a_*=0.7$：视界 $25.3$ 千米、赤道上能层到 $29.5$ 千米，视界每秒转约 $660$ 圈。例 2 引力探测器 B 在 $642$ 千米高的极轨道上，拖曳的平均值 $\frac{GJ_\oplus}{2c^2r^3}$（绕一圈平均得来，$J_\oplus=5.86\times10^{33}\ \mathrm{J\cdot s}$），约 $41$ 毫角秒每年，和用更细的模型算的 $39.2$ 差不多。这么一个角，相当于四百米外一根头发丝的粗细（取 $0.08$ 毫米）。
- **图**：SVG：俯视和侧视两张剖面，画视界、能层（两极处相接），赤道面上几条向内落的路线被带着转（脚本算出再画）。
- **术语**：进表 `kerr-metric` 克尔度规 Kerr metric、`ergosphere` 能层 ergosphere、`frame-dragging` 参考系拖曳 frame dragging、`penrose-process` 彭罗斯过程 Penrose process。
- **题目草案**：
  - p1 简单：$a_*=0.6$，视界半径、赤道上能层的外半径，以 $\frac{GM}{c^2}$ 为单位：$(1.8,\ 2)$。
  - p2 简单（多选，B E）：能层和视界分别能不能出来、能不能静止。
  - p3 中等 ◆：两个黑洞并合后剩一个 $10M_\odot$、$a_*=0.8$ 的黑洞。它的转动能最多能取出总能量的几分之几、合多少焦：$(0.106,\ 1.89\times10^{47})$。
  - p4 中等 ◆：转得最快的脉冲星之一每秒 $716$ 圈，设质量 $1.4M_\odot$、半径 $12$ 千米、当作均匀的球（题干给 $J=\frac25MR^2\Omega$：转动惯量不在链上）。它的 $a_*$ 是多少：$0.418$。解答说：普通恒星不小心就超过 $1$，塌成黑洞前必须先丢掉角动量。
  - p5 难：由 $\dd s^2>0$ 求固定 $r$、$\theta$ 时允许的角速度范围，证能层里范围不含零、视界上只剩一个值。
  - p6 难：由「面积不减」推出取出 $\delta E$ 时必须取走角动量 $\delta J\ge\frac{\delta E}{\Omega_{\mathrm H}}$，再得 $M_{\mathrm{ir}}$ 和 $29\%$。
  - p7 思考 ◆：牛顿转一桶水，水面凹下去；他说水是相对绝对空间在转。马赫（Ernst Mach）说是相对远处的星。1918 年兰斯（Josef Lense）、蒂林（Hans Thirring）算出转动的重物会带着旁边的惯性系转一点。这支持谁？要是把整个宇宙的物质都换成一个转动的厚壳呢？
  - p8 思考 ◆：引力探测器 B 从提出到升空四十多年，结果的误差约两成，比预定的大。拖曳效应别的办法（激光测距卫星）也量过。为一个大家都相信的数做这样的实验，值不值？「和预言一致」和「检验了预言」分别要怎样的精度？
- **误区候选**：「进了能层就出不来」；「旋转黑洞把空间像水一样搅动，所以空间是一种物质」；「转得多快都行」。
- **留给后面**：双黑洞并合归 `gravitational-wave-sources`（同一波）。
- **篇幅风险**：中。

### 3.14 `linearized-gravity` 线性化引力（第 28 层，约 104 分钟）

- **要回答的问题**：两束激光并排朝同一个方向射，能量会产生引力，它们会不会互相吸引、慢慢靠拢？要是相向而射呢？
- **讲解主线**：
  1. 场方程难在非线性。太阳系里 $h$ 不过 $10^{-6}$，两个 $h$ 相乘是 $10^{-12}$，丢掉。
  2. `def-linearized` $g_{\mu\nu}=\eta_{\mu\nu}+h_{\mu\nu}$，只留一阶，升降指标用 $\eta$。一阶的黎曼张量 $R_{\rho\sigma\mu\nu}=\frac12(\partial_\mu\partial_\sigma h_{\rho\nu}+\partial_\nu\partial_\rho h_{\sigma\mu}-\partial_\mu\partial_\rho h_{\sigma\nu}-\partial_\nu\partial_\sigma h_{\rho\mu})$（和 `riemann-curvature#thm-riemann-symmetries` 那条式子同形，那里靠 $\Gamma=0$，这里靠 $\Gamma\Gamma$ 是二阶）。
  3. `thm-gravity-gauge` 换坐标 $x^\mu\to x^\mu+\xi^\mu$（$\partial\xi$ 也小）使 $h_{\mu\nu}\to h_{\mu\nu}-\partial_\mu\xi_\nu-\partial_\nu\xi_\mu$，黎曼张量不变。所以 $h$ 里有一部分只是坐标。反例：$h_{00}=\frac{2gx}{c^2}$ 看着是引力场，黎曼张量是零。旁白：和电磁势的规范变换同一个道理。
  4. `def-trace-reversed` $\bar h_{\mu\nu}=h_{\mu\nu}-\frac12\eta_{\mu\nu}h$；`def-lorenz-gauge-gravity` 洛伦茨规范 $\partial^\mu\bar h_{\mu\nu}=0$，总能选到（解一个带源的波动方程 $\Box\xi_\nu=\partial^\mu\bar h_{\mu\nu}$；它有解是定理，这里不证，解的样子见 `retarded-potentials`，不在链上）。
  5. `thm-linearized-equation` 洛伦茨规范下 $\Box\bar h_{\mu\nu}=-\frac{16\pi G}{c^4}T_{\mu\nu}$，$\Box=\frac1{c^2}\frac{\partial^2}{\partial t^2}-\nabla^2$。每个分量一条波动方程，速度是 $c$。太阳那边有了变动，地球八分钟后才知道，兑现 `newtonian-limit` p7。补一句：「太阳忽然挪开」本身在这里就不许，$\partial^\mu T_{\mu\nu}=0$ 要求推它的东西也算进源里。
  6. `thm-weak-static-metric` 静止的弱源：$\bar h_{00}=\frac{4\Phi}{c^2}$，其余为零，换回来 $\dd s^2=\bigl(1+\frac{2\Phi}{c^2}\bigr)c^2\dd t^2-\bigl(1-\frac{2\Phi}{c^2}\bigr)(\dd x^2+\dd y^2+\dd z^2)$。空间那一半和时间那一半一样大，`newtonian-limit` 没定的量定了。
  7. 源在动：$\bar h_{0i}$ 由动量密度产生，转动的球有 $h_{0\varphi}$（p6）。旁白：像磁场，叫引力磁性。
  8. 自洽到什么程度：$\partial^\mu T_{\mu\nu}=0$ 是这一阶的守恒，意思是源不受引力影响；要算源怎样被引力推着动，得到下一阶。
- **例题**：例 1 弱场度规里光的坐标速度约 $c\bigl(1+\frac{2\Phi}{c^2}\bigr)$，太阳表面旁边像一层极稀的玻璃，折射率比 $1$ 大 $4.2\times10^{-6}$；光偏多少不在这里算。例 2 光束：能量密度 $\varepsilon$ 的光朝 $z$ 走，$T_{00}=T_{33}=\varepsilon$、$T_{03}=-\varepsilon$。另一束光受的影响正比于 $T_{\mu\nu}k^\mu k^\nu$：同向是 $0$，相向是 $4\varepsilon$；静止的石头受的是同样能量的尘埃的两倍。1931 年托尔曼等人算过这件事。
- **图**：SVG：左，三张网格：平直、只换坐标的 $h$、真有曲率的 $h$，前两张小球不靠拢、第三张靠拢；右，两束光同向、相向各一幅。
- **术语**：进表 `linearized-gravity` 线性化引力 linearized gravity、`gravity-gauge-transformation` 规范变换（引力的）gauge transformation、`trace-reversed-perturbation` 迹反转 trace-reversed perturbation、`lorenz-gauge-gravity` 洛伦茨规范（引力的）Lorenz gauge。电磁学有同名的两条，各标自己的。
- **题目草案**：
  - p1 简单 ◆：太阳表面 $\frac\Phi{c^2}=-2.12\times10^{-6}$。按第 6 条的度规，那里静止的钟每天比远处的慢几秒；坐标相差 $1$ 米的两点，用尺量比 $1$ 米多几微米：$(0.183,\ 2.12)$。
  - p2 简单（多选，C D）：哪些 $h$ 只是换坐标、哪些带曲率。
  - p3 中等 ◆：地面附近的潮汐可以写成 $h_{00}=k(x^2+y^2-2z^2)$。由地球表面竖直方向的潮汐 $\frac{2GM}{R^3}=3.08\times10^{-6}\ \mathrm{s^{-2}}$ 求 $k$，以 $10^{-23}\ \mathrm{m^{-2}}$ 为单位：$1.71$。
  - p4 中等 ◆：1984 年有人提议在南极点放傅科摆，扣掉地球的自转，看剩下的拖曳：转轴上是 $\frac{2GJ_\oplus}{c^2r^3}$。每年多少毫角秒：$2.2\times10^2$（$J_\oplus=5.86\times10^{33}$，$r=6357$ 千米，保留两位有效数字；算出来是 $220.5$，要三位的话，一年取 $365$ 天和 $365.25$ 天会得出 $220$ 和 $221$ 两个答案）。为什么比引力探测器 B 的大，却没人做成？
  - p5 难：黎曼张量在规范变换下不变；洛伦茨规范选得到；线性化的场方程写完整。
  - p6 难：匀速转动的均匀球，由推迟可以不计的 $\bar h_{0i}$ 积分得远处 $h_{0\varphi}=\frac{2GJ}{c^3r}\sin^2\theta$。积分式从哪来要写明：匀速转的球 $\bar h_{0i}$ 不随时间变，方程变成 $\nabla^2\bar h_{0i}=\frac{16\pi G}{c^4}T_{0i}$，和 `newtonian-limit#thm-poisson-gravity` 同形，照那里点源叠加的解写出来（$T_{0i}=-\rho c\,v_i$，下标的负号别丢）。
  - p7 思考 ◆：1805 年前后拉普拉斯（Pierre-Simon Laplace）设想引力有一个传播速度，那么行星受的拉力会指向太阳「刚才」的位置，轨道会越来越大。观测不到，他推出引力的速度至少是光速的几百万倍。可引力其实就以 $c$ 传。他漏了什么？匀速走的源，场指向哪里？（核稿推过：在太阳静止的参考系里场不随时间变，行星只是在一个静止的场里走，没有「刚才的位置」；换到太阳匀速走的参考系，由洛伦兹变换，场指向它此刻的位置。只有源在加速时才差一点，那一点正是引力波带走能量的来历。）
  - p8 思考：同号的电荷相斥，质量却只相吸。从电磁学的 $\Box A^\mu=\mu_0J^\mu$（不在链上，题干写成已知，链狭义相对论 `covariant-maxwell`）和 $\Box\bar h_{\mu\nu}=-\frac{16\pi G}{c^4}T_{\mu\nu}$ 比：源各是什么、哪一个能是负的、为什么引力的波要有两个指标？线性的理论为什么不可能是最后的答案？
- **误区候选**：「$h_{\mu\nu}\ne0$ 就有引力」；「规范是为了省事的近似」；「光没有质量，所以不产生引力」。
- **留给后面**：平面波、偏振归 `gravitational-waves`；四极公式归 `gravitational-wave-sources`；拖曳归 `kerr-black-holes`。
- **篇幅风险**：中。

### 3.15 `gravitational-waves` 引力波（第 29 层，约 108 分钟）

- **要回答的问题**：2015 年 9 月 14 日，一列引力波经过地球，使 LIGO 四千米长的臂伸缩了质子直径的几百分之一。可是引力波伸缩的是空间本身，尺子、光的波长不也跟着伸缩吗？那怎么量得出来？
- **讲解主线**：
  1. 真空、洛伦茨规范里 $\Box\bar h_{\mu\nu}=0$，有以 $c$ 走的平面波（`waves-in-3d#thm-plane-wave`）。
  2. `thm-tt-gauge` 横向无迹规范：朝 $z$ 走的平面波，用剩下的换坐标自由可使 $h_{0\mu}=0$、$h_{3\mu}=0$、迹为零。十个数去掉四个规范条件、四个剩余自由，只剩两个。思路讲清，计算见 p5。
  3. `def-gw-polarization` $\dd s^2=c^2\dd t^2-(1+h_+)\dd x^2-(1-h_+)\dd y^2-2h_\times\dd x\,\dd y-\dd z^2$，$h_+$、$h_\times$ 是 $t-\frac zc$ 的函数，叫应变。**约定写死**：这里的 $h_+$ 是「$x$ 方向变长」为正，等于 $-h_{11}$（号差带来的负号，全领域照此）。
  4. `thm-free-particles-tt` 原来静止的自由粒子坐标一直不变（$\Gamma^i_{00}=0$），变的是固有距离：沿 $x$ 是 $\bigl(1+\frac12h_+\bigr)$ 倍。坐标不动不等于没有事。
  5. `thm-ring-deformation` 一圈自由粒子变成椭圆，面积（到一阶）不变；方向 $\varphi$ 上 $\frac{\delta\ell}\ell=\frac12(h_+\cos2\varphi+h_\times\sin2\varphi)$。用测地偏离重推：$\ddot\xi^i=\frac12\ddot h_{ij}\xi^j$（$c^2R^i{}_{0j0}=-\frac12\ddot h_{ij}$，$h_{ij}$ 取应变的号）。转 $45^\circ$ 两种偏振互换；转 $180^\circ$ 复原，和电磁波转 $360^\circ$ 不同。
  6. 回答开头：两条臂末端的镜子是自由的（水平方向），光走来回的时间由固有距离定；走一个来回只要 $27$ 微秒，比波的周期短得多，这一趟里 $h$ 几乎没变。（`michelson-interferometer` p7 说光在臂里来回约三百次才出来，那就是 $8$ 毫秒，和 $100$ 多赫的周期一样长了；所以「几乎没变」只对一趟说，臂也不能无限折叠下去。两条臂一条长 $\frac12hL$、一条短 $\frac12hL$，相差正是那里的 $hL$。）光被拉长的说法没有错，可新进来的光还是激光器的波长，读数看的是两臂光到齐的先后（引 `michelson-interferometer#thm-michelson-opd`；为什么臂长、怎样量小于一个条纹在那里 p7，不重讲）。
  7. `thm-gw-flux` 能流 $F=\frac{c^3}{16\pi G}\langle\dot h_+^2+\dot h_\times^2\rangle$。只给出、不推，说清难处：引力的能量没有当地的密度，要对几个波长平均才有意义。
  8. 三个频段：地面干涉仪几十到上千赫，空间的 LISA 毫赫，脉冲星计时纳赫（2023 年几个团队报告了证据）。
- **例题**：例 1 半径 $1$ 米的一圈粒子，$h_+=10^{-21}$ 和 $h_\times=10^{-21}$ 各变成什么样；再合成圆偏振，椭圆形状不变、只是转。例 2 GW150914 最强时 $h\approx1.0\times10^{-21}$、频率约 $200$ 赫：按一种偏振算，能流约 $6\times10^{-3}$ 瓦每平方米，约是满月照到地面的光（约 $3\times10^{-3}$）的两倍。圆偏振不在链上，例 1 里当场说清是「两种偏振差四分之一周期、一样强」。这么强的波穿过身体却毫无感觉，因为时空硬得惊人。
- **图**：SVG：两排各五个椭圆，$h_+$、$h_\times$ 在一个周期里的五个时刻（夸大写明）；LIGO 的两臂和波来的方向。
- **术语**：进表 `gravitational-wave` 引力波 gravitational wave（`michelson-interferometer` 等已写过，收尾补标）、`gravitational-wave-strain` 应变（引力波的）strain、`gravitational-wave-polarization` 引力波的偏振 polarization of gravitational waves、`transverse-traceless-gauge` 横向无迹规范 transverse–traceless gauge。
- **题目草案**：
  - p1 简单 ◆：计划中的 LISA 三艘飞船两两相距 $2.5\times10^9$ 米。沿一条臂偏振正合适、$h_+=1.0\times10^{-20}$ 的波使它伸长多少皮米：$12.5$。
  - p2 简单（多选，A B D）：两种偏振、面积、方向各一条。
  - p3 中等：$h_+=1.0\times10^{-21}$、$h_\times=2.0\times10^{-21}$，波垂直纸面射来，和 $x$ 轴成 $30^\circ$ 的方向上两点距离的相对变化，以 $10^{-21}$ 为单位：$1.12$。
  - p4 中等 ◆：2017 年 8 月 17 日，引力波到后 $1.74$ 秒，伽马射线也到了。源至少离我们 $26$ 百万秒差距，伽马射线最多比引力波晚发出 $10$ 秒、不会早发出。求 $\frac{v_{\text{引}}-c}c$ 的下界和上界，以 $10^{-16}$ 为单位：$(-30.9,\ 6.5)$。
  - p5 难：横向无迹规范选得到，写完整；说明哪一步用了真空。
  - p6 难：把 $x$、$y$ 轴转 $\psi$，证 $h_+\pm ih_\times$ 只乘 $e^{\mp2i\psi}$；由此证明一个 $L$ 形干涉仪对哪些方向、哪种偏振完全没有反应。（核稿推过：从正上方来的，对着两臂 $45^\circ$ 的那种偏振没有反应，这一半由转轴的式子就得；在两臂所在的平面里、沿两臂夹角平分线来的四个方向，两种偏振都没有反应，要另说一句：两臂对这条线对称，变化一样，相减为零。）
  - p7 思考 ◆：1936 年爱因斯坦和罗森（Nathan Rosen）写稿子说引力波不存在，因为平面波的解里有奇点。审稿人指出那只是坐标的毛病。照 `black-holes` 学过的，怎样分清坐标坏了和时空坏了？在这里可以算哪个量？（`black-holes` 同一波、不在链上，题干自己写明判断的办法。）
  - p8 思考 ◆：1969 年韦伯（Joseph Weber）用铝棒宣称测到了引力波，别的组重做都没有。1974 年以后大家不再相信。LIGO 凭什么一次就让人信？列出它做了哪几件韦伯没做到的核对。
- **误区候选**：「引力波来时两面镜子被推动」（在这套坐标里它们没动）；「尺和臂一起伸，所以量不出」；「引力波沿传播方向一伸一缩」（那是声波）。
- **留给后面**：谁发出来、多远、多重归 `gravitational-wave-sources`。
- **篇幅风险**：中。

### 3.16 `gravitational-wave-sources` 引力波的产生与双星并合（新节，第 30 层，约 112 分钟）

- **要回答的问题**：1974 年发现的一对中子星每 $7$ 小时 $45$ 分绕一圈。没有东西碰它们，轨道却每年缩 $3.5$ 米，快慢和爱因斯坦 1918 年的一条公式算的只差千分之几。能量去了哪里？
- **讲解主线**：
  1. 有源的解照抄推迟势（`retarded-potentials#thm-retarded-potentials`）：$\bar h_{\mu\nu}=-\frac{4G}{c^4}\int\frac{T_{\mu\nu}(t-R/c)}R\dd V$，每个分量一份。条件：弱场、源慢、远处、没有外来的波。
  2. `thm-source-virial` 由 $\partial_\mu T^{\mu\nu}=0$：$\int T^{ij}\dd V=\frac12\dv{^2}{t^2}\int\rho\,x^ix^j\dd V$。条件要写清：$\partial_\mu T^{\mu\nu}=0$ 说的是源不受引力影响（`linearized-gravity` 第 8 条）。靠引力绑着的双星照字面不满足它，要把引力场的应力也算进源里，得到的四极公式一样；这是定理，这里不证。哑铃、弹簧连着的两个球直接适用。
  3. `thm-quadrupole-strain` 远处的应变 $h_{ij}=\frac{2G}{c^4D}\ddot I_{ij}$ 取横向无迹的部分，$I_{ij}=\int\rho x_ix_j\dd V$。对照电偶极辐射数阶：质量不变，没有「单极」；动量守恒，没有「偶极」；头一个剩下的是四极。推论：球对称的脉动、绕对称轴匀速转的圆盘都不发（球对称的那一半和伯克霍夫定理一致，`schwarzschild-solution` 不在链上，只当旁白）。
  4. `thm-quadrupole-power` 功率 $P=\frac G{5c^5}\langle\dddot Q_{ij}\dddot Q_{ij}\rangle$，$Q$ 是无迹的四极矩。由能流公式对方向积分得来，角度积分这里不做，写明。$\frac{c^5}G=3.6\times10^{52}$ 瓦说明为什么平常的东西发不出。
  5. `thm-binary-radiation` 圆轨道双星：引力波频率是轨道的两倍；$P=\frac{32G^4}{5c^5}\frac{m_1^2m_2^2(m_1+m_2)}{a^5}$；正对时应变振幅 $h=\frac{4(G\mathcal M)^{5/3}(\pi f)^{2/3}}{c^4D}$。
  6. `thm-chirp` 能量少了就靠近、转得更快：$\dot f=\frac{96}5\pi^{8/3}\bigl(\frac{G\mathcal M}{c^3}\bigr)^{5/3}f^{11/3}$。`def-chirp-mass` 啁啾质量 $\mathcal M=\frac{(m_1m_2)^{3/5}}{(m_1+m_2)^{1/5}}$：频率和它的变化率两个数就定出它，再加振幅就定出距离。源在远处时读出的是 $(1+z)\mathcal M$（旁白）。
  7. 最后几圈速度到了半个光速，这些式子只剩量级，要靠数值解；2005 年才算通。
  8. 椭圆轨道多一个因子，赫尔斯-泰勒的 $e=0.617$，是 $11.9$ 倍（当已知）。
- **例题**：例 1 赫尔斯-泰勒双星（$1.44$、$1.39M_\odot$，周期 $7.752$ 小时）：周期每秒缩短 $2.40\times10^{-12}$ 秒，每年短 $76$ 微秒，轨道每年缩 $3.5$ 米；几十年累积的提前和预言在千分之几以内符合（扣掉银河系里的加速以后）。1993 年诺贝尔奖。例 2 GW150914：公布的波形在约 $0.2$ 秒里从 $35$ 赫升到 $150$ 赫。把 $\dot f$ 的式子积分，$\Delta t=\frac5{256}\bigl(\frac{G\mathcal M}{c^3}\bigr)^{-5/3}\pi^{-8/3}\bigl(f_1^{-8/3}-f_2^{-8/3}\bigr)$，得 $\mathcal M\approx27M_\odot$；公布的值约 $30$（用整段波形对出来的；代回去，$35$ 赫处每秒升 $77$ 赫，$0.17$ 秒升到 $150$ 赫）。往下用 $30$：两个一样重时合计至少 $69M_\odot$，到 $150$ 赫（每秒绕 $75$ 圈）还没碰上，相距约 $350$ 千米，两个史瓦西半径加起来就有 $200$ 千米。只有黑洞这么小。最后约 $3$ 个太阳的质量变成引力波，$5\times10^{47}$ 焦。
- **图**：SVG：双星轨道和垂直方向上的波形，标「转一圈、波两个周期」；`function-plot`：频率随时间的曲线 $f\propto(t_{\mathrm c}-t)^{-3/8}$，滑块调啁啾质量，不报题里的数。
- **术语**：进表 `quadrupole-formula` 四极公式 quadrupole formula、`chirp-mass` 啁啾质量 chirp mass、`compact-binary` 致密双星 compact binary。
- **题目草案**：
  - p1 简单 ◆：地球绕太阳转，按圆轨道双星的式子辐射多少瓦：$196$（保留三位有效数字）。解答说靠这个地球落进太阳要 $10^{23}$ 年。
  - p2 简单（多选，C E）：哪些东西在发引力波：匀速转的正圆飞轮、均匀胀缩的球、转动的哑铃、匀速直线飞的星、表面鼓了一个包的自转中子星。
  - p3 中等 ◆：HM Cancri 是一对白矮星，$321.5$ 秒绕一圈，引力波频率 $6.22$ 毫赫，每秒升高 $7.1\times10^{-16}$ 赫。啁啾质量是几个太阳：$0.321$。
  - p4 中等 ◆：设想一台探测器在 $100$ 赫能听出 $1.0\times10^{-22}$ 的振幅。啁啾质量 $1.2M_\odot$ 的双中子星，正对着我们，最远在多少百万秒差距处还听得见：$34.7$。真的探测器把几千圈叠起来听，远得多。
  - p5 难：第 2 条用两次守恒推出；对圆轨道双星求正对、侧看两个方向的 $h_+$、$h_\times$。
  - p6 难：由能量减少推出 $a^4$ 随时间直线下降，并合还要 $\frac{5c^5a^4}{256G^3m_1m_2(m_1+m_2)}$；由此说明为什么两颗相距 $1$ 天文单位的黑洞（各 $30M_\odot$）等不到并合，$0.1$ 天文单位的呢？
  - p7 思考 ◆：1922 年爱丁顿发现线性化理论里有的「引力波」只是坐标在波动，「以思想的速度传播」。直到 1950 年代还有人不信引力波带能量。赫尔斯-泰勒双星证明了哪几件事，没有证明哪几件？LIGO 补上的是哪一件？
  - p8 思考 ◆：GW150914 最亮的一瞬，功率约 $3.6\times10^{49}$ 瓦，超过可见宇宙里全部恒星的光。黑洞换成大一百倍的，峰值功率变不变？由量纲说明，再说大黑洞的不同在哪（频率、时间、总能量）。
- **误区候选**：「加速的物体就发引力波」（还要四极矩变得有第三阶导数）；「并合时放出的能量来自碰撞的热」；「引力波频率等于轨道频率」。
- **留给后面**：用它量哈勃常数归 `cosmic-expansion-history` 旁白。
- **篇幅风险**：中高。写到 118 以上时，第 7、8 条压成一句。

### 3.17 `flrw-metric` 宇宙学原理与 FLRW 度规（第 26 层，约 104 分钟）

- **要回答的问题**：不管朝哪个方向看，远处的星系都在离我们而去，越远越快。难道地球正好在一场爆炸的中心？
- **讲解主线**：
  1. 先例子：一根均匀拉长的橡皮筋上钉着几个扣子，每个扣子都看见别的扣子离自己去，速度正比于距离。
  2. `def-cosmological-principle` 宇宙学原理：在几亿光年以上的尺度上，宇宙处处一样（均匀）、朝各方向一样（各向同性）。身份：假设。各向同性有观测（微波背景各方向只差十万分之一），均匀由「我们不特殊」加各处的计数支持。反例：均匀而不各向同性（处处同方向的磁场）；绕一点各向同性而不均匀（以我们为中心的壳）。
  3. `def-comoving-coordinates` 共动坐标、宇宙时：让每个星系的坐标不变，用星系上的钟定 $t$。为什么交叉项 $g_{0i}$ 没有（否则有一个特殊方向）、$g_{00}=1$（处处一样，就能取成固有时）。真实的星系另有每秒几百千米的本动速度。
  4. `thm-flrw-metric` $\dd s^2=c^2\dd t^2-a(t)^2\Bigl[\frac{\dd r^2}{1-kr^2}+r^2(\dd\theta^2+\sin^2\theta\,\dd\varphi^2)\Bigr]$。推导：各向同性使三维的里奇张量处处是度规的倍数，均匀使倍数是常数 $2k$；用球对称的写法 $\frac{\dd r^2}{f(r)}+r^2\dd\Omega^2$ 解出 $f=1-kr^2$（p6）。单说标量曲率是常数不够，会多出 $\frac Cr$。引 `ricci-curvature#def-constant-curvature`、`#thm-constant-curvature-ricci`。
  5. 三种空间：$k=0$ 平直；$k>0$ 像球面，总体积有限、没有边；$k<0$ 是双曲空间，二维的样子就是 `riemannian-metrics` 的双曲半平面（不是解析几何里的双曲面）。局部只有这三种，整体还可以卷起来（`first-fundamental-form` p8，不重讲）。观测：$k$ 和零分不开，曲率半径若有，至少约两千亿光年。
  6. `def-scale-factor` 尺度因子 $a(t)$，今天取 $1$（$k$ 因此带单位）。提醒：多变量微积分把曲线坐标的 $h$ 也叫尺度因子，是两回事。
  7. `thm-comoving-geodesic` 坐标不变的星系在自由下落（$\Gamma^i_{00}=0$），没有东西推它们。
  8. `thm-hubble-law` 同一宇宙时量的固有距离 $D=a\chi$，$\dv Dt=HD$，$H=\frac{\dot a}a$（`def-hubble-parameter`，今天的叫哈勃常数，约 $70\ \mathrm{km/(s\cdot Mpc)}$，两种量法不一致，见 `cosmic-expansion-history`）。对任何一个星系上的人都一样，没有中心。$D>\frac cH$（约 $140$ 亿光年）时 $\dv Dt>c$，不违反相对论：它不是谁从谁旁边飞过的速度。
  9. 什么不膨胀：原子、太阳系、银河系都被束缚着，这条度规只管大尺度平均。
  10. 史实：斯里弗（Vesto Slipher）1910 年代量星系的频移；弗里德曼 1922 年、勒梅特（Georges Lemaître）1927 年从场方程得到膨胀的解；哈勃 1929 年的图，斜率约 $500$；罗伯逊、沃克 1930 年代证明度规的样子只能如此。
- **例题**：例 1 从我们看 $100$、$200$、$300$ 百万秒差距外的三个星系，退行每秒 $7000$、$14000$、$21000$ 千米。搬到第二个星系上再看一遍，仍是同一条直线；速度直接相减为什么可以（同一宇宙时的 $D$ 的变化率，不是狭义相对论的相对速度）。例 2 倒着放：匀速退回去，所有距离同时归零在 $\frac1{H_0}\approx140$ 亿年前。这只是量级，真的年龄要知道 $a(t)$。白话：归零的是比例，不是都挤到我们这一点。
- **图**：SVG：三个时刻的方格网，星系钉在格点上，格子变大、星系自己不变大；三种曲率各画一张二维的类比面。
- **术语**：进表 `cosmological-principle` 宇宙学原理 cosmological principle、`comoving-coordinates` 共动坐标 comoving coordinates、`cosmic-time` 宇宙时 cosmic time、`cosmic-scale-factor` 尺度因子（宇宙学的）scale factor、`flrw-metric` FLRW 度规 Friedmann–Lemaître–Robertson–Walker metric、`hubble-law` 哈勃定律 Hubble's law、`hubble-constant` 哈勃常数 Hubble constant、`peculiar-velocity` 本动速度 peculiar velocity。
- **题目草案**：
  - p1 简单 ◆：哈勃 1929 年得出的斜率约 $500\ \mathrm{km/(s\cdot Mpc)}$。照例 2 的办法，宇宙的年龄约多少亿年：$19.6$。解答说：那几年由放射性估出的地球年龄已经在十几亿到三十几亿年，和它一样大甚至更大（暂找不到来源）。
  - p2 简单（多选，A D）：均匀、各向同性、共动各一条。
  - p3 中等 ◆：星系的本动速度约每秒 $300$ 千米，混在退行速度里。要用一个星系把 $H_0=70$ 定到 $5\%$，它至少在多少百万秒差距外：$85.7$。仙女座星系为什么反而在靠近我们？
  - p4 中等：今天 $k>0$，某星系的坐标 $r$ 满足 $\sqrt k\,r=0.6$。它的固有距离是 $r$ 的几倍：$1.073$。
  - p5 难：由均匀、各向同性说明第 3 条：任何 $g_{0i}$、$g_{00}$ 随地点变都会挑出一个方向；写出换时间坐标那一步。
  - p6 难：三维球对称度规的里奇张量，由 $R_{ij}=2kg_{ij}$ 解出 $f$；再验只要求 $R=6k$ 会留下 $\frac Cr$，说明它不均匀。
  - p7 思考 ◆：1823 年奥伯斯（Heinrich Olbers）问：宇宙要是无限、不变、到处是星，朝任何方向看都该看到一颗星的表面，夜空应当和太阳一样亮。为什么夜里是黑的？膨胀和「年龄有限」各出了多少力，哪个更要紧？
  - p8 思考 ◆：1948 年邦迪、戈尔德、霍伊尔提出：宇宙不光处处一样，还时时一样。这时 $H$ 必须是常数，$a(t)$ 是什么函数？密度要不变，得怎样？哪些观测能把它和有开头的宇宙分开？
- **误区候选**：「膨胀是星系在空间里往外飞」；「宇宙从一点炸开，有个中心」；「平直的空间（$k=0$）说明时空是平直的」。
- **留给后面**：红移归 `cosmological-redshift`；$a(t)$ 归 `friedmann-equations`、`cosmic-expansion-history`。
- **篇幅风险**：中。

### 3.18 `cosmological-redshift` 宇宙学红移（第 27 层，约 110 分钟）

- **要回答的问题**：韦布望远镜拍到一个星系，光在路上走了一百三十多亿年。它现在离我们有多远？不是一百三十多亿光年，是三百多亿光年。光怎么走了比它「走的时间乘光速」还远的路？
- **讲解主线**：
  1. `thm-cosmological-redshift` $1+z=\frac{a(t_{\text{收}})}{a(t_{\text{发}})}$。**证全**：相邻两个波峰沿径向走同一段坐标距离 $\int\frac{c\,\dd t}a$，发出相隔 $\dd t_{\text{发}}$、收到相隔 $\dd t_{\text{收}}$，$\frac{\dd t_{\text{收}}}{a_{\text{收}}}=\frac{\dd t_{\text{发}}}{a_{\text{发}}}$。数波峰的办法和 `gravitational-redshift` 一样，那里 $\Delta t$ 相同是因为度规不变，这里因为 $a$ 在变就不同。
  2. `thm-momentum-redshift` 自由飞的东西（光也算）相对共动观察者的动量 $\propto\frac1a$（由 $\Gamma$ 或测地线方程）。本动速度会慢慢消掉；光子能量 $\propto\frac1a$。能量去哪了：没有随时间平移的对称，本来就没有守恒的总能量（`noether-theorem` p8 说过，TODO 点名，只回指）。
  3. 它不是多普勒频移，也不是引力红移：接 `gravitational-redshift` 误区 2（TODO 点名）。$z\ll1$ 时 $z\approx\frac{H_0D}c$，恰好和多普勒的一阶式子一样；$z$ 大时两边对不上，拿狭义相对论的式子由 $z$ 算「速度」没有意义。
  4. `def-comoving-distance` 三种「多远」：今天的固有距离 $\chi=c\int\frac{\dd t}a=c\int_0^z\frac{\dd z}{H(z)}$；光走的时间；发光时的距离 $\frac\chi{1+z}$。
  5. `def-luminosity-distance` 光度距离：由亮度定，$F=\frac L{4\pi D_L^2}$，$D_L=(1+z)r$。亮度多除了两个 $1+z$：一个是每个光子变弱，一个是光子来得稀。$r$ 是面积半径，$k=0$ 时 $r=\chi$。
  6. `def-angular-diameter-distance` 角直径距离：由张角定，$D_A=\frac r{1+z}$，所以 $D_L=(1+z)^2D_A$。
  7. 二阶：$D_L\approx\frac c{H_0}\bigl[z+\frac12(1-q_0)z^2\bigr]$，$q_0=-\frac{\ddot aa}{\dot a^2}$。加速还是减速，藏在第二项里，为 `cosmic-expansion-history` 的超新星预备。
  8. 验证：远处超新星的光变曲线拉长 $1+z$ 倍；面亮度按 $(1+z)^{-4}$ 变暗。
- **例题**：例 1 设 $a\propto t^{2/3}$、$k=0$（只当例子，由来归 `friedmann-equations`），$z=1$ 的星系：现在 $0.586\frac c{H_0}\approx82$ 亿光年，发光时 $41$ 亿光年，光走了约 $60$ 亿年，$D_L$ 是 $164$ 亿光年。四个数都叫「多远」。例 2 JADES-GS-z14-0，$z=14.18$：在这个模型里现在 $208$ 亿光年；用观测定的膨胀历史算是约 $330$ 亿光年，光走了约 $132$ 亿年。回答开头：光每走过一段，这段路后来又长大了。
- **图**：SVG：以共动坐标为横轴、把纵轴换成 $\int\frac{c\,\dd t}a$ 的图，光是 $45^\circ$ 直线，相邻两个波峰平行；`function-plot`：$k=0$、$a\propto t^{2/3}$ 时三种距离随 $z$ 变，$D_A$ 先升后降，说明里不报最高点。
- **术语**：进表 `cosmological-redshift` 宇宙学红移 cosmological redshift、`comoving-distance` 共动距离 comoving distance、`luminosity-distance` 光度距离 luminosity distance、`angular-diameter-distance` 角直径距离 angular diameter distance。只加锚点：减速参数。
- **题目草案**：
  - p1 简单 ◆：韦布望远镜由氢吸收造成的断口估出一个很远的星系 $z\approx14.3$。后来阿塔卡马的射电望远镜阵（ALMA）收到了它里面氧离子的一条远红外谱线：原来 $88.36$ 微米，收到时 $1341$ 微米。$z$ 是多少：$14.18$（$14.177$）。解答说：谱线比断口尖得多，定得准，所以改用这个数。
  - p2 简单（多选，B C E）：红移、距离、能量各说一条。
  - p3 中等 ◆：$a\propto t^{2/3}$、$k=0$ 的宇宙里，一样大的星系放到多大的 $z$ 看上去最小：$1.25$。再远反而更大：光出发时它离我们近。
  - p4 中等 ◆：早期一次爆发抛出的质子，在 $z=2$ 时相对当地星系以 $0.6c$ 飞，以后没有碰到什么。今天相对当地星系多快，以 $c$ 为单位：$0.243$。
  - p5 难：由测地线方程或 $\nabla_\nu P^\mu=0$ 沿路证动量 $\propto\frac1a$，对有质量的粒子和光一次证完。
  - p6 难：$D_L$、$D_A$ 的式子推导完整，说明 $k\ne0$ 时哪里用 $r$、哪里用 $\chi$；证面亮度 $\propto(1+z)^{-4}$。
  - p7 思考 ◆：1929 年茨维基（Fritz Zwicky）提出另一种解释：宇宙不膨胀，光走远了自己「累」了、丢能量。哪几种观测能把两种说法分开？（超新星变慢、面亮度、微波背景的谱。）
  - p8 思考 ◆：今天 $z$ 大于约 $1.5$ 的星系退行都超过光速，可望远镜看得见许多这样的星系。它们朝我们发出的光，一开始离我们是变近还是变远？为什么后来能到？今天刚发出的光呢？
- **误区候选**：「红移就是多普勒效应」；「$z=1$ 的星系以光速离去」；「可见宇宙的半径是年龄乘光速」。
- **留给后面**：$H(z)$ 归 `friedmann-equations`；用超新星定加速归 `cosmic-expansion-history`。
- **篇幅风险**：中。

### 3.19 `friedmann-equations` 弗里德曼方程（第 28 层，约 112 分钟）

- **要回答的问题**：往上抛一块石头，够快就一去不回，不够快就落回来。宇宙正在往外「抛」。它够不够快？要看里面装了多少东西，还要看装的是什么：一样多的能量，做成石头、光、还是真空，结果大不一样，真空的甚至会往外推。
- **讲解主线**：
  1. 代 FLRW 度规：非零的 $\Gamma$ 列表，$R_{00}=-\frac{3\ddot a}{c^2a}$，$R_{ij}$ 是 $\frac1{c^2}(a\ddot a+2\dot a^2+2kc^2)$ 乘括号里那个三维度规（正的）。计算放 p5。
  2. 源是理想流体，静止在共动坐标里，$\rho=\frac\varepsilon{c^2}$ 记总的（含能量）质量密度。
  3. `thm-friedmann-first` $H^2=\frac{8\pi G}3\rho-\frac{kc^2}{a^2}+\frac{\Lambda c^2}3$。`thm-friedmann-second` $\frac{\ddot a}a=-\frac{4\pi G}3\bigl(\rho+\frac{3p}{c^2}\bigr)+\frac{\Lambda c^2}3$。
  4. `thm-fluid-equation` $\nabla_\mu T^{\mu0}=0$ 给 $\dot\rho=-3H\bigl(\rho+\frac p{c^2}\bigr)$，就是 $\dd(\varepsilon V)=-p\,\dd V$（`stress-energy-tensor` p6）。三条里只有两条独立。
  5. `thm-density-scaling` $p=w\varepsilon$ 时 $\rho\propto a^{-3(1+w)}$：物质 $a^{-3}$、辐射 $a^{-4}$、宇宙学常数不变。把 $\Lambda$ 当成密度 $\rho_\Lambda=\frac{\Lambda c^2}{8\pi G}$、压强 $p=-\rho_\Lambda c^2$ 的东西，两种写法一样；提醒别算两遍。
  6. `def-critical-density` 临界密度 $\rho_{\mathrm c}=\frac{3H^2}{8\pi G}$；`def-density-parameter` $\Omega_i=\frac{\rho_i}{\rho_{\mathrm c}}$，$\Omega_{\mathrm m}+\Omega_{\mathrm r}+\Omega_\Lambda+\Omega_k=1$。$H(z)^2=H_0^2[\Omega_{\mathrm m}(1+z)^3+\Omega_{\mathrm r}(1+z)^4+\Omega_k(1+z)^2+\Omega_\Lambda]$。本领域算题统一取 $H_0=70$、$\Omega_{\mathrm m}=0.3$、$\Omega_\Lambda=0.7$、$k=0$，写明是取整。
  7. 牛顿的影子：一个均匀膨胀的球，能量守恒就给出第一条。它哪里不够：压强、$k$ 的意思、无限大时球外面的引力。
  8. 命运：$\Lambda=0$ 时 $k$ 的正负决定回不回头；有 $\Lambda$ 时不再是一回事。
- **例题**：例 1 临界密度：$9.2\times10^{-27}\ \mathrm{kg/m^3}$，每立方米五个半质子；普通物质只占约 $5\%$，正好是 `photon-gas` 例 2 说的每立方米约 $0.25$ 个（把那里的数接上，那一节不在链上，只在末尾对一句）。例 2 今天真空的密度是物质的 $\frac73$ 倍；倒回去，两者相等时 $a=0.754$，$z=0.33$。白话：我们恰好活在交接以后不久。
- **图**：`function-plot`：三种密度随 $a$ 变，对数坐标（横轴写 $\log_{10}a$），滑块调 $\Omega_{\mathrm m}$，说明里不报 p3 的交点；另一幅：$k$ 为正、零、负且 $\Lambda=0$ 时的 $a(t)$ 示意（SVG）。
- **术语**：进表 `friedmann-equations` 弗里德曼方程 Friedmann equations、`critical-density` 临界密度 critical density、`density-parameter` 密度参数 density parameter、`equation-of-state-parameter` 状态参数 equation-of-state parameter。
- **题目草案**：
  - p1 简单 ◆：今天平均每立方米只有 $0.25$ 个质子或中子。微波背景发出时 $1+z=1090$，那时每立方厘米有多少个：$324$。解答说：普通的超高真空里每立方厘米还有上百万个分子，那时的宇宙比它稀得多；只有极低温下做到的最好的真空才有这么稀。
  - p2 简单（多选，A B）：压强、曲率、哪条方程说什么。
  - p3 中等：$\Omega_{\mathrm r}=8.5\times10^{-5}$、$\Omega_{\mathrm m}=0.3$。物质和辐射密度相等时 $1+z$ 是多少：$3.53\times10^3$。那时今天一微米的光只有不到 $0.3$ 纳米。
  - p4 中等 ◆：由 $\Omega_\Lambda=0.7$、$H_0=70$ 求 $\Lambda$（以 $10^{-52}\ \mathrm{m^{-2}}$ 为单位）和一立方千米「空」空间里的真空能（焦）：$(1.20,\ 0.579)$。能不能拿来烧水？
  - p5 难：算出 $\Gamma$、$R_{00}$、$R_{ij}$，推出两条方程。
  - p6 难 ◆：1917 年爱因斯坦要一个不动的宇宙。证必须 $\Lambda c^2=4\pi G\rho$（$p=0$）、$k>0$；再证这个平衡是不稳定的：稍大一点就一直胀下去。1930 年爱丁顿指出了这件事。
  - p7 思考 ◆：1922 年弗里德曼发表膨胀的解，爱因斯坦登文说他算错了，第二年又登文承认是自己错。当时没有任何观测说宇宙在动。为什么「静止」会被当成不用说的前提？方程自己其实在说什么？
  - p8 思考 ◆：1969 年前后迪克（Robert Dicke）指出：各种 $\Omega$ 的和（不算 $\Omega_k$）早先稍偏离 $1$，以后会越偏越远（先由方程证 $\lvert\Omega_k\rvert$ 在物质、辐射为主时增大）。今天离 $1$ 不到百分之一，那么宇宙一秒大时得准到多少位？这算不算一个「需要解释」的问题？
- **误区候选**：「压强往外推，所以使宇宙膨胀得更快」；「$\Omega=1$ 说明宇宙有限」；「宇宙学常数让星系之间多出一种力」（说成力只在弱场里合适，`einstein-field-equations` p4）。
- **留给后面**：解出 $a(t)$、年龄、加速从何时开始归 `cosmic-expansion-history`。
- **篇幅风险**：中。

### 3.20 `cosmic-expansion-history` 宇宙的膨胀历史（第 29 层，约 116 分钟）

- **要回答的问题**：20 世纪 90 年代中期，天文学家遇到一件尴尬事：按当时喜欢的模型，宇宙只有九十多亿岁，可银河系里最老的星团估出来有一百四五十亿岁。孩子怎么会比母亲老？
- **讲解主线**：
  1. `thm-single-component` 平直、只有一种东西：物质 $a\propto t^{2/3}$，辐射 $a\propto t^{1/2}$，宇宙学常数 $a\propto e^{Ht}$。各自 $H$ 和 $t$ 的关系 $\frac2{3t}$、$\frac1{2t}$、常数。
  2. `thm-cosmic-age` 年龄 $t_0=\int_0^1\frac{\dd a}{aH(a)}$。只有物质时 $\frac2{3H_0}=93$ 亿年。
  3. `thm-lcdm-solution` 物质加宇宙学常数、平直：$a(t)=\bigl(\frac{\Omega_{\mathrm m}}{\Omega_\Lambda}\bigr)^{1/3}\sinh^{2/3}\bigl(\frac32\sqrt{\Omega_\Lambda}H_0t\bigr)$，$t_0=\frac2{3H_0\sqrt{\Omega_\Lambda}}\operatorname{arsinh}\sqrt{\frac{\Omega_\Lambda}{\Omega_{\mathrm m}}}$，得 $135$ 亿年（取整的参数；普朗克卫星的参数给 $138$ 亿年）。
  4. `thm-acceleration-onset` 由减速变加速：$a=\bigl(\frac{\Omega_{\mathrm m}}{2\Omega_\Lambda}\bigr)^{1/3}$，$z\approx0.67$。
  5. 时间表：辐射为主到约五万年（$z\approx3500$）；约 $37$ 万年（$z\approx1090$）温度降到约 $3000$ 开，电子和质子结成氢原子，光从此直走，就是微波背景；物质为主；后来起加速（离今天多少年是 p4 的答案，讲解、图都不报）。辐射温度 $T\propto1+z$，由光子能量 $\propto\frac1a$ 得出，谱的样子不变（链 `blackbody-radiation` p4、`photon-gas` 例 2，温度、个数不重算）。
  6. `def-dark-energy` 暗能量：1998 年两个小组用 Ia 型超新星当标准的灯，$z\approx0.5$ 处比只有物质的宇宙暗。观测到的是「变暗」；推断是膨胀在加速；最省事的解释是宇宙学常数；它是什么不知道。近年有观测提示它可能随时间变，未定。
  7. `def-dark-matter` 暗物质：星系转动曲线、星系团里星系的速度（茨维基 1933 年）、透镜、微波背景的起伏，都要求约 $\frac56$ 的物质不发光、不吸光，也不是普通原子。只说观测要求什么；还没有直接测到粒子。
  8. 哈勃常数：由微波背景推出 $67.4\pm0.5$；由造父变星和超新星一级级量出 $73.0\pm1.0$。差约五个误差。可能是某一边的系统误差，也可能是模型少了东西；现在不知道。写法：两个数都给、误差都给，不站队。
- **例题**：例 1 开头的谜：$H_0=70$、只有物质，$93$ 亿年；放进 $0.7$ 的宇宙学常数，$135$ 亿年。另一半的解决是星的距离重新量过，星团的年龄改小到一百二三十亿年（暂找不到来源）。两边一凑，孩子比母亲年轻了。例 2 $z=0.5$ 的超新星：两种模型的光度距离是 $0.551$ 和 $0.661\frac c{H_0}$，后一种里看着只有前一种的 $69\%$ 亮；和只有 $0.3$ 的物质、没有宇宙学常数的空旷宇宙比，也暗约两成。1998 年看到的正是这约两成。
- **图**：`function-plot`：几种模型的 $a(t)$，横轴是离今天的亿年数，都在今天相切，滑块调 $\Omega_\Lambda$（平直），说明里不报开始加速的时刻；SVG：时间表（对数轴）。
- **术语**：进表 `dark-energy` 暗能量 dark energy、`dark-matter` 暗物质 dark matter、`cosmic-microwave-background` 宇宙微波背景 cosmic microwave background（热学两节括注过，收尾补标）、`standard-candle` 标准烛光 standard candle、`recombination` 复合 recombination、`hubble-tension` 哈勃常数之争 Hubble tension。
- **题目草案**：
  - p1 简单：平直、只有物质，$H_0=70$。$z=3$ 的光发出时宇宙多少亿岁：$11.6$。
  - p2 简单（多选，C D E）：哪些是观测到的、哪些是推断的、哪些是假设。
  - p3 中等 ◆：$z=14.18$ 的星系发光时，按 $\Omega_{\mathrm m}=0.3$、$\Omega_\Lambda=0.7$，宇宙才多少亿岁：$2.87$。那么早就长得这么亮，正是大家吃惊的地方。
  - p4 中等 ◆：同样的参数，膨胀从减速变加速是多少亿年前的事：$61.4$（地球 $45$ 亿岁）。
  - p5 难：解出 $\sinh^{2/3}$ 的式子，验早期、晚期各回到哪种单一情形；求宇宙学常数独占以后的 $H$。
  - p6 难 ◆：银河系外围的星和气体到 $50$ 千秒差距处转速仍约 $220$ 千米每秒。证球对称时质量 $M(r)=\frac{v^2r}G$，得 $5.6\times10^{11}M_\odot$，恒星和气体只有约十分之一；要保持 $v$ 不变，密度该怎样随 $r$ 变？牛顿力学在这里为什么够用？
  - p7 思考 ◆：两种量法的 $H_0$ 差 $8\%$。要是错在近处的灯尺，该先查什么？要是错在早期的模型，还有哪些量会跟着变？为什么引力波、透镜这样不靠前两种的办法特别值钱？
  - p8 思考 ◆：一千亿年以后，没有束缚在一起的星系都退到再也看不见的地方，微波背景的波长拉长到四百多倍，由一毫米变成约半米，温度只剩千分之六开（按 $\Omega_{\mathrm m}=0.3$ 算）；再过两三千亿年，它长到穿不过银河系里稀薄的电离气体。2007 年有人问：那时的天文学家只看得见自己的星系，会得出什么样的宇宙？我们现在会不会也错过了什么？
- **误区候选**：「加速膨胀是因为大爆炸的劲还没用完」；「暗物质就是黑洞和没点亮的星」（微引力透镜的巡天已排除大部分；`gravitational-lensing` 同一波、不在链上，只说结果，链接当旁白）；「暗能量被观测到了」（观测到的是变暗）。
- **留给后面**：暴胀、微波背景的起伏、核合成不讲，留给以后的宇宙学领域（plan 里有这个打算），各说一句「这里不讲」。
- **篇幅风险**：高。写到 118 以上时，第 5 条的时间表只留图，第 7 条压成一张表。

---

## 4. 和已写小节的衔接

### 4.1 上游按名字引的定理、定义

已写小节的锚点用脚本查过都存在，条件打开原文对过。稿子丙的锚点按它的初稿写，落盘后要再查一遍。

| 引的 | 用在 | 注意 |
| --- | --- | --- |
| `einstein-equivalence-principle#def-local-inertial-frame`、`#def-einstein-equivalence-principle`、`#thm-ground-frame`、`#thm-tidal-estimate`、`#def-tidal-force` | `spacetime-metric`、`geodesic-equation`、`geodesic-deviation` | `thm-ground-frame` 说固有加速度是 $g$；`thm-tidal-estimate` 把天体当质点、$d,h\ll R$ |
| `gravitational-redshift#def-gravitational-potential`、`#thm-redshift-potential`、`#def-gravitational-redshift`；误区 2、p6、p8 | `newtonian-limit`、`schwarzschild-solution`、`cosmological-redshift` | 那条定理只准到一阶、只管静止的光源和接收器、$\Phi$ 在远处取零 |
| 狭义相对论 `four-vectors#def-minkowski-metric`、`#def-four-vector-types`、`spacetime-interval#def-clock-hypothesis`、`#def-proper-time-worldline`、`#thm-max-proper-time` | `spacetime-metric`、`geodesic-equation` | 号差 $(+,-,-,-)$ 写死在这里；「最长」只对平直时空的匀速线证过 |
| 狭义相对论 `four-force#def-four-acceleration`、`#thm-four-acceleration`、`#thm-hyperbolic-proper-time` | `spacetime-metric` p6、`geodesic-equation` | $A\cdot A=-\alpha^2$ |
| 狭义相对论 `four-momentum#def-four-velocity`、`#def-massless-particle` | `geodesic-equation` | 光的四维动量在链上；四维波矢（`relativistic-doppler`）不在 `geodesic-equation` 的链上，用能量说 |
| 狭义相对论 `stress-energy-tensor#def-stress-energy-tensor`、`#def-dust`、`#def-perfect-fluid`、`#thm-perfect-fluid`、`#thm-local-conservation`、`#thm-dust-motion`；p5、p6、p8 | `stress-energy-curved`、`einstein-field-equations`、`friedmann-equations` | 那里 $\varepsilon$ 是能量密度、尘埃写 $mn_0$；这里 $\rho=mn_0$。流体静止系里没有热传导、没有粘性 |
| 狭义相对论 `spacetime-diagrams#def-light-cone` | `black-holes` | |
| 牛顿力学 `rotating-frames#def-centrifugal-force`、`#def-coriolis-force` | `geodesic-equation` | 那里 $\vb\omega$ 是角速度，这里写 $\Omega$ |
| 牛顿力学 `angular-momentum#def-angular-momentum` | `schwarzschild-solution`、`linearized-gravity` | （核稿加）说的是质点；转动的球把各小块加起来，写一句 |
| 牛顿力学 `central-forces#def-effective-potential`、`#thm-orbit-types`；`kepler-orbits#thm-orbit-equation`、`#thm-conic`、`#thm-kepler`；`two-body-problem#thm-two-body-gravity` | `schwarzschild-orbits`、`light-deflection`、`perihelion-precession`、`gravitational-wave-sources` | 那里 $L$ 是角动量、$e$ 是偏心率，势能带 $m$；这里每千克的角动量写 $\ell$ |
| 常微分方程 `undetermined-coefficients#def-resonance` | `perihelion-precession` | 经 `kepler-orbits` 在链上 |
| 多变量微积分 `divergence-theorem#thm-divergence` | `newtonian-limit` | 区域里不能有质点，所以先挖掉小球；`delta-3d` 不在链上，不引 |
| 振动与波 `waves-in-3d#thm-plane-wave`；光学 `michelson-interferometer#thm-michelson-opd` | `gravitational-waves` | 干涉仪 p7 讲过臂长、反复反射、光子数，只回指 |
| 电磁学 `retarded-potentials#thm-retarded-potentials`、`dipole-radiation#thm-dipole-power`、`#def-radiation-zone` | `gravitational-wave-sources` | 条件：源在有限区域、没有外来的波、洛伦茨规范 |
| 微分几何（稿子丙）：`riemannian-metrics#def-pseudo-metric`、`#def-signature`、`#thm-orthonormal-frame`；`geodesics-on-manifolds#thm-geodesic-equation-manifold`、`#thm-geodesic-speed-manifold`、`#thm-normal-coordinates`、`#thm-indefinite-geodesics`；`tensor-covariant-derivative#thm-tensor-derivative-formula`、`#thm-divergence-formula`、`#thm-coordinates-at-point`；`lie-derivative#thm-killing-conserved`；`riemann-curvature#def-riemann-tensor`、`#thm-riemann-symmetries`、`#thm-flat`；`ricci-curvature#thm-contracted-bianchi`、`#def-constant-curvature`、`#thm-sign-flip` | 见第 3 节 | 全部是不定度规下照样成立的那些（稿子丙第 4.4 节的表）；只对正定度规成立的（长度最短、完备、小球体积）一条不引，空间部分单独取成正定的三维度规时才用 |

### 4.2 已写小节里指向这一批的各处

| 文件:行号 | 说了什么 | 哪一节接 |
| --- | --- | --- |
| `content/physics/general-relativity/einstein-equivalence-principle/lesson.md:59` | 潮汐力和时空弯曲的关系 | `geodesic-deviation` 第 1、4 条 |
| `content/physics/general-relativity/einstein-equivalence-principle/lesson.md` 例 1、误区 2 | 光会弯，不是因为有质量 | `light-deflection` 第 5 条、误区 1 |
| `content/physics/general-relativity/gravitational-redshift/lesson.md:97` | 星系的红移主要是宇宙学红移 | `cosmological-redshift` 第 3 条 |
| `content/physics/general-relativity/gravitational-redshift/problems.yaml:203` | 中子星表面要精确算，用史瓦西解 | `schwarzschild-solution` 例 1 |
| `content/physics/special-relativity/stress-energy-tensor/problems.yaml:146` | 弯曲时空里 $\partial_\mu$ 换成另一种导数，还能不能说总能量不变 | `stress-energy-curved` 第 2、8 条、p5 |
| `content/physics/special-relativity/four-vectors/problems.yaml:127` | 广义相对论里度规不再是常数、不总是对角的 | `spacetime-metric` 第 1 条 |
| `content/physics/special-relativity/length-contraction/problems.yaml:157` | 转盘的几何是走向广义相对论的线索 | `spacetime-metric` p5 |
| `content/physics/special-relativity/relativistic-action/problems.yaml:157` | 引力的源是能量，能量的绝对大小有意义 | `einstein-field-equations` 第 2、6 条 |
| `content/physics/analytical-mechanics/noether-theorem/problems.yaml:154` | 膨胀宇宙里光子能量减少、和能量守恒 | `cosmological-redshift` 第 2 条，只回指 |
| `content/physics/analytical-mechanics/action-angle-variables/problems.yaml:149` | 水星的进动一部分来自广义相对论 | `perihelion-precession` 末尾回指 |
| `content/math/differential-geometry/christoffel-symbols/problems.yaml:279`、`:312` | 引力体现在带 $\Gamma$ 的项上 | `geodesic-equation` 第 6 条 |
| `content/physics/newtonian-mechanics/gravitational-potential/problems.yaml:140` | 临界半径恰好也是 $\frac{2GM}{c^2}$ | `schwarzschild-solution` 第 4 条、`black-holes` p7 |
| `content/physics/newtonian-mechanics/accelerating-frames/problems.yaml:162`、`content/physics/analytical-mechanics/canonical-transformations/problems.yaml:107` | 广义相对论从等效原理出发 | 已由 `equivalence-principle` 接，这里不重讲 |
| `content/physics/optics/michelson-interferometer/lesson.md:16`、`:60`，p7 | LIGO 2015 年测到引力波 | `gravitational-waves` 第 6 条 |
| `content/physics/optics/resolving-power/problems.yaml:150` | 2019 年的黑洞照片 | `light-deflection` 例 2，只算影子多大 |
| `content/physics/thermal-physics/statistical-entropy/problems.yaml:107`、`content/physics/thermal-physics/fluctuations/lesson.md:105` | 黑洞的温度、负热容 | `black-holes` 第 10 条旁白 |
| `content/physics/thermal-physics/blackbody-radiation/problems.yaml:133`、`photon-gas/lesson.md:293` | 微波背景的温度、光子数 | `cosmic-expansion-history` 第 5 条，不重算 |
| `content/math/differential-geometry/first-fundamental-form/problems.yaml:259`、`content/math/topology/surfaces/problems.yaml:287` | 卷起来的宇宙 | `flrw-metric` 第 5 条，一句 |

### 4.3 记号和约定（全领域统一）

1. **$c$、$G$ 写出来**，不取 1。理由：已写四节、狭义相对论都写着；读者能随时查量纲；算数的题多。微分几何的例子里取光速为 1，引过来时补上。
2. **号差 $(+,-,-,-)$**，$x^0=ct$，$\dd s^2$ 的单位是米的平方，类时世界线上 $\dd s^2=c^2\dd\tau^2$。$U^\mu=\dv{x^\mu}\tau$，$U\cdot U=c^2$；$P^\mu=mU^\mu$，光的 $P^\mu$ 的单位和它一样。
3. **指标**：希腊字母 $0$ 到 $3$，拉丁字母 $i,j$ 只管空间（同狭义相对论）。引微分几何的定理时把拉丁指标换成希腊的。用坐标名当指标（$R_{rr}$、$\Gamma^\rho_{0\varphi}$）时，时间一律写 $0$（对 $x^0=ct$ 求导），不写 $t$，免得差一个 $c$。
4. **曲率**照稿子丙：$R^\rho{}_{\sigma\mu\nu}=\partial_\mu\Gamma^\rho_{\nu\sigma}-\cdots$，$R_{\sigma\nu}=R^\rho{}_{\sigma\rho\nu}$，$R=g^{\mu\nu}R_{\mu\nu}$。这个号差下，静止的尘埃 $R_{00}>0$、$R<0$。空间部分的曲率一律取正定的三维度规 $-g_{ij}$ 来说，球面那样弯的是正的。
5. **四个词**：坐标时 $t$ 是标签；固有时 $\tau$ 是钟的读数；固有距离 $\ell$ 是静止的尺一段段接起来；$r$ 是面积半径。「现在离我们多远」「退行速度」都要说明用的是哪个 $t$、哪种距离。
6. **引力势** $\Phi$，远处为零；角坐标 $\varphi$ 不和它混。$M_\odot$ 是太阳质量，$M_\oplus$ 是地球质量，第一次出现说明。
7. **守恒量**：$\mathcal E=\bigl(1-\frac{r_{\mathrm s}}r\bigr)\dv t\tau$ 无单位，$\ell=r^2\dv\varphi\tau$ 是每千克的角动量。能量 $E$、偏心率 $e$、固有距离 $\dd\ell$ 各有各的写法：同一节里既要固有距离又要角动量时，固有距离写 $\dd\ell_{\text{固}}$。
8. **史瓦西半径** $r_{\mathrm s}=\frac{2GM}{c^2}$，下标正体。有效势的式子里可以混用 $\frac{GM}{c^2}$，一节里定一种当单位。
9. **应变的号**：$h_{\mu\nu}$ 是 $g_{\mu\nu}-\eta_{\mu\nu}$；应变 $h_+$、$h_\times$、$h_{ij}$（引力波两节）取「距离变长为正」，$h_+=-(g_{11}-\eta_{11})$。两节开头各写一次。
10. **场方程**：$G_{\mu\nu}-\Lambda g_{\mu\nu}=\frac{8\pi G}{c^4}T_{\mu\nu}$；等价的 $R_{\mu\nu}=\frac{8\pi G}{c^4}(T_{\mu\nu}-\frac12Tg_{\mu\nu})-\Lambda g_{\mu\nu}$，$T=\varepsilon-3p$。线性化 $\Box\bar h_{\mu\nu}=-\frac{16\pi G}{c^4}T_{\mu\nu}$，$\Box=\frac1{c^2}\partial_t^2-\nabla^2$。换成 $(-,+,+,+)$ 时变号的有 $\Lambda$ 那一项、$R$、$h_{\mu\nu}$、$\Box$，这两条方程的写法里只有 $\Lambda$ 的号变。
11. **密度**：$\varepsilon$ 能量密度（含静能），$\rho=\frac\varepsilon{c^2}$，压强 $p$。宇宙学四节用 $\rho$，不用 $\varepsilon$；真空写 $\rho_\Lambda$。
12. **宇宙学**：$a(t)$ 今天取 $1$，$k$ 带单位（米的负二次方），不归成 $\pm1$。统一的例子 $H_0=70\ \mathrm{km/(s\cdot Mpc)}$、$\Omega_{\mathrm m}=0.3$、$\Omega_\Lambda=0.7$、$\Omega_{\mathrm r}=8.5\times10^{-5}$、$k=0$，$\frac1{H_0}=139.7$ 亿年。题面里另给的照题面。
13. **撞的字母**：$a$ 是尺度因子（宇宙学）、半长轴（进动、双星）、克尔的 $\frac J{Mc}$（只在 `kerr-black-holes`），三处不在同一节；球面的半径不写 $a$。$k$ 是空间曲率，光的四维动量写 $P^\mu$ 不写 $k^\mu$（`linearized-gravity` 例 2 的方向矢量说一句）。$z$ 是红移，竖直坐标只在引力波两节、局部的例子里用。$\beta$ 在透镜一节是源的方向。$\delta$ 是偏折角。$v$ 在 `black-holes` 是爱丁顿-芬克尔斯坦坐标，那一节速度写 $\dv r\tau$。$T$ 是能量-动量张量的迹，温度只在宇宙学、`stress-energy-curved` 例 2 用，写明。$h$ 是微扰、应变，高度只在 `spacetime-metric`、`newtonian-limit` 用。
14. **宏**：`_domain.yaml` 现有 `\vb`、`\dd`、`\dv`、`\pdv` 够用，不加。拉普拉斯算子写 $\nabla^2$（goal 已经这样写），波动算符写 `\Box`。高阶导数写 `\dv{^2x}{\tau^2}`，对时间的导数在宇宙学、轨道里可用 $\dot a$、$\ddot a$，写明对哪个时间。

### 4.4 术语总表

进表 73 条，id 前缀 `physics.general-relativity.`，简介照规矩写（不超过 60 字、照字面无反例）：

| 节 | 进表（id 中文） |
| --- | --- |
| `spacetime-metric` | `spacetime-metric` 时空度规、`coordinate-time` 坐标时、`proper-distance` 固有距离、`areal-radius` 面积半径、`static-spacetime` 静态时空 |
| `geodesic-equation` | `geodesic-principle` 测地线假设 |
| `newtonian-limit` | `weak-field-approximation` 弱场近似、`newtonian-limit` 牛顿极限、`gauss-law-gravity` 引力的高斯定律 |
| `stress-energy-curved` | `minimal-coupling` 最小耦合、`covariant-conservation` 协变守恒 |
| `geodesic-deviation` | `tidal-tensor` 潮汐张量、`geodesic-deviation-equation` 测地偏离方程、`spacetime-curvature` 时空弯曲 |
| `einstein-field-equations` | `einstein-field-equations` 爱因斯坦场方程、`cosmological-constant` 宇宙学常数、`vacuum-field-equations` 真空场方程 |
| `schwarzschild-solution` | `schwarzschild-metric` 史瓦西度规、`schwarzschild-radius` 史瓦西半径、`birkhoff-theorem` 伯克霍夫定理 |
| `schwarzschild-orbits` | `isco` 最内稳定圆轨道、`accretion` 吸积 |
| `perihelion-precession` | `apsidal-precession` 轨道进动 |
| `light-deflection` | `impact-parameter` 瞄准距离、`photon-sphere` 光子球、`gravitational-light-deflection` 引力偏折、`black-hole-shadow` 黑洞的影子 |
| `gravitational-lensing` | `gravitational-lens` 引力透镜、`lens-equation` 透镜方程、`einstein-ring` 爱因斯坦环、`microlensing` 微引力透镜 |
| `black-holes` | `black-hole` 黑洞、`event-horizon` 事件视界、`coordinate-singularity` 坐标奇点、`curvature-singularity` 曲率奇点、`eddington-finkelstein-coordinates` 爱丁顿-芬克尔斯坦坐标 |
| `kerr-black-holes` | `kerr-metric` 克尔度规、`ergosphere` 能层、`frame-dragging` 参考系拖曳、`penrose-process` 彭罗斯过程 |
| `linearized-gravity` | `linearized-gravity` 线性化引力、`gravity-gauge-transformation` 规范变换、`trace-reversed-perturbation` 迹反转、`lorenz-gauge-gravity` 洛伦茨规范 |
| `gravitational-waves` | `gravitational-wave` 引力波、`gravitational-wave-strain` 应变、`gravitational-wave-polarization` 引力波的偏振、`transverse-traceless-gauge` 横向无迹规范 |
| `gravitational-wave-sources` | `quadrupole-formula` 四极公式、`chirp-mass` 啁啾质量、`compact-binary` 致密双星 |
| `flrw-metric` | `cosmological-principle` 宇宙学原理、`comoving-coordinates` 共动坐标、`cosmic-time` 宇宙时、`cosmic-scale-factor` 尺度因子、`flrw-metric` FLRW 度规、`hubble-law` 哈勃定律、`hubble-constant` 哈勃常数、`peculiar-velocity` 本动速度 |
| `cosmological-redshift` | `cosmological-redshift` 宇宙学红移、`comoving-distance` 共动距离、`luminosity-distance` 光度距离、`angular-diameter-distance` 角直径距离 |
| `friedmann-equations` | `friedmann-equations` 弗里德曼方程、`critical-density` 临界密度、`density-parameter` 密度参数、`equation-of-state-parameter` 状态参数 |
| `cosmic-expansion-history` | `dark-energy` 暗能量、`dark-matter` 暗物质、`cosmic-microwave-background` 宇宙微波背景、`standard-candle` 标准烛光、`recombination` 复合、`hubble-tension` 哈勃常数之争 |

- 和别的领域同名、各标自己的 id：洛伦茨规范、规范变换（电磁学 `lorenz-gauge`、`gauge-transformation`），尺度因子（多变量微积分只加了锚点 `curvilinear-coordinates#def-scale-factor`，它在 `flrw-metric` 的链上，正文写一句是两回事），吸积、复合当名词时看意思。
- 按规矩 C 借别的领域的：`math.pde.poisson-equation`（`newtonian-limit`、`einstein-field-equations`）。
- 链上已有、只括注英文不标的：类时、类空、类光、固有时、时钟假设、尘埃、理想流体、四维加速度、有效势（`schwarzschild-orbits`、`light-deflection` 起才在链上）。
- 「进动」不标：牛顿力学的 `precession` 条目说的是陀螺受力矩时的进动，定义它的 `gyroscopes` 也不在链上；`perihelion-precession` 里是轨道的近日点在转，用自己的 `apsidal-precession`（`plan.md:1543` 早记过这一节的「进动」不补标那一条）。`kerr-black-holes` 里陀螺轴的转动说到「进动」时，才按意思、照规矩 C 标它。
- 「黎曼曲率张量」「里奇张量」「测地线」「基灵向量场」「法坐标」用稿子丙的条目，都在链上。
- 「视界」单说指事件视界，按同一个 id 标；宇宙学里的视界（粒子视界）这一批不起名。

---

## 5. 收尾要动的已写小节

1. `content/physics/general-relativity/gps-clocks/lesson.md:29`：「地心参考系」进表、补标（TODO「原有问题」唯一一条广义相对论的）：id `physics.general-relativity.geocentric-frame`，英文 Earth-centered inertial frame，`definedIn` `gps-clocks`，锚点 `def-geocentric-frame` 已有。这一批 `spacetime-metric` p4、`kerr-black-holes` 例 2 会用到这个意思，正文不在它的链上，写「不随地球转的参考系」。改到 `gps-clocks` 退回 `written`，随这一批复核。
2. `einstein-equivalence-principle/lesson.md:59`「时空弯曲」、`gravitational-redshift/lesson.md:97`「宇宙学红移」：进表以后在讲解、误区里补标，两节退回 `written` 复核。题目文字里的「史瓦西解」可标可不标，不为它动。
3. 别的领域照规矩 C 补标，`status` 不动：光学 `michelson-interferometer/lesson.md:16`、`:60` 的「引力波」；热学 `fluctuations/lesson.md:105` 的「黑洞」、`photon-gas/lesson.md:293` 的「宇宙微波背景」。题目文字里的（`gravitational-potential` p6、`statistical-entropy` p4、`blackbody-radiation` p4、`resolving-power` p7、`debye-model` 的「暗物质」）可标可不标。
4. 链接：已写小节指向这 18 节的 4 处链接，标题都没改（`light-deflection` 改题，没有别处链到它），不用动。
5. 狭义相对论 `time-dilation/lesson.md:81`「不修正就完全不能用」说过头，TODO 里已单列，不归这一批，顺手时一起改。

---

## 6. 要用户定的事

撤不回的两条，推荐都取甲：

1. **要不要从 `gravitational-waves` 拆出 `gravitational-wave-sources`「引力波的产生与双星并合」**（新 id，撤不回）
   - 甲（推荐）：拆。约 108 和 112 分钟。理由：合起来 200 分钟以上；原 goal 只说偏振和探测，四极公式、赫尔斯-泰勒双星、GW150914 的质量装不下。
   - 乙：不拆，四极公式只给结论、不推，源只留一道例题。约 135 分钟，仍超过 120。
   - 丙：不拆，源整个不讲，goal 不变。省 112 分钟，可「引力波带走能量」这件最有分量的证据就没了。
2. **要不要从 `light-deflection` 拆出 `gravitational-lensing`「引力透镜」**（新 id，撤不回）
   - 甲（推荐）：拆。约 110 和 96 分钟。理由：原 goal 本来是两半，两边各有两道带真实数据的例题；`schwarzschild-orbits` 也跟着从约 118 降到 106。
   - 乙：不拆，光子球和黑洞的影子挪进 `schwarzschild-orbits`，两节都约 118 分钟，写长一点就要停下来再问。
   - 丙：不拆，透镜只留方程和爱因斯坦环，其余进题目。约 120 分钟，紧。

能撤回、我替你定了的（不同意直接改）：

- 前置改 10 节、标题改 1 节、goal 改 9 节（第 2.2、2.3 节）。`flrw-metric` 加挂里奇曲率，比现在推后两层，换来三种空间能推出来。
- $c$、$G$ 全写出来；$\Lambda$ 前取负号；应变取「变长为正」。
- 场方程用「猜」的办法引进，作用量不讲；宇宙学常数在场方程一节引进。
- 里奇分量的计算、伯克霍夫定理要用的那一步放难题；克尔度规、引力波功率只给出不推；克鲁斯卡图、霍金辐射只当旁白。
- 星体内部的解（托尔曼-奥本海默-沃尔科夫方程）、宇宙的暴胀和核合成不讲，也不建新节。
- 哈勃常数两种量法都列、不站队；暗物质、暗能量只说观测要求什么。
- 微分几何的 `integration-on-manifolds`、`stokes-on-manifolds` 往后挪一波、三波，为的是排平。

---

## 7. 和线索的对照

| 线索 | 落在哪 |
| --- | --- |
| TODO：`spacetime-metric` 起名「坐标时」，接局部惯性系，线元是闵可夫斯基的 | 3.1 第 2、4 条，照做 |
| TODO：`newtonian-limit` 接 `#def-gravitational-potential`、引力时间延缓、红移公式 | 3.3 第 4、5 条，照做；另加静态时空里精确的式子 |
| TODO：`geodesic-deviation` 接 `einstein-equivalence-principle:59` | 3.5 第 1、4 条，重新得出 $\frac{gd}R$、$\frac{2gh}R$，照做 |
| TODO：`light-deflection` 接新节例 1、误区 2 | 3.10 第 5 条、误区 1，照做 |
| TODO：`schwarzschild-solution` 接 `gravitational-redshift` p8 第 3 级提示 | 3.7 例 1，用同一组数，照做 |
| TODO：`cosmological-redshift` 接红移误区 2 和 `noether-theorem` p8 | 3.18 第 2、3 条，照做；能量守恒不再当思考题 |
| TODO：`einstein-field-equations` 的泊松方程标 `math.pde.poisson-equation` | 3.6 术语；`newtonian-limit` 先出现，也这样标 |
| TODO「原有问题」：`gps-clocks:29` 地心参考系进表 | 第 5 节第 1 条 |
| TODO「条件到了才做」：惯性质量、引力质量第二节用到时进表 | 这一批没有哪一节要当名词用，不进表；写稿时用到再报 |
| plan 批次 26：`newtonian-limit` 去掉 `vector-identities`、`gravitational-waves` 去掉 `waves-in-3d`，经 `gravitational-redshift` 接上 | 前置照旧，脚本查过两节的链上都有 |
| plan 批次 26：「引力蓝移」`gps-clocks` 也写到时进表 | 这一批只用「红移」，不进表 |
| plan 批次 26：视界由 `black-holes` 正式讲；强等效原理的名字 | 3.12 第 6 条；强等效原理不再提 |
| 审查 `batch-0`：牛顿引力的场方程哪一节都没讲 | 3.3 第 7 条，由散度定理推 |
| 审查 `batch-0`：以后也许有宇宙学领域，这四节留在这里当它的前置 | 照旧；暴胀、微波背景的起伏、核合成留给它 |
| 审查 `batch-26-general-relativity`：下一阶不是 $\frac{GM}{Rc^2}$ 倍、差一成左右 | 3.7 例 1 给出 $19.1\%$ 对 $17.3\%$，对得上 |
| 批次 30 两份决定稿、批次 31 稿子甲给后面的提醒 | 没有点到这 18 节的；`white-dwarfs` 第 6 条说「见广义相对论 `black-holes`」，由 3.12 第 10 条接一句，中子星的质量上限不推 |
| 稿子丙第 4.5 节 | 局部惯性系分两节说（前一种办法）；`flrw-metric` 加前置而不是只当旁白；测地偏离、场方程的号照它；它占的情境都避开了 |
| plan.md:1543：`perihelion-precession` 的「进动」不是陀螺进动那一条 | 核稿补：4.4 原来把「进动」写成链上已有，改成不标、用自己的条目 |
| plan.md:2264、:2426：`gravitational-redshift` 起名的引力势放在两节共同的前置上 | 核稿补：`stress-energy-curved` 也用引力势，改挂 `newtonian-limit`（第 2.3 节） |
| 审查 `batch-8-special-relativity:137`：那一节给 `stress-energy-curved` 留的底（局部守恒的两种写法、尘埃的运动方程、p8 问到弯曲时空） | 3.4 第 4、6、8 条、p8，接了 |
| 交代：固有时、坐标时、固有距离、$r$ 先定说法 | 3.1、4.3 第 5 条、3.0 第一条 |
| 交代：场方程哪几步是推理、哪几步是假设；作用量；宇宙学常数 | 3.6 第 2、3、8 条 |
| 交代：里奇分量算到哪一步；伯克霍夫定理；太阳、地球、中子星的数 | 3.7 第 2 到 5 条、p5、p6 |
| 交代：守恒量由基灵向量场来；有效势、最内稳定圆轨道、光子球归哪 | 3.7 第 8 条、3.8、3.10 |
| 交代：水星 43 角秒和 500 多角秒 | 3.9 第 2 条，另把 5600 角秒里的坐标进动分开 |
| 交代：夏皮罗延迟 | 3.10 p6 |
| 交代：卫星导航查用过没有 | `gps-clocks` 整节、`time-dilation` 例 2 都用过，这一批不用；对钟只在 3.1 p4、p7 出现 |
| 交代：爱丁顿-芬克尔斯坦坐标、视界单向、固有时、外面看、克鲁斯卡、霍金 | 3.12 |
| 交代：克尔、能层、拖曳、彭罗斯过程、引力探测器 B、事件视界望远镜 | 3.13；望远镜归 3.10（影子的大小由光子球来） |
| 交代：线性化、规范、两种偏振、一圈粒子、四极公式、GW150914、赫尔斯-泰勒 | 3.14 到 3.16 |
| 交代：宇宙学四节、两种哈勃常数、暗能量、暗物质 | 3.17 到 3.20 |

---

## 8. 没查到、拿不准的地方

- **分钟**都是估的，按批次 30 写成的节折算。最危险的五节：`black-holes`、`schwarzschild-solution`、`einstein-field-equations`、`cosmic-expansion-history`、`gravitational-wave-sources`；各节末尾写了退路。真超过 120 再问。
- **稿子丙**核过一遍，用户还没批。最怕改的三处：黎曼张量的指标次序和号（第 3.5、3.6、3.7、3.14 节的式子都照它）、`tensor-covariant-derivative` 这个新 id（用户没批之前是预设）、`lie-derivative` 的前置。
- **史实、数据**，写稿时再核，核不了的在那一句末尾括注「（暂找不到来源）」：
  - 有把握：迈克耳孙-盖尔 1925 年的 $0.230$ 和 $0.236$ 条、艾里 1854 年、诺德斯特伦 1913 年、史瓦西 1916 年、布赫达尔 1959 年、克莱门斯 1947 年的账本、勒维耶 1859 年的 $38''$、1919 年日食的两组数（误差是当时说的可几误差）、索尔德纳 1801 年、夏皮罗 1964 年、赫尔斯-泰勒 1974 年和 1993 年诺贝尔奖、奥本海默-斯奈德和爱因斯坦 1939 年、克尔 1963 年、彭罗斯 1969 年、引力探测器 B 2011 年的结果、GW150914 和 GW170817 的数、哈勃 1929 年、弗里德曼 1922 年、勒梅特 1927 年、1948 年稳恒态、1998 年超新星、普朗克 $67.4\pm0.5$ 和 SH0ES $73.04\pm1.04$。
  - 拿不准：费曼给「爱因斯坦的助手」出题的细节（来自他的回忆录）；1975 年太空城的半径取 $895$ 米；艾里实验「每天快 $2.24$ 秒」；GOCE 的分辨率；地心年轻 $2.5$ 年；GRAVITY 亮斑的 $45$ 分钟；GRO J1655−40 的质量（有 $6.3$、$5.4$ 两种说法，都比 $4.9$ 大）；类星体 $z=2.01$ 是 1965 年；1919 年底片 1979 年重量的结论；1984 年南极傅科摆提议；拉普拉斯估计的年份和倍数；HM Cancri 的 $\dot f$；JADES-GS-z14-0 的红移（先报 $14.32$，后改 $14.18$）；GW150914 在 $35$ 赫附近每秒升 $77$ 赫是由 $\mathcal M=30M_\odot$ 反算的，写稿时改由公布的频率-时间图读数；最老星团年龄怎样改小；霍尔的 $\delta$ 被月球观测否定的年份；子弹星系团对「改引力」的约束力；近年暗能量随时间变的迹象有多强。
  - 核稿凭已有知识补的（仍没有联网查）：艾里的 $2.24$ 秒由通量定理反推出平均密度 $6.6$，和他当年公布的 $6.57$ 对得上，可信；地心年轻 $2.5$ 年出自乌厄霍伊等 2016 年的文章；霍尔的 $\delta$ 是布朗 1903 年用月球理论否掉的；JADES-GS-z14-0 的 $14.18$ 来自 ALMA 的氧谱线，韦布由断口估的是 $14.32$，p1 已经照这个改；GW150914 改用「$0.2$ 秒里从 $35$ 赫升到 $150$ 赫」，这是发现论文里的说法；HM Cancri 的 $\dot f$ 和两颗星的质量（约 $0.55$、$0.27M_\odot$）算出的啁啾质量 $0.33$ 对得上；45 分钟是 GRAVITY 那篇文章给的偏振转动的周期，误差约 $15$ 分钟。
- **物理模型的边界**，各写一句：例题里把地球、木星当球；吸积效率不计辐射被黑洞吞掉的部分；中子星的数取典型值；M87* 的质量本身由照片定；啁啾质量用圆轨道的最低阶；宇宙学的数都用取整的参数。
- **没推、只给出的**：满足要求的张量只有那几个（洛夫洛克定理）、克尔度规、视界面积不减、引力波的能流、四极功率的角度积分、椭圆轨道的 $11.9$ 倍、面亮度不变。写稿时都要写明「这里不证」。
- 简单题里有几道（`light-deflection` p1、`black-holes` p1、`gravitational-waves` p1、`gravitational-wave-sources` p1、`flrw-metric` p1）是把本节的式子代一次数。写稿时先看讲解有没有拿同一个式子算过，算过就照第 3.0 节换成多想一步的。
- 图里黑洞旁的光线、爱丁顿-芬克尔斯坦图、克尔的落入路线都要先用脚本算出坐标再画，费工。
- 选择题（各节 p2）多数只写了问什么、错项放什么，五个选项没有写全，字母表是给写稿时排选项用的。
- 难题、思考题的论证没有另请人推过。`stress-energy-curved` p7（箱壁应力）、`gravitational-waves` p6、`kerr-black-holes` p6、`linearized-gravity` p7 写稿时要自己从头推。（核稿推了这四道，见第 9.3 节；写稿时仍要写全。）

---

## 9. 核稿记录

2026-12-23，另开的会话独立核。数用自己写的 node 脚本算（scratchpad `check-b32-ding/`：`num.mjs`、`extra.mjs`；曲率由度规数值差分直接算，`curv.mjs`；链用认新前置的 `chain.mjs`、改过以后的 `chain-new.mjs`），不套稿子的脚本。下面按小节和题号指位置。

### 9.1 改了什么

**链和前置**（最要紧，照原稿写会用到还没学的东西）

1. `stress-energy-curved`：前置 `geodesic-equation` → `newtonian-limit`，第 25 层第 9 波 → 第 26 层第 10 波。讲解第 5、7 条、例 1、p3、p5 都用引力势和 $g_{00}\approx1+\frac{2\Phi}{c^2}$，原来两样都不在链上，`newtonian-limit` 又排在同一波。改完总波数仍是 14，没有环，多余前置 0。
2. `schwarzschild-solution`、`linearized-gravity`：各加牛顿力学 `angular-momentum`。前者的 goal 要「角动量」，后者的 p4、p6 由 $J$ 算，原来的链上都没有。层级不变。前置改动 9 节 → 10 节。
3. 链外的东西写明怎样处理，不加前置：`spacetime-metric` 例 1、p3 的干涉条纹；`newtonian-limit` 例 2 的摆；`geodesic-equation` 第 9 条「能量正比于频率」；`light-deflection` 第 4 条的非齐次方程（给出特解 $u_1=\frac{GM}{c^2b^2}(1+\cos^2\varphi)$，代回去验过）；`linearized-gravity` 洛伦茨规范的存在、p6 的积分式、p8 的 $\Box A^\mu=\mu_0J^\mu$；`gravitational-waves` 的圆偏振；`perihelion-precession` p3 的两体；`kerr-black-holes` p4 的转动惯量。
4. 第 4.4 节把「进动」写成链上已有，不对：那一条是陀螺的进动，不在链上，意思也不同。

**数**

5. `stress-energy-curved` p3：$0.0667$ → $0.0669$（$\frac43\cdot4.60\times10^{13}\cdot9.80\cdot10/c^2$）。p4「少两成」→ 少六分之一（$2.22$ 对 $2.67$）。
6. `linearized-gravity` p4：$221$ → $2.2\times10^2$。算出来是 $220.5$，三位有效数字两边都说得通。
7. `cosmic-expansion-history` p8：一千亿年后微波背景的波长不是「长过银河系」。尺度因子只涨到约 $425$ 倍，波长约半米。
8. `gravitational-waves` 例 2：「比满月强几倍」→ 约两倍（$6.3\times10^{-3}$ 对 $3.3\times10^{-3}\ \mathrm{W/m^2}$）。
9. `gravitational-lensing` 例 2：走过一个 $\theta_{\mathrm E}$ 是 $35$ 天，横穿整个环是它的两倍，原来写成「横穿这个环一个多月」。
10. `gravitational-wave-sources` 例 2：每秒升 $77$ 赫是反算的，换成公布的「约 $0.2$ 秒从 $35$ 赫到 $150$ 赫」，得 $27M_\odot$。
11. `perihelion-precession` 例 1：照统一的常数是 $42.99''$，写成 $43.0''$；p6 的 $139''$ 注明是用取整后的 $\delta$ 算的。`newtonian-limit` p4 的 $1.57$ 卡在两位之间，题面的常数和容差写死。

**物理和逻辑**

12. `einstein-field-equations` 第 2 条：「源要用 $T_{\mu\nu}$」标成推理，不对。只取它的迹也合乎张量要求，就是同一节 p7 的诺德斯特伦理论。拆成一条推理加一条假设。p7 里读者算不出的水星那一问改成已知（倒退约 $7''$）。
13. `gravitational-wave-sources` 第 2 条：$\partial_\mu T^{\mu\nu}=0$ 对靠引力绑着的双星照字面不成立，例题却全是这种双星。写明条件和「这是定理，这里不证」。
14. `spacetime-metric` 静态时空的定义少了 $g_{00}>0$：史瓦西视界里面度规照样不含 $t$。
15. `gravitational-waves` 第 6 条：「这一趟里 $h$ 几乎没变」和 `michelson-interferometer` p7 的「来回约三百次」合起来会矛盾（$8$ 毫秒和波的周期一样长），补了一句。
16. 说满的话：`perihelion-precession` 第 1 条「任何一点改动都会让它转」；`kerr-black-holes` 第 2 条「史瓦西解和星体外面处处相符」（要球对称）；`black-holes` 第 4 条「只盖住一半」；`flrw-metric` 第 5 条「像双曲面」；`flrw-metric` p1、`friedmann-equations` p1 解答里两句现实说法；`geodesic-deviation` 例 1 的「百万分之几」（换成写明尺寸的一片山系，万分之一二）。
17. `cosmological-redshift` p1：$14.18$ 不是韦布由断口量的，断口给的是 $14.3$ 左右；换成 ALMA 的氧谱线（$88.36\to1341$ 微米）。

**题目**

18. `spacetime-metric` p6 后半和链上 `four-force` p6 是同一问，改成已知，换新问；p3 把测得的 $0.230$ 从题干挪到解答；`cosmic-expansion-history` 第 5 条删掉「六十亿年前」，那是 p4 的答案。

**线索**

19. 第 7 节补三条：plan.md:1543 的「进动」、引力势的共同前置、狭义相对论给 `stress-energy-curved` 留的底。第 3.0 节补三个已用过的情境。

### 9.2 设计上的意见（没有改，写代码的会话定）

1. **五道简单题和同一节的例题是同一个式子换数**，照 rules.md 2.8 要换。下面的数算过：
   - `light-deflection` p1（和例 1）→ ◆ 设想把望远镜送到离太阳很远处，太阳两侧擦边过来的光在那里汇到一起。至少要离太阳多少天文单位：$548$（$\frac{R_\odot^2c^2}{4GM_\odot}$，$R_\odot=6.957\times10^8$ 米）。
   - `perihelion-precession` p1（和例 1）→ ◆ 水星每绕一圈，近日点在空间里挪多少千米：$23.1$。
   - `gravitational-lensing` p1（和例 1 都是由环求质量）→ ◆ 同一颗白矮星，$\theta_{\mathrm E}=31.5$ 毫角秒，背景星的真方向离它 $103$ 毫角秒时，亮的那个像往外挪多少毫角秒：$8.87$。原来由环求质量的那一问可以换下例 1。
   - `kerr-black-holes` p1（和例 1）→ 反过来问：视界半径是 $1.5\frac{GM}{c^2}$，求 $a_*$ 和赤道上能层的厚度（以 $\frac{GM}{c^2}$ 为单位）：$(0.866,\ 0.5)$。
   - `flrw-metric` p1（和例 2）→ 取 $H_0=70$，没有束缚在一起的两个星系，距离每过一亿年增加百分之几：$0.716$。哈勃 1929 年的 $19.6$ 亿年挪进例 2 当旁白。
   - `black-holes` p1 是第 7 条的式子代一次数，例题没算过它，可留；要换就反过来问：掉进去以后最多还有一小时，黑洞几个太阳重：$2.33\times10^8$。`gravitational-waves` p1、`gravitational-wave-sources` p1 讲解和例题都没拿那条式子算过数，可留。
2. **`gravitational-wave-sources` p2 的 A、B 两项**（正圆飞轮、均匀胀缩的球）讲解第 3 条已经判过。换成「两颗互不作用、各自匀速飞离的星」「静止的、形状不规则的小行星」，都不发，字母不动。
3. **情境的严口径**：标 ◆ 恰好 4 道、没有余量的有 9 节：`geodesic-equation`、`newtonian-limit`、`stress-energy-curved`、`geodesic-deviation`、`black-holes`、`kerr-black-holes`、`linearized-gravity`、`gravitational-waves`、`flrw-metric`。其中去掉故事照样成立的有：`geodesic-equation` p4、`stress-energy-curved` p4、`black-holes` p1、p3、`kerr-black-holes` p3、`linearized-gravity` p1、p3、`gravitational-waves` p1。照严口径，`black-holes`、`linearized-gravity` 只剩 2 道，`geodesic-equation`、`stress-energy-curved`、`kerr-black-holes`、`gravitational-waves` 只剩 3 道，写稿时要补。
4. **环形空间站**在 `rotating-frames` 例 1、p1 用过，那一节现在是 `geodesic-equation` 的直接前置。例 1 建议写明「就是那座空间站」，当作有意接着讲；p3 只有数和问法不同，情境算重用，换一个更好（如旋转餐厅、离心机舱）。
5. **进表的词没有带锚点的定义段**，照 rules.md 1.4 要补：`schwarzschild-orbits` 的吸积（现在只在例 1 里起名，要挪进讲解，`def-accretion`）、`perihelion-precession` 的 `def-apsidal-precession`、`gravitational-lensing` 的 `def-gravitational-lens`、`gravitational-waves` 的 `def-gravitational-wave`、`gravitational-wave-sources` 的 `def-compact-binary`、`cosmic-expansion-history` 的 `def-cosmic-microwave-background`、`def-standard-candle`、`def-recombination`、`def-hubble-tension`。每补一个约多半分钟到两分钟，`cosmic-expansion-history` 一下补四个，要算进篇幅；只这一节用的（致密双星、标准烛光、哈勃常数之争）可以不进表。
6. **`black-holes` 的退路「拆出黑洞的形成与观测」不好**：那一半没有例题，只剩史实和旁白。真超过 120 分钟，照内容拆更顺：前一节讲坐标奇点、爱丁顿-芬克尔斯坦坐标、视界（第 1、2、4、5、6 条，p4 改成例题），后一节讲掉进去、从外面看、潮汐、形成和观测（第 3、7 到 10 条，现在的两道例题）。新 id 撤不回，到时再问。
7. **中等题偏易**：`perihelion-precession` p4、`gravitational-wave-sources` p4、`kerr-black-holes` p3 都是给定的式子代一次数，照 rules.md 4.1 是简单题的难度，写稿时多加一步。
8. **选择题**：`geodesic-equation`、`gravitational-wave-sources` 的 p2 写全了五项，字母对得上；其余 18 节没写全，字母没法核，写稿、审查时逐项过。
9. **稿子丙要跟着对一句**：它第 1.2 节说 `stress-energy-curved` 在第 7 波后就能写，第 2.3 节说它层级 24 不变，都以这一份为准（第 9 波后，第 26 层）。`integration-on-manifolds`、`stokes-on-manifolds` 的波次也以这一份第 1.2 节的总表为准。

### 9.3 核过没问题的

- **数**：除 9.1 列的，各节题目、例题、讲解里的数都重算过，位数也对。进动用数值解轨道方程对过，偏折用数值积分对过（时间那一半、空间那一半各 $0.500$，合起来 $1$），宇宙学的距离和年龄用数值积分。
- **曲率**：第 3.7 节的四个里奇分量、$R_{0r}=\frac1{crB}\pdv Bt$、第 3.19 节的 $R_{00}$、$R_{ij}$（$k$ 取正、取负）、「只要求标量曲率是常数会多出 $\frac Cr$」、克雷奇曼量 $\frac{12r_{\mathrm s}^2}{r^6}$、爱丁顿-芬克尔斯坦坐标在 $r<r_{\mathrm s}$ 仍是真空、克尔度规是真空、$\omega$ 在远处是 $\frac{2GJ}{c^2r^3}$、转台的三个 $\Gamma$、弱场的潮汐张量、引力波的 $c^2R^i{}_{0j0}=-\frac12\ddot h_{ij}$，都用数值微分对上。
- **符号**：场方程、$\Lambda$、线性化方程、迹反转、应变的号、测地偏离，前后一致，和稿子丙第 4.3 到 4.5 节一致；换成 $(-,+,+,+)$ 时哪些变号，第 4.3 节第 10 条是对的。
- **四道点名要重推的**：`stress-energy-curved` p7 成立（壁的拉力抵掉三分之一）；`gravitational-waves` p6 成立（转轴的式子只管正上方来的，四个平面内的方向要另说）；`linearized-gravity` p7 成立；`kerr-black-holes` p6 成立：$M_{\mathrm{ir}}$ 不减等价于 $c^2\delta M\ge\Omega_{\mathrm H}\delta J$，也可以由 $\partial_t+\Omega_{\mathrm H}\partial_\varphi$ 在视界上类光、落进去的东西对它的能量不为负直接得，写稿时用后一种短得多。
- **锚点**：第 3、4 节引的已写小节的锚点都存在，说的是那件事，条件对得上；引稿子丙的都在它的第 3 节里写着。第 4.2 节的行号都对。
- **字母表、分钟合计、术语 73 条、题数**都对得上。改完以后第 1.2 节 14 波的分钟合计不变。
- **情境**：和稿子丙不撞；同一批里银心黑洞、GW150914 各节问的不同，可以。
- **篇幅**：批次 30 的 39 节平均 87 分钟（量子力学那些约 91），最长 120；拿决定稿的条数、字数去回归实际分钟，几乎没有关系，所以这里的估数只能当区间看。这一份平均 106 分钟，已经比批次 30 实际写成的长，合计大致够，不再偏低。可能超过 120 的有五六节：`black-holes`、`schwarzschild-solution`、`cosmic-expansion-history`、`einstein-field-equations`、`gravitational-wave-sources`、`friedmann-equations`。
- **拆节**：两个新节都该建，各有两道例题。没有该并的。
