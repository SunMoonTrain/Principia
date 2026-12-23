---
id: math.calculus.implicit-differentiation
title: |
  隐函数与反函数的求导
goal: |
  会对隐函数方程两边求导，并求反三角函数等反函数的导数。
prerequisites: [math.calculus.chain-rule, math.calculus.elementary-derivatives]
minutes: 30
summary: |
  把$y$看成$x$的函数对方程求导；反函数在对应点的导数是倒数。
status: reviewed
---

## 这一节要回答的问题

1638 年，笛卡儿（René Descartes）听说费马（Pierre de Fermat）有求:term[切线]{id="math.calculus.tangent-line"}（tangent line）的办法，就拿一条曲线去考他。它的方程形如${x^3+y^3=6xy}$，今天叫笛卡儿叶形线（folium of Descartes）。求切线的斜率要用:term[导数]{id="math.calculus.derivative"}（derivative），可这个方程里$x$、$y$搅在一起，解出$y$很麻烦。不解出$y$，能不能直接求出斜率？

还有一件怪事。$\arctan x$是$\tan x$倒过来的函数，它的导数却是$\frac1{1+x^2}$，里面一个三角函数也没有。这是怎么来的？

## 讲解

### 隐函数

先看圆${x^2+y^2=25}$。${-5<x<5}$时，一个$x$对应上下两个$y$，所以圆整个不是一个函数的图像。可只看点$(3,4)$附近，曲线就是上半圆${y=\sqrt{25-x^2}}$的一段，这一段是函数的图像。

::anchor{id="def-implicit-function"}
设$(x_0,y_0)$满足关于$x$、$y$的方程。如果能取到含$x_0$的开区间$I$和含$y_0$的开区间$J$，对$I$里的每个$x$，方程在$J$里恰好有一个解$y$，就说这个方程在$(x_0,y_0)$附近确定了一个:term[隐函数]{id="math.calculus.implicit-function"}（implicit function）$y=y(x)$。写成$y=f(x)$形式的函数叫作显函数（explicit function）。

读法：站在曲线的这一点上，只看手边的一小块。如果这一小块里一个$x$只配一个$y$，它就是一个函数。

为什么这样定义：很多曲线由方程给出，整体上不是函数的图像，局部上却是。所以定义只看一点附近。它也没有要求写得出$y$的式子，写不出的例子见第 7 题。

边界情况：方程${y^2=x^2}$的图像是两条交叉的直线，${y=x}$和${y=-x}$。

- 在$(1,1)$附近，它确定了隐函数${y=x}$。
- 在原点附近，两个区间取得再小，里面总有$x$同时配两个$y$。所以在这里确定不了隐函数。

### 隐函数求导法

::anchor{id="def-implicit-differentiation"}
把$y$看成$x$的函数$y(x)$，方程两边同时对$x$求导，再解出$y'$，这种办法叫作隐函数求导法（implicit differentiation）。

读法：不必先解出$y$，只要记住$y$也随$x$变。照常求导，每对一个$y$求导，就要多乘一个$y'$。

以圆为例，逐项求导：

- $x^2$对$x$的:term[导数]{id="math.calculus.derivative"}是$2x$。
- $y^2$是$y(x)$的平方。由:term[链式法则]{id="math.calculus.chain-rule"}（chain rule），它对$x$的导数是$2y\,y'$。
- 右边的$25$是常数，导数是$0$。

合起来是

$$
2x+2yy'=0,\qquad y'=-\frac xy .
$$

在$(3,4)$处，斜率是$-\frac34$。直接对${y=\sqrt{25-x^2}}$求导，结果一样。

为什么可以这样做：把$y(x)$代回方程，等式对$x_0$附近的每个$x$都成立。两边是同一个函数，导数当然相等。结果里同时有$x$和$y$，所以算某一点的斜率，要代入这一点的两个坐标。

边界情况：这样做先假定了$y(x)$:term[可导]{id="math.calculus.differentiable"}（differentiable）。方程满足什么条件，就能确定一个可导的:term[隐函数]{id="math.calculus.implicit-function"}？这由多变量微积分的:term[隐函数定理]{id="math.vector-calculus.implicit-function-theorem"}（implicit function theorem）回答。这一节用这个办法求斜率的地方都满足它的条件，不再一一说明。

圆上${y=0}$的两点不在此列：$-\frac xy$的分母是零，没有意义。那里的:term[切线]{id="math.calculus.tangent-line"}是竖直的，没有斜率。

### 反函数的导数

$y=x^3$在$(2,8)$处的:term[切线]{id="math.calculus.tangent-line"}斜率是${3\cdot2^2=12}$。它的反函数（inverse function）是${y=\sqrt[3]x}$，两条曲线关于直线${y=x}$对称。和$(2,8)$对称的点是$(8,2)$，那里的切线斜率是$\frac1{12}$。

::anchor{id="thm-inverse-derivative"}
**定理（:term[反函数的求导法则]{id="math.calculus.inverse-function-rule"}，inverse function rule）**　设$f$在区间上:term[连续]{id="math.calculus.continuous"}（continuous）、严格单调，在$x_0$处:term[可导]{id="math.calculus.differentiable"}且$f'(x_0)\ne0$，则反函数$f^{-1}$在$y_0=f(x_0)$处可导，并且$(f^{-1})'(y_0)=\frac1{f'(x_0)}$。

读法：记${k=f'(x_0)}$。$x$变一点，$y$大约变它的$k$倍。倒过来，$y$变一点，$x$就大约变它的$\frac1k$。两个:term[导数]{id="math.calculus.derivative"}互为倒数，但要在对应的点上取：一个在$x_0$，一个在$y_0$。

道理：从图上看，图像关于${y=x}$翻过去，切线也跟着翻，斜率$k$变成$\frac1k$。

也可以用:term[差商]{id="math.calculus.difference-quotient"}（difference quotient）算。记${x=f^{-1}(y)}$。$f$严格单调，所以${y\ne y_0}$时${x\ne x_0}$，于是

$$
\frac{f^{-1}(y)-f^{-1}(y_0)}{y-y_0}=\frac{x-x_0}{f(x)-f(x_0)} .
$$

$f$在区间上连续，取到的值也连成一个区间（见[介值定理](lesson:math.calculus.closed-interval-properties#thm-intermediate-value)），反函数就定义在那里。严格单调的连续函数，反函数也连续（这里不证）。所以$y\to y_0$时$x\to x_0$，右边趋于$\frac1{f'(x_0)}$。

边界情况：

- ${f'(x_0)=0}$时，上面的差商是:term[无穷大]{id="math.calculus.infinity"}（infinity）。反函数在$y_0$处不可导，切线是竖直的。例如$x^3$在原点的切线是横轴，$\sqrt[3]x$在原点的切线就是纵轴，见[导数的定义](lesson:math.calculus.derivative#def-tangent)。
- $x_0$是区间的端点时，$y_0$也是端点，两边的导数都按单侧算。

拿已知的结果验证一下：$\ln x$是$e^x$的反函数。设${y_0=e^{x_0}}$。由定理，对数函数在$y_0$处的导数是${\frac1{e^{x_0}}=\frac1{y_0}}$。这和[初等函数的导数](lesson:math.calculus.elementary-derivatives#thm-log)里的$\frac1x$一致。

### 反三角函数

::anchor{id="def-inverse-trig"}
$\sin x$在$\bigl[-\frac\pi2,\frac\pi2\bigr]$上严格递增，取遍$[-1,1]$，它在这一段上的反函数叫作:term[反正弦函数]{id="math.calculus.arcsine"}（arcsine），记作$\arcsin x$，定义在$[-1,1]$上，值在$\bigl[-\frac\pi2,\frac\pi2\bigr]$里。$\cos x$在$[0,\pi]$上的反函数叫作:term[反余弦函数]{id="math.calculus.arccosine"}（arccosine），记作$\arccos x$，也定义在$[-1,1]$上。$\tan x$在$\bigl(-\frac\pi2,\frac\pi2\bigr)$上的反函数叫作:term[反正切函数]{id="math.calculus.arctangent"}（arctangent），记作$\arctan x$，定义在整条数轴上。它们统称:term[反三角函数]{id="math.calculus.inverse-trigonometric-functions"}（inverse trigonometric functions）。

读法：$\arcsin x$问的是，$\bigl[-\frac\pi2,\frac\pi2\bigr]$里哪个角的正弦等于$x$。例如${\arcsin\frac12=\frac\pi6}$。

为什么要先截一段：$\sin x$在整条数轴上不是一一对应的。正弦等于$\frac12$的角有无穷多个，倒过来就不知道该取哪一个。截出一段，让它在上面严格单调、又取遍所有的值，就有了反函数。为什么偏偏截这一段，见第 8 题。

边界情况：${\sin(\arcsin x)=x}$对$[-1,1]$里的$x$都成立。反过来，${\arcsin(\sin x)=x}$只在$\bigl[-\frac\pi2,\frac\pi2\bigr]$上成立。比如${\arcsin(\sin\pi)=\arcsin0=0}$，不是$\pi$。

现在求它们的导数。

设${-1<x<1}$，${y=\arcsin x}$。这就是说${x=\sin y}$，${-\frac\pi2<y<\frac\pi2}$。在这一段上${\cos y>0}$。由:term[反函数的求导法则]{id="math.calculus.inverse-function-rule"}，

$$
y'=\frac1{\cos y}=\frac1{\sqrt{1-\sin^2y}}=\frac1{\sqrt{1-x^2}} .
$$

另外两个也这样求：

- ${y=\arccos x}$时${x=\cos y}$，${0<y<\pi}$。这时${\sin y>0}$，所以${y'=-\frac1{\sin y}=-\frac1{\sqrt{1-x^2}}}$。
- ${y=\arctan x}$时${x=\tan y}$，所以${y'=\cos^2y=\frac1{1+\tan^2y}=\frac1{1+x^2}}$。

::anchor{id="thm-inverse-trig-derivatives"}
**定理（反三角函数的:term[导数]{id="math.calculus.derivative"}）**　$-1<x<1$时，$(\arcsin x)'=\frac1{\sqrt{1-x^2}}$，$(\arccos x)'=-\frac1{\sqrt{1-x^2}}$；对所有$x$，$(\arctan x)'=\frac1{1+x^2}$。

读法：这就是开头第二个问题的答案。正切的导数可以用正切自己写出来，$\tan y$的导数是$1+\tan^2y$。倒过来以后，$\tan y$就是$x$，三角函数便不见了。

## 几何图像

:::anim{component="function-plot"}
range: { x: [-2.5, 7.5], y: [-2, 4] }
functions:
  - expr: "exp(x)"
    label: |
      $y=e^x$
  - expr: "ln(x)"
    label: |
      $y=\ln x$
  - expr: "exp(a) + exp(a)*(x - a)"
    label: |
      $e^x$在$(a,e^a)$处的切线
  - expr: "a + exp(-a)*(x - exp(a))"
    label: |
      $\ln x$在$(e^a,a)$处的切线
  - expr: "x"
    label: |
      $y=x$
points:
  - { x: "a", y: "exp(a)" }
  - { x: "exp(a)", y: "a" }
sliders:
  - name: a
    min: -1.5
    max: 1.3
    step: 0.1
    default: 0.5
    label: |
      $a$
:::

蓝色的$e^x$和橙色的$\ln x$关于直线${y=x}$对称。两个圆点$(a,e^a)$、$(e^a,a)$也对称，过它们的两条切线也对称。绿色:term[切线]{id="math.calculus.tangent-line"}的斜率是$e^a$，紫色切线的斜率是$e^{-a}$，正好互为倒数。把$a$往大拖，绿色的变陡，紫色的就变平。

纵轴的范围取成横轴的$0.6$倍，画面上${y=x}$才是$45^\circ$，对称才看得出来。

## 例题

### 例 1　叶形线的切线

求笛卡儿叶形线${x^3+y^3=6xy}$在点$(3,3)$处的:term[切线]{id="math.calculus.tangent-line"}方程。

**为什么想到这么做**：接开头的问题。要解出$y$，得用三次方程的求根公式，式子又长又难求导。用隐函数求导法就不必解出$y$，把方程里的$y$都当作$y(x)$。

**推导**：左边的:term[导数]{id="math.calculus.derivative"}是$3x^2+3y^2y'$。右边由:term[乘积法则]{id="math.calculus.product-rule"}（product rule），是$6y+6xy'$。整理得

$$
y'(3y^2-6x)=6y-3x^2,\qquad y'=\frac{2y-x^2}{y^2-2x} .
$$

在$(3,3)$处，${y'=\frac{6-9}{9-6}=-1}$。切线是${y-3=-(x-3)}$，即${x+y=6}$。

没有解出$y$，斜率照样求出来了。这个数也合情理：方程里$x$、$y$对调不变，叶形线关于直线${y=x}$对称。$(3,3)$就在对称轴上，切线正好和对称轴垂直。

曲线上别的点，只要$y^2-2x$不为零，把坐标代进去就行。原点不行，那里分子、分母都是零，曲线在原点自己和自己交叉。

### 例 2　反正弦的切线

求曲线${y=\arcsin\frac x2}$在${x=1}$处的:term[切线]{id="math.calculus.tangent-line"}方程。

**为什么想到这么做**：外层是$\arcsin u$，里层是${u=\frac x2}$。所以用:term[反正弦]{id="math.calculus.arcsine"}的:term[导数]{id="math.calculus.derivative"}，配上:term[链式法则]{id="math.calculus.chain-rule"}。

**推导**：

$$
y'=\frac1{\sqrt{1-x^2/4}}\cdot\frac12=\frac1{\sqrt{4-x^2}} .
$$

${x=1}$时，${y'=\frac1{\sqrt3}}$，切点的纵坐标是${\arcsin\frac12=\frac\pi6}$。所以切线是${y=\frac\pi6+\frac{x-1}{\sqrt3}}$。

换成一架梯子来看。$2$米长的梯子斜靠在墙上，梯脚离墙$x$米，它和墙的夹角就是$\arcsin\frac x2$。梯脚离墙 1 米时，夹角是$30^\circ$。这时把梯脚再往外拉 1 厘米，夹角大约增加${\frac{0.01}{\sqrt3}\approx0.0058}$弧度，也就是约$0.33^\circ$。

## 常见误区

- 「$\arcsin x=\frac1{\sin x}$。」$\arcsin x$也写成$\sin^{-1}x$，那是反函数的记号，不是倒数。${\arcsin\frac12=\frac\pi6\approx0.52}$，而${\frac1{\sin(1/2)}\approx2.09}$。
- 「对${x^2+y^2=25}$两边求导，得${2x+2y=0}$。」$y$是$x$的函数。$y^2$的:term[导数]{id="math.calculus.derivative"}是$2yy'$，不是$2y$。
- 「$(f^{-1})'(x)=\frac1{f'(x)}$，在同一个$x$处取值。」要在对应的点取值。取${f(x)=x^3}$，它的反函数在 8 处的导数是${\frac1{f'(2)}=\frac1{12}}$，不是${\frac1{f'(8)}=\frac1{192}}$。
