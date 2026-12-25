---
id: math.abstract-algebra.unique-factorization
title: |
  唯一分解整环
goal: |
  会区分不可约元和素元，证明主理想整环是唯一分解整环，并用$\Z[i]$说明哪些素数是两个平方数之和。
prerequisites: [math.abstract-algebra.euclidean-domains, math.abstract-algebra.maximal-ideals]
minutes: 87
summary: |
  主理想整环里，不可约元都是素元，所以分解的写法唯一。
status: reviewed
---

## 这一节要回答的问题

1640 年 12 月 25 日，费马（Pierre de Fermat）写信告诉梅森（Marin Mersenne）：除以 4 余 1 的素数，每一个都恰好有一种办法写成两个平方数之和。13 是 9 加 4，37 是 36 加 1。他没有写出证明。余 3 的素数，比如 7、11、19，一个也写不成。

素数说的是乘法：这个数拆不开。平方和说的是加法。两件事怎么会扯到一起？

## 讲解

### 平方和就是一种拆法

13 在整数里拆不开。换到:term[高斯整数]{id="math.abstract-algebra.gaussian-integer"}（Gaussian integer）$\Z[i]$里，它就拆开了：

$$
13=3^2+2^2=(3+2i)(3-2i).
$$

素数只要写得成平方和，在$\Z[i]$里就拆得开。那么 7 呢？设${7=zw}$，两个因子都不是:term[可逆元]{id="math.abstract-algebra.unit"}（unit）。取:term[范数]{id="math.abstract-algebra.gaussian-norm"}（norm），得${N(z)N(w)=49}$。

[可逆的高斯整数，恰好是范数为 1 的那四个](lesson:math.abstract-algebra.euclidean-domains#thm-norm-multiplicative)。所以两个范数都不是 1，只能都是 7。可${a^2+b^2=7}$没有整数解。7 到了$\Z[i]$里，还是拆不开。

于是费马的问题换了一个样子：哪些素数到了$\Z[i]$里拆得开？先把「拆不开」说准。

::anchor{id="def-irreducible-element"}
设$D$是:term[整环]{id="math.abstract-algebra.integral-domain"}（integral domain），${p\in D}$不是$0$，也不可逆。若每次把$p$写成$ab$（${a,b\in D}$），$a$、$b$里总有一个可逆，就说$p$是$D$的:term[不可约元]{id="math.abstract-algebra.irreducible-element"}（irreducible element）。

读法：怎样拆都是白拆。${7=(-1)(-7)}$是白拆，${7=i\cdot(-7i)}$也是。乘上一个可逆元，随时撤得回来。

为什么这样定义：中学说素数，是「除了 1 和自己，没有别的正因数」。一般的整环里没有正负可言，只差一个可逆因子的两个元素又分不出彼此。所以改用拆法来说。

为什么不收可逆元：不可约元是拆到底剩下的砖。可逆元乘上去，随时撤得回来，算不成一块砖。硬收进来，哪些话还成立，哪些话会坏，第 1 题来清点。

边界情况：

- 拆不拆得开，要看在哪个整环里拆。13 在$\Z$里不可约，在$\Z[i]$里不是。
- $\Z$的不可约元，是素数和它们的相反数。
- :term[域]{id="math.abstract-algebra.field"}（field）里非零元素都可逆，所以一个不可约元也没有。

### 没找到因子，先知道拆得开

13 很小，试几下就写成了平方和。素数很大时，能不能先断定它拆得开，再去找因子？

看一条线索。${5^2+1=26}$是 13 的倍数。所以在$\Z[i]$里，

$$
13\ \text{整除}\ (5+i)(5-i).
$$

可是$5+i$和$5-i$都不是 13 的倍数：除以 13，系数就成了分数。

整数里的素数从来不会这样。[欧几里得引理](lesson:math.abstract-algebra.divisibility#thm-euclid-lemma)（Euclid's lemma）说，素数整除一个乘积，就整除其中一个因子。13 到了$\Z[i]$里，丢了这个本事。这个本事也起一个名字。

::anchor{id="def-prime-element"}
设$D$是:term[整环]{id="math.abstract-algebra.integral-domain"}，${p\in D}$不是$0$，也不可逆。若对所有${a,b\in D}$，${p\mid ab}$总能推出${p\mid a}$或${p\mid b}$，就说$p$是$D$的:term[素元]{id="math.abstract-algebra.prime-element"}（prime element）。

读法：它要进一个乘积，总得整个进到某一个因子里，不会一边进一半。

为什么「不可约」和「素」要分开说：前一个问$p$自己怎样拆，后一个问$p$怎样去整除别人。在整数里两件事总一起出现，中学就只给了一个名字。

用:term[理想]{id="math.abstract-algebra.ideal"}（ideal）也说得出来。一个元素是$p$的倍数，就是它在$(p)$里。所以${p\ne0}$时，$p$是素元，当且仅当$(p)$是:term[素理想]{id="math.abstract-algebra.prime-ideal"}（prime ideal）。

边界情况：$(0)$是整环的素理想，$0$却不算素元，因为拿它拆不了非零的元素。

两件事有一个方向总是对的。

::anchor{id="thm-prime-irreducible"}
**定理**　整环里的素元都是:term[不可约元]{id="math.abstract-algebra.irreducible-element"}。

:::proof
**证明**：设$p$是素元，${p=ab}$。$p$整除$ab$，所以整除其中一个因子，不妨设${a=pc}$。

代回去，${p=pcb}$。${p\ne0}$，整环里可以约去它，得${1=cb}$。所以$b$可逆。
:::

读法：整除得干净的，一定拆不开。

反过来要是也对，13 的事就清楚了。它在$\Z[i]$里不是素元，于是也不是不可约元，必定拆得开，虽然还不知道拆成什么。只差一句话：不可约元都是素元。这句话靠得住吗？

### 拆不开，却不是素元

换一个数系。记

$$
R=\{a+b\sqrt{-5}:a,b\in\Z\}.
$$

它是$\C$的:term[子环]{id="math.abstract-algebra.subring"}（subring），所以是:term[整环]{id="math.abstract-algebra.integral-domain"}。模（modulus）的平方是${N(a+b\sqrt{-5})=a^2+5b^2}$，是自然数，也保持乘法。它取的值从小到大是

$$
0,\ 1,\ 4,\ 5,\ 6,\ 9,\ \dots
$$

中间没有 2，也没有 3。

::anchor{id="thm-sqrt-minus-five"}
**定理**　在${R=\{a+b\sqrt{-5}:a,b\in\Z\}}$里，${6=2\cdot3=(1+\sqrt{-5})(1-\sqrt{-5})}$。这四个因子都是:term[不可约元]{id="math.abstract-algebra.irreducible-element"}，$2$和$3$都不与$1\pm\sqrt{-5}$:term[相伴]{id="math.abstract-algebra.associate"}（associate）。并且$2$不是:term[素元]{id="math.abstract-algebra.prime-element"}。

:::proof
**证明**：:term[可逆元]{id="math.abstract-algebra.unit"}的$N$整除 1，而${N(z)=1}$只有${z=\pm1}$。所以可逆元就是$\pm1$，相伴就是相等或只差一个负号。2、3 和$1\pm\sqrt{-5}$不是这种关系，不相伴。

四个因子的$N$依次是 4、9、6、6。假如其中一个写成$zw$，两边都不可逆。那么$N(z)$和$N(w)$都大于 1，乘起来是 4、9 或 6，其中一个就是 2 或 3。可$N$取不到 2 和 3，矛盾。

最后，2 整除${(1+\sqrt{-5})(1-\sqrt{-5})}$，因为积是 6。它却不整除任何一个因子，因为$\frac{1\pm\sqrt{-5}}2$的系数是分数。
:::

读法：同一个 6，两条路都拆到了头，得到的却是两批不同的数。[理想与商环](lesson:math.abstract-algebra.ideals)里说，库默尔遇到的数系失去了素因数分解的唯一性。$R$不是他的那种数系，毛病却是一样的，而且一眼看得见。

所以「不可约元都是素元」不是白得的。它在$\Z$里对，在$R$里错。$\Z[i]$站在哪一边？

### 每个理想只由一个元素生成时

$\Z[i]$和$R$差在哪里？$\Z[i]$能做带余除法，是:term[主理想整环]{id="math.abstract-algebra.principal-ideal-domain"}（principal ideal domain，PID）。这就够了。

::anchor{id="thm-pid-irreducible"}
**定理**　设$D$是主理想整环，${p\in D}$不是$0$，也不可逆。下面四条等价：(1) $p$是:term[不可约元]{id="math.abstract-algebra.irreducible-element"}；(2) $p$是:term[素元]{id="math.abstract-algebra.prime-element"}；(3) $(p)$是:term[极大理想]{id="math.abstract-algebra.maximal-ideal"}（maximal ideal）；(4) $D/(p)$是:term[域]{id="math.abstract-algebra.field"}。

:::proof
**证明**：先由 (1) 证 (3)。$p$不可逆，所以${(p)\ne D}$。设:term[理想]{id="math.abstract-algebra.ideal"}$J$包含$(p)$。$D$是主理想整环，${J=(d)}$，于是${p=dk}$。

$p$不可约，所以$d$可逆，或者$k$可逆。前一种情形${J=D}$。后一种情形$d$与$p$:term[相伴]{id="math.abstract-algebra.associate"}，${J=(p)}$。中间插不进别的理想，$(p)$极大。

(3) 和 (4) 等价：[商环是域，当且仅当理想极大](lesson:math.abstract-algebra.maximal-ideals#thm-maximal-quotient)。

由 (3) 证 (2)：[极大理想都是素理想](lesson:math.abstract-algebra.maximal-ideals#thm-maximal-prime)。$(p)$是:term[素理想]{id="math.abstract-algebra.prime-ideal"}，${p\ne0}$，所以$p$是素元。

由 (2) 证 (1)：素元都是不可约元。
:::

读法：元素拆不开，它生成的理想就没法再放大。放大一个理想，靠的是把元素换成它的因数。可它的因数，要么是:term[可逆元]{id="math.abstract-algebra.unit"}，要么是自己的伙伴，再没有别的可换。

例如 7 在$\Z[i]$里不可约，所以$\Z[i]/(7)$是域。把$a+bi$的两个系数各除以 7 取余数，得到 49 类。这是一个有 49 个元素的域。

「主理想整环」不能省。在$R$里，2 不可约，却不是素元，所以$R$不是主理想整环。

换到$\Z[x]$，2 是素元：两个系数不全是偶数的多项式，乘起来系数也不会全是偶数，因为$\Z_2[x]$是:term[整环]{id="math.abstract-algebra.integral-domain"}。可$(2)$不极大，它含在更大的$(2,x)$里。

### 拆到底，写法只有一种

整数有一条老定理：每个大于 1 的整数都是素数之积，不计次序，写法只有一种。有的:term[整环]{id="math.abstract-algebra.integral-domain"}也这样，起一个名字。

::anchor{id="def-ufd"}
设$D$是整环。若$D$满足下面两条，就说它是:term[唯一分解整环]{id="math.abstract-algebra.unique-factorization-domain"}（unique factorization domain，UFD）。(1) 每个不是$0$、也不可逆的元素，都是有限个:term[不可约元]{id="math.abstract-algebra.irreducible-element"}之积，只有一个也算。(2) 若${p_1\cdots p_r=q_1\cdots q_s}$，各个$p_i$、$q_j$都是不可约元，则${r=s}$，并且调换次序以后，每个$p_i$与$q_i$:term[相伴]{id="math.abstract-algebra.associate"}。

读法：第一条说拆得完，第二条说怎样拆都一样。

为什么要「不计相伴」：${6=2\cdot3=(-2)(-3)}$，在$\Z$里就已经有两种写法。这样的不同，只是把一个:term[可逆元]{id="math.abstract-algebra.unit"}从一个因子挪到了另一个，不算数。

边界情况：:term[域]{id="math.abstract-algebra.field"}也算。它没有非零又不可逆的元素，两条都没有东西要管。

两条都会坏。$R$不满足第二条，6 就是反例。

不满足第一条的，[欧几里得整环与主理想整环](lesson:math.abstract-algebra.euclidean-domains#thm-pid-chain)里有过一个：$\Q[x]$里常数项是整数的那些多项式。$x$是 2 乘$\frac x2$，后者又是 2 乘$\frac x4$，可以一直拆下去。

换别的拆法也停不下来。不管把$x$写成哪几个因子之积，:term[次数]{id="math.abstract-algebra.polynomial-degree"}（degree）加起来是 1。所以恰有一个一次因子，别的都是非零常数。

$x$的常数项是 0，这个一次因子的常数项也就是 0，它只能是$cx$。而${cx=2\cdot\frac c2x}$，右边两个都不可逆，它还拆得开。

::anchor{id="thm-pid-ufd"}
**定理**　:term[主理想整环]{id="math.abstract-algebra.principal-ideal-domain"}都是唯一分解整环。

动手以前，先看两半各靠什么。拆得完，靠的是:term[理想]{id="math.abstract-algebra.ideal"}不能一直变大。写法唯一，靠的是不可约元都是:term[素元]{id="math.abstract-algebra.prime-element"}。

:::proof
**证明**：设$D$是主理想整环。先证拆得完。

假如有一个元素拆不完，也就是它不是$0$、不可逆，又不是有限个不可约元之积。记它为$a_1$。它自己不是不可约元，所以${a_1=bc}$，两个因子都不可逆。

$b$和$c$要是都拆得完，$a_1$就也拆得完。所以其中有一个拆不完，记作$a_2$。它是$a_1$的因数，又不与$a_1$相伴，因为另一个因子不可逆。

对$a_2$照样再做，一直做下去。换成理想来看，

$$
(a_1)\subsetneq(a_2)\subsetneq(a_3)\subsetneq\cdots
$$

一个比一个大，永远不停。可[主理想整环里没有这样的一串](lesson:math.abstract-algebra.euclidean-domains#thm-pid-chain)，矛盾。

再证写法只有一种。约去因子时会多出可逆元，所以证一句稍宽的话。设

$$
p_1p_2\cdots p_r=u\,q_1q_2\cdots q_s,
$$

$u$可逆，其余的都不可约，则个数相同，并且能配成相伴的对。允许某一边一个不可约元也没有，这时它们的积算作 1。

对$r$归纳。${r=0}$时，左边是 1，右边的因子都可逆。不可约元不可逆，所以右边没有$q$，${s=0}$。

设${r\ge1}$，并且$r-1$的情形已经证好。在主理想整环里，不可约元$p_1$也是素元。它整除右边的积，所以整除某一个因子。

这个因子不是$u$，不然$p_1$就可逆了。所以它是某个$q_j$，写成${q_j=p_1v}$。$q_j$不可约，$p_1$不可逆，所以$v$可逆，两者相伴。

两边约去$p_1$。左边剩下$r-1$个，右边是可逆元$uv$乘上其余的$q$。由归纳假设（induction hypothesis），剩下的个数相同，也能配成相伴的对。
:::

读法：在主理想整环里，从哪里拆起都行。拆到底，总是同一批因子，只差次序和可逆元。

拿$R$里的 6 对一对，就看得出它坏在哪里。取${p_1=2}$，它整除右边的${(1+\sqrt{-5})(1-\sqrt{-5})}$，却不整除任何一个因子。证明走到「整除某一个因子」就断了。

[欧几里得整环与主理想整环](lesson:math.abstract-algebra.euclidean-domains)第 7 题先借用过这条定理，现在补上了。

证明的前一半要一次次任选下去：每一步，拆不完的因子可能不止一个。一般的主理想整环里，这要承认能做无穷多次选择。$\Z[i]$里不用，每拆一次，因子的:term[范数]{id="math.abstract-algebra.gaussian-norm"}都变小，对范数归纳就行。

另一个常用的例子是多项式。

::anchor{id="thm-polynomial-ufd"}
**推论**　设$F$是域。则:term[多项式环]{id="math.abstract-algebra.polynomial-ring"}（polynomial ring）$F[x]$是唯一分解整环。

:::proof
**证明**：[$F[x]$是主理想整环](lesson:math.abstract-algebra.euclidean-domains#thm-polynomial-pid)。
:::

读法：系数取自域的多项式，拆成不能再拆的因式，不计次序和常数倍，只有一种结果。这里「拆得完」也不用任选，对次数归纳就行。

反过来，唯一分解整环不一定是主理想整环。$\Z[x]$不是主理想整环，分解却照样唯一，见[不可约多项式](lesson:math.abstract-algebra.irreducibility)。

### 回到费马的信

$\Z[i]$是:term[主理想整环]{id="math.abstract-algebra.principal-ideal-domain"}，在那里:term[不可约元]{id="math.abstract-algebra.irreducible-element"}都是:term[素元]{id="math.abstract-algebra.prime-element"}。13 的那条线索，现在用得上了。只要有$x$使$x^2+1$是素数$p$的倍数，就能断定它拆得开。

这样的$x$找得到吗？13 用的是 5。它从哪里来？

手边已经有一个除以$p$余$-1$的数。:term[威尔逊定理]{id="math.abstract-algebra.wilson-theorem"}（Wilson's theorem，见[整环与域](lesson:math.abstract-algebra.integral-domains#thm-wilson)）说，${(p-1)!\equiv-1\pmod p}$。模$p$来看，左边要是能换成一个平方数，就成了。

拿 13 试。把$12!$的十二个因子从中间对折，配成六对：

$$
1\cdot12,\quad 2\cdot11,\quad 3\cdot10,\quad 4\cdot9,\quad 5\cdot8,\quad 6\cdot7.
$$

模 13 来看，每一对里，后一个是前一个的相反数：12 是$-1$，11 是$-2$，一直到 7 是$-6$。六个负号正好抵消，所以${12!\equiv(6!)^2}$，真是一个平方。

而${6!=720=55\times13+5}$，除以 13 余 5。5 就是这样来的。

::anchor{id="thm-minus-one-square"}
**定理**　设素数$p$除以 4 余 1，${x=\left(\frac{p-1}2\right)!}$。则${x^2\equiv-1\pmod p}$。

:::proof
**证明**：写${p=4k+1}$，则${x=(2k)!}$。把$(p-1)!$分成两半，后一半从大到小排，是

$$
p-1,\ p-2,\ \dots,\ p-2k,
$$

最后一个正好是$2k+1$。模$p$来看，它们依次是$-1,-2,\dots,-2k$。一共$2k$个负号，乘起来抵消了，所以后一半的积也是$(2k)!$。

于是${(p-1)!\equiv x^2\pmod p}$。由威尔逊定理，左边是$-1$。
:::

读法：在$\Z_p$里，$-1$成了平方数。

「余 1」不能省。${p=7}$时，后一半有三个数，三个负号抵消不掉。${3!=6}$，${6^2+1=37}$，不是 7 的倍数。

::anchor{id="thm-two-squares"}
**定理**　设$p$是奇素数。则$p$是两个整数的平方和，当且仅当$p$除以 4 余 1。这时不计两个数的次序和正负，写法只有一种。

:::proof
**证明**：先设${p=a^2+b^2}$。偶数的平方除以 4 余 0，奇数的平方余 1。$p$是奇数，所以两个平方一个余 0，一个余 1，$p$余 1。

反过来，设$p$除以 4 余 1。这时[$-1$在$\Z_p$里是平方数](lesson:math.abstract-algebra.unique-factorization#thm-minus-one-square)。就是说，有整数$x$使$p$整除$x^2+1$。所以$p$整除${(x+i)(x-i)}$。

两个因子却都不是$p$的倍数，因为$i$的系数是$\pm1$。所以$p$在$\Z[i]$里不是素元，也就不是不可约元。

$p$不是$0$，也不可逆，所以${p=zw}$，两个因子都不可逆。取:term[范数]{id="math.abstract-algebra.gaussian-norm"}，${N(z)N(w)=p^2}$，两边都不是 1，所以${N(z)=p}$。写${z=a+bi}$，就得到${p=a^2+b^2}$。

最后看写法。设还有${p=c^2+d^2}$，记${w=c+di}$。范数是素数的:term[高斯整数]{id="math.abstract-algebra.gaussian-integer"}都不可约：拆成两个，必有一个的范数是 1。所以${p=z\bar z=w\bar w}$是同一个数的两种分解。

分解唯一，$w$与$z$或$\bar z$:term[相伴]{id="math.abstract-algebra.associate"}。换成共轭复数（complex conjugate），或者乘$\pm1$、$\pm i$，都只会改正负号，或者对调实部和虚部。所以两种写法是同一种，顶多换了次序和正负。
:::

读法：平方和是加法的事，到了$\Z[i]$里就成了乘法的事。$p$写得成平方和，正好就是它拆得开。

费马在信里只写了结论。1749 年，欧拉（Leonhard Euler）把证明寄给了哥德巴赫（Christian Goldbach），走的是另一条路。[西罗定理](lesson:math.abstract-algebra.sylow)第 5 题还有一条，用的是察吉尔（Don Zagier）的办法，证的是「写得成」。这里多得到两件事：写法只有一种，还有一个很快的求法，见例 1。

### 高斯整数里拆不开的数

:term[高斯整数]{id="math.abstract-algebra.gaussian-integer"}里一共有哪些:term[不可约元]{id="math.abstract-algebra.irreducible-element"}？每个都藏在某个素数里，把素数逐个拆开就找全了。

::anchor{id="thm-gaussian-primes"}
**定理**　不计:term[相伴]{id="math.abstract-algebra.associate"}，$\Z[i]$的不可约元恰好是下面三种：(1) $1+i$；(2) 除以 4 余 1 的素数写成${p=a^2+b^2}$，得到的$a+bi$和$a-bi$，这两个不相伴；(3) 除以 4 余 3 的素数$q$自己。

:::proof
**证明**：先看它们都不可约。前两种的:term[范数]{id="math.abstract-algebra.gaussian-norm"}是素数，不可约。

再看第三种。假如${q=zw}$，两个因子都不可逆，就有${N(z)=q}$。$q$就成了两个平方数之和。可[除以 4 余 3 的素数写不成平方和](lesson:math.abstract-algebra.unique-factorization#thm-two-squares)，矛盾。

$a+bi$和$a-bi$不相伴。前一个的伙伴，是$\pm(a+bi)$和$\pm(-b+ai)$。要是$a-bi$在里面，$a$、$b$就有一个是 0，或者绝对值相等。这时$p$是平方数，或是偶数，都不对。

再看没有别的。设$\pi$不可约。${\pi\bar\pi=N(\pi)}$是大于 1 的整数，它是若干素数之积。$\pi$在$\Z[i]$里是:term[素元]{id="math.abstract-algebra.prime-element"}，所以整除其中某一个素数。

这个素数是 2 时，${2=-i(1+i)^2}$，$\pi$整除$1+i$。素数除以 4 余 1 时，它是${(a+bi)(a-bi)}$，$\pi$整除其中一个。余 3 时，$\pi$整除$q$。

每一种情形里，被整除的都不可约，$\pi$又不可逆，所以两者相伴。
:::

读法：素数到了$\Z[i]$里有三种命运。余 1 的，裂成两个不同的。余 3 的，原封不动。只有 2，裂成两个一样的。

这样，要拆一个高斯整数，先拆它的范数就行。例如${N(3+i)=10=2\times5}$，所以$3+i$里有一个范数是 2 的，一个范数是 5 的。${\frac{3+i}{1+i}=2-i}$，于是${3+i=(1+i)(2-i)}$，拆完了。

## 几何图像

![复平面上的一张方格图，横轴标着实部，纵轴标着虚部，两个方向都从 −9 到 9，每个小方格代表一个高斯整数，不可约的涂了颜色，或者画了粗框。整张图转 90 度、上下对折、左右对折都不变。原点外面，正中间四个斜着挨着原点的方格是 1 加 i 一家，画成空心的框。离原点稍远的八个方格是强调色，是 2 加 i 和 2 减 i 的两家。坐标轴上离原点 3 格和 7 格的地方各有四个方格。右边的图例写着：2 加 i 和它的共轭，两家共 8 个；1 加 i，一家 4 个；其余的不可约元](gaussian-primes.svg)

每个小方格是一个:term[高斯整数]{id="math.abstract-algebra.gaussian-integer"}，涂了颜色的和画了粗框的是:term[不可约元]{id="math.abstract-algebra.irreducible-element"}。

乘$i$，是绕原点转$90^\circ$，得到的都:term[相伴]{id="math.abstract-algebra.associate"}。所以这些格子四个一家，转一转就能互换。

换成共轭复数，是上下对折。强调色的八个格子是两家，一家是$2+i$的，一家是$2-i$的，对折把它们互换。5 裂成两个不同的数，在图上就是两家。

空心的四个是$1+i$一家。对折以后还是它们自己，因为${1-i=-i(1+i)}$。所以 2 裂成的两个，其实是同一个。

坐标轴上离原点 3 格、7 格的方格，对折以后也不动。它们是 3 和 7 自己，没有裂开。轴上离原点 2 格、5 格的地方却是空的。

## 例题

### 例 1　把一个素数写成平方和

费马说有，没说是哪两个数。1848 年，埃尔米特（Charles Hermite）和塞雷（Joseph-Alfred Serret）各自给出办法，都用辗转相除，发表在同一卷杂志上。这里到$\Z[i]$里去做。

3541 是素数，除以 4 余 1。已知${10^{10}+1=10000000001}$是 3541 的倍数。把 3541 写成两个平方数之和。

**为什么想到这么做**：3541 整除${(10^5+i)(10^5-i)}$，却不整除任何一个因子。它裂成$\pi$和$\bar\pi$，一个进了左边，一个进了右边。所以 3541 和$10^5+i$的:term[最大公因数]{id="math.abstract-algebra.gcd"}（greatest common divisor）就是其中一个，而最大公因数可以辗转相除求出来。

**推导**：$10^5$除以 3541 余 852，所以用$852+i$代替$10^5+i$，它们和 3541 的公因数一样。每一步取离真正的商最近的:term[高斯整数]{id="math.abstract-algebra.gaussian-integer"}：

$$
\begin{aligned}
3541&=4(852+i)+(133-4i),\\
852+i&=6(133-4i)+(54+25i),\\
133-4i&=(2-i)(54+25i).
\end{aligned}
$$

所以最大公因数是$54+25i$，它的:term[范数]{id="math.abstract-algebra.gaussian-norm"}是

$$
54^2+25^2=2916+625=3541.
$$

碰巧吗？不是。${3541=\pi\bar\pi}$，分解唯一，所以最大公因数与 1、$\pi$、$\bar\pi$、3541 之一:term[相伴]{id="math.abstract-algebra.associate"}。

它不与 3541 相伴，因为 3541 不整除$852+i$。它也不可逆。$\pi$是:term[素元]{id="math.abstract-algebra.prime-element"}，整除${(852+i)(852-i)}$，所以整除一个因子。要是整除后一个，两边换成共轭复数，$\bar\pi$就整除前一个。

所以$\pi$、$\bar\pi$总有一个是公因数，最大公因数的范数一定是 3541。

**这意味着什么**：三步相除就找到了，不用拿平方数一个个去试。每做一步，余数的范数至多是除数的一半，所以素数有三百位，也只要一千步上下。真正要另想办法的，是先找到那个$x$。讲解里的阶乘证明了它存在，数一大却乘不起。

### 例 2　吉拉尔的名单

费马写信以前 15 年，吉拉尔（Albert Girard）已经列过一张名单，说哪些正整数是两个平方数之和。名单上有平方数，有除以 4 余 1 的素数，有这样的数相乘得到的数，还有以上各数的两倍。这里把 0 也算作平方数。

(1) 这张名单有没有漏？

(2) 2025 到 2028，哪几个是两个平方数之和？写出来。

**为什么想到这么做**：${n=a^2+b^2}$，就是$n$等于某个:term[高斯整数]{id="math.abstract-algebra.gaussian-integer"}的:term[范数]{id="math.abstract-algebra.gaussian-norm"}。高斯整数拆得开，范数也跟着拆开。所以只要看:term[不可约元]{id="math.abstract-algebra.irreducible-element"}的范数有哪几种。

**推导**：(1) 没有漏。设正整数${n=N(z)}$。${n=1}$是平方数。${n>1}$时，把$z$拆成不可约元，$n$就是它们的范数之积。

[不可约元只有三种](lesson:math.abstract-algebra.unique-factorization#thm-gaussian-primes)，范数也只有三种。一种是 2，一种是除以 4 余 1 的素数$p$。还有一种是$q^2$，这里$q$是除以 4 余 3 的素数。所以$n$里每个$q$都出现偶数次。

反过来，设$n$里每个$q$都出现偶数次。$n$就是若干个 2、$p$和$q^2$之积。这三种都是范数，范数之积还是范数，所以$n$是两个平方数之和。于是有一条干净的判据：

$$
n\ \text{是两个平方数之和}\iff n\ \text{里除以 4 余 3 的素因数都出现偶数次}.
$$

再拿名单对一遍。合判据的$n$里，$q$都成对。2 也两两配对，至多落单一个。把成对的$q$和 2 全部乘起来，是一个平方数。

剩下的，是若干个$p$，也许还有落单的 2。所以$n$是平方数乘上若干个$p$，或者是这样一个数的两倍。两种都在名单上，没有漏。

反过来，名单上的数都合判据。平方数里，每个素因数都出现偶数次。再乘上$p$或 2，$q$照旧出现那么多次。

(2) 先分解：

$$
2025=45^2,\quad 2026=2\times1013,\quad 2028=2^2\times3\times13^2,
$$

2027 和 1013 都是素数。2027 除以 4 余 3，不行。2028 里 3 只出现一次，不行。

${2025=45^2+0^2}$，也等于${27^2+36^2}$。1013 除以 4 余 1，${1013=22^2+23^2}$。乘上范数是 2 的$1+i$：

$$
(1+i)(22+23i)=-1+45i,
$$

所以${2026=45^2+1^2}$。

**这意味着什么**：一个数是不是平方和，看它的素因数就知道，不必去试平方。名单是对的，也是全的。为什么恰好是这些数，要到$\Z[i]$里才看得清：不可约元的范数只有那三种。

## 常见误区

- 「${5=(2+i)(2-i)=(1+2i)(1-2i)}$，所以$\Z[i]$里分解不唯一。」不对：${1+2i=i(2-i)}$，${1-2i=-i(2+i)}$。两边的因子两两:term[相伴]{id="math.abstract-algebra.associate"}，是同一种分解。要说不唯一，先得查清因子之间是不是只差:term[可逆元]{id="math.abstract-algebra.unit"}。
- 「:term[高斯整数]{id="math.abstract-algebra.gaussian-integer"}的:term[范数]{id="math.abstract-algebra.gaussian-norm"}不是素数，它就拆得开。」不对：${N(3)=9}$，3 在$\Z[i]$里却是:term[不可约元]{id="math.abstract-algebra.irreducible-element"}。另一个方向才对，范数是素数的都拆不开。
- 「素数在别的数系里还是素数。」不对，13 就在$\Z[i]$里拆开了。说一个数不可约，或者说它是:term[素元]{id="math.abstract-algebra.prime-element"}，都要先说在哪个:term[整环]{id="math.abstract-algebra.integral-domain"}里。
