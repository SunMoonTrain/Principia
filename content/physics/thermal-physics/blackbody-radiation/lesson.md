---
id: physics.thermal-physics.blackbody-radiation
title: |
  黑体辐射与普朗克定律
goal: |
  会由腔内电磁波的模式数和量子化的能量推出普朗克定律，并得到维恩位移定律。
prerequisites: [physics.thermal-physics.density-of-states, physics.thermal-physics.einstein-solid, physics.electromagnetism.em-waves]
minutes: 115
summary: |
  空腔够宽、光已平衡时，谱是模式数乘每个模式的平均能量。
status: reviewed
---

## 这一节要回答的问题

炉子越烧越热，炉膛先是暗红，再橙黄，再白得刺眼。炉里有铁块，有瓷碗，有煤。材料全不同，烧到同一个:term[温度]{id="physics.thermal-physics.temperature"}（temperature），从观火孔望进去，颜色却一样，连轮廓都快分不清了。这一片光由什么决定？

照:term[能量均分定理]{id="physics.thermal-physics.equipartition-theorem"}（equipartition theorem）去算，不论炉子是冷是热，炉膛里都该有无穷多的能量，绝大部分是紫外线和波长更短的光。真的炉子没有。算错的是哪一步？

## 讲解

### 空腔里的光

铁块烧到五百多摄氏度，就开始发暗红的光。它没有通电，也没有着火，只是热。

::anchor{id="def-thermal-radiation"}
物体因为有:term[温度]{id="physics.thermal-physics.temperature"}而发出的电磁波（electromagnetic wave），叫作:term[热辐射]{id="physics.thermal-physics.thermal-radiation"}（thermal radiation）。

读法：实际的东西，只要有温度就在发，不必等到烧红。室温的桌椅也发，只是几乎全在红外线（infrared）里，眼睛看不见。

为什么专门起名：东西发光的办法很多，激光就不靠热。只有热辐射，才谈得上由温度来定。

边界情况：日光下的苹果是红的，那是它反射来的光，不算苹果的热辐射。

一块铁露在外面，周围的光照上去又反射回来，混在一起不好分。换成一个空腔（cavity）就干净了：内壁各处的温度都是$T$，里面是真空。壁一直在发光，也一直在吸收光。过一阵，腔里的光不再变，光和腔壁处在:term[平衡态]{id="physics.thermal-physics.equilibrium-state"}（equilibrium state）。

下面有一条当作已知。平衡时，离开壁几个波长以外，腔里的光处处一样浓，朝各个方向也一样多。

::anchor{id="def-spectral-energy-density"}
设真空的空腔处处都比所说的光的波长宽得多，腔里的光和腔壁处在平衡态，温度是$T$。每单位体积里，频率在$\nu$到${\nu+\dd\nu}$之间的光的能量是$u(\nu,T)\,\dd\nu$，$u(\nu,T)$叫作:term[谱能量密度]{id="physics.thermal-physics.spectral-energy-density"}（spectral energy density）。

读法：每立方米里，每赫兹宽的频率摊到多少能量。单位是$\mathrm{J/(m^3\cdot Hz)}$。

为什么这样定义：只说一共有多少能量，说不出颜色。颜色要看各种频率各有多少。

边界情况：单独一个频率上的能量是 0，要乘上宽度才是能量。所以说「$\nu$处有多少光」，指的总是$\nu$附近的一小段。

### 和材料无关

铁围成的炉膛和瓷围成的炉膛，里面的$u(\nu,T)$会不会不同？

::anchor{id="thm-cavity-universal"}
**定理**　设真空的空腔处处都比所说的光的波长宽得多，腔壁对各种频率的光都多少吸收一点，腔里的光和腔壁处在:term[平衡态]{id="physics.thermal-physics.equilibrium-state"}，:term[温度]{id="physics.thermal-physics.temperature"}是$T$。那么:term[谱能量密度]{id="physics.thermal-physics.spectral-energy-density"}$u(\nu,T)$只由频率和温度定，和腔壁的材料、空腔的形状大小都无关。

:::proof
**证明**：取两只空腔，甲和乙，温度都是$T$，材料、形状随便。假如在某个频率附近，甲的$u$比乙的大。

在两只空腔之间开一个小窗口。窗口只透过这一小段频率的光，从哪一面透过去都一样容易。别的光全部反射。窗口自己不吸收，也不发光。

光速都是$c$，腔里的光又朝各个方向一样多。所以每秒由一边漏向另一边的能量，和那一边的$u$成正比，两边的比例相同。

于是，由甲漏到乙的，比由乙漏到甲的多。能量净流向乙，甲慢慢变冷，乙慢慢变热。除了这个窗口，两只空腔和外界都隔开，也没有谁做功。窗口很小，能量漏得很慢，两边各自仍处在平衡态。

关键在下一步。$u$随温度连续地变。两边的温度刚拉开一点点时，甲的$u$仍比乙的大。所以能量还在由甲流向乙，而这时甲已经比乙冷了。

:term[热量]{id="physics.thermal-physics.heat"}（heat）就这样自己从较冷的一边传到较热的一边，没有引起别的变化。这违反:term[热力学第二定律]{id="physics.thermal-physics.second-law"}（second law of thermodynamics）的[克劳修斯表述](lesson:physics.thermal-physics.second-law#thm-clausius)（Clausius statement）。假如乙的$u$大，把甲、乙对调，照样矛盾。所以在每个频率上，两边的$u$都相等。
:::

读法：炉膛里是什么颜色，只看炉温。铁、瓷、煤，谁围成的都一样。开头的第一问就答完了。

和形状无关，数一数腔里有多少种:term[共振]{id="physics.oscillations-waves.resonance"}（resonance），也看得出来。空腔处处都比波长宽得多时，[个数大致只看体积，形状不要紧](lesson:physics.thermal-physics.density-of-states#thm-counting-k)。那里数的是粒子的状态，光也一样，都是定理，这里不证。1910 年，洛伦兹（Hendrik Lorentz）讲空腔里的光，问的正是这件事，见[态密度](lesson:physics.thermal-physics.density-of-states)第 7 题。

边界情况：腔壁要是对某种频率的光一点不吸收，也就一点不发。这种光没法和腔壁达到平衡，当初放进去多少，就一直是多少。往腔里撒一粒煤屑，它才会慢慢变成该有的样子。

### 小孔和黑体

::anchor{id="def-blackbody"}
射到它上面的光，不论什么频率、从哪个方向来，都全部吸收，一点不反射也不透过，这样的物体叫作:term[黑体]{id="physics.thermal-physics.blackbody"}（blackbody）。

为什么这样定义：从黑体那里来的光，没有一点是反射别处的，也没有一点是从后面透过来的，全是它自己发的。

读法：「黑」说的是吸收，不是看上去的颜色。

边界情况：严格的黑体没有。煤烟能吸收可见光的百分之九十几，算很接近的。太阳也近似是黑体，照到它上面的光几乎有去无回，可它自己亮得刺眼。

在空腔的壁上开一个小孔，孔比波长大得多，又比空腔小得多。从外面射进小孔的光，在壁上碰了又碰，每次都被吸收一部分。它很难碰巧再从小孔跑出来，所以小孔那一片近似就是黑体。

![左边画着两只空腔，中间由一条通道连着。左边的空腔是圆的，标着甲、温度 T；右边的空腔是方的，标着乙、温度 T。通道里有一块绿色的窗口，两支蓝色箭头穿过它：由甲指向乙的长，由乙指向甲的短。下面写着：窗口只透过频率在 ν 附近的光，假如两边漏过去的不一样多。右边画着一只圆的空腔，左侧有一个小孔。一条蓝色光线从左上方射进小孔，在壁上反射了四次，正射向第五处壁，一段比一段淡。下面写着：射进来的光，碰一次壁弱一些](cavities.svg)

左图是上面证明里的两只空腔，箭头的长短只表示谁多谁少。右图的光线每碰一次壁就弱一些，碰过几次，剩下的已经很少。

反过来，小孔也往外漏光。各种频率的光跑得一样快，漏走的快慢也就一样。所以每秒漏出来的光，在每个频率上都和腔里的$u(\nu,T)$成正比，比例和频率无关。比例是多大，到[光子气体与斯特藩-玻尔兹曼定律](lesson:physics.thermal-physics.photon-gas)再算。

::anchor{id="thm-blackbody-emission"}
**定理**　设黑体四周是真空，表面处处比所说的光的波长大得多，:term[温度]{id="physics.thermal-physics.temperature"}是$T$。它每秒、每单位面积、每单位频率发出的能量，在每个频率上都和$u(\nu,T)$成正比，$u$是温度为$T$的空腔里的:term[谱能量密度]{id="physics.thermal-physics.spectral-energy-density"}，比例和频率、温度、材料都无关。黑体这样发出的光叫作:term[黑体辐射]{id="physics.thermal-physics.blackbody-radiation"}（blackbody radiation）。

:::proof
**证明思路**：拿一块黑体，面对面紧挨着一个小孔。两者温度相同，一样大，中间隔着刚才那种窗口。两边都把对方来的光全部吸收，每秒各自发出多少，就交给对方多少。

要是在某个频率上发得不一样多，能量就净流向一边。这和两只空腔的情形一样，违反:term[热力学第二定律]{id="physics.thermal-physics.second-law"}。所以黑体和小孔发得一样多，而小孔的已经知道了。
:::

读法：要预言一个黑体发什么光，不必管它是什么东西，只要算清空腔里的$u(\nu,T)$。反过来，在炉壁上开个小孔，量漏出来的光，就量到了$u$的样子。

边界情况：不是黑体的东西，露在外面时，同样温度下发得比黑体少，各个频率上少的比例还可能不同。白炽灯的钨丝、人的皮肤，当作黑体都是近似。

### 一个模式，一个振子

$u(\nu,T)$和材料、形状都无关，就挑最好算的空腔来算：长方体，壁是金属，损耗极小。损耗再小，只要不是零，等得够久，光也会和腔壁平衡。

腔里的光排成一列列驻波（standing wave）。拿出其中一种：空间的样子说定了，电场朝哪边也说定了，剩下的只有强弱在来回变。

::anchor{id="def-cavity-mode"}
空腔里的一种驻波，空间的样子和偏振（polarization）都说定，叫作腔里的一个模式（mode）。各处的电场都按同一个$\cos(2\pi\nu t+\varphi)$变，它相当于一个频率为$\nu$的振子（oscillator）。

为什么说它是振子：电场的能量和电场的平方成正比，磁场的能量和磁场的平方成正比。[驻波里](lesson:physics.electromagnetism.em-waves)，电场最大时磁场是零，磁场最大时电场是零，能量在两者之间来回倒换。弹簧上的质点也这样，能量在势能和动能之间倒换。

读法：数腔里有几种光，就是数腔里有几个振子。

边界情况：起振早一点或晚一点，$\varphi$不同，还是同一个模式，就像同一个摆从不同的时刻开始摆。

各种频率各有几个，[态密度](lesson:physics.thermal-physics.density-of-states)一节已经数好了。

::anchor{id="thm-cavity-modes"}
**定理**　设体积为$V$的空腔是长方体，里面是真空，壁是金属，损耗不计，处处都比所说的光的波长宽得多。那么频率在$\nu$到${\nu+\dd\nu}$之间的模式约有$\frac{8\pi V\nu^2}{c^3}\,\dd\nu$个，两种偏振都算在内。

:::proof
**证明**：真空里各种频率的光，波速都是$c$。空间的样子，按频率的[态密度](lesson:physics.thermal-physics.density-of-states#thm-dos-wave)（density of states）是$\frac{4\pi V\nu^2}{c^3}$。每一种样子配两个互相垂直的偏振，再[乘 2](lesson:physics.thermal-physics.density-of-states#thm-dos-multiplicity)。

金属壁上，电场的几个分量合的不是同一种条件，靠壁的少数样子，偏振也不满两种。引用的第二条定理后面说过，盒子处处比波长宽得多时，这两处改动只占极小的一份。
:::

读法：频率加倍，每赫兹里的模式变为 4 倍。式子里的 8 已经含了偏振的 2，后面不要再乘。

边界情况：波长和空腔差不多时，模式只有寥寥几个，要一个个地数。微波炉的炉腔就是这样。

### 照能量均分来算

每个模式平均有多少能量？先照经典力学（classical mechanics）算。

腔壁不停地吸收、发出光，就是这些振子的:term[热库]{id="physics.thermal-physics.heat-reservoir"}（heat reservoir）。一个振子的能量有两个平方项，电场一项，磁场一项。

一个模式的样子说定以后，要说清此刻的电场，只要一个带正负的数，磁场也是。这两个数像弹簧上质点的位置和动量（momentum），取遍全体实数。算作:term[微观态]{id="physics.thermal-physics.microstate"}（microstate）的小格在上面都均匀，这里当作已知。由[平方项的定理](lesson:physics.thermal-physics.boltzmann-distribution#thm-equipartition-proof)，每项平均$\frac12\kB T$，合起来是$\kB T$，$\kB$是:term[玻尔兹曼常量]{id="physics.thermal-physics.boltzmann-constant"}（Boltzmann constant）。

::anchor{id="thm-rayleigh-jeans"}
**定理（瑞利-金斯公式，Rayleigh–Jeans law）**　设真空的空腔处处都比所说的光的波长宽得多，腔里的光和腔壁处在:term[平衡态]{id="physics.thermal-physics.equilibrium-state"}，:term[温度]{id="physics.thermal-physics.temperature"}是$T$。假如每个模式都照经典力学分到平均能量$\kB T$，那么:term[谱能量密度]{id="physics.thermal-physics.spectral-energy-density"}是${u(\nu,T)=\frac{8\pi\nu^2}{c^3}\,\kB T}$。

:::proof
**证明**：模式的个数乘每个模式的平均能量，再除以体积$V$。别的空腔里的$u$和长方体的一样。
:::

频率低的一头，它和实验合得很好。频率一高，就全不对了。式子说，频率加倍，每赫兹的能量总是变为 4 倍，没有尽头。

把频率不超过$\nu_1$的能量加起来，每单位体积是

$$
\int_0^{\nu_1}\frac{8\pi\nu^2}{c^3}\,\kB T\,\dd\nu=\frac{8\pi\kB T}{3c^3}\,\nu_1^3 .
$$

$\nu_1$越取越大，它没有上限。照这个算法，空腔永远到不了平衡，腔壁的能量会没完没了地流进频率更高的光里。

错不在数模式。个数是几何，和能量怎样分没有关系。错在每个模式都分到$\kB T$这一步。它和固体:term[热容]{id="physics.thermal-physics.heat-capacity"}（heat capacity）里的毛病是同一个，见[爱因斯坦固体与热容](lesson:physics.thermal-physics.einstein-solid)。

### 一份一份地算

现在改一条：频率为$\nu$的模式，能量只能一份一份地变，一份是$h\nu$，$h$是普朗克常量（Planck constant）。光的模式为什么也是这样，要到光的量子理论里才推得出。这里当作设定，由实验来检验。

振子的最低一级还有$\frac12h\nu$的:term[零点能]{id="physics.quantum-mechanics.zero-point-energy"}（zero-point energy）。这里不算它，从最低一级算起。这份能量不随:term[温度]{id="physics.thermal-physics.temperature"}变，腔壁拿不走，也不会从小孔漏出来，所以量:term[热辐射]{id="physics.thermal-physics.thermal-radiation"}时碰不到它。

碰不到，不等于量不到。分子的振动也有零点能，它就有量得到的后果，见[量子谐振子：升降算符](lesson:physics.quantum-mechanics.oscillator-ladder)第 3 题。

腔里的零点能还留下一个难题。模式没有上限，把各个频率的$\frac12h\nu$加起来，又是无穷大。这里绕开它，只管能吸收、能放出的那一部分。

::anchor{id="thm-planck-law"}
**定理（:term[普朗克定律]{id="physics.thermal-physics.planck-law"}，Planck's law）**　设真空的空腔处处都比所说的光的波长宽得多，腔里的光和腔壁处在:term[平衡态]{id="physics.thermal-physics.equilibrium-state"}，温度是$T$。频率为$\nu$的模式，能量从最低一级算起只能是${0,h\nu,2h\nu,\dots}$，每一级只有一个:term[微观态]{id="physics.thermal-physics.microstate"}。那么:term[谱能量密度]{id="physics.thermal-physics.spectral-energy-density"}是${u(\nu,T)=\frac{8\pi h\nu^3}{c^3}\cdot\frac1{e^{h\nu/\kB T}-1}}$，不含最低一级的能量。

:::proof
**证明**：腔壁是:term[热库]{id="physics.thermal-physics.heat-reservoir"}，每个模式都合:term[玻尔兹曼分布]{id="physics.thermal-physics.boltzmann-distribution"}（Boltzmann distribution）。由[振子平均能量的定理](lesson:physics.thermal-physics.einstein-solid#thm-oscillator-mean-energy)，一个模式平均有$\frac{h\nu}{e^{h\nu/\kB T}-1}$。每单位体积里，频率在$\nu$到${\nu+\dd\nu}$之间的模式有$\frac{8\pi\nu^2}{c^3}\,\dd\nu$个。所以

$$
u(\nu,T)=\frac{8\pi\nu^2}{c^3}\cdot\frac{h\nu}{e^{h\nu/\kB T}-1}=\frac{8\pi h\nu^3}{c^3}\cdot\frac1{e^{h\nu/\kB T}-1} .
$$

空腔不是长方体、壁不是金属，$u$也还是这个，因为它和形状、材料无关。
:::

读法：有多少个模式，乘每个模式平均有多少能量。一份能量就是一个[光子](lesson:physics.quantum-mechanics.photons#def-photon)（photon），所以每个模式里平均有$\frac1{e^{h\nu/\kB T}-1}$个光子。这个式子以后还会看到。

拿$1500\,\mathrm K$的炉膛来看：

| 波长 | $\frac{h\nu}{\kB T}$ | 平均有几个光子 | 平均能量是$\kB T$的 |
| --- | --- | --- | --- |
| $1\,\mathrm{mm}$（微波） | 0.0096 | 104 | 99.5% |
| $10\,\mu\mathrm m$（红外） | 0.96 | 0.62 | 60% |
| $2\,\mu\mathrm m$（红外） | 4.8 | 0.0083 | 4.0% |
| $700\,\mathrm{nm}$（红光） | 13.7 | $1.1\times10^{-6}$ | $1.5\times10^{-5}$ |
| $400\,\mathrm{nm}$（紫光） | 24.0 | $3.9\times10^{-11}$ | $9\times10^{-10}$ |

频率低，一份就小，腔壁给得起许多份，和能量均分差不多。频率高，一份太贵，模式几乎都空着。能量均分却让它们个个都领$\kB T$，在紫光那里算成了实际的约十亿倍。开头的第二问，答案就在这里。

紫光的一份比红光的大。所以这个炉膛里，紫光的模式平均摊到的光子，只有红光的约三万分之一。炉子不够热时看着发红，就是这个道理。

[电磁波的能量与强度](lesson:physics.electromagnetism.em-wave-energy)第 8 题把光减到极弱，底片上是一个个分散的点。光的能量一份一份，就这样看了出来。炉膛里的光并不弱，由平衡时的谱也看得出：平均不到一个光子的模式，能量均分就不灵了。

边界情况：

- 光要和腔壁处在平衡。炉子刚点着、温度还在猛升时，式子只是近似。
- 腔里要是真空。充满玻璃或水时，光速变小，还会随频率变，模式的个数要重算。
- 模式可以很空，$u$仍有意义。它是平均值，同一频率附近的模式有许多个。

### 两头的样子

$h\nu$比$\kB T$小得多时，[振子的平均能量](lesson:physics.thermal-physics.einstein-solid#thm-oscillator-limits)约是${\kB T-\frac12h\nu}$，所以

$$
u(\nu,T)\approx\frac{8\pi\nu^2}{c^3}\Bigl(\kB T-\frac12h\nu\Bigr).
$$

第一项就是瑞利-金斯公式。第二项是比能量均分少的半份，因为能量从最低一级算起。$\frac{h\nu}{\kB T}$是 0.1 时，瑞利-金斯公式约多算 5%。

$h\nu$比$\kB T$大得多时，分母里的 1 可以略去：

$$
u(\nu,T)\approx\frac{8\pi h\nu^3}{c^3}\,e^{-h\nu/\kB T} .
$$

维恩（Wilhelm Wien）1896 年提出的就是这种样子的式子，那时还没有$h$，写的是两个待定的常数。准确值和它之比是$\frac1{1-e^{-h\nu/\kB T}}$。所以$\frac{h\nu}{\kB T}$是 5 时，它只少算约 0.7%。

读法：低频一头，光像连续的波，照经典的办法分能量。高频一头，光像一个个稀疏的粒子，每个的机会都要乘上$e^{-h\nu/\kB T}$。中间一段，两种近似都不好用，要用整个式子。

### 峰在哪里

$\nu^3$随频率变大，后面的因子随频率变小，中间有一个峰。炉子越热，峰往哪边移？

光谱仪（spectrometer）量出的谱，多半按波长画。同一批光，要换一把尺来量。

::anchor{id="def-wavelength-spectrum"}
设真空的空腔处处都比所说的光的波长宽得多，腔里的光和腔壁处在:term[平衡态]{id="physics.thermal-physics.equilibrium-state"}，:term[温度]{id="physics.thermal-physics.temperature"}是$T$。每单位体积里，波长在$\lambda$到${\lambda+\dd\lambda}$之间的光的能量是$u_\lambda(\lambda,T)\,\dd\lambda$，$u_\lambda$叫作按波长的:term[谱能量密度]{id="physics.thermal-physics.spectral-energy-density"}。由:term[普朗克定律]{id="physics.thermal-physics.planck-law"}，${u_\lambda(\lambda,T)=\frac{8\pi hc}{\lambda^5}\cdot\frac1{e^{hc/\lambda\kB T}-1}}$。

它这样得来。同一小段光，用两把尺量，能量相等，也就是${u_\lambda\,\dd\lambda=u\,\dd\nu}$，两个宽度都取正数。${\nu=\frac c\lambda}$，波长增大时频率减小，导数是负的，要取绝对值：

$$
u_\lambda(\lambda,T)=u\Bigl(\frac c\lambda,T\Bigr)\,\Bigl|\dv\nu\lambda\Bigr|=u\Bigl(\frac c\lambda,T\Bigr)\cdot\frac c{\lambda^2} .
$$

代进普朗克定律就是。[态密度](lesson:physics.thermal-physics.density-of-states)由波数换成能量时，也有这样一个导数。

读法：每立方米里，每单位波长摊到多少能量。

为什么另起名字：$u$是每赫兹的能量，$u_\lambda$是每米波长的能量，单位都不同，不能直接比大小。

边界情况：只把$u$里的$\nu$写成$\frac c\lambda$，还不是按波长的谱。还差一个因子$\frac c{\lambda^2}$，它随波长变，所以会把峰挪走。

::anchor{id="thm-wien"}
**定理（:term[维恩位移定律]{id="physics.thermal-physics.wien-displacement-law"}，Wien's displacement law）**　设空腔里的光合普朗克定律，温度是$T$。按波长画，$u_\lambda$只有一个峰，在$\lambda_{\max}$处，${\lambda_{\max}T\approx2.898\times10^{-3}\,\mathrm{m\cdot K}}$。按频率画，$u$也只有一个峰，在$\nu_{\max}$处，${h\nu_{\max}\approx2.821\,\kB T}$。

:::proof
**证明思路**：记${x=\frac{h\nu}{\kB T}=\frac{hc}{\lambda\kB T}}$。温度取定时，$u$和$\frac{x^3}{e^x-1}$成正比。$u_\lambda$和$\frac{x^5}{e^x-1}$成正比。对$x$求导，令它等于 0，得到

$$
\text{按频率：}x=3\,(1-e^{-x}),\qquad\text{按波长：}x=5\,(1-e^{-x}) .
$$

两个方程都解不出现成的式子，就逐次代入。由${x=5}$代进右边，依次得 4.966、4.965、4.965。由${x=3}$，依次得 2.851、2.827、2.822、2.822、2.821，不再变。

除了 0，每个方程只有一个根，证明见第 5 题。最后，${\lambda_{\max}T=\frac{hc}{4.965\,\kB}\approx2.898\times10^{-3}\,\mathrm{m\cdot K}}$。
:::

读法：温度加倍，按波长画的峰移到一半的波长处，按频率画的峰移到两倍的频率处。温度一变峰就挪地方，所以叫位移。

两个峰不是同一处的光。$x$一个是 4.965，一个是 2.821，所以${\lambda_{\max}\nu_{\max}\approx0.568c}$，不是$c$。

原因是，「每赫兹」和「每纳米」不是一把尺。同样是$10^{14}\,\mathrm{Hz}$宽的一段，在$850\,\mathrm{nm}$附近占 250 纳米，在$500\,\mathrm{nm}$附近只占 84 纳米。能量挤进更窄的一段，每纳米就多，所以按波长画时，峰偏向波长短的一边。

所以「哪种光最多」这句话没有说完，要说清按什么画。问「这一段里有多少能量」才没有歧义，不论用哪把尺，答案都一样。

边界情况：峰只说哪里最高，不说能量大半在哪里。按波长画，波长比$\lambda_{\max}$短的光，只占全部能量的四分之一。

### 年份

1859 年以后，许多人在找$u(\nu,T)$。把前后的事按年份排出来：

| 时间 | 谁 | 做了什么 |
| --- | --- | --- |
| 1859 年 | 基尔霍夫（Gustav Kirchhoff） | 用热力学说明，空腔里的光只由频率和:term[温度]{id="physics.thermal-physics.temperature"}定，请大家去找这个函数 |
| 1893 年 | 维恩 | 用热力学证明，按波长画的峰，波长和温度成反比 |
| 1896 年 | 维恩 | 提出短波一头的式子 |
| 1900 年 6 月 | 瑞利（Lord Rayleigh） | 由能量均分写出，低频一头和$\nu^2T$成正比 |
| 1900 年 10 月 19 日 | 普朗克（Max Planck） | 公布一个凑出来的公式，和当时的测量处处相合 |
| 1900 年 12 月 14 日 | 普朗克 | 给出推导，用到一份份的$h\nu$ |
| 1905 年 | 爱因斯坦（Albert Einstein） | 提出光本身由一份份的$h\nu$组成 |
| 1905 年 | 瑞利、金斯（James Jeans） | 瑞利算出低频式子的系数，是正确值的 8 倍，金斯改正 |
| 1911 年 | 埃伦费斯特（Paul Ehrenfest） | 把高频一头的无穷大叫作「紫外灾难」（ultraviolet catastrophe） |

普朗克 12 月分成一份份的，是腔壁里带电振子的能量，不是光。把腔里的模式直接当作振子来分份，是德拜（Peter Debye）1910 年的做法，这一节走的就是这条路。

[光子与光电效应](lesson:physics.quantum-mechanics.photons)里的$h$，就是普朗克 1900 年由:term[热辐射]{id="physics.thermal-physics.thermal-radiation"}的数据定出来的。年份连起来能读出什么，见第 7 题。

各个频率全部加起来，:term[普朗克定律]{id="physics.thermal-physics.planck-law"}给出的总能量是有限的。它是多少，:term[黑体]{id="physics.thermal-physics.blackbody"}每秒发出多少能量，见[光子气体与斯特藩-玻尔兹曼定律](lesson:physics.thermal-physics.photon-gas)。

## 几何图像

![上下两幅图画的是同一批光，温度都是 5772 开。上图横轴是频率，从 0 到 12，单位是 10 的 14 次方赫兹，曲线的峰在 3.4 处。两条涂色的带子一样宽：橙色的甲从 3 到 4，盖住了峰；绿色的乙从 5.5 到 6.5，在峰的右边，比甲矮。下图横轴是波长，从 0 到 3 微米，曲线的峰在 0.5 微米处。橙色的甲从 0.75 到 1.0 微米，在峰的右边；绿色的乙从 0.46 到 0.55 微米，盖住了峰，比甲窄得多，也高得多](two-rulers.svg)

同一批光，$5772\,\mathrm K$，上图按频率画，下图按波长画。两幅图里，同样大的面积表示同样多的能量。橙色的甲是红外线，绿色的乙是青绿色的光，上下两图里是同样的两段光。

上图里甲、乙一样宽，甲高，峰在甲里。到了下图，乙只剩甲的三分之一宽。面积不变，只好长高，峰就到了乙里。

:::anim{component="function-plot"}
range: { x: [0, 3], y: [-0.06, 1.15] }
functions:
  - expr: "1/(0.267396*max(x, 0.02)^5*(exp(14387.8/(max(x, 0.02)*s)) - 1))"
    label: |
      普朗克定律
  - expr: "s/(14387.8*0.267396*max(x, 0.02)^4)"
    label: |
      瑞利-金斯公式
points:
  - { x: "0.4", y: "0" }
  - { x: "0.7", y: "0" }
sliders:
  - name: s
    min: 4000
    max: 6000
    step: 100
    default: 5000
    label: |
      温度$T$（K）
:::

横轴（图上写作 x）是波长，单位是微米。纵轴（图上写作 y）是按波长的:term[谱能量密度]{id="physics.thermal-physics.spectral-energy-density"}，以$6000\,\mathrm K$时的峰高为单位。横轴上两个圆点之间是可见光，从$0.4$到$0.7$微米。

把:term[温度]{id="physics.thermal-physics.temperature"}调高，峰往左移，也往上升。瑞利-金斯公式的曲线在右边和它靠近，往左却一路冲出画面。画面的右边缘，:term[普朗克定律]{id="physics.thermal-physics.planck-law"}给的仍只有它的五成到六成半，波长再长得多，两条才合得上。

## 例题

### 例 1　太阳最强的光是绿光吗

把太阳表面当作$5772\,\mathrm K$的:term[黑体]{id="physics.thermal-physics.blackbody"}。它发的光，按波长画、按频率画，峰各在哪里？「太阳最强的光是绿光」对不对？人的皮肤约$305\,\mathrm K$，按波长画的峰又在哪里？

**为什么想到这么做**：黑体发的光和空腔里的:term[谱能量密度]{id="physics.thermal-physics.spectral-energy-density"}成正比，比例和频率无关，所以峰的位置一样。两种画法各用一次:term[维恩位移定律]{id="physics.thermal-physics.wien-displacement-law"}。

**推导**：按波长画，

$$
\lambda_{\max}=\frac{2.898\times10^{-3}}{5772}\,\mathrm m\approx502\,\mathrm{nm} ,
$$

是绿光。按频率画，

$$
\nu_{\max}=\frac{2.821\,\kB T}h\approx3.39\times10^{14}\,\mathrm{Hz} .
$$

这种光的波长是${\frac c{\nu_{\max}}\approx883\,\mathrm{nm}}$，是眼睛看不见的红外线。

所以「太阳最强的光是绿光」只在按波长画时才对。换一把尺，最强的就成了红外线。由:term[普朗克定律]{id="physics.thermal-physics.planck-law"}积分，波长不到$502\,\mathrm{nm}$的光占全部能量的 25%，不到$883\,\mathrm{nm}$的占 65%。

皮肤的${\lambda_{\max}\approx9.5\,\mu\mathrm m}$，在红外线里。热像仪（thermal imager）看人，多半用 8 到 14 微米的一段，峰正好在里面。它看的是人自己发的光，所以黑夜里也看得见。

皮肤对这一段红外线几乎全部吸收，当作黑体误差很小。太阳光谱里有许多暗线，曲线也不完全是黑体的，$5772\,\mathrm K$是照总的亮度折算出来的:term[温度]{id="physics.thermal-physics.temperature"}。

### 例 2　白炽灯为什么费电

白炽灯的钨丝约$2800\,\mathrm K$。当作:term[黑体]{id="physics.thermal-physics.blackbody"}，它按波长画的峰在哪里？发出的能量里，可见光（波长 400 到 700 nm）占多少？和太阳比一比。

**为什么想到这么做**：某一段占多少，是这一段的面积除以整条曲线下的面积。体积、光速这些都会约掉，只剩$\frac{h\nu}{\kB T}$。

**推导**：峰在${\frac{2.898\times10^{-3}}{2800}\,\mathrm m\approx1.03\,\mu\mathrm m}$，在红外线里。

记${x=\frac{h\nu}{\kB T}=\frac{hc}{\lambda\kB T}}$。由:term[普朗克定律]{id="physics.thermal-physics.planck-law"}，$x$在$x_1$到$x_2$之间的光，占的比例是

$$
\frac{\displaystyle\int_{x_1}^{x_2}\frac{x^3}{e^x-1}\,\dd x}{\displaystyle\int_0^\infty\frac{x^3}{e^x-1}\,\dd x} .
$$

分母用数值积分，约是 6.494。${\frac{hc}{\kB}\approx1.4388\times10^{-2}\,\mathrm{m\cdot K}}$，把两头的波长代进去：

| | $x_1$（700 nm） | $x_2$（400 nm） | 分子 | 可见光占 |
| --- | --- | --- | --- | --- |
| 灯丝，$2800\,\mathrm K$ | 7.34 | 12.85 | 0.387 | 6% |
| 太阳，$5772\,\mathrm K$ | 3.56 | 6.23 | 2.379 | 37% |

灯丝发出的能量，九成多是看不见的红外线，只能算在取暖上。要多出可见光，就得更热。可钨到约$3695\,\mathrm K$就熔化了，烧到那里，可见光也只占约 17%。所以后来的灯改走别的路，不靠热发光。

钨丝不是黑体。它在可见光里比在红外线里发得相对多一些，真的比例比 6% 稍高，大头仍是红外线。

## 常见误区

- 「:term[黑体]{id="physics.thermal-physics.blackbody"}就是黑色的物体。」不对，黑不黑要看对哪种光。白漆反射大部分可见光，看着白，对室温物体发的红外线却差不多全吸收，在那里接近黑体。黑体也不是不发光，同样的:term[温度]{id="physics.thermal-physics.temperature"}下，没有别的东西靠热发得比它多。
- 「温度升高，频率是$\nu$的光子能量就变大。」不对，一个光子的能量总是$h\nu$，和温度无关。温度升高，变多的是每个模式里的光子数。频率高的模式也陆续有了光子，所以全部光子平均起来，每个的能量确实变大，那是因为高频的多了。
- 「峰的那个波长，光子最多。」不对，$u$和$u_\lambda$说的是能量，数光子还要除以$h\nu$。波长长的光子能量小，同样多的能量，个数就多。按波长数光子，峰在${x\approx3.921}$处，波长约是$\lambda_{\max}$的 1.27 倍，按频率数，在${x\approx1.594}$处，也不是 2.821。
