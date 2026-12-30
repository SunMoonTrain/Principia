---
id: physics.general-relativity.kerr-black-holes
title: |
  旋转黑洞
goal: |
  会描述克尔黑洞的视界和能层，并解释参考系拖曳。
prerequisites: [physics.general-relativity.black-holes, physics.general-relativity.schwarzschild-orbits, physics.general-relativity.linearized-gravity]
minutes: 130
summary: |
  转动的黑洞拖着四周一起转，能层里连光也停不住，却出得来。
status: reviewed
---

## 这一节要回答的问题

2004 年，一颗叫引力探测器 B（Gravity Probe B）的卫星飞上天，绕着地球转。里面有四只极圆的陀螺，悬在真空里，四周什么也碰不到。一年下来，陀螺的轴却跟着地球的自转歪了一点点，约十万分之一度。

换成一个飞快旋转的:term[黑洞]{id="physics.general-relativity.black-hole"}（black hole），靠得够近时，连光都不能不跟着它转。

中间空无一物，转动的东西怎么能带着别的东西转？

## 讲解

### 没有角动量，也会转起来

照牛顿引力，一颗球转不转，外面的引力都一样。[线性化引力](lesson:physics.general-relativity.linearized-gravity#thm-rotating-weak-source)那一节得出的却不同。密度均匀的球慢慢转动，场又很弱时，球外的:term[度规]{id="physics.general-relativity.spacetime-metric"}（metric）多出一个交叉项：

$$
g_{0\varphi}=\frac{2GJ}{c^3r}\sin^2\theta .
$$

$J$是球的角动量（angular momentum），$\varphi$顺着球转的方向增加。那里还说过，密度只随到球心的距离变时，式子照样成立。真的地球就当作这样一个球。

让一块石头从极远处静止落下，看这一项有什么后果。度规的分量都不含$t$和$\varphi$，所以沿自由下落的路[有两个量不变](lesson:math.differential-geometry.lie-derivative#thm-killing-conserved)。照[史瓦西时空里](lesson:physics.general-relativity.schwarzschild-solution#thm-schwarzschild-conserved)的记法，把它们写成

$$
c\,\mathcal E=g_{0\nu}\dv{x^\nu}\tau,\qquad -\ell=g_{\varphi\nu}\dv{x^\nu}\tau .
$$

$\tau$是石头的固有时（proper time），$\ell$是每千克绕转轴的角动量。石头出发时静止，${\ell=0}$，以后就一直是零。可是现在$\ell$里有两份，

$$
g_{\varphi0}\,c\,\dv t\tau+g_{\varphi\varphi}\,\dv\varphi\tau=0 .
$$

两份要抵消，$\dv\varphi\tau$就不能是零。弱场里${g_{\varphi\varphi}\approx-r^2\sin^2\theta}$，所以

$$
\dv\varphi t=-\frac{c\,g_{0\varphi}}{g_{\varphi\varphi}}\approx\frac{2GJ}{c^2r^3} .
$$

石头本来朝着球心笔直地落，却慢慢绕着球转了起来，方向和球一样。没有什么东西推它，它的角动量从头到尾是零。

::anchor{id="def-frame-dragging"}
设天体绕自己的轴匀速转动，外面的度规分量都不含$t$和绕轴的角$\varphi$，带下标$\varphi$的只有$g_{0\varphi}$和$g_{\varphi\varphi}$不是零。极远处接近平直，$\varphi$固定的点在那里相对远处的恒星不动。这时自由下落、绕轴的角动量是零的物体，角速度是${\omega=\dv\varphi t=-\frac{c\,g_{0\varphi}}{g_{\varphi\varphi}}}$，一般不是零。天体的转动使旁边「不转」的东西相对远处的恒星转起来，这个现象叫作:term[参考系拖曳]{id="physics.general-relativity.frame-dragging"}（frame dragging）。

读法：「不转」没有一个处处通用的标准。挨着转动的天体，不转的东西在远处的人看来就在转。

为什么拿角动量是零当「不转」？还有一个办法指着同一个$\omega$。绕着天体排一圈镜子，从其中一面朝两边各射一道光。

镜子相对远处的恒星不动时，顺着天体转的那道先回来，见[线性化引力](lesson:physics.general-relativity.linearized-gravity)第 6 题。让这圈镜子也以$\omega$转，两道光就同时回来，见第 5 题。

反例：[转台](lesson:physics.general-relativity.spacetime-metric)的坐标里也有$g_{0\varphi}$，照式子算出${\omega=-\Omega}$。那不是拖曳。$\varphi$固定的点到了远处飞快地转，不合定义的条件，转的是坐标架自己。

边界情况：天体不转，${g_{0\varphi}=0}$，${\omega=0}$。

拖曳有多小？地球的${J=5.86\times10^{33}\,\mathrm{J\,s}}$。在赤道的地面附近，${\omega\approx3.4\times10^{-14}}$弧度每秒，转满一圈要六百万年。

### 陀螺转的是另一个数

石头很快就落了地，看不出来。陀螺可以在轨道上等好几年。它的轴会转多快？不能拿$\omega$去顶替。

$\omega$说的是整个东西绕着天体走多快，陀螺的轴说的是当地的方向怎样转。

::anchor{id="thm-gyro-dragging"}
**定理（弱场里，:term[拖曳]{id="physics.general-relativity.frame-dragging"}使陀螺转多快）**　设密度均匀的球绕过球心的轴慢慢匀速转动，场很弱，$\vb J$是它的角动量。理想的陀螺在球外，相对球心几乎静止，不受力矩，轴跟着当地不转动的:term[局部惯性系]{id="physics.general-relativity.local-inertial-frame"}（local inertial frame）。它离球心$r$，$\hat{\vb r}$是从球心指向它的单位矢量。则只算到一次项，球的转动使陀螺的轴相对远处的恒星转动，角速度是${\boldsymbol\Omega=\frac G{c^2r^3}\bigl[3(\vb J\cdot\hat{\vb r})\,\hat{\vb r}-\vb J\bigr]}$。

:::proof
**证明思路**：照[线性化引力](lesson:physics.general-relativity.linearized-gravity)第 4 题的办法，找一套转动的坐标，使陀螺近旁的交叉项消失。

用直角坐标，把交叉项的三个系数$h_{0i}$排成一个矢量$\vb h$。那一节第 6 题得出${\vb h=\frac{2G}{c^3r^3}\,\vb J\times\vb x}$。陀螺近旁的位置差记作$\vb y$，交叉项就是

$$
2\,\vb h\cdot\dd\vb y\;c\,\dd t ,
$$

把$\vb h$展开到$\vb y$的一次项。一次项的系数是一个矩阵，拆成对称的和反对称的两半。

常数项和对称的一半凑得成某个$f(\vb y)$的微分，把$t$换成$t+\frac fc$就消掉了。反对称的一半是$\frac12(\nabla\times\vb h)\times\vb y$，换$t$消不掉。

再换到以$\boldsymbol\Omega$转动的坐标。$-\dd\vb y\cdot\dd\vb y$里多出${-2(\boldsymbol\Omega\times\vb y)\cdot\dd\vb y\,\dd t}$。它正好抵消剩下的一半，就要${\boldsymbol\Omega=\frac c2\nabla\times\vb h}$。直接求导，

$$
\nabla\times\frac{\vb J\times\vb x}{r^3}=\frac{3(\vb J\cdot\hat{\vb r})\,\hat{\vb r}-\vb J}{r^3} .
$$

乘上$\frac c2\cdot\frac{2G}{c^3}$，就是要证的式子。
:::

把两种转动放在一起看。

| 在哪里 | 角动量为零的石头 | 陀螺的轴 |
| --- | --- | --- |
| 极点上方 | $\frac{2GJ}{c^2r^3}$，顺着球转 | $\frac{2GJ}{c^2r^3}$，顺着球转 |
| 赤道上空 | $\frac{2GJ}{c^2r^3}$，顺着球转 | $\frac{GJ}{c^2r^3}$，逆着球转 |

读法：到了赤道，陀螺的轴反而朝反方向转。

为什么会反？拖曳靠里强，靠外弱。陀螺朝着球的一边被往前带得多，背着球的一边被带得少，整个就往回拧。

边界情况：陀螺要是在动，一般还会添上别的转动，下面就有一例。拖曳的一份，按比例只改变$\frac{v^2}{c^2}$上下，$v$是陀螺的速率，这里不证。

### 引力探测器 B

卫星在六百多千米高的轨道上，差不多从两极上空飞过。四只陀螺的轴起初都对着飞马座的一颗星，以后每年偏多少，就拿这颗星作标准来量。

轴的转动有两份来历。单是地球的质量，就使飞行的陀螺偏转，这叫作测地效应（geodetic effect），它在轨道面里偏。地球的自转再添上:term[拖曳]{id="physics.general-relativity.frame-dragging"}的一份，偏的方向和轨道面垂直，所以分得开。

2011 年公布了结果，单位是毫角秒每年，$\pm$后面是:term[标准误差]{id="math.statistics.standard-error"}（standard error）：

| | 广义相对论的预言 | 量到的 |
| --- | --- | --- |
| 测地效应 | $6606.1$ | $6601.8\pm18.3$ |
| 拖曳 | $39.2$ | $37.2\pm7.2$ |

预言用到一条假设：自由下落的理想陀螺，自转轴沿自己的世界线平行移动。它来自:term[爱因斯坦等效原理]{id="physics.general-relativity.einstein-equivalence-principle"}（Einstein equivalence principle）。每一刻，跟着下落的小舱里照狭义相对论，不受力矩的陀螺轴不转。

测地效应的数只给出，这里不推。拖曳的一份，例 2 用刚才的定理来算。

### 克尔度规

弱场的式子到了:term[黑洞]{id="physics.general-relativity.black-hole"}旁边就不能用了，要准确的解。不转动的，1916 年就有了。转动的一直等到 1963 年，才由克尔（Roy Kerr）找到。

这一节把$\frac{GM}{c^2}$记作$r_{\mathrm g}$，它是:term[史瓦西半径]{id="physics.general-relativity.schwarzschild-radius"}（Schwarzschild radius）的一半。

::anchor{id="def-kerr-metric"}
设天体的质量是$M$，角动量是$J$，记${r_{\mathrm g}=\frac{GM}{c^2}}$，${a=\frac J{Mc}}$，${\Sigma=r^2+a^2\cos^2\theta}$，${\Delta=r^2-2r_{\mathrm g}r+a^2}$。在坐标$(t,r,\theta,\varphi)$里，不为零的分量是${g_{00}=1-\frac{2r_{\mathrm g}r}\Sigma}$，${g_{0\varphi}=g_{\varphi0}=\frac{2r_{\mathrm g}ra\sin^2\theta}\Sigma}$，${g_{rr}=-\frac\Sigma\Delta}$，${g_{\theta\theta}=-\Sigma}$，${g_{\varphi\varphi}=-\Bigl(r^2+a^2+\frac{2r_{\mathrm g}ra^2\sin^2\theta}\Sigma\Bigr)\sin^2\theta}$的:term[时空度规]{id="physics.general-relativity.spacetime-metric"}，叫作:term[克尔度规]{id="physics.general-relativity.kerr-metric"}（Kerr metric）。照这个度规的时空，简称克尔时空。

写成线元（line element）就是

$$
\begin{aligned}
\dd s^2={}&\Bigl(1-\frac{2r_{\mathrm g}r}\Sigma\Bigr)c^2\,\dd t^2+\frac{4r_{\mathrm g}ra\sin^2\theta}\Sigma\,c\,\dd t\,\dd\varphi-\frac\Sigma\Delta\,\dd r^2-\Sigma\,\dd\theta^2\\
&-\Bigl(r^2+a^2+\frac{2r_{\mathrm g}ra^2\sin^2\theta}\Sigma\Bigr)\sin^2\theta\,\dd\varphi^2 .
\end{aligned}
$$

这套坐标叫作博耶-林德奎斯特坐标（Boyer–Lindquist coordinates）。克尔时空里不另说的分量和坐标，都指这一套。

读法：两个长度定下全部。$r_{\mathrm g}$说它有多重，$a$说它每千克带多少角动量。$\varphi$顺着转动的方向增加，所以${a\ge0}$。

它满足:term[真空场方程]{id="physics.general-relativity.vacuum-field-equations"}（vacuum field equations）。代进去验算很长，这里只给出，不推。

$M$和$J$为什么就是质量和角动量？看极远处，只留最大的几项：

$$
g_{00}\approx1-\frac{2GM}{c^2r},\qquad g_{0\varphi}\approx\frac{2GJ}{c^3r}\sin^2\theta ,
$$

正是弱场里质量和角动量各自留下的样子。再看${a=0}$，它回到:term[史瓦西度规]{id="physics.general-relativity.schwarzschild-metric"}（Schwarzschild metric）。

边界情况有三样。

- 这里的$r$只是一个标签，不是:term[面积半径]{id="physics.general-relativity.areal-radius"}（areal radius）。让$M$趋于零，$a$留着，剩下的是平直时空。坐标却取得怪：${x^2+y^2=(r^2+a^2)\sin^2\theta}$，${z=r\cos\theta}$。$r$不变的面是扁的椭球面。
- 有交叉项时，用尺量的距离不能只看$-g_{ij}$。要照[度规与弯曲时空](lesson:physics.general-relativity.spacetime-metric)第 5 题（1）的式子算，而且只在${g_{00}>0}$的地方能用。沿半径方向没有交叉项，$r$相差$\dd r$的两点相距$\sqrt{\frac\Sigma\Delta}\,\dd r$。
- 转动的星体，外面一般不是克尔度规。

最后一条要多说一句。球对称的星体，外面的真空都是史瓦西度规，这是:term[伯克霍夫定理]{id="physics.general-relativity.birkhoff-theorem"}（Birkhoff's theorem），靠的正是球对称。星一转就鼓起来，里面的质量怎样分布，各有各的样子，外面的场也跟着不同。转动的情形没有这样的定理。

黑洞却不同。设它孤零零的，不带电，外面是真空，又已经停在不随时间变的样子上。再加几条技术性的条件，外面就只能是克尔度规，只剩$M$和$J$两个数。这是定理，1967 年到 1975 年由几个人合起来证完，这里不证。

### 交叉项消不掉

[度规与弯曲时空](lesson:physics.general-relativity.spacetime-metric#def-stationary-spacetime)留下一句话：转动的天体外面，交叉项不是换坐标能去掉的。现在补上理由。

${g_{00}>0}$的地方，博耶-林德奎斯特坐标合乎稳态的（stationary）条件，坐标固定的钟相对极远处静止。要说时空是:term[静态]{id="physics.general-relativity.static-spacetime"}的（static），就得另找一批钟。用它们作坐标，既没有交叉项，:term[度规]{id="physics.general-relativity.spacetime-metric"}的分量也不含时间。

在:term[克尔时空]{id="physics.general-relativity.kerr-metric"}里，使分量不含时间的钟没有多少选择。除了把时间的单位放大缩小，只能让全体绕着转轴，以同一个不变的角速度$\Omega$转。这是定理，这里不证。

静态的时空倒着放，看不出破绽。所以在这批钟里沿一个圆摆一圈镜子，朝两边射出的光要同时回来。这就要$\Omega$正好等于那一圈的$\omega$。

可是$\omega$随$r$变，里圈大，外圈小。一个$\Omega$对不上所有的圈，所以没有这样一批钟。弱场里慢慢转动的球，外面的$\omega$也随$r$变，道理一样。

### 视界

${\Delta=0}$处$g_{rr}$没有意义。${a<r_{\mathrm g}}$时，它有两个根，

$$
r_\pm=r_{\mathrm g}\pm\sqrt{r_{\mathrm g}^2-a^2} .
$$

[视界与黑洞](lesson:physics.general-relativity.black-holes)那一节见过这种毛病，坏的是坐标。办法也一样，改用朝里照的光来贴标签。令

$$
v=ct+\int\frac{r^2+a^2}\Delta\,\dd r,\qquad \psi=\varphi+\int\frac a\Delta\,\dd r .
$$

代进去，分母里的$\Delta$全部抵消：

$$
\begin{aligned}
\dd s^2={}&\Bigl(1-\frac{2r_{\mathrm g}r}\Sigma\Bigr)\dd v^2-2\,\dd v\,\dd r+\frac{4r_{\mathrm g}ra\sin^2\theta}\Sigma\,\dd v\,\dd\psi+2a\sin^2\theta\,\dd r\,\dd\psi\\
&-\Sigma\,\dd\theta^2-\Bigl(r^2+a^2+\frac{2r_{\mathrm g}ra^2\sin^2\theta}\Sigma\Bigr)\sin^2\theta\,\dd\psi^2 .
\end{aligned}
$$

它的行列式是$-\Sigma^2\sin^2\theta$。除了转轴上，它在${r=r_+}$两边都不是零。转轴上的毛病，和地球仪的极点一样。

::anchor{id="thm-kerr-horizon"}
**定理（转动的:term[黑洞]{id="physics.general-relativity.black-hole"}的:term[视界]{id="physics.general-relativity.event-horizon"}，event horizon）**　设${0<a<r_{\mathrm g}}$，时空由坐标$(v,r,\theta,\psi)$盖住，$v$取一切实数，${r>r_-}$，:term[度规]{id="physics.general-relativity.spacetime-metric"}是:term[克尔度规]{id="physics.general-relativity.kerr-metric"}换成这套坐标的样子。将来的方向取得使极远处静止的钟$v$增加。则${r=r_+=r_{\mathrm g}+\sqrt{r_{\mathrm g}^2-a^2}}$处只是$(t,r,\theta,\varphi)$的:term[坐标奇点]{id="physics.general-relativity.coordinate-singularity"}（coordinate singularity）。从${r\le r_+}$处出发、不超过光速的世界线，$r$永远不会超过$r_+$，而从${r>r_+}$的每个事件，都有光传到任意远，所以事件视界在${r=r_+}$，黑洞是${r\le r_+}$的一块。

:::proof
**证明思路**：取两个矢量$K$和$N$。$K$的$r$分量是$-1$，别的分量是零。$N$的分量是

$$
\Bigl(\dot v,\dot r,\dot\theta,\dot\psi\Bigr)=\frac1\Sigma\Bigl(r^2+a^2,\ \frac\Delta2,\ 0,\ a\Bigr) .
$$

直接代线元，两个和自己的内积都是零，$K$和$N$的内积是$1$。

所以它们是两束光的方向，一束朝里照，一束朝外照。$K$处处指向将来，因为在极远处它就是朝里照的光。$N$和它的内积是正的，也就指向将来。

设一条世界线对参数的导数是$P$，朝将来，不超过光速。直接算内积，得到一个恒等式：

$$
\dot r=-g(N,P)+\frac\Delta{2\Sigma}\,g(K,P)\le\frac\Delta{2\Sigma}\,g(K,P) .
$$

两个朝将来、不超过光速的矢量，内积总不小于零，所以有后面的不等号。

${r_-<r\le r_+}$时${\Delta\le0}$，所以$r$不会增大。会不会恰好从$r_+$溜出去？在它外面，${\Sigma\ge r^2>r_+(r-r_-)}$。所以$\frac\Delta{2\Sigma}$不超过$k(r-r_+)$，${k=\frac1{2r_+}}$。

照[只进不出](lesson:physics.general-relativity.black-holes#thm-horizon-one-way)那条定理末尾的办法，看${q=(r-r_+)\,e^{-k\sigma}}$，$\sigma$由${\dot\sigma=g(K,P)}$定。在$r_+$外面，由上面的不等式，${\dot q\le0}$。所以$q$不会从零变成正的，$r$溜不出去。

在${r>r_+}$处，沿$N$走的光有

$$
\dv rv=\frac\Delta{2(r^2+a^2)}>0 ,
$$

$r$没有上限。沿$N$走的路确实是零测地线（null geodesic），这可以代进方程核对，这里不写。
:::

读法：转动的黑洞也有一层只进不出的面。质量一样时，转得越快，$r_+$越小。

边界情况：

- 这条定理只说到$r_-$为止。再往里，准确解有许多怪事，不过那里很不稳定，真的黑洞里多半不是那样，这里不讲。
- 恰好${a=r_{\mathrm g}}$时，两根合成一个，视界还在，这里不证。写明${0<a<r_{\mathrm g}}$的定理都不管它。
- ${a>r_{\mathrm g}}$时$\Delta$没有根，也就没有视界。

后一条给转动定了一个上限。

::anchor{id="def-spin-parameter"}
质量为$M$、角动量为$J$的天体，${a_*=\frac a{r_{\mathrm g}}=\frac{cJ}{GM^2}}$叫作它的无量纲自转（dimensionless spin）。有视界的克尔黑洞，$a_*$不超过$1$，${r_+=r_{\mathrm g}\bigl(1+\sqrt{1-a_*^2}\bigr)}$。

为什么要除以$r_{\mathrm g}$：重的黑洞容得下更多的角动量，单看$J$比不出谁转得厉害。

这个上限只管黑洞。地球的$a_*$约是$740$，一只陀螺的大得多。它们靠材料撑着，表面在很外面。

要是有${a_*>1}$的克尔解，里面的:term[曲率奇点]{id="physics.general-relativity.curvature-singularity"}（curvature singularity）就没有视界遮着。1969 年，彭罗斯（Roger Penrose）猜想，星体塌缩不会塌出这样的东西。到今天还没有证明。

恰在视界上，朝外照的光$r$不变，却没有停住。沿$N$，${\dv\psi v=\frac a{r_+^2+a^2}}$，它在绕圈。

::anchor{id="thm-horizon-rate"}
**定理（视界转多快）**　在克尔时空（${0<a<r_{\mathrm g}}$）里，从外面趋于${r=r_+}$时，角动量为零的物体的角速度$\omega$趋于${\Omega_{\mathrm H}=\frac{c\,a}{r_+^2+a^2}=\frac{c\,a}{2r_{\mathrm g}r_+}}$，和$\theta$无关。

:::proof
**证明**：把${g_{\varphi\varphi}}$通分，得

$$
\omega=\frac{2r_{\mathrm g}ra\,c}{(r^2+a^2)^2-a^2\Delta\sin^2\theta} .
$$

${r\to r_+}$时${\Delta\to0}$，${2r_{\mathrm g}r_+=r_+^2+a^2}$，代进去就是。
:::

读法：视界的每一处都以同一个角速度转，像一个硬的整体。$\Omega_{\mathrm H}$叫作视界的角速度，单位是弧度每秒，由极远处的钟来数。

### 能层

$g_{00}$在:term[视界]{id="physics.general-relativity.event-horizon"}以外就先变号了。${g_{00}=0}$给出${r^2-2r_{\mathrm g}r+a^2\cos^2\theta=0}$，取大的一个根。

::anchor{id="def-ergosphere"}
:term[克尔时空]{id="physics.general-relativity.kerr-metric"}里（${0<a<r_{\mathrm g}}$），视界外面、博耶-林德奎斯特坐标里${g_{00}<0}$的一块，也就是${r_+<r<r_{\mathrm E}}$，叫作:term[能层]{id="physics.general-relativity.ergosphere"}（ergosphere）。它的外边界在${r_{\mathrm E}=r_{\mathrm g}+\sqrt{r_{\mathrm g}^2-a^2\cos^2\theta}}$。

读法：视界外面裹着的一层，赤道上最厚，往两极越来越薄，到转轴上正好挨着视界。

为什么单把它划出来：静止的钟要${g_{00}>0}$。所以相对极远处静止的那批钟，伸不进能层。

边界情况：不转动的:term[黑洞]{id="physics.general-relativity.black-hole"}没有能层，$g_{00}$正好在视界上变号。

::anchor{id="thm-no-static"}
**定理（能层里停不住）**　设一条世界线在克尔时空（${0<a<r_{\mathrm g}}$）的能层里，朝将来走，处处不超过光速，发动机可开可不开。则处处${\dv\varphi t>0}$：在极远处的人看来，它一定顺着黑洞转。光也不例外。

:::proof
**证明**：先说明在视界外面，朝将来走时$t$总在增加。取矢量${V=\partial_0+\frac\omega c\,\partial_\varphi}$，它沿着角速度是$\omega$的圆。用恒等式${g_{00}g_{\varphi\varphi}-g_{0\varphi}^2=-\Delta\sin^2\theta}$，

$$
g(V,V)=g_{00}-\frac{g_{0\varphi}^2}{g_{\varphi\varphi}}=\frac{-\Delta\sin^2\theta}{g_{\varphi\varphi}}>0 .
$$

转轴上取极限，它仍是正的。所以$V$处处类时，在极远处指向将来，也就处处指向将来。任取一个矢量$P$，${g(V,P)=g(V,V)\,P^0}$。$P$朝将来又不超过光速时，左边是正的，所以${P^0>0}$。

再看能层里。不超过光速，就是

$$
g_{00}\,c^2\,\dd t^2+2g_{0\varphi}\,c\,\dd t\,\dd\varphi\ge-g_{\varphi\varphi}\,\dd\varphi^2+\frac\Sigma\Delta\,\dd r^2+\Sigma\,\dd\theta^2\ge0 .
$$

第一项是负的，所以第二项必须是正的。${\dd t>0}$，${g_{0\varphi}>0}$，只能${\dd\varphi>0}$。
:::

读法：在能层里，发动机再好，也停不在一颗恒星的正下方。

和视界比一比。视界管的是$r$，进去就只能往里。能层管的是$\varphi$，进去就只能往前转，$r$照样可以变大。所以能层出得来：前面那束朝外照的光，从里面照样传到极远处，推力够大的飞船也行。

能层外面也有:term[拖曳]{id="physics.general-relativity.frame-dragging"}，只是还停得住。准确的界线是下面这样。

::anchor{id="thm-angular-range"}
**定理（能有的角速度）**　在克尔时空（${0<a<r_{\mathrm g}}$）的视界外面，不在转轴上。朝将来走、不超过光速的世界线，角速度$\dv\varphi t$总在$\Omega_-$和$\Omega_+$之间，可以取到两头，${\Omega_\pm=\omega\pm\frac{c\,\sqrt\Delta\,\sin\theta}{-g_{\varphi\varphi}}}$，其中${\omega=-\frac{c\,g_{0\varphi}}{g_{\varphi\varphi}}}$。取到两头的，是$r$和$\theta$此刻都不变的光。

证明见第 5 题。

读法：$\omega$在正当中，光朝两边各能偏离它一样多。能层外面$\Omega_-$是负的，逆着转还办得到。到了能层里它成了正的，越往里余地越小。到了视界，余地就没有了，一切都以$\Omega_{\mathrm H}$转。

所以石头从极远处静止落下，在远处的人看来，最后贴着视界一圈圈地绕，总也绕不完。这又是标签$t$、$\varphi$的毛病。改用$v$和$\psi$，它转过有限的角就穿了进去。

开头的问题可以回答了。没有什么东西伸手过来推。转动的天体改变的是周围的时空，也就改变了哪个方向算「不转」。

### 从转动里取能量

:term[能层]{id="physics.general-relativity.ergosphere"}有一个用处，名字就是从这里来的。先把两个不变的量推广到任何物体和光。四维动量（four-momentum）是$P^\mu$的，令

$$
E=c\,g_{0\nu}P^\nu,\qquad L=-g_{\varphi\nu}P^\nu .
$$

自由下落时，两个都沿路不变。到了极远处，$E$[就是静止的人量到的能量](lesson:physics.general-relativity.geodesic-equation#thm-measured-energy)。在近处，它是「算到极远处」的账，不是身边哪个人量到的数。

看横着走的光，也就是$r$和$\theta$此刻都不变的光，角速度是$\Omega$。它和自己的内积是零，写出来就是${\frac{P^0}cE-P^\varphi L=0}$。而${P^\varphi=\frac\Omega cP^0}$，所以

$$
E=\Omega L .
$$

再把$L$写开，它等于${-g_{\varphi\varphi}\,\frac{P^0}c(\Omega-\omega)}$。朝后射的光，${\Omega=\Omega_-<\omega}$，$L$是负的。

在能层外面，$\Omega_-$也是负的，负负得正，${E>0}$。到了能层里，朝后射的光仍被带着往前转，${\Omega_->0}$。$L$还是负的，$E$就成了负的。

::anchor{id="thm-negative-energy"}
**定理（负的守恒能量）**　在:term[克尔时空]{id="physics.general-relativity.kerr-metric"}（${0<a<r_{\mathrm g}}$）的能层里，每一处都有朝将来、比光慢的四维动量，使守恒的能量${E=c\,g_{0\nu}P^\nu}$是负的。:term[视界]{id="physics.general-relativity.event-horizon"}外面${g_{00}>0}$的地方，朝将来、不超过光速的四维动量，$E$总是正的。

:::proof
**证明**：能层里，朝后射的光${E=\Omega_-L<0}$。把它的四维动量稍稍改一点，就成了比光慢的，$E$连续地变，仍是负的。

${g_{00}>0}$处，静止的钟的方向类时、朝将来。$E$是$P$和这个方向的内积，再乘一个正数，所以是正的。
:::

读法：身边的人量它，能量照样是正的。负的是另一笔账：把它从那里运到极远处，要倒贴的能量比它自己有的还多。

1969 年，彭罗斯指出，这样就能从:term[黑洞]{id="physics.general-relativity.black-hole"}里往外拿能量。

::anchor{id="thm-penrose-process"}
**定理（:term[彭罗斯过程]{id="physics.general-relativity.penrose-process"}，Penrose process）**　在克尔时空（${0<a<r_{\mathrm g}}$）里，守恒能量是$E$的物体自由下落，在能层里碎成两块，碎的那一刻四维动量的总和不变，以后两块各自自由下落。如果一块的守恒能量${E_1<0}$，另一块就有${E_2=E-E_1>E}$，并且前一块再也到不了视界外面${g_{00}>0}$的地方。后一块要是到了极远处，那里收回的能量就比投进去的多。照这样从转动的黑洞里取能量，叫作彭罗斯过程。

:::proof
**证明**：$E$对四维动量是一次的，总和不变，所以${E_1+E_2=E}$。前一块的$E_1$沿路不变，一直是负的，而视界外面${g_{00}>0}$处$E$总是正的，它就到不了那里。
:::

这样的路真的走得通吗？举一个例子。取${a=0.95\,r_{\mathrm g}}$，质量为$m$的物体从极远处几乎静止地落下，在赤道面里走，每千克的角动量${\ell=2.45\,r_{\mathrm g}c}$。它最近到${r\approx1.544\,r_{\mathrm g}}$，这是在能层里。

就在这一刻，它变成一前一后两束光，都垂直于半径射出。解${E_1+E_2=mc^2}$和${\frac{E_1}{\Omega_-}+\frac{E_2}{\Omega_+}=m\ell}$，得

$$
E_1\approx-0.069\,mc^2,\qquad E_2\approx1.069\,mc^2 .
$$

再用数值解两束光的路。前一束掉进视界，后一束回到极远处。

多出来的从哪里来？负能量的一束，角动量也是负的。它掉进去，黑洞的质量少了一点，转动也慢了一点。付账的是转动。

能一直取下去吗？

::anchor{id="thm-max-extraction"}
**定理（最多取出多少）**　设不带电的克尔黑洞质量是$M$，无量纲自转是$a_*$。经过一番吸进和放出，它又安定下来，仍是不带电的克尔黑洞，质量成了$M'$，落进去的物质合乎面积定理的条件。则取出的能量${(M-M')c^2}$不超过${(M-M_{\mathrm{ir}})c^2}$，其中${M_{\mathrm{ir}}=M\sqrt{\frac{1+\sqrt{1-a_*^2}}2}}$，叫作不可约质量（irreducible mass）。

:::proof
**证明思路**：1971 年，霍金（Stephen Hawking）证明了面积定理。落进去的物质，密度在任何人看来都不是负的，事件视界的总面积就不会减少。这是定理，这里不证，它的条件说全了要更细一些。

算面积。${r=r_+}$，$v$不变，线元只剩两项，

$$
-\Sigma\,\dd\theta^2-\frac{(r_+^2+a^2)^2}\Sigma\sin^2\theta\,\dd\psi^2 .
$$

所以面积是${4\pi(r_+^2+a^2)=8\pi r_{\mathrm g}r_+}$，也就是$16\pi\bigl(\frac{GM_{\mathrm{ir}}}{c^2}\bigr)^2$。

面积不减，不可约质量就不减。质量又总不小于自己的不可约质量，所以${M'\ge M'_{\mathrm{ir}}\ge M_{\mathrm{ir}}}$。
:::

读法：黑洞的质量分成两份。$M_{\mathrm{ir}}$只能攒，不能花。余下的是转动的能量，花光了，黑洞就不转了，能层也没有了。

这余下的一份，转到极限时占${1-\frac1{\sqrt2}}$，约$29\%$。要取到上限，每一步都得使面积一点也不增加。每次只扔进一点东西时，「不可约质量不减」不必借用面积定理，见第 6 题。

边界情况：靠石头碎开，实际上几乎办不到。石头从极远处静止落下时，两块分开的相对速度要超过光速的七成。1977 年，布兰福德（Roger Blandford）和兹纳耶克（Roman Znajek）指出，穿过黑洞的:term[磁场]{id="physics.electromagnetism.magnetic-field"}（magnetic field）也能把转动的能量带出来。有些星系的中心射出极长的喷流（jet），许多人认为靠的就是这个。

### 转得快的黑洞旁边

[史瓦西时空中的轨道](lesson:physics.general-relativity.schwarzschild-orbits#thm-isco)那一节许诺过，:term[黑洞]{id="physics.general-relativity.black-hole"}转动时，:term[最内稳定圆轨道]{id="physics.general-relativity.isco"}（innermost stable circular orbit，ISCO）可以更近，放出的能量可以更多。

轨道在赤道面里，结果如下。办法和那一节相同，算式长得多，这里只给出。

| $a_*$ | 顺着转 | 放出静能的 | 逆着转 | 放出静能的 |
| --- | --- | --- | --- | --- |
| $0$ | $6r_{\mathrm g}$ | $5.7\%$ | $6r_{\mathrm g}$ | $5.7\%$ |
| $0.5$ | $4.23r_{\mathrm g}$ | $8.2\%$ | $7.55r_{\mathrm g}$ | $4.5\%$ |
| $0.9$ | $2.32r_{\mathrm g}$ | $15.6\%$ | $8.72r_{\mathrm g}$ | $3.9\%$ |
| $0.998$ | $1.24r_{\mathrm g}$ | $32\%$ | $8.99r_{\mathrm g}$ | $3.8\%$ |
| 趋于$1$ | 趋于$r_{\mathrm g}$ | 趋于$42\%$ | 趋于$9r_{\mathrm g}$ | 趋于$3.8\%$ |

「放出静能的」照那一节的[理想化的账](lesson:physics.general-relativity.schwarzschild-orbits#thm-isco-energy)来算。冷的物质从极远处慢慢转到这条轨道为止，接手角动量的气体在极远处。途中丢掉的能量全都变成光，光都传到了极远处。

顺着转，有:term[拖曳]{id="physics.general-relativity.frame-dragging"}帮忙，可以站得更里面。逆着转，反而得站远些。

不计:term[磁场]{id="physics.electromagnetism.magnetic-field"}从转动里带出的能量，真的:term[吸积]{id="physics.general-relativity.accretion"}（accretion）盘到不了$42\%$。1974 年，索恩（Kip Thorne）算出，盘发的光有一部分被黑洞吞回去，拖慢它的转动。$a_*$升到约$0.998$就停住，放出的约三成。

那一节的两道题现在接得上。第 1 题说，电影里的行星要钟慢上几万倍，黑洞就得转得几乎到极限。那时稳定的圆轨道能挨到:term[视界]{id="physics.general-relativity.event-horizon"}近旁，钟才慢得下来。

第 4 题的:term[X 射线双星]{id="physics.astrophysics.x-ray-binary"}（X-ray binary），每秒闪$450$次，黑洞取$6.3$个太阳重。不转动时，最内稳定圆轨道上每秒只有$349$圈，不够快。赤道面上顺着转的自由圆轨道，由$r$的测地线方程解得

$$
\dv\varphi t=\frac{c\sqrt{r_{\mathrm g}}}{r^{3/2}+a\sqrt{r_{\mathrm g}}} .
$$

配上转动时的最内稳定圆轨道，$a_*$到约$0.30$就够了。几家量的质量不同，$5.4$到$7$个太阳都有。$a_*$就要$0.13$到$0.41$。这还是假定一圈闪一次。

盘的内边在哪里，说出黑洞转得多快。天文学家由盘发出的 X 射线去估内边，这样量过几十个黑洞的自转。得数要靠盘的模型，误差不小。

最后看:term[黑洞的影子]{id="physics.general-relativity.black-hole-shadow"}（black hole shadow），也就是朝黑洞看过去的[那块黑斑](lesson:physics.general-relativity.light-deflection#def-black-hole-shadow)。黑洞转动时照样这样说，光路倒着追到$r_+$近旁为止。影子的边不是视界。

不转动时，它是正圆，半径相当于:term[瞄准距离]{id="physics.general-relativity.impact-parameter"}（impact parameter）的[临界值$b_{\mathrm c}$](lesson:physics.general-relativity.light-deflection#thm-critical-impact)。

转动时，光路不能直接倒着走。交叉项使$t$换成$-t$以后:term[度规]{id="physics.general-relativity.spacetime-metric"}变了样。要把$\varphi$也换成$-\varphi$，才变回来。也就是说，倒着追光路，要当作黑洞朝反方向转。

顺着转的光能绕到更近的地方，逆着转的绕得远。所以从侧面看，影子偏向一边。下面的数这里不证，都和一样重、不转动的黑洞比，自转接近极限：

- 从赤道面里看，影子的横向宽是$87\%$，高几乎不变。和它面积相同的圆，直径是$95\%$。
- 沿着转轴看，影子仍是正圆，直径是$93\%$。

单看大小，很难说出黑洞转得多快。

## 几何图像

![左右两幅图。左图标着「从旁边看：过转轴的切面」。正中一个灰色的圆，写着「视界以内」，外面裹着一层强调色的能层，左右两侧最厚，往上往下变薄，在竖直虚线标出的转轴处和灰圆相接，下方有引线写着「两极处相接」。转轴上端有一个弯箭头，朝着看图人的一边从左往右转。右图标着「顺着转轴往下看：赤道面」。灰色的圆外面是一圈强调色的能层，圆里的箭头逆时针转。四个圆点在斜上、斜下的四个方向上，离得同样远。每个圆点有一条虚线笔直指向中心，还有一条带箭头的粗线。粗线起初贴着虚线，越往里越朝逆时针方向弯，进了能层就急转起来，贴着灰圆绕圈。左下角写着虚线是笔直落下，粗线是石头走的路。两图各有一根标着 2 r 下标 g 的比例尺。](ergosphere.svg)

取${a=0.95\,r_{\mathrm g}}$，把$r$和角当作平面上的极坐标（polar coordinates）来画。$r$只是标签，图上的长短和尺量的不一样。

右图的四块石头从极远处静止落下，角动量都是零。离得远时，路几乎贴着虚线。越往里弯得越急，到了:term[能层]{id="physics.general-relativity.ergosphere"}里就绕起圈来。粗线画到:term[视界]{id="physics.general-relativity.event-horizon"}外面一点点为止。

![横轴是 r 除以 r 下标 g，刻度有 3、4、5、6。纵轴是角速度，顺着黑洞转为正。两条细线围出一块浅色的区域，上面一条标着「顺着转的光」，下面一条标着「逆着转的光」，正中一条强调色的粗线标着「角动量为零的石头」。三条线在左边标着「视界」的竖直虚线处会合于一个圆点，圆点在零的上方。往右，上面的线先稍稍升高，再慢慢下降，粗线下降到接近零。下面的线从圆点往下降，在标着「能层边界」的竖直虚线处穿过零，再往下降，后来又慢慢回升。两条虚线之间写着「能层」。](angular-speeds.svg)

同一个:term[黑洞]{id="physics.general-relativity.black-hole"}，赤道面上。浅色的一块是每个$r$处能有的角速度，纵轴没有标数。零线就是「相对极远处静止」。零线从右边画过来，到能层边界就出了浅色的一块。

## 例题

### 例 1　停在能层里的飞船

一颗大星塌成的:term[黑洞]{id="physics.general-relativity.black-hole"}，设质量是太阳的$10$倍，${a_*=0.7}$。取${\frac{GM_\odot}{c^2}=1.477}$千米，${c=2.998\times10^8\,\mathrm{m/s}}$，$M_\odot$是太阳的质量。

(1) :term[视界]{id="physics.general-relativity.event-horizon"}在哪里？赤道面上:term[能层]{id="physics.general-relativity.ergosphere"}到哪里为止？

(2) 视界每秒转几圈？

(3) 一艘飞船开着发动机，留在赤道面上${r=27}$千米处，$r$一直不变。在极远处的人看来，它每秒至少转几圈，至多转几圈？角动量是零的石头，经过这里时是多少？

**为什么想到这么做**：先换成$r_{\mathrm g}$和$a$，头两问代式子就行。第三问，27 千米落在能层里，停是停不住的。能有的角速度夹在$\Omega_-$和$\Omega_+$之间，石头的正在当中。

**推导**：(1) ${r_{\mathrm g}=14.77}$千米，${a=10.34}$千米。

$$
r_+=14.77\times\bigl(1+\sqrt{1-0.49}\bigr)\,\mathrm{km}\approx25.3\,\mathrm{km} .
$$

赤道面上${\cos\theta=0}$，${r_{\mathrm E}=2r_{\mathrm g}\approx29.5}$千米。

(2) ${\Omega_{\mathrm H}=\frac{ca}{2r_{\mathrm g}r_+}\approx4.14\times10^3}$弧度每秒，除以$2\pi$，每秒约$660$圈。

(3) 赤道面上${\Sigma=r^2}$，在${r=27}$千米处，

$$
-g_{\varphi\varphi}=r^2+a^2+\frac{2r_{\mathrm g}a^2}r\approx953\,\mathrm{km^2},\qquad
g_{0\varphi}=\frac{2r_{\mathrm g}a}r\approx11.3\,\mathrm{km},\qquad
\sqrt\Delta\approx6.19\,\mathrm{km} .
$$

石头的${\omega=\frac{c\,g_{0\varphi}}{-g_{\varphi\varphi}}}$，约每秒$566$圈。两边各能偏离$\frac{c\sqrt\Delta}{-g_{\varphi\varphi}}$，约每秒$310$圈。所以飞船每秒至少转约$256$圈，至多转约$876$圈。两头都是光才做得到，飞船只能在中间。

一座城市那么大的地方，每秒整个转上几百圈。飞船就算逆着转动全力开发动机，也得每秒跟着转两百多圈。

### 例 2　引力探测器 B 等的是什么

卫星沿圆轨道从两极上空飞过，离地高$642$千米，地球半径取$6371$千米。地球的角动量${J=5.86\times10^{33}\,\mathrm{J\,s}}$，${G=6.674\times10^{-11}\,\mathrm{N\,m^2/kg^2}}$，${c=2.998\times10^8\,\mathrm{m/s}}$。一年取$3.156\times10^7$秒，$1$弧度是$2.063\times10^8$毫角秒。

(1) 绕一圈平均下来，:term[参考系拖曳]{id="physics.general-relativity.frame-dragging"}使陀螺的轴以多大的角速度转？绕着哪根轴？

(2) 陀螺的轴对着飞马座的一颗星，它在天赤道（celestial equator）以北约$17^\circ$。一年里，轴的方向挪了多少？和预言的$39.2$毫角秒比一比。

(3) 这么小的角，相当于多远处一根头发丝的粗细？头发丝取$0.08$毫米。

**为什么想到这么做**：卫星一圈只要一个半小时，轴一年才歪一点点。所以可以先把一圈里的角速度平均掉，再乘时间。矢量要分方向平均。

**推导**：(1) 取$z$轴沿$\vb J$，卫星在$xz$平面里转。单位矢量是${\hat{\vb r}=(\sin\theta,0,\cos\theta)}$，$\theta$匀速走过一圈。卫星比光慢得多，照用陀螺的定理，

$$
3(\vb J\cdot\hat{\vb r})\,\hat{\vb r}-\vb J=J\,\bigl(3\sin\theta\cos\theta,\ 0,\ 3\cos^2\theta-1\bigr) .
$$

一圈里，$\sin\theta\cos\theta$的平均是零，$\cos^2\theta$的平均是一半。所以平均的角速度沿$\vb J$的方向，

$$
\bar\Omega=\frac{GJ}{2c^2r^3} .
$$

极点上空顺着转，赤道上空逆着转，前者更强，合起来仍顺着地球转，只剩极点处的四分之一。

(2) ${r=7.013\times10^6}$米，${\bar\Omega\approx6.31\times10^{-15}}$弧度每秒，一年约$41.1$毫角秒。这是绕地轴转的角。陀螺的轴和地轴不垂直，成$73^\circ$，它的端点画的圈就小一些：

$$
41.1\times\sin73^\circ\approx39.3 .
$$

和预言的$39.2$几乎一样。留下的一点差别，来自轨道和地球都不是理想的圆和球。

(3) $39.3$毫角秒是$1.90\times10^{-7}$弧度，

$$
\frac{8\times10^{-5}\,\mathrm m}{1.90\times10^{-7}}\approx420\,\mathrm m .
$$

四百多米外看一根头发丝。别处来的漂移，一年里总共都得比这小，才量得出地球带着时空转的这一点。

## 常见误区

- 「旋转的:term[黑洞]{id="physics.general-relativity.black-hole"}像勺子搅咖啡，可见空间是一种会流动的东西。」流体有流速，仪器放进去就量得出。这里量不出这样一个速度：在同一处自由飞过的东西，朝哪边走的都有，加速度计都读零。变的是:term[度规]{id="physics.general-relativity.spacetime-metric"}，不必假设有什么在流。
- 「黑洞想转多快就转多快。」要有:term[视界]{id="physics.general-relativity.event-horizon"}，$a_*$就不能超过$1$。这个上限不是说表面的速度到了光速，黑洞没有那样的表面。它说的是，一定的质量，只装得下这么多角动量。
