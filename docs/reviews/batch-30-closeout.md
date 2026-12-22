# 批次 30 收尾改动的复核报告

复核会话 · 2026-12-23。新开的会话，没有参与改。审的是工作树 `.worktrees/b30-wrapup` 里没有提交的改动：44 个小节，量子力学、热学、电磁学三份术语表，另有 5 份 `problems.yaml`。对照的是收尾清单 `b30-wrapup.md` 和两份决定稿的第 4.4、5 节。

## 结论

**重要 0 条，小问题 5 条，都改了。退回 `written` 的 36 节都通过，`status` 都改回了 `reviewed`。**

1. **`parity-and-nodes` 漏标「垒」（改了）**：这一节的讲解、图、例题里一直说「垒」，说的就是势垒，全节却没有标记，也没有英文。改的会话按「势垒」两个字搜，所以只看见节名。五块各补一处：`:30`（补英文 potential barrier）、`:177`、`:218`、`:250`、`:258`。「势垒」因此是 3 节在用，不是 2 节，进表更站得住。
2. **「够好」漏标两处（改了）**：
   - `uncertainty-wave-packets:124`「$\psi$够好时」才是那一块第一次出现，标记却在后面的 `:131`。标记挪到 `:124`，`:131` 去掉。
   - `observables:193`「$\psi$够好时」，那一块没有标，补上。
3. **`three-dimensional-box` 漏标简称「势箱」（改了）**：`:257`、`:313` 各在没标过的一块里，按同一个 id 补标。
4. **「交换作用」的锚点指错了段（改了）**：卡片 `def-ferromagnetism` 里没有这个词，读者点过去看不到它。照规矩 1.4，术语要指向写了名字的那一段。在 `magnetization` 给那一句单独成段，加锚点 `def-exchange-interaction`，术语表的 `anchor` 改指它。`ising-model:26` 的链接也改指它。一个汉字没有动。
5. **「能级」简介里的$n$没有交代（改了）**：末尾加「，$n$是正整数」，现在 37 字。清单给的原句照字面没有错，只是浮窗单独弹出时读不出$n$是什么。

这几处都没有再经过别的会话审。没有动数学、物理内容，`minutes` 都不变。

## 一、逐处核对

逐个文件对过 `git diff`，另写脚本查了四件事：同一块里重复标，0 处；别的领域、前置链上学过却标了，0 处；术语表的 `anchor` 在目标小节里不存在，0 处；新加的英文在同一节里重复括注，0 处。每个标记的意思逐处看过，都是那个术语。

### 改过的句子和链接

- `phase-transitions:71`：`ising-model#def-continuous-transition` 的例子正是铁在居里温度失去铁磁性。那张卡片后面说「没有潜热，不一定就是连续相变」，这一句没有说它是连续相变，不冲突。不提名字、不标，对。
- `thermodynamic-potentials` 第 4 题：`photon-gas#thm-photon-thermodynamics` 给的正是${F=-\frac13aVT^4}$，$a$是同一个常数。链接文字和目标的标题一致。
- `chemical-potential` 第 8 题：同一个标题，链到小节，对。
- `einstein-solid:283`：「原子的位置仍旧散开，平均动能也不是 0」和 `oscillator-ladder:440`「平均动能不是 0，位置也不会只在一点上」说的是一回事，不再顶着。前面的「停在最低一级」、后面的「不是它没有能量」都接得上。
- `uncertainty-wave-packets:243`：`hydrogen-energy-levels#thm-hydrogen-lower-bound` 证的是${\expval H\ge E_1}$，用的是把平方展开，不是不确定关系，配得上「更强的不等式」。准确的能级也在那一节，对。
- `continuous-distributions:40`：`distribution-functions#thm-cdf-converse` 说的正是满足四条的$F$是某个随机变量的分布函数。
- `density-of-states:30`：链接只剩「三维势箱」四个字，英文挪到链接外面，目标不变。

### 前置链

- 规矩 C 的每一处都自己沿 `prerequisites` 追过，定义那一节都不在链上：`expectation`、`hermitian-unitary`、`charged-particle-lagrangian`（两处）、电子云的四节、`random-walks` 的布朗运动、`einstein-solid` 的零点能。
- `lasers` 的链上有 `boltzmann-distribution`、`three-dimensional-box`，所以「玻尔兹曼分布」「简并度」不标，只补英文，对。清单丙 3 和热学决定稿写的要标，前提已经不成立。
- `paramagnetism`、`ising-model` 的链上有 `magnetization`，「交换作用」「居里温度」不标，对。`phase-transitions` 里没有这两个词。
- `density-of-states` 的链上有 `three-dimensional-box`、`wavefunction`，不标，对。

### `status`

- 退回的 36 节：量子力学 18、热学 14、概率论 3、电磁学 1，和报的一致。
- 规矩 C 的 8 节没有退回，对：`hermitian-unitary`、`expectation`、`charged-particle-lagrangian`、`dipole-radiation`、`dispersion`、`polarization`、`waves-in-media`、`lasers`。

### 没有报的改动

只有一处，说得不全：`density-of-states:30` 除了补英文，还缩短了链接文字的范围。没有来历不明的改动。

## 二、术语简介

字数按规矩 1.11 数，锚点都在，都拿例子代过。

| 词 | 字数 | 代过的例子 |
| --- | --- | --- |
| 能级 | 37 | 束缚的氢原子；电离后能量连续，简介只说被束缚的 |
| 量子数 | 41 | 玻尔模型；薛定谔方程的三个；自旋不在内，「按薛定谔方程」挡住了 |
| 物质波 | 60 | 正好到上限 |
| 势垒 | 39 | 方势垒；氨分子的双谷；$V_0$为负是坑，不算 |
| 势阶 | 46 | 往上、往下；$V_0=0$不算 |
| 穿透深度 | 51 | 墙无限厚；墙有限厚时只说长度，不说$\psi$怎样变 |
| 自由粒子 | 37 | 太空里的电子；盒子里的不算 |
| 量子化规则 | 53 | 动能；$xp$的先后 |
| 三维势箱 | 37 | 长方体、立方体；球形的不算 |
| 够好的波函数 | 50 | $\frac1{1+x^2}$、有尖角的算；有跳跃的不算 |
| 泻流 | 57 | 小孔漏气；车胎漏气不算 |
| 交换作用 | 58 | 铁，同向；硫酸铜，反向（`paramagnetism:61`） |
| 居里温度 | 40 | 铁 |

候选词自己另数了一遍，数的是当名词用的：

- 势垒 3 节：`tunneling`、`parity-and-nodes`（都写「垒」）、`maxwell-speed-distribution` 第 7 题。改的会话数的是 2 节。
- 其余和报的一致：势阶 2，穿透深度 2，自由粒子 8，量子化规则 3，三维势箱 3，够好的波函数 9，泻流 2。
- 统计诠释只有 `measurement` 一节，别处 8 节都是节名，不进表，对。

## 三、重扫

给的脚本把新词加进名单以后重扫，剩 152 处，逐处看过，都不用标：

- 别的领域 106 处：「叠加」「节点」「波包」「反射系数」「透射系数」「归一化」「热辐射」「自由粒子」「时间演化算符」「达朗贝尔算符」「膜的简并」这些，照清单丙 1 和决定稿的排除表；「平均速率」「零点能不能」是别的意思；`lasers` 的「玻尔兹曼分布」在链上。
- 量子力学 23 处、热学 23 处：
  - 起名的那一段，标记在后面：方势垒、升算符、「归一化的」、节点定理、不简并。
  - 更长的词或节名的一部分，整词已标或不用标：定态薛定谔方程、厄米算符、高斯波包、巨配分函数、「升降算符那一节」「波函数那一节」。
  - 动画的参数，不能标：`central-potentials:340`、`blackbody-radiation:314`、`einstein-solid:226`、`partition-function:236`。
  - 两边同名、各标各的：「简并度」「两能级系统」。
  - 链上学过的：`density-of-states` 的定态、波函数，`brownian-motion` 的均方根距离，`ideal-gas-partition-function` 的德布罗意关系，`ising-model` 的居里温度，`ising-model`、`paramagnetism` 的交换作用。
  - 普通说法：`density-of-states:38`、`:190` 的叠加，`schrodinger-equation:284` 的涨落。

给的脚本扫不到带公式的词，也扫不到简称，所以另写了一个（scratchpad 的 `wrapup30-review/scan.mjs`），带上「垒」「势箱」「够好」「隧穿」「δ 势阱」「$T^3$定律」「麦克斯韦分布」「正则分布」「态矢」「居里点」。结论里的第 1、2、3 条就是它扫出来的。改完再扫，剩下的两类不标：

- `schrodinger-equation:215`「$V$和$\psi(x,0)$都够好时」：同时说$V$，是普通说法。
- 「垒顶」「垒高」（`tunneling:226`、`:273`、`:295`、`:334`，`parity-and-nodes:218`）：是说位置、高度的更长的词。所在那一块后面单说「垒」的地方标了；例 1 标在「方势垒」上。

## 四、清单逐条

- 甲 1 到 7：都做了。第 7 条自己也找了一遍，全站指到 `blackbody-radiation` 的链接，说的都是普朗克定律、模式、黑体和小孔，没有要改的。
- 乙 1 到 3：都做了，「交换作用」的锚点照上面第 4 条改过。
- 乙 3 末句，「有效势」「离心项」没有另立：照清单，对。见下面第五节。
- 丙 1 到 4：都做了，漏的三类照结论第 1 到 3 条补上。
- 没有做的五处，理由都站得住：`lasers` 两个词、`paramagnetism` 和 `ising-model` 两个词、`brownian-motion` 和 `ideal-gas-partition-function` 两个词、「统计诠释」不进表、题目文字没有逐处标。

## 五、清单外的毛病，逐条判断

| 报的 | 成不成立 | 值不值得改 |
| --- | --- | --- |
| `magnetization` 的 `minutes` 是 35，照字数该是 47 | 成立，2396 字 | 早先用旧尺子估的，`hermitian-unitary`、`dipole-radiation`、`dispersion`、`polarization`、`waves-in-media`、`charged-particle-lagrangian`、`lasers` 也对不上。单改一节没有意思，以后全站一起重数。照批次 29 的办法不动 |
| 10 节早期小节有句长、公式、分号的 ✗ | 成立 | 旧规矩下写的，不回头改。和改动前逐节比过，44 节的 ✗ 没有一节变多，`bohr-model` 少 1 处 |
| 扫描脚本漏掉带公式的词 | 成立，还漏简称 | 下一批的脚本要带上公式和简称 |
| 衔接条件没进表 | 成立：`bound-states`、`delta-potential:105`、`finite-well:128`、`tunneling:75`、`:301` 都当名词用 | 值得，照 3.3 要进表。`bound-states#thm-matching` 是定理，没有写名字，要先定锚点 |
| 有限深方势阱没进表 | 成立：`finite-well`、`tunneling:107` | 值得，锚点现成 |
| 逸出功没进表 | 成立：`photons`、`tunneling` | plan.md 把它列作中学基础词，本领域可以进表。不急 |
| 厄米多项式没进表 | 勉强：`oscillator-ladder:256` 是一句旁白 | 决定稿第 3.17 节说过，第二节当名词用再进。可以等 |
| 临界乳光没进表 | 不成立：在 `van-der-waals` 第 8 题起名，没有锚点。照 3.3 指明那道题、括注英文就行 | 不改 |
| 「有效势」「离心项」两处说法不一样 | 成立：`central-potentials` 的复核记录说第二节用到时进表、和力学的分开，清单说别另立 | 要写代码的会话定，见下 |
| 交换作用的锚点 | 成立 | 已改 |
| `uncertainty-wave-packets` 离 76 分钟只差 1 字 | 成立，3899 字，3900 字整是 75 分钟 | 不用改，以后加字时重数 |

`paramagnetism:61` 说「交换作用比磁矩之间的磁力强得多，见……」，链到 `def-ferromagnetism`。改指 `def-exchange-interaction` 更准，不过那一节不在这次改动里，没有动。（复核以后，写代码的会话改了这一个链接的目标，别的字没有动。）

## 六、留给写代码的会话定的

都不挡提交。

1. 「有效势」「离心项」要不要在量子力学的表里另立。推荐不立：`central-potentials` 自己写明是从经典力学借来的名字，已经链到力学的定义。改的话把$L^2$换成$l(l+1)\hbar^2$的式子写进简介。
2. 「衔接条件」「有限深方势阱」要不要进表、补标。推荐进，和下一批量子力学一起做。

## 七、命令

- `npm run content`：0 个错误，0 个警告，改回 `reviewed` 以后又跑过。
- `npm run typecheck`、`npm run build`：通过。
- `npm run verify`：改前、改后各一遍，全部一致（613 个小节）。
- `npm test`：63 个文件、655 个测试全部通过。
- `npm run check`：改到的 44 节各跑一遍，和改动前的内容逐条比过，没有新添的 ✗。量子力学、热学批次 30 写的各节只剩「超过 60 分钟」一条。
- `npm run check:page`：44 节亮、暗各一遍，都没有毛病。最后改了 `ising-model` 一个链接，重新构建以后，`ising-model`、`magnetization`、`parity-and-nodes` 又各看了亮、暗两遍。
- `progress/` 没有改动。
