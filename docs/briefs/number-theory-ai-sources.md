# 数论：2026 年 AI 成果的来源登记

2026-12-25 立。给批次 35（`docs/decisions/batch-35-number-theory.md`）的写稿、审查会话用，也给以后更新状态的人用。这里的事几乎每天在变。

**怎样用**

- 正文里会过时的话，只写在 `machine-checked-proofs` 末尾的那张表，和 `riemann-hypothesis`、`no-siegel-zeros` 末尾的一小段。别节只写一句加链接。状态有变，**先改这里，再照「引它的节」去改正文**。
- 建议每三个月查一遍。会变的主要是四样：有没有人读懂，有没有评审或发表，有没有撤回，乙级、丙级有没有升上来。
- 写稿、审查当天，把要用的那几条再打开核一遍，把日期改成当天。

**核过的日子**：2026-12-25，一个没有参与查证的会话把前面四份查证记录逐条推翻过一遍，下面各条都以它为准。标「重开」的，定稿时又打开原页看过一次，说法和登记的对得上。打开都是经抓取工具转述，不是逐字原文。

**等级**（自己评的，**不写进网站正文**）

| 级 | 意思 | 网站怎样用 |
| --- | --- | --- |
| 甲 | 命题的定义来自公共的库（Mathlib，或谷歌 DeepMind 的公共题库 Formal Conjectures），至少两方独立重跑，都通过 | 可以进定理卡片，写「这是定理，这里不证」，跟一句「有机器核过的证明」 |
| 乙 | 有一方核过，或只核了一部分，或定义是发布方自己写的 | 不进卡片，不拿来推别的 |
| 丙 | 只有公布 | 只说「有人公布，还没有独立核过」，或者不提 |
| 丁 | 有实质争议、已撤回，或自己承认没证完 | 同上，照实写 |

「重跑通过」只说明：这份证明照规则推出了这句命题。它不说明有人读懂，也不说明审过稿。

**署名的格式**：公司或大学、人名、用什么、哪天。没有人名就写「没有署名」。各家一样。

**重跑的人用什么跑**：萨瑟兰、鲁宾斯坦、萨瓦、oai-math-revised 的维护者都写明，操作由 Anthropic 的 Claude Code 代为执行，下结论的是各家分头写的内核程序。核的又常是 Anthropic 或 OpenAI 自己的成果，所以 `machine-checked-proofs` 要交代一次。这份登记也是 Claude 写的。

---

## 1. 网站会用到的

### 1.1 费马大定理的形式化 —— 甲

- **命题**：$n>2$ 时 $x^n+y^n=z^n$ 没有正整数解。用 Mathlib 的 `FermatLastTheorem`。定理是怀尔斯 1995 年的，新的是核查。
- **谁**：Anthropic 的内部模型，没有署名，2026-09-04 公布。
- **谁核过**：巴扎德（Kevin Buzzard，独立编译、比对命题）；萨瑟兰（12 月 10 到 11 日）。
- **网址**：https://xenaproject.wordpress.com/2026/09/04/flt-anthropic-has-beaten-me-to-it/ ；https://www.anthropic.com/research/formalizing-fermats-last-theorem ；https://math.mit.edu/~drew/flt/ （重开）
- **网站上那句话**：「2026 年 9 月，Anthropic 的内部模型写出了费马大定理的第一份完整 Lean 证明，巴扎德和萨瑟兰各自核过。定理是 1995 年的，新的是核查。」
- **引它的节**：`machine-checked-proofs`（主讲）、`rational-points`（一句）。

### 1.2 埃尔德什第 488 题不成立 —— 甲

- **命题**：有有限集 $A$ 和 $n_2>n_1\ge\max A$，使 $A$ 的倍数在 $n_2$ 以内所占的比例，至少是在 $n_1$ 以内的 2 倍。「要多少倍有多少倍」是后来证的，本站自己证全，不靠等级。
- **谁**：盖塞尔（Declan Gessel）用 OpenAI 的 GPT-6 Astra，2026-09-05，只到「超过 2 倍」。无界：贝内菲尔德（C. Benefield），布卢姆（Thomas Bloom）12-13 的讲解。
- **谁核过**：Erdős Problem a Day（用 Claude 审读，自己重建）；托莱多（Carlos Toledo）11-07。命题是公共题库的 `erdos_488`。
- **网址**：https://erdosproblemaday.com/day/488-gessel-counterexample-refereed-and-made-explicit ；https://www.erdosproblems.com/488 （这个站不许这类工具抓取，只放链接，让读者自己打开）
- **网站上那句话**：「1961 年的问题，2026 年 9 月盖塞尔用 OpenAI 的 GPT-6 Astra 找到反例，机器核过。下面的讲法出自布卢姆的讲解。」
- **会变的数**：已知最小的显式反例约 $1.1\times10^{15}$；「至少 5 个极小元」，旁边已有没审的稿子说到 8。
- **引它的节**：`machine-found-counterexamples`。

### 1.3 OEIS 的一条素数判别不成立 —— 自己证全

- **命题**：$H_m$ 写成既约分数 $\frac{N_m}{D_m}$。「$n>2$ 时，$n\mid N_{n-2}-D_{n-2}$ 当且仅当 $n$ 是素数」不对，$n=16843^2=283686649$ 是反例。
- **谁**：Epoch 公司的评测里，Anthropic 的 Claude Opus 4.8，2026-08-12（亚当切夫斯基的论文）。
- **网址**：https://arxiv.org/abs/2608.11941
- **核过**：数学一页就能重证，查证、核稿各重推过；3 到 1502 没有反例。它是不是最小的反例，没有查到。
- **引它的节**：`machine-found-counterexamples`。

### 1.4 $\zeta(5)$ 是无理数 —— 甲

- **谁**：福赞（A. Fauzan），2026-09-17。
- **谁核过**：Lean 有两份（mo271/Zeta5、domino14/zeta5），Isabelle 一份（形式证明档案，10-26）。卡勒加里（Frank Calegari）写了讲解。
- **网址**：https://doi.org/10.5281/zenodo.22826419 （打不开，内容转引自下列）；https://github.com/mo271/Zeta5 ；卡勒加里的博客现在在 galoisrepresentations**.org**。**旧的 .com 域名会跳到不相干的网站，千万别链。**
- **网站上那句话**：「$\zeta(5)$ 是无理数：福赞 2026 年 9 月公布，在 Lean 和 Isabelle 两套系统里都核过，数学家写了讲解。」
- **别写**：有人在博客里议论过作者用了多少 AI，没有人裁定过。网站不提。
- **引它的节**：`schanuel-conjecture`。

### 1.5 没有朗道-西格尔零点 —— 甲

- **命题**：存在 $c>0$，对一切 $q\ge3$、一切本原、非主、实值的狄利克雷特征标，$L(s,\chi)$ 在 $(0,1)$ 里的零点 $\beta$ 都满足 $c\le(1-\beta)\ln q$。逐项读过，用的全是 Mathlib 的对象。
- **谁**：OpenAI 的内部模型，没有署名，文稿署 10-01，2026-10-06 公开，九页。
- **谁核过**：MathVet（10-08）、oai-math-revised（10-25 到 26，结果表里写 accepted，重开）、萨瓦（12 月，两种内核）。
- **人写的短证明**：格林 5 页；范戴克 v1 两页（自己标明没有人核过）；佩斯卡多 7 页；郭振宇 arXiv:2610.30476（全初等，重开）；班克斯 arXiv:2610.15483；克尔 arXiv:2610.21099；格兰维尔 arXiv:2611.40179（重开）。
- **网址**：命题 https://raw.githubusercontent.com/mathcommunity/oai-math-revised/main/lean/ComparatorChallenges/SiegelZeros.lean （重开）；结果表 https://raw.githubusercontent.com/mathcommunity/oai-math-revised/main/checks/comparator-2026-10-26/results.tsv （重开）；陶哲轩 https://terrytao.wordpress.com/2026/10/19/a-sketch-of-the-proof-of-non-existence-of-siegel-zeroes/
- **「三页」**：属实。量子杂志 2026-11-05：巴雷托（Kevin Barreto，剑桥本科生）的版本只有三页，https://www.quantamagazine.org/updates/transformation/mathematicians-race-to-simplify-ai-proofs-2/ （重开）。格林 10-19 在陶哲轩博客的评论也这么说。原帖已删，原件读不到。
- **「入门习题的级别」**：没有找到出处。量子杂志全文没有「习题」「作业」「教科书」这类词（重开）。查得到的只是格兰维尔写那篇是为下学期的课做准备。
- **网站上那句话**：「2026 年 10 月，OpenAI 的内部模型证明了朗道-西格尔零点不存在，没有署名，机器证明由三家各自重跑通过。随后好几位数学家写出了几页长的短证明。」**不写**「学过一学期解析数论就能读懂」「一讲讲完」，那是查证时自己的判断。
- **常数**：郭振宇 $\frac1{100}$、班克斯 0.003，作者署名负责，没有查到独立核过。
- **引它的节**：`siegel-zeros`、`no-siegel-zeros`（证全）、`machine-checked-proofs`（表）、`stepanov-method`（一句）。

### 1.6 $\pi$ 的无理指数是 2 —— 甲

- **命题**：任给 $\varepsilon>0$，除有限多个 $q$ 外，$\left|\pi-\frac pq\right|\ge q^{-2-\varepsilon}$。没有给出从哪个 $q$ 起。
- **谁**：OpenAI 的内部模型，没有署名，2026-10-06。
- **谁核过**：MathVet、oai-math-revised（结果表 PiExponent，重开）、萨瓦。
- **网址**：https://github.com/openai/math/blob/main/lean/docs/017.md
- **网站上那句话**：「2026 年 10 月，OpenAI 公布了 $\pi$ 的无理指数等于 2 的机器证明，没有署名，三家各自重跑通过。还没看到人写的讲解。」
- **引它的节**：`transcendental-numbers`（一句）、`machine-checked-proofs`（表）。

### 1.7 倒数和发散就含任意长的等差数列（埃尔德什第 3 题）—— 甲

- **谁**：OpenAI 的内部模型，没有署名，2026-10-06。
- **谁核过**：MathVet、oai-math-revised（结果表 ErdosReciprocal，重开）。Lean 证的就是原来的问题；论文里更强的界没有形式化，MathVet 因此给这一族记的是「部分」。
- **网址**：https://raw.githubusercontent.com/mathvet/mathvet/main/reviews/openai-math/challenge-status.csv （重开，只读到前三分之一）
- **网站上那句话**：「2026 年 10 月，OpenAI 公布了埃尔德什这条猜想的机器证明，没有署名，两家各自重跑通过。」
- **引它的节**：`primes-in-progressions`。

### 1.8 高斯素数护城河 —— 甲

- **命题**：在高斯素数上走，每步长度有界，就走不到无穷远。
- **谁**：OpenAI 的内部模型，没有署名，2026-10-06。**谁核过**：MathVet、oai-math-revised（GaussianMoat，重开），另有别人重跑。
- **引它的节**：只在 `machine-checked-proofs` 的表里。

### 1.9 黎曼猜想；狄利克雷 $L$ 函数的广义黎曼猜想 —— 甲

- **命题**：$\zeta(s)=0$、$s$ 不是 $-2,-4,\dots$、$s\ne1$，则 $\operatorname{Re}s=\frac12$（Mathlib 的 `RiemannHypothesis`）；任取模 $N$ 的狄利克雷特征标，$0<\operatorname{Re}s<1$ 里的零点都在 $\frac12$ 线上。
- **谁**：Anthropic 的阿尔珀格（Levent Alpöge）和 Claude，2026-11-20。11-25 塞尔诺（Luke Sernau）等放出短得多的改写版。
- **谁核过**：萨瑟兰（11 月 20 到 25 日，页面最后更新 11-27，重开；12-24 又核改写版）；鲁宾斯坦；席勒等。Lean FRO 和 Mathlib Initiative 11-21 联合声明认定命题和证明都正确，**只提黎曼猜想，没有提广义的**（重开）。
- **有没有人读懂**：没有查到谁说自己读懂了全文。塞尔诺的说明写明没有数学家通读过。
- **旁证**：罗宾不等式、拉加里亚斯不等式、舍恩菲尔德的界都不提零点，萨瑟兰都核过。
- **质疑**：尼尔森（J. L. Nielsen）说依赖链上有一个恒真的谓词；席勒 arXiv:2611.37492 回答：事实属实，推不出证明无效。
- **网址**：https://math.mit.edu/~drew/grh/ ；https://math.mit.edu/~drew/shortgrh/ ；https://mrubinst.github.io/grh-lean-verification/ ；https://leanprover-community.github.io/blog/posts/riemann-hypothesis/
- **网站上那句话**：「2026 年 11 月 20 日，Anthropic 的阿尔珀格和 Claude 公布了黎曼猜想的一份 Lean 证明，命题用 Mathlib 原有的定义，好几组人各自重跑都通过。没有同行评审，也没有查到谁说自己读懂了全文。」
- **引它的节**：`riemann-hypothesis`（主讲）；`primes-in-progressions`、`zeros-and-primes`、`primality-testing`、`quadratic-residues`（各链一句）；`machine-checked-proofs`（表）。

### 1.10 所有数域的扩展黎曼猜想 —— 甲

- **命题**：每个数域的戴德金 $\zeta$ 函数，$0<\operatorname{Re}s<1$ 里的零点都在 $\frac12$ 线上。
- **谁**：OpenAI 的内部模型，没有署名，2026-12-12；Anthropic 的阿尔珀格和一位匿名同事用 Claude，12-07 只公布命题，12-14 公开证明。
- **谁核过**：OpenAI 那份，萨瑟兰（12-12，12-24 重来，重开）、鲁宾斯坦、萨瓦；另一份，萨瑟兰、鲁宾斯坦。
- **网址**：https://math.mit.edu/~drew/erh/ ；https://math.mit.edu/~drew/alpoge-anon-claude/ ；https://mrubinst.github.io/openai-erh-lean-check/ ；https://mrubinst.github.io/sernau-erh-lean-check/
- **别写**：两份证明「毫不相干」。后来的核心想法相通。阿廷 $L$ 函数那条没有排除 $\frac12$ 线上的极点。
- **引它的节**：`riemann-hypothesis`。

### 1.11 abc 猜想（整数版）—— 甲

- **命题**：任给 $\varepsilon>0$，两两互素的正整数 $a+b=c$ 里，$c>\operatorname{rad}(abc)^{1+\varepsilon}$ 的只有有限组。
- **谁**：OpenAI 的内部模型，没有署名，2026-12-12；Anthropic 的阿尔珀格和一位匿名同事用 Claude，12-14 公开证明。
- **谁核过**：前一份，萨瑟兰（12-15 全过，重开；命题文字和公共题库相同，只比了文字）、萨瓦；后一份，萨瑟兰、鲁宾斯坦。
- **网址**：https://math.mit.edu/~drew/abc/ ；https://math.mit.edu/~drew/abc-lean/ ；https://github.com/lsernau/abc-lean
- **网站上那句话**：「2026 年 12 月，abc 猜想有了两份来源不同的机器证明，一份来自 OpenAI，没有署名，一份来自 Anthropic 的阿尔珀格和一位匿名同事，用的是 Claude。各有至少两组人重跑通过。没有同行评审，也没有查到谁说自己读懂了全文。」
- **别写**：「所以没有西格尔零点」（要的是对所有数域一致的那种，两家都没证）；「所以费马大定理有了新证明」（$c<\operatorname{rad}^2$ 没有证）；谁受谁启发。
- **引它的节**：`abc-conjecture`。

### 1.12 沙努埃尔猜想，四指数猜想 —— 甲

- **命题**：$z_1,\dots,z_n$ 在 $\Q$ 上线性无关，则 $z_i$ 和 $e^{z_i}$ 这 $2n$ 个数里，至少有 $n$ 个代数无关。
- **谁**：OpenAI 的内部模型，没有署名，2026-12-12。只有这一家。
- **谁核过**：萨瑟兰（九份题目全过，页面 12-19 更新，重开；「$e+\pi$ 和 $e\pi$ 代数无关」直接列在里面；有一项附加的重放内存耗尽，没有拒绝任何一条，换一个检查程序通过）；萨瓦；carlok 另行编译。
- **网址**：https://math.mit.edu/~drew/schanuel/ ；https://github.com/openai/math/blob/main/lean/docs/382.md ；https://github.com/carlok/openai-schanuel-build-check
- **网站上那句话**：「2026 年 12 月 12 日，OpenAI 公布了沙努埃尔猜想的机器证明，没有署名，命题和公共题库里早先写好的那句相同，至少两组人重跑通过。没有同行评审，也没有查到谁说自己读懂了全文。」
- **引它的节**：`schanuel-conjecture`；抽象代数 `field-extensions` 第 8 题。

### 1.13 $\pi,\zeta(3),\zeta(5),\dots$ 代数无关 —— 甲

- **谁**：OpenAI 的内部模型，没有署名，2026-12-12。
- **谁核过**：萨瑟兰（页面 12-14 更新，重开）、萨瓦。
- **网址**：https://math.mit.edu/~drew/leopoldt/ （标题是别的名字，不好找）
- **网站上那句话**：「2026 年 12 月，OpenAI 公布了 $\pi$ 和全部奇数点的 $\zeta$ 值代数无关的机器证明，没有署名，两组人重跑通过。」
- **管不到的**：$\gamma$、$e$、卡塔兰常数。
- **引它的节**：`schanuel-conjecture`；`analysis.euler-maclaurin:317`（要改的旧句子）。

### 1.14 BSD 猜想的秩部分 —— 甲

- **命题**：有理数域上每条椭圆曲线，$L$ 函数延拓到整个平面，在 $s=1$ 处零点的阶数等于有理点群的秩。
- **谁**：OpenAI 的内部模型，没有署名，2026-12-19。
- **谁核过**：萨瑟兰（12-20 通过 48 项，12-24 换机器重来又全过，重开）；麦卡锡（Jack McCarthy，12-20，五份全过，重开）。命题文字和公共题库逐字相同。
- **没有证的**：首项系数的公式；有理数域以外的数域。
- **克雷研究所**：12-23 的声明把它和黎曼猜想并列，说通往严格的人类理解的路会很艰难，没有说接受（重开）。https://www.claymath.org/news/millennium-prize-problems-update-2/
- **网址**：https://math.mit.edu/~drew/openai-bsd/ ；https://jackmccarthy.org/bsd-check
- **网站上那句话**：「2026 年 12 月 19 日，OpenAI 公布了 BSD 猜想里『秩等于零点阶数』这一部分的机器证明，没有署名，对有理数域上所有椭圆曲线成立，两组人各自核过。首项系数的公式仍没有证明。」
- **推论**：滕内尔判别法的反方向。滕内尔的定理本身是 1983 年的。有人把它的反方向也写成 Lean，只有作者自己跑过，网站不提。https://mathworld.wolfram.com/CongruentNumber.html （重开，2026-12 版只写了除以 8 余 3 的情形）
- **引它的节**：`congruent-numbers`。

### 1.15 阿廷的原根猜想 —— 由 ERH 推出的，当定理写

- **怎样说**：胡利 1967 年证明，扩展黎曼猜想推出阿廷猜想，连比例都对。胡利的论文早已发表，ERH 两份证明都核过（1.10），合起来就是。
- **旁证**：MathWorld 2026-12 版：普里兹米奇（Prizmic）把这一步也写成了无条件的 Lean 证明，Palomar 登记处验过；OpenAI 10 月另有一份「无穷多」，由 Xu 写成 Lean 重放通过。https://mathworld.wolfram.com/ArtinsSecondConjecture.html （重开）
- **要括注的**：维基条目还写着未解决。
- **引它的节**：`riemann-hypothesis`、`primitive-roots`（一句）。

### 1.16 评审过的那一篇

- 谷歌 DeepMind 的 AlphaProof Nexus：353 道埃尔德什的题解出 9 道，492 条 OEIS 的猜想解出 44 条。arXiv:2605.22763，2026 年 10 月登在《科学》，doi 10.1126/science.aej2213（期刊信息见报道，原页没有打开）。这批里查到的唯一一篇评审过的。
- **引它的节**：`machine-checked-proofs`（表下一句）。

### 1.17 讲「核查」要用的事

| 事 | 网址 | 小心 |
| --- | --- | --- |
| 库马尔 2026-07-25 的考拉兹「反证」和内核漏洞 | https://leodemoura.github.io/blog/2026-8-24-postmortem-for-the-kernel-soundness-bug-hunt/ ；https://openwall.com/lists/oss-security/2026/08/02/1 | 考拉兹猜想仍未解决。他是自己起疑去查的 |
| 25 位菲尔兹奖得主联名，9-11 | 陶哲轩博客；mathandai.org | 只写事实，不评判 |
| 巴扎德对费马形式化的两面评价 | 见 1.1 的博客 | |
| 186 的 Lean 证明带三条外来公理 | https://github.com/openai/PrimeGaps186 | 当例子用，别当结果用 |
| 埃尔德什第 431 题的「且」和「或」 | erdosproblemaday.com 上的条目 | 一份讲解写错了，不点名 |

---

## 2. 不当定理用的

| 事 | 等级 | 网站怎样写 |
| --- | --- | --- |
| 至少三分之二的零点既单又在临界线上（Anthropic，2026-08-10；拉姆祖里 9 月另给了证明，arXiv:2609.02882） | 乙 | 只在 `riemann-hypothesis` 的一道思考题里提。黎曼猜想有了证明以后，「在线上」已被盖过，剩下「单」那一半 |
| 埃尔德什第 1 题的反例（Epoch 的评测，OpenAI 的 GPT-6 Astra，8-28） | 乙 | `machine-found-counterexamples` 只用旧的下界。要提反例，就写「有人公布，一方核过」 |
| 布罗卡问题只有 4、5、7（12-15） | 甲，带说明 | 写明它依赖的一条深不等式还没有人审过。`abc-conjecture` 一句 |
| 素数小间隙 240、212、186、168、162、156 | 丙 | **不写是几**。写「2014 年以来核过的纪录是 246；之后有人公布过更小的数，都还没有独立核过」 |
| 没有三个连续的幂满数（OpenAI 有论文，没有形式化） | 丙 | `abc-conjecture` 照实写 |
| 更快的整数分解算法（谷歌的 Cogentic，11-25 公布稿子） | 丙 | 不提 |
| 沃伊塔猜想、邦别里-朗猜想、整数的和积猜想、沙群有限 | 乙 | 不提 |
| 准黎曼猜想，$\operatorname{Re}s>\frac78$ 没有零点（OpenAI，10-06） | 甲 | 已被 1.9 盖过，不提 |
| 比尔猜想（OpenAI，12-14） | 甲，偏弱 | 第二方只重新编译过。不提 |
| 望月新一的 abc 证明 | 丁 | 「2012 年宣布，2021 年正式发表，关键一步没有得到多数同行认可。」 |
| 马苏洛（Masullo）的手稿 | 丁 | 不提。最关键的条件还没有证 |

还没有解决的，别顺手写成解决了：哥德巴赫、孪生素数、相邻平方数之间有没有素数、$n^2+1$ 型的素数（https://mathworld.wolfram.com/LandausProblems.html ，重开）、考拉兹、$\gamma$ 是不是无理数、有没有奇完全数。

---

## 3. 以前写错过的说法，别再抄

1. 「Lean 官方认证了广义黎曼猜想」。只认证了黎曼猜想那一条。
2. 「8 月以前的纪录是十二分之五」。$\frac5{12}$ 是「在线上」的比例，不是「既单又在线上」。
3. 「盖塞尔证明了要多少倍有多少倍」。他的反例只超过 2 倍。
4. 「奥斯特曼那条定理：漏掉无穷多素数，而且含无穷多合数」。是「或」。
5. 「高斯列出了九个判别式」。九个是后人用二次域重说的。
6. 「BSD 猜想证完了」。只是秩的那一部分。
7. 「本站作者是 Anthropic 的模型」。作者是用户，文字由 Claude 起草。

## 4. 没有读到的

- X 上的帖子，一条也没有读。《自然》的两篇报道打不开。
- erdosproblems.com 的 robots.txt 不许这类工具抓取，后来的会话都没有读。正文只放链接，不搬它的文字。
- 没有自己编译任何一份 Lean 证明。「核过」都是读别人公开的核查页和日志。
- 没有查到任何一条（1.16 除外）经过同行评审。
