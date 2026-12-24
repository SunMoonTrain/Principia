---
id: math.analysis.bernoulli-numbers
title: |
  伯努利数与幂求和
goal: |
  会用递推式求伯努利数，并用它写出$1^p+2^p+\cdots+n^p$的公式。
prerequisites: [math.analysis.exp-log-construction]
minutes: 71
summary: |
  在$0$附近，$\frac x{e^x-1}=\sum B_n\frac{x^n}{n!}$，幂和公式的系数由伯努利数$B_n$给出。
status: reviewed
---

## 这一节要回答的问题

1713 年，《猜度术》（Ars Conjectandi）出版，作者雅各布·伯努利（Jacob Bernoulli）已经去世八年。书里有一张表，把$1^p+2^p+\cdots+n^p$的公式从${p=1}$一直列到${p=10}$。

每一行都是$n$的多项式。头两项的系数，看一眼就知道规律。再往后是$\frac16$、$-\frac1{30}$、$\frac1{42}$这样的数，看不出道理。它们从哪里来？

## 讲解

### 一行一行地算

[定积分与黎曼和](lesson:math.calculus.definite-integral)里求$x^2$下面的面积，用到了平方和公式。那里是直接拿来用的。它可以这样推出来。

看立方的差${(k+1)^3-k^3=3k^2+3k+1}$。让$k$从$1$取到$n$，把两边都加起来。左边前后相消，只剩头尾：

$$
(n+1)^3-1=3\sum_{k=1}^nk^2+3\sum_{k=1}^nk+n .
$$

$\sum k$是已知的，等于$\frac{n(n+1)}2$。于是$\sum k^2$就解出来了，等于$\frac13n^3+\frac12n^2+\frac16n$。

别的次数也这样做。记${S_p(n)=1^p+2^p+\cdots+n^p}$。把$(k+1)^{p+1}-k^{p+1}$用二项式定理（binomial theorem）展开，再对$k$求和，得

$$
(n+1)^{p+1}-1=\sum_{j=0}^p\binom{p+1}jS_j(n) .
$$

右边${j=p}$的那一项是$(p+1)S_p(n)$，其余都是次数更低的和。所以知道了前面各行，就能解出$S_p(n)$。由数学归纳法（mathematical induction），它总是$n$的$p+1$次多项式，首项是$\frac{n^{p+1}}{p+1}$。

一行一行算下去，前六行是

$$
\begin{aligned}
S_1&=\tfrac12n^2+\tfrac12n\\
S_2&=\tfrac13n^3+\tfrac12n^2+\tfrac16n\\
S_3&=\tfrac14n^4+\tfrac12n^3+\tfrac14n^2\\
S_4&=\tfrac15n^5+\tfrac12n^4+\tfrac13n^3-\tfrac1{30}n\\
S_5&=\tfrac16n^6+\tfrac12n^5+\tfrac5{12}n^4-\tfrac1{12}n^2\\
S_6&=\tfrac17n^7+\tfrac12n^6+\tfrac12n^5-\tfrac16n^3+\tfrac1{42}n
\end{aligned}
$$

有些规律一看就有：

- 首项是$\frac1{p+1}n^{p+1}$，和积分${\int_0^nx^p\dd x}$一样。
- 第二项总是$\frac12n^p$。
- 再往后，次数隔一个缺一个。

竖着看第三项，还能多看出一点。系数$\frac16,\frac14,\frac13,\frac5{12},\frac12$，就是$\frac p{12}$在${p=2,3,4,5,6}$时的值。第四项从$S_4$起才有。它也有规律，系数是$-\frac{p(p-1)(p-2)}{720}$。

可是$\frac1{12}$和$-\frac1{720}$又是从哪里来的？每往右一列，就冒出一个新的怪数。算到第十行、第二十行，也只是多见到几个，得不到理由。

### 把所有的$p$装进一个函数

毛病出在一次只看一个$p$。每一行都要用到前面所有的行，乱就是这样攒出来的。能不能让所有的$p$同时出场，一次算完？

要找一样东西，里面同时装着$k^0,k^1,k^2,k^3,\dots$，一个也不少。:term[指数函数]{id="math.analysis.exponential-function"}（exponential function，exp）正好是这样：

$$
e^{kx}=1+kx+\frac{k^2x^2}{2!}+\frac{k^3x^3}{3!}+\cdots
$$

把它看成一排格子，$\frac{x^p}{p!}$是第$p$格，格子里放着$k^p$。

现在取${k=0,1,\dots,n-1}$，把这$n$个函数加起来。同一格里的数各自相加，第$p$格里就成了${0^p+1^p+\cdots+(n-1)^p}$。所有的幂和，都在这一个函数里：

$$
\sum_{k=0}^{n-1}e^{kx}=\sum_{p=0}^\infty\Bigl(\sum_{k=0}^{n-1}k^p\Bigr)\frac{x^p}{p!} .
$$

这里加的是有限个处处:term[收敛]{id="math.analysis.convergent-series"}（convergent series）的:term[级数]{id="math.analysis.series"}（series），逐项相加没有问题。第$0$格里，$0^0$照指数函数的约定取$1$。加到$n-1$而不是$n$，只是为了下一步的式子干净。

妙处在左边。${e^{kx}=(e^x)^k}$，所以它是一个等比数列的和，公比是$e^x$。${x\ne0}$时，一步就加完了：

$$
\sum_{k=0}^{n-1}e^{kx}=\frac{e^{nx}-1}{e^x-1} .
$$

一个一个做很难的事，合在一起反而成了最容易的一种求和。

接下来把右边拆开看。分子、分母在${x=0}$处都是$0$，各配上一个$x$，就都有了着落：

$$
\frac{e^{nx}-1}{e^x-1}=\frac{e^{nx}-1}x\cdot\frac x{e^x-1} .
$$

先看第一个因子。它一眼就看得穿：

$$
\frac{e^{nx}-1}x=n+\frac{n^2x}{2!}+\frac{n^3x^2}{3!}+\cdots
$$

它的第$p$格里放着$\frac{n^{p+1}}{p+1}$，也就是$\int_0^nt^p\dd t$。所以第一个因子装的是所有的积分。左边装的是所有的和。

和与积分之间，就只隔着第二个因子$\frac x{e^x-1}$。它里面没有$n$，也没有$p$。所以每一行里那些看不懂的系数，都来自这同一个函数。整张表只有一个秘密。

把它展开试试。它是$\frac{e^x-1}x$的倒数，设展开式是${\beta_0+\beta_1x+\beta_2x^2+\cdots}$，那么

$$
\Bigl(1+\frac x2+\frac{x^2}6+\cdots\Bigr)\bigl(\beta_0+\beta_1x+\beta_2x^2+\cdots\bigr)=1 .
$$

像多项式那样乘开，逐次比较系数：

- 常数项：${\beta_0=1}$。
- $x$的系数：${\beta_1+\frac12\beta_0=0}$，所以${\beta_1=-\frac12}$。
- $x^2$的系数：${\beta_2+\frac12\beta_1+\frac16\beta_0=0}$，所以${\beta_2=\frac14-\frac16=\frac1{12}}$。

$\frac1{12}$出来了，正是刚才第三列里的那个怪数。再拿它和第一个因子相乘，看第$2$格。$x^2$的系数是${\frac{n^3}{3!}-\frac12\cdot\frac{n^2}{2!}+\frac1{12}n}$，乘上$2!$，得

$$
0^2+1^2+\cdots+(n-1)^2=\frac13n^3-\frac12n^2+\frac16n .
$$

加上$n^2$，就是平方和公式。这一次没有用到${p=1}$那一行。

把一列数挂在:term[幂级数]{id="math.analysis.power-series"}（power series）的系数上，这样得到的函数，组合数学里叫生成函数（generating function）。分析力学的:term[正则变换]{id="physics.analytical-mechanics.canonical-transformation"}（canonical transformation）里也有生成函数，那是另一回事。

刚才的算法还欠一个说明。$\frac{e^x-1}x$的倒数，凭什么也能写成幂级数？

### 幂级数的倒数

::anchor{id="thm-reciprocal-series"}
**定理 1**　设:term[幂级数]{id="math.analysis.power-series"}$\sum_{n=0}^\infty c_nx^n$的:term[收敛半径]{id="math.analysis.radius-of-convergence"}（radius of convergence）为正，和函数是$C(x)$，并且$c_0\ne0$。令$d_0=\frac1{c_0}$，再对$n\ge1$由$\sum_{k=0}^nc_kd_{n-k}=0$逐个定出$d_n$。则$\sum_{n=0}^\infty d_nx^n$的收敛半径也为正，并且有$\delta>0$，使$|x|<\delta$时$C(x)\ne0$，$\frac1{C(x)}=\sum_{n=0}^\infty d_nx^n$。

读法：常数项不是零的幂级数，在$0$附近可以取倒数。倒数的系数从低次到高次，一个一个解出来。

第$n$个等式里，$d_n$只出现在$c_0d_n$这一项。${c_0\ne0}$，所以$d_n$解得出来，而且只有一个值。

:::proof
**证明**：先估计$c_n$。取一个正数$r$，小于$\sum c_nx^n$的收敛半径。$\sum c_nr^n$:term[收敛]{id="math.analysis.convergent-series"}，它的项有界。所以有$K$，使${|c_n|r^n\le K}$对所有$n$成立。

取${n=0}$，看出${K\ge|c_0|}$。记${M=\frac K{|c_0|r}}$。因为${\frac K{|c_0|}\ge1}$，所以${n\ge1}$时

$$
\Bigl|\frac{c_n}{c_0}\Bigr|\le\frac K{|c_0|}\cdot\frac1{r^n}\le\Bigl(\frac K{|c_0|}\Bigr)^n\frac1{r^n}=M^n .
$$

再用归纳法证明${|d_n|\le|d_0|(2M)^n}$。${n=0}$时成立。设它对小于$n$的下标都成立，由${d_n=-\sum_{k=1}^n\frac{c_k}{c_0}d_{n-k}}$，

$$
|d_n|\le\sum_{k=1}^nM^k|d_0|(2M)^{n-k}=|d_0|(2M)^n\sum_{k=1}^n\frac1{2^k}\le|d_0|(2M)^n .
$$

所以${|x|<\frac1{2M}}$时，$\sum d_nx^n$的项被等比级数（geometric series）$\sum|d_0|(2M|x|)^n$压住，它:term[绝对收敛]{id="math.analysis.absolute-convergence"}（absolute convergence）。这说明它的收敛半径不小于$\frac1{2M}$，是正的。

由$M$的取法，${\frac1{2M}\le\frac r2<r}$，所以这时$\sum c_nx^n$也绝对收敛。两个级数在同一点都绝对收敛，可以用[级数的重排](lesson:math.analysis.rearrangement#thm-cauchy-product)的定理 3。它们的:term[柯西乘积]{id="math.analysis.cauchy-product"}（Cauchy product）收敛于两个和之积。

柯西乘积的第$n$项是$x^n\sum_{k=0}^nc_kd_{n-k}$。照$d_n$的取法，最前面的一项是$1$，其余各项都是$0$。因此

$$
C(x)\cdot\sum_{n=0}^\infty d_nx^n=1\qquad\Bigl(|x|<\frac1{2M}\Bigr) .
$$

乘积是$1$，所以${C(x)\ne0}$，第二个因子就是$\frac1{C(x)}$。
:::

为什么想到这么做：系数怎么解，手算时已经知道了。要担心的只是$d_n$长得太快，级数除了$0$点处处发散。$c_n$至多像$M^n$那样长。由归纳法，$d_n$至多像$(2M)^n$那样长。

系数也只有这一种。假如还有一个收敛半径为正的幂级数，在$0$附近也等于$\frac1{C(x)}$。那么两个幂级数的和函数在$0$附近相同。由[幂级数的收敛理论](lesson:math.analysis.power-series-theory#thm-termwise)定理 3 后面的结论，它们的系数全都相同。

边界情况有两条：

- 条件${c_0\ne0}$不能丢。${C(x)=x}$时，$\frac1x$在$0$附近无界，不可能是幂级数的和函数。
- 定理只说新的收敛半径是正的，没有说和原来的一样大。$1-x$作为幂级数，收敛半径是$+\infty$。它的倒数${1+x+x^2+\cdots}$，收敛半径只有$1$。

### 伯努利数

把定理 1 用到$\frac{e^x-1}x$上。由:term[指数函数]{id="math.analysis.exponential-function"}的:term[级数]{id="math.analysis.series"}，${x\ne0}$时

$$
\frac{e^x-1}x=\sum_{n=0}^\infty\frac{x^n}{(n+1)!} .
$$

右边对每个$x$都:term[收敛]{id="math.analysis.convergent-series"}，常数项是$1$，不是零。所以它的倒数在$0$附近是一个:term[幂级数]{id="math.analysis.power-series"}。右边在${x=0}$处等于$1$，所以倒数在那里也取$1$。

::anchor{id="def-bernoulli-numbers"}
函数$\frac x{e^x-1}$（在$x=0$处规定取$1$）在$0$附近等于一个幂级数，把它写成$\frac x{e^x-1}=\sum_{n=0}^\infty B_n\frac{x^n}{n!}$，其中的$B_0,B_1,B_2,\dots$叫作:term[伯努利数]{id="math.analysis.bernoulli-number"}（Bernoulli numbers）。

读法：把$\frac x{e^x-1}$摆进那排格子，第$n$格里放着的数就是$B_n$。

为什么这样定义：整张表的秘密都在这个函数里，它的系数就是要找的数。系数里单提出一个$\frac1{n!}$，是为了和幂和用同一排格子。刚才手算的${\beta_2=\frac1{12}}$，对应${B_2=2!\,\beta_2=\frac16}$，正是平方和公式里的$\frac16$。

边界情况：这里${B_1=-\frac12}$。有的书取${B_1=+\frac12}$，其余的伯努利数都一样。差别只在幂和加到$n-1$还是加到$n$，后面会看到。

比伯努利的书早一年，1712 年，日本数学家关孝和（Seki Takakazu）的《括要算法》在他身后刊印。里面独立地得到了同样的数，用的也是求幂和。

::anchor{id="thm-bernoulli-recursion"}
**定理 2**　伯努利数满足$B_0=1$，并且对每个$n\ge1$有$\sum_{k=0}^n\binom{n+1}kB_k=0$。这些等式从$B_0$开始，依次定出全部伯努利数。

读法：取$n+1$次幂的二项式系数（binomial coefficient），去掉最后一个$1$，依次乘上$B_0,B_1,\dots,B_n$，加起来是零。

:::proof
**证明**：在定理 1 里取${c_n=\frac1{(n+1)!}}$，则${d_n=\frac{B_n}{n!}}$。于是${B_0=d_0=1}$。${n\ge1}$时

$$
\sum_{k=0}^n\frac{B_k}{k!}\cdot\frac1{(n-k+1)!}=0 .
$$

两边乘$(n+1)!$。因为${\frac{(n+1)!}{k!\,(n+1-k)!}=\binom{n+1}k}$，这就是要证的等式。

等式里$B_n$的系数是${\binom{n+1}n=n+1}$，不是零。所以知道了$B_0,\dots,B_{n-1}$，就能解出$B_n$。
:::

头两步是这样的：

- ${n=1}$：${1+2B_1=0}$，所以${B_1=-\frac12}$。
- ${n=2}$：${1+3B_1+3B_2=0}$，所以${B_2=\frac16}$。

每一步只用加减乘除，所以伯努利数都是有理数。往下算会发现，下标是奇数的，除$B_1$以外都是$0$。

::anchor{id="thm-bernoulli-odd"}
**定理 3**　$n$是奇数并且$n\ge3$时，$B_n=0$。

读法：从$B_3$起，隔一个就是零。

:::proof
**证明**：令${g(x)=\frac x{e^x-1}+\frac x2}$，${g(0)=1}$。${x\ne0}$时通分，再给分子、分母同乘$e^{-x/2}$，得

$$
g(x)=\frac x2\cdot\frac{e^x+1}{e^x-1}=\frac x2\cdot\frac{e^{x/2}+e^{-x/2}}{e^{x/2}-e^{-x/2}} .
$$

把$x$换成$-x$，$\frac x2$变号，右边那个分式的分母也变号，分子不变。所以${g(-x)=g(x)}$，$g$是偶函数（even function）。

设$g$在$0$附近的幂级数是$\sum b_nx^n$。$g(-x)$的幂级数是$\sum(-1)^nb_nx^n$，和它的系数相同。所以$n$是奇数时${b_n=-b_n}$，即${b_n=0}$。

$g$比$\frac x{e^x-1}$只多了一项$\frac x2$。所以${n\ge3}$时${b_n=\frac{B_n}{n!}}$。其中$n$是奇数的，${b_n=0}$，也就是${B_n=0}$。
:::

为什么想到这么做：奇数项都消失，说明藏着一个偶函数。奇数号里只有$B_1$不是$0$，它对应的项是$-\frac x2$。加上$\frac x2$把这一项消掉，偶函数就露出来了。

不是零的伯努利数，算到$B_{12}$是

| $B_0$ | $B_1$ | $B_2$ | $B_4$ | $B_6$ | $B_8$ | $B_{10}$ | $B_{12}$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| $1$ | $-\frac12$ | $\frac16$ | $-\frac1{30}$ | $\frac1{42}$ | $-\frac1{30}$ | $\frac5{66}$ | $-\frac{691}{2730}$ |

开头那三个看不出道理的数，就是$B_2,B_4,B_6$。从$B_2$起，表里的正负号一个隔一个。这是不是永远如此，见第 6 题。

### 幂求和公式

::anchor{id="thm-power-sum"}
**定理 4**　设$n$是正整数，$p$是非负整数，约定$0^0=1$，则$\sum_{k=0}^{n-1}k^p=\frac1{p+1}\sum_{k=0}^p\binom{p+1}kB_kn^{p+1-k}$，其中$B_k$是:term[伯努利数]{id="math.analysis.bernoulli-number"}。当$p\ge1$时，要得到${1^p+2^p+\cdots+n^p}$的公式，只需把右边$k=1$那一项的$B_1=-\frac12$换成$+\frac12$，其余各项不变。

读法：每一行的系数，都是二项式系数乘伯努利数，再除以$p+1$。同一串伯努利数，供所有的行使用。

伯努利在表的后面写出了任意次方的一般公式，就是加到$n$的这一个。他没有给出证明。

:::proof
**证明**：前面已经得到，${x\ne0}$时

$$
\sum_{k=0}^{n-1}e^{kx}=\frac{e^{nx}-1}x\cdot\frac x{e^x-1} .
$$

三个函数在$0$附近都等于:term[幂级数]{id="math.analysis.power-series"}。左边$x^p$的系数是$\frac1{p!}\sum_{k=0}^{n-1}k^p$。右边两个因子的幂级数是

$$
\sum_{m=0}^\infty\frac{n^{m+1}}{(m+1)!}x^m,\qquad\sum_{k=0}^\infty\frac{B_k}{k!}x^k .
$$

第一个对每个$x$都:term[绝对收敛]{id="math.analysis.absolute-convergence"}，第二个的:term[收敛半径]{id="math.analysis.radius-of-convergence"}是正的。所以在$0$附近的同一个小区间里，两个都绝对收敛，可以取:term[柯西乘积]{id="math.analysis.cauchy-product"}。右边$x^p$的系数是

$$
\sum_{k=0}^p\frac{B_k}{k!}\cdot\frac{n^{p+1-k}}{(p+1-k)!}=\frac1{(p+1)!}\sum_{k=0}^p\binom{p+1}kB_kn^{p+1-k} .
$$

${x=0}$处，左边的和是$n$，两个幂级数的乘积也是$n$。所以两边的幂级数在$0$附近处处相等。由[幂级数的收敛理论](lesson:math.analysis.power-series-theory#thm-termwise)定理 3 后面的结论，它们的系数相同。比较$x^p$的系数，再乘$p!$，就是第一个公式。

设${p\ge1}$。这时$0^p=0$，两边加上$n^p$，左边就是${1^p+\cdots+n^p}$。右边${k=1}$那一项是

$$
\frac1{p+1}\binom{p+1}1B_1n^p=B_1n^p=-\frac12n^p ,
$$

加上$n^p$成为$+\frac12n^p$。别的项不变。
:::

两个公式都写出来，并排看：

$$
\begin{aligned}
0^p+1^p+\cdots+(n-1)^p&=\frac{n^{p+1}}{p+1}-\frac{n^p}2+\frac p{12}n^{p-1}-\cdots\\
1^p+2^p+\cdots+n^p&=\frac{n^{p+1}}{p+1}+\frac{n^p}2+\frac p{12}n^{p-1}-\cdots
\end{aligned}
$$

这里${p\ge2}$。它们只差中间那个正负号。最后那个$n^p$不加，就比两者的平均少$\frac{n^p}2$。加上它，就多$\frac{n^p}2$。

现在回头看表里的规律，条条都有了来历：

- 首项和次项来自$B_0$和$B_1$。
- ${p\ge2}$时有第三项，系数是${\frac1{p+1}\binom{p+1}2B_2=\frac p{12}}$。
- ${p\ge4}$时有第四项，用的是$B_4$，系数算出来就是$-\frac{p(p-1)(p-2)}{720}$。
- 次数隔一个缺一个，是因为${B_3=B_5=\cdots=0}$。
- $p$是正偶数时，最后一项是$B_pn$。所以怪数就赤裸裸地留在每个偶数行的末尾。

边界情况是${p=0}$。左边是$n$个$1$相加，其中第一个是$0^0$。右边只有${k=0}$一项，等于$n$，也对。这时右边没有${k=1}$的项，换$B_1$的说法用不上，所以第二个公式要求${p\ge1}$。

### 伯努利多项式

定理 4 里的$n$是正整数，右边却是一个多项式，$n$换成任何实数都有意义。把它单独拿出来，再补上缺的最后一项，形状最整齐。

::anchor{id="def-bernoulli-polynomials"}
对每个非负整数$n$，多项式$B_n(x)=\sum_{k=0}^n\binom nkB_kx^{n-k}$叫作第$n$个:term[伯努利多项式]{id="math.analysis.bernoulli-polynomial"}（Bernoulli polynomial），其中$B_k$是:term[伯努利数]{id="math.analysis.bernoulli-number"}，$x$是实数，$x^0$取$1$。

读法：把$(x+B)^n$照二项式定理展开，再把$B^k$都改写成$B_k$。

前几个是

$$
\begin{aligned}
B_0(x)&=1, & B_1(x)&=x-\tfrac12,\\
B_2(x)&=x^2-x+\tfrac16, & B_3(x)&=x^3-\tfrac32x^2+\tfrac12x,\\
B_4(x)&=x^4-2x^3+x^2-\tfrac1{30}. &&
\end{aligned}
$$

记号要分清：$B_n$是一个数，$B_n(x)$是一个多项式。代${x=0}$，只剩${k=n}$的一项，所以${B_n(0)=B_n}$。

为什么这样定义：定理 4 右边的和，正是$B_{p+1}(n)$去掉最后一项$B_{p+1}$。所以定理 4 可以写成

$$
\sum_{k=0}^{n-1}k^p=\frac{B_{p+1}(n)-B_{p+1}(0)}{p+1} .
$$

拿它和积分摆在一起：

$$
\int_0^nx^p\dd x=\frac{n^{p+1}-0^{p+1}}{p+1} .
$$

两个式子一模一样，只是$x^{p+1}$换成了$B_{p+1}(x)$。对积分，$x^{p+1}$最顺手。对求和，$B_{p+1}(x)$最顺手。

::anchor{id="thm-bernoulli-polynomials"}
**定理 5**　设$x$是任意实数，$n$是整数，约定$x^0=1$。伯努利多项式有下面五条性质：(1) $n\ge1$时，$B_n(x+1)-B_n(x)=nx^{n-1}$；(2) $n\ge1$时，$B_n'(x)=nB_{n-1}(x)$；(3) $n\ge1$时，$\int_0^1B_n(x)\dd x=0$；(4) $n\ge2$时，$B_n(0)=B_n(1)=B_n$；(5) $n\ge0$时，$B_n(1-x)=(-1)^nB_n(x)$。

读法：

- (1) 往右走一步，$B_n(x)$的增量是$nx^{n-1}$。求和靠的就是它。
- (2) 求导的规律和$x^n$一样。
- (3) 除了$B_0(x)$，它们在$[0,1]$上的平均值都是零。
- (4) 从$B_2(x)$起，$[0,1]$两端一样高。
- (5) 关于${x=\frac12}$，偶数号左右对称，奇数号左右反号。

:::proof
**证明**：先证 (2)，它直接由定义得到。${k\le n-1}$时${(n-k)\binom nk=n\binom{n-1}k}$，所以

$$
B_n'(x)=\sum_{k=0}^{n-1}(n-k)\binom nkB_kx^{n-1-k}=n\sum_{k=0}^{n-1}\binom{n-1}kB_kx^{n-1-k}=nB_{n-1}(x) .
$$

证 (1) 和 (5)，要用装着全部伯努利多项式的函数。固定实数$x$，让$t$作变量。$e^{xt}$的:term[级数]{id="math.analysis.series"}处处:term[绝对收敛]{id="math.analysis.absolute-convergence"}，$\frac t{e^t-1}$的级数在$0$附近绝对收敛。取:term[柯西乘积]{id="math.analysis.cauchy-product"}，在$0$附近有

$$
\frac{te^{xt}}{e^t-1}=\sum_{n=0}^\infty\Bigl(\sum_{k=0}^n\frac{B_k}{k!}\cdot\frac{x^{n-k}}{(n-k)!}\Bigr)t^n=\sum_{n=0}^\infty B_n(x)\frac{t^n}{n!} ,
$$

左边在${t=0}$处取$1$。

(1) 把$x$换成$x+1$，和原式相减，得

$$
\sum_{n=0}^\infty\bigl(B_n(x+1)-B_n(x)\bigr)\frac{t^n}{n!}=\frac{te^{xt}(e^t-1)}{e^t-1}=te^{xt}=\sum_{n=1}^\infty\frac{x^{n-1}}{(n-1)!}t^n .
$$

${t=0}$时两头都是$0$，也相等。两个:term[幂级数]{id="math.analysis.power-series"}在$0$附近相等，系数就相同。比较$t^n$的系数，再乘$n!$，得 (1)。

(5) 把$x$换成$1-x$，再给分子、分母同乘$e^{-t}$，得

$$
\frac{te^{(1-x)t}}{e^t-1}=\frac{te^{-xt}}{1-e^{-t}}=\frac{(-t)e^{x(-t)}}{e^{-t}-1} .
$$

右边正是把原来的函数里的$t$换成$-t$，它的级数是$\sum(-1)^nB_n(x)\frac{t^n}{n!}$。比较系数，得 (5)。

(4) 由定义，${B_n(0)=B_n}$。在 (1) 里取${x=0}$，得${B_n(1)-B_n(0)=n\cdot0^{n-1}}$。${n\ge2}$时右边是$0$。

(3) 由 (2)，$\frac{B_{n+1}(x)}{n+1}$的导数是$B_n(x)$。所以

$$
\int_0^1B_n(x)\dd x=\frac{B_{n+1}(1)-B_{n+1}(0)}{n+1} .
$$

${n\ge1}$时${n+1\ge2}$，由 (4)，右边是$0$。
:::

(2) 和 (3) 合起来，给出另一种造法。从${B_0(x)=1}$出发，每次求原函数，再乘上$n$。常数项由「在$[0,1]$上积分为零」定下来。这样一个一个积出来的，就是全部的伯努利多项式。

边界情况是${n=1}$，它不在 (4) 的范围里：

$$
B_1(0)=-\tfrac12,\qquad B_1(1)=+\tfrac12 .
$$

两端不一样高，恰好差$1$。这也由 (1) 得到，因为${n=1}$时右边是${1\cdot0^0=1}$。前面说有的书取${B_1=+\frac12}$，他们取的就是右端的值。

### 伯努利数后来会变大

看表里各数的绝对值。从$B_2$到$B_6$，它们越来越小，依次约是$0.167,\ 0.033,\ 0.024$。照这个样子，后面的似乎可以不管了。

再往下看，就不是这样了：

| $B_{10}$ | $B_{12}$ | $B_{16}$ | $B_{20}$ | $B_{30}$ |
| --- | --- | --- | --- | --- |
| $0.076$ | $-0.253$ | $-7.09$ | $-529$ | $6.02\times10^8$ |

这些是近似值。不看正负号，$B_{20}$已经有五百多，$B_{30}$有六亿。

一个这样简单的函数，为什么会展开出这样大的数？大到什么程度？定理 1 只告诉我们:term[收敛半径]{id="math.analysis.radius-of-convergence"}为正，答不了这个问题。[欧拉-麦克劳林公式](lesson:math.analysis.euler-maclaurin)那一节再来回答。

## 几何图像

![左：区间 0 到 3 上，高为 1、4、9 的三级阶梯，和从原点到点（3，9）的曲线 y = x²。阶梯分成三部分：曲线下面的一块，每级左上角的一个直角三角形，三角形和曲线之间的一条细月牙。右：三个直角三角形平移到同一列，叠成宽 1、高 9 的长方形的左上各半，合起来占长方形的一半](staircase.svg)

图里${p=2}$，${n=3}$。三级阶梯的面积是${1^2+2^2+3^2=14}$。它分成三种颜色：

- 蓝色是曲线${y=x^2}$下面的面积，${\int_0^3x^2\dd x=\frac{3^3}3=9}$。
- 灰色是三个直角三角形，斜边是曲线的弦。把它们平移到右边同一列，高度首尾相接，凑成$1\times9$的长方形的一半，面积是${\frac{3^2}2=4.5}$。
- 绿色是弦和曲线之间的细月牙。每个月牙的面积都恰好是$\frac16$，三个一共$0.5$。

三部分加起来，${9+4.5+0.5=14}$。换成一般的$n$，就是${\frac{n^3}3+\frac{n^2}2+\frac n6}$，公式的三项各是一种颜色。

月牙为什么都一样大？在$[k-1,k]$上，弦比$x^2$高出${(x-k+1)(k-x)}$。把它平移到$[0,1]$上，都是同一个$x(1-x)$，积分是$\frac16$。平方和公式里的$\frac16$，也就是$B_2$，就是一个月牙的面积。

$p$更大时，蓝色和灰色两部分照样是$\frac{n^{p+1}}{p+1}$和$\frac{n^p}2$。月牙却不再一样大，它们的面积要用公式余下的各项合起来算，其中次数最高的是$\frac p{12}n^{p-1}$。

## 例题

### 例 1　立方数和奇数

公元 100 年前后，尼科马库斯（Nicomachus）在《算术入门》里写下一件事。把奇数排成一行，先取一个，再取两个，再取三个，每次加起来都是立方数：

$$
1=1^3,\qquad3+5=2^3,\qquad7+9+11=3^3 .
$$

用递推式求$B_3$和$B_4$。再写出${1^3+2^3+\cdots+n^3}$的公式，和尼科马库斯的发现对一对。

**为什么想到这么做**：定理 4 把幂和交给:term[伯努利数]{id="math.analysis.bernoulli-number"}，定理 2 能把伯努利数逐个算出来。奇数那边，前$N$个奇数之和是$N^2$，见[数学归纳法](lesson:math.logic-sets.induction)。两条路算的是同一个数，应当对得上。

**推导**：已有${B_0=1}$，${B_1=-\frac12}$，${B_2=\frac16}$。在定理 2 里取${n=3}$和${n=4}$：

$$
\begin{aligned}
1+4B_1+6B_2+4B_3&=0,\\
1+5B_1+10B_2+10B_3+5B_4&=0 .
\end{aligned}
$$

第一式里${1-2+1=0}$，所以${B_3=0}$，和定理 3 一致。第二式成为${\frac16+5B_4=0}$，所以${B_4=-\frac1{30}}$。

求立方和时${p=3}$，只用到$B_3$为止。加到$n$，$B_1$换成$+\frac12$：

$$
\begin{aligned}
1^3+\cdots+n^3&=\frac14\Bigl(n^4+4\cdot\frac12n^3+6\cdot\frac16n^2+0\Bigr)\\
&=\frac{n^4+2n^3+n^2}4=\Bigl(\frac{n(n+1)}2\Bigr)^2 .
\end{aligned}
$$

再看奇数那边。前$n$组一共用掉${1+2+\cdots+n=\frac{n(n+1)}2}$个奇数，中间一个不漏。前$N$个奇数之和是$N^2$，所以总和是$\bigl(\frac{n(n+1)}2\bigr)^2$。两边对上了。

立方和是一个完全平方，从伯努利数算出来像是碰巧。从奇数那边看，它就是一个正方形。$B_4$这次没有用上，它要到四次方和那一行才出现，就是末尾的$-\frac1{30}n$。

### 例 2　半刻钟算一千个十次方

伯努利在《猜度术》里夸口，前一千个正整数的十次方之和，他不到半刻钟就求了出来。他还拿布利奥（Ismaël Boulliau）作比，那人写了一本厚书，只做到六次方。求${1^{10}+2^{10}+\cdots+1000^{10}}$。

**为什么想到这么做**：老老实实算，要乘出一千个十次方，再加一千次。用定理 4，${p=10}$时只有七项不是零。${n=1000}$是$10$的幂，每一项几乎只要挪小数点。

**推导**：把:term[伯努利数]{id="math.analysis.bernoulli-number"}代入定理 4，其中$B_1$取$+\frac12$。例如$B_4$那一项的系数是${\frac1{11}\binom{11}4B_4=30\cdot\bigl(-\frac1{30}\bigr)=-1}$。全部算出来是

$$
S_{10}(n)=\frac{n^{11}}{11}+\frac{n^{10}}2+\frac{5n^9}6-n^7+n^5-\frac{n^3}2+\frac{5n}{66} .
$$

代入${n=1000}$，各项依次是

$$
\begin{array}{rr}
\frac{n^{11}}{11}:&90\,909\,090\,909\,090\,909\,090\,909\,090\,909\,090.909\cdots\\[5pt]
\frac{n^{10}}2:&500\,000\,000\,000\,000\,000\,000\,000\,000\,000\phantom{.909\cdots}\\[5pt]
\frac{5n^9}6:&833\,333\,333\,333\,333\,333\,333\,333\,333.333\cdots\\[5pt]
-n^7:&-1\,000\,000\,000\,000\,000\,000\,000\phantom{.909\cdots}\\[5pt]
n^5:&1\,000\,000\,000\,000\,000\phantom{.909\cdots}\\[5pt]
-\frac{n^3}2:&-500\,000\,000\phantom{.909\cdots}\\[5pt]
\frac{5n}{66}:&75.757\cdots
\end{array}
$$

三个小数部分依次是$\frac{10}{11},\frac13,\frac{25}{33}$，加起来正好是$2$。各项相加，得

$$
91\,409\,924\,241\,424\,243\,424\,241\,924\,242\,500 .
$$

一个 32 位数，一位不差。第一项就是积分${\int_0^{1000}x^{10}\dd x}$，它已经占了总和的$99.4\%$以上。后面六项把和与积分之间的差补得干干净净。

## 常见误区

- 「加到$n$和加到$n-1$，用的是同一个公式。」两者差一个$n^p$，在公式里就是$\frac12n^p$前面的正负号。查书时先看它的$B_1$取$-\frac12$还是$+\frac12$，再看它加到哪里。
- 「${B_n(0)=B_n(1)}$对每个$n$都成立。」${n=1}$时不成立，${B_1(0)=-\frac12}$，${B_1(1)=\frac12}$。定理 5 的 (4) 要求${n\ge2}$。
- 「$e^x$的:term[级数]{id="math.analysis.series"}处处:term[收敛]{id="math.analysis.convergent-series"}，所以${\frac x{e^x-1}=\sum B_n\frac{x^n}{n!}}$也对所有$x$成立。」推不出来。取倒数以后，:term[收敛半径]{id="math.analysis.radius-of-convergence"}可能变小，$1-x$的倒数就是例子。定理 1 只保证等式在$0$附近成立。
- 「等式只在$0$附近成立，所以幂和公式也只对小的$n$成立。」$0$附近说的是$x$，$n$事先取定，可以是任何正整数。比较系数只需要$0$附近的一小段，得到的公式对每个$n$都精确成立。
