---
id: physics.general-relativity.friedmann-equations
title: |
  弗里德曼方程
goal: |
  会由爱因斯坦场方程得到弗里德曼方程，并说明物质、辐射和宇宙学常数怎样影响膨胀。
prerequisites: [physics.general-relativity.flrw-metric, physics.general-relativity.einstein-field-equations]
minutes: 120
summary: |
  均匀的宇宙怎样胀，由密度、压强、空间曲率和宇宙学常数定。
status: reviewed
---

## 这一节要回答的问题

往上抛一块石头，够快就一去不回，不够快就落回来。远处的星系几乎都在离我们而去，整个宇宙也像被抛了出去。它抛得够不够快？

要看里面装了多少东西，还要看装的是什么。每立方米的能量一样多，做成石头、光、真空，结果大不一样。真空的一份，甚至会往外推。

## 讲解

### 先算一个球

星系团离我们有远有近。以我们为心，划出一个半径是$D$的大球。把球里的星系团匀开，当作没有压强的尘埃（dust），密度是$\rho$。球外先当作空的，照牛顿力学来算。

球面上有一个星系。照:term[哈勃定律]{id="physics.general-relativity.hubble-law"}（Hubble's law），它的:term[退行速度]{id="physics.general-relativity.recession-velocity"}（recession velocity）是${v=HD}$，$H$是:term[哈勃参数]{id="physics.general-relativity.hubble-parameter"}（Hubble parameter）。它够不够快，看每千克的能量，也就是动能加[引力势能](lesson:physics.newtonian-mechanics.gravitational-potential#def-gravitational-potential)（gravitational potential energy）。球的质量是${M=\frac43\pi D^3\rho}$，所以

$$
\tfrac12v^2-\frac{GM}D=\tfrac12D^2\Bigl(H^2-\frac{8\pi G}3\,\rho\Bigr).
$$

它不是负的，星系就一去不回。它是负的，星系迟早停下，再落回来。

括号里没有$D$。换一个半径，正负号照旧。所以球里各层的星系，要走一起走，要回一起回。够不够快，只要拿$H$和$\rho$去比。

再看以后。各层一起往外走，谁也不越过谁，$M$就不变。里面各层的引力，由[引力的高斯定律](lesson:physics.general-relativity.newtonian-limit#thm-gravity-flux)，都像聚在球心一样。换成球里面的一个星系，比它更靠外的各层，对它没有净的引力。

所以每千克的能量也不变。写成${D=a(t)\,D_0}$，$a(t)$是:term[尺度因子]{id="physics.general-relativity.cosmic-scale-factor"}（scale factor），$D_0$是今天的半径。上面的式子除以$\frac12D^2$，得到

$$
H^2=\frac{8\pi G}3\,\rho+\frac{\text{常数}}{a^2} .
$$

这已经很像要找的定律。可是还有三件事说不清。

- 右边的常数，除了是能量，还是什么？
- 球里要是装满光，压强怎么算？
- 宇宙没有球心，也没有球外，凭什么划一个球？

要回答，得用:term[场方程]{id="physics.general-relativity.einstein-field-equations"}（field equations）。

### 把度规代进去

先算左边，看时空弯成什么样。取合乎:term[宇宙学原理]{id="physics.general-relativity.cosmological-principle"}（cosmological principle）的时空。它的:term[度规]{id="physics.general-relativity.spacetime-metric"}（metric）里[只剩一个函数$a(t)$和一个数$k$](lesson:physics.general-relativity.flrw-metric#thm-flrw-metric)。

::anchor{id="thm-flrw-ricci"}
**定理（:term[FLRW 度规]{id="physics.general-relativity.flrw-metric"}（Friedmann–Lemaître–Robertson–Walker metric）的里奇张量）**　设${\dd s^2=(\dd x^0)^2-a(t)^2\,\gamma_{ij}\,\dd x^i\,\dd x^j}$，${x^0=ct}$，${a(t)>0}$，$a$的二阶导数连续，$\gamma_{ij}$不含$t$，是三维的、曲率为常数$k$的黎曼度量（Riemannian metric）。则里奇张量（Ricci tensor）是${R_{00}=-\frac{3\ddot a}{c^2a}}$，${R_{0i}=0}$，${R_{ij}=\frac1{c^2}\bigl(a\ddot a+2\dot a^2+2kc^2\bigr)\gamma_{ij}}$，点表示对$t$求导。

读法：时间方向的一个数只看$\ddot a$。空间的一块，处处是$\gamma_{ij}$的同一个倍数。

:::proof
**证明思路**：先列克里斯托费尔符号（Christoffel symbols）。${g_{00}=1}$，${g_{0i}=0}$，不为零的只有

$$
\Gamma^0_{ij}=\frac{a\dot a}c\,\gamma_{ij},\qquad
\Gamma^i_{0j}=\Gamma^i_{j0}=\frac Hc\,\delta^i_j ,
$$

还有$\Gamma^i_{jk}$，它就是$\gamma_{ij}$自己的。

再用[由$\Gamma$算里奇张量的式子](lesson:math.differential-geometry.ricci-curvature#thm-ricci-formula)，两个下标都取$0$。含$\Gamma^\mu_{00}$的项都是零。$\sqrt{\lvert g\rvert}$正比于$a^3$，对$x^0$求导要多除一个光速。所以

$$
R_{00}=-\partial_0\partial_0\ln\sqrt{\lvert g\rvert}-\Gamma^i_{0j}\Gamma^j_{0i}
=-\frac3{c^2}\bigl(\dot H+H^2\bigr)=-\frac{3\ddot a}{c^2a} .
$$

末一步用了${\dot H=\frac{\ddot a}a-H^2}$。空间的一块照样算，见第 5 题。
:::

$k$是今天的空间的曲率，今天的$a$取$1$。它带单位，是长度的负二次方。时刻$t$的空间，曲率是$\frac k{a^2}$。

再看右边，宇宙里装的东西。

::anchor{id="thm-cosmic-source"}
**定理（均匀宇宙里的能量-动量张量）**　设时空合乎宇宙学原理，$T^{\mu\nu}$是全部物质和光合起来的能量-动量张量（stress-energy tensor）。则在:term[共动坐标]{id="physics.general-relativity.comoving-coordinates"}（comoving coordinates）里，它和静止的理想流体（perfect fluid）的一样：${T_{00}=\rho c^2}$，${T_{0i}=0}$，${T_{ij}=p\,a^2\gamma_{ij}}$。$\rho$和$p$是共动的人量到的，$\rho c^2$是能量密度（energy density），$p$是压强，两者都只随$t$变。

:::proof
**证明**：取一个共动的人的:term[局部惯性系]{id="physics.general-relativity.local-inertial-frame"}（local inertial frame）。$T^{0i}$是空间里的一支箭，它要是不为零，就挑出一个特殊的方向。所以${T^{0i}=0}$。

应力${T^{ij}}$是一张对称的表，沿每个方向给一个数。各方向的数只能相等，所以它是单位矩阵的一个倍数，记作$p$。处处一样，$\rho$和$p$就只随$t$变。换回共动坐标，${g_{ij}=-a^2\gamma_{ij}}$，就是要证的样子。
:::

读法：抹平以后，不管里面是星系、气体还是光，要知道的只有一个密度、一个压强。

这里的$\rho$包括一切能量，除以$c^2$折成质量。光没有静止质量，也算一份。换几样东西混在一起，$\rho$和$p$各自相加。

边界情况：抹平以前不是这样。星系里面${T^{0i}}$到处不是零，各处的$\rho$差得极多。这两条定理，只管抹平以后的宇宙。

### 两条方程

左边、右边都有了，代进去就行。

::anchor{id="thm-friedmann-first"}
**定理（第一弗里德曼方程，first Friedmann equation）**　设时空合乎:term[宇宙学原理]{id="physics.general-relativity.cosmological-principle"}，写成:term[FLRW 度规]{id="physics.general-relativity.flrw-metric"}，$t$是:term[宇宙时]{id="physics.general-relativity.cosmic-time"}（cosmic time），$a(t)$是:term[尺度因子]{id="physics.general-relativity.cosmic-scale-factor"}，二阶导数连续，今天取$1$，$k$是今天的空间的曲率。设:term[爱因斯坦场方程]{id="physics.general-relativity.einstein-field-equations"}（Einstein field equations）成立，$\Lambda$是:term[宇宙学常数]{id="physics.general-relativity.cosmological-constant"}（cosmological constant），$\rho(t)$是共动的人量到的全部物质和光的能量密度除以$c^2$。则${H^2=\frac{8\pi G}3\,\rho-\frac{kc^2}{a^2}+\frac{\Lambda c^2}3}$，其中${H=\frac{\dot a}a}$。它和第二弗里德曼方程合称:term[弗里德曼方程]{id="physics.general-relativity.friedmann-equations"}（Friedmann equations）。

读法：此刻胀得多快，由此刻的密度、空间的弯曲和宇宙学常数定。

::anchor{id="thm-friedmann-second"}
**定理（第二弗里德曼方程，second Friedmann equation）**　条件和记号同[第一弗里德曼方程](lesson:physics.general-relativity.friedmann-equations#thm-friedmann-first)，$p(t)$是共动的人量到的全部物质和光的压强。则${\frac{\ddot a}a=-\frac{4\pi G}3\Bigl(\rho+\frac{3p}{c^2}\Bigr)+\frac{\Lambda c^2}3}$。它也叫加速方程（acceleration equation）。

读法：膨胀在变快还是变慢，由密度、压强和宇宙学常数定。

:::proof
**证明思路**：用场方程[取迹以后的写法](lesson:physics.general-relativity.einstein-field-equations#thm-trace-reversed)，

$$
R_{\mu\nu}=\frac{8\pi G}{c^4}\bigl(T_{\mu\nu}-\tfrac12Tg_{\mu\nu}\bigr)-\Lambda g_{\mu\nu},\qquad T=\rho c^2-3p .
$$

$00$分量：${g_{00}=1}$，括号里是$\frac12(\rho c^2+3p)$。所以

$$
-\frac{3\ddot a}{c^2a}=\frac{4\pi G}{c^4}\,(\rho c^2+3p)-\Lambda .
$$

两边乘$-\frac{c^2}3$，就是第二条。

空间的一块：${g_{ij}=-a^2\gamma_{ij}}$，括号里是${\frac12(\rho c^2-p)\,a^2\gamma_{ij}}$。两边约去$\gamma_{ij}$，乘$\frac{c^2}{a^2}$，得

$$
\frac{\ddot a}a+2H^2+\frac{2kc^2}{a^2}=4\pi G\Bigl(\rho-\frac p{c^2}\Bigr)+\Lambda c^2 .
$$

减去第二条，$\ddot a$和$p$都消掉了。再除以$2$，移项，就是第一条。
:::

$00$分量也可以从[压强也产生引力](lesson:physics.general-relativity.einstein-field-equations#thm-pressure-gravitates)的 (1) 读出来。它说的是随流体运动的:term[局部惯性系]{id="physics.general-relativity.local-inertial-frame"}里的$R_{00}$。共动的人四维速度（four-velocity）是$(c,0,0,0)$，${g_{00}=1}$，所以两处的$R_{00}$是同一个数。

那条定理的 (2) 却不能照搬。它说一小团起初彼此静止的小球，体积满足${\frac{\ddot V}V=-c^2R_{00}}$。跟着膨胀走的一团，起初就在散开。它的${V\propto a^3}$，直接求导得

$$
\frac{\ddot V}V=\frac{3\ddot a}a+6H^2 .
$$

$H$不为零时，两者差了$6H^2$。

两条方程的分工不同。第二条说$a$怎样变下去，要用二阶导数。第一条只有$\dot a$，没有$\ddot a$，它是对每一刻的限制。给定那一刻的密度、空间的曲率和$\Lambda$，$H^2$就定了。

所以起步时，$\dot a$不能随便给，要合第一条。[场方程](lesson:physics.general-relativity.einstein-field-equations)里不含时间二阶导数的那几条，在这里只剩这一条。

方程是弗里德曼（Alexander Friedmann）在 1922 年写下的，他先讨论了${k>0}$的宇宙，两年后又讨论了${k<0}$的。那时还没有哈勃的图。

### 压强站在哪一边

第二条里，$\rho$和$p$前面都带负号。正的压强帮着引力，使膨胀变慢。

这和直觉相反。气球里的气体压强大，气球就胀得快。可是推气球的不是压强，是里外压强的差。宇宙里处处压强一样，没有「外面」，哪一块也没有受到净的推力。

此刻膨胀是变快还是变慢，压强只在一处出力：它也产生引力。每个方向的压强各添一份，所以第二条里是$\frac{3p}{c^2}$。

它还有另一个作用。宇宙胀大时，正的压强使密度减小得更快，下面再说。

拿石头和光来比。每立方米的能量相同，$\rho$就相同。石头几乎没有压强。

光的压强是能量密度的三分之一，${\rho+\frac{3p}{c^2}=2\rho}$。所以在没有:term[宇宙学常数]{id="physics.general-relativity.cosmological-constant"}时，光使膨胀变慢的本事，恰好是石头的两倍。

反过来，要使膨胀变快，就要括号里是负的，或者$\Lambda$够大。$\rho$是正的，所以压强得很负：${p<-\frac13\rho c^2}$。拉紧的绳子有负的压强，却远没有这样负。下面会看到，$\Lambda$正好可以看成这样一种东西。

### 一块空间的账

宇宙胀大时，$\rho$怎样变？

::anchor{id="thm-fluid-equation"}
**定理（流体方程，fluid equation）**　设时空合乎:term[宇宙学原理]{id="physics.general-relativity.cosmological-principle"}，写成:term[FLRW 度规]{id="physics.general-relativity.flrw-metric"}，$\rho(t)$、$p(t)$是共动的人量到的全部物质和光的密度、压强，$\rho$可导。则由:term[协变守恒]{id="physics.general-relativity.covariant-conservation"}（covariant conservation）${\nabla_\mu T^{\mu\nu}=0}$，得${\dot\rho=-3H\Bigl(\rho+\frac p{c^2}\Bigr)}$。

:::proof
**证明**：取[协变守恒写开的式子](lesson:physics.general-relativity.stress-energy-curved#thm-covariant-conservation)的${\nu=0}$分量。${T^{i0}=0}$，$\sqrt{\lvert g\rvert}$正比于$a^3$。又有${T^{ij}=\frac p{a^2}\gamma^{ij}}$，$\gamma^{ij}$是$\gamma_{ij}$的逆矩阵。所以

$$
\frac1{a^3}\,\partial_0\bigl(a^3\rho c^2\bigr)+\Gamma^0_{ij}\,T^{ij}=0 .
$$

${\gamma_{ij}\gamma^{ij}=3}$，所以后一项是

$$
\frac{a\dot a}c\cdot\frac{3p}{a^2}=\frac{3Hp}c .
$$

前一项是${c\,(\dot\rho+3H\rho)}$。两项相加等于零，再除以$c$。
:::

读法：密度变小有两个缘故。一个是同样的东西摊到更大的体积里，另一个是它膨胀时做了功。

第二个缘故要换个写法才看得清。取一块跟着膨胀的空间，体积${V\propto a^3}$，${\dot V=3HV}$。流体方程乘上$c^2V$，就是

$$
\dv{}t\bigl(\rho c^2V\bigr)=-p\,\dv Vt .
$$

这块空间里的能量，减少的正好是$p\,\dd V$。平直时空里的流体也有这个式子，见[能量-动量张量](lesson:physics.special-relativity.stress-energy-tensor)第 6 题。

那里做的功交给了周围。这里每一块都在胀，$p$是正的时每一块都在减，没有哪一块收进去。[宇宙学红移](lesson:physics.general-relativity.cosmological-redshift)那一节说过，$a(t)$在变时，本来就没有一个不变的总能量。

现在手里有三条：两条:term[弗里德曼方程]{id="physics.general-relativity.friedmann-equations"}，一条流体方程。它们不是互不相干的。

- 有了第一条和第二条，流体方程就推得出来。把第一条乘$a^2$，对$t$求导，再用第二条换掉$\ddot a$，剩下的就是它。这一步不需要别的条件。
- 有了第二条和流体方程，第一条几乎推得出来。${\dot a^2-\frac{8\pi G}3\rho a^2-\frac{\Lambda c^2}3a^2}$对$t$的导数是零，所以它是一个常数。这个常数正好是$-kc^2$，却要另外给。某一刻合了第一条，以后就一直合。
- 有了第一条和流体方程，对$t$求导，得到的是第二条乘上$2a\dot a$。${\dot a\ne0}$时可以约掉它，第二条就有了。

第三种情形要当心${\dot a=0}$。只在个别时刻是零，不要紧。式子里的量都随$t$连续地变，那一刻的第二条由邻近的时刻补上。要是有一段时间一直是零，约不掉，就少了一个条件。

例如${\Lambda=0}$，尘埃不动，${k=\frac{8\pi G\rho}{3c^2}}$，${\dot a=0}$。第一条成立，流体方程是${0=0}$，也成立。第二条要求${\rho=0}$，不成立。所以它不是:term[场方程]{id="physics.general-relativity.einstein-field-equations"}的解。

总之，三条里只有两条独立。要求的却有三样：$a$、$\rho$、$p$。还差一条，要由装的是什么来给。

### 越胀越稀

::anchor{id="def-equation-of-state"}
一种东西均匀地铺满宇宙，密度是$\rho$，压强是$p$，都由共动的人量，${\rho\ne0}$。比值${w=\frac p{\rho c^2}}$叫作它的:term[状态参数]{id="physics.general-relativity.equation-of-state-parameter"}（equation-of-state parameter）。

读法：压强是能量密度的几倍。

为什么要它：流体方程里$\rho$和$p$一起出现。知道$w$，就只剩$\rho$一个。

先看两种。

- 物质（matter），指星系、气体这样走得慢的东西。压强约是能量密度的$\frac{v^2}{3c^2}$，$v$是无规则运动的快慢。每秒几百千米时，$w$只有百万分之一上下，取${w=0}$。
- 辐射（radiation），指光，也包括快得接近光速的粒子。${w=\frac13}$。

边界情况：$w$可以随时间变。中微子（neutrino）早先快得接近光速，算辐射。后来动量越来越小，至少有一种慢了下来，就算物质。

::anchor{id="thm-density-scaling"}
**定理（密度怎样随膨胀变）**　设时空合乎:term[宇宙学原理]{id="physics.general-relativity.cosmological-principle"}，$a(t)$是:term[尺度因子]{id="physics.general-relativity.cosmic-scale-factor"}。一种东西均匀地铺满宇宙，不和别的东西交换能量，自己满足流体方程，它的状态参数$w$是常数。则$\rho\,a^{3(1+w)}$不随时间变，也就是${\rho\propto a^{-3(1+w)}}$。

:::proof
**证明**：流体方程成为${\dot\rho=-3(1+w)H\rho}$。于是

$$
\dv{}t\Bigl(\rho\,a^{3(1+w)}\Bigr)=a^{3(1+w)}\bigl[\dot\rho+3(1+w)H\rho\bigr]=0 .
$$
:::

读法：同样的密度，压强越大，胀起来稀得越快。

| 装的是什么 | $w$ | $\rho$ | $a$变为两倍时 |
| --- | --- | --- | --- |
| 物质 | $0$ | ${\propto a^{-3}}$ | $\frac18$ |
| 辐射 | $\frac13$ | ${\propto a^{-4}}$ | $\frac1{16}$ |
| $\Lambda$的一份 | $-1$ | 不变 | $1$ |

物质好懂。粒子的个数不变，体积变为八倍，密度就是八分之一。

辐射为什么多一个$\frac1a$？自由飞的光，个数也不变，每立方米的个数也按$a^{-3}$变。可是光的波长跟着$a$一起变长，每个:term[光子]{id="physics.quantum-mechanics.photon"}（photon）的能量又变为$\frac1a$。这一步在[宇宙学红移](lesson:physics.general-relativity.cosmological-redshift#thm-momentum-redshift)里证过。

所以有两条路。一条数光子，一条看压强做功，得数相同。

反例：两种东西在交换能量时，定理管不到其中一种。宇宙很早很热，正反粒子相遇，变成了光。那一段时间里，光的$\rho a^4$在增大。

表里的第三行还没有交代。

::anchor{id="def-vacuum-density"}
设$\Lambda$是:term[宇宙学常数]{id="physics.general-relativity.cosmological-constant"}。${\rho_\Lambda=\frac{\Lambda c^2}{8\pi G}}$叫作它的真空密度（vacuum density）。把:term[场方程]{id="physics.general-relativity.einstein-field-equations"}里的$-\Lambda g_{\mu\nu}$搬到右边，它就和一种铺满时空的理想流体一样，密度是$\rho_\Lambda$，压强是${p_\Lambda=-\rho_\Lambda c^2}$，${\Lambda\ne0}$时${w=-1}$。

读法：取${\Lambda>0}$，空的空间里每立方米也有一份能量，还带着大小相等的负压强，像处处绷紧了一样。${\Lambda<0}$时，两个的符号都倒过来。

为什么可以这样看：搬过去的是$\frac{c^4\Lambda}{8\pi G}\,g_{\mu\nu}$。理想流体的${T_{\mu\nu}=(\varepsilon+p)\frac{U_\mu U_\nu}{c^2}-p\,g_{\mu\nu}}$，要和它一样，就得${\varepsilon+p=0}$，${-p=\frac{c^4\Lambda}{8\pi G}}$。

$U_\mu$消失了。所以不管谁去量，飞得多快，量到的密度都相同。它没有自己的静止系，也就算不上平常的东西。

为什么胀大时不变稀？体积多出$\dd V$，真空的能量就多出$\rho_\Lambda c^2\,\dd V$。压强是负的，$-p_\Lambda\,\dd V$恰好也是这么多，账是平的。

两条:term[弗里德曼方程]{id="physics.general-relativity.friedmann-equations"}就可以换一种写法，

$$
H^2=\frac{8\pi G}3\,(\rho+\rho_\Lambda)-\frac{kc^2}{a^2},\qquad
\frac{\ddot a}a=-\frac{4\pi G}3\Bigl(\rho+\frac{3p}{c^2}-2\rho_\Lambda\Bigr).
$$

$\rho$、$p$仍旧只算物质和光。后一式里的$-2\rho_\Lambda$，来自一份密度，加上三份负的压强。开头说的往外推，就是这一项。

边界情况：两种写法只能挑一种。右边写了$\rho_\Lambda$，就不能再留着$\frac{\Lambda c^2}3$，否则同一份算了两遍。

### 拿什么来比

球的那一笔账里，够不够快，要拿$\rho$和$\frac{3H^2}{8\pi G}$比。把它单独起名。

::anchor{id="def-critical-density"}
在:term[宇宙时]{id="physics.general-relativity.cosmic-time"}$t$，:term[哈勃参数]{id="physics.general-relativity.hubble-parameter"}是$H(t)$。${\rho_{\mathrm c}(t)=\frac{3H(t)^2}{8\pi G}}$叫作那一刻的:term[临界密度]{id="physics.general-relativity.critical-density"}（critical density）。

读法：照此刻的快慢，要多密，空间才正好平直。

为什么这样定义：看:term[弗里德曼方程]{id="physics.general-relativity.friedmann-equations"}的第一条，总密度${\rho+\rho_\Lambda}$减去$\rho_{\mathrm c}$，正好是$\frac{3kc^2}{8\pi Ga^2}$。所以总密度比它大，${k>0}$。等于它，${k=0}$。比它小，${k<0}$。

边界情况：$\rho_{\mathrm c}$不是自然界的常数，$H$在变，它也在变。$k$却是常数，所以总密度在哪一边，就一直在哪一边。

::anchor{id="def-density-parameter"}
设${H\ne0}$，一种东西的密度是$\rho_i$。它和同一时刻的临界密度之比${\Omega_i=\frac{\rho_i}{\rho_{\mathrm c}}}$，叫作它的:term[密度参数]{id="physics.general-relativity.density-parameter"}（density parameter）。没有写明时刻的，都指今天的值。物质、辐射、:term[宇宙学常数]{id="physics.general-relativity.cosmological-constant"}的，依次记作$\Omega_{\mathrm m}$、$\Omega_{\mathrm r}$、$\Omega_\Lambda$。

读法：各样东西，各是临界密度的几成。

第一弗里德曼方程里，还有弯曲的一项。它不是哪种东西的密度，为了整齐，也写成同样的样子，${\Omega_k=-\frac{kc^2}{a^2H^2}}$。宇宙里只有上面三样时，方程除以$H^2$，就是一句加法：

$$
\Omega_{\mathrm m}+\Omega_{\mathrm r}+\Omega_\Lambda+\Omega_k=1 .
$$

四项取同一时刻的值，加起来总是$1$。它只是方程换了个写法，不是观测的结果。要量的是前三项之和，不带$\Omega_k$。它等于$1$，当且仅当空间平直。

边界情况：$\Omega_k$可以是负的，${k>0}$时就是。$\Omega_i$单独一个也可以大于$1$。

::anchor{id="thm-hubble-history"}
**定理（从前胀得多快）**　条件和记号同[第一弗里德曼方程](lesson:physics.general-relativity.friedmann-equations#thm-friedmann-first)。设宇宙里只有物质（${w=0}$）、辐射（${w=\frac13}$）和宇宙学常数，物质和辐射各自满足流体方程。今天的:term[尺度因子]{id="physics.general-relativity.cosmic-scale-factor"}$a$取$1$，:term[哈勃常数]{id="physics.general-relativity.hubble-constant"}（Hubble constant）${H_0\ne0}$，各个$\Omega$取今天的值，${\Omega_k=-\frac{kc^2}{H_0^2}}$。则${H^2=H_0^2\Bigl(\frac{\Omega_{\mathrm r}}{a^4}+\frac{\Omega_{\mathrm m}}{a^3}+\frac{\Omega_k}{a^2}+\Omega_\Lambda\Bigr)}$。

证明只要一步：把${\rho_{\mathrm m}\propto a^{-3}}$、${\rho_{\mathrm r}\propto a^{-4}}$代进第一条，各项除以$H_0^2$。

读法：今天量三个$\Omega$，第四个由加起来是$1$定下。再加上$H_0$，就知道宇宙每一个大小时胀得多快。

观测给出的今天的值，取整以后是

$$
\Omega_{\mathrm m}=0.3,\quad\Omega_\Lambda=0.7,\quad\Omega_{\mathrm r}=8.5\times10^{-5},\quad k=0,\quad H_0=70\,\mathrm{km/(s\cdot Mpc)} .
$$

后面的算题都用这一组。前三个加起来比$1$多出万分之一不到，在取整的误差里。真的空间，$\lvert\Omega_k\rvert$不到百分之一，和零分不开。

$\Omega_{\mathrm r}$包括:term[微波背景]{id="physics.general-relativity.cosmic-microwave-background"}（cosmic microwave background）的光和中微子。中微子仍当作接近光速来算，这对早期才准，今天它们的一份反正很小。

把它们代进第二弗里德曼方程，今天的

$$
\frac{\ddot a}a=-H_0^2\bigl(\tfrac12\Omega_{\mathrm m}+\Omega_{\mathrm r}-\Omega_\Lambda\bigr)\approx0.55\,H_0^2 .
$$

它是正的，今天的膨胀在变快。从什么时候起、凭什么观测知道的，见[宇宙的膨胀历史](lesson:physics.general-relativity.cosmic-expansion-history)。

### 拿它来算距离

[宇宙学红移](lesson:physics.general-relativity.cosmological-redshift)那一节算距离，两次借用了别处的结果。现在补上来历。

那里证过，:term[尺度因子]{id="physics.general-relativity.cosmic-scale-factor"}是$a$时发出的光，今天收到，波长变为原来的$\frac1a$倍。所以红移（redshift）$z$满足${1+z=\frac1a}$。代进刚才的定理，

$$
H(z)=H_0\sqrt{\Omega_{\mathrm r}(1+z)^4+\Omega_{\mathrm m}(1+z)^3+\Omega_k(1+z)^2+\Omega_\Lambda} .
$$

根号取正，说的是宇宙在膨胀。要拿$z$给每一刻编号，还得要求从发光到今天$\dot a$连续，并且一直大于零。也就是根号里的数，一路上都是正的。

这时光源的:term[共动距离]{id="physics.general-relativity.comoving-distance"}（comoving distance）是

$$
\chi=c\int_0^z\frac{\dd z'}{H(z')} .
$$

别的条件照[那条定理](lesson:physics.general-relativity.cosmological-redshift#thm-light-distance)。两头都是共动的，光在真空里一路不受阻挡。以我们为原点的:term[共动坐标]{id="physics.general-relativity.comoving-coordinates"}，盖住它走过的路。

代进上面取整的参数，取${z=14.18}$，数值积分得约$330$亿光年。那里例 2 末尾的数，就是这样来的。

另一次借用的是${a\propto t^{2/3}}$。取${k=0}$，只有物质，${\Omega_{\mathrm m}=1}$，定理给出${\dot a^2=\frac{H_0^2}a}$。

膨胀时${\sqrt a\,\dot a=H_0}$。$t$从${a=0}$数起，积分得${\frac23a^{3/2}=H_0t}$。所以

$$
a=\bigl(\tfrac32H_0t\bigr)^{2/3} .
$$

什么时候合理？照取整的参数，红移从$3$到$300$，物质占总密度的九成以上。再晚，真空的一份就不能丢。再早，辐射的一份不能丢。

在这一段里，$a$仍约正比于$t^{2/3}$，系数却不是上面那个。这时${H^2\approx\frac{0.3H_0^2}{a^3}}$，所以式子里的$H_0$要换成$\sqrt{0.3}\,H_0$。

代一次看。红移是$9$时${a=0.1}$，换过的式子给出，那时宇宙约$5.4$亿岁。三种东西都算上，数值积分，也约是$5.4$亿岁。不换，只得$2.9$亿岁，少了将近一半。

### 回头看那个球

拿第一条和开头的式子比，球的账竟然算对了。1934 年，米尔恩（Edward Milne）和麦克雷（William McCrea）就指出过这件事。那么，牛顿力学差在哪里？

- 常数的意思。第一条里取${\Lambda=0}$，两边对照，那个常数是$-kc^2$。每千克的能量是正是负，同时就是空间往哪边弯。牛顿力学里空间永远平直，这一层它说不出来。
- 压强。球里装的要是光，胀的时候$M$就在减小，「质量不变」这一步坏了。压强又自己产生引力，牛顿力学里没有。所以它得不到第二条里的$\frac{3p}{c^2}$。
- 外面。均匀的物质铺到无穷远，以一点为心，把牛顿引力一层层地加起来。比星系更靠外的层都不出力，得数就指向那一点。换一点为心，得数就变，而划一个球，就是挑了一点为心。

  改用[牛顿引力的场方程](lesson:physics.general-relativity.newtonian-limit#thm-poisson-gravity)${\nabla^2\Phi=4\pi G\rho}$也躲不开，$\Phi$是:term[引力势]{id="physics.general-relativity.gravitational-potential"}（gravitational potential）。$\Phi$要是处处一样，它对地点的偏导数全是零，左边就是零，右边却不是。就算只要引力$-\nabla\Phi$处处一样，左边也还是零。所以密度处处一样，牛顿引力却不能处处一样。

  爱因斯坦的:term[场方程]{id="physics.general-relativity.einstein-field-equations"}容得下。空间处处弯得一样，物质处处一样密，前面就是这样代进去的。各处得到同样的两条方程，不用挑出一个心来。
- 大小。$D$大到和$\frac cH$差不多，${v=HD}$就和光速差不多。每千克的动能就不是$\frac12v^2$了。

所以球的账要管用，物质得走得慢，压强比$\rho c^2$小得多，球比$\frac cH$小得多。第一条没有$D$，小球里得到的式子，对整个宇宙正好也对。这是场方程保证的，不是牛顿力学保证的。

### 会不会落回来

::anchor{id="thm-fate"}
**定理（弯曲定去向）**　条件和记号同:term[弗里德曼方程]{id="physics.general-relativity.friedmann-equations"}的第一条，:term[宇宙学常数]{id="physics.general-relativity.cosmological-constant"}${\Lambda=0}$。设宇宙里只有物质（${w=0}$）和辐射（${w=\frac13}$），各自满足流体方程，密度都不是负的，也不全是零，此刻${\dot a>0}$。则${k\le0}$时，$a$一直增大，没有上限。${k>0}$时，$a$增大到一个最大值，然后一直缩小。

:::proof
**证明**：记${A=\rho_{\mathrm m}a^3}$，${B=\rho_{\mathrm r}a^4}$，它们是不为负、不全为零的常数。第一条乘$a^2$，

$$
\dot a^2=\frac{8\pi G}3\Bigl(\frac Aa+\frac B{a^2}\Bigr)-kc^2 .
$$

${k\le0}$时，右边总是正的，$\dot a$就不会变成零，一直是正的。假如$a$有上限$a_1$，右边就一直不小于${a=a_1}$时的值。这时$\dot a$不小于一个正的常数，$a$迟早超过$a_1$。矛盾。

${k>0}$时，$a$越大，右边越小。到某个$a_{\max}$，它恰好是零，$a$不能再大。

又由第二条，$\ddot a$总是负的。$a$在$a_{\max}$以内时，$\lvert\ddot a\rvert$不小于一个正的常数。所以$\dot a$在有限的时间里降到零，然后变负，$a$从此缩小。
:::

读法：只有物质和光时，弯曲的正负就是命运。总密度超过:term[临界密度]{id="physics.general-relativity.critical-density"}的，会落回来。

有了$\Lambda$，这句话就作废。$\dot a^2$里多出一项$\frac{\Lambda c^2}3a^2$，$a$越大，它越要紧。

${\Lambda>0}$时，${k>0}$的宇宙也可以一去不回。${\Lambda<0}$时，${k<0}$的宇宙也要落回来。下面第二张图可以自己试。

照取整的参数，$\dot a^2$的各项都不是负的，永远加不出零。真空的密度又不变稀，所以会一直胀下去。这是假设$\Lambda$真是常数时的话。

## 几何图像

![对数坐标的图。横轴是尺度因子 a，从 10 的负 6 次方到 10，每格 10 倍。竖轴是密度，以今天的临界密度为单位，从 10 的负 10 次方到 10 的 20 次方。三条直线：辐射最陡，往右下降得最快；物质次之；宇宙学常数是水平的。a = 1 处有一条竖直的虚线，标着「今天」。每一段里最高的那条线外面，衬着一条强调色的宽带：左边沿着辐射，中间沿着物质，右边沿着宇宙学常数。](densities.svg)

三种密度随:term[尺度因子]{id="physics.general-relativity.cosmic-scale-factor"}变，参数照讲解里取整的一组。两根轴都按倍数刻，横轴每格$10$倍，竖轴每格$10^{10}$倍。这样画，幂函数是直线，减小得越快，线越陡。

宽带标出谁最密。最早是辐射，后来是物质，最后是:term[宇宙学常数]{id="physics.general-relativity.cosmological-constant"}。斜率不同，所以次序只能这样换，倒不过来。

:::anim{component="function-plot"}
range: { x: [0, 3], y: [-0.8, 3] }
functions:
  - expr: "m/x + l*x^2 + 1 - m - l"
    label: |
      $\dot a^2$，以$H_0^2$为单位
points:
  - { x: "1", y: "1" }
sliders:
  - name: m
    min: 0.1
    max: 2.5
    step: 0.1
    default: 2
    label: |
      物质$\Omega_{\mathrm m}$
  - name: l
    min: -0.5
    max: 1
    step: 0.1
    default: 0
    label: |
      宇宙学常数$\Omega_\Lambda$
:::

横轴（图上写作 x）是$a$，纵轴（图上写作 y）是$\dot a^2$，以$H_0^2$为单位，辐射不计。圆点是今天。$\dot a^2$不能是负的，所以宇宙从圆点往右走，曲线要是降到零以下，就得在到零的那一点掉头。

两个滑块加起来，和$1$比。大些，$k$就是正的。小些，$k$就是负的。拖一拖，试三组。

| $\Omega_{\mathrm m}$ | $\Omega_\Lambda$ | $k$ | 看到什么 |
| --- | --- | --- | --- |
| $2$ | $0$ | 正 | 到${a=2}$掉头，这是一开始的样子 |
| $2$ | $0.3$ | 正 | 曲线碰不到零，一去不回 |
| $0.3$ | $-0.3$ | 负 | 要掉头 |

![三条曲线从同一点出发，起初几乎贴在一起。横轴是宇宙时 t，竖轴是尺度因子 a。最高的一条标着「k 小于 0」，越来越接近直线。中间强调色的一条标着「k = 0」，一直升，越来越平。最低的一条标着「k 大于 0」，升到最高点以后落下来，回到零，左右对称。](fate.svg)

没有宇宙学常数、只有物质时的三种$a(t)$。三条里$\rho a^3$相同，两个不为零的$k$大小相同，符号相反。它们就像从同一点抛出的三块石头，快慢只差一点。

## 例题

### 例 1　一立方米的宇宙

取${H_0=70\,\mathrm{km/(s\cdot Mpc)}}$，${1\,\mathrm{Mpc}=3.086\times10^{22}\,\mathrm m}$，${G=6.674\times10^{-11}\,\mathrm{N\,m^2/kg^2}}$。质子的质量是$1.673\times10^{-27}$千克。

(1) 今天的:term[临界密度]{id="physics.general-relativity.critical-density"}是多少？合每立方米几个质子？

(2) 把恒星、气体里的普通物质匀开，每立方米约$0.25$个质子或中子（暂找不到来源）。它们是临界密度的几成？

(3) 天文学家由星系、星系团的运动推出，今天的全部物质是临界密度的三成。要是${\Lambda=0}$，宇宙抛得够不够快？

**为什么想到这么做**：够不够快，就是总密度和临界密度哪个大。临界密度只用到$H_0$，$H_0$是量得到的。

**推导**：(1) 先换单位，${H_0=\frac{7.0\times10^4}{3.086\times10^{22}}\,\mathrm{s^{-1}}\approx2.268\times10^{-18}\,\mathrm{s^{-1}}}$。所以

$$
\rho_{\mathrm c}=\frac{3H_0^2}{8\pi G}\approx9.20\times10^{-27}\ \mathrm{kg/m^3} .
$$

除以质子的质量，是每立方米$5.5$个。照这样稀，$1$千克东西要摊满一个边长约$48$万千米的立方体，比地球到月球还远。

(2) ${\frac{0.25}{5.5}\approx0.045}$，不到半成。原子排成的一切，星星、气体、我们，全在这里面。$0.25$这个数，[光子气体与斯特藩-玻尔兹曼定律](lesson:physics.thermal-physics.photon-gas)的例 2 也用过，那里拿它和光子的个数比。

(3) 辐射不到万分之一，不计。总密度只有临界密度的三成，${\Omega_k=0.7}$，${k<0}$。照${\Lambda=0}$时的定理，够快，一去不回。

可是量出来的空间，今天的$k$和零分不开。${k=0}$要求总密度正好是临界密度，物质却只够三成。缺的七成不成团，也不发光，照:term[宇宙学常数]{id="physics.general-relativity.cosmological-constant"}来算正好补上。

三成物质里，普通物质又只占约六分之一，其余是什么，见[宇宙的膨胀历史](lesson:physics.general-relativity.cosmic-expansion-history)。

### 例 2　交接刚过不久

今天真空的密度是物质的$\frac73$倍。物质越往从前越密，真空的密度却不变。所以从前有一刻，两者相等。

(1) 那时发出、今天收到的光，红移$z$是多少？

(2) 那时的:term[哈勃参数]{id="physics.general-relativity.hubble-parameter"}是今天的几倍？

(3) 再过很久，$a$变为今天的两倍，物质还占总密度的几成？

取${\Omega_{\mathrm m}=0.3}$，${\Omega_\Lambda=0.7}$，${k=0}$，辐射不计。

**为什么想到这么做**：两种密度只差一个$a^{-3}$。令它们相等，就得到$a$，再换成$z$。知道了那时的总密度，$H$也就知道。

**推导**：(1) ${\frac{0.3}{a^3}=0.7}$，所以

$$
a=\Bigl(\frac37\Bigr)^{1/3}\approx0.754,\qquad z=\frac1a-1\approx0.33 .
$$

(2) 那时物质和真空，都是今天的:term[临界密度]{id="physics.general-relativity.critical-density"}的$0.7$倍，一共$1.4$倍。空间平直，$H^2$正比于总密度，所以

$$
\frac H{H_0}=\sqrt{1.4}\approx1.18 .
$$

那时的$H$约是$83\,\mathrm{km/(s\cdot Mpc)}$。

(3) 物质变为${\frac{0.3}8=0.0375}$，真空仍是$0.7$，物质只占约$5\%$。

往两头多看几步。$a$是今天的三分之一时，真空只占总密度的$8\%$。$a$是今天的两倍时，它占$95\%$。真空从无足轻重到独占，$a$不过变了几倍。

宇宙从很小胀到今天，$a$变了不知多少个数量级。我们偏偏活在这段短短的交接期里。这是碰巧，还是另有缘故，现在没有公认的答案。

两者密度相等的那一刻，不是膨胀开始变快的那一刻。:term[弗里德曼方程]{id="physics.general-relativity.friedmann-equations"}的第二条里，真空的一份是$2\rho_\Lambda$，不是$\rho_\Lambda$。

## 常见误区

- 「压强往外顶，所以光的压强会使膨胀加速。」顶得动东西的是压强的差，均匀的宇宙里没有差。加速还是减速，看:term[弗里德曼方程]{id="physics.general-relativity.friedmann-equations"}的第二条，正的压强在那里添的是引力。同样的密度，光使膨胀变慢得比尘埃更厉害。

  别和另一件事混了。空间的曲率和$\Lambda$不动，光多了，$\rho$就大，膨胀的宇宙此刻的$H$确实更大。这是密度的缘故，不是压强在推。
- 「量出${\Omega_{\mathrm m}+\Omega_{\mathrm r}+\Omega_\Lambda=1}$，就证明宇宙无限大。」它只说空间平直，而平直的空间可以卷起来，总体积有限，见[第一基本形式](lesson:math.differential-geometry.first-fundamental-form)第 8 题（3）。反过来，和小于$1$、${k<0}$时，总体积也有限、无限都可能。
- 「:term[宇宙学常数]{id="physics.general-relativity.cosmological-constant"}往外推，所以太阳系、银河系也在慢慢被撑大。」它的一份不随时间变。它只使束缚住的轨道比没有它时大一点点，大完就不再变。地球轨道上，这一份不到太阳引力的$10^{-22}$。
