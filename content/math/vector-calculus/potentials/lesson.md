---
id: math.vector-calculus.potentials
title: |
  标量势与矢量势
goal: |
  知道无旋场可以写成梯度、无散场可以写成旋度，并会在简单区域上求出势。
prerequisites: [math.vector-calculus.vector-identities, math.vector-calculus.stokes-theorem]
minutes: 34
summary: |
  全空间上无旋场是梯度、无散场是旋度；区域有洞就不一定。
status: reviewed
---

## 这一节要回答的问题

把一根条形磁铁锯成两段，得到的不是一个单独的北极和一个单独的南极，而是两根小磁铁。单独的一个磁极叫作:term[磁单极]{id="physics.electromagnetism.magnetic-monopole"}（magnetic monopole），到现在也没有找到。

磁场在哪里都没有往外冒的源。所以电磁学把它写成另一个场的:term[旋度]{id="math.vector-calculus.curl"}（curl），算起来常常更方便。

1931 年，狄拉克（Paul Dirac）问：要是真有一个磁单极，会怎么样？它的磁场应当像$\frac{\uv r}{r^2}$，从一点往四面散开。除了那一点，:term[散度]{id="math.vector-calculus.divergence"}（divergence）处处是零，旋度也处处是零。

这样的场，还能写成另一个场的旋度吗？能写成一个函数的:term[梯度]{id="math.vector-calculus.gradient"}（gradient）吗？

由[向量微分恒等式与拉普拉斯算子](lesson:math.vector-calculus.vector-identities#thm-two-zeros)，梯度的旋度恒为零，旋度的散度恒为零。这里问的是反过来的事：看到旋度为零，能不能断定它是梯度？看到散度为零，能不能断定它是旋度？能的话，又怎样求出来？

## 讲解

### 星形区域

::anchor{id="def-star-shaped"}
区域$D$里有一点$\vb r_0$，$D$里每一点和$\vb r_0$的连线都整个落在$D$里，就说$D$是以$\vb r_0$为中心的星形区域（star-shaped region）。全空间、球、长方体都是，中心可以取里面任何一点。

读法：站在$\vb r_0$，整个区域一眼望得到，没有哪里被挡住。

为什么这样定义：下面要沿着从$\vb r_0$出发的线段积分。线段整个留在区域里，积分才有意义。星形区域一定是:term[单连通区域]{id="math.vector-calculus.simply-connected-region"}（simply connected region），因为每条:term[闭曲线]{id="math.vector-calculus.closed-curve"}（closed curve）都能沿着连线收到$\vb r_0$。

边界情况有两种：

- 去掉$z$轴的空间不是星形区域：绕$z$轴的圈缩不成一点。
- 去掉一个点的空间也不是星形区域：站在哪里，都有一条射线被那个点挡住。可它是单连通的，圈可以从旁边滑过去。

### 标量势

::anchor{id="def-scalar-potential"}
$\vb F$是区域$D$上的:term[向量场]{id="math.vector-calculus.vector-field"}（vector field）。如果有函数$U$使$\vb F=-\nabla U$，$U$就叫作$\vb F$的:term[标量势]{id="math.vector-calculus.scalar-potential"}（scalar potential）。它和[保守场与路径无关](lesson:math.vector-calculus.conservative-fields#thm-potential)里的:term[势函数]{id="math.vector-calculus.potential-function"}（potential function）只差一个负号：势函数$f=-U$。

读法：把$U$想成海拔，场就处处指着最陡的下坡方向。

为什么这样定义：物理习惯取负号，力指向势能降低的方向，电场指向电势降低的方向。场:term[连续]{id="math.vector-calculus.continuous"}（continuous）时，沿$D$里从$A$到$B$的:term[曲线积分]{id="math.vector-calculus.line-integral"}（line integral）是

$$
\int\vb F\cdot\dd\vb r=U(A)-U(B) ,
$$

走哪条路都一样，只看两端。物理书常把标量势写成$\varphi$。这里$\varphi$是方位角（azimuthal angle），所以记作$U$。

边界情况：标量势加上一个常数，还是标量势。同一个区域上的两个标量势，也只能差一个常数。

::anchor{id="thm-scalar-potential"}
设$D$是:term[单连通区域]{id="math.vector-calculus.simply-connected-region"}，$\vb F$在$D$上有连续的:term[偏导数]{id="math.vector-calculus.partial-derivative"}（partial derivative），则$\vb F$有标量势，当且仅当$\curl\vb F=\vb 0$处处成立。$D$是以$\vb r_0$为中心的星形区域时，可以取$U(\vb r)=-\int_0^1\vb F\bigl(\vb r_0+t(\vb r-\vb r_0)\bigr)\cdot(\vb r-\vb r_0)\dd t$。

读法：区域没有卡得住圈的洞，偏导数连续的场又处处不打转，就一定有标量势。求法是从中心沿直线走过去，把场做的功加起来，取负号。

:::proof
**证明思路**：先设$\vb F$有标量势。$\vb F$的偏导数连续，$U$的:term[二阶偏导数]{id="math.vector-calculus.second-partial-derivative"}（second-order partial derivative）就连续，所以${\curl(-\nabla U)=\vb 0}$。

反过来，设:term[旋度]{id="math.vector-calculus.curl"}处处为零。由:term[斯托克斯公式]{id="math.vector-calculus.stokes-theorem"}（Stokes' theorem），单连通区域上，这样的场是:term[保守场]{id="math.vector-calculus.conservative-field"}（conservative field），见[斯托克斯公式](lesson:math.vector-calculus.stokes-theorem#thm-simply-connected-space)。保守场有势函数$f$，取${U=-f}$。

星形区域上的式子，就是沿线段从$\vb r_0$到$\vb r$的曲线积分取负号。线段的参数是${\vb r_0+t(\vb r-\vb r_0)}$，${0\le t\le1}$。
:::

必要的那一半，不要求区域单连通：$\vb F$的偏导数连续时，只要有一点旋度不为零，在包含这一点的区域上就没有标量势。

### 矢量势

::anchor{id="def-vector-potential"}
如果有:term[向量场]{id="math.vector-calculus.vector-field"}$\vb A$使$\vb G=\curl\vb A$，$\vb A$就叫作$\vb G$的:term[矢量势]{id="math.vector-calculus.vector-potential"}（vector potential）。

读法：$\vb A$在每一点附近怎样打转，$\vb G$就是什么。

为什么这样定义：:term[旋度]{id="math.vector-calculus.curl"}的:term[散度]{id="math.vector-calculus.divergence"}恒为零。所以$\vb G$有:term[连续]{id="math.vector-calculus.continuous"}的:term[偏导数]{id="math.vector-calculus.partial-derivative"}时，它是:term[无散场]{id="math.vector-calculus.divergence-free-field"}（divergence-free field），才可能有矢量势。磁场处处无散，物理里就用矢量势描述磁场。

边界情况：矢量势远不唯一。取任何一个函数$\chi$，只要它的:term[二阶偏导数]{id="math.vector-calculus.second-partial-derivative"}连续，就有${\curl\nabla\chi=\vb 0}$。所以$\vb A$加上$\nabla\chi$，旋度不变。物理里的:term[规范变换]{id="physics.electromagnetism.gauge-transformation"}（gauge transformation）说的就是这件事。

::anchor{id="thm-vector-potential"}
设$\vb G=(G_1,G_2,G_3)$在全空间或一个长方体上有连续的偏导数，$\divg\vb G=0$，则$\vb G$有矢量势。取定$x_0$、$y_0$（全空间上可以取$0$，长方体取里面一点的坐标），可以令$\vb A=(0,\ A_2,\ A_3)$，其中$A_2=\int_{x_0}^xG_3(t,y,z)\dd t$，$A_3=-\int_{x_0}^xG_2(t,y,z)\dd t+\int_{y_0}^yG_1(x_0,s,z)\dd s$。

读法：在没有洞的长方体或全空间里，散度为零就够了，矢量势一定有，还能照式子积分求出来。

:::proof
**证明思路**：矢量势不唯一，所以可以先让$\vb A$的第一个分量为零。这时${\curl\vb A}$的第二、三个分量要求

$$
-\pdv{A_3}x=G_2,\qquad\pdv{A_2}x=G_3 .
$$

由微积分基本定理（fundamental theorem of calculus），上面取的$A_2$、$A_3$满足它们。

再看第一个分量。$\vb G$的偏导数连续，对$y$、$z$求导可以移进积分号，见[含参变量积分](lesson:math.analysis.parameter-integrals#thm-leibniz-rule)。所以

$$
\pdv{A_3}y-\pdv{A_2}z=-\int_{x_0}^x\Bigl(\pdv{G_2}y+\pdv{G_3}z\Bigr)\dd t+G_1(x_0,y,z) .
$$

由${\divg\vb G=0}$，括号里等于$-\pdv{G_1}t$，这一项积出来是${G_1(x,y,z)-G_1(x_0,y,z)}$。加上最后一项，正好是$G_1(x,y,z)$。
:::

为什么有用：这是一个照着算就行的求法（例 1）。星形区域上还有一个更对称的式子。中心是原点时，

$$
\vb A(\vb r)=\int_0^1t\,\vb G(t\vb r)\times\vb r\,\dd t
$$

也是一个矢量势（第 5 题）。

### 区域有洞时

区域有洞时，:term[旋度]{id="math.vector-calculus.curl"}或:term[散度]{id="math.vector-calculus.divergence"}处处为零，还不能保证有势。

先看写成:term[梯度]{id="math.vector-calculus.gradient"}这一边。[保守场与路径无关](lesson:math.vector-calculus.conservative-fields)例 2 的平面场，搬到空间里是${\vb G=\frac{(-y,x,0)}{x^2+y^2}}$。它在去掉$z$轴的空间里是:term[无旋场]{id="math.vector-calculus.irrotational-field"}（irrotational field），却没有:term[标量势]{id="math.vector-calculus.scalar-potential"}，理由见第 7 题。无限长:term[螺线管]{id="physics.electromagnetism.solenoid"}（solenoid）外面的:term[磁矢势]{id="physics.electromagnetism.vector-potential"}（magnetic vector potential），就和这个场成正比。

再看写成旋度这一边，也就是开头的磁单极。$\frac{\uv r}{r^2}$在去掉原点的空间里，既是无旋场，也是:term[无散场]{id="math.vector-calculus.divergence-free-field"}。它写得成一个函数的梯度，却不是任何场的旋度，证明见第 6 题。所以真有磁单极的话，在它周围的整个空间里，磁场没有:term[矢量势]{id="math.vector-calculus.vector-potential"}。

可是再去掉一条从磁单极出发的射线，剩下的区域里，矢量势又写得出来了（第 8 题）。同一个场，有没有势，要连同区域一起说。

粗略地说，洞的形状决定哪一边出问题：

- 区域里每条:term[闭曲线]{id="math.vector-calculus.closed-curve"}都能缩成一点，无旋场就都有标量势。去掉一条直线，绕着它的圈就缩不成一点。
- 区域里每张:term[闭曲面]{id="math.vector-calculus.closed-surface"}（closed surface）都能缩成一点，无散场就都有矢量势。去掉一个点，包着它的球面就缩不成一点。

第一条就是上面标量势的定理。第二条是定理，这里不证。两条都要求场的:term[偏导数]{id="math.vector-calculus.partial-derivative"}:term[连续]{id="math.vector-calculus.continuous"}。

## 几何图像

:::anim{component="vector-field-2d"}
field: { x: "(a*x - b*y) / max(x^2 + y^2, R^2)", y: "(a*y + b*x) / max(x^2 + y^2, R^2)" }
range: { x: [-3, 3], y: [-2, 2] }
dt: 0.02
particles: 400
sliders:
  - name: a
    min: -1
    max: 1
    step: 0.1
    default: 0
    label: |
      $a$：核里的源
  - name: b
    min: -1
    max: 1
    step: 0.1
    default: 0.6
    label: |
      $b$：核里的旋度
  - name: R
    min: 0.3
    max: 1
    step: 0.1
    default: 0.5
    label: |
      $R$：核的半径
:::

画的是和$z$无关的场在$xy$平面上的截面。中间半径为$R$的圆叫作核。

- 核外面，场是$\frac{a(x,y)+b(-y,x)}{x^2+y^2}$，处处无散又无旋。
- 核里面，:term[散度]{id="math.vector-calculus.divergence"}是$\frac{2a}{R^2}$，:term[旋度]{id="math.vector-calculus.curl"}的$z$分量是$\frac{2b}{R^2}$。

先把$b$拉到零，只拉$a$。${a>0}$时粒子沿射线往外跑，${a<0}$时往里收。核外的场是${-\nabla(-a\ln s)}$，有:term[标量势]{id="math.vector-calculus.scalar-potential"}。

再把$a$拉回零，只拉$b$，粒子绕着核转。绕核一圈的:term[环量]{id="math.vector-calculus.circulation"}（circulation）是$2\pi b$，不管$R$取多大都一样。在核外的每一点附近，它和$a$那一部分一样，既不冒也不转。差别要绕一整圈才看得出来。

## 例题

### 例 1　求一个矢量势

设${\vb G=(y,\ z,\ x)}$。验证它是:term[无散场]{id="math.vector-calculus.divergence-free-field"}，并求它的一个:term[矢量势]{id="math.vector-calculus.vector-potential"}。

**为什么想到这么做**：${\divg\vb G=0+0+0=0}$，$\vb G$在全空间上有:term[连续]{id="math.vector-calculus.continuous"}的:term[偏导数]{id="math.vector-calculus.partial-derivative"}。所以可以照上面的构造，取${x_0=y_0=0}$。这个场在[向量微分恒等式与拉普拉斯算子](lesson:math.vector-calculus.vector-identities)第 7 题第（3）问里出现过。那里是凑出来的，这里照构造求。

**推导**：两个分量分别是

$$
\begin{aligned}
A_2&=\int_0^xG_3(t,y,z)\,\dd t=\int_0^xt\,\dd t=\frac{x^2}2,\\
A_3&=-\int_0^xz\,\dd t+\int_0^ys\,\dd s=-xz+\frac{y^2}2 .
\end{aligned}
$$

所以${\vb A=\bigl(0,\ \frac{x^2}2,\ \frac{y^2}2-xz\bigr)}$。验算它的:term[旋度]{id="math.vector-calculus.curl"}，三个分量依次是

$$
\pdv{A_3}y-\pdv{A_2}z=y,\qquad-\pdv{A_3}x=z,\qquad\pdv{A_2}x=x ,
$$

正是$\vb G$。

结果和那里凑出来的一模一样。凑的时候要靠眼力，照构造求只是积几次分。换一个复杂得多的、全空间上的无散场，做法还是这几步。

### 例 2　沿线段求标量势

设${\vb F=(2xy,\ x^2+z,\ y)}$。说明它在全空间上有:term[标量势]{id="math.vector-calculus.scalar-potential"}，并用沿线段积分的式子求出$U$，取${U(\vb 0)=0}$。

**为什么想到这么做**：全空间是以原点为中心的星形区域。先验证:term[旋度]{id="math.vector-calculus.curl"}为零，再代进沿线段积分的式子。这里中心是原点，式子就是${U(\vb r)=-\int_0^1\vb F(t\vb r)\cdot\vb r\,\dd t}$。

**推导**：${\curl\vb F=(1-1,\ 0-0,\ 2x-2x)=\vb 0}$，所以有标量势。

线段上的点是$t\vb r$，那里${\vb F(t\vb r)=(2t^2xy,\ t^2x^2+tz,\ ty)}$。它和$\vb r$的点积（dot product）是

$$
2t^2x^2y+(t^2x^2+tz)y+tyz=3t^2x^2y+2tyz .
$$

对$t$积分，得$x^2y+yz$。取负号，得${U=-x^2y-yz}$。验算：${-\nabla U=(2xy,\ x^2+z,\ y)=\vb F}$。

把$\vb F$当成力来看。物体从原点走到$(x,y,z)$，不管走哪条路，这个力做的功都是$x^2y+yz$。标量势减少的，正好是这么多。

## 常见误区

- 「:term[无旋场]{id="math.vector-calculus.irrotational-field"}一定有:term[标量势]{id="math.vector-calculus.scalar-potential"}。」区域单连通时可以这样断定，别的区域不一定。几何图像里$b$那一部分，在核外就没有。
- 「:term[无散场]{id="math.vector-calculus.divergence-free-field"}一定是某个场的:term[旋度]{id="math.vector-calculus.curl"}。」区域里有「空腔」就不一定。去掉原点的空间里，$\frac{\uv r}{r^2}$就不是。
- 「:term[矢量势]{id="math.vector-calculus.vector-potential"}只有一个。」讲解里说过，它可以加上许多函数的:term[梯度]{id="math.vector-calculus.gradient"}，旋度都不变。标量势也可以差一个常数。
- 「标量势和:term[势函数]{id="math.vector-calculus.potential-function"}是一回事。」差一个负号：${\vb F=-\nabla U}$，势函数是${f=-U}$。用到别的书时，先看清它用哪一种。
