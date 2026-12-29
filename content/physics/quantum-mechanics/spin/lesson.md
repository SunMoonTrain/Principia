---
id: physics.quantum-mechanics.spin
title: |
  自旋与泡利矩阵
goal: |
  会用泡利矩阵描述自旋$\frac{1}{2}$，并计算施特恩-格拉赫实验中各个结果的概率。
prerequisites: [physics.quantum-mechanics.angular-momentum, physics.electromagnetism.magnetic-force-on-currents]
minutes: 114
summary: |
  自旋$\frac12$处在朝$\uv n$的状态，沿夹角$\alpha$的方向测，朝上的概率是$\cos^2\frac\alpha2$。
status: reviewed
---

## 这一节要回答的问题

1922 年，施特恩（Otto Stern）和格拉赫（Walther Gerlach）让一束银原子从两块磁极之间穿过，落在一块玻璃片上。每个银原子像一根小磁针，从炉子里飞出来时，朝哪边的都有。玻璃片上该是连成一片的银。

他们看到的是分开的两条，中间空着。磁针的方向明明可以连续地变，为什么只剩下两种？照轨道角动量来数，条数是$2l+1$，总是奇数。两条又从哪里来？

## 讲解

### 用不均匀的磁场量磁矩

电磁学里，磁矩（magnetic dipole moment）写作$\vb m$。这一节的$m$要留给角动量，磁矩改写成$\boldsymbol\mu$。它在磁场（magnetic field）$\vb B$里的势能是[${U=-\boldsymbol\mu\cdot\vb B}$](lesson:physics.electromagnetism.magnetic-force-on-currents#thm-magnetic-energy)。

那条式子是对匀强磁场说的，那时磁矩[只受力矩，合力是 0](lesson:physics.electromagnetism.magnetic-force-on-currents#thm-torque)。磁场不均匀时，原子极小，它占的那一点地方里，磁场仍可以当作匀强的。所以势能的式子照用，$\vb B$取原子所在处的值。

势能随位置变，就有了力。1922 年的磁铁，一块磁极磨成刀口，对面一块开了槽，刀口附近磁场强得多。

取原子束沿$x$轴飞，磁场大致沿$z$轴。磁极左右对称，沿$x$又处处一样，两端的一小段不计。束在正中的对称面里走，那里磁场只有$z$分量。

势能对$z$求导，再取负号，

$$
F_z=\mu_z\pdv{B_z}z .
$$

磁场的梯度（gradient）取定，这个力只看磁矩的$z$分量$\mu_z$。路程和速率一样时，原子偏开多远，也和$\mu_z$成正比。落在哪里，就报出了$\mu_z$是多少。

::anchor{id="def-stern-gerlach"}
让一束不带电的粒子穿过不均匀的磁场，磁场的强弱沿某个方向变，由粒子偏开多少，读出磁矩沿这个方向的分量。这样的实验叫作:term[施特恩-格拉赫实验]{id="physics.quantum-mechanics.stern-gerlach-experiment"}（Stern–Gerlach experiment）。

读法：磁铁是一台仪器，把磁矩的分量换成了位置。

为什么要不均匀的磁场：匀强的只让磁矩转，不推它走，分不开。为什么要不带电的：电子、离子在磁场里还受洛伦兹力（Lorentz force），它有多碍事，第 8 题来算。

边界情况有三个：

- 横着的$y$方向也有力。可是磁场很强时，磁矩绕着磁场飞快地转，$\mu_y$来回变号，沿途几乎抵消。这里当已知，怎样转见[磁场中的自旋](lesson:physics.quantum-mechanics.spin-precession)。
- 原子有快有慢，$\mu_z$相同，落点也会散开一点。所以每条都有宽度，两条隔得比宽度大才看得清。
- 磁铁只把不同的$\mu_z$送到不同的地方。落在玻璃片上，或者有东西记下它走了哪边，才算读了数。例 2 要用到这一点。

照经典的想法，$\mu_z$从最小到最大都有，玻璃片上就该是一片。实验却说，银原子的$\mu_z$只读得到两个值。

### 两条，就是角动量只有两级

磁矩和角动量（angular momentum）有关系。电子绕核转圈时，[磁矩是角动量的${-\frac e{2m_{\mathrm e}}}$倍](lesson:physics.electromagnetism.magnetic-force-on-currents)，见那一节的例 2。假定银原子的磁矩也正比于它的某一份角动量$\hat{\vb J}$。这样，$\mu_z$有几个读数，$J_z$就有几个读数。

束里的银原子都处在能量最低的:term[能级]{id="physics.quantum-mechanics.energy-level"}（energy level）。设那里$J^2$只有一个读数$j(j+1)\hbar^2$。照[角动量本征值的定理](lesson:physics.quantum-mechanics.angular-momentum#thm-angular-spectrum)，$J_z$最低读到$-j\hbar$，最高读到$j\hbar$。中间隔$\hbar$一个，一共$2j+1$个。

原子从炉子里出来时朝哪边的都有，每个读数都该出现。所以

$$
2j+1=2,\qquad j=\frac12 .
$$

轨道运动凑不出它。那里$J_z$的读数[只能是整数乘$\hbar$](lesson:physics.quantum-mechanics.angular-momentum#thm-orbital-basis)，条数是 1、3、5，总是奇数。

可是只用三个对易关系（commutation relations）去推时，半整数的$j$是许可的，只是轨道运动没有用上。现在看到，自然界在这里用上了它。银原子里有一份角动量，不是由轨道运动来的。

银原子有 47 个电子。其中 46 个合起来，角动量和磁矩都是 0。剩下的一个，轨道角动量也是 0，这两件事这里当已知，来历见[多电子原子与元素周期表](lesson:physics.quantum-mechanics.atoms)。

银的原子核也有磁矩，还不到电子的千分之一，可以不计。所以这一份$\frac12$，是那一个电子自己带着的。

### 粒子自己带着的角动量

::anchor{id="def-spin"}
假设：质量不为 0 的粒子，除了轨道角动量，还可以带着一份自己的角动量，叫作:term[自旋]{id="physics.quantum-mechanics.spin"}（spin）。它的三个分量$\hat S_x$、$\hat S_y$、$\hat S_z$合写成$\hat{\vb S}$，是一组:term[角动量算符]{id="physics.quantum-mechanics.angular-momentum-operator"}（angular momentum operator），和粒子的位置、动量都:term[对易]{id="physics.quantum-mechanics.commutator"}（commute）。测$S^2$总是读到$s(s+1)\hbar^2$，$s$由粒子的种类定，叫作自旋量子数（spin quantum number），电子、质子、中子的都是$\frac12$。只看自旋时，状态空间就是一架$2s+1$级的梯子，有$2s+1$维。

读法：每个电子生来就带着同样大小的一份角动量，去不掉，也加不多。能变的只是它在各个方向上的分量。

这一条是假设，不是从${\hat{\vb L}=\hat{\vb r}\times\hat{\vb p}}$推出来的。自旋没有用位置和动量去拼。所以轨道运动里排除半整数的理由，管不到它。

为什么这样假设：两条银线要一份${j=\frac12}$的角动量，轨道给不出，只好让粒子自己带着。它守的还是那三个对易关系，写出来是${\comm{\hat S_x}{\hat S_y}=i\hbar\hat S_z}$和轮换得到的两式。状态空间是有限维的，这三式对每个状态成立，就合[一般的定义](lesson:physics.quantum-mechanics.angular-momentum#def-general-angular-momentum)。那一节里只靠厄米和对易关系推出的结论，在这里都能用。

边界情况：

- 也有${s=0}$的，梯子只剩一级。氦-4 原子整个地看，在能量最低的状态就是这样。
- 质子、中子和原子核，里面还有东西。说它们的自旋，指的是内部处在能量最低的状态时，整个的角动量。
- :term[光子]{id="physics.quantum-mechanics.photon"}（photon）也有自旋。可是它的质量是 0，只有两种偏振，不照$2s+1$来数，这一节不管它。

「自旋」这个名字，是照小球自转的样子起的。它是不是真的有什么在转，第 7 题来算。

::anchor{id="def-spin-up-down"}
对自旋${s=\frac12}$的粒子，$\hat S_z$的:term[本征值]{id="physics.quantum-mechanics.eigenvalue"}（eigenvalue）只有$\frac\hbar2$和$-\frac\hbar2$。属于它们的:term[归一化]{id="physics.quantum-mechanics.normalization"}（normalization）的:term[本征态]{id="physics.quantum-mechanics.eigenstate"}（eigenstate），依次记作$\ket\uparrow$、$\ket\downarrow$，叫作自旋朝上（spin up）、自旋朝下（spin down）。只看自旋，每个归一化的状态都写成${c_1\ket\uparrow+c_2\ket\downarrow}$，${|c_1|^2+|c_2|^2=1}$。

读法：它是一个[两能级系统](lesson:physics.quantum-mechanics.hilbert-space#def-two-level-system)（two-level system），状态就是两个复数。测$S_z$，读到朝上的概率是$|c_1|^2$，朝下的是$|c_2|^2$。

为什么挑$z$轴：习惯而已，哪根轴都行。「朝上」说的只是沿这根轴的读数。

边界情况：$S^2$的读数总是${\frac12\bigl(\frac12+1\bigr)\hbar^2=\frac34\hbar^2}$，处在哪个状态都一样。$c_1$、$c_2$相差的相位也不是摆设，下面会看到，它管着自旋在水平面里朝哪边。

### 泡利矩阵

$\hat S_x$、$\hat S_y$作用在朝上、朝下的状态上，得到什么？用[升降的系数](lesson:physics.quantum-mechanics.angular-momentum#thm-angular-ladder-coefficients)就能算。照那里的约定，把两个状态的相位配好，使系数取正。${j=\frac12}$，从${m=-\frac12}$升一级，系数是

$$
\hbar\sqrt{\tfrac12\cdot\tfrac32-\bigl(-\tfrac12\bigr)\cdot\tfrac12}=\hbar .
$$

降一级也是$\hbar$。所以${\hat S_+\ket\downarrow=\hbar\ket\uparrow}$，${\hat S_-\ket\uparrow=\hbar\ket\downarrow}$。再升、再降就到头了，${\hat S_+\ket\uparrow=0}$，${\hat S_-\ket\downarrow=0}$。

由${\hat S_x=\frac12(\hat S_++\hat S_-)}$和${\hat S_y=\frac1{2i}(\hat S_+-\hat S_-)}$，

$$
\begin{aligned}
\hat S_x\ket\uparrow&=\tfrac\hbar2\ket\downarrow, & \hat S_x\ket\downarrow&=\tfrac\hbar2\ket\uparrow,\\
\hat S_y\ket\uparrow&=\tfrac{i\hbar}2\ket\downarrow, & \hat S_y\ket\downarrow&=-\tfrac{i\hbar}2\ket\uparrow .
\end{aligned}
$$

把$\ket\uparrow$排在第一，写成矩阵。每一列是一个基矢变成的样子。$\frac\hbar2$处处都有，提到外面去。

::anchor{id="def-pauli-matrices"}
对:term[自旋]{id="physics.quantum-mechanics.spin"}$\frac12$，写${\hat{\vb S}=\frac\hbar2\hat{\boldsymbol\sigma}}$。取自旋朝上、朝下的$\ket\uparrow$、$\ket\downarrow$作基，$\ket\uparrow$排第一，相位配成${(\hat S_x+i\hat S_y)\ket\downarrow=\hbar\ket\uparrow}$。这时$\hat{\boldsymbol\sigma}$的三个分量，矩阵是${\hat\sigma_x=\begin{pmatrix}0&1\\1&0\end{pmatrix}}$，${\hat\sigma_y=\begin{pmatrix}0&-i\\i&0\end{pmatrix}}$，${\hat\sigma_z=\begin{pmatrix}1&0\\0&-1\end{pmatrix}}$，叫作:term[泡利矩阵]{id="physics.quantum-mechanics.pauli-matrices"}（Pauli matrices）。

读法：测$\hat\sigma_z$，就是问朝上还是朝下，读数是 1 或$-1$。另两个问的是沿$x$、沿$y$。

为什么这样定义：去掉了单位和$\frac12$，只剩 0、$\pm1$和$\pm i$，乘起来最省事。1927 年，泡利（Wolfgang Pauli）用这三个矩阵，把自旋写进了:term[薛定谔方程]{id="physics.quantum-mechanics.schrodinger-equation"}（Schrödinger equation）。

$\hat\sigma_x$戴着帽子，是:term[算符]{id="physics.quantum-mechanics.operator"}（operator）。不戴帽的$\sigma_x$，在别的节里是位置的标准差（standard deviation），两者没有关系。

边界情况：「系数取正」是约定，这三个矩阵的样子靠它。把$\ket\downarrow$换成$i\ket\downarrow$，仍是朝下的状态，$\hat S_x$的矩阵却变了样。能测的读数和概率不会变，只要从头到尾用同一组基。

::anchor{id="thm-pauli-algebra"}
**定理（泡利矩阵的乘法）**　（1）${\hat\sigma_x^2=\hat\sigma_y^2=\hat\sigma_z^2=1}$。（2）${\hat\sigma_x\hat\sigma_y=i\hat\sigma_z}$，${\hat\sigma_y\hat\sigma_z=i\hat\sigma_x}$，${\hat\sigma_z\hat\sigma_x=i\hat\sigma_y}$。前后对换，右边就变号，所以不同的两个满足${\hat\sigma_x\hat\sigma_y=-\hat\sigma_y\hat\sigma_x}$这样的式子，叫作反对易（anticommute）。（3）设$\vb a$、$\vb b$是两个矢量，分量都是数，那么${(\vb a\cdot\hat{\boldsymbol\sigma})(\vb b\cdot\hat{\boldsymbol\sigma})=\vb a\cdot\vb b+i(\vb a\times\vb b)\cdot\hat{\boldsymbol\sigma}}$，右边第一项是乘上这个数。

:::proof
**证明**：（1）（2）直接乘。例如

$$
\hat\sigma_x\hat\sigma_y=\begin{pmatrix}0&1\\1&0\end{pmatrix}\begin{pmatrix}0&-i\\i&0\end{pmatrix}=\begin{pmatrix}i&0\\0&-i\end{pmatrix}=i\hat\sigma_z .
$$

换个次序，得到${\begin{pmatrix}-i&0\\0&i\end{pmatrix}=-i\hat\sigma_z}$。另两对同样算。

（3）左边展开有九项。同一个分量相乘的三项，由（1）得${a_xb_x+a_yb_y+a_zb_z}$，就是$\vb a\cdot\vb b$。剩下六项两两配对，例如含$x$、$y$的一对，

$$
a_xb_y\,\hat\sigma_x\hat\sigma_y+a_yb_x\,\hat\sigma_y\hat\sigma_x=i\,(a_xb_y-a_yb_x)\,\hat\sigma_z .
$$

括号里正是${\vb a\times\vb b}$的$z$分量。另两对给出$x$、$y$分量。
:::

读法：两个相乘，相同的得 1，不同的得第三个乘上$i$或$-i$，不会得到更复杂的东西。（3）把点积（dot product）和叉积（cross product）收进了一个式子。

相减${\hat\sigma_x\hat\sigma_y-\hat\sigma_y\hat\sigma_x=2i\hat\sigma_z}$，乘上$\frac{\hbar^2}4$，就回到${\comm{\hat S_x}{\hat S_y}=i\hbar\hat S_z}$。

这几个算符其实见过。[一般的不确定关系](lesson:physics.quantum-mechanics.generalized-uncertainty)的例 2 里，:term[光子]{id="physics.quantum-mechanics.photon"}的横竖、斜向、:term[圆偏振]{id="physics.optics.circular-polarization"}（circular polarization），算符是$\hat A$、$\hat B$、$\hat C$。把横的当作朝上，竖的当作朝下，它们依次就是$\hat\sigma_z$、$\hat\sigma_x$、$\hat\sigma_y$。

边界情况：

- 平方是 1、不同的两个反对易，只对自旋$\frac12$成立。${s=1}$时，$\hat S_z$有一个读数是 0，$\hat S_z^2$就不会是单位矩阵乘一个数。
- （3）里$\vb a$、$\vb b$的分量是复数时也成立，点积、叉积照写，都不取共轭。分量要是算符，次序就得小心。

### 自旋朝着一个方向

把磁铁绕着原子束转过一个角，量的就换成了沿另一个方向的分量。原则上哪个方向都可以量。取单位矢量$\uv n$，这个分量是${\uv n\cdot\hat{\vb S}=\frac\hbar2\,\uv n\cdot\hat{\boldsymbol\sigma}}$。

方向用两个角来说。$\theta$是和$z$轴的夹角。$\varphi$是在水平面里从$x$轴转过去的角。于是

$$
\uv n\cdot\hat{\boldsymbol\sigma}=\begin{pmatrix}\cos\theta&\sin\theta\,e^{-i\varphi}\\\sin\theta\,e^{i\varphi}&-\cos\theta\end{pmatrix} .
$$

::anchor{id="thm-spin-direction"}
**定理（朝$\uv n$的:term[自旋]{id="physics.quantum-mechanics.spin"}）**　设自旋$\frac12$，$\ket\uparrow$、$\ket\downarrow$的相位照:term[泡利矩阵]{id="physics.quantum-mechanics.pauli-matrices"}的定义配好，${\uv n=(\sin\theta\cos\varphi,\sin\theta\sin\varphi,\cos\theta)}$，${0\le\theta\le\pi}$，${0\le\varphi<2\pi}$，那么：（1）测$\uv n\cdot\hat{\vb S}$，读数只有$\frac\hbar2$和$-\frac\hbar2$。（2）必定读到$\frac\hbar2$的状态，不计常数相位只有一个，取作${\ket{\uv n+}=\cos\frac\theta2\ket\uparrow+e^{i\varphi}\sin\frac\theta2\ket\downarrow}$，说成自旋朝$\uv n$，必定读到$-\frac\hbar2$的，是朝相反方向的$\ket{-\uv n+}$，和它正交。（3）在$\ket{\uv n+}$里，$\hat\sigma_x$、$\hat\sigma_y$、$\hat\sigma_z$的平均正好是$\uv n$的三个分量，记作${\expval{\hat{\boldsymbol\sigma}}=\uv n}$。沿和$\uv n$夹$\alpha$角的方向测，读到$\frac\hbar2$的概率是$\cos^2\frac\alpha2$，读到$-\frac\hbar2$的是$\sin^2\frac\alpha2$。

:::proof
**证明**：（1）在泡利矩阵乘法的（3）里，取$\vb a$、$\vb b$都是$\uv n$。${\uv n\times\uv n=0}$，所以${(\uv n\cdot\hat{\boldsymbol\sigma})^2=1}$。:term[本征值]{id="physics.quantum-mechanics.eigenvalue"}的平方是 1，只能是$\pm1$。

（2）用矩阵验。${\uv n\cdot\hat{\boldsymbol\sigma}}$作用在$\ket{\uv n+}$上，两个分量是

$$
\begin{aligned}
\cos\theta\cos\tfrac\theta2+\sin\theta\sin\tfrac\theta2&=\cos\tfrac\theta2,\\
e^{i\varphi}\bigl(\sin\theta\cos\tfrac\theta2-\cos\theta\sin\tfrac\theta2\bigr)&=e^{i\varphi}\sin\tfrac\theta2 .
\end{aligned}
$$

没有变，所以本征值是 1。再把$\uv n$换成$-\uv n$。这时$\theta$变成${\pi-\theta}$，$\varphi$转过半圈。写出来，不计常数相位，

$$
\ket{-\uv n+}=\sin\tfrac\theta2\ket\uparrow-e^{i\varphi}\cos\tfrac\theta2\ket\downarrow .
$$

以后都用这个写法。照样算，$-\uv n\cdot\hat{\boldsymbol\sigma}$作用在它上面，也不变。两边变号，$\ket{-\uv n+}$就是${\uv n\cdot\hat{\boldsymbol\sigma}}$的本征值为$-1$的状态。

两个本征值不同，这两个状态就正交，它们已经占满了二维空间。所以每个本征值只有一个:term[本征态]{id="physics.quantum-mechanics.eigenstate"}，常数相位不计。而[读数必定是某个值](lesson:physics.quantum-mechanics.measurement#thm-certain-reading)，就是处在它的本征态里。

（3）${c_1=\cos\frac\theta2}$，${c_2=e^{i\varphi}\sin\frac\theta2}$。照矩阵算平均，

$$
\begin{aligned}
\expval{\hat\sigma_z}&=|c_1|^2-|c_2|^2=\cos\theta,\\
\expval{\hat\sigma_x}&=2\Re(c_1^*c_2)=\sin\theta\cos\varphi,\\
\expval{\hat\sigma_y}&=2\Im(c_1^*c_2)=\sin\theta\sin\varphi .
\end{aligned}
$$

再取另一个方向$\uv n'$，和$\uv n$夹$\alpha$角。${\uv n'\cdot\hat{\boldsymbol\sigma}}$的平均是${\uv n'\cdot\uv n=\cos\alpha}$。它的读数只有 1 和$-1$，所以平均等于两个概率之差。两个概率又加起来是 1，

$$
P=\frac{1+\cos\alpha}2=\cos^2\frac\alpha2 .
$$

这是读到 1 的概率，也就是$\uv n'\cdot\hat{\vb S}$读到$\frac\hbar2$的概率。另一个是${1-\cos^2\frac\alpha2=\sin^2\frac\alpha2}$。
:::

读法：每个方向都有一个状态，沿这个方向测，必定朝上。偏开$\alpha$去测，就有时朝上、有时朝下。偏得越多，朝上的越少。

拿几个角看一看。${\alpha=0}$，必定朝上。${\alpha=90^\circ}$，两种各一半。概率里的角是折半的，所以要到${\alpha=180^\circ}$，才必定朝下。

概率的式子没有另外假设。[测量的规则](lesson:physics.quantum-mechanics.measurement#def-measurement-rule)还是原来那一条，折半是矩阵算出来的。

边界情况有三个：

- 普通的箭头，方向相反就差一个负号。这里不是。$-\ket\uparrow$和$\ket\uparrow$是同一个状态，$\ket\downarrow$却和它们正交。
- ${\theta=0}$时，$\sin\frac\theta2$是 0。${\theta=\pi}$时，$\cos\frac\theta2$是 0。这两处$\varphi$取多少，状态都一样，至多差一个常数相位。
- 式子里是半角。硬把${\theta+360^\circ}$代进去，方向没有变，式子却多出一个负号。它们仍是同一个状态，所以定理里把$\theta$的范围写死了。真的把一个自旋转一整圈，这个负号会不会有看得见的后果，见[磁场中的自旋](lesson:physics.quantum-mechanics.spin-precession)。

### 每个状态都有朝向

上面从方向得到了状态。反过来，随手写两个复数$c_1$、$c_2$，这个状态朝哪边？

::anchor{id="thm-every-spin-state-points"}
**定理**　设一个:term[自旋]{id="physics.quantum-mechanics.spin"}$\frac12$的粒子，只看自旋，处在:term[归一化]{id="physics.quantum-mechanics.normalization"}的状态$\ket\chi$里。那么恰好有一个方向$\uv n$，使$\ket\chi$和$\ket{\uv n+}$至多差一个常数相位。这个方向由${\uv n=\mel\chi{\hat{\boldsymbol\sigma}}\chi}$算出。

:::proof
**证明**：设${\ket\chi=c_1\ket\uparrow+c_2\ket\downarrow}$。两个系数的模，平方和是 1。所以可以写成${|c_1|=\cos\frac\theta2}$，${|c_2|=\sin\frac\theta2}$，${0\le\theta\le\pi}$。

乘一个常数相位，把$c_1$化成不小于 0 的实数。这时$c_2$剩下的相位记作$\varphi$，得到的就是$\ket{\uv n+}$。

只有一个：由朝$\uv n$的自旋那条定理的（3），这时${\mel\chi{\hat{\boldsymbol\sigma}}\chi=\uv n}$。左边不受常数相位影响，由$\ket\chi$就定死了，所以$\uv n$也定死了。
:::

读法：不管怎样:term[叠加]{id="physics.quantum-mechanics.superposition"}（superposition），得到的都是朝着某一边的自旋，不会得到「不上不下」的东西。

为什么正好够用：两个复数是四个实数。归一化去掉一个，常数相位又去掉一个，剩下两个。空间里的一个方向，也正好要两个角。

[一般的不确定关系](lesson:physics.quantum-mechanics.generalized-uncertainty)第 8 题证过，在每个状态里，那三个量的平均，平方加起来都是 1。现在看得出它的意思：它们是单位矢量的三个分量。

边界情况：

- 这是自旋$\frac12$独有的。$s$更大时，状态要更多的数才说得清，多数状态没有这样的方向，见第 6 题。
- 说的是一个粒子处在一个状态里。许多个自旋朝向不一样，混成一束，就没有哪个方向，沿它测必定个个朝上。炉子里刚出来的原子就是这样，见[密度矩阵与混合态](lesson:physics.quantum-mechanics.density-matrix)。
- 自旋要是和别的东西:term[纠缠]{id="physics.quantum-mechanics.entanglement"}（entanglement）着，单独说它处在哪个状态就不行了，这条定理也管不到。

### 半份角动量，一个玻尔磁子

磁矩的天然单位，由轨道运动来。

::anchor{id="def-bohr-magneton"}
设$e$是元电荷，$m_{\mathrm e}$是电子的质量。${\mu_{\mathrm B}=\frac{e\hbar}{2m_{\mathrm e}}\approx9.274\times10^{-24}\,\mathrm{J/T}}$叫作:term[玻尔磁子]{id="physics.quantum-mechanics.bohr-magneton"}（Bohr magneton）。

读法：电子有一个$\hbar$的轨道角动量，就带来一个玻尔磁子的磁矩。电磁学里，轨道磁矩是${-\frac e{2m_{\mathrm e}}\vb L}$。换成:term[算符]{id="physics.quantum-mechanics.operator"}，写成$-\frac{\mu_{\mathrm B}}\hbar\hat{\vb L}$。

$L_z$读到$m\hbar$时，磁矩沿同一根轴的分量是$-m\mu_{\mathrm B}$。电子带负电，所以两者反向。

为什么用它作单位：原子里的角动量都是几个$\hbar$，磁矩也就是几个$\mu_{\mathrm B}$。

边界情况：它是一个单位，不是电子磁矩的准确值。电子自己带的那一份磁矩，要另外去量。

::anchor{id="def-g-factor"}
假设：电子因为:term[自旋]{id="physics.quantum-mechanics.spin"}带有磁矩，算符是${\hat{\boldsymbol\mu}=-g_{\mathrm e}\frac{\mu_{\mathrm B}}\hbar\hat{\vb S}}$，$\mu_{\mathrm B}$是玻尔磁子。没有单位的数$g_{\mathrm e}$叫作电子的:term[g 因子]{id="physics.quantum-mechanics.g-factor"}（g-factor），实验测得${g_{\mathrm e}\approx2.0023}$。一般地，磁矩以一个磁子为单位，角动量以$\hbar$为单位，两者之比的大小就是 g 因子。电子用的是玻尔磁子，原子核用的是核磁子（nuclear magneton）$\frac{e\hbar}{2m_{\mathrm p}}$，$m_{\mathrm p}$是质子的质量。

读法：同样大小的角动量，自旋带来的磁矩约是轨道的两倍。轨道运动的 g 因子是 1。

于是电子自旋的$\mu_z$，读数是${\mp\frac12g_{\mathrm e}\mu_{\mathrm B}\approx\mp1.001\,\mu_{\mathrm B}}$。角动量只有半份，比值却加倍，乘起来差不多正好一个玻尔磁子。负号照旧：自旋朝上，磁矩朝下。所以磁场指着$z$轴的正方向时，自旋朝上的银原子偏向磁场弱的一边。

2 从哪里来？狄拉克（Paul Dirac）的相对论方程，也就是:term[狄拉克方程]{id="physics.quantum-field-theory.dirac-equation"}（Dirac equation），[自然给出 2](lesson:physics.quantum-field-theory.dirac-equation#thm-dirac-moment)。[零头](lesson:physics.quantum-field-theory.anomalous-moment) 0.0023，由:term[量子电动力学]{id="physics.quantum-field-theory.quantum-electrodynamics"}（quantum electrodynamics）算出。这里都不讲，当作量出来的数。

边界情况：有的书把负号并进 g 因子里，写${g_{\mathrm e}\approx-2.0023}$。看式子前面有没有负号，就知道用的是哪一种。

原子核的磁矩小得多，换一个单位。

::anchor{id="def-nuclear-magneton"}
设$m_{\mathrm p}$是质子的质量。${\mu_{\mathrm N}=\frac{e\hbar}{2m_{\mathrm p}}\approx5.051\times10^{-27}\,\mathrm{J/T}}$叫作核磁子（nuclear magneton）。

它约是玻尔磁子的$\frac1{1836}$，因为质子的质量约是电子的 1836 倍。质子的磁矩和自旋同向，写成${\hat{\boldsymbol\mu}=g_{\mathrm p}\frac{\mu_{\mathrm N}}\hbar\hat{\vb S}}$，${g_{\mathrm p}\approx5.586}$。它离 2 很远，说明质子不是一个点，里面还有结构。中子不带电，也有磁矩，和自旋反向。

热学里几次说过，磁矩沿磁场的分量只有两个值，当时算作模型的设定。来历就在这里。取$z$轴沿着磁场。自旋$\frac12$的粒子，$S_z$只读得到两个数，$\mu_z$也就只有两个。

硫酸铜钾里的铜离子，管事的是一个没有配对的电子，见[两能级系统与顺磁性](lesson:physics.thermal-physics.paramagnetism)。轨道也掺进来一点，所以分量比一个玻尔磁子大一成左右。氢核、氟核的自旋是$\frac12$，也合用。锂-7 的核${s=\frac32}$，有四个值，把它当成两个就只是简化了。

### 带着自旋的电子

真的电子既有位置，又有:term[自旋]{id="physics.quantum-mechanics.spin"}。两者的:term[算符]{id="physics.quantum-mechanics.operator"}彼此:term[对易]{id="physics.quantum-mechanics.commutator"}，可以一起问：在哪里，朝上还是朝下。每一种回答都要有自己的概率，所以一个函数不够。

::anchor{id="def-spinor-wave-function"}
自旋$\frac12$的一个粒子，状态由两个函数$\psi_\uparrow(\vb r)$、$\psi_\downarrow(\vb r)$一起给出，满足${\int\bigl(|\psi_\uparrow|^2+|\psi_\downarrow|^2\bigr)\dd V=1}$。找到它在$\vb r$附近、又读到自旋朝上的概率密度是$|\psi_\uparrow(\vb r)|^2$，朝下的是$|\psi_\downarrow(\vb r)|^2$。这两个函数合起来，叫作旋量波函数（spinor wave function）。

读法：位置的每一点上，都挂着一个:term[两能级系统]{id="physics.quantum-mechanics.two-level-system"}（two-level system）的两个分量。不问自旋，只问在哪里，概率密度就是两项相加。

为什么这样定义：写成${\psi_\uparrow(\vb r)\ket\uparrow+\psi_\downarrow(\vb r)\ket\downarrow}$，它就是把位置的状态和自旋的状态合在一起。两个系统合起来的一般办法，见[两个系统合起来](lesson:physics.quantum-mechanics.composite-systems)。

边界情况：两个函数成比例时，写得成${\psi(\vb r)\bigl(c_1\ket\uparrow+c_2\ket\downarrow\bigr)}$，自旋处处朝着同一个方向。不成比例时，各处的朝向不同，整个地说「它的自旋朝哪边」就没有意义了。施特恩-格拉赫的磁铁做的正是这件事，它把$\psi_\uparrow$推向一边，把$\psi_\downarrow$推向另一边。

能量和自旋无关时，同一个$\psi$可以配$\ket\uparrow$，也可以配$\ket\downarrow$，能量一样。所以状态的个数要乘 2。[氢原子的每个能级](lesson:physics.quantum-mechanics.hydrogen-energy-levels)有$2n^2$个状态，[态密度](lesson:physics.thermal-physics.density-of-states)里电子要乘 2，来历都是它。

真的氢原子里，自旋和轨道之间还有一点牵连，能量因此有极小的差别，见[自旋-轨道耦合](lesson:physics.quantum-mechanics.spin-orbit-coupling)。

### 当年两个人以为看到了什么

1922 年还没有:term[薛定谔方程]{id="physics.quantum-mechanics.schrodinger-equation"}，也没有:term[自旋]{id="physics.quantum-mechanics.spin"}。施特恩和格拉赫要检验的，是玻尔（Niels Bohr）那一套理论。照它说，轨道在磁场里只许取几个方向，这叫空间量子化（space quantization）。

照玻尔那时的说法，银原子的轨道角动量是一个$\hbar$，沿磁场的分量是$\pm\hbar$，0 不许有。于是该有两条，磁矩该是一个:term[玻尔磁子]{id="physics.quantum-mechanics.bohr-magneton"}。两样都和实验对上了，格拉赫寄了明信片给玻尔道贺。

道理却是错的。现在知道，那个电子的轨道角动量是 0。一份角动量配 1，和半份角动量配 2，乘出来的磁矩一样大，单看这个数分不清。

1925 年，乌伦贝克（George Uhlenbeck）和古德斯密特（Samuel Goudsmit）为了解释光谱线的分裂，提出电子有自旋。1927 年，有人换成氢原子重做，才把轨道的嫌疑洗干净，见第 4 题。

## 几何图像

![左边是实验的侧面图。一只炉子向右射出一条细线，穿过狭缝，进入上下两块磁极之间。细线在磁极之间分成两条，一条往上弯，一条往下弯，出了磁极沿直线分开，打在右边竖直的屏上。左下角标着 x 轴向右、z 轴向上。右边是两块从正面看的玻璃片，左边一块标着经典的推想，中间一段连成一片，右边一块标着看到的，只有上下两条细线，高度和屏上两个落点相同](apparatus.svg)

:term[施特恩-格拉赫实验]{id="physics.quantum-mechanics.stern-gerlach-experiment"}的样子，偏开的远近夸大了许多。经典的推想里，$\mu_z$连续地取值，从最高的落点到最低的落点连成一片。看到的只有上下两头。

真的玻璃片上，两条在左右两端会并到一起，像一双嘴唇。磁场的梯度只在刀口正对着的中间一段才大，两旁的原子分不开。图上没有画这一点。

![一个球面，z 轴竖直向上，x 轴指向左前方，y 轴指向右前方。球面顶上标着右矢上，底下标着右矢下。赤道和 x 轴的正负两头相交处，标着右矢上加、减右矢下，除以根号 2。和 y 轴的正负两头相交处，标着右矢上加、减 i 乘右矢下，除以根号 2。从球心到球面右上方画着一支箭头，标作 n，它和 z 轴的夹角标作 θ。它在水平面上的投影和 x 轴的夹角标作 φ](sphere.svg)

每个:term[自旋]{id="physics.quantum-mechanics.spin"}状态对应球面上的一点。顶上和底下是$\ket\uparrow$、$\ket\downarrow$，它们正交，在球面上却隔着半圈。$c_1$、$c_2$的大小管高低，:term[相对相位]{id="physics.quantum-mechanics.relative-phase"}（relative phase）管绕着$z$轴转到哪里。

三根轴的两头，是三组基。从一组里取一个状态，用另一组去测，两种读数各一半。[希尔伯特空间与狄拉克符号](lesson:physics.quantum-mechanics.hilbert-space)第 5 题证过，:term[两能级系统]{id="physics.quantum-mechanics.two-level-system"}里这样两两无偏的基最多三组。原来那三组，就是互相垂直的三个方向。

## 例题

### 例 1　银原子偏开了多远

照 1922 年实验的样子取数。磁场的梯度是${1.0\times10^3\,\mathrm{T/m}}$，磁极长$3.5\,\mathrm{cm}$（暂找不到来源）。银原子的质量是${1.79\times10^{-25}\,\mathrm{kg}}$，速率约$550\,\mathrm{m/s}$。磁矩的$z$分量是正负一个:term[玻尔磁子]{id="physics.quantum-mechanics.bohr-magneton"}。

玻璃片紧贴着磁极的出口。落点偏开多少？两条隔多远？

**为什么想到这么做**：在磁极之间，梯度当作处处一样，力就不变。沿$x$匀速，沿$z$匀加速，和平抛一样算。

原子能当作小球来算，是因为它重。它的:term[德布罗意波长]{id="physics.quantum-mechanics.de-broglie-wavelength"}（de Broglie wavelength）约$7\times10^{-12}\,\mathrm m$。穿过百分之几毫米的狭缝，:term[衍射]{id="physics.optics.diffraction"}（diffraction）带来的散开约是几纳米。

**推导**：力是${F_z=\mu_{\mathrm B}\pdv{B_z}z}$，加速度是

$$
a=\frac{9.27\times10^{-24}\times1.0\times10^3}{1.79\times10^{-25}}\,\mathrm{m/s^2}\approx5.2\times10^4\,\mathrm{m/s^2} .
$$

穿过磁极要${t=\frac{0.035}{550}\,\mathrm s\approx6.4\times10^{-5}\,\mathrm s}$。偏开的距离是

$$
\frac12at^2\approx1.0\times10^{-4}\,\mathrm m=0.10\,\mathrm{mm} .
$$

一条往上，一条往下，隔$0.21\,\mathrm{mm}$。当年量到的大约是$0.2\,\mathrm{mm}$。

加速度是重力加速度的五千倍，时间却不到万分之一秒，所以只偏开一根头发粗细。施特恩和格拉赫要看清它，狭缝得比这还窄。要是让原子出了磁极再飞一段，两条还会分得更开，第 4 题就这样做。

### 例 2　一台、两台、三台磁铁

把几台:term[施特恩-格拉赫实验]{id="physics.quantum-mechanics.stern-gerlach-experiment"}的磁铁排成一列。这一次让银原子束沿$y$轴飞，磁铁绕着束转，就能沿$z$、沿$x$去测。第一台沿$z$，只留下:term[自旋]{id="physics.quantum-mechanics.spin"}朝上的，朝下的挡掉。

下面的比例，都以留下的这些原子为准。

（1）第二台沿$x$，只留下沿$x$朝上的。第三台又沿$z$。最后朝上、朝下的各占几成？

（2）第二台不挡，把分开的两路原样合回来，没有东西记下原子走了哪一路。第三台沿$z$，结果怎样？

（3）回到（1），第二台改成沿和$z$轴夹$\alpha$角的方向。最后朝下的占几成？

（2）是设想的实验，费曼（Richard Feynman）的讲义用它讲量子力学。真要把两路合得分毫不差，难得很。

**为什么想到这么做**：每一台是一次测量。挡掉一路，留下的状态就换成那一台的方向，后一台面对的是新的状态。两路合回来又没有记录，就不算测过，状态照旧。

**推导**：（1）第一台出来的是$\ket\uparrow$。第二台的方向和它夹$90^\circ$，留下的占${\cos^245^\circ=\frac12}$。留下的都成了朝$x$轴的状态。

再沿$z$测，又是$90^\circ$，朝上、朝下各一半。所以朝上的占$\frac14$，朝下的也占$\frac14$，另有一半被第二台挡掉了。

第一台明明已经把朝下的全挡掉，后来又冒出了朝下的。

（2）沿$x$朝上、朝下的状态，是${\frac1{\sqrt2}(\ket\uparrow\pm\ket\downarrow)}$。原来的状态是这两者的:term[叠加]{id="physics.quantum-mechanics.superposition"}：

$$
\ket\uparrow=\frac1{\sqrt2}\Bigl[\frac{\ket\uparrow+\ket\downarrow}{\sqrt2}+\frac{\ket\uparrow-\ket\downarrow}{\sqrt2}\Bigr] .
$$

两项各走一路，再原样加起来，还是$\ket\uparrow$。第三台上全部朝上，没有一个朝下。

看$\ket\downarrow$前面的系数就明白了。一路带来$\frac12$，另一路带来$-\frac12$，正好抵消。所以挡住一路，朝下的反而从没有变成了$\frac14$。

（3）第二台留下$\cos^2\frac\alpha2$。留下的，朝向和$z$轴夹$\alpha$角。第三台上读到朝下的，占它们的$\sin^2\frac\alpha2$。相乘，

$$
\cos^2\frac\alpha2\,\sin^2\frac\alpha2=\frac14\sin^2\alpha .
$$

${\alpha=0}$时是 0，第二台只是把问过的再问一遍。${\alpha=180^\circ}$时也是 0，它一个也不放过。$90^\circ$时最大，正是（1）。

这和[测量与统计诠释](lesson:physics.quantum-mechanics.measurement)例 1 的:term[偏振片]{id="physics.optics.polarizer"}（polarizer）是同一回事。只是那里横竖相差$90^\circ$就一个也过不去，这里要相差$180^\circ$。偏振的角每转 1 度，球面上对应的点要走 2 度。

## 常见误区

- 「:term[自旋]{id="physics.quantum-mechanics.spin"}朝上，就是角动量的箭头正好指着$z$轴。」角动量的大小总是$\frac{\sqrt3}2\hbar$，约$0.87\hbar$。沿$z$轴的分量却只有$0.5\hbar$，少了一截。

  沿$x$轴、$y$轴测，也不会读到 0，总是$\pm\frac\hbar2$各占一半。「朝上」只保证沿$z$轴的读数。
- 「电子的自旋是半个$\hbar$，所以磁矩是半个:term[玻尔磁子]{id="physics.quantum-mechanics.bohr-magneton"}。」这样算，是把轨道运动的比值搬了过来。自旋的 g 因子约是 2，磁矩的分量约是一个玻尔磁子。例 1 要是照半个去算，两条就只隔$0.1\,\mathrm{mm}$，和实验对不上。
