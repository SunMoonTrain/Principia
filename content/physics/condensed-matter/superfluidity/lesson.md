---
id: physics.condensed-matter.superfluidity
title: |
  超流
goal: |
  会用朗道判据求出超流能跑多快，说明理想气体的凝聚为什么不是超流，并用两种流体解释喷泉效应。
prerequisites: [physics.condensed-matter.phonons, physics.quantum-mechanics.second-quantization, physics.thermal-physics.bose-einstein-condensation]
minutes: 119
summary: |
  流得慢，放不出激发，就没有阻力；快到哪里为止，看激发谱。
status: reviewed
---

## 这一节要回答的问题

一只杯子盛着液态的氦（helium），没有洞，也没有盖。冷过$2.17\,\mathrm K$，液氦自己爬上杯壁，翻过杯沿，从杯底一滴一滴漏光。水也会沾湿杯壁，为什么不会爬空？

还有一件怪事。1935 年，多伦多的人让一只圆筒在这样冷的液氦里来回扭，圆筒慢慢停下来，液体是黏的。1938 年初，莫斯科和剑桥的人让它流过极细的缝和管子，又几乎量不出黏性。

同一种液体，谁量错了？

## 讲解

### 谁也没有量错

先看两个实验各在量什么。细缝量的是流过去的液体，圆筒量的是拖住它的液体。

要是液体里有两份，一份不黏，一份是普通的黏液体呢？细缝里，黏的一份贴着壁不动，过去的全是不黏的。圆筒却躲不开黏的一份，照样被拖慢。两个实验就都对。

1938 年，蒂萨（Laszlo Tisza）提出了两种流体的想法。1941 年，朗道（Lev Landau）从另一套理由出发，也得到两种流体。

::anchor{id="def-two-fluid-model"}
冷到转变点以下、流得不太快的液氦-4，可以看成两份混在一起的流体，各有各的密度和速度，${\rho=\rho_{\mathrm s}+\rho_{\mathrm n}}$，每单位体积的动量是${\rho_{\mathrm s}\vb v_{\mathrm s}+\rho_{\mathrm n}\vb v_{\mathrm n}}$。前一份没有:term[黏度]{id="physics.thermal-physics.viscosity"}（viscosity），也不带熵（entropy），叫作超流部分（superfluid component）。后一份有黏度，液体的熵全归它，叫作普通部分（normal component）。这叫作:term[二流体模型]{id="physics.condensed-matter.two-fluid-model"}（two-fluid model）。

读法：同一处有两个速度。一份能停着，另一份从它中间穿过去。

为什么连熵也要分：两个实验只说了黏性。「超流部分不带熵」是另外一条，要靠后面的喷泉效应来验。

边界情况：这不是两堆原子。氦-4 原子一模一样，说不出哪一个属于哪一份，能分的只是整个液体的动量和熵。

普通部分占多少，和温度有关。量到的是

| 温度 | $1.0\,\mathrm K$ | $1.4\,\mathrm K$ | $1.6\,\mathrm K$ | $2.1\,\mathrm K$ | $2.17\,\mathrm K$ |
| --- | --- | --- | --- | --- | --- |
| $\frac{\rho_{\mathrm n}}\rho$ | $0.7\%$ | $7\%$ | $16\%$ | $74\%$ | $95\%$ |

转变点上全是普通的，接近绝对零度时全是超流的。中间的数怎样量，见第 3 题。

::anchor{id="def-superfluidity"}
流体里有一份，流得不太快时，穿过细缝、绕过障碍都没有阻力。这种本事叫作:term[超流]{id="physics.condensed-matter.superfluidity"}（superfluidity）。

读法：不推它，它也一直流下去。为什么单独起名：卡皮察（Pyotr Kapitza）1938 年起这个名字，是仿照:term[超导]{id="physics.condensed-matter.superconductivity"}（superconductivity）来的。边界情况：「不太快」三个字去不掉，流得太快，阻力就回来了。

杯子的事现在说得清一半。杯壁吸住液体，结成一层膜，厚几十纳米。水也有这样的膜，薄到这个地步，黏得动不了。

氦膜里，普通部分同样黏着不动，超流部分却滑得过去。这层膜就成了一根虹吸管。只要外面更低，杯里的氦就一直往外流。

另一半还没有说：不黏是从哪里来的？

容易想到玻色-爱因斯坦凝聚（Bose–Einstein condensation），许多原子落进同一个状态。可是[那一节的第 7 题](lesson:physics.thermal-physics.bose-einstein-condensation)留着一个疙瘩。接近绝对零度时，落在最低状态的原子只有约一成，流动没有阻力的却是整个液体。

### 要慢下来，先得放出一点什么

换一个问法。物体在液体里慢下来，少掉的动能要有人收。冷到绝对零度，液体处在能量最低的状态，要收下能量，就得被激起来。

普通的液体来者不拒，再少也收。朗道想到，液氦也许像晶体。晶体的振动一份一份地收，每份是一个:term[声子]{id="physics.condensed-matter.phonon"}（phonon）。液体要是也这样，就有收不下的时候。

::anchor{id="def-elementary-excitation"}
均匀的液体处在绝对零度，整体不动。它能收下的一份份激动里，动量是$\vb p$、能量是$\varepsilon(p)$的一份，叫作一个元激发（elementary excitation）。能量从静止液体的最低能量量起，动量也以静止的液体为准，份数不多时，总能量、总动量是各份之和。$\varepsilon(p)$随$p$变的曲线叫作激发谱（excitation spectrum）。

读法：想要一份动量是$p$的激动，曲线告诉你要付多少能量。

为什么要说从哪里量起：金属里的:term[准粒子]{id="physics.condensed-matter.quasiparticle"}（quasiparticle），能量从:term[费米能]{id="physics.thermal-physics.fermi-energy"}（Fermi energy）量起。这里没有费米海（Fermi sea），只有一整份安静的液体当底子。

边界情况：液体没有格子，平移多远都一样。所以这里的$\vb p$是真的动量，不像[晶体动量](lesson:physics.condensed-matter.phonons#def-crystal-momentum)那样可以差一个$\hbar\vb G$。

同一个$p$要是有好几种激动，能量各不相同，后面的判据就拿最低的一种。没有最低的，就拿下确界（infimum）。

::anchor{id="thm-landau-criterion"}
**定理（朗道判据，Landau criterion）**　均匀的液体处在绝对零度，整体不动，能收下能量的办法只有放出元激发，能量是$\varepsilon(p)$，${p>0}$。记$v_{\mathrm c}$为${\frac{\varepsilon(p)}p}$的最小值，取不到最小值时，取下确界。那么物体以速率${V<v_{\mathrm c}}$穿过液体时，一个元激发也放不出，不会慢下来。$v_{\mathrm c}$叫作:term[朗道临界速度]{id="physics.condensed-matter.landau-critical-velocity"}（Landau critical velocity）。

:::proof
**证明**：物体的质量是$M$，速度是$\vb V$。放出一个动量是$\vb p$的元激发，自己的动量变成${M\vb V-\vb p}$。它少掉的动能，要正好等于$\varepsilon(p)$：

$$
\varepsilon(p)=\frac12MV^2-\frac{|M\vb V-\vb p|^2}{2M}=\vb V\cdot\vb p-\frac{p^2}{2M} .
$$

${\vb V\cdot\vb p\le Vp}$，所以${V\ge\frac{\varepsilon(p)}p+\frac p{2M}}$，比$v_{\mathrm c}$大。

一次放出几个，也一样。总动量记作$\vb P$，能量之和不小于$v_{\mathrm c}$乘各份动量的大小之和，也就不小于$v_{\mathrm c}|\vb P|$。${\vb P\ne0}$时，同样的算式给出${V>v_{\mathrm c}}$。

${\vb P=0}$时，物体的动能没有变，拿不出能量。${v_{\mathrm c}>0}$时，各份的能量却都大于 0，账也做不平。${v_{\mathrm c}=0}$时，没有比它慢的物体，定理什么也没有说。
:::

读法：在$\varepsilon$对$p$的图上，从原点画一条斜率是$V$的直线。直线整条在曲线下面，物体就什么也放不出。慢慢抬高直线，头一次碰到曲线时的斜率，就是$v_{\mathrm c}$。

为什么管用：它不问液体黏不黏，只查能量和动量的账。账做不平的事，不会发生。

边界情况：

- 只有相对的速度算数。跟着液体一起走着看，不动的墙就是运动的物体。所以液体流过静止的细缝，也用这条。
- 假设里写了「只有」。液体要是还有别的办法收下能量，要把那一类也算进来，临界速度只会更低。
- 温度不是 0 时，液体里已经有元激发在飞，它们撞在物体上，照样拖它。

### 全都落进最低的状态，还不够

现在拿判据去试一试凝聚。先试原子之间没有作用的，冷到绝对零度，原子一个不剩，全在动量为 0 的状态里。

要激起它，只有把原子一个个踢出来，${\varepsilon=\frac{p^2}{2m}}$。于是

$$
\frac{\varepsilon(p)}p=\frac p{2m} .
$$

$p$取得多小都行，所以${v_{\mathrm c}=0}$。

拿碰撞来想更直白。一个重物每秒走 1 毫米，迎面撞上一个静止的原子，原子被弹开，每秒走 2 毫米。走得再慢，原子也踢得动，物体就一直丢能量。

凝聚了，却不是:term[超流]{id="physics.condensed-matter.superfluidity"}。每个原子各顾各，踢走一个，别的都不知道。那么让它们互相推一推呢？

### 添一点排斥，起伏就成了声音

::anchor{id="def-condensate-wave-function"}
大量全同的玻色子（boson）几乎都在同一个单粒子状态里。把这个状态的波函数（wave function）乘上原子总数的平方根，得到的$\phi(\vb r,t)$叫作凝聚体波函数（condensate wave function）。$|\phi|^2$是原子的数密度。

读法：上百万个原子共用一个函数，它自己就成了一种看得见的波。边界情况：这里说「几乎都」。液氦里只有约一成，下面的式子就不能照搬。

设排斥只在碰到时才有，写作${U(\vb r-\vb r')=g\,\delta(\vb r-\vb r')}$，${g>0}$。原子的数密度是$n$时，再添一个同样状态的原子，要多付能量$gn$。

$gn$不是每个原子平均摊到的能量。两个原子之间的一份，只能算一次，摊下来每个原子是$\frac12gn$。

$\phi$照什么方程变？[场算符的方程](lesson:physics.quantum-mechanics.second-quantization#thm-field-equation)只管没有作用的粒子。把[两体算符](lesson:physics.quantum-mechanics.second-quantization#thm-two-body-operator)也放进去，照同一个算法取对易子（commutator），多出一项：

$$
i\hbar\pdv{\hat\psi}t=-\frac{\hbar^2}{2m}\lap\hat\psi+g\,\hat\psi^\dagger\hat\psi\hat\psi .
$$

同一个状态里原子极多，取走一个、添上一个，几乎不改变什么。产生、湮灭算符（creation, annihilation operators）换个次序只差 1，和上百万比可以不计。所以把$\hat\psi$当成普通的数$\phi$：

$$
i\hbar\pdv\phi t=-\frac{\hbar^2}{2m}\lap\phi+g|\phi|^2\phi .
$$

::anchor{id="def-gross-pitaevskii"}
凝聚体波函数$\phi$的方程${i\hbar\pdv\phi t=-\frac{\hbar^2}{2m}\lap\phi+g|\phi|^2\phi}$，叫作格罗斯-皮塔耶夫斯基方程（Gross–Pitaevskii equation）。它适用于稀薄、排斥很弱、几乎全部凝聚的玻色气体。

读法：薛定谔方程（Schrödinger equation）多了一项。每个原子多一份势能，大小正比于当地有多挤。为什么要它：许多原子的问题，变成了一个波的问题。边界情况：${g=0}$时，它就是一个原子的薛定谔方程。

均匀的气体是${\phi=\sqrt n\,e^{-ignt/\hbar}}$，代进去就能核对。现在轻轻搅它一下，

$$
\phi=\bigl(\sqrt n+a+ib\bigr)e^{-ignt/\hbar} ,
$$

$a$、$b$是很小的实数，随位置和时间变。它们各管一件事。

$a$管密度，因为${|\phi|^2\approx n+2\sqrt n\,a}$。$b$管相位，相位约是$\frac b{\sqrt n}$。波的相位从一处到另一处在变，原子就在流。

代进方程，只留$a$、$b$的一次项，实部、虚部分开写：

$$
\hbar\pdv at=-\frac{\hbar^2}{2m}\lap b,\qquad \hbar\pdv bt=\frac{\hbar^2}{2m}\lap a-2gna .
$$

$2gn$是这样来的。把$g|\phi|^2\phi$展开，实部的一次项是$3gna$。左边对$e^{-ignt/\hbar}$求导，也送来一份$gna$。两边相减，剩$2gna$。

前一式说，流得不匀，密度就变。后一式说，密度不匀，又回过来推着流动变。两件事互相推，就振动起来。

::anchor{id="thm-bogoliubov-spectrum"}
**定理（博戈留波夫谱，Bogoliubov spectrum）**　均匀、稀薄的玻色气体处在绝对零度，几乎全部凝聚。排斥很弱，只在碰到时才有，再添一个原子因此要多付能量$gn$，${g>0}$。那么动量是${p=\hbar k}$的元激发，能量是${E=\sqrt{\varepsilon_k(\varepsilon_k+2gn)}}$，${\varepsilon_k=\frac{\hbar^2k^2}{2m}}$。它的:term[朗道临界速度]{id="physics.condensed-matter.landau-critical-velocity"}是${v_{\mathrm c}=\sqrt{\frac{gn}m}}$，正好等于长波的声速。

:::proof
**证明**：取波矢是$\vb k$的起伏，$\lap$就换成$-k^2$，两式成为

$$
\hbar\dot a=\varepsilon_kb,\qquad\hbar\dot b=-(\varepsilon_k+2gn)a .
$$

再求一次导，${\hbar^2\ddot a=-\varepsilon_k(\varepsilon_k+2gn)a}$。这是简谐振动，角频率$\omega$满足${\hbar\omega=E}$。每份能量是$\hbar\omega$，和:term[声子]{id="physics.condensed-matter.phonon"}一样。这一步下一小节用算符补上。

再算临界速度。由${\varepsilon_k=\frac{p^2}{2m}}$，

$$
\frac Ep=\sqrt{\frac{gn}m+\frac{p^2}{4m^2}} .
$$

它总比$\sqrt{\frac{gn}m}$大，$p$趋于 0 时无限靠近，所以下确界就是$\sqrt{\frac{gn}m}$。长波时${\omega\approx k\sqrt{\frac{gn}m}}$，这是声波，速度也是它。
:::

读法：波长很长时，$E$和$p$成正比，是一大群原子一起疏密。波长很短时，${E\approx\varepsilon_k+gn}$，是一个原子单独跑，只多付$gn$。

:term[超流]{id="physics.condensed-matter.superfluidity"}靠的是长波的那一头。没有排斥时，小动量几乎不要钱，能量按$p^2$变小。有了排斥，推一个就推动一片，小动量也得照声音付账，能量只按$p$变小。

1947 年，博戈留波夫（Nikolay Bogoliubov）算出了这个式子。那时没有这样的气体，它等了五十年才有人直接去量，见例 1。

边界情况：$g$是负的，原子互相吸引，根号里就可能是负数，见第 6 题。

### 换成算符，还是那两条方程

绝对零度时，为什么还有原子不在最低的状态里？液氦里九成都不在。把$\hat\psi$当成一个数，看不出缘故，能量按份收也没有来历。两件事都要留着[产生、湮灭算符](lesson:physics.quantum-mechanics.second-quantization#def-creation-operator)来算。

箱子体积是$V$，对边首尾相接，状态用波矢$\vb k$来编。碰一次，取走两个原子，再放回两个，总动量不变：

$$
\hat H=\sum_{\vb k}\varepsilon_k\,\hat a_{\vb k}^\dagger\hat a_{\vb k}+\frac g{2V}\sum_{\vb k,\vb k',\vb q}\hat a_{\vb k+\vb q}^\dagger\hat a_{\vb k'-\vb q}^\dagger\hat a_{\vb k'}\hat a_{\vb k} .
$$

${\vb k=0}$的状态里原子极多，个数记作$N_0$。照前面的理由，把$\hat a_0$、$\hat a_0^\dagger$都当成数$\sqrt{N_0}$。这一步是近似，承认它，后面都能推全。

四个算符里，至少两个要落在${\vb k=0}$上，这一项才大。留下来的有两类。

一类是${\hat a_{\vb k}^\dagger\hat a_{\vb k}}$，一个凝聚的原子和一个$\vb k$上的相碰，碰完还是这两样。取走时，$\vb k$上的那个可以排在前，也可以排在后。放回时也一样，二乘二是四种配法：

$$
\hat a_0^\dagger\hat a_{\vb k}^\dagger\hat a_{\vb k}\hat a_0,\quad\hat a_{\vb k}^\dagger\hat a_0^\dagger\hat a_{\vb k}\hat a_0,\quad\hat a_0^\dagger\hat a_{\vb k}^\dagger\hat a_0\hat a_{\vb k},\quad\hat a_{\vb k}^\dagger\hat a_0^\dagger\hat a_0\hat a_{\vb k} .
$$

每种的系数是${\frac{gN_0}{2V}\approx\frac{gn}2}$，共$2gn$。

可是原子总数$N$固定，$\vb k$上多一个，凝聚体就少一个。四个算符都落在 0 上的那一项，也跟着变：

$$
\frac g{2V}N_0^2=\frac g{2V}\Bigl(N-\sum_{\vb k\ne0}\hat a_{\vb k}^\dagger\hat a_{\vb k}\Bigr)^2\approx\frac{gn}2N-gn\sum_{\vb k\ne0}\hat a_{\vb k}^\dagger\hat a_{\vb k} .
$$

这里省下$gn$。一增一减，合起来多付$gn$。

另一类是两个凝聚的原子相碰，一个去$\vb k$，一个去$-\vb k$，或者倒过来。于是，除去一个常数，

$$
\hat H\approx\sum_{\vb k\ne0}\Bigl[(\varepsilon_k+gn)\hat a_{\vb k}^\dagger\hat a_{\vb k}+\frac{gn}2\bigl(\hat a_{\vb k}^\dagger\hat a_{-\vb k}^\dagger+\hat a_{-\vb k}\hat a_{\vb k}\bigr)\Bigr] .
$$

式子里有一次放两个的项。照[个数守恒的定理](lesson:physics.quantum-mechanics.second-quantization#thm-number-conservation)，取和放的个数不等，${\vb k\ne0}$的原子个数就不守恒。那两个原子是从凝聚体里来的。凝聚体已经当成了数，像一座取不完的仓库。

取海森伯绘景（Heisenberg picture）。由${i\hbar\dv{}t\hat a_{\vb k}=\comm{\hat a_{\vb k}}{\hat H}}$，

$$
i\hbar\dv{\hat a_{\vb k}}t=(\varepsilon_k+gn)\hat a_{\vb k}+gn\,\hat a_{-\vb k}^\dagger ,
$$

$\hat a_{-\vb k}^\dagger$的方程是它的共轭转置。令${\hat X=\hat a_{\vb k}+\hat a_{-\vb k}^\dagger}$，${\hat Y=\hat a_{\vb k}-\hat a_{-\vb k}^\dagger}$，一加一减，

$$
i\hbar\dv{\hat X}t=\varepsilon_k\hat Y,\qquad i\hbar\dv{\hat Y}t=(\varepsilon_k+2gn)\hat X .
$$

拿$\hat X$当$2a$，拿另一个当$2ib$，正是上一小节的那两条。$\hat X$是密度的起伏，$\hat Y$是相位的起伏。

两样互相推着变，像[谐振子](lesson:physics.quantum-mechanics.oscillator-ladder)的位置和动量。那里的升降算符，是先把两样各自缩放到一样大，再加起来。

照样办。把$\hat X$乘上$\sqrt{\frac E{\varepsilon_k}}$，把$\hat Y$乘上它的倒数。${\varepsilon_k+2gn}$就是$\frac{E^2}{\varepsilon_k}$，所以两条方程的系数都成了$E$。

加起来的那个算符，随时间只转相位。下面的$\frac12$，是为了让对易子正好是 1。

::anchor{id="thm-bogoliubov-transformation"}
**定理（博戈留波夫变换，Bogoliubov transformation）**　设$\hat a_{\vb k}$是玻色子的湮灭算符，${gn>0}$，${\hat H=\sum_{\vb k\ne0}\hat h_{\vb k}}$，${\hat h_{\vb k}=(\varepsilon_k+gn)\hat a_{\vb k}^\dagger\hat a_{\vb k}+\frac{gn}2(\hat a_{\vb k}^\dagger\hat a_{-\vb k}^\dagger+\hat a_{-\vb k}\hat a_{\vb k})}$。记${\hat X=\hat a_{\vb k}+\hat a_{-\vb k}^\dagger}$，${\hat Y=\hat a_{\vb k}-\hat a_{-\vb k}^\dagger}$，规定${\hat\beta_{\vb k}=\frac12\sqrt{\frac E{\varepsilon_k}}\,\hat X+\frac12\sqrt{\frac{\varepsilon_k}E}\,\hat Y}$，$E$是博戈留波夫谱。那么$\hat\beta$满足玻色子的对易关系，而且${\hat H=\sum_{\vb k\ne0}E\,\hat\beta_{\vb k}^\dagger\hat\beta_{\vb k}}$加一个常数。

:::proof
**证明**：直接代入，用${E^2=\varepsilon_k(\varepsilon_k+2gn)}$，得${i\hbar\dv{}t\hat\beta_{\vb k}=E\hat\beta_{\vb k}}$，也就是${\comm{\hat\beta_{\vb k}}{\hat H}=E\hat\beta_{\vb k}}$。

把它写成${u\,\hat a_{\vb k}+w\,\hat a_{-\vb k}^\dagger}$，两个系数是两项的和与差：

$$
u=\frac12\Bigl(\sqrt{\tfrac E{\varepsilon_k}}+\sqrt{\tfrac{\varepsilon_k}E}\Bigr),\qquad w=\frac12\Bigl(\sqrt{\tfrac E{\varepsilon_k}}-\sqrt{\tfrac{\varepsilon_k}E}\Bigr) .
$$

${\comm{\hat\beta_{\vb k}}{\hat\beta_{\vb k}^\dagger}=u^2-w^2=1}$。$\hat\beta_{\vb k}$和$\hat\beta_{-\vb k}$的对易子是${uw-wu=0}$，波矢不相关的当然对易。

所以${\hat H-\sum E\hat\beta^\dagger\hat\beta}$和每个$\hat\beta$、$\hat\beta^\dagger$都对易。原来的产生、湮灭算符可以由它们倒解出来，也就都和它对易。

它只含两个算符的乘积。里面要是还剩一项，拿它和某个产生或湮灭算符取对易子，就会得出一个算符，不是 0。所以它只能是一个常数。
:::

读法：$\hat\beta^\dagger\hat\beta$的取值是${0,1,2,\dots}$，能量就是一份份的$E$。上一小节欠的一步补上了。

$\hat\beta_{\vb k}^\dagger$是两种做法的叠加（superposition）：在$\vb k$上放一个原子，或者从$-\vb k$上取走一个。两种做法给液体添的动量都是$\hbar\vb k$。所以一个元激发不是一个原子，是许多原子合起来的一份动作。

这一小节开头的问题，也有了答案。能量最低的状态里，每个$\hat\beta_{\vb k}$都取不出东西，$\hat a_{\vb k}$却取得出。两个凝聚的原子一碰，就有一对去了$\vb k$和$-\vb k$，绝对零度也拦不住。稀薄的气体里这样的原子通常不到百分之一，液氦里排斥太强，有九成左右。

前面那个疙瘩就松开了。没有阻力的是整个液体，因为整个液体没有便宜的激发可放。落在最低状态的原子有几成，是另一笔账。

### 液氦的曲线有一个坑

液氦里原子一个挨一个，上面的近似不能用。它的[激发谱](lesson:physics.condensed-matter.superfluidity#def-elementary-excitation)要靠很重的计算，这里不推，直接看量到的。

![横轴是动量除以 ħ，从 0 到每埃 2 出头；纵轴是能量，折合成开，从 0 到 16。蓝色粗线是液氦-4，从原点几乎笔直地升起，在 1.1 处到顶，约 14 开，再往下落，在 1.93 处落到谷底，约 8.6 开，标着旋子，然后又往上升。从原点出发有一条很陡的直线，标着声速每秒 238 米，和蓝线的开头几乎重合。另一条平得多的绿线标着切线，每秒约 58 米，在谷底稍右的圆点处碰到蓝线。虚线是一个单独的氦原子，是一条抛物线，开头在蓝线下面，后来穿到上面](helium-curve.svg)

开头一段是直的，那是声音，每秒$238\,\mathrm m$。后面却有一个坑。

::anchor{id="def-roton"}
没有加压的液氦-4，激发谱在${\frac p\hbar\approx1.93\,\text{Å}^{-1}}$处有一个极小，能量折合约$8.6\,\mathrm K$。这附近的元激发叫作:term[旋子]{id="physics.condensed-matter.roton"}（roton）。

读法：动量很大，能量却偏低的一种激发。为什么起这个名：朗道起初猜它和液体的旋转有关。名字留了下来，不表示真有一个小漩涡在转。边界情况：它的波长是$3.3\,\text{Å}$，和原子的间距差不多，所以说它是「声音」已经不合适。

1941 年朗道以为这个极小在${p=0}$处。1947 年，他为了合上热学的数据，把它挪到了现在的位置。十来年以后，中子散射直接量出了这条曲线，坑就在那里。

现在画切线。从原点抬起一条直线，它先碰到的不是开头那一段，是坑底稍右的地方，

$$
v_{\mathrm c}\approx\frac{8.74\,\mathrm K\times\kB}{\hbar\times1.98\,\text{Å}^{-1}}\approx58\,\mathrm{m/s} .
$$

声速是它的四倍。给液氦定上限的不是:term[声子]{id="physics.condensed-matter.phonon"}，是旋子。

可是平常的液氦远到不了。在细管子里，多半每秒几厘米到几米，阻力就回来了。判据错了吗？

没有错。判据的前提是「只有元激发」，液氦却还会冒出一整条:term[涡旋]{id="physics.condensed-matter.quantized-vortex"}（vortex）。它的能量和动量之比小得多，所以先冒出来，见[量子涡旋与二维的相变](lesson:physics.condensed-matter.quantized-vortices)。

要看见旋子的那条线，得叫涡旋来不及冒出来。兰开斯特大学的麦克林托克（Peter McClintock）等人把液氦加压，让一个带负电的离子在里面跑。离子极小，电场又推得急，在这样的压强下，它跑到旋子的那条线，涡旋还没有长成。

低于这条线，离子几乎不受拖，一路加速。越过它，阻力忽然出现。

1985 年，他们冷到约$80\,\mathrm{mK}$，压强取 13 到 25 个大气压上下，由阻力倒推临界速度。结果和照旋子的坑算出来的差不到$1.5\%$，只是随压强变的快慢，量到的比算的陡一些。朗道的判据，等了四十四年，量准了。

### 普通的那一份是什么

温度不是 0，液体里就有一群元激发在飞。它们互相撞，也撞墙，合起来像一团气体。

这团气体就是普通部分。它有黏度，因为它会把动量带来带去。液体的熵也全在它身上，因为底子还是能量最低的那一个状态，只有一种样子。

细缝里，元激发撞在壁上，停住了。底子流得比$v_{\mathrm c}$慢，放不出新的元激发，就照样滑过去。

也看得出为什么$1\,\mathrm K$时普通部分只剩$0.7\%$。一个:term[旋子]{id="physics.condensed-matter.roton"}要$8.6\,\mathrm K$，冷到这里已经很少。

于是:term[二流体模型]{id="physics.condensed-matter.two-fluid-model"}有了来历。知道了激发谱，$\rho_{\mathrm n}$、熵和热容就都能由它算，不用一样一样另设。

### 热的一头压强高

再来验「不带熵」。1938 年 2 月，艾伦（John Allen）和琼斯（Harry Jones）报告了一件怪事。隔着细粉塞子给液氦加热，液体反而往热的一边涌。热得厉害时，它从管口喷出来，像一道喷泉。

![两只并排的容器，底下有通道相连，通道里塞着细粉。左边写着冷一点，液面低；右边写着热一点，液面高出一截。绿色箭头表示刚加热时，超流部分从左边穿过塞子往右边流](two-tanks.svg)

::anchor{id="thm-fountain-pressure"}
**定理（喷泉效应，fountain effect）**　两只容器盛着转变点以下的液氦-4，各自处在平衡，中间的塞子只让超流部分慢慢通过。温度差一点点$\Delta T$，流动停下时，两边的压强差是${\Delta P=\rho s\,\Delta T}$，热的一边压强高。$\rho$是液体的密度，$s$是每单位质量的熵。

:::proof
**证明**：让$\dd N$个原子从一边穿到另一边。穿过去的是超流部分，不带熵，所以两边的熵都不变。两边的体积也不变。

[化学势](lesson:physics.thermal-physics.chemical-potential#def-chemical-potential)（chemical potential）$\mu$的定义，正是熵和体积不变时，多一个原子要添的内能（internal energy）。原子从$\mu$高的一边穿到低的一边，总内能就少掉一些，变成流动的动能。流动停住，两边的$\mu$必须相等。

$\mu$随温度和压强变。由${G=\mu N}$和[$G$的微分](lesson:physics.thermal-physics.chemical-potential#thm-mu-free-energy)，每个原子有${\dd\mu=-\frac SN\dd T+\frac VN\dd P}$。令它等于 0，${\dd P=\frac SV\dd T}$。而$\frac SV$就是$\rho s$。
:::

读法：加热使$\mu$降低，超流部分就往那边去，直到压强把$\mu$顶回来。

平常的液体为什么不这样？平常的液体流过去时带着自己的熵，还会把热带到冷的一边，两边很快拉平。这里热几乎过不去，因为带熵的那一份被塞子卡住了。

边界情况：温差不小时，$s$一路在变，要一小段一小段加起来。塞子不够细，普通部分漏回去，差就小一些。

:term[二流体模型]{id="physics.condensed-matter.two-fluid-model"}还许出一种新的波。两份对着走，总密度不变，挤来挤去的是熵，也就是温度。

::anchor{id="def-second-sound"}
超流的液体里，超流部分和普通部分对着振动、温度一起一伏地往前传的波，叫作第二声（second sound）。

读法：热不是慢慢渗过去，而是一下一下跑过去。为什么叫「声」：它也是一种波，有自己的速度。边界情况：普通的声音是两份一起疏密，跑每秒$238\,\mathrm m$。在$1$到$2\,\mathrm K$，第二声每秒只跑不到 21 米。

它的速度这里不推，要先写出两份各自的运动方程。用它来判蒂萨和朗道谁对，见第 7 题。

### 这些结果管到哪里

- 朗道判据只用能量和动量守恒，绝对零度的均匀液体都能用。靠不靠得住，看收能量的办法有没有漏算。
- 博戈留波夫谱只管稀薄、排斥很弱的气体，实验合得很好。液氦里它只剩大意：小动量的激发是声音。
- 液氦-3 的原子是费米子，要冷到千分之几开才:term[超流]{id="physics.condensed-matter.superfluidity"}。原子得先结成对，和电子在:term[超导]{id="physics.condensed-matter.superconductivity"}体里的办法相近，见[库珀对与 BCS 理论](lesson:physics.condensed-matter.bcs-theory)。

## 几何图像

讲解里液氦的那幅图，要紧的是两条直线。陡的一条和曲线的开头相切，平的一条在坑底右边相切。两条线的斜率差四倍，全因为曲线中途掉了下来。

下面是弱排斥的气体，没有坑。

:::anim{component="function-plot"}
range: { x: [0, 2], y: [0, 5] }
functions:
  - expr: "sqrt(x^2*(x^2 + 2*g))"
    label: |
      有排斥
  - expr: "x^2"
    label: |
      没有排斥
  - expr: "sqrt(2*g)*x"
    label: |
      声音的直线
sliders:
  - name: g
    min: 0
    max: 1
    step: 0.01
    default: 0.6
    label: |
      再添一个原子要多付的能量$gn$
:::

横轴（图上写作 x）是动量，纵轴（图上写作 y）是能量，单位取得使单个原子的能量正好是$x^2$。直线从下面贴着曲线的开头，斜率就是临界速度。

把滑块推到 0，直线倒在横轴上，曲线变成抛物线。这时不管多慢，都放得出激发。

## 例题

### 例 1　同一团原子，听它和踢它

2002 年，以色列魏茨曼研究所的人用两束激光去碰一团凝聚的铷-87。每次给它一份选定的动量，再看它收下多少能量。在团的中心，再添一个原子要多付的能量$gn$，折成频率是${\frac{gn}h=1.91\,\mathrm{kHz}}$。原子质量取$1.443\times10^{-25}\,\mathrm{kg}$，温度低得可以当成绝对零度。

（1）照均匀气体算，中心的临界速度是多少？

（2）波长$6.0\,\mu\mathrm m$和$0.50\,\mu\mathrm m$的两种起伏，一份能量折成频率各是多少？哪一种像声音，哪一种像单个原子？

（3）他们量到长波每秒走$2.0\,\mathrm{mm}$。和（1）差在哪里？

**为什么想到这么做**：只要知道$gn$，[博戈留波夫谱](lesson:physics.condensed-matter.superfluidity#thm-bogoliubov-spectrum)就整条定了。像声音还是像原子，看$\varepsilon_k$和$gn$哪个大。

**推导**：（1）

$$
v_{\mathrm c}=\sqrt{\frac{gn}m}=\sqrt{\frac{6.626\times10^{-34}\times1910}{1.443\times10^{-25}}}\,\mathrm{m/s}\approx2.96\,\mathrm{mm/s} .
$$

（2）波长是$\lambda$时，单个原子的能量折成频率是$\frac h{2m\lambda^2}$。两种波长分别给出$63.8\,\mathrm{Hz}$和$9.18\,\mathrm{kHz}$。代进谱，${\frac{2gn}h=3.82\,\mathrm{kHz}}$，

$$
\sqrt{0.0638\times3.884}\,\mathrm{kHz}\approx0.498\,\mathrm{kHz},\qquad\sqrt{9.18\times13.00}\,\mathrm{kHz}\approx10.9\,\mathrm{kHz} .
$$

长的那种，照声音算是${\frac{v_{\mathrm c}}\lambda\approx0.494\,\mathrm{kHz}}$，几乎一样。照单个原子算只有$0.064\,\mathrm{kHz}$，声音的估计是它的近八倍。它是声音。

短的那种，照单个原子算是$9.18\,\mathrm{kHz}$。再添上$gn$的一份，是$11.1\,\mathrm{kHz}$，只差百分之二。它是一个被踢出去的原子。

（3）原子团不均匀，中心最密，到边上密度是 0。长波盖住整团，走的是各处合起来的速度。论文照这团气体的形状算，要乘上约$0.68$，得$2.01\,\mathrm{mm/s}$。量到的是${2.0\pm0.1}$。

同一团气体，轻轻碰是一片声音，重重踢是一个原子。1947 年写下的式子，两头都对上了。

### 例 2　差千分之一开，液面高多少

两只敞口的容器盛着$1.600\,\mathrm K$的液氦-4，底下用细粉塞子相连。把右边加热到$1.601\,\mathrm K$。这时每克液氦的熵是$0.284\,\mathrm{J/K}$，密度是$0.145\,\mathrm{g/cm^3}$。${g_0=9.8\,\mathrm{m/s^2}}$是重力加速度。

（1）稳定以后，哪一边的液面高，高多少？液面上方的气压差不计。

（2）要是超流部分其实也带一点熵，每单位质量是$s_{\mathrm s}$，高度差会怎样？这个实验能不能验「不带熵」？

**为什么想到这么做**：温差只有千分之一开，$s$当作不变，直接用[喷泉效应](lesson:physics.condensed-matter.superfluidity#thm-fountain-pressure)。压强差由多出来的液柱给出。第二问把证明重走一遍，只改「不带熵」那一句。

**推导**：（1）热的右边高。${\rho g_0\Delta h=\rho s\,\Delta T}$，密度消掉了，

$$
\Delta h=\frac{s\,\Delta T}{g_0}=\frac{284\times0.001}{9.8}\,\mathrm m\approx2.9\,\mathrm{cm} .
$$

千分之一开，换来将近三厘米。

（2）这里的$\mu$按单位质量算。每穿过去一单位质量，带走熵$s_{\mathrm s}$。一边的内能少掉${\mu+Ts_{\mathrm s}}$，另一边多出同样写法的一份，$\mu$、$T$各取自己那边的。流动停下，两份相等：

$$
\Delta\mu+s_{\mathrm s}\,\Delta T=0 .
$$

喷泉效应的证明给出${\Delta\mu=-s\,\Delta T+\frac{\Delta P}\rho}$，代进去，

$$
-s\,\Delta T+\frac{\Delta P}\rho+s_{\mathrm s}\,\Delta T=0 ,
$$

所以${\Delta P=\rho(s-s_{\mathrm s})\Delta T}$，液面差变小。

$s$还能用另一种办法量：从最低的温度起，一点点加热，把热量除以温度加起来。两种办法给出同一个$s$，在量得准的范围里，$s_{\mathrm s}$就是 0。后来的测量正是这样。一把尺子，加上一次量热，竟量出了一份液体没有熵。

## 常见误区

- 「凝聚了，就是超流。」没有作用的气体在绝对零度全部凝聚，临界速度却是 0。要有排斥，小动量的激发才贵得起来。
- 「液氦有一成原子凝聚，所以有一成是:term[超流]{id="physics.condensed-matter.superfluidity"}的。」两个比例说的不是一回事。接近绝对零度时，前者约一成，后者是全部。
- 「$8.6\,\mathrm K$比$2.17\,\mathrm K$高，所以液氦里没有:term[旋子]{id="physics.condensed-matter.roton"}。」少，不等于没有。旋子的动量在一个球壳上，那里状态极多，$1\,\mathrm K$以上普通部分主要就是它。
- 「超流的临界速度是一个定数。」同一种液体，管子粗细、障碍的样子、加不加压都会改它，因为先冒出来的东西不同，有时是旋子，有时是涡旋。朗道的$58\,\mathrm{m/s}$是没有加压时旋子的那条线。
