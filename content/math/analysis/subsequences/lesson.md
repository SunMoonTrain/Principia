---
id: math.analysis.subsequences
title: |
  子列与致密性定理
goal: |
  知道子列的定义，会用闭区间套证明有界数列必有收敛的子列（波尔查诺-魏尔斯特拉斯定理）。
prerequisites: [math.analysis.nested-intervals]
minutes: 27
summary: |
  收敛数列的子列都收敛于同一极限；有界数列一定有收敛的子列。
status: reviewed
---

## 这一节要回答的问题

掷一颗骰子，一直掷下去，记下每次的点数，得到一个数列。它乱七八糟，多半不:term[收敛]{id="math.analysis.convergent-sequence"}（convergent sequence）。可六个点数里，至少有一个会出现无穷多次。把这些项按顺序挑出来，就是一个常数数列，当然收敛。

换成$[0,1]$里的数，情形就不同了。一个数列的每一项都在$[0,1]$里，项与项可以全不相同，忽大忽小，没有任何规律。还能不能总从里面挑出一串收敛的项？

## 讲解

### 子列

::anchor{id="def-subsequence"}
设$\{a_n\}$是一个数列，$n_1<n_2<n_3<\cdots$是一串严格递增（strictly increasing）的正整数。按顺序取出$a_{n_1},a_{n_2},a_{n_3},\dots$，得到的数列$\{a_{n_k}\}$（$k=1,2,3,\dots$）叫作$\{a_n\}$的:term[子列]{id="math.analysis.subsequence"}（subsequence）。

读法：从左往右走，挑中的留下，没挑中的跳过，一直挑下去，不回头。

子列的编号是$k$。$a_{n_k}$是子列的第$k$项，它在原数列里排第$n_k$位。几个例子：

- 偶数项$\{a_{2k}\}$，这时${n_k=2k}$。奇数项$\{a_{2k-1}\}$也是子列。
- $\{a_{2^k}\}$，跳得越来越远。
- $\{a_n\}$本身，这时${n_k=k}$。
- 去掉前$N$项，剩下的$\{a_{N+k}\}$。

为什么这样定义：子列可以跳过任意多项，但要保持原来的先后次序，而且要取无穷多项。这样才谈得上它自己的:term[极限]{id="math.analysis.sequence-limit"}（limit of a sequence，lim）。

反例：$a_3,a_2,a_1,a_6,a_5,a_4,\dots$打乱了次序。$a_5,a_5,a_5,\dots$停在一项上不走。它们的下标都不是严格递增的，不合定义。只取$a_1,a_2,a_3$就停下，也不行，它不是一个（无穷）数列。

由${n_1\ge1}$和${n_{k+1}>n_k}$，用归纳法得${n_k\ge k}$。也就是说，子列的第$k$项，在原数列里至少排第$k$位。

### 收敛数列的子列

::anchor{id="thm-subsequence-limit"}
**定理 1**　若$a_n\to L$，则$\{a_n\}$的每个:term[子列]{id="math.analysis.subsequence"}都:term[收敛]{id="math.analysis.convergent-sequence"}于$L$。

读法：整个数列都趋于$L$，从里面怎么挑，挑出来的还是趋于$L$。

:::proof
**证明**：任给${\varepsilon>0}$。有正整数$N$，使${n>N}$时${|a_n-L|<\varepsilon}$。当${k>N}$时，${n_k\ge k>N}$，所以

$$
|a_{n_k}-L|<\varepsilon .
$$

这说明${a_{n_k}\to L}$。
:::

定理 1 的逆否命题（contrapositive），是判断:term[发散]{id="math.analysis.divergent-sequence"}（divergent sequence）很快的办法。找到下面两样中的一样，原数列就是发散数列：

- 两个子列，收敛于不同的数。
- 一个不收敛的子列。

例如$\{(-1)^n\}$的偶数项全是$1$，奇数项全是$-1$，两个子列收敛于不同的数。所以它发散。

### 致密性定理

::anchor{id="thm-bolzano-weierstrass"}
**定理 2**　:term[有界数列]{id="math.analysis.bounded-sequence"}（bounded sequence）一定有:term[收敛]{id="math.analysis.convergent-sequence"}的:term[子列]{id="math.analysis.subsequence"}。这叫作:term[致密性定理]{id="math.analysis.bolzano-weierstrass"}（Bolzano-Weierstrass theorem），也叫波尔查诺-魏尔斯特拉斯定理。

读法：无穷多项挤在一段有限的范围里，总能从中挑出一串，挤向某一个数。

:::proof
**证明**：设对所有$n$都有${|a_n|\le M}$。说一个区间「含无穷多项」，是指有无穷多个$n$使$a_n$在这个区间里。

先二分。令${I_1=[-M,M]}$，它含所有的项。把它平分成左右两个闭区间，每一项至少落在其中一个里。要是两半都只含有限项，合起来也只有有限项。

所以至少有一半含无穷多项，取这样的一半作为$I_2$。

一直这样二分下去，得到一串一个套一个的闭区间$I_k$，每个都含无穷多项。$I_k$的长度是$\frac{2M}{2^{k-1}}$，趋于$0$。这是一个:term[闭区间套]{id="math.analysis.nested-intervals"}（nested intervals）。由:term[闭区间套定理]{id="math.analysis.nested-interval-theorem"}（nested interval theorem），有一个$\xi$属于每个$I_k$。

再挑下标。取${n_1=1}$。已经取好$n_k$时，$I_{k+1}$含无穷多项，其中一定有下标大于$n_k$的。取这样的下标里最小的一个，作为$n_{k+1}$。

这样${n_1<n_2<\cdots}$，得到一个子列。$a_{n_k}$和$\xi$都在$I_k$里，距离不超过这个区间的长度：

$$
|a_{n_k}-\xi|\le\frac{2M}{2^{k-1}}\to0 .
$$

由:term[夹逼定理]{id="math.analysis.squeeze-theorem"}（squeeze theorem），${a_{n_k}\to\xi}$。
:::

为什么要盯住「含无穷多项」：我们要挑出无穷多项，下标还要越来越大。所以每一步留下的区间里，必须有用不完的项可挑。只含有限项的那一半，再往后挑几次就没得挑了。

这就回答了开头的问题。$[0,1]$里的数列不管多乱，它有界，就总能挑出一串收敛的项。骰子的例子只是最简单的情形：只有六个值，挤在一起的那些项干脆相等。

定理只说收敛的子列存在，不说它唯一，也不说:term[极限]{id="math.analysis.sequence-limit"}是多少。$\{(-1)^n\}$就有收敛于$1$和收敛于$-1$的两种子列。

「有界」去掉了，结论就可能不成立。$\{n\}$无界，它的任何子列都满足${a_{n_k}=n_k\ge k}$，也无界，没有一个收敛。证明里还用了闭区间套定理，它靠的是:term[实数的完备性]{id="math.analysis.real-completeness"}（completeness of the real numbers）。只有有理数时会怎样，见第 7 题。

## 几何图像

![对数列 (−1)ⁿ(1 + 1/n)/3 做致密性定理里的二分：区间缩向 1/3，每个区间里挑一项](bw-bisection.svg)

最上面是数列

$$
a_n=\frac{(-1)^n}{3}\Bigl(1+\frac1n\Bigr)
$$

的项。奇数项从左边挤向$-\frac13$，偶数项从右边挤向$\frac13$。

下面每一行是证明里的一个区间$I_k$，从${I_1=[-1,1]}$开始。留下的总是含无穷多项的那一半，两半都含时，这里取右边。区间上的圆点，是在$I_k$里挑出的那一项，下标越来越大。

区间缩向${\xi=\frac13}$。挑出的$a_1,a_2,a_4,a_6,a_8,a_{10},\dots$，就是一个:term[收敛]{id="math.analysis.convergent-sequence"}于$\frac13$的:term[子列]{id="math.analysis.subsequence"}。

:::anim{component="function-plot"}
range: { x: [0, 41], y: [-0.75, 0.6] }
functions:
  - expr: "1/3"
    label: |
      $y=\frac13$
  - expr: "-1/3"
    label: |
      $y=-\frac13$
sequences:
  - expr: "(1 + 1/n) / 3"
    n: [2, 40]
    step: 2
    label: |
      偶数项$a_{2k}$
  - expr: "-(1 + 1/n) / 3"
    n: [1, 39]
    step: 2
    label: |
      奇数项$a_{2k-1}$
:::

还是这个数列，横轴换成序号$n$，偶数项、奇数项分开着色。两个子列各自收敛，:term[极限]{id="math.analysis.sequence-limit"}不同，所以整个数列:term[发散]{id="math.analysis.divergent-sequence"}。鼠标移到第$n$项附近时，只有$a_n$所属的那个子列显示读数。

## 例题

### 例 1　找出几个收敛于不同极限的子列

设${a_n=\bigl(1+\frac1n\bigr)\sin\frac{n\pi}{2}}$。证明$\{a_n\}$:term[发散]{id="math.analysis.divergent-sequence"}。

**为什么想到这么做**：$\sin\frac{n\pi}{2}$随$n$每 4 个一循环，依次取$1,0,-1,0$。按$n$除以$4$的余数把项分组，每一组都是一个:term[子列]{id="math.analysis.subsequence"}。组内的$\sin\frac{n\pi}{2}$是常数，:term[极限]{id="math.analysis.sequence-limit"}一眼就能看出。找到两个极限不同的子列，就能用定理 1 断定发散。

**推导**：取${n=4k}$，${\sin\frac{4k\pi}{2}=\sin2k\pi=0}$。所以${a_{4k}=0}$，趋于$0$。

取${n=4k+1}$，

$$
\sin\frac{(4k+1)\pi}{2}=\sin\Bigl(2k\pi+\frac{\pi}{2}\Bigr)=1 ,
$$

所以${a_{4k+1}=1+\frac{1}{4k+1}}$，趋于$1$。

这两个子列的极限不同，由定理 1，$\{a_n\}$发散。同样，${a_{4k+3}=-1-\frac{1}{4k+3}}$，趋于$-1$，这是第三个子列极限。

证明发散，不必逐个排除每个实数$L$。拿出两个合不到一起的子列就够了。

### 例 2　所有收敛子列的极限都相同，数列就收敛

设$\{a_n\}$:term[有界]{id="math.analysis.bounded-sequence"}，并且它的每个:term[收敛]{id="math.analysis.convergent-sequence"}的:term[子列]{id="math.analysis.subsequence"}都收敛于同一个数$L$。证明${a_n\to L}$。

**为什么想到这么做**：要证收敛，正面不好下手，就用反证。假设$a_n$不收敛于$L$。按否定形式，会有无穷多项离$L$至少$\varepsilon_0$远。

这无穷多项组成一个有界的子列。:term[致密性定理]{id="math.analysis.bolzano-weierstrass"}又能从中挑出收敛的子列，它的:term[极限]{id="math.analysis.sequence-limit"}离$L$也至少$\varepsilon_0$远。这就和条件矛盾。

**推导**：假设$a_n$不收敛于$L$。由[数列的极限](lesson:math.analysis.sequences-limits)里不收敛的否定形式，有${\varepsilon_0>0}$，对每个$N$都有${n>N}$满足

$$
|a_n-L|\ge\varepsilon_0 .
$$

所以这样的$n$有无穷多个。把它们从小到大排成$m_1<m_2<\cdots$，得到子列$\{a_{m_j}\}$。它的每一项离$L$都至少$\varepsilon_0$远。

$\{a_{m_j}\}$和$\{a_n\}$一样有界。由致密性定理，它有收敛的子列，把这个子列记作$\{b_i\}$，设${b_i\to L'}$。子列的子列，下标仍严格递增，所以$\{b_i\}$也是$\{a_n\}$的子列。按条件，${L'=L}$。

另一方面，$b_i$都是$\{a_{m_j}\}$里的项，所以${|b_i-L|\ge\varepsilon_0}$。由绝对值不等式，

$$
\bigl||b_i-L|-|L'-L|\bigr|\le|b_i-L'| ,
$$

右边趋于$0$。由:term[夹逼定理]{id="math.analysis.squeeze-theorem"}，${|b_i-L|\to|L'-L|}$。再由:term[保不等式性]{id="math.analysis.order-limit-theorem"}（order limit theorem），${|L'-L|\ge\varepsilon_0>0}$，和${L'=L}$矛盾。所以${a_n\to L}$。

条件里的「有界」不能去掉。$0,1,0,2,0,3,\dots$的收敛子列全都收敛于$0$，它自己却无界，:term[发散]{id="math.analysis.divergent-sequence"}。跑到无穷远去的那些项，收敛的子列看不见。

## 常见误区

- 「有一个:term[子列]{id="math.analysis.subsequence"}:term[收敛]{id="math.analysis.convergent-sequence"}，原数列就收敛。」不对：$\{(-1)^n\}$的偶数项子列收敛，它本身却:term[发散]{id="math.analysis.divergent-sequence"}。要每个子列都收敛才行，$\{a_n\}$本身也是自己的子列。
- 「无界数列没有收敛的子列。」不对：:term[致密性定理]{id="math.analysis.bolzano-weierstrass"}没有说无界时怎样。$0,1,0,2,0,3,\dots$无界，奇数项却全是$0$。
- 「$a_{n_k}$的下标$n_k$就是子列的第几项。」子列的第$k$项是$a_{n_k}$，编号是$k$。$n_k$是它在原数列里的位置，而且${n_k\ge k}$。
- 「两个子列收敛于同一个数，原数列就收敛。」要看这两个子列合起来，是否用尽了从某一项起的所有项。偶数项和奇数项合起来用尽了所有项，结论成立（第 5 题）。可$\{a_{3k}\}$和$\{a_{3k+1}\}$合起来，还漏掉了$\{a_{3k+2}\}$，管不住它。
