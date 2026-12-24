---
id: physics.general-relativity.gravitational-redshift
title: |
  引力红移
goal: |
  会用等效原理推出引力红移，并估计高处的时钟比地面上的走得快多少。
prerequisites: [physics.general-relativity.einstein-equivalence-principle, physics.special-relativity.relativistic-doppler, physics.newtonian-mechanics.gravitational-potential]
minutes: 40
summary: |
  静态弱场里，静止的光源和接收器之间$\frac f{f_0}\approx1-\frac{\Phi_{\text{收}}-\Phi_{\text{发}}}{c^2}$，低处的钟走得慢。
status: reviewed
---

## 这一节要回答的问题

2010 年，美国一个研究所公布了一次实验。所里有两台极准的光学原子钟（optical atomic clock），用光纤连着比快慢。研究人员把其中一台垫高$33\,\mathrm{cm}$，再比一次。和垫高以前比，它走得快了一点点。

钟没有坏，也没有谁在动。只是放高了一点，时间怎么就过得快了？能快多少？

## 讲解

### 加速火箭里的频移

由:term[爱因斯坦等效原理]{id="physics.general-relativity.einstein-equivalence-principle"}（Einstein equivalence principle），静止在地面上的实验室，和加速的火箭分不出来。所以先看火箭里的光。

远离天体的火箭以固有加速度（proper acceleration）${\alpha=g}$加速。底部发出光，射向高$h$处的顶部。底部的钟量出，光的频率是$f_0$。

到发光时和火箭同速的惯性系（inertial frame）里看。光约经$\frac hc$到顶部。那时火箭已经有了速度，顶部以约${v=\frac{gh}c}$背着发光处退开。

::anchor{id="thm-rocket-shift"}
定理：火箭远离天体，固有加速度${\alpha=g}$，${gh\ll c^2}$，只保留一阶。低处相对火箭静止的光源发出光，发出处的钟量出频率为$f_0$。高$h$处相对火箭静止的接收器收到时，那里的钟量出${f\approx f_0\bigl(1-\frac{gh}{c^2}\bigr)}$。从高处往下发时，${f\approx f_0\bigl(1+\frac{gh}{c^2}\bigr)}$。

:::proof
**证明思路**：按时钟假设（clock hypothesis），加速的钟和此刻同速的惯性系里的钟走得一样快。所以多普勒公式照样只看相对速度。

由纵向多普勒效应（longitudinal Doppler effect，见[相对论多普勒效应](lesson:physics.special-relativity.relativistic-doppler#def-doppler-types)），接收器退开时

$$
\frac f{f_0}=\sqrt{\frac{1-\beta}{1+\beta}}\approx1-\beta,\qquad \beta=\frac vc=\frac{gh}{c^2} .
$$

那里写的是角频率，它和频率差一个因子$2\pi$，比值相同。

往下发时，底部迎着光赶来，${f\approx f_0(1+\beta)}$。

略去的有三样：光飞行时火箭的位移，$\beta^2$项，两端固有加速度的差。它们都是更高阶的小量。
:::

读法：光往上追的时候，接收器已经在背着它跑。追上时，波峰来得就稀一点。

### 引力红移

地面上静止的实验室，相对:term[局部惯性系]{id="physics.general-relativity.local-inertial-frame"}（local inertial frame）以$g$向上加速，和火箭一样（见[地面参考系](lesson:physics.general-relativity.einstein-equivalence-principle#thm-ground-frame)的定理）。所以火箭里的结论，搬到地面上照样成立。

::anchor{id="def-gravitational-redshift"}
在:term[引力场]{id="physics.general-relativity.gravitational-field"}（gravitational field）里，光从低处静止的光源传到高处静止的接收器，接收处的钟量出的频率比发出处的钟量出的低，这叫作:term[引力红移]{id="physics.general-relativity.gravitational-redshift"}（gravitational redshift）。从高处传到低处时频率变高，叫作引力蓝移（gravitational blueshift）。均匀引力场里升高$h$，${\frac{\Delta f}{f_0}\approx-\frac{gh}{c^2}}$，${\Delta f=f-f_0}$。

读法：光往上爬，频率变低。光往下落，频率变高。

为什么这样定义：名字借自[多普勒效应](lesson:physics.oscillations-waves.doppler-effect#def-doppler)（Doppler effect）的红移（redshift）、蓝移（blueshift）。可是这里光源和接收器都静止，不是谁在动，所以要另起一个名字。

它有多大：每升高$1\,\mathrm m$，相对频移（relative frequency shift）约$1.1\times10^{-16}$。眼睛当然看不出颜色变了。

边界情况：光源和接收器一样高时，没有引力红移。

### 引力时间延缓

现在从频率说到钟。:term[引力场]{id="physics.general-relativity.gravitational-field"}是静态（static）的，就是说它不随时间变。这时每个波峰走完这段路，花的时间都一样长，路上不会越积越多。所以低处发出$N$个波峰，高处就收到$N$个。

低处的钟记下，发出它们用了${\Delta\tau_{\text{下}}=\frac N{f_0}}$。高处的钟记下，收到它们用了${\Delta\tau_{\text{上}}=\frac Nf}$。两者之比是

$$
\frac{\Delta\tau_{\text{上}}}{\Delta\tau_{\text{下}}}=\frac{f_0}f\approx1+\frac{gh}{c^2} .
$$

同样的$N$个波峰，高处的钟走得多。

声波也是发出几个就收到几个。波源和观察者都相对介质静止时，接收频率却[等于发出频率](lesson:physics.oscillations-waves.doppler-effect)。那是因为两处的「每秒」当作一样长。这里的频率由各处自己的钟来计，两处的「每秒」不一样长。

::anchor{id="def-gravitational-time-dilation"}
静态的引力场里，静止在低处的钟比静止在高处的钟走得慢，这叫作:term[引力时间延缓]{id="physics.general-relativity.gravitational-time-dilation"}（gravitational time dilation）。均匀引力场里，高处和低处的钟快慢之比约为$1+\frac{gh}{c^2}$。

读法：放得越低，钟走得越慢。

为什么这样定义：它和:term[引力红移]{id="physics.general-relativity.gravitational-redshift"}是同一件事，一个说光，一个说钟。由:term[爱因斯坦等效原理]{id="physics.general-relativity.einstein-equivalence-principle"}，不论什么构造的钟，都慢得一样多。所以慢的是时间本身。

开头那台钟垫高了$33\,\mathrm{cm}$，照这个式子只快约$3.6\times10^{-17}$。照这样走八十年，也只多出约 90 纳秒。那次实验量到的是$(4.1\pm1.6)\times10^{-17}$，对得上。

边界情况有两种：

- 上下两只钟都静止，固有加速度都是$g$，快慢却不同。所以差别来自高度，不是加速度让钟变慢，这和时钟假设相容。
- [同时的相对性](lesson:physics.special-relativity.relativity-of-simultaneity)里说「钟的构造相同，走得一样快」，指的是同一个惯性系里静止的钟。静止在引力场里不同高度的钟，就不是这样。

### 引力势

高度差大了，:term[引力场]{id="physics.general-relativity.gravitational-field"}就不能当作均匀的。把天体当作中心处质量为$M$的质点，${g=\frac{GM}{r^2}}$。光沿半径从$r_{\text{发}}$传到$r_{\text{收}}$。

把这段路分成许多小段，第$i$段长$\Delta r_i$，近似均匀。取段里一点$\xi_i$处的$g(\xi_i)$，走过这一段，频率就乘以$1-\frac{g(\xi_i)\Delta r_i}{c^2}$。各段乘起来，只保留一阶：

$$
\frac f{f_0}\approx1-\frac1{c^2}\sum g(\xi_i)\,\Delta r_i .
$$

右边是黎曼和（Riemann sum）。分得越来越细时，

$$
\frac f{f_0}\approx1-\frac1{c^2}\int_{r_{\text{发}}}^{r_{\text{收}}}\frac{GM}{r^2}\,\dd r=1-\frac{GM}{c^2}\Bigl(\frac1{r_{\text{发}}}-\frac1{r_{\text{收}}}\Bigr) .
$$

::anchor{id="def-gravitational-potential"}
单位质量的引力势能（gravitational potential energy，见[引力势能与逃逸速度](lesson:physics.newtonian-mechanics.gravitational-potential#def-gravitational-potential)）叫作:term[引力势]{id="physics.general-relativity.gravitational-potential"}（gravitational potential），记作$\Phi$，引力势能${U=m\Phi}$。把天体当作中心处的质点，取无穷远处为零，${\Phi=-\frac{GM}r}$。均匀引力场里升高$h$，$\Phi$增加$gh$。

读法：引力势说的是一个地方有多「深」。越靠近天体越深，$\Phi$越小。

为什么这样定义：上式的括号乘以$GM$，正是$\Phi(r_{\text{收}})-\Phi(r_{\text{发}})$。所以频移只看两头的引力势之差。$\Phi$的梯度（gradient）是$-\vb g$。

边界情况：$\Phi$的零点可以随便取，改了零点，差不变。取无穷远处为零时，$\Phi$处处为负。越往下它越负，钟越慢。

::anchor{id="thm-redshift-potential"}
定理：静态的弱引力场（weak gravitational field，${|\Phi|\ll c^2}$）里，光从引力势为$\Phi_{\text{发}}$处静止的光源传到$\Phi_{\text{收}}$处静止的接收器，${\frac f{f_0}\approx1-\frac{\Phi_{\text{收}}-\Phi_{\text{发}}}{c^2}}$。静止在$\Phi$处的钟和离天体很远处（${\Phi=0}$）静止的钟相比，快慢之比${\dv{\tau}{t}\approx1+\frac{\Phi}{c^2}}$，$t$是远处那只钟的读数。

:::proof
**证明思路**：先看前一半。光沿半径走时，就是上面的黎曼和。走别的路、在别的场里，也分成小段，每段乘以$1-\frac{\Delta\Phi_i}{c^2}$。只保留一阶，加起来只剩两头的$\Phi$之差。

再把接收处放到很远处，照上面数波峰的办法，就得到后一半。
:::

读法：知道两头各有多深，频率变多少就定了，和光走哪条路无关。钟所在的地方越深，钟越慢。

## 几何图像

![左右两个火箭是在发光时和火箭同速的惯性系里看到的两个时刻。左边是发光时，火箭在这个惯性系里静止，底部的光源向上发出光，顶部有接收器，两者相距 h。右边是光到达顶部的接收器时，火箭已经升高，正以速度 v 向上运动。两个时刻的火箭左右错开画，其实没有左右移动；水平虚线标出发光时火箭底部的高度。两段光画成同样的波长。最右边的箭头表示火箭的加速度 g。升高的距离和速度都夸大了](rocket-shift.svg)

两个时刻的火箭左右错开画，其实没有左右移动。这个惯性系里光的波长不变，接收器却背着光退开，量出的频率就低了。升高和速度都夸大了。

:::anim{component="function-plot"}
range: { x: [1, 4], y: [0, 1.2] }
functions:
  - expr: "1 - 1/x"
    label: |
      引力势之差$\Phi(r)-\Phi(R)$
  - expr: "x - 1"
    label: |
      按$gh$算（$h=r-R$）
:::

横轴是到地心的距离$r$和地球半径$R$之比，图上写作 x。纵轴以$\frac{GM}R$为单位。

蓝线按:term[引力势]{id="physics.general-relativity.gravitational-potential"}算。橙线把$g$当作不变，按$gh$算。两条线在${x=1}$相切：高度比$R$小得多时，用$gh$就够了，再高就偏大。

## 例题

### 例 1　庞德-雷布卡实验

1960 年发表的庞德-雷布卡实验（Pound–Rebka experiment）里，伽马射线（gamma ray）在塔里竖直向下走过$22.5\,\mathrm m$。塔底的钟量出的频率，比塔顶的高多少（相对量）？

要用多普勒效应抵消它，塔顶的源应以多大速度朝哪边动？取${g=9.8\,\mathrm{m/s^2}}$，${c=3.00\times10^8\,\mathrm{m/s}}$。

**为什么想到这么做**：塔高比地球半径小得多，按:term[均匀引力场]{id="physics.general-relativity.gravitational-field"}算。往下走是引力蓝移，就让源向上运动，用多普勒红移抵消。

**推导**：频率高出的相对量是

$$
\frac{\Delta f}{f_0}\approx\frac{gh}{c^2}=\frac{9.8\times22.5}{(3.00\times10^8)^2}\approx2.45\times10^{-15} .
$$

源以$v$向上运动，塔底收到的频率再乘以约$1-\frac vc$。令${\frac vc=\frac{gh}{c^2}}$，得

$$
v=\frac{gh}c\approx7.4\times10^{-7}\,\mathrm{m/s} .
$$

照这个速度，一小时才挪不到$3\,\mathrm{mm}$，频移就已经抵消了。这么小的频移，当时靠穆斯堡尔效应（Mössbauer effect）才分辨得出。结果和预言符合到约$10\%$，后来改进到约$1\%$。

## 常见误区

- 「摆钟搬到高山上走得慢，可见高处的钟走得慢。」摆钟变慢是$g$变小、受力变了（[单摆与复摆](lesson:physics.oscillations-waves.pendulums)第 2 题）。高处的原子钟其实走得快。
- 「天体光谱的红移都是:term[引力红移]{id="physics.general-relativity.gravitational-redshift"}。」远离的天体有多普勒红移（[相对论多普勒效应](lesson:physics.special-relativity.relativistic-doppler)第 3 题）。远方星系的红移主要是:term[宇宙学红移]{id="physics.general-relativity.cosmological-redshift"}（cosmological redshift），见[那一节](lesson:physics.general-relativity.cosmological-redshift)。[诺特定理](lesson:physics.analytical-mechanics.noether-theorem)第 8 题说的就是它。
