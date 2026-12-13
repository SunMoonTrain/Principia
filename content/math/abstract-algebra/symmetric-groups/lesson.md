---
id: math.abstract-algebra.symmetric-groups
title: |
  置换群
goal: |
  会用轮换表示置换，计算置换的乘积和阶，并写出$\sigma(a_1\ \dots\ a_k)\sigma^{-1}$。
prerequisites: [math.abstract-algebra.subgroups, math.logic-sets.composition-inverse]
minutes: 30
summary: |
  置换都能写成不相交的轮换之积，阶是各轮换长度的最小公倍数。
status: reviewed
---

## 这一节要回答的问题

一副 52 张的牌从正中分成两半，各 26 张。再一张隔一张地交错合起来，原来最上面的一张仍在最上面。这叫完美外洗（perfect out-shuffle），熟练的魔术师做得到。

照这样洗 8 次，整副牌竟回到了最初的次序。为什么偏偏是 8 次？

## 讲解

### 置换

先只看 8 张牌，从上往下的位置编号$0$到$7$。外洗一次，位置 0、1、2、3 上的牌依次去位置 0、2、4、6。位置 4、5、6、7 上的去 1、3、5、7。

::anchor{id="def-permutation"}
有限集（finite set）$X$到自身的双射（bijection），叫作$X$的:term[置换]{id="math.abstract-algebra.permutation"}（permutation）。

为什么这样定义：洗牌、换座位只关心谁去了哪里，这正是映射（map）。要撤得回，就得是双射。排列是排成的一队，置换是谁去哪里，说的是一回事。

$\{1,\dots,n\}$的置换有$n!$个。1 有$n$个去处，2 剩下$n-1$个，依次相乘，这是乘法原理。边界情况：把$1,2,3$依次送到$2,2,1$，不是单射（injective），就不是置换。

::anchor{id="def-two-line"}
置换$\sigma$常写成两行，上一行写各元素，下一行写它们的像，叫作两行记法（two-line notation）。

为什么这样写：每个元素去哪，一眼就看得到。边界情况：恒等映射（identity map）的两行相同。上面的外洗写出来是

$$
\sigma=\begin{pmatrix}0&1&2&3&4&5&6&7\\0&2&4&6&1&3&5&7\end{pmatrix}.
$$

### 对称群

::anchor{id="def-symmetric-group"}
$\{1,\dots,n\}$的全部:term[置换]{id="math.abstract-algebra.permutation"}组成的集合记作$S_n$。规定乘积$\sigma\tau$为复合$\sigma\circ\tau$，先做右边的$\tau$。$S_n$对这个乘法成:term[群]{id="math.abstract-algebra.group"}（group），叫作$n$次:term[对称群]{id="math.abstract-algebra.symmetric-group"}（symmetric group）。

:::proof
**证明**：两个双射的复合（composition）[仍是双射](lesson:math.logic-sets.composition-inverse#thm-inverse-composite)，所以乘积是$S_n$上的:term[二元运算]{id="math.abstract-algebra.binary-operation"}（binary operation）。复合满足[结合律](lesson:math.logic-sets.composition-inverse#thm-composition-laws)。恒等映射$\mathrm{id}$是:term[单位元]{id="math.abstract-algebra.identity-element"}（identity element），在群里写作$e$。

$\sigma$是双射，所以有[逆映射](lesson:math.logic-sets.composition-inverse#thm-inverse-bijective)（inverse map）$\sigma^{-1}$，它也是双射。$\sigma^{-1}$就是$\sigma$的:term[逆元]{id="math.abstract-algebra.inverse-element"}（inverse element）。
:::

为什么这样定义：一切置换都放进来，接着做、撤回都不会跑出去。次序照着$\sigma(\tau(x))$写。有的书约定$\sigma\tau$先做$\sigma$，要留意。边界情况：$S_1$只有$e$，任何有限集合的置换也照样成群。

### 轮换

外洗时，位置 1 的牌去 2，位置 2 的去 4，位置 4 的又回到 1。这三个位置自己转成一圈。

::anchor{id="def-cycle"}
设$a_1,\dots,a_k$是$X$里互不相同的元素。把$a_1$送到$a_2$、$a_2$送到$a_3$……$a_k$送回$a_1$，其余元素都不动的:term[置换]{id="math.abstract-algebra.permutation"}，叫作:term[轮换]{id="math.abstract-algebra.cycle"}（cycle），记作$(a_1\ a_2\ \dots\ a_k)$。$k$叫作它的长度，也说它是$k$-轮换。两个轮换里写出的元素没有相同的，就说它们不相交（disjoint）。

为什么这样定义：轮换是最简单的转一圈，置换都由它拼成。${k\ge2}$时，同一个轮换有$k$种写法，如${(1\ 2\ 4)=(2\ 4\ 1)=(4\ 1\ 2)}$。边界情况：长度为$1$的轮换$(a)$就是$e$。

::anchor{id="thm-disjoint-commute"}
**定理**　不相交的轮换$\alpha$、$\beta$可以交换，即${\alpha\beta=\beta\alpha}$。

:::proof
**证明**：$\alpha$里写出的元素组成集合$A$。$\beta$里写出的组成$B$。设${x\in A}$，则$\alpha(x)$也在$A$里。$\beta$不动这两个元素，所以${\alpha\beta(x)=\alpha(x)=\beta\alpha(x)}$。

${x\in B}$时同理。$x$不在${A\cup B}$里时，两边都不动它。
:::

::anchor{id="thm-cycle-decomposition"}
**定理**　有限集合上的每个置换都能写成两两不相交的轮换之积。分解出的长度不小于 2 的轮换是哪几个，由置换定死。

读法：置换就是几个各转各的圈。

:::proof
**证明**：设置换是$\sigma$。取$x$，沿$x,\sigma(x),\sigma^2(x),\dots$往下走。只有有限个元素，总有${i<j}$使${\sigma^i(x)=\sigma^j(x)}$。两边用$\sigma^{-i}$送回去，由[幂的运算律](lesson:math.abstract-algebra.subgroups#thm-power-laws)得${\sigma^{j-i}(x)=x}$。

设$k$是使${\sigma^k(x)=x}$的最小正整数。则$x,\sigma(x),\dots,\sigma^{k-1}(x)$互不相同，否则同样会有更小的$k$。轮换$(x\ \sigma(x)\ \dots\ \sigma^{k-1}(x))$在这$k$个元素上和$\sigma$一样。

两圈有公共元素时，从它出发绕的是同一圈，所以两圈相同或不相交。每一圈写成轮换，别的圈都不动这一圈的$y$和$\sigma(y)$。所以乘起来在每个元素上都和$\sigma$一样。

唯一：设$\sigma$已写成不相交的轮换之积，$x$在其中的$c$里。同样的道理，$c$里的$y$都满足${\sigma(y)=c(y)}$。于是$c$就是$(x\ \sigma(x)\ \sigma^2(x)\ \dots)$，由$\sigma$定死。$\sigma$挪动的元素都得写进长度不小于 2 的轮换，所以这些轮换只能是那几圈。
:::

::anchor{id="def-cycle-type"}
把置换写成不相交的轮换之积，各轮换的长度从大到小排成一列，每个不动的元素记一个$1$，叫作它的:term[轮换型]{id="math.abstract-algebra.cycle-type"}（cycle type）。

为什么起名：它由置换定死，置换的:term[阶]{id="math.abstract-algebra.element-order"}（order of an element）只看它。边界情况：$S_n$里$e$的轮换型是$n$个 1。

### 置换的阶

::anchor{id="thm-permutation-order"}
**定理**　设$\sigma$写成长度为$k_1,\dots,k_r$的不相交的:term[轮换]{id="math.abstract-algebra.cycle"}之积。则$\sigma$的:term[阶]{id="math.abstract-algebra.element-order"}是$k_1,\dots,k_r$的[最小公倍数](lesson:math.abstract-algebra.divisibility#def-lcm)（least common multiple），即被它们都整除的最小正整数。

读法：各个圈各转各的，要所有的圈同时转回原处。

:::proof
**证明**：先看$k$-轮换$c$。$c^m$把其中每个元素沿圈往后挪$m$格。所以${c^m=e}$当且仅当${k\mid m}$。

设${\sigma=c_1\cdots c_r}$，$c_i$是$k_i$-轮换。它们两两可交换，对$m$归纳得${\sigma^m=c_1^m\cdots c_r^m}$。取$c_i$里的元素$x$，别的$c_j^m$都不动它。所以${\sigma^m(x)=c_i^m(x)}$。

于是${\sigma^m=e}$当且仅当每个${c_i^m=e}$。即每个$k_i$都整除$m$。这样的最小正整数$m$，就是最小公倍数。
:::

### 换标签

::anchor{id="thm-relabel"}
**定理**　设${\sigma\in S_n}$，$(a_1\ \dots\ a_k)$是$S_n$里的:term[轮换]{id="math.abstract-algebra.cycle"}。则${\sigma(a_1\ \dots\ a_k)\sigma^{-1}=(\sigma(a_1)\ \dots\ \sigma(a_k))}$。

读法：把轮换里的每个数，换成$\sigma$送它去的那个数。

:::proof
**证明**：$\sigma$是单射，右边的$\sigma(a_i)$互不相同，是一个轮换。记$\tau$为左边的轮换，下标按模$k$算。取${y=\sigma(a_i)}$，则${\sigma\tau\sigma^{-1}(y)=\sigma(\tau(a_i))=\sigma(a_{i+1})}$，和右边一样。

$y$不是任何$\sigma(a_i)$时，$\sigma^{-1}(y)$不在轮换里。所以$\tau$不动它。于是${\sigma\tau\sigma^{-1}(y)=y}$，右边也不动$y$。
:::

$\tau$是几个不相交的轮换之积时，中间插进$\sigma^{-1}\sigma$，逐个换标签。$\sigma$是单射，换出的轮换仍两两不相交，长度不变。所以$\sigma\tau\sigma^{-1}$和$\tau$的:term[轮换型]{id="math.abstract-algebra.cycle-type"}相同。

## 几何图像

![左边上下两排各 8 个小方框。上排标着洗之前，方框里从左到右写着 0 到 7；下排标着洗一次之后，方框里从左到右写着 0、4、1、5、2、6、3、7，是各张牌原来的位置。每张牌从上排画一条箭头到下排的新位置：从 1、2、4 出发的三条用强调色，从 3、5、6 出发的三条用另一种颜色，0 和 7 竖直落下，是灰色。右边是箭头图：1、2、4 三个圆圈排成三角形，箭头从 1 到 2、2 到 4、4 回到 1，旁边写着 (1 2 4)；3、6、5 三个圆圈也排成三角形，箭头从 3 到 6、6 到 5、5 回到 3，旁边写着 (3 6 5)；0 和 7 两个圆圈各有一个指回自己的小箭头](out-shuffle.svg)

左图的每条箭头，从一张牌原来的位置指到外洗一次后的位置。下排方框里的数读起来是一个排列，箭头合起来是一个:term[置换]{id="math.abstract-algebra.permutation"}。右图只留下这个置换，按圈画开：两个 3-:term[轮换]{id="math.abstract-algebra.cycle"}，位置$0$、$7$不动，见例 1。

## 例题

### 例 1　8 张牌和 52 张牌

写出 8 张牌外洗的:term[轮换]{id="math.abstract-algebra.cycle"}分解和:term[阶]{id="math.abstract-algebra.element-order"}。52 张牌为什么洗 8 次复原？

**为什么想到这么做**：洗几次复原，就是这个:term[置换]{id="math.abstract-algebra.permutation"}的阶，所以先分解。

**推导**：从位置$1$起，${1\to2\to4\to1}$。再从$3$起，${3\to6\to5\to3}$。$0$、$7$不动。所以

$$
\sigma=(1\ 2\ 4)(3\ 6\ 5),
$$

:term[轮换型]{id="math.abstract-algebra.cycle-type"}是$3,3,1,1$。阶是两个$3$的最小公倍数，${\ord(\sigma)=3}$：8 张牌洗 3 次就复原。

52 张时位置是$0$到$51$。上半的位置$i$（${i\le25}$）去$2i$。下半的位置${26+j}$去${2j+1}$，正比$2(26+j)$少 51。所以除了最下面一张不动，位置$i$都去$2i$除以 51 的余数。

对洗的次数$m$归纳，:term[同余式]{id="math.abstract-algebra.congruence"}（congruence）两边同乘 2。洗$m$次后，位置${i\le50}$的牌在$2^mi$除以 51 的余数处。${2^8=256=5\times51+1}$，所以${2^8\equiv1\pmod{51}}$，洗 8 次每张牌都回原处。

位置$1$的牌依次到$2,4,8,16,32,13,26,1$，第 8 次才回来，所以阶正是$8$。分解开有 6 个 8-轮换和$(17\ 34)$：位置 17、34 的两张牌每洗一次就对调。

### 例 2　重新编号的座位

5 个人每周按同一规则换座位。用旧座位号写，规则是${\tau=(1\ 2\ 3)(4\ 5)}$：坐 1 号的换到 2 号，等等。学期中座位重新编号，旧$i$号改成新$\sigma(i)$号，

$$
\sigma=\begin{pmatrix}1&2&3&4&5\\2&4&1&5&3\end{pmatrix}.
$$

用新座位号写，规则是什么？

**为什么想到这么做**：把新号翻回旧号，按旧规则换，再翻成新号。

**推导**：坐新$b$号的人，旧号是$\sigma^{-1}(b)$。他按规则换到旧号$\tau(\sigma^{-1}(b))$，这个座位的新号是$\sigma(\tau(\sigma^{-1}(b)))$。所以新规则是$\sigma\tau\sigma^{-1}$，由换标签的定理，

$$
\sigma\tau\sigma^{-1}=(\sigma(1)\ \sigma(2)\ \sigma(3))(\sigma(4)\ \sigma(5))=(2\ 4\ 1)(5\ 3).
$$

还是三人一圈、两人对调，只是号码变了。反过来乘的$\sigma^{-1}\tau\sigma$是$(1\ 5\ 3)(2\ 4)$，就错了。

## 常见误区

- 「$(1\ 2)(2\ 3)$从左往右算：1 先到 2，再到 3，所以是$(1\ 3\ 2)$。」不对：乘积先做右边，$(2\ 3)$不动 1，$(1\ 2)$再把它送到 2，结果是$(1\ 2\ 3)$。反过来的$(2\ 3)(1\ 2)$才是$(1\ 3\ 2)$。所以${n\ge3}$时$S_n$不是:term[阿贝尔群]{id="math.abstract-algebra.abelian-group"}（abelian group）。
- 「:term[置换]{id="math.abstract-algebra.permutation"}的:term[阶]{id="math.abstract-algebra.element-order"}是各:term[轮换]{id="math.abstract-algebra.cycle"}长度的乘积。」不对：$(1\ 2)(3\ 4\ 5\ 6)$的阶是$4$，不是$8$。转 4 次时两个圈都回到了原处。两个轮换的长度:term[互素]{id="math.abstract-algebra.coprime"}（coprime）时，阶才等于乘积，因为两个数的[最小公倍数](lesson:math.abstract-algebra.divisibility#def-lcm)是$\frac{ab}{\gcd(a,b)}$。
