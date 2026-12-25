---
id: math.representation-theory.molecular-vibrations
title: |
  分子的简正模与选择定则
goal: |
  会由特征标数出对称的分子有几种简正频率、各几重，并判断哪些振动能在红外光谱、拉曼光谱里看到。
prerequisites: [math.representation-theory.projection-operators, math.representation-theory.tensor-products, physics.analytical-mechanics.small-oscillations, physics.electromagnetism.polarization]
minutes: 125
summary: |
  像箭头那样变的振动才可能吸收红外，有反演中心时和拉曼互斥。
status: reviewed
---

## 这一节要回答的问题

1990 年，克雷奇默（Wolfgang Krätschmer）、霍夫曼（Donald Huffman）和同事在氦气里把石墨棒加热到蒸发，得到一撮黑灰。拿红外光照它，显眼的吸收线只有四条。

他们想知道，灰里有没有一种足球形的分子。它叫碳 60，由 60 个碳原子连成，独立的振动方式有 174 种。

只看见四条线，是更像有它，还是更不像有它？先押一边，再往下读。

## 讲解

### 水分子的四个动作

水分子只有三个原子，先拿它来做。氧在上，两个氢在下，左右对称。原点放在质心（center of mass），对称轴取作$z$轴，分子躺在$yz$平面里。

做完以后和原来分不出的动作，有四个：

- 不动，记作$e$。
- 绕$z$轴转$180^\circ$，记作$C_2$。它对调两个氢。
- 对$xz$平面照镜子，记作$\sigma_v$。它也对调两个氢。
- 对$yz$平面照镜子，记作$\sigma_v'$。这是分子自己的平面，三个原子都留在原处。

别的分子也这样收集动作。

::anchor{id="def-point-group"}
设一个分子有$N$个原子，平衡位置（equilibrium position）是$\vb a_1,\dots,\vb a_N$，质心在原点。三阶实正交矩阵（orthogonal matrix）$R$把每个平衡位置都送到同种原子的平衡位置，就叫作这个分子的一个对称操作（symmetry operation）。全体对称操作对矩阵乘法组成群（group），叫作分子的:term[点群]{id="math.representation-theory.point-group"}（point group）。这里两个原子同种，是说元素相同，质量也相同。

读法：把分子转一转、照一照，每个位置上还是一样的原子，这样的动作全收进来。

为什么原点放在质心：一个动作只要不改变原子之间的距离，又只调换同种原子，质心就挪不动。所以只看绕质心的转动和镜子，不会漏掉什么。

边界情况：原子不全在一条直线上时，点群是有限的。原子换位子的方式只有有限种，换法定了，$R$最多还剩两种，差在对着分子的平面照不照镜子。

原子全在一条直线上时，绕这条线转多少度都行，点群有无限多个元素。这时取里面一个有限的子群（subgroup）来用。

点群的名字用熊夫利记号（Schoenflies notation）。水的点群叫$C_{2v}$，别的用到时再说。

### 箭头转过去，再换个主人

现在让三个原子各离开平衡位置一点，位移记作三支箭头，一共九个数。对整个局面做$C_2$，氧还在原处，它的箭头转了半圈。两个氢的箭头各转半圈，还换了主人。

写成矩阵，每一格是一个$3\times3$的小块：

$$
\begin{pmatrix}\vb u_{\mathrm O}\\\vb u_1\\\vb u_2\end{pmatrix}\ \longmapsto\ \begin{pmatrix}R&0&0\\0&0&R\\0&R&0\end{pmatrix}\begin{pmatrix}\vb u_{\mathrm O}\\\vb u_1\\\vb u_2\end{pmatrix},\qquad R=\begin{pmatrix}-1&0&0\\0&-1&0\\0&0&1\end{pmatrix}.
$$

::anchor{id="def-displacement-representation"}
设$G$是分子的:term[点群]{id="math.representation-theory.point-group"}（point group），或者它的一个有限子群。$g$把第$j$个原子的平衡位置送到另一个平衡位置，那里的原子编号记作$g\cdot j$，$g$的矩阵记作$R_g$。把全部位移排成${\vb x=(\vb u_1,\dots,\vb u_N)}$，分量也许取复数。规定$g\vb x$在第$g\cdot j$个原子上的位移是$R_g\vb u_j$，得到$G$的$3N$维:term[表示]{id="math.representation-theory.representation"}（representation），叫作分子的位移表示（displacement representation）。

读法：先把箭头转过来，再交给换过去的那个原子。

它守得住乘法。先做$h$再做$g$，第$j$支箭头被转了两次。它变成$R_gR_h\vb u_j$，落在第$g\cdot(h\cdot j)$个原子上，和直接做$gh$一样。

边界情况：把箭头留给原来的主人，只转不换，写出来也是一个表示，却不管用。$C_2$以后，右边的氢坐到了左边，箭头得跟着它走。

看上面那个矩阵的对角线。换了位子的原子，小块不在对角线上，一点也不出力。

::anchor{id="thm-displacement-character"}
**定理**　设$G$、$R_g$同上面位移表示的定义，$N_g$是平衡位置被$g$留在原处的原子个数。则位移表示的:term[特征标]{id="math.representation-theory.character"}（character）是${\chi(g)=N_g\tr R_g}$。

读法：只数没有挪地方的原子，每个出一份$3\times3$矩阵的迹。

:::proof
**证明**：把矩阵按原子分成小块。$R_g$这一块在第$g\cdot j$行、第$j$列。它落在对角线上，当且仅当${g\cdot j=j}$。
:::

$3\times3$的迹也现成。转$\theta$的是[${1+2\cos\theta}$](lesson:math.representation-theory.characters#thm-rotation-character)，照镜子的是 1。把每个方向都反过来的$-I$，叫反演（inversion），迹是$-3$。行列式（determinant）是$-1$的，总能写成转动再乘$-I$，迹就跟着反号。

水的四个动作，数出来是

$$
\begin{array}{lrrrr}
&e&C_2&\sigma_v&\sigma_v'\\
\text{没有挪地方的原子}&3&1&1&3\\
\tr R_g&3&-1&1&1\\
\text{位移表示的迹}&9&-1&1&3
\end{array}
$$

### 先数出三个频率

九个坐标里，有的运动根本不拉伸什么。整个分子往三个方向平移，绕三根轴各转一点点，原子之间的距离都没有变。这六维不算振动，先减掉。

平移的时候，三支箭头一模一样。动作只是把这支箭头转过来，所以这一份的迹就是$\tr R_g$。

转动要留神。拿分子自己的那面镜子$\sigma_v'$来试。分子在自己的平面里转一点点，箭头都躺在镜面里，照了不变，出一个 1。

绕$y$轴、绕$z$轴转，箭头都垂直于镜面，照了整个反向，各出一个$-1$。三个数加起来是$-1$，$\tr R_g$却是 1，差的正是$\det R_g$。另外三个动作照样试，转动这一份的迹也都是$\det(R_g)\tr R_g$。

从总的迹里减去这两份：

$$
\begin{array}{lrrrr}
&e&C_2&\sigma_v&\sigma_v'\\
\text{位移表示的迹}&9&-1&1&3\\
\text{平移}&3&-1&1&1\\
\text{转动}&3&-1&-1&-1\\
\text{剩下的}&3&1&1&3
\end{array}
$$

九维去掉六维，剩三维。这三维再照对称拆开。

$C_{2v}$的四个动作，做两次都复原，两两能换先后。所以:term[不可约表示]{id="math.representation-theory.irreducible-representation"}（irreducible representation）是四种 1 维的，格子里都是 1 或$-1$。右边一列写着，三支坐标箭头各照哪一行变：

$$
\begin{array}{lrrrrl}
C_{2v}&e&C_2&\sigma_v&\sigma_v'&\\
A_1&1&1&1&1&z\\
A_2&1&1&-1&-1&\\
B_1&1&-1&1&-1&x\\
B_2&1&-1&-1&1&y\\
\text{剩下的}&3&1&1&3&
\end{array}
$$

最后一行和$A_1$做内积，得${\frac14(3+1+1+3)=2}$。和$B_2$做内积，得${\frac14(3-1-1+3)=1}$。另外两行都得 0。所以剩下的三维，是两份$A_1$加一份$B_2$。

左边那些字母是化学家的叫法。

::anchor{id="def-mulliken-symbol"}
:term[点群]{id="math.representation-theory.point-group"}（point group）的不可约表示照这样起名，叫作:term[马利肯记号]{id="math.representation-theory.mulliken-symbol"}（Mulliken symbol）：维数是 1、2、3、4、5 的，依次用$A$或$B$、$E$、$T$、$G$、$H$。只有一根转得次数最多的轴时，绕它转最小的一格配 1 的叫$A$，配$-1$的叫$B$。点群里有反演时，反演配$I$的添下标$g$，配$-I$的添下标$u$。还分不开的，再用数字和撇号区分。

读法：字母说维数，$g$、$u$说反演变不变号。两个字母取自德文的「偶」和「奇」。

为什么另起一套名字：光谱表上一眼就要看出几重。$T$就是三重，$E$就是二重。

边界情况：$A_1$、$A_{1g}$、$A_g$在各自的点群里，都是:term[平凡表示]{id="math.representation-theory.trivial-representation"}（trivial representation）。两种 1 维的互为共轭、又不是实的时，化学表把它们合写成一个$E$。有的书把$T$写成$F$。这里的$E$和单位矩阵无关。

有的点群里，转一格还要接着照一次镜子才算对称。那时$A$、$B$看的是这一步，这里用不到。

水剩下的三份都是 1 维的，一份给一个频率，一共三个。量出来，$A_1$的是 3657 和 1595，$B_2$的是 3756。单位是$\mathrm{cm^{-1}}$，数的是每厘米里有几个波长。它和频率成正比，谱线的位置都用它报。

一个运动方程也没有解，个数就对上了。不过这样数，欠着三笔账，下面一笔一笔还：

- 氢轻氧重，凭什么还能照对称拆？
- 那六维凭什么减得干净？
- 一份又为什么只给一个频率？

### 氢轻氧重，还分得开吗

[弹簧上的小球](lesson:math.representation-theory.projection-operators#thm-symmetry-commutes)那里，每个球一样重，把矩阵$K$照对称切成小块就行。那里留了一件事：质量不全相同怎么办？

照[小振动](lesson:physics.analytical-mechanics.small-oscillations#def-small-oscillations)的写法，方程是

$$
M\ddot{\vb x}=-K\vb x .
$$

$M$是对角矩阵（diagonal matrix），每个原子的质量在上面写三遍。$K$是势能的二阶系数。那一节把两个矩阵记作$T$和$V$。

动能怕不怕换位子？$C_2$把一个氢的箭头交给另一个氢，两个一样重。它不会把氢的箭头交给氧。所以动能不变。

势能由各个原子核怎样排来定，电子跟着核走。整个局面转一转，核与核的距离没有变，势能也不变。

::anchor{id="thm-mass-symmetry"}
**定理**　设分子小振动的方程是${M\ddot{\vb x}=-K\vb x}$，$M$是各原子的质量排成的对角矩阵，$K$是实对称矩阵，势能是$\frac12\vb x\T K\vb x$。设$G$是:term[点群]{id="math.representation-theory.point-group"}（point group）或它的有限子群，$O_g$是$g$在位移表示里的矩阵，对每个${g\in G}$和每个实的$\vb x$，$O_g\vb x$和$\vb x$的势能相同。则${MO_g=O_gM}$，${KO_g=O_gK}$。所以${H=M^{-1/2}KM^{-1/2}}$是实对称矩阵，和每个$O_g$交换，它的特征值（eigenvalue）正是各个$\omega^2$，重复的次数也相同。

读法：对称操作只在一样重的原子之间换，所以质量不碍事。把质量摊进坐标，就回到了每个球一样重的情形。

:::proof
**证明**：先看$M$。两种次序做完，第$g\cdot j$个原子上依次是$m_{g\cdot j}R_g\vb u_j$和$m_jR_g\vb u_j$。这两个原子同种，质量相同，所以两者相等。把质量换成它的平方根的倒数，同样成立，$M^{-1/2}$也和$O_g$交换。

再看$K$。$O_g$是正交矩阵，搬动以后势能不变。[由势能不变推出交换](lesson:math.representation-theory.projection-operators#thm-symmetry-commutes)的那段证明，没有用到质量，照样给出${KO_g=O_gK}$。

三个矩阵都和$O_g$交换，乘积$H$也就和$O_g$交换。令${\vb y=M^{1/2}\vb x}$，方程成为${\ddot{\vb y}=-H\vb y}$。所以${\vb x=\vb a\cos\omega t}$是解，当且仅当$M^{1/2}\vb a$满足${H\vb y=\omega^2\vb y}$。
:::

边界情况：「同种」去不掉。把一个氢换成重一倍的氘（deuterium）。原子核的电荷没有变，电子几乎看不出差别，$K$就和从前几乎一样。可是$C_2$要把重的箭头交给轻的，$M$那一条坏了。

真的分子也这样。普通水里两种伸缩，两个氢出一样多的力。换了一个以后，一种几乎只有氢在动，另一种几乎只有氘在动。

### 那六维减得干净吗

整体平移，每个原子都是同一支箭头$\vb b$。整体转一点点，第$j$个原子的箭头是$\vb w\times\vb a_j$。这六维的运动没有回复力。把它们拿走，剩下的是哪些？

::anchor{id="def-vibration-space"}
设分子的原子不全在一条直线上，质心在原点。满足${\sum_jm_j\vb u_j=\vb 0}$和${\sum_jm_j\,\vb a_j\times\vb u_j=\vb 0}$的位移$\vb x$组成一个子空间，记作$W$，叫作分子的振动空间（space of vibrations）。

读法：质心没有挪，整个分子也没有转，剩下的全是原子之间的相对运动。

为什么带着质量：氢动一大步，氧动一小步，质心才留得住。不带质量，去掉的就不是整体的运动。

::anchor{id="thm-vibration-character"}
**定理**　设分子的原子不全在一条直线上，$G$是它的:term[点群]{id="math.representation-theory.point-group"}（point group）或点群的子群，势能在整体平移、整体转动下不变。则整体平移和转动的位移组成 6 维的:term[不变子空间]{id="math.representation-theory.invariant-subspace"}（invariant subspace），$K$在上面是零。振动空间$W$是$3N-6$维的不变子空间，和它合成整个空间，并且$M^{-1}K$把$W$送进$W$。$g$在$W$上的迹是${\chi_W(g)=(N_g-1)\tr R_g-\det(R_g)\tr R_g}$。

读法：从位移表示的迹里，减去平移的一份$\tr R_g$，再减去转动的一份$\det(R_g)\tr R_g$。水的$\chi_W$，就是前面表里「剩下的」那一行。

:::proof
**证明**：平移时每支箭头都是$\vb b$，$g$把它变成$R_g\vb b$。所以这一份的迹是$\tr R_g$。

再看转动。$g$把第$j$支箭头变成$R_g(\vb w\times\vb a_j)$，交给换过去的那个原子。转动守得住叉积，$-I$却使叉积的两边差一个负号。所以

$$
R_g(\vb w\times\vb a_j)=\det(R_g)\,(R_g\vb w)\times(R_g\vb a_j),\qquad R_g\vb a_j=\vb a_{g\cdot j}.
$$

这还是一个整体转动，只是$\vb w$换成了$\det(R_g)R_g\vb w$。它的迹是$\det(R_g)\tr R_g$。

两份合起来真是 6 维。设对每个$j$都有${\vb b+\vb w\times\vb a_j=\vb 0}$。乘上$m_j$再加起来，质心在原点，所以${\vb b=\vb 0}$。于是$\vb w$和每个$\vb a_j$平行，原子又不全在一条直线上，只有${\vb w=\vb 0}$。

这 6 维的子空间记作$Z$。让分子真的平移或转动。每一刻它都还在平衡位置上，势能的梯度（gradient）一直是零。对时间求导，得到${K\vb z=\vb 0}$，$\vb z$是$Z$里的位移。

再看$W$。混合积可以轮换，${\vb w\cdot(\vb a_j\times\vb u_j)=(\vb w\times\vb a_j)\cdot\vb u_j}$。所以$W$的两个条件合起来，就是对$Z$里每个实的$\vb z$，

$$
\vb z\T M\vb x=0 .
$$

$M$可逆，这是 6 个独立的条件，$W$有$3N-6$维。$M$正定（positive definite），所以$Z$和$W$只有零向量公共，合起来是整个空间。

$Z$不变，$O_g$又是正交矩阵，和$M$交换。所以$W$也不变。$\vb x$在$W$里时，

$$
\vb z\T M(M^{-1}K\vb x)=\vb z\T K\vb x=(K\vb z)\T\vb x=0,
$$

所以$M^{-1}K\vb x$也在$W$里。最后一式是总的迹减去两份。
:::

照镜子、反演这一类，${\det R_g=-1}$，减去的两份正好抵消。所以$\chi_W(g)$就是$N_g\tr R_g$，不用再减。

边界情况：原子全在一条直线上时，绕这条线转，谁也没有动。转动只剩 2 维，振动是$3N-5$维。

后面的说法照旧，只有减去的转动那一份要改。$g$让这条线的两头各留原处时，记${\varepsilon=1}$，两头对调时记${\varepsilon=-1}$。转动那一份的迹就是${\det(R_g)(\tr R_g-\varepsilon)}$。

原子少的直线分子，多半用不着这个公式。直接画出几种花样，看每个动作把它们变成什么，更快。第 1 题就可以这样做。

### 一份一个频率

水的振动空间拆成三份，写作${W\cong2A_1\oplus B_2}$。一般的分子，份数怎样变成频率的个数？

::anchor{id="thm-frequency-count"}
**定理**　设分子的原子不全在一条直线上，$G$是它的:term[点群]{id="math.representation-theory.point-group"}（point group）或点群的子群，势能在$G$、整体平移和整体转动下不变，$W$上的$\omega^2$都大于零，$V_i$是$G$的:term[不可约表示]{id="math.representation-theory.irreducible-representation"}（irreducible representation），维数是$d_i$，在$W$里的:term[重数]{id="math.representation-theory.multiplicity"}（multiplicity）是$n_i$。则$W$拆得成不可约的:term[不变子空间]{id="math.representation-theory.invariant-subspace"}（invariant subspace），每一份里的全部位移以同一个频率振动。$V_i$给出$n_i$个频率，各占$d_i$维。所以不同的频率最多有$\sum_in_i$个。

读法：一种来了几份，就有几个频率。每一份是几维，那个频率就至少几重。

:::proof
**证明**：由[质量那条定理](lesson:math.representation-theory.molecular-vibrations#thm-mass-symmetry)，$H$和每个$O_g$交换。$M^{1/2}$也这样，所以$M^{1/2}W$和$W$:term[等价]{id="math.representation-theory.equivalent-representations"}（equivalent）。$M^{-1}K$又留得住$W$。换到乘过$M^{1/2}$的坐标里，就是$H$留得住$M^{1/2}W$。

把[和群交换的矩阵化成小块](lesson:math.representation-theory.projection-operators#thm-commuting-block)用在上面。$V_i$给出一个$n_i$阶的小矩阵，它的每个特征值重复$d_i$遍。

$H$是实对称矩阵，小矩阵也能对角化。每个特征向量（eigenvector）配上$d_i$个号位，张成不可约的一份，$H$在上面是一个数。再乘$M^{-1/2}$，就回到$W$。
:::

::anchor{id="def-mode-set"}
把$W$这样拆开以后，其中不可约的一份叫作一组简正模（normal mode），维数就是这一组的重数。

边界情况：两份碰巧相等时，不同的频率会少几个。还有一种不是碰巧，出在$V_i$的:term[特征标]{id="math.representation-theory.character"}（character）不全是实数的时候。

$H$是实矩阵。把一组属于$V_i$的简正模取共轭，得到一组属于$V_i^*$的，$\omega^2$不变。这样的一对总是同频，只算一个。

势能比质量更对称时，也会有躲不开的重合。只有个别原子换了同位素（isotope）的分子，常常这样，见第 5 题。

### 光推得动哪一种

这些频率的红外光，波长有几微米到几十微米，小分子不过零点几纳米。所以在分子的地盘里，光的电场处处一样，只是来回变。它能推的，是分子的电偶极矩（electric dipole moment）$\vb p$，[能量是$-\vb p\cdot\vb E$](lesson:physics.electromagnetism.electric-dipole)。

原子一挪，$\vb p$跟着变。只留到一次项，

$$
\vb p=\vb p_0+D\vb x .
$$

$D$是$3\times3N$的矩阵。光对一种花样$\vb a$使多大的劲，看的是$D\vb a$。它是零，在一次近似里光就推不动。不是零，而且光的频率又正好是它的频率，就会:term[共振]{id="physics.oscillations-waves.resonance"}（resonance），光被吸走。

::anchor{id="def-infrared-active"}
设一个孤立的分子做小振动，电偶极矩对位移的一次项是$D\vb x$，$U$是一组简正模。如果$U$里有位移使${D\vb x\ne\vb 0}$，就说这组简正模有:term[红外活性]{id="math.representation-theory.infrared-active"}（infrared active）。

读法：振动时，分子的电偶极矩跟着来回变，光才抓得住它。

为什么看$D$，不看$\vb p_0$：$\vb p_0$是不振动时就有的，它不随振动变。要紧的是变，不是有。

$D$可以很难算，要问电子怎样跟着原子走。可是对称已经管着它。把整个局面转一转，电偶极矩也跟着转，所以$D$是:term[交缠算子]{id="math.representation-theory.intertwiner"}（intertwining operator）。

::anchor{id="thm-infrared-selection"}
**定理**　设有限群$G$是分子的:term[点群]{id="math.representation-theory.point-group"}（point group）或者它的子群，按矩阵作用在三维空间$\C^3$上。设整个局面被$g$搬动时，电偶极矩由$\vb p$变成$R_g\vb p$。则$D$是位移表示到$\C^3$的交缠算子。$V_i$是$G$的:term[不可约表示]{id="math.representation-theory.irreducible-representation"}（irreducible representation），${\langle\chi_i,\chi_{\C^3}\rangle=0}$时，属于$V_i$的简正模都没有红外活性。

读法：振动的花样得像空间里的箭头那样变，光才可能推得动它。

:::proof
**证明**：条件说${\vb p_0+D(g\vb x)=R_g(\vb p_0+D\vb x)}$，对每个小位移成立。取${\vb x=\vb 0}$，得${R_g\vb p_0=\vb p_0}$。相减，得${D(g\vb x)=R_gD\vb x}$，$D$是交缠算子。

取一组属于$V_i$的简正模，只看$D$在它上面的样子。这也是交缠算子，从$V_i$到$\C^3$。这样的算子组成[$\langle\chi_i,\chi_{\C^3}\rangle$维的空间](lesson:math.representation-theory.tensor-products#thm-hom-tensor)。它是 0 维的，所以这个算子只能是零。
:::

::anchor{id="def-symmetry-allowed"}
设$G$是分子的整个点群，而且有限。$G$的不可约表示$V_i$满足${\langle\chi_i,\chi_{\C^3}\rangle\ne0}$，就说属于它的简正模是红外允许的（infrared allowed），不然就是红外禁止的（infrared forbidden）。把$\C^3$换成下面要讲的$\Sym^2\C^3$，就是拉曼允许、拉曼禁止。

读法：允许只是说对称不拦着。$D$在上面有多大，对称说不出来。

边界情况：原子全在一条直线上时，点群无限。只要有一个有限子群拦得住它，就算禁止。哪个有限子群都拦不住，才算允许。

水的三支坐标箭头，照$B_1$、$B_2$、$A_1$变。振动只有$A_1$和$B_2$，都在里面，所以三个频率都允许。真的三个都看得见。

点群有限时，查禁止也可以只用它的一个子群。一个子群就拦住了，整个点群更拦得住。要说允许，却得整个点群都不拦。

量子力学的书上，这叫:term[选择定则]{id="physics.quantum-mechanics.selection-rule"}（selection rule）。那里把三样乘起来：起头的状态，箭头，终了的状态，问乘积里含不含:term[平凡表示]{id="math.representation-theory.trivial-representation"}（trivial representation）。

起头的状态不振动，照平凡表示变。终了的状态照$V_i$变，乘的时候取它的:term[对偶]{id="math.representation-theory.dual-representation"}（dual）。乘积就是$\C^3\otimes V_i^*$，里面平凡表示的份数，[正是交缠算子的维数](lesson:math.representation-theory.tensor-products#thm-hom-tensor)，也就是上面那个内积。两种说法是一回事。

### 散射光里多出来的线

1928 年，拉曼（C. V. Raman）和克里希南（K. S. Krishnan）用一种颜色的光照液体。散射出来的光里，竟有别的颜色。这叫拉曼散射（Raman scattering）。多出来的线从哪里来？

光的电场会把分子的正负电荷拉开，拉出的电偶极矩是$\alpha\vb E$。[极化率](lesson:physics.electromagnetism.polarization#def-polarizability)（polarizability）在那一节是一个数，因为原子朝哪边看都一样。分子不是这样，$\alpha$要换成三阶对称矩阵，这里当已知用。

分子振动时，$\alpha$也跟着一变一变。设光的电场照$\cos\Omega t$变，振动照$\cos\omega t$变，拉出的电偶极矩里就有

$$
\cos\Omega t\cos\omega t=\tfrac12\cos(\Omega+\omega)t+\tfrac12\cos(\Omega-\omega)t .
$$

散射光里于是多出两种频率，各离原来的光$\omega$。量出隔多远，就知道分子振多快。

::anchor{id="def-raman-active"}
设一个孤立的分子做小振动，极化率（三阶对称矩阵）对位移的一次项是$\alpha_1(\vb x)$，$U$是一组简正模。如果$U$里有位移使$\alpha_1(\vb x)$不是零矩阵，就说这组简正模有:term[拉曼活性]{id="math.representation-theory.raman-active"}（Raman active）。

读法：振动时，分子被电场拉开的难易跟着变，散射光里才留下它的频率。

为什么要另起一条：红外看电荷自己怎样挪，拉曼看电荷被拉时有多软。两样东西照不同的册子变，所以看见的也不一样。

::anchor{id="thm-raman-selection"}
**定理**　设有限群$G$是分子的:term[点群]{id="math.representation-theory.point-group"}（point group）或者它的子群。设整个局面被$g$搬动时，极化率由$\alpha$变成$R_g\alpha R_g\T$。则$\alpha_1$是位移表示到:term[对称平方]{id="math.representation-theory.symmetric-square"}（symmetric square）$\Sym^2\C^3$的:term[交缠算子]{id="math.representation-theory.intertwiner"}（intertwining operator）。:term[不可约表示]{id="math.representation-theory.irreducible-representation"}（irreducible representation）$V_i$满足${\langle\chi_i,\chi_{\Sym^2\C^3}\rangle=0}$时，属于$V_i$的简正模都没有拉曼活性。

读法：振动的花样得像两个方向的乘积那样变，才可能在散射光里露面。

:::proof
**证明**：矩阵$\alpha$的每一格，行号、列号各指一个方向。把它当作$\vb e_k\otimes\vb e_l$的系数，$k$是行号，$l$是列号。$\alpha$变成$R_g\alpha R_g\T$，正是两个因子各做一次$g$。对称矩阵就是对调两个因子不变的张量。

余下的和红外那条定理一样，把$\C^3$换成$\Sym^2\C^3$。
:::

对称平方的迹有[现成的公式](lesson:math.representation-theory.tensor-products#thm-square-characters)，在$g$处是${\frac12\bigl((\tr R_g)^2+\tr R_g^2\bigr)}$。

水的四个动作，平方都是$e$，所以迹依次是${6,2,2,2}$。和四行做内积，$A_1$有 3 份，另外三行各 1 份。四种都允许，水的三个频率在拉曼里也都看得见。

### 会不会一条也不重

水的三条线，红外和拉曼里都有。有没有哪种分子，两张谱上一条也不重？

箭头带一个方向，极化率带两个。把每个方向都反过来，正好分出高下。

::anchor{id="thm-mutual-exclusion"}
**定理**　设有限群$G$是分子的:term[点群]{id="math.representation-theory.point-group"}（point group）或者它的子群，反演$-I$在$G$里。则对$G$的每个:term[不可约表示]{id="math.representation-theory.irreducible-representation"}（irreducible representation）$V_i$，$\langle\chi_i,\chi_{\C^3}\rangle$和$\langle\chi_i,\chi_{\Sym^2\C^3}\rangle$里至少有一个是 0。所以没有一组简正模同时有:term[红外活性]{id="math.representation-theory.infrared-active"}（infrared active）和:term[拉曼活性]{id="math.representation-theory.raman-active"}（Raman active）。这叫作:term[互斥规则]{id="math.representation-theory.mutual-exclusion-rule"}（rule of mutual exclusion）。

读法：有反演中心的分子，一种花样最多在一张谱上露面。

:::proof
**证明**：$-I$在$\C^3$上乘$-1$。在$\Sym^2\C^3$上乘 1，因为两个因子各出一个负号。$-I$和每个操作都能换先后，[在$V_i$上就只是乘一个数](lesson:math.representation-theory.schur-lemma#thm-center-scalar)。它做两次复原，这个数只能是 1 或$-1$。

乘 1 的，不会出现在$\C^3$里。乘$-1$的，不会出现在$\Sym^2\C^3$里。
:::

用:term[马利肯记号]{id="math.representation-theory.mulliken-symbol"}（Mulliken symbol）来说，带$u$的才可能在红外里，带$g$的才可能在拉曼里。

边界情况：这一条只说不能两边都有，没有说总有一边看得见。带$u$的不一定像箭头，也可能两边都不许。

有反演的群，拆$W$也省力。行列式是 1 的操作组成子群，记作$G^+$。它正好占一半，另一半就是它们各乘$-I$。

$W$照反演分成两半，一半不变，一半变号。$-g$在前一半上和$g$一样，在后一半上差一个负号。所以$g$在两半上的迹依次是

$$
\tfrac12\bigl(\chi_W(g)+\chi_W(-g)\bigr),\qquad\tfrac12\bigl(\chi_W(g)-\chi_W(-g)\bigr).
$$

$-I$在每一半上只是乘一个数，所以每一半只要照$G^+$去拆。不变的一半和$\Sym^2\C^3$比，变号的一半和箭头比。第 3、4 题都用得上。

### 回到那四条线

足球形的碳 60，:term[点群]{id="math.representation-theory.point-group"}（point group）叫$I_h$，有 120 个操作。174 维装在十种:term[不可约表示]{id="math.representation-theory.irreducible-representation"}（irreducible representation）里，像空间的箭头那样变的只有一种，记作$T_{1u}$，是 3 维的。别的九种，红外一概看不见。$T_{1u}$来了几份，留给第 5 题去数。

押「更像有」的对了。60 个碳要是乱连成一团，没有对称来禁止谁，谱上就该挤成一片。只有四条，说明里面的东西整齐得出奇。

线的条数、位置，还有换成碳-13（carbon-13）做出的灰里这些线怎样挪，让他们相信灰里真有碳 60。随后他们把它提出来，长成了晶体。

不过光凭「四条」还不算证明。别的整齐的分子，也可以只许四条。条数能推翻一种形状，要认定一种，还得有别的证据。

选择定则自己也有管不到的地方：

- 它只算位移的一次项。二次项会带来别的线，比如两个频率之和处，多半很弱。
- 它说的是孤立的分子。在液体、晶体里，邻居会弄坏对称，禁止的线也可能淡淡地露出来。
- 「不同频率的个数」要除去碰巧相等的。

## 几何图像

![三幅水分子，每幅里氧在上，两个氢在左下和右下，竖直虚线是对称轴。左幅标着弯曲、A₁、1595，两个氢的箭头朝外上方，张角变大，氧的短箭头朝下。中幅标着对称伸缩、A₁、3657，两个氢的箭头各沿着键朝外，氧的短箭头朝上。右幅标着反对称伸缩、B₂、3756，右边的氢沿键朝外，左边的氢沿键朝里，氧的短箭头朝左](water-modes.svg)

水的三组简正模，箭头是同一时刻的位移，每幅里三支按同一比例画。氧重，所以动得少。前两幅对着虚线照镜子，和原来一样。第三幅照了，每支箭头都变成原来的反方向，这就是$B_2$在$\sigma_v$处的$-1$。

![上下两条横轴，都从 0 到 900，单位是每厘米。上面一条标着红外，下面一条标着拉曼。拉曼里有五条竖线，218 标着 E，314 标着 T₂，459 标着 A₁，762 和 790 两条挨在一起，标着 T₂。红外里只有 314 和挨在一起的 762、790，竖直虚线把它们和拉曼里的同一条连起来](ccl4-lines.svg)

例 2 的四氯化碳。线的位置照实测的数画，高度一样，只是示意。

## 例题

### 例 1　臭氧排成什么样

臭氧（ozone）是三个一样的氧原子。1932 年，格哈德（S. L. Gerhard）量了它的红外光谱。他断定，它既不是直线，也不是正三角形。

今天量得的三个振动频率是 1103、701、1042，单位是$\mathrm{cm^{-1}}$，红外里都看得见。只凭「三个都看得见」，排得掉正三角形吗？

**为什么想到这么做**：三个原子一样，容易以为电荷总是匀的，红外里一条也不会有。这不对，原子一挪，匀不匀就难说了。

要排掉正三角形，只要找到一个被禁的频率。禁止可以只用:term[点群]{id="math.representation-theory.point-group"}（point group）的一个子群，所以先试试转$120^\circ$。

**推导**：三角形放在$xy$平面里，中心在原点。振动空间是${3\times3-6=3}$维。

绕$z$轴转$120^\circ$记作$r$，取${G=\{e,r,r^2\}}$。$r$不留住任何原子，迹又是 0，所以$\chi_W$依次是${3,0,0}$。三种 1 维表示各来一份，其中一份是平凡的。

平凡的那一份就是呼吸，三个原子一起朝外。只用$r$还禁不掉它，因为$z$方向的箭头也被$r$留住。

再加上对$xy$平面照镜子的$\sigma_h$。呼吸的位移全在平面里，$\sigma_h$留得住它。$z$方向的箭头却变号，平面里的箭头又被$r$转走。所以没有箭头被$r$和$\sigma_h$同时留住，呼吸不是红外允许的。

记${\zeta=e^{2\pi i/3}}$。另外两份里，$r$依次乘$\zeta$和$\zeta^2$。这两个数互为共轭。把前一份的花样逐个数取共轭，就到了后一份。

方程里的数都是实的，取了共轭频率不变。所以这两份同频，合成一个二重的频率。

于是正三角形的臭氧一共只有两个频率，红外最多看见一个。量到的有三个，正三角形排掉了。

换成弯的，顶上一个，两边各一个，点群就和水一样，是$C_{2v}$。迹的算法只看哪个原子换了位子，所以也是${2A_1\oplus B_2}$，三个都允许。直线形要另算，留给第 1 题。

**白话**：三个频率，正三角形装不下，弯的正好。同样是三个氧，歪一点，藏着的那一个就露了出来。1932 年那篇文章的结论是对的，可是他挑出来的三个频率，后来换掉了两个，张角也估得太小。

### 例 2　四氯化碳的四组线

四氯化碳（carbon tetrachloride），碳在正中，四个氯在正四面体的四个角上，:term[点群]{id="math.representation-theory.point-group"}（point group）叫$T_d$。1928 年 8 月，拉曼和克里希南在《自然》上的一篇短文，就拿它做例子。

它有几种频率，各几重？红外、拉曼各允许哪些？四个氯照一样重来算。

**为什么想到这么做**：操作有 24 个，正好是四个氯的 24 种换法，所以$T_d$和$S_4$是同一个群，表是现成的。五类里各取一个，数不挪的原子，就得到$\chi_W$。

**推导**：五类的次序照[$S_4$的表](lesson:math.representation-theory.character-tables#thm-cube-group)那一节：不动，四个氯轮换一圈，两两对调，三个轮换，对调两个。

第二类是转$90^\circ$再反演，记作$S_4$操作，和群的名字撞了，这里只叫它「四个轮换」。最后一类是镜面，过碳和两个氯。算出来是

$$
\begin{array}{lrrrrr}
&e&\text{四个轮换}&\text{两两对调}&\text{三个轮换}&\text{对调两个}\\
\text{这一类有几个}&1&6&3&8&6\\
\text{没有挪地方的原子}&5&1&1&2&3\\
\tr R_g&3&-1&-1&0&1\\
\det R_g&1&-1&1&1&-1\\
\chi_W&9&-1&1&0&3
\end{array}
$$

和表里五行做内积。平凡的那一行得${\frac1{24}(9-6+3+18)=1}$。2 维的那一行是${2,0,2,-1,0}$，得${\frac1{24}(18+6)=1}$。$\tr R_g$自己正是:term[标准表示]{id="math.representation-theory.standard-representation"}（standard representation）那一行，得

$$
\tfrac1{24}(27+6-3+0+18)=2 .
$$

余下两行是${1,-1,1,1,-1}$和${3,1,-1,0,-1}$，内积都是 0：

$$
\tfrac1{24}(9+6+3+0-18)=0,\qquad\tfrac1{24}(27-6-3+0-18)=0 .
$$

用:term[马利肯记号]{id="math.representation-theory.mulliken-symbol"}（Mulliken symbol），

$$
W\cong A_1\oplus E\oplus2T_2 .
$$

维数是${1+2+3+3=9}$。所以有四个频率，一个单的，一个二重，两个三重。

箭头照$T_2$变，所以红外只允许两个$T_2$。:term[对称平方]{id="math.representation-theory.symmetric-square"}（symmetric square）的迹，两类做两次复原的是 2，四个轮换平方以后转$180^\circ$，得${\frac12(1-1)=0}$。五类依次是

$$
6,\ 0,\ 2,\ 0,\ 2 ,
$$

拆成$A_1$、$E$、$T_2$各一份。四个频率在拉曼里都允许。

量出来，拉曼里有四组线，单位是$\mathrm{cm^{-1}}$：

- 218，属于$E$。
- 314，属于$T_2$。
- 459，属于$A_1$。
- 762 和 790 两条挨着，合起来算一组，属于$T_2$。

红外里看得见的，是 314 和最后那一组。

最后一组为什么是两条？314 加 459 是 773，离第二个$T_2$很近。二次以上的项把两者掺在一起，互相推开。照一次项数，它们只算一个频率。

**白话**：分子没有电偶极矩，红外照样看得见两个频率。碳在正中，氯往一边偏，电荷就不匀了。呼吸的那一个，459，在拉曼里很强，红外里却没有它，因为四个氯一起朝外，电荷始终是匀的。

## 常见误区

- 「没有电偶极矩的分子不吸收红外。」要看振动时变不变，不看静止时有没有。甲烷（methane）静止时电偶极矩是零，却是很强的温室气体。
- 「允许的线一定看得见。」允许只是对称不拦着，强弱另算。臭氧的三个频率都允许，1103 那一条却比 1042 那一条弱得多。
- 「分子越对称，看得见的线越多。」要倒过来，还要加条件。把一个分子的原子稍稍挪一挪，:term[点群]{id="math.representation-theory.point-group"}（point group）里旧的操作都留着，又添了新的。这时红外允许的频率只会变少或不变，碰巧同频的不算。
