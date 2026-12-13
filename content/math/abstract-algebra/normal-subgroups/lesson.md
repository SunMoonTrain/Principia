---
id: math.abstract-algebra.normal-subgroups
title: |
  正规子群与商群
goal: |
  会判断子群是否正规，并在商群里做运算。
prerequisites: [math.abstract-algebra.cosets-lagrange, math.abstract-algebra.homomorphisms]
minutes: 25
summary: |
  子群$N$对每个$g$都有$gNg^{-1}=N$时，陪集可按代表元相乘，组成商群$G/N$。
status: reviewed
---

## 这一节要回答的问题

2008 年北京奥运会期间，机动车按车牌尾号单双号行驶。单号日单号车上路，双号日双号车上路。今天是单号日，只要还在这个月里，再过 9 天轮到哪一拨车？不必知道今天几号：单数加单数总是双数，轮到双号车。

日期按奇偶分成两类，类和类相加，结果是确定的。

正三角形的 6 个:term[对称]{id="math.abstract-algebra.symmetry"}（symmetry），也能两个一组分成三类。可按[陪集与拉格朗日定理](lesson:math.abstract-algebra.cosets-lagrange)例 1 的:term[左陪集]{id="math.abstract-algebra.coset"}（left coset）来分。这时从两类里各挑一个相乘，积竟随挑法落进不同的类。

奇偶凭什么就行？怎样分才行？

## 讲解

### 共轭

魔方（Rubik's Cube）玩家有现成的公式。例如一串拧法$B$，只把顶层的三个角块轮换一下，别的块都回原位。要轮换的三块不在那三个位置上时，先做一步$A$把它们搬过去，做$B$，再撤回$A$。

先做的写在右边，合起来是$A^{-1}BA$。它轮换的正是$A$搬过去的那三块。$B$只在那三个位置上动，$A^{-1}$再把它们送回原来的三个位置。

::anchor{id="def-conjugate"}
设$G$是:term[群]{id="math.abstract-algebra.group"}（group），${g,x\in G}$。元素$gxg^{-1}$叫作$x$的一个:term[共轭]{id="math.abstract-algebra.conjugate"}（conjugate），也说它和$x$共轭。设$H$是$G$的:term[子群]{id="math.abstract-algebra.subgroup"}（subgroup），集合${gHg^{-1}=\{ghg^{-1}:h\in H\}}$叫作$H$的共轭。

为什么这样定义：$gxg^{-1}$是先用$g^{-1}$挪过去，做$x$，再挪回来。这就是把$x$挪到别处去做。$A^{-1}BA$就是$B$的共轭，这里${g=A^{-1}}$。

边界情况：:term[阿贝尔群]{id="math.abstract-algebra.abelian-group"}（abelian group）里${gxg^{-1}=xgg^{-1}=x}$，共轭不改变任何元素。[置换群](lesson:math.abstract-algebra.symmetric-groups#thm-relabel)里换标签的式子，算的也是共轭，那一节第 4 题就用它算过一个魔方的例子。

### 正规子群

[陪集与拉格朗日定理](lesson:math.abstract-algebra.cosets-lagrange)例 1 里，$D_3$的:term[子群]{id="math.abstract-algebra.subgroup"}${H=\{e,s\}}$左、右:term[陪集]{id="math.abstract-algebra.coset"}的分法不同。毛病出在:term[共轭]{id="math.abstract-algebra.conjugate"}上。由那里算出的${sr^2=rs}$，

$$
rsr^{-1}=r(sr^2)=r(rs)=r^2s,
$$

它不在$H$里。翻折$s$的轴被$r$转到了别处，$H$留不住它。

::anchor{id="def-normal-subgroup"}
设$N$是:term[群]{id="math.abstract-algebra.group"}$G$的子群。若对每个${g\in G}$都有${gNg^{-1}=N}$，就说$N$是$G$的:term[正规子群]{id="math.abstract-algebra.normal-subgroup"}（normal subgroup），记作${N\normal G}$。

为什么这样定义：$N$里的元素挪到哪里去做，都还在$N$里。边界情况：$\{e\}$和$G$总是正规子群。:term[阿贝尔群]{id="math.abstract-algebra.abelian-group"}的子群都正规，因为共轭不改变元素。

::anchor{id="thm-normal-criterion"}
**定理**　设${N\le G}$。下面三条互相等价：(1) ${N\normal G}$；(2) 对每个${g\in G}$，${gN=Ng}$；(3) 对每个${g\in G}$，${gNg^{-1}\subseteq N}$。

读法：正规，就是每个左陪集$gN$都等于右陪集$Ng$。验证时，只要查每个$gng^{-1}$都在$N$里。

:::proof
**证明**：(1) 推出 (3) 是显然的。设 (3) 成立，${n\in N}$，对$g^{-1}$用 (3)，得${g^{-1}ng\in N}$。

于是${n=g(g^{-1}ng)g^{-1}\in gNg^{-1}}$，所以${N\subseteq gNg^{-1}}$。和 (3) 合起来就是${gNg^{-1}=N}$，(1) 成立。

仍设 (3) 成立。则${gn=(gng^{-1})g\in Ng}$，${ng=g(g^{-1}ng)\in gN}$，(2) 成立。

反过来设 (2) 成立。由${gn\in gN=Ng}$，有${n'\in N}$使${gn=n'g}$。于是${gng^{-1}=n'\in N}$，(3) 成立。
:::

$D_n$的旋转组成的子群$\langle r\rangle$正规。它的:term[指数]{id="math.abstract-algebra.index"}（index）是 2，而指数为 2 的子群都正规，证明见第 5 题。

### 商群

日期里的偶数组成$2\Z$，奇数组成${1+2\Z}$。它们是:term[子群]{id="math.abstract-algebra.subgroup"}$2\Z$在$(\Z,+)$里的两个:term[陪集]{id="math.abstract-algebra.coset"}。单号日再过单数天是双号日，说的就是陪集相加：从${1+2\Z}$里任挑两个数相加，和都落在$2\Z$里。今天是几号都一样，这就是结果和代表元无关。

::anchor{id="def-quotient-group"}
设${N\normal G}$。$N$的全部左陪集组成的集合记作$G/N$，在它上面规定${(aN)(bN)=abN}$。下面的定理说明$G/N$对这个乘法成:term[群]{id="math.abstract-algebra.group"}，它叫作$G$对$N$的:term[商群]{id="math.abstract-algebra.quotient-group"}（quotient group）。

为什么这样定义：一个陪集里的元素看成一样，乘法借代表元来算。这样的规定要换了代表元结果不变，才说得通。

::anchor{id="thm-quotient-group"}
**定理**　设${N\normal G}$。规定${(aN)(bN)=abN}$是:term[良定义]{id="math.abstract-algebra.well-defined"}的（well-defined）。$G/N$对它成群，:term[单位元]{id="math.abstract-algebra.identity-element"}（identity element）是$N$，$aN$的:term[逆元]{id="math.abstract-algebra.inverse-element"}（inverse element）是$a^{-1}N$。$G/N$有$[G:N]$个元素。

读法：两个陪集相乘，各挑一个代表元相乘，挑哪个都一样。

:::proof
**证明**：设${aN=a'N}$，${bN=b'N}$。由[左陪集组成划分的定理](lesson:math.abstract-algebra.cosets-lagrange#thm-coset-partition)，${a'\in a'N=aN}$，可写成${a'=an_1}$。同样${b'=bn_2}$，这里${n_1,n_2\in N}$。

由:term[正规子群]{id="math.abstract-algebra.normal-subgroup"}判别的 (3)，${b^{-1}n_1b\in N}$。于是

$$
a'b'=an_1bn_2=ab\,(b^{-1}n_1b)\,n_2,
$$

所以${(ab)^{-1}a'b'\in N}$。由同一条定理，${a'b'N=abN}$。

$\bigl((aN)(bN)\bigr)(cN)$和$(aN)\bigl((bN)(cN)\bigr)$都是$abcN$，结合律成立。${N=eN}$乘$aN$，左乘右乘都得$aN$。$a^{-1}N$和$aN$相乘，左乘右乘都得${eN=N}$。左陪集的个数就是:term[指数]{id="math.abstract-algebra.index"}。
:::

边界情况：$N$不正规时，规定一定会坏。这时某个:term[共轭]{id="math.abstract-algebra.conjugate"}$gng^{-1}$跑出了$N$，这里${n\in N}$。拿$gN$乘$g^{-1}N$，两种取代表元的办法给出

$$
g\cdot g^{-1}=e\in N,\qquad (gn)\cdot g^{-1}=gng^{-1}\notin N,
$$

同一对陪集乘出了两个不同的陪集。开头的分法就是$D_3$里${H=\{e,s\}}$的左陪集。${rH=\{r,rs\}}$乘它自己时，两个代表元都取$r$，积在$r^2H$里。代表元换成$rs$和$r$，积却在$H$里：

$$
(rs)r=r(sr)=r\cdot r^2s=s.
$$

$(\Z,+)$是:term[阿贝尔群]{id="math.abstract-algebra.abelian-group"}，$n\Z$正规。陪集${a+n\Z}$正是:term[剩余类]{id="math.abstract-algebra.residue-class"}（residue class）$[a]$，商群的加法就是${[a]+[b]=[a+b]}$。所以$\Z/n\Z$就是$\Z_n$。

### 自然同态

::anchor{id="def-natural-homomorphism"}
设${N\normal G}$。映射${q:G\to G/N}$，${a\mapsto aN}$，叫作:term[自然同态]{id="math.abstract-algebra.natural-homomorphism"}（natural homomorphism）。

为什么起名：$q$把每个元素送到它所在的:term[陪集]{id="math.abstract-algebra.coset"}，只记它属于哪一类。由:term[商群]{id="math.abstract-algebra.quotient-group"}乘法的规定，${q(ab)=abN=q(a)q(b)}$，它是:term[同态]{id="math.abstract-algebra.homomorphism"}（homomorphism）。边界情况：${N=G}$时$G/N$只有一个元素，$q$把一切都送到它。

::anchor{id="thm-kernel-normal"}
**定理**　设$N$是:term[群]{id="math.abstract-algebra.group"}$G$的:term[子群]{id="math.abstract-algebra.subgroup"}。$N$是:term[正规子群]{id="math.abstract-algebra.normal-subgroup"}，当且仅当它是某个同态的:term[核]{id="math.abstract-algebra.kernel"}（kernel）。

读法：正规子群恰好就是同态的核。

:::proof
**证明**：设${\varphi:G\to H}$是同态，${n\in\ker\varphi}$。记$H$的:term[单位元]{id="math.abstract-algebra.identity-element"}为$e'$。由[同态把逆元送到逆元](lesson:math.abstract-algebra.homomorphisms#thm-hom-basic)，

$$
\varphi(gng^{-1})=\varphi(g)\,e'\,\varphi(g)^{-1}=e'.
$$

所以${g(\ker\varphi)g^{-1}\subseteq\ker\varphi}$，由正规子群的判别，核正规。反过来，设${N\normal G}$。$q(a)$是单位元，当且仅当${aN=eN}$，即${a\in N}$。所以${\ker q=N}$。
:::

## 几何图像

![两张 7 行 7 列的群表并排，行头、列头是正三角形的 6 个对称，格里填先做列头、再做行头的结果。左表标题写着按尖括号 r 的两个陪集排，行头、列头依次是 e、r、r 的平方、s、rs、r 的平方乘 s，粗线把表身分成 4 块，每块 3 行 3 列。结果是翻折的格涂了底色：左上、右下两块全是旋转，不涂色；右上、左下两块全是翻折，都涂色。右表标题写着按 H 等于 e 和 s 的左陪集排，行头、列头依次是 e、s、r、rs、r 的平方、r 的平方乘 s，粗线把表身分成 9 块，每块 2 行 2 列。格按结果落在哪个左陪集涂底色：在 H 里的不涂色，在 rH 里的涂一种颜色，在 r 的平方乘 H 里的涂另一种颜色。右表最左边一列的三块各只有一种颜色，其余六块里都混着两种，例如正中间那块，上面两格是 r 的平方、r 的平方乘 s，下面两格是 s、e。两表下面各有图例](d3-tables.svg)

两张表都是$D_3$的群表，只是行、列排的次序不同。左表按$\langle r\rangle$的两个:term[陪集]{id="math.abstract-algebra.coset"}排，每一块里的结果都在同一个陪集里。所以旋转乘翻折这样一块对一块地乘，结果是确定的，这就是$D_3/\langle r\rangle$的乘法。

右表按$\{e,s\}$的左陪集排，最左边一列之外，每块里都混着两个陪集的元素。正中间那一块，就是边界情况里的$rH$乘$rH$。

## 例题

### 例 1　杯垫的正反面

正方形的杯垫一面印着图案。把它转一转、翻一翻再放回原处，8 种挪法组成$D_4$。记$r$为逆时针转$90^\circ$，$s$为沿竖直的轴翻折。

不管怎样接连挪，图案朝上还是朝下，只和翻了几次有关。写出$D_4/\langle r\rangle$的群表，用它说清这件事。

**为什么想到这么做**：$\langle r\rangle$里是不翻面的挪法。商掉它，正好只剩「翻没翻面」这一件事。

**推导**：由上面讲的，$D_n$的旋转组成的:term[子群]{id="math.abstract-algebra.subgroup"}正规，所以${\langle r\rangle\normal D_4}$。它的两个:term[陪集]{id="math.abstract-algebra.coset"}是

$$
\langle r\rangle=\{e,r,r^2,r^3\},\qquad s\langle r\rangle=\{s,sr,sr^2,sr^3\}.
$$

两者不相交，各有 4 个元素。所以前者是 4 个旋转，后者正是 4 个翻折。代表元取$e$和$s$，由${s^2=e}$，:term[商群]{id="math.abstract-algebra.quotient-group"}的群表是

| | $\langle r\rangle$ | $s\langle r\rangle$ |
| --- | --- | --- |
| $\langle r\rangle$ | $\langle r\rangle$ | $s\langle r\rangle$ |
| $s\langle r\rangle$ | $s\langle r\rangle$ | $\langle r\rangle$ |

转了再翻是翻，翻两次又是转。:term[自然同态]{id="math.abstract-algebra.natural-homomorphism"}$q$把每种挪法送到「朝上」「朝下」两类之一，接连挪就把类相乘。

这个商群和单双号的$\Z/2\Z$一样，只有两个元素。翻两次又朝上，正如单号日再过单数天是双号日。

## 常见误区

- 「:term[正规子群]{id="math.abstract-algebra.normal-subgroup"}$N$里的每个元素，都和$G$的每个元素交换。」不对：只要整体上${gN=Ng}$。$D_3$里${\langle r\rangle\normal D_3}$，可${sr=r^2s\ne rs}$。而$s\langle r\rangle$、$\langle r\rangle s$都是三个翻折，两者相等。
- 「${aN=bN}$，就有${a=b}$。」不对：它只说明${a^{-1}b\in N}$。例 1 里${s\langle r\rangle=sr\langle r\rangle}$，可${s\ne sr}$。
- 「:term[商群]{id="math.abstract-algebra.quotient-group"}$G/N$是$G$的:term[子群]{id="math.abstract-algebra.subgroup"}。」不对：$G/N$的元素是:term[陪集]{id="math.abstract-algebra.coset"}，是$G$的子集，不是$G$的元素。例 1 的$D_4/\langle r\rangle$只有两个元素，可它们各是 4 个挪法组成的集合。
