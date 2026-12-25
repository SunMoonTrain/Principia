---
id: math.representation-theory.clebsch-gordan
title: |
  克莱布什-戈尔丹分解
goal: |
  会用特征标推出两个$\SU(2)$不可约表示的张量积怎样分解（三角形规则）。
prerequisites: [math.representation-theory.su2-representations, math.representation-theory.tensor-products, physics.quantum-mechanics.adding-angular-momenta]
minutes: 88
summary: |
  $V_{j_1}\otimes V_{j_2}$里，$j$从两者之差隔 1 取到两者之和，各一份。
status: reviewed
---

## 这一节要回答的问题

1952 年，芝加哥的费米（Enrico Fermi）小组报告，他们让 π 介子（pion）去撞氢里的质子。带正电的 π 被散射的机会，约是带负电的三倍。

那时谁也不懂核力，算不出一次散射有多强。据同事安德森（Herbert Anderson）回忆，量出这个结果的当天，布吕克纳（Keith Brueckner）的一份预印本刚好送到。费米看过，回办公室想了二十分钟，出来说：三种结果的机会，会是 9 比 2 比 1。

不懂力，怎么算得出比？

## 讲解

### 一行特征标

先看一个原子。钙原子外层有两个电子。用光激发，可以让一个待在 d 态，另一个待在 p 态。不计自旋（spin），前一个有 5 个状态，后一个有 3 个，配起来是 15 个。

把原子整个转一下，两个电子一起转。15 个状态会拆成几份？

量子力学那一节的办法是[一级一级往下降](lesson:physics.quantum-mechanics.adding-angular-momenta#thm-angular-momentum-addition)。降完一架梯子，在剩下的状态里再找一个最高的。这里换个办法，只写:term[特征标]{id="math.representation-theory.character"}（character）。

d 态是$V_2$，p 态是$V_1$。合起来的状态在$V_2\otimes V_1$里，[迹是两个迹相乘](lesson:math.representation-theory.tensor-products#thm-tensor-character)。那条定理不要求群有限，所以$\SU(2)$也能用。

转角记作$\theta$，再记${\varphi=\frac\theta2}$。[两个特征标](lesson:math.representation-theory.su2-representations#thm-su2-character)是

$$
\chi_2=\frac{\sin5\varphi}{\sin\varphi},\qquad\chi_1=1+2\cos2\varphi .
$$

相乘，用积化和差：

$$
\sin5\varphi\,(1+2\cos2\varphi)=\sin7\varphi+\sin5\varphi+\sin3\varphi .
$$

两边除以$\sin\varphi$，右边就是${\chi_3+\chi_2+\chi_1}$。[特征标相同就等价](lesson:math.representation-theory.su2-representations#thm-weights-determine)，所以${15=7+5+3}$，三份的编号是 3、2、1。

钙的光谱里真有这样的两个电子，总的轨道编号正是这三个。没有写一个状态，也没有降一级，答案就出来了。

省下的是什么，也要说清。这一行只说有哪几份，不说每一份由哪些状态配成。要配的系数，还得另外去求。

### 加起来，是转动自己说的

量子力学里，总角动量是[两份相加](lesson:physics.quantum-mechanics.adding-angular-momenta#def-total-angular-momentum)。那里把它当作定义。为什么是相加，不是相乘？

:term[张量积]{id="math.representation-theory.tensor-product-representation"}（tensor product of representations）的定义只说了一件事：同一个转动，两边一起做。看它起步的速度，就知道了。

::anchor{id="thm-tensor-derivative"}
**定理**　设$G$是:term[矩阵李群]{id="math.representation-theory.matrix-lie-group"}（matrix Lie group），$V$、$W$是它的连续有限维:term[表示]{id="math.representation-theory.representation"}（representation），$\rho$、$\rho'$依次是它们的同态。则对$G$的:term[李代数]{id="math.representation-theory.lie-algebra"}（Lie algebra）里的每个$X$，${(\rho\otimes\rho')_*(X)=\rho_*(X)\otimes I+I\otimes\rho'_*(X)}$。右下角的星号，指[表示的导数](lesson:math.representation-theory.su2-representations#thm-derived-representation)。

:::proof
**证明**：取${\vb v\in V}$，${\vb w\in W}$。照定义，$e^{tX}$把$\vb v\otimes\vb w$变成${\rho(e^{tX})\vb v\otimes\rho'(e^{tX})\vb w}$。

写成坐标，每个数都是两个函数相乘。在${t=0}$处求导，用乘积的求导法则，得

$$
\rho_*(X)\vb v\otimes\vb w+\vb v\otimes\rho'_*(X)\vb w .
$$

每个张量都是若干个$\vb v\otimes\vb w$之和，所以在整个空间上都成立。
:::

读法：群的元素在两边相乘，起步的速度在两边相加。

群取$\SU(2)$，$X$取三个生成元$s_a$。两边乘上$i\hbar$，得到的正是${\hat J_a=\hat J_{1a}+\hat J_{2a}}$。所以总角动量不是新添的规定。它就是「两边一起转」的起步速度。

边界情况：[张量积那一节](lesson:math.representation-theory.tensor-products#def-tensor-representation)说过，群的元素不能照「加起来」来配，单位元会配成$2I$。这里不矛盾。:term[李代数的表示]{id="math.representation-theory.lie-algebra-representation"}（representation of a Lie algebra）不管单位元，零配的是零，加起来还是零。

### 三角形规则

钙原子的算式里，$\chi_1$的三项把$\sin5\varphi$往上挪一格、不挪、往下挪一格。换成任意两个编号，也这样挪。

::anchor{id="thm-clebsch-gordan"}
**定理（:term[克莱布什-戈尔丹分解]{id="math.representation-theory.clebsch-gordan-decomposition"}，Clebsch–Gordan decomposition）**　设$j_1$、$j_2$各是${0,\frac12,1,\frac32,\dots}$中的一个。作为$\SU(2)$的:term[表示]{id="math.representation-theory.representation"}（representation），$V_{j_1}\otimes V_{j_2}$:term[等价]{id="math.representation-theory.equivalent-representations"}（equivalent）于各$V_j$恰取一份的直和，$j$取${\lvert j_1-j_2\rvert}$、${\lvert j_1-j_2\rvert+1}$、……、${j_1+j_2}$，隔 1 一个。

:::proof
**证明**：对调两个因子，得到等价的表示，所以设${j_1\ge j_2}$。仍记${\varphi=\frac\theta2}$。小的那个:term[特征标]{id="math.representation-theory.character"}（character），是各个${e^{-2im\varphi}}$之和。这里$m$从$-j_2$隔 1 取到$j_2$。

$m$和$-m$成对，所以它也等于${\sum_m\cos2m\varphi}$。再乘上$\sin(2j_1+1)\varphi$。由和角公式，

$$
\sin\bigl((2j_1+1)\varphi+2m\varphi\bigr)=\sin(2j_1+1)\varphi\,\cos2m\varphi+\cos(2j_1+1)\varphi\,\sin2m\varphi .
$$

对$m$求和，最后一项正负相消。所以

$$
\sin\varphi\,\chi_{j_1}\chi_{j_2}=\sum_{m=-j_2}^{j_2}\sin\bigl(2(j_1+m)+1\bigr)\varphi .
$$

${j_1\ge j_2}$，所以${j=j_1+m}$都不小于 0。右边每一项就是$\sin\varphi\,\chi_j$。${0<\theta<2\pi}$时，除掉$\sin\varphi$，得${\chi_{j_1}\chi_{j_2}=\sum_j\chi_j}$。两边都是连续函数，所以两头也成立。

特征标相同，由[数权的那条定理](lesson:math.representation-theory.su2-representations#thm-weights-determine)，两边等价。
:::

读法：小的那一份有$2j_2+1$个:term[权]{id="math.representation-theory.weight"}（weight）。每个权把大的编号挪一次，挪到哪里，哪里就有一份。最多加上$j_2$，最少减去$j_2$，所以两头是和与差。

它又叫三角形规则（triangle rule）。$j_1$、$j_2$、$j$像三角形的三条边，哪一条都不超过另两条之和，压扁了也算。

回头看费米的实验。后面会说到，π 介子的编号是 1。质子和中子合称核子（nucleon），编号是$\frac12$。

$V_1\otimes V_{1/2}$只拆得出两份，编号是$\frac32$和$\frac12$。所以取定能量、方向和自旋以后，散射只剩两个数，见例 2。核力再复杂也这样，只要它分不清电荷。

边界情况：

- ${j_2=0}$时只有一份，就是$V_{j_1}$自己。乘上:term[平凡表示]{id="math.representation-theory.trivial-representation"}（trivial representation），什么也没变。
- $j_1$、$j_2$都是整数时，每一份都能给:term[旋转群]{id="math.representation-theory.rotation-group"}（rotation group）$\SO(3)$用，规则照旧。
- 设$l$是正整数，拿$V_1$去乘$V_l$。拆出来是三份，编号是$l$自己，加上大 1 和小 1 的两个。[张量积](lesson:math.representation-theory.tensor-products)第 3 题把这条规律当已知，现在补上了证明。

别的群没有这样干净。[$A_4$的 3 维表示](lesson:math.representation-theory.tensor-products#thm-tensor-multiplicity)自己乘自己，里面它自己就有两份。$\SU(2)$的两个:term[不可约表示]{id="math.representation-theory.irreducible-representation"}（irreducible representation）相乘，从来不重。所以报出$j$和$m$，就指明了是哪个状态。

### 441 个状态，21 架梯子

编号一大，差别就看得出来。$V_{10}\otimes V_{10}$有 441 个状态。一级一级降，要先后找 21 架梯子的顶，每找一架，都得和已经降出来的那些正交。照三角形规则，一眼就看出从 0 到 20 各一架。

量子力学那一节写过[角动量耦合的定理](lesson:physics.quantum-mechanics.adding-angular-momenta#thm-angular-momentum-addition)，说的就是这件事，当时没有证。现在证得出来了。

::anchor{id="thm-coupling-complete"}
**定理（角动量的耦合，coupling of angular momenta）**　设系统 1 的状态空间是一架$2j_1+1$级的梯子，系统 2 的是一架$2j_2+1$级的梯子，两者分得清，$2j_1$、$2j_2$都是非负整数。$\hat{\vb J}_1$、$\hat{\vb J}_2$依次是两者的角动量算符，${\hat{\vb J}=\hat{\vb J}_1+\hat{\vb J}_2}$。则$\hat J^2$的本征值恰好是$j(j+1)\hbar^2$，$j$从${\lvert j_1-j_2\rvert}$隔 1 取到${j_1+j_2}$，每个$j$恰好有一架$2j+1$级的梯子。$j$、$m$取定以后，$\hat J^2$、$\hat J_z$共同的归一化本征态$\ket{j,m}$不计相位恰好有一个，它们合起来是正交规范基。

:::proof
**证明**：照[配好的相位](lesson:physics.quantum-mechanics.angular-momentum#thm-angular-ladder-coefficients)取基，系统 1 的三个算符的矩阵就和$V_{j_1}$的一样。所以它的状态空间就是$V_{j_1}$，内积也是:term[不变内积]{id="math.representation-theory.invariant-inner-product"}（invariant inner product）。系统 2 同样。

合起来的空间是$V_{j_1}\otimes V_{j_2}$，由求导的那条定理，$\hat J_a$正是它的$i\hbar(\rho\otimes\rho')_*(s_a)$。

由三角形规则，空间是各$V_j$一份的直和。每个$\hat J_a$都留得住每一份。

在$V_j$里，$\hat J_z$的本征值是$m\hbar$，各一次。这里$m$从$-j$隔 1 取到$j$。这就是一架$2j+1$级的梯子，$\hat J^2$在上面[处处是$j(j+1)\hbar^2$](lesson:physics.quantum-mechanics.angular-momentum#thm-angular-spectrum)。所以$\hat J^2$的本征值正好是这些。

$j$不同，$j(j+1)$就不同。所以$\hat J^2$取$j(j+1)\hbar^2$的状态，都在$V_j$那一份里。里面$\hat J_z$取$m\hbar$的，除了乘一个数只有一个。归一化以后，$\ket{j,m}$不计相位就只有一个。

$\hat J^2$、$\hat J_z$都是厄米算符，本征值有一个不同，两个状态就正交。个数是各份维数之和，等于整个空间的维数，所以它们是正交规范基。
:::

读法：两份角动量合起来，每个许可的$j$都有，又都只有一架梯子。不必把每一级的状态仔细数过，比两列迹就够了。

### 每配掉一对，少 1

有哪几份知道了，每一份在哪里还没有指出来。把状态写成多项式，最高的一级能直接写出来。

前一份$V_{j_1}$照旧用变量$z_1$、$z_2$。后一份$V_{j_2}$换用$w_1$、$w_2$，免得混。把$p\otimes q$对应到乘积${p(z_1,z_2)\,q(w_1,w_2)}$，两边的单项式一一配上。

所以张量积里的状态，就是两组变量的多项式。前一组合起来总是$2j_1$次，后一组总是$2j_2$次。

有一个式子很特别，它是两组变量排成的行列式：

$$
z_1w_2-z_2w_1=\det\begin{pmatrix}z_1&w_1\\z_2&w_2\end{pmatrix}.
$$

两列都左乘$U^{-1}$，行列式乘上${\det U^{-1}=1}$，一点没变。照[多项式的约定](lesson:math.representation-theory.su2-representations#def-spin-j-representation)，朝上的箭头是$z_2$，朝下的是$-z_1$。代进去，它正是${\ket{\uparrow\downarrow}-\ket{\downarrow\uparrow}}$，也就是单态（singlet state），只差一个倍数。

::anchor{id="thm-highest-weight-polynomial"}
**定理**　设${k=0,1,\dots,2\min(j_1,j_2)}$，${j=j_1+j_2-k}$。在$V_{j_1}\otimes V_{j_2}$里，$V_j$那一份:term[权]{id="math.representation-theory.weight"}（weight）最高的一级，是${P_k=z_2^{2j_1-k}\,w_2^{2j_2-k}\,(z_1w_2-z_2w_1)^k}$的倍数。

:::proof
**证明**：升算符在每一边[把一个下标 1 换成 2](lesson:math.representation-theory.su2-representations#def-weight)，两边相加，就是

$$
\hat J_+=-\hbar\Bigl(z_2\pdv{}{z_1}+w_2\pdv{}{w_1}\Bigr).
$$

它把$z_2$、$w_2$都变成 0。作用在${z_1w_2-z_2w_1}$上，得到${-\hbar(z_2w_2-z_2w_2)=0}$。它照乘积的求导法则作用，所以${\hat J_+P_k=0}$。

$z_2$、$w_2$的权都是$\frac12$，行列式的权是 0，权相加。所以$P_k$的权是${\frac{2j_1-k}2+\frac{2j_2-k}2=j}$。

把$P_k$照各份分开。每一块的权都是$j$，升一次都是 0。在编号是$j'$的那一份里，升一次得 0 的只有最高一级，它的权是$j'$。编号不是$j$的份里，就算有权$j$的一级，它也不在顶上，升了不会是 0。

所以不是零的块，只能在$V_j$那一份里，正是它最高的一级。$P_k$是几个非零多项式之积，不是零，所以最高的一级就是它的倍数。
:::

读法：每配掉一对单态，总的编号就少 1。一对也不配，是$j_1+j_2$。小的那一份全配光，就到了两者之差。三角形规则的两头，这里看得见。

系数也藏在里面，展开就有。取${j_1=1}$、${j_2=\frac12}$、${k=1}$：

$$
P_1=z_2(z_1w_2-z_2w_1)=z_1z_2\,w_2-z_2^2\,w_1 .
$$

照升降的系数配好相位，${\ket{1,1}=z_2^2}$，${\ket{1,0}=-\sqrt2\,z_1z_2}$，${\ket\downarrow=-w_1}$。所以

$$
P_1=\ket{1,1}\ket\downarrow-\tfrac1{\sqrt2}\,\ket{1,0}\ket\uparrow .
$$

归一化，两个系数就是$\sqrt{\frac23}$和$-\sqrt{\frac13}$。这和量子力学那一节[例 2](lesson:physics.quantum-mechanics.adding-angular-momenta)降出来的一样，连正负号也一样。

正负号不是碰巧对上的。$P_k$里${m_1=j_1}$的一项，是$z_2^{2j_1}w_2^{2j_2-k}(-w_1)^k$。后一份从最高级往下降，每级也正好把一个$w_2$换成$-w_1$，再乘上正数。所以这一项的系数总是正的，合乎[那里的约定](lesson:physics.quantum-mechanics.adding-angular-momenta#def-clebsch-gordan)。

这些系数就是克莱布什-戈尔丹系数（Clebsch–Gordan coefficient）。通常查表，这里不多算。

### 怎样转都不动的一个

两份全配光，会怎样？

::anchor{id="thm-invariant-pairing"}
**定理**　$V_{j_1}\otimes V_{j_2}$里有怎样转都不变的非零向量，当且仅当${j_1=j_2}$。这时它们都是${(z_1w_2-z_2w_1)^{2j_1}}$的倍数。

:::proof
**证明**：不变的向量组成:term[平凡表示]{id="math.representation-theory.trivial-representation"}（trivial representation）的那些份，也就是$V_0$。由三角形规则，$V_0$出现当且仅当${\lvert j_1-j_2\rvert=0}$，而且只有一份。取${k=2j_1}$，最高的一级就是它的全部。
:::

读法：大小一样的两份才抵消得干净，抵消的办法只有一种。

有限群的那一条说，[要乘自己的对偶才行](lesson:math.representation-theory.tensor-products#thm-trivial-in-product)。这里每个维数只有一种，$V_j$的:term[对偶表示]{id="math.representation-theory.dual-representation"}（dual representation）也是$V_j$，所以乘自己就行。

${j_1=1}$时，这个不变量就是两支箭头的点积。${j_1=\frac12}$时，是单态。前一个对调两份不变，后一个变号。编号更大的呢？

### 对调两份

两份编号相同时，还可以把它们对调，$z$和$w$互换。[不变的归对称平方，变号的归反对称平方](lesson:math.representation-theory.tensor-products#def-symmetric-square)。

::anchor{id="thm-symmetric-square-su2"}
**定理**　设${j\ge\frac12}$。则:term[对称平方]{id="math.representation-theory.symmetric-square"}（symmetric square）$\Sym^2V_j$是$V_{2j}$、$V_{2j-2}$、$V_{2j-4}$……各一份的直和，:term[反对称平方]{id="math.representation-theory.alternating-square"}（alternating square）$\Lambda^2V_j$是$V_{2j-1}$、$V_{2j-3}$……各一份的直和，编号都不小于 0。

:::proof
**证明**：两组变量互换，${z_1w_2-z_2w_1}$变号，$z_2$和$w_2$的幂对调。两份编号相同，两个幂本来就一样高。所以$P_k$变成${(-1)^kP_k}$。

对调和每个转动能换先后，$V_{2j-k}$又只有一份，所以对调把这一份送回自己。由[舒尔引理](lesson:math.representation-theory.schur-lemma#thm-schur-scalar)，它在上面只是乘一个数，看$P_k$就知道是$(-1)^k$。$k$是偶数的归前一份，奇数的归后一份。
:::

读法：从最大的编号数起，一份不变，一份变号，轮着来。

不变量是${k=2j}$的那一份，所以乘的是$(-1)^{2j}$。整数的不变量对调不变，半整数的变号。转一圈变不变号的那个数，在这里又露了面。

拿它看一层 d 电子，这一段只当旁白。两个 d 电子，轨道的部分在$V_2\otimes V_2$里。对称的是 4、2、0，反对称的是 3、1。

电子是:term[全同粒子]{id="physics.quantum-mechanics.identical-particles"}（identical particles），轨道和自旋合起来对调，必须变号。所以 4、2、0 只能配自旋的单态，3、1 只能配三重态。个数是${15\times1+10\times3=45}$，正好是从 10 种里挑两种。

### 一个一个往上添

三份以上怎么办？先乘两份，拆开，再乘下一份。最常见的是许多个自旋$\frac12$。

$V_j$乘上$V_{1/2}$，编号大半格、小半格的各有一份。${j=0}$时没有后一份。所以每添一个，编号往上或者往下挪半格，不许走到零以下。

::anchor{id="thm-spin-half-power"}
**定理**　设$n$是正整数。$V_{1/2}^{\otimes n}$里，$V_j$的份数等于这样的走法的种数：从 0 出发，走$n$步，每步加$\frac12$或减$\frac12$，中途不小于 0，最后停在$j$。

:::proof
**证明**：对$n$归纳。${n=1}$时只有往上一步，得$V_{1/2}$一份。

设对$n$成立。$V_{1/2}^{\otimes n}$里的每一份，再乘上一个$V_{1/2}$，编号大半格、小半格的各给出一份，小到零以下的不算。所以每种$n$步的走法，恰好接上每个许可的下一步。
:::

读法：份数就是路的条数。每条路是一种不同的合成办法。

例如${n=4}$，停在 0 的有 2 条，停在 1 的有 3 条，停在 2 的有 1 条。维数是${2\times1+3\times3+1\times5=16}$，正好是$2^4$。

走法的种数有现成的式子。往上的步子记在第一行，往下的记在第二行，就是[对称群的表示与杨图](lesson:math.representation-theory.young-diagrams)第 5 题数的那种表。

边界情况：份数多于 1 时，单凭总的$j$、$m$，指不明是哪个状态了。两份相乘从来不重，是两份的事，三份就保不住。${n=3}$时，$V_{1/2}$已经有两份。哪几份该算不同，[舒尔引理](lesson:math.representation-theory.schur-lemma)第 5 题说过，拆法有无穷多种。

### 同一套算术，转的不是空间

回到开头。1932 年，中子刚发现，海森伯（Werner Heisenberg）就把质子和中子当作同一种粒子的两个状态来记账。两个状态，记账用的矩阵和自旋$\frac12$的一模一样。

往后几年，人们看出核力几乎分不清谁是质子、谁是中子。于是这套矩阵有了真的用处：把两个状态整个搅一搅，核力不变。1937 年，维格纳（Eugene Wigner）给它起了名字。

::anchor{id="def-isospin"}
把质子、中子看成一种粒子的两个状态，这两个状态张成$\C^2$。让$\SU(2)$只作用在粒子的种类上，不动位置，也不动自旋，几个粒子合起来时取张量积。几种粒子的状态组成这个$\SU(2)$的:term[不可约表示]{id="math.representation-theory.irreducible-representation"}（irreducible representation）$V_T$时，编号$T$叫作它们的:term[同位旋]{id="math.representation-theory.isospin"}（isospin）。

读法：转的是「是质子还是中子」，不是空间里的方向。所以它虽然带一个「旋」字，和转动没有关系。

质子、中子是$V_{1/2}$，:term[权]{id="math.representation-theory.weight"}（weight）依次是$\frac12$、$-\frac12$。有的书把两个正负号取反。

三种 π 介子几乎一样重，核力又把它们互相变来变去，所以归成一份。三维的不可约表示只有$V_1$。带正电的权是 1，不带电的是 0，带负电的是$-1$。

为什么这样定义：「核力分不清电荷」写成式子，就是它和这个$\SU(2)$的每个元素能换先后。前面的定理于是全部能用，一个字也不必改。

边界情况有两个：

- 它只是近似。电磁力认得电荷，$\pi^\pm$比$\pi^0$重约 3%。假定它守得住，算出来的比多半有百分之几的出入。
- 同位旋和角动量不能相加。两个$\SU(2)$是两个群，作用在状态的不同部分上。一个粒子可以各有一个编号，互不相干。

## 几何图像

![三行五列的 15 个点。横轴是 m1，从左到右是负 2、负 1、0、1、2。纵轴是 m2，从上到下是 1、0、负 1。三条折线把 15 个点分光。蓝色的从右上角沿最上面一行走到最左，再往下到左下角，经过 7 个点，标着 j 等于 3。黄色的从第二行最右边往左走到负 1 那一列，再往下一个，经过 5 个点，标着 j 等于 2。虚线的在最下面一行，从最右边走到 0，经过 3 个点，标着 j 等于 1](hooks.svg)

开头的钙原子。每个点是一个乘积$\ket{m_1}\ket{m_2}$，${m=m_1+m_2}$。往左或往下走一格，$m$都少 1。

所以每个钩子上的$m$，从最大到最小各出现一次，正好够一架梯子。三个钩子有 7、5、3 个点。这只是在数个数，不是说钩子上的点就是$\ket{j,m}$，那还要配系数。

![一张向右展开的网格。横轴是自旋二分之一的个数 n，从 0 到 4，纵轴是编号 j，从 0 到 2。每个圆圈里写着走法的种数。n 等于 0 时，j 等于 0 处是 1。n 等于 1 时，j 等于二分之一处是 1。n 等于 2 时，j 等于 1 和 0 处都是 1。n 等于 3 时，j 等于二分之三处是 1，二分之一处是 2。n 等于 4 时，j 等于 2 处是 1，1 处是 3，0 处是 2。相邻的圆圈用斜线连着，j 等于 0 的下面画着一条粗线](walks.svg)

一个一个往上添自旋$\frac12$。圆圈里是走法的种数。除了起点，每个数都等于左边连着它的数之和。粗线底下不许去，所以靠着粗线的圆圈，左边至多连着一个。

## 例题

### 例 1　岸边打转的叶子

河水顺着岸流，岸边慢，河心快，流线全是直的。一片叶子漂在岸边，却一边漂一边打转。水没有绕圈，叶子为什么转？这打转要不要费力？

1845 年，斯托克斯（George Stokes）研究流体的内摩擦，先问一小块水在怎样动。取这一小块的中心，离它$\vb r$远的地方，相对速度近似是$A\vb r$。这里$A$是三阶实矩阵，九个数。

摩擦由这九个数定。它给出的应力（stress）是三阶对称矩阵，设它随$A$线性地变，水又认不出方向。静止时就有的压强不算在内。要量几个数，才写得出这条规则？

**为什么想到这么做**：转一下，$A$变成$RAR\T$。每个数带两个方向，所以$A$在$V_1\otimes V_1$里。先拆开，再用:term[舒尔引理]{id="math.representation-theory.schur-lemma"}（Schur's lemma）一份一份去看。

**推导**：三角形规则给出${V_1\otimes V_1=V_2\oplus V_1\oplus V_0}$，${9=5+3+1}$。[立方体的 24 个旋转](lesson:math.representation-theory.tensor-products)把 5 维的再拆成 2 和 3。换成一切转动，就拆不开了。

对调两份是取转置。所以 5 和 1 在对称的部分，3 在反对称的部分：

- $V_0$：$\frac13(\tr A)I$，每个方向一样地胀。
- $V_1$：$\frac12(A-A\T)$，像一根轴带着打转。
- $V_2$：对称，迹为 0，一边拉一边压，体积不变。

让$x$轴顺着岸，朝右，$y$轴朝着河心，朝上。岸边的水，速度沿$x$轴，大小是$ky$，${k>0}$。所以只有第一行第二列不是 0。拆开来，

$$
\begin{pmatrix}0&k&0\\0&0&0\\0&0&0\end{pmatrix}=\frac k2\begin{pmatrix}0&1&0\\-1&0&0\\0&0&0\end{pmatrix}+\frac k2\begin{pmatrix}0&1&0\\1&0&0\\0&0&0\end{pmatrix}.
$$

前一块送出的速度是${\frac k2(y,-x)}$，正是以角速度$\frac k2$顺时针转。后一块沿$45^\circ$的方向拉，沿垂直的方向压。

再看规则。应力是对称矩阵，只有$V_0$和$V_2$。规则和转动能换先后，由[舒尔引理](lesson:math.representation-theory.schur-lemma#thm-schur)，不:term[等价]{id="math.representation-theory.equivalent-representations"}（equivalent）的两份之间只能是零。等价的，[只差一个倍数](lesson:math.representation-theory.schur-lemma#thm-hom-dimension)。

所以${V_0\to V_0}$一个数，${V_2\to V_2}$一个数，一共两个。这是在复数上数的，[实数上个数一样](lesson:math.representation-theory.tensor-products#thm-invariant-tensors)，张量积那一节说过理由。那条理由只看方程的系数，群有没有限不要紧。

$V_1$那一份无处可去，只能送成零。所以光打转不引起内摩擦，费力的是边拉边压的那一块。

**白话**：直直的剪切流，一半是转，一半是变形。叶子显出前一半，摩擦只认后一半。水、蜂蜜、空气，只要合乎这几条假设，黏性都用两个数说完。水几乎压不缩，$V_0$那一份几乎是零，平常只见到一个。

### 例 2　9 比 2 比 1

回到费米的实验。靶是质子$\mathrm p$，三种结果是

$$
\pi^+\mathrm p\to\pi^+\mathrm p,\qquad\pi^-\mathrm p\to\pi^0\mathrm n,\qquad\pi^-\mathrm p\to\pi^-\mathrm p ,
$$

$\mathrm n$是中子。设核力分不清电荷，又假设在那个能量上，只有总:term[同位旋]{id="math.representation-theory.isospin"}（isospin）$\frac32$的一份在起作用。三种机会的比是多少？

**为什么想到这么做**：机会既和方向有关，又和核子的自旋有关。先把它们都取定：能量多少，往哪个方向弹，碰撞前后自旋各是什么。

这样一来，剩下能变的只有粒子的种类。散射就是一个线性算子$S$，只作用在 π 和核子的种类上，和同位旋的$\SU(2)$能换先后。力的细节再复杂，:term[舒尔引理]{id="math.representation-theory.schur-lemma"}（Schur's lemma）也只给它留下很少几个数。

这里的$S$只管散射开的那一份，没有散射就是 0。

**推导**：π 是$V_1$，核子是$V_{1/2}$，${V_1\otimes V_{1/2}=V_{3/2}\oplus V_{1/2}}$，各一份。由[几份互不等价时的那条定理](lesson:math.representation-theory.schur-lemma#thm-intertwiner-blocks)，$S$在两份上各乘一个数。照假设，在$V_{1/2}$上乘 0，在$V_{3/2}$上乘$a$。

$\pi^+\mathrm p$的:term[权]{id="math.representation-theory.weight"}（weight）是${1+\frac12=\frac32}$，它整个在$V_{3/2}$里。所以振幅（amplitude）是$a$。

$\pi^-\mathrm p$的权是${-1+\frac12=-\frac12}$。$V_{3/2}$里权是$-\frac12$的那一级，由最低的$\ket{\pi^-\mathrm n}$升一次得到。升$\pi^-$的系数是$\sqrt2$，升中子的是 1，归一化以后是

$$
\ket{\tfrac32,-\tfrac12}=\sqrt{\tfrac23}\,\ket{\pi^0\mathrm n}+\sqrt{\tfrac13}\,\ket{\pi^-\mathrm p}.
$$

从$\ket{\pi^-\mathrm p}$出发，它在这一级上的分量是$\sqrt{\frac13}$。$S$乘上$a$，得

$$
S\ket{\pi^-\mathrm p}=\sqrt{\tfrac13}\,a\,\ket{\tfrac32,-\tfrac12}=\tfrac{\sqrt2}3\,a\,\ket{\pi^0\mathrm n}+\tfrac13\,a\,\ket{\pi^-\mathrm p}.
$$

机会是振幅的模平方。第一种是$\lvert a\rvert^2$，后两种是它的$\frac29$和$\frac19$。比就是${9:2:1}$。

换一个方向、换一种自旋，$a$会变，比不变。所以各个方向、各种自旋加起来，还是这个比。

带负电的 π 合起来是 3，带正电的是 9，正好三倍。

**白话**：力全藏在$a$里，一除就约掉了。剩下的比，只是「从 1 和$\frac12$里取出$\frac32$」的算术。

三倍不是对称自己给的，它还靠「只有$\frac32$管事」这条假设。布吕克纳猜那里有一个同位旋$\frac32$的共振（resonance），在它附近，这条假设才好用。能量低得多时，两份都有份，比就不是这个数。

## 常见误区

- 「两份角动量，最大是相加，最小是 0。」最小是两者之差。只有${j_1=j_2}$时才到得了 0。大的那一份，小的怎样抵也抵不光。
- 「:term[同位旋]{id="math.representation-theory.isospin"}（isospin）是一种自旋，该算进总角动量。」它不管空间的转动，不带角动量。它借用的只是$\SU(2)$的算术。
- 「有了三角形规则，就不必学升降算符了。」规则只说有哪几份。要问某个乘积在某一份里占多少，例 2 里的$\sqrt{\frac13}$，还得升一次，或者展开多项式。
