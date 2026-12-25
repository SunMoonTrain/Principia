---
id: physics.condensed-matter.meissner-effect
title: |
  迈斯纳效应与伦敦方程
goal: |
  会分清超导体和只是没有电阻的导体，由临界磁场求出超导省下的能量，并由伦敦方程求磁场钻进多深。
prerequisites: [physics.quantum-mechanics.aharonov-bohm, physics.electromagnetism.skin-effect, physics.thermal-physics.phase-transitions]
minutes: 115
summary: |
  超导体把磁场赶出体外，磁场只钻进表面约$\lambda$深，超导省下能量$\frac{B_{\mathrm c}^2}{2\mu_0}$。
status: reviewed
---

## 这一节要回答的问题

1932 年 6 月 3 日晚上，伦敦的一个讲台上放着一只铅环，泡在液氦（liquid helium）里。环里有 200 多安的电流在转，却没有接电源。电流是六个来小时以前起的头，铅环随后坐飞机从荷兰的莱顿赶来。

没有电阻（resistance），电流就不会停。照这个道理再想一步，没有电阻的金属，里面的磁场（magnetic field）也该冻住。外面的进不来，里面的出不去。:term[超导]{id="physics.condensed-matter.superconductivity"}（superconductivity）发现以后二十多年，几乎人人这样想，觉得用不着去量。

1933 年，有人量了。磁场冻住了没有？

## 讲解

### 没有电阻，磁场就冻住

先把大家当年的想法算清楚。

::anchor{id="def-perfect-conductor"}
电阻严格是 0 的导体，叫作理想导体（perfect conductor）。这里只拿它当一个对照用的模型。

里面要是有电场（electric field），电子就会一直加速，电流没有止境。所以稳定下来以后，里面的电场是 0。由法拉第定律（Faraday's law of induction）的[微分形式](lesson:physics.electromagnetism.induced-electric-field#thm-faraday-differential)，

$$
\pdv{\vb B}t=-\nabla\times\vb E=0 .
$$

磁场不随时间变。它原来是多少，就一直是多少。这里略去了电子的惯性。惯性只让表面薄薄一层例外，后面会算出这一层有多厚。

拿一根长棒，顺着磁场放，试两种次序。外磁场的大小记作$B_0$。

- 先冷，后加磁场。冷下去的时候，里面的磁场是 0，以后也是 0。外面的磁场加上来，棒的表面就起了电流，把它挡住。再把外面的磁场撤掉，里面还是 0，表面的电流也停了。
- 先加磁场，后冷。冷下去的时候，里面的磁场是$B_0$，以后也是$B_0$。再把外面的磁场撤掉，里面还是$B_0$，由表面的电流撑着。

最后都是同样的温度，都没有外磁场。一根里面是空的，一根里面冻着磁场。只看温度和外磁场，说不出棒里是什么样，还得问它的来历。

### 1933 年的线圈

:term[超导]{id="physics.condensed-matter.superconductivity"}是昂内斯（Heike Kamerlingh Onnes）1911 年在汞里发现的。二十二年以后，迈斯纳（Walther Meissner）和奥克森费尔德（Robert Ochsenfeld）在柏林做了这样一个实验。

他们把两根圆柱并排放好，直径$3\,\mathrm{mm}$，隔开$1.5\,\mathrm{mm}$。中间放一只小线圈，用来量磁场。先加上约 5 高斯的磁场，也就是$5\times10^{-4}\,\mathrm T$，方向和圆柱垂直。然后外磁场不动，把圆柱冷到超导。

冷下去以后，读数变了。往哪边变、照两种说法各该怎样，第 1 题来想。

他们又假定圆柱里一点磁场也没有，算出线圈该读多少。两根铅柱量到的和算的一样，两根锡柱差$4\%$。先加的磁场，冷下去以后被赶出来了。

::anchor{id="def-meissner-effect"}
在不太强的外磁场里，没有洞的一块材料冷下去，变成超导体的时候，会把原来穿过它的磁场赶出体外，只有表面薄薄一层里还有。先冷后加磁场，结果也一样。这叫作:term[迈斯纳效应]{id="physics.condensed-matter.meissner-effect"}（Meissner effect）。

读法：理想导体是「磁场不许变」。超导体是「磁场不许有」。

为什么单独起名：没有电阻，只推得出磁场不变，推不出磁场是 0。这是另外一件事，要靠实验告诉我们。

边界情况：

- 磁场太强时，超导就没有了，磁场全进来。
- 中间有洞的，像管子和环，洞里可以留住磁场，第 7 题来谈。
- 真实的样品有杂质、有裂纹，常会冻住一部分磁场，赶不干净。
- 有一类超导体，在比较强的磁场里，让磁场一条一条地钻进来，见[金兹堡-朗道理论与磁通涡旋](lesson:physics.condensed-matter.ginzburg-landau)。这一节说的都是不这样做的那一类，纯的铅、锡、汞、铝都是。

### 两条都要，才叫超导

不赶走磁场的，只算理想导体。所以这个词要这样说才完整。

::anchor{id="def-superconductivity"}
有些材料冷到某一温度$T_{\mathrm c}$以下，直流电阻变成 0，并且有:term[迈斯纳效应]{id="physics.condensed-matter.meissner-effect"}。这种状态叫作:term[超导]{id="physics.condensed-matter.superconductivity"}（superconductivity），能这样的材料叫作超导体（superconductor），$T_{\mathrm c}$叫作它的转变温度，也叫临界温度（critical temperature）。这里的$T_{\mathrm c}$是没有磁场时的。

为什么两条都要：第一条推不出第二条。查一种新材料是不是超导体时，这两条要分开去量。

反例：极纯的铜冷到 1 开以下，电阻很小，仍然不是 0，它也不赶走磁场。边界情况：液体和气体分不清的那一点也叫临界点，也写$T_{\mathrm c}$，和这里不是一回事。

### 磁场多强，超导就没有了

次序不同，结果一样。所以温度和外磁场一定，没有洞的一块:term[超导体]{id="physics.condensed-matter.superconductivity"}，里面的样子就定了，不用问来历。这正是物质的一个[相](lesson:physics.thermal-physics.phase-transitions#def-phase)（phase）该有的样子，热力学（thermodynamics）用得上了。

1914 年，昂内斯发现磁场会毁掉超导。$4.25\,\mathrm K$的铅，到了约 600 高斯就变回普通金属。他本来想用超导的线绕出极强的磁铁，这下很失望。

::anchor{id="def-critical-field"}
一根长棒顺着外磁场放，温度低于$T_{\mathrm c}$。外磁场加到某个大小$B_{\mathrm c}(T)$时，超导忽然消失，磁场进到棒里。这个$B_{\mathrm c}(T)$叫作这种材料在温度$T$的:term[临界磁场]{id="physics.condensed-matter.critical-field"}（critical field）。

读法：冷得越透，扛得住的磁场越强。$T_{\mathrm c}$处一点也扛不住。

为什么要长棒、要顺着放：这时棒的侧面处处是外磁场$B_0$。换成球，或者把棒横过来，表面各处的磁场不一样大，有的地方先坏。边界情况：上面说的那类让磁场一条一条钻进来的，没有这样干脆的一个数。

量出来的$B_{\mathrm c}(T)$，大致是一条抛物线：

$$
B_{\mathrm c}(T)\approx B_{\mathrm c}(0)\Bigl(1-\frac{T^2}{T_{\mathrm c}^2}\Bigr) .
$$

这是经验公式，和量到的差百分之几。几种元素的数：

| | 铅 | 汞 | 锡 | 铝 |
| --- | --- | --- | --- | --- |
| $T_{\mathrm c}$（$\mathrm K$） | 7.19 | 4.15 | 3.72 | 1.14 |
| $B_{\mathrm c}(0)$（$\mathrm{mT}$） | 80 | 41 | 31 | 10.5 |

一块普通的小磁铁，表面的磁场就有这么强。

在温度-磁场图上，这条曲线就像[相平衡曲线](lesson:physics.thermal-physics.phase-transitions#def-phase-equilibrium)（coexistence curve）。线下面是超导态，线上面是正常态，走在线上，两者共存。

### 超导省下了多少能量

铅冷下去，自己就变成:term[超导体]{id="physics.condensed-matter.superconductivity"}，可见这样更省。省多少？直接量很难，因为没有磁场时，低温下找不到一块正常的铅来比。

有一个绕路的办法：把它推进磁场里。

::anchor{id="thm-condensation-energy"}
**定理（超导省下的能量）**　设一根超导的长棒顺着外磁场放，比磁场穿透的那一薄层粗得多，温度是$T$，${T<T_{\mathrm c}}$，外磁场小于$B_{\mathrm c}$时里面的磁场是 0。又设磁场等于$B_{\mathrm c}$时，超导态和正常态平衡共存，正常态的磁化和体积的变化都可以不计。那么在同一温度、没有外磁场时，正常态每单位体积的亥姆霍兹自由能（Helmholtz free energy），比超导态高$\frac{B_{\mathrm c}(T)^2}{2\mu_0}$。

:::proof
**证明**：先看表面的电流。棒外侧的磁场是$B$，里面是 0。由[安培环路定理](lesson:physics.electromagnetism.ampere-law#thm-ampere)（Ampère's law），表面每米长有$\frac B{\mu_0}$的电流绕着棒转。它像一只螺线管（solenoid），磁矩（magnetic moment）和外磁场相反。

每单位体积的磁矩是

$$
M=-\frac B{\mu_0} .
$$

现在保持温度不变，慢慢走一圈。棒的体积是$V$，外磁场由一块不动的磁铁给出。

第一步，把超导的棒从远处推进磁场，直到那里的磁场等于$B_{\mathrm c}$。磁矩和磁场相反的东西，被[推向磁场弱的地方](lesson:physics.electromagnetism.magnetization)，所以推的人要出力。磁矩$VM$在沿途变化的磁场里，受的力是${VM\dv Bx}$，见[磁偶极子](lesson:physics.electromagnetism.magnetic-dipole)第 6 题。推过$\dd x$，人做功${-VM\,\dd B}$，沿路加起来是

$$
W=\int_0^{B_{\mathrm c}}\frac{V B}{\mu_0}\dd B=V\frac{B_{\mathrm c}^2}{2\mu_0} .
$$

第二步，棒停在那里不动，让它变成正常态。两态在这里平衡共存，变过去是可逆的（reversible）。棒没有动，人不做功。

第三步，把正常的棒抽出来。它几乎没有磁矩，不用出力。

走完以后，磁铁和原来一样，棒由超导态变成了正常态，人一共做功$W$。温度不变、过程可逆时，${\dd W=\dd U-T\dd S=\dd F}$，外界做的功全变成自由能。所以正常态的自由能高出$W$，除以$V$就是要证的式子。
:::

读法：$B_{\mathrm c}$不只是「扛得住多强的磁场」。它是一把尺，量的是超导这件事值多少能量。

证明里的磁矩把棒里的磁场全抵消了，这件事也有个名字。

::anchor{id="def-perfect-diamagnetism"}
长棒顺着外磁场$B$放，每单位体积的磁矩是${-\frac B{\mu_0}}$时，磁化造出的磁场正好抵消外磁场，里面一点不剩。这叫作完全抗磁性（perfect diamagnetism）。

普通的抗磁（diamagnetic）物质，磁化造出的磁场不过是外磁场的万分之几，或者更小。[磁化与束缚电流](lesson:physics.electromagnetism.magnetization)里说超导体的抗磁性极强，就是这个意思。

拿铅来算。冷到 0 开附近，${B_{\mathrm c}=80\,\mathrm{mT}}$，

$$
\frac{(0.080\,\mathrm T)^2}{2\times4\pi\times10^{-7}\,\mathrm{H/m}}\approx2.5\,\mathrm{kJ/m^3} .
$$

每立方米铅有$3.3\times10^{28}$个原子，分到每个原子，大约是百万分之半个电子伏。铅的$\kB T_{\mathrm c}$是万分之六电子伏，是它的一千多倍。超导这么惊人，省下的能量却小得可怜。这点能量从哪里来，见[库珀对与 BCS 理论](lesson:physics.condensed-matter.bcs-theory)。

1932 年底，莱顿的人量了铊的热容（heat capacity），结果很怪。没有外磁场，铊变成超导体时，量不出潜热（latent heat），热容却忽然跳高一截。没有潜热，凭什么会跳？

答案要从熵（entropy）里找。有了自由能，熵也就有了。

::anchor{id="thm-latent-heat"}
**定理（磁场里的潜热）**　设[超导省下的能量](lesson:physics.condensed-matter.meissner-effect#thm-condensation-energy)那条定理的条件都满足，$B_{\mathrm c}(T)$可导。那么温度为$T$、外磁场等于$B_{\mathrm c}(T)$时，正常态每单位体积的熵比超导态高${-\frac{B_{\mathrm c}}{\mu_0}\dv{B_{\mathrm c}}T}$，由超导态变成正常态，每单位体积吸收潜热${l=-\frac{TB_{\mathrm c}}{\mu_0}\dv{B_{\mathrm c}}T}$。

:::proof
**证明**：体积不变时，熵是自由能对温度求导再变号。把$\frac{B_{\mathrm c}^2}{2\mu_0}$对$T$求导，就是没有外磁场时两态的熵差。

加上磁场以后，正常态几乎不变。超导态多出的自由能是推进去的功$\frac{B^2}{2\mu_0}$，里面没有温度，求导以后是 0。所以熵差和没有磁场时一样。可逆地变过去，吸的热是$T$乘熵差。
:::

读法：$B_{\mathrm c}$随温度降低而增大，导数是负的，所以正常态的熵大。变成超导，电子就变得更整齐。

它和[克拉珀龙方程](lesson:physics.thermal-physics.phase-transitions#thm-clapeyron)（Clapeyron equation）是一路的。那里体积差乘压强，这里磁矩差乘磁场，都是由曲线的斜率读出潜热。

用在锡上，温度取$3.0\,\mathrm K$。照经验公式，$B_{\mathrm c}$约$11\,\mathrm{mT}$，斜率约$-13\,\mathrm{mT/K}$。算出来，潜热约是每立方米$350\,\mathrm J$，合每摩尔$6\,\mathrm{mJ}$。化开一摩尔冰要吸六千焦，是它的一百万倍。

边界情况：在$T_{\mathrm c}$处${B_{\mathrm c}=0}$，潜热也是 0，莱顿的人量不出来是应该的。热容还要再求一次导，那一跳就藏在里面，第 3 题来算。

### 谁在挡住磁场：一圈不肯挪的电子

磁场进不去，是表面的电流挡住的。前面把这层电流当成没有厚度。真的没有厚度，那里的电流密度（current density）就是无穷大。要知道它有多厚，得知道电流和磁场是什么关系。

普通的导体用欧姆定律（Ohm's law），电流由电场定。:term[超导体]{id="physics.condensed-matter.superconductivity"}里没有电场，照样有电流，欧姆定律管不着。

先看一个小东西。[电磁势与阿哈罗诺夫-玻姆效应](lesson:physics.quantum-mechanics.aharonov-bohm#thm-ring-current)里算过一个细圆环，半径$R$，环心穿过磁通量（magnetic flux）$\Phi$。质量$m$、电荷$q$的粒子，处在编号为$n$的状态里，绕一圈的电流是

$$
I_n=\frac{q\hbar}{2\pi mR^2}\Bigl(n-\frac{q\Phi}h\Bigr) .
$$

开始时，磁通量和$n$都是 0。然后把磁通量慢慢加到$100.3$份$\frac h{|q|}$。

- 普通金属里，电子的能级（energy level）一个挨着一个。加一点磁通量，旁边就有能量更低的状态，电子碰撞几下就落过去。先只看一个电子。$n$一路跟着挪，挪到离$\frac{q\Phi}h$最近的整数，括号里的大小只剩$0.3$。

  电子多时，占着的$n$整排一起挪，平均下来也只剩零点几。环大一点、温度高一点，这点电流也看不见了。
- 设想有一种状态，全部粒子都占着${n=0}$，谁也不挪。括号里的大小就是$100.3$，电流是上面的三百多倍，而且$\Phi$加到几倍，电流也变成几倍。

超导体像第二种。成对的电子占着同一个状态，一对想单独挪走，挪不动。磁通量变了一百份，波函数（wave function）却原样不动。人们说这个波函数是「刚」的（rigid）。

把${n=0}$代进去，看得更清楚。取一个规范（gauge），让沿环的矢势（vector potential）处处一样大，是${A=\frac\Phi{2\pi R}}$。电流是每个粒子的电荷乘速度，除以周长，所以

$$
v=-\frac{qA}m .
$$

每个粒子的速度，正比于它那里的矢势。

由细环跳到整块，要先猜一步：块里的每一点也照这个式子走。每单位体积有$n_{\mathrm s}$个这样的粒子时，电流密度就是${J=-\frac{n_{\mathrm s}q^2}mA}$。可是矢势随规范变，电流不变，所以这个式子只能在选定的规范里成立。是哪一种规范，后面补上。

### 伦敦方程

1934 年，避难到英国的伦敦兄弟（Fritz London，Heinz London）住在牛津租来的房子里。哥哥搞理论，弟弟做实验。他们给整块:term[超导体]{id="physics.condensed-matter.superconductivity"}写出了电流和磁场的关系，1935 年发表。用今天的话说，道理就是上面那个「刚」字。

::anchor{id="def-london-equation"}
假设：超导体的晶格不动，里面全部的电子对共用一个波函数${\Psi=\sqrt\rho\,e^{i\theta}}$，每对的质量是$2m$，电荷是$-2e$。磁场不太强时，体内各处的$\rho$都和没有磁场时一样，等于$\frac{n_{\mathrm s}}2$，$n_{\mathrm s}$是每单位体积里参加超导的电子数。电流密度是$-2e$乘$\Psi$的概率流（probability current）。那么体内处处有${\nabla\times\vb J=-\frac{n_{\mathrm s}e^2}m\vb B}$，这叫作:term[伦敦方程]{id="physics.condensed-matter.london-equation"}（London equation）。

由假设到方程只有一步。[带电粒子的概率流](lesson:physics.quantum-mechanics.aharonov-bohm#thm-charged-current)是${\vb j=\frac\rho{2m}(\hbar\nabla\theta+2e\vb A)}$，所以

$$
\vb J=-2e\,\vb j=-\frac{n_{\mathrm s}e}{2m}(\hbar\nabla\theta+2e\vb A) .
$$

两边取旋度（curl）。$n_{\mathrm s}$不随位置变，可以提到外面。梯度的旋度是 0，$\nabla\theta$那一项没有了，剩下的就是伦敦方程。

读法：普通导体里，有电场才有电流。超导体里，有磁场就有一圈电流绕着它转，方向正好去抵消它。

要紧的是，它不是推出来的。麦克斯韦方程组（Maxwell's equations）给不出它，单个电子的薛定谔方程（Schrödinger equation）也给不出。假设里最重的一条是「$\rho$不变」，也就是刚。这一条凭什么成立，要问电子为什么成对，[库珀对与 BCS 理论](lesson:physics.condensed-matter.bcs-theory)再谈。

那凭什么信它？它解释得了 1933 年的实验，又说出了一个可以去量的长度，后来量到了。

那时还没有人知道电子会成对。伦敦兄弟写的是单个电子，式子却一样。换成一对，电荷的平方变成 4 倍，质量变成 2 倍，个数减半，正好约掉。

边界情况：

- 块里没有洞时，可以换一个规范，让$\theta$处处一样。这时${\vb J=-\frac{n_{\mathrm s}e^2}m\vb A}$，前面欠的规范就是它。没有接导线时，恒定电流没有源，也不穿出表面。所以这个$\vb A$满足库仑规范（Coulomb gauge）${\nabla\cdot\vb A=0}$，在表面上没有垂直的分量。
- 磁场强到接近$B_{\mathrm c}$，或者地方小到和电子对差不多大时，「$\rho$不变」就靠不住了。

它和没有电阻差在哪里？设电子只受电场推，从不碰撞，速度满足${m\dv{\vb v}t=-e\vb E}$，那么

$$
\pdv{\vb J}t=\frac{n_{\mathrm s}e^2}m\vb E .
$$

两边取旋度，用法拉第定律换掉电场，就得到

$$
\pdv{}t\Bigl(\nabla\times\vb J+\frac{n_{\mathrm s}e^2}m\vb B\Bigr)=0 .
$$

没有电阻，只说括号里的东西不随时间变。它是多少，看冷下去的时候碰巧是多少。伦敦方程说，它就是 0。两者只差一个积分常数，1933 年的线圈量的正是这个常数。

### 磁场钻进多深

::anchor{id="thm-penetration"}
**定理（磁场的穿透）**　设:term[超导体]{id="physics.condensed-matter.superconductivity"}占满${x>0}$的一边，处处满足:term[伦敦方程]{id="physics.condensed-matter.london-equation"}，$n_{\mathrm s}$是常数，各种场都不随时间变。外面是平行于表面的匀强磁场$B_0$，里面的磁场也朝这个方向，只随$x$变，深处不趋于无穷。那么${B(x)=B_0e^{-x/\lambda}}$，其中${\lambda=\sqrt{\frac m{\mu_0n_{\mathrm s}e^2}}}$叫作:term[伦敦穿透深度]{id="physics.condensed-matter.london-penetration-depth"}（London penetration depth）。

:::proof
**证明**：场不随时间变，${\nabla\times\vb B=\mu_0\vb J}$。再取一次旋度。${\nabla\cdot\vb B=0}$，所以左边是$-\lap\vb B$，右边用伦敦方程：

$$
\lap\vb B=\frac{\mu_0n_{\mathrm s}e^2}m\vb B=\frac{\vb B}{\lambda^2} .
$$

这里$B$只随$x$变，方程是${\dv{^2B}{x^2}=\frac B{\lambda^2}}$。它的解是$e^{x/\lambda}$和$e^{-x/\lambda}$的组合。前一个在深处趋于无穷，不能要。电流密度处处有限，磁场在表面上就没有跳跃，所以系数是$B_0$。
:::

读法：每深入一个$\lambda$，磁场只剩三分之一多一点。深处是 0，不管来历。匀强的磁场代进方程，左边是 0，右边不是 0，所以体内容不下它。

为什么用$\lambda$这个长度：它把「刚」翻译成一个量得出的数。参加超导的电子越多，挡得越快，$\lambda$越短。

挡住磁场的电流也在这一层里。由${\nabla\times\vb B=\mu_0\vb J}$，它和磁场垂直，大小是${J=\frac{B_0}{\mu_0\lambda}e^{-x/\lambda}}$。

1914 年，昂内斯在一只铅环里存了$320\,\mathrm A$的电流。环的截面是$3.0\times3.5$平方毫米，他一除，得每平方毫米$30\,\mathrm A$。其实电流只在表面一层里。截面一周长$13\,\mathrm{mm}$，铅的$\lambda$约$57\,\mathrm{nm}$，粗算一下，每平方毫米有四十多万安。

边界情况：

- 温度升到$T_{\mathrm c}$附近，$n_{\mathrm s}$趋于 0，$\lambda$就越来越长。到了$T_{\mathrm c}$，磁场全进来。
- 块的厚度和$\lambda$差不多时，要从两面一起算，见第 5 题。
- 理想导体也有这样一层。照电子只受电场推的那个式子，磁场的变化部分满足同一个方程，只钻进$\lambda$深。更深处留着冷下去那时的磁场。

这个指数，2000 年才有人直接看见。一组人在瑞士把很慢的 μ 子（muon）射进一种高温超导体，速度不同，停的深浅就不同。μ 子的磁矩在磁场里转圈，转多快就说明那里的磁场多强。从表面往里一百多纳米，磁场都按指数变小。

2005 年又量了铅和铌，磁场也只钻进几十纳米，曲线却和指数有看得出的偏差。电子对有一定的大小，和$\lambda$差不多。一处的电流要看一片地方的磁场，伦敦方程就只是近似了。

金属的[趋肤深度](lesson:physics.electromagnetism.skin-effect#def-skin-depth)（skin depth）也说「钻进多深」，道理却不同。它靠感应电流，只挡变化的磁场，频率越低挡得越差。$\lambda$和频率无关，恒定的磁场照样挡。

### 光在里面变重了

让磁场随时间变。[安培-麦克斯韦定律](lesson:physics.electromagnetism.maxwell-equations#thm-ampere-maxwell)（Ampère–Maxwell law）多出位移电流（displacement current）一项，照上面再做一遍：

$$
\lap\vb B=\frac{\vb B}{\lambda^2}+\frac1{c^2}\frac{\partial^2\vb B}{\partial t^2} .
$$

代入平面波$e^{i(\omega t-\vb k\cdot\vb r)}$，得

$$
\omega^2=c^2k^2+\frac{c^2}{\lambda^2} .
$$

这个式子见过。[色散关系](lesson:physics.oscillations-waves.dispersion-relations)例 2 里，弦粘在一条海绵上，每一段都被海绵往回拉，频率就有了下限。:term[超导体]{id="physics.condensed-matter.superconductivity"}里的电磁场，也像粘在了一片不肯动的电子上。

乘上$\hbar^2$，左边是光子（photon）能量的平方，右边是动量的一项，再加一个常数。相对论里有质量的粒子正是这样，见[能量-动量关系](lesson:physics.special-relativity.four-momentum)。静止时的能量是$\frac{\hbar c}\lambda$，对铅约$3.5\,\mathrm{eV}$。静止的磁场走不远，换个说法就是光子在这里变重了。

边界情况：频率低时，式子给出的$k$是虚数，波只钻进$\lambda$深，这一段可靠。频率高到能拆散电子对时，「$\rho$不变」不成立，要另算。

1963 年，安德森（Philip Anderson）由此想到粒子物理。真空里会不会也有一片东西，让本来没有质量的粒子变重？这条路后来怎样走通，见[自发对称破缺和希格斯机制](lesson:physics.quantum-field-theory.spontaneous-symmetry-breaking)。

[超导环里的磁通量](lesson:physics.quantum-mechanics.aharonov-bohm#thm-flux-quantization)那里借过四条事实。这一节讲了两条的来历：电流正比于概率流，磁场只在表面一层里。都建立在「刚」这个假设上。电子为什么成对、为什么共用一个波函数，还欠着。

## 几何图像

![示意图，两行三列，都是一根水平长棒的中段，磁场水平向右。上行是理想导体：常态加着磁场时，棒里棒外都有磁感线；冷下去以后完全一样；撤掉外磁场以后，棒外没有了，棒里还剩四条磁感线，棒的上沿有一排电流向纸外，下沿有一排电流向纸里。下行是超导体：常态加着磁场时和上行一样；冷下去以后，棒里没有磁感线，棒外还有，上沿的电流向纸里，下沿的电流向纸外；撤掉外磁场以后，里外都没有磁感线，也没有电流](two-orders.svg)

都是先加磁场，后冷。从左往右看，前一步还分不出两行，冷下去就分开了。

:term[迈斯纳效应]{id="physics.condensed-matter.meissner-effect"}是下行中间那一格。棒边的小圆圈是表面的电流，它在棒里造出向左的磁场，正好抵消外面的。上行右边那一格，电流反过来，替撤掉的外磁场撑着。

棒的两头没有画。被赶出来的磁感线，在远处绕到了外面。表面一层的厚度画不出来，它比棒细得多。

:::anim{component="function-plot"}
range: { x: [0, 7.6], y: [0, 88] }
functions:
  - expr: "80.3*(1 - (x/7.193)^2) + 0*sqrt(7.193 - x)"
    label: |
      铅
  - expr: "41.2*(1 - (x/4.153)^2) + 0*sqrt(4.153 - x)"
    label: |
      汞
  - expr: "30.9*(1 - (x/3.722)^2) + 0*sqrt(3.722 - x)"
    label: |
      锡
:::

:term[临界磁场]{id="physics.condensed-matter.critical-field"}随温度怎样变，照经验的抛物线画。横轴是温度，单位是开。纵轴是磁场，单位是毫特。每条线下面是:term[超导]{id="physics.condensed-matter.superconductivity"}态，上面是正常态。

曲线在左端是平的，到右端斜着落到 0。所以两头的潜热都是 0，中间才有。

:::anim{component="function-plot"}
range: { x: [0, 11], y: [0, 8.4] }
functions:
  - expr: "7.814 - x/2"
    label: |
      室温的铜，趋肤深度
  - expr: "1.756"
    label: |
      低温的铅，伦敦穿透深度
:::

横轴是频率（赫兹）的以 10 为底的对数，纵轴是深度（纳米）的以 10 为底的对数。铜的一条斜着下来：1 赫兹时约 6.5 厘米，$10^{10}$赫兹时不到 1 微米。铅的一条是平的，频率降到 0 也还是几十纳米。

## 例题

### 例 1　铅的磁场该钻进多深

铅的密度是$11.3\,\mathrm{g/cm^3}$，摩尔质量是$207\,\mathrm{g/mol}$，每个原子有 4 个外层电子。设它们都像自由电子一样参加:term[超导]{id="physics.condensed-matter.superconductivity"}，估计:term[伦敦穿透深度]{id="physics.condensed-matter.london-penetration-depth"}。2005 年用 μ 子量两块铅膜，推出的$\lambda$是$55$到$59\,\mathrm{nm}$。差在哪里？

**为什么想到这么做**：$\lambda$的式子里，别的都是常数，只有$n_{\mathrm s}$要估。数一数电子，就有了一个起点。对不上时，再问式子里哪一个量不能这样代。

**推导**：每立方米铅里的外层电子数是

$$
n=4\times\frac{1.13\times10^7}{207}\times6.02\times10^{23}\approx1.31\times10^{29} .
$$

代进去，

$$
\lambda=\sqrt{\frac{9.11\times10^{-31}}{4\pi\times10^{-7}\times1.31\times10^{29}\times(1.60\times10^{-19})^2}}\,\mathrm m\approx15\,\mathrm{nm} .
$$

量到的约是它的 4 倍。$\lambda^2$和$\frac{n_{\mathrm s}}m$成反比。所以真正起作用的$\frac{n_{\mathrm s}}m$，约只有这样数出来的十五分之一。

晶格里的电子推起来不像自由电子，外层的 4 个也不全算数。$\lambda$量不出$n_{\mathrm s}$和$m$各是多少，只量得出它们的比。

一个量都没有拟合，算的是十几纳米，量的是几十纳米，相差几倍。总不是几毫米，也不是一个原子。这就值得接着信下去。

### 例 2　铅托得起多厚的磁铁

1947 年，莫斯科的阿尔卡季耶夫（Vladimir Arkadiev）发表了一张照片。一小块磁钢悬在:term[超导]{id="physics.condensed-matter.superconductivity"}的铅盘上面，边长 4、4、10 毫米。

设铅盘是$4.2\,\mathrm K$，${B_{\mathrm c}(0)=80.3\,\mathrm{mT}}$，${T_{\mathrm c}=7.19\,\mathrm K}$。磁铁又宽又平，贴近铅面。铅面每平方厘米最多托得起多少克？钕磁铁每立方厘米$7.5\,\mathrm g$，最厚能有多厚？

**为什么想到这么做**：托力就是磁铁受的力，和铅受的力大小相等、方向相反。铅只在表面一层里有电流，这层电流在磁场里受力。磁场在这一层里怎样变，前面刚算出来。

**推导**：铅面上的磁场是$B_0$，和铅面平行。每单位体积受力$\vb J\times\vb B$，指向铅的深处，大小是$JB$。把整层加起来，每单位面积的力是

$$
p=\int_0^\infty\frac{B_0}{\mu_0\lambda}e^{-x/\lambda}\cdot B_0e^{-x/\lambda}\dd x=\frac{B_0^2}{2\mu_0} .
$$

$\lambda$约掉了。磁场像有压强一样，往铅里压。反过来，磁铁被往上推。

铅面上的磁场不能超过:term[临界磁场]{id="physics.condensed-matter.critical-field"}。照经验公式，$4.2\,\mathrm K$时

$$
B_{\mathrm c}=80.3\times\Bigl(1-\frac{4.2^2}{7.19^2}\Bigr)\,\mathrm{mT}\approx52.9\,\mathrm{mT} .
$$

所以压强最多约$1.1\times10^3\,\mathrm{Pa}$，除以$9.8\,\mathrm{m/s^2}$，每平方厘米约$11\,\mathrm g$。钕磁铁最厚约$1.5\,\mathrm{cm}$。

这是上限，要整片铅面都正好在临界磁场上。真的钕磁铁，贴着表面的磁场常有几百毫特。贴上去，那里的铅先就不超导了。磁铁只能浮得高些，铅面上的磁场就弱了，也不均匀，托得起的比这个数少。

阿尔卡季耶夫的磁钢平放只有 4 毫米厚，每平方厘米约 3 克，离上限还远。

$\frac{B^2}{2\mu_0}$在这里第二次出现，不是巧合。铅面往下退一点，磁场就多占一份体积，超导就少一份。磁场压到$B_{\mathrm c}$时，退一份省下的，正好等于少一份超导要付的，铅面就守不住了。

## 常见误区

- 「:term[超导体]{id="physics.condensed-matter.superconductivity"}里面处处没有磁场。」表面约$\lambda$深的一层里有磁场，挡磁场的电流也在这一层里。要是连这一层也没有，电流就得挤在没有厚度的面上。
- 「超导转变不吸潜热。」没有磁场时是这样。在磁场里，由超导态变成正常态，要吸潜热，$T_{\mathrm c}$和绝对零度这两头才是 0。
- 「${\vb J=-\frac{n_{\mathrm s}e^2}m\vb A}$，电流量得出来，所以矢势本身也量得出来了。」这个式子只在选定的规范里成立。换一个规范，$\nabla\theta$那一项又回来了，和$\vb A$多出来的正好抵消。不靠规范的，是:term[伦敦方程]{id="physics.condensed-matter.london-equation"}里的$\vb B$。
