---
id: math.probability.poisson-process
title: |
  泊松过程
goal: |
  会用泊松过程描述随机到达，并知道相邻两次到达的间隔服从指数分布。
prerequisites: [math.probability.sums-of-random-variables]
minutes: 59
summary: |
  不相交时段的到达数独立、服从泊松分布；间隔服从指数分布。
status: reviewed
---

## 这一节要回答的问题

一条客服热线平均每 2 分钟来一个电话，什么时候来完全说不准。刚来过一个电话，到下一个平均要等多久？接线员要是随便挑一个时刻抬头，从那一刻起等下一个，平均又要等多久？

直觉说后一种只要等 1 分钟左右：随便哪一刻，大致落在两个电话的正中间。这对不对？

## 讲解

### 把时间切碎

设想把一段长$t$分钟的时间切成$n$小段，每段长${\Delta t=\frac tn}$。设每一小段里来一个电话的概率（probability）是$\lambda\Delta t$，来两个以上的机会小到可以不计。再设各小段来不来电话:term[相互独立]{id="math.probability.independent-events"}（independent）。热线的${\lambda=0.5}$，单位是每分钟。

这样每一小段是一次:term[伯努利试验]{id="math.probability.bernoulli-trial"}（Bernoulli trial），这段时间里的电话数服从:term[二项分布]{id="math.probability.binomial-distribution"}（binomial distribution）$B\bigl(n,\frac{\lambda t}n\bigr)$。让$n$越来越大。由[泊松定理](lesson:math.probability.poisson-distribution#thm-poisson-limit)（Poisson limit theorem），它取各个值的概率趋于参数为$\lambda t$的:term[泊松分布]{id="math.probability.poisson-distribution"}（Poisson distribution）。

两段不重叠的时间由不同的小段组成，里面的电话数也就互不相干。这是让人猜到模型的想法，不是证明。[指数分布](lesson:math.probability.exponential-distribution)一节用同样的切法，问的是第一次成功在什么时候。这里问的是一段时间里成功了几次，以及每两次之间隔多久。

### 泊松过程

::anchor{id="def-poisson-process"}
设${\lambda>0}$。时间轴${t>0}$上随机地出现一个个到达（arrival）。对${0\le a<b}$，记$N(a,b]$为落在$(a,b]$里的到达的个数，${N(t)=N(0,t]}$。如果 (i) 任取有限个两两不相交的这种区间，落在里面的个数:term[相互独立]{id="math.probability.independent-random-variables"}（independent random variables）；(ii) 每个长为$t$的这种区间里的个数，都服从参数为$\lambda t$的:term[泊松分布]{id="math.probability.poisson-distribution"}；就说这些到达组成强度为$\lambda$的:term[泊松过程]{id="math.probability.poisson-process"}（Poisson process）。

约定空区间里没有到达：${N(a,a]=0}$，特别地${N(0)=0}$。

读法：(i) 说互不重叠的时段互不相干。(ii) 说一段时间里来几个，只看它有多长，不看它从哪一刻开始。热线上说的「完全随机」，就是这两条。

为什么这样定义：上面切碎时间的极限给出的正是这两条。(ii) 管的是每一个长为$t$的区间，不只是从$0$开始的那些。

边界情况：看$t$很短的时候。来两个以上的概率是${1-e^{-\lambda t}(1+\lambda t)}$，来一个的是${\lambda te^{-\lambda t}}$。前者和后者之比是$\frac{e^{\lambda t}-1-\lambda t}{\lambda t}$，${t\to0}$时趋于$0$。热线上取 12 秒，${\lambda t=0.1}$，这个比约是$5\%$，合切碎时不计两个以上的设想。

反例：打不通的人常常马上重拨。这时一个电话打进来以后，紧接着又来电话的机会变大。相邻两段里的个数就不独立了，(i) 不成立。

一个:term[样本空间]{id="math.probability.sample-space"}（sample space）上要同时有无穷多个随机变量（random variable）$N(a,b]$，还要满足 (i)(ii)。这样的样本空间和满足:term[概率的公理]{id="math.probability.probability-axioms"}（axioms of probability）的$P$确实造得出来。这是一条定理，要用到测度论（measure theory），这里不证。

### 强度和单位

::anchor{id="def-rate"}
:term[泊松过程]{id="math.probability.poisson-process"}定义里的$\lambda$叫作它的强度（intensity，也叫 rate）。由[泊松分布](lesson:math.probability.poisson-distribution#thm-poisson-moments)一节:term[期望]{id="math.probability.expectation"}（expectation）、:term[方差]{id="math.probability.variance"}（variance）的定理，${\E\bigl(N(t)\bigr)=\lambda t}$，所以$\lambda$是平均每单位时间到达的个数。

为什么这样叫：$\lambda$越大，到得越密。它的单位是「每单位时间」：每分钟 0.5 个，就是每小时 30 个。从分钟换成小时，$\lambda$乘 60，$t$除以 60。两者之积$\lambda t$不变，个数的分布也就不变。

边界情况：$\lambda$不是概率，可以大于$1$。读法：强度说的是一段时间里平均来几个，不是一小段里来不来的机会。

### 到达的间隔

记第$n$次到达的时刻为$S_n$，${S_0=0}$。相邻两次的间隔记作${T_n=S_n-S_{n-1}}$（${n\ge1}$）。$T_1$就是从 0 起等第一次到达的时间。

::anchor{id="thm-interarrival-exponential"}
**定理**　设到达组成强度为$\lambda$的:term[泊松过程]{id="math.probability.poisson-process"}。则对每个正整数$n$，$T_1,\dots,T_n$:term[相互独立]{id="math.probability.independent-random-variables"}，都服从参数为$\lambda$的:term[指数分布]{id="math.probability.exponential-distribution"}（exponential distribution）。

读法：从$0$起，以后每次到达起，都像重新开始。等下一次的时间和以前发生过什么无关，分布也都一样。泊松过程的强度，正是这个指数分布的速率（rate）。

:::proof
**证明思路**：先看$T_1$。设${t\ge0}$。${T_1>t}$就是$(0,t]$里一个也没来，所以${P(T_1>t)=P\bigl(N(t)=0\bigr)=e^{-\lambda t}}$。$T_1$服从参数为$\lambda$的指数分布。

再看$T_2$。$T_1$是随机的，不能拿它当一个取定的时刻直接用 (i)。把$T_1$可能落的范围切成长$h$的小段。设它落在${(x,x+h]}$里，这时${T_2>t}$差不多就是${(x+h,x+t]}$里一个也不来。

由 (i)，这件事和${(0,x+h]}$里来了几个无关，由 (ii)，它的概率约是$e^{-\lambda t}$，不随$x$变。把各小段加起来，再让${h\to0}$，就夹出${P(a<T_1\le b,\ T_2>t)=P(a<T_1\le b)\,e^{-\lambda t}}$。由它得出$T_2$服从指数分布、和$T_1$独立，完整的证明见第 5 题。一般的$n$切法一样，只是更繁，这里不写。
:::

[指数分布](lesson:math.probability.exponential-distribution#thm-exponential-memoryless)一节的:term[无记忆性]{id="math.probability.memorylessness"}（memorylessness）对取定的时刻$s$说。这里「从每次到达起重新开始」，是从随机的时刻$S_1$起。靠的是 (i) 对取定的小段说的独立，加上切成小段再取极限，不是直接套那条定理。

边界情况：只要求每个间隔服从指数分布，不够。设$T_1$服从指数分布，以后每个间隔都等于$T_1$。知道了第一个间隔，以后哪段时间来几个就全定了，(i) 不成立。

### 第 n 次到达的时刻

::anchor{id="thm-arrival-time"}
**定理**　设到达组成强度为$\lambda$的:term[泊松过程]{id="math.probability.poisson-process"}，$n$是正整数。则对每个${t\ge0}$，${P(S_n\le t)=P\bigl(N(t)\ge n\bigr)}$。$S_n$是:term[连续型随机变量]{id="math.probability.continuous-random-variable"}（continuous random variable），:term[密度]{id="math.probability.probability-density"}（probability density）在${t\ge0}$处是$\frac{\lambda^nt^{n-1}}{(n-1)!}e^{-\lambda t}$，在${t<0}$处是$0$。

:::proof
**证明**：${\{S_n\le t\}}$和${\{N(t)\ge n\}}$是同一个事件。第$n$次到达不晚于$t$，就是到这一刻为止至少到了$n$个。所以${t\ge0}$时，$S_n$的:term[分布函数]{id="math.probability.cumulative-distribution-function"}（cumulative distribution function）是

$$
F(t)=1-\sum_{k=0}^{n-1}e^{-\lambda t}\frac{(\lambda t)^k}{k!}.
$$

求导时，第$k$项$e^{-\lambda t}\frac{(\lambda t)^k}{k!}$的导数是${\lambda e^{-\lambda t}\Bigl(\frac{(\lambda t)^{k-1}}{(k-1)!}-\frac{(\lambda t)^k}{k!}\Bigr)}$。${k=0}$时括号里只有后一项。加起来一项项相消，${F'(t)=\frac{\lambda^nt^{n-1}}{(n-1)!}e^{-\lambda t}}$。

$F$是这个函数的一个原函数，${F(0)=0}$。由[牛顿-莱布尼茨公式](lesson:math.calculus.fundamental-theorem#thm-newton-leibniz)（Newton-Leibniz formula），${t\ge0}$时$F(t)$就是它从 0 积到$t$的积分。$S_n$不取负值，${t<0}$时${F(t)=0}$。照[连续型随机变量](lesson:math.probability.continuous-distributions#def-continuous-random-variable)的定义，$S_n$是连续型随机变量，有这个密度。
:::

白话：等第$n$个，就是数到$n$。

设$n$个随机变量:term[相互独立]{id="math.probability.independent-random-variables"}，都服从参数为$\lambda$的:term[指数分布]{id="math.probability.exponential-distribution"}。[独立随机变量之和与卷积](lesson:math.probability.sums-of-random-variables)第 5 题把它们一个一个卷起来，得到的正是这个密度。它叫埃尔朗分布（Erlang distribution）。由间隔的定理，${S_n=T_1+\cdots+T_n}$正是这样的和，两条路走到了一处。

平均要等多久，从密度直接算：

$$
\int_0^{+\infty}t\cdot\frac{\lambda^nt^{n-1}}{(n-1)!}e^{-\lambda t}\,\dd t=\frac n\lambda\int_0^{+\infty}\frac{\lambda^{n+1}t^n}{n!}e^{-\lambda t}\,\dd t=\frac n\lambda.
$$

后一个积分是$S_{n+1}$的密度的总积分，等于$1$。平均每$\frac1\lambda$来一个，等$n$个平均要$\frac n\lambda$，合直觉。

### 反过来

反过来，设$T_1,T_2,\dots$是同一个:term[样本空间]{id="math.probability.sample-space"}上的随机变量。对每个$n$，$T_1,\dots,T_n$:term[相互独立]{id="math.probability.independent-random-variables"}，各自服从参数为$\lambda$的:term[指数分布]{id="math.probability.exponential-distribution"}。把它们依次接起来当作到达的间隔，${S_n=T_1+\cdots+T_n}$。$N(t)$数的是有几个正整数$n$使${S_n\le t}$。

由[独立随机变量之和与卷积](lesson:math.probability.sums-of-random-variables)第 5 题，$S_n$有上面的:term[密度]{id="math.probability.probability-density"}，上面$F(t)$的式子也就照样成立。${S_{n+1}\le t}$时一定${S_n\le t}$，所以

$$
P\bigl(N(t)=n\bigr)=P(S_n\le t)-P(S_{n+1}\le t)=e^{-\lambda t}\frac{(\lambda t)^n}{n!}.
$$

$N(t)$服从参数为$\lambda t$的:term[泊松分布]{id="math.probability.poisson-distribution"}。不从$0$开始的区间也服从泊松分布，不相交的区间里的个数相互独立，这两条也成立。这是定理，这里不证。

所以两种说法等价，这一节各证了一部分。从 (i)(ii) 出发，证了每个$S_n$的分布和$T_1$的分布。$T_2$的分布、它和$T_1$的独立在第 5 题证，${n\ge3}$时的间隔只说了思路。从独立的指数间隔出发，只证了$N(t)$的分布。

### 随便什么时候开始等

回到开头。设$s$是事先定下的一个时刻，从$s$起等下一个电话的时间记作$W$。${W>t}$就是${(s,s+t]}$里一个也没来，由 (ii)，${P(W>t)=e^{-\lambda t}}$。所以$W$也服从参数为$\lambda$的:term[指数分布]{id="math.probability.exponential-distribution"}，由[指数分布](lesson:math.probability.exponential-distribution#thm-exponential-moments)一节的定理 1，平均是$\frac1\lambda$。

开头的两问，答案都是平均 2 分钟，不是 1 分钟。直觉错在以为抬头的那一刻落在一个普通的间隔里。

长的间隔占的时间多，更容易被抬头的那一刻撞上。[数学期望](lesson:math.probability.expectation)第 8 题按分钟平均公交间隔，就是这个道理。撞上的间隔平均比$\frac1\lambda$长，从$s$往后剩下的一截，平均才有$\frac1\lambda$。

$s$要事先定下，不能看着电话来的情况再挑。「刚来过一个电话」那一刻就是看着电话挑的，那是间隔的定理管的。

### 分成两类

热线的来电，每个以概率$q$是投诉，以概率$1-q$是咨询（${0<q<1}$）。每个是不是投诉，和别的电话、和来了几个、什么时候来都无关。

[泊松分布](lesson:math.probability.poisson-distribution)第 5 题证过这样一件事。设个数服从参数为$\mu$的:term[泊松分布]{id="math.probability.poisson-distribution"}，给定个数是$n$时，记下的个数服从:term[二项分布]{id="math.probability.binomial-distribution"}$B(n,q)$。那么记下的个数服从参数为$\mu q$的泊松分布，没记下的服从参数为$\mu(1-q)$的，两者:term[相互独立]{id="math.probability.independent-random-variables"}。

取长为$t$的一段，${\mu=\lambda t}$。给定这一段来了$n$个时，投诉数服从$B(n,q)$，这正是那道题的假设。所以这一段里的投诉数服从参数为$\lambda qt$的泊松分布，咨询数服从参数为$\lambda(1-q)t$的，两者独立。

推到所有时段上，投诉电话组成强度为$\lambda q$的:term[泊松过程]{id="math.probability.poisson-process"}，咨询电话组成强度为$\lambda(1-q)$的。两个过程也互不相干。任取有限个两两不相交的时段，两类电话在里面的个数合起来相互独立。这要对好几段时间同时说，是定理，这里不证。

反过来，把强度为$\lambda_1$、$\lambda_2$的两个泊松过程的到达合在一起。取长为$t$的一段，设两边在这一段里的个数相互独立。由[泊松分布之和](lesson:math.probability.sums-of-random-variables#thm-poisson-sum)的定理，这一段里的总数服从参数为$(\lambda_1+\lambda_2)t$的泊松分布。

两个过程照上面的意思互不相干时，合起来的到达组成强度为$\lambda_1+\lambda_2$的泊松过程。这是定理，这里不证。

## 几何图像

![一条横的时间轴，刻度 0 到 14 分钟。轴上有 8 个圆点，是设想的 8 次到达，在 0.9、1.5、4.6、5.3、9.4、10.1、11.0、13.6 分钟。轴上方用括线标出 T1 到 T8：T1 从 0 到第一个点，以后是相邻两点之间的间隔，其中 5.3 到 9.4 分钟的 T5 最长，括线用强调色，轴上这一段涂成浅的强调色。6.6 分钟处有一条强调色的竖虚线，上面写着 s（抬头的时刻）。轴下方左边一条括线从 0 到 4.6 分钟，写着 S3 = T1 + T2 + T3；右边一条强调色的括线从 6.6 到 9.4 分钟，写着 W](arrivals.svg)

圆点是设想的一次记录里的 8 次到达，横轴是时间，单位分钟。轴上方的括线是$T_1,\dots,T_8$：$T_1$从$0$到第一次到达，以后是相邻两次到达的间隔。轴下方左边的括线是第 3 次到达的时刻$S_3$。

竖虚线是事先定的抬头时刻$s$，它落在画出的最长的间隔$T_5$里。从$s$到下一次到达的一截是$W$。

## 例题

### 例 1　客服热线

设开头热线的来电组成强度为每分钟 0.5 个的:term[泊松过程]{id="math.probability.poisson-process"}。

1. 5 分钟里一个电话也没有的概率是多少？
2. 6 分钟里至少来两个电话的概率是多少？
3. 以小时为单位，强度是多少？一小时里的来电数，:term[标准差]{id="math.probability.standard-deviation"}（standard deviation）是多少？

**为什么想到这么做**：由定义的 (ii)，$t$分钟里的来电数服从参数为$0.5t$的:term[泊松分布]{id="math.probability.poisson-distribution"}。前两问只要算这个分布取几个值的概率。第 3 问先换单位，再用泊松分布的:term[方差]{id="math.probability.variance"}就是参数。

**推导**：

1. ${\lambda t=0.5\times5=2.5}$，所求的是${e^{-2.5}\approx0.082}$。
2. ${\lambda t=0.5\times6=3}$，至少两个的概率是${1-e^{-3}(1+3)=1-4e^{-3}\approx0.801}$。
3. 每分钟$0.5$个，就是每小时$30$个，一小时里的来电数服从参数为$30$的泊松分布。由[泊松分布](lesson:math.probability.poisson-distribution#thm-poisson-moments)一节的定理，它的方差是$30$，标准差是${\sqrt{30}\approx5.5}$。

白话：5 分钟没有一个电话，大约十二次里有一次。6 分钟里平均来 3 个，八成的机会至少来两个。一小时平均 30 个，多五六个、少五六个都很平常。

### 例 2　卢瑟福和盖革数 α 粒子

1910 年，卢瑟福（Ernest Rutherford）和盖革（Hans Geiger）数一块放射源放出的$\alpha$粒子打在荧光屏上的闪光。他们一共数了 2608 段，每段 7.5 秒。下面是常被引用的记录。

表里 10 以上的 16 段，是 10 个的 10 段、11 个的 4 段、13 个和 14 个的各 1 段。各段的个数加起来是 10097 个，平均每段约 3.87 个，这两个数和表对得上。右栏照参数为 3.87 的:term[泊松分布]{id="math.probability.poisson-distribution"}算，算法和[泊松分布](lesson:math.probability.poisson-distribution)一节例 1 一样，这里只列结果。

| 一段里的粒子数 | 记录的段数 | 照泊松分布算的平均段数 |
| --- | --- | --- |
| 0 | 57 | 54.4 |
| 1 | 203 | 210.5 |
| 2 | 383 | 407.4 |
| 3 | 525 | 525.5 |
| 4 | 532 | 508.4 |
| 5 | 408 | 393.5 |
| 6 | 273 | 253.8 |
| 7 | 139 | 140.3 |
| 8 | 45 | 67.9 |
| 9 | 27 | 29.2 |
| 10 以上 | 16 | 17.1 |

按比例差得最多的是 8 个那一档。记录了 45 段，照泊松分布算出来是 67.9 段，少了约三分之一。表里别的档，和算出来的段数比，都差不到$8\%$。按段数差得最多的是 2 个那一档，差 24.4 段。

$\lambda$是从同一组记录里估出来的，对得上说明的是分布的形状合得上。

把放射源放出的$\alpha$粒子当作一个:term[泊松过程]{id="math.probability.poisson-process"}。

1. 强度以每秒、每分钟计，各是多少？
2. 相邻两次闪光相隔不到 1 秒的概率是多少？

**为什么想到这么做**：每段 7.5 秒平均 3.87 个，换单位就得到强度。相邻两次闪光的间隔，由间隔的定理服从:term[指数分布]{id="math.probability.exponential-distribution"}，速率就是强度。

**推导**：

1. 每秒${\frac{10097}{2608\times7.5}\approx0.516}$个，每分钟约$31.0$个。
2. 间隔记作$T$，单位取秒，${P(T<1)=1-e^{-0.516}\approx0.403}$。

白话：平均约 1.9 秒一次闪光，可四成的相邻两次闪光挤在 1 秒以内。随机的到达看起来是一阵一阵的，不是均匀地铺开。这里要放射源在数的这段时间里衰减得很少，强度才能当作不变。

放射性衰变是泊松过程的原型。原子极多，每个原子在一段时间里衰变的机会极小，各自又互不相干。道理和开头切碎时间相近，只是这里一次机会是一个原子，不是一小段时间。

## 常见误区

- 「完全随机的到达会均匀地铺开，相邻的间隔差不多长。」间隔服从:term[指数分布]{id="math.probability.exponential-distribution"}，:term[密度]{id="math.probability.probability-density"}在$0$处最大，短的间隔最常见。例 2 里四成的相邻闪光挤在 1 秒以内。看到电话一阵一阵地来，不能就说它们不是:term[泊松过程]{id="math.probability.poisson-process"}。
- 「强度$\lambda$是相邻两次到达的间隔。」$\lambda$是平均每单位时间来几个，平均的间隔是$\frac1\lambda$。开头的热线强度是每分钟$0.5$个，平均每$2$分钟来一个。
