---
id: math.number-theory.primitive-roots
title: |
  原根与指标
goal: |
  会判断哪些模数有原根，会从模$p$的原根造出模素数幂的原根，并用指标把乘方方程化成一次同余方程。
prerequisites: [math.number-theory.polynomial-congruences, math.abstract-algebra.finite-abelian-groups]
minutes: 89
summary: |
  $p$是奇素数，$1,2,4,p^k,2p^k$有原根，别的模数没有。
status: reviewed
---

## 这一节要回答的问题

把 142857 依次乘 1 到 6：

$$
\begin{gathered}
142857,\quad285714,\quad428571,\\
571428,\quad714285,\quad857142.
\end{gathered}
$$

六个数字一个不换，只是转了个圈。

142857 是$\frac17$的循环节（repetend）。分母换成 17、19、23，循环节也有这个本事。换成 11、13，就没有。凭什么？

再换成 49、343，还有吗？

## 讲解

这一节里，字母$p$总是素数。

### 余数排成一圈

用竖式除${1\div7}$，看每一步剩下的余数。从 1 开始，添一个 0 再除，余数依次是

$$
1\to3\to2\to6\to4\to5\to1.
$$

这六步写下的商，正是 1、4、2、8、5、7。

每走一步，就是把余数乘 10，再取除以 7 的余数。所以走了$k$步，余数就是$10^k$除以 7 的余数。

再除${3\div7}$。开头的余数是 3，它也在这个圈上。后面的余数还是照这个圈走，只是晚一步出发，写下的是 428571。

1 到 6 全在圈上，所以六个乘积全是转圈。

$\frac1{13}$就不同了，余数是

$$
1\to10\to9\to12\to3\to4\to1.
$$

12 个余数，这个圈只经过一半。2 不在上面。除${2\div13}$，走的是另一个圈，循环节是 153846，和$\frac1{13}$的 076923 不是同一串数字。

所以要问的是：10 的各次幂，能不能把余数走遍？10 没有什么特别，换成别的数也可以这样问。

余数不一定都轮得到。除以 49 时，$10^k$和 49 互素（coprime），永远不会余 7。所以只要求走遍互素的那些。

::anchor{id="def-primitive-root"}
设$n$是正整数，整数$g$与$n$互素。如果与$n$互素的每个整数，都和$g$的某个非负整数次幂模$n$同余（congruent），就说$g$是模$n$的:term[原根]{id="math.number-theory.primitive-root"}（primitive root）。

读法：从 1 出发，每步乘$g$，能走遍全部互素的余数。

例如 10 是模 7 的原根，不是模 13 的原根。模 7 时 3 也是，因为${10\equiv3}$。2 不是，它的幂只余 1、2、4。边界情况：模 1、模 2 时，互素的余数只有一个，与$n$互素的每个整数都是原根。

也可以用群（group）的话说。可逆的剩余类（residue class）组成[模$n$的单位群](lesson:math.abstract-algebra.cosets-lagrange#def-unit-group)$\Z_n^\times$（group of units）。$g$是原根，就是$[g]$的各次幂占满了这个群。它有$\varphi(n)$个元素，$\varphi$是欧拉函数（Euler's totient function）。

设$g$与$n$互素。使${g^d\equiv1\pmod n}$的最小正整数$d$，就是$[g]$在这个群里的[阶](lesson:math.abstract-algebra.subgroups#def-element-order)（order of an element）。下面说成「$g$模$n$的阶」。

拿 37 看一看。${999=27\times37}$，所以${10^3\equiv1\pmod{37}}$，而 10 和 100 除以 37 余 10 和 26。10 模 37 的阶是 3，$\frac1{37}$也就三位一循环，是 027。互素的余数有 36 个，10 只走到 3 个，差得远。

一般地，由[阶的定理](lesson:math.abstract-algebra.subgroups#thm-order)，$g$的幂模$n$恰好有$d$种。所以$g$是原根，当且仅当它模$n$的阶等于$\varphi(n)$。同一条定理还说，${g^m\equiv1\pmod n}$当且仅当$d$整除$m$。

::anchor{id="thm-full-period"}
**定理（转圈的数）**　设整数${n>1}$，$n$与 10 互素。则$\frac1n$的循环节有$\varphi(n)$位，当且仅当 10 是模$n$的原根。这时，对 1 到${n-1}$里与$n$互素的每个$k$，$\frac kn$的循环节都是把$\frac1n$的循环节转几格。反过来，要是每个这样的$\frac kn$的循环节都是转出来的，10 就是模$n$的原根。

:::proof
**证明**：[群的直积与中国剩余定理](lesson:math.abstract-algebra.direct-products)里说过，$\frac1n$的循环节有几位，就看使${10^d\equiv1\pmod n}$的最小正整数$d$。这个$d$就是 10 模$n$的阶。它等于$\varphi(n)$，当且仅当 10 是原根。

设 10 是原根，$k$与$n$互素。于是有非负整数$j$，使${10^j\equiv k\pmod n}$。用竖式除${1\div n}$，走了$j$步，余数正是$k$。

除${k\div n}$，开头的余数就是$k$。后面写下的商，和${1\div n}$走过$j$步以后写的一样。所以循环节是从那里剪开、转过来的同一圈。

反过来，设$k$与$n$互素，$\frac kn$的循环节是转出来的。转的时候，从第$j$位后面剪开。${1\div n}$走了$j$步，余数记作$r$。从那里往后写下的商，就是${r\div n}$的商。

$n$与 10 互素，所以$\frac kn$和$\frac rn$都从小数点后第一位开始循环。循环节一样，小数就一样，于是${k=r}$，$k$在 1 出发的那个圈上。每个互素的$k$都在圈上，10 就是原根。
:::

读法：分母与 10 互素时，能转圈的，就是以 10 为原根的那些。$n$是素数$p$时，就是循环节有${p-1}$位的那些，长得不能再长。

开头的问题换了个样子：哪些数以 10 为原根？再往前问一步：每个模数都有原根吗？

### 模一个素数，总有原根

模 8 就没有。1、3、5、7 的平方，除以 8 都余 1。每个数至多走两步就回到 1，走不遍四个。

模素数时一定有。[有限阿贝尔群的结构](lesson:math.abstract-algebra.finite-abelian-groups#thm-prime-units-cyclic)证过，$\Z_p^\times$是循环群（cyclic group），也就是有一个元素生成整个群。

::anchor{id="thm-primitive-root-count"}
**定理**　设$n$是正整数，模$n$有:term[原根]{id="math.number-theory.primitive-root"}。模$n$同余的算同一个，则模$n$的原根恰有$\varphi(\varphi(n))$个。$p$是素数时，模$p$有原根，恰有$\varphi(p-1)$个。

:::proof
**证明**：模$n$有原根时，$\Z_n^\times$是$\varphi(n)$个元素的循环群，原根就是它的生成元（generator）。由[循环群的生成元的个数](lesson:math.abstract-algebra.cyclic-groups#thm-generators)，恰有$\varphi(\varphi(n))$个。

$p$是素数时，$\Z_p^\times$是循环群，所以有原根。又${\varphi(p)=p-1}$，代进去就行。
:::

读法：有一个，就有一批。例如模 7 有${\varphi(6)=2}$个，就是 3 和 5。

「原根」这个名字是欧拉（Leonhard Euler）起的。模素数总有原根，第一个严格证明的是高斯（Carl Friedrich Gauss），写在 1801 年的《算术研究》里。

定理只说有，没有说是哪一个。手里拿着一个数，怎样判断它是不是？

不用把幂一个个列完。阶总是$\varphi(n)$的因数。它要是小了，就至少差一个素因数。

::anchor{id="thm-primitive-root-test"}
**定理（检验原根）**　设$n$是正整数，整数$g$与$n$互素。则$g$是模$n$的原根，当且仅当对$\varphi(n)$的每个素因数$q$，都有${g^{\varphi(n)/q}\not\equiv1\pmod n}$。

:::proof
**证明**：设$g$模$n$的阶是$d$。由[欧拉定理](lesson:math.abstract-algebra.cosets-lagrange#thm-euler)（Euler's theorem），$d$整除$\varphi(n)$。

$g$是原根时，${d=\varphi(n)}$，更小的正整数次幂都不余 1。

$g$不是原根时，$\frac{\varphi(n)}d$是大于 1 的整数，取它的一个素因数$q$。那么$d$整除$\frac{\varphi(n)}q$，所以${g^{\varphi(n)/q}\equiv1}$。
:::

读法：每个素因数查一个幂，全都不余 1，就是原根。${\varphi(n)=1}$时没有素因数，不用查。

拿 17 来试。${\varphi(17)=16}$，只有素因数 2，查$10^8$就够了。${10^2=100\equiv-2}$，${10^4\equiv4}$，${10^8\equiv16\equiv-1}$，不余 1。所以 10 是模 17 的原根，$\frac1{17}$循环 16 位。

11 呢？${10^2\equiv1\pmod{11}}$，两步就回来了。

13 呢？${10^2\equiv-4}$，${10^3\equiv-40\equiv-1}$，所以${10^6\equiv1}$，走一半就回来了。$\frac1{11}$和$\frac1{13}$没有那个本事，就是这个缘故。

### 从 7 到 49

现在换分母。$\frac1{49}$的循环节是

$$
\begin{gathered}
020408163265306122448\\
979591836734693877551,
\end{gathered}
$$

一共 42 位，正好是${\varphi(49)=49-7}$。所以它也转圈，不论乘 2 还是乘 48，只要乘数不是 7 的倍数。

这个 42，不做长除法也推得出来。设 10 模 49 的阶是$d$。${10^d\equiv1}$模 49 成立，模 7 也就成立。10 模 7 的阶是 6，所以 6 整除$d$。

$d$又整除 42，只能是 6 或 42。${10^6-1=999999=49\times20408+7}$，不是 49 的倍数。所以是 42。

往上到 343，道理一样。${\varphi(343)=294=42\times7}$，10 模 343 的阶是 42 或 294。要排除 42，就要看${10^{42}-1}$是不是 343 的倍数。

这是 42 个 9 排成的数，硬除太累。可是${10^{42}-1=(10^6)^7-1}$，而 999999 里恰好有一个 7。升到 7 次方，减 1，里面有几个 7？

另有一件事也要小心。7 是模 5 的:term[原根]{id="math.number-theory.primitive-root"}，它的幂除以 5 依次余 2、4、3、1。换到模 25，${7^2=49\equiv-1}$，${7^4\equiv1}$，还是四步就回来了，走不遍 20 个数。

用 7 进制写小数，$\frac15$和$\frac1{25}$的循环节都是 4 位。从$p$走到$p^2$，不一定次次都顺。

两件事问的是同一个问题：一个数和 1 相差$p$的倍数，乘方以后，差里会多出几个$p$？

### 乘方以后多几个 $p$

拿 4 和 3 来试。${4-1=3}$。乘方以后，

$$
\begin{gathered}
4^2-1=15,\qquad4^3-1=63=3^2\times7,\\
4^6-1=4095=3^2\times455,\\
4^9-1=262143=3^3\times9709.
\end{gathered}
$$

平方，一个 3 也没有多。3 次方、6 次方，多一个。9 次方，多两个。看上去，指数里有几个 3，差里就多几个。

用[含$p$的次数](lesson:math.number-theory.arithmetic-functions#def-valuation)$v_p$来写。这里要用到负数，规定${v_p(-m)=v_p(m)}$。

::anchor{id="thm-lifting-exponent"}
**定理（升幂引理，lifting-the-exponent lemma）**　设$p$是素数，整数$a$、$b$不相等，都不是$p$的倍数，$n$是正整数。$p$是奇数时，设$p$整除${a-b}$；${p=2}$时，设 4 整除${a-b}$。则${a^n\ne b^n}$，并且${v_p(a^n-b^n)=v_p(a-b)+v_p(n)}$。

读法：差里原有几个$p$，指数里再有几个，乘方以后就有几个，加起来就是。

最要紧的是升$p$次方那一步，先拿${p=3}$走一遍。${a^3-b^3}$等于${a-b}$乘${a^2+ab+b^2}$，要看后一个因数里有几个 3。写${a=b+h}$，$h$是 3 的倍数，

$$
a^2+ab+b^2=3b^2+3bh+h^2.
$$

$h^2$是 9 的倍数。$3bh$也是，$h$带来一个 3，前面的系数又带来一个。$b$不是 3 的倍数，$3b^2$恰好含一个 3。所以加起来恰好含一个 3，差里也就恰好多一个。

中间的系数 3，是${1+2}$加出来的。$ab$里有一个$bh$，$a^2$里有两个。换成别的$p$，就是${1+2+\dots+(p-1)=\frac{p(p-1)}2}$。

$p$是奇数时，它是$p$的倍数，这一步成败全在这里。${p=2}$时它等于 1，帮不上忙，所以对 2 要另提条件。

:::proof
**证明**：把差拆开，

$$
a^n-b^n=(a-b)S_n,\qquad S_n=a^{n-1}+a^{n-2}b+\dots+b^{n-1}.
$$

所以只要数$S_n$里有几个$p$。

先看$n$不是$p$的倍数，下面的同余都模$p$。${a\equiv b}$，所以$S_n$的每一项都和$a^{n-1}$同余。一共$n$项，${S_n\equiv na^{n-1}}$。它不是$p$的倍数，一个$p$也不多。

再看${n=p}$，$p$是奇数，照${p=3}$的样子做。写${a=b+h}$。$h$是$p$的倍数，它的平方就是$p^2$的倍数。由[挪一步的定理](lesson:math.number-theory.polynomial-congruences#thm-taylor-integer)，${j\ge1}$时

$$
a^j\equiv b^j+jb^{j-1}h\pmod{p^2}.
$$

两边乘$b^{p-1-j}$，右边成了${b^{p-1}+jb^{p-2}h}$。${j=0}$时也对。把$j$从 0 到${p-1}$的各式加起来，得

$$
S_p\equiv pb^{p-1}+\frac{p(p-1)}2\,b^{p-2}h\pmod{p^2}.
$$

$p$是奇数，所以$\frac{p(p-1)}2$是$p$的倍数。$h$又带来一个$p$，后一项就是$p^2$的倍数。于是${S_p\equiv pb^{p-1}}$，里面恰好有一个$p$。

${p=2}$时，${S_2=a+b=2b+(a-b)}$。$b$是奇数，${a-b}$是 4 的倍数，所以$S_2$恰好有一个 2。

合起来：每升一次$p$次方，差里恰好多一个$p$，也不会变成 0。$a^p$和$b^p$仍然合乎定理的条件，可以接着升。

一般地，写${n=p^rm}$，$m$不是$p$的倍数。先升$r$次$p$次方，多$r$个。再升$m$次方，不多。一共是${v_p(a-b)+r}$个，而${r=v_p(n)}$。
:::

条件一条也省不得：

- 要$p$整除${a-b}$。${2-1}$不含 3，${2^2-1}$却含一个 3，平方以后凭空多出来一个。
- 要$a$、$b$不是$p$的倍数。${6-3}$含一个 3，${6^2-3^2=27}$含三个，而指数 2 里没有 3。
- ${p=2}$时，差是偶数还不够，要是 4 的倍数。${3-1}$含一个 2，${3^2-1=8}$含三个，不是两个。

现在回到 343。${v_7(10^6-1)=1}$，所以

$$
v_7(10^{42}-1)=v_7(10^6-1)+v_7(7)=2.
$$

三个 7 还差一个，10 模 343 的阶就是 294。$\frac1{343}$也转圈。

### 过了 $p^2$，后面全过

再往上，每一级都是同一个道理。卡得住人的只有从$p$到$p^2$那一步。

::anchor{id="thm-primitive-root-prime-power"}
**定理**　设$p$是奇素数，$g$是模$p$的:term[原根]{id="math.number-theory.primitive-root"}。(1) 若${g^{p-1}\not\equiv1\pmod{p^2}}$，则对每个正整数$k$，$g$都是模$p^k$的原根。(2) $g^{p-1}$和$(g+p)^{p-1}$里，至少有一个模$p^2$不和 1 同余。所以$g$和${g+p}$至少有一个，是模每个$p^k$的原根。

:::proof
**证明**：(1) 设$g$模$p^k$的阶是$d$。那么$g^d$除以$p$也余 1。原根模$p$的阶是${p-1}$，所以它整除$d$。写${d=(p-1)m}$，$m$是正整数。

记${a=g^{p-1}}$。由条件，${a-1}$不是 0，恰好含一个$p$。由[升幂引理](lesson:math.number-theory.primitive-roots#thm-lifting-exponent)，${v_p(a^m-1)=1+v_p(m)}$。

可是${a^m=g^d}$，所以$p^k$整除${a^m-1}$。这就要${v_p(m)\ge k-1}$，也就是$m$至少是$p^{k-1}$。于是

$$
d\ge(p-1)p^{k-1}=\varphi(p^k).
$$

阶又不会超过$\varphi(p^k)$，所以正好相等。

(2) 由[挪一步的定理](lesson:math.number-theory.polynomial-congruences#thm-taylor-integer)，

$$
(g+p)^{p-1}\equiv g^{p-1}+(p-1)g^{p-2}\cdot p\pmod{p^2}.
$$

${(p-1)g^{p-2}}$不是$p$的倍数，所以两个数模$p^2$不同余，不会都余 1。$g$是模$p$的原根，${g+p}$也就是。(1) 对它同样能用。
:::

读法：到$p^2$查一次就够，后面$p^3$、$p^4$直到无穷，都不用再查。查不过，就换成${g+p}$。

所以奇素数的每个幂都有原根。10 模 7 是原根，$10^6$除以 49 不余 1，因此 10 是模每个$7^k$的原根。$\frac1{7^k}$全都转圈，不论$k$多大。

7 模 25 查不过，换成 12。${12^4=20736}$，除以 25 余 11，查过了。所以 12 是模每个$5^k$的原根。

(1) 的条件也去不掉。它不成立时，$g$模$p^2$走${p-1}$步就回到 1。原根该走${\varphi(p^2)=p(p-1)}$步，所以$g$不是模$p^2$的原根。

### 2 的幂总差一半

定理里的$p$是奇素数。2 的幂会怎样？

模 2、模 4 都有:term[原根]{id="math.number-theory.primitive-root"}，3 就是模 4 的一个。模 8 没有。模 16 有 8 个奇数，逐个试，最多四步就回到 1。例如 5 的幂依次余 5、9、13、1，3 的幂依次余 3、9、11、1。

::anchor{id="thm-units-power-two"}
**定理**　设整数${k\ge3}$。则每个奇数$a$，恰有一种写法${a\equiv\varepsilon\cdot5^j\pmod{2^k}}$，其中$\varepsilon$是 1 或${-1}$，$j$是整数，${0\le j<2^{k-2}}$。因此每个奇数$a$都满足${a^{2^{k-2}}\equiv1\pmod{2^k}}$，模$2^k$没有原根。

:::proof
**证明**：${5-1=4}$，由[升幂引理](lesson:math.number-theory.primitive-roots#thm-lifting-exponent)，${v_2(5^m-1)=2+v_2(m)}$。要它不小于$k$，$m$就得是$2^{k-2}$的倍数。所以 5 模$2^k$的阶是$2^{k-2}$。

于是${0\le j<2^{k-2}}$时，各个$5^j$两两不同余，除以 4 都余 1。各个${-5^j}$也两两不同余，除以 4 都余 3，和前一批不会重复。

两批合起来有${2\cdot2^{k-2}=2^{k-1}}$个，正好是模$2^k$的奇数的个数。所以每个奇数恰好出现一次。

${k\ge3}$时$2^{k-2}$是偶数，负号升到这个次数就没有了。所以${a^{2^{k-2}}\equiv(5^{2^{k-2}})^j\equiv1}$。阶至多是$2^{k-2}$，只有${\varphi(2^k)=2^{k-1}}$的一半，走不遍。
:::

读法：2 的幂里，要一个正负号和一个 5，两样合起来才走得遍。单靠一个数，至多走到一半。

这和[模$2^k$的平方根有四个](lesson:math.number-theory.polynomial-congruences#thm-square-power-two)对得上。${x^2\equiv1}$有四个解，而循环群里至多有两个元素平方得 1。

### 哪些模数有原根

剩下的是由几个素数拼成的模数。看 15。与 15 互素的$x$，由欧拉定理，模 3 时${x^2\equiv1}$，模 5 时${x^4\equiv1}$。所以$x^4$模 3、模 5 都余 1，模 15 也余 1。

${\varphi(15)=2\times4=8}$，却人人至多走四步。毛病在于 2 和 4 都是偶数，两边的步数撞在一起，省掉了一半。

::anchor{id="thm-primitive-root-classification"}
**定理（高斯，1801 年）**　模$n$有:term[原根]{id="math.number-theory.primitive-root"}，当且仅当$n$是 1、2、4、$p^k$、$2p^k$之一，这里$p$是奇素数，$k$是正整数。

:::proof
**证明**：先证这些都有。1 和 2 时，1 就是原根。4 时，3 是原根。$p^k$时，[过了$p^2$的那条定理](lesson:math.number-theory.primitive-roots#thm-primitive-root-prime-power)已经给出一个。

${n=2p^k}$时，取模$p^k$的一个原根$g$。它要是偶数，就换成${g+p^k}$，所以不妨设$g$是奇数，和$2p^k$互素。

模$2p^k$余 1 的数，模$p^k$也余 1。所以$g$模$2p^k$的阶至少是$\varphi(p^k)$。可是 2 和$p^k$互素，${\varphi(2p^k)=\varphi(2)\varphi(p^k)=\varphi(p^k)}$。阶已经到顶，$g$就是模$2p^k$的原根。

再证别的都没有。$n$是$2^k$、${k\ge3}$时，[2 的幂的定理](lesson:math.number-theory.primitive-roots#thm-units-power-two)说过了。

其余的照 15 的样子，拆成互素的两块，再把两边的步数合成一半。这样的$n$至少有一个奇素因数$p$。写${n=ab}$，让全部的$p$都收在$a$里。

两个因数互素，$a$大于 2。$n$不在名单上，所以$b$不是 1 或 2，也大于 2。模数$m$大于 2 时，${-1}$的阶是 2，整除$\varphi(m)$。所以$\varphi(a)$、$\varphi(b)$都是偶数。

15 那里，两边是 2 步和 4 步，取的是${\frac{2\times4}2=4}$步。现在取${L=\frac{\varphi(a)\varphi(b)}2}$。$\varphi(b)$是偶数，所以它是$\varphi(a)$的倍数。同样，它也是$\varphi(b)$的倍数。

设$x$与$n$互素。由欧拉定理，$x^L$除以$a$余 1，除以$b$也余 1。$a$和$b$互素，所以${x^L\equiv1\pmod n}$。

[互素的两个数，欧拉函数可以拆开乘](lesson:math.abstract-algebra.direct-products#thm-phi-multiplicative)，所以${\varphi(n)=\varphi(a)\varphi(b)=2L}$。$x$的阶不超过它的一半，$x$不是原根。
:::

读法：至多一个奇素数，至多再配一个 2，4 单独算一个。例如 1 到 20 里，没有原根的是 8、12、15、16、20。

[群的直积与中国剩余定理](lesson:math.abstract-algebra.direct-products)第 6 题证过没有的那一半里的一部分。现在两半都全了。

### 把乘法变成加法

$\frac17$的圈上，乘 3 就是转 1 格，乘 2 就是转 2 格。那么乘 6 呢？${6=3\times2}$，先转 1 格，再转 2 格，是 3 格。

乘法在圈上成了加法。查对数表做乘法，用的也是这个办法：把乘法换成指数相加。

::anchor{id="def-index"}
设$g$是模$n$的:term[原根]{id="math.number-theory.primitive-root"}，整数$a$与$n$互素。恰有一个整数$y$，满足${g^y\equiv a\pmod n}$和${0\le y<\varphi(n)}$。它叫作$a$模$n$、以$g$为底的:term[指标]{id="math.number-theory.discrete-logarithm"}（index），也叫离散对数（discrete logarithm），记作$\operatorname{ind}_ga$。

读法：从 1 出发，每步乘$g$，走到$a$要几步。

为什么恰有一个：$g$的阶是$\varphi(n)$，所以${g^0,g^1,\dots,g^{\varphi(n)-1}}$两两不同余，又正好占满全部互素的余数。

模 7、以 10 为底，表是这样的：

| $a$ | 1 | 2 | 3 | 4 | 5 | 6 |
| --- | --- | --- | --- | --- | --- | --- |
| $\operatorname{ind}_{10}a$ | 0 | 2 | 1 | 4 | 5 | 3 |

边界情况：与$n$不互素的数没有指标。换一个原根作底，指标也跟着变，所以底要写明。

::anchor{id="thm-index-laws"}
**定理**　设$g$是模$n$的原根，$a$、$b$都与$n$互素，$k$是正整数。则${\operatorname{ind}_g(ab)\equiv\operatorname{ind}_ga+\operatorname{ind}_gb}$，${\operatorname{ind}_g(a^k)\equiv k\operatorname{ind}_ga}$，两式都是模$\varphi(n)$的同余。

:::proof
**证明**：记${s=\operatorname{ind}_ga}$，${t=\operatorname{ind}_gb}$，${u=\operatorname{ind}_g(ab)}$。那么${g^{s+t}\equiv ab\equiv g^u\pmod n}$。由阶的定理，两个指数相差$\varphi(n)$的倍数。第二式是把第一式连用${k-1}$次。
:::

读法：相乘变相加，乘方变相乘。要当心的是模数换了：数本身模$n$，指标模$\varphi(n)$。拿表验一次，${4\times5=20\equiv6}$，指标是${4+5=9\equiv3\pmod6}$，对上了。

从指标求数，只要反复乘。从数求指标，模数很大时，用普通的计算机还没有快的办法。迪菲和赫尔曼商量密钥的办法靠的就是这一点，见[循环群的子群](lesson:math.abstract-algebra.cyclic-groups)第 7 题。

有了指标，乘方的方程也变简单了。${x^k\equiv a}$两边取指标，就是一条一次的同余。

::anchor{id="thm-power-residue"}
**定理（乘方方程）**　设模$n$有原根，整数$a$与$n$互素，$k$是正整数，$d$是$k$和$\varphi(n)$的最大公因数。则${x^k\equiv a\pmod n}$有解，当且仅当${a^{\varphi(n)/d}\equiv1\pmod n}$。有解时，模$n$恰有$d$个解。

:::proof
**证明**：取一个原根$g$，记${N=\varphi(n)}$，${b=\operatorname{ind}_ga}$。解$x$也与$n$互素，所以可写成${x\equiv g^y}$。方程就是${g^{ky}\equiv g^b}$，也就是

$$
ky\equiv b\pmod N.
$$

$d$整除$k$，也整除$N$。所以有解时，$d$也整除$b$。

反过来，设$d$整除$b$。三个数都除以$d$，得

$$
\frac kd\,y\equiv\frac bd\pmod{\frac Nd}.
$$

$\frac kd$和$\frac Nd$互素，所以前者[有乘法逆元](lesson:math.abstract-algebra.modular-arithmetic#thm-inverse)（multiplicative inverse）。这条同余恰有一个解，模数是$\frac Nd$。放到 0 到${N-1}$里，$y$就有$d$个。它们给出的$x$两两不同余。

最后，${a^{N/d}\equiv g^{bN/d}}$。它余 1，当且仅当$N$整除$\frac{bN}d$。这就是说，$d$整除$b$。
:::

读法：先算一个幂，就知道开不开得出$k$次方根。开得出，根的个数就是$d$，和$a$是哪一个无关。

例如模 7 开立方，$d$是 3 和 6 的最大公因数 3。${a^2\equiv1}$的只有 1 和 6，它们各有三个立方根，2、3、4、5 一个也没有。

拿奇素数$p$当模数，开平方。这时${d=2}$，条件是${a^{\frac{p-1}2}\equiv1}$。这正是:term[欧拉判别法]{id="math.number-theory.euler-criterion"}（Euler's criterion）说的，见[二次剩余](lesson:math.number-theory.quadratic-residues#thm-euler-criterion)。

### 还有多少素数，10 走得满

100 以内，以 10 为:term[原根]{id="math.number-theory.primitive-root"}的素数有九个：

$$
7,\ 17,\ 19,\ 23,\ 29,\ 47,\ 59,\ 61,\ 97.
$$

十万以内的素数，数下来占百分之三十七还多一点。这样的素数会不会到某处就没有了？

阿廷（Emil Artin）1927 年猜，有无穷多个，连占的比例也猜了出来。这叫阿廷猜想（Artin's conjecture on primitive roots）。

胡利（Christopher Hooley）1967 年证明，扩展黎曼猜想（extended Riemann hypothesis）推出这个猜想，比例也对。扩展黎曼猜想有了机器核过的证明，谁核过、有没有人读懂，见[黎曼猜想](lesson:math.number-theory.riemann-hypothesis)。所以这一条现在也当定理用，这里不证。前面的定理都不靠它。

## 几何图像

![十六个圆圈排成一圈，用箭头顺时针首尾相接。从最上面起，圆圈里依次写着 1、10、15、14、4、6、9、5、16、7、2、3、13、11、8、12。相邻两个圆圈之间的外侧写着商的数字，从最上面往右数，依次是 0、5、8、8、2、3、5、2、9、4、1、1、7、6、4、7。写着 1 和 3 的两个圆圈涂了强调色，圈内有一条弧形箭头，从 1 顺时针转到 3，旁边写着：乘以 3，转 11 格](ring.svg)

这是${1\div17}$的竖式，绕成了一圈。圆圈里是余数，每走一格就是乘 10，再取除以 17 的余数。外侧是这一步写下的商，从最上面往右读一圈，就是$\frac1{17}$的循环节 0588235294117647。

1 到 16 全在圈上，所以乘哪个数都是转圈。乘 3，就从写着 3 的圆圈读起，得到 1764705882352941。转几格，就是以 10 为底的:term[指标]{id="math.number-theory.discrete-logarithm"}，这里${\operatorname{ind}_{10}3=11}$。

## 例题

### 例 1　尚克斯的表

1874 年，英国的尚克斯（William Shanks）印出一张表，列着两万以内每个素数的倒数循环节有几位。末页上有这三行：

| 素数 | 印的位数 |
| --- | --- |
| 19423 | 3237 |
| 19777 | 6952 |
| 19841 | 1984 |

(1) 三行其实都不对。哪一行，只看位数能不能整除${p-1}$，就断定得了？

(2) 97 也在两万以内。证明它那一行该填 96。

(3) 表里只有素数，没有${97^2=9409}$。$\frac1{9409}$的循环节有几位？$\frac1{97^k}$呢？

**为什么想到这么做**：位数是 10 的阶，阶整除${p-1}$，先拿这一条去筛。要说 97 走得满，用[检验原根的定理](lesson:math.number-theory.primitive-roots#thm-primitive-root-test)，查两个幂。到了$97^2$，再查一个幂，后面就全有了。

**推导**：(1) 看位数能不能整除${p-1}$。

- ${19422=6\times3237}$，除得尽。
- ${19776=2^6\times3\times103}$，而${6952=2^3\times11\times79}$，除不尽。
- ${19840=10\times1984}$，除得尽。

所以只有 19777 那一行，这样一看就能断定错了。

对的数依次是 6474、6592、64。6592 印成 6952，是颠倒了两个数字。1984 那一处，尚克斯自己当年就改了过来。可见除得尽，不等于就对。

(2) ${\varphi(97)=96=2^5\times3}$，要查$10^{48}$和$10^{32}$。从$10^2$起一路平方，每次只留余数。第 (3) 问的一列也顺手算出来：

| 10 的几次幂 | 除以 97 余 | 除以 9409 余 |
| --- | --- | --- |
| 2 | 3 | 100 |
| 4 | 9 | 591 |
| 8 | 81 | 1148 |
| 16 | 62 | 644 |
| 32 | 61 | 740 |
| 64 | 35 | 1878 |

$10^{32}$余 61，不余 1。${10^{48}=10^{32}\cdot10^{16}}$，${61\times62=3782=39\times97-1}$，余${-1}$，也不余 1。所以 10 是模 97 的:term[原根]{id="math.number-theory.primitive-root"}，循环节正是 96 位。

(3) 只要看$10^{96}$除以 9409 余几。由表的末两行，

$$
740\times1878=1389720=147\times9409+6597.
$$

余 6597，不余 1。由[过了$p^2$的那条定理](lesson:math.number-theory.primitive-roots#thm-primitive-root-prime-power)，10 是模每个$97^k$的原根。

所以$\frac1{9409}$的循环节有${97\times96=9312}$位。$\frac1{97^k}$的有${96\times97^{k-1}}$位。

**这个结果意味着什么**：几千位的循环节，不用除，七八次乘法就知道有多长。再往上，$\frac1{97^{100}}$的循环节长得谁也写不完，同一次检查也管住了它。

### 例 2　高斯书末的指标表

《算术研究》书末有一张:term[指标]{id="math.number-theory.discrete-logarithm"}表。模 17 那一行以 10 为底，只列素数：

| 素数 | 2 | 3 | 5 | 7 | 11 | 13 |
| --- | --- | --- | --- | --- | --- | --- |
| 指标 | 10 | 11 | 7 | 9 | 13 | 12 |

只用这张表，解 (1) ${x^{12}\equiv13\pmod{17}}$，(2) ${5^x\equiv11\pmod{17}}$。

**为什么想到这么做**：两个方程，一个底数不知道，一个指数不知道。取了指标，乘方变成乘法，两个都成了一次的同余。只列素数也够用，合数的指标由素数的相加就得到。

**推导**：指标都是模 16 的。

(1) 记$x$的指标是$y$。方程成了${12y\equiv12\pmod{16}}$。三个数都除以 4，得${3y\equiv3\pmod4}$，所以${y\equiv1\pmod4}$，$y$是 1、5、9、13。

指标 1 是底数 10 自己。9 是 7 的指标，13 是 11 的指标。5 不在表里，用${6=2\times3}$凑：${10+11=21\equiv5}$，所以是 6。四个解是 6、7、10、11。

和[乘方方程的定理](lesson:math.number-theory.primitive-roots#thm-power-residue)对一下：12 和 16 的最大公因数是 4，正好四个解。

(2) 方程成了${7x\equiv13\pmod{16}}$。${7\times7=49\equiv1}$，两边乘 7，得${x\equiv91\equiv11\pmod{16}}$。验算一下，${5^2\equiv8}$，${5^4\equiv13}$，${5^8\equiv-1}$。所以${5^{11}=5^8\cdot5^2\cdot5\equiv-40\equiv11}$。

**这个结果意味着什么**：表里六个数，就把模 17 的乘、除、开方全包了。1839 年，雅可比（Carl Gustav Jacob Jacobi）把这种表做到了一千以内的全部素数幂，单独出了一本书。

## 常见误区

- 「10 是模$n$的:term[原根]{id="math.number-theory.primitive-root"}，$\frac1n$的循环节乘 1 到${n-1}$就都转圈。」$n$是素数时对，别的时候要当心。$\frac1{49}$的 42 位数乘 7，得到的是 142857 连写七遍，不是转圈。乘数要和$n$互素。
- 「原根是指最小的那一个。」不是。模 7 的原根有 3 和 5，地位一样。高斯的表里，17 用的底是 10，而模 17 时 3 就已经是原根了。
- 「原根就是:term[单位根]{id="math.complex-analysis.root-of-unity"}（root of unity）。」不是。原根是整数，说的是除以$n$的余数。单位根是满足${z^n=1}$的复数。
- 「原根就是:term[本原元]{id="math.abstract-algebra.primitive-element"}（primitive element）。」不总是。本原元说的是:term[有限域]{id="math.abstract-algebra.finite-field"}（finite field），各次幂要走遍全部非零元素。模素数时两者一致，可是模 9 也有原根，$\Z_9$却不是域。
