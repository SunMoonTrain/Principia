---
id: physics.thermal-physics.heat-engines
title: |
  热机与卡诺循环
goal: |
  会计算热机的效率，并求卡诺循环的效率。
prerequisites: [physics.thermal-physics.adiabatic-processes]
minutes: 40
summary: |
  热机效率$\eta=\frac W{Q_{\mathrm H}}$；在$T_{\mathrm H}$、$T_{\mathrm L}$之间的卡诺热机$\eta=1-\frac{T_{\mathrm L}}{T_{\mathrm H}}$。
status: reviewed
---

## 这一节要回答的问题

火力发电厂旁边，常立着几座巨大的冷却塔，塔口冒着白汽。烧燃料放出的:term[热量]{id="physics.thermal-physics.heat"}（heat），只有四成左右变成了电。其余的，大半从这里放掉了。

这么多热白白扔掉，是机器造得不好吗？在两个固定的:term[温度]{id="physics.thermal-physics.temperature"}（temperature）之间工作的机器，造得再好，最多能把几成热变成功（work）？

## 讲解

### 热机与热机效率

蒸汽机（steam engine）里，水从炉火吸热变成蒸汽，推动活塞做功。蒸汽再放热给冷却水，凝结后回到锅炉。炉火和冷却水，可以看成两个:term[热库]{id="physics.thermal-physics.heat-reservoir"}（heat reservoir）。

::anchor{id="def-heat-engine"}
让一种物质重复同一个:term[循环]{id="physics.thermal-physics.cyclic-process"}（cyclic process），每个循环从高温热库吸热、对外做功、向低温热库放热，这样的装置叫作:term[热机]{id="physics.thermal-physics.heat-engine"}（heat engine），这种物质叫作它的:term[工作物质]{id="physics.thermal-physics.working-substance"}（working substance）。

读法：热从高温的一头进，从低温的一头出，中间截下一部分变成功。

为什么这样定义：机器要一直做功，工作物质就得一次次回到原来的状态。

边界情况：:term[理想气体]{id="physics.thermal-physics.ideal-gas"}（ideal gas）准静态地:term[等温膨胀]{id="physics.thermal-physics.isothermal-process"}（isothermal expansion）时，吸的热全部变成了功。可是气体胀大了，没有回到原来的状态。单独一次膨胀不是热机。

一个循环里要记三笔账，$Q_{\mathrm H}$、$Q_{\mathrm L}$都取正值：

- 从:term[温度]{id="physics.thermal-physics.temperature"}为$T_{\mathrm H}$的高温热库吸热$Q_{\mathrm H}$。
- 向温度为$T_{\mathrm L}$的低温热库放热$Q_{\mathrm L}$。
- 对外做净功$W$。

走完一圈，工作物质没有漏进漏出，又回到原来的状态，所以:term[内能]{id="physics.thermal-physics.internal-energy"}（internal energy）不变。由:term[热力学第一定律]{id="physics.thermal-physics.first-law"}（first law of thermodynamics），${W=Q_{\mathrm H}-Q_{\mathrm L}}$。

::anchor{id="def-thermal-efficiency"}
热机一个循环对外做的净功$W$和从高温热库吸收的:term[热量]{id="physics.thermal-physics.heat"}$Q_{\mathrm H}$之比叫作:term[热机效率]{id="physics.thermal-physics.thermal-efficiency"}（thermal efficiency），记作${\eta=\frac W{Q_{\mathrm H}}=1-\frac{Q_{\mathrm L}}{Q_{\mathrm H}}}$。

读法：吸收的热里，有几成变成了功。

为什么这样定义：$Q_{\mathrm H}$要烧燃料得来，$\eta$就是它变成功的比例。

边界情况：

- 吸热、放热时温度可能一直在变，不止对着两个热库（第 5 题）。这时$Q_{\mathrm H}$指一个循环里吸的热的总和，$Q_{\mathrm L}$指放的热的总和。
- ${\eta=1}$要求${Q_{\mathrm L}=0}$。这样的热机从来没有造出过，原因见[热力学第二定律](lesson:physics.thermal-physics.second-law)。

这里的$\eta$不是:term[黏度]{id="physics.thermal-physics.viscosity"}（coefficient of viscosity）。

滑动摩擦力把动能（kinetic energy）变成内能。这些内能不会自己变回动能（[势能与机械能守恒](lesson:physics.newtonian-mechanics.potential-energy)第 8 题）。用上热机，能不能变回来一些，见第 7 题。

### 卡诺循环

1824 年，卡诺（Sadi Carnot）设想了一台理想的:term[热机]{id="physics.thermal-physics.heat-engine"}。只在:term[工作物质]{id="physics.thermal-physics.working-substance"}的:term[温度]{id="physics.thermal-physics.temperature"}和:term[热库]{id="physics.thermal-physics.heat-reservoir"}相同时，它才让两者交换:term[热量]{id="physics.thermal-physics.heat"}。

::anchor{id="def-carnot-cycle"}
由两个准静态的:term[等温过程]{id="physics.thermal-physics.isothermal-process"}（isothermal process）和两个准静态的:term[绝热过程]{id="physics.thermal-physics.adiabatic-process"}（adiabatic process）交替组成的:term[循环]{id="physics.thermal-physics.cyclic-process"}，两个等温过程的温度分别等于两个热库的温度$T_{\mathrm H}$、$T_{\mathrm L}$，叫作:term[卡诺循环]{id="physics.thermal-physics.carnot-cycle"}（Carnot cycle）。按卡诺循环工作的热机叫作:term[卡诺热机]{id="physics.thermal-physics.carnot-engine"}（Carnot engine）。

读法：等温时才和热库交换热量，绝热时只改变自己的温度，好去和另一个热库对上。

拿:term[理想气体]{id="physics.thermal-physics.ideal-gas"}当工作物质。在:term[$p$-$V$图]{id="physics.thermal-physics.pv-diagram"}（p-V diagram）上，四段沿顺时针走，净功是正的（见几何图像）：

- 1→2：等温膨胀，从高温热库吸热$Q_{\mathrm H}$。
- 2→3：绝热膨胀，温度降到$T_{\mathrm L}$。
- 3→4：等温压缩，向低温热库放热$Q_{\mathrm L}$。
- 4→1：绝热压缩，回到状态 1。

为什么这样定义：

- 热量不隔着温差白白流过去。
- 四段都是:term[准静态过程]{id="physics.thermal-physics.quasi-static-process"}（quasi-static process）。没有摩擦（friction）时还能倒过来运行，各段的热量和功只改变正负。

边界情况：准静态过程要慢得不能再慢。真照它造一台机器会怎样，见第 8 题。

::anchor{id="thm-carnot-efficiency"}
定理：设卡诺热机没有摩擦，工作物质是一定量的理想气体，它的:term[定容摩尔热容]{id="physics.thermal-physics.constant-volume-heat-capacity"}（molar heat capacity at constant volume）$C_{V,\mathrm m}$不随温度变，又只做体积变化的功。这时一个循环里${\frac{Q_{\mathrm L}}{Q_{\mathrm H}}=\frac{T_{\mathrm L}}{T_{\mathrm H}}}$，所以:term[热机效率]{id="physics.thermal-physics.thermal-efficiency"}${\eta=1-\frac{T_{\mathrm L}}{T_{\mathrm H}}}$。

:::proof
**证明思路**：理想气体等温时:term[内能]{id="physics.thermal-physics.internal-energy"}不变（见[热力学第一定律](lesson:physics.thermal-physics.first-law#thm-ideal-gas-energy)），吸的热等于对外做的功。记四个状态的体积为$V_1$到$V_4$，由[准静态过程与气体的功](lesson:physics.thermal-physics.quasi-static-processes#thm-gas-work)，

$$
Q_{\mathrm H}=nRT_{\mathrm H}\ln\frac{V_2}{V_1} ,\qquad Q_{\mathrm L}=nRT_{\mathrm L}\ln\frac{V_3}{V_4} .
$$

两段绝热过程中$TV^{\gamma-1}$不变（见[绝热过程](lesson:physics.thermal-physics.adiabatic-processes#thm-adiabatic)），所以

$$
T_{\mathrm H}V_2^{\gamma-1}=T_{\mathrm L}V_3^{\gamma-1} ,\qquad T_{\mathrm H}V_1^{\gamma-1}=T_{\mathrm L}V_4^{\gamma-1} .
$$

两式相除，得${\frac{V_2}{V_1}=\frac{V_3}{V_4}}$。两个对数相等，$Q_{\mathrm L}$和$Q_{\mathrm H}$之比就是$\frac{T_{\mathrm L}}{T_{\mathrm H}}$。
:::

读法：低温热库的温度是高温热库的几成，吸的热就有几成要放掉。

结果里没有$\gamma$，只有两个热库的:term[热力学温度]{id="physics.thermal-physics.thermodynamic-temperature"}（thermodynamic temperature）。摄氏温度（Celsius temperature）不能代进去。

以后会证明，不管工作物质是什么，卡诺热机没有摩擦时热机效率都是$1-\frac{T_{\mathrm L}}{T_{\mathrm H}}$。工作在这两个热库之间的热机，都不会超过它。由它还能规定和物质无关的:term[温标]{id="physics.thermal-physics.temperature-scale"}（temperature scale）。这些都见[卡诺定理与热力学温标](lesson:physics.thermal-physics.carnot-theorem)。

### 制冷机

冰箱靠压缩机（compressor）做功，把冷藏室里的:term[热量]{id="physics.thermal-physics.heat"}搬出来，从背后放掉。

::anchor{id="def-refrigerator"}
外界（surroundings）对:term[工作物质]{id="physics.thermal-physics.working-substance"}做功，使它在每个:term[循环]{id="physics.thermal-physics.cyclic-process"}里从:term[低温热库]{id="physics.thermal-physics.heat-reservoir"}吸收热量$Q_{\mathrm L}$、向高温热库放出热量$Q_{\mathrm H}$，这样的装置叫作:term[制冷机]{id="physics.thermal-physics.refrigerator"}（refrigerator）。外界一个循环做的净功是${-W=|W|}$，比值$\frac{Q_{\mathrm L}}{|W|}$叫作:term[制冷系数]{id="physics.thermal-physics.coefficient-of-performance"}（coefficient of performance）。

读法：外界每做一份功，能从冷的地方搬走几份热。

为什么这样定义：制冷要的是取走的热量，付出的是外界做的功。

边界情况：外界能不能不做功？:term[热力学第二定律]{id="physics.thermal-physics.second-law"}（second law of thermodynamics）说不能：热量不会自发地从低温物体传到高温物体（见[热力学第二定律](lesson:physics.thermal-physics.second-law#thm-clausius)）。所以只靠两个热库，制冷机离不开外界做功。

::anchor{id="thm-carnot-refrigerator"}
定理：把:term[卡诺循环]{id="physics.thermal-physics.carnot-cycle"}倒过来运行，就得到一台制冷机，叫作:term[卡诺制冷机]{id="physics.thermal-physics.carnot-refrigerator"}（Carnot refrigerator）。设它没有摩擦，工作物质是一定量的:term[理想气体]{id="physics.thermal-physics.ideal-gas"}，$C_{V,\mathrm m}$不随:term[温度]{id="physics.thermal-physics.temperature"}变，又只做体积变化的功。这时它的制冷系数${\frac{Q_{\mathrm L}}{|W|}=\frac{T_{\mathrm L}}{T_{\mathrm H}-T_{\mathrm L}}}$。

:::proof
**证明思路**：倒过来运行时，各段的热量和功只改变正负，仍有${\frac{Q_{\mathrm L}}{Q_{\mathrm H}}=\frac{T_{\mathrm L}}{T_{\mathrm H}}}$。代入${|W|=Q_{\mathrm H}-Q_{\mathrm L}}$即得。
:::

读法：每做一份功能搬走几份热，也只由两个热库的温度定。

以后会证明，不管工作物质是什么，卡诺制冷机没有摩擦时，制冷系数都是这个值。

$T_{\mathrm H}$不变时，$T_{\mathrm L}$越接近:term[绝对零度]{id="physics.thermal-physics.absolute-zero"}（absolute zero），制冷系数越小，制冷越费功。

本节的例题和题目里，:term[卡诺热机]{id="physics.thermal-physics.carnot-engine"}、卡诺制冷机都当作没有摩擦。工作物质也都满足上面这些条件。

## 几何图像

![左图是热机：上方是温度为 T_H 的高温热库，下方是温度为 T_L 的低温热库，中间的圆圈是热机。蓝色的 Q_H 从高温热库流进热机，分成两股：绿色的 W 向右流出，是对外做的功；蓝色的 Q_L 向下流进低温热库。右图是制冷机，三个箭头都反了过来：蓝色的 Q_L 从低温热库流进制冷机，绿色箭头从右边流进来，是外界做的功，两者合起来成为蓝色的 Q_H，流进高温热库。箭头的宽度按能量的比例画，Q_H ∶ W ∶ Q_L = 5 ∶ 2 ∶ 3](heat-engine.svg)

左图是:term[热机]{id="physics.thermal-physics.heat-engine"}，:term[热机效率]{id="physics.thermal-physics.thermal-efficiency"}是 40%。右图是:term[制冷机]{id="physics.thermal-physics.refrigerator"}。蓝色箭头是:term[热量]{id="physics.thermal-physics.heat"}，绿色箭头是功，宽度按能量的比例画。

:::anim{component="function-plot"}
range: { x: [0, 9], y: [0, 4.4] }
functions:
  - expr: "4/x + 0*sqrt((x-1)*(2-x))"
    label: |
      1→2 等温膨胀
  - expr: "2*(2/x)^(5/3) + 0*sqrt((x-2)*(2*(4/TL)^1.5-x))"
    label: |
      2→3 绝热膨胀
  - expr: "TL/x + 0*sqrt((x-(4/TL)^1.5)*(2*(4/TL)^1.5-x))"
    label: |
      3→4 等温压缩
  - expr: "4*x^(-5/3) + 0*sqrt((x-1)*((4/TL)^1.5-x))"
    label: |
      4→1 绝热压缩
points:
  - { x: 1, y: 4 }
  - { x: 2, y: 2 }
  - { x: "2*(4/TL)^1.5", y: "TL/(2*(4/TL)^1.5)" }
  - { x: "(4/TL)^1.5", y: "TL/((4/TL)^1.5)" }
sliders:
  - name: TL
    min: 1.5
    max: 3.5
    step: 0.1
    default: 2
    label: |
      低温热库的温度$T_{\mathrm L}$
:::

图上是单原子:term[理想气体]{id="physics.thermal-physics.ideal-gas"}（monatomic ideal gas，${\gamma=\frac53}$）的:term[卡诺循环]{id="physics.thermal-physics.carnot-cycle"}。取${nR=1}$、${T_{\mathrm H}=4}$，任意单位。横轴 x 是体积$V$，纵轴 y 是压强（pressure）$p$。四个圆点从左上角起，沿顺时针依次是状态 1 到 4。

调低$T_{\mathrm L}$，${Q_{\mathrm H}=4\ln2}$不变，围成的面积（净功）变大，热机效率$1-\frac{T_{\mathrm L}}4$变高。

## 例题

### 例 1　卡诺热机的功

:term[卡诺热机]{id="physics.thermal-physics.carnot-engine"}在$800\,\mathrm K$和$300\,\mathrm K$的两个:term[热库]{id="physics.thermal-physics.heat-reservoir"}之间工作，每个:term[循环]{id="physics.thermal-physics.cyclic-process"}吸热$2000\,\mathrm J$。它的:term[热机效率]{id="physics.thermal-physics.thermal-efficiency"}是多少？做多少功、放多少热？

**为什么想到这么做**：卡诺热机的热机效率只看两个热库的:term[热力学温度]{id="physics.thermal-physics.thermodynamic-temperature"}。有了它，再由${W=\eta Q_{\mathrm H}}$、${Q_{\mathrm L}=Q_{\mathrm H}-W}$求功和:term[热量]{id="physics.thermal-physics.heat"}。

**推导**：热机效率是

$$
\eta=1-\frac{300}{800}=0.625 .
$$

每个循环做的功、放的热依次是

$$
W=0.625\times2000\,\mathrm J=1250\,\mathrm J ,\qquad Q_{\mathrm L}=2000\,\mathrm J-1250\,\mathrm J=750\,\mathrm J .
$$

每吸收 8 份热，5 份变成功，3 份放掉。

火力发电厂的蒸汽约$800\,\mathrm K$，冷却水约$300\,\mathrm K$，差不多就是这两个:term[温度]{id="physics.thermal-physics.temperature"}。照:term[卡诺循环]{id="physics.thermal-physics.carnot-cycle"}造，没有摩擦也不漏热，热机效率也只有六成多。在这两个热库之间，别的:term[热机]{id="physics.thermal-physics.heat-engine"}不会比它更高（见[卡诺定理与热力学温标](lesson:physics.thermal-physics.carnot-theorem)）。

开头的问题就有了答案：放掉将近四成的热，再好的机器也免不了。实际的电厂热机效率约 40%，放掉约六成。多放掉的那两成，才是和理想机器的差距，原因之一见第 8 题。

## 常见误区

- 「把摩擦、漏热都减到零，:term[热机效率]{id="physics.thermal-physics.thermal-efficiency"}就能达到 100%。」没有摩擦、不漏热的:term[卡诺热机]{id="physics.thermal-physics.carnot-engine"}，热机效率也只有$1-\frac{T_{\mathrm L}}{T_{\mathrm H}}$。3→4 必须向:term[低温热库]{id="physics.thermal-physics.heat-reservoir"}放热，:term[工作物质]{id="physics.thermal-physics.working-substance"}才回得到原来的状态。
- 「:term[制冷系数]{id="physics.thermal-physics.coefficient-of-performance"}大于 1，说明:term[制冷机]{id="physics.thermal-physics.refrigerator"}凭空多出了能量。」能量照样守恒，${Q_{\mathrm H}=Q_{\mathrm L}+|W|}$。制冷机不只是把功变成:term[热量]{id="physics.thermal-physics.heat"}，还靠做功把热量从低温热库搬到高温热库。搬走的可以比做的功多，冰箱的制冷系数通常就大于 1。
