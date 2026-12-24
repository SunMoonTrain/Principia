---
id: math.logic-sets.functions
title: |
  映射
goal: |
  会用定义域、陪域和对应法则说清一个映射，并区分映射的像集与陪域。
prerequisites: [math.logic-sets.cartesian-product]
minutes: 39
summary: |
  映射给定义域的每个元素恰好一个像；像集不一定等于陪域。
status: reviewed
---

## 这一节要回答的问题

让班里每个学生对应自己的生日，说得很清楚。倒过来，让每个日子对应那天过生日的学生，就说不清了。两句话里都是「对应」，差在哪里？

再看${y=x^2}$。甲说，该取到的数它全取到了。乙说，它取不到负数，没有全取到。两人说的是同一个式子，谁说得对？

要说清一个:term[映射]{id="math.logic-sets.map"}（map），得交代哪几样东西？

## 讲解

### 映射

每个学生都有生日，而且只有一个，所以「他的生日」指得出是哪一天。倒过来，一个班不到 366 人，总有些日子没人过生日。又可能有几个人在同一天过。这两种日子，「那天过生日的学生」都指不出是哪一个。

数之间的对应也一样：

- 把每个正整数$n$对应到$\frac1n$，合格。
- 在$\R$上让$x$对应$\frac1x$，不合格。$0$没有对应的数。
- 把正数$x$对应到满足${y^2=x}$的实数$y$，不合格。每个$x$都对应了两个数。

:term[有限集]{id="math.logic-sets.finite-set"}（finite set）之间的对应可以逐个列出。取${A=\{1,2,3\}}$，${B=\{a,b,c,d\}}$，四个字母互不相同。让$1$、$2$都对应$a$。再让$3$对应$c$，这也合格。

::anchor{id="def-map"}
设$A$、$B$是集合。如果按某个对应法则（rule）$f$，$A$的每个元素$x$都恰好对应$B$的一个元素，这个元素记作$f(x)$，就说$f$是从$A$到$B$的:term[映射]{id="math.logic-sets.map"}（map，也叫 mapping），记作$f:A\to B$。$A$叫作$f$的:term[定义域]{id="math.logic-sets.domain"}（domain），$B$叫作$f$的:term[陪域]{id="math.logic-sets.codomain"}（codomain）。

读法：给$A$的每个元素指定一个结果，不能不给，也不能给两个。

为什么要求恰好一个：这样$f(x)$才指得出是哪个元素。「恰好一个」就是[多重量词](lesson:math.logic-sets.nested-quantifiers#def-exactly-one)里的「至少一个」加「至多一个」。$\frac1x$那个对应在$0$处缺了前一半。${y^2=x}$那个缺了后一半。

这个要求只管$A$这一边。$B$的元素有没有被对应到、被对应几次，定义不管。两个学生同一天生日，不要紧。

边界情况：定义域换成$\R\setminus\{0\}$，「$x$对应$\frac1x$」就是映射。

现行课本把对应法则叫「对应关系」。本站不这样叫，免得和:term[二元关系]{id="math.logic-sets.binary-relation"}（binary relation）混淆。

记号里有两种箭头：

- $f:A\to B$表示一个从$A$到$B$的映射。这里的$\to$连接两个集合，不是「趋于」。
- $x\mapsto f(x)$读作「把$x$送到$f(x)$」。$\mapsto$连接两个元素，例如$x\mapsto x^2$是$\R\to\R$的映射。

::anchor{id="def-function"}
定义域和陪域都是$\R$的:term[子集]{id="math.logic-sets.subset"}（subset）的映射，叫作函数（function）。

读法：函数就是把实数送到实数的映射。

为什么这样定义：中学的函数是「一个数对应一个数」，这样它就是映射的特例。数列$\{a_n\}$是$\N^+\to\R$的映射。$n$对应的数就是$a_n$。

只写式子、不写定义域时，默认定义域是使式子有意义的全体实数，陪域取$\R$。

边界情况：自变量是点，或者取值是向量、复数时，习惯上也叫函数。这样的有:term[多元函数]{id="math.vector-calculus.multivariable-function"}（function of several variables）、:term[向量值函数]{id="math.vector-calculus.vector-valued-function"}（vector-valued function）和:term[复变函数]{id="math.complex-analysis.complex-function"}（function of a complex variable）。「函数」和「映射」常常混用，也有叫变换（transformation）、算子（operator）的。

### 像与像集

前面逐个列出的那个:term[映射]{id="math.logic-sets.map"}，把$1$、$2$都送到$a$。没有元素送到$b$、$d$。

::anchor{id="def-image"}
设$f:A\to B$，$x\in A$，$f(x)$叫作$x$在$f$下的像（image）。

读法：$x$被送到的那个元素，就是$x$的像。这句话常常要说，所以起个名字。

边界情况：不同的$x$可以有同一个像，如上面的$1$、$2$。

::anchor{id="def-range"}
$A$中所有元素的像组成的集合$\{f(x):x\in A\}$，叫作$f$的:term[像集]{id="math.logic-sets.range"}（range），记作$f(A)$。数集之间的映射的像集，就是中学说的值域。

读法：把取到的值收在一起，就是像集。拿生日来说，陪域是一年里的全部日子，像集只有班里真有人过生日的那些日子。

为什么这样定义：:term[陪域]{id="math.logic-sets.codomain"}只是事先说好值落在哪个集合里，像集才是实际取到的值。像集是陪域的:term[子集]{id="math.logic-sets.subset"}，未必相等。

现在回答开头的$x^2$。${x^2\ge0}$，而每个${y\ge0}$都等于$(\sqrt y)^2$。所以不管下面哪一种看法，像集都是$[0,+\infty)$。

- 看成$\R\to[0,+\infty)$的映射，像集等于陪域。甲是这样看的。
- 看成$\R\to\R$的映射，像集比陪域小，负数取不到。乙是这样看的。

两人都没说错，只是都没把陪域说出来。

边界情况：英文的 range 有的书指陪域，本站指像集。线性代数把:term[线性映射]{id="math.linear-algebra.linear-map"}（linear map）$T$的像集记作$\operatorname{im}T$，叫作$T$的:term[像]{id="math.linear-algebra.image"}（image）。那里说的「目标空间」（target space）就是陪域。

::anchor{id="def-map-equality"}
设$f:A\to B$，$g:C\to D$。如果$A=C$，$B=D$，并且每个$x\in A$都有$f(x)=g(x)$，就说$f$与$g$相等，记作$f=g$。

读法：定义域、陪域、每一点的像，三样都一样，才是同一个映射。

为什么陪域也要相同：甲、乙的回答不同，就是因为陪域不同。以后讲:term[满射]{id="math.logic-sets.surjective"}（surjection）时，也要问$f$是否取遍了陪域，见[单射、满射与双射](lesson:math.logic-sets.injective-surjective)。所以$\R\to\R$和$\R\to[0,+\infty)$的$x\mapsto x^2$是两个映射。

边界情况：只看这三样，不看式子。$\frac{x^2-1}{x-1}$约分以后是$x+1$，两者却不是同一个函数。前者默认的:term[定义域]{id="math.logic-sets.domain"}是$\R\setminus\{1\}$，后者的是$\R$。把两者的定义域都取成$\R\setminus\{1\}$，陪域都取$\R$，它们就相等了。

### 映射的图像

函数${y=x^2}$的图像是所有点$(x,x^2)$组成的抛物线。

::anchor{id="def-graph"}
:term[映射]{id="math.logic-sets.map"}$f:A\to B$的图像（graph）是:term[笛卡儿积]{id="math.logic-sets.cartesian-product"}（Cartesian product）$A\times B$的:term[子集]{id="math.logic-sets.subset"}$\{(x,f(x)):x\in A\}$。

读法：把每个$x$和它的像配成一个:term[有序对]{id="math.logic-sets.ordered-pair"}（ordered pair），全收在一起，就是图像。

为什么这样定义：$A$、$B$都是数集时，它就是平面上函数的图像。

反过来，$A\times B$的子集$G$什么时候是某个$f:A\to B$的图像？当且仅当每个$x\in A$都恰有一个$y\in B$使$(x,y)\in G$，证明见第 5 题。数集之间，就是过$x$轴上$A$的每一点画竖直线，都和$G$恰有一个交点。所以映射也可以看成一种特殊的:term[关系]{id="math.logic-sets.binary-relation"}。

边界情况：单位圆${\{(x,y):x^2+y^2=1\}}$不是任何$[-1,1]\to\R$的映射的图像。${x=0}$时有${y=1}$、${y=-1}$两个。

### 几种常见的映射

把每个元素留在原处，也是一个:term[映射]{id="math.logic-sets.map"}。

::anchor{id="def-identity-map"}
把集合$A$的每个元素映成它自己的映射$A\to A$，$x\mapsto x$，叫作$A$上的:term[恒等映射]{id="math.logic-sets.identity-map"}（identity map），记作$\mathrm{id}_A$。

读法：什么也不动，也算一个映射。

为什么单独起名：以后做:term[复合]{id="math.logic-sets.composite-map"}（composition）$g\circ f$时，它就像乘法里的$1$，见[复合映射与逆映射](lesson:math.logic-sets.composition-inverse)。边界情况：$A\ne B$时，$\mathrm{id}_A$和$\mathrm{id}_B$的:term[定义域]{id="math.logic-sets.domain"}不同，是两个映射。

::anchor{id="def-constant-inclusion"}
设$b\in B$，把$A$的每个元素都映成$b$的映射$A\to B$叫作:term[常值映射]{id="math.logic-sets.constant-map"}（constant map）。$A\subseteq B$时，$A\to B$的$x\mapsto x$叫作:term[包含映射]{id="math.logic-sets.inclusion-map"}（inclusion map）。

读法：常值映射让所有元素共用一个像。包含映射把$A$的元素当作$B$的元素，元素本身不动。两者都常用，所以起了名字。

边界情况：包含映射和$\mathrm{id}_A$的对应法则一样。$A\ne B$时:term[陪域]{id="math.logic-sets.codomain"}不同，它们就是两个映射。

把偶数映成$1$、奇数映成$0$，得到一个$\N\to\{0,1\}$的映射。它记下了哪些自然数是偶数。

::anchor{id="def-indicator-function"}
设$S\subseteq A$。在$S$的元素处取$1$、在$A$的其余元素处取$0$的映射$A\to\{0,1\}$，叫作$S$的:term[指示函数]{id="math.logic-sets.indicator-function"}（indicator function，也叫示性函数），记作$\mathbf 1_S$。

读法：逐个元素问「在不在$S$里」，在就记$1$，不在就记$0$。

为什么起名：「属不属于$S$」就这样成了一个映射。由它又认得出$S$，见例 2。

边界情况：${S=\varnothing}$时它总取$0$。${S=A}$时它总取$1$。这两种都是常值映射。

定义域也可以是:term[笛卡儿积]{id="math.logic-sets.cartesian-product"}。加法就是$\Z\times\Z\to\Z$的映射$(a,b)\mapsto a+b$。这时$f((a,b))$简写成$f(a,b)$。

定义域是:term[有限集]{id="math.logic-sets.finite-set"}时，映射就是一张对照表，可以画成箭头图（arrow diagram）。

## 几何图像

![三幅箭头图，每幅左边的椭圆里是 1、2、3，右边的椭圆里是 a、b、c、d。左图 1 和 2 都指向 a，3 指向 c，a 和 c 用强调色，下面写着是映射、像集由 a、c 组成、陪域是 a、b、c、d 四个元素；中图 1 同时指向 a 和 b，2 指向 c，3 指向 d，下面写着不是映射、1 对应了两个元素；右图 1 指向 a，2 指向 b，3 没有箭头，下面写着不是映射、3 没有对应的元素](arrow-diagrams.svg)

三幅箭头图的左边都是${A=\{1,2,3\}}$，右边都是${B=\{a,b,c,d\}}$，四个字母互不相同。箭头从$x$指向和它对应的元素。

- 左图每个元素恰好发出一个箭头，是:term[映射]{id="math.logic-sets.map"}。:term[像集]{id="math.logic-sets.range"}$\{a,c\}$用强调色画。$b$、$d$不是任何元素的像，:term[陪域]{id="math.logic-sets.codomain"}却仍是整个$B$。
- 中图$1$发出两个箭头，不是映射。
- 右图$3$没有箭头，也不是映射。

:::anim{component="function-plot"}
range: { x: [-2.3, 2.3], y: [-0.6, 5.4] }
functions:
  - expr: "x^2 + 0*sqrt(x - a) + 0*sqrt(2 - x)"
    label: |
      $y=x^2$，$a\le x\le2$
  - expr: "4"
    label: |
      像集的上端
  - expr: "max(a, 0)^2"
    label: |
      像集的下端
points:
  - { x: "a", y: "a^2" }
  - { x: "2", y: "4" }
sliders:
  - name: a
    min: -2
    max: 1.5
    step: 0.1
    default: -1
    label: |
      $a$
:::

曲线（蓝）是${f(x)=x^2}$在$[a,2]$上的部分，两端画成圆点。两条横线（橙、绿）之间的纵坐标，连同两端，就是像集。这里$f$的:term[定义域]{id="math.logic-sets.domain"}取$[a,2]$，陪域取$\R$。

拖动$a$，定义域跟着变，像集却不一定变。从$-2$拖到$0$，像集一直是$[0,4]$。${a>0}$以后才缩成$[a^2,4]$。陪域始终是整条纵轴。

图上横轴写作 x，纵轴写作 y，就是$x$和$f(x)$。

## 例题

### 例 1　求像集

设$f:[0,3]\to\R$，${f(x)=x^2-2x}$。求$f$的:term[像集]{id="math.logic-sets.range"}$f([0,3])$。

**为什么想到这么做**：配方得${f(x)=(x-1)^2-1}$，最小值是${f(1)=-1}$，最大值是${f(3)=3}$。猜像集是$[-1,3]$。

证两个集合相等就证互相包含，见[集合与子集](lesson:math.logic-sets.sets#thm-set-equality)。要证的是两件事：值都在$[-1,3]$里，$[-1,3]$里的每个数也都取得到。

**推导**：先证${f([0,3])\subseteq[-1,3]}$。设${x\in[0,3]}$，则${-1\le x-1\le2}$，所以${0\le(x-1)^2\le4}$。于是${-1\le f(x)\le3}$。

再证${[-1,3]\subseteq f([0,3])}$。任取${y\in[-1,3]}$，则${0\le y+1\le4}$。令${x=1+\sqrt{y+1}}$，则${1\le x\le3}$，它属于$[0,3]$。又有${f(x)=(\sqrt{y+1})^2-1=y}$，所以$y$取得到。

两边互相包含，${f([0,3])=[-1,3]}$。

只看两端的值${f(0)=0}$、${f(3)=3}$，会漏掉中间取到的负数。像集比:term[陪域]{id="math.logic-sets.codomain"}$\R$小得多。陪域改成$[-1,3]$，就是另一个:term[映射]{id="math.logic-sets.map"}，它的像集等于陪域。

### 例 2　到$\{0,1\}$的映射

${A=\{1,2,3\}}$到$\{0,1\}$的:term[映射]{id="math.logic-sets.map"}有几个？它们和$A$的:term[子集]{id="math.logic-sets.subset"}怎样对得上？

**为什么想到这么做**：给出映射，就是给每个元素挑一个像。每个元素有两种挑法，用乘法原理（multiplication principle）。$f$由「哪些元素的像是$1$」完全确定，这正是挑一个子集。

**推导**：三个元素的像各有$0$、$1$两种取法。由乘法原理，映射有${2\times2\times2=8}$个。

每个映射$f$给出一个子集${\{x\in A:f(x)=1\}}$。反过来，每个子集$S$给出它的:term[指示函数]{id="math.logic-sets.indicator-function"}$\mathbf 1_S$。

先由$f$写出子集，再取这个子集的指示函数，得到的还是$f$。从$S$出发，走一圈也回到$S$。所以映射和子集一样多，和[集合与子集](lesson:math.logic-sets.sets#thm-subset-count)里的$2^3$对上。

挑子集，就是让每个元素表一次态，要还是不要。三个元素都表了态，子集就定了。

## 常见误区

- 「:term[陪域]{id="math.logic-sets.codomain"}就是:term[值域]{id="math.logic-sets.range"}。」不对：值域是像集，是实际取到的值。陪域只要求装得下这些值。例 1 的$f$陪域是$\R$，值域是$[-1,3]$。
- 「两个:term[映射]{id="math.logic-sets.map"}的式子一样，它们就相等。」不对：:term[定义域]{id="math.logic-sets.domain"}、陪域也要一样。$\Z\to\Z$和$\Z\to\R$的$n\mapsto2n$式子相同，陪域不同，是两个映射。
- 「映射要求$B$的每个元素都是某个元素的像。」不对：定义只要求$A$的每个元素恰有一个像。例如$\R\to\R$的$x\mapsto x^2$，负数都不是像。每个元素都是像，是:term[满射]{id="math.logic-sets.surjective"}的要求，见[单射、满射与双射](lesson:math.logic-sets.injective-surjective)。
- 「$f$和$f(x)$是一回事。」不对：$f$是映射，$f(x)$是$x$的像，是陪域里的一个元素。常说的「函数${f(x)=x^2}$」是简便说法，指的是映射$x\mapsto x^2$。
