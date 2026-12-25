---
id: math.representation-theory.su2-representations
title: |
  SU(2) 的不可约表示
goal: |
  会把角动量的升降算符构造看成$\su(2)$不可约表示的分类，写出它们的特征标，并说明为什么$\SU(2)$有半整数自旋而$\SO(3)$没有。
prerequisites: [math.representation-theory.so3-su2, math.representation-theory.orthogonality-relations, physics.quantum-mechanics.angular-momentum]
minutes: 112
summary: |
  $\SU(2)$的连续有限维不可约表示，每个维数恰有一种。
status: reviewed
---

## 这一节要回答的问题

食盐里的钠原子核，只看:term[自旋]{id="physics.quantum-mechanics.spin"}（spin），状态要四个复数来记。重水里的氘核，要三个。把它们整个转一圈，氘核的三个数原样回来，钠核的四个数却全变了号。

有没有一种东西，也要四个数来记，怎样换坐标轴都拆不开，转一圈却原样回来？

## 讲解

### 从两个数造出四个数

$\SU(2)$的矩阵直接乘$\C^2$的向量，就是它的一个:term[表示]{id="math.representation-theory.representation"}（representation），要两个数来记。转一圈，矩阵[走到$-I$](lesson:math.representation-theory.so3-su2#thm-su2-explicit)，两个数都变号。三个数、四个数的表示，到哪里去找？

不用另找。拿两个复变量$z_1$、$z_2$，看它们的多项式。群能作用在向量上，就能[作用在函数上](lesson:math.representation-theory.representations#def-function-representation)，变量要用$U^{-1}$来换。

先绕$z$轴转$\theta$。这时$U$是对角矩阵，用$U^{-1}$换变量，就是

$$
U=\begin{pmatrix}e^{-i\theta/2}&0\\0&e^{i\theta/2}\end{pmatrix},\qquad z_1\to e^{i\theta/2}z_1,\qquad z_2\to e^{-i\theta/2}z_2 .
$$

二次的单项式有三个，它们变成

$$
z_1^2\to e^{i\theta}z_1^2,\qquad z_1z_2\to z_1z_2,\qquad z_2^2\to e^{-i\theta}z_2^2 .
$$

转满一圈，三个都原样回来。三次的有四个：

$$
z_1^3\to e^{3i\theta/2}z_1^3,\quad z_1^2z_2\to e^{i\theta/2}z_1^2z_2,\quad z_1z_2^2\to e^{-i\theta/2}z_1z_2^2,\quad z_2^3\to e^{-3i\theta/2}z_2^3 .
$$

转满一圈，乘上的数都是$-1$，四个全变号。氘核和钠核的样子，都从两个数里长出来了。

::anchor{id="def-spin-j-representation"}
设$j$是$0,\frac12,1,\frac32,\dots$中的一个。两个复变量$z_1$、$z_2$的$2j$次齐次（homogeneous）多项式全体，连同零多项式，记作$V_j$。${U\in\SU(2)}$照${(U\cdot p)(\vb z)=p(U^{-1}\vb z)}$作用在上面，${\vb z=(z_1,z_2)}$，得到$2j+1$维的表示，叫作:term[自旋$j$的表示]{id="math.representation-theory.spin-j-representation"}（spin-$j$ representation）。

它确实留得住。$U^{-1}\vb z$的两个分量，都是$z_1$、$z_2$的一次式，换了变量，次数不变。单项式$z_1^az_2^b$满足${a+b=2j}$的有$2j+1$个，它们是一组基。

它也守乘法。作用在函数上的那条定义，说的是有限集上的函数。可是核乘法的那几步没有用到有限，照抄就行。这里只取多项式，所以空间还是有限维的。

读法：把多项式里的两个变量，照同一个$U$一齐换掉。前面几节的$V_1$、$V_2$只是编号，这里的下标是自旋。

为什么只收同一个次数的：换变量不改变次数，不同次数的混在一起，一定拆得开。为什么编号取次数的一半：后面会看到，它正是绕$z$轴的读数里最大的一个。

${j=0}$时只有常数，是:term[平凡表示]{id="math.representation-theory.trivial-representation"}（trivial representation）。${j=\frac12}$时是一次式，设$U$的第一列是$(a,b)$，代进去算得

$$
U\cdot z_2=a\,z_2+b\,(-z_1),\qquad U\cdot(-z_1)=-\bar b\,z_2+\bar a\,(-z_1).
$$

系数正是$U$的两列。所以让$\C^2$的两个基向量依次对应$z_2$、$-z_1$，两边的矩阵就一样。可见$V_{1/2}$和$\C^2$:term[等价]{id="math.representation-theory.equivalent-representations"}（equivalent）。

${j=1}$时是二次式，三维。它会不会就是空间的转动？要给空间的每个点$(x,y,z)$配一个二次式，点转了，二次式也照样转。

让$\SU(2)$来转一个点，要先把点写成[二阶矩阵$\vb x\cdot\boldsymbol\sigma$](lesson:math.representation-theory.so3-su2#thm-su2-to-so3)，转动是${U(\vb x\cdot\boldsymbol\sigma)U^{-1}}$。拿它乘一下$\vb z$，得到另一个二维的向量。两个向量并排放，取行列式，正好是$z_1$、$z_2$的二次式：

$$
\det\begin{pmatrix}z_1&z\,z_1+(x-iy)\,z_2\\z_2&(x+iy)\,z_1-z\,z_2\end{pmatrix}=(x+iy)\,z_1^2-2z\,z_1z_2-(x-iy)\,z_2^2 .
$$

点转了以后，第二列成了${U(\vb x\cdot\boldsymbol\sigma)U^{-1}\vb z}$。第一列写成${UU^{-1}\vb z}$，两列都提出左边的$U$，它的行列式是 1。剩下的，就是原来的二次式把$\vb z$换成$U^{-1}\vb z$。

拿绕$z$轴的来对一遍。点转了，$x+iy$乘上$e^{i\theta}$，坐标$z$不变。二次式里$z_1^2$也正是乘上$e^{i\theta}$，$z_1z_2$不变。

让三个坐标也取复数，二次式的三个系数就能取遍一切值，每个二次式恰好来自一个$(x,y,z)$。所以$V_1$就是$\C^3$上的转动。

留意次序：和$(1,0)$对应的是$z_2$，不是$z_1$。这是因为变量用$U^{-1}$来换，后面一直照这个次序。

### 转一圈变不变号

绕哪根轴转一圈，在$\SU(2)$里都是$-I$。它把两个变量一齐变号，$2j$次的多项式就乘上$(-1)^{2j}$。这件事决定了$V_j$能不能给空间的转动用。

::anchor{id="thm-half-integer-not-so3"}
**定理**　$-I$在$V_j$上是乘$(-1)^{2j}$。记$\rho$为$V_j$的同态，${\Phi:\SU(2)\to\SO(3)}$为:term[二重覆盖]{id="math.representation-theory.double-cover"}（double cover）。有$\SO(3)$的连续:term[表示]{id="math.representation-theory.representation"}$\rho'$使${\rho(U)=\rho'(\Phi(U))}$总成立，当且仅当$j$是整数。

:::proof
**证明**：第一句刚才说过。设有这样的$\rho'$。因为${\Phi(-I)=I}$，所以${\rho(-I)=\rho'(I)=I}$，$2j$只能是偶数。

反过来，设$j$是整数，则${\rho(-U)=\rho(U)}$。[每个转动恰好来自一对$U$和$-U$](lesson:math.representation-theory.so3-su2#thm-su2-to-so3)，规定这个转动配$\rho(U)$，两种取法结果一样。先后相乘照旧，所以它是$\SO(3)$的表示。

每个转动附近，都能[连续地挑出一个$U$](lesson:math.representation-theory.so3-su2#thm-double-cover)，所以$\rho'$连续。
:::

读法：整数自旋的，可以直接当作空间转动的表示。半整数的不行，同一个转动会配上两个相反的矩阵。

量子力学里，状态整个乘上一个模为 1 的数，还是同一个状态。变号不要紧，所以半整数的自然界也用得上。单说:term[旋转群]{id="math.representation-theory.rotation-group"}（rotation group）的表示，它们就不算数了。

$V_{3/2}$转一圈变号，不是开头要找的东西。可它只是我们随手造出来的一个。也许有别的四维表示，造法完全不同，转一圈不变号。

要断定没有，就得把全部:term[不可约表示]{id="math.representation-theory.irreducible-representation"}（irreducible representation）都找出来。眼下连$V_{3/2}$自己拆不拆得开，也还不知道。

### 群的表示也有起步的速度

$\SU(2)$有无穷多个元素，一个一个去查，查不完。[李代数与指数映射](lesson:math.representation-theory.lie-algebras)的办法是只看起步。这里起步的方向，都由三个[生成元](lesson:math.representation-theory.so3-su2#def-su2-generators)$s_x$、$s_y$、$s_z$配出来。

从这里起，说到:term[矩阵李群]{id="math.representation-theory.matrix-lie-group"}（matrix Lie group）的:term[表示]{id="math.representation-theory.representation"}，都指连续的：矩阵的每个数随群的元素连续地变。不连续的也造得出来，那种表示求不了导，也求不了积分，这里不管。

先拿$V_{3/2}$绕$z$轴试一次。四个单项式从$z_1^3$排到$z_2^3$，前面算过它们各乘上什么。在${\theta=0}$处求导，得到起步的速度，是一个对角矩阵：

$$
\begin{pmatrix}\frac{3i}2&&&\\&\frac i2&&\\&&-\frac i2&\\&&&-\frac{3i}2\end{pmatrix}.
$$

把对角元都写成$-im$。这四个$m$从$-\frac32$到$\frac32$，隔 1 一个。一个连着转的矩阵，起步的那一刻只剩四个数。另两根轴也这样求导，就得到三个四阶矩阵。

这三个矩阵不能随便取。群里的矩阵守乘法，求导以后还剩下什么规矩？

::anchor{id="def-lie-algebra-representation"}
设$\mathfrak g$是实:term[李代数]{id="math.representation-theory.lie-algebra"}（Lie algebra），$V$是有限维的复向量空间，不是零空间。给每个${X\in\mathfrak g}$配一个$V$上的线性算子$\varphi(X)$，它随$X$实线性地变，并且${\varphi([X,Y])=\varphi(X)\varphi(Y)-\varphi(Y)\varphi(X)}$，就说$\varphi$是$\mathfrak g$的一个表示，叫作:term[李代数的表示]{id="math.representation-theory.lie-algebra-representation"}（representation of a Lie algebra）。

每个$\varphi(X)$都留得住的子空间，叫它的:term[不变子空间]{id="math.representation-theory.invariant-subspace"}（invariant subspace）。不可约、:term[等价]{id="math.representation-theory.equivalent-representations"}也照群的说。

读法：它是到全体线性算子的:term[李代数同态]{id="math.representation-theory.lie-algebra-homomorphism"}（Lie algebra homomorphism）。为什么这样定义：群里有乘法，表示就守乘法。李代数里只有括号，表示就守括号。

边界情况：$\varphi(X)$不必可逆。每个$X$都配零算子，也是一个表示。

::anchor{id="thm-derived-representation"}
**定理（表示的导数）**　设$G$是矩阵李群，李代数是$\mathfrak g$，$\rho$是$G$在$V$上的连续表示。则恰有一个线性映射$\rho_*$，使${\rho(e^{tX})=e^{t\rho_*(X)}}$对每个${X\in\mathfrak g}$和实数$t$成立，它是$\mathfrak g$的表示。$G$连通时，(1) 一个子空间对$\rho$不变，当且仅当对$\rho_*$不变；(2) $\rho$和$\rho'$等价，当且仅当$\rho_*$和$\rho'_*$等价。

:::proof
**证明**：$\rho$是$G$到$\GL(V)$的连续同态，前半就是[同态的导数](lesson:math.representation-theory.lie-algebras#thm-derived-homomorphism)那条定理。

(1) 设$W$对$\rho$不变，${\vb w\in W}$。$\rho(e^{tX})\vb w$总在$W$里。对$t$求导，得到的$\rho_*(X)\vb w$也在。

反过来，设$W$对$\rho_*$不变。把$e^{t\rho_*(X)}\vb w$展开成级数，每一项都在$W$里，和也在。$G$连通时，[每个元素是有限个指数之积](lesson:math.representation-theory.lie-algebras#thm-generated-by-exponentials)，一个一个作用下去，始终不出$W$。

(2) 设${\rho'(g)=P^{-1}\rho(g)P}$总成立。取${g=e^{tX}}$，求导就得${\rho'_*(X)=P^{-1}\rho_*(X)P}$。反过来，由后一式取指数，再相乘，就得前一式。
:::

读法：$\rho_*(X)$是$\rho(e^{tX})$起步的速度。群连通时，拆不拆得开，看起步就够。右下角的星号是求导，和:term[对偶表示]{id="math.representation-theory.dual-representation"}（dual representation）的$\rho^*$不是一回事。

边界情况：「连通」去不掉。$\mathrm O(3)$的行列式是一维表示，和:term[平凡表示]{id="math.representation-theory.trivial-representation"}（trivial representation）不等价。两个的导数却都是零。

定理从群走到李代数。能不能倒着走？给了李代数的表示，总有群的表示以它为导数吗？

::anchor{id="thm-representation-not-lifted"}
**定理**　把$L_x$、$L_y$、$L_z$依次配上$s_x$、$s_y$、$s_z$，得到$\so(3)$在$\C^2$上的表示。$\SO(3)$没有连续的表示以它为导数。

:::proof
**证明**：[两组生成元的对易关系一模一样](lesson:math.representation-theory.so3-su2#thm-same-lie-algebra)，所以它守括号，是表示。假如$\rho$以它为导数，那么${\rho(e^{\theta L_z})=e^{\theta s_z}}$。取${\theta=2\pi}$，左边是${\rho(I)=I}$，右边是$-I$，矛盾。
:::

读法：李代数只管起步，不知道走满一圈该不该回来。同一个起步，在$\SU(2)$里走得通，在$\SO(3)$里走不通。

「转一圈变不变号」那里，是先有$\SU(2)$的表示，再问它能不能给空间的转动用。这里新的一点是：单从$\so(3)$的李代数看，这个表示毫无毛病，三条括号都守。毛病只有走满一圈才看得见。

什么样的群总走得通？连通而且每个圈都缩得掉的群，叫:term[单连通]{id="math.topology.simply-connected"}（simply connected）的。对这样的群，李代数的每个有限维表示都来自群。这是定理，这里不证，也用不着：$V_j$本来就直接写在群上。

### 换成物理学家的样子

量子力学的[角动量算符](lesson:physics.quantum-mechanics.angular-momentum)由三条对易关系搭出了升降的梯子。要借它来用，先把记号换过去。照[物理学家的生成元](lesson:math.representation-theory.so3-su2#def-physicist-generators)，令

$$
\hat J_a=i\hbar\,\rho_*(s_a)\qquad(a=x,y,z).
$$

由${[s_x,s_y]=s_z}$，对易子（commutator）是

$$
\comm{\hat J_x}{\hat J_y}=(i\hbar)^2\rho_*(s_z)=i\hbar\hat J_z ,
$$

另外两条轮换得到。$\rho$是:term[酉表示]{id="math.representation-theory.unitary-representation"}（unitary representation）时，$\rho(e^{ts_a})$是酉矩阵。求导得${\rho_*(s_a)\HT=-\rho_*(s_a)}$，所以$\hat J_a$是厄米算符（Hermitian operator）。三个合起来，正是[那里定义的一组](lesson:physics.quantum-mechanics.angular-momentum#def-general-angular-momentum)。

绕$z$轴转$\theta$，是$e^{-i\theta\hat J_z/\hbar}$。所以$\hat J_z$的特征值，说的是每个方向上的数转得多快。

::anchor{id="def-weight"}
设$\rho$是$\SU(2)$的连续:term[表示]{id="math.representation-theory.representation"}，${\hat J_z=i\hbar\rho_*(s_z)}$。$\frac1\hbar\hat J_z$的特征值$m$，叫作这个表示的:term[权]{id="math.representation-theory.weight"}（weight）。属于$m$的特征空间的维数，叫作权$m$出现的次数。

读法：在权是$m$的方向上，转$\theta$只是乘$e^{-im\theta}$。前面给$V_{3/2}$求导时冒出来的四个$m$，就是它的权。为什么挑$z$轴：三根轴一般不能同时对角化，只好先挑定一根。这样，表示就成了一张清单，记下每个数转得多快。

例子：$z_1^az_2^b$乘上的是$e^{i(a-b)\theta/2}$，权是$\frac{b-a}2$。所以$V_j$的权从$-j$到$j$，隔 1 一个，各出现一次。最高的是$z_2^{2j}$，最低的是$z_1^{2j}$。

边界情况：权只能是整数，或者整数加$\frac12$。转两圈回到$I$，所以${e^{-4\pi im}=1}$。

再看升降算符。它们由$s_x$、$s_y$两个方向配成，先求这两个方向起步的速度。$e^{-ts_a}$起步时是${I-ts_a}$，其中${-s_a=\frac i2\sigma_a}$。所以只看$t$的一次项，变量是这样换的：

$$
\begin{aligned}
s_x:&\quad z_1\to z_1+\tfrac{it}2z_2,&z_2&\to z_2+\tfrac{it}2z_1,\\
s_y:&\quad z_1\to z_1+\tfrac t2z_2,&z_2&\to z_2-\tfrac t2z_1.
\end{aligned}
$$

代进$p$，在${t=0}$处求导。由链式法则，每个变量的增量乘上对它的偏导数，再相加：

$$
\rho_*(s_x)p=\frac i2\Bigl(z_2\pdv p{z_1}+z_1\pdv p{z_2}\Bigr),\qquad
\rho_*(s_y)p=\frac12\Bigl(z_2\pdv p{z_1}-z_1\pdv p{z_2}\Bigr).
$$

配成[${\hat J_\pm=\hat J_x\pm i\hat J_y}$](lesson:physics.quantum-mechanics.angular-momentum#def-angular-ladder)，每个只剩一项：

$$
\hat J_+p=-\hbar\,z_2\pdv p{z_1},\qquad \hat J_-p=-\hbar\,z_1\pdv p{z_2}.
$$

升一次，就是把一个$z_1$换成$z_2$，权加 1。降一次反过来。前面说过，$z_2$对应$(1,0)$，在上面一级。所以往上走是换成$z_2$，不是反过来。

::anchor{id="thm-spin-j-irreducible"}
**定理**　每个$V_j$都是$\SU(2)$的:term[不可约表示]{id="math.representation-theory.irreducible-representation"}（irreducible representation）。

:::proof
**证明**：设$W$是:term[不变子空间]{id="math.representation-theory.invariant-subspace"}（invariant subspace），不是$\{0\}$。$\SU(2)$[连通](lesson:math.representation-theory.matrix-lie-groups#thm-connected-classical)，由表示的导数那条定理，三个$\rho_*(s_a)$都留得住$W$。$W$是复的子空间，所以$\hat J_+$、$\hat J_-$也留得住它。

取${p\in W}$，不是零。设它里面$z_1$的最高次数是$a$，那一项的系数是$c$，不是 0。升一次，$z_1$的次数就少 1。连升$a$次，次数低于$a$的项都成了 0，只剩

$$
\hat J_+^a\,p=(-\hbar)^a\,a!\,c\,z_2^{2j}.
$$

所以$z_2^{2j}$在$W$里。再从它一级一级往下降，每次乘上的数都不是 0，得到全部单项式。所以${W=V_j}$。
:::

读法：随便抓住一个状态，先把它升到顶，只剩最高的一级，再降下来，就走遍了每一级。所以$V_j$没有哪一部分能独自留住。

### 给整个群求平均

$V_{3/2}$果然拆不开。会不会还有别的？有限群里，要紧的工具是[对群求平均](lesson:math.representation-theory.maschke-theorem#thm-averaging)。$\SU(2)$有无穷多个元素，没法加起来除以个数。

[马施克定理](lesson:math.representation-theory.maschke-theorem)第 7 题说过，要紧的不是个数。能给群的各部分配上份量，总份量有限，整体挪一挪，份量不变，就行。$\SU(2)$是四维空间里的单位球面$S^3$，见[$\SU(2)$的写法](lesson:math.representation-theory.matrix-lie-groups#thm-su2-sphere)。左乘一个元素，会把球面挪成什么样？

看比球面大一点的集合$\mathbb H$，它由全体$\begin{pmatrix}a&-\bar b\\b&\bar a\end{pmatrix}$组成。这里$a$、$b$是任意复数。它是四维的实空间，行列式${\lvert a\rvert^2+\lvert b\rvert^2}$正好是长度的平方。

它的元素都是$\SU(2)$的元素乘以一个不小于 0 的数。所以${V\in\SU(2)}$乘在左边，还在$\mathbb H$里，行列式也不变。这是四维空间里不改变长度的线性变换。球面整个转了一下，没有哪一处被拉大或压小。

::anchor{id="def-average-over-su2"}
设$f$是$\SU(2)$上的连续函数，取复数值。把$\SU(2)$看成四维空间的单位球面，$B$是它围住的单位球，体积是${\lvert B\rvert=\frac{\pi^2}2}$。规定${\int_{\SU(2)}f(U)\,\dd U=\frac1{\lvert B\rvert}\int_Bf\bigl(\tfrac{\vb x}{\lvert\vb x\rvert}\bigr)\,\dd^4x}$，叫作$f$在$\SU(2)$上的平均（average over $\SU(2)$）。右边是四重积分，它是[三重积分](lesson:math.vector-calculus.triple-integrals#def-triple-integral)（triple integral）的直接推广。

读法：球面上的一块占多少份量，看它底下那个锥占了球的几分之几。球心没有对应的元素，一个点不影响积分。

为什么绕到球里去算：这样只用到重积分，不必另外定义三维球面上的面积。

::anchor{id="thm-average-invariant"}
**定理**　$\SU(2)$上的平均满足：对$f$线性；${f=1}$时是 1；连续函数$f$处处不小于 0、又不恒为 0 时，平均是正数。对每个${V\in\SU(2)}$，$f(VU)$和$f(UV)$的平均，都等于$f(U)$的平均。

:::proof
**证明**：前两条是积分的性质。$f$在某一点大于 0，由连续性，它在附近一小块上大于某个正数，所以平均是正数。

左乘$V$是四维空间里不改变长度的线性变换，矩阵是正交矩阵，行列式是 1 或$-1$。它把$B$变成自己。被积函数在球心可以不连续，所以先挖掉球心周围半径为$\varepsilon$的小球。剩下的壳也变成自己，函数在壳上连续。

[换元公式](lesson:math.vector-calculus.change-of-variables#thm-change-of-variables)（change of variables formula）照样推广到四重积分。雅可比行列式的绝对值是 1，所以壳上的积分不变。

$f$在球面上连续，球面有界又是闭的，所以被积函数有界。$\varepsilon$趋于 0 时，小球里的那份积分也趋于 0。所以整个积分不变。右乘也这样。
:::

读法：$\frac1{\lvert G\rvert}\sum_{g\in G}$能做的事，它都能做。「换个次序，和不变」成了「把球转一下，积分不变」。

拿左上角的那个数$a$试一次，$\lvert a\rvert^2$的平均是多少？不必真去积分。四个坐标地位一样，平方的平均都相等，加起来又是 1，所以各是$\frac14$。$\lvert a\rvert^2$占两个，平均是$\frac12$。

有限群里，二维的:term[不可约表示]{id="math.representation-theory.irreducible-representation"}写成酉矩阵，[每一格的模平方平均起来正是$\frac12$](lesson:math.representation-theory.orthogonality-relations#thm-matrix-orthogonality)。求和换成积分，数还对得上。

::anchor{id="def-haar-measure"}
每个:term[紧群]{id="math.representation-theory.compact-group"}（compact group）的各部分，都恰有一种办法配上份量，使总份量是 1，左乘、右乘一个元素都不变，这样的份量叫作它的:term[哈尔测度]{id="math.representation-theory.haar-measure"}（Haar measure）。

这是定理，这里不证，也不用，$\SU(2)$的已经亲手造出来了。「紧」去不掉：整数加法群不紧，每个整数份量得一样，总份量不是 0 就是无穷。

### 有限群的证明搬过来

::anchor{id="thm-su2-completely-reducible"}
**定理**　$\SU(2)$的每个连续有限维:term[表示]{id="math.representation-theory.representation"}都有:term[不变内积]{id="math.representation-theory.invariant-inner-product"}（invariant inner product），所以都:term[等价]{id="math.representation-theory.equivalent-representations"}于:term[酉表示]{id="math.representation-theory.unitary-representation"}，都:term[完全可约]{id="math.representation-theory.completely-reducible"}（completely reducible）。

:::proof
**证明**：任取$V$上的一个复内积$\langle\vb u,\vb v\rangle$，规定

$$
\langle\vb u,\vb v\rangle'=\int_{\SU(2)}\langle U\vb u,U\vb v\rangle\,\dd U .
$$

表示是连续的，所以右边是连续函数的平均。它对$\vb v$线性，$\vb u$、$\vb v$对调就取共轭。${\vb v\ne\vb 0}$时，$\langle U\vb v,U\vb v\rangle$处处大于 0，所以平均是正数。它是复内积。

再取群的一个元素$g$，把两个向量换成$g\vb u$、$g\vb v$。被积函数里的$U$就换成$Ug$，由右乘不变，平均不变。所以它是不变内积。

取它的正交规范基，每个矩阵都是酉矩阵。[不变子空间的正交补也不变](lesson:math.representation-theory.maschke-theorem#thm-invariant-complement)，那条定理没有要求群有限。于是照[马施克定理](lesson:math.representation-theory.maschke-theorem#thm-maschke)的证明，对维数归纳，一直拆到底。
:::

读法：和有限群的证明逐句对照，换掉的只有求和，换成了积分。

条件都用上了。「连续」用在积分有意义，「有限维」用在拆得完。换成不紧的群，证明就走不通。例如整数加法群，存钱罐的那个表示可约，却[找不到不变的另一半](lesson:math.representation-theory.irreducible-representations#thm-shear-not-completely-reducible)。

### 没有别的了

现在万事俱备：内积有了，算符是厄米的，梯子可以搭了。

::anchor{id="thm-su2-classification"}
**定理（$\SU(2)$不可约表示的分类）**　$\SU(2)$的每个连续有限维:term[不可约表示]{id="math.representation-theory.irreducible-representation"}，都恰好和一个$V_j$:term[等价]{id="math.representation-theory.equivalent-representations"}，${j=0,\frac12,1,\frac32,\dots}$。

:::proof
**证明**：设$V$是这样的:term[表示]{id="math.representation-theory.representation"}。取:term[不变内积]{id="math.representation-theory.invariant-inner-product"}，三个$\hat J_a$就是一组角动量算符。$V$是有限维的，$\hat J^2$和$\hat J_z$对易，所以[有共同的本征态](lesson:physics.quantum-mechanics.generalized-uncertainty#thm-common-eigenbasis)（eigenstate）。取一个。

有限维时，升降可以反复作用，量子力学里那两条定理的条件都满足。

[头一条](lesson:physics.quantum-mechanics.angular-momentum#thm-angular-spectrum)说：从一个共同的本征态反复升降，两头都会停。得到的是一架$2k+1$级的梯子，$2k$是非负整数。各级的$m$从$-k$到$k$，隔 1 一个。

[另一条](lesson:physics.quantum-mechanics.angular-momentum#thm-angular-ladder-coefficients)说：升降一次乘上的数，模由$k$和$m$定死，相位可以配好。所以能取归一化的$\ket{k,m}$，使

$$
\hat J_\pm\ket{k,m}=\hbar\sqrt{k(k+1)-m(m\pm1)}\,\ket{k,m\pm1},\qquad \hat J_z\ket{k,m}=m\hbar\ket{k,m}.
$$

它们张成子空间$W$。各级的$\hat J_z$特征值不同，所以线性无关，$W$是$2k+1$维。

升降、取$\hat J_z$都不出$W$，所以三个$\rho_*(s_a)$也留得住它。由表示的导数那条定理，它对$\SU(2)$不变。$V$不可约，所以${W=V}$，梯子就是全部。

可见三个$\rho_*(s_a)$的矩阵，完全由$k$定下来。$k$又由维数$2k+1$定下来。$V_k$也不可约，维数也是$2k+1$，照样取一组基，三个矩阵一模一样。所以两边的导数等价，$\SU(2)$连通，两边的表示也就等价。

维数不同的$V_j$不等价，所以恰有一个。
:::

读法：不可约的，每个维数恰有一种。要几个数来记，就说完了它怎样转。

开头的问题有了答案：没有。四个数、拆不开的，只有$V_{3/2}$，转一圈一定变号。四个数转一圈原样回来的倒是有，例如$V_1\oplus V_0$，可是它拆得开。

:term[旋转群]{id="math.representation-theory.rotation-group"}也顺带查清了。它的连续的不可约表示，接在$\Phi$后面，就成了$\SU(2)$的不可约表示，而且$-I$配的是单位矩阵。所以它们正好是$V_0,V_1,V_2,\dots$，半整数的一个也没有。

量子力学那一节从一个共同的本征态出发，说出了梯子只能长什么样。这里多说了三件事：

- 每一种梯子都真有。
- 不可约的就是一架梯子。
- 随便什么连续的有限维表示，都拆成几架梯子。

### 每个转角一个数

分类查清了，可是给你一个几十维的:term[表示]{id="math.representation-theory.representation"}，怎样看出它是哪几个$V_j$拼的？有限群靠:term[特征标]{id="math.representation-theory.character"}（character），这里也行。

::anchor{id="thm-su2-character"}
**定理**　$\SU(2)$里，转角是$\theta$的元素$e^{\theta\,\uv n\cdot\vb s}$都和$e^{\theta s_z}$共轭，不管$\uv n$朝哪边。$V_j$的特征标在那里是${\chi_j(\theta)=\sum_{m=-j}^je^{-im\theta}}$，${0<\theta<2\pi}$时等于$\frac{\sin((2j+1)\theta/2)}{\sin(\theta/2)}$，${\theta=0}$时是$2j+1$，${\theta=2\pi}$时是$(-1)^{2j}(2j+1)$。

:::proof
**证明**：由[酉矩阵能对角化](lesson:math.representation-theory.lie-algebras#thm-unitary-diagonalizable)，${U=PDP\HT}$，$P$是酉矩阵。把$P$乘上一个模为 1 的数，$D$不变，$P$的行列式可以变成 1。$D$的对角元互为倒数，和是${\tr U=2\cos\frac\theta2}$。所以它们是$e^{-i\theta/2}$和$e^{i\theta/2}$。

次序要是反了，再用$\begin{pmatrix}0&-1\\1&0\end{pmatrix}$共轭一次，就对调过来，得到$e^{\theta s_z}$。

它在$V_j$上是对角的，对角元是各个:term[权]{id="math.representation-theory.weight"}（weight）给出的$e^{-im\theta}$，加起来就是前一式。两边乘以$e^{i\theta/2}-e^{-i\theta/2}$，中间的项前后相消，只剩首尾：

$$
\bigl(e^{i\theta/2}-e^{-i\theta/2}\bigr)\chi_j(\theta)=e^{i(2j+1)\theta/2}-e^{-i(2j+1)\theta/2}.
$$

两边除以$2i$，就是${\sin\frac\theta2\,\chi_j=\sin\frac{(2j+1)\theta}2}$，也就是后一式。

${\theta=0}$、$2\pi$时，直接代进前一式。
:::

读法：迹只看转多少度，不看绕哪根轴。

例如${\chi_{1/2}=2\cos\frac\theta2}$，${\chi_1=1+2\cos\theta}$。后一个正是[空间转动的迹](lesson:math.representation-theory.characters#thm-rotation-character)，这件事下面用得上。

特征标只和$\theta$有关，求平均时四重积分就缩成一重。

::anchor{id="thm-weyl-integral"}
**定理（外尔积分公式，Weyl integration formula）**　设$\SU(2)$上的连续函数$f$只和转角$\theta$有关，${0\le\theta\le2\pi}$。则${\int_{\SU(2)}f(U)\,\dd U=\frac1\pi\int_0^{2\pi}f(\theta)\sin^2\frac\theta2\,\dd\theta}$。

:::proof
**证明**：记${\varphi=\frac\theta2}$。四维空间的点写成$(x_1,\vb y)$，$\vb y$有三个坐标，长度记作$s$。$U$的第一个坐标是$\cos\varphi$。朝它的方向走到离球心$r$处，就有${x_1=r\cos\varphi}$，${s=r\sin\varphi}$。

被积函数只和$x_1$、$s$有关。先对$\vb y$的方向积分。长度在$s$到${s+\dd s}$之间的那些，是普通空间里薄薄的一层球壳，体积是$4\pi s^2\,\dd s$。函数在同一个球面上不变，所以三重积分缩成对$s$的一重。

再把$(x_1,s)$换成极坐标$(r,\varphi)$，${0\le\varphi\le\pi}$：

$$
\int_Bf\,\dd^4x=\int_0^1\!\!\int_0^\pi f\cdot4\pi r^2\sin^2\varphi\;r\,\dd\varphi\,\dd r=\pi\int_0^\pi f\sin^2\varphi\,\dd\varphi .
$$

${f=1}$时，它是${\frac{\pi^2}2=\lvert B\rvert}$，正好对上。除以$\lvert B\rvert$，再把$\varphi$换回$\frac\theta2$，就得要证的。
:::

读法：转角是$\theta$的那一层，是半径为$\sin\frac\theta2$的球面。层越大，占的份量越多。

有限群的特征标[两两正交](lesson:math.representation-theory.orthogonality-relations#thm-first-orthogonality)，这里也一样，而且不必搬证明。$\chi_j$是实数，分母$\sin\frac\theta2$乘两次，正好和$\sin^2\frac\theta2$约掉：

$$
\int_{\SU(2)}\overline{\chi_j}\,\chi_k\,\dd U=\frac2\pi\int_0^\pi\sin(2j+1)\varphi\,\sin(2k+1)\varphi\,\dd\varphi .
$$

${j=k}$时是 1，${j\ne k}$时是 0。弦振动里两两正交的那些正弦，就是$\SU(2)$的不可约特征标。

### 只数一根轴就够

求积分还嫌麻烦的话，有更省的办法：只看绕$z$轴，把:term[权]{id="math.representation-theory.weight"}（weight）数一遍。

::anchor{id="thm-weights-determine"}
**定理**　设$V$是$\SU(2)$的连续有限维:term[表示]{id="math.representation-theory.representation"}，$n(m)$是权$m$出现的次数。不管怎样把$V$拆成:term[不可约表示]{id="math.representation-theory.irreducible-representation"}，和$V_j$等价的都恰有${n(j)-n(j+1)}$份。所以两个这样的表示:term[等价]{id="math.representation-theory.equivalent-representations"}，当且仅当每个权出现的次数相同，也当且仅当:term[特征标]{id="math.representation-theory.character"}相同。

:::proof
**证明**：设拆出$c_k$份$V_k$。${k\ge\lvert m\rvert}$并且两者相差整数时，$V_k$里有权$m$，只出现一次。别的$V_k$里没有。所以${m\ge0}$时

$$
n(m)=c_m+c_{m+1}+c_{m+2}+\cdots .
$$

$n(j)$减去$n(j+1)$，只剩$c_j$。次数都相同，份数就都相同，两边等价。

再看特征标，${\chi_V(\theta)=\sum_mn(m)e^{-im\theta}}$。想取出某一个$n(m)$，就乘以$e^{im\theta}$，再对$\theta$在两圈上求平均。别的项都抵消，只剩它。所以特征标相同，次数就相同。
:::

读法：最高的权说出最大的那架梯子。拿走它，再看剩下的最高一级，一架一架地拿，直到拿完。

拿它看$V_1$。它的特征标和空间转动的一样，所以它就是$\C^3$上的转动。开头为了看出这件事，要凑一个行列式。现在比一比两列数就够了，不必去找对法。

## 几何图像

![上下两排表盘。上排三个，标题是三个数，j 等于 1，转满一圈，指针都回到原处。三个表盘下面标着 m 等于 1、0、负 1，粗指针都朝右。m 等于 1 的旁边一条弧顺时针绕了一整圈，m 等于负 1 的逆时针绕了一整圈，中间的没有动。下排四个，标题是四个数，j 等于二分之三，转满一圈，指针都指反。下面标着 m 等于 3/2、1/2、负 1/2、负 3/2，虚线朝右，粗指针都朝左。四条弧依次是顺时针一圈半、顺时针半圈、逆时针半圈、逆时针一圈半](turn-dials.svg)

每个表盘记一个单项式乘上的数$e^{-im\theta}$，朝右是 1。绕$z$轴转满一圈，指针走过的弧画成强调色，走了$\lvert m\rvert$圈，$m$为正时顺时针，为负时逆时针。弧越走越往外，只为了看清圈数。

整数圈，指针就回来。多出半圈，就停在正对面。

![左边是一个圆，代表四维空间里的单位球面。顶上的圆点标着 I，转 0 度，底下的圆点标着负 I，转 360 度。中间三层椭圆，从上到下标着 90 度、180 度、270 度，180 度的一层最大，另两层一样大。右边是三条曲线，横轴是转角，从 0 度到 360 度。虚线从 2 一路降到负 2，标着 1/2。标着 j = 1 的从 3 降到负 1，再回到 3。标着 3/2 的从 4 出发，上下摆动，降到负 4](sphere-and-characters.svg)

左图是$\SU(2)$，每一层是转角相同的元素。那一层其实是一个球面，画出来只剩一圈，半径照$\sin\frac\theta2$画。右图是三个:term[特征标]{id="math.representation-theory.character"}（character）。两头的高度，一个是维数，一个是维数带上转一圈的正负号。

## 例题

### 例 1　歪了的钠核

设一批钠-23 的原子核，沿$z$轴测:term[自旋]{id="physics.quantum-mechanics.spin"}都读到$\frac32\hbar$。一阵磁场使它们整批绕$y$轴转了$60^\circ$。

（1）再沿$z$轴测，四个读数的机会各是多少？（2）要是转的是$180^\circ$，写出$4\times4$的矩阵，再验一次：转两回，四个数全变号。

**为什么想到这么做**：绕$y$轴转的$4\times4$矩阵，直接去取指数很麻烦。写成多项式，只要把变量换一换，乘开就行。

**推导**：$V_{3/2}$有:term[不变内积]{id="math.representation-theory.invariant-inner-product"}（invariant inner product），乘一个倍数，使$z_2^3$的长度是 1。照它取一组正交规范基。从$z_2^3$开始往下降，每一级除以升降的系数，得到

$$
\ket{\tfrac32}=z_2^3,\quad\ket{\tfrac12}=-\sqrt3\,z_1z_2^2,\quad\ket{-\tfrac12}=\sqrt3\,z_1^2z_2,\quad\ket{-\tfrac32}=-z_1^3 .
$$

比如第一步，${\hat J_-z_2^3=-3\hbar z_1z_2^2}$，系数是$\sqrt3\,\hbar$，除下来就是$-\sqrt3z_1z_2^2$。

绕$y$轴转$\beta$。记${c=\cos\frac\beta2}$，${s=\sin\frac\beta2}$。写出$U$，再用$U^{-1}$换变量：

$$
U=e^{\beta s_y}=\begin{pmatrix}c&-s\\s&c\end{pmatrix},\qquad z_1\to c\,z_1+s\,z_2,\qquad z_2\to-s\,z_1+c\,z_2 .
$$

（1）$z_2^3$变成${(c\,z_2-s\,z_1)^3}$。照上面的基展开，四个系数是

$$
c^3,\qquad\sqrt3\,c^2s,\qquad\sqrt3\,cs^2,\qquad s^3 .
$$

机会是它们的平方。${\beta=60^\circ}$时，${c^2=\frac34}$，${s^2=\frac14}$。从最高的读数到最低的，依次是

$$
\tfrac{27}{64},\quad\tfrac{27}{64},\quad\tfrac9{64},\quad\tfrac1{64}.
$$

（2）转$180^\circ$时，${c=0}$，${s=1}$。变量就换成${z_1\to z_2}$，${z_2\to-z_1}$。四个基向量依次变成下面四个，排成列就是矩阵：

$$
\ket{-\tfrac32},\quad-\ket{-\tfrac12},\quad\ket{\tfrac12},\quad-\ket{\tfrac32},\qquad
\begin{pmatrix}0&0&0&-1\\0&0&1&0\\0&-1&0&0\\1&0&0&0\end{pmatrix}.
$$

矩阵自乘，得到$-I$。

**白话**：这四个机会，和抛三枚不均匀的硬币一样。每枚正面的机会是$\frac34$，四个数就是出三个、两个、一个、零个正面。$V_{3/2}$由两个数的三次式搭成，三次方一展开，就露出了那三份。

### 例 2　二十一个弹性数

1837 年，格林（George Green）从能量出发算弹性。晶体的弹性能是形变的二次式，形变有六个数，所以最一般的晶体要 21 个系数。把晶体转一转，21 个数就混来混去。

里面有没有几个数，怎样转都不变？线性地凑，能凑出几个？

**为什么想到这么做**：转动作用在全体二次式上，得到 21 维的:term[表示]{id="math.representation-theory.representation"}。怎样转都不变的，就是里面的$V_0$。直接去找要解一大堆方程，数:term[权]{id="math.representation-theory.weight"}（weight）只要会加法。

**推导**：形变是三阶实对称矩阵$E$，转动$R$把它变成$RER\T$。先看$E$的一次式。取${\vb w=(1,i,0)}$，绕$z$轴转$\theta$时，

$$
R\vb w=e^{-i\theta}\vb w .
$$

比如${\vb w\T E\vb w=E_{xx}-E_{yy}+2iE_{xy}}$，换变量以后就乘上$e^{-2i\theta}$，权是 2。照样配，下面六个一次式，都只乘上一个数：

| 一次式 | 权 |
| --- | --- |
| $E_{xx}-E_{yy}+2iE_{xy}$ | $2$ |
| $E_{xz}+iE_{yz}$ | $1$ |
| $E_{zz}$，${E_{xx}+E_{yy}}$ | $0$，$0$ |
| $E_{xz}-iE_{yz}$ | $-1$ |
| $E_{xx}-E_{yy}-2iE_{xy}$ | $-2$ |

二次式是两个一次式相乘，权相加。从六个里取两个，可以重复，共 21 种。按权归起来：

$$
\begin{array}{lrrrrr}
\text{权}&4&3&2&1&0\\
\text{出现的次数}&1&1&3&3&5
\end{array}
$$

比如权 2 的三种，是权 2 的配两个权 0 的，还有权 1 的自乘。负的权和正的一样多，合计${5+2\times(1+1+3+3)=21}$。

相邻两个次数相减，就是份数：

$$
\begin{array}{lrrrrr}
&V_4&V_3&V_2&V_1&V_0\\
\text{份数}&1-0&1-1&3-1&3-3&5-3
\end{array}
$$

也就是一份$V_4$，两份$V_2$，两份$V_0$，维数正好对上：

$$
21=9+5+5+1+1 .
$$

**白话**：怎样转都不变的，线性地凑，恰好能凑出两个，别的都是它们的组合。不管晶体怎样摆在仪器里，这两个数总是一样。

玻璃没有方向，它的 21 个系数自己就得怎样转都不变，所以只剩两个数可填。格林说各向同性的固体要两个弹性常数，[舒尔引理](lesson:math.representation-theory.schur-lemma)第 8 题由$1+5$推出过，这里又数出一次。

## 常见误区

- 「转一圈变号，说明半整数自旋不守转动的对称。」变号是对整个状态乘同一个数，不改变任何读数。它们守的是$\SU(2)$的乘法，一条也没有违反。不守的只是「同一个转动只配一个矩阵」。
- 「升算符是某个转动，不然怎么会把状态送到另一级？」$\hat J_+$是$\rho_*(s_x)$和$\rho_*(s_y)$配出来的，系数里有复数。$\su(2)$里只许实系数，所以没有哪个转动以它为起步的速度。它自己也不可逆，升到顶就成零，转动却总是可逆的。
- 「同样是四维，就是同一种:term[表示]{id="math.representation-theory.representation"}。」不可约的才这样。$V_{3/2}$、$V_1\oplus V_0$、$V_{1/2}\oplus V_{1/2}$都是四维的，两两不:term[等价]{id="math.representation-theory.equivalent-representations"}。
