---
id: math.logic-sets.composition-inverse
title: |
  复合映射与逆映射
goal: |
  会求映射的复合，并证明一个映射有逆映射当且仅当它是双射。
prerequisites: [math.logic-sets.injective-surjective]
minutes: 34
summary: |
  $g\circ f$先做$f$；一个映射有逆映射，当且仅当它是双射。
status: reviewed
---

## 这一节要回答的问题

商场里有两样优惠能一起用，一样是打八折，一样是减 50 元。一件标价 200 元的衣服，先打折、再减 50，付 110 元。先减 50、再打折，付 120 元。

同样两步，换了次序就差 10 元。怎样写，才看得出先做的是哪一步？

只看付了多少钱，能不能倒推出标价？上面两种付法都能。换成「满 300 元减 50 元」就不行了：标价 250 元的付 250 元，标价 300 元的也付 250 元。

什么时候倒推得回去？中学求:term[反函数]{id="math.logic-sets.inverse-map"}（inverse function），为什么有时要先截出一段:term[定义域]{id="math.logic-sets.domain"}（domain）？

## 讲解

### 复合映射

设${f(x)=x+1}$，${g(x)=x^2}$，都是$\R\to\R$的:term[映射]{id="math.logic-sets.map"}（map）。先做$f$再做$g$，得到$(x+1)^2$。先做$g$再做$f$，得到$x^2+1$。

::anchor{id="def-composite"}
设${f:A\to B}$，${g:B\to C}$。先做$f$、再做$g$，得到映射$A\to C$，${x\mapsto g(f(x))}$，叫作$f$与$g$的:term[复合映射]{id="math.logic-sets.composite-map"}（composite map），简称复合（composition），记作$g\circ f$；先做的$f$写在右边。数集之间的复合映射，就是中学说的复合函数（composite function）。

读法：$g\circ f$从右往左读，先过$f$，再过$g$。

开头的两样优惠可以这样写。打八折是${d(x)=0.8x}$，减 50 元是${m(x)=x-50}$，都看作${\R\to\R}$的映射，标价太低、算出负数的情形不管。先折后减是$m\circ d$，先减后折是$d\circ m$：

$$
\begin{aligned}
(m\circ d)(x)&=0.8x-50 ,\\
(d\circ m)(x)&=0.8(x-50)=0.8x-40 .
\end{aligned}
$$

标价是多少都一样，两种次序总差 10 元。

为什么这样定义：两步并成一步，得到的仍是映射。记号照着${(g\circ f)(x)=g(f(x))}$写，先做的$f$挨着$x$。

[线性代数](lesson:math.linear-algebra.linear-maps#thm-composition)也这样写。以后抽象代数的[置换群](lesson:math.abstract-algebra.symmetric-groups)里，两个:term[置换]{id="math.abstract-algebra.permutation"}（permutation）的乘积$\sigma\tau$指$\sigma\circ\tau$。有的书次序相反。

边界情况：

- $f$的:term[陪域]{id="math.logic-sets.codomain"}（codomain）要正是$g$的:term[定义域]{id="math.logic-sets.domain"}，$g\circ f$才有意义。例如要把$\sqrt{x-1}$写成复合，得先把${x\mapsto x-1}$看成$[1,+\infty)\to[0,+\infty)$的映射。
- $f\circ g$要${C=A}$才有意义。
- 两个都有意义，也未必相等。上面的$(x+1)^2$和$x^2+1$，在${x=1}$处一个是 4，一个是 2。复合一般不能交换次序。

::anchor{id="thm-composition-laws"}
**定理**　设${f:A\to B}$，${g:B\to C}$，${h:C\to D}$。(1) 结合律（associative law）：${h\circ(g\circ f)=(h\circ g)\circ f}$；(2) 和:term[恒等映射]{id="math.logic-sets.identity-map"}（identity map）复合，映射不变：${f\circ\mathrm{id}_A=f=\mathrm{id}_B\circ f}$。

:::proof
**证明**：(1) 两边都是$A\to D$的映射，都把$x$送到$h(g(f(x)))$。定义域、陪域相同，又逐点相等，所以[相等](lesson:math.logic-sets.functions#def-map-equality)。

(2) 三个都是$A\to B$的映射，都把$x$送到$f(x)$。
:::

读法：几个映射连着复合，不用写括号。恒等映射在复合里，就像乘法里的$1$。

数列${a:\N^+\to\R}$的:term[子列]{id="math.analysis.subsequence"}（subsequence）也是复合：先用严格递增（strictly increasing）的${k\mapsto n_k}$挑下标，再做$a$。

::anchor{id="thm-composition-injective"}
设${f:A\to B}$，${g:B\to C}$。$f$、$g$都是:term[单射]{id="math.logic-sets.injective"}（injective）时，$g\circ f$是单射；都是:term[满射]{id="math.logic-sets.surjective"}（surjective）时，$g\circ f$是满射。证明见第 5 题。

读法：两步都不把不同的元素送到一处，并成一步也不会。两步都一个不漏，并成一步也一个不漏。

### 逆映射

看$\R\to\R$的${f(x)=2x+1}$和${g(y)=\frac{y-1}2}$。不论先做哪个，再做另一个都回到原处。

::anchor{id="def-inverse"}
设${f:A\to B}$。若${g:B\to A}$满足${g\circ f=\mathrm{id}_A}$和${f\circ g=\mathrm{id}_B}$，就说$g$是$f$的:term[逆映射]{id="math.logic-sets.inverse-map"}（inverse map），记作$f^{-1}$。数集之间的逆映射，就是中学说的反函数。

读法：$f$做了什么，$f^{-1}$就原样撤销。反过来，$f$也撤销$f^{-1}$。

为什么两个等式都要：前一个说，从$A$出发回得来。后一个说，从$B$出发回得来。只有一个不够。

例如$\N\to\N$的${f(n)=n+1}$。令${g(0)=0}$，${n\ge1}$时${g(n)=n-1}$。这时${g\circ f=\mathrm{id}_{\N}}$，可是${f(g(0))=1}$，从$0$出发没有回来。

边界情况：$\R\to[0,+\infty)$的${f(x)=x^2}$没有逆映射。${g\circ f=\mathrm{id}_{\R}}$要求$g(4)$既等于 2，又等于 −2。

::anchor{id="def-one-sided-inverse"}
设${f:A\to B}$，$g$和$h$都是$B\to A$的:term[映射]{id="math.logic-sets.map"}。${g\circ f=\mathrm{id}_A}$时，说$g$是$f$的左逆（left inverse）；${f\circ h=\mathrm{id}_B}$时，说$h$是$f$的:term[右逆]{id="math.logic-sets.right-inverse"}（right inverse）。

读法：左逆写在$f$的左边，先做$f$、再做它，回到原处。右逆写在右边，先做它、再做$f$，回到原处。

为什么分开起名：只有一边成立的很常见。拿多项式来说，先求从$0$起的:term[变上限积分]{id="math.calculus.variable-upper-limit-integral"}（integral with variable upper limit），再求导，就回到原处。先求导、再这样积分，却回不来：$x^2+1$变成了$x^2$。

边界情况：上面$\N\to\N$的$g$只是左逆。$g(0)$换成别的自然数也行，所以左逆不止一个。

::anchor{id="thm-inverse-unique"}
**定理**　${f:A\to B}$的逆映射至多有一个。

:::proof
**证明**：设$g_1$、$g_2$都是$f$的逆映射，由结合律和:term[恒等映射]{id="math.logic-sets.identity-map"}的性质，

$$
g_1=g_1\circ\mathrm{id}_B=g_1\circ(f\circ g_2)=(g_1\circ f)\circ g_2=\mathrm{id}_A\circ g_2=g_2 .
$$
:::

读法：从两头出发都回得来的映射，要是有，就只有一个。所以$f^{-1}$指得清是哪个映射。

证明只用到$g_1$是左逆、$g_2$是右逆。所以一个映射左逆、右逆都有时，它们相等，就是逆映射。

::anchor{id="thm-inverse-bijective"}
**定理**　${f:A\to B}$有逆映射，当且仅当$f$是:term[双射]{id="math.logic-sets.bijective"}（bijective）。

:::proof
**证明**：设$f$有逆映射$g$。若${f(x_1)=f(x_2)}$，两边用$g$送回去，得${x_1=x_2}$。所以$f$是:term[单射]{id="math.logic-sets.injective"}。

任取${y\in B}$，${y=f(g(y))}$，它是$g(y)$的像（image）。所以$f$是:term[满射]{id="math.logic-sets.surjective"}。

反过来，设$f$是双射。每个${y\in B}$都[恰有一个](lesson:math.logic-sets.nested-quantifiers#def-exactly-one)${x\in A}$，使${f(x)=y}$。令$g(y)$为这个$x$，就得到映射${g:B\to A}$。

按取法，${f(g(y))=y}$。再任取${x\in A}$。$g(f(x))$是像等于$f(x)$的那个元素，就是$x$。所以$g$是$f$的逆映射。
:::

读法：满射让每个$y$都送得回去，单射让它只有一处可回。

$f^{-1}(y)$就是方程${f(x)=y}$的唯一解。反过来，写出$g$、验证两个等式，就证了$f$是双射。

开头的倒推也有了答案。「满 300 元减 50 元」把 250 和 300 都送到 250，不是单射，没有逆映射。所以看见付了 250 元，说不出标价是哪一个。$m\circ d$和$d\circ m$却都是$\R\to\R$的双射，倒推得回去。

::anchor{id="thm-inverse-composite"}
**定理**　设${f:A\to B}$，${g:B\to C}$都是双射，则$g\circ f$是双射，${(g\circ f)^{-1}=f^{-1}\circ g^{-1}}$；$f^{-1}$也是双射，${(f^{-1})^{-1}=f}$。

:::proof
**证明**：由结合律和恒等映射的性质，

$$
\begin{aligned}
(f^{-1}\circ g^{-1})\circ(g\circ f)&=f^{-1}\circ(g^{-1}\circ g)\circ f=f^{-1}\circ f=\mathrm{id}_A ,\\
(g\circ f)\circ(f^{-1}\circ g^{-1})&=g\circ(f\circ f^{-1})\circ g^{-1}=g\circ g^{-1}=\mathrm{id}_C .
\end{aligned}
$$

所以$f^{-1}\circ g^{-1}$是$g\circ f$的逆映射，$g\circ f$是双射。

再看$f^{-1}$。${f^{-1}\circ f=\mathrm{id}_A}$和${f\circ f^{-1}=\mathrm{id}_B}$也说明，它的逆映射就是$f$。所以$f^{-1}$是双射。
:::

读法：撤销先后两步，次序要倒过来，就像先穿袜子后穿鞋，脱时先脱鞋。倒推标价也这样：先折后减付了 110 元，就先把 50 加回去，得 160，再除以 0.8，得 200。

### 和中学、别处的说法对上

设函数$f$有:term[反函数]{id="math.logic-sets.inverse-map"}。它的曲线上的点$(x,f(x))$，对应反函数的曲线上的点$(f(x),x)$。所以两条曲线关于直线${y=x}$对称。

中学不提:term[陪域]{id="math.logic-sets.codomain"}，求反函数时默认把陪域换成:term[值域]{id="math.logic-sets.range"}（range）。例如把$e^x$看成$\R\to(0,+\infty)$的:term[映射]{id="math.logic-sets.map"}，反函数是$\ln x$。

有时光换陪域还不行。$\R\to\R$的${x\mapsto x^2}$把陪域换成$[0,+\infty)$，仍不是:term[单射]{id="math.logic-sets.injective"}，没有反函数。再取它在$[0,+\infty)$上的限制（restriction），才有反函数${y\mapsto\sqrt y}$。

中学要先截出一段:term[定义域]{id="math.logic-sets.domain"}，就是为了让函数在这一段上是单射。换陪域、截出一段，都是换了一个映射。

$\sin$也这样。取它在$\bigl[-\frac\pi2,\frac\pi2\bigr]$上的限制，陪域换成$[-1,1]$。它的反函数就是:term[反正弦函数]{id="math.calculus.arcsine"}（arcsine）$\arcsin$。

这时，${\sin(\arcsin x)=x}$对$[-1,1]$中的$x$总成立。${\arcsin(\sin x)=x}$却只在截出的那一段上成立。把$\arcsin$的陪域换成$\R$，对整个${\sin:\R\to[-1,1]}$来说，它只是:term[右逆]{id="math.logic-sets.right-inverse"}。

记号$f^{-1}$还有一种用法。设${S\subseteq B}$。[像与原像](lesson:math.logic-sets.image-preimage#def-preimage)里，$f^{-1}(S)$指$S$的:term[原像]{id="math.logic-sets.preimage"}（preimage），对任何${f:A\to B}$都有意义。

$f$是:term[双射]{id="math.logic-sets.bijective"}时，把$S$的元素用$f^{-1}$逐个送回去，得到的也是这个集合。两种读法一致。

单边的逆什么时候有？

- $A$不空时，单射都有左逆，证明见第 6 题。
- :term[满射]{id="math.logic-sets.surjective"}都有右逆，却一般要用:term[选择公理]{id="math.logic-sets.axiom-of-choice"}（axiom of choice）。因为要给每个$y$，从被送到$y$的元素里挑一个，见[选择公理与佐恩引理](lesson:math.logic-sets.axiom-of-choice)。

## 几何图像

![两幅箭头图。左图有三个椭圆 A、B、C，A 里的 1 和 2 指向 B 里的 p，3 指向 q；p 指向 C 里的 v，q 指向 u，r 指向 w，没有箭头从 A 指到 r；上面标着从 A 到 B 的箭头 f 和从 B 到 C 的箭头 g。右图只有 A 和 C，上面标着 g∘f，1 和 2 指向 v，3 指向 u。从 3 经 q 到 u 的两个箭头，和右图从 3 到 u 的箭头用强调色](composition.svg)

左图先沿$f$的箭头、再沿$g$的箭头，走两步。右图的:term[复合映射]{id="math.logic-sets.composite-map"}$g\circ f$一步走到同一个地方。

强调色画的是从$3$出发的一路，先到$q$，再到$u$。先走的是$f$，写在右边。$r$没有箭头指来，$g$把它送到哪里，都不影响$g\circ f$。

![三幅箭头图，箭头都从右边的椭圆 B 指向左边的椭圆 A，是把 f 的箭头倒过来。左图 f 是双射，p 指向 2，q 指向 1，r 指向 3，写着每个元素发出一个箭头、倒过来是映射；中图 f 不是满射，p 指向 1，r 指向 2，q 没有箭头发出，写着倒过来不是映射；右图 f 不是单射，p 同时指向 1 和 2，q 指向 3，写着倒过来不是映射。q 和 p 分别用强调色](reversed.svg)

这三幅图把$f$的箭头全部倒过来，从$B$指向$A$。

- 左图的$f$是:term[双射]{id="math.logic-sets.bijective"}。$B$的每个元素恰好发出一个箭头，倒过来还是:term[映射]{id="math.logic-sets.map"}，就是:term[逆映射]{id="math.logic-sets.inverse-map"}。
- 中图的$f$不是:term[满射]{id="math.logic-sets.surjective"}，$q$没有箭头发出，倒过来不是映射。
- 右图的$f$不是:term[单射]{id="math.logic-sets.injective"}，$p$发出两个箭头，倒过来也不是映射。

:::anim{component="function-plot"}
range: { x: [-3, 3], y: [-1.8, 1.8] }
functions:
  - expr: "sin(x) + 0*sqrt(pi/2 - abs(x))"
    label: |
      $y=\sin x$，$-\frac\pi2\le x\le\frac\pi2$
  - expr: "asin(max(-1, min(1, x))) + 0*sqrt(1.01 - abs(x))"
    label: |
      $y=\arcsin x$
  - expr: "x"
    label: |
      $y=x$
  - expr: "asin(sin(x))"
    label: |
      $y=\arcsin(\sin x)$
points:
  - { x: "a", y: "sin(a)" }
  - { x: "sin(a)", y: "a" }
sliders:
  - name: a
    min: -1.5
    max: 1.5
    step: 0.1
    default: 1.2
    label: |
      $a$
:::

蓝色是截出来的$\sin$，橙色是它的反函数$\arcsin$，两条曲线关于绿色的直线${y=x}$对称。拖动$a$，圆点$(a,\sin a)$在蓝线上，圆点$(\sin a,a)$在橙线上，两点总关于绿线对称。

紫色的${y=\arcsin(\sin x)}$只在截出的那一段上和${y=x}$重合，盖住了绿线。出了这一段，它就折回来。图上横轴写作 x。纵轴的范围取成横轴的$0.6$倍，${y=x}$才画成$45^\circ$。

## 例题

### 例 1　自己是自己的逆

证明${f:\R\setminus\{1\}\to\R\setminus\{1\}}$，${f(x)=\frac{x+1}{x-1}}$是:term[双射]{id="math.logic-sets.bijective"}，并求$f^{-1}$。

**为什么想到这么做**：由${y=\frac{x+1}{x-1}}$解出$x$，得到${x=\frac{y+1}{y-1}}$，还是同一个式子。这提示$f$是自己的:term[逆映射]{id="math.logic-sets.inverse-map"}。验证$f\circ f$是:term[恒等映射]{id="math.logic-sets.identity-map"}，就不用分两半证双射了。

**推导**：先看值落在哪里。${f(x)=1+\frac2{x-1}\ne1}$，所以$f$确实映到$\R\setminus\{1\}$里。

再做一次$f$。由${f(x)-1=\frac2{x-1}}$，

$$
f(f(x))=1+\frac2{f(x)-1}=1+(x-1)=x .
$$

所以$f\circ f$是$\R\setminus\{1\}$上的恒等映射。取${g=f}$，定义里的两个等式都成立。于是$f$是双射，${f^{-1}=f}$。

也就是说，$f$做两次等于没做。例如 2 被送到 3，3 又被送回 2。

### 例 2　截一段，求反函数

求${f:(0,+\infty)\to\R}$，${f(x)=x-\frac1x}$的:term[反函数]{id="math.logic-sets.inverse-map"}。

**为什么想到这么做**：由${y=x-\frac1x}$，得${x^2-yx-1=0}$，解出

$$
x=\frac{y\pm\sqrt{y^2+4}}2 .
$$

两个根的积是$-1$，只有正的那个在:term[定义域]{id="math.logic-sets.domain"}里。解出来的只是候选，还要验证两个:term[复合]{id="math.logic-sets.composite-map"}都是:term[恒等映射]{id="math.logic-sets.identity-map"}。

**推导**：令${g(y)=\frac{y+\sqrt{y^2+4}}2}$。因为${\sqrt{y^2+4}>|y|}$，所以${g(y)>0}$。可见$g$是$\R\to(0,+\infty)$的:term[映射]{id="math.logic-sets.map"}。又

$$
\frac1{g(y)}=\frac2{y+\sqrt{y^2+4}}=\frac{\sqrt{y^2+4}-y}2 ,
$$

所以${f(g(y))=g(y)-\frac1{g(y)}=y}$。

反过来，${f(x)^2+4=\bigl(x+\frac1x\bigr)^2}$。${x>0}$时，${\sqrt{f(x)^2+4}=x+\frac1x}$，所以

$$
g(f(x))=\frac12\Bigl(x-\frac1x+x+\frac1x\Bigr)=x .
$$

于是${f^{-1}=g}$。每个实数$y$，都恰由一个正数得来。

截出正数这一段是要紧的。定义域换成$\R\setminus\{0\}$，就有${f(2)=f\bigl(-\frac12\bigr)}$，$f$不是:term[单射]{id="math.logic-sets.injective"}，没有反函数。

## 常见误区

- 「$g\circ f$先做$g$。」不对：照$g(f(x))$读，先做的是右边的$f$。取${f(x)=x+1}$，${g(x)=x^2}$，则${(g\circ f)(1)=g(2)=4}$。先做$g$算出的是${f(g(1))=2}$，那是另一个:term[复合映射]{id="math.logic-sets.composite-map"}$f\circ g$的值。
- 「${f^{-1}(x)=\frac1{f(x)}}$。」不对：$f^{-1}$是:term[逆映射]{id="math.logic-sets.inverse-map"}，不是倒数。取${f(x)=2x+1}$，${f(1)=3}$，所以${f^{-1}(3)=1}$。而${\frac1{f(3)}=\frac17}$。
- 「$g\circ f$是:term[恒等映射]{id="math.logic-sets.identity-map"}，$g$就是$f$的逆映射。」不对：还要$f\circ g$是恒等映射。$\N\to\N$的${f(n)=n+1}$有左逆，却没有逆映射。0 不是像，所以$f$不是:term[双射]{id="math.logic-sets.bijective"}。
- 「$f$、$g$都是双射时，${(g\circ f)^{-1}=g^{-1}\circ f^{-1}}$。」不对：次序要倒过来。$A$、$C$不同时，右边连意义都没有。实数集上的${f(x)=x+1}$和${g(x)=2x}$都是双射，在 0 处算，左边是 −1，右边是$-\frac12$。
