---
id: math.calculus-of-variations.functionals
title: |
  泛函与变分问题
goal: |
  会把最短路径、最速降线等问题写成求泛函极值的形式。
prerequisites: [math.calculus.arc-length, math.vector-calculus.partial-derivatives, math.calculus.improper-unbounded]
minutes: 37
summary: |
  把函数对应到数的规则叫泛函，求它的极值是变分问题。
status: reviewed
---

## 这一节要回答的问题

一颗小球从$A$由静止出发，沿光滑的轨道滑到$B$。$B$比$A$低一些，但不在正下方。轨道做成直的，路程最短。它是不是也最快？

1696 年，约翰·伯努利（Johann Bernoulli）把找最快的轨道当作挑战题，公开征解。这里要挑的不是一个数，而是整条曲线，也就是整个函数。怎样把它写成数学问题？「最好」又该怎样理解？

## 讲解

### 三个例子

**曲线的长度**。平面上有两点$A=(a,y_a)$和$B=(b,y_b)$，${a<b}$。连接它们的曲线写成${y=y(x)}$。由弧长（arc length）公式，它的长度是

$$
L[y]=\int_a^b\sqrt{1+y'^2}\,\dd x .
$$

每条这样的曲线对应一个数$L[y]$。问题是找出使它最小的那一条。

**最快的轨道**。取$A$为原点，$y$轴竖直向下。终点是$B=(b,h)$，$b$、$h$都是正数。

小球由静止沿轨道${y=y(x)}$无摩擦地滑下，下降高度$y$时速率是${v=\sqrt{2gy}}$。这是机械能守恒（conservation of mechanical energy）的结论，见[势能与机械能守恒](lesson:physics.newtonian-mechanics.potential-energy)。

走过一小段弧长${\dd s=\sqrt{1+y'^2}\,\dd x}$，要用时间$\frac{\dd s}v$。所以总时间是

$$
T[y]=\frac{1}{\sqrt{2g}}\int_0^b\sqrt{\frac{1+y'^2}{y}}\,\dd x .
$$

起点处${y=0}$，被积函数没有上界，这是一个反常积分（improper integral）。对直线轨道，被积函数在${x\to0}$时像$\frac1{\sqrt x}$那样增大，积分仍是有限的。也有积分发散的轨道，见第 5 题。

::anchor{id="def-brachistochrone"}
从$A$到$B$的轨道里，使$T[y]$最小的曲线叫作:term[最速降线]{id="math.calculus-of-variations.brachistochrone"}（brachistochrone），这个词在希腊文里是「最短时间」的意思。

读法：不问哪条路最短，只问沿哪条路最先到。

为什么值得单独起名：约翰·伯努利公开征解以后，牛顿（Isaac Newton）、莱布尼茨（Gottfried Leibniz）等人都给出了解答。变分法就是从这类问题发展起来的。

边界情况：$B$在$A$正下方时，最速降线就是竖直的线段，也是最短的路。只要$B$不在正下方，最快的轨道就不是直线。

**旋转曲面的面积**。两个半径都是$R$的圆环套在同一根轴上，相距$2a$，中间张着一层肥皂膜（soap film）。

把轴取作$x$轴，圆环放在${x=\pm a}$处。设肥皂膜是曲线${y=y(x)}$绕$x$轴转出来的旋转曲面（surface of revolution），曲线上处处${y>0}$。它的面积是

$$
A[y]=2\pi\int_{-a}^{a}y\sqrt{1+y'^2}\,\dd x ,\qquad y(\pm a)=R .
$$

:term[表面张力]{id="physics.continuum-mechanics.surface-tension"}（surface tension）让肥皂膜收缩。不计重力，它会停在面积比附近的形状都小的形状上。

### 泛函

::anchor{id="def-functional"}
如果某一类函数里的每个函数$y$都对应一个确定的实数$J[y]$，这个对应关系叫作:term[泛函]{id="math.calculus-of-variations.functional"}（functional）。

读法：普通的函数是给一个数，得一个数。泛函是给一整条曲线，得一个数。方括号提醒我们，自变量是整个函数，不是某一点的值。

上面的$L[y]$、$A[y]$都是泛函。$T[y]$也是，不过要先把积分发散的轨道排除，那些轨道没有对应的实数。

这个领域主要研究积分型的泛函

$$
J[y]=\int_a^bF(x,y,y')\,\dd x .
$$

$F(x,y,p)$是三个变量的函数，积分时第二、第三个变量换成$y(x)$和$y'(x)$。例如曲线的长度对应${F=\sqrt{1+p^2}}$，旋转曲面的面积对应${F=2\pi y\sqrt{1+p^2}}$。

以后要用到$F$对这三个变量的偏导数（partial derivative），所以总假定它们连续。滑下的时间对应的$F$只在${y>0}$时有定义，这个假定就只管${y>0}$的范围。

为什么这样定义：要比较的是整条曲线，衡量好坏的却是一个数。所以需要把函数对应到数的规则。长度、时间、面积都是一小段一小段加起来的，所以写成积分。每一小段的贡献只看那里的位置和斜率，所以被积函数只含$x$、$y$和$y'$。

边界情况：

- ${y\mapsto y(\frac12)}$、${y\mapsto\max_{[0,1]}|y|}$也是泛函，只是不是积分型的。
- 求导${y\mapsto y'}$把一个函数变成另一个函数。结果不是一个数，所以它不是泛函。

### 容许函数与变分问题

::anchor{id="def-admissible-function"}
在$[a,b]$上有连续导数、满足端点条件${y(a)=y_a}$、${y(b)=y_b}$的函数，叫作这个问题的:term[容许函数]{id="math.calculus-of-variations.admissible-function"}（admissible function）。

读法：容许函数就是有资格参加比较的函数。具体的问题还可以加别的要求，例如肥皂膜要处处${y>0}$，轨道在起点以外要${y>0}$。

为什么这样定义：被积函数里有$y'$，导数连续，积分才好处理。端点是问题给定的，只在连接同样两点的曲线之间比较。

边界情况：从$(-1,0)$到$(1,0)$的上半圆${y=\sqrt{1-x^2}}$长度有限，却不是容许函数，因为它在两端的切线是竖直的，那里没有导数。容许函数的范围是我们选的，怎样选才合适，第 8 题再谈。

::anchor{id="def-variational-problem"}
在容许函数里找使:term[泛函]{id="math.calculus-of-variations.functional"}$J$取最小值（或最大值）的函数，叫作:term[变分问题]{id="math.calculus-of-variations.variational-problem"}（variational problem）。两个容许函数的远近用${d(y,\hat y)=\max_{[a,b]}|y-\hat y|+\max_{[a,b]}|y'-\hat y'|}$衡量。如果有${\delta>0}$，使所有满足${d(y,\hat y)<\delta}$的容许函数$\hat y$都有${J[\hat y]\ge J[y]}$，就说$J$在$y$处取局部极小值（local minimum）。把不等号反过来，就是局部极大值（local maximum）。

读法：变分问题是在许多曲线里挑最好的一条。局部极小只和附近的曲线比：把曲线稍稍动一点，$J$不会变小。「附近」是说高低和斜率都处处差得不多。

为什么距离里要算上导数：泛函依赖$y'$，只看函数值接近是不够的。例如在$[0,\pi]$上取${y_n=\frac1n\sin(n^2x)}$。它的函数值离$0$不超过$\frac1n$，和直线${y=0}$很接近。可它的导数是$n\cos(n^2x)$，起伏很大，曲线的长度随$n$趋于无穷。

边界情况：变分问题不一定有解。取$J[y]=\int_0^1y^2\,\dd x$，端点条件是${y(0)=0}$、${y(1)=1}$。$y$在$1$附近不为零，所以$J[y]$总是正的。而$x^n$给出的值是$\frac{1}{2n+1}$，可以任意接近$0$，所以最小值不存在。

### 化成一元函数的问题

怎样检验一个:term[容许函数]{id="math.calculus-of-variations.admissible-function"}$y$是不是局部极小？再取一个函数$\eta$，它在$[a,b]$上有连续导数，两端为零。

这样${y+\varepsilon\eta}$满足同样的端点条件，对每个实数$\varepsilon$都是容许函数。问题还要求曲线上处处${y>0}$时，$|\varepsilon|$要取得足够小。令

$$
\Phi(\varepsilon)=J[y+\varepsilon\eta] .
$$

读法：$\eta$管往哪边推，$\varepsilon$管推多少。这样$\Phi$就是一个普通的一元函数。而且

$$
d(y+\varepsilon\eta,\,y)=|\varepsilon|\bigl(\max_{[a,b]}|\eta|+\max_{[a,b]}|\eta'|\bigr) ,
$$

${\varepsilon\to0}$时它趋于零，推得越少，离$y$越近。

如果$y$是局部极小，$\Phi$就在${\varepsilon=0}$处取局部极小值。$\Phi$在那里可导时，由费马定理（Fermat's theorem），${\Phi'(0)=0}$。反过来，只要找到一个$\eta$使${\Phi'(0)\ne0}$，$y$就不是局部极小。

$\Phi'(0)$怎样用$F$的偏导数算出来？它对所有$\eta$都为零，又能推出什么？这是[第一变分与欧拉-拉格朗日方程](lesson:math.calculus-of-variations.euler-lagrange)的内容。

## 几何图像

![四条从 A 到 B 的轨道和小球滑下用的时间](four-tracks.svg)

四条轨道都从$A=(0,0)$连到$B=(\pi,2)$，单位是 m，$y$轴向下。时间是按$T[y]$数值积分得到的。

现在回答开头的问题：直线最短，在这四条里却最慢。另外三条在起点处陡一些，小球一开始就获得较大的速率。它们的路程长，总时间反而少。

绿色的摆线（cycloid）最快。[贝尔特拉米恒等式与最速降线](lesson:math.calculus-of-variations.beltrami-identity)里，由方程解出来的:term[最速降线]{id="math.calculus-of-variations.brachistochrone"}正是它。

## 例题

### 例 1　圆柱面不是面积最小的

两个半径为$R$的圆环相距$2a$，套在同一根轴上。连接它们的圆柱面（cylinder）对应常函数${y=R}$。证明它不是$A[y]$的局部极小。

**为什么想到这么做**：肥皂膜要是圆柱面，把中间往里收一点，应该能省面积。所以取一个两端为零、中间为负的$\eta$。再看$\varepsilon$稍大于零时，${\Phi(\varepsilon)=A[R+\varepsilon\eta]}$是不是比$\Phi(0)$小。

**推导**：取${\eta=x^2-a^2}$，它在${x=\pm a}$处为零，在两环之间为负。设$\varepsilon$是很小的正数，使${R+\varepsilon\eta>0}$。${t\ge0}$时${\sqrt{1+t}\le1+\frac t2}$，两边平方就看得出来。所以

$$
\Phi(\varepsilon)\le2\pi\int_{-a}^{a}(R+\varepsilon\eta)\,\dd x+\pi\varepsilon^2\int_{-a}^{a}(R+\varepsilon\eta)\,\eta'^2\,\dd x .
$$

前一项里$\int_{-a}^a\eta\,\dd x=-\frac{4a^3}3$。后一项里${R+\varepsilon\eta\le R}$，而$\int_{-a}^a\eta'^2\,\dd x=\frac{8a^3}3$。又${\Phi(0)=4\pi aR}$，于是

$$
\Phi(\varepsilon)\le\Phi(0)-\frac{8\pi a^3}3\,\varepsilon\,(1-R\varepsilon) .
$$

${0<\varepsilon<\frac1R}$时，右边比$\Phi(0)$小。往里收一点，面积确实变小了。圆柱面不是局部极小，肥皂膜不会停在这个形状上。它真正的形状在[贝尔特拉米恒等式与最速降线](lesson:math.calculus-of-variations.beltrami-identity)里求。

### 例 2　直线是最短的

证明：连接$A=(a,y_a)$、$B=(b,y_b)$的:term[容许函数]{id="math.calculus-of-variations.admissible-function"}中，直线的长度最小，而且只有直线取到这个最小值。

**为什么想到这么做**：有些:term[变分问题]{id="math.calculus-of-variations.variational-problem"}不必求导，直接用不等式就能比较。设法给$\sqrt{1+y'^2}$找一个下界，让它是$y'$的一次式。积分以后就只剩端点的值，而端点对所有容许函数都一样。

**推导**：记直线的斜率是${m=\frac{y_b-y_a}{b-a}}$。对任意实数$p$，

$$
(1+p^2)(1+m^2)-(1+mp)^2=(p-m)^2\ge0 ,
$$

所以

$$
\sqrt{1+p^2}\ge\frac{1+mp}{\sqrt{1+m^2}} ,
$$

等号只在${p=m}$时成立。把$p$换成$y'(x)$再积分。这里$\int_a^by'\,\dd x=y_b-y_a=m(b-a)$，得

$$
L[y]\ge\frac{(b-a)+m^2(b-a)}{\sqrt{1+m^2}}=(b-a)\sqrt{1+m^2}=|AB| .
$$

等号要求处处${y'=m}$，即$y$是直线。

「两点之间直线最短」就这样证出来了。它比的是所有容许函数，不只是附近的，比「${\Phi'(0)=0}$」强得多。这里只管写成${y=y(x)}$的曲线，来回折的曲线不在其中。大多数问题找不到这样的不等式，还得走[第一变分与欧拉-拉格朗日方程](lesson:math.calculus-of-variations.euler-lagrange)的路。

## 常见误区

- 「$J[y]$是$x$的函数。」积分已经把$x$用掉了，$J[y]$是一个数，变的是整个函数$y$。
- 「两个函数的值处处很接近，:term[泛函]{id="math.calculus-of-variations.functional"}的值也就很接近。」泛函依赖导数时不一定。讲解里的$\frac1n\sin(n^2x)$离$0$越来越近，长度却越来越大。
- 「有下界的泛函一定取得到最小值。」讲解里的$\int_0^1y^2\,\dd x$能任意接近$0$，却取不到。
- 「找到一个$\eta$使${\Phi'(0)=0}$，$y$就是极小。」这只是一个方向上的必要条件，要对所有$\eta$都成立才行。即使都成立，也只说明$J$在$y$处取驻值（stationary value），不一定是极小。
