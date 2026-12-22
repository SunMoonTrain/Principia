---
id: math.probability.random-walks
title: |
  随机游走
goal: |
  会求一维简单随机游走的位移分布，并看出它和扩散的联系。
prerequisites: [math.probability.central-limit-theorem]
minutes: 60
summary: |
  对称的随机游走$n$步后，均方根距离是$\sqrt n$，$n$大时位置近似正态。
status: reviewed
---

## 这一节要回答的问题

1905 年，英国的皮尔逊（Karl Pearson）在《自然》（Nature）上征求一道题的解答。一个人走一段直路，随便换一个方向，再走同样长的一段，这样走了$n$段。他离起点的距离落在某个范围里，概率是多少？

设他走了 100 段。有人猜，方向是随机的，来回抵消，他还在起点附近。也有人猜，走了这么久，他该走出很远了。

他离起点大约有多远？再走下去，走满 400 段时又有多远？

## 讲解

### 一步一步地乱走

先看最简单的情形：方向只有往右、往左两个。那个人走在一条直路上，每走一段以前抛一枚均匀的硬币，正面往右，反面往左。一段路的长算 1 格，走一段叫一步。

第$i$步往右，记${X_i=1}$，往左记${X_i=-1}$。他从 0 出发，走了$n$步以后的位置是${S_n=X_1+\cdots+X_n}$。

先看${n=4}$。4 次抛硬币有 16 种结果，等可能。3 步往右、1 步往左时停在 2，这样的结果有 4 种。照这样数一遍：

| 位置$S_4$ | −4 | −2 | 0 | 2 | 4 |
| --- | --- | --- | --- | --- | --- |
| 概率 | $\frac1{16}$ | $\frac4{16}$ | $\frac6{16}$ | $\frac4{16}$ | $\frac1{16}$ |

正好回到起点的机会最大，可也不到四成。奇数的位置一个也没有出现。

::anchor{id="def-random-walk"}
设随机变量（random variable）$X_1,X_2,\dots$:term[独立同分布]{id="math.probability.independent-identically-distributed"}（independent and identically distributed），${P(X_i=1)=p}$，${P(X_i=-1)=q}$，其中${0<p<1}$，${q=1-p}$。记${S_0=0}$，${S_n=X_1+\cdots+X_n}$。这一列随机变量$S_0,S_1,S_2,\dots$叫作一维简单:term[随机游走]{id="math.probability.random-walk"}（simple random walk），这一节里简称随机游走（random walk）。${p=\frac12}$时，说它是对称的（symmetric）。

读法：每一步往右走一格的概率是$p$，往左走一格的概率是$q$，各步互不影响。说从整数$k$出发时，$n$步以后的位置是$k+S_n$。

为什么这样定义：独立同分布，说的是走路的人不看过去。不管走到了哪里，下一步的规则都一样。「简单」指每步只走一格。步长是别的数时，乘上步长就行。

边界情况：$p$是 0 或 1 时，每一步往哪边走是定死的，没有随机，所以不收进来。另外，每走一步，位置的奇偶就变一次。从 0 出发，$S_n$和$n$的奇偶总是相同。

有的问题事先不知道要走多少步，比如问走到第几步时，离起点第一次有 10 格。所以要一串无穷多个$X_i$。这样的模型造得出来，见[指数分布](lesson:math.probability.exponential-distribution)「无穷次重复」一块。这是一条定理，那里没有证，这里也不证。

「随机游走」这个名字，就来自皮尔逊 1905 年征求解答的那封信。

### 走了$n$步在哪里

往右走的步数记作$U_n$，往左走的就是$n-U_n$步，所以${S_n=U_n-(n-U_n)=2U_n-n}$。

::anchor{id="thm-rw-distribution"}
**定理 1**　设$S_n$是:term[随机游走]{id="math.probability.random-walk"}走了$n$步以后的位置，$n$是正整数，$k$是整数。${|k|\le n}$并且$k$与$n$奇偶相同时，${P(S_n=k)=\binom n{(n+k)/2}p^{(n+k)/2}q^{(n-k)/2}}$。对别的整数$k$，${P(S_n=k)=0}$。

:::proof
**证明**：把往右走看成成功，$U_n$就是$n$次独立重复里成功的次数。它服从:term[二项分布]{id="math.probability.binomial-distribution"}（binomial distribution）$B(n,p)$，见[二项分布与几何分布](lesson:math.probability.discrete-distributions#def-binomial-distribution)。

${S_n=k}$就是${U_n=\frac{n+k}2}$。奇偶相同并且${|k|\le n}$时，$\frac{n+k}2$是 0 到$n$之间的整数，代进二项分布的公式即得。不然$U_n$取不到这个数，概率是 0。
:::

读法：要净往右走$k$格，往右的步数就得比往左的多$k$步。先挑出是哪几步往右，再乘上每种次序的概率。

### 散得有多开

::anchor{id="thm-rw-moments"}
**定理 2**　对:term[随机游走]{id="math.probability.random-walk"}和每个正整数$n$，${\E(S_n)=n(p-q)}$，${\Var(S_n)=4npq}$。特别地，对称时${\E(S_n)=0}$，${\E(S_n^2)=\Var(S_n)=n}$。

:::proof
**证明**：每一步的:term[期望]{id="math.probability.expectation"}（expectation）是${\E(X_i)=p-q}$。$X_i^2$总是 1，所以:term[方差]{id="math.probability.variance"}（variance）是${1-(p-q)^2}$。由${p+q=1}$，它等于${(p+q)^2-(p-q)^2=4pq}$。

由[期望的线性性](lesson:math.probability.linearity-of-expectation#thm-linearity)，$S_n$的期望是$n(p-q)$。各步:term[相互独立]{id="math.probability.independent-random-variables"}（independent），任意两步的:term[协方差]{id="math.probability.covariance"}（covariance）是 0。由[和的方差那条定理](lesson:math.probability.covariance#thm-variance-of-sum)，$S_n$的方差是$4npq$。

对称时期望是 0，所以${\E(S_n^2)=\Var(S_n)=4n\cdot\frac14=n}$。
:::

对称时平均位置总是 0，说不出离起点多远。得换一个量。

::anchor{id="def-rms-distance"}
走了$n$步以后离起点的距离是一个随机变量。它的平方的期望再开平方，叫作:term[均方根距离]{id="math.probability.rms-distance"}（root-mean-square distance）。

读法：先平方，再求平均，再开方。由定理 2，对称的随机游走走$n$步，均方根距离是$\sqrt n$。

为什么这样定义：平方以后，往左往右不再抵消，期望又容易算。边界情况：它不是距离的平均数。${n=2}$时，距离是 0 或 2，机会各半，平均是 1，均方根距离却是${\sqrt2\approx1.41}$。

对称时，由${\Var(|S_n|)\ge0}$，${\E(|S_n|)\le\sqrt n}$，${n=1}$时两者相等。$n$很大时，平均距离约是$0.8\sqrt n$，这里不证。

为什么是$\sqrt n$，不是$n$？把平方展开：

$$
S_n^2=\sum_{i=1}^nX_i^2+2\sum_{i<j}X_iX_j .
$$

第一个和总是$n$。第二个和里，$X_i$和$X_j$同号、异号的机会各半，每一项的期望都是 0。所以平方的期望只剩$n$。每步都同向时，交叉项全是 1，平方才会有$n^2$那么大。

往左往右的概率不相等时，位置的期望按$n$长，:term[标准差]{id="math.probability.standard-deviation"}（standard deviation）按$\sqrt n$长。取${p=0.51}$比一比：

| 步数$n$ | 期望$0.02n$ | 标准差，约$\sqrt n$ |
| --- | --- | --- |
| 100 | 2 | 10 |
| 10000 | 200 | 100 |
| 1000000 | 20000 | 1000 |

走 100 步，看到的多半是乱走，那一点点偏向看不出来。走一百万步，偏向就盖过了乱走。

### 位置近似服从正态分布

每一步的:term[期望]{id="math.probability.expectation"}是${\mu=p-q}$，:term[标准差]{id="math.probability.standard-deviation"}是${\sigma=2\sqrt{pq}}$，大于 0。由:term[中心极限定理]{id="math.probability.central-limit-theorem"}（central limit theorem），对每个实数$x$，${n\to\infty}$时

$$
P\Bigl(\frac{S_n-n(p-q)}{2\sqrt{npq}}\le x\Bigr)\to\Phi(x),
$$

$\Phi$是:term[标准正态分布]{id="math.probability.standard-normal-distribution"}（standard normal distribution）的:term[分布函数]{id="math.probability.cumulative-distribution-function"}（cumulative distribution function）。条件见[那一节的定理 1](lesson:math.probability.central-limit-theorem#thm-clt)。

对称时，除数就是$\sqrt n$。步数很多时，离起点不超过$\sqrt n$的概率约是${2\Phi(1)-1\approx0.68}$，不超过$2\sqrt n$的概率约是 0.95。

步数要多到什么程度？走 100 步时，这两个概率其实是 0.729 和 0.965。走 10000 步时，是 0.688 和 0.956。差在位置隔 2 才取一个数，步数少时，恰好落在边上的机会不算小。

### 方向不止两个时

空气里的分子、水里的颗粒，在空间里乱撞，不只往左往右。这时把每一步写成一个向量（vector），分坐标来算。

::anchor{id="thm-rw-vector"}
**定理 3**　设空间里的$\vb r_1,\dots,\vb r_n$是随机的向量，长都是$\ell$，每一个的三个坐标都是:term[离散型随机变量]{id="math.probability.discrete-random-variable"}（discrete random variable），:term[期望]{id="math.probability.expectation"}都是 0。设各步的第一个坐标:term[相互独立]{id="math.probability.independent-random-variables"}，第二个坐标、第三个坐标也分别相互独立。记${\vb R_n=\vb r_1+\cdots+\vb r_n}$，则${\E(|\vb R_n|^2)=n\ell^2}$。

读法：每一步的方向没有偏向，各步又互不相干时，$n$步以后的:term[均方根距离]{id="math.probability.rms-distance"}是$\ell\sqrt n$。在直线上、在空间里都一样。

:::proof
**证明**：$\vb R_n$的第一个坐标是$n$个独立的量之和，期望是 0。它的平方的期望就是:term[方差]{id="math.probability.variance"}，等于各步第一个坐标的平方的期望之和。第二个、第三个坐标也一样。

三个坐标的结果加起来。同一步的三个坐标，平方和就是长的平方$\ell^2$。一共$n$步，所以${\E(|\vb R_n|^2)=n\ell^2}$。
:::

条件用在哪里：同一步的三个坐标不必独立。比如每步沿一条坐标轴走一格，一个坐标不是 0 时，另外两个就都是 0。坐标是:term[连续型]{id="math.probability.continuous-random-variable"}（continuous random variable）时结论照样成立，这里不证。边界情况：在平面里走，就把第三个坐标取成 0。

现在可以回答开头的问题。那个人走在平面里，每一段朝各个方向的机会都一样，各段互不影响。方向连续地变，用的是刚才那条不证的推广。

走 100 段，均方根距离是 10 段路的长。走满 400 段，是 20 段路的长。

这说的是大概，每次走到的地方不同。拿计算机模拟走 100 段，约三分之二的时候，他离起点在 5 段到 15 段路的长之间，这里不证。

两种猜法都不对。来回抵消掉了大半，却没有抵消干净。段数变成 4 倍，均方根距离只变成 2 倍。皮尔逊问得更细，问的是概率，段数很多时的近似答案见第 4 题。

### 和扩散的联系

悬在水里的细小颗粒，在显微镜下不停地乱动，这叫:term[布朗运动]{id="physics.thermal-physics.brownian-motion"}（Brownian motion）。水分子从四面八方撞它，一次撞击只让它挪动极小的一点。每一步多长、隔多久，都看不清，看得见的是很多步以后的结果。

::anchor{id="thm-rw-diffusion"}
**定理 4**　设${a>0}$，${\tau>0}$，$S_n$是对称的:term[随机游走]{id="math.probability.random-walk"}。每隔时间$\tau$走一步，步长是$a$，走$n$步用时${t=n\tau}$，这时的位置是${x_t=aS_n}$。记${D=\frac{a^2}{2\tau}}$，则 (1) ${\E(x_t)=0}$，${\E(x_t^2)=2Dt}$。(2) 对每个实数$z$，${n\to\infty}$时${P\Bigl(\frac{x_t}{\sqrt{2Dt}}\le z\Bigr)\to\Phi(z)}$，$\Phi$是:term[标准正态分布]{id="math.probability.standard-normal-distribution"}的:term[分布函数]{id="math.probability.cumulative-distribution-function"}。

:::proof
**证明**：由${t=n\tau}$，${2Dt=\frac{a^2}\tau\cdot n\tau=na^2}$。由定理 2，${\E(x_t)=a\E(S_n)=0}$，${\E(x_t^2)=a^2\E(S_n^2)=na^2}$，这就是 (1)。

又${\frac{x_t}{\sqrt{2Dt}}=\frac{aS_n}{a\sqrt n}=\frac{S_n}{\sqrt n}}$。前面由:term[中心极限定理]{id="math.probability.central-limit-theorem"}得到过，${\frac{S_n}{\sqrt n}\le z}$的概率趋于$\Phi(z)$，这就是 (2)。
:::

(1) 是等式，步数不论多少都成立。(2) 说的是极限。步数很多时，$x_t$近似服从:term[正态分布]{id="math.probability.normal-distribution"}（normal distribution）$N(0,2Dt)$。

读法：:term[均方根距离]{id="math.probability.rms-distance"}是$\sqrt{2Dt}$，按时间的平方根长。时间变成 4 倍，它只变成 2 倍。反过来，它要长到$L$，用时和$L^2$成正比。热学[热传导与扩散](lesson:physics.thermal-physics.heat-conduction-diffusion)例 2 说香味散开时$t\propto L^2$，越远越慢，就是这个道理。

$a$和$\tau$单独都不出现，出现的只有$D$。步长减半、每步的时间变成$\frac14$，$D$不变，很多步以后的样子也几乎不变。所以一步一步看不清也不要紧。

步子越分越细，就从一步一步的乱走过渡到连续的:term[扩散]{id="physics.thermal-physics.diffusion"}（diffusion）。取定时刻$t$和$D$，把这段时间等分成$n$步。步长取${a=\sqrt{2Dt/n}}$，$D$就不变。

${n\to\infty}$时，步长趋于 0。(2) 里的比值就是$\frac{S_n}{\sqrt n}$，和步长无关。所以对每个实数$y$，

$$
P(x_t\le y)\to\Phi\Bigl(\frac y{\sqrt{2Dt}}\Bigr).
$$

右边正是$N(0,2Dt)$的分布函数。许多颗粒各走各的，挤在一起的就慢慢散开，这就是扩散。

$D$正是:term[扩散系数]{id="math.pde.diffusion-coefficient"}（diffusion coefficient）。偏微分方程的[热核](lesson:math.pde.heat-kernel)，就是$N(0,2Dt)$的密度。$D$里除以 2，为的是和那边的$D$一致。

1905 年，爱因斯坦（Einstein）这样解释布朗运动：$D$等于每一步位移的平方的平均，除以$2\tau$。详细的见[布朗运动与扩散](lesson:physics.thermal-physics.brownian-motion)。

边界情况：走$n$步最多走到$na$，正态分布却给更远的地方也留了一点概率。所以 (2) 不拿来估极小的概率。

这一节问的是走了$n$步在哪里。反过来，也可以取定左右两个边界，问先碰到哪一个、平均要走多少步，见[赌徒破产问题](lesson:math.probability.gamblers-ruin)。

## 几何图像

![横轴是走的步数 n，标着 0、100、200、300、400；纵轴是位置，标着 −40、−20、0、20、40，0 处有一条水平虚线。四条绿色的曲线从左边同一点张开，像两条横放的抛物线，右端标着 2√n、√n、−√n、−2√n，在 n 等于 400 处的高度是 40、20、−20、−40。六条折线从 0 出发上下乱走，右端有三条在 −√n 和 √n 之间，一条正好落在 √n 上，一条在 −√n 略下方，强调色的一条在 √n 和 2√n 之间](paths.svg)

六条折线是计算机模拟的对称:term[随机游走]{id="math.probability.random-walk"}，每条 400 步，每隔两步画一点。绿色曲线是$\pm\sqrt n$和$\pm2\sqrt n$。

折线越走越散，散开的范围跟着抛物线长，越往后长得越慢。最右端，六条里有五条离起点不超过 22 格，最远的一条是 30 格。400 步要是都朝一个方向，会走到 400 格。

取定一个大的$n$。折线在那里落在里面两条曲线之间的概率约是七成，落在外面两条之间约是 95%。

整条折线都留在里面，就没有这么大的把握了。强调色的那条在$n$约 100 到 230 之间，就有几次越过了$2\sqrt n$。另有一条在${n<80}$时也出去过。

## 例题

### 例 1　高分子链有多大

塑料、橡胶里的长分子，由许多小节首尾相连。设一条链有$10^4$节，每节长 0.5 nm，数是设的。用一个很粗的模型：每节朝空间里各个方向的机会都一样，各节互不影响。

1. 两端的:term[均方根距离]{id="math.probability.rms-distance"}是多少？和把链拉直相比呢？
2. 取定一个方向，只看两端在这个方向上错开多少。错开不超过多少的概率约是 95%？给${\Phi(2)\approx0.977}$。

**为什么想到这么做**：从一端沿着链走到另一端，每节就是方向随机的一步。两端之间的位移是$10^4$步之和。第 1 问用讲解里的定理 3。第 2 问只看一个坐标，它是许多:term[独立同分布]{id="math.probability.independent-identically-distributed"}的量之和，用:term[中心极限定理]{id="math.probability.central-limit-theorem"}。

**推导**：

1. 方向连续地变，坐标是:term[连续型]{id="math.probability.continuous-random-variable"}，用的是定理 3 后面那条不证的推广。均方根距离是${0.5\times\sqrt{10^4}=50}$纳米。拉直了长${0.5\times10^4=5000}$纳米，也就是 5 微米，是前者的 100 倍。

2. 一节的三个坐标，平方和总是$0.5^2$。朝各个方向的机会都一样，三个坐标的平方的:term[期望]{id="math.probability.expectation"}相同，各是$\frac{0.5^2}3$。所以一节在取定方向上的坐标，期望是 0，:term[标准差]{id="math.probability.standard-deviation"}是$\frac{0.5}{\sqrt3}$纳米。

   $10^4$节之和的标准差是${\frac{0.5}{\sqrt3}\times100\approx28.9}$纳米。落在两个标准差以内的概率约是${2\Phi(2)-1\approx0.95}$，所以错开不超过约 58 纳米。

链自己蜷成一团，两端多半只隔几十纳米，约是拉直的长度的百分之一。橡胶能拉得很长，就是把蜷着的链拉开。

这个模型很粗。真实的链相邻两节的夹角受限制，相当于每一步要取得比一节长。链也不能穿过自己，在溶剂里往往胀得比这样算的更大。

### 例 2　天天看盘，看得出股票在涨吗

1900 年，法国的巴舍利耶（Louis Bachelier）写了博士论文《投机理论》（Théorie de la spéculation）。他把证券价格的变动看成乱走，比爱因斯坦解释:term[布朗运动]{id="physics.thermal-physics.brownian-motion"}还早五年。

照这个想法做一个很粗的模型，数是设的。把一只股票的价格取自然对数。每个交易日，它要么加 0.01，要么减 0.01，也就是涨或跌约 1%。

加的概率是 0.516，各日互不影响。一年有 243 个交易日。

1. 过了一年，价格高于起点的概率约是多少？给${\Phi(0.50)\approx0.692}$。
2. 要过多少年，这个概率才到约 95%？给${\Phi(1.645)\approx0.95}$。

**为什么想到这么做**：涨跌按对数算，就能一天一天相加。把 0.01 当成一格，对数价格的变动就是${p=0.516}$的:term[随机游走]{id="math.probability.random-walk"}。价格高于起点，就是${S_n>0}$。天数很多，用讲解里的正态近似。

**推导**：

1. 由定理 2，$S_n$的:term[期望]{id="math.probability.expectation"}是${n(p-q)=0.032n}$，:term[标准差]{id="math.probability.standard-deviation"}是${2\sqrt{npq}\approx\sqrt n}$。${n=243}$时，期望约是 7.8，标准差约是 15.6。0 比期望低约 0.50 个标准差，所以

   $$
   P(S_{243}>0)\approx1-\Phi(-0.50)=\Phi(0.50)\approx0.69 .
   $$

2. 0 比期望低${\frac{0.032n}{\sqrt n}=0.032\sqrt n}$个标准差。要它等于 1.645，就要${\sqrt n\approx51.4}$，$n$约是 2640 天，也就是约 11 年。

只看一天，上涨的概率是 51.6%，和抛硬币差不多。过了一年，价格高于起点的机会约是七成。在这个模型里，要让这个机会到九成五，得过十年以上。天天看盘，看到的几乎全是乱走。

金融业里把一天的波动换算成一年的，乘的就是交易日数的平方根。可真实的股市没有这么规矩。涨跌的幅度天天不同，暴跌比:term[正态分布]{id="math.probability.normal-distribution"}说的多得多。上涨的概率也会变，而且谁也不知道它是多少。

## 常见误区

- 「平均位置总是 0，所以对称的:term[随机游走]{id="math.probability.random-walk"}走得再久，人也就在起点附近。」平均位置是 0，只说明往左往右抵消了。取定一个范围，比如离起点 100 格以内。走一百万步以后，:term[均方根距离]{id="math.probability.rms-distance"}是 1000 格，人还在这个范围里的概率只有约 8%。
