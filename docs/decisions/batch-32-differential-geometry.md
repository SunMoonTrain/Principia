# 批次 32 · 微分几何剩下的 15 节：决定稿（丙）

2026-12-23 起草。只写了这一份稿子，没有改 `content/`、plan.md、TODO.md、代码，没有碰 `progress/`。

**批准和补充**（写代码的会话记；正文原话不改，以这里为准）：

- 2026-12-23 用户批了：范围 15 节；第 6 节两条都取甲（新建 `tensor-covariant-derivative`、`integration-on-manifolds`）。第 2 节的标题、goal、前置照写的全改，大纲已落盘（全站 726 节）。
- **波次以稿子丁第 1.2 节的总表为准**（`integration-on-manifolds` 可以推到第 7 波，`stokes-on-manifolds` 可以推到第 10 波）。`stress-energy-curved` 的层级、波次也以丁稿为准。
- 第 9.2 节各条采纳：
  - 第 1 条点名的八道题都换，替换的草案可以照用，也可以换别的，在汇报里写明。
  - 第 2、3 条：误区、和别的领域撞的题照改。
  - 第 4 条：`levi-civita-connection`、`integration-on-manifolds` 各补一道有情境的题；每节照严口径补够 4 道。
  - 第 5 条：`riemannian-metrics` 的 goal 写「号差」。
  - 第 6 条：`riemann-curvature` 写过 120 分钟时，照「定义、三种意思」和「对称性、截面曲率、平坦」拆，要先问用户。
  - 第 7 条：多选题的五个选项写稿时写全，审查时逐项过；正确的字母照稿子的表。
- 稿子丁第 2.4 节末尾要这里顺手做的两件都做：`lie-derivative` 第 9 条（基灵向量场和无散的对称张量给出守恒流）加锚点 `thm-killing-current`；`ricci-curvature` 把三维常曲率的度规$\frac{\dd r^2}{1-kr^2}+r^2\dd\Omega^2$写成有锚点的定理段。
- **篇幅**：130 分钟以内写足就留着，由写代码的会话判断；超过 130 分钟才去问用户拆不拆（用户 2026-12-23 由 120 放宽，下文写「过 120」的都照 130）。不为压篇幅省略，也不注水。
- 第 9.1 节是已经改在正文里的错，别再照旧写。
- 写下来以后查出的稿子的毛病、前面各节留下的提醒，接着记在这里（全文在各节审查报告「给后面的节的提醒」）：
  - 情境归属另补给 `manifolds`：星盘、扫地机器人、色觉（写稿时换进去的）。
  - `manifolds`（2026-12-23）：第 3.1 节说两条相交直线「严格的证明要用连通性」，不用，零点定理就够，正文证全了；第 8 题只要求同胚时要靠区域不变性，正文收窄成光滑又可逆的坐标卡。统一叫「球极投影」。「坐标式」进表（锚点 `def-smooth-map`）。微分同胚的流形维数相同那一节没说，`tangent-spaces` 由切映射可逆来证；整块可逆引 `#thm-smooth-injective-inverse`（单射、雅可比行列式处处不为 0），只管一点附近引 `#thm-smooth-inverse`；高维等值面引 `#thm-regular-preimage`。那里没有给流形的「边」下定义，$n$是正整数，`stokes-on-manifolds` 要从头讲。
  - 情境归属另补：`cotangent-spaces`：体重指数、估运费的模型、螺旋千斤顶、平原上的车看气压计；`vector-fields-flows`：轮椅、泰勒 1934 年的四滚筒实验、倒推漂流的救生圈。
  - `tensor-fields` 留的（2026-12-23）：情境另归它：正弦投影、斜锯的木板、转盘的速度场、屏幕上的飞机航向。换法、由分量造张量、一张卡里全为零就处处为零，引 `#thm-tensor-change`、`#thm-tensor-by-components`、`#thm-tensor-equation`；`#thm-cutoff` 只保证在一点为 1、在卡内一个闭集外为 0，单位分解要在一片上恒为 1，得另造。`riemann-curvature` 引 `#def-vector-valued-tensor` 时，$R(\partial_i,\partial_j)\partial_k=R^l{}_{kij}\partial_l$要按$Z$、$X$、$Y$的次序喂，写明一句。`levi-civita-connection`：第 8 题（4）已在极坐标里凑出修正，回指，别再当思考题问。
  - 情境归属另补：`differential-forms`：地球内部分格；`riemannian-metrics`：河滩、省油墨、CIELAB 和 2022 年的灰色实验、伽利略变换下的$\dd t^2$。球面上距离圈的周长$2\pi\sin r$、「要找由度规算出、换坐标不变的量」，`riemannian-metrics` 第 7 题已得出，`riemann-curvature`、`ricci-curvature` 从那里接；双曲半平面的平移、放大、反演是等距，在它第 6 题，`lie-derivative` 回指。
  - `gauss-bonnet`（2026-12-23）：第 3.2 节第 8 条「处处的$K$都变」说满了。局部公式的条件：每段连同两端二阶导数连续、速度不为 0、接头不是尖点；一张参数化放不下引 `#thm-gauss-bonnet-patches`（「带边界的公式」专指它）。箭转过的角只定到$2\pi$的整数倍。转角定理、好的三角剖分、$F=0$的参数化存在，那里都没有证。整体形式只管$\R^3$里紧致、连通的正则曲面。
  - 第 6 波初审留的（2026-12-23）：第 3.9 节、第 9.1 节第 6 条「$\omega$是奇数次、或者维数不超过 4 时$\dd(\omega\wedge\omega)=0$」漏了 0 次，要写「次数至少是 1」。第 3.11 节没有说区域的面积怎么来，`integration-on-manifolds` 正文补定义；单位分解对紧致集$K$陈述。第 5 节第 2 条给「平行移动」拟的简介「保持内积」只对与度规相容的联络成立，收尾时改。
  - 情境归属另补：`exterior-derivative`：蓄电池的电动势、跟着地球转的空气、埃舍尔的楼梯、货币兑换；`integration-on-manifolds`：断层扫描、扭半圈的滤布。
  - 第 8 波初审留的（2026-12-23）：由二阶导数写出$R$的式子（只在一阶偏导数全是零的那一点成立）正文单独成了 `riemann-curvature#thm-riemann-at-point`，第 4.5 节和丁稿第 2.4 节、3.14 节引 `#thm-riemann-symmetries` 的地方改引它；另加 `#thm-sectional-determines`（截面曲率定下整个曲率）、`#def-gaussian-curvature-2d`，`ricci-curvature` 讲常曲率时引。证第二比安基恒等式不能拿一点处的式子去求导，要从分量全式求完导再代点。
  - 情境归属另补：`lie-derivative`：冰面标杆、海洋锋、鹅卵石的对称性；`tensor-covariant-derivative`：火车从身边开过；`stokes-on-manifolds`：由经纬度算面积和《南极条约》。

文中约定：

- `小节:行号` 指那一节的 `lesson.md`；`小节 pN` 指第 N 题；`#锚点` 指锚点。没写领域名的小节是微分几何的。
- 层级是页面上的「第 N 层」。层级、前置链、多余前置用我写的只读脚本试算（scratchpad `research-b32-bing/new.mjs`，算法照 `compiler/graph.ts`），落盘时以构建为准。
- 「我替你定的」：小事，照推荐写进正文，不同意直接改。
- 简单题、中等题的答案都用 node 脚本算过一遍（`calc.mjs`、`ans.mjs`，曲率用 `geo.mjs` 数值算）；写稿、审查照流程独立重算。
- 公式里 $g$ 是度规，$\lvert g\rvert$ 是 $\det(g_{ij})$ 的绝对值，$n$ 是维数。

---

## 0. 一页摘要

- 范围 15 节。我建议**拆出 2 节，变成 17 节**，合计约 **1596 分钟**，每节 68 到 112 分钟；全站 718 → 720 节。
- 拆的两处（新 id，撤不回，等用户定，第 6 节）：
  1. `levi-civita-connection` 装不下「联络、基本定理」和「余向量、张量的协变导数，散度」两件事（合起来估 165 分钟以上），后一半新建 `tensor-covariant-derivative`「张量的协变导数」。广义相对论的 $\nabla_\mu T^{\mu\nu}=0$ 引的就是这一节。
  2. `stokes-on-manifolds` 装不下「定向和积分」与「带边流形和斯托克斯定理」（同样估 165 分钟以上），前一半新建 `integration-on-manifolds`「定向与流形上的积分」。
- 分 9 波：`manifolds`、`gauss-bonnet` → `tangent-spaces` → `cotangent-spaces`、`vector-fields-flows` → `tensor-fields` → `differential-forms`、`riemannian-metrics` → `exterior-derivative`、`levi-civita-connection`、`integration-on-manifolds` → `tensor-covariant-derivative`、`geodesics-on-manifolds`、`stokes-on-manifolds` → `lie-derivative`、`riemann-curvature` → `ricci-curvature`。
- 前置改 13 节（本领域 12 节，广义相对论 1 节；第 2.3 节），多半是补上链上缺的东西。层级变的只有 `lie-derivative` 22 → 24、`riemann-curvature` 23 → 24、`ricci-curvature` 24 → 25；广义相对论 18 节、别的领域层级全不变；多余前置改前 0、改后 0。
- 全批统一的约定在第 4.3 节。最要紧的四条：
  - 曲率 $R^l{}_{kij}=\partial_i\Gamma^l_{jk}-\partial_j\Gamma^l_{ik}+\Gamma^l_{im}\Gamma^m_{jk}-\Gamma^l_{jm}\Gamma^m_{ik}$，即 $R(\partial_i,\partial_j)\partial_k=R^l{}_{kij}\partial_l$；里奇张量 $R_{kj}=R^i{}_{kij}$（第一、三个指标缩并）。正定度规的球面 $K>0$、标量曲率 $R=2K>0$。
  - 外积不带 ½：$(\alpha\wedge\beta)(v,w)=\alpha(v)\beta(w)-\alpha(w)\beta(v)$。
  - 李括号 $[X,Y]f=X(Yf)-Y(Xf)$。
  - 狭义相对论、电磁学已经写死 $(+,-,-,-)$，这里不改；定理对度规整体变号怎样变，专门列了一张表（第 4.4 节），广义相对论直接引。
- 不定度规：基本定理、测地线方程、守恒量、曲率的全部对称性、两条比安基恒等式、$\nabla_iG^{ij}=0$ 照样成立；长度取极小、两点的距离、完备这几件只在正定时成立。逐条见第 4.4 节。
- 切向量的定义选「沿曲线求方向导数」，坐标分量的看法当定理证，「满足莱布尼茨法则的线性函数」放难题证。
- 基灵向量场给出测地线的守恒量：定理放 `lie-derivative`，那一节改挂 `geodesics-on-manifolds`。
- 比安基恒等式：第一（代数的）在 `riemann-curvature`，第二（微分的）和缩并的都在 `ricci-curvature`，都证全。测地偏离归广义相对论 `geodesic-deviation`，这里只留接口。
- 不做新的动画组件。流场、李括号用 `vector-field-2d`，切映射用 `linear-map-2d`，其余画静态 SVG。

---

## 1. 这一批写哪几节

`proofPolicy` 照领域的 `sketch`。例外（我替你定的，写在各节里，不改文件头）：基本定理、第二比安基恒等式、缩并的比安基恒等式、基灵向量场的守恒量这四条，讲解里证全，因为广义相对论全靠它们。

### 1.1 次序、层级、分钟

分钟照 rules.md 2.1 的尺子（数学数讲解加例题的汉字 ÷ 52）。估法：数带锚点的定义、定理个数，每个按 9.5 分钟，再按证明长短增减。对照：拓扑批次 29 的长节平均 7.5 个锚点、58 分钟（7.7 分钟一个，那时有 60 分钟的上限压着）；量子力学批次 30 写的 22 节平均 7.9 个锚点，按数学的尺子折算约 83 分钟（10.6 分钟一个；原来写的 7.4 个、72 分钟、9.7 分钟，把以前写的 5 节 30 分钟的短节也算进去了）。下表按锚点摊是 12 分钟一个，合计大致够，超的多半是个别节。

| 波 | id | 标题 | 层 | 分钟 | 新概念 |
| --- | --- | --- | --- | --- | --- |
| 1 | `manifolds` | 光滑流形 | 17 | 100 | 坐标卡、图册、光滑流形；光滑映射、微分同胚 |
| 1 | `gauss-bonnet` | 高斯-博内定理 | 22 | 78 | 外角、总曲率（定理本身不算概念） |
| 2 | `tangent-spaces` | 切向量与切空间 | 18 | 88 | 切向量、切空间、坐标基；切映射 |
| 3 | `cotangent-spaces` | 余切空间与 1 形式 | 19 | 68 | 余切空间、1 形式；拉回 |
| 3 | `vector-fields-flows` | 向量场的流与李括号 | 19 | 100 | 流；李括号 |
| 4 | `tensor-fields` | 张量场与指标记号 | 20 | 98 | 张量场；缩并 |
| 5 | `differential-forms` | 微分形式与外积 | 21 | 90 | 微分形式；外积 |
| 5 | `riemannian-metrics` | 黎曼度量 | 21 | 108 | 黎曼度量、不定度量；升降指标 |
| 6 | `exterior-derivative` | 外微分 | 22 | 95 | 外微分；闭形式、恰当形式 |
| 6 | `levi-civita-connection` | 列维-奇维塔联络 | 22 | 100 | 联络；挠率张量 |
| 6 | `integration-on-manifolds`（新） | 定向与流形上的积分 | 22 | 92 | 流形的定向；单位分解 |
| 7 | `tensor-covariant-derivative`（新） | 张量的协变导数 | 23 | 82 | 张量的协变导数 |
| 7 | `geodesics-on-manifolds` | 流形上的测地线 | 23 | 108 | 指数映射、法坐标 |
| 7 | `stokes-on-manifolds` | 带边流形与斯托克斯定理（改题） | 23 | 90 | 带边流形；边界的诱导定向 |
| 8 | `lie-derivative` | 李导数与基灵向量场 | 24 | 92 | 李导数；基灵向量场 |
| 8 | `riemann-curvature` | 黎曼曲率张量 | 24 | 112 | 黎曼曲率张量；截面曲率 |
| 9 | `ricci-curvature` | 里奇张量与标量曲率 | 25 | 95 | 里奇张量、标量曲率；爱因斯坦张量 |

合计 1596 分钟。同一波里的节互不为前置（脚本查过），别互相引。

### 1.2 和广义相对论（稿子丁）的穿插

丁的 18 节可以插进来，不必等这一批全写完：`spacetime-metric` 在第 5 波后；`geodesic-equation`、`stress-energy-curved` 在第 7 波后；`geodesic-deviation` 在第 8 波后；`einstein-field-equations` 在第 9 波后；`schwarzschild-orbits` 另要第 8 波的 `lie-derivative`。

---

## 2. 大纲改动清单

### 2.1 新建的 id（撤不回，等用户定）

1. **`math.differential-geometry.tensor-covariant-derivative`「张量的协变导数」**，挂 `levi-civita-connection`、多变量微积分 `curvilinear-coordinates`，第 23 层。
   - goal：「会计算余向量和张量的协变导数，说明度规的协变导数为零，并用度规写出向量场的散度。」
   - 从 `levi-civita-connection` 拆出。合起来有 12 个以上带锚点的定义、定理，基本定理又要证全，估 165 分钟以上。两件事也分得开：前一节回答「怎样求导」，后一节回答「各种量求导以后是什么样、能拿来写什么定律」。各有两道例题。
   - 挂 `curvilinear-coordinates`：那里在柱坐标、球坐标下逐个推了散度，这一节一条公式全管（rules.md 2.9「换方法重讲别的领域的结论时列为前置」）。
2. **`math.differential-geometry.integration-on-manifolds`「定向与流形上的积分」**，挂 `differential-forms`、`riemannian-metrics`、多变量微积分 `line-integrals`、拓扑 `heine-borel`，第 22 层。
   - goal：「会判断流形能不能定向，用单位分解说明微分形式的积分和坐标卡无关，并计算球面这类流形上的积分。」
   - 从 `stokes-on-manifolds` 拆出。合起来 12 个以上的定义、定理，估 165 分钟以上。

`progress/` 照交代没查。两节都是新建，不改已有 id，不用迁移脚本。

### 2.2 标题、goal

| 节 | 改动 |
| --- | --- |
| `stokes-on-manifolds` | 标题改「带边流形与斯托克斯定理」；goal 改「会给带边流形的边界定向，并用一般的斯托克斯定理统一格林公式、斯托克斯公式和高斯公式。」（拆节后） |
| `tangent-spaces` | goal 末尾加「，知道换坐标时分量怎样变」 |
| `riemannian-metrics` | goal 改「会用黎曼度量（度规张量）计算流形上曲线的长度、向量的夹角和区域的体积，会升降指标，并知道不定度量的符号差。」 |
| `exterior-derivative` | goal 改「会计算微分形式的外微分，知道$\dd^2=0$，把梯度、旋度、散度写成外微分，并判断闭形式在什么区域上恰当。」 |
| `levi-civita-connection` | goal 改「会由度量算出克里斯托费尔符号，并计算流形上向量场的协变导数和平行移动。」 |
| `geodesics-on-manifolds` | goal 改「会写出流形上的测地线方程，说明测地线使长度取驻值、在近处最短，并知道不定度量下哪些结论不同。」原来的「取极值」不对：测地线一般只是驻值（球面上超过半圈的大圆既不极大也不极小） |
| `lie-derivative` | goal 改「会计算李导数，用基灵方程找出度量的对称性（基灵向量场），并由它写出沿测地线不变的量。」 |
| `riemann-curvature` | goal 里「转动」改「变化」（不定度量、一般联络下不一定是转动） |
| `ricci-curvature` | goal 末尾加「，再说明爱因斯坦张量的散度为零」 |

其余 6 节标题、goal 不变。

### 2.3 前置（都撤得回）

| 节 | 现在 | 改成 | 理由 |
| --- | --- | --- | --- |
| `gauss-bonnet` | `geodesics`、`theorema-egregium`、拓扑 `euler-characteristic` | 加多变量微积分 `greens-theorem` | 局部公式的证明就是格林公式，链上没有。层级不变 |
| `manifolds` | `regular-surfaces`、拓扑 `hausdorff`、`continuous-maps` | 加拓扑 `bases-subspaces` | 第二可数要拓扑基，曲面当子空间要子空间拓扑（TODO 点名）。层级不变 |
| `tangent-spaces` | `manifolds` | 加线性代数 `kernel-image` | （核稿加）$T_pM$ 是 $n$ 维向量空间、坐标基、同构、切映射的秩，原来的链上一样也没有：`manifolds` 的链上只有 `vectors`、`linear-maps`、`determinant`。`kernel-image` 一条带进 `vector-spaces`、`basis-dimension`、`rank-nullity`。层级 18 不变 |
| `vector-fields-flows` | `tangent-spaces`、常微分方程 `existence-uniqueness` | 加多变量微积分 `taylor-multivariable` | （核稿加）`thm-bracket-gap` 和 p5 要展开到 $t^2$，rules.md 2.9 说用多元泰勒公式要列；一元的二阶导数也由它带进来。`riemann-curvature` 的 `thm-small-loop` 跟着有了。层级 19 不变 |
| `tensor-fields` | `cotangent-spaces`、线性代数 `tensor-product` | 加 `first-fundamental-form` | 第一个看得见的张量就是第一基本形式；那一节 p5 的 $\hat M=J^{\mathsf T}MJ$ 正是变换规则 |
| `riemannian-metrics` | `tensor-fields`、`first-fundamental-form` | 只留 `tensor-fields` | 上一条以后，后一个是多余前置 |
| `differential-forms` | `tensor-fields` | 加多变量微积分 `surface-integrals` | 2 形式对应通量，通量不在链上 |
| `exterior-derivative` | `differential-forms`、`vector-identities` | `vector-identities` 换成 `potentials` | 庞加莱引理接 `potentials`（TODO、plan.md:1179 点名）；`vector-identities`、`stokes-theorem`、曲线积分都经它在链上 |
| `levi-civita-connection` | `riemannian-metrics`、`covariant-derivative` | 加 `vector-fields-flows` | 挠率、科斯居尔公式要李括号 |
| `riemann-curvature` | `levi-civita-connection`、`vector-fields-flows` | `tensor-covariant-derivative`、`theorema-egregium` | 对称性的证明要「一点处 $\Gamma=0$ 的坐标」；和高斯曲率对上要高斯方程；李括号经 `levi-civita-connection` 在链上 |
| `lie-derivative` | `vector-fields-flows`、`riemannian-metrics` | `tensor-covariant-derivative`、`geodesics-on-manifolds` | 基灵方程写成 $\nabla_i\xi_j+\nabla_j\xi_i=0$，再给守恒量。原来两个经它们在链上 |
| `stokes-on-manifolds` | `exterior-derivative`、多变量微积分 `stokes-theorem`、`divergence-theorem` | `exterior-derivative`、`integration-on-manifolds`、`divergence-theorem` | 拆节；`stokes-theorem` 经 `potentials` 在链上 |
| 广义相对论 `stress-energy-curved` | 含 `levi-civita-connection` | 换成 `tensor-covariant-derivative` | 它要的 $\nabla_\mu T^{\mu\nu}$ 归新节。层级 24 不变 |

不改的：`cotangent-spaces`、`geodesics-on-manifolds`、`ricci-curvature`。讨论过不改的：

- `geodesics-on-manifolds` 不加 `vector-fields-flows`：经 `levi-civita-connection` 已在链上，解的存在唯一性、对初值的光滑依赖都有了。
- `levi-civita-connection` 不加常微分方程 `first-order-systems`：平行移动照 `covariant-derivative` 的老办法，写明条件、链接 `first-order-systems#thm-linear-system-space`，不列前置（rules.md 2.9「sketch 小节引用分析定理」）。
- 哪一节都不挂狭义相对论。闵可夫斯基度规在 `riemannian-metrics` 里自己写出来（$\R^2$、$\R^4$ 上的常系数度规，取光速为 1），「类时、类空、类光」当旁白按规矩 C 标，正文推理说「$g(v,v)$ 为正、为负、为零」。

别的领域：广义相对论 `spacetime-metric` ← `riemannian-metrics`、`geodesic-equation` ← `geodesics-on-manifolds`、`geodesic-deviation` ← `riemann-curvature`、`einstein-field-equations` ← `ricci-curvature`、`schwarzschild-orbits` ← `lie-derivative` 都不用改。

---

## 3. 每节的内容安排

### 3.0 各节共用

- **先曲面、后流形**：每个概念先在曲面（多半是地球表面）上做一遍，再给流形上的定义，最后回头说「曲面上它就是原来那个」。这条线的读者学完要去读广义相对论，凡是有坐标式的概念，讲解里都写出坐标式，并有一道真的拿坐标算的例题。
- **求和约定从 `tensor-fields` 起用**，在它前面的 `tangent-spaces`、`cotangent-spaces`、`vector-fields-flows` 求和号照写。
- 证明照 `sketch`，完整的放难题，讲解里注明「证明见 pN」；第 1 节列的四条在讲解里证全。引分析定理写明条件、链接，不列前置。
- 「各阶偏导数连续」从 `manifolds` 起简称「光滑」，那一节给定义，并说明和多变量微积分「光滑曲线」（只要一阶导数连续）不同。
- 不靠选择公理：单位分解只证紧致的情形（有限个坐标卡），一般情形只陈述。
- 题目草案只写骨架，写稿照 rules.md 补足位数、容差、三级提示。标 ◆ 的是有真实情境的题（严口径，★ 不用）。

**情境归属**（一个情境只归一节；没列的先报写代码的会话）：

| 节 | 归它的情境 |
| --- | --- |
| `gauss-bonnet` | 百慕大三角、北京–莫斯科–新加坡的大三角形、高斯 1827 年的山顶三角形、铁锅、钩针织的负曲率布片、纸折多面体、两头接通的游戏屏幕能不能做成曲面 |
| `manifolds` | 手机方向传感器读数突跳、车道线检测（平面上全体直线，霍夫变换）、黎曼 1854 年的演讲 |
| `tangent-spaces` | 雷达跟踪、挖掘机的动臂和斗杆、车载相机的光流、摆的状态空间 |
| `cotangent-spaces` | 横向拉宽的天气图、气体的功 $p\,\dd V$、屏幕亮度的红绿蓝系数、梯度下降和单位、力与做功 |
| `vector-fields-flows` | 侧方停车、水下滑翔机随深度变的海流、手机先后绕两轴转、甘油里搅开的染料转回去 |
| `tensor-fields` | 蒂索指线（地图变形椭圆）、木头顺纹横纹的导热、弥散张量磁共振成像、里奇和列维-奇维塔的绝对微分学 |
| `differential-forms` | 斜屋顶接的雨水、等面积地图、帆板受风、游戏引擎里的法线贴图、格拉斯曼 1844 年 |
| `riemannian-metrics` | 麦克亚当颜色椭圆、秤的读数分布（费希尔信息度量）、自然梯度 |
| `exterior-derivative` | 状态图上两块相等的面积、拉长的橡皮筋、埃舍尔的无穷楼梯、塔里的盘旋坡道、货币兑换 |
| `levi-civita-connection` | 罗盘给的平行、惯性导航平台、电影里的虫洞、飞掠小行星的跟踪读数 |
| `integration-on-manifolds` | 全球降水总量、随机直线打中芯片（克罗夫顿公式）、三维球面宇宙的体积 |
| `tensor-covariant-derivative` | 一路朝北的风越吹越挤、厚壁高压管、城市独立坐标系、大气模型守恒什么 |
| `geodesics-on-manifolds` | 海啸的路线、深海里往下弯的声线、珀斯到百慕大的水声实验、动画里的转动插值 |
| `stokes-on-manifolds` | 求积仪、切片软件由三角网格算体积、台风外圈的风速、排水法量石头 |
| `lie-derivative` | 板块运动的欧拉极、冰川的变形率、太空舱沙漏形管壁上的滑块 |
| `riemann-curvature` | 搬着陀螺走一圈、莴苣叶起皱的边、焊接应力和变形协调、走一个「正方形」走不回来 |
| `ricci-curvature` | 弯曲空间里小球的体积、两本教材号差相反、爱因斯坦 1915 年 11 月的两版方程、星系计数 |

不能用的（链上已写小节用过）：披萨和橘子皮、傅科摆、派对帽和灯罩、温哥华–巴黎航线、恒向线当主例子、墨卡托和格陵兰、平面双关节机械臂（`product-topology` 例 1）、富勒烯和测地线穹顶（`euler-characteristic` p3、p4）、HSV 色环（`product-topology` p8）、传送带莫比乌斯带（`gauss-map` p7）、去掉 $z$ 轴的涡旋场当新例子（`potentials`、`stokes-theorem` 已用透，只回指）。

**选择题正确项的字母**（写稿时照这张表排选项；已写 10 道是 A6 B6 C6 D5 E5，加上这一批是 A14 B15 C14 D15 E15）：

| 节 | 题 | 字母 | 节 | 题 | 字母 | 节 | 题 | 字母 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `gauss-bonnet` | p2 | B D | `differential-forms` | p4 | B E | `geodesics-on-manifolds` | p2 | A D E |
| `manifolds` | p4 | A E | `riemannian-metrics` | p2 | A C D | `stokes-on-manifolds` | p2 | A D |
| `tangent-spaces` | p2 | D E | `exterior-derivative` | p2 | A B E | `lie-derivative` | p4 | B C E |
| `cotangent-spaces` | p2 | B C E | `levi-civita-connection` | p2 | C D E | `riemann-curvature` | p2 | A B C |
| `vector-fields-flows` | p4 | A C D | `integration-on-manifolds` | p2 | B C D | `ricci-curvature` | p2 | C E |
| `tensor-fields` | p2 | B D E | `tensor-covariant-derivative` | p2 | A B D | | | |

**哪个结论归哪一节讲一次**：

- 坐标卡之间怎样换、流形的反例：`manifolds`。切向量换坐标：`tangent-spaces`；余向量：`cotangent-spaces`；一般张量：`tensor-fields`。后面只引，不重推。
- 「$\Gamma$ 不是张量」：`levi-civita-connection`（`christoffel-symbols` p6 已证变换式）。`tensor-fields` 只用「分量的偏导数不是张量」当反例，不提 $\Gamma$。
- 体积元 $\sqrt{\lvert g\rvert}$：`riemannian-metrics` 讲它和坐标无关；`integration-on-manifolds` 把它写成 $n$ 形式。
- $\Gamma^i_{ij}=\partial_j\ln\sqrt{\lvert g\rvert}$ 和散度公式：`tensor-covariant-derivative`。
- 「一点处可取 $g_{ij}=\pm\delta_{ij}$」：`riemannian-metrics`（线性代数，不碰一阶导数）；「还可以使一阶导数全为零」：`tensor-covariant-derivative`；「从这一点出发的测地线都是直线」的法坐标：`geodesics-on-manifolds`。后两节同一波，别互相引。
- 用拉格朗日量法快速读出 $\Gamma$：`geodesics-on-manifolds`。某个坐标不出现在度规里就有守恒量：`geodesics-on-manifolds` 只在例题里从方程算出来，一般定理归 `lie-derivative`。
- $\dd\omega(X,Y)$ 的无坐标公式：`exterior-derivative`；`riemann-curvature` 不用它。
- 曲率为零当且仅当局部是平的：`riemann-curvature`。

---

### 3.1 `manifolds` 光滑流形（第 17 层，约 100 分钟）

- **要回答的问题**：手机的方向传感器用三个角报告自己的朝向。把手机竖直举着，只轻轻一晃，有的角却一下子跳了一百多度。手机没坏，朝向也没跳，是哪里跳了？（和 `regular-surfaces` 开头的经纬网是同一个毛病，可「全体朝向」不是三维空间里的一张曲面，指不出「它本身」在哪。）
- **讲解主线**：
  1. 先例子：球面去掉北极，从北极投影到赤道平面（球极投影，stereographic projection）；去掉南极同样来一张。两张图合起来盖住球面，重叠处的换算是 $(u,v)\mapsto\frac{(u,v)}{u^2+v^2}$，原点以外光滑。
  2. `def-chart` 坐标卡：$M$ 是拓扑空间，$U\subseteq M$ 是开集，$\varphi:U\to\varphi(U)\subseteq\R^n$ 是到开集的同胚（`continuous-maps#def-homeomorphism`）。坐标写 $x^1,\dots,x^n$，上标是编号、不是乘方（`christoffel-symbols` 也这样写，不在链上，当场交代）。反例：两条相交直线在交点处没有坐标卡（去掉交点断成四段，理由写到「这里只说看法，严格的证明要用连通性」）。
  3. `def-smooth-map-rn` 约定「光滑」：$\R^n$ 的开集之间各阶偏导数都连续。写明比 `space-curves` 的「光滑曲线」要求高。
  4. `def-compatible` 两张坐标卡相容：换算 $\psi\circ\varphi^{-1}$ 和它的逆都光滑。反例：$\R$ 上 $x$ 和 $x^3$ 各是一张卡，互不相容（$\sqrt[3]{y}$ 在 $0$ 处不可导）。
  5. `def-smooth-manifold` 光滑流形：豪斯多夫（`hausdorff#def-hausdorff-space`）、有可列个开集 $B_1,B_2,\dots$ 组成拓扑基（第二可数，second countable；`bases-subspaces#def-basis`；写成「排成一列」，不用「可数集」这个链外的词）、有一族两两相容的坐标卡盖住全体（图册）。边界情况逐条：有两个原点的直线（`hausdorff` 例 2）每点附近都有坐标卡、第二可数，独缺豪斯多夫；不要第二可数会怎样，只说一句「以后的单位分解做不成」。
  6. `thm-maximal-atlas` 极大图册：和已有图册里每张卡都相容的卡全收进来，得到唯一一个极大图册。证明思路：两张新卡在每一点借旧卡中转，链式法则。作用：说「$M$ 的一张坐标卡」以后都指极大图册里的。
  7. `thm-surface-manifold` 正则曲面是二维光滑流形：坐标卡就是局部参数化的逆 $\vb r^{-1}$（用 `regular-surfaces#def-regular-surface` 原来的说法就盖得住；放宽的那种在 `first-fundamental-form`，不在链上，不引），豪斯多夫、第二可数由 $\R^3$ 的子空间拓扑来（`hausdorff` p5（1））。难在换算光滑：思路用反函数定理（`inverse-implicit#thm-inverse-function`，$n$ 维都管），完整见 p5。
  8. `def-smooth-map` 流形之间的光滑映射、`def-diffeomorphism` 微分同胚：放到坐标里看，和取哪张卡无关（用相容）。边界情况：$x\mapsto x^3$ 是光滑的双射，却不是微分同胚；两个互不相容的光滑结构仍可以互相微分同胚（$\R$ 上的 $x$ 和 $x^3$）。
  9. 旁白：$\R^{N}$ 里正则值的原像、惠特尼（Whitney）嵌入定理「每个流形都放得进某个 $\R^N$，这里不证」，回应 `regular-surfaces` p7 的克莱因瓶。
- **例题**：例 1 用球极投影验证球面是流形（goal 点名）：写出换算，证两张卡相容，再验经纬度也和它们相容。例 2 平面上全体直线：不竖直的写 $y=mx+b$，不水平的写 $x=ny+c$，换算 $n=\frac1m$、$c=-\frac bm$，是二维流形。拓扑先要规定：一个子集是开集，当且仅当它在两张卡里的像都是 $\R^2$ 的开集（换算是同胚，规定得通）。车道线检测要在这个集合里找一条线，只用 $(m,b)$ 时竖线的 $m$ 跑到无穷大；1972 年起常用的是法线的角度和离原点的距离 $(\theta,\rho)$，$x\cos\theta+y\sin\theta=\rho$。
- **图**：SVG，左：球面上两张球极投影的取点方式；右：同一族直线在 $(m,b)$ 卡和 $(n,c)$ 卡里的两个点，重叠区涂色。
- **术语**：进表 `chart` 坐标卡 coordinate chart、`atlas` 图册 atlas、`smooth-manifold` 光滑流形 smooth manifold、`smooth-map` 光滑映射 smooth map、`diffeomorphism` 微分同胚 diffeomorphism、`second-countable` 第二可数 second countable。只加锚点：相容、极大图册。
- **题目草案**：
  - p1 简单：单位球面从北极投影到赤道平面，图上以原点为圆心、半径 $\sqrt3$ 的圆，对应球面上哪条纬线？填北纬多少度：$30$（$\frac{\cos\lambda}{1-\sin\lambda}=\sqrt3$）。这条纬线在另一张卡里的半径写进解答。
  - p2 简单（exact 整数三元组）◆：几个「状态的集合」各是几维流形：平面上两台不同位置的扫地机（只记位置）、空间里全体直线、贴着地球表面飞的飞机的位置加航向。$4,4,3$。
  - p3 中等 ◆：车道线在 $(\theta,\rho)$ 卡里测得有小误差，换成 $(m,b)$ 时面积放大多少倍：$\bigl\lvert\frac{\partial(m,b)}{\partial(\theta,\rho)}\bigr\rvert=\frac1{\lvert\sin^3\theta\rvert}$，$\theta=30^\circ$ 时是 $8$。
  - p4 中等（多选，A E）：$\R$ 上哪些单独一张卡和标准的 $x$ 相容：$x+x^3$、$x\lvert x\rvert$、$x^3-x$（不是一一对应，不是卡）、$2x+\lvert x\rvert$、$\arctan x$。
  - p5 难：把正则曲面是流形的证明补完整：换算 $\vb r_2^{-1}\circ\vb r_1$ 光滑。
  - p6 难 ◆：例 2 的直线集合：证明它豪斯多夫、第二可数（两张卡的并；两条平行于不同坐标轴的直线怎样隔开）。
  - p7 思考 ◆：传感器问题：为什么换一组三个角仍会在别处跳；软件怎样在两组之间切换；改存 9 个数的旋转矩阵或 4 个数的四元数，各多出什么约束。不要求证「一张卡盖不住」。
  - p8 思考 ◆：黎曼 1854 年的就职演讲（1868 年刊出）举「颜色」和「物体的位置」当连续变化的多重广延量的例子。各是几维？颜色的集合有边，边上的点为什么没有本节意义上的坐标卡？定义里豪斯多夫、第二可数两条，在这两个例子里自动成立吗？
- **误区候选**：「流形就是光滑的曲面」（不需要外面的空间）；「带尖的圆锥面当点集，取投影到平面的那一张卡，也是光滑流形」这句话其实对，不对的是「所以它是正则曲面」，写成误区「一个集合能当光滑流形，它在空间里的样子就处处光滑」。
- **留给后面**：带边流形归 `stokes-on-manifolds`；积流形只在旁白提；「全体直线不能定向」归 `integration-on-manifolds`，这里不说。
- **篇幅风险**：中。超了先删第 9 点。

### 3.2 `gauss-bonnet` 高斯-博内定理（第 22 层，约 78 分钟）

- **要回答的问题**：北京、莫斯科、新加坡两两用大圆连起来，三个角加起来约 $199.8^\circ$。多出来的 $19.8^\circ$ 里藏着什么？只量这三个角，就能说出三角形有多大一片地，为什么？
- **讲解主线**：
  1. 先例子：`covariant-derivative` 开头那个三直角的球面三角形，内角和 $270^\circ$，多出 $\frac\pi2$；面积是球面的八分之一，$\frac{4\pi a^2}8=\frac{\pi a^2}2$，乘 $K=\frac1{a^2}$ 正是 $\frac\pi2$。再回指 `covariant-derivative` p6：绕纬线一圈转的角等于球冠面积除以 $a^2$；`geodesics` 例 1 的「全程累计左拐」就是下面公式里的 $\int\kappa_g\,\dd s$，绕纬线一整圈是 $2\pi\cos\theta_0$，和球冠的 $\iint K\,\dd a=2\pi(1-\cos\theta_0)$ 加起来正好 $2\pi$。
  2. `def-exterior-angle` 外角：曲面上分段光滑的简单闭曲线在顶点处切向量跳过的有向角，内角是 $\pi$ 减外角；尖点（外角 $\pm\pi$）不讨论。
  3. `thm-gauss-bonnet-local` 局部公式：设 $R$ 是正则曲面上的一块，整个落在一个 $F=0$ 的局部参数化里，在参数平面上是一条分段光滑简单闭曲线围成的区域，边界取正向（`greens-theorem#def-positive-orientation`，按参数化自带的 $\vb n$），外角 $\epsilon_i$。则 $\oint_{\partial R}\kappa_g\,\dd s+\iint_RK\,\dd a+\sum_i\epsilon_i=2\pi$。证明思路：取 $\vb e_1=\frac{\vb r_u}{\sqrt E}$、$\vb e_2=\vb n\times\vb e_1$，沿边界 $\frac{D\vb e_1}{\dd s}=\omega\,\vb e_2$，$\omega=\frac{-E_vu'+G_uv'}{2\sqrt{EG}}$；切方向和 $\vb e_1$ 的夹角 $\phi$ 满足 $\kappa_g=\phi'+\omega$；$\oint\omega\,\dd s$ 用格林公式变成 $-\iint K\,\dd a$，用的正是 `theorema-egregium#thm-gauss-equation` 下面 $F=0$ 的式子；转角定理（$\phi$ 走一圈总共转 $2\pi$，含外角）写明「这是定理，这里不证」。完整见 p5。
  4. 说明任一点附近都有 $F=0$ 的参数化（这里不证）；公式两边都和参数无关，所以这个条件只是证明的方便。
  5. `thm-geodesic-triangle` 测地三角形：边是测地线时 $\alpha+\beta+\gamma=\pi+\iint_RK\,\dd a$。$K>0$ 时大于 $\pi$，$K<0$ 时小于，$K=0$ 时等于。写明 $R$ 要满足局部公式的条件：绕圆柱一圈那样的「三角形」围不出一块圆盘，不算。
  6. `def-total-curvature` 总曲率 $\iint_SK\,\dd a$。`thm-gauss-bonnet` 整体形式：$S$ 是 $\R^3$ 里紧致、连通的正则曲面，则 $\iint_SK\,\dd a=2\pi\chi(S)$。证明思路：取三角剖分，每个三角形满足局部公式的条件；`euler-characteristic#thm-rado` 只给拓扑的三角剖分，「能取到边分段光滑、每块都够小的」这里不证。各块加起来：每条边算两次，两次的 $\kappa_g$ 都是朝自己那一侧量的，正好相反，抵消（所以不用先假定 $S$ 可定向）；内角在每个顶点凑成 $2\pi$；得 $\iint K=2\pi V-\pi F$，再用 $3F=2E$，就是 $2\pi(V-E+F)$。
  7. 说清和拓扑的接口：紧致连通的正则曲面是 `surfaces#def-surface` 意义下的闭曲面；$\chi$ 引 `euler-characteristic#def-surface-chi`、`#thm-surface-chi`（球面 2、环面 0）。亏格和 $2-2g$ 不在链上，只当旁白链 `surface-classification#def-genus`。这条公式反过来也说明 $\chi$ 和怎样剖分无关：左边根本没提剖分。
  8. 边界情况：把球面压扁、按出坑，处处的 $K$ 都变，总和仍是 $4\pi$；立方体有棱，$K$ 没处放，弯都集中在顶点上（p6）。
- **例题**：例 1 由三个角（$115.87^\circ$、$36.83^\circ$、$47.12^\circ$）求北京–莫斯科–新加坡三角形的面积，约 $1.40\times10^7\,\mathrm{km}^2$，和拿三边长算的对一遍（两条路独立）。例 2 环面：用 `principal-curvatures` 例 2 的 $K=\frac{\cos\theta}{a(R+a\cos\theta)}$ 直接积分得 $0$，内圈的负正好抵掉外圈的正，和 $\chi=0$ 对上。
- **图**：SVG 三幅：球面、平面、马鞍面上各一个测地三角形，标内角和大于、等于、小于 $180^\circ$。
- **术语**：进表 `total-curvature` 总曲率 total curvature（`surface-classification:64` 已括注过英文）、`gauss-bonnet-theorem` 高斯-博内定理 Gauss–Bonnet theorem（`thm-gauss-bonnet`）。只加锚点：外角、角亏（p6 题内起名，不进表）。
- **题目草案**：
  - p1 简单 ◆：迈阿密、百慕大、圣胡安围成的「百慕大三角」面积约 $114$ 万平方千米（按球面算，$a=6371$ km），三条大圆弧的内角和比 $180^\circ$ 多几度：$1.61$。
  - p2 简单（多选，B D）：紧致连通正则曲面的总曲率：哪些说法对。选项围绕「压出坑以后总曲率变不变」「环面形的曲面上一定有 $K<0$ 的点」「总曲率为 $4\pi$ 就处处 $K>0$」等。
  - p3 中等 ◆：铁锅是旋转曲面，锅底有一片平的，锅沿处锅壁和水平面成 $40^\circ$。求整口锅的总曲率：$2\pi(1-\cos40^\circ)=1.470$。锅底的形状用不上，正是要想到的。解答用 `gauss-map` p6 对一遍：$\lvert K\rvert$ 是球面像的面积放大率，法向量扫过的正是张角 $40^\circ$ 的球冠，面积 $2\pi(1-\cos40^\circ)$（设锅壁的倾角从锅底到锅沿一路不减，即 $K\ge0$，扫过的才不重复；$1.470$ 这个数本身用不着这个条件）。
  - p4 中等 ◆：用钩针能织出处处 $K=-\frac1{25}\,\mathrm{cm}^{-2}$ 的布片（1997 年起有数学家拿它讲双曲几何）。上面一个测地四边形四个角之和是 $300^\circ$，面积 $26.18\,\mathrm{cm}^2$。
  - p5 难：局部公式写完整（$\omega$ 的式子、$\kappa_g=\phi'+\omega$、格林公式）。转角定理当已知。
  - p6 难 ◆：笛卡儿 1630 年前后的手稿里有一条多面体的结论（手稿由莱布尼茨抄存，19 世纪才刊出）。一个顶点的角亏是 $2\pi$ 减去各面在那里的角之和。证明各面是凸多边形的多面体表面（照 `euler-characteristic` 的三条）角亏之和是 $2\pi\chi$。再说它和第 6 条的关系：把棱和顶点稍稍磨圆，总曲率去了哪里。回指 `covariant-derivative` p8：派对帽的帽尖周围缺 $2\pi(1-\sin\alpha)$，也是一个角亏。
  - p7 思考 ◆：老式游戏的屏幕左右、上下接通，粘成环面，处处平直。能不能把它做成空间里一张光滑的闭曲面，而且处处和平面局部等距？提示：包住曲面的最小的球，碰到曲面的那一点 $K>0$。
  - p8 思考 ◆：高斯 1827 年《关于曲面的一般研究》里给了一个山顶三角形的数据，三边约 $69$、$85$、$107$ 千米，内角和按球面算超出约 $14.85''$。（1）用平面三角形的面积估算核对它（$14.9''$）。（2）仪器瞄的是视线，不是地面上的测地线。要是三条光线真是空间里的直线，三个视线方向夹出的平面三角形内角和是多少？他算的「超出」说的是哪个三角形？不写「高斯想检验空间平不平」（史学上有争议）。
- **误区候选**：「内角和超出多少看三角形有多大，和在哪张曲面上无关」；「总曲率是 $0$ 就处处是平的」。
- **留给后面**：可定向和有向曲面归 `integration-on-manifolds`；流形版的高斯-博内（$2n$ 维）不提。
- **篇幅风险**：低。

### 3.3 `tangent-spaces` 切向量与切空间（第 18 层，约 88 分钟）

- **要回答的问题**：曲面上的切向量是空间里贴着曲面的一支箭。车道线检测里，「线」是流形上的一个点，车在动，这个点也在动。没有外面的空间，这个点的「速度」是什么？换一张坐标卡，速度的两个数全变了，还算同一个速度吗？
- **讲解主线**：
  1. 先曲面：切平面里的 $\vb w$ 能做一件不提空间的事：给曲面上的函数 $f$ 求沿 $\vb w$ 的变化率 $\frac{\dd}{\dd t}f(\boldsymbol\gamma(t))\big\vert_{t=0}$。
  2. `def-tangent-vector` 定义（选这一种，理由写进「为什么」）：$p\in M$ 处的切向量是映射 $f\mapsto\frac{\dd}{\dd t}f(\gamma(t))\big\vert_{0}$，$\gamma$ 是过 $p$ 的光滑曲线，$f$ 取遍 $p$ 附近的光滑函数；记作 $\gamma'(0)$ 或 $v$，$v(f)$ 是一个数。为什么：不用坐标、不用外面的空间；两条曲线同向同速就给同一个 $v$，自动归成一类；以后向量场能直接作用在函数上，李括号才写得出来。
  3. `thm-tangent-space` 全体切向量组成 $n$ 维向量空间 $T_pM$，坐标基是 $\pdv{}{x^i}\big\vert_p$（也写 $\partial_i$），$v=\sum_iv^i\partial_i$，$v^i=v(x^i)=(x^i\circ\gamma)'(0)$。证明思路：链式法则；反过来用坐标里的直线造曲线。
  4. `thm-tangent-change` 换坐标：$\bar v^a=\sum_i\pdv{\bar x^a}{x^i}v^i$，$\pdv{}{\bar x^a}=\sum_i\pdv{x^i}{\bar x^a}\pdv{}{x^i}$。这就是物理书「按这条规则变的一组数」。反例：某一点处随便给每张卡写 $(1,0)$，不是切向量。易错处单独一段：$\pdv{}{x^1}$ 不只由 $x^1$ 定，要看别的坐标固定的是谁（极坐标的 $\partial_\rho$ 和直角坐标的 $\partial_x$）。
  5. `thm-leibniz` 三种看法一致：$T_pM$ 正好是满足 $D(fg)=D(f)g(p)+f(p)D(g)$ 的线性函数全体。证明放 p6（要一条「$f=f(p)+\sum x^ih_i$」的引理）。
  6. `thm-surface-tangent` 正则曲面上，$T_pS$ 里的 $a\vb r_u+b\vb r_v$ 对应 $a\partial_u+b\partial_v$，是同构；以后两种写法混用。引 `regular-surfaces#thm-tangent-plane`。
  7. `def-differential` 光滑映射 $F:M\to N$ 的切映射（微分）$\dd F_p:T_pM\to T_{F(p)}N$，$\dd F_p(\gamma'(0))=(F\circ\gamma)'(0)$；坐标下的矩阵是雅可比矩阵（`jacobian#def-jacobian-matrix`）。`thm-differential-chain` 链式法则 $\dd(G\circ F)_p=\dd G_{F(p)}\circ\dd F_p$。
  8. `def-tangent-bundle` 切丛：全体 $(p,v)$ 的集合 $TM$，坐标 $(x^i,v^i)$，它自己是 $2n$ 维流形（换算光滑，一句话说清，不细证）。为什么要名字：摆的状态要位置和速度两样；`geodesics-on-manifolds` 的初值就是它的一个点。
- **例题**：例 1 雷达跟踪：飞机在直角坐标和极坐标下的速度分量，换算并验证 $v(f)$（$f$ 是信号强度）两边一样。例 2 挖掘机：动臂长 $\ell_1$、斗杆长 $\ell_2$，两个关节角到铲斗位置的映射，求切映射；斗杆伸直时秩降为 1，铲斗沿臂的方向一时动不了，要靠弯一点才行。
- **图**：`linear-map-2d`，`matrix` 取例 2 在某个姿态的雅可比矩阵，`show` 打开网格和单位正方形；另一张 SVG：两张坐标卡里同一个切向量的两支箭。
- **术语**：进表 `tangent-vector` 切向量 tangent vector（流形上的；多变量微积分已有同名的一条，按意思选 id）、`tangent-space` 切空间 tangent space、`coordinate-basis` 坐标基 coordinate basis、`differential-of-map` 切映射 differential、`tangent-bundle` 切丛 tangent bundle。
- **题目草案**：
  - p1 简单 ◆：雷达屏幕上飞机在 $r=2$（十千米）、$\theta=90^\circ$ 处，距离每分钟增加 $3$、方位角每分钟增加 $2$（编的，弧度）。直角坐标下的速度 $(-4,3)$。（核稿：和例 1 同一个算式、同一个情境，换题见 9.2 第 1 条。）
  - p2 简单（多选，D E）：$\R^2$ 上过原点，哪些把函数变成数的规则是原点处的切向量：$f(0)$、$\bigl(f_x(0)\bigr)^2$、$f_{xx}(0)$、$f_x(0)-3f_y(0)$、$f(t,2t^2+t)$ 在 $t=0$ 的导数。
  - p3 中等 ◆：车道线 $y=mx+b$ 此刻 $m=2$、$b=-3$，每秒 $m'=0.4$、$b'=0.2$。同一个速度在 $(n,c)$ 卡里是 $(-0.1,-0.4)$。
  - p4 中等 ◆：车载相机把空间点 $(X,Y,Z)$ 拍到 $\bigl(\frac XZ,\frac YZ\bigr)$。路牌在 $(2,1,4)$ m，相对车的速度是 $(1,0,-2)$ m/s，像点的速度 $(0.5,\ 0.125)$（每秒）。
  - p5 难：证 `thm-tangent-space`（两条曲线的速度之和仍是某条曲线的速度；和坐标卡无关）和链式法则。
  - p6 难：证 `thm-leibniz`。
  - p7 思考 ◆：平原上两个气象站的风能直接相减。北京和伦敦的风矢量为什么不能？搬到同一点再减，要多知道什么？（题干写成已知：贴着地面不左右拧地搬一支箭，走的路不同，到头来方向可以不同，见 `covariant-derivative`；那一节不在链上，不能要求读者自己推。）
  - p8 思考 ◆：摆的位置是圆周，状态是 $TS^1$。只记角度为什么不够预报下一刻？$TS^1$ 像什么曲面（圆柱面）？角度在 $359^\circ$ 和 $0^\circ$ 之间跳时，速度跳不跳，为什么？
- **误区候选**：「不同点的切向量可以相加」；「$\partial_x$ 只由函数 $x$ 决定」；「速度为零的曲线没有切向量」（有，是零向量）。
- **留给后面**：向量场、李括号归 `vector-fields-flows`；切向量的长度归 `riemannian-metrics`，这一节不说「大小」。
- **篇幅风险**：低到中。

### 3.4 `cotangent-spaces` 余切空间与 1 形式（第 19 层，约 68 分钟）

- **要回答的问题**：天气图上，垂直于等压线画一支箭，指向气压升得最快的方向。把这张图横向拉宽一倍，再画一支垂直的箭，它指的地方变了。哪一支对？图上有没有什么东西，拉宽以后还是老样子？（有：沿某个走法穿过几条等压线。）
- **讲解主线**：
  1. 先例子：等压线图上，走一步穿过几条线，这是对位移线性的函数，不用量垂直、不用长度。箭头要用垂直，垂直要用长度。
  2. `def-cotangent-space` $T_p^*M$ 是 $T_pM$ 的对偶空间（`dual-space#def-dual-space`），元素叫余切向量，也叫余向量。`def-one-form` 1 形式：每点给一个余切向量，坐标分量光滑。
  3. `def-df` 函数的微分 $\dd f_p(v)=v(f)$。说清和多变量微积分全微分（`differentiability#def-total-differential`）的关系：那里的 $\dd x$ 是小增量，这里 $\dd x$ 是取出第一个分量的函数，算式一模一样。
  4. `thm-dual-basis` $\dd x^i(\partial_j)=\delta^i_j$，$\dd x^1,\dots,\dd x^n$ 是坐标基的对偶基，$\dd f=\sum_i\partial_if\,\dd x^i$，$\omega=\sum_i\omega_i\dd x^i$，$\omega_i=\omega(\partial_i)$。引 `dual-space#thm-dual-basis`。
  5. `thm-covector-change` $\bar\omega_a=\sum_i\pdv{x^i}{\bar x^a}\omega_i$，和切向量正好反着变，配起来 $\sum\omega_iv^i$ 不变。引 `dual-space#thm-dual-change`，接住 `dual-space` p7（`:113` 链到这里）。
  6. `def-pullback-form` 光滑映射 $F:M\to N$ 把 $N$ 上的 1 形式拉回：$(F^*\omega)_p(v)=\omega_{F(p)}(\dd F_p v)$；`thm-pullback-df` $F^*(\dd f)=\dd(f\circ F)$。算法：把 $y^a=y^a(x)$ 代进去再求全微分。为什么是拉回不是推前：切向量随映射走，函数和 1 形式逆着映射走；不可逆的 $F$ 推不了向量场。
  7. `thm-exact-necessary` 必要条件：$\omega=\dd f$ 则 $\partial_i\omega_j=\partial_j\omega_i$（施瓦茨定理）。反过来何时成立归 `exterior-derivative`。
  8. 梯度和微分：$\dd f$ 不用度规，梯度要用度规，等 `riemannian-metrics` 再说。这里只回答开头：两支箭各自按图上的长度画，谁也没画错，是「垂直」变了。
- **例题**：例 1 天气图：给出气压 $P$ 和两张图的坐标，算气压的微分 $\dd P$ 在两张图里的分量（气压写 $P$，避开点 $p$），再算沿同一条航线走一段的 $\dd P(v)$，相同；两张图上垂直的箭落回真实地面是两个方向。例 2 气体推活塞做功 $\omega=p\,\dd V$：1 摩尔理想气体，用 $(T,p)$ 作坐标写出来是 $R\,\dd T-\frac{RT}p\dd p$，用必要条件说明它不是任何状态函数的微分，所以没有「气体里存着多少功」这回事。
- **图**：SVG：同一片等压线，原图和横向拉宽的图并排，一段位移穿过的线数一样，垂直箭头不一样。
- **术语**：进表 `cotangent-space` 余切空间 cotangent space、`one-form` 1 形式 one-form、`differential-of-function` 函数的微分 differential of a function、`pullback` 拉回 pullback。余向量用线性代数的 `math.linear-algebra.covector`（链上，不标，括注英文）。
- **题目草案**：
  - p1 简单 ◆：山坡高度 $f=x^2y$（编的单位），在 $(1,2)$ 处以 $v=3\partial_x-\partial_y$ 走，高度的变化率 $\dd f(v)=11$。
  - p2 简单（多选，B C E）：哪些说法（或规则）给出 $p$ 点的余切向量。
  - p3 中等 ◆：北纬 $60^\circ$ 处，气压往北每 $1^\circ$ 纬度降 $3$ hPa，往东每 $1^\circ$ 经度降 $2$ hPa。飞机往东北飞，东、北两个方向各走了 $100$ km，气压约变了多少：$-6.30$ hPa（$1^\circ$ 纬度取 $111.19$ km）。
  - p4 中等 ◆：屏幕亮度 $Y=0.2126R+0.7152G+0.0722B$（线性光，标准系数）。改用 $s=R+G+B$、$r=\frac Rs$、$g=\frac Gs$ 作坐标，在 $(R,G,B)=(0.2,0.5,0.3)$ 处写出 $\dd Y$ 对 $\dd s$、$\dd r$、$\dd g$ 的系数：$(0.422,\ 0.140,\ 0.643)$。
  - p5 难：对偶基、分量变换、$F^*$ 和微分交换，写完整。
  - p6 难：流形上任两点能用分段光滑曲线连起来时，$\dd f=0$ 当且仅当 $f$ 是常数；$f$ 在 $p$ 取局部极值则 $\dd f_p=0$；「驻点」和坐标卡无关，「梯度的长短」却有关。
  - p7 思考 ◆：训练模型的梯度下降写成「新参数 = 旧参数 − $\eta$ × 偏导数」。一个参数的单位从克换成千克，更新后的模型还一样吗？这个式子把哪两种东西直接相减了？要补上什么才说得通？（答案指向度规，度规本身留给 `riemannian-metrics`。）
  - p8 思考 ◆：力做功是「位移变成一个数」。把力看成 1 形式、把位移看成切向量，和「力是一支箭」有什么不同？平时画成箭，用到了什么？
- **误区候选**：「$\dd x$ 是很小的数」；「$\dd f$ 就是梯度」；「1 形式都是某个函数的微分」。
- **留给后面**：1 形式沿曲线的积分归 `integration-on-manifolds`；$\dd\omega$ 归 `exterior-derivative`。
- **篇幅风险**：低。

### 3.5 `vector-fields-flows` 向量场的流与李括号（第 19 层，约 100 分钟）

- **要回答的问题**：汽车的轮子不能横着走。可把车停进前后都有车的空位，靠的正是让车横着挪。横的位移是从哪里来的？
- **讲解主线**：
  1. 先例子：平面上的流 $X=x\partial_x-y\partial_y$（一个方向拉长、一个方向压扁），解出积分曲线，再把 $t$ 秒后的位置写成映射。
  2. `def-vector-field` 向量场：每点给一个切向量，分量光滑；作用在函数上，$Xf$ 还是函数。写明和多变量微积分向量场的关系（那里是 $\R^3$ 上的分量场）。
  3. `def-flow` 积分曲线 $\gamma'(t)=X_{\gamma(t)}$；流 $\phi_t(p)$。`thm-flow` 存在唯一（引 `existence-uniqueness#thm-systems`）、局部有定义、对 $(t,p)$ 光滑（对初值的光滑依赖：这是定理，这里不证）、$\phi_s\circ\phi_t=\phi_{s+t}$（在两边都有定义处）。
  4. `def-complete-field` 完备：每条积分曲线都能走到任意时刻。反例 $x^2\partial_x$ 在有限时间跑到无穷远。紧致流形上的向量场都完备，只当旁白（紧致不在链上）。
  5. `def-lie-bracket` $[X,Y]f=X(Yf)-Y(Xf)$。`thm-bracket-formula` 二阶偏导数抵消，所以它又是向量场，分量 $[X,Y]^k=\sum_i\bigl(X^i\partial_iY^k-Y^i\partial_iX^k\bigr)$。性质：双线性、反对称、$[X,fY]=f[X,Y]+(Xf)Y$、雅可比恒等式。反例：单独 $X(Yf)$ 不是向量场（含二阶导数）。
  6. `thm-bracket-gap` 几何意义：沿 $X$ 走 $t$、沿 $Y$ 走 $t$、沿 $-X$ 走 $t$、沿 $-Y$ 走 $t$，在坐标里终点减起点是 $t^2[X,Y]_p+O(t^3)$。这句话定死了正负号，次序不能换。用 $X=\partial_x$、$Y=x\partial_y$ 验一遍（$+t^2\partial_y$）。完整见 p5。
  7. `thm-commuting-flows` $[X,Y]=0$ 当且仅当两个流局部可交换：每点附近，$s$、$t$ 足够小时 $\phi_s\circ\psi_t=\psi_t\circ\phi_s$（思路）；两个场都完备时对一切 $s$、$t$ 成立。别写成「在都有定义处可交换」：去掉原点的平面剪开、两份交叉粘起来（二叶覆盖），$\partial_x$、$\partial_y$ 的李括号是零，从 $(-1,-1)$ 先右 2 再上 2，和先上 2 再右 2，绕过原点的两侧，落在不同的叶上。`thm-coordinate-fields` 一点处线性无关、两两李括号为零的 $n$ 个向量场，附近有坐标使它们正是 $\partial_1,\dots,\partial_n$（思路：依次沿各流走，反函数定理）；反过来 $[\partial_i,\partial_j]=0$。这条是 `riemann-curvature` 证「曲率为零就是平的」要用的。
- **例题**：例 1 手机海图上的漂流：$X=-y\partial_x+x\partial_y-\frac12(x\partial_x+y\partial_y)$（转着往里收的旋涡，编的数），求流，验证 $\phi_s\circ\phi_t=\phi_{s+t}$。例 2 侧方停车：车的状态 $(x,y,\theta,\varphi)$（位置、车头朝向、前轮转角），前进场 $D=\cos\theta\,\partial_x+\sin\theta\,\partial_y+\frac{\tan\varphi}L\partial_\theta$，打方向盘场 $S=\partial_\varphi$。算 $W=[S,D]=\frac1{L\cos^2\varphi}\partial_\theta$（原地转车头），$\varphi=0$ 处 $[W,D]=\frac1L(-\sin\theta\,\partial_x+\cos\theta\,\partial_y)$，正是横着挪。写明这是轮子不打滑的理想模型。
- **图**：`vector-field-2d` 画例 1 的旋涡；SVG 画「$X$、$Y$、$-X$、$-Y$」四步的缺口。
- **术语**：进表 `vector-field` 向量场 vector field（流形上的）、`flow` 流 flow、`integral-curve` 积分曲线 integral curve、`lie-bracket` 李括号 Lie bracket。只加锚点：完备。
- **题目草案**：
  - p1 简单：$X=x\partial_x-2y\partial_y$ 的流把 $(1,4)$ 在 $t=\ln2$ 时带到 $(2,1)$。
  - p2 简单：$X=y\partial_x$、$Y=x\partial_y$，$[X,Y]$ 在 $(2,3)$ 处的分量 $(-2,3)$。
  - p3 中等 ◆：水下滑翔机所在的海流往东，高度 $z$（米，从起点量，往上为正）处流速 $0.2+0.003z$ m/s。题干写明「上升途中的漂移不计」，不写就有第二个答案。先漂 1 小时再上升 $50$ 米，和先上升 $50$ 米再漂 1 小时，终点东西向差多少米：$540$。再问它和 $[\partial_z,u(z)\partial_x]$ 的关系放进解答。
  - p4 中等（多选，A C D）：哪几对向量场的流可交换：$\partial_x$ 与 $\partial_y$；$\partial_x$ 与 $x\partial_y$；$x\partial_x+y\partial_y$ 与 $-y\partial_x+x\partial_y$；$x\partial_x$ 与 $y\partial_y$；$-y\partial_x+x\partial_y$ 与 $\partial_x$。（核稿：第二项就是讲解第 6 条的例子，p1 也只是讲解第 1 条换数，换法见 9.2 第 1 条。）
  - p5 难：坐标公式、雅可比恒等式、`thm-bracket-gap` 的 $t^2$ 项。
  - p6 难 ◆：手机绕过原点的轴转。$L_x=y\partial_z-z\partial_y$、$L_y=z\partial_x-x\partial_z$、$L_z=x\partial_y-y\partial_x$，证 $[L_x,L_y]=-L_z$ 及轮换。拿手机绕 $x$ 轴转 $10^\circ$、绕 $y$ 轴转 $10^\circ$、再依次倒着转回去，它剩下多大的转动？和公式给的 $1.745^\circ$ 比（矩阵算出 $1.741^\circ$），朝哪边。旋转矩阵的转角 $\cos\alpha=\frac{\operatorname{tr}M-1}2$ 不在链上，写进题干当已知。
  - p7 思考 ◆：停车：例 2 的横挪要用几次「前进、打轮」的来回？空位越窄，来回次数怎样涨？为什么现在有的车让后轮也转？只要求量级（一次来回横挪约 $t^3$ 量级）。
  - p8 思考 ◆：泰勒（G. I. Taylor）20 世纪 60 年代的教学影片里，两个圆筒间的甘油中滴一滴染料，转几圈搅匀，再倒着转同样多圈，染料又聚回一滴。和 $\phi_{-t}\circ\phi_t=\mathrm{id}$ 是什么关系？换成水为什么不行（惯性使速度场不再由此刻的筒壁转速决定）？分子扩散在哪里留下痕迹？
- **误区候选**：「$[X,Y]=X\,Y$ 分量相乘再相减」；「沿 $X$ 走再沿 $Y$ 走，回不到原点就是李括号不为零」（要走满四步）；「向量场的流总能走到任意时刻」。
- **留给后面**：$\mathcal L_XY=[X,Y]$ 归 `lie-derivative`；诺特定理、泊松括号只当旁白。
- **篇幅风险**：中。超了先压例 1。

### 3.6 `tensor-fields` 张量场与指标记号（第 20 层，约 98 分钟）

- **要回答的问题**：把球面地图画在纸上，在每一点画一个真实半径 1 千米的小圆，图上变成大大小小、扁度不同的椭圆。描述一个椭圆要三个数，换一种投影三个数全变。这三个数说的到底是地图，还是地面？
- **讲解主线**：
  1. 先曲面：第一基本形式 $\mathrm I(\vb w_1,\vb w_2)$ 是吃两个切向量、对每个都线性的函数；`first-fundamental-form` p5 证过换参数时 $\hat M=J^{\mathsf T}MJ$。
  2. `def-summation` 爱因斯坦求和约定：同一项里一上一下重复的指标表示从 $1$ 到 $n$ 求和。注明狭义相对论 `four-vectors#def-summation-convention` 是同一个约定，那里范围是 0 到 3，希腊字母；本领域拉丁字母管全部坐标，读相对论时那里的拉丁字母只管空间（对照放第 4.3 节）。合法、不合法的写法各举三个。
  3. `def-tensor` $(r,s)$ 型张量：$p$ 处的多重线性函数 $T:(T_p^*M)^r\times(T_pM)^s\to\R$；张量场是分量光滑的一族。分量 $T^{i_1\cdots i_r}{}_{j_1\cdots j_s}=T(\dd x^{i_1},\dots,\partial_{j_s})$。例子：函数 $(0,0)$、向量 $(1,0)$（把 $v$ 看成 $\omega\mapsto\omega(v)$，`dual-space` p8）、1 形式 $(0,1)$、线性算子 $(1,1)$。
  4. 接 `tensor-product`：那里张量是 $V\otimes W$ 的元素，两种说法由 `tensor-product#thm-universal` 对上：$V\times W$ 上的双线性函数就是 $V\otimes W$ 上的线性函数；有限维时 $(V^*)^*$ 和 $V$ 自然同构。写一段讲清，不重证。
  5. `thm-tensor-change` 变换规则：上标乘 $\pdv{\bar x}{x}$，下标乘 $\pdv{x}{\bar x}$，各一次。`thm-tensor-by-components` 反过来：每张坐标卡给一组数，两两按这条规则对上，就恰好是一个张量场的分量。所以数学书和物理书的定义是一回事。推论：一个张量等式在一张卡里成立，就在所有卡里成立；某点全部分量为零和坐标无关。
  6. 反例：$\partial_jv^i$ 不是张量（多出二阶偏导数一项），$\partial_i\omega_j$ 也不是，可 $\partial_i\omega_j-\partial_j\omega_i$ 是（p6）。每组坐标都写 $\mathrm{diag}(1,0)$ 的那组数不是（`tensor-product` p7）。
  7. 运算：张量积、`def-contraction` 缩并（一个上标和一个下标配对求和，和坐标无关；两个下标直接求和不行，要有度规）、对称、反对称、$\delta^i_j$。
  8. `thm-tensoriality` 张量判别法：把 $s$ 个向量场变成函数（或向量场）、对每个都可加、并且 $T(\dots,fX,\dots)=fT(\dots,X,\dots)$ 的映射，恰好来自一个张量场，$p$ 点的值只看各向量场在 $p$ 点的值。证明思路完整见 p6。反例：$(X,Y)\mapsto[X,Y]$ 不满足，不是张量。`riemann-curvature` 靠这条。
  9. `def-pullback-tensor` $(0,s)$ 型张量的拉回。
- **例题**：例 1 平面的 $g_{ij}=\delta_{ij}$ 用变换规则换到极坐标，得 $\mathrm{diag}(1,\rho^2)$，和 `first-fundamental-form` 对上；再把蒂索指线说成 $g_{ij}v^iv^j=1$ 在图上的样子：椭圆随图变，张量是同一个。例 2 木头导热：热流 $q^i=-k^{ij}\partial_jT$，顺纹、横纹的热导率取 $0.35$、$0.15\ \mathrm{W/(m\,K)}$（典型量级），木纹和 $x$ 轴成 $30^\circ$，求 $k^{ij}$（$k^{xx}=0.30$，$k^{xy}=0.0866$），温度只沿 $x$ 变时热流偏开 $16.1^\circ$。写明这里只在直角坐标间转动，上下标不用分。
- **图**：SVG：同一片球面的两种投影，各画一排指线椭圆。
- **术语**：进表 `tensor-field` 张量场 tensor field、`summation-convention` 爱因斯坦求和约定 Einstein summation convention、`contraction` 缩并 contraction、`tissot-indicatrix` 蒂索指线（只这一节用，只加锚点，不进表）。
- **题目草案**：
  - p1 简单 ◆：北纬 $60^\circ$，以（纬度，经度）的弧度为坐标，$g=a^2\,\mathrm{diag}(1,\frac14)$。两架飞机的速度分量是 $(1,2)$、$(1,-2)$。经纬度方格纸上两箭成 $126.87^\circ$，地面上成几度：$90$。
  - p2 简单（多选，B D E）：哪些指标式合法。
  - p3 中等 ◆：弥散张量成像：神经纤维束里水沿纤维扩散快。$D$ 沿纤维 $1.7$、横向 $0.3$（$10^{-3}\,\mathrm{mm^2/s}$），纤维在 $xy$ 平面里和 $x$ 轴成 $30^\circ$。求 $D^{xx}$、$D^{xy}$ 和三个对角元的平均：$1.35$、$0.606$、$0.767$。（核稿：和例 2 同一个算式、同一个 $30^\circ$，换题见 9.2 第 1 条。）
  - p4 中等（exact 三元组）：4 维时，对称的 $T_{ij}$、反对称的 $T_{ij}$、全反对称的 $T_{ijk}$ 各有几个独立分量：$10,6,4$。
  - p5 难：`thm-tensor-change`、`thm-tensor-by-components`、缩并和坐标无关。
  - p6 难：`thm-tensoriality` 的证明；$\partial_i\omega_j$ 的变换式多出一项、反对称以后抵消。
  - p7 思考 ◆：两个病人的弥散张量图要取平均。直接把两幅图的 $D^{xx}$ 平均，什么时候没有意义？头歪了一点怎么办？哪些量（对角元之和、最大的特征值）不用对齐就能平均？
  - p8 思考 ◆：1901 年里奇（Gregorio Ricci-Curbastro）和列维-奇维塔（Tullio Levi-Civita）发表长文，讲「绝对微分学」，十几年后爱因斯坦用它写引力。为什么要求物理定律写成张量等式？「在某一张坐标卡里某个量是零」和「某个张量是零」，哪一个能当定律？举一个前者骗人的例子（匀速直线运动的坐标二阶导数，直角坐标里全是零，极坐标里不是；`christoffel-symbols` 不在链上，当场算）。
- **误区候选**：「张量就是矩阵」；「带指标的都是张量」；「$T_{ii}$ 求和和坐标无关」。
- **留给后面**：升降指标归 `riemannian-metrics`；$\Gamma$ 不是张量归 `levi-civita-connection`；反对称的归 `differential-forms`。
- **篇幅风险**：中。

### 3.7 `differential-forms` 微分形式与外积（第 21 层，约 90 分钟）

- **要回答的问题**：两片屋顶，一片平铺，一片陡得多、面积也大得多，盖住同样大的一块地。竖直下雨时，哪一片接的雨多？（一样多。）「每秒穿过这一片的水」只看它张成的平行四边形在地上的投影，而且把两条边对调要变号。什么样的数学对象正好干这件事？
- **讲解主线**：
  1. 先例子：两个向量张成平行四边形，竖直的雨穿过它的量是 $v^1w^2-v^2w^1$ 乘雨强，交换 $v$、$w$ 变号。引 `determinant#def-signed-area`。
  2. `def-k-form` $k$ 形式：交错的 $(0,k)$ 型张量场（交换两个变元变号）。$0$ 形式是函数。
  3. `def-wedge` 外积。先对 1 形式：$(\alpha\wedge\beta)(v,w)=\alpha(v)\beta(w)-\alpha(w)\beta(v)$；一般 $k$ 个 1 形式：$(\alpha^1\wedge\dots\wedge\alpha^k)(v_1,\dots,v_k)=\det\bigl(\alpha^i(v_j)\bigr)$；再按线性扩到任意形式。为什么不带 ½：这样 $\dd x\wedge\dd y$ 在单位正方形上是 $1$，积分不用补系数。注明有的书定义里除以 $k!$。
  4. `thm-wedge-basis` $\dd x^{i_1}\wedge\dots\wedge\dd x^{i_k}$（$i_1<\dots<i_k$）是基，维数 $\binom nk$；$k>n$ 时全是零。$\omega=\frac1{k!}\omega_{i_1\cdots i_k}\dd x^{i_1}\wedge\dots$ 的 $\frac1{k!}$ 从哪来，拿 2 形式写开一次。
  5. `thm-wedge-laws` 结合律、$\alpha\wedge\beta=(-1)^{kl}\beta\wedge\alpha$、$\dd x\wedge\dd x=0$。易错：$k$ 是偶数时 $\omega\wedge\omega$ 不一定是零。
  6. `thm-area-form` $\dd x\wedge\dd y$ 是有向面积元；坐标变换时 $\dd\bar x^1\wedge\dots\wedge\dd\bar x^n=\det\Bigl(\pdv{\bar x}{x}\Bigr)\dd x^1\wedge\dots\wedge\dd x^n$，换元公式（`change-of-variables#thm-change-of-variables`）的雅可比行列式自己冒出来，只差绝对值；绝对值和定向的事归 `integration-on-manifolds`。
  7. `thm-dictionary` $\R^3$ 的对照表：$\vb F$ ↔ 1 形式 $P\dd x+Q\dd y+R\dd z$（吃位移，出功）、2 形式 $P\dd y\wedge\dd z+Q\dd z\wedge\dd x+R\dd x\wedge\dd y$（吃平行四边形，出通量，等于混合积 $\vb F\cdot(\vb v\times\vb w)$）、函数 ↔ 3 形式。两个 1 形式的外积对应叉积，1 形式和 2 形式的外积对应点积。为什么叉积只有三维才有：$\binom n2=n$ 只在 $n=3$（$n=0$ 不算）。
  8. `def-interior-product` 内乘 $\iota_X\omega=\omega(X,\cdot,\dots)$；拉回保持外积 $F^*(\alpha\wedge\beta)=F^*\alpha\wedge F^*\beta$。
- **例题**：例 1 屋顶：雨强 $q$（每平方米每秒的升数），屋面两条边 $\vb v$、$\vb w$，求每秒接的水，验证只看投影；风把雨吹斜后再算。例 2 球坐标：由 $\dd x\wedge\dd y=\rho\,\dd\rho\wedge\dd\varphi$（柱坐标）接着算出 $\dd x\wedge\dd y\wedge\dd z=r^2\sin\theta\,\dd r\wedge\dd\theta\wedge\dd\varphi$，不展开三阶行列式。
- **图**：SVG：平行四边形和它在三个坐标面上的投影，三个有向面积各标正负。
- **术语**：进表 `differential-form` 微分形式 differential form、`wedge-product` 外积 wedge product（线性代数的「叉积」有的书也叫外积，写一句提醒）、`interior-product` 内乘 interior product。
- **题目草案**：
  - p1 简单：$\omega=\dd x\wedge\dd y+3\,\dd y\wedge\dd z$，$v=(1,0,2)$，$w=(3,1,1)$，$\omega(v,w)=-5$。
  - p2 简单：$(\dd x+2\dd y)\wedge(\dd x\wedge\dd z-\dd y\wedge\dd z)=c\,\dd x\wedge\dd y\wedge\dd z$，$c=-3$。
  - p3 中等 ◆：帆板的帆近似平行四边形，两边 $(2,0,1)$、$(0,1,3)$（米），风 $(3,4,0)$ m/s。每秒穿过帆所在平面片的空气 $27\,\mathrm{m^3}$（绝对值），正负号说明风从哪一面来。设想帆不挡风，只问穿过这一片的量。（核稿：和例 1 风把雨吹斜以后是同一个算式，换题见 9.2 第 1 条。）
  - p4 中等（多选，B E）◆：等面积地图要求 $\dd x\wedge\dd y$ 拉回到球面是常数乘 $\cos\lambda\,\dd\varphi\wedge\dd\lambda$。给五种投影公式选：$(\varphi,\lambda)$、$(\varphi\cos\lambda,\ \lambda)$、$\bigl(\varphi,\ \ln\tan(\frac\pi4+\frac\lambda2)\bigr)$、$\bigl(\varphi,\ \tan\lambda\bigr)$、$\bigl(\frac\varphi{\sqrt2},\ \sqrt2\sin\lambda\bigr)$。
  - p5 难：结合律、反交换律、行列式公式三者对上。
  - p6 难：$\R^4$ 上常系数的 2 形式（也就是只看一点处）能写成一个 $\alpha\wedge\beta$，当且仅当 $\omega\wedge\omega=0$。题干写明「常系数」：对整片区域上的 2 形式，逐点写得成不等于有一对处处光滑的 $\alpha$、$\beta$。旁白：电磁场的 $\vb E\cdot\vb B$（规矩 C）。
  - p7 思考 ◆：格拉斯曼（Hermann Grassmann）1844 年的《扩张论》想在任意维里做「两条线段相乘得面积」。为什么结果不能是一个向量？四维里绕一个平面转，为什么不能说「绕一根轴」？
  - p8 思考 ◆：游戏引擎里模型被横向压扁一半，顶点的位置乘 $A$，法线也乘 $A$ 就歪了，要乘 $A^{-1}$ 的转置。拿 2 形式（或 1 形式）说清法线为什么不跟着位移那样变。
- **误区候选**：「$\omega\wedge\omega$ 总是零」；「$\dd x\wedge\dd y$ 和 $\dd x\,\dd y$ 是一回事」（后一个没有方向）；「2 形式都能写成两个 1 形式的外积」。
- **留给后面**：求导归 `exterior-derivative`；积分归 `integration-on-manifolds`。
- **篇幅风险**：低到中。

### 3.8 `riemannian-metrics` 黎曼度量（第 21 层，约 108 分钟）

- **要回答的问题**：屏幕上两对颜色，红绿蓝三个数的差一模一样，一对看得出不同，另一对看不出。颜色之间的「距离」该怎样量，才和眼睛一致？（麦克亚当 1942 年量出：刚好分辨不出的颜色围成椭圆，大小、朝向处处不同。）
- **讲解主线**：
  1. 先曲面：第一基本形式就是每个切平面上一个内积。颜色的椭圆 $g_{ij}v^iv^j=1$ 也是每点一个内积，却没有「放在空间里的曲面」。
  2. `def-riemannian-metric` 黎曼度量（度规）：对称、正定的 $(0,2)$ 型张量场 $g$；$\dd s^2=g_{ij}\dd x^i\dd x^j$，$g_{ij}=g(\partial_i,\partial_j)$，逆矩阵 $g^{ij}$（和 `christoffel-symbols` 的记号一样，那一节不在链上，当场定义）。提醒：拓扑的「度量」（`metric-spaces`）是两点的距离，这里是切向量的内积，下面第 7 条把两者接上；正文说「度规」时指这个。每个流形上都有黎曼度量，这里不证（紧致时用单位分解，见 `integration-on-manifolds`）。
  3. `thm-length-angle` 长度 $\int\sqrt{g(\gamma',\gamma')}\,\dd t$ 和参数无关；夹角。曲面上就是 `first-fundamental-form#thm-length-angle-area`。
  4. `def-pseudo-metric` 不定度规（伪黎曼度量）：把「正定」放宽成「非退化」，$\det(g_{ij})\ne0$。`def-signature` 号差 $(p,q)$：由惯性定理（`quadratic-forms#thm-inertia`）每点有正负项数，由非退化和连续性在一条道路上不变。号差 $(1,n-1)$ 或 $(n-1,1)$ 的叫洛伦兹度规（Lorentzian metric）。主例子：$\R^2$ 上 $\dd t^2-\dd x^2$，取光速为 1；狭义相对论 `four-vectors#def-minkowski-metric` 用的就是 $(+,-,-,-)$，本领域举例跟着它。向量按 $g(v,v)$ 的正、负、零分三类。
  5. `thm-orthonormal-frame` 一点处可换线性坐标使 $g_{ij}=\pm\delta_{ij}$（正定时全 $+$）。证明：惯性定理。写明这只管一点，邻近的点一般做不到。
  6. `def-raise-lower` 升降指标：$v_i=g_{ij}v^j$，$\omega^i=g^{ij}\omega_j$；梯度 $(\nabla f)^i=g^{ij}\partial_jf$，即 $g(\nabla f,v)=\dd f(v)$。正定时梯度指向上升最快的方向；不定时不是（$g(\nabla f,\nabla f)$ 可以是负的）。兑现 `cotangent-spaces` 的「梯度要用度规」。
  7. `thm-metric-distance` 正定、流形连通（任两点有分段光滑曲线相连）时，$d(p,q)=\inf$ 长度 是 `metric-spaces` 意义下的度量，给出的拓扑就是原来的拓扑。难在 $d(p,q)=0$ 推出 $p=q$，见 p5。兑现 `first-fundamental-form` 旁白「这里不证」。不定度规没有这回事：任两点常能用长度为零的折线连起来（$\R^2$ 上 $\dd t^2-\dd x^2$，沿 $45^\circ$ 来回走）。
  8. `thm-volume-element` $\sqrt{\lvert g\rvert}\,\dd x^1\cdots\dd x^n$ 在换坐标时不变（由 $\bar g=J^{\mathsf T}gJ$ 和换元公式），叫体积元；二维就是 $\sqrt{EG-F^2}\,\dd u\,\dd v$。
  9. `def-isometry` 等距：微分同胚且 $F^*\bar g=g$。和 `first-fundamental-form#def-local-isometry`（保持曲线长度的一一对应）的关系：可导时是一回事，不要求可导的版本这里不证（接 `theorema-egregium:37`）。
- **例题**：例 1 双曲半平面：$y>0$，$\dd s^2=\frac{\dd x^2+\dd y^2}{y^2}$。竖直线段从 $y=1$ 到 $y=\varepsilon$ 长 $\ln\frac1\varepsilon$，走不到边；水平走同样的 $\Delta x$，越低越长；角度和看上去一样（等角，`first-fundamental-form#def-conformal`）。这张流形后面几节一直用。例 2 秤的读数服从正态分布，平均 $\mu$、标准差 $\sigma$。费希尔信息度量 $\dd s^2=\frac{\dd\mu^2+2\dd\sigma^2}{\sigma^2}$（当已知，由来写一句：两个分布越容易从读数里分开，距离越大）：同样差 1 克，精密秤上「很远」，粗秤上「很近」；换变量 $\mu=\sqrt2\,x$ 就是例 1 乘 $2$。正态分布、标准差都不在链上（概率论）：例 2 和 p3、p4 用白话说「读数围着 $\mu$ 散开，$\sigma$ 量散得多开」，加链接，按规矩 C 标；推理只用题面给出的度规。
- **图**：SVG：半平面上一排「等大」的小圆盘，越靠近边画得越小；旁边一条水平线段和一条绕上去的弧。
- **术语**：进表 `riemannian-metric` 黎曼度量 Riemannian metric（别名度规，metric tensor）、`pseudo-riemannian-metric` 伪黎曼度量 pseudo-Riemannian metric、`metric-signature` 号差 signature、`raising-lowering` 升降指标 raising and lowering indices、`isometry` 等距 isometry、`hyperbolic-half-plane` 双曲半平面 hyperbolic half-plane（四节以上用）。
- **题目草案**：
  - p1 简单 ◆：某处颜色坐标 $(x,y)$ 的度规是 $g_{11}=4\times10^5$、$g_{12}=-10^5$、$g_{22}=10^5$（编的，长度 1 表示刚好分得出）。颜色差 $(0.002,0.001)$ 和 $(0.001,0.002)$ 的长度：$1.140$、$0.632$。一对分得出，一对分不出。
  - p2 简单（多选，A C D）：哪些在所给区域上是号差为一正一负的不定度规：$2\,\dd u\,\dd v$、$\dd x^2+\dd y^2$、$x^2\dd t^2-\dd x^2$（$x>0$）、$-3\dd x^2+4\dd x\,\dd y$、$(\dd x+\dd y)^2$。
  - p3 中等 ◆：两台秤平均读数相同，标准差是 $0.5$ 克和 $2$ 克。沿 $\mu$ 不变的线，费希尔距离 $\sqrt2\ln4=1.961$。标准差是 $5$ 克和 $20$ 克时呢？（一样，解答里点出。）
  - p4 中等 ◆：自然梯度：$f(\mu,\sigma)$ 的偏导数是 $(0.3,-0.4)$，$\sigma=2$，按例 2 的度规求 $\nabla f$ 的分量：$(1.2,\,-0.8)$。
  - p5 难：证 $d$ 是度量、拓扑相同。紧致不在链上，不能说「单位球面上取最小值」：在 $p$ 点先取 $g_{ij}(p)=\delta_{ij}$ 的坐标，由连续，小球里 $\lvert g_{ij}-\delta_{ij}\rvert\le\frac1{2n}$，所以 $\frac12\sum(v^i)^2\le g(v,v)\le\frac32\sum(v^i)^2$。流形要豪斯多夫，才有不在这张卡里的 $q$ 也离开 $p$ 一段正的距离（曲线总得穿出小球）。
  - p6 难：双曲半平面里，$(0,a)$ 到 $(0,b)$ 的曲线以竖直线段最短，只用 $\dd s\ge\frac{\lvert\dd y\rvert}y$；再证 $(x,y)\mapsto(kx,ky)$ 是等距。
  - p7 思考 ◆：颜色工业想找一套坐标，使「差多少」处处等于直线距离，1976 年起的 CIELAB 就是朝这个方向的近似。照 `first-fundamental-form` p7 的经验，什么量能告诉人们这做不做得到？（只要求说出「要有一个由度规算出、换坐标不变的量」，它是什么见 `riemann-curvature`。）
  - p8 思考：度规不定时，下面哪些还有意义：曲线的长度、两点的距离、夹角、体积元、升降指标、「最短」。各说理由，坏的举例子。
- **误区候选**：「$g_{ij}$ 不是单位矩阵，空间就是弯的」；「图上直的就是短的」；「不定度规下长度为零的向量就是零向量」。
- **留给后面**：测地线、曲率不提；「类时线最长」归 `geodesics-on-manifolds`。
- **篇幅风险**：中高。超了把第 9 条的比较压成一句，p7 的背景移进题干。

### 3.9 `exterior-derivative` 外微分（第 22 层，约 95 分钟）

- **要回答的问题**：梯度、旋度、散度在直角坐标、柱坐标、球坐标里有九条公式，长相各不相同。能不能只记一条规则，换什么坐标都照算，连「梯度的旋度是零」「旋度的散度是零」也变成同一句话？
- **讲解主线**：
  1. 先例子：$\omega=P\dd x+Q\dd y$，仿全微分逐个系数求微分再外积：$\dd P\wedge\dd x+\dd Q\wedge\dd y=(Q_x-P_y)\,\dd x\wedge\dd y$，格林公式的被积函数自己出来了。
  2. `def-exterior-derivative` 坐标式：$\dd(f\,\dd x^{i_1}\wedge\dots\wedge\dd x^{i_k})=\dd f\wedge\dd x^{i_1}\wedge\dots\wedge\dd x^{i_k}$，线性扩充。
  3. `thm-d-properties` 线性、$\dd(\alpha\wedge\beta)=\dd\alpha\wedge\beta+(-1)^k\alpha\wedge\dd\beta$、$\dd^2=0$（施瓦茨定理）、在函数上就是 $\dd f$；这四条定死了 $\dd$，所以和坐标无关。`thm-d-pullback` $F^*\dd\omega=\dd F^*\omega$。
  4. `thm-grad-curl-div` 用 `differential-forms#thm-dictionary` 对照：函数 → 1 形式是梯度，1 形式 → 2 形式是旋度，2 形式 → 3 形式是散度；$\curl\nabla f=\vb 0$、$\divg\curl\vb F=0$ 都是 $\dd^2=0$。接 `vector-identities#thm-two-zeros`。说清哪一步用了度规：$\dd$ 不用，对照表用。
  5. `thm-d-invariant` $\dd\omega(X,Y)=X\omega(Y)-Y\omega(X)-\omega([X,Y])$（不带 ½，和外积的约定配套）。
  6. `def-closed-exact` 闭形式 $\dd\omega=0$、恰当形式 $\omega=\dd\eta$；恰当必闭。
  7. `thm-poincare-lemma` 庞加莱引理：$\R^n$ 的星形开集（`potentials#def-star-shaped`）上，$k\ge1$ 的闭形式都恰当。证 $k=1$（中心取作原点）：$f(x)=\int_0^1\omega_i(tx)x^i\,\dd t$，正是 `potentials#thm-scalar-potential` 的构造取负号；$k=2$ 对应 `potentials` p5 的矢量势；一般的 $k$ 写出公式，见 p6。
  8. 反例只回指：去掉原点的平面上 $\frac{x\,\dd y-y\,\dd x}{x^2+y^2}$ 闭而不恰当（`conservative-fields` 例 2、`potentials` p7）；去掉原点的空间里 $\frac1{r^3}(x\,\dd y\wedge\dd z+\cdots)$ 也是（`potentials` p6）。一句旁白：闭形式里有多少不恰当，数的是洞，叫德拉姆上同调（de Rham cohomology），这里不讲。
  9. 旁白（规矩 C）：电磁场张量写成 $F=\frac12F_{\mu\nu}\dd x^\mu\wedge\dd x^\nu$，$F=\dd A$ 时 $\dd F=0$，就是无源的两个麦克斯韦方程（狭义相对论 `covariant-maxwell#thm-homogeneous`）。
- **例题**：例 1 只用 $\dd$ 算球坐标里的旋度：$\vb F$ 的物理分量 ↔ $F_r\dd r+rF_\theta\dd\theta+r\sin\theta F_\varphi\dd\varphi$，求 $\dd$，再翻译回来，得到 `curvilinear-coordinates#thm-curvilinear-curl`（那一节不在链上，只在末尾对一句）。例 2 气体的状态面：$\dd U=T\dd S-p\,\dd V$（当已知），两边再作 $\dd$，得 $\dd T\wedge\dd S=\dd p\wedge\dd V$：同一个循环在 $p$–$V$ 图和 $T$–$S$ 图上围出的有向面积相等；用 $(T,V)$ 作坐标读出 $\pdv pT\big\vert_V=\pdv SV\big\vert_T$。
- **图**：SVG：同一个循环在 $p$–$V$、$T$–$S$ 两张图上，形状不同、涂色面积相同（按比例画）。
- **术语**：进表 `exterior-derivative` 外微分 exterior derivative、`closed-form` 闭形式 closed form、`exact-form` 恰当形式 exact form、`poincare-lemma` 庞加莱引理 Poincaré lemma。
- **题目草案**：
  - p1 简单：$\omega=x^2y\,\dd x+xz\,\dd y+yz^2\,\dd z$，$\dd\omega$ 在 $(1,2,3)$ 处对 $\dd y\wedge\dd z$、$\dd z\wedge\dd x$、$\dd x\wedge\dd y$ 的系数：$(8,0,2)$。
  - p2 简单（多选，A B E）：哪些一定成立（$\dd^2=0$、恰当必闭、闭必恰当、$\omega\wedge\dd\omega=0$、闭形式外积闭形式仍闭之类；写稿时逐条过反例）。
  - p3 中等 ◆：橡皮筋的 $\dd U=T\dd S+f\,\dd L$，拉力 $f=bT\bigl(\frac L{L_0}-\frac{L_0^2}{L^2}\bigr)$，$b$ 是不随温度变的常数，$T=300$ K、$bT=3$ N、$L_0=0.1$ m。恒温慢慢拉到两倍长，它放出多少焦的热：$0.3$（用 $\dd T\wedge\dd S+\dd f\wedge\dd L=0$）。写明是理想橡胶。
  - p4 中等 ◆：塔里绕塔心盘旋而上的坡道（哥本哈根的圆塔就有一条，数是编的）：高度的变化由 $\omega=2\,\frac{x\,\dd y-y\,\dd x}{x^2+y^2}+\dd(xy)$ 给出（$2$ 的单位是米每弧度）。从 $(1,0)$ 逆时针绕塔心一圈再多四分之一圈到 $(0,1)$ 的正上方，升高 $5\pi=15.71$ 米。（原来写的是「绕山步道」：山坡上每个水平位置只有一个高度，绕一圈回到原地不会升高，和 $\omega$ 不恰当矛盾。）
  - p5 难：`thm-d-properties` 和唯一性、`thm-d-pullback`。
  - p6 难：庞加莱引理一般的 $k$（给出同伦算子的公式，验证 $\dd h+h\dd=\mathrm{id}$）。
  - p7 思考 ◆：埃舍尔 1960 年的石版画《上升与下降》画了一圈一直往上走的楼梯（想法来自彭罗斯父子 1958 年的文章）。每一小段看都合理。把「每一步升多少」写成绕圈的 1 形式，毛病出在哪？中间没有天井的一整块屋顶上，画得出这样的楼梯吗？
  - p8 思考 ◆：几种货币两两兑换，取汇率的对数，像不像图上的 1 形式？「绕一圈回来钱变多」对应什么？没有套利机会对应什么，为什么这时每种货币能标一个「价格」？（离散的类比，写明不是流形。）
- **误区候选**：「旋度的球坐标式要重新推」；「闭形式都恰当」。（原来还有一条「$\dd(\omega\wedge\omega)=0$」，删了：$\omega$ 是奇数次、或者维数不超过 4 时它是对的，要到 5 维的 2 形式才有反例，不适合当误区。）
- **留给后面**：$\int_M\dd\omega=\int_{\partial M}\omega$ 归 `stokes-on-manifolds`，这一节不说。
- **篇幅风险**：中。

### 3.10 `levi-civita-connection` 列维-奇维塔联络（第 22 层，约 100 分钟）

- **要回答的问题**：曲面上求切向量场的导数，办法是先在空间里求导，再投影回切平面。可颜色空间、全体直线的集合没有外面的空间，投影无从谈起。只给每点一个内积，「方向不变」还说得出来吗？说得出来的话，会不会有好几种说法？
- **讲解主线**：
  1. 先曲面：`covariant-derivative#thm-covariant-formula` 的坐标式只用到 $\Gamma^k_{ij}$，$\Gamma^k_{ij}$ 只用到 $g_{ij}$（`christoffel-symbols#thm-christoffel-formula`）。先把投影该有的性质列出来，再问只凭这些性质定不定得下来。
  2. `def-connection` 联络 $\nabla$：两个向量场给一个 $\nabla_XY$，对 $X$ 是 $C^\infty$ 线性的（$\nabla_{fX}Y=f\nabla_XY$），对 $Y$ 可加、满足 $\nabla_X(fY)=(Xf)Y+f\nabla_XY$。为什么两个位置要求不同：$X$ 只当方向用，$Y$ 要被求导。反例：$[X,Y]$ 对 $X$ 不是 $C^\infty$ 线性的，当不了联络。
  3. `thm-connection-coordinates` $\nabla_{\partial_i}\partial_j=\Gamma^k_{ij}\partial_k$（第一个下标是求导的方向），$(\nabla_XY)^k=X^i\bigl(\partial_iY^k+\Gamma^k_{ij}Y^j\bigr)$，记 $\nabla_iY^k=\partial_iY^k+\Gamma^k_{ij}Y^j$。换坐标时 $\Gamma$ 多出一项二阶偏导数（`christoffel-symbols` p6 证过二维，原样成立），所以 $\Gamma$ 不是张量，$\nabla_iY^k$ 却是。$\R^n$ 上取 $\Gamma=0$ 就是平常的方向导数。
  4. `def-parallel-manifold` 沿曲线的协变导数 $\frac{DY}{\dd t}$ 和平行移动：坐标式和曲面上逐字相同。存在唯一引 `first-order-systems#thm-linear-system-space`（线性方程组，整段都有解）。
  5. `def-torsion-free` 挠率 $T(X,Y)=\nabla_XY-\nabla_YX-[X,Y]$；无挠就是 $\Gamma^k_{ij}=\Gamma^k_{ji}$。`def-metric-compatible` 与度规相容：$X\,g(Y,Z)=g(\nabla_XY,Z)+g(Y,\nabla_XZ)$；等价于平行移动保持 $g$。
  6. `thm-levi-civita` 基本定理：设 $g$ 是黎曼度量或不定度规，恰有一个无挠、与 $g$ 相容的联络。**证全**：把相容写三遍、轮换相加减、用无挠换掉，得科斯居尔公式（Koszul formula）$2g(\nabla_XY,Z)=X g(Y,Z)+Y g(X,Z)-Z g(X,Y)+g([X,Y],Z)-g([X,Z],Y)-g([Y,Z],X)$，右边只含 $g$，所以至多一个；反过来用它定义，验证是联络（对 $Z$ 是 $C^\infty$ 线性用 `tensor-fields#thm-tensoriality`，$g$ 非退化才解得出 $\nabla_XY$）、无挠、相容。证明只用到非退化，没用正定，讲解里点出来。
  7. `thm-christoffel-general` 取坐标场，$[\partial_i,\partial_j]=0$，得 $\Gamma^k_{ij}=\frac12g^{kl}(\partial_ig_{jl}+\partial_jg_{il}-\partial_lg_{ij})$，和二维的式子一样。所以曲面上它就是投影得来的协变导数（投影也无挠、相容，由唯一）。
  8. $g\to-g$ 或 $g\to cg$（常数 $c\ne0$）时 $\Gamma$ 不变：$(+,-,-,-)$ 还是 $(-,+,+,+)$，协变导数、平行移动都一样。
- **例题**：例 1 双曲半平面的六个 $\Gamma$（$\Gamma^x_{xy}=\Gamma^y_{yy}=-\frac1y$、$\Gamma^y_{xx}=\frac1y$，其余为零），说出 $\partial_x$ 沿水平线走时朝哪边歪。例 2 罗盘给的平行：航海时说「一路朝东北」，等于规定正南、正东的单位向量场 $E_1$、$E_2$ 处处「平行」（去掉两极）。这也是一个联络，也与度规相容，可它有挠率：$T(E_1,E_2)=-[E_1,E_2]=\frac{\cot\theta}aE_2$。它的「直线」是恒向线（`first-fundamental-form#def-rhumb-line`），不是大圆。所以无挠这一条少不了。
- **图**：SVG：球面上沿一条纬线，罗盘平行的一排箭和列维-奇维塔平行的一排箭并排。
- **术语**：进表 `connection` 联络 connection、`levi-civita-connection` 列维-奇维塔联络、`torsion-tensor` 挠率张量 torsion tensor（曲线的「挠率」`torsion` 已进表，写一句是两回事）、`metric-compatible` 与度规相容（只加锚点）、`koszul-formula`（只加锚点）。「协变导数」「平行移动」「克里斯托费尔符号」沿用已有条目，简介写的是曲面，收尾时改宽（第 5 节）。
- **题目草案**：
  - p1 简单 ◆：测站用球坐标 $(r,\theta,\varphi)$ 跟踪一颗从旁飞掠的小行星，近似看成匀速直线运动，$\R^3$ 的度规是 $\mathrm{diag}(1,r^2,r^2\sin^2\theta)$。此刻 $r=2$、$\theta=\frac\pi6$、$\dot r=1$、$\dot\theta=0$、$\dot\varphi=3$（编的单位）。速度沿自己平行，求 $\ddot r$、$\ddot\theta$、$\ddot\varphi$：$4.5$、$3.897$、$-3$。小行星没有加速，三个读数却都在变快或变慢。（用到 $\Gamma^r_{\varphi\varphi}=-\frac12$、$\Gamma^\theta_{\varphi\varphi}=-\frac{\sqrt3}4$、$\Gamma^\varphi_{r\varphi}=\frac12$。）
  - p2 简单（多选，C D E）：联络、相容、无挠的判断。
  - p3 中等 ◆：2014 年的电影《星际穿越》画了一个虫洞。它的一种简化模型，过中心的一张截面上 $\dd s^2=\dd\rho^2+(\rho^2+b^2)\dd\varphi^2$，$\rho$ 取遍实数。$b=4$、$\rho=3$ 处 $\Gamma^\rho_{\varphi\varphi}$、$\Gamma^\varphi_{\rho\varphi}$：$-3$、$0.12$。解答里点出 $\rho=0$ 处一圈最短。
  - p4 中等：双曲半平面上沿 $y=3$ 从 $x=0$ 走到 $x=5$，把 $\partial_y$ 平行移动过去，终点的方向和 $\partial_y$ 差多少度、分量是多少：顺时针 $\frac53$ 弧度，即 $95.5^\circ$，分量 $(0.995,-0.096)$。
  - p5 难：科斯居尔公式定义的 $\nabla$ 满足联络的各条、无挠、相容，逐条写完整；再写出 $\Gamma$ 的变换式。
  - p6 难：两个联络之差是 $(1,2)$ 型张量；与 $g$ 相容、挠率给定的联络恰有一个（思路同基本定理）。
  - p7 思考 ◆：惯性导航的平台若一直指北，靠近北极时电机要转得飞快。实际的办法是放开指北，让平台只管水平、方位随它去，再由计算机记住它和正北差多少（游移方位，wander azimuth）。沿航线把正北当「不变的方向」，和平行移动差在哪？差的角由哪个 $\Gamma$ 算？北极上为什么一种办法坏掉、另一种没事？
  - p8 思考 ◆：1917 年列维-奇维塔在曲面放进欧氏空间的情形下讲平行移动，第二年外尔（Hermann Weyl）不要外面的空间，直接把联络当起点。照这一节的次序，哪些事不用度规就能说，哪些非要度规？
- **误区候选**：「$\Gamma$ 全是零的坐标存在，就说明 $\Gamma$ 是零张量」；「与度规相容就够定下联络」；「不定度规下基本定理要另证」。
- **留给后面**：$\nabla_i\omega_j$、$\nabla_kg_{ij}=0$ 的指标写法、散度归 `tensor-covariant-derivative`；转一圈差多少归 `riemann-curvature`。
- **篇幅风险**：中高。基本定理证全约占 12 分钟。超了把第 4 条的重复部分压成引用。

### 3.11 `integration-on-manifolds` 定向与流形上的积分（新节，第 22 层，约 92 分钟）

- **要回答的问题**：一年里全球降了多少水？雨量图画在一本地图册里，每页一块，页和页有重叠，每页的比例尺还处处不同。怎样加，才不重、不漏，也不因为换了一本地图册就算出另一个数？
- **讲解主线**：
  1. 先曲面：$\iint f\sqrt{EG-F^2}\,\dd u\,\dd v$ 换参数不变（`parametric-surfaces#thm-surface-area`）；放到一张卡里先把 $n$ 形式的积分定下来：$\int_U f\,\dd x^1\wedge\dots\wedge\dd x^n=\int f\,\dd x^1\cdots\dd x^n$，$f$ 的支集（不为零处的闭包）是 $U$ 里的紧致集。
  2. `thm-chart-integral` 换坐标：雅可比行列式为正时不变，为负时变号（`differential-forms#thm-area-form` 加 `change-of-variables`，后者带绝对值）。所以要先挑好一套互相差正行列式的卡。
  3. `def-orientation` 定向：一套盖住 $M$ 的坐标卡，换算的雅可比行列式处处为正；能取到就说 $M$ 可定向。`thm-surface-orientation` 接上旧说法：正则曲面可定向，当且仅当能连续地选单位法向量（`surface-integrals#def-oriented-surface`），证明一句：$\vb n$ 和 $(\vb v,\vb w)\mapsto\vb n\cdot(\vb v\times\vb w)$ 互相定。拓扑 `orientability#def-orientable`（不含莫比乌斯带）和它一致，这里不证，也不在链上，只当旁白。
  4. `def-partition-of-unity` 单位分解；`thm-partition-of-unity` $M$ 紧致时，对有限个坐标卡的覆盖总有光滑的单位分解。证明思路：每点取一个鼓包函数（bump function，由 $e^{-1/t}$ 做成，光滑性见 p5 或写「这里不证」），紧致取有限个（`compactness#def-compact`），除以总和。一般流形（要用第二可数）也有，这里不证。
  5. `def-form-integral` 定向流形上紧支集 $n$ 形式的积分 $\int_M\omega=\sum_a\int\rho_a\omega$；`thm-form-integral` 和图册、单位分解的取法都无关（全证，三行）。实际计算不用单位分解：挖掉「薄」的集合（几条曲线、几个点，体积为零），用一张大卡算，写成一条说明并给理由。
  6. `thm-volume-form` 处处不为零的 $n$ 形式存在当且仅当可定向（用单位分解拼）；定向流形上有黎曼度量时，在合乎定向的坐标卡里取 $\mathrm{vol}=\sqrt{\lvert g\rvert}\,\dd x^1\wedge\dots\wedge\dd x^n$（换到反向的卡要添负号），叫体积形式。函数的积分 $\int_Mf\sqrt{\lvert g\rvert}\,\dd x$ 取绝对值，不用定向：莫比乌斯带照样有面积，只是没有「总通量」。
  7. `thm-low-dim-forms` 低维对照：1 形式沿曲线的积分（拉回到参数区间）就是曲线积分（`line-integrals#def-line-integral`），2 形式在曲面上的积分就是通量（`surface-integrals#def-flux`）。$k$ 形式只能在 $k$ 维的东西上积分。
- **例题**：例 1 全球降水：用一张球极投影卡（挖去一个点）算 $\int_{S^2}\mathrm{vol}=4\pi a^2$，$\sqrt{\lvert g\rvert}=\frac{4a^4}{(a^2+u^2+v^2)^2}$（投影到赤道面），再按平均每年约 $1$ 米的降水算出约 $5\times10^5\,\mathrm{km}^3$；和用经纬度算的一致。例 2 全体直线的集合（`manifolds` 例 2）不能定向：两张卡重叠处 $\frac{\partial(n,c)}{\partial(m,b)}=\frac1{m^3}$，$m>0$ 和 $m<0$ 两片上一正一负，换哪一张卡的方向都治不好。可它有一个不随平移、转动变的「面积」$\lvert\dd\rho\,\dd\theta\rvert$，只是没有正负。
- **图**：SVG：两页有重叠的地图，各涂上单位分解的权重，重叠处两个权重相加是 1。
- **术语**：进表 `manifold-orientation` 定向 orientation、`orientable-manifold` 可定向 orientable（拓扑已有 `math.topology.orientable`，两个领域各自定义各标自己的）、`partition-of-unity` 单位分解 partition of unity、`volume-form` 体积形式 volume form。只加锚点：支集、鼓包函数。
- **题目草案**：
  - p1 简单 ◆：某气候模型里年降水只随纬度变：$P(\lambda)=0.3+1.2\cos^4\lambda$（米）。全球平均降水：$0.94$ 米。（各纬度直接平均得 $0.75$，错在哪写进解答。）
  - p2 简单（多选，B C D）：哪些可定向：莫比乌斯带、三维球面 $S^3$、$\R^3$ 里正则值的等值面、可定向流形的开子集、平面上全体直线的集合。（核稿：末一项例 2 说过了，换选项见 9.2 第 1 条。）
  - p3 中等 ◆：芯片是 $3\times4$ 的长方形（厘米），放在半径 $10$ 的圆盘里。随机的直线轨迹（在 $\lvert\dd\rho\,\dd\theta\rvert$ 下均匀）穿过圆盘，它也穿过芯片的概率：$\frac{14}{20\pi}=0.223$。关键：每个方向上长方形的影子宽 $3\lvert\cos\theta\rvert+4\lvert\sin\theta\rvert$。
  - p4 中等 ◆：设想空间是半径为 $a$ 的三维球面，$\dd s^2=a^2\bigl[\dd\chi^2+\sin^2\chi(\dd\theta^2+\sin^2\theta\,\dd\varphi^2)\bigr]$。离我们不超过 $\chi=\frac\pi3$ 的部分占总体积的几分之几：$\frac13-\frac{\sqrt3}{4\pi}=0.196$（$0.1955011$）。
  - p5 难：单位分解（紧致情形）证完整，$e^{-1/t}$ 光滑可以当已知。
  - p6 难：`thm-volume-form` 的等价；由此证 $S^n$ 可定向（用 $\iota_N\,\mathrm{vol}$）。
  - p7 思考 ◆：克罗夫顿（Morgan Crofton）1868 年的公式：平面上一条曲线的长度，等于和它相交的直线（按交点个数计）的「面积」的一半。怎样由此不量长度就估出一段海岸线、一条血管的长？长方形的 p3 是它的特例吗？
  - p8 思考：流量计说「每秒净流过 3 升」，要曲面有两面。在莫比乌斯带上哪些量说得出、哪些说不出：面积、质量、净流量、流量的绝对值？
- **误区候选**：「流形上函数的积分可以直接 $\int f\,\dd x\,\dd y$」（要 $\sqrt{\lvert g\rvert}$）；「不能定向就不能积分」。
- **留给后面**：边界、$\int\dd\omega$ 归 `stokes-on-manifolds`。
- **篇幅风险**：中。

### 3.12 `tensor-covariant-derivative` 张量的协变导数（新节，第 23 层，约 82 分钟）

- **要回答的问题**：设想北半球各处都刮每秒 2 米的南风（从南往北吹），处处一样大、一样朝北。空气会不会越挤越多？
- **讲解主线**：
  1. 先例子：经线往北靠拢，两条经线间的宽度 $\propto\cos\lambda$，风速不变，截面变窄，空气在堆积。$v^\lambda$ 是常数，「变化率」却不是零：要的是协变导数，不是偏导数。
  2. `def-covariant-derivative-tensor` 用「乘积法则加和缩并可交换」把 $\nabla$ 推到 1 形式、张量：$(\nabla_X\omega)(Y)=X(\omega(Y))-\omega(\nabla_XY)$，函数上 $\nabla_Xf=Xf$。
  3. `thm-tensor-derivative-formula` $\nabla_i\omega_j=\partial_i\omega_j-\Gamma^k_{ij}\omega_k$；每个上标加一项 $+\Gamma$，每个下标加一项 $-\Gamma$。写出 $(1,1)$、$(2,0)$、$(0,2)$ 三种，这是广义相对论天天用的。旁白：有的书把 $\partial_i$、$\nabla_i$ 写成下标前的逗号、分号，本站不用。
  4. `thm-metric-parallel` 与度规相容就是 $\nabla_kg_{ij}=0$，也有 $\nabla_kg^{ij}=0$；所以升降指标和 $\nabla$ 可交换。
  5. `thm-antisymmetric-derivative` 无挠时 $\nabla_i\omega_j-\nabla_j\omega_i=\partial_i\omega_j-\partial_j\omega_i$，$\Gamma$ 消掉。函数的二阶协变导数 $\nabla_i\nabla_jf=\partial_i\partial_jf-\Gamma^k_{ij}\partial_kf$ 对称；拉普拉斯算子 $\nabla^i\nabla_if$（不定度规下是波动算子，旁白）。
  6. `thm-divergence-formula` $\Gamma^i_{ij}=\partial_j\ln\sqrt{\lvert g\rvert}$，所以 $\nabla_iV^i=\frac1{\sqrt{\lvert g\rvert}}\partial_i\bigl(\sqrt{\lvert g\rvert}\,V^i\bigr)$。证明：$\partial_j\ln\lvert\det g\rvert=g^{ik}\partial_jg_{ik}$（行列式的导数，写一步）。球坐标、柱坐标的公式（`curvilinear-coordinates#thm-curvilinear-divergence`）全是它的特例，注意那里用的是单位向量上的分量。反对称张量 $\nabla_iF^{ij}=\frac1{\sqrt{\lvert g\rvert}}\partial_i(\sqrt{\lvert g\rvert}F^{ij})$ 同理，对称的 $T^{ij}$ 却多出一项。
  7. `thm-coordinates-at-point` 任一点 $p$ 附近可取坐标，使 $g_{ij}(p)=\pm\delta_{ij}$、$\partial_kg_{ij}(p)=0$，从而 $\Gamma^k_{ij}(p)=0$。证明初等：先平移使 $x(p)=0$，令 $\bar x^k=x^k+\frac12\Gamma^k_{ij}(p)x^ix^j$，再作线性换元。二阶导数一般消不掉，消不掉的就是曲率（归 `riemann-curvature`，这里只说「以后会看到」）。用法：张量等式只要在这种坐标的 $p$ 点验证。
- **例题**：例 1 开头的南风：$(\lambda,\varphi)$ 坐标，$v^\lambda=\frac va$，$\nabla_iV^i=-\frac{v\tan\lambda}a$，北纬 $60^\circ$、$v=2$ m/s 时是 $-5.44\times10^{-7}\,\mathrm s^{-1}$，每天约堆进来 $4.7\%$，实际大气靠上升流走掉。例 2 极坐标里算 $f=\rho$ 的 $\nabla_i\nabla_jf$：只有 $\psi\psi$ 分量 $\rho$ 不为零，拉普拉斯算子是 $\frac1\rho$；直角坐标直接算一遍对上。
- **图**：SVG：两条经线夹出的一条地面，几处等长的朝北箭头，标出宽度变窄。
- **术语**：进表 `tensor-covariant-derivative`（zh「张量的协变导数」）、`covariant-divergence` 散度（流形上）divergence、`laplace-beltrami`（只加锚点）。
- **题目草案**：
  - p1 简单：极坐标下 $\omega=\rho^2\dd\psi$，求 $\nabla_\rho\omega_\psi$ 和 $\nabla_\psi\omega_\rho$：$\rho$、$-\rho$，在 $\rho=3$ 处填 $(3,-3)$。
  - p2 简单（多选，A B D）：判断协变导数的坐标式和 $\nabla g=0$ 的推论。
  - p3 中等 ◆：大气环流的一个示意模型：高空往北的风速 $v=V\sin2\lambda$（$0\le\lambda\le\frac\pi2$）。散度在哪个纬度由正变负：$\sin^2\lambda=\frac13$，$35.26^\circ$。解答说：往南气流散开，往北气流堆积。写明是编的模型，不说「所以副热带就在那里」。
  - p4 中等 ◆：厚壁高压管，内半径 1、外半径 2（分米），内压 150 MPa。截面里平衡写成 $\nabla_iT^{ij}=0$，$T^{\rho\rho}=\sigma_\rho=50\bigl(1-\frac4{\rho^2}\bigr)$，$T^{\psi\psi}=\frac{\sigma_\psi}{\rho^2}$，$T^{\rho\psi}=0$，都只随 $\rho$ 变。求内壁处的周向应力 $\sigma_\psi$（MPa）：$250$，比内压还大。
  - p5 难：`thm-tensor-derivative-formula`、`thm-metric-parallel`、$\nabla$ 和缩并可交换。
  - p6 难：`thm-coordinates-at-point` 写完整，并用它重证第 5 条。
  - p7 思考 ◆：大气环流模型里，空气质量守恒写成 $\nabla_iJ^i=0$，动量守恒写成 $\nabla_iT^{ij}=0$（稳定、不计外力时）。前一条能推出「流进一块地区的质量等于流出的」，后一条为什么推不出「流进的动量等于流出的」？（两点的矢量不能相加。）地球绕轴的对称性救回了哪一个量？（只要求说出「绕轴的角动量」，一般的道理归 `lie-derivative`，提示里写明。）
  - p8 思考 ◆：城市测量用平面直角坐标，图上每千米和地面差几毫米到十几厘米。照高斯-克吕格投影，离中央经线 $100$ km 处长度约放大到 $1+\frac{x^2}{2a^2}$ 倍（$a$ 是地球半径），每千米差 $12.3$ cm。和 `thm-coordinates-at-point` 说的「一阶导数能消掉、二阶消不掉」是什么关系？为什么一座城市够用，一个省要分带？
- **误区候选**：「分量不变，协变导数就是零」；「$\nabla_i\nabla_jV^k=\nabla_j\nabla_iV^k$」（只对函数对；差的那一项归 `riemann-curvature`）。
- **留给后面**：$\nabla$ 不可交换的量归 `riemann-curvature`；基灵方程归 `lie-derivative`。
- **篇幅风险**：低到中。

### 3.13 `geodesics-on-manifolds` 流形上的测地线（第 23 层，约 108 分钟）

- **要回答的问题**：海啸在深海里每小时跑七百多千米，到浅海慢成几十千米。震中发出的波，最先到你家门口的那一股，走的是直线吗？
- **讲解主线**：
  1. 先例子：波速 $\sqrt{g_0h}$（浅水波，物理的结论当已知；$g_0$ 是重力加速度，不写 $g$，免得和度规撞）只随位置变，把「用了多少时间」当长度，$\dd\tau^2=\frac{\dd x^2+\dd y^2}{g_0h(x,y)}$ 就是一个黎曼度量，最快的路就是它的最短曲线。
  2. `def-geodesic-manifold` 测地线：速度沿自己平行 $\frac{D\gamma'}{\dd t}=0$。`thm-geodesic-equation-manifold` $\ddot x^k+\Gamma^k_{ij}\dot x^i\dot x^j=0$。`thm-geodesic-speed-manifold` $g(\gamma',\gamma')$ 沿测地线不变，任何号差都对；所以不定度规下，「为正、为负、为零」一路不变，测地线分三类。参数只能换成 $at+b$（仿射参数，affine parameter）。和曲面上的定义差一处：允许 $g(\gamma',\gamma')=0$，也允许速度为零（停在一点）。
  3. `thm-geodesic-ivp` 给定起点和初速度，恰有一条（`existence-uniqueness#thm-systems`），对初值光滑依赖（`vector-fields-flows#thm-flow`，看成切丛上的流）。
  4. `thm-energy-variation` 能量 $E=\frac12\int g(\gamma',\gamma')\,\dd t$ 的驻定曲线（两端固定）恰是测地线，任何号差都对。证明：对 $L=\frac12g_{ij}(x)\dot x^i\dot x^j$ 写欧拉-拉格朗日方程组（`several-functions#thm-el-system`），整理出来就是测地线方程。实用的算法：写出 $L$、写方程、读 $\Gamma$，比套公式快，例 1 就这样做。
  5. `thm-length-variation` 正定时，长度的驻定曲线（速度处处不为零）按弧长走就是测地线；长度和参数无关，所以 $\sqrt{L}$ 的方程定不出参数（`several-functions` p6 的现象）。不定时，在 $g(\gamma',\gamma')$ 不变号、不为零的曲线里同样成立；为零的测地线长度公式求不了导，只能用能量或平行来定义。
  6. `def-exponential-map` 指数映射 $\exp_p(v)$：以 $v$ 为初速度走到 $t=1$。`thm-normal-coordinates` 它在 $0$ 附近是微分同胚，由此得法坐标：过 $p$ 的测地线是 $x=vt$ 这样的直线，$\Gamma^k_{ij}(p)=0$。思路见 p6。
  7. `thm-local-shortest` 正定时，$p$ 附近的点到 $p$ 的最短曲线就是那条径向测地线。证明思路：高斯引理（径向和「等距球面」垂直），$\dd s\ge\lvert\dd r\rvert$。远了不一定（球面过了对径点，`jacobi-condition` 当旁白）。
  8. `thm-indefinite-geodesics` 不定度规（号差一正多负，取 $g(v,v)>0$ 的一类）：近处这样的测地线在同类曲线里长度**最大**，陈述，不证，用 $\dd t^2-\dd x^2$ 算一个折线例子；$g(v,v)<0$ 的一类既不最大也不最小（$n\ge3$）。逐条对照见第 4.4 节。
  9. 完备：旁白陈述霍普夫-里诺定理（正定、连通、按距离完备 ⇔ 测地线都能无限延长 ⇒ 任两点有最短测地线），这里不证；不定度规没有对应。去掉一点的平面是反例（`geodesics` 的边界情况）。
- **例题**：例 1 双曲半平面的测地线：由 $L=\frac{\dot x^2+\dot y^2}{2y^2}$ 写方程，$x$ 不出现，$\frac{\dot x}{y^2}=c$ 不变，解出圆心在 $x$ 轴上的半圆和竖直线。例 2 海啸：海底是斜坡，$h=\alpha y$（$y$ 是离岸距离），度规是 $\frac{\dd x^2+\dd y^2}{g_0\alpha y}$。同样由 $x$ 不出现得守恒式，说明波的路线朝浅水那边弯，靠岸时几乎正对海岸，所以海湾两侧的浪都朝岸来。
- **图**：SVG：双曲半平面上过同一点的几条测地线；另一幅海啸波从深水斜着进来、波线转弯。
- **术语**：测地线沿用 `geodesic` 条目，简介收尾时改宽。进表 `affine-parameter` 仿射参数 affine parameter、`exponential-map` 指数映射 exponential map、`normal-coordinates` 法坐标 normal coordinates、`energy-of-curve` 曲线的能量（只加锚点）、`null-geodesic` 零测地线 null geodesic（广义相对论的光线要用）。
- **题目草案**：
  - p1 简单：双曲半平面上一条单位速率的测地线此刻在 $(0,2)$，朝右上 $45^\circ$。求 $\ddot x$、$\ddot y$：$(2,0)$。
  - p2 简单（多选，A D E）：各条结论里哪些不要求度规正定。
  - p3 中等 ◆：海底从岸边 $h=0$ 均匀加深，离岸 $400$ km 处深 $4000$ m。海啸从那里正对海岸过来要多少分钟（$g_0=9.8$）：$67.3$。按出发处的速度匀速算只要一半，解答点出。
  - p4 中等 ◆：深海里水压越来越大，声速随深度近似均匀增加：深度 $z$（米，从声源那一层往下量）处 $c=1500+0.017z$ m/s。同一深度上相距 $50$ km 的两处，最先到的声音往下弯，最深比声源低多少千米、走了多少秒：$3.47$、$32.9$（水平直走要 $33.3$ 秒）。关键：令 $y=\frac c{0.017}$，时间度规正是 $\frac1{0.017^2}$ 乘双曲半平面的度规，声线是圆弧。写明只在声速往下递增的那一层里成立，海够深。半平面上两点的距离公式 $\cosh d=1+\frac{(\Delta x)^2+(\Delta y)^2}{2y_1y_2}$ 写进 p4 的题干当已知；双曲函数（微积分 `hyperbolic-functions`）不在链上，加链接，讲解和例 1 不用它。`lie-derivative` p3 的 $\cosh z$、`ricci-curvature` 图里的 $\sinh$ 同样加链接，或写成指数式。
  - p5 难：`thm-energy-variation`、`thm-length-variation` 完整推导。
  - p6 难：$\dd(\exp_p)_0$ 是恒等映射，法坐标存在，$\Gamma^k_{ij}(p)=0$。兑现 `geodesics` p8「测地曲率是常数的曲线，给定起点和方向只有一条，这里不证」：（3）把它写成方程组，说明为什么唯一。
  - p7 思考 ◆：1960 年在澳大利亚珀斯附近海里放炸药，百慕大的水听器收到了声音。两地几乎互为对径点。在理想的球面上，一点发出的声音沿大圆走，到对径点附近会怎样？为什么最近的路线对地球的一点点扁很敏感？「测地线」和「最短」在哪里分了家？
  - p8 思考 ◆：做动画时，两个关键姿态之间要插出中间的朝向。朝向可以用单位四元数记，也就是 $S^3$ 上的点。直接把四个数线性插值再拉回球面，转动是忽快忽慢的；1985 年舒梅克（Ken Shoemake）提出沿 $S^3$ 的大圆匀速走。为什么这样就匀速？$q$ 和 $-q$ 是同一个朝向，这给「走哪一条」带来什么选择？（可给一组数：两姿态差 $120^\circ$，四分之一处线性插值转了 $27.8^\circ$，沿大圆是 $30^\circ$。）
- **误区候选**：「测地线都是最短的」；「任意参数走同一条路都是测地线」；「不定度规下最短的路是测地线」（没有最短）。
- **留给后面**：对称性给守恒量的一般定理归 `lie-derivative`；相邻测地线怎样分开归广义相对论 `geodesic-deviation`；双生子、自由下落归广义相对论。
- **篇幅风险**：中高。超了把第 9 条移进误区一句，例 2 只留守恒式和图。

### 3.14 `stokes-on-manifolds` 带边流形与斯托克斯定理（第 23 层，约 90 分钟）

- **要回答的问题**：求积仪是一件 1854 年就有的工具：一根铰接的杆，针尖在地图上沿湖的岸线描一圈，由小轮上的读数就得出图上湖面的面积。针从没进过湖中间，它怎么知道里面有多大？
- **讲解主线**：
  1. 先把旧的摆在一起：微积分基本定理、曲线积分基本定理、格林、斯托克斯、散度定理，右边都是「求一次导在里面积分」，左边都是「在边界上积分」。引 `conservative-fields#thm-fundamental`、`greens-theorem#thm-green`、`stokes-theorem#thm-stokes`、`divergence-theorem#thm-divergence`。
  2. `def-manifold-with-boundary` 带边流形：每点附近像 $\R^n$ 或像半空间 $\{x^n\ge0\}$；边界 $\partial M$ 是第二种点。`thm-boundary-manifold` $\partial M$ 是 $n-1$ 维流形，它自己没有边界。和拓扑的边界（`closure-interior#def-boundary` 一类，不是一回事）：闭圆盘放在 $\R^3$ 里，拓扑边界是整个圆盘，流形边界还是那一圈，兑现 `closure-interior` p8（`:210`）。例子：柱面、莫比乌斯带（边界只有一圈）。立方体有棱，严格说不是，定理对分片光滑的边界也成立，这里不证。
  3. `def-boundary-orientation` 诱导定向：朝外的法向排第一，再接边界的定向。平面区域上就是「区域在左手边」（`greens-theorem#def-positive-orientation`），曲面上就是 `stokes-theorem#def-boundary-orientation`，空间区域上就是外法向；一维时终点取 $+$、起点取 $-$。
  4. `thm-stokes-general` 斯托克斯定理：$M$ 是 $n$ 维定向带边流形，$\omega$ 是紧支集的光滑 $n-1$ 形式，则 $\int_M\dd\omega=\int_{\partial M}\omega$。证明：单位分解化到一张卡；在 $\R^n$ 里每项按一个变量积分，紧支集给零；在半空间里只剩 $x^n$ 那一项，正好是边界上的积分，符号和诱导定向配套。证明思路写到「半空间里的计算」为止，完整见 p5。
  5. `thm-classical-stokes` 五条旧定理逐条取 $\omega$ 得到，做成一张表（$n$、$M$、$\omega$、$\dd\omega$、名字）。「高斯公式」是散度定理的别名（plan.md:1177）。
  6. `thm-closed-manifold` 推论：$M$ 紧致、没有边界时 $\int_M\dd\omega=0$，所以紧致定向流形上的体积形式不恰当；闭形式在「变形得过去」的两个闭曲面上积分相等（回指 `potentials` p6 的 $4\pi$）；绕洞积分不为零的闭 1 形式不恰当。
  7. 边界情况：不紧致时可以不成立（$(0,1)$ 上 $\omega=x$，「边界」丢了）；定向少不了（莫比乌斯带上连左边都没有意义，`surface-integrals` p7）。
- **例题**：例 1 求积仪：固定点到铰链的杆长 $b$，铰链到针尖的杆长 $\ell$，两杆方向角 $\beta$、$\alpha$。小轮记下的是铰链的位移在描迹杆法向上的分量，$\eta=b\cos(\alpha-\beta)\,\dd\beta$（轮子装在别处只差 $\dd\alpha$ 的倍数，绕一圈是零）。算出 $\dd x\wedge\dd y=\ell\,\dd\eta$，所以面积等于 $\ell$ 乘小轮滚过的长度。条件写清：固定点在湖外，两杆不折成一条直线，描完一圈 $\alpha$、$\beta$ 都回到原值（固定点在湖里时要另加一个常数）。例 2 三维球壳 $a\le r\le b$ 上 $\omega=\frac1{r^3}(x\,\dd y\wedge\dd z+\cdots)$：$\dd\omega=0$，两个球面上的积分相等（外法向各自朝哪边写清楚），都是 $4\pi$；点电荷的通量和曲面大小无关就是它。
- **图**：SVG：求积仪俯视图，标 $\alpha$、$\beta$、小轮；旁边小图：带边流形的两种坐标卡。
- **术语**：进表 `manifold-with-boundary` 带边流形 manifold with boundary、`manifold-boundary` 流形的边界 boundary（简介写明和拓扑的边界不同）、`induced-orientation` 诱导定向 induced orientation、`generalized-stokes` 斯托克斯定理 Stokes' theorem（一般的；多变量微积分的「斯托克斯公式」是另一条）。
- **题目草案**：
  - p1 简单 ◆：形状不规则的石头，用排水法量出体积 $120\,\mathrm{cm}^3$。$\omega=2x\,\dd y\wedge\dd z-y\,\dd z\wedge\dd x+4z\,\dd x\wedge\dd y$ 在它表面（外法向）上的积分：$600$。
  - p2 简单（多选，A D）：带边流形和它的边界。
  - p3 中等 ◆：切片软件把零件存成三角网格，体积算成 $\frac16\sum\det(\vb a,\vb b,\vb c)$（每个三角形三个顶点按外法向的右手次序）。四面体顶点 $(1,1,0)$、$(3,1,0)$、$(1,4,0)$、$(1,1,5)$（厘米）真实体积 $5$。有一个面 $(3,1,0)$、$(1,4,0)$、$(1,1,5)$ 的顶点次序存反了，软件报多少：$-13.33$（$\mathrm{cm}^3$）。
  - p4 中等 ◆：台风理想化成圆对称。离中心 $50$ km 处切向风速 $40$ m/s，从那里到 $300$ km 涡度是常数 $2.0\times10^{-5}\,\mathrm s^{-1}$。$300$ km 处的风速：$9.58$ m/s。用环形区域上的格林公式。
  - p5 难：半空间的计算和诱导定向的符号写完整。
  - p6 难：由 `thm-stokes-general` 证：$n$ 维闭球没有光滑映射 $r$ 到自己的边界、并在边界上不动（用体积形式的拉回）。旁白：由此可得布劳威尔不动点定理，拓扑一节用别的办法证了二维。
  - p7 思考 ◆：一般形式的定理是 20 世纪前半叶才写成的，可格林 1828 年、开尔文 1850 年给斯托克斯的信、斯托克斯 1854 年的考题都是它的特例。为什么要等到有了「微分形式」这样的对象才统一得起来？没有它，三维以上卡在哪？
  - p8 思考 ◆：连续性方程写成时空里一个闭的 3 形式。总电荷不随时间变，怎样由斯托克斯定理看出来？要对远处作什么假定？（狭义相对论 `stress-energy-tensor#thm-number-conservation` 是同一件事，规矩 C，题干里把要用的写明。）
- **误区候选**：「流形的边界就是拓扑里的边界」；「$\int_{\partial M}\omega=0$ 说明 $\omega$ 闭」；「定理要 $M$ 放在空间里」。
- **留给后面**：流形版高斯-博内、上同调不讲。
- **篇幅风险**：低到中。

### 3.15 `lie-derivative` 李导数与基灵向量场（第 24 层，约 92 分钟）

- **要回答的问题**：卫星定位发现，同一块大陆上几百个测站都在动，速度大小、方向各不相同。凭什么说这块板没有变形，只是整个在挪？
- **讲解主线**：
  1. 先例子：平面上哪些速度场让任何两点的距离都不变？转动加平移。地球表面上呢？绕某根轴转，转轴穿出地面的点叫欧拉极。测站速度不一样，是因为离欧拉极远近不同。
  2. `def-lie-derivative` 沿 $X$ 的流把张量拉回来再求导：$\mathcal L_XT=\frac{\dd}{\dd t}\phi_t^*T\big\vert_{t=0}$（向量场用 $\phi_{-t}$ 推回来）。函数上 $\mathcal L_Xf=Xf$。
  3. `thm-lie-bracket` $\mathcal L_XY=[X,Y]$，正负号和 `vector-fields-flows#thm-bracket-gap` 一致。
  4. `thm-lie-formula` 对 $(0,2)$ 型：$(\mathcal L_Xg)_{ij}=X^k\partial_kg_{ij}+g_{kj}\partial_iX^k+g_{ik}\partial_jX^k$；1 形式同理。和协变导数的比较表：李导数不用度规、要知道 $X$ 在附近的样子；协变导数要联络、只要一点处的方向。
  5. `thm-killing-equation` 有度规时 $(\mathcal L_Xg)_{ij}=\nabla_iX_j+\nabla_jX_i$。它的一半叫应变率（冰川、地壳都用）。
  6. `def-killing-field` 基灵向量场：$\mathcal L_\xi g=0$，即 $\nabla_i\xi_j+\nabla_j\xi_i=0$；流 $\phi_t$ 都是等距。最常用的情形：某张坐标卡里 $g_{ij}$ 不含 $x^1$，则 $\partial_1$ 是基灵向量场。反例：平面上 $x\partial_x+y\partial_y$ 不是（$\mathcal L_Xg=2g$）；双曲半平面上它却是。
  7. `thm-killing-conserved` $\xi$ 是基灵向量场、$\gamma$ 是测地线，则 $g(\xi,\gamma')$ 沿 $\gamma$ 不变。**证全**：求导一行，反对称和对称相乘得零。任何号差都对，零测地线也对。坐标式：$g_{ij}$ 不含 $x^1$ 时，$g_{1j}\dot x^j$ 是常数。这是广义相对论里能量、角动量的来历（`schwarzschild-orbits` 引这条）。
  8. `thm-killing-algebra` 基灵向量场的李括号还是基灵向量场；$n$ 维连通流形上至多 $\frac{n(n+1)}2$ 个线性无关的，陈述，思路一句（由一点处的 $\xi$ 和 $\nabla\xi$ 定死），完整不证。取到最多的叫最大对称，宇宙学要用。
  9. 旁白：$\nabla_iT^{ij}=0$、$T$ 对称时 $J^i=T^{ij}\xi_j$ 满足 $\nabla_iJ^i=0$，每个对称性给一个守恒量，回答 `tensor-covariant-derivative` p7；嘉当公式 $\mathcal L_X=\dd\iota_X+\iota_X\dd$ 只提名字（`exterior-derivative` 不在链上）。
- **例题**：例 1 球面的三个基灵向量场：把绕三根轴的转动写成 $\partial_\varphi$ 和另外两个，验证一个；由 $\partial_\varphi$ 得 $a^2\sin^2\theta\,\dot\varphi$ 不变，就是克莱罗关系（`holonomic-constraints` p5、`geodesics` 例 2 是硬算出来的，这里一步）。例 2 双曲半平面：$\partial_x$、$x\partial_x+y\partial_y$ 两个基灵向量场给两个守恒量，加上速率不变，不解微分方程就得出测地线是圆心在 $x$ 轴上的半圆。
- **图**：`vector-field-2d` 画平面上一般线性场，滑块调拉伸、剪切、转动三部分，只剩转动时小圆不变形；SVG 画球面上一块板的速度箭头和欧拉极。
- **术语**：进表 `lie-derivative` 李导数 Lie derivative、`killing-field` 基灵向量场 Killing vector field、`killing-equation` 基灵方程 Killing equation、`maximally-symmetric` 最大对称 maximally symmetric（`ricci-curvature` 要提只能当旁白，这一节不在它的链上）。
- **题目草案**：
  - p1 简单 ◆：冰川表面的速度场近似 $X=(0.02x+0.01y,\ 0.03x-0.01y)$（每年）。求 $\mathcal L_Xg$ 的 $xx$、$xy$、$yy$ 分量：$(0.04,\ 0.04,\ -0.02)$。解答说哪个方向拉长，和裂缝的关系。
  - p2 简单：$\mathcal L_X(x^2\dd y)$，$X=\partial_x+y\partial_y$，在 $(3,2)$ 处 $\dd x$、$\dd y$ 的系数：$(0,\ 15)$。
  - p3 中等 ◆：太空舱里一段沙漏形的管，内壁是 $\rho=\cosh z$ 绕轴转成的曲面（长度以细腰半径为单位）。滑块贴着内壁无摩擦地滑，从 $\rho=3$ 处朝细腰滑去，方向和经线成 $\psi$ 角。$\psi$ 小于多少度才穿得过细腰：$19.47$。
  - p4 中等（多选，B C E）：哪些是基灵向量场：平面上 $x\partial_x-y\partial_y$、平面上 $-y\partial_x+x\partial_y$、半平面上 $x\partial_x+y\partial_y$、半平面上 $\partial_y$、球面上 $\partial_\varphi$。（核稿：三个正确项讲解、例题都说过了，换选项见 9.2 第 1 条。）
  - p5 难：`thm-lie-formula`、`thm-killing-equation` 的推导，由坐标式和由 $\nabla$ 各证一次。
  - p6 难：求出平面的全部基灵向量场（先证 $\partial_i\partial_jX^k=0$），正好三维；对 $\dd t^2-\dd x^2$ 再做一遍，得出多的那个是 $x\partial_t+t\partial_x$，它的流保持什么？（洛伦兹推进，规矩 C 当旁白。）
  - p7 思考 ◆：板块：由几个测站的速度怎样判断一块板有没有变形？定一块不变形的板的运动要几个数，至少要几个测站？欧拉极附近的测站几乎不动，能说那里地震少吗？
  - p8 思考 ◆：诺特（Emmy Noether）1918 年把「对称性给守恒量」说成一般的定理。照 `thm-killing-conserved`，一条测地线守恒的是哪几个量，由曲面的什么对称性来？一块形状不规则的石头表面呢？没有对称性，还有没有一个量总守恒？（$g(\gamma',\gamma')$。）
- **误区候选**：「$\mathcal L_X$ 和 $\nabla_X$ 是一回事」；「度规的某个分量不含 $x^1$ 就有守恒量」（要全部分量）；「没有明显的转动坐标，就没有对称性」。
- **留给后面**：能量、角动量的物理归广义相对论。
- **篇幅风险**：低到中。

### 3.16 `riemann-curvature` 黎曼曲率张量（第 24 层，约 112 分钟）

- **要回答的问题**：曲面弯多少，每一点一个数 $K$ 就说完了。我们住的空间是三维的，要是它也弯，一个数够不够？四维的时空呢？（三维每点要 6 个数，四维要 20 个。）住在里面的人又怎样量出它们？
- **讲解主线**：
  1. 先曲面：沿球面上的小圈走一圈，箭转过 $\approx K\cdot$面积（`covariant-derivative` p6 证过纬线圈）；走两种不同次序的路，箭差一点。`tensor-covariant-derivative` 的误区留下「$\nabla_i\nabla_j$ 能不能交换」。
  2. `def-riemann-tensor` $R(X,Y)Z=\nabla_X\nabla_YZ-\nabla_Y\nabla_XZ-\nabla_{[X,Y]}Z$。为什么减最后一项：没有它就不是 $C^\infty$ 线性的。`thm-riemann-tensorial` 由 `tensor-fields#thm-tensoriality`，它是 $(1,3)$ 型张量。注明正负号和指标次序各书不同，本站的写法见下一条，别的书先对这两条再用。
  3. `thm-riemann-components` $R(\partial_i,\partial_j)\partial_k=R^l{}_{kij}\partial_l$，$R^l{}_{kij}=\partial_i\Gamma^l_{jk}-\partial_j\Gamma^l_{ik}+\Gamma^l_{im}\Gamma^m_{jk}-\Gamma^l_{jm}\Gamma^m_{ik}$；$R_{lkij}=g_{lm}R^m{}_{kij}$。
  4. `thm-ricci-identity` 第一种意思：$(\nabla_i\nabla_j-\nabla_j\nabla_i)V^l=R^l{}_{kij}V^k$，1 形式是 $-R^k{}_{lij}\omega_k$。
  5. `thm-small-loop` 第二种意思：沿坐标 $x^i$ 走 $\varepsilon$、沿 $x^j$ 走 $\delta$、再倒着走回来，平行移动一圈后 $\Delta V^l=-\varepsilon\delta\,R^l{}_{kij}V^k+$ 高阶。正负号用球面验一遍：先往南、再往东绕小圈（从外面看逆时针），箭逆时针转 $K\cdot$面积。证明思路：每段用一阶展开，留到二阶。
  6. `thm-riemann-symmetries` 对称性：$R_{lkij}=-R_{lkji}$；$R_{lkij}+R_{lijk}+R_{ljki}=0$（第一比安基恒等式，只要无挠）；$R_{lkij}=-R_{klij}$（要与度规相容）；$R_{lkij}=R_{ijlk}$。证明用 `tensor-covariant-derivative#thm-coordinates-at-point`：在那种坐标的 $p$ 点 $R_{lkij}=\frac12(\partial_i\partial_kg_{lj}+\partial_j\partial_lg_{ik}-\partial_i\partial_lg_{jk}-\partial_j\partial_kg_{il})$，一眼看出来。这个式子写进讲解，线性化引力要引。`thm-riemann-count` 独立分量 $\frac{n^2(n^2-1)}{12}$：$n=2,3,4$ 时 $1,6,20$（计数放 p6）。
  7. `thm-gauss-curvature-match` 第三种意思：二维时 $K=\frac{R_{1212}}{g_{11}g_{22}-g_{12}^2}$，就是 `theorema-egregium#thm-gauss-equation`（那里的 $EK$ 正是 $R^2{}_{121}$）。所以高斯曲率换参数不变这件事，现在有了一个不靠空间的说法，回答 `christoffel-symbols` p7 和 `riemannian-metrics` p7。
  8. `def-sectional-curvature` 截面曲率 $K(X,Y)=\frac{g(R(X,Y)Y,X)}{g(X,X)g(Y,Y)-g(X,Y)^2}$：$n$ 维时每张二维切平面一个数。不定度规下分母可能是零，只对分母不为零的平面有意义。
  9. `thm-flat` $R=0$ 当且仅当每点附近有坐标使 $g_{ij}=\pm\delta_{ij}$。思路：$R=0$ 时平行移动局部和路无关，造出 $n$ 个平行向量场，无挠推出两两李括号为零，再用 `vector-fields-flows#thm-coordinate-fields`。任何号差都对。例外要说清：整体不一定是 $\R^n$（圆柱、游戏屏幕的环面）。
- **例题**：例 1 半径 $a$ 的球面：由 $\Gamma$ 算 $R^\theta{}_{\varphi\theta\varphi}=\sin^2\theta$，$K=\frac1{a^2}$；双曲半平面同法得 $K=-1$。例 2 「地球表面加高度」$a^2\dd\Omega^2+\dd z^2$（把高度当成不改变水平距离的理想化）：独立分量里只有一个不为零，说明三维里「往哪个平面看」结果不同：水平面 $\frac1{a^2}$，竖直面 $0$。
- **图**：SVG：球面上一个小四边形回路，四个角上的箭；旁边小图标出两种次序到同一点的差。
- **术语**：进表 `riemann-tensor` 黎曼曲率张量 Riemann curvature tensor、`sectional-curvature` 截面曲率 sectional curvature、`flat-metric` 平坦 flat、`first-bianchi-identity`（只加锚点）、`ricci-identity`（只加锚点，写明和里奇张量只是同一个人的名字）。
- **题目草案**：
  - p1 简单 ◆：一片莴苣叶从叶根往外量，离叶根 $r$（厘米，$r\ge1$）处那一圈长 $2\pi r^2$（编的数，边缘长得比平面上快）。写出度规 $\dd r^2+r^4\dd\varphi^2$，求 $r=2$ 处的 $R^r{}_{\varphi r\varphi}$：$-8$（$=Kf^2$，$f=r^2$，$K=-\frac{f''}f$）。解答点出它是负的，叶子摊不平，边上只好起皱。
  - p2 简单（多选，A B C）：对称性的判断；写稿时放一条「$R_{lkij}$ 对四个指标全反对称」当错项。
  - p3 中等 ◆：把一只理想的陀螺沿地面绕一个 $100\times100$ km 的方块搬一圈，架子只管让轴保持水平，不让它左右拧。回来时轴的指向差多少角秒：$50.8''$（地球当球，自转不计，写明设想）。
  - p4 中等：例 2 的流形取 $a=1$，切平面由 $u$（水平单位向量）和 $\cos60^\circ\,w+\sin60^\circ\,\partial_z$ 张成（$w$ 水平、和 $u$ 垂直的单位向量），截面曲率 $0.25$。
  - p5 难：$C^\infty$ 线性、分量公式、里奇恒等式。
  - p6 难：全部对称性和计数；再证 $n=3$ 时 $R_{lkij}$ 的 6 个数正好和一个对称的二阶张量一样多。
  - p7 思考 ◆：焊接后的钢板里有应力。设想把它切成许多小块，每块松开后各自恢复原来的形状，量出每块「想要的」边长，得到一个度规 $\bar g_{ij}$。什么时候这些小块能在平面上严丝合缝地拼回去？拼不回去说明什么？（$\bar g$ 的曲率不为零就一定有残余应力，连续介质力学里叫协调条件。题干写明两个条件：钢板压住，只在平面里变形，不许鼓起来，不然它可以弯成一张 $K\ne0$ 的曲面来躲；板上没有洞，不然曲率处处为零时绕洞一圈仍可能对不上，圆锥剪去尖就是例子。）
  - p8 思考 ◆：从北纬 $45^\circ$ 出发，往北 $1000$ km、往东 $1000$ km、往南 $1000$ km、往西 $1000$ km，回不到原处，差约 $203$ km。换成从赤道以南 $500$ km 出发呢？（回得来。）可是球面处处弯得一样。走不拢的是什么，曲率管的又是什么？（走不拢来自「正北、正东」两个方向场的李括号；换成搬着箭走一圈，箭的转动才只看 $K$ 和面积。）
- **误区候选**：「$\Gamma$ 不为零就是弯的」；「小方块走不拢就是曲率」；「$R=0$ 的空间就是整个平面」。
- **留给后面**：第二比安基恒等式、缩并归 `ricci-curvature`；相邻测地线的相对加速度 $\frac{D^2\xi^l}{\dd t^2}=R^l{}_{kij}u^ku^i\xi^j$ 归广义相对论 `geodesic-deviation`，这里不出现。
- **篇幅风险**：高。写到 115 以上时，先把 `thm-flat` 的思路压短（构造细节进 p6 或删计数的（2）），再不行把 `def-sectional-curvature` 和 p4、例 2 后半挪到 `ricci-curvature`（那边有余地）。

### 3.17 `ricci-curvature` 里奇张量与标量曲率（第 25 层，约 95 分钟）

- **要回答的问题**：四维时空每点 20 个数的曲率太多了。能不能只问一件事：从一点出发，朝各个方向走同样远，围出的球比平直空间里的大还是小？这一件事要几个数才说得完？
- **讲解主线**：
  1. 先曲面：半径 $r$ 的圆周长 $2\pi r-\frac\pi3Kr^3$（`theorema-egregium` 的旁白）。高维里各方向弯得不同，要按方向平均。
  2. `def-ricci-tensor` 里奇张量 $R_{kj}=R^i{}_{kij}$，也写 $\mathrm{Ric}(Y,Z)$。为什么是第一、三个指标：第一、二个缩并得零，第一、四个只差负号。`thm-ricci-symmetric` 对称（由 $R_{lkij}=R_{ijlk}$）。意思：正定时单位向量 $v$ 的 $\mathrm{Ric}(v,v)$ 是含 $v$ 的 $n-1$ 张互相垂直的平面的截面曲率之和。
  3. `def-scalar-curvature` 标量曲率 $R=g^{kj}R_{kj}$。二维时 `thm-ricci-2d` $R_{ij}=Kg_{ij}$、$R=2K$。提醒：两者差一个 2 倍，标量曲率不是高斯曲率。
  4. `def-constant-curvature` 常曲率空间：每张截面都是 $k$，$R_{lkij}=k(g_{li}g_{kj}-g_{lj}g_{ki})$。`thm-constant-curvature-ricci` 于是 $R_{ij}=(n-1)kg_{ij}$、$R=n(n-1)k$。三维的标准写法 $\frac{\dd r^2}{1-kr^2}+r^2\dd\Omega^2$（$k=0$、$k>0$、$k<0$ 是平直、球面、双曲），验 $k$ 那一项。弗里德曼宇宙要引。
  5. 小球体积：旁白，正定时半径 $r$ 的小测地球体积和平直的比是 $1-\frac{R}{6(n+2)}r^2+\cdots$，不证；三维 $1-\frac{R}{30}r^2$，用三维球面核对。测地线不在链上，说成「到 $p$ 的距离不超过 $r$ 的点」。
  6. `thm-second-bianchi` 第二比安基恒等式 $\nabla_iR^l{}_{mjk}+\nabla_jR^l{}_{mki}+\nabla_kR^l{}_{mij}=0$。**证全**：在 $\Gamma(p)=0$ 的坐标里 $\nabla_iR^l{}_{mjk}=\partial_i\partial_j\Gamma^l_{km}-\partial_i\partial_k\Gamma^l_{jm}$，三项轮换相加抵消。
  7. `thm-contracted-bianchi` 缩并两次：$\nabla^iR_{ij}=\frac12\partial_jR$。**证全**，每一步写出用了哪条对称性。
  8. `def-einstein-tensor` 爱因斯坦张量 $G_{ij}=R_{ij}-\frac12Rg_{ij}$，$\nabla^iG_{ij}=0$，任何号差、任何度规都自动成立。二维时 $G$ 恒为零，三维起才有内容；$n=4$ 时缩并得 $G^i{}_i=-R$。
  9. `thm-sign-flip` 度规整体变号：$\Gamma$、$R^l{}_{kij}$、$R_{ij}$、$G_{ij}$ 不变，$R$、$R_{lkij}$ 变号。这一段专为广义相对论写：$(+,-,-,-)$ 下，球面那样弯的空间部分算出来的 $R$ 是负的。
- **例题**：例 1 半径 $a$ 的 $S^2$、$S^3$：$R=\frac2{a^2}$、$\frac6{a^2}$，$S^3$ 用 $\dd\chi^2+\sin^2\chi\,\dd\Omega^2$ 真的从 $\Gamma$ 算出一个 $R_{\chi\chi}$，其余由对称性。例 2 $S^2\times\R$（接 `riemann-curvature` 例 2）：$R_{ij}$ 不是 $g_{ij}$ 的倍数，写出 $G_{ij}$，直接验证 $\nabla^iG_{ij}=0$ 的一个分量。
- **图**：SVG：$S^3$、平直、双曲空间里球的体积随半径变的三条曲线（function-plot 可画：$2\pi(r-\frac12\sin2r)$、$\frac43\pi r^3$、$2\pi(\frac12\sinh2r-r)$）。
- **术语**：进表 `ricci-tensor` 里奇张量 Ricci tensor、`scalar-curvature` 标量曲率 scalar curvature、`einstein-tensor` 爱因斯坦张量 Einstein tensor、`bianchi-identity` 比安基恒等式 Bianchi identity（指第二条）、`constant-curvature` 常曲率 constant curvature。
- **题目草案**：
  - p1 简单：$S^2$ 和 $S^2$ 各取半径 $1$、$2$，合成四维流形（两组坐标各管各的），标量曲率：$2+\frac12=2.5$。
  - p2 简单（多选，C E）：判断：$R=0$ 则平坦、$R_{ij}=0$ 则平坦、$R=0$ 而 $R_{ij}\ne0$ 有例子、二维里 $R=K$、二维的 $G_{ij}$ 恒为零等。（核稿：末一项讲解第 8 条说过了，换选项见 9.2 第 1 条。）
  - p3 中等 ◆：星系计数：设想星系均匀分布在三维常曲率空间里，数出 $10$ 亿光年以内的比平直空间少 $0.2\%$。用小球体积的式子估算空间的曲率半径 $a$（$R=\frac6{a^2}$），以十亿光年为单位：$10$。数是编的，写明实际的计数里星系会随时间变，分不清。
  - p4 中等 ◆：两本广义相对论教材，一本的时空度规有一个正号三个负号，另一本整个反过来。同一个时空、同一套坐标，前一本在某点算出 $g_{11}=2$、$R_{11}=3$、$R=8$。后一本的 $R_{11}$、$R$、$G_{11}$ 各是多少：$(3,-8,-5)$。（数是编的；两本的曲率定义都照本节。）
  - p5 难：里奇张量对称、二维的结论、常曲率的两条。
  - p6 难：$n\ge3$、流形连通、$R_{ij}=\lambda(x)g_{ij}$，证 $\lambda$ 是常数（用缩并的比安基恒等式）。$n=2$ 为什么不行？
  - p7 思考 ◆：1915 年 11 月 11 日爱因斯坦的一篇报告里写过 $R_{ij}=\kappa T_{ij}$，两周后改成现在的样子。已知物质满足 $\nabla^iT_{ij}=0$。把前一版两边求散度，推出什么？为什么这对普通的物质太苛刻？要改几处，怎样改最省？（题干给出 $\nabla^iT_{ij}=0$ 是物理的要求；场方程本身归广义相对论，不要求写出系数。）
  - p8 思考 ◆：开头的问题的后半：只量各处小球的体积，能定出 $R$；要定出 $R_{ij}$，还得量什么？（朝某个方向的一小锥。）量全了 $R_{ij}$，三维里能不能定出整个黎曼张量？四维呢？（三维能，四维差 $20-10=10$ 个数；引力波就藏在那 10 个里，只当旁白。）
- **误区候选**：「里奇张量为零就是平的」（三维对，四维不对）；「标量曲率就是高斯曲率」；「换号差约定，场方程左边也变号」。
- **留给后面**：场方程、弱场极限归广义相对论；里奇流一句话不提。
- **篇幅风险**：中。接得住 `riemann-curvature` 挪来的截面曲率。

---

## 4. 和已写小节的衔接

### 4.1 上游按名字引的定理、定义

下表的锚点用脚本查过都存在，条件打开原文对过。「注意」一栏是条件管到哪里。

| 引的 | 用在 | 注意 |
| --- | --- | --- |
| `regular-surfaces#def-regular-surface`、`#thm-tangent-plane`、`#def-regular-value` | `manifolds`、`tangent-spaces` | 正则值那条只管 $\R^3$；高维的等值面要另说「同样的办法，这里不证」 |
| `first-fundamental-form#def-wide-parametrization`、`#def-conformal`、`#def-local-isometry`、`#def-rhumb-line`、`#thm-length-angle-area`；p5 的 $\hat M=J^{\mathsf T}MJ$ | `tensor-fields`、`riemannian-metrics`、`levi-civita-connection` | 局部等距的定义不要求可导 |
| `christoffel-symbols#thm-christoffel-formula`；p6 的变换式 | `levi-civita-connection` | p6 只写了二维，照抄成 $n$ 维成立 |
| `covariant-derivative#thm-covariant-formula`、`#thm-parallel-transport`；p6、p7（题号没挪） | `gauss-bonnet`、`levi-civita-connection`、`riemann-curvature` | p6 只管纬线圈 |
| `theorema-egregium#thm-gauss-equation` 和下面 $F=0$ 的式子 | `gauss-bonnet`、`riemann-curvature` | $EK$ 恰好是本稿约定的 $R^2{}_{121}$，正负号一致（逐项对过，数值也算过） |
| `geodesics#def-geodesic-curvature`、`#thm-geodesic-equation`、`#thm-geodesic-existence` | `gauss-bonnet`、`geodesics-on-manifolds` | $\kappa_g$ 相对 $\vb n$ 左拐为正；那里的测地线要求速度不为零 |
| `principal-curvatures` 例 2 的环面、`gauss-map` p6 | `gauss-bonnet` | |
| 多变量微积分 `greens-theorem#def-positive-orientation`、`#thm-green` | `gauss-bonnet`、`stokes-on-manifolds` | 要偏导数连续到边界；边界分段光滑 |
| 多变量微积分 `inverse-implicit#thm-inverse-function`、`change-of-variables#thm-change-of-variables`、`jacobian#def-jacobian-matrix` | `manifolds`、`tangent-spaces`、`integration-on-manifolds`、`geodesics-on-manifolds` | 反函数定理写的是 $\R^n$、一阶连续；各阶光滑要由 $J^{-1}$ 的式子递推，写一句。换元公式那条只陈述了两个、三个变量，`riemannian-metrics` 的体积元、`integration-on-manifolds` 的 `thm-chart-integral` 用到 $n$ 个变量，写一句「$n$ 个变量时一样，这是定理，这里不证」 |
| 变分法 `several-functions#thm-el-system` | `geodesics-on-manifolds` | 说的是局部极值的必要条件；「驻定」要写成「第一变分为零」再引推导 |
| 多变量微积分 `potentials#def-star-shaped`、`#thm-scalar-potential`、`#thm-vector-potential`，p5、p6、p7 | `exterior-derivative` | 标量势带负号 $\vb F=-\nabla U$，庞加莱引理没有负号，写明 |
| 多变量微积分 `vector-identities#thm-two-zeros`、`curvilinear-coordinates#thm-curvilinear-divergence`、`#thm-curvilinear-curl` | `exterior-derivative`、`tensor-covariant-derivative` | 那里的分量是单位向量上的；`curvilinear-coordinates` 不在 `exterior-derivative` 的链上，只在末尾对一句 |
| 多变量微积分 `conservative-fields#thm-fundamental`、`stokes-theorem#thm-stokes`、`#def-boundary-orientation`、`divergence-theorem#thm-divergence`、`line-integrals#def-line-integral`、`surface-integrals#def-flux`、`#def-oriented-surface`、`parametric-surfaces#thm-surface-area` | `integration-on-manifolds`、`stokes-on-manifolds` | |
| 线性代数 `dual-space#def-dual-space`、`#thm-dual-basis`、`#thm-dual-change`、`tensor-product#thm-universal`、`#thm-tensor-change`、`determinant#def-signed-area`、`quadratic-forms#thm-inertia` | `cotangent-spaces`、`tensor-fields`、`differential-forms`、`riemannian-metrics` | 惯性定理里「符号差」是 $p-q$ 这个数；本稿的「号差」是一正一负怎样排，和那一节末尾的说法一致，写一句 |
| 常微分方程 `existence-uniqueness#thm-systems`、`first-order-systems#thm-linear-system-space` | `vector-fields-flows`、`geodesics-on-manifolds`；`levi-civita-connection` | 前一条只保证局部有解；后一条整段有解，不在链上，只链接 |
| 拓扑 `hausdorff#def-hausdorff-space`、`bases-subspaces#def-basis`、`#def-subspace-topology`、`continuous-maps#def-homeomorphism`、`compactness#def-compact`、`heine-borel#thm-heine-borel` | `manifolds`、`integration-on-manifolds` | |
| 拓扑 `euler-characteristic#def-triangulation`、`#def-euler-characteristic`、`#thm-chi-invariant`、`#thm-rado`、`#def-surface-chi`、`#thm-surface-chi` | `gauss-bonnet` | `thm-chi-invariant` 只有思路，照写；`thm-rado` 是拓扑的三角剖分，不保证边光滑 |

### 4.2 已写小节里指向这一批的各处

| 文件:行号 | 说了什么 | 哪一节接 |
| --- | --- | --- |
| `content/math/topology/hausdorff/lesson.md:74` | 流形的定义要另写豪斯多夫，例 2 是反例 | `manifolds` 第 5 条回指 |
| `content/math/linear-algebra/dual-space/problems.yaml:113` | 函数的线性近似是余向量的来历 | `cotangent-spaces` 第 5 条 |
| `content/math/topology/closure-interior/problems.yaml:210` | 只看自己的边界，斯托克斯定理会用到 | `stokes-on-manifolds` 第 2 条；链接文字是旧标题，见第 5 节 |
| `content/math/topology/euler-characteristic/lesson.md:150` | $\chi$ 还管着曲面整体弯了多少 | `gauss-bonnet` 第 6 条 |
| `content/math/topology/surface-classification/lesson.md:64` | 亏格 $g$ 的总曲率是 $4\pi(1-g)$ | `gauss-bonnet` 第 7 条旁白 |
| `content/math/differential-geometry/theorema-egregium/problems.yaml:292`（p8） | 内角和藏着 $K$ 的信息 | `gauss-bonnet` 第 5 条 |
| `content/math/differential-geometry/theorema-egregium/lesson.md` 的「测量员量得出弯曲」 | 周长 $2\pi r-\frac\pi3Kr^3$，不证 | `ricci-curvature` 第 1、5 条接，仍不证 |
| `content/math/differential-geometry/theorema-egregium/lesson.md:37` | 不要求可导的局部等距，「这里不证」 | `riemannian-metrics` 第 9 条，仍不证 |
| `content/math/differential-geometry/first-fundamental-form/lesson.md` 的旁白 | 曲面上的距离满足度量的条件，不证 | `riemannian-metrics` 第 7 条、p5 兑现 |
| `content/math/differential-geometry/geodesics/problems.yaml` p8 | 测地曲率是常数的曲线唯一，不证 | `geodesics-on-manifolds` p6（3）兑现 |
| `content/math/differential-geometry/regular-surfaces/problems.yaml` p7 | 克莱因瓶在几维里不自交 | `manifolds` 第 9 条旁白 |
| `content/math/differential-geometry/christoffel-symbols/problems.yaml` p7 | 缺一个换参数不变的量 | `riemann-curvature` 第 7 条 |

### 4.3 记号约定（全批统一，逐条说理由）

1. **度规的号差**：狭义相对论 `four-vectors#def-minkowski-metric` 写死 $\eta=\mathrm{diag}(1,-1,-1,-1)$，场张量、麦克斯韦方程组的协变形式、能量-动量张量全照它，不能改。所以：本领域讲黎曼度量时正定；举洛伦兹度规的例子一律写 $\dd t^2-\dd x^2-\cdots$（取光速为 1）；定理尽量写成和号差无关的样子。广义相对论照 $(+,-,-,-)$ 写。
2. **黎曼张量**：$R(X,Y)Z=\nabla_X\nabla_YZ-\nabla_Y\nabla_XZ-\nabla_{[X,Y]}Z$，$R(\partial_i,\partial_j)\partial_k=R^l{}_{kij}\partial_l$。理由：多数广义相对论教材（米斯纳-索恩-惠勒、卡罗尔、朗道的 $R^i{}_{klm}$）用这个次序和正负号，读者以后翻书对得上；又正好使 $EK=R^2{}_{121}$，和已写的高斯方程一致。
3. **里奇张量** $R_{kj}=R^i{}_{kij}$（第一、三指标），**标量曲率** $R=g^{kj}R_{kj}$。球面（正定）$R=\frac2{a^2}>0$。爱因斯坦张量 $G_{ij}=R_{ij}-\frac12Rg_{ij}$。
4. **外积**：$(\alpha\wedge\beta)(v,w)=\alpha(v)\beta(w)-\alpha(w)\beta(v)$，一般是行列式，不带 ½ 也不带 $\frac1{k!}$。理由：$\dd x\wedge\dd y$ 在单位正方形上是 1；$\dd\omega(X,Y)$ 的公式不出现 ½；电磁场 $F=\frac12F_{\mu\nu}\dd x^\mu\wedge\dd x^\nu$ 时 $F(\partial_\mu,\partial_\nu)=F_{\mu\nu}$。
5. **李括号** $[X,Y]f=X(Yf)-Y(Xf)$，$[X,Y]^k=X^i\partial_iY^k-Y^i\partial_iX^k$，$\mathcal L_XY=[X,Y]$。理由：和算子的对易子同形；和量子力学、分析力学里括号的写法一致。
6. **求和约定**：`tensor-fields` 起用，之前写求和号。理由：约定在那一节起名；`cotangent-spaces`、`vector-fields-flows` 式子短，写求和号读得懂。
7. **指标**：小写拉丁字母 $i,j,k,l,m$ 取 $1$ 到 $n$，管**全部**坐标；希腊字母不作指标用，只在广义相对论用。狭义相对论里拉丁字母只管空间，这一处不同，`tensor-fields` 写明，丁那边引定理时把字母换成希腊字母。坐标写 $x^1,\dots,x^n$；曲面上仍写 $u^1,u^2$ 或 $(\theta,\varphi)$、$(\lambda,\varphi)$。新坐标记 $\bar x$（已写的 `christoffel-symbols` p6 是 $\bar u$）。
8. **偏导数、协变导数**写 $\partial_i$、$\nabla_i$，不用逗号、分号。理由：狭义相对论写的是 $\partial_\mu$；逗号和中文标点混在一起读不清。在 `tensor-covariant-derivative` 提一句别的书的写法。
9. **$\Gamma^k_{ij}$** 第一个下标是求导方向，$\nabla_{\partial_i}\partial_j=\Gamma^k_{ij}\partial_k$；无挠时两个下标对称，次序无所谓。
10. **切向量不写粗体**：流形上写 $v$、$X$；放在空间里的曲面仍用粗体 $\vb w$、$\vb r_u$。向量场 $X$ 直接当算子写 $Xf$。
11. **映射** $F:M\to N$，切映射 $\dd F_p$，拉回 $F^*$，流 $\phi_t$。
12. **撞的字母**：
    - $R$：标量曲率、曲率张量；球面的半径一律写 $a$，数值题里的地球半径也写 $a=6371$ km。例外是 `gauss-bonnet` 例 2 沿用已写的环面记号 $R$，那一节不出现标量曲率。
    - $g$：度规；重力加速度写 $g_0$，只在海啸例子里出现。
    - $\nabla f$ 是梯度，$\nabla_XY$ 是联络，$\nabla$ 在 `exterior-derivative` 对照表里是向量微积分的，用到时说清。
    - $T$：张量；挠率写 $T(X,Y)$ 只在 `levi-civita-connection`；温度 $T$ 只在 `cotangent-spaces` 例 2、`exterior-derivative` 例 2、p3；曲线的单位切向量 $\vb T$ 是粗体。
    - $\varphi$：经度，也是坐标卡的名字（`manifolds`），同一段里别同时出现，坐标卡和经度撞时卡改叫 $\psi$；流用 $\phi_t$。
    - $\lambda$：纬度；`ricci-curvature` p6 的比例函数也写 $\lambda$，那一节不出现纬度。
    - $k$：指标，也是常曲率的值；`ricci-curvature` 第 4 条写常曲率时指标改用 $i,j,l,m$。
    - $E,F,G$ 只在 `gauss-bonnet`、`riemannian-metrics` 回指曲面时用；$G_{ij}$ 是爱因斯坦张量。
13. **宏**：`_domain.yaml` 现有 `\R`、`\vb`、`\dd`、`\pdv`、`\Lie`。要加 `\dv`、`\curl`、`\divg`（照抄多变量微积分的定义，全站同名同义）。`\mathrm{Ric}`、`\mathrm{vol}`、`\iota` 直接写，不设宏。由写代码的会话加。高阶导数写 `\dv{^2x}{t^2}`。

### 4.4 不定度规：哪些照样成立

写稿时每条定理照这张表写条件；广义相对论按右栏直接引。「正定」指定理只对黎曼度量。

| 结论 | 归哪节 | 条件 |
| --- | --- | --- |
| 一点处可取 $g_{ij}=\pm\delta_{ij}$ | `riemannian-metrics` | 非退化就行 |
| 升降指标、梯度的定义、体积元 $\sqrt{\lvert g\rvert}$、等距 | `riemannian-metrics` | 非退化就行 |
| 梯度指向上升最快的方向 | `riemannian-metrics` | **正定** |
| 长度给出两点的距离、距离给出原来的拓扑 | `riemannian-metrics` | **正定**（和连通） |
| 每个流形上都有这样的度规 | `riemannian-metrics` | **正定**；洛伦兹度规不是每个流形都有（球面 $S^2$ 就没有，旁白，不证） |
| 基本定理、$\Gamma$ 的公式、平行移动保持 $g$ | `levi-civita-connection` | 非退化就行 |
| 平行移动是「转动」 | — | 正定时是；洛伦兹度规下是洛伦兹变换 |
| $\nabla g=0$、散度公式、一点处 $\Gamma=0$ | `tensor-covariant-derivative` | 非退化就行 |
| 拉普拉斯算子的「和周围平均值比」 | — | **正定** |
| 测地线方程、初值定测地线、$g(\gamma',\gamma')$ 不变 | `geodesics-on-manifolds` | 非退化就行；零测地线包括在内 |
| 能量的驻定曲线是测地线 | `geodesics-on-manifolds` | 非退化就行 |
| 长度的驻定曲线是测地线 | `geodesics-on-manifolds` | 只在 $g(\gamma',\gamma')$ 不为零、不变号的曲线里；零测地线不能用长度定义 |
| 指数映射、法坐标 | `geodesics-on-manifolds` | 非退化就行 |
| 近处测地线最短 | `geodesics-on-manifolds` | **正定**。号差 $(1,n-1)$ 时，$g(\gamma',\gamma')>0$ 的测地线在近处同类曲线里**最长** |
| 完备、霍普夫-里诺 | `geodesics-on-manifolds` | **正定**，不定时没有对应 |
| 基灵方程、守恒量 $g(\xi,\gamma')$、个数至多 $\frac{n(n+1)}2$ | `lie-derivative` | 非退化就行（个数那条要连通） |
| 曲率的定义、全部对称性、独立分量个数、$R=0$ 则局部可取常数度规 | `riemann-curvature` | 非退化就行 |
| 截面曲率 | `riemann-curvature` | 不定时只对 $g(X,X)g(Y,Y)-g(X,Y)^2\ne0$ 的平面 |
| 两条比安基恒等式、$\nabla^iG_{ij}=0$ | `ricci-curvature` | 非退化就行 |
| $\mathrm{Ric}(v,v)$ 是截面曲率之和、小球体积 | `ricci-curvature` | **正定** |
| 函数的积分、体积形式 | `integration-on-manifolds` | 非退化就行 |

**度规整体变号 $g\to-g$**（两种号差约定之间换）：$\Gamma^k_{ij}$、测地线、$R^l{}_{kij}$、$R_{ij}$、$G_{ij}$ 不变；$g^{ij}$、$R_{lkij}$、$R$、$\nabla^i$（升了指标的）变号；截面曲率变号。

### 4.5 给广义相对论稿子（丁）的话

- 引定理按上表。可以直接按名字引的新锚点：`riemannian-metrics#def-signature`、`#thm-orthonormal-frame`、`#def-raise-lower`、`#thm-volume-element`；`levi-civita-connection#thm-levi-civita`、`#thm-christoffel-general`；`tensor-covariant-derivative#thm-tensor-derivative-formula`、`#thm-metric-parallel`、`#thm-divergence-formula`、`#thm-coordinates-at-point`；`geodesics-on-manifolds#thm-geodesic-equation-manifold`、`#thm-geodesic-speed-manifold`、`#thm-energy-variation`、`#thm-normal-coordinates`、`#thm-indefinite-geodesics`；`lie-derivative#def-killing-field`、`#thm-killing-conserved`、`#thm-killing-algebra`；`riemann-curvature#def-riemann-tensor`、`#thm-riemann-components`、`#thm-riemann-symmetries`、`#thm-flat`；`ricci-curvature#def-ricci-tensor`、`#def-scalar-curvature`、`#def-einstein-tensor`、`#thm-contracted-bianchi`、`#thm-constant-curvature-ricci`、`#thm-sign-flip`。
- 照这里的约定，$(+,-,-,-)$ 下场方程是 $G_{\mu\nu}=\frac{8\pi G}{c^4}T_{\mu\nu}$，右边是**正号**，和 $(-,+,+,+)$ 的写法一样（左边不随号差变，$T_{\mu\nu}$ 降两次指标也不变）；宇宙学常数那一项才变号：$(+,-,-,-)$ 是 $G_{\mu\nu}-\Lambda g_{\mu\nu}$。静止的尘埃 $R_{00}=\frac{4\pi G\rho}{c^2}$，弱场 $R_{00}\approx\frac{\nabla^2\Phi}{c^2}$，两边对得上。
- 测地偏离：$\frac{D^2\xi^\rho}{\dd\tau^2}=R^\rho{}_{\sigma\mu\nu}U^\sigma U^\mu\xi^\nu$。正定的球面上它给 $\xi''=-K\xi$（验过），推导归 `geodesic-deviation`。
- `spacetime-metric` 的链上只有 `riemannian-metrics`：能引「一点处 $g_{\mu\nu}=\eta_{\mu\nu}$」，引不到「一阶导数也为零」。要把局部惯性系说全，或者把那半句留给 `geodesic-equation`（链上有 `geodesics-on-manifolds#thm-normal-coordinates`），或者给它加挂 `tensor-covariant-derivative`（层级 23 → 24，连带要重算）。我倾向前一种。
- `flrw-metric` 的链上没有 `ricci-curvature`：$\frac{\dd r^2}{1-kr^2}+r^2\dd\Omega^2$ 的常曲率只能当旁白或加前置。
- 归这里的情境（第 3.0 节的表）丁不再用：海啸、星系计数、虫洞的截面、三维球面宇宙的体积、板块。`geodesics-on-manifolds`、`riemannian-metrics` 都没有写双生子、光线、自由下落、引力，全留给丁。
- 洛伦兹度规下「速度为正的测地线近处最长」只陈述；丁讲固有时最长时，双生子那类具体的比较自己算。

### 4.6 术语总表

进表的 66 条，id 前缀都是 `math.differential-geometry.`，写稿时简介照规矩写（不超过 60 字、照字面无反例）：

| 节 | 进表（id 中文） |
| --- | --- |
| `manifolds` | `chart` 坐标卡、`atlas` 图册、`smooth-manifold` 光滑流形、`smooth-map` 光滑映射、`diffeomorphism` 微分同胚、`second-countable` 第二可数 |
| `gauss-bonnet` | `total-curvature` 总曲率、`gauss-bonnet-theorem` 高斯-博内定理 |
| `tangent-spaces` | `tangent-vector` 切向量、`tangent-space` 切空间、`coordinate-basis` 坐标基、`differential-of-map` 切映射、`tangent-bundle` 切丛 |
| `cotangent-spaces` | `cotangent-space` 余切空间、`one-form` 1 形式、`differential-of-function` 函数的微分、`pullback` 拉回 |
| `vector-fields-flows` | `vector-field` 向量场、`integral-curve` 积分曲线、`flow` 流、`lie-bracket` 李括号 |
| `tensor-fields` | `tensor-field` 张量场、`summation-convention` 爱因斯坦求和约定、`contraction` 缩并 |
| `differential-forms` | `differential-form` 微分形式、`wedge-product` 外积、`interior-product` 内乘 |
| `riemannian-metrics` | `riemannian-metric` 黎曼度量、`pseudo-riemannian-metric` 伪黎曼度量、`metric-signature` 号差、`raising-lowering` 升降指标、`isometry` 等距、`hyperbolic-half-plane` 双曲半平面 |
| `exterior-derivative` | `exterior-derivative` 外微分、`closed-form` 闭形式、`exact-form` 恰当形式、`poincare-lemma` 庞加莱引理 |
| `levi-civita-connection` | `connection` 联络、`levi-civita-connection` 列维-奇维塔联络、`torsion-tensor` 挠率张量 |
| `integration-on-manifolds` | `manifold-orientation` 定向、`orientable-manifold` 可定向、`partition-of-unity` 单位分解、`volume-form` 体积形式 |
| `tensor-covariant-derivative` | `tensor-covariant-derivative` 张量的协变导数、`covariant-divergence` 散度（流形上） |
| `geodesics-on-manifolds` | `affine-parameter` 仿射参数、`exponential-map` 指数映射、`normal-coordinates` 法坐标、`null-geodesic` 零测地线 |
| `stokes-on-manifolds` | `manifold-with-boundary` 带边流形、`manifold-boundary` 流形的边界、`induced-orientation` 诱导定向、`generalized-stokes` 斯托克斯定理 |
| `lie-derivative` | `lie-derivative` 李导数、`killing-field` 基灵向量场、`killing-equation` 基灵方程、`maximally-symmetric` 最大对称 |
| `riemann-curvature` | `riemann-tensor` 黎曼曲率张量、`sectional-curvature` 截面曲率、`flat-metric` 平坦 |
| `ricci-curvature` | `ricci-tensor` 里奇张量、`scalar-curvature` 标量曲率、`einstein-tensor` 爱因斯坦张量、`bianchi-identity` 比安基恒等式、`constant-curvature` 常曲率 |

- 和别的领域同名、各标自己的 id：`vector-field`、`tangent-vector`（多变量微积分）、`summation-convention`（狭义相对论）、`orientable-manifold`（拓扑 `orientable`）、`manifold-boundary`（拓扑的边界没进表）。
- 按规矩 C 借别的领域的（旁白，不在链上时）：狭义相对论 `timelike`、`spacelike`、`lightlike`、`minkowski-metric`、`lorentz-transformation`、`field-tensor`，拓扑 `genus`、`brouwer-fixed-point-theorem`，分析力学 `noether-theorem`。
- 「度规」「黎曼度量」不标 `math.topology.metric`（TODO.md:249、:250）。

---

## 5. 收尾要动的已写小节

1. `content/math/topology/closure-interior/problems.yaml:210`：链接文字「流形上的积分与斯托克斯定理」改成新标题「带边流形与斯托克斯定理」（只改链接文字，题目文字；照 rules.md 5.5 要不要退回由写代码的会话定）。
2. 术语表里写死「曲面」的四条，流形上也要标它们，简介改宽（只动 `_domain.yaml`，不退回小节）：
   - `christoffel-symbols`：「局部参数化（坐标卡）下，坐标方向 $\partial_j$ 沿 $\partial_i$ 的协变导数写成 $\sum_k\Gamma^k_{ij}\partial_k$，系数就是 $\Gamma^k_{ij}$；只由度规（第一基本形式）算出。」
   - `covariant-derivative`：「沿曲线的切向量场的变化率里，曲面上看得见的部分：把导数投影到切平面；流形上没有投影，由联络给出，坐标式相同。」
   - `parallel-transport`：「沿曲线协变导数处处为 $\vb 0$ 的切向量场叫平行向量场；由起点的值得到终点的值，叫平行移动，保持内积。」
   - `geodesic`：「速度沿曲线自己平行的曲线，曲面上即 $\frac{D\vb r'}{\dd t}=\vb 0$，如球面上匀速走的大圆；流形上定义相同，$g(\gamma',\gamma')$ 沿它不变。」
3. 补标候选（收尾照规矩扫，意思相同才标）：`dual-space` 的「余向量」一处旁白、狭义相对论 `stress-energy-tensor` p8 的「另一种导数」（题目文字，可标可不标）、`surface-classification:64` 的「总曲率」「高斯-博内定理」、`euler-characteristic:150` 的「高斯-博内定理」、`hausdorff:74` 的「光滑流形」。拓扑三节是链外旁白，按规矩 C 标，不改 `status`。
4. 已写的微分几何 12 节正文不用改。`christoffel-symbols` 表格里的符号和这一批一致，核过。

---

## 6. 要用户定的事

撤不回的两条，推荐都取甲：

1. **要不要从 `levi-civita-connection` 拆出 `tensor-covariant-derivative`「张量的协变导数」**（新 id，撤不回）
   - 甲（推荐）：拆。前一节约 100 分钟、后一节约 82 分钟。理由：合起来 165 分钟以上，超过 120 的上限；后一节是广义相对论守恒律的直接前置，单独一节好引。
   - 乙：不拆，把散度公式、一点处 $\Gamma=0$ 的坐标搬去 `riemann-curvature`。那一节自己已经约 112 分钟，搬不进去。
   - 丙：拆，id 换别的名字（如 `covariant-derivative-tensors`）。
2. **要不要从 `stokes-on-manifolds` 拆出 `integration-on-manifolds`「定向与流形上的积分」**（新 id，撤不回）
   - 甲（推荐）：拆。约 92 和 90 分钟。理由：合起来 165 分钟以上；定向和单位分解本身就是一件事，各有例题。
   - 乙：不拆，单位分解和「积分与坐标卡无关」只陈述。省得到 130 分钟上下，仍超。

能撤回、我替你定了的（不同意直接改）：

- 前置改 13 节（含广义相对论 1 节）、标题改 1 节、goal 改 9 节（第 2.2、2.3 节）。
- `riemann-curvature` 不拆：估 112 分钟，退路是把截面曲率挪到 `ricci-curvature`。真写过 120 分钟再来问。
- 证明深度：仍是 `sketch`，四条定理在讲解里证全（第 1 节）。
- 切向量的定义、第二比安基恒等式归 `ricci-curvature`、守恒量归 `lie-derivative`。
- 不做新的动画组件。

---

## 7. 和线索的对照

| 线索 | 落在哪 |
| --- | --- |
| TODO：`stokes-on-manifolds`：格林公式、斯托克斯公式是术语，高斯公式是散度定理的别名，边界走向照记录；不可定向的例子是 `surface-integrals` p7（plan.md:1177） | 3.14 第 3、5、7 条，照做 |
| TODO：`exterior-derivative`：接 curl grad = 0、div curl = 0 和 `potentials`（plan.md:1179：星形区域造势在 p5） | 3.9 第 4、7、8 条，照做；为此前置换成 `potentials` |
| TODO：`manifolds`：第二可数挂 `bases-subspaces`；黎曼度量不标拓扑的 `metric`；流形的边界不是 `closure-interior` 的边界 | 2.3、3.1 第 5 条、4.6、3.14 第 2 条，照做 |
| TODO 批次 29 段：`gauss-bonnet` 引 `euler-characteristic` 的六个锚点，亏格只能旁白 | 3.2 第 6、7 条，照做，不改挂 `surface-classification` |
| 审查报告 `batch-29-topology-euler-characteristic`：三角剖分要求「顶点互不相同、至多共一条边或一个顶点」，测地三角形是不是同一种要说清；`thm-chi-invariant` 只有思路 | 3.2 第 6 条：用同一种剖分，边只要求分段光滑，不要求测地线；写明「光滑的剖分取得到」不证 |
| 审查报告 `batch-29-topology-surfaces`：可定向和有向曲面的关系拓扑没讲，要用就当场说 | `gauss-bonnet` 的证明不用可定向；关系放 3.11 第 3 条，写明不证 |
| plan.md:2992：`gauss-bonnet` 回指 `theorema-egregium` p8、周长公式、`covariant-derivative` p6 p7、`gauss-map` p6、`geodesics` 的测地曲率 | 3.2 第 1、3 条，例 1；`geodesics` 例 1 的「全程累计左拐」、`gauss-map` p6 原来没落到第 3 节里，核稿补进第 1 条、p3；周长公式改由 `ricci-curvature` 接 |
| 审查报告 `batch-28-…-covariant-derivative`（:173）：`gauss-bonnet` 除了 p6，还可以回指 p8 的「帽尖周围缺 $2\pi(1-\sin\alpha)$ 的角」 | 原来漏了，核稿补进 3.2 p6 |
| plan.md:2993：曲面上的距离不证、不可导的局部等距不证、克莱因瓶、求和号照写、常测地曲率唯一 | `riemannian-metrics` 第 7、9 条，`manifolds` 第 9 条，`tensor-fields` 起改用求和约定，`geodesics-on-manifolds` p6（3） |
| 批次 28 决定稿：指标、$\Gamma$ 上一下二、`riemannian-metrics` 讲符号差经 `quadratic-forms` 接上 | 4.3、3.8 第 4 条；「符号差」改叫「号差」，和 `quadratic-forms` 末尾、`four-vectors` 的用法一致，goal 里保留原词「符号差」，讲解说清两种说法 |
| `batch-0` 审查：以后有研究生内容 `riemannian-geometry`、`fiber-bundles`，更深的用更具体的名字 | 霍普夫-里诺、比较定理、上同调、丛都只提名字，留给它们；新 id 没占这两个名字 |
| 交代里的问题：测地偏离归哪 | 归广义相对论 `geodesic-deviation`；这里给出约定下的式子（4.5） |
| 交代里的问题：基灵守恒量归哪 | 原来两节互不在链上。归 `lie-derivative`，改挂 `geodesics-on-manifolds`。广义相对论 `schwarzschild-orbits` 挂的正是 `lie-derivative` |
| 拉格朗日量法求 $\Gamma$、最大对称、三维常曲率度规、度规变号 | 是我为丁加的，不在原线索里 |

交代给的情境候选：地图投影（`cotangent-spaces`、`tensor-fields`、`differential-forms`，避开墨卡托当主例子）、相机和机器人的姿态（`manifolds`、`tangent-spaces`；平面双关节臂用过，换成挖掘机）、热力学状态空间（`cotangent-spaces`、`exterior-derivative`）、流体（`vector-fields-flows`、`tensor-covariant-derivative`）、信息度量（`riemannian-metrics`）、颜色距离（同上）都用了；傅科摆 `covariant-derivative` p7 已用，不用。

---

## 8. 没查到、拿不准的地方

- **分钟**都是估的。数学领域还没有按 120 分钟口径写过的节，9.5 分钟一个锚点偏低（批次 30 的量子力学实际是 10.6 分钟，见 1.1）。最危险的三节：`riemann-curvature`、`riemannian-metrics`、`geodesics-on-manifolds`；其次 `ricci-curvature`（10 个锚点、两条定理证全，只估了 95 分钟）。
- **史实、数据**，写稿时再核，核不了的在那一句末尾括注「（暂找不到来源）」：
  - 有把握：麦克亚当 1942 年、黎曼 1854 年演讲 1868 年刊出、格拉斯曼 1844 年、里奇和列维-奇维塔 1901 年的长文、列维-奇维塔 1917 年、外尔 1918 年、舒梅克 1985 年、埃舍尔 1960 年的《上升与下降》、彭罗斯父子 1958 年、诺特 1918 年、霍夫变换的 $(\theta,\rho)$ 写法 1972 年、高斯 1827 年文章里的三角形（三边约 69、85、107 km，超出约 $14.85''$）、安斯勒 1854 年的求积仪、爱因斯坦 1915 年 11 月 11 日和 25 日两篇。
  - 拿不准：钩针双曲片 1997 年起、笛卡儿手稿的年份、泰勒教学影片的年份、克罗夫顿 1868 年、珀斯–百慕大水声实验的细节（炸药在珀斯外海、百慕大收到是对的；两地几乎互为对径点）、全球年均降水约 1 米（常见数是 990 mm 上下）、木材热导率的典型值、弥散系数的典型值。
- **物理模型的边界**：侧方停车假定轮子不打滑；海啸用浅水波速，忽略色散；冰川和板块的速度场是近似的；台风圆对称；$\nabla_iT^{ij}=0$ 的厚壁管是平面应力或平面应变的弹性解。写稿时各写一句。
- **光滑的三角剖分**、转角定理、对初值的光滑依赖、一般流形上的单位分解，都写「这是定理，这里不证」。
- `vector-field-2d`、`linear-map-2d` 的参数照 plan.md 附录，写稿时核；`gauss-bonnet`、`riemann-curvature` 的图全是静态 SVG，画起来费工。
- 验算只跑了数值，难题、思考题的论证没有另请人推过一遍；`riemann-curvature` p7、`geodesics-on-manifolds` p7、`exterior-derivative` p8 的说法写稿时要自己从头推。

---

## 9. 核稿记录

2026-12-23，另开的会话独立核。数用自己写的 node 脚本算（scratchpad `check-b32-bing/`：`num.mjs`、`curv.mjs`、`v.mjs`、`extra.mjs`；曲率由度规数值差分直接算，不套稿子的公式），链用认新前置的 `chain2.mjs`。下面按小节和题号指位置。

### 9.1 改了什么

1. `integration-on-manifolds` p4：$0.391$ → $0.196$。$\int_0^{\pi/3}\sin^2\chi\,\dd\chi\big/\int_0^\pi\sin^2\chi\,\dd\chi=\frac{0.307093}{1.570796}=0.1955011$，原来的数正好大一倍（分母只算了半个球面）。
2. 前置缺两处（第 2.3 节加了两行，第 0、6 节的计数 11 → 13）：`tangent-spaces` 加线性代数 `kernel-image`，`vector-fields-flows` 加多变量微积分 `taylor-multivariable`。加完重算：没有环，多余前置 0，全站层级变的还是稿子写的那三节，九波不变。
3. `vector-fields-flows` 的 `thm-commuting-flows`：「在都有定义处可交换」不对，改成局部可交换，两个场都完备时才处处成立；反例写进去了（二叶覆盖上两条路的辐角差 $2\pi$，算过）。
4. `tensor-covariant-derivative` 开头和例 1：「正北风（往北吹）」→「南风（从南往北吹）」。北风是从北边来的风。
5. `exterior-derivative` p4：「绕山步道」→ 塔里的盘旋坡道。山坡上每个水平位置只有一个高度，绕一圈不会升高。数不变。
6. `exterior-derivative` 误区「$\dd(\omega\wedge\omega)=0$」删掉：维数不超过 4 时它总是对的。
7. `differential-forms` p6：加「常系数」（一点处）的条件。
8. `riemann-curvature` p7：加「只在平面里变形」「板上没有洞」两个条件。
9. `riemannian-metrics`：p5 写明不用紧致怎样证（紧致不在链上）；正态分布、标准差不在链上，写明用白话加链接。
10. `geodesics-on-manifolds` p4、`lie-derivative` p3、`ricci-curvature` 的图：双曲函数不在链上，写明放题干、加链接，讲解不用。
11. `stokes-on-manifolds` 开头：针尖描的是地图上的湖，不是真的湖。
12. 写漏的条件：`vector-fields-flows` p3「上升途中的漂移不计」、p6 转角和迹的关系当已知；`exterior-derivative` p3「$b$ 不随温度变」、庞加莱引理「中心取作原点」；`integration-on-manifolds` 的体积形式「在合乎定向的卡里」。
13. 第 4.1 节：`change-of-variables#thm-change-of-variables` 只陈述了两个、三个变量，用到 $n$ 个变量时要写一句。
14. 第 1.1、8 节的篇幅尺子：量子力学批次 30 的 22 节是平均 7.9 个锚点、83 分钟、10.6 分钟一个，原来把 5 节旧短节平均进去了。
15. 线索补三条，都进 `gauss-bonnet`：`geodesics` 例 1 的累计左拐、`gauss-map` p6（第 7 节说接了，第 3 节里没有）、`covariant-derivative` p8 帽尖的角亏（漏了）。
16. `lie-derivative` 术语「最大对称 `ricci-curvature` 也用」：那一节链上没有 `lie-derivative`，改成只能当旁白。

### 9.2 设计上的意见（没有改，写代码的会话定）

1. **八道题和讲解、例题撞了**，按第 2.8 条要换。字母表都不用动，下面的数算过：
   - `tangent-spaces` p1（和例 1 同一个算式）→ ◆ 船的经度每小时加 $0.02$、纬度加 $0.01$（弧度），此刻北纬 $60^\circ$；海图坐标 $x=\varphi$，$\frac{\dd y}{\dd\lambda}=\frac1{\cos\lambda}$（题干给出）。海图上的速度分量 $(0.02,0.02)$。
   - `vector-fields-flows` p1（讲解第 1 条换数）→ $X=\partial_x+y\partial_y$，把 $(1,3)$ 在 $t=\ln2$ 时带到 $(1+\ln2,\,6)=(1.693,6)$。p4 第二项（讲解第 6 条的例子）→ $x\partial_x$ 与 $x\partial_y$（李括号 $x\partial_y$，不可交换）。
   - `tensor-fields` p3（和例 2 同一个算式、同一个角）→ ◆ 反过来问：仪器量得 $D^{xx}=0.65$、$D^{xy}=0.606$、$D^{yy}=1.35$（$10^{-3}\,\mathrm{mm^2/s}$），纤维在 $xy$ 平面里。求纤维和 $x$ 轴的夹角、沿纤维的弥散系数：$60.0^\circ$、$1.70$。
   - `differential-forms` p3（和例 1 同一个算式）→ ◆ 桅杆竖直、高 3，帆杆水平、长 2，风 $(3,4,0)$：帆杆和 $x$ 轴成多少度（$0^\circ$ 到 $180^\circ$）时没有空气穿过，穿过最多时每秒多少：$53.13^\circ$、$30\,\mathrm{m^3}$。
   - `integration-on-manifolds` p2 末一项 → 「能用两张坐标卡盖住、重叠处分成两片的流形」，题干改「哪些一定可定向」（圆柱面可以，莫比乌斯带不行）。
   - `lie-derivative` p4 → B 平面上 $(2-y)\partial_x+(x-1)\partial_y$，C 半平面上 $(x^2-y^2)\partial_x+2xy\,\partial_y$，E 圆柱面上 $\partial_\varphi+2\partial_z$；A、D 不动。
   - `ricci-curvature` p2 末一项 → 「二维里 $R_{ij}=3g_{ij}$，则 $K=3$」。
2. **思考题的结论被误区先说掉**：`ricci-curvature` 误区「三维对，四维不对」就是 p8 后半，`riemann-curvature` 误区「小方块走不拢就是曲率」就是 p8。照第 2.8 条，误区换别的，或把说过的一半写进题干。
3. **和别的领域撞的两处**（不在链上，不算违规）：`manifolds` p7 和分析力学 `rigid-body-kinematics` p8 问的几乎一样（三个角在哪失效、换三个角行不行、四元数好在哪）。建议那三问当已知并加链接，p7 只问「软件怎样在两张卡之间切换」和「多出的约束各有几条」。`exterior-derivative` p3 的橡皮筋和热学 `free-energy-criteria` p7 是同一个推导，建议换成别的状态面，或在解答末尾链过去说明用的办法不同。
4. **情境的严口径**：每节恰好 4 道 ◆ 的有 12 节，没有余量。`levi-civita-connection` p3（虫洞）、`integration-on-manifolds` p4（球面宇宙）去掉故事照样成立，严格数各只剩 3 道；`cotangent-spaces` p1、`stokes-on-manifolds` p1 也是，但那两节还够。建议这两节各补一道。
5. **goal 里的「符号差」**：`quadratic-forms` 把「符号差」定成 $p-q$ 这个数，又写明物理说的「号差」不是一回事。`riemannian-metrics` 的 goal 反正要改，建议直接写「号差」。
6. **`riemann-curvature` 的退路不太够**：把截面曲率挪给 `ricci-curvature`，那一节已有 10 个锚点、两条全证。建议备一个拆法：前一节留定义、分量、三种意思，后一节讲对称性、计数、截面曲率、平坦（例如 `curvature-symmetries`）。新 id 撤不回，真写过 120 分钟再问用户。
7. **八道多选题没写全选项**（`gauss-bonnet`、`cotangent-spaces`、`tensor-fields`、`levi-civita-connection`、`tensor-covariant-derivative`、`geodesics-on-manifolds`、`stokes-on-manifolds`、`riemann-curvature` 的 p2），字母没法核，写稿、审查时逐项过。

### 9.3 核过没问题的

- **数**：除 9.1 第 1 条，简单题、中等题写出的数都对，位数也对。`gauss-bonnet` 例 1 我取城市坐标算得 $115.90^\circ$、$36.82^\circ$、$47.10^\circ$，和稿子差在百分位（坐标取法不同），面积都是 $1.40\times10^7\,\mathrm{km}^2$；写稿时把用的经纬度写出来。高斯的三角形按平面面积算是 $14.89''$。
- **曲率的约定**：$S^2$、$S^3$、$S^2\times S^2$、$S^2\times\R$、双曲半平面、$\frac{\dd r^2}{1-kr^2}+r^2\dd\Omega^2$ 数值算过，正负号、大小都和稿子一致；$EK=R^2{}_{121}$、$\Gamma=0$ 处的二阶导数公式（随机度规）、小回路的转向、不定度规下 $\nabla^iG_{ij}=0$、整体变号只变 $R$ 的符号，都对上。弱场 $R_{00}\approx\nabla^2\Phi/c^2$ 在 $(+,-,-,-)$ 下是正的，第 4.5 节场方程的正号成立。
- **别的约定**：李括号和四步缺口的正负号（换了一对场数值试过）、科斯居尔公式、$\dd\omega(X,Y)$ 不带 ½、诱导定向、求积仪的 $\dd x\wedge\dd y=\ell\,\dd\eta$（拿一条闭曲线数值积分对过）都前后一致。
- **第 4.4 节的表**逐行想过，没有错。
- **锚点**：第 3、4 节引的已写小节的锚点都存在，说的是那件事；条件要补的只有换元公式一条。
- **拿不准的史实**：凭已有知识，克罗夫顿 1868 年、泰勒的影片是 20 世纪 60 年代、珀斯到百慕大 1960 年，都和我知道的一致；没有来源可查，仍照稿子第 8 节的办法写。
- **三道点名要重推的思考题**：`exterior-derivative` p8 成立（每个三角形、每一圈的对数之和都是零，才标得出价格；要假定买卖同价、没有手续费）；`geodesics-on-manifolds` p7 成立；`riemann-curvature` p7 补了两个条件。
- **拆节**：两个新节都该建。没有哪两节该并。
