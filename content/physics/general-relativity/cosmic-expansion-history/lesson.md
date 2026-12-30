---
id: physics.general-relativity.cosmic-expansion-history
title: |
  宇宙的膨胀历史
goal: |
  会求物质主导、辐射主导和暗能量主导时尺度因子随时间的变化，估计宇宙的年龄，并说出暗物质、暗能量是由什么观测推断的。
prerequisites: [physics.general-relativity.friedmann-equations, physics.general-relativity.cosmological-redshift]
minutes: 114
summary: |
  膨胀先变慢、后变快。由$H$怎样随$a$变，算出宇宙的年龄。
status: reviewed
---

## 这一节要回答的问题

20 世纪 90 年代中期，天文学家碰到一件尴尬的事。照当时许多人喜欢的模型，宇宙只有九十来亿岁。银河系里最老的星团，估出来却有一百四五十亿岁。孩子怎么会比母亲老？

## 讲解

### 一种东西当家

[弗里德曼方程](lesson:physics.general-relativity.friedmann-equations)那一节解过一个例子。空间平直，里面只有物质，$a$就正比于$t^{2/3}$。换成别的东西，办法照旧：先看密度怎样随$a$变，再由第一条方程求出$\dot a$。

::anchor{id="thm-single-component"}
**定理（只有一种东西的平直宇宙）**　设时空合乎:term[宇宙学原理]{id="physics.general-relativity.cosmological-principle"}（cosmological principle），:term[爱因斯坦场方程]{id="physics.general-relativity.einstein-field-equations"}（Einstein field equations）成立，空间平直，${k=0}$，此刻${H>0}$。宇宙里只有一种东西，密度${\rho>0}$，:term[状态参数]{id="physics.general-relativity.equation-of-state-parameter"}（equation-of-state parameter）$w$是常数，${w\ge-1}$，:term[宇宙学常数]{id="physics.general-relativity.cosmological-constant"}（cosmological constant）也算一种，${w=-1}$。则${w>-1}$时，往回倒，:term[尺度因子]{id="physics.general-relativity.cosmic-scale-factor"}（scale factor）$a$在有限的时间里到零，从那一刻数起:term[宇宙时]{id="physics.general-relativity.cosmic-time"}（cosmic time）$t$，${a\propto t^{\frac2{3(1+w)}}}$，${H=\frac2{3(1+w)\,t}}$。${w=-1}$时，$H$是常数，${a\propto e^{Ht}}$。

:::proof
**证明**：记${n=\frac{3(1+w)}2}$。宇宙里只有它，流体方程（fluid equation）管的就是它自己。所以[密度随膨胀的变化](lesson:physics.general-relativity.friedmann-equations#thm-density-scaling)用得上，给出${\rho\propto a^{-2n}}$，${w=-1}$时密度本来就不变。

空间平直，由[第一弗里德曼方程](lesson:physics.general-relativity.friedmann-equations#thm-friedmann-first)，$H^2$正比于$\rho$。它一直不是零，此刻又是正的，所以$H$一直取正号：

$$
H=C\,a^{-n},\qquad \dot a\,a^{n-1}=C ,
$$

$C$是正的常数。${n>0}$时，左边是$\frac1n\,a^n$的导数，所以$a^n$匀速地增大。往回倒，它在有限的时间里减到零。从那一刻数起，${a^n=nCt}$，于是${a\propto t^{1/n}}$，${H=\frac{\dot a}a=\frac1{nt}}$。

${n=0}$时，$H$就是常数$C$。${\dot a=Ca}$的[解](lesson:math.ode.separable#thm-separation)是${a\propto e^{Ct}}$。
:::

读法：$w$越小，胀起来稀得越慢，$a$随$t$长的幂次就越高。

| 只有 | $w$ | $a$ | $H$ |
| --- | --- | --- | --- |
| 辐射 | $\frac13$ | ${\propto t^{1/2}}$ | $\frac1{2t}$ |
| 物质 | $0$ | ${\propto t^{2/3}}$ | $\frac2{3t}$ |
| 宇宙学常数 | $-1$ | ${\propto e^{Ht}}$ | 常数 |

前两行里，$H$和$\frac1t$是同一个量级。所以量出$H$，就大致知道宇宙多大岁数。

第三行不行。往回倒，$a$越来越小，却在任何时刻都不是零，没有开头。它和稳恒态宇宙是同一个函数，见[宇宙学原理与 FLRW 度规](lesson:physics.general-relativity.flrw-metric)第 8 题。

边界情况：${a=0}$那一刻，前两行的密度是无穷大。这不是观测到的事，是把式子一直倒回去的结果。极早的时候物质是什么样子，现在没有人知道，式子在那里也就靠不住。这一节说宇宙多少岁，都从式子给出的这个零点数起。

### 年龄是一个积分

真的宇宙里，几样东西都有。先不管$a(t)$是什么样子，只问从一个大小胀到另一个大小，花了多久。

::anchor{id="thm-cosmic-age"}
**定理（宇宙的年龄，age of the universe）**　在:term[FLRW 度规]{id="physics.general-relativity.flrw-metric"}（Friedmann–Lemaître–Robertson–Walker metric）里，$t$是:term[宇宙时]{id="physics.general-relativity.cosmic-time"}，:term[尺度因子]{id="physics.general-relativity.cosmic-scale-factor"}$a$今天取$1$。设$a$从任意小的正数一直增大到今天，导数连续并且处处大于零，尺度因子是$a$时的:term[哈勃参数]{id="physics.general-relativity.hubble-parameter"}（Hubble parameter）是$H(a)$。则${0<a_1<a_2\le1}$时，从$a_1$胀到$a_2$用的时间是${\int_{a_1}^{a_2}\frac{\dd a}{a\,H(a)}}$。积分${\int_0^1\frac{\dd a}{a\,H(a)}}$收敛时，它叫作宇宙的年龄，记作$t_0$。

证明只要一步。${\dot a=aH}$处处大于零，可以拿$a$当变量，${\dd t=\frac{\dd a}{\dot a}=\frac{\dd a}{aH}}$。

读法：每一小段涨幅，除以那时的快慢，全加起来。胀得慢的时候，花的时间就多。

$H(a)$从哪里来？今天量出$H_0$和各个$\Omega$，[那条定理](lesson:physics.general-relativity.friedmann-equations#thm-hubble-history)就给出从前每个大小时的$H$。

边界情况：积分不一定收敛。只有:term[宇宙学常数]{id="physics.general-relativity.cosmological-constant"}时，$H$不变，$\int_0^1\frac{\dd a}a$发散，这样的宇宙谈不上年龄。有物质或辐射，又一直在胀，$a$很小时$\dot a$就很大，积分收敛。

要是一直以今天的快慢匀速地胀，年龄就是$\frac1{H_0}$，约$140$亿年，[FLRW 度规那一节](lesson:physics.general-relativity.flrw-metric)的例 2 算过。膨胀要是一直在变慢，从前就胀得更快，年龄比它短。反过来，年龄要比$\frac1{H_0}$还长，从前就得有一段时间胀得比今天慢。

### 物质加宇宙学常数

辐射今天不到万分之一。最近的一百多亿年里，不计它几乎没有影响。只留下物质和:term[宇宙学常数]{id="physics.general-relativity.cosmological-constant"}，空间又取平直的，$a(t)$就写得出来。

::anchor{id="thm-lcdm-solution"}
**定理（物质加宇宙学常数的解）**　设时空合乎:term[宇宙学原理]{id="physics.general-relativity.cosmological-principle"}，:term[爱因斯坦场方程]{id="physics.general-relativity.einstein-field-equations"}成立，空间平直，今天的:term[尺度因子]{id="physics.general-relativity.cosmic-scale-factor"}$a$取$1$，:term[哈勃常数]{id="physics.general-relativity.hubble-constant"}（Hubble constant）${H_0>0}$。宇宙里只有物质（${w=0}$）和宇宙学常数，物质自己满足流体方程。今天的:term[密度参数]{id="physics.general-relativity.density-parameter"}（density parameter）${\Omega_{\mathrm m}>0}$，${\Omega_\Lambda>0}$，相加是$1$。从${a=0}$数起:term[宇宙时]{id="physics.general-relativity.cosmic-time"}$t$，则$a$一直增大，${a(t)=\Bigl(\frac{\Omega_{\mathrm m}}{\Omega_\Lambda}\Bigr)^{1/3}\sinh^{2/3}\Bigl(\frac32\sqrt{\Omega_\Lambda}\,H_0t\Bigr)}$，年龄是${t_0=\frac2{3H_0\sqrt{\Omega_\Lambda}}\operatorname{arsinh}\sqrt{\frac{\Omega_\Lambda}{\Omega_{\mathrm m}}}}$。

$\operatorname{arsinh}$是双曲正弦（hyperbolic sine）的反函数，${\operatorname{arsinh}y=\ln\bigl(y+\sqrt{y^2+1}\bigr)}$，见[双曲函数](lesson:math.calculus.hyperbolic-functions)第 6 题。

:::proof
**证明**：由[从前胀得多快](lesson:physics.general-relativity.friedmann-equations#thm-hubble-history)的定理，乘上$a^2$，

$$
\dot a^2=H_0^2\Bigl(\frac{\Omega_{\mathrm m}}a+\Omega_\Lambda a^2\Bigr).
$$

右边总是正的，今天又在胀，所以$\dot a$一直取正号。令${u=a^{3/2}}$，则${\dot u=\frac32\sqrt a\,\dot a}$，

$$
\dot u=\tfrac32H_0\sqrt{\Omega_{\mathrm m}+\Omega_\Lambda u^2} .
$$

根号里是常数加平方，正合双曲函数的恒等式。令${u=\sqrt{\frac{\Omega_{\mathrm m}}{\Omega_\Lambda}}\,\sinh\theta}$，根号就成了$\sqrt{\Omega_{\mathrm m}}\cosh\theta$。左边是$\sqrt{\frac{\Omega_{\mathrm m}}{\Omega_\Lambda}}\cosh\theta\;\dot\theta$。约掉$\cosh\theta$，

$$
\dot\theta=\tfrac32\sqrt{\Omega_\Lambda}\,H_0 .
$$

$\theta$匀速地增大，在${a=0}$时是零。所以${\theta=\frac32\sqrt{\Omega_\Lambda}\,H_0t}$，换回$a$就是要证的式子。令${a=1}$，${\sinh\theta=\sqrt{\frac{\Omega_\Lambda}{\Omega_{\mathrm m}}}}$，解出$t$，就是年龄。
:::

读法：早期像只有物质的宇宙，晚期像只有宇宙学常数的宇宙。一个函数把两头接了起来。两头各验一下。

- $t$很小时，用${\sinh x\approx x}$。$\Omega_\Lambda$约掉，剩下${a\approx\bigl(\frac32\sqrt{\Omega_{\mathrm m}}\,H_0t\bigr)^{2/3}}$。系数里是$\sqrt{\Omega_{\mathrm m}}\,H_0$，不是$H_0$，见[弗里德曼方程](lesson:physics.general-relativity.friedmann-equations)「拿它来算距离」那一段。
- $t$很大时，用${\sinh x\approx\frac12e^x}$，得到${a\propto e^{\sqrt{\Omega_\Lambda}H_0t}}$。$H$越来越接近$\sqrt{\Omega_\Lambda}\,H_0$，不再往零走。

边界情况：晚期的话，靠的是真空的密度真的一点也不变。这是假设，后面还要说。

### 从变慢到变快

::anchor{id="thm-acceleration-onset"}
**定理（什么时候开始变快）**　条件和记号同[物质加宇宙学常数的解](lesson:physics.general-relativity.cosmic-expansion-history#thm-lcdm-solution)。令${a_*=\Bigl(\frac{\Omega_{\mathrm m}}{2\Omega_\Lambda}\Bigr)^{1/3}}$。则${a<a_*}$时${\ddot a<0}$，${a>a_*}$时${\ddot a>0}$。

:::proof
**证明**：把:term[宇宙学常数]{id="physics.general-relativity.cosmological-constant"}写成[真空的密度](lesson:physics.general-relativity.friedmann-equations#def-vacuum-density)$\rho_\Lambda$。[第二弗里德曼方程](lesson:physics.general-relativity.friedmann-equations#thm-friedmann-second)就成了

$$
\frac{\ddot a}a=-\frac{4\pi G}3\,(\rho_{\mathrm m}-2\rho_\Lambda)=-H_0^2\Bigl(\frac{\Omega_{\mathrm m}}{2a^3}-\Omega_\Lambda\Bigr).
$$

$a$增大时，括号里一直减小，只在$a_*$处变号。
:::

读法：物质稀到只有真空的两倍密时，膨胀由减速转为加速。

取物质三成、真空七成，得${a_*\approx0.60}$，也就是${z\approx0.67}$。那时物质仍比真空密。两种密度相等还要晚一些，在${z\approx0.33}$，见[弗里德曼方程](lesson:physics.general-relativity.friedmann-equations)的例 2。

真空每一份连同负的压强，抵得上两份。所以不必等到它更密，就先占了上风。

边界情况：真空的一份不到总密度的$\frac13$时，$a_*$比$1$大。这样的宇宙，今天还在减速。

「变快」说的是$\dot a$在增大。盯住一个远方的星系，它的:term[退行速度]{id="physics.general-relativity.recession-velocity"}（recession velocity）在增大。:term[哈勃参数]{id="physics.general-relativity.hubble-parameter"}却一直在减小，因为总密度一直在减小。${\dot a=aH}$，$a$长得比$H$降得快，两件事就可以同时成立。

### 一张时间表

把辐射也放回去，历史就分成三段。物质、真空仍取三成和七成。再取${H_0=70\,\mathrm{km/(s\cdot Mpc)}}$，${\Omega_{\mathrm r}=8.5\times10^{-5}}$，这几个数都是取整的。年份由年龄的积分算出。

| 哪一样最密 | 到什么时候为止 | $a$大致怎样变 |
| --- | --- | --- |
| 辐射 | 约$5$万年，${z\approx3500}$ | ${\propto t^{1/2}}$ |
| 物质 | 约$98$亿年，${z\approx0.33}$ | ${\propto t^{2/3}}$ |
| 真空 | 今天约$135$亿年，还没有完 | 渐渐接近指数 |

交界处是慢慢过渡的，右边一列在每段的中间才准。

早期不光密，还热。宇宙里到处有一种微弱的光。它今天的谱和$2.725$开的:term[黑体辐射]{id="physics.thermal-physics.blackbody-radiation"}（blackbody radiation）合得极好，见[黑体辐射与普朗克定律](lesson:physics.thermal-physics.blackbody-radiation)第 4 题。

往回倒，每个:term[光子]{id="physics.quantum-mechanics.photon"}（photon）的能量[按$\frac1a$变大](lesson:physics.general-relativity.cosmological-redshift#thm-momentum-redshift)。头几分钟以后，这种光子的总数几乎没有变过。于是谱的样子也不变，只是换了一个温度，见[宇宙学红移](lesson:physics.general-relativity.cosmological-redshift)第 7 题（4）：

$$
T=2.725\,\mathrm K\times(1+z) .
$$

这条式子查得到。远处的气体云泡在这种光里，里面的原子和分子被它激发，激发了多少，就像一支温度计。在$z$是$2$、$3$的地方量过，温度和式子合得上。

${z\approx3500}$时，约是$9600$开。再晚一些，出了一件大事。

::anchor{id="def-recombination"}
早期宇宙冷到约三四千开时，自由的电子和质子结合成氢原子。这个过程叫作:term[复合]{id="physics.general-relativity.recombination"}（recombination）。

读法：热的时候，电子和质子各飞各的，凉下来才拴得住。名字里的「复」没有道理，在那以前，它们没有大批地结合过。氦核把电子拴得更紧，在更热的时候就已经结合好了。

为什么单给它起名：自由的电子会把光散射到四面八方，光走不远，宇宙像一团雾。原子几乎不挡这些光。所以复合以后，雾散了。

为什么要冷到这样低？拆开一个氢原子，要的能量约是$3000$开时平均一个光子的二十倍。可是每个质子摊得到十几亿个光子，见[光子气体与斯特藩-玻尔兹曼定律](lesson:physics.thermal-physics.photon-gas)例 2。能量特别高的只占极小一撮，在那以前也够拆。

边界情况：约万分之几的电子一直没有结合上。几亿年后，第一批星的光又把星系之间的氢拆开了。那时气体已经很稀，绝大部分光照样穿得过去。

::anchor{id="def-cosmic-microwave-background"}
复合以后放行、今天从各个方向到达的那一片光，叫作:term[宇宙微波背景]{id="physics.general-relativity.cosmic-microwave-background"}（cosmic microwave background）。

读法：它是雾散的那一刻留下的照片。

放行的时候${z\approx1090}$，宇宙约$37$万岁，温度约$3000$开。那时处处都有热气体，所以今天从每个方向，都收得到它。

为什么单给它起名：靠光往回看，最早只看得到这里。再早就在雾里。它又记下了那时宇宙各处的样子，后面几件事都要用它。

反例：银河系里的尘埃也发微波。它不是从雾里放行的，不算，做图时要先扣掉。

微波背景上十万分之一的起伏、轻元素怎样合成、更早的暴胀（inflation），这里不讲。

### 暗能量：暗了两成的超新星

时间表里最后一段，有什么凭据？[宇宙学红移](lesson:physics.general-relativity.cosmological-redshift)那一节留下一个办法：找许多本来一样亮的灯，量它们的$z$和亮度。

::anchor{id="def-standard-candle"}
:term[光度]{id="physics.astrophysics.luminosity"}（luminosity）已经知道，或者能由别的量得到的特征定出来的光源，叫作标准烛光（standard candle）。

读法：本来多亮，心里有数，看上去多暗，就说明多远。

为什么要它：:term[光度距离]{id="physics.general-relativity.luminosity-distance"}（luminosity distance）由光度和收到的:term[能流]{id="physics.oscillations-waves.energy-flux"}（energy flux）定义。能流量得到，缺的是光度。反例：随手挑一个星系，不知道别的，就当不了。星系大的大、小的小，年轻时又比老了亮。

好用的灯是 Ia 型超新星（Type Ia supernova），一种整颗星炸开的爆发。最亮时，一颗抵得上几十亿个太阳。它们并不天生一样，可是亮的那些暗下去得慢。照这条规律改正以后，彼此只差一成半上下。

它们为什么差不多亮，见[白矮星与钱德拉塞卡极限](lesson:physics.thermal-physics.white-dwarfs)第 7 题。

1998 年，两个小组各自公布了结果，一组有十几颗远处的超新星，一组有四十二颗。领头的是施密特（Brian Schmidt）、里斯（Adam Riess）和珀尔马特（Saul Perlmutter）。这件事要分三层说。

- 观测到的，是红移和亮度。在${z\approx0.5}$处，这些超新星比预想的暗。
- 推断的，是膨胀在变快。
- 假设的，是:term[宇宙学常数]{id="physics.general-relativity.cosmological-constant"}。它是最省事的解释。

暗怎么会牵到膨胀？红移定了，从那时到今天$a$变为几倍就定了，这里是$1.5$倍。今天的快慢也取定。

从前要是胀得没有原来想的那样快，涨到$1.5$倍花的时间就更长。光多走了一段路，灯就更远、更暗。从前没有那样快，今天却一样快，中间就减速得少，甚至加过速。

要分清是哪一种，得有一条线来比，[二阶式子](lesson:physics.general-relativity.cosmological-redshift#thm-second-order-distance)给了一条。式子里的${q_0=-\frac{\ddot a\,a}{\dot a^2}}$取今天的值，它是零，就是今天的膨胀既不变快、也不变慢。取定$H_0$，只看$z$足够小的地方。光度距离比${q_0=0}$的那条线高，今天的膨胀就在变快。

${z=0.5}$不算小，不能用二阶式子，要直接算积分，见例 2。能不能不加速也凑出这样暗，见第 5 题。

由第一层到第二层，还要几个前提。

- 远处和近处的超新星，一样标准。
- 光没有在路上被尘埃挡掉。
- 宇宙用得上:term[FLRW 度规]{id="physics.general-relativity.flrw-metric"}。

这些前提后来都查过。例如，要是尘埃在作怪，越远就该暗得越多。更远的、$z$超过$1$的超新星，却没有照这样继续变暗。它们和「从前减速、后来加速」的历史合得上。

另有一条不靠超新星的路。:term[微波背景]{id="physics.general-relativity.cosmic-microwave-background"}说空间几乎平直，星系团说物质只够三成，缺的七成也要这一份来补。

::anchor{id="def-dark-energy"}
用:term[弗里德曼方程]{id="physics.general-relativity.friedmann-equations"}（Friedmann equations）说今天的膨胀在变快，物质以外，就还得有一份密度为正、压强${p<-\frac13\rho c^2}$、又不聚成团的东西。不管它究竟是什么，这一份叫作:term[暗能量]{id="physics.general-relativity.dark-energy"}（dark energy）。

读法：它是一个空位的名字。只说这里得有什么，没有说那是什么。

压强的条件从哪里来：第二条方程里，要${\rho+\frac{3p}{c^2}}$是负的，它才往加速的一边出力。这只是起码的。物质还在往减速的一边拉，压强要低多少才胜得过它，看两者各有多少。

为什么不直接叫宇宙学常数：宇宙学常数是其中最简单的一种，${w=-1}$，密度一点不变。暗能量的密度要是会变，就不是它。

量下来，要是$w$是常数，它和$-1$的差在百分之几以内。

2024 年起，DESI 巡天（Dark Energy Spectroscopic Instrument）陆续公布了量出的距离。用到的星系和类星体（quasar），先是几百万个，后来是一千多万个。把这些距离和微波背景、超新星合起来看，有迹象说暗能量的密度在随时间变。把握还不够，没有定论。

边界情况：也可能根本没有这样一份东西，要改的是大尺度上的:term[场方程]{id="physics.general-relativity.einstein-field-equations"}。那时，这个名字指的就只是一笔差额。

### 暗物质：六分之五看不见

太阳系里，离太阳越远的行星走得越慢，[速率](lesson:physics.newtonian-mechanics.gravitation#thm-circular-orbit)和$\sqrt r$成反比，因为质量几乎全在中心。旋涡星系的光也聚在中间。照理，外围的气体也该越远越慢。

1970 年前后，鲁宾（Vera Rubin）和福特（Kent Ford）量了仙女座星系。后来许多星系都量过，外围的转速差不多是平的，不往下降。要拉住转得这样快的气体，里面的质量得比看得见的多得多。

同样的事，不止一处看到。

| 看到什么 | 说明什么 |
| --- | --- |
| 星系外围转得太快 | 有许多看不见的质量 |
| 星系团里的星系跑得太快，照看得见的质量早该散了（茨维基，Fritz Zwicky，1933 年） | 同上 |
| 星系团使背后来的光偏折得太多，见[引力透镜](lesson:physics.general-relativity.gravitational-lensing) | 同上，而且不靠星系跑多快 |
| :term[微波背景]{id="physics.general-relativity.cosmic-microwave-background"}的起伏、早期合成的氘有多少 | 普通物质只占全部物质的约六分之一 |

::anchor{id="def-dark-matter"}
不发光、不吸收也不散射光，只由引力显出来的物质，又聚得成团、压强可以不计，并且既不是普通物质，也不是由普通物质塌成的，叫作:term[暗物质]{id="physics.general-relativity.dark-matter"}（dark matter）。普通物质指质子、中子、电子，和由它们组成的东西。

读法：看不见，却照样产生引力。它和普通物质一样，按$a^{-3}$变稀，一样使膨胀变慢。

为什么要排除普通物质：前三行只说有东西看不见。熄灭的星、冷的气体、冷透的:term[中子星]{id="physics.astrophysics.neutron-star"}（neutron star），也几乎看不见。由星塌成的:term[黑洞]{id="physics.general-relativity.black-hole"}（black hole）也一样，星原先就是普通物质。

是第四行说，它们加起来也不够。那一行数的，是宇宙早期有多少质子和中子。后来它们变成了星，变成了黑洞，都已经算在那六分之一里。

反例：中微子（neutrino）不发光，也不是普通物质。可是它太轻，跑得太快，很难聚成星系那样的团，照这个定义就不算。它在全部物质里，只占很小的一份。

第四行里，有一条道理不难懂。雾散的时候，各处的冷热只差约十万分之几，由此推出，热气体的疏密只差万分之一上下。物质为主的时期，疏密的差别大致跟着$a$一起长大，这里不证。从那时到今天，$a$变为约一千一百倍，差别也不过一成左右，来不及聚成星系。

可是星系早就有了。所以得有一种东西，雾里的光推不动它，雾散以前就先聚拢起来。雾一散，普通的气体才落进它聚好的坑里。这样的东西，不会是由原子拆开的电子和质子。

所以今天的账是这样的：普通物质约$5\%$，暗物质约$25\%$，:term[暗能量]{id="physics.general-relativity.dark-energy"}约$70\%$。

暗物质是什么，不知道。许多人猜是一种没有见过的粒子，找了几十年，还没有直接测到。

也有人不加物质，去改引力的定律。这样做，单个星系的转速大多合得上。要把星系团、微波背景也一起合上，就难得多，眼下还没有一种改法样样都合得好。

### 哈勃常数之争

::anchor{id="def-hubble-tension"}
由早期宇宙推出来的:term[哈勃常数]{id="physics.general-relativity.hubble-constant"}，和在近处量出来的，相差远大于两边标出的误差。这件事叫作哈勃常数之争（Hubble tension）。

| 办法 | 怎样得到 | $H_0$，单位$\mathrm{km/(s\cdot Mpc)}$ |
| --- | --- | --- |
| 从早期推 | 冷热斑的真实大小由早期的物理算出，量它张多大的角，再由膨胀的模型推到今天 | ${67.4\pm0.5}$ |
| 在近处量 | :term[视差]{id="physics.astrophysics.parallax"}（parallax）定出:term[造父变星]{id="physics.astrophysics.cepheid-variable"}（Cepheid variable）的:term[光度]{id="physics.astrophysics.luminosity"}，造父变星定出近处超新星的光度，再去量远处的超新星 | ${73.0\pm1.0}$ |

两者差$5.6$，两边的误差合起来约是${\sqrt{0.5^2+1.0^2}\approx1.1}$。差了约五倍。

读法：要是两边的误差都估对了，碰巧差这么多，机会不到百万分之一。

为什么值得单起一个名字：它有两种可能的来历，都要紧。也许某一边有一个没有查出来的毛病。也许两边都没有错，是中间那个由早期推到今天的模型少了东西。现在不知道是哪一种。

边界情况：别的量法也有，例如用:term[红巨星]{id="physics.astrophysics.red-giant"}（red giant）代替造父变星，得数落在两者之间。它们的误差还太大，分不出高下。

## 几何图像

![对数坐标的图。横轴是时间，从 1 年到 1000 亿年，每个刻度 100 倍。竖轴是尺度因子 a，从 10 的负 6 次方到 100，每个刻度 100 倍。一条强调色的粗线从左下升到右上，先是直的，过了约 5 万年稍稍变陡，快到今天时开始向上弯，以后越来越陡。线上有三个圆点，从左到右标着「约 5 万年，9600 开」「复合，约 37 万年，3000 开」「今天，2.7 开」。两条斜的虚线接着前面的直线段画下去，都落在粗线的下面，标着「一直是辐射」和「一直是物质」。另有两条竖的点线，分别在约 5 万年和约 98 亿年处，隔开三段。三段的顶上依次写着辐射为主、物质为主、真空为主。](history.svg)

:term[尺度因子]{id="physics.general-relativity.cosmic-scale-factor"}随时间的变化，参数照时间表里的一组。两根轴都按倍数刻，幂函数就是直线，幂次是线的陡缓。粗线两次离开原来的方向，正是换了当家的。

在这样的轴上，真空为主的一段挤在最右边。可是到今天，它已经有三十多亿年了。

:::anim{component="function-plot"}
range: { x: [-190, 110], y: [0, 2.4] }
functions:
  - expr: "((1-l)/l)^(1/3) * sinh(max(0, 1.5*sqrt(l)*x/139.7 + asinh(sqrt(l/(1-l)))))^(2/3) + 0*sqrt(1.5*sqrt(l)*x/139.7 + asinh(sqrt(l/(1-l))) + 0.003)"
    label: |
      物质加宇宙学常数
  - expr: "max(0, 1 + 1.5*x/139.7)^(2/3) + 0*sqrt(1.003 + 1.5*x/139.7)"
    label: |
      只有物质
  - expr: "1 + x/139.7 + 0*sqrt(1.001 + x/139.7)"
    label: |
      匀速
points:
  - { x: "0", y: "1" }
sliders:
  - name: l
    min: 0.05
    max: 0.9
    step: 0.05
    default: 0.7
    label: |
      宇宙学常数$\Omega_\Lambda$
:::

横轴（图上写作 x）是离今天多少亿年，负数是从前。纵轴（图上写作 y）是$a$。空间都是平直的，${H_0=70\,\mathrm{km/(s\cdot Mpc)}}$，圆点是今天。

三条线在圆点相切，因为今天的大小、今天的快慢都一样。往左走到零的地方，就是那个宇宙的开头。$\Omega_\Lambda$越大，开头越早，以后也胀得越快。

## 例题

### 例 1　比宇宙还老的星

取${H_0=70\,\mathrm{km/(s\cdot Mpc)}}$，${\frac1{H_0}\approx139.7}$亿年，辐射不计。

(1) 90 年代许多人喜欢的模型，空间平直，只有物质。它给出宇宙多少岁？

(2) 保持平直，物质减到三成，其余七成换成:term[宇宙学常数]{id="physics.general-relativity.cosmological-constant"}，又是多少岁？

(3) 最老的星团，当时估出一百四五十亿岁。(2) 救得了场吗？

**为什么想到这么做**：$H_0$取定，今天的快慢就定了。年龄长短，要看从前胀得多快。物质使膨胀减速，从前就快，年龄就短。减少物质、添上会使膨胀加速的东西，年龄就该变长。

**推导**：(1) 只有物质时${H=\frac2{3t}}$，今天也不例外，所以

$$
t_0=\frac2{3H_0}\approx93\text{ 亿年}.
$$

那时还有人把$H_0$量得更大。照 1994 年用哈勃望远镜得到的约$80$，只剩八十一亿年。

(2) 代进年龄的式子，${\sqrt{\frac{0.7}{0.3}}\approx1.528}$，

$$
t_0=\frac{2\times139.7}{3\sqrt{0.7}}\operatorname{arsinh}1.528\approx111.3\times1.210\approx135\text{ 亿年}.
$$

辐射补进去，只少约五百万年。用普朗克卫星（Planck）没有取整的参数，得到常说的$138$亿年。

单靠减少物质也有一点用。物质三成，没有宇宙学常数，空间是${k<0}$的，把积分算出来约$113$亿年，仍不够。

(3) 只救了一半。$135$亿年仍比一百四五十亿年短。

另一半要从星那边找。1997 年，依巴谷卫星（Hipparcos）公布了一大批恒星的:term[视差]{id="physics.astrophysics.parallax"}。照它改过以后，那些星团比原来以为的远。

看上去一样亮，离得更远，本来就更亮。更亮的星烧得更快，烧到同一步，用的时间就更短。最老的星团，年龄改小到一百二三十亿年（暂找不到来源）。

两边各让一步，孩子就比母亲年轻了。当初对不上，是推算年龄时用的前提有毛病。一边是星团的距离，一边是宇宙里装了什么。

### 例 2　红移零点五处的灯

一颗 Ia 型超新星的红移是$0.5$，光在今天收到。比较三种宇宙：

- 甲：平直，只有物质。
- 乙：${\Omega_{\mathrm m}=0.3}$，没有别的，${k<0}$。
- 丙：平直，${\Omega_{\mathrm m}=0.3}$，${\Omega_\Lambda=0.7}$。

(1) 三种宇宙里，它的:term[光度距离]{id="physics.general-relativity.luminosity-distance"}$D_L$各是$\frac c{H_0}$的几倍？

(2) 同样一颗，在丙里看着，是在甲里、乙里的几成亮？

(3) $H_0$还没有量准，超新星本来多亮也不太确定。这样比，靠得住吗？

**为什么想到这么做**：$z$和亮度量得到，模型给出每个$z$处的$D_L$，两边就能比。${z=0.5}$不算小，$z^2$以后的项不能丢，所以直接算积分。

**推导**：(1) 光在今天收到，[共动距离的定理](lesson:physics.general-relativity.cosmological-redshift#thm-light-distance)用得上，${\chi=c\int_0^{0.5}\frac{\dd z}{H(z)}}$。三种宇宙的积分，以$\frac c{H_0}$为单位，是

$$
\chi_{\text{甲}}=2\Bigl(1-\frac1{\sqrt{1.5}}\Bigr)\approx0.367,\qquad
\chi_{\text{乙}}\approx0.392,\qquad
\chi_{\text{丙}}\approx0.441 .
$$

后两个是数值积分。甲和丙空间平直，${D_L=1.5\,\chi}$，得$0.551$和$0.661$。

乙的空间是弯的，要先由$\chi$求坐标$r$。[共动距离的定义](lesson:physics.general-relativity.cosmological-redshift#def-comoving-distance)是${\chi=\int_0^r\frac{\dd s}{\sqrt{1-ks^2}}}$。${k<0}$时，它积出来是${\frac1{\sqrt{-k}}\operatorname{arsinh}(\sqrt{-k}\,r)}$，反解就得到$r$。[宇宙学原理与 FLRW 度规](lesson:physics.general-relativity.flrw-metric)第 4 题也这样解过。

${\Omega_k=0.7}$，以$\frac c{H_0}$为长度单位时，就是${k=-0.7}$。所以

$$
r=\frac{\sinh(\sqrt{0.7}\,\chi)}{\sqrt{0.7}}\approx0.399,\qquad D_L=1.5\,r\approx0.599 .
$$

(2) 亮度和$D_L^2$成反比。

$$
\Bigl(\frac{0.551}{0.661}\Bigr)^2\approx0.69,\qquad
\Bigl(\frac{0.599}{0.661}\Bigr)^2\approx0.82 .
$$

丙里的比甲里的暗三成，比乙里的暗近两成。甲、乙都没有:term[宇宙学常数]{id="physics.general-relativity.cosmological-constant"}。1998 年量到的，正是比乙那样的宇宙还暗约两成。

换成时间来看。$a$都变为$1.5$倍。照年龄的积分，甲用了约$42$亿年，丙用了约$50$亿年。丙里的光多走了约八亿年，灯就更远。

(3) 靠得住，因为比的是远近两批灯。近处${z\ll1}$，${D_L\approx\frac{cz}{H_0}}$，对三种宇宙都一样。远近两批本来一样亮，相除以后，:term[光度]{id="physics.astrophysics.luminosity"}约掉了，$\frac c{H_0}$也约掉了。剩下的只和膨胀的历史有关。

省不掉的前提，是「远近两批本来一样亮」。远处的那些要是当年就暗两成，这个结论就倒了。所以后来的人花了许多力气，去比远近超新星的光谱。

## 常见误区

- 「膨胀在变快，是因为当初炸开的劲还没有用完。」剩下的劲，只说得通为什么还在胀。里面要是只有物质和光，:term[弗里德曼方程]{id="physics.general-relativity.friedmann-equations"}的第二条给出的${\ddot a}$总是负的，$\dot a$只会减小。要它增大，得有压强足够负的东西。
- 「:term[暗物质]{id="physics.general-relativity.dark-matter"}就是:term[黑洞]{id="physics.general-relativity.black-hole"}和没有点亮的星。」这样的天体要是撑满银河系外围，就会不时挡到远处恒星的前面，靠引力使它暂时变亮。这叫:term[微引力透镜]{id="physics.general-relativity.microlensing"}（microlensing），见[引力透镜](lesson:physics.general-relativity.gravitational-lensing)。

  90 年代起，几个小组盯着邻近星系里的上千万颗星看了许多年，看到的次数远远不够。从比地球还轻的到几个太阳重的，都当不了主角。何况由星变来的黑洞，原先也是普通物质，早已算在那六分之一里，填不了缺的一份。
- 「暗物质和:term[暗能量]{id="physics.general-relativity.dark-energy"}都看不见，质量和能量又是一回事，所以它们是同一样东西。」两者对膨胀的作用相反。暗物质聚成团，越胀越稀，使膨胀变慢。暗能量不成团，几乎不变稀，压强是负的，使膨胀变快。
