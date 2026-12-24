---
id: math.probability.law-of-large-numbers
title: |
  大数定律
goal: |
  会用切比雪夫不等式证明弱大数定律，并说明「频率趋于概率」的确切含义。
prerequisites: [math.probability.inequalities, math.probability.covariance]
minutes: 49
summary: |
  $X_i$两两不相关、期望都是$\mu$、方差相同时，$\bar X_n$依概率收敛到$\mu$。
status: reviewed
---

## 这一节要回答的问题

欧洲的轮盘有$37$格，红的、黑的各$18$格，还有一格绿色的$0$。押红色时，开出红色就赢回和本金一样多的钱，开出别的就输掉本金。赢的概率是$\frac{18}{37}$，只比一半少一点点。

每一局，赌场都可能输钱。它为什么从来不怕亏本？局数多了，到底是什么稳定了下来？

## 讲解

### 平均每局赢多少

设一位玩家每局押红$1$元，把第$i$局赢的钱（单位：元）记作$X_i$，输了记成负数。开出红色的概率是$\frac{18}{37}$，这时${X_i=1}$。开不出红色的概率是$\frac{19}{37}$，这时${X_i=-1}$。

$X_i$的:term[期望]{id="math.probability.expectation"}（expectation）是${\mu=-\frac1{37}}$，平均每局输掉约$2.7$分钱。$X_i^2$总是$1$，所以:term[方差]{id="math.probability.variance"}（variance）是${\sigma^2=1-\frac1{1369}=\frac{1368}{1369}}$。

轮盘每一局都重新转，前面开出什么，不影响后面。所以设$X_1,X_2,\dots$:term[相互独立]{id="math.probability.independent-random-variables"}（independent）。玩了$n$局，平均每局赢的钱是

$$
\bar X_n=\frac{X_1+\cdots+X_n}n .
$$

$\bar X_n$是一个随机变量（random variable）：把这$n$局重玩一遍，得到的数多半不同。本领域字母上的横线只记这样的平均数，不记期望（见[数学期望](lesson:math.probability.expectation)误区 3）。

它的期望和方差，[协方差与相关系数](lesson:math.probability.covariance#thm-variance-of-sum)已经算过。相互独立的:term[离散型随机变量]{id="math.probability.discrete-random-variable"}（discrete random variable）两两:term[不相关]{id="math.probability.uncorrelated"}（uncorrelated），和的方差就是方差之和。于是

$$
\E(\bar X_n)=\mu,\qquad \Var(\bar X_n)=\frac{\sigma^2}n .
$$

期望不随$n$变，方差却按$\frac1n$变小。局数越多，平均数越挤在期望附近。挤到什么程度，:term[切比雪夫不等式]{id="math.probability.chebyshev-inequality"}（Chebyshev's inequality）说得出来。

### 大数定律

::anchor{id="thm-weak-lln"}
**定理 1（:term[大数定律]{id="math.probability.law-of-large-numbers"}，law of large numbers）**　设$X_1,X_2,\dots$是同一个:term[样本空间]{id="math.probability.sample-space"}（sample space）上的:term[离散型随机变量]{id="math.probability.discrete-random-variable"}，:term[期望]{id="math.probability.expectation"}都是$\mu$，:term[方差]{id="math.probability.variance"}都是$\sigma^2$，任意两个都:term[不相关]{id="math.probability.uncorrelated"}。记${\bar X_n=\frac{X_1+\cdots+X_n}n}$。则对每个${\varepsilon>0}$和每个正整数$n$，都有${P(|\bar X_n-\mu|\ge\varepsilon)\le\frac{\sigma^2}{n\varepsilon^2}}$，所以${n\to\infty}$时${P(|\bar X_n-\mu|\ge\varepsilon)\to0}$。

读法：先取定一个误差$\varepsilon$，多小都行。平均数离期望达到$\varepsilon$的概率，随次数增多趋于$0$。它也叫弱大数定律（weak law of large numbers），「弱」是和下面的强大数定律相比。

:::proof
**证明**：由:term[期望的线性性]{id="math.probability.linearity-of-expectation"}（linearity of expectation），${\E(\bar X_n)=\frac1n(\mu+\cdots+\mu)=\mu}$。[期望的线性性](lesson:math.probability.linearity-of-expectation)讲解开头说过，两个离散型随机变量之和仍是离散型的。一个一个加上去，$\bar X_n$也是离散型的。

由[和的方差那条定理](lesson:math.probability.covariance#thm-variance-of-sum)的 (2)，各对的:term[协方差]{id="math.probability.covariance"}（covariance）都是$0$，和的方差是$n\sigma^2$。再由[$\Var(aX+b)=a^2\Var(X)$](lesson:math.probability.variance#thm-variance-linear)，取${a=\frac1n}$，得${\Var(\bar X_n)=\frac{\sigma^2}n}$。对$\bar X_n$用[切比雪夫不等式](lesson:math.probability.inequalities#thm-chebyshev-inequality)：

$$
P(|\bar X_n-\mu|\ge\varepsilon)\le\frac{\Var(\bar X_n)}{\varepsilon^2}=\frac{\sigma^2}{n\varepsilon^2}.
$$

右边随$n$趋于$0$，左边不小于$0$。所以左边也趋于$0$。
:::

为什么成立：平均数的:term[标准差]{id="math.probability.standard-deviation"}（standard deviation）是$\frac\sigma{\sqrt n}$，随$n$变小。:term[切比雪夫不等式]{id="math.probability.chebyshev-inequality"}把这个越来越小的标准差，换成了偏离的概率的上界。

条件各用在哪里：「任意两个都不相关」让和的方差里的协方差全是$0$。证明用不到更强的:term[相互独立]{id="math.probability.independent-random-variables"}。期望、方差都相同，让平均数的期望是$\mu$、方差是$\frac{\sigma^2}n$。期望、方差不全相同时，结论要改写，见第 5 题。

边界情况：上界只在${n>\frac{\sigma^2}{\varepsilon^2}}$时小于$1$，次数少时它什么也没说。$X_i$没有方差时，这个证法用不上。

可$X_i$相互独立、:term[分布函数]{id="math.probability.cumulative-distribution-function"}（cumulative distribution function）都一样时，只要有期望，${P(|\bar X_n-\mu|\ge\varepsilon)\to0}$就照样成立。只是这时没有那个上界。这是辛钦（Khinchin）1929 年证明的定理，这里不证。

测量误差这类量常是:term[连续型随机变量]{id="math.probability.continuous-random-variable"}（continuous random variable），这时证明里的三步链上都没有证过。

期望的线性性只对离散型、和两个有:term[联合密度]{id="math.probability.joint-density"}（joint probability density）的随机变量讲过。和的方差那条定理的 (2) 只对离散型证过。切比雪夫不等式只对离散型、连续型证过。$n$个连续型随机变量的平均数是不是连续型，这里却说不清。

::anchor{id="thm-weak-lln-general"}
**定理 2**　设对每个$n$，$U_1,\dots,U_n$都相互独立，每个都是离散型或连续型随机变量。设函数$g$在每个有限区间上有界、除有限个点外连续，${X_i=g(U_i)}$的期望都是$\mu$，方差都是$\sigma^2$。则定理 1 的结论对这些$X_i$照样成立。这是定理，这里不证。

读法：取${g(x)=x}$，就是相互独立的连续型随机变量的平均数。误差、寿命这类量都能这样用。

为什么这里不证：这几步都要先说清$n$个随机变量一起的:term[联合分布]{id="math.probability.joint-distribution"}（joint distribution），再给一般的随机变量定义期望。这要用测度论（measure theory），这里不讲。这几步的道理倒没变。[协方差与相关系数](lesson:math.probability.covariance#thm-variance-of-sum)说过，那时和的方差的式子照样成立。

[马尔可夫不等式与切比雪夫不等式](lesson:math.probability.inequalities)的几何图像里，抛物线不低于阶梯。两边取期望，就是切比雪夫不等式。这一步只用到期望保持大小，和指示函数（indicator function）的期望是概率。

### 频率趋于概率

押红玩$n$局，把开出红色这个事件记作$A$，红色出现的次数记作$n_A$。各局:term[独立]{id="math.probability.independent-events"}，每局开出红色的概率都是${p=\frac{18}{37}}$。这是:term[$n$重伯努利试验]{id="math.probability.repeated-bernoulli-trials"}（$n$ repeated Bernoulli trials）。$n_A$服从:term[二项分布]{id="math.probability.binomial-distribution"}（binomial distribution）$B(n,p)$，红色的:term[频率]{id="math.probability.relative-frequency"}（relative frequency）是$\frac{n_A}n$。

::anchor{id="thm-bernoulli-lln"}
**定理 3（伯努利大数定律，Bernoulli's law of large numbers）**　在成功概率为$p$的$n$重伯努利试验里，记成功的次数为$n_A$。则对每个${\varepsilon>0}$，都有${P\bigl(\bigl|\frac{n_A}n-p\bigr|\ge\varepsilon\bigr)\le\frac{p(1-p)}{n\varepsilon^2}}$，所以${n\to\infty}$时这个概率趋于$0$。

:::proof
**证明**：由[数学期望](lesson:math.probability.expectation#thm-binomial-expectation)、[方差与标准差](lesson:math.probability.variance#thm-binomial-variance)里二项分布的:term[期望]{id="math.probability.expectation"}和:term[方差]{id="math.probability.variance"}，$\frac{n_A}n$的期望是$p$，方差是$\frac{p(1-p)}n$。$\frac{n_A}n$是:term[离散型]{id="math.probability.discrete-random-variable"}的，对它用:term[切比雪夫不等式]{id="math.probability.chebyshev-inequality"}即得。
:::

记第$i$次成功为事件$A_i$，它的指示函数为$X_i$。$\frac{n_A}n$就是这些$X_i$的平均数。各次独立，${i\ne j}$时${\E(X_iX_j)=P(A_i\cap A_j)=p^2=\E(X_i)\E(X_j)}$，任意两个都:term[不相关]{id="math.probability.uncorrelated"}。所以这也是定理 1 的特例。

这就是「频率趋于概率」的确切含义。[概率的公理](lesson:math.probability.probability-axioms)讲频率时，把频率稳定在某个数附近只当作事实，现在它由公理推了出来。

[分布函数](lesson:math.probability.distribution-functions)第 8 题里的:term[经验分布函数]{id="math.probability.cumulative-distribution-function"}（empirical distribution function），在每个$x$处是一个频率，说的也是这件事。

两条定理说的是同一种「趋于」，值得起个名字。

::anchor{id="def-convergence-in-probability"}
设$Y_1,Y_2,\dots$是随机变量，$c$是常数。如果对每个${\varepsilon>0}$，${n\to\infty}$时都有${P(|Y_n-c|\ge\varepsilon)\to0}$，就说$Y_n$依概率收敛（convergence in probability）到$c$。

读法：先取定$\varepsilon$，再让$n$变大。写全了是：对每个${\varepsilon>0}$和每个${\delta>0}$，都有一个$N$。${n>N}$时，偏离的概率都小于$\delta$。$N$可以随$\varepsilon$、$\delta$变，量词的次序不能换（见[多重量词](lesson:math.logic-sets.nested-quantifiers#thm-quantifier-order)）。

定理 1、定理 3 说的就是：平均数依概率收敛到期望，频率依概率收敛到概率。

为什么这样定义：$Y_n$是随机的。照数列极限那样，要求$n$够大时$Y_n$一定离$c$很近，一般做不到。押红$n$局全开红色的概率是$p^n$，大于$0$。这时频率是$1$，离$p$很远。

退一步，要求偏离的概率趋于$0$，切比雪夫不等式给的正是这个。

边界情况：设随机变量$Y_n$以概率$\frac1n$等于$n$，其余时候等于零。对每个${\varepsilon>0}$，偏离的概率都不超过$\frac1n$。所以$Y_n$依概率收敛到$0$。可${\E(Y_n)=1}$，不趋于$0$。

依概率收敛只管偏离的概率，不管偏离时偏得多远。

它也不说每一串结果的频率都趋于$p$。把轮盘一直转下去，记下的是一串无穷的颜色。「这一串的频率趋于$p$」是关于整串的事件。博雷尔（Borel）1909 年证明，一直抛均匀的硬币，「正面的频率趋于$\frac12$」的概率是$1$。

后来这推广成强大数定律（strong law of large numbers）。它要先说清无穷次试验的概率，这里不证（见[σ 代数与概率空间](lesson:math.probability.sigma-algebras)第 8 题）。

雅各布·伯努利（Jacob Bernoulli）直接估计二项分布的各项，证明了定理 3。证明写在他身后 1713 年出版的《猜度术》（Ars Conjectandi）里。「大数定律」这个名字是泊松（Poisson）1837 年起的，定理 1 的证法是切比雪夫 1867 年给的。

不独立时，平均数也可能集中。[平稳分布](lesson:math.probability.stationary-distributions)里的步数比例接近$\pi_i$，那里的「接近」也可以照依概率收敛来读。

## 几何图像

![横轴是局数 n，取对数刻度，标着 10、100、1000、10000；纵轴是红色的频率，标着 0.2、0.4、0.6、0.8。一条水平虚线在 p 的高度。两条绿色曲线从左边张得很开，往右越收越紧，夹住虚线。六条折线从左边各自起伏，往右都挤向虚线；其中五条一直在两条曲线之间，强调色的一条在 n 约 120 到 1200 之间大部分时候落在下面那条曲线的下面，后来回到两条曲线之间。上面那条曲线的上方写着「离 p 两个标准差的边界」](frequency-paths.svg)

六条折线是计算机模拟的押红，每条模拟一万局。每条画出前$n$局里红色的:term[频率]{id="math.probability.relative-frequency"}，横轴从$10$局画到$10000$局。虚线是${p=\frac{18}{37}}$。两条绿色曲线是${p\pm2\sqrt{p(1-p)/n}}$，离$p$两个:term[标准差]{id="math.probability.standard-deviation"}。

由:term[切比雪夫不等式]{id="math.probability.chebyshev-inequality"}，在每个$n$处，频率落在两条曲线外面的概率至多是$\frac14$。这个上界不随$n$变小，带子又跟着$n$变窄，它不是定理 3 说的那种带子。定理 3 管的是宽度取定的带子：取定$\varepsilon$以后，频率偏离$p$达到它的概率随$n$趋于零。

折线都往虚线挤，和定理 3 对得上。可出带子的事也不是碰不到。强调色那一条在$n$约$120$到$1200$之间，大部分时候在下边界的下面，后来才回到带子里。依概率收敛也只说$n$大时偏离的概率小，不说哪一条折线在哪个$n$处都不偏离。

## 例题

### 例 1　押红一百万局

接开头的轮盘。一位玩家每局押红$1$元，各局:term[独立]{id="math.probability.independent-events"}，一共玩了$10^6$局。

1. 平均每局赢的钱，:term[期望]{id="math.probability.expectation"}和:term[标准差]{id="math.probability.standard-deviation"}各是多少？
2. 用:term[切比雪夫不等式]{id="math.probability.chebyshev-inequality"}估计：这一百万局玩下来，玩家没有亏钱的概率至多是多少？
3. 赌场为什么不怕？

**为什么想到这么做**：没亏钱就是总共赢的钱不小于$0$，也就是${\bar X_n\ge0}$。平均数的期望是$-\frac1{37}$，没亏钱就要比期望多出$\frac1{37}$以上。切比雪夫不等式管的是往两边的偏离，先把这个事件放大成两边的。

**推导**：

1. 由讲解开头算出的数，${\E(\bar X_n)=-\frac1{37}\approx-0.027}$。:term[方差]{id="math.probability.variance"}是${\Var(\bar X_n)=\frac{1368}{1369}\times10^{-6}}$，标准差约是$0.001$元，也就是一角钱的百分之一。
2. ${\bar X_n\ge0}$时${\bar X_n-\mu\ge\frac1{37}}$，更有${|\bar X_n-\mu|\ge\frac1{37}}$。所以前一个事件包含于后一个。由定理 1，取${\varepsilon=\frac1{37}}$，

   $$
   P(\bar X_n\ge0)\le\frac{\sigma^2}{n\varepsilon^2}=\frac{1368/1369}{10^6/1369}=\frac{1368}{10^6}\approx0.0014 .
   $$

3. 玩家没亏钱的机会不到千分之二。赌场赚的就是玩家输的，平均约${\frac{10^6}{37}\approx27000}$元。平均数的标准差只有$0.001$元左右，比每局$0.027$元的优势小得多。起伏盖不住这个优势。

每一局里，赌场的优势只有不到三分钱，输赢主要看运气。一百万局平均下来，运气抵掉了绝大部分，剩下的几乎就是这三分钱。赌场靠的不是哪一局，而是局数。

### 例 2　撒点估湖的面积

地图上有一个形状不规则的湖，用一个边长$10$千米的正方形把它框住。设湖岸由有限条连续函数的图像围成。在正方形里:term[独立]{id="math.probability.independent-events"}地、均匀地撒$n$个点，坐标由计算机产生。

落进湖里的点数记作$n_A$，用${100\times\frac{n_A}n}$平方千米估湖的面积。这种用随机数来算的办法，叫蒙特卡洛方法（Monte Carlo method）。

1. 湖的面积事先不知道。要使估出的面积离真值不超过$1$平方千米的概率至少是$95\%$，撒多少个点就够？用:term[切比雪夫不等式]{id="math.probability.chebyshev-inequality"}估。
2. 要把误差缩小到$0.1$平方千米呢？

**为什么想到这么做**：每撒一个点是一次:term[伯努利试验]{id="math.probability.bernoulli-trial"}（Bernoulli trial），落进湖里算成功。由[区域上的均匀分布](lesson:math.probability.joint-distributions#def-uniform-on-region)，成功的概率$p$是湖的面积占正方形的比例。估出的面积离真值不超过$1$平方千米，就是:term[频率]{id="math.probability.relative-frequency"}离$p$不超过$0.01$。$p$不知道，就把定理 3 里的$p(1-p)$换成它的最大值。

**推导**：

1. 由${p(1-p)=\frac14-\bigl(p-\frac12\bigr)^2}$，总有${p(1-p)\le\frac14}$。相差超过$1$平方千米的事件包含于${\bigl\{\bigl|\frac{n_A}n-p\bigr|\ge0.01\bigr\}}$。由定理 3，它的概率至多是${\frac{1/4}{n\times10^{-4}}=\frac{2500}n}$。要${\frac{2500}n\le0.05}$，只要${n\ge50000}$。
2. 误差缩小到$0.1$平方千米时，$\varepsilon$变成$0.001$。上界变成$\frac{250000}n$，要${n\ge5\times10^6}$。

误差缩小到十分之一，点数要变成原来的$100$倍：误差只按$\frac1{\sqrt n}$变小。这是切比雪夫不等式给的保守数，实际要的点少得多，[中心极限定理](lesson:math.probability.central-limit-theorem)（central limit theorem）能估出来。这个办法的好处是湖的形状再怪，做法都一样。只要分得清一个点在不在湖里就行。

## 常见误区

- 「轮盘已经连着开了十次黑色，下一次该开红色了：:term[大数定律]{id="math.probability.law-of-large-numbers"}要把:term[频率]{id="math.probability.relative-frequency"}拉回$\frac{18}{37}$。」这叫赌徒谬误（gambler's fallacy）。各局:term[相互独立]{id="math.probability.independent-events"}，前面开出什么，不改变下一局开红色的概率，它仍是$\frac{18}{37}$。大数定律说的是局数很多时频率落在哪里的概率，没说前面的偏差要被后面补回来。
- 「频率趋于$p$，所以红色出现的次数和$np$之差也会越来越小。」不对：频率之差是次数之差除以$n$。次数之差的平方的:term[期望]{id="math.probability.expectation"}是${\Var(n_A)=np(1-p)}$，随$n$变大。

  [方差与标准差](lesson:math.probability.variance)例 2 里，抛$100$次时，正面次数的:term[标准差]{id="math.probability.standard-deviation"}是$5$。抛$10000$次时，它是$50$。平均数接近期望，不等于总数接近$n$倍的期望。次数之差典型的大小按$\sqrt n$变大，只是比$n$长得慢。
