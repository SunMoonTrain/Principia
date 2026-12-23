---
id: math.calculus-of-variations.jacobi-condition
title: |
  雅可比条件与共轭点
goal: |
  知道什么是共轭点，并会用雅可比方程判断极值曲线在多长的范围内真正取到极小。
prerequisites: [math.calculus-of-variations.second-variation, math.calculus-of-variations.beltrami-identity, math.ode.second-order-linear]
minutes: 30
summary: |
  $(a,b]$里没有共轭点且$F_{y'y'}>0$时，极值曲线是局部极小。
status: reviewed
---

## 这一节要回答的问题

两个半径 10 厘米的圆环，面对面隔 10 厘米，中间撑一张肥皂膜（soap film）。照[贝尔特拉米恒等式与最速降线](lesson:math.calculus-of-variations.beltrami-identity)的办法算，有两张旋转面都满足方程。一张腰粗，最细处半径约 8.5 厘米。另一张腰细，只有约 2.4 厘米。

可是做实验，看到的总是腰粗的那一张。两张都满足同一个方程，腰细的那张差在哪里？

[第二变分与勒让德条件](lesson:math.calculus-of-variations.second-variation)里也有这样的事。:term[极值曲线]{id="math.calculus-of-variations.extremal"}（extremal）满足:term[勒让德条件]{id="math.calculus-of-variations.legendre-condition"}（Legendre condition），却不是极小。那里的:term[泛函]{id="math.calculus-of-variations.functional"}（functional）是$\int_0^b(y'^2-y^2)\,\dd x$，区间一超过$\pi$就出事。

这个$\pi$是从哪里来的？换一个泛函，怎样判断区间是不是「太长」了？

## 讲解

### 雅可比方程

下面设$F$有连续的三阶偏导数，:term[极值曲线]{id="math.calculus-of-variations.extremal"}$y$有连续的二阶导数。沿这条曲线，:term[第二变分]{id="math.calculus-of-variations.second-variation"}（second variation）是

$$
\delta^2J=\int_a^b\bigl(P\eta'^2+Q\eta^2\bigr)\dd x ,\qquad P=F_{y'y'},\quad Q=F_{yy}-\dv{}{x}F_{yy'} .
$$

$P$、$Q$沿曲线取值，都是$x$的已知函数。把它看成以$\eta$为未知函数的二次:term[泛函]{id="math.calculus-of-variations.functional"}。它的:term[欧拉-拉格朗日方程]{id="math.calculus-of-variations.euler-lagrange-equation"}（Euler–Lagrange equation）是${2Q\eta-(2P\eta')'=0}$。

::anchor{id="def-jacobi-equation"}
以$h(x)$为未知函数的方程$-(Ph')'+Qh=0$，叫作这条极值曲线的:term[雅可比方程]{id="math.calculus-of-variations.jacobi-equation"}（Jacobi equation），其中${P=F_{y'y'}}$、${Q=F_{yy}-\dv{}{x}F_{yy'}}$沿这条曲线取值。

读法：原来的方程再复杂，只看一条已知曲线近旁的微小变化，剩下的就是一个线性方程。

为什么这样定义：它有两个来历。

- 它是第二变分的欧拉-拉格朗日方程，上面刚算过。
- 它是相邻极值曲线之差满足的方程。设一族极值曲线$y(x,\alpha)$光滑地依赖参数$\alpha$。把它们的方程对$\alpha$求导，就知道${h=\frac{\partial y}{\partial\alpha}}$满足雅可比方程。

边界情况：下面总设${P>0}$，这是强化的:term[勒让德条件]{id="math.calculus-of-variations.legendre-condition"}。这时它是二阶齐次线性方程（linear equation），解组成二维的向量空间，见[二阶线性方程的解的结构](lesson:math.ode.second-order-linear)。$P$在某处为零时，方程在那里退化，下面的讨论不适用。

例如${F=p^2-y^2}$。这时${P=2}$，${Q=-2}$，雅可比方程是${h''+h=0}$。直接求导可以验证，$\cos x$、$\sin x$都是解。两个解线性无关（linearly independent），所以通解（general solution）是${A\cos x+B\sin x}$。

第二个来历也能在这里看到。这个泛函的极值曲线满足${y''+y=0}$，经过$(0,0)$的是${y=\alpha\sin x}$。对$\alpha$求导得$\sin x$，正是雅可比方程的一个解。

### 共轭点

::anchor{id="def-conjugate-point"}
设$P>0$。:term[雅可比方程]{id="math.calculus-of-variations.jacobi-equation"}满足$h(a)=0$、$h'(a)=1$的解只有一个。如果它在$a$的右边又等于零，第一个这样的点$c$叫作$a$的:term[共轭点]{id="math.calculus-of-variations.conjugate-point"}（conjugate point）。

读法：从同一点散开的一束:term[极值曲线]{id="math.calculus-of-variations.extremal"}，（准到一阶）头一次又聚到一起的地方。

为什么这样定义：取起点${A=(a,y(a))}$。从$A$出发、初始斜率和原来差$\Delta\alpha$的极值曲线，和原来那条的差约为$\Delta\alpha\cdot h(x)$。$h$再次为零的地方，相邻的极值曲线（准到一阶）又和它交在一起。

上面的例子里，${y=\alpha\sin x}$全都在${x=\pi}$处相交。所以$\pi$就是$0$的共轭点。

满足条件的解只有一个，靠的是常微分方程（ordinary differential equation）的存在唯一性定理（existence and uniqueness theorem），见[解的存在唯一性](lesson:math.ode.existence-uniqueness#thm-systems)。

边界情况：共轭点可能根本不存在。雅可比方程是${h''=0}$时，满足条件的解是$x-a$，它不会再为零。

### 雅可比条件

::anchor{id="thm-jacobi"}
**定理（:term[雅可比条件]{id="math.calculus-of-variations.jacobi-condition"}，Jacobi condition）**　设沿:term[极值曲线]{id="math.calculus-of-variations.extremal"}$y$处处$P=F_{y'y'}>0$。(1) 若$y$是局部极小，则开区间$(a,b)$内没有$a$的:term[共轭点]{id="math.calculus-of-variations.conjugate-point"}。(2) 若:term[雅可比方程]{id="math.calculus-of-variations.jacobi-equation"}有一个在整个$[a,b]$上恒正的解$h$，则对所有不恒为零、两端为零的$\eta$都有$\delta^2J>0$，并且$y$是局部极小。

可以证明（这里不证），(2) 的条件和「$(a,b]$内没有$a$的共轭点」等价。所以两半合起来，读法是：

- 右端点$b$还没到第一个共轭点，或者根本没有共轭点，极值曲线就是局部极小。
- $b$越过了第一个共轭点，就不是局部极小。
- $b$恰好落在第一个共轭点上，两半都不下结论，要另外看。

:::proof
**证明思路**：先看 (2)。$h$满足雅可比方程时，直接求导可以验证

$$
P\eta'^2+Q\eta^2=P\Bigl(\eta'-\frac{h'}{h}\eta\Bigr)^2+\dv{}{x}\Bigl(\frac{Ph'}{h}\eta^2\Bigr) .
$$

积分以后，最后一项因$\eta$两端为零而消失，所以

$$
\delta^2J=\int_a^bP\Bigl(\eta'-\frac{h'}{h}\eta\Bigr)^2\dd x\ge0 .
$$

等号要求$\eta$是$h$的常数倍。可是${\eta(a)=0}$，$h(a)$却不是零，只能${\eta\equiv0}$。验证和细节见 p6。从${\delta^2J>0}$推到局部极小还要一些估计，这里不展开。

再看 (1)。设$(a,b)$内有共轭点$c$，分三步：

- 取一个$\eta$，到$c$为止等于$h$，往后都是零。
- 分部积分（integration by parts）并用雅可比方程，可知它的${\delta^2J=0}$。
- 这个$\eta$在$c$处有个折角。把折角磨圆一点，就能使${\delta^2J<0}$（p5）。
:::

## 几何图像

:::anim{component="function-plot"}
range: { x: [0, 4], y: [-1.1, 1.1] }
functions:
  - expr: "0.3*sin(x)"
  - expr: "0.6*sin(x)"
  - expr: "-0.3*sin(x)"
  - expr: "-0.6*sin(x)"
  - expr: "a*sin(x)"
    label: |
      $y=\alpha\sin x$
points:
  - { x: "pi", y: "0" }
sliders:
  - name: a
    min: -1
    max: 1
    step: 0.05
    default: 0.9
    label: |
      初始斜率$\alpha$
:::

图里是$\int(y'^2-y^2)\,\dd x$从$(0,0)$出发的一族:term[极值曲线]{id="math.calculus-of-variations.extremal"}${y=\alpha\sin x}$。不管$\alpha$取多少，它们都在${x=\pi}$（图中的圆点）再次交于一点，那里是$0$的:term[共轭点]{id="math.calculus-of-variations.conjugate-point"}。区间不超过$\pi$时，${y=0}$是局部极小，超过$\pi$就不是。

![从 A 出发的一族悬链线和它们的包络线](catenary-envelope.svg)

肥皂膜问题里，从$A$出发的:term[悬链面]{id="math.calculus-of-variations.catenoid"}（catenoid）的母线（generatrix）是一族悬链线（catenary）。出发时往下走的那些，后来都碰到同一条包络线（envelope），在那里和相邻的曲线相交。包络线就是$A$的共轭点的轨迹。出发时水平或往上走的（图中有两条灰线）碰不到它，没有共轭点。

经过$B$的悬链线有两条：

- 较粗的（绿色）到$B$之前没有碰到包络线，按:term[雅可比条件]{id="math.calculus-of-variations.jacobi-condition"}是局部极小。
- 较细的（蓝色）在$B$之前就碰到了，不是局部极小。

## 例题

### 例 1　谐振子型泛函能取多长

$J[y]=\int_0^b\bigl(y'^2-y^2\bigr)\dd x$，$y(0)=y(b)=0$。$b$满足什么条件时，:term[极值曲线]{id="math.calculus-of-variations.extremal"}${y=0}$是局部极小？

**为什么想到这么做**：${P=2>0}$，:term[勒让德条件]{id="math.calculus-of-variations.legendre-condition"}满足，关键是找$0$的:term[共轭点]{id="math.calculus-of-variations.conjugate-point"}。:term[雅可比方程]{id="math.calculus-of-variations.jacobi-equation"}是常系数的，满足初始条件的解可以直接写出来。

**推导**：雅可比方程是${h''+h=0}$。满足${h(0)=0}$、${h'(0)=1}$的解是$\sin x$。它第一次再为零在${x=\pi}$，这就是$0$的共轭点。分三种情形：

- ${b<\pi}$。把起点往左挪一点，取${0<\delta<\pi-b}$。${h=\sin(x+\delta)}$在$[0,b]$上恒正，由:term[雅可比条件]{id="math.calculus-of-variations.jacobi-condition"}的 (2)，${y=0}$是局部极小。
- ${b>\pi}$。共轭点在$(0,b)$内，由雅可比条件的 (1)，${y=0}$不是局部极小。这和[第二变分与勒让德条件](lesson:math.calculus-of-variations.second-variation)例 1 的结论一致。
- ${b=\pi}$。两半都不下结论，要另外看。由[瑞利商](lesson:math.calculus-of-variations.rayleigh-quotient#thm-min-eigenvalue)那一节的定理，这时${J\ge0}$，所以${y=0}$仍是最小。但${J[\alpha\sin x]=0}$对所有$\alpha$成立，取到最小值的不止它一个。

临界的长度$\pi$就是这样来的：从同一点散开的正弦曲线，走到$\pi$正好又聚到一起。

### 例 2　哪个悬链面是肥皂膜

两个半径为$R$的圆环放在${x=\pm a}$处。[贝尔特拉米恒等式与最速降线](lesson:math.calculus-of-variations.beltrami-identity)例 2 说，$\frac aR$不太大时，有两条悬链线${y=c\cosh\frac xc}$经过两环。用:term[雅可比方程]{id="math.calculus-of-variations.jacobi-equation"}判断哪一条是局部极小。

**为什么想到这么做**：${y=c\cosh\frac xc}$对每个$c$都是:term[极值曲线]{id="math.calculus-of-variations.extremal"}，所以${h=\frac{\partial y}{\partial c}}$满足雅可比方程，不用另外解方程。看它在$[-a,a]$上是不是恒正。

**推导**：记${t=\frac xc}$，对$c$求导：

$$
h=\frac{\partial}{\partial c}\Bigl(c\cosh\frac xc\Bigr)=\cosh t-t\sinh t .
$$

它是偶函数，${h(0)=1>0}$。它对$t$的导数是$-t\cosh t$，所以${t>0}$时一路减小。零点满足${t\tanh t=1}$，即${t=\pm t_*}$，${t_*\approx1.200}$，正是那一节例 2 里的同一个数。

略去因子$2\pi$，面积的被积函数是${F=y\sqrt{1+y'^2}}$，算得${P=\frac{c}{\cosh^2(x/c)}>0}$。于是：

- 若${\frac ac<t_*}$，$h$在$[-a,a]$上恒正。由:term[雅可比条件]{id="math.calculus-of-variations.jacobi-condition"}的 (2)，这个:term[悬链面]{id="math.calculus-of-variations.catenoid"}是局部极小。
- 若${\frac ac>t_*}$，$h$的两个零点${x=\pm ct_*}$都在两环之间。取$\eta$在两个零点之间等于$h$，别处都是零。和雅可比条件 (1) 的证明一样，可以使${\delta^2J<0}$，它不是局部极小。

那一节例 2 的两个解里，较粗的（$c$较大）满足${\frac ac<t_*}$，较细的满足${\frac ac>t_*}$。所以肥皂膜是较粗的那个。

回到开头的两个圆环，${a=5}$厘米，$c$就是最细处的半径。腰粗的那张，$\frac ac$约是$0.59$，没有超过$t_*$。腰细的那张，$\frac ac$约是$2.1$，超过了。

腰细的那张满足方程，却有一种微小的变形能让面积变小。膜一受扰动就会塌走，所以实验里看不到它。

把两环慢慢拉开，两个解越靠越近。到了临界距离，它们合并成一个，正好${\frac ac=t_*}$。再拉开，经过两环的悬链面就没有了，肥皂膜破裂。

## 常见误区

- 「:term[共轭点]{id="math.calculus-of-variations.conjugate-point"}就是另一条:term[极值曲线]{id="math.calculus-of-variations.extremal"}和它的交点。」随便拿另一条来，不算。要从同一个起点出发、和它无限接近的那些极值曲线，（准到一阶）第一次再和它相交的地方才是。在悬链线的图里，就是曲线碰到包络线的那一点。
- 「过了共轭点，曲线就不满足:term[欧拉-拉格朗日方程]{id="math.calculus-of-variations.euler-lagrange-equation"}了。」它仍然是极值曲线，只是不再是局部极小。
- 「没有共轭点，就是所有曲线里最小的。」${P>0}$时，:term[雅可比条件]{id="math.calculus-of-variations.jacobi-condition"}也只给出局部极小。要说明是全局最小，还要别的论证，例如[第二变分与勒让德条件](lesson:math.calculus-of-variations.second-variation)第 6 题的凸性（convexity）。
- 「欧拉-拉格朗日方程是非线性的，:term[雅可比方程]{id="math.calculus-of-variations.jacobi-equation"}也很难解。」雅可比方程总是线性的。只要知道一族极值曲线，对参数求导就得到它的解，例 2 就是这样做的。
