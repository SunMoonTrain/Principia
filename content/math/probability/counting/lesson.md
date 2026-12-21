---
id: math.probability.counting
title: |
  排列与组合
goal: |
  会用加法原理、乘法原理、排列数和组合数计数。
prerequisites: []
minutes: 27
summary: |
  分类不重不漏才加，分步种数不变、结果不重才乘；$\binom nk$数$k$元子集。
status: reviewed
---

## 这一节要回答的问题

从$8$个人里选$3$个一起去开会，有多少种选法？选$3$个分别当组长、副组长、记录员呢？求概率（probability）常常要先数个数（见[古典概型](lesson:math.probability.classical-probability)），一种一种地列，数一大就列不完，写成式子又容易数重、数漏。怎样不列出来，也数得清？

## 讲解

### 两个计数原理

从甲城到乙城，火车有$5$班，汽车有$4$班，任坐一班就到，有$5+4=9$种走法。要是得先坐火车、再换汽车，每班火车都接得上$4$班汽车，就有$5\times4=20$种走法。

::anchor{id="def-addition-principle"}
完成一件事的办法分成$k$类，每一种办法恰好属于其中一类，各类分别有$m_1,m_2,\dots,m_k$种，那么一共有$m_1+m_2+\cdots+m_k$种办法。这叫作:term[加法原理]{id="math.probability.addition-principle"}（addition principle），全称分类加法计数原理。

为什么要求恰好属于一类：各类不重叠、合起来不缺，个数加起来才是总数。数错的例子：$52$张扑克牌里，是红桃或者是 K 的有几张？红桃有$13$张，K 有$4$张，加起来是$17$，可红桃 K 两类里都有，其实只有$16$张。

::anchor{id="def-multiplication-principle"}
完成一件事要依次做$k$步，各步分别有$m_1,m_2,\dots,m_k$种做法，每一步的种数都和前面怎样做无关，并且有一步做法不同，结果就不同，那么一共有$m_1m_2\cdots m_k$种结果。这叫作:term[乘法原理]{id="math.probability.multiplication-principle"}（multiplication principle），全称分步乘法计数原理。

为什么要求和前面怎样做无关：按第一步分类，$m_1$类里每类都有$m_2$种，才能把$m_1$个$m_2$相加成$m_1m_2$，步数再多也一样。数错的例子：用$0,1,2,3$组成没有重复数字的两位偶数，十位有$3$种，个位有$0$、$2$两种，乘起来是$6$；可十位取了$2$，个位就只剩$0$，种数变了，不能乘。改成按个位分类，是$0$的有$3$个，是$2$的有$2$个，共$5$个。做法不同、结果却相同，也会数重，后面选人开会就是这样。

$n$个元素的集合有$2^n$个子集（subset），也是用乘法原理数的，见[集合与子集](lesson:math.logic-sets.sets#thm-subset-count)。

### 排列

从$8$个人里选$3$个，分别当组长、副组长、记录员：组长有$8$种选法，不管前面选了谁，副组长都剩$7$种，记录员都剩$6$种，共$8\times7\times6=336$种。人不变、换一换职务就是另一种选法，好比排队换了位置，要分先后。

::anchor{id="def-permutation"}
从$n$个不同的对象里取出$k$个（$1\le k\le n$），按先后次序排成一队，叫作一个:term[排列]{id="math.probability.permutation"}（permutation）；$k=n$时叫作全排列。

为什么这样定义：一位一位地取，有一位不同就是另一队，正好能用:term[乘法原理]{id="math.probability.multiplication-principle"}数。边界情况：$k=1$时一个对象也算一队，有$n$个排列。

::anchor{id="def-number-of-permutations"}
从$n$个不同的对象里取$k$个（$1\le k\le n$）的排列的个数，叫作:term[排列数]{id="math.probability.number-of-permutations"}（number of permutations），等于$n(n-1)(n-2)\cdots(n-k+1)$，一共$k$个因数。

道理：第一位有$n$种取法，不管前面取了哪几个，第$j$位都还剩$n-j+1$种。边界情况：${k=n}$时一直乘到$1$。课本把排列数记作$\mathrm A_n^k$。

::anchor{id="def-factorial"}
$n$是正整数时，$1\times2\times\cdots\times n$叫作$n$的:term[阶乘]{id="math.probability.factorial"}（factorial），记作$n!$；规定$0!=1$。

为什么这样定义：$n$个对象的全排列有$n!$个，排列数也可以写成$\frac{n!}{(n-k)!}$，多出来的因数约去了。边界情况：$k=n$时分母是$0!$，要让式子仍等于$n!$，只能规定$0!=1$，数学分析也[这样约定](lesson:math.analysis.exp-log-construction#def-exp)。

### 组合

选$3$个人一起去开会，不分职务，$336$种就数重了：同样三个人，三个职务有$3!=6$种分法，去开会却只算一种。每种选法都恰好被数了$6$次，所以有$\frac{336}6=56$种。

::anchor{id="def-combination"}
从$n$个不同的对象里取出$k$个（$0\le k\le n$），不管先后，合成一组，叫作一个:term[组合]{id="math.probability.combination"}（combination），也就是由其中$k$个对象组成的子集。

为什么这样定义：开会只看取了谁，取的先后不算，要数的就是子集。边界情况：$k=0$时取的是空集（empty set），也算一个组合。

::anchor{id="def-binomial-coefficient"}
从$n$个不同的对象里取$k$个的组合的个数，叫作:term[组合数]{id="math.probability.binomial-coefficient"}（binomial coefficient），也叫二项式系数，记作$\binom nk$，$0\le k\le n$时等于$\frac{n!}{k!\,(n-k)!}$；$k>n$时取不出来，规定$\binom nk=0$。

为什么要除以$k!$：取一个:term[排列]{id="math.probability.permutation"}可以分两步，先取出一个组合，再把这$k$个排成一队，后一步总有$k!$种，所以:term[排列数]{id="math.probability.number-of-permutations"}等于$\binom nk\cdot k!$。边界情况：$k=0$时公式给出$\frac{n!}{0!\,n!}=1$，正好是空集。课本记作$\mathrm C_n^k$；「二项式系数」的来历见[二项式定理](lesson:math.probability.binomial-theorem)。

::anchor{id="thm-binomial-symmetry"}
**定理**　$0\le k\le n$时，$\binom nk=\binom n{n-k}$，并且$\binom n0=\binom nn=1$。

:::proof
**证明**：取走$k$个就是留下$n-k$个，取法和留法一个配一个，个数相同。$\binom n0$数的是什么都不取，只有一种，所以$\binom nn=\binom n0=1$。
:::

### 有序与无序，放回与不放回

数以前先问两件事：换一换先后算不算另一种，有序（ordered）还是无序（unordered）；取过的还能不能再取，放回（with replacement）还是不放回（without replacement）。放回时每次都有$n$种取法，由:term[乘法原理]{id="math.probability.multiplication-principle"}，分先后的就有$n^k$种。从$n$个不同的对象里取$k$次，合起来是：

| | 有序 | 无序 |
| --- | --- | --- |
| 不放回（$k\le n$） | :term[排列数]{id="math.probability.number-of-permutations"}$\frac{n!}{(n-k)!}$ | :term[组合数]{id="math.probability.binomial-coefficient"}$\binom nk$ |
| 放回 | $n^k$ | 见第 5 题 |

## 几何图像

![四个方框并排，上面的标题依次是组合 {a, b, c}、{a, b, d}、{a, c, d}、{b, c, d}；每个方框里写着这三个字母的六种排法，如第一个方框里是 abc、acb、bac、bca、cab、cba；每个方框下面写着 6 个排列，最下面一行写着 24 个排列，每 6 个合成一个组合，一共 4 个组合](groups.svg)

从$a$、$b$、$c$、$d$四个字母里取三个，一共有$4\times3\times2=24$个:term[排列]{id="math.probability.permutation"}。把字母相同、只是次序不同的放进一个方框，每个方框里都恰好是$3!=6$个，一个方框就是一个:term[组合]{id="math.probability.combination"}，所以$\binom43=\frac{24}6=4$。

## 例题

### 例 1　三种问法

$9$名运动员参加比赛。(1) 前三名（不并列）有多少种可能？(2) 选$3$人进决赛，有多少种选法？(3) $3$个项目各派一人，允许一人参加多项，有多少种派法？

**为什么想到这么做**：先问换一换次序算不算另一种，再问同一个人能不能重复取，就知道是表里哪一格。

**推导**：(1) 名次分先后，一人只占一个，有$9\times8\times7=504$种。(2) 只看是哪三个人，有${\binom93=\frac{504}{3!}=84}$种。(3) 项目不同，分先后，人可以重复，有$9^3=729$种。

### 例 2　先分类，再分步

从$6$名男生、$4$名女生里选$4$人，至少$2$名女生，有多少种选法？

**为什么想到这么做**：「至少」把几种情形合在一起说，按女生人数分类，就不重不漏；每一类里分两步，先选女生，再选男生。

**推导**：女生$2$名的有$\binom42\binom62=6\times15=90$种，$3$名的有$\binom43\binom61=24$种，$4$名的有$\binom44=1$种。由:term[加法原理]{id="math.probability.addition-principle"}，一共$115$种。

要是先选$2$名女生，再从剩下的$8$人里任选$2$人，得$\binom42\binom82=168$种，就数重了：有$3$名女生的一组，看哪$2$名「先选」，数了$\binom32=3$次，有$4$名的数了$\binom42=6$次，$90+24\times3+6$正是$168$。

## 常见误区

- 「分成几类来数，把各类的个数加起来就是总数。」不一定：还要看各类有没有重叠，合起来有没有漏。两位数里含有数字$1$的，十位是$1$的有$10$个，个位是$1$的有$9$个，可$11$两类里都有，一共只有$18$个。
- 「后一步能怎样做要看前一步，就不能用:term[乘法原理]{id="math.probability.multiplication-principle"}。」不对：要看的是种数变不变、结果重不重。排队时第二位能取谁要看第一位取了谁，可种数总是$n-1$，排出的队也不会重，照样能乘。
- 「从$n$个里取$k$个，取法总是$\binom nk$种。」不一定：$\binom nk$只管不分先后、不放回的取法，另外几种见讲解里的表。
- 「$0!$里一个因数也没有，应当是$0$。」不对：$0!$不是乘出来的，是规定的。规定成$0$，$k=n$时:term[排列数]{id="math.probability.number-of-permutations"}$\frac{n!}{(n-k)!}$的分母就成了$0$，式子没有意义。
