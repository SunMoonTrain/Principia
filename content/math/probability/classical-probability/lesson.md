---
id: math.probability.classical-probability
title: |
  古典概型
goal: |
  会在等可能的有限样本空间里用计数求概率。
prerequisites: [math.probability.probability-axioms, math.probability.counting]
minutes: 29
summary: |
  样本点有限且等可能时，$P(A)=\frac{|A|}{|\Omega|}$，即$A$的样本点数除以总数。
status: reviewed
---

## 这一节要回答的问题

随便 23 个人聚在一起。一年有 365 天，人数还不到天数的十分之一。其中有两个人同一天过生日，是不是很稀奇？

各种结果的机会一样大时，求概率（probability）就成了数个数，这个问题也数得出来。可什么时候能说机会一样大？又该数哪些、怎样数，才不会前后矛盾？

## 讲解

### 等可能的样本点

掷一颗均匀的骰子，六个面对称，没有理由说哪一点更容易出现。于是规定六个:term[样本点]{id="math.probability.sample-point"}（sample point）的概率相等，都是$\frac16$。热学说气体分子没有哪个方向特殊（见[气体动理论](lesson:physics.thermal-physics.kinetic-theory#def-ideal-gas-model)），也是这样的想法。

::anchor{id="def-classical-model"}
设$P$是:term[样本空间]{id="math.probability.sample-space"}（sample space）$\Omega$上的概率。如果$\Omega$是有限集（finite set），并且各个样本点等可能（equally likely），即各个$P(\{\omega\})$都相等，就把$\Omega$连同$P$叫作:term[古典概型]{id="math.probability.classical-probability-model"}（classical probability model）。

读法：结果只有有限种，每一种的机会都一样大。

为什么这样定义：抛硬币、掷骰子、抽牌、抽签，由对称都可以这样规定。样本点又只有有限个，求概率就成了数个数。

边界情况：[概率的公理](lesson:math.probability.probability-axioms)例 2 的骰子，样本点有限，概率却不相等，不是古典概型。

::anchor{id="thm-classical"}
**定理**　在古典概型里，事件（event）$A$的概率是${P(A)=\frac{|A|}{|\Omega|}}$，其中$|A|$表示有限集$A$的元素个数。

:::proof
**证明**：设每个样本点的概率都是$p$。由[概率的公理](lesson:math.probability.probability-axioms#thm-finite-sample-space)定理 6，事件的概率等于它的各个样本点的概率之和。所以${P(A)=|A|\,p}$，${P(\Omega)=|\Omega|\,p}$。后者等于$1$，所以${p=\frac1{|\Omega|}}$，代进前者就是结论。
:::

读法：只要数两个数，事件里有几个样本点，一共有几个样本点，然后相除。

竖线中间是集合，不是绝对值。空集（empty set）的元素个数是$0$。课本把$|A|$写作$n(A)$。

$A$、$B$不相交（disjoint）时，${|A\cup B|=|A|+|B|}$，这就是:term[加法原理]{id="math.probability.addition-principle"}（addition principle）。两边除以$|\Omega|$，正是两个事件的:term[有限可加性]{id="math.probability.finite-additivity"}（finite additivity）。

取${B=A^{\mathrm c}}$，得${|A^{\mathrm c}|=|\Omega|-|A|}$。直接数$A$麻烦时，可以先数它的:term[对立事件]{id="math.probability.complementary-event"}（complementary event）。

等可能是模型的假设，换个样本空间可能就不成立。掷两颗均匀的骰子，规定 36 个有序对等可能。改取点数之和作样本点，从 2 到 12 有 11 个，就不等可能了：

- 和是 2 的只由$(1,1)$得到，概率是$\frac1{36}$。
- 和是 7 的由六个有序对得到，概率是${\frac6{36}=\frac16}$。

### 选样本空间

袋里有 3 个白球、2 个黑球，不放回（without replacement）地任取 2 个，各种取法等可能。求都是白球的概率。先给球编号，让每个球都认得出来。

- 分先后：一个一个地取，:term[样本空间]{id="math.probability.sample-space"}有${5\times4=20}$个:term[样本点]{id="math.probability.sample-point"}。都是白球的有${3\times2=6}$个，概率是${\frac6{20}=\frac3{10}}$。
- 不分先后：只看取到哪两个，样本空间有${\binom52=10}$个样本点。都是白球的有${\binom32=3}$个，概率也是$\frac3{10}$。

两种规定不矛盾。不放回地取$n$个时，每个:term[组合]{id="math.probability.combination"}（combination）恰好由$n!$个:term[排列]{id="math.probability.permutation"}（permutation）合成。排列等可能，组合就等可能。要紧的是前后一致：分子分先后、分母不分先后，得到的$\frac6{10}$就错了。

放回（with replacement）时，不分先后的结果却不等可能。分先后的有${5^2=25}$个，规定它们等可能。都是白球的有${3^2=9}$个，概率是$\frac9{25}$。

不分先后的有 15 个，由几个分先后的结果合成却不一样（见几何图像）：

- 两次取到同一个球的 5 个，各对应一个分先后的结果。
- 取到两个不同的球的 10 个，各由两个分先后的结果合成。

把这 15 个当作等可能，就会错成$\frac6{15}$。所以放回时按分先后来数。

### 抽样与分房

抽牌、验产品，都是从一堆对象里取几个（抽五张牌，抽到四张同点的机会见第 2 题）。

::anchor{id="thm-sampling"}
**定理**　$N$个对象里有$M$个带记号（$0<M<N$），$n$是正整数，$0\le k\le n$。(1) 不放回地取$n$个（$n\le N$），各种:term[组合]{id="math.probability.combination"}等可能，那么恰好取到$k$个带记号的概率是${\binom Mk\binom{N-M}{n-k}\Big/\binom Nn}$。(2) 放回地取$n$次，$N^n$种分先后的结果等可能，那么恰有$k$次取到带记号的概率是$\binom nk\frac{M^k(N-M)^{n-k}}{N^n}$。

:::proof
**证明**：(1) 先在带记号的里取$k$个，再在其余的里取${n-k}$个，由:term[乘法原理]{id="math.probability.multiplication-principle"}（multiplication principle）相乘。${k>M}$或者${n-k>N-M}$时取不到。这时式子里有一个:term[组合数]{id="math.probability.binomial-coefficient"}（binomial coefficient）是$0$，照样对。

(2) 先定是哪$k$次取到带记号的，有$\binom nk$种。这几次各有$M$种取法，其余各次有${N-M}$种，都乘起来，再除以$N^n$。
:::

读法：不放回时，带记号的和不带记号的分开挑，两个取法数相乘。放回时，还要先定哪几次取到带记号的。最后都除以总数。

把$n$个人随便分进$N$个房间，每人都有$N$间可去。一共有$N^n$种分法，规定它们等可能。${n\le N}$时，各人都不同房的有${N(N-1)\cdots(N-n+1)}$种，正是:term[排列数]{id="math.probability.number-of-permutations"}（number of permutations）。

开头的问题就是分房：把一年的 365 天当作房间。规定$n$个人生日的$365^n$种情形等可能（不算 2 月 29 日），生日全不相同的概率就是

$$
\frac{365\times364\times\cdots\times(365-n+1)}{365^n}.
$$

23 个人时，它约是$0.493$。所以至少有两人生日相同的概率约是$0.507$，已经过半。50 个人时，后者约是$0.970$。二十几个人里有两人同一天过生日，一点也不少见。

## 几何图像

![左图是 5 行 5 列的点阵，横的方向是第一次取到的号码 i，竖的方向是第二次取到的号码 j，都从 1 到 5；两个号码都不超过 3 的 9 个点用强调色画大，一条虚线从左下到右上穿过对角线上的 5 个点。中间的箭头上写着沿虚线对折。右图只剩对角线和它右下方的 15 个位置，横的方向是两个号码里较大的，竖的方向是较小的；对角线上的 5 个位置写着 1，其余 10 个位置写着 2，两个号码都不超过 3 的 6 个位置用强调色](fold.svg)

左图的点$(i,j)$表示第一次取到$i$号球、第二次取到$j$号球。25 个点是放回地取两次的:term[样本点]{id="math.probability.sample-point"}。1、2、3 号是白球，强调色的 9 个点是两次都取到白球。

沿虚线对折，$(i,j)$和$(j,i)$落到一处，合成一个不分先后的结果。右图写的数，是它由几个点合成。有的是 1，有的是 2，所以这 15 个结果不等可能。

不放回时，虚线上的 5 个点不会出现。剩下的 10 个结果都由 2 个点合成，照样等可能。

:::anim{component="function-plot"}
range: { x: [0, 61], y: [-0.06, 1.06] }
functions:
  - expr: "0.5 + 0*x"
    label: |
      概率$\frac12$
sequences:
  - expr: "1 - prod(j, 0, n - 1, (N - j)/N)"
    n: [1, 60]
    label: |
      $n$个人里至少有两人生日相同的概率
sliders:
  - name: N
    min: 100
    max: 700
    step: 5
    default: 365
    label: |
      一年的天数$N$
:::

横轴是人数$n$（图上写作 x），横线是$\frac12$。圆点的高度是$n$个人里至少有两人生日相同的概率，也就是$1$减去生日全不相同的概率。一年 365 天时，圆点从 23 人起高过横线。

把$N$从 150 拖到 600，天数是原来的 4 倍。过半要的人数从 15 变到 30，只是原来的 2 倍。

粗略地说，$n$个人配得成$\binom n2$对，每一对生日相同的概率都是$\frac1N$。人数是原来的 2 倍，对数就差不多是原来的 4 倍。

## 例题

### 例 1　两种算法对一对

12 件产品里有 4 件次品，不放回地任取 3 件，求恰有 1 件次品的概率。分先后、不分先后各算一遍。

**为什么想到这么做**：两个:term[样本空间]{id="math.probability.sample-space"}都等可能，结果应当一样，算两遍正好互相检验。分先后时别忘了，次品可以在三个位置中的任何一个。

**推导**：不分先后，由上面抽样的定理 (1)，

$$
\binom41\binom82\Big/\binom{12}3=\frac{4\times28}{220}=\frac{28}{55} .
$$

分先后，一共${12\times11\times10=1320}$种。次品在第几件有 3 种，次品是哪一件有 4 种，两件正品有$8\times7$种，共${3\times4\times8\times7=672}$种。概率是${\frac{672}{1320}=\frac{28}{55}}$，一样。

$\frac{28}{55}$约是$0.51$，这样抽三件，差不多两回里有一回恰好抽到一件次品。分不分先后都行，只要分子、分母用同一种数法。

### 例 2　抽签先抽后抽

10 张签里有 3 张有奖，10 个人依次各抽一张，不放回。第 5 个人抽到奖的概率是多少？

**为什么想到这么做**：把 10 张签编号，十个人抽完就是一个:term[全排列]{id="math.probability.permutation"}，规定$10!$个全排列等可能。只看第 5 个位置，不必管前面的人抽到什么。

**推导**：第 5 个位置是有奖的签，有 3 种。其余 9 张排在其余 9 个位置上，有$9!$种。所以概率是

$$
\frac{3\times9!}{10!}=\frac3{10} .
$$

把「第 5」换成第几都一样。在还没看到别人结果的时候，先抽后抽机会相等。

## 常见误区

- 「有$n$种结果，每种的概率就是$\frac1n$。」不一定：要各种结果等可能。掷两颗均匀的骰子，点数之积不是奇数就是偶数，积是奇数的概率却只有${\frac{3\times3}{36}=\frac14}$。明天下雨或者不下雨是两种结果，概率也不必都是$\frac12$。
- 「23 个人里，有人和我同一天生日的概率过半。」说的是两回事：过半的是「其中至少有两人生日相同」。另外 22 人里有人和我同一天，概率是${1-\bigl(\frac{364}{365}\bigr)^{22}\approx0.06}$。
- 「分子、分母各用各的数法，只要都没数错就行。」不对：分子数的:term[样本点]{id="math.probability.sample-point"}要正是分母里那些样本点的一部分。分先后就都分，不分就都不分。
