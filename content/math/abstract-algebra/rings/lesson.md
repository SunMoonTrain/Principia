---
id: math.abstract-algebra.rings
title: |
  环的定义
goal: |
  会验证环的公理，并在$\Z_n$、多项式环和矩阵环里找出可逆元和零因子。
prerequisites: [math.abstract-algebra.groups, math.abstract-algebra.modular-arithmetic, math.linear-algebra.matrices]
minutes: 81
summary: |
  环里能加、减、乘；可逆元能撤回，零因子至少有一边撤不回。
status: reviewed
---

## 这一节要回答的问题

中学公式$(a+b)^2=a^2+2ab+b^2$，把$a$、$b$换成矩阵，常常就不对了。钟面上每次走$3$小时，走$4$次，时针回到原处，等于没走。

整数、多项式、矩阵、:term[剩余类]{id="math.abstract-algebra.residue-class"}（residue class）都能加、能乘。哪些规矩是大家都守的，哪些得一样样查？乘了一个东西以后，什么时候还能撤回来？

## 讲解

### 同一道算式，四个世界

先把$(a+b)^2$慢慢展开，看每一步用了什么。

$$
\begin{aligned}
(a+b)(a+b)&=(a+b)a+(a+b)b\\
&=aa+ba+ab+bb.
\end{aligned}
$$

到这里只是拆括号，两边各拆了一次。整数、实系数多项式、$\Z_{12}$和二阶方阵都走得到这一步。

再往下要把$ba+ab$并成$2ab$，这就要${ab=ba}$。前三个世界可以，矩阵不行，见[矩阵与矩阵乘法](lesson:math.linear-algebra.matrices)的例 2。

再试一道：解${x^2=1}$。移项、分解，得到

$$
(x-1)(x+1)=0.
$$

在整数里，接着就说${x=1}$或${x=-1}$。在$\Z_{12}$里，移项和分解也都对，可是$[5]$也是解：${[5][5]=[25]=[1]}$。代回去看，是${[4][6]=[0]}$。

两个都不是$0$的东西，乘出了$0$。所以在$\Z_{12}$里，由「积是$0$」推不出「有一个因子是$0$」。逐个试，$[7]$和$[11]$也是解。二次方程有了四个根。

拆括号、移项，四个世界都行。交换次序、由积是$0$断定因子，有的世界不行。把大家都守的那几条挑出来，就是下面的定义。

### 环的公理

::anchor{id="def-ring"}
设$R$是集合，上面有两个:term[二元运算]{id="math.abstract-algebra.binary-operation"}（binary operation），写成加法$a+b$和乘法$ab$，满足：(1) $R$对加法是:term[阿贝尔群]{id="math.abstract-algebra.abelian-group"}（abelian group），它的:term[单位元]{id="math.abstract-algebra.identity-element"}（identity element）写作$0$，$a$的:term[逆元]{id="math.abstract-algebra.inverse-element"}（inverse element）写作$-a$；(2) 乘法满足结合律，即对所有${a,b,c\in R}$，${(ab)c=a(bc)}$；(3) 有${1\in R}$，使每个${a\in R}$都满足${1a=a1=a}$；(4) 两条分配律（distributive law），即对所有${a,b,c\in R}$，${a(b+c)=ab+ac}$，${(a+b)c=ac+bc}$。这时说$R$是:term[环]{id="math.abstract-algebra.ring"}（ring）。

减法$a-b$就是$a+(-b)$。

读法：能加、能减、能乘，括号照中学那样拆。乘法能不能换次序、能不能除，这四条都没有许诺。

为什么这样定义：上一段里大家都走得通的步子，用的就是这四条。(3) 里的$1$只有一个，道理和:term[群]{id="math.abstract-algebra.group"}（group）的单位元一样。设$1$、$1'$都合要求，则${1=1\cdot1'=1'}$。

为什么分配律要写两条：乘法不一定能换次序，一条推不出另一条。看从实数到实数的全体映射。加法是函数值相加，乘法取复合，$fg$是先$g$后$f$。前三条都成立，恒等映射（identity map）当$1$。

右边的括号总能拆。$(f+g)h$和$fh+gh$在$x$处的值，都是

$$
f(h(x))+g(h(x)).
$$

左边的就不行：取$h$是平方，$f$、$g$都是恒等映射。$h(f+g)$在$x$处的值是$4x^2$。$hf+hg$的值却是$2x^2$。少了一条分配律，它就不是环。

「环」的德文是 Ring。它出自希尔伯特（David Hilbert）1897 年的《数论报告》，当时指的是一类由数构成的集合。

::anchor{id="def-ring-conventions"}
本领域的约定：环都有$1$；乘法不要求交换；也不排除${1=0}$。

这几条各书不一样。弗伦克尔（Abraham Fraenkel）1914 年给抽象的环列公理，要求有$1$。诺特（Emmy Noether）1921 年列的公理里没有这一条。两种写法都流传了下来。

在不要求$1$的书里，全体偶数也算环。读别的书，先看它要不要$1$。

### 四个例子

第一个例子是整数$\Z$，那四条都是整数的运算律。

::anchor{id="def-commutative-ring"}
设$R$是:term[环]{id="math.abstract-algebra.ring"}。若对所有${a,b\in R}$都有${ab=ba}$，就说$R$是:term[交换环]{id="math.abstract-algebra.commutative-ring"}（commutative ring）。

为什么单独起名：${(a+b)^2=a^2+2ab+b^2}$这类公式，到了交换环里才放心用。「交换」说的是乘法，环的加法本来就交换。$\Z$是交换环，实数的二阶矩阵组成的环不是，下面会看到。

第二个例子是$\Z_n$，开头的$\Z_{12}$就是其中一个。

::anchor{id="thm-zn-ring"}
**定理**　设$n$是正整数。$\Z_n$对:term[剩余类]{id="math.abstract-algebra.residue-class"}的加法、乘法是交换环，$0$是$[0]$，$1$是$[1]$。

:::proof
**证明**：两种运算是:term[良定义]{id="math.abstract-algebra.well-defined"}（well-defined）的，见[同余与模 n 的剩余类](lesson:math.abstract-algebra.modular-arithmetic#thm-zn-operations)。每条公理都换成代表元来验。例如

$$
([a][b])[c]=[(ab)c]=[a(bc)]=[a]([b][c]),
$$

$$
[a]([b]+[c])=[a(b+c)]=[ab+ac]=[a][b]+[a][c].
$$

加法的结合律、交换律和乘法的交换律一样验。乘法交换，另一条分配律就跟着成立。

${[a]+[0]=[a]}$，${[a][1]=[a]}$，所以两个特别的元素都有了。又${[a]+[-a]=[0]}$，每个类都有加法的:term[逆元]{id="math.abstract-algebra.inverse-element"}。
:::

读法：剩余类的运算是照着代表元规定的，整数守的等式，它都跟着守。

验一个新东西是不是环，可以照这个次序。先看两个元素的和、积还在不在集合里，再看加法是不是:term[阿贝尔群]{id="math.abstract-algebra.abelian-group"}。然后找$1$，最后验乘法的结合律和两条分配律。第一步最容易漏：全体奇数里有$1$，可两个奇数的和就跑到外面去了。

第三个例子是实系数多项式的全体，记作$\R[x]$，叫作实系数的多项式环（polynomial ring）。加法是同次项的系数相加。乘法照中学那样展开、合并同类项。

前一个多项式里，$x^i$的系数记作$a_i$。后一个里，$x^j$的系数记作$b_j$。乘积里$x^k$的系数是

$$
c_k=\sum_{i+j=k}a_ib_j.
$$

再乘一个系数是$d_l$的多项式。不管先乘哪两个，$x^k$的系数都是

$$
\sum_{i+j+l=k}a_ib_jd_l.
$$

所以结合律成立。分配律、交换律由系数的运算律得到，$1$是常数$1$。它是交换环。系数取自别的环的情形，留到[多项式环与带余除法](lesson:math.abstract-algebra.polynomial-rings)。

第四个例子是矩阵。[矩阵与矩阵乘法](lesson:math.linear-algebra.matrices#thm-product-laws)证过实数矩阵的运算律。例 2 要用元素取自$\Z_{26}$的矩阵。换了数，运算律还在吗？

::anchor{id="thm-matrix-ring"}
**定理**　设$R$是环。元素取自$R$的二阶方阵，按对应位置相加，乘积第$i$行第$j$列的元素规定为${a_{i1}b_{1j}+a_{i2}b_{2j}}$。它们组成环，叫作$R$上的二阶矩阵环（matrix ring），记作$M_2(R)$。

:::proof
**证明**：加法逐个位置进行，每个位置都是$R$的加法，所以对加法是阿贝尔群。$0$是四个元素都为$0$的矩阵。

再看结合律。取定第$i$行第$j$列，用$R$的分配律和结合律拆括号。$(AB)C$在这里的元素是

$$
\sum_{k,l}a_{ik}b_{kl}c_{lj},
$$

这里$k$、$l$各取 1、2，共四项。$A(BC)$在这里拆开，也是这四项。两条分配律同样逐个位置拆开。

乘法的$1$是

$$
I=\begin{pmatrix}1&0\\0&1\end{pmatrix},
$$

里面的$1$、$0$是$R$的。逐个位置乘出来，${IA=A=AI}$。
:::

证明只用了环的公理，没有用到实数特有的性质。它也没有对调过两个因子的次序，所以$R$不必交换。$n$阶方阵一样，记作$M_n(R)$。

$R$交换，$M_2(R)$也未必交换。设$R$里${1\ne0}$，取

$$
P=\begin{pmatrix}0&1\\0&0\end{pmatrix},\qquad Q=\begin{pmatrix}0&0\\1&0\end{pmatrix}.
$$

乘出来，

$$
PQ=\begin{pmatrix}1&0\\0&0\end{pmatrix},\qquad
QP=\begin{pmatrix}0&0\\0&1\end{pmatrix}.
$$

拿它们试试开头的公式。两个矩阵自乘都得零矩阵，所以${P^2+2PQ+Q^2}$只剩$2PQ$，右下角是 0。真的去乘，$(P+Q)^2$是$PQ+QP$，右下角却是$1$。公式错在把$QP$当成了$PQ$。

### 从公理推出来的规矩

负负得正，是规定，还是定理？翻一翻公理，里面没有这一条。公理只说$0$是加法的:term[单位元]{id="math.abstract-algebra.identity-element"}，连它在乘法里怎样也没有提。其实「乘$0$得$0$」「负负得正」都推得出来。

::anchor{id="thm-ring-basic"}
**定理**　设$R$是:term[环]{id="math.abstract-algebra.ring"}，${a,b\in R}$。则 (1) ${0a=a0=0}$；(2) ${(-a)b=a(-b)=-(ab)}$；(3) ${(-a)(-b)=ab}$。

:::proof
**证明**：(1) 由分配律，${0a=(0+0)a=0a+0a}$。左边写成$0a+0$，由加法群的:term[消去律]{id="math.abstract-algebra.cancellation-law"}（cancellation law），${0a=0}$。$a0$同理，用另一条分配律。

(2) 由分配律和 (1)，

$$
ab+(-a)b=(a+(-a))b=0b=0.
$$

所以$(-a)b$是$ab$的加法:term[逆元]{id="math.abstract-algebra.inverse-element"}，即$-(ab)$。$a(-b)$同理。

(3) 用两次 (2)，

$$
(-a)(-b)=-\bigl(a(-b)\bigr)=-\bigl(-(ab)\bigr)=ab.
$$

最后一步是因为$ab$加$-(ab)$得$0$，它们互为加法逆元。
:::

读法：负负得正不是另加的规定。只要拆括号的规矩还在，矩阵、:term[剩余类]{id="math.abstract-algebra.residue-class"}也都得服从它。

::anchor{id="def-zero-ring"}
只有一个元素的环叫作:term[零环]{id="math.abstract-algebra.zero-ring"}（zero ring）。环$R$是零环，当且仅当$R$里${1=0}$。

:::proof
**证明**：只有一个元素时，$1$和$0$都是它。反过来，设${1=0}$。每个${a\in R}$都满足

$$
a=1a=0a=0,
$$

所以$R$只有$0$这一个元素。
:::

为什么留着它：$\Z_1$就是零环。把它排除，「$\Z_n$是环」就得处处补一句${n\ge2}$。代价是有些定理要写明${1\ne0}$。

### 子环

有理数里的整数，自己就是环。把这种关系写下来。

::anchor{id="def-subring"}
设$R$是:term[环]{id="math.abstract-algebra.ring"}，${S\subseteq R}$。若$S$含有$R$的$1$，并且对所有${a,b\in S}$，$a-b$和$ab$都在$S$里，就说$S$是$R$的:term[子环]{id="math.abstract-algebra.subring"}（subring）。

为什么只查这三样：别的都跟着有。$1$在$S$里，所以${1-1=0}$也在。于是${0-b=-b}$在，${a-(-b)=a+b}$也在。

结合律、分配律在整个$R$里成立，在$S$里当然成立。所以子环沿用$R$的运算，自己也是环。

例子：$\Z$是$\Q$的子环。$\R[x]$里只含偶次项的多项式，加、减、乘以后还是只含偶次项。常数$1$也在内，所以它们组成$\R[x]$的子环。

为什么要含$R$的那个$1$？看$M_2(\R)$里形如$\begin{pmatrix}a&0\\0&0\end{pmatrix}$的全体矩阵。它对减法、乘法封闭，自己也有起$1$作用的元素：

$$
E=\begin{pmatrix}1&0\\0&0\end{pmatrix}.
$$

可$E$不是$M_2(\R)$的$1$。在小圈子里乘$E$什么也不改变，到了外面，左乘$E$会抹掉一整行。换了一个$1$，谁能撤回也就跟着变了。所以它自己是环，却不算$M_2(\R)$的子环。

### 可逆元

乘了$a$以后能不能撤回，要看有没有$b$把它抵消掉。

::anchor{id="def-unit"}
设$R$是:term[环]{id="math.abstract-algebra.ring"}，${a\in R}$。若有${b\in R}$使${ab=ba=1}$，就说$a$是$R$的:term[可逆元]{id="math.abstract-algebra.unit"}（unit），$b$叫作$a$的:term[逆元]{id="math.abstract-algebra.inverse-element"}，记作$a^{-1}$。$R$的全体可逆元组成的集合记作$R^\times$。

$b$只有一个：若$b'$也合要求，则${b=b(ab')=(ba)b'=b'}$。

读法：乘上$a$，再乘$a^{-1}$，回到原样。$\Z$的可逆元是$1$和$-1$。$\Q$的可逆元是全体非零有理数。

有的书把可逆元叫作「单位」，[陪集与拉格朗日定理](lesson:math.abstract-algebra.cosets-lagrange#def-unit-group)里也这样叫。它和:term[单位元]{id="math.abstract-algebra.identity-element"}$1$是两回事：$\Z$里的$-1$可逆，但不是单位元。从这里起都说「可逆元」。

边界情况：$0$乘什么都得$0$。所以$0$可逆，当且仅当${1=0}$，也就是:term[零环]{id="math.abstract-algebra.zero-ring"}。

为什么两边都要：不交换时，一边撤得回，另一边未必。拿一列整数${(u_1,u_2,u_3,\dots)}$来试。在最前面添一个$0$，再去掉第一项，回到原样。倒过来，先去掉第一项，再添一个$0$，原来的第一项就丢了。

这两个动作都是把数列变成数列的映射。它们住在哪个环里？数列逐项相加，只收保持加法的映射$f$，即${f(u+v)=f(u)+f(v)}$。

两个映射相加，是把得到的数列相加。乘法取复合。保持加法的映射，相加、复合以后仍保持加法。

前面讲分配律时，左边的括号拆不开，坏在平方不保持加法。这里的$h$保持加法，所以${h(f+g)=hf+hg}$。这些映射组成环，$1$是恒等映射。

添$0$的记作$S$，去掉第一项的记作$T$。它们都保持加法，都在这个环里。刚才试出来的就是${TS=1}$，${ST\ne1}$。这和[群的定义](lesson:math.abstract-algebra.groups)第 7 题的添字、删字是同一个道理，这一回多了加法。

假如$S$有逆元，在${TS=1}$两边右乘这个逆元，就知道它只能是$T$。那么$ST$也该是$1$，矛盾，所以$S$不可逆。$T$也不可逆，道理一样。

::anchor{id="thm-units-group"}
**定理**　设$R$是环。$R^\times$对$R$的乘法成:term[群]{id="math.abstract-algebra.group"}，单位元是$1$，并且${(ab)^{-1}=b^{-1}a^{-1}}$。

:::proof
**证明**：设${a,b\in R^\times}$。由结合律，

$$
(ab)(b^{-1}a^{-1})=a(bb^{-1})a^{-1}=aa^{-1}=1.
$$

同样${(b^{-1}a^{-1})(ab)=1}$。所以$ab$可逆，乘法是$R^\times$上的:term[二元运算]{id="math.abstract-algebra.binary-operation"}。

结合律在$R$里成立。${1\cdot1=1}$，所以$1$可逆，它是单位元。$a^{-1}$也可逆，它的逆元就是$a$。所以每个可逆元的逆元也在$R^\times$里。
:::

读法：能撤回的两步接连做，倒着撤就行。$R$取$\Z_n$，这个群就是[陪集与拉格朗日定理](lesson:math.abstract-algebra.cosets-lagrange#def-unit-group)里的$\Z_n^\times$。

二阶矩阵有一条好用的判别法。想法是给$\begin{pmatrix}a&b\\c&d\end{pmatrix}$右边配一个矩阵，让乘积只剩主对角线。

右上角是第一行$(a,b)$乘配上去的第二列。这一列取$-b$、$a$，得到${-ab+ba}$。元素可以交换时，它就是$0$。

左下角是第二行$(c,d)$乘第一列。第一列取$d$、$-c$，也得$0$。两列拼起来，就是下面证明里的$A'$。

::anchor{id="thm-matrix-unit"}
**定理**　设$R$是:term[交换环]{id="math.abstract-algebra.commutative-ring"}，${A=\begin{pmatrix}a&b\\c&d\end{pmatrix}}$的元素取自$R$，记${\Delta=ad-bc}$。$A$在$M_2(R)$里可逆，当且仅当$\Delta$在$R$里可逆。这时${A^{-1}=\Delta^{-1}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}}$，即括号里每个元素都乘$\Delta^{-1}$。

:::proof
**证明**：记${A'=\begin{pmatrix}d&-b\\-c&a\end{pmatrix}}$。直接相乘，用$R$的交换律，

$$
AA'=\begin{pmatrix}ad-bc&-ab+ba\\cd-dc&-cb+da\end{pmatrix}=\begin{pmatrix}\Delta&0\\0&\Delta\end{pmatrix}.
$$

$A'A$乘出来也一样。$\Delta$可逆时，把$A'$的每个元素都乘$\Delta^{-1}$，两个乘积就都变成单位矩阵。所以$A$可逆，逆元就是定理里写的。

反过来，要由矩阵可逆，推出$\Delta$这一个元素可逆。为此先说明一件事：两个矩阵相乘，$\Delta$也跟着相乘。设${B=\begin{pmatrix}e&f\\g&h\end{pmatrix}}$。$AB$的四个元素，也照${ad-bc}$那样交叉相乘再相减：

$$
\begin{aligned}
&(ae+bg)(cf+dh)-(af+bh)(ce+dg)\\
&\quad=adeh+bcfg-adfg-bceh\\
&\quad=(ad-bc)(eh-fg).
\end{aligned}
$$

$A$可逆时，取$B$是它的逆元，${AB=I}$。对$I$算，得到${1\cdot1-0\cdot0=1}$，所以${\Delta\,(eh-fg)=1}$。$R$交换，$eh-fg$就是$\Delta$的逆元。
:::

读法：矩阵能不能撤回，看一个数能不能撤回。实数里非零就可逆，条件是${\Delta\ne0}$。换成$\Z_{26}$，条件就严了，见例 2。

$\Delta$是二阶的:term[行列式]{id="math.linear-algebra.determinant"}（determinant），这里不用它别的性质。

### 零因子

$\Z_{12}$里${[4][6]=[0]}$，两个因子都不是$0$。开头那道方程就是被它们弄出了多余的根。

::anchor{id="def-zero-divisor"}
设$R$是:term[环]{id="math.abstract-algebra.ring"}，${a\in R}$，${a\ne0}$。若有${b\in R}$，${b\ne0}$，使${ab=0}$或${ba=0}$，就说$a$是$R$的:term[零因子]{id="math.abstract-algebra.zero-divisor"}（zero divisor）。

为什么起名：乘上零因子，至少有一边会丢掉信息。比如有非零的$b$使${ab=0}$。从左边乘$a$，$b$和$0$的得数一样。只看得数，分不清原来是谁。

边界情况：$0$不算零因子，有的书算。零因子也可以自己配自己，矩阵$\begin{pmatrix}0&1\\0&0\end{pmatrix}$的平方就是$0$。

::anchor{id="thm-unit-not-zero-divisor"}
**定理**　环的:term[可逆元]{id="math.abstract-algebra.unit"}都不是零因子。

:::proof
**证明**：设$a$可逆，${ab=0}$。两边左乘$a^{-1}$，得${b=a^{-1}0=0}$。若是${ba=0}$，两边右乘$a^{-1}$，同样${b=0}$。所以找不到非零的$b$。
:::

读法：撤得回的，不会丢信息。

反过来不对，看$\Z$里的$2$。没有整数的$2$倍是$1$，它不可逆。非零整数的两倍又不会是$0$，它也不是零因子。所以非零元素可以两样都不是。

$\Z_n$里却没有这种中间状态。

::anchor{id="thm-zn-units-zero-divisors"}
**定理**　设整数${n\ge2}$。$\Z_n$的每个非零类，要么是可逆元，要么是零因子，两者恰居其一。$[a]$可逆当且仅当${\gcd(a,n)=1}$。

:::proof
**证明**：[同余与模 n 的剩余类](lesson:math.abstract-algebra.modular-arithmetic#thm-inverse)证过，$[a]$可逆当且仅当${\gcd(a,n)=1}$。

设${[a]\ne[0]}$，${d=\gcd(a,n)>1}$。记${m=\frac nd}$，则${0<m<n}$，所以${[m]\ne[0]}$。又

$$
am=\frac ad\cdot n,
$$

$\frac ad$是整数，所以${[a][m]=[0]}$，$[a]$是零因子。

可逆元不是零因子，所以两者不会兼有。
:::

读法：看有没有大于$1$的公因数就行。证明还给出了配对的那个类：$n$除以:term[最大公因数]{id="math.abstract-algebra.gcd"}（greatest common divisor）。

非零类共$n-1$个，可逆的有$\varphi(n)$个，其余${n-1-\varphi(n)}$个都是零因子。这里$\varphi$是:term[欧拉函数]{id="math.abstract-algebra.euler-phi"}（Euler's totient function）。

### 环的直积

两本互不相干的账一起记，又合成一个:term[环]{id="math.abstract-algebra.ring"}。

::anchor{id="def-product-ring"}
设$R$、$S$是环。在$R\times S$上逐个分量做加法和乘法：${(a,b)+(c,d)=(a+c,b+d)}$，${(a,b)(c,d)=(ac,bd)}$。得到的环叫作$R$与$S$的直积（direct product），$0$是$(0,0)$，$1$是$(1,1)$。

它确实是环：每条公理在两个分量上各成立一次。

为什么这样定义：两个分量各算各的，互不影响。边界情况：$R$、$S$都不是:term[零环]{id="math.abstract-algebra.zero-ring"}时，

$$
(1,0)(0,1)=(0,0).
$$

所以$\Z$里没有:term[零因子]{id="math.abstract-algebra.zero-divisor"}，$\Z\times\Z$里却有。两本账各有一页空白，乘起来就全白了。

## 几何图像

![Z_12 的乘法表，12 行 12 列，行头、列头都是 0 到 11。第 0 行和第 0 列全是 0，涂浅色。另外有 17 格是 0，涂深色，例如第 4 行的第 3、6、9 列，第 8 行的第 3、6、9 列。值是 1 的 4 格画粗框，在第 1、5、7、11 行，都在主对角线上。行头 1、5、7、11 画了圆圈。右边写着：深色格是两个非零类，积是 0；粗框是积是 1；画圈的行头是可逆元；第 5 行 12 个类各出现一次；第 8 行只有 0、8、4，各四次](z12-table.svg)

这是$\Z_{12}$的乘法表，格里省去了方括号。行头画圈的是:term[可逆元]{id="math.abstract-algebra.unit"}，那几行里$12$个类各出现一次。别的非零行都有深色格，它们的行头是:term[零因子]{id="math.abstract-algebra.zero-divisor"}。

零因子的行里有重复。第$8$行只剩三种得数，每种出现四次。看到得数$4$，说不出原来乘的是哪一个。

## 例题

### 例 1　十二个音乘一个数

钢琴上一个八度有 12 个音，从 C 起编号 0 到 11，差 12 就当作同一个音。这样编号就在$\Z_{12}$里算。艾默特（Herbert Eimert）1950 年的十二音作曲教程里有一种变形：把每个编号都乘 5，或都乘 7。

十二音作曲要求 12 个音一个不缺。

(1) 设$a$是 0 到 11 的整数。12 个编号都乘$a$，还是 12 个不同的音，$a$能取哪些？

(2) 乘 8 会怎样？

(3) 把$\Z_{12}$换成$\Z$或$\R[x]$，它们各有哪些:term[可逆元]{id="math.abstract-algebra.unit"}和:term[零因子]{id="math.abstract-algebra.zero-divisor"}？

**为什么想到这么做**：两个音撞在一起，就是${[a][x]=[a][y]}$，即${[a][x-y]=[0]}$。所以问题变成$[a]$是不是零因子。

**推导**：(1) $a$是 0 时全变成 0，不行。其余 11 个类，照$a$和 12 的:term[最大公因数]{id="math.abstract-algebra.gcd"}分：

| $a$ | 最大公因数 | 结论 |
| --- | --- | --- |
| 1、5、7、11 | 1 | 可逆元 |
| 2、10 | 2 | 零因子，配 6 |
| 3、9 | 3 | 零因子，配 4 |
| 4、8 | 4 | 零因子，配 3 |
| 6 | 6 | 零因子，配 2 |

$[a]$可逆时，${[a][x]=[a][y]}$两边乘它的:term[逆元]{id="math.abstract-algebra.inverse-element"}，得${[x]=[y]}$，不会撞。12 个音变出 12 个不同的音，一个不缺。

$[a]$是零因子时，编号的差等于表里配的那个数，两个音就撞在一起。所以$a$能取 1、5、7、11。乘 1 等于不动，乘 11 是把音高上下颠倒。剩下的两个，正是教程用的 5 和 7。

(2) 8 配 3，差 3 的音都撞在一起。编号 0、1、2、3 依次变成 0、8、4、0。12 个音只剩 0、4、8 三个，即 C、E、升 G。

(3) $\Z$里非零整数之积非零，所以没有零因子。可逆元只有$1$和$-1$。绝对值大于$1$的整数，乘非零整数以后绝对值仍大于$1$，得不到$1$。

再看$\R[x]$。两个非零多项式的最高次项设为$ax^m$和$bx^n$。乘积的最高次项是$abx^{m+n}$，它的系数是两个非零实数之积，不是$0$。所以没有零因子。

积要是等于$1$，就得${m+n=0}$，两个次数都是$0$，两个因子都是常数。反过来，非零常数$c$有逆元$\frac1c$。所以$\R[x]$的可逆元恰是非零常数。

**这意味着什么**：$\Z_{12}$里不可逆的非零类，个个都会让音撞车。$\Z$和$\R[x]$里，不可逆的非零元素却一个也不撞。比如$f$乘$x$以后，从得数还看得出$f$，只是没有多项式能乘上去把它变回来。

### 例 2　希尔的矩阵密码

1929 年，希尔（Lester Hill）在《美国数学月刊》上提出，把几个字母编成一组，用一组一次式一起加密。今天把它写成矩阵。

下面取两个字母一组。A 到 Z 编号 0 到 25，两个编号写成一列，左乘一个元素取自$\Z_{26}$的矩阵。本例省去方括号。

(1) ${K=\begin{pmatrix}3&3\\2&5\end{pmatrix}}$能当密钥吗？能的话，把 HI 加密，再求解密用的矩阵。

(2) 有人改用${L=\begin{pmatrix}4&1\\2&5\end{pmatrix}}$。找出两组不同的字母，加密后一模一样。

**为什么想到这么做**：收信人要能还原，密钥就得是$M_2(\Z_{26})$的:term[可逆元]{id="math.abstract-algebra.unit"}。$\Z_{26}$是:term[交换环]{id="math.abstract-algebra.commutative-ring"}，可以用讲解里二阶矩阵的判别法，看$\Delta$在$\Z_{26}$里可不可逆。

**推导**：(1) ${\Delta=3\times5-3\times2=9}$，和 26 :term[互素]{id="math.abstract-algebra.coprime"}（coprime），可逆。所以$K$能当密钥。

H、I 的编号是 7、8：

$$
\begin{pmatrix}3&3\\2&5\end{pmatrix}\begin{pmatrix}7\\8\end{pmatrix}=\begin{pmatrix}45\\54\end{pmatrix}=\begin{pmatrix}19\\2\end{pmatrix},
$$

密文是 TC。

${9\times3=27}$，除以 26 余 1，所以${\Delta^{-1}=3}$。由判别法里的式子，

$$
K^{-1}=3\begin{pmatrix}5&-3\\-2&3\end{pmatrix}=\begin{pmatrix}15&-9\\-6&9\end{pmatrix}=\begin{pmatrix}15&17\\20&9\end{pmatrix}.
$$

拿 TC 试：${15\times19+17\times2=319}$，除以 26 余 7。${20\times19+9\times2=398}$，除以 26 余 8。正是 HI。

(2) ${\Delta=4\times5-1\times2=18}$，和 26 有公因数 2，不可逆。照判别法的证明，

$$
\begin{pmatrix}4&1\\2&5\end{pmatrix}\begin{pmatrix}5&-1\\-2&4\end{pmatrix}=\begin{pmatrix}18&0\\0&18\end{pmatrix}.
$$

18 是$\Z_{26}$的:term[零因子]{id="math.abstract-algebra.zero-divisor"}，配 13。所以把右边那个矩阵再乘 13，乘积就全成了 0。它的第一列乘 13，得

$$
\begin{pmatrix}65\\-26\end{pmatrix}=\begin{pmatrix}13\\0\end{pmatrix},
$$

也就是字母 N、A。验算：$L$乘它得$\begin{pmatrix}52\\26\end{pmatrix}$，两个数除以 26 都余 0，密文是 AA。

可是 AA 的编号是 0、0，乘什么矩阵都还是 AA。收信人看到 AA，分不清原文是 NA 还是 AA。

**这意味着什么**：在实数里，18 不是 0，$L$就可逆。同一张矩阵搬到$\Z_{26}$里，却成了零因子。能不能撤回，要看在哪个:term[环]{id="math.abstract-algebra.ring"}里问。

## 常见误区

- 「:term[环]{id="math.abstract-algebra.ring"}里两边有同一个非零的因子，就能约掉。」不对：$\Z_{12}$里${[8][1]=[8][4]}$，可${[1]\ne[4]}$。因子是:term[可逆元]{id="math.abstract-algebra.unit"}时可以约，两边乘它的:term[逆元]{id="math.abstract-algebra.inverse-element"}就行。
- 「对加、减、乘封闭的子集就是:term[子环]{id="math.abstract-algebra.subring"}。」不对，还要含有大环的那个$1$。$\{0\}$对加、减、乘都封闭，却不是$\Z$的子环。
- 「两个可逆元相加，还是可逆元。」不对：$\Z$里$1$可逆，${1+1=2}$却不可逆。可逆元对乘法成:term[群]{id="math.abstract-algebra.group"}，对加法没有这个保证。
