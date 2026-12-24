---
id: physics.analytical-mechanics.hamiltonian-chaos
title: |
  哈密顿系统中的混沌
goal: |
  会用庞加莱截面区分规则运动和混沌运动，并知道可积系统受到扰动后会怎样（KAM 定理）。
prerequisites: [physics.analytical-mechanics.action-angle-variables, math.ode.chaos]
minutes: 86
summary: |
  受扰动的可积系统：多数不变环面保留，共振处出现混沌。
status: reviewed
proofPolicy: sketch
---

## 这一节要回答的问题

1889 年，庞加莱（Henri Poincaré）研究三个天体在引力下的运动，得了瑞典国王设的奖。论文付印以后，他才发现自己错了。他本以为证明了运动是规矩的，其实它可以乱得画不出来。他只好自费重印，花的钱比奖金还多。

这里没有摩擦，也没有任何随机的成分。两个天体的运动本来规规矩矩。再添上一点小小的扰动，是立刻全乱，还是大部分照旧？一条轨道乱不乱，又怎么看得出来？

## 讲解

### 可积系统与不变环面

先看规矩的运动是什么样子。[作用量-角变量](lesson:physics.analytical-mechanics.action-angle-variables)第 6 题里，平面上的振子有两个互不牵连的方向。每个方向可以取一对:term[作用量变量]{id="physics.analytical-mechanics.action-variable"}（action variable）和:term[角变量]{id="physics.analytical-mechanics.angle-variable"}（angle variable）。两个作用量变量不变，两个角变量各自匀速转动。

两个角度合起来，是环面（torus）上的一点。四维的:term[相空间]{id="physics.analytical-mechanics.phase-space"}（phase space）几乎处处被这样的环面填满，每条轨道待在自己的那一个上。

::anchor{id="def-integrable-system"}
设$n$个:term[自由度]{id="physics.analytical-mechanics.degrees-of-freedom"}（degrees of freedom）的:term[哈密顿量]{id="physics.analytical-mechanics.hamiltonian"}（Hamiltonian）$H(q,p)$不显含时间。若有$n$个守恒量（conserved quantity）$F_1=H,F_2,\dots,F_n$，它们两两的:term[泊松括号]{id="physics.analytical-mechanics.poisson-bracket"}（Poisson bracket）为零，$\pb{F_i}{F_j}=0$，而且在相空间的任何一小块区域里，都有它们的梯度（gradient）线性无关的点，这个系统就叫作:term[可积系统]{id="physics.analytical-mechanics.integrable-system"}（integrable system）。

读法：有几个自由度，就有几个真正不同、又互不妨碍的守恒量。

「梯度线性无关」是说，没有哪一个是由别的凑出来的。不能要求处处如此。例如谐振子停在原点，$H$的梯度就是零。

边界情况：只有一个自由度时，$H$自己就是那一个守恒量。只要它在任何一小块区域里都不是常数，系统就可积。

::anchor{id="thm-liouville-arnold"}
定理（刘维尔-阿诺德定理，Liouville–Arnold theorem）：设系统可积，${F_1=c_1,\dots,F_n=c_n}$确定的集合有界、连通，而且在它的每一点，这$n$个守恒量的梯度都线性无关。那么它的形状是一个$n$维环面。在它附近，可以取作用量变量$I_1,\dots,I_n$和角变量$\theta_1,\dots,\theta_n$，使$H=H(I)$，$\dot I_k=0$，$\dot\theta_k=\omega_k(I)=\frac{\partial H}{\partial I_k}$。

读法：可积又跑不远的系统，换一组变量来看，不过是$n$个角度各自匀速地转。

:::proof
**证明思路**：把每个$F_k$都当作哈密顿量，它生成一个:term[相流]{id="physics.analytical-mechanics.phase-flow"}（phase flow）。泊松括号为零有两个后果。

- 每个$F_j$沿这些相流都[不变](lesson:physics.analytical-mechanics.poisson-brackets#thm-conserved-bracket)，所以它们都不离开这个集合。
- 这些相流先走哪一个、后走哪一个，结果一样。

$n$个可以交换次序的相流，作用在一个$n$维、有界、连通的集合上。这样的集合只能是环面，相流在上面就是各个角度的平移。

环面上有$n$个独立的回路（loop）。沿每个回路算$\frac{1}{2\pi}\oint\vb{p}\cdot\dd\vb{q}$，就得到$n$个作用量变量，和一个自由度时一样。
:::

::anchor{id="def-invariant-torus"}
定理里的环面，也就是$I_1,\dots,I_n$取定值的集合，叫作:term[不变环面]{id="physics.analytical-mechanics.invariant-torus"}（invariant torus）。轨道从它上面出发，就永远留在上面，角变量在上面匀速转动。

读法：「不变」说的是整个面。点在上面一直走，走不出这个面。

为什么单独起名：要看扰动以后规矩的运动还剩多少，就看这些环面还剩多少。

一个自由度时，环面只有一维，就是一圈闭合的:term[相轨道]{id="physics.analytical-mechanics.phase-trajectory"}（phase trajectory）。单摆来回摆的那些圈都是。[分界线](lesson:physics.analytical-mechanics.phase-space-liouville#def-separatrix)（separatrix）不是，上面的运动走不完一圈。

边界情况：

- 可积系统的运动不一定有界。自由粒子（free particle）可积，却一去不回，轨道不在环面上。
- 守恒量少一个就不同了。例如两个自由度，只有能量守恒。轨道可以在三维的能量面（energy surface）里到处走，混沌就可能出现。

::anchor{id="def-quasi-periodic"}
两个自由度时，环面是二维的，像甜甜圈的表面，轨道在上面以$\omega_1$、$\omega_2$绕两个方向转。$\frac{\omega_1}{\omega_2}$是有理数时，轨道转若干圈后闭合，是周期运动。$\frac{\omega_1}{\omega_2}$是无理数时，轨道永不闭合，越来越密地布满整个环面，这样的运动叫作准周期运动（quasi-periodic motion）。

读法：两个角度各有各的周期，单独看都在重复。合起来，却再也不会回到同一个状态。

为什么「布满」：$\theta_2$每转一圈，$\theta_1$增加$2\pi\frac{\omega_1}{\omega_2}$。在圆上每次转过无理数圈，留下的点是稠密（dense）的，见第 5 题。

边界情况：准周期不是混沌。两条相邻的轨道慢慢错开，不会按指数分开。频率之比很接近某个有理数时，要转很多圈，才看得出轨道没有闭合。

### 庞加莱截面

两个:term[自由度]{id="physics.analytical-mechanics.degrees-of-freedom"}时，:term[相空间]{id="physics.analytical-mechanics.phase-space"}是四维的，能量守恒把轨道限制在三维的能量面上，还是画不出来。

办法是切一刀。在能量面里取一个截面，例如${q_2=0}$、${p_2>0}$。只记下轨道每次穿过它时的$(q_1,p_1)$。三维里的连续运动，就变成平面上的一串点。

::anchor{id="def-poincare-section"}
这样的截面叫作:term[庞加莱截面]{id="physics.analytical-mechanics.poincare-section"}（Poincaré section）。从一次穿过到下一次穿过的对应$P$，叫作庞加莱映射（Poincaré map）。一个自由度、$H$随时间周期变化（周期$\tau$）的系统，每隔$\tau$记下一次$(q,p)$，也是庞加莱截面，这时$P$就是时间$\tau$的:term[相流]{id="physics.analytical-mechanics.phase-flow"}。

读法：像频闪照相，不看中间怎么走，只看每次到这里时在哪里。

为什么这样定义：它让规矩和混乱一眼就分得开。

- 有界的规则运动在:term[不变环面]{id="physics.analytical-mechanics.invariant-torus"}上。环面和截面交成闭合曲线，点就排在曲线上。频率之比是有理数时，只有有限个点。
- 混沌的轨道不在任何环面上，点看上去散成一片。

边界情况：截面要取得让轨道反复穿过它。轨道也可能从某时起不再穿过，例如跑向了无穷远。这时截面上只留下有限个点，什么也说明不了。

::anchor{id="thm-area-preserving"}
定理：设一个自由度的系统受周期驱动，$H$的二阶偏导数连续，运动都能进行到一个周期以后。那么它的庞加莱映射保持面积。

:::proof
**证明思路**：$P$是时间$\tau$的相流。由:term[刘维尔定理]{id="physics.analytical-mechanics.liouville-theorem"}（Liouville's theorem），[相流保持面积](lesson:physics.analytical-mechanics.phase-space-liouville#thm-liouville)，$H$显含时间时也成立。
:::

读法：在截面上圈出一块地方，映射一次，形状变了，大小不变。两个自由度时，用$(q_1,p_1)$作坐标，庞加莱映射也保持面积。证明要用到相空间更多的结构，这里从略。

保持面积有一个直接的后果：截面上不会有吸引子（attractor）。吸引子要把附近一整片都吸过去，面积就得缩小。

[耗散系统](lesson:math.ode.chaos#def-dissipative)（dissipative system）的混沌，可以落在奇怪吸引子（strange attractor）上。哈密顿系统的混沌，是截面上的一片「混沌海」（chaotic sea）。海里常常夹着规则运动的「岛」（island）。

### 标准映射

设想一个没有摩擦的转子（rotor），每隔单位时间被敲一下。敲的轻重和它当时的角度有关：

$$
H=\frac{p^2}{2}+K\cos q\sum_n\delta(t-n) .
$$

两次敲击之间，转子匀速转动。敲击使$p$突然改变$K\sin q$。所以每过一个周期，

$$
p_{n+1}=p_n+K\sin q_n,\qquad q_{n+1}=q_n+p_{n+1}.
$$

::anchor{id="def-standard-map"}
映射$p_{n+1}=p_n+K\sin q_n$、$q_{n+1}=q_n+p_{n+1}$，其中$q$、$p$都取模$2\pi$，叫作:term[标准映射]{id="physics.analytical-mechanics.standard-map"}（standard map），$K$是参数。

读法：先按角度敲一下，改变转速，再按新的转速转过去。

为什么拿它当例子：它是周期驱动系统的庞加莱映射，只有一个参数，式子极短。规则的曲线、成串的岛、混沌，它却全都有。许多系统在共振（resonance）附近，也可以近似成它。

$p$也可以取模。把它加上$2\pi$，$q$只是多转一整圈，和没加一样。

边界情况：${K=0}$时没有敲击，$p$不变，每条水平线都是不变曲线，系统可积。$K$很大时，敲击不再是小扰动，混沌占了大部分地方。

::anchor{id="thm-standard-map-area"}
定理：标准映射保持面积。

:::proof
**证明**：它的雅可比矩阵（Jacobian matrix）是

$$
\frac{\partial(q_{n+1},p_{n+1})}{\partial(q_n,p_n)}=\begin{pmatrix}1+K\cos q_n&1\\K\cos q_n&1\end{pmatrix} .
$$

行列式（determinant）是${(1+K\cos q_n)-K\cos q_n=1}$。它就是小块面积放大的倍数。
:::

读法：不管敲得多重，一片初始状态占的地方，一直一样大。

::anchor{id="def-elliptic-hyperbolic"}
设平面上的映射保持面积、也不翻面，在不动点（fixed point）处的雅可比矩阵行列式是$1$，两个特征值（eigenvalue）满足$\lambda_1\lambda_2=1$。迹（trace）的绝对值小于$2$时，特征值是单位圆上的一对共轭复数，这样的不动点叫作椭圆不动点（elliptic fixed point）。迹的绝对值大于$2$时，特征值是互为倒数的两个实数，叫作双曲不动点（hyperbolic fixed point）。

读法：只看线性化（linearization），椭圆不动点附近的点绕着它转，跑不远。双曲不动点附近的点，沿一个方向被拉开，沿另一个方向被压近。

名字也从这里来，前一种点沿小椭圆走，后一种点落在双曲线上。

边界情况：迹的绝对值恰好是$2$时，两个特征值相等，都是$1$或都是$-1$。线性化判断不了，要看更高阶的项。

标准映射在$(0,0)$和$(\pi,0)$各有一个不动点，设${K>0}$：

- $(0,0)$是双曲的，对应摆倒立的位置。第 4 题看它怎样把点拉开。
- $(\pi,0)$对应摆在最低处，$K$较小时是椭圆的。$K$太大，它也变成双曲的，界限在哪里，见第 3 题。

### KAM 定理

标准映射里，${K=0}$时全是不变曲线。敲得很轻时，它们还在吗？

::anchor{id="thm-kam"}
定理（:term[KAM 定理]{id="physics.analytical-mechanics.kam-theorem"}，Kolmogorov–Arnold–Moser theorem，KAM）：设${n\ge2}$，${H=H_0(I)+\varepsilon H_1(\theta,I)}$，$H_0$、$H_1$足够光滑，$I$在一个有界的区域里变。又设频率${\omega(I)=\frac{\partial H_0}{\partial I}}$随$I$的变化不退化，即${\det\frac{\partial^2H_0}{\partial I^2}\ne0}$。给定${\gamma>0}$、${\tau>n-1}$，只要$\varepsilon$足够小，频率对所有非零整数向量$\vb{k}$都满足${|\vb{k}\cdot\omega|\ge\frac{\gamma}{|\vb{k}|^\tau}}$、又不紧靠区域边界的:term[不变环面]{id="physics.analytical-mechanics.invariant-torus"}，都保留下来，只是稍微变形。被破坏的环面所占的比例，随$\varepsilon\to0$趋于零。

读法：频率离共振足够远的环面，经得起小小的扰动。扰动越轻，留下的越多。

$\vb{k}\cdot\omega=0$就是共振，两个自由度时，它说频率之比是有理数。不等式要求的更多：不但不共振，还要离每一个共振都有一段距离。$\vb{k}$里的整数越大，要求的距离越短。

:::proof
**证明思路**：想用:term[正则变换]{id="physics.analytical-mechanics.canonical-transformation"}（canonical transformation），把$\varepsilon H_1$里依赖$\theta$的部分消掉。这时:term[生成函数]{id="physics.analytical-mechanics.generating-function"}（generating function）的傅里叶系数（Fourier coefficient）里，会出现分母$\vb{k}\cdot\omega$。

频率接近共振时，有些分母很小，叫作小分母（small divisors）。系数变得很大，级数可能发散。满足上面的不等式，分母就不会太小。

科尔莫戈罗夫（A. N. Kolmogorov）1954 年想到用类似牛顿迭代（Newton's method）的办法。每做一步，扰动从$\varepsilon$压到大约$\varepsilon^2$的量级。收敛得极快，压过了小分母的影响。阿诺德（V. I. Arnold）和莫泽（J. Moser）在 1962 到 1963 年完成了证明。
:::

共振的环面不能这样处理。它们一般会破裂，变成一串岛，叫作岛链（island chain），中间夹着混沌层（chaotic layer）。

::anchor{id="def-arnold-diffusion"}
$n\ge3$个自由度时，$n$维的不变环面在$2n-1$维的能量面里隔不开地方，混沌轨道有可能沿着共振的网络，缓慢地漂到远处。这种运动叫作阿诺德扩散（Arnold diffusion）。

读法：一条线隔不开三维的房间，绕过去就行。维数差了不止 1，就挡不住。

两个:term[自由度]{id="physics.analytical-mechanics.degrees-of-freedom"}时不一样。二维的环面在三维的能量面里，像一层套一层的管壁。扰动小时，混沌的轨道夹在两层留下的管壁之间，跑不出去。:term[作用量变量]{id="physics.analytical-mechanics.action-variable"}就一直偏离不远。

边界情况：两个自由度时，要每个能量面上都留下管壁，还得另加一个条件。同一个能量面上，频率之比也要随环面变。例如${H_0=\frac12(I_1^2-I_2^2)}$在能量为零、${I_1=I_2}$的地方就不满足。那里共振的扰动可以让作用量变量一直变大。

阿诺德扩散的第一个例子，是阿诺德 1964 年构造的，名字由此而来。扰动越小，扩散越慢，常常慢得在很长的时间里都看不出来。

::anchor{id="def-lyapunov-exponent"}
取一条轨道，和离它很近的另一条。在两者还很近的时候，距离平均说来按$e^{\lambda n}$变化，$n$是迭代次数，这个$\lambda$叫作李雅普诺夫指数（Lyapunov exponent）。

读法：$\lambda$是正的，误差每过$\frac1\lambda$次迭代，平均放大到$e$倍。这就是[混沌初步](lesson:math.ode.chaos#def-sensitive)里说的敏感依赖。那里说的是吸引子上的点，这里说的是一片混沌区里的点。

为什么只在很近时算：混沌区只有那么大。距离长到和它差不多，就不再长了。严格的定义先让初始距离趋于零，再让迭代次数趋于无穷。

- 在混沌区里，${\lambda>0}$。
- 在不变曲线上，${\lambda=0}$。相邻两点只因频率略有不同而错开，距离大致按$n$的一次方增长，很久以后仍算得准。

边界情况：${\lambda>0}$还不等于混沌。点停在双曲不动点上一动不动，旁边的点却按指数离开它。混沌还要求轨道自己不趋于平衡、不趋于周期运动。

## 几何图像

![左右两幅，横轴都是 q，纵轴都是 p。左边 K = 0.6，大部分点排成曲线：中间是一圈套一圈的大岛，上下有从左到右贯穿的曲线，曲线之间夹着几串小岛，左右两边附近的点散成细带。右边 K = 1.2，点大片地散开，只剩下中间的大岛和几个小岛](standard-map.svg)

横轴是$q$，从$0$到$2\pi$。纵轴是$p$，正中间是${p=0}$，上下到$\pm\pi$。每个起点迭代几百次，每次画一个点。

左边${K=0.6}$，大部分点排成曲线：

- 中间的大岛，是绕着椭圆不动点$(\pi,0)$的规则运动。
- 上下从左贯穿到右的曲线，是:term[KAM 定理]{id="physics.analytical-mechanics.kam-theorem"}说的那种保留下来的不变曲线。
- 成串的小岛，是共振的:term[环面]{id="physics.analytical-mechanics.invariant-torus"}破裂后留下的岛链。
- 双曲不动点$(0,0)$在左右两边的中点。那附近的点散成一条细带，是很薄的混沌层。

右边${K=1.2}$，贯穿左右的不变曲线已经全部破裂。数值计算说，最后一条在${K\approx0.97}$时破裂。混沌连成一片，只剩下一些规则的岛。

## 例题

### 例 1　两个耦合振子的庞加莱截面

两个:term[自由度]{id="physics.analytical-mechanics.degrees-of-freedom"}的系统

$$
H=\frac12(p_1^2+p_2^2)+\frac12(q_1^2+q_2^2)+\varepsilon q_1^2q_2^2 .
$$

:term[庞加莱截面]{id="physics.analytical-mechanics.poincare-section"}取${q_2=0}$、${p_2>0}$。${\varepsilon=0}$时，截面上是什么样子？$\varepsilon$变大时会怎样？

**为什么想到这么做**：${\varepsilon=0}$时，两个振子互不耦合，截面可以直接写出来。${\varepsilon\ne0}$时只剩总能量守恒。

这个例子的两个频率都是$1$，和:term[作用量变量]{id="physics.analytical-mechanics.action-variable"}无关，不满足:term[KAM 定理]{id="physics.analytical-mechanics.kam-theorem"}的不退化条件。所以要另找办法，看有没有近似的守恒量。

**推导**：先看${\varepsilon=0}$。两个振子的能量${E_1=\frac12(p_1^2+q_1^2)}$和$E_2$各自守恒，:term[泊松括号]{id="physics.analytical-mechanics.poisson-bracket"}为零，系统可积。

两个频率都是$1$。第二个振子转一圈回到截面时，第一个也正好转了一圈。所以截面上每个点都不动，每条轨道只留下一个点。取${\vb{k}=(1,-1)}$，每个:term[环面]{id="physics.analytical-mechanics.invariant-torus"}都有${\vb{k}\cdot\omega=0}$，全是共振的。

再看${\varepsilon>0}$：

$$
\pb{E_1}{H}=\varepsilon\pb{E_1}{q_1^2q_2^2}=-2\varepsilon q_1p_1q_2^2 .
$$

它不恒为零，$E_1$不再守恒，能量在两个振子之间来回传。

$\varepsilon$很小时，两个振子的快转动几乎照旧，周期都约是$2\pi$。可以把$q_1^2q_2^2$对这个快转动取平均。平均值只依赖两个振子的能量和相位差，它近似守恒。

于是截面上的点每次只挪一点点。它沿着这个平均值的等值线（level curve）慢慢走，排成闭合曲线。

等值线里有一条经过鞍点（saddle point），是分界线。鞍点对应两个振子能量相等、相位差四分之一周期的运动。$\varepsilon$变大，或者总能量变大时，混沌一般最先在分界线附近出现，再逐渐扩大。

严格说明这些闭合曲线确实存在，得对平均以后的系统再用一次 KAM 定理，这里不展开。

点排成曲线，就好像系统还多着一个守恒量。点散开了，说明连近似的也没有了。

### 例 2　标准映射里的扩散

从双曲不动点$(0,0)$附近的混沌区里出发，不把$p$取模$2\pi$。${K=1.5}$时$p$会怎样变化？${K=0.6}$时呢？

**为什么想到这么做**：贯穿左右的不变曲线是一条走不过去的界线。映射把每条界线变成它自己，界线这边的点就到不了那边。所以只看这些曲线还在不在。

**推导**：${K=0.6}$时，$(0,0)$附近的混沌层，上下都有贯穿左右的不变曲线挡着。点只在有限的范围里来回，$p$永远不会跑远。

${K=1.5}$时，这些曲线已经全部破裂，混沌区在$p$方向连成一片。混沌区里的点，$p$的变化像:term[随机游走]{id="math.probability.random-walk"}（random walk）。取许多起点平均，$p^2$大致随迭代次数成正比地增大。$(\pi,0)$周围的岛还在，从岛里出发的点不会跑远。

平均说来，转子不断从敲击里得到能量，越转越快。冷原子（cold atoms）的实验里观察到过这种扩散。量子力学（quantum mechanics）里它过一阵反而会停下来，那是另一个故事。

现在回答开头的问题。扰动小时，大部分照旧，乱的只是共振附近薄薄的几层。扰动大了，薄层才连成一片。

一条轨道乱不乱，看它在截面上的点。排成线的是规则运动，散成一片的是混沌。

天体的运动不直接满足上面那条定理的条件，要用改造过的定理，第 7 题会谈到。庞加莱看到的乱，也出在共振附近。

## 常见误区

- 「能量守恒的系统都是可积的。」一个:term[自由度]{id="physics.analytical-mechanics.degrees-of-freedom"}时，能量一个守恒量就够了。两个以上自由度，只有能量一个守恒量时不够，可能混沌。
- 「受到扰动以后，所有:term[不变环面]{id="physics.analytical-mechanics.invariant-torus"}都会被破坏，运动立刻变得混沌。」:term[KAM 定理]{id="physics.analytical-mechanics.kam-theorem"}说，在它的条件下，扰动小时大多数环面只是变形。混沌区开始时很窄。
- 「混沌就是随机的。」哈密顿系统的运动完全由初值决定。混沌说的是对初值极其敏感，两条相邻的轨道在还很近时按指数分开，长时间无法预测。
- 「哈密顿系统的混沌和耗散系统一样，最后落到奇怪吸引子上。」:term[相流]{id="physics.analytical-mechanics.phase-flow"}保持体积，庞加莱映射保持面积，没有吸引子。从混沌海里出发的点，一直在海里游荡。
