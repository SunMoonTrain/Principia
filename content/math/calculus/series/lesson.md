---
id: math.calculus.series
title: |
  无穷级数与收敛
goal: |
  会用部分和判断级数是否收敛，求几何级数的和，并说明调和级数为什么发散。
prerequisites: [math.calculus.limits-at-infinity]
minutes: 25
summary: |
  级数的和是部分和的极限；$|q|<1$时$\sum aq^n=\frac a{1-q}$，调和级数发散。
status: reviewed
---

## 这一节要回答的问题

把$1,\frac12,\frac13,\frac14,\dots$一直加下去。加到第一千项，和约是$7.49$。加到第一百万项，才约$14.39$，几乎不动了。它会停在某个数下面，还是总有一天能超过$100$？

再看一个。从$0$走到$1$，先走一半，再走剩下的一半，又走剩下的一半。这样一直走下去，走过的路程是$\frac12+\frac14+\frac18+\cdots$。无穷多个正数相加，结果却应当是$1$。

无穷多个数永远加不完，说它们「加起来等于几」，到底是什么意思？

## 讲解

### 部分和与收敛

::anchor{id="def-series"}
给定数列$\{a_n\}$，把它的项依次用加号连起来，$a_1+a_2+\cdots+a_n+\cdots$，叫作:term[级数]{id="math.calculus.series"}（series），记作$\sum_{n=1}^\infty a_n$，$a_n$叫作它的通项（general term）。前$n$项的和${S_n=a_1+a_2+\cdots+a_n}$叫作:term[部分和]{id="math.calculus.partial-sum"}（partial sum）。如果部分和组成的数列$\{S_n\}$是:term[收敛数列]{id="math.calculus.convergent-sequence"}（convergent sequence），:term[极限]{id="math.calculus.sequence-limit"}（limit of a sequence）是$S$，就说级数收敛（converge），$S$叫作级数的和，记作$\sum_{n=1}^\infty a_n=S$。否则说级数发散（diverge）。

读法：一项一项加上去，看加出来的数往哪里去。有一个确定的去处，那个数就是和。没有，就说这个级数没有和。

为什么这样定义：无穷多次加法做不完，能做的只有加前有限项。所以把「加完」换成$n\to\infty$时部分和的极限。

先看走路的例子。走了$n$步，剩下的路程是$\frac1{2^n}$，所以${S_n=1-\frac1{2^n}}$。它趋于$1$，级数的和就是$1$，正是走过的路程。

再看$1-1+1-1+\cdots$。它的部分和在$1$和$0$之间来回跳，是:term[发散数列]{id="math.calculus.divergent-sequence"}（divergent sequence），所以级数发散。

边界情况：发散的级数不能随意加括号。拿刚才的级数试两种加法：

$$
(1-1)+(1-1)+\cdots,\qquad 1+(-1+1)+(-1+1)+\cdots .
$$

前一种像是$0$，后一种又像是$1$。收敛的级数加括号，和不会变。这里两种加法得数不同，正说明它没有和。

收敛的级数可以逐项相加、乘常数。设${\sum a_n=A}$，${\sum b_n=B}$，则

$$
\sum(\alpha a_n+\beta b_n)=\alpha A+\beta B ,
$$

这里$\alpha$、$\beta$是常数。对部分和用:term[极限的四则运算法则]{id="math.calculus.limit-laws"}（limit laws）就得到它。

去掉或添上有限项，编号错开几位以后，新旧部分和只差一个固定的数。所以级数收敛还是发散不变，会变的只是和。

### 几何级数

::anchor{id="def-geometric-series"}
$a\ne0$时，:term[级数]{id="math.calculus.series"}$a+aq+aq^2+\cdots=\sum_{n=0}^\infty aq^n$叫作:term[几何级数]{id="math.calculus.geometric-series"}（geometric series），也叫等比级数，$q$叫作公比（common ratio）。

读法：每一项都是前一项的$q$倍。走路的例子，首项是$\frac12$，公比也是$\frac12$。

::anchor{id="thm-geometric-series"}
**定理**　$|q|<1$时几何级数收敛，和是$\frac a{1-q}$。$|q|\ge1$时几何级数发散。

读法：各项的绝对值按固定的比例缩小，加起来就有限，和是首项除以$1-q$。不缩小，就没有和。

道理：先看$|q|<1$。由等比数列的求和公式，前$n$项的和是

$$
S_n=\frac{a(1-q^n)}{1-q}.
$$

要说明的只是$q^n\to0$。${q=0}$时显然。$0<|q|<1$时，记${\frac1{|q|}=1+h}$，$h>0$。由二项式定理，${(1+h)^n\ge1+nh}$，所以

$$
|q|^n=\frac1{(1+h)^n}\le\frac1{1+nh}\to0 .
$$

于是${S_n\to\frac a{1-q}}$。

再看$|q|\ge1$。这时${|aq^n|\ge|a|}$，通项不趋于$0$。通项不趋于$0$的级数一定发散，后面马上会证。

为什么有用：循环小数就是几何级数。比如$0.272727\cdots$，首项是$\frac{27}{100}$，公比是$\frac1{100}$，

$$
0.272727\cdots=\frac{27/100}{1-1/100}=\frac{27}{99}=\frac3{11}.
$$

照这个办法，每个循环小数都能化成分数。

边界情况：求和公式只在$|q|<1$时成立。硬把${q=2}$代进去，会得到${1+2+4+\cdots=-1}$这样的荒唐结果。

### 通项趋于零

::anchor{id="thm-term-test"}
**定理**　如果:term[级数]{id="math.calculus.series"}$\sum a_n$收敛，那么$n\to\infty$时$a_n\to0$。

道理：${n\ge2}$时，${a_n=S_n-S_{n-1}}$。$S_n$和$S_{n-1}$都趋于级数的和，差就趋于$0$。

读法：和要稳定下来，后面新添的项就得小到可以不计。

为什么有用：反过来说，通项不趋于$0$的级数一定发散。比如$\sum\frac n{n+1}$的通项趋于$1$。加到后来，每次都添上将近$1$，和不可能稳定。

边界情况：通项趋于$0$，并不能保证收敛。下面的级数就是例子。

### 调和级数

::anchor{id="def-harmonic-series"}
:term[级数]{id="math.calculus.series"}$\sum_{n=1}^\infty\frac1n=1+\frac12+\frac13+\cdots$叫作:term[调和级数]{id="math.calculus.harmonic-series"}（harmonic series）。

::anchor{id="thm-harmonic-diverges"}
**定理**　调和级数发散。

道理：第一项$1$单独放着，从第二项起按$2$的幂分组，每组都用最小的一项去估计：

$$
\begin{aligned}
&\frac12,\\
&\frac13+\frac14\ge2\times\frac14=\frac12,\\
&\frac15+\frac16+\frac17+\frac18\ge4\times\frac18=\frac12,\ \dots
\end{aligned}
$$

一般地，第$k$组从$\frac1{2^{k-1}+1}$到$\frac1{2^k}$。它有$2^{k-1}$项，每项不小于$\frac1{2^k}$，这一组的和就不小于$\frac12$。

加到第$k$组，正好加了前$2^k$项，所以${S_{2^k}\ge1+\frac k2}$。$k$可以要多大有多大，:term[部分和]{id="math.calculus.partial-sum"}没有上界，级数发散。

读法：项越来越小，可是凑够$\frac12$的那一组总凑得出来，只是一组比一组长。

这回答了开头的第一个问题：和不会停在哪个数下面，迟早超过$100$。只是要加大约$1.5\times10^{43}$项。

就算每秒加一万亿项，从宇宙诞生加到今天，也加不到$10^{30}$项。靠一项一项加，是看不出它发散的。

为什么值得记住：它是通项趋于$0$却发散的标准例子，以后判断别的级数，常拿它来比。

边界情况：去掉一部分项，结果可能完全不同。只留分母是$2$的幂的那些项，$1+\frac12+\frac14+\cdots$是:term[几何级数]{id="math.calculus.geometric-series"}，收敛于$2$。

## 几何图像

:::anim{component="function-plot"}
range: { x: [0, 41], y: [-0.5, 5.5] }
functions:
  - expr: "1/(1 - q) + 0*x"
    label: |
      几何级数的和$\frac1{1-q}$
sequences:
  - expr: "sum(k, 0, n - 1, q^k)"
    n: [1, 40]
    label: |
      几何级数$\sum q^k$的部分和$S_n$
  - expr: "sum(k, 1, n, 1/k)"
    n: [1, 40]
    label: |
      调和级数的部分和$S_n$
sliders:
  - name: q
    min: -0.8
    max: 0.8
    step: 0.05
    default: 0.5
    label: |
      公比$q$
:::

横轴是项数$n$（图上写作 x）。橙色的点是:term[几何级数]{id="math.calculus.geometric-series"}$1+q+q^2+\cdots$的:term[部分和]{id="math.calculus.partial-sum"}，蓝色横线是它的和$\frac1{1-q}$。绿色的点是:term[调和级数]{id="math.calculus.harmonic-series"}的部分和。

拖动公比。$q>0$时，橙色的点一路上升，越来越贴近蓝线。$q<0$时，它们在蓝线上下来回跳，跳的幅度越来越小，也收敛到蓝线。

绿色的点越升越慢，前$40$项才到约$4.3$。可它没有上界，永远不会停下。

## 例题

### 例 1　裂项相消

求$\sum_{n=1}^\infty\frac1{n(n+1)}$。

**为什么想到这么做**：通项可以拆成两项之差，${\frac1{n(n+1)}=\frac1n-\frac1{n+1}}$。写出:term[部分和]{id="math.calculus.partial-sum"}时，中间的项一正一负，全部抵消。

**推导**：

$$
S_n=\Bigl(1-\frac12\Bigr)+\Bigl(\frac12-\frac13\Bigr)+\cdots+\Bigl(\frac1n-\frac1{n+1}\Bigr)=1-\frac1{n+1}.
$$

$n\to\infty$时$S_n\to1$，所以:term[级数]{id="math.calculus.series"}收敛，和是$1$。

它的项$\frac12,\frac16,\frac1{12},\dots$也趋于$0$，却和:term[调和级数]{id="math.calculus.harmonic-series"}不同，加得出一个有限的和。光看通项趋于$0$，分不出这两种情形。

### 例 2　反弹的球走了多远

球从$1\,\mathrm m$高处落下，每次反弹到上一次高度的$\frac34$。设想它一直这样弹下去，一共走了多少路程？

**为什么想到这么做**：第一次只有下落的$1\,\mathrm m$。以后每次反弹都是上去再下来，同一个高度走两遍。各次的高度是$\frac34,\bigl(\frac34\bigr)^2,\dots$，组成公比为$\frac34$的:term[几何级数]{id="math.calculus.geometric-series"}。

**推导**：总路程是

$$
1+2\Bigl[\frac34+\Bigl(\frac34\Bigr)^2+\cdots\Bigr]=1+2\cdot\frac{3/4}{1-3/4}=1+6=7\ (\mathrm m).
$$

弹了无穷多次，路程却是有限的，因为每次的高度按固定的比例变小。真的球只弹有限次就停在地上。前面各次都照$\frac34$弹的话，走的路程比$7\,\mathrm m$略少一点。

## 常见误区

- 「通项趋于$0$，:term[级数]{id="math.calculus.series"}就收敛。」:term[调和级数]{id="math.calculus.harmonic-series"}的通项趋于$0$，级数却发散。通项趋于$0$只是收敛的必要条件。
- 「:term[几何级数]{id="math.calculus.geometric-series"}的和总是$\frac a{1-q}$。」只在$|q|<1$时成立。$|q|\ge1$时级数发散，没有和。
- 「级数的项可以随便加括号。」收敛的级数可以：加括号相当于从:term[部分和]{id="math.calculus.partial-sum"}里挑出一部分，:term[极限]{id="math.calculus.sequence-limit"}不变。发散的级数不行，加法不同，得数也可能不同。
