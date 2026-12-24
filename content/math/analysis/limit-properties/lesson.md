---
id: math.analysis.limit-properties
title: |
  收敛数列的基本性质
goal: |
  会证明收敛数列的极限唯一、数列有界，并用保号性比较极限的大小。
prerequisites: [math.analysis.sequences-limits]
minutes: 23
summary: |
  收敛数列极限唯一、必有界，从某一项起和非零的极限同号。
status: reviewed
---

## 这一节要回答的问题

有一个数列，你只知道它的:term[极限]{id="math.analysis.sequence-limit"}（limit of a sequence，lim）是$\frac1{1000}$，别的一概不知。它的前一亿项可以是任何数，这些都不影响极限。

知道得这么少，下面三个问题却都有确定的答案：

- $0$和$\frac1{1000}$只差千分之一。$0$会不会也是它的极限？
- 它的项会不会大得没有边？
- 它会不会有无穷多项是负数？

## 讲解

### 极限只有一个

::anchor{id="thm-limit-unique"}
**定理 1（:term[极限]{id="math.analysis.sequence-limit"}的唯一性）**　:term[收敛数列]{id="math.analysis.convergent-sequence"}（convergent sequence）只有一个极限。

:::proof
**证明**：设${a_n\to L_1}$，又${a_n\to L_2}$，假设${L_1\ne L_2}$。取${\varepsilon=\frac{|L_1-L_2|}2}$，它是正数。于是有正整数$N_1$、$N_2$：

- ${n>N_1}$时，${|a_n-L_1|<\varepsilon}$。
- ${n>N_2}$时，${|a_n-L_2|<\varepsilon}$。

取一个${n>\max\{N_1,N_2\}}$，两个不等式同时成立，于是

$$
|L_1-L_2|\le|L_1-a_n|+|a_n-L_2|<2\varepsilon=|L_1-L_2| ,
$$

矛盾。所以${L_1=L_2}$。
:::

为什么取两个数距离的一半：这时$L_1$和$L_2$的$\varepsilon$:term[邻域]{id="math.analysis.neighborhood"}（neighborhood）恰好在中点相接、没有公共部分。数列从某一项起要同时待在两个邻域里，做不到。

正因为极限唯一，记号$\lim_{n\to\infty}a_n$才有意义：它指的是一个确定的数。

开头的第一个问题有了答案。数列收敛于$\frac1{1000}$，就不会也收敛于$0$。两个数差得再少，也隔着正的距离，取它的一半作$\varepsilon$就能分开。

### 收敛数列有界

::anchor{id="def-bounded"}
如果存在正数$M$，使数列的每一项都满足$|a_n|\le M$，就说$\{a_n\}$是:term[有界数列]{id="math.analysis.bounded-sequence"}（bounded sequence），也说它有界。这时数列的所有项都落在区间$[-M,M]$里。

读法：有一个数，管得住所有项的绝对值。

为什么这样定义：有界说的是整个数列「不会跑得没边」。它要求每一项都满足，不只是从某一项起。

例如$\{(-1)^n\}$有界，取${M=1}$就行。$\{n\}$无界：不管正数$M$取多大，总有正整数大于$M$，它就是数列里的一项。

::anchor{id="thm-convergent-bounded"}
**定理 2**　:term[收敛数列]{id="math.analysis.convergent-sequence"}一定有界。

:::proof
**证明**：设${a_n\to L}$。取${\varepsilon=1}$，得到正整数$N$。${n>N}$时${|a_n-L|<1}$，从而

$$
|a_n|\le|a_n-L|+|L|<1+|L| .
$$

前$N$项只有有限个，令

$$
M=\max\bigl\{|a_1|,|a_2|,\dots,|a_N|,\ 1+|L|\bigr\} ,
$$

则每一项都满足${|a_n|\le M}$。
:::

这个证明的思路以后会反复用：后面无穷多项用:term[极限]{id="math.analysis.sequence-limit"}管住，前面有限项单独处理。

开头的第二个问题也有了答案：不会，收敛就有界。前一亿项可以很大，可它们只有有限个，里面总有绝对值最大的。只是光凭极限，说不出界是多少。

定理 2 反过来不成立：$\{(-1)^n\}$有界，却是:term[发散数列]{id="math.analysis.divergent-sequence"}（divergent sequence）。但它的逆否命题（contrapositive）很有用：无界的数列一定发散，例如$\{n\}$和$\{(-2)^n\}$。

### 保号性

::anchor{id="thm-sign-preserving"}
**定理 3**　设$a_n\to L$。若$L>0$，则对任意满足$0<r<L$的数$r$，从某一项起都有$a_n>r$，特别地$a_n>0$；若$L<0$，则从某一项起$a_n<0$。这条性质叫作:term[保号性]{id="math.analysis.sign-preservation"}（sign-preserving property）。

读法：:term[极限]{id="math.analysis.sequence-limit"}是正数，数列后面的项就都是正数，而且不会太靠近$0$。极限是负数时，后面的项都是负数。

:::proof
**证明**：设${L>0}$，${0<r<L}$。取${\varepsilon=L-r}$，它是正数。有正整数$N$，使${n>N}$时${|a_n-L|<L-r}$，从而

$$
a_n>L-(L-r)=r>0 .
$$

${L<0}$时，由定义直接看出${-a_n\to-L}$，而${-L>0}$。对$\{-a_n\}$用刚证的结论即可。
:::

为什么叫保号性：极限不为零时，它的符号被数列从某一项起的所有项「继承」下来。

这回答了开头的第三个问题。极限$\frac1{1000}$虽小，却是正数。所以从某一项起每一项都是正数，负的项至多有有限个。

边界情况：${L=0}$时，推不出项的符号。${\frac{(-1)^n}n\to0}$，各项却一正一负地交替。

::anchor{id="thm-order-limit"}
**推论**　设$a_n\to a$，$b_n\to b$，并且从某一项起$a_n\le b_n$，则$a\le b$。这条性质叫作:term[保不等式性]{id="math.analysis.order-limit-theorem"}（order limit theorem）。

读法：两个数列都有极限时，各项比出来的大小次序，取极限以后不会颠倒。

:::proof
**证明**：设${n>N_0}$时${a_n\le b_n}$。假设${a>b}$，取${\varepsilon=\frac{a-b}2}$。由极限的定义，有正整数$N_1$、$N_2$：

- ${n>N_1}$时，${a_n>a-\varepsilon=\frac{a+b}2}$。
- ${n>N_2}$时，${b_n<b+\varepsilon=\frac{a+b}2}$。

取${n>\max\{N_0,N_1,N_2\}}$，就有${a_n>b_n}$，和${a_n\le b_n}$矛盾。所以${a\le b}$。
:::

特别地，若从某一项起${a_n\ge0}$，则${\lim_{n\to\infty}a_n\ge0}$，只要这个极限存在。

不等号取极限以后会变弱：${\frac1n>0}$对每一项都成立，极限却是$0$。所以两个数列都有极限时，由${a_n<b_n}$只能推出${a\le b}$，推不出${a<b}$。

## 几何图像

![L₁、L₂ 的 ε 邻域在中点相接，数列从某一项起只能待在其中一个里](two-limits.svg)

这是定理 1 的证明画成的图：取${\varepsilon=\frac{|L_1-L_2|}2}$，两条横带在中点相接、没有公共部分。数列若:term[收敛]{id="math.analysis.convergent-sequence"}于$L_1$，从某一项起就全在上面的带子里，再也进不了下面那条。所以它不可能同时收敛于$L_2$。

:::anim{component="function-plot"}
range: { x: [0, 61], y: [-2, 2.6] }
functions:
  - expr: "L"
    label: |
      $y=L$
  - expr: "L / 2"
    label: |
      $y=\frac{L}{2}$
sequences:
  - expr: "L + 2 * (-1)^n / n"
    n: [1, 60]
    label: |
      $a_n=L+\frac{2(-1)^n}{n}$
points:
  - { x: "floor(4 / L)", y: "L / 2" }
sliders:
  - name: L
    min: 0.1
    max: 1.5
    step: 0.05
    default: 0.8
    label: |
      极限$L$
:::

这个数列收敛于$L$，$L$是正数。横线${y=\frac L2}$上有一个单独标出的点，它的横坐标是不超过$\frac4L$的最大整数，记作$N$。${n>N}$时，

$$
|a_n-L|=\frac2n<\frac L2 ,
$$

所以${a_n>\frac L2>0}$，这就是:term[保号性]{id="math.analysis.sign-preservation"}。

把$L$往$0$拖，$N$越来越靠右，但总存在。$L$真到了$0$，就推不出项的符号了。

## 例题

### 例 1　若$a_n\ge0$且$a_n\to L$，则$\sqrt{a_n}\to\sqrt{L}$

**为什么想到这么做**：先得确认$\sqrt L$有意义，也就是${L\ge0}$，这正是:term[保不等式性]{id="math.analysis.order-limit-theorem"}给的。要估计$|\sqrt{a_n}-\sqrt L|$，自然想到分子有理化，把根号的差变成$a_n-L$。后者由条件能任意小。${L=0}$时分母会出问题，单独处理。

**推导**：把$\{a_n\}$和常数数列$0$比较，由保不等式性得${L\ge0}$。

先看${L=0}$。任给${\varepsilon>0}$，把条件用在正数$\varepsilon^2$上，得到正整数$N$。${n>N}$时${0\le a_n<\varepsilon^2}$，开方得${0\le\sqrt{a_n}<\varepsilon}$。

再看${L>0}$：

$$
\bigl|\sqrt{a_n}-\sqrt{L}\bigr|=\frac{|a_n-L|}{\sqrt{a_n}+\sqrt{L}}\le\frac{|a_n-L|}{\sqrt{L}} .
$$

任给${\varepsilon>0}$，把条件用在正数$\sqrt L\,\varepsilon$上，得到正整数$N$。${n>N}$时${|a_n-L|<\sqrt L\,\varepsilon}$。代进上式，得${|\sqrt{a_n}-\sqrt L|<\varepsilon}$。

两种情况都得到$\sqrt{a_n}$:term[收敛]{id="math.analysis.convergent-sequence"}于$\sqrt L$。这是说，求极限和开平方可以换次序：先开方再取极限，和先取极限再开方，结果一样。例如${1+\frac1n\to1}$，所以${\sqrt{1+\frac1n}\to1}$。

### 例 2　让分母离开$0$

设$b_n\to b$，$b\ne0$。证明：从某一项起$|b_n|>\frac{|b|}{2}$，因而从某一项起$b_n\ne0$，并且$\bigl|\frac{1}{b_n}\bigr|<\frac{2}{|b|}$。

**为什么想到这么做**：[极限的四则运算与夹逼定理](lesson:math.analysis.limit-arithmetic)要证${\frac1{b_n}\to\frac1b}$，得先保证$b_n$不会太靠近$0$。

$b$到$0$的距离是$|b|$。$\varepsilon$取这段距离的一半，$b$的$\varepsilon$:term[邻域]{id="math.analysis.neighborhood"}就整个离开了原点。这和:term[保号性]{id="math.analysis.sign-preservation"}的证明是同一个想法。

**推导**：取${\varepsilon=\frac{|b|}2}$，它是正数。有正整数$N$，使${n>N}$时${|b_n-b|<\frac{|b|}2}$。于是

$$
|b_n|\ge|b|-|b-b_n|>|b|-\frac{|b|}{2}=\frac{|b|}{2}>0 ,
$$

所以${b_n\ne0}$，且${\bigl|\frac1{b_n}\bigr|<\frac2{|b|}}$。

前$N$项里可能有等于$0$的，但那只是有限项，不影响后面的讨论。这个估计说明，极限不是$0$的数列取倒数，从某一项起不会大得失控。

## 常见误区

- 「:term[极限]{id="math.analysis.sequence-limit"}是正数，每一项就都是正数。」不对，:term[保号性]{id="math.analysis.sign-preservation"}只管从某一项起。把常数数列$1,1,1,\dots$的前一百项都改成$-1$，极限还是$1$。
- 「$a_n\to0$，所以从某一项起$a_n$保持同一个符号。」不对，保号性要求极限不为零，$\frac{(-1)^n}{n}\to0$的项正负交替。
- 「数列无界，后面的项就都很大。」不对，$1,0,2,0,3,0,\dots$无界，可后面总还有等于$0$的项。无界只是说，没有一个数管得住所有的项。
- 「从某一项起都有${|a_n|\le M}$，每一项就都有${|a_n|\le M}$。」不对，前面的有限项可以超过$M$。这样的数列确实:term[有界]{id="math.analysis.bounded-sequence"}，可界要取$M$和前面各项绝对值里最大的那个，不一定是$M$本身。
