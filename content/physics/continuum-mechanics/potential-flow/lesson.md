---
id: physics.continuum-mechanics.potential-flow
title: |
  势流与达朗贝尔佯谬
goal: |
  会求球在理想流体里引起的流动，说明匀速时为什么没有阻力、加速时为什么变重，并算出气泡的音高。
prerequisites: [physics.continuum-mechanics.kelvin-circulation, math.pde.laplace-equation, math.vector-calculus.curvilinear-coordinates, physics.oscillations-waves.simple-harmonic-motion]
minutes: 117
summary: |
  理想流体从静止开始是势流：匀速没有阻力，加速时球多带半份水。
status: reviewed
---

## 这一节要回答的问题

在水底松开一个气泡。水托它的力，是它自己重量的八百多倍。照牛顿第二定律（Newton's second law），它该像炮弹一样窜上去，加速度有八百多个$g$。

没有人见过这样的气泡。算得准一点，一松手的加速度大约只有$2g$。

那一刻它还没有动起来，谈不上什么阻力。是谁拖住了它？

## 讲解

### 一池静水，推一下

泡在泳池里，张开手掌往前推一下。手前面的水往前让，手两旁的水往回绕，去填手后面空出来的地方。整池水都动了一点。

每一处的流速有三个分量，看上去要三个函数才记得下来。其实水原来不动，一个函数就够。

此刻在水里随便画一个圈。圈上的每一小块水，推手以前也在水里，也围成一个圈。那时水不动，绕圈的环量（circulation）是零。

把水当作[理想流体](lesson:physics.newtonian-mechanics.bernoulli#def-ideal-fluid)（ideal fluid）：没有黏性（viscosity），也压不缩。密度处处一样，外力只有重力。:term[开尔文环量定理]{id="physics.continuum-mechanics.kelvin-circulation-theorem"}（Kelvin's circulation theorem）说，[跟着流体走的圈，环量不变](lesson:physics.continuum-mechanics.kelvin-circulation#thm-kelvin)。所以此刻的环量还是零。

圈是随便画的。圈里套着手臂，套着一根柱子，也一样是零，因为那条定理不要求圈里全是水。

沿任何闭曲线走一圈都得零的场，一定是某个函数的梯度（gradient），见[保守场](lesson:math.vector-calculus.conservative-fields#thm-potential)（conservative field）。

::anchor{id="def-velocity-potential"}
某一时刻，在流体占着的整块区域里，流速都写得成一个函数的梯度，${\vb v=\nabla\varphi}$，就把$\varphi$叫作:term[速度势]{id="physics.continuum-mechanics.velocity-potential"}（velocity potential），这样的流动叫作:term[势流]{id="physics.continuum-mechanics.potential-flow"}（potential flow）。

读法：把$\varphi$想成一张地形图的高低。水处处朝着最陡的上坡方向流，坡越陡，流得越快。

为什么这样定义：三个函数换成了一个。$\varphi$整个加上一个只随时间变的数，流速不变，所以它的零点可以随意挑。有的书写${\vb v=-\nabla\varphi}$，差一个号。

反例和边界情况：

- 水桶里整块转着的水没有速度势。套着桶心走一圈，环量不是零。
- 塞孔外面兜圈的水，流速和离孔的远近成反比。每一小块地方都写得出$\varphi$，绕孔走一圈回来，$\varphi$却接不上。小块自己不打转，还不保证整块区域有速度势。

::anchor{id="thm-potential-exists"}
**定理（从静止开始的流动有速度势）**　在惯性系里，设流体没有黏性，密度处处一样，体积力只有重力，占着连成一片的区域，固体可以在里面动。$\vb v$、$p$有连续的偏导数，流速处处连续，质量守恒。整片流体在某一时刻都静止。则以后每一时刻都有速度势$\varphi$，而且${\lap\varphi=0}$。

:::proof
**证明**：上面已经说明${\vb v=\nabla\varphi}$。密度处处一样又质量守恒，就是[不可压缩流动](lesson:physics.continuum-mechanics.material-derivative#def-incompressible-flow)（incompressible flow），${\divg\vb v=0}$，代进去就是${\lap\varphi=0}$。
:::

读法：流体的运动方程本来不是线性的，很难解。从静止开始又不计黏性时，它变成了[拉普拉斯方程](lesson:math.pde.laplace-equation#def-laplace-equation)（Laplace's equation）。

### 水记得刚才的事吗

拉普拉斯方程里没有时间。那么水昨天怎样流、刚才怎样流，都到哪里去了？

水不能穿进固体，也不脱开它。贴着固体表面，水和固体沿法线方向的快慢一样。固体此刻怎样动，就给$\varphi$定好了边界上的条件。

::anchor{id="thm-no-memory"}
**定理（流动只由此刻的边界定）**　密度处处一样的流体，占着一个有界固体外面的全部空间，固体的表面分片光滑。流体有:term[速度势]{id="physics.continuum-mechanics.velocity-potential"}$\varphi$，它和流速连到固体表面都连续。离固体很远，距离是$r$时，$\varphi$和流速分别不超过某个常数除以$r$、除以$r^2$。则固体表面每一点流速的法向分量给定以后，流速只有一种。

:::proof
**证明**：设有两种，速度势相差$\psi$。它满足${\lap\psi=0}$，在固体表面上$\nabla\psi$没有法向分量。

由[乘积求散度](lesson:math.vector-calculus.vector-identities#thm-product-rules)的规则，${\divg(\psi\nabla\psi)=\lvert\nabla\psi\rvert^2}$。在固体和一个半径$r$的大球面之间积分，用散度定理（divergence theorem）。固体表面上没有贡献，只剩大球面：

$$
\iiint\lvert\nabla\psi\rvert^2\,\dd V=\oint_{\text{大球面}}\psi\,\nabla\psi\cdot\dd\vb a .
$$

右边的被积函数不超过常数除以$r^3$，球面的面积是$4\pi r^2$。${r\to\infty}$时右边趋于零，左边就是零。所以${\nabla\psi=\vb0}$，两种流速处处相同。
:::

读法：要知道水此刻怎样流，看固体此刻在哪里、怎样动就够了，不用去翻它的旧账。

边界情况：

- 有水面时，水面的高低也是边界，它自己会一起一伏地变。水波记得从前的事，见[水波的快慢](lesson:physics.continuum-mechanics.water-waves#thm-water-dispersion)。
- 真的水能压缩一点，远处的水要等声音传到才知道固体动了。固体比声音慢得多、又看得不太远时，这一点延迟可以略去。

### 刚打开的阀门

球一加速，四周每一处的流速都随时间变，那时的压强要先会算。先拿一根直管子练手，再去看球。

坝底有一根放水管，水面比管口高 20 米，管口装着阀门。照[伯努利方程](lesson:physics.newtonian-mechanics.bernoulli#thm-bernoulli)（Bernoulli's equation），水冲出来约每秒 20 米。

可是刚拧开的那一瞬间，管里的水还停着。这一刻，伯努利方程错得离谱。它要求流动不随时间变，这里正好不满足。

把随时间变的一份补上。没有黏性、密度处处一样时，[涡量那一节](lesson:physics.continuum-mechanics.kelvin-circulation#thm-vorticity-equation)的证明把:term[欧拉方程]{id="physics.continuum-mechanics.euler-equation"}（Euler equation）写成过

$$
\pdv{\vb v}t-\vb v\times\boldsymbol\omega=-\nabla\Bigl(\frac{v^2}2+\frac p\rho+gz\Bigr) .
$$

$\boldsymbol\omega$是:term[涡量]{id="physics.continuum-mechanics.vorticity"}（vorticity），也就是流速的旋度（curl）。流速是梯度时，旋度是零，左边第二项没有了。第一项里，先对时间求导还是先求梯度，结果一样：${\pdv{\vb v}t=\nabla\pdv\varphi t}$。

所有的项都成了梯度，可以并在一起。

::anchor{id="thm-unsteady-bernoulli"}
**定理（不定常的伯努利方程，unsteady Bernoulli equation）**　在惯性系里，设流体没有黏性，密度处处一样，体积力只有重力，占着连成一片的区域，有:term[速度势]{id="physics.continuum-mechanics.velocity-potential"}$\varphi$，$\varphi$的二阶偏导数连续，$p$的偏导数连续，$z$是高度。则同一时刻，${\pdv\varphi t+\frac12v^2+\frac p\rho+gz}$处处相等。这个数可以随时间变。

:::proof
**证明**：上面的方程成了${\nabla\bigl(\pdv\varphi t+\frac12v^2+\frac p\rho+gz\bigr)=\vb0}$。区域连成一片，梯度处处是零，括号里的数在同一时刻就处处相等。
:::

读法：第一项记的是水正在加速。要让一段水加速，后面的压强就得比前面高，这一份差价写在$\pdv\varphi t$里。

拿一段直的水平管子看。管里的水处处以$v(t)$沿$x$方向流，${\varphi=vx}$。隔着长度$L$的两处，流速和高度都一样，第一项相差$L\dv vt$。所以

$$
p_{\text{后}}-p_{\text{前}}=\rho L\dv vt .
$$

这就是牛顿第二定律：每平方米截面的水柱，质量是$\rho L$，压强差推着它加速。[刹车的车厢](lesson:physics.continuum-mechanics.momentum-flux)里那 30 帕，也是这样来的。

边界情况有两种：

- 流动不随时间变，第一项是零。剩下的三项处处相等，隔着流线（streamline）也能比，比只沿一条流线的说法强。
- 能比的是同一时刻的两处。今天的这一处和昨天的那一处，右边的数可以不同。

坝底的那根管子，几秒以后才流得足，见例 1。

### 水绕过一颗球

现在求一个真的流动。球不动，水从左边很远的地方以$U$匀速流过来。

取球坐标（spherical coordinates），原点在球心，$\theta$从水流去的方向量起。没有球的时候，${\varphi=Ux=Ur\cos\theta}$。球挤开了水，要给它添一点东西。

匀速的来流会穿过球面，沿半径往外的快慢是$U\cos\theta$。添的东西要把它处处抵消，所以先试同样的角度，连来流一起写成${\varphi=f(r)\cos\theta}$。代进[球坐标的拉普拉斯算子](lesson:math.vector-calculus.curvilinear-coordinates#thm-curvilinear-laplacian)（Laplacian），$\cos\theta$约掉，剩下

$$
\dv{}r\Bigl(r^2\dv fr\Bigr)-2f=0 .
$$

试$r$的幂次，${f=r}$和${f=\frac1{r^2}}$都行。合起来是${f=Ar+\frac B{r^2}}$。远处要像$Ur$，所以${A=U}$。

水不能穿进球面，${r=a}$处${f'=0}$。这就是${U-\frac{2B}{a^3}=0}$，${B=\frac12Ua^3}$。这个二分之一就是从「水不穿进球」来的，后面还会再见到它。

::anchor{id="thm-sphere-flow"}
**定理（绕过球的:term[势流]{id="physics.continuum-mechanics.potential-flow"}）**　半径$a$的球不动，四周空旷。没有黏性、密度处处一样的流体有:term[速度势]{id="physics.continuum-mechanics.velocity-potential"}，在远处以$U$匀速流动，减去这一份，剩下的速度势和流速照$\frac1r$、$\frac1{r^2}$或更快地减小。则${\varphi=U\Bigl(r+\frac{a^3}{2r^2}\Bigr)\cos\theta}$，$\theta$从流去的方向量起，加一个常数不计。球面上的水贴着球面流，快慢是$\frac32U\sin\theta$。

:::proof
**证明**：上面已经验过，它满足拉普拉斯方程、远处的条件和球面上的条件。减去匀速的一份$Ur\cos\theta$，剩下的在远处像$\frac1{r^2}$，由「流动只由此刻的边界定」，没有第二种。

球面上${f(a)=\frac32Ua}$。沿$\theta$方向的流速是${\frac1a\pdv\varphi\theta=-\frac32U\sin\theta}$，大小就是定理里的数。
:::

读法：正前、正后两点，水停住不动。腰上最快，是远处的一倍半。

换成一根横在水里的长圆柱，同样的算法给出${\varphi=U\bigl(s+\frac{a^2}s\bigr)\cos\theta}$，$s$是离轴的距离。腰上是$2U$，[超流](lesson:physics.condensed-matter.superfluidity)第 5 题当已知用过。圆柱只让水从上下两边过，球四面都让得开，所以球腰上慢一些。

再换到水里站着看：水本来不动，球以$U$往前走。这等于给刚才的一切都减去来流的速度。减掉匀速的一份$Ur\cos\theta$，只留下球搅动的部分，${\varphi=\frac{Ua^3}{2r^2}\cos\theta}$。

刚才的$\theta$从来流的去向量起。球往前走的方向正和它相反，改从球往前走的方向量，$\theta$就换成${180^\circ-\theta}$，$\cos\theta$变号：

$$
\varphi=-\frac{Ua^3}{2r^2}\cos\theta .
$$

球正前方贴着球面的水，和球一样快地往前走。球腰上的水反倒往后退，快慢是$\frac U2$。这就是手掌推水时看见的：前面让，两旁往回绕。流速照距离的三次方减小，隔开几个球宽就几乎不动了。

### 达朗贝尔的怪事

水推球的力有多大？球不动，流动也不随时间变，压强就由流速定。

重力的那一份先放开，它和静水里一样，只给出浮力（buoyancy）。剩下的压强只看流速的大小，也就是只看$\sin\theta$。把$\theta$换成${180^\circ-\theta}$，$\sin\theta$不变。

所以球的前半边和后半边，压强一一相等。前面的水往后推多少，后面的水就往前推多少。加起来，力是零。

河水推不动桥墩？谁都知道不对。

1768 年，达朗贝尔（Jean le Rond d'Alembert）对前后对称的物体得到了这个结果。他写道，这是「一个奇怪的佯谬，我留给后来的几何学家去解开」。（[圆柱的一份](lesson:math.complex-analysis.holomorphic)在柯西-黎曼方程那一节第 7 题。）

会不会只是对称碰巧抵消了？换一条鱼、一只鞋，前后一点也不对称呢？

1846 年，圣维南（Adhémar Barré de Saint-Venant）换了一条路。他不去算压强，只问一句：推物体的人出的力气，变成了什么？

::anchor{id="thm-dalembert"}
**定理（:term[达朗贝尔佯谬]{id="physics.continuum-mechanics.dalemberts-paradox"}，d'Alembert's paradox）**　流体没有黏性，密度处处一样，原来静止，四周空旷，流速往远处至少照距离的平方减小。一个有界的固体，不管什么形状，在里面只平动、不转动，流体贴着它不脱开，一直有:term[速度势]{id="physics.continuum-mechanics.velocity-potential"}。除去静水的浮力，固体以不变的速度走时，流体对它没有阻力，也就是说，力沿运动方向的分量是零。

:::proof
**证明思路**：流速照距离的平方减小，速度势减去一个常数，就照距离减小。所以「流动只由此刻的边界定」用得上，水怎样流，只看固体此刻的速度。

速度不变，水流的样子就跟着固体走，形状一点不变。所以水的动能$T$也不变。流速往远处减小得够快，$T$是有限的。

固体每秒对水做的功，等于水的动能每秒的增加。没有黏性，密度也不变，力气没有别的去处。能量也没有从远处溜走：在很远的大球面上，压强的扰动和流速都至少照距离的平方减小。两样相乘，再乘上面积，趋于零。

$T$不变，所以固体每秒对水做的功是零。这个功等于固体推水的力沿速度的分量，乘上速率。速率不是零，这个分量就是零。
:::

读法：阻力是要花力气的。匀速走的时候，水的动能不增不减，也没有变成热，没有人收走这份力气，就没有阻力。

所以毛病不在算错，也不在形状。四周空旷、没有黏性、又贴着不脱开的水里，匀速走就该一点阻力也没有。真的水里有阻力，一定是条件坏了。

坏在哪里？有水面时，船一路造出波浪，力气给了波浪，见[船后面的尾迹](lesson:physics.continuum-mechanics.ship-wakes)。深水里没有波浪，坏的就是「没有黏性」和「不脱开」。水的黏性很小，为什么一点点就能翻盘，要等[边界层](lesson:physics.continuum-mechanics.boundary-layers)那一节才答得了，那一节还没有写。

横着的力，这个论证一句也没有说。它留给第 8 题。

### 一加速，就变重

匀速不用出力，起步呢？

推一辆没有摩擦的购物车，匀速走不费力，起步要费力。水也一样：球从不动到动起来，四周的水也得从不动到动起来。那份动能要有人给。

先算球以$U$走的时候，水有多少动能。和上面的证明一样，${\lvert\nabla\varphi\rvert^2=\divg(\varphi\nabla\varphi)}$，积分全落到边界上，很远的大球面没有贡献，只剩球面。

散度定理要的是从水里往外指的方向。水在球的外面，从水里往外走，就是走进球里，朝着球心。那是$r$减小的方向，$\varphi$沿它的变化率是$-\pdv\varphi r$，负号就从这里来：

$$
T=\frac\rho2\iiint\lvert\nabla\varphi\rvert^2\,\dd V=-\frac\rho2\oint_{r=a}\varphi\,\pdv\varphi r\,\dd A .
$$

球面上${\varphi=-\frac12Ua\cos\theta}$，${\pdv\varphi r=U\cos\theta}$。$\cos^2\theta$在球面上的平均值是$\frac13$，面积是$4\pi a^2$，所以

$$
T=\frac\rho2\cdot\frac12U^2a\cdot\frac{4\pi a^2}3=\frac12\Bigl(\frac12\rho\cdot\frac{4\pi}3a^3\Bigr)U^2 .
$$

括号外面的样子，和一个物体的动能$\frac12mU^2$一样。括号里就是水冒充的那份质量。

::anchor{id="def-added-mass"}
没有黏性、密度处处一样的流体，原来静止，四周空旷。固体沿一个方向平动，速率是$U$，流体只由它带动，动能写成${T=\frac12m'U^2}$。$m'$叫作这个固体沿这个方向的:term[附加质量]{id="physics.continuum-mechanics.added-mass"}（added mass）。

读法：固体动起来时，好像身上多背了$m'$的质量。

为什么写得成这样：速率加倍，处处的流速都加倍，动能变成四倍。所以$m'$和$U$无关，只看固体的形状、大小、朝向和流体的密度。

边界情况：

- 薄板几乎不排开水。正对着水推，$m'$照样不小。侧着像刀一样切过去，板薄到没有厚度时，$m'$是零。
- 它只添惯性，不添重量。不动的球称起来，一点也不多。

::anchor{id="thm-added-mass"}
**定理（球的附加质量）**　条件同上，固体是一颗球。它的附加质量是${m'=\frac12\rho V}$，$V$是球的体积，也就是排开流体质量的一半。球沿一条直线走，速度$U(t)$随时间变时，除去静水的浮力，流体给球的力是$-m'\dv Ut$。

:::proof
**证明**：前一半上面已经算出。球推水的力是$F$，每秒做功$FU$，等于水的动能每秒的增加：

$$
FU=\dv{}t\Bigl(\frac12m'U^2\Bigr)=m'U\dv Ut .
$$

${U\ne0}$时，${F=m'\dv Ut}$。水给球的力和它相反。${U=0}$的一刻，由连续性，式子照样成立。

绕着运动的方向转一转，球和水流都不变，所以没有横着的力。
:::

读法：球要带动的，除了自己，还有半个球那么多的水。圆柱横着走，用同样的算法，要带的是整整一份排开的水。

压强的账也对得上。球刚起步、${U=0}$的一刻，不定常的伯努利方程里只剩第一项，压强多出$-\rho\pdv\varphi t$。球面上它是${\frac12\rho a\dv Ut\cos\theta}$，前面高，后面低。水就这样顶着球，不让它快起来。

前后加起来，水往后顶的力是

$$
\frac12\rho a\dv Ut\cdot\frac{4\pi a^2}3=\frac12\rho V\dv Ut ,
$$

和动能算的一样。

回到开头的气泡。设它的体积是$V$，水的密度是$\rho$，空气的重量不到水的八百分之一。

- 推着它走的是[浮力](lesson:physics.newtonian-mechanics.buoyancy#thm-archimedes)，约$\rho Vg$。
- 被推动的几乎全是水，$\frac12\rho V$。

两样一除，加速度约是$2g$。八百多倍的力，推的是四百多倍的惯性。

[兰姆移位](lesson:physics.quantum-field-theory.lamb-shift)那一节第 7 题把「一半」当已知用过。[布朗运动](lesson:physics.thermal-physics.brownian-motion)那一节说，小球一加速，就得带着周围的水一起加速。来历都在这里。

这个$2g$管不了多久。几毫米的气泡，最后每秒升二三十厘米。照$2g$加速，百分之一秒多一点就到了这个速度，从那以后阻力说了算。

这件事早就有人碰到过。1786 年，迪比阿（Pierre Du Buat）在水里摆木球。折算下来，跟着动的水大约是半个球那么多，见[阻尼振动](lesson:physics.oscillations-waves.damped-oscillations)第 1 题。

### 会呼吸的气泡

水龙头关不紧，一滴一滴地漏进盆里，「叮」地一响。响的是什么？

水滴砸出一个坑，坑合拢时常常在水下关住一个小气泡。气泡被挤得小一点，里面的空气就往外顶，顶过了头，又被水压回来。它一胀一缩，像在呼吸。

水是重物，空气是弹簧。1933 年，明纳特（Marcel Minnaert）算出了它的音高。

先算重物。气泡的半径是$R(t)$，外面的水只沿半径方向动。每一层球面上流过的水一样多，所以离中心$r$处的流速是${\frac{R^2}{r^2}\dv Rt}$。

它是一个梯度，${\varphi=-\frac{R^2}r\dv Rt}$。水的动能是

$$
T=\frac\rho2\int_R^\infty\Bigl(\frac{R^2}{r^2}\dv Rt\Bigr)^2 4\pi r^2\,\dd r=2\pi\rho R^3\Bigl(\dv Rt\Bigr)^2 .
$$

写成$\frac12M\bigl(\dv Rt\bigr)^2$，就是${M=4\pi\rho R^3}$，等于三个气泡那么多的水。

再算弹簧。空气压缩得快，来不及和水换热，这叫:term[绝热过程]{id="physics.thermal-physics.adiabatic-process"}（adiabatic process）。[这时$pV^\gamma$不变](lesson:physics.thermal-physics.adiabatic-processes#thm-adiabatic)，这里当已知用。$\gamma$是空气的:term[比热容比]{id="physics.thermal-physics.heat-capacity-ratio"}（heat capacity ratio），取$1.4$。

::anchor{id="thm-bubble-pitch"}
**定理（气泡的音高，Minnaert frequency）**　水没有黏性，压不缩，四周空旷，远处的压强是$p_0$，气泡附近的高低差不计。气泡一直是球形，平衡时半径$R_0$。泡里气体的压强处处一样，$pV^\gamma$不变，重量不计，:term[表面张力]{id="physics.continuum-mechanics.surface-tension"}（surface tension）不计。起伏远小于$R_0$时，半径近似做简谐运动，频率是${f=\frac1{2\pi R_0}\sqrt{\frac{3\gamma p_0}\rho}}$。

:::proof
**证明**：设${R=R_0+x}$，$x$很小。体积正比于$R^3$，所以泡里的压强正比于$R^{-3\gamma}$，

$$
p\approx p_0\Bigl(1-\frac{3\gamma x}{R_0}\Bigr) .
$$

泡里的空气推水，每秒做的功是$4\pi R^2p\dv Rt$。

水压不缩，泡胀出多少体积，外面每一层水就让出多少体积，最远的一层也一样。那一层顶着压强$p_0$往外让，每秒付出$p_0$乘这份体积，就是$4\pi R^2p_0\dv Rt$。两样之差就是水的动能每秒的增加：

$$
\dv T t=4\pi R^2(p-p_0)\dv Rt .
$$

只留$x$的头一阶，${T\approx\frac12M_0\bigl(\dv xt\bigr)^2}$，${M_0=4\pi\rho R_0^3}$。两边约掉$\dv xt$，

$$
M_0\dv{^2x}{t^2}=-12\pi\gamma p_0R_0\,x .
$$

这是[线性回复力](lesson:physics.oscillations-waves.simple-harmonic-motion#thm-shm-solution)下的简谐运动（simple harmonic motion）。角频率的平方是${\frac{12\pi\gamma p_0R_0}{4\pi\rho R_0^3}=\frac{3\gamma p_0}{\rho R_0^2}}$，除以$2\pi$就是频率。
:::

读法：泡越大，音越低，正好成反比。水越深，压强越大，音越高。

三样东西略去了，各在什么时候可以略：

- 表面张力让泡里的压强多出一点。半径 1 毫米时约多 150 帕，是一个大气压的千分之一多。半径小到百分之一毫米，就多出一成多，不能略。
- 泡很小、振得慢时，热来得及跑进跑出，$\gamma$就该换成 1，音低约 15%。1 毫米左右的泡，更接近不换热的一头。
- 水压得缩一点，声音才传得出来，这几乎不改音高。声音带走力气，漏进水里的热也带走力气，泡响几十下以后就静下来。水的黏性带走的更少，1 毫米的泡不用管。

泡里要是一点空气也没有，就没有弹簧顶着，它会一路塌到底，见第 5 题。

### 什么时候可以信它

这些图样，真的水照不照办？分三种情形。

- **刚起步。** 球从静止开始，走过的路远小于自己的半径时，水还没有脱开，图样几乎就是对的。开头的气泡、松手的球都在这一刻。
- **小幅来回。** 摆一下就回头，每次走的路比球小得多，黏性又小，也近似成立。只是贴着球面有一薄层水被黏性拖住，:term[附加质量]{id="physics.continuum-mechanics.added-mass"}会比一半多一些。
- **一直往前走。** 球后面的水脱开了，搅成一片尾流。前半边还大致照图样，后半边完全不是，阻力就从这里来。

气泡一胀一缩，水只往外、往里走，没有一处要绕过背后，所以第三种毛病它没有。

## 几何图像

![两幅图并排，圆代表球。左图站在球上看：八条蓝色的流线从左到右，上下对称，左右也对称，贴近球的几条挤在一起绕过去。左边一支橙色箭头标着 U，球的上方一支长一半的橙色箭头标着 1.5U。右图站在水里看：球心一支橙色箭头往右，标着 U。球的上下各有三个蓝色的圈，从球面的右边出去，绕到左边回来，外面两圈离球最远处的箭头朝左。](sphere.svg)

球是同一颗，水也是同一池，差别只在站在哪里看。左图里，流线在腰上最挤，那里最快。左右对称，所以前后的压强一样。

右图里，每一处的流速等于左图的减去远处的$U$，再把左右翻过来。水从球前面出去，绕回球后面。

![左图是一个圆形的气泡，里面写着空气，四周有两圈蓝色箭头朝外，里圈八支长，外圈八支短，外圈离中心的距离是里圈的两倍。右图一面竖直的墙，连着一根橙色的弹簧，弹簧另一头是一个方块。弹簧上写着「泡里的空气」，方块上写着「四周的水」。](bubble.svg)

气泡唱歌时，动的是水，出力的是空气。左图箭头的长短按流速画，离得远一倍，只剩四分之一。右图是同一件事的另一种画法。

## 例题

### 例 1　坝底的水，几秒才流足

水库的水面比放水管高 20 米。水平的管子穿过坝底，长 20 米，管径比长度小得多，粗细一样，出口装着阀门。阀门忽然全开。

出口的水要几秒才到最后快慢的九成？刚打开的那一刻，管子正中的压强比大气压高多少？$g$取$9.8$米每二次方秒，水的黏性不计。

**为什么想到这么做**：水原来不动，没有黏性，整池水有:term[速度势]{id="physics.continuum-mechanics.velocity-potential"}。流速在变，要用不定常的那一种伯努利方程，在同一时刻比两个地方。一处取水库的水面，一处取管子的出口，两处都是大气压。

**推导**：水库很宽，水面几乎不动，水面附近的$\varphi$取作零。管口外面收进来的水，只在管口附近一两个管粗的地方流得快，它占的长度和 20 米比不计。所以进口处${\varphi\approx0}$，沿管子走到$s$处，${\varphi=vs}$。

出口在${s=L}$。比较水面和出口，

$$
gh=L\dv vt+\frac12v^2 .
$$

最后$v$不再变，${V=\sqrt{2gh}=\sqrt{2\times9.8\times20}\approx19.8}$米每秒。方程就成了${\dv vt=\frac{V^2-v^2}{2L}}$。从零积到$v$，

$$
t=2L\int_0^v\frac{\dd v'}{V^2-v'^2}=\frac LV\ln\frac{V+v}{V-v} .
$$

${v=0.9V}$时对数是${\ln19\approx2.94}$，${t=\frac{20}{19.8}\times2.94\approx3.0}$秒。

刚打开时${v=0}$，${\dv vt=\frac{gh}L=9.8}$米每二次方秒。管子正中${s=\frac L2}$，那里比大气压多出的压强$p$满足

$$
\frac p\rho=gh-\frac L2\dv vt=\frac{gh}2 .
$$

${p=\frac12\times1000\times9.8\times20=9.8\times10^4}$帕，约一个大气压。

阀门关着的时候，管里处处比大气压高两个大气压。一打开，出口立刻降到零，进口还是两个，中间一路斜下来，正好推着整管的水一起加速。

三秒里流出的水，比一打开就流足要少。真的管壁有摩擦，最后也到不了每秒 20 米。管子越长越细，这个模型差得越多。

### 例 2　一滴水，叮

一滴水落进盆里，关住了一个半径 1 毫米的气泡。它响在什么音高上？

2018 年，剑桥的一组人发表了他们用高速摄像机拍的水滴。水滴落进水箱，关住一个气泡。他们从录像估出气泡的大小，算得$7.9$千赫，话筒录到的是$8.6$千赫。

这一个气泡大约多大？大气压取$1.01\times10^5$帕，水的密度取$1000$千克每立方米。

**为什么想到这么做**：气泡只有一两毫米，声音在水里的波长有几十厘米。气泡附近的水，当得成压不缩的。半径 1 毫米时，:term[表面张力]{id="physics.continuum-mechanics.surface-tension"}也可以略去。气泡的音高那条定理用得上。

**推导**：先算根号，

$$
\sqrt{\frac{3\gamma p_0}\rho}=\sqrt{\frac{3\times1.4\times1.01\times10^5}{1000}}\approx20.6\,\text{米每秒} .
$$

半径 1 毫米时，${f=\frac{20.6}{2\pi\times10^{-3}}\approx3.3\times10^3}$赫。钢琴最高的一个音约$4.2$千赫，它就低一点，难怪听着是「叮」。

反过来，$8.6$千赫对应的半径是${\frac{20.6}{2\pi\times8600}\approx3.8\times10^{-4}}$米，约$0.38$毫米。照录像估的$7.9$千赫，是$0.42$毫米。算的和录的差不到一成。

这一成从哪里来，他们自己列了三条。气泡不是正圆，它离水面和箱子很近，从平面的录像估立体的大小也有误差。

拿手机装一个看频谱的软件，凑近滴水的盆，就能反过来读出泡有多大。剑桥的人还说，往水里加一点洗洁精，水面张力变了，关不住气泡，叮声就没有了。

## 常见误区

- 「:term[达朗贝尔佯谬]{id="physics.continuum-mechanics.dalemberts-paradox"}说没有阻力，:term[附加质量]{id="physics.continuum-mechanics.added-mass"}又说水顶着球，两样矛盾。」一个说匀速，一个说加速。没有摩擦的购物车，匀速推不费力，起步要费力，两句话都对。
- 「附加质量是粘在球上、跟着球走的半个球的水。」没有哪一团水是粘着的。贴着球前面的水和球一样快，腰上的往后退，远处的只动一点点。把所有的水的动能加起来，正好等于半个球的水跟着走。
- 「水的黏性很小，所以阻力也该差不多是零。」黏性很小，不等于没有它也一样。真的球后面水会脱开，压强补不回来，阻力大得很。
- 「不定常的伯努利方程，可以拿来比同一处的前后两刻。」它说的是同一刻的两处相等。那个相等的数，自己可以随时间变。
