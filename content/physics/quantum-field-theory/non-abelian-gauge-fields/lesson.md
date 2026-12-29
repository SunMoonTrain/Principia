---
id: physics.quantum-field-theory.non-abelian-gauge-fields
title: |
  规范原理和杨-米尔斯场
goal: |
  会由「各处的相位可以各自改」推出电磁场，把相位换成矩阵得到杨-米尔斯场，并说明胶子为什么自己带颜色。
prerequisites: [physics.quantum-field-theory.dirac-field]
minutes: 124
summary: |
  约定可以各处各定，就逼出规范场；约定是矩阵时，场自己也带荷。
status: reviewed
---

## 这一节要回答的问题

1954 年 2 月，杨振宁在普林斯顿报告他和米尔斯（Robert Mills）的新理论。黑板上刚写出第一个式子，泡利（Wolfgang Pauli）就问：这个场的质量是多少？

杨说不知道。泡利再问，杨说这个问题很复杂，还没有结论。

泡利说，这算不上理由。杨愣了一会儿，坐了下来。最后是奥本海默开口，请他讲下去。

那个式子，是从一句很平常的话里逼出来的：约定可以各处各定。泡利为什么一看见它，就先问质量？

## 讲解

### 相位的零点，能不能各处各定

[复标量场](lesson:physics.quantum-field-theory.scalar-field-quantization#def-complex-scalar)（complex scalar field）和:term[狄拉克场]{id="physics.quantum-field-theory.dirac-field"}（Dirac field）有一个共同的对称。把每一处的相位都转同一个角度，规律不变。电荷守恒就是从这里来的。

可是「同一个角度」有点奇怪。相位从哪个方向数起，是人定的。我在这里定一个零点，月亮上的人为什么非得跟着用同一个，还得同时用？能不能各处各定？

要知道改约定会动到哪里，得先有拉格朗日密度（Lagrangian density）。[狄拉克场那一节](lesson:physics.quantum-field-theory.dirac-field)只写了方程和能量，没有写它。补上这一条，仍用:term[自然单位]{id="physics.quantum-field-theory.natural-units"}（natural units），${\hbar=c=1}$。

::anchor{id="thm-dirac-lagrangian"}
**定理（狄拉克场的拉格朗日密度）**　取${\mathcal L=\bar\psi(i\gamma^\mu\partial_\mu-m)\psi}$，${\bar\psi=\psi^\dagger\gamma^0}$，把$\psi$和$\psi^\dagger$的分量当作各自独立的场，变分时远处和始末两个时刻都不动。那么作用量取驻值，给出自由的:term[狄拉克方程]{id="physics.quantum-field-theory.dirac-equation"}（Dirac equation）。在它的解上，能量密度是$\psi^\dagger i\partial_t\psi$。整体的转动${\psi\to e^{-is}\psi}$给出的:term[守恒流]{id="physics.quantum-field-theory.conserved-current"}（conserved current），密度是$\psi^\dagger\psi$。

:::proof
**证明**：$\mathcal L$里没有$\psi^\dagger$的导数。对它变分，得${\gamma^0(i\gamma^\mu\partial_\mu-m)\psi=0}$，就是狄拉克方程。对$\psi$变分，得到的是同一条方程取共轭，没有新东西。

能量密度是动量密度乘$\partial_t\psi$，减去$\mathcal L$。含$\partial_t\psi$的只有$i\psi^\dagger\partial_t\psi$一项，所以动量密度是$i\psi^\dagger$。在解上${\mathcal L=0}$，剩下的就是${i\psi^\dagger\partial_t\psi}$。

转动的快慢是${K=-i\psi}$。[场的诺特定理](lesson:physics.quantum-field-theory.scalar-field-quantization#thm-field-noether)给出密度${i\psi^\dagger\cdot(-i\psi)=\psi^\dagger\psi}$。
:::

读法：把单个粒子的能量夹在$\psi^\dagger$和$\psi$当中。[那一节](lesson:physics.quantum-field-theory.dirac-field#thm-dirac-quanta)数出的能量和荷，用的正是这两样。

现在让$s$随地点、时刻变，写成$s(x)$。质量那一项不受影响，$\bar\psi$和$\psi$的相位正好抵消。导数却坏了：

$$
\partial_\mu\bigl(e^{-is}\psi\bigr)=e^{-is}\bigl(\partial_\mu\psi-i(\partial_\mu s)\psi\bigr) .
$$

毛病不在世界，在导数。导数是拿相邻两处的$\psi$相减。两处的零点不同，直接相减没有意义，就像拿人民币的数减去日元的数。

要减，得先换算。所以每一处还得带一张换算表，说明往旁边挪一点，零点差了多少。朝四个方向挪，就要四个数，记作$A_\mu$。把$\partial_\mu$换成

$$
D_\mu=\partial_\mu+iqA_\mu ,
$$

$q$是一个固定的数，说的是这种场对换算表认账认几份。约定一改，换算表跟着改。怎样改，由不得我们选。

::anchor{id="thm-forced-field"}
**定理（逼出来的场）**　设实数${q\ne0}$，$s(x)$是有连续二阶偏导数的实函数，$A_\mu(x)$是四个实函数，${D_\mu=\partial_\mu+iqA_\mu}$。把$\psi$换成$e^{-is}\psi$，同时把$A_\mu$换成$A_\mu'$。要对一切$\psi$都有${D_\mu'(e^{-is}\psi)=e^{-is}D_\mu\psi}$，当且仅当${A_\mu'=A_\mu+\frac1q\partial_\mu s}$。这时${\bar\psi(i\gamma^\mu D_\mu-m)\psi}$不变。

:::proof
**证明**：左边是${e^{-is}(\partial_\mu-i\partial_\mu s+iqA_\mu')\psi}$，右边是${e^{-is}(\partial_\mu+iqA_\mu)\psi}$。约掉$e^{-is}$，两边相差的只是乘在$\psi$上的一个数，它对一切$\psi$都是 0，就得到要的式子。
:::

读法：$\psi$的相位各处乱改，$A_\mu$替它记账，物理一点没有动。

::anchor{id="def-gauge-principle"}
一种对称的变换，本来各处都转得一样多。要求它在每一处、每一刻可以各转各的，规律仍然不变，这条要求叫作:term[规范原理]{id="physics.quantum-field-theory.gauge-principle"}（gauge principle）。为此添上的场$A_\mu$叫作规范场（gauge field）。${D_\mu}$作用以后，仍旧和$\psi$变得一样，叫作:term[协变导数]{id="physics.quantum-field-theory.covariant-derivative"}（covariant derivative）。

读法：约定是各处自己的事，规律不该管你怎样约定。

为什么要当成原理：它是一条要求，不是推出来的。没有$A_\mu$的自由电子场，自己也说得通。它值不值得信，要看带出来的场是不是真有。

光有这条要求，$A_\mu$也可以只是一张抄写约定的表，没有真的场。例如处处取$\frac1q\partial_\mu s$，电场、磁场就都是 0。它自己会动、会带能量，是另外添进去的，下面就来添。

边界情况：各处转得一样多时，${\partial_\mu s=0}$，换算表不用改，回到原来的对称。

这个$A_\mu$其实早就见过。取${s=-q\chi}$，两条变法成了${\psi\to e^{iq\chi}\psi}$和${A_\mu\to A_\mu-\partial_\mu\chi}$。四维势（four-potential）降下指标是${A_\mu=(\varphi,-\vb A)}$，所以

$$
\varphi\to\varphi-\pdv\chi t,\qquad\vb A\to\vb A+\nabla\chi .
$$

正是[波函数的规范变换](lesson:physics.quantum-mechanics.aharonov-bohm#thm-gauge-covariance)（gauge transformation）。那里先有电磁场，发现改了势，相位就得跟着转。这里只有电子，要求相位能随便转，电磁势就非有不可。

两处的转角差一个负号，$e^{-is}$是照[复标量场](lesson:physics.quantum-field-theory.scalar-field-quantization#def-complex-scalar)写的。换成矩阵以后也用它。

把$D_\mu$展开，多出来的一项是${-q\bar\psi\gamma^\mu\psi\,A_\mu}$。记${J^\mu=q\bar\psi\gamma^\mu\psi}$，它是四维电流（four-current），多出来的就是${-J_\mu A^\mu}$。电子和光怎样打交道，也一起定了。

外尔（Hermann Weyl）1918 年想让各处改的，是[长度的单位](lesson:math.differential-geometry.levi-civita-connection)。没有走通。1929 年他把长度换成相位，就通了。「规范」（gauge）原来说的是量尺，名字一直留到今天。

### 光为什么没有质量

$A_\mu$也是场，它自己怎样动？还是那一条要求：各处改约定，它的拉格朗日密度也不许变。

::anchor{id="thm-maxwell-forced"}
**定理（光自己的一项）**　设$\mathcal L_A$是实规范场$A_\mu$和它的一阶偏导数的二次式，系数是常数。又设它在换惯性系、空间反射和${A_\mu\to A_\mu+\frac1q\partial_\mu s}$下都不变。那么它是$F_{\mu\nu}F^{\mu\nu}$乘一个常数，${F_{\mu\nu}=\partial_\mu A_\nu-\partial_\nu A_\mu}$。这个常数取$-\frac14$，再加上外面给定的守恒电流的一项$-J_\mu A^\mu$，变分得到${\partial_\mu F^{\mu\nu}=J^\nu}$。

:::proof
**证明**：盯住一点。$s$在这一点的一阶、二阶偏导数可以随意取。拿它把这一点的$A_\mu$变成 0，再把${\partial_\mu A_\nu+\partial_\nu A_\mu}$变成 0。

$\mathcal L_A$不变，所以它只由剩下的$F_{\mu\nu}$定。$F_{\mu\nu}$里装的就是电场$\boldsymbol{\mathcal E}$和磁场$\vb B$。

二次又不怕转动的，只有$|\boldsymbol{\mathcal E}|^2$、$|\vb B|^2$和$\boldsymbol{\mathcal E}\cdot\vb B$。空间反射把电场反向，磁场不反，去掉第三个。换惯性系时，前两个要相减才不变，这正是${F_{\mu\nu}F^{\mu\nu}=2(|\vb B|^2-|\boldsymbol{\mathcal E}|^2)}$。

再变分，$A_\nu$改一点$\delta A_\nu$。第一项改了${-F^{\mu\nu}\partial_\mu\delta A_\nu}$。分部积分，成了${(\partial_\mu F^{\mu\nu})\delta A_\nu}$。第二项改了${-J^\nu\delta A_\nu}$，两份加起来是 0。
:::

读法：这是麦克斯韦方程组（Maxwell's equations）里有源的[两条](lesson:physics.special-relativity.covariant-maxwell#thm-inhomogeneous)。另外两条，有势就自动成立。

取$-\frac14$，是让能量为正，再挑一个$A_\mu$的单位。写成电场和磁场，就是[场的拉格朗日表述](lesson:physics.analytical-mechanics.field-lagrangian)第 8 题的密度。那里把它当已知，现在有了来历。

边界情况：$F_{\mu\nu}F^{\mu\nu}$的平方也不变。定理只管最简单的二次式。场很弱、变得很缓时，要紧的就是它。

不要求空间反射，也只多出$\boldsymbol{\mathcal E}\cdot\vb B$。它是一个全散度，变分时不进方程。

那么质量呢？[传播子那一节](lesson:physics.quantum-field-theory.propagators#thm-vector-repulsion)给矢量场写过质量项${\frac12m^2A_\mu A^\mu}$。约定一改，它就多出

$$
\frac{m^2}q A^\mu\partial_\mu s+\frac{m^2}{2q^2}\,\partial_\mu s\,\partial^\mu s .
$$

$s$随便取，这不会总是 0。所以质量项不许写。

光没有质量，在这里有了一个道理。没有质量，力就一直伸到远处，电磁力正是这样。可是要把同一条原理搬到只伸出几飞米的核力上，这就成了麻烦。

边界情况：不许写质量项，说的是只有$\psi$和$A_\mu$的时候。添上别的场，还有一条绕过去的路，这一节末尾再说。

### 哪个叫质子，也各处各定

质子和中子的质量只差千分之一多一点，核力也几乎分不出它们。1932 年海森伯（Werner Heisenberg）就把它们看作同一种粒子的两个状态，后来叫[同位旋](lesson:math.representation-theory.clebsch-gordan)（isospin）。

那么哪个状态叫质子，也是一个约定。我在这里定了，月亮上的人凭什么非得跟我定得一样？杨和米尔斯要的，就是让这个约定也各处各定。

先动手算一个。把两个状态写成一列，上面一格是质子，下面一格是中子。设到处都是质子，${\psi=\begin{pmatrix}1\\0\end{pmatrix}}$。现在沿$x$方向，每到一处，就把称呼拧一点：

$$
U=\begin{pmatrix}\cos\theta&-\sin\theta\\\sin\theta&\cos\theta\end{pmatrix},\qquad
\psi'=U\psi=\begin{pmatrix}\cos\theta\\\sin\theta\end{pmatrix},\qquad\theta=\theta(x) .
$$

世界一点没有变。可是求一次导，

$$
\dv{\psi'}x=\dv\theta x\begin{pmatrix}0&-1\\1&0\end{pmatrix}\psi' .
$$

它说质子正一路变成中子。要把这笔假账抵掉，补上去的就不能是一个数。数只会让两格各乘同一个倍数。它得把上面一格和下面一格连起来，得是一个矩阵。

右边那个矩阵是$-i\sigma_2$，$\sigma_2$是泡利矩阵（Pauli matrices）里的一个。所以换算表成了二阶的厄米矩阵。迹不是 0 的一份，只让两格转同一个相位，那是上面说过的老办法，不放进来。剩下的有三个实数：

$$
A_\mu=A_\mu^aT^a=\frac12\begin{pmatrix}A^3_\mu&A^1_\mu-iA^2_\mu\\A^1_\mu+iA^2_\mu&-A^3_\mu\end{pmatrix},\qquad T^a=\frac{\sigma_a}2 ,
$$

$a$重复，就从 1 加到 3。一个场成了三个场。

对角的一个，质子还是质子。不在对角线上的，把中子变成质子，或者反过来。电荷要守恒，所以这两种场的:term[量子]{id="physics.quantum-field-theory.field-quantum"}（quantum of the field）自己得带着电荷。三种，带的是$+1$、0、$-1$。

现在写成一般的。

::anchor{id="thm-matrix-gauge"}
**定理（约定是矩阵）**　设$\psi$有$n$份，每份是一个狄拉克旋量，$U(x)$是行列式为 1 的$n$阶酉矩阵，有连续的二阶偏导数。实数${g\ne0}$，$A_\mu$是迹为 0 的$n$阶厄米矩阵，${D_\mu=\partial_\mu+igA_\mu}$。把$\psi$换成$U\psi$，要对一切$\psi$都有${D_\mu'(U\psi)=UD_\mu\psi}$，当且仅当${A_\mu'=UA_\mu U^{-1}+\frac ig(\partial_\mu U)U^{-1}}$。新的$A_\mu'$仍是厄米的，迹仍是 0。

:::proof
**证明**：写开来，左边是${(\partial_\mu U)\psi+U\partial_\mu\psi+igA_\mu'U\psi}$，右边是${U\partial_\mu\psi+igUA_\mu\psi}$。对一切$\psi$相等，就是${igA_\mu'U=igUA_\mu-\partial_\mu U}$。右乘$U^{-1}$，除以$ig$。

${UU^\dagger=1}$两边求导，得知$(\partial_\mu U)U^{-1}$是反厄米的，乘$i$就厄米。行列式恒为 1，[它的迹](lesson:math.representation-theory.lie-algebras#thm-classical-lie-algebras)就是 0。
:::

读法：第二项是老朋友，${U=e^{-is}}$时就是$\frac1g\partial_\mu s$。新的是第一项里，$A_\mu$左右各多了一个矩阵。就算$U$处处相同，$A_\mu$自己也要跟着换。

光的第一项还是$A_\mu$自己，因为数和数可以换次序，$e^{-is}$和$e^{is}$就消掉了。改电子的约定，光子不受影响，它不带电。这里改了质子、中子的约定，三个场彼此也换了。所以它们自己带着这种荷。

### 次序换不得，场强就多一项

场强怎样写？照抄光的${\partial_\mu A_\nu-\partial_\nu A_\mu}$，约定一改，就冒出一大堆甩不掉的项。杨振宁从 1947 年起试过三四回，每回都算成一团糟，只好放下。1954 年他和米尔斯试着添上一个二次的项，乱七八糟的忽然全消了。

他们是试出来的。有一条路可以直接走过去。:term[协变导数]{id="physics.quantum-field-theory.covariant-derivative"}变得规矩，那么两个协变导数换个次序，差出来的也规矩。

对光算一次。普通导数可以换次序，剩下${[D_\mu,D_\nu]=iqF_{\mu\nu}}$。光的场强，正是先朝哪边走、后朝哪边走的差。那就拿它当定义。

::anchor{id="def-yang-mills-field"}
设${n\ge2}$，$A_\mu$是迹为 0 的$n$阶厄米矩阵，约定用行列式为 1 的$n$阶酉矩阵来改。由${[D_\mu,D_\nu]=igF_{\mu\nu}}$定出场强${F_{\mu\nu}=\partial_\mu A_\nu-\partial_\nu A_\mu+ig[A_\mu,A_\nu]}$，拉格朗日密度取${-\frac12\tr(F_{\mu\nu}F^{\mu\nu})}$。这样的规范场叫作:term[杨-米尔斯场]{id="physics.quantum-field-theory.yang-mills-field"}（Yang–Mills field）。

读法：两个方向的换算表，谁先谁后不一样，差出来的也算场强。

::anchor{id="thm-field-strength"}
**定理（场强怎样变）**　约定照$U$改，$A_\mu$换成${UA_\mu U^{-1}+\frac ig(\partial_\mu U)U^{-1}}$。那么场强${F_{\mu\nu}=\partial_\mu A_\nu-\partial_\nu A_\mu+ig[A_\mu,A_\nu]}$跟着变，${F_{\mu\nu}\to UF_{\mu\nu}U^{-1}}$，$\tr(F_{\mu\nu}F^{\mu\nu})$不变。

:::proof
**证明**：每个$D_\mu$都变成$UD_\mu U^{-1}$。两个相乘，当中的$U^{-1}U$消掉，所以$[D_\mu,D_\nu]$也变成$U[D_\mu,D_\nu]U^{-1}$。取迹时，前面的$U$可以绕到后面，和$U^{-1}$消掉。
:::

为什么要取迹：光的场强，改了约定一点不变。这里的$F_{\mu\nu}$还会左右各乘一个矩阵。取了迹，两个矩阵才消得掉，写出的$\mathcal L$才和约定无关。

边界情况：${n=1}$时，迹为 0 的一阶矩阵只有 0，什么也没有。电磁场用的是一个相位，不在这个定义里，对易子一项自动是 0。

要算的时候写成分量，挑一组$T^a$，使${\tr(T^aT^b)=\frac12\delta_{ab}}$。它们的对易子又由它们自己拼成，${[T^a,T^b]=if^{abc}T^c}$。$f^{abc}$是一组实数，对调任意两个指标就变号，${n=2}$时就是$\varepsilon_{abc}$。那么

$$
F^a_{\mu\nu}=\partial_\mu A^a_\nu-\partial_\nu A^a_\mu-gf^{abc}A^b_\mu A^c_\nu,\qquad\mathcal L=-\frac14F^a_{\mu\nu}F^{a\,\mu\nu} .
$$

（不少书把$g$反一个号，协变导数和场强里含$g$的正负号就都相反。）

质量项$m^2\tr(A_\mu A^\mu)$照旧过不了关。所以杨和米尔斯的三种粒子全没有质量，其中两种还带着电。这样的东西，谁也没有见过。

泡利问的就是它。1953 年，他自己已经写出几乎同样的理论。12 月他写信告诉派斯（Abraham Pais），这样做，得到的矢量介子（vector meson）静质量总是 0。

他没有发表。两个多月以后，杨走上讲台，讲的是他刚撞过的同一堵墙。

### 自己推自己

把${-\frac14F^a_{\mu\nu}F^{a\,\mu\nu}}$乘开，按$A$的次数排：

$$
-\tfrac14(\partial_\mu A^a_\nu-\partial_\nu A^a_\mu)^2+gf^{abc}(\partial_\mu A^a_\nu)A^{b\,\mu}A^{c\,\nu}-\tfrac14g^2f^{abc}f^{ade}A^b_\mu A^c_\nu A^{d\,\mu}A^{e\,\nu} .
$$

第一项和光一样，说的是场自己跑。第二项有三个$A$：三条线碰在一点，一份能变成两份。第三项有四个，四条线碰在一点。

后两样，光都没有。两束光迎面交叉，麦克斯韦方程说它们各走各的。这种场的两列波碰上了呢？第 1 题去判。

场是自己的源，方程里也看得见。

::anchor{id="thm-yang-mills-equation"}
**定理（自己是自己的源）**　:term[杨-米尔斯场]{id="physics.quantum-field-theory.yang-mills-field"}和$n$份:term[狄拉克场]{id="physics.quantum-field-theory.dirac-field"}，拉格朗日密度是${-\frac14F^a_{\mu\nu}F^{a\,\mu\nu}+\bar\psi(i\gamma^\mu D_\mu-m)\psi}$。对$A^a_\nu$变分，得${\partial_\mu F^{a\,\mu\nu}=J^{a\,\nu}+gf^{abc}A^b_\mu F^{c\,\mu\nu}}$，${J^{a\,\nu}=g\bar\psi\gamma^\nu T^a\psi}$。

:::proof
**证明**：$\bar\psi$的一项含$A$的部分是$-J^a_\nu A^{a\,\nu}$。前一项里，$F$含导数的两份照光的办法分部积分，给出$\partial_\mu F^{a\,\mu\nu}$。

$F$里还有两个$A$相乘的一份，也要变分。两个$A$各变一次，得数相等，合起来是${gf^{abc}F^{a\,\mu\nu}A^b_\mu\,\delta A^c_\nu}$。把$a$和$c$换个名字，$f$变一次号，移到右边就是定理。
:::

读法：右边第一份是质子、中子，或者别的带荷的东西。第二份是场自己。把物质全拿走，第二份还在。

边界情况：$A$很弱时，第二份是两个小量相乘，可以不管，每个$a$各是一种光。所以头一步常把它们当几种光来算，后面算:term[夸克]{id="physics.quantum-field-theory.quark"}（quark）之间的力就是这样。

### 把一个分量当成磁场

:term[狄拉克方程]{id="physics.quantum-field-theory.dirac-equation"}送给电子一个意外：它像一根小磁针，g 因子（g-factor）是 2，不用谁去规定。这种场带着荷，自旋又是 1，放进磁场里也该像一根小磁针。它的 g 因子是几？

这个数很要紧。绕圈要花能量，磁针顺着磁场又省能量。省得过来省不过来，看的就是它。

照${n=2}$算。拿$A^3$当外加的磁场，另外两个合成一个复的场${W_\mu=\frac1{\sqrt2}(A^1_\mu-iA^2_\mu)}$。它就是矩阵里右上角的那一格，除去了一个倍数。

场强照${f^{abc}=\varepsilon_{abc}}$写开，两个$A$相乘的一份是

$$
F^1:\ -g(A^2_\mu A^3_\nu-A^3_\mu A^2_\nu),\qquad F^2:\ -g(A^3_\mu A^1_\nu-A^1_\mu A^3_\nu),\qquad F^3:\ -g(A^1_\mu A^2_\nu-A^2_\mu A^1_\nu) .
$$

前两份照$W$的样子合起来，也就是第一份减去$i$乘第二份，再除以$\sqrt2$。同一个$A^3$的归在一起：

$$
\frac{ig}{\sqrt2}\bigl[A^3_\mu(A^1_\nu-iA^2_\nu)-A^3_\nu(A^1_\mu-iA^2_\mu)\bigr]=ig\bigl(A^3_\mu W_\nu-A^3_\nu W_\mu\bigr) .
$$

每一项都是一个$W$配一个$A^3$，正好并进导数里。第三份换成$W$和$W^*$来写。把${W_\mu^*W_\nu}$乘开，减去它的共轭，得

$$
W_\mu^*W_\nu-W_\mu W_\nu^*=-i\bigl(A^1_\mu A^2_\nu-A^2_\mu A^1_\nu\bigr) .
$$

两样都代回去，结果是

$$
\begin{aligned}
\tfrac1{\sqrt2}\bigl(F^1_{\mu\nu}-iF^2_{\mu\nu}\bigr)&=\mathcal D_\mu W_\nu-\mathcal D_\nu W_\mu,\qquad\mathcal D_\mu=\partial_\mu+igA^3_\mu ,\\
F^3_{\mu\nu}&=f_{\mu\nu}-ig\bigl(W_\mu^*W_\nu-W_\mu W_\nu^*\bigr) ,
\end{aligned}
$$

${f_{\mu\nu}=\partial_\mu A^3_\nu-\partial_\nu A^3_\mu}$是外加的场强。

第一行说，$W$是一个带电的场，对$A^3$来说电荷是$g$。第二行多出来的那一块，光是没有的。磁矩的一半就藏在里面。

::anchor{id="thm-vector-moment"}
**定理（磁矩也是两倍）**　${n=2}$的:term[杨-米尔斯场]{id="physics.quantum-field-theory.yang-mills-field"}，没有别的源。$A^3$给出外加的匀强磁场$\vb B$，不随时间变，没有电场，${A^3_0=0}$，$W_\mu$很弱，方程只留它的一次项，并选约定使${\mathcal D_\mu W^\mu=0}$。那么${W^\nu\propto e^{-iEt}}$时，空间的三个分量满足${E^2\vb W=\bigl(\boldsymbol\pi^2-2g\,\hat{\vb S}\cdot\vb B\bigr)\vb W}$。这里${\boldsymbol\pi=-i\nabla-g\vb A^3}$，${(\hat S_k)_{jl}=-i\varepsilon_{kjl}}$是自旋 1 的三个矩阵，所以电荷是$g$的这种粒子，g 因子是 2。

:::proof
**证明**：拉格朗日密度里含两个$W$的，是

$$
-\tfrac12\bigl|\mathcal D_\mu W_\nu-\mathcal D_\nu W_\mu\bigr|^2+ig\,f^{\mu\nu}W_\mu^*W_\nu ,
$$

前一项的平方照度规配对。后一项是$F^3$的平方里的交叉项：括号里两块对调$\mu$、$\nu$就互换，所以给出一样大的两份。对$W_\nu^*$变分，

$$
\mathcal D_\mu\mathcal D^\mu W^\nu-\mathcal D_\mu\mathcal D^\nu W^\mu-ig\,f^{\mu\nu}W_\mu=0 .
$$

中间一项换个次序。${\mathcal D^\nu\mathcal D_\mu W^\mu}$照约定是 0。

这样的约定总选得到。不绕$T^3$，只绕另外两个把约定改一点点，$W_\mu$就添上一份$\mathcal D_\mu\eta$。这里$\eta$是一个小的复函数，挑它，就能把$\mathcal D_\mu W^\mu$抵成 0。

换次序的差是${igf^{\mu\nu}W_\mu}$。于是又添了一份一模一样的：

$$
\mathcal D_\mu\mathcal D^\mu W^\nu-2ig\,f^{\mu\nu}W_\mu=0 .
$$

只有磁场时，${f^{jk}=-\sum_l\varepsilon_{jkl}B_l}$，第二项的空间部分是${2ig\,\vb W\times\vb B}$。照$\hat{\vb S}$的式子，${\vb W\times\vb B=i(\hat{\vb S}\cdot\vb B)\vb W}$。前一项是${(-E^2+\boldsymbol\pi^2)\vb W}$。合起来就是定理。

和电子比。[狄拉克方程那一节](lesson:physics.quantum-field-theory.dirac-equation)例 2，平方以后是${E^2=m^2+\boldsymbol\pi^2-q\,\boldsymbol\sigma\cdot\vb B}$，也就是${m^2+\boldsymbol\pi^2-2q\,\hat{\vb S}\cdot\vb B}$，${\hat{\vb S}=\frac12\boldsymbol\sigma}$。样子相同，[那里的 g 因子是 2](lesson:physics.quantum-field-theory.dirac-equation#thm-dirac-moment)，这里也是。
:::

读法：这里有两个 g。斜体的$g$是耦合，也就是电荷的大小，由实验定。g 因子说的是磁矩和自旋之比，不管$g$多大都是 2。

合成 2 的是两份$igf^{\mu\nu}$，来历不同。一份是导数换次序换出来的，凡是带电的矢量场都有。另一份来自场强里$A$乘$A$的那一项。没有后一份，g 因子就只有 1。

边界情况：

- 给$W$另外添上质量$m$，式子右边只多一个$m^2$，2 不变。这时不用选约定：磁场匀强，对方程取散度，自己就得到${\mathcal D_\mu W^\mu=0}$。质量从哪里来，下面再说。
- 别的$n$，把任意一个$T^a$的方向当作磁场，结论一样。电荷$g$换成那种粒子实际带的份数。
- 磁场不匀时，形状相同，只要变得缓。没有质量时，最低的一级要另外当心，见[渐近自由](lesson:physics.quantum-field-theory.asymptotic-freedom)。

那一节全靠这个 2。

### 用错了地方，用对了东西

杨和米尔斯想用它讲核力。没有讲成。质子和中子毕竟不一样重，也没有人见过那三种没有质量的粒子。

它真正的用处在更里面一层。

::anchor{id="def-color-charge"}
每一味:term[夸克]{id="physics.quantum-field-theory.quark"}（quark）都有三种状态，叫作红、绿、蓝，写成一列$(\psi_{\mathrm r},\psi_{\mathrm g},\psi_{\mathrm b})$。这种三选一的内部状态叫作:term[颜色]{id="physics.quantum-field-theory.color-charge"}（color）。几个夸克、反夸克合起来的状态，要是用任何一个行列式为 1 的三阶酉矩阵去换颜色都不变，就说它没有颜色，也叫色单态（color singlet）。

读法：和看得见的颜色没有关系，只是三个名字。

为什么要它：1964 年，格林伯格（Oscar Greenberg）说夸克还藏着一种「三」。第二年，韩茂荣和南部阳一郎把它当成一种荷。不然[三个一样的夸克](lesson:math.representation-theory.young-diagrams)挤在一起，就犯了泡利的规矩。

边界情况：一个夸克配一个反夸克，没有颜色的配法只有一种，就是三种各占一份，${\frac1{\sqrt3}(\mathrm r\bar{\mathrm r}+\mathrm g\bar{\mathrm g}+\mathrm b\bar{\mathrm b})}$。单独一个夸克，怎样也不算没有颜色。

哪一种叫红，也该各处各定。1970 年代初，弗里奇（Harald Fritzsch）、盖尔曼（Murray Gell-Mann）等人就这样写出了强作用。

::anchor{id="def-gluon"}
夸克的三种颜色，各处可以用各自的一个行列式为 1 的三阶酉矩阵来改，这样得到${n=3}$的:term[杨-米尔斯场]{id="physics.quantum-field-theory.yang-mills-field"}。它的:term[量子]{id="physics.quantum-field-theory.field-quantum"}（quantum of the field）叫作:term[胶子]{id="physics.quantum-field-theory.gluon"}（gluon），独立的有 8 种。

为什么是 8：三阶厄米矩阵有 9 个实数，迹为 0 去掉 1 个。迹的那一份，见第 8 题。

具体取哪 8 个$T^a$？六个不在对角线上，每两种颜色配两个，照$\frac12\sigma_1$、$\frac12\sigma_2$的样子填。例如红绿之间的一个，红绿、绿红两格是$\frac12$，其余是 0。对角的有两个：

$$
\frac12\begin{pmatrix}1&&\\&-1&\\&&0\end{pmatrix},\qquad\frac1{2\sqrt3}\begin{pmatrix}1&&\\&1&\\&&-2\end{pmatrix} .
$$

读法：一个红夸克放出一个胶子，变成绿的，胶子就带走一份红、一份反绿。光子不带电，胶子带颜色，所以胶子也能放出胶子。

夸克之间交换一个胶子，力是推还是拉？两头各配一个矩阵，8 种胶子各出一份。先把这 8 份加起来。

::anchor{id="thm-color-swap"}
**定理（交换胶子就是交换颜色）**　$T^a$取上面 8 个。作用在两个夸克的颜色上，${\sum_aT^a\otimes T^a=\frac12\bigl(P-\frac13\bigr)}$，$P$把两个夸克的颜色对调，$\otimes$前后两个矩阵各管一个夸克。单独一个夸克，${\sum_aT^aT^a=\frac43}$。

:::proof
**证明**：先看不在对角线上的。红绿之间的两个合起来，把「红，绿」变成$\frac12$份「绿，红」。反过来也一样，别的状态得 0。

另外两对颜色照样。所以两种颜色不同时，它们给出$\frac12P$。

再看对角的两个。

两个都红，得${\frac14+\frac1{12}=\frac13}$。一红一绿，得${-\frac14+\frac1{12}=-\frac16}$。一红一蓝，只有第二个管用，得${-\frac2{12}=-\frac16}$。别的组合都是这两种得数。

合起来：颜色相同时是${\frac13=\frac12(1-\frac13)}$，颜色不同时是${\frac12P-\frac16}$。两种情形都是$\frac12(P-\frac13)$。

单独一个红夸克：对角的两个平方相加，得$\frac13$。红绿的两个、红蓝的两个，各给$\frac12$。总共$\frac43$。
:::

换成反夸克，矩阵也要换。反夸克的相位倒着转，夸克乘$U$，它就乘$U^*$。${U=e^{-is^aT^a}}$取共轭，$T^a$的位置上就成了$-T^{a*}$。光的时候$T^a$是数 1，这就是电荷反号。

::anchor{id="thm-one-gluon"}
**定理（交换一个胶子的力）**　两个静止的夸克相距$R$，颜色的状态是${\sum_aT^a\otimes T^a}$的本征态，本征值是$C$。只算交换一个胶子，作用能是${U=C\,\frac{\alpha_s}R}$，${\alpha_s=\frac{g^2}{4\pi}}$。$C$为正是推，为负是拉。换成夸克和反夸克，后一个$T^a$改成$-T^{a*}$。

:::proof
**证明思路**：只算一次来往，$A$乘$A$的项还用不上，8 种胶子就像 8 种光子。[同号相斥](lesson:physics.quantum-field-theory.propagators#thm-vector-repulsion)的式子是${U=\frac{q_1q_2}{4\pi R}}$。把两个电荷各换成矩阵$gT^a$，8 份加起来，是${\frac{g^2}{4\pi R}\sum_aT^a\otimes T^a}$。在本征态上，后面的和就是数$C$。
:::

读法：电荷只有一种乘法，同号推、异号拉。颜色有好几种配法，要看两个颜色怎样配。

边界情况：只有$\alpha_s$不大时，交换一个才说得过去。丢掉的下一级，相对大小是$\alpha_s$上下。例 2 取$0.3$，所以只算得准量级。

$\alpha_s$在近处才小，道理见[渐近自由](lesson:physics.quantum-field-theory.asymptotic-freedom)。离开一个质子那么远，这个式子就完全不能用了。

### 泡利的问题，等到了两个答案

强作用之外，弱作用也归这一类。原子核的 β 衰变，就是它做的。凭什么说它也是规范场？先看一个量到的事实。

弱作用有多强，可以由衰变的快慢倒推：放出的能量相同时，作用越强，衰变越快。μ 子（muon）平均活 2.2 微秒，由它的寿命和质量推出一个数。某些原子核放出正电子，由它们的寿命和放出的能量，又推出一个数。两个数依次是

$$
1.166\times10^{-5}\,\mathrm{GeV^{-2}}\qquad\text{和}\qquad1.136\times10^{-5}\,\mathrm{GeV^{-2}} .
$$

（照粒子数据组 2024 年的值，修正都已算上。）

两者之比是$0.974$，差不到$3\%$。μ 子是一个点，质子里却塞满了:term[夸克]{id="physics.quantum-field-theory.quark"}和:term[胶子]{id="physics.quantum-field-theory.gluon"}。凭什么这样接近？

第 5 题去找道理。剩下的一点点差，第 5 题末尾再问。

那么没有质量、又带着荷的粒子，为什么从来没有见过？1954 年，杨答不出，泡利也没有答案。后来知道，两种力给了两个不同的答案。

弱作用的那几种，真的有质量。$\mathcal L$里照样不写质量项，质量是从:term[真空]{id="physics.quantum-field-theory.vacuum"}（vacuum）里得来的，见[自发对称破缺](lesson:physics.quantum-field-theory.spontaneous-symmetry-breaking)。

强作用的胶子，真的没有质量。它们却跑不出来，见[夸克禁闭](lesson:physics.quantum-field-theory.quark-confinement)。

## 几何图像

![上下两行，每行八个小圆，从左到右排开，圆里各有一支箭头。上一行标着大家用一个约定，箭头都朝上。下一行标着各处各定，箭头顺时针转过的角度依次是 0、20、50、90、70、40、40、10 度。下一行相邻两圆之间写着差多少，依次是正 20、正 30、正 40、负 20、负 30、0、负 30](local-phase.svg)

箭头是$\psi$的相位，$s$为正时，$e^{-is}$让它顺时针转。两行说的是同一个世界。

下一行里，光看箭头，好像相位一路在变。两圆之间的数记下约定差多少，就是换算表$A_\mu$多出来的那一份。两样一减，什么也没有变。

![三幅并排的小图。第一幅，一条电子线从左到右，当中往上放出一条波浪线，标着光子，不带电。第二幅，红夸克的线从左边走到当中，红色拐到上面，绿色从上面下来，接着往右走，标着绿夸克，上面并排的红绿两条合起来标着胶子。第三幅，三对并排的线从中心朝上、左下、右下伸出，每一对标着胶子，相邻两对共用一种颜色，三种颜色是红、绿、蓝](color-flow.svg)

箭头是:term[颜色]{id="physics.quantum-field-theory.color-charge"}走的方向。第二、三幅里，一种颜色画成一条线，走到哪里都不断。

:term[胶子]{id="physics.quantum-field-theory.gluon"}要画两条，一条是颜色，一条倒着走，算反颜色。带着两条线，三个胶子就接得起来。光子一条也没有。

## 例题

### 例 1　拿一个什么也没有的场去考场强

杨振宁头几回照抄光的办法，场强只写${\partial_\mu A_\nu-\partial_\nu A_\mu}$。拿一个最不会错的例子去考它。

本来没有场，${A_\mu=0}$。取${n=2}$，只把称呼改一改，${U=e^{-iaxT^1}e^{-ibyT^2}}$，两个系数都是常数。改名改不出东西来，场强应该还是 0。

（1）改名以后，$A_x$、$A_y$是什么？（2）照抄的场强是多少？（3）添上$ig[A_x,A_y]$呢？

**为什么想到这么做**：判断一个式子对不对，先拿答案明摆着的情形去试。这里两根轴的转动换不得次序，正好碰到要害。

**推导**：（1）用${A_\mu'=\frac ig(\partial_\mu U)U^{-1}}$。对$x$求导，拉下来一个$-iaT^1$，所以${A_x=\frac agT^1}$。对$y$求导，拉下来的$-ibT^2$夹在当中：

$$
A_y=\frac bg\,e^{-iaxT^1}T^2e^{iaxT^1}=\frac bg\bigl(T^2\cos ax+T^3\sin ax\bigr) .
$$

后一个等号可以这样查。${x=0}$时两边相同。两边对$x$求导，左边是$-ia$乘上它和$T^1$的对易子。由${[T^1,T^2]=iT^3}$和${[T^1,T^3]=-iT^2}$，右边满足同一个方程。

（2）$A_x$不随$y$变，所以

$$
\partial_xA_y-\partial_yA_x=\frac{ab}g\bigl(-T^2\sin ax+T^3\cos ax\bigr) .
$$

大小处处一样，不是 0。

（3）对易子的一份是

$$
ig\cdot\frac{ab}{g^2}\bigl([T^1,T^2]\cos ax+[T^1,T^3]\sin ax\bigr)=\frac{ab}g\bigl(-T^3\cos ax+T^2\sin ax\bigr) .
$$

和（2）正好抵消，场强是 0。

**白话**：照抄的式子，会把改名字当成真的场。二次的那一项不是随手添的装饰，它负责把假账销掉。光用不着它，因为光的约定只是一个角度，转两次谁先谁后都一样。

### 例 2　夸克为什么两个一伙、三个一伙

介子（meson）是一个:term[夸克]{id="physics.quantum-field-theory.quark"}配一个反夸克，质子是三个夸克。照交换一个:term[胶子]{id="physics.quantum-field-theory.gluon"}来算：

（1）一个夸克和一个反夸克，:term[颜色]{id="physics.quantum-field-theory.color-charge"}怎样配才相吸，怎样配相斥？

（2）质子里的两个夸克，彼此是推还是拉？

（3）没有颜色的一对，相隔$0.1\,\mathrm{fm}$时，拉力大约多大？近处的$\alpha_s$取$0.3$，只求量级。

**为什么想到这么做**：$\sum_aT^a\otimes T^a$已经化成了对调。对调的本征值一眼就看得出。

**推导**：（1）反夸克要把后一个$T^a$换成$-T^{a*}$。$T^a$是厄米的，取共轭就是行列对调。于是进去的颜色和出来的颜色换了位置，「对调」变成了另一个动作$K$，

$$
\sum_aT^a\otimes(-T^{a*})=-\frac12\Bigl(K-\frac13\Bigr) .
$$

$K$的作用是：颜色和反颜色配得上的，例如红配反红，变成${\mathrm r\bar{\mathrm r}+\mathrm g\bar{\mathrm g}+\mathrm b\bar{\mathrm b}}$。配不上的，得 0。

没有颜色的状态是${\frac1{\sqrt3}(\mathrm r\bar{\mathrm r}+\mathrm g\bar{\mathrm g}+\mathrm b\bar{\mathrm b})}$，三份各变出一份，所以${K=3}$，得${-\frac12(3-\frac13)=-\frac43}$。相吸。

一共 9 种状态，和它正交的另外 8 种，都有${K=0}$，得$+\frac16$。相斥，不过很弱。

（2）两个夸克，$P$的本征值是${\pm1}$。颜色反对称的，${\frac12(-1-\frac13)=-\frac23}$，相吸。对称的，${\frac12(1-\frac13)=+\frac13}$，相斥。

质子没有颜色。三种颜色拼成的这种状态，要像行列式那样，对调任意两个都变号。所以三对都是$-\frac23$，两两相吸，合起来是$-2$。

（3）对$R$求导，力是${\frac43\frac{\alpha_s}{R^2}}$。补回单位，${\hbar c=0.1973\,\mathrm{GeV\cdot fm}}$，

$$
\frac43\times\frac{0.3\times0.1973\,\mathrm{GeV\cdot fm}}{(0.1\,\mathrm{fm})^2}\approx7.9\,\mathrm{GeV/fm}\approx1.3\times10^6\,\mathrm N .
$$

**白话**：一对看不见的夸克，拉力抵得上一百多吨东西的重量。两个一伙也好，三个一伙也好，整伙没有颜色时最划算。电也是这样，正负配成中性的原子最省能量。

只算一个胶子，说得出谁拉谁推，说不出为什么外面从来见不到单个的夸克。那要等[夸克禁闭](lesson:physics.quantum-field-theory.quark-confinement)。

## 常见误区

- 「规范变换把一种状态变成另一种一样好的状态。」各处改约定，世界什么也没有发生，换的只是写法。真的转动能让一根磁针转过去，它不能。
- 「:term[胶子]{id="physics.quantum-field-theory.gluon"}的:term[颜色]{id="physics.quantum-field-theory.color-charge"}，就像:term[夸克]{id="physics.quantum-field-theory.quark"}那样，是红、绿、蓝里的一种。」它带一份颜色和一份反颜色。独立的有 8 种，不是 3 种。
- 「多出来的$ig[A_\mu,A_\nu]$，说的是质子、中子怎样互相作用。」把物质全拿走，这一项还在。它说的是场自己和自己打交道。
