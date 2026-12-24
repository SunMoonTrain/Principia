---
id: math.abstract-algebra.maximal-ideals
title: |
  素理想、极大理想与域
goal: |
  会判断理想是不是素理想或极大理想，知道商环是域当且仅当理想极大，并由此造出新的域。
prerequisites: [math.abstract-algebra.ideals, math.abstract-algebra.polynomial-rings]
minutes: 79
summary: |
  交换环对理想作商：理想素则商是整环，理想极大则商是域。
status: reviewed
---

## 这一节要回答的问题

给实数添一个新数，规定它的平方等于$-1$，就得到复数。不是 0 的复数，个个都能当除数。

照样再添一个，规定它的平方等于 1，而它不是 1，也不是$-1$。或者规定它的平方等于 0，而它不是 0。加、减、乘都没有毛病，除法却出了事：有些数明明不是 0，就是当不了除数。

三条规定只差一个常数。凭什么一条添出了:term[域]{id="math.abstract-algebra.field"}（field），另两条添不出来？

## 讲解

### 三条规定一起算

「平方等于$-1$」说的是，新数代进${x^2+1}$得 0。在[理想与商环](lesson:math.abstract-algebra.ideals)里，把${x^2+1}$看成 0，就是到:term[商环]{id="math.abstract-algebra.quotient-ring"}（quotient ring）$\R[x]/(x^2+1)$里去算。$x$所在的类，就是那个新数。

另两条规定，就是把${x^2-1}$或$x^2$看成 0。三条可以一起算。设$c$是实数，规定${\alpha^2=c}$。

见到$\alpha^2$就换成$c$。所以每个得数都化得成$a+b\alpha$，两个系数是实数。拿它乘上$a-b\alpha$：

$$
(a+b\alpha)(a-b\alpha)=a^2-cb^2.
$$

右边是普通的实数，记作$N$。$N$不是 0 时，两边除以$N$，就看出$a+b\alpha$是:term[可逆元]{id="math.abstract-algebra.unit"}（unit）。它的:term[逆元]{id="math.abstract-algebra.inverse-element"}（inverse element）是$\frac{a-b\alpha}N$。

麻烦只会出在$N$是 0 的时候。

| 规定 | $N$ | 什么时候$N$是 0 |
| --- | --- | --- |
| ${\alpha^2=-1}$ | $a^2+b^2$ | 只有${a=b=0}$ |
| ${\alpha^2=1}$ | $a^2-b^2$ | ${b=a}$或${b=-a}$ |
| ${\alpha^2=0}$ | $a^2$ | ${a=0}$ |

第一行，不是 0 的个个可逆，所以是:term[域]{id="math.abstract-algebra.field"}。

后两行，${N=0}$的那些数里，不是 0 的都是:term[零因子]{id="math.abstract-algebra.zero-divisor"}（zero divisor）。乘上不是 0 的$a-b\alpha$，就得了 0。例如

$$
(1+\alpha)(1-\alpha)=0,\qquad \alpha\cdot\alpha=0,
$$

前一式属于第二行，后一式属于第三行。第二行的那一对，在[理想与商环](lesson:math.abstract-algebra.ideals)第 8 题里见过。可逆元都不是零因子，所以零因子当不了除数。

### 余式的写法只有一种

这张表有一处说得太快。$1+\alpha$凭什么不是 0？换来换去，会不会把 0 也化成了$1+\alpha$的样子？要是那样，它就不算:term[零因子]{id="math.abstract-algebra.zero-divisor"}了。

规定更复杂时，也躲不开这个问题。给有理数添一个新数$\alpha$，规定${\alpha^3=\alpha+1}$。那么$\alpha^5$等于什么？见到$\alpha^3$就换掉：

$$
\alpha^5=\alpha^2\cdot\alpha^3=\alpha^3+\alpha^2=\alpha^2+\alpha+1.
$$

剩下的都不到三次，换不动了。所以每个得数，都化得成$c_0+c_1\alpha+c_2\alpha^2$的样子。

会不会同一个数，用两种走法化成了两个样子？多项式的带余除法管着这件事。

::anchor{id="thm-polynomial-quotient"}
**定理**　设$F$是:term[域]{id="math.abstract-algebra.field"}，${f\in F[x]}$不是$0$，${\deg f=n\ge1}$。记$\alpha$为$x$在$F[x]/(f)$里的类。则 (1) $F[x]/(f)$的每个类里，恰有一个多项式是$0$或:term[次数]{id="math.abstract-algebra.polynomial-degree"}（degree）小于$n$；(2) 把$F$的每个元素送到它所在的类，是单射（injective），也是:term[环同态]{id="math.abstract-algebra.ring-homomorphism"}（ring homomorphism），所以$F$可以看成$F[x]/(f)$的:term[子环]{id="math.abstract-algebra.subring"}（subring）；(3) ${f(\alpha)=0}$，并且每个元素恰有一种办法写成${c_0+c_1\alpha+\dots+c_{n-1}\alpha^{n-1}}$，系数取自$F$。

:::proof
**证明**：(1) 任取$g$。由[带余除法](lesson:math.abstract-algebra.polynomial-rings#thm-polynomial-division)，${g=qf+r}$，余式$r$是 0，或次数小于$n$。$F$是域，$f$的首项系数可逆，所以除得动。$g$和$r$相差$f$的倍数，在同一类里。

设同一类里有两个这样的多项式$r$、$r'$。它们的差是$f$的倍数。非零的倍数，次数至少是$n$，这个差却没有那么高的次数。所以差是$0$，${r=r'}$。

(2) 取类保持加法、乘法和$1$，所以是环同态。$F$的元素是常数，都是$0$或次数为 0，而${n\ge1}$。由 (1)，不同的常数在不同的类里。

(3) 类的加法、乘法按代表来算。所以把$\alpha$代进$g$，得到的就是$g$所在的类。取${g=f}$，得${f(\alpha)=0}$。每个类里恰有一个 (1) 说的多项式，把$\alpha$代进它，就是要的写法。
:::

读法：作这个商，就是在$F$里添一个数$\alpha$，对它只有一条要求，${f(\alpha)=0}$。商的元素就是余式。

边界情况：${n=1}$时，余式都是常数，什么也没有添进来。例如$\R[x]/(x-a)$就是$\R$。

两个条件都不能省。

- $F$换成$\Z$，首项系数就未必可逆。在$\Z[x]$里把$2x$看成 0，$x^2$和每个常数都相差一个首项系数是 1 的多项式。它不是$2x$的倍数，所以$x^2$化不成常数。
- $f$是非零常数时，它可逆，$(f)$是整个$F[x]$，商里只剩一个元素。

系数取整数时，只要首项系数是 1，这条定理照样成立，因为带余除法照样做得成。[理想与商环](lesson:math.abstract-algebra.ideals)里数兔子的$\Z[x]/(x^2-x-1)$就是这样。

回头看那张表。$a$、$b$不全是 0 时，$a+b\alpha$是一个非零多项式的类，这个多项式的次数小于 2。由定理的 (1)，它和 0 不在同一类。表站得住。

开头的第一条规定，现在可以认出来了。

::anchor{id="thm-complex-as-quotient"}
**定理**　记$\alpha$为$x$在$\R[x]/(x^2+1)$里的类。则${a+b\alpha\mapsto a+bi}$是${\R[x]/(x^2+1)\to\C}$的:term[环同构]{id="math.abstract-algebra.ring-isomorphism"}（ring isomorphism），这里$a$、$b$取遍实数。

:::proof
**证明**：由上一条定理，每个元素恰有一种办法写成$a+b\alpha$。复数写成$a+bi$，也恰有一种办法。所以这是双射。

加法在两边都是系数分别相加，$1$送到$1$。再看乘法。${\alpha^2=-1}$，所以

$$
(a+b\alpha)(c+d\alpha)=(ac-bd)+(ad+bc)\alpha.
$$

复数的乘法正是按${i^2=-1}$乘开，得数的样子一字不差。
:::

读法：[复数](lesson:math.complex-analysis.complex-numbers)就是实系数多项式除以${x^2+1}$的余式。柯西 1847 年就这样看复数，见[理想与商环](lesson:math.abstract-algebra.ideals)第 8 题。

### 素理想

:term[零因子]{id="math.abstract-algebra.zero-divisor"}从哪里来？看一眼多项式就明白了：

$$
x^2-1=(x+1)(x-1),\qquad x^2=x\cdot x.
$$

我们只规定了乘积是 0，没有规定哪个因子是 0。两个因子到了:term[商环]{id="math.abstract-algebra.quotient-ring"}里，就成了两个不是 0 却乘出 0 的数。

所以要问的是:term[理想]{id="math.abstract-algebra.ideal"}（ideal）自己：会不会有两个外面的元素，一乘就掉了进去？

从这里起，环都是:term[交换环]{id="math.abstract-algebra.commutative-ring"}（commutative ring），另外说明的除外。

::anchor{id="def-prime-ideal"}
设$P$是交换环$R$的理想，${P\ne R}$。若对所有${a,b\in R}$，${ab\in P}$总能推出${a\in P}$或${b\in P}$，就说$P$是$R$的:term[素理想]{id="math.abstract-algebra.prime-ideal"}（prime ideal）。

读法：两个外面的元素，乘不进里面去。

为什么叫「素」：在$\Z$里，素数整除一个乘积，就整除其中一个因子。换成理想$(p)$来说，正是这句话。6 不是素数，2 和 3 都在$(6)$外面，乘起来却进去了。

为什么这样定义：它说的就是商环里没有零因子。

::anchor{id="thm-prime-quotient"}
**定理**　设$P$是交换环$R$的理想。则$R/P$是:term[整环]{id="math.abstract-algebra.integral-domain"}（integral domain），当且仅当$P$是素理想。

:::proof
**证明**：$R/P$是交换环。它的 0 是$P$，$a$的类是 0 就是${a\in P}$。

所以「商里两个元素乘出 0，就有一个是 0」，逐字翻过来就是「${ab\in P}$推出${a\in P}$或${b\in P}$」。

商里${1\ne0}$，就是${1\notin P}$。含有 1 的理想是整个环，所以这也就是${P\ne R}$。整环的两条要求，恰好是素理想的两条要求。
:::

读法：理想素不素，看商环里能不能放心约分。

边界情况：

- $R/\{0\}$就是$R$。所以$\{0\}$是素理想，当且仅当环自己是整环。例如在$\Z$里，$(0)$也是素理想。
- $R$自己不算素理想，尽管「乘进去」那一条它也满足。商$R/R$是:term[零环]{id="math.abstract-algebra.zero-ring"}（zero ring），不是整环。这和「1 不算素数」是同一个道理。

例子：$\Z[x]$里的$(x)$由常数项是 0 的多项式组成。两个常数项都不是 0，乘出来的常数项也不是 0。所以它是素理想。商环只剩下常数项，就是$\Z$。

这个例子也提醒我们，素理想还不够。$\Z$是整环，2 在里面照样当不了除数。要添出:term[域]{id="math.abstract-algebra.field"}，还差一截。

### 只有两个理想的环

先看:term[域]{id="math.abstract-algebra.field"}有什么特别。在域里把一个不是 0 的$a$看成 0，结果怎样？$a^{-1}a$也得是 0，可它是 1，于是什么都成了 0。

所以在域里，看成 0 的要么只有 0，要么是全部，没有中间的选择。反过来，没有中间选择的环就是域。

::anchor{id="thm-field-two-ideals"}
**定理**　设$R$是:term[交换环]{id="math.abstract-algebra.commutative-ring"}，${1\ne0}$。则$R$是域，当且仅当$R$的:term[理想]{id="math.abstract-algebra.ideal"}只有$\{0\}$和$R$。

:::proof
**证明**：设$R$是域，理想$I$里有非零的$a$。$a$可逆，[含可逆元的理想是整个环](lesson:math.abstract-algebra.ideals#thm-ideal-unit)，所以${I=R}$。

反过来，设理想只有这两个。任取${a\ne0}$，看:term[主理想]{id="math.abstract-algebra.principal-ideal"}（principal ideal）$(a)$。它含有$a$，不是$\{0\}$，所以${(a)=R}$。

于是 1 也是$a$的倍数，有${r\in R}$使${ra=1}$。所以$a$可逆。
:::

读法：域是没有东西可以再抹掉的环。

「交换」不能省。二阶实矩阵的环也只有这两个理想，见[理想与商环](lesson:math.abstract-algebra.ideals)第 6 题，可许多非零矩阵不可逆。${1\ne0}$也不能省，不然:term[零环]{id="math.abstract-algebra.zero-ring"}就混了进来。

### 极大理想

现在回到:term[商环]{id="math.abstract-algebra.quotient-ring"}。要让它是:term[域]{id="math.abstract-algebra.field"}，就得没有东西可以再抹掉。

在整数里试一试。先把 6 看成 0。接着还可以把 3 也看成 0，剩下$\Z_3$，算术还在。

再添一个，把 4 也看成 0，那么${4-3=1}$也是 0，全垮了。添别的不是 3 的倍数的数，也一样。停在 3 这里，就到头了。

::anchor{id="def-maximal-ideal"}
设$M$是:term[交换环]{id="math.abstract-algebra.commutative-ring"}$R$的:term[理想]{id="math.abstract-algebra.ideal"}，${M\ne R}$。若没有$R$的理想$I$使${M\subsetneq I\subsetneq R}$，就说$M$是$R$的:term[极大理想]{id="math.abstract-algebra.maximal-ideal"}（maximal ideal）。

读法：把$M$看成 0，算术还没有垮。再多看一个$M$外面的元素为 0，就全成了 0。

为什么要${M\ne R}$：不写这一条，$R$自己也合格，因为它和自己之间插不进东西。可把整个$R$看成 0，什么也没剩下，那不是我们要的。

「极大」不是「最大」。$(2)$和$(3)$都是$\Z$的极大理想，谁也不含谁。它说的是，把不等于$R$的理想按包含排起来，$M$是其中的:term[极大元]{id="math.logic-sets.maximal-element"}（maximal element）。

::anchor{id="thm-maximal-quotient"}
**定理**　设$M$是交换环$R$的理想。则$R/M$是域，当且仅当$M$是极大理想。

:::proof
**证明**：设$M$极大。${M\ne R}$，所以${1\notin M}$，商里${1\ne0}$。

取商里不是 0 的一个类，它的代表$a$不在$M$里。$M$里的元素加上$a$的倍数，得到的全体是理想${M+(a)}$。它比$M$大，多了$a$。$M$极大，所以它是整个环。

1 也在里面，写成${1=m+ra}$，这里${m\in M}$，${r\in R}$。在商里$m$是 0，所以$r$的类乘$a$的类等于 1。这个类可逆，$R/M$是域。

反过来，设$R/M$是域。商里${1\ne0}$，所以${M\ne R}$。设理想$I$比$M$大。它含有一个不在$M$里的元素，记作$a$。

$a$的类不是 0，在商里有:term[逆元]{id="math.abstract-algebra.inverse-element"}。这就是说，有${r\in R}$使${ra-1\in M}$。$ra$和$ra-1$都在$I$里，它们的差 1 也在。所以$I$是整个环，中间没有别的理想。
:::

读法：想造一个域，就去找一个极大理想，再把它看成 0。证明还说出了逆元从哪里来，它就藏在${1=m+ra}$里。

「交换」不能省。取二阶实矩阵的环，它的理想只有两个，$\{0\}$外面再没有别的理想可以插进来。可对它作商，得到的还是那个矩阵环，不是域。

开头的问题有了答案：

- $\R[x]/(x^2+1)$是复数，是域，所以$(x^2+1)$极大。
- $(x^2-1)$含在更大的$(x-1)$里，不极大。它也含在$(x+1)$里。
- $(x^2)$含在更大的$(x)$里，也不极大。

三条规定，差别不在常数是几，在于规定以后还有没有余地，再多规定一条而不垮掉。

::anchor{id="thm-maximal-prime"}
**推论**　交换环的极大理想都是:term[素理想]{id="math.abstract-algebra.prime-ideal"}。

:::proof
**证明**：$M$极大时，$R/M$是域。[域都是整环](lesson:math.abstract-algebra.integral-domains#thm-field-is-domain)，所以$M$是素理想。
:::

读法：能除就能约。反过来不对，前面$\Z[x]$里的$(x)$就是例子。

### 在整数和多项式里找一遍

:term[极大理想]{id="math.abstract-algebra.maximal-ideal"}都是:term[素理想]{id="math.abstract-algebra.prime-ideal"}，反过来不行。那么有多少素理想不极大？先看最熟的$\Z$。

::anchor{id="thm-prime-maximal-integers"}
**定理**　$\Z$的极大理想恰好是$(p)$，$p$是素数。$\Z$的素理想，除了这些，还有$(0)$，再没有别的。

:::proof
**证明**：[$\Z$的理想都是$(n)$](lesson:math.abstract-algebra.ideals#thm-ideals-of-z)，${n\ge0}$。${n=0}$时，商是$\Z$，是:term[整环]{id="math.abstract-algebra.integral-domain"}，不是:term[域]{id="math.abstract-algebra.field"}。

${n\ge1}$时，商是$\Z_n$。[它是整环、它是域、$n$是素数](lesson:math.abstract-algebra.integral-domains#thm-zn-field)，三件事要么都对，要么都不对。用上面两条:term[商环]{id="math.abstract-algebra.quotient-ring"}的定理翻译回来，就得到结论。
:::

读法：在$\Z$里，素和极大只在$(0)$这一处分了家。

换到$\Z[x]$，分家的地方就多了。$(x)$是素理想，不极大。它还有余地：把 2 也看成 0，得到:term[理想]{id="math.abstract-algebra.ideal"}$(2,x)$，由常数项是偶数的多项式组成。

对$(2,x)$作商环，一个多项式只剩下常数项的奇偶，所以商是$\Z_2$。这是域，$(2,x)$极大。于是有

$$
(0)\subsetneq(x)\subsetneq(2,x),
$$

商依次是$\Z[x]$、$\Z$、$\Z_2$。前两个是整环，最后一个是域。

每多看一批元素为 0，数系就小一圈。从能约不能除，一直收到能除为止。

### 总能放大到极大吗

任给一个不等于整个环的:term[理想]{id="math.abstract-algebra.ideal"}，总能放大成:term[极大理想]{id="math.abstract-algebra.maximal-ideal"}吗？

在$\Z$里能。$(0)$含在$(2)$里。${n\ge2}$时，$n$总有一个素因数，$(n)$就含在这个素数生成的理想里。

一般也能。

::anchor{id="thm-contained-in-maximal"}
**定理**　设$R$是:term[交换环]{id="math.abstract-algebra.commutative-ring"}，${1\ne0}$。则每个不等于$R$的理想，都含在某个极大理想里。

想法不难：不极大，就再添一个元素，越添越大。添了无穷多步也不要紧。把这一串理想全部并起来，还是理想，也还不含 1。

难在说清，这样添总有到头的时候。一般的证明要用:term[佐恩引理]{id="math.logic-sets.zorn-lemma"}（Zorn's lemma），见[选择公理与佐恩引理](lesson:math.logic-sets.axiom-of-choice#thm-zorn)，这里不证。

定理只说有，不说是哪一个。真要造:term[域]{id="math.abstract-algebra.field"}，还是得把极大理想拿在手里，像上面那样一个个找出来。

系数取自域$F$时，哪些多项式$f$让$F[x]/(f)$也成为域？这有一个干净的回答，留到[不可约多项式](lesson:math.abstract-algebra.irreducibility)。

### 从域出发的环同态

:term[域]{id="math.abstract-algebra.field"}只有两个:term[理想]{id="math.abstract-algebra.ideal"}，这件事还有一个用处。先看一个小问题：有理数能不能像整数那样，取「除以 5 的余数」？5 送到$[0]$，$\frac15$就没有地方可送了。

::anchor{id="thm-field-hom-injective"}
**定理**　设$F$是域，$S$是:term[环]{id="math.abstract-algebra.ring"}（ring，不必交换），$S$里${1\ne0}$。则每个:term[环同态]{id="math.abstract-algebra.ring-homomorphism"}${\varphi:F\to S}$都是单射。

:::proof
**证明**：:term[核]{id="math.abstract-algebra.kernel"}（kernel）$\ker\varphi$是$F$的理想。$F$是域，所以核只能是$\{0\}$，或整个$F$。

${\varphi(1)=1\ne0}$，1 不在核里，核就不是整个$F$。所以${\ker\varphi=\{0\}}$。由[核与单射](lesson:math.abstract-algebra.ideals#thm-ring-kernel)的那条定理，$\varphi$是单射。
:::

读法：域搬到哪里，都不会有两个元素被压成一个。例如${\Q\to\Z_5}$的环同态一个也没有，$\Q$有无穷多个元素，$\Z_5$装不下。

条件「$F$是域」不能省，${\Z\to\Z_5}$就把 0 和 5 压在了一起。条件${1\ne0}$也不能省，送到:term[零环]{id="math.abstract-algebra.zero-ring"}的映射把什么都压成一个。

## 几何图像

![三个平面并排，横轴是 a，纵轴是 b，点表示实数 a 加上 b 倍的新数。左边新数的平方等于 −1，强调色只有原点一个圆点，下面写着添出一个域。中间新数的平方等于 1，强调色是过原点的两条斜线，纵坐标等于横坐标的一条和等于它的相反数的一条，下面写着两个极大理想。右边新数的平方等于 0，强调色是和纵轴重合的一条竖线，下面写着一个极大理想](new-number-planes.svg)

三个平面依次对应开头的三条规定，点$(a,b)$表示$a+b\alpha$。强调色画的是当不了除数的数，别的点都是:term[可逆元]{id="math.abstract-algebra.unit"}。

每条线自己就是一个:term[理想]{id="math.abstract-algebra.ideal"}。中间的两条，是$1+\alpha$和$1-\alpha$各自的全体倍数。右边的竖线，是$\alpha$的全体倍数。

看中间那幅。从一条线出发，再添线外的一点。它也许落在另一条线上，自己并不可逆。可它加上原来那条线上不是原点的一点，就到了两条线外面，成了可逆的数。

理想一含可逆元，就是整个平面。所以两条线都是:term[极大理想]{id="math.abstract-algebra.maximal-ideal"}。右边那幅更省事，线外的点个个可逆。左边没有这样的线，只有原点当不了除数，所以它是:term[域]{id="math.abstract-algebra.field"}。

## 例题

### 例 1　格雷夫斯兄弟的三元数

1843 年，哈密顿找到了四元数。三元数还有没有救？1845 年前后，格雷夫斯兄弟（John Graves，Charles Graves）和德摩根（Augustus De Morgan）各自又试了一回。

格雷夫斯兄弟借用 1 的立方根。用今天的话说，他们添的新数$j$不等于 1，立方等于 1，元素写成$a+bj+cj^2$，三个系数都是实数。

(1) 这个数系封闭、交换，都没有问题。除法呢？

(2) 不要${j^3=1}$，另挑一个实系数三次多项式$f$，规定${f(j)=0}$。挑得好，能不能换来除法？可以用[零点定理](lesson:math.calculus.closed-interval-properties#thm-zero)（Bolzano's theorem）：连续的图像从负的一边走到正的一边，中间总要经过 0。

(3) ${j^3=1}$的三元数，到底是由什么拼成的？

**为什么想到这么做**：添一个满足三次方程的数，就是在$\R[x]/(f)$里算。它是不是:term[域]{id="math.abstract-algebra.field"}，看$f$拆不拆得开。实系数的三次多项式，总有一个实数根。

**推导**：(1) 由讲解的定理，三个系数由元素唯一确定，所以$1-j$和$1+j+j^2$都不是 0。它们的积是

$$
(1-j)(1+j+j^2)=1-j^3=0.
$$

两个都是:term[零因子]{id="math.abstract-algebra.zero-divisor"}，都当不了除数。

(2) 换什么都不行。首项系数是正数时，三次多项式在很左边是负的，在很右边是正的。图像不断开，中间总要穿过 0。首项系数是负数时，左右对调。

设实数$r$是$f$的根。由[根与一次因式](lesson:math.abstract-algebra.polynomial-rings#thm-root-factor)，${f=(x-r)h}$，$h$是二次的。把$j$代进去，

$$
(j-r)\,h(j)=f(j)=0.
$$

左边两个因子，来自两个:term[次数]{id="math.abstract-algebra.polynomial-degree"}小于 3 的非零多项式，所以都不是 0。又是两个零因子。$(f)$连:term[素理想]{id="math.abstract-algebra.prime-ideal"}都不是。

(3) ${x^3-1=(x-1)(x^2+x+1)}$，后一个因式除以前一个，余 3：

$$
x^2+x+1=(x+2)(x-1)+3.
$$

所以:term[理想]{id="math.abstract-algebra.ideal"}$(x-1)$和$(x^2+x+1)$加起来含有 3，也就含有 1，是整个环。由[中国剩余定理](lesson:math.abstract-algebra.ideals#thm-crt-ideals)，

$$
\R[x]/(x^3-1)\cong\R[x]/(x-1)\times\R[x]/(x^2+x+1).
$$

前一份就是$\R$。后一份里，记$\alpha$为$x$的类，${\alpha^2+\alpha+1=0}$，于是

$$
(2\alpha+1)^2=4(\alpha^2+\alpha+1)-3=-3.
$$

令${\beta=\frac{2\alpha+1}{\sqrt3}}$，则${\beta^2=-1}$。反过来，${\alpha=-\frac12+\frac{\sqrt3}2\beta}$。所以每个元素都写成一个实数加上$\beta$的实数倍，而且写法只有一种。这又是复数。

所以${j^3=1}$的三元数，就是一个实数配一个复数，各算各的。

**这意味着什么**：两份都是域，所以$(x-1)$和$(x^2+x+1)$都是:term[极大理想]{id="math.abstract-algebra.maximal-ideal"}。$(x^3-1)$同时含在两个里面。绕了一圈，没有添出新的除法，只把实数和复数各抄了一遍。

不过这里只试了「添一个新数」的三元数。[环的定义](lesson:math.abstract-algebra.rings)第 5 题里，哈密顿一次添了两个。

### 例 2　电脑里的根号 2

让电脑用通常的双精度小数（double precision）先算$\sqrt2$，再平方，再减 2，得到的不是 0，而是约${4.4\times10^{-16}}$。它把$\sqrt2$存成了小数，存不准。

做代数的软件可以换一个办法，不存小数，只存两个有理数$a$、$b$，代表$a+b\sqrt2$。乘法照${(\sqrt2)^2=2}$去化。这就是在$\Q[x]/(x^2-2)$里算，$x$的类记作$\alpha$。从头到尾没有用到，$\sqrt2$是 1.414 还是别的什么。

(1) 证明$\Q[x]/(x^2-2)$和${E=\{a+b\sqrt2:a,b\in\Q\}}$是:term[同构]{id="math.abstract-algebra.ring-isomorphism"}（isomorphic）的环。再说明$(x^2-2)$是$\Q[x]$的:term[极大理想]{id="math.abstract-algebra.maximal-ideal"}。

(2) 系数换成实数，$(x^2-2)$还是$\R[x]$的极大理想吗？

(3) 问这套程序：$3-2\alpha$比 1 大还是比 1 小？它答得出来吗？

**为什么想到这么做**：左边是商，右边是现成的实数。要把两边对上，就找一个:term[环同态]{id="math.abstract-algebra.ring-homomorphism"}，让它的:term[核]{id="math.abstract-algebra.kernel"}正好是$(x^2-2)$。最自然的是代入$\sqrt2$。

**推导**：(1) ${\varphi:\Q[x]\to\R}$，${\varphi(g)=g(\sqrt2)}$。由[代入的定理](lesson:math.abstract-algebra.polynomial-rings#thm-substitution)，它是环同态。

任取$g$，做带余除法，余式写成$a+bx$，两个系数是有理数：

$$
g=q\cdot(x^2-2)+a+bx,\qquad \varphi(g)=a+b\sqrt2.
$$

所以像就是$E$。

再看核。设${a+b\sqrt2=0}$。假如${b\ne0}$，就有${\sqrt2=-\frac ab}$，可[$\sqrt2$不是有理数](lesson:math.logic-sets.proof-methods#thm-sqrt2)。所以$b$是 0，$a$跟着也是 0。

这就是说，核里的$g$余式是 0，是${x^2-2}$的倍数。反过来，倍数当然在核里。

由[环的同态基本定理](lesson:math.abstract-algebra.ideals#thm-ring-first-isomorphism)，${\Q[x]/(x^2-2)\cong E}$。[整环与域](lesson:math.abstract-algebra.integral-domains)的例 1 用分母有理化证过，$E$是:term[域]{id="math.abstract-algebra.field"}。所以$(x^2-2)$极大。

(2) 不是。在$\R[x]$里，${x^2-2=(x-\sqrt2)(x+\sqrt2)}$，它含在更大的$(x-\sqrt2)$里。同一个多项式，系数的范围一放宽，多出了拆法，就不极大了。

(3) 答不出来。把$\sqrt2$换成$-\sqrt2$，(1) 的推导一字不改，核还是$(x^2-2)$。所以

$$
\alpha\mapsto\sqrt2,\qquad \alpha\mapsto-\sqrt2
$$

各给出一个到$E$的同构。照前一个，$3-2\alpha$约是 0.17，比 1 小。照后一个，它约是 5.83，比 1 大。程序手里只有${\alpha^2=2}$这一条，该用哪一种解释，它分不出。

**这意味着什么**：加减乘除，只靠${\alpha^2=2}$就够了，而且一点误差也没有。要比大小，就得另外告诉电脑，$\alpha$是哪一个平方根。:term[商环]{id="math.abstract-algebra.quotient-ring"}里的$\sqrt2$，是「平方等于 2 的数」，没有正负可言。

## 常见误区

- 「:term[素理想]{id="math.abstract-algebra.prime-ideal"}就是由素数生成的:term[理想]{id="math.abstract-algebra.ideal"}。」不对，$\Z$里的$(0)$就是反例。反过来，换一个环，素数生成的理想未必素。在${\Z[i]=\{a+bi:a,b\in\Z\}}$里，${(3+2i)(3-2i)=13}$，两个因子都不是 13 的倍数。
- 「:term[极大理想]{id="math.abstract-algebra.maximal-ideal"}是最大的那个理想。」不对，可以有很多个，$\Z$里每个素数给出一个。
- 「$F[x]/(f)$的元素是余式，两个余式相乘，照多项式乘开就完了。」不对，乘完还要再取一次余式。在$\R[x]/(x^2+1)$里，两个一次的$\alpha$相乘，得到的是常数$-1$。
