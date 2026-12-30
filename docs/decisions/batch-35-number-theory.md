# 批次 35 · 数论：决定稿

2026-12-25 起草、核稿、定稿。用户 2026-12-30 过目后说「都照推荐建」，51 节大纲（这里 35 节加补稿 16 节）当天落盘。这一步只定小节清单，不写正文。没有改 `content/`、plan.md、TODO.md、代码。

文中约定：

- 新领域 `math.number-theory`「数论」。没写领域的小节是数论的；抽象代数的节也常省掉领域名，标题查第 2.1 节的表就分得清。
- `小节 pN` 指第 N 题，`#锚点` 指锚点，`小节:行号` 指那一节的 `lesson.md`，`yaml:行号` 指 `problems.yaml`。
- 层级是页面上的「第 N 层」（根是第 1 层），用只读脚本试算，落盘时以构建为准。
- **证全**：讲解里给完整证明。**只引**：别的节证过，链过去。**只叙述**：正文写明「这是定理，这里不证」。
- 题目点子前的字：「史」历史题，「境」真情境，「难」「思考」是难度档，没标的是纯数学题；★ 是最想让人做的。每节先列 5 到 7 个点子，写稿时补成 8 道。点子不是定稿，简单题、中等题要照「网页能判」改写。
- 带数的答案用 node 算过，核稿的会话另写脚本算过一遍，定稿新添的数又算过。写稿、审查照流程独立重算。
- 史实和网上的事的来源标记：〔原〕打开原页读到的，〔二〕二手网页，〔搜〕只看到搜索摘要，〔记〕凭记忆。〔二〕〔搜〕〔记〕写稿时都要再核。
- 2026 年 AI 的成果，每条的命题、等级、网址、哪天核的、网站上用哪句话，都登记在 `docs/briefs/number-theory-ai-sources.md`。状态有变先改那里。

---

## 批准和补充

用户 2026-12-30 过目后说「都照推荐建」，压过下面和第 6 节里「待定」的话：

1. **35 个小节全建**，补稿的 16 节也全建。
2. **机器核过、还没有人读懂的结果当定理用**，每次写明是机器核过的，称呼照 3.0。本领域证全的定理一条也不靠它们。
3. **先写这份主稿的 7 波，补稿接在后面**，和数理统计、量子信息、原子核与粒子、天体物理穿插着写。

当时问的两件事，写在第 6 节：

1. **35 个小节 id**（写成以后撤不回）。推荐全建。
2. **机器核过、还没有人读懂的结果，网站上当定理用，还是当猜想写。** 推荐当定理用，每次都说明是机器核过的。

我替用户定的小事，照推荐写进了正文，不同意直接改：标题、次序、分段、前置、每节分钟、哪道题放哪一节、西格尔零点拆成两节、多加一节「哪些整数是直角三角形的面积」。这些写成以前都改得动。

**2026-12-30 改过一次，只改过时的话。** 用户当天说「数论部分 加算术几何的内容」，另有一份补稿 `batch-35-arithmetic-geometry.md`，节、前置、波次都写在那里，也待用户过目。小节清单没有动，题目只改了「找错」一道。改了这几处：

- 3.31 第 5 条、「找错」那题、误区，3.36 的 BSD 一行，3.0 不证的那张表，第 6 节第 2 条：BSD 猜想首项系数的公式，12 月下旬也有了机器证明，两组人重跑通过，连沙群有限一起。原来写「公式还没有」。3.31 的「注意」补了滕内尔反方向的新情况。
- 第 0 节、2.3：全站现在 842 节（写完 777 节，另有 65 节只有大纲），加这 35 节是 877 节。35 节的层级重算过，不变。
- 1.2、2.1、3.4、3.5、3.23、3.34、4.1、4.4：`finite-fields`、`splitting-fields`、`field-extensions` 都写完了，不用再等。
- 第 8 节、3.0：椭圆曲线加法的结合律有不长的完整证明，用理想的乘法，补稿里单独一节证。原来写「没有又短又初等的」。
- 1.3、第 7 节：$p$ 进数收进补稿；秩的纪录、希尔伯特第十问题的现状登记在来源登记 1.20、1.24。

---

写这一批以前先看（2026-12-25 记，写抽象代数时变了的）：

- 抽象代数 `finite-fields` 已写完，用掉了两处题材。第 5 题把高斯数素数（给恩克的信）和他数不可约多项式放在一起比；第 6 题用了高斯日记的最后一条，证了 $p$ 除以 4 余 3 的情形，第 3 级提示末尾写出了余 1 的式子和 $p=5,13,17,29$ 时的点数 4、4、12、36（不算无穷远的 4 个点）。所以 `stepanov-method` 的开头和 `prime-number-theorem` 的开头要回指它，数换开：前者别再数 $p=13$、$29$。

写到后面几节时已经变了的（压过后面的正文）：

- `transcendental-numbers` 已写完（4670 字、90 分钟）：锚点 `thm-irrationality-criterion`、`thm-three-integrals`、`thm-e-continued-fraction`、`thm-factorial-derivatives`、`thm-hermite-identity`、`thm-pi-irrational`、`def-irrationality-exponent`、`thm-exponent-bounds`、`thm-e-exponent`、`def-algebraic-number`、`thm-e-transcendental`、`thm-lindemann-weierstrass`、`thm-gelfond-schneider`。`schanuel-conjecture` 直接引两条只叙述的定理，$\zeta(5)$ 的现状留给它；`machine-checked-proofs` 的表要收「$\mu(\pi)=2$ 的机器证明，谁核过、有没有人读懂」一行。写稿会话见到 2026 年 9 月的预印本 arXiv:2609.11276，把 $\pi$ 的无理指数的上界改到 7.10186，只见摘要，没有核，写那一节时查。第 2 题答案 B、D。
- `mertens-theorems` 已写完（4150 字、80 分钟）：锚点 `def-omega`、`thm-mertens-first`、`thm-mertens-second`、`thm-mertens-constant`、`thm-mertens-third`、`def-mertens-theorems`、`thm-turan`、`thm-hardy-ramanujan`、`thm-big-omega`、`thm-typical-divisors`。`sieve-methods`：$2e^{-\gamma}$ 和「多算约 12.3%」在第 2 题用掉了，3.18 的例 1 要换，并兑现第 2 题解答许诺的「每个素数丢的零头」那笔账，写成后删掉解答末尾「那一节还没有写」。`prime-number-theorem` 别再问 1.08366、$10^{20}$ 处的 1.0233、「有极限就推得出」和反例权重（第 6、7 题）；`primes-in-progressions`、`sieve-methods` 写成后给第 8 题补链接；`integer-factorization` 讲光滑数时回指第 4 题。第 3 题答案 B、E。3.17 要改：倒数和过 4 的素数是 19 位；100 位的数平均 5.7 个素因数；哈代说的是汽车牌号和火车车厢号；切比雪夫 1848 年提交。
- `primitive-roots` 已写完（4589 字、89 分钟）：锚点 `def-primitive-root`、`thm-full-period`、`thm-primitive-root-count`、`thm-primitive-root-test`、`thm-lifting-exponent`、`thm-primitive-root-prime-power`、`thm-units-power-two`、`thm-primitive-root-classification`、`def-index`、`thm-index-laws`、`thm-power-residue`。`primality-testing` 检验原根引 `#thm-primitive-root-test`，方根的个数引 `#thm-power-residue`；升幂引理只有锚点，要当名词用再进表。`abc-conjecture` 别再验 1093、3511，别再问「换成 3」和抽签式的猜测（第 7 题）；`integer-factorization`、`primality-testing` 别再用 RANDU、16807、Poseidon 的 $k$ 次方、戴森的 18 位数、尚克斯的循环节表。`riemann-hypothesis` 写成后，本节末尾阿廷猜想那段补锚点。第 3 题答案 B、D。3.12 要改：尚克斯表里三处错是 6952（该是 6592）、1984（该是 64）、3237（该是 6474）；二次剩余不在这一节的前置链上，不能拿来查错。
- `dirichlet-characters` 已写完（6676 字、129 分钟，贴着上限）：锚点 `def-dirichlet-character`、`thm-character-values`、`def-principal-character`、`thm-character-count`、`thm-characters-separate`、`thm-character-orthogonality`、`thm-pick-class`、`thm-character-partial-sum`、`def-real-character`、`thm-real-mod-prime`、`def-induced-character`、`thm-coprime-lift`、`thm-induced-test`、`thm-smallest-modulus`、`def-conductor`、`def-primitive-character`、`thm-primitive-inducer`、`thm-character-factor`、`thm-real-prime-power`、`def-fundamental-discriminant`、`thm-real-primitive`。`primes-in-progressions`（3.21）主线加一条：兑现开头的素数乘积确实等于 $\frac\pi4$，做法写在这一节的审查报告第 9 节；再兑现「除了主特征标，别的特征标都掀不起大浪」。`#thm-character-partial-sum` 的界是 $\frac{\varphi(q)}2$。高斯和只在第 5 题题干起名，没有锚点，没有进表。`equidistribution`、`prime-number-theorem` 别再用高斯 1805 年的信、欧拉和为 $\frac\pi2$ 的那串正负号、照欧拉的办法「证」出 $\ln2=0$。第 2 题答案 A、E。3.20 要改：欧拉没有换序，做完任何有限步都对，坏在最后取极限那一跳；「纯证明」点子要加 $f(1)=1$；1738 年的信不在 cut-the-knot 那一页。
- `binary-quadratic-forms` 已写完（4468 字、86 分钟）：锚点 `def-binary-form`、`def-form-equivalence`、`thm-equivalence-invariants`、`def-reduced-form`、`thm-reduction`、`thm-class-number-finite`、`def-class-number`、`thm-represent-discriminant`、`thm-represent-prime`、`thm-class-one-primes`、`thm-x2-5y2`、`thm-prime-values`、`thm-class-number-one`、`def-fundamental-discriminant`。基本判别式在这里进表，不把 1 算进去；「网」就是 `modular-forms` 那边的格，化简互指时引 `#thm-reduction`。`no-siegel-zeros` 接黑格纳 1952 年的故事，13 个判别式里 9 个是基本判别式；`riemann-hypothesis` 只问「65 个是不是全部」；`integer-factorization` 讲「两种写法就能分解」时回指第 7 题。第 3 题答案 E。3.8 要改：费马「3、7 型之积」那一条在 1658 年给迪格比的信里，不在 1654 年给帕斯卡的信里。
- `chebyshev-estimates` 已写完（3928 字、76 分钟）：锚点 `def-prime-counting`、`def-chebyshev-functions`、`thm-psi-lcm`、`thm-psi-theta`、`thm-theta-upper`、`thm-central-binomial`、`thm-psi-lower`、`thm-chebyshev-bounds`、`thm-pi-theta`、`thm-bertrand`。没有选择题。`mertens-theorems`、`prime-number-theorem` 直接引 $\pi(x)=\frac{\theta(x)}{\ln x}+O(\frac x{(\ln x)^2})$（`#thm-pi-theta`）；勒让德的 1.08366 和「极限若存在必是 1」留给 `mertens-theorems`，这里没有提。`abc-conjecture` 引 `#thm-theta-upper`，对一切 $x>0$ 成立；`riemann-hypothesis` 要更紧的 $\psi-\theta$，由 `#thm-psi-theta` 证明里的展开加 `#thm-theta-upper` 两行可得。`arithmetic-functions` 末尾的 $\ln(n!)=\sum\lfloor n/d\rfloor\Lambda(d)$ 没有锚点，`mertens-theorems` 也要用，收尾时补一个。3.16 要改：切比雪夫 1850 年用的是五个阶乘的组合，不是二项式系数；伯特兰写的是 $\frac N2$ 和 $N-2$ 之间，核到六百万，折成 $n$ 才是三百万；格林菲尔德「父子」没有出处，反方向原文附注说了。
- `polynomial-congruences` 已写完（3844 字、74 分钟）：锚点 `thm-gluing`、`def-solution-count`、`thm-solution-count`、`def-formal-derivative`、`thm-taylor-integer`、`def-lift`、`thm-hensel-simple`、`thm-simple-root-count`、`thm-hensel`、`thm-square-prime-power`、`thm-square-power-two`。`sieve-methods` 要「解数等于各素数幂上解数之积」时引 `#thm-solution-count`，不是 3.18 写的 `#thm-gluing`；`local-global-principle` 拼平方根引 `#thm-gluing`，还要兑现第 7 题末尾「三个系数都是正整数的 $ax^2+by^2=cz^2$，查完余数就够了」。`primitive-roots` 要接的「只用 1 和 2」是第 5 题（1），已证全；`p-adic-numbers` 要把拉马努金的 $2^n-7$ 证完（第 6 题许诺的），$\frac43$ 和 $-\frac43$ 在第 8 题用掉。「提升」「形式导数」只有锚点，要当名词用再进表、回来补标。第 2 题答案 E。3.5 要改：塞尔默那条模 9 不是提升不动，是定理用不上。
- `partial-summation` 已写完（4384 字、85 分钟）：锚点 `def-big-o`、`def-asymptotic`、`thm-summation-by-parts`、`thm-abel-summation`、`thm-harmonic-sum`、`thm-log-sum`、`thm-hyperbola-method`、`thm-divisor-average`、`thm-dirichlet-test`、`thm-mobius-inverse-squares`、`thm-phi-average`。`mertens-theorems` 要兑现「典型的数有几个素因数」那一类结论；`dirichlet-series` 例 1 回指 `#thm-divisor-average`；`dirichlet-characters` 的例子没有碰模 3、4、8 的特征标，可以用；`prime-number-theorem`、`zeros-and-primes` 别重问 $\sum\frac{\mu(n)}n$ 有界。第 3 题答案是 A、C、D。3.15 要改：$10^6$ 处误差 92 是碰巧，不能拿它比指数；古德温只是打算列到 1024；沙尔特的数出自劳斯·鲍尔的书。
- `sums-of-squares` 已写完（4381 字、85 分钟）：锚点 `thm-squares-mod-eight`、`thm-four-square-identity`、`thm-two-squares-minus-one`、`thm-four-squares-halving`、`thm-four-squares-descent`、`thm-lagrange-four-squares`、`thm-three-squares`、`def-triangular-number`、`thm-eureka`、`thm-jacobi-four`、`def-waring-g`、`thm-waring-lower`。三平方和定理的充分性只叙述。这一节没有选择题。用掉了丢番图和巴歇补的条件、拉马努金的名单、1-3-5 猜想、刘维尔的恒等式、高斯的日记、奥布里的直线、年龄证明的信封，`local-global-principle`、`integer-factorization` 别重用。3.9 要改：巴歇试到 325 有出处（1621 年版 241–242 页）；1-3-5 猜想 2025 年有勘误，补查后仍成立；雅可比 1829 年的书里已经证了写法的种数。
- `quadratic-reciprocity` 已写完（5607 字、108 分钟）：锚点 `thm-quadratic-reciprocity`、`thm-quotient-parity`、`def-lattice-point`、`def-jacobi-symbol`、`thm-jacobi-multiplicative`、`thm-jacobi-reciprocity`、`def-discriminant-symbol`、`thm-discriminant-character`、`thm-discriminant-sign`、`thm-residue-by-remainder`、`def-adjoined-root`、`thm-conjugate-power`。`primality-testing`、`no-siegel-zeros` 引 `#thm-conjugate-power`：第一句对任何整数 $d$ 都成立，「有逆元」那一句要 $d$ 是非剩余。`dirichlet-characters`、`binary-quadratic-forms` 引 $\chi_D$ 的三条。`primality-testing` 别再用 323、377、1891；高斯第 129 条在第 6 题；末位 9 的素数无穷多在第 7 题证过；`integer-factorization` 的「平方相同的两个根能分解」在第 8 题用掉了。第 4 题答案是 B、E。3.7 要改：抛硬币照布卢姆 1981 年的原文，猜的是雅可比符号，不是一对平方根。
- `elliptic-curves` 已写完（4544 字、88 分钟）：锚点 `thm-third-root`、`def-elliptic-curve`、`def-chord-tangent-law`、`thm-addition-formulas`、`thm-repeated-root`、`thm-group-law`、`def-congruent-number`、`thm-three-squares`、`thm-congruent-curve`、`thm-one-not-congruent`、`thm-infinitely-many-triangles`、`thm-mordell`、`def-rank`。结合律、莫德尔只叙述，`elliptic-group-law`、`mordell-theorem`、`two-descent` 从这里接；$y^2=x^3-36x$ 的秩恰好是 1 留给 `two-descent` 的例 2。`congruent-numbers` 的 157 两条直角边这里已写，那边回指；「n 乘平方数会不会变」第 1 题用掉了。第 1 题答案是 A。3.11 要改：药瓶题连线要先对调其中一点的坐标；斜边的 2 的指数恰好小 1。3.31 要改：斐波那契证没证成 1 不是同余数，来源说法相反，不写定论。
- `quadratic-residues` 已写完（3894 字、75 分钟）：锚点 `def-quadratic-residue`、`thm-half-residues`、`thm-euler-criterion`、`thm-wilson-fermat`、`def-legendre-symbol`、`thm-legendre-multiplicative`、`thm-minus-one-residue`、`thm-primes-one-mod-four`、`thm-gauss-lemma`、`thm-two-residue`、`thm-mersenne-divisor`。这一节没有选择题。`quadratic-reciprocity` 接「奇素数何时是平方」，欧拉 1774 年信里的 10 模 59 用作例 1 了；素性判别那一节别再用 341 和 $2^{31}-1$；斯捷潘诺夫那一节可以回指第 8 题（整圈相关是 −1）；黎曼猜想那一节写成后给第 6 题补锚点。3.6 要改：最少 7 人是埃尔德什 1963 年就知道的，塞凯赖什夫妇 1965 年得出的是任挑三人至少 19 人。
- `periodic-continued-fractions` 已写完（4676 字、91 分钟）：锚点 `def-periodic-cf`、`def-quadratic-irrational`、`thm-periodic-quadratic`、`thm-lagrange-periodic`、`thm-galois-pure`、`thm-sqrt-algorithm`、`thm-sqrt-period`、`def-pell`、`thm-norm-convergent`、`thm-pell-solvable`、`thm-pell-convergent`、`def-fundamental-solution`、`thm-pell-all`、`thm-negative-pell`。这一节没有选择题。`integer-factorization` 引 `#thm-sqrt-algorithm`、`#thm-norm-convergent`；`abc-conjecture` 要引「挨着的幂满数有无穷多对」时指第 6 题。3.2 要改：误区「d 越大最小解越大」会答掉第 2 题，已换；纪录多一列 181。
- `arithmetic-functions` 已写完（5091 字、98 分钟）：锚点 `def-valuation`、`thm-valuation-divides`、`thm-coprime-divisors`、`thm-legendre-formula`、`def-arithmetic-function`、`def-divisor-functions`、`def-multiplicative-function`、`thm-divisor-functions`、`def-perfect-number`、`def-amicable-numbers`、`thm-euclid-euler`、`def-dirichlet-convolution`、`def-basic-arithmetic-functions`、`thm-convolution-laws`、`thm-convolution-multiplicative`、`def-mobius`、`thm-mobius-sum`、`thm-mobius-inversion`、`thm-phi-sum`、`thm-phi-product`、`def-mangoldt`、`thm-mangoldt-sum`。`chebyshev-estimates` 要的 $\ln(n!)=\sum\lfloor n/d\rfloor\Lambda(d)$ 在讲解末尾写出来了，库默尔的进位规则在第 5 题证过。5040 的钩子在第 2 题解答末尾：因数和 19344，有一条不等式它没有守住，`riemann-hypothesis` 收。这一节没有选择题。用掉了克里克不用逗号的密码、柜门谜题、阶乘末尾的零、塔比和帕格尼尼、普莱的数链、卡迈克尔证错的定理（1807=13×139）。
- `rational-points` 已写完（4617 字、89 分钟）：锚点 `def-primitive-triple`、`thm-coprime-product-power`、`thm-pythagorean-triples`、`def-rational-point`、`def-nondegenerate-conic`、`thm-conic-points`、`thm-circle-three`、`thm-infinite-descent`、`thm-fermat-fourth`、`thm-triangle-square-area`、`thm-fourth-difference`、`thm-fermat-last`。`#thm-fermat-fourth` 的证明是编号的九步，`machine-checked-proofs` 要兑现「拿这九步逐步问凭什么」；`elliptic-curves` 说 1 不是同余数，直接引 `#thm-triangle-square-area` 的后一句；互素两数之积是 n 次方则各是 n 次方，引 `#thm-coprime-product-power`。第 3 题用了比尔奖，只写 1997 年的悬赏，没有说解决没有；来源登记里比尔猜想那一条要是升了级，回头看它。3.10 要改：费马在页边写的只是要点，不是完整的证明。
- `continued-fractions` 已写完（5241 字、101 分钟）：锚点 `def-continued-fraction`、`thm-finite-cf`、`def-convergent`、`thm-convergent-recursion`、`thm-convergent-determinant`、`thm-convergent-lowest-terms`、`thm-fraction-gap`、`thm-infinite-cf`、`def-complete-quotient`、`thm-convergent-error`、`def-best-approximation`、`thm-best-approximation`、`thm-best-are-convergents`、`thm-legendre-criterion`、`thm-dirichlet-approximation`。勒让德判据照无理数陈述，有理数的情形在边界情况里有短证明，`integer-factorization` 要用时看一眼。完全商只有锚点，`periodic-continued-fractions` 要是当名词用，进表并回来补标。它先用了「$\pi$ 是无理数」，`transcendental-numbers` 要兑现。例 1 没有用音阶（会说掉第 3 题）。4.3 要改：`matrix-lie-groups` 第 1 题链的是 `#thm-convergent-lowest-terms`，两处旧欠账都已回填。

## 0. 一页摘要

- **35 节，3905 分钟，约 65 小时，分 7 波写，每波 5 节。** 每节 90 到 125 分钟，没有一节估过 130。历史题的点子一共 126 个，每节至少 3 个。
- 你先问的两节连分数排在最前面，头两波就写完。你点名的朗道-西格尔零点写两节，**从头证全，主定理没有一步是「这里不证」**。黎曼猜想、abc、沙努埃尔各一节，讲它们说了什么、能推出什么、核到了哪一步。

| 段 | 节 | 小时 | 这一段讲什么 |
| --- | --- | --- | --- |
| 一　连分数和逼近 | 3 | 6.2 | 怎样用分数挨近一个数？$x^2-61y^2=1$ 的最小解为什么有十位数？$\pi$ 是无理数、$e$ 是超越数，怎样证？ |
| 二　同余和平方 | 5 | 8.9 | 一个数的末位，怎么管得着它整除第几个斐波那契数？$n^2+n+41$ 之后为什么没有第七个？ |
| 三　方程有没有整数解 | 3 | 5.1 | 每个数都是四个平方数之和。炮弹堆成的金字塔能铺成正方形，两条直线就找到 24 层。 |
| 四　素数和密码 | 3 | 5.6 | 证明了一个数有因数，却拿不出因数来，怎么会？锁为什么要「一个容易、一个难」？ |
| 五　素数有多少 | 5 | 9 | 只用二项式系数就能数素数。1994 年一位教授数孪生素数，数出了奔腾芯片的毛病。 |
| 六　等差数列和西格尔零点 | 6 | 11.3 | 末位是 7 的素数有没有无穷多？一个零点贴在 1 旁边会怎样，为什么不可能？**这一段把没有西格尔零点证全。** |
| 七　$\zeta$ 函数 | 4 | 7.9 | 高斯十五岁看出来的规律怎样证？零点怎么会知道素数在哪里？ |
| 八　2026 年的机器证明 | 6 | 11.1 | 这半年 AI 做成了什么，核到哪一步，还差什么。每节的骨架都是一块你能亲手证的数学。 |

- **最精彩的五个悬念：**
  1. 祖冲之说圆周率是 $\frac{355}{113}$。想找一个更准的分数，分母最少要多大？16604（`continued-fractions`）。
  2. 面积是 157 的分数边直角三角形，最简单的一个，斜边的分子有 48 位。今天不用把它写出来：数两串格点，都是 0 个，一行就知道有（`congruent-numbers`）。
  3. 三件「试了都对」的事，第一个反例是 5777；是两亿八千多万；是一个 16 位的数。试到多少才算数（`machine-found-counterexamples`）？
  4. 柏拉图要他的城邦有 5040 户，因为它的因数多。有一条不等式，比 5040 大的数全都遵守，5040 偏偏不守。它和黎曼猜想是同一件事（第二段埋下，最后一节收）。
  5. 传言说朗道-西格尔零点的证明压到了三页，成了入门习题。你自己从头证一遍，用两节，再来判断（`siegel-zeros`、`no-siegel-zeros`）。
- **你问的那句传言，核实的结果**：「三页」属实，量子杂志报道过，作者是剑桥的一个本科生。「入门习题的级别」没有找到出处，是夸张。三页放得下，是因为它把几步当成大家都知道的。
- **从哪里进都行**（只算新节）：连分数 2 节，4 小时。直角三角形的面积 4 节，7 小时。沙努埃尔 5 节，9.5 小时。abc 6 节，11 小时。没有西格尔零点 11 节，20 小时，不用先学复分析。黎曼猜想 16 节，30 小时，要先学完复分析。
- **一句话串到底**：不是零的整数，绝对值至少是 1。连分数靠它，$e$ 和 $\pi$ 是无理数靠它，数素数靠它，没有西格尔零点也靠它（3.0 有表）。
- **试算**：第 10 层到第 29 层，全站 842 节变 877 节（12-30 重算）。已有的小节层级一节不变，多余前置 0，环 0，不存在的前置 0，重名 0。

---

## 1. 写哪几节

### 1.1 总表

| # | 小节 id 末段 | 标题 | 层 | 分钟 | 波 | 新概念 |
| --- | --- | --- | --- | --- | --- | --- |
| | **一　连分数和逼近** | | | | | |
| 1 | `continued-fractions` | 连分数与最佳逼近 | 10 | 120 | 1 | 连分数；渐近分数 |
| 2 | `periodic-continued-fractions` | 循环连分数与佩尔方程 | 11 | 125 | 2 | 循环连分数；佩尔方程 |
| 3 | `transcendental-numbers` | 无理数与超越数 | 11 | 125 | 3 | 无理指数；超越数 |
| | **二　同余和平方** | | | | | |
| 4 | `arithmetic-functions` | 算术函数与莫比乌斯反演 | 10 | 110 | 1 | 积性函数；狄利克雷卷积 |
| 5 | `polynomial-congruences` | 同余方程与亨泽尔引理 | 11 | 90 | 4 | 解的提升 |
| 6 | `quadratic-residues` | 二次剩余 | 10 | 100 | 1 | 二次剩余；勒让德符号 |
| 7 | `quadratic-reciprocity` | 二次互反律 | 11 | 110 | 2 | 雅可比符号 |
| 8 | `binary-quadratic-forms` | 二元二次型与类数 | 12 | 125 | 6 | 型的等价；类数 |
| | **三　方程有没有整数解** | | | | | |
| 9 | `sums-of-squares` | 四平方和定理 | 10 | 95 | 1 | （主要是定理） |
| 10 | `rational-points` | 勾股数与无穷递降 | 10 | 95 | 1 | 有理点；无穷递降 |
| 11 | `elliptic-curves` | 椭圆曲线上的有理点 | 11 | 115 | 2 | 椭圆曲线；同余数 |
| | **四　素数和密码** | | | | | |
| 12 | `primitive-roots` | 原根与指标 | 16 | 100 | 5 | 原根；指标 |
| 13 | `primality-testing` | 素性判别 | 17 | 115 | 6 | 强检验的证人 |
| 14 | `integer-factorization` | 大数分解与 RSA 的攻防 | 18 | 120 | 7 | RSA；光滑数 |
| | **五　素数有多少** | | | | | |
| 15 | `partial-summation` | 大 O 记号与分部求和 | 12 | 105 | 2 | 大 O；分部求和 |
| 16 | `chebyshev-estimates` | 素数有多少：切比雪夫估计 | 13 | 110 | 3 | $\theta(x)$、$\psi(x)$ |
| 17 | `mertens-theorems` | 梅滕斯定理 | 14 | 115 | 4 | 梅滕斯常数 |
| 18 | `sieve-methods` | 筛法与布伦定理 | 15 | 110 | 5 | 筛法；布伦常数 |
| 19 | `equidistribution` | 一致分布与指数和 | 16 | 100 | 7 | 一致分布；外尔和 |
| | **六　等差数列和西格尔零点** | | | | | |
| 20 | `dirichlet-characters` | 狄利克雷特征标 | 17 | 115 | 3 | 狄利克雷特征标；导子 |
| 21 | `primes-in-progressions` | 等差数列里的素数 | 18 | 120 | 5 | $L(1,\chi)$ |
| 22 | `bounded-prime-gaps` | 素数小间隙：从张益唐到梅纳德 | 19 | 115 | 6 | 可容许组 |
| 23 | `stepanov-method` | 有限域上的黎曼猜想 | 13 | 100 | 3 | 重数；辅助多项式 |
| 24 | `siegel-zeros` | 朗道-西格尔零点 | 19 | 110 | 6 | 西格尔零点；惰性、分裂素数 |
| 25 | `no-siegel-zeros` | 没有西格尔零点 | 20 | 120 | 7 | （主要是定理） |
| | **七　$\zeta$ 函数** | | | | | |
| 26 | `dirichlet-series` | 狄利克雷级数与欧拉乘积 | 25 | 115 | 4 | 狄利克雷级数；欧拉乘积 |
| 27 | `prime-number-theorem` | 素数定理 | 26 | 120 | 5 | （主要是定理） |
| 28 | `zeta-functional-equation` | ζ 函数的延拓与函数方程 | 27 | 125 | 5 | 函数方程；临界带 |
| 29 | `zeros-and-primes` | 零点与素数的误差 | 28 | 115 | 6 | 显式公式（叙述） |
| | **八　2026 年的机器证明** | | | | | |
| 30 | `machine-checked-proofs` | 机器怎样核对证明 | 11 | 110 | 2 | 形式化；内核 |
| 31 | `congruent-numbers` | 哪些整数是直角三角形的面积 | 12 | 110 | 3 | BSD 猜想 |
| 32 | `machine-found-counterexamples` | 机器找到的反例 | 12 | 90 | 4 | （无） |
| 33 | `abc-conjecture` | abc 猜想 | 15 | 120 | 4 | 根基 |
| 34 | `schanuel-conjecture` | 沙努埃尔猜想 | 18 | 115 | 7 | 代数无关；超越次数 |
| 35 | `riemann-hypothesis` | 黎曼猜想 | 29 | 120 | 7 | （用定理） |

合计 3905 分钟。估法：近期写成的抽象代数，每个带锚点的定义、定理约 8 分钟，长证明另算。标 125 的四节最险，退路写在各节的「篇幅风险」。

### 1.2 波次

同一波的节互不为前置，别互相引。

| 波 | 节 | 分钟 |
| --- | --- | --- |
| 1 | `continued-fractions`、`arithmetic-functions`、`quadratic-residues`、`rational-points`、`sums-of-squares` | 520 |
| 2 | `periodic-continued-fractions`、`partial-summation`、`quadratic-reciprocity`、`elliptic-curves`、`machine-checked-proofs` | 565 |
| 3 | `chebyshev-estimates`、`dirichlet-characters`、`congruent-numbers`、`transcendental-numbers`、`stepanov-method` | 560 |
| 4 | `mertens-theorems`、`dirichlet-series`、`abc-conjecture`、`machine-found-counterexamples`、`polynomial-congruences` | 530 |
| 5 | `primes-in-progressions`、`sieve-methods`、`zeta-functional-equation`、`prime-number-theorem`、`primitive-roots` | 575 |
| 6 | `siegel-zeros`、`bounded-prime-gaps`、`zeros-and-primes`、`binary-quadratic-forms`、`primality-testing` | 580 |
| 7 | `no-siegel-zeros`、`riemann-hypothesis`、`integer-factorization`、`schanuel-conjecture`、`equidistribution` | 575 |

不用等别的领域：外面的前置都已写成，抽象代数的 `field-extensions` 也写完了。

### 1.3 取舍的理由

- **两节连分数、二次剩余和互反律、素性判别和大数分解，都不合并。** 合起来都超过 130 分钟，而且各是一个问题：「怎样判断」和「为什么对称」，「是不是素数」和「拆开它」。
- **朗道-西格尔零点拆两节。** 合起来超过 200 分钟，用的工具几乎不重叠：第一节全是分部求和，说「一个零点贴着 1 会怎样」；第二节全是代数，说「为什么不可能」。
- **多加一节「哪些整数是直角三角形的面积」。** 起草稿漏了它。这半年两个千禧年问题有了机器证明，讲了黎曼猜想，不能不讲 BSD。它又是几条大成果里读者最能亲手用上的。
- **「机器怎样核对证明」不排第一。** 原来它的前置只有整除，页面上会排在领域第一节，一条数论定理还没见过就讲 Lean 的内核。改挂 `rational-points`，排到第 11 层，例子也换成刚证过的费马大定理 $n=4$。
- **斯捷潘诺夫方法单独一节，当桥。** 同一个想法，在有限域的曲线上五十多年前就成了，2026 年搬到了整数上。没有西格尔零点的证明要借它的「重数」。
- **复分析的四节放最后。** 复分析那条链本来就深。别的 30 节不用等它（黎曼猜想那一节除外，它排在四节后面）。
- **一致分布留着。** 原稿标「可选」。它的开头讨喜，又正好回答概率论本福特那道题留下的「为什么均匀」。
- **不要的**：圆法和罗特定理（不在主线上，写全要三四页）；阿达马乘积和显式公式的证明（要补两节整函数）；三平方和定理的充分性、型的复合、三次互反律；密码单独一节（归计算机的 `security`）；$p$ 进数单独一节（这 35 节里只在 `polynomial-congruences` 提一句；补稿里加了，接在它后面）。

想少写，从没有后续的 11 节里删，见 2.3。

---

## 2. 大纲

### 2.1 goal 和前置

领域 `math.number-theory`「数论」，`proofPolicy: full`。标题、goal、前置落盘时照抄，goal 里的式子改成 `$…$`。前置都撤得回。

| 小节 | goal | 直接前置 |
| --- | --- | --- |
| `continued-fractions` | 会把一个数展开成连分数，用渐近分数估计误差，并证明渐近分数是同样大小的分母里最好的逼近。 | 抽象代数 `divisibility`；数学分析 `nested-intervals` |
| `periodic-continued-fractions` | 会证明连分数循环当且仅当这个数是整系数二次方程的无理根，并用它求出佩尔方程的全部正整数解。 | `continued-fractions` |
| `transcendental-numbers` | 会证明 π 是无理数、e 是超越数，并用无理指数说明一个数有多难用分数逼近。 | `continued-fractions`；单变量微积分 `integration-by-parts`；单变量微积分 `higher-derivatives` |
| `arithmetic-functions` | 会用素因数分解计算因数个数、因数之和与欧拉函数，会做狄利克雷卷积，并用莫比乌斯反演从因数和反求原来的函数。 | 抽象代数 `modular-arithmetic` |
| `polynomial-congruences` | 会把模 n 的方程拆成模素数幂的方程，用亨泽尔引理把模 p 的解逐级提升，并数出解的个数。 | `arithmetic-functions` |
| `quadratic-residues` | 会用欧拉判别法和高斯引理判断一个数是不是模 p 的平方，并说出 -1 和 2 是哪些素数的二次剩余。 | 抽象代数 `modular-arithmetic` |
| `quadratic-reciprocity` | 会证明二次互反律，用雅可比符号不分解就算出勒让德符号，并说明固定 d 时它只看 p 除以 4d 的余数。 | `quadratic-residues` |
| `binary-quadratic-forms` | 会把正定的二元二次型化简，求出给定判别式的类数，并用它判断哪些素数写得成 x²+ny² 的样子。 | `quadratic-reciprocity`；线性代数 `determinant-properties` |
| `sums-of-squares` | 会证明每个正整数都是四个平方数之和，说出哪些数三个平方不够，并给出沃林问题里个数的下界。 | 抽象代数 `modular-arithmetic` |
| `rational-points` | 会用一条直线求出圆锥曲线上的全部有理点，并用无穷递降证明直角三角形的面积不会是平方数、四次的费马方程没有正整数解。 | 抽象代数 `modular-arithmetic` |
| `elliptic-curves` | 会用弦和切线由已知的有理点造出新的有理点，说明这些点成群，并把同余数问题化成椭圆曲线上找点。 | `rational-points`；抽象代数 `groups`；单变量微积分 `implicit-differentiation` |
| `primitive-roots` | 会判断哪些模数有原根，会从模 p 的原根造出模素数幂的原根，并用指标把乘方方程化成一次同余方程。 | `polynomial-congruences`；抽象代数 `finite-abelian-groups` |
| `primality-testing` | 会用米勒-拉宾检验判断大数是不是素数，证明合数每次至多有四分之一的机会蒙混过去，并用卢卡斯-莱默判别法检验梅森数。 | `primitive-roots`；`quadratic-reciprocity` |
| `integer-factorization` | 会说明 RSA 为什么解得开，会用费马、波拉德和连分数的办法分解整数，并判断怎样选密钥会被攻破。 | `periodic-continued-fractions`；`primality-testing` |
| `partial-summation` | 会用大 O 记号写误差，用分部求和、双曲线法算出算术函数的平均值。 | `arithmetic-functions`；单变量微积分 `comparison-tests`；单变量微积分 `integration-by-parts`；单变量微积分 `infinitesimal-orders` |
| `chebyshev-estimates` | 会用二项式系数和最小公倍数把素数个数夹在两个常数倍之间，并证明伯特兰公设。 | `partial-summation` |
| `mertens-theorems` | 会估计素数的倒数和、素数的乘积，并说明一个典型的整数有几个素因数。 | `chebyshev-estimates` |
| `sieve-methods` | 会用截断的容斥原理给孪生素数的个数一个上界，证明它们的倒数和收敛，并说出筛法为什么证不出孪生素数猜想。 | `mertens-theorems`；`polynomial-congruences` |
| `equidistribution` | 会用外尔判别法判断一个数列的小数部分是不是一致分布，并算出 2 的乘方的首位数字各占多少。 | `partial-summation`；数学分析 `fourier-convergence`；复分析 `complex-exponential` |
| `dirichlet-characters` | 会造出模 q 的全部特征标，用正交关系挑出一个剩余类，并证明实的本原特征标恰好是克罗内克符号。 | `quadratic-reciprocity`；抽象代数 `finite-abelian-groups`；复分析 `complex-roots` |
| `primes-in-progressions` | 会证明首项和公差互素的等差数列里有无穷多个素数，并知道关键是 L(1,χ) 不等于 0。 | `mertens-theorems`；`dirichlet-characters` |
| `bounded-prime-gaps` | 会判断一组平移量可不可容许，并说明怎样由一个加权平均推出相距有界的素数对有无穷多。 | `sieve-methods`；`primes-in-progressions`；数学分析 `limsup-liminf`；向量微积分 `double-integrals` |
| `stepanov-method` | 会用斯捷潘诺夫方法证明曲线 y²=f(x) 模 p 的点数和 p 只差根号 p 的常数倍，并说明它为什么也叫黎曼猜想。 | `quadratic-residues`；抽象代数 `polynomial-rings`；线性代数 `solution-sets` |
| `siegel-zeros` | 会说明一个离 1 太近的零点会让素数怎样偏向一边，并由素数和的一个上界推出这样的零点不存在。 | `primes-in-progressions` |
| `no-siegel-zeros` | 会把一个行列式的大小和它的素因数放在一起比，证明惰性素数不会太多，补齐没有西格尔零点的证明。 | `siegel-zeros`；`stepanov-method`；线性代数 `rank-nullity`；线性代数 `determinant-properties` |
| `dirichlet-series` | 会判断狄利克雷级数在哪里收敛、在哪里全纯，用欧拉乘积把素数写进 ζ 函数。 | `partial-summation`；复分析 `analytic-continuation`；复分析 `higher-derivatives`；数学分析 `rearrangement` |
| `prime-number-theorem` | 会证明 ζ 在实部为 1 的直线上没有零点，并由此推出不超过 x 的素数约有 x/ln x 个。 | `chebyshev-estimates`；`dirichlet-series` |
| `zeta-functional-equation` | 会把 ζ 函数延拓到整个复平面，用泊松求和证明函数方程，并只靠符号断定一个零点恰好在临界线上。 | `dirichlet-series`；数学分析 `euler-maclaurin`；复分析 `gamma-continuation` |
| `zeros-and-primes` | 会说明 ζ 的零点怎样决定素数个数的误差，并把黎曼猜想改写成几句不提 ζ 的话。 | `prime-number-theorem`；`zeta-functional-equation`；线性代数 `determinant-properties` |
| `machine-checked-proofs` | 会说明证明核查程序核了什么、没核什么，会找出一条写错了的形式化命题，并读懂 2026 年各项成果各核到了哪一步。 | `rational-points` |
| `congruent-numbers` | 会数格点来判断一个整数是不是同余数，说明这个办法靠的是 BSD 猜想的哪一部分，并证明除以 8 余 5、6、7 的都是。 | `elliptic-curves`；`machine-checked-proofs`；抽象代数 `cosets-lagrange` |
| `machine-found-counterexamples` | 会证明两条看着对的猜想其实不成立，并说明为什么光靠一个个试发现不了。 | `machine-checked-proofs`；`arithmetic-functions`；抽象代数 `integral-domains` |
| `abc-conjecture` | 会证明多项式版的 abc 定理，由整数版的 abc 推出几条关于乘方的有限性，并说出它推不出什么。 | `machine-checked-proofs`；`chebyshev-estimates`；抽象代数 `euclidean-domains` |
| `schanuel-conjecture` | 会证明指数函数不是代数函数，并由沙努埃尔猜想推出 e 和 π 代数无关等一串结论。 | `transcendental-numbers`；`machine-checked-proofs`；抽象代数 `field-extensions` |
| `riemann-hypothesis` | 会由黎曼猜想证明每两个相邻的立方数之间都有素数，会逐个条件读懂它的形式化命题，并说出 2026 年的证明核到了哪一步。 | `zeros-and-primes`；`machine-checked-proofs`；`stepanov-method`；`primes-in-progressions` |

几处要说明的：

- `primitive-roots` 挂 `finite-abelian-groups`，层级因此到第 16 层，后面两节跟着走。$\Z_p^\times$ 循环、中国剩余定理、$\varphi$ 的积性都现成。想让它浅，改一行前置、加 8 行证明就行，id 不变。
- `stepanov-method`、`no-siegel-zeros`、`abc-conjecture` 原来都压在抽象代数的 `splitting-fields` 上（第 18 层，已写完）。其实只要形式导数，十行就地讲。改挂以后，`stepanov-method` 从第 19 层降到第 13 层，`abc-conjecture` 降到第 15 层。
- `no-siegel-zeros` 不挂 `binary-quadratic-forms`。类数只在收尾当旁白，少学 125 分钟就到高潮。
- `sieve-methods` 挂 `polynomial-congruences`：布伦筛要「解数等于各素数幂上解数之积」。
- `integer-factorization` 挂 `periodic-continued-fractions`：连分数分解要逐步展开 $\sqrt n$。
- `congruent-numbers` 挂 `cosets-lagrange`：第 2 条要费马小定理。
- `polynomial-congruences` 不挂 `direct-products`（第 14 层）。要用的那句「两条互素的同余拼得成一条」两行就证完，链过去说一声。

### 2.2 只当旁白的

下面这些不在链上，写稿时容易顺手拿来推理：

| 节 | 不在链上 | 怎样办 |
| --- | --- | --- |
| `periodic-continued-fractions` | 同余、`quadratic-residues` | 负佩尔方程的必要条件只链过去 |
| `quadratic-reciprocity`、`quadratic-residues` | `integral-domains`、`cosets-lagrange` | 费马、威尔逊由配对自己掉出来；$p\mid\binom pk$ 就地一句 |
| `partial-summation` | `analysis.rearrangement` | 用有限和，见 3.15 第 6 条 |
| `chebyshev-estimates` | 高斯素数 | 高斯素数护城河的题不放这里 |
| `dirichlet-characters` | `polynomial-congruences` | $x^2\equiv1\pmod{2^k}$ 的四个解就地两行 |
| `mertens-theorems`、`sieve-methods` | 概率论 | 切比雪夫不等式写成一行计数 |
| `congruent-numbers` | 复分析 | $L$ 函数的延拓只叙述 |
| `siegel-zeros`、`no-siegel-zeros` | 类数、复分析 | 类数两句话交代；$L(\sigma,\chi)$ 只取实数 $\sigma>0$ |

### 2.3 试算结果

`node graph.mjs try final.json`，退出码 0：

> 共 812 节；这批 35 节，合计 3905 分钟；已有的节变层 0 个；毛病 0 处

这是 12-25 的输出，那时全站 777 节。12-30 照 842 节重算是 877 节，35 节的层级不变，全站最深还是第 47 层。

- 多余前置 0，环 0，不存在的前置 0，id 重名 0，每节讲解要引的节都在链上。
- 层级（页面上的）从第 10 层到第 29 层。全站最深仍是第 47 层。
- 新节之间最长的一条链是 7 节，所以至少要 7 波。
- 各节「只引」的站内锚点逐个查过，都在。
- 没有后续的新节 11 个：`binary-quadratic-forms`、`sums-of-squares`、`congruent-numbers`、`integer-factorization`、`machine-found-counterexamples`、`equidistribution`、`bounded-prime-gaps`、`no-siegel-zeros`、`abc-conjecture`、`schanuel-conjecture`、`riemann-hypothesis`。要删节，只能从这里删。

---

## 3. 每节的内容安排

### 3.0 各节共用

**一句话串到底。** 「不是零的整数，绝对值至少是 1。」用到的时候点名，一处一句，不加篇幅。

| 节 | 它在干什么 |
| --- | --- |
| `continued-fractions` | 两个不同的分数，差不小于 $\frac1{qq'}$ |
| `transcendental-numbers` | $q\alpha-p$ 要是不是零的整数，就不能那样小；$e$、$\pi$ 都这样证 |
| `quadratic-reciprocity` | 高斯第 129 条：一个大数整除不了比它小的正整数 |
| `chebyshev-estimates`、`mertens-theorems` | $\binom{2n}n$、$n!$：大小有上界，被素数整除的次数有下界 |
| `stepanov-method` | 换成多项式：零点的个数不超过次数 |
| `no-siegel-zeros` | 把 $n!$ 换成一个行列式 |
| `abc-conjecture` | 梅森-斯托瑟斯：$W$ 不是零，又被许多因式整除 |
| `riemann-hypothesis` | 2026 年的证明也从这里起步 |

**机器证明怎样称呼。** 用户 2026-12-30 照推荐定了第 6 节第 2 条，下面的写法算数。

1. 名字照旧：黎曼猜想、abc 猜想、沙努埃尔猜想、BSD 猜想，不改叫「定理」。第一次出现说一句为什么还叫猜想。
2. 本领域证全的定理，一条也不靠它们。以后状态怎样变，证明都不用动。
3. 旧式的条件结果，一律两句话：
   > 舍恩菲尔德 1976 年证明：黎曼猜想推出……。黎曼猜想有了机器核过的证明，谁核过、有没有人读懂，见[那一节](lesson:math.number-theory.riemann-hypothesis#thm-riemann-hypothesis)，所以这一条现在也当定理用。

   推理写在前面，地位写在后面。不写「假定黎曼猜想」，那是老口气；也不写「人读得懂的证明还没有」，那句会过时。
4. **会过时的话只有一处**：3.36 那张表。`riemann-hypothesis`、`no-siegel-zeros` 末尾各有一小段带日期的，别节只写一句加链接，标题都叫「截至 2026 年 12 月」。
5. 正文只问三句：核过没有，读懂没有，审过没有。来源登记里的甲乙丙丁是自己评的，不写进正文。
6. 甲级的可以进定理卡片，卡片后面紧跟「这是定理，这里不证」和一句「有机器核过的证明」。乙、丙、丁级的不进卡片，不拿来推别的。
7. 各家同一个格式：**公司或大学、人名、用什么、哪天**。没有人名就写「没有署名」。例：「Anthropic 的阿尔珀格和 Claude，2026 年 11 月 20 日」；「OpenAI 的内部模型，没有署名，2026 年 10 月 6 日」；「盖塞尔用 OpenAI 的 GPT-6 Astra，2026 年 9 月 5 日」。不写「震惊」「里程碑」「数学界认可」。
8. 每三个月查一遍来源登记，先改登记，再照「哪几节引了它」改正文。

**哪个结论归哪一节证**

| 结论 | 归哪节 | 谁要用 |
| --- | --- | --- |
| $v_p(n)$、勒让德公式 $v_p(n!)$ | `arithmetic-functions` | 同余方程、原根、切比雪夫 |
| $\mu$、$\Lambda$、卷积、$\sum_{d\mid n}\Lambda(d)=\ln n$ | `arithmetic-functions` | 段五到段七全部 |
| 两条互素的同余拼起来，解数相乘 | `polynomial-congruences` | 筛法 |
| 欧拉判别法，顺带得威尔逊 | `quadratic-residues` | 互反律、素性判别、斯捷潘诺夫 |
| 判别式给出实特征标 $\chi_D$ | `quadratic-reciprocity` | 二次型、特征标 |
| 惰性素数处 $\alpha^p\equiv\bar\alpha$，非零元可逆 | `quadratic-reciprocity` | 卢卡斯-莱默、没有西格尔零点 |
| 反过来：实的本原特征标只有 $\chi_D$ | `dirichlet-characters` | 西格尔零点两节 |
| 勒让德的判据（误差小于 $\frac1{2q^2}$ 就是渐近分数） | `continued-fractions` | 佩尔、维纳攻击、$e$ 的无理指数 |
| 重数和形式导数 | `stepanov-method` | 没有西格尔零点 |
| $L(1,\chi)\ne0$ | `primes-in-progressions` | 西格尔零点的小 $q$ |
| $\Gamma$ 处处不为 0、二重级数换序 | `zeta-functional-equation`、`dirichlet-series` | 回填两处旧的「这里不证」 |

只引、不重讲的：整除、贝祖、欧几里得引理、分解唯一（`divisibility`，分解唯一是第 5 题，没有锚点）；同余、逆元、$\varphi$ 的定义（`modular-arithmetic`）；欧拉定理、费马小定理（`cosets-lagrange`）；中国剩余定理、$\varphi(p^k)$（`direct-products`）；$\Z_p^\times$ 循环（`finite-abelian-groups`）；两平方和（`unique-factorization`，只当旁白）；$\zeta(2m)$（`analysis.euler-maclaurin`）。

**哪个故事归哪一节**（一个故事只讲一次，别处最多一句回指）

| 故事 | 归谁 | 别处 |
| --- | --- | --- |
| 舒尔、默蒂：哪些余数能照欧几里得证 | `quadratic-reciprocity` | `dirichlet-characters` 只问 24 |
| 1093 的手算 | `primitive-roots` | `abc-conjecture` 只问推出的是哪一句 |
| 阿佩里的 1, 5, 73, 1445 | `transcendental-numbers` | `schanuel-conjecture` 只叙述 |
| 九个判别式、「至多还有一个」、黑格纳 | `no-siegel-zeros` | `binary-quadratic-forms` 一句 |
| 欧拉的 18518809 | `binary-quadratic-forms` | `riemann-hypothesis` 只问「65 个是不是全部」 |
| 1.08366 | `mertens-theorems`（切比雪夫）、`prime-number-theorem`（高斯的信） | 问法不同，都留 |
| 5040 | `arithmetic-functions` 埋，`riemann-hypothesis` 收 | |
| 奈斯利的奔腾 | `sieve-methods` 开头 | |
| 费马大定理的形式化 | `machine-checked-proofs` | `rational-points` 一句 |
| 沃斯滕霍姆 | `integral-domains` p6 是 $p^2$ | `machine-found-counterexamples` 是 $p^3$ |

**已写小节用过、这里不当主情境的**：祖冲之的区间、惠更斯的行星仪（`nested-intervals`）；拉扎里尼扔针（`joint-distributions`）；塞翁的 $\sqrt2$（`eigenvalues`、`euclidean-domains`）；婆罗摩笈多的 92（`determinant-properties`）；ENIAC 乘 23（`finite-abelian-groups` p3）；圆里数格点的表（`euclidean-domains` p2）；七千万（`limsup-liminf` p2）；循环节的长度（`direct-products`、`subgroups`）；RSA 玩具版、卡迈克尔数 561（`cosets-lagrange`）；末位 7、模 10 的特征标（`schur-lemma`）；哥德巴赫 1752 年的信（`polynomial-rings` p5）；普林顿 322（`complex-functions`）。

**只叙述、不证的**

| 定理 | 在哪节 | 为什么不证 |
| --- | --- | --- |
| 三平方和的充分性、雅可比的四平方个数 | `sums-of-squares` | 要三元二次型；不在主线上 |
| 类数是 1 的十三个判别式 | `binary-quadratic-forms` | 要模函数或对数线性型 |
| 费马大定理、莫德尔定理、椭圆曲线加法的结合律 | `rational-points`、`elliptic-curves` | 前两条太深；后一条要用抽象代数的理想，这里给几何道理。补稿里证结合律，莫德尔定理证一大类曲线的情形 |
| 林德曼-魏尔斯特拉斯、格尔丰德-施奈德 | `transcendental-numbers` | 要代数整数 |
| 塞尔伯格筛、奇偶性障碍 | `sieve-methods` | 只指出筛法的边界 |
| 西格尔 1935 年的界、经典零点自由区 | `siegel-zeros` | 主定理不靠它们 |
| 类数公式 | `no-siegel-zeros` | 只有收尾的推论用 |
| 哈塞的界、韦伊的一般情形 | `stepanov-method` | 本节证常数宽一点的那一种 |
| 邦别里-维诺格拉多夫、张益唐、梅纳德的归约 | `bounded-prime-gaps` | 各要一整套；证能证全的那一步 |
| 显式公式、零点个数、带误差项的素数定理 | `zeros-and-primes`、`zeta-functional-equation`、`prime-number-theorem` | 要阿达马乘积、复的斯特林公式 |
| 埃尔德什-卡茨、三距离定理 | `mertens-theorems`、`equidistribution` | 不在主线上 |
| 舍恩菲尔德的界、罗宾、巴赫、温伯格、胡利 | `riemann-hypothesis` | 各要显式的零点计算 |
| 黎曼猜想、GRH、ERH、abc、沙努埃尔、四指数、奇数点 $\zeta$ 值、BSD、滕内尔 | 段八各节 | 前八条只有机器核过的证明；滕内尔要模形式 |

### 段一　连分数和逼近

### 3.1 `continued-fractions` 连分数与最佳逼近（第 10 层，约 120 分钟）

**问题**：祖冲之说圆周率是 $\frac{355}{113}$。想找一个更准的分数，分母最少要多大？多数人猜两三百，至多一千。答案是 16604。他是撞上了好运，还是有办法？

**主线**
1. 例子：把 365.2422 写成 $365+\cfrac1{4+\cfrac1{7+\cdots}}$。每停一步得一个分数：四年一闰、二十九年七闰、三十三年八闰、一百二十八年三十一闰。
2. `def-continued-fraction` 有限连分数、部分商。`thm-finite-cf`：有限连分数恰是有理数，写法只有末位 1 那一处两可。由 `divisibility#thm-euclidean-algorithm`。证全。
3. `def-convergent` 渐近分数 $\frac{p_k}{q_k}$。`thm-convergent-recursion`：$p_k=a_kp_{k-1}+p_{k-2}$，$q_k$ 同样。证全。
4. `thm-convergent-determinant`：$p_kq_{k-1}-p_{k-1}q_k=(-1)^{k-1}$。推论：渐近分数已约到最简；相邻两个分母互素，不会都是偶数。证全。
5. `thm-infinite-cf`：部分商任取正整数，渐近分数总收敛；每个无理数恰有一种写法。用 `analysis.nested-intervals#thm-nested-intervals`。证全。
6. `thm-convergent-error`：$\alpha$ 是无理数时，$\frac1{q_k(q_k+q_{k+1})}<\left|\alpha-\frac{p_k}{q_k}\right|<\frac1{q_kq_{k+1}}$。读法：下一个部分商越大，停在这里越划算。$\pi=[3;7,15,1,292,\dots]$，292 说明了 $\frac{355}{113}$ 为什么这样好。证全。
7. `def-best-approximation`、`thm-best-approximation`：$\alpha$ 是无理数、$1\le q<q_{k+1}$ 时 $\lvert q\alpha-p\rvert\ge\lvert q_k\alpha-p_k\rvert$。证法是把 $(p,q)$ 写成相邻两个渐近分数的整系数组合。证全。
8. `thm-legendre-criterion`：$\left|\alpha-\frac pq\right|<\frac1{2q^2}$ 时 $\frac pq$ 一定是渐近分数。证全。
9. `thm-dirichlet-approximation`：无理数总有无穷多个分数满足 $\left|\alpha-\frac pq\right|<\frac1{q^2}$，有理数只有有限个。证全。赫尔维茨的 $\frac1{\sqrt5q^2}$ 留给题目。
10. 旁白：$e=[2;1,2,1,1,4,1,1,6,\dots]$ 有规律，证明在 `transcendental-numbers`；$\pi$ 的没有人看出规律。
11. 点一句，这句话要串到全领域的最后一节：**不是零的整数，绝对值至少是 1。** 两个不同的分数，差不小于 $\frac1{qq'}$，就是它。最佳逼近、勒让德判据都靠它。

**例题**：例 1 音阶为什么是 12 个音：$\log_2\frac32=[0;1,1,2,2,3,1,5,\dots]$，分母依次 5、12、41、53。五声、十二律都在里面。例 2 求 $\frac{\sqrt5+1}2$ 的展开和误差，它的部分商全是 1，所以最难逼近。

**图**：格点图。直线 $y=\alpha x$ 两侧的格点各拉一根绷紧的线，折点就是渐近分数（克莱因的画法）。

**题目点子**
- 史 ★ **祖冲之顶撞古人。** 462 年他上《大明历》，把十九年七闰改成三百九十一年一百四十四闰。戴法兴反对，说「年积十九，常有七闰……此不可革」。题面给今天的年长 365.24219 天、月长 29.530589 天。两种办法各约多少年错一天？约 220 年和约 1700 年，只收两位有效数字（答案对末位极敏感，别只给「一年 12.368266 个朔望月」）。再问：$\frac{144}{391}$ 是今天这个数的渐近分数吗？不是，它夹在 $\frac7{19}$ 和 $\frac{123}{334}$ 之间。可是用他自己定的年长、月长一除，恰好是渐近分数。
- 史 ★ **京房差一点就绕回来了。** 公元前 1 世纪，京房从黄钟起一次次取五度，推到六十律。黄钟的律数是 177147，其中「色育」是 176776，几乎一样。色育是第几次五度？53。再往下，下一次更接近要到第几次？306。
- 境 **从百分数倒推人数。** 报道说某款药「有效率 37.93%」，没写人数。至少试了多少人？29 人里 11 人。
- 史 **短的反而准。** 1864 年梅德勒建议俄国每 128 年去掉一个闰日，也就是 128 年 31 闰。1923 年米兰科维奇给东正教会的历法是 900 年 218 闰。年长按 365.24219 天算，哪一个更准？每年差 $2.5\times10^{-6}$ 天对 $3.2\times10^{-5}$ 天，周期短的那个准了十几倍。$\frac{31}{128}$ 是渐近分数，$\frac{218}{900}$ 不是。他为什么不选更准的？（规则〔搜〕；理由写稿时核。）
- 史 **调日法。** 拿一个偏小的分数和一个偏大的，分子加分子、分母加分母，反复做。从 $\frac{157}{50}$ 和 $\frac{22}7$ 出发，几步走到 $\frac{355}{113}$？9 步。为什么这样一定走得到渐近分数？
- 思考 **最难讨好的数。** 向日葵、松果的转角接近圆周按黄金比分开的那一段。假如转角换成 $\frac{22}7$ 附近的数，会长出几条直直的辐条？为什么部分商越小，花盘越匀？

**误区**：「位数越多的小数越准，所以拿小数截断就是最好的分数」；「渐近分数是所有好分数」（中间分数也可能比前一个渐近分数准，$\frac{52163}{16604}$ 就不是渐近分数）。

**术语**：进表连分数 continued fraction、渐近分数 convergent、部分商 partial quotient。只加锚点：最佳逼近。

**能回填的旧欠账**：`analysis.subsequences` p8 的「$\lvert q\pi-p\rvert<\frac1q$，这里不证」；`representation-theory.matrix-lie-groups` p1 的「相邻两个分母不会都是偶数」。

**史料**：闰周和戴法兴的话，《宋书》卷十三〔原〕https://zh.wikisource.org/zh-hans/宋書/卷13 。黄钟、色育的律数，《后汉书·律历志》〔原〕https://zh.wikisource.org/zh-hans/後漢書/卷91 ；53 次五度〔二〕https://en.wikipedia.org/wiki/Jing_Fang 。梅德勒〔搜〕https://de-academic.com/dic.nsf/dewiki/988037 。调日法和密率的关系是今人的推测，有曲安京一家的论证〔搜〕https://www.kurims.kyoto-u.ac.jp/~kyodo/kokyuroku/contents/pdf/1257-14.pdf ，题面要写「有人推测」。祖冲之的年长 $\frac{14423804}{39491}$、月长 $\frac{116321}{3939}$ 是〔记〕，两数相除恰是 $12+\frac{144}{391}$，自己对得上，写稿时再找原文。

**别撞**：祖冲之的区间、惠更斯的行星仪、拉扎里尼扔针、塞翁的 $\sqrt2$ 都已用过。

### 3.2 `periodic-continued-fractions` 循环连分数与佩尔方程（第 11 层，约 125 分钟）

**问题**：求正整数 $x,y$，使 $x^2-60y^2=1$。试几下就有：31 和 4。60 换成 62，也容易：63 和 8。换成 61，从 $y=1$ 试到一亿也没有。最小的 $y$ 是 226153980。中间那个 61 出了什么事？

**主线**
1. 例子：$\sqrt7=[2;1,1,1,4,1,1,1,4,\dots]$。算到第四步，剩下的尾巴和开头一样，所以往后必然循环。全程只用整数。
2. `def-periodic-cf`。`thm-periodic-quadratic`（欧拉）：循环连分数是整系数二次方程的无理根。证全。
3. `thm-lagrange-periodic`（拉格朗日 1770）：反过来，这样的无理根连分数一定循环。关键一步：每条尾巴满足的二次方程，判别式不变，系数有界，只有有限多种。证全。
4. `thm-galois-pure`（伽罗瓦 1829）：从头就循环，当且仅当 $\alpha>1$ 而共轭根在 $-1$ 和 $0$ 之间。证全。
5. `thm-sqrt-period`：$\sqrt d=[a_0;\overline{a_1,\dots,a_{n-1},2a_0}]$。证全。中间一段左右对称，留给难题。
6. `def-pell`。`thm-norm-convergent`：$p_k^2-dq_k^2=(-1)^{k+1}Q_{k+1}$，$Q$ 是算法里的分母。证全。
7. `thm-pell-solvable`：$d$ 不是平方数时，$x^2-dy^2=1$ 一定有正整数解，由一个或两个周期读出。证全。
8. `thm-pell-convergent`：正整数解一定出自渐近分数，用 `thm-legendre-criterion`。所以读出来的第一个就是最小的。证全。
9. `thm-pell-all`：全部正整数解是 $x_k+y_k\sqrt d=(x_1+y_1\sqrt d)^k$。证全。
10. `thm-negative-pell`：$x^2-dy^2=-1$ 有解，当且仅当周期是奇数。证全。旁白：$d$ 有除以 4 余 3 的素因数时一定无解，反过来不行。理由在 `quadratic-residues#thm-minus-one-residue`，不在链上，只链过去。

**例题**：例 1 费马的 61：周期 11，先得 $29718^2-61\cdot3805^2=-1$，一平方就是 1766319049 和 226153980。例 2 阿基米德的牛群：最后化成 $x^2-4729494y^2=1$，还要 $y$ 是 9314 的倍数。周期 92，最小解有 45 位，要取它的 2329 次幂。牛的总数有 206545 位。

**图**：$x^2-7y^2=1$ 的双曲线和格点，渐近线两侧的折线走到第一个格点。

**题目点子**
- 史 ★ **「免得您太费事」。** 1657 年 2 月，费马请弗雷尼克勒解 61 和 109，说挑小的数是免得他太费事。把 $d$ 从 2 排到 180，按最小的 $y$ 从小到大刷新纪录，看看 61 和 109 排在哪里。它们是相邻的两个纪录，109 的 $y$ 有 14 位。他真的是随手挑的吗？
- 史 ★ **拉马努金一边炒菜一边答。** 《海滨杂志》登了一道题：一条街，门牌从 1 连号，某家左边的门牌之和等于右边的，全街 50 到 500 家，他住几号？204 号，共 288 家。他当场说出一个连分数，全部答案都在里面。你也写一个。
- 史 **为什么音乐家绕不开 $\frac{81}{80}$。** 只用 2、3、5 作素因数的数里，相邻的最大一对是 80 和 81，这就是调律时最头疼的那个音差。1897 年斯托默证明，给定几个素数，这样的相邻对只有有限多。证明关键的引理：解里 $y$ 的素因数都整除 $d$ 时，它只能是最小解。
- 难 **两个都很「满」的邻居。** 8 和 9、288 和 289、675 和 676，每个素因数都至少出现两次。证明这样的相邻对有无穷多。连着三个呢？（`abc-conjecture` 接着讲。）
- 难 $\sqrt d$ 的周期去掉末一个数，左右对称。
- 史 ★ **几步乘法就到 109。** 印度人早就知道，$x^2-dy^2$ 得到 $-4$，便能一步跳到 1。从 $261^2-109\cdot25^2=-4$ 出发，把 $\frac{261+25\sqrt{109}}2$ 立方，得 8890182 和 851525，它们给出 $-1$；再平方，就是费马要的 158070671986249 和 15140424455100。证明 $x$、$y$ 都是奇数时，立方以后分母的 2 一定约得掉。再问：这个办法差哪一步才算「总有解」？（61 走同一条路，例 1 已经写出它的数，所以题目用 109。合成两组解见 `determinant-properties` p7，只引。）

**误区**：「$d$ 越大最小解越大」；「周期越长解越大」（$d=94$ 的周期是 16，比 61 的 11 长，解却小得多）；「循环连分数就是循环小数」。

**术语**：进表循环连分数 periodic continued fraction、佩尔方程 Pell equation、基本解 fundamental solution。

**和已写小节**：$d=2$ 归 `euclidean-domains` p5，$d=92$ 归 `linear-algebra.determinant-properties` p7，回指，不重做。

**史料**：费马的信〔原〕https://dbnl.org/tekst/huyg003oeuv02_01/huyg003oeuv02_01_0007.php 。牛群：莱辛 1773 年刊出、阿姆托尔 1880 年、1965 年三人用计算机算出全部位数〔搜〕https://math.nyu.edu/Archimedes/Cattle/cattle_waterloo_1965.pdf 。门牌〔搜〕https://www.quantamagazine.org/three-puzzles-inspired-by-ramanujan-20160714/ ，杂志是 1914 年 12 月号，见面的年份说法不一，题面不写年份。斯托默〔搜〕https://en.wikipedia.org/wiki/St%C3%B8rmer%27s_theorem 。伽罗瓦的论文〔搜〕https://numdam.org/item/AMPA_1828-1829__19__294_0/ 。

**篇幅风险**：高。超了就把 `thm-galois-pure` 的「从头循环推出不等式」那一半挪进难题。

### 3.3 `transcendental-numbers` 无理数与超越数（第 11 层，约 125 分钟）

**问题**：$e=2.7\,1828\,1828\,45\,90\,45\dots$。1828 连着来了两遍，后面又是 45、90、45。它会不会其实是个循环小数，只是我们没看够？要怎样才能一劳永逸地说不会？

**主线**
1. `thm-irrationality-criterion`：有整数列 $p_n,q_n$ 使 $q_n\alpha-p_n$ 不为 0 又趋于 0，$\alpha$ 就是无理数。证全。反过来也对，由 `continued-fractions#thm-dirichlet-approximation`。
2. `thm-e-continued-fraction`：$e=[2;1,2,1,1,4,1,1,6,\dots]$。证法用埃尔米特的三个积分（科恩 2006 年的写法），分部积分得出递推。证全。所以开头的问题：不会循环，连二次方程的根都不是（`periodic-continued-fractions` 说循环连分数才是，这里只当旁白）。
3. `thm-pi-irrational`（尼文 1947）：$\pi$ 是无理数。证全。`calculus.higher-derivatives` p4 看过那个函数，这里把证明走完。
4. `def-irrationality-exponent` 无理指数 $\mu(\alpha)$：使 $0<\left|\alpha-\frac pq\right|<\frac1{q^s}$ 对无穷多个不同的分数 $\frac pq$ 成立的 $s$ 的上限。那个「$0<$」不能丢，丢了有理数的指数就不是 1。有理数是 1，无理数至少是 2。证全。
5. `thm-e-exponent`：$\mu(e)=2$，由第 2 条的部分商长得慢。证全。
6. 旁白：$\pi$ 的无理指数，2020 年证到不超过 7.1032…。后来有了「等于 2」的机器证明，状态见 `machine-checked-proofs` 的表。
   点一句串全领域的话：$q_n\alpha-p_n$ 要是整数，又不是 0，绝对值就至少是 1，不能那样小。$e$、$\pi$ 都这样证。
7. `def-algebraic-transcendental` 代数数、超越数。刘维尔 1844 年造出第一批超越数，旁白链 `field-extensions` p5。
8. `thm-e-transcendental`（埃尔米特 1873）：$e$ 是超越数。证法走希尔伯特、赫尔维茨简化过的路，只用有限区间上的积分和一个大素数。证全。
9. `thm-lindemann-weierstrass`：$\alpha\ne0$ 是代数数，则 $e^\alpha$ 是超越数。所以 $\pi$ 是超越数，化圆为方做不到。只叙述。`thm-gelfond-schneider`：$2^{\sqrt2}$ 是超越数。只叙述。

**例题**：例 1 由 $\ln2$、$\sqrt[3]{e}$ 等几个数，用上面的定理判断哪些超越、哪些只知道无理、哪些不知道。例 2 由 $e$ 的渐近分数 $\frac{2721}{1001}$ 估误差，并说明为什么没有比平方快得多的逼近。

**图**：尼文的函数 $\frac{x^n(\pi-x)^n}{n!}$，$n=2,6,12$，压得越来越扁。

**题目点子**
- 史 ★ **印第安纳差点立法。** 1897 年州众议院 67 比 0 通过一份议案，里面写着直径比周长是「四分之五比四」，又说圆的面积等于四分之一周长的平方。两句各相当于 $\pi$ 是几？3.2 和 4。就算两句改成一致，议案要的「化圆为方」为什么还是做不到？
- 史 ★ **埃尔米特不肯再试。** 1873 年他证完 $e$，写信说不敢再去碰 $\pi$，谁做成了他最高兴，不过一定要费些力气。九年后林德曼用几乎同样的办法做成了。照 $e$ 的证明走，换成 $\pi$ 时卡在哪一步？欧拉的哪个式子把路接上？
- 史 **兰伯特的顺序。** 1768 年登出的论文先证 $x$ 是非零有理数时 $\tan x$ 是无理数，再得 $\pi$。用这一句和 $\tan\frac\pi4=1$ 补上最后一步。
- 史 思考 **阿佩里的惊喜。** 1978 年，六十一岁的阿佩里证明 $1+\frac1{2^3}+\frac1{3^3}+\cdots$ 是无理数，在场的人起初不信。给出他的递推和头几项 $b_n=1,5,73,1445,\dots$，算误差，用第 1 条说清差的是哪一步估计。
- 难 证明 $e^r$ 对每个非零有理数 $r$ 是无理数。
- 思考 $e+\pi$、$e\pi$ 至少一个超越，归 `field-extensions` p8，这里不问。换问：无理指数是 2 的数和部分商有界的数，是不是一回事？

**误区**：「小数看不出规律，就是无理数」；「超越数很稀罕」；「无理指数越大越无理」（反过来，越大越容易逼近）。

**术语**：进表无理指数 irrationality exponent。代数数、超越数在 `field-extensions` 进表，那一节在第 17 层，不在链上。照「两个领域都讲时各自定义」，这里自己下定义，术语 id 用本领域的。

**史料**：兰伯特，1768 年刊出，1761 年的说法有人指为误记〔搜〕https://en.wikipedia.org/wiki/Proof_that_pi_is_irrational 。科恩〔搜〕https://arxiv.org/abs/math/0601660 。埃尔米特给博尔夏特的信〔搜〕https://mathshistory.st-andrews.ac.uk/Biographies/Hermite/ ，信的年份没有核到，题面不写信的日期。议案原文〔原〕https://en.wikisource.org/wiki/House_Bill_No._246,_Indiana_State_Legislature,_1897 ，67 比 0〔搜〕https://en.wikipedia.org/wiki/Indiana_pi_bill 。7.1032〔搜〕https://arxiv.org/abs/1912.06345 。阿佩里的年纪和当场的反应是〔记〕，写稿时查。

**能回填的旧欠账**：`analysis.subsequences` p8 等几处的「$\pi$ 是无理数，这里不证」。

**篇幅风险**：高。超了就把 `thm-e-continued-fraction` 的计算细节挪进难题，讲解只留三个积分和递推。

### 段二　同余和平方

### 3.4 `arithmetic-functions` 算术函数与莫比乌斯反演（第 10 层，约 110 分钟）

**问题**：6 的因数（除了自己）加起来是 6，28 也是。古人知道四个这样的数：6、28、496、8128。后来找到的几十个都是偶数，而且长得一个样。凭什么敢说，偶的不会再有别的样子？

**主线**
1. `def-valuation`：$v_p(n)$ 是 $n$ 含素数 $p$ 的次数。由分解唯一（`divisibility` p5），$d\mid n$ 当且仅当每个 $p$ 都有 $v_p(d)\le v_p(n)$。
2. `thm-legendre-formula`：$v_p(n!)=\left\lfloor\frac np\right\rfloor+\left\lfloor\frac n{p^2}\right\rfloor+\cdots$。证全。
3. `def-multiplicative-function` 积性函数。`thm-divisor-functions`：$\tau(n)=\prod(a_i+1)$，$\sigma(n)=\prod\frac{p_i^{a_i+1}-1}{p_i-1}$。证全。
4. `thm-euclid-euler`：偶完全数恰是 $2^{p-1}(2^p-1)$，$2^p-1$ 是素数。证全。
5. `def-dirichlet-convolution`：$(f*g)(n)=\sum_{d\mid n}f(d)g\left(\frac nd\right)$。交换、结合，单位元 $\varepsilon$。`thm-convolution-multiplicative`：积性的卷积仍积性。证全。
6. `def-mobius`。`thm-mobius-sum`：$\sum_{d\mid n}\mu(d)=\varepsilon(n)$。`thm-mobius-inversion`：$g=f*1$ 当且仅当 $f=g*\mu$。证全。
7. `thm-phi-product`：$\sum_{d\mid n}\varphi(d)=n$（把 $\frac1n,\dots,\frac nn$ 约分再数），所以 $\varphi=\mu*\mathrm{id}$，$\varphi(n)=n\prod\left(1-\frac1p\right)$。证全。旁白：`cyclic-groups` p5、`direct-products#thm-phi-multiplicative` 从群走到同一处。
8. `def-mangoldt`、`thm-mangoldt-sum`：$\ln12=\ln2+\ln2+\ln3$，是素因数各出一份凑起来的。能不能给每个因数 $d$ 定一个数，使 $\sum_{d\mid n}\Lambda(d)=\ln n$？反演给出唯一的答案：$d$ 是素数 $p$ 的幂时是 $\ln p$，别的都是 0。证全。全领域只在这里证一次，`chebyshev-estimates`、`dirichlet-series` 都引它。

**例题**：例 1 费马的亲和数 17296 和 18416，由塔比的规则造出来再验。例 2 长 12 的 0、1 串，不是由更短的一段重复而成的有多少个：$\sum_{d\mid12}\mu(d)2^{12/d}=4020$。

**图**：60 的因数按素数方向排成格子，每点标 $\mu$，看正负怎样抵消。

**题目点子**
- 史 ★ **笛卡儿的假完全数。** 1638 年他说，$3^2\cdot7^2\cdot11^2\cdot13^2\cdot22021$ 是奇完全数，只要 22021 是素数。照他的假定算因数和，真的恰好是两倍。毛病在哪里？22021 是 $19^2\cdot61$。奇完全数到今天也没有人找到。
- 史 ★ **十六岁的孩子捡到的。** 塔比、费马、笛卡儿、欧拉找了几十对亲和数，都漏掉了第二小的一对。1866 年一个 16 岁的意大利少年公布了 1184 和 1210。验一验，再说明塔比的规则为什么永远造不出它。
- 史 **费马 1657 年 1 月的挑战。** 找一个立方数，全部因数加起来是平方数。他自己给的例子是 343，和是 400。底数限定为素数，还有别的吗？证明只有 7。
- 史 **尼科马库斯的规律。** 他看着前四个完全数说：一位数、两位数、三位数、四位数各有一个，末位 6 和 8 轮流来。第五个、第六个是 33550336 和 8589869056。哪一句还剩一半是对的？证明偶完全数的末位只能是 6 或 8。
- 境 **柏拉图的城邦。** 他主张城邦有 5040 户，因为它有 59 个比自己小的因数，1 到 12 里只有 11 除不尽，去掉两户就行。5040 是第一个有 60 个因数的数吗？末尾留一问当钩子：5040 的因数和是 19344。有一条不等式，比 5040 大的数全都遵守，5040 偏偏不守。它和黎曼猜想是同一件事，在 `riemann-hypothesis` 等你。
- 难 史 **葛立恒的悬赏。** $\binom{2n}n$ 和 3、5、7 都互素的 $n$，有 1、10、756、757、3160……有没有无穷多个，他悬赏求解。先证库默尔 1852 年的规则：$\binom{a+b}a$ 含 $p$ 的次数，等于在 $p$ 进制里算 $a+b$ 时进位的次数。再用它说明 756 为什么行。（悬赏〔记〕；这半年有没有人做掉，写稿时查。）

**误区**：「积性就是 $f(mn)=f(m)f(n)$ 总成立」（$\tau(4)\ne\tau(2)^2$）；「$\mu(n)=0$ 说明 $n$ 是素数幂」。

**术语**：进表算术函数 arithmetic function、积性函数 multiplicative function、狄利克雷卷积 Dirichlet convolution、莫比乌斯函数 Möbius function、莫比乌斯反演 Möbius inversion、完全数 perfect number、冯·曼戈尔特函数 von Mangoldt function。

**衔接**：`finite-fields` p5 的 $p^n=\sum_{d\mid n}dN_d$ 就是反演的一例。那边已写完，这节写好以后互相回指。

**史料**：亲和数〔搜〕https://en.wikipedia.org/wiki/Amicable_numbers 、狄克森的书也写 1866 年（另有写 1867 年的）。笛卡儿〔搜〕https://oeis.org/wiki/Descartes_number 。343〔搜〕https://mathshistory.st-andrews.ac.uk/Miscellaneous/messages/01-03/ 。尼科马库斯〔搜〕https://mathshistory.st-andrews.ac.uk/HistTopics/Perfect_numbers/ 。柏拉图《法律篇》〔搜〕https://mathworld.wolfram.com/PlatosNumbers.html 。

### 3.5 `polynomial-congruences` 同余方程与亨泽尔引理（第 11 层，约 90 分钟）

**问题**：$25^2=625$，末两位还是 25。$625^2=390625$，末三位还是 625。这样的数能不能一直写下去，写到一亿位，平方以后末一亿位纹丝不动？

**主线**
1. `thm-gluing`：$m,n$ 互素时，一条模 $m$ 的同余和一条模 $n$ 的恰好拼成一条模 $mn$ 的。两行，链 `direct-products#thm-crt-congruence`。推论：$f(x)\equiv0\pmod n$ 的解数，等于各素数幂上解数之积。证全。
2. 例子：$x^2\equiv2\pmod 7$ 的解 3。加上 7 的倍数去凑模 49，恰好一种凑法：10。再凑模 343：108。每一步都是一次同余方程。
3. `def-formal-derivative` 多项式的导数，只按系数规定，不取极限。`thm-taylor-integer`：$f(a+h)=f(a)+f'(a)h+h^2k$，$k$ 是整数。证全。
4. `def-lift`、`thm-hensel-simple`：$f(a)\equiv0$、$f'(a)\not\equiv0\pmod p$ 时，$a$ 在每个 $p^k$ 上恰有一个提升。证全。
5. `thm-hensel`：$f'(a)$ 也是 $p$ 的倍数时，只要 $v_p(f(a))>2v_p(f'(a))$ 仍提升得上去。证全。为什么要这个条件：$x^2\equiv3\pmod{2^k}$ 在 $k=1$ 有解，$k=2$ 就没有。
6. `thm-square-prime-power`：$p$ 是奇素数、$p\nmid a$ 时，$a$ 是模 $p^k$ 的平方当且仅当是模 $p$ 的平方。`thm-square-power-two`：奇数 $a$ 是模 $2^k$（$k\ge3$）的平方当且仅当 $a\equiv1\pmod8$，这时有 4 个解。证全。
7. 旁白：一直提升，得到一串越来越长的数字，左边没有尽头。这就是 $p$ 进整数（$p$-adic integer），这里不往下讲。

**例题**：例 1 开头的问题：$x^2\equiv x\pmod{10^k}$ 恰有 4 个解：0、1、一个末位 5、一个末位 6。由 5 那一支算到十位：8212890625。例 2 $x^2\equiv17\pmod{2^k}$ 和 $x^2\equiv-1\pmod{5^k}$ 各逐级提升几步。

**图**：树形图。根是模 7 的七个数，每层分七岔，两条枝一直长，别的一层就断。

**题目点子**
- ★ **两个尾巴。** 十位数 8212890625，平方以后末十位不变。不用计算器，说出另一个有这个本事、末位是 6 的十位数。答案 1787109376，两个数相加是 $10^{10}+1$。
- 史 ★ **拉马努金 1913 年的问题。** $2^n-7$ 在 $n=3,4,5,7,15$ 时是平方数，他问还有没有。先证明 $x^2\equiv-7\pmod{2^n}$ 对每个 $n$ 都有解，所以只看余数永远查不出「没有」。1948 年纳格尔证明一共就这五个，那要别的办法。
- **只用 1 和 2。** 证明对每个 $k$，恰有一个只由数字 1、2 组成的 $k$ 位数是 $2^k$ 的倍数。例：111212122112 是 4096 的倍数。
- 境 ★ **编译器怎样除以 3。** 32 位的机器要算「一个 3 的倍数除以 3」，不做除法，乘以 2863311531，只留低 32 位。为什么对？除以 5 该乘几？（3435973837。）从 $3\cdot3\equiv1\pmod8$ 起，每提升一次，正确的位数翻一倍。追问：自己乘自己得 1 的 32 位数有几个？（4 个。）
- 史 **塞尔默 1951 年。** $3x^3+4y^3+5z^3=0$ 除了全 0 没有整数解，可对每个素数幂 $p^k$，都有不全是 $p$ 的倍数的解。前一半是定理，这里不证。后一半挑模 7、25、27 几个来验，再用提升推到它们的一切次幂。3 要从 27 起步：$(0,1,4)$ 给出 $4+320=324=27\cdot12$。因为能用的导数 $12y^2$、$15z^2$ 都含一个 3，`thm-hensel` 的条件 $v_p(f(a))>2v_p(f'(a))$ 这时才满足。模 9 提升不动。「处处查不出毛病」和「真的有解」差在哪里？
- 史 思考 ★ **亨泽尔自己也栽过。** 1905 年他用自己发明的办法「证明」了 $e$ 是超越数，错在把两种「越来越近」当成一种。看一个小例子：$1+\frac12\cdot\frac79-\frac18\cdot\frac{7^2}{9^2}+\cdots$，就是 $\sqrt{1+\frac79}$ 的展开。按大小，部分和趋于 $\frac43$。按模 $7^k$，部分和越来越像另一个数。算前三项，猜出它是 $-\frac43$，再说明为什么两边都没有算错。

**误区**：「模 $p$ 有解，模 $p^2$ 就有」；「次数是 2，解至多两个」（模 8 时 $x^2\equiv1$ 有 4 个解；模素数时至多两个，见 `polynomial-rings#thm-root-count`）。

**术语**：进表亨泽尔引理 Hensel's lemma。只加锚点：提升 lift、多项式的形式导数。`stepanov-method`、抽象代数的 `splitting-fields`（已写完，`#thm-formal-derivative-rules`）也有形式导数，互不在链上，各自定义，写的时候照它对一下说法。

**史料**：拉马努金-纳格尔〔搜〕https://mathworld.wolfram.com/RamanujansSquareEquation.html 。塞尔默〔搜〕https://kconrad.math.uconn.edu/blurbs/gradnumthy/selmerexample.pdf ，年份多数写 1951。亨泽尔 1905 年的错〔搜〕https://nimath.github.io/blog/hensel-transcendence 、https://kconrad.math.uconn.edu/blurbs/analysis/transcendence-e.pdf 。$\frac43$ 和 $-\frac43$ 的例子用脚本验过：前两项之和已和 $-\frac43$ 模 49 相同。

### 3.6 `quadratic-residues` 二次剩余（第 10 层，约 100 分钟）

**问题**：$2^{83}-1$ 有 25 位。不做除法，怎样一眼看出它是 167 的倍数？同样一眼：$2^{11}-1$ 是 23 的倍数，$2^{23}-1$ 是 47 的倍数。可 $2^{29}-1$ 却不是 59 的倍数。

**主线**
1. 例子：模 13 的平方只有 1、3、4、9、10、12。`def-quadratic-residue` 二次剩余、非剩余。`thm-half-residues`：各占一半。证全。
2. `thm-euler-criterion` 欧拉判别法：$a^{\frac{p-1}2}\equiv1$ 或 $-1$，看 $a$ 是不是平方。证法是狄利克雷的配对：把 $x$ 和 $\frac ax$ 配成对，把 $1\cdot2\cdots(p-1)$ 数两遍。证全。这个办法只要逆元，威尔逊定理和费马小定理自己掉出来，不必引群论。旁白链 `integral-domains#thm-wilson`、`cosets-lagrange#thm-fermat`。
3. `def-legendre-symbol`、`thm-legendre-multiplicative`。读法：两个非剩余之积是剩余。证全。
4. `thm-minus-one-residue`：$-1$ 是平方当且仅当 $p\equiv1\pmod4$。推论：$n^2+1$ 的奇素因数都是 $4k+1$ 型，所以这种素数无穷多。证全。
5. `thm-gauss-lemma` 高斯引理：$a,2a,\dots,\frac{p-1}2a$ 里余数超过一半的有 $m$ 个，符号就是 $(-1)^m$。证全。（书上常用 $\mu$ 记这个个数，这里不用，免得和莫比乌斯函数撞。）
6. `thm-two-residue`：2 是平方当且仅当 $p\equiv\pm1\pmod8$。证全。
7. `thm-mersenne-divisor`：$p\equiv3\pmod4$，$p$ 和 $2p+1$ 都是素数，则 $2p+1$ 整除 $2^p-1$。证全。

**例题**：例 1 开头的三个和一个反例：59 除以 8 余 3，所以 2 不是平方。例 2 判断 $x^2-6x+11\equiv0\pmod{43}$ 有没有解：配方得 $-2$，分成 $-1$ 和 2 两次判。

**图**：模 13 的 $1$ 到 $6$ 和负的一半，乘以 5 以后落在哪一半，用箭头和两种颜色画出高斯引理。

**题目点子**
- 史 ★ **总有人把你们俩都赢了。** 许特问埃尔德什：循环赛没有平局，能不能排出一种结果，任挑两个人，总有第三个人把他们俩都赢了？最少要几个人？1965 年塞凯赖什夫妇证明是 7 个。规则一句话：$i$ 胜 $j$，当且仅当 $i-j$ 是模 7 的非零平方。证明「谁胜谁」没有矛盾，再证明任何两人都有人赢过。后来真有人照它做了七颗骰子拿来玩。换成 5 个人或 13 个人，哪一步先坏？
- 史 ★ **费马的 47 和 223。** 1640 年费马说，$2^{23}-1$ 是 47 的倍数，$2^{37}-1$ 是 223 的倍数。两个都对。47 用今天的定理一眼看出，223 却不行，为什么？他自己是怎样把要试的因数减到只剩几个的？（因数都是 $2kp+1$ 的样子，再加上除以 8 余 1 或 7。）
- 史 **梅森名单的空当。** 1644 年梅森列出 257 以内使 $2^p-1$ 是素数的指数，名单有错。用 `thm-mersenne-divisor`，257 以内能一眼排除的指数有几个？从 11 起共 8 个：11、23、83、131、179、191、239、251。
- **隔壁也是平方。** 证明 $p\ge7$ 时，总有相邻的两个数都是模 $p$ 的平方，而且不超过 10。提示只有一句：看 2、5、10。
- **最小的非剩余有多小。** 证明它小于 $\frac12+\sqrt{p+\frac14}$。再看实际：200 万以内，最大的一次是 $p=366791$，最小非剩余才 43。为什么差这么远，`riemann-hypothesis` 回答。
- 难 **处处有解，偏偏没有解。** $(x^2-2)(x^2-17)(x^2-34)=0$ 没有整数根，可模每个素数都有解。证明它。
- 思考 **像不像抛硬币。** 模 $p$ 的剩余、非剩余排成一串正负号，连着两个「正正」「正负」「负正」「负负」各约占四分之一，误差不到 1 个。精确地数出来。真的抛硬币会这么匀吗？

**误区**：「$\left(\frac ap\right)$ 是分数」；「$a$ 除以 $p$ 的余数不是平方数，就不是二次剩余」（模 7 时 2 是剩余，因为 $3^2=9$）。

**术语**：进表二次剩余 quadratic residue、勒让德符号 Legendre symbol、欧拉判别法 Euler's criterion、高斯引理 Gauss's lemma。`irreducibility` 里另有一条「高斯引理」（本原多项式），这里术语 id 写 `gauss-lemma-residues`，第一次出现说一句同名不同物。

**史料**：许特、埃尔德什 1963 年、塞凯赖什夫妇 1965 年〔搜〕https://arxiv.org/pdf/2604.08790 ，6 个人以内做不到用脚本穷举过。骰子〔搜〕https://en.wikipedia.org/wiki/Intransitive_dice 。费马 1640 年 10 月 18 日的信〔搜〕https://arxiv.org/html/2502.11165v1 。欧拉 1750 年说出、拉格朗日 1775 年证〔搜〕https://t5k.org/notes/proofs/MerDiv2.html 。梅森名单 `integral-domains` p1 用过，这里问法不同。

### 3.7 `quadratic-reciprocity` 二次互反律（第 11 层，约 110 分钟）

**问题**：斐波那契数 1, 1, 2, 3, 5, 8, 13, 21, …。第 10 个是 55，11 的倍数；第 18 个是 2584，19 的倍数。第 8 个是 21，7 的倍数；第 14 个是 377，13 的倍数。素数 $p$ 的末位是 1 或 9，就查第 $p-1$ 个；末位是 3 或 7，就查第 $p+1$ 个。2000 以内从不落空。一个数的末位，怎么管得着这件事？

**主线**
1. 看表：哪些素数 $p$ 使 5 是平方？11、19、29、31、41……末位全是 1 和 9。哪些使 3 是平方？除以 12 余 1 和 11。
2. `thm-quadratic-reciprocity`：$p,q$ 是不同的奇素数，$\left(\frac pq\right)\left(\frac qp\right)=(-1)^{\frac{p-1}2\cdot\frac{q-1}2}$。证法：高斯引理，加上艾森斯坦数格点（长方形被对角线分成两半）。证全。
3. `def-jacobi-symbol`、`thm-jacobi-reciprocity`：下面换成任意奇的正整数，规则不变。好处是翻来翻去不用分解。证全。边界情况：$\left(\frac2{15}\right)=1$，可 2 不是模 15 的平方。
4. `def-discriminant-symbol`、`thm-discriminant-character`：$D\equiv0,1\pmod4$，不是平方数。$\chi_D(n)=\left(\frac Dn\right)$ 只看 $n$ 模 $\lvert D\rvert$，保持乘法，而且取得到 $-1$。证全，分 $D$ 奇、偶两种。读法：一个数对哪些素数是平方，看余数就知道。
5. `thm-conjugate-power`：$p$ 是奇素数，$p\nmid d$，则在 $a+b\sqrt d$（系数模 $p$）里 $(u+v\sqrt d)^p\equiv u+\left(\frac dp\right)v\sqrt d$；$\left(\frac dp\right)=-1$ 时，不是零的元素都可逆。证全，只用二项式系数和欧拉判别法。$p\mid\binom pk$ 就地一句：$k\binom pk=p\binom{p-1}{k-1}$。`no-siegel-zeros` 直接引这一条，不再证。

**例题**：例 1 5 是不是模 10007 的平方？要在一万个数里找。倒过来问 10007 是不是模 5 的平方，只看末位。再做 1234：抽出 2，翻几次就完，答案是「是」。例 2 回答开头的问题：$p\ne2,5$ 时，$p$ 整除 $F_{p-1}$ 或 $F_{p+1}$，看 $p$ 的末位是 1、9 还是 3、7。例：47 末位是 7，整除 $F_{48}$，其实早在 $F_{16}$ 就整除了。

**图**：$p=11$、$q=7$ 的格点长方形，对角线上下各数一次。

**题目点子**
- 史 ★ **勒让德的窟窿。** 1785 年他的证明里有一步：对除以 4 余 1 的素数 $a$，「总有」一个除以 4 余 3 的素数，使 $a$ 不是它的平方。他试了几次也没有补上。给出那一步，问它缺的是什么，再问直接引互反律去补，为什么算循环论证。
- 史 ★ **电话里抛硬币。** 1981 年布卢姆的论文开头，刚离婚的两个人隔着电话要抛硬币，决定车归谁。甲选两个大素数，只报乘积 $n$。乙选 $x$，报 $x^2$ 除以 $n$ 的余数。甲算出四个平方根，猜其中一对。猜错时乙能分解 $n$，拿这个当证据。为什么乙抵赖不了，甲也偷看不了？甲把 $n$ 选成素数会怎样？
- ★ **末位是 9 的素数无穷多，末位是 7 的呢？** 照欧几里得的样子，用 $5(n!)^2-1$ 证明前一句。1912 年舒尔、1988 年默蒂说清了哪些余数 $a$ 能这样证：恰是 $a^2\equiv1\pmod m$ 的。所以末位 7 做不到，要等狄利克雷。验证模 10 的四种。
- 史 ★ **隔着电话打扑克。** 1979 年沙米尔、里韦斯特、阿德曼给出一个办法：每张牌是一个数，用 $x\mapsto x^e$ 模 $p$ 盖住，$e$ 保密。利普顿很快指出牌上有记号：不用解开，就看得出每张牌属于哪一半。记号是什么？怎样补救？（盖住前后，是不是平方不变。）
- 难 **斐波那契数里的素数。** 证明每个素数 $p$ 都整除某个 $F_k$，而且 $p\ne2,5$ 时，最小的 $k$ 整除 $p-1$ 或 $p+1$。（2 和 5 单独看。）
- 难 史 ★ **高斯怎样补上这个窟窿。** 《算术研究》第 129 条：素数 $p$ 除以 8 余 1，就有一个素数 $q<2\sqrt p+1$，使 $p$ 不是模 $q$ 的平方。证法：设小的 $q$ 都不行，取 $m=\lfloor\sqrt p\rfloor$，则 $(2m+1)!$ 整除 $(p-1^2)(p-2^2)\cdots(p-m^2)$，可是后者更小。$p=41$ 时一个是 6227020800，一个是 94720000。一个大数整除一个比它小的正整数，矛盾。这是 `no-siegel-zeros` 的祖先，那边回指。（条目和界〔搜〕；证法是核稿自己推的，定稿又推过一遍，写稿时对原书。）

**误区**：「雅可比符号是 1 就有解」；「互反律只是算得快」。

**术语**：进表二次互反律 quadratic reciprocity、雅可比符号 Jacobi symbol、克罗内克符号 Kronecker symbol。「特征标」用 `representation-theory.character` 的词，`dirichlet-characters` 起名「狄利克雷特征标」，这里只说「保持乘法、按余数定的正负号」。

**史料**：1796 年 4 月 8 日〔搜〕https://mathshistory.st-andrews.ac.uk/Miscellaneous/messages/03-30 （该页写 3 月 30 日后一周），日子另有一处写明，没有见到日记原文。勒让德的引理〔搜〕https://ar5iv.labs.arxiv.org/html/2205.02372 。打扑克〔搜〕，年份、归属两处摘要对得上。布卢姆（Manuel Blum）〔搜〕https://www.iacr.org/cryptodb/data/paper.php?pubkey=917 ，协议的细节照二手讲义，写稿时开原文核。舒尔、默蒂〔搜〕https://kconrad.math.uconn.edu/blurbs/gradnumthy/dirichleteuclid.pdf 。

### 3.8 `binary-quadratic-forms` 二元二次型与类数（第 12 层，约 125 分钟）

**问题**：$n^2+n+41$，从 $n=0$ 到 39 全是素数。把 41 换成别的 $A$，要求从 0 到 $A-2$ 全是素数。$A$ 可以是 2、3、5、11、17、41。下一个是几？没有下一个。这句话凭什么说得出口？

**主线**
1. `def-binary-form`：$ax^2+bxy+cy^2$，$a,b,c$ 是整数，判别式 $D=b^2-4ac$。先看 $D<0$、$a>0$，正定。和 `linear-algebra.quadratic-forms` 的区别：那里换元用实数，这里只许用整数、行列式是 1 的矩阵。
2. `def-form-equivalence`：等价的型表示同样的数，判别式不变。证全。为什么要行列式 1：来回都要整数。
3. `thm-represent-discriminant`：正整数 $m$ 能被判别式为 $D$ 的某个型互素地表示，当且仅当 $D$ 是模 $4m$ 的平方。证全。读法：问「某个型」只要看同余，问「哪一个型」才难。
4. `def-reduced-form`、`thm-reduction`：每个型等价于恰好一个 $\lvert b\rvert\le a\le c$ 的型（边上取 $b\ge0$）。存在是算法，唯一靠最小的几个值。证全。
5. `def-class-number`：系数没有公因数的简化型的个数 $h(D)$。`thm-class-number-finite`：$a\le\sqrt{\frac{\lvert D\rvert}3}$，所以有限，列得完。证全。
6. `thm-class-one-primes`：$h(-4)=h(-8)=h(-12)=h(-3)=1$，于是一口气得出 $p=x^2+y^2$、$x^2+2y^2$、$x^2+3y^2$、$x^2+xy+y^2$ 各是哪些素数。证全。头一条 `unique-factorization#thm-two-squares` 另证过。
7. `thm-x2-5y2`：$h(-20)=2$，两个型 $x^2+5y^2$ 和 $2x^2+2xy+3y^2$ 按模 20 的余数分家：前者管 1、9，后者管 3、7。证全。旁白：$-23$ 有三个型，光看余数就已经分不开。
8. `thm-prime-values`（拉比诺维奇 1913）：$A\ge2$ 时，$n^2+n+A$ 在 $0\le n\le A-2$ 全是素数，当且仅当判别式 $1-4A$ 的简化型只有一个（连有公因数的也算）。证全。
9. `thm-class-number-one`：$h(D)=1$ 的负判别式恰是 $-3,-4,-7,-8,-11,-12,-16,-19,-27,-28,-43,-67,-163$。只叙述。由它回答开头。十三个里 $-12,-16,-27,-28$ 不是基本判别式，剩下的就是常说的那九个。黑格纳 1952 年的故事在 `no-siegel-zeros` 讲，这里只写一句。

**例题**：例 1 列出 $D=-20$、$-23$、$-47$ 的全部简化型，$h=2,3,5$。例 2 $D=-163$：$b$ 是奇数、$a\le7$，一个个试 $\frac{b^2+163}4=41,43,47,53$ 都是素数，所以只剩 $x^2+xy+41y^2$。

**图**：上半平面里的简化区域，标出 $D=-23$ 三个型对应的点。或画同一格子的两组基，一组歪长、一组短方，化简就是换基。选后一种，不用复数。

**题目点子**
- 史 ★ **勒让德也有一个。** $2n^2+29$ 在 $n$ 从 0 到 28 全是素数。它的判别式是 $-232$，类数是 2，不是 1，第 8 条管不着。列出两个简化型 $x^2+58y^2$、$2x^2+29y^2$，看它们取得到哪些小于 41 的奇素数，把这件事证出来。（只剩 29、31、37，各代一次就排除。出处〔记〕，写稿时核。）
- 史 ★ **费马没有把握的一条。** 1654 年他写信给帕斯卡：两个素数末位都是 3 或 7、除以 4 都余 3，乘积一定是 $x^2+5y^2$。他说不出证明。用第 7 条和一个恒等式证出来。例：$3\cdot7=21=1^2+5\cdot2^2$。
- 史 **欧拉的素数筛子。** 1778 年他用 $x^2+1848y^2$ 证明 18518809 是素数：$197^2+1848\cdot100^2$，写法只有这一种。这样的 1848 叫便利数，他找到 65 个，说没有了。编程验这一个数的写法只有一种。
- 史 **为什么 7 不行。** 拉比诺维奇 1913 年的定理像是说，类数是 1 就行。 $h(-27)=1$，可 $n=1$ 时 $n^2+n+7=9$。拉比诺维奇的定理哪几个字在挡它？
- 难 高斯知道的一条：2 是模 $p$ 的立方（$p\equiv1\pmod3$），当且仅当 $p=x^2+27y^2$。拿 31 和 7 各查一次，再说明为什么这件事看 $p$ 模多少都看不出来（用 $h(-108)=3$）。
- 境 一种二维晶体，甲说格子是正方形，两条基长度的平方都是 1，互相垂直。乙说他量到的两条基，长度的平方是 10 和 29，内积是 17，格子显然是歪的。两个人量的是不是同一种格子？写成型 $(1,0,1)$ 和 $(10,34,29)$，判别式都是 $-4$，化简来判。

**误区**：「判别式相同就等价」；「$-1$ 的判别式」（$D$ 只能除以 4 余 0 或 1）；「类数 1 就能用余数判断，类数大就一定不能」（$-20$ 能）。

**术语**：进表二元二次型 binary quadratic form、简化型 reduced form、类数 class number、基本判别式 fundamental discriminant（`dirichlet-characters` 要用，这里起名）。

**史料**：黑格纳、贝克、斯塔克〔搜〕https://en.wikipedia.org/wiki/Stark%E2%80%93Heegner_theorem 、https://cims.nyu.edu/~tschinke/books/gauss-dirichlet/stark.pdf ；1934 年海尔布龙和林富特〔二〕，故事放在 `no-siegel-zeros`。费马给帕斯卡的信〔搜〕https://arxiv.org/pdf/math/0606547 。18518809〔搜〕https://t5k.org/curios/page.php/18518809.html 。便利数〔搜〕https://en.wikipedia.org/wiki/Idoneal_number 。拉比诺维奇 1913〔搜〕https://arxiv.org/pdf/2401.07192 ，「$n^2+n+A$」的说法是〔记〕，上面的证明起草时推过、用脚本查过 $A<1000$。

**能回填的旧欠账**：`linear-algebra.quadratic-forms` p1 的「道理很深，要用到数论，这里不讲」：40 个素数那一半可以链过来。$e^{\pi\sqrt{163}}$ 那一半仍不讲。

**篇幅风险**：高。超了就把 `thm-x2-5y2` 整条挪进例题，去掉例 1 的 $-47$。

### 段三　方程有没有整数解

### 3.9 `sums-of-squares` 四平方和定理（第 10 层，约 95 分钟）

**问题**：$7=4+1+1+1$，三个平方不够，要四个。有没有要五个的？1621 年巴歇从 1 试到 325，一个也没有。可是试不完。

**主线**
1. 一个平方模 8 只能余 0、1、4。所以除以 8 余 7 的数，三个平方凑不出。
2. `thm-four-square-identity`（欧拉 1748）：两个「四平方和」之积仍是四平方和。展开就对，旁白链 `representation-theory.matrix-lie-groups` 例 2。所以只要管素数。
3. `thm-two-squares-minus-one`：每个奇素数 $p$，有 $x^2+y^2+1\equiv0\pmod p$。证法：$x^2$ 和 $-1-y^2$ 各有 $\frac{p+1}2$ 种余数，抽屉不够。证全。
4. `thm-lagrange-four-squares`（拉格朗日 1770）：每个正整数是四个平方数之和（0 也算）。证法：设 $mp$ 是四平方和，$m>1$ 时换成更小的 $m$。证全。边界：$m$ 是偶数时要先对半。
5. `thm-three-squares`（勒让德 1798）：$n$ 是三个平方数之和，当且仅当不是 $4^a(8b+7)$。必要的一半证全，另一半只叙述。
6. `thm-eureka`（高斯 1796）：每个正整数是三个三角形数之和。由上一条对 $8n+3$ 推出。证全。
7. `thm-jacobi-four`：写法的种数是 $8\sum_{4\nmid d,\ d\mid n}d$。只叙述，拿 $n=7$（64 种）、$n=8$（24 种）对一下。
8. `def-waring-g`、`thm-waring-lower`：都用 $k$ 次幂，至少要 $2^k+\left\lfloor\left(\frac32\right)^k\right\rfloor-2$ 个。证法就看 $2^k\left\lfloor\left(\frac32\right)^k\right\rfloor-1$ 这一个数。证全。旁白：希尔伯特 1909 年证明对每个 $k$ 都有限。

**例题**：例 1 把递降真的走一遍，求 $p=31$ 的四个平方。例 2 向网站证明自己满 18 岁，又不说几岁：把「年龄减 18」写成四个平方数之和，每个平方各锁进一个「信封」。负数写不成，所以骗不了人。密码学里 2003 年就有人提出这样做。

**图**：1 到 64 排成八行，涂出一个、两个、三个、四个平方才够的，看「7」那一列。

**题目点子**
- 史 ★ **拉马努金列错了一个。** 他找出 55 组 $a,b,c,d$，说 $ax^2+by^2+cz^2+dw^2$ 能表示一切正整数。后来狄克森发现有一组漏了一个数。四组里挑出错的，说出漏的是几。是 $1,2,5,5$，漏 15。
- 史 ★ **三十七个五次方。** 陈景润 1964 年证明，每个正整数是 37 个五次方之和。哪个数真的要 37 个？用上面的式子猜：$2^5\cdot7-1=223$。验证它少一个都不行。
- 史 **五十三。** 沃林 1770 年说 19 个四次方就够。刘维尔用 $6(a^2+b^2+c^2+d^2)^2=\sum(a\pm b)^4$ 第一次证明了有个上限。由这个恒等式和四平方和定理证出 53。
- 史 **EUREKA。** 1796 年 7 月 10 日高斯在日记里写「EUREKA! 数 = △ + △ + △」。为什么是 $8n+3$？反过来，由三角形数能推回三平方定理的哪一部分？
- 难 奥布里 1912 年：$n$ 是三个有理数的平方和，就一定是三个整数的平方和。连直线，再求和球面的另一个交点，分母变小。
- 史 **1-3-5。** 孙智伟猜：每个自然数都写得成 $x^2+y^2+z^2+w^2$，还让 $x+3y+5z$ 也是平方数。提出于 2010 年代，2020 年证完，用的是四元数加一次大计算〔搜〕。给 43 和 55 各找一组。43 只有一组：$1^2+5^2+4^2+1^2$，$1+15+20=6^2$。

**误区**：「三个平方和能相乘」（$3\cdot5=15$，3 和 5 都是三平方和，15 不是）；「数越大需要的平方越多」。

**术语**：进表四平方和定理 four-square theorem、沃林问题 Waring's problem（本站 `integral-domains` 已把 Edward Waring 译作「沃林」；「华林问题」是更通行的名字，括注一次）。

**史料**：巴歇「从 1 试到 325」核稿时没有找到出处，写稿时查，查不到就不写数。四平方和的来历〔搜〕https://en.wikipedia.org/wiki/Lagrange%27s_four-square_theorem 。高斯日记〔搜〕https://en.wikipedia.org/wiki/Fermat_polygonal_number_theorem 。拉马努金〔搜〕https://www.ams.org/ams/bhargava.html ，脚本数过：54 组对，$1,2,5,5$ 只漏 15。沃林、陈景润、刘维尔〔搜〕https://mathworld.wolfram.com/WaringsProblem.html ，维基百科把 1964 年记给陈景润和康威两人各自。信封的办法，利普马 2003 年〔搜〕https://eprint.iacr.org/2003/105 。奥布里〔搜〕https://arxiv.org/abs/1310.2093 。

### 3.10 `rational-points` 勾股数与无穷递降（第 10 层，约 95 分钟）

**问题**：边长 3、4、5 的直角三角形，面积是 6。5、12、13 的是 30。有没有边长是整数、面积正好是平方数的？费马在书边上写：没有，而且他写出了证明。那条更有名的大定理，他在同一本书上说「空白太小，写不下」。

**主线**
1. `def-primitive-triple` 本原勾股数。`thm-pythagorean-triples`：恰是 $m^2-n^2,\ 2mn,\ m^2+n^2$，$m>n$ 互素、一奇一偶。证全。用到「两个互素的数之积是平方数，则各是平方数」，由分解唯一。
2. 换个看法：$x^2+y^2=1$ 上过 $(-1,0)$ 画斜率是有理数的直线，另一个交点也是有理点。`def-rational-point`、`thm-conic-points`：系数是有理数、不退化的圆锥曲线，上面有一个有理点，就由直线扫出全部。证全。
3. 反例：$x^2+y^2=3$ 一个有理点也没有。约到最简，模 4 看。
4. `thm-infinite-descent` 无穷递降：由一个正整数解总能造出更小的解，就没有解。它就是归纳法倒过来说，接 `logic-sets.induction`。
5. `thm-fermat-fourth`：$x^4+y^4=z^2$ 没有正整数解。证全。所以费马大定理 $n=4$ 成立；只剩 $n$ 是奇素数。
6. `thm-triangle-square-area`：$x^4-y^4=z^2$ 没有正整数解，所以整数边直角三角形的面积不是平方数。证全。
7. `thm-fermat-last`：$n\ge3$ 时 $x^n+y^n=z^n$ 没有正整数解。怀尔斯 1995 年发表。只叙述。旁白：整份证明后来有了机器核过的版本，见 `machine-checked-proofs`，那一节还拿第 5 条当「人写的证明长什么样」。
8. 旁白：勒让德证明，$ax^2+by^2=cz^2$ 有没有解，只要看几条同余。三次以上就不行了。

**例题**：例 1 丢番图《算术》第二卷第 8 题：把 16 分成两个平方数。他得 $\frac{256}{25}$ 和 $\frac{144}{25}$。用直线法求出全部。例 2 找一个直角三角形，两条直角边差 1、比 20-21-29 大（119-120-169）。

**图**：单位圆，过 $(-1,0)$ 的一束直线，斜率 $\frac12,\frac13,\frac23$，标出另一头的有理点和对应的勾股数。

**题目点子**
- 史 ★ **《九章算术》的甲乙二人。** 「今有二人同所立。甲行率七，乙行率三。乙东行，甲南行十步而邪东北与乙会。问甲乙行各几何。」照原题算：乙走 $10\frac12$ 步，甲斜走 $14\frac12$ 步。术文里的 20、21、29 是哪来的？换掉 7 和 3，能造出所有勾股数吗？
- 史 ★ **荷马推翻了费马？** 《辛普森一家》1998 年的一集，黑板上写着 $3987^{12}+4365^{12}=4472^{12}$。按计算器，两边前十位一样。只看各位数字之和，说明它错了。1995 年那一集写的是 $1782^{12}+1841^{12}=1922^{12}$，更快的办法是什么？
- 史 ★ **热尔曼的办法。** 1819 年 5 月，热尔曼写信给高斯，讲她怎样对付费马大定理。先看 $x^5+y^5+z^5=0$：五次方除以 25 只余 0、±1、±7，由此证明三个数里有一个是 5 的倍数。照抄到 7 次就不灵了：模 49 有 $1+18\equiv19$，三个都是七次方。她换的办法是另找一个「辅助素数」。对 5 次，11 就是一个，证明她的论证走得通。（完整的定理：$p$ 和 $2p+1$ 都是奇素数时，解里必有 $p$ 的倍数。放难题。）
- 史 **费马 1643 年的挑战。** 找整数边的直角三角形，斜边是平方数，两条直角边之和也是平方数。他的答案是 13 位的 4565486027761、1061652293520、4687298610289，还说这是最小的。验它，再说明这等于找 $x^4$ 型方程的一个解。
- 难 $x^4+4y^4=z^2$ 没有正整数解。
- 思考 递降为什么不能用来证「有解」？$x^2-2y^2=1$ 由大解能造出小解，它却有无穷多解，递降停在了哪里？

**误区**：「勾股数公式给出全部勾股数」（只给本原的，9、12、15 要另乘）；「曲线上有很多实数点，就有有理点」。

**术语**：进表有理点 rational point、本原勾股数 primitive Pythagorean triple、无穷递降 infinite descent、费马大定理 Fermat's Last Theorem。

**别撞**：普林顿 322、$x^2+2=y^3$、旺策尔和库默尔 1847 年的事已用过。

**史料**：二人同所立〔搜〕https://www2.tsuda.ac.jp/suukeiken/math/suugakushi/sympo29/29_tamura.pdf 。书边的证明〔搜〕https://arxiv.org/pdf/0902.3623 。《辛普森一家》〔搜〕https://cs.appstate.edu/sjg/futurama/nearmiss.html 。热尔曼〔搜〕https://arxiv.org/pdf/0801.1809 。1643 年的三角形〔搜〕https://arxiv.org/html/2502.11165v1 。《算术》第二卷第 8 题〔搜〕https://en.wikipedia.org/wiki/Diophantus_II.VIII ，$\frac{256}{25}$、$\frac{144}{25}$ 是〔记〕，算过。

### 3.11 `elliptic-curves` 椭圆曲线上的有理点（第 11 层，约 115 分钟）

**问题**：炮弹堆成方锥：底下一层 $n\times n$，往上一层层缩。拆下来能不能正好铺成一个正方形？1 颗当然行。1875 年卢卡斯说，此外只有 24 层，4900 颗，铺成 $70\times70$。下面不试，画两条直线，24 和 70 就自己走出来。

**主线**
1. 曲线 $y^2=\frac{x(x+1)(2x+1)}6$ 上有两个白送的点 $(0,0)$、$(1,1)$。连线，第三个交点是 $\left(\frac12,\frac12\right)$。上下翻一下，再和 $(1,1)$ 连线，第三个交点是 $(24,70)$。为什么第三个交点一定是有理点：三次方程两个根有理，第三个也有理。
2. `def-elliptic-curve`：$y^2=x^3+ax+b$，$4a^3+27b^2\ne0$，$a,b$ 是有理数，外加一个无穷远点 $O$。为什么要这个条件：不然曲线自己交叉或有尖角，切线说不清。名字和椭圆没有直接关系，提醒一句。
3. `def-chord-tangent-law`：两点连线（同一点就取切线），取第三个交点，再上下翻。切线斜率由 `calculus.implicit-differentiation`。`thm-addition-formulas`。证全。
4. `thm-group-law`：有理点成阿贝尔群。交换、单位元、逆元一眼看出。结合律只叙述，给几何的道理（九个点的定理），并用一组点当场验一次。
5. `def-congruent-number` 同余数：边长是有理数的直角三角形的面积。和「同余」没有关系，提醒一句。`thm-congruent-curve`：正整数 $n$ 是同余数，当且仅当 $y^2=x^3-n^2x$ 上有 $y\ne0$ 的有理点。证全，写出来回两个式子。
6. `thm-one-not-congruent`：1 不是同余数。由 `rational-points#thm-triangle-square-area`。证全。
7. `thm-infinitely-many-triangles`：$n$ 是同余数，则面积是 $n$ 的有理直角三角形有无穷多个。证法：每次取倍点，斜边的分母里恰好多一个 2。证全。
8. `thm-mordell`（莫德尔 1922）：有有限个点，用弦和切线生得出全部有理点。只叙述。`def-rank` 秩：要几个互相独立的、能一直生下去的点。
9. 旁白：怎样预先知道秩，是伯奇和斯温纳顿-戴尔猜想，见 `congruent-numbers`。系数换成模 $p$ 的数，规则照旧，得到有限群，手机里的签名就在上面做。

**例题**：例 1 1621 年巴歇的 $y^2=x^3-2$：从 $(3,5)$ 作切线，得 $\left(\frac{129}{100},\frac{383}{1000}\right)$。例 2 面积是 5 的有理直角三角形：由 $(-4,6)$ 得 $\frac32,\frac{20}3,\frac{41}6$，再取一次倍点得斜边 $\frac{3344161}{747348}$。

**图**：炮弹那条曲线，标 $(0,0)$、$(1,1)$、$\left(\frac12,\pm\frac12\right)$ 和两条直线；$(24,70)$ 用箭头指向框外。

**题目点子**
- 史 ★ **皇帝面前的考题。** 1225 年前后，巴勒莫的约翰给斐波那契出题：找一个平方数，加 5、减 5 都还是平方数。他答 $\frac{41}{12}$ 的平方。验它，再说明这和「面积是 5 的直角三角形」是同一道题。把 5 换成 1，费马说没有。
- 史 ★ **杜德尼的两个药瓶。** 1907 年的谜题书里，医生有两个球形药瓶，周长正好 1 尺和 2 尺。要另做两个大小不同的，总容量一样，尺寸写成分数。他的答案分子分母各 12 位。在 $x^3+y^3=9$ 上从 $(2,1)$ 作切线，得 $\left(\frac{20}7,-\frac{17}7\right)$。对调坐标，在那一点再作切线，最后把两个新点连起来，三条直线就到他的答案。看位数怎样一步步变长。
- 境 ★ **索尼用了同一个随机数。** 2010 年 12 月，有人公布破出了 PS3 的签名私钥。每次签名要一个新的随机数 $k$，索尼每次都用同一个。签名是 $s\equiv k^{-1}(h+rd)\pmod n$，$n$ 是素数。给两份签名，$r$ 相同，解出私钥 $d$。
- 境 ★ **「95% 的人做不出」。** 网上流传的水果题：苹果、香蕉、菠萝是正整数，$\frac a{b+c}+\frac b{a+c}+\frac c{a+b}=4$。最小的答案有 79、80、81 位。先找一组带负数的小解 $11,4,-1$，再说明为什么从它出发反复画线，迟早走到全是正数的一组，而数会变得这么长。记它对应的点是 $P$：$2P$ 到 $8P$ 都带负号，$9P$ 第一次全是正数，正好 81、80、79 位。
- 史 **157。** 面积是 157 的最简单的有理直角三角形，斜边的分子有 48 位（察吉尔）。给出两条直角边，验面积。为什么试是试不出来的？
- 难 丢番图《算术》第四卷第 24 题：把 6 分成两个数，乘积比一个立方数少它的根，也就是 $y(6-y)=x^3-x$。从 $(-1,0)$ 作切线，得 $x=\frac{17}9$，$y=\frac{26}{27}$。

**误区**：「椭圆曲线是椭圆」；「有理点总有无穷多」（$y^2=x^3-x$ 只有三个有限的点）；「加法就是坐标相加」。

**术语**：进表椭圆曲线 elliptic curve、同余数 congruent number、椭圆曲线的秩 rank。只加锚点：弦切法。

**会过时的句子**：「秩怎样预先知道」归 `congruent-numbers`，这里不下断语。

**史料**：炮弹〔搜〕https://en.wikipedia.org/wiki/Cannonball_problem ，沃森 1918 年证完。斐波那契〔搜〕https://old.maa.org/node/116585 。杜德尼第 20 题，题和答案〔原〕https://gutenberg.org/files/27635/27635-h/27635-h.htm 。索尼〔搜〕https://fahrplan.events.ccc.de/congress/2010/Fahrplan/attachments/1780_27c3_console_hacking_2010.pdf 。水果题〔搜〕布雷姆纳和麦克劳德 2014 年，https://ami.uni-eszterhazy.hu/uploads/papers/finalpdf/AMI_62_from26to27.pdf 。157〔搜〕https://wstein.org/edu/2007/spring/ent/ent-html/node92.html 。丢番图那题的方程〔搜〕https://personal.math.vt.edu/brown/doc/dioellip.pdf ，$\frac{17}9$、$\frac{26}{27}$ 是〔记〕，数验过，没有读到原文，写稿时查希思的英译本。

### 段四　素数和密码

### 3.12 `primitive-roots` 原根与指标（第 16 层，约 100 分钟）

**问题**：142857 乘 1、2、3、4、5、6，出来的还是这六个数字，只是转了个圈。它是 $\frac17$ 的循环节。$\frac1{17}$、$\frac1{19}$、$\frac1{23}$ 也会，$\frac1{11}$、$\frac1{13}$ 不会。凭什么？分母换成 49、343，还会吗？

**主线**
1. `def-primitive-root`：$[g]$ 生成 $\Z_n^\times$ 时，$g$ 叫模 $n$ 的原根。$\frac1p$ 的循环节有 $p-1$ 位，当且仅当 10 是模 $p$ 的原根。
2. 模 $p$ 有原根，恰 $\varphi(p-1)$ 个：只引 `finite-abelian-groups#thm-prime-units-cyclic`、`cyclic-groups#thm-generators`。
3. `thm-lifting-exponent` 升幂引理：$p$ 是奇素数，$p\mid a-b$，$p\nmid ab$，则 $v_p(a^n-b^n)=v_p(a-b)+v_p(n)$。$p=2$ 时要 $4\mid a-b$。证全。
4. `thm-primitive-root-prime-power`：$g$ 是模 $p$ 的原根，则 $g$ 和 $g+p$ 至少有一个是模一切 $p^k$ 的原根。证全。读法：过了 $p^2$ 这一关，后面全过。
5. `thm-units-power-two`：$k\ge3$ 时模 $2^k$ 没有原根，每个单位恰写成 $\pm5^j$。证全。
6. `thm-primitive-root-classification`（高斯 1801）：有原根的恰是 $1,2,4,p^k,2p^k$。不行的那一半引 `direct-products#thm-cyclic-product`。证全。
7. `def-index` 指标：$g^{\operatorname{ind}a}\equiv a$。乘法变加法，和对数一样。`thm-power-residue`：模 $p$，$x^k\equiv a$ 有解当且仅当 $a^{(p-1)/d}\equiv1$，$d=\gcd(k,p-1)$，这时恰 $d$ 个解。证全。
8. 旁白：10 是不是无穷多个素数的原根？这是阿廷猜想，现在的地位见 `riemann-hypothesis`。

**例题**：例 1 由 3 是模 7 的原根，查出它也是模 49 的，于是 $\frac1{49}$ 类的循环节长度读得出：10 模 49 的阶是 42。例 2 用模 17 的指标表解 $x^{12}\equiv13$ 和 $5^x\equiv11$。

**图**：模 17 的圆盘，外圈按大小排，内圈按 3 的幂排，乘以一个数就是转一个角。

**题目点子**
- 史 ★ **阿贝尔问，雅可比当期就答。** 1828 年阿贝尔在《克雷尔杂志》问：$a<p$ 时，$a^{p-1}-1$ 能不能是 $p^2$ 的倍数？雅可比举出例子。验一个：$14^{28}\equiv1\pmod{29^2}$，而 14 正是模 29 的原根。所以「模 $p$ 的原根也是模 $p^2$ 的」不对，定理里的 $g+p$ 不是摆设。
- ★ **487 是个怪物。** $\frac17$ 循环 6 位，$\frac1{49}$ 循环 42 位。照这样，$\frac1{487}$ 循环 486 位，$\frac1{487^2}$ 该循环几位？还是 486。一百万以内的素数，除了 3 只有它。为什么？
- 境 ★ **声呐怎样挑频率。** 发一串忽高忽低的声音去听回波，每格时间一个频率。要求整张图平移以后，和原图至多对上一个点。韦尔奇的办法：第 $i$ 格用 $2^i$ 除以 11 的余数。证明它一定行。底数换成 3 呢？
- 难 **2 的幂的尾巴。** $2^{89}$ 的末三位是 112，$2^{3089}$ 的末六位是 122112。证明对每个 $k$，总有一个 2 的幂，末 $k$ 位全是 1 和 2。（接 `polynomial-congruences` 的「只用 1 和 2」，再用 2 是模 $5^k$ 的原根。）
- 史 ★ **纸笔对付 1093。** 1909 年维费里希证明，费马大定理要是在某种情形下对指数 $p$ 出错，就有 $2^{p-1}\equiv1\pmod{p^2}$。这样的 $p$ 有没有？1913 年迈斯纳找到 1093。只用 $3^7=2\cdot1093+1$ 和 $2^{14}=15\cdot1093-11$ 两个式子，几步就能验出来，不用计算机。
- 史 **尚克斯的另一张表。** 算 $\pi$ 出名的尚克斯，1874 年还印过两万以内素数倒数的循环节长度，并指出别人的表里有错。给几行这样的表，其中一行的长度不可能对。凭「循环节长度整除 $p-1$」和二次剩余各能查出哪些错？
- 史 **走满全程的乘数。** 早期的计算机造「随机数」，反复乘一个数再取余。莱默的第一个乘数走不满全程（`finite-abelian-groups` 第 3 题，只回指）。后来改成模 $2^{31}-1$、乘 16807。证明从任何一个不是 0 的数起，要 2147483646 步才转回来。模数换成素数，好办在哪里？（史实〔记〕，写稿时核。）

**误区**：「模 $p$ 的原根也是模 $p^2$ 的」；「原根就是最小的那个」；「本原元、原根、单位根是一回事」。

**术语**：进表原根 primitive root、指标 index (discrete logarithm)。只加锚点：升幂引理 lifting-the-exponent lemma。

**给后面**：`abc-conjecture` 推出的是**非**维费里希素数有无穷多。维费里希素数目前只知道 1093 和 3511。1093 只在这里验，那边不再验。

**史料**：阿贝尔和雅可比，《克雷尔杂志》第 3 卷 212、301 页〔搜〕https://www.math.ntnu.no/seminarer/perler/2021-10-15_abel_prime.pdf 。科斯塔斯 1965 年通用电气的报告、韦尔奇的构造〔搜〕https://en.wikipedia.org/wiki/Costas_array 。维费里希、迈斯纳〔搜〕https://en.wikipedia.org/wiki/Wieferich_prime ；1093 的手算办法记得出自朗道〔记〕，式子用脚本验过。尚克斯 1874 年的表〔搜〕https://en.wikipedia.org/wiki/Reciprocals_of_primes 。

### 3.13 `primality-testing` 素性判别（第 17 层，约 115 分钟）

**问题**：截至 2026 年 12 月，已知最大的素数是 $2^{136279841}-1$，有 41024320 位。逐个试除，宇宙的年纪也不够。怎么知道它没有因数？又怎么敢拿随手造的几百位的「素数」去锁银行的门？

**主线**
1. 反复平方求 $a^{n-1}$ 除以 $n$ 的余数，步数只跟位数走。
2. 费马检验和卡迈克尔数接 `cosets-lagrange` p6。`thm-korselt`（科塞尔特 1899）：合数 $n$ 是卡迈克尔数，当且仅当没有平方因子，而且每个素因数 $p$ 都有 $p-1\mid n-1$。证全。
3. `def-strong-witness`：$n-1=2^sm$，看 $a^m,a^{2m},\dots$ 这一串怎样走到 1。素数时只能从 $-1$ 走过去，或者一开始就是 1。接 `direct-products` p6 的 294409。
4. `thm-miller-rabin`：$n$ 是奇合数时，1 到 $n-1$ 里蒙混得过的 $a$ 不超过四分之一，$n=9$ 时正好取到。证全：先数出恰好有多少个，再分不同的素因数一个、两个、三个以上来估。计数的式子用脚本对过 2000 以内的全部奇合数。
5. `thm-miller-grh`：广义黎曼猜想成立时，$a$ 试到 $2(\ln n)^2$ 就够，不用碰运气。只叙述。现在的地位见 `riemann-hypothesis`，那里把这一条当定理用。
6. `thm-lucas-lehmer`：$p$ 是奇素数，$S_0=4$，$S_{k+1}=S_k^2-2$。$2^p-1$ 是素数，当且仅当它整除 $S_{p-2}$。证全：充分性数阶；必要性用互反律和 `thm-conjugate-power`。

**例题**：例 1 3215031751 对底 2、3、5、7 全部蒙混过关，底 11 露馅。它是 $151\cdot751\cdot28351$。例 2 用手算 $2^7-1$：4、14、67、42、111、0。再算 $2^{11}-1$，最后剩 1736，不是素数，可是没有告诉你因数。

**图**：$n=1891$ 和素数 1889 各取全部底数，画一个小方格图，标出蒙混过关的，看占多少。

**题目点子**
- 史 ★ **证明有因数，却拿不出因数。** 佩潘 1877 年的判据：$F_k=2^{2^k}+1$ 是素数，当且仅当 $3^{\frac{F_k-1}2}\equiv-1$。1905 年莫尔黑德和韦斯顿各自用类似的办法算出 $F_7$ 是合数，1909 年两人合算 $F_8$。$F_7$ 的因数到 1970 年才找到，$F_8$ 到 1980 年。证明佩潘的判据。
- 史 ★ **「中国人两千五百年前就知道」。** 一条流传很广的话说，孔子时代的中国人相信：$n$ 是素数当且仅当 $n$ 整除 $2^n-2$。查下来，说这话的是 1898 年的金斯，源头多半是 19 世纪的李善兰，他后来知道错了。用 341 判断命题的哪一半对。再问：1000 以内，它答错几次？
- 境 ★ **骗过软件库的数。** 2018 年四位研究者造出一个 1024 位的合数，一个常用的数学库按推荐的次数检验，次次说它是素数。原来它用的底数是固定的、猜得到的。「每次错的机会不超过四分之一」哪里没有说错，用的人又错在哪里？
- 史 **十九年。** 卢卡斯 1876 年宣布 $2^{127}-1$ 是素数，这是手算出来的最大的素数。照 $S_{k+1}=S_k^2-2$，要平方几次？125 次，每次 39 位。
- 思考 **它是素数的机会有多大。** 随手抽一个 1024 位的奇数，过了 10 次检验。有人说「它是合数的机会不超过 $\frac1{4^{10}}$」。这句话把哪两件事说反了？（已知这么大的奇数约每 355 个里有一个素数。）
- 难 普拉特 1975 年：给一个素数，总写得出一份简短的「证明书」，别人核起来很快。

**误区**：「过了检验就是证明」；「没过检验，就知道因数了」；「卡迈克尔数也骗得过强检验」。

**术语**：进表卡迈克尔数 Carmichael number、米勒-拉宾检验 Miller–Rabin test、梅森素数 Mersenne prime、卢卡斯-莱默判别法 Lucas–Lehmer test。

**会过时的句子**：最大的素数那一句，写明「截至 2026 年 12 月」，集中在开头一处。

**史料**：纪录〔搜〕https://t5k.org/largest.html 。$F_7$、$F_8$〔搜〕https://projecteuclid.org/download/pdfview_1/euclid.bams/1183420468 、https://maths-people.anu.edu.au/~brent/F8.html 。李善兰〔搜〕https://projecteuclid.org/journals/taiwanese-journal-of-mathematics/volume-12/issue-4/ON-THE-MYTH-OF-AN-ANCIENT-CHINESE-THEOREM-ABOUT-PRIMALITY/10.11650/twjm/1500404988.full 。2018 年的论文〔搜〕https://eprint.iacr.org/2018/749 。卢卡斯〔搜〕https://t5k.org/curios/cpage/730.html 。

**篇幅风险**：高。超了就把 `thm-korselt` 挪成难题。

### 3.14 `integer-factorization` 大数分解与 RSA 的攻防（第 18 层，约 120 分钟）

**问题**：1977 年 8 月，加德纳在《科学美国人》登出一个 129 位的数，谁把它拆成两个素数，读出底下的密文，奖 100 美元。等了 17 年。1994 年六百多人把计算机连起来才拆开，密文说的是一句没头没脑的话，大意是「咒语是容易反胃的胡兀鹫」。这个数是怎样拆开的？没拆开以前，凭什么说它安全？

**主线**
1. `def-rsa`、`thm-rsa-correct`：$n=pq$，$p\ne q$，$ed\equiv1\pmod{\varphi(n)}$，则 $m^{ed}\equiv m$ 对一切 $m$ 成立，和 $n$ 不互素的也行。证全。由来接 `cosets-lagrange` p7。
2. `thm-private-key-factors`：知道 $d$ 就能很快分解 $n$。做法是米勒的那一串平方根，每试一次至少一半机会。证全。读法：丢了私钥等于丢了因数。
3. `thm-fermat-factorization`：$n=a^2-b^2$。两个因数差得近，几步就到。估步数。证全。
4. 波拉德的 $\rho$ 法：余数的一串数早晚走进圈子。平均约 $\sqrt p$ 步是估计，不是定理，写明白。
5. `thm-p-minus-one`：$p-1$ 只有小素因数时，$\gcd(a^{M!}-1,n)$ 就露出 $p$。条件写全：$q-1$ 不能也整除 $M!$，不然得到的是 $n$ 自己。证全。
6. `thm-square-congruence`：$x^2\equiv y^2$ 而 $x\not\equiv\pm y$，就得因数。`def-smooth-number` 光滑数。怎样攒出这样的 $x$：$\sqrt n$ 的渐近分数（算法和 $p_k^2-nq_k^2$ 的值都引 `periodic-continued-fractions#thm-norm-convergent`）给出 $p_k^2-nq_k^2$，绝对值小于 $2\sqrt n$，容易光滑；够多就能挑几个乘成平方（方程比未知数少，奇偶上一定有解）。证全。旁白：二次筛、数域筛只讲名字和量级。
7. `thm-wiener`（维纳 1990）：$ed\equiv1\pmod{\varphi(n)}$，$1<e<\varphi(n)$，$q<p<2q$，$d<\frac13n^{1/4}$，则 $\frac kd$ 是 $\frac en$ 的渐近分数，$d$ 一下就露。证全，用 `continued-fractions#thm-legendre-criterion`。

**例题**：例 1 连分数分解 13290059：用几个光滑的 $p_k^2-nq_k^2$ 凑出平方，得 $3119\cdot4261$。例 2 维纳攻击：$n=1200010600021$，$e=1062243085207$，展开 $\frac en$，第八个渐近分数是 $\frac{293}{331}$，$d=331$。

**图**：$\rho$ 形的轨道，尾巴和圈，标出两个指针在哪里相遇。

**题目点子**
- 史 ★ **三百八十年前的攻击。** 1643 年费马分解 2027651281，从平方根往上试了 12 个数就成了。照做：$44021\cdot46061$。2022 年有人发现，两家公司的一批打印机造的 RSA 密钥，用这一招当场就破。造密钥的人犯了什么错？
- 史 ★ **「除了我，谁也不会知道」。** 1874 年杰文斯说，8616460799 是哪两个数的积，除了他自己，大概永远没人知道。用费马的办法试 56 次。用计算器做，答案 $89681\cdot96079$。
- 境 ★ **两把锁共用一颗齿轮。** 2012 年有人收集了几百万把公钥，不分解任何一把，只拿它们两两求最大公因数，约千分之二当场破了。给两个 $n$：100440259 和 100680427，找出私藏的素数 10007。为什么会撞上同一个素数？
- 难 **同一封信发给三个人。** 三个人的公钥都用 $e=3$，$n$ 各不相同。截到三份密文，不分解任何一个 $n$ 就读出原文。
- 史 **证了是合数以后。** $F_7$ 用连分数在 1970 年拆开，$F_8$ 用 $\rho$ 法在 1980 年拆开。$F_8$ 的小因数有 16 位，$F_7$ 的有 17 位。为什么大得多的 $F_8$ 反而适合 $\rho$ 法？
- 思考 **差的不是一点。** 一台机器一秒试十亿个除数，逐个试除一个 200 位的数要多久？判断它是不是素数要多久？为什么一把锁恰好要「一个容易、一个难」？「分解很难」是定理吗？

**误区**：「破 RSA 等于分解」（破解密是不是一样难，不知道；求出 $d$ 才证明了一样难）；「$n$ 够长就安全」。

**边界**：迪菲-赫尔曼、签名、填充、证书归计算机的 `security`。量子计算只说一句：普通的计算机还没有快的办法。2026 年 11 月有人公布过一份更快的算法，没查到独立核查，正文不写。

**术语**：进表 RSA、光滑数 smooth number、波拉德 $\rho$ 法 Pollard's rho algorithm。

**史料**：RSA-129〔搜〕https://en.wikipedia.org/wiki/The_Magic_Words_are_Squeamish_Ossifrage ，里韦斯特当年估的年数各处说法不一，题面不写。杰文斯数〔搜〕https://mathworld.wolfram.com/JevonsNumber.html 。打印机〔搜〕https://eprint.iacr.org/2023/026 ，2027651281 是费马自己的例子〔搜〕https://people.sc.fsu.edu/~jburkardt/classes/python_2025/fermat/boeck.pdf 。撞素数〔搜〕https://eprint.iacr.org/2012/064 （打不开，读的是摘要的转述）、https://factorable.net/weakkeys12.conference.pdf 。维纳〔搜〕https://en.wikipedia.org/wiki/Wiener%27s_attack 。13290059 记得是莫里森和布里尔哈特论文里的例子〔记〕，没有核到，写稿时不提出处或再查。

### 段五　素数有多少

### 3.15 `partial-summation` 大 O 记号与分部求和（第 12 层，约 105 分钟）

**问题**：不超过一百万的整数，平均每个有 14 个因数，可是有 65.7% 的数不到 14 个，中位数只有 8。平均数是怎么来的，为什么被拉得这么高？

**主线**
1. 定义：$f=O(g)$、$f\ll g$、$f\sim g$（$x\to\infty$ 时比值趋于 1），写明常数依赖什么、在哪个范围里成立。边界情况：「$O(1)+O(1)+\dots$ 加 n 次」不一定是 $O(1)$。只加锚点 `def-big-o`、`def-asymptotic`，进表。
2. **证全**：阿贝尔分部求和（离散的和积分的两种写法），附十行证明。
3. **证全**：$\sum_{n\le x}\frac1n=\ln x+\gamma+O(\frac1x)$；$\sum_{n\le x}\ln n=x\ln x-x+O(\ln x)$。γ 的存在由 `comparison-tests` p8 引。
4. **证全**：狄利克雷判别法（部分和有界、权单调趋于 0，级数收敛）。后面 L(1,χ) 收敛、狄利克雷级数在条件收敛区里都要它。
5. **证全**：双曲线法。$\sum_{n\le x}\tau(n)=x\ln x+(2\gamma-1)x+O(\sqrt x)$（狄利克雷 1849）。白话：平均有 ln n 个因数。
6. **证全**：$\sum_{n\le x}\varphi(n)=\frac{3}{\pi^2}x^2+O(x\ln x)$，由 $\varphi=\mu*\mathrm{id}$。要的 $\sum\frac{\mu(d)}{d^2}=\frac1{\zeta(2)}$ 不用两个级数相乘（`analysis.rearrangement` 不在链上），用有限和就得：$1=\sum_{n\le N}\frac1{n^2}\sum_{d\mid n}\mu(d)=\sum_{d\le N}\frac{\mu(d)}{d^2}\left(\zeta(2)+O\left(\frac dN\right)\right)$，令 $N\to\infty$。$\sum\frac1{n^2}=\frac{\pi^2}6$ 只当一个数引（`analysis.euler-maclaurin#thm-even-zeta`），照 rules 2.9「为了列出例子的式子用到别的结论」，链接出处、不列前置。
7. 只叙述：$\tau(n)$ 的「正常大小」是 $(\ln n)^{\ln2}$，远比平均 $\ln n$ 小（解释开头的中位数）。这里不证，`mertens-theorems` 会证同一类结论。

**例题**
- 例 1：开头的问题。平均由第 5 条；中位数为什么小，用「少数数因数极多」说明（不算出 $(\ln n)^{\ln 2}$）。
- 例 2〔史〕：狄利克雷 1849 年的问题：n 除以 1, 2, …, n，余数小于除数一半的约占 $2-\ln4\approx61.4\%$（不是一半）。n = 10⁶ 时实际是 61.377%。来源：Lagarias 的综述 arXiv 1303.1856 说这是狄利克雷 1849 年那篇〔搜〕，写稿时核原文。

**题目点子**
- 史 1904 年，沙尔特（R. Chartres）让 50 个学生各写 5 对数，154 对互素，由此估 π ≈ 3.12〔算过：$\sqrt{6\cdot250/154}=3.1209$〕。先证互素的概率是 $\frac1{\sum 1/n^2}$（用 μ），再问：250 对的标准差约 7.7 对，π 的误差该有多大，要几十万对才稳到 3.14。史料两处博客对得上（aliquote.org、pballew.blogspot.com，都引 1904 年 3 月《哲学杂志》），写稿时核原文。
- n 除以 1 到 n 的**余数之和**约是 $n^2$ 的几分之几？答 $1-\frac{\pi^2}{12}\approx0.178$。和例 2 数的是个数、这里是和，不重。
- 找错：「每个 k 都是 $O(1)$，所以 $\sum_{k\le n}k$ 是 n 个 $O(1)$ 相加，等于 $O(n)$。」错在常数依赖 k。再给一个正确的版本让读者补条件。
- 纯证明：$\bigl|\sum_{n\le x}\frac{\mu(n)}n\bigr|\le1$。由 $\sum_{n\le x}\mu(n)\lfloor x/n\rfloor=1$。读者会以为这要很深的东西（它的极限是 0 和素数定理等价，题里只问有界）。
- 史 狄利克雷 1849 年把除数和的误差压到 $O(\sqrt x)$，沃罗诺伊 1903 年压到 $x^{1/3}\ln x$〔记，写稿时核〕。x = 10⁶ 时实际误差只有约 92〔算过：$\sqrt x=1000$，$x^{1/3}=100$〕。问：照这个数，误差更像 $x^{1/2}$、$x^{1/3}$ 还是 $x^{1/4}$？再算 x = 10⁷ 看一眼。白话：一百七十多年里指数只从 1/2 降到 1/3 多一点，猜的是 1/4。题面不写「至今」，只写「人们猜」。
- 史 ★ **3003 个分数。** 1802 年阿罗（Charles Haros）为一张换算表，列出分母小于 100 的全部既约真分数，一共 3003 个。古德温后来列到分母 1024，共 318963 个。不许数，用讲解第 6 条估：2979 和 318729。差得这么少，说明了什么？这就把 $\sum\varphi(n)$ 变成了一件数得见的事。

**图**：$xy\le n$ 的双曲线和下面的格点，沿对角线切成对称的两块。

**误区**：「$O(1)$ 加 $n$ 次还是 $O(1)$」；「平均有 14 个因数，所以多数有十来个」；「误差写成 $O(\sqrt x)$，就是说误差有 $\sqrt x$ 那么大」。

**术语**：进表大 O 记号 big O notation、渐近相等 asymptotically equal、分部求和 summation by parts、双曲线法 hyperbola method。

**史料**：
- 阿罗的 3003、古德温的 318963：法里数列的史料〔搜〕，两个数定稿时重算过，对。
- 狄利克雷 1849 的 2 − ln 4：https://arxiv.org/pdf/1303.1856 （拉加里亚斯的欧拉常数综述，说出自狄利克雷 1849 那篇）〔搜〕。论文题目和页码：维基「狄利克雷双曲线法」引《普鲁士科学院论文集》49–66 页，另一处写 69–83〔搜〕。
- 沙尔特 1904：https://aliquote.org/post/approximating-pi-probability/ 、https://pballew.blogspot.com/2024/07/it-could-easily-be-shown-probability.html （50 人各 5 对，154 对互素，1904 年 3 月《哲学杂志》）〔二，两处〕。

**注意**：圆里数格点的题（半径 10 有 317 个……）别用：`euclidean-domains` p2 用的就是那张表。

### 3.16 `chebyshev-estimates` 素数有多少：切比雪夫估计（第 13 层，约 110 分钟）

**问题**：1845 年，伯特兰（Joseph Bertrand）研究置换群时要用「n 和 2n 之间总有素数」。他验到三百万，证不出来。七年后切比雪夫（Pafnuty Chebyshev）证出来了，用的只是二项式系数。（「三百万」两处：Chvátal 的讲义、Galvin 的讲义〔搜〕；切比雪夫的年份多数写 1852，Galvin 写 1850，写稿时核。）

**主线**
1. 定义 $\theta(x)=\sum_{p\le x}\ln p$、$\psi(x)=\sum_{n\le x}\Lambda(n)$。$\Lambda$ 和 $\sum_{d\mid n}\Lambda(d)=\ln n$ 只引 `arithmetic-functions#thm-mangoldt-sum`。**证全** $\psi(x)-\theta(x)\ll\sqrt x\ln x$。
2. **证全**：$\theta(x)<x\ln4$。只用 $\prod_{n<p\le2n}p\mid\binom{2n}n<4^n$，对一般的 $x$ 只得 $2x\ln4$。要再加 $\prod_{m+1<p\le2m+1}p\mid\binom{2m+1}m\le4^m$，奇偶各走一步归纳。这里不能放松：`abc-conjecture` 的 $4^n$、`riemann-hypothesis` 的 $\ln4$ 都靠它。白话：素数之积长得不比 $4^x$ 快。
3. **证全**：勒让德公式给 $\binom{2n}n$ 里 p 的次数不超过 $\log_p2n$，推出 $\psi(2n)\ge n\ln4-\ln(2n+1)$。
4. **证全**：$\pi(x)\asymp\frac{x}{\ln x}$（上下界都写出常数）。
5. **证全**：伯特兰公设（埃尔德什 1932 年的证法：$\frac{2n}3<p\le n$ 的素数不整除 $\binom{2n}n$）。拉马努金 1919 年有类似的证明，提一句。
6. 只叙述：切比雪夫自己的常数（他用 $\frac{30^{30}}{\dots}$ 那种组合，得到约 0.921 和 1.106〔记〕，写稿时核）。

**例题**
- 例 1：$\binom{100}{50}$ 的素因数分解，看第 2、3 条怎样起作用；指出 34 到 50 之间的素数（37、41、43、47）一个也不整除它。
- 例 2：伯特兰公设对小 n 的那一截（n < 468 左右）怎样验：给出一串素数 2, 3, 5, 7, 13, 23, 43, 83, 163, 317, 631，每个都不到前一个的两倍。

**题目点子**
- 史 把 1 到 2n 两两配对，每一对的和都是素数，总办得到吗？格林菲尔德父子 1998 年（《整数序列杂志》）证明办得到，用的是伯特兰公设。读者先试 n = 5，再证。只证这一个方向，不写「等价」：原文说的是「本质上等价」，反方向没有证。
- 史 1936 年格尔丰德和施尼雷尔曼、1982 年奈尔（Nair）：$\int_0^1x^n(1-x)^n\dd x$ 的分母整除 $\mathrm{lcm}(1,\dots,2n+1)$，推出 $\mathrm{lcm}(1,\dots,n)\ge2^n$（n ≥ 7）。思考：换成别的整系数多项式能不能逼到素数定理？普里茨克证明这条路最多到 $\psi(x)\ge0.86x$ 左右（两篇说法 0.86441、0.85992，arXiv 1307.5361 等〔搜〕）。这是「答案值得讲」：一条漂亮的路，天生到不了终点。
- $\theta(x)<x\ln4$ 有多松？算 θ(100)、θ(1000)，和 $x\ln 4$、x 比。再问：第 2 条为什么只能给 ln 4，不能更好（$\binom{2n}n$ 本身就有 $4^n$ 那么大）。
- ★ $n\ge2$ 时，$n!$ 会不会是平方数？一句话就能答，想到伯特兰公设就行。再问：$1+\frac12+\cdots+\frac1n$ 会不会是整数？
- 史 **只差三个数。** 1949 年里歇特（Hans-Egon Richert）证明，从 7 起每个数都写得成几个不同的素数之和。例外只有 1、4、6。用伯特兰公设证它，归纳时一次跨多远？（人名、年份〔记〕，写稿时核；例外定稿时算到 2000。）
- 史 拉马努金 1919 年那一页纸的证明，顺手证了更强的：x 足够大时，x/2 和 x 之间至少有 n 个素数。使这件事从 x 起都成立的最小的数，后来叫拉马努金素数：2、11、17、29、41、47、59、67、71、97。读者算出前五个，并说明为什么它们都是素数。

**衔接**：勒让德的常数 1.08366 和切比雪夫「极限若存在必是 1」放进 `mertens-theorems`，那里才有梅滕斯第一定理。

**图**：$\binom{100}{50}$ 的素因数标在数轴上，三段：50 到 100 个个都在，34 到 50 一个也没有。

**误区**：「$n$ 和 $2n$ 之间有素数，所以素数间隙不会很大」（间隙要多大有多大，只是比不过 $p$ 本身）；「上下界差常数倍，等于没说」。

**术语**：进表切比雪夫函数 Chebyshev function、伯特兰公设 Bertrand's postulate、素数计数函数 prime-counting function。

**史料**：
- 伯特兰验到三百万：https://kam.mff.cuni.cz/~chvatal/bertrand.pdf 、https://www.ms.uky.edu/~sohum/ma330/files/manuscripts/bertrand.pdf 〔搜〕；埃尔德什 1932 年的论文出处见维基「伯特兰公设」〔搜〕。
- 格林菲尔德 1998：https://cs.uwaterloo.ca/journals/JIS/green.html 、https://www.cut-the-knot.org/arithmetic/algebra/PrimeSumsInPairs.shtml 〔搜〕。
- 格尔丰德-施尼雷尔曼、奈尔、普里茨克：https://arxiv.org/pdf/1307.5361 〔搜〕。
- 拉马努金素数：前十个是算的；名字和拉马努金 1919 年那篇的关系〔记〕，写稿时核 OEIS A104272。

### 3.17 `mertens-theorems` 梅滕斯定理（第 14 层，约 115 分钟）

**问题**：随便挑一个 100 位的数，它平均有几个不同的素因数？约 5 个（$\ln\ln10^{100}\approx5.4$）。大多数大数的素因数少得出人意料。

**主线**
1. **证全**：$\sum_{p\le x}\frac{\ln p}p=\ln x+O(1)$，用 $\ln\lfloor x\rfloor!=\sum_d\Lambda(d)\lfloor x/d\rfloor$。点明骨架：一个数（$x!$）的**大小**有上界，它被每个素数**整除**的次数有下界，两边一比。串全领域的那句话又来了：不是零的整数，绝对值至少是 1。`no-siegel-zeros` 和 `riemann-hypothesis` 回指这一段（陶哲轩 2026-10-21 的评论正是拿它当热身〔原〕）。锚点 `thm-mertens-first`。
2. **证全**：$\sum_{p\le x}\frac1p=\ln\ln x+M+O(\frac1{\ln x})$，分部求和。M 叫梅滕斯常数（Meissel–Mertens constant），约 0.2615，进表。
3. **证全**：$\prod_{p\le x}(1-\frac1p)=\frac{e^{-\gamma}}{\ln x}(1+o(1))$（梅滕斯 1874）。常数是 $e^{-\gamma}$ 这一步，通行的证法要 $\int_0^\infty e^{-u}\ln u\,\dd u=-\gamma$，全站没有证过。绕开它，半页就够：记 $P(t)=\sum_{p\le e^t}\frac1p$，$H(t)=\sum_{n\le t}\frac1n$，第 2 条给 $P(t)-H(t)\to M-\gamma$。于是 $\sum_pp^{-1-\delta}+\ln(1-e^{-\delta})=\delta\int_0^\infty e^{-\delta t}(P(t)-H(t))\,\dd t\to M-\gamma$（$\delta\to0^+$）。再和 $\ln\zeta(1+\delta)=\ln\frac1\delta+o(1)$ 比，得 $M=\gamma-\sum_p\sum_{k\ge2}\frac1{kp^k}$。这里只要实数 $\sigma>1$ 的欧拉乘积，用「有限个素数的乘积等于一部分 $n$ 的和」夹出来，不必等 `dirichlet-series`。
4. **证全**：图兰 1934 年的方差估计 $\sum_{n\le x}(\omega(n)-\ln\ln x)^2\ll x\ln\ln x$，推出哈代-拉马努金 1917：几乎所有 n 的素因数个数约是 $\ln\ln n$。
5. 只叙述：埃尔德什-卡茨（ω(n) 近似正态分布）。

**例题**
- 例 1：用第 2 条估 $\sum_{p\le10^6}\frac1p$，和实际值比（实际值，写稿时出）。
- 例 2：第 4 条在 $10^7$ 上看一眼。$\ln\ln10^7=2.780$，数出来的方差是 1.158。素因数个数和它差 3 以上的，至多占 12.9%；实际只有 0.75%。界用一行计数推出，不引概率论（切比雪夫不等式不在链上）。定理只有 $\ll$，没有常数，所以这里用数出来的方差。

**题目点子**
- 史 欧拉 1737 年写「素数的倒数和等于 $\ln\ln\infty$」（E72 定理 19〔搜〕）。素数倒数和第一次超过 4 在哪里？2009 年巴赫、克莱夫、索伦森算出 x = 1801241230056600523（《计算数学》78 卷〔搜，两处〕）。读者用第 2 条和 M 预测：$e^{e^{4-M}}\approx1.8012412314\times10^{18}$，前 9 位和真值相同。再问：第 2 条的误差只保证 $O(1/\ln x)$，这么准说明了什么（为后面的零点埋线）。这道最适合当本节的招牌。
- 要让 $\frac{\varphi(n)}n<\frac1{10}$，n 至少要几位？要前 55 个素数（到 257），n 有 104 位。梅滕斯第三定理预测 p 约 274。
- 史 乘法表问题：100×100 的乘法表只有 2906 个不同的数，1000×1000 有 248083 个〔算；和 OEIS A027424、MathWorld 一致〔搜〕〕。比例会不会趋于 0？由第 4 条：两个数之积的素因数约 $2\ln\ln N$ 个，而 $N^2$ 以下的典型数只有约 $\ln\ln N$ 个。埃尔德什 1955 年的论证，福特 2008 年定出准确的阶（只叙述）。
- 史 勒让德 1798/1808 年说 $\pi(x)\approx\frac x{\ln x-1.08366}$。切比雪夫证明：若 $\ln x-\frac x{\pi(x)}$ 有极限，极限必是 1。读者由第 1 条证「若 $\frac{\pi(x)\ln x}x$ 有极限，它是 1」，这是同一个想法的简单版。年份维基写 1849、arXiv 2208.02623 写 1852〔搜〕，写稿时核。
- 史 **圆数很少见。** 哈代说，把街上的出租车牌、火车车厢号拿来分解，「圆」的数（素因数特别多的数）少得出人意料。你的手机号是 11 位数，照第 4 条，它大约有几个不同的素因数？有 8 个以上，算不算稀罕？先猜，再分解。（哈代的话〔记〕，写稿时核。）
- $\frac12+\frac13+\frac15+\frac17+\cdots$ 发散，所以越加越大，要多大有多大。加到某一项，会不会正好是整数？（不会，看最后一项。）

**衔接**：「埃拉托色尼筛按独立概率算会多 12%」也来自第 3 条，留给 `sieve-methods` 第 1 条。

**图**：横轴 $\ln\ln x$，纵轴素数倒数和，点子贴着一条直线。

**误区**：「素数倒数和发散，所以长得快」（到 4 要 19 位数）；「大数的素因数一定多」。

**术语**：进表梅滕斯定理 Mertens' theorems、梅滕斯常数 Meissel–Mertens constant。

**史料**：
- 素数倒数和过 4：https://works.bepress.com/jonathan_sorenson/10 、https://cr.yp.to/conferences/2006-notredame/www.ams.org/amsmtgs/2130_abstracts/1016-11-306.pdf （初步报告写 x = 1801241230056600523）〔搜，两处〕。
- 乘法表：https://mathworld.wolfram.com/MultiplicationTableProblem.html 、https://arxiv.org/abs/1908.04251 （埃尔德什 1955、福特 2008；前几项和 OEIS A027424）〔搜〕。2906、248083 是起草时算的。
- 切比雪夫和 1.08366：https://en.wikipedia.org/wiki/Legendre%27s_constant （写 1849）、https://arxiv.org/pdf/2208.02623 （写 1852）〔搜〕。

### 3.18 `sieve-methods` 筛法与布伦定理（第 15 层，约 110 分钟）

**问题**：1994 年，奈斯利（Thomas Nicely）教授发现新买的奔腾芯片会做错除法：$\frac1{824633702441}$ 从第 8 位有效数字起就错了。英特尔最后回收芯片，花了几亿美元。他当时在把孪生素数的倒数一个个加起来：$\frac13+\frac15+\frac15+\frac17+\cdots$。他算的到底是什么？为什么要除到那么多位，还是没有算完？

**主线**
1. **证全**：埃拉托色尼-勒让德恒等式；误差项有 $2^{\pi(\sqrt x)}$ 项，为什么没法用。先看一个怪数：按「每个素数 $p$ 各自独立地筛掉 $\frac1p$」估计，会比真值多约 12%（$2e^{-\gamma}=1.123$）。
2. **证全**：邦费罗尼不等式（容斥截断在偶数层给上界、奇数层给下界）。
3. **证全**：布伦的纯筛法。要数「$n(n+2)\equiv0\pmod d$ 在一个周期里有几个解」，引 `polynomial-congruences#thm-gluing`：$\#\{p\le x: p+2\text{ 是素数}\}\ll\frac{x(\ln\ln x)^2}{\ln^2x}$。
4. **证全**：孪生素数的倒数和收敛（布伦 1919）。布伦常数进表，约 1.902160583〔奈斯利的页面〔搜〕〕。白话：收敛不说明有限，也不说明无穷。
5. 只叙述：塞尔伯格的 Λ² 筛法（给出更好的常数）；奇偶性障碍（塞尔伯格的例子：λ(n) = ±1 两类数，筛法分不开）。
6. 只叙述：同一个筛法给哥德巴赫表示数 r(n) 的上界，带因子 $\prod_{p\mid n,p>2}\frac{p-1}{p-2}$。

**例题**
- 例 1：算出 $2e^{-\gamma}$，说明独立性错在哪里。
- 例 2：100 万以内只筛到 13。$\frac12\prod_{3\le p\le13}\left(1-\frac2p\right)$ 给出 49450，实际剩 49447，几乎一样准。可是真的孪生素数对只有 8169。为什么不能一路筛到 1000？（第 3 条只有 $\ll$，没有常数，所以不拿它算数。）

**题目点子**
- 史 **加了一千万亿还不够。** 奈斯利把孪生素数算到 $10^{15}$ 以上，为什么还只能「外推」出布伦常数？用哈代-李特尔伍德的猜测，尾巴约是 $\frac{4C_2}{\ln x}$（$C_2\approx0.6601618$），x = 10¹⁶ 时还剩约 0.07。题面写明尾巴那一式是猜测。
- 史 1849 年波利尼亚克（Alphonse de Polignac）猜每个大于 3 的奇数都是素数加 2 的幂。127 就不行（126、123、119、111、95、63 都是合数），欧拉早知道 127 和 959（johndcook、OEIS A006285〔搜〕）。1950 年埃尔德什用覆盖同余造出一整串反例：$\{0\bmod2,0\bmod3,1\bmod4,3\bmod8,7\bmod12,23\bmod24\}$ 盖住全体整数，配上素数 3、7、5、17、13、241，得到 $n\equiv7629217\pmod{11184810}$〔算过：验过覆盖、验过 $2^m-1$ 被对应的素数整除、中国剩余定理解出来就是这个数〕。读者验证覆盖，再解同余。
- 史 哥德巴赫彗星：30030 写成两素数之和有 905 种，邻居 30028、30032 只有 230 来种。为什么？$30030=2\cdot3\cdot5\cdot7\cdot11\cdot13$，因子 $\prod\frac{p-1}{p-2}=3.879$。哈代-李特尔伍德 1923 年的预测给 908，实际 905。题面写明预测式是猜想。
- 史 勒让德 1808 年想证等差数列里有无穷多素数，用了一个断言，相当于说「前 k 个素数都不互素的连续整数，最长 $2p_{k-1}-1$ 个」。k ≤ 8 都对，k = 9（素数到 23）时最长是 39，不是 37〔算过：从 140722742 到 140722780 每个数都被 23 以内的素数整除〕。1859 年迪普雷指出断言不对（arXiv 2609.28253 说这个上限「至少小了 2」、维基「不完整证明列表」〔搜〕）。读者先拿前六个素数练手：给 2、3、5、7、11、13 各选一个余数，盖住连着的 21 个数，由此写出 20570 到 20590 这一段合数。写稿时核勒让德断言的原话（迪克森《数论史》卷一）。
- **三胞胎。** $n,n+2,n+4$ 同时是素数，除了 3、5、7 再也没有。$n,n+2,n+6$ 呢？哪几种花样一定只有有限个？

**图**：1 到 50 的数排成一行，逐个素数划掉，划过两次的颜色更深：看出「减多了要加回来」。

**误区**：「倒数和收敛，所以孪生素数只有有限对」；「筛到 $\sqrt x$ 就准了」；「筛法再精细些，就能证出孪生素数猜想」（奇偶性障碍）。

**术语**：进表筛法 sieve、布伦常数 Brun's constant、孪生素数 twin primes、奇偶性障碍 parity problem。

**史料**：
- 英特尔的花费〔记〕，写稿时核，核不到就不写数。
- 奈斯利和奔腾：https://www.johndcook.com/blog/2011/02/07/twin-prime-conjecture-pentium-bug/ 、https://en.wikipedia.org/wiki/Pentium_FDIV_bug 、奈斯利的页面 https://faculty.lynchburg.edu/~nicely/twins/twins4.html （B₂ = 1.90216 05823 ± 8×10⁻¹⁰）〔搜〕。
- 波利尼亚克、埃尔德什 1950：https://www.johndcook.com/blog/2020/05/04/prime-plus-power-of-2/ 、https://arxiv.org/pdf/0905.3809 、OEIS A188903〔搜〕。7629217 mod 11184810 算过。「欧拉早知道 127、959」只有一处〔搜〕，写稿时再找一处。
- 勒让德的断言和迪普雷 1859：https://arxiv.org/pdf/2609.28253 （「至少小了 2」）、维基「不完整证明列表」〔搜〕。断言原话没查到，写稿时查迪克森《数论史》卷一。

### 3.19 `equidistribution` 一致分布与指数和（第 16 层，约 100 分钟）

**问题**：2 的乘方，首位数字是 7 的多，还是 8 的多？（到 $2^{100000}$，7 有 5797 次，8 有 5116 次。）`probability.functions-of-random-variables` p8 在「小数部分均匀」的**假设**下算出了首位数字的分布，这里证明 $\lg2^n$ 的小数部分真的均匀。

**主线**
1. 定义一致分布（进表）。
2. **证全**：外尔判别法（用连续的分段线性函数逼近区间的示性函数，再用 `fourier-convergence#thm-fourier-uniform`）。
3. **证全**：α 无理时 nα 一致分布（博尔、谢尔宾斯基、外尔 1909–1910，维基〔二〕）。
4. **证全**：首位数字的分布 $\lg(1+\frac1d)$（回指概率论 p8，只说「那一题的假设在这里成立」）。
5. **证全**：范德科普特差分，推出 $n^2\alpha$ 一致分布（外尔 1916）。
6. 只叙述：三距离定理（施泰因豪斯的猜想，索什、苏拉尼、希维尔奇科夫斯基 1957–1958 各自证出，年份各处不一〔搜〕）；多项式只要一个系数无理就一致分布。

**例题**
- 例 1：开头的问题。
- 例 2：$\sqrt2 n^2$ 的外尔和，在 N = 1000 时数值看一眼。

**题目点子**
- 史 盖尔范德的问题：把 $2^n,3^n,\dots,9^n$ 的首位数字排成一行，n = 1 时是 23456789。以后还会再出现吗？（不会。艾辛、拉德克利夫、托普 2015 年《美国数学月刊》〔搜〕；算到 n = 20 万没出现。）只看 2 和 5 就够：把 $2^n$、$5^n$ 各缩到 1 到 10 之间，$n\ge1$ 时两个数的积是 10。首位是 2 和 5，只能正好是 2 和 5，于是 $n=1$。（别说成「2、4、8 三个条件矛盾」：$n=11$ 时 2048、4194304、8589934592 的首位正是 2、4、8。）
- 史 **只有三种距离。** 施泰因豪斯问过一件事，1950 年代后期三个人各自证出。把 $k\cdot\frac{1+\sqrt5}2$ 的小数部分，前 10 个点放在圆周上，相邻间距有几种长度？（3 种，最长的等于另两种之和。）再换 √2 试。
- 2 的乘方的首位数字是 1 的占 30.1%，末位数字是 6 的占几成？（恰好 1/4，末位按周期 2, 4, 8, 6 走。）为什么一头要用无理数、另一头不用？
- 证明：$n^2\alpha$ 的结论推出 $\sqrt2n^2$ 的小数部分落在 $[0,\frac1{10})$ 的比例趋于 $\frac1{10}$。
- 史 ★ **坏了十几年的随机数。** 1960 年代起 IBM 的计算机用 RANDU：每次乘 65539，除以 $2^{31}$ 取余。一个一个看很均匀。三个一组当坐标画成点，全落在 15 个平面上。验证 $x_{k+2}\equiv6x_{k+1}-9x_k$，说明为什么。「每个数都均匀」和「合起来均匀」差在哪里？
- $\left(\frac{1+\sqrt5}2\right)^n$ 的小数部分一致分布吗？先算 $n=10$、20、30 看一眼。（不。它越来越靠近 0 和 1。）

**避让**：KAM 和黄金比在 `hamiltonian-chaos` p5 用过「nα 稠密」，三种距离那道问的是间距，不重；写稿时再看一遍。

**图**：两个圆周：$k\sqrt2$ 的点铺得匀，$2^k\cdot\frac17$ 的点只落在三处。

**误区**：「稠密就是一致分布」；「看着乱就是均匀」；「首位数字该各占九分之一」。

**术语**：进表一致分布 equidistribution、外尔和 Weyl sum、三距离定理 three-gap theorem。

**史料**：
- RANDU 的 15 个平面〔搜〕；递推式算过。
- 盖尔范德的问题：https://mathworld.wolfram.com/GelfandsQuestion.html 、https://www.johndcook.com/blog/2013/06/19/gelfands-question/ （艾辛、拉德克利夫、托普 2015 定理 1：答案是否）〔搜〕。
- 三距离：https://en.wikipedia.org/wiki/Three-gap_theorem 〔搜，年份三种说法〕。

### 段六　等差数列和西格尔零点

### 3.20 `dirichlet-characters` 狄利克雷特征标（第 17 层，约 115 分钟）

**问题**：欧拉 1738 年给斯特林的信里写：$\frac\pi4=\frac34\cdot\frac54\cdot\frac78\cdot\frac{11}{12}\cdot\frac{13}{12}\cdots$，分子是奇素数，分母是离它最近的 4 的倍数（cut-the-knot 引那封信〔二〕）。乘到两千万以内的素数，得 0.785410，π/4 是 0.785398。为什么是「最近的 4 的倍数」？

**主线**
1. 定义（进表）：狄利克雷特征标、主特征标、本原特征标、导子。避开模 10（`schur-lemma` p4 用过）。
2. **证全**：模 q 恰有 φ(q) 个特征标（由 `finite-abelian-groups#thm-finite-abelian`）。
3. **证全**：两条正交关系；用它挑出剩余类 $\frac1{\varphi(q)}\sum_\chi\bar\chi(a)\chi(n)$。
4. **证全**：特征标的部分和 $|\sum_{n\le x}\chi(n)|\le q$（非主）。
5. **证全**：模 $p$ 唯一的非主实特征标是勒让德符号。
6. `thm-real-primitive`：实的本原特征标恰是克罗内克符号 $\left(\frac D\cdot\right)$，$D$ 是基本判别式。**证全**，十来行：（一）由 `direct-products` 拆成素数幂的特征标之积，每个因子都是实的、本原的；（二）$p$ 是奇数时，除以 $p$ 余 1 的那些类组成奇数阶的群，个个是平方，所以实特征标只看模 $p$，只能是勒让德符号；（三）$p=2$、$k\ge3$ 时，$x^2\equiv1\pmod{2^k}$ 恰有 4 个解（$x\pm1$ 里有一个只含一个 2，就地两行），平方恰好填满除以 8 余 1 的类，所以只看模 8，本原的只有模 4 一个、模 8 两个；（四）用雅可比符号的互反律合成一个。西格尔零点的主定理靠这一条，证了它，那边就没有「只引不证」的了。
7. 开头的乘积：识别出 $\chi_4$，指出欧拉的「证明」在条件收敛的乘积上换了序。这个乘积确实等于 π/4，要到 `primes-in-progressions` 之后才知道（只叙述）。

**例题**
- 例 1：模 8 的四个特征标，挑出「除以 8 余 3」的数。
- 例 2：模 15 的特征标，哪些是本原的、导子是几。

**题目点子**
- 哪些模 q 的特征标全是实的？恰是 1, 2, 3, 4, 6, 8, 12, 24。都是 24 的因数。为什么偏偏是 24？（舒尔、默蒂那一问归 `quadratic-reciprocity`。）
- 史 开头的乘积：欧拉的推理哪一步不严格？给出他的推理，让读者找。
- 纯证明：周期为 q、完全积性、在和 q 不互素处取 0 的函数，都是模 q 的特征标。
- ★ **墨水盖住的表。** 模 13 的一张特征标值表，只看得清 $\chi(2)=\mathrm i$。补全其余的格。再问：看得清的若是 $\chi(3)$ 那一格，还补得全吗？（补不全，3 的幂只走三步就回来。）和 `schur-lemma` p4 错开。
- 史 高斯和 $G=\sum_a\left(\frac ap\right)e^{2\pi ia/p}$（不用 $\tau$，那是因数个数）：高斯早就知道 $G^2=\pm p$，可是 $G$ 本身的正负号让他算了好几年，1805 年给奥伯斯的信里说「像闪电一样」突然解开（〔记〕，写稿时核）。读者算 p = 5、13（得 $+\sqrt p$）、p = 7、11（得 $+i\sqrt p$），再证 $|G|^2=p$（用正交关系，三行）。符号本身只叙述。「像闪电一样」的原话没有核到，核不到就不加引号。
- 史 ★ **牛顿的回信。** 莱布尼茨得意地告诉牛顿：$1-\frac13+\frac15-\frac17+\cdots=\frac\pi4$。1676 年牛顿回信给了另一个：$1+\frac13-\frac15-\frac17+\frac19+\frac1{11}-\cdots=\frac\pi{2\sqrt2}$。这两串正负号各是哪个模的哪个特征标？是不是本原的，对应哪个判别式？按同样的样子，模 3 的那一个该是哪一串？（史实〔记〕，写稿时核；和算过。）

**避让**：「−1、2、−2 里总有一个是模 p 的平方」在 `irreducibility` p5 用过。模 10 的四个特征标在 `schur-lemma` p4 用过。

**图**：模 5 的四个特征标，各画成四个箭头；把四张叠起来，只有一个余数留得下。

**误区**：「特征标就是特征」（环的特征是另一回事）；「实特征标就是勒让德符号」（模数是合数时还有别的）；「模 $q$ 的特征标都是本原的」。

**术语**：进表狄利克雷特征标 Dirichlet character、主特征标 principal character、本原特征标 primitive character、导子 conductor。只加锚点：高斯和 Gauss sum。

**史料**：
- 欧拉的 π/4 乘积：https://www.cut-the-knot.org/proofs/AfterEulerProduct.shtml （1738 年给斯特林的信，「分母是离它最近的 4 的倍数」）〔搜〕。
- 舒尔、默蒂的来源归 `quadratic-reciprocity`。

### 3.21 `primes-in-progressions` 等差数列里的素数（第 18 层，约 120 分钟）

**问题**：1853 年切比雪夫给富斯的信：除以 4 余 3 的素数好像总比余 1 的多。数到一万，余 3 的 619 个，余 1 的 609 个。它们最后是不是各占一半？（领先的事留给题目。）

**主线**（全初等，阿波斯托尔第 7 章的路，不用复分析）
1. 定义 $L(1,\chi)=\sum\frac{\chi(n)}n$（非主，由狄利克雷判别法收敛），和 $L'(1,\chi)$ 这个常数。
2. **证全**：$\sum_{n\le x}\frac{\chi(n)\Lambda(n)}n\cdot L(1,\chi)=O(1)$。所以 $L(1,\chi)\ne0$ 时左边的和有界。
3. **证全**：复特征标 $L(1,\chi)\ne0$。若有 N 个非主特征标的 L(1,χ) = 0，对全部特征标求和得 $\sum_{p\le x,p\equiv1}\frac{\ln p}p=\frac{1-N}{\varphi(q)}\ln x+O(1)$，左边非负，所以 N ≤ 1；χ 和 $\bar\chi$ 同时为零，所以那一个只能是实的。
4. **证全**：实特征标 $L(1,\chi)\ne0$。双曲线法：$a=1*\chi\ge0$，$a(m^2)\ge1$，$\sum_{n\le t}\frac{a(n)}{\sqrt n}=2\sqrt t\,L(1,\chi)+O_q(1)$，左边不小于 $\sum_{m\le\sqrt t}\frac1m\to\infty$，所以 $L(1,\chi)\ne0$。`siegel-zeros` 的小 $q$ 靠这一条。
5. **证全**：狄利克雷素数定理（锚点 `thm-dirichlet-primes`）：$\sum_{p\le x,p\equiv a}\frac{\ln p}p=\frac{\ln x}{\varphi(q)}+O_q(1)$。
6. 只叙述：素数在每一类里各占 $\frac1{\varphi(q)}$（要等素数定理那一套）；西格尔-瓦尔菲施；林尼克定理（最小的素数不超过 $q^L$）。

**例题**
- 例 1：q = 4 把整个证明走一遍（只有一个非主特征标，第 3 步不用）。
- 例 2：q = 5，复特征标那一步具体是什么。

**题目点子**
- 史 切比雪夫偏差：余 1 的第一次领先在 26861（利奇 1957 年；维基「切比雪夫偏差」〔二〕），而且只领先一下，下一次要到 616841〔算过：两处都是 1 个之差〕。模 3 的那一场更极端：余 1 第一次领先在 608981813029（贝斯、哈德森 1978，《计算数学》〔搜〕）。思考：为什么偏向余 3（平方数全都余 1）。鲁宾斯坦和萨尔纳克 1994 年算出「余 3 领先占 99.59%」。这是按 $\frac{\dd x}x$ 来量的，也就是每翻一倍算一样重；平常的占比没有极限。他们假定了两件事：广义黎曼猜想照 3.0 的句式写，零点的线性无关仍是猜想。
- 史 1775 年欧拉（E596）算 $\frac13-\frac15+\frac17+\frac1{11}-\frac1{13}-\dots\approx0.3349816$（太平洋大学欧拉档案、arXiv 0708.2564 的英译〔搜〕）。直接加到两千万只到 0.33497。他凭什么算到第七位？用 $\sum_p\frac{\chi(p)}p=\sum_k\frac{\mu(k)}k\ln L(k,\chi^k)$，真值是 0.33498133：欧拉第七位差了 3。
- 首项大于 k 的 k 项素数等差数列，公差必须被不超过 k 的所有素数整除。为什么？例：7, 37, 67, 97, 127, 157（公差 30）。
- 史 ★ **五千美元。** 埃尔德什猜：一列正整数，倒数和发散，就含有任意长的等差数列。他悬赏五千美元。2004 年格林和陶哲轩只对素数证了这件事，已经是大成果。2026 年 10 月 OpenAI 公布了整条猜想的机器证明，几家核过。你手里有 `mertens-theorems` 的一条结论，把最后一步接上：格林-陶定理成了它的一句推论。
- 纯证明：狄利克雷素数定理推出 $\sum_{p\equiv a}\frac1p$ 发散。
- 史 切比雪夫在同一封信（1853）里还断言：$\sum_{p\text{ 奇}}(-1)^{\frac{p-1}2}e^{-px}$ 在 $x\to0^+$ 时趋于 −∞，也就是加了权以后余 3 的「赢」。1917、1918 年哈代-李特尔伍德和朗道证明：这句话**等价于** $L(s,\chi_4)$ 的零点都在临界线上（arXiv 2411.07436、1802.00089 的引言〔搜〕；年份两处 1917、1918）。思考题：先数值算 x = 0.01、0.001 时这个和（会看到它往负的走），再照 3.0 的句式写结论：切比雪夫 1853 年这句话现在也当定理用。★ 本节最好的一道。

**篇幅风险**：中。第 3、4 步都写在讲解里。超过 130 就先报写代码的会话，不把第 3 步挪进题目。

**图**：余 1、余 3 两条计数曲线之差，到 27000，标出 26861 那一下。

**误区**：「两类素数各占一半，所以谁也不会一直领先」；「$L(1,\chi)\ne0$ 算几项就看得出」（要的是对一切 $\chi$）。

**术语**：进表狄利克雷素数定理 Dirichlet's theorem on arithmetic progressions（「狄利克雷定理」已归傅里叶级数）、狄利克雷 $L$ 函数 Dirichlet L-function、切比雪夫偏差 Chebyshev's bias。

**史料**：
- 埃尔德什的倒数和问题：Lean 证的就是原来的问题；论文里更强的界没有形式化。见来源登记。
- 切比雪夫偏差：https://en.wikipedia.org/wiki/Chebyshev%27s_bias （1853 年给富斯的信；利奇 1957 年 26861）、https://www.ams.org/mcom/1978-32-142/S0025-5718-1978-0476616-X/ （贝斯、哈德森 608981813029）〔搜〕。616841 是起草时算的（摘要里写 616,481，疑是转述时写错，以算的为准）。
- 切比雪夫 1853 的断言等价于 $L(s,\chi_4)$ 的广义黎曼猜想：https://arxiv.org/html/2411.07436v2 、https://ar5iv.arxiv.org/html/1802.00089 （哈代-李特尔伍德 1917《数学学报》41 卷，朗道 1918《数学杂志》）〔搜〕。「所以现在是定理」是按 3.0 的推理，没查到有人公开写过。
- 欧拉 1775（E596）：https://scholarlycommons.pacific.edu/euler-works/596/ 、https://arxiv.org/pdf/0708.2564 （第 27 节「几乎恰好 0.3349816」）〔搜〕。

### 3.22 `bounded-prime-gaps` 素数小间隙：从张益唐到梅纳德（第 19 层，约 115 分钟）

**问题**：n, n+2, n+6, n+8, n+12 能不能无穷多次同时都是素数？换成 n, n+2, n+4 呢？（后者每次总有一个被 3 整除，只有 3, 5, 7 一组。）

**主线**
1. 定义可容许组（进表），**证全**几条简单事实（检验只要看不超过 k 的素数）。
2. 只叙述：哈代-李特尔伍德的 k 元组猜想（带奇异级数）。
3. **证全**：GPY 的出发点：权 $w_n\ge0$。若对任意大的 $N$，$\sum_{N\le n<2N}w_n(\sum_i\mathbf 1_{\text{素}}(n+h_i)-\rho)>0$，则有无穷多个 $n$，平移里至少有 $\lfloor\rho\rfloor+1$ 个素数。
4. 只叙述：分布水平 θ、邦别里-维诺格拉多夫（θ = 1/2）、埃利奥特-哈伯斯塔姆（θ 接近 1）；GPY 2005 要 θ > 1/2；张益唐 2013 对光滑模数做到 1/2 + 1/584（只叙述）。
5. 叙述梅纳德 2013 的多维权和 $M_k$ 的归约（$M_k>\frac{2m}\theta$ 推出至少 m+1 个素数），**证全**：先证单纯形上的积分公式 $\int_{\Delta_k}\prod t_i^{e_i}=\frac{\prod e_i!}{(k+\sum e_i)!}$，对 $k$ 归纳，每步一次分部积分，五行。再对他给的 k = 5 的多项式 F 算出 $M_5\ge\frac{1417255}{708216}\approx2.0012>2$〔算过：按记得的 $F=(1-P_1)P_2+\frac7{10}(1-P_1)^2+\frac1{14}P_2-\frac3{14}(1-P_1)$ 精确算出这个分数；搜到的摘要确认「命题 4.3：$M_5>2$」〔搜〕，F 本身写稿时核 arXiv 1311.4600〕。于是在埃利奥特-哈伯斯塔姆下间隙不超过 12（用 {0, 2, 6, 8, 12}）。
6. 只叙述：无条件的 600（梅纳德）、246（Polymath8b，2014）。
7. 三级标题「截至 2026 年 12 月」：246 是 2014 年以来核过的纪录；之后有人公布过更小的数，都还没有独立核过，**不写是几**；孪生素数猜想仍未证明。

**例题**
- 例 1：开头的两个组，判断可容许，并写出模 3 的证明。
- 例 2：k = 2 时取最简单的 F（比如 $F=1-t_1-t_2$），用二重积分算出那个比值，看它离 2 有多远。（$M_2$ 的最优值没有核，例题只算这一个 F。）

**题目点子**
- 史 ★ **两个猜想不能都对。** 1974 年亨斯利和理查兹证明，有些可容许组比从 1 起的那一段素数还密。后来有人用计算机找出一个：长 3159 的区间里排得下 447 个数，而 π(3159) = 446。所以 k 元组猜想和「$\pi(x+y)\le\pi(x)+\pi(y)$」不能都对（MathWorld、维基「第二哈代-李特尔伍德猜想」〔搜〕）。读者推出矛盾在哪里。
- 最短的可容许组：k = 2 到 7 的直径是 2、6、8、12、16、20。k = 6 时找出 {0, 4, 6, 10, 12, 16}，并证明直径 14 办不到。
- 史 ★ **懒得挑。** 张益唐要 $k_0=3.5\times10^6$ 个数的可容许组，他取了 $k_0$ 个大于 $k_0$ 的素数：$\pi(7\times10^7)-\pi(3.5\times10^6)=3867914>3.5\times10^6$，所以直径不到七千万。第二天特鲁吉安（Tim Trudgian）只是取紧挨着 $k_0$ 的那些素数，得到 59874594（= 63374611 − 3500017；arXiv 1305.6369 标题就叫「穷人的改进」〔搜〕）。读者证「大于 $k_0$ 的素数组成的组都可容许」并算出这个数。题目只问「换一组数就从七千万降到不足六千万，说明七千万是什么性质的数」。七千万本身在 `limsup-liminf` p2 用过，那里问的是下极限的意思，这里回指一句。
- 史 2003 年 3 月戈德斯顿和耶尔德勒姆宣布素数间隙的结果，4 月格兰维尔和桑达拉拉詹发现一项估错了；2005 年和平茨一起重新证出（Plus 杂志〔二〕）。思考：他们的论证缺的「θ 比 1/2 多一点」到底差在哪里（用讲解第 4 条回答）。
- **删出一组来。** 从 0 到 162，对 2, 3, 5, …, 31 依次删去余数 1, 1, 4, 3, 5, 1, 7, 9, 11, 5, 13。剩下恰好 36 个数。说明它可容许，再说明「162」这种数是怎样冒出来的。
- 思考 **为什么走不到 2。** 就算 θ 可以取到 1，$k=2$ 时 $M_2\le2\ln2\approx1.39$，不到 2。这说明这条路和孪生素数猜想差着什么？（上界〔记〕，写稿时核。）

**避让**：开头和讲解提到张益唐时只写一句历史，链到 `limsup-liminf` p2，不重算它的选项。

**图**：数轴上滑动的五齿梳子，齿距 0、2、6、8、12，停在某处时有两根齿正好落在素数上。

**误区**：「七千万是能做到的最好」；「有界的间隙无穷多次出现，所以素数越来越密」；「可容许就一定同时是素数无穷多次」（那是猜想）。

**术语**：进表可容许组 admissible tuple、素数间隙 prime gap。只加锚点：分布水平。

**史料**：
- 3159 和 447 见于 2005 年前后的计算数据，谁先找到没有查实，两件事分开写。
- 亨斯利-理查兹：https://mathworld.wolfram.com/Hardy-LittlewoodConjectures.html 、https://en.wikipedia.org/wiki/Second_Hardy%E2%80%93Littlewood_conjecture 〔搜〕；π(3159) = 446 算过。
- 张益唐和特鲁吉安：https://arxiv.org/pdf/1305.6369 、Polymath 维基 https://michaelnielsen.org/polymath/index.php?oldid=8900 （63 374 611 − 3 500 017 = 59 874 594）〔搜〕；算的一致。
- GPY 2003 的错：https://plus.maths.org/content/mind-gap 等〔二〕。
- 梅纳德的 M₅：https://arxiv.org/abs/1311.4600 （摘要页；「命题 4.3：M₅ > 2」见牛津的转引〔搜〕）。F 的具体式子是记得的，算出来的分数和记得的一样，写稿时核原文。

### 3.23 `stepanov-method` 有限域上的黎曼猜想（第 13 层，约 100 分钟）

**问题**：高斯日记的最后一条，1814 年 7 月 9 日：a+bi 是高斯素数、a−1+bi 被 2+2i 整除时，$1\equiv x^2+y^2+x^2y^2\pmod{a+bi}$ 的解（连无穷远的四个点）恰有 $(a-1)^2+b^2$ 个（维基「高斯日记」、奥尔特的文章〔二，两处〕）。p = 13、17、29、37、41、53、61 起草时都数过，全对。点数为什么总在 p 附近？

**主线**
1. 例子先行：$y^2=x^3-x$ 模 p 的点数。p ≡ 3 (mod 4) 时恰好 p 个；p ≡ 1 时是 7、7、15、39、39、31（p = 5、13、17、29、37、41）。总在 $p\pm2\sqrt p$ 里。
2. 定义：点数，「误差」$N-p$。只叙述哈塞 1933 年前后证的 $|N-p|\le2\sqrt p$（椭圆曲线；年份写稿时核），韦伊 1948 年发表的一般曲线（1940 年在鲁昂的监狱里写出纲要〔二：维基、Hindry 在 Numdam 的文章〕）。
3. **证全**：重数。$F$ 是任何一个特征 $p$ 的域（下一节要在 $\ell^2$ 个元素的域上用，别只写 $\Z_p$），$r\le p$。形式导数就地讲，十行。$F[x]$ 里的 f 和它的前 $r-1$ 阶形式导数在 α 都为 0，推出 $(x-\alpha)^r\mid f$。反例：r > p 时不行（$(x-\alpha)^p$ 的所有导数都是 0）。这一条 `no-siegel-zeros#thm-interpolation-nonzero` 要用，锚点 `thm-multiplicity-derivatives`。
4. **证全**：辅助多项式的存在（未知数比方程多，齐次线性方程组有非零解）。补一句：消元只用四则运算，在任何域上都成立；`solution-sets` 只对实数说过。
5. **证全**：斯捷潘诺夫定理（锚点 `thm-stepanov`）：f 的次数 m，f 不是常数乘平方，p 足够大（$p>Cm^2$），则 $\bigl|\#\{x\in\Z_p:f(x)\text{ 是非零平方}\}-\frac p2\bigr|\le C'm\sqrt p$，于是 $|N-p|\le2C'm\sqrt p+m$。关键一步：把线性关系化成 $r^2f\equiv f(0)s^2\pmod{x^p}$，两边次数都小于 $p$，所以真的相等，和条件矛盾。$C'$ 取宽松的 2，写稿时推满。底本：汉森（Brandon Hanson）在宾州州立大学的讲义 *Stepanov's method for hyperelliptic curves*、罗格斯大学有限域课的讲义〔搜〕。核稿照这条路把证明重推过一遍，成立；又抽样算过，$m\le10$、$p<4\times10^5$ 时 $C'=1$ 就够（只是抽样，不是证明）。
6. 证明的骨架写成三句白话：造一个多项式，在要数的每个点都有 K 阶零点；它的次数不太高；点数 × K ≤ 次数。点明「重数」是关键：只有一阶零点，就只能证 N ≤ 次数，没有用。
7. 只叙述：为什么叫黎曼猜想。曲线的 ζ 函数是有理函数，「点数误差不超过 $2g\sqrt{q}$ 对所有扩域」等价于它的零点都在 $|T|=q^{-1/2}$ 上。邦别里 1973 年把斯捷潘诺夫方法推到一般曲线。
8. 一段话：这一招在 2026 年被搬到整数上两次。没有西格尔零点的证明里，「惰性素数处 $\alpha^q\equiv\bar\alpha$」顶替了「$x^p=x$」（佩斯卡多 v3 的题目就叫「斯捷潘诺夫型非零引理」〔原〕）；阿尔珀格自述黎曼猜想的证明从这个类比出发（写「据作者自述」）。

**例题**
- 例 1：第 1 条的 $y^2=x^3-x$，p = 13，逐个数。
- 例 2：第 5 条对 f = x³ − x、p 很大时，辅助多项式的次数和零点重数各取多大，界是怎样出来的。

**题目点子**
- 史 高斯最后一条日记：p = 13 时 a + bi 取哪个（3 + 2i），数出解的个数 8；再对 p = 29 做一次。这是开头的问题，题目要换成「验另一个 p，并说明为什么无穷远处恰好添 4 个点」，不重复讲解。
- 史 哈塞的界取得到吗？模 101，所有 $y^2=x^3+ax+b$（非奇异）的仿射点数，最少 81、最多 121，$101\pm2\sqrt{101}=101\pm20.1$。所以界两头都碰到了。
- 知道了模 5 的点数，就算得出模 25 的：$y^2=x^3-x$ 在 $\mathbb F_5$ 上（连无穷远）8 个点，在 $\mathbb F_{25}$ 上 32 个。用 $N_1=p+1-(\alpha+\beta)$、$\alpha\beta=p$ 推 $N_2=p^2+1-(\alpha^2+\beta^2)$。题面要交代 $\mathbb F_{25}=\mathbb F_5(\sqrt2)$，不用有限域那一节（它还是大纲）。
- 第 3 条的反例：$x^p-x$ 在 $\Z_p$ 里每一点都为 0，导数却处处是 −1。它在每一点只有一阶零点。问：要数「f(x) 是平方」的点，为什么非得造高阶零点不可。
- 史 阿廷 1921 年前后的博士论文算了几十条 $y^2=f(x)$ 的 ζ 函数，发现它们的零点都落在一个圆上，于是猜了有限域上的黎曼猜想（〔记〕，年份、条数写稿时核）。读者给一条亏格 1 的曲线，由 $N_1$ 写出 ζ 函数的分子 $1-aT+pT^2$，验证两个根的模都是 $p^{-1/2}$，等价于 $|a|\le2\sqrt p$。
- **恰好 $p$ 个。** $y^2=x^3+1$ 模 5、11、17、23 都恰好 $p$ 个点，模 7、13 却不是。素数除以几余几决定了这件事？为什么？

**边界**
- `finite-fields` 已写完，但在第 19 层，不挂它。这一节只用 $\Z_p$ 和第 3 条里的 $\mathbb F_5(\sqrt2)$，后者当场造（$\Z_p[t]/(t^2-d)$ 是域，用范数证可逆，两行）。

**图**：模 $p$ 的点数减 $p$，画成 $p$ 的函数，夹在 $\pm2\sqrt p$ 两条曲线里。

**误区**：「导数全是 0，就是常数」（$x^p$）；「有 $r$ 阶零点只要看前 $r-1$ 阶导数」（$r>p$ 时不行）；「它和 $\zeta$ 函数的那个黎曼猜想是同一句」。

**术语**：进表重数 multiplicity、斯捷潘诺夫方法 Stepanov's method。只加锚点：形式导数。

**史料**：
- 高斯最后一条日记：https://en.wikipedia.org/wiki/Gauss%27s_diary 、奥尔特 https://webspace.science.uu.nl/~oort0109/EigArt-LE.pdf （他写 7 月 7 日，多数写 9 日）〔搜〕。七个素数起草时都数过。
- 韦伊 1940 在鲁昂：https://numdam.org/articles/10.5802/xups.2012-02/ （Hindry）、https://en.wikipedia.org/wiki/Andr%C3%A9_Weil 〔搜〕；斯捷潘诺夫 1969、邦别里 1973：https://kskedlaya.org/weil-cohom/chapter-5.html 〔搜〕；底本：https://personal.science.psu.edu/rcv4/stepanovs-method-hyperelliptic.pdf 、https://sites.math.rutgers.edu/~sk1233/courses/finitefields-F13/weil.pdf 〔搜，正文没读，写稿前读〕。

### 3.24 `siegel-zeros` 朗道-西格尔零点（第 19 层，约 110 分钟）

**问题**：$-163$ 对 2、3、5、7、11、13、17、19、23、29、31、37 都不是平方，连着 12 个素数，到 41 才破。能连更久吗？$D$ 取得大，自然连得久，随便就造得出来。要问的是和 $D$ 的大小比：能不能有一个 $D$，让不超过 $|D|^{10}$ 的素数几乎个个都不行？假如能，就有一个零点贴在 1 旁边。将近一百年里没有人排得掉它。

**主线**（底本是郭振宇 arXiv:2610.30476 的全初等路线，三份查证各自重推过，没有断的地方）
1. `def-siegel-zero`：$\chi$ 是模 $q$ 的实本原特征标，非主。$L(\sigma,\chi)$ 在 $(0,1)$ 里的实零点 $\beta$ 离 1 小于 $\frac c{\ln q}$，就叫西格尔零点。`def-inert-split`：$\chi(p)=-1$ 的素数叫惰性，$\chi(p)=1$ 的叫分裂。这里 $L(\sigma,\chi)$ 只取实数 $\sigma>0$，由级数定义，不用复分析。
2. 只叙述：经典的结果说，靠近 1 的零点至多一个，而且只会来自实特征标（朗道、佩奇）。
3. 只叙述：西格尔 1935 年证明 $L(1,\chi)>c(\varepsilon)q^{-\varepsilon}$，可是 $c(\varepsilon)$ 算不出来。讲清骨架：假如有一个特征标的零点贴着 1，就拿它压住别的；假如没有，另有论证。不知道是哪一种，就算不出数。
4. `thm-paired-tails` 成对的尾巴。记 $\varepsilon=1-\beta$，$a=1*\chi\ge0$，$H_\beta(t)=\sum_{n\le t}\frac{a(n)}{n^\beta}$。$L(\beta,\chi)=0$、$\beta\ge\frac12$ 时
   $$H_\beta(t)=\frac{L(1,\chi)}\varepsilon t^\varepsilon+E(t),\qquad|E(t)|\le\Bigl(q+1+\tfrac12\ln t\Bigr)t^{\frac12-\beta}.$$
   双曲线法。要点：两条尾巴各自估都带 $\frac1\varepsilon$，合起来就抵消了。证全。
5. `thm-split-primes-rare` 比较。$q\le y\le x$，$\varepsilon\ln(xy)\le1$，$J=\sum_{y<p\le x}\frac{a(p)\ln p}p$。则 $J\le\varepsilon\kappa(1+B(y))+|R|$，$\kappa=\ln x\ln y+\frac12\ln^2x$，$B(t)=(q+1+\frac12\ln t)t^{-1/2}$，$|R|$ 由 $B(y)$、$B(xy)$ 压住。读法：零点贴着 1，$(y,x]$ 里就几乎没有分裂素数。证全。
6. `thm-inert-half`（定理 A，下一节证）：$d$ 是无平方因子的整数，$d\ne0,1$，$x\ge3$，则
   $$\sum_{p\le x,\ \chi(p)\ne1}\frac{\ln p}p\le\frac12\ln x+\frac14\ln|d|+\ln\ln x+C.$$
   惰性的和整除 $d$ 的一起算。读法：不分裂的素数至多占一半，而且对所有 $d$ 一致。
7. `thm-siegel-large-q`：由第 5、6 条，$q$ 够大时 $(1-\beta)\ln q>\frac1{40}$。取 $y=q^3$、$x=q^{10}$：下界给 $J\ge3.5\ln q-O(\ln\ln q)$，上界给 $J\le2\ln q+o(1)$，矛盾。证全。
8. `thm-no-siegel-zeros`：存在 $c>0$，对一切 $q\ge3$、一切实本原非主特征标都成立。小的 $q$ 只有有限个特征标，每个 $L(1,\chi)\ne0$（`primes-in-progressions` 证过），连续性给出一段没有零点的区间，取最小的。最后一块在下一节。
9. 「存在 $c$」和「$c$ 算得出来」不是一回事，回指 `machine-checked-proofs` 第 8 条。

**例题**：例 1 核第 4 条，用一般形式：不假设 $L(\beta,\chi)=0$ 时，主项要多一份 $L(\beta,\chi)\bigl(\sum_{k\le\sqrt t}k^{-\beta}-\frac{t^{\varepsilon/2}}\varepsilon\bigr)$。取 $D=-163$、$\beta=0.9$、$t=10^5$，补上以后差只剩 0.0002；不补，差是 1.82，超过界 1.70。看清「$L(\beta,\chi)=0$」用在哪里。例 2 第 7 条的几行算术，写清 $13\delta<1$ 和 $80\delta\ln q\le2\ln q$ 从哪来。

**图**：两条折线：$-163$ 的惰性素数之和 $\sum\frac{\ln p}p$，和定理 A 允许的上界；在 41 处开始离开。

**题目点子**
- 史 ★ **对也行，错也行。** 赫克：没有西格尔零点，类数就随 $|D|$ 趋于无穷。海尔布龙 1934 年：有，类数也趋于无穷。所以高斯猜对了。这算证明吗？为什么这样证出来的「趋于无穷」，说不出从哪里起？（类数是什么，题面一句话交代，链 `binary-quadratic-forms`。）
- 史 ★ **费克特的希望。** $\sum_{0<n<p}\left(\frac np\right)t^n$ 在 $(0,1)$ 里总是正的，就没有西格尔零点。费克特希望素数够大时总是这样，波利亚不久就否定了。1000 以内有 23 个素数不行，头三个是 43、67、163。为什么偏偏又是它们？（年份 1912 年前后〔搜〕；23 个定稿时重算过。）
- 史 **2022 次方。** 2022 年张益唐公布一份稿子，说 $L(1,\chi)$ 大于 $\frac c{(\ln q)^{2022}}$，论证当时被认为不完整。拿 $q=10^{100}$ 比三条界：西格尔的、他的、现在的。谁算得出数，谁最强？（指数〔记〕，写稿时核原文。）
- ★ **只留一条尾巴。** 取 $\beta=0.999$，第 4 条里两条尾巴各自估会多出 1000 倍。算一算，合起来以后那 1000 倍去哪了。
- **好运气能有多久。** $-163$ 在 37 处的和是 2.510，定理 A 取 $C=0$ 允许 4.363。由定理 A 推出：一个 $D$ 的素数从头起全是惰性的，这一段最远到哪里？
- **最小的分裂素数。** 纪录是 $-3$ 的 7、$-43$ 的 11、$-67$ 的 17、$-163$ 的 41、$-45208$ 的 47。由定理 A 推出最小的分裂素数不超过常数乘 $|d|^{1/2}\ln^2|d|$。（不是新结果，题面写明已知更好的界。）

**误区**：「没有西格尔零点，就是 $(0,1)$ 里没有实零点」（只管贴着 1 的一小段）；「惰性素数连得很长就违反定理」（要和 $D$ 比）。

**术语**：进表朗道-西格尔零点 Landau–Siegel zero（又叫例外零点）、惰性素数 inert prime、分裂素数 split prime。

**注意**
- 开头别写「换个 $D$ 能不能连着一百万个」：$D$ 大到几百万位，中国剩余定理就造得出来，和零点无关。
- 163 在 `linear-algebra.quadratic-forms` p1、`binary-quadratic-forms` 都出现过，问的是素数多项式。这里问惰性素数，回指一句就行。
- 只用学过一学期解析数论的办法（引阿达马乘积）更短，一页就完。写成旁注，不当主线：本站没有阿达马乘积。

**史料**：西格尔 1935、朗道、佩奇：OpenAI 原文的引言〔原〕。赫克、海尔布龙 1934：https://en.wikipedia.org/wiki/Class_number_problem 〔二〕，年份写稿时核。费克特、波利亚〔搜〕。张益唐两份稿子「不完整」：陶哲轩 2026-10-20 的博文和评论〔原〕；2022 次方〔记〕。塔图扎瓦 1951 年把「算不出来」缩到至多一个例外〔搜〕，可以写进第一道题的解答。

### 3.25 `no-siegel-zeros` 没有西格尔零点（第 20 层，约 120 分钟）

**问题**：一个不是零的整数，大小有上界，又被很多素数整除，能推出什么？`mertens-theorems` 拿 $n!$ 试过，得到 $\sum\frac{\ln p}p\le\ln n+O(1)$。上一节要的是：只数惰性素数，而且只许有它的一半。换一个什么样的整数才行？

**主线**（底本是格兰维尔 arXiv:2611.40179 第 4 节；点集的取法出自巴雷托，非零的证法出自佩斯卡多和范戴克。文末写明出处。逐步重推过，另写脚本核过六组小的 $(d,\ell)$）
0. 记号。$\ell$ 是一个大的惰性素数，$q$ 留给特征标的模数，两个别用同一个字母。$\overline{u+v\sqrt d}=u-v\sqrt d$。先归约：只要对 $x=\ell$、$\ell\ge10|d|^{1/2}$ 证定理 A；$x$ 小、或根本没有惰性素数时，由梅滕斯直接得到。整除 $d$ 的素数用 $\sum_{p\mid d,\,p>y}\frac{\ln p}p\le\frac{\ln|d|}y$ 一起管掉，这两行要写出来。证全。
1. 只引 `quadratic-reciprocity#thm-conjugate-power`：$p$ 惰性时，$\alpha^p\equiv\bar\alpha\pmod p$；不是零的元素可逆，所以模 $\ell$ 得到一个有 $\ell^2$ 个元素的域。
2. 取参数：$y=\lfloor\ln\ell\rfloor$，$N_0=\lfloor\ell/y\rfloor$，$H=\ell^{1/2}|d|^{1/4}$，$W=2H$。点集 $\mathcal A=\{u+v\sqrt d:1\le|u|\le H,\ 1\le|v|\le H/\sqrt{|d|}\}$，至少 $2\ell$ 个点，模 $\ell$ 两两不同。
3. 矩阵。行标是满足 $i+yj<\ell$ 的 $(i,j)$，共 $R$ 行。列标是 $(\alpha,n)$，$\alpha\in\mathcal A$，$0\le n<N_0$。格子里放 $x^iz^j$ 对 $x$ 求 $n$ 次导，再代入 $x=\alpha$、$z=\bar\alpha$。
4. `thm-interpolation-nonzero`：模 $\ell$ 满秩，所以有一个 $R$ 阶的行列式 $\Delta\ne0$。证法：行的线性关系给出 $f(x)=C(x,x^\ell)$，指数 $i+j\ell$ 两两不同，所以 $f\ne0$；可它在每个 $\alpha$ 处有 $N_0$ 阶零点（`stepanov-method#thm-multiplicity-derivatives`），个数超过次数。补两句：$R$ 行线性无关，由 `rank-nullity#thm-row-rank` 挑得出 $R$ 个线性无关的列；换成 $\ell^2$ 个元素的域，那条证明一字不改。证全。
5. `thm-frobenius-divisibility`：$y<p<\ell$ 是惰性素数，则 $\Delta$ 被 $p$ 的 $e_p=\sum\lfloor i/p\rfloor$ 次幂整除。证法：$i=mp+r$，把 $x^iz^j$ 换成 $x^rz^j(x^p-z)^m$，是不改变行列式的行变换（要 $p>y$ 才留在行标集里）；每求一次导都丢不掉 $p$。证全。
6. 大小：莱布尼茨展开，$\ln|\Delta\bar\Delta|\le2(S\ln W+E)$，$S=\sum i$，$E=O(\ell R)$。证全。
7. `thm-inert-half-proof`：两边一比，$\sum\frac{\ln p}p\le\ln W+O(1)=\frac12\ln\ell+\frac14\ln|d|+O(1)$，加上 $p\le y$ 的 $\ln\ln\ell$。定理 A 证完。
8. 白话：为什么分裂素数不行。那里 $x^p\equiv x$，求一次导变成单位，整除就断了。
9. 合起来：上一节的 `thm-no-siegel-zeros` 到此证全。**主定理一条「只引不证」也没有**：实本原特征标就是克罗内克符号，已在 `dirichlet-characters` 证了。
10. `thm-l-one-lower-bound`：$L(1,\chi)\ge\left(\frac19-o(1)\right)\frac1{\ln q}$，余项算得出来。证全。
11. 收尾：九个判别式。高斯 1801 年猜每个类数只对应有限多个判别式，他的表已经列全；翻成今天的话，类数 1 的一共九个。1934 年海尔布龙和林富特证明至多还有一个，却说不出它多大。只叙述类数公式：由它，第 10 条变成 $h(D)\ge\left(\frac1{9\pi}-o(1)\right)\frac{\sqrt{|D|}}{\ln|D|}$。和西格尔的 $|D|^{1/2-\varepsilon}$（算不出）、1980 年代的约 $\ln|D|$（算得出）排在一起看。类数是什么，两句话交代，链 `binary-quadratic-forms`。
12. 三级标题「截至 2026 年 12 月」，回答那句传言（见下）。

**末尾那一段怎样写**
> 2026 年 10 月，OpenAI 公布了这条定理，证明由一个内部模型写出，没有署名，机器核过。两周之内好几位数学家写出了自己的短证明。据量子杂志，剑桥本科生巴雷托的版本只有三页。你刚读完的就是同一类证明，写全用了两节。三页放得下，是因为它把下面几步当成大家都知道的：（列出本站补证、短稿直接引用的几步，如 $L(1,\chi)\ne0$、两条尾巴合起来估、重数和导数）。它算不算入门习题，你自己判断。

- 「三页」属实：量子杂志 11 月 5 日的报道，格林 10 月 19 日在陶哲轩博客的评论。原帖已删，原件读不到，结论有三份公开稿重证。
- 「入门习题的级别」没有找到出处。查得到的只是：格兰维尔写他那篇，是为下学期的课做准备。
- 列哪几步，写稿时对着公开的短稿逐条核（最短的公开全文是范戴克的两页，它自己标明没有人核过）。
- 郭振宇的 $\frac1{100}$、班克斯的 0.003 是作者署名负责的，没有查到独立核过。要写就写在这一段。

**例题**：例 1 $(d,\ell)=(-1,11)$ 的小矩阵：$R=36$，180 列，模 11 的秩恰是 36。素数 3、7 处量一量整除的次数，和 $2e_p$ 比（62 和 12，实际 72 和 12）。小的时候大小和整除离得远，矛盾只在 $\ell$ 很大时才出现。例 2 第 7 条的算术：$\frac{\ell R}S\to3$，$\sum\frac{\ln p}p\le\ln W+O(1)$ 怎样来。

**图**：左边一根柱子是大小的上界，右边是各个素数整除出来的下界一块块叠上去，两根柱子顶在一起。

**题目点子**
- 史 ★ **第十个判别式。** 2026 年 10 月 20 日陶哲轩出题：拿每一份新证明，去算假想的第十个判别式最大能有多大。用第 10 条试：类数 1 时 $L(1,\chi)=\frac\pi{\sqrt{|D|}}$（当已知）。先把 $o(1)$ 当 0，得 $|D|$ 约在 $1.07\times10^5$ 以下。为什么这还不能说「只有九个」？
- 史 ★ **戈德菲尔德的迂回。** 1976 年他说：找到一条零点阶数够高的椭圆曲线，类数就有算得出的下界。十年后找到了，类数大约不小于 $\frac{\ln|D|}{55}$。照这条界，要排除类数 1，得查到多大？（约 $e^{55}\approx7.7\times10^{23}$。）照第 10 条呢？（$\frac1{55}$〔记〕，写稿时核。）
- 史 **谁的界更大。** 西格尔的界不管 $\varepsilon$ 取多小，都比第 11 条的弱，而且定不出名单。前一半用 $|D|^\varepsilon$ 和 $\ln|D|$ 谁长得快来答。后一半：缺的是哪一样东西？
- 史 **祖先。** `quadratic-reciprocity` 里高斯的第 129 条，也是一个整数太大、除不尽另一个。把两个证明的骨架一条条对上：大小在哪里，整除在哪里，「不是零」在哪里？
- ★ **分裂素数坏在哪一步。** $d=-1$、$\ell=23$ 时，分裂素数 13 只整除 1 次，照公式该是 44 次。在第 5 条的证明里指出断在哪一行。
- **把参数真的填进去。** $d=-7$、$\ell=1013$。算出 $y$、$N_0$、$H$、$W$、$R$，验证列数多过次数。（1009 不是惰性素数，别用它；$R$、$S$ 写稿时重算。）
- 思考 **三页还是两节。** 给出这两节的步骤清单。写给刚学完一学期解析数论的同学，你会略去哪几步？略完还剩几页？

**误区**：「三页的证明一定容易想到」；「机器给的证明一定读不懂」；「证明了存在 $c$，就能说出 $c$」。

**术语**：不进表。插值行列式只加锚点。早期文稿里的「弗罗贝尼乌斯行列式」这个叫法不用：`regular-representation` 讲过他研究的「群行列式」，不是一回事。

**史料**：九个判别式、高斯原来说的是什么：https://courant.nyu.edu/~tschinke/books/gauss-dirichlet/stark.pdf 〔原，核稿〕，高斯只看偶判别式，第 303 条，他没有列过「九个」，别写错。海尔布龙、林富特：https://en.wikipedia.org/wiki/Class_number_problem 〔二〕。陶哲轩的题：https://terrytao.wordpress.com/2026/10/20/an-experimental-ai-math-challenge-using-tenth-discriminant-bounds-to-explore-arguments-ruling-out-siegel-zeroes/ 〔原〕。

**注意**：八处小心，照查证稿抄来：（一）定理 A 只数奇素数，2 最多差 $\frac12\ln2$；（二）点数用 $\lfloor z\rfloor\ge\frac34z$（$z\ge3$）；（三）两两不同要 $\ell>4|d|^{1/2}$；（四）第 5 条要 $p>y$；（五）用 $\lfloor i/p\rfloor\ge\frac ip-1$，别写成上界；（六）小的 $q$ 另外说；（七）「存在 $c$」不等于算得出；（八）$\mathbb Z[\sqrt d]$ 不必是整数环。

### 段七　$\zeta$ 函数

### 3.26 `dirichlet-series` 狄利克雷级数与欧拉乘积（第 25 层，约 115 分钟）

**问题**：欧拉 1737 年：$\sum\frac1{n^s}=\prod_p\frac1{1-p^{-s}}$。左边只管整数，右边只管素数。他凭什么由 $s\to1$ 推出素数无穷多，而且倒数和发散？

**主线**
1. 定义狄利克雷级数（进表）；**证全**：绝对收敛的半平面；在 $\Re s\ge\sigma_0+\delta$ 上一致收敛，所以全纯（`higher-derivatives` p5）；可以逐项求导（`higher-derivatives` p5 只证了极限函数全纯，补两行：用 `higher-derivatives#thm-higher-derivatives` 对 $f_n-f$ 估一次）。
2. **证全**：唯一性（实数 s 充分大时处处为 0，系数全为 0）。
3. **证全**：两个级数相乘对应狄利克雷卷积。二重级数换序：**证全**「各项绝对值之和有限就能换序」，两三行，回填 `rearrangement` p8。
4. **证全**：积性函数的欧拉乘积；ζ 的欧拉乘积；$\Re s>1$ 时 $\zeta(s)\ne0$；$\frac1\zeta=\sum\frac{\mu(n)}{n^s}$，$-\frac{\zeta'}\zeta=\sum\frac{\Lambda(n)}{n^s}$。
5. **证全**：$\mathrm{Log}(1-w)=-\sum\frac{w^k}k$（|w| < 1，两边导数相同、0 处相等），于是 $\ln|\zeta(s)|=\Re\sum_p\sum_k\frac{p^{-ks}}k$。素数定理那节的 3-4-1 要它。
6. **证全**：$\zeta(s)=\frac s{s-1}-s\int_1^\infty\{x\}x^{-s-1}\dd x$，所以 $\zeta(s)-\frac1{s-1}$ 延拓到 $\Re s>0$，s = 1 是一阶极点、留数 1。
7. **证全**：非主的 χ，$L(s,\chi)$ 在 $\Re s>0$ 全纯（分部求和）。
8. 黎曼 ζ 函数在 `euler-maclaurin` 起过名（实数 s > 1），这里把它扩到复数，在讲解里写一句「见……」，不另起名。

**例题**
- 例 1：$\sum\frac{\tau(n)}{n^s}=\zeta(s)^2$，并由它读出 $\tau(n)$ 的平均（回指 `partial-summation`）。
- 例 2：$\eta(s)=(1-2^{1-s})\zeta(s)$：η 在 (0,1) 上为正，所以 ζ 在 (0,1) 上没有零点。`zeros-and-primes` 的朗道引理要用这一条。

**题目点子**
- $\prod_p\frac{p^2+1}{p^2-1}$ 恰好等于 $\frac52$〔算过：乘到两千万是 2.49999998〕。为什么？（$=\frac{\zeta(2)^2}{\zeta(4)}$。）出处只写「卡莱 2019 年在博客上出过这道」（John D. Cook 转述〔二〕），别写成拉马努金的。
- 史 格伦布 1970 年（《数论杂志》2 卷〔搜〕）：以概率 $\frac{n^{-s}}{\zeta(s)}$ 挑一个正整数，「被 2 整除」「被 3 整除」……互相独立，每个素数的指数服从几何分布。证明它，并由它重新推出欧拉乘积。
- η 在 $1+\frac{2\pi i}{\ln2}k$ 处为 0（$\frac{2\pi}{\ln2}=9.0647$），那里正是 $1-2^{1-s}$ 的零点。问：能不能由此说 ζ 在 $1+9.06i$ 处不为 0？（不能，要素数定理那节的 3-4-1；这里只能说 η 的零点被 $1-2^{1-s}$ 「吃掉」了。）
- 纯证明：$\sum\frac{\varphi(n)}{n^s}=\frac{\zeta(s-1)}{\zeta(s)}$，并说明它在哪个半平面收敛。
- 史 ★ **拉马努金的四次方。** 1916 年他写下 $\sum\frac{\tau(n)^2}{n^s}=\frac{\zeta(s)^4}{\zeta(2s)}$。看着像魔术。比一比每个素数的那一格就证完：$\sum(k+1)^2x^k=\frac{1+x}{(1-x)^3}$。换成三次方，右边还有这么整齐吗？
- 史 莫比乌斯 1832 年的问题（〔记〕，写稿时核原题）：已知 $F(x)=\sum_{n\ge1}f(nx)$，怎样由 F 反求 f？他的答案 $f(x)=\sum\mu(n)F(nx)$ 正是 μ 的来历。读者用狄利克雷级数的乘法证明（形式上），再举一个让它失效的 f（级数不绝对收敛）。

**图**：复平面上三条竖线：绝对收敛、条件收敛、延拓到哪里，$s=1$ 处标一个极点。

**误区**：「收敛的地方就绝对收敛」；「乘积里每一项都不是 0，所以整个乘积不是 0」（要绝对收敛）；「$\zeta(s)=\sum n^{-s}$ 处处成立」。

**术语**：进表狄利克雷级数 Dirichlet series、欧拉乘积 Euler product。黎曼 $\zeta$ 函数 `euler-maclaurin` 起过名，这里扩到复数。

**史料**：
- 欧拉 1737（E72）：https://scholarlycommons.pacific.edu/euler-works/72 〔搜〕。
- 格伦布 1970、卡莱 2019：见题目点子里的标记。拉马努金 1916、莫比乌斯 1832〔记〕，写稿时核原题。

### 3.27 `prime-number-theorem` 素数定理（第 26 层，约 120 分钟）

**问题**：1849 年 12 月 24 日，高斯给恩克写信：他十五六岁（1792 或 1793 年）就开始一千一千地数素数，看出「素数的频率平均反比于对数」，不超过 n 的素数约有 $\int\frac{\dd n}{\ln n}$ 个（Goldstein 1973《美国数学月刊》80 卷的英译和附录〔原〕）。他凭什么相信这个积分？

**主线**（纽曼 1980、扎吉尔 1997 的路）
1. **证全**：$\zeta(1+it)\ne0$（$3+4\cos\theta+\cos2\theta\ge0$，梅滕斯 1898 的写法）。
2. **证全**：$\Phi(s)=\sum_p\frac{\ln p}{p^s}$，$\Phi(s)-\frac1{s-1}$ 在 $\Re s\ge1$ 的一个邻域里全纯。
3. **证全**：纽曼的解析定理（锚点 `thm-newman`）：f 有界、局部可积，$g(z)=\int_0^\infty f(t)e^{-zt}\dd t$（$\Re z>0$）延拓到 $\Re z\ge0$ 的邻域，则 $\int_0^\infty f(t)\dd t$ 收敛且等于 g(0)。只用柯西积分公式（`cauchy-integral-formula#thm-cauchy-formula-curve`）和 ML 不等式。$\Re z>0$ 时 g 全纯：$[0,T]$ 上的积分是整函数，$T\to\infty$ 时一致收敛，引 `higher-derivatives` p5。
4. **证全**：$\int_1^\infty\frac{\theta(x)-x}{x^2}\dd x$ 收敛，推出 $\theta(x)\sim x$，再推出 $\pi(x)\sim\frac x{\ln x}$（锚点 `thm-prime-number-theorem`）。
5. 只叙述：阿达马、德拉瓦莱普桑 1896；带误差项的形式 $\pi(x)=\mathrm{li}(x)+O(xe^{-c\sqrt{\ln x}})$（德拉瓦莱普桑 1899），这里不证；埃尔德什-塞尔伯格 1949 的初等证明（只叙述，哈代 1921 年在哥本哈根怀疑会有初等证明，戈德菲尔德的文章写了两人的优先权之争〔搜〕，网站只提有争议，不评判）。

**例题**
- 例 1：第 1 条，为什么非要 3-4-1，2-2（$2+2\cos\theta\ge0$）为什么不够。
- 例 2：第 4 条最后一步：由积分收敛推 θ(x) ~ x 的那段反证。

**题目点子**
- 史 高斯的表（Goldstein 的附录 C 把它和真值对过〔原〕）：高斯数的是 41556、78501、114112、148883、183016、216745（50 万到 300 万），真值 41538、78498、114155、148933、183072、216816。他最多数错 71 个，和积分公式本身的误差（六处依次是 67、128、107、121、172、154）一个量级。问：用真值重做，他「积分比勒让德的公式好」的判断还站得住吗？（站得住的是「误差增长得慢」，不是「此刻误差小」：用真值，勒让德的公式在 300 万处只差 96，积分差 154。）
- 史 勒让德的 1.08366：（1）证明对任何常数 A，$\frac x{\ln x-A}\sim\frac x{\ln x}$，所以素数定理分不出 A。（2）题面给出（叙述）带误差项的素数定理，推出 $\ln x-\frac x{\pi(x)}\to1$。高斯信里倒算出的 A 是 1.09040、1.07682、1.07582、1.07529、1.07179、1.07297（Goldstein 的表 C〔原〕），他说「似乎在变小，却不敢断定极限是不是 1」；10²⁰ 处是 1.0233，慢得很。和 `mertens-theorems` 同一个 1.08366，那里问切比雪夫，这里问为什么素数定理本身分不出来，不重。
- 哪些非负的余弦多项式 $a_0+a_1\cos\theta+a_2\cos2\theta$ 能代替 3-4-1？条件是 $a_1>a_0$。说明 $a_1\le a_0$ 时为什么推不出矛盾。再问 $\frac{a_1}{a_0}$ 最大能到多少。（$\sqrt2$，由 $(1+\sqrt2\cos\theta)^2$ 取到；3-4-1 是 $\frac43$。）
- 第 $10^{12}$ 个素数是 29996224275833〔记，写稿时核 OEIS A006988〕。素数定理给 $p_n\sim n\ln n$，可这里还差 8.6%。用 $p_n\approx n(\ln n+\ln\ln n-1)$ 再算一次。
- 史 ★ **差了 56 个。** 1885 年梅塞尔手算出十亿以内的素数是 50847478 个，真值是 50847534。拿这一节的定理查得出他错了吗？积分公式自己就差 1701。连黎曼猜想给的误差界也有两万六千，还是看不出。那后人是怎样发现的？
- **想要什么开头都行。** 有没有以 2026 开头的素数？有没有以你的生日开头的？证明任给一串数字，以它开头的素数都有无穷多。

**避让**：埃尔德什-塞尔伯格那段只写事实，不写谁对谁错。

**图**：$\pi(x)$、$\frac x{\ln x}$、$\mathrm{li}(x)$ 三条曲线除以 $\frac x{\ln x}$ 以后的样子，到 $10^{12}$。

**误区**：「$\pi(x)\sim\frac x{\ln x}$ 说明两边差得很小」（差可以很大，只是比值趋于 1）；「素数定理说得出下一个素数在哪」。

**术语**：进表素数定理 prime number theorem、对数积分 logarithmic integral。

**史料**：
- 梅塞尔 1885 年的 50847478〔搜〕；真值、1701、两万六千都算过。
- 高斯给恩克的信和表：Goldstein, *A history of the prime number theorem*, Amer. Math. Monthly 80 (1973)，https://jontalle.web.engr.illinois.edu/uploads/298.15/GoldsteinHistPrimeNumThm.73.pdf ，附录 B 是信的英译，表 A、表 C，附录 C 把高斯的计数和 D. N. 莱默的表对过（41556 对 41538 等）〔原，PDF 转文字后读的，排版有错位，数逐个对过〕。Tschinkel 的封面文章 https://courant.nyu.edu/~tschinke/princeton/papers/yuri/gauss/gauss.pdf 也引了这封信的开头〔原〕。
- 埃尔德什-塞尔伯格和哈代 1921：https://www.math.columbia.edu/~goldfeld/ErdosSelbergDispute.pdf 〔搜〕；「把书扔掉」那句只见于维基「初等证明」〔二〕，正文别用引号。

### 3.28 `zeta-functional-equation` ζ 函数的延拓与函数方程（第 27 层，约 125 分钟）

**问题**：$\zeta$ 函数的头几十个零点，计算机说实部**恰好**是 $\frac12$。计算机只算得出有限位小数。凭什么敢说「恰好」？

**主线**
1. **证全**：由欧拉-麦克劳林把 ζ 延拓到 $\C\setminus\{1\}$（每次做到 $\Re s>1-2m$），$\zeta(-n)=(-1)^n\frac{B_{n+1}}{n+1}$，平凡零点 $\zeta(-2k)=0$。回指 `bernoulli-numbers` p7 的 −1/12（只回指，不再出题）。
2. **证全**：高斯函数的傅里叶变换（矩形围道平移，半页；不引偏微分方程那一节，它是 sketch）。
3. **证全**：对高斯函数的泊松求和，得 $\vartheta(1/x)=\sqrt x\,\vartheta(x)$（周期化后用 `fourier-convergence#thm-fourier-uniform`）。记号用 $\vartheta$，免得和切比雪夫的 θ 撞。
4. **证全**：$\Lambda(s)=\pi^{-s/2}\Gamma(\frac s2)\zeta(s)$ 的积分表示，$\Lambda(s)=\Lambda(1-s)$（锚点 `thm-functional-equation`）。逐项积分要写两行：先在 $[\delta,X]$ 上一致收敛，再估两头；本站没有控制收敛可引。
5. **证全**：$\Gamma(z)\Gamma(1-z)=\frac\pi{\sin\pi z}$，所以 Γ 处处不为 0。实数 0 < a < 1 时要 $\int_0^\infty\frac{x^{a-1}}{1+x}\dd x=\frac\pi{\sin\pi a}$，用锁孔围道，一页，**放进难题**，第 3 级提示写全；讲解从这条式子出发，用贝塔函数（`gamma-function` p6）和唯一性定理延到全平面。回填 `gamma-continuation` p1 的「Γ 处处不为 0，这里不证」。
6. **证全**：非平凡零点都在临界带里，关于 $\Re s=\frac12$ 和实轴对称。定义临界带、临界线（进表）。
7. **证全**：$Z(t)=e^{i\theta_{\mathrm{RS}}(t)}\zeta(\frac12+it)$ 是实数（由函数方程和共轭对称）。所以 Z 变号，就有一个零点**恰好**在线上。开头的问题到此回答。
8. 只叙述：零点个数 $N(T)=\frac T{2\pi}\ln\frac T{2\pi e}+\frac78+O(\ln T)$；哈代 1914 年证明线上有无穷多个零点。

**例题**
- 例 1：用欧拉-麦克劳林算 Z(14) ≈ −0.106、Z(14.2) ≈ 0.052，所以 14 和 14.2 之间有一个零点恰好在临界线上。
- 例 2：玻色凝聚那一节（`physics.thermal-physics.bose-einstein-condensation`）的 2.612 就是 $\zeta(\frac32)$。函数方程把它和 $\zeta(-\frac12)\approx-0.2079$ 连起来，也就是和 $1-\sqrt2+\sqrt3-\sqrt4+\cdots$ 连起来。这个级数发散，延拓给它的值是 0.3801。欧拉 1749 年就用这种发散级数猜出了函数方程，110 年后黎曼才证出来。

**题目点子**
- 史 黎曼的遗稿（西格尔 1932 年整理）里，第一个零点写成 14.1386，格拉姆写 14.1347；第三个零点黎曼写 25.31，格拉姆写 25.01（西格尔原文的英译 arXiv 1810.05198〔原，ar5iv 版的这两句〕）。用 Z 的符号判断：Z(14.1386) ≈ +0.0031，Z(14.13) < 0，零点在 14.1347；Z(25) < 0、Z(25.1) > 0，零点在 25.01。黎曼的第三个零点差了 0.3。
- 数零点：$N(50)$ 的公式给 9.42，实际 50 以下恰有 10 个零点（14.13 到 49.77）。读者用 Z 的变号数出 10 个，并说明变号少于 N(T) 时意味着什么（图灵 1953 年的检验就从这里出发，只叙述）。
- 纯证明：由第 5 条，$|\Gamma(\frac12+it)|^2=\frac\pi{\cosh\pi t}$。白话：Γ 在临界线上衰减得极快，所以数零点要看 $Z(t)$，不能看 $\Lambda$。
- 「ζ(−1) = −1/12，所以 1 + 2 + 3 + ⋯ = −1/12」错在哪一步？读者写出延拓真正说了什么（和级数的「和」不是一回事）。
- 史 图灵在 1950 年代用曼彻斯特的计算机算 $1414<t<1540$ 一段的零点，自己写「是怀着找到线外零点的乐观希望算的」，结果一个也没找到（arXiv 1810.05244 引他的原话〔原〕）。思考题：要证明一段里的零点**全部**在线上，光数 Z 的变号为什么不够（变号只给下界），还要什么（N(T) 的上界）。这就是图灵的方法。
- 史 ★ **格拉姆的规律。** 1903 年格拉姆算出 15 个零点，看出它们和一串好算的点一个隔一个。1925 年哈钦森算到 138 个，在一百二十几处第一次失灵。规律坏了，那里的零点还在线上吗？怎样用 $Z$ 的变号补查？（序号两处差 1〔搜〕，写稿时核。）
- 难 第 5 条的锁孔围道：算出 $\int_0^\infty\frac{x^{a-1}}{1+x}\dd x$。

**细处**
- 三个 θ 定死记号：切比雪夫 $\theta(x)$，雅可比 $\vartheta(x)$，黎曼-西格尔 $\theta_{\mathrm{RS}}(t)$，见第 5 节。
- 欧拉 1749 年验了哪些点，写稿时核原文（E352 英译）。

**图**：$Z(t)$ 从 0 到 50 的曲线，十次穿过横轴。

**误区**：「$1+2+3+\cdots=-\frac1{12}$」；「零点算到小数点后一百位都是 0.5，所以是 $\frac12$」（靠的是变号，不是位数）；「在线上的零点都数到了，所以没有线外的」。

**术语**：进表临界带 critical strip、临界线 critical line、泊松求和公式 Poisson summation formula、函数方程 functional equation。只加锚点：平凡零点。

**史料**：
- 欧拉 1749（E352）：https://scholarlycommons.pacific.edu/euler-works/352 、https://arxiv.org/abs/0709.4173 〔搜〕。
- 黎曼遗稿的 14.1386 和 25.31：西格尔 1932 的英译 https://ar5iv.labs.arxiv.org/html/1810.05198 （「a₁ = 14.1386；格拉姆算的是 14.1347」「a₃ 他得 25.31，格拉姆给 25.01」）〔原，这两句〕；另一份 arXiv 1810.05244 也写 14.1386、25.31〔原，PDF 转文字〕。

### 3.29 `zeros-and-primes` 零点与素数的误差（第 28 层，约 115 分钟）

**问题**：只用 ζ 的前 30 个零点 γ，画 $-\sum\cos(\gamma\ln x)$，它在 2, 3, 5, 7, 9, 11, 13, 17, 19 处冒出尖峰。零点怎么会知道素数在哪里？

**主线**
1. 只叙述：冯·曼戈尔特 1895 的显式公式 $\psi_0(x)=x-\sum_\rho\frac{x^\rho}\rho-\ln2\pi-\frac12\ln(1-x^{-2})$；读法：每个零点贡献一个大小约 $x^{\Re\rho}$ 的波。这里不证（要阿达马乘积）。
2. **证全**：朗道引理（锚点 `thm-landau-lemma`）：$g\ge0$，分段连续，$F(s)=\int_1^\infty g(x)x^{-s-1}\dd x$ 在 $\Re s>\sigma_c$ 收敛，则 F 在实点 $\sigma_c$ 处不能延拓。证法：在 $[1,X]$ 上逐项积分（有限区间一致收敛），非负性让 $X\to\infty$ 时有界，两段。不要勒贝格积分。
3. **证全**：单边就够（朗道 1905）：$\alpha>0$，若 $\psi(x)\le x+Cx^\alpha$（只要上界），则 ζ 在 $\Re s>\alpha$ 没有零点。用 $C\frac1{s-\alpha}+\frac1{s-1}+\frac{\zeta'(s)}{s\zeta(s)}$ 和 `dirichlet-series` 例 2（ζ 在 (0,1) 上无零点）。`riemann-hypothesis` 回指这里，说 2026 年的证明正是从「只管一边」入手。
4. **证全**：$M(x)=\sum_{n\le x}\mu(n)=O(x^\alpha)$ 推出 $\Re s>\alpha$ 无零点。
5. **证全**：波利亚 1919：若 $L(x)=\sum_{n\le x}\lambda(n)\le0$（x ≥ 2），则黎曼猜想成立（$\sum\frac{\lambda(n)}{n^s}=\frac{\zeta(2s)}{\zeta(s)}$ 加第 2 条）。
6. 只叙述等价形式：$\psi(x)=x+O(\sqrt x\ln^2x)$；舍恩菲尔德 1976 的显式形式；$M(x)=O(x^{1/2+\varepsilon})$；罗宾 1984、拉加里亚斯 2002 的因数和不等式。
7. **证全**：雷德黑弗矩阵（1977）的行列式等于 M(n)（行变换）。白话：黎曼猜想也是一句关于 0-1 矩阵的行列式长多快的话。
8. 只叙述：德拉瓦莱普桑的零点自由区推出误差项。
9. 一段话：黎曼猜想说什么。它的地位链到 `riemann-hypothesis#thm-riemann-hypothesis`，这里不展开。

**例题**
- 例 1：第 7 条，n = 6 的雷德黑弗矩阵，算行列式，和 M(6) = −1 对上。
- 例 2：第 5 条走一遍。

**题目点子**
- 史 波利亚的不等式：L(x) ≤ 0 一直对到九亿多。1958 年哈泽尔格罗夫证明它会错，却没给出在哪；1960 年莱曼找到 906180359；1980 年田中实找到最小的 906150257（维基、MathWorld、Prime Pages〔搜，多处一致〕；起草时从头算到这里，L(906150257) = 1，之前全 ≤ 0〔算，20 秒〕）。问：不给出反例，怎么能证明有反例？（叙述：英厄姆 1942 年把 $L(x)$ 写成零点的和，哈泽尔格罗夫拿前面许多个零点去算，看出和有时是正的。）再问：波利亚的式子错了，讲解第 5 条还对不对？（对，只是前提不成立。别说成「推翻了黎曼猜想」。）
- 史 斯蒂尔切斯 1885 年写信给埃尔米特，说证明了 $|M(x)|\le C\sqrt x$；梅滕斯 1897 年猜 $|M(x)|<\sqrt x$；1985 年奥德里兹科和泰里勒证明它错（维基「梅滕斯猜想」〔搜〕）。到 $10^7$，n > 200 时 $|M(n)|/\sqrt n$ 最大 0.49。问：（1）斯蒂尔切斯的「证明」若是对的，由第 4 条会推出什么；（2）梅滕斯猜想错了，为什么不推翻黎曼猜想。
- 零点在哪，误差就在哪：假设 ζ 有一个零点 0.8 + 100i（没有，只是设想），x = 10¹² 时它给 ψ(x) − x 贡献多大？和舍恩菲尔德的界 $\frac{\sqrt x\ln^2x}{8\pi}$ 比：$8.0\times10^7$ 对 $3.0\times10^7$，越界了。所以这样的零点一出现，一万亿以内的素数表就会露馅。
- 雷德黑弗矩阵 n = 12 的行列式（M(12) = −2），手算或用行变换。
- 史 ★ **看了一辈子的表，看不到。** 目前算得到的地方，素数个数总小于积分公式。高斯的表也是这样。李特尔伍德 1914 年证明会反过来，而且无穷多次。斯奎斯 1933 年**假定黎曼猜想**给出一个上界，1955 年去掉假定，数更大。今天该引哪一个？高斯为什么看不到？
- **素数的潮汐。** 第一个零点的高度是 14.1347。照显式公式，素数的「多」和「少」约每隔几倍来一轮？（$e^{2\pi/14.1347}\approx1.56$ 倍。）

**避让**：拉加里亚斯不等式、罗宾不等式的计算题放 `riemann-hypothesis`，这里只叙述，免得两节撞。

**图**：30 个零点的波叠出来的曲线，素数和素数幂处冒尖。

**误区**：「零点在线上，误差就没有了」；「梅滕斯猜想错了，黎曼猜想就错了」；「表算到 $10^{20}$ 都对，就可以放心」。

**术语**：进表显式公式 explicit formula、梅滕斯函数 Mertens function、非平凡零点 nontrivial zero。只加锚点：朗道引理、雷德黑弗矩阵。

**史料**：
- 斯奎斯 1933、1955，李特尔伍德 1914〔记〕，写稿时核；英厄姆 1942、哈泽尔格罗夫 1958：MathWorld、圣安德鲁斯〔搜，核稿〕。
- 波利亚：https://en.wikipedia.org/wiki/P%C3%B3lya_conjecture 、https://t5k.org/curios/page.php/906150257.html 〔搜，多处一致〕；从头算到 906150257。
- 梅滕斯猜想：https://en.wikipedia.org/wiki/Mertens_conjecture 〔搜〕。
- 雷德黑弗：https://en.wikipedia.org/wiki/Redheffer_matrix 〔搜〕。

### 段八　2026 年的机器证明

### 3.30 `machine-checked-proofs` 机器怎样核对证明（第 11 层，约 110 分钟）

**问题**：2026 年 7 月 25 日，库马尔（Ramana Kumar）贴出一份 Lean 证明，说考拉兹猜想是错的。没有留空，没有自加公理，内核放行了。他自己先起疑，三天后查明：毛病不在考拉兹，在内核的一个漏洞。另一个独立的检查程序也放行了，因为它恰好有另一个漏洞。考拉兹猜想仍未解决。机器核过的证明会不会错？错能错在哪几处？（那份代码是用 AI 协助写的，这半句要写，不然像在说他宣布推翻了猜想。）

**主线**
1. 先看一份人写的证明：`rational-points#thm-fermat-fourth`，$x^4+y^4=z^2$ 没有正整数解。逐句问：这一步凭什么？凭定义、凭前面的定理、凭「显然」。机器只收前两种。
2. 一个十来条规则的玩具系统（命题逻辑的自然演绎）。手写一个证明，核查就是逐行对规则。白话：查证明比找证明容易得多。
3. 公理。Lean 的三条标准公理：命题外延、选择公理、商的可靠性。留空的地方写 `sorry`。有一条命令能列出一条定理用了哪些公理。
4. `thm-total-functions-harmless`：自然数减法规定 $3-5=0$，除法规定 $\frac x0=0$，推不出矛盾。给一段「证明 $1=2$」，找出它用了哪条已经不成立的消去律。证全。白话：约定让函数处处有值，代价是定理要多写条件。
5. 命题对不对得上。例子是费马大定理：「对一切 $n\ge3$，$x^n+y^n=z^n$ 没有整数解」漏了「正」，一眼就假。第二个例子是 Mathlib 里黎曼猜想的定义：为什么排除 $-2,-4,\dots$，为什么写 $s\ne1$。只当读命题的练习，不推理。
6. 比对程序做什么：把「证出来的命题」和「事先写好的命题」逐字比，再查公理。为什么要几个分头写的检查程序：开头那件事，两个程序各有一个漏洞，换一组就露馅。
7. 三个问题，全领域都这样问：**核过没有**（命题是谁写的，谁重跑过）；**读懂没有**；**审过没有**。各举一个只过了第一关的例子。这里也说清：自己评的等级不写进正文，只问这三句。
8. 「存在 $c>0$」证出来，不等于 $c$ 算得出来。给一个三行的例子（某个猜想对就取 1，错就取 $\frac12$）。为 `siegel-zeros` 埋线。
9. 数学家怎么看，写三四句，只写事实。2026 年 9 月 11 日，25 位菲尔兹奖得主联名说，拿难题当跑分对数学有害。巴扎德（Kevin Buzzard）一面说费马大定理的形式化在数学上没告诉我们什么新东西，一面说他对文献更放心了。
10. 交代一次：这几节的文字由 Anthropic 的模型 Claude 起草，写各家用同一种句式。独立核查也多由 Claude Code 代为操作，下结论的是别人写的内核程序。
11. 三级标题「截至 2026 年 12 月」：3.36 节那张表。全领域会过时的状态只写在这张表里，别节都链过来。

**例题**：例 1 费马大定理的四种写法，逐条判：哪条就是原来那句，哪条是假的，哪条是空话。例 2 玩具系统里一个七行的推导，逐行标规则，找出不合规的那一行。

**图**：三层嵌套的框：命题、证明、内核；箭头标出错能从哪几处进来。

**题目点子**
- ★ **五种「无穷多素数」。** $\forall n\,\exists p$（$p$ 是素数且 $p\ge n$）；$\exists p\,\forall n$（同上）；$\forall n\,\exists p$（$p$ 是素数且 $p>n-1$，减法会截断）；$\forall n\,\exists p$（$p$ 是素数 $\to p\ge n$）；$\forall n\,\exists p$（$p\mid n!+1$）。哪几条说的是欧几里得的定理，哪条是假的，哪几条是空话？
- 史 ★ **摆了十五年没人判得了。** 1989 年前后沃耶沃茨基（Vladimir Voevodsky）和卡普拉诺夫发表一条定理。1998 年辛普森（Carlos Simpson）给出反例，却说不出原文错在哪一步。直到 2013 年秋天，沃耶沃茨基才确认是自己错了。定理和反例并排摆着，为什么没人判得了？形式化帮得上哪一半？
- 史 **哪一章最长。** 1977 年于廷（Jutting）把朗道的《分析基础》整本译给机器，大小约是原书的 3.9 倍，由有理数造实数的那一章到了 6.4 倍。为什么偏偏是这一章？
- 史 **剩下的百分之一。** 黑尔斯证明了开普勒的堆球猜想，2005 年发表时审稿人说「百分之九十九有把握」。他于是花了十来年做形式证明，2014 年做完。剩下那百分之一换成了什么？
- ★ **三种 abc。** 「任给 $\varepsilon$，有 $K$」「有 $K$，任给 $\varepsilon$」「漏了两两互素」。不用知道 abc 猜想有什么用，只读命题：哪一种一眼就假？（$2^k+2^k=2^{k+1}$。）
- **去掉一个条件。** 黎曼猜想的那句定义，去掉「排除 $-2,-4,\dots$」变成什么？去掉 $s\ne1$ 呢？（前者变假。后者没有变化：Mathlib 在 $s=1$ 处填的约定值是 $\frac12(\gamma-\ln4\pi)$，不是 0。）
- 思考 史 **带着三条公理的证明。** 2026 年 9 月有一份 Lean 证明说，相差不超过 186 的素数对有无穷多。它的说明第一段写着：依赖三条外来的公理。这份证明证了什么，没证什么？

**误区**：「机器核过，所以命题一定是你以为的那句」；「机器核过，就有人懂了」；「约定 $\frac10=0$，数学就乱套了」。

**术语**：进表形式化 formalization、证明核查程序 proof checker、内核 kernel（和同态的「核」不是一回事，说一句）、证明助手 proof assistant。

**史料**：库马尔：https://gigazine.net/gsc_news/en/20260803-collatz-lean-kernel-bug 、https://openwall.com/lists/oss-security/2026/08/02/1 〔搜，几处一致〕；事后分析 https://leodemoura.github.io/blog/2026-8-24-postmortem-for-the-kernel-soundness-bug-hunt/ 〔原〕。修好的版本号各处不一，正文不写。沃耶沃茨基：https://www.ias.edu/ideas/2014/voevodsky-origins 、https://arxiv.org/pdf/2506.19787 〔搜〕。于廷：https://www.cs.ru.nl/~freek/factor/ 〔搜〕。黑尔斯：https://arxiv.org/abs/1501.02155 〔原，摘要页〕，「百分之九十九」只见于维基〔二〕。25 人联名、巴扎德：见来源登记。

**注意**：Mathlib 是 Apache 2.0 许可，黎曼猜想那句定义可以短引。这一节的前置是 `rational-points`，要有意让读者先见过几条数论定理，再来看机器。

### 3.31 `congruent-numbers` 哪些整数是直角三角形的面积（第 12 层，约 110 分钟）

**问题**：三边都是分数的直角三角形，面积能是 5、6、7，不能是 1、2、3、4。157 能吗？能，可是最简单的那个三角形，斜边的分子有 48 位。难道非把它找出来，才知道有没有？

**主线**
1. 看表：120 以内没有平方因子的同余数。除以 8 余 5、6、7 的全在，另外只有 34、41、65。为什么是 8？
2. `thm-point-count-three-mod-four`：素数 $p$ 除以 4 余 3、$p\nmid n$ 时，$y^2=x^3-n^2x$ 模 $p$ 连无穷远点恰有 $p+1$ 个点。证法：把 $x$ 换成 $-x$，右边变号，而 $-1$ 不是模 $p$ 的平方（由 `cosets-lagrange#thm-fermat` 一行：$x^2\equiv-1$ 则 $x^{p-1}\equiv-1$）。证全。
3. 1960 年代伯奇和斯温纳顿-戴尔用剑桥的计算机把 $\frac{N_p}p$ 一个个乘起来，$N_p$ 是模 $p$ 的点数。乘到两万以内的素数：$n=1$ 停在 2.25，$n=5$ 涨到 12，$n=34$ 涨到 66。独立的有理点越多，涨得越快。
4. `def-l-function-elliptic`：把全部 $N_p$ 装进一个函数 $L(E,s)$。写出它的乘积，说明在 $s=1$ 处形式上就是第 3 条的倒数。它能延拓到 $s=1$，这里不证。零点的阶数：在 1 处像 $(s-1)^r$ 那样趋于 0。
5. 定理卡片 `thm-bsd-rank`：有理数域上的椭圆曲线，秩等于 $L(E,s)$ 在 $s=1$ 处零点的阶数。这是定理，这里不证。紧跟着写明两件事：BSD 猜想还有后一半，零点那里第一个不为 0 的系数是多少，也有一条公式，稍晚也有了机器证明，这里用不着，只说一句（来源登记 1.18）；第 3 条那条乘积涨得多快，比这两半都强，不要混。
6. `thm-tunnell`（滕内尔 1983）：$n$ 没有平方因子。$n$ 是奇数时，$n$ 是同余数，当且仅当 $2x^2+y^2+8z^2=n$ 的整数解个数恰是 $2x^2+y^2+32z^2=n$ 的两倍。$n$ 是偶数时，换成 $4x^2+y^2+8z^2=\frac n2$ 和 $4x^2+y^2+32z^2=\frac n2$。只叙述。「不是两倍就不是同余数」早就是定理，反过来以前要假定 BSD 猜想，现在由第 5 条补上。
7. `thm-five-six-seven`：$n$ 没有平方因子，除以 8 余 5、6、7，就是同余数。由第 6 条证全：看余数，两边都是 0，而 $0=2\cdot0$。
8. 三级标题「截至 2026 年 12 月」：一句，链 `machine-checked-proofs` 的表。

**例题**：例 1 数一数 $n=34$：8 个和 4 个，恰是两倍，所以有这样的三角形；它是 $\frac{15}2,\frac{136}{15},\frac{353}{30}$。例 2 $n=17$：16 个和 4 个，不是两倍，所以没有。

**图**：两条折线，横轴是乘到哪个素数，纵轴是乘积，$n=1$ 平着走，$n=34$ 往上爬。

**题目点子**
- 史 ★ **一行就知道。** 1983 年以前，要说面积 157 的三角形存在，得把 48 位的分子写出来。今天数两边的解，都是 0 个。说明为什么是 0，再说明这样得到的「存在」和写出来的「存在」差在哪里。
- 史 ★ **查到一万亿。** 2009 年五个人查了一万亿以内，除以 8 余 1、2、3 的同余数找到 3148379694 个。论文注明以 BSD 猜想为前提。今天这句前提可以划掉吗？还剩什么没有算出来？（知道有三角形，不知道边长。）
- 史 **1 和两位大师。** 斐波那契说 1 不是同余数，没有证成；费马用无穷递降证了（`rational-points`）。用滕内尔的办法只要一行：两边都是 2 个，不是两倍。这一行背后藏着多大的定理？
- ★ **219。** 两边是 48 个和 24 个。它除以 8 余 3，不在第 7 条管的范围里。判断它是不是。
- **找错。** 「BSD 猜想证了，所以给我一条曲线，我马上说得出秩。」错在哪里？（错在「马上」。要知道零点的阶数，得先算 $L$；算出来「几乎是 0」不等于是 0。可是等得起就总说得出：一台机器找独立的点，下界往上爬；另一台算 $L$ 和它的各阶导数在 1 处的值，第一次看准某一个不是 0，就得上界。两头相等，两台总会碰头。）
- 史 难 **黑格纳先走了一步。** 1952 年黑格纳证明，除以 8 余 5 或 7 的素数都是同余数，当时没有人理会。他管得到 157，管不到 $205=5\cdot41$。由第 7 条补上，并说明他的办法造得出三角形，第 7 条造不出。（史实〔记〕，写稿时核。）
- 思考 $n$ 乘一个平方数，是不是同余数会不会变？所以为什么只要管没有平方因子的数？

**误区**：「机器核过，就是有人读懂了」（两回事，现状看那张表）；「BSD 猜想证了，三角形就摆出来了」（只知道有）；「数出来不是两倍，说明没找到」（是没有）；「同余数和同余有关」。

**术语**：进表伯奇-斯温纳顿-戴尔猜想 Birch and Swinnerton-Dyer conjecture，简写 BSD。只加锚点：椭圆曲线的 $L$ 函数。

**史料**：滕内尔 1983：https://en.wikipedia.org/wiki/Tunnell%27s_theorem 〔二〕，偶数那条〔记〕，和已知的同余数对过。219、「等式成立当且仅当」：https://mathworld.wolfram.com/CongruentNumber.html 〔原，2026-12 版；它只写了除以 8 余 3 的情形〕。2009 年的一万亿〔搜〕。157：https://wstein.org/edu/2007/spring/ent/ent-html/node92.html 〔搜〕。BSD 的状态见来源登记。

**注意**：第 5 条只用甲级的那一句。滕内尔反方向也有人写成 Lean，查到的一份只有作者自己跑过，另一份只管除以 8 余 3 的情形，正文不提。

### 3.32 `machine-found-counterexamples` 机器找到的反例（第 12 层，约 90 分钟）

**问题**：三件「试了都对」的事。1752 年哥德巴赫告诉欧拉：每个奇数都是一个素数加上一个平方数的两倍（0 算平方数，1 当时算素数）。欧拉验了一两千个，都对。有一条判断素数的办法，1500 以内个个都对。埃尔德什 1961 年提过一条关于倍数的猜想，没有人举得出反例。三件都是错的。第一个反例分别是 5777；目前知道的 283686649；一个 16 位的数。**试到多少才算数？**

**主线**
1. 第一件：$5777=53\cdot109$，把 $5777-2k^2$ 逐个查完，没有一个是素数。两百万以内另一个只有 5993。白话：试多少都不算。
2. 第二件，`thm-oeis-criterion-false`。$H_m=1+\frac12+\cdots+\frac1m$ 写成既约分数 $\frac{N_m}{D_m}$。有人猜：$n>2$ 时，$n\mid N_{n-2}-D_{n-2}$ 当且仅当 $n$ 是素数。素数时成立（证）。反例 $n=16843^2$，四步证全：（一）$p=16843$ 时 $H_{p-1}\equiv0\pmod{p^3}$，比 `integral-domains` p6 的定理多一次，已知只有两个这样的素数；（二）$H_{p^2-1}$ 里 $p$ 的倍数那些项合起来是 $\frac1pH_{p-1}\equiv0\pmod{p^2}$；（三）其余的 $k$ 和 $p^2-k$ 配对，和是 $p^2$ 的倍数；（四）去掉末项 $\frac1{p^2-1}\equiv-1$，得 $H_{p^2-2}\equiv1\pmod{p^2}$。
3. 第三件：$m_A(x)$ 是不超过 $x$ 的数里，至少被 $A$ 的一个元素整除的占几成。$x$ 从 $\max A$ 往后走，这个比例会不会涨到两倍以上？$A=\{a\}$ 从 $2a-1$ 走到 $2a$，比值是 $2-\frac1a$，所以 2 不能再小。
4. `thm-multiples-density`：要涨多少倍，都有这样的 $A$。证全，六步：
   - 取 $C\ge1$，$P$ 是不超过 $2^C$ 的全部素数，$Q$ 是它们的积。$H_j$ 是不超过 $2^{Cj}$、只含 $P$ 中素因子的奇数。
   - $|H_j|\le(Cj+1)^{|P|}$，长得比指数慢，所以有 $k$ 使 $|H_{k+1}|\le2|H_k|$。
   - $A$ 取 $(2^{Ck},2^{C(k+1)}]$ 里只含 $P$ 中素因子的数，$n_1=2^{C(k+1)}=\max A$。
   - $n_1$ 以内 $A$ 的倍数就是 $A$ 自己，$|A|\le C|H_{k+1}|\le2C|H_k|$。
   - 取 $n_2=2^{Ck+1}Q$。每个 $d\in H_k$ 乘最小的 2 的幂落进 $A$，再乘和 $Q$ 互素的 $r<Q$，得到 $|H_k|\varphi(Q)$ 个不同的倍数。$n_2>n_1$：$Q+1$ 的素因数都大于 $2^C$，所以 $Q\ge2^C$。
   - 相除，比值不小于 $\frac{2^C}{4C}\prod_{p\le2^C}\left(1-\frac1p\right)$。把奇素数换成全部奇数，$\prod\ge\frac1{2\cdot2^{C/2}}$，所以比值不小于 $\frac{2^{C/2}}{8C}$，要多大有多大。
5. 为什么试不到：这个下界到 $C=17$ 才过 2（2.66），那时 $A$ 里的数已经是 $2^{17k}$ 那么大。
6. 谁找到的，各家一个句式。第二件：Epoch 公司的评测里，Anthropic 的 Claude Opus 4.8，2026 年 8 月 12 日。第三件：盖塞尔（Declan Gessel）用 OpenAI 的 GPT-6 Astra，9 月 5 日，得到的是**超过两倍**的反例，Lean 核过；「要多少倍有多少倍」是后来别人证的，这里的讲法出自布卢姆（Thomas Bloom）的讲解。
7. 三级标题「截至 2026 年 12 月」：已知最小的显式反例约 $1.1\times10^{15}$，至少要几个极小元，都在这里写，带日期。

**例题**：例 1 $C=3$、$P=\{2,3,5,7\}$、$k=4$：$\max A=32768$，$|A|=250$，这时比值还不到 1，看清 $C$ 为什么要大。例 2 第 2 条的四步走完。

**图**：$C=3$ 的那个 $A$，数轴上标出两段，一段里倍数稀，一段里倍数密。

**题目点子**
- 史 ★ **斯特恩的两个数。** 1856 年斯特恩（Moritz Stern）带着学生查到九千，找到 5777 和 5993。查 5993：把要试的 $k$ 减到最少。（查到哪里，各处说法不一，写稿时核。）
- 史 ★ **他第一个认真的问题。** 埃尔德什问：$n$ 个正整数，子集的和两两不同，最大的数至少要多大？1、2、4、8……是最省的吗？$n=3$ 到 6，最小的最大数是 4、7、13、24，已经比 2 的幂省。证明埃尔德什和莫泽的下界 $4^n-1\le3nN^2$（方差法）。
- 史 **康威和盖伊的 161。** 1967 年前后他们造出 9 个数，512 个子集和两两不同，最大的数才 161，比 $2^8=256$ 小得多。照上一题的下界，9 个数至少要 99。中间差着的 62，说明了什么？
- ★ **「且」还是「或」。** $\{1,3\}+\{2,4\}=\{3,5,7\}$，一个合数也没有，只是漏掉了别的素数。有一条定理说，两个集合的和集差不多就是全体素数，这件事做不到。写成「漏掉无穷多素数，或含无穷多合数」，和写成「且」，差在哪里？一份讲解真的写成了「且」。
- 思考 **为什么不会只有一个。** $A=\{a\}$ 时比值小于 2，证明它。$A=\{a,b\}$ 呢，先试几组。
- 思考 **991。** $991n^2+1$ 是不是平方数？从 1 试到一亿亿也没有。可是有，最小的 $n$ 有 29 位。这和 `periodic-continued-fractions` 的 61 是同一件事。「试出来没有」和「证明没有」之间，有时隔着二十九位数。

**误区**：「反例很大，所以猜想差不多是对的」；「电脑试了几十亿个，就等于证了」。

**术语**：不进表。

**史料**：哥德巴赫 1752、斯特恩 1856：OEIS A060003 一类〔搜〕，5777、5993 两百万以内只有这两个，定稿时算过。第二件：arXiv:2608.11941 〔原〕。第三件：https://erdosproblemaday.com/day/488-gessel-counterexample-refereed-and-made-explicit 〔原，工具转述〕。康威、盖伊〔搜〕。

**注意**：哥德巴赫 1752 年 11 月 18 日那封信，`polynomial-rings` p5 用过，问的是另一句话，别从头介绍他。erdosproblems.com 不许这类工具抓取，正文只放链接，不搬它的文字。第 2 条的沃斯滕霍姆定理是 `integral-domains` p6，那里是 $p^2$，这里是 $p^3$，只引。

### 3.33 `abc-conjecture` abc 猜想（第 15 层，约 120 分钟）

**问题**：$2+3^{10}\cdot109=23^5$。三个数互素，和是六百多万，三个数的不同素因数乘起来却只有 15042。1987 年雷萨找到它，到现在还没有更极端的。素因数能少到什么程度？

**主线**
1. `def-radical` 根基 $\operatorname{rad}(n)$：不同素因数之积。质量 $\frac{\ln c}{\ln\operatorname{rad}(abc)}$，雷萨那组是 1.6299。
2. `thm-mason-stothers`（斯托瑟斯 1981、梅森 1984）：系数在 $\C$ 里，$a+b=c$ 两两互素，不全是常数，则最高的次数不超过 $abc$ 不同的根的个数减 1。证法：$W=ab'-a'b$ 不是零，却被 $a$、$b$、$c$ 的重因式整除。证全。点一句：又是「不是零、大小、整除」。特征 $p$ 时不成立，给一个反例。
3. 两个推论，证全：多项式的费马方程在 $n\ge3$ 时没有互素的非常数解；达文波特 1965：$f$ 不是常数、$f^3\ne g^2$ 时，$\deg(f^3-g^2)\ge\frac12\deg f+1$。
4. `thm-abc`：任给 $\varepsilon>0$，有常数 $K$，凡是两两互素的正整数 $a+b=c$，都有 $c\le K\operatorname{rad}(abc)^{1+\varepsilon}$。等价说法：$c>\operatorname{rad}(abc)^{1+\varepsilon}$ 的只有有限组。两种说法等价，证全。$\varepsilon$ 不能去掉：$1+(3^{2^j}-1)=3^{2^j}$，证全。
5. 这条定理这里不证。它有两份来源不同的机器证明，状态链 `machine-checked-proofs` 的表。
6. 由它推出的，每条几行，讲解证三条，其余进题：
   - 指数大的费马方程没有解：取 $\varepsilon=1$，$z^n\le K(xyz)^2<Kz^6$，所以 $n<6+\log_3K$。
   - 非维费里希素数有无穷多（西尔弗曼 1988）：把 $2^n-1$ 写成 $uv$，$u$ 收恰好出现一次的素数。
   - $n!+1=m^2$ 只有有限个解（欧弗霍尔特 1993）：$\operatorname{rad}\le4^nm$，而阶乘长得更快。
7. 它推不出什么，比推出什么更要紧：$n=3$ 的费马（$\operatorname{rad}$ 和 $z^3$ 同阶）；「$n\ge6$ 的费马大定理」要的是 $c<\operatorname{rad}^2$，没有证；没有西格尔零点（要的是对所有数域一致的那种 abc，两家都没有证）。
8. 望月新一那份，一小段：2012 年宣布，2021 年正式发表，关键一步没有得到多数同行认可。abc 有了别的证明，不等于那份对了；那份没被接受，也不影响这两份。
9. 三级标题「截至 2026 年 12 月」：一句加链接。

**例题**：例 1 $(t^2+2)^3-(t^3+3t)^2=3t^2+8$，次数 2 正好取到达文波特的界。用第 2 条说明为什么不能更小。例 2 西尔弗曼的三步走完。

**图**：多项式和整数的对照表，左边「次数」「不同的根」，右边「$\ln c$」「根基」，中间一格写「导数」对「没有」。

**题目点子**
- 史 ★ **做到最省。** 1965 年伯奇、乔拉、霍尔、欣策尔给出 $f=x^6+4x^4+10x^2+6$，$g=x^9+6x^7+21x^5+35x^3+\frac{63}2x$，$f^3-g^2=27x^4+\frac{351}4x^2+216$。从十八次到五次的项全都抵消。验证它。再给 $f$、$g$ 各乘一个数，使系数全是整数，差的次数不变。（4 和 8。）
- 史 ★ **1909 年的一个条件。** 维费里希证明，费马大定理在某种情形下出错，就有 $2^{p-1}\equiv1\pmod{p^2}$。这样的素数只找到 1093 和 3511。有人说「abc 证了，所以这种素数只有有限个」。他推出的其实是哪一句？（1093 的验算归 `primitive-roots`。）
- 史 ★ **用素因数认人。** 75 和 1215 的素因数都是 3、5，76 和 1216 的都是 2、19。只看连着两个数，这样的对子有无穷多，造出一族。看连着三个数，由 abc 只有有限多对。证明几行就够。
- ★ **找错。** 「abc 证明了，所以费马大定理有了新证明。」错在哪两处？
- **连着的满数。** 每个素因数都至少出现两次的数叫幂满数。连着两个的有 8 和 9、288 和 289、675 和 676……（`periodic-continued-fractions` 证过有无穷多对。）由 abc 证明连着三个的只有有限组。（「一组也没有」有人公布过，还没有独立核过，题面照实写。）
- 史 **布罗卡问题。** 1876 年布罗卡问，$n!+1$ 什么时候是平方数。4、5、7 行：$5^2$、$11^2$、$71^2$。用一个比 $n$ 大的素数，说明 $n=8$ 到 20 里哪些一眼就能排除。（只有这三个，2026 年 12 月有了机器证明，它依赖的一条深不等式还没有人审过。）
- 思考 费马-卡塔兰：$\frac1p+\frac1q+\frac1r<1$ 时，互素的 $x^p+y^q=z^r$ 只有有限多组幂。为什么要说「幂的三元组」，不能说「解」？（$1^p+2^3=3^2$。）

**误区**：「不要求互素也行」；「维费里希素数只有有限个」；「质量大于 1 的只有有限组」。

**术语**：进表根基 radical、abc 猜想 abc conjecture、维费里希素数 Wieferich prime、梅森-斯托瑟斯定理 Mason–Stothers theorem。

**注意**：形式导数的法则引 `stepanov-method` 不行，不在链上；多项式的导数在 $\C$ 上就是普通的导数，直接用。2 模 $p$ 的阶在 `cosets-lagrange`，在链上。

**史料**
- 雷萨 1987、马瑟和厄斯特雷 1985：https://en.wikipedia.org/wiki/Abc_conjecture 、https://www.imj-prg.fr/~michel.waldschmidt/articles/pdf/abcEnShort.pdf 〔搜〕；1.6299 算过。
- 达文波特 1965、伯奇等四人：https://projecteuclid.org/journals/tsukuba-journal-of-mathematics/volume-6/issue-2/On-the-difference-f3x-g2x/10.21099/tkbjm/1496159533.pdf 〔搜〕；$f^3-g^2$ 起草、核稿各算过一遍。
- 维费里希 1909、迈斯纳 1913、比格 1922：https://en.wikipedia.org/wiki/Wieferich_prime 〔搜〕。
- 望月那一份：见来源登记。

### 3.34 `schanuel-conjecture` 沙努埃尔猜想（第 18 层，约 115 分钟）

**问题**：$\pi^{\pi^{\pi^\pi}}$ 是不是整数？它约有 $6.66\times10^{17}$ 位，算不出来看。人人都觉得不是。凭什么？

**主线**
1. `def-algebraic-independence` 代数无关；超越次数只当「能挑出几个代数无关的」用，不建一般理论。边界：1 和 $e$ 不是代数无关的，因为 1 是代数数。
2. `thm-schanuel`：$z_1,\dots,z_n$ 在 $\Q$ 上线性无关，则 $z_1,\dots,z_n,e^{z_1},\dots,e^{z_n}$ 里挑得出 $n$ 个代数无关的。这条定理这里不证，状态链 `machine-checked-proofs` 的表。
3. `thm-exp-not-algebraic`：$e^x$ 不是 $\C(x)$ 上的代数函数。设最低次的方程，用 $y'=y$ 求导一比就矛盾。证全。只叙述：函数版的整条 1971 年阿克斯就证了。数的那一版晚了五十多年。
4. 由第 2 条推出，证全：$e$ 和 $\pi$ 代数无关（取 $1$、$i\pi$）；所以 $e+\pi$、$e\pi$、$\frac e\pi$ 都是超越数；$e^e$ 是超越数；开头那座塔是超越数（一层一层加：先 $i\pi,\ln\pi$，再 $\pi\ln\pi$，再 $\pi^\pi\ln\pi$，每加一个，下界多一）。
5. `thm-four-exponentials` 四指数：$x_1,x_2$ 在 $\Q$ 上线性无关，$y_1,y_2$ 也是，则四个数 $e^{x_iy_j}$ 至少一个是超越数。由它推出，证全：$2^t$、$3^t$ 都是整数，则 $t$ 是非负整数。以前要再加上 $5^t$ 才证得出。
6. 奇数点的 $\zeta$ 值：$\pi,\zeta(3),\zeta(5),\dots$ 代数无关。这条定理这里不证。推出 $\frac{\zeta(3)}{\pi^3}$ 是超越数，所以欧拉在偶数点的公式，奇数点没有对应物。只叙述：阿佩里 1978 年的 $\zeta(3)$、2026 年 9 月福赞的 $\zeta(5)$。
7. 它管不到的：欧拉常数 $\gamma$；$e$ 和 $\zeta(3)$ 有没有关系。
8. 三级标题「截至 2026 年 12 月」：一句加链接。

**例题**：例 1 由第 2 条推 $e$、$\pi$ 代数无关，逐步写清「线性无关」怎样验。例 2 那座塔。

**图**：那座塔一层层往上，每层旁边写新添的数和超越次数的下界。

**题目点子**
- 史 ★ **1944 年差的一步。** 阿劳格卢和埃尔德什研究因数特别多的数，猜相邻两个的比总是素数。他们证明，这件事由下面一句推出：$p\ne q$ 是素数，$p^x$、$q^x$ 都是有理数，则 $x$ 是整数。三个素数的版本西格尔知道是对的，两个的他们证不出。用第 5 条补上这一步。（归约〔二，维基条目写明「四指数猜想的一个特例会推出它」〕；维基还记作未解决，正文括注一句。写稿时核 1944 年原文。）
- 史 ★ **希尔伯特排错了队。** 1919 年前后的一次演讲里，他把黎曼猜想、费马大定理、$2^{\sqrt2}$ 是不是超越数排了难易，以为最后一个最难。结果它 1934 年就证了。用第 5 条再证一遍 $2^{\sqrt2}$ 是超越数：取 $x=(\ln2,\sqrt2\ln2)$、$y=(1,\sqrt2)$。（演讲只见一处转述，写稿时核；核不到就写「相传」。）
- 史 ★ **至少一个，是哪一个？** 2000 年里沃阿尔证明，奇数点的 $\zeta$ 值里有无穷多个无理数，却点不出 $\zeta(3)$ 以外的任何一个。2001 年祖迪林说，$\zeta(5)$、$\zeta(7)$、$\zeta(9)$、$\zeta(11)$ 里至少一个。这和「$e+\pi$、$e\pi$ 至少一个超越」是同一种话。第 6 条来了以后，它们还剩什么？（史实〔记〕，写稿时核。）
- **条件读错了。** 「第 2 条说每个 $z_i$ 和 $e^{z_i}$ 都是超越数。」用 $z=1,\,i\pi$ 反驳。
- 回到 `field-extensions` 第 8 题：那里的推理为什么说不出是哪一个？这里凭什么说两个都是？
- 难 $\sin x$ 不是 $\C(x)$ 上的代数函数。
- 思考 **猜一猜哪些管得到。** $e^{\pi}$、$\pi^e$、$\ln2\cdot\ln3$、$\gamma$、$e+\gamma$。哪些由第 2 条是超越数，哪些它一点忙也帮不上？

**误区**：「互不相同就行」（要在 $\Q$ 上线性无关）；「在 $\C$ 上线性无关」；「奇数点没有公式，是因为还没找到」。

**术语**：进表代数无关 algebraic independence、超越次数 transcendence degree、沙努埃尔猜想 Schanuel's conjecture。

**注意**：`field-extensions` 已写完。这节要用的只有代数元、超越元、$\overline\Q$ 是域三样。代数数的 id 标 `field-extensions` 的那一个。

**史料**
- 阿劳格卢和埃尔德什：https://en.wikipedia.org/wiki/Colossally_abundant_number 〔原，维基〕；1944 年原文是扫描图，没有读到。
- 阿佩里归 `transcendental-numbers`，这里不出题。
- 希尔伯特的演讲、里沃阿尔、祖迪林：见题里的标记。

### 3.35 `riemann-hypothesis` 黎曼猜想（第 29 层，约 120 分钟）

**问题**：每两个相邻的立方数之间，总有素数吗？1 到 8 有，8 到 27 有，一直试下去都有。1937 年英格姆只能说「从某处起总有」，说不出从哪里起。换成平方数呢？

**主线**
1. 定理卡片 `thm-riemann-hypothesis`：$\zeta(s)=0$、$0<\operatorname{Re}s<1$，则 $\operatorname{Re}s=\frac12$。这是定理，这里不证。它靠的是机器核过的证明，状态在最后一条。
2. 舍恩菲尔德 1976 年：由它推出 $x\ge73.2$ 时 $|\psi(x)-x|<\frac{\sqrt x\ln^2x}{8\pi}$。只叙述。
3. `thm-primes-between-cubes`：每两个相邻的立方数之间都有素数。证全：$n\ge12$ 由第 2 条推出，要扣掉 $\psi(y)-\theta(y)\le\ln4\,(\sqrt y+\sqrt[3]y\log_2y)$；$n\le11$ 逐个列素数。
4. `thm-mills`（米尔斯 1947）：有一个数 $A$，使 $\lfloor A^{3^n}\rfloor$ 全是素数。由第 3 条造出 $A$，证全。最小的 $A=1.3063778838\ldots$，2005 年算出来时写着「假定黎曼猜想」。
5. 它怎样被形式化：Mathlib 的定义逐个条件读（回指 `machine-checked-proofs`）。`thm-mathlib-zeta`：Mathlib 的 $\zeta$ 就是本站的 $\zeta$。它由 $\vartheta$ 函数的积分定义；$\operatorname{Re}s>1$ 时等于级数，$s\ne1$ 处全纯，再由 `identity-theorem`。证全。
6. 另两张卡片：`thm-grh-dirichlet`（狄利克雷 $L$ 函数，GRH）、`thm-erh`（所有数域的戴德金 $\zeta$ 函数，ERH）。说一句，有的书两个缩写叫法相反。
7. 现在成了定理的旧话，挑三条展开，其余一句带过：
   - 罗宾 1984：$n>5040$ 时 $\sigma(n)<e^\gamma n\ln\ln n$。5040 是最后一个例外。
   - 巴赫 1990：模 $p$ 最小的非剩余小于 $2\ln^2p$；米勒检验试到 $2\ln^2n$ 就够。同一个出处。回答 `quadratic-residues`、`primality-testing` 留下的问题。
   - 欧拉的便利数就是那 65 个（温伯格 1973）。
   - 一句带过：胡利 1967 年由 ERH 推出阿廷的原根猜想，连比例都对。
8. 证明的思路，说得清的部分，写明「这不是证明」：只管住一边就够（回指 `zeros-and-primes` 的单边那条）；一个不是零的整数，大小对整除（回指 `mertens-theorems#thm-mertens-first`）；函数域上怎样赢（回指 `stepanov-method`）。一张对照表：曲线上的点对素数，零点对整除，高阶零点对——整数不能求导，缺的就是它。两份证明各自怎样补上重数，只说名字。
9. 三级标题「截至 2026 年 12 月」：三问三答，各一句。核过没有：核过，两份来源不同的证明，都有几组人独立重跑。读懂没有：没有查到谁说自己读懂了全文。奖给没给：没有，克雷研究所说从宣布到严格的人类理解，路会很艰难。人名和细节链 `machine-checked-proofs` 的表。

**例题**：例 1 $n=12$：$12^3$ 到 $13^3$ 长 469，两头的误差合起来 202.3，再扣 265.0，还剩 1.6。刚好够。$n=11$ 就不够，所以要列素数。例 2 同样的办法放到 $n^2$ 和 $(n+1)^2$ 之间：$n=12$ 时区间长 25，误差已经是 25.4，再往后越差越多。黎曼猜想管得到立方，管不到平方。

**图**：区间长度和误差的两条曲线，立方的一幅在 $n=12$ 处交叉后越离越开，平方的一幅反过来。

**题目点子**
- 史 ★ **朗道的四个问题。** 1912 年朗道在剑桥的大会上说，四个问题以当时的办法攻不动：每个大偶数是两个素数之和；相差 2 的素数有无穷多对；相邻两个平方数之间有素数；$n^2+1$ 型的素数有无穷多。如今黎曼猜想有了机器核过的证明，这四个解决了几个？一个也没有。拿第三个，用例 2 的办法说明差在哪里。换成 $n^{2.1}$ 和 $(n+1)^{2.1}$ 呢？（行，可是 $n$ 要大到七十多位。）
- 史 ★ **5040 又来了。** `arithmetic-functions` 里柏拉图的城邦有 5040 户。$n\ge3$ 时，不守罗宾不等式的只有 26 个数，最大的正是 5040。找出 100 以内的那些，看出它们的样子。拉加里亚斯 2002 年换了一个写法，不用 $\gamma$：哪一个 $n$ 贴得最近（按比值，是 12）？
- 史 ★ **假定二字划掉了。** 前四个米尔斯素数是 2、11、1361、2521008887。由它们夹出 $A$ 的前十位。2005 年为什么非「假定黎曼猜想」不可？（要保证每一步的区间里都有素数。）
- 史 **65 个，两百多年。** $n$ 写不成 $ab+bc+ca$（$0<a<b<c$），就叫便利数。筛出 100 以内的。欧拉找到 65 个，说没有了。这句话 1973 年变成「假定广义黎曼猜想就对」，现在呢？（18518809 那件事归 `binary-quadratic-forms`，这里不再出现。）
- 史 **循环到底。** $\frac1p$ 的循环节恰有 $p-1$ 位的素数，到一百万占 37.58%。阿廷 1927 年给哈塞写出的常数是 0.37396。由哪几个互相独立的条件乘出这个数？现在凭什么说它是定理？（`direct-products` p4、`subgroups` p4 问长度，这里问占几成。）
- 思考 **只差一个字。** 黎曼猜想说零点都在线上。它说没说零点都是单的？2026 年 8 月有一条结果说至少三分之二的零点「既单又在线上」。黎曼猜想有了证明以后，它还剩什么没有被盖过？

**误区**：「黎曼猜想证了，素数就有公式了」；「哥德巴赫、孪生素数跟着就解决了」；「破解密码会变容易」（它不给分解的办法）。

**术语**：进表黎曼猜想 Riemann hypothesis、广义黎曼猜想 generalized Riemann hypothesis（GRH）、扩展黎曼猜想 extended Riemann hypothesis（ERH）、米尔斯常数 Mills' constant。名字照旧叫「猜想」，克雷研究所、Mathlib、各家核查页都还这样叫，第一次出现说一句。

**史料**：朗道的四个问题现在的状态：https://mathworld.wolfram.com/LandausProblems.html 〔原，2026-12 版：平方数之间、$n^2+1$ 仍没有证明；它没有写哥德巴赫和孪生素数的状态，另查，也没有查到证明〕。米尔斯、考德威尔和程：https://cs.uwaterloo.ca/journals/JIS/VOL8/Caldwell/caldwell78.html 〔搜〕。便利数：https://mathworld.wolfram.com/IdonealNumber.html 〔原，2026-12 版写表是全的；只要狄利克雷 $L$ 函数的那一种〕。罗宾、拉加里亚斯两条不等式，萨瑟兰的核查页有〔原〕。阿廷：https://mathworld.wolfram.com/ArtinsSecondConjecture.html 〔原，2026-12 版〕，维基条目还写未解决，正文说明一句。阿廷对哈塞说出猜想的日期〔搜〕。

**篇幅风险**：高。第 7 条只展开三个；超了先砍第 5 条的证明，挪进难题。


### 3.36 共用的一张表（放在 `machine-checked-proofs` 末尾）

标题「截至 2026 年 12 月」，按日期排，不按公司排。写稿、审查前照来源登记再核一遍。全领域会过时的状态只写在这里。

| 说了什么 | 谁，用什么，哪天 | 机器核过没有 | 有没有人读懂 | 本站在哪里 |
| --- | --- | --- | --- | --- |
| 费马大定理有了整份形式证明（定理是 1995 年的，新的是核查） | Anthropic 的内部模型，没有署名，9 月 4 日 | 核过，巴扎德、萨瑟兰 | 定理早有人懂；没查到谁通读过这份代码 | 本节 |
| 倍数的密度能涨到两倍以上，埃尔德什 1961 年的猜想不成立 | 盖塞尔用 OpenAI 的 GPT-6 Astra，9 月 5 日 | 核过，第三方重跑 | 有，布卢姆写了讲解 | `machine-found-counterexamples` 证全 |
| $\zeta(5)$ 是无理数 | 福赞，9 月 17 日 | 核过，Lean、Isabelle 各有 | 有，卡勒加里写了讲解 | `schanuel-conjecture` |
| 没有朗道-西格尔零点 | OpenAI 的内部模型，没有署名，10 月 6 日 | 核过，三家 | 有，好几位数学家写了短证明 | `no-siegel-zeros` 证全 |
| $\pi$ 的无理指数是 2 | 同上，10 月 6 日 | 核过，三家 | 没看到人写的讲解 | `transcendental-numbers` |
| 倒数和发散的正整数列，含任意长的等差数列 | 同上，10 月 6 日 | 核过，两家 | 没查到 | `primes-in-progressions` |
| 高斯素数上，步长有限走不到无穷远 | 同上，10 月 6 日 | 核过，两家以上 | 没查到 | 只在这里 |
| 黎曼猜想；狄利克雷 $L$ 函数的广义黎曼猜想 | Anthropic 的阿尔珀格和 Claude，11 月 20 日 | 核过，萨瑟兰、鲁宾斯坦等；Lean 官方只为黎曼猜想那一条发过声明 | 没查到谁说读懂了全文 | `riemann-hypothesis` |
| 所有数域的扩展黎曼猜想 | OpenAI，没有署名，12 月 12 日；Anthropic 的阿尔珀格和一位匿名同事用 Claude，12 月 14 日 | 两份都核过 | 同上 | `riemann-hypothesis` |
| abc 猜想 | 同上两家，同样两天 | 两份都核过 | 同上 | `abc-conjecture` |
| 沙努埃尔猜想；$\pi,\zeta(3),\zeta(5),\dots$ 代数无关 | OpenAI，没有署名，12 月 12 日 | 核过，两家 | 同上 | `schanuel-conjecture` |
| BSD 猜想里「秩等于零点阶数」那一部分，有理数域上的椭圆曲线 | OpenAI，没有署名，12 月 19 日 | 核过，萨瑟兰、麦卡锡 | 同上 | `congruent-numbers` |
| BSD 猜想里首项系数的公式，连同沙群有限，有理数域上的椭圆曲线 | OpenAI，没有署名，12 月下旬（文稿署 25 日） | 核过，萨瑟兰、鲁宾斯坦 | 同上 | `congruent-numbers` |

表下面三句：

- 同行评审：上面各行都没查到。这批里查到的唯一一篇评审过的，是谷歌 DeepMind 的 AlphaProof Nexus，2026 年 10 月登在《科学》上：353 道埃尔德什的题，它解出 9 道。
- 克雷研究所 12 月 23 日的声明把黎曼猜想和 BSD 猜想并列，说通往严格的人类理解的路会很艰难。没有说接受，也没有说不接受。
- 「核过」说的是：这串符号照规则推出了这句命题，命题的写法来自公共的库。它不说有人懂，也不说审过稿。

---

## 4. 和已写小节的衔接，旧句子要改的

### 4.1 要改的旧句子

照来源登记的等级逐条对过清点稿。**真正要改的只有两处。**

| 位置 | 现在说 | 改成 | 什么时候 |
| --- | --- | --- | --- |
| `analysis/euler-maclaurin/lesson.md:317` | $s$ 是 3, 5, 7, … 时，「到今天也没有人找到这样的式子」 | 「$s$ 是 3, 5, 7, … 时没有这样的式子：$\frac{\zeta(3)}{\pi^3}$ 这类比值都是超越数，见[沙努埃尔猜想](lesson:math.number-theory.schanuel-conjecture)。」只当旁白，不影响前置 | `schanuel-conjecture` 写成以后。动正文，退回 `written` 随批复核 |
| `docs/decisions/batch-33-fields-galois.md` 的 `field-extensions` 第 8 题（$e+\pi$、$e\pi$） | 「到今天没有人知道是哪一个」 | 已写完，不用再改：题留着，说明初等的论证只给得出「至少一个」，第（4）问讲沙努埃尔猜想，带着 2026 年 12 月的状态 | 状态变了，照来源登记 1.12 改第 3 级提示末尾两段 |

### 4.2 不用改，愿意的话加个日期的

| 位置 | 说什么 | 2026 年 12 月的情况 |
| --- | --- | --- |
| `analysis/limsup-liminf/problems.yaml:31`、`:77` | 孪生素数没人证出来；246 | 仍对。更小的数都没有独立核过 |
| `logic-sets/propositions/lesson.md:40` | 哥德巴赫没人证明，也没人推翻 | 没查到证明 |
| `logic-sets/quantifiers/problems.yaml:102` | 欧拉的等幂和，$n\ge6$ 没有反例 | 仍对。2026 年 12 月有人把一个六次方写成六个六次方之和，那不是反例 |
| `linear-algebra/orthogonal-matrices/problems.yaml:84` | 平方数的三阶幻方 | 有自称证明的预印本，没查到被接受 |
| `analysis/power-series-theory/problems.yaml:64、114`，`calculus/limits-at-infinity/problems.yaml:87、100、104` | $\pi$ 的数字 | 仍不知道 |
| `abstract-algebra/irreducibility/problems.yaml:639` | $x^2+1$ 取不取得到无穷多个素数 | 仍不知道 |
| `cosets-lagrange` p7、`cyclic-groups` p7、`ideals` p4、`divisibility` p8 | 分解、离散对数没有快的办法 | 仍对。2026 年 11 月有人公布过更快的分解算法，没查到独立核查，即使对也不是多项式时间 |
| `divisibility/problems.yaml:194` | 最大的素数几乎都是梅森数 | 没查到 2024 年 10 月以后的新纪录 |

### 4.3 写成以后回填链接的

| 旧句子 | 由哪节补上 |
| --- | --- |
| `analysis/subsequences` p8：渐近分数满足 $\lvert q\pi-p\rvert<\frac1q$ | `continued-fractions#thm-convergent-error` |
| 同一题：$\pi$ 是无理数 | `transcendental-numbers#thm-pi-irrational` |
| `representation-theory/matrix-lie-groups` p1：相邻两个分母不会都是偶数 | `continued-fractions#thm-convergent-determinant` |
| `linear-algebra/quadratic-forms` p1：163，「要用到数论，这里不讲」 | `binary-quadratic-forms#thm-prime-values`，只管 40 个素数那一半；$e^{\pi\sqrt{163}}$ 仍不讲 |
| `abstract-algebra/direct-products` p6（3）：哪些 $n$ 使 $\Z_n^\times$ 循环，只有一半 | `primitive-roots#thm-primitive-root-classification` |
| `representation-theory/schur-lemma` p4：末位 7 的素数无穷多；`abstract-algebra/irreducibility` p8：一次的情形 | `primes-in-progressions#thm-dirichlet-primes` |
| `analysis/rearrangement` p8：二重级数换序 | `dirichlet-series` 第 3 条 |
| `complex-analysis/gamma-continuation` p1：$\Gamma$ 处处不为 0 | `zeta-functional-equation` 第 5 条 |
| `logic-sets/quantifiers` p2：两个立方数之和不是立方数 | 这里也不证，可链 `rational-points#thm-fermat-last` |
| `physics/thermal-physics/bose-einstein-condensation`：2.612 | 可加一句旁白链 `zeta-functional-equation` |

### 4.4 别的决定稿

- `finite-fields` p5 数不可约多项式，就是莫比乌斯反演。它已写完，`arithmetic-functions` 写好以后互相回指。
- `field-extensions` 第 5 题是刘维尔 1844 年（稿子里还讲了罗特 1955 年），第 8 题是 $e+\pi$ 和 $e\pi$。`transcendental-numbers` 都让开，只回指。
- 形式导数有三处：`polynomial-congruences`（整系数）、`stepanov-method`（特征 $p$ 的域）、抽象代数 `splitting-fields`（已写完）。互不在链上，各自定义，说法照它对齐。
- 计算机的 `security` 讲 RSA 的实际用法、迪菲-赫尔曼、签名。写到那里时，数学部分引 `integer-factorization#thm-rsa-correct`。

---

## 5. 术语和记号

进表的词写在各节的「术语」一行。下面是全领域统一的约定和会撞的名字。

**人名**：莫比乌斯（全站 102 处这样写，「默比乌斯」5 处，用前者）、梅滕斯、朗道（Edmund Landau，和物理的 Lev Landau 同名，第一次出现写全名）、阿达马、海尔布龙（Hans Heilbronn）、格尔丰德（Alexander Gelfond）、盖尔范德（Israel Gelfand，不是同一个人）、施奈德、沃斯滕霍姆、沃林（「华林问题」括注一次）、阿尔珀格（Levent Alpöge）、塞尔诺（Luke Sernau）、萨瑟兰（Andrew Sutherland）、鲁宾斯坦（Michael Rubinstein，切比雪夫偏差那篇和核查 Lean 的是同一人）、萨瓦（John Savva）、麦卡锡（Jack McCarthy）。

**会撞的名字**

| 名字 | 怎样分开 |
| --- | --- |
| 狄利克雷素数定理 | 「狄利克雷定理」已指傅里叶级数的收敛 |
| 狄利克雷特征标 | 「特征」是环的特征 |
| 高斯引理 | 二次剩余这条的术语 id 写 `gauss-lemma-residues`；`irreducibility` 另有一条讲本原多项式 |
| 指标、指数、无理指数 | 离散对数；子群的指数；$\mu(\alpha)$ |
| 原根、本原元、单位根 | 模 $n$ 的；有限域的；复数的 |
| 同余数 | 和「同余」没有关系 |
| 代数数、超越数 | `transcendental-numbers` 自己下定义、用本领域的 id；`schanuel-conjecture` 链上两处都有，标抽象代数 `field-extensions` 的 id |
| 根基 $\operatorname{rad}(n)$ | 和根式、代数里的根都不是一回事 |
| 内核 | 证明核查程序的；和同态的「核」分开 |
| 便利数 | 不写「方便数」 |
| GRH、ERH | 本站 GRH 只指狄利克雷 $L$ 函数，ERH 指戴德金 $\zeta$ 函数；有的书相反 |

**记号**

- 对数一律 $\ln$。引英文文献里的 $\log$ 都换掉。
- 因数个数 $\tau(n)$，不写 $d(n)$。高斯和写 $G$。拉马努金的 $\tau$ 函数不出现。
- $\varphi$ 是欧拉函数。黄金比写成 $\frac{1+\sqrt5}2$，不起字母。
- $\mu(n)$ 是莫比乌斯函数，$\mu(\alpha)$ 是无理指数；同一节里不同时出现。高斯引理里数「超过一半」的个数用 $m$。
- 三个 $\theta$：切比雪夫 $\theta(x)$，雅可比 $\vartheta(x)$，黎曼-西格尔 $\theta_{\mathrm{RS}}(t)$。
- $\Lambda(n)$ 是冯·曼戈尔特函数，$\Lambda(s)$ 是完备化的 $\zeta$；两个同在 `zeta-functional-equation` 时说一句。
- $\pi(x)$ 和圆周率同页出现时，在第一次写 $\pi(x)$ 的地方说一句。
- $[a_0;a_1,a_2,\dots]$ 是连分数，部分商不加方括号，免得和剩余类 $[a]$ 混。
- $\left(\frac ap\right)$ 第一次用提醒一句不是分数。
- $v_p(n)$ 叫「$n$ 含 $p$ 的次数」。$\Z_p$ 一直是模 $p$ 的剩余类环，不当 $p$ 进整数。
- 数论惯用的 $e(x)=e^{2\pi ix}$ 不用，和自然对数的底太容易混。
- 大 O 写 $O(\cdot)$ 和 $\ll$，常数依赖什么写成下标：$O_q(1)$、$\ll_\varepsilon$。$\N$ 含 0，正整数写 $\N^+$。
- 没有西格尔零点的证明里，特征标的模数用 $q$，大的惰性素数用 $\ell$，别用同一个字母。

---

## 6. 要用户定的

**第 1 条　35 个小节 id，连同新领域 `math.number-theory`（撤不回）**

- 甲（推荐）：全建，清单就是 1.1 的表。
- 乙：想少一点，只能从没有后续的 11 节里删（2.3 最后一条）。建议的次序：先删 `integer-factorization`（少了 RSA 怎样被攻破）、`bounded-prime-gaps`（少了张益唐）、`equidistribution`，各省两小时左右；再考虑 `sums-of-squares`、`machine-found-counterexamples`。你点名的连分数、西格尔零点、AI 几节都不在建议删的里面。
- 可以先点头一部分：前三波 15 节，27 小时，读完已经有连分数、互反律、直角三角形的面积、$e$ 和 $\pi$。id 是一次定还是分两次定，不影响写。

**第 2 条　机器核过、还没有人读懂的结果，当定理用还是当猜想写**

说的是黎曼猜想、abc、沙努埃尔、BSD（有理数域上，秩和首项系数两部分）。都有 Lean 证明，都有至少两家独立重跑通过。都没有同行评审，也没查到谁说自己读懂了全文。

- 甲（推荐）：当定理用。放进定理卡片，写「这是定理，这里不证」，紧跟一句「有机器核过的证明」；由它推出的，写「现在也当定理用」。本站自己证全的定理，一条也不靠它们。好处是读者能亲手用上：相邻立方数之间总有素数，157 一行就知道，$e+\pi$ 是超越数。代价是万一哪一条将来查出错，要照来源登记回头改几节的说法，改得动，不用改 id。
- 乙：当猜想写。只说「有人公布，机器核过」，由它推出的一律写「假如它对」。更稳，可是段八六节的味道会淡一半，而且一两年后多半要整个改回来。

---

## 7. 不写的，以后再加

- **圆法与罗特定理**：可以叫 `circle-method`，前置 `equidistribution`，约 115 分钟。证全罗特定理，叙述维诺格拉多夫的三素数定理。
- **$p$ 进数**：12-30 收进补稿的 `p-adic-numbers`，接在 `polynomial-congruences` 后面。用户没有批准补稿以前，仍算不写。
- **本原集的那条猜想**（埃尔德什第 1196 题，2026 年 4 月）：只用 $\Lambda$ 和一点概率，能证全，可以接在 `mertens-theorems` 后面当一节。
- **子集和互异**（埃尔德什第 1 题的反例）：线性代数就够，约 100 分钟。证明里有一步文献引用要自己补，先没有放。
- 单位距离、整数的和积、希尔伯特第十问题、椭圆曲线秩的纪录：这批只在表外提到，不写。后两件的现状在来源登记 1.24、1.20：第十问题在有理数上有人公布了否定的回答，还没有评审；秩的纪录是至少 32。
- 阿达马乘积、复的斯特林公式、显式公式的证明：要两节整函数，归复分析更合适。

---

## 8. 没查到、写稿时要核的

**史实和数，写稿前要开原文的**（各节里标〔搜〕〔记〕的都要核，这里只列答案靠着它、或者最容易错的）：

- 祖冲之的年长 $\frac{14423804}{39491}$、月长 $\frac{116321}{3939}$〔记〕：两数相除恰是 $12+\frac{144}{391}$，对得上，《宋书》卷十三里找原文。
- 巴歇「从 1 试到 325」、巴歇写没写过 $y^2=x^3-2$ 的倍点：没有出处。
- 高斯《算术研究》第 129 条的原话；高斯日记、阿贝尔和雅可比 1828 年的原页、布卢姆 1981 年的论文：都没有打开。
- 勒让德 1808 年那条断言的原话：查迪克森《数论史》卷一。
- 梅纳德 $k=5$ 的多项式：凭记忆写的，算出的分数对得上，核 arXiv:1311.4600。
- 斯捷潘诺夫方法的两份底本：没有读，常数照 3.23 第 5 条自己推满。
- 切比雪夫自己的常数 0.921、1.106；第 $10^{12}$ 个素数；戈德菲尔德的 $\frac1{55}$；张益唐的 2022 次方；沙米尔等人的电话扑克；葛立恒的悬赏这半年有没有人做掉。
- 阿劳格卢和埃尔德什 1944 年第 455 页的归约：只见维基转述，原文是扫描图。「所以他们的猜想现在成立」没有查到有人公开写过。
- 希尔伯特那次演讲只见一处转述；高斯「像闪电一样」的原话没有核到。

**数学上还差一点的**

- 椭圆曲线加法的结合律：`elliptic-curves` 里照旧只叙述。用理想的乘法有不长的完整证明，要先学抽象代数的 `ideals`，放在补稿的 `elliptic-group-law`。
- 「三页」的短稿到底略去了哪几步：巴雷托的原件读不到，写稿时拿公开的几份逐条对。
- `machine-found-counterexamples` 第 4 条最后一步（不引梅滕斯的那个下界）是查证时自己补的，三份稿子各推过一遍，写稿时再推一遍。

**没有做的**：没有自己编译任何一份 Lean 证明，「核过」都是读别人公开的核查页和日志。X 上的帖子一条没读。erdosproblems.com 不许这类工具抓取，没有读，写稿的会话也别去抓。

---

## 9. 核稿意见怎样处理的

两份核稿。数学和依赖那份：「必须改」34 条，「可改可不改」16 条。读者和 AI 分寸那份：「必须改」13 条，「可改可不改」11 条，外加两张换题的表。下面没有列的，全部照改。

### 9.1 改了的大处

- **式子、条件**：$1-\sqrt2+\sqrt3-\cdots$（原来写成收敛的那一串）；「西格尔的界更强」说反了；盖尔范德那题的理由；$\theta(x)<x\ln4$ 的证明；立方数从 $n=12$ 起；罗宾的例外写明 $n\ge3$；引理的条件补全（无理数、$p\ne q$、$w_n\ge0$、特征 0、$\alpha>0$）。
- **「证全」缺的步子**：梅滕斯的常数绕开 $\int e^{-u}\ln u$；实本原特征标证全；单纯形上的积分公式；行列式那一步的两句线性代数。
- **结构**：加 `congruent-numbers`；`machine-checked-proofs` 换前置；形式导数就地讲，四节不再等没写完的 `splitting-fields`；四处「见后半」都有了落点。
- **开头**：互反律换成斐波那契数，筛法换成奔腾芯片，函数方程换成「凭什么说恰好」，黎曼猜想换成立方数，反例那节换成三件「试了都对」。
- **口径**：状态只写一张表；各家同一个署名格式；「本站作者也是 Anthropic 的模型」不对，改成文字由 Claude 起草；阿廷猜想走胡利 1967 年加 ERH 这条路。
- **历史题**：每节至少 3 个。平的题换掉十几道。

### 9.2 没有照办、或只照办一半的

1. **$\Lambda$ 放哪一节，两份意见相反。** 读者那份要放到 `chebyshev-estimates`，嫌第一节里它没来由。没有照办，留在 `arithmetic-functions`：`dirichlet-series` 也要 $\Lambda$，可它不在 `chebyshev-estimates` 后面。嫌没来由这一点对，改了讲法：从「$\ln12$ 由素因数各出一份凑成」问起。
2. **状态句写成「黎曼猜想是定理」。** 只照办一半。收成两句、不写会过时的话，照办。直说「是定理」没有照办：读者可能只看见这一句，应当当场知道靠的是机器核过的证明。这样写同样不会过时。
3. **西格尔零点的开头「换一个数，能不能连着一百万个？假如能，就有一个零点贴在 1 旁边」。** 用了这个开头，改了后半句。$D$ 取得极大，中国剩余定理随手就造得出连着一百万个惰性素数，和零点无关。要和 $|D|$ 的大小比。
4. **`partial-summation` 换成高斯数圆里的格点。** 没有照办：`euclidean-domains` p2 用的就是那张表，连半径都一样。改用数学那份给的阿罗的 3003 个分数。
5. **`primitive-roots` 换成 ENIAC 反复乘 23。** 只用了后半（模 $2^{31}-1$、乘 16807）。前半是 `finite-abelian-groups` p3 的原题，正好是本节的前置。
6. **`periodic-continued-fractions` 换成婆什迦罗解 61。** 路子照用，数换成 109。例 1 已经写出 29718 和 1766319049，再问 61 等于抄答案。
7. **BSD 放哪里。** 数学那份说在 `elliptic-curves` 末尾写一段就行，读者那份要单独一节。照后者。另外补了两处：前置加 `cosets-lagrange`；写明「乘积涨得多快」是比「秩等于零点阶数」更强的一句话，别当成已经证了。
8. **高斯素数护城河放进 `chebyshev-estimates` 的题。** 没有照办：高斯素数不在它的链上。只留在 3.36 的表里，那道题换成「$n!$ 会不会是平方数」。
9. **「至多还有一个」归 `siegel-zeros`。** 数学那份这样派，可是 `siegel-zeros` 的开头按读者那份换掉了。改归 `no-siegel-zeros`，放在收尾。
10. **`quadratic-reciprocity` 里给勒让德补窟窿的那道，两份都没有核过原书。** 证法重推过，成立，留着；条目和界写稿时对原书。
11. **每节补到 6 个题目点子。** `sieve-methods` 是 5 个，没有硬凑。
12. **起草稿的精简版（后半 16 节）。** 不用。斯捷潘诺夫一删，「同一个想法从曲线搬到整数」的线就断了。想精简，照第 6 节乙。
13. **$-1848$ 要写一句和便利数的关系。** 换了个办法：最小分裂素数的纪录里去掉它，免得绕。

### 9.3 三处最难讲，怎样不变成堆公式

- `no-siegel-zeros`：先把 `mertens-theorems` 那个 $n!$ 的证明摆出来，三句话：大小、整除、不是零。然后只问「换哪一个整数，就只数得到惰性素数」。每一步都标明是三句里的哪一句。
- `prime-number-theorem` 的纽曼那条：先拿有限区间的积分画围道，再说为什么右边半圈和左边半圈各小在哪里。
- `machine-checked-proofs`：不讲软件怎么用。全节只有一个问题：错能从哪几处进来。
