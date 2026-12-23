---
id: math.logic-sets.implication
title: |
  蕴含与充要条件
goal: |
  分清「若$P$则$Q$」与它的逆命题、逆否命题，会判断充分条件、必要条件和充要条件。
prerequisites: [math.logic-sets.propositions]
minutes: 44
summary: |
  $P\Rightarrow Q$只在$P$真、$Q$假时为假，和它的逆否命题同真同假。
status: reviewed
---

## 这一节要回答的问题

桌上有四张卡片，每张一面是字母，另一面是数字。朝上的四面是 E、K、4、7。有人给这四张卡片定了一条规则：「若字母是元音，则数字是偶数。」要查清它们守不守规则，最少得翻开哪几张？

1966 年，心理学家沃森（Peter Wason）用这类卡片考人，大多数人都选错了。先自己选一选，再往下读。

## 讲解

### 若$P$则$Q$

看这句话：「若$n$是$4$的倍数，则$n$是偶数。」这里$n$是整数，取定$n$以后，条件和结论都是命题：

- $n$取$8$时，条件、结论都真。
- $n$取$6$或$3$时，条件不成立，这句话对它们什么也没说。

要说这句话错，得找出是$4$的倍数却不是偶数的$n$。这样的$n$没有，所以它对每个整数$n$都对。怎样把「对每个$n$」写成式子，见[多重量词](lesson:math.logic-sets.nested-quantifiers)。

::anchor{id="def-implication"}
对命题$P$、$Q$，「若$P$则$Q$」也是一个:term[复合命题]{id="math.logic-sets.compound-proposition"}（compound proposition），叫作:term[蕴含]{id="math.logic-sets.implication"}（implication），记作$P\Rightarrow Q$，读作「$P$推出$Q$」或「$P$蕴含$Q$」；$P$叫作条件，$Q$叫作结论。它只在$P$真、$Q$假时为假，其余三种情形都为真。

列成:term[真值表]{id="math.logic-sets.truth-table"}（truth table）：

| $P$ | $Q$ | ${P\Rightarrow Q}$ |
| --- | --- | --- |
| 真 | 真 | 真 |
| 真 | 假 | 假 |
| 假 | 真 | 真 |
| 假 | 假 | 真 |

读法：「若……则……」是一句担保，条件成立，结论就成立。

为什么条件不成立时算真：这句担保只管$P$成立的情形。$P$不成立时它什么也没说，也就推翻不了。

边界情况：

- 「若$1>2$，则$1=3$」的条件不成立，是真命题。
- 「若$2>1$，则$1=3$」的条件真、结论假，是假命题。

定理里写$P\Rightarrow Q$，是断言它为真。两半里含有变量$n$时，说$P\Rightarrow Q$成立，指$n$取每个值时它都为真。

写式子时还有几条约定：

- 「且」「或」「若……则……」混写，或者几个$\Rightarrow$混写时，加括号，如$(P\land Q)\Rightarrow R$。
- $\neg$照旧只管紧跟的字母或括号。
- $\iff$两边各算一个整体。

::anchor{id="thm-implication-or"}
**定理**　$P\Rightarrow Q\iff\neg P\lor Q$。

:::proof
**证明**：左边只在$P$真、$Q$假时为假。右边为假，要它的两半$\neg P$、$Q$都假，也只在这一行。两边每一行真假都相同，由:term[逻辑等价]{id="math.logic-sets.logical-equivalence"}（logical equivalence）的定义，定理成立。
:::

读法：「若……则……」可以改用「或」来说：条件不成立，或者结论成立。

### 逆命题、否命题与逆否命题

「若$n$是$4$的倍数，则$n$是偶数」是对的。把它改写一下，不一定还对：

- 交换条件和结论：「若$n$是偶数，则$n$是$4$的倍数。」不对，$2$就不行。
- 条件、结论都换成反面：「若$n$不是$4$的倍数，则$n$不是偶数。」也不对，还是$2$不行。
- 既交换、又都换成反面：「若$n$不是偶数，则$n$不是$4$的倍数。」这一句对。

::anchor{id="def-converse-contrapositive"}
对$P\Rightarrow Q$，交换条件和结论得到的$Q\Rightarrow P$叫作它的:term[逆命题]{id="math.logic-sets.converse"}（converse），$\neg P\Rightarrow\neg Q$叫作否命题（inverse），$\neg Q\Rightarrow\neg P$叫作:term[逆否命题]{id="math.logic-sets.contrapositive"}（contrapositive），$P\Rightarrow Q$本身叫作原命题。

读法：「逆」是倒过来说，「否」是两半都换成反面，「逆否」是两样都做。

为什么要分清：书上说定理「反过来不成立」，说的就是逆命题。逆命题对不对，要另外证明，或者举反例（counterexample）推翻。

边界情况：逆命题的逆命题又是原命题。逆否命题的逆否命题是$\neg\neg P\Rightarrow\neg\neg Q$，去掉「非」也是原命题。

::anchor{id="thm-contrapositive"}
**定理**　原命题和逆否命题:term[逻辑等价]{id="math.logic-sets.logical-equivalence"}：$P\Rightarrow Q\iff\neg Q\Rightarrow\neg P$；逆命题和否命题也逻辑等价：$Q\Rightarrow P\iff\neg P\Rightarrow\neg Q$。原命题和逆命题却不一定同真同假。

:::proof
**证明**：照:term[蕴含]{id="math.logic-sets.implication"}的定义列表，只有条件真、结论假的格为假：

| $P$ | $Q$ | ${P\Rightarrow Q}$ | ${Q\Rightarrow P}$ | ${\neg P\Rightarrow\neg Q}$ | ${\neg Q\Rightarrow\neg P}$ |
| --- | --- | --- | --- | --- | --- |
| 真 | 真 | 真 | 真 | 真 | 真 |
| 真 | 假 | 假 | 真 | 真 | 假 |
| 假 | 真 | 真 | 假 | 假 | 真 |
| 假 | 假 | 真 | 真 | 真 | 真 |

第三、六列逐行相同，第四、五列也逐行相同，所以前两条成立。第三、四列在第二、三行不同，所以原命题和逆命题不一定同真同假。
:::

读法：要证「若……则……」，证它的逆否命题也一样。原命题不好证时，常常这样换着证，见[直接证明与逆否证明](lesson:math.logic-sets.direct-proof)。

### 「若$P$则$Q$」的否定

::anchor{id="thm-implication-negation"}
**定理**　$\neg(P\Rightarrow Q)\iff P\land\neg Q$。

:::proof
**证明**：左边为真，就是$P\Rightarrow Q$为假。由:term[蕴含]{id="math.logic-sets.implication"}的定义，这正是$P$真、$Q$假的那一行。右边$P\land\neg Q$也只在这一行为真。两边每一行真假都相同，所以:term[逻辑等价]{id="math.logic-sets.logical-equivalence"}。
:::

读法：「若……则……」的:term[否定]{id="math.logic-sets.negation"}（negation）是「条件成立，结论却不成立」。条件留着，结论取反。要推翻「若$n$是$4$的倍数，则……」这类话，就找满足条件、不满足结论的$n$，也就是反例。

否命题不是原命题的否定。前面那张表的第一行里，原命题、否命题都真，可一个命题和它的否定总是一真一假。

现在可以回答开头的问题了。违反规则的卡片只有一种：字母是元音，数字却不是偶数。所以要翻的，是有可能成为这种卡片的：

- E 是元音，背面可能是奇数，要翻。
- 7 不是偶数，背面可能是元音，要翻。
- K 不是元音，背面是什么都不违反规则。
- 4 是偶数，背面是什么都不违反规则。

所以翻 E 和 7 两张。常见的错法是翻 E 和 4。翻 4 查的是:term[逆命题]{id="math.logic-sets.converse"}「若数字是偶数，则字母是元音」，规则并没有这么说。规则倒是和:term[逆否命题]{id="math.logic-sets.contrapositive"}「若数字不是偶数，则字母不是元音」同真同假，7 正好满足它的条件。

### 充分条件与必要条件

在我国，不满十八岁不能领小汽车驾照。可是满了十八岁，还要考试合格才领得到。对领驾照来说，「年满十八岁」少不了，却还不够。

::anchor{id="def-sufficient-necessary"}
$P\Rightarrow Q$成立时，说$P$是$Q$的:term[充分条件]{id="math.logic-sets.sufficient-condition"}（sufficient condition），$Q$是$P$的:term[必要条件]{id="math.logic-sets.necessary-condition"}（necessary condition）。$P$、$Q$含有变量时，「成立」指变量取每个值时都为真。

为什么这样叫：$P$成立，就足以保证$Q$成立。由:term[逆否命题]{id="math.logic-sets.contrapositive"}，$Q$不成立时$P$一定不成立。所以$Q$对$P$必不可少。

边界情况：充分的不一定必要，必要的不一定充分。

- 「$n$是$4$的倍数」是「$n$是偶数」的充分不必要条件。$2$是偶数，却不是$4$的倍数。
- 反过来，「$n$是偶数」是「$n$是$4$的倍数」的必要不充分条件。
- 既不充分也不必要的，见例 2。

判断时变量要取遍所有的值。只看$n=3$，这两句话都假，两个方向的$\Rightarrow$就都是真的，分不出谁充分、谁必要。

日常的说法照下表翻译：

| 说法 | 意思 | $P$是$Q$的 |
| --- | --- | --- |
| 只要$P$，就$Q$ | ${P\Rightarrow Q}$ | 充分条件 |
| 只有$P$，才$Q$ | $P$不成立，则$Q$不成立，即${Q\Rightarrow P}$ | 必要条件 |

「只有年满十八岁，才能领小汽车驾照」是对的。「只要年满十八岁，就能领小汽车驾照」就不对了。

### 充要条件

一个三角形的三边相等，则三个角相等。反过来也对。两个方向都成立，「三边相等」和「三角相等」就是一回事。

::anchor{id="def-iff"}
如果$P\Rightarrow Q$和$Q\Rightarrow P$都成立，就说$P$是$Q$的充分必要条件，简称:term[充要条件]{id="math.logic-sets.necessary-sufficient-condition"}（necessary and sufficient condition），记作$P\iff Q$，读作「$P$当且仅当$Q$」（if and only if）。作为:term[复合命题]{id="math.logic-sets.compound-proposition"}，$P\iff Q$就是$(P\Rightarrow Q)\land(Q\Rightarrow P)$，$P$、$Q$同真同假时为真，一真一假时为假。

读法：两件事要么都成立，要么都不成立。

为什么这样定义：两个方向都成立，$P$、$Q$就总是同真同假。两个复合命题:term[逻辑等价]{id="math.logic-sets.logical-equivalence"}，就是用$\iff$连起来后每一行都真。所以$\iff$读「等价于」和读「当且仅当」是一回事。

边界情况：只证了一个方向，只能说充分或必要。两边都假时$P\iff Q$为真，如「$1>2$当且仅当$2>3$」。

::anchor{id="def-necessity-sufficiency"}
「$P$当且仅当$Q$」拆成两半：「$P$，当$Q$」（$P$ if $Q$）说的是$Q\Rightarrow P$，「$P$仅当$Q$」（$P$ only if $Q$）说的是$P\Rightarrow Q$。说「$P$的充要条件是$Q$」时，证$P\Rightarrow Q$叫作证必要性（necessity），证$Q\Rightarrow P$叫作证充分性（sufficiency）。

为什么这样叫：两个标签都站在$Q$的角度说。证$P\Rightarrow Q$，是说明$Q$必要。证$Q\Rightarrow P$，是说明$Q$充分。例 1 就这样写。

边界情况：话倒过来说，标签也跟着换。按「$Q$的充要条件是$P$」的说法，必要性要证的就是$Q\Rightarrow P$。

::anchor{id="thm-chain"}
**定理**　若$P\Rightarrow Q$和$Q\Rightarrow R$都成立，则$P\Rightarrow R$也成立。

:::proof
**证明**：分两种情形。

- $P$真时，$Q$不能假，否则$P\Rightarrow Q$为假。$Q$真，$R$也不能假，否则$Q\Rightarrow R$为假。所以$P\Rightarrow R$为真。
- $P$假时，$P\Rightarrow R$本来就为真。
:::

读法：推理可以一环扣一环地接下去。书上说「下面几条等价」，是说任两条都能互推。由这条定理，绕一圈证完就够了：

$$
(1)\Rightarrow(2)\Rightarrow\cdots\Rightarrow(1).
$$

这里连写的$\Rightarrow$表示一步接一步。

$P\Rightarrow Q$成立时，也说$P$比$Q$强。倒过来说，就是$Q$比$P$弱。两者等价时也可以这样说。

## 几何图像

![整数里，「偶数（Q 成立）」的大椭圆套着「4 的倍数（P 成立）」的小椭圆；4、8、0、−12 在小椭圆里，2、6、−10 只在大椭圆里，1、3、−5 在两个椭圆外面](implication-venn.svg)

大矩形里是全体整数，大椭圆里是偶数，小椭圆里是$4$的倍数。取$P$为「$n$是$4$的倍数」。取$Q$为「$n$是偶数」。

使$P$成立的数，都落在使$Q$成立的范围里面。这就是说，对每个整数$n$，$P\Rightarrow Q$都成立。

大椭圆外面的数，一定也在小椭圆外面。这是它的:term[逆否命题]{id="math.logic-sets.contrapositive"}$\neg Q\Rightarrow\neg P$。大椭圆里面的数却不一定在小椭圆里面，比如$2$。所以:term[逆命题]{id="math.logic-sets.converse"}$Q\Rightarrow P$不成立。

照这幅图，:term[充分条件]{id="math.logic-sets.sufficient-condition"}是小的范围，:term[必要条件]{id="math.logic-sets.necessary-condition"}是把它套住的大的范围。

「一个范围套在另一个里面」只是帮助记忆的图像，推理不靠它。范围之间这样的「套」，以后叫作:term[子集]{id="math.logic-sets.subset"}（subset），见[集合与子集](lesson:math.logic-sets.sets)。

## 例题

### 例 1　按必要性、充分性证明充要条件

设$x$是实数。证明：$x^2=x$的:term[充要条件]{id="math.logic-sets.necessary-sufficient-condition"}是「$x=0$或$x=1$」。

**为什么想到这么做**：充要条件要两个方向都证。题目的说法是「$P$的充要条件是$Q$」。这里$P$为「$x^2=x$」，$Q$为后面那一句。所以必要性证$P\Rightarrow Q$，充分性证$Q\Rightarrow P$。

**推导**：先证必要性。设$x^2=x$，则$x(x-1)=0$。两个实数的积为$0$，其中至少有一个为$0$。所以$x=0$或$x=1$。

再证充分性。$x=0$时，$x^2=0=x$。$x=1$时，$x^2=1=x$。两种情形都有$x^2=x$。

解方程其实就是这两步。必要性保证解没有漏掉，充分性保证写出来的都真是解。

### 例 2　判断是什么条件

设$a$、$b$是实数。「$a>b$」是「$a^2>b^2$」的什么条件？「$a>b>0$」呢？

**为什么想到这么做**：看两个方向各成不成立。不成立就举一个反例，成立就要证明。

**推导**：先看「$a>b$」。两个方向都有反例：

- 取${a=1,\ b=-2}$，则$a>b$，可$a^2<b^2$，所以不充分。
- 取${a=-2,\ b=1}$，则$a^2>b^2$，可$a<b$，所以不必要。

所以它既不充分也不必要。

再看「$a>b>0$」。这时$a-b$和$a+b$都大于$0$，于是

$$
a^2-b^2=(a-b)(a+b)>0 ,
$$

所以它是:term[充分条件]{id="math.logic-sets.sufficient-condition"}。取${a=-3,\ b=1}$，满足$a^2>b^2$，却不满足$a>b>0$。所以它是充分不必要条件。

平方比的是两个数离$0$的远近，不是两个数的大小。两个数都是正数时，大的那个离$0$更远，两种比法一致。有负数时就不一定了。

## 常见误区

- 「『若$P$则$Q$』的:term[否定]{id="math.logic-sets.negation"}，是把两半都换成反面。」不对：「若非$P$则非$Q$」是否命题。原命题的否定是「$P$而非$Q$」：条件留着，结论取反。
- 「原命题对，它的:term[逆命题]{id="math.logic-sets.converse"}也就对。」不对：「$4$的倍数都是偶数」对，「偶数都是$4$的倍数」却不对。逆命题要另外证明，:term[逆否命题]{id="math.logic-sets.contrapositive"}则和原命题一定同真同假。
- 「『只有……才……』和『只要……就……』说的是一回事。」不对：「只有$P$，才$Q$」说的是$Q\Rightarrow P$。「只要$P$，就$Q$」说的是$P\Rightarrow Q$。比如「只有偶数，才是$4$的倍数」对，「只要是偶数，就是$4$的倍数」却不对。
- 「对实数$a$、$b$，只有两个都是正数，$ab$才是正数。」不对，话说过头了：它说的是「若$ab$是正数，则两个都是正数」，$a=b=-1$就推翻了它。该说「只要两个都是正数，$ab$就是正数」。写「只有」「才」之前，先查一遍别的情形是不是也行。
