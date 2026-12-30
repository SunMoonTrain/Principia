---
id: math.abstract-algebra.field-extensions
title: |
  域扩张与代数元
goal: |
  会求代数元的极小多项式和扩张的次数，用次数的乘法公式计算，并证明代数数的和、差、积、商仍是代数数。
prerequisites: [math.abstract-algebra.irreducibility, math.linear-algebra.vector-spaces, math.complex-analysis.complex-roots]
minutes: 101
summary: |
  有限扩张${F\subseteq K\subseteq E}$里，${[E:F]=[E:K][K:F]}$，元素都是代数元。
status: reviewed
---

## 这一节要回答的问题

$\sqrt2+\sqrt3$约是 3.1463，离$\pi$只差 0.0047。哲学家波普尔（Karl Popper）猜，柏拉图也许知道这件事，却定不下来：两个数究竟相等，还是只差一点？波普尔自己也说，没有直接的证据。

把这个数记作$\theta$。只给你$\theta$和全体有理数，只许加减乘除。能不能把$\sqrt2$单独算出来？两个数已经加在一起了，看着分不开。

再问一句：不算小数，凭什么断定$\theta$不是$\pi$？

## 讲解

### 先动手拆一拆

拿$\theta$乘自己，看看出现什么：

$$
\begin{aligned}
\theta^2&=5+2\sqrt6,\\
\theta^3&=(5+2\sqrt6)(\sqrt2+\sqrt3)=11\sqrt2+9\sqrt3.
\end{aligned}
$$

第二行里，$\sqrt2$和$\sqrt3$又出来了，份数却和$\theta$里不一样。减去 9 个$\theta$，$\sqrt3$就消掉：

$$
\sqrt2=\frac{\theta^3-9\theta}2,\qquad \sqrt3=\theta-\sqrt2.
$$

分得开。所以知道了$\theta$，就等于同时知道$\sqrt2$和$\sqrt3$。

这是碰巧吗？换成${\sqrt2+\sqrt[3]5}$还行不行？从$\sqrt[3]2$出发，又能不能算出$\sqrt2$？一个个去凑，凑不出来的时候，说不清是没有，还是没有找到。

得换个问法。不问某一个数算不算得出，先问：从$\theta$出发算得出的数，全体有多大？

### 添进一个数

::anchor{id="def-field-extension"}
设$F$、$E$都是:term[域]{id="math.abstract-algebra.field"}（field），${F\subseteq E}$，$F$的加法、乘法就是$E$的加法、乘法。这时说$E$是$F$的扩张，两个域合起来叫作一个:term[域扩张]{id="math.abstract-algebra.field-extension"}（field extension），记作$E/F$。

读法：小的数系放在大的里面，算法不变。例如$\C/\R$、$\R/\Q$。

$E/F$是一个记号，念作「$E$在$F$上」。它不是:term[商环]{id="math.abstract-algebra.quotient-ring"}（quotient ring），什么也没有除掉。

边界情况：${E=F}$也算，那就是什么也没有添。

还有一种情形常常碰到，$F$不是真的在$E$里面，只有一个:term[环同态]{id="math.abstract-algebra.ring-homomorphism"}（ring homomorphism）${F\to E}$。[从域出发的环同态都是单射](lesson:math.abstract-algebra.maximal-ideals#thm-field-hom-injective)，所以$F$在$E$里有一份一模一样的副本。把两者看成一回事，$E$就是$F$的扩张。

::anchor{id="def-adjoin"}
设$E/F$是域扩张，${\alpha\in E}$。全体$\frac{f(\alpha)}{g(\alpha)}$，其中${f,g\in F[x]}$，${g(\alpha)\ne0}$，组成$E$的一个子域（subfield），记作$F(\alpha)$，叫作在$F$里添加$\alpha$得到的域。它是$E$里含有$F$和$\alpha$的最小的子域。添加几个元素时，规定${F(\alpha,\beta)=F(\alpha)(\beta)}$，依此类推。

读法：$F(\alpha)$就是从$F$和$\alpha$出发，用加减乘除算得出的全体数。

「最小」是说，凡是含有$F$和$\alpha$的子域，都含有它。道理很直接。

两个这样的分式相加、相减、相乘、相除，得到的还是这样的分式，所以它是域。反过来，含有$F$和$\alpha$的子域，对加法、乘法封闭。它必须含有$\alpha$的多项式，也就含有它们的商。

所以$F(\alpha,\beta)$是含有$F$和这两个元素的最小子域，先添哪个都一样。

看一个例子。$\Q(\sqrt2)$里都有什么？$a+b\sqrt2$这样的数，$a$、$b$是有理数，加减乘都不会跑出去。除法也不会：

$$
\frac1{a+b\sqrt2}=\frac{a-b\sqrt2}{a^2-2b^2}.
$$

$a$、$b$不全为 0 时，右边的分母不是 0，因为$\sqrt2$不是有理数。所以${\Q(\sqrt2)=\{a+b\sqrt2:a,b\in\Q\}}$，一个分式也用不着。

开头的发现现在可以写成一句话：${\Q(\sqrt2+\sqrt3)=\Q(\sqrt2,\sqrt3)}$。右边当然含有$\theta$。左边含有$\sqrt2$和$\sqrt3$，是我们刚刚算出来的。

边界情况：$\alpha$本来就在$F$里时，${F(\alpha)=F}$。

### 用什么量大小

$\Q(\sqrt2)$和$\Q(\sqrt2,\sqrt3)$都有无穷多个元素，数个数分不出大小。可是有一样东西数得出来。$\Q(\sqrt2)$里的数，用两个有理数$a$、$b$就写得清。复数用两个实数写得清。

这就是[维数](lesson:math.linear-algebra.vector-spaces)（dimension）。那里已经把复数全体看成实数上的二维向量空间（vector space）。现在让系数取自任何一个:term[域]{id="math.abstract-algebra.field"}。

::anchor{id="def-vector-space-over-field"}
设$F$是域。把[向量空间的定义](lesson:math.linear-algebra.vector-spaces#def-vector-space)里的「实数」都换成「$F$的元素」，别的一字不改，满足它的$V$叫作$F$上的向量空间。线性组合（linear combination）、生成（span）、线性无关（linearly independent）、基（basis）、子空间（subspace）的定义也照样换，系数都取自$F$。

读法：里面的东西能相加，能乘以$F$的元素，运算律和从前一样。

为什么这样换：若$E/F$是:term[域扩张]{id="math.abstract-algebra.field-extension"}，$E$的元素能相加，也能乘以$F$的元素。八条运算律都是域里本来就有的。所以$E$是$F$上的向量空间，$E$自己的那一大半乘法先放着不用。

换了系数，从前的定理还能用吗？它们的证明只对实数、复数说过话。可是翻开来看，这里要用的那几条，证明只用到加减乘除，照搬就行。

所以由有限个向量生成的空间，还是有一组基，任何两组基里的向量一样多。这个个数就是它在$F$上的维数。照搬的证明写在[后面](lesson:math.abstract-algebra.field-extensions#thm-dimension-over-field)，先拿维数来用。

### 扩张的次数

::anchor{id="def-extension-degree"}
设$E/F$是:term[域扩张]{id="math.abstract-algebra.field-extension"}。$E$看作$F$上的向量空间，它的维数叫作:term[扩张的次数]{id="math.abstract-algebra.extension-degree"}（degree of an extension），记作$[E:F]$。维数有限，就说$E/F$是:term[有限扩张]{id="math.abstract-algebra.finite-extension"}（finite extension）；$E$作为$F$上的向量空间，不能由有限个元素生成，就说次数是无穷。

读法：写清$E$的一个元素，要用$F$的几个元素，次数就是几。

例如${[\C:\R]=2}$，一组基是$1$、$i$。又如${[\Q(\sqrt2):\Q]=2}$，一组基是$1$、$\sqrt2$。

「有限」说的是维数，不是元素的个数。$\Q(\sqrt2)/\Q$是有限扩张，$\Q(\sqrt2)$却有无穷多个元素。

边界情况：${[E:F]=1}$，当且仅当${E=F}$。一维时，1 不是 0，自己就是一组基，所以$E$的元素都是$F$的元素乘以 1。

### 照搬三件事

刚才说从前的证明可以照搬，现在兑现，一共三件事。信得过的话，下面两个证明可以先跳过，回头再看。

第一件，方程比未知数少，就有余地。

::anchor{id="thm-underdetermined-system"}
**定理**　设$F$是:term[域]{id="math.abstract-algebra.field"}，${0\le m<n}$。系数取自$F$的齐次线性方程组（homogeneous linear system），若有$m$个方程、$n$个未知数，则在$F$里有不全为$0$的解。

:::proof
**证明**：对$m$归纳。没有方程时，未知数都取 1 就行。

设${m\ge1}$。若最后一个方程的系数都是 0，它什么也没有要求。去掉它，剩下$m-1$个方程，由归纳假设（induction hypothesis）有不全为 0 的解。

否则它有一个系数$a$不是 0，不妨设在$x_n$前面。$F$是域，除得了$a$，就能把$x_n$用别的未知数表示出来。代进其余的方程，得到$m-1$个方程、$n-1$个未知数，方程照样比未知数少。

由归纳假设，它们有不全为 0 的解。再算出$x_n$，就是原来那组方程的解。
:::

读法：每个方程至多管住一个未知数，总有剩下没人管的。

第二件，维数说得清。

::anchor{id="thm-dimension-over-field"}
**定理**　设$V$是域$F$上的向量空间，由$k$个向量生成。则 (1) $V$里多于$k$个的向量，总是线性相关（linearly dependent）的；(2) $V$的每个子空间都有一组基，至多有$k$个向量，$V$自己也在内；(3) $V$的任何两组基，向量的个数相同。这个个数叫作$V$在$F$上的维数。

:::proof
**证明**：(1) 设$v_1,\dots,v_k$生成$V$。另取$n$个向量$w_1,\dots,w_n$，${n>k}$。每个$w_j$写成${a_{1j}v_1+\dots+a_{kj}v_k}$。于是

$$
c_1w_1+\dots+c_nw_n=\sum_{i=1}^k(a_{i1}c_1+\dots+a_{in}c_n)\,v_i.
$$

让右边的括号都是 0，是$k$个方程、$n$个未知数。由上一条定理，有不全为 0 的解。

(2) 设$W$是子空间。在$W$里一个一个地挑向量，每次挑一个不是前面那些的线性组合的。

挑出来的总是线性无关。假如它们之间有一个系数不全为 0 的关系，看系数不是 0 的最后一个向量。除以它的系数，它就成了前面那些的线性组合，当初便不会挑它。

由 (1)，至多挑$k$次。挑不动的时候，$W$的每个元素都是挑出来的那些的线性组合，它们就是$W$的一组基。${W=\{0\}}$时一个也不用挑，基里没有向量。

(3) 两组基都生成$V$，也都线性无关。由 (1)，谁也不会比谁多。
:::

读法：生成的向量有$k$个，线性无关的向量就超不过$k$个。

第三件，$V$的每个元素用一组基来写，系数只有一种取法。[原来的证明](lesson:math.linear-algebra.linear-independence#thm-unique-coefficients)只是把两种写法相减，换成任何域都一字不差。

### 一层一层地添

现在量$\Q(\sqrt2,\sqrt3)$。它是分两步造出来的，先添$\sqrt2$，再添$\sqrt3$。第一步的次数是 2。第二步呢？

$\sqrt3$在不在$\Q(\sqrt2)$里？假如${\sqrt3=a+b\sqrt2}$，两边平方，得${3=a^2+2b^2+2ab\sqrt2}$。$\sqrt2$不是有理数，所以${ab=0}$。那么${a^2=3}$或${2b^2=3}$，有理数都做不到。

所以第二步真的添了东西。和前面一样，添完以后的数都写成${u+v\sqrt3}$，两个系数取自$\Q(\sqrt2)$，第二步的次数也是 2。把两个系数再各用两个有理数写开，一共四个：

$$
(a+b\sqrt2)+(c+d\sqrt2)\sqrt3=a+b\sqrt2+c\sqrt3+d\sqrt6.
$$

2 乘 2 得 4。这个「乘」总是对的。

::anchor{id="thm-tower"}
**定理（次数的乘法公式，tower law）**　设$F$、$K$、$E$是:term[域]{id="math.abstract-algebra.field"}，${F\subseteq K\subseteq E}$。则$E/F$是:term[有限扩张]{id="math.abstract-algebra.finite-extension"}，当且仅当$K/F$和$E/K$都是有限扩张。这时${[E:F]=[E:K]\,[K:F]}$。所以$E/F$有限时，$[K:F]$和$[E:K]$都整除$[E:F]$。

:::proof
**证明**：先设两层都有限。取$K$在$F$上的一组基$\alpha_1,\dots,\alpha_m$。再取$E$在$K$上的一组基$\beta_1,\dots,\beta_n$。下面证明，$mn$个积$\alpha_i\beta_j$是$E/F$的一组基。

先看它们生成$E$。每个元素写成${\sum_jc_j\beta_j}$，${c_j\in K}$。每个$c_j$又写成$\alpha_1,\dots,\alpha_m$的线性组合，系数取自$F$。代进去，就是各个$\alpha_i\beta_j$的线性组合。

它们线性无关：设${\sum_{i,j}a_{ij}\alpha_i\beta_j=0}$，${a_{ij}\in F}$。按$\beta_j$归拢，

$$
\sum_{j}\Bigl(\sum_ia_{ij}\alpha_i\Bigr)\beta_j=0.
$$

括号里的数在$K$里，而各个$\beta_j$在$K$上线性无关，所以每个括号都是 0。各个$\alpha_i$在$F$上线性无关，所以$a_{ij}$都是 0。

反过来，设$E/F$有限。$K$是$E$的子空间，[所以维数也有限](lesson:math.abstract-algebra.field-extensions#thm-dimension-over-field)。$E$在$F$上由有限个元素生成，在$K$上更由它们生成，系数的范围只宽不窄。所以两层都有限。
:::

读法：每往上添一层，总次数就乘上这一层的次数。

中间域（intermediate field）的次数只能是总次数的因数，这一句最有用。${[\Q(\theta):\Q]=4}$，所以两者之间的域，在$\Q$上的次数只能是 1、2、4，不会有 3 的。

记号$[E:F]$和:term[子群]{id="math.abstract-algebra.subgroup"}（subgroup）的:term[指数]{id="math.abstract-algebra.index"}（index）$[G:H]$写法一样。那里也有一条[拉格朗日定理](lesson:math.abstract-algebra.cosets-lagrange#thm-lagrange)，说的也是整除。这不是巧合，道理在[伽罗瓦基本定理](lesson:math.abstract-algebra.galois-correspondence)。

### 一个数自己带着多少信息

回到$\sqrt[3]2$。要问从它出发算不算得出$\sqrt2$，先要知道$[\Q(\sqrt[3]2):\Q]$是几。

记${t=\sqrt[3]2}$。${t^3=2}$，所以乘法不会添出三次以上的新东西，得数都化得成${a+bt+ct^2}$。可是除法呢？$1$、$t$、$t^2$又会不会线性相关？

两个问题其实问的是同一件事：$t$满足哪些有理系数的方程。

::anchor{id="def-algebraic-element"}
设$E/F$是:term[域扩张]{id="math.abstract-algebra.field-extension"}，${\alpha\in E}$。若有不是$0$的多项式${f\in F[x]}$使${f(\alpha)=0}$，就说$\alpha$在$F$上是代数的，叫它$F$上的:term[代数元]{id="math.abstract-algebra.algebraic-element"}（algebraic element）。没有这样的多项式，就说$\alpha$在$F$上是超越的，叫它$F$上的超越元（transcendental element）。

读法：代数元就是解得了某个方程的元素，方程的系数取自$F$。

$\sqrt2$在$\Q$上是代数的，方程是${x^2-2=0}$。$i$也是，方程是${x^2+1=0}$。$F$的元素$a$自己当然也是，它满足${x-a=0}$。

「不是 0」不能省，不然零多项式让每个元素都合格。「在$F$上」也不能省。$\pi$在$\Q$上是超越的，这是定理，这里不证。在$\R$上它却满足${x-\pi=0}$。

一个代数元满足的方程有许多个。$\sqrt2$还满足${x^4-4=0}$和${x^3-2x=0}$。两个左边都是${x^2-2}$的倍数。总有这样一个多项式，别的都是它的倍数。

::anchor{id="thm-minimal-polynomial"}
**定理**　设$E/F$是域扩张，${\alpha\in E}$在$F$上是代数的。则恰有一个:term[首一多项式]{id="math.abstract-algebra.monic-polynomial"}（monic polynomial）${m\in F[x]}$，使对每个${g\in F[x]}$，${g(\alpha)=0}$当且仅当$m$整除$g$。并且$m$在$F$上不可约。

:::proof
**证明**：把$\alpha$代进多项式，[保持加法和乘法](lesson:math.abstract-algebra.polynomial-rings#thm-substitution)，也把 1 送到 1。所以它是$F[x]$到$E$的:term[环同态]{id="math.abstract-algebra.ring-homomorphism"}。它的:term[核]{id="math.abstract-algebra.kernel"}（kernel）是:term[理想]{id="math.abstract-algebra.ideal"}（ideal），由满足${g(\alpha)=0}$的全体$g$组成。

$\alpha$是代数的，所以核不是$\{0\}$。[$F[x]$的每个非零理想，恰由一个首一多项式生成](lesson:math.abstract-algebra.euclidean-domains#thm-polynomial-pid)。把它记作$m$，头一句就证完了。

再看不可约。非零常数代进$\alpha$还是它自己，不是 0，所以$m$不是常数。假如${m=gh}$，两个因子的:term[次数]{id="math.abstract-algebra.polynomial-degree"}（degree）都比$m$低，那么${g(\alpha)h(\alpha)=0}$。

$E$是:term[域]{id="math.abstract-algebra.field"}，没有:term[零因子]{id="math.abstract-algebra.zero-divisor"}（zero divisor），所以其中一个是 0，不妨设${g(\alpha)=0}$。于是$m$整除$g$。可$g$不是 0，次数又比$m$低，矛盾。
:::

::anchor{id="def-minimal-polynomial"}
设$\alpha$是$F$上的代数元。$F[x]$里以$\alpha$为根的首一多项式中，次数最低的恰有一个，叫作$\alpha$在$F$上的:term[极小多项式]{id="math.abstract-algebra.minimal-polynomial"}（minimal polynomial）。它的次数叫作$\alpha$在$F$上的次数。

读法：它就是上一条定理里的$m$。以$\alpha$为根的非零多项式都是它的倍数，次数不会比它低。次数和它一样、又首一的，只有它自己。

为什么要首一：不然乘上一个非零常数又是一个，「恰有一个」就说不成了。

真要去找，有一条捷径。找到一个首一的:term[不可约多项式]{id="math.abstract-algebra.irreducible-polynomial"}（irreducible polynomial）$f$，以$\alpha$为根，它就是极小多项式。因为$m$整除$f$，$f$又拆不开，两个只差常数倍，而它们都首一。

例如${x^3-2}$由:term[艾森斯坦判别法]{id="math.abstract-algebra.eisenstein-criterion"}（Eisenstein's criterion）不可约，它就是$\sqrt[3]2$在$\Q$上的极小多项式。

边界情况：次数是 1，当且仅当$\alpha$在$F$里，这时极小多项式是${x-\alpha}$。

换一个$F$，极小多项式也会换，拿$\sqrt[4]2$来看。在$\Q$上，它的极小多项式是${x^4-2}$。在$\Q(\sqrt2)$上，换成了${x^2-\sqrt2}$。

### 分母总能去掉

现在回答除法的问题。${1+t}$的倒数，写不写得成${a+bt+ct^2}$？拿${1-t+t^2}$去乘，正好是${1+t^3=3}$，所以倒数是$\frac{1-t+t^2}3$。这一次是凑出来的，一般的也行。

::anchor{id="thm-simple-algebraic"}
**定理**　设$E/F$是:term[域扩张]{id="math.abstract-algebra.field-extension"}，${\alpha\in E}$在$F$上是代数的，:term[极小多项式]{id="math.abstract-algebra.minimal-polynomial"}是$m$，${\deg m=n}$。则把$g$的类送到$g(\alpha)$，是${F[x]/(m)\to F(\alpha)}$的:term[环同构]{id="math.abstract-algebra.ring-isomorphism"}（ring isomorphism），它不动$F$的元素。并且${1,\alpha,\dots,\alpha^{n-1}}$是$F(\alpha)$在$F$上的一组基，所以${[F(\alpha):F]=n}$。

:::proof
**证明**：把$g$送到$g(\alpha)$，是:term[环同态]{id="math.abstract-algebra.ring-homomorphism"}。[使$g(\alpha)$是 0 的，恰好是$m$的倍数](lesson:math.abstract-algebra.field-extensions#thm-minimal-polynomial)，所以:term[核]{id="math.abstract-algebra.kernel"}是$(m)$。像记作$R$，由全体$g(\alpha)$组成。由[环的同态基本定理](lesson:math.abstract-algebra.ideals#thm-ring-first-isomorphism)，${F[x]/(m)\cong R}$，对应的办法正是定理里说的。

$m$不可约，[所以$F[x]/(m)$是域](lesson:math.abstract-algebra.irreducibility#thm-irreducible-quotient-field)，$R$也就是:term[域]{id="math.abstract-algebra.field"}。它含有$F$和$\alpha$，因此含有$F(\alpha)$。反过来，$F(\alpha)$含有每个$g(\alpha)$。所以${R=F(\alpha)}$。

在$F[x]/(m)$里，[每个元素恰有一种办法写成余式，也就是 0 或次数小于$n$的多项式的类](lesson:math.abstract-algebra.maximal-ideals#thm-polynomial-quotient)。搬到$F(\alpha)$里，就是说那$n$个幂是一组基。
:::

读法：$\alpha$满足的最低次方程是几次，添进它就添出几维。$F(\alpha)$的每个元素，都是一个多项式在$\alpha$处的值，这个多项式是 0 或者:term[次数]{id="math.abstract-algebra.polynomial-degree"}小于$n$。分母总能去掉。真要动手去掉，用[不可约多项式](lesson:math.abstract-algebra.irreducibility#thm-irreducible-quotient-field)里辗转相除的办法。

「代数的」不能省。$\alpha$是超越元时，除了零多项式，没有$g$使${g(\alpha)=0}$。所以${1,\alpha,\alpha^2,\dots}$里任取有限个都线性无关，次数是无穷。

这时分母也去不掉：假如${\frac1\alpha=g(\alpha)}$，$\alpha$就是${xg-1}$的根，成了:term[代数元]{id="math.abstract-algebra.algebraic-element"}。

现在可以收网了。${[\Q(\sqrt[3]2):\Q]=3}$，${[\Q(\sqrt2):\Q]=2}$。假如从$\sqrt[3]2$算得出$\sqrt2$，添$\sqrt2$得到的域就夹在中间，2 就该整除 3。所以算不出，不管怎样加减乘除。

把两个数都添进来，$\Q(\sqrt2,\sqrt[3]2)$的次数是几？2 和 3 都整除它，所以 6 整除它。

再从上面卡住。先添$\sqrt[3]2$，再添$\sqrt2$。${x^2-2}$的系数也在$\Q(\sqrt[3]2)$里，所以$\sqrt2$在那里的极小多项式整除它。

于是第二步的次数不超过 2，总次数就不超过 6。只能是 6。

再看$\theta$。已经知道它的次数是 4，也就是说，它的极小多项式是四次的。算一算四次方：

$$
\theta^4=(5+2\sqrt6)^2=49+20\sqrt6=10\,\theta^2-1.
$$

所以$\theta$是${x^4-10x^2+1}$的根。它首一，次数恰好是 4，就是极小多项式，用不着再证它不可约。[不可约多项式](lesson:math.abstract-algebra.irreducibility)第 5 题为了证它，看了三个数是不是平方数。这里反过来，次数先有了，不可约是白得的。

### 两个代数元加起来

开头还留着一个${\sqrt2+\sqrt[3]5}$。它满足哪个方程？硬去找，要展开一阵子。可要是只问有没有，一步也不用算。

::anchor{id="thm-finite-algebraic"}
**定理**　设$E/F$是:term[域扩张]{id="math.abstract-algebra.field-extension"}。(1) 若$E/F$是:term[有限扩张]{id="math.abstract-algebra.finite-extension"}，则$E$的每个元素都是$F$上的:term[代数元]{id="math.abstract-algebra.algebraic-element"}，它在$F$上的次数整除$[E:F]$。(2) 若${\alpha_1,\dots,\alpha_k\in E}$在$F$上都是代数的，则$F(\alpha_1,\dots,\alpha_k)/F$是有限扩张，次数不超过各个$\alpha_i$在$F$上的次数之积。

:::proof
**证明**：(1) 设${[E:F]=n}$，${\alpha\in E}$。${1,\alpha,\dots,\alpha^n}$一共$n+1$个，比维数多，所以线性相关。这就是说，有不全为 0 的系数，使${c_0+c_1\alpha+\dots+c_n\alpha^n=0}$。$\alpha$是一个非零多项式的根。

${F\subseteq F(\alpha)\subseteq E}$，由[次数的乘法公式](lesson:math.abstract-algebra.field-extensions#thm-tower)，$[F(\alpha):F]$整除$n$。它正是$\alpha$的次数。

(2) 一个一个地添。添$\alpha_i$以前的:term[域]{id="math.abstract-algebra.field"}记作$K$，它含有$F$。$\alpha_i$在$F$上的:term[极小多项式]{id="math.abstract-algebra.minimal-polynomial"}，系数也在$K$里。它在$K$上的极小多项式整除这一个，所以在$K$上，它的次数不会更高。

每一步的次数都有限，都不超过$\alpha_i$在$F$上的次数。乘起来就是总次数。
:::

读法：地方只有$n$维，$\alpha$的$n+1$个幂挤在里面，总要挤出一个关系来，那就是方程。

反过来不对：每个元素都是代数元，扩张也可以是无限的。下面就有例子。

::anchor{id="thm-algebraic-subfield"}
**定理**　设$E/F$是域扩张。$E$里在$F$上是代数的那些元素，全体是$E$的子域，它含有$F$。也就是说，$\alpha$、$\beta$在$F$上是代数的，则${\alpha+\beta}$、${\alpha-\beta}$、$\alpha\beta$也是，${\beta\ne0}$时$\frac\alpha\beta$也是。

:::proof
**证明**：$\alpha$、$\beta$都是代数的，由上一条定理的 (2)，$F(\alpha,\beta)/F$是有限扩张。和、差、积、商都在$F(\alpha,\beta)$里。由上一条定理的 (1)，它们都是代数元。

$F$的元素$a$是${x-a}$的根，所以也在里面。
:::

读法：代数元怎么加减乘除，都还是代数元。

证明里没有写出一个方程，只数了维数。${\sqrt2+\sqrt[3]5}$一定满足某个有理系数的方程，次数不超过 6。真想找出来，照 (1) 的办法，把它的 0 次到 6 次幂都用一组基写出来，再解一个方程组。例 2 就这样走一遍。

开头还问过，从${\alpha=\sqrt2+\sqrt[3]5}$算不算得回$\sqrt2$。算得回来。把$\sqrt2$移过去再立方，${(\alpha-\sqrt2)^3=5}$。展开，把带$\sqrt2$的归到一边：

$$
\sqrt2\,(3\alpha^2+2)=\alpha^3+6\alpha-5.
$$

$3\alpha^2+2$是正数，除过去就行。

### 代数数和超越数

::anchor{id="def-algebraic-number"}
在$\Q$上是代数的复数，叫作:term[代数数]{id="math.abstract-algebra.algebraic-number"}（algebraic number）。也就是说，它是某个不是$0$的有理系数多项式的根。它在$\Q$上的:term[极小多项式]{id="math.abstract-algebra.minimal-polynomial"}的:term[次数]{id="math.abstract-algebra.polynomial-degree"}，也叫作它的次数。

::anchor{id="def-transcendental-number"}
不是代数数的复数，叫作:term[超越数]{id="math.abstract-algebra.transcendental-number"}（transcendental number）。

读法：代数数管得住，有一个有理系数的方程写着它。超越数一个也没有。

[可数集的子集与有理数集](lesson:math.logic-sets.countable-subsets)第 6 题里也有这两个词，那里只说实数，这里虚的也算。系数用有理数还是用整数没有分别，乘上公分母就行。

有理数、$\sqrt2$、$\sqrt[3]2$、$i$和单位根（root of unity）都是代数数。[代数数的和、差、积、商还是代数数](lesson:math.abstract-algebra.field-extensions#thm-algebraic-subfield)，除数不为 0 就行。所以全体代数数是一个:term[域]{id="math.abstract-algebra.field"}。

它在$\Q$上的次数是无穷。对每个正整数$n$，$\sqrt[n]2$都在里面。${x^n-2}$不可约，所以它的次数是$n$。假如总次数有限，就该是每个$n$的倍数。

这就是刚才说的例子：每个元素都是代数的，扩张却是无限的。

代数数会从想不到的地方冒出来。从 1 起，每次把前一个数念出来，得到

$$
1,\quad 11,\quad 21,\quad 1211,\quad 111221,\quad 312211,\quad\dots
$$

1 是「一个 1」，写成 11。11 是「两个 1」，写成 21。康威（John Conway）证明，写到后面，每个数的长度约是前一个的 1.3036 倍。这个倍数的准确值是代数数，次数是 71。

超越数呢？那道题说过，代数数排得成一列，实数排不成，所以超越数一定有。可它没有指出一个来。怎样真的写出一个，见第 5 题。

名气最大的两个都是超越数。$e$由埃尔米特（Charles Hermite）1873 年证出，$\pi$由林德曼（Ferdinand von Lindemann）1882 年证出。前一个的证明见[无理数与超越数](lesson:math.number-theory.transcendental-numbers#thm-e-transcendental)，后一个这里不证。

开头的问题就有了答案。${\sqrt2+\sqrt3}$是代数数，满足一个四次方程。$\pi$是超越数，多少次的有理系数方程也不满足。所以两个数不会相等，用不着比小数。

## 几何图像

![两座塔并排。左边一座是菱形，最下面是有理数域，中间一层是添进根号 2 的域和添进根号 3 的域，最上面是两个都添进的域，四条边上都写着 2，中间写着总次数 4。右边一座也是菱形，最下面是有理数域，中间一层左边是添进根号 2 的域，右边是添进 2 的立方根的域，最上面是两个都添进的域。左下和右上两条边写着 2，右下和左上两条边写着 3，中间写着总次数 6](two-towers.svg)

下面的:term[域]{id="math.abstract-algebra.field"}含在上面的域里，线段旁边的数是这一步:term[扩张的次数]{id="math.abstract-algebra.extension-degree"}。线的长短不按它画。

从底下走到顶上，左右两条路乘出来的数一样。左边是${2\times2}$。右边一条路是${2\times3}$，另一条是${3\times2}$。

右边那座最有用。$\Q(\sqrt2)$和$\Q(\sqrt[3]2)$谁也不含谁，因为 2 和 3 谁也不整除谁。两条路又要在顶上碰头，总次数只好同时是 2 和 3 的倍数。

## 例题

### 例 1　朱载堉的半音

1584 年，朱载堉在《律学新说》里算出了十二平均律（twelve-tone equal temperament）。一个八度的频率之比是 2，他要均分成 12 个半音。每个半音的频率之比是${s=\sqrt[12]2}$，约 1.05946。

他拿算盘开了两次平方、一次立方，算到二十多位。

(1) $s$在$\Q$上的次数是几？他一共开了三回方，每开一回，数系的次数变成原来的几倍？

(2) 只告诉你一个五度的频率之比$s^7$，用有理数和四则运算，算得回$s$吗？换成大三度的$s^4$呢？

**为什么想到这么做**：次数看:term[极小多项式]{id="math.abstract-algebra.minimal-polynomial"}。$s$满足${x^{12}=2}$，先看它是不是最低的。算得回来，就动手写一个式子。算不回来，写多少次也证明不了，要比次数。

**推导**：(1) ${x^{12}-2}$由:term[艾森斯坦判别法]{id="math.abstract-algebra.eisenstein-criterion"}（素数取 2）不可约。所以它是$s$的极小多项式，$s$的次数是 12。

开一次平方得$\sqrt2$，再开一次得$\sqrt[4]2$，再开立方得$s$。同样的道理，它们的次数依次是 2、4、12：

$$
\Q\ \subset\ \Q(\sqrt2)\ \subset\ \Q(\sqrt[4]2)\ \subset\ \Q(s).
$$

由[次数的乘法公式](lesson:math.abstract-algebra.field-extensions#thm-tower)，三步各变成原来的 2 倍、2 倍、3 倍。两次平方、一次立方，正好乘出 12。

(2) 五度算得回来。七个五度是 49 个半音，等于四个八度再多一个半音：

$$
(s^7)^7=s^{49}=2^4\,s,\qquad s=\frac{(s^7)^7}{16}.
$$

大三度算不回来。${s^4=\sqrt[3]2}$，次数是 3。所以$\Q(s^4)$只有 3 维，里面的数次数都整除 3。$s$的次数是 12，不在里面。

**这意味着什么**：五度里藏着全部 12 个音，大三度里只有 3 个。[循环群的子群](lesson:math.abstract-algebra.cyclic-groups)里也说过，五度叠得遍 12 个音，大三度叠来叠去只有三个音。

那里只许一个一个地叠，也就是只许乘除。这里还许加减，多出来的本事一点忙也没有帮上。单靠叠音说不出这一句，要靠次数。

### 例 2　三年翻一番

设有一笔投资，每年涨的倍数都一样，三年恰好翻一番。有人每年年初投进 1 万元。投进第三笔的那一刻，账上有$\beta$万元。

(1) 求$\beta$在$\Q$上的:term[极小多项式]{id="math.abstract-algebra.minimal-polynomial"}。

(2) 只看$\beta$，用四则运算怎样算出每年涨的倍数？

**为什么想到这么做**：每年涨的倍数是${t=\sqrt[3]2}$。$\beta$是它的多项式，所以$\beta$的各次幂都住在三维的$\Q(t)$里。四个元素挤在三维里，一定有关系，把关系解出来就是方程。

**推导**：(1) 第一笔涨了两年，第二笔涨了一年，第三笔还没有涨。所以

$$
\beta=t^2+t+1,
$$

约是 3.847。$\beta$的次数整除${[\Q(t):\Q]=3}$，只能是 1 或 3。$t$的 0、1、2 次幂线性无关，所以$\beta$不是有理数，次数是 3。

见到$t^3$就换成 2，把几个幂写出来：

$$
\begin{aligned}
\beta^2&=5+4t+3t^2,\\
\beta^3&=19+15t+12t^2.
\end{aligned}
$$

设${\beta^3=a\beta^2+b\beta+c}$。$1$、$t$、$t^2$是一组基，两边的系数要分别相等：

$$
12=3a+b,\qquad 15=4a+b,\qquad 19=5a+b+c.
$$

解得${a=3}$，${b=3}$，${c=1}$。所以$\beta$满足${x^3-3x^2-3x-1=0}$。它首一，次数恰好是 3，就是极小多项式。

(2) ${(t-1)(t^2+t+1)=t^3-1=1}$，所以

$$
t=1+\frac1\beta.
$$

**这意味着什么**：看一眼余额，就能倒推每年涨多少。${\frac1{3.847}}$约是 0.26，每年涨 26%。

极小多项式的次数是先定下来的，所以找到的三次方程不用再证不可约。先数维数，再找方程，比先找方程、再证它拆不开省事。

## 常见误区

- 「在$\Q$上次数相等的两个:term[域]{id="math.abstract-algebra.field"}，总是一模一样的。」不对，$\Q(\sqrt2)$和$\Q(\sqrt3)$的次数都是 2。假如它们之间有:term[环同构]{id="math.abstract-algebra.ring-isomorphism"}，$\sqrt3$在$\Q(\sqrt2)$里就有一个对应的数，平方也等于 3。讲解里算过，$\Q(\sqrt2)$里没有这样的数。
- 「$F(\alpha)$的元素都写得成$\alpha$的多项式。」$\alpha$是:term[代数元]{id="math.abstract-algebra.algebraic-element"}时对，是超越元时不对，$\frac1\alpha$就写不成。
- 「$E/F$是把$F$看成 0 的:term[商环]{id="math.abstract-algebra.quotient-ring"}。」不对，这只是记号。在$E$里，含有 1 的:term[理想]{id="math.abstract-algebra.ideal"}只有整个$E$。$F$含有 1，除了${F=E}$，它都不是理想，没有商可作。
- 「:term[代数数]{id="math.abstract-algebra.algebraic-number"}就是能用根号写出来的数。」不对。有的五次方程，根都是代数数，却不能只用有理数、四则运算和开方写出来。证明见[五次方程没有求根公式](lesson:math.abstract-algebra.quintic)。
