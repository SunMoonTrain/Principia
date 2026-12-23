---
id: physics.electromagnetism.retarded-potentials
title: |
  推迟势
goal: |
  会写出推迟势，并说明推迟时间的物理意义。
prerequisites: [physics.electromagnetism.gauge-potentials, math.pde.wave-3d]
minutes: 46
summary: |
  场点此刻的势由光走到那里所需时间以前的源决定。
status: reviewed
---

## 这一节要回答的问题

一根很长的直导线，整根导线里的:term[电流]{id="physics.electromagnetism.electric-current"}（electric current）在同一瞬间从零跳到$I_0$。几米外放着一枚小磁针。电磁的变化以光速传开（见[感生电场](lesson:physics.electromagnetism.induced-electric-field)第 8 题），所以开头的几纳秒里，磁针什么也感觉不到。

然后呢？离磁针最近的一段导线，消息先到。远处的一段接一段，陆续到来。磁针那里的:term[磁场]{id="physics.electromagnetism.magnetic-field"}（magnetic field），是不是从零开始，慢慢升到最后的恒定值？

静电学、静磁学的公式，只管源不变的情形。源随时间变化时，要「推迟」多少？什么时候可以不管它？

## 讲解

### 推迟时间

:term[洛伦茨规范]{id="physics.electromagnetism.lorenz-gauge"}（Lorenz gauge）下，标势（scalar potential）和矢势（vector potential）的方程是（见[电磁势与规范变换](lesson:physics.electromagnetism.gauge-potentials#def-lorenz-gauge)）

$$
\lap\varphi-\frac1{c^2}\frac{\partial^2\varphi}{\partial t^2}=-\frac\rho{\varepsilon_0},\qquad
\lap\vb A-\frac1{c^2}\frac{\partial^2\vb A}{\partial t^2}=-\mu_0\vb J .
$$

写成分量，一共四个方程。它们的形式一样，都是以$c$传播的有源波动方程（inhomogeneous wave equation）。

没有源的地方，三维波动方程有球对称的解$\frac{f(t-r/c)}{r}$，见[三维波动方程与惠更斯原理](lesson:math.pde.wave-3d)。它是以$c$从原点向外传播的球面波（spherical wave）。离原点$r$处此刻的值，是原点在$\frac rc$这么久以前「发出」的。

::anchor{id="def-retarded-time"}
光从源点$\vb r'$走到场点$\vb r$，要用时间$\frac{|\vb r-\vb r'|}{c}$。${t_{\mathrm r}=t-\frac{|\vb r-\vb r'|}{c}}$叫作源点$\vb r'$对于场点$\vb r$、时刻$t$的:term[推迟时间]{id="physics.electromagnetism.retarded-time"}（retarded time）。

读法：场点此刻收到的消息，源点是在什么时候发出的。

为什么这样定义：$t_{\mathrm r}$时刻从源点出发、以光速前进的信号，正好在$t$时刻到达场点。下面会看到，势的变化正是以这个速度传播的。所以场点此刻的势，只由各个源点在各自的推迟时间的状态决定。

离场点远近不同的源点，推迟时间也不同。抬头看星空就是这样。同一眼看到的星光，近处的星发出得晚，远处的星发出得早。

边界情况：源点就在场点上时，${t_{\mathrm r}=t}$。源变化得很慢，场点又离得近时，推迟可以不计（例 2）。

### 推迟势

::anchor{id="thm-retarded-potentials"}
定理（:term[推迟势]{id="physics.electromagnetism.retarded-potentials"}，retarded potentials）：真空里，:term[电荷]{id="physics.electromagnetism.electric-charge"}（electric charge）和:term[电流]{id="physics.electromagnetism.electric-current"}分布在有限的区域里。除了它们自己发出的波，没有从远处射来的:term[电磁波]{id="physics.electromagnetism.em-wave"}（electromagnetic wave）。这时:term[洛伦茨规范]{id="physics.electromagnetism.lorenz-gauge"}下的电磁势（electromagnetic potentials）可以取${\varphi(\vb r,t)=\frac{1}{4\pi\varepsilon_0}\int\frac{\rho(\vb r',t_{\mathrm r})}{|\vb r-\vb r'|}\dd V'}$，${\vb A(\vb r,t)=\frac{\mu_0}{4\pi}\int\frac{\vb J(\vb r',t_{\mathrm r})}{|\vb r-\vb r'|}\dd V'}$，其中${t_{\mathrm r}=t-\frac{|\vb r-\vb r'|}{c}}$是各个源点的:term[推迟时间]{id="physics.electromagnetism.retarded-time"}。

读法：和:term[静电势]{id="physics.electromagnetism.electric-potential"}（electrostatic potential）、:term[恒定电流]{id="physics.electromagnetism.steady-current"}（steady current）的矢势只差一处。$\rho$、$\vb J$不取此刻的值，而取推迟时间的值。源不随时间变时，两者完全一样。

:::proof
**证明思路**：方程是线性的。可以把源切成小块，分别求解，再相加。

先看放在原点的一小块，它的电量$q(t)$随时间变化。原点以外没有源，可以用球对称的解$\frac{f(t-r/c)}{r}$。只取向外传播的，因为没有从远处射来的波。

离原点很近时，推迟不计，这个解就是$\frac{f(t)}r$。它要和这一时刻的库仑势$\frac{q(t)}{4\pi\varepsilon_0r}$一样，才能在原点给出:term[泊松方程]{id="physics.electromagnetism.poisson-equation"}（Poisson's equation）的源项。所以

$$
\varphi=\frac{q(t-r/c)}{4\pi\varepsilon_0r} .
$$

把小块挪到$\vb r'$处，对所有小块求和，就得到$\varphi$。$\vb A$的每个分量满足形式相同的方程，做法一样。

这样求出的势，还要满足洛伦茨规范条件。第 5 题来验证，那里要用到:term[电荷守恒]{id="physics.electromagnetism.charge-conservation"}（conservation of charge）。
:::

为什么说「可以取」：洛伦茨规范没有把势完全定死，见[电磁势与规范变换](lesson:physics.electromagnetism.gauge-potentials)第 5 题。推迟势是其中最方便的一组。算出的场和选哪一组无关。

求场还是用原来的办法，${\vb E=-\nabla\varphi-\pdv{\vb A}t}$，${\vb B=\curl\vb A}$。求导时要当心：推迟时间也随场点变，所以会多出含$\pdv\rho t$、$\pdv{\vb J}t$的项。远处按$\frac1r$衰减、带走能量的辐射，正来自这些项（见[电偶极辐射](lesson:physics.electromagnetism.dipole-radiation)）。

能不能省点事，不求势，直接去改:term[库仑定律]{id="physics.electromagnetism.coulomb-law"}（Coulomb's law）和:term[毕奥-萨伐尔定律]{id="physics.electromagnetism.biot-savart-law"}（Biot–Savart law）？也就是把里面的源换成推迟时间的值。第 6 题拿例 1 的导线来试。

把推迟时间换成$t+\frac{|\vb r-\vb r'|}{c}$，得到的是「超前势」（advanced potentials）。它数学上也满足同样的方程。为什么不用它，第 7 题来谈。

黎曼（Bernhard Riemann）在 1858 年就提出，势以有限的速度传播，论文到他去世以后才发表。洛伦茨（Ludvig Lorenz）在 1867 年写出了这里的推迟势，洛伦茨规范条件在他的结果里成立。

### 什么时候可以不管推迟

::anchor{id="def-quasi-static"}
源变化的频率是$f$，相应的波长是${\lambda=\frac cf}$。源的尺寸$l$和场点到源的距离都比$\lambda$小得多时，推迟可以不计，各处的势由此刻的:term[电荷]{id="physics.electromagnetism.electric-charge"}、:term[电流]{id="physics.electromagnetism.electric-current"}决定。这样处理叫作:term[准静态]{id="physics.electromagnetism.quasi-static"}（quasi-static）近似。

读法：消息走到的时候，源还几乎是老样子。

为什么这样定义：光走过整个源，用时$\frac lc$。源变化一个周期，用时$\frac1f$。${l\ll\lambda}$就是说，前一个时间比后一个短得多。

这时各源点的:term[推迟时间]{id="physics.electromagnetism.retarded-time"}相差无几。场点离得也近，它们就都和此刻相差无几。

准静态近似下，静电学、静磁学的公式在每一时刻照样适用，只是电荷、电流随时间慢慢变。:term[磁场]{id="physics.electromagnetism.magnetic-field"}在变，:term[电场]{id="physics.electromagnetism.electric-field"}（electric field）里就还要加上感生的一份$-\pdv{\vb A}t$。:term[电磁感应]{id="physics.electromagnetism.electromagnetic-induction"}（electromagnetic induction）和:term[交流电]{id="physics.electromagnetism.alternating-current"}（alternating current）那几节，用的都是这种近似。

频率$50\,\mathrm{Hz}$的交流电，波长约$6000\,\mathrm{km}$。家里的供电线路都满足这个条件。

边界情况：手机信号的频率，多在几百兆赫兹到几吉赫兹，波长只有几厘米到几十厘米。电路板上长一点的走线，就不能再当作准静态。:term[电容器]{id="physics.electromagnetism.capacitor"}（capacitor）的极板要是也有几厘米大，两板之间的场就不再均匀，见[位移电流与麦克斯韦方程组](lesson:physics.electromagnetism.maxwell-equations)第 6 题。

## 几何图像

:::anim{component="function-plot"}
range: { x: [0, 6], y: [0, 4] }
functions:
  - expr: "(1 + sign(ct - x))/2*ct/(x*sqrt(max(ct^2 - x^2, 1e-12)))"
    label: |
      电流突然接通以后的磁场
  - expr: "1/x"
    label: |
      恒定电流的磁场$\frac{\mu_0I_0}{2\pi s}$
sliders:
  - name: ct
    min: 0.5
    max: 6
    step: 0.25
    default: 2
    label: |
      接通以后经过的时间乘以$c$
:::

动画画的是例 1：长直导线里的:term[电流]{id="physics.electromagnetism.electric-current"}在${t=0}$时突然从零变成$I_0$。横轴是到导线的距离$s$，以任选的长度$L$为单位。纵轴是:term[磁场]{id="physics.electromagnetism.magnetic-field"}，以$\frac{\mu_0I_0}{2\pi L}$为单位。

${s>ct}$的地方，还没有收到电流接通的消息，磁场为零。消息的前沿以光速向外推进。前沿后面的磁场，比:term[恒定电流]{id="physics.electromagnetism.steady-current"}的磁场大，随着时间增长逐渐降到它。

在这个理想化的模型里，前沿处的磁场是无穷大，因为电流是在一瞬间接通的。实际的电流总要用一点时间升起来。

## 例题

### 例 1　突然接通的长直导线

一根无限长的直导线，各处都没有净:term[电荷]{id="physics.electromagnetism.electric-charge"}。${t<0}$时没有:term[电流]{id="physics.electromagnetism.electric-current"}。从${t=0}$起，整根导线里的电流同时变成恒定的$I_0$，沿$+z$方向。求离导线$s$处的矢势、:term[电场]{id="physics.electromagnetism.electric-field"}（electric field）和:term[磁场]{id="physics.electromagnetism.magnetic-field"}。

**为什么想到这么做**：用:term[推迟势]{id="physics.electromagnetism.retarded-potentials"}。导线没有净电荷，标势为零，只要算矢势。此刻的场点，只「看得到」:term[推迟时间]{id="physics.electromagnetism.retarded-time"}${t_{\mathrm r}\ge0}$的那一段导线。那一段到场点的距离不超过$ct$，也就是${|z|\le\sqrt{c^2t^2-s^2}}$。

定理要求源分布在有限的区域里。实际的导线很长，却有两端，电流一直流，两端会积起电荷。不过两端的消息走到场点以前，那里的势和场跟导线无限长时一样。

**推导**：${t<\frac sc}$时，看得到的这一段不存在，场为零。${t>\frac sc}$时，记${z_0=\sqrt{c^2t^2-s^2}}$，矢势是

$$
\vb A=\frac{\mu_0I_0}{4\pi}\int_{-z_0}^{z_0}\frac{\dd z}{\sqrt{s^2+z^2}}\,\uv z=\frac{\mu_0I_0}{2\pi}\ln\frac{ct+\sqrt{c^2t^2-s^2}}{s}\,\uv z .
$$

求导得到

$$
\begin{aligned}
\vb E&=-\pdv{\vb A}t=-\frac{\mu_0I_0c}{2\pi\sqrt{c^2t^2-s^2}}\,\uv z,\\
\vb B&=\curl\vb A=-\pdv{A_z}s\,\uv\psi=\frac{\mu_0I_0}{2\pi s}\cdot\frac{ct}{\sqrt{c^2t^2-s^2}}\,\uv\psi .
\end{aligned}
$$

时间很长以后，电场趋于零，磁场趋于:term[恒定电流]{id="physics.electromagnetism.steady-current"}的$\frac{\mu_0I_0}{2\pi s}$。电场和电流反向，阻碍电流的增长，和:term[感生电场]{id="physics.electromagnetism.induced-electric-field"}（induced electric field）的方向一致。

开头的问题有了答案：磁场不是慢慢升上去的。它一来就最强，然后往下降，降到恒定电流的值。

道理在矢势里。前沿刚扫过时，靠里的地方矢势已经涨起来，前沿外面还是零。矢势沿$s$方向变得最陡，磁场就最强。以后外面的矢势也涨上来，这个陡劲才慢慢降到恒定时的样子。

### 例 2　什么时候可以不管推迟

一块电路板长$10\,\mathrm{cm}$。

（1）光从板的一端走到另一端，要多少时间？

（2）对$50\,\mathrm{Hz}$的:term[交流电]{id="physics.electromagnetism.alternating-current"}和$2.4\,\mathrm{GHz}$的无线信号，这段时间各占周期的多少？

**为什么想到这么做**：推迟能不能忽略，要比较光走过源的时间和源变化的周期。

**推导**：（1）${\frac lc=\frac{0.10}{3.00\times10^8}\,\mathrm s\approx3.3\times10^{-10}\,\mathrm s}$。

（2）$50\,\mathrm{Hz}$的周期是$0.020\,\mathrm s$，比值约$1.7\times10^{-8}$。推迟完全可以不计，板上各处的:term[电流]{id="physics.electromagnetism.electric-current"}、:term[电荷]{id="physics.electromagnetism.electric-charge"}可以当作同时变化。

$2.4\,\mathrm{GHz}$的周期约$4.2\times10^{-10}\,\mathrm s$，比值约$0.8$。信号还没走完整块板，源已经变了将近一个周期。板上同一时刻各处的电压可以相差很大，必须当作波来处理。

这里用的是真空里的光速。信号沿板上的走线还要走得慢些，比值更大。高速电路板上的走线要按传输线（transmission line）来设计，就是这个原因。

## 常见误区

- 「算:term[推迟势]{id="physics.electromagnetism.retarded-potentials"}，就是把整个源在某一个较早时刻的样子，代进静电学、静磁学的公式。」各个源点离场点远近不同，:term[推迟时间]{id="physics.electromagnetism.retarded-time"}就各不相同。拼起来的，一般不是源在哪一个时刻的样子。
- 「推迟势说明，:term[库仑规范]{id="physics.electromagnetism.coulomb-gauge"}（Coulomb gauge）里瞬时变化的标势是错的。」两种规范的势不同，求出的:term[电场]{id="physics.electromagnetism.electric-field"}、:term[磁场]{id="physics.electromagnetism.magnetic-field"}一样。库仑规范下，标势的瞬时变化不传递任何信号（见[电磁势与规范变换](lesson:physics.electromagnetism.gauge-potentials)第 8 题）。
- 「有了推迟势，静电学、静磁学的结果在变化的情形下都不能用了。」源的尺寸和到场点的距离都远小于波长时，推迟可以不计。这就是:term[准静态]{id="physics.electromagnetism.quasi-static"}近似，那些结果照样能用（例 2）。
