---
id: physics.quantum-mechanics.adding-angular-momenta
title: |
  角动量的耦合
goal: |
  会把两个自旋$\frac{1}{2}$耦合成单态和三重态，并使用克莱布什-戈尔丹系数。
prerequisites: [physics.quantum-mechanics.spin, physics.quantum-mechanics.composite-systems]
minutes: 119
summary: |
  两个自旋$\frac12$合成总自旋 1 的三重态（3 个）和 0 的单态（1 个）。
status: reviewed
---

## 这一节要回答的问题

正电子（positron）和电子质量一样，:term[自旋]{id="physics.quantum-mechanics.spin"}（spin）也一样，带的电相反。一个电子和一个正电子能绕着对方转，成一个原子，叫电子偶素（positronium）。它活不长，两个粒子会一起湮灭（annihilation），变成光。

造出许多个电子偶素，会看到两种。在真空里，一种平均活$0.125\,\mathrm{ns}$，另一种平均活$142\,\mathrm{ns}$，是前者的一千多倍。个数是 1 比 3。成分一模一样，差在哪里？

## 讲解

### 四个基矢，三种读数

下面只看能量最低的电子偶素。那里轨道角动量（orbital angular momentum）是 0，这里当已知。能不一样的，只剩两个:term[自旋]{id="physics.quantum-mechanics.spin"}（spin）怎样配。

把电子叫 1，正电子叫 2。它们带的电不同，分得清。自旋都是$\frac12$，各有两个基矢$\ket\uparrow$、$\ket\downarrow$。照[复合系统的规定](lesson:physics.quantum-mechanics.composite-systems#def-composite-system)，合起来的状态空间是张量积（tensor product），基矢两两配对：

$$
\ket{\uparrow\uparrow},\qquad \ket{\uparrow\downarrow},\qquad \ket{\downarrow\uparrow},\qquad \ket{\downarrow\downarrow} .
$$

先写的是电子。照[合起来的内积](lesson:physics.quantum-mechanics.composite-systems#def-composite-inner-product)，四个两两正交，长度都是 1。每个状态都是它们的:term[叠加]{id="physics.quantum-mechanics.superposition"}（superposition）。

$\hat{\vb S}_1$的三个分量[只管 1](lesson:physics.quantum-mechanics.composite-systems#def-operator-on-factor)，$\hat{\vb S}_2$的只管 2。所以 1 的每个分量和 2 的每个分量都:term[对易]{id="physics.quantum-mechanics.commutator"}（commute）。

沿$z$轴各测一次，把两个读数加起来。四个基矢依次给出$\hbar$、0、0、$-\hbar$。这样分，四个状态成了 1、2、1 三堆，不是 1 和 3。

中间一堆有两个状态，都是一个朝上、一个朝下，只看$z$分量分不开。要分开它们，得再问一个量：合起来的角动量，大小是多少？

### 把两份角动量加起来

::anchor{id="def-total-angular-momentum"}
设系统 1、2 分得清，$\hat{\vb J}_1$、$\hat{\vb J}_2$各是一组:term[角动量算符]{id="physics.quantum-mechanics.angular-momentum-operator"}（angular momentum operator），前者只管 1，后者只管 2。在:term[复合系统]{id="physics.quantum-mechanics.composite-system"}（composite system）里，${\hat{\vb J}=\hat{\vb J}_1+\hat{\vb J}_2}$叫作:term[总角动量]{id="physics.quantum-mechanics.total-angular-momentum"}（total angular momentum），三个分量各自相加。它的大小的平方是${\hat J^2=\hat J_x^2+\hat J_y^2+\hat J_z^2}$。

读法：和经典力学里一样，按分量加，不是把两个大小加起来。

为什么这样定义：经典力学里，两个物体顺着连线互相拉扯，各自的角动量可以变。没有外力矩时，总和不变。所以真正有用的常常是总和。它在量子力学里还守不守角动量的规矩，马上就来验。

1、2 不必是两个粒子。一个电子的轨道运动当作 1，:term[自旋]{id="physics.quantum-mechanics.spin"}当作 2，它的总角动量就是${\hat{\vb J}=\hat{\vb L}+\hat{\vb S}}$。

边界情况有两个：

- $\hat J^2$一般不等于${\hat J_1^2+\hat J_2^2}$。各分量平方以后还有交叉的项。1 和 2 的分量:term[对易]{id="physics.quantum-mechanics.commutator"}（commute），两个次序合成一份，得到${\hat J^2=\hat J_1^2+\hat J_2^2+2\,\hat{\vb J}_1\cdot\hat{\vb J}_2}$。这里${\hat{\vb J}_1\cdot\hat{\vb J}_2}$是三对分量相乘再相加，谁先谁后都一样。
- 三份以上，照样加下去。也可以先把两份并成一份，再和第三份加。

::anchor{id="def-total-spin"}
设几个系统分得清，各带一份自旋，$\hat{\vb S}_1$只管 1，$\hat{\vb S}_2$只管 2，照此类推。这几份自旋的总角动量${\hat{\vb S}=\hat{\vb S}_1+\hat{\vb S}_2+\cdots}$叫作:term[总自旋]{id="physics.quantum-mechanics.total-spin"}（total spin），轨道角动量不算在内。

读法：只把自旋挑出来，合成一份。

为什么单独起名：能量最低的电子偶素，轨道角动量是 0，要问的只有这一份。轨道角动量不是 0 时，也常常先把几份自旋合起来，再和轨道的那份相加。

边界情况：轨道角动量是 0 时，总自旋就是总角动量，两个名字说的是同一个量。只有一个电子时，自旋只有一份，${\hat{\vb L}+\hat{\vb S}}$是它的总角动量，不是总自旋。

::anchor{id="thm-total-is-angular-momentum"}
**定理（总和仍守规矩）**　设系统 1、2 分得清，状态空间都是有限维的，$\hat{\vb J}_1$、$\hat{\vb J}_2$各是一组角动量算符，前者只管 1，后者只管 2。那么${\hat{\vb J}=\hat{\vb J}_1+\hat{\vb J}_2}$也是一组角动量算符。

:::proof
**证明**：:term[厄米算符]{id="physics.quantum-mechanics.hermitian-operator"}（Hermitian operator）相加，仍是厄米的。再看对易子（commutator）。展开有四项，1 和 2 之间的两项是 0，剩下

$$
\comm{\hat J_x}{\hat J_y}=\comm{\hat J_{1x}}{\hat J_{1y}}+\comm{\hat J_{2x}}{\hat J_{2y}}=i\hbar\hat J_{1z}+i\hbar\hat J_{2z}=i\hbar\hat J_z .
$$

另外两式，把$x$、$y$、$z$轮换就得到。
:::

读法：两份各守规矩，又互不相扰，加起来就仍守规矩。所以角动量那一节里，只靠厄米和对易关系推出来的结论，这里都能用。例如$\hat J^2$和三个分量都对易。

只管轨道运动的那些不能照搬。例如轨道的$L_z$，读数只能是整数乘$\hbar$。总的$J_z$却可能读到$\frac\hbar2$，例 2 就是。

测$J^2$，[只读得到$j(j+1)\hbar^2$这样的数](lesson:physics.quantum-mechanics.angular-momentum#thm-angular-spectrum)。这时$J_z$的读数从$-j\hbar$到$j\hbar$，等间隔地取。有哪几个$j$，那条定理没有说，要自己去找。

加号一般不能换成减号。${\hat{\vb J}_1-\hat{\vb J}_2}$的前两个分量，对易子是${i\hbar(\hat J_{1z}+\hat J_{2z})}$。右边是和，不是差。只要$\hat J_{2z}$不是 0，规矩就破了。

一个粒子的轨道角动量，状态空间是无穷维的。取定径向部分和$l$，剩下$2l+1$个状态，$\hat{\vb L}$的分量不会把它们带到外面去。这一节总是这样取，所以都是有限维。

现在手上有两套量可以测。

::anchor{id="thm-coupled-compatible"}
**定理（两套量）**　条件同样是：系统 1、2 分得清，状态空间都是有限维的，$\hat{\vb J}_1$、$\hat{\vb J}_2$各是一组角动量算符，只管 1、只管 2，$\hat{\vb J}$是它们的和。那么（1）$\hat J_1^2$、$\hat J_2^2$、$\hat J_{1z}$、$\hat J_{2z}$两两对易。（2）$\hat J_1^2$、$\hat J_2^2$、$\hat J^2$、$\hat J_z$两两对易。（3）${\comm{\hat J^2}{\hat J_{1z}}=2i\hbar\,(\hat J_{1x}\hat J_{2y}-\hat J_{1y}\hat J_{2x})}$，它是 0，当且仅当两份里有一份的三个分量都是 0。

:::proof
**证明**：（1）只管 1 的和只管 2 的对易。$\hat J_1^2$又和 1 的每个分量对易，2 同样。

（2）$\hat J_1^2$和 1 的每个分量、2 的每个分量都对易。$\hat J^2$、$\hat J_z$全由这些分量拼成，所以它和两者对易。$\hat J_2^2$同样。$\hat J^2$和$\hat J_z$对易，是因为$\hat{\vb J}$也是一组角动量算符。

（3）在${\hat J_1^2+\hat J_2^2+2\,\hat{\vb J}_1\cdot\hat{\vb J}_2}$里，前两项和$\hat J_{1z}$对易，点积里含$z$分量的一对也对易。剩下两对，用${\comm{\hat J_{1x}}{\hat J_{1z}}=-i\hbar\hat J_{1y}}$和${\comm{\hat J_{1y}}{\hat J_{1z}}=i\hbar\hat J_{1x}}$，就得到右边。

有一份的分量都是 0，右边当然是 0。反过来，把右边换成升降算符（ladder operators），它是${\hbar\,(\hat J_{1-}\hat J_{2+}-\hat J_{1+}\hat J_{2-})}$。

再看两份的分量都不全是 0 的情形。先证 1 有一架不止一级的梯子。它的状态空间是有限维的，$\hat J_1^2$和$\hat J_{1z}$对易。所以两者共同的:term[本征态]{id="physics.quantum-mechanics.eigenstate"}（eigenstate），[可以取来组成一组基](lesson:physics.quantum-mechanics.generalized-uncertainty#thm-common-eigenbasis)，每个都在一架梯子上。

假如架架都只有一级，那么在每个基矢上，升、降都得 0，$J_{1z}$的读数也是 0。三个分量作用在每个基矢上，就都得零矢量，它们也就都是 0。这和假定矛盾。

2 同样也有。取这样的两架梯子，让 1 处在它最低的一级，2 处在它最高的一级。前一项作用上去得 0，后一项却不得 0，所以右边不是 0。
:::

读法：可以问两份各在$z$轴上有多少。也可以问总共有多大，总的在$z$轴上有多少。两套问法，每一套里的几个量都:term[相容]{id="physics.quantum-mechanics.compatible-observables"}（compatible）。

混着问就不行了。总共有多大，和 1 单独在$z$轴上有多少，两者不相容。没有一整组基，能让两者的读数都确定。

$\hat J_{2z}$和$\hat J^2$也不对易，差出来的正好相反。所以两者之和$\hat J_z$又和$\hat J^2$对易了。

边界情况：有一份总是 0，例如${j_1=0}$。这时$\hat{\vb J}_1$的三个分量都是 0，和谁都对易，混着问也行。总和就是另一份，没有什么可合的。

### 单态和三重态

回到两个:term[自旋]{id="physics.quantum-mechanics.spin"}$\frac12$。从最高的$\ket{\uparrow\uparrow}$往下降。${\hat S_-=\hat S_{1-}+\hat S_{2-}}$，两份各降一次，再加起来。用${\hat S_-\ket\uparrow=\hbar\ket\downarrow}$，

$$
\hat S_-\ket{\uparrow\uparrow}=\hbar\bigl(\ket{\downarrow\uparrow}+\ket{\uparrow\downarrow}\bigr) .
$$

降下来的不是$\ket{\uparrow\downarrow}$，也不是$\ket{\downarrow\uparrow}$，是两者相加。中间那两个基矢，就这样被搅到了一起。

::anchor{id="thm-singlet-triplet"}
**定理（两个自旋$\frac12$相加）**　设两个自旋$\frac12$分得清，${\hat{\vb S}=\hat{\vb S}_1+\hat{\vb S}_2}$，两边$\ket\uparrow$、$\ket\downarrow$的相位都照:term[泡利矩阵]{id="physics.quantum-mechanics.pauli-matrices"}（Pauli matrices）的定义配好。那么$\hat S^2$的:term[本征值]{id="physics.quantum-mechanics.eigenvalue"}（eigenvalue）只有$2\hbar^2$和 0。属于$2\hbar^2$的有三个，${\ket{1,1}=\ket{\uparrow\uparrow}}$，${\ket{1,0}=\frac1{\sqrt2}(\ket{\uparrow\downarrow}+\ket{\downarrow\uparrow})}$，${\ket{1,-1}=\ket{\downarrow\downarrow}}$，$S_z$的读数依次是$\hbar$、0、$-\hbar$。属于 0 的有一个，${\ket{0,0}=\frac1{\sqrt2}(\ket{\uparrow\downarrow}-\ket{\downarrow\uparrow})}$，$S_z$的读数也是 0，它和前三个一起，组成合起来的正交规范基（orthonormal basis）。

:::proof
**证明**：先看$\ket{\uparrow\uparrow}$。它的$S_z$是$\hbar$，两个自旋都升不上去，所以${\hat S_+\ket{\uparrow\uparrow}=0}$。用[升降算符的式子](lesson:physics.quantum-mechanics.angular-momentum#thm-angular-ladder-rules)${\hat S^2=\hat S_-\hat S_++\hat S_z^2+\hbar\hat S_z}$，

$$
\hat S^2\ket{\uparrow\uparrow}=(0+\hbar^2+\hbar^2)\ket{\uparrow\uparrow}=2\hbar^2\ket{\uparrow\uparrow} .
$$

${2=1\times2}$，所以它是${s=1}$那架梯子的顶。往下降，每一级$\hat S^2$的本征值不变。降一次，上面算过，长度是$\sqrt2\,\hbar$，除掉就是$\ket{1,0}$。再降一次，

$$
\hat S_-\ket{1,0}=\tfrac\hbar{\sqrt2}\bigl(\ket{\downarrow\downarrow}+\ket{\downarrow\downarrow}\bigr)=\sqrt2\,\hbar\ket{\downarrow\downarrow} .
$$

三级就齐了。空间是 4 维的，还剩一维。

剩下的状态要和这三个都正交。它不含$\ket{\uparrow\uparrow}$、$\ket{\downarrow\downarrow}$。它在另外两个基矢上的系数，又要和$(1,1)$正交，所以只能是$(1,-1)$的倍数，长度取 1 就是$\ket{0,0}$。

它的$S_z$是 0。再升一次，

$$
\hat S_+\ket{0,0}=\tfrac\hbar{\sqrt2}\bigl(\ket{\uparrow\uparrow}-\ket{\uparrow\uparrow}\bigr)=0 .
$$

代进同一个式子，${\hat S^2\ket{0,0}=0}$。这四个都是:term[本征态]{id="physics.quantum-mechanics.eigenstate"}（eigenstate），已经组成一组基，所以没有别的本征值。
:::

读法：$\ket{s,m}$里，前一个数说:term[总自旋]{id="physics.quantum-mechanics.total-spin"}多大，$\hat S^2$的本征值是$s(s+1)\hbar^2$。后一个数说$S_z$，读数是$m\hbar$。

两个$\frac12$，合起来或者是 1，或者是 0。是 1 的有三级，是 0 的只有一级。${3+1=4}$，一个不多，一个不少。

::anchor{id="def-singlet-triplet"}
两个自旋$\frac12$合起来，测总自旋的平方，必定读到$2\hbar^2$的状态，叫作:term[三重态]{id="physics.quantum-mechanics.triplet-state"}（triplet state），它们是$\ket{1,1}$、$\ket{1,0}$、$\ket{1,-1}$以及这三个的:term[叠加]{id="physics.quantum-mechanics.superposition"}。必定读到 0 的状态，不计常数相位只有${\ket{0,0}=\frac1{\sqrt2}(\ket{\uparrow\downarrow}-\ket{\downarrow\uparrow})}$，叫作:term[单态]{id="physics.quantum-mechanics.singlet-state"}（singlet state）。

读法：名字说的是有几级。通常挑$S_z$也确定的三个来代表三重态，它们之间的叠加也算，例如${\frac1{\sqrt2}(\ket{1,1}+\ket{1,0})}$。

为什么单独起名：两个自旋之间的作用，常常只看总自旋的大小。那样，三重态的三级能量相同，单态自成一级。开头的 1 比 3 也快要有着落了，见例 1。

边界情况：三重态和单态也可以叠加，得到的两样都不是。把定理里的式子反过来，就有

$$
\ket{\uparrow\downarrow}=\tfrac1{\sqrt2}\bigl(\ket{1,0}+\ket{0,0}\bigr),\qquad \ket{\downarrow\uparrow}=\tfrac1{\sqrt2}\bigl(\ket{1,0}-\ket{0,0}\bigr) .
$$

$\hat S_{1z}$和$\hat S^2$不:term[对易]{id="physics.quantum-mechanics.commutator"}，这里也看得见。拿$\hat S_{1z}$作用在单态上，第一项乘$\frac\hbar2$，第二项乘$-\frac\hbar2$。中间的减号就变成加号，得到$\frac\hbar2\ket{1,0}$。

$\hat S^2$的本征值从 0 换成了$2\hbar^2$。两者要是对易，就不会这样。这里说的是拿$\hat S_{1z}$去作用，不是去测$S_{1z}$。

单态有两个特别的地方。

第一，它的总自旋沿哪个方向都是 0。三个分量各自的平方，平均都不小于 0。它们加起来是$\hat S^2$的平均，也就是 0，所以个个是 0。

一个:term[厄米算符]{id="physics.quantum-mechanics.hermitian-operator"}（Hermitian operator），平方的平均是 0，作用上去就得零矢量。所以三个分量的读数都确定，都是 0。

角动量那一节说过，[两个分量同时确定，只有这一种情形](lesson:physics.quantum-mechanics.angular-momentum#thm-two-components)。那条定理写的是轨道角动量，证明却只用了对易关系，所以对$\hat{\vb S}$也成立。

第二，单看其中一个自旋，却什么方向也没有。$\hat S_{1z}$把单态变成$\frac\hbar2\ket{1,0}$，和单态正交，所以它的平均是 0。$\hat S_{1x}$、$\hat S_{1y}$把第一个箭头翻过来，得到的两项，一项全朝上，一项全朝下。它们和单态也正交，平均也是 0。

一个自旋$\frac12$要是有自己的状态，[总有一个方向，沿它必定朝上](lesson:physics.quantum-mechanics.spin#thm-every-spin-state-points)。这里三个平均都是 0，找不到这样的方向。

原因是单态写不成一个乘积。照[判据](lesson:physics.quantum-mechanics.composite-systems#thm-product-criterion)算，两边是 0 和$-\frac12$，不相等，所以两个自旋:term[纠缠]{id="physics.quantum-mechanics.entanglement"}（entanglement）着。合起来的状态清清楚楚，单独一个却写不出来。两边分开去测，读数有什么关系，见[纠缠与贝尔不等式](lesson:physics.quantum-mechanics.entanglement)。

把 1、2 对换，$\ket{\uparrow\downarrow}$和$\ket{\downarrow\uparrow}$互换。三重态的三个都不变，单态变一个负号。电子和正电子分得清，对换以后得正得负，都没有规定，所以两种状态都有。

两个同种粒子，把位置和自旋一起对换时，得正还是得负就有规定了。自旋这一份的正负号，那时要算进去，见[全同粒子](lesson:physics.quantum-mechanics.identical-particles)。

### 两个自旋的点积

两个:term[自旋]{id="physics.quantum-mechanics.spin"}各带一根小磁针，会互相作用。不看它们在空间里怎样摆，只看两者朝向的关系，最简单的写法是点积。

::anchor{id="thm-spin-dot-product"}
**定理**　设两个自旋$\frac12$分得清，${\hat{\vb S}=\hat{\vb S}_1+\hat{\vb S}_2}$。那么${\hat{\vb S}_1\cdot\hat{\vb S}_2=\frac12\bigl(\hat S^2-\hat S_1^2-\hat S_2^2\bigr)}$。测这个量，在:term[三重态]{id="physics.quantum-mechanics.triplet-state"}里必定读到$\frac{\hbar^2}4$，在:term[单态]{id="physics.quantum-mechanics.singlet-state"}里必定读到$-\frac{3\hbar^2}4$。

:::proof
**证明**：1、2 的分量:term[对易]{id="physics.quantum-mechanics.commutator"}（commute），所以${\hat S^2=\hat S_1^2+\hat S_2^2+2\,\hat{\vb S}_1\cdot\hat{\vb S}_2}$，移项就是第一式。$\hat S_1^2$、$\hat S_2^2$在每个状态里都是$\frac34\hbar^2$。所以三重态里是${\frac12\bigl(2-\frac32\bigr)\hbar^2=\frac{\hbar^2}4}$，单态里是${\frac12\bigl(0-\frac32\bigr)\hbar^2=-\frac{3\hbar^2}4}$。
:::

读法：点积本来要算三对:term[算符]{id="physics.quantum-mechanics.operator"}（operator），现在只要知道:term[总自旋]{id="physics.quantum-mechanics.total-spin"}是 1 还是 0。

拿它来算能量。设两个自旋之间的作用是${A\,\hat{\vb S}_1\cdot\hat{\vb S}_2}$，$A$是常数。没有它时，四个状态的能量相同。又设它比原子里别的能量小得多，位置那一部分不受影响。

那么三重态的三个状态，能量都移动$\frac{A\hbar^2}4$，单态移动$-\frac{3A\hbar^2}4$。$A$是正的，单态就低。$A$是负的，三重态就低。

四个状态的移动加起来，${3\times\frac14-\frac34=0}$。这样的作用只把四个状态分开，不把它们整个抬高或压低。

边界情况：真实的两根磁针，作用还和连线的方向有关。连线朝各个方向的机会均等时，那一份平均掉了，剩下的就是点积。不均等时，还要添别的项。

### 两份任意的角动量

不是$\frac12$的也照样合。办法不变：从两份都朝上的那个状态往下降，降出一架梯子。剩下的状态里，又有一个最高的，再往下降。

::anchor{id="thm-angular-momentum-addition"}
**定理（角动量的耦合，coupling of angular momenta）**　设系统 1、2 分得清，1 的状态空间是一架$2j_1+1$级的梯子，2 的是一架$2j_2+1$级的梯子，$2j_1$、$2j_2$都是非负整数，${\hat{\vb J}=\hat{\vb J}_1+\hat{\vb J}_2}$。那么$\hat J^2$的:term[本征值]{id="physics.quantum-mechanics.eigenvalue"}（eigenvalue）是$j(j+1)\hbar^2$，$j$取${|j_1-j_2|}$、${|j_1-j_2|+1}$、……、${j_1+j_2}$，隔 1 一个。每个$j$恰好有一架$2j+1$级的梯子。所以$\hat J^2$、$\hat J_z$共同的:term[本征态]{id="physics.quantum-mechanics.eigenstate"}（eigenstate）$\ket{j,m}$，在$j$、$m$取定以后，不计常数相位恰好有一个，它们合起来组成正交规范基。

这是定理，这里不证。难处在说清每个$j$都有，又只出现一次，要把各个$m$的状态仔细数过。群表示论有更整齐的办法，见[克莱布什-戈尔丹分解](lesson:math.representation-theory.clebsch-gordan)。${j_2=\frac12}$的情形，第 5 题来证。

读法：最大是两份相加，最小是两份相减，中间隔 1 取一个。两根箭头，一根长，一根短，同向时总和最长，反向时最短。这里只是中间不能连续地取。

个数对得上。设${j_1\ge j_2}$。$j$从两者之差数到两者之和，一共$2j_2+1$个。各架梯子的级数$2j+1$是等差的，头尾两项的平均是$2j_1+1$，所以

$$
\sum_j(2j+1)=(2j_2+1)(2j_1+1) .
$$

右边正是两两配对的个数。

角动量那一节留下的两个问题，在这里都有了答案。哪些$j$真的出现，写明了。$j$、$m$取定以后只有一个状态，也写明了。

两架梯子还互相正交。$j$不同，$\hat J^2$的本征值就不同。:term[厄米算符]{id="physics.quantum-mechanics.hermitian-operator"}（Hermitian operator）属于不同本征值的本征态，[总是正交的](lesson:physics.quantum-mechanics.observables#thm-hermitian-eigen)。

边界情况：

- ${j_1=j_2}$时，$j$从 0 起。两份一样大的角动量，才抵消得干净。两个:term[自旋]{id="physics.quantum-mechanics.spin"}$\frac12$就是这样。
- ${j_2=0}$时，$j$只有$j_1$一个，等于没有加。
- $j_1$、$j_2$一个是整数、一个是整数加一半时，$j$个个是整数加一半，绝不会是 0。两份同是整数，或者同是整数加一半，$j$就都是整数。

这样就有了两组基。一组是乘积，说明两份各在$z$轴上有多少。另一组是$\ket{j,m}$，说明总共有多大。

::anchor{id="def-clebsch-gordan"}
设系统 1、2 分得清，状态空间各是一架梯子，基矢$\ket{j_1,m_1}$、$\ket{j_2,m_2}$的相位配得使升降的系数都取正，乘积简写成$\ket{j_1m_1;j_2m_2}$。$\ket{j,m}$是$\hat J^2$、$\hat J_z$共同的本征态，长度是 1，同一个$j$的$2j+1$个，也配得使升降的系数取正。整架梯子共同的相位再这样定：$\ket{j,j}$按乘积展开，${m_1=j_1}$的那一项，系数取正数。这时${\ket{j,m}=\sum_{m_1,m_2}\braket{j_1m_1;j_2m_2}{jm}\,\ket{j_1m_1;j_2m_2}}$，各个系数$\braket{j_1m_1;j_2m_2}{jm}$叫作:term[克莱布什-戈尔丹系数]{id="physics.quantum-mechanics.clebsch-gordan-coefficient"}（Clebsch–Gordan coefficient）。

读法：一张换算表，一边是「各有多少」，一边是「总共多大」。两个自旋$\frac12$的表已经有了，不是 0 的系数是 1、$\frac1{\sqrt2}$和$-\frac1{\sqrt2}$。

为什么相位要再定一次：[升降系数取正](lesson:physics.quantum-mechanics.angular-momentum#thm-angular-ladder-coefficients)，只管同一架梯子里各级之间。整架梯子还可以共同乘一个相位。不定死，各人算出的表就会差一个负号，甚至差一个$i$。:term[单态]{id="physics.quantum-mechanics.singlet-state"}（singlet state）的减号放在哪一项，靠的就是这一条。

这样定总定得下来，而且系数个个是实数。定得下来，要的是${m_1=j_1}$的那个系数不是 0。

:::proof
**证明**：先看$\ket{j,j}$。$J_z$的读数要对得上，所以展开式里只有${m_1+m_2=j}$的项。

$j$在$|j_1-j_2|$和${j_1+j_2}$之间。所以$m_1$从${j-j_2}$起，一个接一个取到$j_1$，中间不断。每个都配得上一个$m_2$。

$\ket{j,j}$升一次得 0。所以$\hat J_{1+}$带来的和$\hat J_{2+}$带来的，要一项一项抵消。取$m_1$相差 1 的两项。$m_1$小的那一项，1 还能升，$m_1$大的那一项，2 还能升，升的系数都是正数。

于是$\ket{j,j}$里这两项的系数，各乘一个正数以后互为相反数。只要有一个是 0，就个个是 0，这不可能。所以个个都不是 0，${m_1=j_1}$的那个也在内，可以取成正数。

别的系数跟着都是实数，正负相间。再往下降，乘的都是正数，每个系数仍是实数。
:::

系数是实数，这张表就两头都能用。反过来展开，用的是同一批数：

$$
\ket{j_1m_1;j_2m_2}=\sum_{j,m}\braket{j_1m_1;j_2m_2}{jm}\,\ket{j,m} .
$$

所以系数的平方有两种读法。处在$\ket{j,m}$里，去测两份各有多少，正好读到$m_1$和$m_2$的概率就是它。处在那个乘积里，去测总共多大、总的有多少，正好读到$j$和$m$的概率也是它。

边界情况：

- ${m\ne m_1+m_2}$时，系数是 0。两边都是$\hat J_z$的本征态，本征值不同，就正交。
- 谁写在前面，要说清。把 1、2 对调，有的$j$整架变号，单态就是。查表以前，先看表里先写的是哪一份。

两份大一些时，照样一级一级往下降，只是麻烦。通常是查表，或者让计算机去算。这一节只要两个$\frac12$，和任意的$l$配$\frac12$。

### 轨道配上自旋

原子最外层的一个电子，轨道有一份$\hat{\vb L}$，:term[自旋]{id="physics.quantum-mechanics.spin"}有一份$\hat{\vb S}$。先写轨道的，再写自旋的，状态写成$\ket{l,m_l}\ket\uparrow$这样。

::anchor{id="thm-orbital-spin-product"}
**定理（$\hat{\vb L}\cdot\hat{\vb S}$的两个值）**　设一个自旋$\frac12$的粒子，径向部分和轨道的$l$取定，${\hat{\vb J}=\hat{\vb L}+\hat{\vb S}}$。（1）${l\ge1}$时，$j$恰好有两个值，${j=l+\frac12}$有$2l+2$个状态，在这些状态里测$\hat{\vb L}\cdot\hat{\vb S}$，必定读到$\frac l2\hbar^2$，${j=l-\frac12}$有$2l$个状态，必定读到$-\frac{l+1}2\hbar^2$。（2）${l=0}$时，$j$只有$\frac12$，$\hat{\vb L}\cdot\hat{\vb S}$总读到 0。

:::proof
**证明**：$j$的值和状态的个数，由耦合的定理，取${j_1=l}$、${j_2=\frac12}$。和两个自旋时一样，${\hat{\vb L}\cdot\hat{\vb S}=\frac12\bigl(\hat J^2-\hat L^2-\hat S^2\bigr)}$。所以它的值是${\frac{\hbar^2}2\bigl[j(j+1)-l(l+1)-\frac34\bigr]}$。

${j=l+\frac12}$时，${j(j+1)=l^2+2l+\frac34}$，方括号里是$l$。${j=l-\frac12}$时，${j(j+1)=l^2-\frac14}$，方括号里是${-l-1}$。${l=0}$时，$\hat{\vb L}$的分量都是 0，乘积也是 0。
:::

读法：自旋和轨道偏向同一边，$j$大一点，点积是正的。偏向相反的两边，$j$小一点，点积是负的。

两个值一正一负，大小却不相等。负的那个大一些，可是状态少两个。按个数加起来，${(2l+2)\cdot\frac l2-2l\cdot\frac{l+1}2=0}$，和两个自旋时一样。

边界情况：${l=0}$时，$l-\frac12$是负数，没有这样的$j$。所以负的那一支不能照抄，那一级根本不存在。只剩${j=\frac12}$，点积是 0。

原子里真有正比于$\hat{\vb L}\cdot\hat{\vb S}$的作用。这个点积是由$\hat J^2$和两个常数拼成的。所以它和$\hat J^2$、$\hat J_z$都:term[对易]{id="physics.quantum-mechanics.commutator"}（commute）。${l\ge1}$时，它和单独的$\hat L_z$、单独的$\hat S_z$却不对易。

这时能量确定的状态，要用$j$、$m$来编号，见[自旋-轨道耦合](lesson:physics.quantum-mechanics.spin-orbit-coupling)。用两份各自的编号，一般不行。

光谱里给这样的:term[能级]{id="physics.quantum-mechanics.energy-level"}（energy level）起名，把几个数写在一起。

::anchor{id="def-term-symbol"}
设在一个原子的某个能级里，全部电子的总轨道角动量、:term[总自旋]{id="physics.quantum-mechanics.total-spin"}、:term[总角动量]{id="physics.quantum-mechanics.total-angular-momentum"}，大小都可以当作确定的。三个:term[量子数]{id="physics.quantum-mechanics.quantum-number"}（quantum number）依次是$L$、$S$、$J$。光谱记号（term symbol）写作${}^{2S+1}L_J$，其中$L$的位置写字母，${L=0,1,2,3}$依次写$\mathrm S$、$\mathrm P$、$\mathrm D$、$\mathrm F$。

读法：左上角是自旋的重数，中间是轨道，右下角是总角动量。钠、铷这类原子，里面的电子合起来，轨道和自旋都是 0，只剩外层一个。它在${l=1}$的轨道上时，两级就是${}^2\mathrm P_{1/2}$和${}^2\mathrm P_{3/2}$，念作「二重态 P 二分之一」「二重态 P 二分之三」。

为什么这样写：${L\ge S}$时，$J$正好有$2S+1$个值，左上角就是一级会分成几级。

边界情况：${L<S}$时不是这样。${}^2\mathrm S_{1/2}$左上角是 2，却只有一级，因为${L=0}$时没有第二个$J$。字母$\mathrm S$在中间表示${L=0}$，和自旋的$S$是两回事。

前面定义总角动量、总自旋时，说的是分得清的几份。一个原子里的电子分不清，也照样加：编号怎样换，和都不变。

$L$、$S$「可以当作确定」是近似，轻的原子里很准，重的原子里就差一些。$J$不受这个影响。没有外力矩，又不计原子核的自旋时，重的原子里$J$也是确定的。

单个电子还另有一种写法，例如$2p_{3/2}$，前面的 2 是能级的编号，不是重数。

## 几何图像

![左右两列方框，高度表示 S z 的读数，左边标着 ħ、0、负 ħ，中间两行都是 0，用一条括线括在一起。左列是四个乘积：上面一个双上，中间两个上下和下上，底下一个双下。右列上面是右矢 1,1，中间是右矢 1,0 和右矢 0,0，底下是右矢 1,负 1。右矢 1,1、右矢 1,0、右矢 1,负 1 用蓝色实线框，标着三重态。右矢 0,0 用虚线框，标着单态。双上连到右矢 1,1，双下连到右矢 1,负 1，线上都标着 1。上下连到右矢 1,0，也连到右矢 0,0，线上都标着 1 除以根号 2。下上连到右矢 1,0 的线标着 1 除以根号 2，连到右矢 0,0 的线标着负的 1 除以根号 2](coupling.svg)

两个:term[自旋]{id="physics.quantum-mechanics.spin"}$\frac12$的换算表。线上的数是:term[克莱布什-戈尔丹系数]{id="physics.quantum-mechanics.clebsch-gordan-coefficient"}（Clebsch–Gordan coefficient）。

从右边一个框出发，顺着连着它的线往左看，就是把它展开成乘积。从左边出发，往右看，就是反过来展开。只有$S_z$相同的才连得起来。

![左边是一张点阵，横轴是 m l，取负 1、0、1，竖轴是 m s，取二分之一和负二分之一，一共六个点。四条斜线从左上往右下，把两个数之和相同的点连在一起，依次标着 m 等于二分之三、二分之一、负二分之一、负二分之三，线上的点数是 1、2、2、1。右边是两架梯子，高度是 m，一架标着 j 等于二分之三，有四级，另一架标着 j 等于二分之一，有两级](lattice.svg)

${l=1}$的轨道配上自旋$\frac12$。左边每个点是一个乘积，斜线上的点，${m=m_l+m_s}$相同。右边是合成以后的两架梯子。

${m=\pm\frac12}$的线上各有两个点，右边在同样的高度上也各有两级。${m=\pm\frac32}$的线上只有一个点，只够给高的那架梯子。左边 6 个，右边${4+2}$个，只是换了一组基。

## 例题

### 例 1　电子偶素的两种寿命

电子和正电子的:term[自旋]{id="physics.quantum-mechanics.spin"}之间的作用，把能量最低的一级分成了两级。微波实验测得，两级相差$8.41\times10^{-4}\,\mathrm{eV}$，:term[三重态]{id="physics.quantum-mechanics.triplet-state"}（triplet state）高。

下面几件事当已知。造出来时自旋是杂乱的，四个状态机会均等。:term[单态]{id="physics.quantum-mechanics.singlet-state"}（singlet state）湮灭时，能只放出两个:term[光子]{id="physics.quantum-mechanics.photon"}（photon）。三重态[至少要放三个](lesson:physics.quantum-field-theory.dirac-field)，多放一个要难得多。

（1）哪一种寿命是单态的？解释 1 比 3。

（2）把作用写成${A\,\hat{\vb S}_1\cdot\hat{\vb S}_2}$，$A\hbar^2$是多少？

（3）设想把每个都备成$\ket{\uparrow\downarrow}$，外面没有磁场。放着不管，过几纳秒，还剩几成？

**为什么想到这么做**：两种寿命，就是:term[总自旋]{id="physics.quantum-mechanics.total-spin"}的两种大小。（3）里，单态几纳秒就没有了，三重态几乎一个不少。看它还在不在，等于测了一次总自旋。

**推导**：（1）放两个光子容易，所以单态活得短，是$0.125\,\mathrm{ns}$的那一种。三重态活$142\,\mathrm{ns}$。四个状态机会均等，单态占一个，三重态占三个，个数就是 1 比 3。

（2）三重态的点积是$\frac{\hbar^2}4$，单态的是$-\frac{3\hbar^2}4$，两者相差正好$\hbar^2$。所以能量差就是$A\hbar^2$，

$$
A\hbar^2=8.41\times10^{-4}\,\mathrm{eV},\qquad \frac{A\hbar^2}h\approx203\,\mathrm{GHz} .
$$

再往上的一个:term[能级]{id="physics.quantum-mechanics.energy-level"}（energy level）要高出约$5\,\mathrm{eV}$。高出的这一份是:term[电离能]{id="physics.quantum-mechanics.ionization-energy"}（ionization energy）$6.80\,\mathrm{eV}$的四分之三，见[原子光谱与玻尔模型](lesson:physics.quantum-mechanics.bohr-model)第 6 题。单态和三重态只差$8.41\times10^{-4}\,\mathrm{eV}$，还不到$5\,\mathrm{eV}$的万分之二。所以把两个自旋之间的作用当作很小的一项来算，站得住。

三重态高，所以$A$是正的。它不全来自两根磁针，还有一份和[湮灭](lesson:physics.quantum-field-theory.pair-annihilation#thm-bound-annihilation)有关，这里不讲。两级只有一个差，总能归到一个$A$里。

（3）${\ket{\uparrow\downarrow}=\frac1{\sqrt2}(\ket{1,0}+\ket{0,0})}$，两项的概率各是$\frac12$。没有磁场时，单态和三重态的能量各自确定。放着不管，一份不会变成另一份，这里当已知。所以约一半很快放出两个光子不见了，剩下的一半是三重态。

一个朝上、一个朝下，并不就是单态。单态要的是两项正好相减。所以开头的问题，答案不在各自的上下，在两项怎样:term[叠加]{id="physics.quantum-mechanics.superposition"}（superposition）。

### 例 2　用激光挑出来的电子

铷原子最外层只有一个电子。它在${l=1}$的轨道上时，${j=\frac32}$和${j=\frac12}$两级的能量稍有不同。从:term[基态]{id="physics.quantum-mechanics.ground-state"}（ground state）把它激发上去，前者要$780\,\mathrm{nm}$的激光，后者要$795\,\mathrm{nm}$的。所以波长一选，$j$就定了。

设用$795\,\mathrm{nm}$的激光，把电子送进${j=\frac12}$、${m=\frac12}$的状态。测它的:term[自旋]{id="physics.quantum-mechanics.spin"}，朝上的概率是多少？

**为什么想到这么做**：总的$z$分量是$\frac\hbar2$，正好是一个朝上的自旋的份量，很容易以为自旋就朝上。可是凑出$\frac12$有两种办法。轨道出 0，自旋出$\frac12$，这是一种。轨道出 1，自旋出$-\frac12$，也是$\frac12$。

各占多少，要看:term[克莱布什-戈尔丹系数]{id="physics.quantum-mechanics.clebsch-gordan-coefficient"}（Clebsch–Gordan coefficient）。

**推导**：轨道的状态写成$\ket{l,m_l}$，合起来的写成$\ket{j,m}$。先从最高的一级降下来。两份都朝上，${\ket{\tfrac32,\tfrac32}=\ket{1,1}\ket\uparrow}$。

左边降一次的系数是${\hbar\sqrt{\frac{15}4-\frac34}=\sqrt3\,\hbar}$。右边${\hat L_-\ket{1,1}=\sqrt2\,\hbar\ket{1,0}}$，${\hat S_-\ket\uparrow=\hbar\ket\downarrow}$。两边一比，

$$
\ket{\tfrac32,\tfrac12}=\sqrt{\tfrac23}\,\ket{1,0}\ket\uparrow+\sqrt{\tfrac13}\,\ket{1,1}\ket\downarrow .
$$

${m=\frac12}$的状态只有两维。${j=\frac12}$的那一个和它正交，所以系数对调，再添一个负号。照约定，${m_l=1}$的那一项取正：

$$
\ket{\tfrac12,\tfrac12}=\sqrt{\tfrac23}\,\ket{1,1}\ket\downarrow-\sqrt{\tfrac13}\,\ket{1,0}\ket\uparrow .
$$

[单测自旋](lesson:physics.quantum-mechanics.composite-systems#thm-partial-measurement)，朝上的一项系数平方是$\frac13$。

核对一下，$\ket{\frac12,\frac12}$再升一次该是 0。第一项升出${\sqrt{\frac23}\,\hbar\ket{1,1}\ket\uparrow}$，第二项升出${-\sqrt{\frac13}\cdot\sqrt2\,\hbar\ket{1,1}\ket\uparrow}$，正好抵消。

所以自旋朝上的只占三分之一，朝下的倒占三分之二。总的$\frac\hbar2$，多半是轨道的$\hbar$减去自旋的半份得来的。换成$780\,\mathrm{nm}$，送进$\ket{\frac32,\frac12}$，朝上的才是三分之二。

## 常见误区

- 「两个:term[自旋]{id="physics.quantum-mechanics.spin"}一个朝上、一个朝下，正好抵消，:term[总自旋]{id="physics.quantum-mechanics.total-spin"}就是 0。」

  $\ket{1,0}$也是一上一下，$S_z$也必定读到 0，总自旋的平方却必定读到$2\hbar^2$。它和:term[单态]{id="physics.quantum-mechanics.singlet-state"}（singlet state）只差中间的一个符号，沿$z$轴怎样测都分不开。

  换一根轴就分开了。沿$x$轴测总自旋，单态必定读到 0。对$\ket{1,0}$，两个箭头翻一个，${\hat S_x\ket{1,0}=\frac\hbar{\sqrt2}(\ket{\uparrow\uparrow}+\ket{\downarrow\downarrow})}$。它的长度是$\hbar$，所以$S_x^2$的平均是$\hbar^2$。

  $S_x$的读数，大小至多是$\hbar$。平方的平均要到$\hbar^2$，就每次都得读到两头，从来没有 0。
- 「:term[三重态]{id="physics.quantum-mechanics.triplet-state"}里两个自旋平行，所以总的大小是两份大小之和。」

  每份的大小是$\frac{\sqrt3}2\hbar$，加起来是$\sqrt3\,\hbar$，约$1.73\hbar$。总自旋的大小却只有$\sqrt2\,\hbar$，约$1.41\hbar$。

  加得起来的是:term[量子数]{id="physics.quantum-mechanics.quantum-number"}（quantum number）的最大值，${\frac12+\frac12=1}$，不是大小。两份真要平行，点积该是$\frac34\hbar^2$，实际只有$\frac14\hbar^2$。连$\ket{\uparrow\uparrow}$也是这样，因为各自的$x$、$y$分量都没有定，对不到一起去。
