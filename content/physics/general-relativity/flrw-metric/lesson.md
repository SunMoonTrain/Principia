---
id: physics.general-relativity.flrw-metric
title: |
  宇宙学原理与 FLRW 度规
goal: |
  会由均匀和各向同性写出 FLRW 度规，说明空间的三种曲率，并由尺度因子得到哈勃定律。
prerequisites: [physics.general-relativity.geodesic-equation, math.differential-geometry.ricci-curvature]
minutes: 117
summary: |
  均匀又各向同性的宇宙，只剩一个$a(t)$和一个常数$k$。
status: reviewed
---

## 这一节要回答的问题

不管朝哪个方向看，远处的星系几乎都在离我们而去，越远的退得越快。难道地球正好在一场爆炸的中心？

## 讲解

### 四面八方都在远去

1912 年起，美国天文学家斯里弗（Vesto Slipher）给一个个旋涡星云拍光谱。星云朝我们来，谱线往蓝的一端挪。离我们去，谱线往红的一端挪。到 1917 年他量了二十几个，绝大多数在离去，快的每秒一千千米上下。

那时还没有人知道它们有多远。1929 年，哈勃（Edwin Hubble）给二十几个星系估出了距离，把速度对距离画成一张图。点大致散在一条过原点的直线两旁：远一倍，就快一倍。

谱线为什么会挪，留给[宇宙学红移](lesson:physics.general-relativity.cosmological-redshift)。这里先照当时的办法，把它读成速度。

现在拿一根橡皮筋，每隔$10$厘米钉一个扣子，两头慢慢拉开，让它均匀地伸长。十秒以后，每一段都从$10$厘米变成$12$厘米。

站在中间任意一个扣子上看。紧挨着的扣子，左右各远了$2$厘米。隔一个的远了$4$厘米，隔两个的远了$6$厘米。远一倍，就快一倍，和哈勃的图一样。

换一个扣子站，看到的一模一样。每个扣子都像是中心，也就没有谁真是中心。扣子没有在橡皮筋上爬，是它们之间的橡皮筋变长了。

橡皮筋有两头，站在头上的扣子，一边没有邻居。拿它比方宇宙，得想成没有头的。要把比方变成物理，还有三件事要说清：假设了什么，「现在」怎样定，距离由谁来量。

### 宇宙学原理

::anchor{id="def-cosmological-principle"}
把几亿光年以内的疏密起伏抹平以后，假设可以给每个事件标一个时刻，使同一时刻的空间处处一样，并且在每一点，跟着当地物质的平均运动走的人，朝各个方向看都一样。这条假设叫作:term[宇宙学原理]{id="physics.general-relativity.cosmological-principle"}（cosmological principle）。处处一样，叫作均匀（homogeneous）。朝各个方向都一样，叫作各向同性（isotropic）。

读法：换个地方，看不出差别。原地转个身，也看不出差别。

这里的「一样」，管一切量得到的东西：疏密、快慢、距离、弯曲。所以在任何一点，由当地的情形，都挑不出一个特殊的方向。换句话说，由当地的情形给每个方向量出一个数，各个方向的数只能相等。

不为零的箭挑得出方向，顺着它和逆着它就不同。所以由当地的情形算出的箭，只能是零。伸得最快、弯得最厉害的方向也挑得出，所以这些量在各个方向上只能相等。后面推:term[度规]{id="physics.general-relativity.spacetime-metric"}（metric），反复用的就是这两句。

推度规时，比的只是每一点近旁的情形。要是连很远的地方也比进去，要求就更严，见后面的「三种空间」。

它是假设，两半的依据不一样。

- 各向同性有观测。天上各处都有:term[宇宙微波背景]{id="physics.general-relativity.cosmic-microwave-background"}（cosmic microwave background），它是早期宇宙留下的光。扣掉地球自己运动带来的一份，各方向的温度只差约十万分之一。
- 均匀不能这样直接看到，因为我们只站在一处。要另加一条：我们的位置不特殊。这样，别处的人也该看到各个方向一样。星系巡天（galaxy survey）的计数支持它：在几亿光年以上的大格子里，各格的星系差不多一样多。

为什么要同时说两半？它们各管各的，拿两个设想的宇宙来看。

- 均匀，却不各向同性：处处有一样强、朝同一个方向的:term[磁场]{id="physics.electromagnetism.magnetic-field"}（magnetic field）。换个地方看不出差别，转个身就看出来了。
- 绕一点各向同性，却不均匀：星系排成一层层球壳，我们在正中心，各层有疏有密。从这里看，四面都一样。挪到别处去，就不一样了。

第二个宇宙，单靠「从我们这里看，各方向都一样」排除不掉，所以才要加上「我们不特殊」。反过来，每一点都各向同性，弯曲就只能处处一样，后面推度规时会用到。

边界情况：近处一点也不均匀。太阳系、银河系、星系团，疏密差得极多。所以这一节的度规只管抹平以后的宇宙，不管银河系里面。

### 共动坐标和宇宙时

橡皮筋上可以印刻度。橡皮筋拉长，刻度跟着走，扣子对着的数一直不变。给宇宙编号，也用这个办法。

::anchor{id="def-comoving-coordinates"}
在合乎:term[宇宙学原理]{id="physics.general-relativity.cosmological-principle"}的时空里取空间坐标$x^i$，使跟着当地物质的平均运动走的东西，坐标都不随时间变，这样的坐标叫作:term[共动坐标]{id="physics.general-relativity.comoving-coordinates"}（comoving coordinates）。坐标不变的星系、钟和人，叫作共动的。

读法：坐标印在橡皮筋上，橡皮筋怎样伸，都不用改号码。

为什么这样取：星系的号码不变，宇宙怎样变就全写进:term[度规]{id="physics.general-relativity.spacetime-metric"}里。反例：从我们这里把尺一直铺出去，铺了多长就算坐标是多少。远处星系的这个坐标一直在变，所以它不是共动坐标。

::anchor{id="def-peculiar-velocity"}
一个星系相对当地共动的人的速度，叫作它的:term[本动速度]{id="physics.general-relativity.peculiar-velocity"}（peculiar velocity）。

读法：扣子自己在橡皮筋上爬得多快。

为什么要单给它起名：真的星系被邻居的引力拉着，不会正好跟着平均运动走。本动速度多在每秒几百千米。共动的星系是理想的情形，有本动速度的星系，共动坐标会慢慢变。

再定时间。

::anchor{id="def-cosmic-time"}
设时空合乎宇宙学原理，每个共动的人带一只理想的钟。把这些钟对好，使钟读数相同的事件合起来，成为一个均匀并且各向同性的空间，近旁的钟拨得怎样，也算在「各向同性」里。这样对好以后，共动的钟的读数$t$，叫作:term[宇宙时]{id="physics.general-relativity.cosmic-time"}（cosmic time）。

读法：$t$是:term[坐标时]{id="physics.general-relativity.coordinate-time"}（coordinate time），又正好是每一只共动的钟的读数。

为什么对得好：两个这样的空间之间，各处共动的钟走过的一定一样多。要是有的多、有的少，地方就有了差别。所以可以约好一件处处都会发生的事，例如:term[微波背景]{id="physics.general-relativity.cosmic-microwave-background"}降到某个温度。大家在那一刻把钟拨到同一个数，以后就一直对得上。

为什么近旁的钟也要算进去？设想宇宙一动不动，空间又平直，把钟按位置斜着拨一点。朝某个方向越远，拨快越多，反方向越远，拨慢越多。读数相同的事件，合起来仍是一个均匀的平直空间，光看空间查不出毛病。

可是共动的人看得出，一边的钟拨快了，另一边的拨慢了，方向就有了差别。所以这样拨不算对好。对好以后，还能任选的只有从几点数起。

边界情况：有本动速度的钟，读数一般不是$t$，走得慢一点。每秒几百千米时，只慢百万分之一上下。

坐标定好了，度规就简单得多。

- ${g_{00}=1}$。共动的钟${\dd x^i=0}$，读数又是$t$，所以${\dd s^2=c^2\,\dd t^2}$。
- ${g_{0i}=0}$。取一个共动的人，用他当地的:term[局部惯性系]{id="physics.general-relativity.local-inertial-frame"}（local inertial frame）。他眼中同时的事件，要是和$t$相同的事件对不齐，就有一个方向歪得最厉害。那个方向就特殊了。

两条的细致证明见第 5 题。于是只剩空间的一块：

$$
\dd s^2=c^2\,\dd t^2-h_{ij}(t,x)\,\dd x^i\,\dd x^j .
$$

$h_{ij}$是同一时刻的空间里的黎曼度量（Riemannian metric），它是正定的。

### 尺度因子

$h_{ij}$怎样随$t$变？看一点附近的一个小球面。过一会儿，它要是在某个方向伸得比别的方向多，那个方向就特殊了。所以各个方向伸长的比例只能一样。

这个比例也不能随地点变，否则伸得越来越快的那个方向又特殊了。所以从一个时刻到另一个时刻，处处、各方向的小距离，都乘上同一个数。

::anchor{id="def-scale-factor"}
设时空合乎:term[宇宙学原理]{id="physics.general-relativity.cosmological-principle"}，$t$是:term[宇宙时]{id="physics.general-relativity.cosmic-time"}，$x^i$是:term[共动坐标]{id="physics.general-relativity.comoving-coordinates"}。这时同一$t$的空间，度量可以写成$a(t)^2\,\gamma_{ij}(x)$，其中$\gamma_{ij}$不含$t$，${a(t)>0}$。$a(t)$叫作:term[尺度因子]{id="physics.general-relativity.cosmic-scale-factor"}（scale factor），并且规定今天的$a$是$1$。

读法：从$t_1$到$t_2$，宇宙里的大距离都变为原来的$\frac{a(t_2)}{a(t_1)}$倍。$\gamma_{ij}$就是今天的空间的度量。

为什么要规定今天是$1$：把$a$整个乘上一个常数，再把$\gamma_{ij}$除以它的平方，乘积不变。有意义的只有两个时刻的$a$之比。有的书换一种规定，让$a$带长度的单位。

反例：设想空间沿三个互相垂直的方向，各按各的倍数伸长，彼此不成比例。这样的宇宙处处一样，却不各向同性，也就没有一个公共的$a(t)$。

[多变量微积分](lesson:math.vector-calculus.curvilinear-coordinates#def-scale-factor)里，曲线坐标的$h$也叫尺度因子。那里说的是坐标变一点、点挪多远，和这里只是同名。

### 度规的样子

::anchor{id="thm-flrw-metric"}
**定理（:term[FLRW 度规]{id="physics.general-relativity.flrw-metric"}，Friedmann–Lemaître–Robertson–Walker metric）**　设时空合乎:term[宇宙学原理]{id="physics.general-relativity.cosmological-principle"}，$t$是:term[宇宙时]{id="physics.general-relativity.cosmic-time"}，$a(t)$是:term[尺度因子]{id="physics.general-relativity.cosmic-scale-factor"}，同一$t$的空间里，任意两点都有分段光滑的曲线相连。任取一个共动的星系作原点，则在它附近可以取:term[共动坐标]{id="physics.general-relativity.comoving-coordinates"}$(r,\theta,\varphi)$，两个角照球坐标取，使${\dd s^2=c^2\,\dd t^2-a(t)^2\Bigl[\frac{\dd r^2}{1-kr^2}+r^2(\dd\theta^2+\sin^2\theta\,\dd\varphi^2)\Bigr]}$，其中$k$是和$t$、和地点都无关的实数，${r>0}$，${k>0}$时${r<\frac1{\sqrt k}}$。$k$是今天的空间的曲率。

读法：抹平以后的宇宙，要知道的只有一个函数$a(t)$和一个数$k$。

名字是四个人的。弗里德曼（Alexander Friedmann）在 1922 年，勒梅特（Georges Lemaître）在 1927 年，从广义相对论的方程里各自解出了会膨胀的宇宙。1930 年代中期，罗伯逊（Howard Robertson）和沃克（Arthur Walker）换了一条路。不用那些方程，只凭均匀和各向同性，:term[度规]{id="physics.general-relativity.spacetime-metric"}就只能是这个样子。

:::proof
**证明思路**：由前两段，${\dd s^2=c^2\,\dd t^2-a(t)^2\,\gamma_{ij}\,\dd x^i\,\dd x^j}$。只要定出$\gamma_{ij}$，它是三维的黎曼度量，在每一点都各向同性。

第一步，它处处弯得一样。三维里，过一点的平面由和它垂直的方向定下来。在任意一点，各个方向都一样，所以那里各张平面的截面曲率（sectional curvature）相等。

每一点都这样，空间又是三维的、连成一片。这时各点的这个数也相同，见[里奇张量与标量曲率](lesson:math.differential-geometry.ricci-curvature)第 6 题（3）。把它记作$k$。

于是$\gamma_{ij}$是常曲率（constant curvature）的，里奇张量（Ricci tensor）[满足](lesson:math.differential-geometry.ricci-curvature#thm-constant-curvature-ricci)${R_{ij}=2k\,\gamma_{ij}}$。

第二步，选坐标。从原点看，各方向一样，所以空间由一层层以它为心的球面组成。用$\gamma_{ij}$量每层的大圆（great circle），周长除以$2\pi$，记作$r$。离原点很近时，空间和平直的几乎一样，外面一层比里面一层大，所以$r$可以当坐标。

往外走时，让$\theta$、$\varphi$不变，方向和每层球面垂直。球面上没有特殊的方向，这样的走法接得上，也没有交叉项。所以

$$
\gamma_{ij}\,\dd x^i\,\dd x^j=\frac{\dd r^2}{f(r)}+r^2(\dd\theta^2+\sin^2\theta\,\dd\varphi^2),\qquad f>0 .
$$

第三步，解出$f$。这个度量的里奇张量，要用的两个分量是

$$
R_{rr}=-\frac{f'}{rf},\qquad R_{\theta\theta}=1-f-\tfrac12\,rf' ,
$$

算法见第 6 题。由${R_{rr}=\frac{2k}f}$，得${f'=-2kr}$。积分，${f=C-kr^2}$，$C$是常数。代进${R_{\theta\theta}=2kr^2}$，左边是${1-C+2kr^2}$，所以${C=1}$。
:::

反过来，这样写出来的空间，的确处处弯得一样，曲率是$k$，[那一节](lesson:math.differential-geometry.ricci-curvature#thm-constant-curvature-metric)证过。两半合起来，才说得上「只能是这个样子」。

第二步里，球面一层层铺满原点附近、$r$当得了坐标，这里只说了道理，没有证全。

证明管的只是$\gamma_{ij}$。时空的度规里，空间的一块是$-a^2\gamma_{ij}$，前面带负号。照[度规整体变号](lesson:math.differential-geometry.ricci-curvature#thm-sign-flip)的定理，添一个负号，里奇张量不变，截面曲率、标量曲率（scalar curvature）变号。

所以说空间弯多少，一律拿正定的那一个来说，球面那样弯的是正的。

$k$和$r$各要提醒一句。

- $k$带单位，是长度的负二次方。它是今天的空间的曲率。时刻$t$的空间，度量多乘了$a^2$，曲率是$\frac k{a^2}$。
- $r$是共动坐标。星系只要是共动的，它的$r$就一直不变。时空里那一层球面，:term[面积半径]{id="physics.general-relativity.areal-radius"}（areal radius）是$a(t)\,r$，今天正好等于$r$。$r$一般也不是到原点的距离。

原点在哪里都行。换一个星系作原点，式子还是这一个，$k$和$a(t)$都不变。

### 三种空间

同一:term[宇宙时]{id="physics.general-relativity.cosmic-time"}的空间，照$k$的正负分成三种。

- ${k=0}$：平直的空间，圈长是$2\pi$乘半径。
- ${k>0}$：像三维球面（three-sphere）那样弯，圈比平直时的短。整个空间要是一个三维球面，总体积就有限，却没有边。朝一个方向一直走，会绕回来。
- ${k<0}$：双曲空间（hyperbolic space），圈比平直时的长。${k=-1}$时，二维的样子就是[双曲半平面](lesson:math.differential-geometry.riemannian-metrics#def-hyperbolic-half-plane)（hyperbolic half-plane）。

双曲空间不是解析几何里的双曲面（hyperboloid）。双曲面摆在普通的空间里，用普通的尺去量，各处弯得不一样，算不上均匀。

定理只管原点附近。推它的时候，用到的也只是每一点近旁的各向同性。只要求这么多，整个空间接成什么样，$k$定不全。

${k=0}$的空间可以像圆柱面那样卷起来，见[第一基本形式](lesson:math.differential-geometry.first-fundamental-form)第 8 题。三个方向都卷起来，总体积就有限。${k<0}$的也有总体积有限的接法，这里不证。所以只管近旁时，${k\le0}$的空间，总体积有限、无限都有可能。

这样卷起来的空间，要看得够远才露出破绽。朝有的方向一直走，会回到原处，朝有的方向不会。要是把「朝各个方向都一样」用到整个空间上，它就不合格了。

数学里的:term[最大对称]{id="math.differential-geometry.maximally-symmetric"}（maximally symmetric），也比只管近旁严。平的:term[环面]{id="math.topology.torus"}（flat torus）在每一点附近都和平面一样，却不算最大对称，见[李导数与基灵向量场](lesson:math.differential-geometry.lie-derivative#def-maximally-symmetric)。那里说宇宙学假定空间最大对称，这比定理的推导里用到的要多。

可是最大对称也说不出整个空间有多大。平面上去掉边的一块圆盘，照它的定义也算。

我们的宇宙是哪一种？把:term[微波背景]{id="physics.general-relativity.cosmic-microwave-background"}和星系的分布合起来看，今天的$k$和零分不开。要是真有弯曲，曲率半径$\frac1{\sqrt{\lvert k\rvert}}$至少约两千亿光年。这个数会随所用的模型变一些。

### 没有东西在推星系

::anchor{id="thm-comoving-geodesic"}
**定理（共动的东西在自由下落）**　在:term[FLRW 度规]{id="physics.general-relativity.flrw-metric"}里，$t$是:term[宇宙时]{id="physics.general-relativity.cosmic-time"}，$(r,\theta,\varphi)$是:term[共动坐标]{id="physics.general-relativity.comoving-coordinates"}。空间坐标一直不变的世界线，是类时（timelike）测地线（geodesic）。

:::proof
**证明**：由克里斯托费尔符号（Christoffel symbols）的公式，

$$
\Gamma^\mu_{00}=\tfrac12\,g^{\mu\nu}\bigl(2\,\partial_0g_{0\nu}-\partial_\nu g_{00}\bigr).
$$

${g_{00}=1}$，${g_{0i}=0}$，都是常数，所以${\Gamma^\mu_{00}=0}$。空间坐标不变时，固有时（proper time）就是$t$，${U^\mu=(c,0,0,0)}$，也是常数。于是${\dv{U^\mu}\tau+\Gamma^\mu_{\nu\rho}\,U^\nu U^\rho=0}$，照[类时测地线的定理](lesson:physics.general-relativity.geodesic-equation#thm-timelike-geodesic)，它是测地线。
:::

读法：共动的人带着加速度计（accelerometer），读数是零。远处的星系越离越远，可是没有东西推它。

这和:term[测地线假设]{id="physics.general-relativity.geodesic-principle"}（geodesic principle）接得上。星系和整个宇宙比，小得像一个点，抹平以后又只受引力，所以本来就该走测地线。共动的一批，正好坐标不变。

边界情况：反过来不对。有:term[本动速度]{id="physics.general-relativity.peculiar-velocity"}的星系也可以在自由下落，它的坐标却在变。

### 现在相距多远

:term[固有距离]{id="physics.general-relativity.proper-distance"}（proper distance）原来是对:term[静态坐标]{id="physics.general-relativity.static-spacetime"}（static coordinates）定义的。现在:term[度规]{id="physics.general-relativity.spacetime-metric"}里有$a(t)$，那个定义不能直接搬来。先要说定「现在」怎样切：:term[宇宙时]{id="physics.general-relativity.cosmic-time"}相同，就算现在。

::anchor{id="def-distance-at-cosmic-time"}
在:term[FLRW 度规]{id="physics.general-relativity.flrw-metric"}里取定宇宙时$t$。沿同一$t$的空间里的一条曲线，把${\dd\ell=a(t)\sqrt{\gamma_{ij}\,\dd x^i\,\dd x^j}}$加起来，得到它的长度。两个共动的星系之间最短的那条的长度，叫作它们在宇宙时$t$的固有距离，记作$D(t)$。

读法：想象沿途密密地站着共动的人，手里的钟都对好了。约好的时刻一到，各人量出自己到下一个人有多远，再全加起来。

每个人为什么量得准？相邻的两人挨得极近，光来回的一会儿里，$a$几乎没有变。${g_{0i}=0}$，所以在他当地，$t$相同的两点正好同时。这和[静态时空里的理由](lesson:physics.general-relativity.spacetime-metric#def-proper-distance)一样。

没有人真能这样去量，这只是把「现在」和「多远」说准。天文学家量的是亮度、张角，再换算过来。

在:term[共动坐标]{id="physics.general-relativity.comoving-coordinates"}$(r,\theta,\varphi)$盖得到的地方，从原点沿半径走最短，因为$\theta$、$\varphi$一变，路就要添上一份。这时${\dd\theta=\dd\varphi=0}$，所以

$$
D(t)=a(t)\int_0^r\frac{\dd s}{\sqrt{1-ks^2}} .
$$

积分里没有$t$。星系的$r$不变，积分就一直是同一个数，也就是今天的距离。

边界情况：切法换了，距离也会变。以很快的速度穿过宇宙的飞船，照自己的「同时」去量，得到的不是$D(t)$。

### 哈勃定律

距离等于$a(t)$乘上一个不变的数，它变得多快就清楚了。

::anchor{id="def-hubble-parameter"}
${H(t)=\frac{\dot a(t)}{a(t)}}$叫作:term[哈勃参数]{id="physics.general-relativity.hubble-parameter"}（Hubble parameter），$a$是:term[尺度因子]{id="physics.general-relativity.cosmic-scale-factor"}，字母上的点表示对:term[宇宙时]{id="physics.general-relativity.cosmic-time"}$t$求导。

读法：单位时间里，大距离增长了几成。宇宙在收缩时，它是负的。

::anchor{id="thm-hubble-law"}
**定理（:term[哈勃定律]{id="physics.general-relativity.hubble-law"}，Hubble's law）**　在:term[FLRW 度规]{id="physics.general-relativity.flrw-metric"}里，设两个星系都是共动的，$D(t)$是它们在宇宙时$t$的:term[固有距离]{id="physics.general-relativity.proper-distance"}，$H(t)$是哈勃参数，则${\dv Dt=H(t)\,D(t)}$。$\dv Dt$叫作:term[退行速度]{id="physics.general-relativity.recession-velocity"}（recession velocity）。

:::proof
**证明**：从$t_1$到$t_2$，沿途每条曲线的长度都乘上$\frac{a(t_2)}{a(t_1)}$。最短的一条仍是最短的。所以${D(t)=a(t)\,D_0}$，$D_0$是今天的距离，不随$t$变。求导，得${\dot a\,D_0=\frac{\dot a}a\,D}$。
:::

读法：同一时刻，远一倍的星系，退行也快一倍。

定理里没有挑出哪一个星系。随便站在哪一个上面，看到的都是这条关系，$H$也是同一个数。这就是开头那个问题的答案：四面八方都离我们而去，不说明我们在中心。

::anchor{id="def-hubble-constant"}
哈勃参数在今天的值，叫作:term[哈勃常数]{id="physics.general-relativity.hubble-constant"}（Hubble constant），记作$H_0$，约是$70\,\mathrm{km/(s\cdot Mpc)}$。$\mathrm{Mpc}$是百万秒差距（megaparsec），约$326$万光年。

读法：每远$326$万光年，退行每秒快七十千米。它叫常数，说的是今天处处都是这个数，不是说它不随时间变。

真的星系还有:term[本动速度]{id="physics.general-relativity.peculiar-velocity"}，所以哈勃图上的点不正好落在直线上。哈勃 1929 年得出的斜率约是$500$，因为那时把距离估小了好几倍。今天两种主要的量法，得数还差百分之八左右，见[宇宙的膨胀历史](lesson:physics.general-relativity.cosmic-expansion-history)。

勒梅特 1927 年的文章里，已经由膨胀的解推出了这条正比关系。2018 年，国际天文学联合会建议把它改称哈勃-勒梅特定律。

### 退得比光还快

照:term[哈勃定律]{id="physics.general-relativity.hubble-law"}，今天比$\frac c{H_0}$还远的星系，:term[退行速度]{id="physics.general-relativity.recession-velocity"}都超过$c$。$\frac c{H_0}$约是$140$亿光年。这样的星系很多，算不算违反相对论？

不算。相对论限制的，是两样东西在同一处擦身而过的速度。用那里的:term[局部惯性系]{id="physics.general-relativity.local-inertial-frame"}去量，相对速度不能超过$c$。

$\dv Dt$不是这种速度。$D$由沿途的许多小段加起来，每一小段两头的人，相对速度都远小于$c$。段数越多，总长度就变得越快，加起来超过$c$并不稀奇。它是一个和，不是在哪个惯性系里量出的速度。

再看星系自己。共动的星系，世界线上${\dd s^2=c^2\,\dd t^2>0}$，处处类时。在它身边，光照样以$c$从它旁边超过去。没有哪个星系追上了光。

### 什么不跟着变长

尺子要是也跟着变长，膨胀就量不出来了。原子由电力束缚，尺子由原子排成，大小由这些力和量子力学定，不跟着$a(t)$变。

太阳系、银河系、星系团也不跟着变。它们由自己的引力束缚住，早就不随平均运动走了。用来推:term[度规]{id="physics.general-relativity.spacetime-metric"}的均匀，在那里不成立，那里的度规由当地的物质定，不是:term[FLRW 度规]{id="physics.general-relativity.flrw-metric"}。

所以膨胀的，是没有束缚在一起的星系、星系团之间的距离。

## 几何图像

![三个时刻的方格网，从左到右格子越来越大，下面分别标着 a = 1/2、a = 3/4、a = 1，今天。每幅都是横竖各四格，五个小椭圆钉在同样的格点上，三幅里椭圆一样大。左上的一个用强调色，它和右上的一个之间画着强调色的线段，都跨两格，三幅里越来越长。](grid-expansion.svg)

方格的号码是:term[共动坐标]{id="physics.general-relativity.comoving-coordinates"}，格子的边长正比于:term[尺度因子]{id="physics.general-relativity.cosmic-scale-factor"}。星系钉在格点上，自己不变大。线段始终跨两格，长度却一直在长。

![三张曲面，各画了一个中心点、四条从中心出发的线和一个圈，圈用强调色。左边是球面，标着 k 大于 0，圈短了一成。中间是平面，标着 k = 0，圈长是 2π 乘半径。右边是马鞍面，标着 k 小于 0，圈长了百分之九，圈跟着曲面上下起伏。](three-spaces.svg)

三种空间的二维类比。三幅里，沿曲面从中心走到圈上，路都一样长，圈却不一样长。短多少、长多少，是照图上的大小算的，圈越小差得越少。

球面和平面处处弯得一样。马鞍面只在中心附近像双曲空间，它各处弯得不同。

## 例题

### 例 1　搬到第二个星系上去

从我们看，同一方向上有甲、乙、丙三个共动的星系，今天离我们$100$、$200$、$300$百万秒差距。

(1) 设:term[退行速度]{id="physics.general-relativity.recession-velocity"}是每秒$7000$、$14000$、$21000$千米。乙上的天文学家看到什么？

(2) 另有一位模型的作者说，退行速度正比于距离的平方：每秒$3500$、$14000$、$31500$千米。这时乙看到什么？

**为什么想到这么做**：要判断我们是不是中心，就换一个地方再看一遍。乙量的距离，和我们量的是同一:term[宇宙时]{id="physics.general-relativity.cosmic-time"}的:term[固有距离]{id="physics.general-relativity.proper-distance"}，几段接在一条线上，可以直接加减。

**推导**：先说速度为什么能直接相减。乙和丙的距离${D_{\text{乙丙}}=D_{\text{丙}}-D_{\text{乙}}}$，对$t$求导，退行速度也相减。这里减的是两段长度变化的快慢，用同一个$t$计。

狭义相对论的[速度变换](lesson:physics.special-relativity.velocity-transformation)说的是另一件事。同一样东西的速度，从一个惯性系换到另一个，式子里才有分母。这里没有换惯性系。

(1) 我们在一侧，甲在我们和乙之间，丙在另一侧：

| 乙看到的 | 距离（百万秒差距） | 退行（千米每秒） | 相除 |
| --- | --- | --- | --- |
| 甲 | $100$ | ${14000-7000=7000}$ | $70$ |
| 我们 | $200$ | $14000$ | $70$ |
| 丙 | $100$ | ${21000-14000=7000}$ | $70$ |

两侧一样，斜率也一样。乙也会以为自己在中心。

(2) 甲以每秒${14000-3500=10500}$千米退行，丙以每秒${31500-14000=17500}$千米退行。两个离乙都是$100$百万秒差距，一侧慢，一侧快。乙一转身就看出，宇宙不各向同性。

在这个模型里，我们的位置特殊，:term[宇宙学原理]{id="physics.general-relativity.cosmological-principle"}不成立。一条过原点的直线，搬到哪里都还是同一条直线，弯的线搬过去就变了样。所以哈勃图上点子排成直线，正是「处处一样」该有的样子。

### 例 2　倒着放

取${H_0=70\,\mathrm{km/(s\cdot Mpc)}}$。假设每对星系一直以今天的:term[退行速度]{id="physics.general-relativity.recession-velocity"}离开，从来没有变快、变慢。

(1) 往回倒，相距$D$的两个星系，多久以前碰在一起？

(2) 哈勃 1929 年的$500$，给出多久？

**为什么想到这么做**：匀速时，时间就是距离除以速度。:term[哈勃定律]{id="physics.general-relativity.hubble-law"}里，两者正好成正比。

**推导**：(1) 时间是

$$
\frac D{H_0D}=\frac1{H_0} ,
$$

$D$约掉了。${1\,\mathrm{Mpc}=3.086\times10^{19}\,\mathrm{km}}$，一年是$3.156\times10^7$秒，所以

$$
\frac1{H_0}=\frac{3.086\times10^{19}}{70}\,\mathrm s\approx4.41\times10^{17}\,\mathrm s\approx140\text{ 亿年}.
$$

不论远近，每一对都在同一个时刻碰头，因为远的正好快。

(2) 换成$500$，时间是${140\times\frac{70}{500}\approx20}$亿年。那时由放射性估出的地球年龄，已经有十几亿到三十亿年（暂找不到来源）。地球和宇宙差不多老，甚至更老，这曾是一个大难题。后来距离改准了，数才拉开。

归零的是比例$a$，不是大家都挤到我们这里来。哪一个星系，都可以说成别的星系朝自己聚拢。

$140$亿年也只是量级。退行实际上时快时慢，真的年龄要先知道$a(t)$，见[弗里德曼方程](lesson:physics.general-relativity.friedmann-equations)和[宇宙的膨胀历史](lesson:physics.general-relativity.cosmic-expansion-history)。

## 常见误区

- 「宇宙从一点炸开，星系往外面空着的地方飞。」照:term[FLRW 度规]{id="physics.general-relativity.flrw-metric"}，每个时刻，星系都铺满整个空间，没有外面，也没有中心。空间要是无限的，那么$a$再小，它仍是无限的，只是处处更密。
- 「${k=0}$，所以时空是平直的。」平直的只是同一:term[宇宙时]{id="physics.general-relativity.cosmic-time"}的空间。用[由$\Gamma$算里奇张量的式子](lesson:math.differential-geometry.ricci-curvature#thm-ricci-formula)去算四维的:term[度规]{id="physics.general-relativity.spacetime-metric"}，${R_{00}=-\frac{3\ddot a}{c^2a}}$。$\ddot a$不是零，时空就是弯的。

  反过来也有例子：${k<0}$，${a=\sqrt{-k}\,ct}$，空间是弯的，时空却是平直的。令${\sqrt{-k}\,r=\sinh\chi}$，再取${T=t\cosh\chi}$，${X=ct\sinh\chi}$。线元就成了${c^2\,\dd T^2-\dd X^2-X^2(\dd\theta^2+\sin^2\theta\,\dd\varphi^2)}$，这是惯性系里的球坐标。
- 「越远的退得越快，所以一个星系越走越远，也就越走越快。」:term[哈勃定律]{id="physics.general-relativity.hubble-law"}比的是同一时刻远近不同的星系。盯住一个星系，它的:term[退行速度]{id="physics.general-relativity.recession-velocity"}是$\dot a\,D_0$，$D_0$不变，变快还是变慢要看$\dot a$。$\dot a$在减小时，它越走越远，却越走越慢。
