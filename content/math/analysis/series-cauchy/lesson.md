---
id: math.analysis.series-cauchy
title: |
  级数的柯西准则与绝对收敛
goal: |
  会用柯西准则判断级数收敛，并证明绝对收敛的级数一定收敛。
prerequisites: [math.analysis.cauchy-sequences, math.calculus.alternating-series]
minutes: 35
summary: |
  级数收敛看部分和；柯西准则不用知道和，绝对收敛就一定收敛。
status: reviewed
---

## 这一节要回答的问题

看这个:term[级数]{id="math.analysis.series"}（series）：

$$
\sum_{n=1}^\infty\frac{\sin n}{n^2}=\frac{\sin1}{1}+\frac{\sin2}{4}+\frac{\sin3}{9}+\cdots
$$

前 21 项的符号是三正三负地轮着来，从第 22 项起却连着四个负的。它的:term[部分和]{id="math.analysis.partial-sum"}（partial sum）忽大忽小，没有简单的式子。

微积分里会判断它:term[收敛]{id="math.analysis.convergent-series"}（convergent series）：先取绝对值，再和$\sum\frac{1}{n^2}$比，见[交错级数与绝对收敛](lesson:math.calculus.alternating-series#thm-absolute-convergence)。可收敛是说有一个数，部分和趋于它。这个数是多少，判别法没有报出来。

一个说不出是多少的数，凭什么断定它就在那里？只看级数自己的项，能不能判断收敛？

## 讲解

### 级数与部分和

把$\frac12+\frac14+\frac18+\cdots$加到第$n$项，得到$1-\frac{1}{2^n}$。$n$越大，它越接近$1$，所以人们说这个无穷和等于$1$。

无穷多个数没法真的一个一个加完。「加到无穷」只能这样理解：看前$n$项的和在${n\to\infty}$时趋于什么。

::anchor{id="def-series"}
给定数列$\{a_n\}$，$S_n=a_1+a_2+\cdots+a_n$叫作:term[级数]{id="math.analysis.series"}$\sum_{n=1}^\infty a_n$的第$n$个:term[部分和]{id="math.analysis.partial-sum"}。如果部分和组成的数列是:term[收敛数列]{id="math.analysis.convergent-sequence"}（convergent sequence），:term[极限]{id="math.analysis.sequence-limit"}（limit of a sequence，lim）是$S$，就把这个级数叫作:term[收敛级数]{id="math.analysis.convergent-series"}，或者说级数收敛，$S$叫作它的和，记作$\sum_{n=1}^\infty a_n=S$。部分和组成的数列是:term[发散数列]{id="math.analysis.divergent-sequence"}（divergent sequence）时，就把这个级数叫作:term[发散级数]{id="math.analysis.divergent-series"}（divergent series），或者说级数发散。

读法：级数的和不是「全部加起来」，而是「一直加下去，趋于哪里」。

为什么这样定义：级数的问题就此变成了数列的问题，关于数列极限的定理都用得上。比如由:term[极限的四则运算法则]{id="math.analysis.algebraic-limit-theorem"}（algebraic limit theorem），两个收敛级数可以逐项相加，也可以逐项乘同一个常数。

反例：$1-1+1-1+\cdots$的部分和是$1,0,1,0,\dots$，它发散。硬给它加括号，两种加法得出两个「和」：

$$
\begin{aligned}
(1-1)+(1-1)+(1-1)+\cdots&=0,\\
1-(1-1)-(1-1)-\cdots&=1.
\end{aligned}
$$

所以无穷和不能照有限和那样，不加检查就添括号、去括号。什么时候可以，见第 7 题。

### 级数的柯西准则

数列有:term[柯西收敛准则]{id="math.analysis.cauchy-criterion"}（Cauchy criterion，见[柯西收敛准则](lesson:math.analysis.cauchy-sequences#thm-cauchy-criterion)）。它不用知道:term[极限]{id="math.analysis.sequence-limit"}，只看靠后的项是不是彼此挤得很近。

把它用到:term[部分和]{id="math.analysis.partial-sum"}上。两个部分和之差，正是从第$m+1$项到第$n$项的一段和：

$$
S_n-S_m=a_{m+1}+a_{m+2}+\cdots+a_n\qquad(n>m).
$$

这样就得到下面的定理。

::anchor{id="thm-series-cauchy"}
**定理 1**　:term[级数]{id="math.analysis.series"}$\sum a_n$:term[收敛]{id="math.analysis.convergent-series"}，当且仅当任给$\varepsilon>0$，都存在正整数$N$，使得当$n>m>N$时都有$|a_{m+1}+a_{m+2}+\cdots+a_n|<\varepsilon$。这叫作:term[级数的柯西准则]{id="math.analysis.series-cauchy-criterion"}（Cauchy criterion for series）。

读法：从某一项以后，随便截一段连续的项加起来，不管这段多长，和都很小。

:::proof
**证明**：条件说的是，任给${\varepsilon>0}$，从某一项以后都有${|S_n-S_m|<\varepsilon}$（${n>m}$）。两个下标相等时差是$0$，对调时差只变号。

所以这正是说，部分和组成的数列是:term[柯西列]{id="math.analysis.cauchy-sequence"}（Cauchy sequence）。由柯西收敛准则，这又等价于部分和组成的数列:term[收敛]{id="math.analysis.convergent-sequence"}，也就是级数收敛。
:::

为什么它有用：判断收敛，用不着先猜出和，只要估计一段一段的和。

开头问「凭什么断定它就在那里」，答案也在这里。准则靠的是:term[实数的完备性]{id="math.analysis.real-completeness"}（completeness of the real numbers）。只许用有理数，它就不成立。比如把$\sqrt2$的十进制展开写成级数：

$$
1+\frac{4}{10}+\frac{1}{10^2}+\frac{4}{10^3}+\cdots
$$

各项都是有理数，部分和组成柯西列。可它的和是$\sqrt2$，在有理数里找不到。

::anchor{id="thm-terms-to-zero"}
**推论**　级数$\sum a_n$收敛，则$a_n\to0$。

:::proof
**证明**：在定理 1 里取${n=m+1}$，这一段只有一项。${m>N}$时${|a_{m+1}|<\varepsilon}$，所以${a_n\to0}$。
:::

读法：项不趋于$0$，级数就不用再看了，一定:term[发散]{id="math.analysis.divergent-series"}。

反过来不成立。看调和级数（harmonic series）$\sum\frac1n$，它的项趋于$0$。可从第$m+1$项到第$2m$项共有$m$项。每项都不小于$\frac{1}{2m}$，所以

$$
\frac{1}{m+1}+\frac{1}{m+2}+\cdots+\frac{1}{2m}\ge m\cdot\frac{1}{2m}=\frac12 .
$$

不管$N$多大，取一个${m>N}$，这样的一段和都不小于$\frac12$。对${\varepsilon=\frac12}$找不到管用的$N$，由级数的柯西准则，调和级数发散。

### 绝对收敛

$\sum\frac{\sin n}{n^2}$的项有正有负，可每一项的绝对值都不超过$\frac{1}{n^2}$，而$\sum\frac{1}{n^2}$:term[收敛]{id="math.analysis.convergent-series"}（例 1）。

截一段项加起来，正负可以相消，和的绝对值不会超过各项绝对值之和。所以换成绝对值以后还收敛的话，原来的:term[级数]{id="math.analysis.series"}应当也收敛。

::anchor{id="def-absolute-convergence"}
如果$\sum|a_n|$收敛，就说$\sum a_n$:term[绝对收敛]{id="math.analysis.absolute-convergence"}（absolute convergence）；如果$\sum a_n$收敛，而$\sum|a_n|$:term[发散]{id="math.analysis.divergent-series"}，就说$\sum a_n$:term[条件收敛]{id="math.analysis.conditional-convergence"}（conditional convergence）。

读法：绝对收敛，不靠正负相消也加得出有限的和。条件收敛，非靠相消不可。

为什么这样定义：$\sum|a_n|$的项都不小于$0$，:term[部分和]{id="math.analysis.partial-sum"}单调递增，判断起来容易得多。正项级数（series of nonnegative terms）的判别法都能用上。

边界情况：交错调和级数（alternating harmonic series）$1-\frac12+\frac13-\cdots$收敛（例 2）。各项取绝对值后，它是发散的调和级数，所以它条件收敛。

::anchor{id="thm-absolute-convergence"}
**定理 2**　绝对收敛的级数一定收敛，并且$\bigl|\sum_{n=1}^\infty a_n\bigr|\le\sum_{n=1}^\infty|a_n|$。

读法：都往一个方向加，尚且加得出有限的和。有进有退，更不会跑远。

:::proof
**证明**：设$\sum|a_n|$收敛。任给${\varepsilon>0}$，由:term[级数的柯西准则]{id="math.analysis.series-cauchy-criterion"}得到$N$。${n>m>N}$时，由三角不等式，

$$
|a_{m+1}+\cdots+a_n|\le|a_{m+1}|+\cdots+|a_n|<\varepsilon .
$$

所以$\sum a_n$也满足柯西准则，它收敛。

再证不等式。记${T=\sum_{k=1}^\infty|a_k|}$。单调递增的:term[收敛数列]{id="math.analysis.convergent-sequence"}，每一项都不超过它的:term[极限]{id="math.analysis.sequence-limit"}，所以

$$
|S_n|\le|a_1|+\cdots+|a_n|\le T ,
$$

即${-T\le S_n\le T}$。令${n\to\infty}$，由:term[保不等式性]{id="math.analysis.order-limit-theorem"}（order limit theorem），得${-T\le\sum a_n\le T}$。
:::

为什么想到这么做：不知道$\sum a_n$的和，自然想到柯西准则。准则要估计的是一段和的绝对值，三角不等式正好把它放大成$\sum|a_n|$的一段和。

定理反过来不成立，条件收敛的级数就是反例。

::anchor{id="thm-comparison"}
**定理 3**　若从某一项起$|a_n|\le b_n$，并且$\sum b_n$收敛，则$\sum a_n$绝对收敛。这叫作:term[比较判别法]{id="math.analysis.comparison-test"}（comparison test）。

:::proof
**证明**：设${n>N_0}$时${|a_n|\le b_n}$。任给${\varepsilon>0}$，对$\sum b_n$用柯西准则得到$N$。不妨设${N\ge N_0}$，于是${n>m>N}$时

$$
|a_{m+1}|+\cdots+|a_n|\le b_{m+1}+\cdots+b_n<\varepsilon .
$$

$\sum|a_n|$满足柯西准则，它收敛。
:::

读法：被一个收敛的级数压住，自己也收敛，而且是绝对收敛。

它也可以反着用。若从某一项起${0\le a_n\le b_n}$，而$\sum a_n$发散，则$\sum b_n$也发散。因为$\sum b_n$收敛的话，由定理 3，$\sum a_n$就收敛了。

## 几何图像

:::anim{component="function-plot"}
range: { x: [0, 81], y: [0.2, 1.8] }
functions:
  - expr: "1 + (-1)^ceil(4 / eps) / ceil(4 / eps) + eps / 2"
    label: |
      $y=S_N+\frac{\varepsilon}{2}$
  - expr: "1 + (-1)^ceil(4 / eps) / ceil(4 / eps) - eps / 2"
    label: |
      $y=S_N-\frac{\varepsilon}{2}$
sequences:
  - expr: "1 + (-1)^(n + 1) / (n + 1)"
    n: [1, 80]
    label: |
      部分和$S_n$
points:
  - { x: "ceil(4 / eps) - 1", y: "1 + (-1)^ceil(4 / eps) / ceil(4 / eps)" }
sliders:
  - name: eps
    min: 0.1
    max: 1
    step: 0.05
    default: 0.4
    label: |
      $\varepsilon$
:::

这个:term[级数]{id="math.analysis.series"}的项是$a_n=(-1)^{n+1}\bigl(\frac1n+\frac{1}{n+1}\bigr)$。相邻两项里的$\frac{1}{n+1}$一正一负，互相抵消。所以:term[部分和]{id="math.analysis.partial-sum"}是$S_n=1+\frac{(-1)^{n+1}}{n+1}$，在$1$的两边来回跳。

图上的带子以标出的那个点$S_N$为准，上下各宽$\frac\varepsilon2$。$N$取得使${\frac{2}{N+1}\le\frac{\varepsilon}{2}}$。这样${n>N}$时

$$
|S_n-S_N|\le\frac{1}{n+1}+\frac{1}{N+1}<\frac{2}{N+1}\le\frac{\varepsilon}{2} .
$$

后面的部分和全落在带子里，任意两个相差小于$\varepsilon$。这正是:term[级数的柯西准则]{id="math.analysis.series-cauchy-criterion"}。

带子的位置只用到$S_N$，用不着事先知道和。把$\varepsilon$调小，$N$就得往后挪。

这个级数是:term[条件收敛]{id="math.analysis.conditional-convergence"}的。各项的绝对值是$\frac1n+\frac{1}{n+1}$，比调和级数的项还大。

![左：1 − 1/2 + 1/3 − ⋯ 的部分和来回跳，越跳越小，趋于一个数；右：1 + 1/2 + 1/3 + ⋯ 的部分和一直增大，没有上界](abs-vs-cond.svg)

左边是交错调和级数的部分和，它:term[收敛]{id="math.analysis.convergent-series"}，和是$\ln2$（见[泰勒级数](lesson:math.calculus.taylor-series#thm-log-series)）。

右边把各项换成绝对值，得到调和级数。它的部分和单调递增，没有:term[上界]{id="math.analysis.upper-bound"}（upper bound）。所以交错调和级数条件收敛。

:term[绝对收敛]{id="math.analysis.absolute-convergence"}要求右边那种部分和也收敛，比左边的收敛要求更高。

## 例题

### 例 1　$\sum\frac{\sin n}{n^2}$绝对收敛

证明$\sum_{n=1}^\infty\frac{1}{n^2}$:term[收敛]{id="math.analysis.convergent-series"}，再说明$\sum_{n=1}^\infty\frac{\sin n}{n^2}$:term[绝对收敛]{id="math.analysis.absolute-convergence"}。

**为什么想到这么做**：$\sum\frac{1}{n^2}$的:term[部分和]{id="math.analysis.partial-sum"}没有简单的式子，和也不好猜，自然用:term[级数的柯西准则]{id="math.analysis.series-cauchy-criterion"}。一段和不好直接算，可以先放大。把分母里的一个$k$换成$k-1$，就能拆成两个分数之差，一项接一项地相消。

**推导**：${k\ge2}$时

$$
\frac{1}{k^2}<\frac{1}{(k-1)k}=\frac{1}{k-1}-\frac1k .
$$

所以${n>m\ge1}$时，

$$
\begin{aligned}
\frac{1}{(m+1)^2}+\cdots+\frac{1}{n^2}
&<\Bigl(\frac1m-\frac{1}{m+1}\Bigr)+\cdots+\Bigl(\frac{1}{n-1}-\frac1n\Bigr)\\
&=\frac1m-\frac1n<\frac1m .
\end{aligned}
$$

任给${\varepsilon>0}$，由:term[阿基米德性质]{id="math.analysis.archimedean-property"}（Archimedean property）取正整数${N>\frac{1}{\varepsilon}}$。${n>m>N}$时，这段和小于$\frac1m$，也就小于$\varepsilon$。由柯西准则，$\sum\frac{1}{n^2}$收敛。

又${\bigl|\frac{\sin n}{n^2}\bigr|\le\frac{1}{n^2}}$，由:term[比较判别法]{id="math.analysis.comparison-test"}，$\sum\frac{\sin n}{n^2}$绝对收敛。

开头的问题就有了答案。从头到尾没有人报出和是多少，只估计了一段一段的项，准则就保证它存在。

这个数也算得出来。记和为$S$。在${|S_n-S_m|<\frac1m}$里令${n\to\infty}$，得${|S-S_m|\le\frac1m}$。加到第一千项约是$1.014$，它和$S$相差不超过$0.001$。

### 例 2　交错级数判别法

设数列$\{a_n\}$单调递减，并且${a_n\to0}$。证明$\sum_{n=1}^\infty(-1)^{n+1}a_n=a_1-a_2+a_3-\cdots$:term[收敛]{id="math.analysis.convergent-series"}。

它的和记作$S$，第$m$个:term[部分和]{id="math.analysis.partial-sum"}记作$S_m$。再证明两者相差不超过$a_{m+1}$。

**为什么想到这么做**：和不知道，还是用:term[级数的柯西准则]{id="math.analysis.series-cauchy-criterion"}。交错的一段和，正负两两相消，算出来不会比第一项大，这正好用上${a_n\to0}$。

**推导**：单调递减的:term[收敛数列]{id="math.analysis.convergent-sequence"}，每一项都不小于它的极限，所以${a_n\ge0}$。对${n>m}$，记从第${m+1}$项到第$n$项的交错和为

$$
T=a_{m+1}-a_{m+2}+a_{m+3}-\cdots\pm a_n ,
$$

则${S_n-S_m=(-1)^mT}$。先从前往后两两加括号：

$$
T=(a_{m+1}-a_{m+2})+(a_{m+3}-a_{m+4})+\cdots
$$

每个括号都不小于$0$。项数是奇数时，最后剩下的$a_n$也不小于$0$。所以${T\ge0}$。

再留出第一项，从第二项起两两加括号：

$$
T=a_{m+1}-(a_{m+2}-a_{m+3})-(a_{m+4}-a_{m+5})-\cdots
$$

每个括号都不小于$0$。项数是偶数时，最后剩下的$-a_n$不大于$0$。所以${T\le a_{m+1}}$。

合起来，${|S_n-S_m|=T\le a_{m+1}}$。任给${\varepsilon>0}$，因为${a_n\to0}$，从某一项起都有${a_{m+1}<\varepsilon}$。这时靠后的任意一段和都小于$\varepsilon$。由柯西准则，:term[级数]{id="math.analysis.series"}收敛。

在${|S_n-S_m|\le a_{m+1}}$里令${n\to\infty}$，得${|S-S_m|\le a_{m+1}}$。

这就是微积分里的交错级数判别法（alternating series test，见[交错级数与绝对收敛](lesson:math.calculus.alternating-series#thm-alternating-series-test)）。那里说了道理，这里用柯西准则重新证了一遍。白话说，截断的误差不超过第一个丢掉的项。取${a_n=\frac1n}$，就知道交错调和级数收敛。

## 常见误区

- 「$a_n\to0$，:term[级数]{id="math.analysis.series"}就:term[收敛]{id="math.analysis.convergent-series"}。」不对：调和级数的项趋于$0$，却:term[发散]{id="math.analysis.divergent-series"}。${a_n\to0}$只是收敛的必要条件。
- 「收敛的级数都:term[绝对收敛]{id="math.analysis.absolute-convergence"}。」不对：交错调和级数收敛（例 2），各项取绝对值后却发散。定理 2 只有一个方向。
- 「:term[级数的柯西准则]{id="math.analysis.series-cauchy-criterion"}只要相邻两个:term[部分和]{id="math.analysis.partial-sum"}越来越近。」不对：对调和级数，${|S_{m+1}-S_m|=\frac{1}{m+1}}$也趋于$0$。准则管的是靠后的任意一段，这一段可以很长。
- 「级数可以像有限和一样随便加括号、换顺序。」不对：给$1-1+1-\cdots$加括号，方式不同，得到的「和」就不同。:term[条件收敛]{id="math.analysis.conditional-convergence"}的级数换了顺序，和可能会变，见[级数的重排](lesson:math.analysis.rearrangement)。
