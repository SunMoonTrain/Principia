---
id: math.abstract-algebra.sylow
title: |
  西罗定理
goal: |
  会用群作用证明柯西定理和西罗的三个定理，并求西罗子群的可能个数。
prerequisites: [math.abstract-algebra.class-equation, math.abstract-algebra.permutation-parity]
minutes: 88
summary: |
  素数的幂整除有限群的元素个数，就有子群；西罗$p$子群两两共轭。
status: reviewed
---

## 这一节要回答的问题

由:term[拉格朗日定理]{id="math.abstract-algebra.lagrange-theorem"}（Lagrange's theorem），:term[子群]{id="math.abstract-algebra.subgroup"}（subgroup）的元素个数整除整个:term[有限群]{id="math.abstract-algebra.finite-group"}（finite group）的。所以 12 个元素的群里，不会有 5 个元素的子群。

反过来就靠不住了。:term[交错群]{id="math.abstract-algebra.alternating-group"}（alternating group）$A_4$有 12 个元素。1、2、3、4、12 个元素的子群，它都有。6 也整除 12，它却偏偏没有 6 个元素的子群。

[陪集与拉格朗日定理](lesson:math.abstract-algebra.cosets-lagrange)提过这件事，没有证。它为什么没有？哪些因数是保证取得到的？

## 讲解

### 6 个元素装不下

先动手拼一个试试。$A_4$里除了$e$，有三个「两两对调」，如$(1\ 2)(3\ 4)$。其余 8 个都是 3-:term[轮换]{id="math.abstract-algebra.cycle"}（cycle）：不动的那个数有 4 种选法，剩下三个数有两种转法。

要凑 6 个元素，前一类连同$e$只有 4 个，非得放进 3-轮换不可。放进一个，会牵出多少个？

::anchor{id="thm-a4-no-six"}
**定理**　$A_4$没有 6 个元素的:term[子群]{id="math.abstract-algebra.subgroup"}。

读法：6 整除 12，可是 12 个元素的群不一定有 6 个元素的子群。

:::proof
**证明**：假设$H$是这样的子群。它的:term[指数]{id="math.abstract-algebra.index"}（index）是${12\div6=2}$。[正规子群与商群](lesson:math.abstract-algebra.normal-subgroups)讲过，指数为 2 的子群都正规，证明见那里第 5 题。

:term[商群]{id="math.abstract-algebra.quotient-group"}（quotient group）$A_4/H$只有两个元素，每个元素的平方都是:term[单位元]{id="math.abstract-algebra.identity-element"}（identity element）$H$。对每个${g\in A_4}$，$gH$的平方是$g^2H$。所以${g^2H=H}$，也就是${g^2\in H}$。

$A_4$的每个平方都在$H$里。设$c$是 3-轮换，则${c^3=e}$，${c=c^4=(c^2)^2}$也是平方。所以 3-轮换全在$H$里。它们有 8 个，$H$只有 6 个位子，矛盾。
:::

放进来的不是一两个 3-轮换，而是全部 8 个。

同一个理由，补上[共轭类与类方程](lesson:math.abstract-algebra.class-equation)第 6 题末尾没证的一句。$S_4$里 12 个元素的子群，指数也是 2，所以也含全部 3-轮换。由[置换的奇偶性](lesson:math.abstract-algebra.permutation-parity)第 6 题（2），它就含$A_4$。两者都有 12 个元素，所以它就是$A_4$。

### 落单的元素

6 会落空，素数会不会？先看最小的素数 2。

设$G$有偶数个元素。把每个元素和它的:term[逆元]{id="math.abstract-algebra.inverse-element"}（inverse element）配成一对，和自己互逆的元素落了单。配成对的合起来是偶数个，所以落单的也是偶数个。

$e$落单，那么至少还有一个${g\ne e}$也落单，满足${g^2=e}$。只凭元素个数是偶数，就逼出了一个:term[阶]{id="math.abstract-algebra.element-order"}（order of an element）为 2 的元素。

这个办法能不能搬到 3 上？换个说法就能。互逆的一对，就是${ab=e}$的$(a,b)$。落单的，是两个位置对调以后不变的那些。

所以轮到 3 时，就看${abc=e}$的三元组，让它转圈：$(a,b,c)$变成$(b,c,a)$。它还满足条件，因为${bca=a^{-1}(abc)a=e}$。拿$S_3$试一试。前两个随便取，第三个就定死了，这样的三元组有${6\times6=36}$个。

转圈以后不变的，三个位置得一样，是$(a,a,a)$，并且${a^3=e}$。这样的$a$有 3 个，是$e$和两个 3-:term[轮换]{id="math.abstract-algebra.cycle"}。其余 33 个三元组，每三个转成一圈。36 是 3 的倍数，去掉整圈整圈的，落单的个数也只能是 3 的倍数。

这里起作用的只有两件事：圈的大小不是 1 就是 3，总数是 3 的倍数。和三元组本身无关，所以可以说成一般的话。

::anchor{id="def-fixed-points"}
设:term[群]{id="math.abstract-algebra.group"}（group）$P$作用在集合$X$上，${x\in X}$。若对每个${g\in P}$都有${g\cdot x=x}$，就说$x$是这个:term[群作用]{id="math.abstract-algebra.group-action"}（group action）的不动点（fixed point）。全体不动点组成的集合记作$X^P$。

为什么这样定义：不动点就是落单的点，它的:term[轨道]{id="math.abstract-algebra.orbit"}（orbit）只有它自己。边界情况：${P=\{e\}}$时，每个点都是不动点。也可以一个都没有，如多于一个元素的群在自己上的左乘作用。

别和:term[稳定子]{id="math.abstract-algebra.stabilizer"}（stabilizer）弄混。稳定子是取定一个点，找不挪动它的群元素。$X^P$是找谁也挪不动的点。

::anchor{id="thm-fixed-point-congruence"}
**定理**　设$p$是素数，整数${k\ge0}$，群$P$有$p^k$个元素，作用在有限集（finite set）$X$上。则${|X|\equiv|X^P|\pmod p}$。

读法：把不动点拿走，剩下的点的个数是$p$的倍数。

:::proof
**证明**：由[轨道组成划分的定理](lesson:math.abstract-algebra.group-actions#thm-orbit-partition)，$|X|$是各条轨道的元素个数之和。由:term[轨道-稳定子定理]{id="math.abstract-algebra.orbit-stabilizer-theorem"}（orbit-stabilizer theorem），每条轨道的元素个数整除$p^k$。所以它是 1，或者是$p$的倍数。

只有一个元素的轨道，恰好就是一个不动点。它们合起来有$|X^P|$个点，其余轨道合起来是$p$的倍数。
:::

「$p^k$个元素」这个条件丢不得。让$(1\ 2)(3\ 4\ 5)$生成的:term[循环群]{id="math.abstract-algebra.cyclic-group"}（cyclic group）作用在 5 个数上，它有 6 个元素。5 个数分成两圈，一圈 2 个，一圈 3 个，没有不动点。可 5 既不是 2 的倍数，也不是 3 的倍数。

旧的定理也藏在里面。取${X=P}$，用:term[共轭]{id="math.abstract-algebra.conjugate"}（conjugate）作用。这时不动点就是:term[中心]{id="math.abstract-algebra.center"}（center of a group）的元素。

所以$|Z(P)|$和$|P|$除以$p$余数相同。$P$不只有$e$时，中心的元素个数就是$p$的倍数。这正是[$p$群的中心不只有单位元](lesson:math.abstract-algebra.class-equation#thm-p-group-center)那条定理。

### 柯西定理

::anchor{id="thm-cauchy"}
**定理（:term[柯西定理]{id="math.abstract-algebra.cauchy-theorem"}，Cauchy's theorem）**　设$G$是:term[有限群]{id="math.abstract-algebra.finite-group"}，素数$p$整除$|G|$。则$G$有:term[阶]{id="math.abstract-algebra.element-order"}为$p$的元素。更进一步，$G$里满足${g^p=e}$的$g$的个数是$p$的倍数。

读法：元素个数的素因数，个个都是某个元素的阶。

:::proof
**证明**：照上面$S_3$的做法，从$G$里取元素排成$p$元组。依次乘起来是$e$的，全体组成$X$。它的元素写作$(g_1,\dots,g_p)$。

前${p-1}$个随便取，最后一个就定死了，所以${|X|=|G|^{p-1}}$。它是$p$的倍数。

转一格，把$g_1$挪到最后。得到的仍在$X$里：

$$
g_2\cdots g_pg_1=g_1^{-1}(g_1g_2\cdots g_p)g_1=g_1^{-1}eg_1=e.
$$

让$\Z_p$作用在$X$上。$[k]$就是转$k$格。转$p$格就还原，所以换代表元不影响结果。先转$l$格再转$k$格，就是转${k+l}$格，所以这是:term[群作用]{id="math.abstract-algebra.group-action"}。

转一格不变，就是每个位置都等于下一个位置。所以不动点恰好是$(g,\dots,g)$，其中${g^p=e}$。$\Z_p$有$p$个元素，用得上[不动点个数的定理](lesson:math.abstract-algebra.sylow#thm-fixed-point-congruence)。所以这样的$g$的个数是$p$的倍数。

$e$是其中一个，所以还有${g\ne e}$满足${g^p=e}$。它的阶整除$p$，又不是 1，就是$p$。
:::

柯西（Augustin-Louis Cauchy）1845 年发表的证明很长，后人还查出了漏洞。上面这个转圈的证明是麦凯（James McKay）1959 年给的，发表时只占一页。

$p$是素数，这个条件丢不得。$A_4$有 12 个元素，却没有阶为 6 的元素。要是有，它的幂就组成 6 个元素的:term[子群]{id="math.abstract-algebra.subgroup"}。

$G$有限也丢不得。对无限的:term[群]{id="math.abstract-algebra.group"}，「整除$|G|$」没有意义。而$(\Z,+)$里除了 0，每个元素都是无限阶的。

### 一层层往上加

阶为$p$的元素，它的幂组成$p$个元素的:term[子群]{id="math.abstract-algebra.subgroup"}。$p^2$个元素的呢？

拿$S_4$试。${24=8\times3}$，想从 2 个元素加到 4 个，再加到 8 个。先取${H=\{e,(1\ 2)\}}$。要添一个$g$，使$H$和$gH$合起来还是子群。

最省事的是这样的$g$：用它去:term[共轭]{id="math.abstract-algebra.conjugate"}，$H$整个不变，而且${g^2\in H}$。由[换标签的定理](lesson:math.abstract-algebra.symmetric-groups#thm-relabel)，共轭$(1\ 2)$，就是把 1、2 换成$g$送它们去的数。所以$g$得让 1、2 还待在 1、2 这两个位置上。这样的$g$有 4 个，平方都是$e$：

$$
K=\{e,\ (1\ 2),\ (3\ 4),\ (1\ 2)(3\ 4)\}.
$$

它正好就是 4 个元素的子群。

再问哪些$g$共轭以后$K$不变。$K$里的:term[对换]{id="math.abstract-algebra.transposition"}（transposition）只有$(1\ 2)$和$(3\ 4)$。所以 12 和 34 这两对，$g$要么各自保住，要么互换。这样的$g$有${2\times2\times2=8}$个，平方都在$K$里，又组成了 8 个元素的子群。

两步问的是同一个问题：哪些$g$共轭以后，子群整个不变？

::anchor{id="def-normalizer"}
设$H$是:term[群]{id="math.abstract-algebra.group"}$G$的子群。集合${N_G(H)=\{g\in G:gHg^{-1}=H\}}$叫作$H$在$G$里的:term[正规化子]{id="math.abstract-algebra.normalizer"}（normalizer）。

为什么起名：$H$在整个$G$里不一定正规。把$G$缩小到$N_G(H)$，它就正规了。

和:term[中心化子]{id="math.abstract-algebra.centralizer"}（centralizer）比一比。$x$的中心化子要$x$本身不变。$H$的正规化子只要$H$整体不变，里面的元素可以互相换。上面使$K$不变的 8 个元素里，就有一半把$(1\ 2)$换成了$(3\ 4)$。

边界情况：${N_G(H)=G}$，当且仅当$H$是$G$的:term[正规子群]{id="math.abstract-algebra.normal-subgroup"}（normal subgroup）。

::anchor{id="thm-normalizer"}
**定理**　设$H$是群$G$的子群。则$N_G(H)$是$G$的子群，$H$是$N_G(H)$的正规子群。$G$有限时，$H$的不同的共轭$gHg^{-1}$恰有$[G:N_G(H)]$个。

读法：正规化子越大，共轭越少。

:::proof
**证明**：先看$gHg^{-1}$是子群。设${a,b\in H}$，则${(gag^{-1})(gbg^{-1})^{-1}=g(ab^{-1})g^{-1}}$仍在里面，用[子群判别](lesson:math.abstract-algebra.subgroups#thm-subgroup-test)。所以可以规定${g\cdot H=gHg^{-1}}$，把子群挪成子群。

用$e$挪，$H$不变。先用$k$、再用$g$，得到${g(kHk^{-1})g^{-1}=(gk)H(gk)^{-1}}$。这和直接用$gk$一样，所以这是$G$在全体子群上的:term[群作用]{id="math.abstract-algebra.group-action"}。

$N_G(H)$正是$H$的:term[稳定子]{id="math.abstract-algebra.stabilizer"}，由[稳定子是子群的定理](lesson:math.abstract-algebra.group-actions#thm-stabilizer-subgroup)，它是子群。用$H$自己的元素去共轭，$H$不变，所以它含在$N_G(H)$里。按$N_G(H)$的定义，用它的元素去共轭，$H$总不变，所以$H$在里面正规。

$H$的全部共轭就是它的:term[轨道]{id="math.abstract-algebra.orbit"}。由:term[轨道-稳定子定理]{id="math.abstract-algebra.orbit-stabilizer-theorem"}，有$[G:N_G(H)]$个。
:::

$S_4$里那两步都走得动，是碰巧吗？关键在正规化子比$H$大。下面的定理管住它的大小。

::anchor{id="thm-coset-fixed-points"}
**定理**　设$p$是素数，整数${i\ge0}$，$G$是:term[有限群]{id="math.abstract-algebra.finite-group"}，$H$是$G$的$p^i$个元素的子群。则${[G:H]\equiv[N_G(H):H]\pmod p}$。

读法：$H$的左:term[陪集]{id="math.abstract-algebra.coset"}（coset），在$G$里数一遍，在正规化子里数一遍，两个数除以$p$余数相同。

:::proof
**证明**：令$X$为$H$在$G$里的全部左陪集。让$H$左乘：${h\cdot(gH)=hgH}$。${gH=g'H}$时${hgH=hg'H}$，所以规定和代表元无关。

$e$不挪动陪集。先用$h'$、再用$h$，就是用$hh'$。所以和上一个证明一样，这是群作用。

$gH$是不动点，就是每个${h\in H}$都满足${hgH=gH}$。这又就是每个$g^{-1}hg$都在$H$里。换句话说，$g^{-1}Hg$含在$H$里。两边元素一样多，所以${g^{-1}Hg=H}$。

这就是${g^{-1}\in N_G(H)}$，也就是${g\in N_G(H)}$。

所以不动点恰好是$H$在$N_G(H)$里的那些左陪集，有$[N_G(H):H]$个。$X$共有$[G:H]$个元素，由[不动点个数的定理](lesson:math.abstract-algebra.sylow#thm-fixed-point-congruence)即得。
:::

拿数验一遍。$S_4$里${H=\{e,(1\ 2)\}}$，:term[指数]{id="math.abstract-algebra.index"}是${24\div2=12}$。正规化子有 4 个元素，${4\div2=2}$。12 和 2 都是偶数。

换成$(1\ 2\ 3)$的三个幂，指数是${24\div3=8}$。使 1、2、3 还待在这三个位置上的:term[置换]{id="math.abstract-algebra.permutation"}（permutation）有 6 个，它们组成正规化子，${6\div3=2}$。8 和 2 除以 3 都余 2。

### 第一定理：素数的幂都有

::anchor{id="def-sylow-subgroup"}
设$p$是素数，$G$是:term[有限群]{id="math.abstract-algebra.finite-group"}。写${|G|=p^am}$，其中整数${a\ge0}$，$p$不整除$m$。$G$的$p^a$个元素的:term[子群]{id="math.abstract-algebra.subgroup"}，叫作$G$的:term[西罗$p$子群]{id="math.abstract-algebra.sylow-subgroup"}（Sylow $p$-subgroup）。

为什么这样定义：子群的元素个数要整除$|G|$，$p$的幂里最多到$p^a$。西罗$p$子群把这个上限取满了。上面$S_4$的 8 个元素的子群，就是西罗 2 子群。

边界情况：$p$不整除$|G|$时，最高次幂是${p^0=1}$。这时的西罗子群就是$\{e\}$。

前面从$\{e,(1\ 2)\}$往上加，:term[正规化子]{id="math.abstract-algebra.normalizer"}每次正好多一层。换成${H=\{e,(1\ 2)(3\ 4)\}}$就不是了。:term[共轭]{id="math.abstract-algebra.conjugate"}以后$H$不变，就是 12、34 这两对各自保住，或者互换，正是上面那 8 个元素。从 2 个一下到了 8 个，跨了两层。

只想加一层，就到:term[商群]{id="math.abstract-algebra.quotient-group"}$N_G(H)/H$里去挑。它有${8\div2=4}$个元素，其中$(1\ 2)H$的:term[阶]{id="math.abstract-algebra.element-order"}是 2。把$H$和$(1\ 2)H$合起来，是

$$
\{e,\ (1\ 2)(3\ 4),\ (1\ 2),\ (3\ 4)\},
$$

正好是 4 个元素的子群。改挑$(1\ 3)(2\ 4)H$，它的阶也是 2，合出来的是$e$和三个两两对调，又是一个 4 个元素的子群。

所以要往上加一层，只要商群里有阶为$p$的元素。这正归:term[柯西定理]{id="math.abstract-algebra.cauchy-theorem"}管。

::anchor{id="thm-sylow-existence"}
**定理（第一定理）**　设$p$是素数，整数${i\ge0}$，$G$是有限群。(1) 若$p^i$整除$|G|$，则$G$有$p^i$个元素的子群。(2) 若$p^{i+1}$整除$|G|$，则$G$的每个$p^i$个元素的子群$H$，都含在某个$p^{i+1}$个元素的子群里，并且在其中正规。

读法：从$\{e\}$起，每加一层，元素个数乘$p$，加到西罗$p$子群为止，中途不会卡住。特别地，西罗$p$子群总是存在。

:::proof
**证明**：先证 (2)。${[G:H]=|G|\div p^i}$。$p^{i+1}$整除$|G|$，所以这个:term[指数]{id="math.abstract-algebra.index"}是$p$的倍数。由[两个指数同余的定理](lesson:math.abstract-algebra.sylow#thm-coset-fixed-points)，$[N_G(H):H]$也是$p$的倍数。

记${N=N_G(H)}$。$H$在里面正规，所以有商群$N/H$，它有$[N:H]$个元素。由柯西定理，它有一个阶为$p$的元素$xH$。

把$xH$的$p$个幂摊开，合成$N$的一个子集：

$$
K=\{g\in N:gH\in\langle xH\rangle\}.
$$

它是$p$个左:term[陪集]{id="math.abstract-algebra.coset"}之并，每个陪集有$p^i$个元素，所以${|K|=p^{i+1}}$。$H$自己是其中一个陪集。

设${u,v\in K}$。商群里${uv^{-1}H=(uH)(vH)^{-1}}$，仍在$\langle xH\rangle$里。所以${uv^{-1}\in K}$，$K$是子群。

用$N$的元素去共轭，$H$都不变。$K$含在$N$里，所以$H$在里面也正规。

再证 (1)。$\{e\}$有$p^0$个元素。由 (2)，只要$p$的下一个幂还整除$|G|$，就能再加一层，一直加到$p^i$。
:::

西罗（Ludwig Sylow）是挪威的中学教师，1858 到 1898 年在弗雷德里克斯哈尔德（今哈尔登）教书。1872 年他发表这些结果，全文 11 页。他用的还不是抽象的:term[群]{id="math.abstract-algebra.group"}，文中的群都由:term[置换]{id="math.abstract-algebra.permutation"}组成。

### 第二定理：彼此只差一个共轭

$S_4$的 8 个元素的:term[子群]{id="math.abstract-algebra.subgroup"}，上面从 12、34 这两对造出了一个。1 到 4 分成两对，还有 13、24 和 14、23 两种分法，各造得出一个。会不会另有一个，模样完全不同？

随手拿一个 4 个元素的子群$Q$来问，比如$(1\ 2\ 3\ 4)$的四个幂。$Q$把三种分法换来换去：$(1\ 2\ 3\ 4)$把 12、34 换成 23、41，再转一次又换回来。可 13、24 换成 24、31，还是它自己。

三种分法是奇数个，$Q$有 4 个元素，所以一定有一种分法落单。落单的是 13、24，$Q$就整个装进了由它造出的那个 8 个元素的子群。

一般的:term[群]{id="math.abstract-algebra.group"}里没有分法可看，得换个说法。

设$P$由保住 13、24 的 8 个换法组成。两个换法$\sigma$、$\tau$把 13、24 送到同一种分法，就是$\sigma^{-1}\tau$保住 13、24。这又就是${\sigma P=\tau P}$。所以三种分法，正好对应$P$的三个左:term[陪集]{id="math.abstract-algebra.coset"}。

一般的证明还是上面那几句话，只把分法换成陪集。

::anchor{id="thm-sylow-conjugacy"}
**定理（第二定理）**　设$p$是素数，$G$是:term[有限群]{id="math.abstract-algebra.finite-group"}，$P$是$G$的:term[西罗$p$子群]{id="math.abstract-algebra.sylow-subgroup"}（Sylow $p$-subgroup）。(1) 设整数${i\ge0}$，$Q$是$G$的$p^i$个元素的子群，则有${g\in G}$使${Q\subseteq gPg^{-1}}$。(2) $G$的任意两个西罗$p$子群互相:term[共轭]{id="math.abstract-algebra.conjugate"}。

读法：不会有另一种模样。每个西罗$p$子群都是同一个子群换个地方，元素个数是$p$的幂的子群都装在某一个里面。

:::proof
**证明**：令$X$为$P$的全部左陪集，让$Q$左乘。和前面一样，这是:term[群作用]{id="math.abstract-algebra.group-action"}。$P$已经取满了$p$的最高次幂，所以陪集的个数不是$p$的倍数。

由[不动点个数的定理](lesson:math.abstract-algebra.sylow#thm-fixed-point-congruence)，不动点的个数也不是$p$的倍数，所以不是 0。取一个不动点$gP$。对每个${q\in Q}$都有${qgP=gP}$，即${g^{-1}qg\in P}$。这就是说$q$在$gPg^{-1}$里，(1) 证完。

再证 (2)。设$Q$也是西罗$p$子群。它含在$gPg^{-1}$里，两者的元素又一样多，所以相等。
:::

元素个数不是$p$的最高次幂时，(2) 就不一定成立。$\{e,(1\ 2)\}$和$\{e,(1\ 2)(3\ 4)\}$都是$S_4$的 2 个元素的子群。可共轭不改变:term[轮换型]{id="math.abstract-algebra.cycle-type"}（cycle type），它们不共轭。

### 第三定理：有几个

既然两两:term[共轭]{id="math.abstract-algebra.conjugate"}，个数就是一条:term[轨道]{id="math.abstract-algebra.orbit"}的大小。看看$S_4$里 3 个元素的:term[子群]{id="math.abstract-algebra.subgroup"}。它由一个 3-:term[轮换]{id="math.abstract-algebra.cycle"}的幂组成，认准转哪三个数就行。所以有 4 个，分别转 123、124、134、234。

让第一个去共轭这四个。$(1\ 2\ 3)$把标签 1、2、3 轮流换掉，123 还是 123，另外三个转成一圈：124 到 234，234 到 134，134 到 124。所以${4=1+3}$，落单的只有它自己。

每个西罗子群看自己的同伴，都是这样吗？

::anchor{id="thm-sylow-count"}
**定理（第三定理）**　设$p$是素数，$G$是:term[有限群]{id="math.abstract-algebra.finite-group"}，${|G|=p^am}$，$p$不整除$m$，$P$是$G$的:term[西罗$p$子群]{id="math.abstract-algebra.sylow-subgroup"}。记$n_p$为西罗$p$子群的个数。则${n_p=[G:N_G(P)]}$，$n_p$整除$m$，并且${n_p\equiv1\pmod p}$。

读法：西罗$p$子群有几个，先受两道限制：整除$m$，除以$p$余 1。

:::proof
**证明**：由[第二定理](lesson:math.abstract-algebra.sylow#thm-sylow-conjugacy)，全体西罗$p$子群就是$P$的全部共轭。由[共轭个数的定理](lesson:math.abstract-algebra.sylow#thm-normalizer)，${n_p=[G:N_G(P)]}$。又由:term[拉格朗日定理]{id="math.abstract-algebra.lagrange-theorem"}，

$$
m=\frac{|G|}{|P|}=\frac{|G|}{|N_G(P)|}\cdot\frac{|N_G(P)|}{|P|}=n_p\cdot[N_G(P):P],
$$

所以$n_p$整除$m$。

再让$P$用共轭作用在全体西罗$p$子群上。$P$自己是不动点。设$Q$也是不动点，即对每个${g\in P}$都有${gQg^{-1}=Q}$。记${N=N_G(Q)}$，这就是说$P$含在$N$里。

$Q$也含在$N$里。$|N|$整除$|G|$，其中$p$的次数不会更高。所以这两个子群也都是$N$的西罗$p$子群。

在$N$里用第二定理，有${g\in N}$使${P=gQg^{-1}}$。可用$N$的元素去共轭，$Q$总不变，所以${P=Q}$。

不动点只有$P$一个。由[不动点个数的定理](lesson:math.abstract-algebra.sylow#thm-fixed-point-congruence)，${n_p\equiv1\pmod p}$。
:::

::anchor{id="thm-sylow-normal"}
**推论**　设$p$是素数，$P$是有限群$G$的西罗$p$子群。$P$是$G$的:term[正规子群]{id="math.abstract-algebra.normal-subgroup"}（normal subgroup），当且仅当${n_p=1}$。

读法：只有一个的西罗子群，谁去共轭都不变。

:::proof
**证明**：$P$正规，就是${N_G(P)=G}$。由${n_p=[G:N_G(P)]}$，这又就是${n_p=1}$。
:::

拿 40 个元素的群来用，${40=8\times5}$。$n_5$整除 8，在 1、2、4、8 里除以 5 余 1 的只有 1，所以${n_5=1}$。不论这个群长什么样，它的 5 个元素的子群都只有一个，而且正规。

再看$n_2$。它整除 5，又是奇数，可能是 1 或 5，凭这两条定不下来。候选不止一个时，取哪个要看具体的群。

$A_4$和$S_4$的$n_2$都整除 3，又是奇数，候选都是 1 和 3。$A_4$的西罗 2 子群有 4 个元素，里面不能有 3-轮换。除去 8 个 3-轮换正好剩 4 个，所以${n_2=1}$。$S_4$取哪一个，见例 1。

::anchor{id="thm-sylow-theorems"}
三条定理合称:term[西罗定理]{id="math.abstract-algebra.sylow-theorems"}（Sylow theorems）。设$p$是素数，$G$是有限群，$p^a$是整除$|G|$的$p$的最高次幂。则$G$有西罗$p$子群，它们两两共轭。它们的个数除以$p$余 1，并且整除${|G|\div p^a}$。

### 回到开头

12 的因数是 1、2、3、4、6、12。1、12 总取得到，就是$\{e\}$和整个群。2、3、4 是素数的幂，由[第一定理](lesson:math.abstract-algebra.sylow#thm-sylow-existence)，凡是 12 个元素的:term[群]{id="math.abstract-algebra.group"}都有。剩下一个 6，$A_4$就没有。

12 说完了。哪些数，只要整除元素个数，不论哪个有限群都取得到？见第 7 题。

## 几何图像

![两个圆角框左右并排。左框标题写着 17 个点，里面的圆点分成五组：九个空心圆点排成一个大圈，三个空心圆点连成一个三角形，另外三个空心圆点连成另一个三角形，还有两个强调色的实心圆点各自单独。大圈下写着 9 个一圈，两个三角形下各写着 3 个一圈，两个实心点下写着 2 个不动点。左框最下面写着 17 除以 3 余 2，不动点有 2 个。右框标题写着 5 个点，里面两个空心圆点连成一条线，下面写着 2 个一圈，三个空心圆点连成三角形，下面写着 3 个一圈，没有实心圆点。右框最下面写着 5 除以 2 余 1，除以 3 余 2，不动点有 0 个](orbits.svg)

左图设想一个 9 个元素的:term[群]{id="math.abstract-algebra.group"}作用在 17 个点上。:term[轨道]{id="math.abstract-algebra.orbit"}只能有 1、3 或 9 个点。空心的都是整圈整圈的，个数是 3 的倍数。所以不动点的个数除以 3 余几，早就定了。

右图是 6 个元素的群，轨道有 2 个点的，也有 3 个点的，就管不住了。

![上排三个正方形牌桌并排，四个角上写着人的编号，坐对角的两人用强调色的线连起来。左桌从左上起顺时针是 1、3、2、4，线连着 1 和 2、3 和 4，桌下写着 12、34 搭档。中桌从左上起顺时针是 1、2、3、4，线连着 1 和 3、2 和 4，桌下写着 13、24 搭档。右桌从左上起顺时针是 1、2、4、3，线连着 1 和 4、2 和 3，桌下写着 14、23 搭档。下排是三个圆角长框，从同一个中心分别向左、向上、向右伸出，左框是细实线，上框是强调色，右框是虚线。三个框的公共部分写着 4 个元素：e 和三个两两对调。每个框单独的部分各写着 4 个元素，左框是对换 12、34 和 4-轮换 1324、1423，上框是对换 13、24 和 4-轮换 1234、1432，右框是对换 14、23 和 4-轮换 1243、1342](partners.svg)

上排是例 1 的三种搭档法，连着强调色线的两人是搭档。下排的三个长框，各是$S_4$的一个:term[子群]{id="math.abstract-algebra.subgroup"}，有 8 个元素。左、上、右依次对应左、中、右三桌。

每个框由保住那种搭档法的:term[置换]{id="math.abstract-algebra.permutation"}组成，公共的 4 个保住全部三种。三个框合起来有${4+3\times4=16}$个元素，$S_4$剩下的 8 个都是 3-:term[轮换]{id="math.abstract-algebra.cycle"}。

![六个小图排成两行三列，每个小图里五个圆点按正五边形排开，从最上面起顺时针标 1 到 5。每个小图都画出五个点两两之间的全部 10 条连线，其中 5 条是强调色实线，5 条是虚线，实线连成一个五人的圈，虚线连成另一个五人的圈。六个小图的分法各不相同。每个小图下面写着实线那一圈的次序，第一行依次是 12345、12354、12435，第二行依次是 12453、12534、12543](dinners.svg)

六个小图是例 2 的六种安排。实线是一顿饭谁挨着谁，虚线是另一顿。10 条连线正好分完，每两个人恰好挨着一次。

## 例题

### 例 1　桥牌桌上的搭档

四个人打桥牌，对面坐的两人是搭档。四个人编号 1 到 4，把他们换来换去，换法就是$S_4$。有些换法不改变谁和谁搭档。

求$S_4$的全部:term[西罗 2 子群]{id="math.abstract-algebra.sylow-subgroup"}（Sylow $p$-subgroup）和西罗 3 子群，并和[第三定理](lesson:math.abstract-algebra.sylow#thm-sylow-count)核对。

**为什么想到这么做**：西罗 2 子群有 8 个元素，直接在 24 个里挑太乱。保住同一种搭档法的换法，天然组成一个:term[子群]{id="math.abstract-algebra.subgroup"}。先数它有几个元素。

**推导**：取搭档法「1 和 3，2 和 4」。保住它的换法，两对各自对调或不对调，两对之间再互换或不互换，共${2\times2\times2=8}$个。除了$e$，它们是

$$
\begin{gathered}
(1\ 3),\quad(2\ 4),\quad(1\ 3)(2\ 4),\\
(1\ 2)(3\ 4),\quad(1\ 4)(2\ 3),\quad(1\ 2\ 3\ 4),\quad(1\ 4\ 3\ 2).
\end{gathered}
$$

这是一个:term[稳定子]{id="math.abstract-algebra.stabilizer"}（stabilizer），所以是子群。它有 8 个元素，就是一个西罗 2 子群。让四人照 1、2、3、4 的次序坐在方桌的四角。这些换法就是正方形的 8 个:term[对称]{id="math.abstract-algebra.symmetry"}（symmetry），组成的群和$D_4$:term[同构]{id="math.abstract-algebra.isomorphism"}（isomorphism）。

四个人分成两对，有 3 种分法，每种给出一个这样的子群。$(1\ 3)$只保住上面这一种搭档法，$(1\ 2)$和$(1\ 4)$也各只保住一种，所以三个子群互不相同。$n_2$整除 3，不会更多，所以${n_2=3}$，也是奇数。

西罗 3 子群由一个 3-:term[轮换]{id="math.abstract-algebra.cycle"}的幂组成。8 个 3-轮换，每两个互逆的同属一个子群，所以${n_3=4}$。它整除 8，除以 3 余 1，也对得上。

白话：8 个元素的子群有三个，正因为搭档法有三种。[第二定理](lesson:math.abstract-algebra.sylow#thm-sylow-conjugacy)说它们两两:term[共轭]{id="math.abstract-algebra.conjugate"}。在牌桌上就是：换一换人，任何一种搭档法都能变成另一种。

### 例 2　五个人，两顿饭

五个人围圆桌吃两顿饭，想让每两个人恰好有一顿挨着坐。只看谁挨着谁，两顿的先后不计，有几种安排？和$S_5$的:term[西罗 5 子群]{id="math.abstract-algebra.sylow-subgroup"}（Sylow $p$-subgroup）有什么关系？

**为什么想到这么做**：一顿饭的坐法是五个人的一个圈，就是一个 5-:term[轮换]{id="math.abstract-algebra.cycle"}。五个人两两成对有 10 对，一顿挨着 5 对，第二顿得正好是剩下的 5 对。

**推导**：第一顿坐成的圈写成 5-轮换$c$，每人的邻座是$c$、$c^{-1}$送他去的人。没挨着的，是圈上隔一个的，也就是$c^2$、$c^{-2}$送他去的人。所以第二顿只能按$c^2$坐。它也是 5-轮换，正好坐成一圈。

于是一种安排，恰好对应四个 5-轮换，即$c$的 1 到 4 次幂。添上$e$，就是一个 5 个元素的:term[子群]{id="math.abstract-algebra.subgroup"}。${120=5\times24}$，5 不整除 24，所以它是西罗 5 子群。反过来，每个西罗 5 子群也给出一种安排。

由[第三定理](lesson:math.abstract-algebra.sylow#thm-sylow-count)，$n_5$整除 24，除以 5 余 1，只能是 1 或 6。5-轮换有${4!=24}$个，一个子群里只有 4 个，所以不会是 1。${n_5=6}$，安排共有 6 种，都画在几何图像里。

直接数也对：每种安排用掉 4 个 5-轮换，${24\div4=6}$。

白话：把五个人的名字换一换，一种安排就变成另一种，走遍全部 6 种。由第三定理，保住一种安排的换名法有${120\div6=20}$个，它们就是这个西罗 5 子群的:term[正规化子]{id="math.abstract-algebra.normalizer"}（normalizer）。

## 常见误区

- 「一个素数只对应一个:term[西罗子群]{id="math.abstract-algebra.sylow-subgroup"}（Sylow subgroup）。」不对：$S_3$的三个:term[对换]{id="math.abstract-algebra.transposition"}（transposition），各和$e$组成一个西罗 2 子群，共有 3 个。只有一个，当且仅当它正规。
- 「:term[西罗定理]{id="math.abstract-algebra.sylow-theorems"}（Sylow theorems）算出$n_p$有几个候选，每个候选就都有:term[有限群]{id="math.abstract-algebra.finite-group"}取到。」不对：第三定理只是把别的数排除掉。22 除以 3 余 1，看着合格。可霍尔（Marshall Hall）1967 年证明，没有哪个有限群恰好有 22 个西罗 3 子群。
- 「元素个数是$p$的幂的:term[子群]{id="math.abstract-algebra.subgroup"}，就是西罗$p$子群。」不对：得是整除$|G|$的最高次幂。$\{e,(1\ 2)\}$是$S_4$的 2 个元素的子群，可 2 的最高次幂是 8。它只是装在某个西罗 2 子群里。
- 「$H$的:term[正规化子]{id="math.abstract-algebra.normalizer"}，是整个:term[群]{id="math.abstract-algebra.group"}的:term[正规子群]{id="math.abstract-algebra.normal-subgroup"}。」不对：说的是$H$在自己的正规化子里正规。例 1 里${n_2=3}$，8 个元素的子群，正规化子只有${24\div3=8}$个元素，就是它自己。它在$S_4$里不正规。
