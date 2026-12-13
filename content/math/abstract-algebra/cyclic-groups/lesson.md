---
id: math.abstract-algebra.cyclic-groups
title: |
  循环群的子群
goal: |
  会写出循环群的全部子群，求生成元的幂的阶，并数出$\Z_n$的生成元。
prerequisites: [math.abstract-algebra.subgroups]
minutes: 26
summary: |
  循环群的子群都循环；$n$阶循环群的子群与$n$的正因数一一对应。
status: reviewed
---

## 这一节要回答的问题

钢琴上一个八度有 12 个半音（semitone）。从 C 起每次往上数 7 个半音，就是升一个纯五度（perfect fifth）。这样一直数，要走过全部 12 个音名，才第一次回到 C，高了几个八度不算。每次数 3 个半音，是小三度（minor third），却只走过 C、E♭、F♯、A 四个音就回来了。

步长只差几个半音，走到的音数为什么差这么多？哪些步长能走遍 12 个音？

## 讲解

### 循环群的子群也循环

把 12 个音名排在钟面上，C 是$[0]$，往上数$k$个半音就是加$[k]$。所以音名组成$\Z_{12}$，它是:term[循环群]{id="math.abstract-algebra.cyclic-group"}（cyclic group），$[1]$是:term[生成元]{id="math.abstract-algebra.generator"}（generator）。

只许上下走大三度（major third，4 个半音）和三全音（tritone，6 个半音），从 C 能走到哪些音？走法接着走、倒着走，还是走法，所以走到的音组成:term[子群]{id="math.abstract-algebra.subgroup"}（subgroup）。先上三全音再下大三度，净升 2 个半音。4 和 6 又都是偶数，奇数格走不到。

所以走到的正是$\langle[2]\rangle$，即全音音阶（whole-tone scale）C、D、E、F♯、G♯、B♭。两种步长合起来，只相当于一种更小的步长。

::anchor{id="thm-subgroup-cyclic"}
**定理 1**　设${G=\langle g\rangle}$，$H$是$G$的子群，${H\ne\{e\}}$。则有正整数$k$使${g^k\in H}$。记其中最小的为$m$，则${H=\langle g^m\rangle}$。$g$的:term[阶]{id="math.abstract-algebra.element-order"}（order of an element）是$n$时，$m$整除$n$。

读法：子群里最小的正步长，一步步走出整个子群。${\{e\}=\langle e\rangle}$也是循环群，所以循环群的子群都是循环群。

:::proof
**证明**：$H$里有元素${g^k\ne e}$，于是${k\ne0}$。它的:term[逆元]{id="math.abstract-algebra.inverse-element"}（inverse element）$g^{-k}$也在$H$里，两个幂次里总有一个是正的。由良序原理（well-ordering principle，见[数学归纳法](lesson:math.logic-sets.induction#def-well-ordering)），这样的正整数里有最小的$m$。

$H$含$g^m$。由[含$g$的子群都包含$\langle g\rangle$](lesson:math.abstract-algebra.subgroups#thm-generated-subgroup)，${\langle g^m\rangle\subseteq H}$。反过来，任取${g^k\in H}$，用带余除法（division with remainder）写${k=qm+r}$，${0\le r<m}$。由[幂的运算律](lesson:math.abstract-algebra.subgroups#thm-power-laws)，${g^r=g^k(g^m)^{-q}}$，也在$H$里。

$m$最小，所以${r=0}$，${g^k=(g^m)^q}$。$g$的阶是$n$时，${g^n=e\in H}$。照样写${n=qm+r}$，同样得${r=0}$，即${m\mid n}$。
:::

${(\Z,+)=\langle1\rangle}$里，$g^m$就是$m$。所以$\Z$的子群恰好是$m\Z$，${m=0,1,2,\dots}$。${m\ge1}$时，$m$是$m\Z$里最小的正数，所以这些子群各不相同。

[整除与最大公因数](lesson:math.abstract-algebra.divisibility#thm-bezout)里，:term[贝祖定理]{id="math.abstract-algebra.bezout-theorem"}（Bézout's identity）也是这样证的。

### 生成元的幂的阶

$[k]$的:term[阶]{id="math.abstract-algebra.element-order"}，就是每次升$k$个半音、回到 C 要走的步数。小三度 4 步就回来，纯五度要走满 12 步。

::anchor{id="thm-power-order"}
**定理 2**　设$g$是:term[群]{id="math.abstract-algebra.group"}（group）$G$的元素，$k$是整数。(1) 若${\ord(g)=n}$，则${\ord(g^k)=\frac n{\gcd(n,k)}}$。(2) 若$g$是无限阶的，${k\ne0}$，则$g^k$也是无限阶的。

读法：步长和$n$的:term[最大公因数]{id="math.abstract-algebra.gcd"}（greatest common divisor）越大，回来得越早。

:::proof
**证明**：(1) 记${d=\gcd(n,k)}$，写${n=dn'}$，${k=dk'}$。由:term[贝祖定理]{id="math.abstract-algebra.bezout-theorem"}，有整数$x,y$使${nx+ky=d}$。两边除以$d$，得${n'x+k'y=1}$。所以$n'$与$k'$:term[互素]{id="math.abstract-algebra.coprime"}（coprime）。

由幂的运算律，${(g^k)^j=g^{kj}}$。由[阶的定理](lesson:math.abstract-algebra.subgroups#thm-order)，它是$e$当且仅当${n\mid kj}$，即${n'\mid k'j}$。由欧几里得引理（Euclid's lemma，见[整除与最大公因数](lesson:math.abstract-algebra.divisibility#thm-euclid-lemma)），这推出${n'\mid j}$，反过来也对。所以使${(g^k)^j=e}$的最小正整数$j$是$n'$。

(2) ${j\ne0}$时${kj\ne0}$。由阶的定理的 (2)，${g^{kj}\ne g^0=e}$。
:::

::anchor{id="thm-generators"}
**推论**　设${G=\langle g\rangle}$。(1) $G$是$n$:term[阶]{id="math.abstract-algebra.group-order"}（order of a group）的时，$g^k$是$G$的:term[生成元]{id="math.abstract-algebra.generator"}当且仅当${\gcd(n,k)=1}$。所以$G$恰有$\varphi(n)$个生成元，$\varphi$是:term[欧拉函数]{id="math.abstract-algebra.euler-phi"}（Euler's totient function）。(2) $G$是无限阶的时，生成元只有$g$和$g^{-1}$。

读法：$n$个元素里，幂次和$n$互素的那些，才能单独生成整个群。

:::proof
**证明**：(1) $G$有$n$个元素，由阶的定理，${\ord(g)=n}$。$\langle g^k\rangle$含于$G$，有$\ord(g^k)$个元素。它等于$G$当且仅当${\ord(g^k)=n}$，由定理 2，即${\gcd(n,k)=1}$。

$G$的元素是$e,g,\dots,g^{n-1}$，各不相同。要数的就是$0,1,\dots,n-1$里与$n$互素的数。把$0$换成$n$，与$n$的最大公因数不变。所以个数和$1,2,\dots,n$里的一样，是$\varphi(n)$。

(2) $G$是无限阶的，所以$g$也是：否则$\langle g\rangle$只有有限个元素。设${\langle g^k\rangle=G}$，则$g$是某个${(g^k)^j=g^{kj}}$。由阶的定理的 (2)，${kj=1}$，所以${k=\pm1}$。

反过来，$\langle g^{-1}\rangle$含${(g^{-1})^{-1}=g}$，也就含整个$G$。所以$g^{-1}$也是生成元。又${g^2\ne e}$，所以${g\ne g^{-1}}$。
:::

所以 12 个音里，能走遍的步长是 1、5、7、11 个半音。

### 有限循环群的子群

$\Z_{12}$的:term[子群]{id="math.abstract-algebra.subgroup"}有哪些？由定理 1，除$\{[0]\}$外的子群都是某个$\langle[m]\rangle$，$m$整除 12。$m$取 1、2、3、4、6、12，依次得到有 12、6、4、3、2、1 个元素的子群。${m=12}$时正是$\{[0]\}$，一共 6 个。

::anchor{id="thm-cyclic-subgroups"}
**定理 3**　设${G=\langle g\rangle}$是$n$:term[阶]{id="math.abstract-algebra.group-order"}:term[循环群]{id="math.abstract-algebra.cyclic-group"}。对$n$的每个正因数$d$，$G$恰有一个$d$阶子群，就是$\langle g^{n/d}\rangle$。$G$的子群的阶都整除$n$，所以没有别的子群。

读法：$n$有几个正因数，$G$就有几个子群，每种大小各一个。

:::proof
**证明**：$\frac nd$整除$n$，所以${\gcd\bigl(n,\frac nd\bigr)=\frac nd}$。由定理 2，$g^{n/d}$的:term[阶]{id="math.abstract-algebra.element-order"}是$d$。所以$\langle g^{n/d}\rangle$有$d$个元素。

反过来，设${H\le G}$。${H=\{e\}}$时，它有 1 个元素，就是$\langle g^n\rangle$。否则由定理 1，${H=\langle g^m\rangle}$，$m$整除$n$。

$m$整除$n$，${\gcd(n,m)=m}$。由定理 2，$H$有$\frac nm$个元素，这个数整除$n$。$H$有$d$个元素时，${m=\frac nd}$。所以$H$就是$\langle g^{n/d}\rangle$。
:::

一般的:term[有限群]{id="math.abstract-algebra.finite-group"}（finite group）里，子群的阶也整除群的阶，见[陪集与拉格朗日定理](lesson:math.abstract-algebra.cosets-lagrange)。

$\Z_{12}$的子群按含于关系画出来，就是 12 的正因数按整除画的:term[哈斯图]{id="math.logic-sets.hasse-diagram"}（Hasse diagram），见几何图像。

## 几何图像

![左边六个小钟面，每个钟面上 12 个点，0 在正上方，顺时针排。用强调色标出的点是一个子群的元素，依次连成图形。最上面一个是 1 生成的子群，12 个元素，12 个点全是强调色，连成正十二边形；第二层左边是 3 生成的，4 个元素，连成正方形，右边是 2 生成的，6 个元素，连成正六边形；第三层左边是 6 生成的，2 个元素，是一条竖直的直径，右边是 4 生成的，3 个元素，连成正三角形；最下面是 0 生成的，1 个元素，只有正上方一个点。每个钟面旁写着生成元和元素个数。线连着最下面和第三层的两个，第三层左边和第二层的两个，第三层右边和第二层右边，第二层的两个和最上面。右边一个大钟面，12 个点从正上方起顺时针标着 C、C♯、D、E♭、E、F、F♯、G、G♯、A、B♭、B，C 的点画得大一些。一条强调色的折线从 C 出发，依次连 G、D、A、E、B、F♯、C♯、G♯、E♭、B♭、F，再回到 C，连成十二角星，第一段上有箭头。下面写着从 C 起每次升 7 个半音，一笔走遍 12 个音](z12-subgroups.svg)

左图的六个小钟面是$\Z_{12}$的 6 个:term[子群]{id="math.abstract-algebra.subgroup"}。线连着的两个子群，下面的含于上面的，元素个数也整除上面的。整幅图就是 12 的正因数按整除画的:term[哈斯图]{id="math.logic-sets.hasse-diagram"}，形状和[偏序与全序](lesson:math.logic-sets.partial-orders)几何图像的左图一样。两个子群一个含于另一个，当且仅当元素个数整除，一般的证明见第 6 题。

右图从 C 起每次升一个纯五度，一笔走遍 12 个音名，这就是五度圈（circle of fifths）。

## 例题

### 例 1　等分八度的和弦

十二平均律（twelve-tone equal temperament）里，从 C 起按固定的步长往上叠音，叠到回到 C 为止。步长取 1 到 11 个半音，能叠出哪几组音？每组由哪几种步长叠出？

**为什么想到这么做**：步长$k$叠出的音正是$\langle[k]\rangle$。定理 3 列出了全部:term[子群]{id="math.abstract-algebra.subgroup"}，定理 2 说$[k]$落在哪一个里。

**推导**：由定理 2，$\langle[k]\rangle$有$\frac{12}{\gcd(12,k)}$个元素。由定理 3，元素个数相同，就是同一个子群。按$\gcd(12,k)$把 1 到 11 分组。

下表的半音阶（chromatic scale）、减七和弦（diminished seventh chord）、增三和弦（augmented triad）是乐理的叫法。

| 音数 | 步长 | 叠出的音 | 名称 |
| --- | --- | --- | --- |
| 12 | 1、5、7、11 | 全部 12 个 | 半音阶 |
| 6 | 2、10 | C、D、E、F♯、G♯、B♭ | 全音音阶 |
| 4 | 3、9 | C、E♭、F♯、A | 减七和弦 |
| 3 | 4、8 | C、E、G♯ | 增三和弦 |
| 2 | 6 | C、F♯ | 三全音 |

叠得出的只有这五组，没有 5 个音的一组。各组的步长依次有 4、2、2、2、1 种。

### 例 2　周期蝉和天敌

北美有一类周期蝉（periodical cicada），每 17 年才一齐钻出地面一次。设想有种天敌每 6 年大量出现一次，某年两者同时出现。记那一年为第 0 年，前后都算，两者同年出现的是哪些年？蝉的周期换成 12 年呢？

**为什么想到这么做**：蝉出现的年份是$17\Z$，天敌的是$6\Z$，都是$(\Z,+)$的:term[子群]{id="math.abstract-algebra.subgroup"}。要找的是它们的交。

**推导**：交也是子群：$0$在里面，交里两数之差也在交里，由[子群判别](lesson:math.abstract-algebra.subgroups#thm-subgroup-test)即得。由定理 1，交是$m\Z$，$m$是交里最小的正数，即 17 和 6 的[最小公倍数](lesson:math.abstract-algebra.divisibility#def-lcm)（least common multiple）。

17 和 6 :term[互素]{id="math.abstract-algebra.coprime"}，所以${m=102}$。两者每 102 年碰一次面，蝉钻出 6 次才撞上一次天敌。

12 年的蝉却每次都撞上：${12\Z\cap6\Z=12\Z}$。有一种假说认为，周期取素数，蝉就少和周期更短的天敌碰面。

## 常见误区

- 「${\ord(g^k)=\frac{\ord(g)}k}$。」不对：$\Z_{12}$的$[8]$是$8[1]$，:term[阶]{id="math.abstract-algebra.element-order"}却是 3，见[子群与循环群](lesson:math.abstract-algebra.subgroups)例 2。由定理 2，$k$是正整数时，这个式子当且仅当$k$整除$\ord(g)$时成立。
- 「$d$:term[阶]{id="math.abstract-algebra.group-order"}:term[子群]{id="math.abstract-algebra.subgroup"}只有一个，阶是$d$的元素也就只有一个。」不对：在$\Z_{12}$里，$[4]$和$[8]$的阶都是 3，生成同一个子群。3 阶子群只有一个，它的两个:term[生成元]{id="math.abstract-algebra.generator"}却都是 3 阶的。
- 「子群都是:term[循环群]{id="math.abstract-algebra.cyclic-group"}。」不对：定理 1 只管循环群的子群。[子群与循环群](lesson:math.abstract-algebra.subgroups)例 1 的$V$是$D_4$的子群，就不是循环群。
