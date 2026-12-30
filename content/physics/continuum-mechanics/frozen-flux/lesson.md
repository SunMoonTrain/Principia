---
id: physics.continuum-mechanics.frozen-flux
title: |
  冻在气里的磁力线
goal: |
  会证明导电极好的气体带着磁场一起走，算出收缩、拉长时磁场怎样变，并说明磁场怎样像弦一样推气体、传波。
prerequisites: [physics.continuum-mechanics.kelvin-circulation, physics.electromagnetism.faraday-law, physics.oscillations-waves.wave-equation]
minutes: 121
summary: |
  导电极好的气体里，同一根磁场线上的气体一直在同一根线上。
status: reviewed
---

## 这一节要回答的问题

太阳边上常立着一道道拱，高几万公里。近看，它们细细的，一根根分得清，像梳过的头发。

那全是一百万度的气体，外面几乎是真空。气体放出来就该散开，它们凭什么排成了丝，几个小时也不乱？

## 讲解

### 假如磁场不理会气体

热到一百万度，原子里的电子早就脱开了，满处是自由的电荷。这样的气体很会导电，电导率（electrical conductivity）约每米一百万西门子，和铁水差不多。

在太阳上空圈出一圈这样的气体。圈的半径是 1000 公里，磁场（magnetic field）垂直穿过它，取$0.01$特斯拉。让它在 1000 秒里缩到一半大小。

先假设磁场不理会气体，处处还是$0.01$特斯拉。圈的面积只剩四分之一，穿过它的磁通量（magnetic flux）就少了

$$
\frac34\times0.01\times\pi\times(10^6)^2\,\mathrm{Wb}\approx2.4\times10^{10}\,\mathrm{Wb} .
$$

磁通量在变，圈又是导体，圈里就有感应电动势（induced electromotive force）。它是${2.4\times10^{10}}$除以 1000 秒，两千四百万伏。一圈平均长四五百万米，合每米 5 伏。

每米 5 伏不算高。可是乘上电导率，每平方米就有五百万安的电流。

设载着电流的一层气厚 100 公里。一层电流两边的磁场，相差$\mu_0$乘电流密度乘厚度，这是安培环路定理（Ampère's circuital law）。粗算一下，

$$
4\pi\times10^{-7}\times5\times10^6\times10^5\,\mathrm T\approx6\times10^5\,\mathrm T .
$$

六十万特斯拉。一开始不过是$0.01$特斯拉。

所以假设错了。气体才缩一点，圈里就起了电流。照楞次定律（Lenz's law），它的磁场补上少掉的磁通量。

要把磁通量补齐，圈里的磁场得升到$0.04$特斯拉，多出$0.03$。同样厚的一层气，每平方米要的电流是

$$
\frac{0.03}{4\pi\times10^{-7}\times10^5}\,\mathrm{A/m^2}\approx0.24\,\mathrm{A/m^2} .
$$

推动它的电场，每米不到百万分之一伏，和 5 伏比，等于没有。

结论就在眼前：这圈气体怎样缩，穿过它的磁通量几乎一点不变。

### 跟着气走的人，看不见电场

把刚才的话说成一条干净的假设。

气体的流速是$\vb v$，电场（electric field）是$\vb E$，磁场是$\vb B$。跟着气体一起走的单位电荷，受的力是${\vb E+\vb v\times\vb B}$，见[洛伦兹力](lesson:physics.electromagnetism.lorentz-force#def-lorentz-force)（Lorentz force）。

推动电流的就是这个力，欧姆定律（Ohm's law）写成${\vb J=\sigma(\vb E+\vb v\times\vb B)}$。$\vb J$是电流密度，$\sigma$是电导率。流速比光慢得多时，这样写就够准。

$\sigma$极大，$\vb J$却不能大得离谱，括号里就只好几乎是零。

::anchor{id="def-perfectly-conducting-gas"}
流速比光慢得多、电阻小到可以不计的气体，处处取${\vb E+\vb v\times\vb B=\vb0}$，就说它是理想导电的（perfectly conducting）。液态金属等别的流体也这样说。

读法：跟着气体走的电荷，觉得谁也没有推它。

为什么不写成${\vb E=\vb0}$：站着不动的人看见气体从身边流过，他量到的电场是${-\vb v\times\vb B}$，一般不是零。要跟着气体走，电场才看不见。

边界情况：气体顺着磁场流，${\vb v\times\vb B=\vb0}$，站着的人也看不见电场。气体不动时，处处${\vb E=\vb0}$，又回到[没有电阻的金属](lesson:physics.condensed-matter.meissner-effect#def-perfect-conductor)，那里说「磁场冻住」，和这里是一个意思。

这是一个模型。真的气体总有一点电阻，什么时候可以不计，最后一小段再说。气体很稀、尺寸又很小时，欧姆定律里还要添上电子的惯性、压强几项，这里也略去。

### 磁通量跟着气体走

法拉第定律（Faraday's law of induction）有一条要求：回路上有导体的地方，回路要跟着导体一起动。画在气体里、跟着气体走的圈，正合这条要求。

::anchor{id="thm-frozen-flux"}
**定理（:term[磁冻结]{id="physics.continuum-mechanics.frozen-in-flux"}，frozen-in flux）**　设气体理想导电，$\vb v$、$\vb B$有连续的偏导数。则始终由同样那些气体组成的任何一个闭圈，穿过它的磁通量都不随时间变。

:::proof
**证明**：圈跟着导体走，[法拉第定律](lesson:physics.electromagnetism.faraday-law#thm-faraday)可以直接用，${\mathcal E=-\dv\Phi t}$。

圈里的电动势（electromotive force），是跟着导体走的单位电荷沿圈走一趟，电磁力做的功：

$$
\mathcal E=\oint(\vb E+\vb v\times\vb B)\cdot\dd\vb l .
$$

理想导电时，括号里处处是零。所以${\dv\Phi t=0}$。
:::

读法：气体里画一个圈，套住多少磁通量，以后就一直是那么多。圈可以缩，可以扭，可以漂走。

它和[开尔文环量定理](lesson:physics.continuum-mechanics.kelvin-circulation#thm-kelvin)（Kelvin's circulation theorem）像一对双胞胎。那边圈住的是:term[涡量]{id="physics.continuum-mechanics.vorticity"}（vorticity），这边圈住的是磁场。两边都要跟着走的圈，站着不动的圈不算。

### 同一根线上的两块气体

圈说的是一片。能不能说到一根线上？磁场线（magnetic field line），也叫磁力线，处处和磁场同方向。

设磁场竖直向上，气体往右吹，每秒 10 米。挑一根磁场线，把线上几百米长的一段气体染黑。中段的气体每秒少走 1 米，十秒以后落后 10 米，黑线弯成一道浅弧。这时磁场还顺着它吗？

用圈来查。开头在黑线两旁再取许多根磁场线，和它排成一条窄带。磁场顺着带子，一点也不穿过它。带上画的小圈，磁通量都是零。

气体带着带子走，带子歪了、弯了，每个小圈的磁通量还是零。所以磁场始终不穿过带子，只能贴着它。朝另一个方向再排一条带子，也一样。黑线是两条带子的交线，磁场贴着两条带子，就只好顺着黑线。

方向有了，还不知道磁场变强了多少。为此把磁通量那条定理换成一个方程。

::anchor{id="thm-induction-equation"}
**定理（理想导电时磁场的方程，induction equation）**　设气体理想导电，$\vb v$、$\vb B$有连续的偏导数。则${\pdv{\vb B}t=\curl(\vb v\times\vb B)}$。

:::proof
**证明**：取一个跟着气体走的圈，看很短的时间$\dd t$。穿过它的磁通量会变，有两个来历。

磁场在原地变，添上${\dd t\int\pdv{\vb B}t\cdot\dd\vb a}$。圈自己在挪，扫过一圈窄带，添上${-\dd t\oint(\vb v\times\vb B)\cdot\dd\vb l}$，这一份[法拉第定律](lesson:physics.electromagnetism.faraday-law#thm-faraday)那里算过。两份加起来是零，再用斯托克斯公式（Stokes' theorem），

$$
\int\pdv{\vb B}t\cdot\dd\vb a=\oint(\vb v\times\vb B)\cdot\dd\vb l=\int\curl(\vb v\times\vb B)\cdot\dd\vb a .
$$

圈可以任意小，朝哪个方向都行。两边的被积函数又都连续，只能处处相等。
:::

见过它。[涡量的方程](lesson:physics.continuum-mechanics.kelvin-circulation#thm-vorticity-equation)，证到一半时正是这个样子，只是$\vb B$的位置上写着$\boldsymbol\omega$。

那里接着推出了什么，这里照样推得出。唯一要查的是，那几步用没有用到$\boldsymbol\omega$别的性质。用到了一条：旋度的散度（divergence）是零。磁场的散度也是零，过得去。

::anchor{id="thm-frozen-field-line"}
**定理（同一根磁场线上的气体）**　设气体理想导电，质量守恒，$\vb v$、$\vb B$和密度$\rho$有连续的偏导数。则在磁场不是零的地方，这一刻在同一根磁场线上的两小块气体，以后一直在同一根磁场线上。顺着磁场取很短的一段气体，长度是$\ell$，跟着它走，$\frac B{\rho\ell}$不随时间变。

:::proof
**证明**：[展开旋度](lesson:physics.continuum-mechanics.kelvin-circulation#thm-vorticity-equation)的那个式子，对散度是零的场都成立。把$\boldsymbol\omega$换成$\vb B$，写出来是

$$
\curl(\vb v\times\vb B)=(\vb B\cdot\nabla)\vb v-(\vb v\cdot\nabla)\vb B-\vb B\,\divg\vb v .
$$

左边就是$\pdv{\vb B}t$。把${(\vb v\cdot\nabla)\vb B}$移过去，和它合成:term[物质导数]{id="physics.continuum-mechanics.material-derivative"}（material derivative），得到

$$
\frac{\mathrm D\vb B}{\mathrm Dt}=(\vb B\cdot\nabla)\vb v-\vb B\,\divg\vb v .
$$

由[质量守恒](lesson:physics.continuum-mechanics.material-derivative#thm-mass-conservation)，${\frac{\mathrm D}{\mathrm Dt}\frac1\rho=\frac{\divg\vb v}\rho}$。用乘积的求导法则，带散度的两项正好抵消：

$$
\frac{\mathrm D}{\mathrm Dt}\frac{\vb B}\rho=\Bigl(\frac{\vb B}\rho\cdot\nabla\Bigr)\vb v .
$$

这是[短墨线的方程](lesson:physics.continuum-mechanics.material-derivative#thm-material-line)。顺着磁场在气体里画一小段墨线，${\delta\vb l=\varepsilon\frac{\vb B}\rho}$，$\varepsilon$是很小的常数。

两样开头相等，满足同一个方程。这样的方程，开头给定就只有一个解，理由见[涡线](lesson:physics.continuum-mechanics.kelvin-circulation#def-vortex-line)那里。所以以后一直相等。

所以这段墨线一直顺着磁场，长度和$\frac B\rho$同比例地变。把一根磁场线切成许多小段，每段都这样，两块气体就始终由顺着磁场的墨线连着。
:::

读法：拿墨把一根线上的气体全染黑。过多久再看，染黑的气体仍排成一根磁场线。

平常说「磁力线冻在气里」，指的就是这条定理。

不过要当心一个字眼。[法拉第定律](lesson:physics.electromagnetism.faraday-law)第 7 题让人想过，磁场线跟不跟着磁铁转。答案是这个问题问错了，没有人能给一根磁场线做记号。

这条定理没有给线做记号，它给气体做记号。它只说哪两块气体在同一根线上，从来不问「这根线是不是刚才那一根」。后面为了省事，会说线弯了、线被拖歪了，意思都是这些气体排成的那根线变了样子。

和:term[涡线]{id="physics.continuum-mechanics.vortex-line"}（vortex line）也有一处不一样。:term[涡量]{id="physics.continuum-mechanics.vorticity"}就是流速的旋度，流动一定，涡量就定了。磁场不是由流速算出来的。磁场很弱时，气体爱怎样流就怎样流，磁场只是跟着被拉长、扭歪。

### 挤一挤，拉一拉

$\frac B{\rho\ell}$不变，这一句能算许多事。

::anchor{id="thm-flux-scaling"}
**定理（气体变形，磁场怎样变）**　设气体理想导电，质量守恒。顺着磁场的一小段气体，长度变为$a$倍，密度变为$b$倍，则那里的磁场变为$ab$倍。特别是，一团气体在各个方向按同一个比例缩小时，磁场和半径的平方成反比。

:::proof
**证明**：第一句就是$\frac B{\rho\ell}$不变。第二句里，半径变为$\frac1k$，长度也变为$\frac1k$。体积变为$\frac1{k^3}$，密度就变为$k^3$倍。长度和密度的倍数相乘，是$k^2$。
:::

读法：磁场变强，要么顺着线拉长，要么把气体挤密（只顺着线压短的不算）。

拿同一小块气体，做四种不同的动作：

| 怎样变形 | 长度$a$ | 密度$b$ | 磁场变为 |
| --- | --- | --- | --- |
| 各个方向都缩到一半 | $\frac12$ | 8 | 4 倍 |
| 只横着挤，截面积剩一半 | 1 | 2 | 2 倍 |
| 体积不变，顺着磁场拉长一倍 | 2 | 1 | 2 倍 |
| 只顺着磁场压短一半 | $\frac12$ | 2 | 不变 |

最后一行最容易猜错。气体密了一倍，磁场却一点没变。气体顺着线滑，没有挤到线与线之间的距离。

缩得不均匀时，也有一句能说。拿那团气体腰上的一整圈来看，磁通量不变，穿过这一圈的平均磁场仍和圈的面积成反比。

没有人往里添磁铁，磁场凭什么变强？靠一开头算过的那种电流。它由气体的运动推出来，账也记在气体头上：推着气体挤磁场，要做功。这就要问，磁场怎样还手。

### 磁场怎样还手

[载着电流的导体](lesson:physics.electromagnetism.magnetic-force-on-currents#thm-force-current)，每立方米受磁力$\vb J\times\vb B$。气体也一样。电流不好量，用${\curl\vb B=\mu_0\vb J}$把它换成磁场。

::anchor{id="thm-magnetic-force"}
**定理（磁场对气体的力）**　设气体自己没有磁性，流速比光慢得多，磁场变得不快，:term[位移电流]{id="physics.electromagnetism.displacement-current"}（displacement current）可以不计，$\vb B$有连续的偏导数。则每立方米气体受的磁力是${\vb J\times\vb B=-\nabla\frac{B^2}{2\mu_0}+\frac1{\mu_0}(\vb B\cdot\nabla)\vb B}$。

:::proof
**证明**：[安培环路定理的微分形式](lesson:physics.electromagnetism.ampere-law#thm-ampere-differential)${\curl\vb B=\mu_0\vb J}$，本来只管恒定电流。不计位移电流时，仍然用它。

[涡量的方程](lesson:physics.continuum-mechanics.kelvin-circulation#thm-vorticity-equation)那里验证过${(\vb v\cdot\nabla)\vb v=\nabla\frac{v^2}2-\vb v\times(\curl\vb v)}$，逐个分量展开就行，对别的矢量场也成立。换成$\vb B$，移一下项，

$$
(\curl\vb B)\times\vb B=(\vb B\cdot\nabla)\vb B-\nabla\frac{B^2}2 .
$$

两边除以$\mu_0$。
:::

变化的电场也会产生磁场。它折算成的那份电流就叫位移电流，[后面](lesson:physics.electromagnetism.maxwell-equations#def-displacement-current)才讲。位移电流、净电荷受的电场力，都只有磁力的$\frac{v^2}{c^2}$左右，$c$是光速。每秒一千公里的气体，这个比是十万分之一。

式子里有两项。第一项很眼熟，和气体压强的推力$-\nabla p$一个样子。

::anchor{id="def-magnetic-pressure"}
磁场是$B$的地方，${\frac{B^2}{2\mu_0}}$叫作那里的:term[磁压强]{id="physics.continuum-mechanics.magnetic-pressure"}（magnetic pressure）。它从磁场强的地方往弱的地方推气体，每立方米的力是${-\nabla\frac{B^2}{2\mu_0}}$。

读法：线挤得密的地方，像气压高的地方，想往外胀。

第二项是什么？取一段细的磁通管（magnetic flux tube），管壁处处顺着磁场，截面积是$A$。设它是直的，沿$x$轴，看第二项在$x$方向的合力。

散度是零，所以${(\vb B\cdot\nabla)B_x=\divg(B_x\vb B)}$。由散度定理（divergence theorem），整段的合力变成表面上的一笔账：

$$
\frac1{\mu_0}\oint B_x\,\vb B\cdot\dd\vb a .
$$

管壁上没有磁场穿出，是零。只剩两个端面，前面一头是$\frac{B^2A}{\mu_0}$，朝前。后面一头也是$\frac{B^2A}{\mu_0}$，朝后。这正是一根绷紧的绳子，两头被拽着。

::anchor{id="def-magnetic-tension"}
磁场是$B$的地方，磁场线沿着自己的方向绷着，每平方米截面上的拉力是$\frac{B^2}{\mu_0}$，叫作:term[磁张力]{id="physics.continuum-mechanics.magnetic-tension"}（magnetic tension）。

读法：一束磁场线，像一捆拉紧的橡皮筋，彼此还往外挤。

为什么拆成两份：$\vb J\times\vb B$告诉我们力有多大，拆开以后才看得见它像什么。压强的一份只看疏密，拉力的一份只看弯不弯、沿路强弱变不变。

边界情况：处处均匀的磁场，两份都是零。磁场再强，处处一样，也推不动气体。要紧的是差别，不是大小。

有多大？1 特斯拉的磁压强是

$$
\frac{1^2}{2\times4\pi\times10^{-7}}\,\mathrm{Pa}\approx4.0\times10^5\,\mathrm{Pa} ,
$$

将近 4 个大气压。它和$B$的平方成正比，10 特斯拉就是将近四百个。强磁场的线圈造得又粗又笨重，为的是不被自己的磁场撑开。

现在可以回答开头的拱了。那里的磁场取$0.002$特斯拉，磁压强是$1.6$帕。气体虽然有一百万度，却极稀，每立方米约$10^{15}$个质子和同样多的电子，压强只有$0.03$帕。磁场的一份是它的近六十倍。

气体想往旁边散，就得把线挤开，它没有这个力气。

顺着线，磁力却一点不管，因为$\vb J\times\vb B$总是垂直于$\vb B$。那么沿线绷着的拉力到哪里去了？线越走越密时，磁压强把气体往稀处推，拉力沿路的差别正好往密处拽，两样抵消得一点不剩。于是气体只能沿着自己的那一束线上下流。

相邻的两束，脚扎在太阳表面不同的地方，灌进来的气有多有少。多的亮，少的暗，一根根就分得清了。我们看见的丝，是气体替磁场画出来的。

### 绷紧的弦，跑出一列波

有拉力，又有跟着走的气体当重量，这就是一根弦。拨它一下会怎样？

1942 年 10 月，瑞典的阿尔文（Hannes Alfvén）在《自然》上登了一封短信，只占一栏。信里说，导电的液体放在磁场里，应当能传一种谁也没有提过的波。

::anchor{id="thm-alfven-wave"}
**定理（:term[阿尔文波]{id="physics.continuum-mechanics.alfven-wave"}，Alfvén wave）**　设气体理想导电，流速比光慢得多，没有黏性，原来静止，密度处处是$\rho$，磁场处处沿$x$轴，大小是$B_0$。气体只受压强的推力和磁力。让各处的气体只沿$y$方向挪一小段$\xi(x,t)$，只随$x$、$t$变，${|\pdv\xi x|\ll1}$。只保留一次项，则$\xi$满足波动方程，波速是${v_{\mathrm A}=\frac{B_0}{\sqrt{\mu_0\rho}}}$。

:::proof
**证明**：原来在同一根水平线上的气体，挪动以后排成曲线${y=\xi(x,t)}$。它们仍在同一根磁场线上，所以磁场顺着这条曲线，${\frac{B_y}{B_x}=\pdv\xi x}$。

$B_x$没有变。在垂直于$x$轴的平面里画一个圈，圈上的气体一起横着挪，圈的样子不变。穿过它的磁通量也不变，所以$B_x$仍是$B_0$。于是${B_y=B_0\pdv\xi x}$。

看$y$方向的力。压强和:term[磁压强]{id="physics.continuum-mechanics.magnetic-pressure"}都只随$x$变，在$y$方向没有推力。只剩:term[磁张力]{id="physics.continuum-mechanics.magnetic-tension"}的一份，

$$
\frac1{\mu_0}B_0\pdv{B_y}x=\frac{B_0^2}{\mu_0}\pdv{^2\xi}{x^2} .
$$

每立方米的质量是$\rho$，由牛顿第二定律，

$$
\rho\pdv{^2\xi}{t^2}=\frac{B_0^2}{\mu_0}\pdv{^2\xi}{x^2} .
$$

气体只横着挪，同一层一起走，体积不变，密度就不变。沿$x$方向的磁压强带着$B_y^2$，是二次的小量，略去。
:::

和[弦的波动方程](lesson:physics.oscillations-waves.wave-equation#def-wave-equation)对一对。取截面积$A$的一束，线密度是$\rho A$，张力是$\frac{B_0^2}{\mu_0}A$。弦上的波速是张力除以线密度再开方，$A$约掉，正好是$v_{\mathrm A}$。

::anchor{id="def-alfven-speed"}
${v_{\mathrm A}=\frac B{\sqrt{\mu_0\rho}}}$叫作:term[阿尔文速度]{id="physics.continuum-mechanics.alfven-speed"}（Alfvén speed），$B$是当地的磁场，$\rho$是当地气体的密度。

读法：线绷得越紧，气越稀，波跑得越快。

边界情况：气体稀到极点，式子会给出比光还快的数。那时:term[位移电流]{id="physics.electromagnetism.displacement-current"}不能不计，这个式子就不能用了。

真的拨得动吗？1998 年 7 月 14 日，太阳上一次耀斑（solar flare）过后，旁边的一道拱来回晃了起来。卫星 TRACE 拍下了它。拱长约$1.3$亿米，两头钉在太阳表面，256 秒晃一个来回。

两头钉住的弦，[最慢的晃法](lesson:physics.oscillations-waves.standing-waves#thm-string-modes)里，一个周期波正好跑一个来回。所以波速约是

$$
\frac{2\times1.3\times10^8\,\mathrm m}{256\,\mathrm s}\approx1.0\times10^6\,\mathrm{m/s} .
$$

再取每立方米$10^{15}$个质子，由$v_{\mathrm A}$倒推，磁场约是$0.0015$特斯拉。没有人能把磁针放到那里去，靠看它晃多快，就知道了线绷得多紧。

2001 年，纳卡里亚科夫（Valery Nakariakov）和奥夫曼（Leon Ofman）细算过。他们把拱外面的气体也算进去，又用了后来的另一道拱，给出$0.0004$到$0.003$特斯拉。粗糙的弦落在中间。

### 什么时候冻不住

前面处处用了「电阻不计」。把它补回来，看丢了什么。

::anchor{id="thm-magnetic-diffusion"}
**定理（有电阻时磁场的方程）**　设流速比光慢得多，位移电流不计，气体自己没有磁性，满足${\vb J=\sigma(\vb E+\vb v\times\vb B)}$，电导率$\sigma$处处一样，$\vb v$有连续的偏导数，$\vb B$有连续的二阶偏导数。则${\pdv{\vb B}t=\curl(\vb v\times\vb B)+\frac1{\mu_0\sigma}\lap\vb B}$。

:::proof
**证明思路**：跟着气体走的圈里，单位电荷受的力不再是零，是$\frac{\vb J}\sigma$。电动势就是${\oint\frac{\vb J}\sigma\cdot\dd\vb l}$，磁通量按它的负值变。

照理想导电时的推法再走一遍，方程右边多出${-\curl\frac{\vb J}\sigma}$。代入${\vb J=\frac1{\mu_0}\curl\vb B}$，用${\curl(\curl\vb B)=-\lap\vb B}$（磁场的散度是零），就得到定理。
:::

读法：第一项是气体带着磁场走。第二项让磁场从密的地方往疏的地方慢慢散开，像一滴墨在静水里化开。

气体不动时只剩第二项。磁场在尺寸$L$上变化，$\lap\vb B$就大约是$\frac B{L^2}$。所以散开大致要$\mu_0\sigma L^2$这么久。

::anchor{id="thm-magnetic-decay"}
**定理（不动的导体球）**　半径为$R$的球，自己没有磁性，不动，电导率$\sigma$处处一样，外面是真空，也没有别的电流。球里的电流没有东西推，它的磁场里散得最慢的一种，按$e^{-t/\tau}$变弱，${\tau=\frac{\mu_0\sigma R^2}{\pi^2}}$。

怎么会有$\pi^2$？球不动，方程只剩第二项。设球里某种花样满足${\lap\vb B=-k^2\vb B}$，$k$越大，花样越细。

代进去，它按$e^{-k^2t/(\mu_0\sigma)}$变弱。所以花样细一倍，散得有 4 倍那么快。

最粗的一种，还得和球外的磁场接得上，算出来${k=\frac\pi R}$，正好给出上面的$\tau$。怎样接，要解方程，这里不推。

拳头大的铜球，半径 5 厘米，$\tau$不到$0.02$秒。太阳那么大的一团，照每米一百万西门子算，是二十亿年。里面更热，导电更好，还会更久。

尺寸要平方，所以磁场冻在流体里这件事，在桌上几乎看不见，在天上到处都是。

气体在动时，两项比一比。流速记作$v$，尺寸记作$L$。第一项大约是$\frac{vB}L$，第二项大约是$\frac B{\mu_0\sigma L^2}$。

::anchor{id="def-magnetic-reynolds-number"}
流速是$v$、尺寸是$L$、电导率是$\sigma$的流动，${R_{\mathrm m}=\mu_0\sigma vL}$叫作它的:term[磁雷诺数]{id="physics.continuum-mechanics.magnetic-reynolds-number"}（magnetic Reynolds number）。它远大于 1，磁场近似冻在流体里。它远小于 1，磁场散得比流动带得快，冻不住。

读法：磁场散开要的时间$\mu_0\sigma L^2$，是流体走过$L$要的时间$\frac Lv$的几倍。

| 什么东西 | $\sigma$（西门子每米） | $L$（米） | $v$（米每秒） | $R_{\mathrm m}$ |
| --- | --- | --- | --- | --- |
| 杯子里晃动的水银 | $10^6$ | $0.1$ | $0.1$ | 约$0.01$ |
| 大罐里猛搅的液态钠 | $10^7$ | 1 | 10 | 约 130 |
| 太阳上的拱 | $10^6$ | $10^7$ | $10^4$ | 约$10^{11}$ |

磁雷诺数大，还多出一种可能。流体把磁场线拉长，磁场就变强，这可以比散掉来得快。流动要是安排得当，原有的一点磁场就能一直养下去，像一台不用磁铁的发电机（dynamo）。怎样才算得当，第 5 题会碰到。

边界情况：$L$要取磁场明显变化的距离。同一团气体里，要是有薄薄的一层，磁场在那里忽然反过来，$L$就是层的厚度，$R_{\mathrm m}$可以小得多。

在那一层里，气体不再认得自己的线。原来不在同一根线上的两块气体，过后会连在一起。这叫磁重联（magnetic reconnection）。

在那一层两边，磁场方向相反。冻不住以后，这边的半根线和那边的半根线接到了一起，新连成的线弯得很急。它一拉直，气体就被弹出去。耀斑放出的能量，一般认为就是这样来的，细处还没有全弄清。

还有一种冻不住和电阻无关。很冷的气体里，绝大多数是不带电的原子、分子。磁场只管得住那一点点带电的，中性的气体会从旁边慢慢滑过去。例 1 要碰到它。

## 几何图像

![两团圆的气体，都有五根竖直向上的磁场线穿过。左边一团半径 90，线距 30，第二根线上有两个橙色圆点，相距 80。右边一团半径 45，团里线距 15，两个橙色圆点仍在第二根线上，相距 40，线出了气团又散开。中间箭头写着「缩到一半」。](squeeze.svg)

橙色圆点是同样的两小块气体，缩小前后都在同一根线上。纸面里线距减半，垂直于纸面的方向也减半，所以磁场变为 4 倍。气团外面的线只画了大概的样子。

![左图是一段横放的磁通管，里面三条横线。六支蓝色箭头从上下左右往里顶，长 30。两支橙色箭头在两头往外拽，长 60。右图是一段往上拱的磁通管，两头各一支橙色箭头顺着管子往外、往下拽，中间一支橙色箭头竖直往下。](push-pull.svg)

:term[磁压强]{id="physics.continuum-mechanics.magnetic-pressure"}四面都顶，:term[磁张力]{id="physics.continuum-mechanics.magnetic-tension"}只顺着线拽，每平方米正好是前者的两倍，所以左图里橙色箭头长一倍。右图里线弯了，两头的拉力合起来，要把它拉直。

![太阳表面上立着一道拱，两头钉住。实线是原来的位置，左右各有一条虚线是晃到两边的位置，顶上有一支左右双向的箭头。写着全长 1.3 亿米，来回晃一次 256 秒。](arch.svg)

1998 年那道拱的晃法，晃的幅度夸大了。

![太阳在中心，虚线圆是地球的轨道。五个蓝色圆点离太阳一个比一个远，标着 1 天前到 4 天前，最远的一个在轨道外。它们连成一条弯曲的蓝线，往顺时针方向拖在后面。蓝线穿过地球，在那里和从太阳引来的直线夹 47 度。太阳旁边的小箭头表示逆时针转。](spiral.svg)

例 2 的太阳风，从北边往下看，按比例画。每一小块气各自笔直往外飞，弯的只是它们连成的线。

## 例题

### 例 1　塌下去的星，和塌得太顺的云

1964 年 6 月，沃尔特耶（Lodewijk Woltjer）在一篇短文末尾随手写了几句。那时还没有人见过:term[中子星]{id="physics.astrophysics.neutron-star"}（neutron star）。他说，星要是塌缩到那么密，磁通量又不变，磁场会升到一百亿倍。最多也许到一百亿至一万亿特斯拉。

（1）一颗太阳那样大的星，半径$6.96\times10^8$米，磁场$0.01$特斯拉，和冰箱贴差不多。整个均匀地缩到 12 公里，磁场是多少？

（2）同样的算法往回用。太阳是由星际气体缩成的。那里每立方厘米约一个氢原子，磁场约${5\times10^{-10}}$特斯拉。一个太阳重的一团，要是也一路冻着缩到太阳这么大，磁场会是多少？

**为什么想到这么做**：均匀地缩，磁场和半径的平方成反比，只要知道半径变为几分之几。第二问的半径没有给，由质量和密度求出来。

**推导**：（1）半径变为${\frac{1.2\times10^4}{6.96\times10^8}}$，

$$
B=0.01\,\mathrm T\times\Bigl(\frac{6.96\times10^8}{1.2\times10^4}\Bigr)^2\approx0.01\,\mathrm T\times3.4\times10^9\approx3\times10^7\,\mathrm T .
$$

（2）每立方米一百万个氢原子，密度是$1.67\times10^{-21}$千克每立方米。太阳重$1.99\times10^{30}$千克，

$$
R=\Bigl(\frac{3\times1.99\times10^{30}}{4\pi\times1.67\times10^{-21}}\Bigr)^{1/3}\,\mathrm m\approx6.6\times10^{16}\,\mathrm m ,
$$

约 7 光年。半径要缩到约一亿分之一，磁场升到${8.9\times10^{15}}$倍：

$$
B\approx5\times10^{-10}\,\mathrm T\times8.9\times10^{15}\approx4\times10^6\,\mathrm T .
$$

第一个数，和今天量到的合得上。由转动变慢推出来，多数[脉冲星](lesson:physics.astrophysics.pulsars)的磁场在一亿特斯拉上下，原来的星磁场再强几倍就够了。最强的一类，约在一百亿特斯拉上下，够到了沃尔特耶那个范围的低端。它们是不是都这样来的，还没有定论。

第二个数错得离谱。太阳表面的平均磁场只有约万分之一特斯拉，差了几百亿倍。真有四百万特斯拉，:term[磁压强]{id="physics.continuum-mechanics.magnetic-pressure"}早把这团气撑散了，根本缩不成太阳。

所以云在缩的路上，一定丢掉了几乎全部的磁通量。云又冷又密的时候，带电的粒子极少，中性的气体从磁场里漏了过去。同一条定理，一处帮了大忙，一处告诉我们它的条件坏了。

### 例 2　转着的洒水器

太阳风（solar wind）从太阳笔直往外吹。它怎样吹出来，见[先收后放的喷管](lesson:physics.continuum-mechanics.laval-nozzle)的例 2，那里按一百万开算得每秒 485 公里。这里取常见的每秒 400 公里，一路不变。

太阳自己$25.4$天转一圈。日地距离是$1.496\times10^{11}$米。磁场很弱，拦不住风。到了地球，磁场线和从太阳引来的直线，夹多大的角？

**为什么想到这么做**：想一只转着的草坪洒水器。每一滴水都笔直飞出去，可是从一个孔里先后喷出的水，排成一条弯线。这就是[物质导数](lesson:physics.continuum-mechanics.material-derivative#def-streakline)那一节的:term[脉线]{id="physics.continuum-mechanics.streakline"}（streakline），只是孔在转。

把风当作理想导电的。它在太阳附近顺着磁场线流出来，所以从同一处先后吹出来的气，出来时排在同一根线上。照定理，它们一直在同一根线上。磁场线就是这条弯线。

**推导**：太阳每秒转过

$$
\Omega=\frac{2\pi}{25.4\times86400}\,\mathrm{s^{-1}}\approx2.86\times10^{-6}\,\mathrm{s^{-1}} .
$$

在离太阳$r$处，看先后隔$\dd t$吹出来的两小块气。先出来的多走了$v\,\dd t$。后出来的，出发的方向转过了$\Omega\,\dd t$，在$r$处横着差开$\Omega r\,\dd t$。所以弯线和半径的夹角$\psi$满足

$$
\tan\psi=\frac{\Omega r}v=\frac{2.86\times10^{-6}\times1.496\times10^{11}}{4\times10^5}\approx1.07 .
$$

${\psi\approx47^\circ}$。太阳的半径只有日地距离的约二百分之一，从中心算起还是从表面算起，差不到$0.2$度。

1963 年 11 月 27 日起，IMP-1 卫星在地球外面量了 83 天，攒下一万两千多个平均值。内斯（Norman Ness）和威尔科克斯（John Wilcox）把它们按方向画成一圈。磁场明显偏爱帕克（Eugene Parker）算过的那条斜线。后来长年的平均，约是$45^\circ$。

气体每一小块都不拐弯，磁场却斜了将近一半。风快的日子，斜得少些。越往外，$r$越大，斜得越多，到土星那里几乎横了过来。

## 常见误区

- 「磁力线冻在气里，气体就动不了。」顺着线，气体想怎样流就怎样流。磁场弱的时候，横着也照样流，只是把线一起拖歪。太阳风就是这样。
- 「导电极好，里面就没有电场。」没有电场，是跟着气体走的人说的。站着的人量到${-\vb v\times\vb B}$，一般不是零。
- 「没有电阻，每一处的磁场就不会变。」不变的是跟着气体走的圈里的磁通量。气体缩小、拉长、或者换了一块来，原地的磁场都会变。
- 「磁场越强的地方，气体受的磁力越大。」${B=10}$特斯拉的均匀磁场，对气体一点力也没有。力来自疏密的差别，和线的弯曲。
