# 批次 29 收尾改动的复核报告

复核会话 · 2026-12-22。新开的会话，没有参与改。审的是工作树 `.worktrees/b29-wrapup` 的最后一个提交（`d38880f`）：25 个小节、拓扑的术语表。`docs/briefs/rules.md` 那一处不归这次核。对照的是收尾清单 `b29-wrapup.md` 和写代码的会话另定的几条。

## 结论

**重要 0 条，小问题 4 条，改了 3 条，1 条只作建议。退回 `written` 的 15 节都通过，`status` 都改回了 `reviewed`。**

1. `distribution-functions` 的 `#thm-cdf-converse`（改了）：卡片开头没有「**定理**」标签，概率论别的 `thm-` 卡片开头都有粗体标签。原来那句的「反过来」也丢了，读者看不出它和定理 3 的关系。卡片前补「**定理**　」，后一段开头补「读法：定理 3 反过来也成立。」条件和结论没有动。
2. `conditional-expectation` 第 5 题（2）（改了）：英文 first-step analysis 在讲解 `:150` 已经括注过，题干里又括注一次。去掉题干里的。
3. `continuous-maps` 第 7 题第 3 级提示（2）（改了）：「紧致」的英文讲解 `:78` 已经括注过，去掉这里的；引出定理的逗号改成冒号。
4. `continuous-distributions:40`（没改，建议）：「那一节说过，这样的$F$一定是某个随机变量的分布函数」说的正是新锚点那条定理，可这一句只有前面一个链到 `#thm-cdf-properties` 的链接。可以把「那一节说过」链到 `distribution-functions#thm-cdf-converse`。这一节不在这次改动里，清单也没提，由写代码的会话定。

三处改动都没有再经过别的会话审。没有动数学内容。

## 一、逐处核对

### 概率论

- `distribution-functions`：
  - 「概率的连续性」标在定理 2 的标签里（「概率的连续性」一块）和 `:61`（「分布函数的性质」一块），各是那一块第一次；`:75` 和 `:61` 同一块，不标，对。
  - 卡片四条和定理 3 逐条对过，一字不差。单调不减、两端趋于 0 和 1、处处右连续，加上定义域是整个$\R$、取实数值，够推出「是某个随机变量的分布函数」。值在 $[0,1]$ 里不必另写，由 (1)(2)(3) 推得出。
  - 四条各去掉一条都有反例，所以没有多写：$\frac1{1+e^{-x}}$ 加一个鼓包（不单调）、处处取 1、处处取 0、$x>0$ 时取 1 而 $x\le0$ 时取 0（不右连续）。
  - 第 1 题的提示和解答说「满足定理 3 那四条的函数」，和卡片一致。
- `functions-of-random-variables`：讲解 `:124` 和第 7 题的链接都落在新卡片上。`:124` 转述的四条和「那是定理，那里没有证」与卡片一致；第 7 题说「那条不证的定理」，指得准。同一题（3）链 `#thm-cdf-properties`，说的是四条本身，不用改。
- `variance`：`:61` 起名处、`:121` 例 2 各标一次，`:63` 同块不标，对。别的块里没有这个词。
- `probability-axioms:43`、`vitali-set:109`：「$\sigma$代数」都是那一块第一次，意思相同。
- `central-limit-theorem`：标在 `:76`、`:159`、`:194`，各是所在那一块第一次。定理 1（`:83`）和 `:76` 同在「中心极限定理」一块，不标，对。
- `gamblers-ruin:55`：定义段标自己的名字，同一块后面没有重复标。
- `conditional-expectation:150`：做法是按下一下敲了什么分情况、对各个进展列方程组，和 `gamblers-ruin` 的定义一致。那一节以这一节为前置，这里属于提前提到；推理用的是全期望公式，没有靠它。第 5 题（2）的提示也是这个办法，题干的说法对。

### 拓扑

- 「分离」进表：简介和 `connectedness:25` 的定义、`:28` 的「没有分离就叫连通」是一回事。拿 $\varnothing$、一点的空间、$\R\setminus\{0\}$ 过了一遍，没有反例。锚点 `def-separation` 存在。
- 「分离」补标 `connectedness` 3 处、`path-connectedness` 2 处、`fundamental-group:160`、`surfaces:55`，每处都是那一块第一次，意思都是定义里的那个。英文括注每节一次；`surfaces` 原来没有，这次补在第一次出现处，对。
- `connectedness:94`「单连通」标拓扑的 id，后面的「单连通区域」仍标多变量微积分的 id，两个词、两个英文，没有重复。
- `homotopy:168`、`:189`：两处在不同的块里，各标一次；`:189` 先写出「基本群」再放链接，合规矩 3.2。
- `compactness:65`：`heine-borel#thm-compact-closed` 证的正是「豪斯多夫空间里紧致集都是闭集」，`hausdorff#thm-metric-hausdorff` 证的正是「度量空间都是豪斯多夫空间」。「分别见」的次序对得上。
- `continuous-maps` 第 7 题：`quotient-topology#thm-compact-hausdorff` 要「$K$ 紧致、$Y$ 豪斯多夫、连续双射」。这里从圆周 $S^1$ 映到 $\R^3$ 里的绳圈：圆周是 $\R^2$ 的有界闭集，紧致；绳圈是度量空间，豪斯多夫。条件都满足。

### 别的领域（规矩 C，`status` 没动，对）

- 莫比乌斯带 3 处、克莱因瓶 1 处、环面 3 处、随机游走 2 处、维塔利集 1 处、正态分布 2 处，意思都相同，都是旁白，定义它们的节都不在链上。
- `principal-curvatures`：「环面」第一次出现在 `:106`，英文括注从例 2 挪过去，对。
- `fourier-inversion`、`constraints` 原来没有英文括注，一起补上，合规矩 3.5。
- `axiom-of-choice:100`：例子里的集合是「不同的数之差都是无理数、又添不进别的数」，维塔利集是 $[0,1)$ 里每一类恰好取一个数，说法成立。

### 没做的三处，理由都站得住

- `vitali-set:147`：「见[σ 代数与概率空间]」只当节名。
- `compactness:76`：原文已经写「见[海涅-博雷尔定理]」，没有「以后证」。
- `product-topology` 第 6 题：题干和三级提示现在都说「三部分」，一致。

## 二、清单以外的改动

逐个文件对过 diff，没有来历不明的改动。清单没点名、随改动带来的有：`axiom-of-choice`、`compactness`、`distribution-functions` 的 `minutes` 各加 1；`principal-curvatures` 英文括注换位置；`fourier-inversion`、`constraints`、`surfaces`、`connectedness:94` 补英文括注。

## 三、补标重扫

**没有要补的。**

给的脚本有三个盲区，所以另写了一个按块扫的（scratchpad 的 `wrapup-review/blockscan.mjs`）：

- 它跳过 `written` 的小节，这次退回的 15 节正好都没扫到。改回 `reviewed` 以后重跑过一遍，结果不变。
- 它只收定义在批次 29 新小节里的词，漏了定义在旧小节里的「标准化」「概率的连续性」「分离」。
- 它只报整节一处都没标的，标了一处、别的块漏标的不报。

另写的脚本收了批次 29 新进表的全部 96 个词，逐块查第一次出现标没标、有没有重复标。「$\sigma$代数」「分离」「独立同分布」「分第一步讨论」又单独搜过。报出来的都不用标：

| 词 | 在哪里 | 为什么不标 |
| --- | --- | --- |
| 提升 | `physical-applications` | 把水提高 |
| 绕数 | `argument-principle` | 复分析自己的词 |
| 不相关 | `eigen-solutions` | 「互不相关」，普通意思 |
| 道路、同伦 | `brouwer-fixed-point:54` 等 | 是「道路同伦」「道路类」的一部分，那个词已标 |
| 积空间 | 线性代数两节 | 「内积空间」的一部分 |
| 单连通、闭曲面 | 多变量微积分、`conservative-forces` | 用的是多变量微积分自己起的名 |
| 环路 | 电磁学 | 「安培环路定理」 |
| 环面 | `volumes`、`continuous-charge`、`fixed-axis-rotation`、`pendulums` | 圆环面、圆环面积、圆环所在的平面 |
| 环面 | `hamiltonian-chaos` | 「不变环面」和 $n$ 维环面，拓扑那一条只说 $S^1\times S^1$ |
| 收缩 | 相对论、热学等 7 节 | 变短、变小 |
| 曲面 | 54 节 | 一般说的曲面，清单已定不标；`quotient-topology:16` 开头的问题里也是普通说法 |
| 分离 | 常微分方程、偏微分方程、物理 | 「分离变量」；`sets` 第 7 题是「分离公理」 |
| 默比乌斯 | 复分析 `mobius` | 默比乌斯变换 |
| 正态分布、协方差、转移概率、基点等 | 概率论、拓扑本领域 | 「二元正态分布」「协方差矩阵」「$n$ 步转移概率」「换基点的定理」这类更长的词，或同一块里已标的是全名 |

概率论、拓扑 64 节各跑了 `npm run check`，术语一项「不合规矩」都是 0 处；「请人看」里和新进表的词有关的逐条看过，没有要补的。规矩 C 涉及的 10 节也各跑了一遍，同样是 0 处。

## 四、篇幅

- 改了 `minutes` 的三节：`distribution-functions` 1322 字（含这次补的字），26 分钟；`compactness` 1562 字，31 分钟；`axiom-of-choice` 1460 字，29 分钟。都对。
- 退回的另外 13 节，`minutes` 和字数都对得上。`central-limit-theorem` 仍是 65 分钟，这是已经定了不拆的。
- `surface-integrals`、`constraints`、`hamiltonian-chaos` 的 `minutes` 和现在的算法对不上，是早先用旧尺子估的，这次没有改字数，不管。

## 五、命令

- `npm run content`：0 个错误，0 个警告（改动前后各一遍）。
- `npm run typecheck`：通过。
- `npm test`：63 个文件、655 个测试全部通过。
- `npm run verify`：全部一致（573 个小节）。
- `npm run build`：通过。
- `npm run check:page`：改到的 25 节全部没有毛病（改完、重新构建以后跑的）。
- `progress/` 没有改动。

## 六、改回 `reviewed` 的 15 节

- 概率论 8 节：`central-limit-theorem`、`conditional-expectation`、`distribution-functions`、`functions-of-random-variables`、`gamblers-ruin`、`probability-axioms`、`variance`、`vitali-set`。
- 拓扑 7 节：`compactness`、`connectedness`、`continuous-maps`、`fundamental-group`、`homotopy`、`path-connectedness`、`surfaces`。
