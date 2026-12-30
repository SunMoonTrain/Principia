---
id: physics.thermal-physics.photon-gas
title: |
  光子气体与斯特藩-玻尔兹曼定律
goal: |
  会由普朗克定律求光子气体的内能、压强和熵，并推出斯特藩-玻尔兹曼定律。
prerequisites: [physics.thermal-physics.blackbody-radiation, physics.thermal-physics.maxwell-speed-distribution]
minutes: 92
summary: |
  宽空腔里平衡的光，能量密度$aT^4$；黑体每秒每单位面积发出能量$\sigma T^4$。
status: reviewed
---

## 这一节要回答的问题

没有人去过太阳。书上却说，它的表面约有五千八百开。这个数是怎样来的？

地球离太阳一亿五千万千米。假如没有大气，只靠阳光晒着，地面平均该有多冷？

## 讲解

### 一立方米的光有多少能量

炉膛烧到$1500\,\mathrm K$，里面一片刺眼的光。每立方米的光，一共有多少能量？

:term[普朗克定律]{id="physics.thermal-physics.planck-law"}（Planck's law）说的是每种频率各有多少。把各种频率全部加起来，就是总数。

::anchor{id="thm-radiation-energy"}
**定理**　设真空的空腔处处都比$\frac{hc}{\kB T}$宽得多，腔里的光和腔壁处在:term[平衡态]{id="physics.thermal-physics.equilibrium-state"}（equilibrium state），:term[温度]{id="physics.thermal-physics.temperature"}（temperature）是$T$，光合普朗克定律。每个模式（mode）的能量都从最低一级算起。那么每单位体积里，各种频率的光加起来，能量是${u=aT^4}$，其中${a=\frac{8\pi^5\kB^4}{15h^3c^3}\approx7.566\times10^{-16}\,\mathrm{J/(m^3\cdot K^4)}}$，$h$是普朗克常量（Planck constant），$\kB$是:term[玻尔兹曼常量]{id="physics.thermal-physics.boltzmann-constant"}（Boltzmann constant）。

:::proof
**证明**：由[普朗克定律](lesson:physics.thermal-physics.blackbody-radiation#thm-planck-law)，对频率积分。令${x=\frac{h\nu}{\kB T}}$，${\dd\nu=\frac{\kB T}h\,\dd x}$，

$$
u=\int_0^{+\infty}\frac{8\pi h\nu^3}{c^3}\cdot\frac{\dd\nu}{e^{h\nu/\kB T}-1}=\frac{8\pi\kB^4T^4}{h^3c^3}\int_0^{+\infty}\frac{x^3}{e^x-1}\,\dd x .
$$

剩下的积分里没有温度，只是一个数。所以$T^4$在这一步就看出来了。

再算这个数。${x>0}$时，${e^{-x}<1}$，由[几何级数](lesson:math.calculus.series#thm-geometric-series)（geometric series）的求和公式，

$$
\frac1{e^x-1}=\frac{e^{-x}}{1-e^{-x}}=e^{-x}+e^{-2x}+e^{-3x}+\cdots .
$$

乘上$x^3$，一项一项地积分。令${y=nx}$，

$$
\int_0^{+\infty}x^3e^{-nx}\,\dd x=\frac1{n^4}\int_0^{+\infty}y^3e^{-y}\,\dd y=\frac6{n^4} .
$$

最后的 6 由三次[分部积分](lesson:math.calculus.integration-by-parts#thm-parts-definite)（integration by parts）得来，也就是${3\times2\times1}$。各项都不是负的，先积分再相加，结果不变，这里不证。

[贝塞尔不等式与帕塞瓦尔等式](lesson:math.analysis.parseval)例 1 算过${\sum_{n=1}^\infty\frac1{n^4}=\frac{\pi^4}{90}}$。所以

$$
\int_0^{+\infty}\frac{x^3}{e^x-1}\,\dd x=6\cdot\frac{\pi^4}{90}=\frac{\pi^4}{15}\approx6.494 .
$$

乘上前面的系数，就是$a$。
:::

[黑体辐射与普朗克定律](lesson:physics.thermal-physics.blackbody-radiation)例 2 里，数值积分得到的 6.494，来历就在这里。

读法：温度加倍，光的能量变为 16 倍。其中 8 倍来自模式。温度加倍，够得着的频率也加倍，算得上有光的模式约变为 8 倍。另外 2 倍，来自每个这样的模式分到的能量加倍。

代两个数看看。$1500\,\mathrm K$的炉膛，每立方米只有$3.8\times10^{-3}\,\mathrm J$。$300\,\mathrm K$的屋里，每立方米约$6.1\times10^{-6}\,\mathrm J$，大约是一粒芝麻从二十厘米高处落下来的能量。平时想不到屋里装着光的能量，就因为它这么小。

边界情况：

- 频率极低的光，波长和空腔差不多，普朗克定律管不到。积分却一直积到频率 0。这不要紧，拿 1 米见方、$300\,\mathrm K$的空腔算一算。波长超过 1 米的那一段，式子只给出总数的约$6\times10^{-15}$。
- 那一段的真实能量也极少。[爱因斯坦固体与热容](lesson:physics.thermal-physics.einstein-solid)第 6 题证过，每个模式平均不到$\kB T$。那里只有寥寥几个模式，整个空腔却约有$1.5\times10^{15}\,\kB T$。
- 空腔太小就不行了。$300\,\mathrm K$时，$\frac{hc}{\kB T}$约是 48 微米。几微米的小洞里，这个式子不能用。
- 最低一级的:term[零点能]{id="physics.quantum-mechanics.zero-point-energy"}（zero-point energy）不在内。[普朗克定律](lesson:physics.thermal-physics.blackbody-radiation#thm-planck-law)就没有算它，理由在那条定理的前面说过。

### 光也是一种气体

瓶里的气体，是许多分子到处飞，撞到壁上，就有压强。空腔里的光子（photon）也到处飞，也撞壁。

::anchor{id="def-photon-gas"}
真空的空腔里，和腔壁处在:term[平衡态]{id="physics.thermal-physics.equilibrium-state"}的:term[热辐射]{id="physics.thermal-physics.thermal-radiation"}（thermal radiation），看成由许多光子组成的气体，叫作:term[光子气体]{id="physics.thermal-physics.photon-gas"}（photon gas）。

为什么这样看：压强、:term[熵]{id="physics.thermal-physics.entropy"}（entropy）、:term[自由能]{id="physics.thermal-physics.helmholtz-free-energy"}（Helmholtz free energy）这些量，对它同样有意义。对付气体的办法，搬过来就能用。

它和瓶里的气体有一处根本不同。瓶里装进多少分子，就一直是多少。光子却不断被腔壁吸收，又不断发出来，个数不守恒。

每个模式平均有几个光子，只看频率和:term[温度]{id="physics.thermal-physics.temperature"}。所以温度和体积一定，平衡时平均有多少光子也就定了，不能另外去规定。

读法：说出一只空腔有多大、有多热，里面的光子气体就说清了，不必再说「装了多少」。

边界情况：光子彼此几乎不碰撞，单靠自己到不了平衡，要靠腔壁一次次地吸收、发出。激光笔射出的也是光子，可它没有和什么东西平衡，不是这里说的光子气体。

### 自由能、压强和熵

能量有了，还差压强和:term[熵]{id="physics.thermal-physics.entropy"}。照[由配分函数求热力学量](lesson:physics.thermal-physics.partition-function)的四步，先求:term[自由能]{id="physics.thermal-physics.helmholtz-free-energy"}$F$，别的由求导得到。

拿什么当系统，要先想清楚。[理想气体的配分函数](lesson:physics.thermal-physics.ideal-gas-partition-function)是$\frac{Z_1^N}{N!}$，那里的$N$是事先给定的分子数。光子的个数没有谁来给定，这个式子不能照搬。

换一个看法就顺了。空腔里的[每个模式是一个振子](lesson:physics.thermal-physics.blackbody-radiation#def-cavity-mode)（oscillator），把这些振子合起来当作系统。模式有哪些，由空腔定。有几个光子，就是各个振子一共有几份能量，不必事先给定。

::anchor{id="thm-photon-thermodynamics"}
**定理**　设体积为$V$的真空空腔处处都比$\frac{hc}{\kB T}$宽得多，里面的:term[光子气体]{id="physics.thermal-physics.photon-gas"}和:term[温度]{id="physics.thermal-physics.temperature"}为$T$的腔壁处在:term[平衡态]{id="physics.thermal-physics.equilibrium-state"}，每个模式的能量都从最低一级算起。那么${F=-\frac13aVT^4}$，熵${S=\frac43aVT^3}$，压强${p=\frac13aT^4=\frac13u}$，:term[吉布斯自由能]{id="physics.thermal-physics.gibbs-free-energy"}（Gibbs free energy）${G=0}$，:term[化学势]{id="physics.thermal-physics.chemical-potential"}（chemical potential）${\mu=0}$。这里${a=\frac{8\pi^5\kB^4}{15h^3c^3}}$，$u$是每单位体积里光的能量。

:::proof
**证明**：先看一个模式。能量是${0,h\nu,2h\nu,\dots}$，记${x=\frac{h\nu}{\kB T}}$，由几何级数，:term[配分函数]{id="physics.thermal-physics.partition-function"}（partition function）是

$$
1+e^{-x}+e^{-2x}+\cdots=\frac1{1-e^{-x}} .
$$

取对数，乘$-\kB T$，它的自由能就是$\kB T\ln(1-e^{-x})$。

再把各个模式加起来。一个模式处在哪一级，不限制别的模式，所以[自由能相加](lesson:physics.thermal-physics.partition-function#thm-independent-product)。频率在$\nu$到${\nu+\dd\nu}$之间的[模式](lesson:physics.thermal-physics.blackbody-radiation#thm-cavity-modes)有$\frac{8\pi V\nu^2}{c^3}\,\dd\nu$个，于是

$$
F=\frac{8\pi V}{c^3}\,\kB T\int_0^{+\infty}\nu^2\ln\bigl(1-e^{-h\nu/\kB T}\bigr)\,\dd\nu=\frac{8\pi V(\kB T)^4}{h^3c^3}\int_0^{+\infty}x^2\ln(1-e^{-x})\,\dd x .
$$

相加的定理管的是有限个部分，模式却没有上限，这里要多看一步。先加到某个频率为止，再让这个频率越取越高。

$h\nu$比$\kB T$大得多时，一个模式的自由能约是$-\kB Te^{-h\nu/\kB T}$。频率越高，它的大小按指数缩小，每赫兹里的模式却只按$\nu^2$变多。所以频率极高的那些，全部加起来也极少，总和是有限的。

再分部积分。$\ln(1-e^{-x})$的导数是$\frac1{e^x-1}$。前面的$x^2$换成它的原函数$\frac13x^3$。边界上的$\frac13x^3\ln(1-e^{-x})$在两头都趋于 0，所以

$$
\int_0^{+\infty}x^2\ln(1-e^{-x})\,\dd x=-\frac13\int_0^{+\infty}\frac{x^3}{e^x-1}\,\dd x=-\frac13\cdot\frac{\pi^4}{15} .
$$

代回去，正是${F=-\frac13aVT^4}$。

让空腔慢慢胀缩，样子不变。模式一个不多，一个不少，频率只随体积变。照[通常的办法](lesson:physics.thermal-physics.partition-function#thm-gibbs-entropy-agrees)求导，

$$
S=-\pdvc FTV=\frac43aVT^3,\qquad p=-\pdvc FVT=\frac13aT^4 .
$$

核对:term[内能]{id="physics.thermal-physics.internal-energy"}（internal energy）：${U=F+TS=aVT^4}$，和直接加起来的一样。再算${G=F+pV}$，得 0。

最后看$\mu$。腔壁收走一个能量大的光子，可以放出两个能量小的，合起来能量相同。反过来也行。所以体积和光的能量都不变时，光子的个数照样能多能少。

由:term[熵增原理]{id="physics.thermal-physics.entropy-increase-principle"}（principle of entropy increase），这样的平衡要求${\mu=0}$，推导见[化学势与开放系统](lesson:physics.thermal-physics.chemical-potential)第 8 题。照${G=\mu N}$，$G$也该是 0，和上面算的合得上。
:::

[热力学势](lesson:physics.thermal-physics.thermodynamic-potentials)第 4 题直接拿来用的$F$，来历就在这里。

模式数里的 8 含着偏振（polarization）的 2。这个 2 是振子的个数乘 2，所以自由能、内能、熵都跟着乘 2。把系统的每个:term[微观态]{id="physics.thermal-physics.microstate"}（microstate）换成两个能量相同的，是[另一回事](lesson:physics.thermal-physics.partition-function#thm-degeneracy-factor)，那样内能不变。

读法：光子气体的压强是每单位体积能量的三分之一，只看温度。

屋里$300\,\mathrm K$，压强约是$2.0\times10^{-6}\,\mathrm{Pa}$，谁也感觉不到。要热到约$1.4\times10^5\,\mathrm K$，才有一个大气压。质量很大的恒星里，它却可以和气体的压强差不多，见[辐射压强与最重的星](lesson:physics.astrophysics.eddington-limit#thm-light-share)。

三分之一有一个简单的来历。让光和腔壁不交换:term[热量]{id="physics.thermal-physics.heat"}（heat），空腔每边慢慢拉长千分之一，每个模式的波长也拉长千分之一。里面的份数不变，每份能量就少千分之一，$U$也少千分之一。体积多了千分之三，少掉的能量正是推壁做的功$p\,\Delta V$，所以${p=\frac U{3V}}$。

[气体动理论](lesson:physics.thermal-physics.kinetic-theory)第 7 题数光子撞壁，得到的也是三分之一。两条路对上了。

边界情况：

- 常温常压的:term[理想气体]{id="physics.thermal-physics.ideal-gas"}（ideal gas），$\mu$是负的。那里分子数给定，$\mu$由气体多密、多热来定。算出负的，靠的是气体稀薄和能量零点的约定。光子的${\mu=0}$来历不同，是因为个数不受限制。
- $F$里没有:term[零点能]{id="physics.quantum-mechanics.zero-point-energy"}。频率随体积变，零点能也随体积变，照理还给压强添上一份，和温度无关。两块金属板相隔不到 1 微米时，确实量得到它，叫作[卡西米尔效应](lesson:physics.quantum-field-theory.casimir-effect#def-casimir-effect)（Casimir effect）。空腔有厘米那么宽时，这一份小得可以不管。

### 从小孔漏出多少光

在炉壁上开一个小孔，光就往外漏。[黑体辐射与普朗克定律](lesson:physics.thermal-physics.blackbody-radiation#thm-blackbody-emission)说，漏出的光和腔里的$u(\nu,T)$成正比，比例留到这里算。

::anchor{id="thm-stefan-boltzmann"}
**定理（:term[斯特藩-玻尔兹曼定律]{id="physics.thermal-physics.stefan-boltzmann-law"}，Stefan–Boltzmann law）**　设:term[黑体]{id="physics.thermal-physics.blackbody"}（blackbody）四周是真空，:term[温度]{id="physics.thermal-physics.temperature"}是$T$，表面处处都比$\frac{hc}{\kB T}$大得多。它每秒、每单位面积发出的能量，各种频率合起来是${J=\sigma T^4}$，其中${\sigma=\frac{ac}4=\frac{2\pi^5\kB^4}{15h^3c^2}\approx5.670\times10^{-8}\,\mathrm{W/(m^2\cdot K^4)}}$，叫作斯特藩-玻尔兹曼常量（Stefan–Boltzmann constant）。

:::proof
**证明**：先看小孔。空腔的温度是$T$，孔比光的波长大得多，又比空腔小得多。这样孔不挡光，漏掉的一点也扰不动里面的平衡。

取频率在$\nu$到${\nu+\dd\nu}$之间的光子。它们在腔里处处一样密，朝各个方向一样多，速率都是$c$。由[撞壁的定理](lesson:physics.thermal-physics.maxwell-speed-distribution#thm-effusion)，每秒撞到单位面积上的个数，是它们的:term[数密度]{id="physics.thermal-physics.number-density"}（number density）乘上$\frac14c$。那条定理不要求速率有什么特别的分布。

定理数的是个数，要的是能量。这一组光子每个都带$h\nu$，两边同乘$h\nu$，数密度就换成了能量$u(\nu,T)\,\dd\nu$。所以这一组漏出的能量是${\frac14c\,u(\nu,T)\,\dd\nu}$。

各种频率加起来，小孔每秒、每单位面积漏出${\frac14cu=\frac14caT^4}$。

再看黑体。在每个频率上，[黑体和同温的小孔发得一样多](lesson:physics.thermal-physics.blackbody-radiation#thm-blackbody-emission)，否则违反:term[热力学第二定律]{id="physics.thermal-physics.second-law"}（second law of thermodynamics）。所以黑体也发出$\frac14caT^4$。
:::

读法：$\frac14$和:term[泻流]{id="physics.thermal-physics.effusion"}（effusion）里的一样。一半的光子背着孔飞，另一半里，斜着飞的靠近得慢。

$300\,\mathrm K$的墙，当作黑体，每平方米每秒发出约$459\,\mathrm J$，像一只小电炉。我们不觉得，因为身体、家具也在朝墙发，来去差不多相抵。

斯特藩（Josef Stefan）1879 年由实验数据看出了$T^4$。1884 年，他的学生玻尔兹曼（Ludwig Boltzmann）用热力学推了出来，那时还没有量子，办法见第 5 题。

边界情况：

- $T$是:term[热力学温度]{id="physics.thermal-physics.thermodynamic-temperature"}（thermodynamic temperature）。拿摄氏度的读数去算四次方，得到的数没有意义。
- $J$只算发出去的，没有扣掉照上来又被吸收的。
- 这里的$\sigma$是一个常量。气体里的:term[碰撞截面]{id="physics.thermal-physics.collision-cross-section"}（collision cross-section）也写$\sigma$，两者没有关系。标准差（standard deviation）写$\sigma_E$，总带下标。

### 不是黑体的东西

上面算的是:term[黑体辐射]{id="physics.thermal-physics.blackbody-radiation"}（blackbody radiation）。真的东西靠热发光，都比同温的:term[黑体]{id="physics.thermal-physics.blackbody"}少。少多少，用一个比例来记。

::anchor{id="def-emissivity"}
设一块表面四周是真空，处处都比$\frac{hc}{\kB T}$大得多，:term[温度]{id="physics.thermal-physics.temperature"}是$T$。它靠:term[热辐射]{id="physics.thermal-physics.thermal-radiation"}每秒、每单位面积发出的能量，是同温黑体的多少倍，叫作它的发射率（emissivity），记作$e$。它发出的就是$e\sigma T^4$，${0\le e\le1}$。

读法：发射率是「像黑体的程度」，黑体是 1。皮肤约 0.97，磨光的银约 0.02。这里的$e$不是自然对数的底。

为什么这样定义：黑体发多少只看温度，正好当尺子。材料、表面光不光滑，全归到$e$里。

边界情况：$e$是各种频率合起来的比例。温度变了，发的光挪到别的频率，$e$也可能变。说一种材料的发射率，要说清大约在什么温度。

炉膛里的光射到一块表面上，有的被吸收。一块表面吸收光的本事，和它发光的本事有没有关系？

::anchor{id="thm-kirchhoff"}
**定理（基尔霍夫辐射定律，Kirchhoff's law of thermal radiation）**　设一个不透光的物体四周是真空，表面处处都比所说的光的波长大得多，温度是$T$，做成它的材料里光路可逆。取定一个频率、一个方向。不偏振的光从这个方向射来，物体吸收的比例，等于它在这个频率、朝这个方向发出的光和同温黑体发出的之比。

:::proof
**证明思路**：把物体关进同样温度的空腔。用只透过一小段频率的窗口把它和别的东西隔开，像[比较黑体和小孔](lesson:physics.thermal-physics.blackbody-radiation#thm-blackbody-emission)时那样。在这一小段频率上，它吸收多少，就得发出多少。不然能量净流向一边，违反:term[热力学第二定律]{id="physics.thermal-physics.second-law"}。

黑体把射来的全部吸收，所以发得最多。别的物体只吸收一部分，也就只发那一部分。

这只说明了各个方向合起来的情形。要分到每一个方向，还得用光路可逆，这里不证。
:::

读法：温度相同时，在同一种颜色上，吸收得多的，发得也多。一点不吸收的，就一点不发。

边界情况：它说的是同一个频率，不是总量。皮肤有深有浅，深的吸收阳光多得多。可对室温上下的红外线（infrared），深浅的皮肤都吸收百分之九十几。所以皮肤一样热时，晚上靠辐射散热，两者几乎一样快。

保温瓶的玻璃内胆有两层，中间抽成真空，隔着真空相对的两面都镀了银。银对红外线几乎不吸收，也就几乎不发。热的一面发得少，对面的一面又把射来的反射回去，见[热传导与扩散](lesson:physics.thermal-physics.heat-conduction-diffusion)第 7 题。

东西露在外面，一边发，一边也收四周射来的光。常要算的是净散多少。

::anchor{id="thm-radiative-exchange"}
**定理**　设物体的表面积是$A$，没有往里凹的地方，温度是$T$，发射率是$e$。它放在比自己大得多的封闭屋子里，墙不透光，温度是$T_0$，中间的空气既不吸收光也不发光。又设$T_0$和$T$相差不大，物体对墙射来的光，吸收的比例也是$e$。那么它靠热辐射每秒净散出${e\sigma A(T^4-T_0^4)}$。

:::proof
**证明**：屋子比物体大得多，就近似是一个温度为$T_0$的空腔，里面的光和墙是什么材料无关。每秒射到单位面积上的，照小孔的算法是$\sigma T_0^4$，物体吸收其中的$e$倍。

物体自己发出$e\sigma T^4$。没有往里凹的地方，发出的光就不会又落回自己身上。两者相减，乘上面积。
:::

读法：先各自取四次方，再相减。$T$和$T_0$相等时净值是 0，这不是停了，是发的和收的一样多。

边界情况：射来的光和自己发的光，颜色可以差得很远。这时吸收的比例和发射率，一般就不是一个数了。晒太阳的地面就是这样，例 1 要分开来算。

## 几何图像

![三幅示意图。左图：左边是太阳，几支平行的橙色箭头朝右射向地球，其中五支被地球挡住，上下各有一支从旁边过去。地球前面画着一条竖线，和地球一样高，标着截面 πR²。一段虚线圆弧以太阳为中心，穿过地球。中图：地球的四周有十二支蓝色箭头，均匀地指向各个方向，下面写着整个球面 4πR² 都在发红外线。右图：左边是一只空腔，壁上有一个小孔，腔里的小箭头朝向各不相同。从孔的中心往右画出七支橙色箭头，正对着孔的最长，越斜的越短，箭头的尖端都落在同一个虚线圆上。正中的箭头和旁边一支之间标着 θ](sun-earth-hole.svg)

左图、中图说的是例 1 里地球的账。虚线是以太阳为中心、半径为日地距离的大球面，阳光到这里摊在整个球面上。地球只挡下截面那么大的一片，红外线却由整个球面发出，面积是截面的 4 倍。大小、远近不按比例。

右图是小孔漏光。朝每个方向各取一小束光，张开得一样大。箭头的长短，表示整个小孔每秒往这一束里送出多少能量。

$\theta$是和正前方的夹角。斜着看过去，孔的面积缩成$\cos\theta$倍，能量也就乘上$\cos\theta$，所以箭头的尖端排在一个圆上。

## 例题

### 例 1　太阳有多热，地球该多冷

在大气层外、日地距离处，正对太阳，每平方米每秒收到$1361\,\mathrm J$的阳光，这是卫星量出的。太阳在天上张开约$0.533$度，由此知道日地距离约是太阳半径的 215 倍。

（1）把太阳当作:term[黑体]{id="physics.thermal-physics.blackbody"}，它的表面是多少开？（2）地球把照到的阳光反射掉 30%，其余的吸收。假如没有大气挡着红外线，地面处处一样热，平均是多少开？

**为什么想到这么做**：光离开太阳以后，每秒穿过每个大球面的总能量都一样。所以由地球这里的强弱，可以倒推太阳表面的强弱，再用:term[斯特藩-玻尔兹曼定律]{id="physics.thermal-physics.stefan-boltzmann-law"}换成:term[温度]{id="physics.thermal-physics.temperature"}。地球的温度长年大致不变，收进多少，就得发出多少。

**推导**：（1）日地距离是$d$，太阳半径是$R_{\text{太阳}}$，表面的温度是$T_{\text{太阳}}$。穿过半径为$d$的大球面的能量，等于太阳表面发出的，

$$
4\pi d^2\times1361\,\mathrm{W/m^2}=4\pi R_{\text{太阳}}^2\cdot\sigma T_{\text{太阳}}^4 .
$$

所以太阳表面每平方米每秒发出${1361\times215^2\,\mathrm J\approx6.29\times10^7\,\mathrm J}$。

$$
T_{\text{太阳}}=\Bigl(\frac{6.29\times10^7}{5.670\times10^{-8}}\Bigr)^{1/4}\,\mathrm K\approx5.77\times10^3\,\mathrm K .
$$

（2）地球半径是$R$。收的时候，只有截面$\pi R^2$挡住阳光。发的时候，整个球面$4\pi R^2$都在发。地面发的是红外线，水、土、冰对它的发射率都接近 1，近似当作黑体。

$$
0.70\times1361\,\mathrm{W/m^2}\times\pi R^2=4\pi R^2\cdot\sigma T_0^4 .
$$

两边约掉$\pi R^2$，

$$
T_0=\Bigl(\frac{0.70\times1361}{4\times5.670\times10^{-8}}\Bigr)^{1/4}\,\mathrm K\approx255\,\mathrm K .
$$

$0.70$是对阳光说的，发射率取 1 是对红外线说的。两种光颜色差得很远，两个数不相等，不违反基尔霍夫辐射定律。

于是开头两问都有了答案。太阳表面约五千八百开，不必有人去量。1879 年，斯特藩就用自己的定律算过，得到约五千七百开。

地球只靠阳光晒着，平均约零下十八摄氏度，海洋都该冻住。实际的平均约是$288\,\mathrm K$，也就是$15\,^\circ\mathrm C$。多出的 33 度来自大气的温室效应（greenhouse effect），见第 6 题。

255 开是一个粗略的数。真的地面有昼夜、有冷热带。反射掉的 30% 里，很大一部分是云反射的。要是真没有大气，这个数也会变。

### 例 2　每立方厘米四百多个光子

:term[宇宙微波背景]{id="physics.general-relativity.cosmic-microwave-background"}（cosmic microwave background）的谱合$2.725\,\mathrm K$的:term[普朗克定律]{id="physics.thermal-physics.planck-law"}。每立方厘米的空间里有多少个这样的光子？平均每个光子的能量是$\kB T$的几倍？

**为什么想到这么做**：今天它和物质早已不再平衡，谱的样子却没有变。数光子只用到谱。每个模式里平均有几个光子已经知道，乘上模式的个数，对频率积分就行。

**推导**：每单位体积、每单位频率里，频率$\nu$附近有$\frac{8\pi\nu^2}{c^3}$个模式，每个平均有$\frac1{e^{h\nu/\kB T}-1}$个光子。令${x=\frac{h\nu}{\kB T}}$，光子的:term[数密度]{id="physics.thermal-physics.number-density"}是

$$
\int_0^{+\infty}\frac{8\pi\nu^2}{c^3}\cdot\frac{\dd\nu}{e^{h\nu/\kB T}-1}=8\pi\Bigl(\frac{\kB T}{hc}\Bigr)^3\int_0^{+\infty}\frac{x^2}{e^x-1}\,\dd x .
$$

照讲解里的办法展开，这个积分是${2\sum_{n=1}^\infty\frac1{n^3}}$。这个和没有像$\frac{\pi^4}{90}$那样的简单写法，加起来约是 1.202，所以积分约是 2.404。

${\frac{hc}{\kB T}\approx5.280\,\mathrm{mm}}$，代进去，

$$
8\pi\times2.404\times\Bigl(\frac1{5.280\times10^{-3}\,\mathrm m}\Bigr)^3\approx4.1\times10^8\,\mathrm{m^{-3}} .
$$

每立方厘米约 410 个。总能量除以总个数，前面的系数都约掉，平均每个光子是

$$
\frac{\pi^4/15}{2.404}\,\kB T\approx2.70\,\kB T .
$$

再用一次$\frac14$。每平方厘米的手心，每秒约挨${\frac14\times410\times3.00\times10^{10}\approx3.1\times10^{12}}$个这样的光子。它们带的能量太少，手一点也不觉得。

和宇宙里的普通物质比一比。把星系、气体都匀开，每立方米约有 0.25 个质子或中子（暂找不到来源）。所以每有一个质子或中子，就有十几亿个这样的光子。论个数，组成星星和我们的那些粒子，和它们比少得可怜。

## 常见误区

- 「:term[温度]{id="physics.thermal-physics.temperature"}加倍，辐射也加倍。」不对，$\sigma T^4$变为 16 倍。而且加倍的得是:term[热力学温度]{id="physics.thermal-physics.thermodynamic-temperature"}。由$10\,^\circ\mathrm C$升到$20\,^\circ\mathrm C$，热力学温度只高了 3.5%，辐射多约 15%。
- 「冷的东西不辐射。」不对，$0\,^\circ\mathrm C$的冰，每平方米每秒也发出约 300 焦。冬天站在大玻璃窗前觉得冷，是因为窗发给你的比你发给它的少，不是它发出「冷」来。
- 「净散热和温差的四次方成正比。」不对，是两个四次方相减，不是先相减再取四次方。温差不大时，净散热反倒近似和温差成正比。
