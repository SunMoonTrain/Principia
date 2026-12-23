---
id: physics.special-relativity.time-dilation
title: |
  时间延缓
goal: |
  会用光钟推出时间延缓公式，并解释宇宙射线产生的缪子为什么能到达地面。
prerequisites: [physics.special-relativity.relativity-of-simultaneity]
minutes: 50
summary: |
  运动的钟走得慢：固有时为$\Delta\tau$的两个事件，在别的惯性系里相隔$\gamma\Delta\tau$。
status: reviewed
---

## 这一节要回答的问题

宇宙射线（cosmic rays）打在十几千米高的大气层上，产生大量缪子（muon，也写作$\mu$子）。缪子很快就衰变，静止时平均只能存在约$2.2\,\mu\mathrm s$。即使飞得和光差不多快，这段时间里也只能走六七百米。

可是在地面上，每分钟都能测到大量缪子。它们是怎么飞下来的？

## 讲解

### 垂直于运动方向的长度

推导:term[时间延缓]{id="physics.special-relativity.time-dilation"}（time dilation）以前，要先弄清一件事：横着的长度，会不会因为运动而改变？

设想运动的东西会变矮，一列火车正好和隧道一样高。站台上的人说，火车变矮了，能钻过去。火车上的人却说，隧道变矮了，车顶会撞上。撞没撞上，只能有一个答案，所以火车不能变矮。

::anchor{id="thm-transverse-length"}
定理（横向长度不变）：两根杆在各自静止的:term[惯性系]{id="physics.special-relativity.inertial-frame"}（inertial frame）里一样长，都垂直于两个惯性系相对运动的方向，朝同一侧伸出，下端沿同一条直线运动。那么两杆相遇时，上端也正好相遇。

读法：垂直于运动方向的长度，两个惯性系量得一样。

:::proof
**证明**：在两根杆的上端各装一支刷子。相遇时如果上端不齐，矮的那根的刷子，就在高的那根上留下一道漆印。高的那根的刷子什么也碰不到。有没有这道漆印，是一个:term[事件]{id="physics.special-relativity.event"}（event）发生没发生，和参考系（frame of reference）无关。

假设在$S$里看，运动的杆比静止的杆矮。在$S$里运动的是$S'$的杆，所以漆印留在$S$的杆上。

再到$S'$里看。按:term[相对性原理]{id="physics.special-relativity.principle-of-relativity"}（principle of relativity），规律是一样的，往左运动、往右运动也没有区别。所以这里运动的杆，也该比静止的杆矮。

在$S'$里运动的是$S$的杆，漆印就该留在$S'$的杆上。这和$S$里的结论矛盾。

假设运动的杆更高，同样矛盾。所以两根杆的上端正好相遇。
:::

### 光钟与固有时

下面造一只最容易算的钟。它的快慢只由光速和一段长度决定。

::anchor{id="def-light-clock"}
两面平行的镜子相距$d$，一束光在它们之间来回反射，光每往返一次就算钟走了一下。这样的钟叫作光钟（light clock）。

读法：拿光来回跑当钟摆。

为什么用光钟：在钟静止的:term[惯性系]{id="physics.special-relativity.inertial-frame"}里，光往返一次用时$\frac{2d}{c}$。在别的惯性系里，:term[光速不变原理]{id="physics.special-relativity.light-postulate"}（constancy of the speed of light）说光速仍是$c$。所以在那里，也算得出它走一下要多久。

边界情况：光钟只是推导用的工具。下面会证明，所有钟的快慢都和光钟一样变化。

::anchor{id="def-proper-time"}
设两个:term[事件]{id="physics.special-relativity.event"}在某个惯性系里发生在同一地点。这个惯性系里放在那一点的钟，测得它们之间的时间间隔，叫作这两个事件之间的:term[固有时]{id="physics.special-relativity.proper-time"}（proper time），记作$\Delta\tau$。

读法：两件事都发生在同一只钟旁边，这只钟走了多少，固有时就是多少。

为什么这样定义：用一只钟就能量出间隔，不需要把不同地点的钟对准。所以它不受:term[同时的相对性]{id="physics.special-relativity.relativity-of-simultaneity"}（relativity of simultaneity）的影响。

一只匀速直线运动的钟，在它自己静止的惯性系里，总在同一地点。所以它前后两次读数之差，就是这两次读数之间的固有时。

边界情况：不是任意两个事件都有这样的间隔。要是没有一个惯性系让它们发生在同一地点，就谈不上固有时。例如在某个惯性系里同时发生、地点却不同的两个事件。

### 时间延缓公式

::anchor{id="def-lorentz-factor"}
对速度$v$（$|v|<c$），$\gamma=\frac{1}{\sqrt{1-v^2/c^2}}$叫作:term[洛伦兹因子]{id="physics.special-relativity.lorentz-factor"}（Lorentz factor）。常把$\frac vc$记作$\beta$，于是$\gamma=\frac1{\sqrt{1-\beta^2}}$。

读法：$\gamma$说的是速度离光速有多近，越近它越大。

为什么这样定义：下面的定理里，两个:term[惯性系]{id="physics.special-relativity.inertial-frame"}之间时间的比例正是这个数。它不小于 1，${v=0}$时等于 1。速度是$0.1c$时，它只有约$1.005$。速度是$0.9c$时约$2.29$，到了$0.9999c$，就有约 70.7。

$|v|$远小于$c$时，有一个很好用的近似：

$$
\gamma\approx1+\frac{v^2}{2c^2} .
$$

要验证它，把右边平方，再乘上${\frac1{\gamma^2}=1-\frac{v^2}{c^2}}$：

$$
\Bigl(1+\frac{v^2}{2c^2}\Bigr)^2\Bigl(1-\frac{v^2}{c^2}\Bigr)=1-\frac{3v^4}{4c^4}-\frac{v^6}{4c^6} .
$$

它和 1 只差$\frac{v^4}{c^4}$的量级。

边界情况：$|v|$达到或超过$c$时，根号里不是正数，$\gamma$没有定义。以后会看到，这和物体不能达到光速有关。

::anchor{id="thm-time-dilation"}
定理（:term[时间延缓]{id="physics.special-relativity.time-dilation"}，time dilation）：惯性系$S'$相对惯性系$S$以速度$v$运动，$|v|<c$。两个:term[事件]{id="physics.special-relativity.event"}在$S'$里发生在同一地点，:term[固有时]{id="physics.special-relativity.proper-time"}为$\Delta\tau$。那么在$S$里，这两个事件相隔$\Delta t=\gamma\Delta\tau$。

读法：运动的钟走得慢。它走 1 秒，$S$里已经过了$\gamma$秒。

:::proof
**证明**：先看光钟。在$S'$里放一只静止的光钟，两面镜子一上一下相距$d$，连线垂直于运动方向。取两个事件：光从下面的镜子出发，光回到下面的镜子。它们在$S'$里同地，相隔${\Delta\tau=\frac{2d}{c}}$。

在$S$里，整只钟以$v$横向运动。横向长度不变，所以两面镜子仍相距$d$。光要斜着走，才碰得到上面的镜子（见几何图像）。

去程、回程左右对称，各占一半时间。前一半里，光走$\frac{c\Delta t}2$，镜子移动$\frac{v\Delta t}2$。由勾股定理，

$$
\Bigl(\frac{c\Delta t}{2}\Bigr)^2=d^2+\Bigl(\frac{v\Delta t}2\Bigr)^2 .
$$

解出

$$
\Delta t=\frac{2d}{c}\cdot\frac{1}{\sqrt{1-v^2/c^2}}=\gamma\Delta\tau .
$$

再看别的钟。拿一只别的钟，原子钟（atomic clock）、心跳都行，和一只光钟并排放着，静止时两只钟走得一样快。一起放到$S'$里静止，按:term[相对性原理]{id="physics.special-relativity.principle-of-relativity"}，它们仍旧一样快。不然比一比两只钟，就知道自己在不在运动了。

两只钟并排放着，读数总是一起变。这是同一地点的事，在$S$里看也一样。所以在$S$里，别的钟和光钟慢得一样多。

最后看任意两个在$S'$里同地的事件。在那一点放一只钟，它的读数增加$\Delta\tau$，在$S$里就过了$\gamma\Delta\tau$。
:::

这个效应是双方的。$S$里静止的钟，在$S'$里看也走慢了，比例同样是$\gamma$。两个惯性系的地位完全对称。

这并不矛盾，因为双方比较的办法不一样。一方拿的是一只钟，另一方用的是不同地点的两只钟。后面这两只，在自己的惯性系里是:term[同步]{id="physics.special-relativity.synchronization"}（synchronized）的。按:term[同时的相对性]{id="physics.special-relativity.relativity-of-simultaneity"}，对方却不认为它们同步，细节见第 6 题。

边界情况：定理里的钟一直做匀速直线运动。钟要是在拐弯，就把路程分成许多小段，每一小段近似匀速，逐段用定理，再加起来。这样做还假定，加速度本身不另外影响钟的快慢，见[时空间隔与固有时](lesson:physics.special-relativity.spacetime-interval#def-clock-hypothesis)。

## 几何图像

![两幅图比较同一只光钟。左图是钟静止的参考系 S′，上下两面镜子相距 d，光竖直往返。右图是参考系 S，钟以速度 v 向右运动，画出发光、反射、收回时镜子的三个位置，光走一上一下两段斜线。每段斜线长 cΔt/2，对应的水平距离是 vΔt/2，竖直距离是 d](light-clock.svg)

左图是钟静止的参考系，光在两面镜子之间竖直往返。右图是钟以$v$运动的参考系，三组镜子是发光、反射、收回时钟所在的位置。

光速在两个参考系里都是$c$，右图的光却要走更长的斜线。所以走完一个来回，要更长的时间。斜边、竖直边、水平边正好构成一个直角三角形，$\gamma$就从这里来。

## 例题

### 例 1　宇宙射线里的缪子

缪子在离地面$15\,\mathrm{km}$处产生，以$0.998c$竖直向下飞行。它在自己静止的参考系里，平均寿命（mean lifetime）$\tau$是$2.2\,\mu\mathrm s$。$c$取$3.0\times10^8\,\mathrm{m/s}$，不计空气让缪子减速。

在地面参考系里，它平均能飞多远？如果没有:term[时间延缓]{id="physics.special-relativity.time-dilation"}，又能飞多远？

**为什么想到这么做**：缪子的产生和衰变，是它身上的两个:term[事件]{id="physics.special-relativity.event"}。在缪子静止的参考系里，它们同地，相隔的平均值就是:term[固有时]{id="physics.special-relativity.proper-time"}$\tau$。在地面参考系里，它们相隔$\gamma\tau$，飞过的距离是$v\gamma\tau$。

**推导**：先算:term[洛伦兹因子]{id="physics.special-relativity.lorentz-factor"}，

$$
\gamma=\frac{1}{\sqrt{1-0.998^2}}=\frac1{\sqrt{0.003996}}\approx15.8 .
$$

在地面参考系里，平均寿命是${\gamma\tau\approx35\,\mu\mathrm s}$，平均飞行距离是

$$
v\gamma\tau\approx0.998\times3.0\times10^8\times35\times10^{-6}\,\mathrm m\approx10\,\mathrm{km} .
$$

没有时间延缓时，只有${v\tau\approx660\,\mathrm m}$。

这就回答了开头的问题。在地面上看，缪子的钟走慢了，它们平均能活约$35\,\mu\mathrm s$，不是$2.2\,\mu\mathrm s$。平均飞$10\,\mathrm{km}$，就有不少能飞完$15\,\mathrm{km}$。要是平均只飞$660\,\mathrm m$，几乎一个也到不了。

这个解释有过多次直接检验：

- 1963 年，弗里施（David Frisch）和史密斯（James Smith）数了速度约为$0.995c$的缪子。在华盛顿山顶（海拔约$1.9\,\mathrm{km}$），每小时约 560 个。在海平面，每小时还有 400 多个。不计时间延缓，只该剩二三十个。
- 1977 年，欧洲核子研究中心（CERN）让缪子在储存环（storage ring）里绕圈，$\gamma$是$29.33$。测得的平均寿命是$64.4\,\mu\mathrm s$，是静止寿命$2.197\,\mu\mathrm s$的$29.3$倍，和定理符合到千分之一的量级。

### 例 2　低速时的时间延缓

全球定位系统（Global Positioning System，GPS）的卫星以约$3.87\,\mathrm{km/s}$绕地球运动。只考虑速度带来的:term[时间延缓]{id="physics.special-relativity.time-dilation"}，和地面的钟相比，卫星上的钟一天慢多少？$c$取$3.00\times10^8\,\mathrm{m/s}$，不计地球自转。

**为什么想到这么做**：卫星的速率远小于$c$，$\gamma$非常接近 1。直接算$\gamma$，差别会淹没在舍入误差里，要用近似${\gamma-1\approx\frac{v^2}{2c^2}}$。卫星在拐弯，但速率不变，每一小段的$\gamma$都一样，所以能直接套用公式。

**推导**：在地面参考系里过一天，${\Delta t=86400\,\mathrm s}$，卫星的钟只走了$\frac{\Delta t}{\gamma}$。少走的是

$$
\Delta t\Bigl(1-\frac1\gamma\Bigr)\approx\Delta t\cdot\frac{v^2}{2c^2}=86400\times\frac{(3.87\times10^3)^2}{2\times(3.00\times10^8)^2}\,\mathrm s\approx7.2\,\mu\mathrm s .
$$

百万分之几秒听上去很小。可是 GPS 靠钟的读数测距离，光在$7.2\,\mu\mathrm s$里要走两千多米。所以卫星的钟必须修正。

引力对钟也有影响。卫星所在处的引力比地面弱，这使卫星的钟快一些，而且这个效应更大，见[全球定位系统里的相对论](lesson:physics.general-relativity.gps-clocks)。

## 常见误区

- 「:term[时间延缓]{id="physics.special-relativity.time-dilation"}只是光钟的特点，换一种钟就不慢了。」证明的第二步说明，所有的钟都慢得一样多，否则就违反了:term[相对性原理]{id="physics.special-relativity.principle-of-relativity"}。所以慢下来的不是哪一种钟，而是时间本身。
- 「$S$看$S'$的钟慢，那么反过来看，$S$的钟就该快。」双方都看对方的钟慢，比例都是$\gamma$。这并不矛盾，因为双方比较的办法不一样（见第 6 题）。
- 「运动的人会觉得自己的时间过得慢、动作变迟缓。」在他自己的参考系里，一切照常。心跳、钟表、思维都按:term[固有时]{id="physics.special-relativity.proper-time"}进行。说他慢的，是另一个:term[惯性系]{id="physics.special-relativity.inertial-frame"}，那是拿自己的钟比出来的。
- 「${\Delta t=\gamma\Delta\tau}$里，哪个是固有时可以随便定。」固有时是两个:term[事件]{id="physics.special-relativity.event"}在它们同地的那个惯性系里的间隔，在各个惯性系量到的间隔里最小。先找出两个事件在哪个惯性系里同地，再套公式。
