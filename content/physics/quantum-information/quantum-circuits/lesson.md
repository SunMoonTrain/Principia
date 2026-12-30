---
id: physics.quantum-information.quantum-circuits
title: |
  量子门与线路
goal: |
  会读写量子线路，用几个基本的门造出纠缠，并算清送一个量子比特和送两个比特怎样互相换。
prerequisites: [physics.quantum-information.state-discrimination, physics.quantum-mechanics.spin-precession]
minutes: 123
summary: |
  分好一对纠缠的，送一个量子比特能换送两个比特，反过来也行。
status: reviewed
---

## 这一节要回答的问题

有一台机器，放进 0，出来的一半是 0，一半是 1，像抛硬币。把两台一模一样的接起来，再放进 0，出来的次次都是 0。

两次随机接在一起，怎么会变成确定？

## 讲解

### 抛两次，反而不抛了

这样的机器真的有。拿一片理想的半透镜，让光子（photon）一个一个地射上去。一半的光子透过去，一半弹开。把透过去记作 0，弹开记作 1，单看一片，和抛硬币没有两样。

再放一片，让两条路在它上面会合。两条路一样长，摆法也合适时，光子次次从同一个出口出来。

先照抛硬币来算。放进 0 或 1，出来都是各$\frac12$。接两台，走到 0 有两条路：经过 0，经过 1。每条路的机会是$\frac14$，加起来是$\frac12$。

所以照抛硬币，接多少台都是一半一半，和看到的对不上。

改用:term[量子比特]{id="physics.quantum-information.qubit"}（qubit）来写。设机器把$\ket0$变成$\ket+$。放进$\ket1$，出来的是$\ket-$。放进叠加（superposition），出来的就是同样的叠加。

只接一台，放进 0，出来的是$\ket+$，去测，0、1 各一半。

再接一台：

$$
\ket+=\tfrac1{\sqrt2}\bigl(\ket0+\ket1\bigr)\ \to\ \tfrac1{\sqrt2}\bigl(\ket++\ket-\bigr)=\ket0 .
$$

走到 0 仍有两条路，系数都是$\frac12$，加起来是 1。走到 1 也有两条路，系数是$\frac12$和$-\frac12$，加起来是 0。概率都不是负数，加在一起不会抵消。系数有正有负，就会。

中间要是看一眼呢？在两台之间沿$z$轴测一次，状态就落到$\ket0$或者$\ket1$上。第二台再把它变成$\ket+$或者$\ket-$，出来又是一半一半。看了一眼，它才真的成了抛硬币。

### 一步操作写成一个矩阵

看一眼，出来是 0 的机会就从次次变成一半。要是不看，只在两台中间塞一样东西，能不能把这个机会调成别的数，比如八成五？

先弄清许可塞些什么。

::anchor{id="def-quantum-gate"}
对$n$个:term[量子比特]{id="physics.quantum-information.qubit"}做一步操作，其间没有测量，也不和外面别的东西互相作用。取定一组正交规范基（orthonormal basis），这一步写成$2^n$阶的酉矩阵（unitary matrix）$U$，放进$\ket\psi$，出来$U\ket\psi$。这样的一步操作叫作:term[量子门]{id="physics.quantum-information.quantum-gate"}（quantum gate）。

读法：门就是一次「不看」的变化。放进叠加，出来的是同样的叠加，长短、夹角都不变。

为什么要求酉：两条要求都来自薛定谔方程（Schrödinger equation）。它是线性的，[内积又不随时间变](lesson:physics.quantum-mechanics.time-evolution#thm-inner-product-preserved)。这样的矩阵正是[酉矩阵](lesson:math.linear-algebra.hermitian-unitary#def-unitary)。

它的各列，就是各个基矢变成的样子，两两正交，长度是 1。酉矩阵的逆也是酉矩阵，所以每个门都倒得回去。

边界情况有三条：

- 测量不是门，测过就倒不回去了。
- $U$和$e^{i\alpha}U$只差一个常数相位，单独用时分不出来。
- 这几个量子比特早就和别的东西纠缠着，也照样做得。这时只变它们这一边，写成$U\otimes1$。

真的机器做不到分毫不差，这一节里的门都当作理想的。

最简单的几个只动一个量子比特。先是三个老朋友，泡利矩阵（Pauli matrices）${\hat\sigma_x,\hat\sigma_y,\hat\sigma_z}$。当门用时不戴帽子，依次写成${X,Y,Z}$。

$X$把两个基矢对调，就是翻一个面。$Z$不动$\ket0$，给$\ket1$变号。

::anchor{id="def-hadamard-gate"}
把$\ket0$变成$\ket+$、把$\ket1$变成$\ket-$的门，叫作阿达马门（Hadamard gate），记作$H$。

它就是开头的那台机器，刚才算的是${HH=1}$。右边的 1 是单位矩阵。写成矩阵，

$$
X=\begin{pmatrix}0&1\\1&0\end{pmatrix},\quad
Z=\begin{pmatrix}1&0\\0&-1\end{pmatrix},\quad
H=\frac1{\sqrt2}\begin{pmatrix}1&1\\1&-1\end{pmatrix} .
$$

为什么给它单起一个名字：它把「问$z$轴」和「问$x$轴」对调，后面几乎每条线路都用它。边界情况：它不是抛硬币的机器。放进$\ket+$，出来的是确定的$\ket0$。哈密顿算符（Hamiltonian operator）仍写$\hat H$，戴帽子。

::anchor{id="def-phase-gates"}
不动$\ket0$、给$\ket1$乘上$i$的门记作$S$。不动$\ket0$、给$\ket1$乘上$e^{i\pi/4}$的门记作$T$。

读法：它们改的是两项之间的步调，单独用时，沿$z$轴测看不出来。${TT=S}$，${SS=Z}$。为什么要$T$这样小的步子，讲解的末尾会说。边界情况：整个状态就是$\ket1$时，多出来的只是常数相位，等于什么也没做。

那么把$T$塞在两台机器中间，会有用吗？先到球上看看，门究竟做了什么。

### 一个门是球上的一次转动

::anchor{id="thm-gates-are-rotations"}
**定理（门和转动）**　设$U$是一个:term[量子比特]{id="physics.quantum-information.qubit"}上的门。那么总有一根轴$\uv n$和一个角$\alpha$，使$U$等于${\cos\frac\alpha2-i\sin\frac\alpha2\,\uv n\cdot\hat{\boldsymbol\sigma}}$乘上一个模是 1 的常数。它把布洛赫球（Bloch ball）绕$\uv n$照右手转过$\alpha$。

:::proof
**证明**：取$U$的一个长度是 1 的特征向量（eigenvector）$\ket v$，特征值（eigenvalue）是$e^{ia}$，[它的模是 1](lesson:math.linear-algebra.hermitian-unitary#def-unitary)。再取$\ket w$和它正交，长度是 1。

$U$保持内积，这两个变过以后仍正交。$\ket v$还在原来的方向上。状态空间只有两维，所以$U\ket w$只能是$\ket w$的倍数，记作$e^{ib}\ket w$。

正交的两个状态，在球上正对面。$\uv n$就取$\ket v$的方向，$\ket w$在它的反方向。记${\alpha=b-a}$，把常数$e^{i(a+b)/2}$提出来。剩下的，给$\ket v$乘上$e^{-i\alpha/2}$，给另一个乘上$e^{i\alpha/2}$。

这正是[磁场里绕$\uv n$转过$\alpha$](lesson:physics.quantum-mechanics.spin-precession#thm-two-pi-sign)的那个算符。
:::

读法：给电子的自旋加一段磁场，方向、强弱、长短挑合适，这样的门个个做得出来。至多差一个常数相位。

| 门 | 轴 | 转多少 |
| --- | --- | --- |
| $X$、$Y$、$Z$ | $x$、$y$、$z$ | 半圈 |
| $S$ | $z$ | $90^\circ$ |
| $T$ | $z$ | $45^\circ$ |
| $H$ | $x$、$z$正中间的那根 | 半圈 |

最后一行，看${H=\frac1{\sqrt2}(X+Z)}$就知道。半圈再半圈是一整圈，布洛赫球回到原样。开头的怪事，在球上就这么平常。

要让它不回到原样，就在两次半圈中间再转一下。塞一个$T$，就是在中间绕$z$轴转$45^\circ$。

![两个圆。左边是布洛赫球过 x 轴、z 轴的截面，最上端是右矢 0，最右端是右矢加，最下端是右矢 1，最左端是右矢减。一条蓝色斜线从左下到右上穿过圆心，标着 H 的轴，和两根轴都夹 45 度。两条带双箭头的虚线垂直于它，一条连着右矢 0 和右矢加，一条连着右矢 1 和右矢减。右边是从最上端往下看的赤道，x 轴向右，y 轴向上。右矢加在最右端，转 45 度是 T，转 90 度是 S，转 180 度是 Z](rotations.svg)

边界情况：常数相位在单独一个量子比特上看不见。这个门要是由另一个量子比特管着，做或者不做，它就看得见了。这和[中子转一圈变号](lesson:physics.quantum-mechanics.spin-precession#thm-two-pi-sign)是一样的道理。

### 画成一条线路

转过以后，出来是 0 的机会成了多少？三个门接在一起，先画出来，免得弄乱谁先谁后。

::anchor{id="def-quantum-circuit"}
每个:term[量子比特]{id="physics.quantum-information.qubit"}画一根横线，时间从左往右走。照先后次序，把:term[量子门]{id="physics.quantum-information.quantum-gate"}和测量画在它们管的线上，这样的图和它说的操作，叫作:term[量子线路]{id="physics.quantum-information.quantum-circuit"}（quantum circuit）。

读法：像读乐谱，每根线是一件乐器。这一节和后面各节照三条约定来画：

- 最上面一根线，是合起来写时先写的那个。有帮手（ancilla）时，系统在上，帮手在下。
- 画着指针的方块是测量，不另说明，就是沿$z$轴测，读到$\ket0$记 0，读到$\ket1$记 1。
- 双线传的是读数，普通的 0 或 1。一条双线接到一个门上，意思是读到 1 才做这个门。

为什么这样约定：先写的在上，状态和图才对得上。边界情况：线不是导线，量子比特也不必真的在走。一个离子一直关在原处，它的线照样往右画。

现在来读塞了$T$的那一条。

![一根横线，左端写着右矢 0。从左往右依次穿过三个方块，标着 H、T、H，最后是一个画着指针的测量方块，后面接双线。方块之间有四条竖的虚线，依次标着 1、2、3、4。下面有一支向右的箭头，写着时间](hth.svg)

写成式子是$HTH\ket0$。图从左往右读，矩阵从右往左乘，最靠近右矢（ket）的那个最先做。这里两边正好一样，看不出差别，换成$TH\ket0$就要当心：先做的是$H$。

照图上的四处，把状态写全：

$$
\begin{aligned}
1.\;&\ket0\\
2.\;&\tfrac1{\sqrt2}\bigl(\ket0+\ket1\bigr)\\
3.\;&\tfrac1{\sqrt2}\bigl(\ket0+e^{i\pi/4}\ket1\bigr)\\
4.\;&\tfrac12\bigl(1+e^{i\pi/4}\bigr)\ket0+\tfrac12\bigl(1-e^{i\pi/4}\bigr)\ket1
\end{aligned}
$$

读到 0 的概率是${\frac14\bigl|1+e^{i\pi/4}\bigr|^2=\cos^222.5^\circ\approx0.854}$，正是八成五。$T$自己不改 0、1 的机会，塞在中间，最后的机会却变了。

在球上看，头一个$H$把最上端的点搬到$x$轴上。$T$让它在赤道上走$45^\circ$。后一个$H$再转半圈，它停在离最上端$45^\circ$的地方。

次序不能换。先做两个$H$、再做$T$，读到的次次是 0。

### 两根线：受控非门

只有单根线上的门，各根线各走各的，永远造不出纠缠（entanglement）。得有一个门，把两根线连起来。

::anchor{id="def-controlled-not"}
两个:term[量子比特]{id="physics.quantum-information.qubit"}，一个叫控制，一个叫目标。控制是$\ket1$就把目标翻面，是$\ket0$就不动，放进叠加时按线性推广。这个门叫作:term[受控非门]{id="physics.quantum-information.controlled-not"}（controlled-NOT gate，CNOT）。控制在上、目标在下时，它把$\ket x\ket y$变成$\ket x\ket{y\oplus x}$，$x$、$y$是 0 或 1，$\oplus$是相加看奇偶。

图上，控制画一个实心圆点，目标画一个圆圈加十字，中间连一条竖线。这一节里，控制都在上面。四个基矢照 00、01、10、11 的次序排，

$$
\mathrm{CNOT}=\begin{pmatrix}1&0&0&0\\0&1&0&0\\0&0&0&1\\0&0&1&0\end{pmatrix} .
$$

它只是把后两个基矢对调，所以是酉矩阵。再做一次就复原。

为什么要它：下面那根线最后是 0 还是 1，要看上面。有了它，一根线上的事就传得到另一根。

边界情况：控制处在叠加里时，不能说「做了」或者「没做」。下面就看这种情形。

下面那根线备在$\ket0$里，它就是一台抄写机：

$$
\ket0\ket0\to\ket0\ket0,\qquad\ket1\ket0\to\ket1\ket1 .
$$

上面是 0 抄出 0，是 1 抄出 1，分毫不差。那么放进${a\ket0+b\ket1}$，出来两份${a\ket0+b\ket1}$吗？不是。照线性，

$$
\bigl(a\ket0+b\ket1\bigr)\ket0\to a\ket0\ket0+b\ket1\ket1 .
$$

$a$、$b$都不是 0 时，由[直积态的判据](lesson:physics.quantum-mechanics.composite-systems#thm-product-criterion)，它写不成乘积。想抄一份，抄出来的是一对纠缠着的。[不可克隆的定理](lesson:physics.quantum-mechanics.composite-systems#thm-no-cloning)（no-cloning theorem）说抄不成，这里看见了抄不成的时候得到什么。

### 四种贝尔态

现在接第二条线路：上面一根线先过$H$，再做:term[受控非门]{id="physics.quantum-information.controlled-not"}。

![两幅线路图。左幅两根线，左端标着右矢 a 和右矢 b。上面一根先过标着 H 的方块，再是一个受控非门，实心圆点在上面的线上，圆圈加十字在下面的线上，右端括起来写着贝尔态。右幅左端括起来写着贝尔态，先是同样的受控非门，再是上面的线过 H，最后两根线各有一个测量方块，双线上标着 a 和 b](bell.svg)

式子是${\mathrm{CNOT}\,(H\otimes1)\ket a\ket b}$，先做的$H$写在右边。拿两根线都是 0 来走一遍：

$$
\ket{00}\ \to\ \tfrac1{\sqrt2}\bigl(\ket{00}+\ket{10}\bigr)\ \to\ \tfrac1{\sqrt2}\bigl(\ket{00}+\ket{11}\bigr) .
$$

第一步以后还是各管各的。第二步把第二项的下面那根线翻了过来，两根线就纠缠了。放进别的 0、1，照样算。

::anchor{id="def-bell-states"}
两个:term[量子比特]{id="physics.quantum-information.qubit"}的四个状态${\ket{\Phi^\pm}=\frac1{\sqrt2}(\ket{00}\pm\ket{11})}$，${\ket{\Psi^\pm}=\frac1{\sqrt2}(\ket{01}\pm\ket{10})}$，叫作:term[贝尔态]{id="physics.quantum-information.bell-state"}（Bell states）。

| 放进$\ket a\ket b$ | 出来 |
| --- | --- |
| $\ket{00}$ | $\ket{\Phi^+}$ |
| $\ket{01}$ | $\ket{\Psi^+}$ |
| $\ket{10}$ | $\ket{\Phi^-}$ |
| $\ket{11}$ | $\ket{\Psi^-}$ |

读法：$\Phi$是两边一样，$\Psi$是两边不一样，角上是两项之间的符号。放进去的$b$定一样不一样，$a$定符号。

为什么单给它们起名：它们两两正交，见[两个系统合起来](lesson:physics.quantum-mechanics.composite-systems)第 6 题。所以它们组成两个量子比特的正交规范基。每一个里，单看一根线，密度算符（density operator）都是$\frac12$，什么也看不出。$\ket{\Psi^-}$就是单态（singlet state）。

边界情况：单看一半是$\frac12$的纯态（pure state），不止这四种。拿$\ket{\Phi^+}$，在一根线上做一个$S$，得到${\frac1{\sqrt2}(\ket{00}+i\ket{11})}$，也是这样，只是没有单起名字。

::anchor{id="thm-bell-measurement"}
**定理（分辨四种贝尔态）**　设两个量子比特处在四种贝尔态之一，门和测量都是理想的。先做受控非门，控制在上，再在上面那根线上做$H$，最后两根线各测一次。原来是${\ket{\Phi^+},\ket{\Psi^+},\ket{\Phi^-},\ket{\Psi^-}}$，读到的次次依次是 00、01、10、11，上面的写在前。

道理只有一句话。$H$、受控非门各做两次都复原，照原路倒着做，就回到了$\ket a\ket b$。于是「一样不一样」「什么符号」这两件合起来才有的事，变成了两根线上各自的 0 和 1。

### 送一个，到了两个

[猜中的上限](lesson:physics.quantum-information.state-discrimination#thm-dimension-bound)说，$N$条机会均等的消息，只寄一个:term[量子比特]{id="physics.quantum-information.qubit"}，收的人猜中的机会不超过$\frac2N$。所以一个量子比特只抵一个比特。

那条定理有一个条件：收的人手里，没有和它纠缠着的东西。现在就把这个条件放开。

设甲、乙早先见过面，造了一对$\ket{\Phi^+}$，一人带走一个。那时甲还不知道要说什么。今天他有两位要告诉乙，记作$a$、$b$。

先不管传话，只问一件事。甲只碰自己手里的那一个，能把两个合起来的状态变成几种次次分得清的？

单看他那一个，只有两维，好像至多两种。可是照:term[贝尔态]{id="physics.quantum-information.bell-state"}的写法看，$X$把自己这边翻一个面，「一样」就成了「不一样」。$Z$给$\ket1$变号，两项之间的符号就改了。

这两样各有做和不做，合起来有四种，$\ket{\Phi^+}$正好变成四种贝尔态。四种分得清的，就是两位。

::anchor{id="thm-superdense-coding"}
**定理（一个换两个）**　设甲、乙事先分好一对$\ket{\Phi^+}$，甲的那个写在前面，各个门、测量和路上都是理想的。甲有两位$a$、$b$。他先看$b$，是 1 就对自己的量子比特做$X$，再看$a$，是 1 就做$Z$，然后把它寄给乙。乙对手里的两个做分辨贝尔态的测量，读到的正好是$a$、$b$。

:::proof
**证明**：甲做的合起来是$Z^aX^b$，先$X$后$Z$。四种情形各写一行：

$$
\begin{aligned}
00:\quad&\tfrac1{\sqrt2}(\ket{00}+\ket{11})=\ket{\Phi^+}\\
01:\quad&\tfrac1{\sqrt2}(\ket{10}+\ket{01})=\ket{\Psi^+}\\
10:\quad&\tfrac1{\sqrt2}(\ket{00}-\ket{11})=\ket{\Phi^-}\\
11:\quad&\tfrac1{\sqrt2}(-\ket{10}+\ket{01})=\ket{\Psi^-}
\end{aligned}
$$

和造贝尔态的那张表一行一行对得上。所以乙倒着做，读到的就是$a$、$b$。
:::

::anchor{id="def-superdense-coding"}
像这样，事先分好一对纠缠的量子比特，再寄一个量子比特，送到两个比特，叫作:term[超密编码]{id="physics.quantum-information.superdense-coding"}（superdense coding）。

这是第三条线路，图在「几何图像」的上半幅。整条写成一个式子，照样从右往左读：

$$
(H\otimes1)\,\mathrm{CNOT}\,(Z^aX^b\otimes1)\ket{\Phi^+}=\ket a\ket b .
$$

读法：甲动的是一个，变的是两个合起来的状态。「一样不一样」和「什么符号」，都只要碰一边就改得掉。

为什么不违背猜中的上限：乙最后测的是两个量子比特，合起来四维。照四维去算，${\frac44=1}$，正好许可。

边界情况：早先送到乙手里的那一个，一点消息也没有带，甲那时自己都不知道要说什么。可是它非到不可。连它一起算，仍是两个量子比特换两个比特。便宜在于，那一个可以提前几天、趁线路空着的时候送。

半路上有人把甲寄出的那个截下来呢？四种贝尔态，单看一半都是$\frac12$。他不管怎样测，四种消息下读数的机会都一样，什么也看不出。

这个主意是本内特（Charles Bennett）和威斯纳（Stephen Wiesner）1992 年登出的。

### 只打电话，把一个状态送过去

倒过来呢？甲手里有一个:term[量子比特]{id="physics.quantum-information.qubit"}，处在他自己也不知道的$\ket\psi$里。没有路可以寄，只能打电话。

光打电话不行。他去测，至多得一位，状态也毁了。

1992 年，伍特斯（William Wootters）在蒙特利尔作报告，讲他和佩雷斯（Asher Peres）的一个怪问题。就是[前面那一节](lesson:physics.quantum-information.state-discrimination)的第 6 题：两份同样的状态，分开量还是合起来量。本内特在台下问：两个人要是分过一对纠缠的粒子，会有什么不同？伍特斯说，不知道。

据在场的布拉萨尔（Gilles Brassard）回忆，不到一天就有了答案。第二年登出的论文有六位作者。

答案用到的零件，和:term[超密编码]{id="physics.quantum-information.superdense-coding"}一模一样，只是两段的次序倒了过来。那里先做$X$、$Z$，后做分辨:term[贝尔态]{id="physics.quantum-information.bell-state"}的测量。

这里由甲先做这个测量，测的是$\ket\psi$和他手里那一半纠缠的。读出的两位打电话告诉乙，乙再照着做$X$、$Z$。

::anchor{id="thm-teleportation"}
**定理（只打电话就送到）**　设甲、乙事先分好一对$\ket{\Phi^+}$，甲手里另有一个量子比特处在$\ket\psi$里，门和测量都是理想的。甲对手里的两个做分辨贝尔态的测量，$\ket\psi$那个在上，把读数$m_1$、$m_2$打电话告诉乙。乙先看$m_2$，是 1 就做$X$，再看$m_1$，是 1 就做$Z$。那么乙的那个量子比特就处在$\ket\psi$里，四种读数的机会各$\frac14$，和$\ket\psi$无关。

用光子的偏振，这件事在[两个系统合起来](lesson:physics.quantum-mechanics.composite-systems)的第 6 题里推过。这里照线路走一遍。设${\ket\psi=c_0\ket0+c_1\ket1}$，三根线从上到下是$\ket\psi$、甲的一半、乙的一半。先不写前面公共的$\frac1{\sqrt2}$，开始时是

$$
c_0\ket{000}+c_0\ket{011}+c_1\ket{100}+c_1\ket{111} .
$$

第一步，上面一根管中间一根，做:term[受控非门]{id="physics.quantum-information.controlled-not"}。后两项的中间一位翻过来：

$$
c_0\ket{000}+c_0\ket{011}+c_1\ket{110}+c_1\ket{101} .
$$

第二步，对最上面一根做$H$，每一项变成两项。再照前两位收拾，补上前面的系数，就是

$$
\begin{aligned}
\tfrac12\bigl[&\ket{00}(c_0\ket0+c_1\ket1)+\ket{01}(c_0\ket1+c_1\ket0)\\
&+\ket{10}(c_0\ket0-c_1\ket1)+\ket{11}(c_0\ket1-c_1\ket0)\bigr] .
\end{aligned}
$$

前两位在甲手里，后面跟着的是乙的状态。四个括号，依次是${\ket\psi,\ X\ket\psi,\ Z\ket\psi,\ XZ\ket\psi}$。甲读到$m_1$、$m_2$，乙那里就是$X^{m_2}Z^{m_1}\ket\psi$。乙倒着去掉它们，先去$X$，再去$Z$。

读法：$\ket\psi$没有走过中间的路。它原样出现在乙那里，至多多了一个$X$、一个$Z$，要做的只是把它们去掉。

::anchor{id="def-teleportation"}
像这样，用掉一对事先分好的纠缠的量子比特，再传两个比特的读数，把一个量子比特的状态送到另一处，叫作:term[量子隐形传态]{id="physics.quantum-information.quantum-teleportation"}（quantum teleportation）。

边界情况有三条：

- 甲那里的$\ket\psi$没有了。他手里的两个测过以后，只剩两位读数，里面没有$\ket\psi$的影子。所以是搬，不是抄。
- 要传的那个原来和别的东西纠缠着，也照样传。各步都是线性的，$\ket\psi$换成${\ket0\ket{r_0}+\ket1\ket{r_1}}$这样的叠加，每一项各自传过去，合起来原样不变。
- 电话打来以前，乙单看手里的一个，它仍是$\frac12$，和甲什么也没有做时一样。这是[不能传信息的定理](lesson:physics.quantum-mechanics.composite-systems#thm-no-signalling)（no-signalling theorem）。

2017 年登出的一次实验，把光子的状态从西藏阿里传上了「墨子号」。卫星离地面站 500 到 1400 千米，过了 32 次顶，每次收 350 秒，一共只等到 911 个。传到的状态和原来的像八成，是$0.80\pm0.01$。

「像几成」的意思是，拿传到的去问「是不是原来那个状态」，答「是」的机会。那一次的仪器只认得$\ket{\Phi^\pm}$两种，别的都丢掉。该做的$Z$也没有真的在卫星上做，是事后在数据里改的。

八成算不算好？要看没有纠缠的人能到几成，见第 6 题。

### 为什么恰好是两个

两件事摆在一起看：

| | 用掉 | 换到 |
| --- | --- | --- |
| :term[超密编码]{id="physics.quantum-information.superdense-coding"} | 一对纠缠的，寄一个:term[量子比特]{id="physics.quantum-information.qubit"} | 送到两个比特 |
| :term[隐形传态]{id="physics.quantum-information.quantum-teleportation"} | 一对纠缠的，送两个比特 | 送到一个量子比特 |

会不会有更省的办法？多分几对纠缠的，一个量子比特带三个比特，行不行？传态只打一个比特的电话，行不行？都不行，而且两件事正好互相证明。

::anchor{id="thm-two-bits-optimal"}
**定理（两边都到顶了）**　设甲、乙事先分的纠缠的东西要多少有多少，状态空间是有限维的，和今天的消息无关。（1）$N$条消息机会均等，今天甲只寄一个量子比特，乙猜中的机会不超过$\frac4N$。（2）假如有一种办法，今天甲只打一个电话，内容是$K$种之一，就把任何一个量子比特的状态分毫不差地送到，它和别的东西纠缠着也行，那么${K\ge4}$。

:::proof
**证明**：两条用同一个窍门：不打电话，让乙瞎猜电话的内容。

（1）设猜中的机会是$p$。把「寄一个量子比特」换成传态，另用一对$\ket{\Phi^+}$。甲照样测，读数却不告诉乙，乙在四种里随便猜一种。

乙猜对的机会总是$\frac14$。猜对了，他手里的东西就和真的寄到了一样，后面猜中消息的机会还是$p$。所以什么也没有寄，乙猜中消息的机会至少是$\frac p4$。

可是什么也没有寄。甲不管怎样动自己这边，乙手里的[约化密度算符](lesson:physics.quantum-mechanics.density-matrix#thm-reduced-state)（reduced density operator）都不变。这就是[不能传信息的定理](lesson:physics.quantum-mechanics.composite-systems#thm-no-signalling)。

于是在乙那里，各种读数的机会和消息无关，他猜中的机会只有$\frac1N$。所以${\frac p4\le\frac1N}$。

（2）用这种办法去传超密编码里要寄的那一个。电话打通时，乙次次读得出四条消息里的哪一条。现在不打电话，乙在$K$种里随便猜，猜对的机会是$\frac1K$。

所以什么也没有寄，他猜中四条里的一条，机会至少是$\frac1K$。这个机会又只有$\frac14$，于是${K\ge4}$。
:::

读法：要是能更省，瞎猜一下就能凭空传消息了。挡着这两件事的，是同一条「不能传信息」。

（1）里取${N=4}$，上限是 1，超密编码做到了。取${N=8}$，上限是一半，稳稳地带三个比特就办不到。

边界情况：（2）说的是分毫不差。准许传得走样，电话可以短一点，走样多少，第 4 题去算。

### 先量，还是先不量

:term[隐形传态]{id="physics.quantum-information.quantum-teleportation"}里，甲先测，乙再看着读数动手。能不能把测量都留到最后，省得一边算一边看？

::anchor{id="thm-deferred-measurement"}
**定理（测量可以推迟）**　设要测的:term[量子比特]{id="physics.quantum-information.qubit"}测过以后只用它的读数，不再对它做别的。下面两种做法，读数的机会，和每种读数下别的线的状态，都一样。（1）先沿$z$轴测它，读到 1，就对别的线做门$U$。（2）先做受控的$U$，它是$\ket1$才对别的线做$U$，最后再测它。

:::proof
**证明**：合起来的状态写成${\ket0\ket{\phi_0}+\ket1\ket{\phi_1}}$，前面是要测的那个，后面是别的线，没有归一化（normalization）。

照（1）做，读到 0 的概率是${\lVert\phi_0\rVert^2}$，别的线处在$\ket{\phi_0}$里。读到 1 的概率是${\lVert\phi_1\rVert^2}$，别的线变成$U\ket{\phi_1}$。

照（2）做，先变成${\ket0\ket{\phi_0}+\ket1\,U\ket{\phi_1}}$，再测。$U$不改变长度，所以两种读数的概率、跟在后面的状态，都和（1）一样。
:::

读法：「是 1 就动手」，看读数，还是看一个还没有测的量子比特，最后分不出来。

边界情况：条件「不再对它做别的」不能丢。开头在两台机器中间看了一眼，测过以后又做了一个$H$，和留到最后再测就不同。

最后问一句：一台机器上，要装多少种门才够用？角度有无穷多，门也有无穷多。1999 年有人证明，$H$、$T$和:term[受控非门]{id="physics.quantum-information.controlled-not"}三种就够。不管几个量子比特上的什么门，都接得出一条线路，和它至多差一个常数相位，要多近有多近。

这里不推。凑近一个转动的道理，见[矩阵李群](lesson:math.representation-theory.matrix-lie-groups)第 8 题。多个量子比特的门怎样拆成单根线的和受控非门，要一长串矩阵的拆分，对后面没有用处。

为什么非要$T$这样的小步子？三根轴穿出球面，一共六个点。$S$转$90^\circ$，$H$转半圈，都只是把这六个点互相搬来搬去。

所以从$\ket0$出发，只用$H$、$S$，永远停在这六个点上。沿$z$轴测，出来是 0 的机会只能是 0、一半或者 1。$T$只转$45^\circ$，才走得出去，八成五就是它调出来的。再添上受控非门，也顶替不了$T$，这一句只叙述。

## 几何图像

![上下两幅线路图。上幅是超密编码，两根线从左端的一对贝尔态出发，上面一根标着甲，下面一根标着乙。上面一根先过 X，由上方的双线 b 管着，再过 Z，由双线 a 管着，然后越过一条竖的虚线，写着寄过去。虚线右边是受控非门，上面一根过 H，两个测量，读出 a 和 b。下幅是隐形传态，三根线，最上面是右矢 psi，中间和下面两根从一对贝尔态出发，中间一根归甲，最下面一根归乙。上面两根先过受控非门，最上面一根过 H，两个测量，读数 m1、m2 沿双线往右再往下，越过一条横的虚线，写着打电话。最下面一根先过由 m2 管着的 X，再过由 m1 管着的 Z，出来右矢 psi](dense-teleport.svg)

实线是:term[量子比特]{id="physics.quantum-information.qubit"}，双线是普通的 0 和 1，虚线隔开甲和乙。

上幅先做$X$、$Z$，后做分辨:term[贝尔态]{id="physics.quantum-information.bell-state"}的测量。下幅先测，后做$X$、$Z$。越过虚线的，上幅是一根实线，下幅是两条双线。

## 例题

### 例 1　半路有人看了一眼

甲、乙用:term[超密编码]{id="physics.quantum-information.superdense-coding"}传两位，这次要说的是${a=1}$，${b=0}$。半路上有人截住甲寄出的那个:term[量子比特]{id="physics.quantum-information.qubit"}，沿$z$轴测了一次，再放它走。

（1）没有人截时，把乙做的每一步写全。

（2）偷看的人读到什么？他由此知道了什么？

（3）乙最后读到什么？甲、乙查得出有人动过手脚吗？

**为什么想到这么做**：单看一半什么也看不出，这一点讲解说过。可是测量会改变状态，改变的是两个合起来的那一份。所以要把偷看也当作一步，写进线路里，再往下走。

**推导**：（1）甲做$Z$，两个合起来是${\ket{\Phi^-}=\frac1{\sqrt2}(\ket{00}-\ket{11})}$。乙先做:term[受控非门]{id="physics.quantum-information.controlled-not"}，再对上面一根做$H$：

$$
\begin{aligned}
\tfrac1{\sqrt2}\bigl(\ket{00}-\ket{11}\bigr)
&\to\tfrac1{\sqrt2}\bigl(\ket{00}-\ket{10}\bigr)=\ket-\ket0\\
&\to\ket1\ket0 .
\end{aligned}
$$

读到 1、0，正是甲的话。

（2）他读到 0、1 的机会各一半。甲要是说别的话，也是各一半。他什么也没有得到。

（3）偷看的人要是读到 0，两个就落在$\ket{00}$上，减号没有了。乙接着做，受控非门不动它，$H$把它变成$\ket+\ket0$。下面一根读到 0，上面一根 0、1 各一半。

偷看的人要是读到 1，两个落在$\ket{11}$上，先变成$\ket{10}$，再变成$\ket-\ket0$。读数的机会和刚才一样。

所以$b$总是对的，$a$成了抛硬币，有一半的次数读错。甲、乙事后挑一些消息核对，$a$错得这么多，就知道路上有人看过。

他沿$z$轴看，看过以后两个仍旧一样，所以「一样不一样」留了下来。毁掉的是两项之间的符号。

要是改沿$x$轴看，正好倒过来，$a$次次对，$b$成了抛硬币。不管沿哪根轴，他一点消息也没有拿到，照样留下了痕迹。

### 例 2　一个难做的门，先备好再用

有些机器上，$H$、$S$和:term[受控非门]{id="physics.quantum-information.controlled-not"}都做得很准，$T$却很容易做坏。做坏在数据上，就全毁了。于是另备一个:term[量子比特]{id="physics.quantum-information.qubit"}，先做成

$$
\ket t=\tfrac1{\sqrt2}\bigl(\ket0+e^{i\pi/4}\ket1\bigr) .
$$

做坏了就扔掉重来。做好了，再请数据${\ket\psi=c_0\ket0+c_1\ket1}$和它见面：数据在上，$\ket t$在下，做一次受控非门，再测下面那根线。

（1）两种读数的机会各是多少？这时数据处在什么状态？

（2）读到 1 时，还要对数据补做什么，才等于做了一次$T$？

**为什么想到这么做**：$T$要添的是相位$e^{i\pi/4}$，它已经存在$\ket t$里了。受控非门让两根线纠缠起来，再测掉一根，相位就有机会留在另一根上。

**推导**：（1）先展开，再把$\ket1$那两项的下面一根翻过来：

$$
\tfrac1{\sqrt2}\bigl(c_0\ket{00}+c_0e^{i\pi/4}\ket{01}+c_1\ket{11}+c_1e^{i\pi/4}\ket{10}\bigr) .
$$

照下面那根线收拾。跟着 0 的是${\frac1{\sqrt2}(c_0\ket0+c_1e^{i\pi/4}\ket1)}$，跟着 1 的是${\frac1{\sqrt2}(c_0e^{i\pi/4}\ket0+c_1\ket1)}$。长度的平方都是$\frac12$，所以两种读数各一半。

读到 0，数据处在${c_0\ket0+e^{i\pi/4}c_1\ket1}$里，就是$T\ket\psi$。

（2）读到 1，数据处在${c_0e^{i\pi/4}\ket0+c_1\ket1}$里，相位添错了地方。做一次$S$，给$\ket1$乘上${i=e^{i\pi/4}e^{i\pi/4}}$：

$$
c_0e^{i\pi/4}\ket0+c_1e^{i\pi/4}e^{i\pi/4}\ket1=e^{i\pi/4}\,T\ket\psi .
$$

常数相位不要紧，所以这也是$T\ket\psi$。

读数各一半，和$c_0$、$c_1$无关，所以测掉那一根，没有泄露数据的一点消息。难做的一步，换成了事先备好的一件材料，坏了只坏材料。

这种办法叫作状态注入（state injection），[表面码与门槛](lesson:physics.quantum-information.surface-code)那一节还要用它。几种主要的设计里，机器都有一大块专门造这种材料。

## 常见误区

- 「:term[受控非门]{id="physics.quantum-information.controlled-not"}只动下面那根线，上面的只是看一看，自己不变。」

  上面是$\ket0$或者$\ket1$时，确实不变。放进$\ket+\ket0$，出来的是$\ket{\Phi^+}$。上面那根原来沿$x$轴测，次次朝正。现在单看它，密度算符成了$\frac12$，沿哪根轴测都是一半一半。
- 「:term[隐形传态]{id="physics.quantum-information.quantum-teleportation"}一眨眼就到，比光还快。」

  甲一测，乙手里的状态确实跟着换了写法。可是乙不知道是四种里的哪一种，单看手里的一个，什么变化也没有。等那两个比特的电话到了，$\ket\psi$才算到手，电话快不过光。
- 「纠缠是一根管子，分好了以后，想送什么就从里面送什么。」

  只有纠缠、什么也不寄，一个比特也送不过去。它好比一叠预付的票，自己不带消息，寄东西的时候才顶用，而且每用一次就少一张。
