---
id: physics.continuum-mechanics.material-derivative
title: |
  跟着一小块走：物质导数
goal: |
  会分清「站着看」和「跟着走」两种变化率，写出质量守恒，并判断一团流体什么时候可以当成连续的。
prerequisites: [physics.newtonian-mechanics.bernoulli, math.vector-calculus.divergence-theorem, physics.thermal-physics.mean-free-path]
minutes: 120
summary: |
  跟着流体走的变化率，是原地的变化率，加上换地方带来的一份。
status: reviewed
---

## 这一节要回答的问题

山顶上扣着一朵帽子似的云，半天不动。从旁边飞过的人却说，那里的风每小时一百公里，从云里直穿过去。

云到底动没动？风要是把云里的水滴都吹走了，留在山顶的又是什么？

## 讲解

### 分子一个个的，凭什么当成一整片

天气图上，每个地点标着一个气温、一个风速。可是空气是一个个乱飞的分子，两个分子之间什么也没有。「这一点的密度」是什么意思？

真的只看一个点，那里几乎总是空的，密度是零。偶尔有一个分子经过，密度又大得吓人。所以谁也不去量一个点，量的是一小格。

拿屋里的空气试一试。温度取 293 开，压强取 1 个标准大气压。由${p=\frac NV\kB T}$，每立方米有$2.5\times10^{25}$个分子。格子取多大合适？

- 边长 1 微米：里面有两千五百万个分子。它们进进出出，个数一直在晃。互不相干的$N$个，起伏大约是$\sqrt N$（这里当已知用，见[涨落](lesson:physics.thermal-physics.fluctuations#thm-density-fluctuation)），相对起伏是$\frac1{\sqrt N}$，约万分之二。
- 边长 0.1 微米：只剩两万五千个，起伏约千分之六。
- 边长 1 公里：里面的分子够多了，可是格子的上头和下头，密度已经差了一成。这一格说不清是「哪里的」密度。

格子要大到分子数不清，又要小到各处看不出差别。对屋里的空气，从 1 微米到几厘米都合适，中间宽得很。

还有一条要求。格子里的分子得互相撞，才谈得上「一起走」。撞一次平均要飞多远，就是[平均自由程](lesson:physics.thermal-physics.mean-free-path#thm-mean-free-path)（mean free path）$\lambda$。

屋里的空气，$\lambda$约是$0.07$微米，比 1 微米小得多。分子还没窜出格子，就已经撞了好多次，速度跟邻居的混匀了。

::anchor{id="def-continuum"}
一团物质里，如果取得出这样一种小格：它装着极多的分子，在气体里还比分子的平均自由程大得多，同时比密度、流速、温度明显变化的距离小得多，就可以把这团物质看成:term[连续介质]{id="physics.continuum-mechanics.continuum"}（continuum）。这时每个位置$\vb r$、每个时刻$t$，都用那里一小格的平均值，配上一个密度$\rho(\vb r,t)$、一个流速$\vb v(\vb r,t)$、一个温度$T(\vb r,t)$。

读法：格子取大一倍、小一半，平均值都不变，就放心地把它叫作「这一点的值」。

为什么这样定义：有了处处有值的函数，才能谈导数和积分。格子具体取多大，以后不再出现。固体也这样看，后面几节讲。

::anchor{id="def-fluid-parcel"}
看成连续介质的流体（fluid）里，随着流速$\vb v$一起移动的一小格，叫作一个流体小块（fluid parcel）。

读法：它走的是里面所有分子的平均速度，不是哪一个分子的速度。

边界情况有三种：

- 小块里的分子不是永远同一批。靠边的分子会慢慢窜到隔壁去。平均起来，进出一样多，所以质量不变。时间长了，边界就模糊了。
- 液体的分子挨着分子，不谈平均自由程。这时只要格子比分子大得多，1 微米的一格水里有三百多亿个分子。
- 空气太稀时，就不行了。

最后一种，看一百公里的高空。那里空气的平均自由程约 14 厘米。飞船返回时经过这一层，船身有几米长，四周的空气勉强还能看成一整片。

单独一颗 1 厘米的铆钉在那里飞，就不能。分子一个一个地打在它上面，彼此几乎不相撞。

所以气体「是不是连续的」不只看气体，还要看多大的东西在里面。拿平均自由程$\lambda$，去比所关心的尺寸$L$。$\lambda$比$L$小得多就可以，两者差不多就不行。

### 谁拿着温度计

一条河从雪山流下来，越往下游越暖。有人站在桥上，把温度计伸进水里。有人坐着木筏往下漂，温度计也拖在水里。两个人都说自己在量「河水的温度怎样变」，读数却不一样。

::anchor{id="def-eulerian"}
站在固定的位置，记下流过那里的流体的密度、流速、温度怎样随时间变，这种看法叫作欧拉描述（Eulerian description）。变量是位置$\vb r$和时间$t$。

::anchor{id="def-lagrangian"}
认定一个流体小块，跟着它走，记下它的位置、密度、温度怎样随时间变，这种看法叫作拉格朗日描述（Lagrangian description）。变量是「哪一块」和时间$t$，通常用小块在开始时的位置$\vb a$来认它。

读法：前一种是桥上的人，后一种是木筏上的人。

为什么两种都要：气象站、桥墩上的仪器都不会动，量到的是前一种。牛顿第二定律说的却是同一个东西怎样加速，要用后一种。这一节的主要工具，就是在两种看法之间换算。

名字是后来的人起的。拉格朗日描述，欧拉（Leonhard Euler）比拉格朗日先写过。

海上真漂过一大批这样的「木筏」，虽然是无心的。1992 年 1 月 10 日，一只货柜掉进北太平洋。两万八千八百只塑料的鸭子、海狸、乌龟和青蛙漂了出来。11 月 16 日，头十只在阿拉斯加的锡特卡（Sitka）附近被人捡到，离落水处约 3200 公里。

3200 公里走了 311 天，平均每天 10 公里，每秒 12 厘米。这是跟着走量到的，一路上每一处的流速都掺在里面。实际走的是弯路，真的快慢还要大一些。

海流图上的数却是站着看的。图上每一格，是把漂过这一格的许多浮标当时的速度取平均。拿鸭子的快慢去对图，对不上也不必有谁量错。平均的对象不同，鸭子又有风直接推着。

### 跟着走的变化率

回到那条河。设越往下游越暖，每公里高$0.1$度。太阳正晒着，每一处的水温又都在升，每小时升$0.2$度。水每小时流 5 公里。

桥上的人读到每小时升$0.2$度。木筏上的人一小时往下漂了 5 公里，换到了更暖的地方，所以多出${5\times0.1=0.5}$度。他读到每小时升$0.7$度。

一般的情形也这样算。量$f$可以是温度、密度，或者别的什么。小块在时刻$t$的位置是$\vb r(t)$，它走多快，由那里的流速定：

$$
\dv{\vb r}t=\vb v(\vb r(t),t) .
$$

它一路上读到的是$f(\vb r(t),t)$。时间$t$在这里出现两次，一次明写，一次藏在位置里。求[全导数](lesson:math.vector-calculus.multivariable-chain-rule#def-total-derivative)（total derivative），得到两份。

::anchor{id="def-material-derivative"}
设$f(\vb r,t)$有连续的偏导数（partial derivative），流体的速度场是$\vb v(\vb r,t)$。跟着流体小块走，$f$随时间的变化率叫作$f$的:term[物质导数]{id="physics.continuum-mechanics.material-derivative"}（material derivative），记作$\frac{\mathrm Df}{\mathrm Dt}$，它等于${\frac{\mathrm Df}{\mathrm Dt}=\pdv ft+\vb v\cdot\nabla f}$。$\pdv ft$是站在原地看到的变化率，${\vb v\cdot\nabla f}$是换地方带来的变化率。

读法：木筏上的变化，等于桥上的变化，加上「走得多快」乘「前面差多少」。这里的梯度（gradient）$\nabla f$只对位置求导。

为什么记成大写的$\mathrm D$：$\dv ft$没有说清跟着谁。汽艇、飞鸟带着温度计，也能读出一个$\dv ft$。大写的$\mathrm D$专指跟着流体走。

汽艇往上游开得够快时，它的温度计甚至会一路降下去，水明明处处在变暖。它的速度不是水的速度，$\frac{\mathrm D}{\mathrm Dt}$管不到它。

写任何一个导数以前，先问一句：谁拿着温度计？

边界情况：$\vb v$和$\nabla f$垂直时，第二份是零。沿着等温的方向漂，桥上、木筏上的读数变得一样快。${\vb v=\vb0}$的地方也一样，木筏就停在桥下。

开头的云也清楚了。记$c$是每立方米空气里水滴的多少。站在山顶看，$c$一直是那么大，${\pdv ct=0}$。跟着空气走，$c$从零变多，再变回零，$\frac{\mathrm Dc}{\mathrm Dt}$不是零。

站着看不变，跟着走在变，两句话都对。里面的水滴究竟怎样了，例 2 来算。

$f$也可以是矢量，三个分量各算各的。最要紧的是速度自己。

::anchor{id="thm-acceleration"}
**定理（流体小块的加速度）**　设速度场$\vb v(\vb r,t)$有连续的偏导数，则经过位置$\vb r$、时刻$t$的流体小块，加速度是${\vb a=\frac{\mathrm D\vb v}{\mathrm Dt}=\pdv{\vb v}t+(\vb v\cdot\nabla)\vb v}$，其中${(\vb v\cdot\nabla)\vb v}$的$x$分量是${\vb v\cdot\nabla v_x}$，另外两个分量同理。

:::proof
**证明**：小块的速度是$\vb v(\vb r(t),t)$。加速度是它对时间的导数，也就是跟着小块走看到的变化率。对$v_x$、$v_y$、$v_z$分别用物质导数的式子，就得到三个分量。
:::

读法：$\pdv{\vb v}t$是零，只说明河的样子不变，不说明每一滴水不加速。

河面忽然变窄的地方，水流得急。每一处的流速天天都一样，可是每一滴水到了这里都得加快。这就是[定常流动](lesson:physics.newtonian-mechanics.bernoulli#def-steady-flow)（steady flow）：${\pdv{\vb v}t=\vb0}$，加速度全来自${(\vb v\cdot\nabla)\vb v}$。例 1 看这一项能有多大。

麻烦也在这一项。$\vb v$乘上$\vb v$自己的导数，两个流动加在一起，加速度一般不等于各自的加速度之和。流体的方程难解，多半是因为它。

### 烟囱冒的烟，是哪一种线

[伯努利方程](lesson:physics.newtonian-mechanics.bernoulli)那里，画出小块走的路，就画出了整个流动。那是定常流动。流动在变时，要分清三种线。

::anchor{id="def-streamline"}
某一时刻，一条曲线处处和当时的速度相切（速度是零的点不算），就叫作那一刻的流线（streamline）。流动定常时，它就是[定常流动](lesson:physics.newtonian-mechanics.bernoulli#def-steady-flow)里小块走的那条流线。

读法：把时间冻住，顺着那一刻的箭头一路画过去。它是一张快照。

::anchor{id="def-pathline"}
一个流体小块在一段时间里走过的路，叫作:term[迹线]{id="physics.continuum-mechanics.pathline"}（pathline）。

::anchor{id="def-streakline"}
在某一刻，把先后经过同一个固定点的所有流体小块连起来，得到的曲线叫作:term[脉线]{id="physics.continuum-mechanics.streakline"}（streakline）。

读法：夜里给一只漂着的灯长时间曝光，照片上是迹线。烟囱口不动，不断往外冒烟，某一刻看见的整条烟是脉线。

为什么要分开：人眼最容易看见的是烟和染料，也就是脉线。方程里写的却是速度，画出来是流线。把一种当成另一种，就会看错流动。

边界情况：流动定常时，从同一点出发的三种线落在同一条曲线上。每个小块都照前一个的路走，那条路又处处和速度相切。

### 水里的一小段墨线

以后会遇到两样看不见的线，[涡线](lesson:physics.continuum-mechanics.kelvin-circulation#def-vortex-line)（vortex line）和[磁力线](lesson:physics.continuum-mechanics.frozen-flux#thm-frozen-field-line)（magnetic field line）。在各自的条件下，它们都跟着流体走，被拉长、扭歪，和水里的一段墨线一样。所以先把看得见的墨线弄明白。

在浅水里画一小段墨线，横着流向。靠底的水慢，靠面的水快。上头跑到前面去，墨线就斜了，也长了。它变得多快，只看两头的速度差多少。

::anchor{id="thm-material-line"}
**定理（短墨线的方程）**　设速度场$\vb v(\vb r,t)$有连续的偏导数。时刻$t$，一段很短的直墨线从位置$\vb r$的流体小块指到位置${\vb r+\delta\vb l}$的流体小块，以后两头都跟着流体走。只保留$\delta\vb l$的一次项，则${\frac{\mathrm D\,\delta\vb l}{\mathrm Dt}=(\delta\vb l\cdot\nabla)\vb v}$，右边在$(\vb r,t)$处取值。

:::proof
**证明**：两头的位置记作$\vb r_1(t)$和$\vb r_2(t)$，${\delta\vb l=\vb r_2-\vb r_1}$。两头各走各的，

$$
\dv{}t(\vb r_2-\vb r_1)=\vb v(\vb r_2,t)-\vb v(\vb r_1,t) .
$$

右边是同一时刻、相隔$\delta\vb l$的两处速度之差。$\vb v$的偏导数连续，所以可微（differentiable）。先看$x$分量：

$$
v_x(\vb r+\delta\vb l,t)-v_x(\vb r,t)=\delta\vb l\cdot\nabla v_x+\text{比}|\delta\vb l|\text{更小的量} .
$$

另外两个分量一样。三个分量合起来写，就是${(\delta\vb l\cdot\nabla)\vb v}$。
:::

读法：墨线怎样变，等于沿着墨线从尾走到头，速度变了多少。

「很短」是说：比流速明显变化的距离短得多。墨线拉长以后，要是不再短了，就把它切成许多小段，每段各用一次。

顺便得到长度怎样变。记${\ell=|\delta\vb l|}$，$\vb n$是墨线方向的单位向量。${\ell^2=\delta\vb l\cdot\delta\vb l}$，两边求变化率，

$$
2\ell\frac{\mathrm D\ell}{\mathrm Dt}=2\,\delta\vb l\cdot(\delta\vb l\cdot\nabla)\vb v .
$$

右边有两个$\delta\vb l$，除以$2\ell^2$，长度就约掉了：

$$
\frac1\ell\frac{\mathrm D\ell}{\mathrm Dt}=\vb n\cdot(\vb n\cdot\nabla)\vb v .
$$

读法：伸长的快慢，只看沿墨线的方向，两头是不是越走越开。

拿浅水试一试。取${\vb v=(\gamma y,0,0)}$，$y$是离底的高度，$\gamma$是常数。三段墨线，长度一样，方向不同：

- 横着流向，${\delta\vb l=(0,h,0)}$。变化率是$(\gamma h,0,0)$，上头不断往前。过了时间$t$，它变成$(\gamma th,h,0)$。
- 顺着流向，${\delta\vb l=(h,0,0)}$。两头一样高，速度一样，墨线原样往前移。
- 往后斜着，${\delta\vb l=(-h,h,0)}$。上头赶上来，墨线先变短，过了竖直的位置再变长。

同一处的水，把一段墨线拉长，把另一段压短。所以只说「这里的水在拉伸」还不够，要说沿哪个方向。

### 一小块的体积和密度

往水里滴一小滴墨，它有长、有宽、有厚，三个方向都在伸缩。体积怎样变？

::anchor{id="thm-volume-rate"}
**定理（小块体积的变化率）**　设速度场$\vb v(\vb r,t)$有连续的偏导数。跟着位置$\vb r$处的一个很小的流体小块走，它的体积$\delta V$满足${\frac{\mathrm D\,\delta V}{\mathrm Dt}=(\divg\vb v)\,\delta V}$，其中只保留$\delta V$的一次项，散度（divergence）在小块所在处取值。

:::proof
**证明**：过很短的时间$\Delta t$，小块里位置是$\vb r$的一点，移到${\vb r+\vb v\Delta t}$附近。差的那一点，连同它对位置的导数，都比$\Delta t$更小。速度场的偏导数连续时就是这样，这里不细证。

所以算到$\Delta t$的一次项，从旧位置到新位置，雅可比矩阵（Jacobian matrix）是

$$
\begin{pmatrix}
1+\pdv{v_x}x\Delta t&\pdv{v_x}y\Delta t&\pdv{v_x}z\Delta t\\
\pdv{v_y}x\Delta t&1+\pdv{v_y}y\Delta t&\pdv{v_y}z\Delta t\\
\pdv{v_z}x\Delta t&\pdv{v_z}y\Delta t&1+\pdv{v_z}z\Delta t
\end{pmatrix} .
$$

小块的体积变为原来的几倍，看[雅可比行列式](lesson:math.vector-calculus.change-of-variables#def-jacobian-determinant)（Jacobian determinant）。

展开行列式。凡是用到对角线以外的项，至少要用两个，带上$\Delta t^2$。所以$\Delta t$的一次项只来自对角线，行列式是${1+(\divg\vb v)\Delta t}$，再加上比$\Delta t$更小的量。

体积在$\Delta t$里增加的比例是${(\divg\vb v)\Delta t}$。除以$\Delta t$，让它趋于零，就是定理。
:::

读法：散度就是小块体积每秒胀大的比例。平面上的情形，[散度与旋度](lesson:math.vector-calculus.curl-divergence#def-divergence)那里拿小矩形看过。

小块带着自己的质量走。流体既不冒出来，也不消失，所以${\delta m=\rho\,\delta V}$不变。体积胀一成，密度就小一成左右。

::anchor{id="thm-mass-conservation"}
**定理（质量守恒）**　设$\rho(\vb r,t)$、$\vb v(\vb r,t)$都有连续的偏导数，流体既不产生也不消失。则处处有${\frac{\mathrm D\rho}{\mathrm Dt}+\rho\,\divg\vb v=0}$。它和${\pdv\rho t+\divg(\rho\vb v)=0}$是同一个方程。

:::proof
**证明**：小块的质量不变，用乘积的求导法则，

$$
0=\frac{\mathrm D(\rho\,\delta V)}{\mathrm Dt}=\frac{\mathrm D\rho}{\mathrm Dt}\delta V+\rho(\divg\vb v)\,\delta V .
$$

除以$\delta V$，得到第一个式子。再把:term[物质导数]{id="physics.continuum-mechanics.material-derivative"}拆开，

$$
\frac{\mathrm D\rho}{\mathrm Dt}+\rho\,\divg\vb v=\pdv\rho t+\vb v\cdot\nabla\rho+\rho\,\divg\vb v=\pdv\rho t+\divg(\rho\vb v) .
$$

最后一步，是把${\divg(\rho\vb v)}$的三个分量各自求导，再合起来。
:::

读法：跟着走，密度变小，是因为自己被撑大了。站着看，密度变小，是因为流出去的比流进来的多。

第二个式子就是[连续性方程](lesson:math.vector-calculus.divergence-theorem#def-continuity-equation)（continuity equation）。那里的流动$\vb J$，在这里就是$\rho\vb v$。那边是在一个不动的框上数进出，这里是跟着一小块走。两条路走到同一个方程。

::anchor{id="def-incompressible-flow"}
跟着每一个流体小块走，它的密度都不变，也就是处处${\frac{\mathrm D\rho}{\mathrm Dt}=0}$，这样的流动叫作:term[不可压缩流动]{id="physics.continuum-mechanics.incompressible-flow"}（incompressible flow）。质量守恒时，这等于说处处${\divg\vb v=0}$。

读法：每一小块都不胀、不缩。它说的是流动，不是材料。

为什么不写成「密度处处相等」：河水淡，海水咸，咸水重约百分之二到三。河口上层是淡水，下层是咸水，各处的密度就不相等。可是每一小块都压不紧，照样是不可压缩流动。涨潮时，在桥墩上量到的密度还会随时间变，${\pdv\rho t\ne0}$，因为咸水被推到桥下来了。

边界情况：真的空气当然压得紧。风以每秒 30 米吹过一栋楼，由伯努利方程估，压强只变${\frac12\rho v^2\approx540\,\mathrm{Pa}}$，大约是大气压的千分之五。密度变得也只有这么多，所以常当成不可压缩流动，误差就是千分之几。快到每秒一两百米，就要重新算了。

伯努利方程那一节的理想流体（ideal fluid）要求「不可压缩」，用的就是这个意思。那里还默认密度处处一样。

### 一大团流体的总量

最后看一大团。一团流体跟着流动走，边走边变形。它的总质量不变，它的总动量呢，总动能呢？这时积分的区域自己也在动，怎样求导？

先分清两种「一团」。一种是固定的框，水从框里流过。另一种是认定的那些水，走到哪里算哪里。牛顿第二定律说的是后一种，管子、机翼旁边好算的是前一种。

::anchor{id="thm-reynolds-transport"}
**定理（:term[雷诺输运定理]{id="physics.continuum-mechanics.reynolds-transport-theorem"}，Reynolds transport theorem）**　设$\vb v(\vb r,t)$、$f(\vb r,t)$都有连续的偏导数。$V(t)$是有界区域，边界分片光滑，始终由同样那些流体小块组成。则${\dv{}t\iiint_{V(t)}f\,\dd V=\iiint_{V(t)}\Bigl(\frac{\mathrm Df}{\mathrm Dt}+f\,\divg\vb v\Bigr)\dd V}$，它又等于${\iiint_{V(t)}\pdv ft\,\dd V+\oint_{\partial V(t)}f\,\vb v\cdot\dd\vb a}$，$\dd\vb a$沿外法向（outward normal）。

:::proof
**证明**：难处在区域会动。办法是改用开始时的位置$\vb a$来认每个小块，区域就不动了。

时刻$t_0$在$\vb a$处的小块，后来走到$\vb R(\vb a,t)$。速度场有连续的偏导数时，这个对应一对一，并且对$\vb a$也有连续的偏导数。这是:term[常微分方程]{id="math.ode.ode"}（ordinary differential equation）的定理，这里不证。解的唯一性见[解的存在唯一性](lesson:math.ode.existence-uniqueness#thm-systems)。

它的雅可比行列式记作$J(\vb a,t)$，就是小块体积变为$t_0$时的几倍。由[小块体积的变化率](lesson:physics.continuum-mechanics.material-derivative#thm-volume-rate)那条定理，${\pdv Jt=J\,\divg\vb v}$。$J$在$t_0$时是$1$。

固定$\vb a$，这是一个一阶方程，解是${J=e^{\int_{t_0}^t\divg\vb v\,\dd t'}}$，积分沿这个小块走的路算。指数总是正的，所以$J$一直大于零。

用[换元公式](lesson:math.vector-calculus.change-of-variables#thm-change-of-variables)换到不动的区域$V(t_0)$上：

$$
\iiint_{V(t)}f\,\dd V=\iiint_{V(t_0)}f(\vb R(\vb a,t),t)\,J\,\dd V_a .
$$

$\dd V_a$是对$\vb a$积分的体积元。现在区域不随时间变，被积函数对$t$的导数又连续，求导可以移进积分号。区间上的情形见[含参变量积分](lesson:math.analysis.parameter-integrals#thm-leibniz-rule)，有界区域上同理。

固定$\vb a$，就是跟着小块走。$f$的变化率是它的:term[物质导数]{id="physics.continuum-mechanics.material-derivative"}，$J$的变化率是${J\,\divg\vb v}$。所以

$$
\dv{}t\iiint_{V(t)}f\,\dd V=\iiint_{V(t_0)}\Bigl(\frac{\mathrm Df}{\mathrm Dt}+f\,\divg\vb v\Bigr)J\,\dd V_a .
$$

再换回$V(t)$，得到第一个式子。

把物质导数拆开，${\frac{\mathrm Df}{\mathrm Dt}+f\,\divg\vb v=\pdv ft+\divg(f\vb v)}$，和质量守恒那里的算法一样。对最后一项用[散度定理](lesson:math.vector-calculus.divergence-theorem#thm-divergence)（divergence theorem），得到第二个式子。
:::

读法：看第二个式子。一团流体里$f$的总量会变，有两个来历。里面每一处的$f$在变，这是第一份。边界在挪，往外挪就扫进来新的地方，往里挪就丢掉一些，这是第二份。

拿一个浇花的喷嘴看看。水流得很稳，进去时每秒 1 米，出来时每秒 10 米，同一个截面上快慢一样。进口的截面积是 3 平方厘米，每秒就有$0.3$千克水穿过。

画一个框，正好框住喷嘴里的水。框里每一处都不随时间变，框里的动量就一直是那么多，第一份是零。

再认定此刻在框里的这团水，跟着它走。它的前头正冲出喷嘴，每秒扫进${0.3\times10=3}$千克·米每秒的动量。它的后头正离开进口，每秒丢掉${0.3\times1=0.3}$。

所以这团水的动量，每秒多$2.7$千克·米每秒。由牛顿第二定律，推它往前的合力就是$2.7$牛。不必知道喷嘴里面怎样收窄，只看两头就够。

拿两个简单的$f$验一验。${f=1}$时，它说这团流体的体积按散度胀大。${f=\rho}$时，右边是${\frac{\mathrm D\rho}{\mathrm Dt}+\rho\,\divg\vb v}$的积分，由质量守恒是零，总质量不变。

$f$里带着密度时，式子可以更短。设$g$是每千克流体带的某个量，那么每立方米带$\rho g$。

::anchor{id="thm-transport-per-mass"}
**定理（按每千克算的输运定理）**　条件同雷诺输运定理，另设$\rho$、$g$有连续的偏导数，质量守恒成立。则${\dv{}t\iiint_{V(t)}\rho g\,\dd V=\iiint_{V(t)}\rho\frac{\mathrm Dg}{\mathrm Dt}\,\dd V}$。

:::proof
**证明**：在雷诺输运定理的第一个式子里取${f=\rho g}$，被积函数是

$$
\rho\frac{\mathrm Dg}{\mathrm Dt}+g\Bigl(\frac{\mathrm D\rho}{\mathrm Dt}+\rho\,\divg\vb v\Bigr) .
$$

由质量守恒，括号里是零。
:::

读法：每个小块的质量$\rho\,\dd V$不变，像一个固定的砝码。对总量求导，只要对每千克的那一份求导。

$g$取速度的一个分量，左边就是总动量的变化率，右边是质量乘加速度，再加起来。后面算水流的推力，就从这里和喷嘴的那笔账起步。

边界情况：

- $V(t)$必须一直是同样那些流体。框子固定不动时，$\dv{}t$只剩${\iiint\pdv ft\,\dd V}$一份。两者差的正是穿过边界的通量（flux）${\oint f\,\vb v\cdot\dd\vb a}$。
- 区域里有一处跳跃，$f$或$\vb v$在那里不连续，式子就不能直接用，要在跳跃处把区域分开。

## 几何图像

![两幅图并排，都是从上往下看一根冒烟的烟囱，烟囱画成灰色的圆，北在上方。左图是第 1 小时末，风一直往东：几支灰色的流线箭头指向右方；最下面一支穿过烟囱，灰色流线、粗的蓝色烟、橙色虚线在那里叠在一起，蓝线右端的圆点是第一口烟，旁边写着「三条线叠在一起」。右图是第 2 小时末，风已改往北：灰色的流线箭头竖直向上；橙色虚线从烟囱先往右、再往上，到达圆点，标着「迹线」；粗的蓝色烟从烟囱先往上、再往右，到达同一个圆点，标着「脉线」。](three-lines.svg)

第一小时风往东吹，第二小时风改往北吹，处处一样快。右图里，第一口烟先往东、再往北，走出橙色虚线，这是:term[迹线]{id="physics.continuum-mechanics.pathline"}。

整条烟却是倒过来的。第二小时才冒出的，没有往东走过，全在烟囱的正北。第一小时冒出的，在最北边排成横的一排。它们连起来是粗的蓝线，也就是:term[脉线]{id="physics.continuum-mechanics.streakline"}。

这一刻的流线全是正南正北的直线，和两条都不一样。

![底下是一条水平的槽底，左边几支向右的箭头表示流速，越往上越长。右边是三段墨线，每段画出刚画好时的样子（虚线）和过了一会儿的样子（蓝色粗线），尾端对齐。第一段横着流向画，原来竖直，后来往右斜，长度变为 1.41 倍；第二段顺着流向画，长度不变；第三段往左上斜着画，后来变成竖直，长度变为 0.71 倍。](ink-lines.svg)

浅水里的三段墨线，画的是${\gamma t=1}$的时候，尾端都对齐了再比。上头的水快，所以三段的头都往右挪，挪多少只看头比尾高多少。

![一座山的剖面，竖直方向放大了 5 倍。一条流线从左边的平地升起，越过山顶，再降到右边。一条水平虚线标着「升高 800 米」。流线高过虚线的一段上扣着一朵蓝色的云，宽 5 千米。流线上每隔 90 秒的路程画一个圆点，云外的是空心，云里和云边的三个是蓝色实心。左边一支箭头标着「风」。](cap-cloud.svg)

例 2 的帽子云，竖直方向放大了 5 倍。圆点是同一小块空气，每隔 90 秒画一次。空心的没有水滴，中间那个实心的有，两边的实心点正好在云的边上。圆点一直往右走，云的边却不动。

## 例题

### 例 1　浇花的喷嘴

浇花的水管接着一个收窄的喷嘴，长 5 厘米。水进喷嘴时每秒 1 米，出来时每秒 10 米。龙头开得很稳，喷嘴里每一处的流速都不随时间变。

水受到的加速度，按路程平均，是重力加速度的几倍？要靠多大的压强差来推？水的密度取$1000\,\mathrm{kg/m^3}$，黏性不计，喷嘴水平，$g$取$9.8\,\mathrm{m/s^2}$。

**为什么想到这么做**：每一处的流速不变，${\pdv{\vb v}t=\vb0}$。加速度全来自换地方的那一份。沿喷嘴的轴线，它只剩$v\dv vx$。

**推导**：沿轴线取$x$轴，$v(x)$是流速。加速度是

$$
a=v\dv vx=\dv{}x\Bigl(\frac{v^2}2\Bigr) .
$$

对路程取平均，中间怎样收窄都不要紧：

$$
\bar a=\frac1L\int_0^La\,\dd x=\frac{v_2^2-v_1^2}{2L}=\frac{100-1}{2\times0.05}\,\mathrm{m/s^2}=990\,\mathrm{m/s^2} .
$$

除以$9.8$，约是 101 倍。

再看压强。一薄片水的截面积是$S$，厚$\dd x$，前后的压强差推着它，${-\dv px=\rho a}$。积分，

$$
p_1-p_2=\rho\int_0^La\,\dd x=\frac12\rho(v_2^2-v_1^2)\approx5.0\times10^4\,\mathrm{Pa} ,
$$

约半个大气压。这正是伯努利方程。

贴着喷嘴装再多的流速计，读数也纹丝不动。每一小块水却要以一百来个$g$往前冲。站着看风平浪静，跟着走惊心动魄。

这里说的是按路程平均。要是流速随路程均匀地增大，水只用约$0.013$秒就冲出喷嘴，按时间平均约 72 个$g$。两种平均不一样，因为水在快的那一段待的时间短。

### 例 2　不动的帽子云

风以每小时 100 公里吹向一座山。为了好算，设空气的水平速度处处一样，不随时间变。跟着其中一条流线，离山顶的水平距离是$x$时，空气比平地升高了

$$
h(x)=\frac{1000\,\text{米}}{1+(x/5000\,\text{米})^2} .
$$

两件事当已知：

- 还没有结出水滴的空气，每升高 100 米，温度降 1 度。
- 升高到 800 米，水汽开始结成水滴。再降到 800 米以下，水滴又化掉。

（1）这条流线上，云有多宽？一颗水滴从结出来到化掉，有多久？

（2）在迎风坡上、${x=-5000}$米处，一个气球拴在这条流线上，带着温度计。它的读数怎样变？跟着空气飘过那里的气球，读数又怎样变？

**为什么想到这么做**：云在哪里，只看${h(x)\ge800}$米，和时间无关。水滴却跟着空气走。两问都是同一件事：一个站着，一个跟着走。

**推导**：（1）${h=800}$米时，${1+(x/5000)^2=1.25}$，所以${x=\pm2500}$米。云宽 5 公里。

每小时 100 公里是每秒$27.8$米。空气穿过 5 公里，要${\frac{5000}{27.8}\approx180}$秒，3 分钟。

（2）拴着的气球不动。那里来的空气一直是那么冷，读数不变，${\pdv Tt=0}$。

飘着的气球跟着空气往上爬。那里的坡度是

$$
\dv hx=-\frac{2x}{5000^2}\cdot\frac{1000}{\bigl(1+(x/5000)^2\bigr)^2}=0.1 ,
$$

所以它每秒升高${27.8\times0.1\approx2.8}$米。升高 100 米降 1 度，每秒就降$0.028$度，每分钟降约$1.7$度。这就是${\frac{\mathrm DT}{\mathrm Dt}=\vb v\cdot\nabla T}$。

开头的问题有了答案。云在山顶上站一个小时，里面的空气已经换了二十遍，每颗水滴只活三分钟。云是一个地方，不是一团东西。只要风和湿度不变，一边结、一边化，它就一直在那里。

真的空气翻山时，水平的快慢也会变，山后还常常跟着一串波。这里的$h(x)$是设的，只为看清两种导数。

## 常见误区

- 「流动不随时间变，流体就没有加速度。」不随时间变的是每个位置上的流速。小块从慢的地方走到快的地方，照样在加速，例 1 的水就是。
- 「两个人在同一处、同一刻量温度，读数一样，读数变化的快慢也就一样。」读数是那一点的值，变化率还要看下一刻人在哪里。桥上和木筏上的人，在桥下擦肩而过，正好是这种情形。
- 「不可压缩，就是密度处处相等。」它说的是每一小块自己的密度不变。上面淡、下面咸的河口，各处密度不同，也能是:term[不可压缩流动]{id="physics.continuum-mechanics.incompressible-flow"}。
- 「烟的形状，就是空气走的路。」风一直不变时是这样。风向改过以后，整条烟是先后冒出的许多小块连成的，哪一块都没有沿着它走。
