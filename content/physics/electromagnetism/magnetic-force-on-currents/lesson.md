---
id: physics.electromagnetism.magnetic-force-on-currents
title: |
  电流受到的磁力
goal: |
  会求载流导线受到的磁力和载流线圈受到的磁力矩，并引入磁矩。
prerequisites: [physics.electromagnetism.lorentz-force, physics.electromagnetism.current-density, physics.newtonian-mechanics.angular-momentum]
minutes: 58
summary: |
  导线里运动的电荷受磁力；线圈受的力矩由磁矩决定。
status: reviewed
---

## 这一节要回答的问题

电动机的线圈一通电就转起来，推它的是:term[磁场]{id="physics.electromagnetism.magnetic-field"}（magnetic field）对运动:term[电荷]{id="physics.electromagnetism.electric-charge"}（electric charge）的力。

可是铜线里的电子漂得极慢。横截面积$1\,\mathrm{mm^2}$的铜线里，:term[电流]{id="physics.electromagnetism.electric-current"}（electric current）是$5\,\mathrm A$时，电子每秒走不到半毫米。磁力又和速度成正比。这么慢的电子，怎么推得动一台电动机？

还有一件怪事。把通电的线圈放进匀强磁场，整个线圈受的合力正好是零。合力是零，它凭什么转起来？

## 讲解

### 载流导线受的力

导线里的:term[载流子]{id="physics.electromagnetism.charge-carrier"}（charge carrier）以:term[漂移速度]{id="physics.electromagnetism.drift-velocity"}（drift velocity）$\vb v_{\mathrm d}$运动，平均每个受磁力$q\vb v_{\mathrm d}\times\vb B$。热运动朝各个方向都有，它带来的磁力平均起来抵消。单位体积里有$n$个，合起来是

$$
nq\vb v_{\mathrm d}\times\vb B=\vb J\times\vb B,
$$

$\vb J$是:term[电流密度]{id="physics.electromagnetism.current-density"}（current density）。

::anchor{id="thm-force-current"}
定理（导线受的磁力）：电流密度为$\vb J$的:term[导体]{id="physics.electromagnetism.conductor"}（conductor），单位体积受磁力$\vb J\times\vb B$。通有:term[电流]{id="physics.electromagnetism.electric-current"}$I$的细导线，它的一小段$\dd\vb l$（方向和电流相同）受力$\dd\vb F=I\,\dd\vb l\times\vb B$，$I\,\dd\vb l$叫作:term[电流元]{id="physics.electromagnetism.current-element"}（current element）。匀强:term[磁场]{id="physics.electromagnetism.magnetic-field"}里长为$L$的一段直导线受力$\vb F=I\vb L\times\vb B$，$\vb L$的大小是$L$，方向和电流相同。导线受的这种磁力，中文教材常叫作安培力（Ampère force）。

读法：力既垂直于导线，又垂直于磁场。导线和磁场垂直时，受的力最大。导线顺着磁场放，就不受力。

:::proof
**证明思路**：单位体积的力上面已经算出。细导线的横截面积是$A$时，一小段的体积是$A\,\dd l$。$\vb J$沿着导线，所以$\vb JA\,\dd l=I\,\dd\vb l$，代入就得到$\dd\vb F$。

直导线在匀强磁场里，各段的力方向相同，加起来是$I\vb L\times\vb B$。
:::

开头的第一个问题，现在可以回答。那根$1\,\mathrm{mm^2}$的铜线通$5\,\mathrm A$，漂移速度约$0.37\,\mathrm{mm/s}$，算法见[电流与欧姆定律](lesson:physics.electromagnetism.current-density)。设磁场是$1\,\mathrm T$，和导线垂直，一个电子平均只受约$6\times10^{-23}\,\mathrm N$的力。

可是一米长的这种铜线里，有$8.5\times10^{22}$个这样的电子，加起来是

$$
ILB=5\,\mathrm A\times1\,\mathrm m\times1\,\mathrm T=5\,\mathrm N .
$$

这一米铜线自己只重约$0.09\,\mathrm N$。每个电子受的力微不足道，靠的是电子多。

磁力直接作用的，是运动的载流子。被推动的却是整根导线，连同不随电流走的金属晶格（lattice）。这一步是怎样传过去的，见第 7 题。

::anchor{id="thm-closed-loop-force"}
定理（匀强磁场里的闭合线圈）：匀强磁场里，通有电流$I$的任一闭合线圈受的合力为零。一段弯曲导线受的力，等于连接它两端的直导线（通同样的电流）受的力，$\vb F=I\,\overrightarrow{PQ}\times\vb B$，$P$、$Q$是电流的起点和终点。

读法：匀强磁场只认导线从哪里出发、到哪里为止，中间怎样弯都不要紧。闭合线圈回到了出发点，合力就是零。

:::proof
**证明思路**：$\vb B$是常矢量，可以提到积分号外：

$$
\vb F=\int I\,\dd\vb l\times\vb B=I\Bigl(\int\dd\vb l\Bigr)\times\vb B .
$$

积分$\int_P^Q\dd\vb l$把一段段位移接起来，总是等于$\overrightarrow{PQ}$，和路径无关。闭合线圈的$P$、$Q$重合，位移为零。
:::

### 线圈受的力矩与磁矩

合力为零，不等于没有作用。线圈各段受的力作用在不同的地方，一般组成力偶（couple），产生力矩（torque），让线圈转起来。这就是开头第二个问题的答案。指南针在:term[地磁场]{id="physics.electromagnetism.magnetic-field"}里转向，电动机的线圈在磁铁之间转动，都是这个力矩。

::anchor{id="def-magnetic-moment"}
通有:term[电流]{id="physics.electromagnetism.electric-current"}$I$、围成面积$a$的平面线圈，它的:term[磁矩]{id="physics.electromagnetism.magnetic-moment"}（magnetic dipole moment）是$\vb m=I\vb a$。$\vb a$的大小是$a$，方向垂直于线圈平面，按右手定则（right-hand rule）确定：右手四指沿电流的方向弯曲时，拇指所指的就是$\vb a$的方向。$N$匝同样的线圈朝同一个方向绕，磁矩是$NI\vb a$。磁矩的单位是$\mathrm{A\,m^2}$。

读法：磁矩把线圈的电流、面积和朝向合成了一个箭头。箭头越长，线圈在同样的磁场、同样的夹角下受的力矩越大。

为什么这样定义：下面的定理说明，匀强磁场里线圈受的力矩只由$\vb m$和$\vb B$决定。线圈是圆的还是方的、电流和面积怎样分配，都无关紧要。[电偶极矩](lesson:physics.electromagnetism.electric-dipole#def-electric-dipole)$\vb p$在匀强:term[电场]{id="physics.electromagnetism.electric-field"}（electric field）里受的力矩，也是同样的形式，所以$\vb m$又叫磁偶极矩。

边界情况：线圈不在一个平面上时，没有确定的线圈平面，$\vb a$怎样取留到[磁偶极子](lesson:physics.electromagnetism.magnetic-dipole#def-vector-area)一节讲。

::anchor{id="thm-torque"}
定理（线圈受的磁力矩）：磁矩为$\vb m$的平面线圈在匀强磁场$\vb B$里，受的合力为零，受的力矩是$\boldsymbol\tau=\vb m\times\vb B$，大小$mB\sin\theta$，$\theta$是$\vb m$和$\vb B$的夹角。对哪一点取力矩，结果都一样。

读法：力矩要把磁矩转到磁场的方向。两者垂直时力矩最大。两者同向或反向时，力矩是零。

:::proof
**证明思路**：先看矩形线圈，边长是$a$和$b$。在这个证明里，$a$暂时表示边长，面积是$ab$。线圈平面里总有一个方向和$\vb B$垂直，先设$b$边沿这个方向。

两条$a$边受的力大小相等、方向相反，在同一条直线上，合力和力矩都为零。

两条$b$边受的力大小都是$IbB$，因为它们和磁场垂直。两个力方向相反，也都垂直于磁场。它们的作用线相距$a\sin\theta$，组成力偶。力矩的大小是

$$
IbB\cdot a\sin\theta=(Iab)B\sin\theta=mB\sin\theta,
$$

方向和$\vb m\times\vb B$相同。力偶的力矩和对哪一点取无关（见[力矩与角动量](lesson:physics.newtonian-mechanics.angular-momentum)）。

任意平面线圈可以分成许多小矩形，$b$边都沿那个和$\vb B$垂直的方向，每个都通电流$I$。相邻两个小矩形的公共边上电流方向相反，力和力矩都抵消，只剩下外边界的作用。各个小矩形的磁矩相加，正是整个线圈的磁矩。
:::

::anchor{id="thm-magnetic-energy"}
定理（磁矩在磁场里的势能）：设匀强磁场$\vb B$里线圈的电流保持不变，磁矩$\vb m$的大小也就不变。把$\vb m$从和$\vb B$垂直的方向转到和$\vb B$成$\theta$角，磁力矩做功$mB\cos\theta$，所以可以定义势能$U=-\vb m\cdot\vb B=-mB\cos\theta$，两者垂直时势能取零。$\vb m$和$\vb B$同向时势能最低，是稳定的平衡位置。反向时势能最高，是不稳定的平衡位置。

读法：磁矩顺着磁场时最安稳，好比小球停在谷底。逆着磁场时也能平衡，却像小球停在山顶，一碰就走。

:::proof
**证明思路**：力矩的大小是$mB\sin\theta$，总是使$\theta$减小。所以转过$\dd\theta$时，它做功$-mB\sin\theta\,\dd\theta$。从$\frac\pi2$积到$\theta$：

$$
-\int_{\pi/2}^{\theta}mB\sin\theta'\,\dd\theta'=mB\cos\theta .
$$

势能取$-mB\cos\theta$，势能的减少恰好等于力矩做的功。
:::

边界情况：这个势能只管磁力矩做的功。线圈转动时，要靠电源才能维持电流不变，电源付出的能量没有算在里面。

小磁针也有磁矩，方向由 S 极指向 N 极。力矩把它转到和磁场同向，所以静止时 N 极指向磁场的方向。

直流电动机里的线圈转过和磁场垂直的位置时，换向器（commutator）把线圈里的电流反向。磁矩跟着反向，力矩就一直朝同一个方向转。

### 霍尔效应

::anchor{id="thm-hall"}
定理（:term[霍尔效应]{id="physics.electromagnetism.hall-effect"}，Hall effect）：宽为$w$、厚为$t$的:term[导体]{id="physics.electromagnetism.conductor"}薄片里，只有一种:term[载流子]{id="physics.electromagnetism.charge-carrier"}，每个带:term[电荷]{id="physics.electromagnetism.electric-charge"}$q$，单位体积里有$n$个。:term[电流]{id="physics.electromagnetism.electric-current"}$I$沿长度方向流动，匀强:term[磁场]{id="physics.electromagnetism.magnetic-field"}$B$垂直于薄片。载流子在磁场里被推向薄片的一侧，稳定以后，两侧之间有:term[电势差]{id="physics.electromagnetism.potential-difference"}（potential difference），大小是$\frac{IB}{n|q|t}$。电流和磁场的方向取定时，它的正负取决于$q$的正负。

读法：电流和磁场不变时，薄片越薄、载流子越稀，电势差越大。电势差的正负，还能告诉我们载流子带哪一种电荷。

:::proof
**证明思路**：载流子受磁力，大小是$|q|v_{\mathrm d}B$，偏向一侧，在那里积累。另一侧留下相反的电荷。两侧之间的横向:term[电场]{id="physics.electromagnetism.electric-field"}$E_{\mathrm H}$越来越强，直到电力和磁力抵消：

$$
|q|E_{\mathrm H}=|q|v_{\mathrm d}B .
$$

所以两侧的电势差是$E_{\mathrm H}w=v_{\mathrm d}Bw$。电流的大小是$I=n|q|v_{\mathrm d}wt$，由它解出$v_{\mathrm d}=\frac{I}{n|q|wt}$，代入即得。

正、负载流子沿相反的方向漂移，受的磁力却朝同一侧。这一侧积累的电荷符号相反，电势差也就反号。
:::

1879 年，霍尔（Edwin Hall）在约翰斯·霍普金斯大学做研究生时，在金箔里发现了这个效应。后来的测量表明，多数金属里的载流子带负电。也有一些金属和许多半导体，电势差的符号像是正电荷在导电。这要用量子力学的:term[能带]{id="physics.quantum-mechanics.energy-band"}理论（band theory）[解释](lesson:physics.quantum-mechanics.bloch-electrons#def-hole)。

半导体里的$n$比金属里小得多，电势差就大得多。所以用半导体做的霍尔元件（Hall sensor）能灵敏地测量磁场。

## 几何图像

![从侧面看匀强磁场里的矩形线圈：两条边受的力一上一下组成力偶，使磁矩转向磁场的方向](coil-torque.svg)

图里:term[磁场]{id="physics.electromagnetism.magnetic-field"}向右，矩形线圈的平面垂直于纸面，从侧面看是一条线段。:term[磁矩]{id="physics.electromagnetism.magnetic-moment"}$\vb m$垂直于它，和磁场成$\theta$角。

左上那条边里的:term[电流]{id="physics.electromagnetism.electric-current"}垂直纸面向外，右下那条边向里。两条边受的力一上一下，大小相同，组成力偶，使$\vb m$顺时针转向$\vb B$。另外两条边受的力在同一条直线上，互相抵消。这和[电偶极子](lesson:physics.electromagnetism.electric-dipole)在匀强:term[电场]{id="physics.electromagnetism.electric-field"}里受的力矩完全对应。

:::anim{component="function-plot"}
range: { x: [-180, 180], y: [-1.3, 1.3] }
functions:
  - expr: "-sin(x*pi/180)"
    label: |
      使$\theta$增大方向的力矩，以$mB$为单位
  - expr: "-cos(x*pi/180)"
    label: |
      势能，以$mB$为单位
:::

动画的横轴是磁矩和磁场的夹角$\theta$，以度为单位，图上写作$x$。力矩只要不是零，就指向势能降低的方向。例如在右半边，除了两端，力矩都为负，使$\theta$减小。

- ${\theta=0}$处势能最低。偏开一点，力矩把它拉回来，是:term[稳定平衡]{id="physics.newtonian-mechanics.stable-equilibrium"}（stable equilibrium）。
- ${\theta=\pm180^\circ}$处势能最高。偏开一点，力矩使它越偏越远，是:term[不稳定平衡]{id="physics.newtonian-mechanics.unstable-equilibrium"}（unstable equilibrium）。

## 例题

### 例 1　半圆形导线受的力

半径为$R$的半圆形导线通有:term[电流]{id="physics.electromagnetism.electric-current"}$I$。它放在匀强:term[磁场]{id="physics.electromagnetism.magnetic-field"}$\vb B$里，磁场垂直于半圆所在的平面。求导线受的合力。

**为什么想到这么做**：直接积分，要把每一小段的力分解再相加。匀强磁场里有一条现成的结论：弯曲导线受的力，等于连接两端的直导线受的力。用它一步就能得到。

**推导**：半圆两端相距$2R$，连接两端的直导线受力$I\cdot2R\cdot B$，方向垂直于直径、在半圆平面里。所以半圆形导线受的合力大小是$2IRB$。

再直接积分核对。取直径沿$x$轴，用半圆上一点和$x$轴的夹角$\psi$作参数。力沿半径方向，$x$分量在左右对称的两点抵消，只剩$y$分量：

$$
\int_0^\pi IBR\sin\psi\,\dd\psi=2IRB .
$$

两种算法一致。半圆的长度是$\pi R$，受的力却只抵得上一段长$2R$的直导线，因为左右两侧的力抵消了一部分。

### 例 2　电子轨道的磁矩

把氢原子里的电子看成以速率$v$在半径为$r$的圆周上运动。求它的:term[磁矩]{id="physics.electromagnetism.magnetic-moment"}和角动量（angular momentum）$\vb L$之间的关系。

**为什么想到这么做**：绕圈的电子相当于一个小电流环。它的:term[电流]{id="physics.electromagnetism.electric-current"}，是每秒经过圆周上某一点的:term[电荷]{id="physics.electromagnetism.electric-charge"}。

**推导**：电子转一圈的时间是$\frac{2\pi r}{v}$，等效电流是$I=\frac{ev}{2\pi r}$。所以磁矩的大小是

$$
m=I\pi r^2=\frac{evr}{2} .
$$

角动量的大小是$L=m_{\mathrm e}vr$，所以$m=\frac{e}{2m_{\mathrm e}}L$。电子带负电，电流和它的运动方向相反，因此

$$
\vb m=-\frac{e}{2m_{\mathrm e}}\vb L .
$$

这个关系和半径、速率都无关。知道电子的轨道角动量，就知道了它的轨道磁矩。

按玻尔（Niels Bohr）的原子模型，最低的轨道上$L=\hbar$，$\hbar$是:term[约化普朗克常量]{id="physics.quantum-mechanics.reduced-planck-constant"}（reduced Planck constant）。这时磁矩的大小是

$$
\frac{e\hbar}{2m_{\mathrm e}}\approx9.274\times10^{-24}\,\mathrm{J/T} .
$$

单位$\mathrm{J/T}$就是$\mathrm{A\,m^2}$。这个量叫作:term[玻尔磁子]{id="physics.quantum-mechanics.bohr-magneton"}（Bohr magneton），是原子磁矩的天然单位。

## 常见误区

- 「闭合线圈在匀强:term[磁场]{id="physics.electromagnetism.magnetic-field"}里会被拉向某个方向。」匀强磁场里闭合线圈受的合力为零，只可能受力矩。磁场不均匀时，合力一般就不是零了（见[磁偶极子](lesson:physics.electromagnetism.magnetic-dipole)）。
- 「:term[磁矩]{id="physics.electromagnetism.magnetic-moment"}的方向就是:term[电流]{id="physics.electromagnetism.electric-current"}的方向。」磁矩垂直于线圈平面，由电流的绕向按右手定则确定。
- 「线圈在磁场里最终会转到线圈平面和磁场平行。」力矩使磁矩转向磁场的方向，稳定时线圈平面和磁场垂直。
- 「:term[霍尔效应]{id="physics.electromagnetism.hall-effect"}的:term[电势差]{id="physics.electromagnetism.potential-difference"}的正负，只由电流和磁场的方向决定。」电流和磁场的方向相同时，带正电和带负电的:term[载流子]{id="physics.electromagnetism.charge-carrier"}被推向同一侧。积累的:term[电荷]{id="physics.electromagnetism.electric-charge"}符号相反，电势差也反号。正是这一点让人能分辨载流子的正负。
