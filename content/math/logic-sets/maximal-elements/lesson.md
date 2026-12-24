---
id: math.logic-sets.maximal-elements
title: |
  极大元、最大元与上确界
goal: |
  会在偏序集里区分极大元、最大元、上界与上确界，并判断它们是否存在。
prerequisites: [math.logic-sets.partial-orders, math.logic-sets.induction]
minutes: 44
summary: |
  最大元比别的都大，极大元没有更大的；非空有限偏序集有极大元。
status: reviewed
---

## 这一节要回答的问题

把 2 到 10 按整除来比，倍数压在因数上面。10 不是 9 的倍数，压不住 9。可是也没有别的数压在 10 上面。7 更孤单，它压不住别的数，别的数也压不住它。

在实数里，「比谁都大」和「没有比它大的」是一回事。在:term[偏序集]{id="math.logic-sets.poset"}（partially ordered set，poset）里，它们怎么成了两回事？这两样东西，哪一样一定有？能从上面压住一个集合的那些元素里，又有没有最小的？

## 讲解

### 最大元与最小元

${(\Pow(X),\subseteq)}$里，$X$包含它的每个:term[子集]{id="math.logic-sets.subset"}（subset）。2 到 10 按整除，却没有一个数是其余各数的倍数。

::anchor{id="def-greatest"}
设${(P,\preceq)}$是:term[偏序集]{id="math.logic-sets.poset"}，${S\subseteq P}$。若${g\in S}$，并且每个${x\in S}$都有${x\preceq g}$，就说$g$是$S$的:term[最大元]{id="math.logic-sets.greatest-element"}（greatest element）。若${s\in S}$，并且每个${x\in S}$都有${s\preceq x}$，就说$s$是$S$的:term[最小元]{id="math.logic-sets.least-element"}（least element）。它们各至多有一个，存在时记作$\max S$、$\min S$。

读法：最大元自己在$S$里，又压得住$S$里别的每一个。最小元自己在$S$里，$S$里别的每一个都压在它上面。

为什么这样定义：这就是数集里「最大的数」，把$\le$换成了$\preceq$。「有最大元」写成量词（quantifier）是

$$
\exists g\in S,\ \forall x\in S,\quad x\preceq g .
$$

[多重量词](lesson:math.logic-sets.nested-quantifiers#thm-quantifier-order)里说函数有最大值，写出来也是这个样子。

边界情况：

- ${(\N,\le)}$有最小元 0，没有最大元。
- 有限的也可能没有。2 到 10 按整除，最大元得是 7 的倍数，只能是 7。可是 2 不整除 7，所以没有最大元。

::anchor{id="thm-greatest-unique"}
**定理**　偏序集的子集$S$至多有一个最大元，也至多有一个最小元。

:::proof
**证明**：设$g_1$、$g_2$都是最大元。它们互相不超过，即${g_1\preceq g_2}$，${g_2\preceq g_1}$。由:term[反对称性]{id="math.logic-sets.antisymmetric"}（antisymmetry），${g_1=g_2}$。最小元倒过来就是。
:::

读法：能压住全体的，不会有两个。

「倒过来」是什么意思？把序倒过来，规定${a\preceq'b}$当且仅当${b\preceq a}$。三条性质照样成立，所以$\preceq'$也是:term[偏序]{id="math.logic-sets.partial-order"}（partial order）。它的最大元，就是原来的最小元。

所以下面的结论把序倒过来也都成立。有的只叙述一半，证明都只写一半。

### 极大元与极小元

挑手机时比价格和续航两样。甲 2000 元，续航 10 小时。乙 3000 元，续航 15 小时。丙 3500 元，续航 12 小时。

乙比丙便宜，续航又长，丙就不用考虑了。甲和乙各有长处，谁也压不过谁。没有一款压得住所有的，没有被压住的却有两款。

规定一款「不超过」另一款，是说另一款的价格不比它高，续航也不比它短。这是:term[偏序]{id="math.logic-sets.partial-order"}，只是两样都相同的手机要算作同一个元素，不然:term[反对称性]{id="math.logic-sets.antisymmetric"}不成立。经济学把甲、乙这样的选择叫作帕累托最优（Pareto optimality）：想让一样更好，就得让另一样更差。

2 到 10 按整除也是这样，6 到 10 在里面的倍数都只有自己。没有一个数压得住所有的数，也没有别的数压住这五个。

::anchor{id="def-maximal"}
设$S$是:term[偏序集]{id="math.logic-sets.poset"}$P$的:term[子集]{id="math.logic-sets.subset"}，${m\in S}$。若$S$中没有比$m$大的元素，即对每个${x\in S}$，只要${m\preceq x}$就有${x=m}$，就说$m$是$S$的:term[极大元]{id="math.logic-sets.maximal-element"}（maximal element）。若$S$中没有比$m$小的元素，即对每个${x\in S}$，只要${x\preceq m}$就有${x=m}$，就说$m$是$S$的:term[极小元]{id="math.logic-sets.minimal-element"}（minimal element）。

读法：极大元的上面没有别的元素了，它不必压得住谁。极小元的下面没有别的元素了。

为什么另立一个概念：和$m$不:term[可比]{id="math.logic-sets.comparable"}（incomparable）的元素不碍事，没有:term[最大元]{id="math.logic-sets.greatest-element"}时也可以有极大元。「有极大元」写成量词是

$$
\exists m\in S,\ \forall x\in S,\quad(m\preceq x\Rightarrow x=m) .
$$

它和「有最大元」只差里面的条件。

边界情况：

- 可以有好几个。2 到 10 里就有五个，其中 7 既极大又极小。
- 它不是函数的极大值，那里只和附近的点比。

::anchor{id="thm-greatest-maximal"}
**定理**　设$S$是偏序集的子集。(1) 若$S$有最大元$g$，则$g$是$S$的唯一的极大元。(2) 若$S$是:term[链]{id="math.logic-sets.chain"}（chain），则$S$的极大元就是最大元。

:::proof
**证明**：(1) 设${x\in S}$，${g\preceq x}$。$g$是最大元，又有${x\preceq g}$。由反对称性，${x=g}$，所以$g$极大。若$m$也极大，由${m\preceq g}$得${g=m}$，所以只有这一个。

(2) 设$m$极大，任取${x\in S}$。$S$是链，$m$与$x$可比。若${m\preceq x}$，由$m$极大，${x=m}$。所以不管哪种情形，都有${x\preceq m}$，$m$是最大元。
:::

读法：有最大元时，极大元就是它。能排成一条线时，两者也没有分别。

由 (1)，有两个极大元就没有最大元。由 (2)，在:term[全序集]{id="math.logic-sets.total-order"}（totally ordered set）里两者是一回事。任意两个实数都可比，所以在实数里分不出「比谁都大」和「没有比它大的」。在偏序集里，正是不可比的元素把两者分开了。

::anchor{id="thm-finite-maximal"}
**定理**　非空的有限偏序集一定有极大元，也一定有极小元。

读法：从一个元素往上爬，还有更大的就接着爬。元素只有有限个，总会爬到头。

:::proof
**证明**：对元素个数归纳，只证极大元。只有一个元素时，它就极大。

设有$n$个元素的都有极大元，$P$有$n+1$个元素。去掉一个元素$a$，由:term[归纳假设]{id="math.logic-sets.induction-hypothesis"}（induction hypothesis），剩下的有极大元$m$。分两种情形。

若${m\prec a}$，则$a$极大。反设有${x\ne a}$使${a\preceq x}$，则$x$在剩下的里。由:term[传递性]{id="math.logic-sets.transitive"}（transitivity）${m\preceq x}$，而$m$在剩下的里极大，所以${x=m}$。于是${a\preceq m}$，连同${m\preceq a}$，由反对称性${a=m}$，矛盾。

若${m\prec a}$不成立，则$m$极大。设${x\in P}$，${m\preceq x}$。$x$不会是$a$，只能在剩下的里，所以${x=m}$。
:::

所以开头的两样东西里，2 到 10 没有「比谁都大」的。「没有比它大的」却一定有，因为只有有限个数。有限时，唯一的极大元就是最大元，证明见第 5 题。

无限的不一定有极大元，如${(\N,\le)}$。:term[佐恩引理]{id="math.logic-sets.zorn-lemma"}（Zorn's lemma）给出一个保证有的条件，见[选择公理与佐恩引理](lesson:math.logic-sets.axiom-of-choice)。

### 上界与上确界

按整除，4 和 6 的公倍数有$12,24,36,\dots$。它们都压得住 4 和 6，其中 12 整除别的每一个。

::anchor{id="def-upper-bound"}
设$S$是:term[偏序集]{id="math.logic-sets.poset"}$P$的:term[子集]{id="math.logic-sets.subset"}。若${u\in P}$，并且每个${x\in S}$都有${x\preceq u}$，就说$u$是$S$的:term[上界]{id="math.logic-sets.upper-bound"}（upper bound）。若${l\in P}$，并且每个${x\in S}$都有${l\preceq x}$，就说$l$是$S$的:term[下界]{id="math.logic-sets.lower-bound"}（lower bound）。

读法：上界压得住$S$的每一个元素，自己在不在$S$里都行。

为什么这样定义：没有:term[最大元]{id="math.logic-sets.greatest-element"}的集合，也可能从外面压得住，所以不要求${u\in S}$。边界情况：上界可以有很多个，也可以没有。${(\N,\le)}$里的全体偶数就没有上界。

::anchor{id="def-supremum"}
设$S$是偏序集$P$的子集。$S$在$P$里的全部上界若有:term[最小元]{id="math.logic-sets.least-element"}，它就叫作$S$的上确界（supremum），记作$\sup S$。$S$在$P$里的全部下界若有最大元，它就叫作$S$的下确界（infimum），记作$\inf S$。

读法：上确界是最紧的上界，别的上界都压在它上面。下确界是最紧的下界，它压得住别的每个下界。

为什么这样定义：上界往往有很多个，说明$S$到哪里为止的，是最紧的那一个。由最小元的唯一性，上确界至多有一个。

边界情况：有上界也不一定有上确界。几何图像的右图里，$\{a,b\}$的上界是$c$和$d$。它们不:term[可比]{id="math.logic-sets.comparable"}，上界里没有最小的。开头最后一问的答案也就是「不一定有」。

再看两个熟悉的例子：

- ${(\Pow(X),\subseteq)}$里${\sup\{A,B\}=A\cup B}$。因为$A\cup B$包含$A$和$B$，而包含这两者的集合都包含它。同样${\inf\{A,B\}=A\cap B}$。
- ${(\N^+,\mid)}$里，上界、下界就是公倍数、公因数。小学学过，公倍数都是最小公倍数（least common multiple）的倍数，公因数都是最大公因数（greatest common divisor）的因数。所以${\sup\{a,b\}=\operatorname{lcm}(a,b)}$，${\inf\{a,b\}=\gcd(a,b)}$。

::anchor{id="thm-max-sup"}
**定理**　设$S$是偏序集的子集。若$S$有最大元，则${\sup S=\max S}$。

:::proof
**证明**：$\max S$是$S$的上界。它属于$S$，所以每个上界$u$都满足${\max S\preceq u}$。这就是说，它是上界里的最小元。
:::

读法：集合里已经有压得住全体的，最紧的上界就是它。

反过来，有上确界不一定有最大元。按整除，$\{4,6\}$的上确界是 12，这个集合自己却没有最大元。

${(\R,\le)}$里的这几个概念，就是[实数的完备性](lesson:math.analysis.completeness)里的:term[上界]{id="math.analysis.upper-bound"}、:term[上确界]{id="math.analysis.supremum"}、:term[最大元]{id="math.analysis.maximum"}（maximum），那里上界、下界写作$M$、$m$。${(\Q,\le)}$里的$\{x\in\Q:x^2<2\}$有上界而没有上确界，也见那一节。

## 几何图像

![三幅哈斯图并排，每个元素写在一个圈里。左图标着有最大元：2 和 3 在最下面，2 往上连 4 和 6，3 往上连 6，4 和 6 都往上连最上面的 12，12 的圈用强调色，下面写着 12 是最大元，也是唯一的极大元。中图标着有极大元、没有最大元：最下面是 2、3、5、7，3 往上连 9 和 6，2 往上连 6、4 和 10，5 往上连 10，4 往上连 8，7 单独一点，6、7、8、9、10 的圈用强调色，下面写着 6 到 10 都是极大元，7 同时也是极小元。右图标着有上界、没有上确界：a、b 在下面，c、d 在上面，a 和 b 都往上连 c 和 d，c、d 的圈用强调色，下面写着 a、b 的上界是 c 和 d，两者不可比，没有最小的](maximal.svg)

在这三幅:term[哈斯图]{id="math.logic-sets.hasse-diagram"}（Hasse diagram）里，比大小都要沿着线往上看，光看谁画得高不行。一个元素要是还有比它大的，从它沿着线往上就走得到，见[偏序与全序](lesson:math.logic-sets.partial-orders)第 6 题。所以往上没有线的就是:term[极大元]{id="math.logic-sets.maximal-element"}。同样，往下没有线的就是:term[极小元]{id="math.logic-sets.minimal-element"}。

左图是 2、3、4、6、12 按整除。从别的数往上都走得到 12，它是:term[最大元]{id="math.logic-sets.greatest-element"}。2 和 3 都极小，没有:term[最小元]{id="math.logic-sets.least-element"}。

中图是 2 到 10 按整除。强调色的五个数往上都没有线，是极大元，没有最大元。7 和谁都不连，既极大又极小。

右图的:term[偏序集]{id="math.logic-sets.poset"}只有四个元素。$a$、$b$都比上面的两个小，此外不同的元素都不:term[可比]{id="math.logic-sets.comparable"}。$\{a,b\}$的:term[上界]{id="math.logic-sets.upper-bound"}是强调色的$c$和$d$，谁也不比谁小，所以没有上确界。倒过来看，$\{c,d\}$的:term[下界]{id="math.logic-sets.lower-bound"}是$a$和$b$，也没有下确界。

## 例题

### 例 1　一个偏序集里的六样东西

${S=\{2,3,4,6,8,9,12,18\}}$按整除。求$S$的:term[极大元]{id="math.logic-sets.maximal-element"}、:term[极小元]{id="math.logic-sets.minimal-element"}、:term[最大元]{id="math.logic-sets.greatest-element"}、:term[最小元]{id="math.logic-sets.least-element"}，以及$S$在${(\N^+,\mid)}$里的上确界、下确界。

**为什么想到这么做**：找极大元，逐个问「$S$里有没有它的别的倍数」。有两个极大元，就没有最大元。上确界、下确界到整个$\N^+$里找。

**推导**：分三步。

- 极大元：8、12、18 在$S$里没有别的倍数。其余的都有，如 4 整除 8，6 整除 12，9 整除 18，2 整除 4，3 整除 6。所以极大元是 8、12、18，没有最大元。
- 极小元：除了 2 和 3，各数都是 2 或 3 的倍数。2 和 3 在$S$里没有别的因数。所以极小元是 2 和 3，没有最小元。
- 上确界和下确界：:term[上界]{id="math.logic-sets.upper-bound"}是公倍数，都是最小公倍数 72 的倍数。:term[下界]{id="math.logic-sets.lower-bound"}是公因数，只有 1。所以${\sup S=72}$，${\inf S=1}$。

$S$里没有哪个数压得住全体，最紧的上界 72 和最紧的下界 1 都在$S$外面。所以求上确界，要先说清到哪里去找。

### 例 2　至多三个元素的子集

$P$由$\{1,2,3,4,5\}$的至多有三个元素的:term[子集]{id="math.logic-sets.subset"}组成，按$\subseteq$排。$P$的:term[极大元]{id="math.logic-sets.maximal-element"}是哪些？$P$的子集$\{\{1\},\{2\}\}$、$\{\{1,2\},\{3,4\}\}$有没有上确界？

**为什么想到这么做**：在整个:term[幂集]{id="math.logic-sets.power-set"}（power set）里，上确界是:term[并集]{id="math.logic-sets.union"}（union）。现在并集可能不在$P$里，要回到定义，看:term[上界]{id="math.logic-sets.upper-bound"}有哪些。

**推导**：有三个元素的，再添就不在$P$里，都极大。不到三个的还能添，不极大。

先看$\{\{1\},\{2\}\}$。它的上界，是$P$中包含$\{1,2\}$的集合。其中最小的就是$\{1,2\}$，它是上确界。

再看$\{\{1,2\},\{3,4\}\}$。同时包含这两个集合的，至少有四个元素，$P$里没有。所以它没有上界，也就没有上确界。

可见并集在不在$P$里很要紧。并集$\{1,2,3,4\}$被「至多三个」挡在外面，上确界就跟着没有了。

## 常见误区

- 「:term[极大元]{id="math.logic-sets.maximal-element"}就是:term[最大元]{id="math.logic-sets.greatest-element"}。」不对。$\{2,3\}$按整除，2 和 3 都极大，谁也不是最大元。在:term[链]{id="math.logic-sets.chain"}里两者是一回事，别处要分清。
- 「2 到 10 里最小的数是 2，所以按整除，:term[最小元]{id="math.logic-sets.least-element"}也是 2。」不对。2 不整除 3，按整除它只是:term[极小元]{id="math.logic-sets.minimal-element"}之一。说最大、最小，先要说清按哪个序。
- 「上确界一定属于这个集合。」不对。${(\Pow(X),\subseteq)}$里$\{A,B\}$的上确界是$A\cup B$。例如$\{1\}$和$\{2\}$的上确界是$\{1,2\}$，它和原来的两个集合都不同。
- 「有:term[上界]{id="math.logic-sets.upper-bound"}就有上确界。」不对。几何图像的右图里，$\{a,b\}$有两个上界，哪一个也不比另一个小。$\R$里有上界的非空集合都有上确界，靠的是数学分析的:term[确界原理]{id="math.analysis.supremum-principle"}（least-upper-bound property）。
- 「上确界只由这个集合决定。」不对，还要看在哪个:term[偏序集]{id="math.logic-sets.poset"}里取。例 2 的$P$里，$\{\{1,2\},\{3,4\}\}$没有上确界。在${(\Pow(\{1,2,3,4,5\}),\subseteq)}$里，它的上确界是$\{1,2,3,4\}$。
