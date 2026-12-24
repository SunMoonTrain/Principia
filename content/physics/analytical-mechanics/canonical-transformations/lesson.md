---
id: physics.analytical-mechanics.canonical-transformations
title: |
  正则变换与生成函数
goal: |
  会用生成函数构造正则变换，并验证一个变换是否正则。
prerequisites: [physics.analytical-mechanics.poisson-brackets, physics.analytical-mechanics.hamiltons-principle]
minutes: 42
summary: |
  正则变换保持正则方程的形式；用生成函数能一次造出它。
status: reviewed
---

## 这一节要回答的问题

机械手表里有一个小小的摆轮，连着一圈游丝，来回摆个不停。摆到头时它停一下，经过中间时最快。表针却要走得匀。

不用齿轮，只用算的，行不行？从摆轮此刻的角度和动量，算出一个匀速往前走的量来。

要是行，就等于把一对来回变的量，换成了一对好懂的新变量。这样的新变量，能随便挑吗？

## 讲解

### 正则变换

先看例子。谐振子（harmonic oscillator）取${m=1}$，:term[哈密顿量]{id="physics.analytical-mechanics.hamiltonian"}（Hamiltonian）是${H=\frac12(p^2+\omega^2q^2)}$。除了停在原点不动，它的状态都可以换成新变量$(Q,P)$，${P>0}$：

$$
q=\sqrt{\frac{2P}{\omega}}\sin Q,\qquad p=\sqrt{2\omega P}\cos Q .
$$

代进去，

$$
H=\omega P\cos^2Q+\omega P\sin^2Q=\omega P .
$$

假如新变量也满足:term[正则方程]{id="physics.analytical-mechanics.hamiltons-equations"}（Hamilton's canonical equations），只是哈密顿量换成${K=\omega P}$，就有

$$
\dot P=-\frac{\partial K}{\partial Q}=0,\qquad \dot Q=\frac{\partial K}{\partial P}=\omega .
$$

所以$P$是常数，${Q=\omega t+\beta}$匀速增加，${q=\sqrt{2P/\omega}\,\sin(\omega t+\beta)}$。直接求导可以验证，这确实是谐振子的运动：

$$
\dot q=\sqrt{2\omega P}\cos(\omega t+\beta)=p,\qquad \dot p=-\omega^2q .
$$

不是每种换法都行。取${Q=q}$、${P=2p}$。改写成新变量，$H$是$\frac12\bigl(\frac{P^2}{4}+\omega^2Q^2\bigr)$。可是

$$
\dot Q=\dot q=p=\frac{P}{2},\qquad \frac{\partial H}{\partial P}=\frac{P}{4} .
$$

拿它当新的哈密顿量，正则方程不成立。

两种换法，差别在:term[泊松括号]{id="physics.analytical-mechanics.poisson-bracket"}（Poisson bracket）上。后一种换法，${\pb{Q}{P}=\pb{q}{2p}=2}$。前一种换法，反解得到${P=\frac{p^2+\omega^2q^2}{2\omega}}$、${\tan Q=\frac{\omega q}{p}}$，算出来

$$
\pb{Q}{P}=\frac{\partial Q}{\partial q}\frac{\partial P}{\partial p}-\frac{\partial Q}{\partial p}\frac{\partial P}{\partial q}=\frac{\omega p}{p^2+\omega^2q^2}\cdot\frac{p}{\omega}+\frac{\omega q}{p^2+\omega^2q^2}\cdot\omega q=1 .
$$

::anchor{id="def-canonical-transformation"}
设$(q,p)\to(Q,P)$是不显含时间的可逆换元，来回都可导。如果新变量之间的泊松括号（按旧变量算）满足:term[基本泊松括号]{id="physics.analytical-mechanics.fundamental-poisson-brackets"}（fundamental Poisson brackets）的关系$\pb{Q_i}{Q_j}=0$、$\pb{P_i}{P_j}=0$、$\pb{Q_i}{P_j}=\delta_{ij}$，就叫作:term[正则变换]{id="physics.analytical-mechanics.canonical-transformation"}（canonical transformation）。

读法：换完以后，新变量两两配对的关系，和原来的坐标、动量一模一样。

::anchor{id="thm-canonical-invariance"}
定理：正则变换下，任何两个函数的泊松括号，用新变量算和用旧变量算都相同。所以新变量满足以$K(Q,P)=H\bigl(q(Q,P),p(Q,P)\bigr)$为哈密顿量的正则方程。

读法：括号不认变量。正则方程可以全用括号写出来，所以也不认变量。新的哈密顿量就是旧的，只是换了写法，值不变。

:::proof
**证明**：把$f$、$g$看成$(Q,P)$的函数。由链式法则（chain rule），

$$
\frac{\partial f}{\partial q_i}=\sum_k\Bigl(\frac{\partial f}{\partial Q_k}\frac{\partial Q_k}{\partial q_i}+\frac{\partial f}{\partial P_k}\frac{\partial P_k}{\partial q_i}\Bigr) .
$$

对$p_i$求导、换成$g$，也一样。代进按旧变量算的括号，按$\frac{\partial f}{\partial Q_k}\frac{\partial g}{\partial P_l}$这样的乘积整理，系数正好是新变量之间的括号：

$$
\begin{aligned}
\pb{f}{g}=\sum_{k,l}\Bigl(&\frac{\partial f}{\partial Q_k}\frac{\partial g}{\partial Q_l}\pb{Q_k}{Q_l}+\frac{\partial f}{\partial Q_k}\frac{\partial g}{\partial P_l}\pb{Q_k}{P_l}\\
&+\frac{\partial f}{\partial P_k}\frac{\partial g}{\partial Q_l}\pb{P_k}{Q_l}+\frac{\partial f}{\partial P_k}\frac{\partial g}{\partial P_l}\pb{P_k}{P_l}\Bigr).
\end{aligned}
$$

代入基本括号的关系，只剩

$$
\pb{f}{g}=\sum_k\Bigl(\frac{\partial f}{\partial Q_k}\frac{\partial g}{\partial P_k}-\frac{\partial f}{\partial P_k}\frac{\partial g}{\partial Q_k}\Bigr) ,
$$

这正是用新变量算的括号。

沿着运动，${\dot Q_k=\pb{Q_k}{H}}$。右边按新变量算，等于$\frac{\partial K}{\partial P_k}$。同样，${\dot P_k=\pb{P_k}{H}=-\frac{\partial K}{\partial Q_k}}$。
:::

为什么这样定义：条件里没有提到$H$。括号一保住，对任何$H$，正则方程都保住。所以这种换元不挑系统。

新的坐标里可以混进旧的动量，新的动量里也可以混进旧的坐标。例如${Q=-p}$、${P=q}$，${\pb{Q}{P}=\pb{-p}{q}=1}$。把坐标和动量对调，再添一个负号，也是正则变换。

反例：${Q=q}$、${P=-p}$，只把动量反号。${\pb{Q}{P}=-1}$，不是正则变换。

只有一个:term[自由度]{id="physics.analytical-mechanics.degrees-of-freedom"}（degrees of freedom）时，$\pb{Q}{P}$还有几何意义。在$(q,p)$平面上取边长为$\delta q$、$\delta p$的小矩形。换元把它变成小平行四边形，两条边是

$$
\Bigl(\frac{\partial Q}{\partial q}\delta q,\ \frac{\partial P}{\partial q}\delta q\Bigr),\qquad \Bigl(\frac{\partial Q}{\partial p}\delta p,\ \frac{\partial P}{\partial p}\delta p\Bigr) .
$$

它们的叉积（cross product）垂直于平面，那个分量是$\pb{Q}{P}\,\delta q\,\delta p$。绝对值是面积，正负号说明图形有没有被翻面。

所以一个自由度时，正则变换就是保持面积、而且不把图形翻面的换元。上面的反例保持了面积，却像照镜子一样，把图形翻了面。

### 生成函数

检查括号，能判断一个换元正则不正则，却没有告诉我们怎样造出:term[正则变换]{id="physics.analytical-mechanics.canonical-transformation"}。显含时间的换元，也还没有着落。

办法是回到:term[哈密顿原理]{id="physics.analytical-mechanics.hamiltons-principle"}（Hamilton's principle）。把$2n$个变量$q$、$p$都当作未知函数，把下式当作:term[拉格朗日量]{id="physics.analytical-mechanics.lagrangian"}（Lagrangian）：

$$
\sum_jp_j\dot q_j-H(q,p,t) .
$$

对它写欧拉-拉格朗日方程（Euler–Lagrange equations）。里面没有$\dot p_j$，所以对$p_j$和$q_j$分别得到

$$
0-\Bigl(\dot q_j-\frac{\partial H}{\partial p_j}\Bigr)=0,\qquad \dot p_j+\frac{\partial H}{\partial q_j}=0 .
$$

这正是:term[正则方程]{id="physics.analytical-mechanics.hamiltons-equations"}。

现在设新旧变量之间有一个换元，可以显含时间。又设有函数$K(Q,P,t)$和$F$，使得沿任何路径都有

$$
\sum_jp_j\dot q_j-H=\sum_jP_j\dot Q_j-K+\dv{F}{t}.
$$

[哈密顿原理](lesson:physics.analytical-mechanics.hamiltons-principle)那一节说过两件事：

- 给拉格朗日量加一个全导数，方程不变。
- 换一组变量，方程仍是同样的形式。

所以左边给出的运动，用新变量写出来，也满足右边去掉$\dv{F}{t}$以后的方程：

$$
\dot Q_j=\frac{\partial K}{\partial P_j},\qquad \dot P_j=-\frac{\partial K}{\partial Q_j} .
$$

新变量满足以$K$为:term[哈密顿量]{id="physics.analytical-mechanics.hamiltonian"}的正则方程。

怎样满足那个等式？最方便的是让$F$依赖一半旧变量、一半新变量。先取${F=F_1(q,Q,t)}$，它的全导数是

$$
\dv{F_1}{t}=\sum_j\Bigl(\frac{\partial F_1}{\partial q_j}\dot q_j+\frac{\partial F_1}{\partial Q_j}\dot Q_j\Bigr)+\frac{\partial F_1}{\partial t} .
$$

把$q$、$Q$当作可以各自随意变化的变量。比较两边各个速度的系数，再比较剩下的项：

$$
p_j=\frac{\partial F_1}{\partial q_j},\qquad P_j=-\frac{\partial F_1}{\partial Q_j},\qquad K=H+\frac{\partial F_1}{\partial t}.
$$

再取${F=F_2(q,P,t)-\sum_jQ_jP_j}$。那个等式变成

$$
\sum_jp_j\dot q_j-H=-\sum_jQ_j\dot P_j-K+\dv{F_2}{t} .
$$

同样比较$\dot q_j$、$\dot P_j$的系数：

$$
p_j=\frac{\partial F_2}{\partial q_j},\qquad Q_j=\frac{\partial F_2}{\partial P_j},\qquad K=H+\frac{\partial F_2}{\partial t}.
$$

::anchor{id="def-generating-function"}
设函数$F_1(q,Q,t)$按$p_j=\frac{\partial F_1}{\partial q_j}$、$P_j=-\frac{\partial F_1}{\partial Q_j}$，或者函数$F_2(q,P,t)$按$p_j=\frac{\partial F_2}{\partial q_j}$、$Q_j=\frac{\partial F_2}{\partial P_j}$，能定出一个可逆的换元。它就叫作这个换元的:term[生成函数]{id="physics.analytical-mechanics.generating-function"}（generating function），新的哈密顿量是$K=H+\frac{\partial F}{\partial t}$，$F$是$F_1$或$F_2$。显含时间的换元也叫正则变换，只要它能由生成函数给出。

读法：给出一个函数，求几个偏导数，整个换元和新的哈密顿量就都有了。

为什么这样定义：$2n$个新变量要满足一大堆括号关系，直接凑很难。生成函数只是一个函数，可以相当随意地取，造出来的换元自动保持正则方程。

- 取${F_2=\sum_jq_jP_j}$，得到恒等变换。
- 取${F_2=\sum_jf_j(q,t)P_j}$，得到${Q_j=f_j(q,t)}$。这正是拉格朗日力学里的换坐标，动量跟着换。

边界情况：$F_1(q,Q,t)$要求$q$和$Q$能各自随意变化。恒等变换里${Q=q}$，两者绑在一起，就没有$F_1$型的生成函数，只能用$F_2$。

生成函数不显含时间时，造出来的换元也满足前面用括号下的定义。这时${K=H}$，上面的论证对任何$H$都成立，所以可以挑一个方便的$H$。取$H$为函数$P_j(q,p)$，新变量的方程给出

$$
\dot Q_i=\frac{\partial P_j}{\partial P_i}=\delta_{ij} .
$$

按旧变量又有${\dot Q_i=\pb{Q_i}{P_j}}$，所以${\pb{Q_i}{P_j}=\delta_{ij}}$。同一个$H$还给出${\dot P_i=0}$，也就是${\pb{P_i}{P_j}=0}$。取$H$为$Q_j$，得到剩下的一组。

反过来，满足括号关系的换元，在每个状态附近也都有生成函数。只是有时要从新变量$Q$、$P$里各挑一部分来用。这是定理，这里不证。

## 几何图像

![左右两栏。左边是 (q, p) 平面，画着同心圆和从原点出发的射线，角度 Q 从 p 轴的正方向顺时针量。右边是 (Q, P) 平面，画着水平线和竖直线。左边圆环上有一块阴影，右边对应一个矩形阴影，两块面积相同](oscillator-map.svg)

左边是$(q,p)$平面，右边是$(Q,P)$平面，取${m=\omega=1}$。例 1 的:term[正则变换]{id="physics.analytical-mechanics.canonical-transformation"}把左边的线变成右边的线：

- 以原点为中心的圆，是$H$的等值线，变成水平线，$P$是常数。
- 从原点出发的射线，变成竖直线，$Q$是常数。

左边圆环上的一块，对应右边的矩形，面积都是${\frac{\pi}{6}\times0.625\approx0.327}$。只有一个:term[自由度]{id="physics.analytical-mechanics.degrees-of-freedom"}时，正则变换保持面积。

## 例题

### 例 1　谐振子的生成函数

谐振子的:term[哈密顿量]{id="physics.analytical-mechanics.hamiltonian"}是${H=\frac{p^2}{2m}+\frac12m\omega^2q^2}$。用:term[生成函数]{id="physics.analytical-mechanics.generating-function"}

$$
F_1(q,Q)=\frac12m\omega q^2\cot Q
$$

造一个换元。用新变量表示$q$、$p$，再求新的哈密顿量，并解出运动。

**为什么想到这么做**：想让新的哈密顿量只含$P$。这样$Q$就是:term[循环坐标]{id="physics.analytical-mechanics.cyclic-coordinate"}（cyclic coordinate），$P$守恒。

$H$的等值线是椭圆。自然的新变量，一个说「在哪个椭圆上」，一个说「沿椭圆转了多少」。$F_1$里的$\cot Q$正是为此挑的，这里先验证它管用。

**推导**：由$F_1$，

$$
p=\frac{\partial F_1}{\partial q}=m\omega q\cot Q,\qquad P=-\frac{\partial F_1}{\partial Q}=\frac{m\omega q^2}{2\sin^2Q}.
$$

由第二式解出$q$，取正号，再代进第一式：

$$
q=\sqrt{\frac{2P}{m\omega}}\sin Q,\qquad p=\sqrt{2m\omega P}\cos Q .
$$

$F_1$不显含时间，${K=H}$：

$$
K=\frac{2m\omega P\cos^2Q}{2m}+\frac12m\omega^2\cdot\frac{2P}{m\omega}\sin^2Q=\omega P .
$$

$Q$不出现在$K$里，所以${\dot P=0}$。记能量为$E$，$P$就是常数$\frac{E}{\omega}$。再由${\dot Q=\frac{\partial K}{\partial P}=\omega}$，得${Q=\omega t+\beta}$。于是

$$
q=\sqrt{\frac{2E}{m\omega^2}}\sin(\omega t+\beta) .
$$

振幅由能量定出。角频率是$\omega$，和振幅无关。

现在回答开头的问题。不计摩擦，摆轮连着游丝就是一个谐振子，$q$是摆开的角度，$m$换成转动惯量（moment of inertia）。要找的量就是$Q$。它由${\tan Q=\frac{m\omega q}{p}}$和$q$、$p$的正负号定出。

常见的机械表，摆轮每秒来回 4 次。$q$和$p$忽大忽小，$Q$却每秒不多不少转过 4 整圈，像一根走得很匀的表针。和它配对的$P$，则一直不变。

### 例 2　匀速运动的参考系

质点在势能$V(q)$里做一维运动，${H=\frac{p^2}{2m}+V(q)}$。改用以速度$v$匀速运动的参考系里的位置${Q=q-vt}$。

用:term[生成函数]{id="physics.analytical-mechanics.generating-function"}${F_2(q,P,t)=(q-vt)(P+mv)}$，求新旧动量的关系，以及新的:term[哈密顿量]{id="physics.analytical-mechanics.hamiltonian"}$K$。

**为什么想到这么做**：换元显含时间，把旧的$H$改写成新变量是不够的，要加上$\frac{\partial F_2}{\partial t}$。

$F_2$里的$(q-vt)$给出$Q$。$(P+mv)$是为了让动量换得对，运动参考系里的动量应当是$m(\dot q-v)$。

**推导**：先求换元，

$$
Q=\frac{\partial F_2}{\partial P}=q-vt,\qquad p=\frac{\partial F_2}{\partial q}=P+mv .
$$

所以${P=p-mv}$。又有${\frac{\partial F_2}{\partial t}=-v(P+mv)}$，所以

$$
K=\frac{(P+mv)^2}{2m}+V(Q+vt)-v(P+mv)=\frac{P^2}{2m}+V(Q+vt)-\frac12mv^2 .
$$

最后一项是常数，不影响方程。新的:term[正则方程]{id="physics.analytical-mechanics.hamiltons-equations"}是

$$
\dot Q=\frac{P}{m},\qquad \dot P=-V'(Q+vt) .
$$

在运动参考系里，质点的动量是${m\dot Q=m(\dot q-v)}$，受的力没有变。变的只是势能，它的图形整个以速度$v$往后退，就像坐在车里看路边的山。

## 常见误区

- 「任何一一对应的换元都保持:term[正则方程]{id="physics.analytical-mechanics.hamiltons-equations"}。」要保持:term[基本泊松括号]{id="physics.analytical-mechanics.fundamental-poisson-brackets"}，才能对任何$H$，都拿改写成新变量的$H$当新的:term[哈密顿量]{id="physics.analytical-mechanics.hamiltonian"}。${Q=q}$、${P=2p}$就不行。
- 「:term[正则变换]{id="physics.analytical-mechanics.canonical-transformation"}只能把坐标换成坐标、动量换成动量。」${Q=-p}$、${P=q}$也是正则变换。哈密顿力学里，坐标和动量的地位是平等的。
- 「新的哈密顿量总是把旧的改写成新变量。」只在换元不显含时间时如此。显含时间时，还要加上$\frac{\partial F}{\partial t}$（例 2）。
- 「:term[生成函数]{id="physics.analytical-mechanics.generating-function"}里的变量可以随便选。」$F_1(q,Q,t)$要求$q$、$Q$能当作独立的变量。恒等变换就没有$F_1$型的生成函数，要用$F_2$。
