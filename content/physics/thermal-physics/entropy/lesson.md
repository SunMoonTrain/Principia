---
id: physics.thermal-physics.entropy
title: |
  克劳修斯不等式与熵
goal: |
  会由克劳修斯不等式定义熵，并说明$\frac{1}{T}$是热量的积分因子。
prerequisites: [physics.thermal-physics.carnot-theorem, math.ode.exact-equations]
minutes: 42
summary: |
  循环中$\oint\frac{\delta Q}{T}\le0$（$T$是热库的温度）；熵是状态函数，沿可逆过程$\dd S=\frac{\delta Q}{T}$。
status: reviewed
---

## 这一节要回答的问题

工程师设计汽轮机，要查水蒸气表（steam tables）。水在各种:term[温度]{id="physics.thermal-physics.temperature"}（temperature）、压强下的体积都列在上面，旁边还有一列，叫作:term[熵]{id="physics.thermal-physics.entropy"}（entropy）。没有哪种仪表能直接读出熵，这一列数是怎么来的？

更怪的是，从一个状态变到另一个状态，路线不同，吸的:term[热量]{id="physics.thermal-physics.heat"}（heat）可以不同，见[热容与焓](lesson:physics.thermal-physics.heat-capacity)第 8 题。熵是由热量算出来的，表上的数却只看水现在的状态。这怎么可能？

## 讲解

### 克劳修斯不等式

设:term[热机]{id="physics.thermal-physics.heat-engine"}（heat engine）只和两个:term[热库]{id="physics.thermal-physics.heat-reservoir"}（heat reservoir）交换:term[热量]{id="physics.thermal-physics.heat"}，两个热库的:term[温度]{id="physics.thermal-physics.temperature"}是$T_{\mathrm H}$和$T_{\mathrm L}$。每个:term[循环]{id="physics.thermal-physics.cyclic-process"}（cyclic process），它从热的一个吸热$Q_{\mathrm H}$，向冷的一个放热$Q_{\mathrm L}$，都取正值。

由:term[卡诺定理]{id="physics.thermal-physics.carnot-theorem"}（Carnot's theorem），它的:term[热机效率]{id="physics.thermal-physics.thermal-efficiency"}（thermal efficiency）$1-\frac{Q_{\mathrm L}}{Q_{\mathrm H}}$不超过$1-\frac{T_{\mathrm L}}{T_{\mathrm H}}$。移项就是

$$
\frac{Q_{\mathrm H}}{T_{\mathrm H}}-\frac{Q_{\mathrm L}}{T_{\mathrm L}}\le0 ,
$$

:term[可逆热机]{id="physics.thermal-physics.reversible-engine"}（reversible engine）取等号。把放热记成吸收负的热量，${Q_1=Q_{\mathrm H}}$，${Q_2=-Q_{\mathrm L}}$，它就写成${\frac{Q_1}{T_{\mathrm H}}+\frac{Q_2}{T_{\mathrm L}}\le0}$。热库再多，也是这个样子。

::anchor{id="thm-clausius-inequality"}
定理（:term[克劳修斯不等式]{id="physics.thermal-physics.clausius-inequality"}，Clausius inequality）：系统（system）经历一个循环，其间只和温度为$T_1,\dots,T_k$的热库交换热量，从第$i$个热库吸热$Q_i$（放热时为负），那么${\sum_i\frac{Q_i}{T_i}\le0}$。循环是:term[可逆过程]{id="physics.thermal-physics.reversible-process"}（reversible process）时取等号。$T_i$是热库的:term[热力学温度]{id="physics.thermal-physics.thermodynamic-temperature"}（thermodynamic temperature），过程不可逆时，它不一定是系统的温度。

:::proof
**证明思路**：另取一个热库，温度$T_0$高于各个$T_i$。给每个热库$T_i$配一台可逆热机，工作在它和热库$T_0$之间，把系统吸走的$Q_i$还给它。${Q_i<0}$时，热机倒过来当:term[制冷机]{id="physics.thermal-physics.refrigerator"}（refrigerator）用。

由:term[热力学温标]{id="physics.thermal-physics.thermodynamic-temperature-scale"}（thermodynamic temperature scale）的规定，这台热机同时从热库$T_0$吸热$\frac{T_0}{T_i}Q_i$。一个循环下来，系统和各台可逆热机都复原，各个热库$T_i$没有净变化。

只有热库$T_0$放出了热量$T_0\sum_i\frac{Q_i}{T_i}$，它全部变成了功（work）。由:term[开尔文表述]{id="physics.thermal-physics.kelvin-statement"}（Kelvin statement），它不能是正的。

可逆的循环能倒过来运行，每个$Q_i$变号，同理得等号。完整的证明见第 5 题。
:::

读法：每吸一份热，就除以那个热库的温度，记一笔账。走完一圈，总账不会是正的。

系统也可以依次接触许多热库，相邻两个的温度只差一点点。每一小段吸热$\delta Q$，那时热库的温度是$T$。上面的和取极限，就是

$$
\oint\frac{\delta Q}T\le0 .
$$

圈表示沿整个循环，把各小段的$\frac{\delta Q}T$加起来。它和气体做的功$\int p\,\dd V$是同一种写法。

### 熵

:term[可逆循环]{id="physics.thermal-physics.reversible-process"}里${\oint\frac{\delta Q}T=0}$。一定量的物质，两个:term[平衡态]{id="physics.thermal-physics.equilibrium-state"}（equilibrium state）A、B 之间总能找到可逆路径相连，这里当已知。

从 A 到 B 任取两条可逆路径，沿一条去，沿另一条倒着回来。倒着走时，每一小段的$\delta Q$只变号，合起来是一个可逆循环，$\frac{\delta Q}T$加起来是 0。所以两条路径上的$\int_{\mathrm A}^{\mathrm B}\frac{\delta Q}T$相等。

::anchor{id="def-entropy"}
一定量的物质，取定一个参考平衡态 O，规定平衡态 A 的:term[熵]{id="physics.thermal-physics.entropy"}为${S_{\mathrm A}=\int_{\mathrm O}^{\mathrm A}\frac{\delta Q_{\text{可逆}}}T}$，沿 O 到 A 的任一条可逆路径积分。$\delta Q_{\text{可逆}}$是沿这条路径吸的热，$T$是:term[热力学温度]{id="physics.thermal-physics.thermodynamic-temperature"}。相邻两个平衡态之间${\dd S=\frac{\delta Q_{\text{可逆}}}T}$。熵的单位是$\mathrm{J/K}$。

读法：沿一条可逆的路，把每一小段吸的热除以当时的:term[温度]{id="physics.thermal-physics.temperature"}，一路加起来。走哪一条可逆的路，加出来都一样。

为什么这样定义：

- 积分和可逆路径无关，$S$只由状态决定，是:term[状态函数]{id="physics.thermal-physics.state-function"}（state function，见[内能与热量](lesson:physics.thermal-physics.internal-energy#def-state-function)）。
- 可逆路径上，:term[热库]{id="physics.thermal-physics.heat-reservoir"}和系统传热时同温，$T$也就是系统的温度。
- 推理不靠哪种物质的性质，所以任何物质都有熵。

熵和:term[内能]{id="physics.thermal-physics.internal-energy"}（internal energy）一样，只定到差一个常数。换一个参考态，每个状态的熵都加上同一个数。

水蒸气表上的数就是这样来的。编表的人通常规定，$0.01\,^\circ\mathrm C$的液态水熵是 0。再量出水的:term[热容]{id="physics.thermal-physics.heat-capacity"}（heat capacity）、汽化时吸的热这些量，沿一条可逆的路线算出积分。换一条可逆的路线，吸的热可能变，每一份热要除以的温度也跟着变，加起来却还是同一个数。

边界情况：沿:term[不可逆过程]{id="physics.thermal-physics.irreversible-process"}（irreversible process），$\frac{\delta Q}T$（$T$取热库的温度）加起来一般不等于熵变，见[熵变的计算与熵增原理](lesson:physics.thermal-physics.entropy-increase)。

### $\frac1T$是积分因子

对:term[理想气体]{id="physics.thermal-physics.ideal-gas"}（ideal gas），可以把:term[熵]{id="physics.thermal-physics.entropy"}直接算出来。设一定量的理想气体只做体积变化的功，:term[定容摩尔热容]{id="physics.thermal-physics.constant-volume-heat-capacity"}（molar heat capacity at constant volume）$C_{V,\mathrm m}$不随:term[温度]{id="physics.thermal-physics.temperature"}变。

:term[可逆过程]{id="physics.thermal-physics.reversible-process"}是:term[准静态过程]{id="physics.thermal-physics.quasi-static-process"}（quasi-static process）。由[热容与焓](lesson:physics.thermal-physics.heat-capacity#thm-cv)，气体吸的:term[热量]{id="physics.thermal-physics.heat"}是${\delta Q=nC_{V,\mathrm m}\dd T+p\,\dd V}$。除以$T$，用${pV=nRT}$消去$p$：

$$
\frac{\delta Q}T=\frac{nC_{V,\mathrm m}}T\,\dd T+\frac{nR}V\,\dd V .
$$

两个系数各只含一个变量，所以交叉的偏导数都是 0：

$$
\frac{\partial}{\partial V}\Bigl(\frac{nC_{V,\mathrm m}}T\Bigr)=\frac{\partial}{\partial T}\Bigl(\frac{nR}V\Bigr)=0 .
$$

状态平面上${T>0}$、${V>0}$是矩形。由[恰当方程](lesson:math.ode.exact-equations#thm-exactness-test)一节的判别法，$\frac{\delta Q}T$是恰当的（exact）。它的势函数（potential function）就是熵：

$$
S=nC_{V,\mathrm m}\ln T+nR\ln V+\text{常数} .
$$

读法：体积不变时，气体变热，熵就增加。温度不变时，气体占的地方变大，熵也增加。

所以$\frac1T$是$\delta Q$的积分因子（integrating factor，见[恰当方程](lesson:math.ode.exact-equations#def-exact-integrating-factor)），乘出来的是全微分（total differential）$\dd S$。

这个式子以前见过两次。${n=1\,\mathrm{mol}}$时，它就是恰当方程那一节第 7 题的势函数。那里的$C_V$是这里的$C_{V,\mathrm m}$，$\delta Q$默认沿准静态过程。[热容与焓](lesson:physics.thermal-physics.heat-capacity)第 8 题的$S$，也是熵。

对理想气体，这是算出来的。对任何物质，由:term[热力学第二定律]{id="physics.thermal-physics.second-law"}（second law of thermodynamics），$\frac{\delta Q_{\text{可逆}}}T$总是熵的微小改变。

### 热力学基本方程

::anchor{id="thm-fundamental-relation"}
定理：一定量的物质，:term[可逆过程]{id="physics.thermal-physics.reversible-process"}中只做体积变化的功时，任意两个相邻的:term[平衡态]{id="physics.thermal-physics.equilibrium-state"}之间有${\dd U=T\dd S-p\,\dd V}$，这叫作:term[热力学基本方程]{id="physics.thermal-physics.fundamental-relation"}（fundamental thermodynamic relation）。

:::proof
**证明思路**：沿一段可逆过程，${\delta Q=T\dd S}$，${\delta W=p\,\dd V}$。代入:term[热力学第一定律]{id="physics.thermal-physics.first-law"}（first law of thermodynamics）${\delta Q=\dd U+\delta W}$即得。

式中只有:term[状态函数]{id="physics.thermal-physics.state-function"}。所以不管实际走的是什么过程，只要两头是相邻的平衡态，它就成立。
:::

读法：:term[内能]{id="physics.thermal-physics.internal-energy"}的改变分两份。:term[熵]{id="physics.thermal-physics.entropy"}多一点，内能就多一份，多少由$T$定。体积大一点，内能就少一份，多少由$p$定。

边界情况：过程不可逆时，$T\dd S$、$p\,\dd V$一般不再是吸的:term[热量]{id="physics.thermal-physics.heat"}和做的功。可两者之差仍是$\dd U$。

把$U$看成$S$、$V$的函数，从方程里就能读出

$$
\pdvc USV=T,\qquad \pdvc UVS=-p .
$$

第一式取倒数，得${\pdvc SUV=\frac1T}$。体积不变时，加进同样一小份内能，:term[温度]{id="physics.thermal-physics.temperature"}越低，熵增加得越多。

### 等熵过程

::anchor{id="def-isentropic"}
:term[熵]{id="physics.thermal-physics.entropy"}保持不变的过程叫作:term[等熵过程]{id="physics.thermal-physics.isentropic-process"}（isentropic process）。可逆的:term[绝热过程]{id="physics.thermal-physics.adiabatic-process"}（adiabatic process）每一小段${\delta Q=0}$、${\dd S=0}$，就是等熵过程。以熵$S$为横轴、:term[温度]{id="physics.thermal-physics.temperature"}$T$为纵轴的图叫作:term[$T$-$S$图]{id="physics.thermal-physics.ts-diagram"}（$T$-$S$ diagram）。:term[可逆过程]{id="physics.thermal-physics.reversible-process"}中${\delta Q=T\dd S}$，从左往右走时，吸的热是曲线下直到${T=0}$的面积，等熵过程是竖直线段。

读法：在这张图上看热，就像在:term[$p$-$V$图]{id="physics.thermal-physics.pv-diagram"}（p-V diagram）上看功。两者都是曲线下的面积。

为什么单独起名：「绝热」说的是没有:term[热量]{id="physics.thermal-physics.heat"}出入，「等熵」说的是一个:term[状态函数]{id="physics.thermal-physics.state-function"}不变。两者只在可逆时一致。

只做体积变化的功、没有摩擦（friction）的准静态绝热过程可逆，所以熵不变。拿$C_{V,\mathrm m}$不随温度变的:term[理想气体]{id="physics.thermal-physics.ideal-gas"}核对：沿:term[绝热线]{id="physics.thermal-physics.adiabat"}（adiabat），[$TV^{\gamma-1}$不变](lesson:physics.thermal-physics.adiabatic-processes#thm-adiabatic)。由${\frac R{C_{V,\mathrm m}}=\gamma-1}$，这正是$S$不变。

分析力学[浸渐不变量](lesson:physics.analytical-mechanics.adiabatic-invariants)第 7 题说，缓慢的绝热过程是等熵过程。那里的「缓慢」要理解成准静态，又没有能量耗散（energy dissipation）。

边界情况：

- 叶轮慢慢搅拌绝热容器里的气体，体积不变，温度升高，熵增加了。图上曲线下有面积，气体却没有吸热。
- :term[自由膨胀]{id="physics.thermal-physics.free-expansion"}（free expansion）也绝热，熵也增加。

## 几何图像

![左右两幅图，横轴都是熵 S；纵轴都是温度 T，从 0 画起，横轴的高度标着 0。左图的标题是「可逆过程：从 A 到 B」，一条向右上方的蓝色曲线从圆点 A 走到圆点 B，曲线中间有箭头；曲线和横轴之间、S_A 到 S_B 的一块涂成浅蓝色，写着曲线下的面积就是吸的热。右图的标题是「没有摩擦的卡诺循环：两段等温、两段等熵」，图中是一个矩形，上边在 T_H，下边在 T_L，四个角从左上起顺时针依次是 1、2、3、4，四条边上的箭头沿顺时针方向；上边上方写着吸热 Q_H，矩形内部涂成浅绿色，写着净功 W，矩形下边到横轴之间涂成浅蓝色，写着放热 Q_L](ts-diagram.svg)

纵轴从${T=0}$画起。左图：沿:term[可逆过程]{id="physics.thermal-physics.reversible-process"}从 A 到 B，吸的:term[热量]{id="physics.thermal-physics.heat"}是曲线下的面积$\int T\,\dd S$。

右图：没有摩擦的:term[卡诺循环]{id="physics.thermal-physics.carnot-cycle"}（Carnot cycle）由两段:term[等温过程]{id="physics.thermal-physics.isothermal-process"}（isothermal process）和两段:term[等熵过程]{id="physics.thermal-physics.isentropic-process"}组成，是一个矩形。矩形的宽是吸热那段的:term[熵变]{id="physics.thermal-physics.entropy"}$\Delta S$。

- 上边到横轴的整块是吸的热，${Q_{\mathrm H}=T_{\mathrm H}\Delta S}$。
- 蓝色的一块是放的热，${Q_{\mathrm L}=T_{\mathrm L}\Delta S}$。
- 一圈下来:term[内能]{id="physics.thermal-physics.internal-energy"}不变，所以绿色的一块就是净功。

## 例题

### 例 1　这样的循环可能吗

地热电站用地下的热水发电。把热水、周围的环境看成$400\,\mathrm K$和$300\,\mathrm K$的:term[热库]{id="physics.thermal-physics.heat-reservoir"}。设想一台机器，每个:term[循环]{id="physics.thermal-physics.cyclic-process"}从热水吸热$1000\,\mathrm J$，向环境放热$800\,\mathrm J$，不和别的热库交换:term[热量]{id="physics.thermal-physics.heat"}。

这可能吗？可逆吗？要是只放热$700\,\mathrm J$呢？

**为什么想到这么做**：算出:term[克劳修斯不等式]{id="physics.thermal-physics.clausius-inequality"}里的$\sum_i\frac{Q_i}{T_i}$，看它是负、是零还是正。

**推导**：放热记成负的吸热，

$$
\frac{1000\,\mathrm J}{400\,\mathrm K}+\frac{-800\,\mathrm J}{300\,\mathrm K}\approx-0.167\,\mathrm{J/K}<0 .
$$

这满足克劳修斯不等式，:term[热力学第二定律]{id="physics.thermal-physics.second-law"}不排除它。它不取等号，所以不是:term[可逆循环]{id="physics.thermal-physics.reversible-process"}。

它每个循环做功$200\,\mathrm J$，:term[热机效率]{id="physics.thermal-physics.thermal-efficiency"}是 0.20。:term[可逆热机]{id="physics.thermal-physics.reversible-engine"}的是${1-\frac{300}{400}=0.25}$，同样吸热$1000\,\mathrm J$，能做功$250\,\mathrm J$。这台机器少做的$50\,\mathrm J$，都当作热放给了环境。

只放热$700\,\mathrm J$时，和约是$+0.167\,\mathrm{J/K}$，大于零，所以不可能。这时热机效率是 0.30，超过了上限。能量的账算得平，也还是造不出来。
