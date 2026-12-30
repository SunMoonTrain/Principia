---
id: physics.quantum-field-theory.asymptotic-freedom
title: |
  渐近自由
goal: |
  会把真空当作磁介质算出耦合随能量变的快慢，说明自旋 1 的粒子为什么使耦合变弱，并由一个测得的耦合算出强作用的尺度。
prerequisites: [physics.quantum-field-theory.non-abelian-gauge-fields, physics.quantum-field-theory.vacuum-polarization, math.analysis.euler-maclaurin]
minutes: 107
summary: |
  胶子像小磁针，使真空顺磁，强作用越近越弱，由此定出一个能量。
status: reviewed
---

## 这一节要回答的问题

设你重 60 公斤。把身体里的:term[夸克]{id="physics.quantum-field-theory.quark"}（quark）一个个称出来，加在一起只有六百多克。电子更少，不到二十克。

其余的五十九公斤是什么？

线索藏在一件怪事里。质子把夸克抓得极紧，谁也没有把一个夸克单独撞出来过。可是凑近了看，它们又自由自在，像是谁也不理谁。

一种力，怎么会离得越近反而越弱？

## 讲解

### 抓得这样紧，又这样自由

1960 年代末，斯坦福的加速器把电子打进质子。有时质子完好地弹开，这样的机会随交换的动量飞快地减少，质子像一团软东西。有时质子被撞碎，这样的机会却减少得慢得多。

后一种情形，像是电子撞上了质子里几个又小又硬的颗粒。第 3 题用数来比。这些颗粒后来认出是:term[夸克]{id="physics.quantum-field-theory.quark"}。

麻烦在这里。被撞的一刹那，它们好像没有东西拴着。可是用多大的力，也没有把一个颗粒撞出来过。

这和电磁正好相反。[圈图那一节](lesson:physics.quantum-field-theory.vacuum-polarization#thm-log-running)算过，离得越近，$\alpha$越大。:term[真空]{id="physics.quantum-field-theory.vacuum"}（vacuum）里的正负电子对把电荷遮住了一部分，钻进去，遮挡就少了。

1950 年代，朗道（Lev Landau）认为所有的场论都逃不出这一条。强作用要的却是另一种真空：它不遮挡荷，反而替荷助威。有这样的真空吗？

### 换到磁的一边去看

直接算遮挡，要画圈图。有一条路好走得多，先从介质说起。

这一节用:term[自然单位]{id="physics.quantum-field-theory.natural-units"}（natural units）。[介质里的光速](lesson:physics.electromagnetism.waves-in-media#thm-wave-speed-medium)是$\frac1{\sqrt{\varepsilon\mu_{\mathrm m}}}$，$\varepsilon$是介电常量（permittivity），$\mu_{\mathrm m}$是磁导率（permeability）。什么也不响应时，两样都是 1。字母$\mu$要留给能量，所以磁导率添了下标。

把:term[真空]{id="physics.quantum-field-theory.vacuum"}当作这样的介质，光速仍是 1，在哪个惯性系里都一样。所以${\varepsilon\mu_{\mathrm m}=1}$。

后面要给真空加上磁场，那时各个惯性系不再平等，这一条还能用吗？能。$\varepsilon$和$\mu_{\mathrm m}$说的是场很弱时的头一份响应，它们是没有场的真空自己的性质。

于是电和磁成了一件事的两面：

- 遮挡电荷，${\varepsilon>1}$，就有${\mu_{\mathrm m}<1}$。真空是抗磁（diamagnetic）的。
- 替电荷助威，${\varepsilon<1}$，就有${\mu_{\mathrm m}>1}$。真空是[顺磁](lesson:physics.electromagnetism.magnetization#def-para-dia)（paramagnetic）的。

磁的一边好算，因为匀强的磁场对电荷不做功，不会像电场那样把粒子对拉出来。（有一种粒子例外，到时候再说。）只要问真空的能量。

介质里，磁场的能量密度是$\frac{B^2}{2\mu_{\mathrm m}}$。加上磁场以后，真空的能量要是多出一点，它就抗磁。要是少一点，它就顺磁。

真空的能量是零点能（zero-point energy）之和。磁场一加，每个模式的能量都挪了。所以整件事只剩一道加法：挪过以后，总和变大还是变小？

### 先拿一个函数试手

磁场里，粒子绕圈，横着的动量不再连成一片，只取一级一级的值。连续的积分于是变成一格一格的和。和跟积分差多少？

拿${f(x)=xe^{-x}}$试一试。它从 0 到无穷远的积分正好是 1。每隔 1 取一个点，有两种取法：

- 取格子的正中，$0.5,1.5,2.5,\dots$，加起来是$1.038$。
- 取格子的两边，$0,1,2,\dots$，加起来是$0.921$。

一个偏大，一个偏小，后一个偏得约多一倍。[欧拉-麦克劳林公式](lesson:math.analysis.euler-maclaurin#thm-em-infinite)（Euler–Maclaurin formula）说得出为什么。

设步长是$h$，$f$和各阶导数在远处都很快趋于 0。和都要乘上步长。取格子两边的记作$T_h$，0 处只算半份，

$$
T_h=\int_0^\infty f\,\dd x-\frac{h^2}{12}f'(0)+O(h^4) .
$$

取格子正中的记作$M_h$。步长减半的$T_{h/2}$，用到的点正好是两边的和正中的合起来，所以${T_{h/2}=\frac12(T_h+M_h)}$。解出

$$
M_h=2T_{h/2}-T_h=\int_0^\infty f\,\dd x+\frac{h^2}{24}f'(0)+O(h^4) .
$$

头一项修正，一个是${+\frac1{24}}$，一个是${-\frac1{12}}$，正负相反，大小差一倍。两样都只看$f$在起点处的斜率。

记住这两个数。前一个会变成自旋 0 的:term[真空]{id="physics.quantum-field-theory.vacuum"}，后一个会变成电子的真空。

### 自旋 0 的真空

设有一种自旋 0 的粒子，电荷的大小是$q$，磁场$B$沿$z$方向。沿着磁场，它照样自由地走。横着的一份，能量的平方里原来有$p_\perp^2$，现在换成${(2n+1)qB}$，${n=0,1,2,\dots}$。

这是怎么来的？:term[克莱因-戈尔登方程]{id="physics.quantum-field-theory.klein-gordon-equation"}（Klein–Gordon equation）里，动量的平方换成$(\vb p-q\vb A)^2$。它正是薛定谔方程里动能的$2m$倍。朗道的能级${(n+\frac12)\frac{qB}m}$乘上$2m$，就是这个。

[磁场里的能级](lesson:physics.quantum-mechanics.aharonov-bohm)第 6 题数过，每一级在单位面积里有$\frac{qB}{2\pi}$个状态。

没有磁场时，单位面积里有$\frac{\dd^2p_\perp}{(2\pi)^2}$个，合$\frac{\dd(p_\perp^2)}{4\pi}$个。$p_\perp^2$每一段长$2qB$，里面正好也是$\frac{qB}{2\pi}$个。

所以磁场没有添状态，也没有减。它把每一格里散开的状态，全堆到了格子正中。这就是上面的第一种取法，步长是$2qB$。

接着给每个状态标价。粒子和:term[反粒子]{id="physics.quantum-field-theory.antiparticle"}（antiparticle）各有$\frac12\omega$，合起来是一个$\omega$。横的一份记作$x$，那么${\omega=\sqrt{p_z^2+x}}$。

取定$x$，把沿磁场的各种动量加起来，得到一个函数$F(x)$，它就是试手时的$f$。上面两个修正都只看起点的斜率，所以要的只有$F'(0)$一个数。

可是$\omega$越高越大，全加起来没有尽头，得先说定数哪些。耦合本来就要说明是在哪个能量上量的。那就只问：能量从$\mu$到$\Lambda$这一段的模式，出了多少力？

于是给$\omega$乘上一个开关$h(\omega)$，只放这一段的模式进来：

$$
F(x)=\int_{-\infty}^\infty\frac{\dd p_z}{2\pi}\,\omega\,h(\omega),\qquad h(\omega)=w\Bigl(\frac\omega\Lambda\Bigr)-w\Bigl(\frac\omega\mu\Bigr) .
$$

$w$是光滑的函数，在 0 附近恒等于 1，在远处很快降到 0。所以开关在$\mu$附近平滑地打开，在$\Lambda$附近平滑地关上，两头的形状一样，只差尺子。要平滑，是因为一刀切断的函数，不合欧拉-麦克劳林公式的条件。

粒子的质量要是比$\mu$小得多，就可以不管，式子里没有写它。磁场也取得弱，$qB$远小于$\mu^2$。

现在求斜率。把${\omega h(\omega)}$看成$\omega^2$的函数，记作$H(\omega^2)$。对$x$求导，再令${y=p_z^2}$，分部积分一次，端点处$H$都是 0：

$$
F'(0)=\frac1{2\pi}\int_0^\infty\frac{H'(y)}{\sqrt y}\,\dd y=\frac1{4\pi}\int_0^\infty\frac{H(y)}{y^{3/2}}\,\dd y=\frac1{2\pi}\int_0^\infty\frac{h(\omega)}\omega\,\dd\omega .
$$

最后一个积分是$\ln\frac\Lambda\mu$。横轴换成$\ln\omega$，两个$w$是同一条曲线，只平移了$\ln\frac\Lambda\mu$，中间夹的面积就是平移的距离。所以

$$
F'(0)=\frac1{2\pi}\ln\frac\Lambda\mu .
$$

能量每高 10 倍，添的一样多。对数就从这里来。

合起来。单位体积的能量，有磁场时是${\frac{qB}{2\pi}\sum F\bigl((2n+1)qB\bigr)}$，没有时是$\frac1{4\pi}\int F\,\dd x$。两样之差是$\frac1{4\pi}$乘$\frac{(2qB)^2}{24}F'(0)$，也就是

$$
\Delta u_0=\frac{(qB)^2}{48\pi^2}\ln\frac\Lambda\mu .
$$

它是正的。加上磁场，这一段模式的能量升高了，所以自旋 0 的:term[真空]{id="physics.quantum-field-theory.vacuum"}抗磁，照旧遮挡电荷。道理很平常：绕圈要花能量。

### 自旋 ½：和量过的对一对

自旋$\frac12$的粒子还是一根小磁针。[狄拉克方程那一节](lesson:physics.quantum-field-theory.dirac-equation#thm-dirac-moment)得出，它的 g 因子（g-factor）是 2。[同一节的例 2](lesson:physics.quantum-field-theory.dirac-equation)又给出它在磁场里的能级，磁针顺着磁场的降一个$qB$，逆着的升一个$qB$。

于是${(2n+1)qB}$变成了${2nqB}$和${(2n+2)qB}$。原来堆在格子正中的，一半挪到左边，一半挪到右边。最左的一级只有磁针顺着的那一半，别的位置两样都有。这正是第二种取法。

![纵轴是能量的平方去掉 z 方向动量的一份，以 qB 为单位。最左一栏没有磁场，从 0 往上是一整片。第二栏自旋 0，横线在 1、3、5、7。第三栏自旋二分之一，磁针顺着的横线在 0、2、4、6、8，逆着的在 2、4、6、8。第四栏自旋 1，磁针顺着的横线在负 1、1、3、5、7，负 1 的一条是蓝色，逆着的在 3、5、7](steps.svg)

还差一个负号。[狄拉克场](lesson:physics.quantum-field-theory.dirac-field#thm-dirac-quanta)（Dirac field）的零点能是负的，每个动量、每种自旋给$-\omega$。两种自旋合起来是两份$T_{2qB}$，所以

$$
\Delta u_{1/2}=-\frac2{4\pi}\Bigl(-\frac{(2qB)^2}{12}\Bigr)F'(0)=\frac{(qB)^2}{12\pi^2}\ln\frac\Lambda\mu .
$$

磁针的那一份使总和变小，费米子的负号又把它翻回来。能量仍旧升高，仍旧抗磁。

这个数对不对？[圈图那一节](lesson:physics.quantum-field-theory.vacuum-polarization#thm-vacuum-absorption)用完全不同的办法算过同一件事，那里数的是造出多少正负电子对。把$\Delta u_{1/2}$和$\frac12B^2$比，用${q^2=4\pi\alpha}$，

$$
\frac1{\mu_{\mathrm m}}-1=\frac{q^2}{6\pi^2}\ln\frac\Lambda\mu=\frac{2\alpha}{3\pi}\ln\frac\Lambda\mu .
$$

那里的$\chi$，高能时每一小段能量给出$\frac\alpha{3\pi}\frac{\dd s}s$。从$\mu^2$积到$\Lambda^2$，正好也是$\frac{2\alpha}{3\pi}\ln\frac\Lambda\mu$。

一边是电，一边是磁，一个数对撞出来的粒子，一个数安静的能级，得数相同。办法靠得住，可以拿它去算没有算过的了。

### 自旋越大，磁针越强

现在让自旋任意。$s$是自旋沿磁场的投影，取$S,S-1,\dots,-S$。

::anchor{id="thm-vacuum-magnetism"}
**定理（:term[真空]{id="physics.quantum-field-theory.vacuum"}的磁化）**　匀强磁场$B$里有一种自旋$S$的粒子，它和:term[反粒子]{id="physics.quantum-field-theory.antiparticle"}的荷是$\pm q$，g 因子是 2，质量远小于$\mu$，除了和$B$的作用以外都是自由的。能量的平方是${p_z^2+(2n+1-2s)qB}$，算进来的投影$s$正负成对，每一级、每种$s$在单位面积里有$\frac{qB}{2\pi}$个状态，零点能带正负号$(-1)^{2S}$。只数能量在$\mu$到$\Lambda$之间的模式，两头用同样形状的光滑开关，${qB\ll\mu^2}$。那么加上磁场以后，每单位体积的零点能多出${\Delta u=\kappa\,\frac{(qB)^2}{16\pi^2}\ln\frac\Lambda\mu}$，${\kappa=\frac{(-1)^{2S}}3\sum_s(1-12s^2)}$，误差是$\frac{(qB)^4}{\mu^4}$的量级。

:::proof
**证明**：取定一个$s$，把$F(x-2sqB)$当作函数，用格子正中的公式。步长仍是$2qB$，

$$
2qB\sum_nF\bigl((2n+1)qB-2sqB\bigr)=\int_{-2sqB}^\infty F\,\dd x+\frac{(qB)^2}6F'(0)+\cdots
$$

积分的起点从 0 挪到了$-2sqB$，多出一小条。在这一条上${F(x)=F(0)+xF'(0)+\cdots}$，所以

$$
\int_{-2sqB}^0F\,\dd x=2sqB\,F(0)-2s^2(qB)^2F'(0)+\cdots
$$

把$s$和$-s$加在一起，头一项抵消。所以平均到每个$s$，和比积分多

$$
\frac{(qB)^2}6\,(1-12s^2)\,F'(0) .
$$

丢掉的都是$(qB)^4$乘$F$的三阶导数，正负成对时三次方的项也抵消了。乘上$\frac1{4\pi}$和正负号，再用${F'(0)=\frac1{2\pi}\ln\frac\Lambda\mu}$，对$s$求和，就得到结论。
:::

读法：括号里的 1 是绕圈花的能量，每种投影都有一份。$12s^2$是磁针省下的能量，自旋 0 没有，自旋越大越多。

为什么磁针顺、逆各半，总和还会变小？零点能随能量的平方按开方涨，越高涨得越慢。一个升、一个降同样多，降的那个省得更多。

自旋 0 时，${\kappa=\frac13}$。自旋$\frac12$时，每种投影是${1-3=-2}$。两种合起来是$-4$，费米子再反一次号，${\kappa=\frac43}$。和上面两次算的一样。

边界情况：要是$\mu$低于粒子的质量$m$，能量在$m$以下的模式它一个也没有。对数就从$m$数起，成了$\ln\frac\Lambda m$。所以$\mu$降到$m$以下，它就不再出力。

玻色子没有那个反号。所以要找顺磁的真空，就去找自旋至少是 1、又带着荷的玻色子。

### 高处的那一份，并进耦合

从$\mu$到$\Lambda$，$\Lambda$取多高？理论自己没有说。让它趋于无穷，$\ln\frac\Lambda\mu$就没有尽头。又是那张三行的表：

| 先问三句 | 这一次的回答 |
| --- | --- |
| 减掉的是什么 | $\mu$以上的模式，给磁场能量添的那一份 |
| 谁量过它 | 没有人单独量过。每次在$\mu$处量耦合，它都在里面 |
| 剩下的和什么比 | 两个不同的能量上，量到的耦合之差 |

写成式子。把耦合记作$g$。第$j$种粒子带$c_j$份荷，也就是${q=c_jg}$。

能级只认$gB$这一个乘积。磁场自己的能量也用它来写，是$\frac1{2g_0^2}(gB)^2$。下标 0 说它是式子里原来写的耦合，谁也没有量到过。

::anchor{id="thm-spin-running"}
**定理（自旋定跑动）**　一种规范场的耦合是$g$，${\alpha=\frac{g^2}{4\pi}}$，第$j$种粒子带$c_j$份荷，其余条件同[真空的磁化](lesson:physics.quantum-field-theory.asymptotic-freedom#thm-vacuum-magnetism)，系数是$\kappa_j$。只算一圈，$\mu$远大于这些粒子的质量，别的粒子都比$\mu$重得多。把能量高于$\mu$的模式并进耦合，那么${\mu\dv\alpha\mu=\frac{\alpha^2}{2\pi}\sum_j\kappa_jc_j^2}$。

:::proof
**证明**：磁场的能量加上各种粒子的$\Delta u$，

$$
\frac12(gB)^2\Bigl[\frac1{g_0^2}+\frac1{8\pi^2}\sum_j\kappa_jc_j^2\,\ln\frac\Lambda\mu\Bigr] .
$$

方括号就是并进以后的$\frac1{g(\mu)^2}$。乘$4\pi$，得${\frac1{\alpha(\mu)}=\frac1{\alpha_0}+\frac{\ln(\Lambda/\mu)}{2\pi}\sum_j\kappa_jc_j^2}$。左右同时对$\ln\mu$求导，$g_0$和$\Lambda$都没有了。
:::

读法：$\kappa$为正的粒子遮挡，使$\alpha$随能量变大。$\kappa$为负的助威，使$\alpha$随能量变小。「只算一圈」是说，把这些粒子彼此的作用丢掉了，丢掉的相对大小是$\alpha$上下。

这是:term[跑动的耦合]{id="physics.quantum-field-theory.running-coupling"}（running coupling）。换一种量法，例如照交换的动量来定，$\frac1\alpha$会差一个常数，一圈的快慢不变。拿电子查，${\kappa=\frac43}$给出${\mu\dv\alpha\mu=\frac{2\alpha^2}{3\pi}}$，和[圈图那一节](lesson:physics.quantum-field-theory.vacuum-polarization#thm-log-running)的一字不差。

凝聚态的:term[重整化群]{id="physics.condensed-matter.renormalization-group"}（renormalization group）把尺度越放越大，见[那一节](lesson:physics.condensed-matter.real-space-renormalization)。这里是往高能走，越看越细，两边的箭头相反。

### 胶子：不遮挡，反而助威

现在轮到:term[胶子]{id="physics.quantum-field-theory.gluon"}（gluon），它是:term[杨-米尔斯场]{id="physics.quantum-field-theory.yang-mills-field"}（Yang–Mills field）的一种。放进自己这一类的磁场，它的 g 因子也是 2，见[磁矩也是两倍](lesson:physics.quantum-field-theory.non-abelian-gauge-fields#thm-vector-moment)那条定理。所以能级合乎上面定理的条件。

数哪几种投影？这要当心。和那里一样，把带荷的一种记作$W_\mu$，它有四个分量。空间的三个，$s$是$1,0,-1$，时间的一个不受磁针影响，也当作${s=0}$。

四个分量里有多余的，要去掉两份。第一份由约定${\mathcal D_\mu W^\mu=0}$去掉。凭什么去掉的恰好是一个${s=0}$的？

磁场匀强时，对那条定理证明里的最后一个方程再取一次$\mathcal D_\nu$。换次序添出来的项，正好和磁针的一项消掉，剩下

$$
\mathcal D_\nu\mathcal D^\nu(\mathcal D_\mu W^\mu)=0 .
$$

$\mathcal D_\mu W^\mu$满足的，正是自旋 0 的方程。要求它是 0，去掉的就是一整套自旋 0 的能级，一级不多，一级不少。

第二份是约定里剩下的自由。把$W_\mu$添上$\mathcal D_\mu\eta$，物理不变。只要${\mathcal D_\mu\mathcal D^\mu\eta=0}$，刚才的约定也还守得住。$\eta$满足的又是自旋 0 的方程，这一整套也不算数。

所以两个${s=0}$的全抵消了，只剩${s=\pm1}$。要是忘了抵消，四个分量全数，会得到${\frac13(-11-11+1+1)=-\frac{20}3}$，不对。个数可以拿光来核：没有质量的自旋 1 粒子，偏振只有两种，不是四种。

画:term[费曼图]{id="physics.quantum-field-theory.feynman-diagram"}（Feynman diagram）来算时，这份扣除要另请一种假想的场来做，叫作鬼场（ghost field）。它没有自旋，圈上却照费米子的样子带负号，而且从不出现在外线上。这里只说有这件事，不推。

于是

$$
\kappa=\frac13\bigl[(1-12)+(1-12)\bigr]=-\frac{22}3 .
$$

正负号翻了，而且翻得很重。每种投影花 1 份能量绕圈，磁针却省下 12 份。胶子是玻色子，没有负号来翻案。它们把:term[真空]{id="physics.quantum-field-theory.vacuum"}变成了顺磁的。

图上最右一栏还有一条蓝线，落在 0 以下。它是最低一级、磁针顺着磁场的那种，${E^2=p_z^2-qB}$，$p_z$小时是负的。这样的振幅不来回摆，会越长越大。

它说匀强的:term[颜色]{id="physics.quantum-field-theory.color-charge"}（color）磁场自己站不稳，最后变成什么样，这里不讲。它只牵涉能量在$\sqrt{qB}$以下的模式。那里开关是关着的，所以对数前面的系数不受影响。

### 凑齐颜色

最后把强作用里带荷的粒子全请来。拿$T^3$方向的:term[胶子]{id="physics.quantum-field-theory.gluon"}场当磁场，各种粒子对它带多少份荷，查矩阵的对角线就知道。

::anchor{id="thm-qcd-running"}
**定理（强作用的跑动）**　三种:term[颜色]{id="physics.quantum-field-theory.color-charge"}的:term[夸克]{id="physics.quantum-field-theory.quark"}和 8 种胶子，只算一圈。有$n_f$味夸克的质量远小于$\mu$，其余的远大于$\mu$。那么${\mu\dv{\alpha_s}\mu=-\frac{b_0}{2\pi}\alpha_s^2}$，${b_0=11-\frac23n_f}$。

:::proof
**证明**：${T^3=\frac12\operatorname{diag}(1,-1,0)}$，$\operatorname{diag}$列出对角线上的数。红、绿、蓝夸克带的份数是$\frac12$、$-\frac12$、0。每一味的平方和是$\frac12$，乘$\frac43$，得$\frac23$。

胶子带一份颜色和一份反颜色，份数相减。红反绿是 1，红反蓝是$\frac12$，蓝反绿也是$\frac12$。倒过来的三种是它们的:term[反粒子]{id="physics.quantum-field-theory.antiparticle"}，不另数。

对角的两种不带荷。平方和是${1+\frac14+\frac14=\frac32}$，乘$-\frac{22}3$，得$-11$。

加起来是${-11+\frac23n_f=-b_0}$，代进[自旋定跑动](lesson:physics.quantum-field-theory.asymptotic-freedom#thm-spin-running)。
:::

读法：每味夸克遮挡$\frac23$份，胶子助威 11 份。

现在的夸克有六味，${b_0=7}$，助威的一边赢得很多。能量越高，$\alpha_s$越小，也就是离得越近越小。被高能电子撞上的夸克，就在极短的一刹那里，差不多是自由的。

::anchor{id="def-asymptotic-freedom"}
一种作用的耦合随能量升高越来越小，能量趋于无穷时趋于 0，这叫作:term[渐近自由]{id="physics.quantum-field-theory.asymptotic-freedom"}（asymptotic freedom）。

读法：「渐近」说的是越来越近，永远到不了。任何有限的能量上，$\alpha_s$都不是 0。

为什么要紧：$\alpha_s$小，才可以一圈一圈地算。[算高能碰撞](lesson:physics.quantum-field-theory.qed-processes#thm-r-ratio)时把夸克当作自由粒子，道理在这里。

边界情况：它只减小得像对数的倒数。从 91 吉电子伏到 7000 吉电子伏，$\alpha_s$才从$0.118$降到约$0.075$。

朗道漏了什么，现在看得清了。他的算式没有错，错在推广到一切场论。世上还有自旋 1、自己又带着所传的那种荷的粒子，它的磁针压过了绕圈。

光子自己不带电。带电的、自旋 1 的基本粒子，那时一种也没有找到，所以电磁里没有露出马脚。

1973 年，格罗斯（David Gross）和维尔切克（Frank Wilczek）写明了这件事。同一期杂志上，波利策（David Politzer）也写了。三人得了 2004 年的诺贝尔奖。在他们以前，有人碰见过这个负号，见第 5 题。

### 一个没有单位的数，换来一个能量

倒过来，往低能走，$\alpha_s$越来越大。[跑动的定理](lesson:physics.quantum-field-theory.asymptotic-freedom#thm-qcd-running)可以写成${\dv{(1/\alpha_s)}{\ln\mu}=\frac{b_0}{2\pi}}$，所以$\frac1{\alpha_s}$对$\ln\mu$是一条直线。直线总要碰到 0。

::anchor{id="def-qcd-scale"}
只算一圈，味数不变、$b_0$是正的，把强作用的跑动写成${\alpha_s(Q)=\frac{2\pi}{b_0\ln(Q/\Lambda)}}$。这里的能量$\Lambda$叫作:term[强作用的尺度]{id="physics.quantum-field-theory.qcd-scale"}（QCD scale）。由任何一个能量$Q$上的$\alpha_s$都能算出它，${\Lambda=Q\,e^{-2\pi/(b_0\alpha_s(Q))}}$，得数相同。

读法：整条曲线只剩一个数要量，这个数是能量。

从这里起，$\Lambda$说的是它，不再是上面那个开关的上限。

为什么这样写：没有质量的:term[夸克]{id="physics.quantum-field-theory.quark"}和:term[胶子]{id="physics.quantum-field-theory.gluon"}，式子里只有$g$，一个带单位的数也没有。可是「$\alpha_s$在哪里长大」必须用一个能量来答。没有单位的耦合，换来了一个有单位的能量，这叫量纲嬗变（dimensional transmutation）。

边界情况：$\alpha_s$到了 1 上下，只算一圈的式子已经不能信。所以$\Lambda$处并没有一堵墙，它只说强作用大约在哪里变得真强。

代入数字。${\alpha_s(91.19\,\mathrm{GeV})=0.118}$，那里${n_f=5}$，${b_0=\frac{23}3}$，

$$
\Lambda=91.19\,\mathrm{GeV}\times e^{-6.945}\approx0.088\,\mathrm{GeV} .
$$

往下跨过一味夸克的质量，它就不再出力，$b_0$要换，$\Lambda$也跟着换，好让$\alpha_s$两边接得上。换到三味，$\Lambda$约是$0.14$吉电子伏。

它的准数要看算到几圈、$\alpha_s$照哪种约定定义。2026 年发表的一个格点计算，照通行的约定算到更多圈，得到三味的$\Lambda$是${344\pm9}$兆电子伏。

$e^{-2\pi/(b_0\alpha_s)}$这个样子见过。[克莱因佯谬](lesson:physics.quantum-field-theory.klein-paradox#thm-pair-exponent)里，弱电场造粒子对的机会也是「一除以小数」放在指数上。$\alpha_s$很小时它小得出奇，可是照$\alpha_s$的幂展开，每一项的系数都是 0。一阶一阶地加，永远加不出$\Lambda$。

### 回到你的体重

重的几味:term[夸克]{id="physics.quantum-field-theory.quark"}几乎不出力，s 夸克也先放下。再把 u、d 夸克的质量当作 0，强作用里就只剩一个能量$\Lambda$。质子的质量只能是$\Lambda$乘一个没有单位的数。

真的质子重 938 兆电子伏。两个 u、一个 d 合起来只有约 9 兆电子伏，占百分之一。这两味的质量真要变成 0，质子大约也只轻百分之五到七。

所以那五十九公斤，主要是关在质子、中子里的能量。夸克跑动要能量，:term[胶子]{id="physics.quantum-field-theory.gluon"}的场也带着能量。照${E=mc^2}$，能量上了秤就是质量。

这个数算得出来。2008 年，一个小组用计算机在格点上解强作用，只拿三个量到的质量去定输入。他们算出的质子质量和量到的相合，误差几个百分点。办法见[夸克禁闭](lesson:physics.quantum-field-theory.quark-confinement)。

## 几何图像

![横轴是能量，从 1 到 10000 吉电子伏，每格 10 倍。纵轴是强作用的耦合，从 0 到 0.4。蓝色的曲线从左上往右下降，先陡后缓，1.5 吉电子伏处约 0.3，100 吉电子伏处约 0.12，7000 吉电子伏处约 0.075。八个圆点带着误差线：1.78 处 0.33，在曲线上方，7.5 处约 0.19，9.46 处约 0.18，都略高于曲线，91 处在曲线上，433 到 2081 之间有四个，都贴着曲线](alpha-s.svg)

蓝线只由${\alpha_s(91.19\,\mathrm{GeV})=0.118}$一个数和$b_0$画出，跨过 b、t :term[夸克]{id="physics.quantum-field-theory.quark"}的质量时换味数。左边四个圆点取自 2009 年的一份汇总，右边四个是 CMS 组 2024 年由质子对撞的喷注（jet）定出的。

低能一头，圆点比蓝线高，因为只算了一圈。算到更多圈，差别就合上了。照粒子数据组 2025 年的汇总，${\alpha_s(M_Z)=0.1180\pm0.0009}$，$M_Z$是$Z$粒子的质量，量过的能量已经到了 7000 吉电子伏。上面说的那个格点计算给出${0.1188\pm0.0006}$，两边合得上。

:term[胶子]{id="physics.quantum-field-theory.gluon"}带不带:term[颜色]{id="physics.quantum-field-theory.color-charge"}，也有人专门量过。定理里的 11 其实是$\frac{11}3$乘颜色的种数 3。正负电子撞出的喷注有多少、排成什么样子、随能量怎样变，都和这个 3 有关。把它当作未知数，拿这些数据一起去定，得到${2.89\pm0.21}$。

胶子要是像光子一样不带荷，这个数该是 0。

## 例题

### 例 1　正负号对不上，怎样自己查

1973 年春天，哈佛的研究生波利策算完了:term[杨-米尔斯场]{id="physics.quantum-field-theory.yang-mills-field"}的跑动，得到负号。他告诉导师科尔曼（Sidney Coleman）。科尔曼却说，普林斯顿的格罗斯和他的学生也算了，得的是正号。

波利策重算一遍，找不出错。再打电话去，科尔曼说，普林斯顿那边已经查出自己的错，改过来了。

要是没有另一组人可对呢？磁场放在哪个:term[颜色]{id="physics.quantum-field-theory.color-charge"}方向，是我们随手定的。讲解里放在$T^3$，换成另一个对角的矩阵${T^8=\frac1{2\sqrt3}\operatorname{diag}(1,1,-2)}$，再算一次$b_0$。

**为什么想到这么做**：颜色的约定人人都可以换，$b_0$不该跟着变。同一个数走两条路，路上的数各不相同，终点却必须一样，这是最便宜的检查。

**推导**：:term[夸克]{id="physics.quantum-field-theory.quark"}。红、绿、蓝的份数是$\frac1{2\sqrt3}$、$\frac1{2\sqrt3}$、$-\frac1{\sqrt3}$，平方和是

$$
\frac1{12}+\frac1{12}+\frac13=\frac12 .
$$

:term[胶子]{id="physics.quantum-field-theory.gluon"}。红反绿的份数相减是 0，它这回对磁场毫无知觉。红反蓝、绿反蓝都是${\frac1{2\sqrt3}+\frac1{\sqrt3}=\frac{\sqrt3}2}$，平方和是

$$
0+\frac34+\frac34=\frac32 .
$$

两个平方和都和从前一样，所以${b_0=\frac{22}3\cdot\frac32-\frac43\cdot\frac12n_f=11-\frac23n_f}$。

**白话**：换了磁场的方向，红绿之间的胶子歇了，另外两种多干了活，正好补上。

这一查，查得出份数数错没有，查不出正负号，因为两条路用的是同一个$\kappa$。正负号另有一道关：把同一套算法用在电子上，得到的必须是遮挡。电荷越近越大，那是量过的。

### 例 2　从 91 吉电子伏走到 τ 子

τ 子重$1.777$吉电子伏，它衰变成强子有多快，正好量出那个能量上的$\alpha_s$。由${\alpha_s(91.19\,\mathrm{GeV})=0.118}$出发，只算一圈，在 b :term[夸克]{id="physics.quantum-field-theory.quark"}的质量$4.18$吉电子伏处由五味换成四味。

（1）τ 子那里的$\alpha_s$是多少？

（2）要是:term[胶子]{id="physics.quantum-field-theory.gluon"}像光子一样不带:term[颜色]{id="physics.quantum-field-theory.color-charge"}，只有夸克遮挡，又该是多少？

**为什么想到这么做**：一条线上，一头的数定了，另一头就没有商量的余地。两种世界从同一个数出发，走得越远，差得越开，拿量到的一比就知道谁对。

**推导**：$\frac1{\alpha_s}$对$\ln Q$是直线，斜率是$\frac{b_0}{2\pi}$。起点是${\frac1{0.118}=8.475}$。

（1）两段依次是${b_0=\frac{23}3}$和$\frac{25}3$：

$$
\begin{aligned}
\frac1{\alpha_s(4.18)}&=8.475-\frac{23/3}{2\pi}\ln\frac{91.19}{4.18}=8.475-3.761=4.713 ,\\
\frac1{\alpha_s(1.777)}&=4.713-\frac{25/3}{2\pi}\ln\frac{4.18}{1.777}=4.713-1.134=3.579 .
\end{aligned}
$$

所以${\alpha_s\approx0.28}$。

（2）去掉 11，$b_0$成了$-\frac{10}3$和$-\frac83$。往低能走，$\frac1{\alpha_s}$反而变大：

$$
8.475+1.635+0.363=10.473,\qquad\alpha_s\approx0.095 .
$$

**白话**：量到的约是$0.31$到$0.33$。第一个世界只差一成多，差在没有算更多圈。第二个世界差三倍，被排除了。能量降到五十分之一，强作用变强到两倍多，这笔账非有带颜色的胶子不可。

## 常见误区

- 「:term[渐近自由]{id="physics.quantum-field-theory.asymptotic-freedom"}解释了:term[夸克]{id="physics.quantum-field-theory.quark"}为什么关得住。」它说的是近处弱。往远处走，$\alpha_s$长大，这一套一圈一圈的算法就不能用了。关得住要另外说明。
- 「夸克没有多重，那么五十九公斤一定是:term[胶子]{id="physics.quantum-field-theory.gluon"}的质量。」胶子没有质量。上秤的是能量，夸克跑动的、胶子场里的都算。
- 「$\Lambda$是一种粒子的质量，或者一道门槛。」没有哪种粒子重$\Lambda$，$\alpha_s$的曲线在那里也没有台阶。它只是标出曲线位置的一个数，换一种约定，它就换一个值。
