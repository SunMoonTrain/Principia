---
id: math.abstract-algebra.finite-fields
title: |
  有限域
goal: |
  知道有限域的元素个数恰好是素数的幂，会构造$\mathbb{F}_4$、$\mathbb{F}_8$并在其中计算，并证明有限域的非零元素组成循环群。
prerequisites: [math.abstract-algebra.splitting-fields, math.abstract-algebra.cyclic-groups]
minutes: 91
summary: |
  有限域有素数幂个元素，不计同构各恰一个，非零元素成循环群。
status: reviewed
---

## 这一节要回答的问题

二维码（QR code）中间常印着一个商标，盖掉了一块，手机照样扫得出。被盖掉的部分是解方程解出来的。

每 8 格黑白算作一个数，一共 256 种。解方程要加减乘除。照钟表那样满 256 归零，${2\times128}$就成了 0，除法做不成。

那么 256 个数，怎样才除得了？换成 100 个数呢？

## 讲解

### 四个数，没得选

256 太多，先拿两格试。两格黑白有四种：00、01、10、11。要给这四个数定加法、乘法，使不是 0 的都能做除数。

照$\Z_4$的规矩不行，${2\times2=0}$。换一个最省事的加法：逐位相加，逢 2 归 0。例如${10+11=01}$，每个数加自己都得 00。

乘法怎么定？00 当 0，01 当 1。剩下的，10 叫$a$，11 叫$b$，所以${b=a+1}$。

现在问$a^2$是哪一个。只有四种可能，一个个来排除。

- 是 0？:term[域]{id="math.abstract-algebra.field"}（field）里，不是 0 的数相乘不会得 0。
- 是$a$？两边约去$a$，就有${a=1}$，不对。
- 是 1？那么${(a+1)^2=a^2+a+a+1=1+1=0}$，$b$的平方是 0，也不对。

只剩${a^2=b}$。后面的跟着就定了：

$$
ab=a(a+1)=a^2+a=b+a=1,\qquad b^2=a^2+1=b+1=a.
$$

| $\times$ | $0$ | $1$ | $a$ | $b$ |
| --- | --- | --- | --- | --- |
| $0$ | $0$ | $0$ | $0$ | $0$ |
| $1$ | $0$ | $1$ | $a$ | $b$ |
| $a$ | $0$ | $a$ | $b$ | $1$ |
| $b$ | $0$ | $b$ | $1$ | $a$ |

$a$和$b$互为倒数，除法做得成。加法照这样定，乘法就没得选。可是「只能这样」还不等于「这样就行」：结合律、分配律都没有查。

好在这张表早就见过。乘法只用了一条规矩：见到$a^2$，换成${a+1}$。这正是在${\Z_2[x]/(x^2+x+1)}$里算。

::anchor{id="def-f4"}
${x^2+x+1}$在$\Z_2$里没有根，所以[在$\Z_2$上不可约](lesson:math.abstract-algebra.irreducibility#thm-low-degree)，${\Z_2[x]/(x^2+x+1)}$[是域](lesson:math.abstract-algebra.irreducibility#thm-irreducible-quotient-field)。它有 4 个元素${0,1,\alpha,\alpha+1}$，$\alpha$是$x$的类，满足${\alpha^2=\alpha+1}$。这个域记作$\mathbb F_4$。

读法：两个比特当一个数。加法逐位加，乘法见到$\alpha^2$就换成${\alpha+1}$。

[整环与域](lesson:math.abstract-algebra.integral-domains)的误区里说过，4 个元素的域是有的。就是它。

::anchor{id="def-finite-field"}
只有有限个元素的域，叫作:term[有限域]{id="math.abstract-algebra.finite-field"}（finite field）。

为什么单独起名：加减乘除样样做得成，元素又只有有限个，每个都能用几个比特写准。电脑算起来一点误差也没有，实数做不到这样。

边界情况：$p$是素数时，$\Z_p$是有限域。最小的是$\Z_2$，因为域里${1\ne0}$。$\Q$不是有限域，$\Z_4$只是环，不是域。

### 没有 100 个元素的

先看 6。照着刚才的办法，6 个数也试一试，会撞上什么？

从 1 开始，一个一个往上加 1。元素有限，迟早回到 0。[第一次回到 0，恰好用了素数个](lesson:math.abstract-algebra.integral-domains#thm-characteristic)。

假如用了 2 个。那么任何$x$加自己都是 0，因为${x+x=(1+1)x}$。0、1 以外再取一个$x$，${x+1}$也跟着来，就有了四个。

还缺两个。可是再添一个$y$，它加上原来的四个，又是四个新的，一下子到了 8 个。6 被跳过去了。

假如用了 3 个，0、1、2 是一层。再添一个$x$，$x$和$2x$各带来一层，变成 9 个。用了 5 个，添一个就到 25 个。

道理是一样的：每添一样新东西，元素个数就乘一次$p$。

::anchor{id="thm-finite-field-order"}
**定理**　设$F$是:term[有限域]{id="math.abstract-algebra.finite-field"}。则$F$的:term[特征]{id="math.abstract-algebra.characteristic"}（characteristic）是素数$p$，$F$里包含$\Z_p$的一份副本，元素个数是$p^n$，$n$是某个正整数。

:::proof
**证明**：元素有限，把 1 一直加下去，和里总有两个相同，相减得 0。所以特征不是 0，[是素数](lesson:math.abstract-algebra.integral-domains#thm-characteristic)，记作$p$。

取 0 个 1、1 个 1，一直到$p-1$个 1，各自加起来，得到$p$个元素，各不相同。它们相加、相乘，就是个数在$\Z_p$里相加、相乘。这就是$\Z_p$的副本，看成一回事。

于是$F$是$\Z_p$的:term[扩张]{id="math.abstract-algebra.field-extension"}（field extension），也就是[$\Z_p$上的向量空间](lesson:math.abstract-algebra.field-extensions#def-vector-space-over-field)（vector space）。它只有有限个元素，全体元素就生成它，[所以有一组基](lesson:math.abstract-algebra.field-extensions#thm-dimension-over-field)$e_1,\dots,e_n$。

$F$的每个元素恰有一种写法：

$$
c_1e_1+c_2e_2+\dots+c_ne_n,\qquad c_i\in\Z_p.
$$

每个系数有$p$种取法，一共$p^n$个元素。$F$里${1\ne0}$，所以${n\ge1}$。
:::

读法：有限域的元素，就是一排$n$个$\Z_p$里的数，加法逐位加。${p=2}$时，正是一排比特。

所以开头的第二个问题有了答案：${100=2^2\times5^2}$，不是一个素数的幂，100 个元素的域没有。6 个、10 个的也没有。

${256=2^8}$，没有被排除。加法已经定了，就是 8 个比特逐位加。还缺乘法。

「有限」不能省。$\Q$的特征是 0，里面没有哪个$\Z_p$的副本。

### 八个数的乘法

照$\mathbb F_4$的样子，找一个三次的:term[不可约多项式]{id="math.abstract-algebra.irreducible-polynomial"}（irreducible polynomial），就造得出 8 个元素的。

::anchor{id="def-f8"}
${x^3+x+1}$在$\Z_2$里没有根，:term[次数]{id="math.abstract-algebra.polynomial-degree"}（degree）是 3，所以[在$\Z_2$上不可约](lesson:math.abstract-algebra.irreducibility#thm-low-degree)，${\Z_2[x]/(x^3+x+1)}$是:term[域]{id="math.abstract-algebra.field"}。它有 8 个元素${c_2\alpha^2+c_1\alpha+c_0}$，$\alpha$是$x$的类，满足${\alpha^3=\alpha+1}$。这个域记作$\mathbb F_8$，元素写成三个比特$c_2c_1c_0$。

例如 110 是${\alpha^2+\alpha}$，011 是${\alpha+1}$。加法逐位加，减法和加法是一回事。

乘$\alpha$最省事：整排左移一位。左边顶出来一个 1，它就是$\alpha^3$，换成${\alpha+1}$，也就是再加上 011。

从 001 起，一次次乘$\alpha$：

| 幂 | $\alpha^0$ | $\alpha^1$ | $\alpha^2$ | $\alpha^3$ | $\alpha^4$ | $\alpha^5$ | $\alpha^6$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 比特 | 001 | 010 | 100 | 011 | 110 | 111 | 101 |

再乘一次，101 左移顶出一个 1，剩 010，加上 011，回到 001。所以${\alpha^7=1}$。

七个不是 0 的数，全在表里，一个不重，一个不漏。于是乘法不用再展开化简，查表就行：

$$
110\times111=\alpha^4\cdot\alpha^5=\alpha^9=\alpha^2=100.
$$

倒数也一样，${\frac1{\alpha^k}=\alpha^{7-k}}$。这和从前用对数表把乘法变成加法是一个道理。

这张表得来太顺，要留个心眼。[分裂域](lesson:math.abstract-algebra.splitting-fields)里用$x^2+1$给$\Z_3$造过 9 个元素的域。

那里$x$的类记作$\beta$。${\beta^2=-1}$，所以${\beta^4=1}$。它的幂只有 4 个，另外 4 个不是 0 的数走不到。

换一个数就行：${(\beta+1)^2=2\beta}$，${(\beta+1)^4=-4=-1}$，要到 8 次方才回到 1。

那么是不是每个有限域里，都找得到一个走遍全圈的数？先记下这个问题。

### 一个多项式点出全体元素

先找一条对每个元素都成立的规矩。$\mathbb F_8$里不是 0 的数，7 次方都是 1。换个域也这样。

::anchor{id="thm-field-fermat"}
**定理**　设$F$是有$q$个元素的:term[有限域]{id="math.abstract-algebra.finite-field"}。则$F$的每个元素$a$都满足${a^q=a}$。并且在$F[x]$里，$x^q-x$恰好是全体${x-a}$之积，$a$取遍$F$的元素。

:::proof
**证明**：${a=0}$时成立。不是 0 的元素都可逆，对乘法成:term[群]{id="math.abstract-algebra.group"}（group），有$q-1$个元素。由[阶整除群的元素个数](lesson:math.abstract-algebra.cosets-lagrange#thm-order-divides)，${a^{q-1}=1}$。两边乘$a$，得${a^q=a}$。

所以$F$的$q$个元素都是$x^q-x$的根。由[不同的根各带一个一次因式](lesson:math.abstract-algebra.polynomial-rings#thm-root-count)，全体${x-a}$之积整除它。两边都是$q$次，首项系数都是 1，所以相等。
:::

读法：$x^q-x$的根，就是整个域，不多不少。取${F=\Z_p}$，就是:term[费马小定理]{id="math.abstract-algebra.fermat-little-theorem"}（Fermat's little theorem）。

拿$\mathbb F_4$对一下。系数模 2，

$$
x^4-x=x(x+1)(x^2+x+1).
$$

前两个因式的根是 0 和 1，后一个的根是$\alpha$和${\alpha+1}$。四个元素全在这里。

代进去处处得 0，不等于多项式是 0。$x^q-x$代进$F$的每个元素都得 0，它却是一个$q$次的多项式。

### 要几个就有几个

怎样造 256 个元素的？照老办法，要在$\Z_2$上找一个 8 次的:term[不可约多项式]{id="math.abstract-algebra.irreducible-polynomial"}。换成$2^{1000}$个元素的，就要找 1000 次的。凭什么一定找得到？

刚才的定理给了另一条路。要是真有$q$个元素的域，它的元素就是$x^q-x$的全部根。那么倒过来：先把$x^q-x$的根造齐，再看它们自己是不是一个域。

根怎样造齐，[分裂域](lesson:math.abstract-algebra.splitting-fields#thm-splitting-exists)那一节讲过。

::anchor{id="thm-finite-field-exists"}
**定理**　设$p$是素数，$n$是正整数，${q=p^n}$。则有恰好$q$个元素的:term[域]{id="math.abstract-algebra.field"}。

:::proof
**证明**：取$x^q-x$在$\Z_p$上的:term[分裂域]{id="math.abstract-algebra.splitting-field"}（splitting field）$E$。它在$E$里的根，就是满足${a^q=a}$的元素。全体这样的元素记作$S$。

**根恰有$q$个。** $x^q-x$的:term[形式导数]{id="math.abstract-algebra.formal-derivative"}（formal derivative）是${qx^{q-1}-1}$。$E$的:term[特征]{id="math.abstract-algebra.characteristic"}是$p$，$q$是它的倍数。所以导数就是$-1$。

$-1$和谁都没有次数不小于 1 的公因式，[所以没有重根](lesson:math.abstract-algebra.splitting-fields#thm-repeated-root)。这个多项式是$q$次的，在$E$里分裂，恰有$q$个不同的根。

**根对加减乘除封闭。** 设$a$、$b$都在$S$里。特征$p$的域里，[$p$次方保持加法](lesson:math.abstract-algebra.integral-domains#thm-freshman-dream)，接连做$n$次也一样：

$$
(a+b)^q=a^q+b^q=a+b.
$$

所以和在$S$里。$p-1$个$a$相加，得到的正是$-a$，所以相反数也在。积和倒数更直接，${(ab)^q=ab}$，${a\ne0}$时${(a^{-1})^q=a^{-1}}$。0 和 1 当然也在。

所以$S$自己就是一个域，有$q$个元素。
:::

读法：$q$个根凑在一起，自己就是一个域，不用再添别的。

这个证明不必先知道有没有$n$次的不可约多项式。反过来，以后倒能由它推出：每个次数的都有。

「$q$是素数幂」用了两次。一次是导数变成$-1$，一次是$q$次方保持加法。

造法却不止一种。${x^3+x^2+1}$在$\Z_2$里也没有根，用它也造得出 8 个元素的域。同样是 010 乘 100，那边得 101，这边得 011。造出来的会不会是两个不同的域？

::anchor{id="thm-finite-field-unique"}
**定理**　设$K$、$L$是两个:term[有限域]{id="math.abstract-algebra.finite-field"}，元素个数相同。则$K$与$L$之间有:term[环同构]{id="math.abstract-algebra.ring-isomorphism"}（ring isomorphism）。

:::proof
**证明**：设都有$q$个元素。$q$是一个素数的幂，这个素数由$q$定下来，记作$p$。所以两个域的特征都是$p$，都包含$\Z_p$。

看$x^q-x$。$K$的$q$个元素都是它的根，所以它在$K$上分裂。$K$又恰好由这些根组成，所以$K$是它在$\Z_p$上的分裂域。$L$也一样。

[同一个多项式在同一个域上的分裂域都同构](lesson:math.abstract-algebra.splitting-fields#thm-splitting-unique)。
:::

::anchor{id="def-fq"}
设$q$是素数的幂。有$q$个元素的域不计同构只有一个，记作$\mathbb F_q$，也叫$q$个元素的伽罗瓦域（Galois field）。${q=p}$是素数时，$\mathbb F_p$就是$\Z_p$。

读法：只要报出元素个数，是哪个域就定了，不计同构。可是 010 乘 100，两边的得数明明不一样。这笔账怎么算，留给第 8 题。

群没有这样干脆。4 个元素的群，不计同构有两种。4 个元素的域只有一个。

提醒：$n$不小于 2 时，$\mathbb F_{p^n}$不是$\Z_{p^n}$。前者里$p$个 1 相加就是 0，后者里要$p^n$个。

1830 年，18 岁的伽罗瓦（Évariste Galois）发表了造这种数的办法，第 3 题就是他举的例子。1893 年，摩尔（E. H. Moore）在芝加哥的数学大会上证明，除了伽罗瓦的那些，再没有别的有限域。

### 排成一圈

回到记下的问题。$\mathbb F_8$里，$\alpha$的幂走遍了 7 个不是 0 的数。换成别的:term[有限域]{id="math.abstract-algebra.finite-field"}，总有这样一个数吗？

一个个去找，看不出为什么一定有。换一个问法：数人头。在$q-1$个元素里，第一次回到 1 要走$d$步的，有几个？

要是每种步数的人数都有上限，上限加起来又刚好等于总人数，那就每一种都得满员。走满全圈的那一种，也就缺不了。

::anchor{id="thm-multiplicative-group-cyclic"}
**定理**　设$F$是:term[域]{id="math.abstract-algebra.field"}，$G$由$F$的有限个非零元素组成，对乘法成群。则$G$是:term[循环群]{id="math.abstract-algebra.cyclic-group"}（cyclic group）。特别地，有限域$\mathbb F_q$的全体非零元素，组成$q-1$个元素的循环群。

:::proof
**证明**：设$G$的元素有$m$个，每个元素的:term[阶]{id="math.abstract-algebra.element-order"}（order of an element）[都整除$m$](lesson:math.abstract-algebra.cosets-lagrange#thm-order-divides)。设$d$是$m$的正因数。阶是$d$的元素的个数，记作$\psi(d)$。所有元素按阶分组，所以$\psi(d)$全加起来是$m$。

**$\psi(d)$不超过$\varphi(d)$**，$\varphi$是:term[欧拉函数]{id="math.abstract-algebra.euler-phi"}（Euler's totient function）。没有阶是$d$的元素时，不用证。

设$g$的阶是$d$。它的$d$个幂${1,g,\dots,g^{d-1}}$各不相同，都满足${x^d=1}$。$x^d-1$[至多有$d$个根](lesson:math.abstract-algebra.polynomial-rings#thm-root-count)，已经被它们占满了。

所以阶是$d$的元素，全在这$d$个幂里。$d$个元素的循环群，[单个元素就能生成它的，恰有$\varphi(d)$个](lesson:math.abstract-algebra.cyclic-groups#thm-generators)。于是这时${\psi(d)=\varphi(d)}$。

**合起来刚好用满。** 把同样的分组用到$\Z_m$上。$d$是$m$的正因数时，$d$个元素的:term[子群]{id="math.abstract-algebra.subgroup"}（subgroup）[恰有一个](lesson:math.abstract-algebra.cyclic-groups#thm-cyclic-subgroups)，它是循环的。

阶是$d$的元素，每一个都生成这个子群。所以它们恰好就是这个子群的:term[生成元]{id="math.abstract-algebra.generator"}（generator），有$\varphi(d)$个。于是

$$
\sum_{d\mid m}\psi(d)=m=\sum_{d\mid m}\varphi(d).
$$

左边每一项都不超过右边对应的一项，和却相等，所以项项相等。取${d=m}$，得${\psi(m)=\varphi(m)\ge1}$。阶是$m$的元素真的有，它生成$G$。
:::

读法：域里的方程根不会太多，每种阶的元素也就不会太多。人数又要凑满，所以$m$的每个因数都有元素拿它当阶。

拿 9 个元素的域数一次。不是 0 的有 8 个，还是用${\beta^2=-1}$的那个$\beta$来写：

| 阶 | 1 | 2 | 4 | 8 |
| --- | --- | --- | --- | --- |
| 元素 | $1$ | $-1$ | $\pm\beta$ | $\pm1\pm\beta$ |
| 个数 | 1 | 1 | 2 | 4 |

$\varphi$在 1、2、4、8 处的值正是 1、1、2、4，加起来是 8。走得满 8 步的，有 4 个。

「域」不能省。换成$\Z_8$，1、3、5、7 的平方都是 1，${x^2=1}$有四个解。这四个数对乘法成群，没有谁走得遍。

$F$可以是无限的，只要$G$有限。例如$\C$里的$n$个$n$次单位根（root of unity），组成的群就是循环的。

$F$取$\Z_p$，就得到：总有一个数，它的各次幂走遍 1 到$p-1$。[有限阿贝尔群的结构](lesson:math.abstract-algebra.finite-abelian-groups#thm-prime-units-cyclic)里用另一种办法证过它。

::anchor{id="def-primitive-element"}
若$g$的各次幂走遍$\mathbb F_q$的全部非零元素，就说$g$是$\mathbb F_q$的:term[本原元]{id="math.abstract-algebra.primitive-element"}（primitive element）。

读法：不停地乘它，要走满$q-1$步才回到 1。

为什么单独起名：有了一个本原元，就有了一张对数表，乘除变成指数的加减。每个有限域都有，一共$\varphi(q-1)$个。

边界情况：$\mathbb F_2$只有一个非零元素，1 就是本原元。${q>2}$时，1 不是。

本原元还兑现了前面欠下的一件事。

::anchor{id="thm-irreducible-every-degree"}
**推论**　设$p$是素数，$n$是正整数。则$\Z_p$上有$n$次的:term[不可约多项式]{id="math.abstract-algebra.irreducible-polynomial"}。

:::proof
**证明**：取$\mathbb F_{p^n}$的本原元$g$。$g$的幂已经走遍全部非零元素，所以$\Z_p(g)$就是整个域。它有$p^n$个元素，在$\Z_p$上的次数是$n$。$g$在$\Z_p$上的:term[极小多项式]{id="math.abstract-algebra.minimal-polynomial"}（minimal polynomial）不可约，[次数正是$n$](lesson:math.abstract-algebra.field-extensions#thm-simple-algebraic)。
:::

读法：1000 次的也有，一定找得到。所以每个有限域都能像$\mathbb F_4$、$\mathbb F_8$那样，用一个多项式造出来。

提醒一个撞名的词。工程书上把「根是本原元的不可约多项式」叫 primitive polynomial。[本原多项式](lesson:math.abstract-algebra.irreducibility#def-primitive-polynomial)在本领域指系数没有公共素因数，是另一回事。

### 大域里的小域

$\mathbb F_4$有 4 个元素，$\mathbb F_8$有 8 个。$\mathbb F_8$里藏着一个$\mathbb F_4$吗？

藏不住。假如有，$\mathbb F_8$就是$\mathbb F_4$上的向量空间，元素个数是 4 的幂。8 不是。

::anchor{id="thm-finite-subfields"}
**定理**　设$p$是素数，$n$是正整数。(1) $\mathbb F_{p^n}$的子域（subfield）的元素个数都是$p^d$，$d$整除$n$。(2) 对$n$的每个正因数$d$，恰有一个$p^d$个元素的子域，就是满足${a^{p^d}=a}$的元素全体。

:::proof
**证明**：(1) 设$K$是子域。它含有 1，特征也是$p$，所以有$p^d$个元素，${[K:\Z_p]=d}$。由[次数的乘法公式](lesson:math.abstract-algebra.field-extensions#thm-tower)，$d$整除$n$。

(2) 设${n=dk}$。取$x^{p^d}-x$在$\mathbb F_{p^n}$上的:term[分裂域]{id="math.abstract-algebra.splitting-field"}$E$。照[存在那条定理的证明](lesson:math.abstract-algebra.finite-fields#thm-finite-field-exists)，它在$E$里有$p^d$个不同的根，这些根组成一个域。

要说明的是，根都在$\mathbb F_{p^n}$里。取一个根$b$。${b^{p^d}=b}$，每取一次$p^d$次方都不变。接连取$k$次，得${b^{p^n}=b}$。

所以$b$是$x^{p^n}-x$的根。这个多项式的根，已经被$\mathbb F_{p^n}$的$p^n$个元素占满，所以$b$就是其中一个。于是得到一个$p^d$个元素的子域。

反过来，$p^d$个元素的子域，每个元素都满足${a^{p^d}=a}$。这样的元素只有$p^d$个，所以只能是刚才那一个。
:::

读法：小域在不在大域里，看$d$整除不整除$n$，不看个数大小。每种个数至多一个。

例如${256=2^8}$，8 的因数是 1、2、4、8。所以$\mathbb F_{256}$的子域有 2、4、16、256 个元素，一个套一个。

### 一个根带出全部

[分裂域](lesson:math.abstract-algebra.splitting-fields)一开头就问：添一个根，别的根跟不跟着来？在$\Q$上，有时跟，有时不跟。在$\Z_p$上呢？

看$\mathbb F_8$。$\alpha$是${x^3+x+1}$的根，${\alpha^3+\alpha+1=0}$。整条等式平方，特征是 2，平方保持加法：

$$
(\alpha^2)^3+\alpha^2+1=0.
$$

$\alpha^2$也是根。再平方，$\alpha^4$也是。再来一次是$\alpha^8$，又回到$\alpha$。三个根齐了，一个也没有另外添。

::anchor{id="def-frobenius"}
设域$F$的:term[特征]{id="math.abstract-algebra.characteristic"}是素数$p$。把$a$送到$a^p$的映射${F\to F}$，叫作$F$的:term[弗罗贝尼乌斯映射]{id="math.abstract-algebra.frobenius-map"}（Frobenius map）。

读法：人人都取$p$次方。平常这会把加法弄乱，在特征$p$的域里却不会。

::anchor{id="thm-frobenius"}
**定理**　设$\sigma$是$\mathbb F_{p^n}$的弗罗贝尼乌斯映射，$p$是素数。则 (1) $\sigma$保持加法和乘法，是$\mathbb F_{p^n}$到自己的一一对应；(2) $\sigma$不动的元素恰好是$\Z_p$的元素；(3) $\sigma$接连做$n$次，每个元素都回到原处，做的次数是小于$n$的正整数时做不到。

:::proof
**证明**：(1) ${(ab)^p=a^pb^p}$，加法见[$p$次方保持加法](lesson:math.abstract-algebra.integral-domains#thm-freshman-dream)。[域出发的环同态都是单射](lesson:math.abstract-algebra.maximal-ideals#thm-field-hom-injective)。从有限集到自己的单射，也是满射。

(2) 不动就是${a^p=a}$。$\Z_p$的元素都满足，一共$p$个。$x^p-x$至多有$p$个根，所以没有别的。

(3) 做$m$次，得$a^{p^m}$。${m=n}$时就是$a$。${0<m<n}$时，每个元素都回到原处的话，$x^{p^m}-x$就有$p^n$个根，比次数还多，不可能。
:::

「有限」用在满射上。无限的域里可以不满：在$\Z_p[x]$的:term[分式域]{id="math.abstract-algebra.fraction-field"}（field of fractions）里，$x$就不是谁的$p$次方。假如${x=\bigl(\frac uv\bigr)^p}$，就有${xv^p=u^p}$。左边的次数除以$p$余 1，右边的是$p$的倍数，对不上。

::anchor{id="thm-one-root-enough"}
**定理**　设$f$是$\Z_p$上$n$次的:term[不可约多项式]{id="math.abstract-algebra.irreducible-polynomial"}，$p$是素数，$\beta$是$f$在某个扩张里的根。则$f$在$\Z_p(\beta)$上分裂，$n$个根各不相同，恰好是${\beta,\beta^p,\beta^{p^2},\dots,\beta^{p^{n-1}}}$。

:::proof
**证明**：$\Z_p(\beta)$是$\Z_p$的扩张，次数和$f$的一样。所以它有$p^n$个元素。记它的弗罗贝尼乌斯映射为$\sigma$。

$f$的系数在$\Z_p$里，$\sigma$不动它们。把$\sigma$用在${f(\beta)=0}$上，得${f(\beta^p)=0}$。所以根的$p$次方还是根。一次次用下去，列出的$n$个都是根。

再说明它们各不相同。假如${\beta^{p^i}=\beta^{p^j}}$，${0\le i<j\le n-1}$，记${m=j-i}$。$\sigma$是单射，两边各退回$i$步，得${\beta^{p^m}=\beta}$。

所以做$m$次$\sigma$，$\beta$不动。$\Z_p$的元素也不动。

域里每个元素都是$\beta$的多项式，系数在$\Z_p$里。做$m$次$\sigma$仍保持加法和乘法，所以每个元素都不动。可${0<m<n}$，刚证过这不可能。

$n$次多项式有了$n$个不同的根，就分裂了。
:::

读法：$\Z_p$上的不可约多项式，添进一个根，全部的根跟着就来，每个是前一个的$p$次方。

所以[分裂域](lesson:math.abstract-algebra.splitting-fields)那一节的梯子，从$\Z_p$上的不可约多项式搭起，只有一级。可约的不一定，几个因式的根可能要分几次添。特征$p$的域上可以有「不可约却有重根」的怪事，$\Z_p$上没有。

把域原样搬到自己、加法和乘法都保持的一一对应，叫自同构（automorphism）。$\sigma$就是一个，$\Z_p$的元素它还一个不动。[伽罗瓦群](lesson:math.abstract-algebra.galois-groups#def-field-automorphism)里装的，正是这样的自同构。

## 几何图像

![左图：七个圆圈排成一圈，每个圈里写三个比特，圈外写它是 α 的几次幂。从正上方起顺时针依次是 001、010、100、011、110、111、101，对应 α 的 0 到 6 次幂。相邻的圈之间有顺时针的箭头，圈的中央写着每走一步乘 α。右图：六个方框，写着六个域的元素个数。最上面是 1048576，即 2 的 20 次方；第二层左边是 16，即 2 的 4 次方，右边是 1024，即 2 的 10 次方；第三层左边是 4，即 2 的平方，右边是 32，即 2 的 5 次方；最下面是 2。连线有七条：最上面连着第二层的两个，16 连着 4，1024 连着 4 和 32，最下面连着第三层的两个](fields.svg)

左图是$\mathbb F_8$的七个非零元素。顺着箭头走一步，就是乘一次$\alpha$。两个数相乘，把各自走的步数加起来，满 7 减 7。

右图是$2^{20}$个元素的域里的全部子域。方框里是元素个数，有线相连时，下面的在上面的里面。它就是 20 的正因数按整除画的图。

16 是 32 的一半，两个框之间却没有往上走的路。4 不整除 5。

## 例题

### 例 1　坏了两块硬盘

存储机柜里常有一种叫 RAID 6 的办法：一组硬盘里，任意两块坏了，内容还算得回来。

真的系统在 256 个元素的域里算，一个字节是一个数。这里缩成三个比特，在$\mathbb F_8$里算。

三块数据盘上各有一个数$D_0,D_1,D_2$，另外两块校验盘写着

$$
P=D_0+D_1+D_2,\qquad Q=D_0+\alpha D_1+\alpha^2D_2.
$$

现在$D_1$、$D_2$两块坏了。剩下的读数是${D_0=111}$，${P=001}$，${Q=011}$。求$D_1$、$D_2$。

**为什么想到这么做**：两个未知数，两个方程，照中学的消元法做。中学靠除法，$\mathbb F_8$里也有除法。乘除查讲解里的幂表，加减逐位做。

**推导**：把$D_0$移过去。特征是 2，减就是加：

$$
D_1+D_2=001+111=110,\qquad \alpha D_1+\alpha^2D_2=011+111=100.
$$

第一个方程乘$\alpha$，消去$D_1$。${110=\alpha^4}$，乘$\alpha$得${\alpha^5=111}$。所以${\alpha D_1+\alpha D_2=111}$。

和第二个方程相加：

$$
(\alpha^2+\alpha)D_2=100+111=011.
$$

左边的系数是 110，也就是$\alpha^4$。右边${011=\alpha^3}$。相除，指数相减：

$$
D_2=\frac{\alpha^3}{\alpha^4}=\alpha^{-1}=\alpha^6=101,\qquad D_1=110+101=011.
$$

代回去核对$Q$：${\alpha\cdot011=\alpha^4=110}$，${\alpha^2\cdot101=\alpha^8=\alpha=010}$。${111+110+010=011}$，对得上。

**这意味着什么**：要除的是${\alpha^2+\alpha}$，它不是 0，所以除得了。坏的换成别的两块数据盘，要除的是$\alpha$的两个不同的幂之和，同样不是 0。

在$\mathbb F_8$里，$\alpha$有 7 个不同的幂，所以这样至多管 7 块数据盘。换成 256 个元素的域，拿一个:term[本原元]{id="math.abstract-algebra.primitive-element"}当$\alpha$，就能管 255 块。

开头的二维码也是这样补的。每个字节是一个数，另外印上几个校验字节，各给一个方程。商标盖坏的那几个字节就是未知数。手机事先不知道坏的是哪几个，连位置也要解出来，所以校验字节得多备一些。

### 例 2　加密标准里的一次乘法

高级加密标准 AES（Advanced Encryption Standard）2001 年发布，网页、无线网天天在用。它把一个字节的 8 个比特看成$\Z_2$上次数低于 8 的多项式，在

$$
\Z_2[x]/(x^8+x^4+x^3+x+1)
$$

里做乘法。标准里举的例子是：十六进制的字节 57 和 83 相乘，得 c1。

(1) 把它算出来。十六进制的一位是四个比特，a 到 f 是 10 到 15。

(2) 化简用的多项式换成更简单的$x^8+1$，会丢掉什么？

**为什么想到这么做**：直接展开有 15 个系数，容易乱。照$\mathbb F_8$里的办法，只做「乘$x$」这一步。左移一位，顶出 1 就把$x^8$换成${x^4+x^3+x+1}$，也就是再加上 1b。

**推导**：(1) 57 是 01010111。一次次乘$x$，依次得到

$$
57,\ \mathrm{ae},\ 47,\ \mathrm{8e},\ 07,\ \mathrm{0e},\ \mathrm{1c},\ 38.
$$

第二步是第一次顶出 1：ae 是 10101110，左移剩 01011100，即 5c，加上 1b 得 47。

83 是 10000011，也就是${x^7+x+1}$。所以取第 7 次、第 1 次和第 0 次的结果相加：

$$
38+\mathrm{ae}+57=96+57=\mathrm{c1}.
$$

(2) 在$\Z_2$上，${x^8+1=(x+1)(x^7+x^6+\dots+x+1)}$。右边两个因式对应字节 03 和 ff。换成$x^8+1$以后，它们都不是 0，相乘却得 0。

所以 03 没有倒数。拿它去乘，两个不同的字节可以得到同一个结果，收信的人就分不清了。

AES 里有一步要对字节求倒数，解密时还要倒回来。标准里的那个八次多项式不可约，所以:term[商环]{id="math.abstract-algebra.quotient-ring"}（quotient ring）是:term[域]{id="math.abstract-algebra.field"}，255 个非零的字节个个有倒数。

**这意味着什么**：乘完要除以一个多项式，为的是把结果压回 8 个比特。偏要选不可约的，为的是每一步都能退回去。

## 常见误区

- 「$\mathbb F_9$就是$\Z_9$。」不对。$\Z_9$里${3\times3=0}$，它不是域。$\mathbb F_9$里 1 加三次就回到 0。
- 「$\mathbb F_{16}$的元素是$\mathbb F_{32}$的一半，所以在里面。」不对。${16=2^4}$，${32=2^5}$，4 不整除 5。$\mathbb F_{32}$里只有两个子域：$\mathbb F_2$和它自己。
- 「不可约多项式的根都是:term[本原元]{id="math.abstract-algebra.primitive-element"}。」不对。$\Z_3$上$x^2+1$的根，4 次方就是 1，走不遍 8 个非零元素。本原元一定有，不一定是$x$的类。
- 「256 个元素的:term[有限域]{id="math.abstract-algebra.finite-field"}里，1 要加 256 次才回到 0。」不对。256 是 2 的幂，1 加 1 就是 0。走得远的是乘法，本原元要乘 255 次才回到 1。
