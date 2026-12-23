---
id: math.ode.existence-uniqueness
title: |
  解的存在唯一性
goal: |
  会叙述皮卡-林德勒夫定理，并用皮卡迭代和利普希茨条件理解它为什么成立、什么时候失效。
prerequisites: [math.ode.separable, math.analysis.uniform-limit-theorems, math.calculus.series]
minutes: 42
summary: |
  $f$连续、对$y$满足利普希茨条件时，初值问题在局部有唯一的解。
status: reviewed
---

## 这一节要回答的问题

一个点在数轴上运动，速度只由它此刻的位置$y$决定。起点也给定了。它以后在哪里，是不是就全定了？

先定一条规则：速度是$3y^{2/3}$，从原点出发。原点处速度是零，点可以一直不动。

可是${y=x^3}$也守着这条规则，这里$x$是时间。它的速度是$3x^2$，正好等于$3y^{2/3}$。同一条规则，同一个起点，走出了两种结果。

换一条规则：速度是$y^2$，从$1$出发。这时${y=\frac1{1-x}}$。时间还没到$1$，点就跑出了任何界限。

前面几节一直默认，:term[初值问题]{id="math.ode.initial-value-problem"}（initial value problem）有解，而且只有一个。要什么条件，才能放心地这样说？

## 讲解

### 化成积分方程

设$f$在包含$(x_0,y_0)$的区域上连续。再设$y$是:term[初值问题]{id="math.ode.initial-value-problem"}${y'=f(x,y)}$、${y(x_0)=y_0}$的解。这时$y'$连续，可以从$x_0$积到$x$。由微积分基本定理（fundamental theorem of calculus），

$$
y(x)=y_0+\int_{x_0}^{x}f(s,y(s))\dd s .
$$

读法：现在的位置，等于起点加上一路上速度的积累。

反过来，设连续函数$y$的图像在这个区域里，并且满足这个积分方程（integral equation）。右边的被积函数连续，所以右边可导，求导就回到${y'=f(x,y)}$。代入${x=x_0}$，又得到${y(x_0)=y_0}$。所以两者等价。

积分方程的好处是不含导数，只要求$y$连续，适合用极限来构造解。

### 利普希茨条件

开头的第一条规则${y'=3y^{2/3}}$，出问题的地方在${y=0}$附近。${f(y)=3y^{2/3}}$在那里陡得没有边，解可以从$0$「长」出来。下面的条件正好排除这种情况。

::anchor{id="def-lipschitz"}
如果有常数$L$，使区域$D$里任意两点$(x,y_1)$、$(x,y_2)$都满足$|f(x,y_1)-f(x,y_2)|\le L|y_1-y_2|$，就说$f$在$D$上对$y$满足:term[利普希茨条件]{id="math.ode.lipschitz-condition"}（Lipschitz condition），$L$叫作利普希茨常数（Lipschitz constant）。

读法：$x$取定，只让$y$变。$f$的改变量至多是$y$的改变量的$L$倍。

为什么这样定义：它限制$f$随$y$变化的快慢。两个解之间距离的变化率，至多是距离的$L$倍。两个已经重合的解，就不能在有限的时间里分开。确切的证明见第 5 题。

边界情况看两个函数：

- ${f(y)=3y^{2/3}}$在含有${y=0}$的区域上不满足。因为${\frac{|f(y)-f(0)|}{|y-0|}=3|y|^{-1/3}}$，$y\to0$时没有上界。
- ${f(y)=y^2}$在每个有界的矩形上都满足，在整个平面上却不满足。因为${|y_1^2-y_2^2|=|y_1+y_2|\,|y_1-y_2|}$，而$|y_1+y_2|$在整个平面上没有上界。

常用的是一个充分条件。把$x$当作常数，$f$对$y$求导，结果记作$f_y$。设$D$是矩形，$y$的范围可以不限。再设$f_y$在$D$上处处存在，并且${|f_y|\le L}$。

由微分中值定理（mean value theorem，见[微分中值定理](lesson:math.calculus.mean-value-theorem#thm-mean-value)），$y_1$和$y_2$之间有$\xi$，使

$$
|f(x,y_1)-f(x,y_2)|=|f_y(x,\xi)|\,|y_1-y_2|\le L|y_1-y_2| .
$$

$f$、$f_y$在有界闭矩形上连续时，$f_y$在那里有界，所以利普希茨条件总成立。这里用到：有界闭矩形上的连续函数有界。证法和[有界性定理与最值定理](lesson:math.analysis.extreme-value#thm-boundedness)一样，只是要用两次致密性定理（Bolzano–Weierstrass theorem）。

### 皮卡迭代

有了积分方程，就可以从一个粗糙的猜测出发，一遍遍改进它。

::anchor{id="def-picard-iteration"}
从常数函数$\varphi_0(x)\equiv y_0$出发，令$\varphi_{n+1}(x)=y_0+\int_{x_0}^{x}f(s,\varphi_n(s))\dd s$（各$\varphi_n$的图像都要在$f$有定义的范围里），依次得到的函数$\varphi_0,\varphi_1,\varphi_2,\dots$叫作:term[皮卡迭代]{id="math.ode.picard-iteration"}（Picard iteration）。

读法：把上一次的猜测代进积分方程的右边，算出来的就是下一次的猜测。

为什么这样定义：解代进右边，得到的还是它自己。也就是说，解在:term[映射]{id="math.logic-sets.map"}（map）${\varphi\mapsto y_0+\int_{x_0}^{x}f(s,\varphi(s))\dd s}$下不变。

把这个映射反复作用下去，就像在计算器上（弧度制）任意输入一个数，反复按$\cos$键。显示的数最后会停在方程${\cos x=x}$的根上。这里也期望迭代停在解上。

拿${y'=y}$、${y(0)=1}$试一试。${\varphi_1=1+x}$，${\varphi_2=1+x+\frac{x^2}{2}}$，一般地

$$
\varphi_n(x)=\sum_{k=0}^{n}\frac{x^k}{k!} .
$$

下面的定理只保证它们在$0$附近一致收敛（uniform convergence）到解$e^x$。这里其实更好。在有界区间${|x|\le a}$上，相邻两项之差$\frac{x^{n+1}}{(n+1)!}$的绝对值不超过$\frac{a^{n+1}}{(n+1)!}$。照定理的证明思路，它们在每个有界区间上都一致收敛到$e^x$。

这顺便说明了

$$
e^x=\sum_{k=0}^{\infty}\frac{x^k}{k!} .
$$

边界情况：$\varphi_n$的图像要是跑出了$f$有定义的范围，下一步就做不下去。下面的定理把区间取得足够短，就是为了防这个。

### 皮卡-林德勒夫定理

::anchor{id="thm-picard-lindelof"}
**:term[皮卡-林德勒夫定理]{id="math.ode.picard-lindelof-theorem"}（Picard–Lindelöf theorem）**　设$f$在矩形$R$（$|x-x_0|\le a$，$|y-y_0|\le b$）上连续，$|f|\le M$（$M>0$），并且对$y$满足:term[利普希茨条件]{id="math.ode.lipschitz-condition"}，常数为$L$。令$h=\min\bigl(a,\frac bM\bigr)$，则:term[初值问题]{id="math.ode.initial-value-problem"}$y'=f(x,y)$、$y(x_0)=y_0$在区间$[x_0-h,x_0+h]$上有解，并且只有一个；:term[皮卡迭代]{id="math.ode.picard-iteration"}在这个区间上一致收敛到它。

读法：$f$连续，随$y$又变化得不太陡，解就在起点附近存在，而且只有一个。

$h$里的两个数各管一边。$a$管的是$x$不出矩形。$\frac bM$管的是$y$不出矩形。速度至多是$M$，要走完$b$这么远，至少得用这么长的时间。

:::proof
**证明思路**：第一步，迭代不出界。若$\varphi_n$的图像留在$R$里，则在区间上

$$
|\varphi_{n+1}(x)-y_0|\le M|x-x_0|\le Mh\le b .
$$

所以每个$\varphi_n$都能代进$f$。$h$里的$\frac bM$就是为此取的。

第二步，迭代收敛。由利普希茨条件和归纳法（mathematical induction），

$$
|\varphi_{n+1}(x)-\varphi_n(x)|\le\frac{ML^n|x-x_0|^{n+1}}{(n+1)!}\le c_n,\qquad c_n=\frac{ML^nh^{n+1}}{(n+1)!} .
$$

由${c_{n+1}=\frac{Lh}{n+2}c_n}$，从${n\ge2Lh}$起，后一项至多是前一项的一半。所以$\sum c_n$的部分和（partial sum）单调增，又不超过前面几项加上一个几何级数（geometric series）。由单调有界原理（monotone convergence theorem），$\sum c_n$收敛。

再用:term[魏尔斯特拉斯判别法]{id="math.analysis.weierstrass-m-test"}（Weierstrass M-test，见[函数项级数](lesson:math.analysis.function-series#thm-weierstrass-m-test)）。由它，$\varphi_n$一致收敛到一个连续函数$\varphi$，图像也在$R$里。细节见第 6 题。

第三步，极限是解。由利普希茨条件，${|f(s,\varphi_n(s))-f(s,\varphi(s))|\le L|\varphi_n(s)-\varphi(s)|}$，所以$f(s,\varphi_n(s))$也一致收敛。一致收敛时[积分和极限可以交换](lesson:math.analysis.uniform-limit-theorems#thm-integral-interchange)。在迭代式两边取极限，$\varphi$满足积分方程。

第四步，解唯一。设$\psi$也是解，记${w=|\varphi-\psi|}$。两个积分方程相减，得$w(x)\le L\left|\int_{x_0}^{x}w(s)\dd s\right|$。由此可以推出${w\equiv0}$，见第 5 题。
:::

### 方程组与高阶方程

::anchor{id="thm-systems"}
**方程组与高阶方程**　设:term[向量值函数]{id="math.vector-calculus.vector-valued-function"}（vector-valued function）$\vb f(x,\vb y)$在$(x_0,\vb y_0)$附近连续，并且满足$|\vb f(x,\vb y)-\vb f(x,\vb z)|\le L|\vb y-\vb z|$，这里$|\vb y|=\sqrt{y_1^2+\dots+y_n^2}$是向量的长度。则方程组$\vb y'=\vb f(x,\vb y)$、$\vb y(x_0)=\vb y_0$在$x_0$附近有唯一的解。$n$阶方程${y^{(n)}=g(x,y,y',\dots,y^{(n-1)})}$里，$g$连续、对$(y,y',\dots,y^{(n-1)})$满足同样的条件时，给定$y(x_0)$、$y'(x_0)$、…、$y^{(n-1)}(x_0)$这$n$个初始条件，在$x_0$附近也有唯一的解。

读法：未知的从一个数换成一组数，定理照样成立。$n$阶方程的初值是$n$个数，不是一个。

:::proof
**证明思路**：前面的定理和证明都不用改，只把数$y$换成向量${\vb y=(y_1,\dots,y_n)}$，绝对值换成向量的长度。向量的积分是各个分量分别积分，它的长度不超过被积函数的长度的积分。

$n$阶方程先换记号，把$y$和它的前$n-1$阶导数依次记作$y_1,\dots,y_n$。它就化成:term[一阶方程组]{id="math.ode.first-order-system"}（system of first-order equations）

$$
y_1'=y_2,\quad\dots,\quad y_{n-1}'=y_n,\quad y_n'=g(x,y_1,\dots,y_n) .
$$

右边前$n-1$个分量就是$y_2,\dots,y_n$，$\vb y$变多少，它们至多跟着变多少。最后一个分量由$g$的条件管住。所以整个右边也满足:term[利普希茨条件]{id="math.ode.lipschitz-condition"}。
:::

例如${y''=-y}$，令${y_1=y}$、${y_2=y'}$，得到

$$
y_1'=y_2,\qquad y_2'=-y_1 .
$$

右边${\vb f(\vb y)=(y_2,-y_1)}$只是把向量转了一个直角，所以${|\vb f(\vb y)-\vb f(\vb z)|=|\vb y-\vb z|}$。条件在整个平面上都成立，${L=1}$。这时第 5 题的证明在任何区间上都走得通，唯一性不限于$0$附近。

所以给定$y(0)$和$y'(0)$，解唯一。比如${y(0)=0}$、${y'(0)=1}$的解，只有$\sin x$。

### 条件不满足时

回到开头的第一条规则。皮亚诺存在定理（Peano existence theorem）说，只要$f$在$(x_0,y_0)$附近连续，:term[初值问题]{id="math.ode.initial-value-problem"}在$x_0$附近就至少有一个解。这是定理，这里不证。可是解不一定唯一。

${y'=3y^{2/3}}$、${y(0)=0}$的解有无穷多个。任取${c\ge0}$，下面的函数都是解：

$$
y(x)=\begin{cases}0,&x\le c,\\(x-c)^3,&x>c .\end{cases}
$$

点可以在原点停留任意长的时间，再离开。所以规则和起点都给定了，它以后在哪里仍然定不下来。

再看第二条规则。$y^2$在每个有界矩形上都满足:term[利普希茨条件]{id="math.ode.lipschitz-condition"}，解是唯一的。可定理只保证它在$x_0$附近存在。${y(0)=1}$的解$\frac{1}{1-x}$，在$x\to1^-$时趋于无穷。

原因在$h$上。解越大，$|f|$的上界$M$越大，$\min\bigl(a,\frac bM\bigr)$就越小。一段一段往前接，接上的长度越来越短，加起来也越不过${x=1}$。

一般地，设$f$、$f_y$在整个平面上连续。解往右延伸，只有两种可能：

- 对所有${x>x_0}$都存在。
- 在某个有限的$x$处爆破（blow-up）：$x$趋于那里时，$|y|$趋于无穷。

道理是这样的。假如走到有限的端点时，$|y|$不趋于无穷，就有一串点趋于端点，$|y|$在这些点上有界。从这些点再用定理往前接，每次能接上的长度有一个共同的正的下界。只要出发点离端点足够近，解就接过了端点。

## 几何图像

![y′ = 3y^(2/3) 经过原点的解：横轴 y = 0 本身是一个解；从横轴上 x = 0、0.5、1、1.5 处离开、沿 y = (x − c)³ 上升的曲线，以及在 x = 0、−0.5、−1 左边沿 y = (x − d)³ 下降的曲线，接上横轴后都是经过原点的解](nonuniqueness-fan.svg)

经过原点的解有无穷多条。往右看，它们在横轴上停留一段，再沿三次曲线离开。这一段可以没有，也可以一直停下去。往左看，情形相仿。

${f=3y^{2/3}}$在${y=0}$附近不满足:term[利普希茨条件]{id="math.ode.lipschitz-condition"}，唯一性就在那里失效。离开横轴以后，每条曲线附近的解又是唯一的。

:::anim{component="function-plot"}
range: { x: [-2, 2], y: [-1.5, 8] }
functions:
  - expr: "exp(x)"
    label: |
      解$y=e^x$
  - expr: "sum(k, 0, N, x^k / prod(j, 1, k, j))"
    label: |
      第$N$次迭代$\varphi_N$
sliders:
  - name: N
    min: 0
    max: 8
    step: 1
    default: 1
    label: |
      迭代次数$N$
:::

这是${y'=y}$、${y(0)=1}$的:term[皮卡迭代]{id="math.ode.picard-iteration"}。拖动$N$看一看。$\varphi_0$是常数$1$，以后每迭代一次多出一项，曲线贴住$e^x$的那一段越来越宽。离${x_0=0}$越近，贴得越早，这和误差估计里的因子$|x-x_0|^{n+1}$一致。

离得远的地方，头几次不一定越改越好。画面最左边，$\varphi_1$就比$\varphi_0$离$e^x$更远。

## 例题

### 例 1　用皮卡迭代解$y'=2xy$

对${y'=2xy}$、${y(0)=1}$作:term[皮卡迭代]{id="math.ode.picard-iteration"}，猜出$\varphi_n$的一般形式，并求它的极限。

**为什么想到这么做**：迭代式里每一步只做一次积分，前几步可以直接算出来。看出规律，再用归纳法证明。

**推导**：${\varphi_0=1}$，接下来

$$
\begin{aligned}
\varphi_1&=1+\int_0^x2s\dd s=1+x^2,\\
\varphi_2&=1+\int_0^x2s(1+s^2)\dd s=1+x^2+\frac{x^4}{2} .
\end{aligned}
$$

猜$\varphi_n=\sum_{k=0}^{n}\frac{x^{2k}}{k!}$。若它对$n$成立，则

$$
\varphi_{n+1}=1+\int_0^x\sum_{k=0}^{n}\frac{2s^{2k+1}}{k!}\dd s=1+\sum_{k=0}^{n}\frac{x^{2k+2}}{(k+1)!},
$$

正是$n+1$时的式子。由归纳法，它对所有$n$成立。

$n\to\infty$时，$\varphi_n\to\sum_{k=0}^{\infty}\frac{(x^2)^k}{k!}=e^{x^2}$，和[分离变量](lesson:math.ode.separable#thm-separation)解出的结果一致。每迭代一次，就多对上$e^{x^2}$的一项。

### 例 2　用唯一性证明加法公式

已知${\sin'=\cos}$、${\cos'=-\sin}$。又知${\sin0=0}$、${\cos0=1}$。用解的唯一性证明

$$
\sin(x+a)=\sin x\cos a+\cos x\sin a .
$$

**为什么想到这么做**：把$a$取定，两边都是$x$的函数。如果它们满足同一个二阶方程，又有同样的两个初始条件，它们就只能是同一个函数。依据是方程组形式的:term[皮卡-林德勒夫定理]{id="math.ode.picard-lindelof-theorem"}。

**推导**：记${u(x)=\sin(x+a)}$，${v(x)=\sin x\cos a+\cos x\sin a}$。求两次导，

$$
\begin{aligned}
u''&=-\sin(x+a)=-u,\\
v''&=-\sin x\cos a-\cos x\sin a=-v .
\end{aligned}
$$

所以两者都满足${y''=-y}$。初始条件也相同：${u(0)=\sin a=v(0)}$，${u'(0)=\cos a=v'(0)}$。上面已经说明，${y''=-y}$化成的方程组在整个平面上满足:term[利普希茨条件]{id="math.ode.lipschitz-condition"}，解在任何区间上都唯一。所以对一切$x$都有${u=v}$。

没有画图，也没有展开，只凭「解只有一个」，就得到了一个三角公式。

## 常见误区

- 「$f$连续，解就唯一。」连续只保证存在：${y'=3y^{2/3}}$、${y(0)=0}$有无穷多个解。
- 「定理给出的区间$[x_0-h,x_0+h]$就是解存在的全部范围。」那只是保证的范围，解往往能延伸得更远（第 3 题）。
- 「:term[利普希茨条件]{id="math.ode.lipschitz-condition"}要求$f$对$y$可导。」不要求。$f_y$存在且有界，只是一个方便的充分条件。
- 「二阶方程给一个初始条件就够了。」要给$y(x_0)$和$y'(x_0)$两个，化成:term[一阶方程组]{id="math.ode.first-order-system"}以后才是完整的初值。
