---
id: physics.quantum-field-theory.quark-confinement
title: |
  格点上的场和夸克禁闭
goal: |
  会把场的路径积分放到格点上，用强耦合展开算出威尔逊圈的面积律，并说明质子的质量是怎样算出来的。
prerequisites: [physics.quantum-field-theory.asymptotic-freedom, physics.quantum-mechanics.path-integrals, physics.thermal-physics.ising-model]
minutes: 130
summary: |
  格点上，圈的平均要是照面积衰减，钉住的一对夸克就拉不开。
status: reviewed
---

## 这一节要回答的问题

1977 年，斯坦福的费尔班克（William Fairbank）等人让:term[超导]{id="physics.condensed-matter.superconductivity"}（superconductivity）的铌球浮在磁场上，一颗一颗量它的电荷。有三颗的读数，以电子电荷的大小为单位，是

$$
+0.337\pm0.009,\qquad-0.001\pm0.025,\qquad-0.331\pm0.070 .
$$

已知的东西里，带三分之几份电荷的只有:term[夸克]{id="physics.quantum-field-theory.quark"}（quark）。谁也没有见过单独一个。

它们终于露面了吗？要是一个也找不到，又凭什么说夸克是真的？

## 讲解

### 三颗铌球

铌球只有细沙粒那样大，重不到万分之一克。加上来回变的电场，它就跟着晃，晃多大，就看它带多少电。

同一篇论文里还有五颗，烧制时垫的是铌片，不是钨片。那五颗都接近 0。1981 年，他们又报告了一批，还是有的带$\frac13$。

别的组用铁、铌、陨石、油滴去量，大多没有看到。一组的油滴里冒出过一滴。换了办法、多看几倍的油，它没有再来。

1988 年，斯坦福的组自己找到了一种磁的干扰，最大约能冒充三分之一份电荷。先前的读数是不是全由它来，当时说不准。今天没有多少人相信这批读数了。这笔账该怎么算，见第 7 题。

所以要解释的是一件没有发生的事。:term[渐近自由]{id="physics.quantum-field-theory.asymptotic-freedom"}（asymptotic freedom）说，质子里的:term[夸克]{id="physics.quantum-field-theory.quark"}凑近了几乎自由。那为什么用多大的力，也撞不出一个来？

那一节还说了，往远处走，$\alpha_s$长到 1 上下，:term[费曼图]{id="physics.quantum-field-theory.feynman-diagram"}（Feynman diagram）一圈一圈的算法就断了。偏偏要问的就是远处。得有一套不怕耦合大的算法。

1973 年，威尔逊（Kenneth Wilson）也想去算强作用。他后来说，当时通行的那套本事他不会，要花几个星期甚至几个月去学。他熟的是统计力学里的格子。于是他把强作用搬到了格子上。

关不关得住，他当时根本没有去想。

### 一圈珠子换成一片场

搬的办法，[路径积分](lesson:physics.quantum-mechanics.path-integrals#thm-ring-of-beads)（path integral）那一节已经备好了。一个量子粒子的配分函数（partition function），等于一圈珠子的。虚时间（imaginary time）切成一步一步，每一步一颗珠子。

场呢？[场的量子化](lesson:physics.quantum-field-theory.scalar-field-quantization#def-quantum-field)说过，空间每一点都有一个数在动。先把空间换成格子，每个格点上就是一个「粒子」，它的坐标是那里的$\phi$。每个粒子各绕一圈。

结果先说：合起来是一个四维的晶格，每点一个数，邻居互相拉齐。

::anchor{id="thm-field-ring"}
**定理（场也是一圈）**　自由的实:term[标量场]{id="physics.quantum-field-theory.scalar-field"}（scalar field），质量${m>0}$。空间换成对边相接的立方格子，步长$a$，梯度换成相邻两点的差除以$a$。把虚时间$\frac1{\kB T}$切成$N$步，每步$\varepsilon$，首尾相接，那么${\tr e^{-\hat H/\kB T}}$就是$C\int e^{-S}\prod\dd\phi$在$N$趋于无穷时的极限，$C$和$\phi$无关。$S$对全部格点、全部时刻求和，每一份是${\frac{a^3}{2\varepsilon}(\phi_{\text{下一刻}}-\phi)^2+\varepsilon a^3\bigl[\frac1{2a^2}\sum_i(\phi_{x+i}-\phi_x)^2+\frac12m^2\phi_x^2\bigr]}$，$i$取三个方向。

:::proof
**证明**：能量写到格子上，格点$x$的一份是${a^3\bigl[\frac12\hat\pi_x^2+\frac1{2a^2}\sum_i(\hat\phi_{x+i}-\hat\phi_x)^2+\frac12m^2\hat\phi_x^2\bigr]}$，${[\hat\phi_x,\hat\pi_y]=\frac i{a^3}\delta_{xy}}$。

记${\hat p_x=a^3\hat\pi_x}$，它和$\hat\phi_x$照${[\hat\phi_x,\hat p_x]=i}$配成一对。动能一项成了$\frac{\hat p_x^2}{2a^3}$。所以每个格点是一个质量为$a^3$的粒子，其余的项是势能，它是坐标的二次式，不会低于 0。

一圈珠子的推导，对许多个坐标照样走。走一小步时，动能是一个坐标一项，彼此不相干，各得一个高斯因子$e^{-\frac{a^3}{2\varepsilon}(\Delta\phi)^2}$，乘起来。势能取落脚处的值，给出$e^{-\varepsilon V}$。

各步相乘，指数相加。求迹使起点和终点相同，再对它积分。每个高斯因子前面的系数${\sqrt{\frac{a^3}{2\pi\varepsilon}}}$和$\phi$无关。
:::

现在让时间的一步也取$a$，再以$\frac1a$为单位量场，写${\phi=\frac\chi a}$。两种系数就一样了：

$$
S=\sum_n\Bigl[\frac12\sum_{\mu=1}^4(\chi_{n+\mu}-\chi_n)^2+\frac12(ma)^2\chi_n^2\Bigr] .
$$

时间和空间，从式子上再也分不出来。右边正是一个四维晶格的统计力学。场的量子起伏，成了那里的热起伏。

步子没有趋于 0，所以这一步有误差，算完要让$a$趋于 0。

有一处要当心。一圈珠子的弹簧随温度变，这里也一样，步长早已藏进了$\chi$和$ma$。换一个$a$，就换了一个四维的系统。

真正的温度只管一件事，就是时间那个方向的圈有多长：$\frac1{\kB T}$。冷到绝对零度，这个圈无穷长，四维的那一边却照样在起伏。

### 在格子上称一个粒子

搬过去以后，一个数也不认识了。粒子的质量到哪里去找？

[传播子那一节](lesson:physics.quantum-field-theory.propagators#thm-spacelike-decay)给过线索：两处的场相乘再平均，隔得远时大致照$e^{-mr}$变小。粒子越重，掉得越快。在格子上看它掉得多快，就称出了质量。

先要一个算这种平均的工具。

::anchor{id="thm-gaussian-source"}
**定理（带源的高斯积分）**　设$A$是$n$阶正定的实对称矩阵，$J$是任意$n$个实数排成的列，积分都取遍全部实数。那么$\int e^{-\frac12x\T Ax+J\T x}\,\dd^nx$是${J=0}$时的$e^{\frac12J\T A^{-1}J}$倍。照权重$e^{-\frac12x\T Ax}$求平均，${\expval{x_ix_j}=(A^{-1})_{ij}}$。

:::proof
**证明**：令${x=y+A^{-1}J}$。指数成了${-\frac12y\T Ay+\frac12J\T A^{-1}J}$，一次项正好抵消。平移不改变积分，后一项提到外面。

两边各对$J_i$、$J_j$求一次导，再令${J=0}$。左边拉下$x_ix_j$，右边只剩$(A^{-1})_{ij}$。
:::

读法：两处的值有多少关联，看矩阵的逆。

把同一时刻各格点的$\chi$加起来，空间方向的差全抵消，只剩时间方向的一条链。它的矩阵，对角线上是$2+(ma)^2$，相邻的两格是$-1$，别处是 0。

逆也看得出来。取${G_j=G_0\lambda^{|j|}}$，${j\ne0}$的每一行要得 0，就要${\lambda+\frac1\lambda=2+(ma)^2}$。设${ma=0.5}$，解出${\lambda=0.6096}$。

所以每隔一步，关联就乘上$0.6096$，也就是$e^{-0.495}$。放进去的质量是$0.5$，差百分之一，那是格子太粗。质量不用秤，它是关联衰减的快慢。

这不是自由场才有的巧事。

::anchor{id="thm-decay-energy"}
**定理（衰减的快慢就是能量）**　设$\hat H$的能级是一级一级的，最低的$E_0$只有一个状态$\ket0$，虚时间的圈无穷长。隔着虚时间$\tau$，前后放上$\hat O$和$\hat O^\dagger$，那么它们乘积的平均是${\sum_n\lvert\mel n{\hat O}0\rvert^2e^{-(E_n-E_0)\tau}}$。

:::proof
**证明**：圈长是$\ell$时，平均是${\tr(e^{-(\ell-\tau)\hat H}\hat O^\dagger e^{-\tau\hat H}\hat O)}$除以${\tr e^{-\ell\hat H}}$。$\ell$趋于无穷，$e^{-(\ell-\tau)\hat H}$里只有最低的一级留得住。中间把$e^{-\tau\hat H}$按能级拆开，就是定理。
:::

读法：$\hat O$朝:term[真空]{id="physics.quantum-field-theory.vacuum"}（vacuum）踢一脚，踢出各种状态。能量高的先消失。等得够久，剩下的是踢得出来的最轻的那一种。

边界情况：${\mel0{\hat O}0\ne0}$时，$\ket0$自己那一项不衰减，要先减掉。

### 规范场住在边上

场强的来历是「约定可以各处各定」。[杨-米尔斯场](lesson:physics.quantum-field-theory.non-abelian-gauge-fields#thm-matrix-gauge)里的$A_\mu$，说的是相邻两处的约定差多少。

格子上，相邻两处隔着一条边。那张换算表就该写在边上，而且不必是「一点点」的$A_\mu$，可以就是换算用的那个矩阵$U$。

设边从$n$指向$n+\mu$。$U_{n,\mu}$把$n+\mu$处的:term[颜色]{id="physics.quantum-field-theory.color-charge"}（color），换成$n$处的说法。倒着走，用它的逆。各处改约定，$n$处乘$V_n$，边上就变成${V_nU_{n,\mu}V_{n+\mu}^{-1}}$。

单看一条边，什么也说不出。换个约定，它就成了别的矩阵。要四条边绕一格，

$$
U_\square=U_{n,\mu}\,U_{n+\mu,\nu}\,U_{n+\nu,\mu}^{-1}\,U_{n,\nu}^{-1},
$$

中间的$V$两两消掉，只剩${V_nU_\square V_n^{-1}}$。取了迹，就和约定无关了。

![左右两幅。左幅是一条横边，两端各有一个圆点，标着 n 和 n+μ，边上标着 U，两个圆点下面各有一个小罗盘，指针方向不同，说明两处各有各的约定。右幅是一个正方格子，四条边带箭头依次绕一圈，标着 1、2、3、4，当中标着绕一圈的乘积](plaquette.svg)

绕一圈回到原地，颜色要是对不上，差的那一点是什么？

::anchor{id="thm-plaquette"}
**定理（绕一格就是场强）**　设$A_\mu$是光滑的:term[杨-米尔斯场]{id="physics.quantum-field-theory.yang-mills-field"}（Yang–Mills field），每条边上取${U_{n,\mu}=e^{igaA_\mu(n)}}$，步长$a$很小。那么${U_\square=e^{iga^2F_{\mu\nu}+O(a^3)}}$，${F_{\mu\nu}=\partial_\mu A_\nu-\partial_\nu A_\mu+ig[A_\mu,A_\nu]}$。

:::proof
**证明**：两个小矩阵相乘，${e^Pe^Q=e^{P+Q+\frac12[P,Q]+\cdots}}$，省掉的是三次以上的项。记${X=igaA_\mu}$，${Y=igaA_\nu}$，都在$n$处取值。

第三条边在隔壁一行，$X$成了$X+\delta X$。第二条边在隔壁一列，$Y$成了$Y+\delta Y$。两处改变都是$a^2$的量级。

前两条边的乘积，指数是${X+Y+\delta Y+\frac12[X,Y]}$。后两条边是${-X-\delta X-Y+\frac12[X,Y]}$。再乘起来，一次的$X+Y$抵消，彼此的对易子到$a^2$也是 0。剩下

$$
\delta Y-\delta X+[X,Y]=iga^2\bigl(\partial_\mu A_\nu-\partial_\nu A_\mu\bigr)-g^2a^2[A_\mu,A_\nu] .
$$

提出$iga^2$，就是$F_{\mu\nu}$。
:::

读法：绕最小的一圈，约定销不掉的那一点差别，就是场强。二次的那一项不用谁去添，矩阵乘不得次序，它自己就来了。

::anchor{id="def-lattice-gauge-field"}
四维格子，对边相接，步长$a$，每条边上放一个行列式为 1 的$\mathcal N$阶酉矩阵（${\mathcal N\ge2}$），反向的边用逆矩阵。各边的矩阵先均匀地取（整个乘上一个固定的矩阵，机会不变），再给每一种放法配上权重$e^{-S}$，${S=\beta\sum_\square\bigl(1-\frac1{\mathcal N}\Re\tr U_\square\bigr)}$，每个方格算一次，${\beta=\frac{2\mathcal N}{g^2}}$。边上换成别的一族可以相乘、求逆的东西，照样写。这叫作:term[格点规范场]{id="physics.quantum-field-theory.lattice-gauge-theory"}（lattice gauge theory）。

为什么这样定$\beta$：场很平缓时，由上面的定理，${1-\frac1{\mathcal N}\Re\tr U_\square\approx\frac{g^2a^4}{2\mathcal N}\tr F_{\mu\nu}^2}$。乘上$\beta$，对方格求和，就成了$\int\frac12\sum_{\mu,\nu}\tr F_{\mu\nu}^2\,\dd^4x$。这正是杨-米尔斯场的作用量换到虚时间的样子。

读法：绕一格越接近「没有转」，权重越大。强作用是${\mathcal N=3}$，${\beta=\frac6{g^2}}$。

边界情况：耦合很弱，$\beta$很大，像冷下来的晶体，每格都几乎没有转。耦合很强，$\beta$很小，像烧热了，各条边乱指。所以在四维这一边，$g^2$扮演温度。这个$\beta$不是$\frac1{\kB T}$，照格点上的习惯才写同一个字母。

:term[费曼图]{id="physics.quantum-field-theory.feynman-diagram"}怕$g$大。这里$g$越大，$\beta$越小，反而可以按$\beta$的幂去展开。

### 造一对夸克，拉开，再合上

怎样在格子上问「拉不拉得开」？

造出一个:term[夸克]{id="physics.quantum-field-theory.quark"}和一个反夸克，把它们拉到相距$r$，拿住，过了虚时间$t$，再合到一起消掉。在时空里，它们走了一个矩形。

夸克重得挪不动时，它只剩:term[颜色]{id="physics.quantum-field-theory.color-charge"}可变。沿途经过一条边，颜色就乘上那条边的矩阵。绕一整圈，乘的正是一圈边的乘积。

::anchor{id="def-wilson-loop"}
在:term[格点规范场]{id="physics.quantum-field-theory.lattice-gauge-theory"}里取一条首尾相接的闭合路线$C$，把沿途各边的$U$依次相乘，取迹，除以$\mathcal N$，叫作:term[威尔逊圈]{id="physics.quantum-field-theory.wilson-loop"}（Wilson loop），记作$W(C)$。

读法：派一个很重的夸克，在时空里沿这一圈走回原处，颜色还认得出几分。一点没变，得 1。各种放法里转得五花八门，平均起来就接近 0。

为什么要一整圈：单独一条边的矩阵，换个约定就变，平均不出有意义的东西。首尾接上，约定才全部销掉。

边界情况：最小的圈只有一格，它就是$\frac1{\mathcal N}\tr U_\square$，已经写在$S$里了。

::anchor{id="thm-loop-energy"}
**定理（圈量出拉开的能量）**　夸克和反夸克钉住不动，除它们以外没有会动的夸克。取空间边长$r$、虚时间边长$t$的矩形圈，格子和虚时间的圈都无穷大，:term[真空]{id="physics.quantum-field-theory.vacuum"}只有一个，中间状态的能级一级一级地分开。$V(r)$是相距$r$的这一对在场时，规范场最低的能量，减去真空的。沿直线造出的状态里含有最低的一级时，只要$t$很大，就有${\expval{W}\approx c\,e^{-V(r)t}}$，${c>0}$和$t$无关。

:::proof
**证明**：改约定不影响$W$。从圈的头一刻起，一刻一刻地挑各格点的$V$，就能使这段时间里沿虚时间的边全是 1。这时矩形的两条竖边不出力，$W$只剩头尾两条横边，

$$
W=\frac1{\mathcal N}\sum_{a,b}\bigl(M_{ab}(t)\bigr)^*M_{ab}(0) ,
$$

$M$是同一时刻，沿一条长$r$的直线，各边矩阵的乘积。

每个$(a,b)$，都是衰减定理里前后放上$\hat O$和$\hat O^\dagger$的样子。所以平均是许多项$|\cdots|^2e^{-(E_n-E_0)t}$之和，系数都不是负的。

中间是哪些状态？先看只有一格宽的圈，$M$就是一条横边的$U$。左端改约定，$U$变成$VU$，和放在那里的夸克一样。右端改约定，$U$变成$UV^{-1}$，和放在那里的反夸克一样。

宽$r$时，一串$U$相乘，当中的$V$两两消掉，只剩两头。真空不随约定变，所以$\hat M\ket0$就是一头放着夸克、一头放着反夸克的样子。$E_n$是有这一对在场时的能量，$t$很大时最低的一级留下。
:::

（这里把虚时间走一格写成$e^{-a\hat H}$。上面的$S$给得出这样一个$\hat H$，当已知。）

于是一个能量，变成了一个平均值。$-\frac1t\ln\expval W$随$r$怎样涨，就是拉开它们要花多少能量。

- 平均值照圈里的面积衰减，${\expval W\sim e^{-\sigma rt}}$，那么${V=\sigma r}$。离得多远，拉力都是$\sigma$。这叫面积律（area law），$\sigma$叫弦张力（string tension）。
- 平均值照圈的周长衰减，${\expval W\sim e^{-2c(r+t)}}$，那么$V$停在$2c$，不再涨。拉开它们只要一笔有限的钱。这叫周长律（perimeter law）。

::anchor{id="def-confinement"}
带颜色的粒子不能单独拿出来，跑到外面的总是整伙没有颜色的，这叫作:term[禁闭]{id="physics.quantum-field-theory.confinement"}（confinement）。只有规范场、没有会动的夸克时，用钉住的一对来判：$V(r)$随$r$一直涨，没有上限，就是关得住。

为什么要分两句：前一句说现实里见到的，后一句说算得出来的。有了会动的夸克，两句会分家，后面再说。

边界情况：电磁里两个异号电荷，${V=-\frac\alpha r}$，远处停在 0。一个氢原子，付$13.6\,\mathrm{eV}$就拆开了。

### 每条边只有正和负

真的算一个。边上的矩阵换成最简单的东西：$+1$或$-1$。逆就是自己，四条边绕一格也得$\pm1$，记作$s_\square$。去掉一个常数，权重是${e^{\beta\sum_\square s_\square}}$。

先算一格。四条边有 16 种放法，$s$是$+1$的 8 种，$-1$的 8 种。所以

$$
\expval{s}=\frac{8e^\beta-8e^{-\beta}}{8e^\beta+8e^{-\beta}}=\tanh\beta .
$$

再算并排两格，沿外圈走。当中的边不在外圈上，可是在两格里各出现一次，乘起来是 1。所以外圈的乘积就是$s_1s_2$。两格各自取正取负，互不牵连，平均是$\tanh^2\beta$。

多一格，多乘一个$\tanh\beta$。周长在这里没有插话。

::anchor{id="thm-z2-area-law"}
**定理（二维的面积律）**　平面上一片长方形的方格，边框不和对边相接，每条边取$\pm1$，权重是${e^{\beta\sum_\square s_\square}}$，${\beta>0}$。一条不自交的闭合路线，围住$A$格，那么${\expval W=(\tanh\beta)^A}$，一点不差。

:::proof
**证明**：$s$只取$\pm1$，所以${e^{\beta s}=\cosh\beta\,(1+s\tanh\beta)}$。对全部方格乘开，每一项是挑出一些方格，把它们的$s$相乘，配上$\tanh\beta$的个数次方。

再对每条边的$\pm1$求和。一条边在乘积里出现奇数次，得 0。出现偶数次，得 2。

先看分母。挑出来的方格，每条边都要出现偶数次。靠着边框的一条边只属于一格，那一格就不能挑。这样由外向里一格格推，全不能挑，只剩「一格不挑」的一项。

再看分子。$W$里，路线上的每条边已经出现一次。要凑成偶数，路线两侧的方格必须恰好挑一个，别的边两侧必须同挑或同不挑。

从边框往里推，圈外都不挑，圈里都挑。唯一的一项是$(\tanh\beta)^A$。

两边共有的$\cosh\beta$和 2 的幂约掉。
:::

读法：每格像一枚偏心的硬币，彼此独立。圈里的格子越多，正负越说不准，平均就一格一格地小下去。

${V=\sigma r}$，$\sigma$等于$\frac{\ln\coth\beta}{a^2}$。它是一根弦，每拉长一格，多花一样的能量。

三维、四维呢？圈可以贴着许多张不同的面，每张面都算一项。

::anchor{id="thm-strong-coupling"}
**定理（强耦合的面积律）**　每条边取$\pm1$，维数至少是 2，平面的矩形圈围住$A$格。圈取定，$\beta$趋于 0，那么$\expval W$和$\beta^A$之比趋于 1。换成三阶酉矩阵、行列式为 1 的:term[格点规范场]{id="physics.quantum-field-theory.lattice-gauge-theory"}，头一项是${\bigl(\frac\beta{18}\bigr)^A=\bigl(\frac1{3g^2}\bigr)^A}$。

:::proof
**证明思路**：照样乘开。分子里留得下来的，是拿圈当边界的一张张面，几格的面就给出$\tanh\beta$的几次方。平铺的那张最小，正好$A$格，只有一张。别的面更大，封闭的面更高次，$\beta$小时都不要紧。

$\SU(3)$时，把$e^{-S}$展开，每格拉下一个$\frac\beta6\tr U_\square$，或者它的共轭。对一条边上的一切矩阵求平均，单独一个$U$得 0，$U$配上自己的共轭得$\frac13$。于是圈里还是要一格一格铺满。

每条边给一个$\frac13$，每个格点的:term[颜色]{id="physics.quantum-field-theory.color-charge"}求和给一个 3，圈前面还有一个$\frac13$。一格有 4 条边、4 个格点，合起来是$\frac13$。并排两格有 7 条边、6 个格点，合起来是$\frac19$。每多铺一格，边总比格点多添一条，所以再乘一个$\frac13$，得$\frac\beta{18}$。
:::

读法：耦合强时，:term[夸克]{id="physics.quantum-field-theory.quark"}之间最省事的办法，是一格挨一格地铺成一条带子。带子的一个横截面，就是一根弦。

定理只管取定的圈。$\beta$小于某个数时，平面的矩形圈不论多大都照面积衰减，这也证明过（奥斯特瓦尔德和塞勒，1978 年），这里不证。

场线为什么不像电那样散开？铺得宽，就要多铺格子，每多一格都要付钱。

### 格子变细以后，还是不是那一相

这样就证明:term[夸克]{id="physics.quantum-field-theory.quark"}关得住了吗？还没有，差得很远。

毛病出在「强耦合」。照[强作用的跑动](lesson:physics.quantum-field-theory.asymptotic-freedom#thm-qcd-running)，看得越细，耦合越弱。步长$a$要趋于 0，$g$就得趋于 0，$\beta$趋于无穷。我们算的是烧得滚烫的一头，真实世界在冷到底的一头。

拿[伊辛模型](lesson:physics.thermal-physics.ising-model#thm-critical-temperature)（Ising model）比一比。热的时候，它没有磁性，这一点展开几项就看得出。可是冷下来，它在临界温度（critical temperature）上变了一相。只看热的一头，不知道有这回事。

这个担心不是多余的。电磁场照样能写到格子上，每条边一个相位。强耦合的头一项，也是面积律。要是一路冷下去什么也不变，电子就该关在原子里，永远放不出来。

实际上，它在当中某个$\beta$变了相，变成了我们认识的电磁场。每条边$\pm1$的模型，三维时也会变，见第 5 题。

强作用呢？只能去算。1979 年前后，布鲁克海文的克罗伊茨（Michael Creutz）用计算机一点点把$\beta$加大。他算的是两种:term[颜色]{id="physics.quantum-field-theory.color-charge"}、没有夸克的世界，最大的格子每边 10 格。

一路上没有看见变相。1980 年他又报告，弦张力还在，而且$g$随步长变弱的样子，正合:term[渐近自由]{id="physics.quantum-field-theory.asymptotic-freedom"}。同一个理论，近处自由，远处关住。后来换成三种颜色，算得细得多，结论也是这样，例 1 就用这样的数。

算出来，不等于证明了。步长真的取到 0，得到的四维理论存不存在？2000 年，克雷研究所悬赏一百万美元，要人给出证明。还要证明，除了:term[真空]{id="physics.quantum-field-theory.vacuum"}，能量至少高出一个大于 0 的量，叫质量间隙（mass gap）。

2026 年秋天，有人公布了一份由人工智能写出、由计算机逐步核对的证明。格罗斯领头的工作组验看后认为，它证出了「存在」这一半。得到的理论是不是只有一个，还没有说清。

质量间隙不在那份证明里，至今没有人证出来。夸克关得住，也还没有证明。

### 泡利那一问的另一半答案

[杨-米尔斯场](lesson:physics.quantum-field-theory.non-abelian-gauge-fields)的式子里没有质量项。泡利一听就问，这样的粒子怎么没有人见过。弱作用的答案是，它们从:term[真空]{id="physics.quantum-field-theory.vacuum"}里得了质量。

强作用的答案是，式子里的场和跑得出来的粒子，根本不是同一批东西。:term[胶子]{id="physics.quantum-field-theory.gluon"}（gluon）自己带着:term[颜色]{id="physics.quantum-field-theory.color-charge"}，和:term[夸克]{id="physics.quantum-field-theory.quark"}一样要成伙。只有胶子的世界里，能单独跑的是几个胶子抱成的一团，叫胶球（glueball）。

格子上照「衰减的快慢」去称，最轻的胶球约重$1.7\,\mathrm{GeV}$。式子里没有一个带质量的数，出来的粒子却个个有重量。这就是上面说的质量间隙。

### 核力为什么走不远

[传播子那一节](lesson:physics.quantum-field-theory.propagators#thm-static-source)说，没有质量的粒子传的力伸得远。那要传力的粒子自己能走远。

两个核子都没有:term[颜色]{id="physics.quantum-field-theory.color-charge"}，它们之间来往的，也得是没有颜色的整伙。最轻的一伙是 π 介子（pion），$140\,\mathrm{MeV}$，伸出去约$1.4\,\mathrm{fm}$。:term[胶子]{id="physics.quantum-field-theory.gluon"}没有质量，核力却走不出几飞米。

### 弦的两件事：会断，会转

真实的世界里有会动的:term[夸克]{id="physics.quantum-field-theory.quark"}，而且很轻。弦拉长到某个地步，花掉的能量够造一对新的夸克，当中就断开，新来的两个各配一头。

[束缚态那一节](lesson:physics.quantum-mechanics.bound-states)第 7 题看过一对粲夸克这样分手。2005 年，有人在格子上看见了它，断处在相距约$1.25\,\mathrm{fm}$的地方。那里的轻夸克取得差不多和 s 夸克一样重，换成真的，会断得更早一点。

一断，$V(r)$就不再涨，很大的圈就回到周长律。照上面定义的第二句，这叫关不住。可是飞出来的两团，都没有:term[颜色]{id="physics.quantum-field-theory.color-charge"}，单个的夸克照样一个也没有。

所以面积律当判据，前提是没有会动的夸克。有了它们，至今没有一个同样干净的判据，只剩定义的第一句。

弦没断的时候，还可以转。

::anchor{id="thm-rotating-string"}
**定理（转着的弦）**　一根直的弦，静止时每单位长度的能量是$\sigma$，绕中点匀速转动，两端以光速运动，端点的夸克没有质量，自旋不计。照经典的相对论算，它的质量$M$和角动量$J$满足${J=\frac{M^2}{2\pi\sigma}}$。

:::proof
**证明**：设弦长$2R$，离中点$\rho$的一小截，速度是${v=\frac\rho R}$。它横着走，长度不缩短，能量是$\frac{\sigma\,\dd\rho}{\sqrt{1-v^2}}$，动量再乘$v$。两半加起来，

$$
M=2\sigma R\int_0^1\frac{\dd v}{\sqrt{1-v^2}}=\pi\sigma R,\qquad J=2\sigma R^2\int_0^1\frac{v^2\,\dd v}{\sqrt{1-v^2}}=\frac{\pi\sigma R^2}2 .
$$

消去$R$。
:::

读法：弦越长，能量按长度涨，角动量按长度的平方涨。所以角动量正比于质量的平方，不是质量本身。

[杨-米尔斯场那一节](lesson:physics.quantum-field-theory.non-abelian-gauge-fields)第 7 题里，ρ 介子（rho meson）那一串亲戚的$M^2$几乎等距。等距的来历就是这个式子。斜率里只有$\sigma$，由它能倒推弦有多紧，见第 3 题。

边界情况：这是经典的弦，$J$大时才靠得住。夸克的自旋和量子的修正会把整条线平移一点，所以线不过原点。

### 用随机数称质子

现在可以去称质子了。思路已经齐了，难的是算。

四维格子每边 32 格，有四百多万条边，每条边一个三阶矩阵。对它们全部积分，排成表是做不到的。办法是抽样：

1. 随便放一套矩阵。挑一条边，提议换一个，由甲提议乙和由乙提议甲的机会相同。
2. $S$变小，就换。$S$变大了$\Delta S$，就掷一次骰子，以$e^{-\Delta S}$的机会换。
3. 走遍全部的边，走许多遍。久了以后，每种放法出现的机会正比于$e^{-S}$。求平均，就成了数样本。

第 3 句为什么对：两种放法之间，来的机会和去的机会之比，照第 2 步正好是它们的权重之比。权重照$e^{-S}$分，来去就抵平了。

质子怎样放上去？用三个:term[夸克]{id="physics.quantum-field-theory.quark"}拼成质子的样子，在一刻造出来，隔着虚时间$\tau$再收走。许多样本平均，看它照$e^{-Ma\cdot\tau/a}$衰减得多快，读出$Ma$。这里$a$是步长，所以读出来的只是一个没有单位的数。

会动的夸克也要算进去，它们使权重多出一个很大的行列式，最费计算机。夸克放上格子，还有一道坎：往左、往右的必定成对。[手征反常](lesson:physics.quantum-field-theory.chiral-anomaly)第 6 题证过一维的。要另想办法把多出来的伙伴弄重，这里不讲。

一共要填几个数？只把 u、d 当作一样重，算上 s，有三个：轻夸克的质量，s 夸克的质量，还有耦合，也就是步长。

2008 年，杜尔（Stephan Dürr）等人拿三个量到的质量去定它们：π 介子，K 介子，还有带两个 s 夸克的 Ξ 粒子。步长取过$0.125$、$0.085$、$0.065\,\mathrm{fm}$三种，再外推到 0。别的质量，一个也不许再调。

他们算出的核子质量是

$$
936\pm25\pm22\ \mathrm{MeV},
$$

前一个误差来自抽样，后一个来自外推等。量到的，质子和中子平均是$939\,\mathrm{MeV}$。

[渐近自由](lesson:physics.quantum-field-theory.asymptotic-freedom#def-qcd-scale)说，你的体重主要是关在里面的能量。这句话现在有了凭据：核子里的 u、d 夸克只重几兆电子伏，算出来的核子重九百多。

2015 年，他们把 u 和 d 分开，又放进电磁场，算出中子比质子重$1.51\pm0.16\pm0.23\,\mathrm{MeV}$。量到的是$1.293$。这个千分之一点几的差，是两样东西抢出来的，见第 8 题。

## 几何图像

![左右两幅。左幅横轴是空间，标着 r，竖轴是虚时间，标着 t，一个 4 格宽 6 格高的矩形圈画成蓝色粗线，带绕行的箭头，圈里 24 个方格全部涂成淡蓝色，左右两条竖边下面标着夸克和反夸克。右幅横轴是距离 r，纵轴是能量 V。一条蓝色线先弯后直一路上升，标着面积律。一条灰色线先弯后平，标着周长律。一条虚线从蓝线上分出来变平，标着弦断了](loop.svg)

左边是:term[威尔逊圈]{id="physics.quantum-field-theory.wilson-loop"}。横着切一刀，正好切过 4 格，这就是某一刻:term[夸克]{id="physics.quantum-field-theory.quark"}之间的弦。右边的线是示意，两条线在近处都按$-\frac1r$弯下去。那里$\alpha_s$小，像电。

![横排八种粒子，依次是 N、Λ、Σ、Ξ、Δ、Σ*、Ξ*、Ω，纵轴是质量，从 800 到 1800 兆电子伏。每种粒子有一条短横线表示量到的质量，一个蓝色圆点带误差线表示算出的质量。Ξ 用空心圆点，正落在横线上，没有误差线。其余七个，误差线盖住或者几乎碰到横线，Δ 的误差线最长](spectrum.svg)

2008 年那次计算里，由三个夸克组成的粒子。误差线把两种误差合在一起，取平方和的根。空心的 Ξ 是用掉的输入。六条误差线盖住了量到的，Ξ* 只差一点点。

## 例题

### 例 1　格子细一半，弦还是那根弦

只有:term[胶子]{id="physics.quantum-field-theory.gluon"}、没有:term[夸克]{id="physics.quantum-field-theory.quark"}的世界，在两种$\beta$上量:term[威尔逊圈]{id="physics.quantum-field-theory.wilson-loop"}。圈很大时，平均照面积衰减，每多一格，$\ln\expval W$减少$\sigma a^2$。1990 年代几个组的结果是

| ${\beta=\frac6{g^2}}$ | $\sqrt\sigma\,a$ |
| --- | --- |
| 6.0 | $0.2189\pm0.0009$ |
| 6.5 | $0.1068\pm0.0009$ |

（1）弦张力是同一个，两种格子的步长差多少？（2）照:term[渐近自由]{id="physics.quantum-field-theory.asymptotic-freedom"}只算一圈，步长缩这么多，$\beta$该加多少？（3）强耦合的头一项，在${\beta=6}$处准不准？

**为什么想到这么做**：步长不是人填进去的，它藏在$\beta$里。拿一样现实的东西当尺子，这里就是弦，才知道一格有多大。这样，关得住和近处自由，就要在同一张表里对账。

**推导**：（1）${\frac{0.2189}{0.1068}=2.05}$。$\beta$只加了$0.5$，格子细了一半多一点。

（2）没有夸克，${b_0=11}$。${\frac1{\alpha_s}=\frac{4\pi}{g^2}=\frac{2\pi}3\beta}$。能量的尺子随步长变细而升高同样的倍数，所以

$$
\frac{2\pi}3\,\Delta\beta=\frac{11}{2\pi}\ln2.05=1.257,\qquad\Delta\beta=0.60 .
$$

实际只用了$0.50$，差两成。

（3）头一项给出${\sigma a^2=\ln\frac{18}\beta=\ln3=1.10}$。量到的是${0.2189^2=0.048}$，差二十多倍。

**白话**：弦在，$g$又随步长照渐近自由的样子变弱，两件事在同一个理论里都对。差的两成，主要是格子还不够细，格子上的这个$g$也还不够小。单单再添一圈，并不会更近。

强耦合的式子在这里已经完全不能用。它给出了弦的样子，给不出真实的弦有多紧。

### 例 2　最高的温度

1965 年，欧洲核子中心的哈格多恩（Rolf Hagedorn）数强子的种类。质量越往上，种类多得像指数那样涨。他推出一个怪结论：温度有上限，约$160\,\mathrm{MeV}$，加再多的热，也只是造出更多种粒子。

用弦看看这个上限从哪里来。粗估里把弦当作格子上的一条折线，每走${a=0.25\,\mathrm{fm}}$可以拐一次弯。六个方向里不许立刻回头，所以每次有${z=5}$个方向可走。

弦张力取个整数，${\sigma=1\,\mathrm{GeV/fm}}$，长度随它自己定。在什么温度上，再长也不花钱？

**为什么想到这么做**：能量嫌弦长，走法的多少却喜欢它长。两样都正比于长度，谁赢就不看长度，只看温度。伊辛模型第 6 题里的墙，也是这样比的。

**推导**：弦长$L$，能量是$\sigma L$。折了$\frac La$次，走法约有$z^{L/a}$种，熵是${\kB\frac La\ln z}$。自由能是

$$
F=\sigma L-\kB T\,\frac La\ln z=L\Bigl(\sigma-\frac{\kB T\ln z}a\Bigr) .
$$

温度低，括号是正的，弦越短越好。温度到了

$$
\kB T=\frac{\sigma a}{\ln z}=\frac{1\times0.25}{\ln5}\,\mathrm{GeV}\approx0.16\,\mathrm{GeV} ,
$$

括号变成 0。弦长到多长都一样，它不再拴着谁。

**白话**：约$160\,\mathrm{MeV}$，合一万八千亿开。这不是温度的顶，是弦的顶。再热，:term[夸克]{id="physics.quantum-field-theory.quark"}和:term[胶子]{id="physics.quantum-field-theory.gluon"}就散成一锅。

1975 年，卡比博（Nicola Cabibbo）和帕里西（Giorgio Parisi）指出了这种读法。对撞机里把重原子核撞在一起，造出的就是这一锅。

$a$和$z$是为了对得上才挑的，只有量级可信。认真的格点计算，放进真实的夸克，2019 年给出$156.5\pm1.5\,\mathrm{MeV}$。变化是平缓的，没有潜热，也说不出一个准确的点。

## 常见误区

- 「强耦合时证出了面积律，所以夸克:term[禁闭]{id="physics.quantum-field-theory.confinement"}已经证明了。」那是粗格子上的事，格点上的电磁场在强耦合时也有面积律。要的是步长趋于 0，那里只有数值的证据。
- 「夸克关得住，是因为离得越远拉力越大。」远处${V=\sigma r}$，拉力是不变的$\sigma$，近处反而更大。电的拉力越远越松，这里的到多远也不松手。
- 「格点计算拿质子的质量去凑参数。」参数只有三个，由别的粒子定死。质子的质量是算出来的。