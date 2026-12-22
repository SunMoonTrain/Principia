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

### 批次 29：概率论和拓扑第二批、振动与波 `membrane-modes`（做完了）

- 范围是你 2026-12-13 定的（先数学，原定 35 节）；三份决定稿在 `docs/decisions/batch-29-*.md`，2026-12-14 批的。2026-12-22 写完、审完、收尾完，共 39 节：概率论 23 节、拓扑 15 节、振动与波 1 节。概率论（37 节）、拓扑（27 节）、振动与波（23 节）三个领域都写完了。记录见 plan.md「- 批次 29（」一项，收尾的复核报告是 `docs/reviews/batch-29-closeout.md`。
- 写的时候拆过四次节（都是你定的）：`surfaces` 拆出 `orientability`，`euler-characteristic` 拆出 `surface-classification`，`multivariate-normal` 拆出 `bivariate-normal`，`random-walks` 拆出 `gamblers-ruin`。
- 三节超过 60 分钟、你定了留着：`circle-fundamental-group` 61、`moment-generating-functions` 61、`central-limit-theorem` 65。`npm run check` 对它们报「超过 60」是这个决定留下的，60 分钟的上限没有改。
- 这一批留给以后的（细的都记在 plan.md「- 批次 29（」一项各波的「给后面的节的提醒」里）：
  - 热学 `brownian-motion`（现在是大纲）：引 `random-walks` 的 `def-random-walk`、`def-rms-distance`、`thm-rw-moments`、`thm-rw-vector`、`thm-rw-diffusion`；E(x²) = 2Dt 是一个方向上的，空间里是 6Dt；「均方根距离」用到就进表、回头在 `random-walks` 补标。
  - 热学 `maxwell-speed-distribution`（大纲）：`multivariate-normal` 第 7 题已经用麦克斯韦 1860 年的两条假设推出正态，写时回指或换角度。
  - 微分几何 `gauss-bonnet`（大纲）：引 `euler-characteristic` 的 `def-triangulation`、`def-euler-characteristic`、`thm-chi-invariant`（只有思路）、`thm-rado`、`def-surface-chi`、`thm-surface-chi`；亏格和 2 − 2g 在 `surface-classification`，只能当旁白，要拿它推理就改挂那一节。

### 批次 30：量子力学 22 节、热学统计力学 18 节（在写）

- 范围是你 2026-12-22 定的 35 节，起草时拆出 5 节，共 40 节，分九波，列在 plan.md「- 批次 30（」一项。两份决定稿当天批了：`docs/decisions/batch-30-quantum-mechanics.md`、`batch-30-statistical-physics.md`，开头「批准和补充」为准。
- 这一批不写、留给以后的：量子力学角动量和自旋、微扰论、散射、多粒子那 27 节；热学 `quantum-statistics`、`fermi-gas`、`bose-einstein-condensation` 3 节（要等 `identical-particles`）。
- 概率论会按名字引的定理、锚点，见 `docs/decisions/batch-29-probability.md` 第 4.5 节的表（拆节以后的归属以开头「批准和补充」为准）。
- 前三波写完（`wavefunction`、`microstates`、`brownian-motion`；`schrodinger-equation`、`stirling-approximation`；`momentum-operator`、`statistical-entropy`），第四波 `negative-temperature`、`boltzmann-distribution`、`stationary-states`、`uncertainty-wave-packets`，第五波量子力学的 `infinite-well`、`free-particle`、热学的 `partition-function`、`maxwell-speed-distribution`、`grand-canonical` 也写完，第六波热学的 `paramagnetism`、`einstein-solid`、`fluctuations`、`ideal-gas-partition-function` 写完，第六波量子力学的 `bound-states`、`three-dimensional-box`、`hilbert-space`（第六波到此写完）、第七波（热学 `ising-model`、`density-of-states`，量子力学 `parity-and-nodes`、`delta-potential`、`oscillator-ladder`、`central-potentials`、`observables`）、第八波（量子力学 `finite-well`、`scattering-states`、`oscillator-series`、`hydrogen-energy-levels`、`measurement`，热学 `blackbody-radiation`）写完。哪一节的前置审完就接着发下一节，不等整波。
- 收尾时补标：「均方根距离」在 `random-walks`、`gamblers-ruin`；「布朗运动」在 `random-walks`、`kinetic-theory`；「斯特林公式」在 `microstates/lesson.md:170`；「德布罗意关系」在 `matter-waves/lesson.md:25`、`schrodinger-equation`；「期望值」在概率论 `expectation/lesson.md:142`、「动量算符」在分析力学 `charged-particle-lagrangian/lesson.md:138`、「对易子」在 `poisson-brackets` 第 7 题（这三处按规矩 C 判）；「频率条件」在 `bohr-model/lesson.md:94`。「交换作用」第二节用到了（`magnetization`、`paramagnetism`），进电磁学术语表，两节补标。「能级」「量子数」的简介换成量子力学决定稿第 4.4 节备好的（「能级」现在写「只能取一些分立的值」，和「$e^{ikx}$也是定态」不合）。
- 收尾时改一句：`einstein-solid` 误区 1「原子仍在平衡位置附近晃动」，和 `oscillator-ladder` 误区 2（停不下来，可是并不在来回跑）字面顶着，改成「原子的位置仍旧散开，平均动能也不是 0」。
- 收尾时考虑：`\dv[`、`\pdv[` 的写法显示成乱码，构建不报，要不要让内容检查拦下来。
- 收尾时补标：「有效质量」（`infinite-well` 第 1 题、`bound-states` 例题和第 3 题、`density-of-states` 第 4 题、`hydrogen-energy-levels` 例 1）、「电离能」（`bohr-model`）、`einstein-solid:34` 的「零点能」；`uncertainty-wave-packets:243` 可以指到 `hydrogen-energy-levels#thm-hydrogen-lower-bound`；选择题正确项现在是 A9 B9 C8 D9 E12，和热学的一起调匀。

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
- `content/math/probability/continuous-distributions/lesson.md:40`：「那一节说过，这样的$F$一定是某个随机变量的分布函数」没有链到那条定理，可以给「那一节说过」加链接，指 `distribution-functions#thm-cdf-converse`（2026-12-22 新加的锚点）；记在 plan.md「- 批次 29（」一项的收尾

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

### 概率论

- 概率论的 $p$、$f$、$\mu$、$F$、$\Omega$、$P$ 和热学、量子力学的记号相撞时：由那一批在节首说明；记在 plan.md:2685（批次 27）

### 热学统计力学

- `statistical-entropy`：接 `entropy#thm-fundamental-relation`，兑现已写的四道题指向统计熵的话；写这一节时做；记在 plan.md:2024（批次 25）
- `partition-function`：F=U−TS，自然变量 (T,V)，「自由能」按亥姆霍兹自由能的别名标；U 由 F/T 对 T 的偏导得到，对上 `thermodynamic-potentials` 第 5 题；接多变量微积分两道题对配分函数的预告；写这一节时做；记在 plan.md:1719（批次 24），2024（批次 25）
- `maxwell-speed-distribution`：接 `cylindrical-spherical` 第 8 题、`polar-double-integrals` 第 7 题对麦克斯韦速率分布的预告；写这一节时做；记在 plan.md:1719（批次 24）
- `photon-gas`：兑现 F=−aVT⁴/3（`thermodynamic-potentials` 第 4 题、`chemical-potential` 第 8 题），写好以后把那两处的链接由 `blackbody-radiation` 改指它（接 `em-wave-energy` 第 8 题那一半，`blackbody-radiation` 已经做了）；写这一节时做；记在 plan.md:1719（批次 24），2024（批次 25）
- `einstein-solid`、`debye-model`：兑现低温热容 C≈aT³（`third-law:36` 链了这两节）；写这两节时做；记在 plan.md:2024（批次 25）
- `grand-canonical`：吉布斯因子另起 id；巨势别写 Ω；μ 按每个粒子算，开放系统链 `chemical-potential#def-open-system`；写这一节时做；记在 plan.md:1871、2024（批次 25）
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
- `fine-structure`：起名精细结构常数，对上 `bohr-model:59` 的 1/137；写这一节时做；记在 plan.md:2297、2399（批次 26）
- `momentum-operator`、`free-particle` 用 p=ħk 时：「德布罗意关系」进表，补标 `matter-waves:25`，`matter-waves` 随那一批复核；记在 plan.md:2297、2399（批次 26）
- `cross-sections`、`born-approximation`、`partial-waves` 用到「散射角」时：进表，`definedIn` 写 `compton-scattering`；引「约八千分之一」时写铂板；记在 plan.md:2393、2399（批次 26）
- `radiative-transitions` 用到「频率条件」时：进表；记在 plan.md:2399（批次 26）（「电离能」已由 `hydrogen-energy-levels` 进表）
- 量子力学 `angular-momentum`：泛称「角动量的量子化」不当玻尔量子化条件的别名，留给这一节处理；写这一节时做；记在 plan.md:2311（批次 26）
- `born-approximation` ← `greens-functions`：讲成「点源的响应乘源再积分」；那边只验证 e^{±ikr}/(4πr) 都满足方程，取哪个往外走由量子力学定；写这一节时做；记在 plan.md:2680、2845（批次 27）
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
- 定态 `stationary-state` 的 `definedIn` 要不要从 `bohr-model` 挪到 `stationary-states`（`content/physics/quantum-mechanics/_domain.yaml:165`）：写 `stationary-states` 时定；记在 plan.md:2297、2312、2399（批次 26）
- 热学 `einstein-solid` 挂 `photons` 还是 `bohr-model`：只用 hν 就挂 `photons`，要用 ħω、量子化、能级就挂 `bohr-model`；写热学统计部分时定；记在 plan.md:2297（批次 26）
- 积分里微分号前写不写 `\,` 各节不一（批次 26、27 都是），没统一；原话只说「没统一」，没说谁定、什么时候定；记在 plan.md:2797（批次 27）
- 「最大公约数」还是「最大公因数」（2026-12-13 定了用「最大公因数」，画廊两处待改，见「接下来的批次」批次 28）：画廊 `packages/sim/src/GalleryDemo.tsx:33`、`:43` 写「最大公约数」，内容里（`content/math/logic-sets/maximal-elements/lesson.md`、`problems.yaml`，大纲 `content/math/abstract-algebra/divisibility/lesson.md`）写「最大公因数」；统一成哪个由写代码的会话定，最晚在批次 28 写 `divisibility` 之前；记在备份目录 `b28/decisions-scope.md:275`（plan.md 里没有）
- `~/.npm/_npx/fd45a72a545557e9` 删不删：里面是 tsx 4.23.15（带 esbuild），批次 27 拓扑 `closure-interior` 的写稿员在仓库以外的临时目录（scratchpad，不是备份目录）里跑 `npx tsx` 时 npx 从网上装的，没动仓库和 `package.json`；已告诉用户，写代码的会话不删，由用户定；记在 plan.md:2886（批次 27，拓扑决定第 6 条）
