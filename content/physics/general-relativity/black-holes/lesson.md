---
id: physics.general-relativity.black-holes
title: |
  视界与黑洞
goal: |
  会用合适的坐标说明史瓦西半径处只是坐标奇点，并解释事件视界的含义。
prerequisites: [physics.general-relativity.schwarzschild-solution, physics.special-relativity.spacetime-diagrams]
minutes: 130
summary: |
  史瓦西时空在${r=r_{\mathrm s}}$处坏的只是坐标，那里是黑洞只进不出的视界。
status: reviewed
---

## 这一节要回答的问题

一个人往:term[黑洞]{id="physics.general-relativity.black-hole"}（black hole）里跳。远处的朋友一直看着他。他越来越慢，永远停在:term[视界]{id="physics.general-relativity.event-horizon"}（event horizon）外面一点点。

跳的人自己的表却照常走。黑洞有十个太阳重时，从视界到最后，还不到七十微秒。

两个说法都对。那么他到底掉没掉进去？

## 讲解

### 从一道熟悉的坎说起

不带电、不转动的球形天体外面，真空里的时空是:term[史瓦西度规]{id="physics.general-relativity.schwarzschild-metric"}（Schwarzschild metric）：

$$
\dd s^2=\Bigl(1-\frac{r_{\mathrm s}}r\Bigr)c^2\,\dd t^2-\frac{\dd r^2}{1-\frac{r_{\mathrm s}}r}-r^2(\dd\theta^2+\sin^2\theta\,\dd\varphi^2) .
$$

$r$是:term[面积半径]{id="physics.general-relativity.areal-radius"}（areal radius），$r_{\mathrm s}$是:term[史瓦西半径]{id="physics.general-relativity.schwarzschild-radius"}（Schwarzschild radius）。[史瓦西解](lesson:physics.general-relativity.schwarzschild-solution)那一节只管${r>r_{\mathrm s}}$。到了${r=r_{\mathrm s}}$，$\dd t^2$的系数成了零，$\dd r^2$的系数没有意义。

是时空到了头，还是坐标到了头？

这样的坎以前见过一道。[度规与弯曲时空](lesson:physics.general-relativity.spacetime-metric)第 6 题里，火箭匀加速，底部的固有加速度（proper acceleration）是$\alpha$。底部后面$\frac{c^2}\alpha$处有一道面，火箭的坐标在那里到头，${g_{00}\to0}$。

换回惯性系（inertial frame）一看，那道面不过是平直时空里的一条光线。钟穿过它，什么也没有发生。

两道坎有多像？从${r=r_{\mathrm s}}$铺尺子，铺到外面不远的$r$，:term[固有距离]{id="physics.general-relativity.proper-distance"}（proper distance）是

$$
\rho=\int_{r_{\mathrm s}}^r\frac{\dd r'}{\sqrt{1-\frac{r_{\mathrm s}}{r'}}}\approx2\sqrt{r_{\mathrm s}(r-r_{\mathrm s})} .
$$

反过来，${1-\frac{r_{\mathrm s}}r\approx\frac{r-r_{\mathrm s}}{r_{\mathrm s}}\approx\frac{\rho^2}{4r_{\mathrm s}^2}}$。只写$t$和沿半径的方向，

$$
\dd s^2\approx\Bigl(\frac\rho{2r_{\mathrm s}}\Bigr)^2c^2\,\dd t^2-\dd\rho^2 .
$$

火箭那里，从那道面量起的距离记作$y$，线元是${\bigl(\frac{\alpha y}{c^2}\bigr)^2c^2\,\dd t^2-\dd y^2}$。两个式子一模一样，只要把$\frac{c^2}\alpha$换成$2r_{\mathrm s}$。

丢掉的，和留下的相比只有$\frac{r-r_{\mathrm s}}{r_{\mathrm s}}$那么大。所以很贴近${r=r_{\mathrm s}}$的地方，停在那里的人就像坐在火箭上，坎在他身后。

毛病多半出在坐标上。可这只是近似，算不得证明。

### 坐标坏了，还是时空坏了

先把两种毛病分开，各起一个名字。

::anchor{id="def-coordinate-singularity"}
设在一套坐标里朝某处走近时，:term[度规]{id="physics.general-relativity.spacetime-metric"}（metric）有分量趋于无穷，或者矩阵$g_{\mu\nu}$的行列式趋于零。如果换一套坐标，就能把时空接过那里去，在那里度规的分量都光滑，行列式也不为零，就说那里是原来那套坐标的:term[坐标奇点]{id="physics.general-relativity.coordinate-singularity"}（coordinate singularity）。

读法：地图在那里撕破了，地面没有破。

地球仪的北极就是例子。经度在那里没有意义，用经纬度写的度规，行列式在那里是零。可是北极的冰面和别处一样平整，换一张以北极为中心的地图，毛病就没有了。

为什么要求「换一套坐标就能接过去」：分量趋于无穷，也可能是时空真的有毛病。单看原来那套坐标，分不出来。

时空真有毛病，要用不随坐标变的数来说。

::anchor{id="def-curvature-singularity"}
由度规和黎曼曲率张量（Riemann curvature tensor）缩并（contraction）出来的、不随坐标变的数，如果沿着某条类时（timelike）或零测地线（null geodesic）趋于无穷，而走到那里只用有限的固有时（proper time），光则只用有限的仿射参数（affine parameter），就说时空在那里有:term[曲率奇点]{id="physics.general-relativity.curvature-singularity"}（curvature singularity）。

读法：不管换什么坐标，那个数都是无穷大。自由下落的人，或者一束光，会在有限的时间里走到时空的尽头。那个尽头自己不算在时空里。

为什么要「有限」：永远走不到的地方，说不上谁会在那里出事。

边界情况：这样的数都有限，不能反过来说那里没有毛病。圆锥面除了尖，处处可以摊平，曲率全是零，尖上却怎样也接不光滑。

现在给:term[史瓦西度规]{id="physics.general-relativity.schwarzschild-metric"}算一个这样的数。真空里$R_{\mu\nu}$和标量曲率都是零，看不出什么，要用整个黎曼张量。

::anchor{id="thm-kretschmann"}
**定理（史瓦西时空的克雷奇曼量）**　在史瓦西度规${r>r_{\mathrm s}}$的真空里，${R_{\mu\nu\rho\sigma}R^{\mu\nu\rho\sigma}=\frac{12r_{\mathrm s}^2}{r^6}}$。这个数叫作克雷奇曼量（Kretschmann scalar），不随坐标变。

:::proof
**证明思路**：取一个静止的人，给他四支互相正交、长度是$1$的箭：一支沿时间，一支竖直，两支水平。

[潮汐力与测地偏离](lesson:physics.general-relativity.geodesic-deviation)第 6 题（1）的式子不要求弱场。记${f=1-\frac{r_{\mathrm s}}r}$，它给出

$$
R^r{}_{0r0}=\frac{ff''}2=-f\,\frac{r_{\mathrm s}}{r^3},\qquad R^\theta{}_{0\theta0}=\frac{ff'}{2r}=f\,\frac{r_{\mathrm s}}{2r^3} .
$$

换成他的箭，要除以${g_{00}=f}$。所以含时间的三张平面，曲率分量的大小依次是$\frac{r_{\mathrm s}}{r^3}$、$\frac{r_{\mathrm s}}{2r^3}$、$\frac{r_{\mathrm s}}{2r^3}$。

不含时间的三张，由${R_{\mu\nu}=0}$就能定出，大小是同样的三个数。把时间倒过来，或者把左右对调，度规都不变，所以两对下标属于不同平面的分量全是零。

每张平面在和里出现四次，平方以后都带正号：

$$
4\Bigl[2\Bigl(\frac{r_{\mathrm s}}{r^3}\Bigr)^2+4\Bigl(\frac{r_{\mathrm s}}{2r^3}\Bigr)^2\Bigr]=\frac{12r_{\mathrm s}^2}{r^6} .
$$
:::

读法：${r\to r_{\mathrm s}}$时，它趋于有限的$\frac{12}{r_{\mathrm s}^4}$。要是能走到${r\to0}$，它才冲向无穷大。

这又是一条线索，还不是证明。要定案，得真的找出一套过得去的坐标。

### 跳的人的表

先看清原来的坐标是怎样误导人的。让一个人从极远处静止落下，沿半径，一路自由下落。[沿路不变的两个量](lesson:physics.general-relativity.schwarzschild-solution#thm-schwarzschild-conserved)是

$$
\ell=0,\qquad \mathcal E=\Bigl(1-\frac{r_{\mathrm s}}r\Bigr)\dv t\tau=1 .
$$

$\tau$是他的表的读数。四维速度（four-velocity）[和自己的内积是$c^2$](lesson:physics.general-relativity.geodesic-equation#thm-timelike-geodesic)，把$\dv t\tau$用$\mathcal E$代掉，得到

$$
\Bigl(\dv r\tau\Bigr)^2=c^2\Bigl(\mathcal E^2-1+\frac{r_{\mathrm s}}r\Bigr) .
$$

这个式子对沿半径的自由下落都成立。现在${\mathcal E=1}$，人往里走，所以${\dv r\tau=-c\sqrt{\frac{r_{\mathrm s}}r}}$。积分一次，从$r_1$落到$r$，

$$
\tau=\frac2{3c\sqrt{r_{\mathrm s}}}\bigl(r_1^{3/2}-r^{3/2}\bigr) .
$$

${r=r_{\mathrm s}}$代进去，是一个有限的数。样子和牛顿力学的一样，只是$r$是:term[面积半径]{id="physics.general-relativity.areal-radius"}，$\tau$是他自己的表。

再看:term[坐标时]{id="physics.general-relativity.coordinate-time"}（coordinate time）$t$，也就是极远处静止的钟的读数。两式相除，在${r=r_{\mathrm s}}$附近，

$$
c\,\dv tr=-\frac{\sqrt{r/r_{\mathrm s}}}{1-\frac{r_{\mathrm s}}r}\approx-\frac{r_{\mathrm s}}{r-r_{\mathrm s}},\qquad
ct\approx-r_{\mathrm s}\ln\Bigl(\frac r{r_{\mathrm s}}-1\Bigr)+\text{常数} .
$$

${r\to r_{\mathrm s}}$时，${t\to\infty}$。

他的表只走了有限的一段，标签$t$却用完了。火箭那里也是这样：钟穿过那道面时读数有限，照火箭的坐标却要无穷久。

### 换一套过得去的坐标

$t$不好用，就换一个会跟着进去的标签。进得去的，最简单是沿半径向内的光。它的世界线（world line）上${\dd s^2=0}$，所以${c\,\dd t=-\frac{\dd r}{1-r_{\mathrm s}/r}}$，积分得

$$
ct+r+r_{\mathrm s}\ln\Bigl\lvert\frac r{r_{\mathrm s}}-1\Bigr\rvert=\text{常数} .
$$

每一束光有自己的一个常数。就拿它当这束光的编号。

::anchor{id="def-eddington-finkelstein"}
在:term[史瓦西度规]{id="physics.general-relativity.schwarzschild-metric"}${r>r_{\mathrm s}}$的真空里，令${v=ct+r+r_{\mathrm s}\ln\bigl\lvert\frac r{r_{\mathrm s}}-1\bigr\rvert}$，它的单位是长度，沿半径向内的光$v$不变。$(v,r,\theta,\varphi)$叫作向内的:term[爱丁顿-芬克尔斯坦坐标]{id="physics.general-relativity.eddington-finkelstein-coordinates"}（Eddington–Finkelstein coordinates），线元是${\dd s^2=\Bigl(1-\frac{r_{\mathrm s}}r\Bigr)\dd v^2-2\,\dd v\,\dd r-r^2(\dd\theta^2+\sin^2\theta\,\dd\varphi^2)}$。

验算只要一步。${c\,\dd t=\dd v-\frac{\dd r}{1-r_{\mathrm s}/r}}$，代进原来的线元，两个$\frac{\dd r^2}{1-r_{\mathrm s}/r}$恰好抵消。

读法：$v$是向内的光的编号，不是哪只钟的读数。在外面$r$固定的地方，${\dd v=c\,\dd t}$。静止在那里的人隔$\Delta t$发进去两束光，编号就差$c\,\Delta t$。

为什么换它：在${r=r_{\mathrm s}}$处，$\dd v^2$的系数虽然是零，交叉项$-2\,\dd v\,\dd r$还在。$v$、$r$那一块的行列式是

$$
g_{vv}\,g_{rr}-g_{vr}^2=\Bigl(1-\frac{r_{\mathrm s}}r\Bigr)\cdot0-(-1)^2=-1 .
$$

它处处是$-1$，这套坐标在那里没有任何毛病。

::anchor{id="thm-horizon-extension"}
**定理（接过去）**　设$r$取一切正数，$v$取一切实数，线元是${\dd s^2=\Bigl(1-\frac{r_{\mathrm s}}r\Bigr)\dd v^2-2\,\dd v\,\dd r-r^2(\dd\theta^2+\sin^2\theta\,\dd\varphi^2)}$，${r_{\mathrm s}>0}$。它是号差（signature）为$(+,-,-,-)$的:term[时空度规]{id="physics.general-relativity.spacetime-metric"}，处处满足:term[真空场方程]{id="physics.general-relativity.vacuum-field-equations"}（vacuum field equations）。${r>r_{\mathrm s}}$的一块就是原来的史瓦西时空，所以${r=r_{\mathrm s}}$只是$(t,r)$那套坐标的:term[坐标奇点]{id="physics.general-relativity.coordinate-singularity"}。

:::proof
**证明**：$v$、$r$那一块的行列式是负的，所以它给一个正项、一个负项。角的部分给两个负项。

再看:term[场方程]{id="physics.general-relativity.einstein-field-equations"}（field equations）。度规的分量和逆矩阵的元素里，$r$只以$r$的整数次幂出现，正的负的都有。照公式去算$R_{\mu\nu}$，只用到加、减、乘和求导，所以$R_{\mu\nu}$里$r$也只以整数次幂出现，项数有限。

在${r>r_{\mathrm s}}$处它是零，因为那里就是史瓦西度规换了一套坐标。乘上$r$的一个高次幂，就成了$r$的多项式。多项式在一个区间上是零，就处处是零，所以在${0<r\le r_{\mathrm s}}$处也有${R_{\mu\nu}=0}$。
:::

照同样的理由，$\frac{12r_{\mathrm s}^2}{r^6}$这个式子对一切${r>0}$都对。

多出来的${r\le r_{\mathrm s}}$一块，是真有的，还是纸上接出来的？场方程在两边都成立，度规光滑地接过去。跳的人只用有限的时间就到了那里，当地没有什么拦着他。我们假设定律在那里照样管用，这一块就是他接下去要走的时空。

条件是${r=r_{\mathrm s}}$附近真的是真空。太阳的$r_{\mathrm s}$深深埋在太阳里面，那里有物质，这一段话就用不上。要天体自己先缩到$r_{\mathrm s}$以内才行。

原来的坐标在里面也能用。在${r<r_{\mathrm s}}$处照同一个式子由$v$倒推出$t$，线元的样子一字不改。只是$\dd t^2$的系数成了负的，$\dd r^2$的系数成了正的。

这是另外一片。两片的$t$到${r=r_{\mathrm s}}$处都跑到无穷，接不上。所以${r>r_{\mathrm s}}$的那一片只盖得住外面。

[伯克霍夫定理](lesson:physics.general-relativity.schwarzschild-solution#thm-birkhoff)（Birkhoff's theorem）要求$r$当得了空间坐标，管不到里面。球对称的真空，在${r<r_{\mathrm s}}$处附近也只能是这个样子，或者是它把时间倒过来的样子。这是定理，这里不证。倒过来的那一种，见第 5 题。

下面说「向内坐标盖住的史瓦西时空」，就是指这个更大的时空：$r$取一切正数，$v$取一切实数，处处真空。有了$v$，落到底的一段也能算了。

::anchor{id="thm-infall-time"}
**定理（一路落到底）**　在向内坐标$(v,r,\theta,\varphi)$盖住的史瓦西时空里，设物体从极远处静止、沿半径自由下落，$\tau$是它的固有时。则在每个${r>0}$处，${\dv r\tau=-c\sqrt{\frac{r_{\mathrm s}}r}}$，${\dv v\tau=\frac c{1+\sqrt{r_{\mathrm s}/r}}}$。从${r=r_{\mathrm s}}$到${r\to0}$，$\tau$走过$\frac{2r_{\mathrm s}}{3c}$。

:::proof
**证明**：线元里没有$v$，所以[$g_{v\nu}\dv{x^\nu}\tau$沿路不变](lesson:math.differential-geometry.lie-derivative#thm-killing-conserved)。它是${\bigl(1-\frac{r_{\mathrm s}}r\bigr)\dv v\tau-\dv r\tau}$，在外面等于${c\,\mathcal E=c}$，所以一路都等于$c$。

四维速度和自己的内积是$c^2$，

$$
\Bigl(1-\frac{r_{\mathrm s}}r\Bigr)\Bigl(\dv v\tau\Bigr)^2-2\,\dv v\tau\,\dv r\tau=c^2 .
$$

两式联立，解出两个导数。往里落的一组就是定理里的，代回去两式都成立。在${r=r_{\mathrm s}}$处两个导数都是有限的，世界线光滑地穿过去。

固有时由${\dd\tau=-\frac1c\sqrt{\frac r{r_{\mathrm s}}}\,\dd r}$积分，从$r_{\mathrm s}$积到$0$。
:::

读法：越过${r=r_{\mathrm s}}$的那一刻，表照常走，没有停，也没有跳。再过不久，$r$就到了零。那里克雷奇曼量是无穷大，时间又有限，所以是真的:term[曲率奇点]{id="physics.general-relativity.curvature-singularity"}。

边界情况：要沿半径，要从极远处静止出发，发动机要关着。换一种落法，时间就不同。

### 只进不出

这个时空里，光朝哪边走？沿半径的光有两支。令${\dd s^2=0}$，提出$\dd v$：

$$
\dd v=0\qquad\text{或}\qquad\dv rv=\frac12\Bigl(1-\frac{r_{\mathrm s}}r\Bigr) .
$$

前一支朝里照，后一支朝外照。

| 从哪里发出 | 朝里照的光 | 朝外照的光 |
| --- | --- | --- |
| ${r>r_{\mathrm s}}$ | $r$变小 | $r$变大 |
| ${r=r_{\mathrm s}}$ | $r$变小 | $r$不变 |
| ${r<r_{\mathrm s}}$ | $r$变小 | $r$也变小 |

狭义相对论里，[光锥](lesson:physics.special-relativity.spacetime-diagrams#def-light-cone)（light cone）处处一样正。这里越往里，光锥越朝里倒。到了${r=r_{\mathrm s}}$，外侧的一边正好竖直。再往里，整个将来都朝着$r$变小的一边。

::anchor{id="thm-horizon-one-way"}
**定理（只进不出）**　在向内坐标$(v,r,\theta,\varphi)$盖住的史瓦西时空里，将来的方向这样定：外面静止的钟，$v$随时间增加。取一条朝将来走、处处不超过光速的世界线，自由下落或者开着发动机都可以。(1) 它一旦到了${r\le r_{\mathrm s}}$的地方，以后$r$就不再超过$r_{\mathrm s}$。(2) 它在${r<r_{\mathrm s}}$的地方时，$r$一直严格减小。

:::proof
**证明**：参数朝将来增加，点表示对它求导。不超过光速，就是

$$
\Bigl(1-\frac{r_{\mathrm s}}r\Bigr)\dot v^2-2\dot v\,\dot r\ge r^2(\dot\theta^2+\sin^2\theta\,\dot\varphi^2)\ge0 .
$$

先看$\dot v$的符号。${\dot v=0}$时，角也不能变，这就是沿半径向内的光，$r$变小。其余的情形${\dot v\ne0}$。外面静止的钟${\dot v>0}$，将来的方向从一处到另一处又是连续变的，所以处处${\dot v>0}$。

于是两边除以$2\dot v^2$，

$$
\dv rv\le\frac12\Bigl(1-\frac{r_{\mathrm s}}r\Bigr) .
$$

${r<r_{\mathrm s}}$时右边是负的，这就是 (2)。

再证 (1)。假如它后来到了${r>r_{\mathrm s}}$的地方，从最后一次${r=r_{\mathrm s}}$起，看${q=(r-r_{\mathrm s})\,e^{-v/(2r_{\mathrm s})}}$。这时右边不超过$\frac{r-r_{\mathrm s}}{2r_{\mathrm s}}$，所以${\dv qv\le0}$。

${\dot v=0}$时$r$变小，$q$也变小。$q$从零开始，不会增大，就变不成正的，矛盾。
:::

读法：里面的将来全朝着更小的$r$。要出来，就得走得比光快。往外发的信号也一样，定理管的是一切不超过光速的东西。

### 视界和黑洞

::anchor{id="def-event-horizon"}
设一块时空在离天体很远的地方接近平直。从有些事件（event）朝将来发出的光，有一部分能传到任意远。从另一些事件发出的，不论朝哪边，没有一束能传到任意远。这两类事件的分界，叫作:term[事件视界]{id="physics.general-relativity.event-horizon"}（event horizon），简称视界。

::anchor{id="def-black-hole"}
在离天体很远处接近平直的时空里，从中发出的光没有一束能传到任意远的那些事件，合起来叫作:term[黑洞]{id="physics.general-relativity.black-hole"}（black hole）。它的边界就是事件视界。

上面的时空里，${r>r_{\mathrm s}}$处朝外照的光一直往外走，$r$没有上限。${r\le r_{\mathrm s}}$处发出的，照「只进不出」那条定理，永远出不去。所以黑洞是${r\le r_{\mathrm s}}$的一块，视界在${r=r_{\mathrm s}}$。

读法：黑洞是时空里的一块，视界是它的边。

为什么用光来分：光走得最快。光都出不来，别的东西和信号就更出不来。

边界情况有三样。

- 视界上没有墙，也没有记号。黑洞越重，那里的曲率越小。人穿过它的时候，当地没有什么告诉他这就是视界。
- 火箭后面的那道面不是事件视界。从面后发出的光追不上火箭，照样能在平直时空里走到任意远。那道面跟着火箭走，火箭一关发动机就没有了。黑洞的视界不看是谁在看。
- 视界在哪里，由全部的将来决定，单凭当地的实验断定不了。

最后一条要一个例子。设想一层薄薄的球壳，全由朝中心飞的光组成，合起来有质量$M$。[壳里面是平直的](lesson:physics.general-relativity.schwarzschild-solution)，见那一节第 6 题。壳心坐着一个人。

壳以光速缩到自己的$r_{\mathrm s}$，时刻记作$T$。他在$T$以前$\frac{r_{\mathrm s}}c$之内朝外发的光，都要到壳已经小于$r_{\mathrm s}$时才碰上它。壳外面是${r<r_{\mathrm s}}$的真空，光只能往里走。

所以在这最后的$\frac{r_{\mathrm s}}c$里，他已经在黑洞里了。四周却完全平直，壳也还没有到，他做什么实验都不会知道。壳有 M87 中心的黑洞那么重时，这段时间长达$17.8$小时。

### 里面，$r$是时间

再看${r<r_{\mathrm s}}$处用$t$写的线元，记${\lvert f\rvert=\frac{r_{\mathrm s}}r-1}$，

$$
\dd s^2=\frac{\dd r^2}{\lvert f\rvert}-\lvert f\rvert\,c^2\,\dd t^2-r^2(\dd\theta^2+\sin^2\theta\,\dd\varphi^2) .
$$

唯一的正项是$\dd r^2$，而:term[度规]{id="physics.general-relativity.spacetime-metric"}里正的一项是时间。所以在里面，$r$起的是时间的作用，$t$倒像空间坐标。

[度规与弯曲时空](lesson:physics.general-relativity.spacetime-metric)说过，会遇到${g_{00}<0}$、分量又不含$t$的区域。这里就是：没有一只钟能停在$r$不变的地方。

:term[静态时空]{id="physics.general-relativity.static-spacetime"}（static spacetime）里，空间坐标不变的钟，周围该一直是老样子。这里的钟却都朝更小的$r$走，身边的克雷奇曼量$\frac{12r_{\mathrm s}^2}{r^6}$一直在变大。这个数不随坐标变，所以里面哪一块都不是静态的。

::anchor{id="thm-inside"}
**定理（里面最多有多久）**　在向内坐标$(v,r,\theta,\varphi)$盖住的史瓦西时空里，物体越过${r=r_{\mathrm s}}$以后，不论怎样开动发动机，到${r\to0}$为止，它的固有时都小于$\frac{\pi r_{\mathrm s}}{2c}$。这个上限不能再改小。

:::proof
**证明思路**：$\dd s^2$里别的项都是负的，丢掉它们，得${c^2\,\dd\tau^2\le\frac{\dd r^2}{\lvert f\rvert}}$。$r$又一直在减小，所以${c\tau\le\int_0^{r_{\mathrm s}}\frac{\dd r}{\sqrt{r_{\mathrm s}/r-1}}}$。积分怎样算，为什么严格小于，又为什么不能改小，见第 6 题。
:::

读法：越过:term[视界]{id="physics.general-relativity.event-horizon"}以后，剩下的时间有一个死限，发动机再好也突破不了。

前方的一个地方，绕一绕还躲得开。${r=0}$却是将来的一个时刻，像下星期一一样，总要到来。

到了那里，曲率超出一切限度，广义相对论自己也不再可信。真正发生什么，现在没有人知道。

### 会不会被扯散

很贴近:term[视界]{id="physics.general-relativity.event-horizon"}的地方像那枚火箭，却不全像。火箭那里时空平直。这里的黎曼张量不是零，所以这块时空里[有真正的引力](lesson:physics.general-relativity.geodesic-deviation#thm-curvature-criterion)，怎样换坐标都消不掉。这一点差别显在:term[潮汐力]{id="physics.general-relativity.tidal-force"}（tidal force）上。

[潮汐就是曲率](lesson:physics.general-relativity.geodesic-deviation#thm-tidal-riemann)那条定理里，和牛顿的潮汐对上的一半只管场弱的地方，这里用不上。准确的数可以直接拿相邻的下落路线来算。

::anchor{id="thm-horizon-tide"}
**定理（沿半径落下的舱里的潮汐）**　在向内坐标$(v,r,\theta,\varphi)$盖住的史瓦西时空里，小舱沿半径自由下落，不转动，点表示对它的固有时求导。舱里两个只受外来引力的小球，隔开的$\xi$远小于$r$，相对速度远小于$c$，则在每个${r>0}$处，沿半径隔开时${\ddot\xi\approx\frac{c^2r_{\mathrm s}}{r^3}\,\xi}$，沿水平隔开时${\ddot\xi\approx-\frac{c^2r_{\mathrm s}}{2r^3}\,\xi}$。

:::proof
**证明**：${\bigl(\dv r\tau\bigr)^2=c^2\bigl(\mathcal E^2-1+\frac{r_{\mathrm s}}r\bigr)}$对沿半径的自由下落都成立，里面也一样，推法和「一路落到底」相同。对$\tau$求导，约去$2\dot r$，

$$
\ddot r=-\frac{c^2r_{\mathrm s}}{2r^2} .
$$

水平隔开的两球，$r$一样，方向差一个不变的小角，$\xi$就正比于$r$。所以${\ddot\xi=\frac{\ddot r}r\,\xi}$。

一上一下的两球，起初把表照舱里的「同时」对好。两表读数相同时，$r$相差$\eta$。两条式子相减，只留$\eta$的一次项，${\ddot\eta=\frac{c^2r_{\mathrm s}}{r^3}\,\eta}$。

$\eta$还不是舱里用尺量的$\xi$。隔开的方向起初和舱的四维速度正交，两球又都自由下落，以后就[一直正交](lesson:physics.general-relativity.geodesic-deviation#thm-tidal-riemann)。取这个方向上长度是$1$的箭。由正交和长度解出，它的$v$分量是$\frac1c\dv v\tau$，另一个分量恰好是$\mathcal E$。

所以${\eta=\mathcal E\,\xi}$。$\mathcal E$是常数，$\xi$就满足同一条方程。${\mathcal E=0}$时取极限，式子不变。
:::

读法：上下拉开，左右压拢。写成$\frac{2GM}{r^3}$和$\frac{GM}{r^3}$，就和牛顿的一模一样。可是这里不要求场弱，$r$是:term[面积半径]{id="physics.general-relativity.areal-radius"}，时间是舱里的钟。

式子里没有$\mathcal E$，沿半径落得快慢都一样。横着飞过的舱不在这条定理里。

在视界上，每隔开$1$米，拉开的加速度是$\frac{c^2}{r_{\mathrm s}^2}$乘$1$米。它反比于质量的平方，:term[黑洞]{id="physics.general-relativity.black-hole"}越重越温和。

### 从外面看

现在换到远处朋友的眼睛。跳的人带着一盏灯，一直沿半径朝外照。

::anchor{id="thm-fading"}
**定理（越来越红，越来越暗）**　设光源从极远处静止、沿半径自由下落，进入不带电、不转动的:term[黑洞]{id="physics.general-relativity.black-hole"}，一路都是真空，按自己的钟以频率$f_0$沿半径朝外发光。它在${r>r_{\mathrm s}}$处发出的光，由正上方极远处静止的接收器收到，频率是${f=\bigl(1-\sqrt{\frac{r_{\mathrm s}}r}\bigr)f_0}$。${r\to r_{\mathrm s}}$时，收到的时刻$t$趋于无穷，并且${\frac f{f_0}\approx Ke^{-ct/(2r_{\mathrm s})}}$，$K$是正的常数。它在${r\le r_{\mathrm s}}$处发出的光，永远收不到。

:::proof
**证明**：在外面，朝外照的光满足${c\,\dd t=\frac{\dd r}{1-r_{\mathrm s}/r}}$，所以${w=ct-r-r_{\mathrm s}\ln\bigl(\frac r{r_{\mathrm s}}-1\bigr)}$沿它不变。接收器静止，所以先后两个波峰的$w$相差$\delta w$，收到的时刻就相差$\frac{\delta w}c$。

沿光源的世界线，由${\dv t\tau=\frac1{1-r_{\mathrm s}/r}}$和${\dv r\tau=-c\sqrt{\frac{r_{\mathrm s}}r}}$，

$$
\dv w\tau=\frac{c\bigl(1+\sqrt{r_{\mathrm s}/r}\bigr)}{1-\frac{r_{\mathrm s}}r}=\frac c{1-\sqrt{r_{\mathrm s}/r}} .
$$

频率之比是发出的间隔除以收到的间隔，就是要证的式子。

贴近${r=r_{\mathrm s}}$时用$v$来写，${w=v-2r-2r_{\mathrm s}\ln\bigl(\frac r{r_{\mathrm s}}-1\bigr)}$。沿光源的世界线，前两项都趋于有限的数。所以$\frac r{r_{\mathrm s}}-1$正比于$e^{-w/(2r_{\mathrm s})}$。这时${1-\sqrt{\frac{r_{\mathrm s}}r}\approx\frac12\bigl(\frac r{r_{\mathrm s}}-1\bigr)}$，$ct$和$w$又只差一个常数，第二句就得到了。

最后一句是「只进不出」。
:::

用前面的结果核一遍。光源经过$r$时，身边静止的人量到它以$c\sqrt{\frac{r_{\mathrm s}}r}$往里落，见[史瓦西解](lesson:physics.general-relativity.schwarzschild-solution)第 4 题。[多普勒效应](lesson:physics.special-relativity.relativistic-doppler#def-doppler-types)（Doppler effect）先给一个因子，从他那里到极远处，[静态时空里的频移](lesson:physics.general-relativity.newtonian-limit#thm-static-redshift)再给一个：

$$
\sqrt{\frac{1-\sqrt{r_{\mathrm s}/r}}{1+\sqrt{r_{\mathrm s}/r}}}\cdot\sqrt{1-\frac{r_{\mathrm s}}r}=1-\sqrt{\frac{r_{\mathrm s}}r} .
$$

两条路一致。后一种算法只在外面能用，:term[视界]{id="physics.general-relativity.event-horizon"}上和里面没有静止的人，光也传不出来。

读法：光源贴近视界以后，远处每过$\frac{2r_{\mathrm s}}c$，收到的频率就降到原来的$\frac1e$。每秒收到的光子（photon）也按同一个倍数减少。两样相乘，要是这束光能全部收下，每秒收到的能量按$e^{-ct/r_{\mathrm s}}$减小，每过$\frac{r_{\mathrm s}}c$就降到$\frac1e$。

真的灯朝四面照，光还会散开，直着出来的暗得更快。斜着发出、绕黑洞转上几圈才出来的，暗得慢一些，每过约$2.6\,\frac{r_{\mathrm s}}c$降到$\frac1e$，这里不证。不管哪一种，时间都和$\frac{r_{\mathrm s}}c$同一量级。

十个太阳重的黑洞，$\frac{r_{\mathrm s}}c$只有$0.1$毫秒。几毫秒以后，什么都看不见了。所以他停在视界外面的样子，没有办法一直看下去。

现在可以回答开头。

- 跳的人用自己的表说话。表只走有限的一段，他就越过了视界。这是时空里实实在在的一个事件。
- 朋友用自己的钟$t$说话，凭收到的光说话。那个事件没有$t$可标，它发的光也永远到不了他那里。

所以他掉进去了。朋友说他永远停在外面，意思是永远看不到他越过，不是没有发生。火箭上的人看扔下去的钟，也会说它永远没有越过身后那道面。钟在惯性系里早就过去了。

分别也有一处。火箭关掉发动机，过一阵就能看到钟后来的样子。黑洞外的朋友，只要留在外面，不论怎样飞都看不到。

### 真有这样的东西吗

到这里都是从:term[度规]{id="physics.general-relativity.spacetime-metric"}推出来的。天上有没有东西，真的缩到了$r_{\mathrm s}$以内？

先看有没有东西挡得住。冷的星靠电子撑着时，质量有[上限](lesson:physics.thermal-physics.white-dwarfs#thm-chandrasekhar)，约是太阳的$1.4$倍。:term[中子星]{id="physics.astrophysics.neutron-star"}（neutron star）也有，[约是两倍多一点](lesson:physics.astrophysics.neutron-stars#thm-neutron-star-limit)，这里不推。再重，就没有已知的东西撑得住。

1935 年，爱丁顿（Arthur Eddington）当笑话说过，这样的星会一直缩到连光也出不来。1939 年，奥本海默（J. Robert Oppenheimer）和学生斯奈德（Hartland Snyder）把这件事算了出来。

他们取一个密度均匀、没有压强、不转动的尘埃（dust）球。它的外面始终是:term[史瓦西度规]{id="physics.general-relativity.schwarzschild-metric"}，表面上的尘埃沿半径自由下落。照表面上的钟，塌过$r_{\mathrm s}$、塌到底，用的时间都有限。远处看到的，是一颗越来越慢、越来越红的星。

真的星有压强，会转动，也不正好是球形。1965 年彭罗斯（Roger Penrose）证明，不要求球对称也行。塌到一定程度，再加上几条很一般的条件，时空里就总有走着走着就断掉的光线。这是定理，这里不证。

再看天上。天鹅座 X-1（Cygnus X-1）是 1964 年用火箭发现的 X 射线（X-ray）源。1971 年前后，天文学家认出它在一颗蓝色的大星旁边，两个一起转，$5.6$天一圈。由轨道算出，看不见的那一个有$14$到$21$个太阳重（[怎样算的](lesson:physics.astrophysics.accretion-disks#thm-mass-function)）。

它的 X 射线在几毫秒里就有起落，所以发光的地方不会比光走几毫秒的路大多少，也就是上千千米。发光的是落向它的热气体，它自己只会更小。普通的星没有这么小，中子星又没有这么重。

星系的中心也有，质量是太阳的几百万倍到几十亿倍。别的星、别的气体绕着它们转，质量就是这样称出来的。

观测到的，是这么小的地方有这么重，自己又不发光。没有哪个观测直接看见了:term[视界]{id="physics.general-relativity.event-horizon"}。照它的定义，那里的光到不了我们这里。

还有几件事。

- 真的:term[黑洞]{id="physics.general-relativity.black-hole"}多半在转，外面不是史瓦西度规，见[旋转黑洞](lesson:physics.general-relativity.kerr-black-holes)。带电的也不是，不过天体几乎不带电。
- 1960 年，克鲁斯卡（Martin Kruskal）给出一套坐标，把这个真空解整个盖住。里面还多出一块只出不进的，叫作白洞（white hole）。星塌成的黑洞有没有这一块，见第 5 题。
- 霍金（Stephen Hawking）1974 年算出，量子效应使黑洞有温度，会在视界外面放出辐射。一个太阳重的不到一千万分之一开，见[玻尔兹曼熵与统计温度](lesson:physics.thermal-physics.statistical-entropy)第 4 题。它比宇宙里到处都有的微波辐射还冷得多。已知的黑洞都比太阳重，自己的辐射极弱，还没有测到。

## 几何图像

![左右两幅图，横轴都是 r，刻度有 0、一个史瓦西半径、两个史瓦西半径。左图标着「用 v 画，接得过去」，纵轴是 v 减 r，左边缘的粗竖线是 r 等于 0。一条粗的曲线标着「落下的人」，从右下方出发往左上方走，光滑地穿过一个史瓦西半径处，在有限的高度到达左边缘。曲线上有五个圆点，从每个圆点出发有一条强调色的细线，标着「他向外发的闪光」。右边两个圆点在外面，线往右上方走，离得越近的越陡。第三个圆点正在一个史瓦西半径处，线竖直往上。左边两个圆点在里面，线往左上方走。四个浅灰的小三角形是光锥，越往左越朝左倒。一个史瓦西半径处有一条竖直虚线，左边标着「里面」，右边标着「外面」。右图标着「用 t 画，接不过去」，纵轴是 ct。同一条曲线从右下方出发往左上方走，越来越陡，贴着一个史瓦西半径处的竖直虚线一直往上，始终没有碰到。曲线上有两个圆点。](falling.svg)

同一个人的同一次下落，画了两遍。左图朝里照的光都是$45^\circ$的斜线。灰色的小三角是:term[黑洞]{id="physics.general-relativity.black-hole"}内外各处的光锥，靠里的一边都一样斜，靠外的一边越来越往里倒。

左图里，恰在:term[视界]{id="physics.general-relativity.event-horizon"}上朝外发的一束，就停在原来的$r$。右图的两个圆点，是左图外面那两次闪光发出的地方。右图画到多高，他都还在外面。两图的比例不同，纸面上的长短也不是尺量的长短。

## 例题

### 例 1　三个黑洞，跳哪一个

三个不转动的:term[黑洞]{id="physics.general-relativity.black-hole"}：十个太阳重的一个，银河系中心的，M87 中心的。取${\frac{GM_\odot}{c^2}=1.477}$千米，${c=2.998\times10^8\,\mathrm{m/s}}$，$M_\odot$是太阳的质量。一个人从极远处静止、沿半径自由落下。

(1) 从:term[视界]{id="physics.general-relativity.event-horizon"}到${r\to0}$，他的表走多久？

(2) 在视界上，上下相隔$1$米的两处，拉开的加速度多大？

(3) 他身高$2$米，脚朝下。头脚的相对加速度到$98\,\mathrm{m/s^2}$，也就是地面重力的十倍时，表上还剩多久？这时他在视界外面还是里面？

**为什么想到这么做**：时间正比于$r_{\mathrm s}$，潮汐反比于$r_{\mathrm s}^2$，两样都只看质量。第三问把头和脚当作没有拉住的两个小球。这时知道的是$\frac{c^2r_{\mathrm s}}{r^3}$，剩下的时间恰好也只由它定。

**推导**：(1)(2) 代${\tau=\frac{2r_{\mathrm s}}{3c}}$和$\frac{c^2}{r_{\mathrm s}^2}$：

| 质量（$M_\odot$） | $r_{\mathrm s}$（千米） | 视界到${r\to0}$ | 每米的潮汐（$\mathrm{m/s^2}$） |
| --- | --- | --- | --- |
| $10$ | $29.5$ | $66$微秒 | $1.0\times10^8$ |
| $4.3\times10^6$ | $1.27\times10^7$ | $28$秒 | $5.6\times10^{-4}$ |
| $6.5\times10^9$ | $1.92\times10^{10}$ | $11.9$小时 | $2.4\times10^{-10}$ |

(3) 每米的潮汐是${\frac{c^2r_{\mathrm s}}{r^3}=\frac{98}2\,\mathrm{s^{-2}}=49\,\mathrm{s^{-2}}}$。从$r$落到底要

$$
\frac2{3c}\sqrt{\frac{r^3}{r_{\mathrm s}}}=\frac23\cdot\frac1{\sqrt{49\,\mathrm{s^{-2}}}}\approx0.095\,\mathrm s .
$$

质量没有出现，三个黑洞都一样。

十个太阳的那个，从视界落到底只要$66$微秒，比$0.095$秒短得多。所以这时他还在视界外面，${r\approx3.8\times10^3}$千米，视界在$30$千米处。另外两个，从视界落到底要$28$秒、$11.9$小时，都比$0.095$秒长，这时他早已在里面。

掉进小的，还没有见到视界就散了。掉进大的两个，过视界时身上什么感觉也没有，剩下的时间大半也平静，最后不到十分之一秒才出事。视界不是危险开始的地方，只是回头路没有了的地方。

### 例 2　最后的闪光

设想把一只探测器扔进银河系中心的:term[黑洞]{id="physics.general-relativity.black-hole"}，从极远处静止、沿半径自由落下。它沿半径朝外发光。常数照例 1，${\frac{r_{\mathrm s}}c=42.37}$秒，不计黑洞转动。

(1) 照探测器的钟，越过:term[视界]{id="physics.general-relativity.event-horizon"}前$10$秒、$1$秒、$0.1$秒发出的光，极远处收到时，频率是原来的几分之一？

(2) 从收到「前$1$秒」的那束光算起，再过多久，频率降到原来的百万分之一？

(3) 灯的功率是$100$瓦，每秒约发出$3\times10^{20}$个可见光的光子。就算个个都收得到，最后一个什么时候到？

**为什么想到这么做**：先由固有时求出$r$，再代$1-\sqrt{\frac{r_{\mathrm s}}r}$。后两问都很贴近视界，频率按$e^{-ct/(2r_{\mathrm s})}$降，只要数降了多少个$e$倍。最后一个光子，是在越过视界前约${\frac1{3\times10^{20}}}$秒发出的。

**推导**：(1) 离越过视界还有$\delta$时，

$$
\Bigl(\frac r{r_{\mathrm s}}\Bigr)^{3/2}=1+\frac{3c\,\delta}{2r_{\mathrm s}} .
$$

| $\delta$ | $\frac r{r_{\mathrm s}}$ | 频率是原来的 |
| --- | --- | --- |
| $10$秒 | $1.224$ | $0.0961$，约十分之一 |
| $1$秒 | $1.0235$ | $0.0115$，约八十七分之一 |
| $0.1$秒 | $1.0024$ | $0.00118$，约八百五十分之一 |

(2) 每过${\frac{2r_{\mathrm s}}c\approx84.7}$秒，频率降到$\frac1e$。所以约要

$$
84.7\,\mathrm s\times\ln\frac{0.0115}{10^{-6}}\approx790\,\mathrm s ,
$$

十三分钟左右。这时可见光已经成了波长半米上下的无线电波。

(3) $\delta$很小时，频率之比和$\delta$成正比。所以收到的时刻每推后$84.7$秒，$\delta$就小到$\frac1e$。从$1$秒小到$\frac1{3\times10^{20}}$秒，要

$$
84.7\,\mathrm s\times\ln(3\times10^{20})\approx4.0\times10^3\,\mathrm s ,
$$

一个多小时。

照$t$画的世界线永远贴着视界往上走，看得见的东西却早就没有了。越过视界以前发出的光子总数有限，所以有最后一个。

## 常见误区

- 「:term[黑洞]{id="physics.general-relativity.black-hole"}是一个密度无穷大的球。」它是时空里的一块，边界是光出不来的分界，不是球的表面。星体塌进去以后，从:term[视界]{id="physics.general-relativity.event-horizon"}往里很大一片都是真空。曲率冲向无穷的${r\to0}$，是里面每个人的将来，不是中央摆着的一个球。
- 「掉进去的人在视界上会撞到什么，或者觉得时间停了。」那里没有墙。跑到无穷的是标签$t$，不是随身的钟，它穿过视界照样一秒一秒地走。静止的钟越靠近视界，比远处的慢得越多，可是没有哪只能静止在视界上。
- 「视界里面光速变成零，所以光出不来。」里面的人拿尺和钟在当地量，光速还是$c$，朝里朝外都一样。出不来，是因为那里的将来整个朝着$r$变小的一边，光也不例外。
