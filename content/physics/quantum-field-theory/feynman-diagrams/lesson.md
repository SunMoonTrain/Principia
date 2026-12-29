---
id: physics.quantum-field-theory.feynman-diagrams
title: |
  维克定理和费曼图
goal: |
  会用两两配对算真空里场的乘积，由此写出费曼图的规则，并算两个粒子交换第三个粒子的散射。
prerequisites: [physics.quantum-field-theory.decay-rates]
minutes: 102
summary: |
  场两两配对，每种配法画一张图，照图写出散射的振幅。
status: reviewed
---

## 这一节要回答的问题

1949 年 1 月，美国物理学会在纽约开会。斯洛特尼克（Murray Slotnick）报告了电子和中子怎样互相作用，当场有人说他一定算错了。费曼（Richard Feynman）当晚赶到，花几个小时自己算了一遍，第二天去找他对答案。

答案对上了。斯洛特尼克问：你说昨晚算的，这是什么意思？我用了六个月！

费曼手里有什么？

## 讲解

### 一个点的场论

真的场在每个地方、每个时刻各有一个值。先把整个时空缩成一个点，场就只剩一个数$x$。

场处在:term[真空]{id="physics.quantum-field-theory.vacuum"}（vacuum）里时，[每个振子的位置都散成一个钟形](lesson:physics.quantum-field-theory.scalar-field-quantization#def-field-vacuum)，也就是正态分布（normal distribution）。学它的样子，让$x$也按标准正态分布取值，平均写成$\expval{\cdots}$。有的场还自己和自己碰，就添一项四次的：

$$
Z(\lambda)=\Bigl\langle e^{-\lambda x^4/24}\Bigr\rangle=\frac1{\sqrt{2\pi}}\int_{-\infty}^\infty e^{-x^2/2-\lambda x^4/24}\,\dd x .
$$

$\lambda$说碰得多强。这个积分没有简单的式子。照[衰变率那一节](lesson:physics.quantum-field-theory.decay-rates#thm-dyson-series)的办法，把碰的那一份展开，一次一次地算：

$$
Z=1-\frac\lambda{24}\expval{x^4}+\frac12\Bigl(\frac\lambda{24}\Bigr)^2\expval{x^8}-\cdots
$$

只要知道$x$的各次方平均是多少。

::anchor{id="thm-handshakes"}
**定理（握手）**　$x$服从标准正态分布。$n$是奇数时，${\expval{x^n}=0}$。$n$是正偶数时，$\expval{x^n}$等于$n$个人两两握手、每人恰好握一次的办法数，${\expval{x^n}=(n-1)(n-3)\cdots3\cdot1}$。

:::proof
**证明**：$n$是奇数时，正负两边抵消。${xe^{-x^2/2}}$是$-e^{-x^2/2}$的导数，分部积分，两头是 0，

$$
\expval{x\cdot x^{n-1}}=(n-1)\expval{x^{n-2}} .
$$

再看人。第一个人挑一个人握手，有$n-1$种挑法，剩下$n-2$个人照旧。两边一样地往下减，都减到 1。
:::

读法：积分不用做了，数握手就行。四个人有 3 种，八个人有 105 种。

所以${Z=1-\frac\lambda8+\frac{35}{384}\lambda^2-\cdots}$。取${\lambda=0.1}$，加到第二阶是$0.98841$。计算机直接算积分，得$0.98831$，只差万分之一。

### 握手画成图

$x^4$是四个人站在同一处。一个$x^4$画一个点，伸出四只手，握上的两只手连成一条线。

第一阶只有一个点。三种握法，图都是一个「8」字。图上看不出四只手谁是谁，所以三种合画一张，前面的数是${\frac3{24}=\frac18}$。

第二阶有两个点，105 种握法，照连法分成三张图：

![三张图，都有左右两个圆点。第一张每个点各带两个圈，两点之间没有线，写着 9 种。第二张每个点各带一个圈，两点之间连着两条线，写着 72 种。第三张两点之间连着四条线，写着 24 种](pairings.svg)

- 各握各的，${3\times3=9}$种。
- 两边各出两个人去握对方，${6\times6\times2=72}$种。
- 全都握对面的，${4!=24}$种。

加起来正好 105。这就是用图来记账：每张图代表一批握法，不会漏，也不会重。

每张图前面的数，也可以看着图说出来。拿「8」字来说，$\frac18$里的 8 从哪里来？每个圈的两头可以对调，两个圈是${2\times2}$种。两个圈又可以互换，再乘 2。

这 8 种动法都不改变图的样子，8 叫作这张图的对称的重数。$\frac1{24}$本来是给四只手换名字准备的。图越对称，换名字换出的新握法就越少，剩下的分母就是重数。

第三张图也一样：四条线随便调换，有 24 种，两个点又可以互换，重数是 48。直接数，${\frac12\cdot\frac{24}{24^2}=\frac1{48}}$，对得上。

头一张图断成两截。它的值是${\frac12\cdot\frac{9}{24^2}=\frac12\bigl(\frac18\bigr)^2}$，也就是两个「8」字各算各的，相乘，再除以 2，因为这两块一样，可以互换。

### 连不出去的图约掉

真正要问的，常是「添上了碰，场在这里散得多开」。这是一个比值：

$$
G=\frac{\expval{x^2\,e^{-\lambda x^4/24}}}{\expval{e^{-\lambda x^4/24}}} .
$$

上面的$x^2$是两个站在外面的人，每人只有一只手。算到第一阶，上面要${\expval{x^6}=15}$。这 15 种分两批：

- 外面两个人自己握，里面四个人自己握，3 种。里面那个「8」字和外面不连。
- 外面两个人都握到里面去，${4\times3=12}$种。

上面是${1-\frac{15}{24}\lambda}$，下面是${1-\frac3{24}\lambda}$，相除得${1-\frac{12}{24}\lambda}$。连不出去的那 3 种，正好约掉了。

::anchor{id="thm-vacuum-cancel"}
**定理（连不出去的约掉）**　上面、下面都按$\lambda$逐阶展开。那么$G$等于这样一些图的和：图里每个点，沿着线都走得到外面的那两只手。

:::proof
**证明**：展开的第$n$阶有$n$个点，前面是$\frac1{n!}$。每种握法里，把走得到外面的点挑出来，设有$k$个。挑法有$\frac{n!}{k!\,(n-k)!}$种，挑谁都一样。乘上$\frac1{n!}$，成了${\frac1{k!}\cdot\frac1{(n-k)!}}$。

两批点之间没有线，值就相乘。所以上面等于「走得到外面的」全部加起来，乘上「走不到的」全部加起来。后一个和，正是下面的$Z$。
:::

读法：没有外面的人，里面自己也在碰。这一份有没有外面的人都一样，所以不算在他们头上。

边界情况：外面的手不止两只，证明照旧。那时一张图还可以断成几截，只要每一截都有手伸到外面。

这样的图就是:term[费曼图]{id="physics.quantum-field-theory.feynman-diagram"}（Feynman diagram）的雏形。画图、数重数、约掉连不出去的，在一个数里已经看全了。下面把点放回时空。

### 场也两两握手

世界还用[衰变率那一节](lesson:physics.quantum-field-theory.decay-rates)的：不带电的$\phi$，质量$M$。带电的$\chi$和它的:term[反粒子]{id="physics.quantum-field-theory.antiparticle"}（antiparticle）$\bar\chi$，质量$m$。都没有自旋，作用的能量是${W=g\int\phi\,\chi^\dagger\chi\,\dd^3x}$。

用:term[自然单位]{id="physics.quantum-field-theory.natural-units"}（natural units）。从这里起，场算符不再戴帽子。

演化是一串:term[编时]{id="physics.quantum-field-theory.time-ordering"}（time ordering）的乘积。所以要会算许多场的编时乘积，在:term[真空]{id="physics.quantum-field-theory.vacuum"}里平均是多少。两个场的已经有了，就是:term[传播子]{id="physics.quantum-field-theory.propagator"}（propagator）$D_{\mathrm F}$。

::anchor{id="thm-wick"}
**定理（两两配对）**　$\phi$是自由的实:term[标量场]{id="physics.quantum-field-theory.scalar-field"}（scalar field），${x_1,\dots,x_n}$的时刻各不相同。$n$是奇数时，${\mel0{T\phi(x_1)\cdots\phi(x_n)}0=0}$。$n$是偶数时，它等于把$n$个场两两配对，每一对换成${D_{\mathrm F}(x_i-x_j)}$，乘起来，再对一切配法求和。这叫作:term[维克定理]{id="physics.quantum-field-theory.wick-theorem"}（Wick's theorem）。

:::proof
**证明**：给各点重新编号，让时刻从晚到早排，$T$就可以去掉。$\phi$拆成两半，湮灭的一半记作$\phi^+$，产生的一半记作$\phi^-$。

最左边的$\phi(x_1)$，产生的一半碰上$\bra0$是 0，只剩$\phi^+(x_1)$。把它一步步往右挪。每越过一个$\phi(x_j)$，多出一个对易子（commutator）。对易子是一个数，等于它自己的真空平均：

$$
\comm{\phi^+(x_1)}{\phi(x_j)}=\mel0{\phi(x_1)\phi(x_j)}0=D_{\mathrm F}(x_1-x_j) .
$$

最后一个等号，用了$x_1$比$x_j$晚。挪到最右边，碰上$\ket0$，得 0。所以

$$
\mel0{\phi(x_1)\cdots\phi(x_n)}0=\sum_{j=2}^nD_{\mathrm F}(x_1-x_j)\,\bigl\langle\text{去掉第}1\text{、第}j\text{个，剩下的}\bigr\rangle .
$$

第一个场挑一个去握手，剩下的照旧。一直减下去就得到结论。最后剩一个场，是 0。一个不剩，是${\braket{0}{0}=1}$。
:::

读法：和一个点的场论是同一句话。只是那里每握一次手值 1，这里值$D_{\mathrm F}$，看两个人隔多远。

边界情况：它靠的是自由的场只含产生、湮灭算符的一次式，状态又是真空。有作用的场没有这条，所以才要展开。

同一个点上的场，时刻相同，定理没有管。自己和自己握，得到的是挂在一个点上的圈，像前面的「8」字。它归有圈的图，这一节要算的图里碰不到。

另外三种情形，证明一字不改：

- 几种场混在一起，不同种的配不上，因为它们的真空平均是 0。
- 复的$\chi$只和$\chi^\dagger$配。${\mel0{T\chi\chi}0=0}$，电荷不守恒。
- 头尾有粒子时，粒子也算一只手。

第三种要算一次。进来的粒子是${\ket{\vb p}=\sqrt{2E_p}\,a_{\vb p}^\dagger\ket0}$，它也是产生算符的一次式，放在最右边。它和$x$处的场握手，值多少？场里湮灭的一半是${\phi^+(x)=\int\frac{\dd^3k}{(2\pi)^3}\frac1{\sqrt{2E_k}}\,a_{\vb k}\,e^{-ik\cdot x}}$，所以

$$
\mel0{\phi(x)}{\vb p}=\int\frac{\dd^3k}{(2\pi)^3}\sqrt{\frac{E_p}{E_k}}\;e^{-ik\cdot x}\,\mel0{a_{\vb k}a_{\vb p}^\dagger}0=e^{-ip\cdot x} .
$$

最后一步，$\mel0{a_{\vb k}a_{\vb p}^\dagger}0$就是对易子${(2\pi)^3\delta^3(\vb k-\vb p)}$。它让两个动量相等。出去的粒子放在最左边，取复共轭，得$e^{+ip\cdot x}$。

费米子的场也有这条定理，只是每对调一次要变号，用到时再说。

1950 年，维克（Gian-Carlo Wick）写文章把这件事理清楚。照图写式子的规则，费曼已经在用，戴森（Freeman Dyson）也由场论推了出来。

### 两个$\chi$碰一下

两个$\chi$对撞，带着动量$p_1$、$p_2$进来。出去时是$p_3$、$p_4$，方向都变了。碰一次不行，一个点上只能取走一个$\phi$，或者放出一个，头尾却没有$\phi$。碰两次的一项是

$$
\frac{(-ig)^2}2\iint\dd^4x\,\dd^4y\;\mel{p_3p_4}{T\,(\phi\chi^\dagger\chi)(x)\,(\phi\chi^\dagger\chi)(y)}{p_1p_2} .
$$

$\phi(x)$只好和$\phi(y)$握，得$D_{\mathrm F}(x-y)$。

进来的两个，一个在$x$被$\chi$取走，一个在$y$。出去的两个，也是一个在$x$、一个在$y$造出来。有没有粒子不碰、直接穿过去的？那时动量没有变，不是我们要的。

一共${2\times2=4}$种握法。把$x$、$y$的名字对调，4 种就两两相同，正好消掉前面的$\frac12$。剩下两种，不同在于$p_1$和谁在同一个点上：是$p_3$，还是$p_4$。

先算$p_1$、$p_3$在一起的：

$$
(-ig)^2\iint\dd^4x\,\dd^4y\;e^{-i(p_1-p_3)\cdot x}\,e^{-i(p_2-p_4)\cdot y}\,D_{\mathrm F}(x-y) .
$$

把${D_{\mathrm F}(x-y)=\int\frac{\dd^4q}{(2\pi)^4}\frac i{q^2-M^2+i\varepsilon}e^{-iq\cdot(x-y)}}$代进去。对$x$积分，得${(2\pi)^4\delta^4(p_1-p_3+q)}$。对$y$积分，得${(2\pi)^4\delta^4(p_2-p_4-q)}$。每个点上，动量各自守恒。

一个$\delta$函数吃掉$q$的积分，另一个剩下，说总的四维动量守恒：

$$
(-ig)^2\,\frac i{(p_1-p_3)^2-M^2+i\varepsilon}\;(2\pi)^4\delta^4(p_1+p_2-p_3-p_4) .
$$

另一种握法，只要把$p_3$、$p_4$对调。照:term[不变振幅]{id="physics.quantum-field-theory.invariant-amplitude"}（invariant amplitude）的定义，两种加起来，再拿掉${i(2\pi)^4\delta^4}$，

$$
\mathcal M=\frac{g^2}{M^2-(p_1-p_3)^2}+\frac{g^2}{M^2-(p_1-p_4)^2} .
$$

这里分母不会是 0，$i\varepsilon$就不写了。

![三张图，时间从左往右。第一张标 t，上面一条实线从 p1 到 p3，下面一条从 p2 到 p4，中间一条竖的虚线。第二张标 u，p1 进来以后连到右下的 p4，p2 连到右上的 p3，两条出去的线交叉。第三张标 s，左边一条进来的 χ 和一条箭头朝外的反粒子线并到一个点，一条横的虚线通到另一个点，再分成两条](exchanges.svg)

实线是$\chi$，箭头跟着电荷走。虚线是$\phi$。前两张就是刚算的两种握法，左边进来，右边出去。第三张后面再说。

### 规则可以自己写了

再看一眼刚才的式子，拿它和图对一对：

- 两个$-ig$，图上有两个点。
- 一个$\frac i{q^2-M^2}$，图上有一条中间的线。
- 外面的线什么也没有添，$\frac12$不见了。

不妨先停一停，自己写出规则，再往下看。

::anchor{id="def-feynman-diagram"}
把:term[编时]{id="physics.quantum-field-theory.time-ordering"}级数的一项里的一种配法画出来：每个作用的时空点画一个点，每一对画一条线，进来、出去的粒子各画一条伸到外面的线。给点换名字以后一样的，只画一张。这样的图叫作:term[费曼图]{id="physics.quantum-field-theory.feynman-diagram"}（Feynman diagram）。没有圈的叫作树图（tree diagram）。

读法：图只管谁和谁连着。线画弯画直，点画高画低，都不改变它代表的那个数。

为什么画图：配法多得数不过来，图替我们分好了类，又直接写得出式子。

边界情况：图不必连成一片。连不到外面的那几块，在时空里也约得掉，办法和[前面的定理](lesson:physics.quantum-field-theory.feynman-diagrams#thm-vacuum-cancel)一样，也要除以一个数。它是:term[散射矩阵]{id="physics.quantum-field-theory.s-matrix"}（scattering matrix）$S$在头尾都没有粒子时的振幅$\mel0S0$。

::anchor{id="thm-feynman-rules"}
**定理（这个小世界的规则）**　作用是${W=g\int\phi\chi^\dagger\chi\,\dd^3x}$。只取连成一片、外线上不另挂圈的图，$i\mathcal M$是它们的和；算到有圈的阶时，外线的归一化还要另外修正。每张图这样写：每个点乘$-ig$，四维动量在每个点上守恒；每条中间的线，动量是$q$，$\phi$乘${\frac i{q^2-M^2+i\varepsilon}}$，$\chi$乘${\frac i{q^2-m^2+i\varepsilon}}$；外线乘 1；守恒定不下来的动量$k$，每个添一个${\int\frac{\dd^4k}{(2\pi)^4}}$。

:::proof
**证明思路**：每条线都写成动量的积分，每个点对时空积分，给出一个${(2\pi)^4\delta^4}$。这些$\delta$函数把线上的动量定住，留下总的一个。

第$n$阶前面有$\frac1{n!}$。$n$个点换名字有$n!$种，每种都是同一张图，正好抵消。

会不会换了名字，配法却没有变，于是多除了？这个世界里不会。每个点上的三只手各不相同，从一条外线出发，照着线一个点一个点走过去，每个点是谁都定死了。
:::

读法：看着图，从一头走到另一头，碰见什么就乘什么。外线上挂圈，比如一条$\chi$外线半路放出一个$\phi$，又自己收回来。这一节不算这种图。

费曼一个晚上做完的事，就是这样：画图，照图写式子，再积分。快在哪里，第 1 题去数。

先拿旧账试一试。$\phi$衰变成$\chi\bar\chi$，图上只有一个点，没有中间的线，${i\mathcal M=-ig}$。所以${\mathcal M=-g}$，和衰变率那一节一样。

再换个新的过程：$\chi$和$\bar\chi$碰上，变成两个$\phi$。每个点上只有一条$\phi$线，所以两个$\phi$从两个不同的点出来，中间连着的是一条$\chi$线。哪个$\phi$从哪个点出来，有两种，于是有两张图。

进来的$\chi$带着动量$p_1$。出去的两个带着$k_1$、$k_2$。照规则写，

$$
\mathcal M=\frac{g^2}{m^2-(p_1-k_1)^2}+\frac{g^2}{m^2-(p_1-k_2)^2} .
$$

没有碰时空积分，也没有数配法，看图就写完了。分母里换成了$m$，因为中间跑的是$\chi$。

只画头几张，要作用弱。$g$的单位和能量一样，得拿它和质量比。

每多碰两次，多乘的是$\frac{g^2}{16\pi m^2}$这一类的数。粒子很慢、$\phi$又很轻时，还要再乘上约$\frac mM$，例 1 会算到。合起来比 1 小得多才行。

边界情况有三个：

- 一点上几只手是一样的，像前面的$x^4$，还要除以图的对称的重数。
- 有圈的图，动量要从负无穷积到正无穷，常常发散。它们和外线上挂的圈，都归[圈图、重整化和跑动的电荷](lesson:physics.quantum-field-theory.vacuum-polarization)。
- [传播子那一节](lesson:physics.quantum-field-theory.propagators#thm-static-source)的线每头乘$+ig$，因为那里的$+j\phi$写在拉格朗日密度里，和能量差一个负号。两头相乘，一样。

### 三个数，三种交换

::anchor{id="def-mandelstam"}
两个粒子变成两个，四维动量依次是$p_1$、$p_2$进，$p_3$、$p_4$出。${s=(p_1+p_2)^2}$，${t=(p_1-p_3)^2}$，${u=(p_1-p_4)^2}$，这三个数叫作曼德尔施塔姆变量（Mandelstam variables）。

读法：$s$是总能量的平方（在总动量是 0 的参考系里）。$t$、$u$是照两种认法，粒子的四维动量改变多少，再平方。

为什么用它们：换惯性系都不变，中间那条线的分母正好由它们来写。边界情况：$t$不是时间，$u$不是速度。

在总动量是 0 的参考系里，两个$\chi$弹开，能量不变。每个动量的大小是$p$，偏开的角度是$\theta$，所以

$$
t=-2p^2(1-\cos\theta),\qquad u=-2p^2(1+\cos\theta) .
$$

两个都不是正的，线上的$\phi$离${q^2=M^2}$还远。

换成$\chi$和$\bar\chi$碰，就有第三种。两个先并成一个$\phi$，再分开，中间那条线带着全部能量，${q^2=s}$。同一只手既能取走$\chi$，也能造出$\bar\chi$，所以这张图也得算上：

$$
\mathcal M(\chi\bar\chi\to\chi\bar\chi)=\frac{g^2}{M^2-t}+\frac{g^2}{M^2-s} .
$$

$t$是$\chi$的四维动量改变多少，再平方。为什么没有$u$的一项？要有它，就得有一个点，进来的是$\chi$，出去的是$\bar\chi$。那里电荷对不上，$\phi$又不带电，补不了这个差。

### 慢下来，就是汤川势

$\chi$走得很慢时，这些图说的是什么？把两个$\chi$当成分得清的两种粒子，在点上又不换身份，就只有$t$那张。${t=-|\vb q|^2}$，$\vb q$是动量的改变，

$$
\mathcal M=\frac{g^2}{|\vb q|^2+M^2} .
$$

这个分母，[玻恩近似](lesson:physics.quantum-mechanics.born-approximation#thm-born-yukawa)（Born approximation）里见过。

::anchor{id="thm-yukawa-limit"}
**定理（树图的慢极限）**　两个分得清、质量都是$m$的粒子，都照${g\phi\chi^\dagger\chi}$和$\phi$作用，速率远小于光速，只算交换一个$\phi$。那么散射和处在势能${U(r)=-\frac{C}{r}e^{-Mr}}$里、用玻恩近似算出的一样，${C=\frac1{4\pi}\bigl(\frac g{2m}\bigr)^2}$，散射振幅是${f=\frac{\mathcal M}{16\pi m}}$。

:::proof
**证明**：换回每单位体积一个粒子的归一化，四条外线各除以${\sqrt{2E}\approx\sqrt{2m}}$，一共除以$4m^2$。

另一边，碰一次势能$U$。它的傅里叶变换记作$\tilde U$。照同样的定义，除过的振幅应当是$-\tilde U$，和碰一次得$-g$是一个道理。所以${\tilde U=-\frac{g^2}{4m^2}\cdot\frac1{|\vb q|^2+M^2}}$，变回来就是$U(r)$。

两个粒子的约化质量是$\frac m2$。玻恩近似给出${f=-\frac{m/2}{2\pi}\tilde U=\frac{\mathcal M}{16\pi m}}$。
:::

读法：交换一个$\phi$，就是在汤川势（Yukawa potential）里折转一次。两个$\chi$相吸，和[传播子那一节](lesson:physics.quantum-field-theory.propagators#thm-scalar-attraction)两个钉住的源合得上，那里的源强就是$\frac g{2m}$。

边界情况：$\chi$和$\bar\chi$之间也有这一份，正负号不变，所以也相吸。这种:term[标量场]{id="physics.quantum-field-theory.scalar-field"}不管电荷。

玻恩近似后面的几项呢？[玻恩级数](lesson:physics.quantum-mechanics.born-approximation#def-born-series)里，第$n$项在势能里折转$n$次。画出来就是一架梯子：两条$\chi$线，中间一前一后横着$n$条$\phi$。

粒子要很慢，$\phi$来回一趟比粒子走动快得多。这时，这一族图的主要部分就是玻恩级数的第$n$项（这里不细证）。

:term[费曼图]{id="physics.quantum-field-theory.feynman-diagram"}比它多。横档可以叉着，线上可以鼓圈，粒子可以快。

### 分不清谁是谁

还剩$u$那张图。[玻恩近似那一节](lesson:physics.quantum-mechanics.born-approximation)说过，两个完全一样的粒子互相散射，要另算。现在来算。

两个$\chi$一模一样。朝$\theta$飞的那一个，可能是偏了$\theta$的甲，也可能是偏了$\pi-\theta$的乙。$t$和$u$两张图说的正是这两种，场论让我们把振幅加起来，不是把机会加起来。

::anchor{id="thm-identical-scattering"}
**定理（一样的粒子散射）**　两个一样的粒子，在总动量是 0 的参考系里很慢地对撞，之间的势能只看距离，不碰自旋。$f(\theta)$是把它们当成分得清时的散射振幅，${0<\theta<\pi}$。空间部分的波函数对调后不变，在$\theta$方向收到一个粒子的微分截面是${|f(\theta)+f(\pi-\theta)|^2}$。对调后变号，就是${|f(\theta)-f(\pi-\theta)|^2}$。

:::proof
**证明**：两个粒子的相对位置是$\vb r$，对调就是把$\vb r$换成$-\vb r$。入射的波要写成${\frac1{\sqrt2}(e^{ikz}\pm e^{-ikz})}$。

散射是线性的，后一半的结果只要把方向倒过来，$\theta$换成$\pi-\theta$。远处的散射波就是${\frac1{\sqrt2}\bigl(f(\theta)\pm f(\pi-\theta)\bigr)\frac{e^{ikr}}r}$。

探测器收到甲或者收到乙都响一次，两份相同，和$\frac1{\sqrt2}$的平方抵消。
:::

读法：分得清的两种粒子，两个机会相加。分不清的，先加减，再平方。

正负号由自旋定。整个状态的对调规矩是[自旋统计定理](lesson:physics.quantum-field-theory.dirac-field#thm-spin-statistics)给的，自旋那一份对称不对称，空间这一份跟着配。没有自旋的粒子取加号。两个电子自旋朝同一边，取减号，正对着弹到$90^\circ$，一个也收不到。

自旋没有挑过，两种就各按份额平均。第 4 题去数。

要是算全部的截面，$\theta$从 0 到$\pi$，每次碰撞数了两遍，要除以 2。

## 几何图像

:::anim{component="function-plot"}
range: { x: [0, 180], y: [0, 5] }
functions:
  - expr: "((1+a)/(1+a*(1-cos(x*pi/180))) + (1+a)/(1+a*(1+cos(x*pi/180))))^2"
    label: |
      两张图先相加，再平方
  - expr: "((1+a)/(1+a*(1-cos(x*pi/180))))^2 + ((1+a)/(1+a*(1+cos(x*pi/180))))^2"
    label: |
      各自平方，再相加
sliders:
  - name: a
    min: 0
    max: 0.4
    step: 0.05
    default: 0.3
    label: |
      $\frac{2p^2}{M^2}$
:::

两个没有自旋的$\chi$对撞。横轴（图上写作 x）是偏开的角度，单位是度。纵轴（图上写作 y）是微分截面，拿只有一张图时$90^\circ$处的值当 1。

高的一条是一样的粒子，低的一条假装分得清。能量越高，$\frac{2p^2}{M^2}$越大，两头翘得越厉害，因为$t$或$u$接近 0。两条都左右对称：一个往前，另一个就往后。

## 例题

### 例 1　画两张图，够不够算核力

1930 年代起，人们用交换介子来说核力。把两个核子当作一样的、没有自旋的$\chi$，${m=939\,\mathrm{MeV}}$。$\phi$当作 π 介子（pion），${M=138\,\mathrm{MeV}}$。这是个粗模型。

（1）写出$\mathcal M$和总截面，再取很慢的极限。

（2）要把两个核子勉强粘在一起，汤川势里的$C$约得有$0.25$（由薛定谔方程用数值算出来的，当已知）。这时慢的总截面是多少？

（3）再换一次$\phi$，会添上多少？

**为什么想到这么做**：$\mathcal M$讲解里有了，缺的是它和截面的关系。$C$又把$g$定了下来。至于靠不靠得住，要看下一阶有多大。

**推导**：（1）${\mathcal M=\frac{g^2}{M^2-t}+\frac{g^2}{M^2-u}}$。

[衰变率那一节](lesson:physics.quantum-field-theory.decay-rates)第 6 题推过两体到两体的截面，那里$|\mathcal M|^2$和方向无关。现在有关，就停在对方向积分以前，每单位立体角是$\frac1{4\pi}$份。总动量是 0，总能量是$\sqrt s$，进出的动量大小一样，

$$
\dv\sigma\Omega=\frac{|\mathcal M|^2}{64\pi^2s} .
$$

两个末态粒子一样，总截面是${\sigma=\frac12\int\dv\sigma\Omega\,\dd\Omega}$。

很慢时，$t$、$u$都趋于 0，${s\to4m^2}$。这时${\mathcal M\to\frac{2g^2}{M^2}}$，各个方向一样。于是

$$
\sigma\to\frac12\cdot4\pi\cdot\frac{4g^4}{64\pi^2\cdot4m^2M^4}=\frac{g^4}{32\pi m^2M^4} .
$$

（2）${g^2=16\pi m^2C}$，代进去，${\sigma=8\pi\bigl(\frac{mC}{M^2}\bigr)^2}$。换回长度，${\frac{mC}{M^2}\hbar c=2.43\,\mathrm{fm}}$，

$$
\sigma\approx8\pi\times(2.43\,\mathrm{fm})^2\approx149\,\mathrm{fm^2}\approx1.5\,\mathrm b .
$$

（3）看玻恩级数的第二项。多折转一次，多乘一个$\tilde U$，再除以始末的能量减去中途的能量。

很慢时，始末的能量当作 0。中途两个粒子各带动量$k$，能量一共是${2\cdot\frac{k^2}{2m}=\frac{k^2}m}$。所以折转两次和折转一次之比是

$$
\frac{\int\frac{\dd^3k}{(2\pi)^3}\,\tilde U(k)\,\frac{-m}{k^2}\,\tilde U(k)}{\tilde U(0)}=\frac{mC}{2M} .
$$

这里${\tilde U(k)=-\frac{4\pi C}{k^2+M^2}}$，用到${\int_0^\infty\frac{\dd k}{(k^2+M^2)^2}=\frac\pi{4M^3}}$。代数，得$0.85$。

**白话**：添上的一份，差不多和头一份一样大，没有理由指望后面的就小。所以$1.5\,\mathrm b$连量级都靠不住。真的慢中子打质子，量到约$20\,\mathrm b$。中子和质子分得清，照这个模型又不换身份，只有$t$一张图，还要再减一半，差得更远。

图没有画错，是$C$不够小。带电粒子之间，这个位置上站的是$\frac1{137}$。只要跑得不太慢，每多换一次就小两个数量级左右，画两张就准得多。图好不好用，看作用强不强。

### 例 2　把能量扫过一个峰

1962 到 1963 年，布鲁克黑文的气泡室里成对地飞出 K 介子和反 K 介子。把每一对的能量、动量合起来算不变质量，在$1020\,\mathrm{MeV}$附近挤出一个窄峰，后来叫 φ 介子。

用小世界模仿它，让$\chi$代表$K^+$，${m=493.7\,\mathrm{MeV}}$。$\phi$的质量取${M=1019.5\,\mathrm{MeV}}$。真的 φ 介子自旋是 1，这里当作 0，并且只许它变成$\chi\bar\chi$，宽度取量到的${\Gamma=4.25\,\mathrm{MeV}}$。

拿$\chi\bar\chi$对撞，总能量$E$扫过$M$。截面长什么样，最高多少？

**为什么想到这么做**：${s=E^2}$扫过$M^2$，$s$那张图的分母变成 0，别的图都比它小得多。真的机会不会是无穷大，一定漏了什么。

**推导**：漏的是$\phi$自己会衰变。寿命有限，能量就不是一个准数，[峰的样子](lesson:physics.quantum-mechanics.fermi-golden-rule#thm-level-shape)是${\frac1{(E-M)^2+(\Gamma/2)^2}}$。

所以把中间那条线换成${\frac i{s-M^2+iM\Gamma}}$。在峰附近${s-M^2\approx2M(E-M)}$，取模的平方，正好给出这个峰。树图自己给不出$\Gamma$，它藏在线上鼓出的圈里。于是

$$
\sigma\approx\frac1{16\pi M^2}\cdot\frac{g^4}{4M^2\bigl[(E-M)^2+\Gamma^2/4\bigr]} .
$$

这里$|\mathcal M|^2$和方向无关，衰变率那一节第 6 题的式子直接能用。

$g$呢？[两体衰变率](lesson:physics.quantum-field-theory.decay-rates#thm-two-body-rate)说${\Gamma=\frac{p}{8\pi M^2}g^2}$，$p$是峰上每个粒子的动量，所以${g^2=\frac{8\pi M^2\Gamma}p}$。代进去，在${E=M}$处，

$$
\sigma_{\max}=\frac{4\pi}{p^2} .
$$

$g$和$\Gamma$全约掉了，只剩下动量。代数：${p=\frac12\sqrt{M^2-4m^2}=126.9\,\mathrm{MeV}}$，${\frac{\hbar c}p=1.555\,\mathrm{fm}}$，${\sigma_{\max}\approx30\,\mathrm{fm^2}=0.30\,\mathrm b}$。

离开峰$10\,\mathrm{MeV}$，截面变为${\frac1{1+(20/4.25)^2}\approx\frac1{23}}$。

**白话**：只有这一条路可走时，峰有多高，和作用强弱无关，只看波长。作用弱，只是让峰变窄。这样的峰难找，不是因为矮，是因为窄：能量一格一格地扫，步子大了，就从峰的两边跨过去。

窄也有好处。$\Gamma$是$4.25\,\mathrm{MeV}$，寿命就是$1.5\times10^{-22}$秒。没有钟量得了这么短的时间，一张能量的图却读得出来。

## 常见误区

- 「:term[维克定理]{id="physics.quantum-field-theory.wick-theorem"}对什么场都成立。」它要自由的场，要:term[真空]{id="physics.quantum-field-theory.vacuum"}。每一对写成$D_{\mathrm F}$，还要:term[编时]{id="physics.quantum-field-theory.time-ordering"}。有作用的场不能直接两两配对，得先展开成自由场的乘积，再一项一项地配。
- 「两张图是两种可能，各算机会，再相加。」末态一样时，振幅先相加，再平方，不是机会相加。交叉的那一项可以很大，几何图像里两条线差的就是它。
- 「有了规则，多画几张就能要多准有多准。」$g$大，多一阶不见得更准，例 1 就是。$g$小，也有一个尽头，见第 5 题。
- 「${\frac i{q^2-M^2}}$分母会是 0，所以截面会是无穷大。」那是漏了$\phi$会衰变。补上宽度，峰就有顶。
