---
id: math.abstract-algebra.class-equation
title: |
  共轭类与类方程
goal: |
  会求群的共轭类和中心，并用类方程证明$p$群的中心不平凡。
prerequisites: [math.abstract-algebra.group-actions, math.abstract-algebra.normal-subgroups]
minutes: 30
summary: |
  共轭类的大小是中心化子的指数；$p$群的中心不只有单位元。
status: reviewed
---

## 这一节要回答的问题

化学课本的特征标表（character table），把分子的:term[对称操作]{id="math.abstract-algebra.symmetry"}（symmetry operation）排成表头。氨分子$\mathrm{NH_3}$的 6 个对称操作写成三项：

$$
E,\qquad 2C_3,\qquad 3\sigma_\mathrm{v}.
$$

$E$是不动。$2C_3$是转$120^\circ$、转$240^\circ$两个转动。$3\sigma_\mathrm{v}$是三个竖直镜面的反射。

转$240^\circ$就是反着转$120^\circ$，方向正好相反，化学家却把两个转动算成一类。三个镜面各不相同，也算一类。凭什么这样分？

## 讲解

### 共轭类

沿用[陪集与拉格朗日定理](lesson:math.abstract-algebra.cosets-lagrange)例 1 的记号，氨分子的 6 个:term[对称操作]{id="math.abstract-algebra.symmetry"}组成$D_3$。$r$是逆时针转$120^\circ$，$s$是沿过位置 1 的竖直轴翻折。由那里的${sr=r^2s}$，

$$
srs^{-1}=(sr)s=r^2ss=r^2.
$$

先翻过去，转$120^\circ$，再翻回来，合起来是转$240^\circ$。镜子里看，逆时针转成了顺时针转。

在:term[群]{id="math.abstract-algebra.group"}（group）$G$上规定${g\cdot x=gxg^{-1}}$。显然${e\cdot x=x}$。由${(gh)^{-1}=h^{-1}g^{-1}}$，又有

$$
g\cdot(h\cdot x)=g(hxh^{-1})g^{-1}=(gh)x(gh)^{-1}=(gh)\cdot x.
$$

所以这是$G$在自己上的:term[群作用]{id="math.abstract-algebra.group-action"}（group action）。

::anchor{id="def-conjugacy-class"}
设$G$是群。$G$在自己上的群作用${g\cdot x=gxg^{-1}}$叫作共轭作用（action by conjugation）。$x$在它下面的:term[轨道]{id="math.abstract-algebra.orbit"}（orbit）${\operatorname{Cl}(x)=\{gxg^{-1}:g\in G\}}$，叫作$x$的:term[共轭类]{id="math.abstract-algebra.conjugacy-class"}（conjugacy class）。

为什么这样定义：$gxg^{-1}$是把$x$挪到别处去做，同一类里是同一个操作换个地方做。由[轨道组成划分的定理](lesson:math.abstract-algebra.group-actions#thm-orbit-partition)，共轭类组成$G$的划分（partition）。边界情况：${\operatorname{Cl}(e)=\{e\}}$。:term[阿贝尔群]{id="math.abstract-algebra.abelian-group"}（abelian group）里${gxg^{-1}=x}$，每个共轭类只有一个元素。

### 中心化子

::anchor{id="def-centralizer"}
设$x$是:term[群]{id="math.abstract-algebra.group"}$G$的元素。$G$中和$x$可交换的元素组成的集合${C_G(x)=\{g\in G:gx=xg\}}$，叫作$x$的:term[中心化子]{id="math.abstract-algebra.centralizer"}（centralizer）。

为什么起名：${gxg^{-1}=x}$两边右乘$g$，就是${gx=xg}$。所以$C_G(x)$正是共轭作用下$x$的:term[稳定子]{id="math.abstract-algebra.stabilizer"}（stabilizer）。边界情况：${C_G(e)=G}$。

::anchor{id="thm-class-size"}
**定理**　设$x$是群$G$的元素。则$C_G(x)$是$G$的:term[子群]{id="math.abstract-algebra.subgroup"}（subgroup），$\operatorname{Cl}(x)$的元素个数是:term[指数]{id="math.abstract-algebra.index"}（index）$[G:C_G(x)]$。$G$是:term[有限群]{id="math.abstract-algebra.finite-group"}（finite group）时，$|\operatorname{Cl}(x)|$整除$|G|$。

读法：和$x$交换的元素越多，$x$的:term[共轭]{id="math.abstract-algebra.conjugate"}（conjugate）越少。

:::proof
**证明**：由[稳定子是子群的定理](lesson:math.abstract-algebra.group-actions#thm-stabilizer-subgroup)，稳定子$C_G(x)$是子群。由:term[轨道-稳定子定理]{id="math.abstract-algebra.orbit-stabilizer-theorem"}（orbit-stabilizer theorem），$x$的:term[轨道]{id="math.abstract-algebra.orbit"}$\operatorname{Cl}(x)$有$[G:C_G(x)]$个元素。

$G$有限时，由:term[拉格朗日定理]{id="math.abstract-algebra.lagrange-theorem"}（Lagrange's theorem），${|G|=[G:C_G(x)]\cdot|C_G(x)|}$，所以指数整除$|G|$。
:::

回到氨分子。$\langle r\rangle=\{e,r,r^2\}$的元素都和$r$可交换，$s$却不行。$|C_G(r)|$整除 6，不小于 3，又不是 6，只能是 3。于是$\operatorname{Cl}(r)$有${6\div3=2}$个元素，就是$\{r,r^2\}$。

[正规子群与商群](lesson:math.abstract-algebra.normal-subgroups)算过${rsr^{-1}=r^2s}$，再用$r$共轭一次得${r(r^2s)r^{-1}=r^2(rsr^{-1})=rs}$。所以 6 个元素分成三个:term[共轭类]{id="math.abstract-algebra.conjugacy-class"}：

$$
\{e\},\qquad \{r,r^2\},\qquad \{s,rs,r^2s\}.
$$

这正是表头的三项。$rsr^{-1}$是沿转过去的那条轴翻折，三个镜面能互相转到，所以是一类。

### 群的中心

::anchor{id="def-center"}
设$G$是:term[群]{id="math.abstract-algebra.group"}。和$G$的每个元素都可交换的元素组成的集合，叫作$G$的:term[中心]{id="math.abstract-algebra.center"}（center of a group），记作$Z(G)$。

这里的$Z$是斜体字母，和黑板粗体的整数集$\Z$无关。为什么起名：中心里的元素和谁都能交换，在共轭作用下纹丝不动。边界情况：$G$是:term[阿贝尔群]{id="math.abstract-algebra.abelian-group"}时${Z(G)=G}$。由[复合映射与逆映射](lesson:math.logic-sets.composition-inverse)第 7 题（3），${n\ge3}$时${Z(S_n)=\{e\}}$。

::anchor{id="thm-center"}
**定理**　设$G$是群。${z\in Z(G)}$当且仅当${\operatorname{Cl}(z)=\{z\}}$。$Z(G)$是$G$的:term[正规子群]{id="math.abstract-algebra.normal-subgroup"}（normal subgroup）。

读法：中心就是自成一类的元素，它们组成正规子群。

:::proof
**证明**：${z\in Z(G)}$，就是对每个$g$都有${gz=zg}$。这又就是${gzg^{-1}=z}$对每个$g$成立，即${\operatorname{Cl}(z)=\{z\}}$。

${e\in Z(G)}$。设${a,b\in Z(G)}$，${g\in G}$。在${bg=gb}$两边左乘、右乘$b^{-1}$，得${gb^{-1}=b^{-1}g}$。于是${ab^{-1}g=agb^{-1}=gab^{-1}}$，由[子群判别](lesson:math.abstract-algebra.subgroups#thm-subgroup-test)，$Z(G)$是:term[子群]{id="math.abstract-algebra.subgroup"}。

又对${z\in Z(G)}$有${gzg^{-1}=z}$，仍在$Z(G)$里。由[正规子群的判别](lesson:math.abstract-algebra.normal-subgroups#thm-normal-criterion)，$Z(G)$正规。
:::

### 类方程

::anchor{id="thm-class-equation"}
**定理（:term[类方程]{id="math.abstract-algebra.class-equation"}，class equation）**　设$G$是:term[有限群]{id="math.abstract-algebra.finite-group"}。从元素多于一个的每个:term[共轭类]{id="math.abstract-algebra.conjugacy-class"}里各取一个元素$x_1,\dots,x_k$，则${|G|=|Z(G)|+\sum_{i=1}^k[G:C_G(x_i)]}$，右边每个:term[指数]{id="math.abstract-algebra.index"}都大于 1，并且整除$|G|$。

读法：按共轭类把:term[群]{id="math.abstract-algebra.group"}的元素数一遍，自成一类的合起来是:term[中心]{id="math.abstract-algebra.center"}。

:::proof
**证明**：共轭类组成$G$的划分，各类的元素个数加起来是$|G|$。由${z\in Z(G)}$当且仅当${\operatorname{Cl}(z)=\{z\}}$，只有一个元素的类合起来正是$Z(G)$。

其余的类是各个$\operatorname{Cl}(x_i)$。由共轭类大小的定理，它有$[G:C_G(x_i)]$个元素，这个数大于 1，整除$|G|$。
:::

氨分子是${6=1+2+3}$，中心只有$e$。

### p 群

::anchor{id="def-p-group"}
设$p$是素数，$k$是正整数。元素个数是$p^k$的:term[有限群]{id="math.abstract-algebra.finite-group"}，叫作:term[$p$群]{id="math.abstract-algebra.p-group"}（$p$-group）。

为什么起名：由:term[拉格朗日定理]{id="math.abstract-algebra.lagrange-theorem"}，$p$群里:term[子群]{id="math.abstract-algebra.subgroup"}、:term[共轭类]{id="math.abstract-algebra.conjugacy-class"}的元素个数都整除$p^k$。边界情况：只有$e$的:term[群]{id="math.abstract-algebra.group"}不算$p$群。$D_3$有 6 个元素，也不是。

::anchor{id="thm-p-group-center"}
**定理**　$p$群的:term[中心]{id="math.abstract-algebra.center"}不只有:term[单位元]{id="math.abstract-algebra.identity-element"}（identity element）。

读法：$p$群里总有不是$e$、又和每个元素都可交换的元素。

:::proof
**证明**：设${|G|=p^k}$。:term[类方程]{id="math.abstract-algebra.class-equation"}右边的每个:term[指数]{id="math.abstract-algebra.index"}大于 1、整除$p^k$。它的素因数整除$p^k$，由[欧几里得引理](lesson:math.abstract-algebra.divisibility#thm-euclid-lemma)（Euclid's lemma）只能是$p$，所以它是$p$的倍数。

左边也是$p$的倍数，所以$|Z(G)|$是$p$的倍数。$Z(G)$含$e$，所以至少有$p$个元素。
:::

由此还能推出，有$p^2$个元素的群都是:term[阿贝尔群]{id="math.abstract-algebra.abelian-group"}，见第 5 题。

### 对称群的共轭类

::anchor{id="thm-sn-conjugacy"}
**定理**　:term[对称群]{id="math.abstract-algebra.symmetric-group"}（symmetric group）$S_n$的两个元素:term[共轭]{id="math.abstract-algebra.conjugate"}，当且仅当它们的:term[轮换型]{id="math.abstract-algebra.cycle-type"}（cycle type）相同。

读法：在$S_n$里，按轮换型分类就是按:term[共轭类]{id="math.abstract-algebra.conjugacy-class"}分类。$S_n$的轮换型就是把$n$拆成正整数之和的一种拆法，不计次序。

:::proof
**证明**：先证「仅当」，设${\tau'=\sigma\tau\sigma^{-1}}$。在$\tau$的不相交的:term[轮换]{id="math.abstract-algebra.cycle"}（cycle）之间插进$\sigma^{-1}\sigma$，由[换标签的定理](lesson:math.abstract-algebra.symmetric-groups#thm-relabel)逐个换。$\sigma$是单射，换出的轮换仍两两不相交，长度不变，所以$\tau'$和$\tau$的轮换型相同。

再证「当」。设$\tau$、$\tau'$的轮换型相同。都写成不相交的轮换之积，不动的元素写成长度为 1 的轮换，长度相同的上下对齐：

$$
\begin{aligned}
\tau&=(a_1\ a_2\ \dots\ a_{k_1})(a_{k_1+1}\ \dots)\cdots,\\
\tau'&=(b_1\ b_2\ \dots\ b_{k_1})(b_{k_1+1}\ \dots)\cdots.
\end{aligned}
$$

$1,\dots,n$在每一行里各出现一次，所以规定${\sigma(a_i)=b_i}$得到一个:term[置换]{id="math.abstract-algebra.permutation"}（permutation）。由换标签的定理，${\sigma\tau\sigma^{-1}=\tau'}$。
:::

$S_4$的轮换型有 5 种，各类的元素个数照[置换群](lesson:math.abstract-algebra.symmetric-groups)第 6 题数轮换的办法数：

| 轮换型 | $1,1,1,1$ | $2,1,1$ | $2,2$ | $3,1$ | $4$ |
| --- | --- | --- | --- | --- | --- |
| 元素个数 | $1$ | $6$ | $3$ | $8$ | $6$ |

:term[类方程]{id="math.abstract-algebra.class-equation"}是${24=1+6+3+8+6}$。只有$e$自成一类，$S_4$的:term[中心]{id="math.abstract-algebra.center"}只有$e$。

## 几何图像

![一行 8 个小正方形，代表正方形的 8 个对称，按共轭类分成 5 个圆角框，框上方写着这一类有几个元素。左边两个框各装一个正方形，用强调色的底：第一个正方形中间写着 0 度，下面标 e；第二个写着 180 度，下面标 r 的平方，这两框上方各写 1 个。第三个框装两个正方形，中间分别写着 90 度、270 度，下面标 r、r 的立方，框下写着转 90 度、270 度。第四个框装两个正方形，分别画着竖直、水平的虚线对称轴，下面标 s、r 的平方乘 s，框下写着沿竖、横中线翻折。第五个框装两个正方形，分别画着两条对角线方向的虚线对称轴，下面标 rs、r 的立方乘 s，框下写着沿对角线翻折。后三框上方各写 2 个。左边两框下面有一道括线，写着中心 Z(D4)。最下面写着 8 = 1 + 1 + 2 + 2 + 2，又写着 r 是逆时针转 90 度，s 是沿竖直的对称轴翻折，方框中间是逆时针转的角，虚线是翻折的对称轴](d4-classes.svg)

图里是正方形的 8 个:term[对称]{id="math.abstract-algebra.symmetry"}（symmetry），每框是一个:term[共轭类]{id="math.abstract-algebra.conjugacy-class"}。强调色的两框各只有一个元素，合起来是:term[中心]{id="math.abstract-algebra.center"}。

用对称$g$去:term[共轭]{id="math.abstract-algebra.conjugate"}一个翻折，得到的是沿$g$送过去的那条轴翻折。正方形的对称把顶点送到顶点、边的中点送到边的中点。所以对角线只会到对角线，中线只会到中线。四个翻折因此分成两类，见例 1。

## 例题

### 例 1　四棱锥形分子的两种镜面

五氟化溴$\mathrm{BrF_5}$的分子是四棱锥形。四个氟原子排成正方形，溴原子和第五个氟原子在它的中轴上。从上往下看，它的:term[对称操作]{id="math.abstract-algebra.symmetry"}正是正方形的 8 个对称，组成$D_4$。特征标表的表头写成

$$
E,\qquad 2C_4,\qquad C_2,\qquad 2\sigma_\mathrm{v},\qquad 2\sigma_\mathrm{d}.
$$

四个竖直镜面的反射为什么分成两类？求$D_4$的:term[共轭类]{id="math.abstract-algebra.conjugacy-class"}、:term[中心]{id="math.abstract-algebra.center"}和:term[类方程]{id="math.abstract-algebra.class-equation"}。记$r$为逆时针转$90^\circ$，$s$为沿竖直的对称轴翻折。

**为什么想到这么做**：中心里的元素各自成一类，先找中心。其余的元素用$r$、$s$去:term[共轭]{id="math.abstract-algebra.conjugate"}，看能挪到哪里。

**推导**：由[正规子群与商群](lesson:math.abstract-algebra.normal-subgroups)第 1 题的提示，转$180^\circ$的$r^2$和每个对称都可交换。和氨分子一样，镜子里逆时针转成了顺时针转，${srs^{-1}=r^3}$，即${sr^{-1}=rs}$。四个翻折都形如$r^ks$，于是

$$
r(r^ks)r^{-1}=r^k\,r(sr^{-1})=r^k\,r\,rs=r^2(r^ks).
$$

所以$r$、$r^3$和四个翻折都不在中心里，中心是${Z(D_4)=\{e,r^2\}}$。

$\langle r\rangle$的 4 个元素都和$r$可交换，$s$却不行。$C_{D_4}(r)$的元素个数整除 8，只能是 4，所以${\operatorname{Cl}(r)=\{r,r^3\}}$。

$\{e,r^2,s,r^2s\}$里的元素都和$s$可交换，而$r$不行。同理${\operatorname{Cl}(s)=\{s,r^2s\}}$，${\operatorname{Cl}(rs)=\{rs,r^3s\}}$。类方程是

$$
8=1+1+2+2+2.
$$

共轭把翻折的轴送到它的像。对称把氟原子送到氟原子，过氟原子的轴就到不了中间的轴上，所以两种镜面各成一类。$D_4$是:term[2 群]{id="math.abstract-algebra.p-group"}，中心果然不只有$e$。

## 常见误区

- 「各个:term[共轭类]{id="math.abstract-algebra.conjugacy-class"}一样大。」不对：例 1 的五类分别有 1、1、2、2、2 个元素。同一个:term[子群]{id="math.abstract-algebra.subgroup"}的:term[陪集]{id="math.abstract-algebra.coset"}（coset）个个一样大，共轭类却不一定。共轭类的大小是:term[中心化子]{id="math.abstract-algebra.centralizer"}的:term[指数]{id="math.abstract-algebra.index"}，随元素变。
- 「:term[$p$群]{id="math.abstract-algebra.p-group"}一定是:term[阿贝尔群]{id="math.abstract-algebra.abelian-group"}。」不对：$D_4$有${8=2^3}$个元素，是 2 群，可${rs\ne sr}$。定理只保证:term[中心]{id="math.abstract-algebra.center"}不只有$e$，$D_4$的中心只有两个元素。
- 「转$120^\circ$和转$240^\circ$，放在哪个:term[群]{id="math.abstract-algebra.group"}里都是一类。」不对：只看三个转动，$\{e,r,r^2\}$是阿贝尔群，每类只有一个元素。氨分子里把两个转动连成一类的，是镜面反射$s$。
