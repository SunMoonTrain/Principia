---
id: physics.thermal-physics.second-law
title: |
  热力学第二定律
goal: |
  会叙述开尔文表述和克劳修斯表述并证明它们等价，并用它们判断一个过程是否可逆。
prerequisites: [physics.thermal-physics.heat-engines]
minutes: 41
summary: |
  开尔文表述与克劳修斯表述等价；摩擦生热和有限温差传热不可逆。
status: reviewed
---

## 这一节要回答的问题

地板上有一只静止的木箱。它自己动了起来，越滑越快，箱底和地板同时变凉了一点。谁都看得出，这是把录像倒着放。

可是照能量守恒（conservation of energy）查账，一点毛病也没有。木箱多出来的动能（kinetic energy），正好是变凉的地方少掉的能量。那么是哪一条规律不准它发生？别的过程能不能倒回去，又该怎样判断？

## 讲解

### 开尔文表述

:term[热机]{id="physics.thermal-physics.heat-engine"}（heat engine）都要向:term[低温热库]{id="physics.thermal-physics.heat-reservoir"}（heat reservoir）放热。:term[理想气体]{id="physics.thermal-physics.ideal-gas"}（ideal gas）在热库里准静态地:term[等温膨胀]{id="physics.thermal-physics.isothermal-process"}（isothermal expansion），倒是把吸的热全部变成了功（work），可是气体胀大了。只靠一个热库，能不能一遍遍地这样做？

::anchor{id="thm-kelvin"}
经验表明，不可能从单一热库吸热，使之完全变成功，而不引起别的变化。这是:term[热力学第二定律]{id="physics.thermal-physics.second-law"}（second law of thermodynamics）的:term[开尔文表述]{id="physics.thermal-physics.kelvin-statement"}（Kelvin statement），也叫开尔文-普朗克表述（Kelvin–Planck statement）。违反它的机器叫作第二类永动机（perpetual motion machine of the second kind）。

读法：只靠一个热库，把吸来的热全部变成功，就一定还要留下别的变化。

边界情况：「而不引起别的变化」少不了。上面的等温膨胀就是例子，气体胀大了，这就是「别的变化」。

为什么单列为定律：:term[热力学第一定律]{id="physics.thermal-physics.first-law"}（first law of thermodynamics）只管能量的收支。它禁止:term[第一类永动机]{id="physics.thermal-physics.perpetual-motion-first-kind"}（perpetual motion machine of the first kind），第二类永动机的收支却是平的，它禁止不了。

[热力学第一定律](lesson:physics.thermal-physics.first-law#def-perpetual-motion)一节说，在:term[循环]{id="physics.thermal-physics.cyclic-process"}（cyclic process）中只从一个热库吸热、全部变成功的机器也造不成。那正是第二类永动机，原因就在这里。

例如，只从海水吸热、全部变成功的船用发动机，就是第二类永动机，造不成。:term[热机效率]{id="physics.thermal-physics.thermal-efficiency"}（thermal efficiency）为 1 的热机也是。所以热机必须向低温热库放热，${Q_{\mathrm L}>0}$，${\eta<1}$。

[绝热过程](lesson:physics.thermal-physics.adiabatic-processes)第 8 题用开尔文表述，证明了两条:term[绝热线]{id="physics.thermal-physics.adiabat"}（adiabat）不能相交。

### 克劳修斯表述

::anchor{id="thm-clausius"}
不可能使:term[热量]{id="physics.thermal-physics.heat"}（heat）从低温物体传到高温物体，而不引起别的变化。这是:term[热力学第二定律]{id="physics.thermal-physics.second-law"}的:term[克劳修斯表述]{id="physics.thermal-physics.clausius-statement"}（Clausius statement）。

读法：热量不会自发地（spontaneously）从冷的地方跑到热的地方。

为什么这样说：热量从高温物体传到低温物体，[内能与热量](lesson:physics.thermal-physics.internal-energy#def-heat)已当实验事实写过。这里说的是，反过来不行。

边界情况：冰箱把热量从冷藏室送到更热的厨房，并不违反它。代价是压缩机（compressor）做功，这就是「别的变化」。

### 两种表述等价

一种说的是功和热，一种说的是冷和热，看上去各说各的。

::anchor{id="thm-equivalence"}
定理：:term[开尔文表述]{id="physics.thermal-physics.kelvin-statement"}和:term[克劳修斯表述]{id="physics.thermal-physics.clausius-statement"}等价。违反其中一种的装置配上普通的:term[热机]{id="physics.thermal-physics.heat-engine"}或:term[制冷机]{id="physics.thermal-physics.refrigerator"}（refrigerator），就能违反另一种。

:::proof
**证明思路**：先设有一台违反克劳修斯表述的装置。每个:term[循环]{id="physics.thermal-physics.cyclic-process"}，它把:term[热量]{id="physics.thermal-physics.heat"}$Q_{\mathrm L}$从:term[低温热库]{id="physics.thermal-physics.heat-reservoir"}送到高温热库，此外什么都不变。

再让一台热机在这两个热库之间工作。它每个循环吸热$Q_{\mathrm H}$、做功$W$。调好它的大小，使它放给低温热库的热也是$Q_{\mathrm L}$。这里$Q_{\mathrm H}$、$Q_{\mathrm L}$都取正值。

合起来，低温热库没有变化。高温热库放出的热是${Q_{\mathrm H}-Q_{\mathrm L}=W}$，全部变成了功，此外没有变化。这违反开尔文表述（左图）。

反过来，设有一台违反开尔文表述的机器。每个循环，它从高温热库吸热$Q$，全部变成功${W=Q}$。

用这份功带动一台制冷机，从低温热库吸热$Q_{\mathrm L}$，向高温热库放热$Q_{\mathrm L}+W$。合起来，外界（surroundings）不做功，高温热库净得到

$$
Q_{\mathrm L}+W-Q=Q_{\mathrm L} .
$$

它来自低温热库，此外没有变化。这违反克劳修斯表述（右图）。
:::

读法：两种表述是同一条定律。谁要是造得出违反其中一种的机器，拿普通的热机或制冷机一搭，另一种也就破了。

### 可逆过程与不可逆过程

气体:term[自由膨胀]{id="physics.thermal-physics.free-expansion"}（free expansion）以后，在原来:term[温度]{id="physics.thermal-physics.temperature"}（temperature）的:term[热库]{id="physics.thermal-physics.heat-reservoir"}里，用活塞能把它压回原状。可是外界做了功，热库多得了热。

没有摩擦（friction）的:term[卡诺循环]{id="physics.thermal-physics.carnot-cycle"}（Carnot cycle）却能倒过来运行。正着、倒着各转一圈，哪里都不留痕迹。

::anchor{id="def-reversible"}
[系统](lesson:physics.thermal-physics.temperature#def-state-variable)（system）经过一个过程以后，如果还能用别的过程使系统和外界都完全复原，原来的过程就叫作:term[可逆过程]{id="physics.thermal-physics.reversible-process"}（reversible process），否则叫作:term[不可逆过程]{id="physics.thermal-physics.irreversible-process"}（irreversible process）。

读法：走过去以后，还有办法走回来，而且哪里都不留痕迹，才叫可逆。

为什么这样定义：只让系统复原并不难，难的是外界也不留痕迹。:term[第二定律]{id="physics.thermal-physics.second-law"}管的正是这一点。

热现象里，可逆过程要满足三条：

- 是:term[准静态过程]{id="physics.thermal-physics.quasi-static-process"}（quasi-static process）。
- 没有摩擦一类的能量耗散（energy dissipation）。
- 不隔着有限的（不趋于零的）温差传热。

没有耗散的单摆（simple pendulum）来回摆，也可逆。它是纯粹的力学运动，不必满足第一条。

边界情况：准静态却不一定可逆。活塞有摩擦时，慢慢推进再拉回，摩擦生的热收不回来（证明见第 5 题）。

光学的光路可逆（principle of reversibility）是另一回事。

::anchor{id="def-reversible-engine"}
整个:term[循环]{id="physics.thermal-physics.cyclic-process"}都是可逆过程的:term[热机]{id="physics.thermal-physics.heat-engine"}，叫作:term[可逆热机]{id="physics.thermal-physics.reversible-engine"}（reversible engine）。

读法：这样的热机转完一圈，留下的变化都抹得掉。

为什么这样定义：可逆热机倒过来就是:term[制冷机]{id="physics.thermal-physics.refrigerator"}，各段的:term[热量]{id="physics.thermal-physics.heat"}和功只改变正负。[卡诺定理与热力学温标](lesson:physics.thermal-physics.carnot-theorem)要用这一点。

为什么能倒过来：取循环中任意一小段。走过它以后，接着走完全程，用复原的过程抹掉一切变化，再走到这一段的起点。

这样绕了一大圈，系统回到了这一段的起点，外界也和走这一段以前一样。所以绕的这一圈，效果就是沿原路把这一段倒走了一遍。

边界情况：没有摩擦的:term[卡诺热机]{id="physics.thermal-physics.carnot-engine"}（Carnot engine）是可逆热机。实际的热机总有一点摩擦、一点温差，都不可逆。

现在用两种表述来判断：

- 滑动摩擦生热不可逆。箱底、地板多出来的:term[内能]{id="physics.thermal-physics.internal-energy"}（internal energy），最后都作为热量传给了周围。要复原，就得从周围这个热库吸热、全部变成功，此外没有变化。这违反:term[开尔文表述]{id="physics.thermal-physics.kelvin-statement"}。
- 隔着有限温差的:term[热传导]{id="physics.thermal-physics.heat-conduction"}（heat conduction）不可逆。要复原，就得把热量从冷的一边送回热的一边，此外没有变化。这违反:term[克劳修斯表述]{id="physics.thermal-physics.clausius-statement"}。
- 自由膨胀不可逆，见例 1。

开头那段倒放的录像，犯的就是第一条。不准它发生的不是能量守恒，是第二定律。[势能与机械能守恒](lesson:physics.newtonian-mechanics.potential-energy)第 8 题说，摩擦生的内能不会自己变回机械能，原因也在这里。

## 几何图像

![左右两幅图，每幅上方是温度为 T_H 的高温热库，下方是温度为 T_L 的低温热库，中间一个虚线框把两台机器框在一起。左图的标题是：违反克劳修斯表述的装置和一台热机。左边的虚线圆是装置，蓝色箭头 Q_L 从低温热库进入装置，再从装置进入高温热库；右边的实线圆是热机，蓝色箭头 Q_H 从高温热库进入热机，绿色箭头 W 向右穿出虚线框，蓝色箭头 Q_L 从热机进入低温热库。右图的标题是：违反开尔文表述的机器和一台制冷机。左边的虚线圆是机器，蓝色箭头 Q 从高温热库进入机器，绿色箭头 W 从机器流向右边的实线圆，那是制冷机；蓝色箭头 Q_L 从低温热库进入制冷机，蓝色箭头 Q_L + W 从制冷机进入高温热库。箭头长短不按比例](kelvin-clausius.svg)

两幅图依次对应证明的两半。左图合起来，只从:term[高温热库]{id="physics.thermal-physics.heat-reservoir"}吸热、全部变成功。右图合起来，把:term[热量]{id="physics.thermal-physics.heat"}从低温热库送到高温热库。蓝色是热量，绿色是功，长短不按比例。

## 例题

### 例 1　自由膨胀不可逆

用:term[开尔文表述]{id="physics.thermal-physics.kelvin-statement"}证明:term[理想气体]{id="physics.thermal-physics.ideal-gas"}的:term[自由膨胀]{id="physics.thermal-physics.free-expansion"}是:term[不可逆过程]{id="physics.thermal-physics.irreversible-process"}。

**为什么想到这么做**：假设它倒得回去，看能不能拼出第二类永动机。

**推导**：自由膨胀中${Q=0}$，${W=0}$，外界毫无变化。假如它可逆，就有一个过程能把气体送回原状，外界仍毫无变化。

自由膨胀时:term[内能]{id="physics.thermal-physics.internal-energy"}不变，理想气体的:term[温度]{id="physics.thermal-physics.temperature"}也就不变（见[热力学第一定律](lesson:physics.thermal-physics.first-law#thm-ideal-gas-energy)）。设温度是$T$。

现在让气体走一圈：

- 从原状出发，在温度为$T$的:term[热库]{id="physics.thermal-physics.heat-reservoir"}里准静态地:term[等温膨胀]{id="physics.thermal-physics.isothermal-process"}，到自由膨胀的那个末态。内能不变，吸的热全部变成了功。
- 再用假设的那个过程回到原状，外界毫无变化。

合起来，这是一个只从一个热库吸热、全部变成功的:term[循环]{id="physics.thermal-physics.cyclic-process"}，此外毫无变化。它违反开尔文表述，所以自由膨胀不可逆。

气体要胀到同样的末态，本来可以慢慢推着活塞走。例如$1\,\mathrm{mol}$气体在$300\,\mathrm K$的热库里胀到两倍体积，能做约$1.73\,\mathrm{kJ}$的功（见[准静态过程与气体的功](lesson:physics.thermal-physics.quasi-static-processes)例 1）。自由膨胀一点功也没做，这个机会就再也找不回来了。
