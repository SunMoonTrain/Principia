---
id: physics.quantum-mechanics.parity-and-nodes
title: |
  宇称与节点
goal: |
  会用宇称和节点数，不解方程就说出一维束缚态的样子和先后次序。
prerequisites: [physics.quantum-mechanics.bound-states]
minutes: 101
summary: |
  中间没有墙，低于远处$V$的第$n$级有$n-1$个节点；$V$对称时偶奇交替。
status: reviewed
---

## 这一节要回答的问题

氨分子像一个矮矮的三脚架。三个氢原子连成一个平面，氮原子在平面外，离它约$0.04\,\mathrm{nm}$。氮在平面的这一侧还是那一侧，完全没有分别。

只看氮在两侧之间的来回，不计分子的转动。氨分子最低的两个:term[能级]{id="physics.quantum-mechanics.energy-level"}（energy level）却不相同，相差约$10^{-4}\,\mathrm{eV}$。再往上一个能级，离它们有这个差的一千多倍。最低的两个状态，一个左右对称，一个左右反对称。

不去解方程，能不能先看出事情非这样不可？哪一个更低？

## 讲解

这一节只讲一维。和[束缚态的一般性质](lesson:physics.quantum-mechanics.bound-states)里一样，势能$V(x)$取实数值，不随时间变，而且分段连续。有无限高的墙时，只对粒子能到的地方这样要求。$V$贴着墙可以没有界，要用到有界的地方另外写明。

### 把波函数左右翻转

取一条轴，穿过氮原子，垂直于三个氢原子的平面。氮离平面多远记作$x$，平面在${x=0}$处。氮和三个氢沿这条轴相对运动，像一个粒子在直线上动，质量约是氢原子的两倍半。这是一维的模型，分子的转动和别的振动都没有算。

$V(x)$有两个谷，在${x=0}$的两侧，中间隔着一道约$0.25\,\mathrm{eV}$高的:term[垒]{id="physics.quantum-mechanics.potential-barrier"}（potential barrier）。把分子照一下镜子，氮就换到了另一侧，能量不变。所以${V(-x)=V(x)}$，$V$是偶函数（even function）。

:term[波函数]{id="physics.quantum-mechanics.wave-function"}（wave function）也可以照镜子，由$\psi(x)$得到$\psi(-x)$。有的波函数照出来和原来一样，有的只多一个负号。多数波函数，两样都不是。

::anchor{id="def-parity"}
设$\psi(x)$是一个状态的波函数。对每个$x$都有${\psi(-x)=\psi(x)}$时，说这个状态的:term[宇称]{id="physics.quantum-mechanics.parity"}（parity）是偶的。对每个$x$都有${\psi(-x)=-\psi(x)}$时，说它的宇称是奇的。两样都不满足时，说它没有确定的宇称。

读法：偶宇称的曲线，左右一模一样。奇宇称的曲线，左右一正一负，在正中间是 0。

为什么只挑这两种：翻转以后要是只多出一个常数$c$，再翻一次就多出$c^2$。翻两次一定还原，所以${c^2=1}$，$c$只能是 1 或 −1。

它有什么用：两种情形里$|\psi|^2$都左右对称，左右两边各有一半的概率。知道了右半边，左半边就不必再求。

边界情况有三个：

- $\psi$乘上一个不为 0 的常数，宇称不变。所以宇称是状态的性质，和:term[归一化]{id="physics.quantum-mechanics.normalization"}（normalization）没有关系。
- 没有确定的宇称很平常。$e^{ikx}$（${k\ne0}$）翻转以后是$e^{-ikx}$，不是原来那个的倍数。一个偶的加一个奇的，也没有确定的宇称。
- 翻转要对着一个点。对称中心在${x=c}$时，条件改成${\psi(2c-x)=\pm\psi(x)}$，把原点挪到$c$，就回到上面的写法。例如:term[无限深方势阱]{id="physics.quantum-mechanics.infinite-square-well"}（infinite square well）在${0\le x\le a}$，对称中心就是$\frac a2$。

### 束缚态不是偶的，就是奇的

::anchor{id="thm-parity"}
定理：设粒子能到的地方是一整段区间，对${x=0}$左右对称，$V$在里面分段连续，${V(-x)=V(x)}$。又设区间的两头或者是无限高的墙，而且$V$在墙边有界，或者伸到无穷远，而且$V$在足够远的地方不低于某个数。那么每个:term[束缚态]{id="physics.quantum-mechanics.bound-state"}（bound state）都有确定的:term[宇称]{id="physics.quantum-mechanics.parity"}：:term[波函数]{id="physics.quantum-mechanics.wave-function"}或者是偶函数，或者是奇函数。

:::proof
**证明**：设$\psi$的能量是$E$，记${\phi(x)=\psi(-x)}$。求两次导数，负号出现两次，抵消了，所以${\phi''(x)=\psi''(-x)}$。在$\psi$的方程里，把$x$换成$-x$。$V$左右对称，不受影响，所以

$$
-\frac{\hbar^2}{2m}\phi''(x)+V(x)\,\phi(x)=E\,\phi(x) .
$$

$V$跳跃的点上，$\phi$和$\phi'$也连续。墙上$\phi$也是 0。$|\phi|^2$的积分和$|\psi|^2$的相等。所以$\phi$也是束缚态，能量同样是$E$。

[不简并（nondegenerate）的定理](lesson:physics.quantum-mechanics.bound-states#thm-nondegenerate)（1）说，能量相同的两个束缚态只差一个常数倍。它的条件这里都满足。所以有常数$c$，使${\psi(-x)=c\,\psi(x)}$对每个$x$成立。

把$x$换成$-x$，再用一次，得${\psi(x)=c\,\psi(-x)=c^2\psi(x)}$。$\psi$不恒为零，所以${c^2=1}$，$c$是 1 或 −1。
:::

读法：翻转以后还是同一个能量的状态。一个能量又只有一个状态，所以翻出来的只能是它自己。

不:term[简并]{id="physics.quantum-mechanics.degeneracy"}（degeneracy）的定理只要求一头合条件。这里$V$左右对称，一头合，另一头也就合。

开头的问题答了一半。氨分子最低的两个状态，每一个都是偶的或奇的，没有别的可能。

边界情况有四个：

- 正中间有一堵无限高的墙。这时粒子能到的不是一整段区间，不简并的定理用不上。两边各有一个一样的阱，粒子只待在左边的那个束缚态，就既不偶也不奇。偶的、奇的组合仍旧挑得出来，只是不再非如此不可。
- $V$不对着任何一点左右对称。这时翻转以后，方程变成了另一个方程，定理什么也没说。
- :term[散射态]{id="physics.quantum-mechanics.scattering-state"}（scattering state）不归它管。处处${V=0}$时，$e^{ikx}$和$e^{-ikx}$能量相同，单独哪一个都没有确定的宇称。
- 几个束缚态:term[叠加]{id="physics.quantum-mechanics.superposition"}（superposition）起来，一般已经不是束缚态，也不归它管。

### 节点

只知道一个是偶的、一个是奇的，还说不出哪个能量低。要再数一样东西。

::anchor{id="def-node"}
设粒子能到的地方是一整段区间，$\psi$是一维:term[束缚态]{id="physics.quantum-mechanics.bound-state"}的:term[波函数]{id="physics.quantum-mechanics.wave-function"}，已经取成实函数。在这段区间的内部，使${\psi(x_0)=0}$的点$x_0$叫作它的:term[节点]{id="physics.quantum-mechanics.node"}（node）。墙上的 0 和无穷远处的趋于 0，都不算节点。

读法：节点是曲线在半路上碰到横轴的地方。那一点的概率密度是 0。

为什么可以取实函数：不:term[简并]{id="physics.quantum-mechanics.degeneracy"}的定理条件满足时，束缚态的波函数是一个实函数[乘一个复常数](lesson:physics.quantum-mechanics.bound-states#thm-nondegenerate)。这个常数不是 0，零点还在原处。取成实函数，才说得上正负，才画得出曲线。

为什么两头不算：每个束缚态在两头都要收住。人人都有的 0，分不出谁是谁。

为什么要是一整段区间：中间有无限高的墙时，粒子可以只待在左边。$\psi$在右边一整段里就处处是 0，每一点都算节点，数起来就没有意思了。

弦上的驻波（standing wave）也有始终不动的点，叫作波节，英文也是 node。那是另一个词条，这里说的是波函数的零点。

::anchor{id="thm-node-crossing"}
定理：设粒子能到的地方是一整段区间，$V$在里面分段连续。束缚态的实波函数，在节点处斜率不是 0，所以在节点两侧一定变号。

:::proof
**证明**：设在节点$x_0$处${\psi'(x_0)=0}$。这一点上，值和导数就都是 0。由[存在唯一性](lesson:math.ode.second-order-linear#thm-existence-linear)，$\psi$在$V$连续的这一段上恒为零。

$V$跳跃的地方，$\psi$和$\psi'$[都连续](lesson:physics.quantum-mechanics.bound-states#thm-matching)，走到那里仍都是 0，下一段又恒为零。一段段接下去，$\psi$处处是 0，这不是一个状态。所以${\psi'(x_0)\ne0}$，曲线从横轴的一侧穿到另一侧。
:::

读法：曲线不会碰一下横轴，又从原来那一侧退回去。所以数节点，就是数它变号几次。

节点也不会在区间里面挤成一堆。要是有一列节点趋于里面的某一点，那一点上$\psi$和$\psi'$就都是 0，和刚才一样矛盾。

### 第$n$个束缚态有${n-1}$个节点

:term[无限深方势阱]{id="physics.quantum-mechanics.infinite-square-well"}里，$\psi_n$是$\sin\frac{n\pi x}a$的倍数，[阱的内部有](lesson:physics.quantum-mechanics.infinite-well#thm-infinite-well)$n-1$个零点。[束缚态的一般性质](lesson:physics.quantum-mechanics.bound-states)例 1 里，弹跳的中子最低的状态不变号，第二个状态穿过横轴一次。这不是碰巧。

::anchor{id="thm-nodes"}
定理（节点定理，node theorem）：设粒子能到的地方是一整段区间，$V$在里面分段连续，两头各是无限高的墙或者无穷远。墙边的$V$有下界，或者离墙$s$处$|V|$不超过$\frac Cs$（$C$是常数），无穷远处的$V$趋于一个有限的数或$+\infty$。把无穷远处$V$的极限里较小的一个记作$V_\infty$，两头都是墙时取${V_\infty=+\infty}$。那么能量低于$V_\infty$的:term[束缚态]{id="physics.quantum-mechanics.bound-state"}，每个能量只有一个，可以从低到高排成第 1 个、第 2 个……，其中第$n$个恰有$n-1$个:term[节点]{id="physics.quantum-mechanics.node"}。

这是定理，这里不证。

读法：节点数加 1，就是它按能量排的名次。不必知道能量是多少，数一数曲线穿过横轴几次就行。

它为什么成立，可以分两半来看：

- 名次高的，节点也多。能量低的那个状态，节点把区间切成几段，能量高的在每一段里都至少有一个节点。所以每升高一级，节点至少多一个，第$n$个至少有$n-1$个。$V$在墙边有界时，这一半在第 5 题里证。
- 第$n$个的节点，也不会比$n-1$个更多。这一半只说个大概：取一个在左头收得住的解，慢慢加大$E$。曲线弯得越来越厉害，节点往左挪，新的节点从右头一个一个进来。右头恰好也收住的那一刻，下一个节点正要进来，还没有进来。

两头都是墙，$V$连同两头处处连续时，它就是[斯图姆-刘维尔理论](lesson:math.pde.sturm-liouville#thm-spectrum)（Sturm–Liouville theory）里的定理 1。

为什么要$V_\infty$：说「第$n$个」，得先排得出来。比$V_\infty$低的任何一个数以下，束缚态只有有限个，也可能一个没有。所以只要有，就有最低的一个，再往上可以一个一个地数。这也是定理的一部分。

能量不低于$V_\infty$时，要一种一种地看：

- 能量正好等于$V_\infty$的束缚态，前面要是只有有限个，就接着往下排。节点数照样对，这里不证。例如${\psi=\frac1{1+x^2}}$，它的能量是 0，[那里的$V$](lesson:physics.quantum-mechanics.bound-states#thm-bound-below-far)在两头也趋于 0。它没有节点，所以是第 1 个，能量低于 0 的束缚态一个也没有。
- 能量高于$V_\infty$的束缚态，排不进这个次序。在$V$趋于$V_\infty$的那一头，${E-V}$足够远处总大于某个正数。曲线一直弯向横轴，来回穿过无穷多次，节点有无穷多个。

条件不满足时，定理就不管了：

- $V$在远处一直起伏，没有极限，$V_\infty$就没有意义。[束缚态的一般性质](lesson:physics.quantum-mechanics.bound-states)第 8 题里的那个束缚态，每过两层就穿过横轴一次，节点有无穷多个。它不能照名次来数。
- $V$在远处趋于$-\infty$。例如匀强电场里，一个束缚态也没有。又如两头的$V$都像$-x^4$那样，没有能量最低的束缚态，也就没有第 1 个（这里不证）。
- 中间有无限高的墙，或者直线首尾相接成了圈。这两种情形里，同一个能量可以有两个束缚态。

现在可以补上束缚态那一节欠的两句话。中子的一头是墙，另一头${V\to+\infty}$，所以第$n$个状态穿过横轴$n-1$次。

那一节的例 2 说:term[基态]{id="physics.quantum-mechanics.ground-state"}（ground state）是「一个拱」。基态没有节点，处处同号，可以取成处处为正。那根细线里，$\psi$在左半段弯向横轴，在右半段弯离横轴，所以只有一个峰。

别的势能，只要节点定理管得到，基态就不变号，可是不保证只有一个峰。氨分子的基态在两个谷里各有一个峰，见几何图像。

### 偶、奇、偶、奇

::anchor{id="thm-parity-alternation"}
推论：设$V$同时满足[宇称的定理](lesson:physics.quantum-mechanics.parity-and-nodes#thm-parity)和[节点定理](lesson:physics.quantum-mechanics.parity-and-nodes#thm-nodes)的条件。把能量低于$V_\infty$的:term[束缚态]{id="physics.quantum-mechanics.bound-state"}从低到高排，第$n$个的:term[宇称]{id="physics.quantum-mechanics.parity"}在$n$是奇数时是偶的，在$n$是偶数时是奇的。

:::proof
**证明**：第$n$个束缚态有$n-1$个:term[节点]{id="physics.quantum-mechanics.node"}。它或者偶或者奇，所以$x_0$是节点时，$-x_0$也是。除了${x=0}$，节点都两两成对。节点的总数是奇是偶，只看${x=0}$是不是节点。

宇称是奇的，${\psi(0)=-\psi(0)}$，所以${\psi(0)=0}$。${x=0}$在区间内部，它是一个节点，节点的总数是奇数。

宇称是偶的，把${\psi(-x)=\psi(x)}$两边求导，得${-\psi'(-x)=\psi'(x)}$，所以${\psi'(0)=0}$。节点处的斜率不是 0，所以${x=0}$不是节点，节点的总数是偶数。

于是$n-1$是偶数时宇称是偶的，$n-1$是奇数时宇称是奇的。
:::

读法：从低到高，宇称依次是偶、奇、偶、奇。最低的一个是偶的，没有节点。

它不是又一条独立的定理。节点数由名次定，宇称又由节点数的奇偶定，两步就到了。

边界情况：要在同一个势能里排，而且一个也不能漏。中间漏掉一个，看上去就会有两个偶的或两个奇的挨着。

开头的问题答完了。左右对称的那个没有节点，能量低。左右反对称的那个在正中间有一个节点，能量高。

### 两个谷，能级成对

次序有了，还差一件事：氨分子最低的两个:term[能级]{id="physics.quantum-mechanics.energy-level"}为什么挨得这么近？

最低的两个状态，$\psi_1$是偶的，$\psi_2$是奇的，只在正中间有一个:term[节点]{id="physics.quantum-mechanics.node"}。单看右边一个谷，两条曲线都是一个峰，几乎一样。左边也几乎一样，只差一个负号。

两者真正的不同，在正中间的:term[垒]{id="physics.quantum-mechanics.potential-barrier"}里，那里$\psi$很小。下面把这句话写成一个等式。

::anchor{id="thm-doublet"}
定理：设$V$同时满足[宇称的定理](lesson:physics.quantum-mechanics.parity-and-nodes#thm-parity)和[节点定理](lesson:physics.quantum-mechanics.parity-and-nodes#thm-nodes)的条件，最低的两个能级${E_1<E_2}$都低于$V_\infty$。$\psi_1$、$\psi_2$取成实函数，在${x>0}$处都取正值。那么${E_2-E_1=\frac{\hbar^2}{2m}\cdot\frac{\psi_1(0)\,\psi_2'(0)}I}$，这里$I$是$\psi_1\psi_2$从正中间到右头的积分。

:::proof
**证明**：$\psi_1$没有节点。$\psi_2$只有一个，就在${x=0}$。所以两者都可以在${x>0}$处取正值。照证[正交](lesson:physics.quantum-mechanics.stationary-states#thm-stationary-orthogonal)（orthogonal）时的办法，由两个方程消去$V$：

$$
\bigl(\psi_1\psi_2'-\psi_1'\psi_2\bigr)'=\psi_1\psi_2''-\psi_1''\psi_2=-\frac{2m}{\hbar^2}(E_2-E_1)\,\psi_1\psi_2 .
$$

从 0 积分到右头。右头是墙时，两个$\psi$在墙上都是 0，$V$在墙边有界，两个$\psi'$也就有界，括号里趋于 0。右头伸到无穷远时，$V$在远处比两个能量都高出一截。两个:term[波函数]{id="physics.quantum-mechanics.wave-function"}和它们的导数[都按指数变小](lesson:physics.quantum-mechanics.bound-states#thm-far-decay)，括号里也趋于 0。

再看${x=0}$处。$\psi_1$是偶的，${\psi_1'(0)=0}$。$\psi_2$是奇的，${\psi_2(0)=0}$。括号里只剩$\psi_1(0)\psi_2'(0)$，所以

$$
0-\psi_1(0)\,\psi_2'(0)=-\frac{2m}{\hbar^2}(E_2-E_1)\,I ,
$$

移项就是要证的。
:::

读法：能级差多大，由正中间的$\psi_1$有多高、$\psi_2$有多陡来定。

两个$\psi$都:term[归一化]{id="physics.quantum-mechanics.normalization"}时，每个在右半边的平方积分是$\frac12$。它们在谷里几乎一样，所以$I$几乎就是$\frac12$，不会很小。差很小，是因为分式上面的$\psi_1(0)\,\psi_2'(0)$很小。

在垒里${E<V}$，曲线弯离横轴，从谷边到正中间越来越靠近 0。垒越高，粒子越重，$\psi''$和$\psi$之比就越大，曲线贴近横轴越快。垒越厚，这样弯的一段就越长。三样都使剩到正中间的更少。

垒一点点加厚，剩到正中间的$\psi$大致按指数变小，见[势垒与隧穿](lesson:physics.quantum-mechanics.tunneling)。

边界情况：把垒换成一堵无限高的墙，墙上${\psi_1(0)=0}$，差就变成 0。两个能级合成一个，有两个状态。不:term[简并]{id="physics.quantum-mechanics.degeneracy"}的定理恰好在这时候失效，前后对得上。只要墙不是无限高，差就不是 0，只是可以小得惊人，见第 7、8 题。

## 几何图像

![左右两栏，横轴都是氮离氢原子平面的位置 x，单位纳米，正中间有一条竖的细线。左栏是势能曲线 V：两边很陡，在约 ±0.04 处各有一个谷，正中间是一道垒。三处水平虚线从下到上标着 E₁、E₂，E₃，E₄。最下面一条是 E₁ 和 E₂ 叠在一起，离谷底约是垒高的四分之一，E₃、E₄ 在垒高的四分之三附近，隔开一点。右栏从下到上排着四条曲线，各以自己的虚线为 0。ψ₁ 标着偶，两个谷里各有一个向上的峰，正中间几乎贴着虚线，没有圆点。ψ₂ 标着奇，左边一个峰向下，右边一个峰向上，正中间有一个圆点。ψ₃ 标着偶，从左到右先向下，再向上，中间稍低，再向上，再向下，两个谷里各有一个圆点。ψ₄ 标着奇，两个谷里各有一个圆点，正中间还有一个](ammonia.svg)

左边是氨分子的模型。势能的高低、宽窄调过，使:term[能级]{id="physics.quantum-mechanics.energy-level"}差和实测的相符，谷的位置约差半成。能级和四条曲线是由方程数值解出来的，能量按比例画。$E_1$和$E_2$只差约$0.1\,\mathrm{meV}$，在图上分不开。

右边是最低的四个:term[束缚态]{id="physics.quantum-mechanics.bound-state"}，圆点是:term[节点]{id="physics.quantum-mechanics.node"}。从下往上数，节点是 0、1、2、3 个，:term[宇称]{id="physics.quantum-mechanics.parity"}是偶、奇、偶、奇。

再两条两条地看。$\psi_1$和$\psi_2$的右半边几乎重合，左半边正好相反。$\psi_3$和$\psi_4$也是一对，在每个谷里各变号一次。它们离垒顶近，$\psi$在:term[垒]{id="physics.quantum-mechanics.potential-barrier"}里没有变得那么小，所以$E_3$、$E_4$分得开一些。

## 例题

### 例 1　氨分子的微波

1934 年，美国密歇根大学的两个人让波长一厘米多的无线电波穿过氨气，发现它在某个波长附近被强烈吸收。后来量得很准，最强的一条在$23.87\,\mathrm{GHz}$。把氢换成两倍重的氘（deuterium），得到重氨，最强的一条移到约$1.59\,\mathrm{GHz}$。

1954 年，汤斯（Charles Townes）、戈登（James Gordon）和蔡格（Herbert Zeiger）用氨分子做成第一台微波激射器（maser）。它放出的就是这个频率的微波。

真实的分子还在转。转法不同，频率也有些不同，所以吸收不止一条。在每一条里，转法都不变，变的是氮来回运动的状态。

下面不计转动，拿最强的一条当作最低两个:term[能级]{id="physics.quantum-mechanics.energy-level"}之间的:term[跃迁]{id="physics.quantum-mechanics.transition"}（transition）。

（1）两种分子的$E_2-E_1$各是多少？（2）要放出微波，分子得先处在哪个状态？它的:term[波函数]{id="physics.quantum-mechanics.wave-function"}是什么样子？（3）两种分子的$V(x)$几乎一样，为什么重氨的频率只有十五分之一？

**为什么想到这么做**：频率给出能级差。哪个高、什么样子，由:term[宇称]{id="physics.quantum-mechanics.parity"}和:term[节点]{id="physics.quantum-mechanics.node"}定。换了氘，只有质量变，正好看能级差的式子里质量在哪里起作用。

**推导**：（1）由:term[频率条件]{id="physics.quantum-mechanics.frequency-condition"}（frequency condition），${E_2-E_1=h\nu}$。取${h=4.136\times10^{-15}\,\mathrm{eV\cdot s}}$，氨是

$$
4.136\times10^{-15}\times23.87\times10^9\,\mathrm{eV}\approx9.87\times10^{-5}\,\mathrm{eV} .
$$

把频率换成$1.59\,\mathrm{GHz}$，重氨约是$6.6\times10^{-6}\,\mathrm{eV}$。

（2）要先处在能量高的那一个，也就是$\psi_2$。它的宇称是奇的，在正中间有一个节点，两个谷里各有一个峰，一正一负。

室温下热运动的能量约$0.025\,\mathrm{eV}$，是这个差的二百多倍。所以平常的氨气里，两个状态的分子几乎一样多。汤斯他们让氨分子排成一束，穿过不均匀的电场。这两种状态的分子在电场里往相反的方向偏，这样就把处在$\psi_2$的挑了出来。

（3）能级差大约正比于$\frac1m\psi_1(0)\psi_2'(0)$。氨的$m$约是$2.5\,\mathrm u$，重氨约是$4.2\,\mathrm u$。单靠前面的$\frac1m$，只会小到约六成。

其余的来自$\psi$。在:term[垒]{id="physics.quantum-mechanics.potential-barrier"}里${\psi''=\frac{2m}{\hbar^2}(V-E)\psi}$，$m$大了，曲线弯离横轴更厉害，剩到正中间的更少。

拿几何图像里那个模型去算，只改质量，别的都不动。正中间的$\psi_1$和峰高之比，氨约是$\frac1{25}$，重氨约是$\frac1{100}$。频率由$23.6\,\mathrm{GHz}$降到$1.4\,\mathrm{GHz}$。

质量不到两倍，差却小到十五分之一。能级差对垒里剩下多少$\psi$非常灵敏，拿它就能反过来量垒的高低。这里的模型只有一维，转动和别的振动没有算，重氨的频率和实测差了一成多。

### 例 2　把冰压紧，两个谷并成一个

冰里，每个氢原子核都夹在两个氧原子之间，靠近其中一个。换到靠近另一个的位置，也一样待得住，所以它的势能也有两个谷。把冰越压越紧，两个氧越来越近，中间的:term[垒]{id="physics.quantum-mechanics.potential-barrier"}越来越矮。

1996 年前后，有人用红外光照高压下的冰。从约$60\,\mathrm{GPa}$起，看到了氢停在正中间的迹象。那是大气压的六十万倍。

只看一个氢原子核，别的氢核的影响都不管，用一个简化的模型。它在相距$L$的两堵无限高的墙之间运动，正中间有一道垒，厚度比$L$小得多，两边${V=0}$。设${L=0.070\,\mathrm{nm}}$，一直不变。

垒从极高一直降到没有，最低的四个:term[能级]{id="physics.quantum-mechanics.energy-level"}各从哪里走到哪里，中途会不会交叉？$E_2-E_1$最后有多大？

**为什么想到这么做**：垒取中间的高度时，要解方程才知道能级在哪里。可是两头的情形都解过，都是:term[无限深方势阱]{id="physics.quantum-mechanics.infinite-square-well"}。只要认得出谁变成了谁。:term[节点]{id="physics.quantum-mechanics.node"}数和:term[宇称]{id="physics.quantum-mechanics.parity"}就是认的记号。

**推导**：记${\varepsilon=\frac{\pi^2\hbar^2}{2mL^2}}$。没有垒时是宽$L$的阱，最低的四个能级是$\varepsilon$的 1、4、9、16 倍。

垒极高时，左右各是一个宽约$\frac L2$的阱。宽度减半，能级变成 4 倍，是$\varepsilon$的 4 倍、16 倍。每一个左右都有，所以最低的四个是$\varepsilon$的 4、4、16、16 倍。

中途，垒的高度只要有限，$V$就左右对称，两头是墙，节点定理和宇称的定理都管得到。不论垒多高，第$n$个:term[束缚态]{id="physics.quantum-mechanics.bound-state"}都有$n-1$个节点，宇称按偶、奇、偶、奇排。每个能量又只有一个状态，所以四个能级始终分开，不会交叉。

第 2、第 4 个是奇的，正中间是节点。垒又很薄，它们在垒里几乎是 0，垒几乎碰不到它们。所以$E_2$、$E_4$几乎不动，一直约是$\varepsilon$的 4 倍和 16 倍。

动的是偶的那两个。$E_1$从$4\varepsilon$降到$\varepsilon$。$E_3$从$16\varepsilon$降到$9\varepsilon$。

![横向从左到右，正中间的垒从极高变到没有，左端写着两个谷，右端写着并成一个谷。纵向是能量。四条线从下到上是 E₁ 到 E₄。左端 E₁ 和 E₂ 在同一高度，E₃ 和 E₄ 在更高的同一高度。往右去，E₂、E₄ 是两条水平的虚线，标着奇，各有 1 个和 3 个节点。E₁、E₃ 是两条往下降的实线，标着偶，没有节点和有 2 个节点。四条线除了左端，哪里也不相交](barrier-levels.svg)

图上能量按比例画，垒的厚度当成 0，中间一段由方程解出。虚线是奇的，实线是偶的。

质子的${\frac{\hbar^2}{2m}\approx2.075\times10^{-5}\,\mathrm{eV\cdot nm^2}}$，所以

$$
\varepsilon=2.075\times10^{-5}\times\frac{\pi^2}{0.070^2}\,\mathrm{eV}\approx0.0418\,\mathrm{eV},\qquad
E_2-E_1\to3\varepsilon\approx0.125\,\mathrm{eV} .
$$

第 1、第 2 个状态从头到尾没有换过。两个谷时，它们是挨得极近的一对。并成一个谷以后，它们就是普通的:term[基态]{id="physics.quantum-mechanics.ground-state"}和第一:term[激发态]{id="physics.quantum-mechanics.excited-state"}（excited state），隔开了一大截。

真实的冰里，两个氧越靠越近，$L$也在变，谷底也不是平的，别的氢核也有影响。所以$0.125\,\mathrm{eV}$只能当作大小的估计。不交叉、谁变成谁，靠的只是左右对称和节点数，不靠这些细节。

## 常见误区

- 「势能左右对称，粒子的状态也就左右对称。」:term[宇称]{id="physics.quantum-mechanics.parity"}的定理说的是:term[束缚态]{id="physics.quantum-mechanics.bound-state"}，结论是偶或者奇。奇的那些，左右对称的是$|\psi|^2$，不是$\psi$。几个束缚态:term[叠加]{id="physics.quantum-mechanics.superposition"}起来，连$|\psi|^2$也可以偏在一边。
- 「:term[节点]{id="physics.quantum-mechanics.node"}多的状态，能量一定高。」在同一个势能里，中间又没有无限高的墙时，能量低于$V_\infty$的束缚态可以这样比。换一个势能就不行。同一种粒子，宽$3a$的:term[无限深方势阱]{id="physics.quantum-mechanics.infinite-square-well"}里有一个节点的状态，能量是宽$a$的阱里没有节点的状态的$\frac49$。
