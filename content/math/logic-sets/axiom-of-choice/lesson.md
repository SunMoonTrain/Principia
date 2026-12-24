---
id: math.logic-sets.axiom-of-choice
title: |
  选择公理与佐恩引理
goal: |
  知道选择公理和佐恩引理说的是什么，能读懂用佐恩引理证明「极大的对象存在」的论证。
prerequisites: [math.logic-sets.functions, math.logic-sets.indexed-families, math.logic-sets.maximal-elements]
minutes: 40
summary: |
  选择公理：非空集合的集族都有选择函数；与佐恩引理互相推出。
status: reviewed
proofPolicy: sketch
---

## 这一节要回答的问题

罗素（Bertrand Russell）打过一个比方。一个人有无穷多双鞋，还有无穷多双袜子。要从每双鞋里各挑一只，说一句「都挑左脚的」就行。

袜子呢？设每双的两只一模一样，就说不出挑哪一只。凭什么说，也能从每双袜子里各挑一只？

数学书里还常说「取一个极大的……」。没有人把它一步步造出来，凭什么说它存在？这两个问题看着不相干，答案却能互相推出。

## 讲解

### 选择公理

有时候，挑法说得清。从正整数集的每个非空:term[子集]{id="math.logic-sets.subset"}（subset）里各挑一个数，可以挑最小的。最小的一定有，靠的是:term[良序原理]{id="math.logic-sets.well-ordering-principle"}（well-ordering principle，见[数学归纳法](lesson:math.logic-sets.induction#def-well-ordering)）。从每个开区间$(a,b)$里各挑一个，可以挑中点$\frac{a+b}2$。

换成$\R$的全体非空子集，就没有这样的办法了。写得出的规则里，没有一条能证明它对每个子集都管用。集合论的公理不矛盾时，这是定理，这里不证。

::anchor{id="def-choice-function"}
设$\{A_i\}_{i\in I}$是:term[集族]{id="math.logic-sets.family-of-sets"}（family of sets）。满足「对每个${i\in I}$，${f(i)\in A_i}$」的:term[映射]{id="math.logic-sets.map"}（map）${f:I\to\bigcup_{i\in I}A_i}$，叫作这个集族的选择函数（choice function）。

读法：给每个编号指定一个元素，这个元素真在那个编号的集合里。

为什么这样定义：「从每个$A_i$里各挑一个」，说清楚了就是一个映射，把$i$送到挑中的元素。映射的对应法则（rule）只要求每个$i$恰好对应一个元素，不要求写得出来。

边界情况：只要有一个$A_i$是:term[空集]{id="math.logic-sets.empty-set"}（empty set），就没有选择函数。

::anchor{id="def-axiom-of-choice"}
:term[选择公理]{id="math.logic-sets.axiom-of-choice"}（axiom of choice）说：由非空集合组成的集族都有选择函数。

读法：每个集合都不空时，总有一种「各挑一个」的挑法，集合再多也一样。

开头的袜子就靠它。每双袜子是一个有两个元素的集合，不是空集。选择公理断言，有一个映射从每双里挑出一只。它只断言这样的映射存在，不给出怎样挑。

为什么要一条公理：集合有无穷多个、又写不出规则时，一个一个取，永远取不完。集合论其余的公理只要本身不矛盾，就推不出它，也推不出它不成立。所以要用它，就得单独承认它。

边界情况：下面三种情形都用不着它。

- 只从一个非空集合里取一个元素。
- 写得出规则，如每双鞋里挑左脚的。
- :term[指标集]{id="math.logic-sets.index-set"}（index set）有限，见下面的定理。

::anchor{id="thm-finite-choice"}
**定理**　设$n$是正整数，$A_1,A_2,\dots,A_n$都是非空集合，则$\{A_i\}_{i\in\{1,2,\dots,n\}}$有选择函数，证明不用选择公理。

:::proof
**证明**：对$n$归纳。${n=1}$时，$A_1$非空，有${a\in A_1}$。令${f(1)=a}$就行。

设$n$时成立，看${n+1}$个集合。由:term[归纳假设]{id="math.logic-sets.induction-hypothesis"}（induction hypothesis），前$n$个有选择函数$f$。$A_{n+1}$非空，有${a\in A_{n+1}}$。补上${f(n+1)=a}$，$f$就成了这${n+1}$个集合的选择函数。
:::

读法：集合只有有限个时，一个一个挑，挑得完。

策梅洛（Ernst Zermelo）把选择公理说成另一个样子。取一些:term[两两不相交]{id="math.logic-sets.pairwise-disjoint"}（pairwise disjoint）的非空集合，总有一个集合$C$，和其中每一个恰有一个公共元素。

由选择公理推得出它。这些集合两两不相交，所以选择函数的:term[像集]{id="math.logic-sets.range"}（range）就是这样的$C$。反过来也推得出，见第 5 题（1）。从无穷多个:term[等价类]{id="math.logic-sets.equivalence-class"}（equivalence class）里各挑一个:term[代表元]{id="math.logic-sets.representative"}（representative）、又写不出规则时，用的就是它。

还有一种说法是「每个:term[满射]{id="math.logic-sets.surjective"}（surjective）都有:term[右逆]{id="math.logic-sets.right-inverse"}（right inverse）」，见[复合映射与逆映射](lesson:math.logic-sets.composition-inverse)。

数学分析里就用到它。[函数极限的严格定义](lesson:math.analysis.function-limits#thm-heine)一节，证了:term[海涅定理]{id="math.analysis.heine-theorem"}（Heine's theorem）。证后一半时，对每个正整数$n$，都从一个非空的实数集里任取一个$x_n$。严格说，这靠指标集为正整数集的选择公理（axiom of countable choice）。

[子列与致密性定理](lesson:math.analysis.subsequences#thm-bolzano-weierstrass)里取下标$n_k$，却用不着它。下标是从正整数里取的。规定每次取最小的，就成了:term[递归定义]{id="math.logic-sets.recursive-definition"}（recursive definition）。

### 佐恩引理

非空的有限:term[偏序集]{id="math.logic-sets.poset"}（partially ordered set，poset）一定有:term[极大元]{id="math.logic-sets.maximal-element"}（maximal element），[证过了](lesson:math.logic-sets.maximal-elements#thm-finite-maximal)。无限的不一定有，要加一个条件。

::anchor{id="thm-zorn"}
**:term[佐恩引理]{id="math.logic-sets.zorn-lemma"}（Zorn's lemma）**　设${(P,\preceq)}$是非空的偏序集。若$P$的每条非空的:term[链]{id="math.logic-sets.chain"}（chain）在$P$里都有:term[上界]{id="math.logic-sets.upper-bound"}（upper bound），则$P$有极大元。

读法：不管沿哪条链往上走，总有一个元素压得住整条链。这时一定有一个元素，再没有比它大的。

两个条件都要：

- ${(\N,\le)}$自己就是一条没有上界的链，它没有极大元。
- 空的偏序集里什么也没有，当然没有极大元。

结论只说有极大元，不一定是:term[最大元]{id="math.logic-sets.greatest-element"}（greatest element），也不说是哪一个。这条引理和:term[选择公理]{id="math.logic-sets.axiom-of-choice"}互相推出，见下面两条定理。

用法分三步：

1. 把「做到一半」的对象组成非空的偏序集，多半按包含或「接着往下做」来排。
2. 验证每条非空的链有上界，多半是把链里的都并起来。
3. 取一个极大元，说明它就是要找的。不然它还能做得更大，就不极大了。

开头那句「取一个极大的……」，多半就是省略了这三步。

::anchor{id="thm-zorn-choice"}
**定理**　由佐恩引理可以推出选择公理。

:::proof
**证明**：设$\{A_i\}_{i\in I}$由非空集合组成。$I$是:term[空集]{id="math.logic-sets.empty-set"}时不用挑，下面设$I$不是空集。

把只挑好了一部分的都收进来，组成$P$。$P$的元素写成$(J,f)$。前一个是$I$的非空:term[子集]{id="math.logic-sets.subset"}，后一个是$\{A_i\}_{i\in J}$的选择函数。

再规定次序。${(J,f)\preceq(K,g)}$是说${J\subseteq K}$，并且两个选择函数在$J$上处处相同。也就是说，$g$接着$f$往下挑。这是:term[偏序]{id="math.logic-sets.partial-order"}（partial order）。

$P$不空。取一个${i\in I}$，再取${a\in A_i}$。只在$\{i\}$上挑$a$，就是$P$的一个元素。

接着验证链的条件。设$C$是$P$的非空的链。把$C$中各个$J$都并起来（:term[集族的并]{id="math.logic-sets.family-union"}，union of a family），记作$K$。

任取${i\in K}$，$C$中至少有一个元素已经给$i$挑好了。这样的可能有好几个，其中任意两个:term[可比]{id="math.logic-sets.comparable"}（comparable），所以给$i$挑的是同一个。

令$g(i)$为挑中的这个元素，则${g(i)\in A_i}$，${(K,g)\in P}$。对$C$中每个$(J,f)$，都有${J\subseteq K}$。$f$、$g$在$J$上又处处相同。所以$(K,g)$是$C$的上界。

由佐恩引理，$P$有极大元$(J,f)$。假如${J\ne I}$，就取一个还没挑的指标${i\in I\setminus J}$。从$A_i$里取一个元素，补作$f(i)$，就得到更大的元素，和极大矛盾。所以${J=I}$，$f$就是要找的选择函数。
:::

读法：挑到一半的，总还能接着挑。不能再接着挑的，就是全都挑好了的。

::anchor{id="thm-choice-zorn"}
**定理**　由选择公理可以推出佐恩引理。

:::proof
**证明思路**：用选择公理，给每条还能再长的链挑好一个要添的元素。从空链出发一直添，直到得出一条不能再长的链。它的上界就是极大元，否则这条链还能再长。「一直添」怎样说严格，证明见第 6 题。
:::

::anchor{id="def-well-ordering-theorem"}
每个集合上都有一个:term[全序]{id="math.logic-sets.total-order"}（total order），使得按这个序，每个非空子集都有:term[最小元]{id="math.logic-sets.least-element"}（least element），这叫作良序定理（well-ordering theorem）。

读法：随便一个集合，都能给它排个序。这个序很特别，从集合里挑出任何一堆元素（至少一个），都有排在最前面的。

为什么提它：它和选择公理也能互相推出。由它推出选择公理，见第 5 题（2）。另一个方向本站不证。

边界情况：它不是:term[良序原理]{id="math.logic-sets.well-ordering-principle"}。良序原理说，正整数按$\le$就有这个性质。$\R$按$\le$却没有。良序定理说$\R$上另有这样的序，可是写不出一个能证明管用的。

## 几何图像

![六个大小不一、互不相交的椭圆排成一行，右边是省略号，每个椭圆里有两到四个圆点，其中一个用强调色；一条强调色的带子标着 C，从左到右弯弯曲曲地穿过每个椭圆，在每个椭圆里只盖住那一个强调色的圆点](transversal.svg)

每个椭圆是一个非空集合，它们:term[两两不相交]{id="math.logic-sets.pairwise-disjoint"}。强调色的圆点组成$C$，带子只是把它们圈在一起。$C$和每个集合恰有一个公共元素。

画得出的只有有限个，有限个时一个一个挑就行。有无穷多个时，:term[选择公理]{id="math.logic-sets.axiom-of-choice"}断言这样的$C$存在，图上并没有画出怎样挑。

![八个方框分成两排，每个方框写着挑好了的指标各挑了哪个元素。下排从左到右是 f(1) = a，f(2) = c，f(2) = d，f(1) = b，下面写着只挑好了一个指标、还能接着挑；上排从左到右是 f(1) = a 且 f(2) = c，f(1) = a 且 f(2) = d，f(1) = b 且 f(2) = c，f(1) = b 且 f(2) = d，用强调色，上面写着两个指标都挑好了、极大元。下排每个方框往上连到取值和它一致的两个方框，一共八条线](partial.svg)

设${A_1=\{a,b\}}$，${A_2=\{c,d\}}$，四个元素互不相同。证「由:term[佐恩引理]{id="math.logic-sets.zorn-lemma"}可以推出选择公理」时，组成过一个:term[偏序集]{id="math.logic-sets.poset"}$P$。这就是它的:term[哈斯图]{id="math.logic-sets.hasse-diagram"}（Hasse diagram）。

下排的只给一个指标挑好了。沿着线往上走，就是接着给另一个指标挑。

上排的四个，两个指标都挑好了，不能再接着挑，都是:term[极大元]{id="math.logic-sets.maximal-element"}。它们正是全部选择函数。极大元不止一个，所以没有:term[最大元]{id="math.logic-sets.greatest-element"}。

## 例题

### 例 1　差总是无理数的极大集合

证明：$\R$有一个:term[子集]{id="math.logic-sets.subset"}$M$，满足下面两条。

- 甲：$M$中任意两个不同的数，差都是无理数。
- 乙：每个实数都和$M$中某个数相差一个有理数。

**为什么想到这么做**：让满足甲的集合大得不能再大。这时再添一个数就会破坏甲，正说明乙成立。照:term[佐恩引理]{id="math.logic-sets.zorn-lemma"}的三步做。

**推导**：第一步，$P$由满足甲的所有子集组成，按$\subseteq$排。$\{0\}$里没有两个不同的数，自然满足甲。所以${\{0\}\in P}$，$P$不空。

第二步，设$C$是$P$的非空的:term[链]{id="math.logic-sets.chain"}。记$U$为$C$中各集合的:term[并]{id="math.logic-sets.family-union"}。任取$U$中两个不同的数，它们各在$C$的某个集合里。这两个集合一个包含另一个，所以两个数同在大的那个里，差是无理数。

于是${U\in P}$，它是$C$的:term[上界]{id="math.logic-sets.upper-bound"}。

第三步，由佐恩引理，$P$有:term[极大元]{id="math.logic-sets.maximal-element"}$M$，它满足甲。再证乙。任取实数$x$，分两种情形。

- ${x\in M}$时，${x-x=0}$，是有理数。
- ${x\notin M}$时，${M\cup\{x\}}$比$M$大，所以不满足甲。$M$中不同的数之差都是无理数，毛病只能出在$x$上。所以有${m\in M}$，使$x-m$是有理数。

证明只说$M$存在，没有说它由哪些数组成。概率论的:term[维塔利集]{id="math.probability.vitali-set"}（Vitali set）就是$[0,1)$里这样的集合，见[维塔利集](lesson:math.probability.vitali-set)。

## 常见误区

- 「从一个非空集合里取一个元素，也要用:term[选择公理]{id="math.logic-sets.axiom-of-choice"}。」不对：取一次、取有限次，都用不着。从无穷多个集合里各取一个，写得出规则时，也用不着。
- 「选择公理给出了挑的办法。」不对：它只断言选择函数存在。给$\R$的全体非空:term[子集]{id="math.logic-sets.subset"}各挑一个数，选择函数存在，却写不出一条能证明管用的规则。
- 「:term[佐恩引理]{id="math.logic-sets.zorn-lemma"}说，满足条件的:term[偏序集]{id="math.logic-sets.poset"}有:term[最大元]{id="math.logic-sets.greatest-element"}。」不对：只说有:term[极大元]{id="math.logic-sets.maximal-element"}，可以有很多个。例 1 里把$M$的每个数都加 1，得到另一个极大元，因为相差 1 的两个数不能同在$M$里。所以那里的$P$没有最大元。
- 「每条:term[链]{id="math.logic-sets.chain"}都有:term[上界]{id="math.logic-sets.upper-bound"}，整个偏序集就有上界。」不对：例 1 的$P$里，每条非空的链都有上界，整个$P$却没有。$P$的上界要包含$\{0\}$，也要包含$\{1\}$，可是 0 和 1 之差是有理数。
