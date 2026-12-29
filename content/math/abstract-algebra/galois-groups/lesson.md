---
id: math.abstract-algebra.galois-groups
title: |
  伽罗瓦群
goal: |
  会把伽罗瓦群的元素写成多项式的根的置换，求出一些多项式的伽罗瓦群，并说明哪些置换做不到。
prerequisites: [math.abstract-algebra.splitting-fields, math.abstract-algebra.symmetric-groups]
minutes: 85
summary: |
  不动系数的自同构组成伽罗瓦群，它在分裂域里就是根的一些置换。
status: reviewed
---

## 这一节要回答的问题

$x^4-2$有四个根，依次贴上名字$r_1$到$r_4$：

$$
r_1=\sqrt[4]2,\quad r_2=i\sqrt[4]2,\quad r_3=-\sqrt[4]2,\quad r_4=-i\sqrt[4]2.
$$

有人趁你不注意，把四个名字重新贴了一遍。你手里只有有理数，只会加减乘除，就凭这些去查。

贴法一共有 24 种。有的一查就露馅，有的查到天亮也查不出来。查不出来的有几种？「永远查不出来」，又凭什么敢说？

## 讲解

### 换一换，看露不露馅

记${\alpha=\sqrt[4]2}$，四个根依次是$\alpha$、$i\alpha$和它们的相反数。动手试两种。

**对调$r_1$和$r_2$，别的不动。** 原来有一条等式${r_1+r_3=0}$。换过以后，它变成${r_2+r_3=0}$。可是${r_2+r_3=(i-1)\alpha}$，不是 0，露馅了。

**对调$r_1$和$r_3$，别的不动。** ${r_1+r_3=0}$变成${r_3+r_1=0}$，还对。再找几条等式：

| 原来的等式 | 换过以后 |
| --- | --- |
| ${r_1^4=2}$ | ${r_3^4=2}$ |
| ${r_2^2=r_1r_3}$ | ${r_2^2=r_3r_1}$ |
| ${r_1r_2=r_3r_4}$ | ${r_3r_2=r_1r_4}$ |

右边一条条代进去算，全是对的。

第一种只要一条等式就揪出来了。第二种查了四条都没事，可这说明不了什么。等式有无穷多条，下一条也许就坏。

一条一条查，查不出「永远」来。得换一个办法，一次管住所有的等式。

先看一个小的。$x^2-2$的两个根是$\sqrt2$和$-\sqrt2$。由有理数和它们算得出的数，都写成${a+b\sqrt2}$，$a$、$b$是有理数。

对调两个根，${a+b\sqrt2}$就变成${a-b\sqrt2}$。这是整个$\Q(\sqrt2)$到自己的一个映射。它保住加法，一眼就看得出。乘法算一次：

$$
\begin{aligned}
(a+b\sqrt2)(c+d\sqrt2)&=(ac+2bd)+(ad+bc)\sqrt2,\\
(a-b\sqrt2)(c-d\sqrt2)&=(ac+2bd)-(ad+bc)\sqrt2.
\end{aligned}
$$

两个得数也正好差一个对调。所以先乘再换，和先换再乘，结果一样。

不管多长的等式，都是一步一步加、一步一步乘拼出来的。每一步都保得住，整条等式就保得住。无穷多条等式，验这两件事就够了。

关键的一步，是不再只给根换名字，而是给域里所有的数一起换，并且保住加法和乘法。

### 保住加法和乘法的映射

::anchor{id="def-field-automorphism"}
设$E$是:term[域]{id="math.abstract-algebra.field"}（field）。$E$到它自己的:term[环同构]{id="math.abstract-algebra.ring-isomorphism"}（ring isomorphism），叫作$E$的:term[自同构]{id="math.abstract-algebra.field-automorphism"}（automorphism）。

读法：把域里的数重新排一遍座位，加法表和乘法表一格不差。

为什么要求双射：要的是换名字，不能让两个数共用一个名字，也不能有名字空着。换过去还得换得回来。

边界情况：恒等映射（identity map）总是自同构。在$\Q$里，${x\mapsto-x}$保住加法，却把 1 送到$-1$，不是。

照刚才的办法，还差一件事。检查用的等式里有有理数，例如${r_1^4=2}$里的 2。换名字的时候，这些数不许动。

::anchor{id="def-galois-group"}
设$E/F$是:term[域扩张]{id="math.abstract-algebra.field-extension"}（field extension）。$E$的自同构$\sigma$，若对每个${a\in F}$都有${\sigma(a)=a}$，就说$\sigma$不动$F$。不动$F$的自同构全体，对映射的复合成:term[群]{id="math.abstract-algebra.group"}（group），叫作$E/F$的:term[伽罗瓦群]{id="math.abstract-algebra.galois-group"}（Galois group），记作$\Gal(E/F)$。

:::proof
**证明**：两个自同构接连做，仍是双射，仍保持加法、乘法和 1。环同构的[逆映射也是环同构](lesson:math.abstract-algebra.ideals#def-ring-isomorphism)。

两个都不动$F$，接连做也不动$F$。${\sigma(a)=a}$，则${\sigma^{-1}(a)=a}$，所以逆映射也不动$F$。

复合满足结合律。:term[单位元]{id="math.abstract-algebra.identity-element"}（identity element）是恒等映射，记作$e$。
:::

读法：$F$里的数是公认的，谁也不许动。伽罗瓦群收下的，是在这个前提下查不出破绽的全部换法。

这里的$E/F$不是商，只是「$E$在上，$F$在下」的记号。乘积$\sigma\tau$先做右边的$\tau$，和[置换群](lesson:math.abstract-algebra.symmetric-groups#def-symmetric-group)里一样。

边界情况：

- ${E=F}$时，什么都不许动，群里只有$e$。
- ${F=\Q}$时，「不动$\Q$」是白送的。1 送到 1，所以${1+1}$、${1+1+1}$都不动，相反数和商也不动。
- 同一个$E$，$F$取得越大，不许动的数越多，群只会变小或不变。

约定：对任何域扩张都写$\Gal(E/F)$。有的书只在$E/F$是:term[伽罗瓦扩张]{id="math.abstract-algebra.galois-extension"}（Galois extension，见[正规扩张与可分扩张](lesson:math.abstract-algebra.galois-extensions)）时才这样写，别的时候写$\Aut(E/F)$。

### 根只能去根的位置

$\Q(\sqrt2)$的:term[自同构]{id="math.abstract-algebra.field-automorphism"}，要给无穷多个数安排去处，看着无从下手。好在大多数安排都由不得它。

::anchor{id="thm-roots-to-roots"}
**定理**　设$E/F$是:term[域扩张]{id="math.abstract-algebra.field-extension"}，${f\in F[x]}$不是$0$，${\sigma\in\Gal(E/F)}$。若${\alpha\in E}$是$f$的根，则$\sigma(\alpha)$也是$f$的根。并且$\sigma$把$f$在$E$里的全部不同的根重新排列，一个不多，一个不少。

:::proof
**证明**：设${f=c_0+c_1x+\dots+c_nx^n}$，系数都在$F$里，$\sigma$不动它们。把$\sigma$用在${f(\alpha)=0}$上：

$$
0=\sigma\bigl(f(\alpha)\bigr)=c_0+c_1\sigma(\alpha)+\dots+c_n\sigma(\alpha)^n=f\bigl(\sigma(\alpha)\bigr).
$$

所以$\sigma$把根送到根。[不同的根只有有限个](lesson:math.abstract-algebra.polynomial-rings#thm-root-count)，$\sigma$又是单射（injective）。有限个东西到自身的单射，也是满射（surjective）。
:::

读法：$x^4-2$的根，去处只能是$x^4-2$的根。$\sqrt[4]2$绝不会被送到$\sqrt3$。

「系数在$F$里」不能少。$\sqrt2$是${x-\sqrt2}$的根，可是上面的映射把它送到了$-\sqrt2$。这个多项式的系数不在$\Q$里，定理管不到它。

::anchor{id="thm-determined-by-generators"}
**定理**　设${E=F(\alpha_1,\dots,\alpha_k)}$，${\sigma,\tau\in\Gal(E/F)}$。若对每个$i$都有${\sigma(\alpha_i)=\tau(\alpha_i)}$，则${\sigma=\tau}$。

:::proof
**证明**：考虑使${\sigma(x)=\tau(x)}$的全体$x$。它含有$F$和每个$\alpha_i$。两个这样的数作四则运算，得数还是这样的数，所以它是子域（subfield）。

含有$F$和各个$\alpha_i$的子域，只能是整个$E$。
:::

读法：生成元去了哪里，别的数就跟着定了。

于是数自同构，变成数生成元的去处。先看添一个数的情形，动手数两个。

$\Q(\sqrt2)$在$\Q$上是 2 次的。$\sqrt2$只能去$\pm\sqrt2$，两个都在域里，也都做得到，就是$e$和上面的对调。所以有 2 个自同构。

$\Q(\sqrt[3]2)$在$\Q$上是 3 次的。自同构有几个？先猜一猜。

记${\omega=e^{2\pi i/3}}$。$x^3-2$的另外两个根是$\sqrt[3]2\,\omega$和$\sqrt[3]2\,\omega^2$，都不是实数。$\Q(\sqrt[3]2)$里全是实数。所以$\sqrt[3]2$只有自己一个去处，自同构只有$e$。

看来要数的，是有几个合格的去处。合格，是说既要是:term[极小多项式]{id="math.abstract-algebra.minimal-polynomial"}（minimal polynomial）的根，又要在这个域里。每个合格的去处，真的都做得到吗？

::anchor{id="thm-simple-automorphism-count"}
**定理**　设$E/F$是域扩张，${\alpha\in E}$在$F$上是代数的，极小多项式是$m$。则$\Gal(F(\alpha)/F)$的元素个数，等于$m$在$F(\alpha)$里的不同的根的个数。

:::proof
**证明**：自同构[把$\alpha$送到$m$的根](lesson:math.abstract-algebra.galois-groups#thm-roots-to-roots)。[去处一定，它就定了](lesson:math.abstract-algebra.galois-groups#thm-determined-by-generators)。所以自同构不会比根多。

反过来，任取$m$在$F(\alpha)$里的一个根$\beta$。用[添一个根的引理](lesson:math.abstract-algebra.splitting-fields#thm-extend-one-root)，两边的$F$相同、取恒等映射，$m$就不变。于是有:term[环同构]{id="math.abstract-algebra.ring-isomorphism"}${\psi:F(\alpha)\to F(\beta)}$。它不动$F$，把$\alpha$送到$\beta$。

$F(\beta)$包在$F(\alpha)$里。两个在$F$上的次数都是$\deg m$。由[次数的乘法公式](lesson:math.abstract-algebra.field-extensions#thm-tower)，${[F(\alpha):F(\beta)]=1}$，两个是同一个域。所以$\psi$就是$F(\alpha)$的自同构。
:::

读法：$\alpha$有几个合格的去处，就有几个自同构。

$\Q(\sqrt[3]2)$的次数是 3，群里却只有一个元素。少掉的两个到哪里去了，什么时候一个也不少，见[正规扩张与可分扩张](lesson:math.abstract-algebra.galois-extensions)。

### 写成根的置换

去处不够，是因为根没有添齐。换成:term[分裂域]{id="math.abstract-algebra.splitting-field"}（splitting field），根全在里面，:term[自同构]{id="math.abstract-algebra.field-automorphism"}就可以写成根的换法。

::anchor{id="thm-galois-permutation"}
**定理**　设$F$是:term[域]{id="math.abstract-algebra.field"}，${f\in F[x]}$，${\deg f\ge1}$，$E$是$f$在$F$上的分裂域。把$f$的不同的根编号为$\alpha_1,\dots,\alpha_r$。对${\sigma\in\Gal(E/F)}$，令$\pi_\sigma$为满足${\sigma(\alpha_i)=\alpha_{\pi_\sigma(i)}}$的:term[置换]{id="math.abstract-algebra.permutation"}（permutation）。则${\sigma\mapsto\pi_\sigma}$是$\Gal(E/F)$到$S_r$的单的:term[同态]{id="math.abstract-algebra.homomorphism"}（homomorphism）。

:::proof
**证明**：$\sigma$[重新排列这些根](lesson:math.abstract-algebra.galois-groups#thm-roots-to-roots)，所以$\pi_\sigma$真的是置换。再验乘积：

$$
\sigma\tau(\alpha_i)=\sigma\bigl(\alpha_{\pi_\tau(i)}\bigr)=\alpha_{\pi_\sigma(\pi_\tau(i))}.
$$

所以${\pi_{\sigma\tau}=\pi_\sigma\pi_\tau}$，两边都先做右边的。

若$\pi_\sigma$是:term[单位元]{id="math.abstract-algebra.identity-element"}，$\sigma$就不动每个根。这些根和$F$生成$E$。所以[$\sigma$只能是$e$](lesson:math.abstract-algebra.galois-groups#thm-determined-by-generators)。[核只有单位元，同态是单射](lesson:math.abstract-algebra.homomorphisms#thm-kernel-injective)。
:::

读法：自同构管着整个域，可只要看它怎样换那几个根，就认得出是哪一个。

::anchor{id="def-galois-group-of-polynomial"}
设$F$是域，${f\in F[x]}$，${\deg f\ge1}$，$E$是$f$在$F$上的分裂域。$\Gal(E/F)$叫作$f$在$F$上的伽罗瓦群。把$f$的$r$个不同的根编上号，它就写成$S_r$的一个:term[子群]{id="math.abstract-algebra.subgroup"}（subgroup），由全体$\pi_\sigma$组成，$\pi_\sigma$是$\sigma$给出的根的置换。

它是$S_r$的子群，所以[元素个数整除](lesson:math.abstract-algebra.cosets-lagrange#thm-lagrange)$r!$。

这样起名，得先查两件事。

**换一个分裂域。** 设$E'$也是$f$在$F$上的分裂域。[有不动$F$的环同构](lesson:math.abstract-algebra.splitting-fields#thm-splitting-unique)${\varphi:E\to E'}$。把$\sigma$送到$\varphi\sigma\varphi^{-1}$，就是两个伽罗瓦群之间的:term[同构]{id="math.abstract-algebra.isomorphism"}（isomorphism）。

所以不计同构，$f$的伽罗瓦群只有一个。

**换一种编号。** 设旧的$i$号改叫$\rho(i)$号。旧的换法把$i$号送到$\pi(i)$号。用新号码说，就是把$\rho(i)$送到$\rho(\pi(i))$，也就是$\rho\pi\rho^{-1}$，和[换标签](lesson:math.abstract-algebra.symmetric-groups#thm-relabel)一样。

所以得到的是$S_r$里:term[共轭]{id="math.abstract-algebra.conjugate"}（conjugate）的子群，只是号码变了。

「在$F$上」不能漏。$x^2-2$在$\Q$上的伽罗瓦群有 2 个元素。在$\R$上却只有$e$，因为两个根本来就是实数，谁也不许动。

### 查不出来，就是自同构

现在回头对一遍。开头问的是「哪些换法查不出来」，定义里写的是「哪些换法来自:term[自同构]{id="math.abstract-algebra.field-automorphism"}」。两件事一样吗？

自同构当然查不出来。反过来，有没有一种换法，每条等式都保得住，却不来自自同构？

等式都保得住，就能照着它造出一个保住加法和乘法的映射。是自同构，还得是双射。次数有限时，这一条是白送的。

::anchor{id="thm-finite-endomorphism"}
**引理**　设$E/F$是:term[有限扩张]{id="math.abstract-algebra.finite-extension"}（finite extension），${\sigma:E\to E}$是:term[环同态]{id="math.abstract-algebra.ring-homomorphism"}（ring homomorphism），不动$F$的每个元素。则$\sigma$是$E$的自同构，即${\sigma\in\Gal(E/F)}$。

:::proof
**证明**：[从域出发的环同态都是单射](lesson:math.abstract-algebra.maximal-ideals#thm-field-hom-injective)。只剩满射。

取$E$在$F$上的一组基$e_1,\dots,e_n$。先看它们的像$\sigma(e_1),\dots,\sigma(e_n)$。

若${c_1\sigma(e_1)+\dots+c_n\sigma(e_n)=0}$，系数在$F$里，左边就是${\sigma(c_1e_1+\dots+c_ne_n)}$。$\sigma$是单射，所以${c_1e_1+\dots+c_ne_n=0}$，系数全是 0。这$n$个像线性无关。

任取${v\in E}$。$v$和这$n$个像合起来是$n+1$个，[比维数多，线性相关](lesson:math.abstract-algebra.field-extensions#thm-dimension-over-field)。像自己线性无关，所以关系式里$v$的系数不是 0。于是$v$是这些像的线性组合，也就是$\sigma$的像。
:::

读法：维数有限时，搬进自己里面又不重叠，就一定占满。

「有限」不能少。取$x$的有理式组成的域，把每个式子里的$x$换成$x^2$，加法和乘法都保住，常数也不动。可是没有一个式子换过以后是$x$。

::anchor{id="thm-relations-preserved"}
**定理**　设$F$是:term[域]{id="math.abstract-algebra.field"}，${f\in F[x]}$，${\deg f\ge1}$，$\alpha_1,\dots,\alpha_r$是$f$在:term[分裂域]{id="math.abstract-algebra.splitting-field"}$E$里的全部不同的根，${\pi\in S_r}$。则下面两件事等价。(1) 有${\sigma\in\Gal(E/F)}$，使每个${\sigma(\alpha_i)=\alpha_{\pi(i)}}$。(2) 由$F$的元素和$\alpha_1,\dots,\alpha_r$经加、减、乘写成的等式，凡是成立的，把每个$\alpha_i$换成$\alpha_{\pi(i)}$以后仍然成立。

:::proof
**证明**：(1) 推 (2)：把$\sigma$用在等式两边。$\sigma$保持加法和乘法，不动$F$，等式就变成换过以后的样子。

(2) 推 (1)：先看$E$里的数怎样写。$\alpha_1$在$F$上是代数的。[$F(\alpha_1)$的元素都写成$\alpha_1$的多项式](lesson:math.abstract-algebra.field-extensions#thm-simple-algebraic)，不用除法。

再添$\alpha_2$，又是这样。添齐以后，$E$的每个元素都由$F$的元素和各个$\alpha_i$经加、减、乘写成。

取一个元素，写成这样一个式子$P(\alpha_1,\dots,\alpha_r)$。规定$\sigma$把它送到$P(\alpha_{\pi(1)},\dots,\alpha_{\pi(r)})$。

同一个元素可能有两种写法$P$和$Q$。那么${P(\alpha_1,\dots,\alpha_r)=Q(\alpha_1,\dots,\alpha_r)}$是一条成立的等式。由 (2)，换过以后仍然成立，所以两种写法送到同一个地方。$\sigma$的规定没有毛病。

式子相加、相乘再换，和先换再相加、相乘一样，所以$\sigma$保持加法和乘法。$F$的元素自己就是一个式子，里面没有$\alpha_i$，所以不动。

$E$由有限个:term[代数元]{id="math.abstract-algebra.algebraic-element"}（algebraic element）生成，[所以$E/F$是有限扩张](lesson:math.abstract-algebra.field-extensions#thm-finite-algebraic)。[不动$F$的环同态${E\to E}$就是自同构](lesson:math.abstract-algebra.galois-groups#thm-finite-endomorphism)。
:::

读法：保得住每一条等式的换法，不多不少，就是:term[伽罗瓦群]{id="math.abstract-algebra.galois-group"}。带除法的等式，去分母以后就是 (2) 里的那种。

所以「露馅」有了准确的意思。要说一种换法做不到，拿出一条被它弄坏的等式。要说一种换法做得到，拿出一个自同构。

伽罗瓦（Évariste Galois）1831 年的论文里，没有域，也没有自同构。他写的是一行行根的排列，怎样写出来，见第 7 题。

### 哪个根都能到哪个根

保住等式的换法，最起码有多少？先看一个想当然的说法：两个根要是满足同一个方程，总该换得过去吧。

拿${(x^2-2)(x^2-3)}$试。$\sqrt2$和$\sqrt3$都是它的根。可是$\sqrt2$的平方是 2，$\sqrt3$的平方不是，一条等式就露馅。同一个方程，还不够。

毛病在于，$\sqrt2$还满足一个更小的方程${x^2-2=0}$，$\sqrt3$不满足。那么换一个问法：两个根连:term[极小多项式]{id="math.abstract-algebra.minimal-polynomial"}都一样，总该换得过去了吧？这回真的够了。

::anchor{id="thm-transitive"}
**定理**　设$F$是:term[域]{id="math.abstract-algebra.field"}，$E$是某个多项式${h\in F[x]}$在$F$上的:term[分裂域]{id="math.abstract-algebra.splitting-field"}，${\deg h\ge1}$。设${g\in F[x]}$在$F$上不可约，$\alpha$、$\beta$都是$g$在$E$里的根。则有${\sigma\in\Gal(E/F)}$，使${\sigma(\alpha)=\beta}$。

:::proof
**证明**：$g$除以首项系数，就是$\alpha$的极小多项式，也是$\beta$的。由[添一个根的引理](lesson:math.abstract-algebra.splitting-fields#thm-extend-one-root)，有:term[环同构]{id="math.abstract-algebra.ring-isomorphism"}${\psi:F(\alpha)\to F(\beta)}$。它不动$F$，把$\alpha$送到$\beta$。

底下换成$F(\alpha)$，$h$的分裂域还是$E$，因为它照样由那些根生成。底下换成$F(\beta)$也一样。$h$的系数在$F$里，$\psi$不动它们。

由[同构延拓定理](lesson:math.abstract-algebra.splitting-fields#thm-isomorphism-extension)，$\psi$能延长成环同构${\sigma:E\to E}$。它不动$F$，把$\alpha$送到$\beta$。
:::

两个条件都不能少。「不可约」去掉，刚才的$\sqrt2$和$\sqrt3$就是反例。

「$E$是分裂域」去掉，也坏。$\Q(\sqrt[4]2)$里有$\pm\sqrt2$，两个都是${x^2-2}$的根。可是${\sqrt2=(\sqrt[4]2)^2}$，它的像也得是这个域里某个数的平方。域里全是实数，平方不会是$-\sqrt2$。

::anchor{id="def-transitive"}
设$G$是$S_r$的:term[子群]{id="math.abstract-algebra.subgroup"}。若对$1,\dots,r$里的任意$i$、$j$，都有${\pi\in G}$使${\pi(i)=j}$，就说$G$是:term[传递的]{id="math.abstract-algebra.transitive-subgroup"}（transitive）。

定理里取${g=h=f}$，得到一句常用的话。**若$f$在$F$上不可约，它的:term[伽罗瓦群]{id="math.abstract-algebra.galois-group"}作为根的:term[置换]{id="math.abstract-algebra.permutation"}就是传递的。**

读法：拆不开的多项式，根和根地位平等。单看一个根，等式里分不出是哪一个。

边界情况：传递不是说什么换法都行。它只管把一个根送到指定的地方，别的根跟着去哪里，由不得你挑。${r=1}$时，只有$e$也算传递。

### 几个伽罗瓦群

**$x^3-2$。** 照旧记${\omega=e^{2\pi i/3}}$。取${a=\sqrt[3]2}$，三个根就是$a$乘上$1,\omega,\omega^2$。它的:term[分裂域]{id="math.abstract-algebra.splitting-field"}是$\Q(a,\omega)$。

[分裂域](lesson:math.abstract-algebra.splitting-fields)那一节数过，甲、乙两个人各造一个分裂域，两边有 6 种对法。一种对法，就是两个分裂域之间一个不动$\Q$的:term[环同构]{id="math.abstract-algebra.ring-isomorphism"}。两边取成同一个$\Q(a,\omega)$，对法就成了:term[自同构]{id="math.abstract-algebra.field-automorphism"}，一共得到 6 个。

6 是怎样数出来的？第一级$a$有 3 个去处，第二级又有 2 个。每一级有几种延长，依据是[添一个根的引理](lesson:math.abstract-algebra.splitting-fields#thm-extend-one-root)。

三个根的换法一共只有${3!=6}$种。所以每一种都做得到，群是整个$S_3$，不会再有别的自同构。

其中一种是取共轭复数（complex conjugate）。它保持加法和乘法，不动$a$，对调$a\omega$和$a\omega^2$。

**${(x^2-2)(x^2-3)}$。** 四个根是$\pm\sqrt2$、$\pm\sqrt3$，换法有 24 种。

$\sqrt2$只能去$\pm\sqrt2$。$\sqrt3$只能去$\pm\sqrt3$。两个去处一定，自同构就定了，所以最多 4 个。

4 个都做得到。[$\sqrt3$不在$\Q(\sqrt2)$里](lesson:math.abstract-algebra.field-extensions)，$x^2-3$在它上面就不可约。先把$\sqrt2$送到$\pm\sqrt2$，再用一次[添一个根的引理](lesson:math.abstract-algebra.splitting-fields#thm-extend-one-root)，$\sqrt3$送到哪个都行。

两对根各换各的，互不相干。每个换法做两遍都复原。群不传递，$\sqrt2$到不了$\sqrt3$。前面说过，它们的平方不一样。

**素数次单位根。** 这一族后面用得最多，写成定理。

::anchor{id="thm-cyclotomic-prime-group"}
**定理**　设$p$是素数，${\zeta=e^{2\pi i/p}}$。则$\Q(\zeta)$是${x^{p-1}+\dots+x+1}$在$\Q$上的分裂域。对每个与$p$:term[互素]{id="math.abstract-algebra.coprime"}（coprime）的整数$a$，恰有一个${\sigma_a\in\Gal(\Q(\zeta)/\Q)}$使${\sigma_a(\zeta)=\zeta^a}$。把$a$的:term[剩余类]{id="math.abstract-algebra.residue-class"}（residue class）送到$\sigma_a$，是${\Z_p^\times\to\Gal(\Q(\zeta)/\Q)}$的:term[同构]{id="math.abstract-algebra.isomorphism"}。

:::proof
**证明**：${x^p-1}$的[$p$个不同的根](lesson:math.complex-analysis.complex-roots#thm-nth-roots)是${1,\zeta,\dots,\zeta^{p-1}}$。除掉${x-1}$，剩下${x^{p-1}+\dots+x+1}$，根是${\zeta,\zeta^2,\dots,\zeta^{p-1}}$。它们全在$\Q(\zeta)$里，所以$\Q(\zeta)$就是分裂域。

这个多项式[在$\Q$上不可约](lesson:math.abstract-algebra.irreducibility#thm-prime-cyclotomic)，所以它是$\zeta$的:term[极小多项式]{id="math.abstract-algebra.minimal-polynomial"}。[$\zeta$有几个合格的去处，就有几个自同构](lesson:math.abstract-algebra.galois-groups#thm-simple-automorphism-count)。去处恰有$p-1$个，每个给出一个$\sigma_a$。

${\zeta^p=1}$，所以算$\zeta^a$只看$a$的余数。于是剩余类和自同构一一对应。再验乘法：

$$
\sigma_a\sigma_b(\zeta)=\sigma_a(\zeta^b)=\sigma_a(\zeta)^b=\zeta^{ab}=\sigma_{ab}(\zeta).
$$

$\zeta$的去处相同，所以${\sigma_a\sigma_b=\sigma_{ab}}$。$\Z_p^\times$是[模$p$的单位群](lesson:math.abstract-algebra.cosets-lagrange#def-unit-group)。
:::

读法：自同构接连做，就是指数相乘。

拿${p=7}$来说，六个根的换法有 720 种，做得到的只有 6 种。${a=1}$是什么都不动。${a=6}$把$\zeta$送到${\zeta^6=\zeta^{-1}}$，每个根都送到自己的倒数，就是取共轭复数。

边界情况：${p=2}$时${\zeta=-1}$，两边都只有一个元素。$p$换成合数时，${x^{p-1}+\dots+x+1}$拆得开，这个证明就断了。

**一笔旧账。** [不可约多项式](lesson:math.abstract-algebra.irreducibility)例 2 说，${x^4-7x^2-3x+1}$模每个素数都拆得开。道理在群里，要用两件事，都是定理，这里不证。

第一件：首一的整系数多项式，设它模某个素数不可约。那么它在$\Q$上的群里，有一个换法把全部的根转成一圈。第二件：这个四次多项式的群恰是四个根的 12 个:term[偶置换]{id="math.abstract-algebra.even-permutation"}（even permutation），里面没有这样的换法。

## 几何图像

![三幅小图并排，每幅都有一个正方形，四个角是四个根：右边是 α，上面是 iα，左边是 −α，下面是 −iα。第一幅标着转 90°，四条弧形箭头沿逆时针方向从每个角指到下一个角。第二幅标着上下翻，一条水平虚线穿过 α 和 −α，一支竖直的双向箭头连着 iα 和 −iα。第三幅标着只换相邻两个，一支弧形的双向箭头只连着 α 和 iα，另外两个角没有箭头](squares.svg)

$x^4-2$的四个根是一个正方形的四个角，${\alpha=\sqrt[4]2}$。图上是 24 种换法里的三种。

左图：每个根换成逆时针方向的下一个，整个正方形转$90^\circ$。

中图：正方形沿虚线翻过去，$\alpha$和$-\alpha$不动，另外两个对调。

右图：只对调相邻的两个角，就是开头试过的第一种。本来面对面的$\alpha$和$-\alpha$，换过以后挨在了一起。

左边、中间两种，查不查得出来？查不出来的一共又有几种？例 1 见分晓。

## 例题

### 例 1　$x^4-2$的 24 种换法

求$x^4-2$在$\Q$上的:term[伽罗瓦群]{id="math.abstract-algebra.galois-group"}。24 种换法里，查不出来的是哪几种？

**为什么想到这么做**：四个根由${\alpha=\sqrt[4]2}$和$i$两样东西带出来。所以不去安排四个根，只安排$\alpha$和$i$，先数最多有几种，再说明每一种都做得到。

**推导**：四个根两两的比是$i$的幂，所以:term[分裂域]{id="math.abstract-algebra.splitting-field"}是${E=\Q(\alpha,i)}$。

:term[自同构]{id="math.abstract-algebra.field-automorphism"}$\sigma$把$\alpha$送到$x^4-2$的根，有 4 个去处。它把$i$送到$x^2+1$的根，有 2 个去处。两个去处定了，$\sigma$就定了，所以最多${4\times2=8}$个。

再证 8 个都有。取定${\beta=i^k\alpha}$。$x^4-2$由:term[艾森斯坦判别法]{id="math.abstract-algebra.eisenstein-criterion"}（Eisenstein's criterion）（素数取 2）不可约。由[添一个根的引理](lesson:math.abstract-algebra.splitting-fields#thm-extend-one-root)，有:term[环同构]{id="math.abstract-algebra.ring-isomorphism"}${\psi:\Q(\alpha)\to\Q(\beta)}$，把$\alpha$送到$\beta$。

$\Q(\alpha)$里全是实数，$i$不在里面。所以$i$在它上面的:term[极小多项式]{id="math.abstract-algebra.minimal-polynomial"}是$x^2+1$。这个多项式的系数是有理数，$\psi$不动它。再用一次同一条引理，$\psi$又延长一级，$i$送到$\pm i$都行。

得到的是不动$\Q$的:term[环同态]{id="math.abstract-algebra.ring-homomorphism"}${E\to E}$。$E/\Q$是:term[有限扩张]{id="math.abstract-algebra.finite-extension"}，所以它是自同构。8 种全做得到。

它们怎样换根？${\sigma(i)=i}$时，每个根都乘上同一个$i^k$，四个角一起转。${\sigma(i)=-i}$时，先翻过去再转。这正是正方形的 8 个:term[对称]{id="math.abstract-algebra.symmetry"}（symmetry），群:term[同构]{id="math.abstract-algebra.isomorphism"}于:term[二面体群]{id="math.abstract-algebra.dihedral-group"}（dihedral group）$D_4$。

剩下 16 种为什么露馅？四个根分成两对，每对相加得 0。

保住这两对的换法有几种？$\alpha$有 4 个去处，$-\alpha$只能跟到对面。剩下一对还有 2 种放法，一共 8 种。

所以露馅的 16 种，恰好是把一对相反数拆散了的那些。

**这意味着什么**：开头的问题有了答案，查不出来的有 8 种。查起来也省事。只要问一句「面对面的两个，加起来还是不是 0」，就把 16 种全揪出来。剩下 8 种背后都站着一个自同构，再查多少条也没有用。

### 例 2　只能转，不能对调

求${x^3-3x+1}$在$\Q$上的:term[伽罗瓦群]{id="math.abstract-algebra.galois-group"}，和$x^3-2$的比一比。

**为什么想到这么做**：[分裂域](lesson:math.abstract-algebra.splitting-fields)例 1 算过，抓住一个根，另外两个就能算出来。所以只要安排一个根的去处。

**推导**：设$\alpha_1$是一个根。照那里的结果，另外两个根是${\alpha_2=\alpha_1^2-2}$和${\alpha_3=\alpha_2^2-2}$，再来一次就回到$\alpha_1$。:term[分裂域]{id="math.abstract-algebra.splitting-field"}就是$\Q(\alpha_1)$。

多项式不可约，三个不同的根都在$\Q(\alpha_1)$里，所以[自同构恰有 3 个](lesson:math.abstract-algebra.galois-groups#thm-simple-automorphism-count)。

取把$\alpha_1$送到$\alpha_2$的那个，记作$\sigma$。它保持等式，所以

$$
\sigma(\alpha_2)=\sigma(\alpha_1)^2-2=\alpha_2^2-2=\alpha_3,\qquad \sigma(\alpha_3)=\alpha_3^2-2=\alpha_1.
$$

三个根转了一圈。群是${\{e,\sigma,\sigma^2\}}$，后两个写成:term[置换]{id="math.abstract-algebra.permutation"}就是$(1\ 2\ 3)$和$(1\ 3\ 2)$。

只对调$\alpha_1$和$\alpha_2$会怎样？等式${\alpha_2=\alpha_1^2-2}$变成${\alpha_1=\alpha_2^2-2}$。右边是$\alpha_3$，不是$\alpha_1$，露馅。另外两种对调，同样被这一圈等式揪出来。

**这意味着什么**：两个三次多项式都拆不开，群都是传递的。$x^3-2$的 6 种换法全做得到，这里只做得到 3 种。根之间的关系越多，能藏身的换法就越少。

## 常见误区

- 「$n$次多项式的:term[伽罗瓦群]{id="math.abstract-algebra.galois-group"}有$n!$个元素。」$n!$是上限。$x^3-3x+1$的只有 3 个，$x^4-2$的只有 8 个。
- 「$n$次扩张有$n$个:term[自同构]{id="math.abstract-algebra.field-automorphism"}。」$\Q(\sqrt[3]2)/\Q$是 3 次的，自同构只有一个。去处要在域里，才算数。
- 「自同构把大的送到大的，把实数送到实数。」它只保证加减乘除。$\Q(\sqrt2)$里的对调把正数$\sqrt2$送到负数。$x^3-2$的:term[分裂域]{id="math.abstract-algebra.splitting-field"}里，有自同构把实数$\sqrt[3]2$送到$\sqrt[3]2\,\omega$。
