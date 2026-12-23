---
id: physics.thermal-physics.ising-model
title: |
  伊辛模型与平均场近似
goal: |
  会用平均场近似分析伊辛模型，并求出出现自发磁化的临界温度。
prerequisites: [physics.thermal-physics.paramagnetism, physics.thermal-physics.phase-transitions, physics.thermal-physics.free-energy-criteria]
minutes: 105
summary: |
  平均场近似下，$\kB T$低于$zJ$时，没有外场，自旋也会自己排齐。
status: reviewed
---

## 这一节要回答的问题

铁钉烧到约$1043\,\mathrm K$，磁铁就吸不起来了。冷下来，又吸得起来。

冰熔化、水沸腾都要吸进一大份:term[潜热]{id="physics.thermal-physics.latent-heat"}（latent heat），铁失去磁性却不要。磁性是一点一点没的，还是一下子没的？为什么偏偏在这个:term[温度]{id="physics.thermal-physics.temperature"}（temperature）？

## 讲解

### 邻居互相拉齐

[两能级系统与顺磁性](lesson:physics.thermal-physics.paramagnetism)里，磁矩互不理会。外加的磁场一撤，它们就散了。铁不一样，相邻的磁矩会互相拉齐，这就是铁磁性（ferromagnetism）的来历。

拉齐它们的不是磁力，是量子力学的[交换作用](lesson:physics.electromagnetism.magnetization#def-exchange-interaction)（exchange interaction）。它只在挨得很近的原子之间才强。一个磁矩只管得到身边的几个邻居，一整块铁怎么会朝同一边？

为了看清这件事，把别的细节都丢掉，只留下一个最简单的模型。

::anchor{id="def-ising-model"}
设晶体有$N$个格点，格点$i$上有一个自旋（spin）$s_i$，只能取$+1$或$-1$。相邻的两个自旋同向时能量是$-J$，反向时是$+J$，${J>0}$，每个自旋在外场里还有能量$-bs_i$。总能量是${E=-J\sum_{\text{相邻}}s_is_j-b\sum_is_i}$，前一个和里，相邻的每一对只算一次。这叫作:term[伊辛模型]{id="physics.thermal-physics.ising-model"}（Ising model）。

读法：$+1$说成朝上，$-1$说成朝下。一对邻居由同向变成反向，能量多$2J$。$b$是一个自旋在外场里的磁能。磁矩是:term[玻尔磁子]{id="physics.quantum-mechanics.bohr-magneton"}（Bohr magneton）$\mu_{\mathrm B}$、磁场是$B$时，${b=\mu_{\mathrm B}B}$。

为什么这样定义：模型里只有两件事在争。邻居想朝同一边，:term[热运动]{id="physics.thermal-physics.thermal-motion"}（thermal motion）要把它们打乱。要是这样就能让一大块自己排齐，那么铁的磁性就不必靠别的细节来解释。

边界情况：${J=0}$时，自旋互不影响，回到顺磁性的:term[两能级系统]{id="physics.thermal-physics.two-level-system"}（two-level system）。${J<0}$时，邻居想反着排，那是另一类磁性，这一节不讲。

真的:term[自旋]{id="physics.quantum-mechanics.spin"}是[量子力学的量](lesson:physics.quantum-mechanics.spin#def-spin)，这里只借它「只有两个值」这一点。真的铁里，磁矩不止两个方向，带磁矩的电子还会在晶体里跑动。所以这是模型，不是铁本身。

### 把邻居换成平均值

难处在哪里？一个自旋朝哪边，要看邻居。邻居朝哪边，又要看邻居的邻居。

$N$个自旋牵连在一起，一共有$2^N$个:term[微观态]{id="physics.thermal-physics.microstate"}（microstate）。它们的能量拆不成每个自旋一份，:term[配分函数]{id="physics.thermal-physics.partition-function"}（partition function）就很难算。

有一个粗略而有效的办法：盯住一个自旋，把它的邻居都换成平均值。

::anchor{id="def-mean-field"}
设:term[伊辛模型]{id="physics.thermal-physics.ising-model"}里每个自旋都有$z$个邻居，各个自旋的平均值相同，记作$m$，${-1\le m\le1}$。算能量时，把相邻一对的$s_is_j$写成${m\,s_i+m\,s_j-m^2+(s_i-m)(s_j-m)}$，再把最后一项丢掉。这样做叫作:term[平均场近似]{id="physics.thermal-physics.mean-field-approximation"}（mean-field approximation）。

这一节的$m$是平均自旋。它等于朝上的比例减去朝下的比例，不是磁矩的大小。顺磁性那一节第 6 题里的$m$，才是磁矩的大小。

读法：丢掉以后，自旋$i$感到的不再是邻居此刻的样子，而是一个固定的平均值。$z$个邻居合起来，像一个磁能为$zJm$的场。

丢掉的是什么？$(s_i-m)(s_j-m)$的平均值，正是相邻两个自旋的协方差（covariance）。它说的是：我朝上时，邻居比平时更可能朝上。平均场近似当作没有这种关联（correlation）。

什么时候丢得起？邻居越多，它们的和越接近平均值，和里的起伏相对越小。邻居少，或者关联传得很远时，这个近似就差。差多少，最后拿准确的结果来比。

边界情况：晶体表面上的自旋，邻居少几个。晶体很大时，表面占的比例很小，这里不计。

数一数能量变成了什么样。每个自旋出现在$z$对里，一共有$\frac{Nz}2$对，所以

$$
E\approx-(zJm+b)\sum_is_i+\frac12NzJm^2 .
$$

自旋之间的牵连不见了，只剩一份一份的和，外加一个常数。

::anchor{id="thm-mean-field-equation"}
**定理**　设伊辛模型的每个自旋有$z$个邻居，和:term[温度]{id="physics.thermal-physics.temperature"}为$T$的:term[热库]{id="physics.thermal-physics.heat-reservoir"}（heat reservoir）接触，合:term[玻尔兹曼分布]{id="physics.thermal-physics.boltzmann-distribution"}（Boltzmann distribution），各个自旋的平均值都是$m$。作平均场近似，那么${m=\tanh\frac{zJm+b}{\kB T}}$。它叫作自洽方程（self-consistency equation）。

:::proof
**证明**：常数$\frac12NzJm^2$给每个微观态的能量添上同一个数，不影响概率。剩下的能量里，每个自旋各有一份，朝上是$-(zJm+b)$，朝下是$+(zJm+b)$。

[两能级磁矩的定理](lesson:physics.thermal-physics.paramagnetism#thm-two-level-partition)要求磁矩各占一个格点，互不影响。格点这一条本来就满足。互不影响这一条，真的能量不满足，近似以后的能量满足。邻居的影响没有扔掉，它整个装进了$zJm$这个数里。

所以那条定理可以用，只要把磁能$\mu_{\mathrm B}B$换成$zJm+b$。一个自旋的平均值就是$\tanh\frac{zJm+b}{\kB T}$。它又必须等于一开始设的$m$。
:::

读法：两边都有$m$。右边说，邻居的平均是$m$，会把我拉成什么样。左边说，我和邻居是一样的，我也得是$m$。两边对得上的$m$，才可能出现。

这个平均是对哪些情形取的，自旋很多时有讲究，后面再说清。

1907 年，外斯（Pierre Weiss）用的就是这个想法。他设想铁里有一个「分子场」（molecular field），和磁化强度成正比，由它解释铁磁性。那时还没有量子力学，他说不出这个场从哪里来。

边界情况：${J=0}$时，${m=\tanh\frac b{\kB T}}$，正是互不影响的结果。

### 什么时候排得齐

先撤掉外场，${b=0}$。${m=0}$总是一个解：邻居一半朝上、一半朝下，谁也不拉谁。还有没有别的解？

::anchor{id="thm-critical-temperature"}
**定理**　没有外场，${J>0}$，作:term[平均场近似]{id="physics.thermal-physics.mean-field-approximation"}。由${\kB T_{\mathrm c}=zJ}$规定:term[临界温度]{id="physics.thermal-physics.critical-temperature"}（critical temperature）$T_{\mathrm c}$。${T\ge T_{\mathrm c}}$时，自洽方程只有${m=0}$一个解。${0<T<T_{\mathrm c}}$时，它正好有三个解：$0$、$m_0$和$-m_0$，${0<m_0<1}$。

:::proof
**证明**：没有外场时，自洽方程是${m=\tanh\frac{T_{\mathrm c}m}T}$。记

$$
g(m)=\tanh\frac{T_{\mathrm c}m}T-m .
$$

它是奇函数，所以只看${m>0}$，负的解和正的解成对出现。由[双曲函数的导数](lesson:math.calculus.hyperbolic-functions#thm-hyperbolic-derivatives)，

$$
g'(m)=\frac{T_{\mathrm c}}T\cdot\frac1{\cosh^2(T_{\mathrm c}m/T)}-1 .
$$

${m>0}$时，$\cosh$越来越大，所以$g'$严格递减。这就是说，$\tanh$的曲线在右半边越来越平，是严格凹的。它在原点的斜率是$\frac{T_{\mathrm c}}T$。

先看${T>T_{\mathrm c}}$。${g'(0)=\frac{T_{\mathrm c}}T-1<0}$，往右$g'$更小，$g$从 0 起一路下降，没有正的解。

再看${T=T_{\mathrm c}}$。这时${g'(0)=0}$，曲线和直线在原点相切。可是$g'$严格递减，离开原点往右，它就是负的。所以$g$还是一路下降，没有正的解。

最后看${T<T_{\mathrm c}}$。这时${g'(0)>0}$，$g$从 0 起先升。$\tanh$总小于 1，所以${g(1)<0}$，$g$后来又降到 0 以下，中间至少有一个零点。

$g'$严格递减，所以$g$升到顶以后只降不升，正的零点正好一个，在 0 和 1 之间。它就是$m_0$。
:::

读法：$zJ$是邻居全朝一边时拉一个自旋的力气，$\kB T$是:term[热运动]{id="physics.thermal-physics.thermal-motion"}打乱它的力气。前者大，就能自己维持住。不为 0 的那一对解说的是：邻居大多朝上，所以我多半朝上，所以邻居大多朝上。

临界温度，对铁磁体来说就是居里温度（Curie temperature）。照这个近似，它由两样东西定：一对邻居拉得多紧，每个自旋有几个邻居。

边界情况：有外场、温度高于$T_{\mathrm c}$时，$m$不是 0。邻居被外场拉齐一点，又反过来帮着拉，所以磁化比互不影响时强，越靠近$T_{\mathrm c}$强得越多。铁在高温下不合:term[居里定律]{id="physics.thermal-physics.curies-law"}（Curie's law），就是这个缘故。离居里温度够远时，它大致合另一条规律，叫居里-外斯定律（Curie–Weiss law），见第 4 题。

### 三个解，选哪一个

低于:term[临界温度]{id="physics.thermal-physics.critical-temperature"}时有三个解。实际出现的是哪一个，自洽方程自己说不出来，要比:term[亥姆霍兹自由能]{id="physics.thermal-physics.helmholtz-free-energy"}（Helmholtz free energy）${F=U-TS}$。

先设想把平均自旋维持在某个$m$上，算这时的$F$。$m$不必是自洽方程的解。

:term[内能]{id="physics.thermal-physics.internal-energy"}（internal energy）：每一对$s_is_j$的平均值当作$m^2$，这里又丢掉了关联。一共$\frac{Nz}2$对，${U=-\frac12NzJm^2}$。$\frac12$就来自每一对只算一次。

:term[熵]{id="physics.thermal-physics.entropy"}（entropy）：朝上的自旋占${\frac{1+m}2}$。取定$m$，还有许多种排法。:term[平均场近似]{id="physics.thermal-physics.mean-field-approximation"}把它们的能量看成一样，机会就相等，只要数个数。这正是:term[两能级系统]{id="physics.thermal-physics.two-level-system"}的:term[多重性]{id="physics.thermal-physics.multiplicity"}（multiplicity）。

由[两能级系统多重性的定理](lesson:physics.thermal-physics.stirling-approximation#thm-binary-multiplicity)，${\ln\Omega\approx N\,h\bigl(\frac{1+m}2\bigr)}$，其中${h(x)=-x\ln x-(1-x)\ln(1-x)}$。这个$h$是函数，不是普朗克常量。误差不超过$2\ln N$，分到每个自旋上可以不计。

::anchor{id="thm-mean-field-free-energy"}
**定理**　:term[伊辛模型]{id="physics.thermal-physics.ising-model"}有$N$个自旋，$N$很大，每个自旋有$z$个邻居，没有外场，:term[温度]{id="physics.thermal-physics.temperature"}是$T$，平均自旋维持在$m$。作平均场近似，那么${\frac FN=-\frac12zJm^2-\kB T\,h\bigl(\frac{1+m}2\bigr)}$。在${-1<m<1}$里，$F$对$m$的导数为零的地方，正好是自洽方程的解。${T\ge T_{\mathrm c}}$时，$F$在${m=0}$处最小；${T<T_{\mathrm c}}$时，$F$在$\pm m_0$两处最小，${m=0}$处是一个坡顶。

:::proof
**证明**：第一个式子就是${U-TS}$除以$N$。对$m$求导，用${h'(x)=\ln\frac{1-x}x}$，

$$
\frac1N\dv Fm=\kB T\Bigl(\frac12\ln\frac{1+m}{1-m}-\frac{T_{\mathrm c}}Tm\Bigr) .
$$

由${m=\tanh u}$解出$u$，就是${u=\frac12\ln\frac{1+m}{1-m}}$。所以导数为零，等于说${\frac{T_{\mathrm c}}Tm=u}$，也就是${m=\tanh\frac{T_{\mathrm c}m}T}$。

$\tanh$递增，所以导数为正，等于说${m>\tanh\frac{T_{\mathrm c}m}T}$，也就是临界温度那条定理的证明里${g(m)<0}$。

先看${T\ge T_{\mathrm c}}$。从 0 往右，$g$总是负的，$F$一路上升。

再看${T<T_{\mathrm c}}$。$g$在$m_0$以前是正的，以后是负的。所以$F$先降后升，最低处在$m_0$。

$F$是偶函数，左边照样。到了$\pm1$，$F$仍是连续的，不会突然掉下去。
:::

现在可以选了。[亥姆霍兹自由能判据](lesson:physics.thermal-physics.free-energy-criteria#thm-helmholtz-criterion)要求等温、体积不变、不做别的功。自旋和:term[热库]{id="physics.thermal-physics.heat-reservoir"}接触，格点不动，又没有外场，三条都满足。自旋翻来翻去，$m$就能变，所以平衡时$F$在各个$m$里最小。

读法：能量想让$|m|$大，熵想让$m$是 0，温度定两者的分量。温度高，熵赢，只有${m=0}$一个谷。温度低，能量赢，0 成了坡顶。自旋稍稍偏向一边，就会越偏越多，直到$m_0$或$-m_0$。

有外场时，每个自旋的$\frac FN$再添上$-bm$。它对$m$的导数为零的地方，正好是有外场的自洽方程的解。温度低于$T_{\mathrm c}$、外场很弱时，仍有两个谷，顺着外场的一个低一些。[两能级系统与顺磁性](lesson:physics.thermal-physics.paramagnetism)说过，取定的磁场就像不变的体积，所以判据照用。

边界情况：这是平均场近似的自由能，不是伊辛模型准确的自由能。$m$取定时，真的系统更常处在邻居抱团的排法里，那些排法的能量更低。这一份好处，平均场没有算进去。

### 自发磁化

::anchor{id="def-spontaneous-magnetization"}
没有外磁场时，磁矩靠彼此的影响自己排齐，一片里的磁矩再多，平均磁矩也能长时间不为零，这叫作:term[自发磁化]{id="physics.thermal-physics.spontaneous-magnetization"}（spontaneous magnetization）。在:term[伊辛模型]{id="physics.thermal-physics.ising-model"}里，它说的是没有外场时，自旋再多，平均自旋也能长时间停在一个不为零的值附近。

为什么这样定义：顺磁的盐在磁场里也有磁化，那是外面拉出来的，磁场一撤就没有了。要分开这两种，就得说「没有外磁场」。

为什么说「再多」？只有几个磁矩时，冷到够低，它们也会朝同一边待上很久。那不算。要一片再大也留得住，才算。

为什么说「一片」，不说「整块」？铁块常分成许多[磁畴](lesson:physics.electromagnetism.magnetization#def-ferromagnetism)（magnetic domain）。每个磁畴里的平均磁矩都不是 0，整块合起来却可以是 0。

铁块分成磁畴，是因为磁矩之间的磁力虽弱，却传得远。伊辛模型只算相邻的自旋，没有这个理由。所以在模型里，下面说的都是全部自旋的平均。

:term[平均场近似]{id="physics.thermal-physics.mean-field-approximation"}下，:term[温度]{id="physics.thermal-physics.temperature"}低于$T_{\mathrm c}$就有自发磁化，大小是$m_0$。

朝上还是朝下？两个谷一样深，模型不偏向哪一边。冷下来的时候，哪一边先多出一点，就朝哪一边，由偶然决定。

边界情况：为什么要说「长时间」？没有外场时，把一个:term[微观态]{id="physics.thermal-physics.microstate"}的自旋全翻过来，能量不变。由:term[玻尔兹曼分布]{id="physics.thermal-physics.boltzmann-distribution"}，翻以前和翻以后，概率相同。所以对全部微观态求平均，每个自旋的平均值正好是 0，多冷都是这样。

这和$m_0$不矛盾。有限大的系统会在两个谷之间来回跳，等得够久，两边的时间各占一半，平均是 0。可是要跳过去，得翻过${m=0}$的坡顶。

翻过去有多难？这里说的平均自旋，是某一刻$N$个自旋的平均。平均自旋是$m$的微观态，把:term[玻尔兹曼因子]{id="physics.thermal-physics.boltzmann-factor"}（Boltzmann factor）加起来，就是$e^{-F(m)/\kB T}$。$m$出现的机会就和这个数成正比。

温度是$0.9T_{\mathrm c}$时，照平均场近似的$F$算，坡顶比谷底高约$0.0082N\kB T$。

- ${N=100}$，坡高还不到一个$\kB T$，随时跳得过去。
- ${N=10^6}$，坡顶的机会只有谷底的约$e^{-8200}$，等不到。

真的三维晶体不必整块一起翻，可以先翻一片，坡要低一些。可是块越大，坡仍然越高。

所以自旋很多时，$m$说的是停在一边的那段时间里的平均。自洽方程里的$m$就这样理解。

### 磁性怎样降到零

:term[温度]{id="physics.thermal-physics.temperature"}升向$T_{\mathrm c}$，$m_0$怎样变？图上，直线和曲线的交点向原点滑过去。

::anchor{id="thm-order-parameter"}
**定理**　没有外场，作:term[平均场近似]{id="physics.thermal-physics.mean-field-approximation"}。$T$从低的一侧趋于$T_{\mathrm c}$时，自洽方程正的解$m_0$趋于 0，并且$m_0$和${\sqrt{3\bigl(1-\frac T{T_{\mathrm c}}\bigr)}}$之比趋于 1。$T$略低于$T_{\mathrm c}$时，就写${m_0\approx\sqrt{3\bigl(1-\frac T{T_{\mathrm c}}\bigr)}}$。

:::proof
**证明**：自洽方程就是${\frac12\ln\frac{1+m_0}{1-m_0}=\frac{T_{\mathrm c}}Tm_0}$。把$\ln(1+m_0)$和$\ln(1-m_0)$各自[展开成级数](lesson:math.calculus.taylor-series#thm-log-series)，相减，左边就是${m_0+\frac{m_0^3}3+\frac{m_0^5}5+\cdots}$。两边除以$m_0$，再减去 1，

$$
\frac{m_0^2}3+\frac{m_0^4}5+\cdots=\frac{T_{\mathrm c}}T-1 .
$$

左边每一项都是正的，所以${\frac{m_0^2}3<\frac{T_{\mathrm c}}T-1}$。$T$趋于$T_{\mathrm c}$，右边趋于 0，$m_0$也趋于 0。

于是左边从第二项起都比第一项小得多，左边和$\frac{m_0^2}3$之比趋于 1。右边是${\frac{T_{\mathrm c}}T\bigl(1-\frac T{T_{\mathrm c}}\bigr)}$，和${1-\frac T{T_{\mathrm c}}}$之比也趋于 1。开方就得到定理。
:::

读法：照平均场近似，磁性是连续地降到零的，没有一下子跳掉。可是越靠近$T_{\mathrm c}$，降得越陡，在$T_{\mathrm c}$处斜率是无穷大。

误差多大？记${\epsilon=1-\frac T{T_{\mathrm c}}}$，把下一项也算进去。证明里的等式，右边约是${\epsilon+\epsilon^2}$，左边约是${\frac{m_0^2}3+\frac{m_0^4}5}$。解出来，

$$
m_0^2\approx3\epsilon-2.4\epsilon^2 ,\qquad m_0\approx\sqrt{3\epsilon}\,(1-0.4\epsilon) .
$$

所以平方根的式子偏大，相对误差约是$0.4\epsilon$。离$T_{\mathrm c}$还有一成时约 4%，离得更远就越来越不准。

边界情况：温度低于$\frac23T_{\mathrm c}$，它给出的数竟超过 1，完全不能用。另外，这里的误差只是和自洽方程比，不是和真的铁比。

### 没有潜热的相变

:term[平均场近似]{id="physics.thermal-physics.mean-field-approximation"}下，没有外场时，平均每个自旋的:term[内能]{id="physics.thermal-physics.internal-energy"}是$-\frac12zJm_0^2$，:term[熵]{id="physics.thermal-physics.entropy"}是${\kB h\bigl(\frac{1+m_0}2\bigr)}$。$m_0$连续地降到 0，它们也连续地变，越过$T_{\mathrm c}$时都不跳。

[相变与克拉珀龙方程](lesson:physics.thermal-physics.phase-transitions#def-latent-heat)说过，:term[潜热]{id="physics.thermal-physics.latent-heat"}等于$T\Delta S$。熵不跳，就没有潜热。

那么越过$T_{\mathrm c}$时，什么变了？:term[温度]{id="physics.thermal-physics.temperature"}低于$T_{\mathrm c}$时，要升温，就得把排齐的自旋打乱，这要吃热。照平均场近似，到了$T_{\mathrm c}$，已经没有排齐的可打乱，这一份突然没有了。

所以平均场近似里，跳的是:term[热容]{id="physics.thermal-physics.heat-capacity"}（heat capacity）。跳多少，见第 5 题。

::anchor{id="def-continuous-transition"}
有的:term[相变]{id="physics.thermal-physics.phase-transition"}（phase transition），越过时熵、体积或磁化强度跳一下，叫作:term[一级相变]{id="physics.thermal-physics.first-order-phase-transition"}（first-order phase transition），如冰熔化。有的相变，越过时这些量都连续地变。可是磁化强度随磁场变的快慢、热容这一类的量里，至少有一个跳一下，或者趋于无穷大。这叫作:term[连续相变]{id="physics.thermal-physics.continuous-phase-transition"}（continuous phase transition），如没有外磁场时，铁在居里温度失去铁磁性。

读法：一级相变时，两个样子的东西各是各的。冰和水在熔点上可以共存，中间没有半冰半水的状态。连续相变时，两边在相变点上变得一样，不会一块有磁性、一块没有地共存。

为什么这样分：熵、体积、磁化强度，都是自由能对温度、压强、磁场求一次导得到的。一级相变，一次导数就跳了。磁化强度随磁场变的快慢、热容，都要求两次导。连续相变，要到两次导数才看得出来。

边界情况：没有潜热，不一定就是连续相变。让温度低于$T_{\mathrm c}$，再把外场慢慢由朝上变成朝下。外场经过 0 时，自由能更低的谷由朝上的一边换成朝下的一边，平衡时的$m$由$m_0$跳到$-m_0$。两边的熵相等，没有潜热，可是磁化强度跳了，这是一级相变。

把邻居换成平均的办法，不只用在磁性上。[范德瓦耳斯方程](lesson:physics.thermal-physics.van-der-waals)把别的分子的吸引换成均匀的平均，也是平均场。所以液体和气体在:term[临界点]{id="physics.thermal-physics.critical-point"}（critical point）变得没有区别，和铁失去磁性很像。

### 近似有多好

模型的准确结果，有的已经严格证明，有的用计算机算到了好几位。拿来和:term[平均场近似]{id="physics.thermal-physics.mean-field-approximation"}的$zJ$比，都没有外场：

| 格子 | 邻居数$z$ | 平均场的$\kB T_{\mathrm c}$ | 准确的$\kB T_{\mathrm c}$ | 准确值的来历 |
| --- | --- | --- | --- | --- |
| 一维的链 | 2 | $2J$ | 没有，${T>0}$时总排不齐 | 定理 |
| 二维正方格子 | 4 | $4J$ | $2.269J$ | 定理 |
| 三维简单立方 | 6 | $6J$ | 约$4.51J$ | 数值计算 |
| 三维体心立方 | 8 | $8J$ | 约$6.35J$ | 数值计算 |

一维的结果是伊辛（Ernst Ising）1925 年发表的。二维的是昂萨格（Lars Onsager）1944 年解出来的，准确的式子是${\kB T_{\mathrm c}=\frac{2J}{\ln(1+\sqrt2)}}$。这些定理和数值结果，这里都不证。一维为什么排不齐，见第 6 题。

在这几种格子里，平均场都把$T_{\mathrm c}$说高了。它丢掉了起伏，就把排齐说得太容易。邻居越多、维数越高，它越准：二维正方格子高出 76%，体心立方高出 26%。一维时它整个错了，连有没有:term[自发磁化]{id="physics.thermal-physics.spontaneous-magnetization"}都说反了。

靠近$T_{\mathrm c}$的样子也不对。二维正方格子里，自发磁化按${(T_{\mathrm c}-T)^{1/8}}$降到零，不是$\frac12$次方，降得更晚、更陡。这也是定理，证明是杨振宁 1952 年发表的。三维的指数，数值计算得出约 0.33，真的铁也比$\frac12$小。

:term[热容]{id="physics.thermal-physics.heat-capacity"}跳一下，也只是平均场的结论。照昂萨格的解，二维正方格子的热容在$T_{\mathrm c}$处两边都趋于无穷大。真的铁在$1043\,\mathrm K$处是一个尖峰，不是一级台阶。实测的分析多半认为，铁的这个尖峰是有限高的。

毛病都出在丢掉的关联上。靠近$T_{\mathrm c}$时，朝同一边的自旋连成大大小小的团，团越长越大，邻居的样子离平均就很远。二氧化碳在临界点附近变得乳白，是同一类现象，见[涨落](lesson:physics.thermal-physics.fluctuations)。

那为什么还要用它？它只要几行，就大致说明了三维的铁为什么有一个:term[临界温度]{id="physics.thermal-physics.critical-temperature"}，磁性为什么连续地消失。要数字准，再换别的办法。

## 几何图像

:::anim{component="function-plot"}
range: { x: [-1.5, 1.5], y: [-1.2, 1.2] }
functions:
  - expr: "x"
    label: |
      直线$y=m$
  - expr: "tanh(x/s)"
    label: |
      曲线$y=\tanh\frac{T_{\mathrm c}m}T$
sliders:
  - name: s
    min: 0.5
    max: 1.5
    step: 0.05
    default: 0.6
    label: |
      $\frac T{T_{\mathrm c}}$
:::

没有外场时的自洽方程，横轴（图上写作 x）是$m$。两条线的交点就是解。

滑块小于 1 时，曲线在原点比直线陡，有三个交点。拖向 1，两边的交点滑向原点。到了 1 和 1 以上，只剩原点一个交点。

:::anim{component="function-plot"}
range: { x: [-1, 1], y: [-0.2, 0.2] }
functions:
  - expr: "-x^2/2 + s*(log(2) + (1 + x)/2*log(max((1 + x)/2, 1e-12)) + (1 - x)/2*log(max((1 - x)/2, 1e-12)))"
    label: |
      自由能和$m=0$处的差
sliders:
  - name: s
    min: 0.5
    max: 1.5
    step: 0.05
    default: 0.6
    label: |
      $\frac T{T_{\mathrm c}}$
:::

纵轴（图上写作 y）是:term[平均场近似]{id="physics.thermal-physics.mean-field-approximation"}下每个自旋的自由能，减去${m=0}$处的值，以$zJ$为单位。横轴仍是$m$。

滑块小于 1 时有两个一样深的谷。两幅图的滑块各管各的，拖到同一个数，谷底的$m$就等于上一幅图里两边交点的$m$。两幅图横轴的范围不同，上下并不对齐。

滑块越靠近 1，谷越浅。到了 0.95，深度只有约$0.002zJ$，图上几乎看不出。拖到 1，两个谷并成一个，谷底很平。再往上，只有中间一个谷。

## 例题

### 例 1　拉齐铁的磁矩要多大的力气

铁的居里温度约是$1043\,\mathrm K$。在这个温度附近，铁是体心立方晶体，每个原子有 8 个最近的邻居，相距约$0.25\,\mathrm{nm}$。

1. 把铁当作:term[伊辛模型]{id="physics.thermal-physics.ising-model"}，只算最近的邻居。按:term[平均场近似]{id="physics.thermal-physics.mean-field-approximation"}，$J$有多大？
2. 要是拉齐磁矩的是磁力呢？两个磁矩都取$\mu_{\mathrm B}$，算相邻一对的磁能，和$J$比。

**为什么想到这么做**：$J$很难直接量，:term[临界温度]{id="physics.thermal-physics.critical-temperature"}却一量就知道，由${\kB T_{\mathrm c}=zJ}$倒推。两个能量都除以$\kB$，换成开，一眼看得出差多少。

**推导**：

1. ${\frac J{\kB}=\frac{1043\,\mathrm K}8\approx130\,\mathrm K}$，${J\approx1.8\times10^{-21}\,\mathrm J}$，约$11\,\mathrm{meV}$（毫电子伏）。

2. 一个磁矩在自己的轴线上产生的[磁场](lesson:physics.electromagnetism.magnetic-dipole#thm-dipole-field)是$\frac{\mu_0}{4\pi}\frac{2\mu_{\mathrm B}}{r^3}$。另一个磁矩顺着它，能量的大小就是

   $$
   \frac{\mu_0}{4\pi}\frac{2\mu_{\mathrm B}^2}{r^3}=10^{-7}\times\frac{2\times(9.27\times10^{-24})^2}{(0.25\times10^{-9})^3}\,\mathrm J\approx1.1\times10^{-24}\,\mathrm J .
   $$

   除以$\kB$，约是$0.08\,\mathrm K$，只有$J$的一千六百分之一。

铁原子的磁矩其实约有$2.2\mu_{\mathrm B}$，磁能也只合$0.4\,\mathrm K$。靠磁力，铁冷到几开才排得齐。所以拉齐它们的不可能是磁力。

第 1 问的$J$只是量级。平均场把$T_{\mathrm c}$说高了，倒推的$J$就偏小。按表里的$6.35J$倒推，约是$14\,\mathrm{meV}$。

### 例 2　铁的磁性怎样消失

按:term[平均场近似]{id="physics.thermal-physics.mean-field-approximation"}，求${T=0.9T_{\mathrm c}}$和${T=0.5T_{\mathrm c}}$时的:term[自发磁化]{id="physics.thermal-physics.spontaneous-magnetization"}，以全排齐时为 1，保留三位小数。再和平方根的近似式比。

**为什么想到这么做**：${m=\tanh\frac{T_{\mathrm c}m}T}$不好直接解，可以拿数去试。

讲解里证明正好有三个解时，已经知道怎样判断。代进去的数比$m_0$小，右边就比它大。代进去的数比$m_0$大，右边就比它小。所以试两个数就能把$m_0$夹住。

**推导**：

1. ${T=0.9T_{\mathrm c}}$，右边是$\tanh\frac m{0.9}$。代 0.525，右边约是 0.52508，大了一点。代 0.526，右边约是 0.52589，小了一点。

   所以$m_0$在 0.525 和 0.526 之间。再代 0.5255，右边小了一点，${m_0\approx0.525}$。近似式给出${\sqrt{0.3}\approx0.548}$，偏大约 4%。

2. ${T=0.5T_{\mathrm c}}$，右边是$\tanh2m$。代 0.9575，右边约是 0.957503，大了一点。代 0.958，右边约是 0.95759，小了一点。

   所以${m_0\approx0.958}$。近似式给出 1.22，不能用。

开头的问题可以答了。换算到铁，$522\,\mathrm K$时磁矩仍排齐了 96%，$939\,\mathrm K$时还有约一半，剩下的一半在最后 104 K 里降完。磁性是一点一点没的，只是越到最后没得越快，看上去就像一下子没了。

越过$T_{\mathrm c}$时，:term[熵]{id="physics.thermal-physics.entropy"}不跳，所以不要:term[潜热]{id="physics.thermal-physics.latent-heat"}。为什么偏在$1043\,\mathrm K$？邻居合起来拉一个磁矩的力气，除以$\kB$，正好是这个温度的量级。这份力气来自交换作用，要由量子力学算。

冷下来，拉齐的一方又占上风，铁又有了铁磁性，磁铁又吸得起它。

这里的 96%、一半都是平均场的数，真的铁和它有出入。

## 常见误区

- 「冷到$1043\,\mathrm K$以下，铁块一定显出磁性。」铁块里，每个磁畴都有:term[自发磁化]{id="physics.thermal-physics.spontaneous-magnetization"}，方向却各不相同，合起来可以抵消。加上磁场，它们才排向一边。新的铁钉吸不起别的铁钉，就是这样。
- 「:term[平均场近似]{id="physics.thermal-physics.mean-field-approximation"}就是把每个自旋都当成$m$。」每个自旋仍然只取$+1$或$-1$，照样有:term[熵]{id="physics.thermal-physics.entropy"}。换成$m$的，只是它感到的那些邻居。要是自旋自己也都定成$m$，就没有:term[热运动]{id="physics.thermal-physics.thermal-motion"}可说，也算不出:term[临界温度]{id="physics.thermal-physics.critical-temperature"}。
