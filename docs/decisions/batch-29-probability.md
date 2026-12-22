# 批次 29 · 概率论第二批（写完这个领域）：决定稿

2026-12-13 起草，**待用户过目批准**。批次 27 定的「概率论第二批」原稿（备份目录 `b27/decisions-probability.md`）丢了，这份按仓库里留下的线索（plan.md「- 批次 27：」一项概率论各条、「批次 29 … 要用到的」那一条、「- 批次 28：」顺延那一句，TODO.md「批次 29 的起草」和「以后写到时做 · 概率论」各条）和现在的文件重做；另外 13 节（`functions-of-random-variables` 到 `random-walks`）是第一次调研。没有改 `content/`、plan.md、TODO.md、代码，没有碰 `progress/`。

**批准和补充**（写代码的会话记；正文原话不改，以这里为准）：

- 2026-12-14 用户批了：第 6 节各条全照推荐。第 1 条 `random-walks` 不拆；第 2 条 8 处前置全改（已落盘，构建 0 个警告）；第 3 条「无记忆性」的简介补指数分布（只改 `_domain.yaml`，由 `exponential-distribution` 的写稿会话做）；第 4 条物理的三条前置留给批次 30；第 5 条第 1 波分两次发（写代码的会话定的）。
- 史实（用户 2026-12-14 定的，改了 plan.md「句子和情境」那一条）：拿不准、核不了来源的史实可以写，在那一句末尾括注「（暂找不到来源）」。稿里标「写稿时核，拿不准就写『设』或删」的各处（马尔可夫数《奥涅金》的比例、拉扎里尼投针、伯努利的 25550 次、卢瑟福和盖革的频数表、蒙特卡洛赌场连出 26 次黑等），都照这个办：核不了就写上并括注，不用删。有把握是错的仍然不写。
- 篇幅（用户 2026-12-14 读了第一波以后定的，从第二波起；plan.md「一级台阶 = 一个小节」里「篇幅放宽」那一条）：20 到 30 分钟是目标，不是上限，内容需要时可以写到 60 分钟（3120 个汉字），不为压篇幅省略内容。这份稿子里各节的分钟数和字数预算只当参考；为守 30 分钟写的退路（删例 2、把主线定理的证明挪进题目、旁白压成一句、估到上限就提拆节）都不必用，该有的例题、边界情况、白话读法、证明里的步子写足。也不要注水，一节只引入一两个新概念这一条不变。
- 写下来以后查出的稿子的毛病，接着记在这里。
- 第四波查出的：第 3.1 节（`entropy`）第 1 步「平均要问 6 次」「也正好问 11 次」是错的（剩下 1023 个数对半分着问，有一个数只要 9 次，平均约 5.9995 次）；第 4 题草案和讲解同一个算式，换成几何分布；有情境的题不够 4 道，改了第 3、6 题。第 3.8 节（`functions-of-random-variables`）定理草案只要求 g′ 不为 0，装不下它自己给出的密度（在一点附近可以无界、可以没有极限），正文改成只在这一节里用的密度约定；「定理 2 证明了那条不证的定理」漏了「先承认均匀分布存在」。第 3.17 节（`moment-generating-functions`）漏了 M_{aX+b}(t) = e^{bt}M_X(at)（3.20 要用，正文补了 `thm-mgf-affine`）；3.20、4.1 说标准正态的矩母函数在「例 1」，正文是定理 1（`#thm-normal-mgf`）；定理 3 只管「都取整数值」和「有密度并合卷积公式的条件」两种情形，不够 3.20 对一般的随机变量用。`law-of-large-numbers` 那一节第 7 题草案写的 600000 是错的，应为 600600。第 3.19 节（`poisson-process`）的草案里 e⁻³ 在例 1 和第 1 题各出现一次，第 1 题改成参数 4；另有 4 条见那一节审查报告的「决定稿本身的错」。
- 第 3.18 节（`multivariate-normal`）拆成了两节（用户 2026-12-21 定的，第 2.7 节「拆不拆」以这里为准）：`multivariate-normal` 留定义、密度、线性变换，标题、goal、前置不变；新建 `math.probability.bivariate-normal`「二元正态分布与回归」，挂 `multivariate-normal` 和 `conditional-expectation`。高尔顿的身高、飞行教官归后一节；前一节的开头换成成对配装的孔和轴，新写了车道判断、前后相关的读数、麦克斯韦 1860 三道题。4.5 给物理列的 `#def-multivariate-normal`、`#thm-mvn-uncorrelated` 都在前一节，没动。这一批概率论变成 22 节。
- 第六波查出的：第 3.21 节（`random-walks`）拆成了两节（用户 2026-12-22 定的，第 6 节第 1 条以这里为准，用的是乙）：`random-walks` 留位移分布和扩散，前置去掉 `conditional-expectation`；新建 `gamblers-ruin`「赌徒破产问题」。原来不拆的理由「破产问题要用位移的分布说迟早停下」不成立，正文用的是每 N 步分一组。第 4 步只说「迟早停下」不够，要先说明步数有期望。第 1、2、3、4 题草案都换了或改了。4.4「赌徒破产只加锚点」改成进表。这一批概率论变成 23 节，领域 37 节写完。
- 第五波查出的：第 3.20 节（`central-limit-theorem`）第 2 步没说随机变量的类型，第 4 步没说 `moment-generating-functions#thm-mgf-sum` 只管两种情形；第 1 题草案只是代公式、第 2 题照搬讲解、第 4 题和例 1 同一个算法，都换了；例 2 的 $1-\Phi(1.33)\approx0.092$ 按 $\frac43$ 算是 0.0912，正文写 0.09。篇幅用户 2026-12-22 定了不拆、超出 60 分钟留着（65 分钟）。
- 61 分钟（用户 2026-12-21 定的）：`moment-generating-functions` 留 61 分钟，保住「矩的名字借自力学」那段旁白；60 分钟的上限没有改。
- 第三波查出的：第 3.6 节（`stationary-distributions`）的链上没有期望；「M = I 时不唯一」「每个幂都有 0 元」只有一个状态时不成立；存在性正文当场证了。第 3.9 节（`inequalities`）说连续型的切比雪夫「也有」是直接对 (X−μ)² 用马尔可夫，可 (X−μ)² 的密度可以无界、不合链上的约定，正文照连续型的证法另证。第 3.13 节（`conditional-expectation`）第 3 题草案的联合密度 1/x 无界，第 6 题草案要函数的独立、第 7 题要对连续的 Θ 取条件，都超出链上的工具，换掉或绕开了；彭尼游戏原版是相连三次。第 3.15 节（`sums-of-random-variables`）的图会露出第 6 题、图注会先说掉中心极限定理；链上没有期望的线性性。第 3.5 节（`sigma-algebras`）第 4、7 题草案的答案讲解会先说掉。第 3.16 节第 6 题、第 3.17 节第 4、6 题、第 3.21 节用到的东西，这几节的定理管不到，各在审查报告「给后面的节的提醒」里。
- 第二波查出的：第 3.7 节（`exponential-distribution`）说无穷次重复的概率存在「见 `sigma-algebras`」，可第 3.5 节没安排这条定理，正文只写「这里不证」；第 5 题的「连续型」用不着，改成推出来的；第 1、2、4 题只是套公式或照搬讲解，换了。第 3.11 节（`normal-distribution`）回指的 `polar-double-integrals` 第 7 题用了链外的换元，正文当场证；漏了第 3.17 节例 1 要引的「$\mu+\sigma Z$ 服从 $N(\mu,\sigma^2)$」，补成 `thm-from-standard-normal`；第 3.20 节引标准化时，连续型的在 `normal-distribution#def-standardization-continuous`；「公差」的用法不对，正文写「每边允许的偏差」。第 3.12 节（`poisson-distribution`）说的「骑兵军团」是军团；第 4 题的答案会被第 2 题的解答说掉，换了。
- 第 3.14 节（`covariance`）第 7 题（2）和图的第四幅都用了讲解里的 $Y=X^2$，同一个结论落了五处，正文只留讲解一处、图一处；第 3、6 题标了 ★，其实是壳子。第 3.18 节（`multivariate-normal`）会把协方差用到 $n$ 维、可能退化的一对上，这一节的定义管不到，那一节要自己补一句「这里不证」；一维时 $A$ 可以是 0，常数算不算正态要说清。第 3.16 节第 6 题的 $g(U_i)$ 写「协方差为 0」，不写「不相关」。
- 情境标得松：第 3.0 节分给 `joint-distributions` 的约见、飞镖是课本里的老壳子，去掉故事题目照样成立，初审数出有情境的题不够 4 道。口径是「去掉故事题目照样成立的不算」，稿里标 ★ 的不算数，后面各节写稿时照这个口径自己数。
- 第 3.2 节（`linearity-of-expectation`）说「一般情形在 `covariance` 补上」，可第 3.14 节只管离散型和有联合密度的情形；正文写成「有联合密度时也成立，更一般的要用测度论才能定义期望，这里不讲」。第 4、8 题草案用了链外的「随机变量的独立」（同一波才起名），正文换成「各种排法等可能」「总动量恰为零」这类链上有的说法；第 2 题草案的 $\E(XY)$ 选项照搬了讲解的边界情况，换了。
- 第 3.3 节和第 4.4 节对「转移概率」的锚点说法不一：以第 3.3 节为准，在 `def-markov-chain`。`markov-chains` 多了一条带锚点的定理 `thm-partial-past`（只知道一部分过去时条件概率也一样），`stationary-distributions` 可以引。例 1 的矩阵是取两位小数的 $(0.13,0.66;0.87,0.34)$，白话里的数只写两位（0.59、0.31）。
- 第 3.10 节（`joint-distributions`）联合密度约定里的「有限条连续曲线」太宽，又不能写成只许有界的图像：正文定成「除有限条曲线外连续，这些曲线都是连续函数 $y=\varphi(x)$ 或 $x=\psi(y)$ 在区间上的图像，区间可以无界」，定理 (2)(3) 另带「$f_X$、$f_Y$ 除有限个点外连续、在这些点处左右极限存在」。第 4.5 节给物理列了三维联合密度的引用，这一节只定义了二维的。区域上的均匀分布在这一节当场下定义（锚点 `def-uniform-on-region`），不进表、不标一维「均匀分布」的 id。
- 第 3.4 节（`vitali-set`）说「`axiom-of-choice` 例 1 的极大集合限制到 $[0,1)$ 里就是维塔利集」不对，应取小数部分，正文没照这句写。第 5 题草案的集族缺「对补集封闭」，正文补了。第 7 题草案重问了 `probability-axioms` 第 7 题（3）（4）的道理，正文改成把那部分当已知、问巴拿赫-塔斯基那一组。有情境的题只有 3 道，照纯数学的退路不硬编。

约定：

- 行号都是今天的。TODO.md 引的 plan.md 行号是 12-08 的，按 TODO.md:3 的换算核过（例如 TODO 说的 plan.md:2590「讨论过、不加的前置」现在是 plan.md:2611，2662「已写的小节指向」是 :2683，2753 排除表是 :2774，2842 是 :2863，2888–2897 是 :2909–:2918）。
- 层级照 plan.md 的口径：根节点第 0 层，层级 = 1 + 前置的最大层级。试算脚本在 scratchpad（`C:\Users\sunmo\AppData\Local\Temp\claude\s\587376800599\scratchpad\b29-probability\lv.mjs`，临时目录），对现在的 709 节算出的 `expectation` 11、`variance` 12、`continuous-distributions` 13 和 plan.md:2870 记的一致。
- 草案里的数都用脚本算过（同一目录的 `nums.mjs`、`more.mjs`）。
- 「我替你定的」：小事，按推荐直接写进正文，不进第 6 节。

---

## 0. 一页摘要

- 写 21 节，概率论 35 节就写完了。按前置分 5 波：第 1 波 10 节（`entropy`、`linearity-of-expectation`、`markov-chains`、`vitali-set`、`exponential-distribution`、`functions-of-random-variables`、`inequalities`、`joint-distributions`、`normal-distribution`、`poisson-distribution`），第 2 波 5 节（`sigma-algebras`、`stationary-distributions`、`conditional-expectation`、`covariance`、`sums-of-random-variables`），第 3 波 4 节（`law-of-large-numbers`、`moment-generating-functions`、`multivariate-normal`、`poisson-process`），第 4 波 `central-limit-theorem`，第 5 波 `random-walks`。合计约 587 分钟（每节 24–30）。
- **撤不回的改动：没有**。不建新 id、不改标题和 goal。`random-walks` 估到 30 分钟的上限，退路用完还超才拆，拆法预先写好（第 6 节第 1 条）。
- 改前置 8 处（第 2.3 节），层级只变 `poisson-process` 一节（15→16，没有下游），已写 0 节，多余前置 0→0：`sigma-algebras` 加 `distribution-functions`（兑现 `random-variables:36`、`:38` 要用到随机变量、连续）；`poisson-distribution` 的 `discrete-distributions` 换成 `variance`（要讲期望、方差都是$\lambda$，现在链上没有期望）；`sums-of-random-variables` 加 `poisson-distribution`、`exponential-distribution`（TODO 里「讨论过、不加的」那条，试算后改成加）；`moment-generating-functions` 加 `normal-distribution`、去掉变多余的 `taylor-series`；`central-limit-theorem` 去掉变多余的 `normal-distribution`；`normal-distribution` 加单变量微积分 `integration-by-parts`；`poisson-process` 改挂 `sums-of-random-variables`；`conditional-expectation` 加 `linearity-of-expectation`。
- 全领域的主线：随机变量的期望由「同一个 $X$ 的函数」（已写）推到「几个随机变量之和」：离散型的线性性在 `linearity-of-expectation`，两个随机变量的函数的期望、一般的线性性、独立时 $\E(XY)=\E(X)\E(Y)$、$\sqrt N$ 定律在 `covariance`；随机变量的独立在 `joint-distributions` 起名；大数定律 → 中心极限定理 → 随机游走一条线交给物理。
- 进表 40 条（49 → 89），其中两条是已有锚点的词第二次用到才进表：`continuity-of-probability`（`distribution-functions`）、`standardization`（`variance`）。收尾要退回 `written` 再审的已写小节 3 节（`distribution-functions`、`variance`、`probability-axioms`，都只是补标，另给 `distribution-functions` 加一个锚点），跨领域按规矩 C 补标 3 处（`status` 不动）。
- 下一批物理要按名字引的锚点，列在第 4.5 节。

---

## 1. 这一批写哪几节

proofPolicy 都是领域的 `sketch`：主线定理在讲解里写证明思路（短的写完），完整证明放难题。分钟数照概率论第一批已审 14 节的读速估（讲解加例题的汉字 ÷ 52；第一批 1236–1455 字、24–28 分钟，`bayes` 29）。汉字预算 = 分钟 × 52，写稿时可以更低、不能更高。

| 波 | id | 标题 | 直接前置（改后，不带领域前缀的是概率论） | 层 | 分钟 | 预算 | 新概念 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | `entropy` | 信息熵 | `expectation` | 12 | 28 | 1456 | 信息熵（信息量、比特顺带） |
| 1 | `linearity-of-expectation` | 期望的线性性 | `expectation` | 12 | 26 | 1352 | 期望的线性性（指示函数之和是用法） |
| 1 | `markov-chains` | 马尔可夫链 | `discrete-distributions`、线性代数 `matrix-powers`、`bayes` | 12 | 28 | 1456 | 马尔可夫链（马尔可夫性）、转移矩阵（转移概率、$n$步转移概率） |
| 1 | `vitali-set` | 维塔利集 | `probability-axioms`、逻辑与集合 `axiom-of-choice`、`equivalence-relations`、`countable-subsets` | 12 | 26 | 1352 | 维塔利集（首尾相接的平移顺带） |
| 1 | `exponential-distribution` | 指数分布 | `continuous-distributions`、单变量微积分 `integration-by-parts` | 14 | 28 | 1456 | 指数分布（半衰期顺带） |
| 1 | `functions-of-random-variables` | 随机变量的函数的分布 | `continuous-distributions`、单变量微积分 `substitution` | 14 | 29 | 1508 | 无新名词，两条定理（单调变换的密度、逆变换法） |
| 1 | `inequalities` | 马尔可夫不等式与切比雪夫不等式 | `continuous-distributions` | 14 | 24 | 1248 | 两个不等式 |
| 1 | `joint-distributions` | 联合分布与边缘分布 | `continuous-distributions`、多变量微积分 `double-integrals` | 14 | 29 | 1508 | 联合分布（联合分布列、联合概率密度）、边缘分布、随机变量的独立性 |
| 1 | `normal-distribution` | 正态分布 | `continuous-distributions`、多变量微积分 `polar-double-integrals`、单变量微积分 `integration-by-parts`（加） | 14 | 28 | 1456 | 正态分布、标准正态分布 |
| 1 | `poisson-distribution` | 泊松分布 | `variance`（换掉 `discrete-distributions`）、单变量微积分 `taylor-series` | 14 | 26 | 1352 | 泊松分布（泊松定理顺带） |
| 2 | `sigma-algebras` | σ 代数与概率空间 | `vitali-set`、逻辑与集合 `uncountable-sets`、`distribution-functions`（加） | 13 | 30 | 1560 | $\sigma$代数、概率空间（生成的$\sigma$代数、博雷尔集顺带） |
| 2 | `stationary-distributions` | 平稳分布 | `markov-chains` | 13 | 28 | 1456 | 平稳分布（正则链顺带） |
| 2 | `conditional-expectation` | 条件分布与条件期望 | `joint-distributions`、`bayes`、`linearity-of-expectation`（加） | 15 | 28 | 1456 | 条件分布、条件期望（全期望公式是定理） |
| 2 | `covariance` | 协方差与相关系数 | `joint-distributions`、`linearity-of-expectation` | 15 | 29 | 1508 | 协方差、相关系数（不相关顺带） |
| 2 | `sums-of-random-variables` | 独立随机变量之和与卷积 | `joint-distributions`、`poisson-distribution`、`exponential-distribution`（后两个加） | 15 | 27 | 1404 | 卷积公式 |
| 3 | `law-of-large-numbers` | 大数定律 | `inequalities`、`covariance` | 16 | 27 | 1404 | 大数定律（依概率收敛顺带） |
| 3 | `moment-generating-functions` | 矩母函数 | `sums-of-random-variables`、`normal-distribution`（加；`taylor-series` 变多余，去掉） | 16 | 29 | 1508 | 矩母函数、矩 |
| 3 | `multivariate-normal` | 多元正态分布 | `covariance`、`normal-distribution`、线性代数 `quadratic-forms`、多变量微积分 `change-of-variables` | 16 | 30 | 1560 | 多元正态分布、协方差矩阵 |
| 3 | `poisson-process` | 泊松过程 | `sums-of-random-variables`（改挂） | 16 | 27 | 1404 | 泊松过程 |
| 4 | `central-limit-theorem` | 中心极限定理 | `law-of-large-numbers`、`moment-generating-functions`（`normal-distribution` 变多余，去掉） | 17 | 30 | 1560 | 中心极限定理（棣莫弗-拉普拉斯定理是特例） |
| 5 | `random-walks` | 随机游走 | `central-limit-theorem`、`conditional-expectation` | 18 | 30 | 1560 | 随机游走（赌徒破产顺带） |

- 本批内的 after（只列本批的节）：第 2 波 `sigma-algebras` ← `vitali-set`；`stationary-distributions` ← `markov-chains`；`conditional-expectation`、`covariance` ← `joint-distributions`、`linearity-of-expectation`；`sums-of-random-variables` ← `joint-distributions`、`poisson-distribution`、`exponential-distribution`。第 3 波 `law-of-large-numbers` ← `inequalities`、`covariance`；`moment-generating-functions` ← `sums-of-random-variables`、`normal-distribution`；`multivariate-normal` ← `covariance`、`normal-distribution`；`poisson-process` ← `sums-of-random-variables`。第 4 波 `central-limit-theorem` ← `law-of-large-numbers`、`moment-generating-functions`。第 5 波 `random-walks` ← `central-limit-theorem`、`conditional-expectation`。最长的链 5 节（如 `joint-distributions` → `covariance` → `law-of-large-numbers` → `central-limit-theorem` → `random-walks`）。
- 第 1 波 10 节互不为前置，情境已经分开（第 3.0 节的表）。一次发 10 节审查量大，写代码的会话可以拆成两半先后发（例如先发 `entropy`、`linearity-of-expectation`、`markov-chains`、`vitali-set`、`joint-distributions`，再发其余 5 节），不影响第 2 波。
- 跨领域前置都已 `reviewed`（线性代数 `matrix-powers`、`quadratic-forms`，逻辑与集合 `axiom-of-choice`、`equivalence-relations`、`countable-subsets`、`uncountable-sets`，单变量微积分 `integration-by-parts`、`substitution`、`taylor-series`，多变量微积分 `double-integrals`、`polar-double-integrals`、`change-of-variables`），不用等。
- 合计约 587 分钟。原来「第二批」8 节估的是 210 分钟左右（9 节 239 分钟减去 `bayes`），这份是 218：`sigma-algebras` 由 28 提到 30（要兑现 `random-variables:36`、`:38` 的两条定理），`stationary-distributions` 由 25 提到 28（正则链收敛的证明思路），`exponential-distribution` 由 26 提到 28（要交代无穷次重复的样本空间）。
- 30 分钟的 4 节（`sigma-algebras`、`multivariate-normal`、`central-limit-theorem`、`random-walks`）和 29 分钟的 4 节，退路第一条动笔前就当默认写法（各节「篇幅风险」）。

---

## 2. 大纲改动清单

一次落盘，单独一个提交。只改文件头的 `prerequisites`（没有反斜杠，仍照 plan.md:282 用 Edit 改），改完跑 `npm run content`，看没有多余前置的警告，再核对层级和下面列的一致。

### 2.1 新建的节（撤不回）

没有。备用的拆法见第 6 节第 1 条（只在 `random-walks` 写出来仍超 30 分钟时用）。

### 2.2 标题、goal 改动

没有。21 节的标题、goal 逐条对过要讲的内容，都对得上（`functions-of-random-variables` 的逆变换法、`normal-distribution` 的「为什么这样归一化」、`law-of-large-numbers` 的「确切含义」都在 goal 的字面里）。

### 2.3 前置改动：本领域

| 节 | 现在 | 改成 | 理由 | 层级 |
| --- | --- | --- | --- | --- |
| `sigma-algebras` | `vitali-set`、`uncountable-sets` | 加 `distribution-functions` | 兑现 `random-variables:36`（事件经过补、可数并、可数交还是事件）、`:38`（$g$连续时$g(X)$也是随机变量）要讲随机变量和连续；现在的链上两样都没有（链上只有 `probability-axioms` 以前的概率论，单变量微积分只到 `series`）。加了以后 `random-variables`、单变量微积分 `continuity` 和概率的连续性都在链上。只加 `random-variables` 也行（层级一样），可证明$g(X)$是随机变量要用连续。 | 13 不变 |
| `sums-of-random-variables` | `joint-distributions` | 加 `poisson-distribution`、`exponential-distribution` | 卷积最有用的两个例子：独立泊松之和仍是泊松，两段指数分布的寿命接力（埃尔朗分布）。TODO 里「讨论过、不加的前置」那条（plan.md:2611）记的「`sums-of-random-variables` 加 `exponential-distribution` 0 节」，试算仍是 0 节，改成加。 | 15 不变 |
| `moment-generating-functions` | `sums-of-random-variables`、`taylor-series` | `sums-of-random-variables`、`normal-distribution` | 矩母函数最要紧的例子是正态分布的$e^{\mu t+\sigma^2t^2/2}$，`central-limit-theorem` 正要它。`taylor-series` 经 `sums-of-random-variables` → `poisson-distribution` 已在链上，留着就多余（TODO.md:199 说的「以 `taylor-series` 为前置」照旧成立，只是不再直接挂）。 | 16 不变 |
| `central-limit-theorem` | `law-of-large-numbers`、`moment-generating-functions`、`normal-distribution` | 去掉 `normal-distribution` | 上一条以后经 `moment-generating-functions` 已在链上，留着就多余。 | 17 不变 |
| `normal-distribution` | `continuous-distributions`、`polar-double-integrals` | 加单变量微积分 `integration-by-parts` | 方差$\int x^2e^{-x^2/2}\dd x$要分部积分，现在链上没有（`exponential-distribution` 挂了它，可不在这一节的链上）。 | 14 不变 |
| `poisson-process` | `poisson-distribution`、`exponential-distribution` | `sums-of-random-variables` | 相邻间隔独立要「随机变量的独立」（`joint-distributions`）；第$n$次到达的时刻是埃尔朗分布，和卷积算的对得上。原来两个前置经它都在链上，改挂以后不留。 | 15→16 |
| `conditional-expectation` | `joint-distributions`、`bayes` | 加 `linearity-of-expectation` | 随机个数之和的期望（$\E(S\mid N=n)=n\mu$）要几个随机变量之和的期望。 | 15 不变 |
| `poisson-distribution` | `discrete-distributions`、`taylor-series` | `variance`、`taylor-series` | 泊松分布的期望、方差都是$\lambda$（物理的计数涨落正要它），现在链上没有期望、方差（`discrete-distributions` 是第 10 层，`expectation`、`variance` 在它后面）。挂 `variance` 以后 `discrete-distributions` 经它在链上，留着就多余。 | 14 不变 |

不改的本领域前置（逐个看过）：`entropy`、`linearity-of-expectation`、`markov-chains`（照 plan.md:2582 已挂 `bayes`）、`vitali-set`、`stationary-distributions`、`exponential-distribution`、`functions-of-random-variables`、`inequalities`（plan.md:2582 已由 `variance` 换成 `continuous-distributions`）、`joint-distributions`、`covariance`、`law-of-large-numbers`、`multivariate-normal`、`random-walks`。每一节讲解、例题、题目要用的概念都对着 `lv.mjs` 列出的链查过；链外的在各节写明是旁白或题目里加链接。

### 2.4 前置改动：别的领域指向这里的

不改。指向概率论这 21 节的别的领域的大纲只有热学 `brownian-motion` ← `random-walks`、`maxwell-speed-distribution` ← `normal-distribution`，都不动。下一批（批次 30）物理也许要加的三条，试算过、留给那一批定（第 6 节第 4 条）：

- 热学 `fluctuations` 说「大系统的相对涨落很小」要$\sqrt N$定律：把 `variance` 换成 `covariance`（加了 `variance` 就多余），层级 24 不变。
- 热学 `statistical-entropy` 加 `entropy`：层级不变。
- 热学 `maxwell-speed-distribution` 加 `joint-distributions`（三个速度分量相互独立）：层级不变。

### 2.5 讨论过、不改的前置

在改完的图上逐条单独试算（括号里是层级变了几节、多余前置的变化）：

- `joint-distributions` 改挂 `exponential-distribution`（11 节，含热学 `brownian-motion` 19→20；0→1，`sums-of-random-variables` 的 `exponential-distribution` 变多余）：TODO.md:184 列的三条之一。为了让联合分布的例子用两段指数寿命，推后 10 节大纲，不值；例子用均匀分布和布丰投针。
- `functions-of-random-variables` 改挂 `exponential-distribution`（只有它 14→15，0→0）：TODO.md:184 列的三条之一。逆变换法造出的$-\frac1\lambda\ln(1-U)$当场算分布函数就行，不用引指数分布的结论；不挂，这一节留在第 1 波。
- `multivariate-normal` 加 `conditional-expectation`（0 节，0→0）：高尔顿的「向平均回归」用最好的线性预测（只要协方差）讲；二元正态的条件分布放难题，题目里链过去、写出条件密度的定义。不加，免得这一节再添一块。
- `entropy` 加单变量微积分 `concavity`（0 节）：$\ln x\le x-1$用拉格朗日中值定理（链上有 `mean-value-theorem`）当场证，`concavity` 第 6 题只当旁白回指。
- `normal-distribution` 加 `substitution`（0 节）：标准化由$F_Z(z)=F_X(\mu+\sigma z)$和链式法则求导就行，链上有 `chain-rule`。
- `random-walks` 加 `markov-chains`（0 节）：「随机游走是一条马尔可夫链」只当旁白，推理用不到。
- `law-of-large-numbers` 加 `markov-chains`（0 节）：马尔可夫为不独立的随机变量证大数定律，只当旁白（史实见第 8 节）。
- `sigma-algebras` 只加 `random-variables`、不加 `distribution-functions`（0 节）：证明连续的$g$那条要单变量微积分的连续，`random-variables` 的链上没有；取 2.3 的写法。
- `conditional-expectation` 不加 `linearity-of-expectation`（0 节）：例 2 就只能用一个随机变量的函数，丢掉随机个数之和，不取。
- `central-limit-theorem` 留着 `normal-distribution`（0 节，0→1 多余）：不取。
- 维塔利集做 `sigma-algebras` 后面的叶子（plan.md:2611 已定不取）：「为什么不能给每个子集定义长度」要讲在$\sigma$代数前面，照旧。
- `joint-distributions` 的 `double-integrals` 换成 `polar-double-integrals`（0 节，0→0）：想用反常二重积分的定义。照批次 7 的先例，交换二重积分（包括反常二重积分）的次序列 `double-integrals` 就够，不换。

### 2.6 试算

在今天的工作区上（709 节），用 scratchpad 的 `lv.mjs`，改动写成 JSON：

```json
{ "add": {
    "sigma-algebras": ["distribution-functions"],
    "sums-of-random-variables": ["poisson-distribution", "exponential-distribution"],
    "moment-generating-functions": ["normal-distribution"],
    "normal-distribution": ["math.calculus.integration-by-parts"],
    "poisson-process": ["sums-of-random-variables"],
    "conditional-expectation": ["linearity-of-expectation"],
    "poisson-distribution": ["variance"] },
  "remove": {
    "poisson-distribution": ["discrete-distributions"],
    "moment-generating-functions": ["math.calculus.taylor-series"],
    "central-limit-theorem": ["normal-distribution"],
    "poisson-process": ["poisson-distribution", "exponential-distribution"] } }
```

（不带领域前缀的 id 指概率论。）层级变 1 节：`poisson-process` 15→16（大纲，没有下游）；已写 0 节；全站多余前置改前 0、改后 0。概率论其余 34 节、热学 `brownian-motion` 19、`maxwell-speed-distribution` 23、`fluctuations` 24、`microstates` 9，量子力学 `wavefunction` 24 都不变。逐条单独试算，除 `poisson-process` 那条外都是 0 节。

### 2.7 拆不拆

21 节里估出来要超 30 分钟的只有 `random-walks`（goal 三件事：位移的分布、赌徒破产、和扩散的联系，不压缩估 31–33 分钟）。默认写法把$p\ne q$的破产概率放难题、平均局数在讲解里只写式子和一步推导、扩散只写一段，估 29–30。拆的办法和代价见第 6 节第 1 条。`sigma-algebras`、`multivariate-normal`、`central-limit-theorem` 估 30，退路都在本节里消化，不拆。

---

## 3. 每节的内容安排

### 3.0 各节共用

- 下面各节按线排：原来「第二批」的 `entropy`、`linearity-of-expectation`、`markov-chains`、`vitali-set` 和紧接着它们的 `sigma-algebras`、`stationary-distributions`（第 2 波）在前，然后是第 1 波其余 6 节、第 2 波其余 3 节、第 3 到 5 波。波次以第 1 节的表为准。
- 结构照 plan.md:225–236；证明用 `:::proof`（plan.md:303），`sketch` 的主线定理写「**证明思路**」，短的写完整「**证明**」；句子和情境照 plan.md:286–301。「这一节要回答的问题」用一个具体的、最好是反直觉的问题开头。
- 「证明见第 N 题」只给旁支结论和定理的完整证明；后一节讲解要引的结论本身写进讲解（plan.md:3010）。思考题的主要结论讲解里不先说（plan.md:231）。
- 每节写完先数汉字，超了先压，各节「篇幅风险」写了退路。
- 题目：8 道里至少 4 道有真实情境（下面标 ★），两道思考题至少一道接历史或现实里的真问题。数值题题面写保留几位并配 `tolerance`（plan.md:359）；要查$\Phi$表的题，题面给出要用的$\Phi$值。
- 难题、思考题对一遍链上已写小节的难题、思考题，别原样再问（plan.md:357）；各节要躲开的写在各节里。

**已写小节用过的情境**（这一批不再当主情境，题目也别落到同一个结论、同一组数上；用 `inventory.mjs` 列出来逐道看过）：

- 概率论 14 节：选委员、排名次、MISSISSIPPI、取糖果（隔板法）、握手（`counting`）；骰子、硬币、开关电路、投篮（`sample-spaces`）；抛到正面为止、两地下雨、不均匀的骰子、轮流投篮（`probability-axioms`）；扑克四条、生日问题、次品抽样、抽签、配鞋、出生月份、装信封（错排）、达朗贝尔、粒子放格子（`classical-probability`）；摸球、抓阄、波利亚罐、两个孩子、辛普森悖论（`conditional-probability`）；疾病检测、垃圾邮件、航班延误与天气、出租车、疫苗与重症、复查、法航 447 搜寻、蒙提霍尔、检察官谬误与 DNA（`bayes`）；红蓝骰子、射击、串并联系统、一枚两面都是正面的硬币（`independence`）；点数和、编号球、最大点数（`random-variables`）；全靠猜的选择题、等第一个 6 点、种子发芽、转盘、下棋先胜三局、不放回抽次品（`discrete-distributions`）；路口红绿灯等待（`distribution-functions`）；摸奖、点心进货、混样验血、圣彼得堡悖论、公交间隔和班级人数（检查悖论）（`expectation`）；灌装机、考试成绩标准化、抛 100 次硬币、超几何的方差、用常数猜$X$（`variance`）；等公交（均匀分布）、贝特朗弦悖论、柯西分布没有期望、$P(X\in\Q)=0$（`continuous-distributions`）。
- 别的领域和这一批有关的：城区郊区人口迁移和它的特征向量（线性代数 `matrices` 第 8 题、`matrix-powers:16`、第 3、8 题）；香水扩散、平均自由程和自由程的$e^{-x/\lambda}$（热学 `heat-conduction-diffusion`、`mean-free-path` 第 6 题）；大气里分子的平均重力势能（`equipartition` 第 8 题）；缪子的平均飞行距离（狭义相对论 `time-dilation` 例 1）；放射性物质的半衰期 5 年（常微分方程 `separable` 第 1 题）；正态密度的归一化（多变量微积分 `polar-double-integrals` 第 7 题）、$\iint e^{-(x^2+xy+y^2)}$（`change-of-variables` 第 6 题）；伯恩斯坦多项式与抛硬币（数学分析 `weierstrass-approximation` 第 8 题）；$\ln x\le x-1$（单变量微积分 `concavity` 第 6 题）；$x-y\in\Q$的等价类（逻辑与集合 `equivalence-relations` 例 2）；铂板上$\alpha$粒子的随机小偏转（量子力学 `hydrogen-spectrum` 第 5 题）；电梯里的体重秤（牛顿力学多节）。

**这一批各节的主情境**（同一波的节之间不重复；表里没有的情境写稿时要用，先查这张表和上面的单子）：

| 波 | 节 | 主情境（开头和例题） | 题目里另用的 |
| --- | --- | --- | --- |
| 1 | `entropy` | 是非题猜数；8 支球队夺冠的机会；DNA 碱基 | 电报编码、十二球称重、口令强度 |
| 1 | `linearity-of-expectation` | 集水浒卡（集卡问题）；散列表的空桶 | 判断题、洗乱的牌相邻同点、降水量破纪录、随机图、冒泡排序、不等可能的卡、分子相对速度 |
| 1 | `markov-chains` | 马尔可夫数《叶甫盖尼·奥涅金》的元音辅音；共享单车三站 | 换手机品牌、机器正常与故障、会员等级、投篮手感、输入法联想 |
| 1 | `vitali-set` | 均匀的转盘（旋转不变） | 纯数学 |
| 1 | `exponential-distribution` | 碳-14 测年；电子元件寿命 | LED 寿命、碘-131、浴缸曲线、缪子 |
| 1 | `functions-of-random-variables` | 计算机只会产生均匀随机数；灯塔照在海岸上的光点 | 零件半径与面积、模拟等待时间、本福特定律 |
| 1 | `inequalities` | 只知道平均收入；抛 100 次硬币（兑现 `variance` 例 2） | 网站访问量、快递时效、收入的中位数和平均数 |
| 1 | `joint-distributions` | 布丰投针；性别与色盲的交叉表 | 约见、飞镖落点、拉扎里尼的$\pi$、双胞胎身高 |
| 1 | `normal-distribution` | 螺栓公差；新生儿体重 | 智商、袋装大米、门框高度、高斯 1809、六西格玛 |
| 1 | `poisson-distribution` | 普鲁士骑兵被马踢死的人数；彩票头奖有几人中 | 错字、路口事故、探测器的效率、癌症聚集 |
| 2 | `sigma-algebras` | 只知道部分信息（裁判只报点数大不大）；十进制展开不含 7 | 血型、柯尔莫哥洛夫与希尔伯特第六问题、无穷次抛硬币 |
| 2 | `stationary-distributions` | 网页排名（PageRank）；接 `markov-chains` 例 1 的元音比例 | 出租车两区、单车站的长期比例、艾伦菲斯特罐、骑士在棋盘上乱走 |
| 2 | `conditional-expectation` | 猴子打字：等「AB」和等「AA」；超市一天的营业额 | 折木棍、拉普拉斯的日出问题 |
| 2 | `covariance` | 两只股票分散风险；多次测量取平均 | 家里的电视与电脑台数、两个传感器、互送礼物抽签、冰淇淋与溺水 |
| 2 | `sums-of-random-variables` | 收银四舍五入的误差；两区火警；备用电池接力 | 两条生产线的次品、抽查到第二个不合格、十二个随机数相加 |
| 3 | `law-of-large-numbers` | 欧洲轮盘押红；随机撒点估面积 | 押单个号码、带系统误差的读数、伯努利 1713、蒙特卡洛赌场 1913 |
| 3 | `moment-generating-functions` | 一万份保单的出险次数；正态分布的各阶矩 | 两道工序的用时、配分函数、矩问题 |
| 3 | `multivariate-normal` | 高尔顿的父母与子女身高；GPS 落点的误差圆 | 轴和孔的配合间隙、飞行教练的表扬与批评 |
| 3 | `poisson-process` | 客服热线；卢瑟福和盖革数$\alpha$粒子 | 流星雨、两类来电、埃尔朗 1909、公交串车 |
| 4 | `central-limit-theorem` | 民意调查的误差；电梯载重 | 航班超售、蒙特卡洛要撒多少点、身高与收入、两家医院男婴比例 |
| 5 | `random-walks` | 赌徒破产；高分子链的末端距离 | 蛋白质扩散、押红的破产概率、计票问题、波利亚的回返、太阳里的光子 |

**正确选项的字母**：概率论已写的 13 道选择题正确选项是 A 7、B 7、C 6、D 8、E 6。这一批 22 道（各节第 2 题，加 `vitali-set` 第 4 题）建议照下表排选项，使全领域 A 18、B 18、C 19、D 18、E 19（相差不超过 2，plan.md:367）；写稿员各自只看得到本节，收尾合起来再数一遍。

| 节 | 字母 | 节 | 字母 | 节 | 字母 |
| --- | --- | --- | --- | --- | --- |
| `entropy` | ABC | `exponential-distribution` | ABD | `sums-of-random-variables` | CE |
| `linearity-of-expectation` | AB | `functions-of-random-variables` | AC | `law-of-large-numbers` | CE |
| `markov-chains` | DE | `inequalities` | AC | `moment-generating-functions` | ACE |
| `vitali-set` 第 2 题 | CDE | `joint-distributions` | AD | `multivariate-normal` | BCE |
| `vitali-set` 第 4 题 | DE | `normal-distribution` | CDE | `poisson-process` | BCDE |
| `sigma-algebras` | ABC | `poisson-distribution` | BDE | `central-limit-theorem` | BCE |
| `stationary-distributions` | AB | `conditional-expectation` | BDE | `random-walks` | ACE |
| | | `covariance` | ABD | | |

（每题 5 个选项。下面各节草案里先列对的、再列错的，字母照这张表排。）

### 3.1 `entropy` 信息熵

- 这一节要回答的问题（建议）：对方在 1 到 1024 里想一个整数，你只许问是非题，10 次一定猜得中。要是你知道他有一半的机会想的是 7，平均能少问几次？最少平均要问几次，由什么决定？
- 讲解主线：
  1. 例子先行：1024 个数等可能，每问一次至多排除一半，要$\log_21024=10$次。有一半机会是 7 时，先问「是 7 吗」：一半的时候 1 次就猜中，另一半再问 10 次，平均 6 次。一个概率是$p$的结果，大约值$\log_2\frac1p$个是非题；这叫它的信息量（self-information，`def-self-information`，只加锚点），单位比特（bit）。
  2. 定义（`def-information-entropy`）：离散型随机变量$X$取值$x_k$的概率是$p_k$，$H(X)=-\sum_kp_k\log_2p_k$（$p_k=0$的项不写；取值有一列时要求级数收敛），叫作$X$的信息熵，单位比特；用自然对数时单位叫奈特（nat），物理里常用。$H(X)=\E\bigl(-\log_2p(X)\bigr)$，$p(x)$是取值$x$的概率：信息量的期望（由 `expectation#thm-function-expectation`）。为什么这样定义：取值越难猜熵越大，两个独立试验合起来熵相加（第 5 步）。边界情况：熵只由概率决定，和取值是多少无关，$X$和$2X+1$的熵一样。
  3. 定理（`thm-max-entropy`）：$X$取$n$个值时$0\le H(X)\le\log_2n$；$H(X)=0$当且仅当某个$p_k=1$；$H(X)=\log_2n$当且仅当$n$个值等可能。证明思路：先证$\ln x\le x-1$（$x>0$，等号只在$x=1$），由 `mean-value-theorem#thm-mean-value`（$x\ne1$时$\ln x-\ln1=\frac1\xi(x-1)$，$\xi$在$1$和$x$之间）；再取$x=\frac1{np_k}$乘$p_k$相加，得$H(X)-\log_2n\le0$。`concavity` 第 6 题用切线证过同一个不等式，旁白回指（不在链上，只当旁白）。
  4. 一个$p$的两种结果：$h(p)=-p\log_2p-(1-p)\log_2(1-p)$，$p=\frac12$时最大是$1$比特（几何图像）。$h$只在本节用，不起名（「二元熵函数」只括注 binary entropy function）。
  5. 定理（`thm-entropy-additive`）：$X$取$x_j$、$Y$取$y_k$，每一对事件$\{X=x_j\}$、$\{Y=y_k\}$都独立时，「$X$、$Y$合起来的结果」（取值是数对，概率$p_jq_k$）的熵是$H(X)+H(Y)$。证明两行（有限和展开）。说一句：这样的$X$、$Y$以后在[联合分布与边缘分布](lesson:math.probability.joint-distributions)里叫作相互独立（提前提到）。
  6. 旁白：香农 1948 年证明，任何「一个码字不是另一个的开头」的编码，平均码长都不小于熵，并能做到比熵多不到 1，这里不证；平均要问的是非题个数也是这样。热学的熵（entropy，规矩 C 标 `physics.thermal-physics.entropy`）和信息熵不是一回事，[玻尔兹曼熵与统计温度](lesson:physics.thermal-physics.statistical-entropy)会说两者的联系（提前提到；本节不说$S=\kB\ln\Omega$的内容）。
- 例题：例 1　8 支球队夺冠的机会依次是$\frac12,\frac14,\frac18,\frac1{16}$和四个$\frac1{64}$：熵是$2$比特（$\log_28=3$），并给出一种平均正好问 2 次的问法（先问「是第一队吗」……）。例 2　DNA 的四种碱基：A、T 各占$0.3$、C、G 各占$0.2$（写「设」；人类基因组的大致比例，第 8 节），熵约$1.971$比特，略小于 2：偏离等可能，熵就小。
- 几何图像：`function-plot` 画$h(p)$（$0<p<1$，端点用$0\cdot\sqrt{\cdot}$的写法限定定义域），图注说两端为 0、中间最高。
- 情境候选：是非题猜数（「二十个问题」游戏）；摩尔斯电码给常见字母短码（编码长短和频率的关系，史实细节拿不准，第 8 节）；香农 1948 年《通信的数学理论》；DNA 碱基；口令强度。
- 术语：进表 `information-entropy` 信息熵 information entropy（「熵」在概率的意思上同 id；简介写取有限个值或一列值、比特、「取值越难预料越大」，不写和热学的关系）。只加锚点：信息量 `def-self-information`（比特在同一段括注）。热学的「熵」按规矩 C 标热学的 id，不标本节的。
- 8 道题草案：
  - p1 简单：$X$取三个值的概率是$\frac12,\frac13,\frac16$，求$H(X)$（比特，保留三位小数）：$1.459$。
  - p2 简单（选择，字母 ABC）：对的——$X$取$n$个值时$H(X)\le\log_2n$；$H(2X+1)=H(X)$；$H(X)=0$当且仅当$X$以概率$1$取某个值。错的——取值越大熵越大；把一个取值的概率挪一点给另一个取值，熵一定变大（挪向更不均匀时变小）。
  - p3 中等 ★：电报公司最常发的四个词，概率$0.4,0.3,0.2,0.1$，依次求熵和编码「0、10、110、111」的平均码长（保留三位小数）：$(1.846,\ 1.9)$；解答说平均码长不小于熵。
  - p4 中等：参数为$\frac13$的几何分布的熵（保留三位小数）：$2.755$（$=3h(\frac13)$，或$\log_23+(\E X-1)\log_2\frac32$）。别取参数$\frac12$（答案$2$，和例 1 撞）。
  - p5 难：(1) 证明吉布斯不等式：$p_k$、$q_k$都是概率分布（各项为正），$\sum_kp_k\log_2\frac{p_k}{q_k}\ge0$，等号当且仅当两组概率相同；左边叫相对熵（relative entropy，只括注）。(2) 说明：照$q$的频率设计编码、却拿去给按$p$出现的消息编码，平均要多花约这么多比特。(3) $X$、$Y$各取有限个值，$p_{jk}={P(\{X=x_j\}\cap\{Y=y_k\})}$，证明$-\sum_{j,k}p_{jk}\log_2p_{jk}\le H(X)+H(Y)$，并说出等号的条件。
  - p6 难：证明分组的性质：$H(p_1,\dots,p_n)=H(p_1+p_2,p_3,\dots,p_n)+(p_1+p_2)\,h\bigl(\frac{p_1}{p_1+p_2}\bigr)$，并按「先问是不是前两个之一，再问是哪一个」解释。
  - p7 思考 ★（经典谜题）：十二个外形一样的球，一个重量不同（轻重不知），用天平称三次找出它并说出轻重。(1) 共有几种可能？由熵（每称一次至多三种结果）说明至少要称几次（$\frac{\log_224}{\log_23}\approx2.89$）。(2) 第一次为什么称 4 对 4，而不是 6 对 6？（三种结果尽量等可能，一次得到的信息最多。）(3) 十三个球时会出什么问题（只问方向，不要求给出称法）。
  - p8 思考 ★（现实）：口令强度。(1) 从 26 个小写字母里独立等可能地取 8 个（约$37.6$比特），和从 7776 个词的词表里独立等可能地取 4 个（约$51.7$比特）比，哪个难猜？(2) 人自己想的口令（生日、单词加数字）为什么远没有按长度算出的那么多比特？(3) 熵说的是「怎样产生的」，不是「这一串字长什么样」，这句话什么意思？
- 常见误区候选：「熵越大，得到的信息越少」（熵量的是结果揭晓以前的不确定，揭晓时得到的信息平均正是这么多）；「取值越分散（数值差得越大），熵越大」（熵和取值是多少无关）；「信息熵就是热学的熵」。
- 讲解里别说的：p5 的相对熵和次可加性、p6 的分组式、p7 的称球。
- 篇幅风险：中等。退路：例 2 挪进题目；香农的旁白压成一句；还超把定理 2（可加）写成一段话、证明放 p5 后面一问。

### 3.2 `linearity-of-expectation` 期望的线性性

- 这一节要回答的问题（建议）：小浣熊干脆面里的水浒卡一共 108 张，每包随机送一张（设每张机会相等）。集齐一套，平均要买多少包？是 108 包的几倍？
- 讲解主线：
  1. 两个离散型随机变量$X$、$Y$定义在同一个样本空间上，$X+Y$也是离散型随机变量（取值至多一列）。记$p_{jk}={P(\{X=x_j\}\cap\{Y=y_k\})}$，说一句「以后简写成$P(X=x_j,\ Y=y_k)$，逗号读作『且』」（`joint-distributions` 也这样写，两节一致）。
  2. 定理（`thm-linearity`，期望的线性性）：$X$、$Y$是离散型随机变量，都有期望，$a$、$b$是常数，则$aX+bY$有期望，$\E(aX+bY)=a\E(X)+b\E(Y)$；对$n$个照样成立（反复用）。**不要求独立**。证明思路：$\E(X+Y)=\sum_{j,k}(x_j+y_k)p_{jk}$（按$(x_j,y_k)$分组，和 `expectation#thm-function-expectation` 的分组一样），$\sum_kp_{jk}=P(X=x_j)$（由 `random-variables#thm-distribution-sum` 和可数可加性），拆成两个和；绝对收敛由$|x+y|\le|x|+|y|$。
  3. 边界情况：$\E(XY)$一般不等于$\E(X)\E(Y)$，$Y=X$取$\pm1$时左边是$1$、右边是$0$；独立时相等，见[协方差与相关系数](lesson:math.probability.covariance)（提前提到）。本节只管离散型；连续型和一般的情形也成立，在[协方差与相关系数](lesson:math.probability.covariance)里补上（提前提到，不另立期望的定义，和 `continuous-distributions:58` 一致）。
  4. 指示函数之和：数「有几个事件发生」，$N=\mathbf 1_{A_1}+\cdots+\mathbf 1_{A_n}$，$\E(N)=P(A_1)+\cdots+P(A_n)$（`expectation#thm-expectation-rules` (3)）。二项分布的期望$np$一行就出来，和 `expectation#thm-binomial-expectation` 对上，不用组合数恒等式。
  5. 旁白：热学[平均自由程](lesson:physics.thermal-physics.mean-free-path)展开$\langle|\vb v_1-\vb v_2|^2\rangle$用的就是线性性（不在链上，只当旁白；那里还用到$\langle\vb v_1\cdot\vb v_2\rangle=0$，是另一回事，见第 8 题）。
- 例题：例 1　集卡（开头的问题）：已有$i-1$种时再买到新的一种要买的包数服从参数$\frac{108-i+1}{108}$的几何分布，期望$\frac{108}{108-i+1}$（`expectation#thm-geometric-expectation`），相加得$108\bigl(1+\frac12+\cdots+\frac1{108}\bigr)\approx568.5$，是 108 的约 5.26 倍；最后一张最难，平均要 108 包。例 2　散列表：1000 个键各自等可能地落进 1000 个桶，空桶平均约$1000\times0.999^{1000}\approx367.7$个，约占$\frac1e$。
- 几何图像：`function-plot` 的 `sequences` 画$n(1+\frac12+\cdots+\frac1n)$（$n$ 1 到 60），再画曲线$x\ln x+0.5772x$对照，图注说集卡要的包数大约按$n\ln n$长（$0.5772$只说是一个常数，不起名）。
- 情境候选：水浒卡、盲盒（集卡问题，coupon collector's problem，只括注）；散列表；电梯停几次（物理那边电梯用得多，不用）；降水量破纪录；冒泡排序；随机图（埃尔德什和雷尼 1959 年，第 8 节）。
- 术语：进表 `linearity-of-expectation` 期望的线性性 linearity of expectation（锚点 `thm-linearity`；简介写「都有期望的随机变量，和的期望等于期望的和，不要求独立」，本节只证离散型，简介不写「离散型」也对，`covariance` 会补上一般情形）。`expectation:93` 只以「见」链到本节，不补标。
- 8 道题草案：
  - p1 简单 ★：一份 20 道判断题的卷子，某人前 10 道每道答对的概率是$0.9$，后 10 道每道$0.6$，平均答对几道：$15$；解答说各道答对与否不必独立。
  - p2 简单（选择，字母 AB）：对的——$\E(X+Y)=\E(X)+\E(Y)$（都有期望时）；$\E(X-Y)=\E(X)-\E(Y)$。错的——$\E(XY)=\E(X)\E(Y)$总成立；$\E(X^2)=[\E(X)]^2$总成立（$X$等可能取$\pm1$）；$\E\bigl(\max(X,Y)\bigr)=\max\bigl(\E(X),\E(Y)\bigr)$。（不放和的方差：`variance` 不在这一节的链上。）
  - p3 中等 ★：洗乱的 52 张牌翻成一排，相邻两张点数相同的有几对，平均多少：$3$（51 个相邻位置，每个位置同点的概率$\frac3{51}$）。
  - p4 中等 ★：某地有 100 年的年降水量记录，设各年独立、同分布、两两不相等。「破纪录」（比以前每一年都多）的年份平均有几个（保留三位小数）：$1+\frac12+\cdots+\frac1{100}\approx5.187$；第$k$年破纪录的概率$\frac1k$由对称性。
  - p5 难 ★：随机图：$n$个点，每两点之间独立地以概率$p$连一条边。证明三角形个数的期望是$\binom n3p^3$、孤立点个数的期望是$n(1-p)^{n-1}$；再说明$p=\frac cn$时三角形个数的期望趋于$\frac{c^3}6$。
  - p6 难 ★：冒泡排序每交换一次相邻两数，消掉恰好一个逆序。$1,\dots,n$随机排列（$n!$种等可能），证明逆序个数的期望是$\frac{n(n-1)}4$；$n=10$时是$22.5$。
  - p7 思考 ★（现实）：传说有的卡特别难集。(1) 只有两种卡、出现的概率是$p$和$1-p$时，集齐平均要买$\frac1p+\frac1{1-p}-1$包，证明$p=\frac12$时最少（$p=0.2$时是$5.25$）。(2) 一种卡的概率特别小时，平均包数大约由什么决定？(3) 商家为什么愿意让某几张卡稀少？
  - p8 思考 ★（物理）：平均自由程一节把$\langle|\vb v_1-\vb v_2|^2\rangle$展开成$\langle v_1^2\rangle+\langle v_2^2\rangle-2\langle\vb v_1\cdot\vb v_2\rangle$（题干写出这一步）。(1) 这一步只用了什么？要不要两个分子的速度独立？(2) 那里又说$\langle\vb v_1\cdot\vb v_2\rangle=0$，这一步要用什么假设？（线性性不够：要两个分子的速度独立、平均速度为零，以后见[协方差与相关系数](lesson:math.probability.covariance)。）
- 常见误区候选：「期望可加要求独立」；「$n$个指示函数相加，期望是$n$乘一个概率」（各事件概率不同时要逐个加）。
- 讲解里别说的：p3、p4 的答案和对称性的论证，p6 的逆序。
- 篇幅风险：低。退路：例 2 挪进题目。

### 3.3 `markov-chains` 马尔可夫链

- 这一节要回答的问题（建议）：1913 年，马尔可夫数了普希金《叶甫盖尼·奥涅金》开头两万个字母，记下每个字母是元音还是辅音、后面跟的又是什么。只看前一个字母，能不能说下一个是元音的机会？下下个呢？
- 讲解主线：
  1. 例子先行：两种状态（元音记 1、辅音记 2），下一个是哪一类只看当前一个。
  2. 定义（`def-markov-chain`）：随机变量$X_0,X_1,X_2,\dots$取值在有限集$\{1,\dots,m\}$（状态）里；只要条件的概率大于 0，${P(X_{n+1}=i\mid X_n=j,X_{n-1}=j_{n-1},\dots,X_0=j_0)}={P(X_{n+1}=i\mid X_n=j)}$，并且这个概率和$n$无关，记作$m_{ij}$，就说它们组成一条马尔可夫链（Markov chain），前一个条件叫马尔可夫性（Markov property），$m_{ij}$叫从$j$到$i$的转移概率（transition probability）。为什么这样定义：只记得现在、忘了过去，算得动；和$n$无关是「规则不随时间变」。边界情况：各次独立同分布的序列是马尔可夫链（$m_{ij}$和$j$无关）；下一步要看前两步的，不是，但把相邻两步合成一个状态就是（见第 6 题）。
  3. 转移矩阵（`def-transition-matrix`）：$M=(m_{ij})$，第$j$列是从$j$出发下一步的分布，元素不小于$0$、每列之和是$1$。本站按列写，和[矩阵的幂与线性递推](lesson:math.linear-algebra.matrix-powers)的人口矩阵一致；说一句很多书按行写（行和为$1$，分布写成行向量从左边乘）。
  4. 分布怎样变（`thm-distribution-evolution`）：$\vb p_n$是$X_n$的分布写成的列向量，由[全概率公式](lesson:math.probability.bayes#thm-total-probability)（按$X_n$取哪个值分块，概率是$0$的块照 `bayes:52` 并进别的块），$\vb p_{n+1}=M\vb p_n$，所以$\vb p_n=M^n\vb p_0$。
  5. $n$步转移概率（`def-n-step-transition`、`thm-chapman-kolmogorov`）：${P(X_{k+n}=i\mid X_k=j)}$是$M^n$的$(i,j)$元，和$k$无关。证明思路写$n=2$：按$X_{k+1}$分情况，用全概率公式和马尔可夫性；中间要把「先缩到$\{X_k=j\}$、再缩到$\{X_{k+1}=l\}$」当成一次缩到交集上，引 [全概率公式与贝叶斯公式](lesson:math.probability.bayes) 第 5 题（1）（那里当场证了，TODO.md:201）。一般的$n$见第 5 题。
  6. 旁白：[矩阵与矩阵乘法](lesson:math.linear-algebra.matrices)第 8 题、`matrix-powers` 的城区郊区人口就是一条两状态的链在许多人身上的平均；`matrix-powers` 第 8 题说的那个特征向量，在[平稳分布](lesson:math.probability.stationary-distributions)里叫平稳分布（提前提到，plan.md:2683 要本节说这一句；长期的结论本节不展开）。
- 例题：例 1　元音辅音：设元音后面是元音的概率约$0.13$、辅音后面是元音的约$0.66$（马尔可夫数出的大致比例，拿不准就写「设」，第 8 节），写出$M$，求元音后面隔一个字母又是元音的概率$0.13^2+0.87\times0.66\approx0.591$；对照直接相邻的$0.13$：隔一个以后，前一个字母的影响已经小得多。例 2　共享单车三站：$M=\begin{pmatrix}0.6&0.2&0.3\\0.3&0.7&0.2\\0.1&0.1&0.5\end{pmatrix}$（第$j$列是从站$j$借出的车第二天在各站的比例），一辆车今天在站 1，求明天、后天在各站的概率：$(0.6,0.3,0.1)$、$(0.45,0.41,0.14)$。不求长期比例（留给 `stationary-distributions` 第 3 题）。
- 几何图像：SVG 画例 2 的三站状态图（三个圆、带概率的箭头，自环画成小圈），箭头上的数和$M$的列对得上；图注说「第$j$列是从$j$出发的箭头」。
- 情境候选：马尔可夫 1913（史实见第 8 节）；共享单车；会员等级；输入法联想（$n$元语法）；投篮的「热手」。
- 术语：进表 `markov-chain` 马尔可夫链、`markov-property` 马尔可夫性（共用 `def-markov-chain`）、`transition-probability` 转移概率、`transition-matrix` 转移矩阵（`def-transition-matrix`；简介写「按列」）、`n-step-transition-probability` $n$步转移概率（`def-n-step-transition`）。「状态」是基础词，不起名。`markov-property` 是计划外加的一条（`stationary-distributions`、`random-walks` 的旁白、`poisson-process` 都会用到这个词）。
- 8 道题草案：
  - p1 简单 ★：用 A 牌手机的人下次换机仍买 A 的概率$0.9$，用 B 牌的下次换成 A 的概率$0.2$；现在 A 占$30\%$，下一轮 A 占多少：$0.41$。
  - p2 简单（选择，字母 DE）：哪些能当转移矩阵（按列）——对的两个是列和为 1、元素非负的矩阵（一个$2\times2$、一个$3\times3$）；错的三个：行和为 1、列和不为 1 的；有负元素的；列和为 1 但不是方阵的。
  - p3 中等 ★：一台机器每天要么正常要么故障：今天正常，明天故障的概率$0.1$；今天故障，明天修好的概率$0.6$。今天正常，后天正常的概率：$0.87$。
  - p4 中等 ★：会员等级（普通、银卡、金卡）每年按$M=\begin{pmatrix}0.8&0.2&0.1\\0.15&0.7&0.2\\0.05&0.1&0.7\end{pmatrix}$变；现在是普通会员，两年后是金卡的概率：$0.09$。
  - p5 难：用归纳法证明$n$步转移概率是$M^n$的元，并证明$M^{m+n}$的式子（查普曼-科尔莫戈罗夫方程，Chapman–Kolmogorov equation，只括注）。题干说明可以用 `bayes` 第 5 题（1）。
  - p6 难 ★：「热手」：一个球员下一投命中的概率取决于前两投（四种情形给出四个数）。(1) 说明「每一投中不中」不是马尔可夫链；(2) 把「（上一投，这一投）」当状态，写出$4\times4$的转移矩阵；(3) 求他连中两球后、再投两次都中的概率。（数写稿时定。）
  - p7 思考 ★（历史）：马尔可夫的元音辅音。(1) 字母要是一个个独立地出现，转移矩阵的两列会怎样？(2) 他数出的两列（约$0.13$和$0.66$）差得很远，说明什么？(3) 英文里 q 后面几乎总是 u，这对「只看前一个字母」的模型意味着什么？
  - p8 思考 ★（现实）：手机输入法按前一个字联想下一个字。(1) 这是哪种马尔可夫性的假设？丢掉了什么？(2) 常用汉字取 3000 个，只看前一个字要估多少个转移概率？看前两个字呢？(3) 为什么看得越远、要的文本越多？
- 常见误区候选：「马尔可夫链的下一步和过去无关」（是在已知现在的条件下无关；不知道现在时，$X_{n+1}$和$X_{n-1}$一般不独立）；「转移矩阵每一行之和是 1」（本站按列）。
- 讲解里别说的：例 2 的长期比例（`stationary-distributions` 第 3 题），p6 的四状态矩阵。
- 篇幅风险：中等。退路：例 2 挪进第 4 题、只留一道例题；还超，$n$步的证明思路只写一句「按中间一步分情况」。

### 3.4 `vitali-set` 维塔利集

- 这一节要回答的问题（建议）：一个均匀的转盘，指针停在哪里用$[0,1)$里的数记（转一圈是 1）。停在一段弧上的概率就是弧长，把弧整体转过一个角度，概率不变。能不能给$[0,1)$的**每一个**子集都规定这样的「长度」？
- 讲解主线：
  1. 首尾相接的平移（`def-circular-shift`，只加锚点）：$A\oplus q=\{x+q:x\in A,\ x+q<1\}\cup\{x+q-1:x\in A,\ x+q\ge1\}$（$0\le q<1$），就是把转盘转过$q$圈。$x\mapsto x\oplus q$是$[0,1)$到自己的双射。
  2. 想要的$\ell$：对$[0,1)$的每个子集$A$规定$\ell(A)\ge0$，(i) $\ell([a,b))=b-a$；(ii) $\ell(A\oplus q)=\ell(A)$；(iii) 一列两两不相交的集合，$\ell$可数可加（照 `probability-axioms#def-probability-axioms`）。
  3. 等价类：$x\sim y$当且仅当$x-y\in\Q$，是等价关系（`equivalence-relations` 例 2 证过，回指，不重证），$x$所在的类和$[0,1)$的交是$\{x\oplus q:q\in\Q\cap[0,1)\}$。各类两两不相交（`equivalence-relations#thm-partition`）。
  4. 维塔利集（`def-vitali-set`）：从每个类里各取一个代表元（`equivalence-relations#def-representative`），由选择公理（`axiom-of-choice#def-axiom-of-choice`，写成「选择函数存在」，`#def-choice-function`；从两两不相交的集族里各取一个，照 `axiom-of-choice:40` 策梅洛的说法），组成$V\subseteq[0,1)$，叫维塔利集（Vitali set）。不说成用佐恩引理取（plan.md:2458）。`axiom-of-choice` 例 1 的极大集合限制到$[0,1)$里就是这样的集合（回指 `axiom-of-choice:100`）。
  5. 定理（`thm-vitali-partition`）：把$\Q\cap[0,1)$排成一列$q_1,q_2,\dots$（`countable-subsets:66`、`#thm-rationals-countable`），则各个$V\oplus q_n$两两不相交，并起来是$[0,1)$。证明写完（短）：覆盖——$x$所在类的代表元$v$，$x-v\in\Q\cap(-1,1)$，取$q=x-v$或$x-v+1$；不相交——$v\oplus q_m=w\oplus q_n$推出$v-w\in\Q$，同一类只取了一个，$v=w$，于是$q_m=q_n$。
  6. 定理（`thm-no-length`）：满足 (i)(ii)(iii) 的$\ell$不存在。证明：$1=\ell([0,1))=\sum_n\ell(V\oplus q_n)=\sum_n\ell(V)$，常数项的级数和是$0$或发散（`series#thm-term-test` 的道理），都不是$1$。这兑现 `probability-axioms:43`「这是定理，这里不证，见维塔利集」。
  7. 所以：只能给「好」的那些子集规定概率，它们组成的集族要对补、可数并封闭，见[σ 代数与概率空间](lesson:math.probability.sigma-algebras)（提前提到）。旁白：证明里用了选择公理；不用它就造不出这样的集合，这是集合论的定理，这里不证（索洛维 1970，第 8 节）；测度（measure）只括注。
- 例题：例 1　$[0.3,0.9)\oplus0.5=[0.8,1)\cup[0,0.4)$，长度仍是$0.6$：首尾相接的平移不改变区间的总长。例 2　$V$不含任何区间：区间$[c,c+\delta)$（$\delta>0$）里取$c$和$c+\frac1n$（$n$大到$\frac1n<\delta$，由$\frac1n\to0$，单变量微积分 `limits-at-infinity` 在链上），两数之差是有理数，可$V$里不同的数之差都是无理数。（`countable-subsets` 第 5 题（1）证的是开区间里有有理数，用的是阿基米德性质，不在链上，不引。）
- 几何图像：SVG 把$[0,1)$画成一个圆（转盘），标出一个集合$A$（几段弧）和$A\oplus q$（转过一个角度的同样几段弧）；另画示意的「$V$和它的几个旋转拷贝互不重叠、铺满一圈」（图注写明$V$画不出来，点只是示意）。
- 情境候选：转盘（旋转不变）；勒贝格 1902 年的长度（测度）问题；维塔利 1905；巴拿赫-塔斯基悖论 1924（只在思考题提）。这一节纯数学，主例子用具体的集合，写稿员在汇报里说明（plan.md:301）。
- 术语：进表 `vitali-set` 维塔利集 Vitali set（锚点 `def-vitali-set`；简介写「从$[0,1)$里按『差是有理数』分成的每个等价类各取一个数组成的集合；用选择公理取」）。只加锚点：首尾相接的平移 `def-circular-shift`。逻辑与集合的选择公理、等价类、代表元在链上，只括注英文。
- 记号：$V$、$\ell(A)$、$A\oplus q$（plan.md:2769）。
- 8 道题草案：
  - p1 简单：$A=[0.1,0.4)\cup[0.6,0.65)$，求$A\oplus0.5$和$[0,0.5)$的交的长度：$0.05$。
  - p2 简单（选择，字母 CDE）：对的——$V$里恰好有一个有理数；$V$和$V\oplus\frac12$不相交；$V$里任意两个不同的数之差是无理数。错的——$[0,1)$里具有上一条性质的集合只有$V$一个；$V$里的数都是无理数。（别用「$V$可以取成区间」，例 2 判过。）
  - p3 中等：$A=[0,0.1)$，$q_1,q_2,\dots$是$\Q\cap[0,1)$的一列，$\bigcup_n(A\oplus q_n)$的长度：$1$（是整个$[0,1)$；各个长度之和却发散，说明它们大量重叠）。
  - p4 中等（选择，字母 DE）：下面规定在$[0,1)$的所有子集上的$\ell$，哪些满足 (ii)(iii)——对的：$\ell\equiv0$；$\ell(A)$是$A$的元素个数（无限集记作$+\infty$）。错的：$0\in A$时取$1$、否则取$0$（不满足 (ii)）；$A$不可数时取$1$、否则取$0$（两个不相交的不可数集，不满足 (iii)）；$A$含一个区间时取$1$、否则取$0$。解答说定理的矛盾正是 (i) 加进来才出现。
  - p5 难：设$\ell$只规定在某些子集上，满足 (i)(ii)(iii)，这些子集对首尾相接的平移、可数并封闭。证明：$A\subseteq V$只要在其中，就有$\ell(A)=0$。
  - p6 难：证明$V$不可数（题干链 [不可数集与对角线论证](lesson:math.logic-sets.uncountable-sets) 说$[0,1)$不可数，链 `countable-subsets#thm-union-countable` 说可数个可数集的并可数）。
  - p7 思考 ★（历史）：勒贝格想给实数的每个子集定义长度，维塔利 1905 年说明做不到。(1) 三条要求去掉哪一条，矛盾就没了？各自付出什么代价？(2) 只要求有限可加（不要可数可加），本节的证明还成立吗？（不成立，那一步要可数个相加；在直线上这样的「长度」确实存在，这里不证，第 8 节。）(3) 概率论为什么宁可只给一部分子集规定概率？
  - p8 思考：换成整个实数轴上的长度（普通平移不变、可数可加、$\ell([0,1))=1$），同样矛盾吗？（提示：$V$平移有理数$q\in[-1,1]$得到的集合两两不相交，夹在$[0,1)$和$[-1,2)$之间。）
- 常见误区候选：「维塔利集是一个能写出来的集合」（只能证明存在）；「所以长度这个概念不可靠」（对区间、区间的可数并都没问题，见 `sigma-algebras`）；「$V\oplus q$和$V$里的数一一对应，所以$V\oplus q=V$」。
- 讲解里别说的：p5、p6 的结论，p7 (2) 的有限可加版本。
- 篇幅风险：低。退路：例 2 挪进第 2 题的解答。

### 3.5 `sigma-algebras` σ 代数与概率空间

- 这一节要回答的问题（建议）：掷一颗骰子，裁判只告诉你点数是不是大于 3。哪些事件你能判断它发生没有？要是$\Omega$是$[0,1)$，又是哪些子集能当事件？
- 讲解主线：
  1. 例子先行：只知道「大于 3」与否，能判断的事件是$\varnothing$、$\{1,2,3\}$、$\{4,5,6\}$、$\Omega$：对补、并都封闭。
  2. 定义（`def-sigma-algebra`）：$\Omega$的子集组成的集族$\mathcal F$，满足$\Omega\in\mathcal F$、对补封闭、对可数并（`indexed-families#def-family-union-intersection`）封闭，叫作$\Omega$上的$\sigma$代数（σ-algebra）。为什么这样定义：概率的公理 (3) 要对一列事件的并求概率，这些并得先是事件；`probability-axioms:43` 说的「我们关心的那些子集」就是它。边界情况：$\{\varnothing,\Omega\}$和幂集$\Pow(\Omega)$都是；$\N^+$上「有限集和补集有限的集合」对有限并封闭，对可数并不封闭（偶数集是一列单点的并），不是。说一句$\Pow$（花体）是幂集，和概率$P$不是一回事（plan.md:2133）。
  3. 定理（`thm-sigma-closure`）：$\sigma$代数里有$\varnothing$，对可数交、有限并、有限交、差封闭。证明思路：德摩根律（`indexed-families#thm-de-morgan-families`）；有限的补上无穷个$\varnothing$。这兑现 `random-variables:36`（那里只链 `probability-axioms` 整节，本节给出可链的定理，`random-variables` 不改）。
  4. 生成的$\sigma$代数（`def-generated-sigma-algebra`，只加锚点）：包含集族$\mathcal C$的所有$\sigma$代数的交，是包含$\mathcal C$的最小的$\sigma$代数，记作$\sigma(\mathcal C)$。边界情况：$\Omega$分成有限块时，生成的就是各块的并的全体。
  5. 博雷尔集（`def-borel`，只加锚点）：$\R$上由所有区间$(-\infty,x]$生成的$\sigma$代数里的集合。它含所有区间、单点、$\Q$（可数个单点的并），以及可数个区间的并。说「区间」不说「开集」；要提「开集」就按规矩 C 标 `math.topology.open-set`（plan.md:2710）。旁白：维塔利集不是博雷尔集（上一节的矛盾），博雷尔集上的长度是有的，这里不证。
  6. 概率空间（`def-probability-space`）：$(\Omega,\mathcal F,P)$，$\mathcal F$是$\Omega$上的$\sigma$代数，$P$定义在$\mathcal F$上、满足三条公理。柯尔莫哥洛夫 1933 年这样定下（第 8 节）。随机变量的定义里「$\{X\le x\}$是事件」现在读作「属于$\mathcal F$」（`random-variables#def-random-variable`）。
  7. 定理（`thm-borel-events`）：$X$是随机变量，$B$是博雷尔集，则$\{X\in B\}\in\mathcal F$。证明思路：使$\{X\in S\}\in\mathcal F$的那些$S$组成的集族是$\sigma$代数（原像保持补和并，`image-preimage#thm-preimage-operations`），又含所有$(-\infty,x]$，所以含$\sigma$生成的全部；完整证明见第 5 题。
  8. 定理（`thm-continuous-function-rv`）：$g:\R\to\R$连续，$X$是随机变量，则$g(X)$也是随机变量。证明思路：$\{x:g(x)>y\}$里的每一点附近有一小段也在里面（连续，`math.calculus.continuity`），每一段里又能取端点是有理数的小区间，所以它是可数个区间的并（端点是有理数的区间只有可数个），是博雷尔集；再用上一条。完整证明见第 6 题。这兑现 `random-variables:38`「$g$连续时也是，这里不证」。
- 例题：例 1　$\Omega=\{1,2,\dots,6\}$，$\mathcal C=\{\{1,2\},\{2,3\}\}$：先找最细的几块$\{1\},\{2\},\{3\},\{4,5,6\}$，$\sigma(\mathcal C)$有$2^4=16$个集合。例 2　$X$服从$[0,1)$上的均匀分布，「$X$的十进制展开里没有数字 7」（有两种写法的数，如$0.5000\cdots=0.4999\cdots$，只有可数个、概率是$0$，取哪种写法都一样；`uncountable-sets:40` 提过这种数）是一列事件的交（前$n$位都不是 7，每个是有限个区间的并），是事件；它的概率是$\lim_{n\to\infty}0.9^n=0$，用**概率的连续性**（`distribution-functions#thm-continuity-of-probability`，第二节用到，进表，见第 4.4 节）。
- 几何图像：SVG 画例 1：六个点，$\{1,2\}$、$\{2,3\}$两个圈，最细的四块涂四种深浅，旁边写「16 个集合都由这四块拼成」。
- 情境候选：只知道部分信息（裁判、体检报告只给血型）；柯尔莫哥洛夫 1933 年《概率论的基本概念》；希尔伯特 1900 年第六问题要求把概率论公理化；无穷次抛硬币。纯数学的地方用具体集合。
- 术语：进表 `sigma-algebra` $\sigma$代数 σ-algebra（zh 写成「$\sigma$代数」，和 goal 一致；简介写三条）、`probability-space` 概率空间 probability space。只加锚点：生成的$\sigma$代数 `def-generated-sigma-algebra`、博雷尔集 `def-borel`（只这一节用；拓扑 `heine-borel` 的「海涅-博雷尔」是别的意思，进不进表都不影响）。概率的连续性在这一节第二次用到，进表（第 4.4 节）。
- 记号：$(\Omega,\mathcal F,P)$；$\mathcal F$、$\mathcal C$直接写，不设宏；$\sigma(\mathcal C)$。
- 8 道题草案：
  - p1 简单：$\Omega=\{1,\dots,6\}$，$\mathcal C=\{\{1,2\},\{2,3\},\{5\}\}$，$\sigma(\mathcal C)$有几个集合：$32$（最细的五块$\{1\},\{2\},\{3\},\{5\},\{4,6\}$）。
  - p2 简单（选择，字母 ABC）：$\Omega=\{1,2,3,4\}$，哪些是$\sigma$代数——对的：$\{\varnothing,\Omega\}$；$\{\varnothing,\{1\},\{2,3,4\},\Omega\}$；$\Pow(\Omega)$。错的：$\{\varnothing,\{1\},\{2\},\Omega\}$；$\{\varnothing,\{1,2\},\{3,4\},\{1,3\},\{2,4\},\Omega\}$（$\{1,2\}\cup\{1,3\}$不在里面）。
  - p3 中等 ★：体检报告只告诉你血型（A、B、AB、O）和是不是 Rh 阴性。由这份报告能判断的事件组成的$\sigma$代数有几个集合：$2^8=256$。
  - p4 中等：$X$服从$[0,1)$上的均匀分布，求「$X$的十进制展开里数字 7 出现无穷多次」的概率：$1$（对立事件是「从某一位起再没有 7」，可数个概率为 0 的事件的并）。
  - p5 难：证明定理 7（`thm-borel-events`）：(1) 那些$S$组成的集族是$\sigma$代数；(2) 由$(-\infty,x]$生成的和由所有区间生成的是同一个$\sigma$代数。
  - p6 难：证明定理 8：(1) $g$连续时$\{x:g(x)>y\}$是可数个端点为有理数的开区间的并；(2) 由此$g(X)$是随机变量。
  - p7 思考 ★（历史）：希尔伯特 1900 年要求把概率论公理化，柯尔莫哥洛夫 1933 年用$\sigma$代数做到了。(1) 为什么要求对**可数**并封闭，不要求对任意并封闭？（$[0,1)$上每个单点的概率是$0$，任意并会出什么事？）(2) 为什么不干脆只要求对有限并封闭？
  - p8 思考 ★：无穷次抛硬币。(1) 「从某一次起一直是正面」「正面的频率趋于$\frac12$」能不能由「前$n$次如何」的事件经过可数次运算得到？(2) 为什么说讨论[大数定律](lesson:math.probability.law-of-large-numbers)那样的极限事件，离不开$\sigma$代数？（只问能不能写成事件，不问概率。）
- 常见误区候选：「$\sigma$代数越大越好，干脆取幂集」（$[0,1)$上的均匀分布做不到，上一节）；「对有限并封闭就够了」；「$\Pow(\Omega)$里的$\Pow$就是概率」。
- 讲解里别说的：p3、p4 的答案；p7 的「任意并」那一问的答案。
- 篇幅风险：高（30）。默认写法：定理 7、8 只写证明思路，完整证明在第 5、6 题；生成的$\sigma$代数只写定义和例 1。退路：博雷尔集的旁白删到一句；例 2 挪进第 4 题的题干当已知（「概率是$0$」写在题干，第 4 题照样能做）。

### 3.6 `stationary-distributions` 平稳分布

- 这一节要回答的问题（建议）：搜索引擎怎样判断几十亿个网页哪个更「重要」？1998 年，布林和佩奇设想一个人在网上随便点链接，看他长期停在各个网页上的时间各占多少。这个比例和他从哪个网页出发有关吗？
- 讲解主线：
  1. 定义（`def-stationary-distribution`）：概率向量$\boldsymbol\pi$（分量不小于$0$、和为$1$）满足$M\boldsymbol\pi=\boldsymbol\pi$，叫平稳分布。为什么：开始时是$\boldsymbol\pi$，以后每一步都是它。边界情况：$M=I$（谁也不动）时每个分布都平稳，不唯一。
  2. 存在：$M$有特征值$1$（`matrix-powers` 第 8 题证过，回指）；有限状态的链总有分量不小于$0$的平稳分布，这里不证。求法：解$(M-I)\boldsymbol\pi=\vb 0$、分量和为$1$。
  3. 不一定收敛：$M=\begin{pmatrix}0&1\\1&0\end{pmatrix}$，分布来回跳。正则链（`def-regular-chain`，只加锚点）：某个$M^k$的元素全都大于$0$。
  4. 定理（`thm-regular-convergence`）：正则链的平稳分布唯一，不论$\vb p_0$是什么，$\vb p_n\to\boldsymbol\pi$；即$M^n$的每一列都趋于$\boldsymbol\pi$。证明思路：设$M^k$的元素都不小于$\delta>0$，分量和为$0$的向量$\vb v$经$M^k$一乘，各分量绝对值之和至多变成原来的$(1-m\delta)$倍（正负两部分各有$\delta$以上落在同一处，抵消掉）；$\vb p_n-\boldsymbol\pi$的分量和为$0$，每$k$步至少缩小这么多。完整证明见第 5 题。可对角化的两状态链也可以用 `matrix-powers#thm-dominant` 看（旁白）。
  5. 长期来看，链停在状态$i$的时间比例趋于$\pi_i$（这里不证，只当事实说），这正是网页排名要的数。
  6. 网页排名：网页之间的链接给出$M$；有的网页没有出链、有的几块互不相连，就用「以$0.85$的概率点链接、$0.15$的概率随便跳到任一网页」的$M'$，它的元素全为正，是正则链（第 8 题）。
- 例题：例 1　接[马尔可夫链](lesson:math.probability.markov-chains)例 1 的元音辅音：两状态的平稳分布$\pi_1=\frac{0.66}{0.87+0.66}\approx0.431$，长篇里元音约占$43\%$（马尔可夫数出的元音比例约是这么多，第 8 节）。例 2　三个网页：1 链到 2、3，2 链到 1、3，3 只链到 1，每页按出链等可能地点，$M=\begin{pmatrix}0&\frac12&1\\\frac12&0&0\\\frac12&\frac12&0\end{pmatrix}$，平稳分布$\bigl(\frac49,\frac29,\frac13\bigr)$：网页 1 被两个网页链着、又独得 3 的全部，最重要。（这个$M$本身是正则的，$M^4$的元素全为正，写稿时核。）
- 几何图像：`function-plot` 的 `sequences` 画两状态链从两个不同的起点出发时$\vb p_n$的第一个分量（滑块调两个转移概率），两串点都靠向$\pi_1$那条水平线；图注说$|1-a-b|$越小靠得越快（不给第 5 题的结论）。
- 情境候选：网页排名（布林、佩奇 1998，阻尼$0.85$）；艾伦菲斯特罐模型 1907；骑士在棋盘上乱走；出租车两区。
- 术语：进表 `stationary-distribution` 平稳分布 stationary distribution。只加锚点：正则链 `def-regular-chain`（只这一节用；和微分几何「正则曲面」不是一回事）。「周期」只括注 periodic。
- 8 道题草案：
  - p1 简单 ★：出租车在城区、机场两区接客：在城区的车下一单去机场的概率$0.1$，在机场的车下一单回城区的概率$0.7$。长期来看车在城区的时间比例：$0.875$。
  - p2 简单（选择，字母 AB）：对的——元素全为正的转移矩阵是正则链；正则链的平稳分布唯一。错的——每条链的$\vb p_n$都收敛；平稳分布一定在各状态上都大于$0$（取$M$有一个状态一进去就出不来）；$M^2$有元素为$0$，链就不是正则的。
  - p3 中等 ★：接[马尔可夫链](lesson:math.probability.markov-chains)例 2 的单车三站，长期来看停在站 2 的车占多少（保留三位小数）：$\frac{17}{36}\approx0.472$（平稳分布$\bigl(\frac{13}{36},\frac{17}{36},\frac16\bigr)$）。
  - p4 中等：两状态链的平稳分布是$(0.6,0.4)$，从状态 1 到状态 2 的转移概率是$0.2$，求从状态 2 到状态 1 的：$0.3$（$0.6\times0.2=0.4\times b$）。
  - p5 难：证明定理里的缩小：$M$的元素都不小于$\delta>0$（$m$个状态），分量和为$0$的$\vb v$满足$\sum_i|(M\vb v)_i|\le(1-m\delta)\sum_i|v_i|$；由此证明正则链的$\vb p_n$收敛到唯一的平稳分布。
  - p6 难 ★：细致平衡：(1) 若$\pi_jm_{ij}=\pi_im_{ji}$对所有$i,j$成立，则$\boldsymbol\pi$平稳。(2) 无向图上每一步等可能地走向一个邻点，证明$\pi_i$和点$i$的邻点个数成正比。(3) 国际象棋的马在棋盘上随机地跳，停在角上的长期比例：$\frac2{336}=\frac1{168}$（各格能跳的格数之和是$336$）。
  - p7 思考 ★（历史）：艾伦菲斯特 1907 年的两罐模型：$N$个球分在两罐里，每次随机挑一个球换罐。(1) 写出$N=4$时的转移矩阵，求平稳分布（$\binom4k/16$）。(2) 它为什么不是正则链？$\vb p_n$收敛吗？(3) 这个模型想说明什么：气体会回到开始的不均匀状态吗？要多久？
  - p8 思考 ★（现实）：网页排名的阻尼$0.85$。(1) 不加阻尼时，没有出链的网页、几块互不相连的网页会造成什么问题？(2) 加了以后$M'$为什么一定是正则链？(3) 有人造一大批互相链接的网页抬高排名，阻尼对这种做法有什么限制？
- 常见误区候选：「平稳分布就是$\vb p_n$的极限，总存在、总唯一」；「到了平稳分布，链就停在那里不动了」（分布不变，链照样在跳）；「平稳分布和起点有关」（正则链无关）。
- 讲解里别说的：p6 的细致平衡和「与邻点个数成正比」；p7 的周期性和$\binom4k$。
- 篇幅风险：中等。退路：第 5 步（时间比例）压成一句；例 2 只留矩阵和答案，检查正则的那句删掉。

### 3.7 `exponential-distribution` 指数分布

- 这一节要回答的问题（建议）：碳-14 的半衰期约 5730 年：一堆碳-14 原子，过 5730 年剩一半。挑出其中一个原子，它平均能「活」多少年，是 5730 年吗？已经活了一万年的原子，比刚生成的更快衰变吗？
- 讲解主线：
  1. 例子先行：每个原子在每一小段时间$\Delta t$里衰变的概率都是$\lambda\Delta t$，和它活了多久无关，各段之间独立。$\frac T{\Delta t}$近似服从参数$\lambda\Delta t$的几何分布，$P(T>t)\approx(1-\lambda\Delta t)^{t/\Delta t}\to e^{-\lambda t}$（`special-limits#thm-e-limit`）。旁白：热学[平均自由程](lesson:physics.thermal-physics.mean-free-path)第 6 题用同一个办法得到$e^{-x/\lambda}$，那里的$\lambda$是平均自由程（均值），对应这里的$\frac1\lambda$（plan.md:2678）。
  2. 交代无穷次重复的样本空间（TODO.md:205）：「一直做下去」的样本点是无穷的 0、1 串（排不成一列，规矩 C 标 `math.logic-sets.uncountable-set`），只看前$k$次的事件照 `discrete-distributions` 算概率；这样的概率存在是一条定理，这里不证（旁白链 [σ 代数与概率空间](lesson:math.probability.sigma-algebras)）。「永远不成功」是「前$k$次都失败」这一串事件的交，由**概率的连续性**（`distribution-functions#thm-continuity-of-probability`）概率是$\lim(1-p)^k=0$：迟早会成功（进表，第 4.4 节）。
  3. 定义（`def-exponential-distribution`）：$\lambda>0$，密度在$t\ge0$时$\lambda e^{-\lambda t}$、$t<0$时$0$，叫参数（速率）为$\lambda$的指数分布；分布函数$1-e^{-\lambda t}$（$t\ge0$）。为什么：上面的极限。边界情况：$\lambda$越大衰变越快；密度在$0$处最大。
  4. 定理（`thm-exponential-moments`）：$\E(T)=\frac1\lambda$，$\Var(T)=\frac1{\lambda^2}$。证明：分部积分（`integration-by-parts#thm-parts-definite`），$te^{-\lambda t}\to0$、$t^2e^{-\lambda t}\to0$由洛必达法则（`lhopital#thm-lhopital`）。物理里平均寿命常记作$\tau=\frac1\lambda$（一句）。
  5. 定理（`thm-exponential-memoryless`，无记忆性）：$s,t\ge0$，${P(T>s+t\mid T>s)}=P(T>t)$。证明一行。和 `discrete-distributions#thm-memoryless` 对照；`continuous-distributions` 例 2 已说均匀分布没有（回指）。连续型里只有指数分布有，证明见第 5 题。「无记忆性」的简介怎样改见第 6 节第 3 条。
  6. 半衰期（`def-half-life`，只加锚点）：$P(T\le m)=\frac12$的$m=\frac{\ln2}\lambda\approx\frac{0.693}\lambda$，叫半衰期（half-life）；它比平均寿命$\frac1\lambda$短：少数原子活得特别久，把平均拉长了。旁白：常微分方程[可分离变量的方程](lesson:math.ode.separable)把$y=y_0e^{kx}$减少一半的时间叫半衰期，大量原子剩下的比例正是$e^{-\lambda t}$，两边对得上（不在链上，只当旁白；两节各自起名）。
- 例题：例 1　碳-14：$\lambda=\frac{\ln2}{5730}$每年，平均寿命约$8267$年；一个原子活过一万年的概率约$0.298$；已经活了一万年，再活 5730 年的概率仍是$\frac12$。例 2　某电子元件寿命服从均值$1000$小时的指数分布：用满$2000$小时的概率$e^{-2}\approx0.135$；已经用了$500$小时，再用$1000$小时不坏的概率$e^{-1}\approx0.368$，和新的一样。
- 几何图像：`function-plot` 画密度$\lambda e^{-\lambda t}$和$P(T>t)=e^{-\lambda t}$（滑块$\lambda$），各画一条竖线标出均值$\frac1\lambda$和半衰期$\frac{\ln2}\lambda$（用 `0*sqrt(...)` 的写法画竖线，或在图注里写数）。
- 情境候选：碳-14 测年（半衰期 5730 年）；碘-131（约 8 天）；元件寿命与「浴缸曲线」；缪子的衰变（狭义相对论 `time-dilation` 例 1，平均寿命$2.2\,\mu\mathrm s$）；大气里分子的高度（`equipartition` 第 8 题，只当旁白，别再问平均势能）。
- 术语：进表 `exponential-distribution` 指数分布 exponential distribution（简介写密度和「速率$\lambda>0$」）；`continuity-of-probability`（第 4.4 节）。只加锚点：半衰期 `def-half-life`。「中位数」是中学统计的词，只括注 median。
- 记号：速率$\lambda$（plan.md:2769）；寿命$T$；不写$E(\lambda)$（plan.md:2767），写「参数为$\lambda$的指数分布」。
- 8 道题草案：
  - p1 简单 ★：某型号 LED 灯的寿命服从均值$20000$小时的指数分布，用满$30000$小时的概率（保留三位小数）：$e^{-1.5}\approx0.223$。
  - p2 简单（选择，字母 ABD）：对的——$\E(T)=\frac1\lambda$；${P(T>s+t\mid T>s)}=P(T>t)$；密度在$t=0$处最大。错的——半衰期比平均寿命长；$\Var(T)=\frac1\lambda$。
  - p3 中等 ★：碘-131 的半衰期约 8 天，一个原子在第 10 天到第 20 天之间衰变的概率（保留三位小数）：$2^{-10/8}-2^{-20/8}\approx0.244$。
  - p4 中等：$T$服从指数分布，半衰期（中位数）是$2$，求$P(T>3)$（保留三位小数）：$2^{-1.5}\approx0.354$。
  - p5 难：证明：取非负值的连续型随机变量$T$（$P(T>t)>0$对每个$t$成立）有无记忆性，则$T$服从指数分布。（$G(t)=P(T>t)$满足$G(s+t)=G(s)G(t)$，先对有理数、再用单调。）
  - p6 难：证明$\E(T^n)=\frac{n!}{\lambda^n}$（归纳、分部积分），和数学分析 `gamma-function:22` 的$\int_0^\infty t^ne^{-t}\dd t=n!$对照（题干链过去）。
  - p7 思考 ★（现实）：厂家说某灯泡「平均寿命 1000 小时」。(1) 要是寿命服从指数分布，旧灯泡和新灯泡一样好吗？(2) 实际的元件故障率常是「浴缸」形：刚出厂多坏、中间少坏、老了又多坏。哪一段像指数分布？(3) 人的寿命是不是指数分布？为什么放射性原子是？
  - p8 思考 ★（物理）：缪子在离地面$15\,\mathrm{km}$处产生，以$0.998c$竖直向下飞，静止时平均寿命$2.2\,\mu\mathrm s$，地面参考系里平均寿命约是它的$15.8$倍（题干写出这些数，`time-dilation` 不在链上）。(1) 按指数分布，能飞到地面的缪子约占多少？（约$0.237$。）(2) 不计时间延缓呢？（约$10^{-10}$。）(3) 那一节只比较「平均飞行距离约$10\,\mathrm{km}$」，为什么还会有约四分之一飞到地面？
- 常见误区候选：「半衰期就是平均寿命」；「指数分布的取值最可能在均值附近」（密度在$0$处最大）；「没有记忆，说明每个原子迟早一起衰变」。
- 讲解里别说的：p5 的唯一性证明，p6 的$n!$，p8 的比例。
- 篇幅风险：中等。退路：例 2 挪进第 2 题的解答；无穷次重复的交代压到三句（第 2 步）；平均自由程的旁白删。

### 3.8 `functions-of-random-variables` 随机变量的函数的分布

- 这一节要回答的问题（建议）：计算机的随机数函数只给$[0,1)$上均匀分布的数。可游戏要模拟灯泡的寿命，仿真要模拟测量误差……怎样由均匀的随机数造出指定分布的随机数？
- 讲解主线：
  1. 分布函数法：$F_Y(y)=P\bigl(g(X)\le y\bigr)=P\bigl(X\in\{x:g(x)\le y\}\bigr)$，再求导得密度。例：$X$服从$[-1,1]$上的均匀分布，$Y=X^2$：$F_Y(y)=\sqrt y$（$0\le y\le1$），密度$\frac1{2\sqrt y}$，在$0$附近无界。这时 `continuous-distributions:27` 的约定（除有限个点外连续、在这些点处左右极限存在）不成立：说明反常积分照样收敛，`continuous-distributions#thm-density` 的 (1)(3) 分段取极限照样成立，(2)（每一点概率为$0$）由$F_Y$连续照样成立（兑现 TODO.md:203）。
  2. 定理（`thm-monotone-transform`）：$X$的密度$f_X$在区间$I$外为$0$，$g$在$I$上可导、$g'$不为$0$（严格单调），$h$是它的反函数，则$Y=g(X)$的密度在$g(I)$上是$f_X\bigl(h(y)\bigr)|h'(y)|$、别处为$0$。证明思路：$g$递增时$F_Y(y)=F_X\bigl(h(y)\bigr)$，链式法则；递减时多一个负号，所以取绝对值。特例：$aX+b$（$a\ne0$）的密度$\frac1{|a|}f_X\bigl(\frac{y-b}a\bigr)$。
  3. 定理（`thm-inverse-transform`，逆变换法）：$F$连续、在$\{0<F<1\}$上严格递增，$U$服从$(0,1)$上的均匀分布，则$F^{-1}(U)$的分布函数是$F$。证明一行：$P(F^{-1}(U)\le x)=P(U\le F(x))=F(x)$。说一句：这对这样的$F$证明了 [分布函数](lesson:math.probability.distribution-functions) 那条不证的定理「满足四条的都是分布函数」，一般的$F$见第 7 题。写稿时先链整节；收尾给那一段加锚点 `thm-cdf-converse` 以后，这里和第 7 题的链接改成带锚点的（第 5 节第 3 条）。
  4. 旁白：$\E\bigl(g(X)\bigr)$可以先求$Y$的密度再积分，也可以直接用$\int g(x)f_X(x)\,\dd x$（`continuous-distributions:58`，只叙述过）；$g$单调时两者一样，换元（`substitution#thm-substitution-definite`）就看出来，证明见第 6 题。不另立期望的定义（TODO.md:202）。
- 例题：例 1　灯塔：灯塔离笔直的海岸$1$千米，灯随机地转到一个方向，光照在海岸上；角$\Theta$服从$\bigl(-\frac\pi2,\frac\pi2\bigr)$上的均匀分布，光点的位置$X=\tan\Theta$，由定理 2 得密度$\frac1{\pi(1+x^2)}$，正是 `continuous-distributions` 第 6 题那个没有期望的密度（回指；柯西分布只括注 Cauchy distribution，不起名，plan.md:2761）。例 2　模拟等车：要造均值$10$分钟的指数分布随机数，$F(x)=1-e^{-x/10}$，$X=-10\ln(1-U)$；$U=0.5$时约$6.93$分钟。（指数分布当场写分布函数，不引 `exponential-distribution` 的结论，那一节和本节同一波。）
- 几何图像：`function-plot` 画$F(x)=1-e^{-x/10}$和它的反函数（关于$y=x$对称的两条线），图注说「在纵轴上均匀地取$u$，从$F$的图像横着找到$x$」；或者 SVG 画灯塔、海岸和角$\theta$。二选一，写稿时定。
- 情境候选：随机数生成（逆变换法；冯·诺伊曼等人 1940 年代的蒙特卡洛，史实只泛说）；灯塔；本福特定律（纽科姆 1881、本福特 1938，第 8 节）；零件的半径和面积。
- 术语：不进表。只加锚点：两条定理。「分布函数法」「逆变换法」不起名（逆变换法写在定理名里括注 inverse transform sampling）。
- 8 道题草案：
  - p1 简单：$X$的密度在$[0,1]$上是$2x$、别处是$0$，$Y=1-X$，求$Y$的密度在$y=0.3$处的值：$1.4$。
  - p2 简单（选择，字母 AC）：$X$服从$[0,1)$上的均匀分布，下面哪些也服从$[0,1)$上的均匀分布——对的：$1-X$（端点差一个概率为$0$的点，题干说明不计）；$X\oplus0.37$（加$0.37$后超过$1$的减$1$）。错的：$X^2$；$2X$；$\sqrt X$。
  - p3 中等 ★：零件的半径$R$（厘米）服从$[1,2]$上的均匀分布，截面积$S=\pi R^2$。依次求$P(S>2\pi)$和$S$的密度在$s=3\pi$处的值（保留三位小数）：$(0.586,\ 0.092)$。
  - p4 中等 ★：用均匀随机数$U$造密度在$[0,1]$上为$2(1-x)$的随机数：写出$X=1-\sqrt{1-U}$，$U=0.64$时$X$是多少：$0.4$。
  - p5 难：(1) $g$严格递减时证明定理 2；(2) 设$X$的密度$f$处处连续，证明$X^2$的密度是$\frac{f(\sqrt y)+f(-\sqrt y)}{2\sqrt y}$（$y>0$）。
  - p6 难：$g$在$I$上可导、严格单调、$g'$连续，证明$\int y\,f_Y(y)\,\dd y=\int g(x)f_X(x)\,\dd x$（一边收敛另一边也收敛）。
  - p7 思考 ★（现实）：计算机怎样模拟一颗骰子（$\lceil6U\rceil$）？(1) 分布函数有跳跃、有水平段时$F^{-1}$没有定义，怎样改（取$\min\{x:F(x)\ge u\}$）？(2) 说明改过的办法对任何满足四条的$F$都造得出以它为分布函数的随机变量，这就证明了 [分布函数](lesson:math.probability.distribution-functions) 那条不证的定理（只要思路；链接收尾时改成带锚点的）。
  - p8 思考 ★（现实）：本福特定律：许多跨好几个数量级的数据（人口、账目），首位数字是 1 的约占$30\%$。(1) 设$\lg X$的小数部分服从$[0,1)$上的均匀分布，证明首位是$d$的概率是$\lg\bigl(1+\frac1d\bigr)$（$d=1$时约$0.301$）。(2) 为什么只分布在一两个数量级里的数据（身高）不服从它？(3) 审计为什么拿它查假账？
- 常见误区候选：「$Y=g(X)$的密度就是$f_X\bigl(g^{-1}(y)\bigr)$」（漏了$|h'(y)|$：$Y=2X$的密度高只有一半）；「密度总是有界的」（$X^2$的例子）。（「$\E\bigl(g(X)\bigr)=g\bigl(\E(X)\bigr)$」`expectation` 已经驳过，不重复。）
- 讲解里别说的：p5 (2) 的两支式子，p6，p7 的广义反函数。
- 篇幅风险：中等偏高。默认写法：第 4 步只写两句旁白、证明在第 6 题。退路：$aX+b$的特例并进定理后面一句；例 2 挪进第 4 题的解答。

### 3.9 `inequalities` 马尔可夫不等式与切比雪夫不等式

- 这一节要回答的问题（建议）：只知道某城市家庭年收入的平均数是$10$万元，不知道分布，能不能说年收入不少于$50$万元的家庭至多占多少？再知道标准差呢？
- 讲解主线：
  1. 定理（`thm-markov-inequality`，马尔可夫不等式）：$X\ge0$、有期望，$a>0$，则$P(X\ge a)\le\frac{\E(X)}a$。证明：$a\mathbf 1_{\{X\ge a\}}\le X$，离散型用 `expectation#thm-expectation-rules` (2)(3)，连续型把积分分成$x<a$、$x\ge a$两段（写两行）。为什么：期望是$10$万，大于等于$50$万的人太多，平均就压不住。边界情况：$X$只取$0$和$a$时取等号；$X$能取负值时不成立（$X$取$-1$、$1$）。
  2. 定理（`thm-chebyshev-inequality`，切比雪夫不等式）：$X$有方差，$\mu=\E(X)$，$\varepsilon>0$，则$P(|X-\mu|\ge\varepsilon)\le\frac{\Var(X)}{\varepsilon^2}$；即离期望$k$个标准差以外的概率至多$\frac1{k^2}$。证明：对$(X-\mu)^2$用马尔可夫不等式（$(X-\mu)^2$的期望就是方差，离散型、连续型都有）。边界情况：$k\le1$时不说什么。
  3. 有多准：兑现 `variance` 例 2（「这样的偏离有多大可能，见……」，TODO.md:206）：抛$100$次均匀硬币，离$50$次差$10$次以上的概率，切比雪夫说至多$\frac14$，实际约$0.057$。界很松，但不用知道分布。
  4. 旁白：数学分析[魏尔斯特拉斯逼近定理](lesson:math.analysis.weierstrass-approximation)证明里估计远处的权重，用的正是切比雪夫不等式（那一节第 8 题第 3 级提示已说出名字；不在链上，只当旁白，plan.md:2683）。
- 例题：例 1　开头的收入：$P(X\ge50)\le\frac{10}{50}=0.2$；再知道标准差是$12$万元，$P(X\ge50)\le P(|X-10|\ge40)\le\frac{144}{1600}=0.09$。例 2　抛 100 次硬币（上面第 3 步，写成例题；精确值约$0.057$由二项分布直接加出来，交代是用计算机加的）。
- 几何图像：`function-plot` 画$y=\frac xa$（$x\ge0$）和阶梯$y=\mathbf 1_{\{x\ge a\}}$（滑块$a$），图注说直线总不低于阶梯，两边对$X$求期望就是马尔可夫不等式；或者再画抛物线$\frac{(x-\mu)^2}{\varepsilon^2}$。
- 情境候选：收入分布；网站访问量；快递时效；比奈梅 1853、切比雪夫 1867（第 8 节）；伯恩斯坦多项式。
- 术语：进表 `markov-inequality` 马尔可夫不等式 Markov's inequality、`chebyshev-inequality` 切比雪夫不等式 Chebyshev's inequality（简介都带条件：非负、有期望；有方差）。`variance:123` 的链接只当节名，不补标。
- 8 道题草案：
  - p1 简单 ★：某网站每天的访问量平均$2$万次，某天不少于$6$万次的概率至多多少：$\frac13$。
  - p2 简单（选择，字母 AC）：对的——$X\ge0$、$\E(X)=2$时$P(X\ge8)\le\frac14$；$X$有方差时离期望$3$个标准差以外的概率至多$\frac19$。错的——对任何有期望的$X$，$P(X\ge a)\le\frac{\E(X)}a$；切比雪夫不等式给出的就是$P(|X-\mu|\ge\varepsilon)$的值；$P(|X-\mu|\ge\frac12\sigma)\le4$说明了一些事。
  - p3 中等 ★：快递平均$48$小时送到，标准差$6$小时。不知道分布，至少多大比例在$33$到$63$小时之间送到：$1-\frac1{2.5^2}=0.84$。
  - p4 中等：$X\ge0$，$\E(X)=5$，$\Var(X)=4$。分别用马尔可夫不等式和切比雪夫不等式给出$P(X\ge13)$的上界：$\bigl(\frac5{13},\ \frac1{16}\bigr)$；解答说后者用了更多的信息。
  - p5 难：(1) 对$k>1$，构造一个$X$使$P(|X-\mu|\ge k\sigma)=\frac1{k^2}$（取三个值）；(2) 证明连续型随机变量取不到等号。
  - p6 难：单边的不等式：$X$有方差$\sigma^2$，$t>0$，证明$P(X\ge\mu+t)\le\frac{\sigma^2}{\sigma^2+t^2}$（对$(X-\mu+s)^2$用马尔可夫不等式，再选$s$）。和切比雪夫比，哪个好？
  - p7 思考 ★（历史）：这个不等式比奈梅 1853 年先得到，切比雪夫 1867 年独立地用来证大数定律，所以也叫比奈梅-切比雪夫不等式。(1) 为什么不知道分布还能说话？(2) 什么样的分布会接近它的界？（第 5 题的三点分布。）(3) 工厂说「产品都在均值$\pm3\sigma$以内」，只凭切比雪夫能保证多少？（至少$\frac89$；分布是钟形时实际多得多，提示里只这样说，不链同一波的 `normal-distribution`。）
  - p8 思考 ★（现实）：收入。(1) 马尔可夫不等式说收入不少于平均数$k$倍的家庭至多占$\frac1k$。能不能有一半的家庭收入不少于平均数的$2$倍？（能，只取$0$和$2\mu$。）(2) 现实的收入里，平均数和中位数谁大？为什么新闻里「人均收入」常让人觉得「被平均」？
- 常见误区候选：「切比雪夫不等式算出的就是概率」；「马尔可夫不等式对能取负值的$X$也成立」。
- 讲解里别说的：p5 的取等条件，p6 的单边式。
- 篇幅风险：低。退路：旁白删。

### 3.10 `joint-distributions` 联合分布与边缘分布

- 这一节要回答的问题（建议）：1777 年，布丰问：把一根长$l$的针随便扔到画着平行线（间距$d\ge l$）的地板上，针压到线的概率是多少？针落在哪里、转成什么角度，两个数一起随机，怎样描述？
- 讲解主线：
  1. 联合分布列（`def-joint-pmf`）：离散型$X$、$Y$，$p_{jk}=P(X=x_j,\ Y=y_k)$（逗号读作「且」，即${P(\{X=x_j\}\cap\{Y=y_k\})}$；`linearity-of-expectation` 也这样简写），写成表。为什么：两个随机变量合在一起的概率，单看各自的分布列知道不全。
  2. 联合概率密度（`def-joint-density`）：不取负值的$f(x,y)$，使$(X,Y)$落在每个矩形$(a,b]\times(c,d]$里的概率等于$f$在上面的二重积分；对平面上由连续曲线围成的区域$D$，$P\bigl((X,Y)\in D\bigr)=\iint_Df\,\dd A$（这里不证）。密度的约定照 `continuous-distributions:27` 写成二维的：除有限条连续曲线外连续，在有界区域上有界（`double-integrals#thm-fubini`、`#thm-general-region` 只对连续函数写，分块算照样成立，说一句）。区域伸到无穷远时用越来越大的矩形逼近（照批次 7 的先例，列 `double-integrals` 就够）。
  3. 边缘分布（`def-marginal`）：$P(X=x_j)=\sum_kp_{jk}$；$f_X(x)=\int_{-\infty}^{+\infty}f(x,y)\,\dd y$。为什么叫边缘：表的行和写在表边上。边界情况：由边缘分布定不出联合分布（第 8 题）。
  4. 随机变量的独立（`def-independent-rv`）：对任意两个区间$S$、$T$（可以无界），事件$\{X\in S\}$与$\{Y\in T\}$相互独立（`independence#def-independent`），就说$X$、$Y$相互独立；$n$个的同样，用 `independence#def-mutually-independent`。和 `independence#def-independent-repetition`「独立地重复」一致。定理（`thm-independence-criteria`）：离散型独立当且仅当$p_{jk}=P(X=x_j)P(Y=y_k)$对所有$j,k$成立；有联合密度时，$f(x,y)=f_X(x)f_Y(y)$（除去面积为零的地方）就独立，独立时$f_X(x)f_Y(y)$就是一个联合密度。证明思路：离散型由区间的概率是单点之和；连续型由矩形上的积分拆成两个积分之积。
  5. 区域上的均匀分布：密度是$\frac1{\text{面积}}$。
- 例题：例 1　性别与色盲：设男女各半，男性色盲率$8\%$、女性$0.5\%$（大致比例，第 8 节），写出$2\times2$的联合分布列和边缘分布（色盲约$4.25\%$），判断不独立。例 2　布丰投针：针的中点到最近一条线的距离$X$服从$\bigl[0,\frac d2\bigr]$上的均匀分布，针和线的夹角$\Theta$服从$\bigl[0,\frac\pi2\bigr]$上的均匀分布，两者独立；压线就是$X\le\frac l2\sin\Theta$，概率$\frac{2l}{\pi d}$。
- 几何图像：SVG 两幅：左边地板上的平行线和几根针，标出$X$、$\Theta$；右边$\theta$-$x$矩形里$x\le\frac l2\sin\theta$那块涂色。
- 情境候选：布丰 1777（第 8 节）；色盲的交叉表；约见问题；飞镖落点；拉扎里尼 1901。
- 术语：进表 `joint-distribution` 联合分布 joint distribution、`joint-probability-mass-function` 联合分布列 joint probability mass function、`joint-density` 联合概率密度 joint probability density（别名联合密度）、`marginal-distribution` 边缘分布 marginal distribution（边缘分布列、边缘密度按它标）、`independent-random-variables` 随机变量的独立性 independence of random variables（正文说随机变量「相互独立」「独立」时标它，说事件时仍标 `independent-events`，第 4.4 节）。
- 8 道题草案：
  - p1 简单：联合分布列$P(X=0,Y=0)=0.12$、$P(X=0,Y=1)=0.18$、$P(X=1,Y=0)=0.28$、$P(X=1,Y=1)=0.42$，依次求$P(X=1)$、$P(Y=1)$：$(0.7,\ 0.6)$（另问独立吗，放解答：独立）。写稿时核数别撞（$0.6$是 `independence` 第 1 题的答案，题型不同不算撞，plan.md:231）。
  - p2 简单（选择，字母 AD）：哪些联合分布列里$X$、$Y$独立（给五张$2\times2$的表，两张是边缘之积）。
  - p3 中等 ★：两人约好$7$点到$8$点之间各自随机到（独立、均匀），先到的等$20$分钟就走，求两人见到面的概率：$\frac59$。
  - p4 中等：$(X,Y)$在$[0,1]^2$上的联合密度是$c(x+y)$、别处为$0$，依次求$c$和$P(X+Y\le1)$：$\bigl(1,\ \frac13\bigr)$。
  - p5 难：(1) 联合密度在矩形$[a,b]\times[c,d]$上能写成$g(x)h(y)$、别处为$0$，证明$X$、$Y$独立；(2) 在三角形$0\le y\le x\le1$上密度是常数$2$，也是$g(x)h(y)$的样子，可$X$、$Y$不独立，第 (1) 问哪一步用不上？
  - p6 难 ★：飞镖均匀地落在半径为$1$的圆靶上。(1) 落点的横坐标$X$的密度是$\frac2\pi\sqrt{1-x^2}$；$X$、$Y$独立吗？(2) 落点到圆心的距离$R$和方位角$\Theta$：用扇形环的面积说明$P(R\le r,\ \Theta\le\theta)=r^2\cdot\frac\theta{2\pi}$，所以$R$、$\Theta$独立。
  - p7 思考 ★（历史）：1901 年拉扎里尼说他扔了 3408 次针（$l=2.5$、$d=3$），压线 1808 次，由此算出$\pi\approx3.1415929$。(1) 照例 2 由这两个数算$\pi$。(2) $\frac{355}{113}=3.1415929\dots$，这个结果为什么可疑？（停在哪一次、扔几根是挑过的。）(3) 照[方差与标准差](lesson:math.probability.variance)，扔$3408$次时压线次数的标准差约多少，这样准的结果概率大吗？（史实细节见第 8 节，拿不准就改成「有人报告」。）
  - p8 思考 ★（现实）：两个随机挑的成年人的身高，和一对同卵双胞胎的身高，边缘分布可以一样。(1) 联合分布有什么不同？(2) 边缘分布丢掉了什么信息？(3) 什么时候由边缘分布能写出联合分布？
- 常见误区候选：「知道两个边缘分布就知道联合分布」；「$P(X=x,Y=y)$总是两个概率相乘」；「联合密度$f(x,y)$是$(X,Y)=(x,y)$的概率」。
- 讲解里别说的：p5 (2) 的反例；p6 的极坐标独立。
- 篇幅风险：偏高（29）。退路：$n$个随机变量的独立压成一句；例 1 的表只写一张、说明写短；再超，第 5 步并进例 2。

### 3.11 `normal-distribution` 正态分布

- 这一节要回答的问题（建议）：一家工厂车的螺栓直径平均$10.00\,\mathrm{mm}$，标准差$0.02\,\mathrm{mm}$；图纸要求$10.00\pm0.05\,\mathrm{mm}$。一万个螺栓里大约有几个不合格？
- 讲解主线：
  1. 定义（`def-normal-distribution`）：密度$\frac1{\sqrt{2\pi}\,\sigma}e^{-(x-\mu)^2/(2\sigma^2)}$（$\sigma>0$），叫正态分布（也叫高斯分布），记作$X\sim N(\mu,\sigma^2)$（「我替你定的」：$N(\mu,\sigma^2)$照课本写，不像$E(\lambda)$、$U(a,b)$那样有歧义）。总积分是$1$：由高斯积分（`polar-double-integrals#thm-gaussian`），换元那一步就是 `polar-double-integrals` 第 7 题（回指，不重算）。为什么叫这个名字、为什么常见：棣莫弗 1733 年用它近似二项分布，高斯 1809 年用它描述测量误差（第 8 节）；为什么那么多量近似正态，留给[中心极限定理](lesson:math.probability.central-limit-theorem)（提前提到，不说结论）。边界情况：密度关于$\mu$对称，$\sigma$越大越矮越宽。
  2. 定理（`thm-normal-moments`）：$\E(X)=\mu$，$\Var(X)=\sigma^2$。证明思路：先标准化到$\mu=0$、$\sigma=1$；期望由对称（积分绝对收敛）；$\int x^2e^{-x^2/2}\dd x$分部积分（`integration-by-parts#thm-parts-definite`，取$u=x$、$\dd v=xe^{-x^2/2}\dd x$），化成$\int e^{-x^2/2}\dd x=\sqrt{2\pi}$。参数正好是期望和标准差。
  3. 标准正态分布（`def-standard-normal`）：$N(0,1)$，密度$\varphi$，分布函数$\Phi$。定理（`thm-standardize-normal`）：$X\sim N(\mu,\sigma^2)$，则它的标准化（`variance#def-standardization`，进表，第 4.4 节）$Z=\frac{X-\mu}\sigma\sim N(0,1)$。证明：$F_Z(z)=F_X(\mu+\sigma z)$，求导用链式法则和 `continuous-distributions#thm-density` (4)。所以$P(a<X\le b)=\Phi\bigl(\frac{b-\mu}\sigma\bigr)-\Phi\bigl(\frac{a-\mu}\sigma\bigr)$。
  4. $\Phi$写不成初等函数，查表；$\Phi(-z)=1-\Phi(z)$（对称）。定理（`thm-three-sigma`，只加锚点，「3σ 原则」括注）：$P(|Z|\le1)\approx0.683$，$P(|Z|\le2)\approx0.954$，$P(|Z|\le3)\approx0.997$。
- 例题：例 1　开头的螺栓：$\pm0.05$是$\pm2.5\sigma$，不合格的概率$2\bigl(1-\Phi(2.5)\bigr)\approx0.0124$，一万个里约$124$个（给$\Phi(2.5)\approx0.9938$）。例 2　新生儿体重：设服从$N(3.3,\ 0.5^2)$（千克，大致数，第 8 节），低于$2.5$千克的约$\Phi(-1.6)\approx0.055$（给$\Phi(1.6)\approx0.9452$）。
- 几何图像：`function-plot` 画正态密度（滑块$\mu$、$\sigma$），再画标准正态的密度作对照；图注说面积总是$1$、宽度和$\sigma$成正比。
- 情境候选：零件公差（质量检验）；新生儿体重；智商（均值 100、标准差 15 的量表）；袋装大米；门框高度；六西格玛（摩托罗拉的约定，第 8 节）；高斯 1809、棣莫弗 1733。
- 术语：进表 `normal-distribution` 正态分布 normal distribution（别名高斯分布；中学基础词，别的领域借用不补标，plan.md:2762）、`standard-normal-distribution` 标准正态分布 standard normal distribution、`standardization` 标准化（定义在 `variance`，第 4.4 节）。只加锚点：`thm-three-sigma`。
- 记号：$N(\mu,\sigma^2)$、$\varphi$、$\Phi$（plan.md:2768 留给这一批）。$\Phi$也是物理里的磁通、引力势，物理那边节首说明（plan.md:2706）。
- 8 道题草案：
  - p1 简单 ★：某智商量表的得分服从$N(100,15^2)$，得分高于$130$的约占多少（给$\Phi(2)=0.9772$，保留三位小数）：$0.023$。
  - p2 简单（选择，字母 CDE）：对的——密度关于$\mu$对称；密度的最大值是$\frac1{\sqrt{2\pi}\,\sigma}$；$\sigma$越大，密度的图像越矮越宽。错的——$P(X=\mu)>0$；$P(\mu-\sigma<X<\mu+\sigma)$随$\sigma$增大而增大。
  - p3 中等 ★：袋装大米标称$10\,\mathrm{kg}$，实际重量服从$N(10.05,\ 0.04^2)$，不足$10\,\mathrm{kg}$的比例（给$\Phi(1.25)=0.8944$，保留三位小数）：$0.106$。
  - p4 中等 ★：成年男子身高设服从$N(170,6^2)$（厘米），门框至少多高才能让$99\%$的人不用低头（给$\Phi(2.326)=0.99$，保留一位小数）：$184.0$。
  - p5 难：(1) $X\sim N(\mu,\sigma^2)$，$a\ne0$，证明$aX+b\sim N(a\mu+b,\ a^2\sigma^2)$（含$a<0$）；(2) 证明$\E(|X-\mu|)=\sigma\sqrt{\frac2\pi}$，并和标准差比较（`variance` 误区 3 说过$\E(|X-\mu|)\le\sigma$）。
  - p6 难：证明$z>0$时$\bigl(\frac1z-\frac1{z^3}\bigr)\varphi(z)\le1-\Phi(z)\le\frac{\varphi(z)}z$（分部积分），$z=3$时三者约$0.00131$、$0.00135$、$0.00148$；$z$越大越准。
  - p7 思考 ★（历史）：高斯 1809 年设「测量许多次，算术平均是最可能的真值」，由此推出误差的密度只能是正态的（只要结论，不要推导）。(1) 这个假设合理吗？(2) 正态分布能取负值，身高、体重却不能，用它描述身高有没有问题？（$N(170,6^2)$取负值的概率小到可以不管。）
  - p8 思考 ★（现实）：「六西格玛」质量管理要求规格界限离均值$6\sigma$，却按「均值可能偏$1.5\sigma$」算出百万个里约$3.4$个次品。(1) 偏了$1.5\sigma$以后，离近的那一边是几个$\sigma$？用$1-\Phi(4.5)\approx3.4\times10^{-6}$核对。(2) 不偏时两边合起来是多少（约$2\times10^{-9}$）？(3) 为什么要先假定会偏？
- 常见误区候选：「正态分布的取值一定落在$\mu\pm3\sigma$以内」；「$\sigma$越大峰越高」；「所有自然现象都是正态分布」（收入、地震震级的能量都不是）。
- 讲解里别说的：p5 的$\sqrt{2/\pi}$，p6 的上下界，p8 的数。
- 篇幅风险：中等。退路：棣莫弗、高斯的旁白合成一句；例 2 挪进第 3 题的解答。

### 3.12 `poisson-distribution` 泊松分布

- 这一节要回答的问题（建议）：1898 年，博特基维茨整理了普鲁士军队 10 个骑兵军团 20 年里每个军团每年被马踢死的人数：200 个「军团年」里，死 0 人的 109 个、1 人的 65 个、2 人的 22 个、3 人的 3 个、4 人的 1 个。这么罕见、没有规律的事，为什么能被一个简单的公式算得这么准？
- 讲解主线：
  1. 例子先行：一个军团一年里士兵很多、每人被踢死的机会极小，死亡人数近似$B(n,p)$，$n$很大、$p$很小、$np$适中。
  2. 定理（`thm-poisson-limit`，泊松定理，只加锚点）：$n\to\infty$、$p=\frac\lambda n$时，$\binom nkp^k(1-p)^{n-k}\to e^{-\lambda}\frac{\lambda^k}{k!}$。证明思路：拆成$\frac{n(n-1)\cdots(n-k+1)}{n^k}\cdot\frac{\lambda^k}{k!}\cdot\bigl(1-\frac\lambda n\bigr)^n\cdot\bigl(1-\frac\lambda n\bigr)^{-k}$，第一、四个因子趋于$1$，第三个趋于$e^{-\lambda}$（`special-limits#thm-e-limit`）。$np_n\to\lambda$的一般情形见第 6 题。
  3. 定义（`def-poisson-distribution`）：$P(X=k)=e^{-\lambda}\frac{\lambda^k}{k!}$（$k=0,1,2,\dots$，$\lambda>0$），叫参数为$\lambda$的泊松分布。和为$1$：$e^\lambda=\sum_k\frac{\lambda^k}{k!}$（`taylor-series#thm-exp-sin-cos-series`）。写「参数为$\lambda$的泊松分布」，不写$P(\lambda)$（$P$只表示概率，plan.md:2764）。
  4. 定理（`thm-poisson-moments`）：$\E(X)=\Var(X)=\lambda$。证明：$\E(X)$、$\E\bigl(X(X-1)\bigr)=\lambda^2$由级数提出$\lambda$、$\lambda^2$（照 `variance#thm-binomial-variance` 先求$\E\bigl(X(X-1)\bigr)$的办法）。
  5. 什么时候用：很多个独立、各自很少发生的机会合起来的次数（错字、放射性衰变的计数、事故）。
- 例题：例 1　马踢：$\lambda=\frac{122}{200}=0.61$，照泊松分布 200 个军团年里预期依次约$108.7$、$66.3$、$20.2$、$4.1$、$0.6$个，和实际的 109、65、22、3、1 很接近（真实数据，第 8 节）。例 2　彩票头奖：双色球头奖的概率是$\frac1{17721088}$（$\binom{33}6\times16$），设一期卖出$3\times10^7$注、各注独立地随机选号，中头奖的注数近似服从$\lambda\approx1.69$的泊松分布：没人中的概率约$0.184$，两注以上的约$0.505$。（「随机选号」是理想化：实际上人们爱选生日这类号，写一句。）
- 几何图像：`function-plot` 的 `sequences` 画$B\bigl(n,\frac\lambda n\bigr)$和参数为$\lambda$的泊松分布（滑块$n$、$\lambda$），$n$拖大两串点重合。
- 情境候选：马踢（博特基维茨 1898「小数定律」）；彩票；错字；路口事故；癌症聚集；探测器的效率。卢瑟福和盖革数$\alpha$粒子留给 `poisson-process`。
- 术语：进表 `poisson-distribution` 泊松分布 Poisson distribution。只加锚点：`thm-poisson-limit`（泊松定理，括注 Poisson limit theorem）。
- 8 道题草案：
  - p1 简单 ★：一本书平均每页$0.5$个错字，设每页的错字数服从泊松分布，某一页没有错字的概率（保留三位小数）：$0.607$。
  - p2 简单（选择，字母 BDE）：对的——泊松分布的期望和方差相等；$B(1000,\ 0.002)$近似于参数为$2$的泊松分布；$\lambda$不是整数时，$P(X=k)$在$k$取不超过$\lambda$的最大整数时最大。错的——泊松分布只取有限个值；$B(10,\ 0.5)$近似于参数为$5$的泊松分布。
  - p3 中等 ★：某路口平均每月$1.5$起事故（泊松分布），一个月至少$3$起的概率（保留三位小数）：$0.191$。
  - p4 中等：$X$服从泊松分布，$P(X=1)=P(X=2)$，求$P(X=4)$（保留三位小数）：$\lambda=2$，$\frac{2}{3}e^{-2}\approx0.090$。
  - p5 难 ★：探测器的效率：放射源一分钟放出的粒子数$N$服从参数$\lambda$的泊松分布，每个粒子独立地以概率$q$被探测到。证明探测到的个数服从参数$\lambda q$的泊松分布。（按$N$的值分块用可数可加性，每块用乘法公式；这就是全概率公式的做法，可 `bayes` 不在这一节的链上，提示里不叫这个名字，或者题目文字里链过去。）（`poisson-process` 讲「稀疏」时引这道题，题号别挪。）
  - p6 难：证明一般的泊松定理：$np_n\to\lambda$时$\binom n kp_n^k(1-p_n)^{n-k}\to e^{-\lambda}\frac{\lambda^k}{k!}$。
  - p7 思考 ★（历史）：博特基维茨 1898 年把马踢的数据叫作「小数定律」。(1) 为什么这样罕见、互不相干的事会服从泊松分布？(2) 要是有一匹格外凶的马一年踢死好几个人，数据会偏离泊松分布的哪一点？（方差比期望大。）(3) 用例 1 的数据算样本方差和均值比一比。
  - p8 思考 ★（现实）：某个小城一年查出 5 例某种癌症，按全国的发病率它平均该有$1.5$例。(1) 按泊松分布，至少 5 例的概率约多少？（约$0.019$。）(2) 全国有一千个这样的小城，平均有几个会这样「聚集」？（约 19 个。）(3) 这对「发现癌症村」的新闻意味着什么？
- 常见误区候选：「泊松分布只能用于时间里的计数」；「$\lambda$是一次发生的概率」；「平均每页$0.5$个错字，所以两页里一定有$1$个」。
- 讲解里别说的：p5 的稀疏，p7 的方差偏大。
- 篇幅风险：低。退路：例 2 挪进题目。

### 3.13 `conditional-expectation` 条件分布与条件期望

- 这一节要回答的问题（建议）：一只猴子在 26 个字母的键盘上乱敲，每次等可能、互不影响。等打出「AB」平均要敲几下？等打出「AA」呢？两个字母的组合出现的机会一样，等的时间会不同吗？
- 讲解主线：
  1. 条件分布（`def-conditional-distribution`）：离散型，${P(X=x_j\mid Y=y_k)}=\frac{p_{jk}}{P(Y=y_k)}$（$P(Y=y_k)>0$），对$j$是一个分布列（`conditional-probability#thm-conditional-axioms`）；连续型，$f_{X\mid Y}(x\mid y)=\frac{f(x,y)}{f_Y(y)}$（$f_Y(y)>0$）。为什么连续型这样定义：$\{Y=y\}$的概率是$0$，不能直接除；它是$P(X\le x\mid y<Y\le y+h)$在$h\to0$时的极限的导数（说思路，不证）。边界情况：独立时条件分布就是边缘分布。
  2. 条件期望（`def-conditional-expectation`）：$\E(X\mid Y=y)$是条件分布的期望；它是$y$的函数$h(y)$，$\E(X\mid Y)$指随机变量$h(Y)$。给一个事件$A$（$P(A)>0$）时，$\E(X\mid A)$是按$P(\cdot\mid A)$求的期望。
  3. 定理（`thm-total-expectation`，全期望公式）：$\E(X)=\sum_k\E(X\mid Y=y_k)P(Y=y_k)$；连续型$\E(X)=\int\E(X\mid Y=y)f_Y(y)\,\dd y$；事件形式$\E(X)=\sum_i\E(X\mid A_i)P(A_i)$（$A_i$照[全概率公式](lesson:math.probability.bayes#thm-total-probability)的条件，一列也行，`bayes:52`）。即$\E\bigl(\E(X\mid Y)\bigr)=\E(X)$。证明思路：离散型交换求和次序；取$X=\mathbf 1_B$就是全概率公式。
  4. 分第一步讨论（first-step analysis，只括注）：例 1。
  5. 定理（`thm-random-sum`）：$N$取非负整数、有期望，$X_1,X_2,\dots$是有共同期望$\mu$的离散型随机变量，每个$X_i$都和$N$独立，则$S=X_1+\cdots+X_N$（$N=0$时$S=0$）的期望是$\E(N)\mu$。证明：$\E(S\mid N=n)=n\mu$（期望的线性性，`linearity-of-expectation#thm-linearity`，这一节加了它当前置），再用全期望公式。（证明里$X_i$在$\{N=n\}$下的条件期望仍是$\mu$，要「$X_i$与$N$独立」，写进条件。）
- 例题：例 1　猴子打字：记从头开始、已经打出「A」两种情形的平均次数，各列一个方程；等「AB」平均$676$次，等「AA」平均$702$次。「AA」里打错一个就回到开头，「AB」里多打一个 A 还留在「已有 A」。例 2　超市：一天来的顾客数$N$平均$300$人，每人消费$20$、$50$、$100$元的概率依次是$0.5$、$0.3$、$0.2$，各人消费互相独立、也和$N$独立，一天营业额的期望$300\times45=13500$元。（消费写成离散的，好用 `linearity-of-expectation`。）
- 几何图像：SVG 画例 1 的三个状态（开头、已有 A、打出了）和箭头上的概率，「AB」「AA」两幅并排，只差一支箭头。
- 情境候选：猴子打字（博雷尔 1913 的「无限猴子」说法，第 8 节，只泛说）；超市营业额；折木棍；拉普拉斯 1814 年的日出问题。
- 术语：进表 `conditional-distribution` 条件分布 conditional distribution（条件分布列、条件概率密度按它标）、`conditional-expectation` 条件期望 conditional expectation、`law-of-total-expectation` 全期望公式 law of total expectation。先验、后验（`bayes#def-prior-posterior`，只有锚点）这一批的正文、题目都不用这两个词（第 7 题不说「先验」），不进表。
- 8 道题草案：
  - p1 简单：联合分布列$P(X=0,Y=0)=0.1$、$P(X=1,Y=0)=0.2$、$P(X=2,Y=0)=0.1$、$P(X=0,Y=1)=0.15$、$P(X=1,Y=1)=0.15$、$P(X=2,Y=1)=0.3$，求$\E(X\mid Y=1)$：$1.25$。
  - p2 简单（选择，字母 BDE）：对的——$\E\bigl(\E(X\mid Y)\bigr)=\E(X)$；$X$、$Y$独立时$\E(X\mid Y=y)=\E(X)$；$\E\bigl(g(Y)X\mid Y=y\bigr)=g(y)\E(X\mid Y=y)$（离散型）。错的——$\E(X\mid Y)$是一个数；$\E(X\mid Y=y)$总不小于$\E(X)$。
  - p3 中等 ★：一根长 1 米的木棍，在随机一点折断，留下左边一段；再在这段上随机一点折断、留下左边……折三次以后，留下的一段平均多长：$\frac18$米。
  - p4 中等：$(X,Y)$在三角形$0<y<x<1$上的联合密度是$2$，依次求$\E(Y\mid X=0.8)$和$\E(X\mid Y=0.4)$：$(0.4,\ 0.7)$。
  - p5 难 ★：键盘只剩 A、B 两个键，每次等可能。证明「AA」比「BA」先出现的概率是$\frac14$（按开头两下分情况），并说明为什么不是$\frac12$。
  - p6 难：$U_1,U_2,\dots$独立、都服从$[0,1]$上的均匀分布，$N$是使$U_1+\cdots+U_n>1$的最小的$n$。(1) 用条件密度和归纳法证明$0\le t\le1$时$P(U_1+\cdots+U_n\le t)=\frac{t^n}{n!}$；(2) 由 [数学期望](lesson:math.probability.expectation) 第 5 题（$\E(N)=\sum_kP(N>k)$，题干写出这个式子）得$\E(N)=e$。
  - p7 思考 ★（历史）：拉普拉斯 1814 年问：太阳已经连着升起了$n$天，明天还升起的概率是多少？设每天升起的概率$p$事先不知道，认为它在$[0,1]$上均匀，各天在$p$给定时独立。(1) 在「$n$天都升起」的条件下，$p$的条件密度是$(n+1)p^n$；(2) 明天升起的条件概率是$\frac{n+1}{n+2}$。(3) 他用 5000 年（$1826213$天）算出了什么？这个模型的毛病在哪里？
  - p8 思考 ★：在一长串乱敲的字母里，「AA」和「AB」出现的次数平均一样多（期望的线性性），可第一次出现的平均时间不同。(1) 两件事怎么不矛盾？（「AA」会接连出现，三个 A 就有两次。）(2) 举一个字母组合，等它的时间更长。
- 常见误区候选：「$\E(X\mid Y)$是一个数」；「条件期望就是把$Y$换成$\E(Y)$代进去」；「全概率公式和全期望公式是两回事」。
- 讲解里别说的：p5 的$\frac14$，p8 的「接连出现」。
- 篇幅风险：中等。退路：连续型条件密度的「为什么」压成一句；定理 5（随机个数之和）写成例 2 的推导、不单列定理。

### 3.14 `covariance` 协方差与相关系数

- 这一节要回答的问题（建议）：两只股票的年收益率平均都是$8\%$、标准差都是$20\%$。各买一半，风险（标准差）还是$20\%$吗？两只股票同涨同跌，和此涨彼跌，差别在哪里？
- 讲解主线：
  1. 定理（`thm-function-expectation-2d`）：离散型$\E\bigl(g(X,Y)\bigr)=\sum_{j,k}g(x_j,y_k)p_{jk}$，有联合密度时$\E\bigl(g(X,Y)\bigr)=\iint g(x,y)f(x,y)\,\dd A$（绝对收敛时），这里不证（离散型的分组照 `expectation#thm-function-expectation`；连续型和 `continuous-distributions:58` 一样只叙述，不另立期望的定义，TODO.md:202）。推论：都有期望的$X$、$Y$，$\E(aX+bY)=a\E(X)+b\E(Y)$，补上 `linearity-of-expectation` 只证了离散型的那一半。
  2. 定理（`thm-independent-product`）：$X$、$Y$独立、都有期望，则$XY$有期望，$\E(XY)=\E(X)\E(Y)$；更一般地$\E\bigl(g(X)h(Y)\bigr)=\E\bigl(g(X)\bigr)\E\bigl(h(Y)\bigr)$。证明：联合分布列（密度）是边缘之积，和（积分）拆成两个之积。
  3. 协方差（`def-covariance`）：$\Cov(X,Y)=\E\bigl((X-\mu_X)(Y-\mu_Y)\bigr)$（$X$、$Y$都有方差时存在）；$=\E(XY)-\mu_X\mu_Y$（`thm-covariance-formula`）。为什么：同时偏向同一边乘积为正，正负反映同涨同跌。边界情况：$\Cov(X,X)=\Var(X)$；独立时为$0$。
  4. 定理（`thm-variance-of-sum`）：$\Var(X+Y)=\Var(X)+\Var(Y)+2\Cov(X,Y)$；$\Var(X_1+\cdots+X_n)=\sum\Var(X_i)+2\sum_{i<j}\Cov(X_i,X_j)$。两两不相关（`def-uncorrelated`：协方差为$0$）时，和的方差等于方差之和；方差都是$\sigma^2$时，和的标准差是$\sqrt n\,\sigma$，平均数$\frac{X_1+\cdots+X_n}n$的标准差是$\frac\sigma{\sqrt n}$。这就是物理里常说的「$\sqrt N$」（TODO.md:188 兑现，见第 4.2 节）。
  5. 相关系数（`def-correlation-coefficient`）：$\rho=\frac{\Cov(X,Y)}{\sigma_X\sigma_Y}$（$\sigma_X,\sigma_Y>0$）。定理（`thm-correlation-bound`）：$|\rho|\le1$；证明：$0\le\Var\bigl(\frac X{\sigma_X}\pm\frac Y{\sigma_Y}\bigr)=2\pm2\rho$。$\rho=\pm1$当且仅当$Y$以概率$1$是$X$的一次函数，证明见第 5 题。为什么要除：协方差带单位、随尺度变，$\rho$没有单位。边界情况：不相关推不出独立：$X$等可能取$-1,0,1$，$Y=X^2$，$\Cov=0$，可$Y$完全由$X$定（放误区，不进讲解主线也行）。
- 例题：例 1　开头的股票：各买一半，标准差$20\%\cdot\sqrt{\frac{1+\rho}2}$：$\rho=0$时约$14.1\%$，$\rho=0.5$时约$17.3\%$，$\rho=-1$时$0$；同涨同跌（$\rho=1$）分散不了。例 2　测量取平均：单次测量误差的标准差$0.3\,\mathrm{mm}$，独立测$9$次取平均，标准差$0.1\,\mathrm{mm}$；要再减半得测$36$次。
- 几何图像：SVG 三幅散点图（$\rho$约$0.9$、$0$、$-0.6$，点用脚本按二元正态生成、坐标写死），每幅标出$\rho$；第四幅画$Y=X^2$的抛物线上的点，标「$\rho=0$，却由$X$决定」。
- 情境候选：投资组合（马科维茨 1952，第 8 节）；多次测量取平均；家里的电视、电脑台数；两个传感器；冰淇淋销量与溺水（相关不是因果）；高尔顿 1888 年提出「相关」（第 8 节）。
- 术语：进表 `covariance` 协方差 covariance、`correlation-coefficient` 相关系数 correlation coefficient、`uncorrelated` 不相关 uncorrelated（只在概率的意思上标，「与路径无关」「线性无关」不标，第 4.4 节）。宏`\Cov`已有。
- 8 道题草案：
  - p1 简单：$\E(X)=2$，$\E(Y)=3$，$\E(XY)=7.5$，$\Var(X)=1$，$\Var(Y)=4$，依次求$\Cov(X,Y)$和$\Var(X+Y)$：$(1.5,\ 8)$。
  - p2 简单（选择，字母 ABD）：对的——$X$、$Y$独立（都有方差）时$\Cov(X,Y)=0$；$\Cov(aX,bY)=ab\Cov(X,Y)$；$|\Cov(X,Y)|\le\sigma_X\sigma_Y$。错的——$\Cov(X,Y)=0$时$X$、$Y$独立；$\Var(X-Y)=\Var(X)-\Var(Y)$。
  - p3 中等 ★：随机挑一户，电视台数$X$（1 或 2）和电脑台数$Y$（0、1、2）的联合分布列：$(1,0)\ 0.15$、$(1,1)\ 0.25$、$(1,2)\ 0.1$、$(2,0)\ 0.05$、$(2,1)\ 0.2$、$(2,2)\ 0.25$，求相关系数（保留三位小数）：$0.344$（$\Cov=0.125$）。
  - p4 中等 ★：两个传感器测同一温度，误差的标准差都是$0.5\,^\circ\mathrm C$，相关系数$0.4$。两读数之差的标准差（保留三位小数）：$\sqrt{0.3}\approx0.548$。
  - p5 难：证明$|\rho|=1$当且仅当有常数$a\ne0$、$b$使$P(Y=aX+b)=1$，并说出$a$的正负和$\rho$的关系。
  - p6 难 ★：$n$个人（$n\ge2$）抽签互送礼物，$n!$种抽法等可能，$N$是抽到自己名字的人数。用指示函数和协方差证明$\E(N)=1$、$\Var(N)=1$。（[古典概型](lesson:math.probability.classical-probability)第 5 题算的是$P(N=0)$，这里问期望和方差，不重复。）
  - p7 思考 ★（现实）：夏天冰淇淋卖得多，溺水的人也多，两者的相关系数是正的。(1) 能说吃冰淇淋导致溺水吗？(2) 相关系数只量什么样的关系？用$Y=X^2$说明。(3) 高尔顿 1888 年提出「相关」时研究的是什么？（史实拿不准就删这一问，第 8 节。）
  - p8 思考 ★（现实）：$n$只股票两两的相关系数都是$\rho>0$，标准差都是$\sigma$，等额买入。(1) 证明组合的方差是$\sigma^2\bigl(\rho+\frac{1-\rho}n\bigr)$；(2) $n\to\infty$时趋于什么？（$\rho\sigma^2$：大家一起跌的风险分散不掉。）$\rho=0.3$、$\sigma=20\%$时，10 只约$12.2\%$，再多也不低于约$11.0\%$。
- 常见误区候选：「不相关就是独立」；「协方差越大，关系越强」（要看相关系数）；「$\Var(X-Y)=\Var(X)-\Var(Y)$」。
- 讲解里别说的：p5 的取等条件，p6 的$\Var(N)=1$，p8 的式子。
- 篇幅风险：偏高（29）。默认写法：「不相关推不出独立」只放误区；$\rho=\pm1$的证明在第 5 题。退路：例 2 压成讲解第 4 步后面一句；定理 1 的推论写成一句。

### 3.15 `sums-of-random-variables` 独立随机变量之和与卷积

- 这一节要回答的问题（建议）：收银机把每件商品的价格四舍五入到角，每件的误差在$-5$分到$5$分之间均匀分布、互相独立。两件商品的误差加起来，还是均匀分布吗？最可能是多少？
- 讲解主线：
  1. 离散型（`thm-discrete-convolution`，卷积公式）：$X$、$Y$独立、取整数值，$P(X+Y=n)=\sum_kP(X=k)P(Y=n-k)$。证明：$\{X+Y=n\}$按$X$的值分成互斥的几块，独立时每块的概率是乘积。
  2. 定理（`thm-poisson-sum`）：独立的泊松分布之和仍是泊松分布，参数相加。证明：卷积加二项式定理（`binomial-theorem#thm-binomial`）。
  3. 连续型（`thm-continuous-convolution`）：$X$、$Y$独立，密度$f$、$g$，则$X+Y$的密度是$h(z)=\int_{-\infty}^{+\infty}f(x)g(z-x)\,\dd x$。证明思路：$P(X+Y\le z)=\iint_{x+y\le z}f(x)g(y)\,\dd A$，内层换元$y=t-x$、交换积分次序（`double-integrals#thm-fubini`，无界区域照先例），得$\int_{-\infty}^z h(t)\,\dd t$，由 `continuous-distributions#def-continuous-random-variable`，$h$就是密度（不用对参数求导）。这个积分和偏微分方程[卷积与卷积定理](lesson:math.pde.convolution)的卷积（convolution，规矩 C 标 `math.pde.convolution`）是同一个式子。
  4. 开头的例子：两个$[-5,5]$上的均匀分布之和，密度是$[-10,10]$上的三角形，$0$处最高：不再均匀。边界情况：要独立，$Y=X$时$2X$仍是均匀的。
  5. 定理（`thm-exponential-sum`）：两个独立的、参数都是$\lambda$的指数分布之和，密度$\lambda^2te^{-\lambda t}$（$t\ge0$）。$n$个的情形见第 5 题（埃尔朗分布，Erlang distribution，只括注）。
- 例题：例 1　两区火警：东区每天的火警数服从参数$2$的泊松分布，西区参数$3$，独立；全城一天没有火警的概率$e^{-5}\approx0.0067$。例 2　备用电池：两节电池的寿命都服从均值$10$小时的指数分布、独立，第一节用完立刻换第二节，总共用满$20$小时的概率$3e^{-2}\approx0.406$。
- 几何图像：`function-plot` 画$[0,1]$上的均匀密度、两个之和的三角形密度、三个之和的分段二次密度（三条曲线），图注说「加得越多越平滑，形状越来越像钟」，原因留给[中心极限定理](lesson:math.probability.central-limit-theorem)（提前提到，不说定理）。
- 情境候选：收银四舍五入；两区火警；备用电池；两条生产线的次品；十二个随机数相加减 6（早年计算机造正态随机数的办法，第 8 节）。
- 术语：进表 `convolution-formula` 卷积公式 convolution formula（离散、连续两种共用，锚点 `thm-discrete-convolution`；简介写「独立」）。偏微分方程、常微分方程的「卷积」各标各的。
- 8 道题草案：
  - p1 简单 ★：两条生产线各自一天的次品数独立，甲线取$0,1,2$的概率依次是$0.2,0.5,0.3$，乙线取$0,1$的概率是$0.7,0.3$。两线合起来恰有$2$件次品的概率：$0.36$。
  - p2 简单（选择，字母 CE）：对的——独立的二项分布$B(n,p)$、$B(m,p)$之和服从$B(n+m,p)$；独立的泊松分布之和是泊松分布。错的——两个独立的$[0,1]$上的均匀分布之和服从$[0,2]$上的均匀分布；$X$服从参数$\lambda$的泊松分布时，$X+X$服从参数$2\lambda$的泊松分布；独立的$B(n,p)$、$B(m,q)$（$p\ne q$）之和服从二项分布。
  - p3 中等 ★：开头的收银：两件商品的误差之和的绝对值超过$8$分的概率：$0.04$。
  - p4 中等 ★：客服质检每次抽一个电话，合格率$0.7$、各次独立，抽到第二个不合格为止。恰好抽$5$个的概率（保留三位小数）：$4\times0.3^2\times0.7^3\approx0.123$（两段几何分布之和；也可以直接数）。
  - p5 难：证明$n$个独立的、参数都是$\lambda$的指数分布之和的密度是$\frac{\lambda^nt^{n-1}}{(n-1)!}e^{-\lambda t}$（$t\ge0$；归纳），并和数学分析 `gamma-function:22` 的$\int_0^\infty t^ne^{-t}\dd t=n!$对照（题干链过去）。（`poisson-process` 引这道题，题号别挪。）
  - p6 难：三个独立的$[0,1]$上的均匀分布之和$S$：求密度（分段二次），$S$的密度在$1.5$处是$\frac34$，$P(1\le S\le2)=\frac23$。（别问$P(S\le1)$，`conditional-expectation` 第 6 题要用一般的$\frac{t^n}{n!}$。）
  - p7 思考 ★（历史）：早年的计算机常把十二个$[0,1)$上的均匀随机数相加再减$6$，当作标准正态分布的随机数。(1) 它的期望是多少？题干直接给出「它的方差是$1$」（和的方差在同一波的 `covariance` 里讲，这一节不引）；为什么正好选十二个？(2) 它取值的范围是什么？真正的正态分布呢？(3) 哪种用途下这个办法会出问题？
  - p8 思考：两个独立随机变量之和的密度，为什么总比各自的「平滑」？(1) 两个都有跳跃的均匀密度，卷出的三角形处处连续，用卷积公式说明为什么；(2) 一个是离散型、一个是连续型时，和是什么型的？
- 常见误区候选：「两个均匀分布之和还是均匀的」；「卷积公式不要独立」；「$X+X$和两个独立同分布的随机变量之和是一回事」。
- 讲解里别说的：p5 的一般$n$，p6 的分段二次。
- 篇幅风险：中等。退路：例 2 挪进第 5 题的题干当$n=2$的已知；定理 5 写成例 2 的推导。

### 3.16 `law-of-large-numbers` 大数定律

- 这一节要回答的问题（建议）：欧洲轮盘有 37 格：18 红、18 黑、一个绿色的 0。押红色，赢的概率是$\frac{18}{37}$，只比一半少一点点。赌场每一局都可能输钱，为什么从来不怕亏本？
- 讲解主线：
  1. 样本平均$\bar X_n=\frac{X_1+\cdots+X_n}n$：$X_i$两两不相关、期望都是$\mu$、方差都是$\sigma^2$时，$\E(\bar X_n)=\mu$，$\Var(\bar X_n)=\frac{\sigma^2}n$（`covariance#thm-variance-of-sum`）。说一句：这里的横线是平均数这个随机变量，不是期望（本领域不用横线表示期望，plan.md:2768、`expectation` 误区 3）。
  2. 定理（`thm-weak-lln`，大数定律）：上面的条件下，对每个$\varepsilon>0$，$P(|\bar X_n-\mu|\ge\varepsilon)\le\frac{\sigma^2}{n\varepsilon^2}\to0$。证明：切比雪夫不等式（`inequalities#thm-chebyshev-inequality`）。
  3. 定理（`thm-bernoulli-lln`，伯努利大数定律，只加锚点）：$n$重伯努利试验里成功的频率$\frac{n_A}n$满足$P\bigl(\bigl|\frac{n_A}n-p\bigr|\ge\varepsilon\bigr)\to0$。这就是「频率趋于概率」的确切含义（兑现 `probability-axioms:16`、`distribution-functions` 第 8 题第 3 级提示（3））：偏离超过$\varepsilon$的**概率**趋于$0$，叫依概率收敛（`def-convergence-in-probability`，只加锚点，括注 convergence in probability）。它不说每一串结果的频率都收敛（一直出正面也可能），「几乎每一串都收敛」是更强的定理，这里不证（博雷尔 1909，第 8 节）。
  4. 边界情况：要有方差（这个证法要）；平均的是两两不相关的；次数之差$n_A-np$不趋于$0$，反而大约按$\sqrt n$变大（`variance` 例 2 的道理）。
  5. 旁白：伯努利 1713 年《猜度术》证明了第 3 步的定理（第 8 节）；切比雪夫 1867 年给出现在的证法。
- 例题：例 1　开头的轮盘：玩家每押$1$元赢的钱$X$取$1$、$-1$的概率是$\frac{18}{37}$、$\frac{19}{37}$，$\E(X)=-\frac1{37}$，$\Var(X)=\frac{1368}{1369}$；一百万局以后玩家平均每局还不亏的概率至多$\frac{1368}{10^6}\approx0.0014$。例 2　随机撒点估面积：在正方形里独立、均匀地撒点，落在某块区域里的比例估它占的面积比；要使误差不超过$0.01$的概率至少$0.95$，由$p(1-p)\le\frac14$，撒$50000$个点就够（切比雪夫给的保守数）。
- 几何图像：SVG 画几条「频率随$n$变化」的折线（用脚本模拟、坐标写死，$n$用对数刻度到$10^4$），再画$p\pm\frac{c}{\sqrt n}$两条渐近的曲线；图注说折线都挤进越来越窄的带子，但个别折线偶尔跑出去。
- 情境候选：轮盘（欧洲轮盘 37 格，押红赔一倍、押单个号码赔 35 倍）；随机撒点（蒙特卡洛方法）；保险；伯努利 1713；蒙特卡洛赌场 1913 年连出 26 次黑（第 8 节）。
- 术语：进表 `law-of-large-numbers` 大数定律 law of large numbers（简介写「两两不相关、期望相同、方差相同（有限）时，平均数偏离期望超过任一正数的概率趋于$0$」，不写「弱」字也行；写稿员可加别名「弱大数定律」）。只加锚点：伯努利大数定律、依概率收敛。
- 8 道题草案：
  - p1 简单：$X_1,\dots,X_{100}$两两不相关，期望都是$\mu$，方差都是$9$，切比雪夫给出$P(|\bar X_{100}-\mu|\ge0.4)$的上界：$0.5625$。
  - p2 简单（选择，字母 CE）：对的——频率偏离$p$超过$\varepsilon$的概率随$n$趋于$0$；只要各次两两不相关、期望相同、方差相同，平均数就满足大数定律（这一节的证法）。错的——抛$1000$次硬币，正面次数一定在$450$到$550$之间；正面次数和$\frac n2$之差会越来越小；连着出了$10$次反面，下一次出正面的机会变大了。
  - p3 中等 ★：押单个号码：押中赔$35$倍（赢$35$元），不中输$1$元。照例 1 的办法，要玩多少局才能保证「玩家平均每局不亏」的概率的切比雪夫上界不超过$0.05$：$933120$（$\Var=\frac{46656}{1369}$，上界$\frac{46656}n$）。
  - p4 中等 ★：温度计每次读数的随机误差期望$0$、标准差$0.5\,^\circ\mathrm C$、互相独立，另有每次都一样的系统误差$0.2\,^\circ\mathrm C$。读$250$次取平均，平均值离真值不少于$0.3\,^\circ\mathrm C$的概率的上界：$0.1$；解答说多读几次去不掉系统误差。
  - p5 难：$X_i$两两不相关，期望$\mu_i$可以不同，方差都不超过$C$。证明$P\bigl(\bigl|\bar X_n-\frac{\mu_1+\cdots+\mu_n}n\bigr|\ge\varepsilon\bigr)\to0$。
  - p6 难 ★：用随机数算积分：$U_i$独立、都服从$[0,1]$上的均匀分布，(1) 证明$\frac1n\sum g(U_i)$在$g$有界时依概率收敛到$\int_0^1g(x)\,\dd x$；(2) $g(x)=x^2$时要多少个点，才保证误差不少于$0.01$的概率不超过$0.1$？（$\Var(U^2)=\frac4{45}$，约$8889$。）(3) 积分是十维的时候，这个办法比把每一维等分有什么好处？
  - p7 思考 ★（历史）：伯努利在《猜度术》里算过：成功概率$\frac35$时，要多少次试验才能有$1000$比$1$的把握说频率离$\frac35$不到$\frac1{50}$；他得出$25550$次（第 8 节）。(1) 用切比雪夫的界要多少次？（$600000$。）(2) 两个数为什么都远大于实际需要的？（实际的数以后用[中心极限定理](lesson:math.probability.central-limit-theorem)估。）
  - p8 思考 ★（现实）：1913 年 8 月，蒙特卡洛的赌场里轮盘连出了 26 次黑色，很多人越来越重地押红，输了大钱（第 8 节）。(1) 大数定律说的是「以后红会多出来补上」吗？(2) 频率怎样趋于$\frac{18}{37}$，同时红黑次数之差还越来越大？(3) 这样长的连黑，放在全世界所有的轮盘上，罕见吗？
- 常见误区候选：「大数定律保证频率一定收敛」；「赌徒的平均律：前面输多了后面会赢回来」（第 8 题问，误区里换说法：「次数之差会趋于 0」）。
- 讲解里别说的：p3 的$933120$，p7 的数。
- 篇幅风险：中等。退路：例 2 挪进第 6 题的题干；伯努利的旁白压成一句。

### 3.17 `moment-generating-functions` 矩母函数

- 这一节要回答的问题（建议）：保险公司有一万份互相独立的保单，每份一年出险的次数服从参数$0.02$的泊松分布。合起来一年出险的总次数服从什么分布？用卷积公式要算九千多次——有没有一下子算出来的办法？
- 讲解主线：
  1. 定义（`def-mgf`）：$M_X(t)=\E(e^{tX})$，在$0$附近的某个区间里有定义时叫$X$的矩母函数。例子：两点分布$1-p+pe^t$；泊松分布$e^{\lambda(e^t-1)}$；指数分布$\frac\lambda{\lambda-t}$（$t<\lambda$）。边界情况：$M_X(0)=1$；`continuous-distributions` 第 6 题的密度$\frac1{\pi(1+x^2)}$在$t\ne0$处没有矩母函数（回指）。
  2. 矩（`def-moment`）：$\E(X^k)$叫$X$的$k$阶矩（plan.md:2761 原来只括注，这一节起名）。定理（`thm-mgf-moments`）：$M_X$在$0$附近有定义时，各阶矩都存在，$M_X^{(k)}(0)=\E(X^k)$，即$M_X(t)=\sum_k\frac{\E(X^k)}{k!}t^k$（`taylor-series`）。证明思路：$e^{tx}$展开、逐项求期望，可以交换的条件这里不证。名字由此而来。
  3. 定理（`thm-mgf-sum`）：$X$、$Y$独立，则$M_{X+Y}=M_XM_Y$。证明：由卷积公式（`sums-of-random-variables#thm-discrete-convolution`、`#thm-continuous-convolution`），$\sum_ze^{tz}P(X+Y=z)$拆成两个和之积；连续型交换积分次序。不用两个随机变量的函数的期望（`covariance` 不在链上）。
  4. 定理（`thm-mgf-uniqueness`）：$M_X$、$M_Y$在$0$附近的某个区间上相等，则$X$、$Y$的分布相同；这里不证。
  5. 推论：独立的正态分布之和仍是正态分布（`thm-normal-sum`，期望、方差各自相加）；二项分布就是$n$个独立的两点分布之和（$(1-p+pe^t)^n$）。正态分布的矩母函数$e^{\mu t+\sigma^2t^2/2}$由配方得到（例 1）。
- 例题：例 1　标准正态：$M_Z(t)=e^{t^2/2}$（配方，`polar-double-integrals#thm-gaussian`），展开读出$\E(Z^4)=3$、$\E(Z^6)=15$；$N(\mu,\sigma^2)$的由$\mu+\sigma Z$得到。例 2　开头的保险：一万个$e^{0.02(e^t-1)}$相乘是$e^{200(e^t-1)}$，由唯一性，总次数服从参数$200$的泊松分布。
- 几何图像：`function-plot` 画指数分布（$\lambda=1$）的$M(t)=\frac1{1-t}$（$t<1$）和它在$t=0$处的切线$y=1+t$，图注说切线的斜率是$\E(X)$；滑块换成正态分布的$e^{\mu t+\sigma^2t^2/2}$也可以，写稿时定一个。
- 情境候选：保险（出险次数）；两道工序的用时；配分函数（热学，提前提到）；拉普拉斯 1812 年用生成函数（只泛说）；矩问题。
- 术语：进表 `moment-generating-function` 矩母函数 moment-generating function、`moment` 矩 moment（「$k$阶矩」「二阶矩」按它标；「矩阵」「力矩」「磁矩」不算，第 4.4 节）。
- 记号：$M_X(t)$总带下标（马尔可夫链的转移矩阵$M$不带，两节不在一条链上，各自说清）。
- 8 道题草案：
  - p1 简单：$M_X(t)=(0.3+0.7e^t)^5$，求$\Var(X)$：$1.05$。
  - p2 简单（选择，字母 ACE）：对的——$M_X(0)=1$；$M_{2X}(t)=M_X(2t)$；$M_X(t)>0$。错的——对任何$X$、$Y$都有$M_{X+Y}=M_XM_Y$；$M_X(t)=M_X(-t)$对任何$X$都成立。
  - p3 中等 ★：两道工序的用时独立，分别服从$N(1,4)$、$N(2,5)$（小时），两道合起来不超过$7.5$小时的概率（给$\Phi(1.5)=0.9332$）：$0.9332$。
  - p4 中等：$X$、$Y$独立，$M_X(t)=e^{2(e^t-1)}$，$M_Y(t)=\frac1{1-t}$（$t<1$），求$\E\bigl((X+Y)^2\bigr)$：$12$。
  - p5 难 ★：保险公司的风险：总出险次数$N$服从参数$200$的泊松分布。(1) 由马尔可夫不等式（`inequalities` 不在这一节的链上，题干链 [马尔可夫不等式与切比雪夫不等式](lesson:math.probability.inequalities#thm-markov-inequality) 并写出不等式）证明对$t>0$有$P(N\ge a)\le e^{-ta}M_N(t)$；(2) 选最好的$t$，得$P(N\ge250)\le e^{-200}\bigl(\frac{200e}{250}\bigr)^{250}\approx0.0031$（实际约$0.00036$）。（这类界叫切尔诺夫界，只括注 Chernoff bound。`inequalities` 没有这道题，两节不撞。）
  - p6 难：$X$、$Y$独立，$X$服从参数$\lambda$的泊松分布，$X+Y$服从参数$\lambda+\mu$的泊松分布，证明$Y$服从参数$\mu$的泊松分布。
  - p7 思考 ★（物理）：热学里系统处在能量为$E_i$的状态的概率正比于$e^{-\beta E_i}$，$Z(\beta)=\sum_ie^{-\beta E_i}$（题干写出这些，热学那几节还没写）。(1) 能量$E$的矩母函数是$\frac{Z(\beta-t)}{Z(\beta)}$；(2) 由此说明$-\dv{\ln Z}\beta$是平均能量，$\dv[2]{\ln Z}{\beta}$（写成$\frac{\mathrm d^2\ln Z}{\mathrm d\beta^2}$）是能量的方差。
  - p8 思考 ★（历史）：知道了全部的矩，分布就定了吗？(1) 矩母函数在$0$附近存在时，由第 4 步的唯一性，是的；(2) 有的分布各阶矩都存在、矩母函数却不存在（如$e^Z$，$Z$是标准正态），这时可以有两个不同的分布各阶矩都一样（这里不证，第 8 节）。这说明矩母函数比「一串矩」多了什么条件？
- 常见误区候选：「每个随机变量都有矩母函数」；「$M_X(t)$是一个概率」；「前几阶矩相同，分布就相同」。
- 讲解里别说的：p5 的界，p6 的结论。
- 篇幅风险：偏高（29）。退路：指数分布的矩母函数挪进第 4 题；二项分布那句删。

### 3.18 `multivariate-normal` 多元正态分布

- 这一节要回答的问题（建议）：1886 年，高尔顿比较了几百个家庭里父母和成年子女的身高：父母特别高的，子女也偏高，却没父母那么高；父母特别矮的，子女也没那么矮。为什么会这样「向平均回归」？父母和子女的身高合在一起，服从什么分布？
- 讲解主线：
  1. 标准正态向量（`def-standard-normal-vector`）：$Z_1,\dots,Z_n$相互独立、都服从$N(0,1)$，联合密度$(2\pi)^{-n/2}e^{-|\vb z|^2/2}$（`joint-distributions#thm-independence-criteria`）。
  2. 定义（`def-multivariate-normal`）：$\vb X=A\vb Z+\boldsymbol\mu$（$A$是$n\times n$矩阵），叫多元正态分布（$n=2$时二元正态）。均值向量$\boldsymbol\mu$（`def-mean-vector`，只加锚点）；协方差矩阵（`def-covariance-matrix`）$\Sigma$的$(i,j)$元是$\Cov(X_i,X_j)$，这里$\Sigma=AA\T$，对称、半正定（`quadratic-forms#def-positive-definite` 对照）。为什么这样定义：独立的标准正态经过线性变换，各分量就相关了。
  3. 定理（`thm-mvn-density`）：$\Sigma$可逆时，$\vb X$的密度是$(2\pi)^{-n/2}(\det\Sigma)^{-1/2}\exp\bigl(-\frac12(\vb x-\boldsymbol\mu)\T\Sigma^{-1}(\vb x-\boldsymbol\mu)\bigr)$。证明思路：重积分的换元（`change-of-variables#thm-change-of-variables`，$n=2$；一般的$n$照样成立，这里不证），$|\det A|=\sqrt{\det\Sigma}$。所以分布只由$\boldsymbol\mu$、$\Sigma$决定（换一个$A$、$AA\T$不变，证明见第 5 题）。`change-of-variables` 第 6 题算的$\iint e^{-(x^2+xy+y^2)}$正是这种归一化常数（回指，不重算）。
  4. 定理（`thm-mvn-linear`）：$B\vb X+\vb c$仍是多元正态，均值$B\boldsymbol\mu+\vb c$，协方差矩阵$B\Sigma B\T$。推论：每个分量、分量的任意线性组合都服从正态分布。
  5. 定理（`thm-mvn-uncorrelated`）：多元正态的分量两两不相关（$\Sigma$是对角矩阵）时相互独立：密度拆成乘积。只对多元正态成立（误区）。
  6. 二元正态：$\sigma_1,\sigma_2,\rho$写出密度；等密度线是椭圆，主轴由$\Sigma$的特征向量定（`quadratic-forms#thm-principal-axes`）。
- 例题：例 1　高尔顿：父母平均身高$X$、子女身高$Y$，标准化以后设服从相关系数$\rho$的二元正态（$0<\rho<1$）。用$a+bX$猜$Y$，使$\E\bigl((Y-a-bX)^2\bigr)$最小的$b=\frac{\Cov(X,Y)}{\Var(X)}=\rho$（配方；`variance` 第 7 题的常数版本的推广），所以比平均高$2$个标准差的父母，子女平均只高$2\rho$个：向平均回归，不需要任何「拉回来」的力。说一句：对二元正态，这条直线正是条件期望$\E(Y\mid X=x)$（[条件分布与条件期望](lesson:math.probability.conditional-expectation)，不在链上，只当旁白；第 6 题题干写出条件密度的定义）。例 2　GPS 落点：东西、南北方向的误差独立、都服从$N(0,\sigma^2)$，落点离真位置的距离$R$满足$P(R\le r)=1-e^{-r^2/(2\sigma^2)}$（极坐标，`polar-double-integrals#thm-polar`），半数落点在半径约$1.177\sigma$的圆里（「圆概率误差」只括注 circular error probable）。
- 几何图像：SVG 画二元正态的等密度椭圆（$\rho=0$的圆和$\rho=0.6$的斜椭圆并排），后者画出主轴和直线$y=\rho x$（回归线），说明回归线不是主轴。
- 情境候选：高尔顿 1886 年的身高数据（第 8 节）；GPS、射击的误差圆；轴和孔的配合间隙；飞行教练的表扬与批评（卡尼曼讲的故事，第 8 节）。
- 术语：进表 `multivariate-normal-distribution` 多元正态分布 multivariate normal distribution（二元正态分布按它标）、`covariance-matrix` 协方差矩阵 covariance matrix。只加锚点：均值向量、标准正态向量。线性代数的「半正定」「特征向量」在链上，只括注。
- 记号：$\vb X$、$\boldsymbol\mu$、$\Sigma$（和求和号$\sum$字形不同，第一次出现说一句）、$A\T$。
- 8 道题草案：
  - p1 简单：$(X_1,X_2)$的协方差矩阵是$\begin{pmatrix}4&1.2\\1.2&9\end{pmatrix}$，依次求相关系数和$\Var(X_1+X_2)$：$(0.2,\ 15.4)$。
  - p2 简单（选择，字母 BCE）：$\vb X$服从二元正态。对的——$X_1$服从正态分布；$X_1$、$X_2$不相关时它们独立；$X_1-X_2$服从正态分布。错的——协方差矩阵可以是任意对称矩阵；$X_1$、$X_2$的联合密度一定能写成$f_{X_1}(x_1)f_{X_2}(x_2)$。（不放「两个正态随机变量不相关就独立」，第 8 题要问。）
  - p3 中等 ★：同一台机床加工的孔径$H$和轴径$S$服从二元正态，标准差都是$0.04\,\mathrm{mm}$，相关系数$0.5$，$\E(H-S)=0.07\,\mathrm{mm}$。间隙$H-S<0$（装不进去）的概率（给$\Phi(1.75)=0.9599$）：$0.0401$；解答顺带说要是独立，概率约$0.108$。
  - p4 中等：$\vb X=A\vb Z$，$A=\begin{pmatrix}1&0\\1&2\end{pmatrix}$，求$X_1$、$X_2$的相关系数（保留三位小数）：$\frac1{\sqrt5}\approx0.447$。
  - p5 难：$A$、$A'$可逆、$AA\T=A'A'\T$，证明$A\vb Z+\boldsymbol\mu$和$A'\vb Z+\boldsymbol\mu$的分布相同（由定理 3 的密度），并说明为什么只看$\Sigma$就够了。
  - p6 难 ★：二元正态（均值$\mu_1,\mu_2$，标准差$\sigma_1,\sigma_2$，相关系数$\rho$，$|\rho|<1$）。题干写出条件密度$f_{Y\mid X}(y\mid x)=\frac{f(x,y)}{f_X(x)}$（链 [条件分布与条件期望](lesson:math.probability.conditional-expectation#def-conditional-distribution)）。证明它是正态分布，均值$\mu_2+\rho\frac{\sigma_2}{\sigma_1}(x-\mu_1)$，方差$\sigma_2^2(1-\rho^2)$。
  - p7 思考 ★（现实）：飞行教练说，学员飞得特别好时一表扬，下次就飞差；飞得特别差时一批评，下次就飞好，所以批评比表扬管用（第 8 节）。(1) 用例 1 解释这个现象；(2) 这对「这次考砸了的学生补课后进步最大」意味着什么？
  - p8 思考：$X\sim N(0,1)$，$S$等可能取$\pm1$、和$X$独立，$Y=SX$。(1) $Y$服从$N(0,1)$，$\Cov(X,Y)=0$；(2) $X$、$Y$不独立；(3) $X+Y$不服从正态分布（$P(X+Y=0)=\frac12$）。这说明定理 5 里「多元正态」这个条件丢不得。
- 常见误区候选：「两个服从正态分布的随机变量，合起来一定服从二元正态」；「多元正态的回归线就是等密度椭圆的主轴」；「协方差矩阵可以是任意对称矩阵」。
- 讲解里别说的：p6 的条件分布，p8 的反例。
- 篇幅风险：高（30）。默认写法：一般的$n$只叙述，证明思路写$n=2$；二元的密度只写一次。退路：第 6 步并进例 2；例 2 挪进第 3 题的同类题。

### 3.19 `poisson-process` 泊松过程

- 这一节要回答的问题（建议）：一条客服热线平均每 2 分钟来一个电话，来得完全随机。接线员刚挂断一个电话，到下一个电话平均要等多久？要是他随便什么时候抬头开始计时呢，还是 2 分钟吗？
- 讲解主线：
  1. 例子先行：把时间切成很短的小段，每段里来一个电话的概率$\lambda\Delta t$，来两个以上的几乎没有，各段独立；$(0,t]$里的电话数近似$B\bigl(\frac t{\Delta t},\lambda\Delta t\bigr)$，由泊松定理（`poisson-distribution#thm-poisson-limit`）趋于参数$\lambda t$的泊松分布。
  2. 定义（`def-poisson-process`）：$N(t)$是$(0,t]$里到达的个数，满足 (i) 不相交的几段时间里的到达数相互独立（`joint-distributions#def-independent-rv`）；(ii) 长为$t$的一段里的到达数服从参数$\lambda t$的泊松分布。叫强度为$\lambda$的泊松过程（强度 rate，`def-rate`，只加锚点）。为什么：上面的极限；「完全随机」就是这两条。
  3. 定理（`thm-interarrival-exponential`）：相邻两次到达的间隔$T_1,T_2,\dots$相互独立、都服从参数$\lambda$的指数分布。证明思路：$P(T_1>t)=P(N(t)=0)=e^{-\lambda t}$；以后的间隔由 (i) 和无记忆性（`exponential-distribution#thm-exponential-memoryless`）「从每次到达起重新开始」，这里只说思路。
  4. 定理（`thm-arrival-time`）：第$n$次到达的时刻$S_n=T_1+\cdots+T_n$满足$P(S_n\le t)=P\bigl(N(t)\ge n\bigr)$，求导得密度$\frac{\lambda^nt^{n-1}}{(n-1)!}e^{-\lambda t}$，和 `sums-of-random-variables` 第 5 题用卷积算的一样（回指，题号别挪）。
  5. 开头的回答：随便什么时候开始计时，等下一个的时间也服从参数$\lambda$的指数分布（无记忆），平均$2$分钟。直觉错在以为自己落在一个普通的间隔中间；实际上落进长间隔的机会大（`expectation` 第 8 题的道理，回指）。
  6. 稀疏：每个到达独立地以概率$q$留下，留下的仍是泊松过程，强度$\lambda q$（`poisson-distribution` 第 5 题，回指）。
- 例题：例 1　客服热线（$\lambda=0.5$每分钟）：5 分钟里一个电话都没有的概率$e^{-2.5}\approx0.082$；6 分钟里至少两个的概率$1-4e^{-3}\approx0.801$；第 3 个电话到达的时刻的密度。例 2　卢瑟福和盖革 1910 年数放射源在 2608 个$7.5$秒的时段里放出的$\alpha$粒子，平均每段约$3.87$个，各段的个数和泊松分布对得很好（只写这两个数，分布表拿不准就不列，第 8 节）；放射性衰变是泊松过程的原型。
- 几何图像：SVG 画一条时间轴，上面若干到达点，标出$T_1,T_2,\dots$，再画一个随机的观察时刻，标出它所在的那个间隔（比旁边的长）。
- 情境候选：客服热线（排队）；卢瑟福和盖革 1910；流星雨；埃尔朗 1909 年研究哥本哈根的电话（第 8 节）；公交串车。
- 术语：进表 `poisson-process` 泊松过程 Poisson process。只加锚点：强度。「间隔」「到达」是普通词。
- 记号：$N(t)$、$T_k$、$S_n$；强度$\lambda$，和指数分布的速率是同一个数。
- 8 道题草案：
  - p1 简单 ★：某夜流星雨平均每小时$12$颗（泊松过程），15 分钟里一颗也看不到的概率（保留三位小数）：$e^{-3}\approx0.050$。
  - p2 简单（选择，字母 BCDE）：对的——相邻到达的间隔服从指数分布；$(0,1]$和$(1,2]$里的到达数独立；$\Var\bigl(N(t)\bigr)=\lambda t$；已知$(0,1]$里恰好到了 1 个，它的到达时刻服从$(0,1]$上的均匀分布。错的——$N(2)=2N(1)$。
  - p3 中等 ★：客服热线$\lambda=0.5$每分钟，第 3 个电话在 4 分钟之内到达的概率（保留三位小数）：$1-5e^{-2}\approx0.323$。
  - p4 中等 ★：两类来电各自是泊松过程、互相独立，咨询每小时$3$个，投诉每小时$1$个。接下来半小时里恰好来$1$个电话、而且是投诉的概率（保留三位小数）：$\frac12e^{-2}\approx0.068$。
  - p5 难：证明：已知$N(t)=1$，到达时刻服从$(0,t]$上的均匀分布；已知$N(t)=2$，两个到达时刻像两个独立的均匀分布排好序（写出联合分布函数）。
  - p6 难：观察时刻$t$很大，$t$所在的那个间隔（上一次到达到下一次到达）平均多长？证明趋于$\frac2\lambda$，是平均间隔的$2$倍（$t$以前的部分和以后的部分分开算）。
  - p7 思考 ★（历史）：埃尔朗 1909 年研究电话交换机，发现来电近似是泊松的。(1) 为什么许多各自很少打电话的人合起来，来电会近似泊松？(2) 午饭时间、电视广告刚播完，这个模型哪一条不成立？(3) 交换机该装多少条线，这个模型能帮什么忙？
  - p8 思考 ★（现实）：公交时刻表是每 10 分钟一班，可车常常两两挤在一起（串车），间隔变得像随机的。(1) 严格每 10 分钟一班、随机到站的乘客平均等多久？(2) 间隔变成均值 10 分钟的泊松过程时呢？(3) 公交公司说「平均间隔没变」，乘客却觉得等得更久了，谁对？
- 常见误区候选：「随便什么时候到，平均只等半个间隔」；「泊松过程的到达很均匀，间隔都差不多」（短间隔最常见，到达会扎堆）；「$\lambda$是相邻两次的间隔」。
- 讲解里别说的：p5 的均匀，p6 的$\frac2\lambda$（讲解第 5 步只说「落进长间隔的机会大」，不给数）。
- 篇幅风险：中等。退路：稀疏只写一句回指；例 2 压成两句旁白。

### 3.20 `central-limit-theorem` 中心极限定理

- 这一节要回答的问题（建议）：一次全国民意调查只问了一千多人，却说「误差在$\pm3$个百分点以内」（把握$95\%$）。全国几亿人，问一千人凭什么能这么准？这 3 个百分点是怎么算出来的？
- 讲解主线：
  1. 例子先行：独立同分布的$X_i$，和$S_n$的期望$n\mu$、方差$n\sigma^2$（`covariance#thm-variance-of-sum`），标准化（`variance#def-standardization`）成$Z_n=\frac{S_n-n\mu}{\sigma\sqrt n}$；不管$X_i$是什么分布，$Z_n$的分布越来越像标准正态（几何图像）。
  2. 定理（`thm-clt`，中心极限定理）：$X_1,X_2,\dots$相互独立、同分布，方差$\sigma^2$（$0<\sigma^2<+\infty$），则对每个实数$x$，$P(Z_n\le x)\to\Phi(x)$。
  3. 定理（`thm-de-moivre-laplace`，棣莫弗-拉普拉斯定理）：$X\sim B(n,p)$时$\frac{X-np}{\sqrt{np(1-p)}}$的分布函数趋于$\Phi$；用$X_i$取$0$、$1$的特例就是上一条（棣莫弗 1733、拉普拉斯 1812，第 8 节）。
  4. 证明思路（矩母函数在$0$附近存在时）：$M_{Z_n}(t)=\bigl[M_Y(\frac t{\sqrt n})\bigr]^n$，$Y=\frac{X-\mu}\sigma$；$M_Y(s)=1+\frac{s^2}2+(\text{比 }s^2\text{ 高阶的项})$（`moment-generating-functions#thm-mgf-moments`），所以$M_{Z_n}(t)\to e^{t^2/2}$，正是标准正态的矩母函数（`moment-generating-functions` 例 1）；「矩母函数收敛推出分布函数收敛」是另一条定理，这里不证。
  5. 用法：$P(a\le S_n\le b)\approx\Phi\bigl(\frac{b-n\mu}{\sigma\sqrt n}\bigr)-\Phi\bigl(\frac{a-n\mu}{\sigma\sqrt n}\bigr)$。和大数定律对照：大数定律说$\bar X_n\to\mu$，中心极限定理说偏离的大小约是$\frac\sigma{\sqrt n}$、形状是正态的。
- 例题：例 1　民调：$n$人里支持的比例$\hat p$，标准差$\sqrt{\frac{p(1-p)}n}\le\frac1{2\sqrt n}$，$\Phi(1.96)\approx0.975$，误差不超过$\frac{1.96}{2\sqrt n}$的把握约$95\%$；要$3$个百分点，$n\ge1068$。和总人口多少无关（「我替你定的」：不讲不放回抽样的修正，一句旁白）。例 2　电梯载重：16 位乘客，体重独立，平均$70$千克、标准差$15$千克，总重超过$1200$千克的概率约$1-\Phi(1.33)\approx0.092$。
- 几何图像：`function-plot` 的 `sequences` 画$B(n,0.3)$标准化以后的分布列（乘以$\sqrt{np(1-p)}$当作密度）和标准正态密度，滑块$n$从$5$到$100$；或 SVG 画高尔顿板（钉板）。写稿时定一个。
- 情境候选：民意调查（$\pm3\%$、约$1000$人的惯例）；电梯载重；航班超售；高尔顿板（1873 年前后，第 8 节）；卡尼曼和特沃斯基的「两家医院」（1972 年前后，第 8 节）。
- 术语：进表 `central-limit-theorem` 中心极限定理 central limit theorem（简介写「独立同分布、方差有限且不为$0$」）、`de-moivre-laplace-theorem` 棣莫弗-拉普拉斯定理 de Moivre–Laplace theorem（en dash；`random-walks` 要用）。「标准化」标 `standardization`。
- 8 道题草案：
  - p1 简单：$X_1,\dots,X_{100}$独立同分布，期望$2$、方差$4$，近似求$P(S_{100}\le220)$（给$\Phi(1)=0.8413$）：$0.8413$。
  - p2 简单（选择，字母 BCE）：对的——这一节的定理要求方差有限；$n$很大时$\bar X_n$近似服从$N\bigl(\mu,\frac{\sigma^2}n\bigr)$；$n$很大时$B(n,p)$近似于$N\bigl(np,np(1-p)\bigr)$。错的——$n$很大时$S_n$本身近似服从$N(0,1)$；它对 `continuous-distributions` 第 6 题那个没有期望的分布也成立。
  - p3 中等 ★：航班超售：$400$个座位卖了$420$张票，每位乘客独立地以$0.94$的概率登机。登机人数超过$400$的概率：用正态近似、把「超过$400$」写成$S>400.5$（题面给出这一步和$\Phi(1.17)=0.8790$）：$0.121$（精确值约$0.118$，解答里说）。
  - p4 中等 ★：[大数定律](lesson:math.probability.law-of-large-numbers)例 2 撒点估面积，要误差不超过$0.01$的把握$95\%$，切比雪夫说要$50000$个点；用中心极限定理（$p(1-p)\le\frac14$，给$\Phi(1.96)=0.975$）近似要多少个：$9604$。
  - p5 难：连续性修正：$X\sim B(100,0.5)$，(1) 说明用正态近似$P(X\le55)$时为什么要算到$55.5$（把每个$k$看成$[k-\frac12,k+\frac12]$上的一块面积）；(2) 比较精确值$0.8644$、修正后$\Phi(1.1)=0.8643$、不修正$\Phi(1)=0.8413$。
  - p6 难：补全二项分布的证明思路：(1) 证明$a_n\to a$时$\bigl(1+\frac{a_n}n\bigr)^n\to e^a$；(2) 写出$\frac{X-np}{\sqrt{np(1-p)}}$的矩母函数，证明它趋于$e^{t^2/2}$。
  - p7 思考 ★（现实）：身高近似服从正态分布，收入、城市人口却右偏得很厉害。(1) 身高受许多小因素的影响，大致是「相加」的，为什么就近似正态？(2) 收入的许多因素更像是「相乘」的（每年按一个随机的比例涨），这时什么近似正态？（对数。）(3) 由此说说什么样的量不该用正态分布描述。
  - p8 思考 ★（现实）：卡尼曼和特沃斯基问过人们：一个小医院每天约生$15$个孩子，一个大医院约$45$个。一年里男婴超过$60\%$的天数，哪家多？多数人说差不多（第 8 节）。(1) 精确地算，小医院约$15\%$的天、大医院约$7\%$；(2) 用这一节的结论解释为什么小医院多；(3) 这和「小学校的考试平均分常常名列前茅也常常垫底」是一回事吗？
- 常见误区候选：「$n$很大时$S_n$本身服从标准正态」（要标准化）；「样本够大，总体就是正态的」；「$n\ge30$就一定够」（偏得厉害的分布要多得多）。
- 讲解里别说的：p5 的修正，p6 (1) 的极限（讲解第 4 步只说「趋于」，不展开那一步）。
- 篇幅风险：高（30）。默认写法：证明思路只写第 4 步的三行；例 2 写短。退路：棣莫弗-拉普拉斯定理并进定理 2 后面一句（锚点仍单独加在那一句上，`random-walks` 要链）；高尔顿板的旁白删。

### 3.21 `random-walks` 随机游走

- 这一节要回答的问题（建议）：带着 10 元去赌公平的猜硬币，每次赌 1 元，输光或者赢到 20 元就走。最后赢到 20 元的机会有多大？平均要赌多少局？很多人猜二三十局。
- 讲解主线：
  1. 定义（`def-random-walk`）：$X_1,X_2,\dots$相互独立，各取$1$、$-1$的概率是$p$、$q=1-p$，$S_n=X_1+\cdots+X_n$（$S_0=0$），叫一维简单随机游走（random walk）；$p=\frac12$时对称。皮尔逊 1905 年起这个名字（第 8 节）。旁白：分子乱撞、花粉颗粒、高分子链。
  2. 定理（`thm-rw-moments`）：$\E(S_n)=n(p-q)$，$\Var(S_n)=4npq$；对称时$\E(S_n)=0$，$\E(S_n^2)=n$，离起点的典型距离$\sqrt n$。证明：$S_n=2B-n$，$B\sim B(n,p)$（或独立和的方差，`covariance#thm-variance-of-sum`）。这兑现量子力学 `hydrogen-spectrum` 第 5 题、分析力学 `hamiltonian-chaos:123`、热学 `heat-conduction-diffusion:115` 的「$\sqrt N$」（TODO.md:188）。分布：$P(S_n=k)=\binom n{(n+k)/2}p^{(n+k)/2}q^{(n-k)/2}$（$n+k$是偶数）；对称时$\frac{S_n}{\sqrt n}$近似服从$N(0,1)$（`central-limit-theorem#thm-de-moivre-laplace`）。
  3. 和扩散（`thm-rw-diffusion`）：每$\tau$秒走一步、步长$a$，$t$时刻的位置$x$满足$\E(x^2)=\frac{a^2}\tau t$，记$D=\frac{a^2}{2\tau}$，就是$\E(x^2)=2Dt$，并近似服从$N(0,2Dt)$：正是偏微分方程[热核](lesson:math.pde.heat-kernel)里$\sigma=\sqrt{2Dt}$的那个正态分布（规矩 C 标 `math.pde.diffusion-coefficient`，只当旁白）。爱因斯坦 1905 年用这个道理讲布朗运动（提前提到 [布朗运动与扩散](lesson:physics.thermal-physics.brownian-motion)）。
  4. 定理（`thm-gamblers-ruin`）：对称时，从$k$出发（$0<k<N$），先到$N$的概率是$\frac kN$，到$0$或$N$为止的平均步数是$k(N-k)$。证明思路：先说明迟早停下（每连着$N$步都往上走就一定停，这件事的概率至少$2^{-N}$，用概率的连续性），再按第一步分情况（全期望公式，`conditional-expectation#thm-total-expectation`）：$r_k=\frac12r_{k+1}+\frac12r_{k-1}$，所以$r_k$是$k$的一次函数；$m_k=1+\frac12m_{k+1}+\frac12m_{k-1}$，$m_k$是二次函数。$p\ne q$的情形见第 5 题。
  5. 边界情况：公平的赌局里赢的概率只由本钱比例定；「多赌几局就能赢回来」不成立。
- 例题：例 1　高分子链：$10^4$节、每节长$0.5\,\mathrm{nm}$、方向互相独立（一维的模型：每节随机朝左或朝右），两端距离的典型值约$\sqrt{10^4}\times0.5=50\,\mathrm{nm}$，拉直了却有$5\,\mu\mathrm m$。（三维的结论也是$a\sqrt N$，只说一句。）例 2　开头的赌局：$k=10$、$N=20$，赢到 20 元的概率$\frac12$，平均$100$局。
- 几何图像：SVG 画五六条模拟的对称随机游走（$n$到$400$，用脚本模拟、坐标写死），再画$\pm\sqrt n$、$\pm2\sqrt n$两组抛物线；图注说「走得越久离起点越远，但远的程度只按$\sqrt n$长」。
- 情境候选：赌徒破产；高分子链；花粉、香水（热学用过香水，不再用）；太阳里的光子；波利亚 1921 年的回返定理（第 8 节）；伯特兰 1887 年的计票问题。
- 术语：进表 `random-walk` 随机游走 random walk（简单随机游走、对称随机游走按它标；简介写一维、独立、各步$\pm1$）。只加锚点：赌徒破产 `thm-gamblers-ruin`（括注 gambler's ruin）。偏微分方程的「扩散系数」、热学的「扩散」按规矩 C 标。
- 8 道题草案：
  - p1 简单：对称随机游走，$P(S_6=2)$：$\frac{15}{64}$。
  - p2 简单（选择，字母 ACE）：对的——对称时$\E(S_n)=0$；$S_n$和$n$的奇偶相同；$\Var(S_n)$和$n$成正比。错的——对称时$\E(|S_n|)=\sqrt n$（$n=100$时实际约$7.96$）；$p>\frac12$时$\Var(S_n)$比对称时大。
  - p3 中等 ★：某种蛋白质在水里的扩散系数约$10^{-10}\,\mathrm{m^2/s}$，按$\E(x^2)=2Dt$，一维地扩散$1\,\mathrm{mm}$的典型时间：$5000$秒（约一个半小时）；解答说细胞里靠扩散运东西只适合微米的距离。
  - p4 中等：$p=0.6$的随机游走，求$\E(S_{10}^2)$：$13.6$。
  - p5 难 ★：$p\ne q$时证明从$k$出发先到$N$的概率是$\frac{1-(q/p)^k}{1-(q/p)^N}$；在欧洲轮盘上押红（$p=\frac{18}{37}$），从$10$元赢到$20$元的概率约$0.368$，和公平时的$0.5$比。
  - p6 难 ★（历史）：伯特兰 1887 年的计票问题：甲得$a$票、乙得$b$票（$a>b$），选票随机地一张张开出来，证明甲始终领先的概率是$\frac{a-b}{a+b}$（反射的办法）。$a=6$、$b=4$时是$0.2$。
  - p7 思考 ★（历史）：波利亚 1921 年证明：直线、平面上的对称随机游走总会回到起点，三维空间里却不一定。(1) 由定理 4，让$N\to\infty$，一维的从$1$出发迟早回到$0$的概率是多少？平均要多少步？（$1$；平均步数无穷。）(2) 有人说「喝醉的人总能走回家，喝醉的鸟却可能回不了巢」，什么意思？（第 8 节。）
  - p8 思考 ★（物理）：太阳核心产生的光子不停地被散射，设每走约$1\,\mathrm{mm}$就随机换一次方向，太阳半径约$7\times10^8\,\mathrm m$（题干给数，说明是很粗的估计）。(1) 按随机游走，光子走到表面大约要多少步、多少年？（约$5\times10^{23}$步、几万年。）(2) 沿直线走只要几秒，差在哪里？(3) 估计对散射的步长很敏感，为什么？
- 常见误区候选：「公平的赌局里，赌得够久总能赢回来」；「走$n$步，离起点约$\frac n2$」；「平均位置是$0$，所以一直在原点附近」。
- 讲解里别说的：p5 的公式和$0.368$，p6 的计票，p7 的回返。
- 篇幅风险：高（30，见 2.7）。默认写法：$p\ne q$在第 5 题；扩散只写第 3 步的一段；例 1 写短。退路：平均步数$k(N-k)$只写结果和一行思路，推导挪进例 2；再超照第 6 节第 1 条拆。

---

## 4. 和已写小节的衔接

### 4.1 上游按名字引的定理、定义（小节 id 和锚点，逐个在文件里查过）

| 用在 | 引的 | 锚点 |
| --- | --- | --- |
| `entropy`、`linearity-of-expectation`、`covariance` | 随机变量的函数的期望；逐项求期望；指示函数的期望 | `expectation#thm-function-expectation`、`#thm-expectation-rules` |
| `linearity-of-expectation` | 几何分布、二项分布的期望；分布列的和 | `expectation#thm-geometric-expectation`、`#thm-binomial-expectation`，`random-variables#thm-distribution-sum` |
| `entropy` | 拉格朗日中值定理 | `math.calculus.mean-value-theorem#thm-mean-value` |
| `markov-chains` | 全概率公式（概率为 0 的块并进别的块，`bayes:52`）；分两次缩小 | `bayes#thm-total-probability`；`bayes` 第 5 题（1）（没有锚点，按题号引） |
| `markov-chains`、`stationary-distributions` | 人口矩阵、对角化以后算幂、主导特征值；第 8 题的特征值 1 | `math.linear-algebra.matrix-powers#thm-power`、`#thm-dominant`，第 3、8 题 |
| `vitali-set` | 选择函数、选择公理；等价类、代表元、划分；$x-y\in\Q$的例子 | `math.logic-sets.axiom-of-choice#def-choice-function`、`#def-axiom-of-choice`；`math.logic-sets.equivalence-relations#def-equivalence-class`、`#def-representative`、`#thm-partition`，例 2（`:124`） |
| `vitali-set`、`sigma-algebras` | 有理数能排成一列；可数个可数集的并可数；$[0,1)$不可数 | `math.logic-sets.countable-subsets#thm-rationals-countable`（`:66` 说$\Q\cap[0,1)$）、`#thm-union-countable`；`math.logic-sets.uncountable-sets#thm-reals-uncountable` |
| `vitali-set` | 概率的公理（可数可加）；级数的通项 | `probability-axioms#def-probability-axioms`；`math.calculus.series#thm-term-test` |
| `sigma-algebras` | 集族的并与交、德摩根律；原像保持运算；随机变量的定义；连续 | `math.logic-sets.indexed-families#def-family-union-intersection`、`#thm-de-morgan-families`；`math.logic-sets.image-preimage#thm-preimage-operations`；`random-variables#def-random-variable`；`math.calculus.continuity`（整节） |
| `sigma-algebras`、`exponential-distribution`、`random-walks` | 概率的连续性 | `distribution-functions#thm-continuity-of-probability` |
| `stationary-distributions` | 马尔可夫链各定义 | `markov-chains#def-markov-chain`、`#def-transition-matrix`、`#thm-distribution-evolution` |
| `exponential-distribution` | $e$的极限；分部积分；洛必达法则；几何分布的无记忆性；独立地重复 | `math.calculus.special-limits#thm-e-limit`；`math.calculus.integration-by-parts#thm-parts-definite`；`math.calculus.lhopital#thm-lhopital`；`discrete-distributions#thm-memoryless`；`independence#def-independent-repetition` |
| `functions-of-random-variables` | 密度的定理；分布函数的定义；换元 | `continuous-distributions#thm-density`、`#def-continuous-random-variable`；`distribution-functions#def-distribution-function`、`#thm-cdf-converse`（收尾新加）；`math.calculus.substitution#thm-substitution-definite`、`math.calculus.chain-rule#thm-chain-rule` |
| `inequalities` | 逐项求期望 (2)(3)；方差 | `expectation#thm-expectation-rules`；`variance#def-variance`、`continuous-distributions#def-continuous-expectation` |
| `joint-distributions` | 二重积分、富比尼定理、一般区域；事件的独立 | `math.vector-calculus.double-integrals#thm-fubini`、`#thm-general-region`；`independence#def-independent`、`#def-mutually-independent`、`#def-independent-repetition` |
| `normal-distribution` | 高斯积分；分部积分；标准化；密度的定理 (4) | `math.vector-calculus.polar-double-integrals#thm-gaussian`（第 7 题回指）；`math.calculus.integration-by-parts#thm-parts-definite`；`variance#def-standardization`；`continuous-distributions#thm-density` |
| `poisson-distribution` | $e$的极限；$e^x$的泰勒级数；二项分布的方差的算法 | `math.calculus.special-limits#thm-e-limit`；`math.calculus.taylor-series#thm-exp-sin-cos-series`；`variance#thm-binomial-variance` |
| `conditional-expectation` | 条件概率满足公理；全概率公式（一列也行）；期望的线性性 | `conditional-probability#thm-conditional-axioms`；`bayes#thm-total-probability`（`bayes:52`）；`linearity-of-expectation#thm-linearity` |
| `covariance` | 线性性（离散）；随机变量的独立；$\E(g(X))$的积分（只叙述） | `linearity-of-expectation#thm-linearity`；`joint-distributions#def-independent-rv`、`#thm-independence-criteria`；`continuous-distributions:58`（没有锚点，链整节或 `#def-continuous-expectation`） |
| `sums-of-random-variables` | 独立的判别；泊松分布、指数分布；二项式定理；富比尼 | `joint-distributions#thm-independence-criteria`；`poisson-distribution#def-poisson-distribution`；`exponential-distribution#def-exponential-distribution`；`binomial-theorem#thm-binomial`；`math.vector-calculus.double-integrals#thm-fubini` |
| `law-of-large-numbers` | 切比雪夫不等式；和的方差 | `inequalities#thm-chebyshev-inequality`；`covariance#thm-variance-of-sum` |
| `moment-generating-functions` | 卷积公式；泊松、指数、正态；泰勒级数 | `sums-of-random-variables#thm-discrete-convolution`、`#thm-continuous-convolution`；`normal-distribution#def-normal-distribution`；`math.calculus.taylor-series#thm-exp-sin-cos-series` |
| `multivariate-normal` | 协方差；正态；二次型、主轴；重积分的换元 | `covariance#def-covariance`、`#thm-variance-of-sum`；`normal-distribution#def-standard-normal`；`math.linear-algebra.quadratic-forms#def-positive-definite`、`#thm-principal-axes`；`math.vector-calculus.change-of-variables#thm-change-of-variables`（第 6 题回指）；`math.vector-calculus.polar-double-integrals#thm-polar` |
| `poisson-process` | 泊松定理；无记忆性；随机变量的独立；埃尔朗（第 5 题）；稀疏（第 5 题） | `poisson-distribution#thm-poisson-limit`、第 5 题；`exponential-distribution#thm-exponential-memoryless`；`joint-distributions#def-independent-rv`；`sums-of-random-variables` 第 5 题 |
| `central-limit-theorem` | 和的方差；标准化；矩母函数的各定理；标准正态 | `covariance#thm-variance-of-sum`；`variance#def-standardization`；`moment-generating-functions#thm-mgf-moments`、`#thm-mgf-uniqueness`，例 1；`normal-distribution#def-standard-normal` |
| `random-walks` | 二项分布；和的方差；棣莫弗-拉普拉斯；全期望公式 | `discrete-distributions#def-binomial-distribution`；`covariance#thm-variance-of-sum`；`central-limit-theorem#thm-de-moivre-laplace`；`conditional-expectation#thm-total-expectation` |

规矩 C 旁白用的别的领域的 id（不在各自的链上）：热学 `physics.thermal-physics.entropy`（`entropy`）、`physics.thermal-physics.mean-free-path`（`linearity-of-expectation`、`exponential-distribution`）、`physics.thermal-physics.diffusion`（`random-walks`）；偏微分方程 `math.pde.convolution`（`sums-of-random-variables`）、`math.pde.diffusion-coefficient`（`random-walks`）；逻辑与集合 `math.logic-sets.uncountable-set`（`exponential-distribution`）；拓扑 `math.topology.open-set`（`sigma-algebras`，只在提到「开集」时）。链上的别的领域的词（`sigma-algebras` 的可数集、`vitali-set` 的选择公理）只括注英文。

### 4.2 已写小节里指向这一批的各处

| 文件:行号 | 说了什么 | 哪一节接住、怎样接 |
| --- | --- | --- |
| `content/math/probability/probability-axioms/lesson.md:16` | 频率稳定「这里只当作事实，确切的意思见[大数定律]」 | `law-of-large-numbers` 第 3 步（伯努利大数定律、依概率收敛）。链接只当节名，不补标。 |
| `content/math/probability/probability-axioms/lesson.md:43` | 不能给$[0,1)$的每个子集规定平移不变的概率「这是定理，这里不证，见[维塔利集]」；「确切的说法是$\sigma$代数（σ-algebra，见[σ 代数与概率空间]）」 | `vitali-set` 定理 2（`thm-no-length`）证完；`sigma-algebras` 定义。收尾补标「$\sigma$代数」（第 5 节第 2 条）。 |
| `content/math/probability/random-variables/lesson.md:36` | 「事件经过补、可数并、可数交还是事件（见[概率的公理]）」，没有锚点 | `sigma-algebras` 定理 1（`thm-sigma-closure`）给出可链的定理；`random-variables` 不改（「我替你定的」：那句话现在依据 `probability-axioms:43` 的约定，读得通；改链接要动一个零余量的节）。 |
| `content/math/probability/random-variables/lesson.md:38` | 「$g$连续时也是，这里不证」 | `sigma-algebras` 定理 4（`thm-continuous-function-rv`）和第 6 题兑现；同上不改原句。 |
| `content/math/probability/expectation/lesson.md:93` | 「两个不同的随机变量相加，见[期望的线性性]」 | `linearity-of-expectation` 定理 1。只当节名，不补标（TODO.md:202）。 |
| `content/math/probability/variance/lesson.md:84` | 频率的标准差$\sqrt{p(1-p)/n}$，「可靠的程度就这样量」 | `law-of-large-numbers`、`central-limit-theorem` 例 1 回指。 |
| `content/math/probability/variance/lesson.md:123`（例 2） | 偏离 2 个、20 个标准差，「这样的偏离有多大可能，见[马尔可夫不等式与切比雪夫不等式]」 | `inequalities` 例 2 兑现（切比雪夫的界$\frac14$、精确值约$0.057$）。只当节名，不补标（TODO.md:206）。 |
| `content/math/probability/variance/lesson.md:61`、`:63`、`:121` | 标准化（只加锚点 `def-standardization`） | 进表（`normal-distribution`、`central-limit-theorem` 要标），收尾补标（第 5 节第 2 条）。 |
| `content/math/probability/continuous-distributions/lesson.md:27`、`:32` | 密度的约定：除有限个点外连续、左右极限存在 | `functions-of-random-variables` 第 1 步（$X^2$的无界密度重述）、`joint-distributions` 第 2 步（二维的约定）、`normal-distribution`（处处连续，不用说）、`exponential-distribution`（只在$0$处跳，满足约定）。 |
| `content/math/probability/continuous-distributions/lesson.md:40` | 「不取负值、总积分是 1 的$f$，总是某个随机变量的密度……那一节说过」 | `functions-of-random-variables` 定理 3（逆变换法）对连续、严格递增的$F$给出构造。 |
| `content/math/probability/continuous-distributions/lesson.md:58` | $\E\bigl(g(X)\bigr)=\int g(x)f(x)\,\dd x$只叙述、不证；$g(X)$既不是离散型也不是连续型时就用它作期望 | `functions-of-random-variables` 第 4 步和第 6 题（单调时证明）；`covariance` 定理 1（二维的同样只叙述）；`linearity-of-expectation` 只讲离散型、不另立定义（TODO.md:202）。 |
| `content/math/probability/continuous-distributions/lesson.md:120`（例 2） | 均匀分布没有无记忆性 | `exponential-distribution` 第 5 步回指。 |
| `content/math/probability/discrete-distributions/lesson.md:58`–`:74` | 几何分布「一直做下去」只在前$k$次上算；无记忆性「只有几何分布，证明见第 5 题」；`mean-free-path` 第 6 题的连乘 | `exponential-distribution` 第 1、2、5 步（TODO.md:205）。 |
| `content/math/probability/distribution-functions/lesson.md:43` 起 | 概率的连续性（只加锚点） | `sigma-algebras` 例 2、`exponential-distribution` 第 2 步、`random-walks` 定理 4 用到，进表、补标（第 5 节第 2 条）。 |
| `content/math/probability/distribution-functions/lesson.md:66` | 「满足这四条的函数都是某个随机变量的分布函数，这是定理，这里不证」，没有锚点 | `functions-of-random-variables` 第 3 步和第 7 题链它：收尾加锚点 `thm-cdf-converse`（第 5 节第 3 条，TODO.md:207）。 |
| `content/math/probability/distribution-functions/problems.yaml:231`（第 8 题第 3 级提示（3）） | 经验分布函数「稳定在$F(x)$附近……确切的说法见[大数定律]」 | `law-of-large-numbers` 回指（对每个$x$，$F_n(x)$是频率）；格利文科-坎泰利定理不讲。 |
| `content/math/probability/expectation/problems.yaml`（第 8 题） | 公交间隔、班级人数：按时间、按人数平均会偏大 | `poisson-process` 第 5 步回指；第 6 题算泊松过程里的$\frac2\lambda$，不重做第 8 题。 |
| `content/math/probability/expectation/problems.yaml`（第 5 题） | 取非负整数值时$\E(X)=\sum_kP(X\ge k)$ | `conditional-expectation` 第 6 题引（题干写出式子）。 |
| `content/math/probability/continuous-distributions/problems.yaml`（第 6 题） | $\frac1{\pi(1+x^2)}$没有期望 | `functions-of-random-variables` 例 1（灯塔得出这个密度）、`moment-generating-functions` 第 1 步、`central-limit-theorem` 第 2 题回指。 |
| `content/math/probability/classical-probability/problems.yaml`（第 5 题） | 装信封，一封都没装对的概率 | `covariance` 第 6 题换成互送礼物、问期望和方差，题干说明不重复。 |
| `content/math/probability/bayes/lesson.md:52`、`problems.yaml`（第 5 题（1）） | 全概率公式对一列也成立；$P(A\mid B\cap C)$分两次缩小 | `markov-chains`（TODO.md:201）、`conditional-expectation`。 |
| `content/math/linear-algebra/matrix-powers/problems.yaml:127`（第 8 题第 3 级提示） | 「以后在[马尔可夫链]里……这个特征向量就是长期的分布」 | `markov-chains` 第 6 步旁白说一句「这个特征向量叫平稳分布」；`stationary-distributions` 第 2 步回指第 8 题。题目文字，不补标。 |
| `content/math/linear-algebra/matrix-powers/lesson.md:16`，`problems.yaml` 第 3 题 | 城区郊区人口，$\begin{pmatrix}0.8&0.3\\0.2&0.7\end{pmatrix}$长期城区占$0.6$ | `markov-chains`、`stationary-distributions` 旁白回指，不再用这两个矩阵（plan.md:2683）。 |
| `content/math/logic-sets/axiom-of-choice/lesson.md:100` | 「概率论的[维塔利集](…)（Vitali set）就是$[0,1)$里这样的集合」 | `vitali-set` 第 4 步回指；收尾按规矩 C 补标（第 5 节第 4 条）。 |
| `content/math/logic-sets/equivalence-relations/lesson.md:124`（例 2） | $x-y\in\Q$是等价关系，$[0]$、$[\sqrt2]$ | `vitali-set` 第 3 步回指，不重证；第 2 题不再问同类的判断（选项改成$V$的性质）。 |
| `content/math/logic-sets/countable-subsets/lesson.md:66` | $[0,1)$里的有理数能不重复、不遗漏地排成一列 | `vitali-set` 定理 1。 |
| `content/math/vector-calculus/polar-double-integrals/problems.yaml:108`–`:119`（第 7 题） | 正态密度的归一化、$\int e^{-ax^2}=\sqrt{\pi/a}$；参考解答链 `normal-distribution` | `normal-distribution` 第 1 步回指，不重算。 |
| `content/math/vector-calculus/change-of-variables/problems.yaml:85` 起（第 6 题） | $\iint e^{-(x^2+xy+y^2)}=\frac{2\pi}{\sqrt3}$，「多元正态分布的归一化常数就是这样算出来的」 | `multivariate-normal` 第 3 步回指，不重算这个积分。 |
| `content/math/analysis/weierstrass-approximation/lesson.md:33`–`:37`，`problems.yaml`（第 8 题） | 二项分布的期望、方差；「频率集中……大数定律的一个形式」「切比雪夫不等式」 | `inequalities` 第 4 步、`law-of-large-numbers` 旁白（规矩 C 不需要：那里是数学分析，概率论链接回去）。题目文字里的两个词不补标。 |
| `content/math/calculus/concavity/problems.yaml`（第 6 题） | $\ln x\le x-1$ | `entropy` 第 3 步旁白回指。 |
| `content/physics/thermal-physics/mean-free-path/lesson.md:45`–`:48`、`:108`，`problems.yaml`（第 6 题） | $\langle|\vb v_1-\vb v_2|^2\rangle$展开；自由程的$e^{-x/\lambda}$；$\lambda$是均值 | `linearity-of-expectation` 旁白和第 8 题；`exponential-distribution` 第 1 步旁白（参数记号对照）。 |
| `content/physics/thermal-physics/equipartition/problems.yaml`（第 8 题） | 大气里分子平均有$\kB T$的重力势能 | `exponential-distribution` 只当旁白（分子的高度是指数分布），不再问。 |
| `content/math/analysis/gamma-function/lesson.md:22` | $\int_0^\infty t^ne^{-t}\dd t=n!$ | `exponential-distribution` 第 6 题、`sums-of-random-variables` 第 5 题题干链过去。 |
| `content/physics/special-relativity/time-dilation/lesson.md:67`–`:73`、`length-contraction/lesson.md:55` | 缪子平均寿命$2.2\,\mu\mathrm s$、平均飞$10\,\mathrm{km}$ | `exponential-distribution` 第 8 题（题干给数）。 |
| `content/math/ode/separable/lesson.md:41`、`:43` | 指数衰减的半衰期$\frac{\ln2}{|k|}$ | `exponential-distribution` 第 6 步旁白；两边各自起名。 |
| `content/physics/quantum-mechanics/hydrogen-spectrum/problems.yaml:112`、`:118`（第 5 题） | 「交叉项平均为零……累积的偏转大约是一次的$\sqrt N$倍」「近似服从正态分布」 | `covariance#thm-variance-of-sum`、`random-walks#thm-rw-moments`、`central-limit-theorem` 兑现（TODO.md:188）。那道题的提示已有半句理由（plan.md:3012），不改（「我替你定的」）。 |
| `content/physics/analytical-mechanics/hamiltonian-chaos/lesson.md:123` | 「像随机游走（random walk）一样增长，$\langle p^2\rangle$大致随迭代次数线性增加」 | `random-walks` 定理 1 兑现；收尾按规矩 C 补标「随机游走」（第 5 节第 4 条）。 |
| `content/physics/thermal-physics/heat-conduction-diffusion/lesson.md:115` | 「一种随机游走（random walk，见[布朗运动与扩散]）……$t\propto L^2$」 | `random-walks` 定理 2 兑现；收尾按规矩 C 补标（第 5 节第 4 条）。 |
| `content/math/pde/heat-kernel/lesson.md:55` 一带 | $\sigma=\sqrt{2Dt}$的正态分布（偏微分方程的基础词） | `random-walks` 第 3 步旁白链过去；不补标（plan.md:2772）。 |

查过、和这一批无关的：`continuous-distributions:126` 误区 3「$F$连续推不出有密度，这里不举例」（这一批不举康托尔分布，以后再说）；数学分析 `integrable-functions` 第 7 题、`nested-intervals:80`（plan.md:2683 点名给 `vitali-set`、`sigma-algebras`：前者是黎曼可积的间断点，后者是$[0,1]$不可数的证明，两节只在第 6 题题干链 `uncountable-sets`，不另引）；热学 `chemical-potential` 第 3 题解答的「指数分布」是气压随高度的分布（plan.md:2772，不补标）。

### 4.3 记号约定

照 plan.md:2763–2769 和已写 14 节，这一批新加的：

- 两个随机变量：$P(X=x_j,\ Y=y_k)$（逗号读作「且」）；联合分布列$p_{jk}$；联合密度$f(x,y)$，必要时$f_{X,Y}$；边缘$f_X$、$f_Y$；条件$f_{X\mid Y}(x\mid y)$、$\E(X\mid Y=y)$、$\E(X\mid Y)$，带竖线的行内式照 plan.md:271 包花括号。
- 熵$H(X)$，写明对数的底（比特用$\log_2$，奈特用$\ln$）；$h(p)$只在 `entropy` 用。物理的$H$（焓、哈密顿量）由物理那边节首说明。
- 马尔可夫链：状态$1,\dots,m$；$m_{ij}={P(X_{n+1}=i\mid X_n=j)}$；$M$每列和为$1$；$\vb p_{n+1}=M\vb p_n$；平稳分布$\boldsymbol\pi$，$M\boldsymbol\pi=\boldsymbol\pi$（plan.md:2769）。$P$不记矩阵。
- 维塔利集$V$、$\ell(A)$、$A\oplus q$（plan.md:2769）。
- $(\Omega,\mathcal F,P)$；$\Pow(\Omega)$是幂集，和概率$P$分开说；$\sigma(\mathcal C)$。
- 指数分布速率$\lambda$，寿命$T$；平均寿命物理里常写$\tau=\frac1\lambda$；泊松分布、泊松过程也用$\lambda$（同一个意思）。不写$E(\lambda)$、$P(\lambda)$。热学平均自由程的$\lambda$是均值，`exponential-distribution` 旁白里对照一句。
- 正态分布$N(\mu,\sigma^2)$（「我替你定的」），$\varphi$、$\Phi$；标准化$Z=\frac{X-\mu}\sigma$。
- 协方差$\Cov(X,Y)$（宏已有），相关系数$\rho$（几个时$\rho_{XY}$）；样本平均$\bar X_n$（是随机变量，不是期望）。
- 矩母函数$M_X(t)$总带下标；$k$阶矩$\E(X^k)$。
- 多元正态$\vb X$、$\boldsymbol\mu$、$\Sigma$、$A\T$（宏`\vb`、`\T`已有）。
- 和$S_n=X_1+\cdots+X_n$；泊松过程的$N(t)$、间隔$T_k$、到达时刻$S_n$；随机游走$S_n$、步$X_k=\pm1$，$q=1-p$。
- 套括号的$\E$、$\Var$、$\Cov$、$P$写`\bigl(` `\bigr)`（plan.md:2768），收尾用脚本扫。
- 宏：不加新宏（`\Cov`、`\E`、`\Var`、`\vb`、`\T`、`\Pow`、`\dd`、`\dv`已有）。

### 4.4 术语表总表与扫补标的排除表

进表 40 条（49 → 89）。`definedIn` 是本批的节的，写那一节的写稿员加条目；两条已有锚点的由第一个用到的写稿员加（`continuity-of-probability` 由 `exponential-distribution`，`standardization` 由 `normal-distribution`），收尾核。

- `entropy`：`information-entropy`（`def-information-entropy`）
- `linearity-of-expectation`：`linearity-of-expectation`（`thm-linearity`）
- `markov-chains`：`markov-chain`、`markov-property`（都是 `def-markov-chain`）、`transition-probability`、`transition-matrix`（都是 `def-transition-matrix`）、`n-step-transition-probability`（`def-n-step-transition`）
- `vitali-set`：`vitali-set`（`def-vitali-set`）
- `sigma-algebras`：`sigma-algebra`（`def-sigma-algebra`）、`probability-space`（`def-probability-space`）
- `stationary-distributions`：`stationary-distribution`（`def-stationary-distribution`）
- `exponential-distribution`：`exponential-distribution`（`def-exponential-distribution`）
- 已有锚点、这一批进表：`continuity-of-probability` 概率的连续性 continuity of probability（`definedIn: math.probability.distribution-functions`，`anchor: thm-continuity-of-probability`；简介写两种单调的情形）；`standardization` 标准化 standardization（`definedIn: math.probability.variance`，`anchor: def-standardization`；简介写「随机变量有方差、标准差$\sigma>0$时，$\frac{X-\mu}\sigma$；期望$0$、方差$1$」，不写「离散型」，`normal-distribution` 起用在连续型上也对）
- `inequalities`：`markov-inequality`、`chebyshev-inequality`
- `joint-distributions`：`joint-distribution`、`joint-probability-mass-function`（`def-joint-pmf`）、`joint-density`（`def-joint-density`）、`marginal-distribution`（`def-marginal`）、`independent-random-variables`（`def-independent-rv`）
- `normal-distribution`：`normal-distribution`、`standard-normal-distribution`（`def-standard-normal`）
- `poisson-distribution`：`poisson-distribution`
- `conditional-expectation`：`conditional-distribution`、`conditional-expectation`、`law-of-total-expectation`（`thm-total-expectation`）
- `covariance`：`covariance`、`correlation-coefficient`、`uncorrelated`（`def-uncorrelated`）
- `sums-of-random-variables`：`convolution-formula`（`thm-discrete-convolution`）
- `law-of-large-numbers`：`law-of-large-numbers`（`thm-weak-lln`）
- `moment-generating-functions`：`moment-generating-function`（`def-mgf`）、`moment`（`def-moment`）
- `multivariate-normal`：`multivariate-normal-distribution`（`def-multivariate-normal`）、`covariance-matrix`（`def-covariance-matrix`）
- `poisson-process`：`poisson-process`
- `central-limit-theorem`：`central-limit-theorem`（`thm-clt`）、`de-moivre-laplace-theorem`（`thm-de-moivre-laplace`）
- `random-walks`：`random-walk`（`def-random-walk`）

原定 15 条（plan.md:2759）里全概率公式、贝叶斯公式已随 `bayes` 进表，其余 13 条都在上面；多出来的 27 条是新调研的 13 节和 `markov-property`、两条已有锚点的。中学基础词（别的领域借用不补标，plan.md:2762）：正态分布、标准正态分布（课本有）、条件概率已有；指数分布、泊松分布、协方差等都不算。

只加锚点（第二节当名词用到时进表、补标；写完按实际用法再数一遍，plan.md:248）：信息量、首尾相接的平移、生成的$\sigma$代数、博雷尔集、正则链、半衰期、两条函数变换的定理、泊松定理、3σ 原则、均值向量、标准正态向量、依概率收敛、伯努利大数定律、强度、赌徒破产、各定理段。只括注、不起名：二元熵函数、相对熵、集卡问题、查普曼-科尔莫戈罗夫方程、柯西分布、埃尔朗分布、切尔诺夫界、圆概率误差、周期、分第一步讨论、测度。先验、后验（`bayes` 只加锚点）这一批不用。

「相互独立」的标法：说事件的标 `math.probability.independent-events`（照旧），说随机变量的标 `math.probability.independent-random-variables`；「独立地重复」照 plan.md:247 仍标前者。`entropy` 第 5 步和 `exponential-distribution` 第 2 步写的是每一对事件独立，标前者。

**扫补标的排除表**（按整词判断；收尾扫全站、写代码的会话扫跨领域时用）：

- 「熵」：热学的熵、熵增、等熵、熵变（`physics.thermal-physics.entropy` 等）都不是信息熵；信息熵只标概率的意思。
- 「矩」：「矩阵」（「二阶矩阵」里的「阶矩」不算）、「力矩」「磁矩」「电偶极矩」「电四极矩」「惯性矩」「矩形」都不是`moment`；只标「$k$阶矩」「二阶矩」（说$\E(X^2)$时）。
- 「相关」「不相关」：日常的「相关」「有关」「与路径无关」，线性代数的「线性相关」「线性无关」，常微分方程 `eigen-solutions` 的「不相关」（写稿时核意思）都不标；只标概率的「不相关」「相关系数」。
- 「卷积」：偏微分方程、常微分方程各标各的；概率论里只标「卷积公式」。
- 「泊松」：泊松方程（偏微分方程、电磁学）、泊松括号、泊松定理（分析力学的）、泊松亮斑都不是。
- 「马尔可夫」：「马尔可夫链」和「马尔可夫不等式」是两条，长词优先。
- 「转移」：「热量转移」「能量转移」不是；只标「转移概率」「转移矩阵」。
- 「平稳」：物理的「平稳流动」「平稳运动」（牛顿力学 `bernoulli` 等）不是。
- 「边缘」：膜、平板、圆盘的「边缘」（偏微分方程、微分几何很多处）不是；只标「边缘分布」「边缘密度」「边缘分布列」。
- 「指数分布」：热学 `chemical-potential` 第 3 题解答（气压随高度）不是（plan.md:2772）。
- 「博雷尔」：拓扑的「海涅-博雷尔定理」不是。
- 「标准化」：全站别处 0 处；概率里「标准正态」不算「标准化」出现。
- 「正态分布」：别的领域按中学基础词，不补标（`polar-double-integrals` 第 7 题、`hydrogen-spectrum` 第 5 题、偏微分方程 `fourier-inversion:22`、`heat-kernel:55`）。
- 「随机游走」：别的领域的正文按规矩 C 补标（第 5 节第 4 条）；题目文字可标可不标。
- 「大数定律」「切比雪夫不等式」：数学分析 `weierstrass-approximation` 第 8 题是题目文字，不补。
- 「期望的线性性」「马尔可夫不等式」「大数定律」在 `expectation:93`、`variance:123`、`probability-axioms:16` 都是「见」某节的链接文字，不补。
- 「回归」：线性代数 `least-squares` 的「回归」是最小二乘的意思，和高尔顿的「向平均回归」都不是术语，不标。
- plan.md:2774 原有的各条照旧（事件、频率、独立、期望、平均值、分布、密度、方差、排列组合、不相容）。

### 4.5 物理那边会按名字引的（批次 30：量子力学、热学统计力学）

| 概念 | 锚点 | 备注 |
| --- | --- | --- |
| 期望（离散、连续），「期望值就是$\E(X)$」 | `expectation#def-expectation`、`continuous-distributions#def-continuous-expectation` | 已写；量子力学的$\langle x\rangle$在 `expectation` 误区 3 对过。 |
| 方差、标准差、$\E(X^2)\ge[\E(X)]^2$ | `variance#def-variance`、`#thm-variance-formula`；连续型在 `continuous-distributions#def-continuous-expectation` | 已写；不确定关系的$\Delta x$按标准差。 |
| 两个随机变量的函数的期望、独立时$\E(XY)=\E(X)\E(Y)$ | `covariance#thm-function-expectation-2d`、`#thm-independent-product` | 平均自由程一类的$\langle\vb v_1\cdot\vb v_2\rangle=0$。 |
| $\sqrt N$定律（和的方差、平均数的标准差$\frac\sigma{\sqrt n}$） | `covariance#thm-variance-of-sum` | 热学 `fluctuations` 的相对涨落；要用就加前置（第 6 节第 4 条）。 |
| 信息熵、均匀时最大、独立时相加 | `entropy#def-information-entropy`、`#thm-max-entropy`、`#thm-entropy-additive` | 热学 `statistical-entropy`；物理用$\ln$，单位按$\kB$。熵的两个 id 各标各的。 |
| 大数定律、频率趋于概率 | `law-of-large-numbers#thm-weak-lln`、`#thm-bernoulli-lln` | 热学 `stirling-approximation`「大数统计」。 |
| 中心极限定理、棣莫弗-拉普拉斯 | `central-limit-theorem#thm-clt`、`#thm-de-moivre-laplace` | 多重性集中在最可能的宏观态附近。 |
| 正态分布、标准正态、参数就是期望和方差、3σ | `normal-distribution#def-normal-distribution`、`#def-standard-normal`、`#thm-normal-moments`、`#thm-three-sigma` | 热学 `maxwell-speed-distribution`（已挂）、量子力学的高斯波包。 |
| 随机变量的独立、联合密度 | `joint-distributions#def-independent-rv`、`#def-joint-density`、`#thm-independence-criteria` | 麦克斯韦分布三个速度分量独立。 |
| 单调变换的密度 | `functions-of-random-variables#thm-monotone-transform` | 由速度分布求速率、能量的分布（球坐标那一步是物理自己的）。 |
| 多元正态、协方差矩阵 | `multivariate-normal#def-multivariate-normal`、`#thm-mvn-uncorrelated` | 需要时。 |
| 泊松分布、期望等于方差、泊松定理 | `poisson-distribution#def-poisson-distribution`、`#thm-poisson-moments`、`#thm-poisson-limit` | 计数的涨落（散粒噪声）、光子计数。 |
| 泊松过程、间隔是指数分布 | `poisson-process#def-poisson-process`、`#thm-interarrival-exponential` | 放射性计数。 |
| 指数分布、平均寿命$\frac1\lambda$、无记忆、半衰期 | `exponential-distribution#def-exponential-distribution`、`#thm-exponential-moments`、`#thm-exponential-memoryless`、`#def-half-life` | 量子力学 `wkb-approximation` 的$\alpha$衰变、跃迁的寿命；物理常记$\tau$。 |
| 矩母函数、各阶矩 | `moment-generating-functions#def-mgf`、`#thm-mgf-moments`；第 7 题是配分函数 | 热学 `partition-function`、`fluctuations`：$\ln Z$对$\beta$的导数。 |
| 随机游走、$\E(S_n^2)=n$、扩散$\E(x^2)=2Dt$、正态近似 | `random-walks#def-random-walk`、`#thm-rw-moments`、`#thm-rw-diffusion` | 热学 `brownian-motion`（已挂 `random-walks`）。 |
| 条件期望、全期望公式 | `conditional-expectation#def-conditional-expectation`、`#thm-total-expectation` | 需要时。 |
| 马尔可夫链、平稳分布 | `markov-chains#def-markov-chain`、`stationary-distributions#def-stationary-distribution` | 热学若讲细致平衡（`stationary-distributions` 第 6 题）。 |

记号相撞（plan.md:2706 说由物理那一批在节首说明）：$\lambda$（速率 / 波长 / 平均自由程）、$\tau$、$H$（熵 / 焓 / 哈密顿量）、$\Phi$（标准正态分布函数 / 磁通、势）、$\varphi$、$M$、$\Sigma$、$\rho$（相关系数 / 密度）、$N(t)$。

---

## 5. 收尾要动的已写小节

1. `content/math/probability/_domain.yaml`：术语表加第 4.4 节的 40 条，加在末尾、原有 49 条不动；由各节写稿员随写随加，收尾核 `definedIn`、锚点、简介字数（$\le60$）和简介照字面有没有反例。宏不改。「无记忆性」`memorylessness`的简介照第 6 节第 3 条的决定改。
2. 本领域补标（同领域，改到的节退回 `written`、随这一批复核；用 Edit 改，plan.md:282）：
   - `distribution-functions`：「概率的连续性」在定理 2 的标签里（`:43`，「定理 2（概率的连续性，continuity of probability）」，标签里标）、「分布函数的性质」一块第一次出现处（定理 3 的证明里）；题目文字（`problems.yaml:189` 等）可标可不标。另加第 3 条的锚点。汉字不变，`minutes` 不变。
   - `variance`：「标准化」在 `:61` 起名处（定义段里被起名的词本身，标）、例 2 那一块第一次出现处（`:121`）；`:63` 和`:61`同一块，不标。汉字不变。
   - `probability-axioms`：`:43` 的「$\sigma$代数」标 `sigma-algebra`（后面的链接文字只当节名，不动）。汉字不变。
   - 其余已写 11 节和 `bayes` 不动（「期望的线性性」「大数定律」「马尔可夫不等式」的链接都是「见」，不补；`random-variables:36`、`:38` 不改，见第 4.2 节）。
3. `content/math/probability/distribution-functions/lesson.md:66`「反过来，满足这四条的函数都是某个随机变量的分布函数……」前面加一行`::anchor{id="thm-cdf-converse"}`（TODO.md:207）。这一段以句号结束、不引出行间公式，可以直接当卡片。和第 2 条一起改，只退回一次。加了以后把 `functions-of-random-variables` 讲解第 3 步和第 7 题里链 `distribution-functions` 整节的两处改成`#thm-cdf-converse`（写稿时锚点还不存在，已审的目标节会检查锚点，所以写稿时先链整节）。
4. 跨领域补标（批次 11 的规矩 C，`status` 不动，写代码的会话起的 agent 做、另一个核对）：
   - 分析力学 `hamiltonian-chaos:123`「随机游走（random walk）」标 `math.probability.random-walk`。
   - 热学 `heat-conduction-diffusion:115`「随机游走（random walk，见[布朗运动与扩散](…)）」同上。
   - 逻辑与集合 `axiom-of-choice:100`：链接文字「维塔利集」在句子里当名词用，照 plan.md:248 在链接前写出这个词再标，改成「概率论的:term[维塔利集]{id="math.probability.vitali-set"}（Vitali set）就是$[0,1)$里这样的集合（见[维塔利集](lesson:math.probability.vitali-set)）」一类的写法，多 4 个汉字左右，写稿时数一遍 `minutes`。
   - 别的新词在别的领域网页看得见的正文里没有（第 4.4 节逐个 grep 过：「协方差」「相关系数」「条件分布」「联合分布」「概率空间」「依概率」「转移概率」「转移矩阵」「矩母」「均值向量」「协方差矩阵」「卷积公式」在别的领域 0 处）。
5. 不用动的（核过）：`expectation:93`、`variance:123`、`probability-axioms:16`、`distribution-functions/problems.yaml:231` 的链接（都是「见」某节，目标 id、标题都不改）；`matrix-powers/problems.yaml:127` 链 `markov-chains`（题目文字）；`polar-double-integrals/problems.yaml:119` 链 `normal-distribution`（参考解答）；`bayes`（TODO.md:86–87 的两条原有问题这一批不碰 `bayes`，照旧留着）。
6. 写代码的会话写回 plan.md 时：批次 27 那一项里 `poisson-process` 层级 15、`moment-generating-functions` 挂 `taylor-series`、`central-limit-theorem` 挂 `normal-distribution`、`sums-of-random-variables` 不加 `exponential-distribution`（plan.md:2611）的说法，照这份的改动对照，原文不改；`docs/cs-plan.md:321` 的「概率论（35 节）写了 14 节」那一句随这一批的写回改。

---

## 6. 要用户定的事

撤不回的排前面。

**第 1 条　`random-walks` 拆不拆（拆就是新 id，撤不回）**

- 甲（推荐）：不拆。默认写法（$p\ne q$的破产概率放第 5 题，扩散只写一段，例 1 写短）估 29–30 分钟；写出来仍超，先照第 3.21 节的退路压，压不下来再报写代码的会话、按乙拆。理由：goal 的三件事在一节里互相用得上（破产问题要用位移的分布说「迟早停下」，扩散要用$\sqrt n$），拆开以后两节都偏薄；不建新 id，21 节写完领域就收口。
- 乙：现在就拆出 `gamblers-ruin`「赌徒破产问题」，goal「会用分第一步讨论求随机游走到达边界的概率和平均步数。」，挂 `random-walks`、`conditional-expectation`（第 19 层，叶子）；`random-walks` 的 goal 改成「会求一维简单随机游走的位移分布，并看出它和扩散的联系。」，前置只留 `central-limit-theorem`（层级 18 不变，热学 `brownian-motion` 19 不变）。各估 24–26 分钟，22 节、约 610 分钟。
- 撤回：甲随时能改成乙（还是大纲）；乙的新 id 一写成就撤不回。

**第 2 条　本领域 8 处前置改动（能撤）**

- 甲（推荐）：照第 2.3 节全改，随这一批的大纲一次落盘。理由：每一条都是讲解要用、现在链上没有的东西（`sigma-algebras` 要兑现的两条定理、`normal-distribution` 的方差、`poisson-distribution` 的期望和方差、`conditional-expectation` 的随机个数之和、`moment-generating-functions` 的正态分布），或是改了以后变多余要去掉的；层级只变一个没有下游的叶子。
- 乙：只改讲解必需的三条（`sigma-algebras`、`normal-distribution`、`poisson-distribution`），其余不改。代价：`sums-of-random-variables` 只能用均匀分布、二项分布举例，`moment-generating-functions` 没有正态分布，`central-limit-theorem` 要自己算标准正态的矩母函数，`poisson-process` 讲间隔独立时链上没有随机变量的独立。
- 撤回：能撤，都是大纲的前置。

**第 3 条　「无记忆性」的简介要不要补指数分布（能撤）**

- 甲（推荐）：补。现在的简介只写几何分布（「$X$服从几何分布时，对非负整数$m$、$k$有……」，批次 27 定的「简介只写几何分布的式子」），`exponential-distribution` 定理 3 起要在连续型上标这个 id。改成在末尾加一句「指数分布对非负实数也有同样的式子」（写稿时数字数，$\le60$），只动 `_domain.yaml`，`discrete-distributions` 不退回。先例是批次 27 补改「简正模」「开集」等的做法（plan.md:251）。
- 乙：不补，`exponential-distribution` 的定理名里只括注 memorylessness、不标这个 id。浮窗少一种用法，可「无记忆性」在 `poisson-process` 又要用，到处不标不自然。
- 丙：不补简介，照「特征线」的先例照标原 id（简介按定义节写，后面的节自己的锚点段扩充）。
- 撤回：能撤，只改一个简介。

**第 4 条　物理大纲的三条前置这一批改不改（能撤）**

- 甲（推荐）：不改，写进交给批次 30 的话（第 2.4 节），由那一批的调研定。理由：要不要用$\sqrt N$定律、要不要讲独立的速度分量，是物理那几节怎样写的事；三条试算都是 0 节。
- 乙：随这一批的大纲一起改（热学 `fluctuations` 的 `variance` 换成 `covariance`，`statistical-entropy` 加 `entropy`，`maxwell-speed-distribution` 加 `joint-distributions`）。
- 撤回：能撤。

**第 5 条　第 1 波 10 节一次发还是分两次（能撤）**

- 甲（推荐）：分两次，每次 5 节（第 1 节里的分法），第二次照第一次「写下来以后」的记录调整交代。理由：批次 28 一波最多 6 节，审查和合并的工作量按节数涨；这 10 节互不为前置，晚发一半不耽误第 2 波（第 2 波要的是 `joint-distributions`、`linearity-of-expectation`、`markov-chains`、`vitali-set`，都在前一半；`poisson-distribution`、`exponential-distribution` 只有 `sums-of-random-variables` 要）。
- 乙：10 节一次发。
- 撤回：能撤。

我替你定的（不进上面的单子，写在正文里）：$N(\mu,\sigma^2)$的记法；`random-variables:36`、`:38` 不改原句，只由 `sigma-algebras` 给出可链的定理；`distribution-functions:66` 加锚点；`hydrogen-spectrum` 第 5 题不改；先验、后验这一批不用；正则链、博雷尔集、半衰期只加锚点；`markov-property` 进表；民调不讲不放回抽样的修正；选择题字母表（第 3.0 节）。

---

## 7. 和线索的对照

| 线索 | 结果 |
| --- | --- |
| 「概率论第二批」8 节（`entropy`、`linearity-of-expectation`、`markov-chains`、`vitali-set`、`sigma-algebras`、`stationary-distributions`、`exponential-distribution`、`inequalities`），起草时照决定稿再核讲什么、退路，再进术语（TODO.md:183；plan.md:2499、:2759、:2863） | 照做：原稿丢了，各节按线索重排（第 3 节）；原定的 13 条术语都进表（第 4.4 节）；分钟数和原估比见第 1 节（`sigma-algebras`、`stationary-distributions`、`exponential-distribution` 各多 2–3 分钟，理由写了）。 |
| 拆分：`expectation` 拆出 `linearity-of-expectation`、`continuous-distributions` 拆出 `exponential-distribution`、`markov-chains` 拆出 `stationary-distributions`、`sigma-algebras` 拆出 `vitali-set`，维塔利集排在前面（plan.md:2545–:2552、:2611） | 照旧，没有再拆。 |
| 「讨论过、不加的前置」（`joint-distributions`、`functions-of-random-variables`、`sums-of-random-variables`）起草时再试算（TODO.md:184；plan.md:2611） | 试算了（第 2.5 节）：`joint-distributions` 改挂指数分布推后 11 节，不改；`functions-of-random-variables` 改挂只变它自己，不改；`sums-of-random-variables` 加指数分布 0 节，**改成加**（再加泊松分布）。和原记录不一样的只有最后这条，理由在第 2.3 节。 |
| 已写的小节指向第二批的各处，起草时再核（TODO.md:185；plan.md:2683 列的：`bayes` ← `equivalence-relations:83`、`matrices` 第 8 题；`entropy` ← plan.md:1886、`concavity` 第 6 题；`markov-chains`、`stationary-distributions` ← `matrix-powers:16`、`:38`、`:105`、第 3、8 题和 `matrices` 第 8 题；`vitali-set`、`sigma-algebras` ← `equivalence-relations` 例 2、`integrable-functions` 第 7 题、`nested-intervals:80`、`axiom-of-choice`、`countable-subsets`；`linearity-of-expectation` ← `mean-free-path:45`–`:48`；`exponential-distribution` ← `mean-free-path` 第 6 题、`:108`、`equipartition` 第 8 题、`gamma-function:22`、`time-dilation:67`–`:73`、`length-contraction:55`、`separable:41`、`:43`；`inequalities` ← `weierstrass-approximation:37`、第 8 题） | 逐条在现在的文件里核过，落在第 4.2 节。行号变了的：`matrix-powers:38`、`:105` 是两个证明块的开头，接住的是 `#thm-dominant`、`#thm-power`；`axiom-of-choice:94` 现在是 `:100`。`bayes` 那两条已随 `bayes` 写了，不归这一批。`integrable-functions` 第 7 题、`nested-intervals:80` 只当旁白，没有要接的。 |
| 第二批的词，扫补标的排除表到那一批再列（TODO.md:186；plan.md:2774） | 第 4.4 节。 |
| 第 14–18 层另外 13 节再调研（TODO.md:187） | 这份就是；新的 13 节和原来 8 节一起排成 5 波。 |
| √N 那几处（`hydrogen-spectrum` 第 5 题第 2 级提示、`hamiltonian-chaos:123`、`heat-conduction-diffusion:115`）概率论第二批兑现（TODO.md:188；plan.md:2681） | `covariance#thm-variance-of-sum`、`random-walks#thm-rw-moments`、`#thm-rw-diffusion` 兑现；后两处正文收尾按规矩 C 补标「随机游走」（第 5 节第 4 条）；`hydrogen-spectrum` 的提示已有半句理由，不改。 |
| `entropy`：信息熵另起 id，和热学的熵分开（TODO.md:196；plan.md:1886） | `information-entropy`；热学的熵按规矩 C 标热学的 id；排除表有这一条。 |
| `sigma-algebras`：写清$\Pow(\Omega)$和$P$；说开集按规矩 C 标 `math.topology.open-set`；挂 `uncountable-sets`；兑现 `random-variables:36`、`:38`，给出可链的定理；进表后补标 `probability-axioms:43`；概率的连续性第二次用到就进表（TODO.md:197；plan.md:2710、:2916） | 全照做（第 3.5 节、第 5 节第 2 条）。为了兑现 `:38`，加前置 `distribution-functions`（线索没说，第 2.3 节）。概率的连续性在 `sigma-algebras` 例 2、`exponential-distribution`、`random-walks` 用到，进表。 |
| `vitali-set`：链 `axiom-of-choice`、`countable-subsets` 的锚点；plan.md:2488 交给它的照旧（选择公理写成选择函数存在，策梅洛的说法，例 1 的极大集合，`thm-injection-countable`、`thm-rationals-countable`、`:66`、可数并）；不说成用佐恩引理取（plan.md:2458）；在$[0,1)$上首尾相接地平移（plan.md:2775 第 18 条） | 照做（第 3.4 节）。`thm-injection-countable` 这一节用不上（排成一列直接用 `:66`），`#thm-union-countable` 在第 6 题。 |
| `poisson-distribution`、`moment-generating-functions` 以 `taylor-series` 为前置，记号照批次 21（TODO.md:199；plan.md:1548） | `poisson-distribution` 照旧直接挂；`moment-generating-functions` 改挂以后 `taylor-series` 经 `poisson-distribution` 仍在链上，直接的那条因为多余去掉（第 2.3 节）。和原话字面不一样，意思（链上有泰勒级数）照旧。 |
| 概率论的$p$、$f$、$\mu$、$F$、$\Omega$、$P$和物理的记号相撞时由那一批在节首说明（TODO.md:200；plan.md:2706） | 照旧，第 4.5 节补了这一批新加的会撞的记号。 |
| `markov-chains` 要用$P(A\mid B\cap C)$时引 `bayes` 第 5 题（1）或当场说明（TODO.md:201；plan.md:2913） | 引 `bayes` 第 5 题（1）（第 3.3 节第 5 步）。 |
| `linearity-of-expectation`、`functions-of-random-variables`：回指 `continuous-distributions:56`（现在是 `:58`）、别另立不一致的定义；`expectation` 只以链接提到线性性（TODO.md:202；plan.md:2914） | `linearity-of-expectation` 只讲离散型、不立连续型的定义，一般情形交给 `covariance`（它在 `continuous-distributions` 的链上）；`functions-of-random-variables` 第 4 步和第 6 题对单调的$g$证明两种算法一致。`expectation:93` 不补标。 |
| `functions-of-random-variables`、`exponential-distribution`、`normal-distribution`：密度约定，无界的密度要重述（TODO.md:203；plan.md:2915） | `functions-of-random-variables` 第 1 步重述；指数分布只在$0$处跳、正态处处连续，满足原约定，各节说一句或不用说。 |
| `normal-distribution`、`central-limit-theorem` 要标「标准化」：先给 `variance#def-standardization` 进表（TODO.md:204） | 进表，`variance` 补标、退回复核（第 5 节第 2 条）。 |
| `exponential-distribution`：说清无穷次重复的样本空间；`continuous-distributions` 例 2 已说均匀分布没有无记忆性（TODO.md:205；plan.md:2917） | 第 3.7 节第 2、5 步。 |
| `inequalities` 兑现 `variance` 例 2，可以回指（TODO.md:206） | 第 3.9 节第 3 步和例 2。 |
| `distribution-functions:60`（现在是 `:66`）没有锚点，要直接链就先加（TODO.md:207；plan.md:2917） | `functions-of-random-variables` 要链，收尾加 `thm-cdf-converse`（第 5 节第 3 条）。 |
| 只加锚点的词第二节当名词用到时进表（TODO.md:304）：事件、概率、随机变量、概率分布、杨辉三角、$\E(g(X))$那条定理、标准化、概率的连续性 | 标准化、概率的连续性进表；其余仍是中学基础词或这一批没当名词新用（随机变量、事件、概率照旧只括注）。 |
| 马尔可夫链按列（plan.md:2769、:2775 第 14 条） | 照做；说一句很多书按行。 |
| 标题「σ 代数与概率空间」（plan.md:2775 第 15 条） | 不改。 |
| 熵$H(X)$写明对数的底；$(\Omega,\mathcal F,P)$；$V$、$\ell(A)$、$A\oplus q$；指数分布用速率$\lambda$（plan.md:2769） | 照做（第 4.3 节）。 |
| 只括注、不起名的单子里的柯西分布、测度、矩、几乎必然（plan.md:2761） | 柯西分布、测度照旧只括注；**矩**在 `moment-generating-functions` 起名、进表（goal 要「各阶矩」）；几乎必然这一批不用（`law-of-large-numbers` 说「几乎每一串」，不起名）。 |
| 中学基础词：正态分布算，指数分布不算（plan.md:2762） | 照做。 |
| 随机变量的独立、和的方差、正态分布、大数定律以前只提前提到（plan.md:2706） | 这一批分别在 `joint-distributions`、`covariance`、`normal-distribution`、`law-of-large-numbers` 起名。 |
| `sigma-algebras` 同一节出现$\Pow(\Omega)$和$P$，到时写清（plan.md:2133） | 第 3.5 节第 2 步。 |
| `equivalence-relations` 给 `sigma-algebras` 准备了$x-y\in\Q$的等价类（plan.md:1840、:1891） | 现在由 `vitali-set` 用（维塔利集拆到前面以后），回指例 2。 |
| `indexed-families`：「可数并」起名在 `#def-family-union-intersection`，概率论正文要用「集族的并」「任意并」就进表（plan.md:1981） | `sigma-algebras` 只用「可数并」（链上已起名），不用「任意并」作术语（第 7 题的「任意并」只是题目里的说法，不进表）。 |
| `markov-chains` 说一句 `matrix-powers` 第 8 题的特征向量就是平稳分布（plan.md:2683） | 第 3.3 节第 6 步。 |
| `bayes` 是批次 27 之后并进来的，和第二批原来的安排有没有要接的 | 接的有三处：`markov-chains` 的$\vb p_{n+1}=M\vb p_n$用 `bayes#thm-total-probability`（原来 `markov-chains` 挂 `bayes` 就是为了这个，plan.md:2582）和第 5 题（1）；`conditional-expectation` 的全期望公式由全概率公式推广、事件形式照 `bayes:52`「一列也行」；`bayes` 的先验、后验只加了锚点，这一批不用。`bayes` 自己不动（TODO.md:86–87 的两条原有问题照旧）。 |
| 下一批要写量子力学、热学统计力学，用到期望、方差、熵、大数定律、中心极限定理、正态分布、泊松分布、随机游走；每节写明交给下游什么 | 第 4.5 节的表；各节讲解主线里的锚点名就是交给下游的。 |
| 计算机的信息论以 `math.probability.entropy` 为前置，不重讲（`docs/cs-plan.md:316`） | `entropy` 讲到香农的编码定理（只叙述），够信息论接着用。 |

不一致的（用户批的时候留意）：

- `sums-of-random-variables` 加指数分布：原记录是「讨论过、不加」，这份改成加（理由在第 2.3 节）。
- `moment-generating-functions` 不再直接挂 `taylor-series`（仍在链上）。
- 「矩」由只括注改成起名、进表。
- 这些线索都没说、我补的：`sigma-algebras` 加 `distribution-functions`、`normal-distribution` 加 `integration-by-parts`、`poisson-distribution` 的 `discrete-distributions` 换成 `variance`、`conditional-expectation` 加 `linearity-of-expectation`、`poisson-process` 改挂、`central-limit-theorem` 去掉 `normal-distribution`；`markov-property` 进表；`distribution-functions:66` 加锚点。

---

## 8. 没查到、拿不准的地方

- 原来的决定稿（`b27/decisions-probability.md`）不在这台机器上；8 节的原安排只能从 plan.md 留下的拆分记录（每节几分钟、讲什么的一两句）和术语单子里看出来，原稿每节的例题、题目、退路没法核。
- 分钟数是照第一批的读速估的；30 分钟的 4 节最容易超，`random-walks` 尤其（第 6 节第 1 条）。
- 史实里拿得准、写进了草案的：伯努利《猜度术》1713 年（身后出版）；棣莫弗 1733 年用正态近似二项分布；拉普拉斯 1812 年《概率的分析理论》；高斯 1809 年用正态描述误差；比奈梅 1853、切比雪夫 1867；布丰 1777 年发表投针问题；博特基维茨 1898 年的马踢数据（200 个军团年里 109、65、22、3、1）；马尔可夫 1906 年提出链、1913 年分析《叶甫盖尼·奥涅金》；皮尔逊 1905 年在《自然》上起「随机游走」的名字；爱因斯坦 1905 年的布朗运动；维塔利 1905 年；勒贝格 1902 年的测度论；希尔伯特 1900 年的第六问题；柯尔莫哥洛夫 1933 年的公理化；香农 1948 年；高尔顿 1886 年的身高回归；布林、佩奇 1998 年的 PageRank、阻尼$0.85$；埃尔朗 1909 年研究电话来话；双色球头奖$\frac1{17721088}$（$\binom{33}6\times16$）；碳-14 半衰期约 5730 年、碘-131 约 8 天。
- 史实、数据拿不准，写稿时核或改成稳妥的说法：
  - 马尔可夫数出的比例（元音约$43.2\%$，元音后元音约$0.128$、辅音后元音约$0.663$）：常被引用，来源没法核；正文写「设」，或只说「大约」。
  - 卢瑟福和盖革 1910 年：2608 个时段、平均约$3.87$个；各$k$的频数表（57、203、383……）拿不准，不列。
  - 拉扎里尼 1901 年：3408 次、压线 1808 次、针长与线距$5:6$——常被引用，有人怀疑是编的；第 7 题照这个说法出，写稿时拿不准就改成「有人报告」。
  - 伯努利算出$25550$次：常被引用，具体条件（$\frac35$、$\frac1{50}$、$1000:1$）拿不准就只问切比雪夫的那一问。
  - 蒙特卡洛赌场 1913 年 8 月连出 26 次黑：广为流传，细节（日期、谁输了多少）不写。
  - 卡尼曼和特沃斯基的「两家医院」题（15 和 45 个婴儿、男婴超过$60\%$）：题目的数字照通行的说法，发表年份不写。
  - 飞行教练的故事：卡尼曼讲过（以色列空军），年代不写。
  - 高尔顿 1888 年提出「相关」（co-relation）：大致对，年份拿不准就不写。
  - 马科维茨 1952 年的投资组合理论：拿得准，但不必写年份。
  - 波利亚 1921 年的回返定理：拿得准；「醉汉回家、醉鸟回不了巢」常说是角谷静夫的话，不写人名。
  - 伯特兰 1887 年的计票问题：拿得准年份，「反射原理」是后人的叫法，只说办法。
  - 索洛维 1970 年（不用选择公理造不出不可测集）：大致对，只写「这是集合论的定理，这里不证」。
  - 巴拿赫 1923 年左右证明直线上有限可加、平移不变的「长度」可以延拓到所有子集：大致对，第 7 题只说「这里不证」。
  - 本福特 1938、纽科姆 1881：大致对。
  - 十二个随机数相加减 6 的老办法：确有其事，不写是谁、哪年。
  - 十二球称重谜题的来历、哪一年流行：不写。$(3^n-3)/2$这个式子没有用脚本验证，第 7 题不问它，只问「十三个球会出什么问题」的方向。
  - 摩尔斯电码按印刷厂的铅字数定长短：常说，拿不准，只当候选、不写进正文。
  - 埃德加·艾伦·坡、猴子打字（博雷尔 1913「无限猴子」）：只泛说。
  - 太阳里光子走出来要几万到几十万年：估计差得很远，第 8 题写明「按题给的数」。
  - 人类基因组 A、T 约各$30\%$：大致对（GC 含量约$41\%$），写「设」。
  - 男性色盲约$8\%$、女性约$0.5\%$（北欧人群）：大致对，写「设」。
  - 新生儿体重$N(3.3,0.5^2)$千克、智商量表均值 100 标准差 15：大致对，写「设」。
  - 六西格玛的$1.5\sigma$偏移、百万分之$3.4$：摩托罗拉的约定，拿得准。
  - 民调「约 1000 人、$\pm3\%$」：通行的说法。
- 草案里的数都用脚本算过（`nums.mjs`、`more.mjs`）；写稿时再算一遍，并和这一批、链上已写小节的数对一遍（第 3.0 节）。改过的几处：`entropy` 第 4 题原想用参数$\frac12$（答案$2$，和例 1 撞）；`inequalities` 第 1、3、4 题的数原来和 `continuous-distributions` 例 1、`bayes` 第 4 题撞；`linearity-of-expectation` 例 2 原想用电梯（物理那边用得多）；`markov-chains` 第 4 题原来的答案$0.3125$和 `bayes` 例 2 撞；`sums-of-random-variables` 第 3 题原来的$0.16$和 `bayes` 撞；`moment-generating-functions` 第 3 题原来的$\Phi(1)$和 `central-limit-theorem` 第 1 题撞；`multivariate-normal` 第 3 题和同一波的 `moment-generating-functions` 第 3 题原来都落在$\Phi(1.5)$；`poisson-process` 第 1 题原来的$e^{-2}$和 `exponential-distribution` 例 2 撞。
- `stationary-distributions` 例 2 的矩阵：$M^2$、$M^3$都有$0$，$M^4$的元素全为正（脚本算过），是正则链；平稳分布$\bigl(\frac49,\frac29,\frac13\bigr)$代回核过。
- `vitali-set` 例 2 用$\frac1n\to0$（`limits-at-infinity` 在链上，按 `lv.mjs` 列出的链核过），没有用 `countable-subsets` 第 5 题（1）（它靠阿基米德性质，数学分析 `completeness` 不在 `vitali-set` 的链上）。
- `functions-of-random-variables` 第 2 题「$1-X$也服从$[0,1)$上的均匀分布」差端点：题干写成$(0,1]$与$[0,1)$不计端点，或改成$[0,1]$上的均匀分布，写稿时定。
- 物理那边（第 4.5 节）要的锚点是按 goal 猜的；批次 30 的调研可能还要别的（例如联合分布的期望、条件期望），到时查这份的锚点名补。
- `progress/` 照要求没查；这一批不改已有 id，不涉及迁移脚本。
