---
id: math.representation-theory.wigner-eckart
title: |
  维格纳-埃卡特定理
goal: |
  会识别张量算符，用维格纳-埃卡特定理把矩阵元拆成几何部分和约化矩阵元，并由它读出选择定则。
prerequisites: [math.representation-theory.clebsch-gordan, math.representation-theory.spherical-harmonics-so3, physics.quantum-mechanics.radiative-transitions]
minutes: 86
summary: |
  张量算符的矩阵元是克莱布什-戈尔丹系数乘一个和$m,m',q$无关的数。
status: reviewed
---

## 这一节要回答的问题

氘核由一个质子、一个中子粘成，自旋是 1，有三个状态。1939 年，拉比（Isidor Rabi）的小组报告，它的电荷分布不是圆的。

要说清一团电荷怎样不圆，照公式得有五个量。每个量夹在三个状态之间，各有九个数，一共 45 个。可是查今天的核数据表，氘核的这一栏只填着一个数。

另外 44 个去了哪里？质子的这一栏，为什么连一个数也没有？

## 讲解

### 九个积分，只做一个

先看一件做过的事。氢原子从 2p 落到 1s，放光的强弱由矩阵元（matrix element）$\mel{1\mathrm s}{\hat{\vb r}}{2\mathrm p,m}$定。$\hat{\vb r}$有三个分量，$m$有三个，所以是九个积分。

[辐射跃迁](lesson:physics.quantum-mechanics.radiative-transitions)例 1 只积了一个，是$z$配${m=0}$，约为$0.745\,a_\mu$。把它记作$c$。

别的八个要不要再积？2p 的三个波函数，是同一个只和$r$有关的函数，依次乘上

$$
-\tfrac1{\sqrt2}(x+iy),\qquad z,\qquad\tfrac1{\sqrt2}(x-iy) ,
$$

$m$依次是 1、0、$-1$。1s 只和$r$有关。所以每个积分里，要紧的只是两个坐标相乘。

$xy$、$yz$、$zx$正负抵消，积分是 0。$x^2$、$y^2$、$z^2$换一换轴就能对调，积分都相等。于是九个数一下子写全了：

| | ${m=1}$ | ${m=0}$ | ${m=-1}$ |
| --- | --- | --- | --- |
| $\hat x$ | $-\frac c{\sqrt2}$ | $0$ | $\frac c{\sqrt2}$ |
| $\hat y$ | $-\frac{ic}{\sqrt2}$ | $0$ | $-\frac{ic}{\sqrt2}$ |
| $\hat z$ | $0$ | $c$ | $0$ |

积分真的只做了一个，剩下的是换轴。

表还可以更干净。把三个算符也照 2p 的样子配一配，换成$-\frac1{\sqrt2}(\hat x+i\hat y)$、$\hat z$、$\frac1{\sqrt2}(\hat x-i\hat y)$。每一行就只剩一个数不是 0，三个数依次是$-c$、$c$、$-c$。

三个状态和三个算符，配法一模一样，这不像巧合。把状态转一下，$m$不同的会搅在一起，这早就知道了。算符是不是也会转，搅的方式也一样？

### 算符也跟着转

转动把波函数$f(\vb r)$变成$f(R^{-1}\vb r)$，记作$Uf$。算符$\hat T$跟着转，应该变成什么？

先把状态转回去，让$\hat T$作用，再转过来。这就是${U\hat TU^{-1}}$。它对转过的状态做的事，和$\hat T$对原来的状态做的一样。

拿「乘上一个函数$g$」来试。先转回去，得$f(R\vb r)$。乘上$g$，再转过来，得${g(R^{-1}\vb r)f(\vb r)}$。所以乘上$g$的算符，转过以后是乘上转过的$g$。

$g$取$rY_1^m$，也就是上面配好的三个，差一个公共的倍数。它们[怎样搅在一起](lesson:math.representation-theory.spherical-harmonics-so3#def-rotation-matrix-elements)，已经有名字，就是矩阵$D^1$。算符和状态搅法相同，原因就在这里。

把这个样子单独拎出来，给它一个名字。

::anchor{id="def-tensor-operator"}
设$V$、$W$是$\SU(2)$的连续有限维:term[表示]{id="math.representation-theory.representation"}（representation），$k$是非负整数，$\hat T^k_k,\hat T^k_{k-1},\dots,\hat T^k_{-k}$是$V$到$W$的$2k+1$个线性算符。如果对每个${U\in\SU(2)}$和每个$q$都有${U\hat T^k_qU^{-1}=\sum_{q'}D^k_{q'q}(U)\,\hat T^k_{q'}}$，就说这一组是$k$阶的:term[张量算符]{id="math.representation-theory.tensor-operator"}（tensor operator）。左边的$U^{-1}$作用在$V$上，$U$作用在$W$上，$D^k$是:term[维格纳$D$矩阵]{id="math.representation-theory.wigner-d-matrix"}（Wigner D-matrix）。

读法：把整组算符转一下，第$q$个变成什么，和梯子上的$\ket{k,q}$变成什么，是同一张表。

为什么说「一组」：单看一个算符，往往说不出它是几阶。要看它转起来和谁搅在一起，搅到的全部收齐，才算一组。

原子的状态空间是无穷维的。用的时候，取一个能级的几个状态当$V$，另一个能级的当$W$。算符先在$V$上作用，再只留下落在$W$里的部分。

转动不会把$W$里的状态带出去，也不会把$W$以外、和它正交的带进来。所以只留$W$的这一步和转动能换先后，前面的式子照样成立。

例子：

- ${k=0}$只有一个算符，转动不改变它。没有外场时原子的能量是这样，$r^2$也是。
- 一阶的就是矢量，像$\hat{\vb r}$、$\hat{\vb p}$、$\hat{\vb J}$。三个分量要先配一配，见下面。
- 乘上${r^kY_k^q}$，${q=k,\dots,-k}$，是$k$阶的。好几个粒子时，各乘各的再加起来，也是。

反例：$\hat x\hat y$单独一个，哪一阶都不是。绕$z$轴转$45^\circ$，它变成$\frac12(\hat y^2-\hat x^2)$，跑到外面去了。$\hat x^2$也不是。它是$\frac13r^2$加上$\frac13(3x^2-r^2)$，零阶的和二阶的各有一份。

::anchor{id="def-spherical-components"}
三个分量是$\hat V_x$、$\hat V_y$、$\hat V_z$的算符，如果像矢量那样转，也就是${U\hat V_aU^{-1}=\sum_bR_{ba}\hat V_b}$，$R$是$U$对应的转动，就叫作矢量算符（vector operator）。${\hat V_1=-\frac1{\sqrt2}(\hat V_x+i\hat V_y)}$，${\hat V_0=\hat V_z}$，${\hat V_{-1}=\frac1{\sqrt2}(\hat V_x-i\hat V_y)}$叫作它的球分量（spherical components），这三个组成一阶的张量算符。

读法：箭头还是那支箭头，只是换了一组基来报分量，好和$m$对上号。负号从$Y_1^1$来，换别的约定，后面的系数就对不上。

为什么是一阶：$\hat{\vb r}$的三个分量照这样配，前面看过，用的是矩阵$D^1$。别的矢量算符，三个分量转起来是同一张$R$。照同样的系数配，搅法也就一样。

### 查三条就够

45 个数要是全拴在一起，就该能从一个数出发，一级一级降出别的，连系数表也不查。例 1 就这样做，用的是下面几条式子。拿到一组算符，要验它合不合定义，也用这几条。

$U$有无穷多个，没法一个个去试。照[李代数的老办法](lesson:math.representation-theory.su2-representations#thm-derived-representation)，只看起步。

::anchor{id="thm-tensor-operator-commutators"}
**定理**　设$V$、$W$是$\SU(2)$的连续有限维:term[表示]{id="math.representation-theory.representation"}（representation），$\hat T_k,\dots,\hat T_{-k}$是$V$到$W$的$2k+1$个线性算符。它们组成$k$阶的:term[张量算符]{id="math.representation-theory.tensor-operator"}，当且仅当对每个$q$都有${\comm{\hat J_z}{\hat T_q}=\hbar q\,\hat T_q}$和${\comm{\hat J_\pm}{\hat T_q}=\hbar\sqrt{k(k+1)-q(q\pm1)}\;\hat T_{q\pm1}}$，系数是 0 时，右边就是 0。这里$\comm{\hat J}{\hat T}$指$\hat J\hat T-\hat T\hat J$，前一个$\hat J$作用在$W$上，后一个作用在$V$上。

:::proof
**证明**：$V$到$W$的全体线性算符，照[${U\cdot\hat T=U\hat TU^{-1}}$](lesson:math.representation-theory.tensor-products#thm-hom-tensor)也是一个表示。取${U=e^{ts_a}}$，在${t=0}$处求导，再乘上$i\hbar$。得到的作用是${\hat T\mapsto\hat J_a\hat T-\hat T\hat J_a}$。

取:term[自旋$j$的表示]{id="math.representation-theory.spin-j-representation"}（spin-$j$ representation），编号是$k$。让线性映射$\Phi$把它的基矢$\ket{k,q}$送到$\hat T_q$。$\Phi$就是一张对照表，左边是状态，右边是算符。

定义说的，正是$\Phi$和每个$U$能换先后。先转$\ket{k,q}$再查对照表，和先查对照表再转算符，结果一样。

升、降和$\hat J_z$作用在$\ket{k,q}$上，得到的正是定理里的几个系数。所以那几条对易关系说的，是$\Phi$和三个$\hat J_a$能换先后。

剩下只要说明，两种「能换先后」是一回事。和每个$U$能换先后，就和每个$e^{ts_a}$能换先后。两边在${t=0}$处求导，便和每个$\hat J_a$能换先后。

反过来，和三个$\hat J_a$能换先后，也就和它们的线性组合、和组合的指数能换先后。$\SU(2)$的[每个元素都是这样的指数](lesson:math.representation-theory.so3-su2#thm-su2-explicit)。
:::

读法：算符和$\hat J$的对易子，就是算符自己的升降。$\hat T_q$带着$q$这么多的:term[权]{id="math.representation-theory.weight"}（weight）。

手边就能试一个。总角动量自己的球分量是$-\frac1{\sqrt2}\hat J_+$、$\hat J_z$、$\frac1{\sqrt2}\hat J_-$。拿${q=0}$的升一次：

$$
\comm{\hat J_+}{\hat J_z}=-\hbar\hat J_+=\sqrt2\,\hbar\cdot\Bigl(-\tfrac1{\sqrt2}\hat J_+\Bigr).
$$

系数是${\sqrt{1\cdot2-0}=\sqrt2}$，得到的正是${q=1}$的那一个。所以负号和$\frac1{\sqrt2}$都不是随便写的。

### 几何一份，物理一份

现在回答开头。状态$\ket{j,m}$带着编号是$j$的角动量。算符$\hat T^k_q$转起来像$\ket{k,q}$。让后者作用在前者上，就像把两份角动量合起来。

合起来有什么，三角形规则早就说完了：每个$j'$至多一份。[π 介子打质子](lesson:math.representation-theory.clebsch-gordan)那道例题里，靠这一条，编号相同的两份之间只剩一个数。这里再用一次。

::anchor{id="thm-wigner-eckart"}
**定理（:term[维格纳-埃卡特定理]{id="math.representation-theory.wigner-eckart-theorem"}，Wigner–Eckart theorem）**　设$\ket{\alpha,j,m}$（$m$从$-j$到$j$）和$\ket{\alpha',j',m'}$（$m'$从$-j'$到$j'$）各是一架梯子的正交规范基，依次照:term[自旋$j$的表示]{id="math.representation-theory.spin-j-representation"}（spin-$j$ representation）$V_j$和$V_{j'}$变，相位配得使升降的系数都不为负。$\hat T^k_q$是$k$阶的:term[张量算符]{id="math.representation-theory.tensor-operator"}（tensor operator）。则有一个和$m$、$m'$、$q$都无关的复数$\langle\alpha'j'\Vert\hat T^k\Vert\alpha j\rangle$，使${\mel{\alpha',j',m'}{\hat T^k_q}{\alpha,j,m}=\braket{jm;kq}{j'm'}\,\langle\alpha'j'\Vert\hat T^k\Vert\alpha j\rangle}$对所有$m$、$m'$、$q$成立。$j'$不在${\lvert j-k\rvert,\dots,j+k}$里时，左边都是 0。

$\alpha$、$\alpha'$记的是别的编号，说明是哪一个能级。$\braket{jm;kq}{j'm'}$是[克莱布什-戈尔丹系数](lesson:physics.quantum-mechanics.adding-angular-momenta#def-clebsch-gordan)（Clebsch–Gordan coefficient），$j$在前，$k$在后。

:::proof
**证明**：规定线性映射${S:V_j\otimes V_k\to V_{j'}}$，把$\ket{j,m}\otimes\ket{k,q}$送到$\hat T^k_q\ket{\alpha,j,m}$落在第二架梯子里的部分。先看它和转动能不能换先后。把两个因子都转一下，$\ket{k,q}$变成${\sum_{q'}D^k_{q'q}(U)\ket{k,q'}}$，所以送到

$$
\sum_{q'}D^k_{q'q}(U)\,\hat T^k_{q'}\,U\ket{\alpha,j,m}=U\hat T^k_qU^{-1}\,U\ket{\alpha,j,m}=U\,\hat T^k_q\ket{\alpha,j,m} .
$$

右边是先送过去再转。取落在第二架梯子里的部分，也和转动能换先后。所以$S$是:term[交缠算子]{id="math.representation-theory.intertwiner"}（intertwining operator）。

由:term[克莱布什-戈尔丹分解]{id="math.representation-theory.clebsch-gordan-decomposition"}（Clebsch–Gordan decomposition）[那条定理](lesson:math.representation-theory.clebsch-gordan#thm-clebsch-gordan)，$V_j\otimes V_k$里每个编号$J$至多一份。由:term[舒尔引理]{id="math.representation-theory.schur-lemma"}（Schur's lemma），$S$在${J\ne j'}$的各份上[是零](lesson:math.representation-theory.schur-lemma#thm-schur)。$j'$不在范围里时，$S$整个是零。

$j'$在范围里时，取出${J=j'}$的那一份。把它的$\ket{J,M}$和第二架梯子的$\ket{\alpha',j',M}$一一对上。相位都照同样的规矩配好，升降的系数相同，所以这样对也是交缠算子。由[只剩一个数的那条](lesson:math.representation-theory.schur-lemma#thm-hom-dimension)，$S$在这一份上就是它乘一个数$r$。

最后把乘积展开成${\ket{j,m}\otimes\ket{k,q}=\sum_{J,M}\braket{jm;kq}{JM}\ket{J,M}}$，系数是实数，两种写法的展开用同一张表。作用$S$，只剩${J=j'}$的项。取$\ket{\alpha',j',m'}$的分量，就是$\braket{jm;kq}{j'm'}\,r$。
:::

照证明里的记号，拿一格当场对一下，取${j=k=1}$、${j'=0}$。展开$\ket{1,1}\otimes\ket{1,-1}$，$\ket{0,0}$前面的系数是$\frac1{\sqrt3}$。别的两份，编号是 1 和 2，被$S$送成零。所以$\hat T^1_{-1}\ket{\alpha,1,1}$落在第二架梯子里的部分，正是$\frac r{\sqrt3}\ket{\alpha',0,0}$。

::anchor{id="def-reduced-matrix-element"}
设$j'$在${\lvert j-k\rvert,\dots,j+k}$里。维格纳-埃卡特定理里那个和$m$、$m'$、$q$都无关的数$\langle\alpha'j'\Vert\hat T^k\Vert\alpha j\rangle$，叫作$\hat T^k$在这两架梯子之间的:term[约化矩阵元]{id="math.representation-theory.reduced-matrix-element"}（reduced matrix element）。

读法：矩阵元拆成两个因子。前一个查表就有，它只问三支箭头朝哪边，换什么算符、什么原子都一样。后一个要真去算，或者去量，力和波函数的细节全在里面。

为什么值得单独起名：它把「不用算就知道的」和「非算不可的」分开了。九个数、45 个数，非算不可的都只有一个。只要挑系数不为 0 的随便哪一个算出来，除以系数，就是它。

拿开头的表来对。系数$\braket{1m;1q}{00}$有三个不是 0，大小都是$\frac1{\sqrt3}$。$q$从 1 到$-1$，依次取正、负、正。

对应的三个矩阵元是$-c$、$c$、$-c$。所以约化矩阵元是$-\sqrt3\,c$，一个数管住九个。

再试一个大一点的。氢的 3d 落到 2p，${j=2}$，${j'=1}$，${k=1}$，一共 45 个数。从${m=0}$出发，三个系数的平方是

$$
\braket{2\,0;1\,0}{1\,0}^2=\tfrac25,\qquad\braket{2\,0;1\,{\pm1}}{1\,{\pm1}}^2=\tfrac1{10} .
$$

它们在系数表上查得到。不查表也求得出：把$V_2\otimes V_1$里的$\ket{1,1}$写成三项之和，升一次必须得 0，三项的比就定了。再往下降，就有$\ket{1,0}$和$\ket{1,-1}$。

比一比三个平方，落到${m'=0}$、1、$-1$的机会是 4 比 1 比 1。[辐射跃迁](lesson:physics.quantum-mechanics.radiative-transitions)第 5 题（3）在球面上积分，得到$\frac4{15}$、$\frac1{15}$、$\frac1{15}$，正是这个比。这里一个积分也没做。

两处要当心：

- 有的书把约化矩阵元另外除以$\sqrt{2j'+1}$，或者让$k$排在前面。换一种约定，数就变了，两边乘起来的矩阵元不变。从表里抄它，先看清是哪一种。
- 说「只差一个数」，指同一对能级、同一组算符。换一对能级，$\alpha$、$\alpha'$变了，这个数也就换了，两者之比几何管不着。

定理以两人命名。维格纳（Eugene Wigner）1927 年用转动给原子的能级分类，埃卡特（Carl Eckart）1930 年写了一篇长文，讲群论怎样用到原子上。

### 哪些不用算

系数是 0 的地方，矩阵元一定是 0，后一个因子是多少都不要紧。

::anchor{id="thm-tensor-selection-rules"}
**定理**　条件和记号同:term[维格纳-埃卡特定理]{id="math.representation-theory.wigner-eckart-theorem"}（Wigner–Eckart theorem）。如果$\mel{\alpha',j',m'}{\hat T^k_q}{\alpha,j,m}$不是 0，就一定有${m'=m+q}$，并且$j'$是${\lvert j-k\rvert}$、${\lvert j-k\rvert+1}$、……、${j+k}$中的一个。

:::proof
**证明**：由维格纳-埃卡特定理，不是 0 就要系数不是 0。两份合起来，$z$分量相加，所以${m'=m+q}$。$j'$的范围是三角形规则。
:::

读法：算符带来编号是$k$的一份角动量，状态收下它，账要平。大小照三角形算，$z$分量照加法算。

拿${k=1}$对照[电偶极的选择定则](lesson:physics.quantum-mechanics.radiative-transitions#thm-dipole-selection)。那里说$l$只能变 1。单靠转动，只得到$l$变 0 或者变 1，而且 0 不能到 0。

去掉「$l$不变」的，是另一种对称。$\hat{\vb r}$对着原点翻转要变号，所以[宇称](lesson:physics.quantum-mechanics.symmetries#thm-parity-selection)（parity）相同的两个状态之间就是 0。那里用多项式的恒等式，两件事一次证完，看不出谁管什么。

分开的好处是能推广。原子有许多电子，又带自旋时，$l$说不准了。可是整个原子一起转，总角动量$\hat{\vb J}$仍在，电偶极矩（electric dipole moment）仍是矢量算符。所以不计原子核的自旋，孤立的原子放出电偶极的光时，总有

$$
J'=J\ \text{或}\ J\pm1,\qquad J\text{、}J'\text{不同为 }0 ,
$$

宇称也一定改变。知道$J$和宇称就能用，不必知道每个电子在做什么。

边界情况：定理只说哪些是 0，没有说别的都不是 0。:term[约化矩阵元]{id="math.representation-theory.reduced-matrix-element"}（reduced matrix element）可以碰巧是 0，系数自己也可以。例如从${j=3}$、${m=2}$回到它自己，用二阶的${q=0}$。两条都满足，可是${\braket{3\,2;2\,0}{3\,2}=0}$。

### 箭头只剩影子

同一架梯子里面，还能说得更多。矢量算符在这里只剩一个数，可是梯子里本来就有一个矢量算符，就是$\hat{\vb J}$。两个用的是同一张系数表，那么一个就是另一个的倍数。

::anchor{id="thm-projection"}
**定理（:term[投影定理]{id="math.representation-theory.projection-theorem"}，projection theorem）**　设${j\ge\frac12}$，$\ket{j,m}$（$m$从$-j$到$j$）是一架梯子的正交规范基，$\hat{\vb J}$作用在里面不出去，$\hat{\vb V}$是矢量算符。则对所有$m$、$m'$和${a=x,y,z}$，有${\mel{j,m'}{\hat V_a}{j,m}=g\,\mel{j,m'}{\hat J_a}{j,m}}$，其中${g=\frac{\expval{\hat{\vb V}\cdot\hat{\vb J}}}{\hbar^2j(j+1)}}$。$\expval{\hat{\vb V}\cdot\hat{\vb J}}$是在这架梯子的状态里求平均，取哪个$m$都一样。

:::proof
**证明**：$\hat{\vb V}$和$\hat{\vb J}$的球分量都是一阶的:term[张量算符]{id="math.representation-theory.tensor-operator"}（tensor operator）。由:term[维格纳-埃卡特定理]{id="math.representation-theory.wigner-eckart-theorem"}（Wigner–Eckart theorem），在这架梯子里，两者的矩阵元是同一张系数表各乘一个数。${j\ge\frac12}$时$\hat{\vb J}$在梯子里不是零，它的那个数不是 0。所以前一个是后一个的$g$倍。

$g$是多少？$\hat J_a\ket{j,m}$还在梯子里。所以求$\hat{\vb V}\cdot\hat{\vb J}$的平均时，$\hat V_a$只在梯子里面作用，能换成$g\hat J_a$。于是${\expval{\hat{\vb V}\cdot\hat{\vb J}}=g\expval{\hat J^2}=g\hbar^2j(j+1)}$。
:::

读法：$j$取定以后，任何矢量都只看得见它在$\hat{\vb J}$上的影子。横着的那一份平均掉了。像一只绕轴快转的陀螺，身上插一支歪的箭，远看只剩沿轴的那一段。

拿一个电子的 2p、${j=\frac12}$试一次。问自旋$\hat{\vb S}$朝哪边。由${\hat{\vb L}=\hat{\vb J}-\hat{\vb S}}$，两边平方，

$$
\hat{\vb J}\cdot\hat{\vb S}=\tfrac12(\hat J^2+\hat S^2-\hat L^2)=\tfrac{\hbar^2}2\Bigl(\tfrac34+\tfrac34-2\Bigr)=-\tfrac{\hbar^2}4 .
$$

除以$\frac34\hbar^2$，${g=-\frac13}$。自旋平均起来朝着总角动量的反面，只有三分之一长。[角动量相加](lesson:physics.quantum-mechanics.adding-angular-momenta)例 2 由系数也看得出，这个状态里的自旋多半朝着反面。

磁场里原子的能级分开多少，靠一个朗德因子（Landé g-factor）。[塞曼效应](lesson:physics.quantum-mechanics.zeeman-effect)第 5 题用对易子一步步推出了一般的式子。它就是这里的$g$，$\hat{\vb V}$取轨道加两倍自旋。

边界情况：$\hat{\vb V}$可以把状态送出这架梯子，送出去的那部分，定理一个字也没说。

### 级数不够，形状看不见

二阶的算符，轮到电荷的形状了。

::anchor{id="def-charge-quadrupole"}
设一团粒子的电荷是$q_1,q_2,\dots$，位置从质心量起，是$\hat{\vb r}_1,\hat{\vb r}_2,\dots$。${\hat Q_\mu=\sum_iq_i\,\hat r_i^2\,Y_2^\mu(\uv r_i)}$，$\mu$从 2 到$-2$，这五个算符叫作它的电四极矩（electric quadrupole moment）的球分量，它们组成二阶的:term[张量算符]{id="math.representation-theory.tensor-operator"}（tensor operator）。

读法：五个里最好认的是${\mu=0}$，它正比于${\sum_iq_i(3z_i^2-r_i^2)}$。正电荷沿$z$轴拉长，它是正的，压扁了是负的，圆的是 0。

为什么要减$r^2$：不减的话，圆球也有数，看不出圆不圆。减了，也才是干干净净的二阶。

旁白：电磁学的[多极展开](lesson:physics.electromagnetism.multipole-expansion)也有:term[电四极矩]{id="physics.electromagnetism.quadrupole-moment"}。那里用直角坐标写，是$Q_{ij}$。这里换成了和$m$对得上号的五个。

$r^kY_k^\mu$换成更大的$k$，说的是更细的花样。那么一个自旋是$j$的东西，最细能有什么花样？

::anchor{id="thm-multipole-bound"}
**定理**　设$\ket{j,m}$（$m$从$-j$到$j$）是一架梯子，$\hat T^k_q$是$k$阶的张量算符，${k>2j}$。则对所有$m$、$m'$、$q$，${\mel{j,m'}{\hat T^k_q}{j,m}=0}$。

:::proof
**证明**：取${j'=j}$。三角形规则要${\lvert j-k\rvert\le j}$，也就是${k\le2j}$。
:::

读法：梯子只有$2j+1$级，$m$最多变$2j$。$\hat T^k_k$要一步跨$k$级，跨不过去。它是 0，照对易关系一级一级降下去，同一组的别的也都是 0。

所以质子的那一栏空着。它的自旋是$\frac12$，${2j=1}$，二阶的一概是 0。氘核的自旋是 1，${2j=2}$，四极矩够得着。

边界情况：$k$不超过$2j$时，也不保证不是 0，那要看东西本身。

### 什么时候用不上

定理靠的是「转一下还一样」。这一条坏了，账就对不平：

- 外加的磁场强到把不同的$j$混在一起，状态就不再是一架梯子。:term[投影定理]{id="math.representation-theory.projection-theorem"}（projection theorem）给出的$g$也跟着失效。
- 原子嵌在晶体里，四周的离子挑出了几个特别的方向。这时只剩下晶体的那几个转动，[同一个$V_j$还会裂开](lesson:math.representation-theory.tensor-products)，要改用那个有限群的:term[表示]{id="math.representation-theory.representation"}（representation）。有限群里，同一份可能出现两次，一个数就不够了。

## 几何图像

![上下两排短横线。下面一排三条，标着 m 等于负 1、0、1，属于 j 等于 1。上面一排五条，标着 m 撇从负 2 到 2，属于 j 撇等于 2。从下面每一条出发，各有三根线通到上面。往右上斜的是 q 等于 1，竖直的是 q 等于 0，往左上斜的是 q 等于负 1。线旁边标着数。从 m 等于 1 出发，往右、竖直、往左依次是 6、3、1。从 0 出发是 3、4、3。从负 1 出发是 1、3、6](one-number.svg)

一阶的算符，从${j=1}$的能级到${j'=2}$的能级。${3\times3\times5=45}$个矩阵元里，不是 0 的只有这九根线。

线的粗细和旁边的数，是系数的平方乘 6。它们再乘上同一个数，就是矩阵元的模平方。换一种原子，图不变，只换那一个数。

每一级出发的三个数，加起来都是 10。所以三种$q$一样强时，三级往上跳的机会一样大，不看$m$。

## 例题

### 例 1　氘核的另外 44 个数

查表，氘核的电四极矩是${Q=0.286\,\mathrm{fm^2}}$。照惯例，这个数说的是${m=1}$的状态里，${3z^2-r^2}$对电荷求平均，电荷以$e$为单位。

由它写出全部 45 个数。${m=0}$的氘核是什么形状？

**为什么想到这么做**：非算不可的只有一个，已经量出来了。别的可以查系数表。不查表也行：从最角上的一个数出发，用对易子一级一级往下降。

**推导**：把五个算符一齐除以$e$，再乘上同一个常数，使${\hat T_0=\sum(3\hat z^2-\hat r^2)}$。先看$\hat T_2$。它要$m$加 2，只有从$\ket{-1}$出发才有地方去。设${\hat T_2\ket{-1}=t\ket1}$。

降一次，用${\comm{\hat J_-}{\hat T_2}=2\hbar\hat T_1}$。${j=1}$的梯子每降一级乘$\sqrt2\,\hbar$，所以

$$
\begin{aligned}
\hat T_1\ket{-1}&=\tfrac1{2\hbar}\,\hat J_-\hat T_2\ket{-1}=\tfrac t{\sqrt2}\ket0,\\
\hat T_1\ket0&=-\tfrac1{2\hbar}\,\hat T_2\hat J_-\ket0=-\tfrac t{\sqrt2}\ket1 .
\end{aligned}
$$

再降一次，用${\comm{\hat J_-}{\hat T_1}=\sqrt6\,\hbar\hat T_0}$，得

$$
\hat T_0\ket1=\tfrac t{\sqrt6}\ket1,\qquad\hat T_0\ket0=-\tfrac{2t}{\sqrt6}\ket0,\qquad\hat T_0\ket{-1}=\tfrac t{\sqrt6}\ket{-1} .
$$

${m=1}$的平均就是$Q$，所以${t=\sqrt6\,Q}$。再降两次，全都有了。以$Q$为单位，写成$\hat T_q\ket m$得到的系数：

| | 从$\ket1$出发 | 从$\ket0$出发 | 从$\ket{-1}$出发 |
| --- | --- | --- | --- |
| $\hat T_2$ | $0$ | $0$ | $\sqrt6$ |
| $\hat T_1$ | $0$ | $-\sqrt3$ | $\sqrt3$ |
| $\hat T_0$ | $1$ | $-2$ | $1$ |
| $\hat T_{-1}$ | $\sqrt3$ | $-\sqrt3$ | $0$ |
| $\hat T_{-2}$ | $\sqrt6$ | $0$ | $0$ |

表里的每一格，只通到${m+q}$那一级，通到别的两级都是 0。不是 0 的一共九个，都是$Q$乘一个写死的数。

${m=\pm1}$时，${3z^2-r^2}$的平均是正的，电荷沿$z$轴拉长。${m=0}$时是$-2Q$，约$-0.572\,\mathrm{fm^2}$，压扁了，而且扁得更厉害。

**白话**：氘核不是只有一种形状，朝哪边、是长是扁，跟着状态走。可是这几种形状全拴在一起，量准一个，别的都定了。三个状态各占三分之一时，平均是${1-2+1=0}$。一堆朝向杂乱的氘核，看上去是圆的。

### 例 2　不带电的磁铁

中子不带电，却是一块小磁铁。以核磁子（nuclear magneton）为单位，质子的磁矩（magnetic moment）是 2.793，中子的是$-1.913$，两者之比是$-0.685$。不带电的凭什么有磁矩，又凭什么约是三分之二？

1964 年，:term[夸克]{id="physics.quantum-field-theory.quark"}（quark）刚提出来，贝格（Mirza Bég）、本杰明·李（Benjamin Lee）和派斯（Abraham Pais）就由对称算出了这个比。下面照夸克的说法重走一遍。

质子是两个 u、一个 d，中子反过来。夸克的自旋都是$\frac12$，设它们没有轨道角动量。同种的两个夸克自旋合成 1，这里当已知。

u 的电荷是$\frac23$，d 的是$-\frac13$。设两者一样重，磁矩就和电荷成正比。

**为什么想到这么做**：质子里有三支自旋的箭头，磁矩是三支按不同的份量加起来。它们各自朝哪边说不准。可是质子的总自旋是$\frac12$，每支箭头都只看得见它在$\hat{\vb J}$上的影子，:term[投影定理]{id="math.representation-theory.projection-theorem"}（projection theorem）正好用上。

**推导**：记两个 u 的总自旋是$\hat{\vb S}_{\mathrm u}$，编号是 1。d 的自旋是$\hat{\vb S}_{\mathrm d}$，编号是$\frac12$。两份合成${j=\frac12}$。磁矩算符是

$$
\hat{\boldsymbol\mu}=\frac2\hbar\bigl(\mu_{\mathrm u}\hat{\vb S}_{\mathrm u}+\mu_{\mathrm d}\hat{\vb S}_{\mathrm d}\bigr) ,
$$

$\mu_{\mathrm u}$、$\mu_{\mathrm d}$是单个夸克的磁矩。照前面 2p 的办法算点积，除以$\frac34\hbar^2$：

$$
\begin{aligned}
g_{\mathrm u}&=\frac{\frac34+2-\frac34}{2\cdot\frac34}=\frac43,\\
g_{\mathrm d}&=\frac{\frac34+\frac34-2}{2\cdot\frac34}=-\frac13 .
\end{aligned}
$$

所谓质子的磁矩，说的是${m=\frac12}$时的$z$分量。这时${\frac2\hbar\expval{\hat J_z}=1}$，所以

$$
\mu_{\mathrm p}=\tfrac43\mu_{\mathrm u}-\tfrac13\mu_{\mathrm d},\qquad\mu_{\mathrm n}=\tfrac43\mu_{\mathrm d}-\tfrac13\mu_{\mathrm u} .
$$

代入${\mu_{\mathrm u}=-2\mu_{\mathrm d}}$，得${\mu_{\mathrm p}=-3\mu_{\mathrm d}}$，${\mu_{\mathrm n}=2\mu_{\mathrm d}}$。比是$-\frac23$，和$-0.685$只差约 3%。

**白话**：中子里带电的零件，电荷加起来是 0，磁矩加起来却不是。两个 d 顺着总自旋，一个 u 反着，电荷又一负一正，两边的磁矩反而同向。

比值里没有夸克有多重，也没有它们怎样粘在一起，那些都约掉了。剩下的$\frac43$和$-\frac13$，只是两份自旋怎样合起来的算术。模型本身很粗，差的那 3% 就是它欠的账。

## 常见误区

- 「选择定则（selection rule）都满足，这个跃迁就一定发生。」它只管拦，不管放行。放行以后走多快，要看:term[约化矩阵元]{id="math.representation-theory.reduced-matrix-element"}（reduced matrix element）和频率，系数自己也可能碰巧是 0。
- 「约化矩阵元就是那些矩阵元的平均。」不是。开头的九个数里，约化矩阵元是$-\sqrt3\,c$，比哪一个都大。它是除掉系数以后剩下的数，换一种约定还会变。
- 「随便三个算符排成一列，就是矢量算符。」把三个坐标的平方$\hat x^2$、$\hat y^2$、$\hat z^2$排成一列。绕$z$轴转$45^\circ$，就冒出$\hat x\hat y$来，不在这一列里。是不是矢量，要看转起来合不合规矩，不看有几个。
