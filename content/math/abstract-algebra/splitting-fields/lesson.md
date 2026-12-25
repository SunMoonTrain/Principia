---
id: math.abstract-algebra.splitting-fields
title: |
  分裂域
goal: |
  会构造多项式的分裂域并求它的次数，证明同一个多项式的分裂域都同构，并用形式导数判断有没有重根。
prerequisites: [math.abstract-algebra.field-extensions]
minutes: 98
summary: |
  同一个多项式在同一个域上的分裂域，不计同构只有一个。
status: reviewed
---

## 这一节要回答的问题

$x^3-2$和$x^3-3x+1$都是三次的，在$\Q$上都不可约，各有三个根。

给$\Q$添上$\sqrt[3]2$，$x^3-2$的另外两个根还是没有。换成$x^3-3x+1$，同样添它的一个根$\alpha$。另外两个却自己到手了，${\alpha^2-2}$就是一个。

同样添一个根，为什么一个差得远，一个已经齐了？要把一个多项式的根添齐，到底得添多少？

## 讲解

### 添一个根，别的跟不跟着来

先看$x^3-2$。$\sqrt[3]2$是实数，$\Q(\sqrt[3]2)$里就全是实数。另外两个根是$\sqrt[3]2\,\omega$和$\sqrt[3]2\,\omega^2$，都不是实数。这里和后面，$\omega$都指$e^{2\pi i/3}$，也就是$\frac{-1+\sqrt3i}2$。

所以添了一个根，另外两个还在外面。

再看$x^3-3x+1$。设$\alpha$是它的一个根，则${\alpha^3-3\alpha=-1}$。把${\alpha^2-2}$代进去，展开：

$$
(\alpha^2-2)^3-3(\alpha^2-2)+1=\alpha^6-6\alpha^4+9\alpha^2-1=(\alpha^3-3\alpha)^2-1=0.
$$

它真的也是根。拿它再平方、再减 2，又得到一个根。只添一个$\alpha$，三个根都在$\Q(\alpha)$里。

${\alpha^2-2}$是从倍角公式来的：${\alpha=2\cos\theta}$时，${\alpha^2-2=4\cos^2\theta-2=2\cos2\theta}$。平方再减 2，就是把角翻倍。三个根各对应哪个角，例 1 里算。

两个多项式的:term[次数]{id="math.abstract-algebra.polynomial-degree"}（degree）一样，添齐要花的力气不一样。要说清楚这件事，先得有一个地方，让所有的根都在里面。

### 根可以造出来

上面的根都是复数，$\C$里现成就有。可是系数不一定是有理数。

在$\Z_3$里看$x^2+1$。0、1、2 代进去，依次得 1、2、2，没有根。

$\C$也帮不上忙。在$\Z_3$里${1+1+1=0}$，在$\C$里不是，两边的算术合不到一起。它的根该到哪里去找？

不用找，造一个就行。

::anchor{id="thm-adjoin-root"}
**定理（克罗内克，Leopold Kronecker）**　设$F$是:term[域]{id="math.abstract-algebra.field"}（field），${f\in F[x]}$，${\deg f\ge1}$。则有$F$的:term[扩张]{id="math.abstract-algebra.field-extension"}（field extension）$E$和${\alpha\in E}$，使${f(\alpha)=0}$，${E=F(\alpha)}$，并且${[E:F]\le\deg f}$。

:::proof
**证明**：$F[x]$是:term[唯一分解整环]{id="math.abstract-algebra.unique-factorization-domain"}（unique factorization domain），[见唯一分解整环](lesson:math.abstract-algebra.unique-factorization#thm-polynomial-ufd)。所以$f$有一个不可约的因式$g$。记${k=\deg g}$，则${1\le k\le\deg f}$。

令${E=F[x]/(g)}$。$g$不可约，[所以$E$是域](lesson:math.abstract-algebra.irreducibility#thm-irreducible-quotient-field)。

把$F$的元素送到它所在的类，[是单射，也是环同态](lesson:math.abstract-algebra.maximal-ideals#thm-polynomial-quotient)。所以$E$里有$F$的一份副本，看成一回事，就得到一个扩张。

记$\alpha$为$x$的类。那条定理还说，${g(\alpha)=0}$，并且$E$的每个元素恰有一种办法写成$1,\alpha,\dots,\alpha^{k-1}$的线性组合，系数取自原来的域。

所以${E=F(\alpha)}$，${[E:F]=k\le\deg f}$。$g$整除$f$，于是${f(\alpha)=0}$。
:::

读法：不必先知道根「在哪里」。多项式缺根，就造一个更大的域，让它有根。

拿$\Z_3$上的$x^2+1$来说，造出来的域里，元素都写成${a+b\alpha}$。算的时候见到$\alpha^2$，就换成$-1$，也就是 2。$a$、$b$各有 3 种，一共 9 个元素。

「次数不小于 1」不能省，非零的常数在哪里都没有根。

克罗内克 1887 年有一篇文章专讲怎样这样造根。在他以前，不少证明一开头就把$n$个根写下来，拿去加减乘除，却没有说它们在哪里。[刘维尔定理与代数基本定理](lesson:math.complex-analysis.liouville)第 8 题里，高斯不满的就是这个。有了这条定理，那样的开头就站得住了。

### 把根添齐

造出了一个根，还有别的。先说清楚什么叫「齐」。

::anchor{id="def-splits"}
设$E$是:term[域]{id="math.abstract-algebra.field"}$F$的:term[扩张]{id="math.abstract-algebra.field-extension"}，${f\in F[x]}$，${\deg f=n\ge1}$。若有${\alpha_1,\dots,\alpha_n\in E}$（可以有相同的）和${c\in F}$，使${f=c(x-\alpha_1)(x-\alpha_2)\cdots(x-\alpha_n)}$，就说$f$在$E$上分裂（splits）。

读法：到了$E$里，$f$全拆成了一次的。$c$就是$f$的首项系数。这时$f$在$E$里的根，恰好是$\alpha_1,\dots,\alpha_n$。因为$E$里几个数相乘得 0，总有一个是 0。

例如$x^2-2$在$\R$上分裂，在$\Q$上不分裂。

可是$\R$太大了。里面有$\pi$，有$\sqrt3$，和$x^2-2$都不相干。只要两个根和它们带来的东西，$\Q(\sqrt2)$就够。

::anchor{id="def-splitting-field"}
设$F$是域，${f\in F[x]}$，${\deg f=n\ge1}$，$E$是$F$的扩张。若$f$在$E$上分裂成${c(x-\alpha_1)\cdots(x-\alpha_n)}$，并且${E=F(\alpha_1,\dots,\alpha_n)}$，就说$E$是$f$在$F$上的:term[分裂域]{id="math.abstract-algebra.splitting-field"}（splitting field）。

读法：根都在里面，除了根带来的东西，别的一样也没有。

为什么要后一条：只要求「都在里面」，$\R$、$\C$都合格，就说不上添了多少。加上后一条，再问${[E:F]}$才有意思。

边界情况：

- $f$的根本来就都在$F$里，分裂域就是$F$自己，次数是 1。
- 说分裂域，要说在哪个域上。拿$x^2+1$来说，在$\Q$上的分裂域是$\Q(i)$。在$\R$上的却是$\C$。
- 分裂域不一定在$\C$里。刚才$\Z_3$上的$x^2+1$，造出来的那 9 个元素的域就是它的分裂域：另一个根是$-\alpha$，也在里面。

已经有一个大域$K$，$f$在$K$上分裂，就用不着造。取$K$里的那些根，$F(\alpha_1,\dots,\alpha_n)$就是一个分裂域。

例如$x^n-a$，$a$是不等于 0 的有理数，$n$是正整数。它的$n$个根就是[$a$的$n$次方根](lesson:math.complex-analysis.complex-roots#thm-nth-roots)。这些数在$\C$里现成就有。手边没有这样的大域，就一个一个地造。

::anchor{id="thm-splitting-exists"}
**定理**　设$F$是域，${f\in F[x]}$，${\deg f=n\ge1}$。则$f$在$F$上有分裂域$E$，并且可以使${[E:F]\le n!}$。

:::proof
**证明**：对$n$归纳，归纳的命题管所有的域$F$和所有的$n$次多项式。${n=1}$时，唯一的根在$F$里，取${E=F}$。

设${n\ge2}$。[先造一个根](lesson:math.abstract-algebra.splitting-fields#thm-adjoin-root)$\alpha_1$，记${F_1=F(\alpha_1)}$，则${[F_1:F]\le n}$。[有根就能提出一次因式](lesson:math.abstract-algebra.polynomial-rings#thm-root-factor)，所以在$F_1[x]$里${f=(x-\alpha_1)g}$。$g$的次数是$n-1$。

$g$的系数在$F_1$里，不一定在$F$里。好在归纳假设（induction hypothesis）管所有的域，也就管得到$F_1$。所以$g$在它上面有分裂域$E$，次数不超过$(n-1)!$。

到了$E$里，$f$也分裂了。$E$由$F_1$和$g$的根生成。换句话说，它由$F$和$f$的全部根生成，所以是$f$的分裂域。

再数次数。由[次数的乘法公式](lesson:math.abstract-algebra.field-extensions#thm-tower)，${[E:F]\le n\cdot(n-1)!=n!}$。
:::

读法：第一步至多花$n$，剩下$n-1$次的，再至多花$n-1$，一路乘下去。

$n!$只是上限。每添一个根，要是顺手带出了别的根，后面就省了。三次的上限是 6。例 1 会算出，$x^3-2$正好用到 6，$x^3-3x+1$只用到 3。

### 两个人各添各的

造:term[分裂域]{id="math.abstract-algebra.splitting-field"}时，先添哪个根，是随手挑的。甲先添$\sqrt[3]2$，乙先添$\sqrt[3]2\,\omega$，丙干脆不管$\C$，在纸上作商。三个人造出来的，还是一回事吗？

先动手走一遍。记${\alpha=\sqrt[3]2}$，${\beta=\sqrt[3]2\,\omega}$。甲和乙从同一个$\Q$出发，两边一级一级往上对。

**第一级。** 甲有$\Q(\alpha)$，乙有$\Q(\beta)$。甲的数都写成${a+b\alpha+c\alpha^2}$，乙的数都写成${a+b\beta+c\beta^2}$，系数都是有理数。

甲做乘法，只用到一条规矩：见到$\alpha^3$就换成 2。乙的规矩一模一样，见到$\beta^3$就换成 2。所以把$\alpha$换成$\beta$，甲的每一条等式都变成乙的一条对的等式。两边对上了。

甲的数全是实数，乙的除了有理数，没有一个是实数，道理留到后面说。只看加减乘除，这个差别一点也显不出来。

**第二级。** 甲把找到的根除掉，剩下一个二次式：

$$
x^3-2=(x-\alpha)(x^2+\alpha x+\alpha^2).
$$

乙那边，照刚才的换法，剩下的是${x^2+\beta x+\beta^2}$。甲的二次式拆不开，两个根都不是实数。所以乙的也拆不开，不然把拆法里的$\beta$换回$\alpha$，甲的就拆开了。

甲添上自己的二次式的一个根，乙添上自己的二次式的一个根，又对上了。这一步甲挑定一个根以后，乙有两个根可以拿来对，两种对法都行。

于是一共有${3\times2=6}$种对法。第一级$\alpha$可以对到三个根里的任何一个，第二级有 2 种。

再换成$x^3-3x+1$走一遍。第一级照样有 3 种，$\alpha$可以对到三个根里的任何一个。对定以后，${\alpha^2-2}$只能对到${\beta^2-2}$，两边的根同时齐了。没有第二级，一共只有 3 种。

所以次序不要紧，两边总能对上，对法还不止一种。这不是碰巧。下面把这架梯子写成定理，走法和刚才一样：一级一级往上，每一级都把两边的对应延长一点。

### 同构带着多项式走

第二级里，甲的多项式是${x^2+\alpha x+\alpha^2}$，乙的是${x^2+\beta x+\beta^2}$。它们不是同一个多项式，是「对应」的两个。把对应说清楚。

::anchor{id="def-transport"}
设$F$、$F'$是:term[域]{id="math.abstract-algebra.field"}，${\varphi:F\to F'}$是:term[环同构]{id="math.abstract-algebra.ring-isomorphism"}（ring isomorphism）。对${f=a_0+a_1x+\dots+a_nx^n\in F[x]}$，把系数逐个换掉，得到$F'[x]$里的多项式${\varphi(a_0)+\varphi(a_1)x+\dots+\varphi(a_n)x^n}$，记作$\varphi f$，叫作$f$经$\varphi$搬过去的多项式。

读法：$x$不动，只换系数。$F'$是另一个域，这里的撇和导数没有关系。

$\varphi$是恒等映射（identity map）时，${\varphi f=f}$。可是刚才的第二级里，$\varphi$把$\alpha$送到$\beta$，多项式就真的变了。所以要对一般的$\varphi$来说。

$\varphi$保持加法和乘法，多项式的系数又是由加法、乘法算出来的。所以${\varphi(f+g)=\varphi f+\varphi g}$，${\varphi(fg)=(\varphi f)(\varphi g)}$，次数也不变。

用$\varphi$的逆映射还能搬回来。所以$f$在自己的域上拆得开，当且仅当$\varphi f$在$F'$上拆得开。一个不可约，另一个也就不可约。

现在说第一级，添一个根时同构怎样延长。

::anchor{id="thm-extend-one-root"}
**引理**　设${\varphi:F\to F'}$是域之间的环同构，$E/F$、$E'/F'$是:term[扩张]{id="math.abstract-algebra.field-extension"}。${\alpha\in E}$在$F$上是代数的，:term[极小多项式]{id="math.abstract-algebra.minimal-polynomial"}（minimal polynomial）是$m$。(1) 若${\beta\in E'}$是$\varphi m$的根，则恰有一个环同构${\psi:F(\alpha)\to F'(\beta)}$，它在$F$上等于$\varphi$，并把$\alpha$送到$\beta$。(2) 若${\psi:F(\alpha)\to E'}$是:term[环同态]{id="math.abstract-algebra.ring-homomorphism"}（ring homomorphism），在$F$上等于$\varphi$，则$\psi(\alpha)$是$\varphi m$的根。

:::proof
**证明**：(1) $m$首一，在$F$上不可约。所以$\varphi m$首一，在$F'$上不可约。它以$\beta$为根，就是$\beta$在$F'$上的极小多项式。

由[单个代数元生成的域](lesson:math.abstract-algebra.field-extensions#thm-simple-algebraic)，把$g$的类送到$g(\alpha)$，是${F[x]/(m)\to F(\alpha)}$的环同构。同样${F'[x]/(\varphi m)\cong F'(\beta)}$。

搬过去再搬回来，$m$的倍数恰好对应$\varphi m$的倍数。所以把$g$的类送到$\varphi g$的类，是两个:term[商环]{id="math.abstract-algebra.quotient-ring"}（quotient ring）之间的环同构。三段接起来：

$$
F(\alpha)\ \cong\ F[x]/(m)\ \cong\ F'[x]/(\varphi m)\ \cong\ F'(\beta).
$$

它把$g(\alpha)$送到${(\varphi g)(\beta)}$。$g$取常数，看出它在$F$上等于$\varphi$。取${g=x}$，看出它把$\alpha$送到$\beta$。

只有一个：$F(\alpha)$的元素都写成$g(\alpha)$。常数和$\alpha$的去处都已经定了，加法、乘法又要保持。所以$g(\alpha)$只能送到${(\varphi g)(\beta)}$。

(2) 把$\psi$用在等式${m(\alpha)=0}$上，得${(\varphi m)(\psi(\alpha))=0}$。
:::

读法：要延长同构，只需给$\alpha$挑一个去处。去处必须是对应的那个多项式的根，挑哪个根都行。

**把$\varphi$延长成$F(\alpha)$到$E'$的环同态，有几种办法？多项式$\varphi m$在$E'$里有几个不同的根，就恰好有几种。**

(1) 说，每个根都给出一种。(2) 说，$\alpha$只能送到根上。去处一定，别的元素送到哪里也就定了，所以此外没有别的办法。

例如把$\Q(\sqrt[3]2)$搬进$\C$，有理数都不动。$x^3-2$在$\C$里有三个不同的根，所以有三种搬法。若要搬进$\R$，就只剩一种。

马上试一个。把$\Q(\sqrt2)$搬进$\Q(\sqrt3)$，有理数都不动，有几种搬法？两个域在$\Q$上的次数都是 2，先猜一个数。

照引理，要数的是${x^2-2}$在$\Q(\sqrt3)$里的根。里面的数都写成${a+b\sqrt3}$，两个系数是有理数。假如它的平方是 2，就有${a^2+3b^2+2ab\sqrt3=2}$。$\sqrt3$不是有理数，所以${ab=0}$。

剩下${a^2=2}$或${3b^2=2}$，有理数都做不到。一个根也没有，所以一种搬法也没有。次数相同帮不上忙，$\sqrt2$找不到地方落脚。

[域扩张与代数元](lesson:math.abstract-algebra.field-extensions)的误区里说过，这两个域之间没有环同构。这里数根，得到的是同一件事。

前面欠了一句：$\Q(\sqrt[3]2\,\omega)$里除了有理数，没有一个实数。里面的实数全体是一个中间域，次数整除 3，又不是整个域，所以次数是 1，只有$\Q$。

同构保住了每一条加减乘除的等式，没有保住「是不是实数」。

### 爬到顶

第一级会爬了。照样爬第二级、第三级，直到根都添齐。

::anchor{id="thm-isomorphism-extension"}
**定理（同构延拓定理，isomorphism extension theorem）**　设${\varphi:F\to F'}$是:term[域]{id="math.abstract-algebra.field"}之间的:term[环同构]{id="math.abstract-algebra.ring-isomorphism"}，${f\in F[x]}$，${\deg f\ge1}$。$E$是$f$在$F$上的:term[分裂域]{id="math.abstract-algebra.splitting-field"}，$E'$是$\varphi f$在$F'$上的分裂域。则有环同构${\sigma:E\to E'}$，它在$F$上等于$\varphi$。

:::proof
**证明**：[由有限个代数元生成的扩张是有限扩张](lesson:math.abstract-algebra.field-extensions#thm-finite-algebraic)，所以${[E:F]}$有限。对它归纳。归纳的命题是：**只要次数是$n$，不管底下是哪两个域、哪个同构，也不管是哪个多项式、哪两个分裂域，结论都成立。**

次数是 1 时，${E=F}$，$f$的根都在$F$里。设${f=c(x-a_1)\cdots(x-a_k)}$。搬过去，$\varphi f$是$\varphi(c)$和各个${x-\varphi(a_i)}$之积。

所以$\varphi f$的根都在$F'$里，${E'=F'}$。取${\sigma=\varphi}$。

设次数${n\ge2}$，比它小的次数结论都成立。$E$比底下的域大，所以$f$至少有一个根不在$F$里。取一个，记作$\alpha$。设它在$F$上的:term[极小多项式]{id="math.abstract-algebra.minimal-polynomial"}是$m$，$m$的次数不小于 2。

**右边也有根可以对。** ${f(\alpha)=0}$，所以$m$整除$f$。搬过去，$\varphi m$整除$\varphi f$。

$\varphi f$在$E'$上拆成了一次因式之积。$E'[x]$里分解是唯一的，所以它的因式$\varphi m$也拆成一次因式之积。于是$\varphi m$在$E'$里有根，取一个，记作$\beta$。

**上一级。** 由[添一个根的引理](lesson:math.abstract-algebra.splitting-fields#thm-extend-one-root)，有环同构${\psi:F(\alpha)\to F'(\beta)}$，在$F$上等于$\varphi$。

**剩下的路短了。** 底下换成$F(\alpha)$，$f$的分裂域还是$E$，因为它照样由那些根生成。同样，底下换成$F'(\beta)$，$\varphi f$的分裂域还是$E'$。$f$的系数在$F$里，所以${\psi f=\varphi f}$。

由[次数的乘法公式](lesson:math.abstract-algebra.field-extensions#thm-tower)，${[E:F(\alpha)]}$是$n$除以$\deg m$，变小了。归纳假设管所有的域和同构，所以对$\psi$这一级也能用。

用它，得到环同构${\sigma:E\to E'}$，它在$F(\alpha)$上等于$\psi$。在$F$上，$\psi$又等于$\varphi$，所以得到的同构在那里也等于它。
:::

读法：底下对得上，顶上就对得上。底层的同构，总能一路延长到分裂域。

归纳的命题为什么要说得这样宽？上了一级以后，底下的两个域都变大了，同构也从$\varphi$换成了$\psi$。命题要是只管「两边是同一个$F$，同构是恒等映射」，到第二级就用不上了，因为$\psi$已经不是恒等映射。

证明里还有两处是自己挑的。$\alpha$可以是$f$的任何一个不在$F$里的根。$\beta$可以是$\varphi m$在$E'$里的任何一个根。

所以不但能延长，还能指定把$\alpha$送到$\beta$。这一句后面会反复用到。

把$\varphi$取成恒等映射，就回答了甲、乙、丙的问题。

::anchor{id="thm-splitting-unique"}
**推论**　设$F$是域，${f\in F[x]}$，${\deg f\ge1}$。则$f$在$F$上的任意两个分裂域$E$、$E'$之间，有不动$F$的每个元素的环同构。所以不计同构，$f$在$F$上的分裂域只有一个，次数${[E:F]}$也只有一个值。

:::proof
**证明**：在[同构延拓定理](lesson:math.abstract-algebra.splitting-fields#thm-isomorphism-extension)里取${F'=F}$，$\varphi$取恒等映射，则${\varphi f=f}$。得到的$\sigma$不动$F$的元素，这就是要的同构。

系数取自$F$的线性组合，$\sigma$也保持。所以它把一组基送到一组基，两边维数相同。
:::

读法：根怎么造、按什么次序添，都不影响结果。「分裂域的次数」可以放心地说。

「只有一个」是不计同构的说法。例如$x^2+1$在$\Q$上，可以取$\Q(i)$。也可以取:term[商环]{id="math.abstract-algebra.quotient-ring"}${\Q[x]/(x^2+1)}$。两边的元素根本不是同一批东西，却都是分裂域。

要是事先取定一个大域，$f$在它上面分裂，那么在它里面，分裂域真的只有一个。那就是往$F$里添上$f$在大域里的全部根。所以说「$x^3-2$在$\C$里的分裂域」，指的是一个确定的域。

两个分裂域之间的同构却常常不止一个。前面数过，$x^3-2$有 6 个，$x^3-3x+1$有 3 个。这些同构有几个、合起来是什么，是[伽罗瓦群](lesson:math.abstract-algebra.galois-groups)要讲的事。

### 不取极限的导数

$x^3-2$有三个不同的根。${(x-1)^2(x+2)}$也是三次的，1 却占了两个位置。数对法的时候，要数的是不同的根，所以得知道有没有根重复。

::anchor{id="def-multiple-root"}
设$F$是:term[域]{id="math.abstract-algebra.field"}，${f\in F[x]}$不是$0$，$\alpha$是$f$在$F$的某个扩张里的根。若$(x-\alpha)^2$整除$f$，就说$\alpha$是$f$的重根（multiple root）；不然就说它是单根（simple root）。

读法：重根就是在一次因式里出现了不止一回的根。

根写得出来，看一眼就知道有没有重复。写不出来呢？例如$x^5-x-1$，它的根没有现成的式子可用。

微积分里有一个线索：曲线在重根处和横轴相切，导数也是 0。可是切线、极限都要实数。在$\Z_3$里，没有「越来越近」这回事。

好在多项式的导数算到最后只剩一条规矩，$x^k$变成$kx^{k-1}$。这条规矩里没有极限，直接拿它当定义。

::anchor{id="def-formal-derivative"}
设$F$是域，${f=a_0+a_1x+a_2x^2+\dots+a_nx^n\in F[x]}$。多项式${a_1+2a_2x+\dots+na_nx^{n-1}}$叫作$f$的:term[形式导数]{id="math.abstract-algebra.formal-derivative"}（formal derivative），记作$f'$。这里$ka_k$指$k$个$a_k$相加。常数的形式导数是$0$。

读法：照着求导的规矩改写系数，不问变化率。系数是实数时，它就是平常的导数。

边界情况：在$\Z_3$上，$x^3$的形式导数是${3x^2=0}$。不是常数的多项式，形式导数也可能是 0。平常的导数没有这种事。

规矩是照搬来的，求导的法则却要重新证，因为从前的证明用了极限。

::anchor{id="thm-formal-derivative-rules"}
**定理**　设$F$是域，${f,g\in F[x]}$，${c\in F}$。则${(f+g)'=f'+g'}$，${(cf)'=cf'}$，${(fg)'=f'g+fg'}$。

:::proof
**证明**：前两条，逐项比较系数就看得出来。

第三条。由前两条，$f$拆成几项之和时，等式两边都跟着拆开，$g$也一样。所以只要对${f=ax^i}$、${g=bx^j}$验证。左边是

$$
(ab\,x^{i+j})'=(i+j)\,ab\,x^{i+j-1}.
$$

右边是${i\,ab\,x^{i+j-1}+j\,ab\,x^{i+j-1}}$，和左边一样。$i$或$j$是 0 时，对应的那一项是 0，等式照样成立。
:::

例如${\bigl((x-\alpha)^2\bigr)'=2(x-\alpha)}$，由第三条马上得到。

### 不求根，判断有没有重根

::anchor{id="thm-repeated-root"}
**定理**　设$F$是:term[域]{id="math.abstract-algebra.field"}，${f\in F[x]}$，${\deg f\ge1}$，$E$是$f$在$F$上的:term[分裂域]{id="math.abstract-algebra.splitting-field"}。则$f$在$E$里有重根，当且仅当$f$与它的:term[形式导数]{id="math.abstract-algebra.formal-derivative"}$f'$的:term[最大公因式]{id="math.abstract-algebra.polynomial-gcd"}（greatest common divisor of polynomials）$\gcd(f,f')$的:term[次数]{id="math.abstract-algebra.polynomial-degree"}不小于$1$。

:::proof
**证明**：[最大公因式在$F[x]$里求、在$E[x]$里求，得到的是同一个](lesson:math.abstract-algebra.polynomial-rings#thm-gcd-larger-field)。记它为$d$。

设$\alpha$是重根，${f=(x-\alpha)^2g}$。由乘积的法则，

$$
f'=2(x-\alpha)g+(x-\alpha)^2g'=(x-\alpha)\bigl(2g+(x-\alpha)g'\bigr).
$$

所以${x-\alpha}$同时整除$f$和$f'$，也就整除它们的最大公因式。$d$的次数不小于 1。

反过来，设${\deg d\ge1}$。$f$在$E$上是一次因式之积，$d$是它的因式，所以也是。于是$d$在$E$里有根，取一个，记作$\alpha$。它也是$f$和$f'$的根。

写${f=(x-\alpha)g}$，则${f'=g+(x-\alpha)g'}$。把$\alpha$代进去，得${g(\alpha)=f'(\alpha)=0}$。所以$g$里还提得出一个${x-\alpha}$，$\alpha$是重根。
:::

读法：重根就是$f$和$f'$共有的根。要紧的是，最大公因式用辗转相除就求得出，系数一直在$F$里。一个根也不用知道。

拿${f=x^5-x-1}$来试，系数取有理数。${f'=5x^4-1}$。先消掉最高次项：

$$
5f-xf'=(5x^5-5x-5)-(5x^5-x)=-4x-5.
$$

两个多项式要是有公共的根，它也是${-4x-5}$的根，只能是$-\frac54$。可${f'(-\frac54)=\frac{3125}{256}-1\ne0}$。所以没有重根，五个根各不相同。它们是什么数，一个也没有写出来。

:term[不可约多项式]{id="math.abstract-algebra.irreducible-polynomial"}（irreducible polynomial）更省事。系数在$\Q$里时，连辗转相除也不用做。

::anchor{id="thm-irreducible-char-zero"}
**推论**　设域$F$的:term[特征]{id="math.abstract-algebra.characteristic"}（characteristic）是$0$，${f\in F[x]}$在$F$上不可约，次数是$n$。则$f$在分裂域里没有重根，恰有$n$个不同的根。

:::proof
**证明**：设$f$的首项系数是$a_n$。$f'$的$x^{n-1}$项的系数是$na_n$。特征是 0，${n\ge1}$，所以${na_n\ne0}$。于是$f'$不是 0，次数是$n-1$。

看最大公因式的次数。它整除$f$，而$f$不可约，所以次数是 0 或$n$。它又整除$f'$，次数不会超过$n-1$。所以次数是 0，没有重根。
:::

读法：特征是 0 时，拆不开的多项式，根也不会重复。

放回梯子上看：特征是 0 时，要添的$\alpha$的:term[极小多项式]{id="math.abstract-algebra.minimal-polynomial"}是几次，右边就正好有几个根可对。

「特征是 0」用在哪里？用在${na_n\ne0}$。特征是素数$p$时，次数若是$p$的倍数，$na_n$就是 0。$f'$甚至可能整个是 0，证明断在这里。

真有不可约却有重根的，例子见[正规扩张与可分扩张](lesson:math.abstract-algebra.galois-extensions)。

## 几何图像

![两架梯子并排。左边一架是 x 的立方减 2，有三级：最下面两边都是有理数域，中间左边是有理数域添 α，右边是有理数域添 β，最上面左边是有理数域添 α 和 ω，右边是有理数域添 β 和 ω。下面一级旁边写着右边有 3 个根可对，上面一级旁边写着右边有 2 个根可对，底下写着一共 3 乘 2 等于 6 种。右边一架是 x 的立方减 3x 加 1，只有两级：最下面两边都是有理数域，上面左边是有理数域添 α，右边是有理数域添 β，旁边写着右边有 3 个根可对，上面写着根已经齐了，底下写着一共 3 种](ladders.svg)

每架梯子的左边是甲，右边是乙，横档是两边之间的:term[环同构]{id="math.abstract-algebra.ring-isomorphism"}。从下往上爬，每上一级，就把下面那根横档延长成上面这一根。

$\alpha$是甲先添的根，$\beta$是乙先添的根，都取自这架梯子自己的多项式。每一级旁边写着右边有几个根可对，也就是有几种延长的办法。

左边一架爬两级，${3\times2=6}$种。右边一架爬一级就到顶，只有 3 种。

## 例题

### 例 1　添齐两个三次多项式

求下面两个多项式在$\Q$上的:term[分裂域]{id="math.abstract-algebra.splitting-field"}和:term[扩张的次数]{id="math.abstract-algebra.extension-degree"}（degree of an extension）。

(1) $x^3-2$。

(2) $x^3-3x+1$。求出三个根，再用一个根写出另外两个。

**为什么想到这么做**：先添一个根，把它除掉，剩下一个二次式。二次式的根由求根公式管着，只看判别式在已有的域里是不是平方数。是平方数，另外两个根就跟着来。不是，就要再添一次。

**推导**：(1) 三个根是$\sqrt[3]2$、$\sqrt[3]2\,\omega$、$\sqrt[3]2\,\omega^2$。含有它们的域，含有两个根的商$\omega$。反过来，有了$\sqrt[3]2$和$\omega$，三个根都有了。所以分裂域是$\Q(\sqrt[3]2,\omega)$。

$x^3-2$由:term[艾森斯坦判别法]{id="math.abstract-algebra.eisenstein-criterion"}（Eisenstein's criterion）（素数取 2）不可约，所以${[\Q(\sqrt[3]2):\Q]=3}$。$\omega$是${x^2+x+1}$的根，又不是实数，所以不在$\Q(\sqrt[3]2)$里，这一步的次数是 2。总次数是${3\times2=6}$。

(2) 有理根只可能是$\pm1$，代进去得$-1$和$3$，都不是根。三次多项式没有有理根就不可约。设$\alpha$是一个根，${[\Q(\alpha):\Q]=3}$。除掉${x-\alpha}$：

$$
x^3-3x+1=(x-\alpha)(x^2+\alpha x+\alpha^2-3).
$$

二次式的判别式是${\alpha^2-4(\alpha^2-3)=12-3\alpha^2}$。它在$\Q(\alpha)$里是不是平方数？首一的二次式，判别式就是两根之差的平方。所以先找这两个根。

讲解里验过，${\alpha^2-2}$也是根。它不等于$\alpha$，不然$\alpha$就满足一个二次方程，次数到不了 3。原来的三次式没有$x^2$项，所以三个根的和是 0。剩下的两个根就是

$$
\alpha^2-2,\qquad 2-\alpha-\alpha^2.
$$

两个根相减，差是${2\alpha^2+\alpha-4}$。所以

$$
12-3\alpha^2=(2\alpha^2+\alpha-4)^2.
$$

直接验算一遍。右边展开，用${\alpha^3=3\alpha-1}$、${\alpha^4=3\alpha^2-\alpha}$：

$$
\begin{aligned}
(2\alpha^2+\alpha-4)^2&=4\alpha^4+4\alpha^3-15\alpha^2-8\alpha+16\\
&=(12\alpha^2-4\alpha)+(12\alpha-4)-15\alpha^2-8\alpha+16\\
&=12-3\alpha^2.
\end{aligned}
$$

真的是平方数，不必再添。三个根都在$\Q(\alpha)$里，所以分裂域就是$\Q(\alpha)$，次数是 3。

三个根是什么数？令${\alpha=2\cos\theta}$。由三倍角公式，${\alpha^3-3\alpha=2\cos3\theta}$，它要等于$-1$，所以${\cos3\theta=-\frac12}$。下面三个角都行：

$$
2\cos40^\circ\approx1.532,\quad 2\cos80^\circ\approx0.347,\quad 2\cos160^\circ\approx-1.879.
$$

**这意味着什么**：平方减 2 就是把角翻倍。从$40^\circ$起，翻一次、两次，得到另外两个角。再翻一次是$320^\circ$，余弦又和$40^\circ$的一样。三个根首尾相接转成一圈，抓住一个，就带出全部。

$x^3-2$的三个根没有这样的关系。知道一个，另外两个还是分不清谁是谁，得多添一次。

### 例 2　两个六次多项式

$x^6-1$和$x^6-2$在$\Q$上的:term[分裂域]{id="math.abstract-algebra.splitting-field"}，:term[扩张的次数]{id="math.abstract-algebra.extension-degree"}各是几？

**为什么想到这么做**：六次的上限是${6!=720}$，离答案可能很远。先把根全写出来，看它们由哪几个数带出来，再一层一层地添。

**推导**：$x^6-1$的根是 6 次单位根（root of unity），相邻两个差$60^\circ$。它们恰是$\pm1$、$\pm\omega$、$\pm\omega^2$，添一个数就都有了。所以分裂域是$\Q(\omega)$。$\omega$是${x^2+x+1}$的根，不是有理数，所以次数是 2。

$x^6-2$的根是$\sqrt[6]2$乘上这 6 个单位根。分裂域含有$\sqrt[6]2$，也含有两个根的商$\omega$。反过来，有了这两个，根就齐了。所以它是$\Q(\sqrt[6]2,\omega)$。

$x^6-2$由:term[艾森斯坦判别法]{id="math.abstract-algebra.eisenstein-criterion"}（素数取 2）不可约，${[\Q(\sqrt[6]2):\Q]=6}$。这个域里全是实数，$\omega$不在里面，再添它是 2 次。总次数是${6\times2=12}$。

**这意味着什么**：都是六次的，一个只要 2，一个要 12，离 720 都很远。决定次数的，是根和根之间有多少关系。$x^6-1$的根，定下一个$\omega$就都有了。$x^6-2$的根，两两的比值全在$\Q(\omega)$里，所以定下一个根和$\omega$，别的都定了。

## 常见误区

- 「$n$次多项式的:term[分裂域]{id="math.abstract-algebra.splitting-field"}是$n$次扩张。」不对。$x^3-2$是 6 次，$x^6-1$是 2 次。$n!$是上限，不是答案。
- 「:term[不可约多项式]{id="math.abstract-algebra.irreducible-polynomial"}添了一个根，别的根就跟着来。」$x^3-3x+1$是这样，$x^3-2$不是。要看剩下的因式在新的域里拆不拆得开。
- 「求导总得取极限。」多项式的:term[形式导数]{id="math.abstract-algebra.formal-derivative"}是照规矩改写系数，在哪个域上都能做。它不再表示变化率，判断重根却照样管用。
