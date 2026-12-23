---
id: physics.general-relativity.spacetime-metric
title: |
  度规与弯曲时空
goal: |
  会用度规写出时空的线元，由它求固有时和固有距离，并说清坐标时、坐标半径各是什么意思。
prerequisites: [physics.general-relativity.einstein-equivalence-principle, math.differential-geometry.riemannian-metrics]
minutes: 99
summary: |
  坐标只是标签，钟和尺的读数要由度规算出。
status: reviewed
---

## 这一节要回答的问题

一张转台，边上装一圈小镜子，光能贴着边绕行。同一刻，从边上同一点朝两个方向各发一束光。台上的人拿尺和钟一段一段去量，两束光的速率处处是$c$，两条路也一样长。可是它们不同时回来。

飞机里的光纤陀螺仪（fiber-optic gyroscope），就靠这点时间差知道自己在转。站在转台上，时间和距离到底该怎样量？

## 讲解

### 站到转台上去

转台放在远离天体的地方，绕$z$轴以角速度$\Omega$匀速转动。先在惯性系（inertial frame）里用[柱坐标](lesson:math.vector-calculus.cylindrical-spherical#def-cylindrical)（cylindrical coordinates），$\rho$是到轴的距离，角记作$\psi$。相邻两个事件（event）的[时空间隔](lesson:physics.special-relativity.spacetime-interval#def-interval)（spacetime interval）是

$$
\dd s^2=c^2\,\dd t^2-\dd\rho^2-\rho^2\,\dd\psi^2-\dd z^2 .
$$

台上的人跟着转。他从台上的一条标线量起，给每个事件另记一个角$\varphi$，所以${\psi=\varphi+\Omega t}$。别的三个坐标照用。把${\dd\psi=\dd\varphi+\Omega\,\dd t}$代进去：

$$
\dd s^2=(c^2-\Omega^2\rho^2)\,\dd t^2-2\Omega\rho^2\,\dd\varphi\,\dd t-\dd\rho^2-\rho^2\,\dd\varphi^2-\dd z^2 .
$$

$\dd t^2$的系数随地点变了，还多出一个交叉项。时空却没有变，还是狭义相对论的那一个。变的是给事件贴标签的办法。

狭义相对论里，换来换去都是惯性系的直角坐标，系数总是那四个数。一旦允许随便哪套坐标，系数就成了坐标的函数。这样的式子有现成的数学，就是流形上的[度规](lesson:math.differential-geometry.riemannian-metrics#def-pseudo-metric)（metric）。

### 时空度规

先说清$\dd s^2$量的是什么。真实的:term[引力场]{id="physics.general-relativity.gravitational-field"}（gravitational field）里，自由下落、不转动的小舱是:term[局部惯性系]{id="physics.general-relativity.local-inertial-frame"}（local inertial frame）。由:term[爱因斯坦等效原理]{id="physics.general-relativity.einstein-equivalence-principle"}（Einstein equivalence principle），舱里的钟、尺和光都照狭义相对论。所以在每个事件近旁，都能用舱里的坐标$\bar x^\alpha$写出间隔：

$$
\dd s^2=\eta_{\alpha\beta}\,\dd\bar x^\alpha\,\dd\bar x^\beta .
$$

$\eta$是[闵可夫斯基度规](lesson:physics.special-relativity.four-vectors#def-minkowski-metric)（Minkowski metric），对角元是一个$1$，三个$-1$。经过同一个事件的小舱不止一个，彼此可以有相对速度，朝向也可以不同。它们之间在这一处差一个洛伦兹变换（Lorentz transformation），算出的$\dd s^2$[相同](lesson:physics.special-relativity.four-vectors#thm-metric-preserved)。

再换成随便一套坐标$x^\mu$。由${\dd\bar x^\alpha=\pdv{\bar x^\alpha}{x^\mu}\,\dd x^\mu}$，

$$
\dd s^2=g_{\mu\nu}\,\dd x^\mu\,\dd x^\nu,\qquad
g_{\mu\nu}=\eta_{\alpha\beta}\,\pdv{\bar x^\alpha}{x^\mu}\,\pdv{\bar x^\beta}{x^\nu} .
$$

每个事件处有一组系数，随事件而变。

::anchor{id="def-spacetime-metric"}
时空是四维的光滑流形（smooth manifold），每一点是一个事件。它上面有一个号差（signature）处处是$(+,-,-,-)$的度规$g$，叫作:term[时空度规]{id="physics.general-relativity.spacetime-metric"}（spacetime metric），简称度规。在坐标$x^\mu$里，${\dd s^2=g_{\mu\nu}\,\dd x^\mu\,\dd x^\nu}$叫作线元（line element），它是相邻两个事件的间隔；在任一事件处，换用那里的局部惯性系的坐标，就有${g_{\mu\nu}=\eta_{\mu\nu}}$。

读法：坐标给事件编号，度规说相邻的编号之间真正隔着多少。

为什么号差是一正三负：$\eta$就是这样。换坐标不改变正项、负项的个数，这是[惯性定理](lesson:math.linear-algebra.quadratic-forms#thm-inertia)（Sylvester's law of inertia）。所以无论从哪套坐标出发，化成平方和以后，总是一个正项，三个负项。

反例：${c^2\,\dd t^2+\dd w^2-\dd x^2-\dd y^2}$也是四维流形上的度规，号差却是$(+,+,-,-)$，有两个时间方向，不算时空度规。

「时空的几何由这样一个度规描述」，是广义相对论的基本假设。爱因斯坦等效原理引出了它，却没有证明它，对不对要靠实验检验。

本领域以后都用下面的约定。

- 号差取$(+,-,-,-)$，正的一个，负的三个，写成一对数是$(1,3)$。微分几何的[洛伦兹度规](lesson:math.differential-geometry.riemannian-metrics#def-lorentzian-metric)（Lorentzian metric）把相反的$(-,+,+,+)$也算在内，这里只用前一种。
- 写到时间$t$时，总取${x^0=ct}$。$c$和引力常量$G$都写出来，不取作$1$。
- 希腊字母的指标从$0$到$3$。拉丁字母的从$1$到$3$，只管空间。微分几何里，拉丁字母管全部坐标。引那边的定理时，把它们换成希腊字母。
- 拿坐标的名字当指标时，时间写$0$，不写$t$，免得差一个$c$。

转台上，$\dd t$就是$\frac1c\,\dd x^0$。交叉项的系数平分给$g_{0\varphi}$和$g_{\varphi0}$，所以

$$
g_{00}=1-\frac{\Omega^2\rho^2}{c^2},\qquad g_{0\varphi}=g_{\varphi0}=-\frac{\Omega\rho^2}c,\qquad g_{\rho\rho}=g_{zz}=-1,\qquad g_{\varphi\varphi}=-\rho^2 .
$$

边界情况：${\rho=\frac c\Omega}$处${g_{00}=0}$，这时度规并没有退化。$x^0$、$\varphi$那一块的行列式（determinant）是

$$
g_{00}\,g_{\varphi\varphi}-g_{0\varphi}^2=-\rho^2 .
$$

轴以外它处处不为零。一个分量成了零，不等于度规出了毛病。

### 一点处总能化成标准样子

::anchor{id="thm-metric-at-point"}
**定理（一点处的度规）**　设$p$是时空里的一个事件。则有含$p$的坐标卡（coordinate chart），使:term[度规]{id="physics.general-relativity.spacetime-metric"}在$p$处的分量是${g_{\mu\nu}(p)=\eta_{\mu\nu}}$。

读法：单看一个事件，任何时空都和狭义相对论的一样。

:::proof
**证明**：微分几何的[标准形定理](lesson:math.differential-geometry.riemannian-metrics#thm-orthonormal-frame)说，坐标取得好，一点处的矩阵是对角的。对角元里先排$1$，再排$-1$，个数就是号差的两个数。时空度规的号差是$(1,3)$，所以是一个$1$、三个$-1$。这个矩阵就是$\eta$。
:::

定理只管一点。取转台边上的一点$p$，把坐标线性地换一换，就能使$p$处的度规成为$\eta$。稍稍离开$p$，分量又跟着$\rho$变了。

所以，做到了${g_{\mu\nu}(p)=\eta_{\mu\nu}}$，还不一定是:term[局部惯性系]{id="physics.general-relativity.local-inertial-frame"}。在台边松开一个小球，它相对转台就要加速离开。局部惯性系还要求附近的$g_{\mu\nu}$也几乎是$\eta_{\mu\nu}$，也就是一阶偏导数在$p$处都是零。怎样做到，见[测地线方程与自由下落](lesson:physics.general-relativity.geodesic-equation)。

### 坐标时和钟的读数

::anchor{id="def-coordinate-time"}
在一套时空坐标里，用来给事件标时刻的坐标${t=\frac{x^0}c}$，叫作:term[坐标时]{id="physics.general-relativity.coordinate-time"}（coordinate time）。它是事件的标签，不一定是哪只钟的读数。

读法：$t$像门牌号。号码连着的两家，不一定隔得一样远。

为什么单给它起名：式子里到处是$t$，钟读的却是另一个数。两个不分开，就会把标签的差当成过了多久。

在惯性系里，两者碰得上：$t$就是静止的、互相[同步](lesson:physics.special-relativity.relativity-of-simultaneity#def-synchronization)（synchronized）的钟的读数。转台坐标照搬了这个$t$，可是跟着台转的钟，除了轴上的，读的都不是它。

那么钟读多少？

::anchor{id="thm-proper-time"}
**定理（钟的读数）**　设理想的钟沿世界线（world line）$x^\mu(\sigma)$运动，参数$\sigma$从$\sigma_1$朝将来增加到$\sigma_2$，沿途处处${g_{\mu\nu}\dot x^\mu\dot x^\nu>0}$，其中${\dot x^\mu=\dv{x^\mu}\sigma}$。则在[时钟假设](lesson:physics.special-relativity.spacetime-interval#def-clock-hypothesis)（clock hypothesis）下，它的读数增加${\tau=\frac1c\int_{\sigma_1}^{\sigma_2}\sqrt{g_{\mu\nu}\dot x^\mu\dot x^\nu}\,\dd\sigma}$。$\tau$叫作这段世界线的固有时（proper time），和坐标、参数怎样取都无关。

读法：一小段一小段地走，每一小段读数增加$\frac{\dd s}c$，加起来就是。条件${g_{\mu\nu}\dot x^\mu\dot x^\nu>0}$是说世界线处处类时（timelike），走得比光慢。

:::proof
**证明**：看世界线上很短的一段，在那里取一个:term[局部惯性系]{id="physics.general-relativity.local-inertial-frame"}，时刻记作$\bar t$，钟的速度大小是$u$。由时钟假设，走得多快只看$u$，和加速度无关。所以

$$
c^2\,\dd\tau^2=c^2\Bigl(1-\frac{u^2}{c^2}\Bigr)\dd\bar t^2=\dd s^2 .
$$

$\dd s^2$和坐标无关，所以右边可以用任何一套坐标算，得${c\,\dd\tau=\sqrt{g_{\mu\nu}\dot x^\mu\dot x^\nu}\,\dd\sigma}$。沿世界线积分，就是要证的式子。

换成参数$\lambda$，$\sigma$是$\lambda$的增函数。根号里多出$\bigl(\dv\sigma\lambda\bigr)^2$，开方以后正好和积分的换元抵消。
:::

最常用的是静止的钟，也就是空间坐标不变的钟。这时只有$\dd x^0$不为零，

$$
\dd\tau=\sqrt{g_{00}}\,\dd t\qquad(g_{00}>0).
$$

转台上，离轴$\rho$处静止的钟是

$$
\dd\tau=\sqrt{1-\frac{\Omega^2\rho^2}{c^2}}\,\dd t .
$$

跟着台转的钟里，轴上的和$t$走得一样快，别处的都慢，离轴越远越慢。从惯性系看，这只钟以$\Omega\rho$运动，时间延缓（time dilation）给出的正是同一个因子。两种算法对得上。

边界情况：${\rho\ge\frac c\Omega}$时${g_{00}\le0}$，这个式子用不上了。要在那里跟着台转，速度得达到或超过光速，没有钟做得到。

### 静态时空

转台坐标里的系数都不含$t$。今天去量，明天去量，结果一样。可是有交叉项，后面会看到，它给量距离带来麻烦。先把最省事的一种挑出来。

::anchor{id="def-static-spacetime"}
如果一块时空上能取到一个:term[坐标时]{id="physics.general-relativity.coordinate-time"}$t$，并能在每一点附近给$t$选定三个空间坐标$x^i$，使${g_{00}>0}$，${g_{0i}=0}$，全部$g_{\mu\nu}$都不含$t$，就说这块时空是:term[静态时空]{id="physics.general-relativity.static-spacetime"}（static spacetime），这样的坐标叫作静态坐标（static coordinates）。

三个条件各管一件事：

- ${g_{00}>0}$：空间坐标不变的钟，真的能放在那里。
- 不含$t$：什么时候去量都一样。
- ${g_{0i}=0}$：把$t$换成$-t$，式子不变。录下来倒着放，看不出破绽。

::anchor{id="def-stationary-spacetime"}
如果一块时空上能取到一个坐标时$t$，并能在每一点附近给$t$选定三个空间坐标$x^i$，使${g_{00}>0}$，全部$g_{\mu\nu}$都不含$t$，而且选定的坐标有两片重叠时，重叠处空间坐标之间的换算也不含$t$，就说这块时空是稳态的（stationary）。

读法：和静态相比，去掉了${g_{0i}=0}$，添了换算的一条，它要求各片用的是同一批静止的钟。静态像一潭静水，稳态像一条匀速流淌的河。河面每一刻都是老样子，倒着放，水却往回流。

为什么要添这一条：${g_{0i}=0}$时，静止的钟走出的一小段位移，和$t$相同的相邻两点之间的位移，内积（inner product）是零。每个事件处，这样的方向只有一个，所以各片静止的钟自动是同一批。可见静态的都是稳态的，反过来不一定。去掉${g_{0i}=0}$，同一个$t$就能配上不同的静止的钟，惯性系和转台就是这样。

反例：设想两团静态的东西，隔着平直的时空匀速分开。取左边那团在其中静止的惯性系，用它的$t$，两团附近都能配上空间坐标，使${g_{00}>0}$，系数不含$t$。可是两边静止的钟不是同一批，中间重叠处的换算含有$t$。两团越离越远，本来就不该算稳态的。

边界情况一：${g_{00}>0}$不能省。转台坐标在${\rho>\frac c\Omega}$处照样不含$t$，那里却没有一只钟能跟着台转。以后在[视界与黑洞](lesson:physics.general-relativity.black-holes)里还会遇到这样的区域。

边界情况二：转台坐标有交叉项，能说这个时空不是静态的吗？不能。换回惯性系的坐标，三个条件都满足。

定义问的是有没有这样的坐标。眼前这一套没有显出来，不等于没有。转着的天体外面，交叉项就不是换坐标能去掉的，这里不证，见[旋转黑洞](lesson:physics.general-relativity.kerr-black-holes)。

### 固有距离

::anchor{id="def-proper-distance"}
在:term[静态坐标]{id="physics.general-relativity.static-spacetime"}里，$t$相同、空间坐标相差$\dd x^i$的相邻两点，${\dd\ell=\sqrt{-g_{ij}\,\dd x^i\,\dd x^j}}$叫作它们的:term[固有距离]{id="physics.general-relativity.proper-distance"}（proper distance）。沿一条空间曲线把$\dd\ell$加起来，得到沿这条曲线的固有距离。

读法：用许多把短尺，相对这套坐标静止，首尾相接地铺过去，铺了多长就是多长。

根号里总是正的。${g_{0i}=0}$，${g_{00}>0}$，唯一的正项已经给了时间，$g_{ij}$这一块就只剩负项。

为什么这就是尺量到的？在一点处，取和当地静止的钟同速的:term[局部惯性系]{id="physics.general-relativity.local-inertial-frame"}。在这个小舱里，尺是静止的。

钟的四维速度（four-velocity）只有$0$分量，$t$相同的两点之间的位移只有空间分量。${g_{0i}=0}$，所以两者的内积是零。在舱里，这就是说两点之间没有时间差。

舱里同时记下尺的两端，得到的就是尺的长度，也就是[固有长度](lesson:physics.special-relativity.length-contraction#def-proper-length)（proper length）。这两点的间隔是$-\dd\ell^2$，正好对上。

边界情况：

- ${g_{0i}\ne0}$时，上面的推理断了。$t$相同的两个相邻事件，在当地静止的人看来一般不同时。这时改用雷达（radar）来量，见第 5 题。
- 尺相对哪套坐标静止，要说清楚。同一块平直的时空里，惯性系和匀加速的火箭各有各的静态坐标，尺的运动不同，量的是不同的事。
- 时空不是静态的，隔得又远，「现在相距多远」就先要说定「现在」怎样切。切法不同，得数可以不同。

### 球对称时的半径

天体常常近似是球形的。像转动一个球那样，不论绕哪根轴、转多少，时空都和原来一样，这叫作球对称（spherically symmetric）。

::anchor{id="def-areal-radius"}
球对称的时空由一层层球面组成，在每层球面上，各点、各方向的地位都一样，球面上的线元可以写成${\dd s^2=-r^2(\dd\theta^2+\sin^2\theta\,\dd\varphi^2)}$，其中的$r$叫作这层球面的:term[面积半径]{id="physics.general-relativity.areal-radius"}（areal radius）。它等于球面上大圆（great circle）的周长除以$2\pi$，球面的面积是$4\pi r^2$。

读法：贴着球面铺尺子，绕一圈，除以$2\pi$，就是$r$。它是球面大小的标签。

以后写球对称的线元，角的部分写成$-r^2(\dd\theta^2+\sin^2\theta\,\dd\varphi^2)$时，$r$就是面积半径。角的部分不是这个样子，$r$就另有意思，到时候会说明。

为什么这样规定：到中心的距离不好用。从中心铺尺子出来，途中可能穿过整个天体。有的时空里，中心根本不在其中。球面有多大，只看球面自己，不用穿到里面去。

看一个设出来的模型，它不是哪颗星的：

$$
\dd s^2=c^2\,\dd t^2-\Bigl(1+\frac br\Bigr)^2\dd r^2-r^2(\dd\theta^2+\sin^2\theta\,\dd\varphi^2),\qquad r>0,\quad b=1\,\mathrm{km}.
$$

$r$是$1$千米和$2$千米的两层球面，沿半径相隔多远？用:term[固有距离]{id="physics.general-relativity.proper-distance"}来算：

$$
\ell=\int_{1\,\mathrm{km}}^{2\,\mathrm{km}}\Bigl(1+\frac br\Bigr)\dd r=(1+\ln2)\,\mathrm{km}\approx1.69\,\mathrm{km}.
$$

两层的$r$相差$1$千米，尺却要铺$1.69$千米。再往里，一直铺到${r=\varepsilon}$，要铺的长度里有一项$b\ln\frac{1\,\mathrm{km}}\varepsilon$。$\varepsilon$越小它越大，没有上限。这块时空里没有一个叫中心的点，「到中心的距离」无从谈起，每层球面的$r$却都清清楚楚。

边界情况：$r$要当坐标用，还得能分清各层。地球仪上，北纬$30^\circ$和南纬$30^\circ$的两个圈一样长，单凭周长就分不出是哪一个。球面一层层地排，也可能出现这种事，那时要换别的坐标。

### 光的世界线

::anchor{id="thm-null-worldline"}
**定理（光的世界线）**　真空里的光，世界线上处处${\dd s^2=0}$。在途中的任一事件，用那里的任何一个:term[局部惯性系]{id="physics.general-relativity.local-inertial-frame"}里的钟和尺去量，光速都是$c$。

读法：光走过的每一小段，时间和空间正好抵消。${\dd s^2=0}$这句话用哪套坐标算都行。

:::proof
**证明**：由:term[爱因斯坦等效原理]{id="physics.general-relativity.einstein-equivalence-principle"}，局部惯性系里真空中的光速是$c$。所以在很短的一段时间$\dd\bar t$里，舱里的光走过$c\,\dd\bar t$。这一小段的${\dd s^2=c^2\,\dd\bar t^2-(c\,\dd\bar t)^2=0}$。$\dd s^2$和坐标无关，换别的坐标仍是零。
:::

用坐标来算，光却可以快，可以慢。:term[静态坐标]{id="physics.general-relativity.static-spacetime"}里，${\dd s^2=0}$就是${g_{00}c^2\,\dd t^2=\dd\ell^2}$，所以

$$
\dv\ell t=\sqrt{g_{00}}\,c,\qquad \dv\ell\tau=\frac1{\sqrt{g_{00}}}\,\dv\ell t=c .
$$

前一个是拿:term[坐标时]{id="physics.general-relativity.coordinate-time"}去除，$g_{00}$不等于$1$，它就不等于$c$。后一个是拿当地静止的钟的读数去除，总是$c$。像$\dv rt$、$\dv\varphi t$这样，两个标签的变化之比，叫作坐标速度（coordinate speed）。

$\dv\varphi t$的单位是每秒，乘上离轴的$\rho$以后，才能和$c$比。转台上，光的坐标速度还和方向有关。这带来了开头说的事。

::anchor{id="def-sagnac-effect"}
在转动的台上，光沿同一条闭合的路朝两个方向绕，同时出发，却先后回到出发的那一点，叫作萨尼亚克效应（Sagnac effect）。

名字来自萨尼亚克（Georges Sagnac）1913 年的转台实验。时间差有多大，在例 1 里算。

边界情况：台不转，两束光同时回来。路不围出面积，例如沿一条光纤去、再贴着它原路回来，两束光也同时回来。

### 坐标弯，还是时空弯

转台的:term[度规]{id="physics.general-relativity.spacetime-metric"}看着复杂，那只是坐标画弯了。时空自己弯不弯，要另外说清楚。

::anchor{id="def-flat-spacetime"}
如果在一块时空的每一点附近，都能取坐标使${g_{\mu\nu}=\eta_{\mu\nu}}$在那一小片上处处成立，就说这块时空是平直的（flat）。只要有一点附近办不到，就说它是弯曲的（curved）。

读法：一点处总办得到，难的是一小片上处处办到。

转台的时空是平直的，换回惯性系的直角坐标就看出来了。例 2 的火箭里，东西有重量，钟快慢不一，时空也是平直的。

所以拿到一个度规，不能看分量乱不乱就下结论。试过许多坐标都不成，也不说明没有。要有一个不依赖坐标的判断办法。

线索在:term[潮汐力]{id="physics.general-relativity.tidal-force"}（tidal force）里。真实的:term[引力场]{id="physics.general-relativity.gravitational-field"}不均匀，自由下落的小舱大一些、时间久一些，潮汐力就藏不住了。怎样由此判断时空弯没弯，见[潮汐力与测地偏离](lesson:physics.general-relativity.geodesic-deviation)。

度规从哪里来，也就是物质怎样决定它，要到[爱因斯坦场方程](lesson:physics.general-relativity.einstein-field-equations)才讲。这一节只管读懂它。

## 几何图像

![一幅惯性系里的时空图。一根竖直的圆柱，从下往上是时间 t，绕圆柱一圈就是绕转台边一圈，前面的线画成实线，后面的画成虚线。最下面的圆点标着「同时出发」，从它出发有三条线。最粗的一条往右上方斜着升，标着「台边的那一点」。强调色的一条往右绕，标着「顺着转的光，后回来」，绕过一整圈以后，在较高的圆点处追上粗线。另一条细线往左绕，标着「逆着转的光，先回来」，不到一整圈，就在较低的圆点处遇上粗线。圆柱下方的箭头指向右，标着「转台往这边转」。](turntable-light.svg)

在惯性系里看，两束光升得一样陡，速率都是$c$。台边的出发点自己在转，迎着一束，背着另一束，所以先后相遇。边缘的速度画成了$0.15c$，真的转台慢得多。

![两层球面的切面，画成两个同心圆。外圈标着「外层：周长 12.57 千米，除以 2π，r 是 2 千米」。内圈标着「内层：周长 6.28 千米，除以 2π，r 是 1 千米」。两圈之间有一段强调色的粗线，沿半径方向，标着「沿半径用尺量，两层相隔 1.69 千米」。圆心处什么也没有画。](shells.svg)

讲解里设的模型。两个圆照:term[面积半径]{id="physics.general-relativity.areal-radius"}画，所以图上的粗线只有$1$千米长，尺铺过去却是$1.69$千米。平的纸画不出两样都对的图。

## 例题

### 例 1　转台上的两束光

转台以角速度$\Omega$匀速转动，边离轴$\rho$，光贴着边绕行，${\Omega\rho<c}$。

(1) 用转台的:term[度规]{id="physics.general-relativity.spacetime-metric"}求两束光各用多少$t$绕回出发的那一点，相差多少。换到惯性系里算一遍，对得上吗？

(2) 光纤陀螺仪把$1$千米长的光纤绕成线圈，光纤离线圈的轴${\rho=5}$厘米。设线圈的轴和地轴平行，只跟着地球转，${\Omega=7.292\times10^{-5}\,\mathrm{rad/s}}$。两束光差多少时间？用波长$1.55$微米的光，:term[相位]{id="physics.oscillations-waves.phase"}（phase）差多少？

**为什么想到这么做**：光的世界线上${\dd s^2=0}$。沿着台边走，只有$t$和$\varphi$在变。式子除以$\dd t^2$，就成了关于$\dv\varphi t$的方程。

**推导**：(1) 令${\dd\rho=\dd z=0}$，${\dd s^2=0}$成为

$$
c^2\,\dd t^2=\rho^2(\dd\varphi+\Omega\,\dd t)^2 ,
$$

所以

$$
\dv\varphi t=\frac c\rho-\Omega\quad\text{或}\quad\dv\varphi t=-\frac c\rho-\Omega .
$$

前一束顺着台转，后一束逆着台转。各绕过$2\pi$，用时

$$
t_{\text{顺}}=\frac{2\pi\rho}{c-\Omega\rho},\qquad t_{\text{逆}}=\frac{2\pi\rho}{c+\Omega\rho} .
$$

两者相差

$$
\Delta t=\frac{4\pi\rho^2\Omega}{c^2-\Omega^2\rho^2}\approx\frac{4A\Omega}{c^2},\qquad A=\pi\rho^2 .
$$

惯性系里，光速是$c$，出发点以$\Omega\rho$往前跑。顺着转的光要多追$\Omega\rho\,t_{\text{顺}}$这一段，所以${c\,t_{\text{顺}}=2\pi\rho+\Omega\rho\,t_{\text{顺}}}$。解出来就是上面的式子，另一束也一样。

$\Delta t$是:term[坐标时]{id="physics.general-relativity.coordinate-time"}的差。台边的钟读到的，要再乘$\sqrt{1-\frac{\Omega^2\rho^2}{c^2}}$。边缘的速度远小于$c$时，这点差别可以不计。

(2) 圈数是${N=\frac{1000}{2\pi\times0.05}\approx3183}$。每圈的时间差加起来，围出的总面积是${N\pi\rho^2=25\,\mathrm{m^2}}$。光在玻璃里走得比$c$慢，时间差的式子却不变，这里不证。所以

$$
\Delta t\approx\frac{4\times25\times7.292\times10^{-5}}{(2.998\times10^8)^2}\,\mathrm s\approx8.1\times10^{-20}\,\mathrm s .
$$

这么短的时间，没有秒表量得出。办法是让两束光叠在一起。时差每多出一个周期，叠起来的亮暗就轮回一遍，这一轮算作相位$2\pi$，见[双光束干涉](lesson:physics.optics.two-beam-interference)。$1.55$微米的光，周期是$\frac{1.55\times10^{-6}}{2.998\times10^8}\,\mathrm s$，所以相位差是

$$
2\pi\times\frac{2.998\times10^8\times8.1\times10^{-20}}{1.55\times10^{-6}}\approx1\times10^{-4}\,\mathrm{rad}.
$$

亮度只变一点点，仪器却分辨得出。导航用的光纤陀螺仪，能量出地球自转快慢的千分之一左右。

台上每个人在当地量，光速都是$c$。时间差没有藏在哪一小段里，要绕完一整圈才显出来。原因是台上相邻的钟都能对准，绕一圈却接不上，见第 4 题。

### 例 2　火箭有多高，三个答案

远离天体的火箭一直加速。底部的固有加速度（proper acceleration）始终是$\alpha$，各处的钟和尺都相对火箭静止。沿火箭的方向，线元可以写成

$$
\dd s^2=\Bigl(1+\frac{\alpha x}{c^2}\Bigr)^2c^2\,\dd t^2-\dd x^2 .
$$

底部在${x=0}$，顶部在${x=h}$。这个式子怎样来的，见第 6 题。

(1) $t$是谁的读数？从底到顶的:term[固有距离]{id="physics.general-relativity.proper-distance"}是多少？

(2) 底部的人改用雷达：朝顶部发一束光，立刻反射回来，用自己的钟记下来回的时间，乘以$\frac c2$。他得到多少？顶部的人照样向底部量一次呢？

**为什么想到这么做**：系数不含$t$，没有交叉项，火箭上又处处${g_{00}>0}$。所以这是:term[静态坐标]{id="physics.general-relativity.static-spacetime"}，固有距离直接由$\dd x^2$那一项算。雷达要分两步：由${\dd s^2=0}$求出来回用了多少$t$，再用$\sqrt{g_{00}}$换成各自的钟的读数。

**推导**：(1) ${x=0}$处${g_{00}=1}$，所以$t$的变化就是底部的钟的读数。$t$相同时${\dd\ell=\dd x}$，固有距离是$h$。

(2) 光往上走时${\dv xt=c\bigl(1+\frac{\alpha x}{c^2}\bigr)}$，往下走时差一个负号。去和回用的$t$一样多，来回共

$$
2\int_0^h\frac{\dd x}{c\bigl(1+\frac{\alpha x}{c^2}\bigr)}=\frac{2c}\alpha\ln\Bigl(1+\frac{\alpha h}{c^2}\Bigr).
$$

底部的钟读的就是$t$。顶部的钟读数是$t$的$1+\frac{\alpha h}{c^2}$倍。各乘以$\frac c2$：

$$
\ell_{\text{底}}=\frac{c^2}\alpha\ln\Bigl(1+\frac{\alpha h}{c^2}\Bigr),\qquad
\ell_{\text{顶}}=\Bigl(1+\frac{\alpha h}{c^2}\Bigr)\ell_{\text{底}} .
$$

记${u=\frac{\alpha h}{c^2}}$。${u>0}$时${\frac u{1+u}<\ln(1+u)<u}$，所以${\ell_{\text{底}}<h<\ell_{\text{顶}}}$。

设火箭高$100$米，$\alpha$取$9.8\,\mathrm{m/s^2}$。雷达的两个得数和$h$只差约$5\times10^{-13}$米。设想一枚长得多的火箭，${u=0.1}$，它的高约是十分之一光年，差别就显出来了：

| 怎样量 | 得数（以$\frac{c^2}\alpha$为单位） |
| --- | --- |
| 底部的人用雷达 | $0.0953$ |
| 铺尺子 | $0.1$ |
| 顶部的人用雷达 | $0.1048$ |

三个数都对，问的不是同一件事。铺尺子，量的是一段段接起来有多长。雷达量的是光来回要多久，还得看用谁的钟计。相隔很近时三者一致，远了就要说明是哪一种距离。

## 常见误区

- 「两件事的$t$相同，就是同时发生。」那要看是哪套坐标的$t$。例 2 的火箭和惯性系在同一个平直的时空里，两套坐标各有各的$t$。惯性系的$t$相同、一前一后的两件事，在火箭的$t$里一般有先有后。
- 「光的坐标速度超过$c$，就违反了相对论。」把地球当作转台，比邻星每天绕地轴一圈，$\rho\,\dv\varphi t$约是$c$的四千多倍，它那里的光也差不多。数这样大，是因为$\varphi$从地面上的标线量起，标线自己在转。在比邻星旁边用尺和钟当场量，光速仍是$c$。
- 「转动的参考系不能用相对论，钟的读数得先换回惯性系去算。」钟的读数的定理对任何坐标都成立。用转台的:term[度规]{id="physics.general-relativity.spacetime-metric"}直接代，和在惯性系里算的结果一样。
