---
id: physics.quantum-mechanics.wkb-approximation
title: |
  WKB 近似
goal: |
  会用 WKB 近似求势阱中的能级和势垒的透射系数，并用它解释$\alpha$衰变。
prerequisites: [physics.quantum-mechanics.tunneling, physics.quantum-mechanics.oscillator-ladder, physics.quantum-mechanics.central-potentials]
minutes: 122
summary: |
  势能变得缓时，阱的能级由相位加两头零头定；厚垒的${T\approx e^{-2\gamma}}$。
status: reviewed
---

## 这一节要回答的问题

铀-238 和钋-212 的原子核，都会自己放出一个$\alpha$粒子，也就是氦的原子核。放出的能量，铀是$4.27\,\mathrm{MeV}$，钋是$8.95\,\mathrm{MeV}$，后一个是前一个的两倍多一点。

它们的半衰期，铀约是 45 亿年，钋约是$0.3\,\mu\mathrm s$，相差约$5\times10^{23}$倍。什么样的规律，能把两倍变成这么多？

## 讲解

### 势能变得缓，处处都像平面波

方阱和方垒里，势能一段一段是平的，每一段的解都写得出来。真实的势能却是弯的。先看一个例子。

两个氙原子（xenon）离得远时微微相吸，靠得太近又猛烈相斥。所以它们的势能有一个谷。谷底在相距$0.437\,\mathrm{nm}$处，深$24.4\,\mathrm{meV}$。

设相对运动的能量接近 0。这时谷底处的波长只有$0.023\,\mathrm{nm}$。从谷底往外走一个波长，势能只抬高$1.7\,\mathrm{meV}$，不到谷深的一成。

在这一个波长里，势能差不多是平的，:term[波函数]{id="physics.quantum-mechanics.wave-function"}（wave function）就差不多是一段平面波（plane wave）。再往外走，波长慢慢变长。这样一段接一段，也许不必真去解方程。

先看相位。记${p=\sqrt{2m(E-V)}}$，它是经典粒子在$x$处的动量，波数（wave number）是${k=\frac p\hbar}$。每走一小段$\dd x$，相位增加$k\,\dd x$。沿途加起来，就是$\int k\,\dd x$。

再看振幅。设只有一列波往右走。:term[定态]{id="physics.quantum-mechanics.stationary-state"}（stationary state）的概率密度不随时间变，所以:term[概率流]{id="physics.quantum-mechanics.probability-current"}（probability current）处处相等。

流大致是振幅的平方乘上速度$\frac pm$。速度小的地方，振幅就得大，所以振幅正比于$\frac1{\sqrt p}$。

::anchor{id="def-wkb"}
设质量为$m$的粒子能量是$E$，势能$V(x)$取实数值，而且光滑。在${E>V}$的一段里，记${p(x)=\sqrt{2m(E-V)}}$，${k=\frac p\hbar}$，把:term[定态薛定谔方程]{id="physics.quantum-mechanics.time-independent-schrodinger-equation"}（time-independent Schrödinger equation）的解近似成$\frac1{\sqrt p}e^{\pm\frac i\hbar\int p\,\dd x}$这两个函数的组合。在${E<V}$的一段里，记${\kappa(x)=\frac{\sqrt{2m(V-E)}}\hbar}$，近似成$\frac1{\sqrt\kappa}e^{\pm\int\kappa\,\dd x}$这两个函数的组合。这叫作:term[WKB 近似]{id="physics.quantum-mechanics.wkb-approximation"}（Wentzel–Kramers–Brillouin approximation），它要求势能变得缓：${\bigl|\dv{}x\frac1k\bigr|\ll1}$，在${E<V}$的一段里是${\bigl|\dv{}x\frac1\kappa\bigr|\ll1}$，而且把近似式代回方程，对不上的那一份沿整段路加起来也很小。

读法：走过一个波长，波长自己只变一点点。那么每一小段都像平面波，只是波长和振幅跟着$p$慢慢变。一路错下来，总共也只错一点。

名字是三个姓的头一个字母。1926 年，文策尔（Gregor Wentzel）、克拉默斯（Hendrik Kramers）、布里渊（Léon Brillouin）各自把它用到量子力学里。

为什么是这个样子：上面用流说明了$\frac1{\sqrt p}$。也可以不靠猜，把解写成$e^{iS/\hbar}$，再按$\hbar$的次数一项一项算。

头一项给出相位，第二项给出$\frac1{\sqrt p}$，后面的全丢掉。丢掉的那些有多大，沿途怎样加，正好由条件的前后两半管，见第 5 题。

用经典的眼光看，$|\psi|^2$正比于$\frac1p$，说的是粒子在跑得慢的地方待得久。来去两列波都在时，$|\psi|^2$有波纹，这句话说的是抹平波纹以后的平均。

边界情况有三个：

- 「缓」是和波长比，不是说$V$的坡度小。同一处的$V$，粒子的动能越大，波长越短，条件就越容易满足。
- 方垒的边上，$V$突然一跳。那里不论能量多大，条件都不满足。
- 势能上叠着一长串很浅的细纹，相邻两道正好隔半个波长。每一道只弹回一点点，加起来却可以弹回很多。这时$\dv{}x\frac1k$处处很小，对不上的那一份一路加起来却不小，所以条件里还有后半句。

### 转折点上，式子失效

经典粒子跑到${V=E}$的地方，停住，掉头。这样的点叫[转折点](lesson:physics.newtonian-mechanics.energy-diagrams#def-turning-point)（turning point）。那里${p=0}$，$\frac1{\sqrt p}$冲到无穷大，条件里的$\frac1k$也冲到无穷大。

真正的:term[波函数]{id="physics.quantum-mechanics.wave-function"}在那里好好的，是个有限的数。所以毛病出在近似上。

只要还有转折点，加大能量也没有用：它换了地方，那里照样${p=0}$。

可是阱里的波要在两头掉头，隧穿的波要穿过:term[经典禁区]{id="physics.quantum-mechanics.classically-forbidden-region"}（classically forbidden region），都绕不开转折点。转折点两边，各有两个没有定的系数。要把它们对上，得有一个在转折点上也管用的解。

办法是在转折点附近换一个方程。那里只有很短一段，$V$几乎是直线。设转折点是$x_1$，$V$往右升高。那么${V\approx E+F(x-x_1)}$，${F=V'(x_1)>0}$。

换一个长度单位，

$$
L=\Bigl(\frac{\hbar^2}{2mF}\Bigr)^{1/3},\qquad y=\frac{x-x_1}L ,
$$

方程就成了${\dv{^2\psi}{y^2}=y\,\psi}$。

这是艾里方程（Airy equation）。[幂级数解法](lesson:math.ode.series-solutions)例 1 解出过下面的$f$，第 6 题说到了$g$：

$$
f=1+\frac{y^3}6+\frac{y^6}{180}+\cdots,\qquad g=y+\frac{y^4}{12}+\frac{y^7}{504}+\cdots .
$$

往右是禁区，$f$和$g$都越涨越快。只有一种组合收得住，就是${f-0.7290\,g}$的常数倍，0.7290 是数值算出来的。它叫艾里函数（Airy function），处处光滑。

再看:term[WKB 近似]{id="physics.quantum-mechanics.wkb-approximation"}。这里${\kappa=\frac{\sqrt y}L}$，条件里的量是${\frac1{2|y|^{3/2}}}$。它在${|y|=1}$处是$\frac12$。到了${|y|=4}$处，只有$\frac1{16}$。

所以式子失效的，只是转折点两旁一两个$L$那么宽的一段。

$V$要是在好几个$L$的范围里都还像直线，两种解就有一段路是同时管用的。在这段路上比一比，两边的系数就对上了。

::anchor{id="thm-connection"}
**定理（:term[连接公式]{id="physics.quantum-mechanics.connection-formula"}，connection formula）**　设$x_1$是转折点，左边${E>V}$，右边${E<V}$，$V$在它附近光滑，${V'(x_1)>0}$。又设$x_1$两旁都有一段路，在那里$V$还近似是直线，WKB 近似的条件也已经满足。如果$\psi$在右边收得住，离开$x_1$以后是${\psi\approx\frac C{2\sqrt\kappa}\,e^{-\int_{x_1}^x\kappa\,\dd x'}}$，那么在左边离开$x_1$以后，${\psi\approx\frac C{\sqrt k}\sin\Bigl(\int_x^{x_1}k\,\dd x'+\frac\pi4\Bigr)}$，$C$是同一个常数。左右对调，照样成立。

这是定理，这里不证。要证它，得知道艾里函数在远处的样子。级数在远处看不出样子，通常要用它的积分表示（integral representation），那不在我们学过的内容里。

不证，可以核对。取${\psi=0.6293\,(f-0.7290\,g)}$。系数 0.6293 是这样定的：在右边远处，它正好合上${\frac1{2y^{1/4}}e^{-\frac23y^{3/2}}}$。

这一步用掉了全部可以调的数，左边是什么样就是什么样。照定理，左边应当是${\frac1{|y|^{1/4}}\sin\bigl(\frac23|y|^{3/2}+\frac\pi4\bigr)}$。

| $\lvert y\rvert$ | 右边，级数 | 右边，WKB | 左边，级数 | 左边，WKB |
| --- | --- | --- | --- | --- |
| 1 | 0.2398 | 0.2567 | 0.9493 | 0.9930 |
| 2 | 0.0619 | 0.0638 | 0.4031 | 0.3813 |
| 4 | 0.001687 | 0.001707 | −0.1245 | −0.1158 |

（右边的$f$和$g$都很大，相减才剩这么一点，所以计算时两个系数要多留几位。）表里离转折点越远，两种算法差得越少。左边三行依次差 0.044、0.022、0.009。

读法：右边是一条收下去的尾巴，左边是一列驻波（standing wave）。尾巴决定了驻波的相位。在转折点上，相位不是 0，是$\frac\pi4$，好像波已经先走了八分之一个波长。

为什么偏偏是$\frac\pi4$，可以这样记。先看一堵墙，墙里的$\kappa$是常数。离墙$d$处，阱里的波写成$\sin(kd+\phi)$。墙边的值和斜率都要接上，得${\tan\phi=\frac k\kappa}$。

墙无限高时$\kappa$趋于无穷大，${\phi=0}$，波在墙上正好是 0。

平缓的转折点没有墙。两旁离它一样远的地方，$k$和$\kappa$一样大，比值是 1，而${\tan\frac\pi4=1}$。这只是帮助记忆，不是证明，因为$k$和$\kappa$在那里都不是常数。

边界情况有两个：

- 这一条公式要从尾巴往波的方向用。反过来，波的相位只要偏一点点，禁区里就混进一份越涨越快的解。
- $V$在转折点上跳跃，或者${V'(x_1)=0}$，公式都不能用。前一种要用跳跃处的:term[衔接条件]{id="physics.quantum-mechanics.matching-condition"}（matching conditions）。后一种例如$E$正好碰到垒顶。

### 阱里放得下几个半波

现在让粒子关在一个阱里，两头是转折点，或者是墙。先数一数第$n$级的:term[波函数]{id="physics.quantum-mechanics.wave-function"}是什么样，$n$从 0 起。

最低的一个是一个拱，没有:term[节点]{id="physics.quantum-mechanics.node"}（node）。往上[每一级多一个节点](lesson:physics.quantum-mechanics.parity-and-nodes#thm-nodes)，也就多一个拱。所以第$n$级有$n+1$个拱，最左和最右两个拱的顶之间，相位走了$n\pi$。

剩下的是两头。从一头到最近的拱顶，相位要走多少？

- 硬墙上${\psi=0}$，正弦从 0 起，走到顶要$\frac\pi2$。
- 平缓的转折点上，相位已经是$\frac\pi4$，走到顶只要再走$\frac\pi4$。

这两个数是阱两头的零头。把中间的和两头的加起来，就是整个阱里的$\int k\,\dd x$。

::anchor{id="thm-wkb-quantization"}
**定理（WKB 的量子化条件，WKB quantization condition）**　设一维势能$V$里，${E>V}$的地方只有一整段，从$x_1$到$x_2$，中间没有垒，外面都是:term[经典禁区]{id="physics.quantum-mechanics.classically-forbidden-region"}，$\psi$在外面收得住。又设$V$变得缓，$x_1$、$x_2$都是平缓的转折点，在那里:term[连接公式]{id="physics.quantum-mechanics.connection-formula"}能用。那么在:term[WKB 近似]{id="physics.quantum-mechanics.wkb-approximation"}下，:term[束缚态]{id="physics.quantum-mechanics.bound-state"}（bound state）的能量满足${\int_{x_1}^{x_2}p\,\dd x=\bigl(n+\frac12\bigr)\pi\hbar}$，${n=0,1,2,\dots}$。把一头换成无限高的墙，$V$一直到墙边都变得缓，$E$也高过那里的$V$，右边的$n+\frac12$就换成$n+\frac34$，两头都是这样的墙时换成$n+1$。

:::proof
**证明**：记${\theta(x)=\int_{x_1}^xk\,\dd x'}$，整个阱里的是${\Theta=\int_{x_1}^{x_2}k\,\dd x}$。由左头的连接公式，${\psi\approx\frac C{\sqrt k}\sin(\theta+\phi_1)}$，平缓的转折点${\phi_1=\frac\pi4}$。左头是硬墙时，$\psi$在墙上是 0，所以${\phi_1=0}$。

从右头推，${\psi\approx\frac D{\sqrt k}\sin(\Theta-\theta+\phi_2)}$，$\phi_2$同样取$\frac\pi4$或 0。

两个式子在阱里处处要相等。两个正弦的宗量，一个随$\theta$增大，一个随$\theta$减小，加起来是常数${\Theta+\phi_1+\phi_2}$。由${\sin(s-u)=\sin s\cos u-\cos s\sin u}$，两者处处成比例，当且仅当这个常数是$\pi$的整数倍。

$\Theta$是正数，$\phi_1$、$\phi_2$不小于 0，所以是正整数倍。把它写成$(n+1)\pi$，${n=0,1,2,\dots}$，就得${\Theta=(n+1)\pi-\phi_1-\phi_2}$。

两头平缓，减去$\frac\pi2$。一头是墙，减去$\frac\pi4$。两头是墙，什么也不减。乘上$\hbar$，就是要证的三个式子。
:::

读法：来回一趟，动量沿途积分得$\bigl(n+\frac12\bigr)h$。在以位置、动量为坐标的平面上，它是轨道围住的面积。所以能量取什么数，看的是面积，不必解方程。

拿两个已知的阱来核对。

- 谐振子两头平缓。[升降算符](lesson:physics.quantum-mechanics.oscillator-ladder)那一节第 8 题算过，椭圆的面积是$\frac{2\pi E}\omega$。它等于$\bigl(n+\frac12\bigr)h$，所以${E=\bigl(n+\frac12\bigr)\hbar\omega}$，一点不差。
- [无限深方势阱](lesson:physics.quantum-mechanics.infinite-well#thm-infinite-well)（infinite square well）宽$a$，两头是墙，${pa=(n+1)\pi\hbar}$，也一点不差。只是那里从 1 起编号，$n+1$写成$n$。

那道第 8 题还留了一个问题。旧量子论的规则说面积是$nh$，对谐振子少了$\frac12$，对势阱却不少。

现在看得出，旧规则一直没有算两头。势阱的两头合起来正好是一整份，编号挪一格就补上了。谐振子的两头合起来只有半份，补不上。

[玻尔的量子化条件](lesson:physics.quantum-mechanics.bohr-model#def-quantization-condition)也出自同一个想法。沿半径$r$的圆走一圈，动量的大小不变，${2\pi rp=nh}$就是${L=n\hbar}$。圆没有头，也就没有零头。

边界情况有两个：

- 阱里中间还有一道垒时，${E>V}$的地方断成两段，规则不能直接用。粒子会在两个谷之间隧穿，两个一样的谷里，:term[能级]{id="physics.quantum-mechanics.energy-level"}（energy level）成对地分开，见[势垒与隧穿](lesson:physics.quantum-mechanics.tunneling)。
- $n$很小时，阱里只有一两个拱，走一个波长，势能早已变了许多。规则没有保证它准，只能拿例子看看差多少。

拿${V=\lambda x^4}$试一试，$\lambda$是正的常数。取${\hbar=2m=\lambda=1}$，准确的能量用数值办法解出。

| $n$ | WKB | 准确 | 相对误差 |
| --- | --- | --- | --- |
| 0 | 0.867 | 1.060 | −18% |
| 1 | 3.752 | 3.800 | −1.3% |
| 2 | 7.414 | 7.456 | −0.56% |
| 3 | 11.611 | 11.645 | −0.29% |
| 4 | 16.234 | 16.262 | −0.17% |

:term[基态]{id="physics.quantum-mechanics.ground-state"}（ground state）差了近两成，第二级就只差百分之一点几。$n$再大，相对误差大致按$\frac1{(n+\frac12)^2}$变小。$V$正比于$x^6$、$x^8$的谷也是这样。这是定理，这里不证。

方势阱一点不差，是因为阱里的$V$处处是平的，根本没有近似。谐振子一点不差，却是碰巧。抛物线上，丢掉的各项对能量的影响正好都是 0，这里不证。

### 相邻两级隔多远

由面积还能读出间隔。能量加大一点，面积也加大一点，加大多少？

::anchor{id="thm-level-spacing"}
**定理**　设[量子化条件](lesson:physics.quantum-mechanics.wkb-approximation#thm-wkb-quantization)的要求都满足。记$\tau_0(E)$是能量为$E$的经典粒子在阱里来回一趟的时间，${\nu(E)=\frac1{\tau_0(E)}}$是它的频率。如果$n$很大，从$E_n$到$E_{n+1}$，$\tau_0$几乎不变，那么${E_{n+1}-E_n\approx h\,\nu}$，$\nu$取这两级之间的能量上的值。

:::proof
**证明思路**：记${J(E)=\int_{x_1}^{x_2}p\,\dd x}$。把动量对能量求导，得${\frac mp=\frac1v}$，$v$是经典粒子的速度。

墙不动。转折点随$E$移动，可是那里${p=0}$，不添东西。所以

$$
\dv JE=\int_{x_1}^{x_2}\frac{\dd x}v=\frac{\tau_0}2 ,
$$

正是从一头跑到另一头的时间。（$\frac1v$在转折点上趋于无穷大，积分仍收敛。求导为什么能这样做，这里不细证。）

往上走一级，不管两头的零头是多少，$J$都增加$\pi\hbar$。所以${E_{n+1}-E_n\approx\frac{\pi\hbar}{\tau_0/2}=\frac h{\tau_0}}$。
:::

读法：来回一趟越慢，:term[能级]{id="physics.quantum-mechanics.energy-level"}（energy level）就越密。[原子光谱与玻尔模型](lesson:physics.quantum-mechanics.bohr-model)第 5 题，在氢原子的圆轨道上见过同样的事。

边界情况：$\tau_0$在两级之间变得多时，不能这样算。阱里的$n$不大，或者能量接近阱口，都可能这样。

间隔往上是变大还是变小，也有了理由。设阱只有一个谷，$V$往两边一直升高，能量从谷底量起。记$w(U)$是谷在高度$U$处的宽度。把每一小段路按它所在的高度分开，走到那里的速度是$\sqrt{\frac{2(E-U)}m}$，来回一趟的时间就是

$$
\tau_0(E)=\sqrt{2m}\int_0^E\frac{w'(U)}{\sqrt{E-U}}\,\dd U=\sqrt{2m}\int_0^1\frac{\bigl[\sqrt U\,w'(U)\bigr]_{U=Es}}{\sqrt{s(1-s)}}\,\dd s .
$$

后一步是换元${U=Es}$。抛物线的$w$正比于$\sqrt U$，方括号是常数。所以$\tau_0$和$E$无关，间隔处处一样。

谷开得比抛物线快，也就是$\sqrt U\,w'(U)$越往上越大，$\tau_0$就越往上越长，间隔越往上越小。开得比抛物线慢，间隔就越往上越大。

[量子谐振子：级数解法](lesson:physics.quantum-mechanics.oscillator-series)第 8 题（2）由三个例子看出过这条规律，理由就在这里。

### 垒不平的时候，指数怎样算

阱讲完了，回到:term[势垒]{id="physics.quantum-mechanics.potential-barrier"}（potential barrier）。[厚的方势垒](lesson:physics.quantum-mechanics.tunneling#thm-thick-barrier)里，要紧的是$e^{-2\kappa a}$，$a$是垒宽。垒不平时，那一节的办法是切成竖的薄片，每片厚$\Delta x$，把$2\kappa\,\Delta x$沿途加起来。它留下一句话：片与片的接头上也会弹回，这里没有算。

现在可以说清什么时候这样做靠得住。

::anchor{id="thm-wkb-tunneling"}
**定理**　设质量为$m$、能量为$E$的粒子从左边射向一道势垒。垒的两个转折点是${x_1<x_2}$，都是平缓的，两者之间${V>E}$，两者之外${V<E}$。除了转折点近旁，:term[WKB 近似]{id="physics.quantum-mechanics.wkb-approximation"}的两半条件都满足。记${\gamma=\int_{x_1}^{x_2}\kappa\,\dd x}$，${\kappa=\frac{\sqrt{2m(V-E)}}\hbar}$，那么${\gamma\gg1}$时，:term[透射系数]{id="physics.quantum-mechanics.transmission-coefficient"}（transmission coefficient）${T\approx e^{-2\gamma}}$。

:::proof
**证明思路**：讲阱时用的那条:term[连接公式]{id="physics.quantum-mechanics.connection-formula"}（connection formula），说的是收得住的解。还有配对的另一条，管越涨越快的解。波那边是$\frac1{\sqrt k}\cos\bigl(\int k\,\dd x'+\frac\pi4\bigr)$，禁区那边就是$\frac1{\sqrt\kappa}e^{+\int\kappa\,\dd x'}$，两个积分都从转折点量起。

这一条要从波往禁区的方向用。反过来，禁区里多混进一点收下去的解，看不出来，波的相位却变了。它的证明一样，这里也不证。

垒的右边只有往右走的波。把它写成余弦加$i$乘正弦，

$$
\psi=\frac C{\sqrt k}\,e^{i\bigl(\int_{x_2}^xk\,\dd x'+\frac\pi4\bigr)} .
$$

用两条公式往左接，垒里是

$$
\psi\approx\frac C{\sqrt\kappa}\Bigl[e^{\int_x^{x_2}\kappa\,\dd x'}+\frac i2\,e^{-\int_x^{x_2}\kappa\,\dd x'}\Bigr] .
$$

这里是从波往禁区接。前一项由余弦来，靠得住，后一项说不准。好在越往左，前一项越大，后一项越小。

到了左边的转折点附近，只剩前一项。它就是${\frac{Ce^\gamma}{\sqrt\kappa}e^{-\int_{x_1}^x\kappa\,\dd x'}}$，从$x_1$看，正是一条收下去的尾巴。

再用一次连接公式，垒的左边是${\frac{2Ce^\gamma}{\sqrt k}\sin\bigl(\int_x^{x_1}k\,\dd x'+\frac\pi4\bigr)}$。正弦是一来一去两列波，射来的那一列，振幅是$\frac{|C|e^\gamma}{\sqrt k}$。

一列波的流是振幅的平方乘$\frac{\hbar k}m$，$k$正好约掉。射来的流是$\frac\hbar m|C|^2e^{2\gamma}$，过去的是$\frac\hbar m|C|^2$，两者之比就是$e^{-2\gamma}$。
:::

读法：每过一薄片，$T$乘上$e^{-2\kappa\,\Delta x}$，全程乘起来就是$e^{-2\gamma}$。片与片的接头上也弹回一点。垒变得缓，这些加起来才小得可以不管。

::anchor{id="def-gamow-factor"}
设$\gamma$是$\kappa$从势垒的一个转折点到另一个转折点的积分。$e^{-2\gamma}$叫作伽莫夫因子（Gamow factor）。

为什么单独起个名字：垒里的事全在这一个数里。有的书把$\gamma$或$2\gamma$叫作这个名字，用的时候先看清。

拿方势垒来比。它的指数也是$2\gamma$，前面却多一个系数$\frac{16E(V_0-E)}{V_0^2}$，$V_0$是垒高。系数来自垒的两条边：那里$V$突然一跳，连接公式用不上。能量不太贴近 0 或垒顶时，这个系数在 1 到 4 之间。

所以垒的边不平缓时，指数照算，前面的系数不能当真。那一节第 7 题（3）的三角形垒，也是这样只算了指数。

那一节还有一句话没有说理由。针尖和样品的[逸出功](lesson:physics.quantum-mechanics.photons#def-work-function)（work function）不同时，垒顶是斜的，电压很小时，量到的约是两边的平均。

设垒顶高出电子的能量，从左边的$5.0\,\mathrm{eV}$直线降到右边的$4.0\,\mathrm{eV}$，垒宽$0.60\,\mathrm{nm}$。取${\frac{\hbar^2}{2m_{\mathrm e}}=0.0381\,\mathrm{eV\cdot nm^2}}$，

$$
2\gamma=\frac{2\times0.60}{\sqrt{0.0381}}\cdot\frac23\cdot\frac{5.0^{3/2}-4.0^{3/2}}{5.0-4.0}\approx13.03 .
$$

把垒顶当作平的，高$4.5\,\mathrm{eV}$，得到的是 13.04，只差万分之五。$\sqrt{V-E}$在 4 和 5 之间几乎是直线，它的平均值就几乎取在正中间。

边界情况有两个：

- $\gamma$不大时，$e^{-2\gamma}$不能用。倒过来的抛物线可以准确地解出来，${T=\frac1{1+e^{2\gamma}}}$，这里不证。$2\gamma$是 4 时，两者只差约 2%。能量贴近垒顶时，$\gamma$趋于 0，准确的$T$趋于$\frac12$，近似的却趋于 1。
- 垒外两边的$V$不一样高、或者慢慢地变，照样能用。$T$是流的比，不是振幅平方的比。

### 每撞一次，漏掉一点

把粒子关在阱里，一头是普通的墙或转折点，另一头是一道垒。垒外的势能又低于$E$，粒子出去就不再回来。[势垒与隧穿](lesson:physics.quantum-mechanics.tunneling#def-tunneling)里粗略地说过，每撞一次墙，它有大约$T$的机会漏出去。现在来算。

严格说，这样的能量上没有:term[束缚态]{id="physics.quantum-mechanics.bound-state"}（bound state）。可是垒很厚时，漏得极慢。在漏掉一大半以前，阱里的波已经来回了许多趟，和真的束缚态几乎一样。

::anchor{id="thm-decay-rate"}
**定理**　设粒子在时刻 0 关在阱里，能量约是$E$。阱的一头是平缓的转折点，或者无限高的墙，另一头是一道:term[势垒]{id="physics.quantum-mechanics.potential-barrier"}，阱和垒都满足[势垒的那条定理](lesson:physics.quantum-mechanics.wkb-approximation#thm-wkb-tunneling)的要求，${\gamma\gg1}$，漏到垒外的波一去不回。记$\tau_0$是经典粒子在阱里来回一趟的时间，${T\approx e^{-2\gamma}}$。那么粒子还在阱里时，不论已经等了多久，单位时间里漏掉的概率约是$\frac T{\tau_0}$，它到时刻$t$还在阱里的概率约是$e^{-t/\tau}$，${\tau\approx\frac{\tau_0}T}$。

:::proof
**证明思路**：漏得极慢，阱里就近似是驻波，${\psi\approx\frac A{\sqrt p}\sin(\cdots)}$。先:term[归一化]{id="physics.quantum-mechanics.normalization"}（normalization）。正弦的平方平均是$\frac12$，

$$
1\approx\frac{|A|^2}2\int\frac{\dd x}p=\frac{|A|^2}{2m}\int\frac{\dd x}v=\frac{|A|^2}{2m}\cdot\frac{\tau_0}2 ,
$$

所以${|A|^2\approx\frac{4m}{\tau_0}}$。

驻波是一来一去两列波，每一列的振幅是$\frac{|A|}{2\sqrt p}$。往垒那边走的一列，:term[概率流]{id="physics.quantum-mechanics.probability-current"}（probability current）是

$$
\frac{|A|^2}{4p}\cdot\frac pm=\frac{|A|^2}{4m}\approx\frac1{\tau_0} .
$$

这就是说，每$\tau_0$撞一次墙。由势垒的定理，过去的流是射来的$T$倍，所以单位时间里漏出去的概率是$\frac T{\tau_0}$。

设时刻$t$还在阱里的概率是$P(t)$。漏掉的快慢正比于还剩多少，${\dv Pt=-\frac T{\tau_0}P}$，${P(0)=1}$，解就是$e^{-t/\tau}$。
:::

读法：每来回一趟，撞垒一次，每撞一次，漏掉的机会是$T$。

$\frac T{\tau_0}$自己不是概率。例 2 的钋-212，它约是每秒$10^7$，概率却不会大于 1。乘上一小段时间才是概率，这一小段不短于$\tau_0$，又比$\tau$短得多。

$\tau$是平均寿命（mean lifetime）。一大堆同样的粒子，在时刻$t$还剩$e^{-t/\tau}$这么多。每过一小段$\dd t$，还剩的各多等$\dd t$。所以[平均等的时间](lesson:math.probability.exponential-distribution#thm-exponential-moments)是${\int_0^\infty e^{-t/\tau}\,\dd t=\tau}$。

剩下一半的时间叫作半衰期（half-life），由${e^{-t/\tau}=\frac12}$，它是$\tau\ln2$，约$0.69\,\tau$。概率论里的[指数分布](lesson:math.probability.exponential-distribution#def-half-life)（exponential distribution）讲的正是这样的等待时间，那里的速率$\lambda$就是$\frac T{\tau_0}$。

边界情况有两个：

- 垒的边不平缓时，$\frac T{\tau_0}$里的$T$前面有一个说不准的系数，算出的寿命只能当数量级看。
- 垒外还有一个阱，漏出去的波会弹回来。这时粒子在两边来回，不按$e^{-t/\tau}$减少，氨分子就是这样。

### 原子核里漏出来的

::anchor{id="def-alpha-decay"}
原子核自发地放出一个氦-4 的原子核，也就是$\alpha$粒子（$\alpha$ particle），自己的质子和中子各少两个，这叫作:term[$\alpha$衰变]{id="physics.quantum-mechanics.alpha-decay"}（alpha decay）。在原来的核静止的参考系里，两块最后的动能之和叫作衰变能（decay energy），记作$Q$。

读法：一个重核裂成很小和很大的两块，$Q$是这一裂放出的能量。

为什么$Q$要算两块：动量守恒，大的一块也往后退。$\alpha$粒子分到绝大部分，重核里约占 98%，所以量到的$\alpha$粒子的动能比$Q$少一点。

边界情况：$Q$是正数，这件事才可能发生。许多核的$Q$是负的，它们不会这样衰变。$Q$是正数也不等于看得见，寿命可以长到量不出。

隧穿的图像是这样的。$\alpha$粒子在核里受核力（nuclear force）吸引，这种力只管几飞米远，${1\,\mathrm{fm}=10^{-15}\,\mathrm m}$。出了核，只剩两块正电荷相斥。所以势能从里往外先低，在核的边上陡然升高，再慢慢降下去，成了一道:term[势垒]{id="physics.quantum-mechanics.potential-barrier"}（potential barrier）。

最简单的模型只留四个数。核的半径是$R$，剩下的核的电荷是$Z_{\mathrm d}e$。相对运动的约化质量（reduced mass）是$\mu$，能量是$Q$。${r<R}$处势能是常数，取作 0，${r>R}$处是

$$
V(r)=\frac{2Z_{\mathrm d}e^2}{4\pi\varepsilon_0\,r} .
$$

注意$Z_{\mathrm d}$是衰变以后的核的，比原来的核少 2。分开的是$\alpha$粒子和剩下的核，相斥的也是这两块。

只看${l=0}$的状态，:term[径向方程]{id="physics.quantum-mechanics.radial-equation"}（radial equation）和一维的一模一样，前面的式子都能用，位置换成$r$。只是核的边太陡，$T$前面的系数说不准。$u$的流，就是从四面八方穿出球面的总流。

铀-238 的垒顶约$28\,\mathrm{MeV}$，$\alpha$粒子的能量只有$4.27\,\mathrm{MeV}$，照经典力学出不来。它在${V(r)=Q}$处才从垒里出来，这一点记作$b$，

$$
b=\frac{2Z_{\mathrm d}e^2}{4\pi\varepsilon_0\,Q} .
$$

$Q$越小，出口越远，垒又越高出能量。两样都让$\gamma$变大，$\gamma$又在指数上。开头的问题，答案就在这里，具体的数见例 2。

## 几何图像

![上下两栏，横轴相同，是离转折点的距离。上栏里，势能 V 是一条往右升高的斜线，能量 E 是水平虚线，两者在转折点相交，左边标着 E 高于 V，右边标着经典禁区。下栏有两种曲线。粗的蓝线是准确解，从左边起伏着过来，越靠近转折点起伏越宽越高，过了转折点一路降到 0。细虚线是 WKB 近似，左右两头都和蓝线几乎重合，靠近转折点时，两边的虚线都往上冲。转折点两旁有一条竖的灰带，标着式子失效](turning-point.svg)

这是转折点附近的样子，势能当作直线。灰带是转折点两旁各一个$L$的宽度。

看灰带外面：虚线和准确解已经很难分开。左边虚线的相位，就是照$\frac\pi4$画的，换成别的数就对不上。看灰带里面：两条虚线都往上冲，准确解却平滑地过去。

![横轴是离核心的距离，从 0 到 70 飞米，纵轴是势能，从 0 到 30 兆电子伏。颜色和文字相同的一条是铀-238 的势能，在 9.3 飞米处竖直升到约 28 兆电子伏，再像双曲线那样慢慢降下来。蓝色的一条是钋-212 的，在 9.0 飞米处升到约 26 兆电子伏，比铀的略低。铀的能量是 4.27 兆电子伏处的水平线，垒里的一段画成虚线，到 61 飞米处的圆点出来。钋的能量是 8.95 兆电子伏处的蓝色水平线，垒里的一段也是虚线，到 26 飞米处的圆点出来](coulomb-barrier.svg)

两个核的:term[势垒]{id="physics.quantum-mechanics.potential-barrier"}差不多，不同的是能量。水平线是$Q$，虚线的一段是要穿过的路，铀约$51\,\mathrm{fm}$，钋约$17\,\mathrm{fm}$。虚线到曲线的竖直距离是$V-Q$，它的平方根沿虚线加起来，再乘常数，就是$\gamma$。

:::anim{component="function-plot"}
range: { x: [0.34, 0.52], y: [-8, 27] }
functions:
  - expr: "log10(ln(2)*2*1.2*(cbrt(2.6*z)+cbrt(4))*x/(2.998e23*sqrt(2/(931.49*4.0015*2.6*z/(2.6*z+4.0015))))) + (2/ln(10))*sqrt(4.0015*2.6*z/(2.6*z+4.0015)/20.90)*2*z*1.44*x*(acos(sqrt(1.2*(cbrt(2.6*z)+cbrt(4))/(2.88*z*x^2)))-sqrt(1.2*(cbrt(2.6*z)+cbrt(4))/(2.88*z*x^2)*(1-1.2*(cbrt(2.6*z)+cbrt(4))/(2.88*z*x^2))))"
    label: |
      $\log_{10}$半衰期
  - expr: "17.15 + 0*x"
    label: |
      地球的年龄
sliders:
  - name: z
    min: 84
    max: 94
    step: 2
    default: 90
    label: |
      剩下的核的$Z_{\mathrm d}$
:::

横轴（图上写作 x）是$\frac1{\sqrt Q}$，$Q$以$\mathrm{MeV}$为单位，越往右能量越小。纵轴（图上写作 y）是半衰期以秒为单位时的$\log_{10}$，每上去 1，就是长到 10 倍。曲线照例 2 的模型算，剩下的核的质量数取$2.6Z_{\mathrm d}$。

曲线几乎是直的。$Z_{\mathrm d}$取定时，从最左走到最右，能量减小一半多，半衰期跨过二十几个数量级。

## 例题

### 例 1　两个氙原子合在一起，有几级

两个氙原子能松松地合成一对。它们的势能近似是${V(r)=4\epsilon\Bigl[\bigl(\frac sr\bigr)^{12}-\bigl(\frac sr\bigr)^6\Bigr]}$，叫作伦纳德-琼斯势（Lennard-Jones potential），${\epsilon=24.4\,\mathrm{meV}}$，${s=0.389\,\mathrm{nm}}$。氙原子的质量取$131.3\,\mathrm u$，${1\,\mathrm u=1.6605\times10^{-27}\,\mathrm{kg}}$。只看${l=0}$。

（1）从谷底到 0，一共约有几级？（2）把谷底附近当作抛物线，谐振子的间隔是多少？全照这个间隔，放得下几级？为什么和（1）差这么多？

**为什么想到这么做**：谷里放得下好几个波长，势能变得缓。${l=0}$的:term[径向方程]{id="physics.quantum-mechanics.radial-equation"}（radial equation）就是一维的，两头又都是平缓的转折点，用$n+\frac12$的规则。$r^{-12}$的斥力使$u$在原点附近收到 0，这里当已知。要数有几级，不必求出每一级，只要让$E$趋于 0，看$n$能到多少。

**推导**：（1）约化质量（reduced mass）是${\mu=65.65\,\mathrm u}$。${E\to0}$时，左边的转折点是${r=s}$，右边的退到无穷远。令${r=sz}$，

$$
\frac1{\pi\hbar}\int_s^\infty\sqrt{2\mu|V|}\,\dd r=\frac{s\sqrt{2\mu\epsilon}}{\pi\hbar}\cdot2\int_1^\infty\sqrt{z^{-6}-z^{-12}}\,\dd z .
$$

后面的积分收敛，连同 2，数值算出是 0.841。前面的${\frac{s\sqrt{2\mu\epsilon}}\hbar\approx107.7}$。乘起来除以$\pi$，得 28.8。

能量低于 0，积分就小于这个数，所以${n+\frac12<28.8}$，$n$从 0 到 28，约 29 级。

（2）谷底在${r_0=2^{1/6}s}$，那里${V''=\frac{72\epsilon}{r_0^2}\approx57.1\,\frac\epsilon{s^2}}$。所以

$$
\hbar\omega=\hbar\sqrt{\frac{57.1\,\epsilon}{\mu s^2}}\approx2.42\,\mathrm{meV} .
$$

谷深$24.4\,\mathrm{meV}$，照这个间隔只放得下 10 级。

差别来自谷的形状。右边一侧越往上越平，谷比抛物线开得快得多。照讲解说的，间隔就越往上越小。

能量接近 0 时，原子要跑到很远才掉头，间隔趋于 0。多出来的十几级，大多挤在靠近 0 的地方。

不解方程，就数出了有几级。用数值办法直接解这个势能的径向方程，也正好是 29 级。不过最高的一两级，不能指望:term[WKB 近似]{id="physics.quantum-mechanics.wkb-approximation"}算得准。离得远时波长变得很长，势能在一个波长里已经变了许多。

真实的势能和这个式子有出入。用更准的势能算，是二十几级（暂找不到来源）。

换成氖（neon），${\epsilon=3.64\,\mathrm{meV}}$，${s=0.275\,\mathrm{nm}}$，质量$20.2\,\mathrm u$，同样的算式得 3.1，只剩约 3 级。氦更轻，谷更浅，得到 0.6 到 0.7，看参数怎样取，勉强算一级。[中心势与径向方程](lesson:physics.quantum-mechanics.central-potentials)里那一对氦原子，确实差一点就散了。

### 例 2　45 亿年和零点三微秒

用讲解里的模型，算铀-238 和钋-212 的半衰期，和实测的比。取${\frac{e^2}{4\pi\varepsilon_0}=1.44\,\mathrm{MeV\cdot fm}}$，${\frac{\hbar^2}{2\,\mathrm u}=20.90\,\mathrm{MeV\cdot fm^2}}$。核的半径取${R=1.2\,\bigl(A_{\mathrm d}^{1/3}+4^{1/3}\bigr)\,\mathrm{fm}}$，$A_{\mathrm d}$是剩下的核的质量数，后一项是$\alpha$粒子自己的大小。$\alpha$粒子的质量是$4.0015\,\mathrm u$。

**为什么想到这么做**：漏掉的快慢，是单位时间撞墙的次数乘$T$，$T$的要害在指数。库仑势（Coulomb potential）写得出$\gamma$的积分，剩下的只是代数。前面的系数不管，所以只求数量级。

**推导**：先算$\gamma$。${V=Q\frac br}$，

$$
\gamma=\frac{\sqrt{2\mu Q}}\hbar\int_R^b\sqrt{\frac br-1}\,\dd r .
$$

令${r=b\cos^2\theta}$，根号变成$\tan\theta$，${\dd r=-2b\cos\theta\sin\theta\,\dd\theta}$。被积函数成了$2b\sin^2\theta$，从 0 积到$\theta_0$，${\cos\theta_0=\sqrt{\frac Rb}}$。积分是$b(\theta_0-\sin\theta_0\cos\theta_0)$，所以

$$
2\gamma=\frac{2\sqrt{2\mu Q}}\hbar\,b\,\Bigl[\arccos\sqrt{\frac Rb}-\sqrt{\frac Rb\Bigl(1-\frac Rb\Bigr)}\Bigr] .
$$

铀-238 剩下钍-234，${Z_{\mathrm d}=90}$。${R\approx9.30\,\mathrm{fm}}$，${b=\frac{2\times90\times1.44}{4.27}\,\mathrm{fm}\approx60.7\,\mathrm{fm}}$，${\mu\approx3.934\,\mathrm u}$。于是${\frac{\sqrt{2\mu Q}}\hbar\approx0.897\,\mathrm{fm^{-1}}}$，方括号约是 0.808，${2\gamma\approx88.0}$。

再算每秒撞几次。核里的势能取作 0，速度是${\sqrt{\frac{2Q}\mu}\approx1.45\times10^7\,\mathrm{m/s}}$，来回一趟走$2R$，每秒约$7.8\times10^{20}$次。

钋-212 剩下铅-208，${Z_{\mathrm d}=82}$，$Q$取更准的$8.954\,\mathrm{MeV}$，同样地算。

| | 铀-238 | 钋-212 |
| --- | --- | --- |
| $Q$ | $4.27\,\mathrm{MeV}$ | $8.95\,\mathrm{MeV}$ |
| $R$，$b$ | $9.30$，$60.7\,\mathrm{fm}$ | $9.01$，$26.4\,\mathrm{fm}$ |
| $2\gamma$ | 88.0 | 32.3 |
| $e^{-2\gamma}$ | $6\times10^{-39}$ | $9\times10^{-15}$ |
| 每秒撞墙 | $7.8\times10^{20}$次 | $1.2\times10^{21}$次 |
| 半衰期，算出 | $1.5\times10^{17}\,\mathrm s$ | $6\times10^{-8}\,\mathrm s$ |
| 半衰期，实测 | $1.41\times10^{17}\,\mathrm s$ | $3\times10^{-7}\,\mathrm s$ |

每秒撞墙的次数，钋是铀的 1.5 倍，这不算什么。差别几乎全在指数。能量加倍，$2\gamma$从 88 降到 32。

单把铀的$Q$换成$8.95\,\mathrm{MeV}$，别的不动，$2\gamma$也降到 37.7。二十几个数量级里，约有 22 个来自能量，其余来自电荷和半径。

铀的结果差得这么少，有运气的成分。

- 结果对$R$很敏感。$R$小$0.1\,\mathrm{fm}$，铀的半衰期就长到约 1.5 倍。$R$小一成，长到约 50 倍。1.2 这个系数，是能用的几个数里的一个。
- 核里先要有一个现成的$\alpha$粒子，这个机会没有算，等于当作 1。
- 核里的势能多深，也只是随手取了 0。取得深，撞得就勤，半衰期短到几分之一。

靠得住的是指数的规律。两个核的半衰期相差二十多个数量级。用同一个公式、同一种取$R$的办法，算出的和实测的都只差几倍以内。

## 常见误区

- 「:term[WKB 近似]{id="physics.quantum-mechanics.wkb-approximation"}只对很高的能量有用。」要的是势能变得缓，不是能量高。$\alpha$粒子的能量只有垒顶的几分之一。反过来，能量再高，碰到直上直下的边，它也说不出弹回多少。
