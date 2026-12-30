---
id: physics.quantum-mechanics.entanglement
title: |
  纠缠与贝尔不等式
goal: |
  会求单态里两边读数的关联，并说明贝尔不等式为什么能区分量子力学和局域隐变量理论。
prerequisites: [physics.quantum-mechanics.adding-angular-momenta]
minutes: 120
summary: |
  单态的关联是$-\cos\theta$，$|\mathcal S|$可到$2\sqrt2$，局域隐变量至多到 2。
status: reviewed
---

## 这一节要回答的问题

物理学家贝特曼（Reinhold Bertlmann）两只脚的袜子，颜色总不一样。看见一只是粉红的，立刻知道另一只不是。没有人觉得神秘。

两个电子的:term[自旋]{id="physics.quantum-mechanics.spin"}（spin）处在:term[单态]{id="physics.quantum-mechanics.singlet-state"}（singlet state），隔得很远。两边沿同一个方向测，看见一边朝上，立刻知道另一边朝下。这和袜子是一回事吗？

## 讲解

### 只沿一个方向测，和袜子分不开

拿袜子打比方的是贝尔（John Bell），那是 1981 年的一篇文章。先看看这个比方对了多少。

两个分得清的:term[自旋]{id="physics.quantum-mechanics.spin"}$\frac12$，1 在这边，2 在那边，处在[单态](lesson:physics.quantum-mechanics.adding-angular-momenta#def-singlet-triplet)：

$$
\ket{0,0}=\tfrac1{\sqrt2}\bigl(\ket{\uparrow\downarrow}-\ket{\downarrow\uparrow}\bigr) .
$$

先写的是 1。用[直积态的判据](lesson:physics.quantum-mechanics.composite-systems#thm-product-criterion)去查，两个乘积是 0 和$-\frac12$，不相等。所以两个自旋:term[纠缠]{id="physics.quantum-mechanics.entanglement"}（entanglement）着，[单独哪一个](lesson:physics.quantum-mechanics.composite-systems#thm-no-own-ket)都写不出自己的:term[右矢]{id="physics.quantum-mechanics.ket"}（ket）。

两边都沿$z$轴测。[只测其中一个的定理](lesson:physics.quantum-mechanics.composite-systems#thm-partial-measurement)用得上，它的条件这里都满足。状态已经:term[归一化]{id="physics.quantum-mechanics.normalization"}（normalization），$\hat S_z$的两个:term[本征态]{id="physics.quantum-mechanics.eigenstate"}（eigenstate）组成 1 的正交规范基。测量当作理想的，粒子没有被吸收。

1 读到朝上、朝下的概率各是$\frac12$。读到朝上，2 就处在$\ket\downarrow$里。读到朝下，2 就处在$\ket\uparrow$里。1 测完被收走了也不要紧，2 的条件概率（conditional probability）照旧这样算。

「2 的状态变了」，说的是知道 1 的读数以后，2 的概率要换一套来算。2 那边的人不知道读数，也就没有挑选。这时用[不能传信息的定理](lesson:physics.quantum-mechanics.composite-systems#thm-no-signalling)。只要仪器只碰 1，那边测不测、测什么，都不改变 2 各种读数的概率。

袜子也正是这样。没看以前，左脚是不是粉红的，说不准。看见右脚是粉红的，左脚的条件概率就换了。没看见的人，什么也觉察不到。

所以单凭这些，还说不出两者有什么分别。分别在于能问的问题有多少。袜子只问一件事，是什么颜色。自旋可以沿任何方向去测，两边的方向还可以选得不一样。

### 单态对哪个方向都一个样

:term[单态]{id="physics.quantum-mechanics.singlet-state"}是用沿$z$轴的上下写出来的。换一根轴，它是什么样子？

[角动量的耦合](lesson:physics.quantum-mechanics.adding-angular-momenta#def-singlet-triplet)那一节说过，单态的:term[总自旋]{id="physics.quantum-mechanics.total-spin"}（total spin）沿哪个方向都是 0，三个分量的读数都确定。所以两边沿同一个方向测，读数之和总是 0，一定相反。下面把整个状态也用这个方向写出来。

取单位矢量$\uv n$。一个:term[自旋]{id="physics.quantum-mechanics.spin"}朝$\uv n$的状态，照[那条定理](lesson:physics.quantum-mechanics.spin#thm-spin-direction)写作$\ket{\uv n+}$。沿$\uv n$测必定朝下的状态，这里记作$\ket{\uv n-}$，就是那里的$\ket{-\uv n+}$。两者各自都可以多乘一个常数相位。

::anchor{id="thm-singlet-rotation"}
**定理（单态不挑方向）**　设两个自旋$\frac12$分得清，处在单态$\ket{0,0}$里，$\uv n$是任意一个单位矢量，$\ket{\uv n+}$、$\ket{\uv n-}$是一个自旋沿$\uv n$测必定朝上、必定朝下的状态，都已经:term[归一化]{id="physics.quantum-mechanics.normalization"}。那么${\frac1{\sqrt2}\bigl(\ket{\uv n+}\ket{\uv n-}-\ket{\uv n-}\ket{\uv n+}\bigr)}$和$\ket{0,0}$是同一个状态，至多差一个常数相位。

:::proof
**证明**：方向仍用$\theta$、$\varphi$两个角来说，意思和自旋那一节一样。先照那里的写法取

$$
\begin{aligned}
\ket{\uv n+}&=\cos\tfrac\theta2\ket\uparrow+e^{i\varphi}\sin\tfrac\theta2\ket\downarrow,\\
\ket{\uv n-}&=\sin\tfrac\theta2\ket\uparrow-e^{i\varphi}\cos\tfrac\theta2\ket\downarrow .
\end{aligned}
$$

代进${\ket{\uv n+}\ket{\uv n-}-\ket{\uv n-}\ket{\uv n+}}$，像括号相乘那样展开。$\ket{\uparrow\uparrow}$的系数，前后两项一样，相减得 0。$\ket{\downarrow\downarrow}$也一样。

$\ket{\uparrow\downarrow}$的系数是

$$
-e^{i\varphi}\cos^2\tfrac\theta2-e^{i\varphi}\sin^2\tfrac\theta2=-e^{i\varphi} .
$$

$\ket{\downarrow\uparrow}$的正好反号，是$e^{i\varphi}$。所以整个式子是${-e^{i\varphi}\bigl(\ket{\uparrow\downarrow}-\ket{\downarrow\uparrow}\bigr)}$。除以$\sqrt2$，就是单态乘上一个常数相位。

$\ket{\uv n+}$、$\ket{\uv n-}$各自换一个常数相位，整个式子只多乘这两个相位，结论不变。
:::

读法：单态没有哪个方向是特别的。沿哪根轴去看，都是「一个朝上、一个朝下，两项相减」。

为什么要这一条：1 沿哪个方向测，就把单态按那个方向写出来。读到朝上，2 就处在朝下的状态里，一眼可见。

边界情况：中间的减号换成加号，就没有这个性质。$\ket{1,0}$沿$z$轴看也是一上一下。换成$x$轴，它就不是了，见[那一节的误区](lesson:physics.quantum-mechanics.adding-angular-momenta)。

### 两边的方向不同时

读数记成$\pm1$省事。沿$\uv a$朝上记 1，朝下记$-1$，测的就是$\uv a\cdot\hat{\boldsymbol\sigma}$。

::anchor{id="def-spin-correlation"}
两个分得清的:term[自旋]{id="physics.quantum-mechanics.spin"}$\frac12$成对地送来，每一对都同样准备。1 沿$\uv a$测，2 沿$\uv b$测，读数朝上记 1、朝下记$-1$。两个读数乘积的平均，叫作两边读数的关联（correlation），记作$E(\uv a,\uv b)$。

读法：两边读数相同，乘积是 1。读数相反，乘积是$-1$。所以

$$
E=P(\text{相同})-P(\text{相反}) .
$$

为什么取乘积的平均：两边隔得很远，各自只看得到一串杂乱的$\pm1$。有没有联系，要一对一对地比，看相同的多还是相反的多。$E$就是这个比较的结果，从记录里直接数得出来。

边界情况：${E=1}$是次次相同，${E=-1}$是次次相反。${E=0}$只是说相同的和相反的一样多。

先看最没有联系的情形，也就是:term[直积态]{id="physics.quantum-mechanics.product-state"}（product state）。两个因子都取:term[归一化]{id="physics.quantum-mechanics.normalization"}的，乘积的平均就等于两边平均的乘积。这一句写在[两边一起测的定理](lesson:physics.quantum-mechanics.composite-systems#thm-joint-probability)后面的正文里。:term[单态]{id="physics.quantum-mechanics.singlet-state"}不是这样。

::anchor{id="thm-singlet-correlation"}
**定理（单态的关联）**　设两个自旋$\frac12$分得清，处在单态里，1 沿$\uv a$测，2 沿$\uv b$测，仪器各管各的，$\uv a$和$\uv b$的夹角是$\theta$。那么：（1）单看哪一边，读到 1 和$-1$的概率都是$\frac12$。（2）两个读数相同的概率是$\sin^2\frac\theta2$，相反的是$\cos^2\frac\theta2$。（3）${E(\uv a,\uv b)=-\cos\theta}$。

:::proof
**证明**：把单态按$\uv a$写成${\frac1{\sqrt2}\bigl(\ket{\uv a+}\ket{\uv a-}-\ket{\uv a-}\ket{\uv a+}\bigr)}$。只测 1，两种读数的概率各是$\frac12$。按$\uv b$写，2 的也是各$\frac12$。这就是（1）。

再用两边一起测的定理。状态归一化，两边的:term[算符]{id="physics.quantum-mechanics.operator"}（operator）又各有两个:term[本征态]{id="physics.quantum-mechanics.eigenstate"}组成基，条件满足。两边都读到 1 的概率是

$$
\bigl|(\bra{\uv a+}\bra{\uv b+})\ket{0,0}\bigr|^2=\tfrac12\bigl|\braket{\uv b+}{\uv a-}\bigr|^2 .
$$

$\ket{\uv a-}$朝着$\uv a$的反方向。这个方向和$\uv b$夹${180^\circ-\theta}$。照[偏开一个角去测](lesson:physics.quantum-mechanics.spin#thm-spin-direction)的式子，

$$
\bigl|\braket{\uv b+}{\uv a-}\bigr|^2=\cos^2\Bigl(90^\circ-\frac\theta2\Bigr)=\sin^2\frac\theta2 .
$$

两边都读到$-1$，只是把$\uv a$、$\uv b$都反过来，夹角不变，概率也一样。两种加起来，相同的概率是$\sin^2\frac\theta2$，相反的就是$\cos^2\frac\theta2$。

相减，${E=\sin^2\frac\theta2-\cos^2\frac\theta2=-\cos\theta}$。
:::

读法：单看一边，像抛硬币。两边一对，规律就出来了，而且只看两个方向夹多大的角。

拿两头核对一下。${\theta=0}$，读数总相反，就是袜子。${\theta=180^\circ}$，两边朝正好相反的方向量，读数总相同。中间连续地过渡。

（1）和[角动量的耦合](lesson:physics.quantum-mechanics.adding-angular-momenta#def-singlet-triplet)那一节对得上。那里算过，单态里单个自旋的三个分量，平均都是 0。读数只有$\pm1$，平均是 0，就是各一半。

两边一起测的定理，开头有一个认定：两个读数一起记下来，算一次测量。$-\cos\theta$也靠它。所以下面的实验，同时也在检验它。

### 出发时就约好

最自然的解释是：两个粒子出发时，已经带好了答案。

1935 年，爱因斯坦、波多尔斯基（Boris Podolsky）和罗森（Nathan Rosen）写过一篇文章。大意是：不去碰一个粒子，就能准确预言它的读数，这个读数总该早就在那里了。他们用的是位置和动量，1951 年玻姆（David Bohm）换成了两个:term[自旋]{id="physics.quantum-mechanics.spin"}。

照这个想法，1 那边一测，就能断定 2 沿同一方向的读数。而 1 那边离得很远，碰不到 2。所以 2 沿这个方向的读数，本来就有。1 那边可以选任何方向，所以 2 沿每个方向的读数，本来就都有。

量子力学的状态里没有写着这些读数。那就是它写漏了，该另有一份资料。这个想法能不能检验，得先把它说清楚。

::anchor{id="def-local-hidden-variables"}
设成对的粒子分送两边，1 那边选一个方向$\uv a$去测，2 那边选$\uv b$，读数都记作$\pm1$，一种理论同时满足下面三条，就叫作:term[局域隐变量]{id="physics.quantum-mechanics.local-hidden-variables"}理论（local hidden-variable theory）。（甲）每一对粒子出发时带着一份资料$\lambda$，它和两边选的方向一起，把两个读数都定死。（乙）1 的读数只看$\uv a$和$\lambda$，写成$A(\uv a,\lambda)$，和$\uv b$无关，2 的读数只看$\uv b$和$\lambda$，写成$B(\uv b,\lambda)$，和$\uv a$无关。（丙）许多对粒子里，各种$\lambda$占的比例，和两边选了哪个方向无关。

读法：$\lambda$好比一对指令卡，上面印好了该报哪个数。（甲）说有卡，而且印的是准话。单有这一条，卡上还可以连着对面的选法一起写。

（乙）说各看各的卡，卡上只管本边的方向。（丙）说印卡的不知道、也不左右两边会怎样选。

为什么要分成三条：平常说「早就约好了」，三条是混在一起的。实验要是和它不合，得知道动的是哪一条。

（乙）里的「局域」（local），意思是一边怎样选，影响不到远处的另一边。「隐变量」（hidden variable）就是$\lambda$，因为量子力学的状态里没有它。它不必真的看不见。

边界情况有三个：

- 袜子三条都满足。$\lambda$就是「今天哪只脚穿粉红的」。
- $\lambda$是什么，没有限制。它可以是一个数、一根箭头、一整本册子。[两个系统合起来](lesson:physics.quantum-mechanics.composite-systems)开头排除的，只是「每个粒子各带一个:term[右矢]{id="physics.quantum-mechanics.ket"}」这一种资料。
- 资料也可以只定概率，不把读数定死。那样是不是就宽松一些，见第 6 题。

### 四个方向，一个不等式

1964 年，贝尔发现这三条合起来，对关联有一条限制，不必知道$\lambda$是什么。下面讲的是 1969 年的一种写法。作者是克劳泽（John Clauser）、霍恩（Michael Horne）、希莫尼（Abner Shimony）和霍尔特（Richard Holt）。取四个姓的首字母，叫作 CHSH。

1 那边准备两个方向$\uv a$、$\uv a'$。2 那边准备$\uv b$、$\uv b'$。每来一对粒子，两边各挑一个去测。

这样有四种配法，各有一个关联。把它们拼起来，最后一项减：

$$
\mathcal S=E(\uv a,\uv b)+E(\uv a,\uv b')+E(\uv a',\uv b)-E(\uv a',\uv b') .
$$

::anchor{id="thm-chsh"}
**定理（CHSH 不等式）**　在满足（甲）（乙）（丙）三条的:term[局域隐变量]{id="physics.quantum-mechanics.local-hidden-variables"}理论里，不论$\uv a$、$\uv a'$、$\uv b$、$\uv b'$取哪四个方向，不论$\lambda$是什么、各占多少，都有${|\mathcal S|\le2}$，其中${\mathcal S=E(\uv a,\uv b)+E(\uv a,\uv b')+E(\uv a',\uv b)-E(\uv a',\uv b')}$，$E$是两边$\pm1$的读数乘积的平均。

:::proof
**证明**：先看一对粒子，$\lambda$取定。由（甲），四种配法下的读数都已经定死，哪怕这一对只会用一种配法。由（乙），1 沿$\uv a$的读数，不管对面选$\uv b$还是$\uv b'$，都是同一个数。另外三个方向也一样。

所以四个方向只要四个数，就写全了，各是 1 或$-1$。1 的简写成$A$、$A'$。2 的简写成$B$、$B'$。考虑

$$
Q=AB+AB'+A'B-A'B'=A(B+B')+A'(B-B') .
$$

$B$和$B'$不是相同，就是相反。相同时，后一个括号是 0，前一个是$\pm2$。相反时正好对调。所以${Q=2}$或者${Q=-2}$。

再看许多对。四个$\pm1$的数，一共 16 种填法。不管$\lambda$是什么，每一对粒子总归落在其中一类。各类占的比例记作${p_1,\dots,p_{16}}$，加起来是 1。

$E(\uv a,\uv b)$是乘积$AB$按这些比例求的平均。另外三个关联，依次是$AB'$、$A'B$、$A'B'$的平均。真的去测时，四种配法用的是四批不同的粒子。由（丙），比例和选的方向无关，所以四批用的是同一组$p_k$。

[和的平均等于平均的和](lesson:math.probability.expectation#thm-expectation-rules)，于是

$$
\mathcal S=\sum_{k=1}^{16}p_kQ_k .
$$

每个$Q_k$都在$-2$和 2 之间，平均也就在$-2$和 2 之间。
:::

读法：四种配法各要一种关联，前三种要相同、最后一种要相反，或者整个反过来。一对早就定好的读数，最多讨好其中三种。

为什么有一项要减：四项都加，每张卡都印 1，和就是 4，等于什么也没有限制。减去一项，四个要求就互相顶撞。减哪一项都行，只是换个名字。

::anchor{id="def-bell-inequality"}
由局域隐变量的三条推出来、对量得到的关联或概率所作的限制，总称为:term[贝尔不等式]{id="physics.quantum-mechanics.bell-inequality"}（Bell inequality）。上面的${|\mathcal S|\le2}$就是其中的一个。

读法：它说的是「早就约好、互不通气」最多能做到什么地步。推导里没有用到量子力学。

为什么不用贝尔 1964 年原来的那一个：它要求两边沿同一方向测，读数次次相反。真的仪器总有误差，这一条查不实。这里的推导没有要求它。

边界情况：2 是够得到的。所有的卡都印 1，就有${\mathcal S=1+1+1-1=2}$。所以这个数不能再改小。

### 单态越过了 2

照量子力学，$\mathcal S$是多少？让四个方向在同一个平面里，两边的交错着排，依次转过${45^\circ}$。次序见后面的图。

::anchor{id="thm-singlet-violates"}
**定理（:term[单态]{id="physics.quantum-mechanics.singlet-state"}违反 CHSH 不等式）**　设两个分得清的:term[自旋]{id="physics.quantum-mechanics.spin"}$\frac12$处在单态里，$\uv a'$、$\uv b$、$\uv a$、$\uv b'$在同一个平面里，照这个次序依次隔${45^\circ}$。那么量子力学给出${|\mathcal S|=2\sqrt2\approx2.83}$，大于 2。

:::proof
**证明**：$\mathcal S$里相加的三种配法，两个方向都是相邻的，夹${45^\circ}$。相减的那一种是$\uv a'$配$\uv b'$，隔了三步，夹${135^\circ}$。用${E=-\cos\theta}$，前三个都是$-\frac1{\sqrt2}$，最后一个是$+\frac1{\sqrt2}$。所以

$$
\mathcal S=-\frac1{\sqrt2}-\frac1{\sqrt2}-\frac1{\sqrt2}-\frac1{\sqrt2}=-2\sqrt2 .
$$
:::

读法：三种配法偏向相反，一种偏向相同，正是一对指令卡讨好不全的那四个要求。单态四个都照顾到了。每个关联的大小只有 0.71，都没有到 1，四个大小加起来就是$|\mathcal S|$，却超过了 2。

所以没有一种:term[局域隐变量]{id="physics.quantum-mechanics.local-hidden-variables"}理论，能对每一对方向都给出$-\cos\theta$。这个结论叫贝尔定理（Bell's theorem）。不是还没有人想到，是不会有。

换个状态、换四个方向，还能再大吗？在量子力学里，不论两边处在什么状态、测哪些读数是$\pm1$的量，$|\mathcal S|$都不超过$2\sqrt2$。这叫:term[齐列尔松界]{id="physics.quantum-information.tsirelson-bound"}（Tsirelson bound），是齐列尔松（Boris Tsirelson）1980 年证的，证明见[贝尔游戏：最多能赢几成](lesson:physics.quantum-information.chsh-game#thm-tsirelson-bound)。

边界情况：减号要减在夹${135^\circ}$的那一对上。还是这四个方向，要是改成减$E(\uv a,\uv b)$，别的三项都加，得到的就是 0。方向和减号，得一起配好。

### 真的去测

1972 年，弗里德曼（Stuart Freedman）和克劳泽在伯克利先做成。他们用的是钙原子接连放出的两个:term[光子]{id="physics.quantum-mechanics.photon"}（photon），读数是过不过得去:term[偏振片]{id="physics.optics.polarizer"}（polarizer）。结果违反了一种:term[贝尔不等式]{id="physics.quantum-mechanics.bell-inequality"}，和量子力学相符。

偏振的角转 1 度，抵得上:term[自旋]{id="physics.quantum-mechanics.spin"}的 2 度。所以用光子时，四个方向依次隔的是${22.5^\circ}$，不是${45^\circ}$。

1981 年到 1982 年，阿斯佩（Alain Aspect）等人在奥赛做得准得多。其中一次，光子已经在飞了，两边的方向还在换。1998 年，因斯布鲁克的一个组把两边拉开 400 米，每次用哪个方向，由随机数临时决定。

这些实验都还留着漏洞，主要有两种。一种是探测：光子只有一小部分被读出来，它们能不能代表全部，说不准。另一种是局域：选方向要是选得太早，消息就来得及传到对面。

两种漏洞分别堵上过，却没有在同一次实验里一起堵上。

2015 年，代尔夫特、维也纳、博尔德的实验组先后把两种一起堵上了。不等式照样被违反。例 2 看代尔夫特的那一次，第 8 题再说漏洞。

2022 年的诺贝尔物理学奖，给了阿斯佩、克劳泽和蔡林格（Anton Zeilinger）。蔡林格带头做了 1998 年因斯布鲁克和 2015 年维也纳的那两次。

### 排除了什么，没有排除什么

（甲）（乙）（丙）合起来，推出${|\mathcal S|\le2}$。实验里$|\mathcal S|$大于 2，所以三条不会同时成立。话只能说到这里。

被排除的，是一种更周到的「本来就有确定的值」。它说，测量以前，沿每个方向的读数都已经定好。各边只照自己的办，两边怎样选也和它无关。

[测量那一节](lesson:physics.quantum-mechanics.measurement)的误区、[角动量算符](lesson:physics.quantum-mechanics.angular-momentum)第 7 题，都说单凭那里还驳不倒它。[波函数那一节](lesson:physics.quantum-mechanics.wavefunction)第 8 题说，用两个粒子能排除更大的一类想法，说的也是这里。

没有被排除的有这些：

- 不要（乙）。1952 年玻姆的理论就是这样。每个粒子都有确定的位置，一边的仪器怎样摆，立刻影响到另一边的粒子怎样走。它给出的概率和量子力学一样，这个实验分不开两者。
- 不要（丙）。两边怎样选，和粒子带的资料，早就有牵连。
- 不要（甲）。通常的量子力学就是这样。它不说测量以前已经有了读数，也不说另有一份资料。

只把（甲）的「定死」换成「只定概率」，未必绕得开不等式。设资料定下以后，各边的概率只看本边的方向，两边又互不相干。再守着（丙），不等式就照旧成立，见第 6 题。

通常的量子力学连这样的资料也没有。:term[单态]{id="physics.quantum-mechanics.singlet-state"}已经是它给得出的全部，两边的读数一般仍有关联。

所以有两句常听到的话，说过了头。一句是「客观世界不存在」。实验说的是，不能给每个没有测的方向都配上一个读数，同时又守着（乙）和（丙）。它没有说仪器和读数不是真的。

另一句是「证明了有比光还快的影响」，见误区。实验和不能传信息的定理也没有冲突，两边各看各的，还是一串抛硬币似的$\pm1$。

### 记了路的电子

:term[纠缠]{id="physics.quantum-mechanics.entanglement"}还有一个后果，可以还一笔旧账。双缝旁边放一个记录器，记下电子走了哪条缝，条纹就没有了，哪怕没有人看。[波函数那一节](lesson:physics.quantum-mechanics.wavefunction)第 7 题把它当作规则，说要推出来，得把记录器和电子放进同一个状态。现在做得到了。

电子当作 1，记录器当作 2。电子走第一条缝时，:term[波函数]{id="physics.quantum-mechanics.wave-function"}（wave function）是$\psi_1$，记录器停在$\ket{R_1}$。走第二条时，是$\psi_2$和$\ket{R_2}$。两条都开着，就是两者的:term[叠加]{id="physics.quantum-mechanics.superposition"}（superposition）：

$$
\frac1{\sqrt2}\bigl(\ket{\psi_1}\ket{R_1}+\ket{\psi_2}\ket{R_2}\bigr) .
$$

四个:term[右矢]{id="physics.quantum-mechanics.ket"}各自都是:term[归一化]{id="physics.quantum-mechanics.normalization"}的。再设${\braket{\psi_1}{\psi_2}=0}$，整个状态也就是归一化的。$\ket{R_1}$和$\ket{R_2}$正交不正交，先不管。

只看电子落在哪里。位置没有:term[本征态]{id="physics.quantum-mechanics.eigenstate"}，两边一起测的定理不能直接用。照[位置那种连续的读数](lesson:physics.quantum-mechanics.measurement)的办法，改问「在不在这一小段里」，本征态就够用了。

记录器那边，取一组正交规范基$\ket{r_k}$。电子落在这一小段里、记录器又读到$\ket{r_k}$，概率是下面这个密度在小段上的积分：

$$
\tfrac12\bigl|\braket{r_k}{R_1}\psi_1(x)+\braket{r_k}{R_2}\psi_2(x)\bigr|^2 .
$$

记录器读到什么，不去管它，就对$k$求和。把平方展开，用:term[完备性关系]{id="physics.quantum-mechanics.completeness-relation"}（completeness relation）${\sum_k\braket{R_1}{r_k}\braket{r_k}{R_2}=\braket{R_1}{R_2}}$，得到电子落点的概率密度（probability density）：

$$
\tfrac12|\psi_1|^2+\tfrac12|\psi_2|^2+\Re\bigl(\braket{R_1}{R_2}\,\psi_1^*\psi_2\bigr) .
$$

读法：最后一项就是[干涉项](lesson:physics.quantum-mechanics.wavefunction#thm-interference-term)（interference term），现在多乘了一个内积。记录器停在哪里都一样时，内积是 1，条纹照旧，回到原来「波函数先相加」的规则。

两种记录正交，也就是看一次记录就保证分得清走的是哪条缝，内积是 0，条纹全没。

式子里没有用到谁去看了记录，也没有用到记录按哪组基去读。[测量那一节](lesson:physics.quantum-mechanics.measurement)第 8 题里撞上来的气体分子，也是这样的记录器。

两种记录只能分清一部分时怎样，许多个分子接连撞上来又怎样，见[密度矩阵与混合态](lesson:physics.quantum-mechanics.density-matrix)。为什么每次只有一个结果，这个式子没有回答，那里也会说到。

## 几何图像

![横轴是两个方向的夹角 θ，从 0 到 180 度，竖轴是关联 E，从负 1 到 1。一条蓝色的实线是负的余弦曲线，一条虚线是直线，两条线都从左下角的负 1 出发，在 90 度处穿过 0，到右上角的 1 结束。45 度处标着两个圆点，实线上的在负 0.71，虚线上的在负 0.50。135 度处也标着两个圆点，实线上的在 0.71，虚线上的在 0.50](correlation.svg)

实线是:term[单态]{id="physics.quantum-mechanics.singlet-state"}的$-\cos\theta$。虚线是一种守着三条的指令卡给出的，怎样印这种卡，见第 6 题。

只看两头和正中间，两条线分不开。在${45^\circ}$和${135^\circ}$，实线离 0 更远。前面选的四个方向，三种配法夹${45^\circ}$，一种夹${135^\circ}$，用的就是这两处。

![两栏图。左栏从一个中心画出四支一样长的箭头，都在上半圈，从右往左依次是 a 撇、b、a、b 撇，相邻两支隔 45 度。a 和 a 撇是蓝色实线，标着 1 那边，b 和 b 撇是虚线，标着 2 那边。右栏横轴是距离，两边隔 1.3 千米，竖轴是时间，从 0 到 5 微秒。左右两边各有一条竖直的粗线，从 0 画到 4 微秒，标着选方向、读完。从两边的起点各画一条细的斜线，伸向对面，在 4.3 微秒到达，标着光。两条粗线都在光到达以前结束](chsh.svg)

左栏是四个方向，都在一个平面里，图上省去了帽子。右栏是代尔夫特实验的示意，粗线画到$4\,\mu\mathrm s$，表示不到$4.3\,\mu\mathrm s$就读完了。那时，一边选了什么的消息，用光也还没有带到对面。

## 例题

### 例 1　三个方向的指令卡

1981 年，默明（David Mermin）想出一个办法，不用公式就能讲明白贝尔的发现。两边各有一个三挡的旋钮，三挡是同一个平面里的三个方向，互相隔${120^\circ}$。每来一对电子，两边各随手拨一挡，九种拨法机会均等。电子处在:term[单态]{id="physics.quantum-mechanics.singlet-state"}（singlet state）。

（1）想用「出发时带着指令卡」来解释读数，卡该怎样印？两边拨到不同的挡时，读数相反的至少占几成？

（2）照量子力学，占几成？

**为什么想到这么做**：同一挡时读数必定相反，这一条把两张卡绑得很死。剩下的卡没有几种，挨个数就行。

**推导**：（1）出发时不知道两边会拨哪一挡。要保证拨到同一挡必定相反，2 的卡就得和 1 的卡处处相反。所以只要说 1 的卡，它有三格，每格印 1 或$-1$，一共 8 种。

设 1 拨第$i$挡，2 拨第$j$挡。2 的第$j$格，总和 1 的第$j$格相反。所以两个读数相反，就是 1 的卡上这两格印得一样。

8 种卡分成两类：

- 三格全一样，有 2 种。随便拨到哪两个不同的挡，读数总相反。
- 两格一样，一格不同，有 6 种。拨到不同挡的拨法有 6 种，只有拨到一样的那两格时才相反，占 2 种，就是$\frac13$。

卡怎样混着发，都是这两类的平均。所以拨到不同的挡时，读数相反的至少占$\frac13$。

（2）两个方向夹${120^\circ}$，读数相反的概率是${\cos^260^\circ=\frac14}$。

三分之一以上，对四分之一。不是还没有找到好的卡，是 8 种卡没有一种够得到。要么卡和旋钮的拨法早有牵连，要么一边看得到另一边拨了什么，要么根本没有卡。

### 例 2　代尔夫特，2015 年

代尔夫特的实验组用了两小块金刚石，放在校园里相隔$1.3\,\mathrm{km}$的两间实验室。每块里有一个电子，它的:term[自旋]{id="physics.quantum-mechanics.spin"}可以控制，也几乎每次都读得出。两个电子要处在:term[单态]{id="physics.quantum-mechanics.singlet-state"}，却从头到尾没有碰过面。

每一轮，两边各用随机数选一个方向，再读数。一共记下 245 轮，算出${|\mathcal S|=2.42\pm0.20}$。

（1）没有碰过面的两个电子，怎样:term[纠缠]{id="physics.quantum-mechanics.entanglement"}（entanglement）起来？

（2）隔$1.3\,\mathrm{km}$，留给选方向和读数的时间有多长？

（3）前三种配法里，读数相反的叫合格。最后一种，读数相同的叫合格。合格的平均占几成？和:term[局域隐变量]{id="physics.quantum-mechanics.local-hidden-variables"}（local hidden variables）许可的比，多出多少？

**为什么想到这么做**：（1）[两个系统合起来](lesson:physics.quantum-mechanics.composite-systems)说过，纠缠可以借别的系统转手，两者自己不必碰面。（3）$\mathcal S$是四个平均拼成的，不好想象。换成「合格的占几成」，就看得出超过了多少。

**推导**：（1）让每个电子各自放出一个:term[光子]{id="physics.quantum-mechanics.photon"}（photon），和自己的光子纠缠着。简化一下，两对都写成${\frac1{\sqrt2}(\ket\uparrow\ket x+\ket\downarrow\ket y)}$，$\ket x$、$\ket y$是光子的两个正交的状态。

两个光子送到中间，放在一起测，分辨的状态里有${\frac1{\sqrt2}(\ket{xy}-\ket{yx})}$。把两对的状态相乘、展开，再拿它的:term[左矢]{id="physics.quantum-mechanics.bra"}（bra）去作内积。光子是$\ket{xy}$和$\ket{yx}$的两项留下，剩下两个电子的矢量是

$$
\tfrac12\cdot\tfrac1{\sqrt2}\bigl(\ket{\uparrow\downarrow}-\ket{\downarrow\uparrow}\bigr) .
$$

所以读到它的概率是$\frac14$，读到以后，两个电子就处在单态。光子测完就没有了，不妨碍。这个办法叫作纠缠交换（entanglement swapping）。两个电子没有见过面，见面的是两个光子。

真的做起来，光子绝大多数丢在路上，平均约一小时才成一次。可是中间报了成，才算有一轮。报成的时候，两边选了什么还传不到中间，它没法照着选法去挑。报成以后，每一轮都算数，一轮也不丢，所以没有探测的漏洞。

（2）光走过去要

$$
\frac{1.3\times10^3\,\mathrm m}{3.0\times10^8\,\mathrm{m/s}}\approx4.3\times10^{-6}\,\mathrm s .
$$

两边从选方向到读完，都赶在这$4.3\,\mu\mathrm s$以内。这样，一边选了什么，就算用光去报信，也来不及影响另一边的读数。（乙）在这里不只是说说，有光速替它把门。

（3）某种配法里，合格的占$w$。读数相反算合格时，${E=(1-w)-w=1-2w}$。相同算合格时，${E=2w-1}$。四种配法的合格率记作${w_1,\dots,w_4}$，代进$\mathcal S$，

$$
\mathcal S=(1-2w_1)+(1-2w_2)+(1-2w_3)-(2w_4-1)=4-8\bar w,
$$

$\bar w$是四个的平均。$\bar w$大于一半时，${|\mathcal S|=8\bar w-4}$，也就是${\bar w=\frac{|\mathcal S|+4}8}$。

${|\mathcal S|=2.42}$，合格的约占$0.80$。245 轮里，真的有 196 轮合格。不等式的 2 对应$0.75$，量子力学的$2.83$对应$0.854$。

早就约好的卡，四种要求最多讨好三种，所以合格的平均不过四分之三。实验多出五个百分点。没有够到$0.854$，是因为两个电子并不总是正好处在单态，读数也有少量读错。

$0.42$是误差$0.20$的两倍多一点，245 轮不算多。论文里算过，在四分之三的上限下，碰运气得到这样的结果，机会约 4%。同一年维也纳和博尔德的实验，次数多得多，碰巧的机会就小到不必计较了。

## 常见误区

- 「实验违反了不等式，就证明有超光速的影响。」

  违反说明三条里至少有一条不成立，没有说是（乙）。通常的量子力学不要的是（甲），连第 6 题那种资料也没有。不要（丙），不等式也推不出来。

  要是认定（甲）（丙）都对，那就得承认一边的选法影响了另一边的读数。就算这样，单看一边仍是各一半，也不能拿它来报信。
- 「任你选哪两个方向，我总编得出一套约定，和测到的一样。所以约定一说驳不倒。」

  前半句对。两边的方向取定以后，读数只有四种配对，照测到的比例把卡印好就行。只看一种配法，永远抓不住毛病。

  难的是一套卡应付四种配法。出发时不知道会测哪一种，同一张卡得四种都对付得过去。${|\mathcal S|\le2}$说的就是这件事办得到什么地步。
