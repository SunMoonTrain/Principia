---
id: math.vector-calculus.vector-identities
title: |
  向量微分恒等式与拉普拉斯算子
goal: |
  会用$\nabla$算子推导$\curl\nabla f=\vb{0}$、$\divg(\curl\vb{F})=0$等恒等式，并计算拉普拉斯算子。
prerequisites: [math.vector-calculus.curl-divergence]
minutes: 28
summary: |
  梯度的旋度、旋度的散度恒为零；梯度的散度是拉普拉斯算子。
status: reviewed
---

## 这一节要回答的问题

两张图上，每一点都画着一个箭头。画图的人说，它们是两片山地的坡度图。山高是$f(x,y)$，箭头是$f$的:term[梯度]{id="math.vector-calculus.gradient"}（gradient），指着最陡的上坡方向。

第一张图的箭头是$(y,\ 2x)$，第二张是$(2xy,\ x^2)$。其中有一张不可能是真的。不去找$f$，只求几个:term[偏导数]{id="math.vector-calculus.partial-derivative"}（partial derivative），能不能把它认出来？

再设你站在雾里的山上，看不见四周。只量脚下的几个:term[二阶偏导数]{id="math.vector-calculus.second-partial-derivative"}（second-order partial derivative），能不能知道自己站的地方比周围的平均高度高，还是低？

梯度、:term[散度]{id="math.vector-calculus.divergence"}（divergence）、:term[旋度]{id="math.vector-calculus.curl"}（curl）都是求偏导数，可以接连着用。上面两个问题，问的就是接连用两次会得到什么。

## 讲解

### 两个恒为零的组合

::anchor{id="thm-two-zeros"}
**两个恒等式**　设函数$f$和:term[向量场]{id="math.vector-calculus.vector-field"}（vector field）$\vb F$的各分量有:term[连续]{id="math.vector-calculus.continuous"}（continuous）的:term[二阶偏导数]{id="math.vector-calculus.second-partial-derivative"}，则:term[梯度]{id="math.vector-calculus.gradient"}的:term[旋度]{id="math.vector-calculus.curl"}处处为零，${\curl(\nabla f)=\vb 0}$。旋度的:term[散度]{id="math.vector-calculus.divergence"}也处处为零，${\divg(\curl\vb F)=0}$。

读法：把两个场都当成水的速度场来看。梯度给出的场，处处不打转。旋度给出的场，处处不往外冒，也不往里吸。

:::proof
**证明**：$\curl(\nabla f)$的第一个分量是

$$
\pdv{}y f_z-\pdv{}z f_y=f_{zy}-f_{yz} .
$$

二阶偏导数连续，由:term[施瓦茨定理]{id="math.vector-calculus.schwarz-theorem"}（Schwarz's theorem），它为零。另两个分量同理。

记${\vb F=(P,Q,R)}$，则

$$
\begin{aligned}
\divg(\curl\vb F)&=(R_y-Q_z)_x+(P_z-R_x)_y+(Q_x-P_y)_z\\
&=(P_{zy}-P_{yz})+(Q_{xz}-Q_{zx})+(R_{yx}-R_{xy}) .
\end{aligned}
$$

每个括号里，都是同一个函数的两个:term[混合偏导数]{id="math.vector-calculus.mixed-partial-derivative"}（mixed partial derivative）之差，也都为零。
:::

为什么重要：它们给出了两个必要条件，用来认出「不可能」。

- 设一个场的各分量有连续的:term[偏导数]{id="math.vector-calculus.partial-derivative"}。它要是:term[梯度场]{id="math.vector-calculus.gradient-field"}（gradient field），就一定是:term[无旋场]{id="math.vector-calculus.irrotational-field"}（irrotational field）。所以只要有一点旋度不为零，它就不是梯度场。
- 设$\vb G$的各分量有连续的二阶偏导数，它的旋度就一定是:term[无散场]{id="math.vector-calculus.divergence-free-field"}（divergence-free field）。所以一个场只要有一点散度不为零，就不是这样的$\vb G$的旋度。

开头的第一张图就是这样露馅的。$(y,2x)$的平面旋度是${\pdv{}x(2x)-\pdv{}y(y)=2-1=1}$，不为零，它不可能是坡度图。第二张图的平面旋度是${2x-2x=0}$，通过了检查。它也确实是真的：$x^2y$的梯度就是$(2xy,x^2)$。

记法上，它们像向量的${\vb v\times\vb v=\vb 0}$和${\vb v\cdot(\vb v\times\vb w)=0}$：把$\nabla$当成一个向量，自己和自己的叉积（cross product）为零。这只帮助记忆，真正的理由是求偏导数可以交换次序。

边界情况：通过了检查，不等于就是真的。$\frac{(-y,x)}{x^2+y^2}$在原点以外是无旋场，却不是梯度场。什么时候能反推，要看区域的形状，以后在[保守场与路径无关](lesson:math.vector-calculus.conservative-fields)里讲。

### 拉普拉斯算子

::anchor{id="def-laplacian"}
函数$f$的:term[梯度]{id="math.vector-calculus.gradient"}的:term[散度]{id="math.vector-calculus.divergence"}${\divg(\nabla f)=\pdv{^2f}{x^2}+\pdv{^2f}{y^2}+\pdv{^2f}{z^2}}$记作$\lap f$，$\lap$叫作:term[拉普拉斯算子]{id="math.vector-calculus.laplacian"}（Laplacian）。平面上${\lap f=f_{xx}+f_{yy}}$。对:term[向量场]{id="math.vector-calculus.vector-field"}，$\lap\vb F$指对每个分量求拉普拉斯算子。

读法：沿每条坐标轴各求一次二阶导数，再加起来。它把各个方向的弯曲合成一个数。

为什么这样定义：$\lap f$量的是$f$在一点和它周围的平均值差多少。设$f$有:term[连续]{id="math.vector-calculus.continuous"}的:term[二阶偏导数]{id="math.vector-calculus.second-partial-derivative"}。平面上以$\vb p$为圆心、$r$为半径画一个小圆，圆上$f$的平均值约是

$$
f(\vb p)+\frac{r^2}4\lap f(\vb p),
$$

证明见第 5 题。空间里换成小球面上的平均值，系数换成$\frac{r^2}6$，道理一样。

所以圆很小的时候，${\lap f(\vb p)>0}$说明圆心的值比圆上的平均值小，${\lap f(\vb p)<0}$说明圆心的值比平均值大。这就回答了雾里的问题：量出$f_{xx}$和$f_{yy}$，看它们的和是正是负。和正好是零时，单凭它看不出来。

边界情况：它比的只是平均值。${\lap f<0}$的地方不一定是山顶。例如${f=x^2-3y^2}$，在原点${\lap f=2-6=-4}$。站在原点，沿$x$方向走却是上坡，只是沿$y$方向降得更厉害，平均下来周围比脚下低。

::anchor{id="def-harmonic"}
在一个区域里有连续的二阶偏导数、处处满足${\lap f=0}$的函数，叫作这个区域里的:term[调和函数]{id="math.vector-calculus.harmonic-function"}（harmonic function）。它在每一点都等于周围的平均值，没有比周围都低的坑，也没有比周围都高的包。

读法：「周围的平均值」指圆周上的平均值，圆心就是这一点，空间里换成球面。这个圆连同内部都要在区域里。例如$x^2-y^2$，它沿$x$方向向上弯，沿$y$方向向下弯，两者正好抵消。

上面的近似式只说明，圆很小时两者差得极少。严格相等是一条定理，这里不证，以后在[拉普拉斯方程与调和函数](lesson:math.pde.laplace-equation#thm-mean-value)里证。

### 乘积的求导法则

::anchor{id="thm-product-rules"}
**乘积法则**　设$f$、$g$是函数，$\vb F$、$\vb G$是:term[向量场]{id="math.vector-calculus.vector-field"}，都有:term[连续]{id="math.vector-calculus.continuous"}的:term[偏导数]{id="math.vector-calculus.partial-derivative"}，则${\nabla(fg)=f\nabla g+g\nabla f}$，${\divg(f\vb F)=f\,\divg\vb F+\nabla f\cdot\vb F}$，${\curl(f\vb F)=f\,\curl\vb F+\nabla f\times\vb F}$，${\divg(\vb F\times\vb G)=\vb G\cdot(\curl\vb F)-\vb F\cdot(\curl\vb G)}$。

读法：每一条都是「两个因子轮流求导」。$\nabla$先作用在第一个因子上，再作用在第二个上，两次的结果加起来。

:::proof
**证明思路**：按分量写开，每个乘积用一元的乘积求导法则。例如$\divg(f\vb F)$的第一项是${\pdv{}x(fP)=fP_x+f_xP}$。三项加起来，前一部分是$f\,\divg\vb F$，后一部分是$\nabla f\cdot\vb F$。

最后一条，把$\vb F\times\vb G$的三个分量写出来求:term[散度]{id="math.vector-calculus.divergence"}，得到十二项。按导数落在$\vb F$上还是$\vb G$上，分成两组。第 4 题可以用来验算。
:::

最后一条的负号从哪里来：导数落在后一个因子上时，要让$\nabla$挨着$\vb G$。先把叉积写成$-\vb G\times\vb F$，再求散度。叉积交换次序要变号，就多出一个负号。点积（dot product）交换次序不变号，所以第二条里没有负号。

## 几何图像

![三幅等值线图并排，都以原点为中心、画到 ±2.2，灰色细线是函数的等值线，蓝色虚线是以原点为圆心、半径 1.2 的圆，原点处画着一个圆点。左图 f = x² + y²，等值线是同心圆，最外一圈标着 3.5；中图 f = x² − y²，等值线是双曲线；右图 f = −x² − y²，等值线也是同心圆，最外一圈标着 −3.5。每幅图下面两行字，分别是：f = x² + y²，∇²f = 4，圆上平均比圆心大；f = x² − y²，∇²f = 0，圆上平均等于圆心；f = −x² − y²，∇²f = −4，圆上平均比圆心小。](laplacian.svg)

三个函数在原点的值都是$0$。蓝色圆的半径是${r=1.2}$。从左到右，圆上的平均值依次是$1.44$、$0$、$-1.44$。它们正好都等于$\frac{r^2}4\lap f$。

:term[拉普拉斯算子]{id="math.vector-calculus.laplacian"}比较的就是「周围的平均」和「中心」。

## 例题

### 例 1　验算恒等式

${f=x^2y+yz^3}$。求$\nabla f$和$\lap f$，并验算${\curl(\nabla f)=\vb 0}$。

**为什么想到这么做**：按定义逐个求:term[偏导数]{id="math.vector-calculus.partial-derivative"}。验算:term[旋度]{id="math.vector-calculus.curl"}时，每个分量都应当是同一对:term[混合偏导数]{id="math.vector-calculus.mixed-partial-derivative"}相减。

**推导**：梯度是${\nabla f=(2xy,\ x^2+z^3,\ 3yz^2)}$。再求它的:term[散度]{id="math.vector-calculus.divergence"}，

$$
\lap f=\pdv{}x(2xy)+\pdv{}y(x^2+z^3)+\pdv{}z(3yz^2)=2y+0+6yz .
$$

梯度的旋度，三个分量依次是

$$
\begin{aligned}
\pdv{}y(3yz^2)-\pdv{}z(x^2+z^3)&=3z^2-3z^2=0,\\
\pdv{}z(2xy)-\pdv{}x(3yz^2)&=0-0=0,\\
\pdv{}x(x^2+z^3)-\pdv{}y(2xy)&=2x-2x=0 .
\end{aligned}
$$

同一个$\nabla f$，求旋度时两两抵消，求散度时却不抵消。$\lap f$的值各处不同。在$(0,1,0)$处它是$2$，那里$f$的值比近旁小球面上的平均值小。在$(0,-1,0)$处它是$-2$，正好反过来。

### 例 2　$\frac1{|\vb r-\vb r'|}$的梯度

${\vb r'=(x',y',z')}$是一个固定的点，记${\vb R=\vb r-\vb r'}$，${R=|\vb R|}$。只看${R\ne0}$的地方，求三样：

- 对$\vb r$求导的$\nabla\frac1R$；
- 对$\vb r'$求导的$\nabla'\frac1R$；
- 对常向量$\vb J$，求$\curl\frac{\vb J}R$。

**为什么想到这么做**：$\frac1R$通过$R$依赖$x$。对$x$求导，可以用一元的链式法则（chain rule），另两个分量同理。求:term[旋度]{id="math.vector-calculus.curl"}时，把$\frac{\vb J}R$看成函数$\frac1R$乘:term[向量场]{id="math.vector-calculus.vector-field"}$\vb J$，套乘积法则。

**推导**：${R=\sqrt{(x-x')^2+(y-y')^2+(z-z')^2}}$，对$x$求导得${\pdv Rx=\frac{x-x'}R}$。所以

$$
\pdv{}x\frac1R=-\frac1{R^2}\cdot\frac{x-x'}R=-\frac{x-x'}{R^3} .
$$

三个分量合起来，${\nabla\frac1R=-\frac{\vb R}{R^3}}$。

对$x'$求导时，${\pdv R{x'}=-\frac{x-x'}R}$，只差一个负号。所以${\nabla'\frac1R=\frac{\vb R}{R^3}}$。

$\vb J$是常向量，${\curl\vb J=\vb 0}$。由乘积法则，

$$
\curl\frac{\vb J}R=\frac1R\curl\vb J+\nabla\frac1R\times\vb J=-\frac{\vb R\times\vb J}{R^3}=\frac{\vb J\times\vb R}{R^3} .
$$

$\nabla\frac1R$的长度是$\frac1{R^2}$，方向指着$\vb r'$。离那一点越近，$\frac1R$升得越快。电磁学里点电荷的电势、电流产生的磁场，算的都是这类式子。

## 常见误区

- 「$\lap f$就是$|\nabla f|^2$。」${\lap f=\divg(\nabla f)}$是:term[二阶偏导数]{id="math.vector-calculus.second-partial-derivative"}之和，$|\nabla f|^2$是:term[一阶偏导数]{id="math.vector-calculus.partial-derivative"}的平方和。例如${f=x^2}$时${\lap f=2}$，而${|\nabla f|^2=4x^2}$。
- 「$\curl(\curl\vb F)$也恒为零。」它等于${\nabla(\divg\vb F)-\lap\vb F}$（第 6 题），一般不为零。例如${\vb F=(y^2,0,0)}$时${\curl(\curl\vb F)=(-2,0,0)}$。
- 「:term[旋度]{id="math.vector-calculus.curl"}为零的场一定是:term[梯度场]{id="math.vector-calculus.gradient-field"}。」恒等式只说梯度场无旋。反过来要看区域，讲解里的$\frac{(-y,x)}{x^2+y^2}$就是反例。
- 「${\curl(f\vb F)=f\,\curl\vb F+\vb F\times\nabla f}$。」后一项的叉积次序反了，差一个负号。左边$\nabla$写在$\vb F$前面，右边的$\nabla f$也要写在前面。
