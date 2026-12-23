---
id: math.complex-analysis.complex-functions
title: |
  复变函数与映射
goal: |
  会把复变函数看成平面到平面的映射，画出$z^2$、$\frac{1}{z}$、$e^z$等函数怎样变形网格，并用$e^z$定义$\sin z$和$\cos z$。
prerequisites: [math.complex-analysis.complex-exponential, math.calculus.hyperbolic-functions]
minutes: 26
summary: |
  $w=f(z)$把$z$平面映到$w$平面；$\sin z=\frac{e^{iz}-e^{-iz}}{2i}$无界。
status: reviewed
---

## 这一节要回答的问题

没有哪个实数的余弦等于$2$，实数的余弦总在$-1$和$1$之间。可是自变量换成:term[复数]{id="math.complex-analysis.complex-number"}（complex number），${\cos z=2}$就有解，而且有无穷多个。余弦是从哪里跑出去的？

要看清这件事，先得会看:term[复变函数]{id="math.complex-analysis.complex-function"}（function of a complex variable）。实函数${y=f(x)}$可以画成平面上的一条曲线。复变函数${w=f(z)}$的自变量占一个平面，函数值又占一个平面，没法照样画。那该怎样看它？

## 讲解

### 复变函数

::anchor{id="def-complex-function"}
设$D$是:term[复数]{id="math.complex-analysis.complex-number"}组成的集合。如果对$D$里的每个$z$，都有唯一的复数$w$和它对应，就说${w=f(z)}$是定义在$D$上的:term[复变函数]{id="math.complex-analysis.complex-function"}。记${z=x+iy}$，${w=u+iv}$，则$u$、$v$都随$x$、$y$而定，${f(z)=u(x,y)+iv(x,y)}$。

读法：给一个点$z$，就得到另一个点$w$。一个复变函数，也就是一对二元实函数$u$和$v$。例如${f(z)=z^2}$，展开得${u=x^2-y^2}$，${v=2xy}$。

为什么这样定义：它和实函数的定义是一个样子，只是把数换成了复数。$f$把$z$平面上的点送到$w$平面上的点，是平面到平面的:term[映射]{id="math.logic-sets.map"}（map）。曲线画不出来，就换个办法看：在$z$平面上画一组线，比如方格网，看它们被送成什么样子。

边界情况：

- ${f(z)=\bar z}$也是复变函数，${u=x}$，${v=-y}$。它把平面关于:term[实轴]{id="math.complex-analysis.real-axis"}（real axis）翻过来。
- ${f(z)=|z|}$只取实数值，同样是复变函数。

### $z^2$和$\frac1z$

先看$z^2$。用:term[指数形式]{id="math.complex-analysis.exponential-form"}（exponential form）看最清楚：${z=re^{i\theta}}$时，${z^2=r^2e^{2i\theta}}$。:term[模]{id="math.complex-analysis.modulus"}（modulus）平方，:term[辐角]{id="math.complex-analysis.argument"}（argument）加倍。

- 第一象限映成上半平面。
- 上半平面映成整个平面去掉射线$[0,+\infty)$。

再看方格。设${c\ne0}$，竖线${x=c}$上的点是$c+it$。它映成$(c^2-t^2)+2ct\,i$，消去$t$，得

$$
u=c^2-\frac{v^2}{4c^2},
$$

是开口向左的抛物线。同样，横线${y=c}$映成开口向右的抛物线${u=\frac{v^2}{4c^2}-c^2}$。

边界情况：$c$是$0$时，抛物线压扁成射线。例如:term[虚轴]{id="math.complex-analysis.imaginary-axis"}（imaginary axis）上的点$it$映成$-t^2$。整条虚轴对折起来，落在:term[负实轴]{id="math.complex-analysis.real-axis"}和原点上。

再看$\frac1z$。${\frac1z=\frac1re^{-i\theta}}$，模取倒数，辐角变号。离原点近的点被送到远处，远的点被送到近处。$0$处没有定义。

仍设${c\ne0}$。竖线${x=c}$上的点$c+it$，映成$\frac{c-it}{c^2+t^2}$，所以

$$
u^2+v^2=\frac1{c^2+t^2}=\frac uc,
\qquad\text{即}\qquad
\Bigl(u-\frac1{2c}\Bigr)^2+v^2=\frac1{4c^2}.
$$

直线映成了过原点的圆，只是缺了原点这一点。不过原点的横线也是这样，只是圆心在虚轴上。过原点的两条坐标轴，去掉原点以后仍映成自己。

方格的直线变弯了，可横线的像和竖线的像（image）交成的角，看上去仍是直角，只有$z^2$在原点处例外。为什么会这样，[共形映射](lesson:math.complex-analysis.conformal-maps)一节会解释。

### $e^z$

:term[复指数函数]{id="math.complex-analysis.complex-exponential"}（complex exponential function）是${e^{x+iy}=e^xe^{iy}}$。:term[实部]{id="math.complex-analysis.real-part"}（real part）$x$决定像点的:term[模]{id="math.complex-analysis.modulus"}，:term[虚部]{id="math.complex-analysis.imaginary-part"}（imaginary part）$y$决定像点的:term[辐角]{id="math.complex-analysis.argument"}。

- 竖线${x=c}$映成圆${|w|=e^c}$。沿竖线每走$2\pi$，像点绕圆一圈。
- 横线${y=c}$映成从原点出发、辐角为$c$的射线，原点不在上面。

只看带形${\{z:-\pi<\Im z\le\pi\}}$。它里面的点，和$w$平面上除原点以外的点一一对应。${w\ne0}$时，$w$恰好是带形里$\ln|w|+i\Arg w$这一点的像。把带形上下平移$2\pi$的整数倍，映到的还是同一片，整个平面去掉原点。

### $\sin z$和$\cos z$

::anchor{id="def-complex-sin-cos"}
对:term[复数]{id="math.complex-analysis.complex-number"}$z$，规定${\cos z=\frac{e^{iz}+e^{-iz}}2}$，${\sin z=\frac{e^{iz}-e^{-iz}}{2i}}$。

读法：余弦、正弦都是两个复指数拼出来的，一个是$e^{iz}$，一个是$e^{-iz}$。

为什么这样定义：$z$是实数$x$时，由:term[欧拉公式]{id="math.complex-analysis.euler-formula"}（Euler's formula），${e^{\pm ix}=\cos x\pm i\sin x}$。两式相加、相减，正得到上面两个式子。所以对实数，它们就是原来的余弦、正弦。并且对一切复数$z$，都有${e^{iz}=\cos z+i\sin z}$。

加法公式也照样成立，因为它是指数法则的推论。把定义代进去展开，

$$
\begin{aligned}
&\sin z\cos w+\cos z\sin w\\
&=\frac{(e^{iz}-e^{-iz})(e^{iw}+e^{-iw})+(e^{iz}+e^{-iz})(e^{iw}-e^{-iw})}{4i}\\
&=\frac{e^{i(z+w)}-e^{-i(z+w)}}{2i},
\end{aligned}
$$

正是$\sin(z+w)$。下面几条也可以这样展开验证：

- ${\sin^2z+\cos^2z=1}$。
- ${\cos(z+w)=\cos z\cos w-\sin z\sin w}$。
- $\sin z$、$\cos z$都以$2\pi$为周期。

边界情况：这几条等式照旧，不等式却不一定。${\sin^2z+\cos^2z=1}$推不出${|\sin z|\le1}$，因为复数的平方不一定是非负实数。

::anchor{id="thm-sin-modulus"}
**定理**　设${z=x+iy}$，$x$、$y$是实数，则${\cos(iy)=\cosh y}$，${\sin(iy)=i\sinh y}$，${\sin z=\sin x\cosh y+i\cos x\sinh y}$，并且${|\sin z|^2=\sin^2x+\sinh^2y}$。

读法：横着走，$x$管振荡，和实数的正弦一样。竖着走，$y$管增长，像指数那样越长越快。

:::proof
**证明**：由定义，${\cos(iy)=\frac{e^{-y}+e^y}2=\cosh y}$。又

$$
\sin(iy)=\frac{e^{-y}-e^y}{2i}=i\,\frac{e^y-e^{-y}}2=i\sinh y .
$$

用加法公式，${\sin(x+iy)=\sin x\cos(iy)+\cos x\sin(iy)}$，代入即得第三式。它的:term[实部]{id="math.complex-analysis.real-part"}、:term[虚部]{id="math.complex-analysis.imaginary-part"}分别平方，相加得

$$
|\sin z|^2=\sin^2x\cosh^2y+\cos^2x\sinh^2y .
$$

代入${\cosh^2y=1+\sinh^2y}$，再用${\sin^2x+\cos^2x=1}$，得第四式。
:::

为什么有用：由第四式，$|\sin z|$不小于$|\sinh y|$。沿:term[虚轴]{id="math.complex-analysis.imaginary-axis"}走，${|\sin(iy)|=|\sinh y|}$，随$|y|$无限增大。所以在复数里$\sin z$无界，和实数里截然不同。

零点却没有变多。由第四式，${\sin z=0}$当且仅当${\sin x=0}$并且${\sinh y=0}$。这样的点只有$k\pi$（$k$是整数），全在:term[实轴]{id="math.complex-analysis.real-axis"}上。

前两式还说明，双曲函数（hyperbolic functions）就是虚变量的三角函数，至多差一个因子$i$。

边界情况：在实轴上${y=0}$，第三式就退回实数的$\sin x$，绝对值重新不超过$1$。

## 几何图像

![三行图，每行左边是 z 平面上的网格线，右边是它们在 w 平面上的像，中间的箭头上写着映射。第一行 w = z²：第一象限里的蓝色竖线、绿色横线，变成两族开口相反、互相垂直相交的抛物线。第二行 w = 1/z：不过原点的蓝色竖线、绿色横线，变成在原点和坐标轴相切的蓝色圆、绿色圆。第三行 w = e 的 z 次方：三条蓝色竖线变成三个同心圆，八条绿色横线变成从原点出发的八条射线。](maps.svg)

每行左边是$z$平面上的一组网格线，蓝色的是竖线，绿色的是横线。右边是它们在$w$平面上的像，颜色对应。左边的线只画了有限长的一段，所以后两行的圆弧和射线，在原点附近是断开的。

- $z^2$把第一象限的方格变成两族抛物线。
- $\frac1z$把不过原点的直线变成过原点的圆。
- :term[复指数函数]{id="math.complex-analysis.complex-exponential"}$e^z$把竖线变成圆，把横线变成射线。

三行里，蓝线的像和绿线的像都交成直角，和左边的方格一样。以后会看到，这是因为这几个函数都能求导，并且导数在这些交点处都不为$0$。

## 例题

### 例 1　$e^z$把带形映成什么

求$e^z$把带形${\{z:0<\Im z<\pi\}}$映成的集合。

**为什么想到这么做**：$e^z$的:term[模]{id="math.complex-analysis.modulus"}由$z$的:term[实部]{id="math.complex-analysis.real-part"}决定，:term[辐角]{id="math.complex-analysis.argument"}由$z$的:term[虚部]{id="math.complex-analysis.imaginary-part"}决定。带形里实部任意，虚部在$0$和$\pi$之间，两样可以分开看。

**推导**：带形里的点$x+iy$映成$e^xe^{iy}$。模是正数，辐角在$0$和$\pi$之间，所以像落在上半平面${\{w:\Im w>0\}}$里。

反过来，上半平面里的$w$可以写成$|w|e^{i\theta}$，${0<\theta<\pi}$。它是带形里$\ln|w|+i\theta$这一点的像，而且只来自这一点。

所以$e^z$把这个带形一一地映成整个上半平面。一条宽只有$\pi$的带子，铺满了半个平面。带子越往左，像离原点越近，全挤在原点周围。越往右，像铺得越开、越远。

### 例 2　解$\cos z=2$

求所有满足${\cos z=2}$的:term[复数]{id="math.complex-analysis.complex-number"}$z$。

**为什么想到这么做**：$\cos z$是用$e^{iz}$和它的倒数定义的。把$e^{iz}$当成未知数，就得到一个二次方程。

**推导**：记${t=e^{iz}}$，方程变成${\frac{t+t^{-1}}2=2}$，即${t^2-4t+1=0}$。解得${t=2\pm\sqrt3}$，两个都是正数。

再由$t$求$z$。设$a$是正数，${e^{iz}=a}$就是${e^{iz-\ln a}=1}$。由[指数法则](lesson:math.complex-analysis.complex-exponential#thm-exp-addition)那条定理，${iz=\ln a+2k\pi i}$，$k$是整数，所以${z=2k\pi-i\ln a}$。

因为${(2+\sqrt3)(2-\sqrt3)=1}$，两个$t$的对数互为相反数。所以

$$
z=2k\pi\pm i\ln(2+\sqrt3)\approx2k\pi\pm1.317i.
$$

这就回答了开头的问题。最简单的一对解约是$\pm1.317i$，在:term[虚轴]{id="math.complex-analysis.imaginary-axis"}上，那里${\cos(iy)=\cosh y}$。从原点往上走，余弦从$1$开始一直增大，在$1.317i$附近经过$2$。它是从竖直方向跑出去的，只沿:term[实轴]{id="math.complex-analysis.real-axis"}走，永远看不到。

## 常见误区

- 「${|\sin z|\le1}$。」对实数成立，对:term[复数]{id="math.complex-analysis.complex-number"}不一定。$|\sin(iy)|$就是$|\sinh y|$，可以任意大，例如${|\sin3i|=\sinh3\approx10.02}$。
- 「$e^z$把直线映成直线。」竖线映成圆，横线映成从原点出发的射线（不含原点），斜线映成绕着原点转的螺线。
- 「$\sin z$的值变多了，零点也会变多。」零点仍只有$k\pi$，$k$是整数。
