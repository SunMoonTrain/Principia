---
id: math.number-theory.dirichlet-characters
title: |
  狄利克雷特征标
goal: |
  会造出模$q$的全部特征标，用正交关系挑出一个剩余类，并证明实的本原特征标恰好是克罗内克符号。
prerequisites: [math.number-theory.quadratic-reciprocity, math.abstract-algebra.finite-abelian-groups, math.complex-analysis.complex-roots]
minutes: 129
summary: |
  模$q$恰有$\varphi(q)$个特征标，取适当的平均就挑出一个互素的剩余类。
status: reviewed
---

## 这一节要回答的问题

1738 年 7 月 27 日，欧拉（Leonhard Euler）写信给斯特林（James Stirling），说起他碰到的一个无穷乘积：

$$
\frac\pi4=\frac34\cdot\frac54\cdot\frac78\cdot\frac{11}{12}\cdot\frac{13}{12}\cdot\frac{17}{16}\cdot\frac{19}{20}\cdot\frac{23}{24}\cdots
$$

分子依次是奇素数。每个分母，是离分子最近的 4 的倍数。乘到两千万以内的素数，得 0.785410，而$\frac\pi4$是 0.785398。

圆周率说的是圆，素数说的是整除。分母为什么偏偏是最近的 4 的倍数？

## 讲解

### 一次划掉一个素数

欧拉从莱布尼茨（Gottfried Wilhelm Leibniz）的级数出发。它的和是$\frac\pi4$，见[幂级数的逐项求导与逐项积分](lesson:math.calculus.power-series-calculus#thm-arctan-series)。把和记作$S$：

$$
S=1-\frac13+\frac15-\frac17+\frac19-\frac1{11}+\frac1{13}-\frac1{15}+\cdots
$$

两边乘$\frac13$：

$$
\frac13S=\frac13-\frac19+\frac1{15}-\frac1{21}+\cdots
$$

比一比这两行。第一行里分母是 3 的倍数的项，在第二行里都有，只是正负号全反了。所以两行一加，它们统统消掉：

$$
\Bigl(1+\frac13\Bigr)S=1+\frac15-\frac17-\frac1{11}+\frac1{13}+\frac1{17}-\cdots
$$

再轮到 5。这回两行的正负号相同，要减。3 和 5 的倍数都没有了：

$$
\Bigl(1-\frac15\Bigr)\Bigl(1+\frac13\Bigr)S=1-\frac17-\frac1{11}+\frac1{13}+\frac1{17}-\cdots
$$

一般地，$\frac1p$前面是负号就加，得到因子$\frac{p+1}p$。前面是正号就减，得到因子$\frac{p-1}p$。移到另一边，素数$p$在分子上，分母是$p+1$或$p-1$。

负号的素数除以 4 余 3，正号的余 1。所以不管哪一种，分母都是 4 的倍数，和$p$只差 1。开头的问题就答完了。

欧拉说，照这样一直划下去，右边最后只剩一个 1。这句话站不站得住，留给第 7 题。

这里要问的是另一件事：划掉 3 的倍数时，那一批正负号为什么整整齐齐地全反过来？

给每个整数$n$标一个数$\chi_4(n)$。除以 4 余 1 的标 1，余 3 的标$-1$，偶数标 0。那么级数里的$\frac1n$前面，系数正是$\chi_4(n)$。

第二行里，$\frac1{3m}$的系数是$\chi_4(m)$。第一行里是$\chi_4(3m)$，而

$$
\chi_4(3m)=\chi_4(3)\chi_4(m)=-\chi_4(m).
$$

秘密就在这个等式里。标的数能乘：两个数相乘，标的数也相乘。

这样的标法还有没有？有多少种？

### 按余数标，还要能乘

换成模 5。只看$n$除以 5 的余数来标，标的数要能乘，5 的倍数标 0。余 1、2、3、4 的各标几？

给 2 标$t$。那么 4 只能标$t^2$。8 要标$t^3$，它除以 5 余 3，所以 3 标$t^3$。16 要标$t^4$，它余 1。

1 标的数，自乘还是它自己，只能是 1 或 0。标 0 的话，全体都成了 0。所以 1 标 1，${t^4=1}$，$t$是 4 次单位根（root of unity），只有四种可能：

| $n$除以 5 的余数 | 0 | 1 | 2 | 3 | 4 |
| --- | --- | --- | --- | --- | --- |
| ${t=1}$ | $0$ | $1$ | $1$ | $1$ | $1$ |
| ${t=i}$ | $0$ | $1$ | $i$ | $-i$ | $-1$ |
| ${t=-1}$ | $0$ | $1$ | $-1$ | $-1$ | $1$ |
| ${t=-i}$ | $0$ | $1$ | $-i$ | $i$ | $-1$ |

四种都行得通。2 的各次幂走遍了 1 到 4，所以标了 2，别的全定了。两行里还冒出了虚数。

::anchor{id="def-dirichlet-character"}
设$q$是正整数。函数$\chi$给每个整数$n$配一个复数（complex number）$\chi(n)$，满足三条：（一）${m\equiv n\pmod q}$时，${\chi(m)=\chi(n)}$；（二）对任意整数$m$、$n$，${\chi(mn)=\chi(m)\chi(n)}$；（三）${\chi(n)=0}$，当且仅当$n$和$q$不互素。这样的$\chi$叫作模$q$的:term[狄利克雷特征标]{id="math.number-theory.dirichlet-character"}（Dirichlet character），$q$叫作它的模数（modulus）。

读法：只看余数，保持乘法，和模数有大于 1 的公因数的地方标 0。下文单说「特征标」（character），都指这一种。

上面表里的四行，就是模 5 的全部特征标。$\chi_4$是模 4 的一个。

总有${\chi(1)=1}$。因为${\chi(1)=\chi(1)^2}$，而 1 和$q$互素（coprime），${\chi(1)\ne0}$，可以约去一个。

为什么要求能乘：能乘，才能像欧拉那样一次划掉一个素数。为什么要求看余数：余数只有有限种，写得出一张完整的表。

第（三）条把 0 填在哪里说死了。填别的数行不行，第 6 题追问。

一个反例。给除以 5 余 3 的数标 1，别的标 0。它只看余数，可是不能乘：3 标 1，而${3\times3=9}$除以 5 余 4，标 0。想直接单挑出一种余数，标法就乘不起来。

边界情况：${q=1}$时，每个整数都和 1 互素，特征标只有一个，处处是 1。${q=2}$时也只有一个，奇数标 1，偶数标 0。

::anchor{id="thm-character-values"}
**定理**　设$\chi$是模$q$的特征标，$n$和$q$互素。则${\chi(n)^{\varphi(q)}=1}$，其中$\varphi$是欧拉函数（Euler's totient function）。所以${|\chi(n)|=1}$，${\overline{\chi(n)}=\frac1{\chi(n)}}$。把每个值都换成共轭复数（complex conjugate），得到的$\bar\chi$也是模$q$的特征标。

:::proof
**证明**：由[欧拉定理](lesson:math.abstract-algebra.cosets-lagrange#thm-euler)，${n^{\varphi(q)}\equiv1\pmod q}$。两边取$\chi$，左边是$\chi(n)^{\varphi(q)}$，右边是${\chi(1)=1}$。

所以$|\chi(n)|$的$\varphi(q)$次方是 1，它是正数，只能是 1。于是${\chi(n)\overline{\chi(n)}=|\chi(n)|^2=1}$。乘积的共轭等于共轭的乘积，0 的共轭是 0，所以$\bar\chi$也满足那三条。
:::

读法：标的数要么是 0，要么是一个单位根。

::anchor{id="def-principal-character"}
和$q$互素的整数都标$1$、其余都标$0$，这个特征标叫作模$q$的:term[主特征标]{id="math.number-theory.principal-character"}（principal character），记作$\chi_0$。

每个模数都有一个主特征标。它什么也不区分，只说一句「互素」。

1837 年，狄利克雷（Peter Gustav Lejeune Dirichlet）用这些标法研究素数。他的论文里没有「特征标」这个词，单位根是一个个写出来的。这个词是后来从高斯那里借来的。表示论里也有:term[特征标]{id="math.representation-theory.character"}，这里的标法可以看成它最简单的情形。

### 恰好$\varphi(q)$个

模 5 有四个特征标，1 到 4 也正好四个数。这不是碰巧。

::anchor{id="thm-character-count"}
**定理**　设$q$是正整数。模$q$的:term[狄利克雷特征标]{id="math.number-theory.dirichlet-character"}恰好有$\varphi(q)$个。

:::proof
**证明**：由第（一）（三）条，特征标由它在单位群（group of units）$\Z_q^\times$上的值定死。这些值不是 0，还保持乘法。

反过来，设$h$给$\Z_q^\times$的每个元素配一个非零复数，保持乘法。在别的剩余类（residue class）上补 0，就得到一个特征标。只要查第（二）条。两个因数里有一个和$q$不互素，积也不互素，两边就都是 0。

所以要数的是这样的$h$。${\varphi(q)=1}$时，只有${h(1)=1}$一个。下面设${\varphi(q)>1}$。

$\Z_q^\times$是有限阿贝尔群（abelian group）。由[有限阿贝尔群的结构定理](lesson:math.abstract-algebra.finite-abelian-groups#thm-finite-abelian)，它同构（isomorphic）于${\Z_{c_1}\times\cdots\times\Z_{c_s}}$，并且${c_1c_2\cdots c_s=\varphi(q)}$。

第$j$个分量是 1、其余分量是 0 的那个元素，记作$g_j$。每个元素都写得成${g_1^{u_1}g_2^{u_2}\cdots g_s^{u_s}}$。指数$u_j$除以$c_j$的余数，由元素定死。

记${w_j=h(g_j)}$。$g_j$的$c_j$次方是单位元，所以${w_j^{c_j}=1}$。而且$h$由这些$w_j$定死：

$$
h\bigl(g_1^{u_1}\cdots g_s^{u_s}\bigr)=w_1^{u_1}\cdots w_s^{u_s}.
$$

反过来，每个$w_j$任取一个$c_j$次单位根，用上式规定$h$。$u_j$换成${u_j+c_j}$，右边不变，所以规定得通。指数相加，值就相乘，所以$h$保持乘法。

$c_j$次单位根[恰有$c_j$个](lesson:math.complex-analysis.complex-roots#thm-nth-roots)。取法一共有${c_1c_2\cdots c_s=\varphi(q)}$种，不同的取法给出不同的$h$。
:::

读法：把乘法群拆成几只轮子，每只轮子挑一个单位根，互不相干。

::anchor{id="thm-characters-separate"}
**推论（分得开）**　设整数$a$和$q$互素，$a$除以$q$的余数不是 1（${q>1}$）。则有模$q$的特征标$\chi$，使${\chi(a)\ne1}$。

:::proof
**证明**：照上面写${a=g_1^{u_1}\cdots g_s^{u_s}}$。它不是单位元，所以有一个$c_j$不整除$u_j$。取${w_j=e^{2\pi i/c_j}}$，别的$w$都取 1。这时${\chi(a)=e^{2\pi iu_j/c_j}\ne1}$。
:::

读法：特征标够用。两个不同的互素的类，总有一个特征标给它们标得不一样。

### 加起来，大多是 0

回头看模 5 的表，横着加，竖着加。横着看，第一行加起来是 4，另外三行都是 0。竖着看，余 1 的那一列加起来是 4，余 2、3、4 的三列都是 0。

::anchor{id="thm-character-orthogonality"}
**定理（正交关系，orthogonality relations）**　设$q$是正整数。（一）设$\chi$是模$q$的:term[特征标]{id="math.number-theory.dirichlet-character"}，则$\sum_{n=1}^q\chi(n)$在$\chi$是:term[主特征标]{id="math.number-theory.principal-character"}时等于$\varphi(q)$，否则等于$0$。（二）设$n$是整数，则对模$q$的全部特征标求和，$\sum_\chi\chi(n)$在${n\equiv1\pmod q}$时等于$\varphi(q)$，否则等于$0$。

:::proof
**证明**：（一）主特征标的和，就是数互素的数有几个。设$\chi$不是主特征标，和记作$T$。取$b$和$q$互素，使${\chi(b)\ne1}$。

$b$有逆元，所以$n$跑遍各个剩余类时，$bn$也跑遍。于是

$$
\chi(b)T=\sum_{n=1}^q\chi(bn)=T.
$$

${\chi(b)\ne1}$，只能${T=0}$。

（二）${n\equiv1}$时，每一项都是 1，由上面的定理一共$\varphi(q)$项。$n$和$q$不互素时，每一项都是 0。

剩下的情形，$n$互素而不余 1。和仍记作$T$。由[分得开的推论](lesson:math.number-theory.dirichlet-characters#thm-characters-separate)，有特征标$\psi$使${\psi(n)\ne1}$。

两个特征标逐点相乘，还是特征标。$\chi$跑遍全部特征标时，$\psi\chi$也跑遍，因为乘$\bar\psi$就换得回来。所以${\psi(n)T=\sum_\chi(\psi\chi)(n)=T}$，又得${T=0}$。
:::

读法：不管横着加还是竖着加，除了一种特殊情形，都正好抵消。竖着加的样子，画在后面的「几何图像」里。

第（二）条能挑出余 1 的数。要挑别的类，先除以$a$，把它变成余 1。

::anchor{id="thm-pick-class"}
**定理（挑出一个剩余类）**　设整数$a$和$q$互素，$n$是整数。则对模$q$的全部特征标求和，$\frac1{\varphi(q)}\sum_\chi\overline{\chi(a)}\chi(n)$在${n\equiv a\pmod q}$时等于$1$，否则等于$0$。

:::proof
**证明**：取$a'$使${aa'\equiv1\pmod q}$。那么${\chi(a)\chi(a')=1}$，所以${\overline{\chi(a)}=\chi(a')}$。求和号里就是$\chi(a'n)$。

由正交关系的（二），和不是 0，恰好在${a'n\equiv1}$的时候。两边乘$a$，就是${n\equiv a}$。
:::

读法：前面说过，单挑一类的标法不能乘。可是它是几个能乘的标法各乘一个系数，再加起来。

狄利克雷要的就是这个。他想证明每个互素的剩余类里都有无穷多个素数。欧拉的办法只对付得了能乘的标法，互素的类不止一个时，单挑一类的又偏偏不能乘。这条定理在两边之间架了一座桥，例 1 从桥上走一趟，挑出 100 以内除以 8 余 3 的素数。

$a$和$q$互素这个条件去不掉。不互素时，每个$\overline{\chi(a)}$都是 0，整个和总是 0，什么也挑不出来。

正交关系加的是整整一圈。从半路加到半路，和也走不远。

::anchor{id="thm-character-partial-sum"}
**定理**　设$\chi$是模$q$的特征标，不是主特征标。则任取连续若干个整数，$\chi$在它们上面的值之和，绝对值不超过$\frac{\varphi(q)}2$，当然也不超过$q$。

:::proof
**证明**：连续$q$个整数正好每个余数一次，和是 0。所以每满$q$个就扔掉，只剩不到$q$个。

设剩下的里面，和$q$互素的有$k$个。每个值的绝对值是 1，由三角不等式（triangle inequality），和的绝对值不超过$k$。

往后补满$q$个，补上的那一段里互素的有$\varphi(q)-k$个。两段的和正好相反，所以绝对值也不超过$\varphi(q)-k$。$k$和$\varphi(q)-k$里，较小的那个不超过$\frac{\varphi(q)}2$。
:::

例如模 4 的$\chi_4$，从 1 起累加，总是 1、1、0、0 地转。主特征标就不同，它只加不减，越加越大。

读法：哪怕加上一百万项，和也被一个只看$q$的数管住。有了它，第 7 题的$S$就收敛，见[大$O$记号与分部求和](lesson:math.number-theory.partial-summation#thm-dirichlet-test)里的狄利克雷判别法，这里只是旁白。

### 只用正负号

模 5 的表里，第三行没有虚数。

::anchor{id="def-real-character"}
值都是实数的特征标，叫作实特征标（real character）。这时它的值只有$1$、$-1$、$0$。

最后一句是因为非零的值绝对值都是 1。:term[主特征标]{id="math.number-theory.principal-character"}也是实的。不是实的:term[特征标]{id="math.number-theory.dirichlet-character"}，和它的共轭不同，两个两个地出现。

模 5 的第三行，1 和 4 标$1$，2 和 3 标$-1$。模 5 的平方也正好是 1 和 4。

::anchor{id="thm-real-mod-prime"}
**定理**　设$p$是奇素数。模$p$的实特征标恰有两个：主特征标，和:term[勒让德符号]{id="math.number-theory.legendre-symbol"}（Legendre symbol）${\chi(n)=\left(\frac np\right)}$。

:::proof
**证明**：由[模素数的单位群是循环群的定理](lesson:math.abstract-algebra.finite-abelian-groups#thm-prime-units-cyclic)，有一个$g$，它的各次幂走遍$\Z_p^\times$。所以特征标由$\chi(g)$定死。实特征标的$\chi(g)$只能是$1$或$-1$，至多两个。

$\left(\frac np\right)$[保持乘法，只看余数](lesson:math.number-theory.quadratic-residues#thm-legendre-multiplicative)，在$p$的倍数处是 0。所以它是实特征标。[非剩余占一半](lesson:math.number-theory.quadratic-residues#thm-half-residues)，它取得到$-1$，就不是主特征标。两个都有了。
:::

读法：模一个奇素数，只用正负号，又要能乘。除了全标 1，就只剩「是不是平方」这一种。勒让德符号不是谁随手规定的，是被逼出来的。

模数是合数，就不止一个了。看模 8。1、3、5、7 的平方除以 8 都余 1，所以每个值的平方都是 1，特征标全是实的。

3 和 5 各标 1 或$-1$，随便挑。${3\times5=15}$余 7，所以 7 标两个数的积：

| $n$除以 8 的余数 | 1 | 3 | 5 | 7 |
| --- | --- | --- | --- | --- |
| $\chi_0$ | $1$ | $1$ | $1$ | $1$ |
| $\chi_{-4}$ | $1$ | $-1$ | $1$ | $-1$ |
| $\chi_8$ | $1$ | $-1$ | $-1$ | $1$ |
| $\chi_{-8}$ | $1$ | $1$ | $-1$ | $-1$ |

后三行的名字，是:term[克罗内克符号]{id="math.number-theory.kronecker-symbol"}（Kronecker symbol）${\chi_D(n)=\left(\frac Dn\right)}$的记号。拿${D=8}$、${n=3}$查一格：${\left(\frac83\right)=\left(\frac23\right)=-1}$，和表里对得上。$\chi_{-4}$照余数看，就是前面的$\chi_4$。

现在有一个猜想。实特征标是不是都是克罗内克符号？差一点。先得把多余的东西去掉。

### 模数里掺了水

上面那张表，$\chi_{-4}$那一行其实只看$n$除以 4 的余数。说它是模 8 的，没有错，可是 8 里面掺了水。

为什么要管这个？后面会证，每个特征标都来自一个没掺水的，至多再多标几个 0。认清了没掺水的，就认清了全部。

路分三步。先证水总拧得干，而且只拧得出一种结果。再把模数拆成素数幂，一份一份地看。最后和判别式对数目。

再看模 12 的一个。拿$\chi_4$来，把 3 的倍数改标 0。

| $n$ | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| $\chi_4$ | $1$ | $0$ | $-1$ | $0$ | $1$ | $0$ | $-1$ | $0$ | $1$ | $0$ | $-1$ | $0$ |
| 改过的 | $1$ | $0$ | $0$ | $0$ | $1$ | $0$ | $-1$ | $0$ | $0$ | $0$ | $-1$ | $0$ |

改过的是模 12 的:term[特征标]{id="math.number-theory.dirichlet-character"}，不再是模 4 的。可是凡不是 0 的地方，它仍旧只看除以 4 的余数。12 里真正管用的只有 4。

::anchor{id="def-induced-character"}
设正整数$d$整除$q$，$\psi$是模$d$的特征标。规定$\chi(n)$在$n$和$q$互素时等于$\psi(n)$，不互素时等于$0$。$\chi$是模$q$的特征标，说它由$\psi$诱导（induced）。

怎样看出一个特征标掺没掺水？先要一个小引理：余数换成更大模数的互素的代表，总办得到。

::anchor{id="thm-coprime-lift"}
**引理**　设正整数$d$整除$q$，整数$a$和$d$互素。则有整数$n$，使${n\equiv a\pmod d}$，并且$n$和$q$互素。

:::proof
**证明**：看$q$的素因数里，既不整除$d$又不整除$a$的那些。把它们全乘起来，积记作$t$，一个也没有就取 1。取${n=a+dt}$。

任取$q$的一个素因数$p$，要证它不整除$n$。分三种情形。

- $p$整除$d$。这时它不整除$a$，而$dt$是它的倍数。
- $p$整除$a$，不整除$d$。这时它也不整除$dt$。
- $p$两个都不整除。这时它整除$t$，却不整除$a$。

每一种里，$a$和$dt$都恰好有一个是$p$的倍数，和就不是。
:::

::anchor{id="thm-induced-test"}
**定理（掺水的判据）**　设$\chi$是模$q$的特征标，正整数$d$整除$q$。$\chi$由模$d$的某个特征标$\psi$诱导，当且仅当对每个和$q$互素、又满足${n\equiv1\pmod d}$的整数$n$，都有${\chi(n)=1}$。这时$\psi$只有一个。

:::proof
**证明**：先设$\chi$由$\psi$诱导。对这样的$n$，${\chi(n)=\psi(n)=\psi(1)=1}$。

反过来，设右边的条件成立，来造$\psi$。设$a$和$d$互素。照引理取一个$n$作代表，规定${\psi(a)=\chi(n)}$。$a$和$d$不互素时，规定${\psi(a)=0}$。

要查换一个代表$n'$行不行。取$m$，使${n'm\equiv1\pmod q}$。两个代表模$d$同余，所以${nm\equiv1\pmod d}$，由条件，${\chi(nm)=1}$。

而${\chi(n'm)=1}$，约去$\chi(m)$，得${\chi(n)=\chi(n')}$。规定得通。

两个数的代表相乘，就是积的代表。所以$\psi$保持乘法，是模$d$的特征标，$\chi$由它诱导。

最后，由引理，$\psi$在互素处的值都由$\chi$定死，所以只有一个。
:::

读法：和模数互素、除以$d$余 1 的数全标 1，模数就可以换成$d$。$d$是 1 时，每个整数都算余 1。

::anchor{id="thm-smallest-modulus"}
**定理**　设$\chi$是模$q$的特征标。在$q$的因数里，使$\chi$由模$d$的特征标诱导的最小的$d$记作$f$。则别的这样的$d$都是$f$的倍数。

:::proof
**证明**：设$d_1$、$d_2$都行，证明最大公因数${g=\gcd(d_1,d_2)}$也行。证了它就够了：$\gcd(f,d)$也行，又不小于$f$，只能等于$f$。

用掺水的判据。设$n$和$q$互素，${n\equiv1\pmod g}$。要证$n$标 1。

我们要一个中间的数，对$d_1$看像 1，对$d_2$看像$n$。由贝祖等式（Bézout's identity），有整数$u$、$v$使${n-1=ud_1+vd_2}$。取

$$
m=1+ud_1=n-vd_2.
$$

$m$除以$d_1$余 1，所以和$d_1$互素。它又和$n$模$d_2$同余，所以和$d_2$也互素。两个因数的最小公倍数记作$l$，它整除$q$，$m$和它互素。由引理，有和$q$互素的$m'$，使${m'\equiv m\pmod l}$。

现在用上$d_1$：${m'\equiv1\pmod{d_1}}$，所以${\chi(m')=1}$。再用上$d_2$：${m'\equiv n\pmod{d_2}}$，所以${\chi(n)=\chi(m')}$。于是${\chi(n)=1}$。
:::

::anchor{id="def-conductor"}
设$\chi$是模$q$的特征标。使$\chi$由模$d$的特征标诱导的最小正整数$d$（$d$整除$q$），叫作$\chi$的:term[导子]{id="math.number-theory.character-conductor"}（conductor）。

::anchor{id="def-primitive-character"}
导子恰好等于$q$的模$q$的特征标，叫作:term[本原特征标]{id="math.number-theory.primitive-character"}（primitive character）。

读法：导子是把水拧干以后剩下的模数。本原，就是一滴水也没有。

例如上面改过的那个，模数是 12，导子是 4，不是本原的。$\chi_4$作为模 4 的特征标是本原的。它不能由更小的模诱导，因为模 1、模 2 的特征标处处只标 1 或 0。

边界情况：:term[主特征标]{id="math.number-theory.principal-character"}的导子是 1，因为它由模 1 的特征标诱导。所以${q>1}$时，主特征标不是本原的。模 2 只有主特征标，一个本原的也没有。

::anchor{id="thm-primitive-inducer"}
**推论**　每个特征标$\chi$，恰由一个本原特征标诱导。这个本原特征标的模数，就是$\chi$的导子。

:::proof
**证明**：导子记作$f$，诱导出$\chi$的那个模$f$的特征标记作$\psi$。假如$\psi$又能由模更小的特征标诱导，$\chi$也就能由它诱导，和$f$最小矛盾。所以$\psi$是本原的。

再设$\chi$由模$d$的本原特征标$\psi'$诱导。由上面的定理，$f$整除$d$。

任取和$d$互素的$n$，除以$f$余 1。由引理，有和$q$互素的$n'$，使${n'\equiv n\pmod d}$。它除以$f$也余 1，所以${\psi'(n)=\chi(n')=1}$。

由判据，$\psi'$能由模$f$的特征标诱导。它是本原的，所以${d=f}$。模$f$的只有一个，所以${\psi'=\psi}$。
:::

### 一个素数一个素数地看

模数是几个素数幂的积，特征标也跟着拆开。先拿模 12 改过的那一个试，12 是 4 乘 3。

把 11 换成 7 乘 5，积 35 除以 12 余 11。7 和 11 除以 4 都余 3，7 除以 3 余 1。5 反过来，它和 11 除以 3 都余 2，5 除以 4 余 1。

所以 11 标的数，是 7 标的$-1$乘 5 标的 1。前一份只管模 4，就是$\chi_4$。后一份只管模 3，是模 3 的:term[主特征标]{id="math.number-theory.principal-character"}，水全掺在这里。

::anchor{id="thm-character-factor"}
**定理（按互素的模数拆开）**　设${q=q_1q_2}$，正整数$q_1$、$q_2$互素。模$q$的每个:term[特征标]{id="math.number-theory.dirichlet-character"}$\chi$，都恰有一种写法${\chi=\chi_1\chi_2}$，$\chi_1$、$\chi_2$分别是模$q_1$、模$q_2$的特征标。并且$\chi$是实的，当且仅当$\chi_1$、$\chi_2$都是实的；$\chi$是:term[本原特征标]{id="math.number-theory.primitive-character"}，当且仅当$\chi_1$、$\chi_2$都是。

:::proof
**证明**：先看写法。对整数$n$，用[中国剩余定理](lesson:math.abstract-algebra.direct-products#thm-crt-congruence)（Chinese remainder theorem）取两个整数，满足

$$
n_1\equiv n\pmod{q_1},\quad n_1\equiv1\pmod{q_2};\qquad n_2\equiv1\pmod{q_1},\quad n_2\equiv n\pmod{q_2}.
$$

那么${n\equiv n_1n_2\pmod q}$。

规定${\chi_1(n)=\chi(n_1)}$，${\chi_2(n)=\chi(n_2)}$。$n_1$总和$q_2$互素。所以它和$q$互素，恰好是$n$和$q_1$互素。

可见$\chi_1$是模$q_1$的特征标。$\chi_2$也一样，而且${\chi=\chi_1\chi_2}$。

写法只有一种。假如${\chi=\psi_1\psi_2}$，那么${\chi(n_1)=\psi_1(n_1)\psi_2(1)=\psi_1(n)}$。所以$\psi_1$就是$\chi_1$，另一个同理。

两个因子的值，都是$\chi$的值，所以$\chi$是实的，它们也是。反过来，实数相乘还是实数。

再看本原。假如有一个因子不是本原的，不妨设是$\chi_1$，它由模$d_1$的特征标诱导，${d_1<q_1}$。任取和$q$互素、除以$d_1q_2$余 1 的数，两个因子都给它标 1，$\chi$也标 1。由[掺水的判据](lesson:math.number-theory.dirichlet-characters#thm-induced-test)，$\chi$不是本原的。

反过来，设$\chi$不是本原的。它的:term[导子]{id="math.number-theory.character-conductor"}是$q$的真因数，就整除某个$\frac qp$，$p$是素数。所以和$q$互素、除以$\frac qp$余 1 的数全标 1。$p$整除两个因子的模数之一，不妨设它整除$q_1$。

任取和$q_1$互素的$m$，除以$\frac{q_1}p$余 1。照前面取$m_1$，它和$m$模$q_1$同余，除以另一个模数余 1。它除以$\frac{q_1}p$、除以$q_2$都余 1，这两个数又互素，所以它除以$\frac qp$也余 1。

于是${\chi_1(m)=\chi(m_1)=1}$。由判据，$\chi_1$不是本原的。
:::

读法：每个素数幂各管各的。要整个没有掺水，每一份都不能掺水。

下面只管实的。模一个素数幂，实的本原特征标有几个？

::anchor{id="thm-real-prime-power"}
**定理**　设$k$是正整数。（一）设$p$是奇素数。模$p^k$的实的本原特征标，在${k=1}$时恰有一个，就是:term[勒让德符号]{id="math.number-theory.legendre-symbol"}$\left(\frac np\right)$；${k\ge2}$时一个也没有。（二）模$2^k$的实的本原特征标，在${k=2}$时恰有一个，在${k=3}$时恰有两个，对别的$k$一个也没有。

:::proof
**证明**：（一）${k=1}$时，模$p$的实特征标只有两个。主特征标的导子是 1。勒让德符号不是主特征标，不由模 1 诱导，$p$又没有别的真因数，所以它是本原的。

设${k\ge2}$，$\chi$是模$p^k$的实特征标。模$p^k$的剩余类里，除以$p$余 1 的有${m=p^{k-1}}$个。它们相乘还余 1，逆元也余 1，组成一个$m$个元素的群。

任取其中一个$n$，${n^m\equiv1\pmod{p^k}}$。$m$是奇数，所以

$$
n\equiv n^{m+1}=\Bigl(n^{\frac{m+1}2}\Bigr)^2\pmod{p^k}.
$$

$n$是平方，标的数就是 1 或$-1$的平方，等于 1。由判据，$\chi$由模$p$的特征标诱导，不是本原的。

（二）${k=1}$时只有主特征标。${k=2}$时，3 标 1 或$-1$。标 1 的是主特征标。标$-1$的是$\chi_{-4}$，它是本原的。

${k=3}$时，四个特征标都是实的，见上面模 8 的表。$\chi_0$和$\chi_{-4}$看模 4 就够。另外两个，${\chi(5)=-1}$，可是 5 除以 4 余 1。所以它们不由模 4 诱导，也不由模 2、模 1 诱导，是本原的。

设${k\ge4}$。我们证明，除以 8 余 1 的数，在模$2^k$里全是平方。

先数${x^2\equiv1\pmod{2^k}}$的解。$x$是奇数，$2^k$整除$(x-1)(x+1)$。两个因数是相邻的偶数，有一个只含一个 2，另一个就是$2^{k-1}$的倍数。

所以解只能是$\pm1$和${2^{k-1}\pm1}$。反过来，对这四个数，一个因数是$2^{k-1}$的倍数，另一个是偶数，积是$2^k$的倍数。${k\ge4}$，它们两两不同余，所以恰有四个解。

$\Z_{2^k}^\times$有$2^{k-1}$个元素，平方是它到自己的同态（homomorphism），核（kernel）有 4 个元素。由[同态基本定理](lesson:math.abstract-algebra.isomorphism-theorems#thm-first-isomorphism)，平方恰有$2^{k-3}$个。

奇数的平方除以 8 余 1。模$2^k$的剩余类里，除以 8 余 1 的也恰有$2^{k-3}$个。两边一样多，所以它们全是平方。

实特征标在平方处标 1，所以在除以 8 余 1 的数上全标 1。由判据，它由模 8 的特征标诱导，不是本原的。
:::

读法：只用正负号，又不掺水，模数里每个奇素数至多出现一次。2 要么不出现，要么出现两次或三次。

去掉「实的」就不对了。模 9 有$\varphi(9)=6$个特征标。给 2 标$e^{2\pi i/6}$的那个就是本原的，因为 4 除以 3 余 1，标的却不是 1。

### 恰好是克罗内克符号

:term[克罗内克符号]{id="math.number-theory.kronecker-symbol"}$\chi_D$只看除以$|D|$的余数，保持乘法，在和$D$不互素处是 0。这正是[克罗内克符号只看余数的定理](lesson:math.number-theory.quadratic-reciprocity#thm-discriminant-character)。所以把它照余数推广到全体整数，它就是模$|D|$的一个实:term[特征标]{id="math.number-theory.dirichlet-character"}。

它也可能掺水。$\chi_{-12}$和$\chi_{-3}$就是一例。对不是 3 的奇素数$p$，${\left(\frac{-12}p\right)=\left(\frac{-3}p\right)}$，因为 4 是平方。所以$\chi_{-12}$由$\chi_{-3}$诱导，12 里掺了一个 4。

::anchor{id="def-fundamental-discriminant"}
满足下面两条之一的整数$D$，叫作:term[基本判别式]{id="math.number-theory.fundamental-discriminant"}（fundamental discriminant）：$D$除以 4 余 1，${D\ne1}$，并且不被任何大于 1 的平方数整除；或者${D=4t}$，$t$除以 4 余 2 或余 3，并且$t$不被任何大于 1 的平方数整除。

例如$-3$、$-4$、5、8、$-8$、12 都是。负数的余数也取 0 到 3：$-3$除以 4 余 1，$-1$除以 4 余 3。$-12$不是，因为它的$t$是$-3$，除以 4 余 1。20 也不是，它的$t$是 5。

读法：$D$抽掉一个大于 1 的平方数，剩下的就不再除以 4 余 0 或余 1。有的书把 1 也算进来，这里不算，因为 1 是平方数，$\chi_1$没有规定过。

::anchor{id="thm-real-primitive"}
**定理（实的本原特征标）**　设$D$是基本判别式。则$\chi_D$是模$|D|$的实的:term[本原特征标]{id="math.number-theory.primitive-character"}。反过来，设${q>1}$，则模$q$的每个实的本原特征标，都恰好等于一个$\chi_D$，其中$D$是基本判别式，${|D|=q}$。

:::proof
**证明**：分三步。先证$\chi_D$本原，再数两边各有几个。

**第一步**。假如这个特征标不是本原的，:term[导子]{id="math.number-theory.character-conductor"}就整除某个$\frac{|D|}p$，$p$是$D$的素因数。那么和$D$互素、除以$\frac{|D|}p$余 1 的数全标 1。所以对每个$p$，找一个这样的数$n$，使${\chi_D(n)=-1}$，就证完了。

对正整数$n$，用[克罗内克符号只看余数的定理](lesson:math.number-theory.quadratic-reciprocity#thm-discriminant-character)证明里的两个式子。$D$是奇数时，${\chi_D(n)=\left(\frac n{|D|}\right)}$。$D$是偶数时，写${|D|=2^sb}$，$b$是正奇数。这时对正奇数$n$，

$$
\chi_D(n)=\left(\frac{\pm1}n\right)\left(\frac2n\right)^s\left(\frac bn\right),
$$

其中$\pm$是$D$的正负号，右边都是:term[雅可比符号]{id="math.number-theory.jacobi-symbol"}（Jacobi symbol）。

先拿${D=12}$走一遍，这时${s=2}$，${b=3}$。前两项都是 1，只看第三项。

- ${p=3}$，要一个除以 4 余 1 的数。取 65，它除以 3 余 2。同一个证明的末尾算过，翻转不变号，${\left(\frac3{65}\right)=\left(\frac23\right)=-1}$。
- ${p=2}$，要一个除以 6 余 1 的数。取 7，它除以 4 余 3。3 和 7 都除以 4 余 3，翻转变号，${\left(\frac37\right)=-\left(\frac13\right)=-1}$。

一般的$D$也这样挑，正整数$n$都由中国剩余定理取到。

**$p$是奇素数**。基本判别式里$p$只出现一次，记${|D|=pc}$。取$n$除以$8c$余 1，除以$p$余一个非剩余。

- $D$是奇数时，要算$\left(\frac np\right)$乘$\left(\frac nc\right)$。前者是$-1$，后者是 1。
- $D$是偶数时，$n$除以 8 余 1，前两项都是 1。第三项翻转不变号，等于${\left(\frac nb\right)=-1}$。

**${p=2}$，${|D|=4b}$**。取$n$除以 4 余 3，除以$b$余 1，它除以$2b$就余 1。这时${s=2}$，中间一项是 1。

- ${D=4b}$时，$b$除以 4 余 3。第一项是 1，第三项翻转变号，等于${-\left(\frac nb\right)=-1}$。
- ${D=-4b}$时，$b$除以 4 余 1。第一项是$-1$，第三项翻转不变号，等于${\left(\frac nb\right)=1}$。

**${p=2}$，${|D|=8b}$**。取$n$除以 8 余 5，除以$b$余 1，它除以$4b$就余 1。第一项是 1，第二项是${(-1)^3=-1}$。第三项翻转不变号，是 1。

每种情形里，积都是$-1$。

**第二步**。数模$q$的实的本原特征标。把$q$分解成素数幂，每个素数幂各挑一个实的本原特征标，乘起来就是。依据是[按互素的模数拆开的定理](lesson:math.number-theory.dirichlet-characters#thm-character-factor)。

再由[素数幂的定理](lesson:math.number-theory.dirichlet-characters#thm-real-prime-power)，$q$是下面三种时才有。其中$b$是没有平方因数的正奇数：

- ${q=b}$（${b>1}$），有一个。
- ${q=4b}$，有一个。
- ${q=8b}$，有两个。

**第三步**。数${|D|=q}$的基本判别式。照定义，$q$也只能是这三种。

- ${q=b}$，${b>1}$。$b$和$-b$里恰有一个除以 4 余 1，有一个。
- ${q=4b}$，$D$是$\pm4b$。$b$和$-b$里恰有一个除以 4 余 3，有一个。
- ${q=8b}$，$D$是$\pm8b$。$2b$和$-2b$除以 4 都余 2，有两个。

有两个的时候，看它们给$-1$标几。由[一半与正负的推论](lesson:math.number-theory.quadratic-reciprocity#thm-discriminant-sign)，$\chi_{8b}$标 1，$\chi_{-8b}$标$-1$。两个特征标不同。

所以对每个$q$，不同的$D$给出不同的实的本原特征标，两边又一样多。每个实的本原特征标，都恰好等于一个$\chi_D$。
:::

读法：标法只用正负号，只看余数，能乘，没有掺水。那它就在说某个$D$是不是平方，没有别的来历。

「实的」和「本原」都去不掉。模 5 给 2 标$i$的是本原的，不是实的，当然不是$\chi_D$。

前面模 12 改过的那一个是实的，不是本原的。绝对值是 12 的基本判别式只有 12 一个，$\chi_{12}$在 11 处标$1$，它标$-1$，不是同一个。

合起来，每个实特征标都看得清楚了。不是:term[主特征标]{id="math.number-theory.principal-character"}的，都是某个$\chi_D$再把几个素数的倍数改标 0。[二次互反律](lesson:math.number-theory.quadratic-reciprocity)说，$D$是不是平方，由余数决定。这里反过来：由余数决定、又能乘的正负号，除了全标 1 的，都这样得来。

欧拉那个乘积里的$\chi_4$，就是$\chi_{-4}$。它在问：$-1$是不是模这个素数的平方。分母里有 4，是因为答案看除以 4 的余数。

乘积确实等于$\frac\pi4$。这是定理，这里不证，要学过[等差数列里的素数](lesson:math.number-theory.primes-in-progressions)以后才说得清。

## 几何图像

![四行四列的箭头。每行是模 5 的一个特征标，自上而下 2 标 1、i、负 1、负 i；每列是一个余数，自左而右 1、2、3、4。每格画一个长度相同的箭头，指向所标的复数：1 朝右，i 朝上，负 1 朝左，负 i 朝下。最下面一行把同一列的四个箭头首尾相接：余 1 的一列接成一条向右的长线，长度是 4；余 2 的一列绕一个正方形回到起点；余 3 的一列也绕一个正方形，方向相反；余 4 的一列向右向左各走两次，回到起点](characters-mod-five.svg)

一行是模 5 的一个:term[特征标]{id="math.number-theory.dirichlet-character"}，一列是一个余数。每个箭头长 1，指向标的那个复数：1 朝右，$i$朝上，$-1$朝左，$-i$朝下。

最下面一行，把同一列的四个箭头首尾接起来。余 2 和余 3 的两列各绕一个方框，回到起点。余 4 的一列来回走两趟，也回到起点，图里把四步错开画了。

只有余 1 的一列一直往右，走了 4 步。四张标法叠在一起，再除以 4，就只有这一类留得下来。

## 例题

### 例 1　把一类素数挑出来

1837 年狄利克雷要证明，像除以 8 余 3 的素数有无穷多个。能乘的标法，才能像欧拉那样一次划掉一个素数。所以他先要把「余 3」改写成这样的标法。

写出这个改写。再拿它数一数，100 以内这样的奇素数有几个。

**为什么想到这么做**：单挑一类的标法不能乘，但它是模 8 四个:term[特征标]{id="math.number-theory.dirichlet-character"}的组合。每个特征标前面的系数，是它在 3 处的值的共轭，再除以 4。

**推导**：模 8 的四个特征标都是实的，不用管共轭。照讲解里的表，它们在 3 处依次是 1、$-1$、$-1$、1。所以

$$
\frac14\bigl(\chi_0(n)-\chi_{-4}(n)-\chi_8(n)+\chi_{-8}(n)\bigr)
$$

在$n$除以 8 余 3 时是 1，别处是 0。查两格：余 3 时是${\frac14(1+1+1+1)=1}$，余 5 时是${\frac14(1-1+1-1)=0}$。

现在对 100 以内的 24 个奇素数加起来，每个特征标单独加。

- $\chi_0$：24 个全标 1，和是 24。
- $\chi_{-4}$：除以 4 余 1 的 11 个，余 3 的 13 个，和是$-2$。
- $\chi_8$：除以 8 余 1、7 的 11 个，余 3、5 的 13 个，和是$-2$。
- $\chi_{-8}$：除以 8 余 1、3 的 12 个，余 5、7 的 12 个，和是$0$。

所以个数是${\frac14(24+2+2+0)=7}$。真的去数，是 3、11、19、43、59、67、83。

**这个结果意味着什么**：7 个里，:term[主特征标]{id="math.number-theory.principal-character"}出了${\frac{24}4=6}$，这是四类平分的份额。另外三个特征标正负相抵，合起来只添了 1。

狄利克雷的路子就在这里。只要证明除了主特征标，别的都掀不起大浪，每一类里就都少不了素数。难的是证这句「掀不起大浪」。

### 例 2　模 15 的八张表

模 15 有${\varphi(15)=8}$个特征标。先猜一猜，真正要用到 15、不能换成更小模数的，占多少？逐个求出:term[导子]{id="math.number-theory.character-conductor"}。再把里面实的都认出来，各是哪个判别式的:term[克罗内克符号]{id="math.number-theory.kronecker-symbol"}？

**为什么想到这么做**：3 和 5 互素，模 15 的特征标都是模 3 的乘模 5 的。模 3 只有两个，模 5 的四个讲解里列过。两两配对，每一份掺没掺水，一眼看得出。

**推导**：模 3 有两个。一个是:term[主特征标]{id="math.number-theory.principal-character"}，导子 1。另一个是$\left(\frac n3\right)$，导子 3。模 5 的四个里，主特征标的导子是 1，另外三个的导子都是 5，因为 5 的真因数只有 1。

乘起来以后，导子也相乘。因为每一份都换得成诱导它的:term[本原特征标]{id="math.number-theory.primitive-character"}。由[按互素的模数拆开的定理](lesson:math.number-theory.dirichlet-characters#thm-character-factor)，本原的乘本原的，还是本原的。

| | 模 5 的主特征标 | 模 5 的另外三个 |
| --- | --- | --- |
| 模 3 的主特征标 | 1 | 5、5、5 |
| $\left(\frac n3\right)$ | 3 | 15、15、15 |

所以 8 个里，只有 3 个真要用到 15。

再看实的。模 3 的两个都是实的，模 5 的有两个是实的，所以一共 4 个。导子是 1 的是主特征标，另外三个的导子是 3、5、15。

绝对值是 3、5、15 的:term[基本判别式]{id="math.number-theory.fundamental-discriminant"}，各只有一个：$-3$、5、$-15$。所以它们依次由$\chi_{-3}$、$\chi_5$诱导，最后一个就是$\chi_{-15}$。

拿 2 验一下。${\left(\frac23\right)=-1}$，${\left(\frac25\right)=-1}$，积是$1$。而$-15$除以 8 余 1，照克罗内克符号的规定，${\chi_{-15}(2)=1}$，对得上。

**这个结果意味着什么**：八张表看着都是 15 列，其中五张抄的是更小的表。认清了这一点，15 自己带来的新东西只有三张，里面用正负号写成的只有一张。

## 常见误区

- 「模$q$的:term[特征标]{id="math.number-theory.dirichlet-character"}，:term[导子]{id="math.number-theory.character-conductor"}就是$q$。」不一定。模 8 的$\chi_{-4}$，导子是 4。模数是一张表写了多宽，导子是它真正要多宽。
- 「实特征标就是:term[勒让德符号]{id="math.number-theory.legendre-symbol"}。」模数是奇素数时，除了:term[主特征标]{id="math.number-theory.principal-character"}，确实是。模 8 的三个不是主特征标的，没有一个是勒让德符号，因为勒让德符号的底是奇素数。
- 「特征标就是环（ring）的:term[特征]{id="math.abstract-algebra.characteristic"}（characteristic）。」这是两回事。环的特征是一个数，例如模 5 的剩余类里，1 自己加 5 次得 0，特征是 5。特征标是一个函数，模 5 的有四个。
