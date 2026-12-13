---
id: math.probability.bayes
title: |
  全概率公式与贝叶斯公式
goal: |
  会用全概率公式分情况求概率，并用贝叶斯公式由结果反推各个原因的概率。
prerequisites: [math.probability.conditional-probability]
minutes: 29
summary: |
  $\Omega$分成概率为正的互斥几块：${P(B)}=\sum_iP(A_i)P(B\mid A_i)$；$P(B)>0$时，${P(A_i\mid B)}$是第$i$项占的比例。
status: reviewed
---

## 这一节要回答的问题

一种病，每$1000$人里有$1$人得。有病的人去检测，$99\%$会报阳性。没病的人去检测，也有$1\%$会误报成阳性。

你查出了阳性，真得病的机会有多大？很多人会说$99\%$。真正的答案连一成都不到。差在哪里，又该怎样算？

## 讲解

### 全概率公式

先算一个简单些的数：任找一人去检测，报阳性的概率（probability）是多少？记事件（event）$A$为「这人有病」，$B$为「报阳性」。没病就是$A$的:term[对立事件]{id="math.probability.complementary-event"}（complementary event）$A^{\mathrm c}$。阳性的人分成两部分：有病而阳性的，没病而误报的。

由:term[乘法公式]{id="math.probability.multiplication-rule"}（multiplication rule），两部分的概率分别是

$$
\begin{aligned}
P(A\cap B)&=P(A)\,P(B\mid A)=0.001\times0.99=0.00099,\\
P(A^{\mathrm c}\cap B)&=P(A^{\mathrm c})\,P(B\mid A^{\mathrm c})=0.999\times0.01=0.00999.
\end{aligned}
$$

两部分:term[互斥]{id="math.probability.mutually-exclusive"}（mutually exclusive），由:term[有限可加性]{id="math.probability.finite-additivity"}（finite additivity），$P(B)$是两者之和$0.01098$。也就是说，去检测的人里约有$1.1\%$报阳性。误报的人，约是真有病而阳性的人的$10$倍。

把「有病」「没病」换成任意几种情况，就是下面的定理。

::anchor{id="thm-total-probability"}
**定理（:term[全概率公式]{id="math.probability.law-of-total-probability"}，law of total probability）**　设事件$A_1,A_2,\dots,A_n$:term[两两互斥]{id="math.probability.pairwise-exclusive"}（pairwise mutually exclusive），并起来是$\Omega$，概率都大于$0$。则对任何事件$B$，${P(B)}=\sum_{i=1}^nP(A_i)\,{P(B\mid A_i)}$。

读法：把$\Omega$按情况切成几块，$B$在每一块里占一个比例，即${P(B\mid A_i)}$。把这些比例按块的大小$P(A_i)$加权平均，就是$P(B)$。

:::proof
**证明**：$B$由${B\cap A_1,\dots,B\cap A_n}$并成，它们两两互斥。由有限可加性，$P(B)$是它们的概率之和。再对每一项用乘法公式。
:::

为什么有用：$P(B)$直接求，常常无从下手。按原因分了情况，每种情况下$B$的:term[条件概率]{id="math.probability.conditional-probability"}（conditional probability）却往往是知道的。[条件概率与乘法公式](lesson:math.probability.conditional-probability#def-tree-diagram)讲画图时说过：一条路上的数连乘，不同的路相加。全概率公式就是把这句话写成了式子。

边界情况：「并起来是$\Omega$」不能少。只算有病的人，会得出$P(B)=0.00099$，不到真值的十分之一。漏掉的那一块人最多，阳性的人有九成出在那里。

各块的概率要大于$0$，是为了让${P(B\mid A_i)}$有定义。概率是$0$的块，并进别的哪一块就行。换成一列这样的事件，公式照样成立。证明里把有限可加性换成:term[可数可加性]{id="math.probability.countable-additivity"}（countable additivity）就行。

这样的一组事件，就是$\Omega$的一个:term[划分]{id="math.logic-sets.partition"}（partition），各个$A_i$是它的块。

### 贝叶斯公式

回到开头的问题：查出阳性，有病的概率是${P(A\mid B)}$。按:term[条件概率]{id="math.probability.conditional-probability"}的定义，

$$
P(A\mid B)=\frac{P(A\cap B)}{P(B)}=\frac{0.00099}{0.01098}\approx0.090.
$$

查出阳性，真得病的机会只有约$9\%$。

换成人数看：十万人里约有$100$人有病，其中$99$人报阳性。没病的$99900$人里，约有$999$人误报。报阳性的$1098$人里，真有病的只有$99$人。

直觉错在把两个条件概率当成了一个。$99\%$是有病时报阳性的概率${P(B\mid A)}$，问的却是${P(A\mid B)}$。$1\%$的误报率看着不起眼，可没病的人是有病的人的$999$倍。

::anchor{id="thm-bayes"}
**定理（:term[贝叶斯公式]{id="math.probability.bayes-formula"}，Bayes' formula）**　设事件$A_1,A_2,\dots,A_n$:term[两两互斥]{id="math.probability.pairwise-exclusive"}，并起来是$\Omega$，概率都大于$0$；事件$B$满足$P(B)>0$。则对每个$k=1,2,\dots,n$，${P(A_k\mid B)}=\frac{P(A_k)\,P(B\mid A_k)}{\sum_{i=1}^nP(A_i)\,P(B\mid A_i)}$。

读法：$B$可能经由各种原因发生。经由$A_k$的那一份占多大比例，得知$B$发生以后，$A_k$的概率就是多少。

:::proof
**证明**：按定义，${P(A_k\mid B)}$是${P(A_k\cap B)}$除以$P(B)$。分子用:term[乘法公式]{id="math.probability.multiplication-rule"}，分母用:term[全概率公式]{id="math.probability.law-of-total-probability"}。
:::

这个公式以英国牧师托马斯·贝叶斯（Thomas Bayes）的名字命名。他写了一篇文章，想回答：一件事发生了几次、没发生几次，它本身的概率大概是多少？他去世以后，朋友理查德·普莱斯（Richard Price）在 1763 年替他发表了这篇文章。法国的拉普拉斯（Pierre-Simon Laplace）在 1774 年也独立提出了由结果推原因的方法。

::anchor{id="def-prior-posterior"}
设$A$、$B$是事件，$P(B)>0$。得知$B$发生以前，$A$的概率$P(A)$叫作先验概率（prior probability）。得知$B$发生以后，$A$的条件概率${P(A\mid B)}$叫作后验概率（posterior probability）。

为什么起名：同一个$A$，得知$B$前后各有一个概率，起了名才分得清。贝叶斯公式就是由先验算后验的规则。检测的例子里，先验是$0.001$，后验约是$0.090$。一次阳性以后，有病的可能变为原来的约$90$倍，可仍是小概率。

边界情况：先验是$0$时，后验也是$0$。这是因为$A\cap B\subseteq A$，由:term[概率的单调性]{id="math.probability.monotonicity-of-probability"}（monotonicity of probability），${P(A\cap B)}$也是$0$。事先认定绝不可能的事，多少证据也翻不过来。

## 几何图像

![左图是一个正方形，表示样本空间，两条竖线把它分成三条，上方依次标着 A1、A2、A3，第一条下方标着它的宽 P(A1)。每条下部涂色，分别写着 A1 与 B 的交、A2 与 B 的交、A3 与 B 的交，第一块的左侧标着它的高 P(B|A1)；中间那条的涂色部分最高，用强调色。中间一个向右的箭头，上面写着只看 B。右图是一个长条，分成三段，长度和左图三块涂色部分的面积成正比，下面依次写着三个交，中间一段用强调色，上方标着 P(A2|B)，整条下方写着整条是 B](bayes-area.svg)

左图的正方形面积是$1$，表示$\Omega$。竖线把它分成三条，宽分别是$P(A_1)$、$P(A_2)$、$P(A_3)$。每条下面涂色的一块是$A_i\cap B$，高是${P(B\mid A_i)}$。涂色部分的总面积就是$P(B)$，这正是:term[全概率公式]{id="math.probability.law-of-total-probability"}。

右图只看$B$：把三块涂色部分按面积排成一条。强调色的一段占整条的比例，就是${P(A_2\mid B)}$，这正是:term[贝叶斯公式]{id="math.probability.bayes-formula"}。$A_2$那一条不是最宽的，涂色的一块却最大。所以得知$B$发生以后，$A_2$最可能。

## 例题

### 例 1　垃圾邮件

2002 年，程序员保罗·格雷厄姆（Paul Graham）写了一篇文章《A Plan for Spam》。文中按:term[贝叶斯公式]{id="math.probability.bayes-formula"}的思路，算每封邮件是垃圾邮件的概率，再把它们挑出来。下面是只看一个词的简化版本。

设收到的邮件里，$60\%$是垃圾邮件。垃圾邮件里有$20\%$含「免费」二字，正常邮件里只有$1\%$含。一封新邮件含「免费」，它是垃圾邮件的概率是多少？

**为什么想到这么做**：看到的是结果「含『免费』」，要反推原因「是不是垃圾邮件」。由结果推原因，正用得上贝叶斯公式。原因只有两种，$n=2$。

**推导**：记$A$为「是垃圾邮件」，$B$为「含『免费』」，则$P(A)=0.6$。由贝叶斯公式，

$$
P(A\mid B)=\frac{0.6\times0.2}{0.6\times0.2+0.4\times0.01}=\frac{0.12}{0.124}\approx0.968.
$$

含「免费」的邮件，约有$97\%$是垃圾邮件。这里的证据其实不如检测的例子强。垃圾邮件含「免费」的概率是正常邮件的$20$倍，检测的例子里是$99$倍。后验高得多，是因为先验高：垃圾邮件本来就占六成。

### 例 2　航班延误

天气预报常常给出概率。设一班飞机的出发地明天晴、多云、下雨的概率分别是$0.7$、$0.2$、$0.1$。三种天气下，这班飞机延误的概率分别是$0.1$、$0.2$、$0.5$。

(1) 求这班飞机延误的概率。

(2) 你在另一座城市接机，看不到出发地的天气，只收到了延误的通知。三种天气的后验概率各是多少？哪种最大？

**为什么想到这么做**：(1) 延误的概率随天气变，就按天气分情况，用:term[全概率公式]{id="math.probability.law-of-total-probability"}。(2) 由看得到的结果「延误」，反推看不到的原因「天气」，用:term[贝叶斯公式]{id="math.probability.bayes-formula"}。三个后验概率的分母，都是 (1) 的答案。

**推导**：记$A_1,A_2,A_3$为明天晴、多云、下雨，$B$为「延误」。三种天气:term[两两互斥]{id="math.probability.pairwise-exclusive"}，必有一种出现。(1) 由全概率公式，

$$
P(B)=0.7\times0.1+0.2\times0.2+0.1\times0.5=0.07+0.04+0.05=0.16.
$$

明天这班飞机误点的机会是$16\%$。

(2) 由贝叶斯公式，三项各除以$0.16$：

$$
\begin{aligned}
P(A_1\mid B)&=\frac{0.07}{0.16}=0.4375,\\
P(A_2\mid B)&=\frac{0.04}{0.16}=0.25,\\
P(A_3\mid B)&=\frac{0.05}{0.16}=0.3125.
\end{aligned}
$$

晴天的后验概率最大，下雨只排第二。下雨最容易误点，可晴天常见得多。误点的航班里，晴天占的份额反而最大。

## 常见误区

- 「$P(B)$是各个${P(B\mid A_i)}$的平均数。」不对，要按$P(A_i)$加权。例 2 里三个:term[条件概率]{id="math.probability.conditional-probability"}的平均数约是$0.27$，真值是$0.16$。
- 「后验概率最大的原因，就是最容易引起$B$的原因。」不对：例 2 里下雨最容易引起延误，延误时最可能的却是晴天。比后验概率，比的是先验概率和${P(B\mid A_k)}$的乘积。
- 「几种原因能同时出现，也照样可以套:term[全概率公式]{id="math.probability.law-of-total-probability"}。」不对：重叠的部分会算两次。取$A_1=A_2=\Omega$，算出的「$P(B)$」是真值的$2$倍。
