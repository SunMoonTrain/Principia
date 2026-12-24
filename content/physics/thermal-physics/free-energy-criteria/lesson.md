---
id: physics.thermal-physics.free-energy-criteria
title: |
  自由能判据与最大功
goal: |
  会由熵增原理推出等温等容时亥姆霍兹自由能、等温等压时吉布斯自由能只减不增，并用它们求最大功、判断过程的方向。
prerequisites: [physics.thermal-physics.thermodynamic-potentials]
minutes: 36
summary: |
  等温时$W\le-\Delta F$；不做别的功时，等温等容下$F$、等温等压下$G$只减不增。
status: reviewed
---

## 这一节要回答的问题

把一杯水放进$-10\,^\circ\mathrm C$的冷冻室，放久了，它自己就结成冰。结冰以后，它的:term[熵]{id="physics.thermal-physics.entropy"}（entropy）反而比原来小。:term[熵增原理]{id="physics.thermal-physics.entropy-increase-principle"}（principle of entropy increase）不是说熵不减少吗？

这杯水和冷冻室交换着:term[热量]{id="physics.thermal-physics.heat"}（heat），不是:term[孤立系统]{id="physics.thermal-physics.isolated-system"}（isolated system）。每次都把周围的熵也算一遍，很麻烦。能不能只看水自己的量，就判断它往哪边变？

许多化学反应也在恒定的:term[温度]{id="physics.thermal-physics.temperature"}（temperature）、压强（pressure）下进行。这样的过程，最多能替我们做多少功（work）？

## 讲解

### 最大功

把气缸浸在:term[温度]{id="physics.thermal-physics.temperature"}为$T$的:term[热库]{id="physics.thermal-physics.heat-reservoir"}（heat reservoir）里，缸里的气体膨胀，推着活塞举起重物。先设缸外是真空，不管大气。

气体、热库和重物合起来是一个:term[孤立系统]{id="physics.thermal-physics.isolated-system"}。重物只是被举高，:term[熵]{id="physics.thermal-physics.entropy"}不变，可以用:term[熵增原理]{id="physics.thermal-physics.entropy-increase-principle"}。

::anchor{id="def-isothermal-isobaric"}
本节的系统（system）都整体不动，也不和外界（surroundings）交换物质。说过程「等温」，指系统只和温度为$T$的热库交换:term[热量]{id="physics.thermal-physics.heat"}，始末都是温度为$T$的:term[平衡态]{id="physics.thermal-physics.equilibrium-state"}（equilibrium state），中间不必处在平衡态。说「等压」，指外界的压强一直是$p$，系统始末的压强也都是$p$。

读法：本节的「等温」「等压」只管始末和外界，不管系统中途怎样。

为什么这样定义：下面的推导只用到始末状态和热库的熵变。化学反应中途，各处的温度可以不均匀。推开外界的功只看外界的压强，所以只要求它全程不变，中途系统各处的压强也可以不均匀。

边界情况：这里的「等温」不必是:term[等温过程]{id="physics.thermal-physics.isothermal-process"}（isothermal process）。[准静态过程与气体的功](lesson:physics.thermal-physics.quasi-static-processes)第 6 题（2）里，气体在热库中突然膨胀，算「等温」，却不是:term[准静态过程]{id="physics.thermal-physics.quasi-static-process"}（quasi-static process）。同样，「等压」也不必是:term[等压过程]{id="physics.thermal-physics.isobaric-process"}（isobaric process）。

设系统从热库吸热$Q$、对外做功$W$，系统的熵变是$\Delta S$。热库的熵变是$-\frac QT$。由熵增原理，总熵变

$$
\Delta S_{\text{总}}=\Delta S-\frac QT\ge0 .
$$

由:term[热力学第一定律]{id="physics.thermal-physics.first-law"}（first law of thermodynamics），${Q=\Delta U+W}$，代进去就是${W\le T\Delta S-\Delta U}$。始末温度都是$T$，右边正是$-\Delta(U-TS)$，也就是:term[亥姆霍兹自由能]{id="physics.thermal-physics.helmholtz-free-energy"}（Helmholtz free energy）的减少$-\Delta F$。

::anchor{id="thm-max-work"}
定理（最大功，maximum work）：系统等温地从一个平衡态变到另一个平衡态，对外做的功${W\le-\Delta F}$；过程是:term[可逆过程]{id="physics.thermal-physics.reversible-process"}（reversible process）时取等号，$-\Delta F$就是能得到的最大功。

由熵增原理，可逆时总熵不变，上面的不等号就取等号。

读法：等温时$F$减少多少，最多就能拿出多少功。「自由能」这个名字说的就是这一点。

例如:term[理想气体]{id="physics.thermal-physics.ideal-gas"}（ideal gas）等温地从$V_1$膨胀到$V_2$。这时${\Delta U=0}$，${\Delta S=nR\ln\frac{V_2}{V_1}}$，所以${-\Delta F=nRT\ln\frac{V_2}{V_1}}$。它正是准静态等温膨胀做的功。突然膨胀时，外界得到的功少（上面那道题的（3））。

### 亥姆霍兹自由能判据

::anchor{id="thm-helmholtz-criterion"}
定理（亥姆霍兹自由能判据，Helmholtz free energy criterion）：等温、体积不变、除体积变化的功以外不做别的功时，系统的:term[亥姆霍兹自由能]{id="physics.thermal-physics.helmholtz-free-energy"}只减不增；系统最后到达的:term[平衡态]{id="physics.thermal-physics.equilibrium-state"}，$F$在它能变到的状态里最小。

:::proof
**证明思路**：这时${W=0}$，由最大功的定理，${\Delta F\le0}$。

又有${Q=\Delta U}$，所以:term[总熵变]{id="physics.thermal-physics.entropy"}是${\Delta S-\frac{\Delta U}T=-\frac{\Delta F}T}$。$F$一路减少的过程，总熵一路增加，能自发（spontaneous）进行。

:term[孤立系统]{id="physics.thermal-physics.isolated-system"}最后到达的平衡态，总熵在能变到的状态里最大（见[熵变的计算与熵增原理](lesson:physics.thermal-physics.entropy-increase)）。系统的$F$也就最小。
:::

读法：在这些条件下，$F$像力学里的势能，系统朝$F$减小的方向变。小球受着空气阻力（air resistance），最后停在碗底，那里势能最低，是:term[稳定平衡]{id="physics.newtonian-mechanics.stable-equilibrium"}（stable equilibrium）。系统最后也停在能变到的状态里$F$最小处。

边界情况：外界对系统做别的功时，$F$可以增加，例如给蓄电池（storage battery）充电。

### 吉布斯自由能判据

等温等压时，系统对外做的功分成两份。一份是推开外界的$p\Delta V$。另一份是别的功$W_{\text{其他}}$，如电功。外界的压强一直是$p$，前一份的算法和[准静态过程与气体的功](lesson:physics.thermal-physics.quasi-static-processes)第 6 题（2）一样。

由最大功的定理，${p\Delta V+W_{\text{其他}}\le-\Delta F}$。始末压强都是$p$，所以

$$
W_{\text{其他}}\le-(\Delta F+p\Delta V)=-\Delta(F+pV) .
$$

$F+pV$正是:term[吉布斯自由能]{id="physics.thermal-physics.gibbs-free-energy"}（Gibbs free energy）$G$。

::anchor{id="thm-gibbs-criterion"}
定理（吉布斯自由能判据，Gibbs free energy criterion）：等温等压时，系统除推开外界以外对外做的功${W_{\text{其他}}\le-\Delta G}$，过程是:term[可逆过程]{id="physics.thermal-physics.reversible-process"}时取等号；不做别的功时，$G$只减不增，系统最后到达的:term[平衡态]{id="physics.thermal-physics.equilibrium-state"}，$G$在它能变到的状态里最小。

:::proof
**证明思路**：${W_{\text{其他}}=0}$时${\Delta G\le0}$。这时${Q=\Delta U+p\Delta V=\Delta H}$，:term[总熵变]{id="physics.thermal-physics.entropy"}是$-\frac{\Delta G}T$。总熵只增不减，$G$就只减不增。总熵最大处，就是$G$最小处。
:::

读法：:term[温度]{id="physics.thermal-physics.temperature"}、压强由环境定死、又不做别的功时，要知道往哪边变，只看系统自己的$G$。周围的熵变已经算在里面了。

为什么用$G$：实验里温度比熵容易控制，敞口容器受的压强就是大气压（atmospheric pressure）。冰的熔化（melting）、化学反应，多用$G$判断。

始末温度都是$T$时，${\Delta G=\Delta H-T\Delta S}$。:term[焓]{id="physics.thermal-physics.enthalpy"}（enthalpy）的变化和熵的变化，一起决定方向。

恒温恒压的过程最多能替我们做多少功，也有了答案。推开大气的一份用不上，剩下的最多是$-\Delta G$。燃料电池（fuel cell）靠燃料和氧气的反应发电。把用掉的燃料、氧气也算在系统里，它在一定的温度、压强下，最多能对外做$-\Delta G$的电功。

## 几何图像

:::anim{component="function-plot"}
range: { x: [253, 293], y: [-1500, 1500] }
functions:
  - expr: "-41*(x - 273.15)"
    label: |
      冰
  - expr: "-63*(x - 273.15)"
    label: |
      水
points:
  - { x: 273.15, y: 0 }
:::

1 标准大气压（standard atmosphere）下，每摩尔冰和水的:term[吉布斯自由能]{id="physics.thermal-physics.gibbs-free-energy"}随:term[温度]{id="physics.thermal-physics.temperature"}的变化。横轴写作 x，是温度（$\mathrm K$）。纵轴写作 y，是每摩尔的$G$（$\mathrm J$）。蓝线是冰，橙线是水。

由${\pdvc GTp=-S}$，直线的斜率是每摩尔的:term[熵]{id="physics.thermal-physics.entropy"}的相反数。熵近似当常数，取手册上的值：冰约$41$、水约$63\,\mathrm{J/(mol\cdot K)}$。水的熵大，线更陡。

两者的$G$在$273.15\,\mathrm K$相等（例 1），这个共同的值取作零。熵的零点换一种取法，两条线一起倾斜，交点和谁高谁低都不变。

两线交于圆点。高于$273.15\,\mathrm K$时水的$G$低，冰会熔化。低于它时冰的$G$低，水会结冰。

## 例题

### 例 1　冰和水，哪边稳定

1 标准大气压下，每摩尔冰在$0\,^\circ\mathrm C$熔化时吸热$6.01\,\mathrm{kJ}$。冰变成水时，每摩尔:term[焓]{id="physics.thermal-physics.enthalpy"}的增加$\Delta H$、:term[熵]{id="physics.thermal-physics.entropy"}的增加$\Delta S$，近似认为都不随:term[温度]{id="physics.thermal-physics.temperature"}变。按${0\,^\circ\mathrm C=273.15\,\mathrm K}$换算。

温度依次取$-10\,^\circ\mathrm C$、$0\,^\circ\mathrm C$、$10\,^\circ\mathrm C$。求每摩尔冰变成水的$\Delta G$，判断冰和水哪一边稳定。$-10\,^\circ\mathrm C$的水结冰时，熵少了，这合乎:term[熵增原理]{id="physics.thermal-physics.entropy-increase-principle"}吗？

**为什么想到这么做**：温度、压强都固定，用:term[吉布斯自由能]{id="physics.thermal-physics.gibbs-free-energy"}判断。始末温度相同时${\Delta G=\Delta H-T\Delta S}$，求出$\Delta H$、$\Delta S$就行。

**推导**：压强不变、只做体积变化的功时，吸的:term[热量]{id="physics.thermal-physics.heat"}等于焓的增加（见[热容与焓](lesson:physics.thermal-physics.heat-capacity#def-enthalpy)），所以${\Delta H=6010\,\mathrm J}$。

$0\,^\circ\mathrm C$时冰和水能一直共存。由吉布斯自由能判据，这时${\Delta G=0}$，所以${\Delta S=\frac{6010\,\mathrm J}{273.15\,\mathrm K}\approx22.0\,\mathrm{J/K}}$。于是

$$
\Delta G=\Delta H-T\Delta S=6010\,\mathrm J\times\Bigl(1-\frac T{273.15\,\mathrm K}\Bigr) .
$$

- $-10\,^\circ\mathrm C$时${\Delta G\approx+220\,\mathrm J}$，冰稳定，水会结冰。
- $0\,^\circ\mathrm C$时${\Delta G=0}$，冰和水共存。
- $10\,^\circ\mathrm C$时${\Delta G\approx-220\,\mathrm J}$，冰会熔化。

熔化要吸热，可温度高时$T\Delta S$更大，盖过了$\Delta H$。

再看$-10\,^\circ\mathrm C$的水结冰。每摩尔水的熵减少$22.0\,\mathrm{J/K}$，同时向冷冻室放热约$6010\,\mathrm J$。冷冻室是$263.15\,\mathrm K$，它的熵增加

$$
\frac{6010\,\mathrm J}{263.15\,\mathrm K}\approx22.8\,\mathrm{J/K} .
$$

总熵增加约$0.8\,\mathrm{J/K}$，并不违反熵增原理。这个总熵变正是把$220\,\mathrm J$除以$263.15\,\mathrm K$。所以只看水自己的$G$，就等于替周围也算了账。

## 常见误区

- 「${\Delta G<0}$的过程很快就会发生。」判据只管往哪边变，不管多快。常温常压下，金刚石变成石墨的${\Delta G<0}$，可几乎看不出变化。
- 「等温等压下$G$减少的过程，系统的:term[熵]{id="physics.thermal-physics.entropy"}一定增加。」例 1 中$-10\,^\circ\mathrm C$的水结冰就是反例，$G$减少，水的熵也减少。一定不减少的，是系统和:term[热库]{id="physics.thermal-physics.heat-reservoir"}合起来的总熵。
