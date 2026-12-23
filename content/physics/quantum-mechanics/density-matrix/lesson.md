---
id: physics.quantum-mechanics.density-matrix
title: |
  密度矩阵与混合态
goal: |
  会用密度矩阵描述混合态，并用部分迹求子系统的状态。
prerequisites: [physics.quantum-mechanics.entanglement, physics.quantum-mechanics.time-evolution, math.probability.entropy]
minutes: 128
summary: |
  $\hat\rho$给出一切读数的概率；只看系统的一半，就对另一半求部分迹。
status: reviewed
---

## 这一节要回答的问题

炉子里飞出一束银原子，一个个去测:term[自旋]{id="physics.quantum-mechanics.spin"}（spin）。沿$z$轴测，朝上、朝下各占一半。换成$x$轴，换成哪个方向，都还是各一半。

可是[自旋那一节](lesson:physics.quantum-mechanics.spin#thm-every-spin-state-points)证过，每个状态都朝着一个方向，沿它测，必定朝上。炉子里的原子处在哪个状态？

## 讲解

### 每次放出的不一样

先设想一台简单的源。每放一个原子，它先抛一枚硬币。正面放出$\ket\uparrow$，反面放出$\ket\downarrow$。抛出了什么，不告诉我们。

沿和$z$轴夹$\theta$角的方向测:term[自旋]{id="physics.quantum-mechanics.spin"}。处在$\ket\uparrow$里，朝上的概率是$\cos^2\frac\theta2$。处在$\ket\downarrow$里，是$\sin^2\frac\theta2$。两种情形各乘上$\frac12$，再加起来，

$$
\tfrac12\cos^2\tfrac\theta2+\tfrac12\sin^2\tfrac\theta2=\tfrac12 .
$$

哪个方向都是各一半，和炉子合得上。

这里的概率有两个来历。源每次放出哪个状态，说不准。状态定了，读数仍说不准。

一般地，设源以概率$p_k$放出$\ket{\psi_k}$。测:term[可观测量]{id="physics.quantum-mechanics.observable"}（observable）$A$，平均是${\expval A=\sum_kp_k\mel{\psi_k}{\hat A}{\psi_k}}$。取一组正交规范基（orthonormal basis）$\ket{e_n}$。在$\hat A$两边各插进一次:term[完备性关系]{id="physics.quantum-mechanics.completeness-relation"}（completeness relation），

$$
\expval A=\sum_{m,n}\Bigl(\sum_kp_k\braket{e_n}{\psi_k}\braket{\psi_k}{e_m}\Bigr)\mel{e_m}{\hat A}{e_n} .
$$

括号里的数只看源，和测的是哪个量无关。源的事，全在这一张表里。这张表是一个:term[算符]{id="physics.quantum-mechanics.operator"}（operator）的矩阵。

::anchor{id="def-density-operator"}
设系统的状态空间是有限维的，一台源以概率$p_k$把系统准备在:term[归一化]{id="physics.quantum-mechanics.normalization"}（normalization）的状态$\ket{\psi_k}$里，$p_k$都不是负数，有限个加起来是 1。算符${\hat\rho=\sum_kp_k\ket{\psi_k}\bra{\psi_k}}$叫作这个系统的:term[密度算符]{id="physics.quantum-mechanics.density-operator"}（density operator），它在一组正交规范基下的矩阵叫作密度矩阵（density matrix）。

读法：$\ket{\psi_k}\bra{\psi_k}$问的是「是不是$\ket{\psi_k}$」。把这些算符按概率加权平均，就是$\hat\rho$。

为什么这样定义：源的清单可以很长，$\hat\rho$却只是一张表，而且够用了。下面就证，一切读数的概率都由它算得出来。1927 年，冯·诺伊曼（John von Neumann）和朗道（Lev Landau）各自写出了它。

抛硬币的那台源，由完备性关系，${\hat\rho=\frac12\ket\uparrow\bra\uparrow+\frac12\ket\downarrow\bra\downarrow=\frac12}$。右边是$\frac12$倍的单位矩阵。

边界情况：

- 源只放出一个状态时，${\hat\rho=\ket\psi\bra\psi}$。$\ket\psi$乘上一个常数相位，它不变。
- 各个$\ket{\psi_k}$不必正交，个数也可以比维数多。原子朝哪边的都有时，求和换成对方向求平均。
- $\hat\rho$戴着帽子，是算符。它和电荷密度、概率密度用的$\rho$没有关系。
- 这一节只讲有限维。无穷维时，下面的求和要先问收敛不收敛，这里不讲。

### 由它算概率

::anchor{id="thm-operator-trace"}
**定理（:term[算符]{id="physics.quantum-mechanics.operator"}的迹）**　设状态空间是有限维的，$\hat A$、$\hat B$是上面的算符，$\ket{e_n}$是正交规范基。（1）${\sum_n\mel{e_n}{\hat A}{e_n}}$换哪一组正交规范基都不变，叫作$\hat A$的迹（trace），记作$\tr\hat A$。（2）${\tr(\hat A\hat B)=\tr(\hat B\hat A)}$。（3）${\tr\bigl(\hat A\ket\psi\bra\phi\bigr)=\mel\phi{\hat A}\psi}$。

:::proof
**证明**：再取一组正交规范基$\ket{f_m}$，用两次:term[完备性关系]{id="physics.quantum-mechanics.completeness-relation"}：

$$
\sum_n\mel{e_n}{\hat A\hat B}{e_n}=\sum_{n,m}\mel{e_n}{\hat A}{f_m}\mel{f_m}{\hat B}{e_n}=\sum_m\mel{f_m}{\hat B\hat A}{f_m} .
$$

中间是两个数相乘，可以对换，再对$n$求和，就得右边。取${\hat B=1}$，就是（1）。有了（1），这个式子就是（2）。

（3）左边是${\sum_n\mel{e_n}{\hat A}\psi\braket\phi{e_n}}$。两个数对换，再用完备性关系，就得右边。
:::

读法：它就是[矩阵主对角元之和](lesson:math.linear-algebra.eigenvalues#def-trace)，在哪组基下算都行。相乘时，最后一个可以挪到最前面去。

边界情况：三个相乘，${\tr(\hat A\hat B\hat C)=\tr(\hat C\hat A\hat B)}$仍成立。只对换相邻的两个，一般就不行了。${\tr(\hat\sigma_x\hat\sigma_y\hat\sigma_z)=2i}$，前两个对换，就成了$-2i$。

::anchor{id="thm-density-average"}
**定理（概率和平均）**　设状态空间是有限维的，系统的:term[密度算符]{id="physics.quantum-mechanics.density-operator"}是$\hat\rho$，:term[可观测量]{id="physics.quantum-mechanics.observable"}$A$的算符是$\hat A$，$\hat P_a$是投影到:term[本征值]{id="physics.quantum-mechanics.eigenvalue"}（eigenvalue）$a$的:term[本征空间]{id="physics.quantum-mechanics.eigenspace"}（eigenspace）上的算符。那么（1）测一次$A$，读数是$a$的概率是${P(a)=\tr(\hat\rho\hat P_a)}$。（2）平均是${\expval A=\tr(\hat\rho\hat A)}$。（3）设测量是理想的，系统没有被吸收，${P(a)>0}$，那么只留下读到$a$的，它们刚测完时的密度算符是$\frac1{P(a)}\hat P_a\hat\rho\hat P_a$。

:::proof
**证明**：处在$\ket{\psi_k}$里，读到$a$的概率是[投影的长度的平方](lesson:physics.quantum-mechanics.measurement#def-collapse)，也就是$\mel{\psi_k}{\hat P_a}{\psi_k}$。由迹的（3），它等于${\tr(\ket{\psi_k}\bra{\psi_k}\hat P_a)}$。各种情形互斥，由[乘法公式](lesson:math.probability.conditional-probability#thm-multiplication-rule)（multiplication rule），各乘上$p_k$再相加，就是（1）。平均同样算，得（2）。

（3）「放出的是$\ket{\psi_k}$，又读到$a$」的概率是${p_k\mel{\psi_k}{\hat P_a}{\psi_k}}$。除以$P(a)$，就是读到$a$以后，它原来是第$k$种的条件概率（conditional probability）。这一种测后的状态，是$\hat P_a\ket{\psi_k}$除以自己的长度。照定义加权，长度的平方约掉，正是要证的。
:::

读法：有了$\hat\rho$，概率、平均、测后的状态就都有了，不必知道源怎样配。

### 混不混，看纯度

什么样的:term[算符]{id="physics.quantum-mechanics.operator"}，才当得了:term[密度算符]{id="physics.quantum-mechanics.density-operator"}？

::anchor{id="thm-density-properties"}
**定理（三条性质）**　设状态空间是有限维的。（1）每个密度算符都是:term[厄米算符]{id="physics.quantum-mechanics.hermitian-operator"}（Hermitian operator），:term[本征值]{id="physics.quantum-mechanics.eigenvalue"}都不是负数，迹是 1。（2）反过来，满足这三条的算符，都是某一种准备法的密度算符。

:::proof
**证明**：（1）每个$\ket{\psi_k}\bra{\psi_k}$都厄米，$p_k$又是实数，所以$\hat\rho$厄米。设$\ket\phi$是它的一个:term[归一化]{id="physics.quantum-mechanics.normalization"}的:term[本征态]{id="physics.quantum-mechanics.eigenstate"}（eigenstate），所属的本征值是${\mel\phi{\hat\rho}\phi=\sum_kp_k|\braket\phi{\psi_k}|^2}$，不是负数。迹是${\sum_kp_k\braket{\psi_k}{\psi_k}=1}$。

（2）有限维的厄米算符，[本征态可以选成正交规范基](lesson:physics.quantum-mechanics.observables#thm-finite-eigenbasis)$\ket{r_i}$。所属的本征值记作$\lambda_i$，于是

$$
\hat\rho=\sum_i\lambda_i\ket{r_i}\bra{r_i} .
$$

各个$\lambda_i$不是负数，加起来是迹，等于 1。让源以概率$\lambda_i$放出$\ket{r_i}$就行。
:::

读法：不管源原来怎样配，总可以换成一种整齐的配法。放出的状态两两正交，比例就是$\hat\rho$的本征值。

::anchor{id="def-pure-mixed"}
设$\hat\rho$是系统的密度算符。它写得成单独一个${\ket\psi\bra\psi}$时，说系统处在:term[纯态]{id="physics.quantum-mechanics.pure-state"}（pure state）。写不成时，说系统处在:term[混合态]{id="physics.quantum-mechanics.mixed-state"}（mixed state）。

读法：纯态就是有自己的:term[右矢]{id="physics.quantum-mechanics.ket"}（ket）。前面各节说的「处在$\ket\psi$里」，都是纯态。

为什么这样分：处在纯态$\ket\psi$里，问「是不是$\ket\psi$」，必定答「是」。处在混合态里，这样问哪个$\ket a$，都不会必定答「是」。要是必定，每个有份的$\ket{\psi_k}$就都是$\ket a$，那就没有混合了。

边界情况：写着好几项，不一定就是混合态。几项可能是同一个状态，只差常数相位。要分清，看一个数就行。

::anchor{id="thm-purity"}
**定理（纯度）**　设状态空间是有限维的，$\hat\rho$是密度算符。下面三条等价：系统处在纯态；${\hat\rho^2=\hat\rho}$；${\tr\hat\rho^2=1}$。处在混合态时，${\tr\hat\rho^2<1}$。$\tr\hat\rho^2$叫作纯度（purity）。

:::proof
**证明**：纯态时，${\ket\psi\braket\psi\psi\bra\psi=\ket\psi\bra\psi}$，所以${\hat\rho^2=\hat\rho}$。两边取迹，得${\tr\hat\rho^2=1}$。

再由它推回纯态。$\hat\rho^2$的本征值是$\lambda_i^2$。各个$\lambda_i$在 0 和 1 之间，所以

$$
\tr\hat\rho^2=\sum_i\lambda_i^2\le\sum_i\lambda_i=1 .
$$

取等号，每个$\lambda_i$就得是 0 或 1。加起来又是 1，所以恰有一个是 1，$\hat\rho$就是那一个$\ket{r_i}\bra{r_i}$。
:::

读法：照这把尺子，1 是纯的，越小混得越厉害。$N$维时，它最小是$\frac1N$，这时${\hat\rho=\frac1N}$，各种状态机会均等。理由是${\sum_i(\lambda_i-\frac1N)^2\ge0}$，展开就是。

### 配法不同，还是同一束

另一台源也抛硬币，放出的是沿$x$轴朝上、朝下的原子，${\frac1{\sqrt2}(\ket\uparrow\pm\ket\downarrow)}$。算它的:term[密度算符]{id="physics.quantum-mechanics.density-operator"}，含$\ket\uparrow\bra\downarrow$和$\ket\downarrow\bra\uparrow$的项一正一负，抵消了，剩下的还是${\hat\rho=\frac12}$。

::anchor{id="thm-same-density"}
**定理（分不分得出）**　设状态空间是有限维的，两台源各自重复准备许多份，每一份都照自己的办法独立地准备，放出的是哪一种不作记录。（1）密度算符相同时，不论测哪个:term[可观测量]{id="physics.quantum-mechanics.observable"}，不论先让系统照同一个$\hat H$变一阵，还是接连测几次、把几份放在一起测，每种结果的概率都相同。（2）密度算符不同时，有一个可观测量，它在两边的平均不同，份数够多就看得出来。

:::proof
**证明**：（1）测一次的概率、测后的密度算符，式子里都只有$\hat\rho$。不测时$\hat\rho$怎样变，下面会看到，方程里也只有它。几份独立地准备，合起来的密度算符，也由各份的$\hat\rho$定下。

看两份的情形。${\hat A\otimes\hat B}$的意思是各管各的，$\hat A$作用在第一份上，$\hat B$作用在第二份上。也就是${(\hat A\otimes\hat B)\ket a\ket b=(\hat A\ket a)(\hat B\ket b)}$，按线性推广。用这个写法，合起来的密度算符是

$$
\sum_{j,k}p_jp_k\ket{\psi_j}\bra{\psi_j}\otimes\ket{\psi_k}\bra{\psi_k}=\hat\rho\otimes\hat\rho .
$$

（2）记${\hat D=\hat\rho-\hat\rho'}$，它是:term[厄米算符]{id="physics.quantum-mechanics.hermitian-operator"}，不是 0。就测$D$，两边平均之差是${\tr(\hat D^2)}$。它是$\hat D$的各个:term[本征值]{id="physics.quantum-mechanics.eigenvalue"}的平方和，大于 0。
:::

读法：能测到的，全在$\hat\rho$里。源的配法不全在里面，有一部分永远查不出来。

所以问炉子里的原子「其实」是上下各半，还是左右各半，没有哪种说法更对。

条件丢了就不成立：

- 不作记录。放原子的人要是记着每次的硬币，对着记录一看就分得出。那时研究的是原子加上记录。
- 各份独立。设一台源只在开头抛一次硬币，定下先放朝上的还是朝下的，以后严格地一上一下轮着放。硬币的结果没有记录，单看一个原子，$\hat\rho$也是$\frac12$。把相邻两个都沿$z$轴测，读数却总相反。

### 球面和球里

:term[两能级系统]{id="physics.quantum-mechanics.two-level-system"}（two-level system）的:term[密度算符]{id="physics.quantum-mechanics.density-operator"}，画得出来。

::anchor{id="def-bloch-vector"}
设系统是两能级系统，取定一组正交规范基，依次当作$\ket\uparrow$、$\ket\downarrow$。它的每个密度算符恰好有一种写法${\hat\rho=\frac12(1+\vb r\cdot\hat{\boldsymbol\sigma})}$，$\vb r$的三个分量是实数，${|\vb r|\le1}$。反过来，每个这样的$\vb r$都给出一个密度算符。$\vb r$叫作:term[布洛赫矢量]{id="physics.quantum-mechanics.bloch-vector"}（Bloch vector），它们占满的半径为 1 的球叫布洛赫球（Bloch ball）。

:::proof
**证明**：矩阵厄米，迹是 1，主对角元就是两个实数，加起来是 1，写成${\frac12(1\pm z)}$。非对角元互为共轭，写成${\frac12(x\mp iy)}$。和:term[泡利矩阵]{id="physics.quantum-mechanics.pauli-matrices"}（Pauli matrices）一对，就是${\frac12(1+\vb r\cdot\hat{\boldsymbol\sigma})}$，$\vb r$的三个分量都由矩阵定死。

再看:term[本征值]{id="physics.quantum-mechanics.eigenvalue"}。由[泡利矩阵的乘法](lesson:physics.quantum-mechanics.spin#thm-pauli-algebra)，${(\vb r\cdot\hat{\boldsymbol\sigma})^2=|\vb r|^2}$，而$\vb r\cdot\hat{\boldsymbol\sigma}$的迹是 0，所以它的本征值是$\pm|\vb r|$。$\hat\rho$的本征值就是${\frac12(1\pm|\vb r|)}$。两个都不是负数，正是${|\vb r|\le1}$。
:::

三个泡利矩阵的迹都是 0。两个不同的相乘，迹也是 0，同一个自乘，迹是 2。所以${\expval{\hat{\boldsymbol\sigma}}=\tr(\hat\rho\hat{\boldsymbol\sigma})=\vb r}$。由此读出三件事：

- 沿单位矢量$\uv n$测:term[自旋]{id="physics.quantum-mechanics.spin"}，朝上的概率是${\frac12(1+\uv n\cdot\vb r)}$。顺着$\vb r$去测，朝上的最多，是${\frac12(1+|\vb r|)}$。
- 纯度是${\frac12(1+|\vb r|^2)}$。球面上的是:term[纯态]{id="physics.quantum-mechanics.pure-state"}，就是朝着$\vb r$的$\ket{\uv n+}$。球里的都是:term[混合态]{id="physics.quantum-mechanics.mixed-state"}。
- 几束原子按比例混在一起，$\vb r$也按同样的比例平均。

为什么这样写：三个实数，就是空间里的一个点。名字来自布洛赫（Felix Bloch），他 1946 年写过核磁共振（nuclear magnetic resonance）里平均磁矩怎样变。

开头的问题有了答案。炉子对哪个方向都不偏，$\vb r$指着哪边都说不通，只能是 0。原子处在球心，${\hat\rho=\frac12}$。「每个状态都朝着一个方向」说的是纯态，只管球面。

自旋那一节第 3 题末尾说，三个平均的平方和可以小于 1。那就是落在球里。它有两种来历，一种是源每次放出的不一样，另一种下面再说。

边界情况：两能级系统不是自旋时，比如两个:term[能级]{id="physics.quantum-mechanics.energy-level"}（energy level），球照样画。这时$\vb r$只是一个记号，不指着空间里的方向。

### 混合不是叠加

沿$x$轴朝上的状态记作$\ket{\uv x+}$，它是朝上、朝下各一半的:term[叠加]{id="physics.quantum-mechanics.superposition"}（superposition）。抛硬币的源，是两者各一半的混合。两张密度矩阵是

$$
\frac12\begin{pmatrix}1&1\\1&1\end{pmatrix},\qquad \frac12\begin{pmatrix}1&0\\0&1\end{pmatrix} .
$$

主对角元一样，所以沿$z$轴测，分不出来。沿$x$轴测，前一种个个朝上，后一种各一半。差别全在另外两格。

::anchor{id="def-coherence"}
取定状态空间的一组正交规范基$\ket{e_n}$，记${\rho_{mn}=\mel{e_m}{\hat\rho}{e_n}}$。主对角元$\rho_{nn}$是问「是不是$\ket{e_n}$」时答「是」的概率。${m\ne n}$的非对角元$\rho_{mn}$，叫作$\ket{e_m}$和$\ket{e_n}$之间的相干（coherence）。

读法：主对角元说各占多少，非对角元说它们还能不能互相干涉。

为什么这样起名：平均写开是${\expval A=\sum_{m,n}\rho_{mn}A_{nm}}$。${m\ne n}$的各项就是干涉项（interference term）。它们都是 0 时，只剩各自的平均按比例相加。

边界情况：是哪组基，要说清。还是$\ket{\uv x+}$，改用沿$x$轴朝上、朝下的两个状态作基。密度矩阵只剩左上角一个 1，没有相干。

每个$\hat\rho$都是这样，用它自己的:term[本征态]{id="physics.quantum-mechanics.eigenstate"}作基，非对角元全是 0。所以不说明是哪组基，「有没有相干」一般就没有意思。和基无关的是纯度。

### 随时间怎样变

::anchor{id="thm-density-evolution"}
**定理（:term[密度算符]{id="physics.quantum-mechanics.density-operator"}的方程）**　设状态空间是有限维的，每一份系统都照同一个:term[哈密顿算符]{id="physics.quantum-mechanics.hamiltonian-operator"}（Hamiltonian operator）$\hat H$变，$\hat H$厄米，可以随时间变，其间没有测量。那么（1）${i\hbar\dv{\hat\rho}t=\comm{\hat H}{\hat\rho}}$。（2）$\hat\rho$的各个:term[本征值]{id="physics.quantum-mechanics.eigenvalue"}都不随时间变，纯度也就不变。

:::proof
**证明**：（1）由[一般的薛定谔方程](lesson:physics.quantum-mechanics.time-evolution#def-general-schrodinger)，$\ket{\psi_k}$的导数是${\frac1{i\hbar}\hat H\ket{\psi_k}}$。写到左边要取共轭，$\bra{\psi_k}$的导数是${-\frac1{i\hbar}\bra{\psi_k}\hat H}$。所以

$$
i\hbar\dv{}t\ket{\psi_k}\bra{\psi_k}=\hat H\ket{\psi_k}\bra{\psi_k}-\ket{\psi_k}\bra{\psi_k}\hat H .
$$

乘上$p_k$再相加，就是（1）。

（2）开始时，$\hat\rho$总可以写成${\sum_i\lambda_i\ket{r_i}\bra{r_i}}$，各个$\ket{r_i}$组成正交规范基。让它们各自照这个方程变，[内积不变](lesson:physics.quantum-mechanics.time-evolution#thm-inner-product-preserved)，以后仍是正交规范基。

方程是线性的。由内积不变，两个解一刻相同，以后就一直相同。所以$\ket{\psi_k}$开始时怎样由各个$\ket{r_i}$拼成，以后仍怎样拼成。$\hat\rho$以后也就仍是同样的$\lambda_i$，配上变过的$\ket{r_i}$。
:::

读法：孤立的系统，整齐的配法里，比例不会自己变。所以纯的不会自己变混，混的也不会自己变纯。

[海森伯绘景](lesson:physics.quantum-mechanics.heisenberg-picture#thm-heisenberg-equation)里有一条很像的方程。设$\hat H$、$\hat A$都不随时间变。那里:term[算符]{id="physics.quantum-mechanics.operator"}$\hat A_{\mathrm H}$的变化率是${\frac i\hbar\comm{\hat H}{\hat A_{\mathrm H}}}$。这里是${-\frac i\hbar\comm{\hat H}{\hat\rho}}$，差一个负号。

那里状态停住，要问的量往回走。这里动的是状态，$\hat\rho$由状态拼成，跟着状态往前走。它虽然是算符，却不是要问的量。

:term[自旋]{id="physics.quantum-mechanics.spin"}$\frac12$放在磁场里，[平均自旋的方程](lesson:physics.quantum-mechanics.spin-precession#thm-mean-spin-torque)对每个$\ket{\psi_k}$都成立。那条方程对$\expval{\hat{\vb S}}$是线性的，按$p_k$加起来，照样成立。所以$\vb r$整个绕着磁场转，长短不变。

边界情况：「同一个$\hat H$」不能丢。磁铁不匀，各处的原子转得快慢不一，合起来平均，$\vb r$一般会变短。「孤立」也不能丢，和别的东西牵连起来，下面会看到，纯的可以变混。

### 只看一半

两个系统:term[纠缠]{id="physics.quantum-mechanics.entanglement"}（entanglement）着时，[单独一个写不出自己的右矢](lesson:physics.quantum-mechanics.composite-systems#thm-no-own-ket)。现在有东西来代替了。

::anchor{id="def-partial-trace"}
设系统 1、2 分得清，状态空间都是有限维的，合起来的:term[密度算符]{id="physics.quantum-mechanics.density-operator"}是$\hat\rho$，$\ket{f_k}$是 2 的一组正交规范基。${1\otimes\ket{f_k}}$把 1 的矢量$\ket a$变成$\ket a\ket{f_k}$。1 的:term[算符]{id="physics.quantum-mechanics.operator"}${\hat\rho_1=\sum_k(1\otimes\bra{f_k})\,\hat\rho\,(1\otimes\ket{f_k})}$，叫作$\hat\rho$对 2 的:term[部分迹]{id="physics.quantum-mechanics.partial-trace"}（partial trace），记作$\tr_2\hat\rho$。

读法：2 落在哪里，一概不问，就把它的各种可能加起来。

整体是:term[纯态]{id="physics.quantum-mechanics.pure-state"}$\ket\Psi$时，记${\ket{\chi_k}=(1\otimes\bra{f_k})\ket\Psi}$，就有${\hat\rho_1=\sum_k\ket{\chi_k}\bra{\chi_k}}$。它好比一台源，$\ket{\chi_k}$长度的平方就是份额。

常用的一条是${\tr_2\bigl(\ket a\bra b\otimes\ket c\bra d\bigr)=\braket dc\,\ket a\bra b}$。1 的部分原样留着，2 的换成一个数。

::anchor{id="thm-reduced-state"}
**定理（只看一个系统）**　设系统 1、2 分得清，状态空间都是有限维的，合起来的密度算符是$\hat\rho$，${\hat\rho_1=\tr_2\hat\rho}$。那么（1）对 1 的每个算符$\hat A$，都有${\tr\bigl(\hat\rho\,(\hat A\otimes1)\bigr)=\tr(\hat\rho_1\hat A)}$，这样的$\hat\rho_1$只有一个，所以它和 2 用哪组正交规范基无关。（2）$\hat\rho_1$是密度算符。只在 1 上测，每种读数的概率都由$\hat\rho_1$算出，和 1 单独处在$\hat\rho_1$里一样。

:::proof
**证明**：（1）取 1 的正交规范基$\ket{e_m}$。照定义，$\hat\rho_1$的:term[矩阵元]{id="physics.quantum-mechanics.matrix-element"}（matrix element）是${\sum_k(\bra{e_m}\bra{f_k})\hat\rho(\ket{e_n}\ket{f_k})}$。拿$\ket{e_m}\ket{f_k}$这组基算左边的迹，中间再插一次基，${\hat A\otimes1}$不动$\ket{f_k}$，所以

$$
\tr\bigl(\hat\rho\,(\hat A\otimes1)\bigr)=\sum_{m,n}\mel{e_m}{\hat\rho_1}{e_n}\mel{e_n}{\hat A}{e_m}=\tr(\hat\rho_1\hat A) .
$$

设$\hat X$也对每个$\hat A$都满足它。取${\hat A=\ket{e_n}\bra{e_m}}$，就得$\hat X$和$\hat\rho_1$的每个矩阵元都相等。左边没有提到 2 的基，所以换一组基，算出的是同一个$\hat\rho_1$。

（2）取${\hat A=1}$，得${\tr\hat\rho_1=1}$。取${\hat A=\ket\phi\bra\phi}$，$\ket\phi$长度是 1，得到的是${\mel\phi{\hat\rho_1}\phi}$。

它是问「1 是不是$\ket\phi$」时答「是」的概率，是实数，不是负数。对每个$\ket\phi$都是实数，[算符就厄米](lesson:physics.quantum-mechanics.observables#thm-hermitian-expectation)。三条性质都齐了。

只测 1 的$A$，测的是${\hat A\otimes1}$，投影是${\hat P_a\otimes1}$。在（1）里把$\hat A$换成$\hat P_a$，就得到概率。
:::

为什么恰好这样定义：要的是一个只管 1 的密度算符，让 1 上的每个平均都算得对。定理说，这样的只有它。以后就把它叫作 1 的密度算符，1 处在纯态还是:term[混合态]{id="physics.quantum-mechanics.mixed-state"}，也照它来说。

定理只说了测一次。1、2 不再互相作用时，1 上接着变、接着测，也只用$\hat\rho_1$。求部分迹只管 2，只碰 1 的算符可以提到外面：

$$
\tr_2\bigl((\hat X\otimes1)\,\hat\rho\,(\hat Y\otimes1)\bigr)=\hat X\,\hat\rho_1\,\hat Y .
$$

由[概率和平均的定理](lesson:physics.quantum-mechanics.density-matrix#thm-density-average)的（3），两个算符都取$\hat P_a$，再除以$P(a)$，就是 1 测后的密度算符。它只由$\hat\rho_1$定。1 照自己的$\hat H_1$变时，一个取$\hat H_1$、另一个取 1，方程里也只有$\hat\rho_1$。2 自己变，好比换一组基去求和，$\hat\rho_1$不受影响。

边界情况：两边各写各的，${\hat\rho=\hat\rho_a\otimes\hat\rho_b}$，部分迹就把$\hat\rho_a$原样还回来。

拿它看[不能传信息的定理](lesson:physics.quantum-mechanics.composite-systems#thm-no-signalling)。1 上测$A$，2 上测$B$，仪器各管各的。

先要用那一节对:term[复合系统]{id="physics.quantum-mechanics.composite-system"}（composite system）的认定。原话是「两个读数一起记下来，这里就认作对复合系统作的一次测量」。它不是推出来的。

认定以后，1 读到$a$、2 读到$b$，就是这一次测量的一种读数，相配的投影是${\hat P_a\otimes\hat P_b}$。由[概率和平均的定理](lesson:physics.quantum-mechanics.density-matrix#thm-density-average)的（1），它的概率是${\tr\bigl(\hat\rho\,(\hat P_a\otimes\hat P_b)\bigr)}$。

2 的读数不拿来挑选，就对$b$求和。各个$\hat P_b$加起来是 1，得到

$$
\sum_b\tr\bigl(\hat\rho\,(\hat P_a\otimes\hat P_b)\bigr)=\tr\bigl(\hat\rho\,(\hat P_a\otimes1)\bigr)=\tr(\hat\rho_1\hat P_a) .
$$

2 上不测时，1 读到$a$的概率也是它。所以 2 上测不测、测的是哪个量，1 这边都看不出来。这里只算概率，没有用到测后的状态，所以 2 测完被探测器收走也不妨碍。

再看:term[单态]{id="physics.quantum-mechanics.singlet-state"}（singlet state）${\frac1{\sqrt2}(\ket{\uparrow\downarrow}-\ket{\downarrow\uparrow})}$。对 2 求部分迹，交叉的两项乘上${\braket\uparrow\downarrow=0}$，剩下${\hat\rho_1=\frac12}$。单看它的一半，和炉子里的原子一模一样。

::anchor{id="thm-entangled-iff-mixed"}
**定理（一半混不混）**　设系统 1、2 分得清，状态空间都是有限维的，整体处在纯态。那么 1、2 纠缠着，当且仅当$\hat\rho_1$是混合态。

:::proof
**证明**：整体是${\ket a\ket b}$时，${\hat\rho_1=\ket a\bra a}$，是纯态。反过来，设${\hat\rho_1=\ket a\bra a}$，那么问「1 是不是$\ket a$」，必定答「是」。纠缠时做不到这一点，所以没有纠缠。
:::

读法：照量子力学，整体已经知道得不能再全，它的一半却可以什么也说不准。落在球里的另一种来历，就是和别的东西纠缠着。

边界情况：「整体处在纯态」不能丢。一台源抛硬币，放出$\ket{\uparrow\uparrow}$或$\ket{\downarrow\downarrow}$，每一半也都是$\frac12$。可是每次放出的，都是:term[直积态]{id="physics.quantum-mechanics.product-state"}（product state）。

### 路被记下来以后

[纠缠那一节](lesson:physics.quantum-mechanics.entanglement)末尾写过记了路的电子，状态是${\frac1{\sqrt2}(\ket{\psi_1}\ket{R_1}+\ket{\psi_2}\ket{R_2})}$。两种记录正交，条纹就全没。只分得清一部分时，留到了这里。

只问走哪条路。$\ket{\psi_1}$、$\ket{\psi_2}$正交，电子就是一个:term[两能级系统]{id="physics.quantum-mechanics.two-level-system"}。记录器也当作有限维的。对它求:term[部分迹]{id="physics.quantum-mechanics.partial-trace"}，按$\ket{\psi_1}$、$\ket{\psi_2}$的次序写，电子的密度矩阵是

$$
\hat\rho_1=\frac12\begin{pmatrix}1&\braket{R_2}{R_1}\\\braket{R_1}{R_2}&1\end{pmatrix} .
$$

主对角元没有动，两条路仍各占一半。非对角元多乘了一个内积。两种记录完全一样，内积是 1，相干照旧。只分得清一部分，相干就剩下一部分。

一份记录很含糊，也不要紧。设许多个分子接连撞上来，各带走一点消息。它们原来彼此独立，互不作用，各自碰过后的状态只看电子走哪条路。全部记录合起来是一个乘积，内积也就连乘：

$$
\braket{R_1}{R_2}=\prod_j\braket{R_1^{(j)}}{R_2^{(j)}} .
$$

每个因子的大小要是 0.99，几乎什么也没有记下。一万个乘起来，却不到$10^{-43}$。

::anchor{id="def-decoherence"}
系统和周围的东西互相作用，:term[纠缠]{id="physics.quantum-mechanics.entanglement"}起来，系统处在一组正交规范基的不同基矢里时，在周围留下了不同的记录。只看系统，密度矩阵在这组基下的非对角元因此变小，这叫作:term[退相干]{id="physics.quantum-mechanics.decoherence"}（decoherence）。留下记录的那些东西，叫作环境（environment）。

读法：少掉的相干没有毁掉，是散到系统和环境合起来的状态里去了。只看系统，就看不见这一份。

为什么要这个概念：平常的东西总有光照着，有空气碰着。不算上它们，照:term[薛定谔方程]{id="physics.quantum-mechanics.schrodinger-equation"}（Schrödinger equation）得出的干涉，和看到的对不上。

[时间演化那一节](lesson:physics.quantum-mechanics.time-evolution)第 8 题的土卫七就是这样。阳光的:term[光子]{id="physics.quantum-mechanics.photon"}（photon）弹开，记下了它的朝向。两个差得较远的朝向之间，相干早已小到看不见。只看卫星，$\hat\rho$和「朝着某一个，不知道是哪一个」的:term[混合态]{id="physics.quantum-mechanics.mixed-state"}，实际上分不开。

哪一组基，由作用记下了什么来定。光子记的是朝向，变小的就是各个朝向之间的相干。

退相干说到哪里为止，有三件事要分清。

第一，没有说非对角元真的变成了 0。环境有限时，等得够久，内积还能长回来。

设环境是几个两能级系统，第$j$个的内积是$\cos g_jt$，$g_j$是常数。只有一个时，过一阵大小就回到 1。个数多，$g_j$又各不相同，一般就要等得极久，见图。

第二，信号变弱，不都是退相干。[磁场中的自旋](lesson:physics.quantum-mechanics.spin-precession)第 6 题里，各处的磁场不一样，合起来的$\vb r$也越来越短。只看平均的$\hat\rho$，同样是非对角元变小。可是每个:term[自旋]{id="physics.quantum-mechanics.spin"}自己仍是:term[纯态]{id="physics.quantum-mechanics.pure-state"}，没有和谁纠缠。

自旋待在原处，磁场又一直不变时，加一个脉冲就能收拢。那里也说过，一个脉冲叫不回来的，不一定忘了，多加几个，有时又收得拢。要是磁场没有规律，在两个脉冲之间又变了许多次，多加几个也叫不全。能不能叫回来，单看此刻的$\hat\rho$看不出来。

第三，没有回答为什么每次只有一个结果。两种记录正交时，电子的$\hat\rho_1$和抛硬币选一条路的混合完全一样，可是这里没有谁抛过硬币。电子和环境合起来，仍是两项的:term[叠加]{id="physics.quantum-mechanics.superposition"}，哪一项也没有去掉。

所以条纹为什么会变淡，说清了。这一次为什么是这一条路，式子里没有，仍旧靠[测量的那套规则](lesson:physics.quantum-mechanics.measurement#def-collapse)。

### 混得有多厉害

::anchor{id="def-von-neumann-entropy"}
设状态空间是有限维的，$\hat\rho$是:term[密度算符]{id="physics.quantum-mechanics.density-operator"}，:term[本征值]{id="physics.quantum-mechanics.eigenvalue"}是$\lambda_i$，有重复的照重数算。${S_{\mathrm{vN}}=-\kB\sum_i\lambda_i\ln\lambda_i}$叫作:term[冯·诺伊曼熵]{id="physics.quantum-mechanics.von-neumann-entropy"}（von Neumann entropy），${\lambda_i=0}$的项按 0 算，$\kB$是玻尔兹曼常量（Boltzmann constant）。

读法：把$\hat\rho$换成整齐的配法，猜每次放出的是哪一个$\ket{r_i}$，有多难猜。换成$\log_2$，去掉$\kB$，它就是各个$\lambda_i$的[信息熵](lesson:math.probability.entropy#def-information-entropy)（information entropy）。

为什么用本征值，不用源的$p_k$：同一个:term[混合态]{id="physics.quantum-mechanics.mixed-state"}有许多种配法，各有各的$p_k$，测不出是哪一种。本征值却由$\hat\rho$定死。

边界情况在两头。:term[纯态]{id="physics.quantum-mechanics.pure-state"}是 0。$N$维时，由[熵最大的定理](lesson:math.probability.entropy#thm-max-entropy)，最大是$\kB\ln N$，只在${\hat\rho=\frac1N}$时达到。孤立的系统，本征值不变，熵也不变。

熵和纯度是两把尺子。:term[两能级系统]{id="physics.quantum-mechanics.two-level-system"}里，两者都只看$|\vb r|$，哪一个混得更厉害，结论总一样。

维数再大，就可能不一样。例如本征值是 0.7、0.15、0.15 的，和 0.5、0.5、0 的比。照纯度，前一个混得轻些，照熵却混得重些。

炉子里的一个原子，:term[自旋]{id="physics.quantum-mechanics.spin"}的熵是$\kB\ln2$。:term[单态]{id="physics.quantum-mechanics.singlet-state"}更奇怪。整体是纯态，熵是 0。每一半却都是$\kB\ln2$。

平常的事不会这样。一副牌的次序全知道了，上半副的次序也就全知道了。

处在温度$T$的热平衡里，能量是$E_n$的:term[定态]{id="physics.quantum-mechanics.stationary-state"}（stationary state）占的比例正比于$e^{-E_n/\kB T}$。照这个比例配出$\hat\rho$，$S_{\mathrm{vN}}$就是热学的:term[吉布斯熵]{id="physics.thermal-physics.gibbs-entropy"}（Gibbs entropy），见[由配分函数求热力学量](lesson:physics.thermal-physics.partition-function#def-gibbs-entropy)。

## 几何图像

![左边是一个圆，水平的轴标作 x，竖直的轴标作 z。圆的最上端有一个圆点，标着右矢朝上。最右端有一个圆点，标着右矢 x 正。两点之间连着一条虚线，虚线上靠近上端四分之一处有一个圆点，标着例 1。圆心有一个圆点，标着炉子。从最右端到圆心画着一条蓝色的箭头，指向圆心，标着退相干。右边从上到下是三张两行两列的方格表，主对角的格子颜色一样深，都写着 0.5。非对角的格子依次写着 0.5、0.25 和 0，颜色依次变浅，最后一张的这两格是空白](bloch-disc.svg)

左边是布洛赫球过$x$轴、$z$轴的截面。圆周上是:term[纯态]{id="physics.quantum-mechanics.pure-state"}，圆里是:term[混合态]{id="physics.quantum-mechanics.mixed-state"}。两束混在一起，点就落在两者的连线上，靠近多的那一束。

右边三张密度矩阵，用$\ket\uparrow$、$\ket\downarrow$作基，对应蓝箭头的起点、中点和终点。环境记下的要是朝上还是朝下，主对角元就不变，非对角元一点点淡去。

:::anim{component="function-plot"}
range: { x: [0, 20], y: [0, 1.1] }
functions:
  - expr: "abs(cos(x))"
    label: |
      1 个
  - expr: "abs(cos(x)*cos(1.31*x)*cos(0.77*x))"
    label: |
      3 个
  - expr: "abs(cos(x)*cos(1.31*x)*cos(0.77*x)*cos(1.53*x)*cos(0.61*x)*cos(1.17*x)*cos(0.89*x)*cos(1.42*x))"
    label: |
      8 个
:::

横轴是时间，图上写作 x，单位取$\frac1{g_1}$。竖轴是两种记录的内积的大小，也就是相干剩下几成。环境只有 1 个:term[两能级系统]{id="physics.quantum-mechanics.two-level-system"}时，它一次次回到 1。

有 3 个时，最高还回到 0.9 左右。有 8 个时，一落下去，图上就再没有超过 0.1。照这几个$g_j$，要到横轴约 314 处，它才回到 1。

## 例题

### 例 1　掺了两种来源的一束

设想把两束银原子合成一束。$\frac34$来自第一束，:term[自旋]{id="physics.quantum-mechanics.spin"}（spin）都沿$z$轴朝上。$\frac14$来自第二束，都沿$x$轴朝上。每个原子来自哪一束，没有记下来。

（1）求这一束的密度矩阵和:term[布洛赫矢量]{id="physics.quantum-mechanics.bloch-vector"}（Bloch vector）。沿哪个方向测，朝上的最多，占几成？

（2）再放一台理想的分析器，能不能把两种来源分开？

**为什么想到这么做**：$\vb r$按比例平均，一步就得。沿哪个方向最偏，就看$\vb r$指着哪边。分不分得开，要看两个状态正交不正交。

**推导**：（1）两种:term[纯态]{id="physics.quantum-mechanics.pure-state"}（pure state）的布洛赫矢量是$\uv z$和$\uv x$，所以${\vb r=\frac34\uv z+\frac14\uv x}$。写成矩阵，

$$
\hat\rho=\frac34\begin{pmatrix}1&0\\0&0\end{pmatrix}+\frac14\cdot\frac12\begin{pmatrix}1&1\\1&1\end{pmatrix}=\frac18\begin{pmatrix}7&1\\1&1\end{pmatrix} .
$$

$\vb r$的长度是${\frac{\sqrt{10}}4\approx0.791}$，小于 1，是:term[混合态]{id="physics.quantum-mechanics.mixed-state"}（mixed state）。它从$z$轴偏向$x$轴，偏角的正切是$\frac13$，约 18.4 度。沿它测，朝上的占${\frac12(1+0.791)\approx0.895}$。

$\frac34$的原子明明都朝$z$轴，最偏的方向却不在$z$轴上。沿$z$轴测，朝上的只有$0.875$。

（2）不能。两种状态的内积是$\frac1{\sqrt2}$，不正交，[没有哪种测量保证分得清](lesson:physics.quantum-mechanics.measurement#thm-distinguish-states)。

例如沿$z$轴测。读到朝下的，一定来自第二束，它们占全部的$\frac18$。读到朝上的，两束都有。

单拿这一束去测，连「$\frac34$配$\frac14$」也查不出来。另一台源放出的，约$0.895$朝着$\vb r$，其余的正好相反，$\hat\rho$就完全相同。

### 例 2　被光照到的电子

费曼（Richard Feynman）在讲义里设想，双缝后面放一盏灯。电子走过时，把:term[光子]{id="physics.quantum-mechanics.photon"}弹开。看光子从哪边来，就知道电子走了哪条缝。

设电子走第一条、第二条缝时，弹开的一个光子处在$\ket{R_1}$、$\ket{R_2}$里，都已经:term[归一化]{id="physics.quantum-mechanics.normalization"}（normalization）。记${v=\braket{R_1}{R_2}}$，它一般是复数，${|v|\le1}$。电子的两个:term[波函数]{id="physics.quantum-mechanics.wave-function"}（wave function）$\psi_1$、$\psi_2$正交，各占一半。

（1）屏的中央附近，$|\psi_1|$和$|\psi_2|$相等。条纹的对比度（contrast）是最亮和最暗之差除以两者之和。求它。

（2）光的波长比两缝的间隔长，一个光子只能把两条路分清一点，设${|v|=0.80}$。接连弹开$n$个彼此独立的光子，对比度是多少？

**为什么想到这么做**：条纹来自两条路之间的相干。弹开的光子就是记录，它使相干乘上一个内积。

**推导**：（1）位置的概率密度，[纠缠那一节](lesson:physics.quantum-mechanics.entanglement)已经对记录器求和算过，是

$$
\tfrac12|\psi_1|^2+\tfrac12|\psi_2|^2+\Re\bigl(v\,\psi_1^*\psi_2\bigr) .
$$

屏的中央附近，两个大小都记作$|\psi|$。$\psi_1^*\psi_2$的相位记作$\delta$，它随位置变。再记${v=|v|e^{i\beta}}$，密度就是

$$
|\psi|^2\bigl[1+|v|\cos(\delta+\beta)\bigr] .
$$

最亮是$1+|v|$倍，最暗是$1-|v|$倍，所以对比度正好是$|v|$。$v$的相位$\beta$只把整套条纹挪动一点，不使它变淡。

（2）$n$个光子的内积连乘，得$v^n$。对比度是$|v|^n$。1 个剩$0.80$，5 个剩$0.33$，10 个剩$0.11$。

单看哪一个光子，都说不准电子走了哪条缝。个数一多，合起来就差不多说得准了，条纹也就几乎看不见。

1995 年，麻省理工学院的普里查德（David Pritchard）组让钠原子在干涉仪（interferometer）里弹开一个光子。两条路隔得越开，条纹总的来说越淡。2001 年，他们又让原子接连弹开好几个，光子越多越淡。

## 常见误区

- 「:term[混合态]{id="physics.quantum-mechanics.mixed-state"}（mixed state）就是我们不知道。每个原子其实都有自己的:term[右矢]{id="physics.quantum-mechanics.ket"}（ket），只是没有人告诉我们。」

  抛硬币的源是这样。可是:term[单态]{id="physics.quantum-mechanics.singlet-state"}（singlet state）的一半，也处在同样的$\hat\rho$里。照量子力学，整体的右矢已经是最全的写法。要是两半各有自己的右矢，合起来就是:term[直积态]{id="physics.quantum-mechanics.product-state"}（product state），不会是单态。
- 「炉子里出来的原子，朝向乱七八糟。放进一个匀强磁场，照同一个样子转一转，总能把它们转到一边去。」

  ${\hat\rho=\frac12}$和哪个$\hat H$都对易，方程的右边是 0，$\hat\rho$一点也不变。$\vb r$原来是 0，以后总是 0。要让它们朝着一边，得挑掉一部分，像施特恩-格拉赫的磁铁加挡板那样。或者让它们和别的东西作用，把混乱交出去。
