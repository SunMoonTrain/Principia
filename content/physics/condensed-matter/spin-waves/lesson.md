---
id: physics.condensed-matter.spin-waves
title: |
  海森伯模型与自旋波
goal: |
  会求海森伯模型里翻转一个自旋的能量，由自旋波推出低温磁化的二分之三次方律，并说明反铁磁怎样被中子看见。
prerequisites: [physics.condensed-matter.mott-insulators, physics.thermal-physics.bose-einstein-condensation, physics.thermal-physics.ising-model]
minutes: 108
summary: |
  翻转摊成波，波长越长越省能量，所以磁铁稍热就少掉一点。
status: reviewed
---

## 这一节要回答的问题

氧化锰（manganese monoxide）是一种绿色的粉末，不导电，自己也不是磁铁。把它冷到$118\,\mathrm K$以下，用中子（neutron）去照，照片上冒出几条原来没有的线。照这些线的位置推，晶体重复的一格，边长大了一倍。

换成 X 射线去照，却看不到这些新线，一格还是原来那么大。原子没有挪过窝。那么，是什么东西换了花样？

## 讲解

### 两个自旋之间的账

[莫特绝缘体](lesson:physics.condensed-matter.mott-insulators#thm-superexchange)里，电子各守一格，剩下的只有自旋（spin）。一对邻居配成单态（singlet state），能量就低$J$。

还有一笔相反的账。两个电子待在挨得很近的两个状态里，[交换能](lesson:physics.quantum-mechanics.identical-particles#def-exchange-energy)（exchange energy）$\mathcal K$使三重态（triplet state）低$2\mathcal K$。一边要相反，一边要相同，写出来却是同一个式子：两个自旋的点积，前面乘一个数。

真的晶体里，两种来历常常搅在一起。不如先不问来历，只留下这个数。

::anchor{id="def-heisenberg-model"}
设晶体的每一格上有一个自旋，大小都是$S$，各守各的格子，只有相邻的两个才互相作用，外面没有磁场。能量是${\hat H=J\sum_{\langle ij\rangle}\frac{\hat{\vb S}_i\cdot\hat{\vb S}_j}{\hbar^2}}$，$\langle ij\rangle$走遍相邻的两格，每对只数一次，$J$是一个有正有负的能量。这叫作:term[海森伯模型]{id="physics.condensed-matter.heisenberg-model"}（Heisenberg model）。

读法：${J<0}$，邻居朝同一边的能量低。${J>0}$，相反的低。照:term[超交换]{id="physics.condensed-matter.superexchange"}（superexchange）算，${J=\frac{4t^2}U}$，只差一个常数。照交换能算，${J=-2\mathcal K}$。

为什么这样定义：点积只看两个自旋的夹角，不看它们一起朝哪边。两个自旋都是$\frac12$时，这样的作用只能是点积的倍数，外加一个常数。自旋更大时还可以有点积的平方，这里不计。

边界情况有三条：

- [伊辛模型](lesson:physics.thermal-physics.ising-model#def-ising-model)的$J$前面是负号，${J>0}$是拉齐，和这里正好相反。那里的自旋又只许朝上朝下，这里哪个方向都行。这一点差别，后面处处要紧。
- 它是模型。氧化锰、氧化铕（europium monoxide）这类绝缘的晶体，磁矩（magnetic dipole moment）守在离子上，它很合用。铁、镍的电子到处跑，它只抓住一部分。真的晶体里，隔得远一点的也会互相作用，那就每一圈邻居各配一个$J$，例 1 和第 3 题会碰到。
- 真的晶体总有点偏爱某几个朝向，磁矩之间还有磁力。这两样通常比$|J|$小得多，先略去，用到时再请回来。

1928 年，海森伯（Werner Heisenberg）用交换能解释了铁为什么有磁性。磁学里说过，[让相邻磁矩排齐的不是磁力](lesson:physics.electromagnetism.magnetization#def-exchange-interaction)，指的就是这件事。

### 全朝上，真的是定态

先看${J<0}$。让所有的自旋都朝上，这是定态（stationary state）吗？能量是不是最低？

把点积拆开。自旋的升降算符（raising and lowering operators）记作$\hat S_\pm$，

$$
\hat{\vb S}_1\cdot\hat{\vb S}_2=\hat S_{1z}\hat S_{2z}+\tfrac12\bigl(\hat S_{1+}\hat S_{2-}+\hat S_{1-}\hat S_{2+}\bigr) .
$$

后两项把一个往上拨、另一个往下拨。大家都已经朝上到顶，谁也拨不上去，后两项给出 0。所以全朝上是定态，每一对贡献${JS^2=-|J|S^2}$。

::anchor{id="thm-fully-aligned"}
**定理（铁磁体的最低状态）**　设:term[海森伯模型]{id="physics.condensed-matter.heisenberg-model"}里${J<0}$，晶体有限大，一共$B$对邻居。那么自旋全朝上是定态，能量是${E_0=-|J|S^2B}$，没有比它更低的能量。把所有的自旋一起转到别的方向，能量不变。

:::proof
**证明**：全朝上是定态，上面已经看过。再看一对邻居最低能到多少。由${(\hat{\vb S}_1+\hat{\vb S}_2)^2}$展开，点积等于总自旋的平方减去各自的平方，再除以 2。总自旋的量子数至多是$2S$，所以

$$
\frac{\hat{\vb S}_1\cdot\hat{\vb S}_2}{\hbar^2}\le\frac{2S(2S+1)-2S(S+1)}2=S^2 .
$$

每一对的能量都不低于$-|J|S^2$，$B$对加起来不低于$E_0$。全朝上时每一对都到了底。点积不管一起朝哪边，所以整个转过去能量不变。
:::

读法：每一对邻居都满意，没有谁让步。${J>0}$就没有这样的好事，后面会看到。

### 翻一个，看它往哪里跑

磁铁稍微热一点，先坏在哪里？最容易想到的是，有一个自旋翻了下去。

先算最简单的。自旋都是$\frac12$，排成一条长链，只有第$n$个朝下，记作$\ket n$。

它和右边的邻居一下一上。点积的$z$那一项给$-\frac{\hbar^2}4$，全朝上时是$+\frac{\hbar^2}4$。后两项把两个对调，给$\frac{\hbar^2}2$。

左边的邻居也一样。两对合起来，

$$
(\hat H-E_0)\ket n=|J|\,\ket n-\frac{|J|}2\bigl(\ket{n-1}+\ket{n+1}\bigr) .
$$

第一项是料得到的：断了两对，花掉$|J|$。第二项说，朝下的那个不肯待在原地，会跳到隔壁去。

这个式子见过。[紧束缚](lesson:physics.condensed-matter.tight-binding#thm-one-atom-band)的电子在一串原子上跳，就是这个样子，只要取${t=\frac{|J|}2}$。所以定态不是守着一格的$\ket n$，而是摊在整条链上的波，相邻两格错开$ka$的相位。把${\ket k=\sum_ne^{ikna}\ket n}$代进去，

$$
\hbar\omega=|J|(1-\cos ka) .
$$

$a$是相邻两格的距离。${k=0}$附近，它几乎是 0。翻在一处要花$|J|$，摊开来翻，差不多不花钱。

换成别的自旋、别的格子，只是多几个邻居、多一个$S$。

::anchor{id="thm-one-magnon"}
**定理（一份翻转的能量）**　设:term[海森伯模型]{id="physics.condensed-matter.heisenberg-model"}里${J<0}$，晶体首尾相接，每格一个自旋$S$。从每一格走到各个邻居的位移记作$\boldsymbol\delta$，各格都一样。让全朝上的状态少掉一份$\hbar$的自旋，波矢是$\vb k$的那个定态，比全朝上高出${\hbar\omega(\vb k)=|J|S\sum_{\boldsymbol\delta}\bigl(1-\cos\vb k\cdot\boldsymbol\delta\bigr)}$。一条链上，它是${2|J|S(1-\cos ka)}$。

:::proof
**证明**：在$\vb R$处的自旋降一级，归一化以后记作$\ket{\vb R}$。那里的$z$分量成了${S-1}$（以$\hbar$为单位）。看它和一个邻居。

先看$z$那一项。它由$S^2$变成${S(S-1)}$，少了$S$。所以每有一个邻居，能量多$|J|S$。

再看对调的那一项。它把$\vb R$处升回去，又把邻居降一级，[系数](lesson:physics.quantum-mechanics.angular-momentum#thm-angular-ladder-coefficients)各是$\sqrt{2S}$。乘上前面的$\frac12$，合起来是$S$。所以

$$
(\hat H-E_0)\ket{\vb R}=|J|S\sum_{\boldsymbol\delta}\bigl(\ket{\vb R}-\ket{\vb R+\boldsymbol\delta}\bigr) .
$$

取${\ket{\vb k}=\sum_{\vb R}e^{i\vb k\cdot\vb R}\ket{\vb R}}$。跳到邻居，等于乘上$e^{-i\vb k\cdot\boldsymbol\delta}$。邻居总是成对的，有$\boldsymbol\delta$就有$-\boldsymbol\delta$，两项相加得到余弦。
:::

读法：每一格都分担了一点点，相邻的只差一点点，所以便宜。相邻的差得越多越贵。

::anchor{id="def-spin-wave"}
在自旋排好了次序的晶体里，各格的自旋偏离自己原来的朝向，偏离的步调逐格错开固定的相位，这样传开的波叫作:term[自旋波]{id="physics.condensed-matter.spin-wave"}（spin wave）。角频率是$\omega$的自旋波，一份能量$\hbar\omega$叫作一个:term[磁振子]{id="physics.condensed-matter.magnon"}（magnon）。

读法：磁振子之于自旋波，就像光子之于光。在铁磁体里，每添一个磁振子，沿着排齐方向的总自旋就少$\hbar$。

为什么要两个名字：说波，是说它怎样错开、怎样传。说粒子，是要一个一个地数，下面就要数。

边界情况：${\vb k=0}$时各格一起偏，那是把整块磁铁转了一点点，能量正好是 0，算不上波动。另外，磁振子不是哪个朝下的自旋。去量第几格朝下，每一格的机会都一样。

### 波越长，越不花钱

把长波的式子写出来。${ka\ll1}$时，${1-\cos ka\approx\frac12k^2a^2}$，所以

$$
\hbar\omega\approx Dk^2,\qquad D=|J|Sa^2 .
$$

三维里碰巧也一样。简单立方、:term[体心立方]{id="physics.condensed-matter.body-centered-cubic"}（body-centered cubic）、:term[面心立方]{id="physics.condensed-matter.face-centered-cubic"}（face-centered cubic），$a$都取立方体的边长。邻居依次有 6、8、12 个，相隔$a$、$\frac{\sqrt3}2a$、$\frac a{\sqrt2}$。

个数乘距离的平方，三种都是$6a^2$。邻居又朝各个方向摆得匀称，$(\vb k\cdot\boldsymbol\delta)^2$加起来就是$\frac{k^2}3$乘这个数。所以$D$都是$|J|Sa^2$。

$D$说的是把次序慢慢拧弯有多费劲。中子能直接量它，例 1 要用。

为什么长波不花钱？${k=0}$是把所有的自旋一起转，能量一点不变。波长很长时，近处看还是「一起转」，只在很远的地方才看得出差别。

换成伊辛的自旋就没有这回事。它只许朝上朝下，没有「转一点点」。点积里只剩$z$那一项，也没有了对调的两项，翻下去的那个待在原地不动。它断了几根键就花几份钱，讲不了价。

这是一条很一般的规律。模型朝哪个方向都一样，状态却挑了一个方向，这是:term[自发对称破缺]{id="physics.condensed-matter.spontaneous-symmetry-breaking"}（spontaneous symmetry breaking）。被破坏的对称是连续的、作用又只管近处时，就一定有一种波，波长越长，能量越趋于 0。

这叫戈德斯通定理（Goldstone's theorem），这里不证，见[自发对称破缺和希格斯机制](lesson:physics.quantum-field-theory.spontaneous-symmetry-breaking#thm-goldstone)。[序参量与朗道理论](lesson:physics.condensed-matter.landau-theory#def-correlation-length)里提过它的另一面。能朝任何方向的次序，冷下来以后，方向的起伏没有有限的:term[关联长度]{id="physics.condensed-matter.correlation-length"}（correlation length），隔得多远都还有一点牵连。

边界情况：真晶体偏爱某个朝向，或者加上磁场，整体转一下也要花钱。这时$\hbar\omega$从一个不大的数起步，不从 0 起步。

### 数一数，磁性少了几成

一点热就能放出长波的:term[磁振子]{id="physics.condensed-matter.magnon"}。温度是$T$时有多少个？每个带走一份$\hbar$，数出个数，就知道磁性少了几成。

先看数法。两格各降一级，先降哪一格，得到的都是同一个状态，也不变号。同一个波矢的磁振子又可以有许多个，只要总数比格数少得多。所以它们照玻色子（boson）来数，合[玻色-爱因斯坦分布](lesson:physics.thermal-physics.quantum-statistics#thm-bose-einstein)（Bose–Einstein distribution）。

化学势（chemical potential）取多少？原子的个数是定死的，磁振子不是，它可以凭热冒出来，也可以消掉。平衡时，个数自己调到自由能（free energy）最小的地方。[自由能对个数的导数就是化学势](lesson:physics.thermal-physics.chemical-potential#thm-mu-free-energy)，所以它是 0。

::anchor{id="thm-bloch-law"}
**定理（布洛赫的二分之三次方律，Bloch's $T^{3/2}$ law）**　设一大块三维的铁磁体，每格一个自旋$S$，一格的体积是$V_{\mathrm c}$。温度低到磁振子很稀，彼此不管，而且热得起来的都合${\hbar\omega=Dk^2}$，晶体不偏爱哪个朝向，也没有外磁场。那么磁化强度（magnetization）比全排齐时的$M_0$少掉的比例是${\frac{\Delta M}{M_0}=2.612\,\frac{V_{\mathrm c}}S\Bigl(\frac{\kB T}{4\pi D}\Bigr)^{3/2}}$。

:::proof
**证明**：能量是$Dk^2$的状态，平均占$\frac1{e^{Dk^2/\kB T}-1}$个。加遍全部$\vb k$，和[玻色-爱因斯坦凝聚](lesson:physics.thermal-physics.bose-einstein-condensation#thm-excited-capacity)里激发态的容量是同一个和。那里的能量是$\frac{\hbar^2k^2}{2m}$，这里把$\frac{\hbar^2}{2m}$换成$D$就行。

那里的结果是$2.612\frac V{\lambda_{\mathrm{th}}^3}$，热波长满足

$$
\frac1{\lambda_{\mathrm{th}}^2}=\frac{m\kB T}{2\pi\hbar^2}=\frac{\kB T}{4\pi}\cdot\frac{2m}{\hbar^2}\ \longrightarrow\ \frac{\kB T}{4\pi D} .
$$

所以磁振子一共有${2.612\,V\bigl(\frac{\kB T}{4\pi D}\bigr)^{3/2}}$个，每个带走$\hbar$。全排齐时，总自旋是$\frac V{V_{\mathrm c}}S\hbar$。两者相除就是结论。
:::

读法：越冷，磁铁越接近排齐。可是它不是冻住了才排齐的，一路上都差一点，差的那一点按$T^{3/2}$变小。

这是布洛赫（Felix Bloch）1930 年推出来的。拿它和[平均场](lesson:physics.thermal-physics.ising-model#thm-mean-field-equation)（mean field）比一比。镍的居里温度（Curie temperature）是$627\,\mathrm K$，冷到$77\,\mathrm K$，磁性还差多少才满？

平均场里，每个自旋独自面对邻居的平均，翻一个要花整整一份大钱。照它算，

$$
1-m\approx2e^{-2T_{\mathrm c}/T}=2e^{-16.3}\approx1.7\times10^{-7} .
$$

量到的大约是千分之五。差了三万倍。平均场漏掉的，就是成片的自旋合伙偏一点的那些长波。

再说误差。布洛赫的式子略去了两样：

- 波长短一些，$\hbar\omega$就不再是抛物线，下一项按$T^{5/2}$走。
- 磁振子会相撞。1956 年，戴森（Freeman Dyson）算出，这要到$T^4$才露面，比前一样小得多。

镍的电子又会跑，它们自己也添一份。所以镍到了室温，少掉的比这个式子说的还要多。

最后问一句维数。长波一头，每个状态里的个数约是$\frac{\kB T}{Dk^2}$。长短在$k$到${k+\dd k}$之间的波矢，三维里的个数正比于$k^2\,\dd k$，正好抵掉分母，加得起来。二维只有$k\,\dd k$，一维只有$\dd k$，越往长波加得越多，没有个头。

拿只有一层原子的薄片和单独一条链来说，各个方向一视同仁，又只有近处互相作用。只要${T>0}$，这样算下去就没有排齐可言。真有磁性的单层，靠的是模型里略去的东西，例如晶体偏爱的朝向。

### 一正一反

开头那几条新线还没有着落。氧化锰冷下来，自旋排的是另一类花样。

现在看${J>0}$。相邻的要反着来，方格子上黑格朝上、白格朝下，看着就很好。

::anchor{id="def-antiferromagnetism"}
没有外磁场时，晶体里的自旋自己排成整齐重复的花样，各种朝向互相抵消，整块的磁矩是 0，这种性质叫作:term[反铁磁性]{id="physics.condensed-matter.antiferromagnetism"}（antiferromagnetism）。把它加热，花样在某个温度散掉，这个温度叫作:term[尼尔温度]{id="physics.condensed-matter.neel-temperature"}（Néel temperature）。

读法：人人站得笔直，只是一半脸朝东，一半脸朝西。从远处看，这支队伍没有朝向。

为什么单独起名：从外面看，它和自旋乱成一团的顺磁体（paramagnet）一样，都不是磁铁。里面却一个守规矩，一个没有规矩。1932 年，尼尔（Louis Néel）提出了这种排法。

边界情况：两边的磁矩不一样大时，抵不干净，仍是磁铁，叫亚铁磁性（ferrimagnetism），天然的磁石就是。花样要整齐重复，:term[自旋玻璃]{id="physics.condensed-matter.spin-glass"}（spin glass）冻得乱七八糟，不算。

麻烦马上来了。一正一反不是定态。对调的那一项，见到一上一下就把它们换成一下一上。两格的时候已经看到过：一上一下平均只低$\frac J2$，对换着叠起来的单态低$J$。

格子一多，每个自旋有好几个邻居，不能和每一个都配单态。最低的状态一般写不成简单的式子，也就不能照前面那样从它出发。

退一步，把自旋看成长$\hbar S$的经典矢量，看它怎样动。这叫半经典（semiclassical）的算法。运动方程倒是准确的，由[海森伯运动方程](lesson:physics.quantum-mechanics.heisenberg-picture#thm-heisenberg-equation)和角动量的对易关系（commutation relation），一对邻居给出

$$
\dv{\hat{\vb S}_1}t=\frac i\hbar\comm{\hat H}{\hat{\vb S}_1}=\frac J{\hbar^2}\,\hat{\vb S}_2\times\hat{\vb S}_1 .
$$

一个自旋绕着它的邻居打转。${J>0}$时，邻居反着站，正好在一条直线上，叉积是 0，谁也不转。稍微碰歪一点，大家就转起来。

::anchor{id="thm-antiferromagnetic-wave"}
**定理（一正一反的自旋波，半经典）**　设一条长链，${J>0}$，自旋当作长$\hbar S$的经典矢量，相邻的一正一反，相隔$a$，只有很小的偏离，偏离的平方不计。那么波矢是$k$的:term[自旋波]{id="physics.condensed-matter.spin-wave"}满足${\hbar\omega=2JS\,|\sin ka|}$。

:::proof
**证明**：把横向的偏离写成一个复数，$x$分量加$i$乘$y$分量。朝上的格记作$a_n$，朝下的记作$b_n$。

先盯住一格。左右两个邻居的自旋加起来，记作$\vb C$，运动方程是${\hbar^2\dv{\vb S}t=J\,\vb C\times\vb S}$。记${S_+=S_x+iS_y}$，${C_+=C_x+iC_y}$。把叉积的两个横向分量照样合起来，得到

$$
\hbar^2\dv{S_+}t=iJ\bigl(C_zS_+-S_zC_+\bigr) .
$$

朝上的格，${S_z=\hbar S}$，${C_z=-2\hbar S}$，差的都是偏离的平方。代进去，两项同号。第一项是它自己歪了，绕着邻居转，给出$2a_n$。第二项是邻居歪了，从旁边推它，给出$b_{n-1}$和$b_{n+1}$。

所以只留一次的项，

$$
\begin{aligned}
\hbar\,\dv{a_n}t&=-iJS\bigl(2a_n+b_{n-1}+b_{n+1}\bigr),\\
\hbar\,\dv{b_n}t&=+iJS\bigl(2b_n+a_{n-1}+a_{n+1}\bigr) .
\end{aligned}
$$

朝下的格，$S_z$和$C_z$都反过来，所以整个变号。取${a_n=A\,e^{i(kna-\omega t)}}$，${b_n=B\,e^{i(kna-\omega t)}}$，代进去，

$$
(\hbar\omega-2JS)A=2JS\cos ka\;B,\qquad(\hbar\omega+2JS)B=-2JS\cos ka\;A .
$$

要有不全是 0 的$A$、$B$，两个方程的系数行列式必须是 0，

$$
(\hbar\omega)^2-4J^2S^2=-4J^2S^2\cos^2ka .
$$

移项，${(\hbar\omega)^2=4J^2S^2\sin^2ka}$。
:::

读法：长波时${\hbar\omega\approx2JSa|k|}$，是一条直线，和声音一样。铁磁体是抛物线。波长都加倍，铁磁体的能量变成四分之一，反铁磁体的变成一半。

还有一处不同。解出来的$\omega$有一正一负，是往两边转的两种波。所以同一个$\vb k$，这里有两种:term[磁振子]{id="physics.condensed-matter.magnon"}，一种带走一份$\hbar$，一种添上一份。铁磁体只有一种，朝上到顶的自旋只能往下减。

误差多大？同一套算法用到铁磁体上，给出的正好是前面准确的式子。用到一正一反上就只是近似，自旋越小越差。

最坏的是$\frac12$的链。照 1962 年的准确结果，长波的斜率是这里的$\frac\pi2$倍。邻居多、自旋大时好得多。

一条链上还有更根本的麻烦。一正一反不是定态，所以冷到绝对零度，自旋也还在抖。细算下去，长波一头的抖动按$\frac1{|k|}$往上涨，这里不推。

平面和立体的格子，波矢的个数压得住它。一条链上$\dd k$压不住，加起来又没有个头。所以单独一条各个方向一视同仁的链，绝对零度也排不住一正一反。

拿链来推，是因为它的式子最短。这套算法要用到立体的晶体上才放心。

### 中子看得见自旋的格子

回到氧化锰。它的每个锰离子自旋是$\frac52$，冷下来有:term[反铁磁性]{id="physics.condensed-matter.antiferromagnetism"}。外面觉察不到磁性，拿什么去看？

[晶体衍射](lesson:physics.condensed-matter.crystal-diffraction#def-structure-factor)里说中子看的是原子核，留了一句「有磁性的原子还要另算」。现在来算。中子不带电，自己却是一块小磁铁，磁矩是$\boldsymbol\mu$，在晶体内部的磁场里有势能${-\boldsymbol\mu\cdot\vb B(\vb r)}$。

::anchor{id="thm-magnetic-scattering"}
**定理（中子只看见横着的磁化）**　设中子只散射一次，晶体里的磁化强度$\vb M(\vb r)$不随时间变，没有别的电流。波矢改变$\vb q$，${\vb q\ne0}$。$\vb M$的傅里叶变换（Fourier transform）${\vb M_{\vb q}=\iiint\vb M\,e^{-i\vb q\cdot\vb r}\,\dd^3r}$去掉沿$\vb q$的部分，剩下的记作$\vb M_\perp$。那么磁的散射振幅正比于${\boldsymbol\mu\cdot\vb M_\perp}$。

:::proof
**证明**：照[玻恩近似](lesson:physics.quantum-mechanics.born-approximation#def-born-approximation)（Born approximation），振幅正比于势能的傅里叶变换，也就是${\boldsymbol\mu\cdot\vb B_{\vb q}}$。要的是$\vb B_{\vb q}$。

磁介质里只有[束缚电流](lesson:physics.electromagnetism.magnetization#thm-bound-current)（bound current）${\nabla\times\vb M}$，所以${\vb B-\mu_0\vb M}$的旋度（curl）是 0。求一次导，换成变换以后就是乘上$i\vb q$，于是${\vb q\times(\vb B_{\vb q}-\mu_0\vb M_{\vb q})=0}$，两者之差顺着$\vb q$。

又因为${\nabla\cdot\vb B=0}$，同样有${\vb q\cdot\vb B_{\vb q}=0}$。这就是说，$\vb B_{\vb q}$自己没有顺着$\vb q$的部分。所以${\vb B_{\vb q}=\mu_0\vb M_\perp}$。
:::

读法：自旋正好顺着$\vb q$站，这个方向上的中子就当它不存在。

知道每个自旋散射多少，剩下的是老办法，一格一格加起来。拿一条链看，自旋一正一反，第$n$格带一个$(-1)^n$。各格相加是

$$
\sum_n(-1)^ne^{-iqna}=\sum_ne^{-i(qa-\pi)n} .
$$

不带$(-1)^n$时，$qa$是$2\pi$的整数倍才同相。现在要${qa-\pi}$是$2\pi$的整数倍。新的亮处都落在原来相邻两处的正中间。

这就是开头的答案。换了花样的是自旋。原子还是每隔$a$一个，自旋却要隔$2a$才重复。:term[倒格子]{id="physics.condensed-matter.reciprocal-lattice"}（reciprocal lattice）里于是多出了半格的位置。

X 射线主要看电子有多少，朝上朝下的离子一样多，它就看不出来。

这些线弱不弱？一点也不弱。自旋横对着$\vb q$、偏转角不大时，一个玻尔磁子（Bohr magneton）的散射振幅大小约$2.7\,\mathrm{fm}$。锰离子有 5 个，约$13\,\mathrm{fm}$，是锰的原子核的三倍多。

1949 年 10 月，橡树岭国家实验室的沙尔（Clifford Shull）和海军军械实验室的斯马特（Samuel Smart）发表了氧化锰的照片。离尼尔提出这种排法，已经过了 17 年。尼尔得了 1970 年的诺贝尔物理学奖，沙尔等到 1994 年。

:term[自旋波]{id="physics.condensed-matter.spin-wave"}也这样看。中子放出一个:term[磁振子]{id="physics.condensed-matter.magnon"}，丢掉的能量是$\hbar\omega$，波矢的改变离亮处正好差一个$\vb k$。量:term[声子]{id="physics.condensed-matter.phonon"}（phonon）用的也是这个办法，见[晶格振动与声子](lesson:physics.condensed-matter.phonons#thm-one-phonon)。

## 几何图像

![上下两排，每排九个箭头，等距。上排只有正中间的一个朝下，其余朝上，朝下的那个头顶有两条弯箭头，分别指向左右邻居。下排九个箭头都大致朝上，尖端各在一个扁圆上，位置逐个转过八分之一圈，第一个和第九个正好一样，下面标着一个波长，8 格](flip-and-wave.svg)

上排：翻下去的自旋不肯待在原地，会往两边跳。下排：定态是一列波，每个自旋都只歪一点点，尖端绕着小圆转，相邻的步调错开八分之一圈。波长越长，相邻的越像，能量越低。为了看得清，歪的角度画大了。

:::anim{component="function-plot"}
range: { x: [0, 3.14159], y: [0, 2.1] }
functions:
  - expr: "1 - cos(x)"
    label: |
      铁磁，$1-\cos ka$
  - expr: "abs(sin(x))"
    label: |
      反铁磁，$|\sin ka|$
:::

一条链上的两种:term[自旋波]{id="physics.condensed-matter.spin-wave"}。横轴（图上写作 x）是$ka$，纵轴（图上写作 y）是$\hbar\omega$，以$2|J|S$为单位。左端一条贴着横轴起步，一条斜着起步。反铁磁的那条到${ka=\pi}$又回到 0，因为自旋的一格是$2a$，走到头又是一个新的起点。

![左边上下两排圆点，每排八个，等距。上排是原子，圆点下标着一格 a。下排每个圆点上有箭头，一上一下交替，标着自旋的一格 2a。右边两条横轴，都从 0 画到 4 派除以 a。上面一条只在 0、2 派除以 a、4 派除以 a 处有竖线，写着原来的亮处。下面一条除了这三处，在派除以 a 和 3 派除以 a 处多出两条蓝线，写着冷下来以后](spin-cell.svg)

左边是一条链，右边是中子的波矢改变多少才亮。自旋隔两格才重复一次，亮处就密一倍，新的正好落在旧的中间。竖线的高低不表示强弱。

## 例题

### 例 1　由一条抛物线猜转变温度

氧化铕是少见的又绝缘又有铁磁性的晶体。每个铕离子的自旋是$\frac72$，排成:term[面心立方]{id="physics.condensed-matter.face-centered-cubic"}，立方体边长$5.14\,\text{Å}$，每个有 12 个最近的邻居。由中子量到的耦合折算，长波的:term[自旋波]{id="physics.condensed-matter.spin-wave"}是${\hbar\omega=Dk^2}$，${D\approx11.5\,\mathrm{meV\cdot\text{Å}^2}}$。

（1）全算在最近的邻居头上，$J$是多少？（2）照平均场，它冷到多少开该排齐？（3）量到的是$69.15\,\mathrm K$，差在哪里？

**为什么想到这么做**：$D$和转变温度都由$J$定。一个是在极冷时轻轻拧它，一个是把它热到散架。由前一个推后一个，是对模型的一次真考验。

**推导**：（1）由${D=|J|Sa^2}$，

$$
|J|=\frac{11.5}{3.5\times5.14^2}\,\mathrm{meV}\approx0.124\,\mathrm{meV},
$$

除以$\kB$，约$1.44\,\mathrm K$。氧化铕是铁磁的，${J<0}$。

（2）平均场让每个自旋独自面对邻居的平均。设$z$分量平均是$\langle m\rangle$，以$\hbar$为单位。12 个邻居合起来，使$z$分量是$m$的状态能量为$-12|J|\langle m\rangle m$。

刚开始排齐时$\langle m\rangle$很小，把玻尔兹曼因子（Boltzmann factor）展开到一次，

$$
\langle m\rangle\approx\frac{12|J|\langle m\rangle}{\kB T}\,\overline{m^2},\qquad\overline{m^2}=\frac{S(S+1)}3 .
$$

$\overline{m^2}$是各个$m$机会均等时的平均，三个方向平分$S(S+1)$。两边约去$\langle m\rangle$，

$$
T_{\mathrm c}=\frac{12\times1.44\,\mathrm K\times3.5\times4.5}3\approx91\,\mathrm K .
$$

（3）多估了三成。伊辛模型那里说过，平均场丢掉起伏，把排齐说得太容易。这里自旋朝哪边都能歪，起伏更多。

第（1）问也有一点毛病。隔得远一些的 6 个邻居其实也出了力，约占$D$的六分之一。把它们分开算，平均场给$84\,\mathrm K$，还是高出两成。

一条在几开时量的曲线，就把七十开上下的事猜到了只差三成。磁铁冷的时候怎样抖，和热的时候怎样散，是同一个$J$管着。

### 例 2　不用磁铁量磁性

1968 年，白根元（Gen Shirane）等人用中子量铁，得到${D=281\pm10\,\mathrm{meV\cdot\text{Å}^2}}$。铁冷到绝对零度时，磁化强度是$1.74\times10^6\,\mathrm{A/m}$。

不看别的数据，预言一下：冷的铁升到$T$，磁化少掉的比例是${c\,T^{3/2}}$，$c$是多少？

**为什么想到这么做**：$c$是用磁强计，量磁性随温度少了多少得来的。$D$是用中子，看它丢了多少能量得来的。两种仪器毫不相干，却该说同一件事。

**推导**：铁的电子会跑，$S$是多少不好说。不过定理里要的只是${\frac{V_{\mathrm c}}S}$，它可以换成磁化强度。每个:term[磁振子]{id="physics.condensed-matter.magnon"}带走$\hbar$的自旋，也就是约$2\mu_{\mathrm B}$的磁矩，所以

$$
\frac{\Delta M}{M_0}=2.612\,\frac{2\mu_{\mathrm B}}{M_0}\Bigl(\frac{\kB T}{4\pi D}\Bigr)^{3/2} .
$$

换成国际单位，${D\approx4.50\times10^{-40}\,\mathrm{J\cdot m^2}}$，

$$
\frac{\kB}{4\pi D}\approx2.44\times10^{15}\,\mathrm{K^{-1}m^{-2}},\qquad\frac{2\mu_{\mathrm B}}{M_0}\approx1.07\times10^{-29}\,\mathrm{m^3} .
$$

合起来

$$
c\approx2.612\times1.07\times10^{-29}\times(2.44\times10^{15})^{3/2}\,\mathrm{K^{-3/2}}\approx3.4\times10^{-6}\,\mathrm{K^{-3/2}} .
$$

1963 年，有一组人在 4 到 140 开之间量铁，得到的正是$(3.4\pm0.2)\times10^{-6}$。别太当真：这个$D$不是在极冷时量的。冷下去它还会大一点，算出来的$c$就会小一点。

中子数的是一粒一粒的能量，磁强计称的是一整块铁。推导时没有用到铁的$J$，也没有用到自旋守不守格子，只用了「长波是抛物线，每份带走$\hbar$」。所以电子到处跑的铁也服它。

## 常见误区

- **「一个:term[磁振子]{id="physics.condensed-matter.magnon"}就是一个翻下去的自旋。」** 翻在一处的状态不是定态，它马上往两边散开。一个磁振子让所有的自旋一起偏一点点，合起来正好少一份$\hbar$。
- **「翻一个自旋要花好几百开，冷到几十开就没有自旋会翻。」** 那是守在一格里翻的价钱。摊成长波，价钱几乎可以低到 0。所以冷到几十开，照样有一点点没有排满。
- **「:term[反铁磁性]{id="physics.condensed-matter.antiferromagnetism"}就是没有磁性。」** 整块的磁矩是 0，每个离子的磁矩还在，而且站得很齐。中子照得出它们的花样。
- **「$J$是正的，所以是铁磁。」** 要看$J$前面写的是什么号，每一对数了一次还是两次。不同的书约定不同，查文献的数以前先看哈密顿量怎样写。
