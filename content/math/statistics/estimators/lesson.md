---
id: math.statistics.estimators
title: |
  估计量好不好
goal: |
  会求一个估计量的偏、方差和均方误差，用它们比较同一批数的几种算法，并说明不偏为什么不等于好。
prerequisites: [math.probability.central-limit-theorem]
minutes: 88
summary: |
  均方误差等于偏的平方加方差，所以不偏不等于猜得准。
status: reviewed
---

## 这一节要回答的问题

一种坦克从 1 起连续编号。你缴获了四辆，号是 8、23、30、61。一共造了多少辆？三个人用三种算法，得 60、75、122。

[随机变量与分布列](lesson:math.probability.random-variables)第 1 题也有这样的坦克，问的是凭什么说得出一个上限。这里接着问：非要说一个数，说哪个？没有人知道真的是多少，那怎样判断谁的算法好？

## 讲解

### 三个答案，听谁的

先看三个人各是怎样想的。

- 甲看平均。号从 1 排到$N$，平均是$\frac{N+1}2$。四个号的平均是 30.5，于是${\frac{N+1}2=30.5}$，${N=60}$。
- 乙看最大的号。61 号以下没见过的有 57 个，分在四段空当里，平均每段 14.25 个。他猜 61 上面也空着这么多，得 75.25，约是 75。算起来，就是把 61 放大到$\frac54$倍，再减 1。
- 丙也看最大的号。他说最大的号多半落在中间，翻一倍，得 122。

甲的答案马上露了馅：已经见过 61 号，总数不会是 60。可是这一次错了，不等于办法一定比别人的差。换四辆坦克，甲也许正好说中，乙、丙倒错得远。只看一次，判不出谁的办法好。

换个问法。假装总数是知道的，比如${N=100}$。随便缴获四辆，三种算法各报一个数，再重来一次，又各报一个数。把所有可能的四辆全算一遍，三种算法报出的数各散在哪里？

| 算法 | 报出的数平均是 | 报出的数的标准差 |
| --- | --- | --- |
| 甲：平均数的两倍减 1 | 100 | 28.4 |
| 乙：最大号的$\frac54$倍减 1 | 100 | 20.1 |
| 丙：最大号的两倍 | 161.6 | 32.2 |

表里的数是把 100 辆里取 4 辆的全部取法数出来的。丙平均要多报六成。甲、乙平均都正好是 100，可是乙散得小。

这样一比，高下就分出来了。看的不是这一次报得对不对。看的是同一种算法反复用，报出的数散在哪里。

### 算法和答案是两回事

概率论里，骰子是知道的，问掷出什么点数。现在反过来，只看见点数，要猜是什么样的骰子。先把话说清楚。

::anchor{id="def-statistic"}
设数据$X_1,\dots,X_n$是随机变量（random variable），它们的分布里有一个不知道的数$\theta$，叫作参数（parameter）。只由数据算得出来、算的时候用不到$\theta$的量，叫作:term[统计量]{id="math.statistics.statistic"}（statistic）。

::anchor{id="def-estimator"}
拿来猜$\theta$的统计量，叫作$\theta$的:term[估计量]{id="math.statistics.estimator"}（estimator），常写成$\hat\theta$。把这一次的数据代进去，算出的那个数，叫作:term[估计值]{id="math.statistics.estimate"}（estimate）。

读法：估计量是算法，估计值是这一次的答案。「平均数的两倍减 1」是估计量，60 是估计值。换四辆坦克，算法没有变，答案变了。

为什么要分开：答案只是一个数，它离真的有多远，没有人知道。算法却是随机变量，它的期望（expectation）、方差（variance）都算得出来。评的是算法，不是这一次的答案。

边界情况：「不管看见什么，都报 100」也是估计量，它碰巧还可能全对。「$\bar X$减去真的平均」却不是统计量，因为算它要先知道真的平均。这个领域里说「机会」，随机的都是数据。参数是一个固定的数，只是你不知道。

### 偏，和均方误差

::anchor{id="def-bias"}
设$\hat\theta$是$\theta$的估计量，并且不论$\theta$是多少，它都有期望。${\E(\hat\theta)-\theta}$叫作它的:term[偏]{id="math.statistics.bias"}（bias，书上多写「偏差」）。不论$\theta$是哪一个允许的值，偏都是 0，就说$\hat\theta$是:term[不偏]{id="math.statistics.unbiased-estimator"}（unbiased）的，书上也写「无偏估计」。

读法：不偏是说，同一种算法反复用，报出的数平均起来正好等于真值。报高的和报低的抵掉了。

为什么要「不论$\theta$是哪一个」：总数正好是 100 时，「都报 100」的偏也是 0。总数换成别的，它就偏了。你不知道真值，所以算法要对每一个可能的真值都交代得过去。

不偏只管平均，不管散得多开。打靶的人，弹孔围着靶心散成一大圈，也算不偏。要把两样一起算进去，就看离真值的距离。

::anchor{id="def-mse"}
设$\hat\theta$是$\theta$的估计量，有方差。${\E\bigl((\hat\theta-\theta)^2\bigr)}$叫作它的:term[均方误差]{id="math.statistics.mean-squared-error"}（mean squared error，MSE）。

::anchor{id="thm-mse-decomposition"}
**定理 1**　设$\hat\theta$是$\theta$的:term[估计量]{id="math.statistics.estimator"}，有方差，偏是$b$。则${\E\bigl((\hat\theta-\theta)^2\bigr)=b^2+\Var(\hat\theta)}$。

:::proof
**证明**：记${\mu=\E(\hat\theta)}$，则${b=\mu-\theta}$。把${\hat\theta-\theta}$拆成${(\hat\theta-\mu)+b}$，平方得

$$
(\hat\theta-\theta)^2=(\hat\theta-\mu)^2+2b(\hat\theta-\mu)+b^2 .
$$

$b$是常数，${\hat\theta-\mu}$的期望是 0，所以中间一项的期望是 0。第一项的期望就是$\Var(\hat\theta)$。
:::

读法：错有两个来源。一个是瞄得不正，就是偏。一个是手在抖，就是方差。两样各自平方，加起来。

[方差与标准差](lesson:math.probability.variance)第 7 题用一个常数去猜随机的量，拆开的是同一个平方。那里随机的是被猜的东西，这里随机的是猜法。

拿丙试一试。${N=100}$时他的偏是 61.6，标准差（standard deviation）是 32.2，均方误差是${61.6^2+32.2^2\approx69.5^2}$。甲、乙没有偏，开方以后就是 28.4 和 20.1。丙的错，大半是瞄歪了。

边界情况：均方误差多半跟着真值变。「都报 100」在总数正好是 100 时，均方误差是 0，谁也赢不了它。所以比两种算法时，要么说清真值在哪一段，要么对每个真值都比。

### 拿平均数估平均

最常用的:term[估计量]{id="math.statistics.estimator"}是平均数。设$X_1,\dots,X_n$独立同分布（independent and identically distributed），期望是$\mu$，方差是$\sigma^2$。[大数定律](lesson:math.probability.law-of-large-numbers#thm-weak-lln)那一节算过

$$
\E(\bar X)=\mu,\qquad \Var(\bar X)=\frac{\sigma^2}n .
$$

所以拿$\bar X$估$\mu$是:term[不偏]{id="math.statistics.unbiased-estimator"}的，:term[均方误差]{id="math.statistics.mean-squared-error"}就是$\frac{\sigma^2}n$。它的标准差$\frac\sigma{\sqrt n}$用得太多，另有一个名字。

::anchor{id="def-standard-error"}
设估计量$\hat\theta$有方差。它的标准差$\sqrt{\Var(\hat\theta)}$，叫作它的:term[标准误差]{id="math.statistics.standard-error"}（standard error）。式子里含有不知道的参数时，用:term[估计值]{id="math.statistics.estimate"}代替参数，算出的数也叫标准误差。

读法：报告里写「$58\pm4$」，那个 4 多半就是标准误差。它说的是这种算法报出的数一般会抖多少，不是这一次差了多少。

为什么另起名字：$\sigma$是一个读数的散布，读得再多也不变。$\frac\sigma{\sqrt n}$是平均数的散布，读数越多越小。两样都叫标准差，容易弄混。

边界情况：标准误差只算了抖，没有算歪。算法有偏时，光报标准误差会把错说小。丙的标准误差是 32，他一般却要错 70 上下。

### 为什么除以 n − 1

方差$\sigma^2$也不知道，也得估。它是「离$\mu$多远」的平方的平均。要是知道$\mu$，就拿${\frac1n\sum(X_i-\mu)^2}$去估，它的期望正好是$\sigma^2$。

$\mu$不知道，只好拿自己的平均$\bar X$顶替。会出什么事，先拿最小的例子看。抛两次均匀的硬币，正面记 1，反面记 0，真的方差是$\frac14$。

| 两次的结果 | ${\bar X}$ | ${\sum(X_i-\bar X)^2}$ |
| --- | --- | --- |
| 0，0 | 0 | 0 |
| 0，1 | $\frac12$ | $\frac12$ |
| 1，0 | $\frac12$ | $\frac12$ |
| 1，1 | 1 | 0 |

四种结果一样可能，平方和平均是$\frac14$。除以 2 只剩$\frac18$，少了一半。除以 1，正好是$\frac14$。

少掉的一半哪里去了？两次都是正面时，$\bar X$跟着跑到 1，看上去一点散布也没有。

数据碰巧都大，它们自己的平均也跟着大。所以换成自己的平均当中心，平方和只会变小或者不变。道理见下面证明里的恒等式，平均小多少，也由它算得出来。

::anchor{id="def-sample-variance"}
设${n\ge2}$。${s^2=\frac1{n-1}\sum_{i=1}^n(X_i-\bar X)^2}$叫作$X_1,\dots,X_n$的:term[样本方差]{id="math.statistics.sample-variance"}（sample variance），$s$取不小于 0 的平方根，叫作样本标准差（sample standard deviation）。

::anchor{id="thm-sample-variance-unbiased"}
**定理 2**　设${n\ge2}$，$X_1,\dots,X_n$独立同分布，有方差$\sigma^2$。则${\E(s^2)=\sigma^2}$，即$s^2$是$\sigma^2$的:term[不偏]{id="math.statistics.unbiased-estimator"}的:term[估计量]{id="math.statistics.estimator"}。

:::proof
**证明**：把${X_i-\mu}$拆成${(X_i-\bar X)+(\bar X-\mu)}$，平方以后对$i$求和。因为${\sum(X_i-\bar X)=0}$，交叉项没有了，

$$
\sum_{i=1}^n(X_i-\mu)^2=\sum_{i=1}^n(X_i-\bar X)^2+n(\bar X-\mu)^2 .
$$

两边取期望。左边是$n$个$\sigma^2$。右边第二项是${n\Var(\bar X)=\sigma^2}$。所以

$$
\E\Bigl(\sum_{i=1}^n(X_i-\bar X)^2\Bigr)=n\sigma^2-\sigma^2=(n-1)\sigma^2 .
$$

除以${n-1}$就得到结论。
:::

读法：拿自己的平均当中心，平方和平均起来正好少一份$\sigma^2$。少的那一份，是平均数自己的抖动。所以该除以${n-1}$，不是$n$。

定理没有要求分布是什么样，对称的、一边拖着长尾巴的都一样，有方差就行。证明用到的${\Var(\bar X)=\frac{\sigma^2}n}$，对连续型的数据也成立。那一步[大数定律](lesson:math.probability.law-of-large-numbers#thm-weak-lln-general)那一节写明了不证，也说了为什么。这条改正常叫贝塞尔校正（Bessel's correction），高斯 1823 年的文章里已经有了。

边界情况：${n=1}$时，$\bar X$就是那一个读数，平方和总是 0，除数也是 0。只量一次，散得多开一点消息也没有。这个式子老老实实地说了「不知道」。

### 最大的号怎样分布

回到坦克。表里说乙的平均正好是 100，这不是凑巧。把 4 辆换成$k$辆，100 换成$N$。缴获的$k$个号里最大的记作$M$，它是一个随机变量。

求它的平均，要把一长串组合数（binomial coefficient）加起来，所以先证一条求和公式。在杨辉三角里，它是一条斜线拐一个弯，像曲棍球的球棒。所以它常叫曲棍球棒恒等式（hockey-stick identity）。

::anchor{id="thm-hockey-stick"}
**定理 3**　设$r$、$n$是整数，${0\le r\le n}$，则${\binom rr+\binom{r+1}r+\cdots+\binom nr=\binom{n+1}{r+1}}$。

:::proof
**证明**：从 1 到${n+1}$这些数里取${r+1}$个，一共有$\binom{n+1}{r+1}$种取法。把它们按最大的一个分类。最大的是${m+1}$时，其余的都从 1 到$m$里取，有$\binom mr$种。$m$从$r$走到$n$，加起来就是左边。
:::

读法：按最大的一个分类去数。坦克要的正是「最大的一个」，所以下面用得上它。[古典概型](lesson:math.probability.classical-probability)第 6 题得过同一条恒等式，那里按最小的分类，像照了镜子。

::anchor{id="thm-serial-maximum"}
**定理 4**　设编号是 1 到$N$，缴获$k$个，${1\le k\le N}$，每一种取法机会相等，$M$是其中最大的号。则${P(M=m)=\binom{m-1}{k-1}\big/\binom Nk}$（${k\le m\le N}$），${\E(M)=\frac{k(N+1)}{k+1}}$，${\Var(M)=\frac{k(N+1)(N-k)}{(k+1)^2(k+2)}}$。

:::proof
**证明**：最大的号是$m$，就是取了这个号，其余的都比它小，有$\binom{m-1}{k-1}$种取法。除以全部$\binom Nk$种，得到分布列（probability mass function）。

求期望时用[二项式定理](lesson:math.probability.binomial-theorem#thm-choose-leader)一节的${m\binom{m-1}{k-1}=k\binom mk}$，再用定理 3：

$$
\E(M)=\frac{k}{\binom Nk}\sum_{m=k}^N\binom mk=\frac{k\binom{N+1}{k+1}}{\binom Nk}=\frac{k(N+1)}{k+1}.
$$

方差先求$\E\bigl(M(M+1)\bigr)$。同样的办法用两次，${(m+1)m\binom{m-1}{k-1}=k(k+1)\binom{m+1}{k+1}}$，所以

$$
\E\bigl(M(M+1)\bigr)=\frac{k(k+1)\binom{N+2}{k+2}}{\binom Nk}=\frac{k(N+1)(N+2)}{k+2}.
$$

方差是${\E\bigl(M(M+1)\bigr)-\E(M)-[\E(M)]^2}$。代进去，提出$k(N+1)$，通分以后分子是

$$
(N+2)(k+1)^2-(k+1)(k+2)-k(N+1)(k+2)=N-k,
$$

分母是${(k+1)^2(k+2)}$。分子乘开以后，含$N$的几项合起来是$N$，别的合起来是$-k$。
:::

读法：$k$个号大致把 1 到$N$均匀地隔开，最大的一个平均落在$\frac k{k+1}$的地方。四辆坦克，最大号平均在总数的八成处。丙说它「多半落在中间」，错就错在这里。

把期望那个式子反过来解，得${N=\frac{k+1}k\E(M)-1}$。所以乙的算法

$$
\hat N=\frac{k+1}k\,M-1
$$

是:term[不偏]{id="math.statistics.unbiased-estimator"}的。乘以$\frac{(k+1)^2}{k^2}$，它的方差是${\frac{(N+1)(N-k)}{k(k+2)}}$。${k=4}$、${N=100}$时，它是 404，开方得 20.1，和表里数出来的一样。

边界情况：${k=N}$时坦克全缴获了，$M$一定是$N$，方差是 0。${k=1}$时只有一个号，乙报它的两倍减 1，和甲一样。

### 平均数那一种有多准

甲用的是${2\bar X-1}$。每一辆的号在 1 到$N$里机会均等，期望是$\frac{N+1}2$，所以甲也是:term[不偏]{id="math.statistics.unbiased-estimator"}的。

先猜一猜。总数 100、缴获 4 辆时，甲的标准差是 28.4，乙的是 20.1。要是总数很大，缴获了 100 辆，甲的标准差会是乙的几倍？

要答它，得求甲的方差。难在同一辆坦克不会缴获两次，各个号并不独立（independent）。

::anchor{id="thm-serial-mean"}
**定理 5**　条件和定理 4 一样，并且${N\ge2}$，$\bar X$是$k$个号的平均。则${\Var(2\bar X-1)=\frac{(N+1)(N-k)}{3k}}$。

:::proof
**证明**：把$k$个号洗乱了排成一列，记作$X_1,\dots,X_k$。单独一个的方差是${\sigma^2=\frac{N^2-1}{12}}$，因为${\E(X_1^2)=\frac{(N+1)(2N+1)}6}$，减去${\frac{(N+1)^2}4}$就是它。

任意两个的协方差（covariance）都一样，记作$c$。一对号的分布和一共缴获几辆无关，所以可以拿${k=N}$的情形来求$c$。这时所有的号加起来是定数，方差是 0：

$$
0=N\sigma^2+N(N-1)c,\qquad c=-\frac{\sigma^2}{N-1}.
$$

回到$k$辆。由[和的方差那条定理](lesson:math.probability.covariance#thm-variance-of-sum)，

$$
\Var(X_1+\cdots+X_k)=k\sigma^2+k(k-1)c=k\sigma^2\cdot\frac{N-k}{N-1}.
$$

乘以$\frac4{k^2}$，把$\sigma^2$代进去，就是要证的式子。
:::

读法：协方差是负的。已经缴获了一个大号，剩下的平均就小一点，两边互相抵掉一些。所以不放回比放回准，多出来的因子是$\frac{N-k}{N-1}$。[方差与标准差](lesson:math.probability.variance)第 6 题数次品时，得的也是它，那里取的件数写作$n$。

### 为什么最大的号好得多

两种算法都:term[不偏]{id="math.statistics.unbiased-estimator"}，只比方差就行。约掉一样的部分，

$$
\frac{\Var(2\bar X-1)}{\Var(\hat N)}=\frac{k(k+2)}{3k}=\frac{k+2}3 .
$$

这个比和$N$无关。只要缴获两辆以上，又没有全缴获，不管总数是多少，乙都比甲好。

缴获 4 辆时，甲的方差是乙的 2 倍。缴获 100 辆时，是 34 倍，标准差是 5.8 倍。两个人手里的号一样，甲把最有用的那个和别的混在一起平均掉了。

再看多缴获几辆能准多少。设$N$比$k$大得多，两边都除以$N$。甲的:term[标准误差]{id="math.statistics.standard-error"}约是总数的$\frac1{\sqrt{3k}}$，乙的约是$\frac1{\sqrt{k(k+2)}}$。

| 缴获几辆 | 甲的标准误差占总数 | 乙的标准误差占总数 |
| --- | --- | --- |
| 4 | 29% | 20% |
| 16 | 14% | 5.9% |
| 100 | 5.8% | 0.99% |

甲按$\frac1{\sqrt k}$变小：误差要减半，得缴获四倍那么多。$k$大时，乙差不多按$\frac1k$变小：误差要减半，缴获两倍那么多就够。

道理在空着的那一段。号越多，彼此挤得越紧，最大的号上面那段空当大约只有$\frac N{k+1}$长。乙猜错，错的就是这一段。甲却要靠一个个离得很远的号互相抵消。

平常的平均数都按$\frac1{\sqrt n}$走，乙怎么快得过它？因为编号有一条硬边，$N$以上一个也没有。这种硬边让一条很有名的下界管不着它，见[信息量与克拉默-拉奥下界](lesson:math.statistics.fisher-information)。

### 当年的三个月

真的坦克要麻烦些，有好几种零件、好几段编号。战后德国自己的生产记录找到了，可以对账。1947 年，鲁格尔斯（Ruggles）和布罗迪（Brodie）登出了这张表，写的是当月的产量。

| 月份 | 情报部门 | 看编号 | 德国的记录 |
| --- | --- | --- | --- |
| 1940 年 6 月 | 1000 | 169 | 122 |
| 1941 年 6 月 | 1550 | 244 | 271 |
| 1942 年 8 月 | 1550 | 327 | 342 |

最后一行，[随机变量与分布列](lesson:math.probability.random-variables)第 1 题里见过。看编号的人也没有哪一次全对。先是多了 47 辆，后来少了 27 辆、15 辆，有正有负。

情报部门三次都多报，每次都报成真数的四倍以上。这多半是歪了，不只是抖。

### 数据多了，猜得准不准

数据越来越多时，一种算法至少该越猜越准。这件事也有名字。

::anchor{id="def-consistent"}
设对每个$n$，$T_n$是由$n$个数据算出的$\theta$的:term[估计量]{id="math.statistics.estimator"}。如果不论$\theta$是哪一个允许的值，${n\to\infty}$时$T_n$都依概率收敛（convergence in probability）到$\theta$，就说这一列估计量是:term[相合]{id="math.statistics.consistent-estimator"}（consistent）的。

读法：先说好容许差多少。只要数据够多，差得比这还多的机会就要多小有多小。

::anchor{id="thm-consistency-criterion"}
**定理 6**　设对每个允许的$\theta$，${n\to\infty}$时$T_n$的偏和方差都趋于 0。$T_n$都是离散型或连续型随机变量。则$T_n$是相合的。

:::proof
**证明**：任取${\varepsilon>0}$。$n$够大时，偏的绝对值小于$\frac\varepsilon2$。这时$T_n$要是离真值有$\varepsilon$那么远，离自己的期望就至少有$\frac\varepsilon2$。由[切比雪夫不等式](lesson:math.probability.inequalities#thm-chebyshev-inequality)（Chebyshev's inequality），

$$
P(|T_n-\theta|\ge\varepsilon)\le P\Bigl(|T_n-\E(T_n)|\ge\frac\varepsilon2\Bigr)\le\frac{4\Var(T_n)}{\varepsilon^2}\to0 .
$$
:::

:term[不偏]{id="math.statistics.unbiased-estimator"}和相合，谁也推不出谁。拿平均数的事来说，「只看第一个读数，别的都扔掉」是不偏的。只要读数有散布，它就不相合，数据再多也没有用。「平均数再加上$\frac1n$」不论$n$是多少都有偏，可它相合，因为偏自己会消失。

边界情况：定理 6 反过来不对。[大数定律](lesson:math.probability.law-of-large-numbers#def-convergence-in-probability)那一节有个例子：以概率$\frac1n$取$n$，其余时候取 0。它依概率收敛到 0，期望却总是 1，偏一点也没有变小。

### 不偏不是美德

:term[不偏]{id="math.statistics.unbiased-estimator"}听起来像公正。它有两处叫人扫兴。

第一处：开一次方，不偏就没了。拿$s^2$估$\sigma^2$是不偏的，开方以后的$s$呢？方差不小于 0，所以

$$
0\le\Var(s)=\E(s^2)-[\E(s)]^2=\sigma^2-[\E(s)]^2 .
$$

于是${\E(s)\le\sigma}$，只有$s$以概率 1 是常数时才取等号。所以除了这种情形，拿$s$估$\sigma$，平均起来总偏低。抛两次硬币时，$s$等可能地取 0 和$\frac1{\sqrt2}$，平均约 0.35，真的标准差是 0.5。

同一份数据，同一件事，说方差就公正，说标准差就偏了。这样的性质不能太当真。大家照样用$s$，因为读数一多，这点偏通常比它自己的抖动小得多。

第二处：故意偏一点，常常更准。拿平均数$\bar X$估$\mu$，它的方差记作$V$，设它不是 0。改报$c\bar X$，$c$是一个常数。它的偏是${(c-1)\mu}$，由定理 1，:term[均方误差]{id="math.statistics.mean-squared-error"}是

$$
c^2V+(1-c)^2\mu^2 .
$$

对$c$求导，在${c=1}$处的导数是${2V>0}$。所以$c$从 1 往下减一点点，均方误差就变小。缩掉的比例是$\delta$时，抖动省下约$2\delta V$，偏只添上$\delta^2\mu^2$。$\delta$很小时，省的比添的多。

最好的$c$是${\frac{\mu^2}{\mu^2+V}}$，总小于 1。麻烦的是它含有$\mu$，而$\mu$正是你不知道的。先定死一个$c$，$\mu$很大时，偏就会压过省下的抖动。往回缩划不划算，看真值在哪里，例 2 会算一次。

这样定死一个$c$，得先对真值有点想法。奇怪的是，一起估三个以上互不相干的数时，有一种缩法不靠任何想法。只要各个误差相互独立、都是正态、大小一样而且知道，它的均方误差加起来总是更小。那是[斯坦因的怪事与过拟合](lesson:math.statistics.james-stein)要讲的。

## 几何图像

![三张柱图上下排开，横轴都是报出的总数，从 0 到 200，每 10 一格。一条竖的虚线穿过三张图，标着「真的总数 100」。最上面是甲，平均数的两倍减 1，柱子左右对称，最高在 90 到 110 一带，平均 100，标准差 28。中间是乙，最大号的 5/4 倍减 1，柱子从左往右越来越高，到 110 至 120 一格最高，再往右只剩一格，130 以上没有，平均 100，标准差 20。下面是丙，最大号的两倍，柱子一路升到 200，平均 162，标准差 32。三角标出各自的平均](three-estimators.svg)

总数是 100，随便缴获四辆。每根柱的高，是报出的数落进这一格的概率，最高的一根约 25%。这些概率是把全部取法数出来的，不是模拟。

三角标出平均。甲、乙的三角都在虚线上，这是:term[不偏]{id="math.statistics.unbiased-estimator"}。乙的柱子挤得紧，这是方差小。丙的三角偏到右边去了，虚线那里反而没有几次。

乙的图一点也不像钟形。它右边有一堵墙：最大的号不超过 100，所以最多报 124。甲的图像钟形，因为它是几个号加起来的。

## 例题

### 例 1　被 61 号推翻的 60

接开头的四辆坦克，号是 8、23、30、61。

1. 甲、乙的:term[估计值]{id="math.statistics.estimate"}各是多少？拿 75 当总数，两种算法的:term[标准误差]{id="math.statistics.standard-error"}各约是多少？
2. 甲改了改算法：算出来比见过的最大号还小，就报最大号。改过以后还是:term[不偏]{id="math.statistics.unbiased-estimator"}的吗？:term[均方误差]{id="math.statistics.mean-squared-error"}是变大还是变小？

**为什么想到这么做**：标准误差的式子含有$N$，不知道就拿估计值代。第 2 问不必重求分布，只要看改动的那几次，新的数和旧的数谁离真值近。

**推导**：

1. 四个号加起来是 122，平均 30.5，甲报${2\times30.5-1=60}$。乙报${\frac54\times61-1=75.25}$，约 75。由定理 5 和定理 4，

   $$
   \sqrt{\frac{76\times71}{12}}\approx21,\qquad\sqrt{\frac{76\times71}{24}}\approx15 .
   $$

2. 甲原来报的数记作$T$，见过的最大号是$M$。改过以后报的是两个里较大的一个，记作$T'$。它从不比$T$小。

   总数不少于 5 时，四个号可能是 1、2、3、$N$，这时${T<M}$，报的数就改大了。所以${\E(T')>\E(T)=N}$，新算法偏高，不再是不偏的。

   均方误差却变小了。改动的那几次有${T<M\le N}$，新报的数离真值更近。别的时候没有变。每一次都不更差，有几次更好，平均起来就更好。

把${N=100}$的全部取法数一遍：均方误差开方，由 28.4 变成 26.9，平均报 101.7。改得更像话了，也更准了，丢掉的只是「不偏」两个字。可它还是比不上乙的 20.1。

### 例 2　七个好了，说七成吗

一种新药先试了 10 个人，7 个好了，数是设的。各人好不好相互独立，好的机会都是$p$。

猜$p$是多少，甲报${\frac7{10}=0.7}$。乙先假想多试了两个人，一个好了，一个没有好，报${\frac{7+1}{10+2}\approx0.67}$。拉普拉斯（Laplace）用过乙这种算法。

乙的算法有没有偏？$p$在哪一段时，它的:term[均方误差]{id="math.statistics.mean-squared-error"}比甲的小？

**为什么想到这么做**：好了的人数$S$服从二项分布（binomial distribution），期望和方差都现成。两种算法都是$S$的一次式，用定理 1 各算一遍，再比。

**推导**：${\E(S)=10p}$，${\Var(S)=10p(1-p)}$。甲报$\frac S{10}$，是:term[不偏]{id="math.statistics.unbiased-estimator"}的，均方误差是$\frac{p(1-p)}{10}$。

乙报$\frac{S+1}{12}$，偏是${\frac{10p+1}{12}-p=\frac{1-2p}{12}}$。$p$不是$\frac12$时它就有偏，总往一半那边拉。由定理 1，它的均方误差是

$$
\frac{(1-2p)^2+10p(1-p)}{144}=\frac{1+6p(1-p)}{144}.
$$

这里用了${(1-2p)^2=1-4p(1-p)}$。记${q=p(1-p)}$。乙的比甲的小，就是${\frac{1+6q}{144}<\frac q{10}}$，即${1+6q<14.4q}$，得${q>\frac5{42}}$。解${p(1-p)=\frac5{42}}$，

$$
p=\frac12\Bigl(1\pm\sqrt{1-\frac{20}{42}}\Bigr)\approx0.138,\ 0.862 .
$$

所以$p$在 0.14 到 0.86 之间时，有偏的乙反而更准。$p$是一半时，乙的均方误差只有甲的七成。药几乎人人灵、或者几乎人人不灵时，甲更准。

往一半拉，等于预先说「太极端的比例，我不大信」。10 个人的数据抖得厉害，拉一把就稳住了。真值本来就在边上时，这一把拉错了方向。试的人越多，两种算法越分不出来，因为乙的偏也趋于 0。

## 常见误区

- 「这个数是用:term[不偏]{id="math.statistics.unbiased-estimator"}的算法算的，所以这个数没有偏。」不偏说的是算法，不是这一次的答案。例 1 里甲的算法不偏，这一次报的 60 却一定错了。对一个已经报出来的数，只能问它是哪种算法报的，那种算法一般错多少。
- 「数据多了，随便哪种算法都会对。」丙把最大的号翻一倍。就算 100 辆全缴获了，他仍然报 200。要紧的是偏会不会跟着数据变小。
- 「:term[均方误差]{id="math.statistics.mean-squared-error"}小的算法，每一次都报得更准。」它只是平均起来更准。总数要是 62，甲这一次的 60 就比乙的 75 近得多。选算法是在看到数据以前选的，不能看了答案再挑。
