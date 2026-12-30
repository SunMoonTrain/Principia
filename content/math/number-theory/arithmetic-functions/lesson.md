---
id: math.number-theory.arithmetic-functions
title: |
  算术函数与莫比乌斯反演
goal: |
  会用素因数分解计算因数个数、因数之和与欧拉函数，会做狄利克雷卷积，并用莫比乌斯反演从因数和反求原来的函数。
prerequisites: [math.abstract-algebra.modular-arithmetic]
minutes: 98
summary: |
  积性函数由素数幂处的值定；$g=f*\mathbf1$当且仅当$f=g*\mu$。
status: reviewed
---

## 这一节要回答的问题

6 的因数除了自己是 1、2、3，加起来又是 6。28 也这样。公元 100 年前后，尼科马库斯（Nicomachus）列出了 4 个这样的数：6、28、496、8128。

到 2026 年 12 月，一共找到 52 个，全是偶数。它们的样子还都一样：2 的一个幂，乘上一个素数。凭什么敢说，偶的不会再有别的样子？

## 讲解

这一节里，$n$、$m$、$d$都是正整数，因数只算正的。字母$p$总是素数。求和号$\displaystyle\sum_{d\mid n}$的意思是，$d$取遍$n$的全部正因数。

### 因数排成格子

${28=2^2\times7}$。它的因数有 6 个，正好排成两行三列：

| | $2^0$ | $2^1$ | $2^2$ |
| --- | --- | --- | --- |
| $7^0$ | 1 | 2 | 4 |
| $7^1$ | 7 | 14 | 28 |

2 取 0、1、2 个，7 取 0、1 个，每种取法给出一个因数。会不会还有别的因数，漏在表外？

设$d$是 28 的因数，${28=de}$。把$d$和$e$的素因数分解接在一起，就是 28 的分解。大于 1 的整数[都能写成素数的乘积](lesson:math.logic-sets.induction#thm-prime-product)，不计次序只有一种写法。所以$d$里只能有 2 和 7，个数也不能超出。

「只有一种写法」，是[整除与最大公因数](lesson:math.abstract-algebra.divisibility)第 5 题（1）证的。整个这一节都站在它上面。

::anchor{id="def-valuation"}
设$p$是素数，$n$是正整数。$n$的素因数分解里$p$出现的次数，叫作$n$含$p$的次数（$p$-adic valuation），记作$v_p(n)$。$p$不整除$n$时，${v_p(n)=0}$。

读法：$n$能被$p$连着除尽几回。例如${v_2(28)=2}$，${v_7(28)=1}$，${v_3(28)=0}$。

为什么这样定义：分解只有一种，这个次数才说得清。把每个素数的次数都报出来，$n$也就定了。边界情况：1 不含任何素数，${v_p(1)=0}$。

::anchor{id="thm-valuation-divides"}
**定理**　设$m$、$n$、$d$是正整数。(1) 对每个素数$p$，${v_p(mn)=v_p(m)+v_p(n)}$。(2) ${d\mid n}$，当且仅当对每个素数$p$都有${v_p(d)\le v_p(n)}$。

:::proof
**证明**：(1) 把$m$和$n$的分解接在一起，就是$mn$的一个分解。分解只有一种，所以次数相加。

(2) 设${n=de}$。由 (1)，${v_p(n)=v_p(d)+v_p(e)\ge v_p(d)}$。

反过来，设每个$p$都有${v_p(d)\le v_p(n)}$。取$e$为全体$p^{v_p(n)-v_p(d)}$之积，只有有限个因子不是 1。由 (1)，$de$和$n$含每个素数的次数都相同，所以${de=n}$。
:::

读法：整除是一个素数一个素数分开管的，互不干涉。

两个数互素（coprime），就是最大公因数是 1，也就是没有公共的素因数。这时因数也能干净地拆成两半。

::anchor{id="thm-coprime-divisors"}
**定理**　设$m$、$n$互素。则$mn$的每个因数$d$都能写成${d=ab}$，其中${a\mid m}$，${b\mid n}$，而且写法只有一种。反过来，这样的$ab$都是$mn$的因数。

:::proof
**证明**：$d$的素因数，要么整除$m$，要么整除$n$，不会两样都占。把整除$m$的那些连同次数归进$a$，其余的归进$b$。

素数$p$整除$m$时，${v_p(n)=0}$。所以${v_p(a)=v_p(d)\le v_p(mn)=v_p(m)}$。$p$不整除$m$时，${v_p(a)=0}$。由[整除的判断法](lesson:math.number-theory.arithmetic-functions#thm-valuation-divides)，${a\mid m}$，同理${b\mid n}$。

$a$里的素因数都是$m$的，$b$里的都来自另一边。所以$d$里的每个素数该归谁，没有第二种归法。反过来，${m=aa'}$、${n=bb'}$时，${mn=(ab)(a'b')}$。
:::

互素不能省。${m=n=2}$时，4 的因数 2 有两种写法：${1\times2}$和${2\times1}$。

### 阶乘里有几个 2

开头的问题先放一放，数一数$n!$里某个素数有几个。第 3 题和第 5 题都靠它，讲解末尾把素数和$n!$连在一起，算的也是这笔账。

${100!=1\times2\times\cdots\times100}$是一个 158 位的数。把它反复除以 2，能除尽几回？

不用乘出来。1 到 100 里，2 的倍数有 50 个，各出一个 2。其中 4 的倍数有 25 个，还能再出一个。

8 的倍数有 12 个，又多出一个。这样数下去：

$$
50+25+12+6+3+1=97.
$$

所以$100!$是$2^{97}$乘一个奇数。换成别的素数，数法一样。记$\lfloor x\rfloor$为不超过$x$的最大整数。1 到$n$里，$p^i$的倍数恰有$\left\lfloor\frac n{p^i}\right\rfloor$个。

::anchor{id="thm-legendre-formula"}
**定理（:term[勒让德公式]{id="math.number-theory.legendre-formula"}，Legendre's formula）**　设$p$是素数，$n$是正整数。则${v_p(n!)=\left\lfloor\frac n{p}\right\rfloor+\left\lfloor\frac n{p^2}\right\rfloor+\left\lfloor\frac n{p^3}\right\rfloor+\cdots}$。

右边写着无穷多项，其实${p^i>n}$以后全是 0。

:::proof
**证明**：由[次数相加](lesson:math.number-theory.arithmetic-functions#thm-valuation-divides)，$v_p(n!)$是${v_p(1),v_p(2),\dots,v_p(n)}$之和。

$v_p(k)$就是${p,p^2,p^3,\dots}$里整除$k$的有几个。所以这个和，数的是满足${p^i\mid k}$的数对$(k,i)$。这里$k$从 1 到$n$，$i$从 1 起。

换一个次序数。先定$i$，合格的$k$都是$p^i$的倍数。1 到$n$里，这样的数有$\left\lfloor\frac n{p^i}\right\rfloor$个。对$i$加起来，就是右边。
:::

读法：每个倍数先出一个$p$，$p^2$的倍数再补一个，$p^3$的倍数再补一个。

$p$是素数这一条不能省。拿 4 去套，${25+6+1=32}$。可是$100!$含 97 个 2，能除尽 48 回 4。偶数两个两个地也凑得出 4，公式漏了它们。

### 数因数，加因数

回到 28 的格子。因数有${3\times2=6}$个。全部加起来呢？第一行是${1+2+4}$，第二行是它的 7 倍，所以

$$
1+2+4+7+14+28=(1+2+4)(1+7)=56.
$$

个数和总和，都成了「2 那边」乘「7 那边」。

::anchor{id="def-arithmetic-function"}
定义在正整数上、取值是复数的函数，叫作:term[算术函数]{id="math.number-theory.arithmetic-function"}（arithmetic function），也叫数论函数。

为什么起名：它的定义域只有正整数，画不出连续的曲线，也没有导数。要看的是它和整除的关系。

::anchor{id="def-divisor-functions"}
$n$的因数的个数记作$\tau(n)$，叫作因数个数函数（number-of-divisors function）。$n$的全部因数之和记作$\sigma(n)$，叫作因数和函数（sum-of-divisors function）。

读法：$\tau$一个因数算 1，$\sigma$一个因数算它自己。1 和$n$本身都算在内，所以${\tau(28)=6}$，${\sigma(28)=56}$。边界情况：${\tau(1)=\sigma(1)=1}$。

::anchor{id="def-multiplicative-function"}
设$f$是算术函数，${f(1)=1}$，并且只要$m$、$n$互素，就有${f(mn)=f(m)f(n)}$。这样的$f$叫作:term[积性函数]{id="math.number-theory.multiplicative-function"}（multiplicative function）。

为什么这样定义：把$n$写成不同素数的幂之积${n=p_1^{a_1}\cdots p_r^{a_r}}$，各个幂两两互素。一个个拆下来，

$$
f(n)=f(p_1^{a_1})f(p_2^{a_2})\cdots f(p_r^{a_r}).
$$

读法：积性函数只要知道它在素数的幂处的值，处处的值就都有了。

反例：${f(n)=\ln n}$不是。${\ln6=\ln2+\ln3}$，它把乘变成加。条件${f(1)=1}$排除了恒等于 0 的函数。

::anchor{id="thm-divisor-functions"}
**定理**　$\tau$和$\sigma$都是积性函数。设$p_1,\dots,p_r$是不同的素数，各个$a_i$是正整数，${n=p_1^{a_1}\cdots p_r^{a_r}}$。则${\tau(n)=(a_1+1)\cdots(a_r+1)}$，${\sigma(n)=\frac{p_1^{a_1+1}-1}{p_1-1}\cdots\frac{p_r^{a_r+1}-1}{p_r-1}}$。

:::proof
**证明**：设$m$、$n$互素。由[因数拆成两半](lesson:math.number-theory.arithmetic-functions#thm-coprime-divisors)，$mn$的因数恰好是全体$ab$，一对$(a,b)$对应一个。数对的个数是$\tau(m)\tau(n)$，所以${\tau(mn)=\tau(m)\tau(n)}$。再把它们加起来：

$$
\sigma(mn)=\sum_{a\mid m}\sum_{b\mid n}ab=\Bigl(\sum_{a\mid m}a\Bigr)\Bigl(\sum_{b\mid n}b\Bigr)=\sigma(m)\sigma(n).
$$

又${\tau(1)=\sigma(1)=1}$，所以两个都是积性的。素数幂$p^a$的因数是${1,p,\dots,p^a}$，一共${a+1}$个。它们的和是${\frac{p^{a+1}-1}{p-1}}$，这是等比数列求和。各个素数幂处的值乘起来，就是两条公式。
:::

读法：先分解，再每个素数各算各的，最后乘起来。例如${100=2^2\times5^2}$：

$$
\tau(100)=3\times3=9,\qquad\sigma(100)=7\times31=217.
$$

100 的因数一个也没有列，个数和总和都有了。

### 偶的完全数只有一种样子

::anchor{id="def-perfect-number"}
正整数$n$的因数里去掉$n$自己，其余的加起来恰好等于$n$，就说$n$是:term[完全数]{id="math.number-theory.perfect-number"}（perfect number）。也就是${\sigma(n)=2n}$。

为什么写成${\sigma(n)=2n}$：把$n$自己也加进来，左边就是:term[积性函数]{id="math.number-theory.multiplicative-function"}，能拆开算。边界情况：1 不是完全数，去掉自己以后什么也不剩，和是 0。

两个数也可以这样互相凑。

::anchor{id="def-amicable-numbers"}
设$m$、$n$是不同的正整数。$m$除自己以外的因数之和是$n$，$n$除自己以外的因数之和是$m$，就说它们是一对亲和数（amicable numbers）。也就是${\sigma(m)=\sigma(n)=m+n}$。

最小的一对是 220 和 284，古希腊人就知道。例 1 讲怎样成对地造。

再看完全数。${6=2\times3}$，${28=4\times7}$，${496=16\times31}$。后一个因数总比前一个的两倍少 1，而且是素数。公元前 300 年前后，欧几里得（Euclid）在《几何原本》第九卷里证明，这样的数一定是完全数。

反过来，偶的完全数是不是都这样？两千年以后，欧拉（Leonhard Euler）给出了证明。

::anchor{id="thm-euclid-euler"}
**定理（欧几里得-欧拉）**　设$n$是偶数。则$n$是完全数，当且仅当有整数${k\ge2}$，使${2^k-1}$是素数，并且${n=2^{k-1}(2^k-1)}$。

:::proof
**证明**：先设${q=2^k-1}$是素数，${n=2^{k-1}q}$。$q$是奇数，和$2^{k-1}$互素。由[$\sigma$的公式](lesson:math.number-theory.arithmetic-functions#thm-divisor-functions)，${\sigma(2^{k-1})=2^k-1=q}$，${\sigma(q)=q+1=2^k}$。所以

$$
\sigma(n)=q\cdot2^k=2n.
$$

反过来，设$n$是偶的完全数。把 2 全部提出来，写成${n=2^{k-1}m}$，$m$是奇数。$n$是偶数，所以${k\ge2}$。

记${M=2^k-1}$，则${M\ge3}$。$\sigma$是积性的，${\sigma(n)=2n}$就成了

$$
M\sigma(m)=2^km.
$$

$M$是奇数，和$2^k$互素。由[欧几里得引理](lesson:math.abstract-algebra.divisibility#thm-euclid-lemma)，${M\mid m}$。写${m=Mc}$，代回去约掉$M$，得

$$
\sigma(m)=2^kc=(M+1)c=m+c.
$$

$m$和$c$都是$m$的因数。${M\ge3}$，所以${c<m}$，它们是不同的两个。$m$的全部因数之和正好是这两个的和，所以$m$只有这两个因数。

1 总是因数，只能${c=1}$。$m$就是素数，等于$M$。
:::

读法：找偶的完全数，就是找形如${2^k-1}$的素数。找到一个这样的素数，就有一个完全数，一个不多，一个不少。

这时$k$自己也得是素数，见[整除与最大公因数](lesson:math.abstract-algebra.divisibility)第 6 题（2）。那里还算过，$k$是素数仍然不够：${2^{11}-1=23\times89}$。

开头的问题就有了答案。偶的完全数样样都是$2^{k-1}$乘一个素数，因为$\sigma(m)$里已经挤不下第三个因数。

「偶」用在${k\ge2}$这一步。$n$是奇数时，$k$和$M$都是 1。式子变成${\sigma(m)=2m}$，什么也没有推出来。奇的完全数有没有，见第 7 题。

### 把因数分账写成一种乘法

开头的问题答完了，换一个新的。用 A、C、G、T 四个字母拼长 6 的词，一共${4^6=4096}$个。ACACAC 这种由短的一段重复而成的不要，还剩几个？

总数好算，难在把不要的剔干净。每个词都由最短的一段重复而成，ACACAC 的是 AC，ACACGT 的就是它自己。这一段的长度是 6 的因数。

所以 4096 是一笔总账，长度 1、2、3、6 各出一笔。怎样退出长度 6 的那一笔？例 2 回来答。

$\tau$和$\sigma$也是这样的总账，对全体因数加起来。先把这种加法当成一种运算，看一个具体的。12 块方糖码成实心的长方体，长、宽、高依次报数，有几种报法？也就是${12=abc}$有几种写法，次序不同算不同。

先定长$a$，它是 12 的因数。剩下${bc=\frac{12}a}$，有$\tau\left(\frac{12}a\right)$种。所以一共

$$
\tau(12)+\tau(6)+\tau(4)+\tau(3)+\tau(2)+\tau(1)=6+4+3+2+2+1=18.
$$

12 分成$d$和$\frac{12}d$两份，一份交给一个函数，再加起来。一般地写：

::anchor{id="def-dirichlet-convolution"}
设$f$、$g$是:term[算术函数]{id="math.number-theory.arithmetic-function"}。它们的:term[狄利克雷卷积]{id="math.number-theory.dirichlet-convolution"}（Dirichlet convolution）$f*g$也是算术函数，在$n$处的值是${(f*g)(n)=\sum_{d\mid n}f(d)\,g\left(\frac nd\right)}$。

为什么这样定义：把$n$拆成两个因数之积${n=ab}$，每种拆法算一项$f(a)g(b)$。例如

$$
(f*g)(6)=f(1)g(6)+f(2)g(3)+f(3)g(2)+f(6)g(1).
$$

边界情况：${(f*g)(1)=f(1)g(1)}$。它不是把两个函数在同一处的值相乘。

::anchor{id="def-basic-arithmetic-functions"}
三个常用的算术函数：$\mathbf1$处处取 1；$\operatorname{id}$满足${\operatorname{id}(n)=n}$；$\varepsilon$在 1 处取 1，在别处取 0。它们都是:term[积性函数]{id="math.number-theory.multiplicative-function"}。

读法：$\mathbf1$给每个因数记一票，$\operatorname{id}$按大小记，$\varepsilon$只认 1。用卷积写，${\tau=\mathbf1*\mathbf1}$，${\sigma=\operatorname{id}*\mathbf1}$。方糖那道题是${\mathbf1*\mathbf1*\mathbf1}$。

一般地，和$\mathbf1$卷一次，就是对全体因数加起来：${(f*\mathbf1)(n)=\sum_{d\mid n}f(d)}$。退账，就是把这个$\mathbf1$撤掉。要在式子里搬动它，先得知道卷积能不能换次序、挪括号。

::anchor{id="thm-convolution-laws"}
**定理**　设$f$、$g$、$h$是算术函数。则${f*g=g*f}$，${(f*g)*h=f*(g*h)}$，${f*\varepsilon=f}$。

:::proof
**证明**：$(f*g)(n)$是一批$f(a)g(b)$之和，两个数的乘积是$n$，所有这样的数对都算上。两个数对调，还是这些数对，所以交换律成立。

第二条看在$n$处的值。取遍乘积是$n$的三元组$(a,b,c)$，把$f(a)g(b)h(c)$加起来，两边都是这个和。左边先并前两个数，右边先并后两个数，加的是同一批。

第三条看和式${\sum_{d\mid n}f(d)\varepsilon\left(\frac nd\right)}$。只有${d=n}$这一项的$\varepsilon$不是 0，这一项就是$f(n)$。
:::

读法：卷积可以像数的乘法那样换次序、挪括号，$\varepsilon$起的是 1 的作用。

还有一条，等一会儿算欧拉函数时要用。

::anchor{id="thm-convolution-multiplicative"}
**定理**　设$f$、$g$都是积性函数。则$f*g$也是积性函数。

:::proof
**证明**：${(f*g)(1)=f(1)g(1)=1}$。设$m$、$n$互素。由[因数拆成两半](lesson:math.number-theory.arithmetic-functions#thm-coprime-divisors)，$mn$的每个因数恰有一种办法写成$ab$。这里${a\mid m}$，${b\mid n}$。

$m$的因数和$n$的因数总是互素。所以${f(ab)=f(a)f(b)}$，${g\left(\frac{mn}{ab}\right)=g\left(\frac ma\right)g\left(\frac nb\right)}$。于是

$$
(f*g)(mn)=\sum_{a\mid m}\sum_{b\mid n}f(a)f(b)\,g\Bigl(\frac ma\Bigr)g\Bigl(\frac nb\Bigr)=(f*g)(m)\cdot(f*g)(n).
$$
:::

读法：积性的函数怎样卷，出来的还是积性的，只要算素数幂处的值。$\mathbf1$和$\operatorname{id}$是积性的，所以${\sigma=\operatorname{id}*\mathbf1}$也是。

### 能不能退回去

知道$f$，对因数求和得到$g$。倒过来，只告诉你$g$的全部值，$f$还找得回来吗？

从小的做起。${g(1)=f(1)}$，${g(2)=f(1)+f(2)}$，所以${f(2)=g(2)-g(1)}$。同样，${f(3)=g(3)-g(1)}$。4 的因数是 1、2、4，${f(4)=g(4)-f(1)-f(2)=g(4)-g(2)}$。

轮到 6，${f(6)=g(6)-f(1)-f(2)-f(3)}$。把上面的代进去：

$$
f(6)=g(6)-g(1)-\bigl(g(2)-g(1)\bigr)-\bigl(g(3)-g(1)\bigr)=g(6)-g(3)-g(2)+g(1).
$$

$g(1)$减了一回，又补回两回，末了反倒是加的。$f(4)$里却根本没有它。找得回来，但是花样很怪，系数从哪里来？

${g=f*\mathbf1}$。要撤掉$\mathbf1$，就要找一个函数$\mu$，使${\mathbf1*\mu=\varepsilon}$。也就是：$\mu$对$n$的全体因数加起来，${n=1}$时是 1，别的时候都是 0。

这个条件把$\mu$一个一个逼出来。${\mu(1)=1}$。$p$的因数是 1 和$p$，所以${\mu(p)=-1}$。$p^2$又多一个因数，${1-1+\mu(p^2)=0}$，所以${\mu(p^2)=0}$。

两个不同的素数$p$、$q$之积，有四个因数。${1-1-1+\mu(pq)=0}$，所以${\mu(pq)=1}$。

再试一个混着的，$p^2q$。除了自己，它的因数是${1,p,p^2,q,pq}$。它们的$\mu$加起来，${1-1+0-1+1}$已经是 0，所以${\mu(p^2q)=0}$。看来素因数一有重复，就归零。

::anchor{id="def-mobius"}
:term[莫比乌斯函数]{id="math.number-theory.mobius-function"}（Möbius function）$\mu$是这样的:term[算术函数]{id="math.number-theory.arithmetic-function"}：${\mu(1)=1}$；$n$是$k$个不同素数之积时，${\mu(n)=(-1)^k}$；$n$能被某个素数的平方整除时，${\mu(n)=0}$。

读法：有重复的素因数就作废。没有重复的，奇数个素因数记$-1$，偶数个记$+1$。

| $n$ | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| $\mu(n)$ | 1 | $-1$ | $-1$ | 0 | $-1$ | 1 | $-1$ | 0 | 0 | 1 | $-1$ | 0 |

它是积性的。$m$、$n$互素时，两边的素因数不重样，个数相加，正负号就相乘。有一边含素数的平方时，两边都是 0。1832 年，莫比乌斯（August Ferdinand Möbius）系统地研究了它。

::anchor{id="thm-mobius-sum"}
**定理**　对每个正整数$n$，${\sum_{d\mid n}\mu(d)=\varepsilon(n)}$。也就是说，${n=1}$时和是 1，${n\ge2}$时和是 0。

:::proof
**证明**：${n=1}$时，和只有${\mu(1)=1}$一项。设${n\ge2}$，取$n$的一个素因数$p$。含素数平方的$d$对和没有贡献，只看其余的。

其余的里面，不含$p$的和含$p$的一一配对。不含$p$的$d$，配的是$pd$。${v_p(n)\ge1}$，所以$pd$也是$n$的因数。$pd$比$d$恰好多一个素因数，所以${\mu(pd)=-\mu(d)}$。

每一对加起来是 0，总和就是 0。
:::

读法：随便挑一个素因数，因数就分成两半，一正一负正好抵消。只有 1 没有素因数可挑，所以剩了下来。

### 莫比乌斯反演

::anchor{id="thm-mobius-inversion"}
**定理（:term[莫比乌斯反演]{id="math.number-theory.mobius-inversion"}，Möbius inversion）**　设$f$、$g$是:term[算术函数]{id="math.number-theory.arithmetic-function"}。则「对每个正整数$n$，${g(n)=\sum_{d\mid n}f(d)}$」当且仅当「对每个正整数$n$，${f(n)=\sum_{d\mid n}\mu(d)\,g\left(\frac nd\right)}$」。

:::proof
**证明**：前一句就是${g=f*\mathbf1}$，后一句就是${f=\mu*g}$。由[$\mu$对因数求和](lesson:math.number-theory.arithmetic-functions#thm-mobius-sum)，${\mu*\mathbf1=\varepsilon}$。下面只用[卷积的三条规律](lesson:math.number-theory.arithmetic-functions#thm-convolution-laws)。

设${g=f*\mathbf1}$，则${\mu*g=f*(\mathbf1*\mu)=f*\varepsilon=f}$。

设${f=\mu*g}$，则${f*\mathbf1=g*(\mu*\mathbf1)=g*\varepsilon=g}$。
:::

读法：$g$记的是总账，$n$的每个因数出一笔。用$\mu$加加减减，就退回单独的那一笔。这样的$f$也只有一个。

一个值不够用。只知道$g(6)$，退不出$f(6)$。求$f(n)$，要用到$g$在$n$的因数处的值，但也只用这些。

拿 12 试一次。12 的因数里，$\mu$不是 0 的只有 1、2、3、6，所以

$$
f(12)=g(12)-g(6)-g(4)+g(2).
$$

取${g=\sigma}$，应该退回${f=\operatorname{id}}$。${28-12-7+3=12}$，对。

1857 年，戴德金（Richard Dedekind）和刘维尔（Joseph Liouville）各自写出了这个公式。[有限域](lesson:math.abstract-algebra.finite-fields)第 5 题正是它的一例。那里证过

$$
p^n=\sum_{d\mid n}d\,N_d,
$$

$N_d$是$\Z_p$上$d$次的首一:term[不可约多项式]{id="math.abstract-algebra.irreducible-polynomial"}（monic irreducible polynomial）的个数。左边是$g(n)$，$dN_d$是$f(d)$。那里要从$N_1$起一个个往上算，现在一步写出来：

$$
nN_n=\sum_{d\mid n}\mu(d)\,p^{n/d}.
$$

### 欧拉函数也退得出来

[欧拉函数](lesson:math.abstract-algebra.modular-arithmetic#def-euler-phi)（Euler's totient function）$\varphi(n)$，是 1 到$n$里和$n$互素的数的个数。它没有现成的公式。可是它对因数求和，好算得很。

把${\frac1{12},\frac2{12},\dots,\frac{12}{12}}$全部约到最简，按分母归类：

| 分母 | 12 | 6 | 4 | 3 | 2 | 1 |
| --- | --- | --- | --- | --- | --- | --- |
| 分子 | 1、5、7、11 | 1、5 | 1、3 | 1、2 | 1 | 1 |
| 个数 | 4 | 2 | 2 | 2 | 1 | 1 |

分母是$d$的，分子恰好是和$d$互素的那些，有$\varphi(d)$个。加起来是 12，因为一共就是 12 个分数。

::anchor{id="thm-phi-sum"}
**定理**　对每个正整数$n$，${\sum_{d\mid n}\varphi(d)=n}$。

:::proof
**证明**：看$n$个分数${\frac1n,\frac2n,\dots,\frac nn}$，它们各不相同。每个约成最简分数$\frac ad$。这时${d\mid n}$，${1\le a\le d}$，分子、分母互素。

反过来，取这样的一个最简分数，${\frac ad=\frac{a\cdot n/d}n}$就是原来的一个分数。最简分数的写法只有一种，所以分母是$d$的恰有$\varphi(d)$个。对$d$加起来是$n$。
:::

高斯（Carl Friedrich Gauss）1801 年的《算术研究》里就有这条式子。以后学了:term[循环群]{id="math.abstract-algebra.cyclic-group"}（cyclic group），会从数它的元素再走到这里一次，见[循环群的子群](lesson:math.abstract-algebra.cyclic-groups)第 5 题。

这条式子写成卷积是${\varphi*\mathbf1=\operatorname{id}}$。用:term[莫比乌斯反演]{id="math.number-theory.mobius-inversion"}退回去，公式就有了。

::anchor{id="thm-phi-product"}
**定理**　${\varphi=\mu*\operatorname{id}}$，也就是${\varphi(n)=\sum_{d\mid n}\mu(d)\frac nd}$。所以$\varphi$是:term[积性函数]{id="math.number-theory.multiplicative-function"}，${\varphi(p^a)=p^a-p^{a-1}}$（$p$是素数，$a$是正整数）。对每个正整数$n$，${\varphi(n)=n\prod_{p\mid n}\left(1-\frac1p\right)}$，$p$取遍$n$的不同素因数，${n=1}$时乘积是 1。

:::proof
**证明**：第一句由反演得出。$\mu$和$\operatorname{id}$都是积性的，[卷积也就是积性的](lesson:math.number-theory.arithmetic-functions#thm-convolution-multiplicative)。${n=p^a}$时，只有$d$取 1 和$p$的两项不是 0。所以${\varphi(p^a)=p^a-p^{a-1}=p^a\left(1-\frac1p\right)}$。

一般的$n$，把各个素数幂处的值乘起来。各个$p^a$之积是$n$，剩下的就是各个${1-\frac1p}$之积。
:::

读法：每个素因数筛一道。2 筛掉一半，留下的里面 3 再筛掉三分之一，这样下去。例如

$$
\varphi(12)=12\times\frac12\times\frac23=4.
$$

$\frac{\varphi(n)}n$只看$n$有哪些素因数，不看次数。6 和 12 都是$\frac13$。

互素不能省：${\varphi(4)=2}$，${\varphi(2)\varphi(2)=1}$。从两个群的:term[直积]{id="math.abstract-algebra.direct-product"}（direct product）也能推出$\varphi$是积性的，见[群的直积与中国剩余定理](lesson:math.abstract-algebra.direct-products#thm-phi-multiplicative)。

### 把对数分给每个因数

${12=2\times2\times3}$，取自然对数，${\ln12=\ln2+\ln2+\ln3}$。对数是素因数各出一份凑起来的。

能不能把这笔账分给因数？给每个正整数$d$定一个数$\Lambda(d)$，定好了就不再改。要求对每个$n$，它的全体因数的$\Lambda$加起来，都恰好是$\ln n$。

听上去要求太多。可是由:term[莫比乌斯反演]{id="math.number-theory.mobius-inversion"}，这样的$\Lambda$有，而且只有一个：

$$
\Lambda(n)=\sum_{d\mid n}\mu(d)\ln\frac nd.
$$

算几个看看。${\Lambda(1)=\ln1=0}$。${\Lambda(p)=\ln p-\ln1=\ln p}$。${\Lambda(4)=\ln4-\ln2=\ln2}$，不是$\ln4$。

6 有两个不同的素因数，结果一分不剩：

$$
\Lambda(6)=\ln6-\ln3-\ln2+\ln1=0.
$$

::anchor{id="def-mangoldt"}
:term[冯·曼戈尔特函数]{id="math.number-theory.von-mangoldt-function"}（von Mangoldt function）$\Lambda$是这样的:term[算术函数]{id="math.number-theory.arithmetic-function"}：有素数$p$和正整数$k$使${n=p^k}$时，${\Lambda(n)=\ln p}$；$n$不是这样的数时，${\Lambda(n)=0}$。

读法：素数$p$的幂${p,p^2,p^3,\dots}$，每一级都只分到$\ln p$。1 不是素数的正整数次幂，${\Lambda(1)=0}$。含两个以上不同素因数的数，什么也分不到。

::anchor{id="thm-mangoldt-sum"}
**定理**　对每个正整数$n$，${\sum_{d\mid n}\Lambda(d)=\ln n}$，而且满足这条式子的算术函数只有$\Lambda$。于是${\Lambda(n)=\sum_{d\mid n}\mu(d)\ln\frac nd=-\sum_{d\mid n}\mu(d)\ln d}$。

:::proof
**证明**：$n$的因数里，$\Lambda$不是 0 的只有素数的幂。

取$n$的一个素因数$p$。它的幂里整除$n$的，是${p,p^2,\dots,p^{v_p(n)}}$。一共$v_p(n)$个，每个分到$\ln p$。所以左边是

$$
\sum_{p\mid n}v_p(n)\ln p=\ln\prod_{p\mid n}p^{v_p(n)}=\ln n.
$$

由[反演的定理](lesson:math.number-theory.arithmetic-functions#thm-mobius-inversion)，满足这条式子的函数只能是${\mu*\ln}$，所以只有一个。这也给出了第二条式子的前一半。

后一半，把${\ln\frac nd=\ln n-\ln d}$代进去。$\ln n$那部分是$\ln n$乘${\sum_{d\mid n}\mu(d)=\varepsilon(n)}$。${n\ge2}$时后者是 0，${n=1}$时${\ln1=0}$，所以总是 0。
:::

拿 12 对一下。它的因数是 1、2、3、4、6、12，依次分到 0、$\ln2$、$\ln3$、$\ln2$、0、0。加起来正是$\ln12$。

提醒：$\Lambda$不是:term[积性函数]{id="math.number-theory.multiplicative-function"}，${\Lambda(1)=0}$就不合条件。

它有什么用？把${\ln1,\ln2,\dots,\ln n}$加起来，每个都按因数分账。$\Lambda(d)$出现的次数，就是 1 到$n$里$d$的倍数的个数：

$$
\ln(n!)=\sum_{d=1}^n\left\lfloor\frac nd\right\rfloor\Lambda(d).
$$

左边和素数没有关系，大小很好估计。右边只有素数的幂在出钱。所以从左边的大小，就能反过来问素数有多少，这是[素数有多少：切比雪夫估计](lesson:math.number-theory.chebyshev-estimates#thm-chebyshev-bounds)要做的事。

## 几何图像

![60 的 12 个因数排成一个格子，每个因数是一个圆圈，圈里写着莫比乌斯函数的值。往右一步乘 2，往上一步乘 3，往右上斜一步乘 5。前面一层是 1、2、4 和 3、6、12，后面一层是 5、10、20 和 15、30、60。1、6、10、15 的圈是实心的，写着 +1；2、3、5、30 的圈是空心的，写着 −1；4、12、20、60 的圈是虚线的，写着 0。有四条斜线画成粗的，连着 1 和 5、2 和 10、3 和 15、6 和 30](divisor-lattice.svg)

${60=2^2\times3\times5}$的因数按三个素数的方向排开，圈里是$\mu$的值。含 4 的那一列全是 0，不起作用。每条粗线连着$d$和$5d$，两头一正一负，所以 12 个数加起来是 0。换成 3 的方向配对，也一样。

## 例题

### 例 1　塔比的规则

1636 年，费马（Pierre de Fermat）报出了一对[亲和数](lesson:math.number-theory.arithmetic-functions#def-amicable-numbers)：17296 和 18416。这样大的一对，靠一个个试很难碰上。

早在 9 世纪，塔比（Thābit ibn Qurra）就写下过一条规则。设${n\ge2}$，取三个数

$$
p=3\cdot2^{n-1}-1,\qquad q=3\cdot2^n-1,\qquad r=9\cdot2^{2n-1}-1.
$$

三个都是素数时，$2^npq$和$2^nr$就是一对亲和数。证明这条规则，再验证费马的一对就是它造出来的。

**为什么想到这么做**：要的是${\sigma(m)=\sigma(n)=m+n}$。两个数都已经分解好了，$\sigma$是积性的，直接算。那三个数加 1 以后都很整齐，正是为$\sigma$准备的。

**推导**：记${A=2^npq}$，${B=2^nr}$。三个素数都是奇数，${p\ne q}$。由$\sigma$的公式，

$$
\begin{aligned}
\sigma(A)&=(2^{n+1}-1)(p+1)(q+1)=(2^{n+1}-1)\cdot3\cdot2^{n-1}\cdot3\cdot2^n,\\
\sigma(B)&=(2^{n+1}-1)(r+1)=(2^{n+1}-1)\cdot9\cdot2^{2n-1}.
\end{aligned}
$$

两个相等，都是${9\cdot2^{2n-1}(2^{n+1}-1)}$。再算${A+B=2^n(pq+r)}$。把$pq$乘开，

$$
pq=9\cdot2^{2n-1}-3\cdot2^{n-1}-3\cdot2^n+1=9\cdot2^{2n-1}-9\cdot2^{n-1}+1.
$$

加上$r$，两个 1 消掉，得${pq+r=9\cdot2^{2n}-9\cdot2^{n-1}=9\cdot2^{n-1}(2^{n+1}-1)}$。乘上$2^n$，正好和$\sigma(A)$相等。$A$、$B$的素因数不一样，所以是不同的两个数，规则证完。

取${n=4}$，三个数是 23、47、1151，都是素数。${16\times23\times47=17296}$，${16\times1151=18416}$，就是费马的一对。取${n=2}$，得到 220 和 284。

${n=3}$却不行：${r=287=7\times41}$，不是素数。规则要三个素数同时碰上，所以很少成功。费马也不是头一个，后来在 14 世纪初的阿拉伯文献里，也查到了 17296 和 18416。

有的亲和数，这条规则永远碰不到。1866 年，16 岁的意大利少年帕格尼尼（Nicolò Paganini，不是那位小提琴家）报出一对很小的：1184 和 1210。它是第二小的一对，欧拉列过六十来对，偏偏没有它。规则里${n\ge2}$，造出的两个数都是 4 的倍数，1210 却不是。

### 例 2　不用逗号的密码

DNA 上的字母只有四种：A、C、G、T。三个字母一组，有${4^3=64}$组，蛋白质里常见的氨基酸却只有 20 种。1957 年，克里克（Francis Crick）、格里菲斯（John Griffith）和奥格尔（Leslie Orgel）有个猜想。字母串里没有逗号，所以密码本得选得好：错开一两位去读，就读不出字来。

写成规定：密码本里任取两个词，可以相同，前后接起来。从中间错开位置读出的，都不在密码本里。

(1) 证明三个字母一组时，密码本至多有 20 个词。(2) 六个字母一组时，同样的理由给出的上限是多少？

**为什么想到这么做**：同一个词接两遍，ACGACG 错开读是 CGA 和 GAC。它们都是 ACG 转着圈读出来的，不能同时入选。所以把词按「转着圈读」分组，一组至多选一个。

麻烦在 ACACAC 这种词，转两位就回到自己。先要数出不这样的词。

**推导**：(1) AAA 接 AAA，错开读还是 AAA，所以四个这样的词不能要。剩下 60 个，每个转着圈读出三个不同的词，三个一组，至多选一个。${60\div3=20}$。

(2) 先拿 ACACAC 走一遍。把开头 2 个字母挪到末尾，词不变，挪 4 个、6 个也不变。挪 1 个、3 个、5 个，就变成 CACACA。最少挪 2 个，2 除得尽 6，词就是 AC 重复 3 遍。

再看一般的$n$个字母的词，这不是碰巧。把开头$j$个字母挪到末尾，词不变，就说$j$是它的一个周期。$n$总是周期。设最小的正周期是$d$。

写${n=qd+s}$，${0\le s<d}$。挪$n$位不变，挪$qd$位也不变，所以挪$s$位也不变。$d$最小，只能${s=0}$，于是${d\mid n}$。

这个词就是头$d$个字母重复$\frac nd$遍。这$d$个字母自己不再有更小的周期，不然原来的词也有。

把最小周期就是全长的词叫作不重复的词，$n$个字母的有$F(n)$个。那么每个词，都由一个不重复的$d$字词重复而成，${d\mid n}$。

来法只有一种。假如它也由一个不重复的$e$字词重复而成，$e$就是周期。照刚才的带余除法，$d$整除$e$。于是那个$e$字词自己也有周期$d$，只能${e=d}$。

所以

$$
4^n=\sum_{d\mid n}F(d).
$$

这对每个$n$成立，用:term[莫比乌斯反演]{id="math.number-theory.mobius-inversion"}退回去：

$$
F(6)=\sum_{d\mid6}\mu(d)\,4^{6/d}=4^6-4^3-4^2+4=4020.
$$

重复的词接自己，错开最小周期那么多位，读到的还是它，不能入选。不重复的词转着圈读，得到六个不同的词，六个一组，至多选一个。上限是${4020\div6=670}$。

三个字母的上限恰好是 20，和氨基酸的种数一模一样。他们还真找出了一本 20 个词的密码本。

1961 年，尼伦伯格（Marshall Nirenberg）和马特伊（Heinrich Matthaei）发现，RNA 上的 UUU 就对应一种氨基酸。它正是规定里不许有的词。算得再巧，生物没有这样做。

## 常见误区

- 「:term[积性函数]{id="math.number-theory.multiplicative-function"}总有${f(mn)=f(m)f(n)}$。」不对，只管$m$、$n$互素的时候。${\tau(4)=3}$，${\tau(2)\tau(2)=4}$。重复的素因数要并成一个幂，一次算完。
- 「${\mu(n)=0}$，说明$n$是素数的幂。」不对，${\mu(12)=0}$。只要有一个素数的平方整除$n$，值就是 0，别的素因数有没有都行。反过来也不对，${\mu(2)=-1}$。
- 「$(f*g)(n)$就是$f(n)g(n)$。」不对。${(\mathbf1*\mathbf1)(6)=\tau(6)=4}$，而${\mathbf1(6)\cdot\mathbf1(6)=1}$。:term[狄利克雷卷积]{id="math.number-theory.dirichlet-convolution"}要把$n$的每一种拆法都算上。
