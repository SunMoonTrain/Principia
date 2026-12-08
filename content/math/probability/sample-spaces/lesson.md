---
id: math.probability.sample-spaces
title: |
  样本空间与事件
goal: |
  会写出随机试验的样本空间，并用集合的运算表示事件。
prerequisites: [math.logic-sets.set-operations]
minutes: 28
summary: |
  全部可能的结果组成样本空间，事件是它的子集，按集合运算。
status: reviewed
---

## 这一节要回答的问题

「掷两颗骰子，点数相同的机会有多大」「十分钟里等到公交车的机会有多大」，要算机会，先得说清楚一共可能出现哪些结果，「点数相同」「十分钟里等到」又各指其中的哪些结果。把全部结果放在一起当作一个集合，一句话就成了它的一个子集（subset），「或」「且」「不」就成了集合的运算。这样的翻译具体怎样做？

## 讲解

### 随机试验与样本空间

掷一颗骰子，落定以前不知道是几点，却知道是$1$到$6$点之一。等公交车，不知道要等多久，却知道等的时间不小于$0$。

::anchor{id="def-random-experiment"}
一种操作或观察，如果事先知道全部可能的结果，每次恰好出现其中一个，却不能预先确定是哪一个，就叫作:term[随机试验]{id="math.probability.random-experiment"}（random experiment）。

为什么这样定义：不能预先确定，才谈得上机会的大小；知道全部可能的结果，才写得出下面的集合。边界情况：从只装白球的袋里摸球，颜色事先就确定，不是随机试验。

::anchor{id="def-sample-space"}
随机试验的每一个可能的结果叫作一个:term[样本点]{id="math.probability.sample-point"}（sample point），常记作$\omega$；全体样本点组成的集合叫作这个试验的:term[样本空间]{id="math.probability.sample-space"}（sample space），记作$\Omega$。

为什么这样定义：结果收进一个集合，才好用集合的语言说；每次恰好出现一个样本点，所以列样本点要不重不漏。样本空间可以是有限的，可以写不完却能排成一列，也可以像区间那样排不成一列（见[不可数集与对角线论证](lesson:math.logic-sets.uncountable-sets)）：

- 抛一枚硬币，正面记$1$，反面记$0$：$\Omega=\{0,1\}$。
- 掷一红一蓝两颗骰子，红骰子的点数写在前：$\Omega=\{(i,j):i,j=1,2,\dots,6\}$，$(1,6)$和$(6,1)$是两个样本点。
- 抛硬币，抛到出现正面为止，记下抛了几次：$\Omega=\{1,2,3,\dots\}$，一直没有正面的情形见第 8 题。
- 等公交车，记下等了多少分钟：$\Omega=[0,+\infty)$。

边界情况：样本空间的取法不唯一。依次抛两枚硬币，可以取$\{(1,1),(1,0),(0,1),(0,0)\}$，也可以只记正面有几个，取$\{0,1,2\}$；后一种省事，却说不出「第一枚是正面」。$\Omega$、$\omega$和物理的:term[立体角]{id="physics.electromagnetism.solid-angle"}（solid angle）、欧姆、角频率没有关系。

### 事件

「掷两颗骰子，点数相同」说的是出现$(1,1),(2,2),\dots,(6,6)$之一，挑出了:term[样本空间]{id="math.probability.sample-space"}的一个子集；「十分钟里等到」挑出的是$[0,10]$。

::anchor{id="def-event"}
本节把样本空间$\Omega$的每个子集都叫作事件（event），常用$A$、$B$、$C$表示；试验出现的:term[样本点]{id="math.probability.sample-point"}$\omega$属于$A$，就说事件$A$发生（occur）。

为什么这样定义：一句话要紧的是哪些结果算数，算数的合起来就是一个子集；说法不同、挑出的样本点相同，就是同一个事件，如「两颗都是$1$点」和「点数之和是$2$」。边界情况：$\Omega$像区间那样排不成一列时，以后只把一部分子集当作事件，见[概率的公理](lesson:math.probability.probability-axioms)。

::anchor{id="def-elementary-event"}
只含一个样本点的事件$\{\omega\}$叫作:term[基本事件]{id="math.probability.elementary-event"}（elementary event）。

为什么单独起名：非空的事件都由它们合成。边界情况：样本点$\omega$和基本事件$\{\omega\}$不是一回事，前者是元素，后者是集合。

::anchor{id="def-certain-impossible"}
$\Omega$自己也是事件，每次试验都发生，叫作:term[必然事件]{id="math.probability.certain-event"}（certain event）；空集（empty set）$\varnothing$也是事件，每次试验都不发生，叫作:term[不可能事件]{id="math.probability.impossible-event"}（impossible event）。

为什么要算上它们：这样事件之间做运算，得到的总还是事件。边界情况：骰子的「点数大于$6$」就是$\varnothing$。

### 事件的关系与运算

掷一颗骰子，「点数大于$4$」是$\{5,6\}$，「点数是偶数」是$\{2,4,6\}$；两个至少有一个发生，就是$\{2,4,5,6\}$，都发生，就是$\{6\}$。

::anchor{id="def-union-intersection-events"}
设$A$、$B$是事件。「$A$、$B$至少有一个发生」是事件$A\cup B$，叫作$A$与$B$的:term[并事件]{id="math.probability.union-of-events"}（union of events），也叫和事件；「$A$、$B$都发生」是事件$A\cap B$，叫作$A$与$B$的:term[交事件]{id="math.probability.intersection-of-events"}（intersection of events），也叫积事件。

为什么这样定义：$\omega\in A\cup B$就是$\omega\in A$或$\omega\in B$，$\omega\in A\cap B$就是$\omega\in A$且$\omega\in B$。边界情况：「至少有一个发生」包括两个都发生。三个以上的事件也这样说。课本也写作$A+B$、$AB$，本站不用。

::anchor{id="def-mutually-exclusive"}
若事件$A$、$B$满足$A\cap B=\varnothing$，即作为集合[不相交](lesson:math.logic-sets.set-operations#def-disjoint)（disjoint），就说$A$与$B$:term[互斥]{id="math.probability.mutually-exclusive"}（mutually exclusive），也说它们互不相容。

::anchor{id="def-complementary-event"}
「$A$不发生」也是事件，就是$A$的补集（complement）$A^{\mathrm c}=\Omega\setminus A$，叫作$A$的:term[对立事件]{id="math.probability.complementary-event"}（complementary event），也说$A$与$A^{\mathrm c}$互为对立。

为什么分成两个词：互斥只说不能都发生，互为对立还要求总有一个发生。边界情况：骰子的「$1$点」和「$2$点」互斥，却不互为对立，可能都不发生；$\varnothing$和每个事件都互斥。求补集时[全集](lesson:math.logic-sets.set-operations#def-complement)（universal set）就是$\Omega$；课本写作$\bar A$，本站不用。

「$A$发生而$B$不发生」是差集（set difference）$A\setminus B=A\cap B^{\mathrm c}$。合起来，连同包含关系：

| 事件的说法 | 集合的写法 |
| --- | --- |
| $A$发生，$B$就发生 | $A\subseteq B$ |
| $A$、$B$至少有一个发生 | $A\cup B$ |
| $A$、$B$都发生 | $A\cap B$ |
| $A$发生而$B$不发生 | $A\setminus B$ |
| $A$不发生 | $A^{\mathrm c}$ |
| $A$、$B$不能都发生 | $A\cap B=\varnothing$ |

德摩根律（De Morgan's laws，见[集合的运算](lesson:math.logic-sets.set-operations#thm-de-morgan-sets)）也能翻译：$(A\cup B)^{\mathrm c}=A^{\mathrm c}\cap B^{\mathrm c}$是说，「至少有一个发生」的对立事件是「都不发生」；$(A\cap B)^{\mathrm c}=A^{\mathrm c}\cup B^{\mathrm c}$是说，「都发生」的对立事件是「至少有一个不发生」。

## 几何图像

![6 行 6 列的点阵，横轴是红骰子的点数 i，纵轴是蓝骰子的点数 j，都从 1 到 6。i 等于 5 的一列 6 个点圈在一个竖的圆角框里，标着 A：红骰子是 5 点；左下到右上的对角线 6 个点圈在一个斜的圆角框里，标着 B：点数相同；两个框只有一个公共点 (5, 5)，用强调色画得大一些](dice-grid.svg)

每个点是一个:term[样本点]{id="math.probability.sample-point"}$(i,j)$，$36$个点合起来是:term[样本空间]{id="math.probability.sample-space"}$\Omega$（[笛卡儿积与关系](lesson:math.logic-sets.cartesian-product)里也画过这个点阵）。竖框是事件$A$「红骰子是$5$点」，斜框是事件$B$「点数相同」。两个框合在一起是$A\cup B$；公共的只有一点，$A\cap B=\{(5,5)\}$；两个框外面的点组成$(A\cup B)^{\mathrm c}$：红骰子不是$5$点，点数也不相同。

## 例题

### 例 1　不放回摸两个球

袋里有编号为$1,2,3$的三个球，依次摸出两个，不放回（without replacement），记下先后。写出:term[样本空间]{id="math.probability.sample-space"}、事件$A$「第一个球的编号是奇数」和$B$「两个编号的和是奇数」，再写出$A\cap B$、$A\setminus B$，并用一句话说出后者。

**为什么想到这么做**：先定:term[样本点]{id="math.probability.sample-point"}怎样记，再一个一个地问它算不算数。要说「第一个」，就把先摸的写在前。

**推导**：$\Omega=\{(1,2),(1,3),(2,1),(2,3),(3,1),(3,2)\}$。$A=\{(1,2),(1,3),(3,1),(3,2)\}$，$B=\{(1,2),(2,1),(2,3),(3,2)\}$，所以$A\cap B=\{(1,2),(3,2)\}$，$A\setminus B=\{(1,3),(3,1)\}$。${A\setminus B}$是「第一个是奇数，和却不是奇数」，也就是「两个都是奇数」。

### 例 2　三个人投篮

甲、乙、丙各投一次篮，$A$、$B$、$C$依次表示甲、乙、丙投中。用它们表示：(1) 至少一人投中；(2) 没有人投中；(3) 恰有一人投中；(4) 至多一人投中。

**为什么想到这么做**：「至少」是并，「都」是交，「没投中」是补；「恰有」要分开说是哪一个。

**推导**：(1) $A\cup B\cup C$。(2) $A^{\mathrm c}\cap B^{\mathrm c}\cap C^{\mathrm c}$，由德摩根律（用两次），它就是 (1) 的:term[对立事件]{id="math.probability.complementary-event"}。(3) 照[命题与逻辑联结词](lesson:math.logic-sets.propositions)第 5 题（2）写「恰有一个为真」的办法，把非、且、或换成补、交、并，三项分别是只有甲、只有乙、只有丙投中：$(A\cap B^{\mathrm c}\cap C^{\mathrm c})\cup(A^{\mathrm c}\cap B\cap C^{\mathrm c})\cup(A^{\mathrm c}\cap B^{\mathrm c}\cap C)$。(4) 是 (2) 与 (3) 的:term[并事件]{id="math.probability.union-of-events"}，也可以说成「至少两人投中」的对立事件$\bigl((A\cap B)\cup(B\cap C)\cup(C\cap A)\bigr)^{\mathrm c}$。

## 常见误区

- 「:term[互斥]{id="math.probability.mutually-exclusive"}就是:term[互为对立]{id="math.probability.complementary-event"}。」不对：互为对立的事件互斥，反过来不一定。掷一颗骰子，「$1$点」和「$2$点」互斥，却可能都不发生。
- 「$A\cup B$发生，就是$A$、$B$恰有一个发生。」不对：两个都发生也算，恰有一个发生是$(A\setminus B)\cup(B\setminus A)$。
- 「做一次试验，恰好发生一个事件。」不对：恰好出现一个的是:term[样本点]{id="math.probability.sample-point"}，含有它的事件都发生了。掷一颗骰子掷出$6$点，「点数大于$4$」「点数是偶数」和:term[基本事件]{id="math.probability.elementary-event"}$\{6\}$都发生。
