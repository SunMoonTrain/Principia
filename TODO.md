# 待办

截至 2026-12-24，内容批次 32 写完、收尾以后。`docs/plan.md` 仍是唯一依据。这里把散在各批记录里、还没做的事集中列出来，每条注明记在 `plan.md` 哪一行。行号是当天的行号；文件改过以后，按原话找。后四段每条末尾的「记在」后面是 plan.md 的行号，同一条记了几处的都列出，括号里是批次或章节。文件路径从仓库根起；`小节:行号` 指那一节的 `lesson.md`，`小节#锚点` 指那一节的锚点，单写的 `:行号`、`#锚点` 指前面刚提到的那个文件或小节。不在仓库里的材料写「备份目录」下的路径，备份目录指 `~/.claude/projects/-Users-sunmoontrain-Principia/c208bdf3-d0ba-40c6-b884-1564d13ba51b/work/`。当天「接下来的批次」以后的四段共 195 条：原有问题 65 条，写代码的待办 23 条，以后写到时做 96 条，待定的决定 11 条。同一天稍后做了模型测试，写回 `plan.md` 以后「待定的决定」多了 1 条（共 196 条、12 条）；2026-12-13 把模型测试的 `bayes` 并进来，这 1 条又去掉了，「原有问题」多了 2 条（现在共 197 条：原有问题 67 条，写代码的待办 23 条，以后写到时做 96 条，待定的决定 11 条），`plan.md` 的行号也变了：这里记的行号，原来在 286 到 338 行的加 19，340 到 2903 行的加 21，2905 到 2921 行的加 26，2922 行以后的加 29；285 行以前的不变。2026-12-13 `plan.md` 又加了批次 28 起用的两段提示词模板：照上面算完以后，落在 3145 到 3179 行的再加 34，3180 行以后的再加 59。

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

### 批次 30：量子力学 22 节、热学统计力学 18 节（做完了）

- 范围是你 2026-12-22 定的 35 节，起草时拆出 5 节，共 40 节，分九波，列在 plan.md「- 批次 30（」一项。两份决定稿当天批了：`docs/decisions/batch-30-quantum-mechanics.md`、`batch-30-statistical-physics.md`，开头「批准和补充」为准。
- 概率论会按名字引的定理、锚点，见 `docs/decisions/batch-29-probability.md` 第 4.5 节的表（拆节以后的归属以开头「批准和补充」为准）。
- 2026-12-23 写完、审完、收尾完。记录见 plan.md「- 批次 30（」一项，收尾的复核报告是 `docs/reviews/batch-30-closeout.md`。

### 批次 31、32：量子力学、热学、微分几何、广义相对论剩下的 71 节（做完了）

- 范围是你 2026-12-23 定的，两批同时写，2026-12-24 写完、审完、收尾完：批次 31 共 34 节（量子力学 30、热学 4），批次 32 共 37 节（微分几何 17、广义相对论 20）。四个领域都齐了。决定稿 `docs/decisions/batch-31-*.md`、`batch-32-*.md`，开头「批准和补充」为准；经过见 plan.md「批次 31、32」一项。
- 篇幅的线是 130 分钟（你 2026-12-23 定的）：过了才问拆不拆。过线而你定了留着的：`radiative-transitions` 135、`stokes-on-manifolds` 136。贴着线的：`black-holes` 6758 字、`kerr-black-holes` 6759 字，再加一两个字就要重数。
- 全站还剩抽象代数 23 节、群表示论 19 节，见下面批次 33、34。

### 批次 33、34：抽象代数 23 节、群表示论 19 节（开写了）

- 用户 2026-12-25 定的：「全部做完了就写抽象代数和群表示论」。换题和新加的两节做完就开写，两个领域剩下的都写。
- 决定稿四份先起草：`docs/decisions/batch-33-groups-rings.md`、`batch-33-fields-galois.md`、`batch-34-finite-group-representations.md`、`batch-34-lie-groups.md`。核完给用户过目，撤不回的（新建 id）等用户定。
- 大纲 28 节目标、20 节前置 2026-12-25 已落盘；`projection-operators`、`lorentz-group` 两节和新建的两节等用户定。第一波 7 节在写：`burnside`、`direct-products`、`solvable-groups`、`sylow`、`rings`、`representations`、`matrix-lie-groups`。
- 题目照换题的口味出：有趣，每节至少 3 道历史题；可以联网核史料（用户 2026-12-25 定的）。

### 数学分析加两节：伯努利数、欧拉-麦克劳林公式（写完了）

- 用户 2026-12-25 点的，当天写完、审过。决定稿 `docs/decisions/euler-maclaurin.md`，报告 `docs/reviews/new-bernoulli-numbers.md`、`new-euler-maclaurin.md`。定积分、原函数、傅里叶级数的收敛、比较判别法、斯特林公式、数值解法六节加了回指。

### 旧小节修订（做完了）

- 批次 1 到 27 的 507 节，2026-12-23 定「一次改到位」，2026-12-24 全部改过一遍、复核通过。交代 `docs/briefs/old-revise.md`，各组报告 `docs/reviews/old-<组名>.md`，每轮记在 plan.md「旧小节修订」一项。

### 换题（做完了，等用户迁移记录）

- 用户 2026-12-24 同意换，要求「题目就是要有趣，不然太枯燥了」。单子约 1100 道、460 多节，写在各组报告的「换题单子」里。交代 `docs/briefs/swap.md`，每道过出题、只看题面试做、定稿三关，报告 `docs/reviews/swap-<组名>.md`。
- 试味道的 10 节 29 道做完，用户 2026-12-24 看过前 15 道，说「照这样换」。单子总数 1144 道（两道刷套装是另加的，不算在内），分成 15 波，同一波里一个领域最多一组。单子起先漏了 43 道：电磁学 5 份报告把「换题单子」写成粗体，脚本没认出来；另有几条是复核时补在正文里的。已逐份核对、补齐。用过的点子登记在 `docs/briefs/swap-ideas.md`。
- 选择题正确字母不均的领域（线性代数、单变量微积分、变分法、分析力学、电磁学、牛顿力学、狭义相对论等），换题时一起调。
- 2026-12-25 全部换完：1142 道换掉，2 道照单子不用换。随后调了 100 道选择题的选项次序，各领域正确字母、多选的答案组合都打散，这些题的登记时间一起改到当天。
- 换掉的题和时间记在 `tools/migrate/swapped.json`。**等用户自己运行** `npm run migrate`（预览）和 `npm run migrate -- --apply`（先关掉网站），把旧作答记录归档。
- 尾巴（分支 `tail/swap`）：10 道没经第三方试做的重写题补一遍盲做；`total-internal-reflection` 补望远镜棱镜一段；`continuous-distributions` 第 4 题换掉。

### 计算机（另一条线，见 `docs/cs-plan.md`）

- 代码台阶第一阶段 C0–C6（含 C5b）和第二阶段的第一级 C7 都已合并（C6、C7 都在 2026-11-21）。下一级 C8（计算机网络）开工前，Claude 先把那一级写细，你看过再发。
- CS 批次 0（全部 cs 领域的目录）还没写，`content/` 下还没有 `cs`。

## 原有问题（下次改到那几节时顺手补）

### 数学

#### 概率论

- `content/math/probability/bayes/problems.yaml:90`（第 3 题，出租车问题）：和讲解开头的检测例子、例 1 是同一个结构，代一次贝叶斯公式就出答案，不够中等题；审查建议保留情境，改问「目击者认对颜色的概率至少要多大，肇事车是蓝色的概率才超过一半」（答案 0.85，正好等于绿车的比例）。改题要连提示、解答、`tools/verify/math.probability.bayes.ts` 一起改，这一节退回 `written` 复核；记在 `docs/reviews/batch-27-model-test-bayes.md` 的「新发现的问题」第 1 条
- `content/math/probability/bayes/problems.yaml:93`（第 3 题题干）：「多数人答 $80\%$」可能说过头，文献里说的是最常见的答案、答案的中位数是 80%；改成「最常见的答案是 $80\%$」；记在同一份报告「新发现的问题」第 2 条

## 写代码的待办

- 内容检查拦下 `\dv[`、`\pdv[`：这种写法在页面上显示成乱码，构建和 `check:page` 都不报（批次 30 的 `central-potentials` 出过）；要不要做由用户定（2026-12-23）
- 早期小节的 `minutes` 是照旧尺子估的，和现在的字数对不上：`magnetization` 写 35、该是 47，另有 `hermitian-unitary`、`dipole-radiation`、`dispersion`、`polarization`、`waves-in-media`、`charged-particle-lagrangian`、`lasers`；全站一起重数，不单改一节；记在 `docs/reviews/batch-30-closeout.md`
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

- 「量子数」「德布罗意波长」现在按中学基础词：热学统计部分要用到时按课本核一次；记在 plan.md:2401（批次 26）
- 密部、疏部现在只在图注里起名：第二节要用时，先把起名挪进 `sound-waves` 的讲解、加锚点；记在 plan.md:2025（批次 25）
- 「热接触」「导热壁」：`temperature` 没起名，以后要用的节自己交代或起名；记在 plan.md:1765（批次 24）
- `heat-kernel:57`（引 `heat-conduction-diffusion:115`、`mean-free-path:64`）和 `content/math/pde/heat-kernel/problems.yaml:156`（第 7 题题干，引 `temperature:51` 的「铁导热快」）引了热学原话：热学改到那几句时一起核；记在 plan.md:2360（批次 26）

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
- 积分里微分号前写不写 `\,` 各节不一（批次 26、27 都是），没统一；原话只说「没统一」，没说谁定、什么时候定；记在 plan.md:2797（批次 27）
- 「最大公约数」还是「最大公因数」（2026-12-13 定了用「最大公因数」，画廊两处待改，见「接下来的批次」批次 28）：画廊 `packages/sim/src/GalleryDemo.tsx:33`、`:43` 写「最大公约数」，内容里（`content/math/logic-sets/maximal-elements/lesson.md`、`problems.yaml`，大纲 `content/math/abstract-algebra/divisibility/lesson.md`）写「最大公因数」；统一成哪个由写代码的会话定，最晚在批次 28 写 `divisibility` 之前；记在备份目录 `b28/decisions-scope.md:275`（plan.md 里没有）
- `~/.npm/_npx/fd45a72a545557e9` 删不删：里面是 tsx 4.23.15（带 esbuild），批次 27 拓扑 `closure-interior` 的写稿员在仓库以外的临时目录（scratchpad，不是备份目录）里跑 `npx tsx` 时 npx 从网上装的，没动仓库和 `package.json`；已告诉用户，写代码的会话不删，由用户定；记在 plan.md:2886（批次 27，拓扑决定第 6 条）- 尾巴也做完了（2026-12-25）：10 道没经第三方试做的重写题盲做一遍，全部「想做」，五道改了字句或一问；`total-internal-reflection` 补了望远镜棱镜一段；`continuous-distributions` 第 4 题换成拉普拉斯的彗星。

截至 2026-12-24，内容批次 32 写完、收尾以后。`docs/plan.md` 仍是唯一依据。这里把散在各批记录里、还没做的事集中列出来，每条注明记在 `plan.md` 哪一行。行号是当天的行号；文件改过以后，按原话找。后四段每条末尾的「记在」后面是 plan.md 的行号，同一条记了几处的都列出，括号里是批次或章节。文件路径从仓库根起；`小节:行号` 指那一节的 `lesson.md`，`小节#锚点` 指那一节的锚点，单写的 `:行号`、`#锚点` 指前面刚提到的那个文件或小节。不在仓库里的材料写「备份目录」下的路径，备份目录指 `~/.claude/projects/-Users-sunmoontrain-Principia/c208bdf3-d0ba-40c6-b884-1564d13ba51b/work/`。当天「接下来的批次」以后的四段共 195 条：原有问题 65 条，写代码的待办 23 条，以后写到时做 96 条，待定的决定 11 条。同一天稍后做了模型测试，写回 `plan.md` 以后「待定的决定」多了 1 条（共 196 条、12 条）；2026-12-13 把模型测试的 `bayes` 并进来，这 1 条又去掉了，「原有问题」多了 2 条（现在共 197 条：原有问题 67 条，写代码的待办 23 条，以后写到时做 96 条，待定的决定 11 条），`plan.md` 的行号也变了：这里记的行号，原来在 286 到 338 行的加 19，340 到 2903 行的加 21，2905 到 2921 行的加 26，2922 行以后的加 29；285 行以前的不变。2026-12-13 `plan.md` 又加了批次 28 起用的两段提示词模板：照上面算完以后，落在 3145 到 3179 行的再加 34，3180 行以后的再加 59。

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

### 批次 30：量子力学 22 节、热学统计力学 18 节（做完了）

- 范围是你 2026-12-22 定的 35 节，起草时拆出 5 节，共 40 节，分九波，列在 plan.md「- 批次 30（」一项。两份决定稿当天批了：`docs/decisions/batch-30-quantum-mechanics.md`、`batch-30-statistical-physics.md`，开头「批准和补充」为准。
- 概率论会按名字引的定理、锚点，见 `docs/decisions/batch-29-probability.md` 第 4.5 节的表（拆节以后的归属以开头「批准和补充」为准）。
- 2026-12-23 写完、审完、收尾完。记录见 plan.md「- 批次 30（」一项，收尾的复核报告是 `docs/reviews/batch-30-closeout.md`。

### 批次 31、32：量子力学、热学、微分几何、广义相对论剩下的 71 节（做完了）

- 范围是你 2026-12-23 定的，两批同时写，2026-12-24 写完、审完、收尾完：批次 31 共 34 节（量子力学 30、热学 4），批次 32 共 37 节（微分几何 17、广义相对论 20）。四个领域都齐了。决定稿 `docs/decisions/batch-31-*.md`、`batch-32-*.md`，开头「批准和补充」为准；经过见 plan.md「批次 31、32」一项。
- 篇幅的线是 130 分钟（你 2026-12-23 定的）：过了才问拆不拆。过线而你定了留着的：`radiative-transitions` 135、`stokes-on-manifolds` 136。贴着线的：`black-holes` 6758 字、`kerr-black-holes` 6759 字，再加一两个字就要重数。
- 全站还剩抽象代数 23 节、群表示论 19 节，见下面批次 33、34。

### 批次 33、34：抽象代数 23 节、群表示论 19 节（开写了）

- 用户 2026-12-25 定的：「全部做完了就写抽象代数和群表示论」。换题和新加的两节做完就开写，两个领域剩下的都写。
- 决定稿四份先起草：`docs/decisions/batch-33-groups-rings.md`、`batch-33-fields-galois.md`、`batch-34-finite-group-representations.md`、`batch-34-lie-groups.md`。核完给用户过目，撤不回的（新建 id）等用户定。
- 大纲 28 节目标、20 节前置 2026-12-25 已落盘；`projection-operators`、`lorentz-group` 两节和新建的两节等用户定。第一波 7 节在写：`burnside`、`direct-products`、`solvable-groups`、`sylow`、`rings`、`representations`、`matrix-lie-groups`。
- 题目照换题的口味出：有趣，每节至少 3 道历史题；可以联网核史料（用户 2026-12-25 定的）。

### 数学分析加两节：伯努利数、欧拉-麦克劳林公式（写完了）

- 用户 2026-12-25 点的，当天写完、审过。决定稿 `docs/decisions/euler-maclaurin.md`，报告 `docs/reviews/new-bernoulli-numbers.md`、`new-euler-maclaurin.md`。定积分、原函数、傅里叶级数的收敛、比较判别法、斯特林公式、数值解法六节加了回指。

### 旧小节修订（做完了）

- 批次 1 到 27 的 507 节，2026-12-23 定「一次改到位」，2026-12-24 全部改过一遍、复核通过。交代 `docs/briefs/old-revise.md`，各组报告 `docs/reviews/old-<组名>.md`，每轮记在 plan.md「旧小节修订」一项。

### 换题（做完了，等用户迁移记录）

- 用户 2026-12-24 同意换，要求「题目就是要有趣，不然太枯燥了」。单子约 1100 道、460 多节，写在各组报告的「换题单子」里。交代 `docs/briefs/swap.md`，每道过出题、只看题面试做、定稿三关，报告 `docs/reviews/swap-<组名>.md`。
- 试味道的 10 节 29 道做完，用户 2026-12-24 看过前 15 道，说「照这样换」。单子总数 1144 道（两道刷套装是另加的，不算在内），分成 15 波，同一波里一个领域最多一组。单子起先漏了 43 道：电磁学 5 份报告把「换题单子」写成粗体，脚本没认出来；另有几条是复核时补在正文里的。已逐份核对、补齐。用过的点子登记在 `docs/briefs/swap-ideas.md`。
- 选择题正确字母不均的领域（线性代数、单变量微积分、变分法、分析力学、电磁学、牛顿力学、狭义相对论等），换题时一起调。
- 并回时把换掉的题和时间记进 `tools/migrate/swapped.json`。全部换完由用户运行 `npm run migrate`，把旧作答记录归档。

### 计算机（另一条线，见 `docs/cs-plan.md`）

- 代码台阶第一阶段 C0–C6（含 C5b）和第二阶段的第一级 C7 都已合并（C6、C7 都在 2026-11-21）。下一级 C8（计算机网络）开工前，Claude 先把那一级写细，你看过再发。
- CS 批次 0（全部 cs 领域的目录）还没写，`content/` 下还没有 `cs`。

## 原有问题（下次改到那几节时顺手补）

### 数学

#### 概率论

- `content/math/probability/bayes/problems.yaml:90`（第 3 题，出租车问题）：和讲解开头的检测例子、例 1 是同一个结构，代一次贝叶斯公式就出答案，不够中等题；审查建议保留情境，改问「目击者认对颜色的概率至少要多大，肇事车是蓝色的概率才超过一半」（答案 0.85，正好等于绿车的比例）。改题要连提示、解答、`tools/verify/math.probability.bayes.ts` 一起改，这一节退回 `written` 复核；记在 `docs/reviews/batch-27-model-test-bayes.md` 的「新发现的问题」第 1 条
- `content/math/probability/bayes/problems.yaml:93`（第 3 题题干）：「多数人答 $80\%$」可能说过头，文献里说的是最常见的答案、答案的中位数是 80%；改成「最常见的答案是 $80\%$」；记在同一份报告「新发现的问题」第 2 条

## 写代码的待办

- 内容检查拦下 `\dv[`、`\pdv[`：这种写法在页面上显示成乱码，构建和 `check:page` 都不报（批次 30 的 `central-potentials` 出过）；要不要做由用户定（2026-12-23）
- 早期小节的 `minutes` 是照旧尺子估的，和现在的字数对不上：`magnetization` 写 35、该是 47，另有 `hermitian-unitary`、`dipole-radiation`、`dispersion`、`polarization`、`waves-in-media`、`charged-particle-lagrangian`、`lasers`；全站一起重数，不单改一节；记在 `docs/reviews/batch-30-closeout.md`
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

- 「量子数」「德布罗意波长」现在按中学基础词：热学统计部分要用到时按课本核一次；记在 plan.md:2401（批次 26）
- 密部、疏部现在只在图注里起名：第二节要用时，先把起名挪进 `sound-waves` 的讲解、加锚点；记在 plan.md:2025（批次 25）
- 「热接触」「导热壁」：`temperature` 没起名，以后要用的节自己交代或起名；记在 plan.md:1765（批次 24）
- `heat-kernel:57`（引 `heat-conduction-diffusion:115`、`mean-free-path:64`）和 `content/math/pde/heat-kernel/problems.yaml:156`（第 7 题题干，引 `temperature:51` 的「铁导热快」）引了热学原话：热学改到那几句时一起核；记在 plan.md:2360（批次 26）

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
- 积分里微分号前写不写 `\,` 各节不一（批次 26、27 都是），没统一；原话只说「没统一」，没说谁定、什么时候定；记在 plan.md:2797（批次 27）
- 「最大公约数」还是「最大公因数」（2026-12-13 定了用「最大公因数」，画廊两处待改，见「接下来的批次」批次 28）：画廊 `packages/sim/src/GalleryDemo.tsx:33`、`:43` 写「最大公约数」，内容里（`content/math/logic-sets/maximal-elements/lesson.md`、`problems.yaml`，大纲 `content/math/abstract-algebra/divisibility/lesson.md`）写「最大公因数」；统一成哪个由写代码的会话定，最晚在批次 28 写 `divisibility` 之前；记在备份目录 `b28/decisions-scope.md:275`（plan.md 里没有）
- `~/.npm/_npx/fd45a72a545557e9` 删不删：里面是 tsx 4.23.15（带 esbuild），批次 27 拓扑 `closure-interior` 的写稿员在仓库以外的临时目录（scratchpad，不是备份目录）里跑 `npx tsx` 时 npx 从网上装的，没动仓库和 `package.json`；已告诉用户，写代码的会话不删，由用户定；记在 plan.md:2886（批次 27，拓扑决定第 6 条）
