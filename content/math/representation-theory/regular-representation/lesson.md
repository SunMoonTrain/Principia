---
id: math.representation-theory.regular-representation
title: |
  正则表示
goal: |
  会分解正则表示，推出不可约表示维数的平方和等于群的阶、个数等于共轭类的个数。
prerequisites: [math.representation-theory.orthogonality-relations]
minutes: 94
summary: |
  有限群的正则表示里，每种不可约表示各有维数那么多份。
status: reviewed
---

## 这一节要回答的问题

1886 年前后，戴德金（Richard Dedekind）摆弄一种行列式。$S_3$有六个元素，他给每个元素配一个字母，照乘法表摆成六行六列。照定义展开，有 720 项。合并以后，还剩 146 项。

他却把它分解开了：两个一次式，再乘上一个二次式的平方。

为什么偏偏是平方？1896 年，他写信把这类问题交给了弗罗贝尼乌斯（Ferdinand Georg Frobenius）。不交换的群的:term[特征标]{id="math.representation-theory.character"}（character），就是弗罗贝尼乌斯为了回答他而造出来的。

## 讲解

### 三个字母的方阵

先看一个小的。加法群$\Z_3$有三个元素，依次配上字母$a,b,c$。第$g$行第$h$列，填$g-h$的那个字母：

$$
\begin{pmatrix}a&c&b\\b&a&c\\c&b&a\end{pmatrix}.
$$

它的行列式是${a^3+b^3+c^3-3abc}$。记${\omega=e^{2\pi i/3}}$，这个三次式也分解得开：

$$
(a+b+c)(a+\omega b+\omega^2c)(a+\omega^2b+\omega c).
$$

乘开来核对不难。可是三个因子从哪里来？

把方阵按字母拆成三张。$a$的那张是$I$，$b$的那张是

$$
P=\begin{pmatrix}0&0&1\\1&0&0\\0&1&0\end{pmatrix},
$$

$c$的那张是$P^2$。$P$把第 0 个基向量送到第 1 个，第 1 个送到第 2 个，第 2 个送回第 0 个。它就是「加$[1]$」。所以整个方阵是${aI+bP+cP^2}$，三个元素各按自己的字母出力。

$P$有三个特征向量（eigenvector）：

$$
(1,1,1),\qquad(1,\omega^2,\omega),\qquad(1,\omega,\omega^2).
$$

特征值（eigenvalue）依次是$1,\omega,\omega^2$。拿第二个来看，方阵作用在它上面，等于把它乘以${a+\omega b+\omega^2c}$。

三个特征向量当基，方阵就成了对角的，行列式是三个对角元相乘。三个因子，正是$\Z_3$的三个 1 维:term[表示]{id="math.representation-theory.representation"}（representation），各配上字母加起来。

所以这个方阵记的是：群在挪动它自己。戴德金的六行六列也是这样。先看清一般的群怎样挪动自己。

### 群挪动它自己

拿一张正方形的纸。左右对折，再上下对折，再沿过纸中心的斜线对折，折成八层的三角形。避开折痕，剪一个小洞。展开来有几个洞？

有八个。正方形有 8 个对称，任取其中一个，花样都和原来重合。盯住一个洞，8 个对称把它送到八个不同的地方，每个洞恰好到一次。

于是洞可以拿群的元素来起名。盯住的那个叫$e$，由$g$送到的那个就叫$g$。

$h$号洞是$e$号洞经过$h$得来的。再做一次$g$，就到了$gh$号洞。所以洞怎样换位子，照着群的乘法表就查得出来。

八个洞上各放一个数。这 8 个数跟着纸一起转、一起翻，$D_4$就作用在 8 维空间上。

::anchor{id="def-regular-representation"}
设$G$是有限群（finite group）。取一个复向量空间，它的一组基$\{\vb e_h\}$用$G$的元素编号，规定${g\,\vb e_h=\vb e_{gh}}$。这样得到的$\lvert G\rvert$维:term[表示]{id="math.representation-theory.representation"}叫作$G$的:term[正则表示]{id="math.representation-theory.regular-representation"}（regular representation），记作$V_{\mathrm{reg}}$。

读法：群的每个元素当一个基向量，群从左边乘，把它们换来换去。

它就是[左乘作用](lesson:math.abstract-algebra.group-actions#def-left-multiplication-action)的:term[置换表示]{id="math.representation-theory.permutation-representation"}（permutation representation），所以乘法配得上。

为什么这样定义：从前的例子都要先有一样东西给群去挪，比如四个桨、六个面。这里什么也不用找，每个有限群自己就带着它。

别的作用里，也常能认出它。设$G$作用在有限集$X$上。盯住一个点$x_0$，要是每个点都恰好由一个元素从它送到，就把$g\cdot x_0$改名叫$g$。这样作用就成了左乘，置换表示就是正则表示。

剪纸的八个洞是这样。正方形的四个角却不是，每个角都有两种办法送到。

边界情况：

- 只有单位元（identity element）的群，正则表示是 1 维的，就是:term[平凡表示]{id="math.representation-theory.trivial-representation"}（trivial representation）。
- 无限群也能左乘自己，可是基向量有无穷多个，不合我们对表示的约定。这一节的群都是有限的。

### 每一种都在里面

八个洞上的八个数，能拆成哪几份？有了:term[特征标]{id="math.representation-theory.character"}（character），先数有几个没动。

::anchor{id="thm-regular-character"}
**定理**　设$G$是有限群，$\chi_{\mathrm{reg}}$是:term[正则表示]{id="math.representation-theory.regular-representation"}（regular representation）的特征标。则${\chi_{\mathrm{reg}}(e)=\lvert G\rvert}$；${g\ne e}$时，${\chi_{\mathrm{reg}}(g)=0}$。

读法：除了什么也不做，别的动作一个也不放过，全都挪了位子。

:::proof
**证明**：[置换表示的迹，是没有动的个数](lesson:math.representation-theory.characters#thm-permutation-character)。${gh=h}$两边右乘$h^{-1}$，得${g=e}$。所以${g\ne e}$时，一个也没有留在原处。
:::

这列数简单得不能再简单。拿它和任何一个不可约特征标做内积，只剩一项。

::anchor{id="thm-regular-decomposition"}
**定理**　设$G$是有限群，$V_1,\dots,V_r$是它两两不:term[等价]{id="math.representation-theory.equivalent-representations"}（equivalent）的:term[不可约表示]{id="math.representation-theory.irreducible-representation"}（irreducible representation），每一种都列到了，维数依次是$d_1,\dots,d_r$。则$V_i$在正则表示里的:term[重数]{id="math.representation-theory.multiplicity"}（multiplicity）正好是$d_i$。

读法：每一种不可约表示都躲在里面，一种也不缺。1 维的有一份，2 维的有两份，3 维的有三份。

:::proof
**证明**：由[种数不超过共轭类数](lesson:math.representation-theory.orthogonality-relations#thm-irreducible-count-bound)，不可约表示只有有限种，列得完。设$V_i$的特征标是$\chi_i$。由[重数就是内积](lesson:math.representation-theory.orthogonality-relations#thm-multiplicity)，重数是

$$
\langle\chi_i,\chi_{\mathrm{reg}}\rangle=\frac1{\lvert G\rvert}\sum_{g\in G}\overline{\chi_i(g)}\,\chi_{\mathrm{reg}}(g)=\frac1{\lvert G\rvert}\,\overline{\chi_i(e)}\,\lvert G\rvert=d_i .
$$
:::

内积算出了$d_i$，为什么偏偏是它？设$T$是正则表示到$V_i$的:term[交缠算子]{id="math.representation-theory.intertwiner"}（intertwining operator）。$\vb e_g$就是$g\,\vb e_e$，所以${T\vb e_g=g\,(T\vb e_e)}$。单位元的那个基向量送到哪里，整个$T$就定了。

反过来，在$V_i$里任挑一个向量$\vb v$，规定${T\vb e_g=g\vb v}$，得到的就是交缠算子。$\vb v$可以在$d_i$维里随便挑，所以这些算子组成$d_i$维的空间。

由[舒尔引理](lesson:math.representation-theory.schur-lemma#thm-hom-dimension)，正则表示拆到底以后，和$V_i$等价的每一份各出 1 维，别的份只送得出零。算子有$d_i$维，份数就是$d_i$。

拿$S_3$来试。见过三种：

- :term[平凡表示]{id="math.representation-theory.trivial-representation"}（trivial representation）。
- 对调配$-1$、别的配 1 的那种，叫符号。
- 2 维的$V_{\mathrm{std}}$。

它们在正则表示里依次占${1,\ 1,\ 2\times2}$维，加起来正好是 6。

6 维已经用完，没有地方留给别的了。所以$S_3$的不可约表示只有这三种。有没有漏掉的，加一加维数就知道。

再看$D_4$，也就是八个洞上的八个数。四旋翼那里见过三种：上升、转向各占 1 维，倾斜是 2 维的，占 4 维。8 维还剩 2 维。

没有见过的，要是有 2 维以上的，至少又要占 4 维，放不下。所以还剩两种 1 维的。

一种是旋转配 1、翻折配$-1$，它只问翻没翻面。另一种是它和「转向」逐个元素相乘，乘出来还保持乘法。

合起来是五种。$D_4$有 5 个共轭类，[正交关系那一节](lesson:math.representation-theory.orthogonality-relations)问过至多五种凑不凑得满，这回凑满了。是碰巧，还是总这样？先把刚才的加法写下来。

### 维数的平方加起来

::anchor{id="thm-sum-of-squares"}
**定理**　设有限群$G$的两两不:term[等价]{id="math.representation-theory.equivalent-representations"}（equivalent）的:term[不可约表示]{id="math.representation-theory.irreducible-representation"}（irreducible representation）共有$r$种，维数依次是$d_1,\dots,d_r$。则${d_1^2+\dots+d_r^2=\lvert G\rvert}$。

读法：零件越大，占的地方按平方涨。全部种类合起来，正好把群占满。

:::proof
**证明**：:term[正则表示]{id="math.representation-theory.regular-representation"}（regular representation）是$\lvert G\rvert$维的。第$i$种在里面有$d_i$份，每份$d_i$维。所以这一种一共占$d_i^2$维。
:::

这条等式管得很紧。立方体的 24 个旋转，[十二根杆的那道例题](lesson:math.representation-theory.orthogonality-relations)找出了四种，维数是 1、2、3、3。平方加起来是 23，差 1。

所以只漏了一种，它是 1 维的。没有见到它的一个矩阵，已经知道它有多大。

[舒尔引理](lesson:math.representation-theory.schur-lemma#thm-abelian-one-dimensional)那一节还留着一问。有限交换群（abelian group）是不是有几个元素，就有几种不可约表示？

::anchor{id="thm-abelian-count"}
**定理**　有限群$G$是交换群，当且仅当它的不可约表示都是 1 维的。这时两两不等价的不可约表示恰有$\lvert G\rvert$种。

读法：群里的动作能换先后，就只有 1 维的零件。反过来，只要有两个动作换不了先后，就少不了更大的零件。

:::proof
**证明**：设$G$交换。由[交换群的不可约表示都是一维的](lesson:math.representation-theory.schur-lemma#thm-abelian-one-dimensional)，每个$d_i$都是 1。平方和是$\lvert G\rvert$，所以恰有$\lvert G\rvert$种。

反过来，设不可约表示都是 1 维的。由[马施克定理](lesson:math.representation-theory.maschke-theorem#thm-maschke)，正则表示是一些不变的直线的直和。每条直线上取一个向量，合起来当基，每个$\rho(g)$都是对角矩阵。对角矩阵能换先后，所以$\rho(gh)$和$\rho(hg)$相同。

用它们作用在$\vb e_e$上，得${\vb e_{gh}=\vb e_{hg}}$，所以${gh=hg}$。
:::

边界情况：「都是」去不掉。$S_3$也有两种 1 维的，它不交换。

$\Z_6$和$S_3$同样是 6 个元素。一个有六种不可约表示，都是 1 维的。另一个有一种 2 维的，就只剩三种了。

### 一整类一起加

回到「总凑得满吗」。不可约:term[特征标]{id="math.representation-theory.character"}（character）互相垂直，都在:term[类函数]{id="math.representation-theory.class-function"}（class function）的空间里。要说明它们凑得满，就要说明：没有哪个不为零的类函数，和它们全都垂直。

假如有一个类函数$f$，和它们全都垂直。那么不管$\chi$是哪一个，${\sum_g\overline{f(g)}\chi(g)}$都是 0。这个和是一个矩阵的迹：每个$\rho(g)$乘上一个数$\overline{f(g)}$，再加起来。光知道迹是 0，还说不出矩阵是什么。

那就去看这个矩阵自己。乘的数在同一类里相同，所以可以一类一类地加。

先试最简单的，一整类各出一份。立方体绕三根面心轴转$90^\circ$，两个方向都算，一共 6 个。让它们都去转$x$轴上的箭头$(1,0,0)$。

绕$x$轴的两个没有挪动它。另外四个依次把它送到$\pm y$、$\pm z$方向，互相抵消。加起来是$(2,0,0)$。

$y$轴、$z$轴上的箭头也一样。所以六个矩阵加起来是$2I$。六个转动各转各的，加在一起，却只是把空间整个放大一倍。

::anchor{id="thm-class-sum"}
**定理**　设$G$是有限群，$V$是它的$d$维:term[不可约表示]{id="math.representation-theory.irreducible-representation"}（irreducible representation），特征标是$\chi$，$f$是$G$上的类函数。则${\sum_{g\in G}f(g)\rho(g)=\lambda I}$，其中${\lambda=\frac1d\sum_{g\in G}f(g)\chi(g)}$。特别地，把一个共轭类$C$里的元素全加起来，${\sum_{g\in C}\rho(g)=\frac{\lvert C\rvert\,\chi(C)}dI}$。

读法：不可约的册子里，一整类的页加在一起，只剩下一个数。这个数由迹定。

:::proof
**证明**：记${T=\sum_gf(g)\rho(g)}$。任取${h\in G}$，

$$
\rho(h)T\rho(h)^{-1}=\sum_{g\in G}f(g)\rho(hgh^{-1})=\sum_{k\in G}f(h^{-1}kh)\rho(k)=T .
$$

中间一步记${k=hgh^{-1}}$。$g$跑遍全群时，$k$也恰好跑遍一次。最后一步用了$f$是类函数。

所以$T$和每个$\rho(h)$都交换。由[到自己去的只是乘一个数](lesson:math.representation-theory.schur-lemma#thm-schur-scalar)，${T=\lambda I}$。两边取迹，${\lambda d=\sum_gf(g)\chi(g)}$。

取$f$在$C$上是 1、在别处是 0，就是后一句。
:::

核对刚才的例子。这一类有 6 个，迹都是 1，维数是 3，${\frac{6\times1}3=2}$，对上了。

边界情况：「不可约」去不掉。六个面上的六个数，绕面心轴转$90^\circ$的六个动作加起来，就不是一个数的倍数。拿顶面那个数来看，有两次留在原处，另外四次去了四个侧面，没有抵消。

「一整类」也去不掉。只转其中一个，箭头当然不会都放大同样的倍数。

### 到底有几种

::anchor{id="thm-number-of-irreducibles"}
**定理**　有限群$G$的两两不:term[等价]{id="math.representation-theory.equivalent-representations"}（equivalent）的:term[不可约表示]{id="math.representation-theory.irreducible-representation"}（irreducible representation），种数等于$G$的共轭类（conjugacy class）的个数。不可约:term[特征标]{id="math.representation-theory.character"}（character）是:term[类函数]{id="math.representation-theory.class-function"}（class function）空间的一组正交规范基（orthonormal basis）。

读法：动作分成几类，零件就有几种，一种不多，一种不少。

:::proof
**证明**：设类函数$f$和每个不可约特征标$\chi_i$都垂直，也就是${\sum_g\overline{f(g)}\chi_i(g)=0}$。要证${f=0}$。

$\overline f$也是类函数。对:term[表示]{id="math.representation-theory.representation"}（representation）$V$，记${T_V=\sum_g\overline{f(g)}\rho(g)}$。由[一整类只剩一个数](lesson:math.representation-theory.regular-representation#thm-class-sum)，在每个$V_i$上，$T_{V_i}$是一个数的倍数。这个数是$\frac1{d_i}\sum_g\overline{f(g)}\chi_i(g)$，等于 0。

由[马施克定理](lesson:math.representation-theory.maschke-theorem#thm-maschke)，每个表示都是不可约表示的直和，所以在每个表示上都有${T_V=0}$。用在:term[正则表示]{id="math.representation-theory.regular-representation"}（regular representation）的$\vb e_e$上：

$$
\vb 0=\sum_{g\in G}\overline{f(g)}\,\rho(g)\vb e_e=\sum_{g\in G}\overline{f(g)}\,\vb e_g .
$$

$\vb e_g$是基，所以每个$f(g)$都是 0。

现在设$\chi_1,\dots,\chi_r$张成的子空间不是整个类函数空间。那么有不为零的类函数和它们都垂直，矛盾。所以它们张成整个空间。

它们又两两垂直、长度为 1，是一组正交规范基。$r$等于这个空间的维数，也就是共轭类的个数。
:::

证明里真正出力的，是正则表示。别的表示可能把几页记成一样的。正则表示里，$\vb e_e$被每个元素送到不同的地方，什么也藏不住。

于是每个类函数$f$，都能唯一写成${f=\sum_i\langle\chi_i,f\rangle\chi_i}$。它是不是某个表示的特征标，看系数就行。系数都是 0、1、2 这样的整数，又不全是 0，才是。

边界情况：定理说两边一样多，没有说哪一类配哪一种，见「常见误区」。

一整类一起加，还补得上一笔旧账。弗罗贝尼乌斯 1896 年给特征标另立了规矩，[特征标](lesson:math.representation-theory.characters)第 8 题在$S_3$上试过。用今天的话写，就是让$h$的各个共轭都轮到，再取平均：

$$
\psi(g)\psi(h)=\frac1{\lvert G\rvert}\sum_{t\in G}\psi(g\,tht^{-1}).
$$

取${\psi=\frac{\chi_i}{d_i}}$来验。$t$跑遍全群时，$tht^{-1}$在$h$的共轭类里，每个元素各走到同样多次。所以由[一整类只剩一个数](lesson:math.representation-theory.regular-representation#thm-class-sum)，$\rho_i(tht^{-1})$的平均是$\frac{\chi_i(h)}{d_i}I$。

两个相等的矩阵，都从左边乘上$\rho_i(g)$，取迹，再除以$d_i$，正是这条规矩。所以不管哪个有限群，每个不可约特征标除以维数以后，都守规矩。

### 平方从哪里来

现在回答戴德金的问题。

::anchor{id="def-group-determinant"}
设$G$是有限群，给每个元素$g$配一个变量$x_g$。第$g$行第$h$列填$x_{gh^{-1}}$，得到$\lvert G\rvert$阶方阵。它的行列式是这些变量的多项式，叫作$G$的:term[群行列式]{id="math.representation-theory.group-determinant"}（group determinant），记作$\Theta_G$。

读法：把乘法表换成字母，再求行列式。

为什么填$gh^{-1}$，不填$gh$：前者从左边去乘，正好把列的名字变成行的名字。这样一来，方阵就是${\sum_kx_k\rho_{\mathrm{reg}}(k)}$，每个元素按自己的字母出力。

边界情况：元素排队的次序换一换，行和列跟着一起换，行列式不变。所以不用说明元素怎样排。

::anchor{id="thm-group-determinant"}
**定理**　设$G$是有限群，$\rho_1,\dots,\rho_r$是两两不:term[等价]{id="math.representation-theory.equivalent-representations"}（equivalent）的全部:term[不可约表示]{id="math.representation-theory.irreducible-representation"}（irreducible representation），维数是$d_1,\dots,d_r$。则${\Theta_G=\prod_{i=1}^r\Bigl[\det\Bigl(\sum_{g\in G}x_g\rho_i(g)\Bigr)\Bigr]^{d_i}}$。

读法：每种不可约表示给出一个$d_i$次的因子，乘上$d_i$次。

:::proof
**证明**：换一组基，把:term[正则表示]{id="math.representation-theory.regular-representation"}（regular representation）写成分块对角的，$\rho_i$占$d_i$块。换基的矩阵和变量没有关系。所以${\sum_gx_g\rho_{\mathrm{reg}}(g)}$跟着变成分块对角的，每一块是某个${\sum_gx_g\rho_i(g)}$，出现$d_i$次。

[换基不改变行列式](lesson:math.linear-algebra.diagonalization#thm-similar-charpoly)，分块对角矩阵的行列式又是各块的行列式相乘。
:::

$S_3$有三种，维数是 1、1、2。所以是两个一次式，再乘上一个二次式的平方。平方来自 2 维的那一种，它在正则表示里有两份。

弗罗贝尼乌斯当年还没有:term[表示]{id="math.representation-theory.representation"}（representation）可用。他证明了每个因子的次数和它出现的次数相同。在整个分解里，他觉得这一点最惊人，也最难证。今天它只是「2 维的有两份」。

这些因子还能不能再拆？不能，而且不同的$V_i$给出不同的因子。这是定理，这里不证。所以把群行列式分解开，有几个不同的因子，就有几个共轭类。

弗罗贝尼乌斯还证明了维数的一条性质。

::anchor{id="thm-dimension-divides"}
**定理**　有限群$G$的不可约表示的维数，都整除$\lvert G\rvert$。

读法：20 个元素的群，不会有 3 维的零件。光看平方和，9 比 20 小，还排除不了它。

这是定理，这里不证。以后用到时会写明。

边界情况：反过来不对。3 整除 6，$S_3$却没有 3 维的不可约表示，${3^2=9}$已经比 6 大。

### 竖着看，也垂直

不可约:term[特征标]{id="math.representation-theory.character"}（character）一行一个，共轭类一列一个，抄成的表就是方的。$S_3$有三类，对调有 3 个，轮换有 2 个：

$$
\begin{array}{lrrr}
&e&\text{对调}&\text{轮换}\\
\text{这一类有几个}&1&3&2\\
\text{平凡}&1&1&1\\
\text{符号}&1&-1&1\\
V_{\mathrm{std}}&2&0&-1
\end{array}
$$

横着看，三行两两垂直，相乘时要乘上每类的个数。竖着看呢？

- 第一列和第二列：${1-1+0=0}$。
- 第一列和第三列：${1+1-2=0}$。
- 第二列和第三列：${1-1+0=0}$。

三列也两两垂直，而且这回没有乘个数。

每一列和自己相乘，依次得 6、2、3。正是 6 除以这一类的个数。

::anchor{id="thm-column-orthogonality"}
**定理**　设$\chi_1,\dots,\chi_r$是有限群$G$的全部不可约特征标，${g,h\in G}$。$g$、$h$共轭时，${\sum_{i=1}^r\overline{\chi_i(g)}\,\chi_i(h)=\frac{\lvert G\rvert}{\lvert\operatorname{Cl}(g)\rvert}}$，其中$\operatorname{Cl}(g)$是$g$的共轭类。不共轭时，这个和是 0。

读法：表里不同的两列互相垂直。一列的长度的平方，是和$g$能换先后的元素个数。

:::proof
**证明**：共轭类是$C_1,\dots,C_r$，和不可约特征标一样多。做一个方阵$U$，它的格子填

$$
U_{ij}=\sqrt{\frac{\lvert C_j\rvert}{\lvert G\rvert}}\;\overline{\chi_i(C_j)},\qquad 1\le i,j\le r .
$$

取两行，一行照抄，一行取共轭，对着相乘再相加，得到的就是两个特征标的内积。由[正交关系](lesson:math.representation-theory.orthogonality-relations#thm-first-orthogonality)，${UU\HT=I}$。

$U$是方的，[一边成立就够](lesson:math.linear-algebra.matrix-inverse#thm-one-sided)，所以${U\HT U=I}$。它的第$j$行第$k$列是

$$
\frac{\sqrt{\lvert C_j\rvert\,\lvert C_k\rvert}}{\lvert G\rvert}\sum_{i=1}^r\chi_i(C_j)\,\overline{\chi_i(C_k)} .
$$

${j\ne k}$时它是 0。${j=k}$时它是 1，所以和是$\frac{\lvert G\rvert}{\lvert C_j\rvert}$，是实数，取共轭不变。
:::

由[共轭类的大小](lesson:math.abstract-algebra.class-equation#thm-class-size)，$\frac{\lvert G\rvert}{\lvert\operatorname{Cl}(g)\rvert}$就是和$g$交换的元素个数，读法的后一句由此而来。

边界情况：取${g=h=e}$，左边是维数的平方和，右边是$\lvert G\rvert$，就回到平方和的那条定理。

「全部」这两个字少不得。拿$D_4$来看，只列上升、倾斜、转向三行。$e$和$rs$两列相乘，得${1+0+1=2}$，不垂直。把缺的那两种补上，才抵消得掉。

### 每一格都没有浪费

:term[特征标]{id="math.representation-theory.character"}（character）只看对角线之和。把册子的每一格都用上，管得到的就不只是:term[类函数]{id="math.representation-theory.class-function"}（class function）了。

::anchor{id="def-matrix-coefficient"}
设$\rho$是有限群$G$的:term[表示]{id="math.representation-theory.representation"}（representation），取定基写成矩阵。取定一个格子，这一格的数$\rho_{kl}(g)$随$g$变化，是$G$上的一个函数，叫作$\rho$的一个矩阵元（matrix coefficient）。

读法：盯住册子的一个格子，从头翻到尾，抄下的一列数。

边界情况：1 维表示只有一个矩阵元，就是特征标自己。换一组基，格子里的数会变，所以矩阵元跟着基走。

::anchor{id="thm-matrix-coefficients-basis"}
**定理**　设$G$是有限群，每种:term[不可约表示]{id="math.representation-theory.irreducible-representation"}（irreducible representation）$V_i$各取一本酉矩阵（unitary matrix）的册子，矩阵元是$\rho^{(i)}_{kl}$，${1\le k,l\le d_i}$。对$G$上任意两个复值函数，照样规定${\langle\varphi,\psi\rangle=\frac1{\lvert G\rvert}\sum_g\overline{\varphi(g)}\psi(g)}$。则全部$\rho^{(i)}_{kl}$是$G$上全体复值函数的空间的一组正交基（orthogonal basis），${\langle\rho^{(i)}_{kl},\rho^{(i)}_{kl}\rangle=\frac1{d_i}}$。

读法：群上的任何一列数，都能拆成各种册子的各个格子，拆法只有一种。

:::proof
**证明**：由[格子的正交](lesson:math.representation-theory.orthogonality-relations#thm-matrix-orthogonality)，不同的格子互相垂直，每格和自己的内积是$\frac1{d_i}$。它们都不是零，所以线性无关。一共有${d_1^2+\dots+d_r^2=\lvert G\rvert}$个，而函数空间正好是$\lvert G\rvert$维的，所以是一组基。
:::

$\Z_n$的每个矩阵元都是$e^{2\pi ikj/n}$。所以一圈$n$个数，总能拆成$n$种转圈的波。这就是离散傅里叶变换（discrete Fourier transform），电脑处理声音时天天在用。换成不交换的群，也照样拆得开。

## 几何图像

![左右两个六行六列的方格图，同样大小。左边标题是六个元素照乘法表，每格写着 1 到 6 中的一个数，每个数一种颜色。各行依次是：1、3、2、4、5、6；2、1、3、6、4、5；3、2、1、5、6、4；4、6、5、1、2、3；5、4、6、3、1、2；6、5、4、2、3、1。对角线上全是 1。右边标题是换一组基以后，沿对角线排着四块涂色的方块：一格的，标着平凡；一格的，标着符号；两行两列的和又一个两行两列的，都标着标准，颜色相同。其余的格都是空白，下面写着空白处全是 0](group-table-blocks.svg)

左边是戴德金的六行六列，数字$j$代表字母$x_j$。1 号配单位元，2、3 号配两种轮换，4、5、6 号配三种对调。每行、每列，六种颜色各出现一次。

右边换了一组基，每格都换成了六个字母的线性组合。只有四块不是 0，大小是 1、1、2、2。后两块一模一样，所以它们的行列式相乘，得到一个平方。涂色的格子一共有 10 个，36 格里空出了 26 格。

## 例题

### 例 1　戴德金的二次式

戴德金把$S_3$的元素排成

$$
e,\quad(1\ 2\ 3),\quad(1\ 3\ 2),\quad(2\ 3),\quad(1\ 3),\quad(1\ 2),
$$

依次配上$x_1$到$x_6$。求出:term[群行列式]{id="math.representation-theory.group-determinant"}（group determinant）的全部因子。

**为什么想到这么做**：硬算 720 项没有出路。三种:term[不可约表示]{id="math.representation-theory.irreducible-representation"}（irreducible representation）都认得，每种只要算一个小行列式。2 维的那种，挑一组让轮换变成对角矩阵的基，算起来最省。

**推导**：:term[平凡表示]{id="math.representation-theory.trivial-representation"}（trivial representation）给出六个字母之和。符号表示里，轮换配 1，对调配$-1$。所以两个一次因子是

$$
u+v,\quad u-v,\qquad u=x_1+x_2+x_3,\quad v=x_4+x_5+x_6 .
$$

再看$V_{\mathrm{std}}$。取${\vb a=(1,\omega,\omega^2)}$，${\vb b=(1,\omega^2,\omega)}$，坐标之和都是 0。$g$把第$j$个基向量送到第$g(j)$个。$(1\ 2\ 3)$作用一次，

$$
\vb e_1+\omega\vb e_2+\omega^2\vb e_3\ \longmapsto\ \vb e_2+\omega\vb e_3+\omega^2\vb e_1=\omega^2\vb a .
$$

同样，$\vb b$被它乘以$\omega$。三种对调都把两个方向互换，带上的倍数要逐个算：

$$
\begin{array}{lcc}
&\vb a\text{ 变成}&\vb b\text{ 变成}\\
(2\ 3)&\vb b&\vb a\\
(1\ 3)&\omega^2\vb b&\omega\vb a\\
(1\ 2)&\omega\vb b&\omega^2\vb a
\end{array}
$$

六个矩阵各乘字母，加起来，两列依次是$\vb a$、$\vb b$的去处：

$$
\begin{pmatrix}x_1+\omega^2x_2+\omega x_3&x_4+\omega x_5+\omega^2x_6\\x_4+\omega^2x_5+\omega x_6&x_1+\omega x_2+\omega^2x_3\end{pmatrix}.
$$

第一行的两格记作$u_2,v_1$，第二行的两格记作$v_2,u_1$。行列式就是${u_1u_2-v_1v_2}$。乘开，用上${\omega+\omega^2=-1}$，得

$$
\begin{aligned}
q={}&x_1^2+x_2^2+x_3^2-x_1x_2-x_1x_3-x_2x_3\\
&-(x_4^2+x_5^2+x_6^2-x_4x_5-x_4x_6-x_5x_6).
\end{aligned}
$$

所以${\Theta=(u+v)(u-v)\,q^2}$。次数是${1+1+2\times2=6}$，对得上。

**白话**：146 项的式子，藏着的只有三样。一个加法，一个「轮换减对调」，一个二次式。$u_1,u_2,v_1,v_2$这几个带$\omega$的组合，戴德金当年就写出来了，还没有人知道它们是一个矩阵的四格。

### 例 2　戴德金的第二个例子

戴德金又算了:term[四元数群]{id="math.representation-theory.quaternion-group"}（quaternion group）$Q_8$。它的 8 个元素是$\pm1,\pm\mathbf i,\pm\mathbf j,\pm\mathbf k$。

（1）它有几种:term[不可约表示]{id="math.representation-theory.irreducible-representation"}（irreducible representation），各几维？（2）求出:term[群行列式]{id="math.representation-theory.group-determinant"}（group determinant）的全部因子。

**为什么想到这么做**：先数共轭类，就知道有几种。再用平方和，维数多半就定了。有了维数，才知道该去找几个 1 维的。

**推导**：（1）$1$和$-1$与谁都交换，各成一类。$\mathbf j\,\mathbf i\,\mathbf j^{-1}=-\mathbf i$，所以$\mathbf i$和$-\mathbf i$同类。与$\mathbf i$交换的有$\pm1,\pm\mathbf i$四个，所以这一类恰有两个。$\mathbf j$、$\mathbf k$也一样，一共 5 类。

五个正整数的平方和是 8。要是有 3 维以上的，9 已经超过 8。所以只有 1 和 2，设 2 维的有$m$种，${4m+(5-m)=8}$，${m=1}$。维数是 1、1、1、1、2。

（2）先找 1 维的。数的乘法能换先后，而${\mathbf i\mathbf j=-\mathbf j\mathbf i}$，所以$-1$配的数是 1。$\mathbf i$、$\mathbf j$的平方都是$-1$，所以它们配的数平方是 1。各有两种选法，$\mathbf k$配两者之积，正好四种。

$g$的字母记作$x_g$。取两类记号：

$$
\begin{aligned}
&A=x_1+x_{-1},\quad B=x_{\mathbf i}+x_{-\mathbf i},\quad C=x_{\mathbf j}+x_{-\mathbf j},\quad D=x_{\mathbf k}+x_{-\mathbf k};\\
&a=x_1-x_{-1},\quad b=x_{\mathbf i}-x_{-\mathbf i},\quad c=x_{\mathbf j}-x_{-\mathbf j},\quad d=x_{\mathbf k}-x_{-\mathbf k}.
\end{aligned}
$$

四个一次因子是

$$
A+B+C+D,\quad A+B-C-D,\quad A-B+C-D,\quad A-B-C+D .
$$

2 维的就是生来的那一本，$-1$配$-I$。八个矩阵各乘字母，得${aI+b\,\mathbf i+c\,\mathbf j+d\,\mathbf k}$，也就是

$$
\begin{pmatrix}a-di&-c-bi\\c-bi&a+di\end{pmatrix}.
$$

行列式是${a^2+d^2+b^2+c^2}$。所以${\Theta}$是四个一次因子的积，乘上${(a^2+b^2+c^2+d^2)^2}$。

**白话**：四个平方之和，在复数里拆不成两个一次式。戴德金的主意是换一种数。用四元数（quaternion）当系数，它就拆开了：

$$
(a+b\,\mathbf i+c\,\mathbf j+d\,\mathbf k)(a-b\,\mathbf i-c\,\mathbf j-d\,\mathbf k).
$$

他想给每个群都找一种这样的数。弗罗贝尼乌斯换了个方向，不再硬拆成一次式，只问在复数里能拆到哪一步。他由此得到了不交换的群的:term[特征标]{id="math.representation-theory.character"}（character）。

## 常见误区

- 「:term[正则表示]{id="math.representation-theory.regular-representation"}（regular representation）里，每种:term[不可约表示]{id="math.representation-theory.irreducible-representation"}（irreducible representation）各出现一次。」要出现维数那么多次。只算一次，$S_3$只凑得出${1+1+2=4}$维，差 2 维。群交换时，维数都是 1，才是各一次。
- 「不可约表示的种数等于共轭类数，所以每一类都有一种不可约表示和它配对。」个数相等，不等于有天然的配法。比如$\Z_3$，$[1]$和$[2]$各成一类。

  1 维的零件里，不平凡的有两种，给$[1]$配的依次是$\omega$和$\omega^2$。哪一种该归$[1]$？

  把虚数$i$和$-i$的叫法对调，这两种就互换了，两个类却没有动。所以没有理由说谁归谁。
