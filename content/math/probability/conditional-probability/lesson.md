---
id: math.probability.conditional-probability
title: |
  条件概率与乘法公式
goal: |
  会计算条件概率，并用乘法公式求几个事件同时发生的概率。
prerequisites: [math.probability.probability-axioms]
minutes: 32
summary: |
  $P(B)>0$时${P(A\mid B)}=\frac{P(A\cap B)}{P(B)}$，乘过去就是乘法公式。
status: reviewed
---

## 这一节要回答的问题

五张纸条里有一张写着「中」，五个人依次各抓一张，不放回（without replacement）。第三个人想：要是前两个人里有人抓中，我就没有机会了。可要是他们都没抓中，剩下三张里就有一张「中」，我的机会是$\frac13$，比第一个人的$\frac15$还大。后抓的人到底吃不吃亏？

知道一件事发生了，另一件事的概率（probability）该怎样重新算？一步一步做的试验，又怎样把每一步的概率接起来？

## 讲解

### 条件概率

袋里有两个红球、一个白球，依次摸出两个，不放回。给两个红球编号$a$、$b$，白球记作$c$，先摸出的写在前。:term[样本空间]{id="math.probability.sample-space"}（sample space）由六个:term[样本点]{id="math.probability.sample-point"}（sample point）组成：

$$
(a,b),\ (a,c),\ (b,a),\ (b,c),\ (c,a),\ (c,b).
$$

规定每个样本点的概率都是$\frac16$。记$B$为「第一个是红球」，$A$为「第二个是红球」。它们各含四个样本点，概率都是$\frac46$（见[概率的公理](lesson:math.probability.probability-axioms#thm-finite-sample-space)定理 6）。

知道$B$发生了，就只剩前四个可能，机会照旧相等。其中第二个也是红球的有$(a,b)$、$(b,a)$两个，所以概率变成$\frac24$。它正是${P(A\cap B)=\frac26}$与${P(B)=\frac46}$之比。

::anchor{id="def-conditional-probability"}
设$A$、$B$是事件（event），${P(B)>0}$。比值$\frac{P(A\cap B)}{P(B)}$叫作在$B$发生的条件下$A$的:term[条件概率]{id="math.probability.conditional-probability"}（conditional probability），记作${P(A\mid B)}$，竖线后面写的是条件。

读法：只看$B$发生的那些结果，$A$在里面占多大的比例。

为什么这样定义：知道的只是$B$发生了，它以外的样本点都排除，$A$里算数的只剩${A\cap B}$。留下的各部分之间的比例没有理由改变，总量要从$P(B)$放大成$1$。所以都除以$P(B)$。

从:term[频率]{id="math.probability.relative-frequency"}（relative frequency）看也一样。设做了$n$次试验，$B$发生了$n_B$次，至少有一次。其中$A$也发生的有$n_{A\cap B}$次，它占的比例是两个频率之比：

$$
\frac{n_{A\cap B}}{n_B}=\frac{n_{A\cap B}/n}{n_B/n} .
$$

边界情况：${P(B)=0}$时分母是$0$，${P(A\mid B)}$没有定义。${B=\Omega}$时${P(A\mid\Omega)=P(A)}$，什么也没多知道。

课本把$A$发生的条件下$B$的概率记作${P(B\mid A)}$，定义式里的字母和这里对调。认准竖线后面是条件，就不会错。

条件不必先发生。例如${P(B\mid A)=\frac{2/6}{4/6}=\frac12}$，说的是知道第二个是红球以后，第一个是红球的概率。第二次摸球影响不了第一次，可多知道一件事，概率就要重算。

### 条件概率也是概率

知道第一个是红球时，第二个是红球、是白球的:term[条件概率]{id="math.probability.conditional-probability"}各是$\frac12$，加起来是$1$，像概率一样。

::anchor{id="thm-conditional-axioms"}
**定理**　设$B$是事件，${P(B)>0}$。给每个事件$A$规定实数${P(A\mid B)}$，得到的也是$\Omega$上的概率，即满足:term[概率的公理]{id="math.probability.probability-axioms"}（axioms of probability）：(1) ${P(A\mid B)\ge0}$；(2) ${P(\Omega\mid B)=1}$；(3) 一列事件$A_1,A_2,\dots$:term[两两互斥]{id="math.probability.pairwise-exclusive"}（pairwise mutually exclusive）时，${P\bigl(\bigcup_{n=1}^{\infty}A_n\bigm|B\bigr)=\sum_{n=1}^{\infty}P(A_n\mid B)}$。

:::proof
**证明**：(1) 分子不小于$0$。(2) ${\Omega\cap B=B}$，分子、分母相同。

(3) 先看左边的分子。:term[样本点]{id="math.probability.sample-point"}属于$\bigl(\bigcup_{n=1}^{\infty}A_n\bigr)\cap B$，就是属于$B$并且属于某个$A_n$。这也就是属于某个${A_n\cap B}$，所以

$$
\Bigl(\bigcup_{n=1}^{\infty}A_n\Bigr)\cap B=\bigcup_{n=1}^{\infty}(A_n\cap B).
$$

这是[分配律](lesson:math.logic-sets.set-operations#thm-distributive-sets)（distributive law）推广到一列集合，和[集族的并与交](lesson:math.logic-sets.indexed-families)第 5 题（1）一样。

各个${A_n\cap B}$含于$A_n$，也两两互斥。由:term[可数可加性]{id="math.probability.countable-additivity"}（countable additivity），上式左边的概率等于$\sum_{n=1}^{\infty}P(A_n\cap B)$。两边除以$P(B)$就是 (3)。
:::

读法：条件取定以后，条件概率就和普通的概率一样用。

为什么有用：由公理推出的公式，换成同一个条件$B$下的条件概率都成立。例如

$$
\begin{aligned}
P(A^{\mathrm c}\mid B)&=1-P(A\mid B),\\
P(A\cup C\mid B)&=P(A\mid B)+P(C\mid B)-P(A\cap C\mid B).
\end{aligned}
$$

### 乘法公式

摸球的例子里，${\frac46\times\frac12=\frac26}$。第一个是红球的概率，乘上这时第二个也是红球的:term[条件概率]{id="math.probability.conditional-probability"}，正是两个都是红球的概率。

::anchor{id="thm-multiplication-rule"}
**定理（:term[乘法公式]{id="math.probability.multiplication-rule"}，multiplication rule）**　设$A$、$B$是事件，${P(B)>0}$，则${P(A\cap B)=P(B)\,P(A\mid B)}$。一般地，$n$个事件$A_1,A_2,\dots,A_n$（$n\ge2$）满足${P(A_1\cap\cdots\cap A_{n-1})>0}$时，${P(A_1\cap\cdots\cap A_n)}$等于$P(A_1)$依次乘上${P(A_2\mid A_1)}$、${P(A_3\mid A_1\cap A_2)}$、……、${P(A_n\mid A_1\cap\cdots\cap A_{n-1})}$。

读法：几件事都发生的机会，一件一件地乘出来。乘到哪一件，就按前面几件都已经发生来算它的机会。

:::proof
**证明**：前一半就是把定义里的分母乘过去。

再看一般的情形，记${D_k=A_1\cap A_2\cap\cdots\cap A_k}$。${k<n}$时${D_{n-1}\subseteq D_k}$，由:term[概率的单调性]{id="math.probability.monotonicity-of-probability"}（monotonicity of probability），${P(D_k)>0}$。所以各个条件概率都有定义。

因为${D_k=D_{k-1}\cap A_k}$，由两个事件的公式，

$$
P(D_k)=P(D_{k-1})\,P(A_k\mid D_{k-1}).
$$

从${k=n}$起反复用它，把$P(D_n)$一直拆到只剩${P(D_1)=P(A_1)}$。
:::

为什么有用：一步一步做的试验，知道了前几步，下一步的条件概率往往一眼看得出。连乘起来，就是整串结果的概率。

热学讲:term[平均自由程]{id="physics.thermal-physics.mean-free-path"}（mean free path）的[那一节](lesson:physics.thermal-physics.mean-free-path)第 6 题，把路程分成$k$段，每段剩下的比例都以前面没撞为条件。$k$段连乘，用的就是它。

边界情况：${P(B)=0}$时右边没有定义，可${A\cap B\subseteq B}$，左边只能是$0$。${P(A)>0}$时也有${P(A\cap B)=P(A)\,P(B\mid A)}$，看哪个条件概率好求。

::anchor{id="def-tree-diagram"}
一步一步的试验可以画成树形图（tree diagram）：每一步的几种可能画成从同一点分出的叉，叉上写走到这一点时的条件概率，第一步的写概率。走到某一点的概率是$0$时，后面不再画。

读法：每一条从头走到尾的路，就是试验的一种完整的经过。这样用它：

- 同一点分出的几种可能:term[两两互斥]{id="math.probability.pairwise-exclusive"}，合起来是全部可能，所以叉上的数加起来是$1$。
- 一条路的概率，是路上各数的乘积。
- 不同的路:term[互斥]{id="math.probability.mutually-exclusive"}（mutually exclusive）。一个事件由几条路并成时，由:term[有限可加性]{id="math.probability.finite-additivity"}（finite additivity），把它们的概率相加。

线性代数[矩阵与矩阵乘法](lesson:math.linear-algebra.matrices)第 8 题的${0.17=0.08+0.09}$，就是两条路各自连乘、再相加。

## 几何图像

![左图是一个正方形，一条竖线把它分成左右两条，上方分别标着 B 和 B 的对立事件，下方标着两条的宽 P(B) 和 P(B 的对立事件)；左边一条的下部涂强调色，标着 A 与 B 的交，左侧标着它的高 P(A|B)；右边一条的下部涂浅色，标着 A 与 B 的对立事件的交，右侧标着它的高 P(A|B 的对立事件)；两条的上部是 A 的对立事件分别与 B、与 B 的对立事件的交。右图是两层的树形图：从一点先分成 B 和 B 的对立事件，叉上写着 P(B) 和 P(B 的对立事件)，再各分成 A 和 A 的对立事件，叉上写着四个条件概率，末端写着四个交，从起点经 B 到 A 与 B 的交的一条路用强调色](area-tree.svg)

左图的正方形面积是$1$，表示$\Omega$。竖线把它分成宽为$P(B)$和$P(B^{\mathrm c})$的两条，事件$A$在两条里各占下面一块。左边涂色的一块是${A\cap B}$，面积是宽乘高，正是:term[乘法公式]{id="math.probability.multiplication-rule"}：

$$
P(A\cap B)=P(B)\,P(A\mid B).
$$

知道$B$发生，就是只看左边这一条。:term[条件概率]{id="math.probability.conditional-probability"}${P(A\mid B)}$，是涂色部分在这一条里占的比例。

右图把同样的数写在树形图的叉上，四条路对着左图的四块。最上面一条就是${A\cap B}$。

## 例题

### 例 1　抓阄

五张纸条里有一张写着「中」，五个人依次各抓一张，不放回。求第三个人抓中的概率。

**为什么想到这么做**：第三个人抓中，要前两个人都没抓中，是三步接起来的。知道前面没抓中，下一步的:term[条件概率]{id="math.probability.conditional-probability"}数一数剩下的纸条就知道。

**推导**：记$A_k$为「第$k$个人抓中」。只有一张「中」，所以${A_3=A_1^{\mathrm c}\cap A_2^{\mathrm c}\cap A_3}$。三步的概率是：

- 第一个人没抓中：${P(A_1^{\mathrm c})=\frac45}$。
- 这时剩四张，里面有一张「中」，第二个人也没抓中：${P(A_2^{\mathrm c}\mid A_1^{\mathrm c})=\frac34}$。
- 前两个人都没抓中，剩三张，第三个人抓中：${P(A_3\mid A_1^{\mathrm c}\cap A_2^{\mathrm c})=\frac13}$。

由:term[乘法公式]{id="math.probability.multiplication-rule"}，

$$
P(A_3)=\frac45\times\frac34\times\frac13=\frac15 .
$$

这就回答了开头的问题：后抓的人不吃亏，第三个人的机会和第一个人一样大。别的位置也这样一路乘下去，得到的都是$\frac15$。

$\frac13$也没有错，它是看见前两个人都没抓中以后的机会。要是看见有人抓中了，机会就成了$0$。还没有人抓的时候，两种情形都可能出现，合起来是$\frac15$。

### 例 2　颜色不同的两个球

袋里有 3 个红球、2 个白球，依次摸出两个，不放回。(1) 求两个球颜色不同的概率。(2) 已知两个球颜色不同，求第一个是红球的概率。

**为什么想到这么做**：(1) 颜色不同有「先红后白」「先白后红」两条路，各用:term[乘法公式]{id="math.probability.multiplication-rule"}，再相加。(2) 是:term[条件概率]{id="math.probability.conditional-probability"}，按定义除。

**推导**：记$A$为「第一个是红球」，$C$为「颜色不同」。

(1) 先红后白的概率是${\frac35\times\frac24=\frac3{10}}$，先白后红的是${\frac25\times\frac34=\frac3{10}}$。两者:term[互斥]{id="math.probability.mutually-exclusive"}，所以${P(C)=\frac35}$。

(2) ${A\cap C}$就是先红后白，所以

$$
P(A\mid C)=\frac{3/10}{6/10}=\frac12 .
$$

它比${P(A)=\frac35}$小。知道颜色不同，就排除了同色的情形。

两个都红的概率是$\frac3{10}$，第一个是红球的情形去掉了一半。两个都白的概率是$\frac1{10}$，第一个是白球的情形只去掉四分之一。前者去掉的比例大，机会就变小了。

## 常见误区

- 「${P(A\mid B)}$就是$A$、$B$都发生的概率。」不对：都发生的概率，看的是${A\cap B}$在整个$\Omega$里占多少。:term[条件概率]{id="math.probability.conditional-probability"}看的是它在$B$里占多少。摸球的例子里，前者是$\frac26$，后者是$\frac24$。
- 「${P(A\mid B)}$和${P(B\mid A)}$是一回事。」不对：分子都是${P(A\cap B)}$，分母一个是$P(B)$，一个是$P(A)$。摸球的例子里两个碰巧相等，因为${P(A)=P(B)}$。记$D$为「两个都是红球」，则${P(D\mid B)=\frac12}$，${P(B\mid D)=1}$。
- 「${P(A\mid B)+P(A\mid B^{\mathrm c})=1}$。」不一定：摸球的例子里，第一个是白球时剩下的两个都是红球，${P(A\mid B^{\mathrm c})=1}$。它加上${P(A\mid B)=\frac12}$，得$\frac32$。一定等于$1$的是${P(A\mid B)+P(A^{\mathrm c}\mid B)}$。
- 「两个事件都发生的概率，是两个概率相乘。」不一定：要乘的是条件概率。摸球的例子里${P(A\cap B)=\frac26}$，${P(A)P(B)=\frac49}$。${P(B)>0}$时，要${P(A\mid B)=P(A)}$才能直接相乘，这种情形见[事件的独立性](lesson:math.probability.independence)。
