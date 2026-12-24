---
id: math.representation-theory.lie-algebras
title: |
  李代数与指数映射
goal: |
  会求矩阵李群的李代数并用对易子刻画它，再用矩阵指数从李代数回到李群。
prerequisites: [math.representation-theory.matrix-lie-groups, math.ode.matrix-exponential]
minutes: 120
summary: |
  $\mathfrak g$是群在$I$处的全部速度，$e^X$把它送回群里。
status: reviewed
---

## 这一节要回答的问题

右臂垂在身边，手心贴着腿，拇指朝前。把手臂向前平举，再水平摆到右侧，再放下来。手臂只管挥，手腕一次也不扭。

现在低头看，拇指指着右边，转了$90^\circ$。没有哪一步是绕着手臂自己转的，这$90^\circ$从哪里来？

## 讲解

### 拇指是怎样转过去的

取三根固定在房间里的轴：$x$轴向右，$y$轴向前，$z$轴向上。从轴的正方向往回看，逆时针转算正。绕三根轴转$\theta$的矩阵记作$R_x(\theta)$、$R_y(\theta)$、$R_z(\theta)$。

平举，手从下面转到前面，是绕$x$轴转$90^\circ$。摆到右侧，是绕$z$轴转$-90^\circ$。放下来，手从右边转到下面，是绕$y$轴转$90^\circ$。先做的写在右边，乘起来是

$$
\begin{pmatrix}0&0&1\\0&1&0\\-1&0&0\end{pmatrix}\begin{pmatrix}0&1&0\\-1&0&0\\0&0&1\end{pmatrix}\begin{pmatrix}1&0&0\\0&0&-1\\0&1&0\end{pmatrix}=\begin{pmatrix}0&1&0\\-1&0&0\\0&0&1\end{pmatrix}.
$$

结果正是$R_z(-90^\circ)$。手臂已经垂下，$z$轴就沿着手臂，所以多出来的是绕手臂自己转$90^\circ$。

一头一尾两步，一个绕左右的轴，一个绕前后的轴，照理抵消不了。中间隔了一步，它们却正好抵消。可见转动的先后很要紧。先后换一下差多少，得找一个小到看得清的圈来量。

### 把这一圈缩小

这一回只用$x$、$y$两根轴，每步转的角都是$\varepsilon$。头两步是绕$y$轴倒转，绕$x$轴倒转。后两步是绕$y$轴正转，绕$x$轴正转。每根轴上的角加起来都是$0$，$z$轴一次也没有碰。

角很小时，把矩阵展开：

$$
R_x(\varepsilon)=I+\varepsilon L_x+\tfrac12\varepsilon^2L_x^2+\cdots,\qquad R_y(\varepsilon)=I+\varepsilon L_y+\tfrac12\varepsilon^2L_y^2+\cdots .
$$

这里的$L_x$是$R_x(\theta)$在${\theta=0}$处的导数。$L_y$、$L_z$也这样取：

$$
L_x=\begin{pmatrix}0&0&0\\0&0&-1\\0&1&0\end{pmatrix},\quad L_y=\begin{pmatrix}0&0&1\\0&0&0\\-1&0&0\end{pmatrix},\quad L_z=\begin{pmatrix}0&-1&0\\1&0&0\\0&0&0\end{pmatrix}.
$$

四步合起来是${R_x(\varepsilon)R_y(\varepsilon)R_x(-\varepsilon)R_y(-\varepsilon)}$。含$\varepsilon$的一次项两两抵消。二次项里，$L_x^2$的系数是${\frac12+\frac12-1=0}$。$L_y^2$的也一样。

再数交叉的项。$L_xL_y$能从三对因子里取到，系数是${1-1+1=1}$。$L_yL_x$只能从中间一对里取到，系数是$-1$。所以

$$
R_x(\varepsilon)R_y(\varepsilon)R_x(-\varepsilon)R_y(-\varepsilon)=I+\varepsilon^2(L_xL_y-L_yL_x)+\cdots .
$$

把矩阵乘出来，${L_xL_y-L_yL_x=L_z}$。右边正是绕$z$轴转$\varepsilon^2$的开头几项。每步转$0.1$弧度，约$5.7^\circ$。一圈下来，绕$z$轴多转了约$0.01$弧度。

$\varepsilon^2$是边长为$\varepsilon$的小方块的面积。圈小，剩下的更小，却不是$0$。

::anchor{id="def-commutator-of-matrices"}
两个同阶方阵$X$、$Y$的:term[对易子]{id="physics.quantum-mechanics.commutator"}（commutator）是${[X,Y]=XY-YX}$。

读法：两个动作换了先后，差出来的部分。它是零矩阵，恰好就是两个矩阵可以交换。

为什么要它：绕$x$、$y$两根轴的转动，凑出了绕第三根轴的转动，凑的办法就是对易子。

$L_x$、$L_y$自己不是转动，它们是转动刚起步时的速度。下面把一个群里所有起步的速度收在一起。

### 从 $I$ 出发能往哪些方向走

::anchor{id="def-lie-algebra-of-group"}
设$G$是由$n$阶矩阵组成的:term[矩阵李群]{id="math.representation-theory.matrix-lie-group"}（matrix Lie group）。对每个实数$t$都使${e^{tX}\in G}$的$n$阶复矩阵$X$，全体记作$\mathfrak g$，叫作$G$的:term[李代数]{id="math.representation-theory.lie-algebra"}（Lie algebra）。

读法：$X$是一个方向。从$I$出发朝它匀速走，一直不离开$G$。例如前面的$L_x$，就在转动群$\SO(3)$的李代数里。

为什么要对每个$t$：只要求${e^X\in G}$太松。只有一个元素的群$\{1\}$里，${e^{2\pi i}=1}$。走完一整圈是回来了，半路却早已离开。

边界情况：只有有限个元素的群，李代数只有零矩阵。它的元素散开着，一步也走不出去。

走得弯弯曲曲，会不会比匀速走多出一些方向？不会。

::anchor{id="thm-velocity"}
**定理（起步的速度）**　设$G$是矩阵李群，李代数是$\mathfrak g$，$X$是同阶的复矩阵。则${X\in\mathfrak g}$，当且仅当$G$里有一条曲线$\gamma(t)$（${\lvert t\rvert<\delta}$），满足${\gamma(0)=I}$，在${t=0}$处可导，并且${\gamma'(0)=X}$。

读法：不管路怎样弯，在$I$处的速度都在$\mathfrak g$里。

证明里要比较矩阵的大小。取$\lVert A\rVert$为$A$把单位向量最多拉到多长。这样${\lVert I\rVert=1}$，${\lVert AB\rVert\le\lVert A\rVert\lVert B\rVert}$。一列矩阵的$\lVert A\rVert$趋于$0$，和每个元素都趋于$0$是一回事。

:::proof
**证明**：设${X\in\mathfrak g}$。取${\gamma(t)=e^{tX}}$，它在$0$处的导数是$X$。

反过来，设有这样的$\gamma$。取定实数$t$，把路分成$k$小段。$k$取得足够大，使${\lvert\frac tk\rvert<\delta}$。

记${A=\gamma(\frac tk)}$，${B=e^{tX/k}}$。两者都是$I+\frac tkX$加上一个误差，误差乘以$k$仍趋于$0$，所以

$$
k\lVert A-B\rVert\to0\qquad(k\to\infty).
$$

比较走完$k$段的结果，逐段替换：

$$
A^k-B^k=\sum_{j=0}^{k-1}A^j(A-B)B^{k-1-j}.
$$

两个矩阵的大小都不超过$1+\frac ck$，这里的$c$和$k$无关。它们的$k$次幂都不超过$e^c$，次数更低的也一样。右边有$k$项，每一项的大小都不超过$e^{2c}\lVert A-B\rVert$，所以总和趋于$0$。

而${B^k=e^{tX}}$，所以$\gamma(\frac tk)^k$收敛到$e^{tX}$。前者在$G$里，极限又可逆。由矩阵李群的定义，${e^{tX}\in G}$。$t$是任意的，所以${X\in\mathfrak g}$。
:::

白话：把弯路切碎，每次都只重复起步的那一小段，拼起来就成了匀速的直路。这里用到了群里没有洞。

### 四种做法都不出去

方向能不能相加？能不能取对易子？群里只准相乘，所以这要证。

::anchor{id="thm-lie-algebra-closed"}
**定理**　设$G$是:term[矩阵李群]{id="math.representation-theory.matrix-lie-group"}，$\mathfrak g$是它的:term[李代数]{id="math.representation-theory.lie-algebra"}，${X,Y\in\mathfrak g}$，$a$是实数，${A\in G}$。则$aX$、${X+Y}$、$AXA^{-1}$和${[X,Y]}$都在$\mathfrak g$里。

:::proof
**证明**：${e^{t(aX)}=e^{(ta)X}}$，总在$G$里，所以${aX\in\mathfrak g}$。

曲线${\gamma(t)=e^{tX}e^{tY}}$在$G$里，${\gamma(0)=I}$。由乘积的求导法则，${\gamma'(0)=X+Y}$。它是起步的速度，所以在$\mathfrak g$里。

由[矩阵指数的性质](lesson:math.ode.matrix-exponential#thm-matrix-exponential) (3)，${e^{tAXA^{-1}}=Ae^{tX}A^{-1}}$。右边三个因子都在$G$里，所以${AXA^{-1}\in\mathfrak g}$。

最后看对易子。对每个实数$t$，取${A=e^{tX}}$，得到

$$
c(t)=e^{tX}Ye^{-tX}\in\mathfrak g .
$$

前面已证$\mathfrak g$对加法、实数倍封闭，是有限维空间里的子空间。所以$\frac{c(t)-c(0)}t$也在$\mathfrak g$里。子空间由几条齐次线性方程挑出，取极限不会离开它。令${t\to0}$，得${c'(0)=XY-YX\in\mathfrak g}$。
:::

读法：$\mathfrak g$是一个实的向量空间，还多了一种运算。群里的乘法难算，到这里换成了加法和对易子。

$AXA^{-1}$是换个朝向做同一个动作，开头的谜就藏在这里。让一个人先向右转$90^\circ$，站定了，再照样平举。他是绕自己左右的轴转，在房间里看，却是绕前后的轴，方向是倒的。

要用房间的轴写出他的这次平举，就先转回原来的朝向，平举，再转过去：

$$
R_z(-90^\circ)\,R_x(90^\circ)\,R_z(-90^\circ)^{-1}=R_y(-90^\circ).
$$

用它把三步改写：

$$
R_y(90^\circ)R_z(-90^\circ)R_x(90^\circ)=R_y(90^\circ)R_y(-90^\circ)R_z(-90^\circ)=R_z(-90^\circ).
$$

平举和放下，隔着中间一步看，原来是同一根轴上的一来一回。抵消以后，只剩绕竖直的轴转的$90^\circ$。

这$90^\circ$还能看见。取手臂的长为$1$，指尖就在球面上走：从正下方到正前方，到正右方，再回到正下方。半径为$1$的球面，面积是$4\pi$。指尖圈出了八分之一，正是$\frac\pi2$，换成角度就是$90^\circ$。

前面的小圈，换个读法也看得见。竖着举一只手臂，让$x$、$y$两根轴跟着手臂一起转。同一个乘积从左往右读，就是绕这两根轴转四步，道理见例 1。前两步正转，后两步倒转，每次都是先$x$轴，后$y$轴。

这样读，转轴总和手臂垂直，手腕也不扭。指尖差不多圈出一个边长为$\varepsilon$的小方块，剩下的角约是它的面积$\varepsilon^2$。大圈、小圈都是这样，手腕不扭，剩下的角就是指尖圈出的面积。

边界情况：$\mathfrak g$只保证能乘实数，元素是复数时也一样。单位圆上的复数组成$\mathrm U(1)$，它的李代数是全体纯虚数，连同$0$。纯虚数乘上$i$成了实数，不为$0$的实数取指数，就不在圆周上了。

### 逐个算出来

群的条件是用乘法写的，不好解。换成起步的速度，就变成一次的条件。

::anchor{id="thm-classical-lie-algebras"}
**定理**　$\GL(n,\C)$的:term[李代数]{id="math.representation-theory.lie-algebra"}$\mathfrak{gl}(n,\C)$是全体$n$阶复矩阵。:term[特殊线性群]{id="math.representation-theory.special-linear-group"}（special linear group）$\SL(n,\C)$的$\mathfrak{sl}(n,\C)$由迹（trace）为$0$的组成。$\GL(n,\R)$、$\SL(n,\R)$的，再要求元素是实数。$\mathrm O(n)$、$\SO(n)$的都是$\so(n)$，由满足${X\T=-X}$的实矩阵组成；$\mathrm U(n)$的$\mathfrak u(n)$由满足${X\HT=-X}$的复矩阵组成，$\SU(n)$的$\su(n)$再要求迹为$0$。

把它们都看成实的向量空间，维数如下。

| 李代数 | 实的维数 |
| --- | --- |
| $\mathfrak{gl}(n,\R)$，$\mathfrak{gl}(n,\C)$ | $n^2$，$2n^2$ |
| $\mathfrak{sl}(n,\R)$，$\mathfrak{sl}(n,\C)$ | ${n^2-1}$，${2n^2-2}$ |
| $\so(n)$ | $\frac{n(n-1)}2$ |
| $\mathfrak u(n)$，$\su(n)$ | $n^2$，${n^2-1}$ |

:::proof
**证明**：每一条都用同一招。群的等式对每个$t$成立，在${t=0}$处求导，就得到$X$的条件。反过来，再由条件验证$e^{tX}$在群里。

$e^{tX}$总可逆，所以$\mathfrak{gl}(n,\C)$是全体。由实矩阵组成的群，$e^{tX}$总是实的，求导就知道$X$是实的。反过来，实矩阵的指数是实的。

迹的一条，用${\det e^{tX}=e^{t\tr X}}$，见[矩阵指数](lesson:math.ode.matrix-exponential)第 5 题。它恒为$1$，恰好就是${\tr X=0}$。

再看:term[正交群]{id="math.representation-theory.orthogonal-group"}（orthogonal group）。对${(e^{tX})\T e^{tX}=I}$求导，得${X\T+X=0}$。反过来，${X\T=-X}$时，${(e^{tX})\T=e^{tX\T}=e^{-tX}}$，正是$e^{tX}$的逆。

反对称矩阵的对角元都是$0$，迹也是$0$，行列式自动是$1$。可见$\mathrm O(n)$和$\SO(n)$有同一个李代数。:term[酉群]{id="math.representation-theory.unitary-group"}（unitary group）把转置换成共轭转置，$\SU(n)$再添上迹的一条。

维数直接数。反对称矩阵由对角线以上的数定下。${X\HT=-X}$的矩阵，对角元的实部都是$0$，共剩$n$个实数。

它的对角线以上，有$\frac{n(n-1)}2$个随便取的复数，合起来是$n^2$个实数。它的迹实部本来就是$0$，所以${\tr X=0}$只去掉一维。
:::

读法：「长度不变」是一条二次的条件，不好直接解。它化成了「反对称」，一眼就能写出全部的解。

速度和位置是两回事。$L_x$在$\so(3)$里，可是它的第一列是零，行列式是$0$，自己不是转动。

### 只看运算，不看矩阵

$\so(3)$的元素能写成${aL_x+bL_y+cL_z}$，由三个数定下。直接相乘，得到

$$
[L_x,L_y]=L_z,\qquad[L_y,L_z]=L_x,\qquad[L_z,L_x]=L_y .
$$

有了这三条，再也不用写矩阵，照着展开就行。$(a_1,b_1,c_1)$和$(a_2,b_2,c_2)$的:term[对易子]{id="physics.quantum-mechanics.commutator"}（commutator）是

$$
(b_1c_2-c_1b_2,\ c_1a_2-a_1c_2,\ a_1b_2-b_1a_2).
$$

学过空间几何的人认得，它就是:term[叉积]{id="math.linear-algebra.cross-product"}（cross product），见[叉积](lesson:math.linear-algebra.cross-product#def-cross-product)。三维空间配上叉积，和三阶实反对称矩阵配上对易子，是同一套运算。值得把这套运算单独立出来。

::anchor{id="def-lie-algebra"}
设$V$是实向量空间，每一对元素$u$、$v$都配有$V$的一个元素$[u,v]$，叫作它们的括号。如果括号对两个变量都是线性的，${[u,u]=0}$，并且${[u,[v,w]]+[v,[w,u]]+[w,[u,v]]=0}$，那么$V$连同这个括号叫作:term[李代数]{id="math.representation-theory.lie-algebra"}（Lie algebra）。数取复数时叫复李代数。

最后一条叫:term[雅可比恒等式]{id="physics.analytical-mechanics.jacobi-identity"}（Jacobi identity）。把${[u+v,u+v]=0}$展开，还得到${[u,v]=-[v,u]}$。

前面由:term[矩阵李群]{id="math.representation-theory.matrix-lie-group"}得来的$\mathfrak g$配上对易子，满足这个定义，两处的名字不冲突。前两条一眼可见。雅可比恒等式把三个双重的对易子写开，一共 12 项。$XYZ$的六种次序，每种都是一正一负，正好消完。

为什么要最后一条：把它移项，写成

$$
[u,[v,w]]=[[u,v],w]+[v,[u,w]] .
$$

这和乘积的求导法则一个样。「和$u$作括号」碰上一个括号时，先作用在前一个上，再作用在后一个上，两份相加。

反例：把括号换成矩阵的乘法就不行。$L_x$乘自己，得到的不是零矩阵，而且是对称的，已经不在$\so(3)$里。

它起初叫无穷小群。「李代数」这个名字，是外尔（Hermann Weyl）1934 年提出来的。微分几何里的:term[李括号]{id="math.differential-geometry.lie-bracket"}（Lie bracket）也满足这几条，只是元素换成了:term[向量场]{id="math.differential-geometry.vector-field"}（vector field）。

### 走一个单位时间

::anchor{id="def-one-parameter-subgroup"}
设$G$是:term[矩阵李群]{id="math.representation-theory.matrix-lie-group"}。连续的映射${F:\R\to G}$对所有实数$s$、$t$都满足${F(s+t)=F(s)F(t)}$时，叫作$G$的:term[单参数子群]{id="math.representation-theory.one-parameter-subgroup"}（one-parameter subgroup）。

读法：先走$t$再走$s$，等于一口气走$s+t$，这就是匀速。${X\in\mathfrak g}$时，$e^{tX}$是单参数子群。反过来，单参数子群都是这个样子，证明见第 5 题。

边界情况：它说的是整个映射，不只是走过的那些矩阵。$R_z(t)$和$R_z(2t)$走的是同一个圆，快慢不同，算两个单参数子群。

::anchor{id="def-exponential-map"}
设$G$是矩阵李群，$\mathfrak g$是它的:term[李代数]{id="math.representation-theory.lie-algebra"}。把${X\in\mathfrak g}$送到${e^X\in G}$的映射，叫作$G$的:term[指数映射]{id="math.representation-theory.exponential-map"}（exponential map）。

读法：朝$X$的方向匀速走一个单位时间，看停在哪里。$X$既说了方向，也说了快慢。

为什么要它：$\mathfrak g$是平直的，好算。指数映射把在那里算好的，搬回弯弯的群里。

它不必是一一对应。转$0^\circ$和转$360^\circ$停在同一处，${e^{2\pi L_z}=I}$。微分几何里也有:term[指数映射]{id="math.differential-geometry.exponential-map"}（exponential map），是沿:term[测地线]{id="math.differential-geometry.geodesic"}（geodesic）走一个单位时间。名字相同，定义不同。

走得近的时候，没有重复的麻烦。

::anchor{id="thm-exponential-local"}
**定理（近处一一对应）**　设$G$是矩阵李群，李代数是$\mathfrak g$。则$\mathfrak g$里有一个含$O$的开集$U$，$G$里有一个含$I$的开集$V$，使指数映射是$U$到$V$的同胚（homeomorphism）。

:::proof
**证明思路**：先不管群。${\lVert A-I\rVert<1}$时，令

$$
\log A=(A-I)-\frac{(A-I)^2}2+\frac{(A-I)^3}3-\cdots .
$$

级数收敛。里面全是同一个矩阵的幂，彼此可以交换，所以数的恒等式照样能用：${e^{\log A}=A}$，而${\lVert X\rVert<\ln2}$时${\log e^X=X}$。两个级数在稍小的球里一致收敛，所以来回都连续。

还要证一件事：群里足够靠近$I$的矩阵，对数都在$\mathfrak g$里。对$\SO(n)$一看便知。$A$是实的，$\log A$也是。把${A\T=A^{-1}}$两边取对数，得${(\log A)\T=-\log A}$，所以它反对称。

一般的$G$用反证法，先说想干什么。对数不在$\mathfrak g$里的元素，先拿$\mathfrak g$里的指数去消，消到剩下的最小。然后看剩下的朝哪个方向。要是这个方向也在$\mathfrak g$里，就还能再消掉一点，和已经最小矛盾。

假如$G$里有一列${A_m\to I}$，它们的对数都不在$\mathfrak g$里。绕着零矩阵，在$\mathfrak g$里取一个小闭球。在球里挑$X_m$，使下面的$Y_m$大小最小：

$$
Y_m=\log(e^{-X_m}A_m).
$$

闭球是紧的，所以挑得到。拿零矩阵来比，$Y_m$不比$\log A_m$大。所以${Y_m\to O}$，于是${X_m\to O}$。$Y_m$也不是零矩阵，不然$\log A_m$就等于$X_m$，在李代数里了。

看$Y_m$的方向。取一个子列，使$\frac{Y_m}{\lVert Y_m\rVert}$收敛到某个$Y$。对任意实数$t$，取整数$k_m$，使${k_mY_m\to tY}$。

$e^{Y_m}$是群里两个元素之积，它的$k_m$次幂也在群里，收敛到$e^{tY}$。群里没有洞，所以$e^{tY}$也在群里。这就是说${Y\in\mathfrak g}$。

现在再消一点。记${h_m=\lVert Y_m\rVert}$，把$X_m$换成${X_m+h_mY}$。$m$足够大时，它还在球里。原来有${A_m=e^{X_m}e^{Y_m}}$，所以剩下的是

$$
e^{-(X_m+h_mY)}e^{X_m}e^{Y_m}=I+Y_m-h_mY+\cdots .
$$

省略的部分，大小不超过$h_m(\lVert X_m\rVert+h_m)$的常数倍。$X_m$、$Y_m$都越来越小，所以括号里的数趋于$0$。可见省略的部分除以$h_m$，也趋于$0$。

由$Y$的取法，${Y_m-h_mY}$除以$h_m$同样如此。所以$m$足够大时，剩下的对数比$Y_m$更小，和它已经最小矛盾。

于是取一个足够小的${r<\frac12}$。$G$里满足${\lVert A-I\rVert<r}$的元素全体，记作$V$。它们的对数全体记作$U$。

由$\log$的级数，这些对数的大小都小于$\ln2$。所以$U$里的，正好是$\mathfrak g$里满足下面两条的$X$：

$$
\lVert X\rVert<\ln2,\qquad\lVert e^X-I\rVert<r .
$$

两条都是严格的不等式，所以$U$是开集。
:::

读法：在$I$附近，弯弯的群和平直的$\mathfrak g$可以逐点对上。取$\mathfrak g$的一组基，几个系数就是$I$附近的坐标。

::anchor{id="def-lie-group-dimension"}
设$G$是矩阵李群，$\mathfrak g$是它的李代数。实向量空间$\mathfrak g$的维数，叫作$G$的维数（dimension），记作$\dim G$。

它和[矩阵李群](lesson:math.representation-theory.matrix-lie-groups#def-dimension-near-identity)里的维数是同一个数。那里要求$I$附近和$\R^d$的原点附近同胚。这里取${d=\dim\mathfrak g}$，近处一一对应正好说明这一点。所以每个矩阵李群都有维数。

为什么改用这个说法：群的条件重不重复，不容易看出来。李代数是线性方程组的解空间，维数一算便知。一般的$\SU(n)$在那里还欠一个说明，现在由$\su(n)$补上，正是$n^2-1$维。

边界情况：元素是复数的群，也照实数算。$\GL(n,\C)$是$2n^2$维。$\SL(n,\C)$少两维，因为迹的实部、虚部各是一个条件。

### 一口气走不走得到

远处的元素，能不能从$I$匀速走到？先看酉矩阵。它总能对角化，这在[复内积空间、厄米矩阵与酉矩阵](lesson:math.linear-algebra.hermitian-unitary)第 7 题里只提过，现在补上证明。

::anchor{id="thm-unitary-diagonalizable"}
**定理**　设$U$是$n$阶酉矩阵（unitary matrix）。则有$n$阶酉矩阵$P$和实数$\theta_1,\dots,\theta_n$，使${U=P\operatorname{diag}(e^{i\theta_1},\dots,e^{i\theta_n})P\HT}$。

读法：总能换一组互相垂直的方向来看。在每个方向上，酉矩阵只是乘一个单位圆上的数。

:::proof
**证明**：对$n$归纳，${n=1}$时显然。复矩阵总有特征值（eigenvalue）。取单位特征向量$\vb u$，${U\vb u=\lambda\vb u}$。$U$不改变长度，所以${\lvert\lambda\rvert=1}$。

设$\vb x$和$\vb u$正交。酉矩阵保持内积，所以$U\vb x$和$U\vb u$正交。后者是$\vb u$的倍数，所以$U\vb x$也和$\vb u$正交。可见$U$把$\vb u$的正交补送回自己。

在正交补里取正交规范基，$U$在那里是$n-1$阶的酉矩阵。由归纳假设，那里有$n-1$个两两正交的单位特征向量。连同$\vb u$排成各列，就是$P$。
:::

::anchor{id="thm-exponential-surjective"}
**定理**　$\mathrm U(n)$、$\SU(n)$、$\SO(n)$的:term[指数映射]{id="math.representation-theory.exponential-map"}（exponential map）都是满射。

:::proof
**证明**：先看$\mathrm U(n)$。把$U$照上面对角化，取${X=P\operatorname{diag}(i\theta_1,\dots,i\theta_n)P\HT}$。这时${X\HT=-X}$，${e^X=U}$。

再看$\SU(n)$。行列式是$1$，所以各个角之和是$2\pi$的整数倍。从$\theta_1$里减去这个数。$e^{i\theta_1}$不变，各角之和却成了$0$，于是${\tr X=0}$。

最后看$\SO(n)$。实正交矩阵$A$也是酉矩阵。不是实数的特征值，和它的共轭成对出现。

设特征向量是${\vb p+i\vb q}$，它和${\vb p-i\vb q}$属于不同的特征值，互相正交。把两者的内积写开，

$$
0=\lvert\vb p\rvert^2-\lvert\vb q\rvert^2-2i\,\vb p\cdot\vb q .
$$

实部、虚部都是$0$，所以$\vb p$、$\vb q$长度相等，互相垂直。在它们张成的平面里，$A$就是转一个角。

拆去这些平面，剩下的特征值是$1$和$-1$。行列式是$1$，所以$-1$有偶数个，两两配成转$180^\circ$的平面。

于是换一组正交规范基，$A$就是在几个互相垂直的平面里各转一个角。每一块转动都是二阶反对称矩阵的指数，沿对角线拼起来，仍是反对称矩阵的指数。
:::

读法：不管多复杂的转动，都能从不动开始，匀速地转到。

这三个群都紧、都连通。一般地，紧而连通的:term[矩阵李群]{id="math.representation-theory.matrix-lie-group"}，指数映射都是满射，这是定理，这里不证。

去掉「紧」，单凭连通够不够？

::anchor{id="thm-sl2-not-exponential"}
**定理**　设$X$是迹为$0$的二阶实矩阵，则${\tr e^X\ge-2}$。所以$\begin{pmatrix}-2&0\\0&-\frac12\end{pmatrix}$虽然在$\SL(2,\R)$里，却不是$\mathfrak{sl}(2,\R)$里任何元素的指数。

:::proof
**证明**：写$X=\begin{pmatrix}a&b\\c&-a\end{pmatrix}$，直接相乘得${X^2=\delta I}$，${\delta=a^2+bc}$。记${\cosh u=\frac{e^u+e^{-u}}2}$，${\sinh u=\frac{e^u-e^{-u}}2}$，叫作:term[双曲余弦]{id="math.calculus.hyperbolic-cosine"}（hyperbolic cosine）和:term[双曲正弦]{id="math.calculus.hyperbolic-sine"}（hyperbolic sine）。

两个正数乘积是$1$，平均数就不小于$1$，所以${\cosh u\ge1}$。指数的级数按奇偶分开，

$$
e^X=\begin{cases}\cosh\sqrt\delta\,I+\dfrac{\sinh\sqrt\delta}{\sqrt\delta}X&(\delta>0),\\[2mm]I+X&(\delta=0),\\[1mm]\cos\sqrt{-\delta}\,I+\dfrac{\sin\sqrt{-\delta}}{\sqrt{-\delta}}X&(\delta<0).\end{cases}
$$

$X$的迹是$0$，所以$e^X$的迹依次是

$$
2\cosh\sqrt\delta,\qquad2,\qquad2\cos\sqrt{-\delta},
$$

都不小于$-2$。题中的矩阵行列式是$1$，迹是${-\frac52<-2}$。
:::

读法：$\SL(2,\R)$是:term[特殊线性群]{id="math.representation-theory.special-linear-group"}，它[连通](lesson:math.representation-theory.matrix-lie-groups#thm-connected-classical)。所以有路走到那个矩阵，只是没有匀速的路。

一程走不到，多走几程就行。

::anchor{id="thm-generated-by-exponentials"}
**定理**　设矩阵李群$G$连通，李代数是$\mathfrak g$。则$G$的每个元素都是有限个指数之积${e^{X_1}e^{X_2}\cdots e^{X_k}}$，其中${X_j\in\mathfrak g}$。

:::proof
**证明**：这样的乘积全体记作$H$。乘积的乘积、乘积的逆还是这样的乘积，所以$H$是$G$的子群。

近处一一对应的那个开集$V$在$H$里。任取${h\in H}$，$hV$是含$h$的开集。它也在$H$里，所以$H$是开集。

它的每个陪集$AH$由左乘$A$搬过去，也是开集。$H$以外的部分是别的陪集之并，还是开集。

这样$G$就被分成两个不相交的开集。$G$连通，其中一个就得是空的。$H$里有$I$，所以${H=G}$。
:::

读法：在连通的群里，知道了$\mathfrak g$，乘一乘就得到全部元素。边界情况：$G$不连通时，这样乘出来的正好是:term[单位元分支]{id="math.representation-theory.identity-component"}（identity component）。

理由是这样。取乘积$e^{sX_1}\cdots e^{sX_k}$，让${0\le s\le1}$慢慢变大。它从$I$出发，一路都在$G$里，是一条道路。所以乘出来的都在单位元分支里。

反过来，证明里的$H$和它以外的部分都是开集，那一步没有用到$G$连通。单位元分支是连通的，不能被它们分成两半，所以整个落在$H$里。

### 先后次序全写在对易子里

两个指数相乘，指数能不能相加？两个矩阵能交换时可以。不能交换时差多少？把$e^Xe^Y$展开到二次，再取对数：

$$
\log(e^Xe^Y)=X+Y+\frac{X^2+2XY+Y^2}2-\frac{(X+Y)^2}2+\cdots .
$$

二次项里的$X^2$、$Y^2$都消掉了，留下的是$\frac12(XY-YX)$，恰好是:term[对易子]{id="physics.quantum-mechanics.commutator"}（commutator）的一半。再往后也是这样。

::anchor{id="thm-bch"}
**定理（:term[贝克-坎贝尔-豪斯多夫公式]{id="math.representation-theory.bch-formula"}，Baker–Campbell–Hausdorff formula）**　对取定的阶数$n$，有${r>0}$，使$n$阶复矩阵$X$、$Y$的大小都不超过$r$时，${e^Xe^Y=e^Z}$，${Z=X+Y+\frac12[X,Y]+\frac1{12}[X,[X,Y]]+\frac1{12}[Y,[Y,X]]+\cdots}$。级数收敛，二次以上的每一项，都由$X$、$Y$反复取对易子、乘有理数、相加得到。

这是定理，这里不证，只验了二次项。

读法：在$I$附近，群里怎样相乘，全由李代数里的加法和对易子决定。两个矩阵能交换时，对易子全是$O$，就回到${e^Xe^Y=e^{X+Y}}$。

边界情况：$X$、$Y$大的时候，级数可以不收敛，乘积也可以不是李代数里任何元素的指数。

用它回头看四步的小圈，对随便哪个群都有

$$
e^{\varepsilon X}e^{\varepsilon Y}e^{-\varepsilon X}e^{-\varepsilon Y}=e^{\varepsilon^2[X,Y]+\cdots},
$$

省略的是$\varepsilon$的三次以上的项。前面转动的那一次，不过是其中一例。

### 同态也有速度

把一个群的乘法照搬到另一个群，靠的是同态（homomorphism）。群能照搬，起步的速度也应该能照搬。

::anchor{id="def-lie-algebra-homomorphism"}
设$\mathfrak g$、$\mathfrak h$是:term[李代数]{id="math.representation-theory.lie-algebra"}。线性映射${\varphi:\mathfrak g\to\mathfrak h}$对所有$X$、$Y$都满足${\varphi([X,Y])=[\varphi(X),\varphi(Y)]}$时，叫作:term[李代数同态]{id="math.representation-theory.lie-algebra-homomorphism"}（Lie algebra homomorphism）。它又是双射时，说两个李代数同构（isomorphic）。

读法：先取括号再搬过去，和搬过去再取括号，结果一样。前面把$\so(3)$换成三维空间配叉积，就是一个同构。

反例：$\so(3)$里每个矩阵乘$2$，是线性映射，却不守括号。先取括号再乘，得到$2[X,Y]$。先乘再取括号，得到的是$4[X,Y]$。

::anchor{id="thm-derived-homomorphism"}
**定理（同态的导数）**　设$G$、$H$是:term[矩阵李群]{id="math.representation-theory.matrix-lie-group"}，李代数是$\mathfrak g$、$\mathfrak h$，${\Phi:G\to H}$是连续的同态。则恰有一个线性映射${\varphi:\mathfrak g\to\mathfrak h}$，使${\Phi(e^X)=e^{\varphi(X)}}$对每个${X\in\mathfrak g}$成立，它是李代数同态。$G$连通时，$\Phi$由$\varphi$定下来。

:::proof
**证明**：取定${X\in\mathfrak g}$。$\Phi(e^{tX})$是$H$的:term[单参数子群]{id="math.representation-theory.one-parameter-subgroup"}（one-parameter subgroup）。由第 5 题，恰有一个矩阵$X'$，使它等于$e^{tX'}$。它总在$H$里，所以${X'\in\mathfrak h}$。

令${\varphi(X)=X'}$，这就是$\Phi(e^{tX})$在${t=0}$处的导数。满足要求的线性映射，导数也只能是它，所以至多一个。

再证它是线性的。把$t$换成$at$，得${\varphi(aX)=a\varphi(X)}$。相加的一条，用起步速度那个定理的证明。对每个实数$t$，

$$
\bigl(e^{tX/k}e^{tY/k}\bigr)^k\to e^{t(X+Y)}\qquad(k\to\infty).
$$

两边作用$\Phi$。它连续，又守乘法，所以

$$
\bigl(e^{t\varphi(X)/k}e^{t\varphi(Y)/k}\bigr)^k\to\Phi(e^{t(X+Y)})=e^{t\varphi(X+Y)}.
$$

左边同理也趋于$e^{t(\varphi(X)+\varphi(Y))}$。两者在${t=0}$处的导数相等，就是${\varphi(X+Y)=\varphi(X)+\varphi(Y)}$。

最后看括号。对${e^{sX}e^{tY}e^{-sX}}$作用$\Phi$，再在${t=0}$处求导，得

$$
\varphi(e^{sX}Ye^{-sX})=e^{s\varphi(X)}\varphi(Y)e^{-s\varphi(X)} .
$$

有限维空间上的线性映射连续，可以和求导交换。两边在${s=0}$处对$s$求导，就是${\varphi([X,Y])=[\varphi(X),\varphi(Y)]}$。

$G$连通时，每个元素是有限个指数之积。$\Phi$在指数上的值由$\varphi$给出，所以$\Phi$就定了。
:::

读法：连续的同态，沿每条$e^{tX}$都自动可导。在连通的群上，它怎样走，由起步的那一刻说了算。

行列式就是一个例子，它是$\GL(n,\C)$到非零复数乘法群的同态。它的导数是迹，定理里的式子正是${\det e^X=e^{\tr X}}$。

边界情况：反过来不一定行。给了李代数同态，未必有群的同态和它对应，[SU(2) 的不可约表示](lesson:math.representation-theory.su2-representations)里会碰到这样的例子。

## 几何图像

![四幅小图从左到右排开，每幅里一个圆点是肩膀，粗线是右臂，强调色的箭头是拇指。第一幅手臂垂着，箭头斜着指向右上方，下面写着「拇指朝前」。第二幅手臂斜着伸向右上方，箭头朝上，写着「拇指朝上」。第三幅手臂水平向右，箭头朝上，写着「拇指朝上」。第四幅手臂又垂着，箭头朝右，写着「拇指朝右」。四幅之间的箭头依次写着「向前平举」「摆到右侧」「放下来」](thumb-loop.svg)

这是从身后看，画成斜着往右上方的，都是朝前。每一步里拇指和手臂都一起转，手腕没有扭。头尾两幅手臂一样，拇指却不一样。

![左图是一个圆，写着「圆：群」，圆最右边的圆点标着 I，过它有一条竖直的切线，写着「切线：李代数」。切线上从 I 往上有一支强调色箭头，标着 X。圆上从 I 逆时针走一段同样长的强调色弧，停在标着 e 的 X 次方的圆点。右图是一辆车走过的四段弧，写着「车头一直大致朝右」。第 1、2 段从写着「出发」的圆点往右开，第 3、4 段用强调色画，往左倒，停在写着「停下」的圆点。它在出发点的正上方，两点之间标着 0.4 米](tangent-and-parking.svg)

左图里的群是平面转动，是一个圆，它的:term[李代数]{id="math.representation-theory.lie-algebra"}（Lie algebra）是$I$处的切线。$X$在切线上走多长，$e^X$就在圆上走多长。切线没有尽头，圆却只有一圈，所以走远了会重复。

右图是例 1 的车，画的是后轴中点走过的路。走完四段，它没有回到出发的地方。缺的那一口，差不多就是:term[对易子]{id="physics.quantum-mechanics.commutator"}（commutator）。

## 例题

### 例 1　停进路边的车位

车轮不能往旁边滑，车却能停进路边的车位，往旁边挪过去。设一辆车方向盘打死时，后轴中点走半径 5 米的弧，也可以停着打方向。它前面只有 2 米的余地。

向左打死往前开 1 米，向右打死往前开 1 米。再向左打死往后倒 1 米，向右打死往后倒 1 米。车最后往哪边挪了多少？

**为什么想到这么做**：车的位置和朝向是平面的一个刚体运动，它们组成[刚体运动群](lesson:math.representation-theory.matrix-lie-groups#def-euclidean-group)。每一步都是匀速的，是一个指数。四步正好是两个动作各一来一回，要看的就是:term[对易子]{id="physics.quantum-mechanics.commutator"}。[向量场的流与李括号](lesson:math.differential-geometry.vector-fields-flows)例 2 也讲侧方停车，用的是:term[向量场]{id="math.differential-geometry.vector-field"}，这里只用三阶矩阵。

**推导**：出发时取车头方向为$x$轴，车的左边为$y$轴。直着开和原地转，起步的速度分别是

$$
D=\begin{pmatrix}0&0&1\\0&0&0\\0&0&0\end{pmatrix},\qquad T=\begin{pmatrix}0&-1&0\\1&0&0\\0&0&0\end{pmatrix}.
$$

直接相乘，

$$
[T,D]=\begin{pmatrix}0&0&0\\0&0&1\\0&0&0\end{pmatrix}=S .
$$

$S$是往左边平移的速度，正是车自己做不出的那一种。

方向盘向左打死，每开 1 米，车头左转$\frac15$弧度，速度是${P=D+\frac15T}$。向右打死，是${Q=D-\frac15T}$。展开时，和自己的对易子都是$O$，

$$
[P,Q]=-\frac15[D,T]+\frac15[T,D]=\frac25S .
$$

车按自己的车头走，不按地上的轴走。车已经走到$M$时，再照自己的样子走一步$e^{aX}$，在地上看是$Me^{aX}M^{-1}$。接在$M$后面，就是${Me^{aX}M^{-1}M=Me^{aX}}$，所以后做的一步乘在右边。四步各长$a$米，合起来是

$$
e^{aP}e^{aQ}e^{-aP}e^{-aQ}=I+a^2[P,Q]+\cdots=I+\frac{2a^2}5S+\cdots .
$$

${a=1}$时，车往左挪了约$0.4$米。把四个矩阵精确地乘出来，是往左$0.399$米，前后一点不差。车头左右各转了两次，角度相加是$0$，也回到了原来的朝向。

**白话**：只会往前、往后、拐弯的车，靠先后次序换来了往旁边走。挪出的距离大致和$a^2$成正比。每一步缩短一半，挪出的只剩约四分之一，所以车位越短越难停。这里的车是理想的，轮子一点不打滑。

### 例 2　四个滚筒中间的一滴

1934 年，泰勒（G. I. Taylor）研究一种液体的小滴在另一种液体里怎样被拉散，比较了两种流动。一种在四个滚筒中间，往一个方向拉，往垂直的方向压。另一种是一层一层错开，叫剪切（shear）。

设一小滴染料放在正中间，随液体一起走，不计表面张力。时间以秒计，附近的液体按${\vb x'=X\vb x}$流动，两种流动的$X$分别是

$$
X_1=\begin{pmatrix}1&0\\0&-1\end{pmatrix},\qquad X_2=\begin{pmatrix}0&2\\0&0\end{pmatrix}.
$$

（1）液体压不缩，流动不改变面积。$X$要满足什么？

（2）圆的一滴，2 秒后、5 秒后，长轴是短轴的多少倍？

（3）有没有一个实的$X$，液体照它流动，恰好在 1 秒里把每一点$(x,y)$送到$(-2x,-\frac12y)$？

**为什么想到这么做**：流动不随时间变，$t$秒后的位置就是$e^{tX}\vb x$。面积不变，说的是$e^{tX}$的行列式一直是$1$。所以这些流动的$X$，正好组成一个:term[李代数]{id="math.representation-theory.lie-algebra"}。

**推导**：（1）${\det e^{tX}=1}$对每个$t$成立，也就是${\tr X=0}$。所以$X$在$\mathfrak{sl}(2,\R)$里，它是三维的。

（2）先看拉的一种。一个方向乘$e^t$，另一个方向乘$e^{-t}$，长短轴之比是$e^{2t}$。

再看剪切。${X_2^2=O}$，所以$t$秒后的矩阵是

$$
M=e^{tX_2}=I+tX_2=\begin{pmatrix}1&2t\\0&1\end{pmatrix}.
$$

单位向量$\vb x$变成的长度，平方是${\vb x\cdot M\T M\vb x}$。由[谱定理](lesson:math.linear-algebra.spectral-theorem#thm-spectral)（spectral theorem），最大、最小值是$M\T M$的两个特征值。它们的乘积是$1$，记作$\sigma^2$和$\frac1{\sigma^2}$。$M\T M$的迹给出

$$
\sigma^2+\frac1{\sigma^2}=2+4t^2,\qquad\sigma-\frac1\sigma=2t,\qquad\sigma=t+\sqrt{t^2+1}.
$$

长短轴之比是$\sigma^2$。

| 时间 | 四个滚筒中间 | 剪切 |
| --- | --- | --- |
| 2 秒 | ${e^4\approx55}$ | ${(2+\sqrt5)^2\approx18}$ |
| 5 秒 | ${e^{10}\approx22000}$ | ${(5+\sqrt{26})^2\approx102}$ |

（3）没有。这个变换的行列式是$1$，也就是${e^{\tr X}=1}$。$X$是实的，所以迹只能是$0$。要的矩阵对角元是$-2$、$-\frac12$，前面证过，它不是$\mathfrak{sl}(2,\R)$里任何元素的指数。

先后换两种流动就行，先转半圈，再拉长：

$$
\begin{pmatrix}2&0\\0&\frac12\end{pmatrix}\begin{pmatrix}-1&0\\0&-1\end{pmatrix}=\begin{pmatrix}-2&0\\0&-\frac12\end{pmatrix}.
$$

两个因子都是指数：

$$
\begin{pmatrix}2&0\\0&\frac12\end{pmatrix}=\exp\begin{pmatrix}\ln2&0\\0&-\ln2\end{pmatrix},\qquad\begin{pmatrix}-1&0\\0&-1\end{pmatrix}=\exp\begin{pmatrix}0&-\pi\\\pi&0\end{pmatrix}.
$$

**白话**：两种流动在每一刻拉得一样猛，5 秒后却差了两百多倍。把剪切拆开看就明白：

$$
\begin{pmatrix}0&2\\0&0\end{pmatrix}=\begin{pmatrix}0&1\\1&0\end{pmatrix}+\begin{pmatrix}0&1\\-1&0\end{pmatrix}.
$$

前一半和四个滚筒一样，只是拉的方向斜了$45^\circ$。后一半是转动，不停地把染料从拉得最狠的方向上转开。泰勒在实验里也看到，液滴比周围黏得多时，剪切拉不散它，四个滚筒中间却拉得散。

## 常见误区

- 「两个小转动先后换一下几乎没有差别，所以一来一回可以当作没动过。」一圈确实只剩$\varepsilon^2$，可是同样的圈一直走下去，剩下的会越积越多。
- 「:term[李代数]{id="math.representation-theory.lie-algebra"}（Lie algebra）里的矩阵也在群里。」一般不在。$\so(3)$的矩阵行列式都是$0$，没有一个是转动。李代数里装的是速度，要取指数才回到群里。
- 「李代数对:term[对易子]{id="physics.quantum-mechanics.commutator"}（commutator）封闭，所以对矩阵乘法也封闭。」$L_xL_y$和$L_yL_x$都不是反对称矩阵，相减才是。
