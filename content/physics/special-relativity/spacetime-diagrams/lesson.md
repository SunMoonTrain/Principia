---
id: physics.special-relativity.spacetime-diagrams
title: |
  时空图与光锥
goal: |
  会画时空图，用光锥判断两个事件能否有因果联系，并在图上画出另一个参考系的坐标轴。
prerequisites: [physics.special-relativity.lorentz-transformation]
minutes: 49
summary: |
  横轴$x$、纵轴$ct$画事件；光锥内的事件和顶点的先后，各系相同。
status: reviewed
---

## 这一节要回答的问题

1989 年 3 月 13 日，加拿大魁北克省（Quebec）大停电，几百万人断了电。起因是大约两天半前太阳上的一次爆发。

设想另一次停电，发生在爆发之后仅仅 5 分钟。这笔账还能算到这次爆发头上吗？更奇怪的是，有一艘快飞船经过，按船上的钟，是停电在先，爆发在后。

那么真实的那次停电，会不会也有人说，它发生在爆发之前？

## 讲解

### 时空图

铁路上安排列车，用的是一种图：一条轴是里程，一条轴是时刻，每趟车画成一条线。两条线相交，就是两趟车在那里相会。把这种图用到相对论里，只要改一处：时间乘上光速$c$。

::anchor{id="def-spacetime-diagram"}
以$x$为横轴、$ct$为纵轴，把:term[事件]{id="physics.special-relativity.event"}（event）画成平面上的点、:term[世界线]{id="physics.special-relativity.worldline"}（world line）画成曲线，这样的图叫作:term[时空图]{id="physics.special-relativity.spacetime-diagram"}（spacetime diagram）。

读法：一个点是一件事，说明它在哪里、什么时候发生。一条线是一个物体的经历，越往上越晚。

为什么纵轴用$ct$而不用$t$：这样两个坐标的单位都是长度，快慢可以直接看斜度。

- 沿$x$轴传播的光，${x=\pm ct+\text{常数}}$，是$45^\circ$的斜线。
- 静止的质点，是竖直线。
- 比光慢的质点，世界线处处比$45^\circ$线陡。

边界情况：图上只画了一个空间方向。沿$y$、$z$方向也有运动时，要画成三维图，或者干脆只讨论沿$x$轴的运动。

### 另一个惯性系的坐标轴

一张:term[时空图]{id="physics.special-relativity.spacetime-diagram"}是照某一个:term[惯性系]{id="physics.special-relativity.inertial-frame"}（inertial frame）$S$画的。飞船上的人用的是另一个惯性系$S'$。不必重画一张图，在原图上添两条轴就行。

设$S'$和$S$处于:term[标准位形]{id="physics.special-relativity.standard-configuration"}（standard configuration），相对速度${v>0}$。仍记${\beta=\frac vc}$。

- $ct'$轴是${x'=0}$的:term[事件]{id="physics.special-relativity.event"}，也就是$S'$原点的:term[世界线]{id="physics.special-relativity.worldline"}。它的方程是${x=\beta ct}$。
- $x'$轴是${t'=0}$的事件。由:term[洛伦兹变换]{id="physics.special-relativity.lorentz-transformation"}（Lorentz transformation），${t'=\gamma\bigl(t-\frac{vx}{c^2}\bigr)=0}$，方程是${ct=\beta x}$。

两条轴都过原点。把一个方程里的$x$和$ct$对调，就得到另一个，所以两条轴关于光线${x=ct}$对称。$S'$越快，它们越像剪刀一样向光线合拢。

边界情况：${v<0}$时，两条轴朝另一条光线${x=-ct}$合拢。

::anchor{id="thm-oblique-coordinates"}
定理（读出带撇的坐标）：在$S$的时空图上，$x'$为常数的事件组成平行于$ct'$轴的直线，$t'$为常数的事件组成平行于$x'$轴的直线。${ct'=1}$、${x'=0}$的事件在双曲线${c^2t^2-x^2=1}$上，${x'=1}$、${t'=0}$的事件在双曲线${x^2-c^2t^2=1}$上。

读法：$S'$的方格纸，画到$S$的图上就成了斜格子。线的方向由两条带撇的轴定，格子的大小由双曲线定。

:::proof
**证明**：先看方向。由洛伦兹变换，

$$
x'=\gamma(x-\beta ct),\qquad ct'=\gamma(ct-\beta x) .
$$

$x'$为常数，就是$x-\beta ct$为常数，这些直线和$ct'$轴平行。$t'$为常数，就是$ct-\beta x$为常数，这些直线和$x'$轴平行。

再看刻度。用逆变换求两个单位点在$S$里的坐标：

- ${ct'=1}$、${x'=0}$的事件，${(ct,x)=(\gamma,\gamma\beta)}$。
- ${ct'=0}$、${x'=1}$的事件，${(ct,x)=(\gamma\beta,\gamma)}$。

由${\gamma^2-\gamma^2\beta^2=1}$，它们分别在两条双曲线上。
:::

要读一个事件在$S'$里的坐标，就过这个点作两条带撇的轴的平行线，像斜坐标系（oblique coordinate system）那样读数。别拿尺子去量刻度：带撇的轴上，一个单位在纸面上看起来比不带撇的长。

::anchor{id="def-line-of-simultaneity"}
在$S$的时空图上，$t'$为常数的事件组成的直线叫作$S'$的同时线（line of simultaneity），它们都平行于$x'$轴。

读法：同一条同时线上的事件，在$S'$里是同一时刻发生的。

$S$的同时线是水平的，$S'$的是斜的。在$S$里同时的两个事件在同一条水平线上，就不会在同一条斜线上，所以在$S'$里不同时。这正是:term[同时的相对性]{id="physics.special-relativity.relativity-of-simultaneity"}（relativity of simultaneity）在图上的样子。

### 光锥与因果

太阳上爆发，光要走八分多钟才到地球。这段时间里，地球上还没有东西能受到它的影响。从爆发那一点画出去的光线，就是一条分界线。

::anchor{id="def-light-cone"}
经过:term[事件]{id="physics.special-relativity.event"} O 的所有光线组成的集合，叫作 O 的:term[光锥]{id="physics.special-relativity.light-cone"}（light cone）。只画一个空间方向时，它是过 O 的两条$45^\circ$线，画两个空间方向时是一个圆锥面。

读法：光锥说明从 O 发出的光能走到哪里，又有哪些光能赶到 O。

为什么这样定义：不超过光速的信号，才谈得上把一件事的影响带给另一件事。锥面以外的时空被分成三部分：

- 锥内${t>t_O}$的部分，叫未来。从 O 出发、不超过光速的信号，只能到达这里和这一侧的锥面上。
- 锥内${t<t_O}$的部分，叫过去。能影响 O 的事件，只在这里和这一侧的锥面上。
- 锥外。这里的事件和 O 之间，光也来不及走。

由:term[洛伦兹变换]{id="physics.special-relativity.lorentz-transformation"}下光速不变，光锥在每个:term[惯性系]{id="physics.special-relativity.inertial-frame"}里都是同一个集合。一个事件在锥内还是锥外，各惯性系说法也一样，理由见[间隔不变](lesson:physics.special-relativity.spacetime-interval#thm-interval-invariance)的定理。未来和过去也不会弄混，这是下面要证的。

边界情况：锥面上的事件，只能用光（或别的以光速传播的信号）和 O 联系。

::anchor{id="thm-causal-order"}
定理（因果次序不变）：设事件 P 在 O 的光锥内或锥面上，并且$t_P>t_O$，那么在每个惯性系里 P 都在 O 之后。如果 P 在 O 的光锥外，那么有的惯性系里 P 在 O 之后，有的惯性系里在 O 之前，也有惯性系里两者同时。

读法：光来得及从一件事赶到另一件事，谁先谁后就人人同意。光来不及，先后就因人而异。

:::proof
**证明**：记${\Delta t=t_P-t_O}$，空间位移是$\Delta\vb r$。从$S$换到别的惯性系，可以分几步走。先转动坐标轴，再沿$x$轴作洛伦兹变换，然后再转动、平移。转动和平移不改变时间差，所以只要看沿$x$轴的那一步：

$$
\Delta t'=\gamma\Bigl(\Delta t-\frac{v\Delta x}{c^2}\Bigr) .
$$

先设 P 在锥内或锥面上，${\Delta t>0}$。这时光来得及走完这段距离，${c\Delta t\ge|\Delta\vb r|\ge|\Delta x|}$。又有${|v|<c}$，所以${\Delta x\ne0}$时

$$
\Bigl|\frac{v\Delta x}{c^2}\Bigr|<\frac{|\Delta x|}{c}\le\Delta t .
$$

${\Delta x=0}$时左边是零，也小于$\Delta t$。两种情形下都有${\Delta t'>0}$。

再设 P 在锥外。转动坐标轴，让$\Delta\vb r$沿$x$轴，于是${c|\Delta t|<|\Delta x|}$。取

$$
v=\frac{c^2\Delta t}{\Delta x} ,
$$

它的绝对值小于$c$，这样的惯性系存在，在其中${\Delta t'=0}$。让$v$从这个值往两边稍稍变动，$\Delta t-\frac{v\Delta x}{c^2}$的符号相反。所以$\Delta t'$可正可负。
:::

这个定理保证了因果（causality）不会颠倒。一件事要影响另一件事，中间得有不超过光速的信号，后者就在前者的未来光锥里或锥面上，所有惯性系都同意先后。锥外的两件事先后可以颠倒，但它们之间本来就不可能有因果联系。

## 几何图像

:::anim{component="function-plot"}
range: { x: [-3, 4.5], y: [-1.5, 3] }
functions:
  - expr: "x"
    label: |
      光线$x=ct$
  - expr: "x/u"
    label: |
      $ct'$轴
  - expr: "u*x"
    label: |
      $x'$轴
  - expr: "sqrt(1 + x^2)"
    label: |
      双曲线$c^2t^2-x^2=1$
  - expr: "u*x + sqrt(1 - u^2)"
    label: |
      同时线$ct'=1$
points:
  - { x: "u/sqrt(1 - u^2)", y: "1/sqrt(1 - u^2)" }
sliders:
  - name: u
    min: 0.05
    max: 0.8
    step: 0.01
    default: 0.3
    label: |
      $S'$的速度$\beta=v/c$
:::

图是$S$的:term[时空图]{id="physics.special-relativity.spacetime-diagram"}，横轴$x$、纵轴$ct$。拖动滑块，$S'$的两条坐标轴像剪刀一样向光线合拢，光线始终在两轴正中间。

标出的圆点，是$S'$的钟走到${ct'=1}$的:term[事件]{id="physics.special-relativity.event"}。它总在双曲线上，而且比纵轴上${ct=1}$的点高：从$S$看，$S'$的钟走得慢。

经过圆点的斜线，是$S'$的同时线${ct'=1}$。它和双曲线是什么关系，见第 5 题。

## 例题

### 例 1　在图上读出同时的相对性

站台上有两盏灯，A 在原点，B 在${x=2}$处（长度单位任取）。按站台的钟，它们在${t=0}$同时亮。一列车以$0.5c$从 A 驶向 B，经过原点时也是${t=0}$。站台是$S$，列车是$S'$。

在:term[时空图]{id="physics.special-relativity.spacetime-diagram"}上判断，列车上的人认为哪盏灯先亮，并算出 B 亮时的$ct'$。

**为什么想到这么做**：$S'$的同时线都平行于$x'$轴。过 A 亮灯那一点作一条同时线，看 B 亮灯的点在它上方还是下方，就知道 B 在$S'$里是晚还是早。

**推导**：A 亮灯在原点，过它的同时线就是$x'$轴${ct=0.5x}$。在${x=2}$处，这条线的高度是$1$。B 亮灯的${ct=0}$，在它下方，所以在$S'$里 B 先亮。

再算一遍：

$$
ct'_B=\gamma(0-0.5\times2)=-\frac{1}{\sqrt{0.75}}\approx-1.155 .
$$

负号说明 B 比 A 早，图和公式一致。站台上同时亮的两盏灯，列车上的人说前方那盏先亮。

### 例 2　用光锥判断因果联系

回到开头。把太阳和地球近似当作相对静止，太阳在原点，地球在${x=8.3}$光分处。1 光分（light-minute）是光在 1 分钟里走的距离。:term[事件]{id="physics.special-relativity.event"} O 是太阳上的爆发，发生在${t=0}$。

事件 P 是设想的停电，在 5 分钟后。事件 Q 是真实的停电，在大约两天半后。O 能不能影响 P，能不能影响 Q？如果不能，找一个:term[惯性系]{id="physics.special-relativity.inertial-frame"}，让它和 O 同时发生。

**为什么想到这么做**：看事件在不在 O 的未来:term[光锥]{id="physics.special-relativity.light-cone"}里或锥面上，也就是比较$c\Delta t$和$|\Delta x|$。在锥外的，因果次序定理的证明里已经给出了要找的速度。

**推导**：先看 Q。两天半是 3600 分钟，$c\Delta t$是 3600 光分，远大于 8.3 光分。Q 在未来光锥内，O 可以影响它。两天半走完 8.3 光分，只要光速的千分之二左右，太阳抛出的带电粒子就做得到。

再看 P。这里${c\Delta t=5}$光分，小于 8.3 光分，P 在锥外。爆发发出的任何信号，包括光，都还没有赶到地球，所以这次停电不能怪那次爆发。让两者同时的速度是

$$
v=\frac{c^2\Delta t}{\Delta x}=\frac{5}{8.3}\,c\approx0.60c .
$$

以这个速度从太阳飞向地球的飞船上，两件事同时发生。飞船再快一些，就成了停电在先，爆发在后。

开头的问题也有了答案。真实的停电在爆发的未来光锥里，由因果次序定理，每个惯性系都说它在爆发之后。

## 常见误区

- 「$S'$的坐标轴应该和$S$的一样互相垂直。」在$S$的:term[时空图]{id="physics.special-relativity.spacetime-diagram"}上，$S'$的两条轴都向光线倾斜，彼此不垂直。纸面上的角度和长度不代表时空里的关系，要按:term[洛伦兹变换]{id="physics.special-relativity.lorentz-transformation"}读。
- 「时空图上两点之间的纸面距离越长，:term[固有时]{id="physics.special-relativity.proper-time"}（proper time）越长。」纸面上的长度是欧几里得距离（Euclidean distance），固有时却要由$c^2\Delta t^2-\Delta x^2$来算。一条光线在纸上可以画得很长，它上面两点的这个量却是零。
- 「:term[光锥]{id="physics.special-relativity.light-cone"}外的:term[事件]{id="physics.special-relativity.event"}，等一会儿也能影响 O。」它和 O 之间，任何不超过光速的信号都来不及。「等一会儿」，说的已经是同一地点的另一个事件了，那个事件可能在锥内。
- 「先后次序会颠倒，所以因果关系也会颠倒。」次序能颠倒的，只有互相在对方光锥外的两个事件，而它们之间本来就没有因果联系。
