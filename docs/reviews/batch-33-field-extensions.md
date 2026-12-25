# 批次 33 审查报告：抽象代数 `field-extensions`「域扩张与代数元」

审查会话 · 2026-12-25。和写稿会话是两个独立会话。工作树 `.worktrees/b33-field-extensions`。

审查范围：`content/math/abstract-algebra/field-extensions/` 下的 `lesson.md`、`problems.yaml`、`two-towers.svg`，和 `_domain.yaml` 末尾新加的 7 条术语。`proofPolicy` 是领域的 `full`。快照在 scratchpad 的 `b33/review-field-extensions/snapshot/`。

次序：简单题、中等题先用 `npm run statements` 只读题干，算完、脚本写好并跑过，才打开 `problems.yaml` 和决定稿的题目草案。例外：任务消息里写稿会话的疑点提前提到了第 4 题要论证 60 度、36 度、20 度三个角。

下面 `:数字` 是 `lesson.md` 的行号，`yaml:数字` 是 `problems.yaml` 的行号，都照初稿。

## 结论

**重要 1 条，小问题 9 条。**

- 定义、定理、证明、两道例题、图、误区逐步核过，没有推错的。
- 第 1 到 4 题独立算出的答案和标准答案全部一致。第 5 到 8 题的参考解答站得住。
- 重要的一条在第 5 题第 3 级提示：一句概括的话和下一段引的罗特定理矛盾。
- 史实没有查出错的。一处转述要改准（波普尔）。
- 5019 字、97 分钟，不用拆。

## 重要

### 重要 1：第 5 题第 3 级提示「挨得没有那么近，代数数、超越数都做得到，所以什么也判不了」

- 在哪：yaml:280。
- 问题：和紧接着的 yaml:282、yaml:284 矛盾。那两段引罗特定理：无理的实代数数，距离小于 $\frac1{q^{2.1}}$ 的分数只有有限个。第（3）问的数有无穷多个分数，距离不到 $\frac2{q^5}$，所以代数数恰恰**做不到**挨得这样近。「什么也判不了」也说满了，前一段刚排除了次数 1 到 4。
- 怎么改：yaml:280 整段换成：「办法走不通，不说明它是代数数。第（1）问只说了代数数最多能挨多近，没有说真有代数数挨得这样近。所以光凭这一问，判不了它是哪一种。」后面「事实上它是超越数」那两段照旧。

## 小问题

### 小问题 1：波普尔的话转述得不准

- 在哪：`:16`「说不定还拿它当圆周率」。
- 查到的：《开放社会》第六章的注释里，波普尔猜柏拉图知道 $\sqrt2+\sqrt3$ 和 $\pi$ 几乎相等，但证不出是严格相等还是只是近似。他没有说柏拉图拿它当圆周率用。
- 怎么改：「哲学家波普尔（Karl Popper）猜，柏拉图也许知道这件事，只是说不准两个数是恰好相等，还是只差一点。他自己也说，没有直接的证据。」这样改，正好接上 `:22` 的「凭什么断定 $\theta$ 不是 $\pi$」。第一句约 40 字，嫌长就在「知道这件事」后面断开。

### 小问题 2：任意域上的向量空间，漏说「子空间」照样换

- 在哪：`:90`。列了线性组合、生成、线性无关、基，没有子空间。`:118` 的定理（2）和 `:183` 都用到它。
- 怎么改：第二句改成「线性组合（linear combination）、生成（span）、线性无关（linearly independent）、基（basis）、子空间（subspace）的定义也照样换，系数都取自 $F$。」`:118` 的「子空间（subspace）」去掉英文括注。

### 小问题 3：「次数最低的恰有一个」没有说为什么只有一个

- 在哪：`:225` 的定义说「恰有一个」，`:227` 只说了「次数当然比它低不了」。次数和 $m$ 一样的首一多项式为什么就是 $m$，没有写。
- 怎么改：`:227` 换成「读法：它就是上一条定理里的 $m$。以 $\alpha$ 为根的非零多项式都是它的倍数，次数不会比它低。次数和它一样、又首一的，只有它自己。」

### 小问题 4：两处「次数小于 $n$ 的多项式」漏了零多项式

- 在哪：`:251`「也就是次数小于 $n$ 的多项式的类」，`:254`「都是一个次数小于 $n$ 的多项式在 $\alpha$ 处的值」。
- 问题：本领域约定零多项式没有次数。被引的 `maximal-ideals#thm-polynomial-quotient` 写的是「是 0 或次数小于 $n$」。照字面，0 不在里面。
- 怎么改：两处都写成「0 或次数小于 $n$ 的多项式」。`:254` 的术语标记保留。

### 小问题 5：例 2 第（2）问，讲解先算过了

- 在哪：`:241` 用 $t=\sqrt[3]2$ 算出 $(t-1)(1+t+t^2)=1$，`:427` 原样再用一次，例 2（2）就没有可想的了。
- 怎么改：换掉 `:241` 的例子：「${1+t}$ 的倒数，写不写得成 ${a+bt+ct^2}$？拿 ${1-t+t^2}$ 去乘，正好是 ${1+t^3=3}$，所以倒数是 $\frac{1-t+t^2}3$。这一次是凑出来的，一般的也行。」数已核过。例 2 不动。

### 小问题 6：第 8 题第 3 级提示「没有查到谁说自己读懂了全文」

- 在哪：yaml:533。
- 问题：这是查资料的人的口气，读者不知道是谁在查。而且《科学美国人》2026 年 12 月 12 日的报道说，已经有外面的数学家核过其中一些证明，沙努埃尔这一份「也已核实」，没有说是谁、怎样核的。DataCamp 12 月 16 日的文章又说还没有数学家审过全文。两种说法都要容得下。
- 怎么改：yaml:533 前两句换成：「可是还没有同行评审。有报道说外面的数学家已经核过，没有说是谁、怎样核的。所以眼下的分寸是：有了机器查过的证明，还没有成为大家公认的定理。」末句「第（1）问只有几行，谁都能自己核一遍」留着。
- yaml:543 的来源里补上：https://www.scientificamerican.com/article/math-war-erupts-as-openai-undercuts-anthropic-proof-claims/ 。
- 题干 yaml:470 不用动。yaml:531 的两句都核实了，也不用动。

### 小问题 7：第 6 题「由它的平方和有理数」有两种读法

- 在哪：yaml:303。容易读成「平方和」「有理数」。
- 怎么改：「$\sqrt[3]2$、$1+\sqrt2$、$\sqrt2+\sqrt3$，把它平方以后，哪几个还算得回来？只许用平方得到的数和有理数，做四则运算。算得回来的写出式子，算不回来的说明理由。」

### 小问题 8：`:340`「那道题说过……而且多得多」

- 在哪：`:340`。
- 问题：`countable-subsets` 第 6 题只证了 $[0,1]$ 里有不是代数数的实数，没有说多得多。
- 怎么改：删掉「，而且多得多」。

### 小问题 9：八道题里五道带「先猜」

- 在哪：yaml:6、152、227、307、464。一节里连着见五次，成了口头禅。第 4 题（五个角）、第 6 题（哪些 $n$）的直觉确实会错，值得留。
- 怎么改：yaml:6 的「先猜，再算。」删掉，yaml:464 的「先猜，再证明。」改成「写出证明。」，yaml:227 的「先猜一猜，」删掉。

## 写稿会话的疑点，逐条答

1. 第 8 题（4）的分寸站得住，措辞见小问题 6。两份独立核查都打开看过：
   - 萨瑟兰的页面，12 月 19 日更新。沙努埃尔的命题和 Formal Conjectures 里的那句相同，是比源文字，不是互相编译。自带内核的整体重放内存不够，没有跑完，也没有拒绝任何一条。lean4lean 整体重放通过。
   - 第二份是佩拉西（Carlo Perassi）出钱租服务器，12 月 12 到 13 日从头编译，返回码 0，没有 `sorry`，只用三条标准公理。它自己写明没有另跑独立的内核，也没有审数学。题里「重跑通过」说得准。
   - cellcog.ai 那篇是 12 月 13 日的，早于这两份的结果，不矛盾。
2. 第 8 题（4）的推导对。
   - $P$ 的系数在 $\Q(i)$ 里。$f$ 的系数是有理数，取共轭把两个因子对调，所以系数等于自己的共轭，是有理数。
   - $P(x,0)=f(x)^2$，$y=i$ 时第二个 $P$ 是 $f(x)f(-x)$，都不是零多项式。
   - $-i\cdot\pi i=\pi$，代入对。「挑得出两个」和通常说的超越次数不小于 2 等价：从生成元里总挑得出这么多个代数无关的。
3. 朱载堉：检索摘要里有《律吕精义》的原文，先开平方得蕤宾倍律，再开平方得南吕倍律，再开立方得应钟倍律。得数「一尺〇五分九厘四毫六丝三忽〇九四三五九二九五二六四五六一八二五」，是 25 位有效数字、24 位小数，所以各家写 24 或 25 都有道理，「二十多位」正好。原书没有打开（几个网页都打不开）。1584 年《律学新说》对。不用改。
4. 婆什迦罗：打开了 Colebrooke 译本的文字识别稿。$10+\sqrt{24}+\sqrt{40}+\sqrt{60}$ 两处都有：§39–40 开方法则后面的演算，§43 作者自己的例题，先求 $\sqrt2+\sqrt3+\sqrt5$ 的平方，再开回去。题面说的对。
5. 罗特 1955、埃尔米特 1873、林德曼 1882，都查到了，对。
6. 第 7 题（3）：用大整数开平方算到 45 位，小数点后恰好前 29 位相同，第 30 位不同。两组数没有冒充史料，不用写出处。
7. 例 1（2）和第 6 题不算说掉。例 1 是两个具体的幂，第 6 题问的是只凭次数敢不敢保证，而且偶数那种反例例 1 里没有。
8. `quintic` 的决定稿里有这一条（$x^5-4x+2$ 的根写不出），可以许。
9. 「循环群的子群」只当旁白，可以。原话对得上那一节的表。
10. 第 4 题三个「不在」逐步核过，都对。脚本另用自同构和比次数各算了一遍。
11. `thm-field-hom-injective` 不另立，对。
12. `thm-dimension-over-field` 不用拆。后面的节引它，写明是第几条就行。
13. 「次数」的三个意思各有定义，检查列出的几处都看过，不用标。

## 定义、定理代例子

- `def-adjoin`：$\alpha\in F$、超越元、$\Z_2$ 上的 $x^2+x+1$ 的根，都对。
- `thm-underdetermined-system`：$m=0$、某个方程系数全是 0、$F=\Z_2$，证明都走得通。
- `thm-dimension-over-field`：$V=\{0\}$（$k=0$）、挑出的向量有重复、$\Z_2$ 上的空间，都对。
- `thm-tower`：一层是 1 次、有限域、$E/F$ 无限而某一层有限，都对。
- `thm-minimal-polynomial`、`thm-simple-algebraic`：$\alpha=0$（$m=x$）、$\alpha\in F$、$\C/\R$ 里的 $i$，都对。没有用到特征。
- `thm-finite-algebraic`：反过来不成立的例子是全体代数数，`:328` 的论证对。（2）的上界取不到的例子是第 1 题。
- `thm-algebraic-subfield`：$\beta=0$ 已排除，$\frac\alpha\beta$ 在 $F(\alpha,\beta)$ 里。
- 引用的锚点逐个打开核过，条件都满足：`maximal-ideals` 的两条、`polynomial-rings#thm-substitution`、`euclidean-domains#thm-polynomial-pid`、`ideals#thm-ring-first-isomorphism`、`irreducibility#thm-irreducible-quotient-field`、`vector-spaces#def-vector-space`、`linear-independence#thm-unique-coefficients`。
- `vector-spaces:39` 和 `integral-domains:142` 的许诺都兑现了。

## 验算

- `tools/verify/math.abstract-algebra.field-extensions.ts`：四题都用两种算法，4；$(0,-3,21)$；$(-2,-2,1)$；C、E，和标准答案全部一致。都是整数或选择题，没有舍入、容差的问题。
- 同一个脚本核了讲解、例题和第 1、6、7、8 题解答里的数，都对。康威的倍数用数列本身的长度比核过，次数 71 靠来源。

## 题目

- 难度档合适。选择题字母 C、E，这个组合全领域头一次用。全领域 A 16、B 16、C 16、D 17、E 16。
- 历史题：第 3 题（拉马努金的原题）、第 5 题（刘维尔的论证和他的数）、第 7 题（香克斯的恒等式）、第 8 题（沙努埃尔猜想），共 4 道，中等题里有一道。第 1 题用的是婆什迦罗原来的数，但抹掉人名照样成立，算半道。
- 有情境的题照严口径也是第 3、5、7、8 这 4 道。第 2 题的旧卷子是套壳，不算；第 4、6 题是纯数学题。
- 讲解没有先说掉第 1 到 4 题。第 1 题证 $\sqrt{10}$ 不在 $\Q(\sqrt6)$ 里，和 `:157` 是同一种做法，难点在第三个根号，可以。
- 两道思考题不落在同一个结论。三级提示从头连着读过，漏别的问的没有，矛盾的只有重要 1。
- 波普尔那件事，`math.calculus-of-variations.rayleigh-quotient` 第 3 题的解答也提过一句。不在链上，可以留。

## 史料

| 哪里 | 说法 | 结果和来源 |
| --- | --- | --- |
| `:16` | 波普尔猜柏拉图知道，没有直接证据 | 对，转述要改准，见小问题 1。https://divisbyzero.com/2012/06/20/platos-approximation-of-pi/ （引了《开放社会》第一卷 252–253 页） |
| 例 1 | 1584 年《律学新说》 | 对。https://en.wikipedia.org/wiki/Zhu_Zaiyu |
| 例 1 | 两次平方、一次立方，二十多位 | 对得上，只见到检索摘要里的《律吕精义》原文，没有打开原书 |
| `:338` | 康威证明，约 1.3036 倍，次数 71 | 对。https://mathworld.wolfram.com/ConwaysConstant.html 、https://oeis.org/A014715 （检索摘要） |
| `:342` | 埃尔米特 1873、林德曼 1882 | 对。https://en.wikipedia.org/wiki/Transcendental_number （检索摘要） |
| 第 1 题 | 婆什迦罗的例子 | 对。Colebrooke 1817 年译本 §39–40、§43，https://archive.org/stream/algebrawitharith00brahuoft/algebrawitharith00brahuoft_djvu.txt |
| 第 3 题 | 拉马努金，编号 525 | 对。洪斯贝克（Honsbeek）的论文照录了这道题，两条恒等式里有这一条，https://repository.ubn.ru.nl/bitstream/handle/2066/18722/18722.pdf （检索摘要，全文打不开） |
| 第 5 题 | 刘维尔 1844 年；小数的例子 1851 年才发表 | 对，题面没有把小数说成 1844 年的。https://mathshistory.st-andrews.ac.uk/Biographies/Liouville/ |
| 第 5 题 | 罗特 1955 年 | 对。https://en.wikipedia.org/wiki/Transcendental_number_theory （检索摘要） |
| 第 7 题 | 香克斯 1974 年，$A$、$B$、小数、四次多项式 | 对，逐位核过。https://oeis.org/A245645 ；《斐波那契季刊》12 卷 3 期 271 页，原文超时，只见检索摘要 https://www.mathstat.dal.ca/FQ/Scanned/12-3/shanks-a.pdf |
| 第 8 题 | 二十世纪六十年代的猜想 | 对，朗 1966 年登出。https://en.wikipedia.org/wiki/Schanuel%27s_conjecture |
| 第 8 题 | 2026 年 12 月 OpenAI 公布，机器查过，没有同行评审 | 对。https://math.mit.edu/~drew/schanuel/ 、https://github.com/carlok/openai-schanuel-build-check 、https://www.datacamp.com/blog/OpenAI-claimed-proof-schanuels-conjecture |
| 第 8 题 | 有没有人核过全文 | 说法不一，见小问题 6 |

没有要加「（暂找不到来源）」的。

## 风格要求

- 句长：讲解加例题超过 40 字的 5/360（1.4%），都是正式陈述。题目文字 0/413。
- 每句公式超过 3 个的都是正式陈述或不显示的参考解答。一段超过 4 句的只在参考解答里。
- 术语：7 条新术语的英文、锚点都对，简介照字面没有反例。英文括注没有漏。
- 前置链自己追过：理想、商环、环同态、不可约、首一、单位根、归纳法都在链上。`countable-subsets`、`cyclic-groups`、`galois-correspondence`、`quintic` 不在，都只当旁白。
- 注水：没有找到可删的。证明块的范围都对。
- 页面：亮、暗两种主题都没有毛病。图和说明、替代文字一致。亮色看了开头、代数数一段、图、两道例题、误区，第 1、2、3、6、7、8 题；暗色看了图那一段。讲解中段和第 4、5 题没有逐屏看。

## 决定稿的错

- 3.1 节第 8 题草案末句「到今天没有人知道是哪一个」过时，开头「批准和补充」里已经更正。
- 3.1 节第 2 条要在这里立 `thm-field-hom-injective`，`maximal-ideals` 已经有同名的，正文没有重立，对。
- 3.1 节第 5 条只要「两层有限」这一个方向。正文补了反过来的一半，是对的，第 9 条和误区都要用。
- 草案 p6（1）「两层都是代数的，合起来也是」没有用上，见下面的提醒。

## 给后面的节的提醒

- 可以引的锚点：`def-field-extension`、`def-adjoin`、`def-vector-space-over-field`、`thm-underdetermined-system`、`thm-dimension-over-field`、`def-extension-degree`、`thm-tower`、`def-algebraic-element`、`thm-minimal-polynomial`、`def-minimal-polynomial`、`thm-simple-algebraic`、`thm-finite-algebraic`、`thm-algebraic-subfield`、`def-algebraic-number`、`def-transcendental-number`。都管任何域，不要求特征 0，后两条只说 $\Q$ 上的复数。
- `galois-extensions`：决定稿的正规扩张定义说「代数扩张」。这一节没有给这个词起名，也没有证「两层都是代数的，合起来也是」。要么在那里当场定义，要么只说有限扩张。
- `constructibility`：$\cos20^\circ$ 的次数是 3 在第 4 题的第 3 级提示里证过，三等分角那里可以回指。
- `quintic`：`:442` 许诺了「有的五次方程的根不能用根号写出来，证明见」那一节。
- `galois-correspondence`：`:190` 许诺了 $[E:F]$ 和 $[G:H]$ 的记号不是巧合。
- `galois-groups`、`splitting-fields`：$\Q(\sqrt2,\sqrt3)$、$\Q(\sqrt2,\sqrt[3]2)$ 的次数在讲解里，$\Q(\sqrt2,\sqrt3,\sqrt5)$ 是 8 次只在第 1 题解答里说了「可以证明」，没有证。
- 用掉的题材：婆什迦罗的根式、拉马努金 525、刘维尔的数、香克斯 1974、沙努埃尔猜想、朱载堉的半音、康威的数列、波普尔和柏拉图。

## 跑过的命令

- `npm run statements -- math.abstract-algebra.field-extensions --tier easy,medium`
- 本节验算脚本单独跑，四题一致；`npm run typecheck` 通过
- `npm run content`：0 错误 0 警告
- `npm run check`：只剩「97 分钟超过 60」一条 ✗
- `npm run build`；`npm run check:page` 亮、暗各一次，都没有毛病
- `npm run verify`：712 个小节全部一致
- `git status --short progress/` 是空的

## 修订说明

（留给修订会话）

## 复核

（留给复核会话）
