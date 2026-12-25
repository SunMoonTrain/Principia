---
id: math.abstract-algebra.galois-extensions
title: |
  正规扩张与可分扩张
goal: |
  会判断扩张是否正规、是否可分，并证明伽罗瓦扩张的伽罗瓦群的阶等于扩张的次数。
prerequisites: [math.abstract-algebra.galois-groups]
minutes: 98
summary: |
  有限扩张正规又可分，自同构的个数才正好等于次数。
status: reviewed
---

## 这一节要回答的问题

$\Q(\sqrt2,\sqrt3)$在$\Q$上是 4 次的，:term[自同构]{id="math.abstract-algebra.field-automorphism"}（automorphism）正好 4 个。

$\Q(\sqrt[3]2)$在$\Q$上是 3 次的，自同构却只有一个，就是什么都不动。照:term[扩张的次数]{id="math.abstract-algebra.extension-degree"}（degree of an extension）算，少了两个。

不是数漏了。那么少掉的两个到哪里去了？什么样的扩张，一个也不会少？

## 讲解

### 走到外面去的两个

先把手里数过的摆在一起。记${\omega=e^{2\pi i/3}}$。除了第五行，:term[自同构]{id="math.abstract-algebra.field-automorphism"}的个数都是[伽罗瓦群](lesson:math.abstract-algebra.galois-groups)那一节数好的。

| 域 | $\Q$上几次 | 自同构有几个 |
| --- | --- | --- |
| $\Q(\sqrt2)$ | 2 | 2 |
| $\Q(\sqrt2,\sqrt3)$ | 4 | 4 |
| $\Q(\sqrt[3]2)$ | 3 | 1 |
| $\Q(\sqrt[3]2,\omega)$ | 6 | 6 |
| $\Q(\sqrt[4]2)$ | 4 | 2 |
| $\Q(\sqrt[4]2,i)$ | 8 | 8 |

第五行现数一次。${x^4-2}$的四个根里，只有$\pm\sqrt[4]2$是实数，所以$\sqrt[4]2$在这个域里只有两个去处。

两列有时相等，有时右边小。右边大的，一行也没有。

盯住$\Q(\sqrt[3]2)$。自同构要把这个域搬回它自己。把要求放宽一点，只要求搬进$\C$：保持加法和乘法，有理数不动，落在哪里不管。

[分裂域](lesson:math.abstract-algebra.splitting-fields#thm-extend-one-root)那一节数过，这样的搬法恰有三种，因为${x^3-2}$在$\C$里有三个不同的根。一种一种地看，$\sqrt[3]2$和它的平方$\sqrt[3]4$各搬到了哪里：

| 搬法 | $\sqrt[3]2$送到 | $\sqrt[3]4$送到 |
| --- | --- | --- |
| 第一种 | $\sqrt[3]2$ | $\sqrt[3]4$ |
| 第二种 | $\sqrt[3]2\,\omega$ | $\sqrt[3]4\,\omega^2$ |
| 第三种 | $\sqrt[3]2\,\omega^2$ | $\sqrt[3]4\,\omega$ |

只有第一种落回原地。$\Q(\sqrt[3]2)$里全是实数，后两种却把$\sqrt[3]2$搬成了不是实数的数。少掉的两个没有消失，它们走到外面去了。

再看$\Q(\sqrt2,\sqrt3)$。$\sqrt2$、$\sqrt3$怎样变号，都还在这个域里面，想走也走不出去。所以一个不少。

于是数自同构可以分两步：先数全部的搬法，再看有几种落回原地。先管第一步，搬法最多有几种？

### 搬法不会比次数多

::anchor{id="thm-automorphism-bound"}
**定理**　设${\varphi:F\to F'}$是:term[域]{id="math.abstract-algebra.field"}（field）之间的:term[环同构]{id="math.abstract-algebra.ring-isomorphism"}（ring isomorphism），$E/F$是:term[有限扩张]{id="math.abstract-algebra.finite-extension"}（finite extension），$E'/F'$是:term[域扩张]{id="math.abstract-algebra.field-extension"}（field extension）。则在$F$上等于$\varphi$的:term[环同态]{id="math.abstract-algebra.ring-homomorphism"}（ring homomorphism）${E\to E'}$至多有$[E:F]$个。特别地，${|\Gal(E/F)|\le[E:F]}$。

:::proof
**证明**：对$[E:F]$归纳，归纳的命题管所有的域和所有的$\varphi$。次数是 1 时，${E=F}$，只有$\varphi$自己。

设次数${n\ge2}$，比它小的都成立。取一个不在$F$里的${\alpha\in E}$。设它在$F$上的:term[极小多项式]{id="math.abstract-algebra.minimal-polynomial"}（minimal polynomial）是$m$，次数是$d$。$\alpha$不在$F$里，所以${d\ge2}$。

先看第一级，把$\varphi$延长到$F(\alpha)$。[$\varphi m$在$E'$里有几个不同的根，就有几种办法](lesson:math.abstract-algebra.splitting-fields#thm-extend-one-root)。[根不会比次数多](lesson:math.abstract-algebra.polynomial-rings#thm-root-count)，所以至多$d$种。

再往上爬。取定其中一种$\psi$，设它把$\alpha$送到$\beta$。它是$F(\alpha)$到$F'(\beta)$的环同构。

${[E:F(\alpha)]=\frac nd}$，比$n$小。由归纳假设（induction hypothesis），$\psi$至多有$\frac nd$种办法延长到$E$。

每个${E\to E'}$的同态，都先在$F(\alpha)$上走了某一种$\psi$。所以总数不超过${d\cdot\frac nd=n}$。

最后取${F'=F}$、${E'=E}$，$\varphi$取恒等映射（identity map）。$\Gal(E/F)$的元素都在这些同态里面，所以也不超过$n$个。
:::

读法：一级一级往上爬，每一级的去处不会比这一级的次数多，乘起来就不会比总次数多。

定理只对有限扩张说。次数是无穷时，也就没有上限可谈。

拿$\Q(\sqrt[4]2,i)$走一遍。第一级添$\sqrt[4]2$，次数是 4，有 4 个去处。第二级添$i$，次数是 2，有 2 个去处。两级都用满了，得到 8 个。

证明还说清了少掉的只能坏在哪里。每一级有$d$次，该有$d$个去处。不够$d$个，只有两种可能：

- **缺根。** $\varphi m$的根没有都在$E'$里。$\Q(\sqrt[3]2)$就是这样。
- **重根。** 根都在，有几个却重在了一起，数不出$d$个不同的来。

第二种还没有见过。两种毛病分开治，先治缺根。

### 要来就全来

$\Q(\sqrt[3]2)$里，${x^3-2}$来了一个根，另外两个没有来。$\Q(\sqrt2,\sqrt3)$里会不会也有这种事？${x^2-2}$、${x^2-3}$的根都来齐了。可是还有许许多多别的多项式，也有根在这个域里。

先给「要来就全来」起个名字。

::anchor{id="def-algebraic-extension"}
设$E/F$是:term[域扩张]{id="math.abstract-algebra.field-extension"}。若$E$的每个元素在$F$上都是:term[代数的]{id="math.abstract-algebra.algebraic-element"}（algebraic），就说$E/F$是代数扩张（algebraic extension）。

[有限扩张都是代数扩张](lesson:math.abstract-algebra.field-extensions#thm-finite-algebraic)。反过来不对，全体:term[代数数]{id="math.abstract-algebra.algebraic-number"}（algebraic number）在$\Q$上就不是有限的。

::anchor{id="def-normal-extension"}
设$E/F$是代数扩张。若$F[x]$里的每个:term[不可约多项式]{id="math.abstract-algebra.irreducible-polynomial"}（irreducible polynomial），只要在$E$里有一个根，就在$E$上分裂成一次因式之积，就说$E/F$是:term[正规扩张]{id="math.abstract-algebra.normal-extension"}（normal extension）。

读法：同一个不可约多项式的根，要么一个也不来，要来就全来。

为什么说「不可约」：${(x^2-2)(x^2-3)}$在$\Q(\sqrt2)$里来了两个根，另外两个没来。这不怪$\Q(\sqrt2)$，$\sqrt2$和$\sqrt3$本来就不是一伙的。

边界情况：${E=F}$时正规，因为在$F$里有根的不可约多项式只能是一次的。

「正规」要说在哪个域上。$\Q(\sqrt[4]2)$在$\Q$上不正规，${x^4-2}$的四个根只来了两个。

说一个扩张不正规，拿一个多项式就够。说它正规，照定义却要查无穷多个多项式，查不完。好在不用查。

::anchor{id="thm-normal-splitting"}
**定理**　设$E/F$是:term[有限扩张]{id="math.abstract-algebra.finite-extension"}。则$E/F$正规，当且仅当$E$是$F[x]$里某个:term[次数]{id="math.abstract-algebra.polynomial-degree"}（degree）不小于$1$的多项式在$F$上的:term[分裂域]{id="math.abstract-algebra.splitting-field"}（splitting field）。

:::proof
**证明**：先设$E/F$正规。取$E$在$F$上的一组基$\alpha_1,\dots,\alpha_k$，整个域由它们生成。设$\alpha_i$的:term[极小多项式]{id="math.abstract-algebra.minimal-polynomial"}是$m_i$。它不可约，在$E$里有根，所以在$E$上分裂。

令${f=m_1m_2\cdots m_k}$。它也在$E$上分裂。它的根里有全部$\alpha_i$，所以由$F$和这些根生成的就是$E$。$E$是$f$的分裂域。

反过来，设$E$是$f$在$F$上的分裂域。任取$F[x]$里的不可约多项式$g$。设它在$E$里有根$\beta$。

[到更大的域里把$g$的根添齐](lesson:math.abstract-algebra.splitting-fields#thm-splitting-exists)，这个大域记作$L$，${E\subseteq L}$。任取$g$在$L$里的一个根$\gamma$。要证的是，它其实已经在$E$里。

两个根属于同一个不可约多项式。由[添一个根的引理](lesson:math.abstract-algebra.splitting-fields#thm-extend-one-root)，有:term[环同构]{id="math.abstract-algebra.ring-isomorphism"}${\psi:F(\beta)\to F(\gamma)}$。它不动$F$，把$\beta$送到$\gamma$。

底下换成$F(\beta)$，$f$的分裂域还是$E$。底下换成$F(\gamma)$，再把$f$的根添进去，得到的是$E(\gamma)$。所以$f$在$F(\gamma)$上的分裂域就是它。

$\psi$不动$f$的系数。由[同构延拓定理](lesson:math.abstract-algebra.splitting-fields#thm-isomorphism-extension)，$\psi$延长成环同构${\sigma:E\to E(\gamma)}$。

$\sigma$不动$F$，所以把$f$的根送到它的根。这些根全在$E$里，$E$又由它们和底下的$F$生成。所以$\sigma$的像落在$E$里。${\gamma=\sigma(\beta)}$在像里，也就在$E$里。
:::

读法：只要为一个多项式把根添齐了，对每个不可约多项式就都合格。

再说一遍证明的窍门。$\gamma$要是在外面，就有一种搬法把$\beta$搬到外面。可是$E$由$f$的根撑起来，那些根怎么搬都在里面，整个$E$也就搬不出去。

用一用。$\Q(\sqrt2,\sqrt3)$是${(x^2-2)(x^2-3)}$的分裂域，所以正规。随便从里面挑一个数，例如${\sqrt2+\sqrt3}$，[它的极小多项式是](lesson:math.abstract-algebra.field-extensions)${x^4-10x^2+1}$。不必去解，就知道另外三个根也都在里面。

「有限」在这里不能省。一个多项式只有有限个根，由它们生成的扩张总是有限的。

缺根的，补上就行。$\Q(\sqrt[3]2)$添上$\omega$，就成了${x^3-2}$的分裂域，走到外面去的两个也有地方落脚了。那么是不是把根添齐，自同构的个数就一定等于次数？

### 根重在一起

在$\Q$上是的。换一个域，会出一件怪事。先在小的地方动手。

从$\Z_3$出发，再添一个字母$t$。$t$和$\Z_3$里的数没有关系，只能照字母来算。拿$t$的多项式作分子、分母，全体有理式组成一个:term[域]{id="math.abstract-algebra.field"}，记作$F$。

它就是$\Z_3[t]$的:term[分式域]{id="math.abstract-algebra.fraction-field"}（field of fractions），见[整环与域](lesson:math.abstract-algebra.integral-domains#def-fraction-field)。

看$F[x]$里的多项式${x^3-t}$。造一个根$\alpha$，则${\alpha^3=t}$。展开：

$$
(x-\alpha)^3=x^3-3\alpha x^2+3\alpha^2x-\alpha^3.
$$

这里${3=0}$，中间两项没有了，剩下${x^3-\alpha^3=x^3-t}$。所以三个根是同一个$\alpha$。

这不奇怪，$(x-1)^3$的三个根也重在一起。奇怪的是下面这一条：在$F$上，${x^3-t}$拆不开。

::anchor{id="thm-inseparable-example"}
**定理**　设$p$是素数，$F$是$\Z_p[t]$的分式域。则${x^p-t}$在$F$上不可约，它在:term[分裂域]{id="math.abstract-algebra.splitting-field"}里等于$(x-\alpha)^p$，只有$\alpha$一个不同的根。

:::proof
**证明**：设$\alpha$是${x^p-t}$在分裂域$E$里的一个根。$E[x]$的:term[特征]{id="math.abstract-algebra.characteristic"}（characteristic）是$p$。所以[和的$p$次方等于$p$次方的和](lesson:math.abstract-algebra.integral-domains#thm-freshman-dream)，差也一样：

$$
(x-\alpha)^p=x^p-\alpha^p=x^p-t.
$$

（${p=2}$时，${\alpha^2=-\alpha^2}$，等式照样对。）后一半证完了。

**$t$不是$F$里的$p$次方。** 假如${t=\frac{a^p}{b^p}}$，分子、分母来自$\Z_p[t]$里不为 0 的多项式。去分母，得${tb^p=a^p}$。[比较两边的次数](lesson:math.abstract-algebra.polynomial-rings#thm-degree-product)：

$$
1+p\deg b=p\deg a.
$$

1 就该是$p$的倍数，不可能。所以$\alpha$不在$F$里。

**不可约。** 假如${x^p-t}$在$F$上拆得开，它就有一个首一的因式$g$。设$g$是$k$次的，${1\le k\le p-1}$。到了$E[x]$里，$g$是$(x-\alpha)^p$的因式。

[$E[x]$里分解是唯一的](lesson:math.abstract-algebra.unique-factorization#thm-polynomial-ufd)，所以${g=(x-\alpha)^k}$。它的$x^{k-1}$项的系数是$-k\alpha$，这个数应当在$F$里。

${1\le k\le p-1}$，所以$k$在$F$里不是 0，除得过去。于是$\alpha$在$F$里，矛盾。
:::

读法：$p$个根叠成了一个，可是站在$F$里看，它是拆不开的$p$次多项式。

现在数$F(\alpha)$的:term[自同构]{id="math.abstract-algebra.field-automorphism"}。它在$F$上是$p$次的。${x^p-t}$的根一个不缺，全在里面，它就是分裂域，所以正规。

可是$\alpha$只有自己一个去处，自同构只有$e$。放宽一点，搬到更大的域里去呢？那里也只有这一个根，还是一种搬法。

和$\Q(\sqrt[3]2)$比一比。那边少掉的走到了外面，补上根就回来。这边是$p$个去处并成了一个，补什么都没有用。

所以得另外起一个名字，把这种情形挡在外面。

::anchor{id="def-separable"}
设$F$是域，$F[x]$里的:term[不可约多项式]{id="math.abstract-algebra.irreducible-polynomial"}若在分裂域里没有重根，就说它是可分的（separable）。设$E/F$是代数扩张，若$E$的每个元素在$F$上的:term[极小多项式]{id="math.abstract-algebra.minimal-polynomial"}都是可分的，就说$E/F$是:term[可分扩张]{id="math.abstract-algebra.separable-extension"}（separable extension）。

读法：同一个不可约多项式的根，个个分得开。几次的，就有几个不同的根。

为什么只对不可约的说：$(x-1)^2$也有重根，那是把同一个因式写了两遍，和域没有关系。

边界情况：一次多项式总是可分的，所以$F/F$可分。${x^p-t}$不可分，$F(\alpha)/F$也就不是可分扩张。

平常会不会碰上这种怪事？系数是有理数的时候，不会。

::anchor{id="thm-char-zero-separable"}
**定理**　设域$F$的特征是$0$。则$F[x]$里的不可约多项式都可分，$F$的每个代数扩张都是可分扩张。

:::proof
**证明**：[特征是 0 时，不可约多项式在分裂域里没有重根](lesson:math.abstract-algebra.splitting-fields#thm-irreducible-char-zero)。极小多项式都不可约，所以都可分。
:::

读法：$\Q$、$\R$、$\C$和它们的扩张，特征都是 0，「可分」这一条自动满足。

讲解后面的例子和两道例题，都取特征 0 的域，要操心的就只剩缺不缺根。定理仍对一般的域说。

### 两样都不缺

缺根和重根都治住，个数就该满了。把搬法再数一遍，这回要数得一个不少。

路还是数上限的那一条，只把每一级的「至多」换成「恰有」。新的只有两处：右边是不是也有那么多个不同的根，爬上一级以后条件还在不在。

::anchor{id="thm-extension-count"}
**定理**　设${\varphi:F\to F'}$是:term[域]{id="math.abstract-algebra.field"}之间的:term[环同构]{id="math.abstract-algebra.ring-isomorphism"}，${f\in F[x]}$，${\deg f\ge1}$，$f$的不可约因式都可分。设$E$是$f$在$F$上的:term[分裂域]{id="math.abstract-algebra.splitting-field"}，$E'$是$\varphi f$在$F'$上的分裂域。则在$F$上等于$\varphi$的:term[环同态]{id="math.abstract-algebra.ring-homomorphism"}${E\to E'}$恰有$[E:F]$个。

:::proof
**证明**：照[上限的证明](lesson:math.abstract-algebra.galois-extensions#thm-automorphism-bound)，对$[E:F]$归纳，命题管所有的域、$\varphi$和$f$。次数是 1 时，只有$\varphi$自己。

设次数${n\ge2}$。取$f$的一个不在$F$里的根$\alpha$。设它的:term[极小多项式]{id="math.abstract-algebra.minimal-polynomial"}是$m$，次数是$d$。

$m$和$f$的一个不可约因式只差常数倍，所以可分。它在$E$里恰有$d$个不同的根。

**右边也有$d$个。** 由[同构延拓定理](lesson:math.abstract-algebra.splitting-fields#thm-isomorphism-extension)，至少有一个环同构${\sigma_0:E\to E'}$在$F$上等于$\varphi$。它把$m$的根一个对一个地送到$\varphi m$的根。

所以$\varphi m$在$E'$里也恰有$d$个不同的根。于是第一级，把$\varphi$延长到$F(\alpha)$，恰有$d$种办法。

**上面那一段照样合格。** 取定一种，记作${\psi:F(\alpha)\to F'(\beta)}$。底下换成$F(\alpha)$，$f$的分裂域还是$E$。底下换成$F'(\beta)$，$\varphi f$的分裂域还是$E'$。

$f$在$F(\alpha)$上的不可约因式，每个都整除它在$F$上的某个不可约因式。大的没有重根，小的也没有，所以仍都可分。

由归纳假设，每一种$\psi$恰有$\frac nd$种办法延长到$E$。总数是${d\cdot\frac nd=n}$。
:::

读法：根都来了，又个个不同，每一级就都用得满。

取${F'=F}$、${E'=E}$，$\varphi$取恒等映射。[有限扩张上，不动$F$的环同态${E\to E}$就是自同构](lesson:math.abstract-algebra.galois-groups#thm-finite-endomorphism)。所以这时${|\Gal(E/F)|=[E:F]}$。

开头那张表里，两列相等的有四行。看一看，它们正好都是分裂域，另外两行都不是。以后见到$\Q$上的分裂域，求出次数，也就知道了:term[伽罗瓦群]{id="math.abstract-algebra.galois-group"}（Galois group）有几个元素。

反过来呢？个数等于次数，是不是就一定正规、可分？这回手里只有自同构，没有多项式，得从自同构身上找线索。

### 谁也挪不动的数

自同构少，不动的数就多。所以可以反过来，看哪些数不动，就知道自同构少没少。先看两个域。

$\Q(\sqrt2)$的对调把${a+b\sqrt2}$送到${a-b\sqrt2}$，两个系数是有理数。不动的，是${b=0}$的那些，恰好就是有理数。

$\Q(\sqrt[3]2)$的:term[自同构]{id="math.abstract-algebra.field-automorphism"}只有$e$，什么都不动。不动的数，是整个$\Q(\sqrt[3]2)$，比$\Q$大得多。

前一个的自同构一个不少，不动的只有有理数。后一个少了两个，不动的就多出一大片。数个数是一把尺子，看不动的数是另一把。

::anchor{id="def-fixed-field"}
设$E/F$是:term[域扩张]{id="math.abstract-algebra.field-extension"}，$H$是$\Gal(E/F)$的:term[子群]{id="math.abstract-algebra.subgroup"}（subgroup）。$E$里满足「对每个${\sigma\in H}$都有${\sigma(a)=a}$」的全体$a$，是$E$的一个含有$F$的子域，叫作$H$的:term[固定域]{id="math.abstract-algebra.fixed-field"}（fixed field），记作$E^H$。

读法：$H$里的换法全用一遍，谁也挪不动的那些数。$E^H$是一个记号，不是乘方。

它为什么是子域：每个$\sigma$都保持四则运算。两个数不动，它们的和、差、积、商也就不动。$F$的元素本来就不动。

边界情况：${H=\{e\}}$时，$E^H$就是整个$E$。$H$越大，条件越多，$E^H$只会变小或不变。

动手算一个。取${E=\Q(\sqrt2,\sqrt3)}$，${H=\{e,\sigma\}}$，$\sigma$把两个根号同时变号。$\sqrt6$是两个相乘，两次变号抵消了：

$$
\sigma(a+b\sqrt2+c\sqrt3+d\sqrt6)=a-b\sqrt2-c\sqrt3+d\sqrt6.
$$

不动，就要${b=c=0}$。所以${E^H=\{a+d\sqrt6\}=\Q(\sqrt6)}$。两个根号都被挪动了，它们的积却留了下来。

把另外两个自同构也用上，$\sqrt6$也会变号。谁也挪不动的就只剩有理数。所以${E^{\Gal(E/\Q)}=\Q}$。

不动的只有有理数，还能用来造多项式。拿$\Q(\sqrt2)$里的${1+\sqrt2}$来说，它有两个像，自己和${1-\sqrt2}$。用它们作根，乘起来：

$$
(x-1-\sqrt2)(x-1+\sqrt2)=x^2-2x-1.
$$

根号不见了。对调只把两个因式换了位置，乘积没有变。所以每个系数都挪不动，都是有理数。

现在把两把尺子放在一起。它们量出来的是同一件事，也正好就是「根都来齐，个个分得开」。四步证明里，(4) 推 (2) 用的就是刚才这一手，另外三步都从前面的定理来。

::anchor{id="thm-galois-equivalent"}
**定理**　设$E/F$是:term[有限扩张]{id="math.abstract-algebra.finite-extension"}，${G=\Gal(E/F)}$。下面四条互相等价：(1) $E$是$F[x]$里某个:term[次数]{id="math.abstract-algebra.polynomial-degree"}不小于$1$的多项式在$F$上的:term[分裂域]{id="math.abstract-algebra.splitting-field"}，它的不可约因式都可分；(2) $E/F$正规并且可分；(3) ${|G|=[E:F]}$；(4) ${E^G=F}$。

:::proof
**证明**：走一圈，(1) 推 (3)，(3) 推 (4)，(4) 推 (2)，(2) 推 (1)。

**(1) 推 (3)。** 上面已经由[数搬法的定理](lesson:math.abstract-algebra.galois-extensions#thm-extension-count)得到。

**(3) 推 (4)。** 记${K=E^G}$。$G$的每个元素都不动$K$，所以${G\subseteq\Gal(E/K)}$。对$E/K$用[上限](lesson:math.abstract-algebra.galois-extensions#thm-automorphism-bound)：

$$
[E:F]=|G|\le|\Gal(E/K)|\le[E:K].
$$

可是$K$是中间域，[$[E:K]$整除$[E:F]$](lesson:math.abstract-algebra.field-extensions#thm-tower)，不会比它大。两个次数只能相等。于是${[K:F]=1}$，${K=F}$。

**(4) 推 (2)。** 任取${\alpha\in E}$。$G$只有有限个元素，$\alpha$的像也就只有有限个。去掉重复的，记作$\alpha_1,\dots,\alpha_k$，$\alpha$自己也在里面。

照${1+\sqrt2}$的样子，拿全部的像作根，拼成一个多项式：

$$
g=(x-\alpha_1)(x-\alpha_2)\cdots(x-\alpha_k).
$$

$G$的每个元素$\tau$都把这些像送到像，又是单射（injective），所以只是把它们重新排列。因式换了次序，乘积不变。所以$\tau$不动$g$的系数。

系数都在$E^G$里，由 (4)，都在$F$里。$g$成了$F[x]$里的多项式，又以$\alpha$为根。所以$\alpha$的:term[极小多项式]{id="math.abstract-algebra.minimal-polynomial"}整除$g$。

$g$是不同的一次因式之积。极小多项式是它的因式，所以在$E$上分裂，也没有重根。$\alpha$是任取的，这就是可分。

再看正规。设$F[x]$里的一个不可约多项式在$E$里有根。它和这个根的极小多项式只差常数倍，所以也在$E$上分裂。

**(2) 推 (1)。** 取$E$在$F$上的一组基，把它们的极小多项式乘起来，得到$f$。[正规时$E$就是它的分裂域](lesson:math.abstract-algebra.galois-extensions#thm-normal-splitting)。$f$的不可约因式都是这些极小多项式（差常数倍不计），由可分，都可分。
:::

::anchor{id="def-galois-extension"}
有限扩张$E/F$若正规并且可分，就叫作:term[伽罗瓦扩张]{id="math.abstract-algebra.galois-extension"}（Galois extension）。

读法：根都来齐，个个分得开，于是自同构一个不少，挪不动的只剩$F$。四条里验哪一条都行。

开头的问题有了答案。少掉的两个，走到外面去了。伽罗瓦扩张不缺根，也没有重根，一个也不会少。

:term[特征]{id="math.abstract-algebra.characteristic"}是 0 时更简单：可分白送，伽罗瓦扩张就是某个多项式的分裂域。两个条件各有一个缺了它就坏的例子。$\Q(\sqrt[3]2)/\Q$可分，不正规。${x^p-t}$的那个扩张正规，不可分。

(4) 推 (2) 的证明里还藏着一个好用的东西。$g$的每个根都是$\alpha$的一个像。[自同构把根送到根](lesson:math.abstract-algebra.galois-groups#thm-roots-to-roots)，所以它们也都是极小多项式的根。两个只能是同一个。

::anchor{id="thm-images-minimal-polynomial"}
**推论**　设$E/F$是伽罗瓦扩张，${\alpha\in E}$，它在$\Gal(E/F)$下的不同的像是$\alpha_1,\dots,\alpha_k$。则$\alpha$在$F$上的极小多项式是${(x-\alpha_1)(x-\alpha_2)\cdots(x-\alpha_k)}$。

读法：要找一个数满足的方程，把它的像全部找来，乘起来就是。

例如刚才乘出来的${x^2-2x-1}$，就是${1+\sqrt2}$在$\Q$上的极小多项式。

### 底下换一个域

$\Q(\sqrt[3]2,\omega)/\Q$是:term[伽罗瓦扩张]{id="math.abstract-algebra.galois-extension"}。$\Q(\sqrt[3]2)$夹在中间。上半截和下半截，各还是不是？

::anchor{id="thm-galois-intermediate"}
**定理**　设$E/F$是伽罗瓦扩张，$K$是中间域，${F\subseteq K\subseteq E}$。则$E/K$也是伽罗瓦扩张。

:::proof
**证明**：设$E$是$f$在$F$上的:term[分裂域]{id="math.abstract-algebra.splitting-field"}，它的不可约因式都可分。底下换成$K$，$E$照样由$K$和那些根生成。所以$E$还是$f$的分裂域。

$f$在$K$上的不可约因式，每个都整除它在$F$上的某个不可约因式，所以也没有重根。由[四条等价](lesson:math.abstract-algebra.galois-extensions#thm-galois-equivalent)，$E/K$是伽罗瓦扩张。
:::

读法：底下抬高，不会缺根，也不会冒出重根。

于是${|\Gal(E/K)|=[E:K]}$。拿${E=\Q(\sqrt[3]2,\omega)}$、${K=\Q(\sqrt[3]2)}$来看，$[E:K]$是 2。不动$\sqrt[3]2$的自同构确实有 2 个，一个是$e$，一个取共轭复数（complex conjugate）。

下半截$K/F$却不一定。$\Q(\sqrt[3]2)/\Q$就不是。哪些中间域的下半截也是伽罗瓦扩张，要看它对应哪个:term[子群]{id="math.abstract-algebra.subgroup"}，见[伽罗瓦基本定理](lesson:math.abstract-algebra.galois-correspondence)。

不是的，可以补成是。设$K/F$是:term[有限扩张]{id="math.abstract-algebra.finite-extension"}，并且可分。取一组基，把它们的:term[极小多项式]{id="math.abstract-algebra.minimal-polynomial"}乘起来，再往$K$上添齐这个多项式的根。得到的域是它在$F$上的分裂域，不可约因式都可分。

所以每个有限的:term[可分扩张]{id="math.abstract-algebra.separable-extension"}，都装得进一个伽罗瓦扩张。$\Q(\sqrt[3]2)$添上$\omega$，就是这样补的。

## 几何图像

![三幅小图并排，粗线圈住的是域里面的东西。第一幅标着缺根：三个点 a、aω、aω² 成一个正三角形，粗线只圈住右边的 a，两支虚线箭头从 a 出发，指到圈外的 aω 和 aω²，下面写着三个去处，两个在外面。第二幅标着补齐：同样三个点，粗线把三个都圈在里面，两支实线箭头从 a 指到 aω 和 aω²，下面写着三个去处，都在里面。第三幅标着重根：粗线圈里只有一个点 α，点的外面套着两层细圈，写着三个根是同一个](missing.svg)

左、中两幅里，${a=\sqrt[3]2}$，三个点是${x^3-2}$的三个根，在复平面上成正三角形。粗线圈住的，是在域里面的根。

左图的域是$\Q(a)$。$a$有三个去处，两个在圈外，落回来的只有一个。中图添上$\omega$，三个去处都在圈里。两幅里，留在原地的那个去处都没有画箭头。

右图是讲解里的$F(\alpha)$，$\alpha$是${x^3-t}$的根。这幅只是示意，$\alpha$不是复数。圈里不缺根，可是三个根叠成了一个点，去处也就只有一个。

## 例题

### 例 1　正八边形里的两层根号

$\Q(\sqrt{2+\sqrt2})$和$\Q(\sqrt{1+\sqrt2})$，哪一个是$\Q$的:term[伽罗瓦扩张]{id="math.abstract-algebra.galois-extension"}？各有几个:term[自同构]{id="math.abstract-algebra.field-automorphism"}？

第一个数有来历。正八边形内接于半径是 1 的圆，边长是${2\sin22.5^\circ=\sqrt{2-\sqrt2}}$。从一个顶点沿着边数三步，连到那个顶点的对角线，长${2\cos22.5^\circ=\sqrt{2+\sqrt2}}$。

**为什么想到这么做**：特征是 0，只要查缺不缺根。先写出:term[极小多项式]{id="math.abstract-algebra.minimal-polynomial"}的四个根，再看另外几个能不能由第一个算出来。

**推导**：先看${\alpha=\sqrt{2+\sqrt2}}$。${(\alpha^2-2)^2=2}$，所以它是${x^4-4x^2+2}$的根。这个多项式由:term[艾森斯坦判别法]{id="math.abstract-algebra.eisenstein-criterion"}（Eisenstein's criterion）（素数取 2）不可约，次数是 4。

四个根是$\pm\alpha$和$\pm\beta$，${\beta=\sqrt{2-\sqrt2}}$正是边长。$\beta$在不在$\Q(\alpha)$里？把两个乘起来：

$$
\alpha\beta=\sqrt{(2+\sqrt2)(2-\sqrt2)}=\sqrt2=\alpha^2-2.
$$

所以${\beta=\frac{\alpha^2-2}\alpha}$，在里面。四个根都来了，$\Q(\alpha)$是:term[分裂域]{id="math.abstract-algebra.splitting-field"}，是伽罗瓦扩张，自同构有 4 个。

再看${\gamma=\sqrt{1+\sqrt2}}$，${(\gamma^2-1)^2=2}$，它是${x^4-2x^2-1}$的根。四个根是$\pm\gamma$和${\pm\sqrt{1-\sqrt2}}$。

它的次数是不是 4？${\sqrt2=\gamma^2-1}$在$\Q(\gamma)$里。只要$\gamma$不在$\Q(\sqrt2)$里，次数就是 4。

假如${\gamma=a+b\sqrt2}$，两个系数是有理数，则${(a+b\sqrt2)^2=1+\sqrt2}$。用上$\Q(\sqrt2)$的对调，得${(a-b\sqrt2)^2=1-\sqrt2}$。左边是实数的平方，右边是负数，不可能。

所以次数是 4，${x^4-2x^2-1}$是极小多项式。

${1-\sqrt2}$是负数，后两个根不是实数，而$\Q(\gamma)$里全是实数。缺两个根，所以不是伽罗瓦扩张。$\gamma$的去处只有$\pm\gamma$，自同构只有 2 个。

**这意味着什么**：两个域都是 4 次的，都是两层根号，看着没有分别。前一个，知道了对角线，边长用四则运算就算得出来，四个根彼此牵着。后一个，两个根是实数，两个不是。从$\gamma$和有理数出发，只用四则运算，永远走不出实数，也就够不着另外两个。

### 例 2　分母里有两个根号

分母是${1+\sqrt2}$，中学的办法是同乘${1-\sqrt2}$。分母是${1+\sqrt2+\sqrt3}$呢？把${\frac1{1+\sqrt2+\sqrt3}}$的分母化成有理数。再用同一个想法看$\frac1{1+\sqrt[3]2}$。

**为什么想到这么做**：${1+\sqrt2}$乘上${1-\sqrt2}$变成有理数，不是凑巧。${1-\sqrt2}$是它在:term[自同构]{id="math.abstract-algebra.field-automorphism"}下的另一个像。全部的像乘起来，谁也挪不动，就只能是有理数。所以有几个像，就乘几个。

**推导**：先看第一个。${E=\Q(\sqrt2,\sqrt3)}$在$\Q$上是:term[伽罗瓦扩张]{id="math.abstract-algebra.galois-extension"}，自同构有 4 个。分母的四个像是${1\pm\sqrt2\pm\sqrt3}$。

自同构只把这四个数重新排列，所以它们的积不动。${E^G=\Q}$，积是有理数。算出来，先把只差$\sqrt3$正负号的两个配成一对：

$$
\bigl((1+\sqrt2)^2-3\bigr)\bigl((1-\sqrt2)^2-3\bigr)=(2\sqrt2)(-2\sqrt2)=-8.
$$

所以分子、分母同乘另外三个像，分母就是$-8$。三个像的积是

$$
(1+\sqrt2-\sqrt3)\bigl((1-\sqrt2)^2-3\bigr)=-2\sqrt2\,(1+\sqrt2-\sqrt3).
$$

约去公因数：

$$
\frac1{1+\sqrt2+\sqrt3}=\frac{\sqrt2\,(1+\sqrt2-\sqrt3)}4=\frac{2+\sqrt2-\sqrt6}4\approx0.2412.
$$

再看第二个。记${a=\sqrt[3]2}$。$\Q(a)$的自同构只有$e$，${1+a}$在里面没有别的像可乘。缺的到外面去借，补到${\Q(a,\omega)}$里，它在$\Q$上是伽罗瓦扩张。

那里${1+a}$除了自己，还有两个像，${1+a\omega}$和${1+a\omega^2}$。用${\omega+\omega^2=-1}$，${\omega^3=1}$，这两个的积是

$$
(1+a\omega)(1+a\omega^2)=1-a+a^2.
$$

$\omega$自己消掉了。三个全乘起来是${(1+a)(1-a+a^2)=1+a^3=3}$，所以

$$
\frac1{1+\sqrt[3]2}=\frac{1-\sqrt[3]2+\sqrt[3]4}3\approx0.4425.
$$

**这意味着什么**：[域扩张与代数元](lesson:math.abstract-algebra.field-extensions)里，乘数${1-t+t^2}$是凑出来的。现在看得见它的来历：它就是走到外面去的那两个，手拉手又回来了。单个的${1+a\omega}$不是实数。两个的积，取共轭复数也不变，回到了实数里。

## 常见误区

- 「$E/F$是:term[正规扩张]{id="math.abstract-algebra.normal-extension"}，$F$上的:term[不可约多项式]{id="math.abstract-algebra.irreducible-polynomial"}就都在$E$上分裂。」漏了「在$E$里有一个根」。$\Q(\sqrt2)/\Q$正规，${x^2-5}$在$\Q(\sqrt2)$里一个根也没有，照样拆不开。一个也不来，不算缺根。
- 「:term[伽罗瓦扩张]{id="math.abstract-algebra.galois-extension"}里夹着的中间域，在底下那个域上也是伽罗瓦扩张。」$\Q(\sqrt[3]2)$夹在$\Q(\sqrt[3]2,\omega)/\Q$中间，它在$\Q$上就不是。能保证的是上半截。
- 「正规、可分是域自己的脾气。」它们说的是一个扩张，要看底下是谁。$\Q(\sqrt[4]2)$在$\Q$上不正规。在$\Q(\sqrt2)$上，它是${x^2-\sqrt2}$的:term[分裂域]{id="math.abstract-algebra.splitting-field"}，就正规了。
