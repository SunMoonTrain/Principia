---
id: physics.astrophysics.mass-luminosity
title: |
  质光关系与恒星的寿命
goal: |
  会由双星称出恒星的质量，不问靠什么发光就推出越重的星亮得越多，并由此算出各种恒星能活多久。
prerequisites: [physics.astrophysics.radiative-transfer, physics.special-relativity.mass-energy, physics.oscillations-waves.doppler-effect]
minutes: 93
summary: |
  主序上越重的星亮得越多，多得比质量快，所以活得越短。
status: reviewed
---

## 这一节要回答的问题

1924 年，没有人知道太阳靠什么发光。爱丁顿（Arthur Eddington）却画出了一条曲线：星有多重，就该有多亮。他只拿一颗星定了曲线的高低，别的星就差不多都落在线上。

不知道炉子里烧的是什么，怎么算得出炉子有多亮？

## 讲解

### 先把星称出来

爱丁顿的曲线，横轴是多重，纵轴是多亮。没有质量，就连横轴也没有，所以先得把星称出来。可是一颗孤零零的星，没有办法直接称。要称，得有一对。

御夫座 β（β Aurigae）看上去是一颗星。1889 年，莫里（Antonia Maury）在哈佛看它的光谱（spectrum），发现有的暗线一会儿是一条，一会儿成了两条。这是两颗星互相绕着转：一颗朝我们来，一颗离我们去。

[多普勒效应](lesson:physics.oscillations-waves.doppler-effect#thm-doppler)（Doppler effect）把速度写在波长里。光源的速率$v$比光速$c$小得多时，波长挪动的比例就是$\frac vc$。钙在$393.4$纳米的暗线，分得最开时两条差约$0.29$纳米，合每秒$219$千米。一天天记下来，是两条起伏的曲线，$3.96$天重复一次。

::anchor{id="thm-binary-masses"}
**定理（双星称重）**　两颗星只受彼此的引力，轨道是圆，速率比光速小得多。周期（period）是$P$，视线和轨道面的垂线夹角是$i$，${0<i\le90^\circ}$。扣掉整对星的速度以后，两颗星沿视线的速率最大各是$K_1$、$K_2$。那么${\frac{M_1}{M_2}=\frac{K_2}{K_1}}$，${M_1+M_2=\frac{P(K_1+K_2)^3}{2\pi G\sin^3i}}$。

:::proof
**证明**：在质心系（center-of-mass frame）里，两颗星到质心的距离和质量成反比，转一圈的时间相同，所以速率也和质量成反比，这是第一式。

沿视线只看得见速率的一部分，最大是$\sin i$倍。所以真的速率是${v_1=\frac{K_1}{\sin i}}$，${v_2=\frac{K_2}{\sin i}}$。

两颗星相距$a$，相对的速率是${v_1+v_2=\frac{2\pi a}P}$。由[引力下的二体问题](lesson:physics.newtonian-mechanics.two-body-problem#thm-two-body-gravity)，

$$
M_1+M_2=\frac{4\pi^2a^3}{GP^2}=\frac P{2\pi G}\Bigl(\frac{2\pi a}P\Bigr)^3 .
$$

括号里就是$\frac{K_1+K_2}{\sin i}$。
:::

读法：转得又快又久，圈子就大。圈子大还拉得住，就得重。

边界情况：只看得见一颗星的线时，少了一个$K$，两颗就分不开。$i$不知道时，$\sin i$至多是 1，算出来的只是下限。

$i$从哪里来？有时候老天帮忙。

::anchor{id="def-eclipsing-binary"}
两颗星互相绕着转，从地球看去，会轮流挡住对方，亮度就按时暗下去，这样的一对叫作:term[食双星]{id="physics.astrophysics.eclipsing-binary"}（eclipsing binary）。

读法：挡得住，说明我们差不多正从轨道的侧面看，$i$离$90^\circ$不远。暗下去的样子又随$i$变，配一配就能把$i$定得很准。

为什么要紧：它连大小也给了。相对的速率已经由谱线知道。正好从正侧面看时，从刚碰上到完全离开，走过的路就是两颗星直径之和。一块表，就量出了几百万亿千米外的一颗球有多大。

边界情况：挨得近的一对，不必正好$90^\circ$也挡得住。离得远的，偏一点就错开了。所以没有看见变暗，不等于没有伴星。

1910 年前后，斯特宾斯（Joel Stebbins）用光电的办法查出，御夫座 β 也会暗，只暗一点点。例 1 就拿它来称。

### 越重越亮，亮得很快

称过的星一多，就能排队。还差一样，每颗星自己有多亮，也就是:term[光度]{id="physics.astrophysics.luminosity"}（luminosity）。

望远镜收到的只是洒到地球上的那一点光。由[视差](lesson:physics.astrophysics.stellar-distances#def-parallax)（parallax）量出距离，乘上以这个距离为半径的球面，才是它每秒放出的全部。看不见的紫外线、红外线也要算进去，这就要知道表面多热。

质量和光度都以太阳为单位，太阳的质量是${M_\odot=1.989\times10^{30}\,\mathrm{kg}}$，光度是${L_\odot=3.828\times10^{26}\,\mathrm W}$。下面五颗，后四颗都是由轨道称的。比邻星离伴星太远，它的质量是由同类的星推出来的，差一些。

| 星 | 质量 | 光度 |
| --- | --- | --- |
| 比邻星 | $0.122$ | $0.0016$ |
| 半人马座 α 的 B | $0.909$ | $0.498$ |
| 半人马座 α 的 A | $1.079$ | $1.51$ |
| 天狼星 | $2.06$ | $24.7$ |
| 角宿一 | $11.4$ | $2.05\times10^4$ |

从比邻星到角宿一，质量不到一百倍，亮度是一千多万倍。

看一段。从 B 到天狼星，质量是$2.27$倍，亮度是$49.7$倍。要是亮度和质量的某个次方成正比，这个次方就是

$$
\frac{\ln49.7}{\ln2.27}\approx4.8 .
$$

::anchor{id="def-mass-luminosity-relation"}
:term[主序]{id="physics.astrophysics.main-sequence"}（main sequence）上的恒星，质量越大，光度越大，光度由质量大致就定了，这叫作:term[质光关系]{id="physics.astrophysics.mass-luminosity-relation"}（mass–luminosity relation）。太阳附近，光度约和质量的 4 到 5 次方成正比。

读法：重一倍，亮度不是两倍，是二十倍上下。

边界情况：说的是主序。:term[白矮星]{id="physics.thermal-physics.white-dwarf"}（white dwarf）、老了以后胀大的星，不照这条线走。同样重的主序星，成分不同、年纪不同，亮度也会差出几成到一两倍。

凭什么？最容易想到的是燃料多，烧得就旺。可是燃料多一倍，凭什么烧快二十倍？

### 把太阳压小一半

[辐射转移](lesson:physics.astrophysics.radiative-transfer#thm-leak-luminosity)里有一条：热全靠光往外送时，此刻漏多少，只看温度、密度和:term[不透明度]{id="physics.astrophysics.opacity"}（opacity）$\kappa$，和有没有核反应（nuclear reaction）无关。那里的例 1 就这样估出了太阳的亮度。

不过那里先要知道太阳多大、多热。能不能只要质量？

先做一个设想的实验。把太阳均匀地压小，每一层的半径都减半，再等它自己撑稳。它靠理想气体（ideal gas）的压强撑着，$\kappa$当作不变。

那条式子用话说是这样：看每立方米的光能往外降得多急，乘上球面积，除以每米路上挡光的东西。每秒漏出的光，就和它成正比。下面一样一样数。

- 温度：半径减半，引力更紧，气体要热到两倍才撑得住，见[气体星的平均温度](lesson:physics.astrophysics.virial-theorem#thm-mean-temperature)。那里算的是处处一样密的球，可是同一个形状均匀压小，倍数一样。
- 光：每立方米的光能和温度的四次方成正比，成了$16$倍。这使它更亮。
- 路程：从里到外只剩一半，光能的差摊在一半的路上，降得更急，又是$2$倍。
- 气体：同样多的气体挤进八分之一的体积，每米路上挡光的东西成了$8$倍，只漏$\frac18$。
- 门：球面积只剩$\frac14$。

全部乘起来：

$$
16\times2\times\frac18\times\frac14=1 .
$$

一点没有变。压小了，里面热得多，可是裹得也更严，门也更小，正好抵消。

换个倍数试试也一样。所以这颗星有多大，不必知道。剩下要紧的，就只有多重、由什么做成。

### 三步，半径自己走掉

现在把重的星和轻的星放在一起比。两颗星要比得成，里面的摆法得一样。

::anchor{id="def-homologous-stars"}
两颗球对称的星，从中心数起，装进同样几成质量的那一层，半径也总是各自总半径的同样几成，就说它们同形状（homologous）。

读法：一颗是另一颗按比例放大或缩小，再把每一处的密度都乘上同一个数得来的。例如两颗星都是中间一半的质量挤在四分之一的半径里。

为什么这样定义：同形状时，对应的两层，密度之比处处一样，就等于平均密度之比。于是一层一层的细节全都不必知道，它们在两颗星里是同一个数。

边界情况：这是理想化。真的恒星只大致如此，重的星中间翻滚，轻的星外面翻滚，摆法就不全一样。中间挤成一团的老星和:term[主序]{id="physics.astrophysics.main-sequence"}星，差得很远。

::anchor{id="thm-mass-luminosity"}
**定理（光度由质量定）**　一批同形状的恒星，处在:term[流体静力平衡]{id="physics.astrophysics.hydrostatic-equilibrium"}（hydrostatic equilibrium），表面的压强是零，靠理想气体的压强撑着，光压不计。热全靠光往外送，合:term[辐射扩散]{id="physics.astrophysics.radiative-diffusion"}（radiative diffusion）的条件。每颗星里，粒子的平均质量$\bar m$和:term[不透明度]{id="physics.astrophysics.opacity"}$\kappa$处处一样，各颗星之间可以不同。那么总质量$M$的星，光度${L\propto\frac{\bar m^4M^3}\kappa}$，半径不出现。

:::proof
**证明**：在各颗星里取对应的一层，里面装着同样几成的质量。下面每个「$\propto$」，差的都是一个只和形状、和取哪一层有关的数，各颗星一样。总半径是$R$。

第一步，压强$p$。由平衡方程，${\dv pm=-\frac{Gm}{4\pi r^4}}$，$m$是半径$r$以内的质量。从表面往里积。对应的每一层，里面的质量都是$M$的同样几成，半径都是$R$的同样几成，所以

$$
p\propto\frac{GM^2}{R^4} .
$$

第二步，温度$T$。密度${\rho\propto\frac M{R^3}}$，理想气体的${T=\frac{\bar mp}{\kB\rho}}$，$\kB$是玻尔兹曼常量（Boltzmann constant），所以

$$
T\propto\frac{G\bar mM}{\kB R} .
$$

第三步，漏光。由[亮度由漏光定](lesson:physics.astrophysics.radiative-transfer#thm-leak-luminosity)，每秒穿过这一层的能量是${\frac{16\pi ac}3\cdot\frac{r^2T^3}{\kappa\rho}\bigl|\dv Tr\bigr|}$，$a$是黑体辐射的光能常量。温度的变化率正比于$\frac TR$，和前面的$T^3$乘起来是${T^3\cdot\frac TR=\frac{T^4}R}$。半径的平方正比于$R^2$，密度正比于$\frac M{R^3}$，代进去，

$$
L\propto\frac{ac}\kappa\cdot\frac{R^2}\rho\cdot\frac{T^4}R\propto\frac{ac}\kappa\cdot\frac{R^4T^4}M .
$$

第二步说$RT$和$\bar mM$成正比，所以$R^4T^4$里已经没有半径：

$$
L\propto\frac{ac}\kappa\Bigl(\frac{G\bar m}{\kB}\Bigr)^4M^3 .
$$

取哪一层都行，倍数一样。那就取在炉子外面：再往外不添热，穿过这一层的就是整颗星的光度。炉子里怎样烧，一句也没有用到。
:::

读法：拿一样大的两颗星比。重一倍，里面就得热一倍才撑得住，光能就多到十六倍。气体也多一倍，只漏一半。合起来是八倍。

它是比例，不是等式。差的那个数，要知道里面怎样摆才算得出。所以得拿一颗称过的星来定高低。

条件一条也不能少。压强不全靠理想气体，第二步就断了。热有一大份靠气体翻滚带走，第三步就断了。

### 炉子只管星有多大

式子里没有核反应，这是全节最要紧的一句。开头的问题有了答案：炉子有多亮，是外面的保温层定的。

可是炉子总得管点什么。它管的是，这颗星要缩到多小、多热，才刚好烧得出漏掉的那么多。

反应快慢随温度涨得很猛。当已知：每千克气体每秒放的热写成${\varepsilon_0\rho T^n}$，太阳中心$n$约是 4，重的星换一种烧法，$n$约是 20，见[恒星里的核反应](lesson:physics.astrophysics.stellar-fusion#thm-temperature-exponent)。

::anchor{id="thm-furnace-size"}
**定理（半径由炉子定）**　一批恒星满足[光度由质量定](lesson:physics.astrophysics.mass-luminosity#thm-mass-luminosity)的条件，每千克气体每秒放热$\varepsilon_0\rho T^n$，$n$相同，${n>0}$。放的热正好补上漏掉的光。那么它们的半径满足${R^{n+3}\propto\varepsilon_0\,\kappa\,\bar m^{n-4}M^{n-1}}$。

:::proof
**证明**：整颗星每秒放的热正比于${\varepsilon_0M\rho T^n}$。${\rho\propto\frac M{R^3}}$，${T\propto\frac{\bar mM}R}$，所以它正比于${\varepsilon_0\bar m^nM^{n+2}R^{-(n+3)}}$。令它和$\frac{\bar m^4M^3}\kappa$成正比，解出$R$。
:::

读法：反应越容易，星就越大、越凉，不是越亮。

试一个数。设太阳里的反应忽然快到$10$倍，${n=4}$。半径变成${10^{1/7}\approx1.39}$倍，温度变成$0.72$倍，亮度照旧。

它凭什么自己走过去？放的热一时多于漏的光，得了能量的气体星反而胀开、变凉，见[越丢越热](lesson:physics.astrophysics.virial-theorem#thm-negative-heat-capacity)。

再试重的星。${n=20}$时，${R\propto M^{19/23}}$。天狼星该是太阳的$1.82$倍大，量到的是$1.71$倍。角宿一该是$7.5$倍，量到的也是约$7.5$倍，上下差$0.5$。

后一个这样巧，多少有运气：太阳和它们烧法不同，角宿一又已经不年轻了。

中心的温度呢？${T\propto\frac MR\propto M^{4/23}}$。重到十倍，中心只热到一倍半。

边界情况：炉子还没有点着的星，不合「补得上」这一条。它的亮度照样由保温层定，只是没有哪个半径停得住，一直往小里缩。够重的缩到点着为止，太轻的见讲解末尾。

于是:term[主序]{id="physics.astrophysics.main-sequence"}为什么是一条线，也有了着落。成分一样时，质量定了:term[光度]{id="physics.astrophysics.luminosity"}，又定了半径，两样一起定了表面多热。每个质量，在:term[赫罗图]{id="physics.astrophysics.hertzsprung-russell-diagram"}（Hertzsprung–Russell diagram）上只有一个位置。

### 真的线为什么更陡

算出来是 3 次方，量到的却是 4 到 5 次方。毛病在「$\kappa$一样」。

小的星里面凉些、密些，重的元素还留着几个电子，挡光就厉害。当已知，这时$\kappa$大致和$\rho T^{-3.5}$成正比，叫作克拉默斯定律（Kramers' law），这里不推。

::anchor{id="thm-kramers-luminosity"}
**定理（不透明度随温度变时）**　条件和[光度由质量定](lesson:physics.astrophysics.mass-luminosity#thm-mass-luminosity)一样，只把$\kappa$换成${\kappa=\kappa_0\rho T^{-3.5}}$，$\kappa_0$在每颗星里处处一样，只看成分。那么${L\propto\frac{\bar m^{7.5}M^{5.5}}{\kappa_0R^{1/2}}}$。

:::proof
**证明**：第三步里的${L\propto\frac{R^4T^4}{\kappa M}}$照样成立。代进${\kappa\propto\kappa_0\frac M{R^3}T^{-3.5}}$，

$$
L\propto\frac{R^7T^{7.5}}{\kappa_0M^2} .
$$

再代${T\propto\frac{\bar mM}R}$，指数是${7-7.5=-\frac12}$和${7.5-2=5.5}$。
:::

读法：半径又回来了，可是只剩平方根的倒数，不大要紧。重的星也大一些，扣掉这一点，质量的指数是 5 上下。

边界情况：这条定律只管电子还绑在重元素上、靠它们挡光的时候。自由电子挡光的那一份不随温度变，它占了上风，就回到 3 次方。

所以太阳上下的星最陡。再重的星，里面热得电子全撞下来，$\kappa$降到只剩自由电子的一份，不再变，曲线就慢慢平下来。从天狼星到角宿一，次方是$3.9$。

比邻星到 B 只有$2.9$，又是另一回事。那样小的星从里到外都在翻滚，热不全靠光送，这一节的式子管不到它，见[恒星里的对流](lesson:physics.astrophysics.stellar-convection#def-convection-zone)。

### 不该拿来比的星，也落在线上

回到 1924 年。爱丁顿手里的$\kappa$是由原子的理论算来的，算出的星都亮了十倍上下。所以他让曲线穿过五车二（Capella）里亮的那一颗，用它来定高低。曲线的样子却不能动。

为什么会差十倍？他当时把星里的氢当作很少。这一处漏洞，第 5 题来追。

五车二是一颗胀得很大的星，气体很稀，当作理想气体没有人反对。太阳比水还密，克鲁格 60 更密，谁都不信它们还能算理想气体。

气体压得太紧就压不动了，里面不必那么热，也就不该那么亮。当年讲恒星的一生，靠的正是这个想法：星缩到太密，就越缩越暗。照它说，太阳该比曲线暗三四个:term[星等]{id="physics.astrophysics.magnitude"}（magnitude），只有它的十几分之一到四十分之一。所以 1924 年初把它们画上去时，谁都以为这几颗是不该拿来比的星。

结果太阳和克鲁格 60 都落在线上。这说明它们里面仍旧是理想气体。原子的电子给撞掉了，剩下的小得多，离挤满还远得很，见[维里定理与恒星的负热容](lesson:physics.astrophysics.virial-theorem)第 6 题。

### 能亮多久

家底和质量成正比，开销却按质量的好几次方涨。越重的星，越早破产。

四个氢核并成一个氦核，质量少掉千分之七。由[质能关系](lesson:physics.special-relativity.mass-energy#thm-mass-energy)，每千克氢放出${0.0071c^2\approx6.4\times10^{14}}$焦。

::anchor{id="thm-stellar-lifetime"}
**定理（能亮多久）**　一颗恒星质量是$M$，刚开始烧氢时，氢占质量的$X$。它一共烧得到全部质量的几成，记作$q$。每千克氢放出$\eta$，这段时间里的平均:term[光度]{id="physics.astrophysics.luminosity"}是$L$，光全靠烧氢供给。那么它靠氢能亮${t=\frac{qX\eta M}L}$。

读法：燃料除以开销。两颗星的$q$、$X$大致一样时，能亮多久就看$\frac ML$。

边界情况：说的只是烧氢的一段。氢烧完以后还有别的可烧，那是[恒星的老年](lesson:physics.astrophysics.stellar-evolution#thm-stage-time)的事。烧别的给得少，星又亮得多，那一段短得多。

太阳只有中间约一成烧得到，外面的不够热，也搅不进来。取${q=0.1}$，${X=0.70}$，光度取今天的，

$$
t=\frac{0.1\times0.70\times6.4\times10^{14}\times1.989\times10^{30}}{3.828\times10^{26}}\,\mathrm s\approx2.33\times10^{17}\,\mathrm s ,
$$

约$74$亿年。细算的太阳模型得约一百亿年，因为到最后烧掉的不止一成。太阳今年四十六亿岁，差不多过了一半。

别的星照$\frac ML$去比，太阳取一百亿年：

| 星 | 能亮多久 |
| --- | --- |
| 半人马座 α 的 B | 约$180$亿年 |
| 天狼星 | 约$8$亿年 |
| 角宿一 | 约$560$万年 |

宇宙今年一百三十八亿岁。所以和 B 一样重、成分也像太阳的星，至今没有一颗老死。天狼星那样重的:term[主序]{id="physics.astrophysics.main-sequence"}星，天上看见的都是后来才生的。

这个比法只准到几倍。细算的模型说，角宿一已经约$1250$万岁，比它「该有」的寿命还长。一个原因是，重的星中间在翻滚，搅得开，烧得到的不止一成。

轻的那一头，比邻星按$\frac ML$算是八千亿年。它从里到外都在翻滚，几乎全部的氢都烧得到，还要长好几倍。

### 两头到哪里为止

:term[质光关系]{id="physics.astrophysics.mass-luminosity-relation"}两头都有尽头。太轻的星，缩到最后中心也热不到能烧氢，点不着，见[恒星里的核反应](lesson:physics.astrophysics.stellar-fusion)。

太重的星，光压不再能略去，光多得要把外层吹走，见[辐射压强与最重的星](lesson:physics.astrophysics.eddington-limit#def-eddington-limit)。

## 几何图像

![两栏。上栏横轴是天数，从 0 到 3.96，纵轴是沿视线的速度，从负 120 到正 120 千米每秒。实线从 0 升到 107.5，再降到负 107.5。虚线正好相反，先降到负 111.5，再升到 111.5。两条线在 0 天、1.98 天和 3.96 天相交在 0。下栏是亮度，平平一条线，在 0 天、1.98 天、3.96 天各有一个浅浅的缺口](beta-aurigae.svg)

御夫座 β 的两颗星。上栏的速度已经扣掉了整对星的速度，朝我们来的算负。虚线的起伏大一点，所以画虚线的那颗轻一点。

两条线相交时，两颗星一前一后，都横着走，沿视线的速度是零。正是这时候一颗挡住另一颗，下栏就暗一下。缺口的深浅、宽窄只是示意，真的更浅。

![横轴是质量，纵轴是光度，都以太阳为单位，都是对数刻度。五个圆点从左下到右上依次是比邻星、半人马座 α 的 B、A、天狼星、角宿一，太阳是一个空心圈，在质量 1、光度 1。虚线是穿过太阳的三次方直线。半人马座 α 的 B 在虚线下面，天狼星和角宿一在虚线上面。一条短实线连着 B 和天狼星，比虚线陡](mass-luminosity.svg)

纵轴一格是一百倍，横轴一格是十倍。虚线是${L\propto M^3}$，高低由太阳定。实线那一段的次方是$4.8$。比邻星碰巧也在虚线附近，可是它不合定理的条件。

## 例题

### 例 1　称一对四天一圈的星

御夫座 β 是:term[食双星]{id="physics.astrophysics.eclipsing-binary"}。周期是$3.960$天，两颗星沿视线的速率最大是每秒$107.5$千米和$111.5$千米。由变暗的样子配出${i=76.8^\circ}$。

两颗各多重？相距多远？

**为什么想到这么做**：谱线给出两个速率，变暗给出$i$，[双星称重](lesson:physics.astrophysics.mass-luminosity#thm-binary-masses)要的全齐了。先求总和，再照速率的反比分开。

**推导**：${P=3.421\times10^5\,\mathrm s}$，${K_1+K_2=2.190\times10^5\,\mathrm{m/s}}$，${\sin i=0.9736}$。

$$
M_1+M_2=\frac{3.421\times10^5\times(2.190\times10^5)^3}{2\pi\times6.674\times10^{-11}\times0.9736^3}\,\mathrm{kg}\approx9.29\times10^{30}\,\mathrm{kg} ,
$$

合$4.67$个太阳。慢的那颗重，占$\frac{111.5}{219.0}$，是$2.38$个太阳。快的那颗是$2.29$个太阳。

相距${a=\frac{(K_1+K_2)P}{2\pi\sin i}\approx1.22\times10^{10}\,\mathrm m}$，约$17.6$个太阳半径，${R_\odot=6.957\times10^8\,\mathrm m}$。

2007 年由卫星测的光得到，两颗的半径是$2.76$和$2.57$个太阳。两颗中心在天上最近时，看上去隔着${a\cos i\approx4.0}$个太阳半径，小于半径之和$5.3$，大于两者之差。所以挡得住，又挡不全。

**白话**：八十多光年外的两颗星，单独一架望远镜分不开。一条会分开的暗线加上一点点变暗，就称到了百分之一。

### 例 2　由太阳估天狼星

天狼星是$2.063$个太阳重，$1.71$个太阳半径。由太阳出发，它该有多亮？量到的是$24.7$个太阳。

**为什么想到这么做**：两条定理都是比例，正好拿太阳当标准。一条说$\kappa$不变，一条说$\kappa$随温度一路降，真的应该在两者中间。成分当作和太阳一样。

**推导**：$\kappa$不变时，

$$
\frac L{L_\odot}=2.063^3\approx8.8 .
$$

$\kappa$照克拉默斯定律变时，

$$
\frac L{L_\odot}=\frac{2.063^{5.5}}{\sqrt{1.71}}\approx41 .
$$

量到的$24.7$夹在中间。差的那几倍，是保温层的厚薄。

天狼星比太阳稀，也热，$\kappa$该小一些。照同形状倒推，约是太阳的${\frac{8.8}{24.7}\approx0.36}$倍。可是里面还有自由电子那一份，不会照克拉默斯定律一直降下去。

**白话**：只知道多重、多大，就把亮度夹在了$9$和$41$之间，量到的正在里面。天狼星比太阳亮二十几倍，不是它的燃料特别，多半是它更热，裹得又薄。

## 常见误区

- 「知道了质量，就知道亮度，天上的星都一样。」天狼星的伴星和太阳差不多重，亮度只有太阳的约四十分之一。它是:term[白矮星]{id="physics.thermal-physics.white-dwarf"}（white dwarf），不靠热的气体撑着，定理里理想气体的一条就断了。
- 「既然半径从式子里消掉了，一颗星多大都行。」半径不影响漏多少光，可是影响炉子烧多快。太大了，中心凉，补不上，它就接着缩。点得着的星，停得下来的半径只有一个。
- 「重的星燃料多，所以活得久。」燃料多一倍，开销却多到约二十倍。燃料按 1 次方涨，:term[光度]{id="physics.astrophysics.luminosity"}按约 3 次方到 5 次方涨，越重反而越短命。
