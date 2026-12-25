---
id: physics.thermal-physics.debye-model
title: |
  德拜模型
goal: |
  会用德拜模型求固体的热容，并推出低温下的$T^3$定律。
prerequisites: [physics.thermal-physics.blackbody-radiation, physics.thermal-physics.third-law, physics.oscillations-waves.dispersion-relations]
minutes: 81
summary: |
  把晶体的振动当声波、共$3N$种；远低于$\theta_{\mathrm D}$时它给的热容和$T^3$成正比。
status: reviewed
---

## 这一节要回答的问题

给你一小块铜。你可以量它的密度，也可以量声音在里面跑多快，就是不许碰量热器。冷到$10\,\mathrm K$时，它的:term[热容]{id="physics.thermal-physics.heat-capacity"}（heat capacity）是多少，算得出来吗？

声音和热容，看上去是两件不相干的事。

## 讲解

### 原子连在一起

盯住铜里的一个原子。它有十二个最近的邻居，个个都拉着它。它一动，邻居也跟着动，邻居的邻居再跟着动。所以不能说某一个原子按自己的频率振动，要说整块晶体怎样振动。

小的例子见过。[两个物块](lesson:physics.oscillations-waves.normal-modes#thm-mode-superposition)用弹簧连着，运动看上去很乱，拆开来只是两个简正模（normal mode）。[一维链](lesson:physics.oscillations-waves.beaded-string#thm-chain-modes)上有$N$个小球，都只朝一个方向动，正好有$N$个简正模。

晶体里有$N$个原子，每个能朝三个方向动。原子只在平衡位置附近微微振动时，回复力和位移成正比，整块晶体就有$3N$个简正模。这是同一个道理的推广，这里当作已知，来历见[晶格振动与声子](lesson:physics.condensed-matter.phonons#thm-lattice-oscillators)。

一个简正模里，全部原子按同一个$\cos(\omega t+\varphi)$动，$\omega$是它的角频率（angular frequency）。它相当于一个振子（oscillator），各个简正模又互不影响。于是一大堆牵连着的原子，换成了$3N$个互不相干的振子。

严格数，$3N$个里有 6 个不是振动。三个是整块晶体平着移动，三个是整块转动。$N$是$10^{23}$这么大时，少 6 个毫不要紧。

[爱因斯坦固体](lesson:physics.thermal-physics.einstein-solid)也有$3N$个振子，那里让它们的频率全都一样。这里频率有高有低，别的照旧。角频率是$\omega$的一个，能量一份一份地变，一份是${\hbar\omega=h\nu}$。这仍是模型的设定。

光的一份叫光子，晶体振动的一份也有名字，叫声子（phonon）。下面用不到它，怎样单独看见一份，见[晶格振动与声子](lesson:physics.condensed-matter.phonons#def-phonon)。

[温度为$T$时一个振子的热容](lesson:physics.thermal-physics.einstein-solid#thm-oscillator-heat-capacity)已经会算，是$\kB$乘上一个折扣。把$3N$个加起来，就是整块晶体的:term[热容]{id="physics.thermal-physics.heat-capacity"}。只剩一件事不知道：各种频率各有多少个。

### 低频的一头，就是声音

把一根铜棒敲响，听到的是整根棒在振动，相邻的原子几乎一起动。这样的简正模，波长比原子的间距大得多，它就是铜里的:term[声波]{id="physics.oscillations-waves.sound-wave"}（sound wave）。

声波怎样数，[态密度](lesson:physics.thermal-physics.density-of-states#thm-dos-multiplicity)一节已经做过。晶体里的声波有一种纵波（longitudinal wave）、两种横波（transverse wave）。纵波的波速记作$v_{\mathrm l}$，横波的记作$v_{\mathrm t}$，都和频率无关。晶体处处比波长宽得多时，三种分别数，再相加：

$$
g(\omega)=\frac{V\omega^2}{2\pi^2}\Bigl(\frac1{v_{\mathrm l}^3}+\frac2{v_{\mathrm t}^3}\Bigr) .
$$

$V$是晶体的体积。角频率在$\omega$到${\omega+\dd\omega}$之间的，有$g(\omega)\,\dd\omega$个。

碰到表面时，纵波和横波会互相转化。那里也说过，改动的个数至多和表面积、频率的平方成正比，晶体够大时可以不管。

三种波速写在一起太长，用一个平均的:term[声速]{id="physics.oscillations-waves.speed-of-sound"}（speed of sound）$v$代替，规定

$$
\frac3{v^3}=\frac1{v_{\mathrm l}^3}+\frac2{v_{\mathrm t}^3},\qquad\text{于是}\qquad g(\omega)=\frac{3V\omega^2}{2\pi^2v^3} .
$$

这里的 3 是一纵两横。后面不要再乘。

频率高起来，这个式子就不准了。拿一维链看，波长缩到间距的 4 倍，[波已经慢了一成](lesson:physics.oscillations-waves.dispersion-relations)。波长再短，波还要更慢，频率也有一个上限。

真的晶体也这样，而且朝各个方向还不一样。要把高频的一头算准，得知道原子之间每一根弹簧有多硬。

### 德拜的两条简化

1912 年，德拜（Peter Debye）不去管那些弹簧。他用两条简化，把整个$g(\omega)$写了出来。

::anchor{id="def-debye-model"}
设体积为$V$的晶体由$N$个同种原子组成，$N$很大，原子只做微小的振动，每个简正模的能量一份一份地变，一份是$\hbar\omega$。再认为：（一）所有的简正模都是:term[声波]{id="physics.oscillations-waves.sound-wave"}，波速和频率、方向无关，一种纵的，两种横的，个数照${g(\omega)=\frac{3V\omega^2}{2\pi^2v^3}}$算，$v$是上面规定的平均:term[声速]{id="physics.oscillations-waves.speed-of-sound"}；（二）只算到一个最高的角频率$\omega_{\mathrm D}$为止，让简正模正好一共$3N$个。这样的模型叫作:term[德拜模型]{id="physics.thermal-physics.debye-model"}（Debye model）。

由第二条，$\omega_{\mathrm D}$就定下来了：

$$
\int_0^{\omega_{\mathrm D}}\frac{3V\omega^2}{2\pi^2v^3}\,\dd\omega=\frac{V\omega_{\mathrm D}^3}{2\pi^2v^3}=3N,\qquad\omega_{\mathrm D}=v\Bigl(\frac{6\pi^2N}V\Bigr)^{1/3} .
$$

读法：低频的一头用真的声速，一路照抛物线画上去，画够$3N$个就停笔。

为什么这样定义：声速、$\frac NV$都量得到，$\omega_{\mathrm D}$可以不靠:term[热容]{id="physics.thermal-physics.heat-capacity"}就算出来。

为什么非停不可，要分两件事说。

第一件是硬的。$N$个原子朝三个方向动，一共$3N$个数就说尽了，简正模不会更多。真的晶体再复杂，总数也是$3N$。

第二件是停在哪里。一维链上看得到来由：[波长比间距的 2 倍还短的波，没有新的意思](lesson:physics.oscillations-waves.dispersion-relations#thm-chain-dispersion)。原子只在一格一格的位置上有，更短的波和某个长一点的波是同一种运动。

三维的晶体也有这样的界限。它在:term[波数空间]{id="physics.thermal-physics.k-space"}（k-space）里是一个有棱有角的多面体，由原子的排法定。

德拜换成了一个球。铜的晶体，最小的一格里只有一个原子，球和多面体的体积就一样大，个数也一样多。边界的样子不对，这是近似。

算出的最短波长是

$$
\frac{2\pi v}{\omega_{\mathrm D}}=\Bigl(\frac{4\pi V}{3N}\Bigr)^{1/3}\approx1.6\,\Bigl(\frac VN\Bigr)^{1/3} .
$$

$\bigl(\frac VN\bigr)^{1/3}$是每个原子摊到的小方块的边长。所以它也是间距的一两倍，和链上的说法是一个量级。

和光对照一下。[空腔里的一个模式](lesson:physics.thermal-physics.blackbody-radiation#def-cavity-mode)也是一个振子，低频时个数同样和$\omega^2$成正比。可是真空里没有一格一格的原子，光的模式没有上限。

晶体就不是这样，振子只有$3N$个，频率总有一个最高的。这一点对:term[零点能]{id="physics.quantum-mechanics.zero-point-energy"}（zero-point energy）有什么后果，见第 5 题。

边界情况：

- 晶体要够大。只有几百个原子的小颗粒，差不多一半原子在表面上，$g(\omega)$这个式子就靠不住了。
- 有的晶体，最小的一格里不止一个原子，例如食盐、金刚石。它们有许多简正模是一格里的原子对着振动，不像声波。德拜模型只管得好低频的一头。

### 德拜温度

最高的频率，对应最大的一份能量$\hbar\omega_{\mathrm D}$。照:term[爱因斯坦温度]{id="physics.thermal-physics.einstein-temperature"}（Einstein temperature）的样子，把它折合成:term[温度]{id="physics.thermal-physics.temperature"}（temperature）。

::anchor{id="def-debye-temperature"}
设:term[德拜模型]{id="physics.thermal-physics.debye-model"}里最高的角频率是$\omega_{\mathrm D}$。${\theta_{\mathrm D}=\frac{\hbar\omega_{\mathrm D}}{\kB}=\frac{\hbar v}{\kB}\Bigl(\frac{6\pi^2N}V\Bigr)^{1/3}}$叫作这种晶体的:term[德拜温度]{id="physics.thermal-physics.debye-temperature"}（Debye temperature），$\kB$是:term[玻尔兹曼常量]{id="physics.thermal-physics.boltzmann-constant"}（Boltzmann constant）。

读法：:term[声速]{id="physics.oscillations-waves.speed-of-sound"}越大，原子越密，德拜温度就越高。

为什么这样定义：别的简正模，一份能量都比$\hbar\omega_{\mathrm D}$小。温度比$\theta_{\mathrm D}$高得多，热给得起每一种振动。温度比$\theta_{\mathrm D}$低得多，就只给得起频率低的那些。

几种固体的$\theta_{\mathrm D}$，由低温的:term[热容]{id="physics.thermal-physics.heat-capacity"}定出：

| 固体 | 铅 | 铜 | 铝 | 金刚石 |
| --- | --- | --- | --- | --- |
| $\theta_{\mathrm D}$ | $105\,\mathrm K$ | $343\,\mathrm K$ | $428\,\mathrm K$ | $2230\,\mathrm K$ |

铅又重又软，声音跑得慢。金刚石又轻又硬，声音每秒跑一万多米。一样的室温，对铅已经很热，对金刚石还很冷。

边界情况：真的晶体不严格合这个模型，拿不同温度的热容去凑，得到的$\theta_{\mathrm D}$会差一些。到了$\theta_{\mathrm D}$，固体也不发生什么事。

### 德拜的热容

::anchor{id="thm-debye-heat-capacity"}
**定理**　设$N$个同种原子组成的晶体合:term[德拜模型]{id="physics.thermal-physics.debye-model"}，:term[德拜温度]{id="physics.thermal-physics.debye-temperature"}是$\theta_{\mathrm D}$。体积不变，声速也不随:term[温度]{id="physics.thermal-physics.temperature"}变。它和温度为$T$的:term[热库]{id="physics.thermal-physics.heat-reservoir"}（heat reservoir）处在平衡，$\kB T$比频率最低的一份能量大得多。那么原子振动的:term[定容摩尔热容]{id="physics.thermal-physics.constant-volume-heat-capacity"}（molar heat capacity at constant volume）是${C_{V,\mathrm m}=9R\Bigl(\frac T{\theta_{\mathrm D}}\Bigr)^3\displaystyle\int_0^{\theta_{\mathrm D}/T}\frac{x^4e^x}{(e^x-1)^2}\,\dd x}$。

:::proof
**证明**：先把$g(\omega)$写干净。总数是$3N$，所以${\frac{3V}{2\pi^2v^3}=\frac{9N}{\omega_{\mathrm D}^3}}$，

$$
g(\omega)=\frac{9N\omega^2}{\omega_{\mathrm D}^3},\qquad0\le\omega\le\omega_{\mathrm D} .
$$

各个简正模互不影响，[配分函数相乘](lesson:physics.thermal-physics.partition-function#thm-independent-product)，热容相加。角频率是$\omega$的一个，热容是$\kB\frac{x^2e^x}{(e^x-1)^2}$，其中${x=\frac{\hbar\omega}{\kB T}}$。

$\kB T$比最小的一份大得多，相邻的简正模热容几乎相等，求和可以换成积分：

$$
C_V=\int_0^{\omega_{\mathrm D}}\frac{9N\omega^2}{\omega_{\mathrm D}^3}\cdot\kB\frac{x^2e^x}{(e^x-1)^2}\,\dd\omega .
$$

换成对$x$积分，${\frac\omega{\omega_{\mathrm D}}=\frac T{\theta_{\mathrm D}}x}$。$\omega^2\,\dd\omega$里一共有三个$\omega$，各带出一个$\frac T{\theta_{\mathrm D}}$。上限是${\frac{\hbar\omega_{\mathrm D}}{\kB T}=\frac{\theta_{\mathrm D}}T}$。取一摩尔，${N\kB=R}$，就是要证的。
:::

读法：9 里有两个 3。一个是每个原子三个方向，另一个来自$3\omega^2$，它从 0 积到$\omega_{\mathrm D}$正好是$\omega_{\mathrm D}^3$。

积分写不出更简单的式子，用数值算。好在只有$\frac T{\theta_{\mathrm D}}$一个数进来，算一遍就够各种固体用：

| $\frac T{\theta_{\mathrm D}}$ | 0.05 | 0.1 | 0.2 | 0.5 | 1 |
| --- | --- | --- | --- | --- | --- |
| 占$3R$的 | 0.97% | 7.6% | 37% | 83% | 95% |

边界情况：式子只管原子的振动。金属里还有电子，顺磁的盐里还有磁矩，它们的热容要另外算。压强不变时量到的热容，也比定容的稍大一点。

### 高温：回到$3R$

温度比$\theta_{\mathrm D}$高得多时，$x$处处很小。每个简正模的:term[热容]{id="physics.thermal-physics.heat-capacity"}都接近$\kB$。$3N$个加起来，一摩尔是$3R$，就是[杜隆-珀蒂定律](lesson:physics.thermal-physics.equipartition#thm-dulong-petit)（Dulong–Petit law）。

这时频率怎样分布，已经不要紧了，只有总数$3N$要紧。所以那条截断的规定不能省。不截断，振子就有无穷多个，热容会随温度一直涨上去，像空腔里的光那样。

高温不必真的很高。:term[温度]{id="physics.thermal-physics.temperature"}到了$\theta_{\mathrm D}$，已经有$3R$的 95%。还差的一点怎样随温度变，见第 5 题。

### 低温：三次方

::anchor{id="thm-t-cubed"}
**定理（:term[$T^3$定律]{id="physics.thermal-physics.t-cubed-law"}，Debye $T^3$ law）**　设晶体合:term[德拜模型]{id="physics.thermal-physics.debye-model"}，体积不变，声速不随:term[温度]{id="physics.thermal-physics.temperature"}变。温度$T$比:term[德拜温度]{id="physics.thermal-physics.debye-temperature"}$\theta_{\mathrm D}$低得多，$\kB T$又比频率最低的一份能量大得多。那么原子振动的:term[定容摩尔热容]{id="physics.thermal-physics.constant-volume-heat-capacity"}是${C_{V,\mathrm m}\approx\frac{12\pi^4}5R\Bigl(\frac T{\theta_{\mathrm D}}\Bigr)^3}$，前面的$\frac{12\pi^4}5R$约是$1944\,\mathrm{J/(mol\cdot K)}$。

:::proof
**证明思路**：$T$很低时，上限$\frac{\theta_{\mathrm D}}T$很大。$x$大时被积的函数约是$x^4e^{-x}$，掉得极快，所以把上限换成无穷大，差得很少。剩下的积分是一个常数，$T$只留在前面的三次方里。

常数用分部积分（integration by parts）化简。$\frac{e^x}{(e^x-1)^2}$是$-\frac1{e^x-1}$的导数，两头代进去都是 0，所以

$$
\int_0^\infty\frac{x^4e^x}{(e^x-1)^2}\,\dd x=4\int_0^\infty\frac{x^3}{e^x-1}\,\dd x=\frac{4\pi^4}{15} .
$$

右边的积分在[黑体辐射与普朗克定律](lesson:physics.thermal-physics.blackbody-radiation)例 2 里用数值算过，约是 6.494。它的准确值是$\frac{\pi^4}{15}$，这里当作已知。乘上$9R$，就是$\frac{12\pi^4}5R$。
:::

读法：温度降到一半，热容降到八分之一。[热力学第三定律](lesson:physics.thermal-physics.third-law)里，许多晶体在几开以下${C\approx aT^3}$，来历就在这里，${a=\frac{12\pi^4R}{5\theta_{\mathrm D}^3}}$。

三次方不用算积分也看得出来。低温时，$\hbar\omega$比$\kB T$小的那些简正模才算醒着。由$g(\omega)$，角频率不超过$\omega$的有$3N\bigl(\frac\omega{\omega_{\mathrm D}}\bigr)^3$个。取${\hbar\omega=\kB T}$，醒着的就约有$3N\bigl(\frac T{\theta_{\mathrm D}}\bigr)^3$个。

醒着的每个有约$\kB T$的能量，合起来和$T^4$成正比。再对$T$求导，就是$T^3$。

三次方来自空间是三维的，:term[波数空间]{id="physics.thermal-physics.k-space"}里球的体积和半径的三次方成正比。

不过这样估，只有次方可靠。能量约是$3N\kB\frac{T^4}{\theta_{\mathrm D}^3}$，求导带出一个 4，一摩尔的系数就是$12R$。准确的是$\frac{12\pi^4}5R$，约是它的 19.5 倍。

原因是冻和醒之间没有一道界线。一份是$\kB T$的好几倍的，也还醒着几分，而这样的简正模多得多。算下来，给热容添得最多的，$\hbar\omega$约是$3.8\,\kB T$。

要多冷才算低得多？拿$T^3$定律和完整的积分比：

| $\frac T{\theta_{\mathrm D}}$ | 0.05 | 0.1 | 0.2 |
| --- | --- | --- | --- |
| $T^3$定律给的，是积分的 | 1.00 倍 | 1.03 倍 | 1.7 倍 |

在德拜模型里，冷到$\theta_{\mathrm D}$的十分之一，误差就只有约 3%。再往上，误差长得很快。

真的晶体要更冷才行，往往要到$\theta_{\mathrm D}$的几十分之一。十分之一处，还有些频率不低的振动醒着，它们的波速已经不是:term[声速]{id="physics.oscillations-waves.speed-of-sound"}了。铜的几十分之一是几开到十来开，所以常说的是几开以下。

另一头也有界限。样品有限大，最长的波长也就和样品差不多，频率便有一个最低的。一厘米的铜块，最低的一份约合百万分之六开。温度要远高于它，才说得上$T^3$。

真冷到那以下，全部振动都冻住，热容又按指数往下掉。平常的实验碰不到。

### 为什么低温时反而准

模型的两条简化都很粗。可是:term[温度]{id="physics.thermal-physics.temperature"}比$\theta_{\mathrm D}$低得多时，只要还没冷到样品大小要紧，它给的原子振动的:term[热容]{id="physics.thermal-physics.heat-capacity"}反而很准。这里的「低得多」，对真的晶体来说，也往往要到几十分之一。

因为冷下去以后，还醒着的只有频率最低、波长最长的那些。对它们来说，晶体就是一整块连续的东西，波速真的是:term[声速]{id="physics.oscillations-waves.speed-of-sound"}，第一条简化就对了。晶体朝各个方向的声速不同时，只要把$\frac1{v^3}$按方向平均。

第二条改动的是高频的一头。那些简正模反正都冻着，截在哪里、边界是什么样子，几乎不影响结果。

高温的一头，原子振动得还不太大时，模型也准，理由不同：那里只看总数，总数是对的。差得最多的在这两头中间，这时频率不高不低的简正模正在醒来，真的$g(\omega)$和抛物线不一样。许多金属取一个折中的$\theta_{\mathrm D}$，中间一段和实测只差几个百分点。有的固体差得多，石墨就完全不像，见第 6 题。

再和爱因斯坦模型比。那里只有一种频率，冷到一定程度，全部振子一起冻住，热容就按$e^{-\theta_{\mathrm E}/T}$往下掉。晶体里却还有长得多的波，一份能量小得多，冷到几开仍给得起。频率越低的越少，所以热容仍在减小，只是慢得多。

[两能级系统与顺磁性](lesson:physics.thermal-physics.paramagnetism)说过，晶体振动的热容在$1\,\mathrm K$上下，每摩尔约千分之几焦每开。照:term[$T^3$定律]{id="physics.thermal-physics.t-cubed-law"}，$\theta_{\mathrm D}$是一百来开的软晶体约给$0.002\,\mathrm{J/(mol\cdot K)}$，对得上。铜硬一些，热容只有它的约四十分之一。

## 几何图像

![横轴是温度和德拜温度之比，从 0 到 1.2；纵轴是热容和 3R 之比，从 0 到 1。上方一条水平虚线标着 3R。蓝色实线标着德拜，灰色实线标着爱因斯坦，两条都从原点附近起步，往右升高，慢慢靠近虚线，蓝线始终在上。横轴 0.1 附近，灰线还贴着横轴，蓝线已经抬了起来。绿色的虚线标着 T³ 定律，在 0.1 以左和蓝线重合，过了 0.1 就越来越陡，在 0.23 附近冲过 3R](heat-capacity.svg)

三条线用同一个$\theta$，爱因斯坦模型的$\theta_{\mathrm E}$取得和$\theta_{\mathrm D}$相等。横轴换成$\frac T\theta$以后，各种固体共用这几条线。看左下角：灰线贴着横轴时，蓝线已经抬了起来，绿线和它重合。

:::anim{component="function-plot"}
range: { x: [0, 1.1], y: [-0.1, 3.2] }
functions:
  - expr: "3*x^2 + 0*sqrt(1 - x)"
    label: |
      全部简正模
  - expr: "3*x^2*(max(x, 0.0001)/(2*s)/sinh(max(x, 0.0001)/(2*s)))^2 + 0*sqrt(1 - x)"
    label: |
      按醒着几成打折扣
sliders:
  - name: s
    min: 0.1
    max: 1
    step: 0.01
    default: 0.2
    label: |
      温度$\frac T{\theta_{\mathrm D}}$
:::

横轴（图上写作 x）是$\frac\omega{\omega_{\mathrm D}}$，到 1 为止。纵轴（图上写作 y）是每一小段频率里简正模占的份，蓝线底下的面积是 1。橙线是把每个简正模的:term[热容]{id="physics.thermal-physics.heat-capacity"}折扣乘上去，橙线底下的面积就是热容占$3R$的几分之几。

拖到最右，橙线离蓝线不远。往左拖，高频的一头先塌下去，剩下的一小堆越缩越矮，越靠近原点。低温时，它的宽和:term[温度]{id="physics.thermal-physics.temperature"}成正比，高和温度的平方成正比，面积就和三次方成正比。

## 例题

### 例 1　用声速预言热容

量得铜里纵波的:term[声速]{id="physics.oscillations-waves.speed-of-sound"}是$4760\,\mathrm{m/s}$，横波的是$2325\,\mathrm{m/s}$。由密度和摩尔质量（molar mass），每立方米有$8.49\times10^{28}$个铜原子。求它的:term[德拜温度]{id="physics.thermal-physics.debye-temperature"}，再求$10\,\mathrm K$时原子振动的:term[定容摩尔热容]{id="physics.thermal-physics.constant-volume-heat-capacity"}。

**为什么想到这么做**：:term[德拜模型]{id="physics.thermal-physics.debye-model"}里的$\theta_{\mathrm D}$不必由:term[热容]{id="physics.thermal-physics.heat-capacity"}去凑，有声速和$\frac NV$就能算。有了它，先看$10\,\mathrm K$够不够冷，再决定用完整的积分还是:term[$T^3$定律]{id="physics.thermal-physics.t-cubed-law"}。

**推导**：平均声速由${\frac3{v^3}=\frac1{4760^3}+\frac2{2325^3}}$定出，是${v\approx2612\,\mathrm{m/s}}$。要平均的是三次方的倒数，三个数直接平均会得到 3137，那就错了。于是

$$
\omega_{\mathrm D}=2612\times\bigl(6\pi^2\times8.49\times10^{28}\bigr)^{1/3}\,\mathrm{rad/s}\approx4.47\times10^{13}\,\mathrm{rad/s} ,
$$

$$
\theta_{\mathrm D}=\frac{\hbar\omega_{\mathrm D}}{\kB}\approx342\,\mathrm K .
$$

$10\,\mathrm K$只有它的约$\frac1{34}$，用$T^3$定律：

$$
C_{V,\mathrm m}\approx1944\times\Bigl(\frac{10}{342}\Bigr)^3\,\mathrm{J/(mol\cdot K)}\approx0.049\,\mathrm{J/(mol\cdot K)} .
$$

开头的问题有了答案：算得出来。室温下铜的热容约是它的五百倍。

量热器量到的，$10\,\mathrm K$时约是$0.055$。其中约$0.007$是电子的，去掉它，也是$0.048$到$0.049$。

合得这样好，有一点运气。这里的声速是室温下、在许多小晶粒混成的铜块里量的。

铜冷下来会变硬，平均声速大约高出百分之四，$\theta_{\mathrm D}$跟着变高。另一面，单晶的铜朝各个方向声速很不一样，仔细按方向平均，$\theta_{\mathrm D}$要低约百分之三。两处差不多抵消了。

### 例 2　由热容倒推，是哪种材料

[热力学第三定律](lesson:physics.thermal-physics.third-law)例 1 有一块晶体，$10\,\mathrm K$以下的:term[摩尔热容]{id="physics.thermal-physics.molar-heat-capacity"}（molar heat capacity）是${C_{\mathrm m}=aT^3}$，${a=4.8\times10^{-5}\,\mathrm{J/(mol\cdot K^4)}}$。把它当作一种原子组成的晶体，它的:term[德拜温度]{id="physics.thermal-physics.debye-temperature"}是多少？能不能断定它是铜？

**为什么想到这么做**：:term[$T^3$定律]{id="physics.thermal-physics.t-cubed-law"}里只有$\theta_{\mathrm D}$一个数不知道，系数$a$正好把它定下来。压强不变和体积不变的:term[热容]{id="physics.thermal-physics.heat-capacity"}，在这样低的:term[温度]{id="physics.thermal-physics.temperature"}几乎没有差别，不去分。

**推导**：由${a=\frac{12\pi^4R}{5\theta_{\mathrm D}^3}}$，

$$
\theta_{\mathrm D}=\Bigl(\frac{1944}{4.8\times10^{-5}}\Bigr)^{1/3}\,\mathrm K\approx343\,\mathrm K .
$$

例 1 用声速，得到$342\,\mathrm K$。这里用量热器，得到$343\,\mathrm K$。两条路互不相干，却走到了一处，所以它有可能是铜。

可是断定不了。锂的德拜温度也是三百四十几开，只看这一个数，分不出是铜还是锂。热容告诉我们的，只是$v\bigl(\frac NV\bigr)^{1/3}$这一个组合。锂里声音跑得比铜里快，原子却稀，两样乘起来正好差不多。

再称一称密度就清楚了，锂轻得能浮在油上。

## 常见误区

- 「:term[德拜温度]{id="physics.thermal-physics.debye-temperature"}一样高，原子之间就拉得一样紧。」不对，还要看原子有多重。铜和锂的德拜温度差不多，铜原子的质量却约是锂的 9 倍。频率差不多，质量是 9 倍，拉着原子的弹簧也就约硬到 9 倍。
- 「低温时:term[热容]{id="physics.thermal-physics.heat-capacity"}趋于零，是因为原子不动了。」不对，每个简正模停在最低一级时，仍有$\frac12\hbar\omega$的能量。原子还在晃，见[量子谐振子：升降算符](lesson:physics.quantum-mechanics.oscillator-ladder)。热容小，说的是:term[温度]{id="physics.thermal-physics.temperature"}升高一点时，多收的能量很少。
