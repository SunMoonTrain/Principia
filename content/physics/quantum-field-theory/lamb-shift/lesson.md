---
id: physics.quantum-field-theory.lamb-shift
title: |
  兰姆移位：第一次对付无穷大
goal: |
  会用二阶微扰算原子放出又收回光子带来的能级移动，说明减去自由电子的同一份以后为什么剩下有限的数，并估出兰姆移位。
prerequisites: [physics.quantum-field-theory.photon-field, physics.quantum-mechanics.fine-structure, physics.quantum-mechanics.aharonov-bohm]
minutes: 100
summary: |
  自由电子也有的一份早在质量里，减掉它，才是能级的移动。
status: reviewed
---

## 这一节要回答的问题

1947 年 6 月初，二十几位物理学家聚在纽约附近的谢尔特岛（Shelter Island）。兰姆（Willis Lamb）带来一个数：氢的 2s 比$2p_{1/2}$高出约一千兆赫。照电子的相对论方程，这个差该是 0。

在场的理论家想到一个解释：原子会放出光子，再自己收回来，能级就该挪动一点。这笔账好多年前就有人算过，每次算出来都是无穷大，所以谁也没有当真。

会一散，贝特（Hans Bethe）上了去通用电气公司的火车。下车时，纸上已经有了一个有限的数。同一笔账，他做了什么别人没做的事？

## 讲解

### 放出来，再收回去

[光子场和自发辐射](lesson:physics.quantum-field-theory.photon-field)留下一句话：原子放出一个光子（photon），再自己收回来，能级会挪动一点。

挪动从哪里来？[微扰论](lesson:physics.quantum-mechanics.perturbation-theory#thm-second-order)里见过。两个状态之间有来往，能量就互相推开。「原子在 2s，没有光子」和「原子在某个 p 态，外加一个光子」之间有来往，所以 2s 的能量要变。

每一种光子都来推一把，推多少都写得出来。难处只在光子的种类没有尽头。

推导用:term[自然单位]{id="physics.quantum-field-theory.natural-units"}（natural units），${\hbar=c=1}$，${\varepsilon_0=\mu_0=1}$，${\alpha=\frac{e^2}{4\pi}}$。要和旧小节对照的式子，两种单位各写一遍。原子核当作不动，电子的质量记作$m$，电荷是$-e$。

### 先换一种写法

后面要拿没有被原子核拴住的电子来比。它的动量有确定的值，位置却散得到处都是，用动量来写最省事。所以光子场那一节的$-\hat{\vb d}\cdot\hat{\boldsymbol{\mathcal E}}$先放下，改从$\hat{\vb p}-q\vb A$出发，写法来自[电磁势与阿哈罗诺夫-玻姆效应](lesson:physics.quantum-mechanics.aharonov-bohm#def-charged-hamiltonian)。

两种写法说的是同一件事，只差一次[规范变换](lesson:physics.quantum-mechanics.aharonov-bohm#thm-gauge-covariance)（gauge transformation）。原子很小，矢势（vector potential）在它里面处处当作$\vb A(0,t)$。取${\chi=-\vb r\cdot\vb A(0,t)}$，矢势就没有了。电势多出${\vb r\cdot\dot{\vb A}=-\vb r\cdot\boldsymbol{\mathcal E}}$，乘上电荷，正是$-\vb d\cdot\boldsymbol{\mathcal E}$。

有一处要当心。光场自己也是算符时，换成$-\hat{\vb d}\cdot\hat{\boldsymbol{\mathcal E}}$会多留下一项，正比于电子位置的平方。算放光的快慢用不到它，算能级却丢不得，丢了会出什么事，见第 5 题。用$\hat{\vb p}-q\vb A$就没有这个麻烦。

现在写出来。用库仑规范（Coulomb gauge），$\hat{\vb p}$和$\vb A$的次序不要紧。${q=-e}$，展开平方，原子和光的作用是

$$
\hat W=\frac em\,\hat{\vb p}\cdot\hat{\vb A}+\frac{e^2}{2m}\hat{\vb A}^2,\qquad \hat{\vb A}=\sum_{\vb k,\lambda}\frac1{\sqrt{2kV}}\,\vb e_{\vb k\lambda}\bigl(\hat a_{\vb k\lambda}+\hat a_{\vb k\lambda}^\dagger\bigr) .
$$

$\hat{\vb A}$取的是原子那里的值。它随时间变，再取负的导数，正好是那一节写出的$\hat{\boldsymbol{\mathcal E}}$。$k$是光子的能量，也是波矢的长度。

### 每一级都一样的一项

先看$\hat{\vb A}^2$。这一项里没有$\hat{\vb p}$，也没有$\hat{\vb r}$。它不认得电子在哪一级。

一个光子也没有时，它的平均是${\frac{e^2}{2m}\sum_{\vb k,\lambda}\frac1{2kV}}$。数一数能量低于$K$的光子，就是${\frac{e^2}{2m}\cdot\frac{K^2}{4\pi^2}}$。$K$越大它越大，没有尽头。

它是什么？电场来回推电子，电子得到速度${\frac{e\vb A}m}$，动能是${\frac12m\cdot\frac{e^2A^2}{m^2}}$，不多不少就是这一项。所以它是电子在:term[真空]{id="physics.quantum-field-theory.vacuum"}（vacuum）里抖动的动能。

2s 的电子、2p 的电子、飞在外面的电子，这份动能都一样大。能量量得到的只有差，它在每一个差里都抵消。所以这个无穷大可以放心丢开。

### 要紧的一项

剩下${\frac em\hat{\vb p}\cdot\hat{\vb A}}$。它一次添上或取走一个光子，所以一阶的平均是 0，要算到二阶。

::anchor{id="thm-emission-absorption-shift"}
**定理（放出又收回的移动）**　一个电子在不随时间变的势能里，原子核不动，电子的速率远小于光速，$\ket n$是归一化的定态（stationary state），能量是$E_n$，四周没有光子，能量和它相同的别的定态要是有，全部光子的来往加起来，不把$\ket n$变成它们。电子和光的作用合乎电偶极近似（electric dipole approximation），只算到$e^2$，只计能量低于$K$的光子，丢开各级都一样的$\hat{\vb A}^2$一项。那么$E_n$移动${\delta E_n=-\frac{2\alpha}{3\pi m^2}\sum_{n'}|\vb p_{n'n}|^2\int_0^K\frac{k\,\dd k}{E_{n'}-E_n+k}}$，${\vb p_{n'n}=\mel{n'}{\hat{\vb p}}n}$，求和取遍电子的全部定态，分母经过 0 时，在那一点两边挖去一样宽的一小段，再让它缩到 0。补回单位，$m^2$换成$m^2c^2$，$k$仍是光子的能量。

:::proof
**证明**：第一步，只看一种光子$(\vb k,\lambda)$。从「$\ket n$，没有光子」到「$\ket{n'}$，一个光子」，矩阵元（matrix element）是${\frac em\cdot\frac1{\sqrt{2kV}}\,\vb p_{n'n}\cdot\vb e_{\vb k\lambda}}$。后一个状态的能量高出${E_{n'}-E_n+k}$。照[二阶的公式](lesson:physics.quantum-mechanics.perturbation-theory#thm-second-order)，它给出

$$
-\frac{e^2}{m^2}\cdot\frac1{2kV}\cdot\frac{|\vb p_{n'n}\cdot\vb e_{\vb k\lambda}|^2}{E_{n'}-E_n+k} .
$$

第二步，加起方向和偏振。[自发辐射的速率](lesson:physics.quantum-field-theory.photon-field#thm-spontaneous-emission)那里做过同样的事：两种偏振相加，再对方向取平均，留下${\frac23|\vb p_{n'n}|^2}$。

第三步，加起光子的能量。$k$到${k+\dd k}$之间，每种偏振有${\frac{V\cdot4\pi k^2\dd k}{(2\pi)^3}}$个模式。体积约掉，前面的系数是

$$
\frac{e^2}{m^2}\cdot\frac1{2k}\cdot\frac23\cdot\frac{4\pi k^2}{(2\pi)^3}=\frac{e^2k}{6\pi^2m^2}=\frac{2\alpha k}{3\pi m^2} .
$$

对$n'$求和，就是要证的。
:::

读法：放出去再收回来，每一种高能的光子都把能级往下压一点。动量的矩阵元越大，压得越狠。

能量和$E_n$相同的别的状态，有两处要查。先看求和里的分母。${\comm{\hat H_0}{\hat{\vb r}}=-\frac im\hat{\vb p}}$，$\hat H_0$是没有光时电子的能量，所以${\vb p_{n'n}=im(E_{n'}-E_n)\vb r_{n'n}}$。两级一样高，矩阵元就是 0。

再看放出又收回以后，会不会落到另一个一样高的状态上。氢的 2s 和 2p 就一样高，这一处躲不过去。各个方向、两种偏振都加起来以后，这份作用不偏向哪个方向，所以不改变电子的角动量。

不计自旋时，氢的同一个$n$里，按$l$、$m$分开的定态，角动量各不相同，彼此就不来往。定理可以对它们一个一个地用。把 2s 和 2p 叠加起来的状态，能量也一样，却不合条件。

边界情况：$\ket{n'}$比$\ket n$低时，分母会经过 0。那里光子的能量正好等于两级之差，是真的放得出去的那种光子。挖掉的这一点管的是寿命，留下的两边管的是移动。

现在看它有多大。$k$很大时，分母里的能级差不要紧，被积的函数趋于 1。积分就像$K$一样涨，没有尽头。

就算在${K=m}$处停下，它也约有${\frac{4\alpha}{3\pi}|E_n|}$。对 2s，这是两百五十万兆赫，方向还是往下。兰姆量到的，是往上约一千兆赫。

1930 年，奥本海默（Robert Oppenheimer）算谱线的位置，算到的就是这种无穷大。此后十几年，这笔账一直停在这里。

### 没有原子时，也有这一份

毛病不在算错，在于没有问一句：这份能量，是原子才有的吗？

把原子核拿走，只留一个电子，动量是$\vb p$。它也会放出光子再收回来。照电偶极近似，光子带走的动量不计，电子的状态不变。求和里只剩它自己这一项，分母只剩$k$：

$$
\delta E=-\frac{2\alpha}{3\pi m^2}\,p^2\int_0^K\frac{k\,\dd k}k=-\frac{2\alpha K}{3\pi m^2}\,p^2 .
$$

它正比于$p^2$，和动能一个样子。把两样合起来。动能里原来写的质量记作$m_0$，那么

$$
\frac{p^2}{2m_0}-\frac{2\alpha K}{3\pi m^2}\,p^2\approx\frac{p^2}{2(m_0+\delta m)},\qquad \delta m=\frac{4\alpha K}{3\pi} .
$$

一个电子放在面前，推一推，量它多难推动。量到的是$m_0$，还是${m_0+\delta m}$？

只能是后一个。没有人能把电子的电荷关掉，再推一次。从汤姆孙（J. J. Thomson）量阴极射线起，手册上的电子质量就已经把$\delta m$算在里面了。

::anchor{id="def-mass-renormalization"}
带电的粒子和电磁场不断来往，能量随动量的变法跟着改，就像质量多了一份$\delta m$。把$\delta m$和式子里原来写的质量$m_0$并在一起，认作量到的质量$m$，以后的式子一律改用$m$写，叫作:term[质量重整化]{id="physics.quantum-field-theory.mass-renormalization"}（mass renormalization）。

读法：不是把那一份抹掉，是承认它早已在秤上。

为什么要这样做：$m_0$和$\delta m$从来不单独露面，露面的只有它们的和。式子里写着量不到的数，就没法和实验比。

边界情况：$K$取一个有限的数时，$\delta m$也有限，这一步照样得做。所以它不是专为对付无穷大想出来的，它改的是一笔记了两次的账。

[产生与湮灭算符](lesson:physics.quantum-mechanics.second-quantization)第 7 题问过，电子自己推自己的那一份怎样对付。调一调算符的次序，去不掉它。现在有了答案：去不掉，也不用去掉。

这个主意是克喇末（Hendrik Kramers）在谢尔特岛讲的，他只在简单的模型上试过。贝特把它用到了真的氢原子上。

照[卡西米尔力](lesson:physics.quantum-field-theory.casimir-effect)那一节的格式，减以前先写三行：

| 先问三句 | 这一次的回答 |
| --- | --- |
| 减掉的是什么 | 电子不在原子里时也有的那一份，它的样子是$\delta m$ |
| 谁量过它 | 没有人单独量过。每次量电子的质量，它都在里面 |
| 剩下的和什么比 | 电子被拴住和没有被拴住之差，它把能级挪动多少 |

第二行还是要害。原子的能级公式里，用的一直是量到的$m$。再把$\delta m$的作用算一遍，就是同一份账记了两次。

有人会说，量到的反正是两级之差，让这一份自己抵消不就行了？它正比于平均动能。两级的平均动能一样大，它真会抵消，不一样大就不会，例如 1s 和 2s 之差。

所以要在质量上改，不能靠挑两级来躲。兰姆量的那两级巧不巧，留给第 2 题。

### 减完，还剩什么

先拿几种光子试一试。假装 2s 放出光子时只有一个去处，比它高$242\,\mathrm{eV}$。定理里，每种光子出的一份正比于${\frac k{E_{n'}-E_n+k}}$。没有原子核时，分母只剩$k$，这个数总是 1：

| 光子的能量 | 拴在原子里 | 没有拴住 | 相差 |
| --- | --- | --- | --- |
| $24\,\mathrm{eV}$ | 0.09 | 1 | 0.91 |
| $242\,\mathrm{eV}$ | 0.50 | 1 | 0.50 |
| $2.4\,\mathrm{keV}$ | 0.91 | 1 | 0.09 |
| $24\,\mathrm{keV}$ | 0.99 | 1 | 0.01 |

光子的能量越高，拴不拴越没有分别。惹出无穷大的正是高能的光子，而它们几乎认不出电子是在原子里，还是在外面。所以减掉以后，剩下的就小得多了。

往哪边移，表里也看得出来。每种光子都把 2s 往下压，可是每一行里，拴着的都比没有拴住的压得少。没有拴住的那一份已经算在质量里，拿它作准，2s 就是升高的。

现在老老实实算。原子里的电子，原来的能量是${\frac{\hat{\vb p}^2}{2m_0}+V}$。换成量到的$m$，

$$
\frac{\hat{\vb p}^2}{2m_0}\approx\frac{\hat{\vb p}^2}{2m}+\frac{\delta m}{2m^2}\,\hat{\vb p}^2 .
$$

前一项并进平常的原子。后一项是多出来的，正的，要和$\delta E_n$放在一起。它在$\ket n$里的平均，用${\expval{\hat{\vb p}^2}=\sum_{n'}|\vb p_{n'n}|^2}$写开，就是${\frac{2\alpha}{3\pi m^2}\sum_{n'}|\vb p_{n'n}|^2\int_0^K\dd k}$。

记${\Delta=E_{n'}-E_n}$。两样相加，每个$n'$剩下

$$
\int_0^K\Bigl(1-\frac k{\Delta+k}\Bigr)\dd k=\Delta\int_0^K\frac{\dd k}{\Delta+k}\approx\Delta\ln\frac K{|\Delta|} .
$$

$K$远大于$|\Delta|$时，最后一步才成立。$\Delta$是负的，照定理里那样挖去一小段，得到的也是它。

随$K$直线上涨的一份没有了，只剩一个对数。对数涨得极慢：$K$变为 10 倍，它只多 2.3。

::anchor{id="def-average-excitation-energy"}
对$\ket n$，把各个能级差$|\Delta|$的对数，照权重$|\vb p_{n'n}|^2\Delta$取平均（${\Delta=0}$的权重是 0，不计），得到的数写成$\ln\bar E_n$。权重加起来不是 0 时，$\bar E_n$叫作$\ket n$的平均激发能（average excitation energy）。

读法：电子放出光子时，会跳到各种各样的状态上去。$\bar E_n$说的是，这些状态合起来大约有多高。

为什么取对数的平均：要加的是$\Delta\ln\frac K{|\Delta|}$，这样定义，求和就写成权重的总和乘$\ln\frac K{\bar E_n}$，一点也不少。

边界情况：氢的 p 态，权重有正有负，加起来正好是 0，$\bar E_n$就没有意义。那时只能把求和老老实实算出来。

权重的总和，两次对易子就能算出。

::anchor{id="thm-momentum-sum-rule"}
**定理（权重的总和）**　电子在库仑势能（Coulomb potential energy）${V=-\frac{Z\alpha}r}$里，原子核是不动的点电荷，$\ket n$是归一化的定态，波函数是$\psi$。那么${\sum_{n'}|\vb p_{n'n}|^2(E_{n'}-E_n)=2\pi Z\alpha\,|\psi(0)|^2}$。

:::proof
**证明**：把$\hat p_x$和$\hat H_0$的两次对易子（commutator）展开，

$$
\comm{\hat p_x}{\comm{\hat H_0}{\hat p_x}}=2\hat p_x\hat H_0\hat p_x-\hat p_x^2\hat H_0-\hat H_0\hat p_x^2 .
$$

在$\ket n$里取平均。后两项各给出$E_n\expval{\hat p_x^2}$，第一项插进全部定态，合起来是${2\sum_{n'}|(\hat p_x)_{n'n}|^2(E_{n'}-E_n)}$。

另一边直接算。动能和$\hat p_x$对易，${\comm V{\hat p_x}=i\pdv Vx}$。再对易一次，得$\pdv{^2V}{x^2}$。

三个方向加起来，右边是$\expval{\nabla^2V}$，左边是要求的总和的 2 倍。点电荷的势满足[${\nabla^2\frac1r=-4\pi\delta^3(\vb r)}$](lesson:math.vector-calculus.delta-3d)，所以${\nabla^2V=4\pi Z\alpha\,\delta^3(\vb r)}$，平均是${4\pi Z\alpha|\psi(0)|^2}$。除以 2 就是结论。
:::

读法：这一整串求和，只问电子在不在原子核那里。

[${l\ge1}$时${\psi(0)=0}$](lesson:physics.quantum-mechanics.hydrogen-wavefunctions#thm-inside-nucleus)，总和是 0。s 态的${|\psi(0)|^2=\frac{(Z\alpha m)^3}{\pi n^3}}$，就是[精细结构](lesson:physics.quantum-mechanics.fine-structure#thm-darwin-term)那里用过的数。代进去，全部推导就收在一个式子里。

::anchor{id="thm-bethe-formula"}
**定理（贝特的式子）**　电子在不动的点电荷$Ze$的库仑场里，${Z\alpha\ll1}$，照非相对论的式子算，和光的作用合乎电偶极近似，质量取量到的$m$，各级都一样的一项丢开。只算到$e^2$，只计能量低于$K$的光子，$K$远大于原子的能级差。那么 s 态的能级移动约是${\Delta E_n=\frac{4\alpha(Z\alpha)^4m}{3\pi n^3}\ln\frac K{\bar E_n}}$，$\bar E_n$是平均激发能，${l\ge1}$时，移动几乎不随$K$变。补回单位，$m$换成$mc^2$。

读法：${K>\bar E_n}$时，s 态升高。别的状态，积到哪里几乎不要紧。

「约」和「几乎」都来自${\ln\frac K{|\Delta|}}$那一步，$K$比能级差大得越多，越准。

${l\ge1}$还剩什么？权重有正有负，对数又不全一样大，抵消得不干净。氢的 2p 算出来只有约 4 兆赫。所以 2s 和 2p 不再一样高。

### 积到哪里为止

对数里还有$K$。让它趋于无穷，答案仍是无穷大，只是慢得多。贝特要在这里做一个判断。

他的判断是：积到电子的静能$mc^2$就停。光子的能量到了这里，把它放出去，停着的电子会被弹到光速的七成。非相对论的式子早就不能用了。

再往上怎样，他当时没有算，只有一条线索。1934 年起已经知道，照相对论算自由电子，那一份本来就只是对数发散，不是直线上涨。减一次能去掉一层，那么相对论的那一段减完以后，就该是有限的，只在对数旁边添上一个 1 上下的数。

这是合理的猜测，不是推导。后来别人用相对论的理论算了，猜对了。

推导里还有一处要交代。光子的能量超过几千电子伏，波长就比原子短，电偶极近似照字面不成立，光子带走的动量也不该略去。贝特在论文里说，这样的改动没有实质的影响。

这里不推，只说个大概。光子带走动量$k$，电子就往后退，退的动能约是$\frac{k^2}{2m}$。它只有光子能量的$\frac k{2m}$，要到$k$接近$m$才要紧，那里本来就该停了。

### 另一幅画：抹匀

式子有了，可是为什么偏偏是 s 态，又为什么往上？1948 年，韦尔顿（Theodore Welton）给了一幅一眼看得懂的画。

:term[真空]{id="physics.quantum-field-theory.vacuum"}里电场的平均是 0，平方的平均不是 0。电子被它推来推去，一直在抖。原子核拉它的力，就不再出自一个点上的势能，要在抖动的范围里取平均。

抖多大？把离开平均位置的位移记作$\boldsymbol\xi$。电子当作没有被拴住，${m\ddot{\boldsymbol\xi}=-e\boldsymbol{\mathcal E}}$，所以角频率是$k$的一份，位移是${\frac{e\boldsymbol{\mathcal E}}{mk^2}}$。

每个模式的电场平方，平均是$\frac k{2V}$。两种偏振、全部方向加起来，

$$
\expval{\xi^2}=2\int\frac{V\cdot4\pi k^2\dd k}{(2\pi)^3}\cdot\frac{e^2}{m^2k^4}\cdot\frac k{2V}=\frac{2\alpha}{\pi m^2}\int\frac{\dd k}k .
$$

又是一个对数，两头都要有界线。能量太低的光子，电场变得比电子绕一圈还慢。原子核拉着电子，这样慢的推法只能把它推偏一点点，它荡不开。能量高到$m$，相对论接手。

所以下界在$\bar E_n$上下，上界是$m$，积分就是那个$\ln\frac m{\bar E_n}$。

能级抬高多少？[达尔文项](lesson:physics.quantum-mechanics.fine-structure#thm-darwin-term)那里算过，势能在半径$b$的球面上取平均，能级抬高${\frac{2\pi}3Z\alpha\,b^2|\psi(0)|^2}$。抖动朝各个方向一样多，把$b^2$换成$\expval{\xi^2}$就行：

$$
\frac{2\pi}3Z\alpha\,|\psi(0)|^2\cdot\frac{2\alpha}{\pi m^2}\ln\frac m{\bar E_n}=\frac{4Z\alpha^2}{3m^2}|\psi(0)|^2\ln\frac m{\bar E_n} .
$$

把$|\psi(0)|^2$代进去，和${K=m}$时贝特的式子一模一样。

[卡西米尔力](lesson:physics.quantum-field-theory.casimir-effect)那一节说，处处一样的抖动对原子没有力，却照样能把能级挪动，各级挪得不一样多。道理就在这里。抖动处处一样，势能却不是处处一样弯。

在原子核跟前，势能是一个尖尖的坑，一抹匀，坑底就浅了。s 态的电子去得了那里，能量就升高。p 态的电子几乎不去，也就几乎不动。

这幅画不是另一个证明。两头的界线是照贝特的结果放上去的，画自己说不出$\bar E_n$是多少。[光子场那一节](lesson:physics.quantum-field-theory.photon-field)第 8 题也说过，功劳怎样分给真空的抖动，分法不只一种。

### 没有算的，和运气

把后来算清楚的几份并排放着，对象是氢的 2s 和$2p_{1/2}$之差。除了头一行，这里都只列结果，不推：

| 哪一份 | 兆赫 |
| --- | --- |
| 贝特的式子，${K=mc^2}$，$\bar E$取今天的$16.6$个里德伯（Rydberg） | $+1047$ |
| 减去 2p 照同一个算法的移动 | $-4$ |
| 高能的一段照相对论算，再和低能的一段接好 | $-32$ |
| 电子的磁矩比${g=2}$的多出一点 | $+68$ |
| :term[真空]{id="physics.quantum-field-theory.vacuum"}里的正负电子对把电荷遮住一点 | $-27$ |
| 合计 | $+1052$ |

兰姆后来量到$1057.8$，剩下的 6 兆赫来自更高的阶，还有质子的质量和大小。

磁矩的$+68$是两级合起来的：2s 升高约 51，$2p_{1/2}$自己降低约 17。所以$2p_{1/2}$照贝特的算法升 4 兆赫，全算上却是往下走的。

看第三到第五行。贝特没有算的这三份，每一份都有几十兆赫，加起来却只有 9。所以他和实验靠得这样近，有几分是运气。式子的主要部分是对的，运气只管最后那百分之几。

电子磁矩的那一份见[反常磁矩](lesson:physics.quantum-field-theory.anomalous-moment)，把电荷遮住的那一份见[圈图、重整化和跑动的电荷](lesson:physics.quantum-field-theory.vacuum-polarization)。把高低两段接起来的那一行，当年两边算出了两个数，见第 4 题。

火车上的几个小时改变了什么？贝特在论文里说，这份移动在当时的各种理论里都是无穷大，所以一直没有人理会。从他起，大家知道它算得出数来，只要先分清哪些量是量得到的。

## 几何图像

![一条横轴是光子的能量，从 1 电子伏到一千万电子伏，每一格是上一格的 10 倍。蓝色的曲线在左边贴着横轴，从几十电子伏起往上升，过了几千电子伏就变平，一直平到电子的静能处，被一条竖的虚线截断。曲线下面涂成浅蓝色。左边写着电子被拴着，这样慢的光推不开它，中间写着每一格出的力一样多，右边写着相对论接手，这里不算](photon-energies.svg)

减完以后，能量不同的光子各出多少力。这里把各种激发并成一个，都当作$17.8$个里德伯高。横轴照对数刻，浅蓝色的面积就正比于$\ln\frac K{\bar E}$。没有减的时候，每往右一格，力就变为 10 倍，全图只看得见最右边一根柱子。

![横轴是电子到原子核的距离，到 300 飞米。纵向往下是势能的深度，到 60 千电子伏以下。灰色的虚线靠近原子核时一直往下掉，标着一点上的势能。蓝色的实线在原子核处停在约 27 千电子伏，标着抖动抹匀以后，坑底变浅了。两条线在远处合在一起。下面一段横线标出电子抖动的幅度，约 73 飞米](smeared-potential.svg)

韦尔顿的画。抖动的大小照例 2 取，形状当作钟形。整张图只有玻尔半径（Bohr radius）的一百八十分之一宽。变浅的地方小得可怜，可是 2s 的电子在这里有份，2p 的几乎没有。

## 例题

### 例 1　照贝特的数走一遍

贝特请人把氢的 2s 的平均激发能算了出来，是$17.8$个里德伯。他在论文里说，这个数高得惊人。

（1）照他的数，2s 升高多少兆赫？

（2）要是忘了减掉$\delta m$那一份，只在${K=mc^2}$处一刀切断，会得到多少？

取${\alpha=\frac1{137.0}}$，${mc^2=5.110\times10^5\,\mathrm{eV}}$。1 个里德伯是$13.61\,\mathrm{eV}$，${h=4.136\times10^{-15}\,\mathrm{eV\cdot s}}$。

**为什么想到这么做**：式子分成两块。前面是一个只含$\alpha$、$m$、$n$的能量，定下大小的尺度。后面是一个对数，只要知道两个能量之比。

**推导**：（1）前一块，${n=2}$，${Z=1}$：

$$
\frac{4\alpha^5mc^2}{3\pi\cdot8}=\frac{4\times2.072\times10^{-11}\times5.110\times10^5\,\mathrm{eV}}{75.40}\approx5.62\times10^{-7}\,\mathrm{eV} .
$$

除以$h$，约是$135.8\,\mathrm{MHz}$。$\alpha$取得更准时是$135.6\,\mathrm{MHz}$，下面用这个数。

后一块，${\bar E=17.8\times13.61\,\mathrm{eV}\approx242\,\mathrm{eV}}$，

$$
\ln\frac{5.110\times10^5}{242}\approx7.65 .
$$

相乘，${135.6\times7.65\approx1037\,\mathrm{MHz}}$。贝特写的是 1040 兆赫。当时量到的约是一千兆赫，后来更准的值是$1057.8\,\mathrm{MHz}$，差不到百分之二。

他在火车上还没有$17.8$这个数，只估出一千兆赫上下，也拿不准有没有错一个因子 2。到了通用电气的图书馆，他翻开海特勒（Walter Heitler）讲辐射的书核对，才放了心。$17.8$是后来请人用数值算出来的。

（2）没有减的那一份，$k$比能级差大得多时，约是${-\frac{2\alpha K}{3\pi m^2}\expval{\hat{\vb p}^2}}$。${\frac{\expval{\hat{\vb p}^2}}{2m}}$是平均动能，等于$|E_2|$，也就是$3.40\,\mathrm{eV}$。所以

$$
-\frac{4\alpha}{3\pi}|E_2|\approx-0.0031\times3.40\,\mathrm{eV}\approx-0.0105\,\mathrm{eV},
$$

折成频率，约是$-2.5\times10^6\,\mathrm{MHz}$。

它是真的移动的两千五百倍，正负号还相反。所以无穷大不是靠切断解决的。先认出它的绝大部分早已算在质量里，才轮得到问切在哪里。

### 例 2　电子抖多大

照韦尔顿的画，（1）氢的 2s 电子抖动的幅度是多少？和原子、和质子比一比。（2）达尔文项也是一次「抹匀」，那里的半径取${0.87\,\bar\lambda}$，${\bar\lambda=386\,\mathrm{fm}}$是:term[约化康普顿波长]{id="physics.quantum-field-theory.reduced-compton-wavelength"}（reduced Compton wavelength），它把 2s 抬高$21.9\,\mathrm{GHz}$。用它估出兰姆移位。

**为什么想到这么做**：两次抹匀用的是同一个原子、同一个$|\psi(0)|^2$。抬高多少，都正比于抖动的平方。拿一次去量另一次，别的数全部不用。

**推导**：（1）对数仍取$7.65$。补回单位，

$$
\sqrt{\expval{\xi^2}}=\bar\lambda\sqrt{\frac{2\alpha}\pi\times7.65}\approx386\,\mathrm{fm}\times0.189\approx73\,\mathrm{fm} .
$$

玻尔半径是$5.29\times10^4\,\mathrm{fm}$，约是它的 730 倍。质子的半径约$0.84\,\mathrm{fm}$，它是质子的近九十倍。

（2）两次抖动的平方之比是${\bigl(\frac{0.189}{0.87}\bigr)^2\approx0.047}$，所以

$$
0.047\times21.9\,\mathrm{GHz}\approx1.0\,\mathrm{GHz} .
$$

就是那一千兆赫。

在原子的尺度上，这点抖动什么也看不出来。可是比起质子，它大得多，足够把那个尖尖的坑磨钝。能看见它，全靠 s 态的电子肯去坑底。

## 常见误区

- 「:term[真空]{id="physics.quantum-field-theory.vacuum"}里飞着许多光子，撞得电子发抖。」推导从头到尾，四周一个光子也没有。放出又收回的那个光子，是二阶的求和里的一项。原子待在最低一级时，它从不飞到远处，也不会让探测器响一下。
- 「减完以后，式子里的质量就换成了没有电磁场时的质量。」正好反过来。留在式子里的$m$是量到的，电磁场的那一份在里面。丢掉不用的是$m_0$，没有人知道它是多少。
- 「减法只为了去掉无穷大，结果有限时就不用减。」把$K$停在一个有限的数上，例 1 第（2）问的答案是有限的，照样错得离谱。要减，是因为那一份已经记过账。
