---
id: math.abstract-algebra.groups
title: |
  群的定义
goal: |
  会验证一个集合和一种运算是否构成群，并从数的运算和图形的对称中举出群的例子。
prerequisites: [math.logic-sets.functions]
minutes: 30
summary: |
  集合上的二元运算满足结合律、有单位元、元素都有逆元，就成群。
status: reviewed
---

## 这一节要回答的问题

玩魔方（Rubik's Cube）时，先把右层顺时针拧一下，再把上层顺时针拧一下。想撤回这两步，先把右层拧回去是不行的，得先撤上层、再撤右层。

拧的次序要紧，可魔方不管拧得多乱，总能一步步拧回原样。接着做、什么都不做、撤回，这几件事守着什么规则？数的加法、图形的转动和翻折，为什么也守着同样的规则？

## 讲解

### 正三角形的对称

正三角形的纸片转一转或翻个面，可以正好盖住原来的位置。这样的挪法有 6 种：逆时针转$0^\circ$、$120^\circ$、$240^\circ$，或沿三条对称轴之一翻折。

氨分子$\mathrm{NH_3}$的三个氢原子排成正三角形。化学里让它和原处重合的是转动和竖直镜面反射，挪动氢原子的效果正是这 6 种。

::anchor{id="def-symmetry"}
设平面图形$T$是一些点组成的集合。保持任意两点的距离、像集（range）是$T$本身的映射（map）$T\to T$，叫作$T$的:term[对称]{id="math.abstract-algebra.symmetry"}（symmetry）。

为什么这样定义：转动、翻折都不改变距离，挪完又盖住原处。「先做$f$、再做$g$」就是复合$g\circ f$，先做的写在右边。它仍保持距离，像集$g(f(T))=g(T)=T$，仍是对称。边界情况：圆的对称有无穷多个。

记$r$为逆时针转$120^\circ$，$s$为沿竖直的对称轴翻折，中心和轴都不动。顶点从上方起逆时针标 1、2、3，见几何图像。先做$s$再做$r$，得到$rs$，它对调顶点 1、2。先做$r$再做$s$，得到的$sr$却对调顶点 1、3。

### 群

::anchor{id="def-binary-operation"}
设$G$是集合。映射$G\times G\to G$叫作$G$上的:term[二元运算]{id="math.abstract-algebra.binary-operation"}（binary operation），$(a,b)$的像记作$a*b$，常简写成$ab$。

为什么这样定义：结果还在$G$里，才能接着合成。如加法$\Z\times\Z\to\Z$，见[映射](lesson:math.logic-sets.functions)。边界情况：减法不是$\mathbb{N}$上的二元运算，$2-3$不是自然数。

::anchor{id="def-group"}
设$*$是集合$G$上的二元运算，满足：(1) 结合律（associative law），即对所有$a,b,c\in G$，$(a*b)*c=a*(b*c)$；(2) 有$e\in G$，使每个$a\in G$都满足$e*a=a*e=a$；(3) 对 (2) 里的$e$，每个$a\in G$都有$b\in G$，使$a*b=b*a=e$。这时说$(G,*)$是:term[群]{id="math.abstract-algebra.group"}（group），也简说$G$是群；$e$叫作:term[单位元]{id="math.abstract-algebra.identity-element"}（identity element），$b$叫作$a$的:term[逆元]{id="math.abstract-algebra.inverse-element"}（inverse element）。

读法：括号随意加，有「什么都不做」的元素，每个元素都能撤回。

为什么要结合律：有了它，连做几步不必管先合哪两步。

反例：$(\Z,-)$不满足结合律，$(5-3)-1=1$，$5-(3-1)=3$。$(\mathbb{N},+)$里$1$没有逆元。$(\Z,\times)$里$2$也没有。

正三角形的:term[对称]{id="math.abstract-algebra.symmetry"}组成群。

:::proof
**证明**：复合总满足结合律：对每个点$x$，

$$
\bigl(h\circ(g\circ f)\bigr)(x)=h\bigl(g(f(x))\bigr)=\bigl((h\circ g)\circ f\bigr)(x).
$$

两边的定义域（domain）、陪域（codomain）也相同，由[映射相等](lesson:math.logic-sets.functions#def-map-equality)的定义，两者相等。单位元是转$0^\circ$，$r$的逆元是转$240^\circ$，翻折的逆元是它自己。
:::

$(\Z,+)$也是群，$a$的逆元是$-a$。

### 基本性质

::anchor{id="thm-unique"}
**定理**　:term[群]{id="math.abstract-algebra.group"}的:term[单位元]{id="math.abstract-algebra.identity-element"}只有一个，每个元素的:term[逆元]{id="math.abstract-algebra.inverse-element"}也只有一个。

:::proof
**证明**：设$e$、$e'$都是单位元。$e=ee'=e'$，两个等号依次因为$e'$、$e$是单位元。设$b$、$b'$都是$a$的逆元，由结合律，

$$
b=be=b(ab')=(ba)b'=eb'=b'.
$$
:::

$a$的逆元于是记作$a^{-1}$。运算写成加法时，单位元写$0$，逆元写$-a$。

::anchor{id="thm-cancellation"}
**定理（:term[消去律]{id="math.abstract-algebra.cancellation-law"}，cancellation law）**　设$G$是群，$a,b,c\in G$。若$ab=ac$，则$b=c$；若$ba=ca$，则$b=c$。

:::proof
**证明**：在$ab=ac$两边左乘$a^{-1}$，由结合律，

$$
b=(a^{-1}a)b=a^{-1}(ab)=a^{-1}(ac)=(a^{-1}a)c=c.
$$

后一半在两边右乘$a^{-1}$。
:::

读法：同一边乘的同一个元素，可以约掉。

::anchor{id="thm-inverse-product"}
**定理**　设$G$是群，$a,b\in G$，则$(ab)^{-1}=b^{-1}a^{-1}$。

:::proof
**证明**：由结合律，

$$
(ab)(b^{-1}a^{-1})=a(bb^{-1})a^{-1}=aa^{-1}=e.
$$

同样$(b^{-1}a^{-1})(ab)=e$，由逆元只有一个即得。
:::

读法：撤回一串操作，要倒着撤。

魔方也是这样：拧法看成各色块的去向，接连拧就是复合。右层、上层顺时针各拧一下，记作$R$、$U$。

先拧$R$再拧$U$，就是$UR$。它的逆元是$R^{-1}U^{-1}$：先撤上层，再撤右层。

### 阿贝尔群与群的阶

::anchor{id="def-abelian-group"}
若:term[群]{id="math.abstract-algebra.group"}$G$的任意两个元素$a$、$b$都满足$ab=ba$，就说$G$是:term[阿贝尔群]{id="math.abstract-algebra.abelian-group"}（abelian group），也叫交换群（commutative group）。

为什么起名：$(\Z,+)$这样能交换的群，算起来方便。名字来自阿贝尔（Niels Henrik Abel）。边界情况：正三角形的:term[对称]{id="math.abstract-algebra.symmetry"}组成的群不是阿贝尔群，其中的旋转却两两交换。

::anchor{id="def-group-order"}
群$G$是有限集（finite set）时叫作:term[有限群]{id="math.abstract-algebra.finite-group"}（finite group），它的元素个数叫作$G$的:term[阶]{id="math.abstract-algebra.group-order"}（order），记作$|G|$；$G$是无限集（infinite set）时，说它是无限阶的。

为什么起名：元素个数是有限群最基本的量。正三角形的对称组成的群，阶是$6$。边界情况：$(\Z,+)$是无限阶的。

### 二面体群与群表

::anchor{id="def-dihedral-group"}
设整数$n\ge3$。正$n$边形的全部:term[对称]{id="math.abstract-algebra.symmetry"}在复合下组成的:term[群]{id="math.abstract-algebra.group"}，叫作:term[二面体群]{id="math.abstract-algebra.dihedral-group"}（dihedral group），记作$D_n$。它有$2n$个元素：$n$个旋转，$n$个翻折。

为什么是$2n$个：对称把相邻的顶点送到相邻的顶点。顶点 1 有$n$个去处，它的一个邻点只剩 2 个去处。这两点的去处一定，对称就定了。这两件事不证。

$n$个旋转、$n$个翻折正好占满这$2n$种。它们组成群：转$\theta$的:term[逆元]{id="math.abstract-algebra.inverse-element"}是转$360^\circ-\theta$，翻折的逆元是自己，其余同正三角形。

为什么起名：这是最容易画出的一族不能交换的群。边界情况：$n=3$就是开头正三角形的那个群。

::anchor{id="def-cayley-table"}
把:term[有限群]{id="math.abstract-algebra.finite-group"}$G$的元素排成一行、一列作表头，第$a$行第$b$列填$ab$，这样的表叫作群表（group table），也叫凯莱表（Cayley table）。

为什么起名：有限群的运算全在这张表里。边界情况：表头换个次序，群不变。

::anchor{id="thm-latin"}
**定理**　群表的每一行、每一列里，群的每个元素都恰好出现一次。

:::proof
**证明**：第$a$行列出所有的$ax$。由:term[消去律]{id="math.abstract-algebra.cancellation-law"}，$x\ne y$时$ax\ne ay$。任取$g\in G$，令$x=a^{-1}g$，就有$ax=g$。列同理。
:::

## 几何图像

![左边一个正三角形，顶点从上方起逆时针标着 1、2、3，一条竖直的虚线是对称轴，下端写着 s；右上方一段逆时针的弧形箭头，旁边写着 r。下面写着 r 是绕中心逆时针转 120 度，s 是沿竖直的对称轴翻折。中间两行，每行从同一个三角形出发，经过两个箭头到达最后一个三角形，最后的三角形用强调色。上一行写着 rs，先 s 再 r，顶点按上方、左下、右下读，依次变成 2、1、3；下一行写着 sr，先 r 再 s，依次变成 3、2、1。右边是 7 行 7 列的群表，行头、列头依次是 e、r、r 的平方、s、rs、r 的平方乘 s，值是 e 的 6 格用强调色](d3-symmetries.svg)

左图的$r$、$s$固定在平面上，不跟着三角形动。中间两行从同一个摆法出发。先做$s$再做$r$，顶点 1、2 对调了。先做$r$再做$s$，对调的是 1、3。

右边是:term[二面体群]{id="math.abstract-algebra.dihedral-group"}$D_3$的群表，格里填的是先做列头、再做行头的结果。值是$e$的格用强调色画，每行、每列各有一格。

## 例题

### 例 1　氨分子的对称操作表

化学课本常给分子的:term[对称操作]{id="math.abstract-algebra.symmetry"}列群表。写出$D_3$的群表，验证它是:term[群]{id="math.abstract-algebra.group"}，不是:term[阿贝尔群]{id="math.abstract-algebra.abelian-group"}。

**为什么想到这么做**：36 格逐个画图太慢，先找关系来化简。

**推导**：记$r^2=rr$。6 个元素是三个转动和三个翻折：

$$
e,\ r,\ r^2;\qquad s,\ rs,\ r^2s.
$$

三个翻折各对调一对顶点，互不相同。关系有三条：

$$
rrr=e,\qquad ss=e,\qquad sr=r^2s.
$$

前两条：转三下、翻两下都回原处。第三条：两边都对调顶点 1、3。例如

$$
s(rs)=(sr)s=r^2ss=r^2,\qquad (rs)r=r(sr)=rr^2s=s.
$$

算完 36 格，就是几何图像右边的表。每格都在这 6 个元素里，结合律由复合保证，$e$是:term[单位元]{id="math.abstract-algebra.identity-element"}。由表，$r$与$r^2$互为:term[逆元]{id="math.abstract-algebra.inverse-element"}，翻折的逆元是自己。所以$D_3$是群，可$rs\ne sr$，它不是阿贝尔群。

### 例 2　涨跌幅的合成

股价先涨$10\%$、再跌$10\%$，回到原价了吗？把涨跌幅写成小数，跌为负数。记$a*b$为先涨$a$、再涨$b$合起来的涨跌幅。证明大于$-1$的数在$*$下组成:term[阿贝尔群]{id="math.abstract-algebra.abelian-group"}，并求涨$25\%$的:term[逆元]{id="math.abstract-algebra.inverse-element"}。

**为什么想到这么做**：价格先乘$1+a$，再乘$1+b$，合起来乘$(1+a)(1+b)$。

**推导**：由上面的分析，

$$
a*b=(1+a)(1+b)-1=a+b+ab.
$$

$0.1*(-0.1)=-0.01$：跌了$1\%$，因为跌的$10\%$是从更高的价上算的。

记$G=(-1,+\infty)$。$a,b\in G$时$1+a$、$1+b$都是正数，积也是正数。所以$a*b\in G$，$*$是$G$上的:term[二元运算]{id="math.abstract-algebra.binary-operation"}。

- 结合律：$(a*b)*c+1$和$a*(b*c)+1$都等于$(1+a)(1+b)(1+c)$。
- 交换律：式子里$a$、$b$的地位一样。
- :term[单位元]{id="math.abstract-algebra.identity-element"}是$0$，不涨不跌。
- 逆元：解$(1+a)(1+b)=1$，得$b=-\frac a{1+a}$。$1+b=\frac1{1+a}>0$，$b\in G$。

所以$(G,*)$是阿贝尔群。涨$25\%$的逆元是$-\frac{0.25}{1.25}=-0.2$：涨了四分之一，跌五分之一就回到原价。

## 常见误区

- 「$(ab)^{-1}=a^{-1}b^{-1}$。」不对，要倒过来乘。在$D_3$里，翻折$rs$的:term[逆元]{id="math.abstract-algebra.inverse-element"}是它自己。可$r^{-1}s^{-1}=r^2s$，和$rs$不同。
- 「结合律成立，次序就能随便换。」不对：结合律只说括号可以随便加，不说$ab=ba$。$D_3$里$rs\ne sr$。
- 「:term[单位元]{id="math.abstract-algebra.identity-element"}总是数$1$或数$0$。」不对：$D_3$的单位元是转$0^\circ$，是一个映射。
