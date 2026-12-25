---
id: math.abstract-algebra.galois-correspondence
title: |
  伽罗瓦基本定理
goal: |
  会写出伽罗瓦扩张的中间域与伽罗瓦群的子群之间的一一对应，并用正规子群认出哪些中间域仍是伽罗瓦扩张。
prerequisites: [math.abstract-algebra.galois-extensions, math.abstract-algebra.constructibility, math.abstract-algebra.isomorphism-theorems]
minutes: 97
summary: |
  伽罗瓦扩张的中间域，和伽罗瓦群的子群一一对应，大小颠倒。
status: reviewed
---

## 这一节要回答的问题

从$\Q(\sqrt[4]2,i)$里随手挑一个数，添到$\Q$上，就得到一个夹在中间的域。挑$\sqrt[4]2$是一个，挑${\sqrt[4]2+i}$是一个，挑${3-7\sqrt2\,i}$又是一个。

数有无穷多个，怎么挑都行。可是这样得到的域，翻来覆去只有 10 个，$\Q$和整个$\Q(\sqrt[4]2,i)$也算在内。

谁也没有把无穷多个数都试过。凭什么敢说没有第 11 个？

## 讲解

### 五个子群，五个域

先看一个小的。${E=\Q(\sqrt2,\sqrt3)}$在$\Q$上是 4 次的，:term[伽罗瓦群]{id="math.abstract-algebra.galois-group"}（Galois group）有 4 个元素，就是两个根号各自变不变号。

$e$什么都不动。$\sigma$只把$\sqrt2$变号。$\tau$只把$\sqrt3$变号。$\sigma\tau$两个都变。

这个:term[群]{id="math.abstract-algebra.group"}（group）有 5 个:term[子群]{id="math.abstract-algebra.subgroup"}（subgroup）。每个子群都有它的:term[固定域]{id="math.abstract-algebra.fixed-field"}（fixed field），就是它挪不动的那些数。逐个写出来：

| 子群 | 固定域 |
| --- | --- |
| $\{e\}$ | $\Q(\sqrt2,\sqrt3)$ |
| $\{e,\sigma\}$ | $\Q(\sqrt3)$ |
| $\{e,\tau\}$ | $\Q(\sqrt2)$ |
| $\{e,\sigma\tau\}$ | $\Q(\sqrt6)$ |
| 整个群 | $\Q$ |

第四行[正规扩张与可分扩张](lesson:math.abstract-algebra.galois-extensions#def-fixed-field)里算过，别的几行照样算。五个子群，得到五个不同的:term[域]{id="math.abstract-algebra.field"}（field）。

还有第六个吗？反过来试。随手挑一个数，看谁不动它。

- 挑${5-2\sqrt6}$。不动它的是$e$和$\sigma\tau$，正是第四行。它生成的域也就是$\Q(\sqrt6)$。
- 挑${1+\sqrt2+\sqrt6}$。除了$e$，另外三个都挪得动它。

第二个数有四个不同的像。[像的个数就是次数](lesson:math.abstract-algebra.galois-extensions#thm-images-minimal-polynomial)，所以它是 4 次的，生成的是整个$E$。又落进了表里，第一行。

看来一个域是哪一个，全看谁不动它。这句话可以拆成两问。

第一问，从域出发。中间域$K$交给不动它的那些:term[自同构]{id="math.abstract-algebra.field-automorphism"}（automorphism），再看它们挪不动什么，回得到$K$吗？

回得到。[$E/K$也是伽罗瓦扩张](lesson:math.abstract-algebra.galois-extensions#thm-galois-intermediate)，[挪不动的就恰好是$K$](lesson:math.abstract-algebra.galois-extensions#thm-galois-equivalent)，一个不多。

白话说，底下从$\Q$换成$K$，自同构照样一个不少。$K$以外的每个数，都有一个不动$K$的自同构挪得动它。所以不同的域，不动它们的子群也不同。

第二问，从子群出发。取$H$的固定域，再问哪些自同构不动这个域，回得到$H$吗？$H$的元素当然都不动它。怕的是还有别的：$H$太小，挪不动的数又太少，结果群里更多的元素也不动它们。

这一问前面没有答过，得专门证。

### 几个换法，压到几分之一

把第二问换成数数。设$H$有$m$个元素，它的:term[固定域]{id="math.abstract-algebra.fixed-field"}记作${K=E^H}$。不动$K$的:term[自同构]{id="math.abstract-algebra.field-automorphism"}至少有$m$个。[自同构又不会比次数多](lesson:math.abstract-algebra.galois-extensions#thm-automorphism-bound)，所以

$$
m\le|\Gal(E/K)|\le[E:K].
$$

只要再证明${[E:K]\le m}$，三个数就全相等，混不进别人。

:term[次数]{id="math.abstract-algebra.extension-degree"}（degree of an extension）不超过$m$，说的是从$E$里随便挑$m+1$个数，总有一个关系把它们连起来。关系的系数取自$K$，不全为 0。

拿最小的试一次，取${E=\Q(\sqrt2)}$。$H$里除了$e$，只有变号的$\sigma$。这时${m=2}$，${K=\Q}$。随便写三个数：

$$
1+\sqrt2,\qquad 2,\qquad \sqrt2.
$$

要找三个不全为 0 的有理数$x$、$y$、$z$，满足

$$
(1+\sqrt2)x+2y+\sqrt2\,z=0.
$$

这是一个方程。用$\sigma$作用一次，有理数不动，又得一个：

$$
(1-\sqrt2)x+2y-\sqrt2\,z=0.
$$

两个方程，三个未知数，[总有不全为 0 的解](lesson:math.abstract-algebra.field-extensions#thm-underdetermined-system)。例如

$$
x=-2\sqrt2,\qquad y=\sqrt2,\qquad z=2\sqrt2.
$$

可惜都不是有理数。那条定理只保证解在$E$里，没有保证在$K$里。

别急着扔掉它。全除以$y$，得到$-2$、1、2，就都是有理数了。

这不是运气。把一个分量除成 1，它就谁也挪不动。别的分量要是还挪得动，挪一挪再相减，1 的位置就消成 0，得到一个更简单的解。一直挑最简单的，剩下的就都挪不动。

::anchor{id="thm-artin"}
**定理（阿廷定理，Artin's theorem）**　设$E/F$是:term[有限扩张]{id="math.abstract-algebra.finite-extension"}（finite extension），$H$是$\Gal(E/F)$的:term[子群]{id="math.abstract-algebra.subgroup"}。则${[E:E^H]=|H|}$，并且${\Gal(E/E^H)=H}$。

:::proof
**证明**：[自同构不会比次数多](lesson:math.abstract-algebra.galois-extensions#thm-automorphism-bound)，所以$\Gal(E/F)$有限，$H$也有限。记${K=E^H}$。把$H$的元素排成$\sigma_1,\dots,\sigma_m$，其中${\sigma_1=e}$。

任取$E$里的$m+1$个数$a_1,\dots,a_{m+1}$。要证它们在$K$上线性相关。看这$m$个方程，未知数是$x_1,\dots,x_{m+1}$：

$$
\sigma_i(a_1)x_1+\sigma_i(a_2)x_2+\dots+\sigma_i(a_{m+1})x_{m+1}=0,\qquad i=1,\dots,m.
$$

系数在$E$里，方程比未知数少，所以[在$E$里有不全为 0 的解](lesson:math.abstract-algebra.field-extensions#thm-underdetermined-system)。这样的解里，取不为 0 的分量最少的一个。设${x_k\ne0}$，把整个解除以$x_k$，于是${x_k=1}$。

任取${\tau\in H}$，用在每个方程上：

$$
\tau\sigma_i(a_1)\tau(x_1)+\dots+\tau\sigma_i(a_{m+1})\tau(x_{m+1})=0.
$$

$H$的全部元素，左边都乘上$\tau$，得到的恰好还是全部元素。所以这还是原来那$m$个方程，只是换了次序。$\tau(x_1),\dots,\tau(x_{m+1})$也就是一个解。

两个解相减，${x_j-\tau(x_j)}$还是解。${x_j=0}$的地方，差也是 0。第$k$个分量是${1-\tau(1)=0}$。所以它不为 0 的分量更少，只能全是 0。

也就是${\tau(x_j)=x_j}$。$\tau$是任取的，所以这些$x_j$都在$K$里。第一个方程的${\sigma_1=e}$，它写着

$$
a_1x_1+a_2x_2+\dots+a_{m+1}x_{m+1}=0.
$$

系数在$K$里，不全为 0。所以$a_1,\dots,a_{m+1}$在$K$上线性相关。

于是${[E:K]\le m}$。$H$的元素都不动$K$，所以${H\subseteq\Gal(E/K)}$。合起来：

$$
m=|H|\le|\Gal(E/K)|\le[E:K]\le m.
$$

全是等号，所以${[E:K]=m}$。$\Gal(E/K)$含有$H$，元素又一样多，就是$H$自己。
:::

读法：$m$个换法一起用，挪不动的数恰好缩到这样小，从它往上爬到$E$，正好$m$次。

对一下表。$\{e,\sigma\}$有 2 个元素，$E$在$\Q(\sqrt3)$上正好是 2 次的。边界情况：${H=\{e\}}$时，${E^H=E}$，次数是 1。

「有限」不能少。取$x$的有理式组成的:term[域]{id="math.abstract-algebra.field"}，系数是有理数。$H$由全体${x\mapsto x+n}$组成，$n$是整数。一个式子要是对每个$n$都不变，它就取同一个值无穷多次，只能是常数。

所以这个$H$的固定域是$\Q$。可是${x\mapsto2x}$也不动$\Q$，它却不在$H$里。第二问在这里就回不去了。

### 伽罗瓦基本定理

两问都有了答案。来回走一趟，都回到原处。

::anchor{id="def-galois-correspondence"}
设$E/F$是:term[伽罗瓦扩张]{id="math.abstract-algebra.galois-extension"}（Galois extension），${G=\Gal(E/F)}$。把$G$的:term[子群]{id="math.abstract-algebra.subgroup"}$H$送到它的:term[固定域]{id="math.abstract-algebra.fixed-field"}$E^H$，把中间域$K$（${F\subseteq K\subseteq E}$）送到$\Gal(E/K)$，这一对映射叫作:term[伽罗瓦对应]{id="math.abstract-algebra.galois-correspondence"}（Galois correspondence）。

读法：从域到群，问哪些自同构不动它。从群到域，问哪些数它挪不动。

为什么这样定：一个中间域有无穷多个数，抓不住。不动它的:term[自同构]{id="math.abstract-algebra.field-automorphism"}只有有限个，抓得住。

边界情况：$\{e\}$对应最大的$E$。整个$G$对应最小的$F$。

::anchor{id="thm-galois-correspondence"}
**定理（:term[伽罗瓦基本定理]{id="math.abstract-algebra.galois-fundamental-theorem"}，fundamental theorem of Galois theory）**　设$E/F$是伽罗瓦扩张，${G=\Gal(E/F)}$。则${H\mapsto E^H}$和${K\mapsto\Gal(E/K)}$是$G$的全部子群和$E/F$的全部中间域之间的一一对应，两个映射互逆。并且${H_1\subseteq H_2}$当且仅当${E^{H_1}\supseteq E^{H_2}}$。$H$对应$K$时，${[E:K]=|H|}$，${[K:F]=[G:H]}$。

:::proof
**证明**：从中间域$K$出发。[$E/K$也是伽罗瓦扩张](lesson:math.abstract-algebra.galois-extensions#thm-galois-intermediate)。所以[$\Gal(E/K)$的固定域就是$K$](lesson:math.abstract-algebra.galois-extensions#thm-galois-equivalent)。

从子群$H$出发。由[阿廷定理](lesson:math.abstract-algebra.galois-correspondence#thm-artin)，${\Gal(E/E^H)=H}$。两头都回得来，所以两个映射互逆，都是一一对应。

设${H_1\subseteq H_2}$。大的子群挪不动的数，小的更挪不动，所以${E^{H_2}\subseteq E^{H_1}}$。

反过来设${E^{H_2}\subseteq E^{H_1}}$。不动大的域，就不动小的域，所以${\Gal(E/E^{H_1})\subseteq\Gal(E/E^{H_2})}$。这正是${H_1\subseteq H_2}$。

${[E:K]=|H|}$是阿廷定理。${E/F}$是伽罗瓦扩张，所以${[E:F]=|G|}$。由[次数的乘法公式](lesson:math.abstract-algebra.field-extensions#thm-tower)和[拉格朗日定理](lesson:math.abstract-algebra.cosets-lagrange#thm-lagrange)，

$$
[K:F]=\frac{[E:F]}{[E:K]}=\frac{|G|}{|H|}=[G:H].
$$

:::

读法：数中间域，就是数子群。只是上下颠倒，子群越大，域越小。

[域扩张与代数元](lesson:math.abstract-algebra.field-extensions#thm-tower)里留过一句话：:term[扩张的次数]{id="math.abstract-algebra.extension-degree"}$[E:F]$和:term[指数]{id="math.abstract-algebra.index"}（index）$[G:H]$写法一样，不是巧合。现在看得见了。伽罗瓦扩张里，它们就是同一个数。

「伽罗瓦扩张」不能换成「:term[有限扩张]{id="math.abstract-algebra.finite-extension"}」。$\Q(\sqrt[3]2)/\Q$的群只有$e$一个元素，也就只有一个子群。中间域却有两个，$\Q$和$\Q(\sqrt[3]2)$。

::anchor{id="thm-finitely-many-intermediate"}
**推论**　伽罗瓦扩张$E/F$只有有限个中间域。

:::proof
**证明**：$G$是:term[有限群]{id="math.abstract-algebra.finite-group"}（finite group），只有有限个子集，子群也就只有有限个。
:::

开头那句「没有第 11 个」，底气就在这里。不必去试无穷多个数，只要把 8 个元素的群的子群数清楚，见例 1。

### 拿三次根走一遍

记${a=\sqrt[3]2}$，${\omega=e^{2\pi i/3}}$，${E=\Q(a,\omega)}$。它是${x^3-2}$的:term[分裂域]{id="math.abstract-algebra.splitting-field"}（splitting field），在$\Q$上是 6 次的。三个根是$a$、$a\omega$和$a\omega^2$。[它们的六种换法全做得到](lesson:math.abstract-algebra.galois-groups)，:term[群]{id="math.abstract-algebra.group"}是$S_3$。

先数:term[子群]{id="math.abstract-algebra.subgroup"}。元素个数整除 6。2 个元素的，由一个对调给出，有三个。3 个元素的只有一个，由不动和两种转圈组成。

加上两头，一共 6 个。

再求:term[固定域]{id="math.abstract-algebra.fixed-field"}。这时有一条省力的办法：找一个它不动的数，再核对:term[次数]{id="math.abstract-algebra.extension-degree"}。

对调$a$和$a\omega$，第三个根$a\omega^2$就不动。固定域里至少有$\Q(a\omega^2)$，它在$\Q$上是 3 次的。照定理，固定域的次数是${6\div2=3}$。次数一样，所以就是它，不必再找。

再看转圈的，每个根都换成下一个。$\omega$是后一个根除以前一个根，转过以后还是$\omega$。$\Q(\omega)$是 2 次的，${6\div3=2}$，又对上了。

| 子群 | 元素个数 | 固定域 | $\Q$上几次 |
| --- | --- | --- | --- |
| $\{e\}$ | 1 | $\Q(a,\omega)$ | 6 |
| $e$和对调$a\omega$、$a\omega^2$ | 2 | $\Q(a)$ | 3 |
| $e$和对调$a$、$a\omega^2$ | 2 | $\Q(a\omega)$ | 3 |
| $e$和对调$a$、$a\omega$ | 2 | $\Q(a\omega^2)$ | 3 |
| $e$和两种转圈 | 3 | $\Q(\omega)$ | 2 |
| $S_3$ | 6 | $\Q$ | 1 |

第二列和第四列，每一行乘起来都是 6。

现在可以考自己：$a^2\omega$生成哪个:term[域]{id="math.abstract-algebra.field"}？它的立方是 4，看着像新来的。可是${a^2\omega=(a\omega^2)^2}$，对调$a$和$a\omega$时它不动。所以是第四行的$\Q(a\omega^2)$，表里早就有了。

### 把一个域搬到别处

表里有三个 3 次的:term[域]{id="math.abstract-algebra.field"}，长得很像。转一圈，$a$到了$a\omega$的位置。$\Q(a)$整个就搬成了$\Q(a\omega)$。再转一圈，搬成第三个。

$\Q(\omega)$却怎么也搬不走。$\omega$只能去$\omega$或$\omega^2$，两个都在里面。

域搬动的时候，对应的:term[子群]{id="math.abstract-algebra.subgroup"}怎样变？不动$a$的，是对调另外两个根。不动$a\omega$的，也是对调另外两个根，只是「另外两个」换了人。这正是:term[共轭]{id="math.abstract-algebra.conjugate"}（conjugate）：先搬回来，做原来的事，再搬过去。

::anchor{id="thm-conjugate-intermediate"}
**定理**　设$E/F$是:term[伽罗瓦扩张]{id="math.abstract-algebra.galois-extension"}，${G=\Gal(E/F)}$，中间域$K$对应子群$H$，${\sigma\in G}$。则$\sigma(K)$也是中间域，它对应$\sigma H\sigma^{-1}$。

:::proof
**证明**：$\sigma$保持四则运算，不动$F$。所以$\sigma(K)$是子域，也含有$F$。

设${\tau\in G}$不动$\sigma(K)$。这就是说，对每个${b\in K}$都有${\tau\sigma(b)=\sigma(b)}$。两边用$\sigma^{-1}$，就是${\sigma^{-1}\tau\sigma(b)=b}$。每一步都倒得回去。

所以$\tau$不动$\sigma(K)$，当且仅当$\sigma^{-1}\tau\sigma$不动搬动以前的域。不动$K$的恰好是$H$的元素。所以条件就是${\sigma^{-1}\tau\sigma\in H}$，也就是${\tau\in\sigma H\sigma^{-1}}$。
:::

读法：域搬一搬，群就共轭一下。

那么搬不走的域，对应的就是共轭以后不变的子群。这样的子群早就有名字，叫:term[正规子群]{id="math.abstract-algebra.normal-subgroup"}（normal subgroup）。

[正规扩张与可分扩张](lesson:math.abstract-algebra.galois-extensions#thm-galois-intermediate)留下过一个问题。$E/F$是伽罗瓦扩张，上半截$E/K$总也是。下半截$K/F$什么时候是？答案就在「搬不搬得走」。

::anchor{id="thm-normal-intermediate"}
**定理**　设$E/F$是伽罗瓦扩张，${G=\Gal(E/F)}$，中间域$K$对应子群$H$。则$K/F$是伽罗瓦扩张，当且仅当$H$是$G$的正规子群。这时，把${\sigma\in G}$限制到$K$上，得到:term[同构]{id="math.abstract-algebra.isomorphism"}（isomorphism）${G/H\cong\Gal(K/F)}$，左边是:term[商群]{id="math.abstract-algebra.quotient-group"}（quotient group）。

:::proof
**证明**：$H$正规，就是对每个${\sigma\in G}$都有${\sigma H\sigma^{-1}=H}$。不同的子群对应不同的域。所以由[搬动的定理](lesson:math.abstract-algebra.galois-correspondence#thm-conjugate-intermediate)，这等于说对每个$\sigma$都有${\sigma(K)=K}$。下面把它和「$K/F$是伽罗瓦扩张」连起来。

先设$K/F$是伽罗瓦扩张。任取${b\in K}$，设它在$F$上的:term[极小多项式]{id="math.abstract-algebra.minimal-polynomial"}（minimal polynomial）是$m$。$K/F$正规，所以$m$的根全在$K$里。[$\sigma(b)$也是$m$的根](lesson:math.abstract-algebra.galois-groups#thm-roots-to-roots)，所以在$K$里。

这就证了${\sigma(K)\subseteq K}$。换成$\sigma^{-1}$，同样有${\sigma^{-1}(K)\subseteq K}$。两边用$\sigma$，得${K\subseteq\sigma(K)}$。所以${\sigma(K)=K}$。

反过来，设每个$\sigma$都把$K$搬回$K$。只看$\sigma$在$K$上的作用，得到一个不动$F$的:term[自同构]{id="math.abstract-algebra.field-automorphism"}。于是有映射

$$
\rho:G\to\Gal(K/F),\qquad \rho(\sigma)=\sigma|_K.
$$

先后做两个再限制，和先限制再先后做，结果一样，所以$\rho$是:term[同态]{id="math.abstract-algebra.homomorphism"}（homomorphism）。它的:term[核]{id="math.abstract-algebra.kernel"}（kernel）是不动$K$的那些，也就是$H$。

由[同态基本定理](lesson:math.abstract-algebra.isomorphism-theorems#thm-first-isomorphism)，$\rho$的像同构于$G/H$，有$[G:H]$个元素。而${[G:H]=[K:F]}$。又因为自同构不会比次数多，所以

$$
[K:F]=|\im\rho|\le|\Gal(K/F)|\le[K:F].
$$

全是等号。${|\Gal(K/F)|=[K:F]}$，所以[$K/F$是伽罗瓦扩张](lesson:math.abstract-algebra.galois-extensions#thm-galois-equivalent)。$\rho$的像又是整个$\Gal(K/F)$，所以${G/H\cong\Gal(K/F)}$。
:::

读法：谁也搬不走的域，在底下的域上才是伽罗瓦扩张。它自己的群，就是大群把$H$看成一团以后剩下的商群。

两种斜杠别看混。$G/H$的斜杠是商群，$K/F$的斜杠是扩张。

「正规子群」和「:term[正规扩张]{id="math.abstract-algebra.normal-extension"}（normal extension）」在这里碰了头。同一件事，一个从群这边看，一个从域这边看。

边界情况：$\{e\}$和整个$G$总是正规的。对应的$E/F$和$F/F$也确实都是伽罗瓦扩张。

拿刚才的表验。转圈的子群正规，$\Q(\omega)/\Q$是伽罗瓦扩张。商群有 2 个元素，说的就是$\omega$留在原地，还是去$\omega^2$。

三个对调的子群都不正规。$\Q(a)/\Q$的自同构只有 1 个，和 3 次对不上。

### 每个费马素数都行

这条对应还能反过来用：想要一串:term[域]{id="math.abstract-algebra.field"}，就去找一串:term[子群]{id="math.abstract-algebra.subgroup"}。[尺规作图问题](lesson:math.abstract-algebra.constructibility#def-fermat-prime)欠着一件事。$p$是:term[费马素数]{id="math.abstract-algebra.fermat-prime"}（Fermat prime）时，为什么正$p$边形一定作得出？

要作的是$\cos\frac{2\pi}p$。[它可作图，就要有一串域](lesson:math.abstract-algebra.constructibility#thm-constructible-tower)，从$\Q$起，每层 2 次，全是实数，最后一个含有它。照对应翻译，就是要一串子群，每个恰是下一个的一半。

:term[群]{id="math.abstract-algebra.group"}是现成的。记${\zeta=e^{2\pi i/p}}$，[$\Q(\zeta)$的群同构于$\Z_p^\times$](lesson:math.abstract-algebra.galois-groups#thm-cyclotomic-prime-group)。照旧用$\sigma_b$记把$\zeta$送到$\zeta^b$的那个:term[自同构]{id="math.abstract-algebra.field-automorphism"}。

群里一共$p-1$个元素。$p$是费马素数时，这个数是 2 的幂。

个数是 2 的幂，是不是就能一半一半地减下去？这要证。倒过来看顺手一些：从小的子群起，每次翻一倍。

拿${p=17}$动手试一次，数都除以 17 取余数。从$\pm1$起，也就是 1 和 16。在外面找一个数，要它的平方落在里面：${4^2=16}$。拿 4 去乘手里的两个，得到 4 和 13，并进来就有四个。

再找一个，${2^2=4}$。拿 2 去乘手里的四个，又多出 2、15、8、9，成了八个。再找一个，${3^2=9}$。拿 3 去乘这八个，16 个就全了。

三次是同一手。找一个在外面、平方却在里面的数，用它把手里的一块乘一遍，再把两块并起来。这样的数是不是每次都找得到？

::anchor{id="thm-abelian-doubling"}
**引理**　设$G$是:term[阿贝尔群]{id="math.abstract-algebra.abelian-group"}（abelian group），元素个数是 2 的幂，$H$是它的子群，${H\ne G}$。则有$G$的子群$H'$，${H\subset H'}$，${|H'|=2|H|}$。

:::proof
**证明**：$G$是阿贝尔群，$H$就正规，可以作:term[商群]{id="math.abstract-algebra.quotient-group"}$G/H$。它的元素个数是${\frac{|G|}{|H|}}$，也是 2 的幂，并且大于 1。

在$G/H$里取一个不是:term[单位元]{id="math.abstract-algebra.identity-element"}（identity element）的元素$xH$。[它的阶整除$|G/H|$](lesson:math.abstract-algebra.cosets-lagrange#thm-order-divides)，所以是$2^j$，${j\ge1}$。令${y=x^{2^{j-1}}}$。

$yH$不是单位元，平方却是。也就是说，$y$不在$H$里，$y^2$却在。

取${H'=H\cup yH}$。两块不相交，一样大，所以${|H'|=2|H|}$。

它是子群。$G$能交换，所以两个元素相乘，得数是$H$的元素乘上$y$的 0 次、1 次或 2 次方。$y^2$在$H$里，积就还在这两块里。群是有限的，每个元素的:term[逆元]{id="math.abstract-algebra.inverse-element"}（inverse element）是它自己的幂，也就跟着在里面。
:::

读法：没有占满，就还能翻一倍。

「2 的幂」不能省。3 个元素的群里，从$\{e\}$起就翻不了倍。「阿贝尔」只为让证明短，不能交换时结论也对，这里用不着，不证。

::anchor{id="thm-fermat-prime-polygon"}
**定理**　设$p$是费马素数。则$\cos\frac{2\pi}p$是:term[可作图数]{id="math.abstract-algebra.constructible-number"}（constructible number），正$p$边形用尺规作得出。

:::proof
**证明**：记${E=\Q(\zeta)}$，${G=\Gal(E/\Q)}$。$p$是费马素数，所以${|G|=p-1=2^k}$，${k\ge1}$。

$\sigma_{-1}$把$\zeta$送到$\zeta^{-1}$，正是它的共轭复数（complex conjugate）。所以$\sigma_{-1}$就是取共轭复数。它做两遍是$e$，$\{e,\sigma_{-1}\}$是 2 个元素的子群，记作$H_1$。

从$H_1$起，反复用上面的引理，每次翻一倍，直到整个$G$：

$$
H_1\subset H_2\subset\dots\subset H_k=G,\qquad |H_i|=2^i.
$$

记${K_i=E^{H_i}}$。由[伽罗瓦基本定理](lesson:math.abstract-algebra.galois-correspondence#thm-galois-correspondence)，次序倒过来：

$$
\Q=K_k\subset K_{k-1}\subset\dots\subset K_1,\qquad [K_i:\Q]=\frac{2^k}{2^i}=2^{k-i}.
$$

所以每一层都是 2 次。$K_1$里的数，取共轭复数都不变，所以全是实数，下面的几层也就全是实数。

每一层都是添一个平方根。在$K_i$里取一个不在$K_{i+1}$里的数。它满足一个二次方程，系数在$K_{i+1}$里，判别式记作$d$。由求根公式，${K_i=K_{i+1}(\sqrt d)}$。

$\sqrt d$是实数，不是 0，所以${d>0}$。

最后，${2\cos\frac{2\pi}p=\zeta+\zeta^{-1}}$，$\sigma_{-1}$不动它，它在$K_1$里。[这样的一串域](lesson:math.abstract-algebra.constructibility#thm-constructible-tower)说明$\cos\frac{2\pi}p$可作图。[中心角的余弦有了，正$p$边形就作得出](lesson:math.abstract-algebra.constructibility#def-constructible-polygon)。
:::

读法：$p-1$是 2 的幂，群就能一半一半地减。减一半，域就开一次平方。

对照一下必要的那一半。[作得出，就要${p-1}$是 2 的幂](lesson:math.abstract-algebra.constructibility#thm-prime-polygon)，那里只数了:term[次数]{id="math.abstract-algebra.extension-degree"}。次数对了还不够，那一节第 6 题就有次数是 4、却作不出的数。费马素数过得了关，靠的是整个群的元素个数都是 2 的幂，中间的子群一层也不缺。

拿 17 走一遍，每一层是怎样的平方根，见例 2。

## 几何图像

![左右两张图。左图是子群：最上面是 S₃，左侧较高处是「转圈」，中间较低处并排是「不动 a」「不动 aω」「不动 aω²」，最下面是 e。右图是域，同一个位置上：最上面是 Q，左侧较高处是 Q(ω)，较低处并排是 Q(a)、Q(aω)、Q(aω²)，最下面是 E。两边的连线完全一样。从最上面到左侧的线标 2，从左侧到最下面的线标 3；从最上面到右侧三个的线标 3，从右侧三个到最下面的线标 2。最上面、左侧、最下面的加了框，右侧三个没有加框](cubic-lattices.svg)

这是${x^3-2}$的六行表，${a=\sqrt[3]2}$，${E=\Q(a,\omega)}$。左边是$S_3$的 6 个:term[子群]{id="math.abstract-algebra.subgroup"}，大的画在上面。右边是 6 个:term[域]{id="math.abstract-algebra.field"}，小的画在上面。同一个位置上的，互相对应。

标着「转圈」的，由$e$和两种转圈组成。线旁的数是倍数：左边是元素个数的几倍，右边是:term[次数]{id="math.abstract-algebra.extension-degree"}的几倍。三条并排的线倍数一样，只标了最外面的一条。从顶上走到底下，不管走哪条路，乘起来都是 6。

两张图的线一条不差，只是左边越往上越大，右边越往下越大。

加了框的，左边是:term[正规子群]{id="math.abstract-algebra.normal-subgroup"}，右边是$\Q$的:term[伽罗瓦扩张]{id="math.abstract-algebra.galois-extension"}。没有加框的三个域，就是转一圈会互相搬来搬去的那三个。

## 例题

### 例 1　不多不少十个域

求$\Q$和${E=\Q(\sqrt[4]2,i)}$之间的全部中间域，两头也算。哪些在$\Q$上是:term[伽罗瓦扩张]{id="math.abstract-algebra.galois-extension"}？

**为什么想到这么做**：$E$是${x^4-2}$的:term[分裂域]{id="math.abstract-algebra.splitting-field"}。[它的群是$D_4$](lesson:math.abstract-algebra.galois-groups)，那一节例 1 算过，正好 8 个元素。直接找域无从下手，数 8 个元素的群的:term[子群]{id="math.abstract-algebra.subgroup"}，做得完。

**推导**：记${a=\sqrt[4]2}$。取两个:term[自同构]{id="math.abstract-algebra.field-automorphism"}：

- $r$把$a$送到$ia$，虚数单位不动。四个根逆时针转$90^\circ$。
- $s$是取共轭复数。它不动$a$，把$i$变号。四个根上下翻。

8 个元素是$r^k$和$r^ks$，$k$取 0 到 3。乘积先做右边的，所以$r^ks$把$a$送到$i^ka$。带$s$的都把$i$变号，不带的都不动它。

**先数子群。** 元素个数只能是 1、2、4、8，两头各一个。

2 个元素的，由一个阶为 2 的元素给出。这样的元素是$r^2$和四个翻折，所以有 5 个。

4 个元素的，要是里面有阶为 4 的元素，就是$\langle r\rangle$。要是没有，除了$e$的三个元素里至少有两个翻折。两个不同的翻折相乘，是不等于$e$的旋转，阶又不是 4，只能是$r^2$。

所以它由$e$、$r^2$和两个翻折组成。里面有$s$，乘上$r^2$，就带上$r^2s$。有$rs$，就带上$r^3s$。四个翻折只能这样配成两对。

于是这样的子群有两个：$\{e,r^2,s,r^2s\}$和$\{e,r^2,rs,r^3s\}$。连上$\langle r\rangle$，4 个元素的有三个。一共${1+5+3+1=10}$个。

**再求:term[固定域]{id="math.abstract-algebra.fixed-field"}。** 找不动的数有个办法：把$a$在$H$下的像加起来。$H$的元素只会让各项换位置，和总不动。拿$\{e,rs\}$来说，$a$的两个像加起来，是${a+ia=(1+i)a}$。

它生成的域够不够大，要看:term[次数]{id="math.abstract-algebra.extension-degree"}。固定域是${8\div2=4}$次的。$(1+i)a$每用一次$r$就乘上一个$i$，四个像各不相同，所以它的次数至少是 4。正好，固定域就是$\Q((1+i)a)$。

加出来是 0 的时候，要换一个数。$r^2$把$a$送到$-a$，和是 0。换成平方，${a^2=\sqrt2}$不动。

可是$\Q(\sqrt2)$只有 2 次，$\{e,r^2\}$的固定域有 4 次，还差着。$r^2$也不动$i$。把它添上，$\Q(\sqrt2,i)$就是 4 次的，够了。

其余的都这样求，结果是

| 子群 | 固定域 | $\Q$上几次 |
| --- | --- | --- |
| $\{e\}$ | $E$ | 8 |
| $\{e,s\}$ | $\Q(a)$ | 4 |
| $\{e,r^2s\}$ | $\Q(ia)$ | 4 |
| $\{e,r^2\}$ | $\Q(\sqrt2,i)$ | 4 |
| $\{e,rs\}$ | $\Q((1+i)a)$ | 4 |
| $\{e,r^3s\}$ | $\Q((1-i)a)$ | 4 |
| $\{e,r^2,s,r^2s\}$ | $\Q(\sqrt2)$ | 2 |
| $\langle r\rangle$ | $\Q(i)$ | 2 |
| $\{e,r^2,rs,r^3s\}$ | $\Q(\sqrt2\,i)$ | 2 |
| $D_4$ | $\Q$ | 1 |

倒数第二行验一下。用一次$rs$，${\sqrt2=a^2}$变成${(ia)^2=-\sqrt2}$。虚数单位也变号。单个都动，积${\sqrt2\,i}$不动。

**哪些是伽罗瓦扩张。** 看哪些子群正规。4 个元素的三个，:term[指数]{id="math.abstract-algebra.index"}是 2，都正规。$r^2$和每个元素都能交换，$\{e,r^2\}$也正规。

剩下四个不正规。算得${rsr^{-1}=r^2s}$，所以$\{e,s\}$:term[共轭]{id="math.abstract-algebra.conjugate"}以后成了$\{e,r^2s\}$。同样$\{e,rs\}$成了$\{e,r^3s\}$。所以这四个域不是$\Q$的伽罗瓦扩张，另外六个是。

把结果画成两张图，画法和上面三次根的一样：

![左右两张图，各有四层。左图是子群：最上面是 D₄，第二层从左到右是 ⟨r², s⟩、⟨r⟩、⟨r², rs⟩，第三层是 ⟨s⟩、⟨r²s⟩、⟨r²⟩、⟨rs⟩、⟨r³s⟩，最下面是 e。右图是域，同一个位置上：最上面是 Q，第二层是 Q(√2)、Q(i)、Q(i√2)，第三层是 Q(a)、Q(ia)、Q(√2, i)、Q((1+i)a)、Q((1−i)a)，最下面是 E。两边的连线完全一样，第三层左右两头的四个子群和四个域没有加框，其余都加了框](lattices.svg)

尖括号表示生成的子群，例如$\langle r^2,s\rangle$就是由$r^2$和$s$生成的那一个。这回每条线都是 2 倍，所以没有标数。

**这意味着什么**：再挑多少个数也没有第 11 个。开头的${3-7\sqrt2\,i}$落在$\Q(\sqrt2\,i)$里。${\sqrt[4]2+i}$除了$e$谁都挪得动，它生成的就是整个$E$。

[正规扩张与可分扩张](lesson:math.abstract-algebra.galois-extensions)第 5 题里有两件像得出奇的事。一件在域里：${\Q\subset\Q(\sqrt2)\subset\Q(a)}$，一级一级都正规，合起来却不正规。一件在群里：

$$
\{e,s\}\ \subset\ \{e,r^2,s,r^2s\}\ \subset\ D_4.
$$

也是一级一级都正规，$\{e,s\}$在$D_4$里却不正规。

那里说，这不是碰巧。现在看得出来，它们本来就是一件事：群里这三个子群，从右往左，对应的正是那三个域。

### 例 2　高斯的正十七边形

$\cos\frac{2\pi}{17}$怎样写成平方根？[尺规作图问题](lesson:math.abstract-algebra.constructibility#def-fermat-prime)抄过高斯写出的那个式子。现在自己把它找出来。

**为什么想到这么做**：上面的证明已经指了路。$\Z_{17}^\times$有 16 个元素，找一串:term[子群]{id="math.abstract-algebra.subgroup"}，16、8、4、2，每减一半就解一个二次方程。每一层都像例 1 那样，把$\zeta$在子群下的像加起来，和就在:term[固定域]{id="math.abstract-algebra.fixed-field"}里。

**推导**：记${\zeta=e^{2\pi i/17}}$。先把 16 个指数排个好次序。从 1 起，每次乘 3，除以 17 取余数：

$$
1,\ 3,\ 9,\ 10,\ 13,\ 5,\ 15,\ 11,\ 16,\ 14,\ 8,\ 7,\ 4,\ 12,\ 2,\ 6.
$$

一个不重，再乘 3 又回到 1。所以每隔一个取一个，得到 8 个元素的子群。每隔三个取一个，得到 4 个元素的，就是 1、13、16、4。每隔七个取一个，得到 1 和 16，也就是$\pm1$。

高斯把下面这样的和叫作周期（period）。

**第一层，每隔一个取一个。** 两组各 8 个，和记作$A$和$B$：

$$
\begin{aligned}
A&=\zeta+\zeta^9+\zeta^{13}+\zeta^{15}+\zeta^{16}+\zeta^8+\zeta^4+\zeta^2,\\
B&=\zeta^3+\zeta^{10}+\zeta^5+\zeta^{11}+\zeta^{14}+\zeta^7+\zeta^{12}+\zeta^6.
\end{aligned}
$$

两个加起来是 16 个根全加，${A+B=-1}$。

乘起来有 64 项，每项是某个$\zeta^n$。没有一项是 1：两个指数要是互为相反数，它们就在同一组里，因为$-1$在 8 个元素的子群里。

16 个根各出现几次，不必真的去乘。$\sigma_3$把$A$、$B$对调，所以 64 项整个不变，只是换了位置。它又把每个$\zeta$换成$\zeta^3$，所以这两样的个数相同。

再用一次，$\zeta^9$也是这么多。照上面那一圈走下去，16 个根出现得一样多，各${64\div16=4}$次，${AB=-4}$。

所以$A$、$B$是${x^2+x-4=0}$的两个根。按一下计算器，正的是$A$：

$$
A=\frac{-1+\sqrt{17}}2,\qquad B=\frac{-1-\sqrt{17}}2.
$$

**第二层，每隔三个取一个。** $A$拆成两半，$B$也拆成两半。各取一半：

$$
u=\zeta+\zeta^{13}+\zeta^{16}+\zeta^4,\qquad w=\zeta^3+\zeta^5+\zeta^{14}+\zeta^{12}.
$$

$A$的另一半是${v=\zeta^9+\zeta^{15}+\zeta^8+\zeta^2}$。${u+v=A}$。$uv$有 16 项。拿$u$的指数 1、13、16、4 依次去加$v$的 9、15、8、2，除以 17 取余数，得到

$$
\begin{aligned}
&10,\ 16,\ 9,\ 3;\qquad 5,\ 11,\ 4,\ 15;\\
&8,\ 14,\ 7,\ 1;\qquad 13,\ 2,\ 12,\ 6.
\end{aligned}
$$

正好 16 个根各出现一次，所以${uv=-1}$。于是$u$、$v$是${x^2-Ax-1=0}$的根。

用$\sigma_3$作用一次，$u$变成$w$。同时$A$变成$B$，方程的系数跟着换。所以${x^2-Bx-1=0}$有一个根是$w$。把四个余弦加一加，$u$、$w$都是正的，所以都取正根：

$$
u=\frac{A+\sqrt{A^2+4}}2\approx2.0495,\qquad w=\frac{B+\sqrt{B^2+4}}2\approx0.3442.
$$

**第三层，每隔七个取一个。** $u$拆成${\zeta+\zeta^{16}=2\cos\frac{2\pi}{17}}$和${\zeta^4+\zeta^{13}=2\cos\frac{8\pi}{17}}$。和是$u$。积是

$$
(\zeta+\zeta^{16})(\zeta^4+\zeta^{13})=\zeta^5+\zeta^{14}+\zeta^3+\zeta^{12}=w.
$$

正好是上一层算好的。所以它们是${x^2-ux+w=0}$的两个根，大的那个是

$$
2\cos\frac{2\pi}{17}=\frac{u+\sqrt{u^2-4w}}2\approx1.8649.
$$

**和高斯的式子对上。** ${A^2=4-A}$，所以${A^2+4=8-A=\frac{17-\sqrt{17}}2}$。代进$u$，$w$同样做：

$$
4u=-1+\sqrt{17}+\sqrt{34-2\sqrt{17}},\qquad 4w=-1-\sqrt{17}+\sqrt{34+2\sqrt{17}}.
$$

把第三层$2\cos\frac{2\pi}{17}$的式子乘以 8：

$$
16\cos\frac{2\pi}{17}=4u+4\sqrt{u^2-4w}=4u+\sqrt{16u^2-64w}.
$$

$4u$就是高斯式子的第一行。

再看后一项。记${P=\sqrt{34-2\sqrt{17}}}$，${Q=\sqrt{34+2\sqrt{17}}}$，代进去展开：

$$
\begin{aligned}
16u^2&=52-4\sqrt{17}+2(\sqrt{17}-1)P,\\
64w&=-16-16\sqrt{17}+16Q.
\end{aligned}
$$

两边平方验得出，${(1+\sqrt{17})P=4Q}$。所以${(\sqrt{17}-1)P=4Q-2P}$。代进第一式，再相减：

$$
16u^2-64w=4\bigl(17+3\sqrt{17}-P-2Q\bigr).
$$

开平方，得到$2\sqrt{17+3\sqrt{17}-P-2Q}$，正是第二行。

**这意味着什么**：那一长串根号不是撞出来的。最里面的$\sqrt{17}$是第一层，往外两个根号是第二层，最外面的是第三层。子群减半三次，根号就套三层。

难的一步在排次序。照 3 的幂排成一圈，那一串子群就是隔一个、隔三个、隔七个地取。

## 常见误区

- 「:term[子群]{id="math.abstract-algebra.subgroup"}越大，对应的域越大。」正好反过来。换法越多，挪不动的数越少。最大的子群$G$，对应最小的域$F$。
- 「中间域$K$对应的子群是$\Gal(K/F)$。」对应的是$\Gal(E/K)$，不动$K$的那些。$\Gal(K/F)$说的是下半截，一般不是$G$的子群。$K/F$是:term[伽罗瓦扩张]{id="math.abstract-algebra.galois-extension"}时，它同构于:term[商群]{id="math.abstract-algebra.quotient-group"}$G/H$。
- 「两个子群元素一样多，对应的域就差不多。」它们的:term[次数]{id="math.abstract-algebra.extension-degree"}相同，脾气可以很不一样。例 1 里$\{e,r^2\}$和$\{e,s\}$都是 2 个元素。前一个对应的$\Q(\sqrt2,i)$是$\Q$的伽罗瓦扩张，后一个对应的$\Q(\sqrt[4]2)$不是。
