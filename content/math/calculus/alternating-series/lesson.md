---
id: math.calculus.alternating-series
title: |
  交错级数与绝对收敛
goal: |
  会用莱布尼茨判别法判断交错级数收敛，并区分绝对收敛和条件收敛。
prerequisites: [math.calculus.comparison-tests]
minutes: 32
summary: |
  项正负交替、绝对值递减趋于$0$的级数收敛；$\sum|a_n|$收敛则$\sum a_n$收敛。
status: reviewed
---

## 这一节要回答的问题

把$1-\frac12+\frac13-\frac14+\cdots$一直加下去，加到第一千项，约是$0.69$。现在换个次序，每个正项后面跟两个负项：

$$
1-\frac12-\frac14+\frac13-\frac16-\frac18+\cdots
$$

还是那些数，一个不多，一个不少。同样加到一千项左右，却约是$0.35$，只有一半。有限个数相加，从来不会这样。毛病出在哪里？

还有一个更早的问题。各项取绝对值，就是发散的:term[调和级数]{id="math.calculus.harmonic-series"}（harmonic series）。正负相间，凭什么就能收敛？

:term[比较判别法]{id="math.calculus.comparison-test"}（comparison test）、:term[积分判别法]{id="math.calculus.integral-test"}（integral test）都是对:term[正项级数]{id="math.calculus.nonnegative-series"}（series of nonnegative terms）说的。有正有负的:term[级数]{id="math.calculus.series"}（series），该怎么判断？

## 讲解

### 交错级数

::anchor{id="def-alternating-series"}
各项正负相间的:term[级数]{id="math.calculus.series"}叫作:term[交错级数]{id="math.calculus.alternating-series"}（alternating series），写作$\sum_{n=1}^\infty(-1)^{n+1}a_n=a_1-a_2+a_3-\cdots$，其中每个$a_n>0$。${a_n=\frac1n}$时的${1-\frac12+\frac13-\frac14+\cdots}$叫作:term[交错调和级数]{id="math.calculus.alternating-harmonic-series"}（alternating harmonic series）。

读法：加一个，减一个，$a_n$是第$n$步的步长。第一项是负的也一样，整个级数乘$-1$就化成这种写法。

为什么单独讲：:term[正项级数]{id="math.calculus.nonnegative-series"}的:term[部分和]{id="math.calculus.partial-sum"}（partial sum）从不往回走，交错级数的部分和却一进一退，前面的判别法不能直接用。

边界情况：正负相间不保证收敛。${1-1+1-1+\cdots}$也是交错级数，它的部分和在$1$和$0$之间跳，一直不靠拢。

### 交错级数判别法

::anchor{id="thm-alternating-series-test"}
**定理（:term[交错级数判别法]{id="math.calculus.alternating-series-test"}，alternating series test）**　如果$a_n$单调递减，并且$a_n\to0$，那么:term[交错级数]{id="math.calculus.alternating-series"}$\sum_{n=1}^\infty(-1)^{n+1}a_n$收敛，它的和$S$夹在任意两个相邻的:term[部分和]{id="math.calculus.partial-sum"}之间，所以$|S-S_m|\le a_{m+1}$。这个判别法也叫莱布尼茨判别法（Leibniz test）。

读法：进一步，退一步，每步都不比上一步长，步子又越来越接近零。这样走，前后两个落脚点就把一个数越夹越紧，那个数就是和。

道理：先看偶数项的部分和。$a_n$递减，所以

$$
S_{2k+2}=S_{2k}+(a_{2k+1}-a_{2k+2})\ge S_{2k}.
$$

它单调递增。再把$S_{2k}$从第二项起两两配对：

$$
S_{2k}=a_1-(a_2-a_3)-\cdots-(a_{2k-2}-a_{2k-1})-a_{2k}\le a_1 .
$$

它有上界。由:term[单调有界原理]{id="math.analysis.monotone-convergence-theorem"}（monotone convergence theorem，见[两个重要极限](lesson:math.calculus.special-limits)），$S_{2k}$趋于某个数$S$。

再看奇数项的部分和。${S_{2k+1}=S_{2k}+a_{2k+1}}$，后一项趋于$0$，所以它也趋于$S$。两串合起来，就是$S_n\to S$。

最后看误差。同样可以算出，$S_{2k+1}$单调递减。所以偶数项的部分和从下面趋于$S$，奇数项的从上面趋于$S$。$S$就在每一对相邻的部分和之间，它和$S_m$的距离不超过

$$
|S_{m+1}-S_m|=a_{m+1}.
$$

为什么有用：它一次回答两件事。

- 收不收敛。只要正负相间，通项的绝对值又单调趋于$0$，:term[级数]{id="math.calculus.series"}就收敛。
- 误差多大。用前$m$项的和代替整个和，误差不超过第一个丢掉的项。

比如:term[交错调和级数]{id="math.calculus.alternating-harmonic-series"}收敛，用前$m$项近似，误差不超过$\frac1{m+1}$。它的和是$\ln2$，见[泰勒级数](lesson:math.calculus.taylor-series)。

边界情况：$a_n$从某一项往后才单调递减，级数也收敛，因为去掉前面有限项不影响收敛与否。只是误差的估计，要从那一项往后才管用。

单调这个条件却不能丢。看这个级数，奇数项取$\frac1k$，偶数项取$\frac1{k^2}$：

$$
1-1+\frac12-\frac14+\frac13-\frac19+\frac14-\frac1{16}+\cdots
$$

它的通项也趋于$0$，可前$2K$项的和是

$$
\sum_{k=1}^K\frac1k-\sum_{k=1}^K\frac1{k^2}.
$$

前一个和没有上界，后一个和有上界，所以相减以后还是没有上界，级数发散。退的步子太小，抵不掉进的步子。

### 绝对收敛与条件收敛

::anchor{id="def-absolute-convergence"}
如果$\sum|a_n|$收敛，就说$\sum a_n$:term[绝对收敛]{id="math.calculus.absolute-convergence"}（absolute convergence）；如果$\sum a_n$收敛，而$\sum|a_n|$发散，就说$\sum a_n$:term[条件收敛]{id="math.calculus.conditional-convergence"}（conditional convergence）。

读法：绝对收敛，是各项小得够快，不靠抵消也加得出有限的和。条件收敛，是非靠正负抵消不可。

为什么这样分：两种收敛的脾气很不一样。能不能随便换次序，就看是哪一种，后面会讲。

边界情况：收敛的:term[正项级数]{id="math.calculus.nonnegative-series"}都绝对收敛，因为取绝对值什么也没有变。只有有限个负项时也一样。所以条件收敛的级数，正项、负项都有无穷多个。

::anchor{id="thm-absolute-convergence"}
**定理**　绝对收敛的:term[级数]{id="math.calculus.series"}一定收敛，并且$\Bigl|\sum_{n=1}^\infty a_n\Bigr|\le\sum_{n=1}^\infty|a_n|$。

读法：全都往一个方向加，尚且加得出有限的和。有的往回走，就更不会跑远。

道理：$a_n+|a_n|$要么是$0$，要么是$2|a_n|$，所以

$$
0\le a_n+|a_n|\le2|a_n| .
$$

由:term[比较判别法]{id="math.calculus.comparison-test"}，$\sum(a_n+|a_n|)$收敛。两个收敛的级数可以逐项相减，所以

$$
\sum a_n=\sum(a_n+|a_n|)-\sum|a_n|
$$

也收敛。再看不等式。对每个$n$，

$$
|S_n|\le\sum_{k=1}^n|a_k|\le\sum_{k=1}^\infty|a_k| .
$$

令${n\to\infty}$，就得到它。

为什么有用：$\sum|a_n|$是正项级数，比较判别法、:term[积分判别法]{id="math.calculus.integral-test"}都能用。比如$\sum\frac{\cos n}{2^n}$，各项的正负并不相间。可${\bigl|\frac{\cos n}{2^n}\bigr|\le\frac1{2^n}}$，它绝对收敛。有正有负的问题，这样就变成了正项级数的问题。

边界情况：定理反过来不成立。:term[交错调和级数]{id="math.calculus.alternating-harmonic-series"}收敛，取绝对值后是:term[调和级数]{id="math.calculus.harmonic-series"}，发散。所以它是条件收敛的，全靠正负抵消才有和。

### 条件收敛的级数不能随意重排

现在回到开头的怪事。记:term[交错调和级数]{id="math.calculus.alternating-harmonic-series"}的和为$S$，换个次序，每个正项后面跟两个负项。每三项分成一组，第$k$组是

$$
\frac1{2k-1}-\frac1{4k-2}-\frac1{4k}.
$$

前两项合并，得$\frac1{4k-2}$。所以整组等于

$$
\frac1{4k-2}-\frac1{4k}=\frac12\Bigl(\frac1{2k-1}-\frac1{2k}\Bigr).
$$

括号里正是原来次序的一对项。所以前$k$组的和是$\frac12S_{2k}$，趋于$\frac S2$。加到一组的中间，只差一两项，它们趋于$0$。于是换了次序的:term[级数]{id="math.calculus.series"}收敛到$\frac S2$，和真的只剩一半。

毛病出在哪里？原来的次序里，不管加到哪里，用掉的正项和负项几乎一样多。换了次序以后，用掉的负项大约是正项的两倍。正项一个也没有丢，只是越往后，轮到得越晚。

并不是所有的级数都这样。

- :term[条件收敛]{id="math.calculus.conditional-convergence"}的级数，和依赖于项的次序。
- :term[绝对收敛]{id="math.calculus.absolute-convergence"}的级数怎样:term[重排]{id="math.analysis.rearrangement"}（rearrangement），和都不变。证明见数学分析的[级数的重排](lesson:math.analysis.rearrangement#thm-rearrangement-absolute)。

所以要交换求和的次序时，先看级数是不是绝对收敛。

边界情况：只加括号，不换次序，相当于从:term[部分和]{id="math.calculus.partial-sum"}里挑出一部分来看。收敛的级数这样做，和不变，条件收敛的也不例外。

## 几何图像

:::anim{component="function-plot"}
range: { x: [0, 31], y: [-0.2, 3.2] }
sequences:
  - expr: "sum(k, 1, n, (-1)^(k + 1)/k^p)"
    n: [1, 30]
    label: |
      交错级数$\sum(-1)^{k+1}\frac1{k^p}$的部分和
  - expr: "sum(k, 1, n, 1/k^p)"
    n: [1, 30]
    label: |
      各项取绝对值后的部分和
sliders:
  - name: p
    min: 0.5
    max: 2
    step: 0.05
    default: 1
    label: |
      指数$p$
:::

横轴是项数$n$。蓝色的点是:term[交错级数]{id="math.calculus.alternating-series"}的:term[部分和]{id="math.calculus.partial-sum"}，一上一下地跳。每次跳的幅度就是下一项$\frac1{(n+1)^p}$，越来越小，趋于$0$，所以点收敛到一个数。${p=1}$时这个数是${\ln2\approx0.693}$。

橙色的点是各项取绝对值后的部分和。

- ${p>1}$时它也趋于一个数，:term[级数]{id="math.calculus.series"}:term[绝对收敛]{id="math.calculus.absolute-convergence"}。
- ${p\le1}$时它没有上界，交错级数只是:term[条件收敛]{id="math.calculus.conditional-convergence"}。

$p$只比$1$大一点时，橙点也会冲出图外。那只是和比较大，不是没有上界。光看图分不清这两种，要靠:term[积分判别法]{id="math.calculus.integral-test"}。

## 例题

### 例 1　绝对收敛还是条件收敛

判断下面两个级数是:term[绝对收敛]{id="math.calculus.absolute-convergence"}、:term[条件收敛]{id="math.calculus.conditional-convergence"}还是发散：

$$
\sum_{n=1}^\infty\frac{(-1)^{n+1}}{\sqrt n},\qquad\sum_{n=1}^\infty\frac{(-1)^{n+1}}{n^2+1}.
$$

**为什么想到这么做**：先看取绝对值后的:term[正项级数]{id="math.calculus.nonnegative-series"}收不收敛。收敛，就是绝对收敛。不收敛，再用:term[交错级数判别法]{id="math.calculus.alternating-series-test"}看原来的:term[级数]{id="math.calculus.series"}。

**推导**：第一个，取绝对值后是$\sum\frac1{n^p}$中${p=\frac12}$的情形，发散。而$\frac1{\sqrt n}$单调递减，趋于$0$，由交错级数判别法，原来的级数收敛。所以它条件收敛。

第二个，${\frac1{n^2+1}<\frac1{n^2}}$，由:term[比较判别法]{id="math.calculus.comparison-test"}，$\sum\frac1{n^2+1}$收敛。所以它绝对收敛。

两个级数都有和，用起来却不同。第二个的项可以随便换次序，第一个的不行。

### 例 2　算到指定的精度

用:term[部分和]{id="math.calculus.partial-sum"}近似$\sum_{n=1}^\infty\frac{(-1)^{n+1}}{n^3}$，按:term[交错级数判别法]{id="math.calculus.alternating-series-test"}的误差估计，取几项就能保证误差不超过$0.001$？

**为什么想到这么做**：$\frac1{n^3}$单调递减，趋于$0$，所以可以用交错级数判别法。它给出${|S-S_m|\le\frac1{(m+1)^3}}$。只要让第一个丢掉的项不超过$0.001$就行。

**推导**：${\frac1{(m+1)^3}\le0.001}$，即${m+1\ge10}$，所以取${m=9}$。算出来${S_9\approx0.9021}$。

下一个部分和是${S_{10}=S_9-0.001\approx0.9011}$。$S$夹在它们之间，误差确实不超过$0.001$。

只加 9 项，就知道和在$0.9011$和$0.9022$之间。实际的和约是$0.9015$，误差比保证的还小一些。

## 常见误区

- 「通项趋于$0$的:term[交错级数]{id="math.calculus.alternating-series"}一定收敛。」还要$a_n$单调递减，至少从某一项往后递减，才能用判别法。讲解里$\frac1k$和$\frac1{k^2}$相间的那个级数，通项趋于$0$，却发散。
- 「:term[级数]{id="math.calculus.series"}收敛，各项取绝对值后也收敛。」:term[交错调和级数]{id="math.calculus.alternating-harmonic-series"}收敛，取绝对值后是:term[调和级数]{id="math.calculus.harmonic-series"}，发散。所以取绝对值后发散，推不出原来的级数也发散，要另外判断。
- 「收敛的级数，项可以随便换次序。」:term[绝对收敛]{id="math.calculus.absolute-convergence"}的才可以。交错调和级数是:term[条件收敛]{id="math.calculus.conditional-convergence"}的，换了次序，和可以变成原来的一半。
