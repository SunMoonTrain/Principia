---
id: physics.continuum-mechanics.kelvin-circulation
title: |
  涡量与开尔文环量定理
goal: |
  会证明没有黏性时环量跟着流体走，用它解释漩涡为什么拉长就转快，并说明涡量从哪里来。
prerequisites: [physics.continuum-mechanics.momentum-flux, math.vector-calculus.vector-identities, math.vector-calculus.stokes-theorem, physics.newtonian-mechanics.earth-rotation]
minutes: 122
summary: |
  没有黏性、密度只由压强定、外力有势时，环量跟着流体走。
status: reviewed
---

## 这一节要回答的问题

两只烟圈在空中斜着撞上了。它们没有散，抖了几下，各自弹开，像两只橡皮圈。

这是 1867 年 1 月，在爱丁堡的一间教室里。泰特（Peter Guthrie Tait）用两只装满烟的箱子，喷给开尔文（Lord Kelvin，那时还叫威廉·汤姆孙）看。开尔文回去就写了一篇文章，说原子大概就是这样的圈。

撞上以后怎样弹开，这一节不算，只问它们为什么没散。烟圈不过是一团打转的空气，他凭什么相信，这样的圈可以永远不坏？

## 讲解

### 一张小纸片，转不转

先分清两种「转」。一种是绕着中心兜圈，一种是自己打转。

往水面上放一张圆的小纸片，比流速明显变化的距离小得多，上面画一支箭头。水带着它走，看箭头的朝向变不变。

- 第一处在水桶里。桶转了很久，水跟着桶整块地转，像冻住了一样。纸片绕桶心一圈，箭头也转过一圈。
- 第二处在拔了塞子的水池里，离塞孔几厘米。那里的水越靠外越慢，速率近似和半径成反比。

第二处的纸片会怎样？在纸片上画一个小十字，一根沿着圆周，一根沿着半径，水流是逆时针的。

沿圆周的那根，两头都跟着弯过来的水流走。水流的方向每秒转过$\frac vr$，这根也就每秒逆时针转$\frac vr$。

沿半径的那根，外头比里头慢，外头就落在后面。它每秒逆时针转$\dv vr$，这个数是负的。

两根互相垂直，纸片本身的快慢就是它们的平均。取${v=\frac kr}$，$k$是常数，

$$
\frac12\Bigl(\frac vr+\dv vr\Bigr)=\frac12\Bigl(\frac k{r^2}-\frac k{r^2}\Bigr)=0 .
$$

两根一正一负，正好抵消。纸片绕着塞孔兜圈，箭头却始终指着同一个方向。（[散度与旋度](lesson:math.vector-calculus.curl-divergence)第 6 题算过同样两种水。）

水桶里${v=\Omega r}$，两根都是$\Omega$，平均还是$\Omega$。转速在这一节里一律写$\Omega$，下面要把$\boldsymbol\omega$留给另一个量。

两根的平均乘二，正是旋度（curl）量的东西，[散度与旋度](lesson:math.vector-calculus.curl-divergence#def-curl)那里讲过。流体的速度场的旋度，有自己的名字。

::anchor{id="def-vorticity"}
流体的速度场是$\vb v$，有连续的偏导数。它的旋度${\boldsymbol\omega=\curl\vb v}$叫作:term[涡量]{id="physics.continuum-mechanics.vorticity"}（vorticity）。它的方向是流体小块自转的转轴，按右手定则定。它的大小是小块自转角速度的两倍。

读法：放一张小纸片，看它自己每秒转多少，乘二。整块以$\Omega$转的水，涡量处处是$2\Omega$。

为什么不除以二：旋度直接由偏导数算出来，后面的方程里少写许多个二分之一。代价是读数的时候要记得，涡量和自转的快慢差两倍。

边界情况：流线弯不弯，说明不了有没有涡量。直直的河里，中间快、岸边慢，纸片会被搓着转，涡量不是零。塞孔外面的水在兜圈，涡量却是零。

平面流动里，[隔壁流线](lesson:physics.continuum-mechanics.momentum-flux#thm-across-streamlines)那里的${\pdv vn+\frac vR}$，大小就是涡量的大小，水逆时针兜圈时正负号也一样。${\frac vR}$来自顺着流线的一根，$\pdv vn$来自横着的一根。加起来是零，隔壁的流线才能互相比。那里留下一个问题：它会不会自己冒出来？

### 压强拧不动一个小球

水里取一个很小的圆球，它原来不打转。四周的水推它，能不能让它转起来？

[没有黏性](lesson:physics.continuum-mechanics.momentum-flux#def-inviscid-fluid)（inviscid）时，四周的水只能正对着球面推。球面上每一处的推力，都指着球心。一个力对准了球心，就拧不动球。四面八方的推力加起来，还是拧不动。

重力呢？它作用在重心上。球里处处一样重，重心就是球心，重力也拧不动它。

所以没有黏性、密度处处一样、外力只有重力时，这个球转不起来。

同一个道理，换成方程再说一遍，得到的比「转不起来」多。

::anchor{id="thm-vorticity-equation"}
**定理（:term[涡量]{id="physics.continuum-mechanics.vorticity"}的方程，vorticity equation）**　在惯性系里，设流体没有黏性，密度处处一样，体积力只有重力，重力加速度处处是$\vb g$，$\vb v$、$p$有连续的二阶偏导数，质量守恒。则${\frac{\mathrm D\boldsymbol\omega}{\mathrm Dt}=(\boldsymbol\omega\cdot\nabla)\vb v}$。

:::proof
**证明**：先把加速度换个写法。逐个分量展开就能验证${(\vb v\cdot\nabla)\vb v=\nabla\frac{v^2}2-\vb v\times\boldsymbol\omega}$。密度是常数，:term[欧拉方程]{id="physics.continuum-mechanics.euler-equation"}（Euler equation）就成了

$$
\pdv{\vb v}t-\vb v\times\boldsymbol\omega=-\nabla\Bigl(\frac{v^2}2+\frac p\rho+gz\Bigr) ,
$$

$z$是高度。右边是梯度，[梯度的旋度是零](lesson:math.vector-calculus.vector-identities#thm-two-zeros)。两边取旋度，压强就不见了：

$$
\pdv{\boldsymbol\omega}t=\curl(\vb v\times\boldsymbol\omega) .
$$

再展开右边。只看$x$分量，它是

$$
\pdv{}y(v_x\omega_y-v_y\omega_x)-\pdv{}z(v_z\omega_x-v_x\omega_z) .
$$

每个乘积里，两个因子轮流求导。旋度的散度是零，所以${\pdv{\omega_y}y+\pdv{\omega_z}z=-\pdv{\omega_x}x}$。归拢起来，对任何速度场都有

$$
\bigl[\curl(\vb v\times\boldsymbol\omega)\bigr]_x=(\boldsymbol\omega\cdot\nabla)v_x-\vb v\cdot\nabla\omega_x-\omega_x\,\divg\vb v .
$$

另外两个分量同理。密度处处一样，质量守恒，就有${\divg\vb v=0}$，最后一项没有了。中间一项移到左边，和$\pdv{\boldsymbol\omega}t$合成$\frac{\mathrm D\boldsymbol\omega}{\mathrm Dt}$，就是定理。
:::

读法：方程里没有压强。涡量变多少，只看${\boldsymbol\omega}$自己和它周围的流速。${\boldsymbol\omega=\vb0}$的小块，右边是零，涡量没有来头。

证明中间的${\pdv{\boldsymbol\omega}t=\curl(\vb v\times\boldsymbol\omega)}$，是同一个定理的另一种写法。[磁力线](lesson:physics.continuum-mechanics.frozen-flux#thm-induction-equation)那一节会再遇到它。

### 涡线跟着墨线走

${(\boldsymbol\omega\cdot\nabla)\vb v}$这个样子见过。[短墨线的方程](lesson:physics.continuum-mechanics.material-derivative#thm-material-line)是${\frac{\mathrm D\,\delta\vb l}{\mathrm Dt}=(\delta\vb l\cdot\nabla)\vb v}$。把$\delta\vb l$换成$\boldsymbol\omega$，一个字也不差。

::anchor{id="def-vortex-line"}
某一时刻，一条曲线处处和当时的:term[涡量]{id="physics.continuum-mechanics.vorticity"}相切（涡量是零的点不算），就叫作那一刻的一条:term[涡线]{id="physics.continuum-mechanics.vortex-line"}（vortex line）。

读法：流线（streamline）处处顺着流速，涡线处处顺着小块自转的轴。水桶里的流线是一个个水平的圆，涡线却是竖直的直线。

现在做一件事。在涡线上取很短的一段，顺着它画一段墨线，${\delta\vb l=\varepsilon\boldsymbol\omega}$，$\varepsilon$是一个很小的常数。以后，墨线跟着流体走，这个小块的涡量也在变。两样满足同一个方程，开头又相等。

这个方程右边是$\delta\vb l$的一次式，系数沿路连续。开头给定，以后就只有一个解，见[解的存在唯一性](lesson:math.ode.existence-uniqueness#thm-systems)，这里不证。所以${\delta\vb l=\varepsilon\boldsymbol\omega}$一直成立。

::anchor{id="thm-frozen-vortex-line"}
**定理（涡线跟着流体走）**　条件同涡量的方程：没有黏性，密度处处一样，体积力只有重力。则这一刻在同一条涡线上的流体小块，以后一直在同一条涡线上。顺着涡线取的一小段流体，长度变为几倍，那里涡量的大小就变为几倍。

读法：涡线像用墨画在水里的一样，水走到哪里，它就到哪里。水把它拉长，它就转得更快。

拉长一倍，为什么正好快一倍？可以用滑冰的人来想。那一小段流体体积不变，拉长一倍，截面积就只剩一半，里面的水都离轴近了。

没有东西拧它，角动量（angular momentum）不变。角动量里有离轴距离的平方，平方减半，转速就加倍。收拢手臂的人转得快，也是这个道理。

边界情况：能压缩、密度只由压强定时，结论要改一处。这时${\frac1\rho\nabla p}$仍是一个梯度，理由见下面正压的定义，所以${\pdv{\boldsymbol\omega}t=\curl(\vb v\times\boldsymbol\omega)}$照样成立。只是展开以后，$-\boldsymbol\omega\,\divg\vb v$一项还在。

由质量守恒，${\frac{\mathrm D}{\mathrm Dt}\frac1\rho=\frac{\divg\vb v}\rho}$。两样合起来，$\frac{\boldsymbol\omega}\rho$满足墨线的方程。跟着流体走的仍然是涡线，按长度变的换成了$\frac\omega\rho$。

### 圈一圈水，跟着它走

刚才的定理要密度处处一样。高处的空气比低处稀，就不满足。换一种看法，这一条可以放宽。

不看一小块一小块了，圈一圈流体，沿着圈走一遍，看总共打了多少转。

::anchor{id="def-material-circuit"}
流体里的一条闭曲线，始终由同样那些流体小块组成，跟着它们一起移动、变形，就叫作一个流体圈（material circuit）。某一时刻流速沿它走一圈的积分${\Gamma=\oint\vb v\cdot\dd\vb l}$，是它在那一刻的环量（circulation）。

读法：在水里用墨画一个圈，再放开手。圈会漂走，会扭歪，还是那个圈。

由[斯托克斯公式](lesson:math.vector-calculus.stokes-theorem#thm-stokes)（Stokes' theorem），圈里有一张全是流体的曲面时，环量等于:term[涡量]{id="physics.continuum-mechanics.vorticity"}穿过这张面的通量（flux）。半径$R$的一圈水整块以$\Omega$转，环量是${2\Omega\cdot\pi R^2}$。

定理要用到一句「密度只由压强定」，先说清它。

::anchor{id="def-barotropic"}
流体里压强相同的地方密度也相同，密度写得成压强的函数${\rho=\rho(p)}$，就说这团流体的密度只由压强定，也叫正压（barotropic）的。密度处处一样，也算在内。

读法：一处的空气有多重，看气压计就知道，不用再问温度。

为什么要它：这时可以取${P=\int\frac{\dd p}{\rho(p)}}$，${\frac1\rho\nabla p}$就成了一个梯度$\nabla P$。边界情况：同一个气压下，一边热、一边冷，热的一边轻，就不满足。

::anchor{id="thm-kelvin"}
**定理（:term[开尔文环量定理]{id="physics.continuum-mechanics.kelvin-circulation-theorem"}，Kelvin's circulation theorem）**　在惯性系里，设流体没有黏性，密度只由压强定，体积力有势，也就是每千克受的力处处写得成${-\nabla\Phi}$（例如只有重力）。$\rho$、$\vb v$、$p$有连续的偏导数，质量守恒。则任何一个流体圈的环量，都不随时间变。

:::proof
**证明**：给圈上的小块编号，$s$从 0 到 1，走完一圈回到原处。时刻$t$，编号$s$的小块在$\vb R(s,t)$。这时${\dd\vb l=\pdv{\vb R}s\dd s}$，环量是

$$
\Gamma=\int_0^1\vb v\cdot\pdv{\vb R}s\,\dd s .
$$

编号的范围不随时间变，求导可以移进积分号，这里把它当已知。固定$s$就是跟着小块走。$\vb v$的变化率是加速度$\vb a$，$\pdv{\vb R}t$是流速，所以

$$
\dv\Gamma t=\int_0^1\vb a\cdot\pdv{\vb R}s\,\dd s+\int_0^1\vb v\cdot\pdv{\vb v}s\,\dd s .
$$

第二个积分里是${\pdv{}s\bigl(\frac{v^2}2\bigr)}$。走完一圈，$v^2$回到原来的值，积分是零。

第一个积分是$\oint\vb a\cdot\dd\vb l$。只有重力时，${\Phi=gz}$。由:term[欧拉方程]{id="physics.continuum-mechanics.euler-equation"}，重力换成这个力，

$$
\vb a=-\frac1\rho\nabla p-\nabla\Phi=-\nabla(P+\Phi) .
$$

梯度沿闭曲线走一圈，积分也是零。
:::

读法：圈怎样漂、怎样扭都行，沿着它走一圈，加起来的数始终是那么多。

三个条件各有用处，少了哪一个，都可能冒出漩涡。没有黏性，力才只有压强的推力和外力。密度只由压强定，压强的推力绕一圈才白干。外力有势，外力绕一圈也白干。

证明里没有用到斯托克斯公式。所以圈里不必全是流体，圈套着一根桩子、一只机翼，环量照样不变。圈上每一处是流体就行。

顺便也有了证明里的一个中间结果，后面要用。

::anchor{id="thm-circulation-rate"}
**定理（环量变化的快慢）**　在惯性系里，设一个流体圈上，每千克流体受压强的推力、重力和另外的力$\vb f$，$\rho$、$\vb v$、$p$有连续的偏导数，$\vb f$连续。则${\dv\Gamma t=-\oint\frac{\dd p}\rho+\oint\vb f\cdot\dd\vb l}$，$\dd p$是沿圈走一小步压强的变化。

:::proof
**证明**：上面的证明里，${\dv\Gamma t=\oint\vb a\cdot\dd\vb l}$没有用到关于力的条件。代入${\vb a=-\frac1\rho\nabla p-\nabla(gz)+\vb f}$，中间一项绕一圈是零。
:::

读法：绕圈走一趟，每千克流体净得了多少推动，环量每秒就长多少。

### 涡管：不会断，也不会散

亥姆霍兹（Hermann von Helmholtz）比开尔文早。1858 年他就看出，没有黏性的水里，漩涡有三条脾气。他是一小块一小块地看出来的。开尔文 1869 年发表的定理，只用圈就把它们全推了出来。

::anchor{id="def-vortex-tube"}
某一时刻，在:term[涡量]{id="physics.continuum-mechanics.vorticity"}不是零的地方取一个小圈，让:term[涡线]{id="physics.continuum-mechanics.vortex-line"}都从圈里穿过去，不贴着圈面。这些涡线合成一根管子，叫作:term[涡管]{id="physics.continuum-mechanics.vortex-tube"}（vortex tube）。绕着管壁套一圈的环量，叫作涡管的强度。

读法：一捆涡线扎在一起。管子细到各处涡量差不多时，强度约是涡量乘截面积。

有了圈，三个问题可以一起答。从来没转过的水，会不会自己转起来？漩涡走远以后，里面还是原来那些水吗？管子会不会越走越弱，或者断成两截？

::anchor{id="thm-helmholtz"}
**定理（亥姆霍兹的三条，Helmholtz's theorems）**　条件同:term[开尔文环量定理]{id="physics.continuum-mechanics.kelvin-circulation-theorem"}：没有黏性，密度只由压强定，体积力有势。则（1）一团流体，某一刻处处没有涡量，以后也处处没有；（2）这一刻的涡管，以后一直是涡管，里面还是同样的流体；（3）涡管的强度，沿着管子处处一样，也不随时间变。

:::proof
**证明**：第一条。那团流体里，每个可以缩成一点的小流体圈，环量都是零。由开尔文环量定理，以后还是零。任取一点，绕它的小圈无论朝哪个方向摆，单位面积的环量都是零，涡量就是零。

第二条。在管壁上画小圈，不绕过管子。涡量贴着管壁，穿过小圈的通量是零，环量就是零。以后还是零，所以涡量仍然贴着那张由同样流体组成的壁。

第三条的前一半，只用到旋度的散度是零。拿一段管子的壁，加上两头的截面，围成一个闭曲面。涡量穿过闭曲面的总通量是零，壁上没有，两头就一样多。后一半，绕管的流体圈一直绕着管子，环量不变。
:::

读法：漩涡不是一个地方，是一团认得出的流体。这团流体走到哪里，漩涡跟到哪里。

第三条的前一半不需要三个条件。强度沿管子处处一样，管子就不能在流体中间忽然断掉。它常常伸到流体的边上，或者首尾相接，烟圈就是后一种。也有的涡线在里面一直绕下去，不闭合，也不断头。

再看拉长。一段细管，长$\ell$，截面积$A$，没有黏性，密度处处一样，外力只有重力。跟着流体走，体积$A\ell$不变，强度$\omega A$也不变。两样一除，$\frac\omega\ell$不变，又回到「拉长一倍，快一倍」。

龙卷风大致就是这笔账。雷暴底下，一大团空气本来慢慢地转，上升的气流把它往上抽，抽成又细又长的一根。

设一圈空气半径 3 公里，沿圈每秒走 1 米。缩到半径 50 米，周长只剩六十分之一。黏性不计，密度当作只由压强定，环量就不变，这一圈要每秒走 60 米。

这里略去了地面的摩擦，也没有说那慢慢的转动从哪里来。真的龙卷风，多半是高处的风比低处快，先有了横躺着的涡量，再被上升的气流抬得竖起来。

### 两条漩涡互相推着走

浴缸里的漩涡，芯子很细，:term[涡量]{id="physics.continuum-mechanics.vorticity"}几乎全挤在芯子里。把它想成一根直线。

::anchor{id="def-line-vortex"}
一根无限长的直:term[涡管]{id="physics.continuum-mechanics.vortex-tube"}，细到粗细可以不计，强度是$\Gamma$，叫作一条直涡旋（line vortex）。四周空旷，除它以外没有涡量，也没有别的流动时，离它$r$处的流速绕着它转，大小是${v=\frac\Gamma{2\pi r}}$。

读法：外面每个套着它的圈，环量都是$\Gamma$。圆周长$2\pi r$，除一下就是流速。这正是开头塞孔外面的那种水。

边界情况：${r\to0}$时流速没有上限。真的漩涡有一个粗细不是零的芯子，式子只管芯子外面。

它自己往哪边走？一条直涡旋四面一样，自己不推自己。旁边再放一条，就不一样了。

::anchor{id="thm-vortex-pair"}
**定理（两条直涡旋）**　设流体没有黏性，密度处处一样，外力有势，除了两条互相平行、强度都是$\Gamma$、相距$d$的直涡旋，没有别的流动。则每一条都以$\frac\Gamma{2\pi d}$的速率，垂直于两条的连线移动。转向相同，它们绕着正中间兜圈。转向相反，它们并排笔直往前走。

:::proof
**证明**：涡管里总是同样的流体，所以每一条跟着那里的水走。自己不推自己，那里的水只被另一条带着，速率是$\frac\Gamma{2\pi d}$。

设两条一左一右，左边一条逆时针转，它把右边的往上推。右边一条要是也逆时针，就把左边的往下推，两条兜圈。它要是顺时针，就把左边的也往上推，两条一起往上走。
:::

读法：转向相反的一对，隔得越近，走得越快。

这组方程在[泊松括号](lesson:physics.analytical-mechanics.poisson-brackets)第 1 题里当已知用过，来历就在这里。

墙边只有一条漩涡时，它会不会动？设它离一面平墙$h$远，和墙平行。没有黏性，密度处处一样，外力有势，也没有别的流动。水不能穿过墙，贴着墙的流速只能沿着墙。

办法是假装墙不在，在墙的另一侧$h$远处，放一条转向相反的镜像（image）。墙上每一点到两条一样远。两份流速垂直于墙的分量，大小相等，方向相反，抵消了，正合墙的要求。

所以墙边的漩涡，像有个伙伴在墙里和它并排。它贴着墙走，速率是${\frac\Gamma{2\pi\cdot2h}=\frac\Gamma{4\pi h}}$。

烟圈又怎样？把它竖着切一刀，切口上是转向相反的两条漩涡，互相推着往前走。这解释了烟圈为什么自己会飞。

圆圈的每一段都在推别的段，准确的速率要算一个难积分。这里只说结果。开尔文 1867 年给出，半径$R$、芯子半径$a$的细圈，芯子整块地转时，

$$
U\approx\frac\Gamma{4\pi R}\Bigl(\ln\frac{8R}a-\frac14\Bigr) .
$$

读法：强度一样时，圈越小走得越快。

液氦里的漩涡另有一条规矩，来自量子力学，见[量子涡旋](lesson:physics.condensed-matter.quantized-vortices)。

### 那么漩涡从哪里来

现在可以回答开头的问题。烟圈是一根首尾相接的:term[涡管]{id="physics.continuum-mechanics.vortex-tube"}。只要三个条件成立，它的强度不变，里面永远是同样的空气，管子不会断。开尔文设想的以太（ether）没有黏性，在那里圈就永远不坏。

可是反过来，三个条件都成立时，静止的水里也永远冒不出漩涡。世界上到处是漩涡，所以总有条件不成立。一条一条地看。

**黏性不能不计。** 一桶静水，圆桶忽然绕着自己的轴转起来。没有黏性，桶壁只能正对着水推，桶原地转，一点也推不着水。贴着桶壁画一个流体圈，环量一直是零，桶转一年，水还是不动。

真的水会跟着转起来，靠的是黏性。壁先拖住贴着它的一层，再一层层传进去。

桨划过水，勺子搅过茶，漩涡多半是从固体表面那一层冒出来的，见[纳维-斯托克斯方程](lesson:physics.continuum-mechanics.navier-stokes)。泰特的箱子怎样造出烟圈，留给第 7 题。

**密度不只由压强定。** 回到那个小球，这回左半边是热空气，右半边是冷空气。压强的合力仍然过球心，重心却偏到了右边。重力往下拽着右边，球就顺时针转起来。

换成式子，对${-\frac1\rho\nabla p}$取旋度。把$\frac1\rho$当作一个函数，[乘积求旋度](lesson:math.vector-calculus.vector-identities#thm-product-rules)分两项。一项是$\frac1\rho$乘梯度的旋度，等于零。剩下${-\nabla\frac1\rho\times\nabla p}$，而${\nabla\frac1\rho=-\frac1{\rho^2}\nabla\rho}$，所以

$$
\curl\Bigl(-\frac1\rho\nabla p\Bigr)=\frac1{\rho^2}\nabla\rho\times\nabla p .
$$

密度往哪边变大，和压强往哪边变大，两个方向不在一条线上，就冒出:term[涡量]{id="physics.continuum-mechanics.vorticity"}。1898 年，挪威的皮叶克尼斯（Vilhelm Bjerknes）把这一条用到大气和海洋上，后来的天气预报从这里起步。例 2 算一场海风。

**外力绕一圈不白干。** 炼钢厂浇铸时要搅钢水，又不便伸一根棍子进去。办法是在外面加一个转着的磁场。磁场在钢水里引起电流，再推着电流，钢水就跟着转。

这个力处处顺着一圈推，写不成${-\nabla\Phi}$。$\vb f$是每千克钢水受的这个力，环量每秒就长$\oint\vb f\cdot\dd\vb l$。

所以定理有两种用法。三个条件大致成立，它说漩涡从前是什么样。漩涡凭空冒了出来，它说该去找哪一条坏了。

## 几何图像

![两幅图并排，都是从上往下看，虚线圆上有四张小圆纸片，水逆时针流。左图是水桶里整块转的水：四张纸片上的橙色箭头都背着圆心，右边的朝右，上边的朝上，左边的朝左，下边的朝下。右图是塞孔外面的水：四张纸片上的箭头全朝右。](spin.svg)

纸片绕着同一个圆走，差别在箭头。左边的:term[涡量]{id="physics.continuum-mechanics.vorticity"}是$2\Omega$，右边是零。

![两个小球并排，四周各有八支蓝色箭头指着球心，下面的长，上面的短。左边的球处处一样浓，重心就在球心，橙色的重力箭头从球心往下。右边的球左半边淡、右半边浓，重心在球心右边，重力箭头从重心往下，下面写着「右半边重，顺时针拧起来」。](ball.svg)

压强的推力处处指着球心，合起来往上托，拧不动球。右边的球重心偏了，重力就和这股托力错开，成了一对。箭头长短、重心偏多少，都不按比例。

![左边一根矮胖的圆柱，高 90，半径 50，中间一支橙色的轴线朝上，正面画着一支转动的箭头。右边一根细高的圆柱，高 180，半径 35.4，轴线朝上，正面画着两支转动的箭头。中间写着「拉长一倍」。](tube.svg)

一段:term[涡管]{id="physics.continuum-mechanics.vortex-tube"}拉长一倍。截面积减半，半径是原来的$\frac1{\sqrt2}$，转一圈的时间也减半。两根管子的体积一样，按比例画。

![三幅图并排。左图两条漩涡都逆时针转，左边的往下走，右边的往上走，写着「转向相同，互相兜圈」。中图左边的逆时针，右边的顺时针，两条都往上走，写着「转向相反，并排往前走」。右图一面平墙，墙上方一条逆时针的漩涡往右走，墙下方用虚线画着一条顺时针的镜像。](pairs.svg)

从上往下看，漩涡垂直于纸面。橙色箭头是它被另一条推着走的方向。

## 例题

### 例 1　1962 年的浴缸

都说北半球的浴缸放水，漩涡是逆时针转的，因为地球在转。

1962 年，夏皮罗（Ascher Shapiro）在麻省理工学院认真做了一次。平底的圆桶，直径 6 英尺，约 1.8 米。正中一个小孔，直径$\frac38$英寸，不到 1 厘米。

水盖上塑料布，静放一整天，再悄悄拔掉塞子。二十分钟放完。

设放水以前，水相对于桶完全不动。贴着桶边的一圈水，最后流到塞孔的边上时，转一圈要几秒？往哪边转？

麻省理工学院在北纬$42.4^\circ$，地球自转的角速度取$7.29\times10^{-5}$弧度每秒。水的黏性不计。

**为什么想到这么做**：水的密度处处一样，外力只有重力，再不计黏性，三个条件就齐了。流体圈的环量不变。难处是这一圈水看上去不动，环量好像是零。

定理要在惯性系里用。从地球外面看，桶和水都跟着地球转，环量不是零。

**推导**：地球的转动，在当地竖直方向的一份是${\Omega'=\Omega\sin\lambda}$，[地球自转的效应](lesson:physics.newtonian-mechanics.earth-rotation#thm-earth-coriolis)那里分过。水平的一份，转轴躺在水面里，不穿过水平的圈，对环量没有贡献。整只桶跟着地面平移的速度处处一样，绕一圈积分是零。

所以在惯性系里，半径$R$的一圈水，环量是

$$
\Gamma=2\Omega'\cdot\pi R^2 .
$$

它流到半径$r$处，每秒转过$\Omega_1$弧度，环量是${2\pi r\cdot\Omega_1r}$。两样相等，

$$
\Omega_1=\Omega'\frac{R^2}{r^2} .
$$

桶边${R=36}$英寸，塞孔边${r=\frac3{16}}$英寸，前者是后者的 192 倍，平方是 36864。

$\Omega'$是${7.29\times10^{-5}\times\sin42.4^\circ\approx4.92\times10^{-5}}$弧度每秒，转一圈要 35.5 小时。塞孔边上转一圈的时间是

$$
\frac{35.5\times3600\,\text{秒}}{36864}\approx3.5\,\text{秒} .
$$

这是地面转动的三万多倍，减不减去地面自己的转动都一样。方向和地球从北极上空看的一样，逆时针。

夏皮罗在孔的上方放了一只小十字浮标。前十二到十五分钟，它一动不动。后来才慢慢转起来，最后每三到四秒转一圈，逆时针。1965 年，悉尼的五个人照样做，顺时针。

算的和量的对得上。不过这里没有计桶底的摩擦，也没有管孔口附近的水怎样往下拐。合得这么好，有几分运气。要紧的是量级：一天半才转一圈的水，收拢以后真能几秒一圈。

### 例 2　海风

晴天的下午，海边吹起从海上来的风。设陆上的空气比海上的热 10 度。热的一层从地面往上，直到气压是 900 百帕的地方，约一公里高。

取一个竖直的圈。贴着地面从海上走到陆上，气压一直是 1000 百帕。在陆上升到 900 百帕，沿着 900 百帕回到海上，再降下来。圈长 20 公里，高 1 公里。

它的环量每秒长多少？要是没有摩擦，静止的空气一小时后吹多快？

空气当作理想气体，${p=\rho R_sT}$，${R_s=287}$焦每千克每开。

**为什么想到这么做**：同一个气压下，陆上热、海上凉，密度不一样。三个条件坏了一个，环量会长出来。长多快，看$-\oint\frac{\dd p}\rho$。圈的上下两边沿着气压相等的线，那里${\dd p=0}$，只剩竖直的两边。

**推导**：${\frac1\rho=\frac{R_sT}p}$。陆上那边温度是$T_1$，气压从 1000 降到 900，

$$
-\int\frac{\dd p}\rho=-R_sT_1\int_{1000}^{900}\frac{\dd p}p=R_sT_1\ln\frac{1000}{900} .
$$

海上那边温度是$T_2$，气压从 900 升回 1000，得到${-R_sT_2\ln\frac{1000}{900}}$。合起来，

$$
\dv\Gamma t=R_s(T_1-T_2)\ln\frac{1000}{900}=287\times10\times0.1054\approx302\,\mathrm{m^2/s^2} .
$$

结果是正的，空气就顺着我们走的方向转起来。地面上由海吹向陆，在陆上升起，高处吹回海上。

圈长${2\times20+2\times1=42}$公里。沿圈平均，每秒加快${\frac{302}{42000}\approx0.0072}$米每秒。这一圈空气一小时里会挪开，这里当作温度的样子和圈都没有大变。3600 秒以后是${0.0072\times3600\approx26}$米每秒。

真的海风只有每秒几米。没有计入的，头一样是地面的摩擦。再有，凉空气涌到陆上，温差就小了。吹久了，地球的转动还会把它推歪。

这个算法不必解出每一处的风。陆上海上各有一只温度计，就知道风往哪边起。再知道热的一层有多高、圈有多长，就估得出起得有多急。夜里陆地比海凉，$T_1-T_2$变号，风就倒过来，从陆吹向海。

![竖直的剖面，左边是陆地，右边是海。三条虚线是气压相等的线，最下面 1000 百帕是平的，950 和 900 百帕左高右低。一个蓝色的圈，下边沿 1000 百帕，上边沿 900 百帕，左右两边竖直。箭头顺时针：陆上往上，高处往海上，海上往下，地面往陆上。陆上写着「热，轻」，海上写着「凉，重」。](sea-breeze.svg)

热空气胀得高，同样两个气压之间的一层，陆上比海上厚，所以上面的虚线斜着。斜的程度夸大了，左右和上下的比例也不一样。

## 常见误区

- 「水绕着中心转圈，就有:term[涡量]{id="physics.continuum-mechanics.vorticity"}。」涡量说的是小块自己转不转。塞孔外面的水兜着圈，小纸片的箭头却不变方向，那里涡量是零。
- 「涡量就是小块自转的角速度。」桶里的水每秒转$\Omega$弧度，涡量是$2\Omega$，差两倍。例 1 里，放水以前整桶水跟着地面转，从地球外面看，竖直的涡量是$2\Omega'$。要是把它当成转速，就会说地面不到 18 小时转一圈，其实要 35.5 小时。
- 「环量不变，说的是站在一个地方画的圈。」圈要跟着流体走。盯着塞孔上方固定的一个圈，外面带着转动的水不断收进来，那里的环量一直在变。
- 「在赤道上走几步，水的转向就会变。」肯尼亚的赤道边有人这样演给游客看。离赤道 20 米，跟着地球的那一份要 870 年才转一圈。盆里的转向是人给的：水往盆的一侧倒，或者端着盆转个身再放下。
