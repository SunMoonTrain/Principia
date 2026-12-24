---
id: math.analysis.real-construction
title: |
  用戴德金分割构造实数
goal: |
  知道怎样用有理数的分割定义实数，并看懂确界原理在这种构造下为什么成立。
prerequisites: [math.analysis.completeness]
minutes: 37
summary: |
  把实数定义成它左边的有理数之集；上确界就是这些集合的并。
status: reviewed
proofPolicy: sketch
---

## 这一节要回答的问题

$\frac12$可以只用整数说清楚：它是$1$除以$2$。$\sqrt2$呢？说它是平方等于$2$的正数，得先有这样一个数，可有理数里没有。说它是$1.414\cdots$，写到哪一位停下，写出来的都还是有理数。

手里只有有理数，能不能把$\sqrt2$造出来？

还有一件事。[实数的完备性](lesson:math.analysis.completeness)把:term[确界原理]{id="math.analysis.supremum-principle"}（least-upper-bound property）当作实数的基本性质接受了下来。数要是自己造的，能不能不再假设它，而是证明它？

## 讲解

### 用左边的有理数描述一个数

每个数都把有理数分成两部分：比它小的，和不比它小的。

在$\frac32$处切，左边是${\{p\in\Q:p<\frac32\}}$，它没有:term[最大元]{id="math.analysis.maximum"}（maximum，max）。右边有最小的数，就是$\frac32$。

在$\sqrt2$处切，左边是

$$
\sigma=\{p\in\Q:p<0\}\cup\{p\in\Q:p^2<2\} .
$$

记号$\cup$表示把两个集合的元素合在一起，叫作:term[并集]{id="math.logic-sets.union"}（union）。$\sigma$没有最大元，右边也没有最小的数，切口落在一个「洞」上（见几何图像）。

写出$\sigma$只用到有理数，不必先知道$\sqrt2$是什么。于是可以反过来，用这个集合来定义$\sqrt2$。

::anchor{id="def-dedekind-cut"}
有理数集的子集$\alpha$如果满足：(1) $\alpha$非空，并且$\alpha\ne\Q$；(2) 若$p\in\alpha$，有理数$q<p$，则$q\in\alpha$；(3) $\alpha$没有最大元，即每个$p\in\alpha$都有$r\in\alpha$使$r>p$；就叫作一个:term[戴德金分割]{id="math.analysis.dedekind-cut"}（Dedekind cut）。

读法：它是有理数轴的左半边，切口处的那个数不算在内。

为什么这样定义，三条各管一件事：

- (1) 说这半边既不空，也不是全部。
- (2) 说它是「左」半边。里面有一个数，比这个数小的有理数就都在里面。
- (3) 管切口。切口处的数如果是有理数，就归右边。这样每个有理数只对应一个戴德金分割。

边界情况：${\{p\in\Q:p\le\frac32\}}$满足 (1)、(2)，却有最大元$\frac32$，不是戴德金分割。$\frac32$对应的是${\{p\in\Q:p<\frac32\}}$。

由 (2) 还能得到一句后面常用的话。**有理数$a$不在$\alpha$里，里面的数就都小于$a$。** 不然里面就有$a$，或者有比$a$大的数。后一种情形由 (2)，$a$还是在里面。

::anchor{id="def-real-number"}
所有戴德金分割组成的集合记作$\R$，它的元素叫作实数（real number）。有理数$r$对应戴德金分割$r^*=\{p\in\Q:p<r\}$，叫作有理分割（rational cut）；不是有理分割的戴德金分割叫作无理数（irrational number）。

读法：一个实数，就是它左边的全部有理数合成的那个集合。

$r^*$确实是戴德金分割。$r-1$在里面，$r$不在，所以 (1) 成立。(2) 一看就知道。再看 (3)：里面随便取一个$p$，它和$r$的中点比$p$大，也在里面。

为什么这样定义：一个数完全由「哪些有理数比它小」决定，那就干脆把这个集合当作这个数。[造有理数](lesson:math.logic-sets.rational-construction)时也是这样，一个有理数是一类比值相同的整数对组成的集合。

$r\mapsto r^*$把$\Q$放进了$\R$。下面要定义大小和加法，它们用在$r^*$上，与有理数原来的一致。

边界情况：$\sigma$是戴德金分割，却不等于任何$r^*$，证明见第 5 题。所以它是无理数。它配不配叫$\sqrt2$，要等定义了乘法，看它的平方是不是$2$。

### 大小关系与确界原理

::anchor{id="def-cut-order"}
对实数$\alpha$、$\beta$，规定$\alpha\le\beta$当且仅当$\alpha\subseteq\beta$，$\alpha<\beta$当且仅当$\alpha\subsetneq\beta$。

读法：左边的有理数越多，数越大。

为什么这样定义：比小的数还小的有理数，也比大的数小。对有理数来说，${r^*\subseteq s^*}$当且仅当${r\le s}$，和原来的大小一致。

边界情况：一般的集合按包含关系比较，常常谁也不包含谁，比如$\{1\}$和$\{2\}$。:term[分割]{id="math.analysis.dedekind-cut"}却不会这样，这是下面的定理 1。

::anchor{id="thm-cut-total-order"}
**定理 1**　任意两个实数$\alpha$、$\beta$，$\alpha\le\beta$和$\beta\le\alpha$至少有一个成立。

:::proof
**证明**：设${\alpha\le\beta}$不成立。这时$\alpha$里有一个数不在$\beta$里，$\beta$里的数就都比它小。由 (2)，这些数都在$\alpha$里。所以${\beta\subseteq\alpha}$，即${\beta\le\alpha}$。
:::

读法：随便拿两个实数，总能比出大小。

::anchor{id="thm-cut-supremum"}
**定理 2**　$\R$的每个有:term[上界]{id="math.analysis.upper-bound"}（upper bound）的非空子集$A$，都有:term[上确界]{id="math.analysis.supremum"}（supremum，sup），它就是$A$里所有分割的:term[并集]{id="math.logic-sets.union"}$\gamma=\bigcup_{\alpha\in A}\alpha$，即至少属于其中一个分割的有理数组成的集合。

:::proof
**证明**：先证$\gamma$是分割。

- (1) $A$非空，里面的分割也非空，所以$\gamma$非空。设$\beta$是$A$的一个上界。$A$里每个分割都包含在$\beta$里，它们的并集$\gamma$也是。$\beta$不是$\Q$，$\gamma$更不是。
- (2)、(3) 设${p\in\gamma}$，它属于某个${\alpha\in A}$。比$p$小的有理数都在$\alpha$里。$\alpha$里还有比$p$大的数。它们也都在$\gamma$里。

再证$\gamma$是最小的上界。它包含$A$里的每个分割，所以是上界。设$\delta$也是上界，$A$里每个分割都包含在$\delta$里。于是${\gamma\subseteq\delta}$，即${\gamma\le\delta}$。
:::

读法：把这些分割里的有理数全部收在一起，就得到上确界。

为什么想到并集：一个有理数比上确界小，就是比$A$里的某个数小。所以上确界左边的有理数，正好是$A$里各个分割的数合在一起。

边界情况：$A$是空集时，并集是空集。$A$没有上界时，并集是整个$\Q$。这两个都不满足 (1)，不是实数。

开头的第二个问题有了答案。把数定义成集合以后，:term[确界原理]{id="math.analysis.supremum-principle"}从假设变成了定理，要做的只是取并集。

### 运算

::anchor{id="def-cut-sum"}
对实数$\alpha$、$\beta$，规定$\alpha+\beta=\{p+q:p\in\alpha,\ q\in\beta\}$。

读法：从两个集合里各取一个数相加，所有这样的和，就组成两个实数之和。

为什么这样定义：比$\alpha+\beta$小的有理数，应该能拆成两份，一份比$\alpha$小，一份比$\beta$小。

边界情况：相反数不能照样定义成${\{-p:p\in\alpha\}}$。那是有理数轴的右半边，不满足 (2)。

正确的写法是

$$
-\alpha=\{p\in\Q:\text{有某个有理数 }s>0\text{，使}-p-s\notin\alpha\} .
$$

多减一个$s$，是为了去掉切口处的数。例如$r^*$的相反数，照这样算正是$(-r)^*$。

乘法先对正数定义。$\alpha$、$\beta$都大于$0^*$时，规定

$$
\alpha\beta=\{p\in\Q:p\le0\}\cup\{rs:r\in\alpha,\ s\in\beta,\ r>0,\ s>0\} ,
$$

再按符号推广到一般情形。

::anchor{id="thm-real-ordered-field"}
**定理 3**　照上面的大小、加法和乘法，$\R$是一个有序域（ordered field）：四则运算照有理数的规矩算，$\alpha<\beta$时$\alpha+\gamma<\beta+\gamma$，两个正数之积是正数。

:::proof
**证明思路**：先验证$\alpha+\beta$是:term[分割]{id="math.analysis.dedekind-cut"}，加上$0^*$不变，这是第 6 题。加法的交换律、结合律来自有理数的。再验证${\alpha+(-\alpha)=0^*}$，然后对乘法、对大小逐条验证。这些很繁琐，但没有新的想法。
:::

读法：造出来的数可以照平常的规矩加减乘除、比大小。

定理 2、3 合起来说：$\R$是满足:term[确界原理]{id="math.analysis.supremum-principle"}的有序域。在保持运算和大小的意义下，这样的数系只有一个。这是定理，这里不证。前面各节用到的实数性质，现在都有了来历。

最后回到开头的第一个问题。

::anchor{id="thm-cut-sqrt-two"}
**定理 4**　设$\sigma=\{p\in\Q:p<0\}\cup\{p\in\Q:p^2<2\}$，则$\sigma\sigma=2^*$。

:::proof
**证明**：$\sigma$里有$1$，所以它大于$0^*$，乘积照上面对正数的规定算。两边都含有所有不大于$0$的有理数，只要比较正数。

在$\sigma$里任取两个正数${r\ge s}$。则${rs\le r^2<2}$，所以$rs$在$2^*$里。

反过来，设有理数$t$满足${0<t<2}$。取正整数${n>\frac5{2-t}}$，再取最大的正整数$k$，使${\bigl(\frac kn\bigr)^2<2}$。

令${r=\frac kn}$，它是$\sigma$里的正数。${r<2}$，所以${k<2n}$。而$\frac{k+1}n$的平方不小于$2$，所以

$$
r^2\ge2-\frac{2k+1}{n^2}>2-\frac5n>t .
$$

于是正数$\frac tr$小于$r$，它也在$\sigma$里。${t=r\cdot\frac tr}$，所以$t$在$\sigma\sigma$里。
:::

读法：$\sigma$的平方恰好是$2$。它就是要造的$\sqrt2$，从头到尾只用到有理数。

## 几何图像

![两条有理数轴：上面在有理数 3/2 处切开，右边有最小元 3/2；下面在 √2 处切开，左边没有最大元，右边也没有最小元，切口处是一个洞](dedekind-cut.svg)

上面一条在有理数$\frac32$处切开。左半边没有:term[最大元]{id="math.analysis.maximum"}，右半边最小的数是$\frac32$。

下面一条在$\sqrt2$处切开。左半边没有最大的数，右半边也没有最小的数，切口落在洞上。:term[戴德金分割]{id="math.analysis.dedekind-cut"}只记左半边，就用它来代表这个洞里的数。

## 例题

### 例 1　有理分割的加法

证明：对有理数$r$、$s$，$r^*+s^*=(r+s)^*$。

**为什么想到这么做**：两边都是有理数的集合。证明它们相等，就证明互相包含。

**推导**：先设${p\in r^*}$，${q\in s^*}$。则${p+q<r+s}$，所以$p+q$在$(r+s)^*$里。

反过来，设有理数${t<r+s}$。令${h=\frac{r+s-t}2}$，它是正数，并且

$$
t=(r-h)+(s-h) .
$$

第一个括号小于$r$，第二个括号小于$s$。所以$t$在$r^*+s^*$里。

这说明先在有理数里相加，和先换成$r^*$、$s^*$再相加，结果一样。把$r$和$r^*$看成同一个数，加法不会算错。

### 例 2　两个实数之间有有理数

设$\alpha<\beta$，证明有有理数$r$使$\alpha<r^*<\beta$。

**为什么想到这么做**：${\alpha<\beta}$说明，有一个有理数$p$在后者里、不在前者里。$\beta$没有:term[最大元]{id="math.analysis.maximum"}，比$p$再大一点的$r$还在里面，用它就够了。

**推导**：$\beta$里有不属于$\alpha$的数，取一个，记作$p$。$\beta$没有最大元，再取${r\in\beta}$，使${r>p}$。

先证${\alpha<r^*}$。$\alpha$不含$p$，所以里面的数都小于$p$。它们也就都小于$r$，因此${\alpha\subseteq r^*}$。而$p$在$r^*$里，不在$\alpha$里，两者不相等。

再证${r^*<\beta}$。$r$在$\beta$里，由 (2)，比它小的有理数也都在，因此${r^*\subseteq\beta}$。而$r$不在$r^*$里，两者不相等。

所以两个不同的实数不管靠得多近，中间总夹着有理数。

## 常见误区

- 「:term[戴德金分割]{id="math.analysis.dedekind-cut"}就是把有理数一分为二的两个集合。」这里只记左半边$\alpha$，右半边是剩下的有理数，不必另记。还规定了左半边没有:term[最大元]{id="math.analysis.maximum"}，不然同一个有理数会对应两种切法。
- 「$\sqrt2$是先有的，分割只是描述它。」在这一节里次序反过来。先有$\sigma$这个有理数的集合，再规定它是$\sqrt2$。它的平方等于$2^*$，是证出来的（定理 4）。
- 「:term[确界原理]{id="math.analysis.supremum-principle"}在这个构造里还是假设。」不是。它是定理 2，:term[上确界]{id="math.analysis.supremum"}就是并集。
