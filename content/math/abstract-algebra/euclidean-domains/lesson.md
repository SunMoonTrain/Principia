---
id: math.abstract-algebra.euclidean-domains
title: |
  欧几里得整环与主理想整环
goal: |
  会证明$\Z$、域上的多项式环和$\Z[i]$是欧几里得整环，并证明欧几里得整环都是主理想整环。
prerequisites: [math.abstract-algebra.ideals, math.abstract-algebra.polynomial-rings, math.complex-analysis.complex-numbers]
minutes: 93
summary: |
  整环里做得成带余除法，每个理想就都由一个元素生成。
status: reviewed
---

## 这一节要回答的问题

整数能辗转相除，靠的是余数比除数小。复数不比大小，说不出谁大谁小。1832 年，高斯（Carl Friedrich Gauss）却在形如$a+bi$的数里做起了整数的算术，$a$、$b$都是整数。整除、:term[最大公因数]{id="math.abstract-algebra.gcd"}（greatest common divisor），样样都有。

余数的「小」，在那里是什么意思？

把$i$换成$\sqrt{-3}$，照样去除，偏偏差了一点点，就是做不成。差在哪里？是办法不好，还是换什么办法都不行？

## 讲解

### 没有大小，怎么说余数小

::anchor{id="def-gaussian-integers"}
实部、虚部都是整数的复数$a+bi$，叫作:term[高斯整数]{id="math.abstract-algebra.gaussian-integer"}（Gaussian integer）。它们的全体记作${\Z[i]=\{a+bi:a,b\in\Z\}}$。

读法：把[复平面](lesson:math.complex-analysis.complex-numbers#def-complex-plane)画成方格纸，横线、竖线相交的那些点就是高斯整数。边界情况：普通的整数也算，它们排在实轴上。

两个高斯整数相加、相减、相乘，得到的还是高斯整数，$1$也在里面。所以$\Z[i]$是$\C$的:term[子环]{id="math.abstract-algebra.subring"}（subring）。$\C$是:term[域]{id="math.abstract-algebra.field"}（field），[整环的子环是整环](lesson:math.abstract-algebra.integral-domains#thm-subring-domain)，所以$\Z[i]$是:term[整环]{id="math.abstract-algebra.integral-domain"}（integral domain）。

相除就不一定留在里面了。拿$9+5i$除以$2+3i$：

$$
\frac{9+5i}{2+3i}=\frac{(9+5i)(2-3i)}{13}=\frac{33-17i}{13}\approx2.54-1.31i.
$$

整数除不尽时，取一个靠近的整数当商，剩下的叫余数。这里也取一个靠近的，比如$3-i$，剩下

$$
9+5i-(3-i)(2+3i)=9+5i-(9+7i)=-2i.
$$

$-2i$算不算比$2+3i$小？复数不分大小，离原点的远近却分得清。$-2i$离原点 2，$2+3i$离原点$\sqrt{13}$，确实近了。

距离里带着根号，平方以后就是整数，用起来更顺手。

::anchor{id="def-gaussian-norm"}
高斯整数${z=a+bi}$的:term[范数]{id="math.abstract-algebra.gaussian-norm"}（norm）是${N(z)=a^2+b^2}$，也就是模（modulus）的平方$|z|^2$。

为什么取平方：平方以后，它总是自然数。从一个自然数出发，每次变小，只能变小有限次。辗转相除会停，靠的就是这一点。

边界情况：${N(z)=0}$只在${z=0}$时成立。线性代数里向量的「范数」指的是长度，这里的范数是长度的平方，两处差一个平方。

::anchor{id="thm-norm-multiplicative"}
**定理**　对高斯整数$z$、$w$，${N(zw)=N(z)N(w)}$。$z$是$\Z[i]$的:term[可逆元]{id="math.abstract-algebra.unit"}（unit），当且仅当${N(z)=1}$。所以可逆元恰有四个：$1$、$-1$、$i$、$-i$。

:::proof
**证明**：[积的模等于模的积](lesson:math.complex-analysis.complex-numbers#def-complex-plane)，两边平方就是第一句。

设${zw=1}$，$w$也是高斯整数。则${N(z)N(w)=1}$。两个自然数的积是 1，只能都是 1，所以${N(z)=1}$。

反过来，设${N(z)=1}$。${z\bar z=N(z)=1}$，而$\bar z$也是高斯整数，所以$z$可逆。

最后，${a^2+b^2=1}$的整数解只有四组，对应上面四个数。
:::

读法：高斯整数相乘，范数跟着相乘。于是一个数是另一个的倍数时，两个范数之间也是倍数。复数的问题，常常可以这样先换成整数的问题。

### 商落在哪个格子里

刚才取的商是$3-i$。换成$2-i$呢？剩下的是$2+i$，:term[范数]{id="math.abstract-algebra.gaussian-norm"}是 5，也比 13 小。所以商不必只有一个。

要紧的是，不论拿什么去除，总取得到一个合用的。真正的商$\frac ab$是平面上的一个点，把离它最近的格点记作$q$。余数写成

$$
r=a-qb=b\Bigl(\frac ab-q\Bigr),
$$

所以$|r|$等于$|b|$乘上这两点的距离。

余数小不小，就看商离格点近不近。每个点都落在某个边长为 1 的小方格里，最坏也不过落在正中间。

::anchor{id="thm-gaussian-division"}
**定理**　设$a$、$b$是:term[高斯整数]{id="math.abstract-algebra.gaussian-integer"}，${b\ne0}$。则有高斯整数$q$、$r$，使${a=qb+r}$，并且${N(r)\le\frac12N(b)}$。

:::proof
**证明**：写${\frac ab=x+yi}$，$x$、$y$是实数。把离$x$、$y$最近的整数依次记作$m$和$n$。则${|x-m|\le\frac12}$，${|y-n|\le\frac12}$。

令${q=m+ni}$，${r=a-qb}$。$r$也是高斯整数，并且

$$
|r|^2=|b|^2\bigl((x-m)^2+(y-n)^2\bigr)\le|b|^2\Bigl(\frac14+\frac14\Bigr)=\frac12|b|^2.
$$
:::

读法：余数总可以取得足够小，范数不到除数的一半，顶多正好一半。

和整数的带余除法比，少了一句话：$q$和$r$不说只有一对。前面的$3-i$和$2-i$都合用。好在辗转相除只要求余数变小，不要求它唯一。

### 差一点点

把$\Z[i]$里的$i$换成$\sqrt{-3}$，就是换一种格点。记

$$
R=\{a+b\sqrt{-3}:a,b\in\Z\}.
$$

它也是$\C$的:term[子环]{id="math.abstract-algebra.subring"}，也是:term[整环]{id="math.abstract-algebra.integral-domain"}。模的平方是${N(a+b\sqrt{-3})=a^2+3b^2}$，还是自然数，乘法照样保持。在这里，它也叫范数。

格子却从正方形变成了长方形，宽 1，高$\sqrt3$。正中间那一点，比如$\frac{1+\sqrt{-3}}2$，离四个角都是

$$
\sqrt{\Bigl(\frac12\Bigr)^2+\Bigl(\frac{\sqrt3}2\Bigr)^2}=1.
$$

不多不少，恰好是 1。拿$1+\sqrt{-3}$除以 2，商就落在这里。余数的:term[范数]{id="math.abstract-algebra.gaussian-norm"}最小也只能是 4，和 2 的范数一样大，没有变小。

别的点呢？任何一点离最近的格点，横着至多差$\frac12$，竖着至多差$\frac{\sqrt3}2$。距离的平方至多是${\frac14+\frac34=1}$，两边都差到头才取得到 1，那就是正中间。所以别的点都离某个格点不到 1，只有这些正中间的点不行。

范数这把尺子，就差这么一点点。

换一把尺子呢？给$R$里的数另定一种「大小」，说不定就除得成。尺子有无穷多把，一把把试是试不完的。要断定都不行，得先说清楚，一把合用的尺子能带来什么。

### 会做带余除法的整环

把合用的条件抽出来。大小要是自然数，免得余数小个没完。每次相除，余数是 0，或者比除数小。

::anchor{id="def-euclidean-domain"}
设$D$是:term[整环]{id="math.abstract-algebra.integral-domain"}。若有映射${\delta:D\setminus\{0\}\to\N}$，使得对任意${a,b\in D}$，${b\ne0}$，都有${q,r\in D}$满足${a=qb+r}$，并且${r=0}$或${\delta(r)<\delta(b)}$，就说$D$是:term[欧几里得整环]{id="math.abstract-algebra.euclidean-domain"}（Euclidean domain）。

读法：给每个非零元素标一个自然数当大小，标得让带余除法做得成。只要有一种标法行，就算。

为什么$\delta$不管$0$：余数是 0 就除完了，不必再和谁比。多项式里$0$没有:term[次数]{id="math.abstract-algebra.polynomial-degree"}（degree），正好也用不着给它补一个。

为什么要取自然数：换成实数会出什么事，见第 7 题。

有的书还要求${\delta(a)\le\delta(ab)}$，意思是乘了非零的数不会变小。下面的证明都用不到它，这里不要求。

::anchor{id="thm-euclidean-examples"}
**定理**　$\Z$、:term[域]{id="math.abstract-algebra.field"}$F$上的:term[多项式环]{id="math.abstract-algebra.polynomial-ring"}（polynomial ring）$F[x]$、$\Z[i]$都是欧几里得整环，$\delta$依次可以取绝对值、次数、:term[范数]{id="math.abstract-algebra.gaussian-norm"}。

:::proof
**证明**：三个都是整环，$F[x]$的理由见[多项式环与带余除法](lesson:math.abstract-algebra.polynomial-rings#thm-polynomial-domain)。三种$\delta$都取自然数。

先看整数。用$|b|$去除$a$，得${a=q|b|+r}$。这里${0\le r<|b|}$，余数合要求。$b$是负数时，$q|b|$就是$(-q)b$，换一个商就行。

在$F[x]$里，这就是[多项式的带余除法](lesson:math.abstract-algebra.polynomial-rings#thm-polynomial-division)。域里非零的系数都可逆，所以除式可以是任何非零多项式。

在$\Z[i]$里，由带余除法的定理，${N(r)\le\frac12N(b)}$。$N(b)$是正数，所以${N(r)<N(b)}$。
:::

读法：三个看上去不相干的环，会的是同一种本事。

边界情况：域都是欧几里得整环。除以非零的数总除得尽，余数都取 0，$\delta$怎样标都行。

### 一个元素管住整个理想

$\Z$的:term[理想]{id="math.abstract-algebra.ideal"}（ideal）都是某个数的全体倍数。[当初的证明](lesson:math.abstract-algebra.ideals#thm-ideals-of-z)只做了两件事：取理想里最小的正数，再做一次带余除法。这两件事，:term[欧几里得整环]{id="math.abstract-algebra.euclidean-domain"}都会。

::anchor{id="def-pid"}
设$D$是:term[整环]{id="math.abstract-algebra.integral-domain"}。若$D$的每个理想都是:term[主理想]{id="math.abstract-algebra.principal-ideal"}（principal ideal），就说$D$是:term[主理想整环]{id="math.abstract-algebra.principal-ideal-domain"}（principal ideal domain，PID）。

读法：不论把哪一批元素一起看成 0，都等于只把某一个元素看成 0。

为什么起这个名字：理想本来是为了代替「找不到的数」才造出来的。在这样的整环里，每个理想背后都真有一个数。

边界情况：:term[域]{id="math.abstract-algebra.field"}也算。它的理想只有${\{0\}=(0)}$和整个域$(1)$，因为非零元素都可逆，[含有可逆元的理想是整个环](lesson:math.abstract-algebra.ideals#thm-ideal-unit)。

::anchor{id="thm-euclidean-pid"}
**定理**　欧几里得整环都是主理想整环。

:::proof
**证明**：设$D$是欧几里得整环，大小是$\delta$。设$I$是$D$的理想。${I=\{0\}}$时，${I=(0)}$。

设$I$里有非零元素。它们的大小都是自然数，其中有最小的。取一个大小最小的非零元素${b\in I}$，则${(b)\subseteq I}$。

反过来，任取${a\in I}$，写成${a=qb+r}$。于是${r=a-qb}$也在$I$里。假如${r\ne0}$，就有${\delta(r)<\delta(b)}$，和$b$的大小最小矛盾。所以${r=0}$，${a\in(b)}$。
:::

读法：理想里最小的一个，就管住了整个理想。

由此，$\Z[i]$的每个理想，都由一个:term[高斯整数]{id="math.abstract-algebra.gaussian-integer"}生成。多项式的情形以后用得最多，单独写出来。

::anchor{id="thm-polynomial-pid"}
**推论**　设$F$是域。则$F[x]$是主理想整环，并且$F[x]$的每个非零理想，恰由一个:term[首一多项式]{id="math.abstract-algebra.monic-polynomial"}（monic polynomial）生成。

:::proof
**证明**：$F[x]$是欧几里得整环，所以非零理想写得成$(f)$，${f\ne0}$。$f$除以它的首项系数，倍数还是那些，所以可以取$f$首一。

再设${(f)=(g)}$，两个都首一。它们互为倍数，所以:term[次数]{id="math.abstract-algebra.polynomial-degree"}相同，$g$是$f$的常数倍。首项系数都是 1，所以${f=g}$。
:::

读法：把$F[x]$里的一批多项式一起看成 0，不论有多少个，都等于只把一个看成 0。这一个可以取首一的，除非那一批全是$0$。

「系数取自域」不能省。

::anchor{id="thm-zx-not-pid"}
**定理**　$\Z[x]$不是主理想整环，所以也不是欧几里得整环。

:::proof
**证明**：[理想与商环](lesson:math.abstract-algebra.ideals#thm-ideals-of-z)里证过，$\Z[x]$的理想$(2,x)$不是主理想。假如$\Z[x]$是欧几里得整环，由上面的定理，它的理想就都是主理想，矛盾。
:::

读法：不管给整系数多项式定什么大小，总有一次除法，余数小不下来。

注意这句话的分量。[带余除法](lesson:math.abstract-algebra.polynomial-rings#thm-polynomial-division)那里只说，照次数去除，$x^2$除以$2x$走不通。现在说的是，没有哪种标法走得通。

### 没有一把尺子行

现在可以回头看$a+b\sqrt{-3}$这些数了。不必去试尺子，只要找一个:term[理想]{id="math.abstract-algebra.ideal"}，它不由一个元素生成。

:term[范数]{id="math.abstract-algebra.gaussian-norm"}在 2 和$1+\sqrt{-3}$这一对上失灵，就从这一对找起。

::anchor{id="thm-sqrt-minus-three"}
**定理**　${R=\{a+b\sqrt{-3}:a,b\in\Z\}}$的理想$(2,\ 1+\sqrt{-3})$不是:term[主理想]{id="math.abstract-algebra.principal-ideal"}。所以$R$不是:term[主理想整环]{id="math.abstract-algebra.principal-ideal-domain"}，也不是:term[欧几里得整环]{id="math.abstract-algebra.euclidean-domain"}。

:::proof
**证明**：记${w=1+\sqrt{-3}}$，${N(a+b\sqrt{-3})=a^2+3b^2}$。它是模的平方，所以${N(zz')=N(z)N(z')}$。

假如理想$(2,w)$等于$(d)$，则两个数都是$d$的倍数。又${N(2)=N(w)=4}$，所以$N(d)$整除 4，是 1、2 或 4。

$N(d)$不会是 2：${a^2+3b^2=2}$没有整数解。

设${N(d)=4}$，写${2=dk}$。则${N(k)=1}$，${k=\pm1}$，所以${d=\pm2}$。可$w$的系数是 1、1，不是 2 的倍数，矛盾。

设${N(d)=1}$。则${d=\pm1}$，理想含有 1。所以有${u,v\in R}$，使${1=2u+wv}$。

右边第一项是 2 的倍数，想办法让第二项也是。因为${w(1-\sqrt{-3})=4}$，两边乘$1-\sqrt{-3}$就行：

$$
1-\sqrt{-3}=2(1-\sqrt{-3})u+4v.
$$

右边是 2 的倍数，左边不是，矛盾。所以没有这样的$d$。欧几里得整环都是主理想整环，后一句也就有了。
:::

读法：开头那个「差一点点」，不是办法不好。$R$里不论怎样定大小，带余除法都做不成。

这样的判断，方向不能弄反。一个理想就能推翻「是」。要证「是」，查多少个理想也不够，还是得去找一个$\delta$。

### 重说「最大」

在$\Z$里，6 和$-6$整除同一批数，也被同一批数整除。谈整除时，这两个数没有分别。

:term[高斯整数]{id="math.abstract-algebra.gaussian-integer"}里，乘$-1$、乘$\pm i$都看不出分别。所以非零的数，伙伴一来就是四个。

::anchor{id="def-associate"}
设$D$是:term[整环]{id="math.abstract-algebra.integral-domain"}，${a,b\in D}$。有${c\in D}$使${b=ac}$时，说$a$整除$b$，$a$是$b$的因数，记作${a\mid b}$。有:term[可逆元]{id="math.abstract-algebra.unit"}$u$使${b=ua}$时，说$a$与$b$:term[相伴]{id="math.abstract-algebra.associate"}（associate）。

读法：相伴的两个元素，只差一个可逆的因子。在$\Z$里是差正负号，在$F[x]$里是差一个非零常数。边界情况：$0$只和自己相伴。

::anchor{id="thm-associate"}
**定理**　设$D$是整环，${a,b\in D}$。下面三条等价：(1) $a$与$b$相伴；(2) $a$、$b$互相整除；(3) ${(a)=(b)}$。

:::proof
**证明**：${b=ua}$时，${a=u^{-1}b}$，所以由 (1) 得 (2)。

设 (2) 成立，${b=ua}$，${a=vb}$。${a=0}$时${b=0}$，两者相伴。${a\ne0}$时，${a=vua}$两边约去它，得${vu=1}$。所以$u$可逆，(1) 成立。

${a\mid b}$就是${b\in(a)}$，也就是${(b)\subseteq(a)}$。两个方向合起来，(2) 和 (3) 是一回事。
:::

读法：知道了:term[主理想]{id="math.abstract-algebra.principal-ideal"}，就知道它由谁生成，只差认不出是哪个伙伴。由此还得到一本小词典：一个元素整除另一个，就是前一个生成的:term[理想]{id="math.abstract-algebra.ideal"}包含后一个生成的。把元素换成它的因数，理想不会变小。

:term[最大公因数]{id="math.abstract-algebra.gcd"}的「最大」也要重说。高斯整数不分大小，所以改用整除来说。

::anchor{id="def-domain-gcd"}
设$D$是整环，${a,b\in D}$不全为$0$。若$d$同时整除$a$和$b$，并且$a$、$b$的每个公因数都整除$d$，就说$d$是$a$、$b$的一个最大公因数。

读法：最大公因数是管得住所有公因数的那个公因数。为什么说「一个」：两个这样的$d$互相整除，所以相伴。反过来，和$d$相伴的也都合格。高斯整数的最大公因数，一来就是四个。

拿$7+i$和 5 试一试。$7+i$除以 5 是$1.4+0.2i$，商取 1，剩下$2+i$。再拿 5 除以$2+i$，正好是$2-i$，除尽了，两步就停。

剩下的$2+i$就是一个最大公因数。它整除两边：${7+i=(2+i)(3-i)}$，${5=(2+i)(2-i)}$。反过来，两个数的公因数也整除它们的差，差正是$2+i$。

连同它的伙伴，四个最大公因数是$\pm(2+i)$、$\pm(-1+2i)$。

和整数原来的说法合得上：[贝祖定理](lesson:math.abstract-algebra.divisibility#thm-bezout)说，每个公因数都整除$\gcd(a,b)$。照新说法，$-\gcd(a,b)$也算。

::anchor{id="thm-pid-gcd"}
**定理**　设$D$是:term[主理想整环]{id="math.abstract-algebra.principal-ideal-domain"}，${a,b\in D}$不全为$0$。则理想$(a,b)$写得成$(d)$，凡是这样的$d$都是$a$、$b$的最大公因数，并且有${x,y\in D}$使${d=ax+by}$。

:::proof
**证明**：$D$是主理想整环，所以有这样的$d$。$a$、$b$都在里面，都是$d$的倍数。所以$d$是公因数。

$d$自己也在理想$(a,b)$里，所以写得成$ax+by$。设$c$是任意一个公因数。它整除$ax$和$by$，也就整除它们的和$d$。
:::

读法：把$a$、$b$一起看成 0，等于只把最大公因数看成 0。

条件「主理想整环」去掉就坏。在$\Z[x]$里，2 和$x$的公因数只有$\pm1$，1 是它们的最大公因数。可${2f+xg}$的常数项总是偶数，凑不出 1。别的整环里还有更怪的事，见第 6 题。

定理说了有，没说怎样求。有$\delta$的时候，照老办法求。

::anchor{id="thm-euclidean-algorithm-domain"}
**定理**　设$D$是:term[欧几里得整环]{id="math.abstract-algebra.euclidean-domain"}，${a,b\in D}$，${b\ne0}$。从$(a,b)$出发，只要第二个不是$0$，就做一次带余除法${a=qb+r}$，把$(a,b)$换成$(b,r)$。则有限步后停在某个$(h,0)$，$h$就是$a$、$b$的一个最大公因数。

:::proof
**证明**：第二个元素每换一次，或者变成$0$，或者$\delta$至少减 1。$\delta$是自然数，所以至多换${\delta(b)+1}$次就停。

由${r=a-qb}$，$r$在理想$(a,b)$里。由${a=qb+r}$，$a$在理想$(b,r)$里。所以这两个理想相等，换一次，理想不变。

一路换到底，理想$(a,b)$等于理想$(h,0)$，也就是$(h)$。欧几里得整环是主理想整环，由上一条定理，$h$是最大公因数。
:::

读法：:term[辗转相除法]{id="math.abstract-algebra.euclidean-algorithm"}（Euclidean algorithm）换来换去，理想始终是同一个，只是换两个元素来生成它。换到只剩一个，就求出来了。

边界情况：${b\mid a}$时余数可以取 0，一步就停在$(b,0)$，最大公因数是$b$。

### 理想不能一直变大

把 60 拆小：取因数 30，再取 15，再取 5，再取 1，到头了。每次取一个真正的因数，数越来越小，所以拆不了多久。

这里靠的是大小。:term[主理想整环]{id="math.abstract-algebra.principal-ideal-domain"}里未必有$\delta$可用，说不出谁小。没有大小，还能不能保证拆得完？

照刚才的小词典，换成因数，:term[理想]{id="math.abstract-algebra.ideal"}就越来越大：

$$
(60)\subseteq(30)\subseteq(15)\subseteq(5)\subseteq(1).
$$

所以不必问元素谁小，改问这一串理想会不会停。答案是一定会停。

::anchor{id="thm-pid-chain"}
**定理**　设$D$是主理想整环，${I_1\subseteq I_2\subseteq I_3\subseteq\cdots}$是$D$的一列理想。则有$n$，使${I_n=I_{n+1}=I_{n+2}=\cdots}$。

:::proof
**证明**：把它们全部并起来，记作$I$。先看$I$是不是理想。它含有$0$。

取$I$里两个元素，它们各在某个$I_j$、$I_k$里。两个理想一个包含另一个，所以两个元素都在较大的那个里，差也在。乘上$D$的元素，仍在原来那个$I_j$里。所以$I$是理想。

$D$是主理想整环，所以${I=(c)}$。$c$在并集里，也就在某一个$I_n$里。于是${(c)\subseteq I_n\subseteq I=(c)}$，${I_n=I}$。它后面的都夹在$I_n$和$I$之间，也都等于$I$。
:::

读法：一串理想要是一直变大，它们的并就要由一个元素生成。可这个元素早就在其中某一个里了，后面的再也大不了。

换回因数来说。在主理想整环里从一个元素出发，每次换成它的一个因数，新旧两个不许:term[相伴]{id="math.abstract-algebra.associate"}。不相伴，两个理想就不相等，所以每换一次，理想都真的变大一回。

这样换不了无穷多次。把一个元素拆到底，靠的就是这一条，见[唯一分解整环](lesson:math.abstract-algebra.unique-factorization)。

不是主理想整环时，就可能一直变大。

看$\Q[x]$里常数项是整数的多项式，它们组成一个:term[整环]{id="math.abstract-algebra.integral-domain"}。在这里，$x$是 2 乘$\frac x2$。$\frac x2$又是 2 乘$\frac x4$，可以一直这样拆下去。$\frac12$不在里面，所以

$$
(x)\subset\Bigl(\frac x2\Bigr)\subset\Bigl(\frac x4\Bigr)\subset\cdots
$$

一个比一个大，永远不停。这个整环不是主理想整环。

### 反过来行不行

:term[欧几里得整环]{id="math.abstract-algebra.euclidean-domain"}都是:term[主理想整环]{id="math.abstract-algebra.principal-ideal-domain"}。反过来呢？会不会有的:term[整环]{id="math.abstract-algebra.integral-domain"}，:term[理想]{id="math.abstract-algebra.ideal"}个个由一个元素生成，却没有哪种大小做得成带余除法？

真有。例子是

$$
\Bigl\{a+b\,\frac{1+\sqrt{-19}}2:a,b\in\Z\Bigr\}.
$$

1894 年，戴德金（Richard Dedekind）已经指出，带余除法至少照最简单的样子，在这里做不成。拿模的平方当:term[范数]{id="math.abstract-algebra.gaussian-norm"}，不管用。

别的尺子行不行？后来哈塞（Helmut Hasse）问过。1949 年，莫茨金（Theodore Motzkin）证明，没有一把行。他怎样一次管住所有的尺子，见第 8 题。

所以三层套着：会做带余除法的，每个理想由一个元素生成的，一般的整环。每往外一层，都确实多出了新东西。

## 几何图像

![左右两幅格点图，画框一样大，格点横向的间距也一样。左边是高斯整数，格子是边长为 1 的正方形；右边是 a 加 b 根号负 3，格子宽 1、高根号 3。每个格点都画了半径为 1 的圆，圆里涂了浅色。左边的浅色盖满整个画框，中央一格的正中间有一个强调色的小圆点，连到四个角，图下写着：正中间到四角约 0.71，圆盖得满。右边每个格子的正中间都有一个强调色的小圆圈，恰好落在四个圆的边上，中央一个连到四个角，图下写着：正中间到四角恰好是 1，正中间的点没有盖住](covering.svg)

每个格点画一个半径为 1 的圆，圆边不算在里面。真正的商落在哪个圆里，就取那个圆心当商，余数的:term[范数]{id="math.abstract-algebra.gaussian-norm"}就比除数小。

左边是:term[高斯整数]{id="math.abstract-algebra.gaussian-integer"}，圆把平面盖得严严实实，还重叠了许多。重叠的地方，商不止一种取法。

右边是$a+b\sqrt{-3}$。每个格子的正中间都漏了一个点，四个圆在那里碰头，谁也没有把它包进去。漏掉的只是一个个孤零零的点，带余除法却因此做不成了。

## 例题

### 例 1　两种写法，一次拆开

费马以为${2^{32}+1}$是素数。1732 年，欧拉找到了它的因数。[陪集与拉格朗日定理](lesson:math.abstract-algebra.cosets-lagrange)第 8 题讲过，怎样少试几个素数。

这里一个素数也不试。这个数有两种办法写成平方和：

$$
4294967297=65536^2+1^2=62264^2+20449^2.
$$

(1) 只用这个式子，把它拆成两个大于 1 的因数。

(2) 换一个数，也有两种不同的写法。这样做一定拆得开吗？

**为什么想到这么做**：平方和就是:term[范数]{id="math.abstract-algebra.gaussian-norm"}。两种写法给出两个:term[高斯整数]{id="math.abstract-algebra.gaussian-integer"}，范数都是这个数。它们的公因数，范数一定整除这个数。公因数不用猜，可以辗转相除求出来。

**推导**：(1) 记${z=65536+i}$，${w=62264+20449i}$。每一步都取离真正的商最近的格点，一样近时任取一个：

$$
\begin{aligned}
65536+i&=1\cdot w+(3272-20448i),\\
62264+20449i&=3i\,(3272-20448i)+(920+10633i),\\
3272-20448i&=-2(920+10633i)+(5112+818i),\\
920+10633i&=(1+2i)(5112+818i)+(-2556-409i),\\
5112+818i&=-2(-2556-409i).
\end{aligned}
$$

所以${d=-2556-409i}$是一个:term[最大公因数]{id="math.abstract-algebra.gcd"}。它的范数是

$$
2556^2+409^2=6533136+167281=6700417.
$$

${4294967297\div6700417=641}$，正好除尽。这就是欧拉找到的 641。

(2) 一定。两种写法给出$z$和$w$，范数都是$n$。取它们的一个最大公因数$d$，$N(d)$整除$n$。只要说明它既不是 1，也不是$n$。

假如${N(d)=n}$。写${z=dk}$，则${N(k)=1}$，$k$可逆。所以$d$和$z$:term[相伴]{id="math.abstract-algebra.associate"}，同理也和$w$相伴。

于是$z$、$w$相伴，只差一个可逆的因子。两种写法就是同一种，顶多换了次序和正负号，矛盾。

假如${N(d)=1}$，$d$可逆，1 也是最大公因数。所以有高斯整数$x$、$y$，使${1=zx+wy}$。两边乘$\bar z$，并用${z\bar z=n=w\bar w}$：

$$
\bar z=nx+w\bar zy=w(\bar wx+\bar zy).
$$

所以$w$整除$\bar z$。它们的范数相同，由刚才的道理，也相伴。两种写法又成了同一种，矛盾。

**这意味着什么**：一个数能用两种办法写成平方和，就等于把因数交了出来。五步相除，用不着试 641 以前的任何一个素数。(2) 里最要紧的一步，是最大公因数写得成$zx+wy$，它靠的是每个:term[理想]{id="math.abstract-algebra.ideal"}都由一个元素生成。

### 例 2　两条规律背后的一条

整数数列在线百科（OEIS）收集了几十万列数。同一列数下面，常常列着好几条递推式，是不同的人各自找到的。

设有一列有理数$s_0,s_1,s_2,\dots$。只知道它对每个${n\ge0}$满足下面两条：

$$
\begin{aligned}
\text{甲：}\quad s_{n+3}&=2s_{n+2}+s_{n+1}-2s_n,\\
\text{乙：}\quad s_{n+4}&=s_{n+3}+s_{n+2}+s_{n+1}+2s_n.
\end{aligned}
$$

(1) 数列是什么并不知道。找一条更短的规律，它一定满足。

(2) 丙说，它还满足${s_{n+3}=3s_{n+1}+2s_n}$。不看数列，能断定丙说得对吗？

(3) 一列数满足的规律有无穷多条。有没有一条，能管住其余所有的？

**为什么想到这么做**：几条规律可以相加，可以乘常数，也可以把$n$换成$n+1$。加、乘常数、往后挪一位，合起来很像:term[理想]{id="math.abstract-algebra.ideal"}。那就把一条规律写成一个多项式，让「往后挪一位」变成乘$x$。

**推导**：把规律移项，写成

$$
c_0s_n+c_1s_{n+1}+\dots+c_ks_{n+k}=0\quad(\text{对每个 }n\ge0),
$$

让它对应多项式${c_0+c_1x+\dots+c_kx^k}$，系数是有理数。数列满足的全部规律，对应的多项式组成集合$I$，$0$也在里面。

两条规律相减还是规律。乘$x$就是把$n$换成$n+1$，规律照样成立。再乘常数、相加，就得到乘任何多项式。所以$I$是$\Q[x]$的理想。

(1) 甲、乙对应

$$
f=x^3-2x^2-x+2,\qquad g=x^4-x^3-x^2-x-2.
$$

做带余除法：

$$
g=(x+1)f+2(x^2-x-2),\qquad f=(x-1)(x^2-x-2).
$$

余式在$I$里，除以 2 也在。所以数列满足${x^2-x-2}$对应的规律，

$$
s_{n+2}=s_{n+1}+2s_n.
$$

(2) 能。丙的规律对应${x^3-3x-2}$，它等于${(x+1)(x^2-x-2)}$。理想里元素的倍数还在理想里，所以丙说得对。

(3) 有。$\Q[x]$是:term[主理想整环]{id="math.abstract-algebra.principal-ideal-domain"}，所以${I=(h)}$，别的规律都是$h$的倍数。

$h$整除${x^2-x-2=(x-2)(x+1)}$，到底是哪一个因式，要看数列。

以 1、1、3、5、11、21 开头的那一列，不全是 0，所以$h$不是常数。下一项不总是前一项的 2 倍，也不总是前一项的相反数。所以$h$不会是一次的，就是$x^2-x-2$。而 1、2、4、8、……这一列，$h$是$x-2$。

**这意味着什么**：两条长规律，做一次除法就露出背后的短规律。能这样做，是因为系数取自:term[域]{id="math.abstract-algebra.field"}，$\Q[x]$里每个理想背后都有一个多项式。

## 常见误区

- 「:term[欧几里得整环]{id="math.abstract-algebra.euclidean-domain"}里，商和余数只有一对。」不对：定义只要求有。讲解里$9+5i$除以$2+3i$，两个商都行。多项式的商和余式只有一对，那是多项式自己的好处。
- 「:term[范数]{id="math.abstract-algebra.gaussian-norm"}能整除，数就能整除。」不对：${N(2+i)=N(2-i)=5}$，范数互相整除。可${\frac{2+i}{2-i}=\frac{3+4i}5}$，不是:term[高斯整数]{id="math.abstract-algebra.gaussian-integer"}。反过来才对，数能整除，范数就能整除。
- 「用范数做不成带余除法，就不是欧几里得整环。」不对：定义说的是有某个$\delta$。范数失灵，只说明这一把尺子不行。要断定都不行，得另找理由，比如找一个:term[理想]{id="math.abstract-algebra.ideal"}，它不是:term[主理想]{id="math.abstract-algebra.principal-ideal"}。
