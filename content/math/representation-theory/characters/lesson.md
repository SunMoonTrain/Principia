---
id: math.representation-theory.characters
title: |
  特征标
goal: |
  会计算表示的特征标，并知道特征标是类函数、等价的表示有相同的特征标。
prerequisites: [math.representation-theory.maschke-theorem, math.abstract-algebra.class-equation]
minutes: 75
summary: |
  特征标是矩阵的迹：换基不变，同一个共轭类里取同一个值。
status: written
---

## 这一节要回答的问题

桌上有两本记$D_4$的册子，都是 8 页，每页一个$2\times2$的矩阵，数字对不上。它们会不会是同一本，只是坐标轴画得不同？照定义，要找一个$P$，让 8 页同时对上。没有$P$在手，怎样先看出个大概？

化学家的手册更省。同一个分子的每种对称操作，手册不印矩阵，只印一个数。整个矩阵压成一个数，丢掉那么多，凭什么还有用？

## 讲解

### 一页只留一个数

[群表示](lesson:math.representation-theory.representations#def-equivalent-representations)那一节，乙把坐标轴画成横的和竖的，丙把轴画在两条对角线上。再请丁来画一次。他的两根轴不垂直，也不一样长，第一根指向$(1,0)$，第二根指向$(1,1)$。

$r$是逆时针转$90^\circ$。它把丁的两根轴送到$(0,1)$和$(-1,1)$。用丁的两根轴来写，

$$
(0,1)=-(1,0)+(1,1),\qquad (-1,1)=-2\,(1,0)+(1,1).
$$

所以丁在$r$这一页记的是$\begin{pmatrix}-1&-2\\1&1\end{pmatrix}$，乙记的是$\begin{pmatrix}0&-1\\1&0\end{pmatrix}$。四个数全都不同。

可是对角线上两个数加起来，乙是${0+0}$，丁是${-1+1}$，都是 0。

再看左右对调$s$。它把丁的两根轴送到$(-1,0)$和$(-1,1)$。乙、丙、丁记的依次是

$$
\begin{pmatrix}-1&0\\0&1\end{pmatrix},\qquad \begin{pmatrix}0&1\\1&0\end{pmatrix},\qquad \begin{pmatrix}-1&-2\\0&1\end{pmatrix}.
$$

对角线之和又都是 0。这不是碰巧。方阵的主对角元之和叫作迹（trace），而[相似的矩阵迹相同](lesson:math.linear-algebra.diagonalization#thm-similar-charpoly)。换轴就是换成相似的矩阵，所以迹不管轴怎样画。

8 页都这样算，三本册子留下的是同样 8 个数。不动的那一页是 2，转$180^\circ$的那一页是$-2$，另外六页都是 0。

### 特征标

::anchor{id="def-character"}
设$V$是群$G$的:term[表示]{id="math.representation-theory.representation"}（representation），$\rho(g)$是${g\in G}$配的算子。规定${\chi_V(g)=\tr\rho(g)}$，这个从$G$到复数的函数$\chi_V$叫作$V$的:term[特征标]{id="math.representation-theory.character"}（character）。$V$是:term[不可约表示]{id="math.representation-theory.irreducible-representation"}（irreducible representation）时，$\chi_V$叫作不可约特征标（irreducible character）。

读法：册子的每一页只留下对角线之和，抄成一列数。

为什么这样定义：矩阵里的数，多半是人画轴画出来的。迹不随轴变，说的是群自己的事。它也就是全体特征值（eigenvalue）之和，几重的就加几次，见[特征值之和与积](lesson:math.linear-algebra.eigenvalues#thm-trace-det)。

例子：薄的那本舞谱是$D_4$的 2 维表示。它的特征标在$e$处是 2，在$r^2$处是$-2$，在别处都是 0。

边界情况：

- 1 维表示的矩阵只有一个数，特征标就是它自己。
- 单个矩阵的迹说不清是哪个矩阵。$r$和$s$的迹都是 0，一个转、一个翻，差得远。特征标是一整列数，不是一个数。

### 由定义立刻得到的几条

::anchor{id="thm-character-basic"}
**定理**　设$V$、$W$是群$G$的:term[表示]{id="math.representation-theory.representation"}，$e$是单位元（identity element），${g,h\in G}$。则 (1) ${\chi_V(e)=\dim V}$；(2) 若${V\cong W}$，则${\chi_V=\chi_W}$；(3) ${\chi_V(hgh^{-1})=\chi_V(g)}$；(4) ${\chi_{V\oplus W}=\chi_V+\chi_W}$；(5) 若$G$是有限群（finite group），则${\chi_V(g^{-1})=\overline{\chi_V(g)}}$。

读法：不动的那一页给出维数。换轴重抄，或者换个地方做同一个动作，数都不变。两本钉在一起，数相加。有限群里撤回一步，数取共轭。

:::proof
**证明**：(1) ${\rho(e)=I}$，$I$的迹就是维数。

(2) 两个表示:term[等价]{id="math.representation-theory.equivalent-representations"}（equivalent）时，每个$g$的矩阵都相似，迹相同。

(3) ${\rho(hgh^{-1})=\rho(h)\rho(g)\rho(h)^{-1}}$，和$\rho(g)$相似。

(4) 直和的矩阵是分块对角的，两块各占一段对角线，迹就是两块的迹之和。

(5) 由[有限群里每个矩阵都能对角化的定理](lesson:math.representation-theory.maschke-theorem#thm-finite-order-diagonalizable)，取一组基，使$\rho(g)$是对角矩阵。对角元$\lambda_1,\dots,\lambda_d$都是:term[单位根]{id="math.complex-analysis.root-of-unity"}（root of unity），模都是 1。

所以${\lambda_j^{-1}=\overline{\lambda_j}}$。$\rho(g)^{-1}$的对角元就是这些共轭，加起来是$\overline{\chi_V(g)}$。
:::

第 (2) 条回答了开头一半的问题。两本册子只要有一页的迹对不上，就不必去找$P$了，它们不等价。

第 (5) 条的「有限」不能去掉。整数加法群$\Z$有一个 1 维表示，给$n$配$2^n$。它的:term[特征标]{id="math.representation-theory.character"}（character）在 1 处是 2，在$-1$处是$\frac12$，不是 2 的共轭。

第 (4) 条拿四旋翼来试。[四个桨的 4 维表示](lesson:math.representation-theory.irreducible-representations)拆成上升、倾斜、转向三份，维数是 1、2、1。挑五个元素来看，三份的特征标是

$$
\begin{array}{lrrrrr}
&e&r^2&r&s&rs\\
\text{上升}&1&1&1&1&1\\
\text{倾斜}&2&-2&0&0&0\\
\text{转向}&1&1&-1&-1&1
\end{array}
$$

竖着加起来，是$4,0,0,0,2$。

再去看厚的那本 4 行 4 列的舞谱。$rs$只对调 1、3 号角，2、4 号角没有动，对角线上有两个 1，迹是 2。$r$、$r^2$、$s$把四个角全挪了，对角线上全是 0。正好对上，这回一个子空间也没有去找。

### 表头为什么按类列

上面只列了 5 个元素，$D_4$却有 8 个。另外三个是$r^3$、$r^2s$、$r^3s$，不必算。它们的:term[特征标]{id="math.representation-theory.character"}（character）依次和$r$、$s$、$rs$的一样。

这是第 (3) 条说的。$g$和$hgh^{-1}$在同一个共轭类（conjugacy class）里，特征标取同一个值。$D_4$有 5 个共轭类，抄 5 个数就够。

[共轭类与类方程](lesson:math.abstract-algebra.class-equation)开头问过氨分子的手册。转$120^\circ$和转$240^\circ$为什么算一项，三个镜面为什么也算一项？答案就在这里：同一类的操作，不管用哪个:term[表示]{id="math.representation-theory.representation"}（representation），迹都相同。印一遍就够了。

::anchor{id="def-class-function"}
设$G$是有限群。从$G$到复数的函数$f$，如果对任意${g,h\in G}$都有${f(hgh^{-1})=f(g)}$，就叫作$G$上的:term[类函数]{id="math.representation-theory.class-function"}（class function）。

读法：在每个共轭类上只取一个值的函数。特征标都是类函数。

为什么要起名：类函数相加、乘以复数，得到的还是类函数。所以全体类函数组成一个向量空间。在一类上取 1、在别处取 0 的函数，每类一个，正好是一组基。所以这个空间的维数就是共轭类的个数。

边界情况：

- 群能交换时，每个元素自成一类，每个函数都是类函数。
- 类函数不一定是特征标。在$e$处取$\frac12$的类函数就不是，因为维数不会是$\frac12$。

$D_4$的类函数空间是 5 维的，上升、倾斜、转向给出了其中三个。还有没有别的不可约特征标？最多能有几个？这要等到后面几节。

### 数一数有几个没动

四个角的那本舞谱，迹是数出来的，没有做加法。这个办法对每个:term[置换表示]{id="math.representation-theory.permutation-representation"}（permutation representation）都行。

::anchor{id="thm-permutation-character"}
**定理**　设群$G$作用在非空有限集$X$上，$\chi$是这个作用的置换表示的特征标。则$\chi(g)$等于满足${g\cdot x=x}$的${x\in X}$的个数。所以${n\ge2}$时，$S_n$的:term[标准表示]{id="math.representation-theory.standard-representation"}（standard representation）的特征标，在置换$\sigma$处等于$\sigma$不动的号码个数减 1。

读法：把东西挪一挪，数一数有几个还在原处。

:::proof
**证明**：$\rho(g)$的矩阵，第$x$列只在第$g\cdot x$行有一个 1。它落在对角线上，当且仅当${g\cdot x=x}$。所以迹就是不动的个数。

$S_n$调换$\C^n$的坐标，得到的是${\mathbf1\oplus V_{\mathrm{std}}}$，前一份是:term[平凡表示]{id="math.representation-theory.trivial-representation"}（trivial representation）。它的特征标处处是 1，直和的特征标又是相加，所以减去 1 就是$V_{\mathrm{std}}$的。
:::

边界情况：特征标不会记下是哪几个没动，只记有几个。$S_4$里，对调 1、2 的和对调 3、4 的，不动的号码完全不同，特征标都是 2。

标准表示的特征标可以是负数。$S_3$里三个号码轮换一圈，没有一个不动，$V_{\mathrm{std}}$的特征标是$-1$。

### 最大能有多大

薄的那本，$e$处是 2，$r^2$处是$-2$，都到了头。$r^2$的矩阵是$-I$。迹一到头，矩阵是不是就只能是这种样子？

::anchor{id="thm-character-bound"}
**定理**　设$G$是有限群，$V$是$G$的$d$维:term[表示]{id="math.representation-theory.representation"}，${g\in G}$。则${\lvert\chi_V(g)\rvert\le d}$。等号成立，当且仅当$\rho(g)$是某个数乘以$I$。并且${\chi_V(g)=d}$，当且仅当${\rho(g)=I}$。

读法：迹的模不超过维数。到了头，$g$就只是把整个空间一齐乘上一个数。恰好等于维数，$g$就什么也没动。

:::proof
**证明**：取一组基，使$\rho(g)$是对角矩阵，对角元$\lambda_1,\dots,\lambda_d$的模都是 1。$d$个模为 1 的数加起来，模不超过$d$。

设等号成立，也就是${\lambda_1+\dots+\lambda_d=du}$，${\lvert u\rvert=1}$。两边乘以$\bar u$，取实部，得

$$
\Re(\lambda_1\bar u)+\dots+\Re(\lambda_d\bar u)=d .
$$

每个$\lambda_j\bar u$的模是 1，实部至多是 1。$d$项加起来等于$d$，只能每项都是 1。所以${\lambda_j\bar u=1}$，${\lambda_j=u}$。对角元全是$u$，矩阵就是$uI$，换回原来的基还是$uI$。

反过来，设${\rho(g)=uI}$。$u$是特征值，模是 1，迹$du$的模就是$d$。迹恰好等于$d$，就是${u=1}$。
:::

[马施克定理](lesson:math.representation-theory.maschke-theorem)第 1 题，由迹补出缺掉的一页，用的就是最后这一句。

边界情况：无限群不能这样推。$\begin{pmatrix}1&1\\0&1\end{pmatrix}$的迹是 2，等于维数，它却不是$I$。

最后一句有个用处：哪些元素被记成了$I$，只看一列数就读得出来。

::anchor{id="def-character-kernel"}
设$G$是有限群，$V$是$G$的表示。满足${\chi_V(g)=\chi_V(e)}$的元素$g$全体，叫作特征标$\chi_V$的核（kernel of a character），记作$\ker\chi_V$。它就是同态$\rho$的核，所以是$G$的正规子群（normal subgroup）。

读法：和不动的那一页印着同一个数的，全在核里。只有$e$印着这个数，表示就是忠实的（faithful）。

例子：$D_4$作用在正方形的两条对角线上。$r$、$s$把两条对调，特征标是 0。$r^2$、$rs$一条也没有挪走，特征标是 2，和$e$处一样。

$rs$的共轭$r^3s$处也是 2。所以核是$\{e,r^2,rs,r^3s\}$。不看图，光由这一列数就读出了一个正规子群。

边界情况：要和$e$处的数完全相等才算。薄的那本在$r^2$处是$-2$，模到了头，$r^2$却不在核里。

### 转多少度，迹来说

::anchor{id="thm-rotation-character"}
**定理**　三维空间里绕过原点的任意一根轴转$\theta$，在空间的任何一组基下写成$3\times3$的矩阵，迹都是${1+2\cos\theta}$。

读法：迹只说转了多少，不说绕哪根轴，也不说往哪边转。

:::proof
**证明**：迹不随基变，所以挑一组最方便的。沿轴取一个单位向量，再在和轴垂直的平面里取两个互相垂直的单位向量。沿轴的不动，平面里转$\theta$，矩阵是

$$
\begin{pmatrix}1&0&0\\0&\cos\theta&-\sin\theta\\0&\sin\theta&\cos\theta\end{pmatrix}.
$$

迹是${1+2\cos\theta}$。平面里往另一边量角，只是$\sin\theta$变号，迹不变。
:::

转$90^\circ$、$120^\circ$、$180^\circ$，迹依次是 1、0、负 1。反过来，由迹能算出$0^\circ$到$180^\circ$之间的转角。

边界情况：不转时${\theta=0}$，迹是 3，正是维数。迹等于 0 的是转$120^\circ$，矩阵一点也不是零。

### 对偶表示

一样东西的数量从克改记成千克，数字要除以 1000。单价从每克改成每千克，数字就要乘以 1000。两边反着变，总价才不变。

数量不止一种时，写成向量$\vb x$，单价写成$\vb a$，总价是$\vb a\T\vb x$。$g$把$\vb x$变成$\rho(g)\vb x$，单价要怎样变，总价才不变？把$\vb a$变成$(\rho(g)^{-1})\T\vb a$就行：

$$
\bigl((\rho(g)^{-1})\T\vb a\bigr)\T\rho(g)\vb x=\vb a\T\rho(g)^{-1}\rho(g)\vb x=\vb a\T\vb x .
$$

::anchor{id="def-dual-representation"}
设$\rho$是群$G$的$d$维:term[表示]{id="math.representation-theory.representation"}，取定基写成矩阵。规定${\rho^*(g)=(\rho(g)^{-1})\T}$，得到$G$的又一个$d$维表示，叫作$\rho$的:term[对偶表示]{id="math.representation-theory.dual-representation"}（dual representation）。$\rho$的空间记作$V$时，它记作$V^*$。

它确实是表示。转置和取逆各把乘积的次序反一次，反两次就回来了：

$$
\rho^*(gh)=\bigl(\rho(h)^{-1}\rho(g)^{-1}\bigr)\T=(\rho(g)^{-1})\T(\rho(h)^{-1})\T=\rho^*(g)\rho^*(h).
$$

少做一样，次序就是反的，一般的群里乘法对不上。[群表示](lesson:math.representation-theory.representations)第 4 题里，凯莱把取逆和转置看成两种操作，这里是两样都做。

原来的册子换轴，用的是$P$，对偶的册子就跟着换，用的是$(P^{-1})\T$。所以说「$V$的对偶」，不必管轴怎样画。

::anchor{id="thm-dual-character"}
**定理**　设$G$是有限群，$V$是$G$的表示。则${\chi_{V^*}(g)=\overline{\chi_V(g)}}$。

读法：对偶的册子，印的是原来那列数的共轭。

:::proof
**证明**：转置不改变对角线，所以$\rho^*(g)$的迹就是$\rho(g^{-1})$的迹。由[有限群里撤回一步取共轭](lesson:math.representation-theory.characters#thm-character-basic)，它是$\overline{\chi_V(g)}$。
:::

例子：记${\omega=\cos120^\circ+i\sin120^\circ}$。群$\Z_3$里，给$[k]$配$\omega^k$，是一个 1 维表示。配$\omega^{2k}$又是一个。

在$[1]$处，一个是$\omega$，一个是${\omega^2=\bar\omega}$。它们互为对偶，:term[特征标]{id="math.representation-theory.character"}（character）不同，所以不:term[等价]{id="math.representation-theory.equivalent-representations"}（equivalent）。

边界情况：矩阵全是实的正交矩阵时，取逆再转置就是它自己，对偶和原来的是同一本。薄的那本舞谱就是这样。

### 只剩一列数，够不够

两个:term[表示]{id="math.representation-theory.representation"}（representation）:term[等价]{id="math.representation-theory.equivalent-representations"}（equivalent），:term[特征标]{id="math.representation-theory.character"}（character）就相同。反过来呢？两列数一样，册子就一定是同一本吗？

先看$\Z$的两个 2 维表示。一个是存钱罐，$n$配$\begin{pmatrix}1&n\\0&1\end{pmatrix}$。另一个每页都是$I$。两本每一页的迹都是 2，可是一本什么也没动，一本在动，不等价。

存钱罐的毛病，是[拆不出不变的另一半](lesson:math.representation-theory.irreducible-representations#thm-shear-not-completely-reducible)。迹只看对角线，看不见右上角那个$n$。

有限群没有这种毛病，[总能拆成不可约表示的直和](lesson:math.representation-theory.maschke-theorem#thm-maschke)。这时有一条定理：有限群的两个表示，特征标相同就等价。这里不证，证明在[特征标的正交关系](lesson:math.representation-theory.orthogonality-relations)那一节。

所以化学家的手册敢只印一个数。丢掉的东西，不在这一页上，在别的页上：$g$的矩阵看不全，还有$g^2,g^3,\dots$的迹可以参照。怎样参照，见第 5 题。

那么，是不是什么都没有丢？1992 年的两面鼓，就从一道很窄的缝里钻了出来，见第 7 题。

## 几何图像

![一张表，五列三行，最下面另有一行数。五列的标题依次是 e、r 平方、r、s、rs。三行依次是乙、丙、丁的册子，每格一个两行两列的矩阵，主对角线上的两个数用强调色。乙这一行是：1、0、0、1；负 1、0、0、负 1；0、负 1、1、0；负 1、0、0、1；0、负 1、负 1、0。丙这一行的前三个矩阵和乙相同，s 是 0、1、1、0，rs 是负 1、0、0、1。丁这一行前两个和乙相同，r 是负 1、负 2、1、1，s 是负 1、负 2、0、1，rs 是 1、0、负 1、负 1。最下面一行写着迹，依次是 2、负 2、0、0、0](three-books.svg)

三本册子记的是同一支舞，只是坐标轴画得不同。竖着看一列，三个矩阵多半不同，对角线之和却一样。最下面一行就是:term[特征标]{id="math.representation-theory.character"}（character），每个共轭类抄一个数。

下面是两面鼓。[态密度](lesson:physics.thermal-physics.density-of-states)那一节第 7 题提过一个问题：能听出鼓的形状吗？问了二十多年，1992 年，戈登（Carolyn Gordon）、韦布（David Webb）和沃尔珀特（Scott Wolpert）作了回答。

![左右两个八边形，都由七块一样的等腰直角三角形拼成。左边是甲鼓，七块标着 1 到 7。右边是乙鼓，七块标着 123、145、167、246、257、347、356。鼓的边用粗线画。鼓里面的接缝有三种：沿斜边接的用细实线，记作 a；沿两条直角边接的，一条用虚线，记作 b，一条用点线，记作 c。甲鼓里，4 和 5、6 和 7 沿 a 相接，2 和 4、3 和 5 沿 b 相接，1 和 4、3 和 6 沿 c 相接。乙鼓里，246 和 257、347 和 356 沿 a 相接，123 和 145、257 和 347 沿 b 相接，123 和 246、167 和 347 沿 c 相接](two-drums.svg)

两面鼓的形状不同，转过来、翻过去都叠不上。可是它们能发出的音，一个一个全都相同。这是他们造的那一对的简单样子，背后是同一个群在两组东西上的作用，道理留给第 7 题。

## 例题

### 例 1　骰子的四列数

骰子有 24 种转法能转回原来的位置（不看点数）。[共轭类与类方程](lesson:math.abstract-algebra.class-equation)第 8 题把它们分成 5 类，两个方向都算在内：

- 不转。
- 绕面心轴转$90^\circ$。
- 绕面心轴转$180^\circ$。
- 绕体对角线转$120^\circ$。
- 绕对棱中点的轴转$180^\circ$。

这个群作用在 8 个顶点上，在 12 条棱上，在 4 条体对角线上，还作用在整个三维空间里。写出这四个:term[表示]{id="math.representation-theory.representation"}（representation）的:term[特征标]{id="math.representation-theory.character"}（character）。哪些是忠实的？

**为什么想到这么做**：前三个是:term[置换表示]{id="math.representation-theory.permutation-representation"}（permutation representation），数不动的就行。第四个用转角算。忠不忠实，看有没有别的数和第一个数一样大。

**推导**：先看顶点。只有绕体对角线转时，轴过两个顶点，它们不动。别的轴都不过顶点。

再看棱。棱不动，它的中点就不动，中点在轴上。只有绕对棱中点的轴，转$180^\circ$时两条棱各自翻个头，还在原处。

再看体对角线。绕其中一条转$120^\circ$，它自己不动，另外三条轮换。绕面心轴转$90^\circ$，四条排成一圈轮换。转$180^\circ$，两两对调。

绕对棱中点的轴转$180^\circ$稍难看出来。取轴的方向$(1,1,0)$，它把$(x,y,z)$送到$(y,x,-z)$。四条体对角线，每条取一个方向，看它去了哪里：

$$
\begin{aligned}
&(1,1,1)\to(1,1,-1), &&(1,1,-1)\to(1,1,1),\\
&(1,-1,1)\to(-1,1,-1), &&(-1,1,1)\to(1,-1,-1).
\end{aligned}
$$

后两条各自掉了个头，还是原来的线，所以有两条不动。

三维空间用${1+2\cos\theta}$。全部写在一起：

| | 不转 | 面心轴$90^\circ$ | 面心轴$180^\circ$ | 体对角线$120^\circ$ | 棱中点轴$180^\circ$ |
| --- | --- | --- | --- | --- | --- |
| 这一类有几个 | 1 | 6 | 3 | 8 | 6 |
| 8 个顶点 | 8 | 0 | 0 | 2 | 0 |
| 12 条棱 | 12 | 0 | 0 | 0 | 2 |
| 4 条体对角线 | 4 | 0 | 0 | 1 | 2 |
| 三维空间 | 3 | 1 | $-1$ | 0 | $-1$ |

四行里，第一个数都没有在后面再出现。核只有「不转」，四个表示都忠实。

**白话**：四条体对角线看上去最粗，掉个头也算没动。可是只看它们怎样换位，就已经认得出是 24 种转法里的哪一种。

最后一行有两个$-1$。绕面心轴和绕棱中点轴转$180^\circ$是两类，在三维空间里迹却相同。同一类的数一定相同，不同类的数不一定不同。

### 例 2　六块太阳能板认方向

设想一颗正方体的小卫星，六个面各贴一块太阳能板。它只读得到六块板的电流，写成一个有六个坐标的向量。卫星翻个身，六个数就跟着换位子。这是 24 种转法的 6 维:term[表示]{id="math.representation-theory.representation"}（representation）。

太阳在哪边？取理想的模型：照不到的面，电流是 0，也没有别的光。照得到的面，电流和太阳方向在外法线上的分量成正比。

**为什么想到这么做**：左右两块板，太阳在哪边，哪边就亮。所以看相对两面的差。那么六个数就该拆成「差」和「和」两份，用:term[特征标]{id="math.representation-theory.character"}可以核对。

**推导**：取三根坐标轴穿过面心。右面的电流减去左面的，得到$d_x$，另外两对照样得到$d_y$、$d_z$。

设太阳方向的单位向量是$(n_x,n_y,n_z)$。太阳在右边时，右面读到$kn_x$，左面读到 0。太阳在左边时，左面读到$-kn_x$，右面读到 0。

两种情形都有${d_x=kn_x}$，$k$是正的常数。所以$(d_x,d_y,d_z)$正指着太阳。

卫星转一下，$(d_x,d_y,d_z)$就和空间里的箭头一样转。这一份是三维空间的那个表示。

相对两面的和$(s_x,s_y,s_z)$，不管哪面在前，只跟着三对面换位子。这一份是三对面上的:term[置换表示]{id="math.representation-theory.permutation-representation"}（permutation representation）。

现在核对，各列的次序照例 1。先数六个面。只有面心轴过两个面，绕它转时这两个面不动。

再数三对面。绕面心轴转$90^\circ$，一对不动。转$180^\circ$，三对都不动。绕棱中点轴转$180^\circ$，像$(x,y,z)$变成$(y,x,-z)$，一对不动。

$$
\begin{array}{lrrrrr}
\text{六个面}&6&2&2&0&0\\
\text{差}&3&1&-1&0&-1\\
\text{和}&3&1&3&0&1
\end{array}
$$

后两行加起来就是第一行。

「和」还能再拆。三个数全相同的是一份:term[平凡表示]{id="math.representation-theory.trivial-representation"}（trivial representation），剩下的是坐标之和为 0 的 2 维。它的特征标由相减得到，是$2,0,2,-1,0$。于是${6=3+1+2}$。

**白话**：六个读数里，三个说太阳在哪边，一个说六块板总共读到多少。余下两个说三对板各分到多少。在理想的模型里，「和」由「差」定下来，都是同一个数的绝对值。所以多出来的三个数，可以拿来检查板子坏了没有。

2 维这一份，在「面心轴$180^\circ$」处的数是 2，等于维数。所以卫星绕面心轴翻半圈，这一份的数一点不变。

## 常见误区

- 「:term[特征标]{id="math.representation-theory.character"}（character）保持乘法，${\chi(gh)=\chi(g)\chi(h)}$。」一般不对。薄的那本舞谱里${\chi(r)=0}$，可是${\chi(r^2)=-2}$。矩阵相乘，迹不是相乘。
- 「${\chi(g)=0}$，说明$g$把东西都变没了。」不对。$\rho(g)$总是可逆的。迹是 0，只说明特征值加起来抵消了，像转$90^\circ$时的$i$和$-i$。
- 「有限群的两个:term[表示]{id="math.representation-theory.representation"}（representation），特征标用到的是同样几个数，就:term[等价]{id="math.representation-theory.equivalent-representations"}（equivalent）。」要一个元素一个元素地对。讲对偶时$\Z_3$的那两个 1 维表示，用到的数一样，在$[1]$处却不同。
