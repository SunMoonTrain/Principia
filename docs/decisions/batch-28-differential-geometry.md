# 批次 28 决定稿：微分几何 12 节（重做）

2026-12-13 重做。原稿（2026-11-25，备份目录 `b28/decisions-differential-geometry.md`，写代码的会话全照推荐批了）丢了，这一份按仓库里留下的线索（`TODO.md` 第 7–18、49、258–266、276、279 行，`docs/plan.md` 第 976、1176–1179、1483、2862、2911 行）和现在的文件重新调研、起草。和线索对不上的地方单列在第 7 节。

只调研、不动内容：这一份里写的大纲改动、术语表条目、收尾改动，都要用户批了以后，由落盘的会话照做。

**勘误和补充**（写稿、审查时发现的，写代码的会话记；正文原话不改，以这里为准）：

- 第 3.5 节例 1 的恒向线方程写成 $\varphi'\sin\theta=\cot\alpha\cdot\theta'$，错。$\alpha$ 从经线量起时应是 $\varphi'=-\frac{\tan\alpha}{\sin\theta}\theta'$（$\alpha=0$ 是经线）。`first-fundamental-form` 已照对的写，审查核过。
- 第 3.5 节第 4 题把怀俄明州、科罗拉多州的面积写反了：科罗拉多更大。已写成「怀俄明是科罗拉多的几倍」，答案 0.941。
- 「局部参数化」的统一说法：`regular-surfaces#def-regular-surface` 的定义要求像恰好是曲面落在某个小球里的部分，竖条、扇形、去掉一条母线的圆锥面照字面不算。`first-fundamental-form#def-wide-parametrization` 放宽了：满足那里 (1)–(4)、像落在 $S$ 上的参数化都叫局部参数化。后面的 `second-fundamental-form`、`gauss-map`、`christoffel-symbols`、`theorema-egregium`、`covariant-derivative`、`geodesics` 用到整块参数化（如整个去掉一条经线的球面）时，按这个锚点引，不再各自解释。
- 各节安排里写「标链上别的领域的术语」的地方（如第 3.1、3.4 节），和第 5.5 节、plan.md「术语规范」矛盾，以后者为准：链上别的领域的术语不标，第一次出现括注英文。
- 第 3.6 节第 7 题草案说「$\mathrm{II}$ 是正定」和法向量取哪一侧无关，不对：法向反过来时正定变负定，应说「定号」。`second-fundamental-form` 正文写的是对的。
- 第 3.6 节的情境和题目和正文出入较大（开头改用水准测量，例 2 改成斜切圆柱，第 2 到 7 题都换过），理由在那一节的审查报告里，审查逐处认可；后面 `gauss-map`、`principal-curvatures` 写稿时以已写的正文为准，别再用稿里已经被换掉的例子去接。
- 记号补充：`second-fundamental-form` 里离切平面的高度记 $h$，系数矩阵记 $B$，$H$ 留给平均曲率。
- 第 3.2 节开头的问题（方向盘打多少和车速有没有关系）：对真车不成立，轮胎有侧偏。`curvature` 已写成理想模型（轮子只沿自己的朝向滚），另起一段说真车开快了要多打一点。
- 形状算子的符号：`gauss-map` 取 $W_p=-\dd\vb n$，$\vb n$ 取局部参数化自带的那一个，这样 $W_p(\vb w_1)\cdot\vb w_2=\mathrm{II}(\vb w_1,\vb w_2)$；坐标下的矩阵记 $[W_p]=\mathrm I^{-1}\mathrm{II}$，自伴写成坐标是 $\mathrm I[W_p]$ 对称。$\det W_p$、$\operatorname{tr}W_p$ 和基的取法无关（`gauss-map` 讲解里链了 `diagonalization#thm-similar-charpoly`），`principal-curvatures` 直接接着用。`gauss-map` 没有起名「高斯曲率」，第 6 题（球面像面积之比趋于 $|\det W_p|$）留给 `principal-curvatures` 回指。
- 第 3.7 节（`gauss-map`）的例题、题目和正文出入较大（例 1 改成卷芯的两组参数，第 1、2、5、7 题换过），理由在那一节的审查报告里；稿里说的 $z=xy$ 在 $(1,0)$ 处那个点本节没用，留给 `principal-curvatures` 例 1。
- 第 3.9 节（`christoffel-symbols`）第 3 题草案借了 `principal-curvatures` 例 2 的环面坐标，那一节不在链上，正文没用。第 3.9 节用 $\varphi$ 写极坐标，会和球面的经度 $\varphi$ 撞字母，正文的极角改用 $\psi$。球面用余纬 $\theta$、经度 $\varphi$。
- 第 3.8 节（`principal-curvatures`）把肥皂泡内外的压强差写成 $\Delta p=2\gamma|H|$，少了一个 2 倍：肥皂泡的膜有里外两层液面，应为 $4\gamma|H|$（半径 $R$ 的泡是 $\frac{4\gamma}R$）。正文第 8 题写的是对的。同一节第 4 题草案的白话「两毫米的十分之二」应为「一毫米的十分之二」，正文换了题。脐点、椭圆点等这一节都没有起名。法曲率的欧拉公式里角从较小主曲率的方向量起。
- 第 3.11 节（`covariant-derivative`）让平行移动的存在唯一链 `existence-uniqueness`：那条只保证局部有解，这里要整段路上都有解，正文链的是 `math.ode.first-order-systems#thm-linear-system-space`（线性方程组在整个区间上唯一可解）。这一节没用「内蕴」「和乐」，没定义测地线；「沿大圆匀速走，速度沿自己平行」是当场算出来的。第 6 题题号没挪。傅科摆只括注了英文，等牛顿力学那条术语进表以后再标。
- 第 3.10 节（`theorema-egregium`）：第 6 题草案就是 `first-fundamental-form` 第 7 题（2），正文只问新的（等角地图的 $K$ 式子、面积放大倍数没有内部最大值）；第 3 题草案的答案 25.8 km 和第 8 题的 0.0258 km 是同一串数字，正文第 3 题改成 2000 km 的一圈（约 205 km）；第 2 题的选项、第 4 题的情境照已写小节换过。稿子没提「从局部等距到 $E$、$F$、$G$ 相同的一对参数化」不是一步就有（`first-fundamental-form` 的局部等距没要求可导），正文写了「这里不证」。
- 第 3.12 节（`geodesics`）：开头和例 1 的「沿纬线往东要一直往左拐」`christoffel-symbols` 例 2 已经得出，正文改成温哥华到巴黎（都在北纬 49° 附近）、给出拐多少（$\kappa_g=\frac{\cot\theta_0}a$）并回指；例 2 改成算大圆起飞的航向和最北到哪里；第 2 题草案的答案 $\sqrt3$ 和 `second-fundamental-form` 第 2 题撞数，换成倾斜的赛道上带符号的 $\kappa_g$；第 4 题的纸帽换成蛋筒。测地线方程的局部存在唯一链的是 `math.ode.existence-uniqueness#thm-systems`；测地线能不能一直延长取决于曲面本身，和方程是不是线性的无关。$\kappa_g$ 的符号用 $\vb n\times\vb T$ 定。
- 莫比乌斯带在 `gauss-map` 只括注了英文，没有标记（`gauss-map/lesson.md:43`、第 7 题题干）；它在向量微积分 `surface-integrals` 里有没有进表、要不要补标，收尾时看。

文中约定：

- 行号照 2026-12-13 `main`（`acf8663`）的文件。`小节:行号` 指那一节的 `lesson.md`；`小节 pN` 指那一节的第 N 题；`#锚点` 指锚点。
- 层级照 `compiler/graph.ts`（层级 = 最长前置链，显示的「第 N 层」= 层级 + 1），用我写的脚本试算（scratchpad 的 `levels.mjs`、`final.json`，不在仓库里；落盘时用 `closure.mjs` 或构建再核一遍）。
- 「我替你定的」：能自己定的小事，按推荐写进正文，用户不同意可以直接改。
- 字数预算按 plan.md:48 的尺子：数学按讲解加例题的汉字 ÷ 52，`minutes` × 52 = 汉字上限。

---

## 1. 这一批写哪几节

微分几何现有 26 节大纲，这一批写曲线论和曲面论到测地线为止的 11 节，加上从 `second-fundamental-form` 拆出的新节 `gauss-map`，共 12 节，约 333 分钟。`proofPolicy` 照领域的 `sketch`。剩下 14 节里，`gauss-bonnet` 卡在拓扑 `euler-characteristic`（批次 29 以后），`manifolds` 起 13 节卡在拓扑 `hausdorff`、`continuous-maps` 之外还彼此相连，留给以后的批次。

按前置顺序（同一步的节互不为前置，可以同时开写）：

| 步 | id | 标题 | goal（一句话） | 直接前置（最少） | 层 | 分钟（汉字） | 新概念 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | `regular-curves` | 正则曲线与弧长参数 | 会判断曲线是否正则，并把曲线改写成以弧长为参数。（不变） | 多变量微积分 `space-curves`、单变量微积分 `higher-derivatives`（新加） | 14 | 26（1352） | 正则曲线；弧长参数化（连同参数变换） |
| 1 | `regular-surfaces` | 正则曲面与切平面 | 会判断参数曲面或等值面是否正则，并求它在一点的切平面。（不变） | 多变量微积分 `parametric-surfaces`、`inverse-implicit`、`gradient`（新加） | 16 | 28（1456） | 正则曲面（连同局部参数化）；正则值 |
| 2 | `curvature` | 曲线的曲率 | 会计算平面曲线和空间曲线的曲率，并把它解释成切向量转动的快慢。（不变） | `regular-curves`、线性代数 `cross-product`（从 `frenet-frame` 挪来） | 15 | 28（1456） | 曲率；主法向量与密切圆 |
| 2 | `first-fundamental-form` | 第一基本形式 | 会求曲面的第一基本形式，用它计算曲面上曲线的长度、夹角和区域的面积，并判断两张曲面能否局部等距地对应。（改） | `regular-surfaces`、线性代数 `quadratic-forms`（新加） | 17 | 27（1404） | 第一基本形式；局部等距 |
| 3 | `frenet-frame` | 挠率与弗雷内公式 | 会求空间曲线的弗雷内标架和挠率，并用弗雷内公式描述曲线的弯曲和扭转。（不变） | `curvature`（`cross-product` 挪走） | 16 | 28（1456） | 副法向量与弗雷内标架；挠率 |
| 3 | `second-fundamental-form` | 第二基本形式与法曲率（改题） | 会求曲面的第二基本形式，并用它求曲面上曲线的法曲率。（不变） | `first-fundamental-form`、`curvature`（不变） | 18 | 28（1456） | 第二基本形式；法曲率 |
| 4 | `gauss-map` | 高斯映射与形状算子（新节） | 会求曲面的高斯映射，用形状算子描述单位法向量怎样随位置转动，并说明形状算子是自伴的。 | `second-fundamental-form`、多变量微积分 `surface-integrals` | 19 | 26（1352） | 高斯映射；形状算子 |
| 4 | `christoffel-symbols` | 曲面上的克里斯托费尔符号 | 会由第一基本形式算出克里斯托费尔符号，并知道它们描述切标架怎样随位置变化。（不变） | `second-fundamental-form`（不变） | 19 | 27（1404） | 克里斯托费尔符号 |
| 5 | `principal-curvatures` | 主曲率、高斯曲率与平均曲率 | 会把形状算子对角化求出主曲率，并计算高斯曲率和平均曲率。（不变） | `gauss-map`（`second-fundamental-form`、`spectral-theorem` 都换掉，后者经 `first-fundamental-form` → `quadratic-forms` 仍在链上） | 20 | 29–30（1508–1560，偏紧） | 主曲率与主方向；高斯曲率与平均曲率 |
| 5 | `covariant-derivative` | 协变导数与平行移动 | 会计算曲面上的切向量场沿曲线的协变导数，并判断一个向量场是否沿曲线平行移动。（不变） | `christoffel-symbols`（不变） | 20 | 28（1456） | 协变导数；平行移动 |
| 6 | `theorema-egregium` | 高斯绝妙定理 | 知道高斯曲率只依赖于第一基本形式，并据此解释为什么地图不能保持所有的距离。（不变） | `christoffel-symbols`、`principal-curvatures`（不变） | 21 | 29（1508，偏紧） | 内蕴量（定理本身不算概念） |
| 6 | `geodesics` | 测地线 | 会用克里斯托费尔符号写出曲面上的测地线方程，用测地曲率判断曲线是不是测地线，并说明它和变分法里的测地线是一回事。（改） | `covariant-derivative`、变分法 `holonomic-constraints`（新加） | 21 | 28（1456） | 测地线（本领域的定义）；测地曲率 |

最长的链 6 步（`regular-surfaces` → `first-fundamental-form` → `second-fundamental-form` → `gauss-map` → `principal-curvatures` → `theorema-egregium`），曲线三节只有 3 步，可以先写完。

跨领域前置都已 `reviewed`：`space-curves`、`higher-derivatives`、`parametric-surfaces`、`inverse-implicit`、`gradient`、`surface-integrals`、`cross-product`、`quadratic-forms`、`holonomic-constraints`。这 12 节的链上没有批次 27 和抽象代数的节，不用等别的领域。

---

## 2. 大纲改动清单

### 2.1 撤不回的（新 id）

1. **新建 `math.differential-geometry.gauss-map`「高斯映射与形状算子」**（撤不回）。
   - 现在：没有这一节；`second-fundamental-form` 的标题是「高斯映射与第二基本形式」，goal 却只写第二基本形式和法曲率，高斯映射、形状算子、自伴都没地方放。
   - 改成：新节，goal「会求曲面的高斯映射，用形状算子描述单位法向量怎样随位置转动，并说明形状算子是自伴的。」，前置 `second-fundamental-form`、`math.vector-calculus.surface-integrals`（有向曲面、莫比乌斯带在那里），第 19 层，`status: outline`。
   - 理由：原题四样新东西（高斯映射、第二基本形式、法曲率、形状算子），估 38–42 分钟；`principal-curvatures` 的 goal 要「把形状算子对角化」，形状算子必须在它前面讲。拆开以后两节各 2 个新概念。排在 `second-fundamental-form` 之后（不是之前）的理由见第 6 节第 1 条。
   - 下游影响：`principal-curvatures` 改挂它（第 19 → 20 层），`theorema-egregium` 跟着第 20 → 21 层；别的节层级不变。`progress/` 里有没有微分几何的记录我没能查（见第 8 节）；新建不改已有 id，按 plan.md:106 不需要迁移脚本。

### 2.2 改名、改 goal（撤得回）

2. `second-fundamental-form` 标题「高斯映射与第二基本形式」→「第二基本形式与法曲率」；id、goal、前置不变。理由：高斯映射挪到新节。
3. `first-fundamental-form` goal 末尾加「并判断两张曲面能否局部等距地对应」。理由：局部等距在这一节起名（线索：局部等距自己定义，不链拓扑），`theorema-egregium` 要用。
4. `geodesics` goal「会写出曲面上的测地线方程，并找出球面和圆柱面上的测地线。」→「会用克里斯托费尔符号写出曲面上的测地线方程，用测地曲率判断曲线是不是测地线，并说明它和变分法里的测地线是一回事。」理由：球面、圆柱面的测地线变分法 `holonomic-constraints` 例 1、例 2 已经求过，挂上它以后不能再当主例子重做（plan.md:357「例题也别重做链上小节的……」的同一个道理）；测地曲率是 `gauss-bonnet` 要的。

### 2.3 前置改动（撤得回）

本领域这一批的：

5. `regular-curves` 加 `math.calculus.higher-derivatives`（0 → 0 层变化）。理由：正则曲线要求各阶导数连续，`curvature` 要 $\vb r''$；按 plan.md:2945，一元函数的二阶导数不是基础词，链上要有 `higher-derivatives`，现在没有（我用脚本查过：`regular-curves`、`curvature` 的链上都没有它）。
6. `regular-surfaces` 加 `math.vector-calculus.gradient`（层级不变）。理由：正则值的判别和「$\nabla f$ 垂直于切平面」要用梯度，现在链上没有（`inverse-implicit` 不经过 `gradient`）。
7. `curvature` 加 `math.linear-algebra.cross-product`，`frenet-frame` 去掉它（两节层级都不变）。理由：空间曲线的曲率公式 $\kappa=\frac{|\vb r'\times\vb r''|}{|\vb r'|^3}$ 在 `curvature` 里，叉积不在它的链上。
8. `first-fundamental-form` 加 `math.linear-algebra.quadratic-forms`（层级不变）。理由：第一基本形式是正定二次型（`quadratic-forms#def-positive-definite`）；`principal-curvatures` 要用 $\det(\mathrm{II}-\kappa\,\mathrm I)=0$（`quadratic-forms` p7 的同时对角化，线索里说「要用就写进讲解或加前置」）；`riemannian-metrics` 讲符号差也要惯性定理，经这里接上。
9. `principal-curvatures` 前置由 `second-fundamental-form`、`math.linear-algebra.spectral-theorem` 改成 `gauss-map`。理由：形状算子在 `gauss-map`；`spectral-theorem` 经 `first-fundamental-form` → `quadratic-forms` 仍在链上，留着会被构建报成多余前置。
10. `geodesics` 加 `math.calculus-of-variations.holonomic-constraints`（层级不变）。理由：这一节要说明本领域的定义和变分法 `holonomic-constraints#def-geodesic` 是一回事，并引那里的例 1、例 2（换一种方法重讲别的领域讲过的东西，照 plan.md:50 把那一节列为前置）。是不是这样做，见第 6 节第 2 条。

本领域没写到的 14 节里受影响的：

11. `geodesics-on-manifolds` 去掉 `math.calculus-of-variations.euler-lagrange`（层级不变，第 23 层）。理由：第 10 条以后它经 `geodesics` → `holonomic-constraints` 推得出来，留着构建报多余前置。只有第 10 条照做时才改。
12. 其余 13 节（`manifolds`、`tangent-spaces`、`cotangent-spaces`、`tensor-fields`、`vector-fields-flows`、`differential-forms`、`exterior-derivative`、`stokes-on-manifolds`、`riemannian-metrics`、`levi-civita-connection`、`lie-derivative`、`riemann-curvature`、`ricci-curvature`）和 `gauss-bonnet`：id、标题、goal、前置、层级都不变。顺带记下：
    - `gauss-bonnet`（第 22 层不变）：局部公式要的测地曲率由这一批的 `geodesics` 起名、进表，它不用另起。
    - `riemannian-metrics`：「度规」「黎曼度量」不标拓扑的 `metric`（线索）；正定、符号差经 `first-fundamental-form` → `quadratic-forms` 在链上。
    - `manifolds`：「局部参数化」在 `regular-surfaces` 起名，那边的「坐标卡」说明是它的推广。
    - `levi-civita-connection`：由度量算克里斯托费尔符号，记号接这一批的 $g_{ij}$、$\Gamma^k_{ij}$（第 4.3 节）。

别的领域指向这里的前置：广义相对论 6 节（`spacetime-metric` ← `riemannian-metrics`、`geodesic-equation` ← `geodesics-on-manifolds`、`stress-energy-curved` ← `levi-civita-connection`、`geodesic-deviation` ← `riemann-curvature`、`einstein-field-equations` ← `ricci-curvature`、`schwarzschild-orbits` ← `lie-derivative`）指的都不是这一批的节，层级全不变。别的领域不用改前置。

试算汇总（全站 700 多节，改前、改后多余前置都是 0）：层级变的只有 `principal-curvatures` 19 → 20、`theorema-egregium` 20 → 21，加上新节 `gauss-map` 第 19 层。

---

## 3. 每节的内容安排

通用要求（每节都照做，下面不重复）：

- 「句子和情境」照 plan.md:286–301：每个引入概念的例子、每道例题有真实情境；8 道题至少 4 道有情境，两道思考题至少一道接历史或现实的真问题；纯计算、纯证明的留 2–4 道。下面每节列了候选情境，写稿员挑；标「拿不准」的史实写稿时删掉或改稳妥的说法。
- 证明照 `sketch`：讲解给思路（包在 `:::proof` 里、以 `**证明思路**：` 开头），完整的放难题，讲解里注明「证明见 pN」。
- 图：动画组件只有 FunctionPlot（只画 $y=f(x)$）、PhasePortrait、VectorField2D、LinearMap2D 能用；Surface3D、ParticleMotion、Construction 还没实现（plan.md 附录），不要用。曲面、空间曲线一律画静态 SVG（斜视图，画布宽 580–680）。
- 题目别重问链上已写小节问过的（下面每节列了要避开的）；简单题、中等题的答案别是讲解、例题里算过的数或公式换一个数一步代入。
- 题号别列死：下面的 p1–p8 是草案，写稿员可以换题，但同一节别的地方引用的题号要跟着对。

### 3.1 `regular-curves` 正则曲线与弧长参数（第 14 层，26 分钟，1352 字）

- **要回答的问题**：跑步软件记下一条轨迹，中间你在红灯前站了一分钟。路线还是那条光滑的路，可「位置随时间」的函数在那一分钟里出了什么毛病？软件怎样只按路程把轨迹重新排一遍？
- **讲解主线**：
  1. 先例子：同一段路，两种记录方式（按时间、按里程桩）；停下来的那段 $\vb r'(t)=\vb 0$。回指已写的尖点：摆线落地处（单变量微积分 `parametric-curves:86`）、$(t^3,t^2,0)$（`space-curves:86`），说明速度为零时轨迹可能有尖角，也可能没有（$(t^3,t^3)$ 画的是直线）。
  2. 定义正则曲线：$\vb r$ 有各阶连续导数，且 $\vb r'(t)$ 处处不为零。为什么：切线方向处处有定义，后面的曲率要二阶、挠率要三阶导数，所以这一领域干脆要各阶。边界情况：正则是参数化的性质，不是轨迹的性质（$(t^3,t^3)$ 与 $(t,t)$）；正则曲线可以自交（笛卡儿叶形线那样的「8」字也行）。
  3. 和多变量微积分「光滑曲线」（`space-curves#def-tangent-vector`：导数连续、处处不为零）的关系：正则曲线都是光滑曲线；光滑曲线只要一阶，「一阶正则」。本领域正文里出现「光滑曲线」时就指那一条，标 `math.vector-calculus.smooth-curve`（线索要说清的关系）。
  4. 参数变换：$t=\varphi(u)$，$\varphi$ 各阶导数连续、$\varphi'\ne0$；保向（$\varphi'>0$）与反向。正则性在参数变换下不变。
  5. 定理：正则曲线都能改写成以弧长为参数，$|\vb r'(s)|=1$；两种弧长参数只差 $s\mapsto\pm s+c$。证明思路：$s'(t)=|\vb r'|>0$，严格增，反函数可导（单变量微积分 `implicit-differentiation#thm-inverse-derivative`，链上）、导数 $\frac1{|\vb r'|}$，再用链式法则。完整证明见 p5。
  6. 为什么有用：按弧长走，速率是 1，$\vb r''$ 只反映形状（`space-curves:55` 那句话在这里兑现）；顺带回指 `space-curves` 例 2：$|\vb r'|=1$ 推出 $\vb r''\perp\vb r'$，下一节要用。
- **例题**：例 1 悬链线 $y=a\cosh\frac xa$ 的弧长参数：$s=a\sinh\frac xa$，反解得 $x=a\operatorname{arsinh}\frac sa$（查过：`hyperbolic-functions`、`arc-length`、`beltrami-identity` 都没算过悬链线的弧长）。情境：挂着的链条按「从最低点量起的链长」标号。例 2 绕圆跑道、表停过一下的 $\vb r(t)=R(\cos t^3,\sin t^3)$：在哪里不正则，换 $u=t^3$ 以后正则，再改成弧长参数。
- **图**：SVG，同一条曲线上两组点：按相等的时间间隔（疏密不均，停下处挤成一团）和按相等的路程（均匀，像里程桩）。
- **情境候选**：跑步软件的「移动时间」与轨迹；公路里程桩（桩号就是弧长参数）；车轮边上一点的摆线（已写，只回指）；悬链线的链长；海岸线有多长（p8）。
- **术语**：进表 `math.differential-geometry.regular-curve` 正则曲线 regular curve；`math.differential-geometry.arc-length-parametrization` 弧长参数化 arc-length parametrization（别名「以弧长为参数」，我替你定的：本领域自己起名、进表，不把多变量微积分 `space-curves#def-arc-length-parameter` 那个只有锚点的词进那边的表，免得把 `space-curves` 退回 `written`）；`math.differential-geometry.reparametrization` 参数变换 reparametrization。只加锚点：奇点（singular point，$\vb r'=\vb 0$ 的参数值；只这一节用）。
- **8 道题草案**：
  - p1 简单（多选）：哪些参数化在 $\R$ 上正则：$(t^3+t,\ t^2)$、$(t^2,\ t^5)$、$(\cos t,\ \sin t,\ t)$、$(t^3,\ t^3)$、$(e^t,\ e^{-t})$。别用 `parametric-curves` p7、`space-curves` p7 用过的 $(t^3,t^2)$、$(t^2,t^4)$、$(t^3,t^6)$。
  - p2 简单：倒车的车，直路上 $x(t)=t^3-3t$，$t$ 从 $0$ 到 $2$，里程表走了多少（答案 6，位移只有 2）；不正则的点正是掉头处。情境：里程表与位移。
  - p3 中等：圆的渐开线 $\vb r(t)=(\cos t+t\sin t,\ \sin t-t\cos t)$，从 $t=0$ 量起弧长为 $8$ 时 $t$ 是多少（答案 4）；情境：齿轮齿廓是渐开线（真实）。
  - p4 中等：万花尺画出的三尖内摆线 $(2\cos t+\cos2t,\ 2\sin t-\sin2t)$，在 $[0,2\pi)$ 里有几个不正则的点（答案 3，`exact`）。
  - p5 难：把弧长参数化定理证完整：存在、各阶导数连续、两种弧长参数只差 $\pm s+c$。
  - p6 难：证明正则平面曲线在每一点附近能写成 $y=f(x)$ 或 $x=g(y)$ 的图像，所以没有尖角。
  - p7 思考：$\vb r(t)=(\operatorname{sgn}t\,e^{-1/t^2},\ e^{-1/t^2})$（$t=0$ 处补成原点）各阶导数都连续，画出的却是带直角的折线。为什么定义里各阶可导还不够、非要 $\vb r'\ne\vb 0$？换参数能不能让它正则？
  - p8 思考（现实/历史）：海岸线有多长。曼德博 1967 年在《科学》上发表《英国的海岸线有多长？》。用越来越短的尺子量，正则曲线的折线长度收敛到弧长，海岸线却越量越长：弧长的定义里哪一条假设在海岸线上不成立？
- **篇幅风险**：低。弧长参数化的证明只给思路。

### 3.2 `curvature` 曲线的曲率（第 15 层，28 分钟，1456 字）

- **要回答的问题**：悬链线越往两边越陡，是不是也「弯得越厉害」？开车过弯，方向盘该打多少，由路的什么量决定？
- **讲解主线**：
  1. 先例子：过弯的车。速度方向（单位切向量 $\vb T$）在转；转得快慢按每米转多少弧度量才和车速无关。圆：每走 $1$ 米转 $\frac1R$ 弧度。
  2. 定义（弧长参数）：曲率 $\kappa(s)=|\vb T'(s)|=|\vb r''(s)|$。为什么用弧长：换参数不变。边界情况：直线 $\kappa\equiv0$；拐点处平面曲线 $\kappa=0$。
  3. $\kappa>0$ 时主法向量 $\vb N=\frac{\vb T'}\kappa$（指向弯的那一侧，和 $\vb T$ 垂直，由上一节的 $\vb r''\perp\vb r'$）；曲率半径 $\frac1\kappa$、曲率中心 $\vb r+\frac1\kappa\vb N$、密切圆。为什么叫密切：和曲线二阶贴合（只叙述）。
  4. 一般参数的公式：$\vb r'=v\vb T$，$\vb r''=v'\vb T+v^2\kappa\vb N$，叉乘得 $\kappa=\frac{|\vb r'\times\vb r''|}{|\vb r'|^3}$（证明思路，完整见 p5）。物理读法：加速度的法向分量是 $\kappa v^2$，就是向心加速度（中学物理的词，不括注、不标）。
  5. 平面曲线：有向曲率 $k=\frac{x'y''-x''y'}{(x'^2+y'^2)^{3/2}}$，左拐为正；图像 $y=f(x)$ 时 $\kappa=\frac{|f''|}{(1+f'^2)^{3/2}}$。读法：$f''$ 大不等于弯得厉害，分母里的陡度会把它压下去。
- **例题**：例 1 悬链线 $y=a\cosh\frac xa$：$\kappa=\frac1{a\cosh^2(x/a)}$，越往两边越小；用上一节的弧长写成 $\kappa(s)=\frac a{a^2+s^2}$。白话：越陡越「直」，$y''$ 大说的是斜率涨得快，不是弯。这一例接住单变量微积分 `hyperbolic-functions` p8 第 3 级提示（2）（收尾改那一句，见第 5 节）。例 2 螺旋停车坡道 $\vb r=(a\cos t,a\sin t,bt)$ 的曲率 $\frac a{a^2+b^2}$，用一般参数的公式；读法：坡越陡（$b$ 大）越不弯，$b\to0$ 退成圆。别用 `space-curves` 例 1 算过的速率、弧长当答案。
- **图**：FunctionPlot，$y=\cosh x$ 和滑块 `a`（横坐标）处的密切圆（圆写成上、下两个半圆，`sqrt(max(0, …))`，按 plan.md:3575、附录里画圆的写法）；拖动看圆越往外越大。图注说图上看到的是例 1 的结论，不画简单题、中等题要算的点。
- **情境候选**：开车过弯（侧向加速度 $\kappa v^2$）；公路、铁路的缓和曲线（回旋线：曲率随弧长均匀增大，公路设计里叫回旋线参数 $A$，$\kappa=\frac s{A^2}$，真实）；悬链线与伽利略的抛物线猜想（已写，回指）；惠更斯 1673 年《摆钟论》研究渐屈线（拿得准程度中等，写稿员没把握就不写年份）。
- **术语**：进表 `curvature` 曲率 curvature；`radius-of-curvature` 曲率半径 radius of curvature；`principal-normal` 主法向量 principal normal（`frenet-frame`、`second-fundamental-form` 都用）；`osculating-circle` 密切圆 osculating circle（`second-fundamental-form` 的默尼耶定理要用）。只加锚点：有向曲率（signed curvature，`gauss-bonnet` 用到时进表）、曲率中心（center of curvature）。
- **8 道题草案**：
  - p1 简单：车以 $20\,\mathrm{m/s}$ 过弯，侧向加速度 $2\,\mathrm{m/s^2}$，路的曲率是多少（$0.005\,\mathrm{m^{-1}}$）。
  - p2 简单（多选）：直线曲率为 0；换参数曲率变；$y''$ 越大曲率越大；半径 $R$ 的圆 $\kappa=\frac1R$；空间曲线的曲率总不小于 0。（别和 `space-curves` p8 的匀速圆周运动撞：那题问的是加速度方向）
  - p3 中等：$y=\ln x$ 在哪一点曲率最大（$x=\frac1{\sqrt2}$，题面写保留位数并配 `tolerance`）。
  - p4 中等：回旋线 $A=150\,\mathrm m$，从直道进入后走了 $90\,\mathrm m$：这时的曲率半径和转过的角度（$250\,\mathrm m$、$0.18\,\mathrm{rad}$，`tuple`）。情境：公路设计（真实做法，数为好算编的）。
  - p5 难：证明一般参数的曲率公式和平面的有向曲率公式。
  - p6 难：曲率恒为 $\kappa>0$ 的平面正则曲线是半径 $\frac1\kappa$ 的圆的一段（看曲率中心 $\vb r+\frac1\kappa\vb N$ 的导数）。
  - p7 思考：悬链线 $y=a\cosh\frac xa$ 和抛物线 $y=\frac{x^2}{2a}$ 在最低点的曲率一样吗？往两边走谁先「变直」？`hyperbolic-functions` p8 已比过两者的高度，这里只比曲率，别再问高度。
  - p8 思考（现实）：直道直接接圆弧，车速不变时侧向加速度会怎样突变？为什么铁路、公路要加一段曲率随弧长均匀增大的缓和曲线？要侧向加速度随时间均匀增大，$\kappa(s)$ 该取什么形状？
- **篇幅风险**：中。平面有向曲率可以压成一段；例 2 若超就改成只算、不讲读法。

### 3.3 `frenet-frame` 挠率与弗雷内公式（第 16 层，28 分钟，1456 字）

- **要回答的问题**：弹簧和楼梯扶手都是螺旋线，曲率处处一样，可它们和一个圆显然不一样。差的那个量是什么？DNA 双螺旋是「右手」的，这句话能用一个数说出来吗？
- **讲解主线**：
  1. 先例子：螺旋线不在一个平面里；密切平面（$\vb T$、$\vb N$ 张成）沿曲线在转。
  2. 定义：副法向量 $\vb B=\vb T\times\vb N$（`cross-product#def-right-hand-rule` 定方向）；$(\vb T,\vb N,\vb B)$ 叫弗雷内标架，是正交规范的右手标架。只在 $\kappa>0$ 处有定义（边界情况：拐点处 $\vb N$ 跳，p7）。
  3. $\vb B'\perp\vb B$、$\vb B'\perp\vb T$（求导 $\vb B\cdot\vb T=0$），所以 $\vb B'=-\tau\vb N$，$\tau$ 叫挠率。为什么带负号：让右手螺旋的 $\tau>0$。读法：密切平面每走 1 米转多少弧度。
  4. 定理（弗雷内公式）：$\vb T'=\kappa\vb N$，$\vb N'=-\kappa\vb T+\tau\vb B$，$\vb B'=-\tau\vb N$；系数矩阵反对称。证明思路：前后两条是定义，中间一条由 $\vb N=\vb B\times\vb T$ 求导。
  5. 一般参数的公式 $\tau=\frac{(\vb r'\times\vb r'')\cdot\vb r'''}{|\vb r'\times\vb r''|^2}$（只叙述，证明并进 p5）。
  6. 定理：$\kappa>0$ 时，$\tau\equiv0$ 当且仅当曲线在一个平面里（证明思路：$\vb B$ 是常向量，$(\vb r\cdot\vb B)'=0$）。
  7. 旁白：曲线论基本定理（给定 $\kappa(s)>0$、$\tau(s)$，曲线在刚体运动下唯一确定），只叙述，链到常微分方程 `existence-uniqueness`（不列前置，照 plan.md:2945 写明是线性方程组的解的存在唯一性）。
- **例题**：例 1 螺旋线 $(a\cos t,a\sin t,bt)$ 的 $\tau=\frac b{a^2+b^2}$；代 B 型 DNA 的真实数据（半径约 $1\,\mathrm{nm}$，螺距约 $3.4\,\mathrm{nm}$，右手），$\kappa\approx0.77\,\mathrm{nm^{-1}}$、$\tau\approx0.42\,\mathrm{nm^{-1}}$，写明是真实数据的约数；$b<0$ 是左手螺旋，$\tau<0$。例 2 判断 $\vb r(t)=(t,\ t^2,\ t+t^2)$ 在一个平面里：算出 $\tau\equiv0$，再找出那个平面 $z=x+y$。
- **图**：SVG，螺旋线上两三个点各画一组 $\vb T$、$\vb N$、$\vb B$（三色，长短一致），图注写「$\vb N$ 指向螺旋的轴」。
- **情境候选**：DNA 的手性（B 型右手，真实）；弹簧、旋转楼梯扶手；过山车轨道的扭转；弗雷内（1847 年的论文）和塞雷（1851 年）各自得到这组公式（拿得准程度中等，没把握就只写「19 世纪中叶两位法国数学家」）。
- **术语**：进表 `binormal` 副法向量 binormal vector；`frenet-frame` 弗雷内标架 Frenet frame；`torsion` 挠率 torsion；`frenet-formulas` 弗雷内公式 Frenet formulas（别名弗雷内-塞雷公式，`gauss-map`、`christoffel-symbols` 会类比提到）。只加锚点：密切平面（osculating plane）。
- **8 道题草案**：
  - p1 简单（多选）：把曲线反向走，$\kappa$、$\tau$、$\vb T$、$\vb N$、$\vb B$ 哪些变号（$\vb T$、$\vb B$ 变，$\kappa$、$\tau$、$\vb N$ 不变）。
  - p2 简单：$\vb r(t)=(t,t^2,t^3)$ 在 $t=0$ 处的 $\vb B$（$(0,0,1)$，`tuple`）。别和 `space-curves` p3（同一条曲线在 $t=1$ 的单位切向量）问同一个量。
  - p3 中等：$\vb r(t)=\bigl(t,\frac{t^2}2,\frac{t^3}6\bigr)$ 在 $t=1$ 处的挠率（$\frac49$）。
  - p4 中等：设计一段弹簧，要求曲率 $\frac12$、挠率 $\frac14$（单位 $\mathrm{cm^{-1}}$），反求半径和螺距（$a=\frac\kappa{\kappa^2+\tau^2}=1.6$，螺距 $2\pi b=2\pi\cdot0.8$）。反着用例 1，不是一步代入。
  - p5 难：证明一般参数的挠率公式，以及「$\tau\equiv0$ 当且仅当在平面里」的两个方向。
  - p6 难：令 $\boldsymbol\omega=\tau\vb T+\kappa\vb B$，证明 $\vb T'=\boldsymbol\omega\times\vb T$ 等三式，说明弗雷内标架像一个以角速度 $\boldsymbol\omega$ 转动的刚体（达布向量，Darboux vector，括注、不起名进表）。
  - p7 思考：$y=x^3$ 在原点 $\kappa=0$，两侧的 $\vb N$ 指向哪边？弗雷内标架在那里会跳吗？为什么曲线论基本定理要 $\kappa>0$？
  - p8 思考（现实）：镜像把右手螺旋变成左手螺旋，$\kappa$、$\tau$ 各怎样变？生物里的 DNA、蛋白质的 α 螺旋都有固定的手性，为什么只用曲率分不出一个分子和它的镜像？
- **篇幅风险**：中。一般参数的挠率公式只叙述；基本定理一句话。

### 3.4 `regular-surfaces` 正则曲面与切平面（第 16 层，28 分钟，1456 字）

- **要回答的问题**：地球仪上的经纬网在两极挤成一点，是地球在两极有毛病，还是画法有毛病？冰淇淋甜筒的尖、桌面的平面、自己穿过自己的管子，哪些算「处处光滑」的曲面？
- **讲解主线**：
  1. 先例子：球面的经纬参数在两极 $\vb r_\theta\times\vb r_\varphi=\vb 0$（`parametric-surfaces:32`、误区 `:71` 已说「是参数取得不好」，这里兑现）；再看圆锥的尖、「8」字截面的管子（参数满足 $\vb r_u\times\vb r_v\ne\vb 0$，可曲面自己相交）。
  2. 定义正则曲面：$S\subseteq\R^3$，每一点 $p$ 附近，$S$ 的一块是某个局部参数化 $\vb r:U\to\R^3$ 的像，$U$ 是平面上不含边界点的一块区域（如开圆盘），$\vb r$ 各阶导数连续、$\vb r_u\times\vb r_v\ne\vb 0$、一一对应、逆映射也连续（曲面上挨得近的点，参数也挨得近）。为什么：要「每一块像一张略微弯曲的纸」，又不许自交、不许「看似挨着其实很远」。旁白（规矩 C，线索）：$U$ 这样的集合拓扑里叫开集（标 `math.topology.open-set`），一一对应、两边都连续的映射拓扑里叫同胚（标 `math.topology.homeomorphism`），连续（标 `math.topology.continuous-map` 的，只在说「映射连续」时）。定义本身不依赖这些词。
  3. 和多变量微积分「光滑曲面」（`parametric-surfaces#def-smooth-surface`，标 `math.vector-calculus.smooth-surface`）的关系：那里说的是一个参数化（可以自交、可以只要一阶）；这里说的是一个点集，用好几块参数化拼起来。每个局部参数化都是光滑曲面；反过来「8」字管子是光滑曲面、不是正则曲面（线索要说清的关系）。
  4. 定理（两条判别法，证明思路）：(1) 各阶导数连续的函数 $z=h(x,y)$ 的图像是正则曲面；(2) 正则值：$f(x,y,z)=c$ 上处处 $\nabla f\ne\vb 0$，它就是正则曲面（三元隐函数定理，`inverse-implicit#thm-implicit-function` 的三个变量的情形）。球面一次判完。
  5. 切平面：$T_pS=$ 曲面上过 $p$ 的曲线在 $p$ 处的速度全体 $=\vb r_u$、$\vb r_v$ 张成的平面 $=\nabla f$ 的垂面，和参数的取法无关（证明思路：链式法则；完整见 p6）。用多变量微积分的「切平面」那个 id（`math.vector-calculus.tangent-plane`，那边的简介写了「别的曲面在一点的切平面同理」），不另起名；记号 $T_pS$ 在这里第一次写。
- **例题**：例 1 地球的参考椭球面（WGS 84：$a=6378137\,\mathrm m$，$b\approx6356752\,\mathrm m$，真实数据）：写成 $f=\frac{x^2+y^2}{a^2}+\frac{z^2}{b^2}=1$，验证 $1$ 是正则值；求某一点的切平面，读法是那一点「水平面」的数学版本。只求切平面，法向量和地心方向差多少留给 `gauss-map`（别在这里算出那边要算的数）。别和 `gradient` 例 2（椭球面 $x^2+2y^2+3z^2=6$ 的切平面）用同一个曲面、同一组数。例 2 双圆锥 $x^2+y^2=z^2$：$0$ 不是正则值（原点处 $\nabla f=\vb 0$），去掉原点是正则曲面；带着原点为什么不是（思路：原点附近写不成任何方向的图像；严格论证放 p7 的参考解答或只说「这里不证」）。
- **图**：SVG 三幅并排：球面（两块参数化各涂一色，覆盖两极）；双圆锥的尖；「8」字截面管子的自交线。
- **情境候选**：地球椭球面与当地水平面；甜筒、交通锥的尖；地图册要好几页才拼得出整个地球（不在这里起「坐标卡」的名，留给 `manifolds`）；双星的洛希瓣在内拉格朗日点处相接（p8）。
- **术语**：进表 `regular-surface` 正则曲面 regular surface；`local-parametrization` 局部参数化 local parametrization（`first-fundamental-form` 起每节都用）；`regular-value` 正则值 regular value（`manifolds` 验证球面要用）。用多变量微积分的：切平面、光滑曲面、等值面、参数曲面。规矩 C 旁白：开集、同胚、连续映射（拓扑）。
- **8 道题草案**：
  - p1 简单（多选）：$x^2+y^2+z^4=1$；$z=|x|$；$xyz=0$；$z=xy$；$x^2+y^2=1$（圆柱面）。哪些是正则曲面（A、D、E）。别用讲解判过的双圆锥。
  - p2 简单：$f=x^2+y^2-z^2+2z$，$c$ 取什么值时 $f=c$ 不是正则曲面（配方得 $c=1$，`exact`）。
  - p3 中等：螺旋面 $\vb r(u,v)=(v\cos u,\ v\sin u,\ u)$ 在 $(u,v)=(\frac\pi2,1)$ 处切平面的单位法向量（`tuple`，写明取 $\vb r_u\times\vb r_v$ 的方向）。别问它是不是极小曲面（`multivariable-functionals` p6 问过）。
  - p4 中等：冷却塔是单叶双曲面（真实，数为好算编的）$x^2+y^2-\frac{z^2}4=25$（单位 $10\,\mathrm m$）。在 $z=10$ 那一圈上，切平面和竖直方向的夹角是多少度（保留位数配 `tolerance`）。
  - p5 难：证明 $z=h(x,y)$ 的图像是正则曲面（包括逆映射连续），且切平面和多变量微积分 `differentiability#def-tangent-plane` 的一致。
  - p6 难：证明 $T_pS$ 和局部参数化的取法无关（两种参数化之间的换元各阶导数连续，这一条当已知、写明这里不证）；并证明它等于过 $p$ 的曲线的速度全体。
  - p7 思考：「8」字截面管子满足 $\vb r_u\times\vb r_v\ne\vb 0$。在自交线上切平面是哪一个？为什么正则曲面要一一对应、逆映射还要连续？举一个一一对应、逆映射却不连续的参数化（数字「6」形截面的管子）。
  - p8 思考（现实）：海平面近似是重力势的等值面。为什么这样的面通常处处有切平面？两颗星的引力势加上转动的离心势，等值面在两星之间的拉格朗日点 $L_1$ 处出现「8」字形的相接（洛希瓣，真实），那里正则值的条件哪一条不成立？
- **篇幅风险**：中偏高。定义段条件多，「为什么」要写短；例 2 的严格论证不写进讲解。

### 3.5 `first-fundamental-form` 第一基本形式（第 17 层，27 分钟，1404 字）

- **要回答的问题**：住在地球表面、量不到地心的人，只知道经纬度，怎样算两条航线的夹角、一块地的面积？一张纸能卷成圆柱、卷成圆锥，为什么卷不成球面的一块？
- **讲解主线**：
  1. 先例子：曲面上的曲线 $\vb r(u(t),v(t))$，速度 $\vb r_uu'+\vb r_vv'$，长度平方 $Eu'^2+2Fu'v'+Gv'^2$，$E=\vb r_u\cdot\vb r_u$，$F=\vb r_u\cdot\vb r_v$，$G=\vb r_v\cdot\vb r_v$。
  2. 定义：$\mathrm I=E\,\dd u^2+2F\,\dd u\dd v+G\,\dd v^2$，即切平面上的点积在坐标下的样子，矩阵 $\begin{pmatrix}E&F\\F&G\end{pmatrix}$。为什么：曲面上能量的一切长度、角度都由它定，不用看曲面怎样摆在空间里。正定（`quadratic-forms#def-positive-definite`）：$E>0$，$EG-F^2=|\vb r_u\times\vb r_v|^2>0$（`cross-product#thm-cross-geometry` (2)）。边界情况：同一张曲面换参数，$E$、$F$、$G$ 会变（$\mathrm I$ 的矩阵按 $J\T\,\mathrm I\,J$ 变，p5），量出的长度不变。
  3. 三个公式：长度 $\int\sqrt{Eu'^2+2Fu'v'+Gv'^2}\,\dd t$，夹角 $\cos\theta=\frac{\mathrm I(\vb w_1,\vb w_2)}{\sqrt{\mathrm I(\vb w_1)\mathrm I(\vb w_2)}}$，面积 $\iint\sqrt{EG-F^2}\,\dd u\dd v$（回指 `parametric-surfaces#thm-surface-area`，$|\vb r_u\times\vb r_v|=\sqrt{EG-F^2}$）。
  4. 定义局部等距：两张曲面之间一一对应、把每条曲线变成一样长的曲线；定理：两个局部参数化用同一组 $(u,v)$ 对应时，$\mathrm I$ 相同就局部等距（证明思路：长度公式只含 $E$、$F$、$G$）。自己定义，不链拓扑（线索）。平面和圆柱面局部等距（卷纸），整体不是（圆柱面上绕一圈回来）。
  5. 只加锚点：等角（conformal）：$\mathrm I=\lambda(u,v)(\dd u^2+\dd v^2)$ 时夹角和平面上一样；墨卡托投影就是这样（例 2）。
  6. 旁白：曲面上两点间曲线长度的下确界是一个度量（标 `math.topology.metric`，规矩 C，线索），只说一句；不说「黎曼度量」，那是 `riemannian-metrics` 的事，那里也不标 `metric`。
- **例题**：例 1 球面经纬坐标 $\mathrm I=a^2(\dd\theta^2+\sin^2\theta\,\dd\varphi^2)$（$\theta$ 是余纬，照多变量微积分 `parametric-surfaces` 的记号）：北纬 $60^\circ$ 的纬线圈长是赤道的一半；恒向线（和每条经线交成同一个角的航线）的方程 $\varphi'\sin\theta=\cot\alpha\cdot\theta'$ 的来历，起名恒向线。别算 `holonomic-constraints` p4（北纬 $60^\circ$ 两点间的最短距离）的那个数。例 2 墨卡托投影（1569 年墨卡托的世界地图，真实）：$x=a\varphi$、$y=a\ln\tan\bigl(\frac\pi4+\frac\lambda2\bigr)$（$\lambda$ 是纬度），算出 $\mathrm I=\cos^2\lambda\,(\dd x^2+\dd y^2)$，所以等角：恒向线在地图上是直线，水手照一个罗盘方向开就行；代价是面积放大 $\frac1{\cos^2\lambda}$ 倍。
- **图**：SVG 两幅：球面上一条恒向线（盘向北极）和它在墨卡托地图上的直线。
- **情境候选**：航海与墨卡托地图（真实）；格陵兰在地图上和非洲差不多大（真实：非洲面积约是格陵兰的 14 倍）；美国科罗拉多州、怀俄明州的边界大致沿经纬线（真实，p4）；卷纸成筒、纸做的派对帽。
- **术语**：进表 `first-fundamental-form` 第一基本形式 first fundamental form；`local-isometry` 局部等距 local isometry（`theorema-egregium`、`covariant-derivative`、`geodesics` 都用；只用这个词，「等距映射」拓扑没起名，不链）；`rhumb-line` 恒向线 rhumb line（别名斜航线，loxodrome 写进 en 或简介；`geodesics` 再用）。只加锚点：等角。规矩 C 旁白：度量（拓扑）。
- **8 道题草案**：
  - p1 简单：半径 $3$ 的圆柱面 $(3\cos\varphi,3\sin\varphi,z)$ 的 $(E,F,G)$（$(9,0,1)$）。
  - p2 简单：某点 $E=1$、$F=1$、$G=4$，$u$ 曲线和 $v$ 曲线的夹角是多少度（$60$）。
  - p3 中等：从赤道出发、始终朝东北（和经线成 $45^\circ$）航行，到北极要走多远（$R=6371\,\mathrm{km}$；长度 $\frac{\pi R}{2\cos45^\circ}\approx14150\,\mathrm{km}$，保留三位有效数字配 `tolerance`）。白话：一路绕着北极打转，可路程是有限的。
  - p4 中等（真实数据）：科罗拉多州（北纬 $37^\circ$–$41^\circ$）和怀俄明州（北纬 $41^\circ$–$45^\circ$）经度都跨约 $7^\circ$，按球面算两州面积之比（$\approx0.941$；公布的面积约 25.3 万、27.0 万平方千米，比约 0.939）。和 `parametric-surfaces` p7（纬线带的面积只和高度差有关）不撞：那题是证明，这里是比值，提示里回指那一题。
  - p5 难：证明换参数时 $\mathrm I$ 的矩阵按 $J\T\,\mathrm I\,J$ 变，长度、夹角不变。别再证面积不变（`parametric-surfaces` p8 证过）。
  - p6 难：半顶角 $\alpha$ 的圆锥面去掉顶点，和平面上的一个扇形局部等距：找出坐标，使两边的 $\mathrm I$ 一样（$\psi=\varphi\sin\alpha$）。别问最短路径（`holonomic-constraints` p3 问过）。
  - p7 思考（现实）：墨卡托地图上格陵兰看着和非洲差不多大。用例 2 的放大倍数解释（格陵兰中部约北纬 $72^\circ$，面积放大约 10 倍）；有没有地图既等角又处处保持面积？（不要求证明，`theorema-egregium` p6 会证没有。）
  - p8 思考：圆柱面上的「蚂蚁」只能量曲面上的长度。它能不能分辨自己是在平面上还是在圆柱面上？绕一圈回到原处这件事算不算「量得出来」？（局部与整体；不说高斯曲率。）
- **篇幅风险**：中。墨卡托的推导只写结果和一步验证。

### 3.6 `second-fundamental-form` 第二基本形式与法曲率（第 18 层，28 分钟，1456 字）

- **要回答的问题**：站在海边，眼睛离水面 $1.7\,\mathrm m$，为什么只看得到四五千米外的海面？地球表面离开它的切平面有多快？品客薯片中间为什么往一个方向翘、往另一个方向弯？
- **讲解主线**：
  1. 先例子：曲面在 $p$ 附近离开切平面的高度 $h=(\vb r-\vb r(p))\cdot\vb n\approx\frac12(L\,\dd u^2+2M\,\dd u\dd v+N\,\dd v^2)$（只说思路，引多变量微积分 `taylor-multivariable` 的二阶泰勒公式当旁白、链接，它不在链上，照 plan.md:2945 写明条件）；球面上 $h\approx\frac{d^2}{2R}$。
  2. 定义：$\vb n=\frac{\vb r_u\times\vb r_v}{|\vb r_u\times\vb r_v|}$（局部参数化自带），$L=\vb r_{uu}\cdot\vb n$，$M=\vb r_{uv}\cdot\vb n$，$N=\vb r_{vv}\cdot\vb n$，$\mathrm{II}=L\,\dd u^2+2M\,\dd u\dd v+N\,\dd v^2$。为什么：二阶的弯曲只剩法向这一部分有几何意义，切向那一部分和参数的取法有关（留给 `christoffel-symbols`）。边界情况：$\vb n$ 反向，$\mathrm{II}$ 整个变号；换参数时它和 $\mathrm I$ 一样按 $J\T\,\mathrm{II}\,J$ 变。
  3. 法曲率：曲面上过 $p$ 的曲线，按弧长走，$\kappa_n=\vb r''(s)\cdot\vb n$。定理：$\kappa_n=\frac{\mathrm{II}(\vb w)}{\mathrm I(\vb w)}$，只由切方向 $\vb w$ 定（证明思路：$\vb r'\cdot\vb n=0$ 求导，$\vb r''\cdot\vb n=-\vb r'\cdot\vb n'$；完整见 p5）。读法：沿这个方向曲面「向法向弯」多少。
  4. 默尼耶定理（只加锚点 `thm-meusnier`）：$\kappa_n=\kappa\cos\theta$，$\theta$ 是曲线的主法向量 $\vb N$ 和曲面法向量 $\vb n$ 的夹角；同一切方向的曲线，密切圆都落在同一个球面上（只叙述）。这里第一次同时出现系数 $N$ 和主法向量 $\vb N$，写一句提醒（记号见 4.3）。
  5. 例子里的符号：球面按 $(\theta,\varphi)$ 参数化，$\vb n$ 朝外，$\mathrm{II}=-\frac1a\mathrm I$，$\kappa_n\equiv-\frac1a$；取朝里的法向就都是正的。
- **例题**：例 1 品客薯片 $z=\frac{x^2-y^2}2$ 在原点：$L=1$，$M=0$，$N=-1$，$\kappa_n(\theta)=\cos2\theta$（$\theta$ 是方向和 $x$ 轴的夹角）：沿 $x$ 轴向上弯、沿 $y$ 轴向下弯，$45^\circ$ 方向不弯（说完就停，「最大最小是主曲率」留给 `principal-curvatures`）。例 2 切西瓜（默尼耶）：过球面上一点、含同一切方向、和法线成 $\theta$ 角的平面切出的圆半径 $R\cos\theta$，验证 $\kappa_n=\frac1{R\cos\theta}\cos\theta=\frac1R$。
- **图**：SVG：一块曲面、切平面、$\vb n$，以及过同一切方向的两条截线（法截线和斜截线）和它们的密切圆。
- **情境候选**：看海平线的距离 $\sqrt{2Rh}$（真实）；大地测量的水准测量要做地球曲率改正（$\frac{d^2}{2R}$，每千米约 $7.8\,\mathrm{cm}$，真实）；品客薯片、马鞍；切西瓜、切橙子；默尼耶（18 世纪后期的法国人）——生平拿不准，只写名字和时代。
- **术语**：进表 `second-fundamental-form` 第二基本形式 second fundamental form；`normal-curvature` 法曲率 normal curvature（`principal-curvatures`、`geodesics` 都用）。只加锚点：默尼耶定理（Meusnier's theorem）、法截线（normal section）。
- **8 道题草案**：
  - p1 简单：$z=x^2+3y^2$ 在原点的 $(L,M,N)$（$\vb n$ 朝上；$(2,0,6)$）。
  - p2 简单：半径 $2$ 的圆柱面，法向朝里，和母线成 $45^\circ$ 的方向上的法曲率（$\frac14$）。
  - p3 中等（现实）：眼高 $1.7\,\mathrm m$，$R=6371\,\mathrm{km}$，海平线有多远（$\approx4.65\,\mathrm{km}$，保留三位有效数字配 `tolerance`）。白话：比多数人以为的近。
  - p4 中等：球形穹顶（半径 $50\,\mathrm m$）屋面上一条检修走道，所在平面和穹顶在那一点的法线成 $60^\circ$，走道的曲率半径（$25\,\mathrm m$）。
  - p5 难：证明 $\kappa_n=\frac{\mathrm{II}(\vb w)}{\mathrm I(\vb w)}$ 和默尼耶定理。
  - p6 难：旋转面 $(\rho(z)\cos\varphi,\rho(z)\sin\varphi,z)$ 的 $L$、$M$、$N$；证明 $M=0$，并求经线方向、纬线方向的法曲率。（只求这两个方向，不问它们是不是最大最小。）
  - p7 思考：$\vb n$ 取反，$\mathrm{II}$、$\kappa_n$ 变号。哪些说法和法向的选择无关（$|\kappa_n|$、$\mathrm{II}$ 是正定、不定还是退化）？一张曲面能不能在一点附近同时落在切平面两侧？
  - p8 思考（现实）：水准仪的视线沿切平面，大地水准面沿曲面，两者在 $d$ 千米外差约 $\frac{d^2}{2R}$；测量上还要扣掉大气折射，把视线往下弯（实际按约 $0.13$ 的折光系数改正，真实做法）。为什么折射能抵消一部分？光线的弯曲和地面的弯曲哪个大？
- **篇幅风险**：中。默尼耶定理的「同一球面」只叙述；泰勒的高度公式一句话。

### 3.7 `gauss-map` 高斯映射与形状算子（新节，第 19 层，26 分钟，1352 字）

- **要回答的问题**：手机地图上的纬度，指的是你所在的点和地心的连线与赤道面的夹角吗？为什么极地附近的 $1^\circ$ 纬度比赤道附近长一千多米？
- **讲解主线**：
  1. 先例子：大地测量的纬度量的是铅垂线（近似椭球面的法线）的方向，不是指向地心的方向。把每一点送到它的单位法向量，就是高斯映射。
  2. 定义：有向曲面（多变量微积分 `surface-integrals#def-oriented-surface`，标那边的 id）$S$ 上，$\vb n:S\to S^2$，$p\mapsto\vb n(p)$，叫高斯映射；$S^2$ 是单位球面。为什么叫这个名：高斯 1827 年的《关于曲面的一般研究》用的就是「球面像」（真实）。边界情况：莫比乌斯带（Möbius strip）选不出全局的 $\vb n$（`surface-integrals` p7），只有局部的高斯映射；「莫比乌斯带」只括注英文、不标、不加锚点，见第 5.4 节。
  3. 法向量的变化：$\vb n\cdot\vb n=1$ 求导，$\vb n_u$、$\vb n_v$ 都在切平面里。定义形状算子 $W_p$：切平面到自己的线性映射，$W_p(\vb r_u)=-\vb n_u$，$W_p(\vb r_v)=-\vb n_v$（即沿 $\vb w$ 走时 $\vb n$ 的变化率取负）。为什么取负：让朝里法向的球面得正数。别名魏因加滕映射（Weingarten map），括注。
  4. 定理：$W_p(\vb w_1)\cdot\vb w_2=\mathrm{II}(\vb w_1,\vb w_2)$；所以 $W_p$ 自伴：$W_p\vb v\cdot\vb w=\vb v\cdot W_p\vb w$。证明思路：$\vb n\cdot\vb r_u=0$ 对 $v$ 求导，$M=\vb r_{uv}\cdot\vb n=-\vb r_u\cdot\vb n_v=-\vb r_v\cdot\vb n_u$，对称性来自 $\vb r_{uv}=\vb r_{vu}$。
  5. 读法：在 $(\vb r_u,\vb r_v)$ 下，$W_p$ 的矩阵是 $\mathrm I^{-1}\mathrm{II}$，一般不对称（$\mathrm I$ 不是单位矩阵时）；自伴说的是对切平面上的点积对称，不是这个矩阵对称。这一句是给 `principal-curvatures` 铺的路（线索）。
  6. 三个曲面：平面 $W=0$（像是一点）；球面 $W=\mp\frac1a\,\mathrm{id}$（像是整个球面）；圆柱面 $W$ 的秩是 1（像是一个大圆）。只说「行列式量的是球面像的面积放大率」一句当预告，不起名高斯曲率（p6 证）。
- **例题**：例 1 圆柱面和球面的形状算子，写出矩阵。例 2 为什么 $1^\circ$ 纬度在极地更长（真实数据）：沿经线走，法向量每转 $1^\circ$ 走过的路程等于那里的经线曲率半径乘 $\frac\pi{180}$；参考椭球在赤道的经线曲率半径 $\frac{b^2}a\approx6335\,\mathrm{km}$，在极点 $\frac{a^2}b\approx6400\,\mathrm{km}$，$1^\circ$ 分别约 $110.6\,\mathrm{km}$、$111.7\,\mathrm{km}$。白话：越扁的地方法线转得越慢。历史：18 世纪 30 年代法国派队去拉普兰和秘鲁量 $1^\circ$ 的长，证实地球两极扁（拉普兰那一队 1736–1737 年，拿得准；秘鲁那一队的年份写稿员没把握就不写）。只算曲率半径，不算地理纬度和地心纬度的差（p3 要算）。
- **图**：SVG：一块曲面上几处的法向量，平移到单位球面上的像（球面像）；旁边是圆柱面和它的像（一个大圆）。
- **情境候选**：大地纬度和地心纬度（真实，p3）；纬度 $1^\circ$ 的长度和法国的测地远征（真实）；纽约韦拉扎诺海峡大桥两塔顶比塔底远约四厘米（p4，数据真实，说法常见的是 1⅝ 英寸，写稿员可只写算出来的数）；塔式光热电站的定日镜，每面镜子的法线要平分太阳方向和集热塔方向（p8，真实）。
- **术语**：进表 `gauss-map` 高斯映射 Gauss map；`shape-operator` 形状算子 shape operator（别名魏因加滕映射）；`self-adjoint` 自伴 self-adjoint（`principal-curvatures` 用；线性代数的表里没有这一条，本领域起名，简介写「对切平面上的点积对称的线性映射」）。只加锚点：球面像（spherical image）。用多变量微积分的：有向曲面。
- **8 道题草案**：
  - p1 简单（多选）：高斯映射的像——平面是一点；圆柱面是一个大圆；上半球面是上半个单位球面；圆锥面（去掉顶点）是一个纬线圈；马鞍面 $z=xy$ 的像落在一个半球里。（逐条判。）
  - p2 简单：半径 $4$ 的球面取朝里的法向，$W_p=c\cdot\mathrm{id}$，$c$ 是多少（$0.25$）。
  - p3 中等（真实数据）：WGS 84 参考椭球上北纬 $30^\circ$（大地纬度）处，地心纬度比它小多少度（约 $0.166^\circ$，保留三位有效数字配 `tolerance`；扁率 $\frac1{298.257}$ 写进题面）。要先由椭球的法向量推出两种纬度的关系，例 2 没写这条式子。
  - p4 中等（真实数据）：韦拉扎诺海峡大桥主跨约 $1298\,\mathrm m$，塔高约 $211\,\mathrm m$，两塔都沿当地铅垂线（法线）立着，塔顶比塔底远多少毫米（约 $43$，两位有效数字配 `tolerance`）。
  - p5 难：证明 $W_p(\vb w_1)\cdot\vb w_2=\mathrm{II}(\vb w_1,\vb w_2)$、$W_p$ 自伴，并写出 $W_p$ 的矩阵 $\mathrm I^{-1}\mathrm{II}$；举一个矩阵不对称的点（如 $z=xy$ 在 $(1,0)$ 处）。注意 `principal-curvatures` 例 1 会用同一个点，二选一：这里换别的曲面，或那边换点（写稿时两节对一下）。
  - p6 难：证明 $\vb n_u\times\vb n_v=\det(W_p)\,\vb r_u\times\vb r_v$，所以球面像的面积和原来的面积之比趋于 $|\det W_p|$（高斯的定义）。`principal-curvatures` 会回指这一题，题号别挪。
  - p7 思考：莫比乌斯带上选不出全局的高斯映射。$\mathrm{II}$、$W_p$、$\det W_p$ 里哪些在莫比乌斯带上仍然有意义（局部换个法向会怎样变）？
  - p8 思考（现实）：塔式光热电站里几千面定日镜各自转动，把阳光反射到同一个集热器上。每面镜子的法线该指向哪里？如果想用一整面弯曲的镜子把平行的阳光聚到一点，它的高斯映射要满足什么（答案指向抛物面，不要求证明）？
- **篇幅风险**：低到中。例 2 的数据说明要短。

### 3.8 `principal-curvatures` 主曲率、高斯曲率与平均曲率（第 20 层，29–30 分钟，1508–1560 字，偏紧）

- **要回答的问题**：验光单上的「柱镜」和「轴位」量的是眼角膜的什么？一个肥皂泡为什么是圆的，两个连通的大小泡泡，空气往哪边流？
- **讲解主线**：
  1. 先例子：上一节品客薯片的 $\kappa_n(\theta)=\cos2\theta$ 有最大、最小，方向互相垂直。一般的曲面也这样吗？
  2. 定理：$W_p$ 自伴，所以在切平面的一组正交规范基 $\vb e_1=\frac{\vb r_u}{|\vb r_u|}$、$\vb e_2=\vb n\times\vb e_1$ 下矩阵对称，由谱定理（`spectral-theorem#thm-spectral`）有两个实特征值、互相垂直的特征向量（线索：先取正交规范基，不能直接对 $\mathrm I^{-1}\mathrm{II}$ 套实对称矩阵的谱定理）。定义主曲率 $\kappa_1\le\kappa_2$（特征值）、主方向（特征向量）。计算：$\det(\mathrm{II}-\kappa\,\mathrm I)=0$（由 $\det(\mathrm I^{-1}\mathrm{II}-\kappa)=0$ 两边乘 $\det\mathrm I$；旁白：这正是 `quadratic-forms` p7 说的同时对角化）。
  3. 定理（法曲率的欧拉公式，锚点 `thm-euler-normal-curvature`）：和第一主方向成 $\theta$ 角的方向上 $\kappa_n=\kappa_1\cos^2\theta+\kappa_2\sin^2\theta$；所以主曲率就是法曲率的最小、最大值。证明思路：在主方向的正交规范基下 $\mathrm{II}$ 是对角的。完整见 p5。名字只叫「法曲率的欧拉公式」，不叫「欧拉公式」（复分析的 $e^{i\theta}$ 那条占了这个名，我替你定的）。
  4. 定义高斯曲率 $K=\kappa_1\kappa_2=\det W_p=\frac{LN-M^2}{EG-F^2}$，平均曲率 $H=\frac{\kappa_1+\kappa_2}2=\frac12\operatorname{tr}W_p$。为什么要两个：$K$ 的正负说曲面在切平面一侧还是两侧（和法向的选择无关），$H$ 说平均往哪边弯（随法向变号）。回指 `gauss-map` p6：$|K|$ 是球面像的面积放大率，这正是高斯原来的定义。
  5. 边界情况：$\kappa_1=\kappa_2$ 的点叫脐点（只加锚点），每个方向都是主方向；$K=0$ 不等于平：圆柱面。
  6. 旁白：$H=0$ 正是极小曲面方程（变分法 `multivariable-functionals#def-minimal-surface`，标 `math.calculus-of-variations.minimal-surface`，规矩 C；那一节几何图像 `:85` 说舍尔克曲面「两者弯曲的程度正好抵消」，在这里有了准确的说法）；肥皂泡内外压强差 $\Delta p=2\gamma|H|$（杨-拉普拉斯公式，物理结论，写明是物理结论、只当已知，不列前置）。
- **例题**：例 1 品客薯片 $z=xy$ 在 $(1,0)$ 处：$E=1$，$F=0$，$G=2$，$\mathrm I^{-1}\mathrm{II}$ 不对称，主曲率仍是实数 $\pm\frac12$，$K=-\frac14$（和 `gauss-map` p5 选的点二选一，见上）。例 2 轮胎（环面 $((R+a\cos\theta)\cos\varphi,\ (R+a\cos\theta)\sin\varphi,\ a\sin\theta)$）：$K=\frac{\cos\theta}{a(R+a\cos\theta)}$，外圈正、内圈负、顶上一圈为零；白话：外圈像球，内圈像马鞍。
- **图**：SVG：环面，按 $K$ 的正负涂两色，顶上和底下两圈 $K=0$ 用实线标出；一点处画两个主方向。
- **情境候选**：散光（角膜两个主方向的曲率不同，验光单的柱镜是两个方向屈光力之差，轴位是主方向，真实）；肥皂泡和杨-拉普拉斯（真实）；两环之间的肥皂膜是悬链面（变分法已写，$H=0$）；欧拉 1760 年代的曲面曲率论文（拿得准程度中等，没把握就只写「18 世纪中叶」）。
- **术语**：进表 `principal-curvature` 主曲率 principal curvature；`principal-direction` 主方向 principal direction；`gaussian-curvature` 高斯曲率 Gaussian curvature；`mean-curvature` 平均曲率 mean curvature。只加锚点：法曲率的欧拉公式、脐点（umbilic point）、椭圆点、双曲点、抛物点（只在题目里用到时起名，讲解不用可以不起）。规矩 C：极小曲面（变分法）。
- **8 道题草案**：
  - p1 简单：半径 $5$ 的圆柱面，法向朝里，$H$ 是多少（$0.1$）。
  - p2 简单（多选）：在给定点 $K>0$ 的有：球面上任一点、马鞍面 $z=xy$ 的原点、圆柱面上任一点、椭球面上任一点、环面内圈赤道上的点。（答案 A、D；别照搬例 2 的判法，环面只放一项。）
  - p3 中等：$z=x^2+xy+y^2$ 在原点的两个主曲率（$1$、$3$，`tuple`，从小到大）。
  - p4 中等（散光，数据为说明取的典型值）：角膜前表面两个主方向的曲率半径 $7.8\,\mathrm{mm}$、$7.6\,\mathrm{mm}$，折射率 $1.376$，单个折射面的屈光力 $\frac{n-1}R$，两个方向差多少屈光度（约 $1.27$，保留三位有效数字配 `tolerance`）。白话：一度多的散光就来自两毫米的十分之二。
  - p5 难：证明法曲率的欧拉公式，并由 $W_p=\mathrm I^{-1}\mathrm{II}$ 推出 $K$、$H$ 的坐标公式。
  - p6 难：悬链面 $(c\cosh\frac vc\cos u,\ c\cosh\frac vc\sin u,\ v)$：证明 $H=0$，求 $K$。接变分法的悬链面（`beltrami-identity#def-catenary`）；别再验螺旋面（`multivariable-functionals` p6 验过）。
  - p7 思考：$\mathrm I^{-1}\mathrm{II}$ 不对称，为什么主方向仍然互相垂直？在 $(\vb r_u,\vb r_v)$ 下「垂直」该按什么量？如果一张连通的曲面处处是脐点，它可能是什么样的曲面（不要求证明，说出直觉）？
  - p8 思考（现实）：两个大小不同的肥皂泡用一根细管连通，空气往哪边流，最后会怎样？用杨-拉普拉斯公式（题面给出，当已知）和平均曲率解释，并说明为什么这和「大泡泡压强大」的直觉相反。
- **篇幅风险**：高。退路依次：脐点和点的分类只留一句；杨-拉普拉斯挪进 p8 的题面；欧拉公式的证明全放 p5。还超就报写代码的会话，拆叶子 `mean-curvature`「平均曲率与肥皂膜」（前置 `principal-curvatures`，第 21 层，没有下游；平均曲率、极小曲面、杨-拉普拉斯挪过去）——这是退路，不在这一批的 12 节里，真要拆先报。

### 3.9 `christoffel-symbols` 曲面上的克里斯托费尔符号（第 19 层，27 分钟，1404 字）

- **要回答的问题**：在平面上做匀速圆周运动，用极坐标写，半径和角速度都不变，坐标的二阶导数全是零，可物体明明有向心加速度。这个加速度藏到哪里去了？
- **讲解主线**：
  1. 先例子：平面极坐标 $\vb r(\rho,\varphi)$，$\vb r_{\varphi\varphi}=-\rho\,\vb e_\rho$：坐标方向本身在转。匀速圆周运动的加速度 $-\rho\dot\varphi^2\vb e_\rho$ 正是这一项（「向心加速度」中学物理的词，不标）。
  2. 记号（我替你定的，见 4.3）：$u^1=u$、$u^2=v$，上标是编号不是乘方；$\vb r_i=\pdv{\vb r}{u^i}$；$g_{11}=E$、$g_{12}=g_{21}=F$、$g_{22}=G$，逆矩阵 $(g^{ij})$；不用求和约定，求和号照写（`tensor-fields` 才起名爱因斯坦求和约定）。
  3. 定理（$\vb r_{ij}$ 的分解，证明思路）：$\vb r_{ij}=\Gamma^1_{ij}\vb r_1+\Gamma^2_{ij}\vb r_2+L_{ij}\vb n$，$L_{11}=L$、$L_{12}=M$、$L_{22}=N$；$\Gamma^k_{ij}=\Gamma^k_{ji}$。这样定义的 $\Gamma^k_{ij}$ 叫克里斯托费尔符号。为什么：把 $\vb r_{ij}$ 拆成切向、法向，法向是 $\mathrm{II}$，切向就是这些数，描述切标架 $(\vb r_1,\vb r_2)$ 怎样随位置转。不给这个分解起「高斯公式」的名（「高斯公式」在本站是散度定理的别名，plan.md:1176；我替你定的）。
  4. 定理：$\Gamma^k_{ij}$ 只由 $E$、$F$、$G$ 和它们的一阶偏导数决定，$\Gamma^k_{ij}=\frac12\sum_lg^{kl}\bigl(\partial_ig_{jl}+\partial_jg_{il}-\partial_lg_{ij}\bigr)$。证明思路：$\vb r_{ij}\cdot\vb r_l$ 用 $\partial_i(\vb r_j\cdot\vb r_l)$ 拼出来，解一个 $2\times2$ 方程组。正交坐标（$F=0$）的六个式子列成表。读法：住在曲面上的人只量长度，就能算出标架怎样转——这是 `theorema-egregium` 的种子（只说到这里，不说高斯曲率）。
  5. 边界情况：平面直角坐标全为零、极坐标不全为零，所以 $\Gamma$ 不是曲面弯不弯的标志，而是坐标的性质（p6 追问）。
- **例题**：例 1 平面极坐标：$\Gamma^\rho_{\varphi\varphi}=-\rho$，$\Gamma^\varphi_{\rho\varphi}=\frac1\rho$，其余为零；回到开头的向心加速度。例 2 球面经纬坐标：$\Gamma^\theta_{\varphi\varphi}=-\sin\theta\cos\theta$，$\Gamma^\varphi_{\theta\varphi}=\cot\theta$，其余为零；读法：沿纬线朝东走，「正东」方向一路朝北极那边偏。
- **图**：SVG 两幅：极坐标下几个点的 $\vb e_\rho$、$\vb e_\varphi$（方向随点转）；球面上一条纬线上各点的 $\vb r_\varphi$。
- **情境候选**：匀速圆周运动和极坐标（真实物理）；沿纬线向东飞、「正东」在转；克里斯托费尔 1869 年的论文（拿得准）；广义相对论里引力就体现在这类项上（旁白，链 `geodesic-equation` 大纲，不展开）。
- **术语**：进表 `christoffel-symbols` 克里斯托费尔符号 Christoffel symbols（`covariant-derivative`、`geodesics`、`levi-civita-connection` 都用）。只加锚点：无。不起名：$\vb r_{ij}$ 的分解式、自然标架。
- **8 道题草案**：
  - p1 简单：$\mathrm I=\dd u^2+e^{2u}\dd v^2$，求 $u=0$ 处的 $\Gamma^1_{22}$（$-1$）。
  - p2 简单（多选）：$\Gamma^k_{ij}=\Gamma^k_{ji}$；全为零的曲面一定是平面；$\Gamma$ 随法向的选择变号；$\Gamma$ 只由 $E$、$F$、$G$ 和偏导数定；平面极坐标下 $\Gamma$ 不全为零。
  - p3 中等：环面（$R=2$、$a=1$，坐标 $(\theta,\varphi)$ 同 `principal-curvatures` 例 2）在 $\theta=\frac\pi2$ 处的 $\Gamma^\varphi_{\theta\varphi}$（$-\frac12$）。
  - p4 中等（现实）：墨卡托坐标（取 $a=1$）$\mathrm I=\operatorname{sech}^2y\,(\dd x^2+\dd y^2)$，求 $y=\ln3$ 处的 $\Gamma^y_{xx}$（$\tanh y=0.8$）。接 `first-fundamental-form` 例 2。
  - p5 难：推出一般的 $\Gamma^k_{ij}$ 公式（$F\ne0$），并对一张具体曲面验证。
  - p6 难：证明换坐标时 $\Gamma$ 的变换式里多出一项坐标变换的二阶导数，所以「$\Gamma$ 全为零」不是和坐标无关的说法；用平面的直角坐标和极坐标对一遍。
  - p7 思考：如果一张曲面上能取到坐标，使 $\Gamma$ 处处为零，$E$、$F$、$G$ 会怎样？由此这张曲面和平面是什么关系？球面上能不能取到这样的坐标？（只要求用本节和 `first-fundamental-form` 说理；为什么球面不能留到 `theorema-egregium`，这里允许答「还说不清」。）
  - p8 思考（现实）：用极坐标写牛顿第二定律，加速度里多出 $-\rho\dot\varphi^2$、$2\dot\rho\dot\varphi$ 这样的项。它们是真实的力吗？为什么换一套弯曲的坐标就会冒出「像力一样」的项？（广义相对论把引力也看成这类项，题里当背景说一句，不要求答。）
- **篇幅风险**：中。一般公式只写结果和思路，表格占字少。

### 3.10 `theorema-egregium` 高斯绝妙定理（第 21 层，29 分钟，1508 字，偏紧）

- **要回答的问题**：为什么世界上没有一张不变形的世界地图？拿一角披萨，捏弯外边的饼皮，尖就不再往下耷拉了，这和地图是同一个道理吗？
- **讲解主线**：
  1. 先例子：剥下的橘子皮压平会裂；纸卷成圆柱却不皱。前一章的 $K$ 是用 $\mathrm{II}$ 定义的，看着要知道曲面怎样摆在空间里。
  2. 定理（高斯绝妙定理，1827 年，真实）：$K$ 只由 $E$、$F$、$G$ 和它们的一、二阶偏导数决定；所以局部等距的曲面在对应点的 $K$ 相同。证明思路：比较 $\vb r_{112}$ 和 $\vb r_{121}$（施瓦茨定理，`partial-derivatives` 在链上），切向分量得一条只含 $\Gamma$ 和它们导数的式子，左边正好是 $(LN-M^2)$ 乘一个 $\mathrm I$ 的量（「高斯方程」只加锚点 `thm-gauss-equation`，写明不是散度定理的「高斯公式」）。只写思路，正交坐标的式子 $K=-\frac1{2\sqrt{EG}}\Bigl[\bigl(\frac{E_v}{\sqrt{EG}}\bigr)_v+\bigl(\frac{G_u}{\sqrt{EG}}\bigr)_u\Bigr]$ 叙述，特例 $\mathrm I=\dd u^2+G(u)\,\dd v^2$ 时 $K=-\frac{(\sqrt G)''}{\sqrt G}$（完整见 p5）。
  3. 定义内蕴量：只由第一基本形式决定的量（长度、夹角、面积、$\Gamma$、$K$）。$H$ 不是：平面和圆柱面局部等距，$H$ 一个是 $0$、一个是 $\frac1{2a}$。
  4. 推论：球面的一块和平面的一块不局部等距（$K$ 一个是 $\frac1{a^2}$，一个是 $0$）：每一张地图都要在某处把距离拉长或压短。
  5. 旁白：住在曲面上的测量员不离开曲面也能测出 $K$：半径 $r$ 的测地圆周长约 $2\pi r-\frac\pi3Kr^3$（只叙述，p3 用球面上的精确值算；「测地圆」用到 `geodesics` 的词，这里写成「曲面上到圆心的距离都是 $r$ 的点」，不起名）。
- **例题**：例 1 只用球面的 $\mathrm I=\dd u^2+a^2\sin^2\frac ua\,\dd v^2$（$u=a\theta$）算出 $K=\frac1{a^2}$，和 `principal-curvatures` 用 $\mathrm{II}$ 算的一致。例 2 披萨（真实的生活现象）：一角披萨原来是平的，$K=0$；拿着时它只做局部等距的弯曲，$K$ 保持 $0$；捏弯饼皮让一个方向 $\kappa_1\ne0$，另一个方向只能 $\kappa_2=0$，尖就不耷拉了。
- **图**：SVG：橘子皮压平裂开、圆柱纸卷平整，并排；或披萨两种拿法的示意。
- **情境候选**：地图投影（墨卡托等角、兰伯特等面积，都不保距离）；高斯 1820 年代主持汉诺威王国的大地测量（拿得准）；「高斯测了布罗肯山等三座山的三角形来检验空间是不是平的」这个说法史学上有争议，不写；披萨、橘子皮、瓦楞板。
- **术语**：进表 `theorema-egregium` 高斯绝妙定理 Theorema Egregium（en 写拉丁文原名，简介里说意思是「绝妙的定理」）；`intrinsic` 内蕴 intrinsic（「内蕴的」「内蕴量」按同一个 id 标，照 plan.md:247 的形容词规矩；这一批只这一节用，可它是以后 `riemannian-metrics`、`gauss-bonnet` 的常用词，先进表；`covariant-derivative`、`geodesics` 不在它的链上，不用这个词）。只加锚点：高斯方程。
- **8 道题草案**：
  - p1 简单：$\mathrm I=\dd u^2+\cosh^2u\,\dd v^2$，求 $K$（$-1$，处处一样）。
  - p2 简单（多选）：哪些能局部等距：平面与圆柱面、平面与圆锥面（去掉顶点）、平面与球面、半径 $1$ 和半径 $2$ 的球面、圆柱面与圆锥面（去掉顶点）。（A、B、E）
  - p3 中等（现实）：在 $R=6371\,\mathrm{km}$ 的地球上，到一点的地面距离都是 $1000\,\mathrm{km}$ 的那一圈，比 $2\pi\times1000\,\mathrm{km}$ 短多少千米（周长 $2\pi R\sin\frac rR$，差约 $25.8$，保留三位有效数字配 `tolerance`）。白话：大地测量员不离开地面就能量出地球是弯的。
  - p4 中等（现实）：螺旋坡道是螺旋面 $\mathrm I=\dd v^2+(v^2+c^2)\dd u^2$，$c=2$，求 $v=2$ 处的 $K$（$-\frac1{16}$）。
  - p5 难：由 $\vb r_{112}=\vb r_{121}$ 推出 $\mathrm I=\dd u^2+G(u)\,\dd v^2$ 时 $K=-\frac{(\sqrt G)''}{\sqrt G}$，并用平面极坐标验证 $K=0$。
  - p6 难（现实）：证明从球面的一块到平面的映射不能既等角又保持面积（等角且保面积就是局部等距）。地图只能在等角（墨卡托）和等面积（兰伯特）之间取舍。接 `first-fundamental-form` p7。
  - p7 思考：卷纸时 $K$ 不变、$H$ 变了。为什么瓦楞纸板、波纹屋面板沿波纹方向很难弯折？和例 2 的披萨是不是一回事？
  - p8 思考（历史/现实）：高斯主持过汉诺威王国的大地测量。只在地面上测量（不量到地心、不看星星），怎样判断地面是弯的？三角形三个内角之和会告诉你什么（只要求定性；精确的式子留给 `gauss-bonnet`）？边长 $100\,\mathrm{km}$ 的三角形，你估计偏差有多大量级？
- **篇幅风险**：高（定理证明思路占字多）。退路：正交坐标的一般式只叙述、不写读法；披萨挪到 p7（p7 换成瓦楞板单独问）。

### 3.11 `covariant-derivative` 协变导数与平行移动（第 20 层，28 分钟，1456 字）

- **要回答的问题**：举着一支箭从北极出发，箭头始终「不转」地往前指，沿经线走到赤道，沿赤道走四分之一圈，再沿经线回到北极。回来时箭头转了 $90^\circ$。你一路上没转过它，它是怎么转的？
- **讲解主线**：
  1. 先例子：开头的三角形，三段都是大圆；「不转」指箭在曲面上看没有左右的变化。
  2. 定义：曲面上沿曲线 $\vb r(t)$ 的切向量场 $\vb w(t)$，$\frac{D\vb w}{\dd t}$ 是 $\vb w'(t)$ 在切平面上的投影，叫协变导数。为什么：$\vb w'$ 的法向部分是曲面在空间里弯出来的，住在曲面上的人感觉不到。坐标式 $\bigl(\frac{D\vb w}{\dd t}\bigr)^k=\dot w^k+\sum_{i,j}\Gamma^k_{ij}\dot u^iw^j$，只含 $\Gamma$，所以只由第一基本形式决定（不说「内蕴」，见下面的注）。
  3. 定义：$\frac{D\vb w}{\dd t}\equiv\vb 0$ 时说 $\vb w$ 沿曲线平行，从 $\vb w(t_0)$ 得到 $\vb w(t_1)$ 叫平行移动。定理：给定起点的向量，平行移动存在唯一（线性常微分方程组，链到 `existence-uniqueness`，不列前置）；保持长度和夹角（证明思路：$\frac{\dd}{\dd t}(\vb v\cdot\vb w)=\frac{D\vb v}{\dd t}\cdot\vb w+\vb v\cdot\frac{D\vb w}{\dd t}$）。
  4. 局部等距把平行移动变成平行移动（$\Gamma$ 只由 $\mathrm I$ 定）。圆锥面可以展平，平行移动就是展开图上的平移。
  5. 边界情况：结果和走的路有关（开头的三角形）；平面上和路无关。
  6. 旁白：傅科摆的摆动平面一天转过的角度，和这里沿纬线平行移动一圈的结果有关，见 p7（标 `physics.newtonian-mechanics.foucault-pendulum`，规矩 C；只说「有关、见 p7」，不说出 $2\pi\sin\lambda$，那是 p7 的主要结论，见 plan.md:231）。
  - 注（术语次序）：`intrinsic` 在 `theorema-egregium` 起名，那一节（第 21 层）不在这一节（第 20 层）的链上，两节互不为前置。这一节说「内蕴」时二选一：（甲，我替你定的）这一节不用「内蕴」这个词，写「只由第一基本形式决定」；（乙）把「内蕴」挪到 `christoffel-symbols` 起名（那一节定理 2 正好是第一个内蕴的量）。选甲，省得改 `christoffel-symbols` 的概念数。
- **例题**：例 1 派对帽（圆锥面，半顶角 $\alpha$）：沿绕顶点一圈的纬线平行移动，展开成圆心角 $2\pi\sin\alpha$ 的扇形，回来时转过 $2\pi(1-\sin\alpha)$。别用 `first-fundamental-form` p6 的坐标式答案当已知以外的东西：那里证了局部等距，这里只引结论。例 2 球面上沿余纬 $\theta_0$ 的纬线：写出平行移动的方程（用 `christoffel-symbols` 例 2 的 $\Gamma$），说明解在正交规范标架 $\bigl(\vb e_\theta,\vb e_\varphi\bigr)$ 下以 $\cos\theta_0$ 的比率转动，一圈转 $2\pi\cos\theta_0$；赤道上不转。只到这里，不接傅科摆。
- **图**：SVG：开头的球面三角形，沿途画几支平行移动的箭头；旁边是派对帽和它的展开扇形。
- **情境候选**：举箭（或举着手电）绕球面走；傅科摆（1851 年在巴黎先贤祠公开演示，真实）；派对帽、灯罩。
- **术语**：进表 `covariant-derivative` 协变导数 covariant derivative；`parallel-transport` 平行移动 parallel transport（别名平行移动的向量场叫「平行向量场」，同一个锚点）。规矩 C：傅科摆（牛顿力学，收尾进表，见第 5.2 节）。只加锚点：无。不起名：和乐（holonomy）。
- **8 道题草案**：
  - p1 简单（多选）：平行移动保持长度；保持两个向量的夹角；结果和走的路无关；平面上平行移动就是平移；曲线的速度向量总是沿自己平行。
  - p2 简单：单位球面上从北极沿经线到赤道、沿赤道走经度 $60^\circ$、再沿经线回北极，箭头转了多少度（$60$）。（三段都是大圆：沿大圆走时速度向量本身平行，讲解要先写明这一条，或在题面给出。）
  - p3 中等：单位球面上沿余纬 $\frac\pi4$ 的纬线、$\varphi=t$ 走，$\vb w=\vb r_\theta$（分量不变），求 $\bigl|\frac{D\vb w}{\dd t}\bigr|$（$\frac{D\vb w}{\dd t}=\cot\theta\,\vb r_\varphi$，长度 $\cot\theta\sin\theta=\cos\frac\pi4\approx0.7071$，配 `tolerance`）。
  - p4 中等（生活）：纸做的派对帽底面半径 $6\,\mathrm{cm}$、斜高 $10\,\mathrm{cm}$，绕帽子一圈平行移动，箭头转多少度（$144$）。数和例 1 不同，要先由尺寸求展开角，不是一步代入。
  - p5 难：推出协变导数的坐标式，证明平行移动保持点积。
  - p6 难：解出例 2 的方程，证明转过的角（模 $2\pi$）等于纬线围出的球冠面积除以 $a^2$（$2\pi(1-\cos\theta_0)$）。`gauss-bonnet` 会回指，题号别挪。
  - p7 思考（现实）：傅科摆在纬度 $\lambda$ 处，摆动平面相对地面一天转过的角，和沿那条纬线平行移动一圈转过的角是什么关系？用例 2 说明为什么在巴黎是 $360^\circ\sin\lambda$ 而不是 $360^\circ$；赤道上、北极上各怎样？（牛顿力学 `earth-rotation` 已用科里奥利力算过同一个数，这里换几何的说法，第 3 级提示要回指那一节，别重算巴黎、北京的周期。）
  - p8 思考：圆柱面上绕一圈平行移动，箭头转不转？圆锥面上呢？两者都能展平，为什么结果不同？（提示指向圆锥顶点。）
- **篇幅风险**：中。

### 3.12 `geodesics` 测地线（第 21 层，28 分钟，1456 字）

- **要回答的问题**：北京和马德里差不多在同一纬度，飞机为什么不一路朝正东（正西）飞，而是先往北拐？一辆车在大球面上「方向盘不动」地开，会开出什么路线？
- **讲解主线**：
  1. 先例子：开车，方向盘不动就是在曲面上「不左右拐」；变分法 `holonomic-constraints#def-geodesic` 已经把这样的曲线叫测地线（$\vb r''$ 沿法向），那里求过球面的大圆、圆柱面的螺旋线（例 1、例 2，只回指，不重做）。
  2. 定义（本领域的）：$\frac{D\vb r'}{\dd t}\equiv\vb 0$ 的曲线叫测地线。定理：它的速率不变；按弧长取参数时，和变分法的定义一致（证明思路：$\vb r''$ 的切向部分为零，就是全在法向；完整见 p5）。为什么要另下定义：协变导数只用 $\mathrm I$，所以测地线只由第一基本形式决定（`theorema-egregium` 不在这一节的链上，不用「内蕴」这个词，同 3.11 的注），局部等距把测地线变成测地线（圆锥面、圆柱面展平后是直线）。
  3. 测地线方程 $\ddot u^k+\sum_{i,j}\Gamma^k_{ij}\dot u^i\dot u^j=0$；过每一点、每一个方向恰有一条（二阶常微分方程组的解的存在唯一性，链 `existence-uniqueness`，不列前置）。
  4. 测地曲率：按弧长走的曲线，$\frac{D\vb T}{\dd s}=\kappa_g\,(\vb n\times\vb T)$，$\kappa_g$ 叫测地曲率（带符号，左拐为正）；$\kappa^2=\kappa_n^2+\kappa_g^2$。测地线就是 $\kappa_g\equiv0$。读法：$\kappa_n$ 是曲面逼你弯的，$\kappa_g$ 是你自己打方向盘拐的。
  5. 边界情况：测地线不一定最短（变分法 `holonomic-constraints` 误区、`jacobi-condition` 已讲，只回指）。
- **例题**：例 1 纬线圈不是测地线：余纬 $\theta_0$ 的纬线，$\kappa=\frac1{a\sin\theta_0}$，$|\kappa_n|=\frac1a$，$\kappa_g=\frac{\cot\theta_0}a$；只有赤道 $\kappa_g=0$。白话：在北半球一路朝正东开，得一直往左（朝北）打一点方向盘。例 2 用测地线方程验证经线是测地线（$\varphi$ 为常数，由 `christoffel-symbols` 例 2 的 $\Gamma$），并说明由方程的 $\varphi$ 分量得到的守恒量就是 `holonomic-constraints` p5 的克莱罗关系（只回指，不重证）。
- **图**：SVG 两幅：墨卡托地图上同纬度两城之间的恒向线（直线）和大圆航线（向北拱）；球面上的同两条线。
- **情境候选**：大圆航线、跨极航线（北京飞北美的航班经过北冰洋附近，真实）；恒向线与墨卡托（接 `first-fundamental-form`）；方向盘不动的车；名字来自测地学（geodesy），真实。
- **术语**：进表 `geodesic` 测地线 geodesic（本领域的 id；变分法收尾另进 `math.calculus-of-variations.geodesic`，两个领域各标各的，照 plan.md:249「同一个概念两个领域都要讲」；这一节讲解里说「变分法的定义」时链上有那一节，不标那边的 id）；`geodesic-curvature` 测地曲率 geodesic curvature（`gauss-bonnet` 用）。用 `first-fundamental-form` 的恒向线。
- **8 道题草案**：
  - p1 简单（多选）：球面上的赤道、北纬 $30^\circ$ 的纬线、经线、圆柱面上的螺旋线、圆柱面被斜平面截出的椭圆。哪些是测地线（A、C、D）。
  - p2 简单：单位球面上一条曲线在某点的曲率是 $2$，法曲率的大小是 $1$，测地曲率的大小（$\sqrt3$）。
  - p3 中等：花瓶形的旋转面，母线到轴的距离 $\rho(z)=2+\sin z$（$0<z<2\pi$），有几条纬线圈是测地线（$2$，`exact`）。（经线方向用弧长作坐标，$\mathrm I=\dd\sigma^2+\rho^2\dd\varphi^2$，纬线是测地线当且仅当 $\rho'=0$。）
  - p4 中等（生活）：半顶角 $10^\circ$ 的圆锥形纸帽上，一根拉直的线（测地线）一直绕下去会和自己交叉几次（展开角 $2\pi\sin10^\circ\approx62.5^\circ$，答案 $2$，`exact`）。别问最短路径（`holonomic-constraints` p3）。
  - p5 难：证明测地线速率不变，按弧长参数时和变分法 `holonomic-constraints#def-geodesic` 的定义等价；并证明 $\kappa^2=\kappa_n^2+\kappa_g^2$。
  - p6 难：证明局部等距把测地线变成测地线；用它求圆柱面上过两点的测地线有多少条（可以回指 `holonomic-constraints` p8 已数过，这里只要求用局部等距重新说明「为什么展平以后是直线」，不再数条数）。——若嫌和 p8 撞，换成「证明旋转面上的经线都是测地线」的一般情形。
  - p7 思考（现实）：在墨卡托地图上，北京到纽约的航线为什么画成向北拱起的弧，而不是直线？沿地图上的直线飞（恒向线）比大圆远，为什么早年的航海还常用恒向线？
  - p8 思考（生活）：车在大球形场地上「方向盘不动」地开，开出的是什么路线？为什么方向盘的转角量的是 $\kappa_g$ 而不是 $\kappa$？在平地上两者有什么区别？
- **篇幅风险**：中。例 2 的克莱罗关系只一句回指。

---

## 4. 和已写小节的衔接

### 4.1 上游按名字引的定理、定义（小节 id、锚点）

| 用在 | 引的 | 位置 |
| --- | --- | --- |
| `regular-curves` | 光滑曲线、单位切向量、按弧长取参数、弧长 | `space-curves#def-tangent-vector`、`#def-arc-length-parameter`、`#def-arc-length` |
| `regular-curves` | 反函数的求导法则 | `implicit-differentiation#thm-inverse-derivative` |
| `regular-curves` | 摆线的尖点、$(t^3,t^2)$ 的尖角 | `parametric-curves:86`、`space-curves:86`（第 7 题） |
| `curvature`、`frenet-frame` | 叉积的几何意义、右手定则 | `cross-product#thm-cross-geometry`、`#def-right-hand-rule` |
| `curvature` | 长度不变的向量和导数垂直 | `space-curves` 例 2（无锚点，写「多变量微积分空间曲线一节的例 2」） |
| `curvature` 例 1 | 悬链线 | 单变量微积分 `hyperbolic-functions:50`（定义处）、变分法 `beltrami-identity#def-catenary`（链外，只当旁白） |
| `regular-surfaces` | 参数曲面、光滑曲面、切平面、等值面 | `parametric-surfaces#def-parametric-surface`、`#def-smooth-surface`，`differentiability#def-tangent-plane`，等值面的 id `math.vector-calculus.level-surface` |
| `regular-surfaces` | 隐函数定理（三个变量）、反函数定理 | `inverse-implicit#thm-implicit-function`、`#thm-inverse-function` |
| `regular-surfaces` | $\nabla f$ 垂直于等值面 | `gradient:50`（无锚点，写节名） |
| `first-fundamental-form` | 正定、二阶对称矩阵正定的判别 | `quadratic-forms#def-positive-definite`、p6 |
| `first-fundamental-form` | 曲面面积 | `parametric-surfaces#thm-surface-area` |
| `gauss-map` | 有向曲面、莫比乌斯带 | `surface-integrals#def-oriented-surface`、p7 |
| `principal-curvatures` | 谱定理 | `spectral-theorem#thm-spectral`、`#thm-orthogonal-eigenvectors` |
| `principal-curvatures` | 同时对角化 | `quadratic-forms` p7 |
| `principal-curvatures` | 极小曲面、悬链面（规矩 C 旁白） | `multivariable-functionals#def-minimal-surface`、`beltrami-identity#def-catenary` |
| `theorema-egregium` | 施瓦茨定理 | `partial-derivatives`（`math.vector-calculus.schwarz-theorem`） |
| `covariant-derivative`、`geodesics` | 解的存在唯一性（旁白，不列前置） | `math.ode.existence-uniqueness` |
| `geodesics` | 测地线（变分法）、球面和圆柱面的例子、克莱罗关系、测地线不一定最短 | `holonomic-constraints#def-geodesic`、例 1、例 2、p5、误区（`:78`）；`jacobi-condition` |

### 4.2 已写小节里指向这一批的各处

| 文件:行号 | 说了什么 | 哪一节接住 |
| --- | --- | --- |
| `content/math/vector-calculus/space-curves/lesson.md:55` | 「以后在微分几何里研究曲线的弯曲，就从这里出发」 | `regular-curves`（弧长参数）、`curvature`（$|\vb r''(s)|$） |
| `content/math/vector-calculus/space-curves/lesson.md:86`、p7 | $(t^3,t^2,0)$ 在原点有尖角，光滑曲线要求 $\vb r'\ne\vb 0$ | `regular-curves` 回指，不重问 |
| `content/math/calculus/parametric-curves/lesson.md:86`、p7、p8 | 摆线落地处是尖点；$x'$、$y'$ 同时为 0；车轮边上一点的速率 | `regular-curves` 回指，不重问 |
| `content/math/vector-calculus/parametric-surfaces/lesson.md:32`、`:71` | 球面两极 $\vb r_\theta\times\vb r_\varphi=\vb 0$ 是参数取得不好 | `regular-surfaces` 兑现（正则曲面是点集，用两块参数化） |
| `content/math/vector-calculus/inverse-implicit/lesson.md:40`、p5 | $\nabla F\ne\vb 0$ 时等值线是光滑曲线 | `regular-surfaces` 的正则值（三维版） |
| `content/math/vector-calculus/surface-integrals/lesson.md:32`、`:75`、p7 | 莫比乌斯带选不出连续的单位法向量 | `gauss-map` 的边界情况 |
| `content/math/linear-algebra/quadratic-forms/problems.yaml:109`（p7） | 同时对角化，$\det(V-\lambda T)=0$ | `principal-curvatures` |
| `docs/plan.md:976`（批次 12 留言） | 形状算子的矩阵一般不对称 | `principal-curvatures` |
| `content/math/calculus-of-variations/multivariable-functionals/lesson.md:85` | 舍尔克曲面「两者弯曲的程度正好抵消」 | `principal-curvatures` 的 $H=0$ 旁白 |
| `content/math/calculus/hyperbolic-functions/problems.yaml:159`（p8 第 3 级提示（2）） | 「越往两边弯得越厉害」 | `curvature` 例 1；收尾改这一句（第 5.3 节） |
| `content/math/calculus-of-variations/holonomic-constraints/lesson.md:47`、`:49` | 变分法的测地线定义；「微分几何会从曲面本身的角度再讲测地线」，链到 `geodesics` | `geodesics`（等价定理）；收尾进表（第 5.1 节） |
| `content/math/calculus-of-variations/holonomic-constraints/problems.yaml:149`（p8 第 3 级提示） | 「高斯曲率：圆柱面能展平，高斯曲率为零；球面不能」，链到 `geodesics` | `theorema-egregium`（真正说这件事的是它；那个链接指 `geodesics` 也不算错，不改） |
| `content/math/calculus-of-variations/jacobi-condition/problems.yaml:143–147`、`content/physics/analytical-mechanics/hamiltons-principle/problems.yaml:189–193` | 球面上过对径点的大圆弧是测地线、不最短 | `geodesics` 只回指，不重问 |
| `content/physics/newtonian-mechanics/earth-rotation/lesson.md:42–43`、`:48`、`:74`、`:84`、p1 | 傅科摆的定义、$\omega\sin\lambda$、巴黎、北京的周期 | `covariant-derivative` 的旁白和 p7；收尾进表（第 5.2 节） |
| `content/physics/electromagnetism/conductors/lesson.md:45`、`content/physics/optics/thin-film-interference/lesson.md:73`、`content/physics/electromagnetism/capacitors/problems.yaml:119` | 「曲率大（尖）的地方」「由透镜的曲率算出」 | 不接；跨领域补标见第 5.5 节 |

指向本领域别的节、不归这一批的（不用接，记一下）：`topology/hausdorff:74`（`manifolds`）、`topology/closure-interior` p?（`:210`，`stokes-on-manifolds`）、`linear-algebra/dual-space` p?（`:113`，`cotangent-spaces`）。

### 4.3 记号约定

和已写领域对过的：

- 粗体矢量 `\vb`（本领域 `_domain.yaml` 已有，同多变量微积分）。曲线 $\vb r(t)$，弧长 $s$；撇号表示对曲线自己的参数求导，参数写在括号里（$\vb r'(s)$、$\vb r'(t)$），第一次出现说一句。
- 曲线：$\vb T$（同 `space-curves#def-tangent-vector`）、$\vb N$、$\vb B$；$\kappa$、$\tau$；有向曲率 $k$。
- 曲面：$\vb r(u,v)$，偏导 $\vb r_u$、$\vb r_{uv}$（同多变量微积分）；单位法向量 $\vb n$（同 `surface-integrals`），默认取 $\frac{\vb r_u\times\vb r_v}{|\vb r_u\times\vb r_v|}$。曲面记 $S$，单位球面 $S^2$（拓扑写圆周 $S^1$，一致）。切平面 $T_pS$。
- 球面坐标：$\theta$ 是余纬（到北极的角）、$\varphi$ 是经度，同多变量微积分 `parametric-surfaces`、`cylindrical-spherical`。注意变分法 `holonomic-constraints` p6 用的是反过来的 $(\varphi,\theta)$，引那一题时写明对应。地理纬度写 $\lambda$（同牛顿力学 `earth-rotation`），$\lambda=\frac\pi2-\theta$。
- 等值面写 $f(x,y,z)=c$（同多变量微积分等值面的简介），不用 $F$、$G$：$F$、$G$ 是第一基本形式的系数，$G$ 又是变分法 `holonomic-constraints` 里约束函数的名字。（我替你定的）
- 第一基本形式 $\mathrm I=E\,\dd u^2+2F\,\dd u\dd v+G\,\dd v^2$，矩阵 $\begin{pmatrix}E&F\\F&G\end{pmatrix}$；第二基本形式 $\mathrm{II}=L\,\dd u^2+2M\,\dd u\dd v+N\,\dd v^2$（国内教材通用的写法；选不选见第 6 节第 3 条）。系数 $N$ 和主法向量 $\vb N$ 在 `second-fundamental-form` 同时出现，那里写一句提醒。
- 形状算子 $W_p$（我替你定的：$S$ 已经是曲面，$L$ 是 $\mathrm{II}$ 的系数），矩阵 $\mathrm I^{-1}\mathrm{II}$。
- 主曲率 $\kappa_1\le\kappa_2$，高斯曲率 $K$，平均曲率 $H$，法曲率 $\kappa_n$，测地曲率 $\kappa_g$。
- 法向的约定（我替你定的）：例子默认用参数化自带的 $\vb n$；球面按 $(\theta,\varphi)$ 参数化是朝外的，$\kappa_n=-\frac1a$、$H=-\frac1a$、$K=\frac1{a^2}$；题目要正数时题面写明「法向朝里」。
- 指标（`christoffel-symbols` 起）：$u^1=u$、$u^2=v$，上标是编号不是乘方，写平方加括号（同狭义相对论 `four-vectors:22` 的说法）；$g_{11}=E$、$g_{12}=g_{21}=F$、$g_{22}=G$，逆矩阵 $g^{ij}$；$\Gamma^k_{ij}$ 上一下二；求和号照写，不用爱因斯坦求和约定（它由 `tensor-fields` 在本领域起名；狭义相对论的 `physics.special-relativity.summation-convention` 不在链上）。这和广义相对论以后的 $g_{\mu\nu}$、$\Gamma^\lambda_{\mu\nu}$ 一致，`riemannian-metrics`、`levi-civita-connection` 照接。
- 宏：本领域已有 `\R`、`\vb`、`\dd`、`\pdv`、`\Lie`。要用 `\dv`、`\uv` 时照抄多变量微积分的定义加进 `_domain.yaml`（plan.md:203 宏名全站一致）。$\mathrm I$、$\mathrm{II}$ 直接写 `\mathrm`，不设宏。

---

## 5. 收尾要动的已写小节

收尾的写稿员做，改完的节退回 `written`、随这一批复核。

### 5.1 变分法 `holonomic-constraints`：「测地线」进变分法的表

- `content/math/calculus-of-variations/_domain.yaml` 加一条：id `math.calculus-of-variations.geodesic`，zh 测地线，en geodesic，definedIn `math.calculus-of-variations.holonomic-constraints`，anchor `def-geodesic`（已有，`:46`）。简介草稿（照字面核过反例）：「曲面上以弧长为参数、加速度$\mathbf r''$处处沿曲面法向的曲线；两点间最短的光滑曲线都是它，反过来不一定。」（变分法这一节写的是 $\mathbf r$，不是 `\vb`，简介照那一节。）
- 理由：变分法里这个词已经两处以上在用（`holonomic-constraints` 讲解、`jacobi-condition` 第 8 题等），本该进表；微分几何另起 `math.differential-geometry.geodesic`，两个领域各标各的（plan.md:249）。
- 补标 `holonomic-constraints/lesson.md`（每块第一次出现）：`:47`（定义段里被起名的那个词）、`:55`（几何图像块）、`:63`（例 1 块）、`:69`（例 2 块；`:67` 是标题，不标）、`:78`（误区块）。`:49` 和 `:47` 同一块，不再标。题目文字可标可不标，不为它退回。
- `status`：`reviewed` → `written`，随批次 28 复核。

### 5.2 牛顿力学 `earth-rotation`：「傅科摆」进牛顿力学的表

- `content/physics/newtonian-mechanics/_domain.yaml` 加：id `physics.newtonian-mechanics.foucault-pendulum`，zh 傅科摆，en Foucault pendulum，definedIn `physics.newtonian-mechanics.earth-rotation`，anchor `def-foucault-pendulum`（已有，`:42`）。简介草稿：「摆线很长、摆球很重、能朝任何方向摆动的单摆；在纬度$\lambda$处，摆动平面相对地面以角速度$\omega\sin\lambda$转动。」（$\omega$ 是地球自转的角速度，写进简介，在微分几何里弹出时也读得懂；照字面核：赤道上 $\sin\lambda=0$ 不转，对。）
- 补标 `earth-rotation/lesson.md`：`:43`（定义段的被起名词）、`:74`（例 2 块）、`:84`（误区块）。`:48` 和 `:43` 同一块，不标。这三处和 `TODO.md:266` 记的一致。
- `status`：`reviewed` → `written`，随批次 28 复核。
- 由来：`covariant-derivative` 的旁白提傅科摆，`earth-rotation` 不在它的链上，要按规矩 C 标牛顿力学的 id；牛顿力学原定「傅科摆以后别的小节也用到时进表」（plan.md:1483）。

### 5.3 单变量微积分 `hyperbolic-functions` 第 8 题第 3 级提示（2）

- `content/math/calculus/hyperbolic-functions/problems.yaml:159`：把「两边越陡，单位水平距离上的重量越大，所以越往两边弯得越厉害，长成按指数增长的悬链线。」改成「两边越陡，单位水平距离上的重量越大，所以越往两边，斜率涨得越快（$y''$越大），长成按指数增长的悬链线。」
- 后面另起一句（一段不超过 4 句）：「这里说的是斜率变化得快，不是弯曲得厉害：悬链线越往两边越陡，曲率反而越小，见[曲线的曲率](lesson:math.differential-geometry.curvature)。」链接指 `curvature`（那一节例 1 就是这件事）；`curvature` 写完、有锚点后可以带锚点。
- 照字面核：$y=\cosh x$，$y''=\cosh x$ 在 $x>0$ 时递增，对；单位水平距离上的重量 $\propto\sqrt{1+y'^2}=\cosh x$ 也递增，和前半句一致。
- `status`：`reviewed` → `written`，随批次 28 复核。

### 5.4 莫比乌斯带

- 这一批只在 `gauss-map`（讲解的边界情况、p7）写「莫比乌斯带（Möbius strip）」，括注英文、不标、不加锚点；写稿员交稿时列出「文件:行号」，写进 plan.md 的批次 28 记录。拓扑 `quotient-topology` 以后让 `mobius-strip` 进表时，连同多变量微积分 `surface-integrals:32`、`:75` 一起补标（`TODO.md:276`）。

### 5.5 跨领域补标（写代码的会话每批顺带扫，plan.md:250）

新进表的微分几何术语，别的领域已写正文里的出现，逐处的建议：

- 「曲率」：`conductors:45`「曲率大（尖）的地方」、`thin-film-interference:73`「由透镜的曲率算出」。建议都不标：说的是曲面的弯曲程度，本领域的「曲率」是曲线的；对应曲面的术语有主曲率、高斯曲率、平均曲率三个，哪一个都不贴切。`capacitors` 第 7 题（`:119`）是题目文字，不管。由写代码的会话定。
- 「高斯曲率」：只在 `holonomic-constraints` p8 的提示里（题目文字，可标可不标），不为它退回。
- 「测地线」：别的领域的出现按意思选变分法或微分几何的 id；已写的都是变分法的意思（`jacobi-condition`、`hamiltons-principle` 的题目文字），可标可不标。
- 其余新术语（正则曲线、第一基本形式、主曲率、协变导数等）全站别的领域没有出现。

反方向：这一批借别的领域的标记——拓扑 `open-set`、`homeomorphism`、`continuous-map`、`metric`（`regular-surfaces`、`first-fundamental-form` 的旁白）、变分法 `minimal-surface`（`principal-curvatures`）、牛顿力学 `foucault-pendulum`（`covariant-derivative`），定义节都不在各自的链上；链上的（多变量微积分、线性代数、`holonomic-constraints`）不标、只括注英文。

---

## 6. 要用户定的事

撤不回的排前面。

**第 1 条（撤不回）：新节 `gauss-map` 放在哪、叫什么。**

- 甲（推荐）：id `gauss-map`，标题「高斯映射与形状算子」，排在 `second-fundamental-form` 之后（前置 `second-fundamental-form`、`surface-integrals`，第 19 层）；`second-fundamental-form` 改题「第二基本形式与法曲率」、goal 和前置不变；`principal-curvatures` 改挂 `gauss-map`。理由：先用 $\vb r_{uu}\cdot\vb n$ 和「离开切平面的高度」把 $\mathrm{II}$ 算出来，再讲法向量怎样转，先例子后定义；自伴性由 $\mathrm{II}$ 的对称一步得出；只多一层的是 `principal-curvatures`、`theorema-egregium`，`christoffel-symbols`、`covariant-derivative`、`geodesics`、`gauss-bonnet` 都不动。
- 乙：同一个 id 和标题，排在 `second-fundamental-form` 之前（do Carmo 的次序：先讲 $\dd\vb n$，再由它定义 $\mathrm{II}$），前置 `first-fundamental-form`、`surface-integrals`（第 18 层），`second-fundamental-form` 改挂它和 `curvature`。代价：`second-fundamental-form`、`christoffel-symbols`、`principal-curvatures`、`covariant-derivative`、`theorema-egregium`、`geodesics`、`gauss-bonnet` 各推高一层（试算过）；`gauss-map` 的第一个例子还没有 $\mathrm{II}$ 可用，抽象一些。
- 丙：不拆，`second-fundamental-form` 照原题四样都讲。估 38–42 分钟，超上限；这一批也就只有 11 节，和线索的「12 节、新节 `gauss-map`」对不上。
- 撤回：新 id 一落盘就撤不回（以后只能改标题、goal、前置）；甲、乙之间在两节都还是 `outline` 时可以互换。

**第 2 条（撤得回）：`geodesics` 挂不挂变分法 `holonomic-constraints`。**

- 甲（推荐）：挂；goal 改成第 2.2 节第 4 条那样，球面、圆柱面只回指，主线放在测地线方程、测地曲率、局部等距和变分法定义的等价；`geodesics-on-manifolds` 跟着去掉多余的 `euler-lagrange`。理由：这一节本来就是用另一种方法重讲变分法讲过的东西（plan.md:50）；不挂的话，原 goal 要求的球面、圆柱面例子正是链外那一节的例 1、例 2，读者学过的再做一遍。
- 乙：不挂，goal 不变，变分法的定义只当旁白（按规矩 C 标 `math.calculus-of-variations.geodesic`，仍要 5.1 进表）。
- 撤回：两节都是 `outline`，改前置随时可以；`geodesics` 写成以后再改要动正文。

**第 3 条（写成以后改起来费事）：第二基本形式的系数记号。**

- 甲（推荐）：$L$、$M$、$N$，单位法向量 $\vb n$。国内教材通用，读者以后翻书对得上；和主法向量 $\vb N$ 的撞名在一节里写一句提醒就够。
- 乙：$e$、$f$、$g$（do Carmo）。不撞 $\vb N$，但 $f$ 是函数、$g$ 以后是度规 $g_{ij}$，撞得更多。
- 丙：$h_{ij}$（指标写法）。和 `christoffel-symbols` 的 $L_{ij}$ 一致，可前三节还没讲指标，太早。
- 撤回：写成以前随时可改；写成以后要改 6 节正文和题目。

以下是我替你定的、正文里已经照写的（不同意可以直接改）：主法向量等术语的 id；弧长参数化由微分几何自己起名进表（3.1）；`intrinsic` 在 `theorema-egregium` 起名，`covariant-derivative` 不用这个词（3.11 的注）；法曲率的欧拉公式不叫「欧拉公式」、$\vb r_{ij}$ 的分解不叫「高斯公式」（3.8、3.9）；形状算子记 $W_p$、等值面记 $f=c$、球面的法向约定（4.3）；指标和求和号的写法（4.3）；「曲率」跨领域不补标的建议（5.5，最终由写代码的会话定）；`regular-curves`、`regular-surfaces`、`curvature`、`frenet-frame`、`first-fundamental-form`、`principal-curvatures` 的前置补改（第 2.3 节第 5–9 条，都是链上缺东西或多余前置，层级不变）。

---

## 7. 和线索的对照

| 线索 | 对照 |
| --- | --- |
| 这一批微分几何 12 节（`TODO.md:7`、plan.md:2911） | 一致：11 节原有大纲（plan.md:1809 说的「能写前 11 节，`regular-curves` 到 `geodesics`」）加新节 `gauss-map`。 |
| 新节 `gauss-map`，`second-fundamental-form` 标题「高斯映射与第二基本形式」多半是从它拆出来的（`TODO.md:11`） | 一致：从 `second-fundamental-form` 拆出；原标题改成「第二基本形式与法曲率」。排在它之后还是之前，原稿怎么定的查不到，我推荐之后（第 6 节第 1 条）。`TODO.md:11` 写的「新节 `gauss-map` 等」里的「等」，我理解成指抽象代数那几个新节；微分几何没有别的新节。 |
| 收尾把「测地线」放进变分法的表，`holonomic-constraints` 退回 `written` 复核（`TODO.md:13`） | 一致（第 5.1 节）。 |
| `covariant-derivative` 的旁白提傅科摆，由微分几何把「傅科摆」进牛顿力学的表，`earth-rotation` 退回复核；标 `:43`，补标 `:74`、`:84`（`TODO.md:266`） | 一致（第 5.2 节，行号核过）。另外定了旁白只说「有关、见 p7」，不先说出结论。 |
| `hyperbolic-functions` 第 8 题第 3 级提示（2）由微分几何收尾时改（`TODO.md:49`、plan.md:2862） | 一致（第 5.3 节给了改后的原话）。 |
| `principal-curvatures`：形状算子对第一基本形式自伴，坐标矩阵一般不对称，不能直接套谱定理；先取正交规范基，或用 `quadratic-forms` p7（要用就写进讲解或加前置）（`TODO.md:260`、plan.md:976） | 一致：取正交规范基走谱定理，$\det(\mathrm{II}-\kappa\mathrm I)=0$ 当计算法；`quadratic-forms` 加成 `first-fundamental-form` 的前置，于是在链上（第 2.3 节第 8 条）。 |
| `regular-curves`、`regular-surfaces` 说清「正则」和「光滑曲线」「光滑曲面」的关系，按意思选 id（`TODO.md:262`、plan.md:1178） | 一致（3.1 第 3 点、3.4 第 3 点）。 |
| 正文用到拓扑的度量、同胚、开集、连续映射，当旁白标拓扑的 id；局部等距自己定义，不链拓扑；黎曼度量、度规不标 `metric`（`TODO.md:265`、plan.md:2911） | 一致（3.4、3.5）。定义本身写成不依赖这些词的说法，拓扑的词只出现在旁白里。 |
| 拓扑以后的 `surfaces` 给「曲面」起名时和正则曲面分开（`TODO.md:279`） | 一致：这一批起名的是「正则曲面」，单说「曲面」不起名、不进表，给拓扑留着。 |
| 莫比乌斯带以后由拓扑进表，连同微分几何正文用到的补标（`TODO.md:276`） | 一致（第 5.4 节：只在 `gauss-map`，括注英文、不标）。 |
| `TODO.md:11`「别的领域的前置三条」 | 对不上、查不到：这一份微分几何稿里，别的领域的大纲不用改前置（本领域自己挂别的领域的前置改了 4 条：第 2.3 节第 5、6、8、10 条，都是本领域的节加前置，不是别的领域的节）。那三条多半在抽象代数稿里（如拓扑 `fundamental-group` 的前置由 `groups` 换成 `homomorphisms`，`TODO.md:24`），不归这一份。 |
| `TODO.md:13` 收尾退回 4 节（含逻辑与集合 `rational-construction`） | 微分几何这边 3 节一致；`rational-construction` 是抽象代数的，不归这一份。 |

---

## 8. 没查到、拿不准的地方

- **原稿的具体内容**：备份目录不在这台机器上（`~/.claude/projects` 下没有 `b28/`），原稿里 `gauss-map` 排在哪、各节的情境和题目怎么定的都查不到；本稿按线索和现在的文件重新定。2026-11-25 原稿时还没有「句子和情境」的要求（2026-12-08 才定），本稿是照新要求写的，情境部分和原稿必然不同。
- **`progress/`**：照交代没碰；想用只读的搜索看有没有微分几何的进度记录，被权限拦了，没查成。这一批不改任何已有 id，按 plan.md:106 有没有记录都不需要迁移脚本；落盘的会话可以顺手确认。
- **层级**：用我自己写的脚本照 `compiler/graph.ts` 的算法试算（全站改前、改后多余前置都是 0），没跑仓库的 `closure.mjs` 和构建；落盘时以构建为准。
- **分钟估计**：没有本领域已审的节可比，按数学已审小节的读速（÷52）和同类节（多变量微积分、拓扑）的密度估。`principal-curvatures`、`theorema-egregium` 偏紧，退路写在各节。
- **史实和数据**（写稿员凭已有知识核，没把握就删或改稳妥说法；我标了把握程度）：
  - 拿得准：墨卡托 1569 年的地图；高斯 1827 年《关于曲面的一般研究》、绝妙定理；傅科 1851 年在巴黎先贤祠演示；克里斯托费尔 1869 年；曼德博 1967 年的海岸线论文；法国拉普兰测地队 1736–1737 年；B 型 DNA 右手、半径约 1 nm、螺距约 3.4 nm；WGS 84 的 $a$、扁率；冷却塔是单叶双曲面；渐开线齿轮；公路用回旋线作缓和曲线。
  - 中等：弗雷内 1847 年、塞雷 1851 年；欧拉 1760 年代的曲面曲率论文；惠更斯 1673 年《摆钟论》的渐屈线；秘鲁测地队的年份；高斯 1820 年代主持汉诺威大地测量的起止年份。
  - 数据要写稿员复算：韦拉扎诺海峡大桥主跨约 1298 m、塔高约 211 m（常见的说法是塔顶远 1⅝ 英寸，我算出约 43 mm）；科罗拉多、怀俄明的边界经纬度和公布面积；北纬 30° 的大地纬度和地心纬度之差（约 $0.166^\circ$）；赤道、极点 $1^\circ$ 纬度的长（约 110.6、111.7 km）；角膜曲率半径（典型值，题面写「为说明取的典型值」）；水准测量的折光系数约 0.13。
  - 不写：「高斯测量三座山的三角形检验空间是否平直」（史学上有争议）。
- **题目答案**：第 3 节里写出的答案是我手算的，没写验算脚本，写稿员和审查员照流程独立验算；`geodesics` p4（圆锥上测地线的自交次数）和 `gauss-map` p3 尤其要用脚本核。
- **重复检查**：链上已写小节的题目我对过题干（`space-curves`、`parametric-curves`、`parametric-surfaces`、`surface-integrals`、`inverse-implicit`、`quadratic-forms`、`holonomic-constraints`、`multivariable-functionals`、`hyperbolic-functions`、`earth-rotation`），没逐道读提示和解答；起草设计稿时照 plan.md:357 再把提示、解答对一遍。`gauss-map` p5 和 `principal-curvatures` 例 1 可能用同一个点，两节写稿员要对一下。
- **组件**：Surface3D 等还没实现，曲面全靠静态 SVG，写稿量大；如果写代码的会话这一批能先把 Surface3D 做出来，`regular-surfaces`、`principal-curvatures`、`theorema-egregium` 的图可以改用它（要另定，不在本稿范围）。
- **`math.ode.existence-uniqueness`** 是否写了方程组（二阶方程组）的情形，我没读那一节正文；`covariant-derivative`、`geodesics` 引它之前要核，不是就写「对方程组同样成立，这里不证」。
- **`second-fundamental-form` 的「离开切平面的高度」**用到二元泰勒公式，`taylor-multivariable` 不在链上，按旁白处理；如果写稿时发现推理离不开它，再加前置（层级不变：它在第 13 层左右，要落盘时再算）。
