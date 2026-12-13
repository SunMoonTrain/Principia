---
id: math.abstract-algebra.permutation-parity
title: |
  置换的奇偶性
goal: |
  会把置换写成对换的乘积并判断它的奇偶，说明奇偶为什么和写法无关，并认出交错群$A_n$。
prerequisites: [math.abstract-algebra.symmetric-groups, math.abstract-algebra.homomorphisms]
minutes: 29
summary: |
  置换怎样拆成对换，个数的奇偶都一样；${n\ge2}$时偶置换占$S_n$的一半。
status: reviewed
---

## 这一节要回答的问题

1879 到 1880 年，美国风靡一种十五数码（15 puzzle）。4×4 的盒子里有 15 块编了号的滑块，空着一格，只能把空格旁边的滑块推进空格。

把排好的局面里 14、15 两块取出来对调，再放回去，空格仍在右下角。看着只差一步，可无论怎样滑，都排不回 1 到 15 的顺序。为什么？

## 讲解

### 对换

十五数码每滑一步，空格和一块滑块对调位置，别的格都不动。

::anchor{id="def-transposition"}
长度为$2$的:term[轮换]{id="math.abstract-algebra.cycle"}（cycle）$(a\ b)$叫作:term[对换]{id="math.abstract-algebra.transposition"}（transposition）。$S_n$里形如$(i\ \ i{+}1)$的对换叫作相邻对换（adjacent transposition），记作$s_i$。

为什么起名：对换只对调两个元素，是最简单的挪动。边界情况：${(a\ b)(a\ b)=e}$，对换是自己的:term[逆元]{id="math.abstract-algebra.inverse-element"}（inverse element）。

::anchor{id="thm-transposition-product"}
**定理 1**　$S_n$的每个:term[置换]{id="math.abstract-algebra.permutation"}（permutation）都能写成对换之积，$e$算作$0$个对换之积。具体地，${k\ge2}$时${(a_1\ a_2\ \dots\ a_k)=(a_1\ a_k)(a_1\ a_{k-1})\cdots(a_1\ a_2)}$。

读法：$k$-轮换拆成${k-1}$个对换。

:::proof
**证明**：乘积先做右边。$a_1$被$(a_1\ a_2)$送到$a_2$，此后不再动。$a_k$只被最后的$(a_1\ a_k)$送到$a_1$。

设${2\le i<k}$。$a_i$先不动，到$(a_1\ a_i)$时被送到$a_1$。紧接着$(a_1\ a_{i+1})$把它送到$a_{i+1}$，此后不再动。其余元素都不动。

由[轮换分解的定理](lesson:math.abstract-algebra.symmetric-groups#thm-cycle-decomposition)，置换是不相交的轮换之积，把长度不小于 2 的轮换逐个拆开即得。
:::

拆法不唯一：${(1\ 2\ 3)=(1\ 3)(1\ 2)}$，也等于${(2\ 3)(1\ 3)}$。个数也可以不同，${(1\ 3)=(1\ 2)(2\ 3)(1\ 2)}$。

### 逆序

体育课上按学号从左到右排队，只许相邻两人换位。队形乱到什么程度？

从左数第$i$个位置上站着$\sigma(i)$号，队形就是:term[置换]{id="math.abstract-algebra.permutation"}$\sigma$的两行记法（two-line notation）的下一行。第$i$、${i+1}$个人换位，新队形是$\sigma s_i$。先做右边的$s_i$，得${(\sigma s_i)(i)=\sigma(i+1)}$，${(\sigma s_i)(i+1)=\sigma(i)}$，别的位置不变。右乘$s_i$，就是把下一行的这两个数对调。

::anchor{id="def-inversion"}
设${\sigma\in S_n}$。若${i<j}$而${\sigma(i)>\sigma(j)}$，就说$(i,j)$是$\sigma$的一个逆序（inversion）。$\sigma$的逆序的个数叫作它的逆序数，记作$N(\sigma)$。

为什么这样定义：逆序就是站反了的两个人，逆序数量的是乱的程度。边界情况：只有$e$没有逆序。

::anchor{id="thm-adjacent-inversion"}
**定理 2**　设${\sigma\in S_n}$，${1\le i<n}$。则$N(\sigma s_i)$等于${N(\sigma)+1}$或${N(\sigma)-1}$。

读法：相邻两人换一次位，站反的对数恰好变一。

:::proof
**证明**：右乘$s_i$，只对调下一行第$i$、${i+1}$个数。不含这两个位置的一对，是不是逆序不变。

别的位置$p$在这两个位置的同一侧，和它们组成两对。这两对比的总是同一个数和同样两个数，逆序的个数不变。只有$(i,i+1)$这一对变了：是逆序的变成不是，不是的变成是。
:::

### 奇偶与写法无关

::anchor{id="thm-transposition-adjacent"}
**定理 3**　设${1\le i<j\le n}$。则:term[对换]{id="math.abstract-algebra.transposition"}$(i\ j)$是${2(j-i)-1}$个相邻对换之积：${(i\ j)=s_i\cdots s_{j-2}\,s_{j-1}\,s_{j-2}\cdots s_i}$，${j=i+1}$时就是$s_i$。

读法：任何两人对调，都能拆成奇数次相邻换位。

:::proof
**证明**：取任意$\sigma$。依次右乘$s_i,\dots,s_{j-1}$，把下一行第$i$个数一格格右移到第$j$个位置。共移${j-i}$次，原来第$j$个数退到了第${j-1}$个位置。

再依次右乘$s_{j-2},\dots,s_i$，把它左移到第$i$个位置，共${j-i-1}$次。中间的数左移一格又移回，结果正是$\sigma(i\ j)$。取${\sigma=e}$即得。
:::

::anchor{id="thm-parity"}
**定理 4（奇偶与写法无关）**　设:term[置换]{id="math.abstract-algebra.permutation"}$\sigma$写成了$k$个对换之积。则$k$与$N(\sigma)$同奇偶。

读法：怎样拆成对换，个数的奇偶都一样。

:::proof
**证明**：先看右乘一个对换${t=(i\ j)}$，${i<j}$。由定理 3，这是依次右乘${2(j-i)-1}$个相邻对换。由定理 2，每乘一个，逆序数加$1$或减$1$。奇数个$\pm1$加起来是奇数，所以$N(\sigma t)$与$N(\sigma)$的差是奇数。

再对$k$归纳。${k=0}$时${\sigma=e}$，${N(e)=0}$。

设${k\ge1}$。把最后一个对换记作$t$，前${k-1}$个之积记作$\tau$。由归纳假设，$N(\tau)$与${k-1}$同奇偶。再由上一段，${N(\sigma)=N(\tau t)}$与$k$同奇偶。
:::

### 偶置换与奇置换

::anchor{id="def-parity"}
能写成偶数个:term[对换]{id="math.abstract-algebra.transposition"}之积的:term[置换]{id="math.abstract-algebra.permutation"}，叫作:term[偶置换]{id="math.abstract-algebra.even-permutation"}（even permutation）；能写成奇数个对换之积的，叫作:term[奇置换]{id="math.abstract-algebra.odd-permutation"}（odd permutation）。

为什么这样定义：由定理 1、定理 4，每个置换恰是两者之一。边界情况：$e$是偶置换，对换是奇置换。

::anchor{id="def-sign"}
设${\sigma\in S_n}$。$\sigma$是偶置换时规定${\sgn\sigma=1}$，是奇置换时规定${\sgn\sigma=-1}$。$\sgn\sigma$叫作$\sigma$的:term[符号]{id="math.abstract-algebra.sign"}（sign of a permutation，sgn）。

为什么起名：用$\pm1$记奇偶，奇偶相加就成了相乘。由定理 4，${\sgn\sigma=(-1)^{N(\sigma)}}$。边界情况：对换的符号是$-1$。

::anchor{id="thm-sign-hom"}
**定理 5**　对任意${\sigma,\tau\in S_n}$，${\sgn(\sigma\tau)=\sgn\sigma\cdot\sgn\tau}$。也就是说，$\sgn$是$S_n$到${(\{1,-1\},\times)}$的:term[群同态]{id="math.abstract-algebra.homomorphism"}（group homomorphism）。

读法：奇乘奇得偶，奇乘偶得奇，和整数的奇偶相加一个样。

:::proof
**证明**：$\{1,-1\}$对乘法封闭，满足结合律。$1$是:term[单位元]{id="math.abstract-algebra.identity-element"}（identity element），$-1$是自己的:term[逆元]{id="math.abstract-algebra.inverse-element"}，所以成:term[群]{id="math.abstract-algebra.group"}（group）。

设$\sigma$是$k$个对换之积。$\tau$是$l$个对换之积。两串接起来，$\sigma\tau$是${k+l}$个对换之积。所以

$$
\sgn(\sigma\tau)=(-1)^{k+l}=(-1)^k(-1)^l=\sgn\sigma\cdot\sgn\tau.
$$
:::

::anchor{id="thm-cycle-sign"}
**定理 6**　$k$-:term[轮换]{id="math.abstract-algebra.cycle"}的符号是$(-1)^{k-1}$。设$\sigma$的:term[轮换型]{id="math.abstract-algebra.cycle-type"}（cycle type）是$k_1,\dots,k_r$，则${\sgn\sigma=(-1)^{k_1-1}\cdots(-1)^{k_r-1}}$。

读法：长度为偶数的轮换是奇置换。轮换型里偶数出现偶数次，就是偶置换，否则是奇置换。

:::proof
**证明**：由定理 1 的等式，${k\ge2}$时$k$-轮换是${k-1}$个对换之积。长度为$1$的轮换是$e$，是$0$个对换之积。把$\sigma$写成不相交的轮换之积，再由定理 5 逐个相乘。
:::

[行列式：有向面积与体积](lesson:math.linear-algebra.determinant)的证明思路里有一步「可以证明（这里不证）」。它和定理 4 有什么关系，见第 8 题。

### 交错群

::anchor{id="def-alternating-group"}
$S_n$里全体:term[偶置换]{id="math.abstract-algebra.even-permutation"}组成的集合记作$A_n$，叫作$n$次:term[交错群]{id="math.abstract-algebra.alternating-group"}（alternating group）。

为什么起名：偶置换接连做、撤回仍是偶置换，自成一:term[群]{id="math.abstract-algebra.group"}。确切地说，$A_n$是$\sgn$的:term[核]{id="math.abstract-algebra.kernel"}（kernel），所以是$S_n$的:term[子群]{id="math.abstract-algebra.subgroup"}（subgroup），见[核是子群的定理](lesson:math.abstract-algebra.homomorphisms#thm-kernel-image)。

边界情况：${A_3=\{e,(1\ 2\ 3),(1\ 3\ 2)\}}$。:term[奇置换]{id="math.abstract-algebra.odd-permutation"}的全体却不是子群，它不含$e$。

::anchor{id="thm-alternating-order"}
**定理 7**　${n\ge2}$时，${|A_n|=\frac{n!}2}$。

读法：$S_n$的:term[置换]{id="math.abstract-algebra.permutation"}里，奇、偶各占一半。

:::proof
**证明**：取${t=(1\ 2)}$。由定理 5，$\sigma$与$\sigma t$一奇一偶，所以${\sigma\mapsto\sigma t}$把偶置换送到奇置换。由${(\sigma t)t=\sigma}$，不同的偶置换送到不同的奇置换。每个奇置换$\rho$又是偶置换$\rho t$的像，所以奇、偶置换一样多，各有$\frac{n!}2$个。
:::

## 几何图像

![两幅并排的连线图，各有上下两排圆点，上排从左到右标 1 到 6，下排也标 1 到 6。左图从上排的每个数连一条线到下排的另一个数：1 连 2，2 连 5，3 连 1，4 连 6，5 连 3，6 连 4，左边写着上排是 i、下排是 σ(i)。线和线的交叉处画着实心圆点，共 6 个。从 3、4 出发的两条线用强调色。图下写着左：σ，6 个交叉点。右图只把从上排 3、4 出发的两条强调色的线的下端对调：3 连 6，4 连 1，其余不变；交叉处的圆点共 7 个，3、4 两条线之间的那一个画得大一些，用强调色。图下写着右：σs₃，7 个交叉点](inversions.svg)

左图把上排的$i$连到下排的$\sigma(i)$，下一行是$2,5,1,6,3,4$。两条线交叉，当且仅当它们组成一个逆序，所以交叉点数就是$N(\sigma)$。右图对调了从 3、4 出发的两条线的下端，得到$\sigma s_3$。这两条线和别的线的交叉点总数没变，它们之间多了一个交叉，见定理 2。

![两个 4 乘 4 的方盘并排。左盘里 15 块方形滑块从左上起按行写着 1 到 15，右下角是空格，填成浅色；盘下写着排好的局面。右盘和左盘一样，只是最下一行的 14、15 两块对调了位置，这两块用强调色，空格仍在右下角；盘下写着 14、15 对调](fifteen.svg)

左边是排好的十五数码，右边是开头那个局面，空格都在右下角，见例 1。

## 例题

### 例 1　十五数码

开头的局面为什么滑不回排好的样子？

**为什么想到这么做**：每滑一步是一次对调。要说明怎样滑都不行，就找一个怎样滑都不变的量。

**推导**：格子从左上起按行编号 1 到 16，空格看成第 16 块。局面看成:term[置换]{id="math.abstract-algebra.permutation"}$\pi$：第$c$格里是第$\pi(c)$块。排好的局面是$e$，开头的局面是:term[对换]{id="math.abstract-algebra.transposition"}$(14\ 15)$。

空格在第$b$格时，把相邻的第$c$格的滑块推进来，新局面是$\pi(b\ c)$。所以滑$m$步，就是右乘$m$个对换。

把 16 个格像棋盘那样涂成黑白两色。空格每滑一步挪到相邻的格，换一次颜色。它回到右下角时颜色复原，所以$m$是偶数。

由定理 5，这时局面的:term[符号]{id="math.abstract-algebra.sign"}是${(-1)\cdot(-1)^m=-1}$，是:term[奇置换]{id="math.abstract-algebra.odd-permutation"}。排好的局面却是:term[偶置换]{id="math.abstract-algebra.even-permutation"}，所以滑不回去。不论滑块怎样绕，空格回到原处时，局面的奇偶总和开头一样。

## 常见误区

- 「长度是奇数的:term[轮换]{id="math.abstract-algebra.cycle"}，是:term[奇置换]{id="math.abstract-algebra.odd-permutation"}。」不对：由定理 6，$k$-轮换的:term[符号]{id="math.abstract-algebra.sign"}是$(-1)^{k-1}$。${(1\ 2\ 3)=(1\ 3)(1\ 2)}$是两个:term[对换]{id="math.abstract-algebra.transposition"}之积，是:term[偶置换]{id="math.abstract-algebra.even-permutation"}。
- 「把:term[置换]{id="math.abstract-algebra.permutation"}排回$e$，至少要做的对换个数就是逆序数。」不对：$(1\ 3)$的逆序数是$3$，可它本身就是一个对换，做一次就排好了。逆序数管的是相邻对换，见定理 2。
