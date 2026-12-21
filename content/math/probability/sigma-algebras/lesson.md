---
id: math.probability.sigma-algebras
title: |
  σ 代数与概率空间
goal: |
  会验证一个集族是不是$\sigma$代数，并说明概率为什么只定义在$\sigma$代数里的事件上。
prerequisites: [math.probability.vitali-set, math.logic-sets.uncountable-sets, math.probability.distribution-functions]
minutes: 57
summary: |
  事件组成$\sigma$代数：含$\Omega$，对补集和可数并封闭，概率定义在事件上。
status: reviewed
---

## 这一节要回答的问题

掷一颗骰子，你看不见点数，裁判只告诉你点数大不大，大于 3 算大。「点数不超过 3」发生没有，你判断得了。「点数是偶数」发生没有，你就判断不了。你能判断的事件（event）有哪几个，它们凑在一起有什么规律？

在$[0,1)$里随机取一个数，[维塔利集](lesson:math.probability.vitali-set)一节说过，没法给每个子集都规定像长度那样的概率。那么该把哪些子集当作事件，才够用又不出矛盾？

## 讲解

### 能判断的事件

裁判只报大小，你知道的只是点数落在$\{1,2,3\}$里还是$\{4,5,6\}$里。一个事件要能判断，就不能把同一块里的点数分开。同一块里的点数，要么都让它发生，要么都不让它发生。所以能判断的事件恰有四个：

$$
\varnothing,\qquad\{1,2,3\},\qquad\{4,5,6\},\qquad\Omega .
$$

这四个集合有两条规律。能判断$A$发生没有，就能判断它不发生，所以补集（complement）$A^{\mathrm c}$也在其中。能判断$A$、$B$各自发生没有，就能判断「至少一个发生」，所以${A\cup B}$也在其中。

结果有无穷多个时，还要多一条。抛硬币抛到正面为止，「次数是偶数」由「抛了 2 次」「抛了 4 次」……一列事件并成。[概率的公理](lesson:math.probability.probability-axioms)一节正是用:term[可数可加性]{id="math.probability.countable-additivity"}（countable additivity）算出它的概率。所以一列事件的并也得是事件。

### σ 代数

::anchor{id="def-sigma-algebra"}
设$\Omega$是集合，$\mathcal F$是由$\Omega$的一些子集组成的集族（family of sets）。如果 (1) ${\Omega\in\mathcal F}$，(2) ${A\in\mathcal F}$时${A^{\mathrm c}\in\mathcal F}$（补集在$\Omega$里取），(3) ${A_1,A_2,A_3,\dots\in\mathcal F}$时${\bigcup_{n=1}^{\infty}A_n\in\mathcal F}$，就说$\mathcal F$是$\Omega$上的:term[$\sigma$代数]{id="math.probability.sigma-algebra"}（σ-algebra），也叫$\sigma$域（σ-field）。

读法：$\Omega$本身在里面，里面的集合取补集、取一列的并，结果还在里面。

为什么这样定义：(3) 就是开头说的那一条。(2) 让:term[对立事件]{id="math.probability.complementary-event"}（complementary event）有概率，(1) 让${P(\Omega)=1}$说得通。

[概率的公理](lesson:math.probability.probability-axioms)一节说的「我们关心的那些子集」，确切的意思就是一个$\sigma$代数。名字里的$\sigma$指的就是可数并（countable union）。

边界情况：$\{\varnothing,\Omega\}$是$\sigma$代数，幂集（power set）$\Pow(\Omega)$也是。前者像什么也不告诉你，后者像把结果全告诉你。$\Pow$是花体的 P，指幂集，和概率$P$不是一回事。

反例：设${\Omega=\N^+}$，取全部有限集（finite set）和补集是有限集的集合。这就是[概率的公理](lesson:math.probability.probability-axioms)第 7 题（3）里的事件。这个集族含$\Omega$，对补集封闭，两个这样的集合的并也还是这样的集合。可偶数集由一列单点集$\{2\},\{4\},\{6\},\dots$并成，它和它的补集都是无限集（infinite set），不在其中。

所以它不是$\sigma$代数：对有限并封闭，推不出对可数并封闭。

### σ 代数里还有什么

::anchor{id="thm-sigma-closure"}
**定理 1**　设$\mathcal F$是$\Omega$上的:term[$\sigma$代数]{id="math.probability.sigma-algebra"}，则 (1) ${\varnothing\in\mathcal F}$；(2) ${A_1,A_2,A_3,\dots\in\mathcal F}$时，${\bigcap_{n=1}^{\infty}A_n\in\mathcal F}$；(3) $\mathcal F$里有限个集合的并、交都在$\mathcal F$里；(4) ${A,B\in\mathcal F}$时，${A\setminus B\in\mathcal F}$。

读法：从$\mathcal F$里的集合出发，取补、取差、取有限个或一列的并和交，都走不出$\mathcal F$。

:::proof
**证明**：(1) ${\varnothing=\Omega^{\mathrm c}}$。(2) 由德摩根律（De Morgan's laws，见[集族的并与交](lesson:math.logic-sets.indexed-families#thm-de-morgan-families)），

$$
\bigcap_{n=1}^{\infty}A_n=\Bigl(\bigcup_{n=1}^{\infty}A_n^{\mathrm c}\Bigr)^{\mathrm c} .
$$

右边是先取补、再取并、再取补。

(3) 有限个集合后面接上一列$\varnothing$，并不变，用定义的 (3)。接上一列$\Omega$，交不变，用这里的 (2)。(4) ${A\setminus B=A\cap B^{\mathrm c}}$，用 (3)。
:::

[随机变量与分布列](lesson:math.probability.random-variables)一节说，事件经过补、可数并、可数交还是事件。依据就是$\sigma$代数的定义和这条定理。

### 生成的 σ 代数

想让集族$\mathcal C$里的集合都是事件，又不多要，就该取包含$\mathcal C$的最小的:term[$\sigma$代数]{id="math.probability.sigma-algebra"}。先得说清这样最小的一个确实存在。

::anchor{id="def-generated-sigma-algebra"}
设$\mathcal C$是由$\Omega$的一些子集组成的集族。$\Omega$上包含$\mathcal C$（即$\mathcal C$里的集合都在其中）的$\sigma$代数可能有很多个。属于其中每一个的集合，全体组成的集族，叫作$\mathcal C$生成的$\sigma$代数（generated σ-algebra），记作$\sigma(\mathcal C)$。

::anchor{id="thm-generated"}
**定理 2**　$\sigma(\mathcal C)$是$\Omega$上的$\sigma$代数，包含$\mathcal C$，并且含于每一个包含$\mathcal C$的$\sigma$代数。

读法：$\sigma(\mathcal C)$是包含$\mathcal C$的$\sigma$代数里最小的那个。

:::proof
**证明**：$\Pow(\Omega)$包含$\mathcal C$，所以要取交的$\sigma$代数至少有一个。[集族的并与交](lesson:math.logic-sets.indexed-families#def-family-union-intersection)里的交要求指标集不空，这里满足。

$\Omega$在每一个里面，所以在交里。$A$在每一个里面时，$A^{\mathrm c}$也在每一个里面。一列集合都在每一个里面时，它们的并也在每一个里面。所以交是$\sigma$代数。

$\mathcal C$里的集合在每一个里面，所以也在交里。交含于参与取交的每一个$\sigma$代数，这就是最后一句。
:::

为什么用交来定义：从$\mathcal C$出发，一轮一轮地补上补集和并，也是一种想法。可在无穷的$\Omega$上，说不清要补多少轮。取交绕开了这件事。

边界情况：$\mathcal C$里一个集合也没有时，${\sigma(\mathcal C)=\{\varnothing,\Omega\}}$。${\mathcal C=\{A\}}$时，${\sigma(\mathcal C)=\{\varnothing,A,A^{\mathrm c},\Omega\}}$，裁判只报大小就是${A=\{4,5,6\}}$的情形。

$\Omega$是有限集时，$\sigma(\mathcal C)$可以一块一块地数出来。

::anchor{id="thm-finite-generated"}
**定理 3**　设$\Omega$是有限集，$\mathcal C$由$\Omega$的一些子集组成。把$\Omega$的元素分组：两个元素对$\mathcal C$里的每个集合都同属于或同不属于，就分在同一组。设分成了$k$组，则$\sigma(\mathcal C)$里的集合恰好是若干组的并（一组也不取时是$\varnothing$），共有$2^k$个。

读法：$\mathcal C$把有限的$\Omega$切成最细的几块，$\sigma(\mathcal C)$里的集合就是这几块拼成的。

:::proof
**证明**：$\Omega$有限，$\mathcal C$里的集合只有有限个。取一组，设$x$在其中。把这些集合交起来：$\mathcal C$里含$x$的集合，不含它的集合的补集，再加上$\Omega$。交恰好是这一组，所以每一组都在$\sigma(\mathcal C)$里，由定理 1，若干组的并也都在里面。

反过来，若干组的并组成的集族$\mathcal G$是$\sigma$代数。$\Omega$是全部组的并，一些组的并的补集是其余各组的并。组只有有限个，一列这样的并还是若干组的并。

同一组的元素对$\mathcal C$里的$A$同属于或同不属于，所以$A$是它碰到的那些组的并。于是${\mathcal C\subseteq\mathcal G}$，由定理 2，${\sigma(\mathcal C)\subseteq\mathcal G}$。

各组不空、两两不相交（pairwise disjoint），取的组不同，并也不同。所以集合的个数就是$k$组的取法数，由[集合与子集](lesson:math.logic-sets.sets#thm-subset-count)里的定理，是$2^k$。
:::

### 博雷尔集

讲随机变量（random variable）$X$时，要每个${\{X\le x\}}$都是事件。搬到实数轴上，就是要每个$(-\infty,x]$都算数。

::anchor{id="def-borel"}
由全体$(-\infty,x]$（$x$取遍实数）组成的集族生成的$\R$上的:term[$\sigma$代数]{id="math.probability.sigma-algebra"}，叫作博雷尔$\sigma$代数（Borel σ-algebra），其中的集合叫作博雷尔集（Borel set）。

读法：要让每个$(-\infty,x]$都是事件，博雷尔集就是不得不跟着成为事件的那些集合。

为什么这样定义：让所有${\{X\le x\}}$都有意义，这是最省的选法。名字来自法国数学家博雷尔（Émile Borel）。边界情况：博雷尔集不是全部实数集合，下面的:term[维塔利集]{id="math.probability.vitali-set"}（Vitali set）就不是。

设${a<b}$，下面几种都是博雷尔集：

- ${(a,b]=(-\infty,b]\setminus(-\infty,a]}$；
- ${(-\infty,a)=\bigcup_{n=1}^{\infty}\bigl(-\infty,a-\frac1n\bigr]}$，它的补集是$[a,+\infty)$；
- $(-\infty,a]$的补集$(a,+\infty)$；
- 单点集${\{a\}=(-\infty,a]\setminus(-\infty,a)}$。

由定理 1，其余的区间都由这几种取并、取差得到，如${[a,b]=\{a\}\cup(a,b]}$。$\Q$能排成一列（见[可数集的子集与有理数集](lesson:math.logic-sets.countable-subsets#thm-rationals-countable)），是一列单点集的并，所以是博雷尔集。无理数集是它的补集，一列区间的并也是博雷尔集。

含于$[0,1)$的博雷尔集组成$[0,1)$上的$\sigma$代数。在$[0,1)$里取补集，得到的${[0,1)\setminus B}$仍是博雷尔集。在这些集合上，能规定满足[维塔利集](lesson:math.probability.vitali-set#def-length-requirements)一节 (i)(ii)(iii) 的长度。区间取原长，整块转过一个角度不改长度（博雷尔集转过仍是博雷尔集），可数可加。

这是勒贝格测度（Lebesgue measure）理论里的定理，这里不证。照[维塔利集](lesson:math.probability.vitali-set#thm-no-length)一节定理 2 的证明，那一节的$V$就不是博雷尔集。

### 概率空间

::anchor{id="def-probability-space"}
设$\Omega$是:term[样本空间]{id="math.probability.sample-space"}（sample space），$\mathcal F$是$\Omega$上的:term[$\sigma$代数]{id="math.probability.sigma-algebra"}，$P$给$\mathcal F$里的每个集合规定一个实数，满足[概率的公理](lesson:math.probability.probability-axioms#def-probability-axioms)的三条。这时把三元组$(\Omega,\mathcal F,P)$叫作:term[概率空间]{id="math.probability.probability-space"}（probability space），$\mathcal F$里的集合叫作事件。

读法：先定有哪些结果，再定哪些结果的集合算事件，最后给每个事件规定概率。

为什么这样定义：先有$\sigma$代数，公理 (3) 里一列事件的并和:term[对立事件]{id="math.probability.complementary-event"}才有概率。概率空间这种讲法来自柯尔莫哥洛夫（Andrey Kolmogorov）1933 年出版的《概率论的基本概念》。

边界情况：$\Omega$不能是空集。否则${\Omega=\varnothing}$，概率既要是 1，又要是 0。:term[样本点]{id="math.probability.sample-point"}（sample point）有限或能排成一列时，以前都取${\mathcal F=\Pow(\Omega)}$，以后没有特别说明时也这样取。

裁判只报大小时，$\mathcal F$取那四个集合，${P(\{1,2,3\})=P(\{4,5,6\})=\frac12}$，也是一个概率空间。只是「点数是 6」不在$\mathcal F$里，没有概率。

[随机变量与分布列](lesson:math.probability.random-variables#def-random-variable)一节要求每个${\{X\le x\}}$都是事件，现在读作${\{X\le x\}\in\mathcal F}$。所以同一个映射（map）是不是随机变量，要看$\mathcal F$取的是哪一个，见常见误区。

### 随机变量落在博雷尔集里

::anchor{id="thm-borel-events"}
**定理 4**　设$(\Omega,\mathcal F,P)$是:term[概率空间]{id="math.probability.probability-space"}，$X$是随机变量，$B$是博雷尔集，则${\{X\in B\}\in\mathcal F}$。

读法：随机变量落在哪个博雷尔集里，都是事件，都有概率。

:::proof
**证明**：令$\mathcal G$为使${\{X\in S\}\in\mathcal F}$的那些${S\subseteq\R}$组成的集族。${\{X\in\R\}=\Omega}$，所以${\R\in\mathcal G}$。由[像与原像](lesson:math.logic-sets.image-preimage#thm-preimage-operations)里的定理，${\{X\in\R\setminus S\}=\Omega\setminus\{X\in S\}}$，并且${\{X\in\bigcup_nS_n\}=\bigcup_n\{X\in S_n\}}$。

所以$\mathcal G$是$\R$上的:term[$\sigma$代数]{id="math.probability.sigma-algebra"}。由随机变量的定义，它含每个$(-\infty,x]$。由定理 2，博雷尔$\sigma$代数含于$\mathcal G$，即每个博雷尔集都在$\mathcal G$里。
:::

所以${\{X=a\}}$、${\{X\in\Q\}}$、${\{a<X<b\}}$都是事件。[随机变量与分布列](lesson:math.probability.random-variables)一节说「由区间这样运算得来」的那些集合，确切的范围就是博雷尔集。

### 连续函数与随机变量

::anchor{id="thm-continuous-function-rv"}
**定理 5**　设$X$是随机变量，${g:\R\to\R}$在每一点都连续，则$g(X)$也是随机变量。

读法：随机变量经过连续函数，还是随机变量，如$X^2$、$e^X$、$\sin X$。

:::proof
**证明思路**：只需对每个$y$说明${\{g(X)>y\}}$是事件，再取补集。令${U=\{x\in\R:g(x)>y\}}$，则${\{g(X)>y\}=\{X\in U\}}$，由定理 4，只需$U$是博雷尔集。

设${a\in U}$，令${\varepsilon=g(a)-y>0}$。由连续（见[连续与间断](lesson:math.calculus.continuity#def-continuous)），只要自变量离$a$足够近，函数值就大于${g(a)-\varepsilon=y}$。所以$a$附近有一段开区间整个在$U$里。

在这一段里，$a$的左右两边各取一个有理数，得到开区间$(r,s)$，${a\in(r,s)\subseteq U}$。所以$U$是那些含于$U$、端点都是有理数的开区间的并。这样的开区间至多可数（at most countable）个，$U$就是博雷尔集，完整证明见第 5 题。
:::

这就兑现了[随机变量与分布列](lesson:math.probability.random-variables)一节「$g$连续时也是，这里不证」那一句。

## 几何图像

![一个矩形表示掷骰子的六种结果，被一条竖线和一条横线分成四格。上边两列依次标小、大，左边两行依次标奇数、偶数。左上格里是 1 和 3，左下格里是 2，右上格里是 5，右下格里是 4 和 6；四格涂了同一种强调色的四种深浅。下面写着：两条分界线把 Ω 切成四块，16 个集合都由这四块拼成](two-referees.svg)

两位裁判一个报大小、一个报奇偶。竖线和横线把六个点数切成四块，涂了四种深浅。两人的话合起来，只告诉你点数在哪一块里，所以$1$和$3$分不开。这正是例 1 里由定理 3 得到的四组。

## 例题

### 例 1　两位裁判

掷一颗骰子，裁判甲只报点数大不大（大于 3 算大），裁判乙只报点数是奇数还是偶数。两人的话你都听到。你能判断的事件组成的:term[$\sigma$代数]{id="math.probability.sigma-algebra"}有几个集合？「点数是质数」「点数是 2」能不能判断？

**为什么想到这么做**：两人的话等于告诉你两个事件${L=\{4,5,6\}}$（大）、${E=\{2,4,6\}}$（偶数）发生没有。像开头那样，能判断的事件，就是不把两句话答案一样的点数拆开的事件。定理 3 正是按这个分组的，取${\mathcal C=\{L,E\}}$。

**推导**：按两句话的答案分组：

- 小而奇：$\{1,3\}$；
- 小而偶：$\{2\}$；
- 大而奇：$\{5\}$；
- 大而偶：$\{4,6\}$。

共$4$组。由定理 3，$\sigma(\mathcal C)$有${2^4=16}$个集合，恰是这几组拼成的，也恰是能判断的事件。「点数是质数」是$\{2,3,5\}$，含$3$不含$1$，判断不了。「点数是 2」恰好是一组，判断得了。

两句话合起来，就是告诉你点数落在四块中的哪一块。$1$和$3$之间，你永远分不出来。

### 例 2　十进制展开里没有 7

在$[0,1)$里随机取一个数$x$。:term[样本空间]{id="math.probability.sample-space"}就是这个区间，事件是含于它的博雷尔集，概率是长度。有两种写法的数（如${0.7000\cdots=0.6999\cdots}$），用不以 9 循环结尾的那种。

记$A$为「$x$的十进制展开里没有数字 7」。$A$是不是事件，概率是多少？

**为什么想到这么做**：「没有 7」就是对每个$n$，前$n$位都没有 7。只管前$n$位时，对应有限个区间，概率数得出来。再用:term[概率的连续性]{id="math.probability.continuity-of-probability"}（continuity of probability），从有限位过渡到全部数位。

**推导**：取定前$n$位的数字，这样的数组成一个区间，左端是这$n$位组成的有限小数，长$10^{-n}$。记$A_n$为「前$n$位都不是 7」，它是$9^n$个这样的区间的并，这些区间两两不相交。由:term[有限可加性]{id="math.probability.finite-additivity"}（finite additivity），${P(A_n)=\frac{9^n}{10^n}=0.9^n}$。

${A_1\supseteq A_2\supseteq A_3\supseteq\cdots}$，${A=\bigcap_{n=1}^{\infty}A_n}$，由定理 1 是事件。由概率的连续性（见[分布函数](lesson:math.probability.distribution-functions#thm-continuity-of-probability)），${P(A)=\lim_{n\to\infty}0.9^n=0}$（见[数列的极限](lesson:math.analysis.sequences-limits)例 2）。

换用以 9 循环结尾的写法，$A$只变动可数个形如$\frac k{10^n}$的数。单点含于长度任意小的区间，概率是零。由:term[可数可加性]{id="math.probability.countable-additivity"}，可数个点的概率也是零，所以答案不变。

随机取的数，几乎一定含有 7。可$A$并不小：只含 4、5 两个数字的小数都在$A$里。照[不可数集与对角线论证](lesson:math.logic-sets.uncountable-sets#thm-reals-uncountable)的证明，这样的数已经是不可数（uncountable）的。概率为 0 的事件，可以含不可数个:term[样本点]{id="math.probability.sample-point"}。

## 常见误区

- 「只要$\Omega$是有限集，每个映射${X:\Omega\to\R}$都是随机变量。」取${\mathcal F=\Pow(\Omega)}$时是这样。裁判只报大小的那个:term[概率空间]{id="math.probability.probability-space"}里，点数${X(\omega)=\omega}$不是随机变量，因为${\{X\le1\}=\{1\}}$不在$\mathcal F$里。「点数大」的指示函数（indicator function）却是。
- 「博雷尔集都是一列区间的并。」不对，无理数集是博雷尔集，里面却只有单点或空集这样的区间。长度为正的区间里都有有理数，见[可数集的子集与有理数集](lesson:math.logic-sets.countable-subsets)第 5 题（1）。一列单点的并至多可数，无理数集却不可数，否则和$\Q$并起来，$\R$也可数了。
