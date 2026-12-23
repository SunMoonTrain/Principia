---
id: physics.thermal-physics.temperature
title: |
  温度与热平衡
goal: |
  会用热力学第零定律说明温度的含义，并用理想气体温标定义温度。
prerequisites: []
minutes: 44
summary: |
  互为热平衡的系统温度相同；理想气体温标用稀薄气体定义温度。
status: reviewed
---

## 这一节要回答的问题

阴冷的冬天，公园里的铁栏杆摸着比旁边的木椅凉得多。把温度计贴上去量，两处的:term[温度]{id="physics.thermal-physics.temperature"}（temperature）却一样。

该信手，还是信温度计？温度计量到的，究竟是什么？

## 讲解

### 平衡态与热平衡

往保温瓶里灌进热水，盖紧。起初各处冷热不一，过一阵子就不再变了。

::anchor{id="def-state-variable"}
所研究的物体叫作系统（system），系统以外的叫作外界（surroundings）。描述系统宏观（macroscopic）状态的量，叫作:term[状态参量]{id="physics.thermal-physics.state-variable"}（state variable），如压强（pressure）$p$、体积$V$。

读法：不管一个个分子，只用几个数说出整个系统现在怎样。

为什么这样定义：一杯水里约有$10^{25}$个分子，没法一个个去记。边界情况：活塞猛推时，气缸里各处的压强不同，整个气体说不出一个压强。

::anchor{id="def-equilibrium-state"}
没有外界影响时，系统的宏观性质长时间不变，这样的状态叫作:term[平衡态]{id="physics.thermal-physics.equilibrium-state"}（equilibrium state）。

读法：外面不去管它，它自己也不再变。

为什么这样定义：内部没有隔热的壁时，处在平衡态的系统各处冷热一样，可以说整个系统有一个:term[温度]{id="physics.thermal-physics.temperature"}。重力造成的压强差不计时，气体也有一个压强。不在平衡态时，这两样常常说不出来。

反例：铁棒的两端分别插在沸水和冰水里。过一阵子，棒上各处的冷热也不再变，但这靠沸水和冰水维持，不是平衡态。

::anchor{id="def-thermal-equilibrium"}
让两个系统接触，只许冷热传过去：隔开它们的壁（如薄铜片）不移动，两边的物质也不混合。各自的状态参量都不再变化时，说它们达到了:term[热平衡]{id="physics.thermal-physics.thermal-equilibrium"}（thermal equilibrium）。没接触的两个系统，如果这样接触时都不会变，也算处于热平衡。

读法：挨在一起，谁也不再改变谁。

为什么只许冷热传过去：壁要是能移动，压强不同的两份气体一样热，也会互相推。这一节说的接触都是这个意思。

边界情况：隔着理想的隔热层，一冷一热也能各自不变，但那不算热平衡。

### 热力学第零定律与温度

用同一支温度计去量两杯水，示数相同。不用把它们放在一起试，也知道一样热。

::anchor{id="def-zeroth-law"}
如果$A$、$B$分别与第三个系统$C$处于:term[热平衡]{id="physics.thermal-physics.thermal-equilibrium"}，那么$A$、$B$也处于热平衡。这条实验规律叫作:term[热力学第零定律]{id="physics.thermal-physics.zeroth-law"}（zeroth law of thermodynamics），也叫热平衡定律。

读法：两样东西都和第三样一样热，它们彼此也就一样热。

为什么单列为定律：它不是逻辑上必然的。甲认识丙，乙认识丙，甲、乙却未必认识。用数学的话说，热平衡是一种:term[等价关系]{id="math.logic-sets.equivalence-relation"}（equivalence relation）。

::anchor{id="def-temperature"}
由第零定律，和同一个系统热平衡的系统可以归成一类。同一类共有的宏观性质叫作:term[温度]{id="physics.thermal-physics.temperature"}（temperature），用一个数标记。两个系统温度相同，当且仅当它们接触时处于热平衡。

读法：温度就是「一样热」的那一类东西的共同标签。为什么用一个数就标得过来，见第 6 题。

为什么这样定义：温度计就是第零定律里的$C$。它小得几乎不改变待测物体，热平衡以后的读数，就是物体的温度。体温计要夹几分钟，等的就是热平衡。

现在回到铁栏杆和木椅。它们在户外放了很久，都和周围的空气达到了热平衡，所以温度相同。

手比它们热。铁导热快，手上的热很快被带走，就觉得铁更凉。可见手感觉到的不单是对方的温度，还有热走得多快。比较温度，该信温度计。

### 温标

每一类标一个数，叫作:term[温度]{id="physics.thermal-physics.temperature"}。哪一类该标多少，还没有定。

::anchor{id="def-temperature-scale"}
给温度标上数值的一套规定，叫作:term[温标]{id="physics.thermal-physics.temperature-scale"}（temperature scale）。它要选定测温物质（thermometric substance），选定这种物质随温度变化的一种性质，即测温性质（thermometric property），再规定固定点（fixed point）的数值和分度的办法。

例如摄氏温标（Celsius scale），很长时间里是这样规定的：

- 测温物质是水银，测温性质是水银柱的长度。
- 1 标准大气压（standard atmosphere）下，冰水混合物是$0\,^\circ\mathrm C$，沸水是$100\,^\circ\mathrm C$。
- 中间按水银柱的长度均分 100 份。

这样量出的叫作摄氏温度（Celsius temperature），记作$t$。本领域只在这一节用$t$表示摄氏温度。

读法：拿什么量，哪几点定死，中间怎样分，都说定了，读数才有意义。

为什么这样定义：有了数，才能说升高了几度。边界情况：换一种测温物质照样刻度，读数只在固定点上一定对得上（见第 5 题）。

### 理想气体温标

换一种测温物质，读数就可能变。稀薄的气体却几乎都一个样，拿它们来定:term[温标]{id="physics.thermal-physics.temperature-scale"}正合适。

::anchor{id="def-gas-thermometer"}
泡里气体的体积保持不变、由压强定读数的温度计，叫作:term[定容气体温度计]{id="physics.thermal-physics.gas-thermometer"}（constant-volume gas thermometer）。纯水的冰、水和水蒸气平衡共存的状态只有一个，叫作水的:term[三相点]{id="physics.thermal-physics.triple-point"}（triple point）。规定读数和压强成正比，三相点的读数是$273.16$开尔文（kelvin，K）。所以读数是${T^*=273.16\,\mathrm K\times\frac p{p_3}}$，$p_3$是泡浸在三相点的水里时的压强。

构造见下图。移动右管，让左管的水银面停在标记处，泡里气体的体积就不变。

右管的水银面比左管高出$h$时，泡里的压强是${p=p_0+\rho_{\text{汞}}gh}$。$p_0$是大气压（atmospheric pressure），$\rho_{\text{汞}}$是水银的密度。右管低时，$h$取负值。

![定容气体温度计：玻璃泡浸在待测物体里，接水银压强计，右管可上下移动，水银面比左管高出 h。示意图，不按比例](gas-thermometer.svg)

读法：量两次压强，一次在三相点的水里，一次在待测物体里。压强之比，就是读数和$273.16\,\mathrm K$之比。

为什么这样定义：压强好测，三相点又比冰点容易准确地复现。边界情况：泡也会热胀冷缩，精密测量要修正。

读数还和气体的种类、充气的多少稍有关系。$p_3$越小，各种气体的读数越一致（见几何图像）。

::anchor{id="def-ideal-gas-scale"}
气体越来越稀薄时，各种气体的读数趋于同一个值。用这个共同值标定:term[温度]{id="physics.thermal-physics.temperature"}，这样的温标叫作:term[理想气体温标]{id="physics.thermal-physics.ideal-gas-temperature-scale"}（ideal-gas temperature scale）。

读法：不拿哪一种气体当准，而拿它们稀薄到极限时共同的读数当准。

为什么这样定义：它和气体种类无关，适合当标准。边界情况：几开尔文以下，几乎所有物质都凝结了，它很难再用。和物质无关的定义，见[卡诺定理与热力学温标](lesson:physics.thermal-physics.carnot-theorem)。

### 热力学温度与绝对零度

::anchor{id="def-thermodynamic-temperature"}
在:term[气体温度计]{id="physics.thermal-physics.gas-thermometer"}能用的范围里，由:term[理想气体温标]{id="physics.thermal-physics.ideal-gas-temperature-scale"}给出的:term[温度]{id="physics.thermal-physics.temperature"}，叫作:term[热力学温度]{id="physics.thermal-physics.thermodynamic-temperature"}（thermodynamic temperature）。它也叫绝对温度，记作$T$，单位是开尔文。摄氏温度现在由它定义：${T=t+273.15\,\mathrm K}$。

读法：两种温度只是零点不同，一度的大小一样。所以同一个温差，用哪种单位数值都相同。

开尔文得名于威廉·汤姆孙（William Thomson，后来的开尔文勋爵）。本领域的$T$只表示热力学温度。

为什么取$273.16$：这样$1\,\mathrm K$才和$1\,^\circ\mathrm C$一样大。冰点比:term[三相点]{id="physics.thermal-physics.triple-point"}低约$0.01\,\mathrm K$，所以摄氏温度的零点是$273.15\,\mathrm K$。只要三位有效数字时，取${T\approx t+273\,\mathrm K}$就够了。

边界情况：摄氏温度不能说「几倍」。$20\,^\circ\mathrm C$的热力学温度只是$10\,^\circ\mathrm C$的$1.035$倍，不是 2 倍。

::anchor{id="def-absolute-zero"}
${T=0}$，即$-273.15\,^\circ\mathrm C$，叫作:term[绝对零度]{id="physics.thermal-physics.absolute-zero"}（absolute zero）。

读法：沿气体温度计的读数一路往下推，推到压强为 0 的地方。

为什么这样定义：读数和压强成正比，压强又不能为负，所以没有更低的温度。边界情况：这是外推出来的，实际气体（real gas）早已液化。绝对零度只能接近、不能达到，见[热力学第三定律](lesson:physics.thermal-physics.third-law)。

2019 年起，开尔文改由:term[玻尔兹曼常量]{id="physics.thermal-physics.boltzmann-constant"}（Boltzmann constant）定义。

## 几何图像

:::anim{component="function-plot"}
range: { x: [-5, 100], y: [373.0, 373.45] }
functions:
  - expr: "373.124 + 0.00296*x + 0*sqrt(x)"
    label: |
      氧气
  - expr: "373.124 + 0.00271*x + 0*sqrt(x)"
    label: |
      氮气
  - expr: "373.124 + 0.00026*x + 0*sqrt(x)"
    label: |
      氢气
  - expr: "373.124 - 0.00008*x + 0*sqrt(x)"
    label: |
      氦气
points:
  - { x: 0, y: 373.124 }
:::

横轴是$p_3$，以$\mathrm{kPa}$为单位，图上写作 x。纵轴是沸水里的读数$T^*$，以$\mathrm K$为单位，图上写作 y。蓝、橙、绿、紫依次是氧、氮、氢、氦，斜率按实际气体估算。

越往左，泡里的气体越稀薄，四条线越靠拢，最后交于圆点。圆点的高度，就是:term[理想气体温标]{id="physics.thermal-physics.ideal-gas-temperature-scale"}下水的沸点。整个纵轴只有$0.45\,\mathrm K$，各种气体的差别其实很小。

## 例题

### 例 1　外推求水的沸点

用充氮气的:term[定容气体温度计]{id="physics.thermal-physics.gas-thermometer"}量 1 标准大气压下水的沸点。两次充气的多少不同：

- ${p_3=80.000\,\mathrm{kPa}}$时，沸水里的压强是$109.340\,\mathrm{kPa}$。
- 放掉一些气体，${p_3=40.000\,\mathrm{kPa}}$时，沸水里的压强是$54.654\,\mathrm{kPa}$。

按:term[理想气体温标]{id="physics.thermal-physics.ideal-gas-temperature-scale"}，沸点是多少？

**为什么想到这么做**：两次的读数不同，说明气体还不够稀薄。读数随$p_3$按直线变，把直线延长到${p_3=0}$即可。

**推导**：两次的$\frac p{p_3}$是

$$
\frac{109.340}{80.000}=1.366\,75,\qquad \frac{54.654}{40.000}=1.366\,35 .
$$

$p_3$减少$40\,\mathrm{kPa}$，这个比值减少$0.000\,40$。再减少$40\,\mathrm{kPa}$就到了${p_3=0}$，比值是$1.365\,95$。所以

$$
T=273.16\,\mathrm K\times1.365\,95\approx373.12\,\mathrm K .
$$

换成摄氏温度是$99.97\,^\circ\mathrm C$，不正好是 100：沸点现在是量出来的，不是规定的。只用${p_3=80.000\,\mathrm{kPa}}$的那一次，会得到$373.34\,\mathrm K$，偏高约$0.2\,\mathrm K$。外推去掉的，就是这一点偏差。
