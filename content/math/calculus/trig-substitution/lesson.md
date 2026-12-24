---
id: math.calculus.trig-substitution
title: |
  三角代换
goal: |
  会用三角代换处理含$\sqrt{a^2-x^2}$、$\sqrt{a^2+x^2}$、$\sqrt{x^2-a^2}$的积分。
prerequisites: [math.calculus.trig-integrals]
minutes: 16
summary: |
  按根号的样子令$x=a\sin t$、$a\tan t$或$\frac a{\cos t}$，用平方关系去掉根号。
status: reviewed
---

## 这一节要回答的问题

一张圆饼，平行地切三刀，切成四条一样宽的。边上的两条弯进去一大块，明显比中间的小。到底差多少？中间一条的面积是边上一条的几倍？

把圆心放在原点，半径记作$a$，上半圆就是${y=\sqrt{a^2-x^2}}$。要知道每一条的面积，得会积$\sqrt{a^2-x^2}$。它的:term[原函数]{id="math.calculus.antiderivative"}（antiderivative）是什么？$\frac1{\sqrt{x^2+1}}$、$\frac{\sqrt{x^2-4}}x$的呢？

麻烦在根号里是$x$的二次式。拿半圆来说，令整个根号为$t$，$x$自己又成了$\pm\sqrt{a^2-t^2}$，白换一场。三角函数之间有${1-\sin^2t=\cos^2t}$这样的平方关系，能不能借来开方？

## 讲解

### 三种代换

::anchor{id="def-trig-substitution"}
设$a>0$。:term[被积函数]{id="math.calculus.integrand"}（integrand）含$\sqrt{a^2-x^2}$时令$x=a\sin t$，$-\frac\pi2\le t\le\frac\pi2$；含$\sqrt{a^2+x^2}$时令$x=a\tan t$，$-\frac\pi2<t<\frac\pi2$；含$\sqrt{x^2-a^2}$、$x\ge a$时令$x=\frac a{\cos t}$，$0\le t<\frac\pi2$。这样的代换叫作:term[三角代换]{id="math.calculus.trig-substitution"}（trigonometric substitution）。

读法：借一个三角函数的平方关系，把根号里的二次式变成一个完整的平方，根号就开出来了。

为什么这样选：三个根号各靠一个平方关系。

- 由${1-\sin^2t=\cos^2t}$，${\sqrt{a^2-a^2\sin^2t}=a\cos t}$。
- 由${1+\tan^2t=\frac1{\cos^2t}}$，${\sqrt{a^2+a^2\tan^2t}=\frac a{\cos t}}$。
- 由${\frac1{\cos^2t}-1=\tan^2t}$，${\sqrt{\frac{a^2}{\cos^2t}-a^2}=a\tan t}$。

$t$的范围也不是随便定的。

- 在规定的范围里，$x$是$t$的严格单调函数，:term[导数]{id="math.calculus.derivative"}（derivative）也:term[连续]{id="math.calculus.continuous"}（continuous）。所以能用:term[第二类换元法]{id="math.calculus.substitution-second-kind"}（substitution of the second kind），最后换得回$x$。
- 前两种的范围里${\cos t\ge0}$，第三种的范围里${\tan t\ge0}$，开方时不用加绝对值。

边界情况：被积函数在端点可能没有定义，比如$\frac1{\sqrt{a^2-x^2}}$在${x=\pm a}$处。这时$t$的范围也去掉端点。$t$要是取在别的范围里，开方会不会出毛病，见第 7 题。

### 圆的面积

求$\int\sqrt{a^2-x^2}\,\dd x$。令${x=a\sin t}$，则${\dd x=a\cos t\,\dd t}$，根号变成$a\cos t$。再用[三角函数的积分](lesson:math.calculus.trig-integrals)里的降幂：

$$
\int\sqrt{a^2-x^2}\,\dd x=a^2\int\cos^2t\,\dd t=\frac{a^2}2\bigl(t+\sin t\cos t\bigr)+C.
$$

还要换回$x$。${\sin t=\frac xa}$，所以${t=\arcsin\frac xa}$，${\cos t=\frac{\sqrt{a^2-x^2}}a}$。代进去，

$$
\int\sqrt{a^2-x^2}\,\dd x=\frac{a^2}2\arcsin\frac xa+\frac x2\sqrt{a^2-x^2}+C.
$$

两项各有几何意义，见几何图像。从$-a$积到$a$，后一项在两端都是 0：

$$
\int_{-a}^a\sqrt{a^2-x^2}\,\dd x=\frac{a^2}2\Bigl(\frac\pi2+\frac\pi2\Bigr)=\frac{\pi a^2}2.
$$

这正是半圆的面积。

现在来切圆饼。三刀落在${x=-\frac a2}$、${x=0}$和${x=\frac a2}$处。先看中间靠右的一条，它的上半边是

$$
\int_0^{a/2}\sqrt{a^2-x^2}\,\dd x=\frac{a^2}2\cdot\frac\pi6+\frac a4\cdot\frac{\sqrt3}2a\approx0.4783a^2.
$$

上下两半合起来约是$0.957a^2$。右半张饼的面积是${\frac{\pi a^2}2\approx1.571a^2}$，剩给边上那一条的约是$0.614a^2$。所以中间一条约是边上一条的$1.56$倍。中间一条约占整张饼的三成，边上一条约占两成。

### 另外两种根号

先看$\sqrt{x^2+a^2}$。令${x=a\tan t}$，则${\dd x=\frac{a\,\dd t}{\cos^2t}}$，根号变成$\frac a{\cos t}$：

$$
\int\frac{\dd x}{\sqrt{x^2+a^2}}=\int\frac{\cos t}a\cdot\frac{a\,\dd t}{\cos^2t}=\int\frac{\dd t}{\cos t}.
$$

${|t|<\frac\pi2}$时，它的结果是

$$
\int\frac{\dd t}{\cos t}=\ln\frac{1+\sin t}{\cos t}+C.
$$

求导就能验证：

$$
\begin{aligned}
\bigl[\ln(1+\sin t)-\ln\cos t\bigr]'&=\frac{\cos t}{1+\sin t}+\frac{\sin t}{\cos t}\\
&=\frac{\cos^2t+\sin t+\sin^2t}{(1+\sin t)\cos t}=\frac1{\cos t}.
\end{aligned}
$$

再换回$x$：

$$
\frac{1+\sin t}{\cos t}=\frac1{\cos t}+\tan t=\frac{\sqrt{x^2+a^2}+x}a.
$$

取对数以后，分母$a$变成常数$-\ln a$，并进$C$。

第三种根号，${x>a}$时令${x=\frac a{\cos t}}$，${0<t<\frac\pi2}$。这时${\dd x=\frac{a\tan t}{\cos t}\,\dd t}$，根号是$a\tan t$。两个$a\tan t$约掉，剩下的也是$\int\frac{\dd t}{\cos t}$。

这一次$\frac1{\cos t}$就是$\frac xa$。$\tan t$是根号除以$a$。两个结果写在一起：

$$
\begin{aligned}
\int\frac{\dd x}{\sqrt{x^2+a^2}}&=\ln\Bigl(x+\sqrt{x^2+a^2}\Bigr)+C,\\
\int\frac{\dd x}{\sqrt{x^2-a^2}}&=\ln\Bigl(x+\sqrt{x^2-a^2}\Bigr)+C\quad(x>a).
\end{aligned}
$$

$\frac1{x^2+1}$积出来是反正切。给分母套上根号，积出来就成了对数。

为什么换回$x$总是做得到：可以画一个直角三角形来看，以${x=a\sin t}$、${0<x<a}$为例。让三角形的斜边是$a$，锐角$t$的对边是$x$。剩下的一条直角边正好是$\sqrt{a^2-x^2}$。别的三角函数都从边长读出来，比如${\tan t=\frac x{\sqrt{a^2-x^2}}}$。

${x<0}$时，这些式子照样成立。$x$变号，$t$跟着变号，正弦、正切也变号，余弦不变，两边对得上。另外两种代换也各有这样一个三角形，${x=\frac a{\cos t}}$的那一个见第 7 题。

边界情况：${x<-a}$时$\sqrt{x^2-a^2}$也有定义，上面的代换却管不到。因为${0\le t<\frac\pi2}$时，$\frac a{\cos t}$总是正的。这时$t$要换一个范围，也见第 7 题。

## 几何图像

![上半圆，圆心 O，左右端点标着 −a 和 a，顶上标着 a。圆上一点 P，横坐标 x。从 O 到 P 画半径，从 P 向横轴画竖线。纵轴和半径 OP 之间的扇形涂成绿色，写着扇形，圆心处标着角 t；O、垂足和 P 围成的直角三角形涂成蓝色，写着三角形。](sector-triangle.svg)

看上半圆${y=\sqrt{a^2-x^2}}$下面、从 0 到$x$的一块。半径$OP$把它分成两块。

- 绿色的扇形，圆心角是$t$，${\sin t=\frac xa}$。面积是${\frac12a^2t=\frac{a^2}2\arcsin\frac xa}$。
- 蓝色的直角三角形，两条直角边是$x$和$\sqrt{a^2-x^2}$。面积是$\frac x2\sqrt{a^2-x^2}$。

两块加起来，正是$\int_0^x\sqrt{a^2-s^2}\,\dd s$，也就是讲解里的那个:term[原函数]{id="math.calculus.antiderivative"}。:term[三角代换]{id="math.calculus.trig-substitution"}里的$t$不只是一个记号，它就是图上的这个圆心角。

## 例题

### 例 1　分母是二次式的平方

求$\int_0^1\frac{\dd x}{(x^2+1)^2}$。

**为什么想到这么做**：$\frac1{(x^2+1)^2}$是第四种:term[部分分式]{id="math.calculus.partial-fraction"}（partial fractions）。[有理函数的积分](lesson:math.calculus.partial-fractions)第 5 题用递推公式算过它。这里没有根号，可分母里有$x^2+1$，照样可以令${x=\tan t}$。由${1+\tan^2t=\frac1{\cos^2t}}$，分母变成一个幂，直接积。

**推导**：${\dd x=\frac{\dd t}{\cos^2t}}$。$x$从 0 走到 1 时，$t$从 0 走到$\frac\pi4$。所以

$$
\begin{aligned}
\int_0^1\frac{\dd x}{(x^2+1)^2}&=\int_0^{\pi/4}\cos^4t\cdot\frac{\dd t}{\cos^2t}=\int_0^{\pi/4}\cos^2t\,\dd t\\
&=\frac12\Bigl(t+\sin t\cos t\Bigr)\Big|_0^{\pi/4}=\frac\pi8+\frac14\approx0.643.
\end{aligned}
$$

和递推公式算出的一样，却只用了一次降幂。平方关系能去根号，也能把分母的次数降下来。

### 例 2　第三种根号

求$\int_2^4\frac{\sqrt{x^2-4}}x\,\dd x$。

**为什么想到这么做**：含$\sqrt{x^2-4}$，$x$从 2 走到 4，都满足${x\ge2}$。令${x=\frac2{\cos t}}$，${0\le t<\frac\pi2}$，根号变成$2\tan t$。${x=2}$对应${t=0}$。${x=4}$时${\cos t=\frac12}$，对应${t=\frac\pi3}$。

**推导**：${\dd x=\frac{2\sin t}{\cos^2t}\,\dd t}$，被积式化成

$$
\frac{2\tan t}{2/\cos t}\cdot\frac{2\sin t}{\cos^2t}\,\dd t=2\tan^2t\,\dd t.
$$

再用${\tan^2t=\frac1{\cos^2t}-1}$，

$$
\begin{aligned}
\int_2^4\frac{\sqrt{x^2-4}}x\,\dd x&=2\int_0^{\pi/3}\Bigl(\frac1{\cos^2t}-1\Bigr)\dd t\\
&=2\bigl(\tan t-t\bigr)\Big|_0^{\pi/3}=2\sqrt3-\frac{2\pi}3\approx1.370.
\end{aligned}
$$

估一估大小：在$[2,4]$上，:term[被积函数]{id="math.calculus.integrand"}从 0 升到约$0.866$，区间长 2，积分在 0 和$1.732$之间，对得上。

## 常见误区

- 「${x=a\sin t}$时${\sqrt{a^2-x^2}=a\cos t}$，对哪个$t$都成立。」只有${\cos t\ge0}$时才成立。所以$t$要限制在$\bigl[-\frac\pi2,\frac\pi2\bigr]$上。这也保证了$x$和$t$一一对应。
- 「:term[不定积分]{id="math.calculus.indefinite-integral"}（indefinite integral）做完:term[三角代换]{id="math.calculus.trig-substitution"}，结果用$t$表示就行。」要换回$x$。$\int\sqrt{1-x^2}\,\dd x$写成$\frac12(t+\sin t\cos t)+C$还没完，要写成$\frac12\arcsin x+\frac x2\sqrt{1-x^2}+C$。
- 「看到根号就用三角代换。」$\int x\sqrt{x+1}\,\dd x$的根号里是一次式，令${t=\sqrt{x+1}}$，就成了多项式的积分。根号里是二次式时，也先看看有没有更省事的办法，见第 8 题。
