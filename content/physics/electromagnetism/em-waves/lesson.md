---
id: physics.electromagnetism.em-waves
title: |
  真空中的电磁波
goal: |
  会由麦克斯韦方程组推出波动方程，并说明电磁波是横波、传播速度是$c=\frac{1}{\sqrt{\mu_0\varepsilon_0}}$。
prerequisites: [physics.electromagnetism.maxwell-equations, physics.oscillations-waves.waves-in-3d]
minutes: 45
summary: |
  真空中电场和磁场满足波动方程；平面电磁波是横波，以光速传播。
status: reviewed
---

## 这一节要回答的问题

1856 年，韦伯（Wilhelm Weber）和科尔劳施（Rudolf Kohlrausch）公布了一个和光毫不相干的实验。一个充了电的莱顿瓶（Leyden jar），上面的:term[电荷]{id="physics.electromagnetism.electric-charge"}（electric charge）先用静电的斥力量一次。再让它放电，用:term[电流]{id="physics.electromagnetism.electric-current"}（electric current）推动磁针的本事量一次。

两个数一比，得到一个速度，每秒约 31 万千米。几年前，菲佐（Hippolyte Fizeau）用转动的齿轮量出光速，每秒约 31.5 万千米。实验里没有一束光，瓶子和磁针怎么会知道光跑多快？

## 讲解

### 波动方程

真空里没有:term[电荷]{id="physics.electromagnetism.electric-charge"}和:term[电流]{id="physics.electromagnetism.electric-current"}的地方，:term[麦克斯韦方程组]{id="physics.electromagnetism.maxwell-equations"}（Maxwell's equations）是

$$
\begin{aligned}
\divg\vb E&=0, & \curl\vb E&=-\pdv{\vb B}t,\\[6pt]
\divg\vb B&=0, & \curl\vb B&=\frac{1}{c^2}\pdv{\vb E}t,
\end{aligned}
\qquad c=\frac{1}{\sqrt{\mu_0\varepsilon_0}} .
$$

这里$c$只是$\frac{1}{\sqrt{\mu_0\varepsilon_0}}$的简写，还没有说它和光有什么关系。两个旋度方程把:term[电场]{id="physics.electromagnetism.electric-field"}（electric field）和:term[磁场]{id="physics.electromagnetism.magnetic-field"}（magnetic field）连在一起：一个在变化，另一个就有旋度。

::anchor{id="thm-em-wave-equation"}
定理（真空中的波动方程）：真空里没有电荷和电流的地方，电场和磁场的每个直角分量都满足以速度$c$传播的波动方程（wave equation）：${\lap\vb E=\frac{1}{c^2}\frac{\partial^2\vb E}{\partial t^2}}$，${\lap\vb B=\frac{1}{c^2}\frac{\partial^2\vb B}{\partial t^2}}$，${c=\frac{1}{\sqrt{\mu_0\varepsilon_0}}}$。

读法：电场、磁场的起伏会传开，传播的速度由两个电磁学的常数定。

:::proof
**证明思路**：对:term[法拉第定律]{id="physics.electromagnetism.faraday-law"}（Faraday's law of induction）两边取旋度。左边用${\divg\vb E=0}$：

$$
\curl(\curl\vb E)=\nabla(\divg\vb E)-\lap\vb E=-\lap\vb E .
$$

右边先对$t$求导还是先取旋度都一样，再用:term[安培-麦克斯韦定律]{id="physics.electromagnetism.ampere-maxwell-law"}（Ampère–Maxwell law）：

$$
-\pdv{}{t}(\curl\vb B)=-\frac{1}{c^2}\frac{\partial^2\vb E}{\partial t^2} .
$$

两边相等，就是$\vb E$的方程。对安培-麦克斯韦定律取旋度，同样得到$\vb B$的方程。
:::

边界情况：反过来不成立。只满足波动方程的场，不一定满足方程组，两个旋度方程还规定了$\vb E$和$\vb B$怎样配对。下一小节的平面波就要多加几个条件。

这就回答了开头的问题。韦伯和科尔劳施量的数，换成今天的写法就是$\frac{1}{\sqrt{\mu_0\varepsilon_0}}$。$\varepsilon_0$管静电力，$\mu_0$管电流的磁力，两者一起定下电磁场的起伏跑多快。

它又和光速这样接近，麦克斯韦由此推断，光就是这样的波。瓶子并不知道光，是光本来就由电场和磁场组成。

今天代入$\mu_0$和$\varepsilon_0$，得${c\approx2.998\times10^8\,\mathrm{m/s}}$。:term[毕奥-萨伐尔定律]{id="physics.electromagnetism.biot-savart-law"}（Biot–Savart law）那一节提到的${\mu_0\varepsilon_0=\frac{1}{c^2}}$，说的就是这件事。

现在的国际单位制把它倒过来用。1983 年起，米由光速定义，光速取精确值$299\,792\,458\,\mathrm{m/s}$。2019 年修订以后，$\mu_0$和$\varepsilon_0$都是测量值，满足${\mu_0\varepsilon_0c^2=1}$。

::anchor{id="def-em-wave"}
真空中方程组的这种解，电场和磁场互相维持、以光速$c$在空间传播，叫作:term[电磁波]{id="physics.electromagnetism.em-wave"}（electromagnetic wave）。

读法：会自己往前跑的电场和磁场。

为什么这样定义：波里没有什么介质在振动，振动的就是场本身。它离开了产生它的电荷和电流，照样传播，还带着能量（见[电磁波的能量与强度](lesson:physics.electromagnetism.em-wave-energy)）。它带不带动量，第 8 题来猜。

一个电荷挪动以后，远处的电荷要过一段时间，才受到变化了的力（见[电场](lesson:physics.electromagnetism.electric-field)第 7 题）。变化是以电磁波的形式传开的。

边界情况：频率很低时，波长很长。$50\,\mathrm{Hz}$的波长是$6000\,\mathrm{km}$，比实验室里的电路大得多，电路各处的场可以看成同时变化。前面讲电路时，默认的就是这种情形。

### 平面电磁波

最简单的解是平面波（plane wave）。它的场只随一个方向的坐标和时间变化（见[平面波与球面波](lesson:physics.oscillations-waves.waves-in-3d)）。

::anchor{id="thm-plane-wave"}
定理（:term[平面电磁波]{id="physics.electromagnetism.em-wave"}）：设${\vb E_0\ne\vb 0}$，$\uv n$是单位矢量，${\vb k=k\uv n}$是波矢（wave vector），${k>0}$，${\omega>0}$。平面简谐波（plane harmonic wave）${\vb E=\vb E_0\cos(\vb k\cdot\vb r-\omega t)}$、${\vb B=\vb B_0\cos(\vb k\cdot\vb r-\omega t)}$满足真空中没有电荷和电流时的:term[麦克斯韦方程组]{id="physics.electromagnetism.maxwell-equations"}，当且仅当${\omega=ck}$，$\vb E_0$和$\vb B_0$都垂直于$\uv n$，并且${\vb B_0=\frac1c\uv n\times\vb E_0}$。

读法：波往哪边走、电场朝哪边、有多强，定了这三样，磁场就完全定了。

:::proof
**证明思路**：记${\xi=\vb k\cdot\vb r-\omega t}$。对$\cos\xi$求导，得

$$
\nabla\cos\xi=-\vb k\sin\xi,\qquad \pdv{}{t}\cos\xi=\omega\sin\xi .
$$

由${\divg\vb E=-\vb k\cdot\vb E_0\sin\xi=0}$，得${\vb k\cdot\vb E_0=0}$。:term[磁场]{id="physics.electromagnetism.magnetic-field"}同理。

:term[法拉第定律]{id="physics.electromagnetism.faraday-law"}的左边是$-(\vb k\times\vb E_0)\sin\xi$，右边是$-\omega\vb B_0\sin\xi$。所以

$$
\vb B_0=\frac1\omega\vb k\times\vb E_0 .
$$

$\vb E$还要满足波动方程，代进去得${\omega=ck}$，于是${\frac{\vb k}{\omega}=\frac{\uv n}{c}}$。反过来，这些条件都满足时，:term[安培-麦克斯韦定律]{id="physics.electromagnetism.ampere-maxwell-law"}也成立，它给出的是同一个关系。
:::

定理里$\vb E$和$\vb B$写成同相，这也是方程组要求的。让磁场另带一个相位差，法拉第定律两边就对不上了。

由定理，平面电磁波有这几条性质：

- $\vb E$、$\vb B$、$\vb k$两两垂直，它是横波（transverse wave）。
- $\vb E\times\vb B$沿着传播方向。
- ${|\vb B|=\frac{|\vb E|}{c}}$。
- 单独一列行波（traveling wave）里，电场和磁场同时达到最大，同时为零。

边界情况：这几条说的是单独一列平面波。几列波叠在一起，就不一定都成立，例 2 就是这样。关在空心金属管里传播的电磁波，电场或磁场还会有沿着管子的分量（见[波导](lesson:physics.electromagnetism.waveguides)）。

平面波还有一种对称。把电场换成$c\vb B$，磁场换成$-\frac{\vb E}{c}$，得到的仍是一列满足方程组的平面波，只是电场的方向转了$90^\circ$。这正是[位移电流与麦克斯韦方程组](lesson:physics.electromagnetism.maxwell-equations)第 7 题说的对称。

### 偏振和电磁波谱

::anchor{id="def-wave-polarization"}
:term[电磁波]{id="physics.electromagnetism.em-wave"}里:term[电场]{id="physics.electromagnetism.electric-field"}振动的方向特性，叫作电磁波的:term[偏振]{id="physics.electromagnetism.wave-polarization"}（polarization）。电场始终沿同一条直线振动的平面波，叫作线偏振（linear polarization）的，这条直线的方向叫作偏振方向。

读法：偏振说的是，迎着波看，电场的箭头怎样摆动。

为什么这样定义：传播方向、频率都定了的平面波，电场只能在垂直于传播方向的平面里振动。这个平面里，两个互相垂直的方向各自独立。所以任何一列这样的波，都是两列线偏振波的叠加。两列的相位错开时，合起来的电场怎样动，第 5 题来看。

边界情况：太阳光、灯光由大量原子各自发出，偏振方向快速而杂乱地变化。平均下来，哪个方向都一样（见[偏振](lesson:physics.optics.polarization)）。

方程组对频率没有限制，各种频率的电磁波都存在。按频率从低到高，有无线电波、微波、红外线、可见光、紫外线、X 射线和$\gamma$射线。几个例子：

- 调频广播在$100\,\mathrm{MHz}$附近。
- 微波炉用$2.45\,\mathrm{GHz}$。
- 可见光的波长大约从$400\,\mathrm{nm}$（紫）到$700\,\mathrm{nm}$（红）。
- X 射线的波长大约从$0.01\,\mathrm{nm}$到$10\,\mathrm{nm}$。原子的大小在$0.1\,\mathrm{nm}$上下，正落在这个范围里。

它们在真空里的速度都是$c$。方程组只给出这一个$c$，没说它是相对什么的速度。这成了狭义相对论光速不变的出发点（见[相对性原理与光速不变](lesson:physics.special-relativity.postulates)）。

## 几何图像

![沿 z 方向传播的平面电磁波在某一时刻的样子：电场在竖直平面里振动，磁场在水平平面里振动，两者同相、互相垂直](em-wave.svg)

图里画的是:term[线偏振]{id="physics.electromagnetism.wave-polarization"}的平面波，在某一时刻沿传播方向的样子。:term[电场]{id="physics.electromagnetism.electric-field"}（绿）沿$x$方向，$c\vb B$（蓝）沿$y$方向。斜着画的那根轴是$y$轴，垂直纸面向外。

两者同相，$\vb E\times\vb B$沿$+z$。整个图案以速度$c$向右平移。相邻两个波峰相距一个波长${\lambda=\frac{2\pi}{k}=\frac{c}{f}}$。

:::anim{component="function-plot"}
range: { x: [0, 2], y: [-2.2, 2.2] }
functions:
  - expr: "cos(2*pi*(x - s)) - r*cos(2*pi*(x + s))"
    label: |
      电场的$x$分量，以$E_0$为单位
  - expr: "cos(2*pi*(x - s)) + r*cos(2*pi*(x + s))"
    label: |
      磁场的$y$分量乘以$c$，以$E_0$为单位
sliders:
  - name: s
    min: 0
    max: 1
    step: 0.05
    default: 0
    label: |
      时间，以周期为单位
  - name: r
    min: 0
    max: 1
    step: 0.25
    default: 0
    label: |
      反向传播的那列波的振幅，以$E_0$为单位
:::

动画画的是沿$z$轴（图上写作$x$，以波长为单位）的电场，和:term[磁场]{id="physics.electromagnetism.magnetic-field"}乘以$c$。${r=0}$时只有一列沿$+z$传播的波，两条曲线重合。拖动时间$s$，整个波形向右移。

${r=1}$时，加上一列振幅相同、沿$-z$传播的波，例如被一块:term[导体]{id="physics.electromagnetism.conductor"}（conductor）反射回来的。两条曲线不再重合。电场在一些固定的点上总是零，磁场在另一些点上总是零。波形不再移动，成了:term[驻波]{id="physics.oscillations-waves.standing-wave"}（standing wave），见例 2。

## 例题

### 例 1　调频广播的电磁波

一个调频电台的频率是$100\,\mathrm{MHz}$，某处:term[电场]{id="physics.electromagnetism.electric-field"}的振幅是$0.10\,\mathrm{V/m}$。求波长、波数（wave number）和这里:term[磁场]{id="physics.electromagnetism.magnetic-field"}的振幅。

**为什么想到这么做**：真空中${\lambda f=c}$，${k=\frac{2\pi}{\lambda}}$，频率给了，这两个就定了。平面波里${B_0=\frac{E_0}{c}}$。

**推导**：波长和波数是

$$
\lambda=\frac{c}{f}=\frac{3.00\times10^8}{1.00\times10^8}\,\mathrm m=3.00\,\mathrm m,\qquad k=\frac{2\pi}{\lambda}\approx2.09\,\mathrm{rad/m} .
$$

汽车上接收调频的拉杆天线，常做成四分之一波长，也就是 75 厘米左右。磁场的振幅是

$$
B_0=\frac{E_0}{c}=\frac{0.10}{3.00\times10^8}\,\mathrm T\approx3.3\times10^{-10}\,\mathrm T .
$$

它不到地球磁场的十万分之一。可是这列波在天线里感应出的:term[电动势]{id="physics.electromagnetism.electromotive-force"}（electromotive force），足以被收音机放大。

### 例 2　驻波

一大块理想的平板:term[导体]{id="physics.electromagnetism.conductor"}放在${z=0}$处。一列平面波从${z<0}$那边射来，:term[电场]{id="physics.electromagnetism.electric-field"}是$E_0\cos(kz-\omega t)\,\uv x$。它被板全部反射，反射波的电场是$-E_0\cos(kz+\omega t)\,\uv x$。求板前面的合电场和:term[合磁场]{id="physics.electromagnetism.magnetic-field"}。

**为什么想到这么做**：两列波的场直接相加。反射波沿$-z$传播，它的磁场仍按${\vb B_0=\frac1c\uv n\times\vb E_0}$算，只是${\uv n=-\uv z}$。

**推导**：合电场是

$$
E_0\bigl[\cos(kz-\omega t)-\cos(kz+\omega t)\bigr]\uv x=2E_0\sin kz\sin\omega t\,\uv x .
$$

它在板面${z=0}$上为零，和导体表面电场的切向分量为零相符。

入射波的磁场是$\frac{E_0}{c}\cos(kz-\omega t)\,\uv y$。反射波的磁场是

$$
\frac1c(-\uv z)\times\bigl(-E_0\cos(kz+\omega t)\,\uv x\bigr)=\frac{E_0}{c}\cos(kz+\omega t)\,\uv y .
$$

所以合磁场是$\frac{2E_0}{c}\cos kz\cos\omega t\,\uv y$。

电场总是零的点，在${\sin kz=0}$的地方，那里磁场的起伏最大。磁场总是零的点，电场的起伏最大。相邻两个这样的点隔多远，第 6 题要用。

时间上，两者也差四分之一周期。电场最强时，磁场处处为零。能量在电场和磁场之间来回倒换，像弹簧振子的动能和势能。

## 常见误区

- 「:term[电磁波]{id="physics.electromagnetism.em-wave"}要靠某种介质才能传播。」振动的就是:term[电场]{id="physics.electromagnetism.electric-field"}和:term[磁场]{id="physics.electromagnetism.magnetic-field"}，真空里照样传播。19 世纪的人设想过一种叫以太的介质，它的下场见[相对性原理与光速不变](lesson:physics.special-relativity.postulates)。
- 「电磁波里磁场是电场的$\frac1c$，弱得可以不管。」数值小，只是单位的缘故。真空中的平面波里，磁场储存的能量和电场的一样多（见[电磁波的能量与强度](lesson:physics.electromagnetism.em-wave-energy)）。
- 「平面波是真实存在的波。」它是理想化的模型，真实的波总有边界。离波源很远，只看不大的一块地方，球面波（spherical wave）就近似是平面波。
