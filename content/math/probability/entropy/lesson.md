---
id: math.probability.entropy
title: |
  信息熵
goal: |
  会计算离散分布的熵，并说明什么样的分布熵最大。
prerequisites: [math.probability.expectation]
minutes: 58
summary: |
  离散型$X$的熵$H(X)=-\sum_kp_k\log_2p_k$；取$n$个值时等可能最大，是$\log_2n$。
status: reviewed
---

## 这一节要回答的问题

对方在 1 到 1024 里想一个整数，你只许问是非题。问 10 次一定猜得中，问 9 次却不能保证。要是你事先知道他有一半的机会想的是 7，平均能少问几次？最少平均要问几次，又由什么决定？

## 讲解

### 一个是非题值多少

1024 个数等可能（equally likely）时，每问一次，回答把剩下的数分成两组。每次都对半分，问 10 次就只剩一个，因为${1024=2^{10}}$。9 次不能保证：9 个是非题的回答至多有${2^9=512}$种，分不出 1024 个数。

设他想 7 的概率（probability）是$\frac12$，其余 1023 个数平分另一半。先问「是 7 吗」，一半的时候 1 次就猜中。另一半的时候剩下 1023 个数，再尽量对半分着问。

先分成 512 和 511，511 再分成 256 和 255，依此类推。一直落在小的一半里的那个数，再问 9 次就确定了，别的 1022 个数都要再问 10 次。平均要问

$$
\frac12\times1+\frac12\times\Bigl(1+\frac{1\times9+1022\times10}{1023}\Bigr)\approx5.9995
$$

次，比 6 次少一点点。

两种情形里有同一个规律：概率是$2^{-m}$的结果，大约要$m$个是非题才挑得出来。1024 个数等可能时，每个的概率是$2^{-10}$，要问 10 次。7 的概率是$2^{-1}$，问 1 次就够。别的数每个的概率是$\frac1{2046}$，而$2046$差不多是$2^{11}$，也差不多问 11 次。

::anchor{id="def-self-information"}
设事件（event）$A$的概率${P(A)=p>0}$。$\log_2\frac1p$叫作$A$发生时带来的信息量（self-information），单位是比特（bit）。

为什么这样定义：$2^m$个等可能的结果，对半分着问，挑出其中一个正好问$m$次。每个结果的信息量也正好是$m$比特。两件:term[相互独立]{id="math.probability.independent-events"}（independent）的事都发生，概率相乘，信息量相加：${\log_2\frac1{pq}=\log_2\frac1p+\log_2\frac1q}$。

读法：越出乎意料的事，发生时带来的信息越多。边界情况：${p=1}$时信息量是$0$，早知道一定发生的事，发生了也没告诉你什么。$p$越接近$0$，信息量越大，没有上限。${p=0}$时不定义。

### 信息熵

一个随机变量（random variable）揭晓以前，不知道它会带来多少信息，只能问平均带来多少。开头那个数取 7 时带来 1 比特，取别的数时带来${\log_22046\approx10.9986}$比特。按概率平均，是${\frac12\times1+\frac12\log_22046\approx5.9993}$比特。

::anchor{id="def-information-entropy"}
设:term[离散型随机变量]{id="math.probability.discrete-random-variable"}（discrete random variable）$X$的不同取值是$x_1,x_2,\dots$，${p_k=P(X=x_k)}$。取值有限个时，${H(X)=-\sum_kp_k\log_2p_k}$叫作$X$的:term[信息熵]{id="math.probability.information-entropy"}（information entropy），简称熵（entropy），单位是比特，式中${p_k=0}$的项按$0$算。取值有一列时，各项都不小于$0$，级数收敛就规定$H(X)$是它的和，发散就说$X$的熵是无穷大。熵只由各个$p_k$决定，所以对和为$1$的有限个或一列非负数$p_1,p_2,\dots$，也同样定义$H(p_1,p_2,\dots)$，叫作这个分布（probability distribution）的熵。

读法：熵是$X$揭晓时平均带来的信息量，也就是揭晓以前它有多难猜。各个$p_k$都大于$0$时，取${g(x_k)=\log_2\frac1{p_k}}$。由[数学期望](lesson:math.probability.expectation#thm-function-expectation)里随机变量的函数的:term[期望]{id="math.probability.expectation"}（expectation）那条定理，熵有限时${H(X)=\E\bigl(g(X)\bigr)}$，它是信息量的期望。

为什么这样定义：$2^m$个值等可能时，熵是$m$比特，正是对半分着问要问的次数。它也合乎对难猜的几条直觉，都由下面两条定理证明。取值至多$n$个时，等可能的熵最大，有一个值一定出现时熵是$0$。两件互不相干的事合起来，熵相加。

用自然对数$\ln$代替$\log_2$时，单位叫奈特（nat），1 奈特是${\log_2e\approx1.443}$比特。物理里常用自然对数。熵这个名字借自热学。热学的:term[熵]{id="physics.thermal-physics.entropy"}（entropy）另有定义，两者的联系见[玻尔兹曼熵与统计温度](lesson:physics.thermal-physics.statistical-entropy)，这里不讲。

边界情况：概率为$0$的项按$0$算，正是取极限。${p\to0^+}$时${p\log_2p\to0}$（[洛必达法则](lesson:math.calculus.lhopital)里求过${x\ln x\to0}$）。所以添上一个概率为$0$的取值，熵不变。

只取一个值时，这个值的概率是$1$，熵是$0$：不用问就知道。熵只看概率，不看取值是多少，$X$和$2X+1$的熵一样。

取值有一列时，熵可以是无穷大。设$X$取正整数，把正整数从小到大依次分成第 1 组、第 2 组……。第$m$组有$2^{2^m}$个数，每个的概率都是$2^{-m-2^m}$。于是第$m$组的概率加起来是$2^{-m}$，各组再加起来是$1$。

第$m$组的各项加起来是${2^{-m}(m+2^m)\ge1}$。各项不小于$0$的级数按组相加，和不变（[数学期望](lesson:math.probability.expectation)里讲过），所以这个级数发散。

### 什么时候熵最大

取值至多$n$个时，:term[熵]{id="math.probability.information-entropy"}最大能到多少？直觉是等可能时最难猜。

::anchor{id="thm-max-entropy"}
**定理**　设$X$的取值都在$n$个不同的数$x_1,\dots,x_n$里（${n\ge1}$），${p_k=P(X=x_k)}$，则${0\le H(X)\le\log_2n}$。${H(X)=0}$当且仅当某个${p_k=1}$；${H(X)=\log_2n}$当且仅当${p_1=\cdots=p_n=\frac1n}$。

读法：取值至多$n$个时，$n$个值等可能最难猜，有一个值一定出现时最好猜。

:::proof
**证明**：先证一个不等式：${x>0}$时${\ln x\le x-1}$，等号只在${x=1}$时成立。令${\varphi(t)=t-1-\ln t}$（${t>0}$）。它满足${\varphi(1)=0}$，导数是${\varphi'(t)=1-\frac1t}$。

设${x\ne1}$。由拉格朗日中值定理（mean value theorem，见[微分中值定理](lesson:math.calculus.mean-value-theorem#thm-mean-value)），在$1$和$x$之间（不含两端）有一点$\xi$，使

$$
\varphi(x)=\varphi(x)-\varphi(1)=\Bigl(1-\frac1\xi\Bigr)(x-1)=\frac{(\xi-1)(x-1)}{\xi}.
$$

分子里的$\xi-1$和$x-1$同号，分母$\xi$是正数。所以${\varphi(x)>0}$，这就是${\ln x<x-1}$。

再证上界。记${S=\{k:p_k>0\}}$，它的元素个数$m$不超过$n$。$S$里的$p_k$加起来是$1$，所以

$$
\begin{aligned}
H(X)-\log_2n&=\sum_{k\in S}p_k\log_2\frac1{p_k}-\sum_{k\in S}p_k\log_2n\\
&=\frac1{\ln2}\sum_{k\in S}p_k\ln\frac1{np_k}\\
&\le\frac1{\ln2}\sum_{k\in S}p_k\Bigl(\frac1{np_k}-1\Bigr)\\
&=\frac1{\ln2}\Bigl(\frac mn-1\Bigr)\le0 .
\end{aligned}
$$

第三行用了上面的不等式，取${x=\frac1{np_k}}$。等号要两处同时成立：每个${k\in S}$都有${np_k=1}$，并且${m=n}$。前者是说$S$里的$p_k$都是$\frac1n$。后者是说没有概率为$0$的$x_k$。

两者合起来，就是${p_1=\cdots=p_n=\frac1n}$。反过来，这时代入定义就得${H(X)=\log_2n}$。

最后看下界：${0<p_k\le1}$时，${p_k\log_2\frac1{p_k}\ge0}$，只在${p_k=1}$时等于零。所以${H(X)\ge0}$。等于零要每一项都是零，即每个$p_k$都是$0$或$1$。它们加起来是$1$，所以恰有一个是$1$。
:::

[凹凸性与拐点](lesson:math.calculus.concavity)第 6 题用切线证过同一个不等式${\ln x\le x-1}$。取值个数不限定时，熵没有上界：$2^m$个值等可能时熵是$m$比特，$m$可以任意大。

只取两个值、概率是$p$和$1-p$时，熵记作

$$
h(p)=-p\log_2p-(1-p)\log_2(1-p),
$$

并且${h(0)=h(1)=0}$。由定理，${h(p)\le1}$，等号只在${p=\frac12}$时成立。抛一枚均匀的硬币，揭晓正反正好带来$1$比特。对调两个结果，熵不变，所以${h(p)=h(1-p)}$，图见几何图像。

### 互不相干的两件事

抛一枚均匀的硬币，再掷一颗均匀的骰子，合起来有 12 种等可能的结果。它的:term[熵]{id="math.probability.information-entropy"}是${\log_212=\log_22+\log_26}$，正好是两者的熵之和。

一般地，把$X$、$Y$一起揭晓，结果落在哪一块${\{X=x_j\}\cap\{Y=y_k\}}$里。这些块:term[两两互斥]{id="math.probability.pairwise-exclusive"}（pairwise mutually exclusive），并起来是整个:term[样本空间]{id="math.probability.sample-space"}（sample space）。由:term[可数可加性]{id="math.probability.countable-additivity"}（countable additivity），它们的概率加起来是$1$。各项不小于$0$时怎样排成一列，和都一样，所以这一组概率的熵是定得下来的。

::anchor{id="thm-entropy-additive"}
**定理**　设$X$、$Y$是同一个样本空间上的:term[离散型随机变量]{id="math.probability.discrete-random-variable"}，不同取值分别是$x_1,x_2,\dots$和$y_1,y_2,\dots$，熵都有限。记${p_{jk}=P\bigl(\{X=x_j\}\cap\{Y=y_k\}\bigr)}$，这一组概率的熵记作$H(X,Y)$，它是同时揭晓$X$、$Y$时平均带来的信息量。如果对每一对$j$、$k$，事件${\{X=x_j\}}$与${\{Y=y_k\}}$都:term[相互独立]{id="math.probability.independent-events"}，那么${H(X,Y)=H(X)+H(Y)}$。$n$个也一样：$X_1,\dots,X_n$的熵都有限，对每一组取值$a_1,\dots,a_n$，$n$个事件${\{X_1=a_1\}},\dots,{\{X_n=a_n\}}$都相互独立时，这些事件的交的概率组成的分布，熵是${H(X_1)+\cdots+H(X_n)}$。

读法：互不相干的几件事一起揭晓，带来的信息是各自之和。

:::proof
**证明**：记${p_j=P(X=x_j)}$，${q_k=P(Y=y_k)}$。由独立，${p_{jk}=p_jq_k}$。$p_j$、$q_k$都大于$0$时，

$$
p_{jk}\log_2\frac1{p_{jk}}=p_jq_k\log_2\frac1{p_j}+p_jq_k\log_2\frac1{q_k},
$$

右边两项都不小于$0$。$p_j$、$q_k$有一个是零时，左右两边都按零算。

对所有$j$、$k$相加，各项不小于$0$的级数怎样分组、换次序，和都不变。右边第一项先对$k$加，由${\sum_kq_k=1}$得$p_j\log_2\frac1{p_j}$。再对$j$加，得$H(X)$。第二项同理得$H(Y)$。

$n$个时也一样：每个交的概率是$n$个概率之积，对数把它拆成$n$项之和，再逐项相加。
:::

这样的$X$、$Y$，在[联合分布与边缘分布](lesson:math.probability.joint-distributions)里叫作:term[相互独立的随机变量]{id="math.probability.independent-random-variables"}（independent random variables）。

独立这个条件不能省。取${Y=X}$，只有${j=k}$的块不空，所以${H(X,X)=H(X)}$。${H(X)>0}$时，它比$2H(X)$小。知道了$X$，再揭晓$Y$就不带来新的信息。

### 最少要问几个是非题

一种问法，给每个可能的结果配一串是非回答，问到能确定结果为止。下一问问什么，只看前面的回答来定。所以没有哪个结果的回答串是另一个的开头。不然，回答串长的那个结果出现时，问答到短串的末尾都一样，就停了，分不开它们。

::anchor{id="def-code"}
把「是」写成 1、「否」写成 0，一种问法给每个结果配的回答串叫作它的码字（codeword），这些码字合起来叫作一种编码（code）。

为什么借用这个名字：给每个结果配一串 0、1，正是存数据、发电报时编码的做法。读法：码字的长度就是这个结果要问的次数。边界情况：只有一个可能的结果时不用问，它的码字是空的，长度是$0$。

香农（Claude Shannon）1948 年发表《通信的数学理论》（A Mathematical Theory of Communication），用:term[熵]{id="math.probability.information-entropy"}来量信息。下面是信息论（information theory）的一条基本定理。

::anchor{id="thm-coding-bound"}
**定理**　设一次:term[随机试验]{id="math.probability.random-experiment"}（random experiment）只有有限个可能的结果，它们的概率组成的分布的熵是$H$比特。每次问一个是非题、问到能确定结果为止，任何一种问法平均要问的次数都不小于$H$；并且有一种问法，平均要问的次数小于${H+1}$。这是定理，这里不证。

读法：熵是平均问题数的下限，最好的问法比它多不到一次。

三个值等可能时，熵是${\log_23\approx1.585}$。第一问总要把三个分成一个和两个（白问的不算），所以平均至少要问${\frac53\approx1.667}$次，比熵多。

回到开头。熵约是$5.9993$比特，先问「是 7 吗」的问法平均约问$5.9995$次。由这条定理，再好的问法，平均也省不到千分之一次。

要让平均次数贴近熵，可以把许多次的结果攒在一起问。把试验:term[独立地]{id="math.probability.independent-events"}重复$n$次，由独立时熵相加的那条定理，熵是$nH$。再由平均问题数不小于熵的那条定理，有一种问法平均问不到${nH+1}$次，平均每次不到${H+\frac1n}$次。

## 几何图像

:::anim{component="function-plot"}
range: { x: [0, 1], y: [0, 1.15] }
functions:
  - expr: "-x*log2(x) - (1 - x)*log2(1 - x)"
    label: |
      $h(p)$
:::

横轴是$p$（图上写作 x），蓝线是两种结果的:term[熵]{id="math.probability.information-entropy"}$h(p)$。中间${p=\frac12}$处最高，是$1$比特。曲线左右对称，因为对调两个结果，熵不变。

两端降到$0$：结果几乎确定时，揭晓它平均带来的信息几乎是$0$。这不是说几乎不用问：只揭晓一次、两种结果都可能时，仍要问 1 次。两端也很陡：从确定的情形稍稍挪开一点，熵就涨得很快。

## 例题

### 例 1　8 支球队谁夺冠

一项比赛还剩 8 支球队。设评论员估计各队夺冠的机会依次是$\frac12,\frac14,\frac18,\frac1{16}$，其余四队各是$\frac1{64}$。

比赛结束后，你只能问是非题打听冠军是谁。冠军是哪一队，:term[熵]{id="math.probability.information-entropy"}是多少？怎样问，平均要问的次数正好是这么多？

**为什么想到这么做**：熵照定义算。问法上，让每个问题的两种回答尽量一样可能：概率是$2^{-m}$的队，就在第$m$问被问出来。

**推导**：记冠军的编号为$X$，则

$$
\begin{aligned}
H(X)&=\frac12\times1+\frac14\times2+\frac18\times3+\frac1{16}\times4+4\times\frac1{64}\times6\\
&=\frac12+\frac12+\frac38+\frac14+\frac38=2 .
\end{aligned}
$$

依次问「是第 1 队吗」「是第 2 队吗」「是第 3 队吗」「是第 4 队吗」。四次都答「否」时，剩下四队的机会相等。再问「是第 5、6 队之一吗」，最后问是两队里的哪一队。各队要问的次数如下表，正好等于各自的信息量。

| 冠军 | 机会 | 信息量（比特） | 要问几次 |
| --- | --- | --- | --- |
| 第 1 队 | $\frac12$ | $1$ | $1$ |
| 第 2 队 | $\frac14$ | $2$ | $2$ |
| 第 3 队 | $\frac18$ | $3$ | $3$ |
| 第 4 队 | $\frac1{16}$ | $4$ | $4$ |
| 第 5 到 8 队，每一队 | $\frac1{64}$ | $6$ | $6$ |

所以平均要问的次数也是$2$。由平均问题数不小于熵的那条定理，没有哪种问法平均少于$2$次，这种问法已经最好。

8 支队等可能时，熵是${\log_28=3}$比特。一支大热门把不确定压到了$2$比特，平均省下一次。这里能正好相等，是因为各队的机会都是 2 的负整数次幂。这样每队要问的次数，都能取成它的信息量。

### 例 2　DNA 的四种碱基

DNA 由 A、C、G、T 四种碱基（base）排成长链。设一段基因组里 A、T 各占$0.3$，C、G 各占$0.2$，人类基因组的比例和这相近。

随便取一个位置，它的碱基的:term[熵]{id="math.probability.information-entropy"}是多少比特？每个碱基用两个二进制位（00、01、10、11）存，按熵算，最多能省多少？一个一个碱基地编，省得下来吗？

**为什么想到这么做**：熵照定义算。两个二进制位就是两个是非回答，而平均问题数的下限正是熵。

**推导**：

$$
H=2\times0.3\log_2\frac1{0.3}+2\times0.2\log_2\frac1{0.2}\approx1.042+0.929\approx1.971 .
$$

四种碱基不等可能，所以熵小于$\log_24=2$。按熵算，平均每个碱基最多省约$0.029$位，不到$1.5\%$。

一个一个碱基地问：第一问把四种分成两种和两种时，每种都要问两次。分成一种和三种时，剩下三种还要再问一次或两次。这时最好让一种占$0.3$的碱基先问出来，平均是

$$
0.3\times1+0.3\times2+0.2\times3+0.2\times3=2.1
$$

次，反而更多。所以一次只编一个碱基，最少也要平均 2 位。再设各个位置的碱基:term[独立地]{id="math.probability.independent-events"}按这个比例出现。把许多碱基攒在一起编，平均每个才能压到接近$1.971$位。

实际的压缩办法还利用相邻碱基之间的关联和重复的片段。这些，只按比例算的熵管不到。

## 常见误区

- 「:term[熵]{id="math.probability.information-entropy"}越大，揭晓时得到的信息越少。」不对：熵就是揭晓时平均得到的信息量。熵大是说揭晓以前难猜，揭晓时得到的也就多。例 1 揭晓冠军平均带来$2$比特，8 队等可能时带来$3$比特。
- 「取值差得越远，熵越大。」不对：熵只看概率，不看取值。在$\{0,1\}$里等可能地取值的随机变量，和在$\{0,1000\}$里等可能地取值的，熵都是$1$比特。可两者的:term[期望]{id="math.probability.expectation"}一个是$0.5$，一个是$500$。
- 「最少平均要问的是非题个数，就等于熵。」不对：由平均问题数不小于熵的那条定理，熵只是下限。例 2 一个一个碱基地问，最少平均要问 2 次，熵约是$1.971$。能正好相等，当且仅当概率为正的各个取值，概率都形如$2^{-m}$（$m$是非负整数），这是定理，这里不证。
