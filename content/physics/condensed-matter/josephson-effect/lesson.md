---
id: physics.condensed-matter.josephson-effect
title: |
  约瑟夫森效应
goal: |
  会推出两块超导体之间的电流由相位差决定、加上电压就来回振荡，并用它量电压、量磁场。
prerequisites: [physics.condensed-matter.bcs-theory]
minutes: 115
summary: |
  弱连接的超导体之间，电流看相位差，相位差每秒转$\frac{2eV}h$圈。
status: reviewed
---

## 这一节要回答的问题

两片:term[超导]{id="physics.condensed-matter.superconductivity"}（superconductivity）的铅，中间夹一层氧化铅。氧化铅不导电，厚一两纳米。

1962 年，剑桥大学有个 22 岁的研究生，叫约瑟夫森（Brian Josephson）。他算出一件怪事：两头一点电压也没有，成对的电子照样能从这头流到那头。

巴丁（John Bardeen）不同意。他是:term[BCS 理论]{id="physics.condensed-matter.bcs-theory"}（BCS theory）的第一作者，1956 年得过诺贝尔奖。他在自己的论文里添了一段：电子的配对伸不进绝缘层，所以不会有这样的流动。

这年 9 月，两个人在伦敦的一个会议上当面争了一场。四十来个人在场，没有争出结果。谁对？隔着绝缘层，没有电压，凭什么有电流？

## 讲解

### 一本账：过去了几对

[库珀对与 BCS 理论](lesson:physics.condensed-matter.bcs-theory)的末尾说过，一块:term[超导体]{id="physics.condensed-matter.superconductivity"}（superconductor）里，所有的:term[库珀对]{id="physics.condensed-matter.cooper-pair"}（Cooper pair）共用一个相位。那里写作$\varphi$。这里照:term[伦敦方程]{id="physics.condensed-matter.london-equation"}（London equation）的写法改成$\theta$，好把$\varphi$留给两块之间的差。

只有一块时，$\theta$是多少，什么实验也看不出来。[整个波函数一起转一个角](lesson:physics.quantum-mechanics.wavefunction#def-relative-phase)，等于没有转。现在有两块，左边的相位是$\theta_1$，右边的是$\theta_2$。它们的差看得见吗？

先记一本账。从左边到右边，一共过去了几对，记作$n$。过去 3 对，账就翻在第 3 页。反过来跑过来 2 对，就在第$-2$页。

每一对带着自己那一块的因子$e^{i\theta}$，$N$对就带$e^{iN\theta}$。原来左边有$N_1$对，右边有$N_2$对。翻到第$n$页，左边少了$n$对，右边多了$n$对，合起来的因子是

$$
e^{i(N_1-n)\theta_1}\,e^{i(N_2+n)\theta_2}=e^{i(N_1\theta_1+N_2\theta_2)}\cdot e^{in(\theta_2-\theta_1)} .
$$

前一半每一页都一样，看不出来。后一半是：每往后翻一页，多转一个角${\theta_2-\theta_1}$。

::anchor{id="def-phase-difference"}
两块超导体挨在一起，中间没有磁场。右边一块的相位减去左边一块的，${\varphi=\theta_2-\theta_1}$，叫作两块之间的相位差（phase difference）。两块各有确定的相位，说的就是账本停在很多很多页的叠加里：相邻两页的机会几乎一样，系数差一个因子$e^{i\varphi}$。

读法：$\varphi$不说过去了几对，它说的是页和页之间的步调。

边界情况：两块隔得很远，各自的对数都数清了，账本就停在一页上，$\varphi$谈不上是多少。[个数和相位](lesson:physics.condensed-matter.bcs-theory)要说准一个，就得放松另一个，那一节第 8 题讲过。两块之间有磁场时，定义还要补一项，后面再说。

绝缘层很厚时，账本不会自己翻页。做到一两纳米薄，一对电子就有机会[隧穿](lesson:physics.quantum-mechanics.tunneling)（tunneling）过去，翻到相邻的一页。这件事用一个矩阵元（matrix element）来记，写成$-\frac{E_J}2$，$E_J$是正的，单位是能量。

它有多大，可以由 BCS 理论算，篇幅长，这里不推。结果当年连约瑟夫森自己也吃惊，第 7 题来谈。这里只借用两条：绝缘层每厚一点，它就小很多。相邻的两页，不论是哪两页，它都一样大。

负号也是算出来的，说的是两块步调一致时能量最低。

先只看两页，手算一次。第 0 页的系数是$c_0$，第 1 页的是${c_1=c_0e^{i\varphi}}$，两页的机会一样大。薛定谔方程（Schrödinger equation）说

$$
i\hbar\dv{c_1}t=-\frac{E_J}2c_0,\qquad\text{所以}\quad\dv{c_1}t=\frac{iE_J}{2\hbar}c_0 .
$$

第 1 页的机会每秒变多少？

$$
\dv{|c_1|^2}t=2\Re\Bigl(c_1^*\dv{c_1}t\Bigr)=\frac{E_J}\hbar|c_0|^2\,\Re\bigl(ie^{-i\varphi}\bigr)=\frac{E_J}\hbar|c_0|^2\sin\varphi .
$$

这里没有电压，两页的能量一样，机会也一样大。只因为步调差了一个角，机会就从第 0 页流向第 1 页。

差 0 不流。差$90^\circ$流得最快。差$-90^\circ$，就倒着流。

所以两块之间的相位差是看得见的，它写在电流里。

### 不加电压，也有电流

::anchor{id="thm-josephson-current"}
**定理（约瑟夫森电流）**　设左右两块大的:term[超导体]{id="physics.condensed-matter.superconductivity"}隔着一层薄绝缘层，各有确定的相位（账本铺得很开），两边接着导线，中间没有磁场，温度是绝对零度。又设电子对一次过去一对，账本上相邻两页之间的矩阵元都是$-\frac{E_J}2$，多过去几对不另付能量。没有电压时，由右向左的电流是${I=I_{\mathrm c}\sin\varphi}$，其中${\varphi=\theta_2-\theta_1}$，${I_{\mathrm c}=\frac{2eE_J}\hbar}$。

:::proof
**证明**：每相邻的两页都像上面的第 0、1 页，后一页从前一页得到的机会是每秒$\frac{E_J}\hbar|c_n||c_{n+1}|\sin\varphi$。

两块都很大，账本铺得很开，相邻两页的$|c_n|$几乎一样，$|c_n||c_{n+1}|$全部加起来就是 1。机会每往后流一页，过去的对数就多 1。所以平均每秒过去

$$
\dv{\expval n}t=\frac{E_J}\hbar\sin\varphi
$$

对，方向由左到右。一对的电荷是$-2e$，向右走的负电荷，就是向左的电流，大小是${2e\cdot\frac{E_J}\hbar\sin\varphi}$。两边的导线把少掉的补上，把多出的接走，$\varphi$就可以一直不变。
:::

读法：两块的步调一样，就没有电流。步调错开多少，电流就由它定，最多到$I_{\mathrm c}$。

为什么是正弦？转满一圈，$\varphi$回到原处，电流也得回到原处。所以电流只能是$\varphi$的周期函数，最简单的一种就是正弦。

边界情况：温度不是绝对零度时，$E_J$变小，到了转变温度是 0，正弦还是大致的样子。矩阵元越小，正弦越准。绝缘层薄到电子很容易过去时，一次过去两对、三对也要算，曲线就走样了。

真接上一个电源，让它送出$0.5I_{\mathrm c}$，$\varphi$就自己挪到$30^\circ$停住，电压表仍旧指着 0。要多少电流，$\varphi$就凑多少角。超过$I_{\mathrm c}$，再也没有角凑得出，后面再看那时会怎样。

::anchor{id="def-josephson-junction"}
两块超导体之间隔着一小段弱的连接，两边各有自己的相位，成对的电子过得去，不加电压时的电流由相位差定。这样的装置叫作:term[约瑟夫森结]{id="physics.condensed-matter.josephson-junction"}（Josephson junction）。不加电压时它过得了的最大电流$I_{\mathrm c}$，叫作结的临界电流（critical current）。

边界情况：弱的连接不一定是绝缘层。一小段普通金属，一个很细的颈，都可以。这时电流不一定正好是正弦，可是转一圈仍旧回到原样。反过来，一整根粗的超导线不是结，没有哪一处能让两边的相位忽然差一截。

### 加上电压，反而只在原地来回

现在给:term[约瑟夫森结]{id="physics.condensed-matter.josephson-junction"}加上电压$V$，右边比左边高。一对电子带着$-2e$过去，能量就低了$2eV$。账本的每一页，能量都比前一页低$2eV$。

能量不同，相位就转得不一样快。

::anchor{id="thm-josephson-voltage"}
**定理（电压和相位差）**　设约瑟夫森电流那条定理的条件都满足，只是右边比左边高电压$V$，可以随时间变，也没有落单的电子过去。那么${\dv\varphi t=\frac{2eV}\hbar}$，电流仍是${I=I_{\mathrm c}\sin\varphi}$。

:::proof
**证明**：第$n$页的能量是$-2eVn$，它又和前后两页相连，所以

$$
i\hbar\dv{c_n}t=-2eVn\,c_n-\frac{E_J}2\bigl(c_{n+1}+c_{n-1}\bigr) .
$$

照样取相邻两页差$e^{i\varphi}$的状态，让$\varphi$随时间变。再添一个各页共有的相位$\gamma(t)$，写成${c_n=a\,e^{in\varphi+i\gamma}}$。账本铺得很开，在中间的一大片里，$a$当作和$n$无关。代进去，约掉$c_n$：

$$
-\hbar n\dv\varphi t-\hbar\dv\gamma t=-2eVn-E_J\cos\varphi .
$$

每一页都要成立，含$n$的部分就得自己相等，这就是${\dv\varphi t=\frac{2eV}\hbar}$。剩下的一式定出$\gamma$，它各页一样，看不出来。相邻两页仍旧差$e^{i\varphi}$，所以电流的式子不变。
:::

读法：电压不推着电流往前走，它让相位差转圈。电压越高，转得越快。

$V$恒定时，$\varphi$匀速地转，电流是

$$
I=I_{\mathrm c}\sin\Bigl(\varphi_0+\frac{2eV}\hbar t\Bigr),\qquad f=\frac{2eV}h .
$$

一微伏对应$483.6\,\mathrm{MHz}$。直流的电压，出来的是交流的电流，平均是 0。直流电流表上，成对的电子一点也看不见，只剩落单的电子漏过去的一小点。

拿数来看。$I_{\mathrm c}$是$1\,\mu\mathrm A$，电压也是$1\,\mu\mathrm V$。算下来，每半个来回过去约两千对，接着又回来约两千对，一秒来回四亿八千万次。

不推它，它往前走。推它，它反倒原地打转。[哈密顿正则方程](lesson:physics.analytical-mechanics.hamiltons-equations)第 2 题里，晶体中的电子被恒定的力推着，也是这样来回摆的。那里要紧的是能量随动量一圈一圈地重复，这里是随$\varphi$重复。

边界情况：$V$大到能拆开对子，落单的电子就成群地过去，它们带的是平常的直流。两边都是铅时，这要约$2.7\,\mathrm{mV}$。

证明里假定了绝对零度，也没有落单的电子。真的结里有热，也有漏过去的电子，相位差却照样这样转，变的只是电流有多大。理由留给第 8 题。

::anchor{id="def-josephson-effect"}
两块:term[超导体]{id="physics.condensed-matter.superconductivity"}隔着弱的连接时，不加电压也有由相位差定的直流，最多到$I_{\mathrm c}$。加上恒定的电压$V$，成对的电子就给出频率为$\frac{2eV}h$的交流。这两件事合起来叫作:term[约瑟夫森效应]{id="physics.condensed-matter.josephson-effect"}（Josephson effect），前一件叫直流的，后一件叫交流的。

为什么单独起名：单个的电子也会隧穿，可是它要有电压才成流，电流也不看相位。

现在回到伦敦的那场争论。1963 年 1 月，贝尔实验室的罗厄尔（John Rowell）在锡和铅的结里看到了不加电压的电流。他和安德森（Philip Anderson）一起发表。

巴丁收回了反对。1973 年，约瑟夫森为此得了诺贝尔奖。

巴丁的话有一半是对的。氧化层里没有吸引，$\Delta$在那里确实掉到 0。

可是在铅、锡、铝这些金属里，一对电子摊开几十纳米到几微米，氧化层只厚一两纳米。两个电子一个在这边，一个在那边，步调照样连着。没有吸引，不等于没有成对。

### 结是一只摆

翻页要用能量吗？在相邻两页差$e^{i\varphi}$的状态里，算翻页那一项的平均值。每两页之间，正着翻、倒着翻各给一份：

$$
-\frac{E_J}2\bigl(e^{i\varphi}+e^{-i\varphi}\bigr)=-E_J\cos\varphi .
$$

::anchor{id="thm-josephson-energy"}
**定理（结的能量）**　设[电压和相位差](lesson:physics.condensed-matter.josephson-effect#thm-josephson-voltage)那条定理的条件都满足。那么结里存着能量${E=-E_J\cos\varphi}$，${E_J=\frac{\hbar I_{\mathrm c}}{2e}}$，外面送进来的电功率$IV$全部变成它的增加。

:::proof
**证明**：第一句就是上面的平均值。由${I_{\mathrm c}=\frac{2eE_J}\hbar}$和${\dv\varphi t=\frac{2eV}\hbar}$，

$$
\dv Et=E_J\sin\varphi\,\dv\varphi t=\frac{\hbar I_{\mathrm c}}{2e}\sin\varphi\cdot\frac{2eV}\hbar=IV .
$$
:::

读法：步调一致，能量最低。错开就要付能量，像拧一根弹簧。转过半圈，又一点一点还回来。

这份能量不大。临界电流是$1\,\mu\mathrm A$时，$\frac{E_J}{\kB}$约 24 开。冷到一开上下，临界电流只剩几十分之一微安时，热就能把$\varphi$摇得乱转，电流平均成了 0。

罗厄尔起先什么也没看见。安德森想到了这份能量，说结的电阻要做得小，$I_{\mathrm c}$才大，才压得住噪声。

余弦的能量，读者早就见过。一只摆，从竖直向下偏开$\varphi$角，重力势能就正比于$-\cos\varphi$，重力把它往回扳的力矩正比于$\sin\varphi$。

结还缺一样：惯性。前面说多过去几对不另付能量，那是略去了一件事。两片金属隔着绝缘层，本来就是一只[电容器](lesson:physics.electromagnetism.capacitors#def-capacitor)（capacitor），电容记作$C$，电压变了就要充电。

落单的电子还漏过去一点，当作电阻$R$。外面送来的电流$I$，就分成三份：

$$
C\dv Vt+\frac VR+I_{\mathrm c}\sin\varphi=I,\qquad V=\frac\hbar{2e}\dv\varphi t .
$$

把$V$换掉，这正是一只摆的方程。一样一样对过来：

| 结 | 摆 |
| --- | --- |
| 相位差$\varphi$ | 偏离竖直向下的角 |
| 电压$V$ | 转得多快 |
| 外加的电流$I$ | 转轴上恒定的力矩 |
| 临界电流$I_{\mathrm c}$ | 摆停在水平时，重力的力矩 |
| 电容$C$ | 转动惯量（moment of inertia） |
| 漏过去的落单电子 | 摩擦 |

![四幅小图，画的都是一只摆，轴上受一个恒定的力矩。第一幅写着没有电流，摆竖直垂着。第二幅写着电流是临界电流的一半，摆歪开 30 度停住，电压是 0。第三幅写着电流正好是临界电流，摆停在水平。第四幅写着电流再大一点，摆绕着轴一圈一圈地转，电压不是 0](pendulum.svg)

有电流而没有电压，是摆歪在那里不动。力矩加到超过水平时的重力矩，摆就停不住，翻过去一圈一圈地转，电压冒了出来。

轻轻拨一下，它就小幅地摆。${\varphi}$很小时${\sin\varphi\approx\varphi}$，没有外加电流、不计摩擦，角频率是

$$
\omega_0=\sqrt{\frac{2eI_{\mathrm c}}{\hbar C}} .
$$

真实的结，常是每秒几十亿次、上百亿次。外加电流越靠近$I_{\mathrm c}$，摆歪得越平，往回扳的劲越小，摆得就越慢。

这只摆只有一个角度，却管着许多亿对电子。它自己守不守量子力学？1984 年和 1985 年，伯克利的三个人回答了这个问题。2025 年的诺贝尔物理学奖给了他们，见第 5 题。

照量子力学，它的能量也是一级一级的。余弦比抛物线平缓，坑里越往上，两级隔得越近。所以微波可以专挑最低的两级来用，:term[超导]{id="physics.condensed-matter.superconductivity"}的:term[量子比特]{id="physics.quantum-information.qubit"}（qubit）就是这样做的。[定态微扰论](lesson:physics.quantum-mechanics.perturbation-theory)第 3 题里那个没有说来历的余弦，说的正是它。

### 磁场伸进来：两条缝和一条缝

把两只一样的结并排接进一个:term[超导]{id="physics.condensed-matter.superconductivity"}的圈。电流由一头进来，分两路，各穿过一只结，再合起来。不加电压，能不能让两路正好抵消，一点电流也过不去？

光做得到。[两条缝](lesson:physics.optics.two-beam-interference#thm-two-beam)后面有暗处，两路光都到了那里，步调正好相反。这里的两路也各有步调，就是两只结的$\varphi$。只要逼着它们错开半圈，两份电流就总是一来一去。

拿什么去逼？[阿哈罗诺夫-玻姆效应](lesson:physics.quantum-mechanics.aharonov-bohm#def-aharonov-bohm-effect)里，绕过磁通量（magnetic flux）的两路，步调会错开。那么往圈里放磁通量试试。要算它错开多少，先得弄清一件事：有磁场时，相位差该怎样算。

有磁场，就有矢势（vector potential）$\vb A$。[换一个规范](lesson:physics.quantum-mechanics.aharonov-bohm#thm-gauge-covariance)（gauge），$\vb A$加上$\nabla\chi$。一对的电荷是$-2e$，所以$\theta$减去$\frac{2e\chi}\hbar$。

左右两处的$\chi$可以不一样，${\theta_2-\theta_1}$就少了${\frac{2e}\hbar(\chi_2-\chi_1)}$。电流是表上读得出的，不会跟着规范变。所以光有${\theta_2-\theta_1}$还不够，得补上一项，换规范时它正好多出这么多。

$\vb A$由左边到右边的积分，换规范时多出${\chi_2-\chi_1}$。乘上$\frac{2e}\hbar$，就是要补的一项。

::anchor{id="def-gauge-invariant-phase"}
有磁场时，结两边的相位差规定为${\varphi=\theta_2-\theta_1+\frac{2e}\hbar\int_1^2\vb A\cdot\dd\vb l}$，积分穿过弱的连接，由左边到右边。电流、能量、电压的三条式子里，$\varphi$都改用它。

读法：两边的步调差，加上路上被矢势拨快的一份。没有磁场，可以取${\vb A=0}$，就回到原来的定义。

现在可以算那只圈了。

![一只超导圈，左半是第一块超导体，右半是第二块，上下两处断口各有一只结，上面的叫结 a，下面的叫结 b。电流由右边进来，分两路穿过两只结，从左边出去。圈里有磁通量，背着读者。一条虚线走在金属深处，由左块经过结 a 到右块，再经过结 b 回到左块，绕圈一周，是顺时针的方向](loop.svg)

::anchor{id="thm-loop-phase"}
**定理（圈里的磁通量和两只结的相位差）**　设两块超导体由两只结$a$、$b$连成一圈，两块里各有一条路，沿途没有电流，把两只结连起来。磁通量$\Phi$穿过这一圈，正方向和「由左块经$a$到右块，再经$b$回左块」的绕向照右手定则。那么${\varphi_a-\varphi_b=2\pi\frac\Phi{\Phi_0}+2\pi k}$，$k$是整数，${\Phi_0=\frac h{2e}}$。

:::proof
**证明**：把[概率流的公式](lesson:physics.quantum-mechanics.aharonov-bohm#thm-charged-current)里的电荷换成一对的$-2e$。没有电流的地方，它给出${\hbar\nabla\theta=-2e\vb A}$。沿着圈走，把$\theta$的变化加起来。

过结$a$，$\theta$变${\varphi_a-\frac{2e}\hbar\int_a\vb A\cdot\dd\vb l}$。倒着过结$b$，变${-\varphi_b-\frac{2e}\hbar\int_b\vb A\cdot\dd\vb l}$，两个积分都顺着绕圈的方向。在两块里走，变$-\frac{2e}\hbar\int\vb A\cdot\dd\vb l$。

回到出发点，$\theta$只能变$2\pi$的整数倍，矢势的几段接成一整圈：

$$
\varphi_a-\varphi_b-\frac{2e}\hbar\oint\vb A\cdot\dd\vb l=2\pi k .
$$

[矢势沿一圈的积分](lesson:physics.electromagnetism.vector-potential#thm-flux-circulation)是$\Phi$，而${\frac{2e}\hbar=\frac{2\pi}{\Phi_0}}$。
:::

读法：磁通量每多一份$\Phi_0$，两只结的步调就多错开一整圈，又和原来一样。

一份是${\Phi_0=2.068\times10^{-15}\,\mathrm{Wb}}$。[阿哈罗诺夫-玻姆效应那一节](lesson:physics.quantum-mechanics.aharonov-bohm#def-flux-quantum)里，单个电子的磁通量子（magnetic flux quantum）是$\frac he$，是它的两倍。这里绕圈的是一对，这一节说的一份都是$\frac h{2e}$。

两只结一样，临界电流都是$I_{\mathrm c}$，磁通量是给定的，总电流就是

$$
I_{\mathrm c}\sin\varphi_a+I_{\mathrm c}\sin\varphi_b=2I_{\mathrm c}\cos\frac{\varphi_a-\varphi_b}2\,\sin\frac{\varphi_a+\varphi_b}2 .
$$

前面的余弦由磁通量定死，后面的正弦随外加的电流去凑，最大是 1。

::anchor{id="thm-two-junctions"}
**定理（两只结并联）**　设圈里的磁通量$\Phi$由外面给定，圈里电流自己造的磁通量不计，两只结的临界电流都是$I_{\mathrm c}$，每只结都窄得自己里面的磁通量不计。那么整个圈不加电压时，过得了的最大电流是${2I_{\mathrm c}\left|\cos\frac{\pi\Phi}{\Phi_0}\right|}$。

读法：$\Phi$是整份的$\Phi_0$，两路步调一致，电流相加。多出半份，两路正好相反，一点也过不去。猜对了，和两条缝一个样，只是走的不是光。

1964 年，福特汽车公司的实验室里，雅克勒维奇（Robert Jaklevic）、默瑟罗（James Mercereau）等四个人看到了这样的条纹。

::anchor{id="def-squid"}
超导的圈里接着:term[约瑟夫森结]{id="physics.condensed-matter.josephson-junction"}，过得了的电流或结上的电压随穿过圈的磁通量变，每多一份$\frac h{2e}$重复一次。用它来量磁通量的装置叫作:term[超导量子干涉仪]{id="physics.condensed-matter.squid"}（superconducting quantum interference device，SQUID）。

为什么灵敏：一份$\Phi_0$小得很，圈只要一平方毫米，磁场变$2\times10^{-9}\,\mathrm T$就摆过一整下。地磁场是它的两万多倍。

边界情况：它只数得出磁通量变了多少份，说不出一共有多少份。圈也不必有两只结，只有一只的也做得成，要用交流电去读。

要是手里只有一只结，没有圈呢？光只过一条缝，后面也有暗处。把这只结放进磁场。它的左右两块在这里是叠着的两片膜，磁场和膜面平行，和结的宽$w$垂直。

结就是许多窄条并排，每一条是一只小结。隔得越远的两条，中间夹着的磁通量越多，步调错开得越多。

磁场不只待在绝缘层里。它还钻进两片膜各一个:term[伦敦穿透深度]{id="physics.condensed-matter.london-penetration-depth"}（London penetration depth）$\lambda$。所以磁场占的厚度是${d=t+2\lambda}$，$t$是绝缘层的厚度。$t$只有一两纳米，这里几乎全是$2\lambda$。

::anchor{id="thm-one-junction"}
**定理（磁场里的一只结）**　设结是矩形，宽$w$，各处一样，没有磁场时的临界电流是$I_{\mathrm c}$，两片膜都比$\lambda$厚得多。均匀的磁场$B$和膜面平行，和宽$w$的方向垂直，结里电流自己造的磁场不计。那么它不加电压时过得了的最大电流是${I_{\mathrm c}\left|\frac{\sin(\pi\Phi/\Phi_0)}{\pi\Phi/\Phi_0}\right|}$，其中${\Phi=Bwd}$，${d=t+2\lambda}$。${\Phi=0}$时取$I_{\mathrm c}$。

:::proof
**证明**：$y$沿着宽的方向，从$-\frac w2$到$\frac w2$。把$y$处的窄条和正中的窄条当作圈上的两只结，圈的两边走在膜的深处，那里没有磁场，也没有电流。圈里的磁通量是$Byd$，所以${\varphi(y)=\varphi_0+\frac{2\pi Bd}{\Phi_0}y}$，正负号看磁场的方向，不影响结果。

各条的电流加起来，

$$
I=\frac{I_{\mathrm c}}w\int_{-w/2}^{w/2}\sin\Bigl(\varphi_0+\frac{2\pi Bd}{\Phi_0}y\Bigr)\dd y=I_{\mathrm c}\sin\varphi_0\cdot\frac{\sin(\pi\Phi/\Phi_0)}{\pi\Phi/\Phi_0} .
$$

$\varphi_0$随外加的电流去凑，$|\sin\varphi_0|$最大是 1。
:::

读法：结里正好夹着一份$\Phi_0$时，从这头到那头步调转满一圈，一半往这边流，一半往那边流，合起来是 0。这和[单缝衍射](lesson:physics.optics.single-slit-diffraction#thm-single-slit-intensity)的暗纹一个道理。

1963 年，罗厄尔用一只铅的结量出了这条曲线。中央一座高峰，两边的小峰越来越矮，峰和峰之间几乎落到 0。磁场只有几高斯。

### 照上微波，电压站成台阶

最后把事情倒过来。加电压，它振荡。那么先让外面来一个振荡呢？

给结照频率$f$的微波（microwave），电压就在直流的$V$上添一点来回的，写成${V+V_1\cos2\pi ft}$。

::anchor{id="thm-shapiro-steps"}
**定理（微波下的台阶）**　设结上的电压是${V+V_1\cos2\pi ft}$，电流是${I_{\mathrm c}\sin\varphi}$，${\dv\varphi t}$由电压定。那么成对的电子给出的电流，长时间平均不是 0，只能在${V=\frac{nhf}{2e}}$时，$n$是整数。

:::proof
**证明**：把相位差对时间积出来，记${z=\frac{2eV_1}{hf}}$，

$$
\varphi=\varphi_0+2\pi\frac{2eV}ht+z\sin2\pi ft .
$$

$e^{iz\sin2\pi ft}$每隔$\frac1f$重复一次，可以写成[傅里叶级数](lesson:math.analysis.fourier-series#def-fourier-series)（Fourier series）${\sum_mb_m\,e^{2\pi imft}}$。系数$b_m$只和$z$有关，都是实数。所以电流是

$$
I=I_{\mathrm c}\,\Im\sum_mb_m\,e^{i\varphi_0}\,e^{2\pi i\left(\frac{2eV}h+mf\right)t} .
$$

还在转的项，平均是 0。只有某个$m$使${\frac{2eV}h+mf=0}$，那一项才停住不转，留下${I_{\mathrm c}b_m\sin\varphi_0}$。把$-m$记作$n$就是定理。
:::

读法：微波每来一下，摆正好转$n$圈，两边的节奏咬住了。咬不住，就平均成 0。

咬住以后，$\varphi_0$还可以自己挪。外面的电流多送一点、少送一点，$\varphi_0$就凑过去，电压却不动。画成电流和电压的图，就是一级一级的台阶。

第 1 级有多宽，微波弱时可以手算。${e^{iz\sin2\pi ft}\approx1+iz\sin2\pi ft}$，两个系数的大小都是$\frac z2$。所以电流可以在$\pm\frac z2I_{\mathrm c}$之间变，电压一直是$\frac{hf}{2e}$。

1963 年，夏皮罗（Sidney Shapiro）照着约瑟夫森论文里的说法，真的量到了这些台阶。约瑟夫森的两件预言，一年左右都有了着落。

台阶的好处在于，电压变成了数数和量频率。频率是人量得最准的东西。1972 年，美国开始用它来保持伏特。2019 年起，$h$和$e$都规定了准确的值，

$$
\frac{2e}h=483\,597.848\ldots\,\mathrm{GHz/V}
$$

也就没有误差了。设想一只结照着$483\,597.848\ldots\,\mathrm{GHz}$，第 1 级的高度就是 1 伏。这已经是可见光的频率，真的做不到，所以要用许多只结、许多级来凑。

式子里有什么，没有什么，值得再看一眼。第 8 题从这里来。

## 几何图像

![上下两幅曲线，横轴都是穿过的磁通量，以磁通量子为单位，从负 3 到 3，纵轴是过得了的最大电流。上幅是一只结，中央一座高峰，两边的小峰越来越矮，在 1、2、3 份处落到 0，中央的峰有两份宽，别的峰只有一份宽。下幅是两只结并联，一排一样高、一样宽的峰，峰顶在整数份处，在半份、一份半处落到 0](patterns.svg)

一只结和两只结在磁场里的样子。纵轴的 1，各是没有磁场时的最大电流。注意横轴：上幅是一只结自己夹着的磁通量，下幅是整个圈里的。圈比结大得多，所以同样的磁场，下幅摆得快得多。

和光的条纹比，形状有一点不同。光强是振幅的平方，谷底是圆的。这里画的就是振幅的大小，所以谷底是尖的。

:::anim{component="function-plot"}
range: { x: [0, 10], y: [-1.2, 1.2] }
functions:
  - expr: "sin(0.6 + 2*pi*0.4836*s*x)"
    label: |
      成对电子的电流
  - expr: "0"
    label: |
      零线
sliders:
  - name: s
    min: 0
    max: 2
    step: 0.1
    default: 0
    label: |
      电压，以微伏为单位
:::

横轴是时间，单位是纳秒。纵轴是电流，以$I_{\mathrm c}$为单位，开始时${\varphi_0=0.6}$。电压是 0，电流是一条平的线，一直往前流。把滑块拨开一点，它就来回跑，平均掉到 0。

:::anim{component="function-plot"}
range: { x: [-2, 14], y: [-16, 3] }
functions:
  - expr: "-cos(x) - s*x"
    label: |
      能量
sliders:
  - name: s
    min: 0
    max: 1.2
    step: 0.05
    default: 0.4
    label: |
      外加的电流，以$I_{\mathrm c}$为单位
:::

横轴是相位差，纵轴是能量，以$E_J$为单位。外加的电流像一直在推的力矩，把余弦的山坡整个推斜。电流小，坡上还有坑，相位差停在坑里，没有电压。

到了 1，坑正好没有了。再大一点，它就一路滑下去，电压不再是 0。

## 例题

### 例 1　听心跳

1970 年，麻省理工学院的科恩（David Cohen）等人发表了一项测量。在一间挡住磁场的屋子里，他们用:term[超导量子干涉仪]{id="physics.condensed-matter.squid"}记下了心跳的磁场。心脏的磁场在胸口外面，最强约$10^{-10}\,\mathrm T$，是地磁场的几十万分之一。

他们那只圈上只有一处结，要用交流电去读。下面换成讲解里的两只结来算，道理一样。

设圈的面积是$1.0\,\mathrm{mm^2}$，两只结一样，圈自己的电流造的磁通量不计。心跳一下，最大电流变多少？圈里原来就有的磁通量，停在哪里更合适？

**为什么想到这么做**：不用去量磁场本身，只要看条纹挪了多少。先算心跳的磁通量是几分之几份，再看条纹在哪里最陡。

**推导**：心跳给出的磁通量是${10^{-10}\times10^{-6}=10^{-16}\,\mathrm{Wb}}$。除以$\Phi_0$，

$$
\frac{1.0\times10^{-16}}{2.068\times10^{-15}}\approx0.048 .
$$

约是一整下的二十分之一。

原来的磁通量停在整份上时，电流在峰顶，由$2I_{\mathrm c}$变成${2I_{\mathrm c}\cos(0.048\pi)}$，只少了$0.023I_{\mathrm c}$。心脏的磁场朝里还是朝外，看到的都是变小，分不出来。

先另加一点磁场，停在四分之一份上，条纹是斜的。这时变成${2I_{\mathrm c}\cos(0.25\pi+0.048\pi)}$，少了

$$
2I_{\mathrm c}(0.7071-0.5919)\approx0.23I_{\mathrm c} .
$$

是停在峰顶时的十倍。磁场反过来，电流就变大，方向也分出来了。

所以真正用的时候，要让圈停在斜坡上。真正难办的倒是地磁场：它的一点点抖动，也比心跳大得多，所以才要那间屋子。

### 例 2　夏皮罗的台阶

有一张夏皮罗的图，结照着$9.75\,\mathrm{GHz}$的微波。台阶一级高多少？要是钻过去的是单个的电子，照同样的道理，又该是多少？

设手里的电压表很粗，误差可能到百分之一。还能用它来得到一个准的电压吗？

**为什么想到这么做**：台阶的高度里，除了$h$和频率，只有过去的那一份电荷。所以量一次台阶，就等于量一次电荷。至于粗的表，它只要认得出是第几级就行，剩下的交给频率。

**推导**：一级是

$$
\frac{hf}{2e}=\frac{9.75\,\mathrm{GHz}}{483.6\,\mathrm{MHz/\mu V}}\approx20.2\,\mu\mathrm V .
$$

单个的电子，分母里的$2e$换成$e$，一级是$40.3\,\mu\mathrm V$。量到的是前一个数，过去的是成对的。

再看粗的表。第$n$级的电压是$20.2n$微伏，百分之一的误差是$0.202n$微伏。只要它不到半级，也就是${n<50}$，表就认得出是哪一级。

认准是第 10 级以后，电压就是${10\times\frac{hf}{2e}}$，不再看表上的读数。频率量得有多准，电压就有多准。

一只粗表加一只好钟，合成了一只好的电压表。表只管数到第几级，后面的位数全由钟给。

## 常见误区

- 「圈是:term[超导]{id="physics.condensed-matter.superconductivity"}的，所以圈里的磁通量只能是$\frac h{2e}$的整数倍。」[磁通量量子化](lesson:physics.quantum-mechanics.aharonov-bohm#thm-flux-quantization)要求找得到一整圈，沿途没有电流，相位连得上。圈上有结，结两边的相位可以差一截，磁通量就不必是整份。
- 「电流超过$I_{\mathrm c}$，超导就坏了，两片膜变回普通金属。」膜还是超导的。只是相位差停不住，转了起来，结上有了电压。要毁掉膜里的超导，电流通常得大得多。
