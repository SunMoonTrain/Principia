---
id: physics.general-relativity.perihelion-precession
title: |
  水星近日点的进动
goal: |
  会用微扰法求史瓦西时空中轨道近日点的进动，并算出水星每世纪的进动角。
prerequisites: [physics.general-relativity.schwarzschild-orbits, physics.newtonian-mechanics.kepler-orbits]
minutes: 95
summary: |
  弱场里绕球形天体的椭圆轨道，每圈往前转$\frac{6\pi GM}{c^2a(1-e^2)}$。
status: reviewed
---

## 这一节要回答的问题

水星绕着太阳走一个椭圆。这个椭圆自己也在慢慢地转：离太阳最近的那一点，每过一圈就往前挪一点点。

把知道的原因全部扣掉，每一百年还多转$43$角秒。一角秒是一度的$\frac1{3600}$。一根一米长的横杆，横着摆在$4.8$千米外，张的就是这么大的角。

十九世纪的天文学家为它找过一颗新行星，没有找到。这么小的零头，为什么没有人敢放过？它又从哪里来？

## 讲解

### 照牛顿，椭圆不转

先只看太阳和一颗行星，照牛顿引力来算。[轨道方程](lesson:physics.newtonian-mechanics.kepler-orbits#thm-orbit-equation)把${u=\frac1r}$看成角度$\varphi$的函数。写成每千克的，就是

$$
\dv{^2u}{\varphi^2}+u=\frac{GM}{\ell^2} .
$$

$\ell$是行星每千克的角动量（angular momentum）。右边是常数。$\varphi$从近日点（perihelion）量起，解就是

$$
u=\frac{GM}{\ell^2}\,(1+e\cos\varphi) ,
$$

$e$是偏心率（eccentricity）。余弦每过$2\pi$重复一次。所以行星正好转一圈，$r$也正好来回一次。近日点永远在同一个方向上，椭圆不转。

这不是理所当然的。$r$来回一次要转过多少角，和一圈是$2\pi$，本来是两件事。在平方反比（inverse-square）的引力里，它们恰好相等。

把$GM$换大换小，右边仍是常数，椭圆照样不转。要是力随距离的变化稍微偏离平方反比，右边就会跟着$u$变。这时椭圆一般就转起来。

::anchor{id="def-apsidal-precession"}
一个小物体在天体外面，受它的引力走一条有界的轨道，$r$在最小值和最大值之间来回变化。角度$\varphi$对着远处不动的恒星来量，顺着物体转的方向算正。从一次经过近心点（pericenter）到下一次，$\varphi$转过的角记作${2\pi+\Delta\varphi}$。${\Delta\varphi\ne0}$时，近心点的方向一圈圈地挪，这叫作:term[轨道进动]{id="physics.general-relativity.apsidal-precession"}（apsidal precession），$\Delta\varphi$是每圈进动的角。

轨道绕着太阳时，它又叫近日点进动（perihelion precession）。

读法：从最近的地方出发，再回到最近的地方，物体转过的不是正好一整圈。

为什么这样定义：只比两次近心点的方向，中间走得像不像椭圆，不必去管。一圈里走样的那一点点，下一圈照样重来，积不起来。方向上的一点点却一圈圈往上加。

边界情况：

- 圆轨道的$r$不变，没有近心点，谈不上进动。
- 往后退的，$\Delta\varphi$是负的，也叫进动。
- 弹簧那样正比于距离的拉力，不在定义里。它走出的也是椭圆，力心在正中间，一圈里有两个最近的点。照上面的式子去套，${\Delta\varphi=-\pi}$，可是路是闭合的，椭圆并没有转。
- 两颗差不多重的星互相绕，就看一颗相对另一颗的轨道，别的照旧。

陀螺也有:term[进动]{id="physics.newtonian-mechanics.precession"}（precession），那是自转轴绕着另一根直线转。这里转的是椭圆的长轴，一直留在轨道平面里，和行星自转不自转没有关系。两件事只是同名。

### 五千六百角秒的账

真的太阳系里不止一颗行星。1947 年，克莱门斯（Gerald Clemence）把水星近日点的账重新算过一遍。下面是他的数，单位是角秒，都按一百年算，取到一位小数。

| 项目 | 每世纪的角秒 |
| --- | --- |
| 观测到的，从春分点量起 | $5599.7$ |
| 春分点自己在挪 | $5025.6$ |
| 金星的牵引 | $277.9$ |
| 木星的牵引 | $153.6$ |
| 地球的牵引 | $90.0$ |
| 别的行星，加上太阳的扁 | $10.1$ |
| 剩下 | $42.6$ |

每一行各自取到一位小数，照表相减会差$0.1$。

最大的一项和水星无关。天文学家量方向，习惯从春分点（vernal equinox）量起。它是春分那天太阳所在的方向，由地球的自转轴定。地球的轴像陀螺那样慢慢转，春分点就跟着挪，这是量角的起点自己在动。

扣掉它，才是近日点对着远处恒星真的转过的角，每世纪约$574$角秒。所以「$5600$角秒」和「五百多角秒」说的是两件事，差在从哪里量起。

$574$角秒里，约$532$角秒是别的行星拉出来的。它们的引力加上去，水星受的合力不再是平方反比，椭圆就转。这一份全照牛顿力学算，十九世纪的人花了几十年才算准。

最后剩下$42.6$角秒，误差不到$1$角秒。它不在牛顿的账上。

### 为什么没有人敢放过

因为当时量得比它准得多。水星每世纪有十三四次从太阳前面走过，叫作凌日（transit）。粗算一下，近日点差了$43$角秒，凌日的时刻就会挪动两分钟上下。走进、走出日面的时刻，当时认得到十秒上下（暂找不到来源）。

它又一直往同一个方向积累。观测的误差有正有负，不会这样。

1859 年，勒维耶（Urbain Le Verrier）查了一百五十年的凌日记录，头一个报出这个差别，说是每世纪$38$角秒。他猜水星里面还有没见过的行星。1882 年，纽康（Simon Newcomb）重新算过，改成$43$角秒。

勒维耶刚发表，就有一位乡村医生来信，说看见过一个黑点从太阳前面走过。那颗行星连名字都起好了，叫火神星（Vulcan）。以后几十年，许多人在日全食时去找，没有一次发现站得住。

### 方程多了一项

现在换成广义相对论。太阳外面近似是球对称的真空，时空近似是:term[史瓦西度规]{id="physics.general-relativity.schwarzschild-metric"}（Schwarzschild metric）。[轨道的形状方程](lesson:physics.general-relativity.schwarzschild-orbits#thm-orbit-shape)是

$$
\dv{^2u}{\varphi^2}+u=\frac{GM}{\ell^2}+\frac{3GM}{c^2}\,u^2 .
$$

右边不再是常数。$u$大的地方，也就是离太阳近的地方，多出来的更多。这正是会让椭圆转起来的那种改动。

这一项有多大？取一个合手的长度作单位，就看得清楚。

::anchor{id="thm-orbit-equation-gr"}
**定理（换了单位的轨道方程）**　在史瓦西度规${r>r_{\mathrm s}}$的真空里，物体合乎:term[测地线假设]{id="physics.general-relativity.geodesic-principle"}（geodesic principle）的条件，自由下落，每千克的角动量${\ell\ne0}$。记${p=\frac{\ell^2}{GM}}$，${w=\frac pr}$，${\varepsilon=\frac{3GM}{c^2p}}$。则$w$作为$\varphi$的函数，满足${\dv{^2w}{\varphi^2}+w=1+\varepsilon w^2}$。

:::proof
**证明**：在形状方程两边乘上$p$，代进${u=\frac wp}$。右边第一项是${p\cdot\frac{GM}{\ell^2}=1}$。第二项是${p\cdot\frac{3GM}{c^2}\cdot\frac{w^2}{p^2}=\varepsilon w^2}$。
:::

读法：轨道的形状里，广义相对论的改动全装在$\varepsilon$这一个数里。${\varepsilon=0}$就是牛顿。

$r$是:term[面积半径]{id="physics.general-relativity.areal-radius"}（areal radius），$r_{\mathrm s}$是:term[史瓦西半径]{id="physics.general-relativity.schwarzschild-radius"}（Schwarzschild radius）。$p$是一个长度。${\varepsilon=0}$时，它就是椭圆的$a(1-e^2)$，$a$是半长轴（semi-major axis）。

水星的$p$约是$5.55\times10^7$千米。太阳的$\frac{GM_\odot}{c^2}$是$1.477$千米。所以${\varepsilon\approx8.0\times10^{-8}}$，不到千万分之一。

边界情况：这条式子没有作近似，:term[黑洞]{id="physics.general-relativity.black-hole"}（black hole）旁边也对。只是那里$\varepsilon$不小，下面的办法不能用。

### 一点点改动，怎样越积越多

$\varepsilon$这样小，就当它是一点修正。从已经解出的情形出发，把小的改动一阶一阶地添上去，这种办法叫作微扰法（perturbation method）。

写${w\approx w_0+\varepsilon w_1}$，只留$\varepsilon$的一次项。$w_0$是牛顿的解${1+e\cos\varphi}$，${0<e<1}$。代进方程，比较含$\varepsilon$的部分：

$$
\dv{^2w_1}{\varphi^2}+w_1=w_0^2=\Bigl(1+\frac{e^2}2\Bigr)+2e\cos\varphi+\frac{e^2}2\cos2\varphi .
$$

这里用了${\cos^2\varphi=\frac12(1+\cos2\varphi)}$。左边是线性的，可以对右边三份各找一个特解（particular solution），再加起来。

| 右边的一份 | 它的特解 |
| --- | --- |
| $1+\frac{e^2}2$ | $1+\frac{e^2}2$ |
| $\frac{e^2}2\cos2\varphi$ | $-\frac{e^2}6\cos2\varphi$ |
| $2e\cos\varphi$ | $e\,\varphi\sin\varphi$ |

代回去核对第三行：

$$
\dv{^2(\varphi\sin\varphi)}{\varphi^2}=2\cos\varphi-\varphi\sin\varphi .
$$

加上$\varphi\sin\varphi$，正好剩下$2\cos\varphi$。所以

$$
w_1=1+\frac{e^2}2-\frac{e^2}6\cos2\varphi+e\,\varphi\sin\varphi .
$$

$w_1$上还可以加${C\cos\varphi+D\sin\varphi}$。加$C\cos\varphi$，只是把$e$改动一点点。$D$要取零，这样${\varphi=0}$处$w$的导数是零，近日点就在那里。

三份的分量完全不同。

- 常数那一份，让整条轨道缩小一点点。每一圈都一样。
- $\cos2\varphi$那一份，让椭圆走样一点点。它一圈重复两次，每一圈也都一样。
- $\varphi\sin\varphi$那一份，前面乘着$\varphi$。转一圈，$\varphi$就多$2\pi$，它越长越大。转一万圈，就积累了一万圈的份。

前两份开头只有$\varepsilon$那么一点点，以后也一直是那么一点点。它们在近日点处的导数又都是零，挪不动近日点，可以不管。第三份不管多小，积得久了总会显出来。

为什么偏偏是它越长越大？左边自己就按$\cos\varphi$来回，右边又有一份$\cos\varphi$，两个快慢一样。这就是[共振](lesson:math.ode.undetermined-coefficients#def-resonance)（resonance），好比每次都赶在同一个时刻推秋千。水星每次到了近日点附近，太阳都多拉它一把，把它的路往里多弯一点。

### 下一个近日点在哪里

近日点是$w$最大的地方，那里导数是零。对$w_0+\varepsilon w_1$求导，

$$
-e\sin\varphi+\varepsilon\Bigl[\frac{e^2}3\sin2\varphi+e\sin\varphi+e\,\varphi\cos\varphi\Bigr]=0 .
$$

${\varphi=0}$是一个根。下一个在$2\pi$附近，写成${\varphi=2\pi+x}$，$x$很小。${\sin x\approx x}$，方括号里只有末一项不小，约是$2\pi e$。所以

$$
-e\,x+2\pi e\,\varepsilon\approx0,\qquad x\approx2\pi\varepsilon=\frac{6\pi GM}{c^2p} .
$$

$x$是正的。转完一整圈，还要再转这么一点，才到下一个近日点。

再下一圈呢？物体守恒的能量和角动量一路不变，[有效势](lesson:physics.general-relativity.schwarzschild-orbits#def-gr-effective-potential)（effective potential）的曲线和水平线也就都不动。$r$每次都减小到同一个数才掉头。所以到了新的近日点，$w$又是同一个最大值，导数又是零。

方程里又没有$\varphi$自己，只有$w$。[初值相同，解只有一个](lesson:math.ode.existence-uniqueness#thm-systems)。所以第二圈就是把第一圈整个转过一个角，每一圈都多转同样多。

换一种看法也行。${\varepsilon\varphi}$很小时，

$$
e\cos\varphi+\varepsilon\,e\,\varphi\sin\varphi\approx e\cos(\varphi-\varepsilon\varphi) .
$$

余弦里的角走得比$\varphi$慢一点，要$\varphi$多走一点，它才走满$2\pi$。

::anchor{id="thm-precession"}
**定理（史瓦西时空里的:term[轨道进动]{id="physics.general-relativity.apsidal-precession"}）**　设质量为$M$的球形天体外面是:term[史瓦西度规]{id="physics.general-relativity.schwarzschild-metric"}，一个物体合乎:term[测地线假设]{id="physics.general-relativity.geodesic-principle"}的条件，在天体外面的真空里自由下落，沿有界的轨道绕着它转。$r$最小是$a(1-e)$，最大是$a(1+e)$，${0<e<1}$，并且${p=a(1-e^2)\gg\frac{GM}{c^2}}$。则近心点每圈往前挪${\Delta\varphi\approx\frac{6\pi GM}{c^2p}=\frac{6\pi GM}{c^2a(1-e^2)}}$，每圈都一样多。丢掉的部分和它相比，只有$\frac{GM}{c^2p}$的四五倍。

读法：每圈挪多少，只看$\frac{GM}{c^2}$和$p$这两个长度的比。方向和物体转的方向相同。

推导里的$p$是$\frac{\ell^2}{GM}$。这里的$p$由最近、最远两处的$r$来定。两者相差的比例只有$\varepsilon$那么大，推导里的$e$和这里的$e$也是这样。所以$\Delta\varphi$只差到下一阶。

第 5 题直接用这里的$p$，一点近似也不作，再算出丢掉的有多大。

边界情况：

- $e$趋于零时，式子照样有数。它说的是几乎是圆的轨道。正好是圆，就没有近心点可挪。
- $p$要是只有几个$r_{\mathrm s}$那么大，这条式子就不准了，见第 5 题。
- 别的行星的牵引、太阳的扁，都没有算在里面。它们和这一份都很小，各算各的，再加起来就行。
- 物体自己的引力不计。两颗差不多重的星互相绕，要另外算，见第 3 题。

### 时间一份，空间一份

水星每秒约走$47$千米，$\frac{v^2}{c^2}$只有$2.5\times10^{-8}$。这样慢，能不能只管$g_{00}$，把空间当作平的？

不能。[牛顿极限](lesson:physics.general-relativity.newtonian-limit#thm-g00-potential)那一节说过，空间的那一块$h_{ij}$给慢的物体添上两份修正。一份有$|h_{ij}|$那么大，一份有$\frac{v^2}{c^2}$那么大。

绕着转的物体，$v^2$和$\frac{GM}r$差不多大。所以两份差不多大，也都和$\varepsilon$差不多大。要找的正是这么大的东西，哪一份都不能丢。

算一遍看看。设想一个时空，钟照样变慢，空间却是平的：

$$
\dd s^2=\Bigl(1-\frac{r_{\mathrm s}}r\Bigr)c^2\,\dd t^2-\dd r^2-r^2\,\dd\varphi^2 .
$$

行星照旧走测地线（geodesic），$\tau$是它自己的固有时（proper time）。:term[度规]{id="physics.general-relativity.spacetime-metric"}（metric）里仍然不含$t$和$\varphi$，也没有交叉项。照[史瓦西解](lesson:physics.general-relativity.schwarzschild-solution#thm-schwarzschild-conserved)里同样的证明，${\mathcal E=\bigl(1-\frac{r_{\mathrm s}}r\bigr)\dv t\tau}$和${\ell=r^2\dv\varphi\tau}$沿路不变。

四维速度（four-velocity）和自己的[内积是$c^2$](lesson:physics.general-relativity.geodesic-equation#thm-timelike-geodesic)，写出来是

$$
\Bigl(\dv r\tau\Bigr)^2=\frac{c^2\mathcal E^2}{1-\frac{r_{\mathrm s}}r}-c^2-\frac{\ell^2}{r^2} .
$$

换成$u$，${\dv r\tau=-\ell\,\dv u\varphi}$。两边对$\varphi$求导，约去$\dv u\varphi$：

$$
\dv{^2u}{\varphi^2}+u=\frac{GM}{\ell^2}\cdot\frac{\mathcal E^2}{(1-r_{\mathrm s}u)^2}\approx\frac1p\,(1+2r_{\mathrm s}u) .
$$

末一步只留$r_{\mathrm s}$的一次项，又把$\mathcal E^2$当作$1$。$\mathcal E^2$是常数，和$1$差得极少，只让轨道大一点或小一点。把含$u$的一项移到左边，

$$
\dv{^2u}{\varphi^2}+\Bigl(1-\frac{2r_{\mathrm s}}p\Bigr)u\approx\frac1p .
$$

这是[简谐运动](lesson:physics.oscillations-waves.simple-harmonic-motion#thm-shm-solution)（simple harmonic motion）的方程，$\varphi$代替了时间。$u$来回一次，$\varphi$转过

$$
\frac{2\pi}{\sqrt{1-\frac{2r_{\mathrm s}}p}}\approx2\pi+\frac{2\pi r_{\mathrm s}}p=2\pi+\frac{4\pi GM}{c^2p} .
$$

| 留下的 | 每圈:term[进动]{id="physics.general-relativity.apsidal-precession"} | 占全部的 |
| --- | --- | --- |
| 钟变慢，空间是平的 | $\frac{4\pi GM}{c^2p}$ | $\frac23$ |
| 空间弯曲再添上的 | $\frac{2\pi GM}{c^2p}$ | $\frac13$ |
| 合起来 | $\frac{6\pi GM}{c^2p}$ | $1$ |

前面说的两份修正，合起来就是空间的这一份。所以水星虽慢，空间的这一份照样要算。$g_{00}$不改，只把空间当作平的，算出来就少三分之一。

$\frac23$和$\frac13$是用:term[面积半径]{id="physics.general-relativity.areal-radius"}作坐标拆出来的。换一种$r$，各份的大小会变，合起来不变。两次近日点之间转过多少角，和$r$怎样取无关。

也因为这样，不能随手拿一个近似的度规来算。[线性化引力](lesson:physics.general-relativity.linearized-gravity)那一节的度规只留$h_{\mu\nu}$的一次项，它的$r$又不是面积半径。在那套坐标里，$g_{00}$丢掉了二次项，它给出的修正和要找的是同一个量级。照那个度规去算，水星每世纪会得到$57$角秒，多了三分之一。

用面积半径时，$g_{00}$恰好是$1-\frac{r_{\mathrm s}}r$，没有二次项，所以没有这个麻烦。

### 哪颗行星最明显

下面只比:term[史瓦西度规]{id="physics.general-relativity.schwarzschild-metric"}带来的这一份，别的行星的牵引不算在内。每圈的角要乘上圈数。照开普勒第三定律（Kepler's third law），每世纪的圈数正比于$a^{-3/2}$。所以$e$差不多时，离太阳近的占两重便宜：每圈转得多，圈数也多。

伊卡洛斯（Icarus）是一颗小行星（asteroid），轨道极扁，近日点比水星还近。表里的末一栏，是:term[进动]{id="physics.general-relativity.apsidal-precession"}的角再乘上$e$。

$a$的单位是天文单位（astronomical unit），也就是日地的平均距离，记作$\mathrm{AU}$。$''$是角秒的记号。

| 天体 | $a$，$\mathrm{AU}$ | $e$ | 每世纪进动 | 乘上$e$ |
| --- | --- | --- | --- | --- |
| 水星 | $0.387$ | $0.206$ | $43.0''$ | $8.8''$ |
| 金星 | $0.723$ | $0.007$ | $8.6''$ | $0.06''$ |
| 地球 | $1.000$ | $0.017$ | $3.8''$ | $0.06''$ |
| 伊卡洛斯 | $1.078$ | $0.827$ | $10.1''$ | $8.3''$ |

为什么要乘$e$？金星的轨道几乎是圆，把圆转过一个角，看不出什么变化。行星的位置因进动而差出多少，大致正比于$e\,\Delta\varphi$。所以金星每世纪也转八角秒多，十九世纪却没有人能从它身上看出来。

伊卡洛斯转得只有水星的四分之一，却因为扁，几乎一样看得清。1968 年它飞近地球。有人把历年量到的位置合起来算，和理论相符，误差两成上下（暂找不到来源）。

### 没有一个数可以调

1915 年 11 月 18 日，爱因斯坦（Albert Einstein）在普鲁士科学院报告了水星的计算，得到每世纪$43$角秒。:term[场方程]{id="physics.general-relativity.einstein-field-equations"}（field equations）那时还差一个星期才定稿，史瓦西的准确解也没有出来。他用的是近似的:term[度规]{id="physics.general-relativity.spacetime-metric"}，算到了刚好够用的那一阶。

一星期以后方程改了，这个数却不用重算，道理见[里奇张量与标量曲率](lesson:math.differential-geometry.ricci-curvature)第 7 题。

式子里有太阳的$GM$、轨道的$a$和$e$，还有光速，早都由别的观测量好了。它没有为水星留一个可以调的数。要是算出来不是$43$，理论就没有地方可以修补。

两年前他就吃过这个亏。他和贝索（Michele Besso）拿当时还没有成形的理论算过一次，只得到$18$角秒。这一次对上了，他写信告诉朋友，有好几天高兴得忘乎所以。

现在可以回答开头的问题。水星的椭圆多转$43$角秒，是因为太阳旁边的引力不再是准确的平方反比。钟变慢，空间又弯，两样加起来，使$r$来回一次要转过比一圈稍多的角。每圈只多$0.1$角秒，一百年转四百多圈，就攒成了藏不住的零头。

分析力学里，[作用量-角变量](lesson:physics.analytical-mechanics.action-angle-variables)第 8 题给势能多添过一项$\frac\varepsilon{r^2}$，椭圆也就转了起来。它说水星的:term[进动]{id="physics.general-relativity.apsidal-precession"}，一部分来自广义相对论的类似修正。读这一节不需要先学它。

这里多出的一项，在有效势里是$-\frac{GM\ell^2}{c^2r^3}$，道理相同。那「一部分」，就是$574$角秒里的$43$角秒。

## 几何图像

![太阳画成一个小圆点，外面有三条线，都是逆时针走。虚线是闭合的椭圆，长轴是水平的，图例写着「照牛顿引力，每圈都走这一条」。细实线是第一圈，从太阳右边的第 1 次近日点出发，绕回右边时没有接上起点，走到右上方的第 2 次近日点才算完。强调色的粗线是第二圈，从那里接着走，它的长轴比第一圈的又转过一个角，停在更往上的第 3 次近日点。太阳到三次近日点各引一条射线，相邻两条之间的夹角都是 30 度，标着 Δφ](rosette.svg)

图上每圈多转$30^\circ$，是广义相对论给水星的数的一百万倍。椭圆也画得比水星的扁得多，偏心率取了$0.6$。照真的比例画，两圈完全叠在一起。

看两条实线：每一圈单独看都像椭圆，一圈的末尾却接不上开头。每圈的样子相同，只是整个转过了同样的角。

![两条横条。上面一条标着「从春分点量起，每世纪 5600 角秒」，绝大部分是浅色的一段，写着「春分点自己在挪，5026」，右端只剩一小截深色和一条强调色的细线。下面一条是把右端那一小截放大，标着「对着恒星，每世纪 574 角秒」，从左到右依次是金星 278，木星 154，地球 90，很窄的一段是别的行星加上太阳的扁 10，右端强调色的一段是说不清来路的 43](ledger.svg)

两条横条里的每一段，长短都照数的比例画。在上面一条里，$43$角秒只剩一条细线。扣掉坐标的一份，再放大十倍，它就和地球牵引的一半差不多长。

:::anim{component="function-plot"}
range: { x: [0, 25.2], y: [-16, 16] }
functions:
  - expr: "1 + k^2/2"
    label: |
      常数的一份$1+\frac{e^2}2$
  - expr: "-(k^2/6)*cos(2*x)"
    label: |
      $-\frac{e^2}6\cos2\varphi$
  - expr: "k*x*sin(x)"
    label: |
      $e\,\varphi\sin\varphi$
sliders:
  - name: k
    min: 0.1
    max: 0.6
    step: 0.05
    default: 0.4
    label: |
      偏心率$e$（图上写作 k）
:::

这是$w_1$的三份，横轴是$\varphi$，图上写作 x，从零画到四圈。前两份一直在原来的高度上。第三份每一圈都比上一圈起伏得大，它在整圈处的高度总是零，斜率却一圈比一圈大。挪动近日点的，就是这个斜率。

## 例题

### 例 1　水星的四十三角秒

水星的轨道，${a=0.3871\,\mathrm{AU}}$，${e=0.2056}$，绕太阳一圈$87.97$天。${1\,\mathrm{AU}=1.496\times10^8}$千米，${\frac{GM_\odot}{c^2}=1.477}$千米，$M_\odot$是太阳的质量。一世纪是$36525$天，$1$弧度是$206265$角秒。

(1) 太阳外面的时空使它的近日点每圈挪多少角秒，每世纪挪多少？

(2) 克莱门斯的账上剩下$42.6$角秒，误差约$0.9$角秒。合得上吗？

(3) 设想空间是平的，$g_{00}$仍是$1-\frac{r_{\mathrm s}}r$，还合得上吗？

**为什么想到这么做**：场很弱，$\frac{GM_\odot}{c^2}$和轨道的大小差了七个数量级，最低阶的式子足够用。每圈的角太小，要乘上圈数，才和账上的数是同一回事。

**推导**：(1) ${1-e^2=0.95773}$，所以

$$
p=a(1-e^2)=0.3871\times1.496\times10^8\times0.95773\ \text{千米}\approx5.546\times10^7\ \text{千米} .
$$

每圈的:term[轨道进动]{id="physics.general-relativity.apsidal-precession"}是

$$
\Delta\varphi=\frac{6\pi\times1.477}{5.546\times10^7}\approx5.020\times10^{-7} ,
$$

合$0.1035$角秒。一世纪转${\frac{36525}{87.97}\approx415.2}$圈，共

$$
0.10354''\times415.2\approx43.0'' .
$$

(2) $43.0$和$42.6$差$0.4$，在误差以内，合得上。

(3) 照这个设想，每圈只有全部的$\frac23$，每世纪$28.7$角秒。它比账上的数少了十四角秒，是误差的十几倍，合不上。

广义相对论的这一份每圈只挪十分之一角秒，十九世纪的望远镜在一圈里看不出来。靠的是四百多圈都朝一个方向挪。攒够一百年，它说出了牛顿的账少一笔，也排除了第（3）问的那个设想。

不过单靠这一个数，还断定不了空间是弯的。$g_{00}$要是另有一个合适的二次项，空间平着也凑得出$43$角秒。光擦过太阳时拐多大的弯，却几乎不受这个二次项影响。所以要断定空间弯，还得配上[光线偏折](lesson:physics.general-relativity.light-deflection)。

### 例 2　银河系中心的一颗星

银河系中心有一个:term[黑洞]{id="physics.general-relativity.black-hole"}（black hole），质量约是太阳的$4.3\times10^6$倍。恒星 S2 绕着它转，${e=0.885}$，$16.05$年一圈。

(1) S2 离黑洞最近时，相距多少天文单位？

(2) 它的近心点（pericenter）每圈挪多少角分？是例 1 算出的水星每圈的几倍？

(3) 2020 年，GRAVITY 合作组公布了观测结果。他们量到的:term[进动]{id="physics.general-relativity.apsidal-precession"}，是广义相对论算得的$1.10$倍，误差$0.19$倍。这说明了什么？

**为什么想到这么做**：要用$p$，先要$a$。周期和中心的质量都有了，由开普勒第三定律就能求$a$。和地球比较，常数全都约掉。

**推导**：(1) 以年、天文单位和太阳的质量为单位，${a^3=MT^2}$：

$$
a=(4.3\times10^6\times16.05^2)^{1/3}\ \mathrm{AU}\approx1.03\times10^3\ \mathrm{AU} .
$$

最近时相距${a(1-e)\approx119\,\mathrm{AU}}$。这是海王星到太阳的四倍，也是$r_{\mathrm s}$的一千四百倍，场仍然算弱。

(2) ${1-e^2\approx0.217}$，${p\approx224\,\mathrm{AU}\approx3.36\times10^{10}}$千米。黑洞的${\frac{GM}{c^2}=4.3\times10^6\times1.477\approx6.35\times10^6}$千米。所以

$$
\Delta\varphi=\frac{6\pi\times6.35\times10^6}{3.36\times10^{10}}\approx3.57\times10^{-3} ,
$$

合$12$角分。例 1 里水星每圈是$0.1035$角秒，所以约是它的七千倍。

(3) 牛顿引力给$0$倍，离$1.10$有五六个误差那么远，可以排除。广义相对论给$1$倍，在误差以内。

S2 一圈挪的，水星靠同样的一份要攒一千七百年。难处在别的地方。它十六年才转一圈，离我们又有两万多光年，$12$角分的转动画在天上只有一点点。望远镜盯了它将近三十年，才把这一圈量清楚。

黑洞周围要是还有许多看不见的星，它们会使近心点往后退。量到的数没有少，也就说明那里没有多少这样的东西。

## 常见误区

- 「水星的近日点，每世纪总共只挪$43$角秒。」这是扣完别的原因以后剩下的一份。对着恒星，它每世纪真的转约$574$角秒，绝大部分是别的行星拉的，牛顿力学就算得出来。
- 「别的行星没有相对论的:term[轨道进动]{id="physics.general-relativity.apsidal-precession"}。」都有。只是有的转得少，有的轨道太圆，转了也不容易看出来。
- 「近日点在挪，说明轨道不稳定，水星会慢慢掉进太阳。」这种进动只改长轴的方向。最近、最远时的$r$，一圈圈都不变。
