---
id: physics.electromagnetism.inductance
title: |
  自感、互感与磁场的能量
goal: |
  会求自感和互感，并把磁场能量写成$\frac{1}{2}LI^2$和能量密度的积分。
prerequisites: [physics.electromagnetism.faraday-law, physics.electromagnetism.vector-potential]
minutes: 51
summary: |
  磁通量和电流成正比，比例系数是电感；磁场能量密度是$\frac{B^2}{2\mu_0}$。
status: reviewed
---

## 这一节要回答的问题

把手机放在无线充电板上，没有插线，电量却在涨。板里有一个线圈，手机里也有一个，中间隔着塑料和玻璃。板里的:term[电流]{id="physics.electromagnetism.electric-current"}（electric current）怎么管得到手机里的线圈？手机往旁边挪开几厘米，为什么就充不进去了？

线圈的电流变化，还会在它自己身上产生:term[感应电动势]{id="physics.electromagnetism.induced-emf"}（induced electromotive force），阻碍这个变化。所以把电流从零建立起来，要做功。这些能量存到哪里去了？

## 讲解

### 互感

线圈 1 通有:term[电流]{id="physics.electromagnetism.electric-current"}$I_1$。它的:term[磁场]{id="physics.electromagnetism.magnetic-field"}（magnetic field）由:term[毕奥-萨伐尔定律]{id="physics.electromagnetism.biot-savart-law"}（Biot–Savart law）给出，处处和$I_1$成正比。所以穿过线圈 2 的:term[磁通量]{id="physics.electromagnetism.magnetic-flux"}（magnetic flux）$\Phi_{21}$也和$I_1$成正比。线圈有$N$匝时，「穿过线圈的磁通量」指各匝的磁通量之和。

::anchor{id="def-mutual"}
两个线圈的形状和位置都不变，周围没有铁这类会强烈磁化的材料时，${\Phi_{21}=M_{21}I_1}$。比例系数$M_{21}$叫作线圈 1 对线圈 2 的:term[互感]{id="physics.electromagnetism.mutual-inductance"}（mutual inductance），单位是亨利（henry），记作$\mathrm H$，${1\,\mathrm H=1\,\mathrm{Wb/A}=1\,\mathrm{V\,s/A}}$。

读法：线圈 1 通上$1\,\mathrm A$的电流，线圈 2 里就有多少磁通量。

为什么这样定义：$M_{21}$和电流多大无关，只由两个线圈的形状、大小、相对位置和周围的物质决定。

线圈 1 的电流变化时，由:term[法拉第定律]{id="physics.electromagnetism.faraday-law"}（Faraday's law of induction），线圈 2 里的:term[感应电动势]{id="physics.electromagnetism.induced-emf"}是

$$
\mathcal E_2=-M_{21}\dv{I_1}t .
$$

所以互感量的是，一个线圈的电流变化在另一个线圈里引起:term[电动势]{id="physics.electromagnetism.electromotive-force"}（electromotive force）的本领。

边界情况有这样几种：

- 两个同轴的线圈，离得越远，互感越小。
- 互感可以是零。例如小线圈的平面和大线圈在那里的磁场平行，磁通量就是零。
- $M_{21}$可以是负数，正负取决于两个线圈各自绕行方向的选法。
- 旁边有铁时，磁通量和电流不严格成正比，$M_{21}$就随电流变。

无线充电靠的就是互感。板里的电流每秒来回十几万次，它的磁场穿过手机里的线圈，也跟着变。两个线圈对准、贴近时，互感只有几微亨。可是电流变得极快，电动势也有好几伏。

手机往旁边一挪，穿过它的磁通量少了，互感变小，电动势不够，就充不进去了。

::anchor{id="thm-neumann"}
定理（诺伊曼公式，Neumann formula）：两个线圈由很细的导线绕成、周围是真空时，${M_{21}=\frac{\mu_0}{4\pi}\oint_1\oint_2\frac{\dd\vb l_1\cdot\dd\vb l_2}{|\vb r_1-\vb r_2|}}$，两重积分分别沿两个线圈。它对两个线圈对称，所以${M_{12}=M_{21}}$，可以只写一个$M$。

读法：甲对乙的影响有多大，乙对甲的影响就有多大，哪怕一个大、一个小。

证明思路：线圈 1 的:term[磁矢势]{id="physics.electromagnetism.vector-potential"}（magnetic vector potential）由[它的积分公式](lesson:physics.electromagnetism.vector-potential#thm-vector-potential-integral)给出，

$$
\vb A_1(\vb r)=\frac{\mu_0I_1}{4\pi}\oint_1\frac{\dd\vb l_1}{|\vb r-\vb r_1|} .
$$

穿过线圈 2 的磁通量，等于[$\vb A_1$沿线圈 2 的环量](lesson:physics.electromagnetism.vector-potential#thm-flux-circulation)，即${\Phi_{21}=\oint_2\vb A_1\cdot\dd\vb l_2}$。代入，再除以$I_1$，就是定理。式子里交换 1、2 不变。

1845 年，诺伊曼（Franz Neumann）在他的:term[电磁感应]{id="physics.electromagnetism.electromagnetic-induction"}（electromagnetic induction）理论里给出了这个积分。

${M_{12}=M_{21}}$并不显然。设线圈 1 很大、线圈 2 很小。算$\Phi_{21}$，只要知道大线圈在小线圈那里的磁场。算$\Phi_{12}$，却要把小线圈的磁场在大线圈围成的面上积分。

两种算法完全不同，第 5 题把两种都算一遍。

### 自感

::anchor{id="def-self"}
线圈的形状不变，周围没有铁这类会强烈磁化的材料时，它自己的:term[电流]{id="physics.electromagnetism.electric-current"}$I$产生的:term[磁场]{id="physics.electromagnetism.magnetic-field"}，穿过它自己的:term[磁通量]{id="physics.electromagnetism.magnetic-flux"}$\Phi$和$I$成正比，${\Phi=LI}$。比例系数$L$叫作这个线圈的:term[自感]{id="physics.electromagnetism.self-inductance"}（self-inductance），也常叫电感（inductance）。电流变化时，线圈里的:term[自感电动势]{id="physics.electromagnetism.electromotive-force"}是${\mathcal E=-L\dv It}$。

读法：$L$越大，电流越难改变，像质量大的物体不容易加速。

为什么这样定义：自感电动势总是阻碍电流的变化，这正是:term[楞次定律]{id="physics.electromagnetism.lenz-law"}（Lenz's law）。

- 电流增大时，自感电动势和电流反向，阻碍它增大。
- 电流减小时，自感电动势和电流同向，阻碍它减小。

1832 年，亨利（Joseph Henry）研究线圈很多的电路，认出了电路对自己也有感应（第 7 题）。1893 年，电感的单位以他的名字命名。

边界情况：紧挨细导线的磁场按$\frac1s$增大。设想导线细到没有粗细，磁通量就对数发散，自感是无穷大。真实的导线有一定的粗细，自感才有限。

::anchor{id="thm-solenoid-l"}
定理（长:term[螺线管]{id="physics.electromagnetism.solenoid"}（solenoid）的自感）：螺线管长为$l$、横截面积为$A$、均匀地共绕$N$匝，管里是真空，长度远大于粗细。每单位长度有${n=\frac Nl}$匝，它的自感是${L=\mu_0n^2Al=\frac{\mu_0N^2A}{l}}$。

读法：自感和匝数的平方成正比。匝数多了，磁场变强，被它穿过的匝数也变多，两样都起作用。

证明思路：电流为$I$时，[管内磁场](lesson:physics.electromagnetism.ampere-law#thm-solenoid)是$\mu_0nI$，每一匝的磁通量是$\mu_0nIA$。一共有${N=nl}$匝，合起来是$\mu_0n^2AlI$，除以$I$就是自感。

管里也可以填满:term[线性磁介质]{id="physics.electromagnetism.linear-magnetic-material"}（linear magnetic material）。设它的:term[相对磁导率]{id="physics.electromagnetism.relative-permeability"}（relative permeability）是$\mu_{\mathrm r}$，磁场就变成$\mu_{\mathrm r}$倍，自感也变成$\mu_{\mathrm r}$倍（见[磁场强度与线性磁介质](lesson:physics.electromagnetism.magnetic-intensity)）。铁不严格是线性的，但也能让磁场强得多，所以线圈常绕在铁芯上。

### 磁场的能量

::anchor{id="thm-energy-li2"}
定理（线圈储存的能量）：线圈的:term[自感]{id="physics.electromagnetism.self-inductance"}$L$是常数。把它的:term[电流]{id="physics.electromagnetism.electric-current"}从零增加到$I$，电源要克服:term[自感电动势]{id="physics.electromagnetism.electromotive-force"}做功${U=\frac12LI^2}$。电流减小到零时，这些能量又全部还给电路。

读法：建立电流要先付一笔能量，电流退下去时如数归还。它和$I^2$成正比，像动能和速度的平方成正比。

证明思路：电流为$i$、正在增大时，自感电动势是$-L\dv it$。电源要多出[功率](lesson:physics.electromagnetism.dc-circuits#thm-power)$Li\dv it$来推动电流。从零积到$I$，

$$
U=\int_0^ILi\,\dd i=\frac12LI^2 .
$$

这和:term[电阻]{id="physics.electromagnetism.resistance"}（resistance）上的:term[焦耳热]{id="physics.electromagnetism.joule-heating"}（Joule heating）不同，不会变成热。电流减小时，自感电动势反过来推动电流，把能量还回来。

::anchor{id="thm-magnetic-energy-density"}
定理（:term[磁场]{id="physics.electromagnetism.magnetic-field"}储存的能量）：电流分布在有限的区域里，变化得足够慢，周围没有:term[磁介质]{id="physics.electromagnetism.magnetic-material"}（magnetic material）。那么克服:term[感应电动势]{id="physics.electromagnetism.induced-emf"}、建立这些电流所做的功是${U=\frac{1}{2\mu_0}\int B^2\,\dd V}$，积分遍及整个空间。把它看成储存在磁场里，磁场的:term[能量密度]{id="physics.electromagnetism.energy-density"}（energy density）就是${u=\frac{B^2}{2\mu_0}}$。

读法：哪里有磁场，哪里就有能量。磁场变成 2 倍，能量密度就变成 4 倍。

证明思路：先看长:term[螺线管]{id="physics.electromagnetism.solenoid"}，

$$
\frac12LI^2=\frac12\mu_0n^2AlI^2=\frac{(\mu_0nI)^2}{2\mu_0}Al=\frac{B^2}{2\mu_0}Al ,
$$

$Al$正是管里有磁场的体积。

再看一般情形。:term[磁通量]{id="physics.electromagnetism.magnetic-flux"}等于:term[磁矢势]{id="physics.electromagnetism.vector-potential"}的环量，所以

$$
U=\frac12I\Phi=\frac12I\oint\vb A\cdot\dd\vb l=\frac12\int\vb A\cdot\vb J\,\dd V .
$$

把${\vb J=\frac{1}{\mu_0}\curl\vb B}$代进去，用[向量微分恒等式](lesson:math.vector-calculus.vector-identities)，

$$
\vb A\cdot(\curl\vb B)=\vb B\cdot(\curl\vb A)-\divg(\vb A\times\vb B)=B^2-\divg(\vb A\times\vb B) .
$$

最后一项积分后，是很远处一个大曲面上的通量。电流局限在有限区域里，这个通量趋于零。剩下的就是定理。

这和[静电场的能量](lesson:physics.electromagnetism.electrostatic-energy)对应。:term[电场]{id="physics.electromagnetism.electric-field"}（electric field）的能量密度是$\frac{\varepsilon_0}{2}E^2$，磁场的是$\frac{B^2}{2\mu_0}$。单看不变的电流，说能量在电流上还是在磁场里，总数一样。:term[电磁波]{id="physics.electromagnetism.em-wave"}（electromagnetic wave）离开了电流，照样带着能量，所以说能量储存在场里。

两个线圈同时有电流时，

$$
U=\frac12L_1I_1^2+MI_1I_2+\frac12L_2I_2^2 .
$$

中间一项，是两个线圈的磁场叠加后多出来的交叉项，可正可负。

[电容器](lesson:physics.electromagnetism.capacitors)第 7 题里，两个:term[电容器]{id="physics.electromagnetism.capacitor"}（capacitor）用电阻为零的导线接起来，:term[电荷]{id="physics.electromagnetism.electric-charge"}（electric charge）会来回晃荡。那是因为实际的电路总有一点电感。只用一个电容器和一个线圈，就能看清是怎么回事，见第 8 题。

## 几何图像

![两个同轴的圆线圈：线圈 1 的磁场线里，蓝色的几条从线圈 2 里穿过，灰色的从线圈 2 外面绕过去](mutual.svg)

图里是两个同轴的圆线圈过轴线的截面。

- 下面的线圈 1 半径为$1$，通有:term[电流]{id="physics.electromagnetism.electric-current"}。左边的截面电流垂直纸面向外，右边向里。
- 上面的线圈 2 半径为$0.6$，离线圈 1 的距离是$1.1$，只画出两个截面。

曲线是线圈 1 的:term[磁场线]{id="physics.electromagnetism.magnetic-field-line"}（magnetic field line），由:term[毕奥-萨伐尔定律]{id="physics.electromagnetism.biot-savart-law"}精确算出。蓝色的从线圈 2 里穿过，它们所在的那一束:term[磁通量]{id="physics.electromagnetism.magnetic-flux"}就是${\Phi_{21}=MI_1}$。灰色的从线圈 2 外面绕过去，不算在里面。

把线圈 2 移远、变小，或者转到和:term[磁场]{id="physics.electromagnetism.magnetic-field"}平行的方向，穿过它的蓝线变少，:term[互感]{id="physics.electromagnetism.mutual-inductance"}就变小。

## 例题

### 例 1　同轴电缆的自感

接天线的同轴电缆，:term[内导体]{id="physics.electromagnetism.conductor"}（inner conductor）外面隔着一层绝缘，再套一层外导体。把内导体看成半径为$a$的薄壁圆筒，外导体看成半径为$b$的薄壁圆筒。:term[电流]{id="physics.electromagnetism.electric-current"}$I$沿内导体流去、沿外导体流回。求长为$l$的一段电缆的:term[自感]{id="physics.electromagnetism.self-inductance"}，绝缘层当作真空。

**为什么想到这么做**：:term[磁场]{id="physics.electromagnetism.magnetic-field"}只在两个导体之间，可以用两种办法算。一种是数:term[磁通量]{id="physics.electromagnetism.magnetic-flux"}，看有多少穿过两个导体之间的矩形。另一种是先求磁场的能量，再令它等于$\frac12LI^2$。两种算法应该一致。

**推导**：${a<s<b}$时${B=\frac{\mu_0I}{2\pi s}}$，见[安培环路定理](lesson:physics.electromagnetism.ampere-law)例 1，别处为零。取长$l$、从内导体到外导体的矩形，穿过它的磁通量是

$$
\Phi=\int_a^b\frac{\mu_0I}{2\pi s}l\,\dd s=\frac{\mu_0Il}{2\pi}\ln\frac ba .
$$

除以$I$，得

$$
L=\frac{\mu_0l}{2\pi}\ln\frac ba .
$$

再用能量算一遍，

$$
U=\int_a^b\frac{1}{2\mu_0}\Bigl(\frac{\mu_0I}{2\pi s}\Bigr)^2\cdot2\pi sl\,\dd s=\frac{\mu_0I^2l}{4\pi}\ln\frac ba .
$$

令它等于$\frac12LI^2$，得到同一个$L$。

每米电缆的自感只看两个半径之比，而且比值变大时，它增加得很慢。常见的细电缆，$b$是$a$的三倍半左右，每米约$0.25\,\mu\mathrm H$。

### 例 2　螺线管和套在外面的线圈

长:term[螺线管]{id="physics.electromagnetism.solenoid"}每单位长度绕$n$匝，横截面积为$A$。在它中段的外面套一个$N$匝的线圈，形状任意。求两者之间的:term[互感]{id="physics.electromagnetism.mutual-inductance"}。

**为什么想到这么做**：直接算外面线圈的:term[磁场]{id="physics.electromagnetism.magnetic-field"}穿过螺线管的:term[磁通量]{id="physics.electromagnetism.magnetic-flux"}很难。可是互感只有一个，算哪一边都行。螺线管的磁场简单，就先算它在外面线圈里产生的磁通量。

**推导**：螺线管通有:term[电流]{id="physics.electromagnetism.electric-current"}$I$时，管内磁场是$\mu_0nI$，管外为零。外面的线圈每一匝都包住整个管，磁通量都是$\mu_0nIA$。$N$匝一共是$\mu_0nNAI$，所以

$$
M=\mu_0nNA .
$$

外面的线圈做得再大，形状再怪，互感也不变，因为管外没有磁场，多围的面积不算数。

反过来，给外面的线圈通电流$I$，它的磁场处处不同。要把穿过螺线管各匝的磁通量加起来，非常麻烦。可是由${M_{12}=M_{21}}$，不用算就知道，结果也是$\mu_0nNAI$。

## 常见误区

- 「:term[电感]{id="physics.electromagnetism.self-inductance"}就是线圈里的:term[磁通量]{id="physics.electromagnetism.magnetic-flux"}。」电感是磁通量和:term[电流]{id="physics.electromagnetism.electric-current"}之比$\frac{\Phi}{I}$，由线圈本身和周围的物质决定。没有通电流的线圈，照样有电感。
- 「:term[自感电动势]{id="physics.electromagnetism.electromotive-force"}总和电流方向相反。」它阻碍的是电流的变化。电流减小时，自感电动势和电流同向。
- 「线圈储存的能量在导线里。」能量储存在:term[磁场]{id="physics.electromagnetism.magnetic-field"}里，按$\frac{B^2}{2\mu_0}$分布在整个空间。长:term[螺线管]{id="physics.electromagnetism.solenoid"}的能量几乎全在管里的空处。
- 「两个线圈的:term[互感]{id="physics.electromagnetism.mutual-inductance"}一般不对称，${M_{12}\neq M_{21}}$。」诺伊曼公式对两个线圈对称，两者总相等。
