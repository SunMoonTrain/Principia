---
id: math.representation-theory.lorentz-representations
title: |
  洛伦兹群的有限维表示
goal: |
  会用两个$\su(2)$表示标记洛伦兹群的有限维不可约表示，认出旋量、四维矢量和电磁场各是哪一个，并说明为什么除了平凡的，它们都不是酉的。
prerequisites: [math.representation-theory.lorentz-group, math.representation-theory.clebsch-gordan, physics.special-relativity.field-tensor]
minutes: 103
summary: |
  洛伦兹群的有限维不可约表示由两个自旋$(a,b)$标记，不平凡的都不酉。
status: reviewed
---

## 这一节要回答的问题

电场三个数，磁场三个数。换一个惯性系，六个数就搅在一起。原来只有电场的地方，也冒出磁场来。

能不能把六个数重新分成两组，每组三个，不管换到哪个惯性系，两组都各管各的？

## 讲解

### 六个数，分成两组

先把约定说清。这一节的惯性系（inertial frame）和换坐标的矩阵$\Lambda$，都照[洛伦兹群](lesson:math.representation-theory.lorentz-group)那一节。推进的快度（rapidity）记作$\zeta$，${\cosh\zeta=\gamma}$，${\sinh\zeta=\gamma\beta}$。磁场（magnetic field）总乘上$c$，和电场（electric field）用同一个单位。

沿$x$轴推进时，两个$x$分量不变，其余四个照[场的变换](lesson:physics.special-relativity.field-tensor#thm-field-boost)来变：

$$
\begin{aligned}
E'_y&=\cosh\zeta\,E_y-\sinh\zeta\,cB_z,&\qquad cB'_z&=\cosh\zeta\,cB_z-\sinh\zeta\,E_y,\\
E'_z&=\cosh\zeta\,E_z+\sinh\zeta\,cB_y,&\qquad cB'_y&=\cosh\zeta\,cB_y+\sinh\zeta\,E_z.
\end{aligned}
$$

电场的$y$分量，和磁场的$z$分量互相掺。另外两个也这样。两两交叉，看上去分不开。

试一个办法：电场当实部，磁场当虚部，合成一个复矢量${\vb F=\vb E+ic\vb B}$。把上面的式子配起来，得到

$$
F'_y=\cosh\zeta\,F_y+i\sinh\zeta\,F_z,\qquad F'_z=\cosh\zeta\,F_z-i\sinh\zeta\,F_y .
$$

右边只剩$\vb F$自己。原来的六个实数并成三个复数，这三个数自己管自己。

再看${\vb E-ic\vb B}$。只要把每个$i$换成$-i$，式子照样成立，它也自己管自己。两组就这样分出来了。

转动也这样分得开吗？坐标轴绕$x$轴正转$\theta$，电场和磁场都是矢量，分量一起变，所以

$$
F'_y=\cos\theta\,F_y+\sin\theta\,F_z,\qquad F'_z=\cos\theta\,F_z-\sin\theta\,F_y .
$$

它也不把两组混起来。把两对式子比一比。由[余弦、正弦的指数写法](lesson:math.complex-analysis.complex-exponential)，${\cos(i\zeta)=\cosh\zeta}$，${\sin(i\zeta)=i\sinh\zeta}$。所以推进就是取${\theta=i\zeta}$。

以前说过，推进[就像转了一个虚的角](lesson:math.representation-theory.lorentz-group#thm-sl2c-cover)。对$\vb F$来说，这不是比方，就是这样算的。

::anchor{id="def-riemann-silberstein"}
由同一处、同一刻的电场$\vb E$和磁场$\vb B$合成的复矢量${\vb F=\vb E+ic\vb B}$，叫作:term[黎曼-西尔伯斯坦矢量]{id="math.representation-theory.riemann-silberstein-vector"}（Riemann–Silberstein vector）。

读法：三个复数，装下电场和磁场的六个实数。它用粗体，和电磁场张量（electromagnetic field tensor）$F^{\mu\nu}$不是一回事，内容却一样多。

为什么这样定义：别的配法，例如${\vb E+c\vb B}$，沿$x$轴一推，就得再用到${\vb E-c\vb B}$。带上$i$，才自己管得住自己。

边界情况：各分量模的平方之和是${E^2+c^2B^2}$，转动不改变它，推进一般会改变它。不变的是不取共轭的点积：

$$
\vb F\cdot\vb F=E^2-c^2B^2+2ic\,\vb E\cdot\vb B .
$$

转动不改变点积，只用到${\cos^2\theta+\sin^2\theta=1}$。$\theta$取虚数，这个等式照样成立，所以推进也不改变它。

它的实部是[场的不变量](lesson:physics.special-relativity.field-tensor#thm-field-invariant)，虚部是那一节第 5 题的另一个。两个不变量，原来是一个复数。

### 许可系数取复数

电磁场分得开，是碰巧吗？去看推进和转动的生成元。

推进是$e^{-\zeta K_x}$，转动是$e^{-\theta L_x}$。在$\vb F$上，推进等于取${\theta=i\zeta}$。所以在那里，$K_x$的作用就是$iL_x$的作用。在另一组${\vb E-ic\vb B}$上，多一个负号，是$-iL_x$的作用。

于是有两种配法很特别。

先看${L_x+iK_x}$。它在$\vb F$上是${L_x-L_x=0}$，在另一组上是$2L_x$。换成${L_x-iK_x}$，正好反过来。每一种只管一组，不碰另一组。

可是${L_x+iK_x}$不在$\so(1,3)$里，那里只许实数系数。先把系数放宽。

::anchor{id="def-complexification"}
设$\mathfrak g$是实:term[李代数]{id="math.representation-theory.lie-algebra"}（Lie algebra）。形如${X+iY}$（${X,Y\in\mathfrak g}$）的式子全体，照${[X+iY,X'+iY']=[X,X']-[Y,Y']+i([X,Y']+[Y,X'])}$规定括号，得到的复李代数叫作$\mathfrak g$的:term[复化]{id="math.representation-theory.complexification"}（complexification），记作$\mathfrak g_{\C}$。

读法：元素还是那些元素，只是许可系数取复数。$\mathfrak g$的一组基，也是$\mathfrak g_{\C}$的一组基。

为什么这样定义：:term[表示]{id="math.representation-theory.representation"}（representation）的空间本来就是复的。$\mathfrak g$的表示$\varphi$，照${\varphi(X+iY)=\varphi(X)+i\varphi(Y)}$就管到了复化。反过来，复化的动作清楚了，$\mathfrak g$的也就清楚了。

边界情况：$\mathfrak g$里的矩阵自己可以带着$i$。例如$\SL(2,\C)$的李代数里，有$s_x$，也有$\frac12\sigma_x$。作为矩阵，后一个是$i$乘前一个。

在复化里，$\frac12\sigma_x$和$is_x$却算两个不同的元素。写在外面的$i$只是系数，不许和矩阵里的合并。

::anchor{id="thm-lorentz-algebra-splits"}
**定理**　在$\so(1,3)$的复化里，令${A_a=\frac12(L_a+iK_a)}$，${B_a=\frac12(L_a-iK_a)}$，$a$取$x$、$y$、$z$。则${[A_x,A_y]=A_z}$，${[B_x,B_y]=B_z}$，连同轮换得到的各式都成立。每个$A_a$和每个$B_b$都可交换。这六个是复化的一组基。

:::proof
**证明**：用[$\so(1,3)$的对易关系](lesson:math.representation-theory.lorentz-group#thm-lorentz-algebra)展开，

$$
\begin{aligned}
[A_x,A_y]&=\tfrac14\bigl([L_x,L_y]+i[L_x,K_y]+i[K_x,L_y]-[K_x,K_y]\bigr)\\
&=\tfrac14(L_z+iK_z+iK_z+L_z)=A_z .
\end{aligned}
$$

把$i$换成$-i$，就得${[B_x,B_y]=B_z}$。再看两份之间：

$$
\begin{aligned}
[A_x,B_y]&=\tfrac14\bigl([L_x,L_y]-i[L_x,K_y]+i[K_x,L_y]+[K_x,K_y]\bigr)\\
&=\tfrac14(L_z-iK_z+iK_z-L_z)=0 .
\end{aligned}
$$

$x$和$y$对调时，四个括号都变号，结果仍是$0$。同一根轴的转动和推进可交换，所以${[A_x,B_x]=0}$。其余的由轮换得到。

最后，${L_a=A_a+B_a}$，${K_a=-i(A_a-B_a)}$，六个配得出六个，所以是一组基。
:::

读法：里面藏着两份$\su(2)$，对易关系一模一样，彼此互不理睬。${[K_x,K_y]=-L_z}$的负号，在这里正好派上用场：它让两份之间的四项抵消干净。

要当心：拆开的是复化以后的李代数，不是群。$A_a$不是实系数配出来的，$e^{-\theta A_a}$对应不到哪一次换惯性系。$\SO^+(1,3)$也不是两个$\SU(2)$相乘，后者是:term[紧群]{id="math.representation-theory.compact-group"}（compact group），前者不是。

现在可以换一种说法。在$\vb F$上，三个$A_a$的作用都是零，只剩$B_a$那一份在管。在${\vb E-ic\vb B}$上反过来。这样分得开的，还有哪些？

### 两个数的，有两种

从最小的找起。$\SL(2,\C)$[两个对一个地盖住$\SO^+(1,3)$](lesson:math.representation-theory.lorentz-group#thm-sl2c-cover)，覆盖映射是$\Psi$。它的矩阵$A$直接乘$\C^2$的向量，就是一个:term[表示]{id="math.representation-theory.representation"}。

它还有第二种乘法，乘的是$(A\HT)^{-1}$。这也守乘法，因为取共轭转置把次序倒一次，取逆又倒回来。

$A$是空间转动时，它是酉矩阵，${(A\HT)^{-1}=A}$。所以只看转动，两种没有分别。沿$z$轴推进$\zeta$时，${A=e^{-\zeta\sigma_z/2}}$，两种就分开了：

$$
A=\begin{pmatrix}e^{-\zeta/2}&0\\0&e^{\zeta/2}\end{pmatrix},\qquad (A\HT)^{-1}=\begin{pmatrix}e^{\zeta/2}&0\\0&e^{-\zeta/2}\end{pmatrix}.
$$

一个把上面的分量压小，一个把它拉大。换一组基，能不能把两种变成一样？

不能。:term[等价]{id="math.representation-theory.equivalent-representations"}（equivalent）的表示，迹应当相同。

二阶矩阵的行列式是 1 时，取逆不改变迹。所以$(A\HT)^{-1}$的迹，正好是$A$的迹取共轭。只要找一个迹不是实数的$A$，两种就分开了。

例如${A=\begin{pmatrix}2i&0\\0&-\frac i2\end{pmatrix}}$，它的迹是$\frac32i$。换成第二种乘法，矩阵的迹是$-\frac32i$。

::anchor{id="def-weyl-spinor"}
设${A\in\SL(2,\C)}$，坐标照$\Psi(A)$变。带两个复分量$\psi$的量，照${\psi\mapsto(A\HT)^{-1}\psi}$变的，叫作左手的:term[外尔旋量]{id="math.representation-theory.weyl-spinor"}（Weyl spinor）；照${\psi\mapsto A\psi}$变的，叫作右手的外尔旋量。

读法：两种都是两个数，转动起来一模一样，推进起来一个拉一个压。

为什么叫左手、右手：把静止的粒子推得飞起来，自旋顺着运动方向的，右手的一份变大。例 2 会算到。

边界情况：$A$和$-A$给出同一个惯性系，旋量却差一个负号。所以旋量的分量只定到差一个总的正负号。

它们归哪一份$\su(2)$管？

先看右手的。转动的$L_a$，作用是$s_a$。推进的$K_a$，作用是${\frac12\sigma_a=is_a}$。代进去，$A_a$的作用是零，$B_a$的作用是$s_a$。

再看左手的。${A=e^{tX}}$时，${(A\HT)^{-1}=e^{-tX\HT}}$。在${t=0}$处求导，起步的速度就由$X$换成了$-X\HT$。

$s_a$反厄米，不变。$\frac12\sigma_a$厄米，变号，所以$K_a$的作用是$-is_a$。

这回$B_a$的作用是零，$A_a$的作用是$s_a$。所以左手归前一份管，右手归后一份管。

### 两个编号

一份给左手，一份给右手。把两种多要几个，乘起来，就得到更大的。做法和[克莱布什-戈尔丹分解](lesson:math.representation-theory.clebsch-gordan)里一样，用两组变量的多项式。

想让$\vb w$的一次式正好是右手旋量，$\vb z$的一次式正好是左手旋量。[讲自旋$j$时](lesson:math.representation-theory.su2-representations#def-spin-j-representation)已经见过，多项式里的变量，要用矩阵的逆来换。右手的矩阵是$A$，所以$\vb w$用$A^{-1}$换。左手的矩阵是$(A\HT)^{-1}$，所以$\vb z$用$A\HT$换。

::anchor{id="def-ab-representation"}
设$a$、$b$各是$0,\frac12,1,\frac32,\dots$中的一个，${\vb z=(z_1,z_2)}$，${\vb w=(w_1,w_2)}$是两组复变量。对$\vb z$是$2a$次齐次、对$\vb w$是$2b$次齐次的多项式全体，连同零多项式，记作$V_{(a,b)}$。${A\in\SL(2,\C)}$照${(A\cdot p)(\vb z,\vb w)=p(A\HT\vb z,A^{-1}\vb w)}$作用在上面，得到$(2a+1)(2b+1)$维的:term[表示]{id="math.representation-theory.representation"}（representation），叫作$(a,b)$表示。

读法：前一个编号管$\vb z$，后一个编号管$\vb w$。每组变量都像[自旋$j$的表示](lesson:math.representation-theory.su2-representations#def-spin-j-representation)那样换，只是两组换得不一样。

先拿$V_{(1/2,1/2)}$试一次。它由四个单项式张成，每组变量各出一个。沿$z$轴推进$\zeta$，两组变量换成

$$
(e^{-\zeta/2}z_1,\ e^{\zeta/2}z_2),\qquad(e^{\zeta/2}w_1,\ e^{-\zeta/2}w_2).
$$

配起来，

$$
z_1w_1\mapsto z_1w_1,\quad z_2w_2\mapsto z_2w_2,\quad z_1w_2\mapsto e^{-\zeta}z_1w_2,\quad z_2w_1\mapsto e^{\zeta}z_2w_1 .
$$

两个不动，一个乘$e^{-\zeta}$，一个乘$e^{\zeta}$。时空坐标沿$z$轴推进，也是这个样子。$x$和$y$不动。$ct+z$乘$e^{-\zeta}$，$ct-z$反过来。

这不是碰巧。标上编号，就是要给四维矢量、电磁场这些量各找一个座位。「几何图像」里的格点图，画的就是这张座位表。

再看一般的。它守乘法。先做$A'$再做$A$，两组变量依次换成

$$
A'\HT A\HT\vb z=(AA')\HT\vb z,\qquad A'^{-1}A^{-1}\vb w=(AA')^{-1}\vb w ,
$$

正是$AA'$的作用。

为什么这样定义：两份$\su(2)$互不理睬，各自挑一个自旋，合起来就是两个编号。$A_a$只动$\vb z$那一份，像在$V_a$里一样。$B_a$只动$\vb w$那一份，像在$V_b$里一样。

算一下就看得见。只看起步，两组变量改动的速度是

| | $\vb z$ | $\vb w$ |
| --- | --- | --- |
| $L_a$ | $-s_a\vb z$ | $-s_a\vb w$ |
| $K_a$ | $+is_a\vb z$ | $-is_a\vb w$ |

多项式起步的变化，随这两个速度线性地变，所以配$A_a$、$B_a$时，把速度照样配就行。

先配${A_a=\frac12(L_a+iK_a)}$。$\vb w$的两项抵消，$\vb z$剩下$-s_a\vb z$。换成${B_a=\frac12(L_a-iK_a)}$，正好反过来。

边界情况：$V_{(0,0)}$是:term[平凡表示]{id="math.representation-theory.trivial-representation"}（trivial representation）。

再看$V_{(0,1/2)}$，它由$\vb w$的一次式组成。讲自旋$\frac12$时取过一组基，写成这里的字母，是$w_2$、$-w_1$。照那里的算法，矩阵就是$A$本身，只用到行列式是 1。

所以$V_{(0,1/2)}$是右手旋量。$\vb z$那边，只是矩阵换成了$(A\HT)^{-1}$，算法一样。所以$V_{(1/2,0)}$是左手旋量。

::anchor{id="thm-ab-irreducible"}
**定理**　每个$V_{(a,b)}$都是$\SL(2,\C)$的:term[不可约表示]{id="math.representation-theory.irreducible-representation"}（irreducible representation）。编号不同的，互不:term[等价]{id="math.representation-theory.equivalent-representations"}。

:::proof
**证明**：设$W$是:term[不变子空间]{id="math.representation-theory.invariant-subspace"}（invariant subspace），不是$\{0\}$。$\SL(2,\C)$[连通](lesson:math.representation-theory.matrix-lie-groups#thm-connected-classical)，所以六个生成元的作用[都留得住$W$](lesson:math.representation-theory.su2-representations#thm-derived-representation)。$W$是复的子空间，所以$A_a$、$B_a$的作用也留得住它。

取${p\in W}$，不是零。$A_a$配出的升算符，把一个$z_1$换成$z_2$，再乘上不为零的倍数。照[$V_j$不可约的证明](lesson:math.representation-theory.su2-representations#thm-spin-j-irreducible)，升到顶，只剩$z_2^{2a}q(\vb w)$，$q$不是零。

再用$B_a$配出的升算符，得到$z_2^{2a}w_2^{2b}$的非零倍数。然后两组各自一级一级往下降，走遍全部单项式。所以${W=V_{(a,b)}}$。

等价的表示，$iA_z$的特征值相同，$iB_z$的也相同。最大的两个特征值依次是$a$和$b$，所以编号由表示定下来。
:::

::anchor{id="thm-ab-classification"}
**定理（分类）**　$\SL(2,\C)$的每个连续有限维不可约表示，都恰好和一个$V_{(a,b)}$等价。

:::proof
**证明思路**：设$V$是这样的表示。求导，再放宽到复数，$V$上就有$A_a$、$B_a$各三个算子，两组互相可交换。

先只看三个$A_a$。它们满足$\su(2)$的对易关系，所以$V$成了$\su(2)$的表示。这里要用一条没有证过的定理：[它来自$\SU(2)$的一个连续表示](lesson:math.representation-theory.su2-representations#thm-representation-not-lifted)，因为$\SU(2)$是:term[单连通]{id="math.topology.simply-connected"}（simply connected）的。那一节在这条反例后面叙述了它，没有证，这里也不证。

承认了它，$V$在这三个算子之下就[拆得到底](lesson:math.representation-theory.su2-representations#thm-su2-completely-reducible)，[每一份是一架梯子](lesson:math.representation-theory.su2-representations#thm-su2-classification)。取其中一架，编号是$a$。看它的顶：:term[权]{id="math.representation-theory.weight"}（weight）是$a$，升一次得零。$V$里这样的向量全体，连同零向量，记作$T$。

三个$B_a$和三个$A_a$可交换，所以留得住$T$。同样的道理用在$T$上，里面有一架$B_a$的梯子。它的编号记作$b$，顶上的向量记作$\vb u$。

从$\vb u$出发，用两组降算符各自往下降，得到$(2a+1)(2b+1)$个向量。六个算子在它们上面的作用，和在$V_{(a,b)}$里一样。它们张成不变子空间，$V$不可约，所以就是全部。

两边的起步速度一样，群又连通，所以两个表示等价。
:::

读法：一种量在:term[洛伦兹群]{id="math.representation-theory.lorentz-group"}（Lorentz group）下怎样变，只要有限维、又拆不开，报出两个自旋就说完了。

可约的有限维连续表示，都是这些的直和。这是定理，这里不证，后面也不用。

只做空间转动，两组变量就没有分别了。

::anchor{id="thm-restrict-to-rotations"}
**定理**　只看$\SU(2)$，$V_{(a,b)}$就是:term[张量积]{id="math.representation-theory.tensor-product-representation"}（tensor product of representations）$V_a\otimes V_b$，等价于各$V_j$恰取一份的直和，$j$从${\lvert a-b\rvert}$隔 1 取到${a+b}$。$V_{(a,b)}$能当作$\SO^+(1,3)$的表示，当且仅当${a+b}$是整数。

:::proof
**证明**：$U$是酉矩阵时，${U\HT=U^{-1}}$，两组变量都用$U^{-1}$来换。这正是两组多项式合成的$V_a\otimes V_b$，再照[三角形规则](lesson:math.representation-theory.clebsch-gordan#thm-clebsch-gordan)拆。

$-I$把四个变量都变号，作用是乘$(-1)^{2a+2b}$。能当作$\SO^+(1,3)$的表示，就得${\Psi(-I)=I}$配上单位算子，所以${a+b}$是整数。

反过来，${a+b}$是整数时，$A$和$-A$的作用一样。每个$\Lambda$恰好来自这样一对，规定它配上这一对共有的作用就行。$\Lambda$附近能连续地挑出$A$，所以这样配是连续的。
:::

读法：转满一圈是$-I$。${a+b}$是整数的，转一圈不变号。差半个的，转一圈全变号，要像旋量那样差一个正负号来理解。

### 老朋友各住哪里

四维矢量四个数，电磁场六个数。它们的编号是什么？

::anchor{id="thm-four-vector"}
**定理**　四维矢量（four-vector）的四个分量许可取复数，就组成$\SL(2,\C)$的:term[表示]{id="math.representation-theory.representation"}（representation），它:term[等价]{id="math.representation-theory.equivalent-representations"}（equivalent）于$V_{(1/2,1/2)}$。

:::proof
**证明**：四个分量写成${X=ct\,I+\vb x\cdot\boldsymbol\sigma}$，许可取复数以后，$X$是任意的二阶复矩阵。它照${X\mapsto AXA\HT}$变。

起步的速度是$S$时，$X$的速度是${SX+XS\HT}$。${S=s_a}$时，得${s_aX-Xs_a}$，这是$L_a$的作用。${S=\frac12\sigma_a=is_a}$时，得${i(s_aX+Xs_a)}$，这是$K_a$的作用。配起来，

$$
B_a:\ X\mapsto s_aX,\qquad A_a:\ X\mapsto-Xs_a .
$$

$B_a$从左边乘，动的是每一列，正是自旋$\frac12$。$A_a$从右边乘，动的是每一行，是自旋$\frac12$的:term[对偶表示]{id="math.representation-theory.dual-representation"}（dual representation），[也等价于自旋$\frac12$](lesson:math.representation-theory.clebsch-gordan#thm-invariant-pairing)。

$X$的空间是列和行的张量积，所以六个算子的作用和$V_{(1/2,1/2)}$的等价。群连通，两个表示也就等价。
:::

读法：四维矢量左边连着一个右手旋量，右边连着一个左手旋量。两份$\su(2)$互不理睬，这里一眼看得见：一个从左边乘，一个从右边乘，先后当然无所谓。

只看转动，它拆成${V_0\oplus V_1}$，四个数分成一个和三个。一个是时间，三个是空间。推进把两份连起来，所以在$\SL(2,\C)$里它拆不开。

::anchor{id="thm-field-tensor-representation"}
**定理**　电磁场的六个分量许可取复数，组成的表示等价于${V_{(1,0)}\oplus V_{(0,1)}}$。${\vb E-ic\vb B}$是$V_{(1,0)}$，${\vb E+ic\vb B}$是$V_{(0,1)}$。

:::proof
**证明**：许可取复数时，给出${\vb E+ic\vb B}$和${\vb E-ic\vb B}$，就反解得出电场和磁场。两组各自留得住，所以空间是两组的直和。

先看${\vb E+ic\vb B}$。前面对$x$轴算过，$K_x$的作用是$iL_x$的作用。坐标轴转一下，对另两根轴也成立。所以$A_a$的作用都是零，$B_a$的作用是$L_a$的作用。

三个复分量照$L_a$变，就是[$\C^3$上的转动，也就是自旋 1](lesson:math.representation-theory.su2-representations#def-spin-j-representation)。所以这一组是$V_{(0,1)}$。另一组把两份对调。
:::

开头的问题有了答案：能。两组是${\vb E+ic\vb B}$和${\vb E-ic\vb B}$，代价是要用复数。

边界情况：真实的电场、磁场都是实数，两组互为共轭，知道一组就知道另一组。所以并没有多出六个数来。

### 照一照镜子

记${P=\operatorname{diag}(1,-1,-1,-1)}$，空间翻过去。直接相乘，${PL_aP=L_a}$，${PK_aP=-K_a}$。转动不变，推进反了向。代进$A_a$、$B_a$的式子，两份$\su(2)$正好对调。

电磁场也对得上。翻过去以后，电场变号，磁场不变号，${\vb E+ic\vb B}$就成了${-(\vb E-ic\vb B)}$。两组互换了位置。

在$\SL(2,\C)$里，把$A$换成$(A\HT)^{-1}$，转动不变，推进反向。所以${P\,\Psi(A)\,P=\Psi\bigl((A\HT)^{-1}\bigr)}$。

::anchor{id="thm-parity-swaps"}
**定理**　设$\rho$是$\SL(2,\C)$在$V$上的连续有限维:term[表示]{id="math.representation-theory.representation"}（representation），$V$上有可逆的线性算子$\Pi$，对每个$A$都满足${\Pi\rho(A)\Pi^{-1}=\rho\bigl((A\HT)^{-1}\bigr)}$。如果:term[不变子空间]{id="math.representation-theory.invariant-subspace"}（invariant subspace）$W$和$V_{(a,b)}$:term[等价]{id="math.representation-theory.equivalent-representations"}（equivalent），那么$\Pi W$也是不变子空间，和$V_{(b,a)}$等价。

:::proof
**证明**：取${\vb v\in W}$。在条件里把$A$换成$(A\HT)^{-1}$，得${\rho(A)\Pi\vb v=\Pi\rho\bigl((A\HT)^{-1}\bigr)\vb v}$。右边在$\Pi W$里，所以$\Pi W$不变。

这个等式还说，$A$在$\Pi W$上做的事，就是$(A\HT)^{-1}$在原处做的事。照$(a,b)$表示的定义，这时$\vb z$用$A^{-1}$来换。另一组$\vb w$用$A\HT$来换。把两组变量的名字对调，正是$V_{(b,a)}$。
:::

读法：$\Pi$是镜子在$V$上的替身。照一次镜子，左手的成了右手的。四维矢量照完还是四维矢量，所以它不必成对出现。

照这条定理，只有左手旋量，就没有地方安放它的镜像。电子受的电磁力分不出左右，所以记电子得两份一起要。

::anchor{id="def-dirac-spinor"}
左手的:term[外尔旋量]{id="math.representation-theory.weyl-spinor"}（Weyl spinor）$\psi_L$和右手的外尔旋量$\psi_R$排成的四个复分量${\psi=(\psi_L,\psi_R)}$，换惯性系时照${\psi_L\mapsto(A\HT)^{-1}\psi_L}$、${\psi_R\mapsto A\psi_R}$变，叫作:term[狄拉克旋量]{id="math.representation-theory.dirac-spinor"}（Dirac spinor）。

读法：它的空间是${V_{(1/2,0)}\oplus V_{(0,1/2)}}$。镜子的替身，就是把$\psi_L$、$\psi_R$对调。

为什么要四个数：两个给自旋，再乘二，给左和右。边界情况：它和四维矢量都有四个分量，变法却不同。不提镜子，它拆得开，四维矢量拆不开。

1928 年，狄拉克（Paul Dirac）给电子写方程，用的正是这样四个数。方程里的质量乘在什么数上，见第 2 题。方程见[狄拉克方程](lesson:physics.quantum-field-theory.dirac-equation)。

左右和$(a,b)$的次序都是约定，各书不同。读别的书，先对这张表：

| | 左手旋量 | 右手旋量 | 四个分量的次序 |
| --- | --- | --- | --- |
| 本节 | $(\frac12,0)$ | $(0,\frac12)$ | ${(\psi_L,\psi_R)}$ |
| 佩斯金、施罗德（Peskin, Schroeder） | $(\frac12,0)$ | $(0,\frac12)$ | ${(\psi_L,\psi_R)}$ |
| 赖德（Ryder） | $(0,\frac12)$ | $(\frac12,0)$ | ${(\phi_R,\phi_L)}$ |

这张表里的几家有一条一样：把静止的粒子推得飞起来，自旋顺着运动方向时，右手的一份变大。拿不准就用它来认。还要看清矩阵换的是坐标还是粒子，两者的$\zeta$差一个负号。这里换的是坐标。

### 换哪个内积都不行

推进把旋量的一个分量拉大$e^{\zeta/2}$倍，长度不守恒。这也许只怪内积没有挑好。$\SU(2)$的:term[表示]{id="math.representation-theory.representation"}（representation），总能[挑到一个不变的内积](lesson:math.representation-theory.su2-representations#thm-su2-completely-reducible)。这里挑得到吗？

::anchor{id="thm-no-finite-unitary"}
**定理**　$\SL(2,\C)$的连续有限维:term[酉表示]{id="math.representation-theory.unitary-representation"}（unitary representation），每个元素的作用都是$I$。所以$V_{(a,b)}$里除了$V_{(0,0)}$，都没有:term[不变内积]{id="math.representation-theory.invariant-inner-product"}（invariant inner product）。$\SO^+(1,3)$的连续有限维酉表示，也都这样平凡。

:::proof
**证明**：先找一种矩阵，推进能把它里面的数任意拉长，它的特征值却一直不变。酉表示里，这样的元素只好一动不动。上三角、对角线全是$1$的正合用。

记${N_s=\begin{pmatrix}1&s\\0&1\end{pmatrix}}$，$s$是复数。取${r>0}$，${D=\begin{pmatrix}r&0\\0&\frac1r\end{pmatrix}}$，直接相乘，

$$
DN_sD^{-1}=N_{r^2s}.
$$

$D$是沿$z$轴的推进。所以${s>0}$时，全体$N_s$彼此共轭。设$\rho$是酉表示，这些$\rho(N_s)$也彼此共轭，特征多项式都相同。

让$s$趋于$0$。表示连续，$\rho(N_s)$就趋于$I$，特征多项式也趋于单位矩阵的。可是它一直没有变，所以它就是单位矩阵的，特征值全是$1$。

酉矩阵[能对角化](lesson:math.representation-theory.lie-algebras#thm-unitary-diagonalizable)。特征值全是$1$的酉矩阵只有$I$。所以${s>0}$时${\rho(N_s)=I}$。

把$D$换成$\operatorname{diag}(e^{i\varphi/2},e^{-i\varphi/2})$，右上角就乘上$e^{i\varphi}$。所以$s$是任意复数时，都有${\rho(N_s)=I}$。再用$\begin{pmatrix}0&1\\-1&0\end{pmatrix}$共轭，得到下三角的${M_s=\begin{pmatrix}1&0\\s&1\end{pmatrix}}$。它也配$I$。

最后看任意的${A=\begin{pmatrix}p&q\\u&v\end{pmatrix}}$，行列式是$1$。${u\ne0}$时，

$$
A=N_{(p-1)/u}\,M_u\,N_{(v-1)/u}.
$$

${u=0}$时，$p$不是零。先左乘$M_1$，左下角就成了$p$，再照上式写。所以${\rho(A)=I}$。

$V_{(a,b)}$不可约，每个元素都作用成$I$时，只能是一维的，就是$V_{(0,0)}$。$\SO^+(1,3)$的表示接在$\Psi$后面，就是$\SL(2,\C)$的表示，结论照搬。
:::

读法：推进能把$N_s$里的$s$任意拉大、缩小，又不改变特征值。酉矩阵经不起这样拉，只好一动不动。

这就是:term[洛伦兹群]{id="math.representation-theory.lorentz-group"}（Lorentz group）不紧才会有的事。紧的群里，元素的各次幂都有界，拉不动。

可是光有「不紧」还不够。实数的加法也组成不紧的群，${k\ne0}$时，${x\mapsto e^{ikx}}$就是它的一个不平凡的一维酉表示。那里的元素两两可交换，谁也拉不长谁。

边界情况：「有限维」去不掉。时空上平方可积的函数，照$f(\Lambda^{-1}x)$变。$\Lambda$的行列式是$1$，积分不变，内积也就不变。这是无穷维的酉表示，而且不平凡。

「连续」其实去得掉，结论照样对。只是证明要多绕几步，这里不证。

场的分量不酉，不要紧。换个惯性系，电场的大小本来就会变，没有人要求它守恒。

粒子的状态却不同。[找到它的机会](lesson:physics.quantum-mechanics.measurement)要靠内积来算，换个惯性系，机会不该变。这笔账怎样算得平，见第 8 题。

## 几何图像

![一张四行四列的格点图。横轴是 a，纵轴是 b，都从 0 到 3/2，每格半个。a 加 b 是整数的是实心圆点，否则是空心圆圈。原点标着标量，横轴上的二分之一标着左手旋量，1 标着 E − icB。纵轴上的二分之一标着右手旋量，1 标着 E + icB。a 和 b 都是二分之一处标着四维矢量。一条虚线从原点沿对角线斜着向右上，末端写着照镜子，两边对调](ab-lattice.svg)

每个格点是一个$(a,b)$表示。实心的转一圈不变号，$\SO^+(1,3)$也有。空心的转一圈变号，只有$\SL(2,\C)$才有。

虚线是镜子。照一次，格点翻到虚线另一边。虚线上的留在原处，例如四维矢量。

两个旋量隔着虚线相望，合起来是:term[狄拉克旋量]{id="math.representation-theory.dirac-spinor"}。电磁场的两组也这样相望。

## 例题

### 例 1　让电场和磁场指向同一边

带电粒子在匀强的电场和磁场里怎样飞？要是电场和磁场平行，就很好算：沿着场加速，绕着场转圈。所以先问，有没有一个惯性系，在那里两个场平行。

某处量到${\vb E=(1,2,0)}$，${c\vb B=(2,0,2)}$，用同一个单位。有没有这样的惯性系？相对现在这个，它朝哪边走，多快？那里两个场各有多大？

**为什么想到这么做**：电场和磁场平行，就是$\vb F$等于一个复数乘一个实的矢量。推进是转一个虚的角。取推进的方向为$x$轴，换用两个配好的数${F_y\pm iF_z}$，转动就只是各乘一个数。

**推导**：两个场不平行，速度的方向取成和两个场都垂直。${\vb E\times c\vb B=(4,-2,-4)}$，长度是$6$。取${\uv n=\frac13(2,-1,-2)}$为新的$x$轴，另两根轴照右手系配好。这样${F_x=0}$。

由开头的式子，沿$\uv n$推进$\zeta$时，

$$
F'_y+iF'_z=e^{\zeta}(F_y+iF_z),\qquad F'_y-iF'_z=e^{-\zeta}(F_y-iF_z).
$$

把模的平方展开，交叉项正好凑成叉积：

$$
\lvert F_y\pm iF_z\rvert^2=E^2+c^2B^2\mp2\,\lvert\vb E\times c\vb B\rvert=13\mp12 .
$$

所以两个模是$1$和$5$。推进到两个模相等：${e^\zeta=5e^{-\zeta}}$，${e^{2\zeta}=5}$。于是

$$
\beta=\tanh\zeta=\frac{e^{2\zeta}-1}{e^{2\zeta}+1}=\frac23 .
$$

为什么相等就平行？这时两个数写成$\rho e^{i\mu}$和$\rho e^{i\nu}$。反解出来，

$$
(F'_y,F'_z)=\rho\,e^{i(\mu+\nu)/2}\Bigl(\cos\frac{\mu-\nu}2,\ \sin\frac{\mu-\nu}2\Bigr).
$$

一个复数乘一个实的单位矢量，实部和虚部朝着同一根轴。

大小用不变量来求。${\vb F\cdot\vb F=(5-8)+2i\cdot2=-3+4i=(1+2i)^2}$。在新的惯性系里，$\vb F'$是$\pm(1+2i)$乘那个单位矢量。所以电场是$1$，$c$乘磁场是$2$，方向相同。

直接用场的变换核对。速度是$\frac23c\,\uv n$，代进去得${\vb E'=\frac{(5,2,4)}{3\sqrt5}}$。它的长度是$1$，$c\vb B'$正好是它的两倍。

**白话**：有这样的惯性系，它以三分之二的光速朝$\uv n$走。只要两个模都不是零，就总推得到相等。两个模有一个是零，正是${\vb F\cdot\vb F=0}$，例如一束光。那时一个是零，另一个怎样推也到不了零，两个场总是互相垂直。

### 例 2　推快了，左右就分出来

医院的 X 光管用$128$千伏的电压，把电子从静止加速到约$0.6c$。设电子的自旋一直顺着运动方向。飞起来以后，看它的:term[狄拉克旋量]{id="math.representation-theory.dirac-spinor"}（Dirac spinor）。右手的一份和左手的一份，大小的平方之比是多少？

换成斯坦福的直线加速器，电子加速到五百亿电子伏，比是多少？电子的静能（rest energy）约是$0.511$兆电子伏。

**为什么想到这么做**：先看静止时两份的比，再推起来。静止的电子没有运动方向，照镜子应当还是它自己，这里当作已知。镜子的替身把两份对调，所以静止时两份一样大。

**推导**：取$z$轴沿运动方向，自旋朝$+z$。静止时两份都只有上面的分量，大小相等，记作$u$。

设电子以快度$\zeta$朝$+z$飞。要从它静止的惯性系换过来，得朝$-z$推进。所以${A=e^{+\zeta\sigma_z/2}}$，上面的分量，大小变成

$$
\psi_R:\ e^{\zeta/2}u,\qquad\psi_L:\ e^{-\zeta/2}u .
$$

平方的比是$e^{2\zeta}$。由${\tanh\zeta=\beta}$反解，${e^{2\zeta}=\frac{1+\beta}{1-\beta}}$。${\beta=0.6}$时，比是${\frac{1.6}{0.4}=4}$。

速度很大时，用${\gamma=\cosh\zeta\approx\frac12e^\zeta}$，所以${e^{2\zeta}\approx4\gamma^2}$。五百亿电子伏对应${\gamma\approx9.8\times10^4}$，比约是$3.8\times10^{10}$。

**白话**：静止时左右各一半。在 X 光管里，已经是四比一。在大加速器里是几百亿比一，几乎只剩右手的一份。

要是自旋逆着运动方向，就反过来，左手的一份大。左右的名字就是这样来的。

## 常见误区

- 「:term[洛伦兹群]{id="math.representation-theory.lorentz-group"}（Lorentz group）就是两个$\SU(2)$相乘。」拆开的只是:term[复化]{id="math.representation-theory.complexification"}（complexification）以后的:term[李代数]{id="math.representation-theory.lie-algebra"}（Lie algebra）。两个$\SU(2)$相乘是紧的，推进却没有尽头，洛伦兹群不紧。
- 「${\vb E+ic\vb B}$和${\vb E-ic\vb B}$各有三个复数，所以电磁场有十二个实数。」真实的场，两组互为共轭，合起来还是六个。
- 「推进把右手旋量拉大，把左手旋量缩小。」要看自旋朝哪边。自旋逆着运动方向时，变大的是左手的。
