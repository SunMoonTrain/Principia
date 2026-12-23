---
id: physics.thermal-physics.internal-energy
title: |
  内能与热量
goal: |
  会用绝热过程中外界做的功定义内能，并区分做功和传热这两种改变内能的方式。
prerequisites: [physics.thermal-physics.quasi-static-processes]
minutes: 35
summary: |
  内能是状态函数，做功和传热都能改变它。
status: reviewed
---

## 这一节要回答的问题

搓手会热，烤火也会热，这两种办法是一回事吗？说一杯热水「含有」多少热，有没有意义？

## 讲解

### 做功和传热

焦耳（James Prescott Joule）用下落的重物带动叶轮，搅动隔热容器里的水，水的:term[温度]{id="physics.thermal-physics.temperature"}（temperature）升高了。给水里的电阻丝通电，或者用火加热，水也能升到同样的温度。

他还量了两种办法怎样折算。让$1\,\mathrm g$水升温$1\,\mathrm K$，大约要 1 卡（calorie）的热。焦耳测得，做约$4.15\,\mathrm J$的功（work），效果和加热 1 卡相同。现在常用的规定是${1\,\mathrm{cal}=4.184\,\mathrm J}$，课本常写$4.18\,\mathrm J$。

::anchor{id="def-adiabatic-process"}
如果隔着一层壁，外界（surroundings）只能靠做功（推活塞、搅拌、通电）改变系统（system）的状态，这层壁叫作:term[绝热壁]{id="physics.thermal-physics.adiabatic-wall"}（adiabatic wall）。被绝热壁包着的系统经历的过程，叫作:term[绝热过程]{id="physics.thermal-physics.adiabatic-process"}（adiabatic process）。

读法：外面再冷再热，也影响不到绝热壁里面。要改变里面，只剩做功一条路。保温瓶的真空夹层近似是绝热壁。

为什么这样定义：冷热的影响进不来，做功的效果才能单独看。

边界情况：绝热过程不要求缓慢。焦耳搅拌水时水流翻滚，就不是:term[准静态过程]{id="physics.thermal-physics.quasi-static-process"}（quasi-static process）。准静态的绝热过程见[绝热过程](lesson:physics.thermal-physics.adiabatic-processes)。

::anchor{id="thm-adiabatic-work"}
实验事实：系统整体不动时，绝热过程中外界对系统做的功只由初、末两个:term[平衡态]{id="physics.thermal-physics.equilibrium-state"}（equilibrium state）决定，和怎样做功、经过哪些中间状态都无关。实验还表明，同一个系统的任意两个平衡态之间，至少能从其中一个绝热地变到另一个。

读法：绝热地把水从一个状态变到另一个状态，用叶轮搅也好，通电也好，花的功一样多。

### 内能

::anchor{id="def-internal-energy"}
于是可以给每个:term[平衡态]{id="physics.thermal-physics.equilibrium-state"}配一个数$U$：系统整体不动、经:term[绝热过程]{id="physics.thermal-physics.adiabatic-process"}从状态 1 变到状态 2 时，外界做的功等于${U_2-U_1}$。这个$U$叫作系统的:term[内能]{id="physics.thermal-physics.internal-energy"}（internal energy）。

读法：内能是系统内部存着的能量。系统整体不动时，绝热地对它做多少功，它就多存多少。

从分子看，内能是这几份的总和：

- 分子无规则运动的动能（kinetic energy）。
- 分子之间的势能，叫作分子势能（intermolecular potential energy）。
- 分子内部原子之间的势能，见[能量均分定理](lesson:physics.thermal-physics.equipartition)。

系统整体运动的动能不算在内，:term[静能]{id="physics.special-relativity.rest-energy"}（rest energy）也不算。

为什么这样定义：外界做的功只看两头，$U$才定得下来。重力做功只看高低，才有重力势能（gravitational potential energy），是同一个道理。$U$只定到差一个常数，有意义的是$\Delta U$。

边界情况：端着一杯水快走，或者把它举高，手也做了功。这份功变成了水整体的动能或重力势能，内能并没有变。

本领域的$U$只表示内能，不是牛顿力学${E=K+U}$里的势能。

::anchor{id="def-state-function"}
像$U$这样由平衡态的:term[状态参量]{id="physics.thermal-physics.state-variable"}（state variable）唯一确定的量，叫作:term[状态函数]{id="physics.thermal-physics.state-function"}（state function）。$p$、$V$、$T$也是状态函数。

读法：系统现在处在什么状态，它就是多少，和怎样来到这个状态无关。

为什么这样定义：它的改变量只看初、末状态，算起来方便。

反例：功不是状态函数。[准静态过程与气体的功](lesson:physics.thermal-physics.quasi-static-processes)例 1 的两条路线，始末状态相同，功却不同。

### 热量

::anchor{id="def-heat"}
:term[温度]{id="physics.thermal-physics.temperature"}不同的两个系统，只要没被:term[绝热壁]{id="physics.thermal-physics.adiabatic-wall"}隔开，即使不做功，:term[内能]{id="physics.thermal-physics.internal-energy"}也会从温度高的一方转到低的一方。这样转移的能量叫作:term[热量]{id="physics.thermal-physics.heat"}（heat），记作$Q$，系统吸热时${Q>0}$。热量在直接接触的物体之间或物体内部由高温处传到低温处，物质本身并不流动，这种方式叫作:term[热传导]{id="physics.thermal-physics.heat-conduction"}（heat conduction）。

读法：热量说的是转移了多少能量，不是存着多少能量。

铁勺的柄在热汤里变烫，靠的就是热传导。传热还有两种方式。一种是对流（convection），靠液体、气体的流动把热量带走。另一种是:term[热辐射]{id="physics.thermal-physics.thermal-radiation"}（thermal radiation）。

为什么这样定义：传热靠温度差，做功靠力推着物体移动，两者要分开记账。热传导单独起名，是因为以后要讲导热的快慢。

边界情况：热辐射隔着真空也能传。保温瓶的真空夹层挡住的是热传导和对流。

能量不会凭空多出来。所以不做功时，整体不动的系统吸收多少热量，内能就增加多少。

现在可以回答开头的问题。搓手靠做功，烤火靠传热，是两种不同的办法。它们都使手的内能增加，只看结果，分不出用的是哪一种。

说一杯热水「含有」多少热，就没有意义。它可能是火烧热的，也可能一点热量也没有吸收，全靠搅拌变热。水的状态一样，内能也一样，和它是怎样变热的无关。

[势能与机械能守恒](lesson:physics.newtonian-mechanics.potential-energy#thm-mechanical-energy)里说，摩擦力做负功，机械能（mechanical energy）减少，变成了内能。那里的内能就是这里定义的。既做功又传热时内能怎样变，见[热力学第一定律](lesson:physics.thermal-physics.first-law)。

## 几何图像

![左右两幅图。左图：隔热容器里装着水，盖子也隔热；容器外的重物下落，绳子绕过滑轮带动一根竖直的轴转动，轴下端的叶轮在水里搅拌；绿色箭头沿着轴指向容器，表示外界对水做功，水温从 T₁ 升到 T₂。右图：同样多的水装在盖着盖子的锅里，锅放在火焰上，蓝色箭头从火焰指向锅底，表示传热，水温也从 T₁ 升到 T₂](work-and-heat.svg)

左边重物下落，带动叶轮搅拌隔热容器里的水，只做功。右边是同样多的水，放在火上加热，只传热。两边的水都从$T_1$升到$T_2$，末态相同，:term[内能]{id="physics.thermal-physics.internal-energy"}的增加也相同。

## 例题

### 例 1　焦耳实验的数

两个各$10.0\,\mathrm{kg}$的重物匀速下落$1.50\,\mathrm m$，带动叶轮搅拌隔热容器里$4.00\,\mathrm{kg}$的水。这样重复 20 次。绳和滑轮的摩擦、容器和叶轮吸收的能量都不计，取${g=9.8\,\mathrm{m/s^2}}$。

水温升高多少？不搅拌、只用火加热，要让水升温同样多，水要吸收多少:term[热量]{id="physics.thermal-physics.heat"}？

**为什么想到这么做**：容器隔热，外界做的功等于水的:term[内能]{id="physics.thermal-physics.internal-energy"}的增加。不做功时，吸收的热量也等于内能的增加。水的内能增加同样多，升温就一样，不管靠做功还是传热。所以可以先把功折成卡，再用「1 卡让$1\,\mathrm g$水升温约$1\,\mathrm K$」来算。

**推导**：重物匀速下落，绳子的拉力等于重物的重力。绳子每放下$h$，就对叶轮做功$mgh$。两个重物各下落 20 次，绳子共做功

$$
20\times2mgh=40\times10.0\times9.8\times1.50\,\mathrm J=5880\,\mathrm J .
$$

水的内能就增加$5880\,\mathrm J$。只用火加热时，水要吸收同样多的热量，合

$$
\frac{5880}{4.184}\,\mathrm{cal}\approx1405\,\mathrm{cal} .
$$

1 卡让$1\,\mathrm g$水升温约$1\,\mathrm K$，所以$4000\,\mathrm g$水升温

$$
\Delta T\approx\frac{1405}{4000}\,\mathrm K\approx0.351\,\mathrm K .
$$

两个重物各落了 30 米，水才热了约三分之一度。升温这样小，焦耳要用很精密的温度计才测得出来。

## 常见误区

- 「热是物体里含有的一种物质，传热就是它从热的物体流到冷的物体。」焦耳的叶轮只靠做功，就能让水一直变热。物体里含有的物质不会这样越搅越多。传热转移的是能量，它和做功一样，改变的都是:term[内能]{id="physics.thermal-physics.internal-energy"}。
- 「棉衣能保暖，是因为它会产生:term[热量]{id="physics.thermal-physics.heat"}。」棉衣自己并不产生热量。纤维之间困住了许多空气，空气导热很差，又不容易流动形成对流。身体向外传热就慢了。
