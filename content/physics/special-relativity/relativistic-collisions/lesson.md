---
id: physics.special-relativity.relativistic-collisions
title: |
  相对论碰撞与衰变
goal: |
  会用四维动量守恒和不变质量分析衰变和碰撞，并求产生新粒子的阈能。
prerequisites: [physics.special-relativity.four-momentum]
minutes: 49
summary: |
  不变质量在各惯性系相同，用它算衰变产物的能量和反应的阈能。
status: reviewed
---

## 这一节要回答的问题

要造出一个质子和一个反质子（antiproton），它们静止时的能量合起来约$1.88\,\mathrm{GeV}$。二十世纪五十年代，伯克利（Berkeley）建成一台加速器（accelerator），设计时就想用它造出反质子。它却要把质子加速到约$6\,\mathrm{GeV}$，再打在静止的靶上。

为什么要多出这么多？多出来的能量到哪里去了？

粒子衰变时，也有一件怪事。一批$\pi^+$介子（positive pion）停下来，各自衰变，放出的缪子（muon）能量却个个相同。为什么这么整齐？

## 讲解

### 不变质量

[四维速度与四维动量](lesson:physics.special-relativity.four-momentum)例 2 里，两个质量为$m$的小球迎面相撞，粘成一个物体，质量是$2.5m$。换到另一个:term[惯性系]{id="physics.special-relativity.inertial-frame"}（inertial frame），能量变了，动量也变了，这个$2.5m$却不变。

其实不必等它们粘住。碰撞以前，把两个球的:term[四维动量]{id="physics.special-relativity.four-momentum"}（four-momentum）加起来，也能得到同一个$2.5m$。

一个质点的四维动量满足${P\cdot P=m^2c^2}$。对一组粒子，就先求和，再看这个和的「长度」。

::anchor{id="def-invariant-mass"}
一组粒子的四维动量之和是${P=\sum_iP_i}$。由${P\cdot P=M^2c^2}$、${M\ge0}$定出的$M$，叫作这组粒子的:term[不变质量]{id="physics.special-relativity.invariant-mass"}（invariant mass）。用总能量和总动量写，就是${Mc^2=\sqrt{E_{\text{总}}^2-p_{\text{总}}^2c^2}}$。

读法：把一组粒子当成一个整体，问这个整体有多重。

根号里不会是负数。每个粒子的能量都不小于自己的动量乘$c$，加起来仍然这样。

为什么这样定义：

- $P\cdot P$是:term[洛伦兹标量]{id="physics.special-relativity.lorentz-scalar"}（Lorentz scalar），所以$M$在每个惯性系里都一样。
- 四维动量守恒，反应前后$P$不变，$M$也就不变。
- 只有一个粒子时，$M$就是它的质量。一个物体整体静止时，$Mc^2$是它的总能量，这正是[质能关系](lesson:physics.special-relativity.mass-energy)里物体的质量。

边界情况：$M$一般不等于各粒子的质量之和。两个光子的质量都是零，它们的不变质量却可以不是零，见第 1 题。

::anchor{id="def-zero-momentum-frame"}
一组粒子总动量为零的惯性系，叫作这组粒子的:term[零动量系]{id="physics.special-relativity.zero-momentum-frame"}（zero-momentum frame），也常叫质心系（center-of-mass frame）。它相对实验室的速度是${\vb v=\frac{\vb p_{\text{总}}c^2}{E_{\text{总}}}}$。

读法：跟着这组粒子的整体一起走，看到的就是零动量系。

为什么是这个速度：把总四维动量$P$当成一个质量为$M$的粒子的四维动量。由:term[能量-动量关系]{id="physics.special-relativity.energy-momentum-relation"}（energy–momentum relation）那条定理，这个「粒子」的速度是${\vb u=\frac{\vb pc^2}E}$，也就是上面的$\vb v$。在随它运动的惯性系里，总动量为零。

为什么要用它：在零动量系里，总能量正好是$Mc^2$。碰撞能用来产生新粒子的能量，最多就是这么多。

牛顿力学的:term[质心系]{id="physics.newtonian-mechanics.center-of-mass-frame"}里，总动量也是零，见[质心系](lesson:physics.newtonian-mechanics.center-of-mass-frame)。速度都很低时，两者就是一回事。速度大了，按总动量为零来定。

边界情况：$P$是:term[类时]{id="physics.special-relativity.timelike"}（timelike）的，零动量系才存在。只要有一个粒子有质量，或者有几个光子、方向不全相同，$P$就是类时的。单个光子没有零动量系。

::anchor{id="thm-invariant-mass-bound"}
定理（不变质量不小于质量之和）：一组有质量的粒子，${M\ge\sum_im_i}$。等号当且仅当所有粒子的速度相同时成立。

读法：合起来的质量，不会比各自的质量加起来小。大家谁也不相对谁运动时，才正好相等。

:::proof
**证明**：在零动量系里，第$i$个粒子的能量是$\gamma_i'm_ic^2$，其中${\gamma_i'\ge1}$。所以

$$
Mc^2=\sum_i\gamma_i'm_ic^2\ge\sum_im_ic^2 .
$$

等号当且仅当每个${\gamma_i'=1}$，也就是所有粒子在零动量系里都静止。这就是说，它们的速度相同。
:::

### 两体衰变

现在看$\pi^+$介子。它衰变成一个缪子和一个中微子（neutrino），产物只有两个。

::anchor{id="thm-two-body-decay"}
定理（两体衰变）：静止的粒子 A（质量$M$）衰变（decay）成两个粒子 B、C（质量$m_B$、$m_C$），${M>m_B+m_C}$。那么 B 的能量是${E_B=\frac{(M^2+m_B^2-m_C^2)c^2}{2M}}$，把$m_B$、$m_C$对调就是 C 的能量。两个产物的动量大小相等、方向相反。

读法：三个质量一定，两个产物各分到多少能量就定死了。能变的只有飞出的方向。

:::proof
**证明**：由:term[四维动量]{id="physics.special-relativity.four-momentum"}守恒，${P_C=P_A-P_B}$。两边和自己作内积：

$$
m_C^2c^2=M^2c^2-2P_A\cdot P_B+m_B^2c^2 .
$$

A 静止，${P_A=(Mc,0,0,0)}$，所以${P_A\cdot P_B=ME_B}$。代入，解出$E_B$。

A 的动量为零，所以 B、C 的动量大小相等、方向相反。
:::

这就回答了开头的第二个问题。缪子的能量只由三个质量决定，每次衰变都一样，例 1 算出它是多少。

边界情况：${M<m_B+m_C}$时，由:term[不变质量]{id="physics.special-relativity.invariant-mass"}不小于质量之和的定理，衰变不会发生。例如中子比质子重，所以自由的质子不会变成中子加别的粒子。

A 自己也在运动时，产物的能量就不再只有一个值。设 A 在实验室里以速度$v$运动。

在 A 的静止系里，B 的动量大小是$p^*$，动量的端点落在一个球面上。换到实验室，球面沿运动方向拉长到$\gamma$倍，又整体前移。画在平面上，它是一个椭圆，见几何图像。

### 阈能

开头的质子打在静止的靶上，要造出新粒子，能量得够大。刚好够的那个能量，有一个名字。

::anchor{id="def-threshold-energy"}
粒子 a 打在静止的粒子 b 上，产生指定的一组粒子，a 至少要有的能量叫作这个反应的:term[阈能]{id="physics.special-relativity.threshold-energy"}（threshold energy）。

读法：阈能是反应的门槛。能量不到，打多少次也没有。

为什么要有这个名字：设计加速器时，先要知道把粒子加速到多大的能量才够用。

边界情况：这里说的是 a 的总能量，包括它静止时的$m_ac^2$。有的书给的是阈动能，要小一个$m_ac^2$。

::anchor{id="thm-threshold"}
定理（阈能）：质量为$m_a$的粒子 a 打在静止的、质量为$m_b$的粒子 b 上，${m_b>0}$。产物都有质量，质量之和是$M_f$，${M_f\ge m_a+m_b}$。那么这个反应的阈能是${E_a=\frac{(M_f^2-m_a^2-m_b^2)c^2}{2m_b}}$。

读法：产物越重，门槛越高，而且按产物质量之和的平方往上涨，不是按一次方。

:::proof
**证明**：反应前，总:term[四维动量]{id="physics.special-relativity.four-momentum"}是${P=P_a+P_b}$。b 静止，所以${P_a\cdot P_b=m_bE_a}$，

$$
P\cdot P=m_a^2c^2+m_b^2c^2+2m_bE_a .
$$

反应后，这组粒子的:term[不变质量]{id="physics.special-relativity.invariant-mass"}不小于$M_f$。不变质量在反应前后相同，所以

$$
m_a^2c^2+m_b^2c^2+2m_bE_a\ge M_f^2c^2 ,
$$

解出$E_a$的下限。

$E_a$正好等于下限时，不变质量等于$M_f$。让产物在:term[零动量系]{id="physics.special-relativity.zero-momentum-frame"}里都静止，能量和动量都对得上。这时在实验室里，它们以同一个速度一起飞走。所以这个下限达得到。
:::

门槛为什么比新粒子静止时的能量高：打来的粒子带着动量。动量必须守恒，产物就不能都停在实验室里。总有一部分能量，变成它们一起飞走的动能。

边界情况：

- ${M_f<m_a+m_b}$时，产物比反应物轻，反应本来就放出能量。这时没有门槛，定理的式子不能用。
- 能量够了，反应也不一定发生。:term[电荷守恒]{id="physics.electromagnetism.charge-conservation"}（conservation of charge）这些别的规律也要满足。

改成两束粒子迎面对撞，情形就不同了，见例 2 和第 7 题。

## 几何图像

:::anim{component="function-plot"}
range: { x: [-1.5, 6], y: [-2.25, 2.25] }
functions:
  - expr: "sqrt(1 - ((x - b/(0.6*sqrt(1 - b^2)))*sqrt(1 - b^2))^2)"
    label: |
      产物动量的端点（上半）
  - expr: "-sqrt(1 - ((x - b/(0.6*sqrt(1 - b^2)))*sqrt(1 - b^2))^2)"
    label: |
      产物动量的端点（下半）
  - expr: "x*0.6*sqrt(1 - b^2)/sqrt(b^2 - 0.36)"
    label: |
      最大飞出角
points:
  - { x: "0", y: "0" }
sliders:
  - name: b
    min: 0
    max: 0.9
    step: 0.01
    default: 0.75
    label: |
      母粒子的速度$v/c$
:::

图上是衰变产物 B 在实验室里的动量$(p_x,p_y)$，母粒子沿横轴向右运动。单位是$p^*$，也就是 B 在母粒子静止系里的动量大小。在那里，B 的速率取$0.6c$。

母粒子静止时，端点画出单位圆，B 可以朝任何方向飞。母粒子越快，椭圆越往前移，也越长。

速度超过$0.6c$以后，原点落到椭圆外面，所有的 B 都朝前飞。飞出方向和运动方向的夹角，不超过那条切线给出的最大值。

## 例题

### 例 1　$\pi^+$介子衰变出的缪子

静止的$\pi^+$介子衰变：${\pi^+\to\mu^++\nu_\mu}$。已知${m_\pi c^2=139.570\,\mathrm{MeV}}$，${m_\mu c^2=105.658\,\mathrm{MeV}}$，中微子的质量可以当作零。求缪子的能量、动能、动量和速率。

**为什么想到这么做**：这是两体衰变，直接用定理。中微子当作:term[无质量粒子]{id="physics.special-relativity.massless-particle"}（massless particle），它的能量等于动量乘$c$。

**推导**：缪子的能量是

$$
E_\mu=\frac{(m_\pi^2+m_\mu^2)c^2}{2m_\pi}=\frac{139.570^2+105.658^2}{2\times139.570}\,\mathrm{MeV}\approx109.778\,\mathrm{MeV} .
$$

动能是${E_\mu-m_\mu c^2\approx4.120\,\mathrm{MeV}}$。

剩下的能量归中微子。两个产物的动量大小相等，所以

$$
p_\mu c=p_\nu c=E_\nu=m_\pi c^2-E_\mu\approx29.79\,\mathrm{MeV} .
$$

缪子的速率是${u=\frac{p_\mu c}{E_\mu}c\approx0.271c}$。

每个这样产生的缪子，动能都是$4.120\,\mathrm{MeV}$，在同一种材料里走的路也就几乎一样长。1947 年，鲍威尔（Cecil Powell）等人在照相乳胶里看到的正是这样。他们由此推断，除了缪子，只有一个看不见的粒子飞走了。

### 例 2　产生反质子的阈能

质子打在静止的质子上，产生一对质子和反质子：${\mathrm p+\mathrm p\to\mathrm p+\mathrm p+\mathrm p+\bar{\mathrm p}}$。求入射质子的:term[阈能]{id="physics.special-relativity.threshold-energy"}和对应的动能。如果改成两束质子以相同的速率迎面对撞，每个质子至少要多大的动能？

**为什么想到这么做**：反质子和质子一样重，产物是四个质量为$m_p$的粒子。所以${M_f=4m_p}$，代入阈能定理。对撞时两个质子的动量抵消，实验室就是:term[零动量系]{id="physics.special-relativity.zero-momentum-frame"}，产物可以全部静止。

**推导**：打静止的质子时，

$$
E_a=\frac{(16-1-1)m_p^2c^2}{2m_p}=7m_pc^2 .
$$

动能是${6m_pc^2\approx6\times938.3\,\mathrm{MeV}\approx5.63\,\mathrm{GeV}}$。

迎面对撞时，设每个质子的动能是$K$，产物全部静止就行：

$$
2(m_pc^2+K)=4m_pc^2 ,\qquad K=m_pc^2\approx0.94\,\mathrm{GeV} .
$$

开头的问题也有了答案。入射的动能是$6m_pc^2$，其中$2m_pc^2$变成新的一对粒子，约$1.88\,\mathrm{GeV}$。另外的$4m_pc^2$，成了四个粒子一起往前飞的动能。

伯克利的那台质子同步加速器（proton synchrotron）叫 Bevatron，就是按这个阈能设计的。1955 年，张伯伦（Owen Chamberlain）、塞格雷（Emilio Segrè）等人用它的质子打铜靶，找到了反质子。两人因此获得 1959 年的诺贝尔物理学奖。

## 常见误区

- 「:term[不变质量]{id="physics.special-relativity.invariant-mass"}等于各粒子的质量之和。」它一般更大，多出的部分来自粒子在:term[零动量系]{id="physics.special-relativity.zero-momentum-frame"}里的动能。各粒子速度都相同时，两者才相等。
- 「两个光子都没有质量，它们合起来也没有质量。」两个方向不同的光子，不变质量不为零。静止的$\pi^0$介子（neutral pion）衰变成两个光子，这两个光子的不变质量就是$\pi^0$的质量。
- 「产生一对新粒子，只要提供它们静止时的能量就够了。」打静止靶时，还要满足动量守恒，产物必须带着动能飞走。例 2 里要的动能，是新粒子静止时能量的 3 倍。
- 「单个光子在真空里能变成一对正负电子。」单个光子的不变质量是零，一对正负电子的不变质量却至少是$2m_e$，对不上。旁边要有原子核之类的第三者，分担动量。
