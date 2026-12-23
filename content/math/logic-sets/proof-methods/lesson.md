---
id: math.logic-sets.proof-methods
title: |
  反证法与证明方法的选择
goal: |
  会用反证法证明命题，并按命题的形式选择直接证明、证明逆否命题或反证法，写出完整的论证。
prerequisites: [math.logic-sets.nested-quantifiers, math.logic-sets.direct-proof]
minutes: 37
summary: |
  $\forall\exists$型命题先任取、再构造；反证法设结论不成立，推出矛盾。
status: reviewed
---

## 这一节要回答的问题

分数$\frac{1393}{985}$的平方，和$2$只差$\frac1{970225}$，约百万分之一。分母再取大一点，会不会碰上一个分数，平方恰好等于$2$？

分数有无穷多个，一个一个试，永远试不完。素数也一样：已经找到再多的素数，也说明不了后面还有没有。「没有这样的分数」「素数没有尽头」，这样的话怎样证明？拿到一个命题，又怎样挑一种证法？

## 讲解

### 先任取，再构造

先看「对每个……都有……」这一类命题该先做什么，后做什么。例如下面这一个，$\varepsilon,\delta$都在实数里取值：

$$
\forall\varepsilon>0,\ \exists\delta>0,\ \forall x\in\R,\quad |x|<\delta\Rightarrow|3x|<\varepsilon .
$$

证明分三步：

- 先任给${\varepsilon>0}$。
- 再取${\delta=\frac\varepsilon3}$，它是正数。
- 最后任取满足${|x|<\delta}$的实数$x$，则${|3x|=3|x|<3\delta=\varepsilon}$。

次序照[多重量词](lesson:math.logic-sets.nested-quantifiers)里的读法：量词（quantifier）从左往右读，后面的变量可以依赖前面的。$\delta$写在$\varepsilon$后面，所以先任给后者，再用它造出前者。$x$在最后，等$\delta$取定再任取。

每一层照[直接证明与逆否证明](lesson:math.logic-sets.direct-proof)的办法。遇到:term[全称量词]{id="math.logic-sets.universal-quantifier"}（universal quantifier）就任取一个，遇到:term[存在量词]{id="math.logic-sets.existential-quantifier"}（existential quantifier）就造出一个。

${\delta=\frac\varepsilon3}$是从结论往回推出来的：要${|3x|<\varepsilon}$，只要${|x|<\frac\varepsilon3}$。取得更小也行，比如${\delta=\frac\varepsilon4}$。造出的$\delta$只要够用，不必最大。

次序不能反过来。先取定$\delta$，再让$\varepsilon$任意，证的就成了${\exists\delta>0,\ \forall\varepsilon>0,\ \cdots}$。这句话是假的：不管先取定的正数$\delta$是多少，都取${\varepsilon=\delta}$，${x=\frac\delta2}$。这时${|x|<\delta}$，可${|3x|=\frac32\delta>\varepsilon}$。

以后数学分析里证一列数趋于一个数，也是这三步。先任给${\varepsilon>0}$，再找出正整数$N$。最后任取第$N$项后面的一项，验证它和那个数相差小于$\varepsilon$。

### 反证法

回到开头的分数。平方恰好是$2$的正数只有$\sqrt2$，所以要证的是$\sqrt2$不等于任何分数。

「不等于」没法拿来算。反过来设$\sqrt2$是有理数，就有了等式${\sqrt2=\frac pq}$，可以平方、看奇偶。要是由此推出了矛盾，这个假设就站不住。

::anchor{id="def-proof-by-contradiction"}
要证命题$P$，先假设$P$不成立，即$\neg P$成立，由此推出某个命题$R$和它的:term[否定]{id="math.logic-sets.negation"}（negation）$\neg R$都成立，从而断定$P$成立，这种证法叫作:term[反证法]{id="math.logic-sets.proof-by-contradiction"}（proof by contradiction）。

读法：先当结论不成立，一路推到自相矛盾，就知道它只能成立。

为什么这样证是对的：由$\neg P$推出了${R\land\neg R}$，即${\neg P\Rightarrow(R\land\neg R)}$成立。由[命题与逻辑联结词](lesson:math.logic-sets.propositions#thm-contradiction)里的定理，${R\land\neg R}$总是假的。要是$\neg P$为真，这个:term[蕴含]{id="math.logic-sets.implication"}（implication）就是条件真、结论假，不能成立。所以$\neg P$为假，$P$为真。

边界情况：假设的必须是结论的准确的否定。要证${\forall x\in A,\ S(x)}$，该假设${\exists x\in A,\ \neg S(x)}$。假设成${\forall x\in A,\ \neg S(x)}$，推出矛盾只说明了${\exists x\in A,\ S(x)}$，证不出「每个都满足」。否定照[全称量词与存在量词](lesson:math.logic-sets.quantifiers#thm-quantifier-negation)和[多重量词](lesson:math.logic-sets.nested-quantifiers#thm-nested-negation)里的定理写。

写的时候常这样开头：「反证：设……」或「用反证法。假设……」。推出$R$和$\neg R$以后，写「……，矛盾」。

::anchor{id="thm-sqrt2"}
**定理**　$\sqrt2$是无理数。

:::proof
**证明**：反证：设$\sqrt2$是有理数。每个正有理数都能写成既约分数，这是中学学过的事实。既约分数的分子、分母是正整数，除了$1$没有别的公共正因数。${\sqrt2>0}$，所以可设${\sqrt2=\frac pq}$，$p,q$就是这样的两个正整数。

平方得${p^2=2q^2}$，所以$p^2$是偶数。由[直接证明与逆否证明](lesson:math.logic-sets.direct-proof)的例 1，$p$是偶数。

设${p=2k}$，$k$是正整数。代入得${4k^2=2q^2}$，即${q^2=2k^2}$。同样，$q$也是偶数。

于是$2$是$p,q$的公共正因数，和「除了$1$没有别的公共正因数」矛盾。这一句就是定义里的$R$。
:::

这就回答了开头的第一个问题。分母取得再大，也没有分数的平方恰好是$2$。像$\frac{1393}{985}$这样的分数可以差得很少，却总要差一点。

### 素数有无穷多个

「素数有无穷多个」正好用反证，下面证法的想法出自古希腊的欧几里得（Euclid）。先证一个要用到的事实。

::anchor{id="thm-prime-divisor"}
**定理**　每个大于$1$的整数$m$都有素因数，也就是说，有素数整除$m$。

:::proof
**证明**：看$m$的大于$1$的正因数，里面至少有$m$自己。它们都不超过$m$，只有有限个。有限个整数（至少一个）里有最小的，把这个最小的记作$d$。

若$d$不是素数，它就有正因数$a$满足${1<a<d}$。因数的因数还是因数，所以$a$也整除$m$。它大于$1$，却比$d$小，和$d$最小矛盾。所以$d$是素数，它就是$m$的素因数。
:::

::anchor{id="thm-infinitely-many-primes"}
**定理**　素数有无穷多个。

:::proof
**证明**：反证：设素数只有有限个，全部列出是$p_1,p_2,\dots,p_k$。令

$$
N=p_1p_2\cdots p_k+1 .
$$

$2$是素数，所以至少列出了一个，${N>1}$。每个大于$1$的整数都有素因数，$N$也有。素数都已列出，这个素因数是其中的某个$p_i$。

$p_i$整除$N$，也整除$p_1p_2\cdots p_k$，所以整除两者之差。这个差是$1$，可素数都大于$1$，不能整除它，矛盾。
:::

读法：不管列出多少个素数，单子外面总还有素数。所以素数没有尽头。

### 反证法与逆否命题

要证${P\Rightarrow Q}$，也常用:term[反证法]{id="math.logic-sets.proof-by-contradiction"}。由[蕴含与充要条件](lesson:math.logic-sets.implication#thm-implication-negation)里的定理，它的:term[否定]{id="math.logic-sets.negation"}是${P\land\neg Q}$，所以假设$P$成立而$Q$不成立。常见的写法是从$\neg Q$推出$\neg P$，和$P$矛盾。这时定义里的$R$就是条件$P$。

从$\neg Q$推出$\neg P$的那一段，证的正是:term[逆否命题]{id="math.logic-sets.contrapositive"}（contrapositive）${\neg Q\Rightarrow\neg P}$。它和原命题[同真同假](lesson:math.logic-sets.implication#thm-contrapositive)。

例如[直接证明与逆否证明](lesson:math.logic-sets.direct-proof)例 1 的后一半，写成反证是这样：设$n^2$是偶数，$n$不是偶数。则$n$是奇数，$n^2$也是奇数。而奇数不是偶数，矛盾。

中间的推理和改证逆否命题一样。所以这样的论证叫反证法、叫证明逆否命题（proof by contraposition）都对。

### 按命题的形式选方法

拿到一个命题，先看它是什么形式，下表是常用的选法。

| 命题的形式 | 常用的证法 |
| --- | --- |
| ${\forall x\in A,\ P(x)}$ | 任取${x\in A}$，推出$P(x)$ |
| ${\exists x\in A,\ P(x)}$ | 造出一个，验证它 |
| ${\forall x\,\exists y}$ | 先任取$x$，再造出$y$，$y$可以依赖于$x$ |
| ${P\Rightarrow Q}$ | :term[直接证明]{id="math.logic-sets.direct-proof"}（direct proof）；从条件推不动、结论的:term[否定]{id="math.logic-sets.negation"}好算时，改证:term[逆否命题]{id="math.logic-sets.contrapositive"} |
| ${P\lor Q}$ | 设$P$不成立，推出$Q$ |
| ${P\iff Q}$ | 两个方向分开证 |
| 结论是「不是」「不存在」「有无穷多个」 | :term[反证法]{id="math.logic-sets.proof-by-contradiction"} |
| 唯一性 | 设有两个都满足条件，推出相等或者矛盾 |

表里的选法不是规定。${P\Rightarrow Q}$也可以反证，:term[全称量词命题]{id="math.logic-sets.universal-statement"}（universal statement）也可以假设它有反例（counterexample）。结论是否定的说法时，假设它不成立，手里常常就多了能算的东西。$\sqrt2$的那个等式就是这样来的。

能直接证明的就不必绕道反证。套上「假设结论不成立……矛盾」的外壳，反倒让人看不清起作用的是哪几步。

## 几何图像

![两幅反证法的结构图。左图从「假设 ¬P」出发，经过一串推理分成 R 和 ¬R 两支，合到「矛盾：R ∧ ¬R 总为假」；右图证 P ⇒ Q，上面是「假设 P」和「假设 ¬Q」，从 ¬Q 一路推到「得到 ¬P」，它和 P 合到「矛盾：P ∧ ¬P 总为假」；从 ¬Q 到 ¬P 的一段框在虚线框里，它就是逆否命题 ¬Q ⇒ ¬P 的证明](contradiction.svg)

每个方框是论证里的一句话，每个箭头是有依据的一步推理。

左图是:term[反证法]{id="math.logic-sets.proof-by-contradiction"}：从「假设$\neg P$」出发，推出$R$和$\neg R$两支。两支合起来是总为假的${R\land\neg R}$。所以$\neg P$为假，$P$成立。

右图用反证法证${P\Rightarrow Q}$，假设的是$P$和$\neg Q$。从$\neg Q$推出$\neg P$，和假设的$P$合起来，同样是矛盾。它就是左图把$R$取成条件$P$的情形。

虚线框里的一段从$\neg Q$走到$\neg P$。单独拿出来，就是:term[逆否命题]{id="math.logic-sets.contrapositive"}${\neg Q\Rightarrow\neg P}$的证明。所以这样的论证叫反证法、叫证明逆否命题都行。

## 例题

### 例 1　先限制，再取较小的那个

证明：

$$
\forall\varepsilon>0,\ \exists\delta>0,\ \forall x\in\R,\quad |x-1|<\delta\Rightarrow|x^2+x-2|<\varepsilon .
$$

**为什么想到这么做**：先任给$\varepsilon$，再造$\delta$。往回推，把式子分解：

$$
|x^2+x-2|=|x-1|\cdot|x+2| .
$$

第一个因子能用$\delta$管住，第二个却随$x$变。先要求${|x-1|<1}$，把$|x+2|$管住。$\delta$要同时满足两个要求，就取较小的那个。

**推导**：任给${\varepsilon>0}$，取${\delta=\min\bigl\{1,\frac\varepsilon4\bigr\}}$，它是正数。任取满足${|x-1|<\delta}$的实数$x$。

由${\delta\le1}$得${|x-1|<1}$，即${0<x<2}$。所以${2<x+2<4}$，${|x+2|<4}$。于是

$$
|x^2+x-2|=|x-1|\cdot|x+2|\le4|x-1|<4\delta\le\varepsilon ,
$$

最后一步用了${\delta\le\frac\varepsilon4}$。

这句话说的是：只要$x$离$1$足够近，这个二次式离$0$就要多近有多近。$x$要离$1$多近才算够，由$\varepsilon$定。

### 例 2　$\log_23$是无理数

证明$\log_23$是无理数。

**为什么想到这么做**：「不等于任何分数」给不出能算的式子。反过来设$\log_23$等于一个分数，就能化成整数之间的等式，再看两边的奇偶。

**推导**：反证：设$\log_23$是有理数。由${3>1}$得${\log_23>\log_21=0}$，所以可以写成${\log_23=\frac pq}$。这里$p,q$是正整数。

由对数的定义，${2^{p/q}=3}$。两边$q$次方，得${2^p=3^q}$。

${p\ge1}$，所以$2^p$是偶数。$3^q$是$q$个奇数的积，奇数乘奇数还是奇数，所以它是奇数。同一个整数不能既是偶数又是奇数，矛盾。所以$\log_23$是无理数。

这里用不着既约分数。矛盾出在奇偶上，和$p,q$有没有公因数无关。

音乐里听得到这个结果。升一个八度，频率乘$2$。升一个纯五度（perfect fifth），频率乘$\frac32$。

要是$q$个纯五度叠起来正好是$m$个八度，就有${\bigl(\frac32\bigr)^q=2^m}$。这就是${3^q=2^{m+q}}$，又是奇数等于偶数。所以纯五度不管叠多少个，都凑不成整数个八度。给键盘乐器调音，总得在这里做点折中。

## 常见误区

- 「要用:term[反证法]{id="math.logic-sets.proof-by-contradiction"}证一个『若……则……』的命题，把结论换成否定，假设『若$P$则非$Q$』就行。」不对：要证「若$P$则$Q$」，反证该假设整句话的:term[否定]{id="math.logic-sets.negation"}。由[蕴含与充要条件](lesson:math.logic-sets.implication#thm-implication-negation)里的定理，这个否定是「$P$且非$Q$」。「若$P$则非$Q$」不是它的否定：$P$为假时，两句都为真。
- 「欧几里得的证明说明，把前几个素数乘起来再加$1$，得到的总是素数。」不对：证明说明的只是，这个数的素因数都不在乘起来的那几个素数里。它的素因数可以是它本身，也可以比它小。前六个素数乘起来再加$1$就不是素数，见第 4 题。
- 「推出和条件矛盾的论证只能叫反证法，叫『证明:term[逆否命题]{id="math.logic-sets.contrapositive"}』是叫错了。」不对：从结论的否定推出条件的否定，这一段正是逆否命题的证明，两种叫法都对。反证法更一般，推出的矛盾也可以和条件无关。比如$\sqrt2$是无理数的证明，矛盾出在既约分数上。
