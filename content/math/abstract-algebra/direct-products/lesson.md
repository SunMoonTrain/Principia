---
id: math.abstract-algebra.direct-products
title: |
  群的直积与中国剩余定理
goal: |
  会判断群能否分解成直积，用中国剩余定理把循环群分解成直积，并解一次同余方程组。
prerequisites: [math.abstract-algebra.isomorphism-theorems, math.abstract-algebra.cyclic-groups]
minutes: 103
summary: |
  模数两两互素时，$\Z_{n_1\cdots n_k}\cong\Z_{n_1}\times\dots\times\Z_{n_k}$。
status: reviewed
---

## 这一节要回答的问题

《孙子算经》里有一道题：「今有物，不知其数。三三数之，剩二，五五数之，剩三，七七数之，剩二。问物几何？」三个余数换成别的，还找得到这样的数吗？

干支纪年把十个天干和十二个地支配在一起，却从来没有「甲丑年」。一边怎样配都行，一边有一半配不出来。差在哪里？

## 讲解

### 两样东西各算各的

干支有两个字，每过一年，两个字都往后挪一位。天干挪到癸，下一年回到甲。地支挪到亥，下一年回到子。两个字各转各的圈，谁也不管谁。

天干记作$\Z_{10}$的元素，甲是$[0]$，乙是$[1]$，依此类推。地支记作$\Z_{12}$的元素，子是$[0]$，丑是$[1]$。一年的干支就是一对类$([a]_{10},[b]_{12})$。过$k$年，两个分量各加$k$，在各自的:term[群]{id="math.abstract-algebra.group"}（group）里算。

::anchor{id="def-direct-product"}
设$G$、$H$是群。在笛卡儿积$G\times H$上规定${(g,h)(g',h')=(gg',hh')}$，得到的群叫作$G$与$H$的:term[直积]{id="math.abstract-algebra.direct-product"}（direct product），仍记作$G\times H$，$G$、$H$叫作它的因子。$k$个群的直积${G_1\times\dots\times G_k}$同样规定：元素是$(g_1,\dots,g_k)$，逐个分量相乘。

笛卡儿积（Cartesian product）就是全体有序对，见[笛卡儿积与关系](lesson:math.logic-sets.cartesian-product#def-cartesian-product)。这样规定的乘法确实成群。

:::proof
**证明**：积的两个分量各在自己的群里，所以积仍是$G\times H$的元素。结合律在每个分量里都成立，合起来也成立。

两个群的:term[单位元]{id="math.abstract-algebra.identity-element"}（identity element）配成一对，去乘$(g,h)$，左乘右乘都得$(g,h)$。所以这一对是$G\times H$的单位元。$(g,h)$的:term[逆元]{id="math.abstract-algebra.inverse-element"}（inverse element）是$(g^{-1},h^{-1})$，左乘右乘都得单位元。$k$个群时，逐个分量照样验证。
:::

读法：两件事并排做，互不打扰。

为什么这样定义：两样互不相干的变化要一起记，又要能接着算。最省事的办法就是各记各的、各算各的。

[群的定义](lesson:math.abstract-algebra.groups)第 5 题（2）的那个 4 个元素的群，就是${\{1,-1\}\times\{1,-1\}}$。平面向量的加法是逐个坐标相加，它就是${(\R,+)\times(\R,+)}$。

由定义直接看得出几件事：

- $G$、$H$都是:term[有限群]{id="math.abstract-algebra.finite-group"}（finite group）时，${|G\times H|=|G|\cdot|H|}$。天干地支的配法共${10\times12=120}$种。
- $G\times H$是:term[阿贝尔群]{id="math.abstract-algebra.abelian-group"}（abelian group），当且仅当$G$、$H$都是。
- 两个因子可以调换：${(g,h)\mapsto(h,g)}$是${G\times H\to H\times G}$的:term[同构]{id="math.abstract-algebra.isomorphism"}（isomorphism）。

边界情况：只有单位元的因子不起作用。${(g,e)\mapsto g}$是${G\times\{e\}\to G}$的同构，所以${G\times\{e\}\cong G}$。

### 一对元素的阶

从甲子年起，过多少年又是甲子？年数要是 10 的倍数，天干才回到甲。它又要是 12 的倍数，地支才回到子。两样都满足的最小正整数是 60。

几个正整数的最小公倍数（least common multiple），就是同时是它们倍数的最小正整数。两个数的情形见[整除与最大公因数](lesson:math.abstract-algebra.divisibility#def-lcm)，记号仍用$\operatorname{lcm}$。

::anchor{id="thm-product-order"}
**定理**　设$(g_1,\dots,g_k)$是${G_1\times\dots\times G_k}$的元素。(1) 各个$g_i$的:term[阶]{id="math.abstract-algebra.element-order"}（order of an element）都有限时，它的阶是这些阶的最小公倍数。两个分量时，就是${\ord\bigl((g,h)\bigr)=\operatorname{lcm}\bigl(\ord(g),\ord(h)\bigr)}$。(2) 只要有一个$g_i$是无限阶的，它就是无限阶的。

读法：几只轮子各转各的，一起回到起点，要等到几个周期的公倍数。

:::proof
**证明**：由分量各乘各的，对正整数$m$有${(g_1,\dots,g_k)^m=(g_1^m,\dots,g_k^m)}$。它是:term[单位元]{id="math.abstract-algebra.identity-element"}，当且仅当每个$g_i^m$都是单位元。

(1) 由[阶的定理](lesson:math.abstract-algebra.subgroups#thm-order)，$g_i^m$是单位元，当且仅当$\ord(g_i)$整除$m$。所以要找的是各个$\ord(g_i)$的公倍数，最小的正的那一个就是最小公倍数。

(2) $g_i$是无限阶的时，没有正整数$m$使$g_i^m$是单位元。所以也没有正整数$m$使整个元素的$m$次幂是单位元。
:::

干支每年两个分量各加$[1]$，$[1]_{10}$、$[1]_{12}$的阶是 10 和 12。所以从甲子起走 60 步就回来，120 种配法只轮到 60 种。

轮到的是哪 60 种？甲子是$([0]_{10},[0]_{12})$，两个代表元都是偶数。

每过一年，两个代表元的奇偶一起变。绕回时减去 10 或 12，都是偶数，奇偶不受影响。所以两个代表元总是同奇同偶。

甲是 0，丑是 1，一偶一奇，甲丑年永远轮不到。同奇同偶的配法恰有${5\times6+5\times6=60}$种。轮到的 60 种各不相同，又全在这 60 种里，所以正好占满。

### 一种步子走得遍吗

干支走不遍，是因为 10 和 12 有公因数 2。换成 3 和 5 呢？从$([0]_3,[0]_5)$起，每步两个分量各加$[1]$。

3 和 5 的最小公倍数是 15，所以 15 种配法全走到，见几何图像左图。关键在于最小公倍数能不能等于乘积。

::anchor{id="def-pairwise-coprime"}
一组正整数里，任意两个都:term[互素]{id="math.abstract-algebra.coprime"}（coprime）时，说它们两两互素（pairwise coprime）。

为什么要说「两两」：6、10、15 三个数放在一起，公因数只有$\pm1$。可是任取两个都不互素，它们不算两两互素。边界情况：只有一个数时，没有两个可取，也算两两互素。

::anchor{id="thm-coprime-product"}
**引理**　设正整数$n_1,\dots,n_k$两两互素，$N$是它们的积。整数$a$是每个$n_i$的倍数时，$a$也是$N$的倍数。所以它们的最小公倍数就是$N$。

读法：两两互素的数都整除$a$，乘起来还整除$a$。

:::proof
**证明**：对$k$归纳。${k=1}$时${N=n_1}$，没有要证的。设$k-1$个数时成立，记${M=n_1n_2\cdots n_{k-1}}$。由归纳假设，$M$整除$a$，写${a=Mc}$。

先说明$n_k$与$M$互素。${n_1,\dots,n_{k-1}}$都与$n_k$互素，由[乘法逆元何时存在的定理](lesson:math.abstract-algebra.modular-arithmetic#thm-inverse)，它们在$\Z_{n_k}$里的类都可逆。[可逆的类之积仍可逆](lesson:math.abstract-algebra.cosets-lagrange#thm-unit-group)，所以$[M]$可逆，$M$与$n_k$互素。

$n_k$整除${a=Mc}$，又与$M$互素。由欧几里得引理（Euclid's lemma，见[整除与最大公因数](lesson:math.abstract-algebra.divisibility#thm-euclid-lemma)），$n_k$整除$c$。所以${N=Mn_k}$整除$a$。

$N$是各个$n_i$的公倍数。每个公倍数又都是$N$的倍数。所以最小的公倍数是$N$。
:::

::anchor{id="thm-cyclic-product"}
**定理**　设$n_1,\dots,n_k$是正整数，$N$是它们的积。${\Z_{n_1}\times\dots\times\Z_{n_k}}$是:term[循环群]{id="math.abstract-algebra.cyclic-group"}（cyclic group），当且仅当$n_1,\dots,n_k$两两互素。两两互素时，$([1],\dots,[1])$是:term[生成元]{id="math.abstract-algebra.generator"}（generator），这个:term[群]{id="math.abstract-algebra.group"}:term[同构]{id="math.abstract-algebra.isomorphism"}于$\Z_N$。

读法：有一种步子走得遍所有配法，恰好是在各个周期两两互素的时候。

:::proof
**证明**：这个群有$N$个元素。设$n_1,\dots,n_k$两两互素。$[1]_{n_i}$的:term[阶]{id="math.abstract-algebra.element-order"}是$n_i$，所以$([1],\dots,[1])$的阶是它们的最小公倍数。由[两两互素的引理](lesson:math.abstract-algebra.direct-products#thm-coprime-product)，它就是$N$。

它生成的:term[子群]{id="math.abstract-algebra.subgroup"}（subgroup）有$N$个元素，就是整个群。由[循环群的分类](lesson:math.abstract-algebra.homomorphisms#thm-cyclic-classification)，这个群同构于$\Z_N$。

反过来，设有两个数不互素，不妨设${d=\gcd(n_1,n_2)>1}$。记${m=\frac Nd}$。${\frac{n_1n_2}d}$既是$n_1$的倍数，也是$n_2$的倍数。所以$m$是每个$n_i$的倍数。

于是每个元素的$m$倍，各个分量都是$[0]$。所以每个元素的阶都不超过$m$，$m$又小于$N$。没有元素的阶是$N$，这个群不是循环群。
:::

所以对干支来说，毛病不在每次只走一年。换成任何一种固定的步子$([a]_{10},[b]_{12})$，都走不遍 120 种配法。

把定理倒过来读，就是拆开循环群的办法。${60=4\times3\times5}$，所以${\Z_{60}\cong\Z_4\times\Z_3\times\Z_5}$。4 不能再拆成${2\times2}$：$\Z_2\times\Z_2$里没有阶是 4 的元素，和$\Z_4$不同构。

::anchor{id="thm-cyclic-decomposition"}
**推论**　设${n=p_1^{a_1}p_2^{a_2}\cdots p_s^{a_s}}$，$p_1,\dots,p_s$是不同的素数，各个$a_i$是正整数。则${\Z_n\cong\Z_{p_1^{a_1}}\times\dots\times\Z_{p_s^{a_s}}}$。

读法：有限循环群可以按素数的幂拆开。

:::proof
**证明**：不同素数的幂没有公共的素因数，所以${p_1^{a_1},\dots,p_s^{a_s}}$两两互素。由[直积何时是循环群的定理](lesson:math.abstract-algebra.direct-products#thm-cyclic-product)，右边同构于$\Z_n$。
:::

边界情况：定理里的因子都是有限的。${(\Z,+)\times(\Z,+)}$不是循环群。假如$(a,b)$是生成元，$(1,0)$是它的倍数，推出${b=0}$。可这时$(0,1)$就不是它的倍数了。

### 中国剩余定理

换个角度看刚才的走法。从 0 起一个一个数，数到$a$时，各个分量走到了$[a]_{n_1},\dots,[a]_{n_k}$。它们正是$a$除以各个$n_i$的余数所在的类。各种配法都走到，就是各种余数的组合都出现过。

::anchor{id="thm-crt"}
**定理（:term[中国剩余定理]{id="math.abstract-algebra.chinese-remainder-theorem"}，Chinese remainder theorem）**　设正整数$n_1,\dots,n_k$两两:term[互素]{id="math.abstract-algebra.coprime"}，$N$是它们的积。规定${\theta([a]_N)=([a]_{n_1},\dots,[a]_{n_k})}$，则$\theta$是${\Z_N\to\Z_{n_1}\times\dots\times\Z_{n_k}}$的:term[同构]{id="math.abstract-algebra.isomorphism"}。它还保持乘法：$\theta([a]_N[b]_N)$的第$i$个分量是$[a]_{n_i}[b]_{n_i}$。

::anchor{id="thm-crt-congruence"}
**推论（:term[同余]{id="math.abstract-algebra.congruence"}（congruence）的说法）**　设正整数$n_1,\dots,n_k$两两互素，$N$是它们的积，$a_1,\dots,a_k$是任意整数。则有整数$x$同时满足${x\equiv a_1\pmod{n_1}}$，……，${x\equiv a_k\pmod{n_k}}$。全部解恰好组成一个模$N$的:term[剩余类]{id="math.abstract-algebra.residue-class"}（residue class）。

读法：余数任意给，$0$到$N-1$里恰有一个数符合。

:::proof
**证明**：设${[a]_N=[a']_N}$，则$N$整除$a-a'$。每个$n_i$整除$N$，也就整除$a-a'$。所以$\theta$是:term[良定义]{id="math.abstract-algebra.well-defined"}的（well-defined）。类的加法、乘法都用代表元来算，所以$\theta$保持加法，也保持乘法。

设$[a]_N$在$\theta$的:term[核]{id="math.abstract-algebra.kernel"}（kernel）里。这就是说，每个$n_i$都整除$a$。由[两两互素的引理](lesson:math.abstract-algebra.direct-products#thm-coprime-product)，$N$整除$a$，即${[a]_N=[0]_N}$。核只有$[0]_N$，由[单射和核的定理](lesson:math.abstract-algebra.homomorphisms#thm-kernel-injective)，$\theta$是单射（injective）。

两边都有$N$个元素。单射把$N$个元素送到$N$个不同的元素，正好占满另一边。所以$\theta$也是满射（surjective），它是同构。

再看推论。$\theta$是满射，所以有一个类$[x]_N$，它的像是$([a_1]_{n_1},\dots,[a_k]_{n_k})$。代表元$x$就是一个解。

整数$x'$也是解，当且仅当${\theta([x']_N)=\theta([x]_N)}$。$\theta$是单射，这就是${[x']_N=[x]_N}$。
:::

几个同余式联立起来，叫作同余方程组（system of congruences）。现在可以回答开头的两个问题了。3、5、7 两两互素，所以三个余数怎样挑，都找得到这样的数，105 以内恰有一个。天干地支的 10 和 12 不互素，这条保证就没有了。

边界情况：「两两互素」不能去掉。${x\equiv0\pmod4}$要求$x$是偶数。${x\equiv1\pmod6}$却要求$x$是奇数。两条合不到一起。

定理的名字是西方人起的。1801 年，高斯（Carl Friedrich Gauss）在《算术研究》里讲了一般的解法。1852 年，英国传教士伟烈亚力（Alexander Wylie）写文章，向西方介绍中国的算学。文章讲到了《孙子算经》这道题和秦九韶的办法。

### 怎样求出这个数

定理只说有这样的数，没有说是几。105 以内还能一个个试，模数大了就不行。

《孙子算经》给的办法是：三三数剩一，记 70。五五数剩一，记 21。七七数剩一，记 15。余数是几，就用几去乘对应的数。

三个余数是 2、3、2，所以算

$$
70\times2+21\times3+15\times2=233,\qquad 233-105-105=23.
$$

答案是 23。70、21、15 是从哪里来的？看它们自己的余数：

| | 除以 3 | 除以 5 | 除以 7 |
| --- | --- | --- | --- |
| 70 | 1 | 0 | 0 |
| 21 | 0 | 1 | 0 |
| 15 | 0 | 0 | 1 |

每个数只管一个余数，对另外两个毫无影响。70 乘 2，除以 3 就余 2，别的余数仍是 0。三份加在一起，三个余数就各归各位。减去 105，三个余数都不变。

::anchor{id="thm-crt-solution"}
**定理**　设正整数$n_1,\dots,n_k$两两:term[互素]{id="math.abstract-algebra.coprime"}，$N$是它们的积，$a_1,\dots,a_k$是整数。记${N_i=\frac N{n_i}}$。则有整数$u_i$使${N_iu_i\equiv1\pmod{n_i}}$。取${e_i=N_iu_i}$，那么${x=a_1e_1+\dots+a_ke_k}$满足每个${x\equiv a_i\pmod{n_i}}$。

读法：给每个模数造一个「只管自己」的数，再照余数配起来。

:::proof
**证明**：$N_i$是其余各数之积，它们都与$n_i$互素，在$\Z_{n_i}$里的类都可逆。所以$[N_i]$也可逆，它的:term[乘法逆元]{id="math.abstract-algebra.multiplicative-inverse"}（multiplicative inverse）的代表元就是$u_i$。

于是${e_i\equiv1\pmod{n_i}}$。别的模数$n_j$都是$N_i$的因数，所以${e_i\equiv0\pmod{n_j}}$。看$x$模$n_j$，各项里只剩第$j$项。所以${x\equiv a_j\pmod{n_j}}$。
:::

孙子的 70 就是这样来的。${N_1=5\times7=35}$，除以 3 余 2。再乘 2，得 70，除以 3 余 1。${3\times7=21}$除以 5 已经余 1，${3\times5=15}$除以 7 也已经余 1，都不用再乘。

《孙子算经》只列了这三个数，没有说怎样找。难处在求$u_i$。[同余与模 n 的剩余类](lesson:math.abstract-algebra.modular-arithmetic)例 2 说过秦九韶的大衍求一术，求的正是这个乘数。他在 1247 年的《数书九章》里把它写成了一般的步骤。

### 可逆的类也跟着拆开

${\frac17=0.\,142857\,142857\cdots}$，循环节（repetend）有 6 位。$\frac1{41}$的循环节有 5 位。${287=7\times41}$，$\frac1{287}$的循环节有几位？不做长除法，只从 6 和 5 看得出来吗？

小数点往右移$k$位，就是乘$10^k$。移过以后小数部分不变，当且仅当$\frac{10^k-1}n$是整数。所以分母$n$大于 1、又与 10 :term[互素]{id="math.abstract-algebra.coprime"}时，循环节的位数是使${10^k\equiv1\pmod n}$的最小正整数$k$。[子群与循环群](lesson:math.abstract-algebra.subgroups)第 4 题里的 41 就是这样。

所以要看$[10]$的各次幂，问的是乘法。$\theta$还保持乘法，模 287 的乘法就能拆成模 7 的和模 41 的，分开来看。$[10]$是可逆的类，先看可逆的类怎样拆。这里只要两个模数的情形，$\theta$就是${[a]_{mn}\mapsto([a]_m,[a]_n)}$。

::anchor{id="thm-unit-product"}
**定理**　设正整数$m$、$n$互素，$a$是整数。$[a]_{mn}$有:term[乘法逆元]{id="math.abstract-algebra.multiplicative-inverse"}，当且仅当$[a]_m$、$[a]_n$都有。所以把$[a]_{mn}$送到$([a]_m,[a]_n)$，就给出:term[模$mn$的单位群]{id="math.abstract-algebra.unit-group"}（group of units）的:term[同构]{id="math.abstract-algebra.isomorphism"}${\Z_{mn}^\times\cong\Z_m^\times\times\Z_n^\times}$。

读法：$a$模$mn$可不可逆，分别看它对两个因子可不可逆就够了。

:::proof
**证明**：设${[a]_{mn}[b]_{mn}=[1]_{mn}}$。$\theta$保持乘法，看两个分量，得${[a]_m[b]_m=[1]_m}$，${[a]_n[b]_n=[1]_n}$。所以两个分量都可逆。

反过来，设两个分量都可逆，乘法逆元依次是$[b_1]_m$、$[b_2]_n$。由:term[中国剩余定理]{id="math.abstract-algebra.chinese-remainder-theorem"}，有整数$b$使${[b]_m=[b_1]_m}$，${[b]_n=[b_2]_n}$。这时$\theta([a]_{mn}[b]_{mn})$的两个分量都是$[1]$，和$\theta([1]_{mn})$相同。$\theta$是单射，所以${[a]_{mn}[b]_{mn}=[1]_{mn}}$。

于是$\theta$把可逆的类一一送到两个分量都可逆的对，又保持乘法，所以是单位群之间的同构。
:::

有了它，$\frac1{287}$的循环节几位，不做长除法也求得出。只差一步，留给你，答案写在第 4 题的解答里。

单位群拆开了，元素的个数也就跟着相乘。

::anchor{id="thm-phi-multiplicative"}
**定理**　记$\varphi$为:term[欧拉函数]{id="math.abstract-algebra.euler-phi"}（Euler's totient function）。(1) 正整数$m$、$n$互素时，${\varphi(mn)=\varphi(m)\varphi(n)}$。(2) $p$是素数、$k$是正整数时，${\varphi(p^k)=p^k-p^{k-1}}$。

读法：把$n$分解成素数的幂，就能算出$\varphi(n)$，不用一个个去数。

:::proof
**证明**：(1) $\varphi(n)$就是$\Z_n$里可逆的类的个数。同构的两个群元素一样多，由${\Z_{mn}^\times\cong\Z_m^\times\times\Z_n^\times}$即得。

(2) 与$p^k$不互素的整数，恰好是$p$的倍数。$1$到$p^k$里，这样的数有$p^{k-1}$个。去掉它们，剩下的个数就是$\varphi(p^k)$。
:::

[循环群的子群](lesson:math.abstract-algebra.cyclic-groups)第 4 题里，圆周上有 50 个等分点。从一点起每次往后数$k$个点，有的$k$能一笔连遍。换成 360 个点，连得遍的$k$就是与 360 互素的$k$。

一个个去数太慢。${360=8\times9\times5}$，8、9、5 两两互素，(1) 连用两次，得

$$
\varphi(360)=\varphi(8)\varphi(9)\varphi(5)=4\times6\times4=96.
$$

$k$取 1 到 360，连得遍的有 96 种，不到三分之一。

边界情况：(1) 里的互素不能去掉。${\varphi(4)=2}$，${\varphi(2)\varphi(2)=1}$，两者不等。

### 一个群自己拆开

前面是拿现成的几个:term[群]{id="math.abstract-algebra.group"}拼出大群。反过来，给了一个群，怎样看出它是拼成的？

[群同态与同构](lesson:math.abstract-algebra.homomorphisms)第 7 题里，人们查对数表算乘除，正负号另记一位。非零实数写成正负号乘绝对值，写法只有一种，相乘时两样各乘各的。所以

$$
\R\setminus\{0\}\cong\{1,-1\}\times\R_{>0}.
$$

这里都是乘法，$\R_{>0}$是全体正实数。

复数也一样。[同态基本定理](lesson:math.abstract-algebra.isomorphism-theorems)第 5 题（3）说过，非零复数由它所在的射线和圆定下。相乘时模相乘、辐角（argument）相加，谁也不管谁。所以${\C\setminus\{0\}\cong\R_{>0}\times S^1}$，$S^1$是:term[圆周群]{id="math.abstract-algebra.circle-group"}（circle group）。

两个例子里，因子都藏在大群里面，是它的:term[子群]{id="math.abstract-algebra.subgroup"}。

::anchor{id="def-internal-product"}
设$H$、$K$是群$G$的子群，$e$是:term[单位元]{id="math.abstract-algebra.identity-element"}，满足：(1) $H$、$K$都是$G$的:term[正规子群]{id="math.abstract-algebra.normal-subgroup"}（normal subgroup）；(2) ${H\cap K=\{e\}}$；(3) $G$的每个元素都写得成$hk$，${h\in H}$，${k\in K}$。这时说$G$是$H$与$K$的:term[内直积]{id="math.abstract-algebra.internal-direct-product"}（internal direct product）。

::anchor{id="thm-internal-product"}
**定理**　(1) 设$G$是子群$H$与$K$的内直积，则${(h,k)\mapsto hk}$是${H\times K\to G}$的:term[同构]{id="math.abstract-algebra.isomorphism"}，所以${G\cong H\times K}$。(2) 反过来，设$A$、$B$是群，单位元都记作$e$。则$A\times B$是${A\times\{e\}}$与${\{e\}\times B}$的内直积，这两个子群依次同构于$A$、$B$。

读法：「拼成的」和「自己拆得开的」是一回事，只差一个同构。

:::proof
**证明**：(1) 任取${h\in H}$，${k\in K}$，先证两者可以交换。想证${hk=kh}$，就看两边差多少，也就是${c=(hk)(kh)^{-1}=hkh^{-1}k^{-1}}$。$c$是单位元时，两边就相等。给$c$加括号，办法有两种：

$$
c=(hkh^{-1})k^{-1}=h(kh^{-1}k^{-1}).
$$

$K$正规，所以$hkh^{-1}$在$K$里。由前一种写法，$c$在$K$里。$H$正规，所以$kh^{-1}k^{-1}$在$H$里。由后一种写法，$c$在$H$里。

${H\cap K=\{e\}}$，只能${c=e}$，即${hk=kh}$。于是${(hk)(h'k')=(hh')(kk')}$，${(h,k)\mapsto hk}$是:term[同态]{id="math.abstract-algebra.homomorphism"}（homomorphism）。

设${hk=e}$，则${h=k^{-1}}$，它同时在两个子群里，所以${h=k=e}$。这个同态的:term[核]{id="math.abstract-algebra.kernel"}只有单位元，它是单射。由内直积的第 (3) 条，它是满射。

(2) ${(a,b)\mapsto b}$是${A\times B\to B}$的同态，核是${A\times\{e\}}$。[同态的核正规](lesson:math.abstract-algebra.normal-subgroups#thm-kernel-normal)，另一个同理。两者的公共元素只有$(e,e)$。

又有${(a,b)=(a,e)(e,b)}$，三条都满足。${a\mapsto(a,e)}$和${b\mapsto(e,b)}$给出两个同构。
:::

为什么这样定义：三条各管一件事。第 (3) 条保证每个元素都写得出来。第 (2) 条保证写法只有一种。第 (1) 条连同第 (2) 条，保证两部分可以交换，乘起来各算各的。

边界情况：取${H=G}$、${K=\{e\}}$，三条都满足。这种拆法什么也没拆开，所以说「拆得开」时，要求$H$、$K$都不只有单位元。

::anchor{id="thm-internal-count"}
**推论**　设$G$是:term[有限群]{id="math.abstract-algebra.finite-group"}，$H$、$K$是它的正规子群，${H\cap K=\{e\}}$，并且${|H|\cdot|K|=|G|}$。则$G$是$H$与$K$的内直积。

读法：群有限时，第 (3) 条可以换成数个数。

:::proof
**证明**：[内直积同构于直积的定理](lesson:math.abstract-algebra.direct-products#thm-internal-product)的证明里，单射那一半只用了正规和${H\cap K=\{e\}}$。所以${(h,k)\mapsto hk}$把${|H|\cdot|K|}$个元素送到$G$里同样多个不同的元素。这个个数正是$|G|$，$G$的元素全被取到，第 (3) 条成立。
:::

例如$\Z_{15}$的子群${H=\langle[5]\rangle}$和${K=\langle[3]\rangle}$，依次有 3 个和 5 个元素。$\Z_{15}$是:term[阿贝尔群]{id="math.abstract-algebra.abelian-group"}，子群都正规。公共元素的:term[阶]{id="math.abstract-algebra.element-order"}既整除 3 又整除 5，所以公共元素只有$[0]$。

${3\times5=15}$，所以${\Z_{15}\cong H\times K}$。这和${\Z_{15}\cong\Z_3\times\Z_5}$说的是同一件事。

去掉正规这一条，定理就不成立。正三角形的 6 个:term[对称]{id="math.abstract-algebra.symmetry"}（symmetry）组成$D_3$。记$r$为逆时针转$120^\circ$，$s$是一个翻折。6 个元素都写得成$\langle r\rangle$里的一个乘$\langle s\rangle$里的一个，两个子群又只共用$e$。

可是${rsr^{-1}=r^2s}$，$\langle s\rangle$不正规，见[正规子群与商群](lesson:math.abstract-algebra.normal-subgroups)。$D_3$不是阿贝尔群，而${\langle r\rangle\times\langle s\rangle\cong\Z_3\times\Z_2}$是阿贝尔群。元素个数一样，乘法却不一样。

一个群要拆成三块、四块呢？以后把有限阿贝尔群拆成一块块:term[循环群]{id="math.abstract-algebra.cyclic-group"}，就要用到这种拆法，见[有限阿贝尔群的结构](lesson:math.abstract-algebra.finite-abelian-groups)。先看一个会上当的例子。

长、宽不相等的长方形，4 个对称是不动、转$180^\circ$和两个翻折。后三个各和不动组成一个 2 个元素的子群。这三个子群都正规，任意两个只共用$e$，乘起来也得到整个群。

可三个因子的:term[直积]{id="math.abstract-algebra.direct-product"}有 8 个元素，这个群只有 4 个。毛病在于前两个子群之积已经是整个群，把第三个也装了进去。

所以只查任意两个，是不够的。每添一个因子，都要拿它和前面已经拼好的整块比。

::anchor{id="thm-internal-product-many"}
**定理**　设$H_1,\dots,H_k$（${k\ge2}$）都是$G$的正规子群，$G$的每个元素都写得成$h_1h_2\cdots h_k$，${h_i\in H_i}$。又设对${i=2,\dots,k}$，$H_i$和$H_1H_2\cdots H_{i-1}$只有公共元素$e$，这里${H_1H_2\cdots H_{i-1}}$是全体$h_1h_2\cdots h_{i-1}$组成的集合。则${(h_1,\dots,h_k)\mapsto h_1h_2\cdots h_k}$是${H_1\times\dots\times H_k\to G}$的同构。

读法：一个一个往上添，每添一个，都和前面已经拼好的只共用$e$。

:::proof
**证明**：对$k$归纳。${k=2}$就是[内直积同构于直积的定理](lesson:math.abstract-algebra.direct-products#thm-internal-product)。设$k-1$个子群时成立，记${P=H_1H_2\cdots H_{k-1}}$。

先看两个正规子群$M$、$H$。$M$的元素乘$H$的元素，得到的积全体记作$MH$。

任取其中两个，写成$mh$、$m'h'$。记${t=hh'^{-1}}$，它在$H$里。则

$$
(mh)(m'h')^{-1}=m\,t\,m'^{-1}=m\,(tm'^{-1}t^{-1})\,t.
$$

$M$正规，所以$tm'^{-1}t^{-1}$在$M$里。上式仍在$MH$里，$MH$又含有$e$。由[子群判别](lesson:math.abstract-algebra.subgroups#thm-subgroup-test)，$MH$是子群。

任取${g\in G}$。${g(mh)g^{-1}=(gmg^{-1})(ghg^{-1})}$仍在$MH$里，所以$MH$正规。这也是[正规子群与商群](lesson:math.abstract-algebra.normal-subgroups)第 6 题的结论。一个个乘上去，$P$是$G$的正规子群。

由条件，$G$的每个元素都写得成$ph_k$，${p\in P}$。$P$和$H_k$又只有公共元素$e$。所以$G$是两者的内直积，${(p,h_k)\mapsto ph_k}$是${P\times H_k\to G}$的同构。

$H_1,\dots,H_{k-1}$在$G$里正规，在$P$里也正规，其余条件照旧。由归纳假设，${(h_1,\dots,h_{k-1})\mapsto h_1\cdots h_{k-1}}$是${H_1\times\dots\times H_{k-1}\to P}$的同构。两步接起来即得。
:::

边界情况：前面的长方形，坏在${i=3}$这一步。$H_1H_2$是整个群，它和$H_3$的公共元素不止$e$。

## 几何图像

![左右两张方格表。左表 5 列 3 行，列从左到右标着 0 到 4，写着除以 5 的余数，行从下往上标着 0 到 2，写着除以 3 的余数。15 个格子全涂了强调色的底色，格里依次写着 0 到 14，每个数写在它的两个余数对应的格子里。0 在左下角，1 在它右上方，2 再往右上，到顶以后从最下面接着走，到最右以后从最左接着走。相邻两步在图上挨着时，用斜的短线连着。右表 6 列 4 行，列标着 0 到 5，写着除以 6 的余数，行标着 0 到 3，写着除以 4 的余数。只有 12 个格子涂了底色，写着 0 到 11，涂色和空白的格子像棋盘一样相间。左表下面写着走 15 步回到起点，15 格全走到；右表下面写着走 12 步回到起点，24 格只走到 12 格](residue-grids.svg)

从左下角的 0 出发，每步往右一格、往上一格。走出上边就从最下面接着走，走出右边就从最左边接着走。数$a$写在它的两个余数定出的格子里。

左图的 3 和 5 :term[互素]{id="math.abstract-algebra.coprime"}，15 步走遍 15 格。每格恰有一个数，这就是:term[中国剩余定理]{id="math.abstract-algebra.chinese-remainder-theorem"}。右图的 4 和 6 有公因数 2，12 步就回到起点。涂色的格子两个余数同奇同偶，空着的格子一奇一偶，和甲丑年是一个道理。

## 例题

### 例 1　史书的年份从哪里数起

各国的史书各有各的纪年，日期很难对到一起。1583 年，斯卡利杰（Joseph Scaliger）提出一种统一的数法。当时用的轮回有三种：28 年一轮的太阳周、19 年一轮的太阴周、15 年一轮的小纪（indiction）。

他把三种轮回合成一个大周期。大周期的第 1 年，三种轮回都是第 1 年。

公元 1 年在三种轮回里，依次是第 10、第 2、第 4 年。大周期一轮多少年？公元 1 年是它的第几年？

**为什么想到这么做**：第$x$年在 28 年的轮回里是第几年，看$x$除以 28 的余数。余 0 就是第 28 年。所以三个「第几年」就是三个余数。28、19、15 两两:term[互素]{id="math.abstract-algebra.coprime"}，三个余数定出一轮里唯一的一年。

**推导**：一轮有${28\times19\times15=7980}$年。要解的是

$$
x\equiv10\pmod{28},\qquad x\equiv2\pmod{19},\qquad x\equiv4\pmod{15}.
$$

先给每个模数造「只管自己」的数。

- 模 28：${19\times15=285}$除以 28 余 5，${5\times17=85}$除以 28 余 1。取${285\times17=4845}$。
- 模 19：${28\times15=420}$除以 19 余 2，${2\times10=20}$除以 19 余 1。取${420\times10=4200}$。
- 模 15：${28\times19=532}$除以 15 余 7，${7\times13=91}$除以 15 余 1。取${532\times13=6916}$。

照余数配起来，再减去 7980 的倍数：

$$
\begin{aligned}
10\times4845+2\times4200+4\times6916&=84514,\\
84514-10\times7980&=4714.
\end{aligned}
$$

验算：${4714=168\times28+10=248\times19+2=314\times15+4}$。所以公元 1 年是大周期的第 4714 年。

往回数，第 4713 年是公元前 1 年，因为历史上没有公元 0 年。第 1 年就是公元前 4713 年，希腊、罗马的史事都排在它后面。天文学家今天记日子用的儒略日（Julian day），仍从公元前 4713 年数起。这个古怪的年份，就是三个余数解出来的。

高斯在《算术研究》第 36 条里举的例子，也是由这三种轮回求年份。他用的三个数正是 4845、4200、6916。

### 例 2　跳棋盘的对称

跳棋的棋盘是一个六角星，由两个一样大的正三角形叠成，一个尖朝上，一个尖朝下。六个尖是正六边形的顶点，所以棋盘的 12 个:term[对称]{id="math.abstract-algebra.symmetry"}组成$D_6$。记$r$为逆时针转$60^\circ$，$s$为沿竖直的轴翻折。

（1）证明${D_6\cong D_3\times\Z_2}$。

（2）方桌面的 8 个对称组成$D_4$。它能不能拆成两个群的:term[直积]{id="math.abstract-algebra.direct-product"}，两个因子都不只有:term[单位元]{id="math.abstract-algebra.identity-element"}？

**为什么想到这么做**：每个对称都做了两件互不相干的事。一件是两个三角形换没换位置，另一件是三角形自己怎样转、怎样翻。$r^3$是转$180^\circ$，它只做前一件，而且和谁都能交换。这提示用:term[内直积]{id="math.abstract-algebra.internal-direct-product"}。

**推导**：（1）设$H$由把尖朝上的三角形放回原处的对称组成。两个这样的对称接着做、撤回一个，仍把它放回原处，所以$H$是:term[子群]{id="math.abstract-algebra.subgroup"}。

转$60^\circ$的偶数倍时，三角形回到原处，奇数倍时换成另一个。$s$也把它放回原处。所以

$$
H=\{e,\ r^2,\ r^4,\ s,\ r^2s,\ r^4s\}.
$$

$H$的每个元素给出正三角形的一个对称。三角形的三个顶点不动，整个平面就不动，所以不同的元素给出不同的对称。两边都有 6 个，对应又保持乘法，所以${H\cong D_3}$。

取${K=\{e,r^3\}}$，它有两个元素，:term[同构]{id="math.abstract-algebra.isomorphism"}于$\Z_2$。下面用[有限群数个数的推论](lesson:math.abstract-algebra.direct-products#thm-internal-count)，逐条验证。

- $H$在$D_6$里的:term[指数]{id="math.abstract-algebra.index"}（index）是${12\div6=2}$，由[正规子群与商群](lesson:math.abstract-algebra.normal-subgroups)第 5 题（1），它是:term[正规子群]{id="math.abstract-algebra.normal-subgroup"}。
- 旋转之间可以交换。翻折把逆时针变成顺时针，所以${sr^3s^{-1}=r^{-3}=r^3}$，$r^3$和$s$也可以交换。每个对称都由$r$、$s$乘出来，所以$r^3$和每个对称都可以交换。$K$正规。
- $r^3$转的是$60^\circ$的奇数倍，不在$H$里。所以${H\cap K=\{e\}}$。
- ${6\times2=12}$，元素个数对得上。

所以$D_6$是两者的内直积，${D_6\cong D_3\times\Z_2}$。

（2）假设${D_4\cong A\times B}$，两个因子都不只有单位元。${|A|\cdot|B|=8}$，所以一个有 2 个元素，另一个有 4 个。2 个元素的群是:term[循环群]{id="math.abstract-algebra.cyclic-group"}。

由[群同态与同构](lesson:math.abstract-algebra.homomorphisms)第 8 题，4 个元素的群只有两种，$\Z_4$和长方形的对称组成的群。它们都是:term[阿贝尔群]{id="math.abstract-algebra.abelian-group"}。

于是$A\times B$是阿贝尔群，$D_4$却不是，矛盾。$D_4$拆不开。

正方形转$180^\circ$，也和 8 个对称都能交换。可是它自己成不了一个因子，因为找不到另一半和它配。同样是转一转、翻一翻，六角星的对称是两件事拼成的，正方形的不是。

## 常见误区

- 「两个:term[子群]{id="math.abstract-algebra.subgroup"}只共用:term[单位元]{id="math.abstract-algebra.identity-element"}，元素个数乘起来又正好是整个群的，群就是它们的:term[直积]{id="math.abstract-algebra.direct-product"}。」不对：还要两个都是:term[正规子群]{id="math.abstract-algebra.normal-subgroup"}。$D_4$里，4 个旋转是一个子群，$\{e,s\}$是另一个，两者只共用$e$。4 乘 2 正好是 8，可例 2 说明这个群拆不开。
- 「模数不:term[互素]{id="math.abstract-algebra.coprime"}，同余方程组就无解。」不对：${x\equiv2\pmod4}$和${x\equiv0\pmod6}$联立，${x=6}$就是解。模数两两互素时，余数怎样给都有解。模数不互素时，有的余数有解，有的没有。
