---
id: physics.special-relativity.length-contraction
title: |
  长度收缩
goal: |
  会推出运动物体沿运动方向的长度收缩，并区分固有长度和测得的长度。
prerequisites: [physics.special-relativity.time-dilation]
minutes: 40
summary: |
  沿运动方向，物体的长度是固有长度的$1/\gamma$；横向长度不变。
status: reviewed
---

## 这一节要回答的问题

缪子（muon）在大约 15 千米高的地方产生，静止时平均只活$2.2\,\mu\mathrm s$。这么短的时间里，光也只能走六百多米。可是大量缪子飞到了地面。

在地面参考系（frame of reference）里，这是因为缪子的钟走慢了。可在缪子自己的参考系里，它的钟一点也不慢。缪子会怎样解释，自己在这么短的时间里穿过了十几千米的大气？

## 讲解

### 运动物体的长度

一列火车停着，要量它有多长很简单。沿铁轨拉一把尺子，先记车头，过一会儿再记车尾，都没有关系。

火车开着就不行了。先记车头，过一会儿再记车尾，车尾已经往前走了一段。记下的距离里混进了这段位移，火车就量短了。

::anchor{id="def-moving-length"}
在一个:term[惯性系]{id="physics.special-relativity.inertial-frame"}（inertial frame）里，在同一时刻（按这个惯性系里:term[同步]{id="physics.special-relativity.synchronization"}（synchronized）的钟）记下物体沿某个方向的两端的位置，两处沿这个方向相距多远，就叫作物体在这个惯性系里沿这个方向的长度。

读法：两端要同时记，记完再慢慢量两个记号的距离。

为什么这样定义：只有两端同时记，量到的才是物体本身的长短，不掺进位移。物体静止时，什么时候记都一样，这个定义就是平常的量法。

边界情况：「同时」是相对的，见[同时的相对性](lesson:physics.special-relativity.relativity-of-simultaneity)。不同的惯性系对「两端同时」的理解不同，所以没有理由认为它们量出的长度一样。

::anchor{id="def-proper-length"}
物体在它静止的惯性系里的长度，叫作它的:term[固有长度]{id="physics.special-relativity.proper-length"}（proper length）。

读法：跟着物体一起走的人，量到的就是固有长度。

为什么这样定义：在物体静止的惯性系里，长度和记录的时刻无关。这个数只属于物体自己，适合拿来和别的惯性系量到的结果比较。

边界情况：有的物体各部分在相对运动，比如正在拉伸。这时没有一个惯性系能让它整个静止，也就谈不上固有长度。

### 长度收缩公式

一根杆飞过去，怎样量它在飞行中的长度？不必用尺子，用一只钟就行：看它掠过钟用了多久，再乘上速度。

::anchor{id="thm-length-contraction"}
定理（:term[长度收缩]{id="physics.special-relativity.length-contraction"}，length contraction）：一根杆沿$x$轴放置，:term[固有长度]{id="physics.special-relativity.proper-length"}为$L$，在:term[惯性系]{id="physics.special-relativity.inertial-frame"}$S$里沿$x$轴以不变的速度$v$运动，那么它在$S$里的长度是$\ell=\frac{L}{\gamma}$，$\gamma$是:term[洛伦兹因子]{id="physics.special-relativity.lorentz-factor"}（Lorentz factor）。垂直于运动方向的长度不变。

读法：运动的物体，沿运动方向变短，横着的方向不变。速度越接近光速，短得越厉害。

:::proof
**证明**：设${v>0}$，${v<0}$时同样推。在$S$里${x=0}$处放一只静止的钟，考虑两个:term[事件]{id="physics.special-relativity.event"}（event）：杆的前端经过这只钟，杆的后端经过这只钟。

先在$S$里看。前端经过钟的那一刻，后端离钟还有$\ell$。它以速度$v$走完这一段，所以两个事件相隔${\Delta t=\frac\ell v}$。它们都发生在${x=0}$，$\Delta t$就是它们之间的:term[固有时]{id="physics.special-relativity.proper-time"}（proper time）。

再换到杆静止的惯性系$S'$。在这里，是那只钟以速率$v$从杆的前端走到后端。它走过的是固有长度$L$，所以两个事件相隔${\Delta t'=\frac Lv}$。

由:term[时间延缓]{id="physics.special-relativity.time-dilation"}（time dilation），${\Delta t'=\gamma\Delta t}$，也就是

$$
\frac Lv=\gamma\cdot\frac\ell v,\qquad \ell=\frac L\gamma .
$$

横向长度不变，在时间延缓那一节[已经证过](lesson:physics.special-relativity.time-dilation#thm-transverse-length)。
:::

这个效应也是相互的。沿$x$轴放一把尺子，在$S$里静止。到$S'$里量，它同样缩短为原来的$\frac1\gamma$。

它不是物体受到挤压。杆匀速飞行，没有谁在挤它，里面不会因此多出应力（stress）。变的是「两端同时」这个判断：量法相同，结果不同。

缩短的说法比相对论出现得早。1887 年的迈克耳孙-莫雷实验（Michelson–Morley experiment）没有测到地球相对以太（ether）的运动，得到的是零结果（null result）。为了解释它，菲茨杰拉德（George FitzGerald，1889 年）和洛伦兹（Hendrik Lorentz，1892 年）先后提出，运动的物体沿运动方向会缩短。

在他们看来，这是穿过以太的运动真实地改变了物体。在相对论里，它是两条基本假设的推论，用不着以太。例 2 用它把那个实验重新算一遍。

## 几何图像

![缪子飞向地面的两种看法。左边是地面参考系：大气厚 H，缪子以速度 v 向下飞，地面不动。右边是缪子参考系：缪子静止，大气收缩成 H/γ，和地面一起以速度 v 向上冲来](muon-two-frames.svg)

左边是地面参考系。缪子以$v$向下飞，要穿过厚$H$的大气。它的钟走慢了，所以飞得完。

右边是缪子参考系。缪子不动，大气和地面以$v$向上冲来。大气沿运动方向收缩成$\frac{H}{\gamma}$，缪子只等几微秒，地面就到了跟前。

两种说法描述的是同一组:term[事件]{id="physics.special-relativity.event"}：缪子产生，缪子到达地面。图里的比例只是示意。

## 例题

### 例 1　缪子参考系里的大气层

接[时间延缓](lesson:physics.special-relativity.time-dilation)的例 1：缪子在离地面$15\,\mathrm{km}$处产生，以$0.998c$竖直向下飞行，不计空气让它减速。它静止时的平均寿命（mean lifetime）是$2.2\,\mu\mathrm s$。在缪子参考系里，从产生处到地面有多远？地面冲到缪子跟前要多长时间？

**为什么想到这么做**：在缪子参考系里，是地面和大气以$0.998c$运动。$15\,\mathrm{km}$是在地面静止时量的，是:term[固有长度]{id="physics.special-relativity.proper-length"}，沿运动方向要收缩为原来的$\frac1\gamma$。

**推导**：先算$\gamma$和收缩后的距离：

$$
\gamma=\frac{1}{\sqrt{1-0.998^2}}\approx15.8,\qquad \frac{15\,\mathrm{km}}{15.8}\approx0.95\,\mathrm{km} .
$$

地面以$0.998c$冲来，走完这段路用时

$$
\frac{950\,\mathrm m}{0.998\times3.0\times10^8\,\mathrm{m/s}}\approx3.2\,\mu\mathrm s .
$$

这约是平均寿命的 1.4 倍。平均寿命只是个平均数，有的缪子活得短些，有的活得长些，所以相当一部分能等到地面。

再和地面参考系对一遍。那里飞行时间是$\frac{15\,\mathrm{km}}{0.998c}\approx50\,\mu\mathrm s$，缪子的钟只走了它的$\frac1\gamma$，也是约$3.2\,\mu\mathrm s$。两边算出了同一个:term[固有时]{id="physics.special-relativity.proper-time"}。

开头的问题就有了答案。地面说：缪子的钟走慢了。缪子说：我的钟没有慢，是那段路本来就不到一千米。两种说法不同，缪子到地面时老了多少，却没有分歧。

### 例 2　以太参考系里重算迈克耳孙-莫雷实验

:term[迈克耳孙干涉仪]{id="physics.optics.michelson-interferometer"}（Michelson interferometer）的两臂在仪器静止时都长$L$。仪器相对某个:term[惯性系]{id="physics.special-relativity.inertial-frame"}（以前设想的以太系）以$v$运动，臂 1 沿运动方向，臂 2 垂直于运动方向。在这个惯性系里计入:term[长度收缩]{id="physics.special-relativity.length-contraction"}，两束光往返的时间还有差别吗？

**为什么想到这么做**：[相对性原理与光速不变](lesson:physics.special-relativity.postulates)的例 1 在以太系里算过往返时间，那时没有考虑臂 1 会缩短。在任何惯性系里光速都是$c$，所以那里的算法照样能用，只要把臂 1 的长度换成$\frac{L}{\gamma}$。

**推导**：臂 1 在这个惯性系里长$\frac{L}{\gamma}$，光往返用时

$$
t_1=\frac{2L/\gamma}{c}\cdot\frac{1}{1-v^2/c^2}=\frac{2L}{c}\gamma .
$$

臂 2 的横向长度不变，往返时间照旧是

$$
t_2=\frac{2L}{c}\cdot\frac1{\sqrt{1-v^2/c^2}}=\frac{2L}{c}\gamma .
$$

两者严格相等。臂取任何方向，结果都是这样（见第 6 题）。所以转动仪器时，条纹不会移动，和实验的零结果一致。

在仪器静止的参考系里看，这一点也不奇怪。光沿两臂的速率都是$c$，臂长又相等，时间当然相等。条纹动不动是一件事实，换一个惯性系来算，也必须得到同样的回答。

## 常见误区

- 「:term[长度收缩]{id="physics.special-relativity.length-contraction"}是物体被压扁了。」没有谁在挤它。在物体静止的参考系里，它的长度照旧，原子之间的间隔也照旧。缩短是另一个:term[惯性系]{id="physics.special-relativity.inertial-frame"}按自己的「同时」量出来的结果。
- 「给高速飞过的物体拍照，会拍到它被压扁的样子。」照片记录的是同时到达相机的光，物体各部分发出这些光的时刻却不同。把这一点算进去，离得很远的高速物体在照片上像是转了一个角度，而不是变扁。1959 年，特雷尔（James Terrell）和彭罗斯（Roger Penrose）分别指出了这一点。
- 「垂直于运动方向的长度也会收缩。」横向长度不变。要是横向也缩短，两根一样长的杆擦身而过时，双方都会说对方矮，可是谁在谁身上划出漆印，只能有一种结果。
- 「$\ell=\frac{L}{\gamma}$里哪个是:term[固有长度]{id="physics.special-relativity.proper-length"}可以随便定。」要先找出物体在哪个惯性系里静止，在那里量到的才是固有长度。
