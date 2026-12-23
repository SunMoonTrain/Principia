---
id: physics.special-relativity.relativity-of-simultaneity
title: |
  同时的相对性
goal: |
  会用光信号说明在一个参考系里同时发生的两件事，在另一个参考系里不同时。
prerequisites: [physics.special-relativity.postulates]
minutes: 46
summary: |
  沿运动方向分开的两个事件，同时与否随惯性系而变。
status: reviewed
---

## 这一节要回答的问题

两道闪电击中一节行驶的车厢，一道在车头，一道在车尾。站台上的人说，两道是同时发生的。坐在车厢正中间的乘客说，车头那道先发生。

两个人的钟都对准了，光传过来要花的时间也都扣掉了，谁也没有弄错。「同时」这么简单的事，怎么会有两个答案？

## 讲解

### 用光对钟

先看钟是怎样对准的。在一个:term[惯性系]{id="physics.special-relativity.inertial-frame"}（inertial frame）的每个地点，都放一只静止的钟。钟的构造相同，走得一样快。

剩下的问题，是把它们的读数对准。A 处的钟和 B 处的钟隔着一段距离，不能拿到一起比。

::anchor{id="def-synchronization"}
设 A、B 两只钟在同一个惯性系里静止，走得一样快。A 钟读数为$t_A$时，从 A 向 B 发出一束光。光在 B 钟读数为$t_B$时到达 B，立即被反射，在 A 钟读数为$t_A'$时回到 A。如果$t_B=\frac{t_A+t_A'}{2}$，就说这两只钟是:term[同步]{id="physics.special-relativity.synchronization"}（synchronized）的。

读法：光被反射的那一刻，算作发出和收回的正中间。例如 A 在 0 秒发出光，2 秒收回，那么反射时 B 钟应该读 1 秒。

为什么这样定义：在这个惯性系里，光去程和回程走的距离一样。按:term[光速不变原理]{id="physics.special-relativity.light-postulate"}（constancy of the speed of light），速率也都是$c$，所以两程用的时间相等。这个办法只用到光和静止的钟，不需要事先知道两地「真正」的时刻。

爱因斯坦（Albert Einstein）在 1905 年的论文里，就是这样定义同时的。庞加莱（Henri Poincaré）1900 年已经讨论过用光信号对钟。不过他仍认为，只有相对以太（ether）静止的钟，给出的才是「真正」的时间。

边界情况：同步是对一个惯性系说的。钟要在这个惯性系里静止，光速也是在这个惯性系里量的。换一个惯性系，要用在那里静止的钟重做一遍。下面会看到，结果不一样。

钟对准以后，惯性系里每个:term[事件]{id="physics.special-relativity.event"}（event）就有了时刻$t$。它是当地那只钟在事件发生时的读数。

::anchor{id="def-simultaneous"}
在一个惯性系里，如果两个事件发生时，各自当地的、互相同步的钟读数相同，就说这两个事件在这个惯性系里同时（simultaneous）。

读法：各看各地的钟，再比两个读数。

为什么这样定义：发生在同一地点的两个事件，一只钟就能判断是否同时。发生在不同地点的，只能靠事先对准的钟。

边界情况：说「同时」，要带上是在哪个惯性系里。少了这半句，话就没有说完。

用光也能直接判断同时，不必去看两地的钟。

::anchor{id="thm-midpoint-criterion"}
定理（中点判别法）：设两个事件分别发生在惯性系里静止的 A、B 两点，M 是线段 AB 的中点。这两个事件在这个惯性系里同时，当且仅当它们各自发出的光同时到达 M。

读法：站在正中间的人，同时收到两边的光，就断定两边是同时发生的。

:::proof
**证明**：设 AB 长$2d$，两个事件的时刻分别是$t_1$、$t_2$。在这个惯性系里，光速是$c$。两束光到达 M 的时刻，分别是$t_1+\frac dc$和$t_2+\frac dc$。这两个时刻相等，当且仅当${t_1=t_2}$。
:::

### 同时的相对性

一节车厢匀速驶过站台，车厢正中间闪了一下光。车上的人看，光同时到达车头和车尾。站台上的人看呢？

::anchor{id="thm-relativity-of-simultaneity"}
定理（:term[同时的相对性]{id="physics.special-relativity.relativity-of-simultaneity"}，relativity of simultaneity）：设:term[惯性系]{id="physics.special-relativity.inertial-frame"}$S'$相对$S$以速度$v$运动，$0<|v|<c$。两个:term[事件]{id="physics.special-relativity.event"}在$S'$里同时发生，地点沿运动方向相隔一段距离。那么它们在$S$里不同时：沿运动方向靠后的那个事件先发生。

读法：车上的人说头尾同时，站台上的人就说车尾在先。

:::proof
**证明**：取$x$轴的正方向沿$S'$运动的方向，于是${v>0}$。设两个事件是 P 和 Q，P 靠后。在它们之间放一节在$S'$里静止的车厢，P 发生在车尾，Q 发生在车头。车厢中点到两端的距离，在$S'$里都是$d$。

让车厢中点比 P、Q 早$\frac dc$闪一次光（按$S'$的钟）。光正好在 P 发生时到达车尾，在 Q 发生时到达车头。

「光到达车尾」和 P 在同一地点、同一时刻，在任何惯性系里都重合。「光到达车头」和 Q 也一样。所以只要看在$S$里，光先到哪一头。

在$S$里，车厢以速度$v$运动，长度记作$\ell$。前半节和后半节构造相同、运动相同，在$S$里一样长。所以闪光仍发生在车厢的中点。

取闪光的时刻为${t=0}$，地点为${x=0}$。车尾在${x=-\frac\ell2+vt}$，车头在${x=\frac\ell2+vt}$。按:term[光速不变原理]{id="physics.special-relativity.light-postulate"}，两束光在$S$里的速率都是$c$：

- 向后的光在${x=-ct}$。碰到车尾时${-ct=-\frac\ell2+vt}$，所以${t_{\text{尾}}=\frac{\ell}{2(c+v)}}$。
- 向前的光在${x=ct}$。追上车头时${ct=\frac\ell2+vt}$，所以${t_{\text{头}}=\frac{\ell}{2(c-v)}}$。

两个时刻相差

$$
t_{\text{头}}-t_{\text{尾}}=\frac{\ell v}{c^2-v^2}>0 .
$$

所以在$S$里，这两个事件不同时，靠后的车尾那个先发生。
:::

证明的关键是光速不变：两束光在$S$和$S'$里的速率都是$c$。另外还用到，前后两半车厢完全对等。运动的车厢会不会变短，运动的钟会不会变慢，都没有用到。

「同时」不是两个事件自己的属性，要说清楚是对哪个惯性系。牛顿力学里，各个惯性系共用一个时间。在相对论里，这一点不再成立。

平常为什么从来没有察觉？设一列 400 米长的高铁，每秒走 83 米。车上的人说头尾两件事同时发生，站台上的人只算出差

$$
\frac{400\times83}{(3\times10^8)^2}\,\mathrm s\approx3.7\times10^{-13}\,\mathrm s ,
$$

不到一万亿分之一秒。

时间差的一般公式要用:term[洛伦兹变换]{id="physics.special-relativity.lorentz-transformation"}（Lorentz transformation）求，见[洛伦兹变换](lesson:physics.special-relativity.lorentz-transformation)。

## 几何图像

![站台参考系里看车厢中点的闪光，自上而下是三个时刻。第一行，车厢向右行驶，中点闪光，一条竖直虚线标出闪光的位置。第二行，车厢往右移了一段，向左的光已经到达车尾，向右的光还没有到车头。第三行，车厢又往右移了一段，向右的光才到达车头](train-flash.svg)

三行是站台参考系（frame of reference）$S$里的三个时刻，竖直的虚线标出闪光发生的位置。在$S$里，光向两边的速率都是$c$。可是车尾迎着光走过来，车头背着光跑开，所以车尾先收到光。

在车厢参考系$S'$里，车厢不动，两端同时收到光。站台上的人并不认为车上的人量错了。两个:term[惯性系]{id="physics.special-relativity.inertial-frame"}各用自己:term[同步]{id="physics.special-relativity.synchronization"}好的钟，结论都对。

## 例题

### 例 1　雷击车厢的两端

车厢以速度$v$沿站台向右行驶。站台上的人断定，两道闪电同时击中车厢的两端。它们在站台上留下 A（左）、B（右）两个焦痕，在车厢两端也留下焦痕。在车厢参考系里，坐在车厢中点的乘客断定哪一道闪电先发生？

**为什么想到这么做**：用中点判别法。先在站台系$S$里，看两束光哪一束先到乘客那里。再回到车厢系$S'$里判断。乘客在车厢中点，两束光都以$c$传播。

**推导**：在$S$里，两道闪电同时发生，那一刻乘客在 AB 的中点。乘客向右运动，迎着 B 来的光，背着 A 来的光。所以他先收到 B 的光，后收到 A 的光。这两次「收到」都是乘客身上的:term[事件]{id="physics.special-relativity.event"}，谁先谁后和参考系无关。

在$S'$里，乘客一直在车厢两个焦痕的中点，两束光走的路一样长，速率都是$c$。他先收到 B 的光，所以 B 那一端的闪电先发生。

再和定理对一遍。把定理里的$S$和$S'$对调，站台相对车厢向左运动。沿这个方向，右边那一端正是靠后的，先发生，两者一致。

这就回答了开头的问题。乘客先收到 B 的光，两个人都承认。站台上的人说，那是因为乘客迎着 B 的光跑。乘客说，自己没有动，两束光走得一样远，只能是 B 先发生。

两个人量到的光速都是$c$，对「同时」的判断就不可能一致。

### 例 2　垂直于运动方向分开的事件

车厢里沿垂直于运动方向放两个探测器，一左一右，到车厢中线上的闪光点距离相等。在车厢系$S'$里，两个探测器同时收到光。在站台系$S$里呢？

**为什么想到这么做**：在$S$里看，两束光的路径关于车厢的中线左右对称。用对称性就够了，不用计算。

**推导**：在$S$里，两个探测器随车厢一起向前运动，在中线的左右两侧，离中线一样远。把整个场景沿中线左右翻转，左边的探测器和光路就变成右边的。车厢的运动方向没有变，光速仍是$c$。所以两束光到达的时刻相同，在$S$里这两个:term[事件]{id="physics.special-relativity.event"}也同时。

可见:term[同时的相对性]{id="physics.special-relativity.relativity-of-simultaneity"}要看两个事件沿运动方向有没有隔开。横着隔开多远，都不影响。

## 常见误区

- 「:term[同时的相对性]{id="physics.special-relativity.relativity-of-simultaneity"}是因为光传过来要花时间，看到的时刻比真正发生的晚。」传播的时间已经扣掉了，中点判别法里，两束光走的路一样长。结论说的是:term[事件]{id="physics.special-relativity.event"}本身发生的时刻，和谁站在哪里、什么时候看到无关。
- 「两个:term[惯性系]{id="physics.special-relativity.inertial-frame"}里，总有一个说错了。」两边都用自己:term[同步]{id="physics.special-relativity.synchronization"}好的钟，结论都对。没有哪个惯性系更「正确」，这正是:term[相对性原理]{id="physics.special-relativity.principle-of-relativity"}（principle of relativity）的要求。
- 「在一个惯性系里同时的两个事件，换到别的惯性系里都不同时。」有两种情形仍然同时：两个事件在同一地点，或者只在垂直于运动方向上隔开。沿运动方向隔开了，才不同时。
