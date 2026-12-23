---
id: math.logic-sets.nested-quantifiers
title: |
  多重量词
goal: |
  知道量词的顺序为什么要紧，会把「若……则……」和取值范围写进量词，并会否定含多重量词的命题。
prerequisites: [math.logic-sets.quantifiers, math.logic-sets.implication]
minutes: 39
summary: |
  $\exists y\,\forall x$推出$\forall x\,\exists y$，反之未必；否定时任意存在互变，条件照抄，结论取反。
status: reviewed
---

## 这一节要回答的问题

「每个人都有一位母亲」是真的。「有一位母亲是每个人的母亲」就荒唐了。两句话的词几乎一样，只换了「每个」和「有」这两个量词（quantifier）的先后。意思怎么就差了这么多？

数学里也常常一连用上几个量词，这叫多重量词（nested quantifiers）。以后在数学分析里会读到这样一句话，这里$a_n$是一列数的第$n$项，$L$是一个实数：

$$
\forall\varepsilon>0,\ \exists N\in\N^+,\ \forall n>N,\quad |a_n-L|<\varepsilon .
$$

它说的是这列数趋于$L$。数列$1,\frac12,\frac13,\dots$趋于$0$，满足这句话。要是把「存在$N$」提到最前面，它还满足吗？

「${\varepsilon>0}$」「${n>N}$」写在量词后面是什么意思？这样一句话的:term[否定]{id="math.logic-sets.negation"}（negation）又该怎样写？

## 讲解

### 量词的顺序

含有两个变量的语句记作$P(x,y)$，例如「${x+y=0}$」。「${\exists y\in\Z,\ x+y=0}$」只含变量$x$了，前面再加一个关于$x$的量词，就成了命题。

让$x,y$都在整数里取值，比较两种次序：

- ${\forall x\in\Z,\ \exists y\in\Z,\quad x+y=0}$为真。给了$x$，取${y=-x}$就行。
- ${\exists y\in\Z,\ \forall x\in\Z,\quad x+y=0}$为假。不管$y$取哪个整数，${x=1-y}$都使${x+y=1}$。

从左往右读，写在后面的量词可以依赖写在前面的变量：

- ${\forall x\,\exists y}$里，$y$可以随$x$变。
- ${\exists y\,\forall x}$里，$y$先定下来，对所有的$x$都得管用。

中文一般靠语序表达:term[全称量词]{id="math.logic-sets.universal-quantifier"}（universal quantifier）和:term[存在量词]{id="math.logic-sets.existential-quantifier"}（existential quantifier）的先后。开头那两句话，一句先说「每个」，是$\forall\exists$，母亲可以随人变。一句先说「有」，是$\exists\forall$，同一位母亲得是所有人的母亲。

::anchor{id="thm-quantifier-order"}
**定理**　设$A$、$B$是两个取值范围，$P(x,y)$是含有变量$x$、$y$的语句。若${\exists y\in B,\ \forall x\in A,\quad P(x,y)}$为真，则$\forall x\in A,\ \exists y\in B,\quad P(x,y)$也为真；反过来不一定。

:::proof
**证明**：取${y_0\in B}$，使每个${x\in A}$都满足$P(x,y_0)$。任给${x\in A}$，取${y=y_0}$，$P(x,y)$就成立。所以${\forall x\in A,\ \exists y\in B,\quad P(x,y)}$为真。

反过来不一定：上面${x+y=0}$的例子里，${\forall x\,\exists y}$为真，${\exists y\,\forall x}$为假。
:::

读法：有一个$y$管得住所有的$x$，那每个$x$都用这一个就行。反过来，各有各的，未必有一个公用的。

会改变意思的，是全称和存在的先后。${\forall x\,\forall y}$和${\forall y\,\forall x}$说的都是：每一对$x,y$都满足这个语句。两个$\exists$也一样。

中学说「函数$f$在数集$D$上有最大值」，写出来是

$$
\exists x_0\in D,\ \forall x\in D,\quad f(x)\le f(x_0) .
$$

交换两个量词，给了$x$再取${x_0=x}$就满足。什么函数都满足，这句话等于什么也没说。

### 把条件写进量词

「每个大于$2$的素数都是奇数」里的:term[全称量词]{id="math.logic-sets.universal-quantifier"}只管大于$2$的素数。让$x$在整数里取值，记

- $C(x)$为「$x$是大于$2$的素数」，
- $P(x)$为「$x$是奇数」。

这句话就是${\forall x\in\Z,\ \bigl(C(x)\Rightarrow P(x)\bigr)}$。

::anchor{id="def-restricted-quantifier"}
设$C(x)$、$P(x)$是含有变量$x$的语句，$x$的取值范围已经说好、不再写出。「对所有满足$C(x)$的$x$，都有$P(x)$」指的是$\forall x\,\bigl(C(x)\Rightarrow P(x)\bigr)$，「存在满足$C(x)$的$x$，使$P(x)$」指的是$\exists x\,\bigl(C(x)\land P(x)\bigr)$。

读法：带条件的「所有」配「推出」，带条件的「存在」配「且」。

全称为什么配「推出」：不满足条件的$x$，使「若……则……」自动为真。所以${\forall x\,\bigl(C(x)\Rightarrow P(x)\bigr)}$只对满足条件的$x$提要求。写成${\forall x\,\bigl(C(x)\land P(x)\bigr)}$，就成了要求每个整数都是大于$2$的素数。

存在要是也配「推出」，就太容易为真了。看「存在整数$x$，若$x$是大于$2$的素数，则它是偶数」。取${x=1}$，条件不成立，这句话就为真。可大于$2$的偶素数一个也没有。

边界情况：没有$x$满足$C(x)$时，全称的那一句为真，存在的那一句为假。这和取值范围里一个元素也没有时一样。

常见的写法都是把条件写进量词：

- ${\forall x\in A,\ P(x)}$就是${\forall x\,\bigl(x\in A\Rightarrow P(x)\bigr)}$。
- ${\exists x\in A,\ P(x)}$就是${\exists x\,\bigl(x\in A\land P(x)\bigr)}$。
- ${\forall\varepsilon>0}$是「对所有满足${\varepsilon>0}$的$\varepsilon$」。
- $n$在正整数里取值时，${\forall n>N}$是「对所有大于$N$的正整数」。

同类的量词挨着时常合写，${\forall m,n>N}$就是${\forall m>N,\ \forall n>N}$。这里$m,n$可以相等。

条件也可以写在括号里。$x$在实数里取值时，${\forall x\ \bigl(x>2\bigr),\quad x^2>4}$就是${\forall x\,\bigl(x>2\Rightarrow x^2>4\bigr)}$。

::anchor{id="thm-restricted-negation"}
**定理**　设$C(x)$、$P(x)$是含有变量$x$的语句，则$\neg\bigl(\forall x\,(C(x)\Rightarrow P(x))\bigr)\iff\exists x\,\bigl(C(x)\land\neg P(x)\bigr)$，$\neg\bigl(\exists x\,(C(x)\land P(x))\bigr)\iff\forall x\,\bigl(C(x)\Rightarrow\neg P(x)\bigr)$。

:::proof
**证明**：先看第一条。由[否定量词命题的定理](lesson:math.logic-sets.quantifiers#thm-quantifier-negation)，它的左边和${\exists x\,\neg\bigl(C(x)\Rightarrow P(x)\bigr)}$:term[逻辑等价]{id="math.logic-sets.logical-equivalence"}（logical equivalence）。

由[否定「若……则……」的定理](lesson:math.logic-sets.implication#thm-implication-negation)，对每个取定的$x$，${\neg\bigl(C(x)\Rightarrow P(x)\bigr)}$和${C(x)\land\neg P(x)}$同真同假。所以「有$x$使前者为真」和「有$x$使后者为真」同真同假，第一条成立。

第二条同样。左边和${\forall x\,\neg\bigl(C(x)\land P(x)\bigr)}$逻辑等价。对每个取定的$x$，下面三句同真同假：

$$
\neg\bigl(C(x)\land P(x)\bigr),\qquad \neg C(x)\lor\neg P(x),\qquad C(x)\Rightarrow\neg P(x) .
$$

前两句用的是:term[德摩根律]{id="math.logic-sets.de-morgan-laws"}（De Morgan's laws），后两句用的是[${P\Rightarrow Q\iff\neg P\lor Q}$](lesson:math.logic-sets.implication#thm-implication-or)。所以第二条也成立。
:::

读法：条件照抄，只把$P(x)$换成它的:term[否定]{id="math.logic-sets.negation"}。「每个大于$2$的素数都是奇数」的否定，是「有大于$2$的素数不是奇数」。${\forall\varepsilon>0}$否定以后是${\exists\varepsilon>0}$。

### 多重量词的否定

::anchor{id="thm-nested-negation"}
**定理**　几个量词连用的命题，是量词依次写在前面，后面接一个语句。把量词逐个:term[否定]{id="math.logic-sets.negation"}：任意变存在，存在变任意，取值范围和条件照抄，最后的语句取反。得到的命题和原命题的否定:term[逻辑等价]{id="math.logic-sets.logical-equivalence"}，叫作原命题的否定形式（negated form）。

读法：否定号从左往右移进去，每过一个量词，就把这个量词换成另一种。

:::proof
**证明**：证明里略去取值范围。${\forall x,\ \exists y,\ \forall z,\quad P(x,y,z)}$是一层套一层的：去掉最外面的$\forall x$，剩下的是只含变量$x$的语句。

从最外层起，每一步用一次否定量词命题的定理，带条件时用「条件照抄」的那条定理。否定号往里移过一个量词，这个量词换成另一种，取值范围和条件照抄。外层的变量取定以后，每一步换前换后同真同假，整句也就同真同假。

三个量词时写出来是这样，连写的$\iff$表示一步接一步：

$$
\begin{aligned}
\neg\bigl(\forall x,\ \exists y,\ \forall z,\quad P(x,y,z)\bigr)
&\iff\exists x,\ \neg\bigl(\exists y,\ \forall z,\quad P(x,y,z)\bigr)\\
&\iff\exists x,\ \forall y,\ \neg\bigl(\forall z,\quad P(x,y,z)\bigr)\\
&\iff\exists x,\ \forall y,\ \exists z,\quad \neg P(x,y,z) .
\end{aligned}
$$
:::

例如${\forall x\in\Z,\ \exists n\in\Z,\quad n>x}$为真，取${n=x+1}$就行。它的否定形式是${\exists x\in\Z,\ \forall n\in\Z,\quad n\le x}$。这是说有一个整数，所有整数都不超过它，即有最大的整数，为假。

$n$在正整数里取值时，「从某一项起都有$P(n)$」是${\exists N\in\N^+,\ \forall n>N,\quad P(n)}$。它的否定形式是

$$
\forall N\in\N^+,\ \exists n>N,\quad\neg P(n) .
$$

读作「无论从多靠后的地方看起，后面总还有使$P(n)$不成立的$n$」。也就是说，这样的$n$有无穷多个，证明见第 5 题。

例如「从某一项起$n$都不是$3$的倍数」是假的。不管正整数$N$多大，$3N$都比它大，又是$3$的倍数。

### 回到开头那句话

取${a_n=\frac1n}$，${L=0}$，那句话说的是：不管要求多近，从某一项起，后面的项离$0$都有那么近。$N$写在$\varepsilon$后面，可以随它变。要求误差小于$0.1$，取${N=10}$就够。要求小于$0.01$，就取${N=100}$。

把「存在$N$」提到最前面，就成了

$$
\exists N\in\N^+,\ \forall\varepsilon>0,\ \forall n>N,\quad \Bigl|\frac1n-0\Bigr|<\varepsilon .
$$

这是要一个$N$管住所有的$\varepsilon$，做不到。不管$N$是多少，取${n=N+1}$，${\varepsilon=\frac1n}$。最后的不等式就成了${\frac1n<\frac1n}$，不成立。所以次序一换，数列$1,\frac12,\frac13,\dots$就不满足这句话了。

开头那句话的:term[否定]{id="math.logic-sets.negation"}形式是

$$
\exists\varepsilon>0,\ \forall N\in\N^+,\ \exists n>N,\quad |a_n-L|\ge\varepsilon .
$$

意思是：有一个要求，无论从多靠后的地方看起，后面总还有项达不到。条件${\varepsilon>0}$和${n>N}$都照抄，没有取反。

### 恰有一个

偶素数只有$2$一个，${x^2=4}$的实数解有两个，${x^2=-1}$没有实数解。「只有一个」说了两件事：至少有一个，并且不会有两个不同的。

::anchor{id="def-exactly-one"}
设$P(x)$是含有变量$x$的语句。「满足$P(x)$的$x$至多有一个」（at most one）是说$\forall x,\ \forall y,\quad\bigl(P(x)\land P(y)\bigr)\Rightarrow x=y$，即任取两个满足条件的，它们一定相等；「满足$P(x)$的$x$恰有一个」（exactly one）是说$\exists x,\ P(x)$和上面这句都成立。

为什么拆成两半：两半证法不同。「至少一个」常要找出一个，「至多一个」要说明不会有两个不同的。证法见[直接证明与逆否证明](lesson:math.logic-sets.direct-proof)。

边界情况：${x^2=-1}$的实数解至多有一个。每一对实数$x,y$都使「${x^2=-1}$且${y^2=-1}$」为假，「若……则……」自动为真。可它一个实数解也没有：「至多一个」不保证有。

## 几何图像

![两张 4 行 4 列的方格，行是 x = 1, 2, 3, 4，列是 y = 1, 2, 3, 4，涂色的格子是使 P(x, y) 成立的 (x, y)；左图的 P 是 x + y = 5，每行恰有一格涂色，没有涂满的列；右图的 P 是 x ≤ y，y = 4 那一列全部涂满](quantifier-grids.svg)

两张方格里，$x$和$y$都取$1,2,3,4$。行是$x$，列是$y$，涂色的格子使$P(x,y)$成立。${\forall x\,\exists y}$说的是每一行都有涂色的格子。${\exists y\,\forall x}$说的是有一整列都涂满了。

左图的$P(x,y)$是「${x+y=5}$」。每一行恰有一格涂色，四行涂在四个不同的列，没有涂满的列。所以${\forall x\,\exists y}$为真，${\exists y\,\forall x}$为假。

右图的$P(x,y)$是「${x\le y}$」。${y=4}$那一列涂满了，两句都为真。有一整列涂满，每一行在这一列里就都有涂色的格子，这正是${\exists y\,\forall x}$推出${\forall x\,\exists y}$的道理。反过来，每一行都有涂色的格子，未必凑得成一整列。

## 例题

### 例 1　三层量词

看命题「对每个正整数$M$，都有正整数$N$，使比它大的正整数的平方都大于$M$」。写出它的符号式和:term[否定]{id="math.logic-sets.negation"}形式，并判断哪一个为真。

**为什么想到这么做**：照语序从左往右排量词，条件写进各自的量词。否定时照定理把量词逐个否定。判断真假看哪一句好证：$N$写在$M$后面，可以随$M$取。

**推导**：把比$N$大的正整数记作$n$，符号式是

$$
\forall M\in\N^+,\ \exists N\in\N^+,\ \forall n>N,\quad n^2>M ,
$$

这里$n$也在正整数里取值。否定形式是

$$
\exists M\in\N^+,\ \forall N\in\N^+,\ \exists n>N,\quad n^2\le M ,
$$

即「有正整数$M$，无论正整数$N$取多大，都有更大的正整数，平方不超过$M$」。

任给正整数$M$，取${N=M}$。只要${n>N}$，就有${n^2\ge n>M}$。所以原命题为真，否定形式为假。

这说明平方数没有上限：不管指定多大的数，从某一项起，$n^2$就一直超过它。

### 例 2　没有最大值

证明：${f(x)=x}$在开区间$(0,1)$上没有最大值。

**为什么想到这么做**：要说明「有最大值」不成立，就证它的:term[否定]{id="math.logic-sets.negation"}形式${\forall x_0\,\exists x}$。任给$x_0$，找一个函数值更大的$x$，它可以随$x_0$变。

**推导**：「$f$在$(0,1)$上有最大值」的否定形式是

$$
\forall x_0\in(0,1),\ \exists x\in(0,1),\quad f(x)>f(x_0) .
$$

任给${x_0\in(0,1)}$，取${x=\frac{x_0+1}2}$。它是$x_0$和$1$的中点，所以${0<x_0<x<1}$。于是${x\in(0,1)}$，且${f(x)>f(x_0)}$。否定形式为真，$f$在$(0,1)$上没有最大值。

函数值可以离$1$要多近有多近，却取不到$1$。不管挑哪个函数值当最大值，总有一个函数值比它更大。

## 常见误区

- 「${\forall x\,\exists y}$和${\exists y\,\forall x}$只是写法不同。」不对：后者的$y$要管住所有的$x$，前者的可以随$x$变。「每个整数都有相反数」为真，「有一个整数是每个整数的相反数」却为假。后者能推出前者，前者不一定能推出后者。
- 「:term[否定]{id="math.logic-sets.negation"}『对所有满足$C(x)$的$x$，都有$P(x)$』，要连条件一起否定。」不对：条件照抄，只否定$P(x)$，一个命题和它的否定总是一真一假。「每个大于$2$的素数都是奇数」是真命题，连条件一起否定得到的那一句却也是真的。那一句是「有整数不是大于$2$的素数，也不是奇数」，$4$就是这样的整数。
- 「『有无穷多个$n$使$P(n)$成立』和『从某一项起$P(n)$都成立』是一回事。」不对，这里$n$取正整数。完全平方数有无穷多个，可不管从多靠后的地方看起，后面总还有不是完全平方数的。所以并不是从某一项起都是完全平方数。
