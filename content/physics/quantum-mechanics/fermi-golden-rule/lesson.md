---
id: physics.quantum-mechanics.fermi-golden-rule
title: |
  费米黄金规则
goal: |
  会推出跃迁到连续态的速率（费米黄金规则），并用它计算简单的跃迁。
prerequisites: [physics.quantum-mechanics.time-dependent-perturbation, physics.thermal-physics.density-of-states]
minutes: 112
summary: |
  弱作用连着密集的末态，时间不太短也不太长时，速率约是$\frac{2\pi}\hbar|W|^2g$。
status: reviewed
---

## 这一节要回答的问题

霓虹灯管里，飞来的电子把一个氖（neon）原子撞到能量高的状态。它平均过约 20 纳秒放出一份红光，落回低处。

有的原子已经等了 100 纳秒，还没有放光。它在接下来的一纳秒里放光的机会，和刚撞上去的原子一模一样。放射性的核也是这样。

可是[含时微扰论](lesson:physics.quantum-mechanics.time-dependent-perturbation)算出的概率不是这样涨的。频率对上时，它先按$t^2$起步，越涨越快，后来又落回来。不分老幼的规律，从哪里冒出来？

## 讲解

### 一个末态会回头，许多个合起来不回头

原子放光，要把光也算进来，这一节还做不到，见[光子场和自发辐射](lesson:physics.quantum-field-theory.photon-field)。先看一个简单的例子。

量子点（quantum dot）是半导体里的一小块，关得住单个电子。在它旁边放一根又细又长的导线，电子就能漏过去。电子在量子点里的状态记作$\ket i$，能量是$E_i$。

导线像一个很长的盒子，电子在里面的状态是一个个驻波。它们记作$\ket f$，能量$E_f$一级挨着一级，导线越长，挨得越密。

两边是通的，所以在$\ket i$和每个$\ket f$之间，能量有一个不为 0 的:term[矩阵元]{id="physics.quantum-mechanics.matrix-element"}（matrix element）$W_{fi}$。它不随时间变。没有它时，$\ket i$、$\ket f$都是:term[本征态]{id="physics.quantum-mechanics.eigenstate"}（eigenstate），电子原来在哪里，就一直在哪里。

${t=0}$时电子在$\ket i$。只看导线里的一个状态，用[一阶公式](lesson:physics.quantum-mechanics.time-dependent-perturbation#thm-first-order-transition)。$W_{fi}$是常数，记${\omega_{fi}=\frac{E_f-E_i}\hbar}$，积分得

$$
P_{i\to f}(t)\approx\frac{|W_{fi}|^2}{\hbar^2}\,\frac{\sin^2(\omega_{fi}t/2)}{(\omega_{fi}/2)^2} .
$$

${E_f=E_i}$时，它是$\frac{|W_{fi}|^2t^2}{\hbar^2}$，越涨越快。能量对不上时，它涨一阵就落回 0，来回一趟用$\frac h{|E_f-E_i|}$。单看哪一个末态，都没有匀速上涨这回事。

再看全部末态。设导线的:term[能级]{id="physics.quantum-mechanics.energy-level"}（energy level）等间隔，相隔$\varepsilon$。有一级正好对着$E_i$，各个$|W_{fi}|$都是$w$。记${T=\frac h\varepsilon}$，概率以$\bigl(\frac{2\pi w}\varepsilon\bigr)^2$为单位：

| $t/T$ | 0.1 | 0.2 | 0.4 | 0.8 |
| --- | --- | --- | --- | --- |
| 正对着的一个 | 0.010 | 0.040 | 0.160 | 0.640 |
| 隔一级的两个 | 0.019 | 0.070 | 0.183 | 0.070 |
| 隔两级的两个 | 0.018 | 0.046 | 0.018 | 0.046 |
| 隔三级的两个 | 0.015 | 0.020 | 0.008 | 0.020 |
| 全部末态加起来 | 0.100 | 0.200 | 0.400 | 0.800 |

每一行都不匀速，合起来却正好匀速。

为什么会这样？到时刻$t$还没有落回过 0 的，是能量差不到$\frac ht$的那些。其中靠中间的，每一个涨到约$\frac{w^2t^2}{\hbar^2}$，个数却和$\frac1t$成正比，越来越少。两样乘起来，就和$t$成正比。

::anchor{id="def-continuum"}
设一组末态的能量挨得很密，在$E_i$附近，每单位能量里有$g$个。从开始到时刻$t$，${\frac ht}$一直比相邻两个的间隔$\frac1g$大得多，就说在这段时间里，这组末态当作连续态（continuum）。

读法：时间短，能量分不细，一级一级的看上去就连成一片。

为什么要带上时间：盒子再大也有边，能级总是一个个分开的。密不密，要看拿什么去比，这里拿来比的是$\frac ht$。

边界情况：同一根导线，等得久了，$\frac ht$缩到间隔那么小，就不能再当作连成一片。表里的$T$正是这个时候，后面会看到那时发生什么。

### 黄金规则

照上面的道理，把每个末态的概率加起来。为什么加概率，不加复数？末态两两正交，去问电子在哪一个，答案分得开。

以${x=E_f-E_i}$为横轴，每个末态分到$|W_{fi}|^2$乘

$$
\frac{4\sin^2(xt/2\hbar)}{x^2} .
$$

它是一个峰。中间高$\frac{t^2}{\hbar^2}$，到${x=\pm\frac ht}$第一次降到 0，再往外是一串矮得多的小峰。

时间加倍，峰高变为 4 倍，宽变为一半，面积就加倍。令${u=\frac{xt}{2\hbar}}$，面积是

$$
\frac{2t}\hbar\int_{-\infty}^{+\infty}\frac{\sin^2u}{u^2}\,\dd u=\frac{2\pi t}\hbar .
$$

右边用到积分等于$\pi$，证明见第 5 题。

末态很密时，一小段$\dd x$里约有$g\,\dd x$个，$g$是[态密度](lesson:physics.thermal-physics.density-of-states#def-density-of-states)（density of states）。所以总的概率约是${|W|^2g\cdot\frac{2\pi t}\hbar}$，它匀速地涨。

::anchor{id="thm-golden-rule"}
定理（:term[费米黄金规则]{id="physics.quantum-mechanics.fermi-golden-rule"}，Fermi's golden rule）：设系统的:term[哈密顿算符]{id="physics.quantum-mechanics.hamiltonian-operator"}（Hamiltonian operator）是${\hat H_0+\hat W}$，两部分都不随时间变，$\ket i$和许多末态$\ket f$都是$\hat H_0$的:term[本征态]{id="physics.quantum-mechanics.eigenstate"}，已经:term[归一化]{id="physics.quantum-mechanics.normalization"}（normalization），两两正交，能量是$E_i$和$E_f$，$\hat W$的:term[矩阵元]{id="physics.quantum-mechanics.matrix-element"}只在$\ket i$和末态之间不为 0。能量在$E$附近的末态，每单位能量有$g(E)$个，到其中一个的$|W_{fi}|^2$都约是同一个数$|W|^2$。${t=0}$时系统处在$\ket i$，时间$t$满足三条：（1）从$E_i$往两边，在比$\frac ht$宽得多的范围里，$|W|^2$和$g$几乎不变，更远处每一段同样宽的能量里，$|W|^2g$平均起来也不比这里大很多倍；（2）${\frac ht\gg\frac1{g(E_i)}}$；（3）${t\ll\tau}$。那么在时刻$t$，系统已经离开$\ket i$的概率约是$\frac t\tau$，其中${\frac1\tau=\frac{2\pi}\hbar|W|^2g(E_i)}$叫作:term[跃迁]{id="physics.quantum-mechanics.transition"}（transition）的速率（transition rate）。

:::proof
**证明思路**：$\hat W$只把$\ket i$和末态连起来，所以[系数的方程](lesson:physics.quantum-mechanics.time-dependent-perturbation#thm-coefficient-equations)里，末态的那一个右边只有一项，

$$
i\hbar\dv{c_f}t=W_{fi}\,e^{i\omega_{fi}t}\,c_i .
$$

第一步，把$c_i$换成 1，用到条件（3）。$|c_i|^2$等于 1 减去已经离开的概率，先设后者很小。最后算出它约是$\frac t\tau$，照条件（3），果然远小于 1。于是每个末态的概率就是前面的一阶公式。

第二步，把求和换成积分，用到条件（2）。峰宽约$\frac ht$，里面要有许多个末态，$g(E)\,\dd E$才数得准：

$$
\sum_f\frac{4|W_{fi}|^2\sin^2(xt/2\hbar)}{x^2}\approx\int|W|^2g(E)\,\frac{4\sin^2(xt/2\hbar)}{x^2}\,\dd E .
$$

第三步，把$|W|^2g$提到积分外面，用到条件（1）。九成的面积在${|x|<\frac ht}$里。

再往外，剩下的面积按$\frac1{|x|}$变小。比$\frac ht$宽得多的范围，就几乎包住了全部。更远处的$|W|^2g$平均起来又大不了很多，那里的一点可以不计。

剩下的积分是$\frac{2\pi t}\hbar$，这就得到$\frac t\tau$。
:::

读法：单位时间里离开的概率是$\frac1\tau$，和已经过了多久无关。它由两样东西定。每条路走起来有多容易，看$|W|^2$。同样能量的路有多少条，看$g$。

1927 年，狄拉克（Paul Dirac）研究原子怎样放光，先推出了它。费米（Enrico Fermi）后来讲原子核物理，在讲义里叫它「黄金规则」，名字就传开了。

第一步没有直接引用一阶公式的定理，因为它的条件在这里不成立。那条定理要求$\frac{Kt}\hbar$远小于 1，$K$不小于每一行的$|W_{fi}|$之和。末态越密，$K$越大，导线加长到 100 倍，它约变为 10 倍。

现在换一个理由。不去管每一行的和，只看各个末态的概率加起来是多少。它远小于 1，$c_i$的大小就一直接近 1。这样只说明前后合得上，还不是严格的证明。

$c_i$的相位还会慢慢多转一点。那等于$E_i$被末态推开一点点，和[定态微扰论](lesson:physics.quantum-mechanics.perturbation-theory)的二阶修正是一回事。下面把它算进$E_i$里。末态之间要是也有矩阵元，就先算进$\hat H_0$，再去找末态。

末态有无穷多个时，这些都照物理的办法用。严格的说法要泛函分析（functional analysis），这里不讲。

### 末态怎样数

$g$和$|W|^2$要配着用。$W$是到一个末态的:term[矩阵元]{id="physics.quantum-mechanics.matrix-element"}，$g$就把这样的末态一个一个地数。$g(E)$是每单位能量里的个数，和[态密度的定义](lesson:physics.thermal-physics.density-of-states#def-density-of-states)一样。

验一验单位：$|W|^2g$是能量，除以$\hbar$，正好是每秒。

末态是整个系统的状态，$E_f$是整个系统的能量。原子放出一个电子时，$E_f$包括剩下的离子和飞走的电子两份。

初态守在一小块地方时，导线或者盒子的大小是我们随手取的，结果不该和它有关。把盒子的体积加倍：

- 末态密了一倍，$g$变为 2 倍。
- 每个末态的:term[波函数]{id="physics.quantum-mechanics.wave-function"}（wave function）摊在 2 倍的体积里，$|\psi|^2$减半。初态只占一小块地方，所以$|W|^2$也减半。

乘起来不变。这时算出的速率里要是还留着盒子的体积，就是哪里算错了。

::anchor{id="thm-golden-rule-groups"}
定理（分组求和）：把末态分成几组，同一组里到各个末态的矩阵元大小几乎相同，是$|W_j|$，这一组每单位能量有$g_j(E)$个。每一组都满足:term[费米黄金规则]{id="physics.quantum-mechanics.fermi-golden-rule"}的条件，其中的$\tau$换成下面合起来的$\tau$。那么离开$\ket i$的速率是各组之和，${\frac1\tau=\sum_j\frac{2\pi}\hbar|W_j|^2g_j(E_i)}$，走第$j$组的占其中的份额，就是这一项除以总和。

读法：到各个末态的概率本来就是相加的，分成几堆再加，结果一样。

为什么要分：$|W_{fi}|$常常和电子往哪边飞有关。这时把方向分成许多小份，每份各是一组，$g_j$按份的大小分。这等于先把$|W_{fi}|^2$对方向取平均，再乘总的$g$。离子剩在不同的:term[能级]{id="physics.quantum-mechanics.energy-level"}上，也要分组，每一组的电子能量不同。

边界情况：某一组的能量够不着，$E_i$离它最近的末态比$\frac ht$远得多。到这些末态的概率只是来回变，不随时间一直涨，所以求速率时不算这一组。

### 时间不能太短，也不能太长

::anchor{id="def-golden-rule-window"}
设$\ket i$和一组能量很密的末态之间有弱的作用，速率$\frac1\tau$照:term[费米黄金规则]{id="physics.quantum-mechanics.fermi-golden-rule"}算，$g$是在$E_i$处每单位能量里末态的个数，$\Delta$是在$E_i$两边$|W|^2g$几乎不变的能量范围，更远处每一段同样宽的能量里，$|W|^2g$平均起来也不比这里大很多倍。满足${\frac h\Delta\ll t\ll\tau}$，又满足${t\ll hg}$的时间$t$，说它落在黄金规则的时间窗口（time window）里。

读法：第一个不等式说不能太短，后两个说不能太长。它们依次就是定理的条件（1）、（3）、（2）。

- 时间比$\frac h\Delta$还短时，$\frac ht$太宽，$|W|^2g$已经不同的地方也算了进来。再短，短到$\frac ht$比有末态的整段能量还宽得多，全部末态就齐步往上涨，概率按$t^2$起步。
- $t$和$\tau$差不多时，$\ket i$里剩下的明显变少，不能再当作 1。
- $t$到了$hg$，:term[能级]{id="physics.quantum-mechanics.energy-level"}就一个个分得清，不再连成一片。

为什么要说清这个窗口：$\frac h\Delta$要是比$\tau$还大，这样的$t$就一个也没有。式子照样写得出一个$\tau$，它却没有意义。作用弱，$\tau$才长，窗口才开得出来。

误差有多大：一份来自$\frac ht$和$\Delta$之比，一份来自$\frac t\tau$。两份相对误差，都不超过各自比值的量级。

边界情况：更远处的$|W|^2g$要是大很多倍，$t$就得再长一些。原子放光就是这样，:term[光子]{id="physics.quantum-mechanics.photon"}（photon）的能量越高，末态越密。到远处末态的概率只是来回变，$t$再长也不多。匀速涨的那一份在$\tau$以前就远远超过它们时，式子照样能用。

$hg$是什么，看导线就明白。波数（wave number）每隔$\frac\pi L$有一个驻波，$L$是导线的长。电子的速率记作$v$，它等于${\frac1\hbar\dv Ek}$，所以能级的间隔是

$$
\varepsilon=\hbar v\cdot\frac\pi L=\frac{hv}{2L},\qquad hg=\frac h\varepsilon=\frac{2L}v .
$$

这正是电子跑到导线尽头、弹回来、又到了量子点旁边要的时间。在那以前，电子不会知道导线有尽头。在那以后，它就可能钻回量子点。

边界情况：末态能量恰好等间隔、:term[矩阵元]{id="physics.quantum-mechanics.matrix-element"}大小又都相同时，第三个不等式可以放宽到${t\le hg}$。表里直到$0.8T$，加起来仍是准的，道理见第 5 题。

### 振荡的外力

外力在振荡时，道理一样，只是末态换了地方。

::anchor{id="thm-golden-rule-oscillating"}
定理（振荡的外力）：设$\hat H_0$不随时间变，外力$\hat W(t)$从$\ket i$到末态$\ket f$的:term[矩阵元]{id="physics.quantum-mechanics.matrix-element"}是${v_{fi}e^{-i\omega t}+u_{fi}e^{i\omega t}}$，${\omega>0}$，$v_{fi}$、$u_{fi}$是常数。又设把:term[费米黄金规则]{id="physics.quantum-mechanics.fermi-golden-rule"}条件里的$E_i$换成${E_i+\hbar\omega}$或${E_i-\hbar\omega}$以后，末态仍旧满足那些条件，并且${\frac ht\ll\hbar\omega}$。那么到${E_i+\hbar\omega}$附近的速率约是${\frac{2\pi}\hbar|v|^2g(E_i+\hbar\omega)}$，到${E_i-\hbar\omega}$附近的约是${\frac{2\pi}\hbar|u|^2g(E_i-\hbar\omega)}$，$|v|^2$、$|u|^2$是那里的$|v_{fi}|^2$、$|u_{fi}|^2$。

:::proof
**证明思路**：一阶公式的积分里，前一半多一个因子$e^{-i\omega t'}$，等于把$\omega_{fi}$换成${\omega_{fi}-\omega}$。峰的中心就从$E_i$挪到${E_i+\hbar\omega}$，别的照旧。后一半的峰挪到${E_i-\hbar\omega}$。两个峰宽都约$\frac ht$，中心隔着$2\hbar\omega$，几乎不重叠，所以分开算。
:::

读法：前一半把系统推高$\hbar\omega$，后一半把它拉低$\hbar\omega$。照光时，推高的$\hbar\omega$正好是一个:term[光子]{id="physics.quantum-mechanics.photon"}的能量。

边界情况：真实的外力多半是${\hat V\cos\omega t}$，拆成两半，每一半的矩阵元都是$\frac12V_{fi}$。算速率时别忘了平方以后是$\frac14$。开始时已在最低的能量上，末态离$E_i-\hbar\omega$至少有$\hbar\omega$，够不着，拉低的那一半不出力。推高的一半照旧。

### 走了不回来，就是指数

黄金规则只管$\tau$以内的一小段。活得比$\tau$久的，怎么算？把时间切成小段，每一段都落在窗口里，一段一段地用。

::anchor{id="thm-exponential-decay"}
定理（指数衰变）：设系统从$\ket i$出发，去末态的速率$\frac1\tau$照:term[费米黄金规则]{id="physics.quantum-mechanics.fermi-golden-rule"}算，有一段时间$\delta$落在它的时间窗口里。又设直到时刻$t$，已经到了末态的份额都不再流回$\ket i$。那么在时刻$t$，系统还在$\ket i$的概率约是$e^{-t/\tau}$。要是到几乎走光都不流回，平均寿命就约是$\tau$。

:::proof
**证明思路**：每过一段$\delta$，还在$\ket i$的份额离开$\frac\delta\tau$。没有东西流回来，$\ket i$里剩下的就像重新开始，只是少了一点。所以每一段都乘同一个数，$t$里一共有$\frac t\delta$段，

$$
\Bigl(1-\frac\delta\tau\Bigr)^{t/\delta}\approx e^{-t/\tau} .
$$

约等号用到${\delta\ll\tau}$。这正是[指数分布](lesson:math.probability.exponential-distribution#def-exponential-distribution)（exponential distribution），它的平均是$\tau$。
:::

读法：还在的原子，不论等了多久，单位时间里离开的概率都是$\frac1\tau$。原子放光时，末态是落下来的原子加上放出的光。光可以朝各个方向飞，这样的末态也极多，道理相同。这就回答了开头的问题。

概率论的那一节从「每一小段的机会都一样」出发，得到指数。那里它是假设，这里推了出来。$\frac1\tau$就是那里的$\lambda$，[平均寿命](lesson:math.probability.exponential-distribution#thm-exponential-moments)（mean lifetime）这个名字也沿用那里的。

粒子隔着一道厚垒漏出去时，[单位时间里漏掉的概率](lesson:physics.quantum-mechanics.wkb-approximation#thm-decay-rate)也可以由撞垒的次数来算。那是同一个$\frac1\tau$的另一种算法，条件里同样写着一去不回。

「不再流回」是新加的条件，一阶的公式里看不出它。系数的方程两头都通，末态也往$\ket i$送份额。末态很多时，各份的相位乱七八糟，加起来几乎抵消。早先走掉的，就这样回不来了。

到底抵消得多干净？有一个能准确解出的模型。下面是定理，证明要处理无穷多项的求和，这里不证，只用数值核过。

::anchor{id="thm-ladder-decay"}
定理：设末态的能量等间隔，相隔$\varepsilon$，往上往下都没有尽头，$E_i$在哪里都行。$\ket i$到每个末态的$|W_{fi}|$都是$w$，别的:term[矩阵元]{id="physics.quantum-mechanics.matrix-element"}都是 0。${t=0}$时系统处在$\ket i$。那么${0\le t\le\frac h\varepsilon}$时，还在$\ket i$的概率准确地是$e^{-t/\tau}$，${\frac1\tau=\frac{2\pi w^2}{\hbar\varepsilon}}$。

读法：这里${g=\frac1\varepsilon}$，$\frac1\tau$和黄金规则的一样。在电子跑完一个来回以前，它一点不差是指数，哪怕$\tau$很短。

到了$\frac h\varepsilon$，走掉的份额回到量子点旁边，相位又对齐了。这以后，还在$\ket i$的概率会重新涨起来，后面有图。

边界情况：真实的末态，能量有一个最低处，$|W|^2g$也不会到处一样。所以真实的衰变不会从头到尾准确地按指数。最早的一段见第 8 题。最晚的一段，在几乎不剩什么时才偏开，这里不讲。

### 寿命和宽度

活得不长的状态，能量也不是一个准确的数。

::anchor{id="def-level-width"}
设处在一个状态里的系统按指数衰变，在时刻$t$还没有衰变的概率是$e^{-t/\tau}$，$\tau$是平均寿命。${\Gamma=\frac\hbar\tau}$叫作这个状态的:term[能级宽度]{id="physics.quantum-mechanics.level-width"}（level width）。

读法：$\Gamma$是能量，不是速率。活得越短，宽度越大。

为什么叫宽度：衰变以后去量末态的能量，读数散开，散开的范围正好用$\Gamma$来说。

::anchor{id="thm-level-shape"}
定理：设$\ket i$的能量是$E_0$，它照:term[费米黄金规则]{id="physics.quantum-mechanics.fermi-golden-rule"}的速率$\frac1\tau$按指数衰变，$c_i$是$e^{-t/2\tau}$。在$E_0$两边比$\Gamma$宽得多的范围里，$|W|^2g$不变。末态自己不再变，$\hat W$也不把末态彼此连起来。等到${t\gg\tau}$，末态的能量落在$E$到${E+\dd E}$的概率约是$p(E)\,\dd E$，${p(E)=\frac\Gamma{2\pi}\cdot\frac1{(E-E_0)^2+(\Gamma/2)^2}}$。

:::proof
**证明思路**：末态的方程还是${i\hbar\dv{c_f}t=W_{fi}e^{i\omega_{fi}t}c_i}$，这次把${c_i=e^{-t/2\tau}}$代进去。${t\gg\tau}$时，积到无穷远也一样，

$$
c_f=-\frac i\hbar W_{fi}\int_0^\infty e^{i\omega_{fi}t-t/2\tau}\,\dd t=\frac{W_{fi}}{E_f-E_0+\frac{i\Gamma}2} .
$$

取模的平方，再乘$g$。由黄金规则，${|W|^2g=\frac\hbar{2\pi\tau}=\frac\Gamma{2\pi}}$，就得到$p(E)$。它的总积分是 1，每个原子最后都衰变了。
:::

读法：$p(E)$是一个峰，中心在$E_0$。离中心$\frac\Gamma2$处，高度降到一半，所以在一半高处量，全宽正好是$\Gamma$。

开头的氖原子，${\tau\approx20\,\mathrm{ns}}$，$\Gamma$约是$3\times10^{-8}\,\mathrm{eV}$。一个红光:term[光子]{id="physics.quantum-mechanics.photon"}的能量约$1.9\,\mathrm{eV}$，$\Gamma$不到它的千万分之一。灯管里实际的谱线宽得多，那是原子在乱跑、又互相碰撞的缘故。

几样东西接上了：

- [薛定谔方程](lesson:physics.quantum-mechanics.schrodinger-equation)第 5 题，在势能里加上$-\frac{i\Gamma}2$来描述衰变，得到平均寿命$\frac\hbar\Gamma$。那里的$\Gamma$就是这里的。现在知道，它由:term[矩阵元]{id="physics.quantum-mechanics.matrix-element"}和态密度定。
- [束缚态的一般性质](lesson:physics.quantum-mechanics.bound-states)第 7 题说，宽度大，表示衰变得快。式子就是${\Gamma=\frac\hbar\tau}$。
- 时间和能量各有拿手的一头。寿命长，直接等着数。寿命短到没有钟跟得上，就去量宽度，再倒过来算$\tau$。

它和[能量-时间不确定关系](lesson:physics.quantum-mechanics.time-evolution#thm-energy-time)不是一回事。那里的$\tau_Q$，是某个平均值此刻挪动一个标准差要的时间。拿「还在不在$\ket i$」当$Q$，衰变按指数时，

$$
\tau_Q=\tau\sqrt{e^{t/\tau}-1} .
$$

真实的衰变，最早的一段不按指数，这个式子在那里不能用。$\tau_Q$每时每刻都不同，越往后越长。$\tau$却是一个常数，由黄金规则算出来。那里的不等式只给一个下限，也算不出$\Gamma$是多少。

边界情况：

- $\Gamma$和$|W|^2g$几乎不变的范围$\Delta$差不多时，峰不再是这个样子，衰变也不是准确的指数。
- 谱线是两级之间的差。低的一级自己也会衰变时，谱线的宽度是两级的$\Gamma$相加，这里不证。
- 有的书用$\Gamma$表示速率$\frac1\tau$，差一个$\hbar$。看单位就分得清。

## 几何图像

![左图：左边一条蓝色短线标着 E_i，写着量子点；右边一列等间隔的 17 条短线，写着导线，正中的一条和 E_i 一样高。导线旁边有两个括号，大的标 0.2T，从 E_i 往上往下各包住五格，小的标 0.4T，各包住两格半。右图：横轴是 t 除以 T，从 0 到 1，纵轴是概率，从 0 到 1。蓝色直线从原点升到右上角，标着全部加起来。三条细线：标着正对着的一个的，按平方上升，在 t 等于 T 处追上直线；标着隔一级的两个的，在 0.5 处到顶，高约 0.2，到 1 处落回 0；贴着底下的一条没有标，起伏两次，顶高约 0.05](many-states.svg)

左：量子点的一级，对着导线里一长串:term[能级]{id="physics.quantum-mechanics.energy-level"}。括号圈住能量差不到$\frac ht$的末态，时间加倍，圈住的少一半。

右：讲解那张表里的概率，照一阶公式画，单位也一样。最底下一条是隔两级的两个。每一条细线都弯，更远的末态没有画，全部加起来却是直的。

:::anim{component="function-plot"}
range: { x: [-12, 12], y: [0, 10] }
functions:
  - expr: "(s*sum(j, 0, 47, cos(x*s/2*(j + 0.5)/48))/48)^2"
    label: |
      一个末态分到的概率
sliders:
  - name: s
    min: 1
    max: 3
    step: 0.5
    default: 1
    label: |
      时间$t$
:::

:term[跃迁概率]{id="physics.quantum-mechanics.transition-probability"}（transition probability）怎样分给能量不同的末态。横轴（图上写作 x）是末态和$E_i$的能量差，以某个能量$\epsilon_0$为单位。纵轴（图上写作 y）是分到的概率，$|W_{fi}|$相同时才这样比。

时间以$\frac\hbar{\epsilon_0}$为单位。$t$从 1 拖到 3，峰高变为 9 倍，宽变为三分之一，面积变为 3 倍。

:::anim{component="function-plot"}
range: { x: [0, 8], y: [0, 1.05] }
functions:
  - expr: "(exp(-x/2) - max(0, x - r)*exp(-max(0, x - r)/2) + (max(0, x - 2*r)^2/2 - max(0, x - 2*r))*exp(-max(0, x - 2*r)/2) + (-max(0, x - 3*r)^3/6 + max(0, x - 3*r)^2 - max(0, x - 3*r))*exp(-max(0, x - 3*r)/2))^2"
    label: |
      还在$\ket i$的概率
  - expr: "exp(-x)"
    label: |
      $e^{-t/\tau}$
sliders:
  - name: r
    min: 2
    max: 6
    step: 0.5
    default: 3
    label: |
      来回一趟的时间$\big/\,\tau$
:::

等间隔的末态，有一级正对着$E_i$，准确地算。横轴（图上写作 x）是$\frac t\tau$，纵轴（图上写作 y）是概率。滑块是电子在导线里跑一个来回的时间，以$\tau$为单位。

跑完一个来回以前，两条线重合。那一刻以后，不久概率就又涨起来。导线越长，这一刻来得越晚。

## 例题

### 例 1　量子点里的电子多久漏掉

一个量子点里只关着一个电子。旁边的导线长$20\,\mu\mathrm m$，在这个能量附近是空的，电子在导线里的速率是$2.0\times10^5\,\mathrm{m/s}$。设量子点的状态到导线里每个状态的:term[矩阵元]{id="physics.quantum-mechanics.matrix-element"}大小都是$10\,\mu\mathrm{eV}$，漏的时候:term[自旋]{id="physics.quantum-mechanics.spin"}（spin）不变。这些数是为例子设的，量级和真实的器件差不多。

（1）平均多久漏掉？:term[能级宽度]{id="physics.quantum-mechanics.level-width"}多大？

（2）黄金规则能用吗？电子的能量离导线里最低的能量约$7.6\,\mathrm{meV}$。

（3）导线换成$1\,\mu\mathrm m$长的，别的都不变，平均寿命是多少？

**为什么想到这么做**：先由导线的长度求:term[能级]{id="physics.quantum-mechanics.energy-level"}的间隔，间隔的倒数就是$g$。算出$\tau$以后，一定要回头查时间窗口。

**推导**：（1）间隔是

$$
\varepsilon=\frac{hv}{2L}=\frac{4.14\times10^{-15}\times2.0\times10^5}{2\times2.0\times10^{-5}}\,\mathrm{eV}\approx20.7\,\mu\mathrm{eV} .
$$

自旋不变，所以每个驻波只算一个末态，${g=\frac1\varepsilon}$。${\hbar=6.58\times10^{-10}\,\mu\mathrm{eV\cdot s}}$，

$$
\frac1\tau=\frac{2\pi}\hbar\cdot\frac{|W|^2}\varepsilon=\frac{2\pi\times10^2}{6.58\times10^{-10}\times20.7}\,\mathrm{s^{-1}}\approx4.6\times10^{10}\,\mathrm{s^{-1}} .
$$

所以${\tau\approx22\,\mathrm{ps}}$，${\Gamma=\frac\hbar\tau\approx30\,\mu\mathrm{eV}}$。

（2）$|W|^2g$在几毫电子伏的范围里才有明显的变化，取${\Delta=7.6\,\mathrm{meV}}$，${\frac h\Delta\approx0.5\,\mathrm{ps}}$。$g$和$v$成反比，靠近最低的能量，电子慢，末态密得多。可是从那里到$E_i$平均起来，$g$也只是$E_i$处的 2 倍。跑一个来回要${\frac{2L}v=0.20\,\mathrm{ns}}$。

取${t=3\,\mathrm{ps}}$来看。它是$0.5\,\mathrm{ps}$的 6 倍，约是$\tau$的七分之一。$\frac ht$约是$1.4\,\mathrm{meV}$，里面有六七十级。三条都过得去，误差约一成。

第一趟回来时，已经过了约九个$\tau$，还在量子点里的只有约万分之一。所以在那以前，指数衰变也能用。

（3）导线短到$\frac1{20}$，间隔变为 20 倍，$g$变为$\frac1{20}$。可是驻波也只摊在$\frac1{20}$的长度里，$|W|^2$变为 20 倍。乘起来，式子给出的$\tau$仍是$22\,\mathrm{ps}$。

现在跑一个来回只要$10\,\mathrm{ps}$，比$\tau$还短。电子漏出去不到一半，最先走的就已经回来了。从这以后就不是指数衰变了，电子在量子点和导线之间来来回回，那个$22\,\mathrm{ps}$不再是寿命。

真正的器件里，导线多半接着一大块金属。电子跑进去，就混进许多别的电子里，几乎回不来。所以那根短导线接上金属以后，衰变又成了指数。

### 例 2　氚放出的电子为什么有快有慢

氚（tritium）是最重的氢。它的核衰变时，变成氦-3 的核，放出一个电子和一个中微子（neutrino）。每次放出的能量都是${Q=18.6\,\mathrm{keV}}$，可是电子的动能$E_{\mathrm e}$有大有小，从接近 0 到接近$Q$。

人们最初以为只放出电子，这就讲不通了。1930 年，泡利（Wolfgang Pauli）由此猜到，还有一个看不见的粒子分走了一份。

中微子几乎不和物质作用，质量先当作 0，能量是${E_\nu=pc}$，$p$是动量。核很重，它得到的能量不计。

1934 年，费米写出这种衰变的理论。他设$W$和两个粒子怎样分能量无关。电子的能量按什么规律分布？平均是多少？

**为什么想到这么做**：:term[矩阵元]{id="physics.quantum-mechanics.matrix-element"}不变，速率就只看末态有多少。末态要说清两个粒子各在哪个状态，所以是两个态密度相乘。

**推导**：先看$W$为什么几乎不变。放出的两个粒子当平面波（plane wave）。电子能量最大时，约化波长（$\frac1k$）约是$1.4\,\mathrm{pm}$，中微子的更长，核的大小只有约$2\,\mathrm{fm}$。所以在整个核里，两列波几乎处处一样，和能量无关。

把电子能量落在$E_{\mathrm e}$到${E_{\mathrm e}+\dd E_{\mathrm e}}$的末态归成一组。这时中微子的能量只能在${Q-E_{\mathrm e}}$附近。

电子的动能比$511\,\mathrm{keV}$小得多，可以用$\frac{p^2}{2m}$。由[按能量的态密度](lesson:physics.thermal-physics.density-of-states#thm-dos-particle)，它的状态数和$\sqrt{E_{\mathrm e}}\,\dd E_{\mathrm e}$成正比。

中微子的${E_\nu=\hbar kc}$，$\dv k{E_\nu}$是常数。按波数的态密度和$k^2$成正比，所以按能量的和$E_\nu^2$成正比。核很重，动量总由它来配平，两个粒子往哪边飞互不牵制，个数就相乘：

$$
\text{速率}\ \propto\ \sqrt{E_{\mathrm e}}\,(Q-E_{\mathrm e})^2\,\dd E_{\mathrm e} .
$$

求导可知，它在${E_{\mathrm e}=\frac Q5\approx3.7\,\mathrm{keV}}$处最大，在两头都是 0。

平均值不必硬算。用分部积分（integration by parts），两头的端点项都是 0，

$$
\int_0^QE_{\mathrm e}^{3/2}(Q-E_{\mathrm e})^2\,\dd E_{\mathrm e}=\frac12\int_0^QE_{\mathrm e}^{1/2}(Q-E_{\mathrm e})^3\,\dd E_{\mathrm e} .
$$

两边除以总数，左边是$\expval{E_{\mathrm e}}$，右边是${\frac12(Q-\expval{E_{\mathrm e}})}$。解得${\expval{E_{\mathrm e}}=\frac Q3=6.2\,\mathrm{keV}}$，中微子平均拿走剩下的三分之二。

:::anim{component="function-plot"}
range: { x: [0, 20], y: [0, 1.1] }
functions:
  - expr: "sqrt(x)*(18.6 - x)^2/427.0 + 0*sqrt(18.6 - x)"
    label: |
      电子能量的分布
:::

横轴（图上写作 x）是电子的动能，以 keV 为单位。纵轴（图上写作 y）是速率，最高处取作 1。

实测的平均约是$5.7\,\mathrm{keV}$，低了不到一成。主要是没有算核对电子的吸引，它让慢电子多一些。整条曲线的样子却已经对了。

这里没有用到核里面的任何细节。电子有快有慢，只因为能量怎样分都行，哪种分法的末态多，就常见哪一种。中微子占便宜，是因为它的状态数随能量涨得更快。

## 常见误区

- 「短时间里，末态的能量可以和$E_i$差到约$\frac ht$，所以能量在这段时间里不守恒。」不对。这两个能量都是$\hat H_0$的，没有算上$\hat W$，本来就不是总能量。

  总的$\hat H$不随时间变，[能量读数的分布从头到尾都不变](lesson:physics.quantum-mechanics.time-evolution#thm-conserved-distribution)。$\ket i$不是它的:term[本征态]{id="physics.quantum-mechanics.eigenstate"}，所以总能量从一开始就是散开的。末态散开的$\Gamma$，不是衰变时多出来的。
- 「电子有两种:term[自旋]{id="physics.quantum-mechanics.spin"}，所以末态总要乘 2。」要看走不走得到。$\hat W$不改变自旋时，另一种自旋的末态，:term[矩阵元]{id="physics.quantum-mechanics.matrix-element"}是 0，数进来速率就错成 2 倍。例 1 就只数了一种。
