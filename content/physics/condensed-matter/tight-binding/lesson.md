---
id: physics.condensed-matter.tight-binding
title: |
  紧束缚近似与石墨烯
goal: |
  会由相邻原子之间的跳动写出二维格子的能带，并说明石墨烯的两个带为什么正好在几个点上相碰。
prerequisites: [physics.condensed-matter.crystal-diffraction, physics.quantum-mechanics.bloch-electrons]
minutes: 120
summary: |
  电子只跳到隔壁，能带由箭头相加；蜂窝的箭头在两个点抵消。
status: reviewed
---

## 这一节要回答的问题

铅笔芯里有石墨。石墨是一层层碳原子叠成的，它导电。

照[周期势与能带](lesson:physics.quantum-mechanics.band-structure)的数法，单独一层碳很像绝缘体（insulator）。它的一格里有两个碳原子，每个拿出一个能走远的电子。每格两个，正好够填满一个能带（energy band）。

1947 年，华莱士（Philip Wallace）算石墨的能带。他先只算一层，算出来的下面一带果然填满了。可是上面的空带紧挨着它，中间一点空当也没有：两个带在几个点上碰着。57 年以后，人们真的撕下了单独的一层，它导电。

金刚石的电子也正好填满几个带，满带上面隔着$5.5\,\mathrm{eV}$的空当。镁的电子也够填满，两个带却叠了一截。这一层碳两样都不是：不隔开，也不重叠，正好碰上。凭什么这样巧？

## 讲解

### 两个方向，各挪一格

[布洛赫定理](lesson:physics.quantum-mechanics.band-structure#thm-bloch)（Bloch's theorem）只讲过一维：往右挪一格，波函数多一个相位$e^{ika}$。一层碳是平面，可以往两个方向挪，每个方向各有一个相位。

先说结论：两个相位可以并成一支箭头$\vb k$。从一格走到另一格，相位多转多少，就看$\vb k$和走过的格矢的点积。后面算能带，用的就是这一句。

为什么两个方向互不妨碍？看最小的情形。

把平面切成$2\times2$格，左右接上，上下也接上。往右挪两格就复原，所以波函数能拆成两份，一份挪一格不变，一份挪一格变号。每一份再照上下拆一次，一共四份。

第二次拆会不会弄坏第一次的结果？不会。先右后上，和先上后右，到的是同一格。格子再多，道理也一样。

::anchor{id="thm-bloch-lattice"}
**定理（平面里的布洛赫定理）**　设平面:term[点阵]{id="physics.condensed-matter.lattice"}（lattice）由$\vb a_1$、$\vb a_2$给出，势能挪过每个格矢都不变。晶体有${N_1\times N_2}$格，两个方向都首尾相接。那么能量是$E$的每个定态（stationary state），都是有限个能量仍为$E$的定态之和，其中每一个都对全部格矢$\vb R$满足${\psi(\vb r+\vb R)=e^{i\vb k\cdot\vb R}\psi(\vb r)}$，${\vb k=\frac{m_1}{N_1}\vb b_1+\frac{m_2}{N_2}\vb b_2}$，$m_1$、$m_2$是整数，$\vb b_1$、$\vb b_2$是[倒格子的基](lesson:physics.condensed-matter.crystal-diffraction#thm-reciprocal-basis)。

:::proof
**证明**：把「挪过$\vb a_i$」记作$\hat\tau_i$，${(\hat\tau_i\psi)(\vb r)=\psi(\vb r+\vb a_i)}$。势能、动能挪过去都不变，所以能量是$E$的解，挪过以后还是能量为$E$的解。

先只看$\vb a_1$方向。[一维的证明](lesson:physics.quantum-mechanics.band-structure#thm-bloch)原样照用，把这样的解$\psi$拆成至多$N_1$份。每一份$\psi_j$的能量不变，往$\vb a_1$挪一格只多一个相位，写成${\hat\tau_1\psi_j=\omega_j\psi_j}$。走满一圈要复原，所以${\omega_j^{N_1}=1}$。

再把每个$\psi_j$沿$\vb a_2$方向照样拆一次，拆出来的是$\hat\tau_2^n\psi_j$的组合。$\hat\tau_1$和$\hat\tau_2$可以交换次序，所以${\hat\tau_1\hat\tau_2^n\psi_j=\omega_j\,\hat\tau_2^n\psi_j}$，第一次得到的相位没有被弄坏。

于是$\psi$拆成了至多$N_1N_2$份。不为 0 的每一份，挪过$\vb a_i$都只多一个相位$\frac{2\pi m_i}{N_i}$。$\vb k$照定理里那样写，由:term[倒格子]{id="physics.condensed-matter.reciprocal-lattice"}（reciprocal lattice）的基的定义，这个相位正是$\vb k\cdot\vb a_i$。两个方向各挪几格，相位相加，就是$\vb k\cdot\vb R$。
:::

读法：平面里的标号是一支箭头$\vb k$。它和格矢的点积，告诉你走到那一格相位多转了多少。

三维照样再拆一次，多一个$\vb b_3$。一维时，它就是原来的定理。

边界情况：$\vb k$加上一个倒格矢$\vb G$，$e^{i\vb G\cdot\vb R}$总是 1，相位都不变，说的是同一批状态。所以只在:term[布里渊区]{id="physics.condensed-matter.brillouin-zone"}（Brillouin zone）里取$\vb k$，边界上差一个倒格矢的只算一次。这样的$\vb k$恰好有$N_1N_2$个，一格一个。

### 电子只会跳到隔壁

相位知道了，能量还不知道。解真的势能很难，换一头想：从原子出发。

[可观测量与厄米算符](lesson:physics.quantum-mechanics.observables)例 2 已经这样算过两个碳原子。电子守在哪个碳旁边，各记作一个状态。能量的矩阵里，对角的是$E_0$，非对角的是一个负数，它让电子能从这个碳到那个碳。

晶体只是把两个碳换成许多个。

::anchor{id="def-tight-binding"}
设每个原子只留一个状态$\ket{\vb R}$，电子守在$\vb R$处的原子旁边，不同原子的状态互相正交，又当作一组基。哈密顿算符（Hamiltonian operator）取成${\hat H\ket{\vb R}=E_0\ket{\vb R}-t\sum_{\vb R'}\ket{\vb R'}}$，$\vb R'$走遍它最近的邻居。这样的模型叫作:term[紧束缚近似]{id="physics.condensed-matter.tight-binding-approximation"}（tight-binding approximation），$t$叫作跳动的能量（hopping energy），取${t>0}$。

读法：电子站在一个原子上，只会往隔壁跳，每个邻居分到一份$-t$。这里的$t$是能量，不是时间，单位是$\mathrm{eV}$。这一节的式子里不出现时间。

为什么这样定义：原子离得远时，波函数伸到邻居那里只剩一点点尾巴，伸到再远的更少。[周期势与能带](lesson:physics.quantum-mechanics.band-structure)第 5 题由一排$\delta$势阱算出过它，它随距离按指数变小。原子稍微拉开一点，$t$就掉下去一截。

边界情况：一个原子也没有邻居时，或者${t=0}$时，每个状态自己就是定态，电子哪里也去不了。${t<0}$也会出现，例如状态是哑铃形、相邻的两瓣正负相反。这时下面的式子照用，能带上下颠倒。

原子不止一种时，各有各的$E_0$。邻居有远有近时，各有各的$t$。写法照旧，也叫紧束缚近似，后面会用到。

它略去了四样。前两样是每个原子别的能级，和电子之间的排斥。别的能级要离得比能带的宽度远。排斥只当作平均值并进$E_0$，它太强时整个模型都会错，那是[莫特绝缘体与哈伯德模型](lesson:physics.condensed-matter.mott-insulators)的事。

后两样是相邻状态的重叠，和跳到更远的原子。拿石墨烯（graphene），也就是单独的一层石墨来说，重叠约有一成上下。它使能带上下不再对称，带底、带顶改得多，$E_0$附近改得少。跳到第二近的，约是$t$的百分之几。

所以$t$多半是拿实验或者更细的计算凑出来的。石墨烯的在$2.5$到$3\,\mathrm{eV}$之间，这一节取$2.7\,\mathrm{eV}$。

### 每个邻居，一支箭头

先看每格一个原子。由布洛赫定理，状态在每个原子上的大小相同，相位是$\vb k\cdot\vb R$：

$$
\ket{\vb k}=\frac1{\sqrt N}\sum_{\vb R}e^{i\vb k\cdot\vb R}\ket{\vb R} .
$$

看$\hat H\ket{\vb k}$在某一个原子上的分量。它自己给$E_0$，每个邻居各跳过来一份$-t$，带着邻居的相位。

::anchor{id="thm-one-atom-band"}
**定理（每格一个原子的能带）**　设每格一个原子，从每个原子指向最近邻居的矢量是同一组$\boldsymbol\delta_1,\dots,\boldsymbol\delta_z$，晶体首尾相接，每个方向至少三格。那么在:term[紧束缚近似]{id="physics.condensed-matter.tight-binding-approximation"}里，$\ket{\vb k}$是定态，能量是${E(\vb k)=E_0-t\sum_{j=1}^ze^{i\vb k\cdot\boldsymbol\delta_j}}$。

:::proof
**证明**：$\hat H\ket{\vb k}$在$\vb R$处的分量，乘上$\sqrt N$以后是

$$
E_0e^{i\vb k\cdot\vb R}-t\sum_{j=1}^ze^{i\vb k\cdot(\vb R+\boldsymbol\delta_j)}=\Bigl(E_0-t\sum_{j=1}^ze^{i\vb k\cdot\boldsymbol\delta_j}\Bigr)e^{i\vb k\cdot\vb R} .
$$

括号和$\vb R$无关，所以$\ket{\vb k}$只被乘上一个数。一个原子是另一个的邻居，反过来也是，所以$\boldsymbol\delta_j$成对地反向，这个数是实数。
:::

读法：每个邻居出一支长为 1 的箭头，方向是到那里的相位。箭头越齐，和越长，能量越低。

代进几种格子，邻居相距都是$a$：

$$
\begin{aligned}
\text{一排：}\quad &E=E_0-2t\cos k_xa,\\
\text{方格子：}\quad &E=E_0-2t(\cos k_xa+\cos k_ya),\\
\text{立方格子：}\quad &E=E_0-2t(\cos k_xa+\cos k_ya+\cos k_za) .
\end{aligned}
$$

能带的宽依次是$4t$、$8t$、$12t$。这三种格子里，邻居有$z$个，宽就是$2zt$。跳得越容易，邻居越多，带就越宽。

边界情况：带底总在${\vb k=0}$，箭头全部同向，能量是${E_0-zt}$。带顶却不一定到得了${E_0+zt}$。那要箭头全部反向，也就是能把原子涂成黑白两色，相邻的总不同色。

三角格子做不到，三个原子两两相邻。它有 6 个邻居，带顶只到${E_0+3t}$，宽是$9t$，不是$12t$。这个$3t$怎么来的，讲完蜂窝就能补上。

### 方格子填一半

轮到碳以前，先拿方格子来填电子。这里有两样以后要用的东西：一条形状特别的边界，和一处状态特别挤的能量。

每格一个电子时，能带正好填一半。方格子的能带上下对称，所以填到${E=E_0}$为止。

填满的地方和空着的地方，边界在哪里？要${\cos k_xa+\cos k_ya=0}$。用和差化积，

$$
2\cos\frac{(k_x+k_y)a}2\,\cos\frac{(k_x-k_y)a}2=0 ,
$$

也就是${k_x\pm k_y=\pm\frac\pi a}$。四条直线围成一个斜放的正方形，角落顶在:term[布里渊区]{id="physics.condensed-matter.brillouin-zone"}四条边的正中间，见几何图像。两个余弦的和，等能线竟然是直的。

这个形状很特别：对面的两条边整条平移，就能完全叠上。电子之间一有排斥，这样的金属最容易站不稳，莫特绝缘体和[铜氧化物](lesson:physics.condensed-matter.unconventional-superconductors)里都会再碰到它。

再看角落${\bigl(\frac\pi a,0\bigr)}$。沿$k_x$走，能量在这里最高。沿$k_y$走，能量在这里最低。它是一个:term[鞍点]{id="math.vector-calculus.saddle-point"}（saddle point），两个方向的斜率都是 0。

一截能量里装下多少状态？看夹在两条等能线之间的窄条有多大面积。斜率越小，窄条越宽。

带底的斜率也是 0。离它$q$远的地方，斜率正比于$q$，窄条的宽就正比于$\frac1q$。可是等能线是一个小圈，长$2\pi q$。一宽一短正好抵消，所以带底附近的状态并不挤。

鞍点附近，窄条的宽也正比于$\frac1q$。可是等能线不缩成小圈，它从远处来，擦过鞍点，又往远处去。从离鞍点$q$处到$2q$处的一段，长正比于$q$。乘上宽，面积是个定数。

等能线离鞍点越近，这样翻一倍的段数就越多，加起来要多大有多大。

所以在方格子里，状态最挤的能量就在鞍点上。

### 蜂窝：从实心点只能跳到空心点

现在轮到碳。[晶体衍射与倒格子](lesson:physics.condensed-matter.crystal-diffraction#def-lattice)讲过，蜂窝不是:term[点阵]{id="physics.condensed-matter.lattice"}。实心点和空心点各自是一个点阵，一个:term[原胞]{id="physics.condensed-matter.primitive-cell"}（primitive cell）里各有一个。

照那里的图取${\vb a_1=a(1,0)}$，${\vb a_2=a\bigl(\frac12,\frac{\sqrt3}2\bigr)}$。相邻两个碳相距$a_{\mathrm{cc}}$，${a=\sqrt3\,a_{\mathrm{cc}}}$。石墨烯里${a_{\mathrm{cc}}=0.142\,\mathrm{nm}}$，${a=0.246\,\mathrm{nm}}$。

把每个实心点和它左下方的空心点编成一格。实心点还有两个邻居，一个在右下方，一个在正上方。从左下方走到右下方是$\vb a_1$，走到正上方是$\vb a_2$。所以实心点的三个邻居，分别在自己这一格、挪过$\vb a_1$的一格、挪过$\vb a_2$的一格。

每格两个原子，相位只管得住格和格之间。一格里实心点上是多少、空心点上是多少，还不知道，记作$c_{\text{实}}$、$c_{\text{空}}$。能量从$E_0$量起，看实心点收到了什么：

$$
E\,c_{\text{实}}=-t\,\bigl(1+e^{i\vb k\cdot\vb a_1}+e^{i\vb k\cdot\vb a_2}\bigr)\,c_{\text{空}} .
$$

它自己那一项没有，因为实心点的邻居全是空心点。反过来，空心点的三个邻居全是实心点，往回数，相位都反号：

$$
E\,c_{\text{空}}=-t\,\bigl(1+e^{-i\vb k\cdot\vb a_1}+e^{-i\vb k\cdot\vb a_2}\bigr)\,c_{\text{实}} .
$$

括号里的三支箭头，记作$f(\vb k)$。两条式子合起来，就是一个二阶厄米矩阵（Hermitian matrix）的本征值问题，

$$
\begin{pmatrix}0&-tf\\-tf^*&0\end{pmatrix}\begin{pmatrix}c_{\text{实}}\\c_{\text{空}}\end{pmatrix}=E\begin{pmatrix}c_{\text{实}}\\c_{\text{空}}\end{pmatrix} .
$$

::anchor{id="thm-honeycomb-bands"}
**定理（蜂窝的两个能带）**　设蜂窝的每个点只有一个状态，能量都是$E_0$，只跳到最近的三个邻居，跳动的能量都是$t$，$\vb a_1$、$\vb a_2$成$60^\circ$。那么每个$\vb k$有两个能量，${E_\pm(\vb k)=E_0\pm t\,|f(\vb k)|}$，${f(\vb k)=1+e^{i\vb k\cdot\vb a_1}+e^{i\vb k\cdot\vb a_2}}$。

:::proof
**证明**：把第二条式子乘上$E$，代进第一条，得${E^2c_{\text{空}}=t^2|f|^2c_{\text{空}}}$，对$c_{\text{实}}$也一样。两个分量不全是 0，所以${E=\pm t|f|}$。${f\ne0}$时，取${c_{\text{空}}=1}$、${c_{\text{实}}=-\frac{tf}E}$，两个能量各有一个状态。${f=0}$时矩阵全是 0，两个状态的能量都是$E_0$。
:::

读法：下面一带里，相邻两点的步调尽量一致，能量低。上面一带里尽量相反，能量高。$|f|$说的是三个邻居的相位有多齐。

::anchor{id="def-dirac-point"}
两个能带在二维的$\vb k$空间里某一点碰上，从这一点往哪个方向走，它们的能量差起初都和走开的距离成正比，这个点就叫作:term[狄拉克点]{id="physics.condensed-matter.dirac-point"}（Dirac point）。

为什么起这个名字：1928 年狄拉克（Paul Dirac）写下的电子的方程，把质量取成 0，能量也和动量成正比。

边界情况：两个带像两条抛物线那样顶着顶碰上，不算，那里的差起初和距离的平方成正比。

### 三支箭头加起来是 0

$f$是三支长为 1 的箭头之和。它什么时候是 0？

第一支固定指向右。另两支要合成一支朝左、长为 1 的箭头，上下的分量抵消，左右的分量各是$-\frac12$。所以一支转$120^\circ$，一支转$-120^\circ$。首尾相接，正好是一个正三角形。

![三幅小图，每幅画三支长度一样、首尾相接的箭头。左幅第一支朝右，后两支依次转到 40 度和 100 度，终点离起点很远，用虚线连起来，标着 f。中幅第一支朝右，第二支转到 120 度，第三支转到 240 度，围成一个在上方的正三角形，回到起点。右幅第一支朝右，第二支转到负 120 度，第三支转到负 240 度，围成一个在下方的正三角形，回到起点](arrows.svg)

三边一样长的三角形，只有正三角形这一种。它可以往上翻，也可以往下翻，所以恰好两种办法。

::anchor{id="thm-dirac-points"}
**定理（两个相碰的点）**　对[蜂窝的两个能带](lesson:physics.condensed-matter.tight-binding#thm-honeycomb-bands)，${f(\vb k)=0}$当且仅当$\vb k$和$\vb K$或$-\vb K$差一个倒格矢，${\vb K=\frac13(\vb b_1-\vb b_2)}$。这两类点互不相同，都在:term[布里渊区]{id="physics.condensed-matter.brillouin-zone"}的角上，离原点$\frac{4\pi}{3a}$。下面一带处处不高于$E_0$，上面一带处处不低于$E_0$，两带只在这些点上相碰。

:::proof
**证明**：记${\alpha=\vb k\cdot\vb a_1}$，${\beta=\vb k\cdot\vb a_2}$。${f=0}$的虚部说${\sin\alpha=-\sin\beta}$，实部说${\cos\alpha+\cos\beta=-1}$。由前一条，$\cos\alpha$和$\cos\beta$的大小相等。它们的和不是 0，所以两个相等，都是$-\frac12$。

于是$(\alpha,\beta)$是${\bigl(\frac{2\pi}3,-\frac{2\pi}3\bigr)}$或者反过来，各可以差$2\pi$的整数倍。

$\vb K$和$\vb a_1$、$\vb a_2$的点积，正是前一组。差$2\pi$的整数倍，就是差一个倒格矢。两类点相差$2\vb K$，它的系数是$\pm\frac23$，不是整数，所以不是同一类。

由$\vb a_1$、$\vb a_2$求出:term[倒格子]{id="physics.condensed-matter.reciprocal-lattice"}的基，

$$
\vb b_1=\frac{2\pi}a\Bigl(1,-\frac1{\sqrt3}\Bigr),\quad \vb b_2=\frac{2\pi}a\Bigl(0,\frac2{\sqrt3}\Bigr),\quad \vb K=\frac{2\pi}{3a}(1,-\sqrt3) .
$$

$\vb K$长$\frac{4\pi}{3a}$。原点周围六个最近的倒格点，都离原点$\frac{4\pi}{\sqrt3a}$，两两隔$60^\circ$。平分线围成正六边形，中心到角的距离是${\frac{2\pi}{\sqrt3a}\cdot\frac2{\sqrt3}=\frac{4\pi}{3a}}$，$\vb K$的方向也对得上。

最后一句由${E_\pm=E_0\pm t|f|}$直接读出。
:::

读法：六边形有六个角，可是隔一个的三个角差倒格矢，说的是同一批状态。所以相碰的点只有两个。

前面欠的三角格子，现在能补上。它的 6 个邻居两两反向，三对余弦正好凑成$|f|^2$里的那三个，

$$
|f|^2=3+2\cos\vb k\cdot\vb a_1+2\cos\vb k\cdot\vb a_2+2\cos\vb k\cdot(\vb a_1-\vb a_2) .
$$

所以三角格子的能带是${E=E_0+3t-t|f|^2}$。$|f|^2$最小是 0，带顶就是${E_0+3t}$。

现在回答开头的问题。每个碳有四个外层电子。三个用来连成蜂窝，它们的能量低得多。剩下的一个在垂直于平面的状态里，跳来跳去的就是它。

$N$格有$2N$个这样的电子，每个能带正好放$2N$个。所以下面一带填满，上面一带空着。数数没有数错，只是数数管不到两带之间有没有能隙（band gap）。

正好碰上也不是凑巧：三支一样长的箭头，总拼得成一个三角形。所以这里填到$E_0$为止，再往上紧接着就有空状态。

照[金属和绝缘体的定义](lesson:physics.quantum-mechanics.band-structure#def-metal-insulator)，它算金属，常单独叫作半金属（semimetal）。华莱士的说法是：激活能为零的半导体（semiconductor）。

### 走开一点，能量是直线

相碰的点附近，能带长什么样？

::anchor{id="thm-dirac-cone"}
**定理（相碰处的能带）**　对[蜂窝的两个能带](lesson:physics.condensed-matter.tight-binding#thm-honeycomb-bands)，从:term[狄拉克点]{id="physics.condensed-matter.dirac-point"}走开一小段$\vb q$，${|\vb q|a\ll1}$，那么${E_\pm\approx E_0\pm\hbar v|\vb q|}$，${v=\frac{\sqrt3\,ta}{2\hbar}=\frac{3ta_{\mathrm{cc}}}{2\hbar}}$，略去的项和${(|\vb q|a)^2}$同阶。两个点附近，各个方向都一样。

:::proof
**证明**：记${\omega=e^{2\pi i/3}}$。在$\vb K$处，三支箭头是 1、$\omega$、$\omega^*$。取${\vb k=\vb K+\vb q}$，后两支各多转$\vb q\cdot\vb a_1$、$\vb q\cdot\vb a_2$，只留一次项，

$$
f\approx i\bigl(\omega\,\vb q\cdot\vb a_1+\omega^*\,\vb q\cdot\vb a_2\bigr) .
$$

代进${\vb q\cdot\vb a_1=q_xa}$，${\vb q\cdot\vb a_2=\bigl(\frac12q_x+\frac{\sqrt3}2q_y\bigr)a}$，得

$$
f\approx ia\Bigl[\Bigl(\omega+\frac{\omega^*}2\Bigr)q_x+\frac{\sqrt3}2\,\omega^*q_y\Bigr]=\frac{\sqrt3}2\,a\,\omega^*\,(q_x+iq_y) .
$$

末一步用到${i\bigl(\omega+\frac{\omega^*}2\bigr)=\frac{\sqrt3}2\,\omega^*}$。取大小，$|q_x+iq_y|$就是$|\vb q|$，所以${|f|\approx\frac{\sqrt3}2a|\vb q|}$。

${f(-\vb k)=f(\vb k)^*}$，所以$-\vb K$附近的$|f|$一样。
:::

读法：能量和到这一点的距离成正比，画出来是两个尖对尖的圆锥。速度是斜率除以$\hbar$，大小处处是$v$，和能量无关。[能带中的电子与有效质量](lesson:physics.quantum-mechanics.bloch-electrons)第 7 题当已知用的${E=\pm\hbar v_0|\vb q|}$，就是这样来的。

代进数：

$$
v=\frac{3\times2.7\,\mathrm{eV}\times0.142\times10^{-9}\,\mathrm m}{2\times6.582\times10^{-16}\,\mathrm{eV\cdot s}}\approx0.87\times10^6\,\mathrm{m/s} ,
$$

约是光速的三百四十分之一。2005 年，两个组由电子在磁场里转圈的快慢，量到约$1.0\times10^6\,\mathrm{m/s}$，比算的大一成多。

差在哪里？一是$t$本身只知道到一成上下。二是电子之间的排斥，它把圆锥拉陡，越靠近尖端越厉害。

2011 年，有人把石墨烯悬空，电子添得极少，量到的速度到了约$3\times10^6\,\mathrm{m/s}$。这个模型里没有排斥，解释不了它。

圆锥能用到多远？拿没有近似的$|f|$去比。离$E_0$在$0.3\,\mathrm{eV}$以内，直线的误差不到$2\%$。到$1\,\mathrm{eV}$，误差最大有$7\%$，各个方向不一样，圆锥渐渐变成圆角的三棱锥。

### 碰得有多牢

把石墨里的碳，隔一个换成硼，隔一个换成氮，蜂窝照旧，每格的电子数也照旧。这是六方氮化硼（hexagonal boron nitride），俗称白石墨。石墨乌黑，它的粉末却雪白。

::anchor{id="thm-sublattice-gap"}
**定理（两种原子的蜂窝）**　在蜂窝的:term[紧束缚近似]{id="physics.condensed-matter.tight-binding-approximation"}里，设实心点的能量是${E_0+\Delta}$，空心点的是${E_0-\Delta}$，${\Delta>0}$，别的照旧。那么${E_\pm(\vb k)=E_0\pm\sqrt{\Delta^2+t^2|f(\vb k)|^2}}$，两带之间有能隙，宽$2\Delta$。

:::proof
**证明**：能量从$E_0$量起。矩阵的对角换成$\Delta$和$-\Delta$，本征值满足${(\Delta-E)(-\Delta-E)-t^2|f|^2=0}$。整理得${E^2=\Delta^2+t^2|f|^2}$。它最小是$\Delta^2$，在${f=0}$处取到。
:::

读法：两种位置差一点点，两个尖就分开。电子落在便宜的那一种上，不用跳也能省能量。

氮化硼的能隙约$6\,\mathrm{eV}$，可见光的光子（photon）最多只有$3.1\,\mathrm{eV}$，它的电子接不住。光在细碎的粉粒之间来回折射、反射，又都散出来，所以是白的。石墨没有能隙，哪种颜色都接得住，所以是黑的。

:term[狄拉克点]{id="physics.condensed-matter.dirac-point"}附近，这条式子是${E=\pm\sqrt{\Delta^2+(\hbar v|\vb q|)^2}}$。它和相对论里有质量的粒子的[能量与动量](lesson:physics.special-relativity.four-momentum)是同一个样子，$\Delta$站在静止能量的位置上。所以人们说，$\Delta$给了电子质量。

那么反过来问：两种位置都是碳时，凭什么不会自己冒出一个$\Delta$？

先看对角的两个数说的是什么。实心点从实心点收到多少，记作$h_{\text{实}}(\vb k)$，空心点从空心点收到的，记作$h_{\text{空}}(\vb k)$。自己那一份是$E_0$。要是电子还能跳到第二近的，每个这样的邻居再添一份跳动，乘上那里的相位$e^{i\vb k\cdot\vb R}$。

第一步，把整片蜂窝绕一根键的中点转半圈。蜂窝和原来重合，实心点和空心点对调。碳留下的那个状态竖在平面上，转半圈还是原来的样子。所以跳动照旧，只是每个$\vb R$变成了$-\vb R$，也就是${h_{\text{空}}(\vb k)=h_{\text{实}}(-\vb k)}$。

第二步，取共轭。势能是实数，跳动也就是实数，相位取共轭等于把$\vb k$反号，所以${h_{\text{实}}(-\vb k)=h_{\text{实}}(\vb k)^*}$。厄米矩阵的对角本来就是实数，星号可以去掉。

两步合起来，${h_{\text{空}}(\vb k)=h_{\text{实}}(\vb k)}$。对角的两个数能一起升、一起降，差不出一个$\Delta$来。跳到第二近的也算进去了，它只把相碰的点整个挪高或挪低。

非对角的那一个数呢？它是复数，要实部、虚部都是 0。$\vb k$也正好有两个分量。两条方程，两个未知数，所以解一般是一个个孤立的点。

数个数只说明一般会怎样，保证不了一定有解。真正的保证是下面这一条。

围着$\vb K$画一个小圈，走一圈。$f$在那里正比于${q_x+iq_y}$，所以它的方向也正好转一整圈。把石墨烯稍微扯一下，三个跳动不再一样大，圈上的$f$只变一点点，还是转一整圈。

假如这时圈里的$f$处处不是 0，把圈慢慢缩成一点，$f$的方向一直连续地变。缩到最后，圈上的$f$几乎是同一个数，方向一圈也不转。整圈数不能慢慢地从一变到零，矛盾。所以圈里一定还有一点${f=0}$，它只是挪了个地方。

这叫半圈转动和取共轭护着的相碰。少了一样，就没有东西拦着两带分开了。氮化硼少了前一样。加上磁场那样的东西，可以弄坏后一样，那是[陈绝缘体与量子反常霍尔效应](lesson:physics.condensed-matter.chern-insulators)的开头。

## 几何图像

![方格子的布里渊区是一个正方形，横轴 kx、纵轴 ky 都从 −π/a 到 π/a。里面画着能带的五条等能线。最里面一圈接近圆，标着 −3t。往外一圈稍方，标着 −1.5t。粗线是一个斜放的正方形，四个角正好顶在布里渊区四条边的中点，标着 0，里面涂了阴影。再往外，四个角落各有两段弧，标着 1.5t 和 3t。右边的中点画着一个圆点，标着鞍点](square.svg)

方格子的等能线，能量从$E_0$量起。填得少，边界是一个圈，和自由的电子差不多。填到一半，它变成斜放的正方形，阴影是填满的地方。再往上填，空着的地方缩到四个角落。

右边中点的圆点是一个:term[鞍点]{id="math.vector-calculus.saddle-point"}。往左往右走，能量都变低，往上往下走，能量都变高。

![蜂窝的倒格子和布里渊区。中间一个倒格点是原点，周围六个倒格点排成正六边形。两支箭头 b1 指向右下方的倒格点，b2 指向正上方的倒格点。阴影的小六边形是布里渊区，两个角正朝左右。六个角上轮流画着实心的圆点和空圈。右下方的角是圆点，标着 K，它对面左上方的角是空圈，标着 −K](zone.svg)

石墨烯的:term[倒格子]{id="physics.condensed-matter.reciprocal-lattice"}。蜂窝的:term[点阵]{id="physics.condensed-matter.lattice"}是三角形的，倒格子也是，只是转了$30^\circ$。六个角里，三个圆点差倒格矢，是同一批状态，三个空圈也是。所以:term[狄拉克点]{id="physics.condensed-matter.dirac-point"}只有两个，一种圆点，一种空圈。

:::anim{component="function-plot"}
range: { x: [-5.4, 5.4], y: [-3.4, 3.4] }
functions:
  - expr: "sqrt(d^2 + (1 + 2*cos(x/2))^2)"
    label: |
      上面一带
  - expr: "-sqrt(d^2 + (1 + 2*cos(x/2))^2)"
    label: |
      下面一带
sliders:
  - name: d
    min: 0
    max: 1.5
    step: 0.1
    default: 0
    label: |
      两种位置一升一降多少（图上写作 d）
:::

沿一条直线剖开蜂窝的两个能带。这条线过原点和两个相碰的点。横轴（图上写作 x）是$k_xa$，纵轴（图上写作 y）是能量，从$E_0$量起，以$t$为单位。滑块的$d$是$\frac\Delta t$。

${d=0}$时，两条曲线各在左右碰一次，碰的地方是尖的，像一个叉。把$d$拖大一点点，尖立刻变圆，两带分开。离相碰的点远的地方，曲线几乎不动。

## 例题

### 例 1　拍下来的布里渊区

2005 年，苏黎世的一组人把钾-40 原子冷到极低，放进三个方向的激光驻波（standing wave）搭成的立方格子里。光的波长是$826\,\mathrm{nm}$，每半个波长一格。他们慢慢撤掉激光，让原子飞散，拍下$\vb k$的分布。

原子少时，照片上是一个圆。再多，圆朝着四边伸出角来。放得很满时，成了一个正方形。

同一种自旋（spin）的钾原子彼此几乎不碰撞，每格每种自旋只放得下一个。激光的深浅取得使跳动的能量是${t=h\times480\,\mathrm{Hz}}$（这个数是设的）。

（1）能带有多宽？（2）格子是方的，照片为什么开始是圆的？这时原子显得有多重？

（3）原子填到哪个能量，填满的地方才碰到:term[布里渊区]{id="physics.condensed-matter.brillouin-zone"}的边？这时每格有几个？（4）最后的正方形是什么？

取钾-40 的质量${m=6.64\times10^{-26}\,\mathrm{kg}}$，${h=6.626\times10^{-34}\,\mathrm{J\cdot s}}$。

**为什么想到这么做**：立方格子的能带已经写出来了。拍到的是填满的$\vb k$，所以每一问都在问同一个面：能量等于填到的最高处的那些$\vb k$，长成什么样。

**推导**：（1）立方格子有 6 个邻居，宽是${12t=h\times5.8\,\mathrm{kHz}}$。

（2）原子少，只填带底附近。$ka$很小时${\cos k_xa\approx1-\frac12k_x^2a^2}$，三个方向加起来，

$$
E\approx E_0-6t+ta^2\,(k_x^2+k_y^2+k_z^2) .
$$

平方和只看$|\vb k|$，和方向无关，等能面就是球，照片上是圆。和$\frac{\hbar^2k^2}{2m^*}$比，有效质量（effective mass）是${m^*=\frac{\hbar^2}{2ta^2}}$。${a=413\,\mathrm{nm}}$，

$$
m^*=\frac{(1.055\times10^{-34})^2}{2\times480\times6.626\times10^{-34}\times(4.13\times10^{-7})^2}\,\mathrm{kg}\approx1.0\times10^{-25}\,\mathrm{kg} ,
$$

约是钾原子的 1.5 倍。

（3）离原点最近的边界，是面的正中心，例如${\vb k=\bigl(\frac\pi a,0,0\bigr)}$。那里的能量是${E_0-2t(-1+1+1)=E_0-2t}$，边界上别的地方都更高。所以填到$E_0-2t$时，圆球刚伸出六个角，碰到六个面。

这时占了多少？在布里渊区里均匀取$300^3$个点，数能量低于${E_0-2t}$的，约占$21\%$。所以每种自旋每格约 0.21 个。

（4）每种自旋每格一个，整个能带填满。照片上的正方形，就是布里渊区自己。这时原子动不了，和满带的电子一样。

一堆飞散的原子，排成了一张:term[倒格子]{id="physics.condensed-matter.reciprocal-lattice"}的图。圆变方的那一步，正是电子在真的金属里的样子：填得少，像自由的电子。填得多，才觉出格子来。

### 例 2　关不断的开关

2004 年的实验里，石墨烯铺在一片氧化了的硅上，硅上加电压，就能往石墨烯里添电子。人们马上想拿它做晶体管（transistor）：硅的晶体管，关上时几乎没有电流。石墨烯关得上吗？

电压给每平方厘米添了$1.0\times10^{12}$个电子。（1）这些电子填到多高？（2）要填到两倍高，得添多少？（3）和室温的热运动比，说说它为什么难关上。

速度取$1.0\times10^6\,\mathrm{m/s}$，${\hbar=6.58\times10^{-16}\,\mathrm{eV\cdot s}}$。

**为什么想到这么做**：添的电子进上面一带，从:term[狄拉克点]{id="physics.condensed-matter.dirac-point"}往外填，填成一个圆。圆有多大，由数状态得到。圆的边在多高，由直线的能带得到。

**推导**：（1）$\vb k$空间里，每个标号占的面积，是:term[布里渊区]{id="physics.condensed-matter.brillouin-zone"}的面积除以格数。平面里，布里渊区的面积是$(2\pi)^2$除以一格的面积。所以每个标号占$\frac{(2\pi)^2}S$，$S$是整片石墨烯的面积。

填成半径$q$的圆，有两个狄拉克点，每个标号又有两种自旋：

$$
nS=2\times2\times\frac{\pi q^2S}{(2\pi)^2},\qquad n=\frac{q^2}\pi .
$$

$n$是每单位面积添的电子，$10^{12}\,\mathrm{cm^{-2}}$就是$0.010\,\mathrm{nm^{-2}}$。所以${q=\sqrt{\pi n}\approx0.177\,\mathrm{nm^{-1}}}$。能量比狄拉克点高

$$
\hbar vq=6.58\times10^{-16}\times1.0\times10^{15}\times0.177\,\mathrm{eV}\approx0.12\,\mathrm{eV} .
$$

（2）能量正比于$q$，$n$正比于$q^2$。高一倍，要添四倍的电子。平常的抛物线带里，只要两倍。

（3）$0.12\,\mathrm{eV}$除以$\kB$，约合$1.4\times10^3$开，是室温的四倍多。所以室温下，它照样是一片填得整整齐齐的金属。

要关上，就得把添的电子抽掉。可是抽到狄拉克点也不行。那里没有能隙，热运动总能把电子从下面一带送上来。

再抽，下面一带就缺了电子，又导电了。电压往哪边拧，电流都会回来。

硅关得上，靠的是能隙。石墨烯里的电子跑得快，偏偏缺了这一样。

## 常见误区

- 「石墨烯只有一种原子，所以一格一个原子，电子填一半，当然导电。」

  一格有两个碳，两种点的四周朝向不同。每格两个电子，正好够填满一个带。它导电，靠的不是填了一半，是两个带在两个点上碰着。
- 「两个带碰上，是只算了最近的邻居凑巧得到的，算细了就会分开。」

  算细了，能带的样子会变，相碰的点会挪高挪低。只要转半圈、取共轭这两样还在，改动又不大，它就分不开。改动很大时会怎样，第 7 题来算。

  真要追究，电子的自旋和轨道还有极弱的牵连，它能开出约十万分之几$\mathrm{eV}$的缝。单靠转半圈和取共轭，只在不管自旋时护得住。[时间反演与拓扑绝缘体](lesson:physics.condensed-matter.topological-insulators)会讲到它。
- 「跳动只是一小步，所以电子只能在附近打转。」

  格子整齐时，一步接一步，布洛赫态铺满整块晶体，$t$只管走得多快。在方格子或者蜂窝上，把一个电子放在一个原子上不管，它会越散越开，不会一直守在原地。
