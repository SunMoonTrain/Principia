---
id: physics.quantum-mechanics.radiative-transitions
title: |
  原子的辐射跃迁与选择定则
goal: |
  会用爱因斯坦系数描述自发辐射和受激辐射，并推出电偶极跃迁的选择定则。
prerequisites: [physics.quantum-mechanics.fermi-golden-rule, physics.quantum-mechanics.hydrogen-wavefunctions, physics.thermal-physics.blackbody-radiation, physics.electromagnetism.dipole-radiation]
minutes: 135
summary: |
  自发辐射的速率正比于$\omega^3|\vb d_{21}|^2$；中心势里，电偶极跃迁要$\Delta l=\pm1$。
status: reviewed
---

## 这一节要回答的问题

氢原子的 2s 和 2p 能量几乎一样，都在 1s 上面$10.2\,\mathrm{eV}$。处在 2p 的原子，平均只过$1.6\,\mathrm{ns}$就放出一个:term[光子]{id="physics.quantum-mechanics.photon"}（photon），落到 1s。这个数从哪里来？

处在 2s 的原子，孤零零地放着，却能待约$0.12\,\mathrm s$，是 2p 的将近八千万倍。两者一样高，下面又都空着 1s，为什么 2s 偏偏落不下去？

## 讲解

### 光怎样推一个原子

氢原子从 2p 落到 1s，放出的光波长是$122\,\mathrm{nm}$。拿这样的光去照 1s 的氢原子，它也会升到 2p。2p 的:term[电子云]{id="physics.quantum-mechanics.electron-cloud"}（electron cloud）不过零点几纳米宽，只有波长的几百分之一。所以在同一时刻，整个原子里的电场几乎处处一样。

电场均匀时，它对原子的作用很简单。电子带$-e$，原子核带$+e$，两者的势能合起来，[只看电子相对核的位置](lesson:physics.quantum-mechanics.central-potentials)（那一节第 5 题）。写成矢量，它是$-\hat{\vb d}\cdot\boldsymbol{\mathcal E}$，${\hat{\vb d}=-e\hat{\vb r}}$是原子的电偶极矩（electric dipole moment）。电磁学里它写作$\vb p$，这里$\vb p$要留给动量。

::anchor{id="def-electric-dipole-approximation"}
设光的波长比原子大得多，原子里的电子又比光慢得多，原子核处的电场是$\boldsymbol{\mathcal E}(t)$。把光对原子的作用写成${\hat W(t)=-\hat{\vb d}\cdot\boldsymbol{\mathcal E}(t)}$，别的都略去，叫作:term[电偶极近似]{id="physics.quantum-mechanics.electric-dipole-approximation"}（electric dipole approximation）。$\hat{\vb d}$是原子的电偶极矩:term[算符]{id="physics.quantum-mechanics.operator"}（operator）：每个电子的位置从原子核量起，乘上$-e$，再加起来。

读法：原子太小，觉察不到光是一列波，只觉得有一个均匀的电场在晃。

为什么可以这样：略去的有两样。

- 电场在原子里并不完全均匀，相对的差别约是$2\pi$乘原子的大小，再除以波长。
- 光还有磁场。磁场的力和电场的力之比，约是电子的速率除以光速。

氢的这条线上，两样都不到百分之二。它们单独引起:term[跃迁]{id="physics.quantum-mechanics.transition"}（transition）时，概率还要取平方，只剩几千分之一以下。

边界情况：波长短到和电子云差不多，电场在原子里就有正有负，不能这样写。拿 X 射线去照外层的电子，就是这样。

电场的方向也管事。电场沿$z$轴时，$\hat W$里只有$\hat z$。[三维盒子](lesson:physics.quantum-mechanics.three-dimensional-box#thm-box-levels)的:term[波函数]{id="physics.quantum-mechanics.wave-function"}（wave function）是三个方向各一个因子相乘，$\hat z$只碰其中一个，另两个方向照旧正交。所以光只能改变编号$n_z$，那一节第 7 题当作已知的，就是这一条。

### 频率连成一片，才有速率

拿单一频率的光去照，[概率会来回变](lesson:physics.quantum-mechanics.time-dependent-perturbation#thm-rabi)，说不上单位时间里有多少。灯、炉膛、太阳的光不是这样，它们的频率连成一片。

[黄金规则](lesson:physics.quantum-mechanics.fermi-golden-rule#thm-golden-rule)也从连成一片的能量里得到速率。那里很密的是末态。这里上下各只有一个状态，密的是光的频率。那条定理管不到，要自己对频率求和，道理却相通。

把原子核处的电场写成许多份相加，

$$
\boldsymbol{\mathcal E}(t)=\sum_j\mathcal E_j\,\vb e_j\cos(\omega_jt+\varphi_j) .
$$

第$j$份的角频率是$\omega_j$，振幅是$\mathcal E_j$。$\vb e_j$是单位矢量，说它沿哪个方向振动。

热的东西发出的光，来自许多互不相干的原子，各份的相位$\varphi_j$没有关联。频率不同、方向不同、偏振（polarization）不同的，步调都互不相关。这一条和「连成一片」同样要紧。

::anchor{id="thm-absorption-rate"}
**定理（照光时:term[跃迁]{id="physics.quantum-mechanics.transition"}的速率）**　设$\ket1$、$\ket2$是没有光时的两个:term[本征态]{id="physics.quantum-mechanics.eigenstate"}（eigenstate），已经:term[归一化]{id="physics.quantum-mechanics.normalization"}（normalization），互相正交，${E_2-E_1=\hbar\omega_{21}>0}$，${\vb d_{21}=\mel2{\hat{\vb d}}1}$，$|\vb d_{21}|^2$是它三个分量的模的平方之和。从${t=0}$起照上很弱的光，合乎:term[电偶极近似]{id="physics.quantum-mechanics.electric-dipole-approximation"}，频率连成一片，朝各个方向、各种偏振一样多，频率、方向或偏振不同的各份相位互不相关，每单位体积里角频率在$\omega$到${\omega+\dd\omega}$之间的能量是$u_\omega(\omega)\,\dd\omega$。又设${\omega_{21}t\gg1}$，不论从$\ket1$还是$\ket2$出发，离开原来状态的总概率都远小于 1，在$\omega_{21}$两边比$\frac{2\pi}t$宽得多的范围里$u_\omega$几乎不变，更远处平均起来也不大很多倍。那么算到一阶，对各种相位取平均，从$\ket1$到$\ket2$的:term[跃迁概率]{id="physics.quantum-mechanics.transition-probability"}（transition probability）约是$Rt$，${R=\frac\pi{3\varepsilon_0\hbar^2}\,|\vb d_{21}|^2\,u_\omega(\omega_{21})}$，从$\ket2$出发到$\ket1$的也约是$Rt$，$R$相同。

:::proof
**证明思路**：第一步，只看一份光。用[一阶公式](lesson:physics.quantum-mechanics.time-dependent-perturbation#thm-first-order-transition)，:term[矩阵元]{id="physics.quantum-mechanics.matrix-element"}（matrix element）是${-(\vb d_{21}\cdot\vb e_j)\,\mathcal E_j\cos(\omega_jt+\varphi_j)}$。把余弦拆成转向相反的两半，只留合拍的一半，这是[旋转波近似](lesson:physics.quantum-mechanics.time-dependent-perturbation#def-rotating-wave)（rotating-wave approximation）。

它要两个条件。一是${|\vb d_{21}\cdot\vb e_j|\,\mathcal E_j\ll\hbar\omega_{21}}$，光很弱时成立。二是失谐${\delta_j=\omega_j-\omega_{21}}$的大小远小于$\omega_{21}$。后面会看到，管事的只是${|\delta_j|}$在$\frac{2\pi}t$上下的各份，${\omega_{21}t\gg1}$就保证了它。

于是这一份送给$\ket2$的系数是

$$
c^{(j)}=\frac i{2\hbar}\,(\vb d_{21}\cdot\vb e_j)\,\mathcal E_j\,e^{-i\varphi_j}\int_0^te^{-i\delta_jt'}\,\dd t' .
$$

这里没有直接引用那条公式的定理。它要${\frac{Kt}\hbar\ll1}$，$K$不小于每一行的$|W_{mn}|$之和，得拿各种频率合起来的电场去估。照得稍久，这一条就不成立了。

和[黄金规则](lesson:physics.quantum-mechanics.fermi-golden-rule#thm-golden-rule)里一样，换一个理由。离开的总概率一直远小于 1，原来那个状态的系数，大小就一直接近 1，可以当作常数。这样只说明前后合得上，还不是严格的证明。

这个系数的相位会慢慢多转一点，等于把$\omega_{21}$挪动一点点。光很弱时挪得极少，$u_\omega$在那里又几乎不变，可以不计。从$\ket2$离开的总概率也远小于 1，所以已经到了$\ket2$的几乎都还在。绕道别的状态才到$\ket2$的，要算到更高的阶，这里不计。

第二步，把各份加起来，再取模的平方。除了各份自己的$|c^{(j)}|^2$，还有两两相乘的项，每一项都带着因子$e^{-i(\varphi_j-\varphi_k)}$。相位互不相关，它的平均是 0。所以加的是概率，不是振幅：

$$
P=\sum_j\frac{|\vb d_{21}\cdot\vb e_j|^2\,\mathcal E_j^2}{4\hbar^2}\cdot\frac{\sin^2(\delta_jt/2)}{(\delta_j/2)^2} .
$$

第三步，对方向取平均。$\vb e_j$朝各个方向一样多，它的三个分量，平方的平均相等，加起来是 1，所以各是$\frac13$。两个不同分量的乘积，平均是 0。于是$|\vb d_{21}\cdot\vb e_j|^2$的平均是$\frac13|\vb d_{21}|^2$。

第四步，把振幅换成能量。每一份是一列平面波，[能量密度](lesson:physics.electromagnetism.em-wave-energy#thm-wave-energy)是$\varepsilon_0$乘电场的平方，对时间平均是$\frac12\varepsilon_0\mathcal E_j^2$。频率在$\dd\omega$里的各份加起来，就是$u_\omega\,\dd\omega$。求和换成积分，

$$
P=\frac{|\vb d_{21}|^2}{12\hbar^2}\cdot\frac2{\varepsilon_0}\int u_\omega(\omega)\,\frac{\sin^2(\delta t/2)}{(\delta/2)^2}\,\dd\omega,\qquad \delta=\omega-\omega_{21} .
$$

积分里的峰和[黄金规则](lesson:physics.quantum-mechanics.fermi-golden-rule)里的一样，宽约$\frac{2\pi}t$，面积是$2\pi t$。峰里的$u_\omega$几乎不变，提到外面，就得到$Rt$。

从$\ket2$出发时不必重算。那条一阶公式后面说过，外力弱时，往上推和往下推一样容易。
:::

读法：速率由两样东西定。光里合拍的那一份有多浓，看$u_\omega(\omega_{21})$。两级连得多紧，看$|\vb d_{21}|^2$。$\frac13$是因为电场只有顺着$\vb d_{21}$的那一份使得上劲。

为什么非要步调互不相关？一个很短的光脉冲，频率也连成一片。可是它的各份在某一刻全部同相，两两相乘的项就不抵消。脉冲过去以后，电场是 0，概率不再涨，没有速率可说。

$Rt$是平均值。单看一个原子的某一次照射，碰巧合成的电场有强有弱，概率的起伏和$Rt$自己差不多大。许多原子，或者一个原子反复做许多次，合起来才匀速。

边界情况：

- 光从一个方向来，又只沿$\vb e$振动时，不必对方向平均，把$\frac13|\vb d_{21}|^2$换成$|\vb d_{21}\cdot\vb e|^2$。
- 离$\omega_{21}$很远处的光要是强得多，$t$就得取长一些。那里的光推一下又收回来，概率不随时间一直涨。可是$t$也不能太长，离开的总概率仍要远小于 1。黄金规则也有[同样的一条](lesson:physics.quantum-mechanics.fermi-golden-rule#def-golden-rule-window)。
- 照得很久时，一小段一小段地用。每过一段，光的相位已经换了一批，和前一段没有关联，所以每一段的速率都一样。

### 三种过程，三个系数

现在给原子和光打交道的办法起名。上下两个:term[能级]{id="physics.quantum-mechanics.energy-level"}（energy level）相差$h\nu$，由:term[频率条件]{id="physics.quantum-mechanics.frequency-condition"}（frequency condition），$\nu$就是光的频率。

::anchor{id="def-absorption"}
处在低能级的原子，被频率合适的光推到高能级，光少掉一个:term[光子]{id="physics.quantum-mechanics.photon"}（photon），叫作吸收（absorption）。

边界情况：被吸走的光子整个没有了，不是变弱了还接着飞。一束光穿过许多原子会变弱，是因为里面的光子少了。

::anchor{id="def-stimulated-emission"}
处在高能级的原子，被频率合适的光推到低能级，光里多出一个光子，叫作:term[受激辐射]{id="physics.quantum-mechanics.stimulated-emission"}（stimulated emission）。它的速率和照来的光在这个频率处的能量密度成正比。

读法：同一个电场，对低能级的原子是往上推，对高能级的原子是往下推。

为什么要单独起名：平常说光照东西，只想到光被吸走。这里光反而多了。多出的光子和推它的光一模一样，频率、方向、偏振、步调都相同。这要把光也照量子力学处理才推得出，见[光子场和自发辐射](lesson:physics.quantum-field-theory.photon-field#thm-n-plus-one)。

边界情况：四周没有光，就没有受激辐射。

::anchor{id="def-spontaneous-emission"}
处在高能级的原子，四周没有光时也会放出光子，落到低能级，叫作:term[自发辐射]{id="physics.quantum-mechanics.spontaneous-emission"}（spontaneous emission）。

读法：没有谁来推，它自己落下来。放出的光子朝哪边飞，事先说不准。

为什么要另算一种：前面的方程里没有它。电场是 0，$\hat W$就是 0，[每个定态都永远不变](lesson:physics.quantum-mechanics.hydrogen-energy-levels)。可是真实的 2p 只活$1.6\,\mathrm{ns}$，它的来历要另外找。

边界情况：有光照着时，自发辐射也照样发生。

::anchor{id="def-einstein-coefficients"}
设原子有两个能级，低的是 1，高的是 2，相差$h\nu$，每一级的各个状态上原子一样多，四周空旷，别的东西离得比波长远得多。照来的光朝各个方向、各种偏振一样多，各份的相位互不相关，谱能量密度（spectral energy density）$u(\nu)$是每单位体积、每单位频率的能量，在$\nu$附近变得很平缓。低能级的每个原子，吸收的速率写成$B_{12}u(\nu)$，高能级的每个原子，受激辐射的速率写成$B_{21}u(\nu)$，自发辐射的速率写成$A_{21}$。$B_{12}$、$B_{21}$、$A_{21}$叫作这一对能级的:term[爱因斯坦系数]{id="physics.quantum-mechanics.einstein-coefficients"}（Einstein coefficients）。

读法：下标先写出发的，后写到达的。$B$要乘上光的浓淡才是速率，$A$自己就是速率。

为什么分成系数和$u$：光有多浓，是外面的事。剩下的系数只看原子自己。

量$u$的尺子也换了。前面的$u_\omega$是每单位角频率的，这里的$u$照[黑体辐射](lesson:physics.thermal-physics.blackbody-radiation#def-spectral-energy-density)是每赫兹的。同一小段光，${u_\omega\,\dd\omega=u\,\dd\nu}$，而${\dd\omega=2\pi\,\dd\nu}$，所以${u_\omega=\frac u{2\pi}}$。

上下都只有一个状态时，代进刚才的$R$，

$$
B_{12}=B_{21}=\frac{|\vb d_{21}|^2}{6\varepsilon_0\hbar^2} .
$$

一个能级有好几个状态时，到达的各个状态要相加，出发的各个状态要取平均。

边界情况：有的书用$u_\omega$来定义$B$，数值就差$2\pi$倍。查表以前，先看它用哪一种。

### 爱因斯坦的办法：让原子和光平衡

$A_{21}$还没有着落。1917 年，爱因斯坦（Albert Einstein）绕开了「没有光时谁来推」这个难处。那时还没有量子力学。

他把原子放进空腔，让它和里面的光达到平衡态（equilibrium state）。平衡时的光早已知道，就是普朗克定律（Planck's law）。下面拿它当已知来用。爱因斯坦当年是倒过来走的，见第 6 题。

::anchor{id="thm-einstein-relations"}
**定理（三个系数的关系）**　设原子的两个:term[能级]{id="physics.quantum-mechanics.energy-level"}相差${h\nu>0}$，低的有$g_1$个状态，高的有$g_2$个。三个:term[爱因斯坦系数]{id="physics.quantum-mechanics.einstein-coefficients"}$A_{21}$、$B_{12}$、$B_{21}$是原子自己的，和温度（temperature）、四周的光都无关。把这样的原子放进处处都比波长宽得多的真空空腔，不论温度多高，原子和光都能一起处在平衡态，这时这一对能级之间，单位时间里上去的和落下的一样多。那么${g_1B_{12}=g_2B_{21}}$，${A_{21}=\frac{8\pi h\nu^3}{c^3}B_{21}}$。

:::proof
**证明**：设两级上各有$N_1$、$N_2$个原子。上去的只有吸收，落下的有两种，

$$
N_1B_{12}u=N_2\,(A_{21}+B_{21}u) .
$$

由[玻尔兹曼分布](lesson:physics.thermal-physics.boltzmann-distribution#thm-boltzmann-distribution)（Boltzmann distribution），能量高$h\nu$的一个状态，概率是低的一个的$e^{-h\nu/\kB T}$倍。各乘上状态的个数，

$$
\frac{N_1}{N_2}=\frac{g_1}{g_2}\,e^{h\nu/\kB T} .
$$

记${x=e^{h\nu/\kB T}}$。代进上一个式子，两边除以$N_2$，整理得

$$
A_{21}=u\Bigl(\frac{g_1}{g_2}B_{12}\,x-B_{21}\Bigr) .
$$

由[普朗克定律](lesson:physics.thermal-physics.blackbody-radiation#thm-planck-law)，${u=\frac{8\pi h\nu^3}{c^3}\cdot\frac1{x-1}}$。两边乘上${x-1}$，

$$
A_{21}\,(x-1)=\frac{8\pi h\nu^3}{c^3}\Bigl(\frac{g_1}{g_2}B_{12}\,x-B_{21}\Bigr) .
$$

温度可以随便取，$x$就取遍大于 1 的数。系数都不随温度变，两边都是$x$的一次式，所以$x$的系数相等，常数项也相等。这就是要证的两条。
:::

读法：知道一个系数，另两个就都知道了。原子能吸收某种光，就一定也会受激放出它，还会自发地放出它。

两级的状态一样多时，${B_{12}=B_{21}}$。这时一个:term[光子]{id="physics.quantum-mechanics.photon"}引起吸收和引起:term[受激辐射]{id="physics.quantum-mechanics.stimulated-emission"}的机会一样大，[激光](lesson:physics.optics.lasers)就从这里讲起。$\frac{A_{21}}{B_{21}}$和$\nu^3$成正比，频率越高，:term[自发辐射]{id="physics.quantum-mechanics.spontaneous-emission"}相对越要紧。

推的时候借了平衡，用的时候却不必平衡。系数是原子自己的，原子不知道自己是在平衡的空腔里，还是在灯管里。能变的只是$N_1$、$N_2$和$u$。所以灯管、激光器里远不平衡，这两条照样成立。

第一条还可以不借平衡来核对。把上下各个状态两两之间的$|\vb d|^2$全部加起来，记作$S$。由[照光时的速率](lesson:physics.quantum-mechanics.radiative-transitions#thm-absorption-rate)，$g_1B_{12}$和$g_2B_{21}$都等于$\frac S{6\varepsilon_0\hbar^2}$。两条路走到了同一处。

边界情况：

- 推导里没有用到:term[电偶极近似]{id="physics.quantum-mechanics.electric-dipole-approximation"}。光靠别的办法推动原子时，三个系数之间的关系照旧。
- 它只管三个系数之间的比。单独一个有多大，还得由:term[矩阵元]{id="physics.quantum-mechanics.matrix-element"}来算。

### 自发辐射有多快

把两边合起来，第一问就能算了。

::anchor{id="thm-spontaneous-rate"}
**定理（:term[自发辐射]{id="physics.quantum-mechanics.spontaneous-emission"}的速率）**　设原子四周空旷，没有别的光，$\ket2$、$\ket1$是它:term[归一化]{id="physics.quantum-mechanics.normalization"}的:term[本征态]{id="physics.quantum-mechanics.eigenstate"}，互相正交，能量相差${\hbar\omega>0}$，放出的光合乎:term[电偶极近似]{id="physics.quantum-mechanics.electric-dipole-approximation"}。那么从$\ket2$自发辐射到$\ket1$的速率是${A_{21}=\frac{\omega^3|\vb d_{21}|^2}{3\pi\varepsilon_0\hbar c^3}}$，${\vb d_{21}=\mel2{\hat{\vb d}}1}$。$\ket2$能落到几个低的状态时，总的速率是各个$A$之和。

:::proof
**证明**：把这两个状态当作一对。平衡时，不只两级之间，每一对状态之间上下的次数也各自相抵，这叫细致平衡（detailed balance）。原子这样弱地和光来往时，它成立，这里当作已知，不证。

于是[三个系数的关系](lesson:physics.quantum-mechanics.radiative-transitions#thm-einstein-relations)的证明照样走一遍，${g_1=g_2=1}$。${\nu=\frac\omega{2\pi}}$，${h=2\pi\hbar}$，所以

$$
A_{21}=\frac{8\pi h\nu^3}{c^3}\cdot\frac{|\vb d_{21}|^2}{6\varepsilon_0\hbar^2}=\frac{2\hbar\omega^3}{\pi c^3}\cdot\frac{|\vb d_{21}|^2}{6\varepsilon_0\hbar^2}=\frac{\omega^3|\vb d_{21}|^2}{3\pi\varepsilon_0\hbar c^3} .
$$

落到不同的状态是不同的出路，[速率相加](lesson:physics.quantum-mechanics.fermi-golden-rule#thm-golden-rule-groups)。
:::

读法：频率越高、:term[矩阵元]{id="physics.quantum-mechanics.matrix-element"}越大，落得越快。矩阵元一样时，能量差是十倍，速率就是一千倍。

$A$是单位时间里的概率，不是概率，所以可以比 1 大得多。乘上一小段时间，比平均寿命短得多的，才是那段时间里落下来的概率。

从一个:term[能级]{id="physics.quantum-mechanics.energy-level"}落到另一个能级，有好几个状态时，到达的相加，出发的取平均：${A_{21}=\frac{\omega^3S}{3\pi\varepsilon_0\hbar c^3g_2}}$。

原子能活多久？总的速率记作$\frac1\tau$。放出的:term[光子]{id="physics.quantum-mechanics.photon"}一去不回，每一小段时间里落下来的机会都一样，这就是[指数衰变](lesson:physics.quantum-mechanics.fermi-golden-rule#thm-exponential-decay)。到时刻$t$还没有落下的概率是$e^{-t/\tau}$，[平均寿命](lesson:math.probability.exponential-distribution#thm-exponential-moments)（mean lifetime）是$\tau$。

谱线的宽度也有了。上面一级的[能级宽度](lesson:physics.quantum-mechanics.fermi-golden-rule#def-level-width)（level width）是${\Gamma=\frac\hbar\tau}$，下面一级也会衰变时，两级的$\Gamma$相加。落到:term[基态]{id="physics.quantum-mechanics.ground-state"}（ground state）时只有上面一份，谱线宽${\frac\Gamma h=\frac1{2\pi\tau}}$，叫作自然宽度（natural linewidth）。

那么没有光时，到底是谁推的？光也是一堆振子，[空腔里的每个模式都是一个](lesson:physics.thermal-physics.blackbody-radiation#def-cavity-mode)。振子的最低一级还有:term[零点能]{id="physics.quantum-mechanics.zero-point-energy"}（zero-point energy），电场并不老老实实地等于 0。所以「没有光」的真空也不是什么都没有。

真要算，得把原子和电磁场合起来，都照量子力学处理。末态是落下来的原子，加上一个朝某个方向飞、有某种偏振的光子。这样的末态极多，用[黄金规则](lesson:physics.quantum-mechanics.fermi-golden-rule#thm-golden-rule)就能算，得到的正是上面的$A_{21}$。这一步这里只指出，算法见[光子场和自发辐射](lesson:physics.quantum-field-theory.photon-field#thm-spontaneous-emission)。

各个方向、两种偏振的光子，[一组一组地加](lesson:physics.quantum-mechanics.fermi-golden-rule#thm-golden-rule-groups)，每组条件里的$\tau$都是合起来的$\tau$。

引那条定理时有一处要留意。光子的能量越高，末态越密，照字面不合它的条件（1）。那一节[讲时间窗口的地方](lesson:physics.quantum-mechanics.fermi-golden-rule#def-golden-rule-window)说明了为什么照样能用。到远处末态的概率只来回变，匀速涨的那一份在$\tau$以前早就超过了它们。

### 和一根天线比一比

经典电磁学里，来回振荡的电偶极矩会发出电磁波，那是一根小天线。原子像不像天线？

设$\vb d_{21}$沿一条直线。[天线的平均功率](lesson:physics.electromagnetism.dipole-radiation#thm-dipole-power)是$\frac{\mu_0p_0^2\omega^4}{12\pi c}$，$p_0$是电偶极矩的振幅。放一个:term[光子]{id="physics.quantum-mechanics.photon"}要用掉$\hbar\omega$，两者相除，就是每秒放出几个：

$$
\frac{\mu_0p_0^2\omega^3}{12\pi\hbar c}=\frac{p_0^2\omega^3}{12\pi\varepsilon_0\hbar c^3} .
$$

它和$A_{21}$的样子完全相同。取${p_0=2|\vb d_{21}|}$，连系数也正好相等。

那个 2 是哪里来的？把$\vb d_{21}$乘上$e^{-i\omega t}$，再加上自己的共轭，就是一个实的振荡，振幅是$2|\vb d_{21}|$。这是照经典和量子的对应挑出来的，不是证明。

换一种想法，就得不到这个 2。让原子处在两级各半的:term[叠加]{id="physics.quantum-mechanics.superposition"}（superposition）里，$\expval{\hat{\vb d}}$真的在来回变，振幅却只有$|\vb d_{21}|$。照它算，速率只有$A_{21}$的四分之一。所以天线只能帮忙记住$\omega^3$和$|\vb d_{21}|^2$，系数还得靠前面的推导。

不像的地方更要紧：

- 天线一点一点地往外送能量。原子要么还在上面，要么已经放出一整个光子，何时放只有概率。
- 照[拉莫尔公式](lesson:physics.electromagnetism.larmor-formula)（Larmor formula）估计，电子约$1.6\times10^{-11}\,\mathrm s$就落到核上，光的频率一路变高。照这里的算法，光的频率由两级之差定。落到 1s 就停住了，下面再没有:term[能级]{id="physics.quantum-mechanics.energy-level"}可去。

原子为什么不塌，光谱为什么是一条条的线，就这样一起有了交代。第一问的数，例 1 来算。

### 哪些跃迁落不下去

$A_{21}$里有$|\vb d_{21}|^2$。它要是 0，这条路就断了。

先看 2s 到 1s。两个:term[波函数]{id="physics.quantum-mechanics.wave-function"}都只和$r$有关，上下对称。乘上$z$，上半边和下半边正好抵消，积分是 0。

换成$x$、$y$也一样。所以${\vb d_{21}=0}$，2s 不能靠前面讲的办法落到 1s。

::anchor{id="def-selection-rule"}
在取定的一种近似下，只看初态、末态的:term[量子数]{id="physics.quantum-mechanics.quantum-number"}（quantum number），就能断定:term[跃迁]{id="physics.quantum-mechanics.transition"}的:term[矩阵元]{id="physics.quantum-mechanics.matrix-element"}是 0，这样的规则叫作:term[选择定则]{id="physics.quantum-mechanics.selection-rule"}（selection rule）。矩阵元被它定成 0 的跃迁，说是禁戒的（forbidden）。没有被它拦住的，说是许可的（allowed）。

读法：不必做积分，查一查标号，就知道哪些路走不通。

为什么有用：原子有许多状态，两两之间的积分多得算不完。规则一下子划掉大半，谱线立刻少了许多。

边界情况：规则跟着近似走，换一种作用，规则也换。「许可」只说没有被拦住，不说一定很快。

::anchor{id="thm-dipole-selection"}
**定理（电偶极跃迁的选择定则）**　设一个带电的粒子在:term[中心势]{id="physics.quantum-mechanics.central-potential"}（central potential）里运动，$\vb r$从势的中心量起，不计:term[自旋]{id="physics.quantum-mechanics.spin"}（spin），${\hat{\vb d}=q\hat{\vb r}}$，光对它的作用合乎:term[电偶极近似]{id="physics.quantum-mechanics.electric-dipole-approximation"}，初态、末态是:term[归一化]{id="physics.quantum-mechanics.normalization"}的$R(r)Y_l^m$和$R'(r)Y_{l'}^{m'}$。那么矩阵元$\vb d_{fi}$不为 0，就一定有${l'=l\pm1}$，并且${m'-m}$是 0、1 或$-1$。$z$分量不为 0 时，${m'=m}$。$x$、$y$分量有一个不为 0 时，${m'=m\pm1}$。

:::proof
**证明**：第一步，一个多项式的恒等式。设$P$是$l$次的齐次调和多项式，记${Q=\pdv Px}$。${l\ge1}$时，$Q$是${l-1}$次齐次的，也调和，因为求偏导的次序可以换。由乘积的求导法则，

$$
\lap(xP)=2\pdv Px+x\lap P=2Q .
$$

再看$r^2Q$。${\lap r^2=6}$，$\nabla r^2=2\vb r$。$Q$是${l-1}$次齐次的，所以${\vb r\cdot\nabla Q=(l-1)Q}$，对每个单项式直接验就行。于是

$$
\lap(r^2Q)=6Q+4\,\vb r\cdot\nabla Q=(4l+2)\,Q .
$$

比较两式，${xP-\frac{r^2}{2l+1}Q}$的拉普拉斯是 0。所以

$$
xP=\Bigl(xP-\frac{r^2}{2l+1}Q\Bigr)+\frac{r^2}{2l+1}\,Q ,
$$

括号里是${l+1}$次的齐次调和多项式，后面是$r^2$乘${l-1}$次的。${l=0}$时，$P$是常数，${Q=0}$，没有后面一项。

第二步，看角度。取${P=r^lY_l^m}$，在单位球面上${r=1}$。$k$次的齐次调和多项式，在球面上[都是各个$Y_k^m$的组合](lesson:math.pde.spherical-harmonics#thm-harmonic-polynomials)。

所以$\frac xrY_l^m$里只有${l+1}$和${l-1}$两种球谐函数（spherical harmonic）。$y$、$z$也一样，把$x$换掉就行。

第三步，矩阵元是径向的积分乘角度的积分。由[球谐函数的正交](lesson:math.pde.spherical-harmonics#thm-sh-orthonormal)，角度的积分只在${l'=l\pm1}$时才可能不为 0。

第四步，看方位角$\varphi$。${z=r\cos\theta}$里没有$\varphi$，对它积分，只剩${m'=m}$。${x\pm iy=r\sin\theta\,e^{\pm i\varphi}}$，只剩${m'=m\pm1}$。$x$和$y$都由这两个组合出来。
:::

读法：一次放出或吸收一个:term[光子]{id="physics.quantum-mechanics.photon"}，$l$要变，而且正好变 1。$n$怎样变，定理一点也不管。

只看$l$的奇偶，就已经能拦住 2s 到 1s。整个空间对着原点翻转时，$Y_l^m$多出因子$(-1)^l$，$\vb r$变号。$l$、$l'$同奇偶，积分就等于自己的相反数。不要求中心势的一般说法，见[对称性与守恒量](lesson:physics.quantum-mechanics.symmetries#thm-parity-selection)。

光子自己带着一份角动量。原子放出它，角动量就得改一改，这和${l'=l\pm1}$说的是同一类事。这是旁白，前面的证明没有用到它。

$m$的变化还管着光怎样振动：

- ${m'=m}$时，$\vb d_{fi}$沿$z$轴。这样的原子像一根竖着的天线，横着看，电场沿$z$轴振动。正上方收不到它的光。
- ${m'=m\pm1}$时，$z$分量是 0，$x\pm iy$两个组合里，也有一个的矩阵元是 0。所以$y$分量是$x$分量的$\pm i$倍。两者一样大，相位差四分之一圈，合起来绕着$z$轴转。沿$z$轴看，光的电场也在转圈，光学里叫作:term[圆偏振]{id="physics.optics.circular-polarization"}（circular polarization）。

原子放进磁场以后，$m$不同的状态能量分开，这几种光就各成一条线。那是[塞曼效应](lesson:physics.quantum-mechanics.zeeman-effect)的事。

边界情况：

- 许可的跃迁里，径向的积分仍有大有小，也可能碰巧是 0。
- 定理要一个粒子、中心势。原子里有好几个电子，或者要算自旋和轨道的牵连时，$l$不再完全说得准，规则要改写。

### 振子一次只走一级

:term[选择定则]{id="physics.quantum-mechanics.selection-rule"}不只原子有。[谐振子](lesson:physics.quantum-mechanics.oscillator-ladder)例 1 说，一氧化碳吸收红外光，一次只升一级。它的第 5 题（4）由:term[矩阵元]{id="physics.quantum-mechanics.matrix-element"}推出了这一条，只把一句话当作已知。那就是，从$\psi_n$到$\psi_m$的机会，正比于$\bigl|\int\psi_m\,d\,\psi_n\,\dd x\bigr|^2$。

现在这一句也有了来历，就是[照光时的速率](lesson:physics.quantum-mechanics.radiative-transitions#thm-absorption-rate)正比于$|\vb d_{21}|^2$。那里的三个条件各管一步：

- 光很弱，才能用一阶公式，速率才正比于矩阵元的平方。
- 电偶极矩随两原子的距离$x$按直线变，矩阵元里才只剩$\int\psi_mx\psi_n\,\dd x$。
- 势能是抛物线，[$\hat x$才正好只把$\psi_n$连到上下各一级](lesson:physics.quantum-mechanics.oscillator-ladder#thm-ladder-coefficients)。

放光也一样，一次只降一级。分子的朝向各不相同，那只影响电场使得上几分劲，也就是$\frac13$的那一步，不影响规则。

### 走不了的 2s

照电偶极的规则，2s 不能落到 1s。孤立的 2s 却也只活约$0.12\,\mathrm s$，不是永远。可见「禁戒」说的是电偶极这一条路，不是一切的路。

前面略去的两样，这时就露出头来。光的磁场能引起:term[跃迁]{id="physics.quantum-mechanics.transition"}，叫作磁偶极（magnetic dipole）辐射。电场在原子里的不均匀也能，叫作电四极（electric quadrupole）辐射。算到更高的阶，还可以一次放出两个:term[光子]{id="physics.quantum-mechanics.photon"}。

这些路都窄得多，速率常常小几个到十几个数量级。

2s 走的几乎都是最后一条。两个光子的能量加起来是$10.2\,\mathrm{eV}$，各分多少不一定，所以放出的不是一条线，是连成一片的光。一次放一个光子的磁偶极那条路更窄，速率只有它的约三百万分之一。这几个速率这里只给结论，不算。

真实的氢原子里，2s 比离它最近的一个 2p 还高$4.37\,\mu\mathrm{eV}$。落到那里，$l$变 1，规则是许可的。可是这份能量只有$10.2\,\mathrm{eV}$的约二百三十万分之一，速率又和$\omega^3$成正比。只靠这一条路，平均要等四十来年。

::anchor{id="def-metastable-state"}
原子的一个:term[激发态]{id="physics.quantum-mechanics.excited-state"}（excited state），孤立着的时候，靠电偶极辐射落不下去，或者落得极慢，平均寿命比能量差不多的普通激发态长许多数量级，就叫作:term[亚稳态]{id="physics.quantum-mechanics.metastable-state"}（metastable state）。

读法：它迟早要落下去，只是比同伴久得多。

为什么专门起名：能量存得住，就能拿来做事。[激光器](lesson:physics.optics.lasers)要让许多原子一齐待在上面，常常就挑这样的状态。

边界情况：长短没有一条死界线，要和别的激发态比。原子不孤立时，寿命可以短得多。例如[加上电场](lesson:physics.quantum-mechanics.degenerate-perturbation)，2s 里掺进一点 2p，很快就落下去，那一节第 6 题算过。

开头的两问都答完了。2p 有一条许可的路，频率又高，$1.6\,\mathrm{ns}$由$\omega^3|\vb d|^2$算出来。2s 同样高，可是:term[矩阵元]{id="physics.quantum-mechanics.matrix-element"}正好是 0，只剩几条极窄的路。寿命差出将近八千万倍，是因为下面的路一宽一窄。

## 几何图像

![并排三格，每格上下两条短横线，上面标 2，下面标 1，是两个能级。左格标着吸收：一列蓝色的波从左边射来，箭头由 1 指到 2，下面写着速率 B12 乘 u。中格标着受激辐射：一列蓝色的波从左边射来，右边有两列同样的波并排往右走，箭头由 2 指到 1，下面写着速率 B21 乘 u。右格标着自发辐射：左边没有波，右边一列波斜着往右上方走，箭头由 2 指到 1，下面写着速率 A21](three-processes.svg)

三种过程。蓝色的波各代表一个:term[光子]{id="physics.quantum-mechanics.photon"}，空心圆点是原子原来的位置，实心的是后来的。:term[受激辐射]{id="physics.quantum-mechanics.stimulated-emission"}出来的两列波步调一致。:term[自发辐射]{id="physics.quantum-mechanics.spontaneous-emission"}的方向是随便画的一个。

:::anim{component="function-plot"}
range: { x: [-5, 5], y: [0, 0.55] }
functions:
  - expr: "0.5*(exp(-2*abs(x)) + x^2*exp(-abs(x))/32 + 2*cos(2*pi*s)*x*exp(-1.5*abs(x))/sqrt(32))"
    label: |
      $z$轴上的$|\Psi|^2$
points:
  - { x: "0.745*cos(2*pi*s)", y: "0" }
sliders:
  - name: s
    min: 0
    max: 1
    step: 0.05
    default: 0
    label: |
      过了几分之几个周期
:::

原子像天线的那一面。状态是 1s 和 2p（${m=0}$）各半的:term[叠加]{id="physics.quantum-mechanics.superposition"}。横轴（图上写作 x）是$z$，以${a_\mu\approx0.053\,\mathrm{nm}}$为单位。纵轴（图上写作 y）是概率密度，以$\frac1{\pi a_\mu^3}$为单位。

拖动滑块，两侧一高一低地轮换，每秒约两千五百万亿次。横轴上的圆点是整团云的平均位置$\expval z$，振幅约是$0.745a_\mu$。

![氢原子的能级图，分成四栏，从左到右是 l 等于 0、1、2、3。左栏从下到上是 1s、2s、3s、4s，第二栏是 2p、3p、4p，第三栏是 3d、4d，右栏是 4f，n 相同的画得一样高。斜线都连着相邻的两栏。实线往左下走：2p、3p、4p 到 1s，3p、4p 到 2s，4p 到 3s，3d、4d 到 2p，4d 到 3p，4f 到 3d。虚线往右下走：3s、4s 到 2p，4s 到 3p，4p 到 3d。从 2s 没有线往下走，旁边写着走不了](allowed-lines.svg)

$n$不超过 4 时，电偶极辐射许可的全部路线。上下的间隔没有按比例画。每条线都只走到隔壁一栏，这就是${l'=l\pm1}$。从 2s 往下一条线也没有。

## 例题

### 例 1　氢的 2p 活多久

氢原子处在 2p、${m=0}$，四周空旷。求它:term[自发辐射]{id="physics.quantum-mechanics.spontaneous-emission"}到 1s 的速率和平均寿命。放出的光振动多少次，谱线的自然宽度是多少？换成${m=\pm1}$，结果变不变？

取${\hbar\omega=10.2\,\mathrm{eV}}$，也就是${\omega=1.550\times10^{16}\,\mathrm{s^{-1}}}$，${a_\mu=5.295\times10^{-11}\,\mathrm m}$。

**为什么想到这么做**：下面只有 1s 能去，速率就是一个$A$。频率已经知道，缺的只是$\vb d_{21}$。两个:term[波函数]{id="physics.quantum-mechanics.wave-function"}都[写出来过](lesson:physics.quantum-mechanics.hydrogen-wavefunctions#thm-hydrogen-radial-functions)，直接积分。

**推导**：2p、${m=0}$的$\psi$正比于$z$。乘上$x$或$y$，左右抵消，只剩$z$分量：

$$
\mel{1\mathrm s}{\hat z}{2\mathrm p}=\frac1{\sqrt{\pi a_\mu^3}}\cdot\frac1{\sqrt{32\pi a_\mu^5}}\iiint z^2\,e^{-3r/(2a_\mu)}\,\dd^3r .
$$

$z^2$在球面上的平均是$\frac{r^2}3$，体积元是$4\pi r^2\,\dd r$。用${\int_0^\infty r^4e^{-br}\,\dd r=\frac{24}{b^5}}$，${b=\frac3{2a_\mu}}$，

$$
\mel{1\mathrm s}{\hat z}{2\mathrm p}=\frac1{\sqrt{32}\,\pi a_\mu^4}\cdot\frac{4\pi}3\cdot24\Bigl(\frac{2a_\mu}3\Bigr)^5=\frac{2^7\sqrt2}{3^5}\,a_\mu\approx0.745\,a_\mu .
$$

所以${|\vb d_{21}|=0.745\,ea_\mu\approx6.32\times10^{-30}\,\mathrm{C\cdot m}}$。代进速率的式子，

$$
A=\frac{(1.550\times10^{16})^3\times(6.32\times10^{-30})^2}{3\pi\times8.854\times10^{-12}\times1.055\times10^{-34}\times(2.998\times10^8)^3}\,\mathrm{s^{-1}}\approx6.3\times10^8\,\mathrm{s^{-1}} .
$$

平均寿命是${\frac1A\approx1.6\,\mathrm{ns}}$，和实测一致。

${\nu=\frac\omega{2\pi}\approx2.47\times10^{15}\,\mathrm{Hz}}$，在$1.6\,\mathrm{ns}$里振动约四百万次。自然宽度是${\frac1{2\pi\tau}\approx1.0\times10^8\,\mathrm{Hz}}$，只有频率的两千五百万分之一。

换成${m=\pm1}$，$z$就换成${x\pm iy}$。系数也多乘一个大小是$\frac1{\sqrt2}$的数。$|\vb d_{21}|^2$由$x$、$y$两个分量各出一半，加起来不变，寿命也一样。

$1.6\,\mathrm{ns}$里，光连半米也走不了。用原子自己的眼光看，它却极长，要晃四百万次才放出一个:term[光子]{id="physics.quantum-mechanics.photon"}。所以能把 2p 当作一个能量几乎确定的:term[能级]{id="physics.quantum-mechanics.energy-level"}。

### 例 2　三种氢原子，同一条红线

氢的红线波长是$656\,\mathrm{nm}$，来自${n=3}$落到${n=2}$。放电管里，原子被撞到 3s、3p、3d 的都有。

它们各能往哪里落？各活多久？每种原子放出红光的，各占几成？不计:term[自旋]{id="physics.quantum-mechanics.spin"}。

**为什么想到这么做**：先用:term[选择定则]{id="physics.quantum-mechanics.selection-rule"}找出路，再给每条路算一个$A$。角度那一半有现成的结果，只剩径向的积分。

**推导**：由${l'=l\pm1}$，3s 只能到 2p，3d 也只能到 2p，因为${n<3}$里没有${l=3}$。3p 有两条路，到 1s 或到 2s。

初态的$m$取哪个都一样，对末态的$m'$求和以后，

$$
\sum_{m'}|\vb d_{fi}|^2=e^2\,\frac{l_>}{2l+1}\,I^2,\qquad I=\int_0^\infty R_{n'l'}R_{nl}\,r^3\,\dd r .
$$

初态的:term[角量子数]{id="physics.quantum-mechanics.azimuthal-quantum-number"}（azimuthal quantum number）是$l$，末态的是$l'$，${l_>}$是两者里大的那个。这个式子的证明见第 5 题。

$I$怎样算，拿 3d 到 2p 做一个。记${u=rR}$。3d 的$u$正比于$r^3e^{-r/(3a_\mu)}$，2p 的正比于$r^2e^{-r/(2a_\mu)}$。两个都要:term[归一化]{id="physics.quantum-mechanics.normalization"}，所以

$$
I^2=\frac{\Bigl(\int_0^\infty r^6e^{-5r/(6a_\mu)}\,\dd r\Bigr)^2}{\int_0^\infty r^6e^{-2r/(3a_\mu)}\,\dd r\int_0^\infty r^4e^{-r/a_\mu}\,\dd r}
=\frac{720^2\,(6/5)^{14}}{720\,(3/2)^7\cdot24}\,a_\mu^2\approx22.5\,a_\mu^2 .
$$

另三个的多项式多一两项，办法一样，这里直接给结果。从${n=3}$落到 2s、2p，能量差是$1.89\,\mathrm{eV}$，落到 1s 是$12.09\,\mathrm{eV}$。

| 从哪里到哪里 | $I^2/a_\mu^2$ | $\frac{l_>}{2l+1}$ | $A$（$10^7\,\mathrm{s^{-1}}$） |
| --- | --- | --- | --- |
| 3s 到 2p | 0.881 | 1 | 0.63 |
| 3p 到 1s | 0.267 | $\frac13$ | 16.7 |
| 3p 到 2s | 9.39 | $\frac13$ | 2.2 |
| 3d 到 2p | 22.5 | $\frac25$ | 6.5 |

各种状态的总速率取倒数，就是平均寿命：

- 3s 约$160\,\mathrm{ns}$，全部放出红光。
- 3p 约$5.3\,\mathrm{ns}$。$\frac{2.2}{16.7+2.2}$约是一成二，只有这些放出红光。其余的八成八直接落到 1s，放出紫外光。
- 3d 约$15\,\mathrm{ns}$，全部放出红光。

三种原子的寿命差到三十倍，放红光的速率差到十倍。3p 活得最短，靠的是落到 1s 的那条路。它的:term[矩阵元]{id="physics.quantum-mechanics.matrix-element"}最小，却最快，因为能量差是红光的 6.4 倍，三次方就是二百六十多倍。

3s 最慢。它的$R_{30}$随$r$变号两次，积分里正负抵消了一大半。3d 和 2p 都只有一个峰，叠得多，积分就大。

放红光的那一成二 3p，落进了 2s。它们接着就卡在那里，要等约$0.12\,\mathrm s$，或者等谁来碰一下。

## 常见误区

- 「:term[受激辐射]{id="physics.quantum-mechanics.stimulated-emission"}，是飞来的:term[光子]{id="physics.quantum-mechanics.photon"}把电子撞了下来。」真的撞下来时，原子少掉的能量归了撞它的那一个。第 7 题里飞来的电子，就是这样把能量带走的。这里飞来的光子，频率和方向都没有变，原子少掉的能量成了另一个光子。

  频率也对不上这个说法。照撞击来想，光子的能量越大，撞得越厉害。实际上，频率高了低了，光都推不动它。要的是合拍，不是力气。
- 「落下来放光时，$l$总要减 1。」${l'=l\pm1}$两头都行。3s 落到 2p，$l$就从 0 加到了 1。要减的是能量，不是$l$。
