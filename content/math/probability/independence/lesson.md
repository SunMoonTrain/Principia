---
id: math.probability.independence
title: |
  事件的独立性
goal: |
  会判断事件是否独立，并区分两两独立和相互独立。
prerequisites: [math.probability.conditional-probability, math.probability.classical-probability]
minutes: 36
summary: |
  ${P(A\cap B)}=P(A)P(B)$叫作$A$、$B$独立；三个以上要任取几个都如此，只看两两不够。
status: reviewed
---

## 这一节要回答的问题

掷一红一蓝两颗骰子。已经知道红骰子是 3 点，点数之和是 7 的机会变了吗？点数之和是 8 的机会呢？

和是多少，总要看红骰子，两个机会好像都该变。其实只变了一个。变的是哪一个，另一个为什么不变？

两件事「没有关系」，怎样写成一个好用的等式？三件事两两之间都没有关系，合在一起就没有关系吗？

## 讲解

### 两个事件

掷一红一蓝两颗均匀的骰子，红骰子的点数写在前。36 个:term[样本点]{id="math.probability.sample-point"}（sample point）等可能（equally likely）。记$A$为「红骰子是偶数点」，$B$为「蓝骰子至少 5 点」。它们的概率（probability）是${P(A)=\frac12}$，${P(B)=\frac13}$。

${A\cap B}$含${3\times2=6}$个样本点，概率是$\frac16$。于是:term[条件概率]{id="math.probability.conditional-probability"}（conditional probability）是

$$
P(A\mid B)=\frac{1/6}{1/3}=\frac12 ,
$$

正好等于$P(A)$。知道$B$发生了，$A$的机会不变。

::anchor{id="def-independent"}
设$A$、$B$是事件（event）。如果${P(A\cap B)=P(A)P(B)}$，就说$A$与$B$:term[相互独立]{id="math.probability.independent-events"}（independent），简称独立。

读法：两件事都发生的机会，正好是各自的机会相乘。

为什么这样定义：${P(B)>0}$时，由:term[乘法公式]{id="math.probability.multiplication-rule"}（multiplication rule），${P(A\cap B)=P(B)\,P(A\mid B)}$。这时定义里的等式就是${P(A\mid B)=P(A)}$，即知道$B$发生，不改变$A$的概率。同样，${P(A)>0}$时，它就是${P(B\mid A)=P(B)}$。

不直接拿${P(A\mid B)=P(A)}$当定义，有两个理由。它要求${P(B)>0}$，而且$A$、$B$的地位不对称。写成乘积，概率是$0$的事件也能谈，$A$、$B$也对称了。

边界情况：$\Omega$、$\varnothing$和任何事件都独立。例如${P(A\cap\Omega)=P(A)}$，正是${P(A)P(\Omega)}$。

独立和:term[互斥]{id="math.probability.mutually-exclusive"}（mutually exclusive）不是一回事。设$A$、$B$互斥，概率都大于$0$。这时${P(A\cap B)=0}$，而${P(A)P(B)>0}$，两者一定不独立。知道一个发生了，另一个的条件概率就成了$0$。

线性代数的:term[线性无关]{id="math.linear-algebra.linearly-independent"}（linearly independent）英文里也有 independent，同样是另一回事。

::anchor{id="thm-independent-complement"}
**定理**　设事件$A$与$B$独立，则把其中一个或两个换成:term[对立事件]{id="math.probability.complementary-event"}（complementary event），仍然独立：$A$与$B^{\mathrm c}$、$A^{\mathrm c}$与$B$、$A^{\mathrm c}$与$B^{\mathrm c}$都独立。

:::proof
**证明**：$A$由互斥的${A\cap B}$和${A\cap B^{\mathrm c}}$并成。由:term[有限可加性]{id="math.probability.finite-additivity"}（finite additivity），${P(A\cap B^{\mathrm c})=P(A)-P(A\cap B)}$。再用独立和[概率的公理](lesson:math.probability.probability-axioms#thm-complement)定理 3，

$$
\begin{aligned}
P(A\cap B^{\mathrm c})&=P(A)-P(A)P(B)\\
&=P(A)\bigl(1-P(B)\bigr)=P(A)P(B^{\mathrm c}),
\end{aligned}
$$

即$A$与$B^{\mathrm c}$独立。这说明：两个事件独立时，把后一个换成对立事件，仍然独立。

对调两个事件的角色，得$A^{\mathrm c}$与$B$独立。对这一对再用一次刚证的结论，就得到$A^{\mathrm c}$与$B^{\mathrm c}$独立。
:::

读法：$A$和「$B$发生」没有关系，就和「$B$不发生」也没有关系。

独立常常不是算出来的，而是建模型时认定的。两颗骰子互不影响，就认定只和红骰子有关的事件，与只和蓝骰子有关的事件独立。偏微分方程[卷积与卷积定理](lesson:math.pde.convolution)第 8 题第 3 级提示用的就是这句话。

规定 36 个样本点等可能，已经含着这个认定。「红骰子是$i$点」「蓝骰子是$j$点」的概率都是$\frac16$。两者相乘得$\frac1{36}$，正是规定给$\{(i,j)\}$的概率。

认定得对不对，要讲道理，也要拿:term[频率]{id="math.probability.relative-frequency"}（relative frequency）去检验。

### $n$个事件

抛两枚均匀的硬币，正面记$1$，反面记$0$，第一枚的写在前。四个:term[样本点]{id="math.probability.sample-point"}$(1,1),(1,0),(0,1),(0,0)$等可能。看三个事件：

- $A$：第一枚是正面。
- $B$：第二枚是正面。
- $C$：两枚相同。

它们的概率都是$\frac12$。任意两个的交都恰好是$\{(1,1)\}$，概率是$\frac14$，所以任意两个都:term[独立]{id="math.probability.independent-events"}。

可是三个的交也是$\{(1,1)\}$，概率是$\frac14$，不是$\frac18$。知道$A$、$B$都发生了，$C$就一定发生。两两之间没有关系，三个合在一起却有关系。

::anchor{id="def-mutually-independent"}
设$A_1,A_2,\dots,A_n$是$n$个事件（$n\ge2$）。如果从中任意取出若干个（至少两个），它们的交的概率都等于它们各自的概率之积，就说这$n$个事件相互独立（mutually independent）。

读法：不管挑出哪几个，都发生的机会总是各自的机会相乘。

为什么要任意取：只要求两个两个地成立，管不住三个一起，上面的硬币就是例子。那么只要求全部$n$个的交呢？见第 6 题。

边界情况：${n=2}$时，这就是两个事件的定义。

::anchor{id="def-pairwise-independent"}
设$A_1,A_2,\dots,A_n$是$n$个事件（$n\ge2$）。如果其中任意两个都独立，就说它们:term[两两独立]{id="math.probability.pairwise-independent"}（pairwise independent）。

读法：随便挑出两个，彼此都没有关系。三个以上合起来怎样，它不管。

为什么单独起名：相互独立的一定两两独立，反过来却不一定。说清是哪一种，才不会用错。

边界情况：${n=2}$时两者是一回事。硬币的$A$、$B$、$C$两两独立，却不相互独立。

::anchor{id="thm-mutual-complement"}
**定理**　设事件$A_1,A_2,\dots,A_n$相互独立，把其中任意几个换成各自的:term[对立事件]{id="math.probability.complementary-event"}，得到的$n$个事件仍相互独立。

:::proof
**证明**：一次换一个，反复换就行。先把$A_1$换成$A_1^{\mathrm c}$，再从新的$n$个事件里任意取出至少两个。

没有取到$A_1^{\mathrm c}$时，取出的都是原来的事件，等式照旧成立。

取到了$A_1^{\mathrm c}$时，把同时取出的其余几个的交记作$D$。由相互独立，$P(D)$是这几个的概率之积，${P(A_1\cap D)}$还要多乘一个$P(A_1)$。所以${P(A_1\cap D)=P(A_1)P(D)}$，即$A_1$与$D$独立。

由[两个事件的那条定理](lesson:math.probability.independence#thm-independent-complement)，$A_1^{\mathrm c}$与$D$也独立：

$$
P(A_1^{\mathrm c}\cap D)=P(A_1^{\mathrm c})P(D) .
$$

右边仍是取出的各个事件的概率之积。换别的事件也一样。
:::

读法：几件事合起来都没有关系，把其中一些改说成「不发生」，照样没有关系。

### 独立地重复

一颗均匀的骰子掷了又掷，前面掷出几点，不影响后面掷出几点。

::anchor{id="def-independent-repetition"}
把一个:term[随机试验]{id="math.probability.random-experiment"}（random experiment）独立地重复做$n$次（independent trials），指的是：单看每一次，结果的概率都和只做一次时一样；并且任取一个只和第$1$次的结果有关的事件、一个只和第$2$次的结果有关的事件、……、一个只和第$n$次的结果有关的事件，这$n$个事件总:term[相互独立]{id="math.probability.independent-events"}。

读法：每一次都像头一次那样重新来过，各次的结果合起来也互不相干。

为什么这样定义：「互不影响」落到式子上，就是各次的事件概率相乘。例如记$A_k$为「第$k$次掷出 6 点」。那么$A_1,A_2,\dots,A_n$相互独立，概率都是$\frac16$。

边界情况：袋里有几个不同的球，一个一个地摸。每次都放回（with replacement），是独立地重复。不放回（without replacement）就不是：前面摸走了什么，会改变后面的:term[条件概率]{id="math.probability.conditional-probability"}。

求「至少一次」，换成「一次也没有」最省事。掷$n$次，一次也没掷出 6 点，就是

$$
A_1^{\mathrm c}\cap A_2^{\mathrm c}\cap\cdots\cap A_n^{\mathrm c} .
$$

由$n$个事件换成:term[对立事件]{id="math.probability.complementary-event"}的那条定理，它的概率是$\bigl(\frac56\bigr)^n$。所以至少掷出一次 6 点的概率是${1-\bigl(\frac56\bigr)^n}$。掷六次时，它约是$0.665$，比六个$\frac16$相加得到的$1$小得多。

一般地，独立地重复$n$次、每次发生的概率都是$p$时，至少发生一次的概率是${1-(1-p)^n}$。${0<p<1}$时，$n$越大，它越接近$1$。每次的机会再小，重复得够多，也几乎总会碰上一次。

## 几何图像

![两个一样大的正方形并排，各表示样本空间，一条竖线把每个正方形分成左边的 B 和右边的 B 的对立事件，左图下方标着左边一条的宽 P(B)。左图里涂色的 A 在两条中一样高，顶边是一条贯穿的横线，左侧标着它的高 P(A)，左下角强调色的一块写着 A 与 B 的交，下面写着独立。右图里涂色的 A 在左边一条高、在右边一条低，一条横的虚线右端标着 P(A)，强调色的 A 与 B 的交高出虚线，下面写着不独立](area-independent.svg)

两个正方形的面积都是$1$，表示$\Omega$。竖线左边宽为$P(B)$的一条是$B$。涂色的部分是$A$，其中强调色的一块是${A\cap B}$。

左图里，$A$在$B$里占的比例和在$B^{\mathrm c}$里占的一样。所以涂色部分的顶边是一条贯穿的横线，高度就是$P(A)$。${A\cap B}$是宽$P(B)$、高$P(A)$的长方形。$A$与$B$:term[独立]{id="math.probability.independent-events"}，就是说这一块的面积等于宽乘高。

右图里，$A$在$B$里占的比例大。虚线的高度是$P(A)$，虚线以下的面积和$A$的一样大。${A\cap B}$高出虚线一截，所以${P(A\cap B)>P(A)P(B)}$。知道$B$发生，$A$的概率变大了，两者不独立。

## 例题

### 例 1　和与红骰子

掷一红一蓝两颗均匀的骰子。记$C$为「红骰子是 3 点」，$A$为「点数之和是 7」，$B$为「点数之和是 8」。$A$与$C$:term[独立]{id="math.probability.independent-events"}吗？$B$与$C$呢？

**为什么想到这么做**：点数之和要看红骰子，两对看上去都有关系。独立不独立，不能凭感觉。照定义算出交的概率，和概率之积比一比就知道。

**推导**：先看$A$与$C$。${P(C)=\frac16}$。和是 7 的有六个:term[样本点]{id="math.probability.sample-point"}，所以${P(A)=\frac16}$。两者的交只有$(3,4)$一个样本点：

$$
P(A\cap C)=\frac1{36}=\frac16\times\frac16=P(A)P(C) .
$$

所以$A$与$C$独立。

再看$B$与$C$。和是 8 的有五个样本点：

$$
(2,6),\ (3,5),\ (4,4),\ (5,3),\ (6,2) ,
$$

所以${P(B)=\frac5{36}}$。两者的交只有$(3,5)$，概率也是$\frac1{36}$，即$\frac6{216}$。可是${P(B)P(C)=\frac5{216}}$，两者不相等。所以$B$与$C$不独立。

开头的问题有了答案。知道红骰子是 3 点，和是 7 的机会还是$\frac16$，没有变。和是 8 的机会从$\frac5{36}$变成$\frac16$，大了一点。

差别在哪里？不管红骰子是几点，总恰有一个蓝骰子的点数使和是 7。所以知道红骰子是几点，帮不上忙。

和要是 8，红骰子就不能是 1 点。知道它是 3 点，排除了 1 点，机会就变大了。

可见独立不独立，只看乘积的等式，不看谁影响谁。$A$、$C$都要看红骰子，照样独立。

## 常见误区

- 「:term[互斥]{id="math.probability.mutually-exclusive"}就是:term[独立]{id="math.probability.independent-events"}。」不对：概率都大于$0$的两个互斥事件一定不独立。一个发生了，另一个就不会发生，关系大得很。
- 「三个事件:term[两两独立]{id="math.probability.pairwise-independent"}，就相互独立。」不对：讲解里两枚硬币的$A$、$B$、$C$就是反例。
- 「连掷 5 次都没出 6 点，下一次出 6 点的机会就大了。」独立地掷均匀的骰子时不对。前 5 次都没出 6 点的概率大于$0$。在这个条件下，第 6 次出 6 点的:term[条件概率]{id="math.probability.conditional-probability"}照旧是$\frac16$。
