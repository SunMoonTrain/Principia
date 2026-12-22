# 待办

截至 2026-12-08，内容批次 27 写完、提交以后。`docs/plan.md` 仍是唯一依据。这里把散在各批记录里、还没做的事集中列出来，每条注明记在 `plan.md` 哪一行。行号是当天的行号；文件改过以后，按原话找。后四段每条末尾的「记在」后面是 plan.md 的行号，同一条记了几处的都列出，括号里是批次或章节。文件路径从仓库根起；`小节:行号` 指那一节的 `lesson.md`，`小节#锚点` 指那一节的锚点，单写的 `:行号`、`#锚点` 指前面刚提到的那个文件或小节。不在仓库里的材料写「备份目录」下的路径，备份目录指 `~/.claude/projects/-Users-sunmoontrain-Principia/c208bdf3-d0ba-40c6-b884-1564d13ba51b/work/`。当天「接下来的批次」以后的四段共 195 条：原有问题 65 条，写代码的待办 23 条，以后写到时做 96 条，待定的决定 11 条。同一天稍后做了模型测试，写回 `plan.md` 以后「待定的决定」多了 1 条（共 196 条、12 条）；2026-12-13 把模型测试的 `bayes` 并进来，这 1 条又去掉了，「原有问题」多了 2 条（现在共 197 条：原有问题 67 条，写代码的待办 23 条，以后写到时做 96 条，待定的决定 11 条），`plan.md` 的行号也变了：这里记的行号，原来在 286 到 338 行的加 19，340 到 2903 行的加 21，2905 到 2921 行的加 26，2922 行以后的加 29；285 行以前的不变。2026-12-13 `plan.md` 又加了批次 28 起用的两段提示词模板：照上面算完以后，落在 3145 到 3179 行的再加 34，3180 行以后的再加 59。

## 接下来的批次

### 批次 28：微分几何 12 节、抽象代数群那条线 13 节（共 25 节）

- 已做（2026-12-13）：
  1. 决定稿重做（2026-11-25 的原稿在旧电脑的会话备份目录里，丢了），这次放在仓库里：`docs/decisions/batch-28-differential-geometry.md`、`docs/decisions/batch-28-abstract-algebra.md`；你批了，各条全照推荐。
  2. 大纲改动落盘，单独一个提交：新建 `gauss-map`、`cyclic-groups`、`permutation-parity`、`integral-domains` 4 节，改标题 2 节、goal 6 节、前置 17 处（含拓扑 1 节、群表示论 2 节）。
  3. `plan.md` 加了「- 批次 28：」一项（顺延到批次 29 的、三条对照、两条线各 6 步的次序、大纲改动、做法），和批次 28 起用的写稿、审查提示词。
- 做完了（2026-12-13，下面三条原来列在「没做」里）：
  1. 写、审、修订、复核：25 节都写完、审过了（2026-12-13），分六波：第一波 `regular-curves`、`regular-surfaces`、`divisibility`、`groups`，第二波 `curvature`、`first-fundamental-form`、`modular-arithmetic`，第三波 `frenet-frame`、`second-fundamental-form`、`subgroups`，第四波 `gauss-map`、`christoffel-symbols`、`cosets-lagrange`、`cyclic-groups`、`homomorphisms`、`symmetric-groups`，第五波 `principal-curvatures`、`covariant-derivative`、`group-actions`、`normal-subgroups`、`permutation-parity`，第六波 `theorema-egregium`、`geodesics`、`class-equation`、`isomorphism-theorems`。每波的记录见 plan.md「- 批次 28：」一项的「写下来以后」。
  2. 画廊 `packages/sim/src/GalleryDemo.tsx:33`、`:43` 的「最大公约数」改成了「最大公因数」。
  3. 收尾：决定稿点名的四节（变分法 `holonomic-constraints`、牛顿力学 `earth-rotation`、单变量微积分 `hyperbolic-functions`、逻辑与集合 `rational-construction`）改了；「消去律」进了抽象代数的表；新术语全站补标；连同补标带出来的共 13 节退回、复核、改回 `reviewed`。记录见 plan.md「- 批次 28：」一项的「收尾」，报告是 `docs/reviews/batch-28-closeout.md`。
- 这一批留给以后的（都记在 plan.md「- 批次 28：」一项的「收尾」里）：交给下游小节的话（`gauss-bonnet`、`riemannian-metrics`、`quotient-topology`、`direct-products`、`finite-fields`、`sylow`、`rings` 等）；原有问题 2 条（复分析 `complex-logarithm:73` 的「互素」；全站旧节同一块里同一术语标两次的 177 处）；没改的小处（`first-fundamental-form` 正文「照罗盘」开船、`number-constructions:119` 的长句、`regular-surfaces` 的局部参数化定义没有改宽）。
- 下面各段里写着「见备份目录 `b28/…`」的地方，那些文件已经没有了，以 `docs/decisions/` 下重做的两份为准。

### 批次 29：量子力学、热学统计力学、概率论和拓扑第二批、振动与波 `membrane-modes`

- 2026-12-13 你定了范围：先数学。概率论剩下的 21 节、拓扑剩下的 13 节、振动与波 `membrane-modes`，共 35 节；量子力学、热学统计力学顺延到批次 30。
- 2026-12-14 你批了三份决定稿（各条全照推荐）：`docs/decisions/batch-29-probability.md`、`batch-29-topology.md`、`batch-29-membrane-modes.md`。大纲改动已落盘（前置 16 处、goal 2 处，不新建小节）。安排见 plan.md「- 批次 29（」一项。2026-12-22 写完，共 39 节（振动与波 23 节、拓扑 27 节、概率论 37 节全部写完）；还差收尾：旧小节补标、加锚点、改链接，退回复核，整批写回。拆过四次节：`surfaces` 拆出 `orientability`，`euler-characteristic` 拆出 `surface-classification`，`multivariate-normal` 拆出 `bivariate-normal`（你 2026-12-21 定的），`random-walks` 拆出 `gamblers-ruin`（2026-12-22 定的）。`circle-fundamental-group`、`moment-generating-functions` 两节你定了留 61 分钟，`central-limit-theorem` 留 65 分钟，`npm run check` 对它们报「超过 60」是这个决定留下的。
- 下面这几条是起草以前留的，原来的决定稿（备份目录的 `b27/decisions-probability.md`、`b27/decisions-topology.md`）已经丢了，以仓库里重做的三份为准；「批次 29 的起草」那一段各条，重做的决定稿第 7 节逐条对照过。
- 要重新调研的：概率论第 14–18 层另外 13 节；拓扑 `heine-borel` 等 6 节。拓扑 `fundamental-group` 起 4 节，等抽象代数 `groups` 写完再写；批次 28 大纲落盘时它的前置由 `groups` 换成 `homomorphisms`，那以后要等批次 28 的抽象代数审完、至少审到 `homomorphisms`（抽象代数决定稿第 13 条甲，见备份目录 `b28/decisions-abstract-algebra.md:152`、`:373`，`b28/decisions-scope.md:270`；plan.md:2890 只记了条号，没写换成什么）。
- 各节要接住的交接，见下面「以后写到时做」。

### 计算机（另一条线，见 `docs/cs-plan.md`）

- 代码台阶第一阶段 C0–C6（含 C5b）和第二阶段的第一级 C7 都已合并（C6、C7 都在 2026-11-21）。下一级 C8（计算机网络）开工前，Claude 先把那一级写细，你看过再发。
- CS 批次 0（全部 cs 领域的目录）还没写，`content/` 下还没有 `cs`。

## 原有问题（下次改到那几节时顺手补）

### 数学

#### 数学分析

- `content/math/analysis/limsup-liminf/lesson.md:42`：锚点段以冒号结尾，后面的编号列表落在卡片外；记在 plan.md:1148（批次 16）
- `content/math/analysis/limit-properties/lesson.md:53`：第一次出现的「逆否命题」没括注 contrapositive；记在 plan.md:1879、1891、1974（批次 25），2461（批次 26）
- `content/math/analysis/subsequences/lesson.md:35`：第一次出现的「逆否形式」没括注 contrapositive；记在 plan.md:1842、1891、1974（批次 25），2461（批次 26）
- `content/math/analysis/real-construction/problems.yaml:137`：第 7 题第 3 级提示写「只需验证和等价类的选取无关」；改成「和代表元的选取无关」；记在 plan.md:1849、1891、1974（批次 25），2109、2461（批次 26）
- `content/math/analysis/integrable-functions/problems.yaml:139`：第 7 题第 3 级提示「单调函数的间断点只有可数个」；改成「至多可数个」，同时给本题 `:137` 和 `content/math/analysis/nested-intervals/lesson.md:80` 的两条整节链接加锚点（`countable-sets#def-countable`、`uncountable-sets#def-uncountable`）；记在 plan.md:2105、2169、2454、2461（批次 26）
- `content/math/analysis/nested-intervals/problems.yaml:154`：第 8 题题干用了「巴比伦算法（Babylonian method）」，这个名字只在 `bounded-monotone:109` 例 2 的标题里起过、没有锚点；照「术语规范」锚点那一条（plan.md:248），下次改到时换说法，或把定义写进讲解、加锚点、进表；记在 plan.md:2889（批次 27）

#### 单变量微积分

- `content/math/calculus/special-limits/lesson.md:85`：第一个动画 `sin(x)/x` 在样点上取到 0/0；照附录 FunctionPlot 讲 0/0 的那条改；记在 plan.md:1279（批次 18）
- `content/math/calculus/fundamental-theorem/lesson.md:38`：「变上限积分和求导是互逆的」只有一边成立；记在 plan.md:2101、2169、2461（批次 26）
- `content/math/calculus/hyperbolic-functions/problems.yaml:159`：第 8 题第 3 级提示（2）「越往两边弯得越厉害」和曲率的意思相反；由批次 28 微分几何收尾的写稿员改，这一节退回 `written`，以批次 28 的安排为准（见上面「接下来的批次」批次 28）；记在 plan.md:2841（批次 27）

#### 多变量微积分

- `content/math/vector-calculus/vector-fields/problems.yaml:133`：第 8 题参考解答链到 `line-integrals`；改链 `conservative-fields`；记在 plan.md:1103（批次 15）
- `content/math/vector-calculus/vector-identities/lesson.md:52`：替代文字写「黑点」；照 plan.md:232 改叫「圆点」，SVG 里点的颜色一并看；记在 plan.md:1459（批次 20）
- `content/math/vector-calculus/jacobian/lesson.md:52`：替代文字写「黑点」；照 plan.md:232 改叫「圆点」，SVG 里点的颜色一并看；记在 plan.md:1459（批次 20）
- `content/math/vector-calculus/differentiability/lesson.md:59`：替代文字写「黑点」；照 plan.md:232 改叫「圆点」，SVG 里点的颜色一并看；记在 plan.md:1459（批次 20）
- `content/math/vector-calculus/delta-3d/problems.yaml:123`：第 7 题参考解答「$\rho$连续时结论成立」，条件比 `greens-functions` 定理 1 弱，不够；记在 plan.md:2310、2385（批次 26），2707、2824（批次 27）
- `content/math/vector-calculus/divergence-theorem/lesson.md:8`：`minutes` 是 35，照现在的尺子约 17；等统一重估旧节时再改；记在 plan.md:2371、2378（批次 26）

#### 复分析

- `content/math/complex-analysis/complex-power-series/lesson.md:93`：误区里的「收敛圆周」没括注英文；记在 plan.md:1774（批次 24）
- `content/math/complex-analysis/holomorphic/lesson.md:84`：全节第一次出现的「像」没括注 image；记在 plan.md:1883、1891、1971、1974（批次 25），2461（批次 26）
- `content/math/complex-analysis/complex-logarithm/lesson.md:79`：全节第一次出现的「像」没括注 image；记在 plan.md:1883、1891、1971、1974（批次 25），2461（批次 26）
- `content/math/complex-analysis/conformal-maps/lesson.md:16`：全节第一次出现的「像」没括注 image；记在 plan.md:1883、1891、1971、1974（批次 25），2461（批次 26）
- `content/math/complex-analysis/power-series/lesson.md:67`：全节第一次出现的「像」没括注 image；记在 plan.md:1883、1891、1971、1974（批次 25），2461（批次 26）
- `content/math/complex-analysis/conformal-maps/problems.yaml:134`：第 7 题「逆映射」没括注英文；改时顺手补同一节 `lesson.md:16` 的「像」；记在 plan.md:2145、2461（批次 26）
- `content/math/complex-analysis/complex-functions/problems.yaml:41`：第 2 题第 3 级提示「原像」没括注英文；记在 plan.md:2461（批次 26）

#### 常微分方程

- `content/math/ode/series-solutions/lesson.md:32`：链接文字「复数」和目标节标题不一致；改成「复数与复平面」；记在 plan.md:1595（批次 22），1659（批次 23）
- `content/math/ode/existence-uniqueness/problems.yaml:103`：第 6 题第 2 级提示「归纳假设」没括注英文；记在 plan.md:2461（批次 26）

#### 变分法

- `content/math/calculus-of-variations/direct-methods/lesson.md:55`：「特征值」没进变分法的表、没标；进表、补标，下次改到变分法时再定；记在 plan.md:2371、2378（批次 26）
- `content/math/calculus-of-variations/beltrami-identity/problems.yaml:117`：第 6 题第 3 级提示「满射」没括注英文；记在 plan.md:2461（批次 26）

#### 偏微分方程

- `content/math/pde/heat-equation/heat-flux.svg:1`：画布宽 520，窄于 580；照「以前写的不回改」先不动，改到这一节时加宽到 580–680、图形居中（plan.md:2817 第 3 条）；记在 plan.md:2824（批次 27）

#### 概率论

- `content/math/probability/bayes/problems.yaml:90`（第 3 题，出租车问题）：和讲解开头的检测例子、例 1 是同一个结构，代一次贝叶斯公式就出答案，不够中等题；审查建议保留情境，改问「目击者认对颜色的概率至少要多大，肇事车是蓝色的概率才超过一半」（答案 0.85，正好等于绿车的比例）。改题要连提示、解答、`tools/verify/math.probability.bayes.ts` 一起改，这一节退回 `written` 复核；记在 `docs/reviews/batch-27-model-test-bayes.md` 的「新发现的问题」第 1 条
- `content/math/probability/bayes/problems.yaml:93`（第 3 题题干）：「多数人答 $80\%$」可能说过头，文献里说的是最常见的答案、答案的中位数是 80%；改成「最常见的答案是 $80\%$」；记在同一份报告「新发现的问题」第 2 条

#### 拓扑

- `content/math/topology/connectedness/lesson.md:64`（「区间连通」一块的末段）：`content/math/topology/topological-spaces/problems.yaml:246`（第 8 题参考解答）说 $\R$ 上既开又闭的只有 $\varnothing$、$\R$（「连通性，以后讲」），`connectedness` 因为篇幅没有兑现；可加约 70 字的旁白放在这里，下次改到 `connectedness` 时再定（这一节的字数离 `minutes` × 52 只余 14 字，加了先重数再定 `minutes`，见 plan.md:2871）；记在 plan.md:2900（批次 27）

### 物理

#### 分析力学

- `content/physics/analytical-mechanics/euler-equations/lesson.md:27`：锚点段以冒号结尾，后面的行间公式落在卡片外；记在 plan.md:1148（批次 16）
- `content/physics/analytical-mechanics/virtual-work/problems.yaml:140`：第 6 题第 3 级提示的长行内公式把页面撑宽 13 像素；拆成行间公式；记在 plan.md:1367（批次 19）

#### 牛顿力学

- `content/physics/newtonian-mechanics/bernoulli/problems.yaml:170`：第 8 题第 3 级提示只问了「压强差做的功到哪里去了？」一句；照「提示分级」写完整（已写的不专门回改）；记在 plan.md:1774（批次 24）
- `content/physics/newtonian-mechanics/bernoulli/lesson.md:23`：只定义了本节的「理想流体」（不可压缩），全节没说它和狭义相对论 `stress-energy-tensor` 的「理想流体」（perfect fluid，可以压缩）不同；照记录说清差别（写 `bernoulli` 时漏了）；记在 plan.md:790（批次 8），1516（批次 21）
- `content/physics/newtonian-mechanics/drag/lesson.md:32`：「形状相同时，重的物体终端速度大」漏了「大小相同」；记在 plan.md:2423（批次 26）
- `content/physics/newtonian-mechanics/drag/lesson.md:93`：误区里「形状相同的物体，重的终端速度大」漏了「大小相同」；记在 plan.md:2423（批次 26）

#### 狭义相对论

- `content/physics/special-relativity/stress-energy-tensor/lesson.md:67`：$\dd\vb a$ 括注成 area element；换成 vector area element；记在 plan.md:1103（批次 15）
- `content/physics/special-relativity/stress-energy-tensor/lesson.md:91`：「粘性」；改成「黏性」；记在 plan.md:1713、1730、1774（批次 24）
- `content/physics/special-relativity/time-dilation/lesson.md:81`：「GPS 靠钟的读数测距离，不修正就完全不能用」说过头；改成只说钟差折成的距离；记在 plan.md:2418、2423（批次 26）
- `content/physics/special-relativity/spacetime-interval/lesson.md:8`：`minutes` 是 35，超过 30 分钟的上限（plan.md:48），照现在的尺子折算 35.0（批次 6 写的）；记录只说已写的不拆，没说要改什么，可以和 `divergence-theorem` 那条一起等统一重估旧节时再看；记在 plan.md:2423（批次 26）
- `content/physics/special-relativity/twin-paradox/lesson.md:8`：`minutes` 是 35，照现在的尺子折算 43.0（批次 7 写的），都超过 30 分钟的上限（plan.md:48）；记录只说已写的不拆，没说要改什么，可以和 `divergence-theorem` 那条一起等统一重估旧节时再看；记在 plan.md:2423（批次 26）

#### 电磁学

- `content/physics/electromagnetism/gauss-law/lesson.md:25`：$\dd\vb a$ 括注成 area element；换成 vector area element；记在 plan.md:1103（批次 15）
- `content/physics/electromagnetism/lorentz-force/lesson.md:77`：图注写「黑点」；照 plan.md:232 改叫「圆点」，SVG 里点的颜色一并看；记在 plan.md:1459（批次 20）
- `content/physics/electromagnetism/ac-circuits/lesson.md:35`：「辐角」没括注英文；记在 plan.md:1595（批次 22），1659（批次 23）
- `content/physics/electromagnetism/field-momentum/lesson.md:27`：「平面波」没括注英文；记在 plan.md:1659（批次 23）
- `content/physics/electromagnetism/fresnel-equations/lesson.md:31`：「平面波」没括注英文；记在 plan.md:1659（批次 23）
- `content/physics/electromagnetism/skin-effect/lesson.md:27`：「平面波」没括注英文；记在 plan.md:1659（批次 23）
- `content/physics/electromagnetism/waves-in-media/lesson.md:36`：「平面波」没括注英文；记在 plan.md:1659（批次 23）
- `content/physics/electromagnetism/fresnel-equations/lesson.md:36`：「波矢」没括注英文；记在 plan.md:1659（批次 23）
- `content/physics/electromagnetism/ampere-law/lesson.md:45`：「奇点可积，结论仍然成立」的理由不成立（plan.md:2615：一阶导数能移进积分号，二阶的不能，这一处属后一层）；记在 plan.md:2310、2385（批次 26），2615、2707（批次 27）
- `content/physics/electromagnetism/poisson-equation/lesson.md:46`：「平均值性质」没括注 mean value property；记在 plan.md:2824（批次 27）
- `content/physics/electromagnetism/images-uniqueness/lesson.md:27`：「平均值性质」没括注 mean value property；记在 plan.md:2824（批次 27）
- `content/physics/electromagnetism/images-uniqueness/problems.yaml:117`：第 6 题第 3 级提示「法向导数」没括注 normal derivative；记在 plan.md:2824（批次 27）
- `content/physics/electromagnetism/waveguides/problems.yaml:98`：第 5 题第 2 级提示「法向导数」没括注 normal derivative；记在 plan.md:2824（批次 27）

#### 光学

- `content/physics/optics/coherence/lesson.md:74`（和 `:77`）：动画用 `+ 1e-9` 避开 0/0；照 `michelson-interferometer:71` 的和式写法改；记在 plan.md:1215（批次 17）
- `content/physics/optics/single-slit-diffraction/lesson.md:76`（和 `:79`）：动画用 `+ 1e-9` 避开 0/0；照 `michelson-interferometer:71` 的和式写法改；记在 plan.md:1215（批次 17）
- `content/physics/optics/coherence/problems.yaml:93`：第 5 题说钠双线「一样亮」；照 `michelson-interferometer:58` 改；记在 plan.md:1215（批次 17）
- `content/physics/optics/birefringence/lesson.md:102`（和 `:104`）：例 1 同一块里同一个术语标了两次；记在 plan.md:1216（批次 17）
- `content/physics/optics/lasers/lesson.md:117`（和 `:119`）：例 2 同一块里同一个术语标了两次；记在 plan.md:1216（批次 17）
- `content/physics/optics/birefringence/lesson.md:75`：图注写「黑点」；照 plan.md:232 改叫「圆点」，SVG 里点的颜色一并看；记在 plan.md:1459（批次 20）
- `content/physics/optics/jones-calculus/lesson.md:22`：「辐角」没括注英文；记在 plan.md:1595（批次 22），1659（批次 23）
- `content/physics/optics/brewster-angle/lesson.md:22`：「（振幅）反射系数」没括注英文；记在 plan.md:1659（批次 23）
- `content/physics/optics/aberrations/lesson.md:103`：图注说横轴是真空中的波长，点却画在空气中的值上（`:89`、`:91`）；记在 plan.md:2339、2403（批次 26）

#### 振动与波

- `content/physics/oscillations-waves/reflection-transmission/problems.yaml:150`：第 7 题参考解答「小几千倍」不合倍数的写法（plan.md:273）；记在 plan.md:1867、2022（批次 25）
- `content/physics/oscillations-waves/gas-sound-speed/lesson.md:51`：「一般物质的两种体积模量之比也是比热容比，这里不证」；可加「证明见[麦克斯韦关系]第 5 题」；记在 plan.md:2008（批次 25）
- `content/physics/oscillations-waves/standing-waves/lesson.md:34`：「射来的波」没写「简谐」；改成「射来的简谐波」，`minutes` 不变；记在 plan.md:2840（批次 27）

#### 广义相对论

- `content/physics/general-relativity/gps-clocks/lesson.md:29`：「地心参考系」只加了锚点，没进表；进表、补标，名字和英文照狭义相对论 `twin-paradox` 第 8 题；记在 plan.md:2413（批次 26）

## 写代码的待办

- 页面检查的压线检查：排除被后画的、不透明填充的图形盖住的采样点（现在会误报，如 `content/physics/electromagnetism/larmor-formula/stopped-charge.svg`）；工具不在仓库里，主脚本是备份目录的 `pagecheck.mjs`，只排除 clip-path；写代码的会话以后改工具时做；记在 plan.md:1750（批次 24），2401（批次 26）
- 页面检查加一项：行内公式的右边界超过所在块的内容右边界时报出来；把备份目录的 `b25/run-ph/wrap2/pagecheck2.mjs:130` 起的 `inlineOver` 并进主脚本 `pagecheck.mjs`；写代码的会话以后改工具时做；记在 plan.md:272（排版规范，批次 25 写的），1750（批次 24），2002（批次 25）
- 「公式和紧贴的标点不拆行」（`src/styles/global.css:962` 的 `.nobr`，`shared/cjk-spacing.ts:161`）：太长的会撑出卡片，手机宽度下正文也有（如 `content/physics/analytical-mechanics/hamiltons-principle/lesson.md:113`）；以后要支持手机时改，所有领域一起解决；记在 plan.md:272（排版规范，批次 8 写的），3931（批次 19 期间）
- 符号表达式判等：`compiler/schema.ts:53` 起的答案类型里还没有；做法是在随机点上数值比较；没定时间；记在 plan.md:344（题目与判题）
- 星图按学科、领域筛选：还没做；没定时间；记在 plan.md:450、454（立体星图），3690（台阶 5），3711（台阶 6）
- 动画组件第二批 6 个（ParticleMotion、Wave1D、Surface3D、ComplexMap、Distribution、Construction）：`packages/anim/src/registry.ts:5`–`:11` 现在只有 5 个组件；台阶 10 做，实现时补全附录的写法；记在 plan.md:521、3020、3194–3200
- iPad 补测：iPad 刷新看到进度、iPad 尺寸下点术语出浮窗、真 iPad 走 `start:lan`、局域网地址下的剪贴板；以后补测；记在 plan.md:2959，3645（台阶 3），3674（台阶 4）
- 编译器按文件缓存：现在每次全量校验；等内容多了再做；记在 plan.md:3587（台阶 1）
- 内容包偏大：`generated/domains/math.pde.json` 现在约 30 MB；台阶 3 已开 gzip，还不够再按小节拆包或去掉 MathML；记在 plan.md:3595（台阶 1）
- 题面精度要求只认三种写法（`compiler/text-rules.ts:49` 的 `PRECISION_RE`），「保留到小数点后两位」「精确至」认不出；没定时间；记在 plan.md:3596（台阶 1）
- 网站 JS 包带上完整的 math.js（约 1 MB，`shared/expr.ts:5`）：改成只引入判题用到的函数；没定时间；记在 plan.md:3623（台阶 2）
- 同一台设备几个标签页共用一份待发送队列和笔记草稿（`src/progress/ProgressContext.tsx:33`、`src/progress/notes.ts:29`），同时断线时后写的覆盖先写的；没定时间；记在 plan.md:3650（台阶 3），3675（台阶 4）
- 开发模式下打开小节、做题照样写进本仓库 `progress/`（`server/vite-plugin.ts:12` 的 `dataRoot: root`）：记录只给了绕开的办法（先 `npm run build`，再 `npm run serve -- --data <另一个仓库>`），没说要改；要改就让开发模式也能指定数据目录；没定时间；记在 plan.md:3651（台阶 3）
- 批语按纯文字显示，里面的公式不排版（`src/components/ProblemWork.tsx:93`）；没定时间；记在 plan.md:3673（台阶 4）
- 复习列表要读整个领域的内容包才显示题干（`src/pages/ReviewPage.tsx:61`），领域多了第一次打开慢；没定时间；记在 plan.md:3676（台阶 4）
- 星图节点标题里的公式显示成 TeX 原文（`src/components/StarMap.tsx:440`）；没定时间；记在 plan.md:3697（台阶 5）
- 在真 Chrome 页面上看一遍：台阶 6、7 的「减少动态效果」（plan.md:3713、3740），台阶 7「1× 时和真实时间一样快」（plan.md:3739），批次 0 后立体图的帧率和拖动手感（plan.md:3775），批次 9 LinearMap2D 的帧率和拖动手感（plan.md:3897）；这几处只按代码或单元测试核过，plan.md 没有看过的记录；两处帧率和拖动手感 plan.md 写的是「要你在 Chrome 里试」「要你在 Chrome 里看」，由用户看，别的几处没说谁看；没定时间；记在 plan.md:3713、3739、3740、3775、3897
- 控制台有「THREE.Clock 已弃用」的提示，来自 react-three-fiber（`package.json:32`）；等 react-three-fiber 升级；记在 plan.md:3717（台阶 6）
- 触屏上没有悬停读数（`packages/anim/src/FunctionPlot.tsx:218` 只有指针移动）；相图上点一下放轨迹在触屏上没试过；没定时间；记在 plan.md:3741（台阶 7）
- 星图触屏上的双指缩放没做（`src/components/StarMap.tsx:303` 只认 Ctrl+滚轮）；iPad 以后再说；记在 plan.md:3775（批次 0 后）
- 平面星图缩到最小时，领域名太近的不写，连线多、全图像一团灰网（`src/components/StarMap.tsx:376`）；没定时间；记在 plan.md:3776（批次 0 后）
- 组件重新挂载这类问题没有自动测试：测试在 node 环境跑（`vitest.config.ts:7`），没有 DOM；要测得先加 jsdom、happy-dom、Testing Library 这几个开发依赖；没定时间；记在 plan.md:3802（批次 1 期间）
- 给子 agent（写稿员、审查员、收尾和核对的 agent）的提示词都带上这句：跑 .ts 脚本用仓库的 `node_modules/.bin/tsx`（写绝对路径），npx 只在仓库目录里跑，不下载、不安装仓库里没有的包。plan.md「给写内容 agent 的提示词」「给审内容 agent 的提示词」两份模板已经写了，写代码的会话在工作流脚本里另拼的提示词也要带上（起因见「待定的决定」`~/.npm/_npx` 那条）；以后每次起子 agent 时做；记在 plan.md:2886、2887（批次 27），3111、3148（提示词模板）

## 以后写到时做

### 批次 29 的起草

- 概率论第二批 8 节（`entropy`、`linearity-of-expectation`、`markov-chains`、`vitali-set`、`sigma-algebras`、`stationary-distributions`、`exponential-distribution`、`inequalities`；原来 9 节里的 `bayes` 已在 2026-12-13 由模型测试的稿子并进来）：起草时照决定稿再核讲什么、退路，再进术语（原定 9 节共 15 条，其中全概率公式、贝叶斯公式两条已随 `bayes` 进表）；决定稿在备份目录的 `b27/decisions-probability.md`；批次 29 起草时做（原写批次 28）；记在 plan.md:2478、2738、2760、2842（批次 27）
- 概率论「讨论过、不加的前置」（`joint-distributions`、`functions-of-random-variables`、`sums-of-random-variables`）：起草时再试算；记在 plan.md:2590（批次 27）
- 已写的小节指向概率论第二批 9 节的各处：起草时再核；记在 plan.md:2662（批次 27）
- 概率论第二批的词，扫补标用的排除表：到那一批再列；记在 plan.md:2753（批次 27）
- 概率论第 14–18 层另外 13 节（`functions-of-random-variables` 到 `random-walks`）：批次 29 再调研（原写批次 28）；记在 plan.md:2478、2842（批次 27）
- √N 那几处（量子力学 `hydrogen-spectrum` 第 5 题第 2 级提示、分析力学 `hamiltonian-chaos:123`、热学 `heat-conduction-diffusion:115`）：概率论第二批兑现（批次 29，原写批次 28）；记在 plan.md:2660、2842（批次 27）
- 拓扑第二批 3 节（`product-topology`、`quotient-spaces`、`quotient-topology`）：批次 29 起草时（原写批次 28）照拓扑决定稿重核讲什么、退路，再进 8 条术语（plan.md:2762 列的 9 条里，有界集 `bounded-set` 归 `heine-borel`）；决定稿在备份目录的 `b27/decisions-topology.md`；记在 plan.md:2482、2663、2676、2762、2842（批次 27）
- 拓扑 `heine-borel`、`sequential-compactness`、`path-connectedness`、`homotopy`、`surfaces`、`euler-characteristic`：批次 29 再调研（原写批次 28）；`fundamental-group` 起 4 节要等什么，见上面「接下来的批次」批次 29；记在 plan.md:2482、2842、2890（批次 27）
- 拓扑第二批的前置改动：`heine-borel` 起名有界集、不挂回 `nested-intervals`；`sequential-compactness` 挂 `metric-convergence`（要有界集就改挂 `heine-borel`、去掉 `compactness`）；`path-connectedness` 挂 `closure-interior`；`surfaces` 挂 `hausdorff`、`heine-borel`，去掉 `compactness`；`quotient-topology` 说「由泛性质」就进表 `universal-property`；写那几节时做；记在 plan.md:2688（批次 27）
- 振动与波 `membrane-modes`：起草时再核定下的写法，照写回交接的锚点、零点表、频率比、别再用的数写；矩形膜、同频的模、定音鼓留给它；批次 29 做；记在 plan.md:2511、2679、2843（批次 27）

### 概率论

- 概率论 `entropy`：信息熵另起 id，和热学的熵分开；写这一节时做；记在 plan.md:1865、1994（批次 25），2662（批次 27）
- `sigma-algebras`：写清同一节里的 Pow(Ω) 和概率 P；说开集时按规矩 C 标 `math.topology.open-set`；挂 `uncountable-sets`（plan.md:2467）；兑现 `random-variables:36`（事件经过补、可数并、可数交还是事件；现在没有锚点，只链 `probability-axioms` 整节）和 `:38`（$g$ 连续时 $g(X)$ 也是随机变量，这里不证），给出可链的定理；σ 代数进表后补标 `probability-axioms:43`（现在只括注）；概率的连续性（`distribution-functions#thm-continuity-of-probability`，只加了锚点）在这一节第二次用到，就进表、补标；写这一节时做（批次 29）；记在 plan.md:2112、2467（批次 26），2689、2888、2895（批次 27）
- `vitali-set`：链 `axiom-of-choice`、`countable-subsets` 的锚点；写这一节时做（批次 29；plan.md:2467 交给它的照旧有效）；记在 plan.md:2467（批次 26），2888、2895（批次 27）
- `poisson-distribution`、`moment-generating-functions`、量子力学 `delta-potential`：以 `taylor-series`、`dirac-delta` 为前置，记号照批次 21（同批的复分析 `complex-exponential` 已写）；写这几节时做；记在 plan.md:1527（批次 21）
- 概率论的 $p$、$f$、$\mu$、$F$、$\Omega$、$P$ 和热学、量子力学的记号相撞时：由那一批在节首说明；记在 plan.md:2685（批次 27）
- `markov-chains`：要把 $P(A\mid B\cap C)$（分两次缩小和一次缩到 $B\cap C$ 一样，设计稿的退路删掉了）当已知用时，引 `bayes` 第 5 题（1）（那里当场证了）或当场说明；写这一节时做。原来同一条里 `bayes` 的两件（回指 `conditional-probability#def-tree-diagram`、当场说明）已随 2026-12-13 并进来的稿子做了；记在 plan.md:2892（批次 27）
- `linearity-of-expectation`、`functions-of-random-variables`：`continuous-distributions:56` 的 $\E\bigl(g(X)\bigr)=\int_{-\infty}^{+\infty}g(x)f(x)\,\dd x$ 只叙述、不证，$g(X)$ 既不是离散型也不是连续型时，这个积分就是期望的定义；回指那里，别另立不一致的定义；`expectation` 只以链接提到期望的线性性，没当名词用；写这两节时做；记在 plan.md:2854、2893（批次 27）
- `functions-of-random-variables`、`exponential-distribution`、`normal-distribution`：`continuous-distributions` 的密度约定是除有限个点外连续、在这些点处左右极限都存在（`:27`、`:32`），定理 1 带着这个条件；用到无界的密度（如 $X^2$ 的）时重述条件，或说明结论照样成立；写这几节时做；记在 plan.md:2854、2894（批次 27）
- `normal-distribution`、`central-limit-theorem` 要用 `:term` 标「标准化」：先给 `variance#def-standardization`（现在只加了锚点）进表；写这两节时做；记在 plan.md:2894（批次 27）
- `exponential-distribution`：`discrete-distributions:59` 起的几何分布只在前 $k$ 次上算概率，没有给无穷次重复的样本空间，这一节要说清；`continuous-distributions` 例 2 已说均匀分布没有无记忆性；写这一节时做；记在 plan.md:2896（批次 27）
- `inequalities`：`variance:113`（例 2）算完偏离几个标准差后说「这样的偏离有多大可能，见[马尔可夫不等式与切比雪夫不等式]」，两个不等式在那里只当节名（链接文字），没当名词用；这一节兑现那一问，可以回指例 2；写这一节时做；记在 plan.md:2896（批次 27）
- `distribution-functions:60`「满足这四条的函数都是某个随机变量的分布函数」（定理，这里不证）没有锚点：以后哪一节要直接链这一句，先加锚点；记在 plan.md:2855、2896（批次 27）

### 热学统计力学

- `statistical-entropy`：接 `entropy#thm-fundamental-relation`，兑现已写的四道题指向统计熵的话；写这一节时做；记在 plan.md:2024（批次 25）
- `partition-function`：F=U−TS，自然变量 (T,V)，「自由能」按亥姆霍兹自由能的别名标；U 由 F/T 对 T 的偏导得到，对上 `thermodynamic-potentials` 第 5 题；接多变量微积分两道题对配分函数的预告；写这一节时做；记在 plan.md:1719（批次 24），2024（批次 25）
- `maxwell-speed-distribution`：接 `cylindrical-spherical` 第 8 题、`polar-double-integrals` 第 7 题对麦克斯韦速率分布的预告；写这一节时做；记在 plan.md:1719（批次 24）
- `blackbody-radiation`：兑现 F=−aVT⁴/3（`thermodynamic-potentials` 第 4 题等两道题），接 `em-wave-energy` 第 8 题链过来的那句；写这一节时做；记在 plan.md:1719（批次 24），2024（批次 25）
- `ideal-gas-partition-function`：兑现吉布斯佯谬（`entropy-increase` 第 6 题（3）等两道题）；写这一节时做；记在 plan.md:2024（批次 25）
- `einstein-solid`、`debye-model`：兑现低温热容 C≈aT³（`third-law:36` 链了这两节）；写这两节时做；记在 plan.md:2024（批次 25）
- `ising-model`：一级相变、连续相变要用时进表；兑现 `phase-transitions:71` 和 `van-der-waals` 指向它的话，可用亚稳态、公切线、不稳定段；写这一节时做；记在 plan.md:1871、2024（批次 25）
- `grand-canonical`：吉布斯因子另起 id；巨势别写 Ω；μ 按每个粒子算，开放系统链 `chemical-potential#def-open-system`；写这一节时做；记在 plan.md:1871、2024（批次 25）
- `fluctuations`：兑现 `van-der-waals` 第 8 题「物理量的起伏怎样算」；写这一节时做；记在 plan.md:2024（批次 25）
- `brownian-motion`：加前置 `heat-conduction-diffusion`（试算层级不变）；自己交代 b=6πηr（`viscosity` 删了斯托克斯定律的旁白），记号对齐 b、η，接 `heat-conduction-diffusion` 的 D 和 t≈L²/D；写这一节时做；记在 plan.md:1713、1744、1779（批次 24）
- 「量子数」「德布罗意波长」现在按中学基础词：热学统计部分要用到时按课本核一次；记在 plan.md:2401（批次 26）
- 密部、疏部现在只在图注里起名：第二节要用时，先把起名挪进 `sound-waves` 的讲解、加锚点；记在 plan.md:2025（批次 25）
- 「热接触」「导热壁」：`temperature` 没起名，以后要用的节自己交代或起名；记在 plan.md:1765（批次 24）
- `heat-kernel:57`（引 `heat-conduction-diffusion:115`、`mean-free-path:64`）和 `content/math/pde/heat-kernel/problems.yaml:156`（第 7 题题干，引 `temperature:51` 的「铁导热快」）引了热学原话：热学改到那几句时一起核；记在 plan.md:2360（批次 26）
- `microstates`：`classical-probability` 没写等概率假设的旁白，这一节自己起头，可以链 `classical-probability#def-classical-model`；`classical-probability` 第 8 题第 3 级提示已经链了量子力学「全同粒子」（`identical-particles`），别重复同一道题；写这一节时做；记在 plan.md:2897（批次 27）

### 量子力学

- `radiative-transitions`：接 `larmor-formula`、`dipole-radiation` 的结论，p₀ 是振幅，半经典时 p₀=2|⟨f|qr|i⟩|，数要一致；讲爱因斯坦系数、「简并度相同时吸收和受激辐射的系数相等」和 A/B∝ν³（光学 `lasers` 靠它）；写这一节时做；记在 plan.md:1059（批次 14），1218（批次 17）
- `spin-precession`：「拉莫尔进动」和「拉莫尔公式」是两回事，不要标成 `larmor-formula` 那个 id；写这一节时做；记在 plan.md:1059（批次 14）
- `heisenberg-picture`：用到 (e^A)†=e^{A†} 时交代一句（`matrix-exponential` 没讲）；写这一节时做；记在 plan.md:791（批次 8）
- `aharonov-bohm`：接住 `gauge-potentials` 第 7 题，相位变换的正负号和 φ→φ−∂χ/∂t、A→A+∇χ 配套；写这一节时做；记在 plan.md:1025（批次 13）
- `stationary-states`：接 `separation-of-variables:58`、`:105` 的时间因子和按特征函数展开，`infinite-well` 经它接上；写这一节时做；记在 plan.md:2296、2312、2399（批次 26）
- `wavefunction`：概率诠释、电子一个个积成条纹、强度按合振幅平方算的理由；接 `matter-waves:53` 和误区 1「物质波描述的是什么」；写这一节时做；记在 plan.md:2218、2395、2399（批次 26）
- `hydrogen-wavefunctions`：接 `matter-waves:71`「电子并不沿轨道走」和 `bohr-model` 指向它的题；写这一节时做；记在 plan.md:2399（批次 26）
- `uncertainty-wave-packets`、`free-particle`：接 `hamilton-jacobi` 第 7 题留下的群速度；$k_0=0$ 的波包在自己的表里定义或当场说一句；半宽按 1/e 量、乘积 2，说一句和标准差的换算；写群速度时别说那两句有反例的话；写这两节时做；记在 plan.md:2288、2399（批次 26），2682、2846（批次 27）
- `infinite-well`：接 `matter-waves` 第 6 题「能量和这里的一样」；写这一节时做；记在 plan.md:2399（批次 26）
- `hydrogen-energy-levels`：起名「主量子数」，回答 `bohr-model:80`「定态为什么不辐射」；写这一节时做；记在 plan.md:2297、2399（批次 26）
- `fine-structure`：起名精细结构常数，对上 `bohr-model:59` 的 1/137；写这一节时做；记在 plan.md:2297、2399（批次 26）
- `momentum-operator`、`free-particle` 用 p=ħk 时：「德布罗意关系」进表，补标 `matter-waves:25`，`matter-waves` 随那一批复核；记在 plan.md:2297、2399（批次 26）
- `cross-sections`、`born-approximation`、`partial-waves` 用到「散射角」时：进表，`definedIn` 写 `compton-scattering`；引「约八千分之一」时写铂板；记在 plan.md:2393、2399（批次 26）
- `radiative-transitions`、`hydrogen-energy-levels` 用到「频率条件」「电离能」时：进表；记在 plan.md:2399（批次 26）
- 量子力学 `angular-momentum`：泛称「角动量的量子化」不当玻尔量子化条件的别名，留给这一节处理；写这一节时做；记在 plan.md:2311（批次 26）
- `born-approximation` ← `greens-functions`：讲成「点源的响应乘源再积分」；那边只验证 e^{±ikr}/(4πr) 都满足方程，取哪个往外走由量子力学定；写这一节时做；记在 plan.md:2680、2845（批次 27）
- `central-potentials` ← `spherical-harmonics`：要 Δ_S Y_l^m=−l(l+1)Y_l^m、复数形式、m 从 −l 到 l、正交规范、l≤2 的表，接 `#thm-sh-eigen`、`#thm-sh-orthonormal`、`#def-spherical-harmonic` 的约定；写这一节时做；记在 plan.md:2680、2844（批次 27）
- 玻尔磁子进表时：回头补标 `magnetic-force-on-currents:101`、`magnetization:22`（照 plan.md:250）；记在 plan.md:2320（批次 26）

### 广义相对论

- `spacetime-metric`：起名「坐标时」，接局部惯性系，线元是闵可夫斯基的；写这一节时做；记在 plan.md:2225、2298、2416（批次 26）
- `newtonian-limit`：接 `gravitational-redshift` 的 `#def-gravitational-potential`、引力时间延缓、红移公式；写这一节时做；记在 plan.md:2298、2416（批次 26）
- `geodesic-deviation`：潮汐力的定量留给它，接 `einstein-equivalence-principle:59`；写这一节时做；记在 plan.md:2292、2416（批次 26）
- `light-deflection`：偏折角留给它，接新节例 1、误区 2；写这一节时做；记在 plan.md:2292、2416（批次 26）
- `schwarzschild-solution`：接 `gravitational-redshift` 第 8 题第 3 级提示；写这一节时做；记在 plan.md:2416（批次 26）
- `cosmological-redshift`：接红移误区 2 和 `noether-theorem` 第 8 题；写这一节时做；记在 plan.md:2416（批次 26）
- `einstein-field-equations`：「泊松方程」按意思标 `math.pde.poisson-equation`，不标电磁学那条；写这一节时做；记在 plan.md:2681、2847（批次 27）

### 微分几何

- `principal-curvatures`：形状算子对第一基本形式自伴，坐标下的矩阵一般不对称，不能直接套实对称矩阵的谱定理；先取正交规范基，或用 `quadratic-forms` 第 7 题的同时对角化（要用就写进讲解或加前置）；写这一节时做（批次 28）；记在 plan.md:955（批次 12）
- `stokes-on-manifolds`：「格林公式」「斯托克斯公式」是术语，「高斯公式」是「散度定理」的别名，边界走向照记录；写这一节时照这几条选术语和例子；记在 plan.md:1156（批次 16）
- `regular-curves`、`regular-surfaces`：说清「正则」和本领域「光滑曲线」「光滑曲面」（一阶正则）的关系，按意思选 id；写这两节时做（批次 28）；记在 plan.md:1157（批次 16）
- `exterior-derivative`：接住 curl grad = 0、div curl = 0 对应 d²=0，和 `potentials` 那一处；写这一节时做；记在 plan.md:1158（批次 16）
- `manifolds`：讲「第二可数」时挂 `bases-subspaces`；「黎曼度量」不标拓扑的 `metric`；流形的边界不是 `closure-interior` 的边界；写这一节时做；记在 plan.md:2687（批次 27）
- 批次 28 写微分几何时：正文用到拓扑的度量、同胚、开集、连续映射，照规矩 C 当旁白标（`math.topology.metric`、`homeomorphism`、`open-set`、`continuous-map` 表里都有），不用再照 plan.md:1919 只括注、列进汇报等以后补；局部等距自己定义，不链拓扑（拓扑这一批没给等距映射起名、加锚点）；黎曼度量、度规不标 `math.topology.metric`（plan.md:2767）；记在 plan.md:2890（批次 27）
- 「傅科摆」（批次 28）：`covariant-derivative` 的旁白要提傅科摆，由微分几何收尾的写稿员把它进牛顿力学的表（`physics.newtonian-mechanics.foucault-pendulum`），标 `content/physics/newtonian-mechanics/earth-rotation/lesson.md:43` 的定义段（`:42` 是已有的锚点 `def-foucault-pendulum`），补标 `:74`、`:84`；`earth-rotation` 退回 `written`、随批次 28 复核（见上面「接下来的批次」批次 28；微分几何决定稿第 15 条甲）；记在 plan.md:1462（批次 20）

### 拓扑、群表示论

- 拓扑以后用「环绕数」指 winding number 时：和电磁学 `ampere-law` 第 7 题的「环绕数（linking number）」分开；记在 plan.md:1726（批次 24）
- `heine-borel`：「有限个紧致集的并紧致」只在 `compactness` 第 3 题 B（中等题）里，后面要当已知用，就当场一行证完；要补进 `compactness` 的讲解，就同时换掉那道题（`compactness` 已是 30 分钟，再加 14 字就超上限，见 plan.md:2871）；「有界闭推出紧致」在 `compactness:68` 只是旁白、链到这一节；写这一节时做；记在 plan.md:2898（批次 27）
- `sequential-compactness`：`compactness:70` 的旁白说度量空间里紧致等价于列紧（每个点列都有收敛的子列），「列紧」只括注、链到这一节；这一节照 goal 证这条等价、给「列紧」起名，回指 `compactness:70`；写这一节时做；记在 plan.md:2898（批次 27）
- `path-connectedness`：`connectedness:82` 的「道路连通」只括注、链到这一节；`connectedness` 第 6 题已证 $\R^n$ 的开集连通 ⇔ 折线连通，第 7 题问过 $\R$ 连通 ⇒ 确界原理和 $[0,1]\cup[2,3]$，第 8 题用过单摆的等值集，回指、别再问；`closure-interior#thm-open-neighborhood` 可以按名字引；写这一节时做；记在 plan.md:2899（批次 27）
- `product-topology`：按名字引 `bases-subspaces#thm-subspace-transitive`；包含映射的连续照安排留给它；`metric-convergence` 第 6 题的参考解答提到了乘积拓扑（网页不显示）；写这一节时做；记在 plan.md:2899（批次 27）
- `quotient-spaces`：给自然映射起名，照 plan.md:2468 交给它的做（照旧有效，见 plan.md:2888）。这一节要用良定义，可它的前置是 `continuous-maps`、`equivalence-relations`，链上没有 `number-constructions`；规矩 C 的标记只给旁白（plan.md:249），拿来推理不能只标。批次 29 起草时定：把前置 `equivalence-relations` 换成 `number-constructions`（试算层级不变，换了就能直接用 `math.logic-sets.well-defined`），还是本节自己定义；抽象代数那边定的是自己起名，两边各定各的（备份目录 `b28/decisions-abstract-algebra.md:280`、`b28/decisions-scope.md:223`）；写这一节时做（批次 29）；记在 plan.md:1870（批次 25），2109、2131、2468（批次 26），2888、2901（批次 27）
- `quotient-topology`（批次 29，原写批次 28）让莫比乌斯带（`mobius-strip`）进表后：补标多变量微积分 `surface-integrals:32`、`:75`，连同批次 28 微分几何正文用到的（照微分几何的决定稿）；记在 plan.md:2766、2883、2901（批次 27）
- 连续映射限制到子空间仍连续：`continuous-maps` 没有这条定理，后面的节要用就当场证（`connectedness` 例 1 就是这样写的）；写到要用的节时做；记在 plan.md:2900（批次 27）
- `brouwer-fixed-point`：`contraction-mapping` 第 8 题第 3 级提示已经链过去，这一节可以回指第 8 题（3）的橡皮地图，它是把地图画的整块长方形当空间的例子；写这一节时做；记在 plan.md:2901（批次 27）
- `surfaces`：给「曲面」起名时，和批次 28 微分几何的正则曲面分开；写这一节时做；记在备份目录 `b28/decisions-scope.md:272`（plan.md 里没有）
- 群表示论 `so3-su2`：「二重覆盖」用拓扑第二批的「覆叠」；写这一节时做；记在 plan.md:2689（批次 27）
- 群表示论 14 节（`representations` 起，最长的链 8 节）：批次 28 的抽象代数审完就能写，挂 `homomorphisms`、`class-equation`、`permutation-parity`、`isomorphism-theorems`（抽象代数决定稿第 3 条甲）；抽象代数那边 `class-equation` 要写「$S_n$ 里共轭当且仅当轮换型相同」，`symmetric-groups` 要写 $\sigma(a_1\ \dots\ a_k)\sigma^{-1}$ 那条式子（抽象代数稿已定）；$D_4$ 是 8 个元素，「对称群」只指 $S_n$，`projection-operators` 的「对称分子」到时不叫对称群；排群表示论那一批时做；记在备份目录 `b28/decisions-scope.md:273`（plan.md 里没有）

### 抽象代数

- `modular-arithmetic`：同余进表（现在只有锚点）；良定义照抽象代数决定稿第 6 条甲，由本节自己起名、进表 `math.abstract-algebra.well-defined`，旁白链 `number-constructions#def-well-defined`（plan.md:2128、2470 留的两种办法取后一种；见备份目录 `b28/decisions-abstract-algebra.md:330`–`:335`）；写这一节时做（批次 28）；记在 plan.md:1876（批次 25），2128、2470（批次 26）
- `symmetric-groups`：用 `composition-inverse`，στ 指 σ∘τ，提醒有的书相反；说置换和排列是一件事的两种看法，置换由抽象代数自己起名，排列、乘法原理照 plan.md:2741 是中学基础词，借用不标概率论的 id，$|S_n|=n!$ 用乘法原理当场一句；写这一节时做（批次 28）；记在 plan.md:2101、2131、2470（批次 26），2890（批次 27）
- `homomorphisms`：接逻辑与集合的单射、双射；写这一节时做（批次 28）；记在 plan.md:2470（批次 26）
- `integral-domains`「整环与域」（批次 28 大纲落盘时新建，整环原归 `rings`；写环的那一批写）：接 `rational-construction` 第 8 题第 3 级提示提前提到的「整环」，条件和那里的（4）一条不差；那处链接（`content/math/logic-sets/rational-construction/problems.yaml:250`）由批次 28 抽象代数收尾的写稿员改指 `integral-domains`，`rational-construction` 退回 `written`、随批次 28 复核（见上面「接下来的批次」批次 28）；抽象代数决定稿第 2 条甲、第 5 条甲；写这一节时做；记在 plan.md:2470（批次 26）
- `divisibility`：链 `induction#thm-strong-induction`、`#def-well-ordering`；写这一节时做（批次 28）；记在 plan.md:2470（批次 26）
- 批次 28 写抽象代数群那条线时：拓扑的子空间、不动点、拓扑基、邻域按意思选 id；同胚、不动点照规矩 C 当旁白标（`math.topology.homeomorphism`、`math.topology.fixed-point` 表里都有），不用再照 plan.md:1919 只括注；拓扑记号照审定的：圆周 $S^1$ 第一次写出集合（`continuous-maps:61`、`connectedness:104`），同胚不用 $\cong$，压缩常数写 $\alpha$，$q$ 留给自然映射；记在 plan.md:2890（批次 27）

### 计算机

- 停机问题：引 `uncountable-sets#thm-cantor` 和 `#def-diagonal-argument`；写到停机问题时做；记在 plan.md:2470（批次 26）
- RSA、CRC（`docs/cs-plan.md:317` 说模运算、有限域、多项式在抽象代数）：RSA 要 `modular-arithmetic` 和欧拉定理（欧拉定理照抽象代数决定稿在 `cosets-lagrange` 起名、证完，备份目录 `b28/decisions-abstract-algebra.md:337`），CRC（循环冗余校验）要 `polynomial-rings`、`finite-fields`，都在批次 28 之后；排计算机这几节时看抽象代数写到哪；记在备份目录 `b28/decisions-scope.md:275`（plan.md 里没有）

### 条件到了才做

- 「自然边界」进表时：扫补标要排除变分法的「自然边界条件」；记在 plan.md:1726（批次 24）
- 横电波、横磁波、截止频率：用到第二节时进表（光纤的「模」「截止」和 `waveguides` 对齐）；记在 plan.md:1060（批次 14）
- 热学只加了锚点的 16 个词：第二节当名词用时进表、补标；记在 plan.md:2025（批次 25）
- 广义相对论的惯性质量、引力质量现在只加了锚点：别的节用到时进表、补标；记在 plan.md:2323、2413（批次 26）
- 偏微分方程只加锚点的词（不适定、能量方法、相容条件、泊松核、镜像法、罗德里格斯公式、连带勒让德方程、傅里叶-贝塞尔级数等）：以后的节当名词用到时进表、补标；记在 plan.md:2847（批次 27）
- 概率论只加锚点、没进表的词（安排定的：事件、概率、随机变量、概率分布，以后进表用 `event`、`probability`、`random-variable`、`probability-distribution`，还有杨辉三角、$\E\bigl(g(X)\bigr)$ 那条定理、标准化；安排原要进表、因为只在 `distribution-functions` 一节用而只加了锚点的：概率的连续性）：第二节当名词用到时进表、补标（标准化、概率的连续性另见上面「概率论」）；事件、概率、随机变量、杨辉三角算中学基础词，别的领域借用不补标（plan.md:2741）；记在 plan.md:2740、2741、2855、2856（批次 27）
- 拓扑只加锚点、没进表的词（plan.md:2763 列的词里这一批用到的，都只在一节用；加上写稿员自己定的基元素、生成的拓扑、压缩常数）：第二节当名词用到时进表、补标；其中完备化、内点、边界点别的领域也在用（`cauchy-sequences` 第 8 题，`conformal-maps:52`，`mobius:54`、`:68`，`multivariable-limits:42`），进表时再看补标。稠密只在 `complete-metric-spaces:45` 的引号里出现、没加锚点，分析力学 `hamiltonian-chaos:37` 也用，以后起名时再看补标。聚点、孤立点、更细、更粗、可度量化、直径、等距映射、等价度量、连通分支在网页看得见的文字里没出现（直径、等距映射只在参考解答里），没起名、没加锚点，以后哪一节要用，就在那里起名、加锚点；孤立点进表时再看补标牛顿力学 `kepler-orbits:27`；记在 plan.md:2763、2873、2875（批次 27）

## 待定的决定

- 后面的节当场扩充了定义、写进自己的锚点段以后，旧简介改不改，没定成一般规矩（plan.md:251）。批次 27 补改过两回共 5 条，都只动 `_domain.yaml`、不退回小节：偏微分方程决定第 1 条补改了「简正模」「分离变量法」（plan.md:2817），拓扑决定第 1 条照「简正模」的先例补改了开集、子空间、点列的极限（plan.md:2886）。批次 26 的「特征线」（`burgers-shocks`、`wave-dalembert` 当场扩充）当时定了简介不改（plan.md:2353），批次 27 也没改（拓扑决定第 1 条把「照特征线的先例一条不改」列为另一种选择）。以后再遇到，或要回头改特征线的简介，由写代码的会话定；记在 plan.md:251（术语简介），2353（批次 26），2817、2886（批次 27）
- GLSL 清单怎么查：C11 细化时定（打算构建时用 `@shaderfrog/glsl-parser` 查语法，浏览器里用 `shader` 组件真编译）；记在 plan.md:320（代码清单），另见 `docs/cs-plan.md:270`
- 不解微分方程的带时间演化组件（ComplexMap、Distribution 这类插值、抽样组件）的速度参数：属于数据格式，实现时先问用户；记在 plan.md:506（动画组件），3184（附录）
- 整体法、隔离法的英文：写的是「暂写」whole-system method、isolation method（`content/physics/newtonian-mechanics/_domain.yaml:361`、`:424`），后文没再定；原话没说谁定、什么时候定；记在 plan.md:1273（批次 18）
- 热学 `ising-model` 加不加前置 `free-energy-criteria`：写那一批时定；记在 plan.md:1871、2024（批次 25）
- 定态 `stationary-state` 的 `definedIn` 要不要从 `bohr-model` 挪到 `stationary-states`（`content/physics/quantum-mechanics/_domain.yaml:165`）：写 `stationary-states` 时定；记在 plan.md:2297、2312、2399（批次 26）
- 热学 `einstein-solid` 挂 `photons` 还是 `bohr-model`：只用 hν 就挂 `photons`，要用 ħω、量子化、能级就挂 `bohr-model`；写热学统计部分时定；记在 plan.md:2297（批次 26）
- 「紧致集在豪斯多夫空间里是闭集」「紧致空间到豪斯多夫空间的连续双射是同胚」放哪一节：现在前一条在 `content/math/topology/compactness/lesson.md:59` 写「这里不证」，后一条在 `content/math/topology/continuous-maps/problems.yaml:193`（第 7 题第 3 级提示）写是以后的定理、这里不证；批次 29 调研拓扑第二批时给它们找一节（原写批次 28），哪一节证了，就在这两处加链接；记在 plan.md:2688、2842、2900（批次 27）
- 积分里微分号前写不写 `\,` 各节不一（批次 26、27 都是），没统一；原话只说「没统一」，没说谁定、什么时候定；记在 plan.md:2797（批次 27）
- 「最大公约数」还是「最大公因数」（2026-12-13 定了用「最大公因数」，画廊两处待改，见「接下来的批次」批次 28）：画廊 `packages/sim/src/GalleryDemo.tsx:33`、`:43` 写「最大公约数」，内容里（`content/math/logic-sets/maximal-elements/lesson.md`、`problems.yaml`，大纲 `content/math/abstract-algebra/divisibility/lesson.md`）写「最大公因数」；统一成哪个由写代码的会话定，最晚在批次 28 写 `divisibility` 之前；记在备份目录 `b28/decisions-scope.md:275`（plan.md 里没有）
- `~/.npm/_npx/fd45a72a545557e9` 删不删：里面是 tsx 4.23.15（带 esbuild），批次 27 拓扑 `closure-interior` 的写稿员在仓库以外的临时目录（scratchpad，不是备份目录）里跑 `npx tsx` 时 npx 从网上装的，没动仓库和 `package.json`；已告诉用户，写代码的会话不删，由用户定；记在 plan.md:2886（批次 27，拓扑决定第 6 条）
