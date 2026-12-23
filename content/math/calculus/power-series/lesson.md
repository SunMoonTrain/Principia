---
id: math.calculus.power-series
title: |
  幂级数与收敛半径
goal: |
  会求幂级数的收敛半径和收敛域。
prerequisites: [math.calculus.ratio-root-tests, math.calculus.alternating-series]
minutes: 30
summary: |
  幂级数在$|x-x_0|<R$内绝对收敛，在外发散；端点要单独判断。
status: reviewed
---

## 这一节要回答的问题

由:term[几何级数]{id="math.calculus.geometric-series"}（geometric series）的求和公式，

$$
1+x+x^2+x^3+\cdots=\frac1{1-x}.
$$

代入${x=\frac12}$，左边是$1+\frac12+\frac14+\cdots$，右边是$2$，对得上。代入${x=3}$，右边是$-\frac12$，左边却是$1+3+9+27+\cdots$。全是正数，越加越大，怎么会等于一个负数？

原来这个等式不是哪个$x$都能代，要级数收敛才行。换成一般的$a_0+a_1x+a_2x^2+\cdots$，哪些$x$能代？能代的$x$，总是连成一段吗？

## 讲解

### 幂级数

::anchor{id="def-power-series"}
形如$\sum_{n=0}^\infty a_n(x-x_0)^n=a_0+a_1(x-x_0)+a_2(x-x_0)^2+\cdots$的:term[级数]{id="math.calculus.series"}（series）叫作以$x_0$为中心的:term[幂级数]{id="math.calculus.power-series"}（power series），$a_n$叫作它的系数。$x_0=0$时就是$\sum_{n=0}^\infty a_nx^n$。它在收敛的每个$x$处都有一个和，这个和是$x$的函数，叫作幂级数的:term[和函数]{id="math.calculus.sum-function"}（sum function），记作$S(x)$。

读法：每取定一个$x$，它就是一个数项级数。收敛，和函数在这个$x$处就有值。发散，就没有值。

为什么这样定义：多项式是最好算的函数，幂级数是「无穷次的多项式」。比如$\sum_{n=0}^\infty x^n$的和函数是$\frac1{1-x}$，定义域是${|x|<1}$。开头的${x=3}$不在里面，那里没有和，等式也就谈不上。右边的式子在${x=3}$处算得出数，是另一回事。

边界情况：${x=x_0}$时，除第一项外都是$0$（约定${(x-x_0)^0=1}$）。所以幂级数总在中心收敛，和是$a_0$。

### 收敛半径

::anchor{id="thm-abel-lemma"}
**定理**　如果:term[幂级数]{id="math.calculus.power-series"}$\sum a_n(x-x_0)^n$在$x=x_1$（$x_1\ne x_0$）处收敛，那么在满足${|x-x_0|<|x_1-x_0|}$的每个$x$处，它都:term[绝对收敛]{id="math.calculus.absolute-convergence"}（absolute convergence）。如果它在$x=x_2$处发散，那么在满足${|x-x_0|>|x_2-x_0|}$的每个$x$处都发散。

读法：从中心往外看。远处收敛，更近的地方就都收敛，还是绝对收敛。近处发散，更远的地方就都发散。

道理：先看前一半。$\sum a_n(x_1-x_0)^n$收敛，所以通项趋于$0$。从某一项起，通项的绝对值都小于$1$，前面只剩有限项。所以全部的项有一个共同的界$M$：

$$
|a_n(x_1-x_0)^n|\le M .
$$

记${q=\frac{|x-x_0|}{|x_1-x_0|}}$，它小于$1$。于是

$$
|a_n(x-x_0)^n|=|a_n(x_1-x_0)^n|\,q^n\le Mq^n .
$$

右边是收敛的几何级数的通项。由:term[比较判别法]{id="math.calculus.comparison-test"}（comparison test），$\sum|a_n(x-x_0)^n|$收敛。

再看后一半。要是在比$x_2$离中心更远的某处收敛，由前一半，在$x_2$处也收敛，矛盾。

::anchor{id="def-radius-of-convergence"}
对每个幂级数$\sum a_n(x-x_0)^n$，都有一个$R$（$0\le R\le+\infty$）：$|x-x_0|<R$时:term[级数]{id="math.calculus.series"}绝对收敛，$|x-x_0|>R$时发散。这个$R$叫作:term[收敛半径]{id="math.calculus.radius-of-convergence"}（radius of convergence）。开区间$(x_0-R,x_0+R)$叫作:term[收敛区间]{id="math.calculus.interval-of-convergence"}（interval of convergence）。收敛区间加上收敛的端点，即全部收敛点组成的集合，叫作:term[收敛域]{id="math.calculus.domain-of-convergence"}（domain of convergence）。

读法：从中心往两边走，不到$R$的地方处处绝对收敛，超过$R$的地方处处发散。两个端点说不准。

为什么这样定义：由上面的定理，收敛的点从中心往外排，不会断开再接上。所以能代的$x$总是连成一段，一个数$R$就说清了它有多长。$R$的存在要用到实数「没有洞」，这里不证，见数学分析的[幂级数的收敛理论](lesson:math.analysis.power-series-theory)。

边界情况：

- ${R=0}$，只在中心收敛，收敛域只有$x_0$一点。
- ${R=+\infty}$，处处收敛，没有端点。
- $R$是正数，端点是$x_0\pm R$。在这两点，定理什么也没说，级数可能收敛也可能发散，见后面。

### 用比值求收敛半径

::anchor{id="thm-radius-ratio"}
**定理**　设从某一项起$a_n\ne0$，并且$\Bigl|\frac{a_n}{a_{n+1}}\Bigr|\to R$（$R$可以是$0$，也可以是$+\infty$）。则$\sum a_n(x-x_0)^n$的:term[收敛半径]{id="math.calculus.radius-of-convergence"}就是$R$。

读法：$R$是正数时，每往后一项，系数的绝对值大约变为原来的$\frac1R$，另一个因子变为原来的$|x-x_0|$倍。两个倍数乘起来小于$1$，级数收敛。大于$1$，级数发散。分界正是${|x-x_0|=R}$。

道理：中心处总收敛，下面设${x\ne x_0}$。对$\sum|a_n(x-x_0)^n|$用:term[比值判别法]{id="math.calculus.ratio-test"}（ratio test），相邻两项之比是

$$
\Bigl|\frac{a_{n+1}}{a_n}\Bigr|\,|x-x_0| .
$$

它的极限分三种情形。

- $R$是正数：趋于$\frac{|x-x_0|}R$。${|x-x_0|<R}$时小于$1$，级数:term[绝对收敛]{id="math.calculus.absolute-convergence"}。${|x-x_0|>R}$时大于$1$。
- ${R=+\infty}$：趋于$0$，级数处处绝对收敛。
- ${R=0}$：趋于$+\infty$，也大于$1$。

极限大于$1$，或者是$+\infty$时，比值判别法只说各项取绝对值以后发散。原来的级数为什么也发散？因为从某一项起，$|a_n(x-x_0)^n|$越来越大，通项不趋于$0$。

同样，$\sqrt[n]{|a_n|}\to\frac1R$时，收敛半径也是$R$。这时用:term[根值判别法]{id="math.calculus.root-test"}（root test）。极限是$0$，$R$就是$+\infty$。极限是$+\infty$，$R$就是$0$。

为什么有用：系数有明确的公式时，这样一算就得到$R$。

- $\sum x^n$：比值总是$1$，${R=1}$。
- $\sum\frac{x^n}{n!}$：比值是${n+1\to+\infty}$，处处收敛。
- $\sum n!\,x^n$：比值是${\frac1{n+1}\to0}$，只在${x=0}$处收敛。

边界情况：系数有无穷多个是$0$时，这个比值没有定义，比如$\sum\frac{x^{2n}}{4^n}$。这时不看系数，直接对相邻的非零项用比值判别法：

$$
\frac{|x|^{2n+2}}{4^{n+1}}\cdot\frac{4^n}{|x|^{2n}}=\frac{x^2}4 .
$$

${|x|<2}$时它小于$1$，级数收敛。${|x|>2}$时它大于$1$，级数发散。所以${R=2}$，不是$4$。也可以令${u=x^2}$，看成$u$的:term[几何级数]{id="math.calculus.geometric-series"}。

### 端点要单独判断

$R$是正数时，把$x_0\pm R$代进去，:term[幂级数]{id="math.calculus.power-series"}变成两个数项:term[级数]{id="math.calculus.series"}，要用前面的判别法分别判断。下面三个级数的:term[收敛半径]{id="math.calculus.radius-of-convergence"}都是$1$，端点处却各不相同。

- $\sum x^n$：在${x=\pm1}$处通项不趋于$0$，都发散。:term[收敛域]{id="math.calculus.domain-of-convergence"}是$(-1,1)$。
- $\sum\frac{x^n}n$：在${x=1}$处是:term[调和级数]{id="math.calculus.harmonic-series"}（harmonic series），发散。在${x=-1}$处正负相间，$\frac1n$单调递减趋于$0$，由:term[交错级数判别法]{id="math.calculus.alternating-series-test"}（alternating series test）收敛。收敛域是$[-1,1)$。
- $\sum\frac{x^n}{n^2}$：在两端，各项的绝对值都是$\frac1{n^2}$，:term[绝对收敛]{id="math.calculus.absolute-convergence"}。收敛域是$[-1,1]$。

所以光求出$R$还不够，端点一定要代进去看。

为什么要紧：端点处的值常常正是要用的结果。:term[交错调和级数]{id="math.calculus.alternating-harmonic-series"}（alternating harmonic series）的和，是一个幂级数在:term[收敛区间]{id="math.calculus.interval-of-convergence"}端点处的值，见[泰勒级数](lesson:math.calculus.taylor-series)。$1-\frac13+\frac15-\cdots$的和也是，见[幂级数的逐项求导与逐项积分](lesson:math.calculus.power-series-calculus)。

边界情况：$\sum\frac{(-x)^n}n$把第二个级数左右翻过来，收敛域是$(-1,1]$。两端开、两端闭、左闭右开、左开右闭，四种都可能出现。

## 几何图像

:::anim{component="function-plot"}
range: { x: [-1.6, 1.6], y: [-3, 6] }
functions:
  - expr: "1/(1 - x) + 0*sqrt(1 - x^2)"
    label: |
      和函数$\frac1{1-x}$（$|x|<1$）
  - expr: "sum(k, 0, m, x^k)"
    label: |
      部分和$1+x+\cdots+x^m$
sliders:
  - name: m
    min: 1
    max: 40
    step: 1
    default: 4
    label: |
      最高次数$m$
:::

蓝色的是:term[几何级数]{id="math.calculus.geometric-series"}$\sum x^k$的:term[和函数]{id="math.calculus.sum-function"}$\frac1{1-x}$，只画在:term[收敛区间]{id="math.calculus.interval-of-convergence"}$(-1,1)$上。橙色的是:term[部分和]{id="math.calculus.partial-sum"}（partial sum）$1+x+\cdots+x^m$。

把$m$往大拖，分三处看。

- 在$(-1,1)$里，橙线越来越贴近蓝线。越靠近$\pm1$，贴近得越慢，$m$要很大才看得出来。
- 在${x>1}$处，橙线往上冲，没有上界。
- 在${x<-1}$处，橙线一正一负，越摆越大。

后两处都不收敛。橙线是多项式，处处都画得出来。可它只在$(-1,1)$里奔着一个数去。

## 例题

### 例 1　以$2$为中心

求$\sum_{n=1}^\infty\frac{(x-2)^n}{n\cdot3^n}$的:term[收敛半径]{id="math.calculus.radius-of-convergence"}和:term[收敛域]{id="math.calculus.domain-of-convergence"}。

**为什么想到这么做**：系数${a_n=\frac1{n\cdot3^n}}$都不为$0$，先用比值求$R$。再把两个端点代进去，分别判断。

**推导**：

$$
\Bigl|\frac{a_n}{a_{n+1}}\Bigr|=\frac{(n+1)3^{n+1}}{n\cdot3^n}=\frac{3(n+1)}n\to3 .
$$

所以${R=3}$，:term[收敛区间]{id="math.calculus.interval-of-convergence"}是$(-1,5)$。再看端点。

- ${x=5}$时，:term[级数]{id="math.calculus.series"}是$\sum\frac1n$，发散。
- ${x=-1}$时，级数是$\sum\frac{(-1)^n}n$，由:term[交错级数判别法]{id="math.calculus.alternating-series-test"}收敛。

收敛域是$[-1,5)$。两个端点离中心一样远，一个收敛，一个发散。距离管不到的，只有这两点。

### 例 2　只有奇数次项

求$\sum_{n=0}^\infty\frac{(-1)^nx^{2n+1}}{2n+1}=x-\frac{x^3}3+\frac{x^5}5-\cdots$的:term[收敛域]{id="math.calculus.domain-of-convergence"}。

**为什么想到这么做**：偶数次项的系数都是$0$，不能用系数之比求$R$。改为对相邻的非零项用:term[比值判别法]{id="math.calculus.ratio-test"}。

**推导**：${x=0}$时显然收敛。${x\ne0}$时，相邻非零项之比的绝对值是

$$
\frac{|x|^{2n+3}}{2n+3}\cdot\frac{2n+1}{|x|^{2n+1}}=\frac{2n+1}{2n+3}x^2\to x^2 .
$$

${|x|<1}$时:term[绝对收敛]{id="math.calculus.absolute-convergence"}，${|x|>1}$时发散，所以${R=1}$。

再看端点。${x=1}$时，:term[级数]{id="math.calculus.series"}是$1-\frac13+\frac15-\cdots$。${x=-1}$时，是它的相反数。

$\frac1{2n+1}$单调递减趋于$0$，由:term[交错级数判别法]{id="math.calculus.alternating-series-test"}，两个都收敛。收敛域是$[-1,1]$。

它的:term[和函数]{id="math.calculus.sum-function"}是$\arctan x$，见[幂级数的逐项求导与逐项积分](lesson:math.calculus.power-series-calculus)。$\arctan x$对每个实数都有定义，级数却只在$[-1,1]$上管用。和开头一样，式子算得出数，不等于级数有和。

## 常见误区

- 「:term[收敛半径]{id="math.calculus.radius-of-convergence"}是$\bigl|\frac{a_{n+1}}{a_n}\bigr|$的:term[极限]{id="math.calculus.sequence-limit"}（limit of a sequence）。」反了，是$\bigl|\frac{a_n}{a_{n+1}}\bigr|$的极限。$\sum\frac{x^n}{2^n}$的收敛半径是$2$，不是$\frac12$。
- 「:term[收敛区间]{id="math.calculus.interval-of-convergence"}就是:term[收敛域]{id="math.calculus.domain-of-convergence"}。」端点要单独判断：$\sum\frac{x^n}n$在${x=-1}$处收敛，在${x=1}$处发散。
- 「系数有一半是$0$，照样用$\bigl|\frac{a_n}{a_{n+1}}\bigr|$求$R$。」这时比值没有定义。要对相邻的非零项求比，或者把$x^2$看成新的变量。
