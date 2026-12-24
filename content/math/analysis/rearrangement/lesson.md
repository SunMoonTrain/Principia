---
id: math.analysis.rearrangement
title: |
  级数的重排
goal: |
  知道绝对收敛的级数重排后和不变，而条件收敛的级数可以重排成任意的和（黎曼重排定理）。
prerequisites: [math.analysis.series-cauchy]
minutes: 43
summary: |
  绝对收敛的级数重排后和不变；条件收敛的级数能重排成任意和。
status: reviewed
---

## 这一节要回答的问题

有限个数相加，换个次序，和不变。无穷多个数就不一定了。交错调和级数（alternating harmonic series）${1-\frac12+\frac13-\frac14+\cdots}$是一个:term[收敛级数]{id="math.analysis.convergent-series"}（convergent series），和约是$0.693$。[交错级数与绝对收敛](lesson:math.calculus.alternating-series)里把它排成「一正两负」，和就只剩一半。

那么还能排成别的数吗？一项不多，一项不少，只换次序，能不能让和恰好是$\pi$？

要是能，什么样的:term[级数]{id="math.analysis.series"}（series）才可以放心地换次序？

## 讲解

### 重排

「一正两负」的排法是

$$
1-\frac12-\frac14+\frac13-\frac16-\frac18+\frac15-\cdots
$$

把新:term[级数]{id="math.analysis.series"}第$n$项在原级数里的位置记作$\sigma(n)$，列出来是：

| $n$ | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| $\sigma(n)$ | 1 | 2 | 4 | 3 | 6 | 8 | 5 |

一直排下去，每个正整数在第二行里恰好出现一次。

::anchor{id="def-rearrangement"}
设$\sigma$把正整数一一对应（bijection）到正整数，即每个正整数恰好是一个$\sigma(n)$。级数$\sum_{n=1}^\infty a_{\sigma(n)}$叫作$\sum_{n=1}^\infty a_n$的一个:term[重排]{id="math.analysis.rearrangement"}（rearrangement）。

读法：原来的每一项都用上，每一项只用一次，只是换了先后。

为什么这样定义：丢掉一些项，或者把一项用两次，和也可能变，可那不是换次序的缘故。下面两种都不是重排：

- 只取奇数项，即${\sigma(n)=2n-1}$。偶数项丢了。
- 给级数加括号。它没有换次序，只是少看了一些:term[部分和]{id="math.analysis.partial-sum"}（partial sum）。

重排以后还:term[收敛]{id="math.analysis.convergent-series"}吗？和变不变？先看好的情形。

::anchor{id="thm-rearrangement-absolute"}
**定理 1**　若$\sum a_n$:term[绝对收敛]{id="math.analysis.absolute-convergence"}（absolute convergence），和是$S$，则它的每个重排$\sum a_{\sigma(n)}$也绝对收敛，和也是$S$。

读法：绝对收敛的级数，次序怎么换都行。

:::proof
**证明**：记${S_n=\sum_{k=1}^na_k}$，${T_m=\sum_{j=1}^ma_{\sigma(j)}}$。任给${\varepsilon>0}$，对$\sum|a_n|$用:term[级数的柯西准则]{id="math.analysis.series-cauchy-criterion"}（Cauchy criterion for series）。

由它得到$N$，使${|a_{N+1}|+\cdots+|a_n|<\varepsilon}$对所有${n>N}$成立。令${n\to\infty}$，「尾巴」就满足

$$
\sum_{k>N}|a_k|\le\varepsilon .
$$

从而${|S-S_N|\le\varepsilon}$。

原来的前$N$项，在重排里各有一个位置。取$M$不小于这些位置，则${m\ge M}$时，$T_m$包含了它们全部。从$T_m$里减去它们，剩下的是有限个$a_k$，下标都大于$N$，互不相同。所以

$$
|T_m-S_N|\le\sum_{k>N}|a_k|\le\varepsilon .
$$

合起来，${m\ge M}$时

$$
|T_m-S|\le|T_m-S_N|+|S_N-S|\le2\varepsilon ,
$$

即${T_m\to S}$。

$\sum|a_n|$自己也绝对收敛。对它用同样的论证，$\sum|a_{\sigma(n)}|$收敛，所以重排也绝对收敛。
:::

为什么想到这么做：绝对收敛时，第$N$项以后所有项的绝对值，加起来也不超过$\varepsilon$。重排后只要走得足够远，前$N$项都已经出现。多出来的那些项全在这条尾巴里，怎么排，合起来都不超过$\varepsilon$。

### 黎曼重排定理

交错调和:term[级数]{id="math.analysis.series"}为什么能排出不同的和？把它的正项、负项分开。正项$1+\frac13+\frac15+\cdots$的:term[部分和]{id="math.analysis.partial-sum"}要多大有多大，负项去掉负号也是。

所以手里有两堆「要多少有多少」的项，而且项越来越小。想凑到哪个数，就先取正项把部分和推过它，再取负项退回来，这样来回调整。

::anchor{id="thm-positive-negative-parts"}
**引理**　设$\sum a_n$:term[条件收敛]{id="math.analysis.conditional-convergence"}（conditional convergence）。记$p_n=\max(a_n,0)$，$q_n=\max(-a_n,0)$，则$\sum p_n$和$\sum q_n$都:term[发散]{id="math.analysis.divergent-series"}（divergent series），部分和都趋于$+\infty$。

读法：$p_n$只留正项，$q_n$只留负项的大小，别处填$0$。条件收敛时，两边单独加都没有限度。

:::proof
**证明**：${a_n=p_n-q_n}$，${|a_n|=p_n+q_n}$。假如$\sum p_n$:term[收敛]{id="math.analysis.convergent-series"}，那么${\sum q_n=\sum(p_n-a_n)}$也收敛。于是${\sum|a_n|=\sum(p_n+q_n)}$收敛，和条件收敛矛盾。所以$\sum p_n$发散，同理$\sum q_n$发散。

它们的项都不小于$0$，部分和单调递增而发散。由:term[单调有界原理]{id="math.analysis.monotone-convergence-theorem"}（monotone convergence theorem），部分和没有:term[上界]{id="math.analysis.upper-bound"}（upper bound），趋于$+\infty$。
:::

::anchor{id="thm-riemann-rearrangement"}
**定理 2**　设$\sum a_n$条件收敛，$L$是任意实数，则有:term[重排]{id="math.analysis.rearrangement"}$\sum a_{\sigma(n)}$收敛，并且和是$L$。这叫作:term[黎曼重排定理]{id="math.analysis.riemann-rearrangement-theorem"}（Riemann rearrangement theorem）。

读法：条件收敛的级数，想让它的和是几，就能排成几。

:::proof
**证明**：把${a_n\ge0}$的项按原来的顺序记作$P_1,P_2,\dots$。把${a_n<0}$的项的绝对值按原来的顺序记作$Q_1,Q_2,\dots$。

由引理，$\sum P_k$和$\sum Q_k$的部分和都趋于$+\infty$。收敛级数的项趋于$0$，所以${P_k\to0}$，${Q_k\to0}$。

一段一段地这样取，两步轮流做：

- 依次取$P$，至少取一项，直到部分和大于$L$为止。
- 依次取$-Q$，至少取一项，直到部分和小于$L$为止。

不管做到哪一步，用掉的只有有限项。剩下的$P$加起来仍然要多大有多大，$Q$也是，所以每一段都能在有限项内取完。每段至少用掉一项，所有的$P$、$Q$迟早都被用上，并且各用一次。这是一个重排。

再看部分和离$L$多远。从第二段起，每段开始时，部分和在$L$的一边，结束时刚刚到了另一边。所以结束时越过$L$的量，不超过这一段最后取的那一项。

从第三段起，一段里的部分和，都在上一段的终点和这一段的终点之间。它们与$L$的差，就不超过这两段最后取的两项中较大的一个。越往后，取到的$P$、$Q$下标越大，这些项趋于$0$。所以部分和趋于$L$。
:::

第一段要另说：$L$是负数时，头一个$P$就可能让部分和远远高出$L$。这只影响前面有限项，不影响:term[极限]{id="math.analysis.sequence-limit"}（limit of a sequence，lim）。

开头的问题就有了答案：$\pi$排得出来。对交错调和级数，先一连取 76 个正项，部分和才第一次大于$\pi$，约是$3.147$。再取$-\frac12$，退到约$2.647$，接着取 129 个正项，又大于$\pi$。这样来回下去，越过的量趋于$0$，和就是$\pi$。

为什么条件收敛才行：证明用了两件事，正项、负项各自加起来都没有限度，而项趋于$0$。:term[绝对收敛]{id="math.analysis.absolute-convergence"}时，$\sum P_k$和$\sum Q_k$都有限，正项取完了也可能推不过$L$。这和定理 1 一致。

用同样的办法，还能排出发散到$+\infty$的级数（例 2）。

### 两个级数相乘

两个有限和相乘，展开以后可以按下标之和$i+j$分组：

$$
(a_0+a_1)(b_0+b_1)=a_0b_0+(a_0b_1+a_1b_0)+a_1b_1 .
$$

这就像多项式相乘时合并同次项。两个:term[级数]{id="math.analysis.series"}相乘，展开以后有无穷多个$a_ib_j$，也想这样分组。可无穷多项要先排成一列，才能谈论它们的和。排法不同，会不会出问题？

::anchor{id="def-cauchy-product"}
设$\sum_{n=0}^\infty a_n$、$\sum_{n=0}^\infty b_n$是两个级数，令$c_n=\sum_{k=0}^na_kb_{n-k}=a_0b_n+a_1b_{n-1}+\cdots+a_nb_0$，级数$\sum_{n=0}^\infty c_n$叫作它们的:term[柯西乘积]{id="math.analysis.cauchy-product"}（Cauchy product）。

读法：$c_n$收集的是所有${i+j=n}$的乘积$a_ib_j$。

为什么这样定义：把$\sum a_nx^n$与$\sum b_nx^n$照多项式那样相乘。合并同次项以后，$x^n$的系数正是$c_n$。

反例：两个:term[条件收敛]{id="math.analysis.conditional-convergence"}的级数，柯西乘积可能:term[发散]{id="math.analysis.divergent-series"}（第 6 题）。所以要加条件。

::anchor{id="thm-cauchy-product"}
**定理 3**　若$\sum a_n$、$\sum b_n$都:term[绝对收敛]{id="math.analysis.absolute-convergence"}，和分别是$A$、$B$，则它们的柯西乘积也绝对收敛，和是$AB$。

读法：都绝对收敛时，可以放心地像多项式那样乘。

:::proof
**证明**：把所有乘积$a_ib_j$（${i,j\ge0}$）按任意一种次序排成一列$d_1,d_2,\dots$，每个乘积恰好出现一次。先证$\sum d_l$绝对收敛。前$m$项只有有限个，它们的下标都不超过某个$K$，所以

$$
\begin{aligned}
|d_1|+\cdots+|d_m|&\le\sum_{i=0}^K|a_i|\sum_{j=0}^K|b_j|\\
&\le\sum_{i=0}^\infty|a_i|\sum_{j=0}^\infty|b_j| .
\end{aligned}
$$

右边是一个固定的数，:term[部分和]{id="math.analysis.partial-sum"}有:term[上界]{id="math.analysis.upper-bound"}。由:term[单调有界原理]{id="math.analysis.monotone-convergence-theorem"}，$\sum|d_l|$:term[收敛]{id="math.analysis.convergent-series"}。

换一种排法，就是$\sum d_l$的一个:term[重排]{id="math.analysis.rearrangement"}。由定理 1，和与排法无关。下面挑两种排法来算。

先按「正方形」排。第$K$步把${i,j\le K}$而还没排进去的乘积都排进去。第$K$步结束时，部分和恰好是

$$
\Bigl(\sum_{i=0}^Ka_i\Bigr)\Bigl(\sum_{j=0}^Kb_j\Bigr)\to AB .
$$

这些部分和组成部分和数列的一个:term[子列]{id="math.analysis.subsequence"}（subsequence），所以${\sum d_l=AB}$。

再按「对角线」排，依次排${i+j=0,1,2,\dots}$的乘积。排完${i+j=n}$那一组时，部分和是${c_0+c_1+\cdots+c_n}$。它们也组成部分和数列的子列，所以${\sum c_n=AB}$。

最后证柯西乘积绝对收敛。由三角不等式，

$$
|c_n|\le\sum_{k=0}^n|a_k||b_{n-k}| .
$$

右边是$\sum|a_n|$与$\sum|b_n|$的柯西乘积的第$n$项。这两个级数也绝对收敛，由上面证过的，右边的各项组成收敛级数。由:term[比较判别法]{id="math.analysis.comparison-test"}（comparison test），$\sum c_n$绝对收敛。
:::

为什么想到这么做：绝对收敛时，乘积$a_ib_j$怎么排都行，就挑两种好算的排法。正方形排法的部分和是两个部分和之积，对角线排法分组后正好是柯西乘积。

## 几何图像

![按定理 2 的办法把交错调和级数重排成和为 1.5 的级数：部分和每次越过 1.5 就换方向，来回越来越窄](riemann-steer.svg)

这是定理 2 的证明用在交错调和级数上，目标${L=1.5}$。实心点是取正项后的:term[部分和]{id="math.analysis.partial-sum"}，空心点是取负项后的。每次越过$L$就换方向，越过的量不超过刚取的那一项。

$L$比原来的和大，所以正项用得快。每次要连取好几个正项才越过$L$，负项往往取一个就拉回来了。

![同样「一正两负」的重排：左边条件收敛的交错调和级数重排后趋于另一个数；右边绝对收敛的 1 − 1/2² + 1/3² − ⋯ 重排后和原来趋于同一个数](same-pattern.svg)

灰色空心点是原来次序的部分和，实心点是「一正两负」:term[重排]{id="math.analysis.rearrangement"}后的部分和。

- 左边是:term[条件收敛]{id="math.analysis.conditional-convergence"}的交错调和级数，重排后趋于原来的一半（例 1）。
- 右边是:term[绝对收敛]{id="math.analysis.absolute-convergence"}的$1-\frac{1}{2^2}+\frac{1}{3^2}-\cdots$。同样的重排，部分和与原来趋于同一个数，这是定理 1。

## 例题

### 例 1　「一正两负」的重排

把交错调和级数:term[重排]{id="math.analysis.rearrangement"}成

$$
1-\frac12-\frac14+\frac13-\frac16-\frac18+\frac15-\frac{1}{10}-\frac{1}{12}+\cdots ,
$$

即依次取一个正项、两个负项。证明重排后的:term[级数]{id="math.analysis.series"}:term[收敛]{id="math.analysis.convergent-series"}，和是原来的一半。

**为什么想到这么做**：三项一组，每组里正项和第一个负项能合并：

$$
\frac{1}{2k-1}-\frac{1}{2(2k-1)}=\frac{1}{2(2k-1)} .
$$

合并以后，每组恰好是原级数相邻两项的一半。

**推导**：原级数的:term[部分和]{id="math.analysis.partial-sum"}记作$S_n$，和记作$S$。重排后的部分和记作$T_m$。第$k$组是

$$
\begin{aligned}
\frac{1}{2k-1}-\frac{1}{4k-2}-\frac{1}{4k}&=\frac{1}{4k-2}-\frac{1}{4k}\\
&=\frac12\Bigl(\frac{1}{2k-1}-\frac{1}{2k}\Bigr).
\end{aligned}
$$

所以${T_{3k}=\frac12S_{2k}\to\frac S2}$。

$T_{3k+1}$、$T_{3k+2}$和$T_{3k}$只差一两项。这些项趋于$0$，所以它们也趋于$\frac S2$。三个:term[子列]{id="math.analysis.subsequence"}合起来取遍了整个$\{T_m\}$，所以${T_m\to\frac S2}$。

这个和真的变了，因为$S$不是$0$。由[级数的柯西准则与绝对收敛](lesson:math.analysis.series-cauchy)例 2 的推导，${S\ge S_2=\frac12>0}$。

项一个也没有丢。可在重排里，每用掉一个正项就用掉两个负项，原来是一个对一个，所以和变小了。

### 例 2　重排成发散到$+\infty$

设$\sum a_n$:term[条件收敛]{id="math.analysis.conditional-convergence"}。证明它有一个:term[重排]{id="math.analysis.rearrangement"}，:term[部分和]{id="math.analysis.partial-sum"}趋于$+\infty$。

**为什么想到这么做**：定理 2 的办法里，目标$L$固定不动。让目标一步步升高，部分和就被一路推上去。

**推导**：沿用定理 2 的记号。第$k$步先取$P$，至少取一项，直到部分和大于$k$。然后只取一个负项，也就是$-Q_k$。

剩下的$P$加起来要多大有多大，所以每一步都能完成。每一步至少用掉一个$P$，恰好用掉一个$Q$。所有的项都会被用上，这是一个重排。

取$-Q_k$以前，部分和大于$k$。取完以后，部分和大于$k-Q_k$。到取下一个负项以前，部分和只增不减，所以一直大于$k-Q_k$。

${Q_k\to0}$，所以$k$足够大时${Q_k<1}$。这时从取完$-Q_k$到取下一个负项，部分和都大于$k-1$。$k$越来越大，所以部分和趋于$+\infty$。

负项每步只用一个，轮到得越来越晚，却一个也没有丢。正项、负项的角色对调，就能排成趋于$-\infty$。

## 常见误区

- 「无穷和也满足加法交换律。」不对：:term[条件收敛]{id="math.analysis.conditional-convergence"}的:term[级数]{id="math.analysis.series"}换了次序，和可能会变（例 1、定理 2）。只有:term[绝对收敛]{id="math.analysis.absolute-convergence"}的级数可以随便换（定理 1）。
- 「:term[黎曼重排定理]{id="math.analysis.riemann-rearrangement-theorem"}说，条件收敛的级数换了次序，和一定变。」不对。只挪动前面有限项时，从某一项起:term[部分和]{id="math.analysis.partial-sum"}和原来一样，和不变。每一项挪动的距离都不超过某个固定的数时，和也不变（第 5 题）。
- 「两个:term[收敛]{id="math.analysis.convergent-series"}级数的:term[柯西乘积]{id="math.analysis.cauchy-product"}一定收敛，和是两个和的积。」不对：两个都条件收敛时，柯西乘积可能:term[发散]{id="math.analysis.divergent-series"}（第 6 题）。定理 3 要求两个都绝对收敛。其实两个都收敛、其中一个绝对收敛就够了，这里不证。
