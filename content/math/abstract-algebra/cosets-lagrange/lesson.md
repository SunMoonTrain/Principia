---
id: math.abstract-algebra.cosets-lagrange
title: |
  陪集与拉格朗日定理
goal: |
  会写出子群的陪集，用拉格朗日定理推出元素的阶整除群的阶，并证明欧拉定理。
prerequisites: [math.abstract-algebra.subgroups]
minutes: 30
summary: |
  子群$H$的左陪集把有限群$G$等分，$|H|$整除$|G|$。由此，${\gcd(a,n)=1}$时${a^{\varphi(n)}\equiv1\pmod n}$。
status: reviewed
---

## 这一节要回答的问题

${2^{100}-1}$是一个 31 位的数。不用把它算出来，就能断定它是$101$的倍数。

1640 年，费马（Pierre de Fermat）在给弗雷尼克勒（Bernard Frénicle de Bessy）的信里写下一条规律。设$p$是素数，整数$a$不是它的倍数。那么${a^{p-1}-1}$一定是$p$的倍数。他说有证明，只怕太长，没有附上。

素数凭什么能管住这么大的幂？

## 讲解

### 陪集

[子群与循环群](lesson:math.abstract-algebra.subgroups)例 2 的工厂三班倒，零点交一次班，交班时时针指 12、4、8 点。把钟面看成$\Z_{12}$，这三个钟点组成:term[子群]{id="math.abstract-algebra.subgroup"}（subgroup）${H=\{[0],[4],[8]\}}$。另一家工厂一点交班，时针指 1、5、9 点，就是把$H$的每个元素都加上$[1]$。

两点、三点交班也一样。这四组钟点两两不重，合起来正好是 12 个钟点，见几何图像左图。

::anchor{id="def-coset"}
设$H$是:term[群]{id="math.abstract-algebra.group"}（group）$G$的子群，${g\in G}$。集合${gH=\{gh:h\in H\}}$叫作$H$的一个:term[左陪集]{id="math.abstract-algebra.coset"}（left coset），$g$叫作它的代表元（representative）。运算写成加法时，左陪集写成${g+H=\{g+h:h\in H\}}$。

为什么这样定义：$gH$就是把$H$整个挪到$g$那里。钟面上的四组钟点，就是${[a]+H}$（${a=0,1,2,3}$）。边界情况：${eH=H}$。陪集一般不是子群，${[1]+H}$就不含$[0]$。

::anchor{id="thm-coset-partition"}
**定理**　设${H\le G}$，在$G$上规定${a\sim b}$当且仅当${a^{-1}b\in H}$。则$\sim$是等价关系（equivalence relation），$a$所在的等价类（equivalence class）就是$aH$。所以$H$的左陪集组成$G$的一个划分（partition），并且${aH=bH}$当且仅当${a^{-1}b\in H}$。每个左陪集$gH$都和$H$一样多：${h\mapsto gh}$是$H$到$gH$的一一对应。

读法：不同的左陪集两两不相交，合起来是$G$，个个一样大。

:::proof
**证明**：${a^{-1}a=e\in H}$，所以${a\sim a}$。若${a^{-1}b\in H}$，它的:term[逆元]{id="math.abstract-algebra.inverse-element"}（inverse element）[${(a^{-1}b)^{-1}=b^{-1}a}$](lesson:math.abstract-algebra.groups#thm-inverse-product)也在$H$里。若$a^{-1}b$、$b^{-1}c$都在子群里，它们的积$a^{-1}c$也在。所以$\sim$是等价关系。

设$b$和$a$等价，记${h=a^{-1}b}$。则${h\in H}$，${b=ah}$。反过来，$ah$都和$a$等价。所以$a$所在的类正是$aH$。

由[等价类组成划分的定理](lesson:math.logic-sets.equivalence-relations#thm-partition)，左陪集组成$G$的划分。由[两个类何时相等的定理](lesson:math.logic-sets.equivalence-relations#thm-class-lemma)，${aH=bH}$当且仅当${a\sim b}$。

$gH$的元素都写得成$gh$。由:term[消去律]{id="math.abstract-algebra.cancellation-law"}（cancellation law），${gh=gh'}$推出${h=h'}$。所以${h\mapsto gh}$是一一对应。
:::

::anchor{id="def-right-coset"}
设${H\le G}$，${g\in G}$。集合${Hg=\{hg:h\in H\}}$叫作$H$的右陪集（right coset）。左陪集、右陪集都叫陪集（coset）。

为什么也要右陪集：群不一定能交换，$gH$和$Hg$可以不一样，例 1 就是。边界情况：:term[阿贝尔群]{id="math.abstract-algebra.abelian-group"}（abelian group）里总有${gH=Hg}$。

把左陪集组成划分那条定理的证明倒过来写：$a^{-1}b$都换成$ba^{-1}$，乘在左边的都改乘在右边。由此，右陪集也组成$G$的划分，每个也和$H$一样多。

### 拉格朗日定理

::anchor{id="def-index"}
设$H$是:term[群]{id="math.abstract-algebra.group"}$G$的:term[子群]{id="math.abstract-algebra.subgroup"}。$H$的:term[左陪集]{id="math.abstract-algebra.coset"}的个数叫作$H$在$G$中的:term[指数]{id="math.abstract-algebra.index"}（index），记作$[G:H]$；左陪集有无穷多个时，说指数是无限的。

为什么起名：它数的是$G$被分成了几块，每块都和$H$一样大。钟面上${[\Z_{12}:H]=4}$。

边界情况：${[G:G]=1}$，$\{0\}$在$(\Z,+)$里的指数是无限的。$3\Z$在$\Z$里的三个陪集，正是模$3$的三个:term[剩余类]{id="math.abstract-algebra.residue-class"}（residue class）。

::anchor{id="thm-lagrange"}
**定理（:term[拉格朗日定理]{id="math.abstract-algebra.lagrange-theorem"}，Lagrange's theorem）**　设$G$是:term[有限群]{id="math.abstract-algebra.finite-group"}（finite group），${H\le G}$。则${|G|=[G:H]\cdot|H|}$。特别地，$|H|$整除$|G|$。

读法：子群的元素个数，总是群的元素个数的因数。

:::proof
**证明**：由左陪集组成划分的那条定理，$G$被分成$[G:H]$块，两两不相交，每块都有$|H|$个元素。把各块的元素个数加起来，就是$|G|$。
:::

所以 15 个元素的群里，没有 4 个元素的子群。定理以拉格朗日（Joseph-Louis Lagrange）命名。他 1770 年前后研究解方程时，得到了它的雏形。

::anchor{id="thm-order-divides"}
**推论**　设$G$是有限群，${g\in G}$。则$g$的:term[阶]{id="math.abstract-algebra.element-order"}（order of an element）$\ord(g)$整除$|G|$，并且${g^{|G|}=e}$。

读法：有限群里，任何元素连做$|G|$次，都回到:term[单位元]{id="math.abstract-algebra.identity-element"}（identity element）。

:::proof
**证明**：由[阶的定理](lesson:math.abstract-algebra.subgroups#thm-order)，:term[循环子群]{id="math.abstract-algebra.cyclic-subgroup"}（cyclic subgroup）$\langle g\rangle$恰有$\ord(g)$个元素。由拉格朗日定理，$\ord(g)$整除$|G|$。再由阶的定理，${g^{|G|}=e}$。
:::

::anchor{id="thm-prime-order"}
**推论**　元素个数是素数$p$的群是:term[循环群]{id="math.abstract-algebra.cyclic-group"}（cyclic group），除单位元以外的每个元素都是:term[生成元]{id="math.abstract-algebra.generator"}（generator）。

读法：任挑一个不是单位元的元素，它的幂就走遍全群。

:::proof
**证明**：任取${g\ne e}$。它的阶整除$p$，又不是$1$，只能是$p$。所以$\langle g\rangle$有$p$个元素，就是整个群。
:::

### 模 n 的单位群

$\Z_n$对乘法不成:term[群]{id="math.abstract-algebra.group"}：${n\ge2}$时，$[0]$没有:term[乘法逆元]{id="math.abstract-algebra.multiplicative-inverse"}（multiplicative inverse）。把可逆的类挑出来，就能成群。

::anchor{id="def-unit-group"}
设$n$是正整数。$\Z_n$里有乘法逆元的:term[剩余类]{id="math.abstract-algebra.residue-class"}叫作单位（unit），全体单位组成的集合记作$\Z_n^\times$。它配上$\Z_n$的乘法，叫作:term[模$n$的单位群]{id="math.abstract-algebra.unit-group"}（group of units modulo $n$）。

为什么起名：「单位」说的是可逆，和:term[单位元]{id="math.abstract-algebra.identity-element"}不是一回事。边界情况：$p$是素数时，$\Z_p^\times$由${p-1}$个非零类组成。[子群与循环群](lesson:math.abstract-algebra.subgroups)第 4 题的乘法群就是$\Z_{41}^\times$，下面对一般的$n$证明它成群。

::anchor{id="thm-unit-group"}
**定理**　设$n$是正整数。$\Z_n^\times$对$\Z_n$的乘法成:term[阿贝尔群]{id="math.abstract-algebra.abelian-group"}，有$\varphi(n)$个元素。

读法：可逆的类自成一个群。

:::proof
**证明**：由$\Z_n$乘法的规定，${([a][b])[c]=[abc]=[a]([b][c])}$。同样，${[a][b]=[ab]=[b][a]}$。

设${[a][a']=[b][b']=[1]}$。则${([a][b])([a'][b'])=([a][a'])([b][b'])=[1]}$，积$[a][b]$也可逆。所以乘法是$\Z_n^\times$上的:term[二元运算]{id="math.abstract-algebra.binary-operation"}（binary operation）。

$[1]$可逆，是单位元。$[a']$也可逆，因为${[a'][a]=[1]}$。所以$[a']$在$\Z_n^\times$里，是$[a]$在这个群里的:term[逆元]{id="math.abstract-algebra.inverse-element"}。元素个数由:term[欧拉函数]{id="math.abstract-algebra.euler-phi"}（Euler's totient function）的定义得到。
:::

### 欧拉定理

::anchor{id="thm-euler"}
**定理（:term[欧拉定理]{id="math.abstract-algebra.euler-theorem"}，Euler's theorem）**　设$n$是正整数，整数$a$与$n$:term[互素]{id="math.abstract-algebra.coprime"}（coprime）。则${a^{\varphi(n)}\equiv1\pmod n}$。

读法：与$n$互素的整数，它的$\varphi(n)$次幂除以$n$，余数是 1。

:::proof
**证明**：由[乘法逆元何时存在的定理](lesson:math.abstract-algebra.modular-arithmetic#thm-inverse)，$[a]$可逆，在:term[模$n$的单位群]{id="math.abstract-algebra.unit-group"}$\Z_n^\times$里。这个:term[群]{id="math.abstract-algebra.group"}有$\varphi(n)$个元素。由[${g^{|G|}=e}$那条推论](lesson:math.abstract-algebra.cosets-lagrange#thm-order-divides)，${[a]^{\varphi(n)}=[1]}$。

由乘法的规定，对$k$归纳得${[a]^k=[a^k]}$。所以${[a^{\varphi(n)}]=[1]}$，这就是要证的:term[同余]{id="math.abstract-algebra.congruence"}（congruence）式。
:::

::anchor{id="thm-fermat"}
**推论（:term[费马小定理]{id="math.abstract-algebra.fermat-little-theorem"}，Fermat's little theorem）**　设$p$是素数，整数$a$不是$p$的倍数。则${a^{p-1}\equiv1\pmod p}$。

读法：$p$不整除的数，${p-1}$次幂除以$p$余 1。

:::proof
**证明**：素数$p$的正因数只有$1$和$p$。$a$不是$p$的倍数，所以两者互素。而${\varphi(p)=p-1}$，由欧拉定理即得。
:::

开头的$101$是素数，$2$不是它的倍数。由费马小定理，${2^{100}\equiv1\pmod{101}}$，即$101$整除${2^{100}-1}$。不必算那个 31 位的数：$[2]$的:term[阶]{id="math.abstract-algebra.element-order"}整除$\Z_{101}^\times$的元素个数 100，连乘 100 次一定回到$[1]$。

18 世纪，欧拉（Leonhard Euler）证明了费马的这条规律，后来又推广到一般的模$n$。

## 几何图像

![左边是钟面，12 个钟点上各有一个记号，按四种颜色和形状分成四组：12 点、4 点、8 点是强调色的圆点，1 点、5 点、9 点是方块，2 点、6 点、10 点是菱形，3 点、7 点、11 点是三角形。同组的三点用同色的线连成一个三角形，四个三角形一样大。下面写着 H 等于 0、4、8 三个剩余类组成的集合，又写着同一种记号的钟点是一个陪集。右边两幅，标题分别是左陪集 gH（实线圈）、右陪集 Hg（虚线圈），各把六个元素排成两行：上一行 e、r、r 的平方，下一行 s、rs、r 的平方乘 s。左一幅用实线圈出三个左陪集，每个圈住上下对齐的两个元素：e 和 s，r 和 rs，r 的平方和 r 的平方乘 s。右一幅用虚线圈出三个右陪集：e 和 s 一竖，r 和 r 的平方乘 s 一斜，r 的平方和 rs 另一斜，两个斜的圈交叉。最下面写着 r 是逆时针转 120 度，s 是沿过位置 1 的竖直轴翻折](cosets.svg)

左图把钟面看成$\Z_{12}$，12 点就是$[0]$。同一种记号的三个钟点是${H=\langle[4]\rangle}$的同一个:term[陪集]{id="math.abstract-algebra.coset"}。四个陪集一样大，互不相交，铺满了钟面。

右边两幅是例 1 的$D_3$和它的:term[子群]{id="math.abstract-algebra.subgroup"}$\{e,s\}$。实线圈出左陪集，虚线圈出右陪集，两种圈法只有$\{e,s\}$这一圈相同。

## 例题

### 例 1　氨分子的对称操作

[群的定义](lesson:math.abstract-algebra.groups)例 1 说过，氨分子$\mathrm{NH_3}$的 6 个:term[对称操作]{id="math.abstract-algebra.symmetry"}（symmetry operation）组成$D_3$。三个氢原子所在的位置，从上方起逆时针记作 1、2、3。$r$是逆时针转$120^\circ$，$s$是沿过位置 1 的竖直轴翻折。取${H=\{e,s\}}$，写出它的全部:term[左陪集]{id="math.abstract-algebra.coset"}和右陪集，并说说每个陪集里的操作有什么共同点。

**为什么想到这么做**：每个陪集只有两个元素，直接乘。$H$里的操作都不动位置 1 上的原子，共同点就从这里找。

**推导**：由[群的定义](lesson:math.abstract-algebra.groups)例 1 的关系${sr=r^2s}$，有
$$
sr^2=(sr)r=r^2(sr)=r^4s=rs.
$$

左陪集和右陪集依次是
$$
\begin{aligned}
&H=\{e,s\},\qquad rH=\{r,rs\},\qquad r^2H=\{r^2,r^2s\};\\
&H=\{e,s\},\qquad Hr=\{r,r^2s\},\qquad Hr^2=\{r^2,rs\}.
\end{aligned}
$$

$rH$里的两个操作，都把位置 1 上的原子送到位置 2。$s$先不动它，$r$再把它转过去。所以左陪集按「位置 1 上的原子去了哪里」分组，三个去处对应三个左陪集。

右陪集按「谁来到位置 1」分组：$r$和$r^2s$都把位置 3 上的原子送到位置 1。两种分法不一样：同一个$r$，在左边和$rs$同组，在右边和$r^2s$同组。

## 常见误区

- 「$d$整除:term[群]{id="math.abstract-algebra.group"}的元素个数$|G|$时，群里一定有$d$个元素的:term[子群]{id="math.abstract-algebra.subgroup"}。」不对：:term[拉格朗日定理]{id="math.abstract-algebra.lagrange-theorem"}只说子群的元素个数一定是$|G|$的因数，没说每个因数都取得到。12 个元素的:term[交错群]{id="math.abstract-algebra.alternating-group"}（alternating group）$A_4$就没有 6 个元素的子群，证明见[西罗定理](lesson:math.abstract-algebra.sylow#thm-a4-no-six)。交错群见[置换的奇偶性](lesson:math.abstract-algebra.permutation-parity)。
- 「:term[左陪集]{id="math.abstract-algebra.coset"}就是右陪集。」不对：例 1 里${rH\ne Hr}$。:term[阿贝尔群]{id="math.abstract-algebra.abelian-group"}里两者总相同，不交换的群里就不一定。
- 「:term[欧拉定理]{id="math.abstract-algebra.euler-theorem"}里的$\varphi(n)$，就是使${a^k\equiv1\pmod n}$的最小正整数$k$。」不对：最小的$k$是$[a]$在$\Z_n^\times$里的:term[阶]{id="math.abstract-algebra.element-order"}。它整除$\varphi(n)$，可以更小。例如${2^3=8\equiv1\pmod7}$，而${\varphi(7)=6}$。
- 「拉格朗日定理就是:term[拉格朗日中值定理]{id="math.calculus.mean-value-theorem"}（mean value theorem）。」不对：两条定理都以拉格朗日命名，说的却是两回事。前者讲群和子群的元素个数，后者讲函数的导数。
