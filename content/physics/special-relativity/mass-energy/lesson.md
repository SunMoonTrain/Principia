---
id: physics.special-relativity.mass-energy
title: |
  质能关系
goal: |
  会区分静能、动能和总能量，并用质量亏损计算核反应放出的能量。
prerequisites: [physics.special-relativity.four-momentum]
minutes: 50
summary: |
  静止的物体也有能量$mc^2$；内能改变$\Delta E$，质量就改变$\Delta E/c^2$。
status: reviewed
---

## 这一节要回答的问题

太阳每秒放出约$3.8\times10^{26}\,\mathrm J$的光。光子（photon）的质量是零。可是，单单因为发光，太阳每秒就要变轻四百多万吨。没有质量的光，怎么能让太阳的质量变少？

另一件事也奇怪。质点静止时，能量不是零，而是$mc^2$。它只是一个可以随便挑的零点，还是实实在在、能放出来的能量？

## 讲解

### 静能、动能和总能量

医院里有一种治肿瘤的办法，用的是加速过的质子。质子静止时，能量就有约$938\,\mathrm{MeV}$。加速器又给它约$200\,\mathrm{MeV}$，合起来是约$1138\,\mathrm{MeV}$。前一份不动也有，后一份来自运动，要分开说。

::anchor{id="def-rest-energy"}
质量为$m$的质点静止时的能量${E_0=mc^2}$，叫作它的:term[静能]{id="physics.special-relativity.rest-energy"}（rest energy）。质点的能量${E=\gamma_umc^2}$也叫总能量（total energy）。两者之差${K=E-mc^2=(\gamma_u-1)mc^2}$叫作动能（kinetic energy）。

读法：静能是不动也有的，动能是动起来才多出来的，加在一起就是总能量。

为什么这样定义：速度低时${\gamma_u-1\approx\frac{u^2}{2c^2}}$，所以${K\approx\frac12mu^2}$，正是牛顿力学的动能。$E$里剩下的$mc^2$不随速度变，是质点静止时也有的能量。

知道动能，就能求动量。把${E=K+mc^2}$代进:term[能量-动量关系]{id="physics.special-relativity.energy-momentum-relation"}（energy–momentum relation），得到

$$
pc=\sqrt{(K+mc^2)^2-m^2c^4}=\sqrt{K^2+2Kmc^2} .
$$

边界情况：${u\to c}$时，${K\to\infty}$。要把有质量的质点加速到光速，需要无穷多的能量，所以做不到。

### 质能关系

[四维速度与四维动量](lesson:physics.special-relativity.four-momentum)例 2 里，两个质量为$m$的小球各以$0.6c$迎面相撞，粘在一起。碰撞前，两球的动能共$0.5mc^2$。碰撞后，合成的物体静止，动能没有了。它的质量却是$2.5m$，比两球之和多了$0.5m$。

少了$0.5mc^2$的动能，多了$0.5m$的质量。下面的定理说明，这不是巧合。

::anchor{id="thm-mass-energy"}
定理（:term[质能关系]{id="physics.special-relativity.mass-energy-equivalence"}，mass–energy equivalence）：一个物体在某个:term[惯性系]{id="physics.special-relativity.inertial-frame"}（inertial frame）里静止，它放出能量$\Delta E$以后仍然静止，质量就减少$\frac{\Delta E}{c^2}$。它吸收能量$\Delta E$以后仍然静止，质量就增加$\frac{\Delta E}{c^2}$。这里的能量都在这个惯性系里量。

读法：物体交出多少能量，质量就按$\frac1{c^2}$折算着少多少。得到能量时，质量照样折算着变多。

:::proof
**证明**：设物体的质量是$M$。先看它沿$+x$、$-x$方向各放出一个光子，能量都是$\frac{\Delta E}2$。光子是:term[无质量粒子]{id="physics.special-relativity.massless-particle"}（massless particle），两个光子的:term[四维动量]{id="physics.special-relativity.four-momentum"}（four-momentum）是

$$
\Bigl(\frac{\Delta E}{2c},\ \pm\frac{\Delta E}{2c},\ 0,\ 0\Bigr) .
$$

它们的动量相抵。由四维动量守恒，物体仍然静止，设质量变为$M'$。比较时间分量：

$$
Mc=M'c+\frac{\Delta E}c ,\qquad\text{即}\qquad M-M'=\frac{\Delta E}{c^2} .
$$

放出的能量也可以是别的形式，分成许多份。物体前后都静止，动量守恒就要求放出的东西总动量是零。它们的四维动量之和仍是$\bigl(\frac{\Delta E}c,0,0,0\bigr)$，所以结论相同。

吸收时，这个四维动量加在左边，得到${M'-M=\frac{\Delta E}{c^2}}$。
:::

现在可以回答开头的问题。太阳向四面八方发光，光的动量大致相抵，太阳可以当作一直静止。它每秒少掉的质量是

$$
\frac{3.8\times10^{26}\,\mathrm J}{(3.00\times10^8\,\mathrm{m/s})^2}\approx4.2\times10^9\,\mathrm{kg} ,
$$

也就是四百多万吨。每个光子都没有质量，却带着能量。物体变轻多少，看的是带走了多少能量，不看带走的东西有没有质量。

照这样过一百亿年，太阳也只少掉约万分之七的质量。

所以$mc^2$不是随便挑的零点。质量是量得出来的，质量少了，就有相应的能量放了出来。

边界情况：物体只朝一边发光时，自己会往后退，不再静止。光带走能量$\Delta E$，质量减少得却比$\frac{\Delta E}{c^2}$稍多，多出的那份变成了后退的动能。

反过来看，一个物体整体静止时，它的质量乘以$c^2$，等于它内部的全部能量。算在里面的有：

- 各部分的:term[静能]{id="physics.special-relativity.rest-energy"}。
- 各部分相对运动的动能。
- 它们之间相互作用的能量。

所以物体的质量不是各部分质量的简单相加。日常的东西也是这样，变化有多大，见第 8 题。

1905 年，爱因斯坦（Albert Einstein）发表了一篇只有三页的短文，题目是《物体的惯性同它所含的能量有关吗？》（Ist die Trägheit eines Körpers von seinem Energieinhalt abhängig?）。

他用两束反向的光证明，物体以光的形式放出能量$L$，质量就减少$\frac L{c^2}$。他由此认为，物体的质量是它所含能量的量度。他的证法见第 5 题。

### 结合能与质量亏损

太阳的能量，来自氢核聚成氦核。核里的粒子个数没有变少，只是有的质子变成了中子。质量却少了。少在哪里，要看它们结合得多紧。

::anchor{id="def-nucleon"}
原子核（atomic nucleus）由质子和中子组成，它们统称核子（nucleon）。

为什么要有这个名字：质子和中子的质量相差只有约$0.14\%$。它们在核里都受核力（nuclear force）束缚，而核力几乎不分质子和中子。所以常把它们一并看待。

边界情况：氢-1 的核只有一个质子，没有可以拆开的核子。

::anchor{id="def-binding-energy"}
把一个原子核拆成彼此远离、静止的质子和中子，至少要给它的能量，叫作这个核的:term[结合能]{id="physics.special-relativity.binding-energy"}（binding energy），记作$B$。由:term[质能关系]{id="physics.special-relativity.mass-energy-equivalence"}，核的质量比组成它的核子的质量之和少${\Delta m=\frac B{c^2}}$，这个差叫作:term[质量亏损]{id="physics.special-relativity.mass-defect"}（mass defect）。

读法：核力把核子拉在一起，要拆开就得给能量。结合能是拆开一个核的价钱。核子聚成核的时候，已经把这么多能量放掉了，所以合起来轻一些。

为什么这样定义：结合能不用真的去拆核来量，比较质量就能算出来。拆开前，核静止，能量是$Mc^2$。拆开后，各核子静止，总能量是$\sum m_ic^2$。两者之差就是要补的能量：

$$
B=\sum m_ic^2-Mc^2 .
$$

要比较不同的核结合得多紧，就把它平均到每个核子上（binding energy per nucleon）。这个量是$\frac BA$，$A$是核子数。它在铁、镍附近最大，见几何图像。为什么偏偏是那里，见[称一称原子核](lesson:physics.nuclear-particle-physics.liquid-drop-model#thm-tightest-nucleus)。

边界情况：原子、分子也有结合能。把氢原子拆成质子和电子，要$13.6\,\mathrm{eV}$，只占它的质量对应能量的$10^{-8}$量级。所以化学反应也改变质量，只是改变得太少，天平称不出来。

### 反应能

::anchor{id="def-q-value"}
反应${a+b\to c+d}$前后，${Q=(m_a+m_b-m_c-m_d)c^2}$叫作这个反应的:term[反应能]{id="physics.special-relativity.q-value"}（Q value）。粒子的个数不同时，同样用反应前的质量之和减去反应后的质量之和，再乘$c^2$。

读法：反应前后质量少了多少，折成能量就是$Q$。

为什么这样定义：每个粒子的能量是:term[静能]{id="physics.special-relativity.rest-energy"}加动能。能量守恒要求$\sum(m_ic^2+K_i)$在反应前后相等，所以

$$
\sum K_{\text{后}}-\sum K_{\text{前}}=Q .
$$

- ${Q>0}$的反应放出能量，产物的总动能比反应物的多。
- ${Q<0}$的反应，反应物要先有足够的动能才能发生。

边界情况：放出的能量也可能被光子带走。光子的质量是零，它的能量全算在「动能」那一边。

这种「质量少了多少，就放出多少能量」的算法，有过很多次检验。1932 年，考克饶夫（John Cockcroft）和沃尔顿（Ernest Walton）用加速器（accelerator）加速的质子打锂。锂-7 核变成两个氦核，放出约$17\,\mathrm{MeV}$的能量，和质量差对得上。

2005 年的一个实验更精确。中子被硅、硫的原子核俘获时，会放出γ射线（gamma ray），实验测出它的能量。反应前后的质量差，另外用离子阱（ion trap）测出。两者在$4\times10^{-7}$的精度内相等。

## 几何图像

:::anim{component="function-plot"}
range: { x: [0, 1], y: [0, 3] }
functions:
  - expr: "1/sqrt(1 - x^2) - 1"
    label: |
      相对论：$K=(\gamma_u-1)mc^2$
  - expr: "x^2/2"
    label: |
      牛顿力学：$K=\frac12mu^2$
points:
  - { x: "u", y: "1/sqrt(1 - u^2) - 1" }
sliders:
  - name: u
    min: 0
    max: 0.95
    step: 0.01
    default: 0.5
    label: |
      速度$u/c$
:::

横轴是$\frac uc$，纵轴是动能，以$mc^2$为单位。速度小时，两条曲线几乎重合。速度越接近光速，相对论的动能越往上翘，${u\to c}$时趋于无穷。牛顿力学的动能却停在$\frac12mc^2$。

![平均每个核子的结合能随质量数的变化：铁、镍附近最大，轻核和重核都小](binding-energy.svg)

横轴是核子数$A$（对数刻度），纵轴是平均每个核子的:term[结合能]{id="physics.special-relativity.binding-energy"}。放出能量的反应，是朝曲线的高处走：

- 很轻的核聚成较重的核，叫聚变（fusion）。太阳就靠它发光，见[恒星里的核反应](lesson:physics.astrophysics.stellar-fusion)。
- 很重的核分成两个中等的核，叫裂变（fission）。

产物结合得更紧，质量之和更小，多出的能量就放出来了。为什么可以这样算，见第 6 题。

## 例题

### 例 1　氘核的结合能

氘核（deuteron）由一个质子和一个中子组成。已知${m_pc^2=938.272\,\mathrm{MeV}}$，${m_nc^2=939.565\,\mathrm{MeV}}$，氘核的${m_dc^2=1875.613\,\mathrm{MeV}}$。求氘核的:term[结合能]{id="physics.special-relativity.binding-energy"}，以及:term[质量亏损]{id="physics.special-relativity.mass-defect"}占氘核质量的比例。

**为什么想到这么做**：按定义，结合能就是拆开前后的能量差，也就是质量差乘以$c^2$。三个质量都已经折成$\mathrm{MeV}$，直接相减。

**推导**：

$$
B=(m_p+m_n-m_d)c^2=(938.272+939.565-1875.613)\,\mathrm{MeV}=2.224\,\mathrm{MeV} .
$$

质量亏损只占氘核质量的${\frac{2.224}{1875.613}\approx0.12\%}$。

这个比例看着小，能量却很大。拆开一个氢分子只要约$4.5\,\mathrm{eV}$，拆开一个氘核要的能量，约是它的五十万倍。

反过来，质子俘获一个慢中子，结合成氘核，会放出一个约$2.22\,\mathrm{MeV}$的光子。测它的能量，就能检验:term[质能关系]{id="physics.special-relativity.mass-energy-equivalence"}。

### 例 2　氘氚聚变

氚核（triton）由一个质子、两个中子组成。正在研究的聚变电站，大多打算用氘核和氚核聚变：${\mathrm d+\mathrm t\to{}^4\mathrm{He}+\mathrm n}$。已知${m_tc^2=2808.921\,\mathrm{MeV}}$，氦-4 核的${m_\alpha c^2=3727.379\,\mathrm{MeV}}$，其余质量同例 1。

求这个反应的:term[反应能]{id="physics.special-relativity.q-value"}。再求$1\,\mathrm{kg}$燃料全部反应放出的能量，燃料里氘核、氚核的个数相等。

**为什么想到这么做**：反应能是反应前后的质量差乘以$c^2$。每次反应，放出的能量占燃料能量的比例都一样。所以用这个比例乘上$1\,\mathrm{kg}$燃料的:term[静能]{id="physics.special-relativity.rest-energy"}，就是总量。

**推导**：反应前，两个核的静能共

$$
1875.613\,\mathrm{MeV}+2808.921\,\mathrm{MeV}=4684.534\,\mathrm{MeV} .
$$

减去反应后的，得到反应能：

$$
Q=(4684.534-3727.379-939.565)\,\mathrm{MeV}=17.590\,\mathrm{MeV} .
$$

放出的能量占${\frac{17.590}{4684.534}\approx0.375\%}$。$1\,\mathrm{kg}$燃料的静能是${1\times(3.00\times10^8)^2\,\mathrm J=9.0\times10^{16}\,\mathrm J}$，所以放出约$3.4\times10^{14}\,\mathrm J$。

燃烧$1\,\mathrm{kg}$煤，只放出约$3\times10^7\,\mathrm J$。同样重的燃料，聚变放出的能量是它的一千万倍左右。就算这样，放出来的也只是静能的千分之几。

## 常见误区

- 「只有核反应才改变质量。」化学反应也改变质量，只是变化太小，天平称不出来。
- 「物体的质量等于组成它的各部分的质量之和。」物体的质量还包括内部的动能和相互作用的能量。原子核就比拆开的核子轻。
- 「:term[结合能]{id="physics.special-relativity.binding-energy"}是核里储存着、可以放出来的能量。」结合能是拆开核要付出的能量。平均每个核子的结合能越大，核结合得越紧。聚变、裂变能放出能量，是因为产物的结合能之和变大了。
