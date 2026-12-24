---
id: physics.optics.lasers
title: |
  激光
goal: |
  会用受激辐射和粒子数反转说明激光的原理，以及激光为什么有很好的相干性。
prerequisites: [physics.optics.coherence, physics.quantum-mechanics.radiative-transitions, physics.optics.fabry-perot]
minutes: 68
summary: |
  受激辐射在粒子数反转的介质里放大光，谐振腔挑出极窄的频率。
status: reviewed
---

## 这一节要回答的问题

一支激光笔的功率只有$1\,\mathrm{mW}$，一只白炽灯泡有$100\,\mathrm W$。盯着灯泡看，只觉得刺眼。盯着激光笔的光束看，却可能伤到视网膜。功率只有十万分之一，为什么反而更危险？

激光的颜色也特别纯。它的:term[相干长度]{id="physics.optics.coherence-length"}（coherence length）能有几百米，[相干性](lesson:physics.optics.coherence)第 3 题算过一台。白炽灯、发光二极管的光，相干长度只有约一微米到几十微米。

同样是原子发的光，激光是怎样产生的，差别从哪里来？

## 讲解

### 受激辐射和光的放大

原子有两个能级，能量是$E_1$和$E_2$，${E_1<E_2}$。它在两级之间跃迁，吸收或放出频率是${\nu=\frac{E_2-E_1}h}$的光子（photon）。这样的过程有三种，见[原子的辐射跃迁与选择定则](lesson:physics.quantum-mechanics.radiative-transitions)：

- 吸收（absorption）。低能级的原子吸收一个光子，升到高能级。
- 自发辐射（spontaneous emission）。高能级的原子自己落下来，放出一个光子，方向和相位都是随机的。
- 受激辐射（stimulated emission）。高能级的原子被一个路过的光子「诱发」着落下来，放出一个和它一模一样的光子，频率、方向、相位、偏振（polarization）都相同。

1917 年，爱因斯坦找到了这三种过程之间的关系。两个能级的状态一样多，即简并度（degeneracy）相同时，吸收和受激辐射的爱因斯坦系数（Einstein coefficients）[相等](lesson:physics.quantum-mechanics.radiative-transitions#thm-einstein-relations)。同样的光照着，低处的一个原子被推上去，高处的一个原子被推下来，机会一样大。这一节都设两个能级的状态一样多。

现在让一束光穿过一群原子。受激辐射给它添光子，添进来的和原来的光同频率、同方向、同相位，光就更强。吸收从它那里拿走光子。

高能级、低能级上的原子数记作$N_2$、$N_1$。添进来的正比于$N_2$，拿走的正比于$N_1$，比例系数相同。所以光变强还是变弱，看$N_2-N_1$的正负。

::anchor{id="thm-gain"}
定理（光的放大）：频率是${\nu=\frac{E_2-E_1}h}$的一束光沿$z$方向穿过介质。原子的两个能级$E_1$、$E_2$状态一样多，上面的原子数$N_1$、$N_2$处处相同，光不太强、不会明显改变它们。那么光强是${I(z)=I(0)e^{gz}}$，$g$正比于$N_2-N_1$，叫作增益系数（gain coefficient）。${N_2>N_1}$时光沿途增强，${N_2<N_1}$时${g<0}$，光沿途减弱。

读法：高处的原子多，光越走越强。低处的多，越走越弱。每走同样长的一段，都乘上同样的倍数。

:::proof
**证明思路**：看从$z$到$z+\dd z$这一薄层。受激辐射每秒添进的光子数正比于$N_2I$，吸收拿走的正比于$N_1I$，比例系数相同，记作$\kappa$。所以

$$
\dd I=\kappa(N_2-N_1)I\,\dd z .
$$

光强的变化率正比于光强本身，解出来是指数函数，${g=\kappa(N_2-N_1)}$。自发辐射的光子朝四面八方飞，几乎不进入这束光，这里不计。
:::

可是平常的物质里，光只会被吸收。原子处在温度为正的热平衡时，按玻尔兹曼分布（Boltzmann distribution），

$$
\frac{N_2}{N_1}=e^{-(E_2-E_1)/(k_{\mathrm B}T)}<1 .
$$

低能级上的原子总是更多，差得有多悬殊，例 1 来算。普通光源里的原子大多靠自发辐射发光，各发各的，所以光的相位和方向都是杂乱的。

要得到激光，就得把这个次序颠倒过来。

::anchor{id="def-population-inversion"}
两个能级的状态一样多时，高能级上的原子数多于低能级上的（${N_2>N_1}$），叫作:term[粒子数反转]{id="physics.optics.population-inversion"}（population inversion）。为此要不断从外界输入能量，把原子送到高能级，这叫作:term[泵浦]{id="physics.optics.pumping"}（pumping）。

读法：平时是低处挤、高处空，反转就是高处反而挤。泵浦像把水不断抽到高处。

为什么这样定义：只有${N_2>N_1}$，受激辐射才多于吸收，光才被放大，这正是激光的源头。名字里的「反转」，说的是它和热平衡时的次序正好颠倒。

泵浦的办法有许多。红宝石激光器用闪光灯照，氦氖激光器用气体放电，半导体激光器直接通电流。

边界情况：

- ${N_2=N_1}$时，光穿过介质不强也不弱，介质是透明的。
- 两个能级的状态不一样多时，要比较的是平均每个状态上有多少原子。
- 只有两个能级的原子，用光照着能不能反转，见第 5 题。常见的气体、固体激光器，都用到三个或四个能级，见下面的「几何图像」。

### 光学谐振腔

光穿过一次增益介质，往往只放大百分之几。让光在介质里来回走许多趟，就能一趟趟地放大下去。

::anchor{id="def-resonator"}
两面相对的反射镜构成的、让光在其间来回反射的装置，叫作:term[光学谐振腔]{id="physics.optics.optical-resonator"}（optical resonator）。把增益介质放在谐振腔里，再加上:term[泵浦]{id="physics.optics.pumping"}，就是激光器。

读法：两面镜子把光关在中间，反复送回介质里去。

为什么这样定义：最初的光来自自发辐射，朝哪边的都有。沿轴线走的那几个光子，一次次被镜子送回介质，引起的受激辐射一趟趟积累。斜着走的几趟就跑出了腔外。所以留下来的光，方向非常集中。

边界情况：

- 两面镜子的:term[反射率]{id="physics.optics.reflectance"}（reflectance）都等于$1$时，光出不来。所以有一面镜子要稍微透光，从那里射出的就是激光。
- 常见的气体、固体激光器，镜子通常做成凹面。为什么不都用平的，见第 6 题。

镜子每次漏掉一点光，介质放大得不够多，就补不回来。所以要有一个最低的增益。

::anchor{id="thm-threshold"}
定理（阈值条件）：谐振腔两面反射镜的反射率是$R_1$、$R_2$，增益介质长$L$，增益系数是$g$，不计别的损耗。光在腔里来回一趟，光强变成原来的$R_1R_2e^{2gL}$倍，只有${R_1R_2e^{2gL}>1}$时才越来越强。正好等于 1 时的增益系数${g_{\mathrm{th}}=\frac1{2L}\ln\frac1{R_1R_2}}$，叫作阈值增益（threshold gain）。

读法：放大的要补得上漏掉的，还有剩余，光才起得来。

:::proof
**证明思路**：来回一趟，光在介质里走了$2L$，光强乘上$e^{2gL}$。它在两面镜子上各反射一次，再乘上$R_1$和$R_2$。

乘积大于$1$，一趟比一趟强。小于$1$，一趟比一趟弱。令它等于$1$，解出$g_{\mathrm{th}}$。
:::

光不会一直强下去。光一强，受激辐射把高能级上的原子消耗得更快，反转减弱，$g$跟着降下来。泵浦一直不变的话，最后$g$稳定在$g_{\mathrm{th}}$，激光器就输出一定的功率。

::anchor{id="def-laser"}
光在谐振腔里靠受激辐射一趟趟放大，增益达到阈值以后射出的光，叫作激光（laser）。英文名是 light amplification by stimulated emission of radiation（受激辐射的光放大）的缩写。

读法：激光是由受激辐射成批复制出来的光。

为什么这样定义：激光和普通光的区别不在颜色，而在产生的方式。普通光源里的原子各自自发辐射。激光里绝大部分光子是复制出来的，彼此同相。

边界情况：泵浦不到阈值时，激光器里只有自发辐射和微弱的放大，射出的光和普通光源差不多。也有不用谐振腔的激光，例如第 8 题最后提到的 X 射线激光。

1960 年，梅曼（Theodore Maiman）用红宝石做出了第一台激光器。同年年底，贾万（Ali Javan）等人做出了氦氖激光器。

### 纵模和激光的相干性

谐振腔不只是让光多走几趟，它还挑颜色。光在两面镜子之间来回，只有往返一趟的:term[光程]{id="physics.optics.optical-path-length"}（optical path length）是波长的整数倍时，才和自己同相，一趟趟加强。这正是:term[法布里-珀罗干涉仪]{id="physics.optics.fabry-perot-interferometer"}（Fabry–Pérot interferometer）的透射峰。

::anchor{id="def-longitudinal-mode"}
:term[光学谐振腔]{id="physics.optics.optical-resonator"}两镜相距$L$，腔里的:term[折射率]{id="physics.optics.refractive-index"}（refractive index）取$1$。能在腔里来回加强的频率${\nu_m=\frac{mc}{2L}}$（$m$是正整数），叫作谐振腔的:term[纵模]{id="physics.optics.longitudinal-mode"}（longitudinal mode）。相邻两个纵模相差$\frac c{2L}$。

这里的$L$是两镜的距离，阈值条件里的$L$是增益介质的长度。介质填满整个腔时，两者相等。

读法：腔像一根琴弦，长度定了，只有一串等间隔的频率能响起来。

为什么这样定义：腔里容得下的，是这些频率的驻波（standing wave）。每一个是沿轴线的一种振动方式，所以叫纵模。间隔$\frac c{2L}$就是这个腔的[自由光谱范围](lesson:physics.optics.fabry-perot#def-fsr)（free spectral range）。

边界情况：反射时相位也会变。来回一趟的变化不是$2\pi$的整数倍时，所有的纵模一起平移，间隔不变。

增益介质只在一段频率范围里放大。只有落在这段范围里、增益又高过阈值的纵模，才会起振。

氦氖激光器的增益曲线宽约$1.5\,\mathrm{GHz}$。腔长几十厘米时，纵模相差几百兆赫，常有两三个或更多的模同时起振。把腔做短，或者在腔里加别的选频元件，可以只剩一个。

有了这些，就能说清激光的光好在哪里：

- 颜色纯。只有一个纵模时，频率范围可以窄到$1\,\mathrm{MHz}$甚至更窄。由[${\tau_c\approx\frac1{\Delta\nu}}$](lesson:physics.optics.coherence#thm-coherence-length)，:term[相干长度]{id="physics.optics.coherence-length"}可达几百米。几个模同时起振时，要按它们合起来占的范围估计，相干长度就短得多。
- 整个截面步调一致。留在腔里的是沿轴线来回的那一种光，光束的截面上是同一列波，:term[空间相干性]{id="physics.optics.spatial-coherence"}（spatial coherence）很好。
- 方向集中。光束的发散角可以小到$\frac\lambda D$的量级，$D$是光束的粗细，道理见[圆孔衍射与分辨本领](lesson:physics.optics.resolving-power)。功率都集中在极小的立体角（solid angle）里。

现在回到开头的激光笔。它的光束几乎不散开，$1\,\mathrm{mW}$差不多整束进得了瞳孔。灯泡的光散向四面八方，进眼睛的只有极小的一份。两者差多少倍，落到视网膜上又怎样，第 7 题来算。

## 几何图像

![激光器的原理：左边是四能级系统，绿点表示各能级上原子的多少，基态 E0 上最多。泵浦把原子从基态 E0 送到 E3，原子很快落到寿命较长的 E2；E1 上的原子很快落回基态，几乎是空的，于是 E2 和 E1 之间实现粒子数反转，E2 到 E1 的受激辐射放大光。右边是激光器：增益介质放在两面相对的反射镜之间，左边的反射镜几乎全反射，右边的部分透射；光沿轴线来回反射、一趟趟被放大，从右边的镜子漏出一部分，就是激光](laser.svg)

左图是四能级的激光介质，绿点表示各能级上原子的多少。:term[泵浦]{id="physics.optics.pumping"}把基态$E_0$的原子送到$E_3$，它们很快落到$E_2$，在那里停得较久。放光以后到了$E_1$，又很快落回基态。

图里$E_2$上的绿点比$E_1$上的多，这就是:term[粒子数反转]{id="physics.optics.population-inversion"}。基态上的仍然最多，这不要紧，放光只发生在$E_2$和$E_1$之间。多绕这两步有什么好处，见第 5 题。

右图是激光器。增益介质夹在:term[光学谐振腔]{id="physics.optics.optical-resonator"}的两面镜子之间，光沿轴线来回走，每趟都被放大，从部分透射的那面镜子射出一部分。

:::anim{component="function-plot"}
range: { x: [-2, 2], y: [0, 3.2] }
functions:
  - expr: "G*exp(-4*ln(2)*x^2/1.5^2)"
    label: |
      增益，以阈值增益为单位
  - expr: "1"
    label: |
      阈值
  - expr: "G*exp(-4*ln(2)*x^2/1.5^2)*(1 + sign(G*exp(-4*ln(2)*x^2/1.5^2) - 1))/2/(1 + 100*sin(pi*x*L/15)^2)"
    label: |
      能起振的纵模
sliders:
  - name: L
    min: 10
    max: 100
    step: 5
    default: 25
    label: |
      腔长$L$（$\mathrm{cm}$）
  - name: G
    min: 0.5
    max: 3
    step: 0.1
    default: 2
    label: |
      增益曲线的峰值，以阈值增益为单位
:::

横轴是离增益曲线中心的频率差（$\mathrm{GHz}$，图上写作 x）。纵轴是增益，以阈值增益为单位（图上写作 y）。增益曲线照氦氖激光器取，宽约$1.5\,\mathrm{GHz}$。图里假定正好有一个:term[纵模]{id="physics.optics.longitudinal-mode"}在增益曲线的中心。

纵模相隔$\frac c{2L}$。只有落在增益曲线高出阈值的那一段里的才能起振，画成细尖的峰。默认腔长$25\,\mathrm{cm}$，有$3$个模起振。

把腔长调短，纵模变疏，起振的模变少，短到$15\,\mathrm{cm}$就只剩一个。把泵浦调弱，增益曲线压到阈值以下，一个模也起不了振。

## 例题

### 例 1　热平衡时能不能反转

要让高能级上的原子多起来，能不能不用:term[泵浦]{id="physics.optics.pumping"}，只把气体烧热？

氦氖激光器常见的红光，波长是$632.8\,\mathrm{nm}$。按玻尔兹曼分布，温度为$300\,\mathrm K$时，相差这么多能量的两个能级上，原子数之比$\frac{N_2}{N_1}$是多少？在$5800\,\mathrm K$（太阳表面的温度）呢？

**为什么想到这么做**：两个能级的状态一样多，热平衡时${\frac{N_2}{N_1}=e^{-h\nu/(k_{\mathrm B}T)}}$。能量差是${h\nu=\frac{hc}\lambda}$。

**推导**：先求能量差，

$$
h\nu=\frac{6.626\times10^{-34}\times2.998\times10^8}{632.8\times10^{-9}}\,\mathrm J\approx3.14\times10^{-19}\,\mathrm J .
$$

$300\,\mathrm K$时，${k_{\mathrm B}T\approx4.14\times10^{-21}\,\mathrm J}$，所以

$$
\frac{h\nu}{k_{\mathrm B}T}\approx75.8,\qquad \frac{N_2}{N_1}\approx e^{-75.8}\approx1\times10^{-33} .
$$

一克氖里约有$3\times10^{22}$个原子。就算它们全在低能级上，高能级上平均也摊不到一个。

$5800\,\mathrm K$时，

$$
\frac{h\nu}{k_{\mathrm B}T}\approx3.92,\qquad \frac{N_2}{N_1}\approx0.02 ,
$$

仍远小于$1$。温度再高，$\frac{N_2}{N_1}$也只是趋于$1$，不会超过$1$。

所以烧热行不通。只要还是热平衡，低能级上的原子总是更多。要有:term[粒子数反转]{id="physics.optics.population-inversion"}，就得靠泵浦，不断把原子推离热平衡。

### 例 2　氦氖激光器的阈值和纵模

早年超市里扫条形码的红光，就来自氦氖激光器。设有这样一台，两面反射镜相距$25.0\,\mathrm{cm}$，放电管差不多和它一样长。两面镜子的:term[反射率]{id="physics.optics.reflectance"}分别是$0.999$和$0.990$。

阈值增益是多少？相邻:term[纵模]{id="physics.optics.longitudinal-mode"}相差多少？增益曲线宽约$1.5\,\mathrm{GHz}$时，大约有几个纵模能起振？

**为什么想到这么做**：阈值条件是${R_1R_2e^{2gL}=1}$，纵模的间隔是$\frac c{2L}$。增益曲线里装得下几个间隔，就大约有几个模。

**推导**：阈值增益是

$$
g_{\mathrm{th}}=\frac1{2\times0.250}\ln\frac1{0.999\times0.990}\,\mathrm m^{-1}\approx0.022\,\mathrm m^{-1} ,
$$

即每米放大约$2\%$就够了。氦氖混合气体的增益很小，每米也只放大百分之几到百分之十几。镜子要是像家里用的那样只反射九成光，它就起不了振。

纵模的间隔是

$$
\frac{3.00\times10^8}{2\times0.250}\,\mathrm{Hz}=6.00\times10^8\,\mathrm{Hz}=600\,\mathrm{MHz} .
$$

$1.5\,\mathrm{GHz}$里装得下两三个，所以大约有$2$到$3$个纵模同时起振。

它们合起来占的频率范围约$1\,\mathrm{GHz}$。这时:term[相干长度]{id="physics.optics.coherence-length"}约是${\frac c{\Delta\nu}\approx30\,\mathrm{cm}}$，只是一个量级。它比单个纵模的几百米短得多。用这台激光器做:term[干涉]{id="physics.optics.interference"}（interference）实验，两束光的:term[光程差]{id="physics.optics.optical-path-difference"}（optical path difference）最好控制在一二十厘米以内。

## 常见误区

- 「激光的能量特别大。」激光笔只有几毫瓦，比灯泡小得多。激光的特别之处，是光子同相，方向和频率都高度集中，单位面积、单位立体角里的功率极大。
- 「把介质加热到很高的温度，高能级上的原子就会比低能级多。」温度为正的热平衡里，${\frac{N_2}{N_1}=e^{-(E_2-E_1)/(k_{\mathrm B}T)}}$，温度再高也小于$1$（例 1）。
- 「:term[光学谐振腔]{id="physics.optics.optical-resonator"}的镜子:term[反射率]{id="physics.optics.reflectance"}越接近$1$越好，最好是$1$。」两面都是$1$时光出不来。输出镜的反射率，要在「容易起振」和「多输出功率」之间取舍。
- 「激光都是单一频率的。」常见的氦氖激光器同时有两三个:term[纵模]{id="physics.optics.longitudinal-mode"}起振（例 2），频率范围约$1\,\mathrm{GHz}$。用短腔或别的办法只留下一个纵模，频率范围才能窄到兆赫甚至更窄。
