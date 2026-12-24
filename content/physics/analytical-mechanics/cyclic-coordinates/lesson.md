---
id: physics.analytical-mechanics.cyclic-coordinates
title: |
  广义动量与循环坐标
goal: |
  会求广义动量，并用循环坐标找出守恒量。
prerequisites: [physics.analytical-mechanics.lagrange-equations, physics.newtonian-mechanics.angular-momentum-systems, physics.newtonian-mechanics.central-forces]
minutes: 40
summary: |
  $L$不含某个坐标时，与它对应的广义动量守恒。
status: reviewed
---

## 这一节要回答的问题

高高的天花板上，用一根长绳吊着一盏灯。把灯拉到一边，松手时顺便往旁边轻轻一推。

灯就绕着正下方那一点兜圈子，时远时近，却总不从那一点上经过。重力一直把它往最低处拉，是什么不让它到那里去？

答案不必去解运动方程。写出:term[拉格朗日量]{id="physics.analytical-mechanics.lagrangian"}（Lagrangian），看它缺了哪个坐标，就知道了。

## 讲解

### 广义动量

先看两个例子。自由质点用直角坐标，${L=\frac12m(\dot x^2+\dot y^2+\dot z^2)}$。对$\dot x$求偏导数，得到${\frac{\partial L}{\partial\dot x}=m\dot x}$，正是动量的$x$分量。

平面上的质点用极坐标，${L=\frac12m(\dot r^2+r^2\dot\varphi^2)-V(r)}$。这次${\frac{\partial L}{\partial\dot\varphi}=mr^2\dot\varphi}$。由${x=r\cos\varphi}$、${y=r\sin\varphi}$可以验证

$$
m(x\dot y-y\dot x)=mr^2\dot\varphi ,
$$

这是角动量（angular momentum）的$z$分量。

::anchor{id="def-generalized-momentum"}
:term[拉格朗日量]{id="physics.analytical-mechanics.lagrangian"}对:term[广义速度]{id="physics.analytical-mechanics.generalized-velocity"}（generalized velocity）的偏导数$p_j=\frac{\partial L}{\partial\dot q_j}$，叫作和:term[广义坐标]{id="physics.analytical-mechanics.generalized-coordinates"}（generalized coordinates）$q_j$对应的:term[广义动量]{id="physics.analytical-mechanics.generalized-momentum"}（generalized momentum），也叫和$q_j$共轭的动量。

读法：别的都不动，只让$\dot q_j$变一点点，$L$变化的快慢就是$p_j$。

为什么这样定义：有了它，:term[拉格朗日方程]{id="physics.analytical-mechanics.lagrange-equations"}（Lagrange's equations）写成${\dot p_j=\frac{\partial L}{\partial q_j}}$。这和牛顿定律「动量的变化率等于力」一个样子，$\frac{\partial L}{\partial q_j}$扮演力的角色。

边界情况：广义动量不一定是质量乘速度。

- 坐标是整个系统绕一根轴的转角时，它是绕这根轴的角动量。
- 坐标互相耦合时，还会混进别的速度。例如[拉格朗日方程](lesson:physics.analytical-mechanics.lagrange-equations)例 1 的斜面和滑块。那里的坐标是斜面的位置$X$和滑块沿斜面下滑的距离$s$，${p_X=(M+m)\dot X+m\cos\alpha\,\dot s}$。
- 它的量纲随坐标而变。不过$p_j$和$q_j$相乘，总是能量乘时间的量纲。

### 循环坐标

::anchor{id="def-cyclic-coordinate"}
:term[拉格朗日量]{id="physics.analytical-mechanics.lagrangian"}不显含某个:term[广义坐标]{id="physics.analytical-mechanics.generalized-coordinates"}$q_j$（只含它的:term[广义速度]{id="physics.analytical-mechanics.generalized-velocity"}$\dot q_j$）时，$q_j$叫作:term[循环坐标]{id="physics.analytical-mechanics.cyclic-coordinate"}（cyclic coordinate），也叫可遗坐标（ignorable coordinate）。

读法：$L$里找不到$q_j$本身，它变到哪里，$L$都不在乎。

::anchor{id="thm-cyclic-conservation"}
定理：系统的运动满足:term[拉格朗日方程]{id="physics.analytical-mechanics.lagrange-equations"}$\dv{}{t}\frac{\partial L}{\partial\dot q_j}-\frac{\partial L}{\partial q_j}=0$，$q_j$是循环坐标，则对应的:term[广义动量]{id="physics.analytical-mechanics.generalized-momentum"}$p_j$守恒。

:::proof
**证明**：$L$不含$q_j$，所以${\frac{\partial L}{\partial q_j}=0}$。拉格朗日方程给出${\dot p_j=0}$。
:::

读法：$L$里缺了哪个坐标，就白送一个守恒量。

斜面例子里，$X$是循环坐标。守恒的${p_X=M\dot X+m(\dot X+\dot s\cos\alpha)}$，正是两个物体水平方向的总动量。它守恒，是因为光滑地面不给水平方向的力。

为什么叫「循环」：最典型的例子是转角$\varphi$。它转一圈回到原处，$L$里却只出现$\dot\varphi$。

用的时候要留心三件事：

- 判断的是整个$L$不含$q_j$，动能、势能都要看。单看势能不够。
- 一个坐标是不是循环坐标，取决于坐标怎么选。平面上的自由质点用直角坐标时，$x$、$y$都是循环坐标。换成极坐标，就只剩$\varphi$是，$r$出现在动能的$\frac12mr^2\dot\varphi^2$里。例 2 是一个反过来的例子。
- 有不保守的:term[主动力]{id="physics.analytical-mechanics.applied-force"}（applied force）时，方程右边多出它的:term[广义力]{id="physics.analytical-mechanics.generalized-force"}（generalized force）$Q_j'$。这时${\dot p_j=Q_j'}$，$Q_j'$不为零，$p_j$就不守恒。斜面在有摩擦的地面上滑动时，两个物体的水平总动量就会变。

### 有心力：守恒的角动量与降阶

质点在有心力（central force）的场里运动，势能$V(r)$只和到力心的距离有关。[轨道在一个平面内](lesson:physics.newtonian-mechanics.central-forces)，用极坐标，

$$
L=\frac12m\bigl(\dot r^2+r^2\dot\varphi^2\bigr)-V(r).
$$

$\varphi$是:term[循环坐标]{id="physics.analytical-mechanics.cyclic-coordinate"}，所以${p_\varphi=mr^2\dot\varphi}$守恒，这就是角动量守恒。

它还有一个几何意义。质点和力心的连线，在$\dd t$时间里扫过的面积是$\frac12r^2|\dot\varphi|\,\dd t$。所以单位时间扫过的面积$\frac{|p_\varphi|}{2m}$不变，这正是开普勒第二定律（Kepler's second law）。

守恒量还能把两个:term[自由度]{id="physics.analytical-mechanics.degrees-of-freedom"}（degrees of freedom）的问题降成一个。$r$的方程是${m\ddot r-mr\dot\varphi^2+V'(r)=0}$，把${\dot\varphi=\frac{p_\varphi}{mr^2}}$代进去：

$$
m\ddot r=-V'(r)+\frac{p_\varphi^2}{mr^3}=-\dv{}{r}\Bigl[V(r)+\frac{p_\varphi^2}{2mr^2}\Bigr].
$$

读法：$r$就像一个一维运动的质点，势能换成了[有效势](lesson:physics.newtonian-mechanics.central-forces#def-effective-potential)（effective potential）$V(r)+\frac{p_\varphi^2}{2mr^2}$。

多出来的一项随$r$减小而急剧增大，像一堵墙。设${p_\varphi\ne0}$。只要靠近力心时，$V$往下降得比$\frac{1}{r^2}$慢，质点就到不了力心。引力就是这样。

解出$r(t)$以后，再由${\dot\varphi=\frac{p_\varphi}{mr^2}}$积分，就得到$\varphi(t)$。

注意要把$\dot\varphi$代进运动方程，不能先代进$L$再求导。若把${\dot\varphi=\frac{p_\varphi}{mr^2}}$代进$L$，得到的是

$$
\frac12m\dot r^2+\frac{p_\varphi^2}{2mr^2}-V(r) .
$$

对它写方程，会得到${m\ddot r=-V'(r)-\frac{p_\varphi^2}{mr^3}}$，第二项的符号错了。墙变成了往里吸的坑。错在哪里，怎样才能在$L$里就把$\varphi$消掉，见第 5 题。

## 几何图像

![一条椭圆轨道，力心在右边的焦点上。右侧靠近力心的扇形又短又宽，标着「近：走得快」。左侧远离力心的扇形又长又窄，标着「远：走得慢」。两块阴影是相同时间里扫过的，面积相等](equal-areas.svg)

图里是平方反比引力下的一条椭圆轨道，力心在一个焦点上。两块阴影是质点在相同时间里扫过的面积。近处那块又短又宽，远处那块又长又窄，面积相等。

这就是$\varphi$为:term[循环坐标]{id="physics.analytical-mechanics.cyclic-coordinate"}带来的守恒量${p_\varphi=mr^2\dot\varphi}$：离得近就转得快，离得远就转得慢。

:::anim{component="function-plot"}
range: { x: [0, 5], y: [-2, 1.6] }
functions:
  - expr: "-1/x"
    label: |
      $V=-\frac{k}{r}$
  - expr: "p^2/(2*x^2)"
    label: |
      $\frac{p_\varphi^2}{2mr^2}$
  - expr: "-1/x + p^2/(2*x^2)"
    label: |
      有效势
sliders:
  - name: p
    min: 0
    max: 1.6
    step: 0.05
    default: 0.8
    label: |
      $p_\varphi$
:::

第二张图是降阶以后$r$感受到的有效势。引力势能取${V=-\frac{k}{r}}$，单位取成${m=k=1}$。横轴是$r$，图上写作 x。

拖动$p_\varphi$。它越大，靠近力心处的「墙」越高，有效势的最低点也越往外，那里是圆轨道的半径。${p_\varphi=0}$时墙消失，质点沿过力心的直线运动，可以一直落到力心。

## 例题

### 例 1　圆锥摆

回到开头的灯，把它当作质点，绳子绷紧，不计空气阻力。这就是球面摆：摆球在以悬点为中心、半径$l$的球面上运动。

它能不能以恒定的摆角$\theta_0$绕竖直轴转圈，${0<\theta_0<\frac\pi2}$？如果能，角速度是多少？

**为什么想到这么做**：球面摆绕竖直轴转动对称，方位角$\varphi$应当是:term[循环坐标]{id="physics.analytical-mechanics.cyclic-coordinate"}。对应的:term[广义动量]{id="physics.analytical-mechanics.generalized-momentum"}就守恒。先写出$\theta$的方程，找$\theta$不变的解，再用守恒量看这样转不转得下去。

**推导**：取悬点为原点、$z$轴竖直向上，$\theta$从竖直向下的方向量起。摆球在$(l\sin\theta\cos\varphi,\ l\sin\theta\sin\varphi,\ -l\cos\theta)$，速度的平方是${l^2(\dot\theta^2+\sin^2\theta\,\dot\varphi^2)}$，所以

$$
L=\frac12ml^2\bigl(\dot\theta^2+\sin^2\theta\,\dot\varphi^2\bigr)+mgl\cos\theta .
$$

$L$里没有$\varphi$，它是循环坐标。${p_\varphi=ml^2\sin^2\theta\,\dot\varphi}$守恒，它是绕竖直轴的角动量。

$\theta$的方程是

$$
ml^2\ddot\theta-ml^2\sin\theta\cos\theta\,\dot\varphi^2+mgl\sin\theta=0 .
$$

令${\theta=\theta_0}$不变，则${\ddot\theta=0}$，得

$$
\dot\varphi^2=\frac{g}{l\cos\theta_0}.
$$

$\theta$不变时，$p_\varphi$守恒就保证$\dot\varphi$也不变。所以能这样转，角速度的大小是$\sqrt{\frac{g}{l\cos\theta_0}}$。

转得越快，张得越开。${\theta_0\to0}$时，角速度趋于$\sqrt{\frac gl}$，正是小角度单摆的角频率。$\theta_0$趋于$\frac\pi2$时，角速度趋于无穷大，所以再快也甩不到水平。

一般地推一下，摆角会时大时小，$p_\varphi$却还是不变，这就回答了开头的问题。松手时往旁边推了一下，那一刻${\theta\ne0}$、${\dot\varphi\ne0}$，所以${p_\varphi\ne0}$。

$p_\varphi$也等于$m(x\dot y-y\dot x)$。灯要是从悬点的正下方经过，那一刻$x$、$y$都是零，它就得是零。可它一直不是零，所以灯永远到不了那里。

真的灯有空气阻力，绕竖直轴的角动量会慢慢减小，兜的圈子越来越小，最后停在正下方。

### 例 2　换一组坐标，循环坐标才露出来

光滑地面上有一块光滑的斜面，质量$M$、倾角$\alpha$，上面放着质量$m$的滑块。这次用滑块的水平坐标$x$和斜面的位置$X$作:term[广义坐标]{id="physics.analytical-mechanics.generalized-coordinates"}。

说明这时两个坐标都不是:term[循环坐标]{id="physics.analytical-mechanics.cyclic-coordinate"}，再找一组坐标让循环坐标露出来。

**为什么想到这么做**：换了坐标，水平总动量照样守恒。消失的只是「循环」这个标志。

两个物体一起水平平移，滑块相对斜面的位置不变，势能也不变。所以应当让一个坐标专门描述「一起平移」，另一个描述相对位置。

**推导**：滑块在斜面上，比斜面顶端低$(x-X)\tan\alpha$。它的速度是$\bigl(\dot x,\ -(\dot x-\dot X)\tan\alpha\bigr)$，所以

$$
L=\frac12M\dot X^2+\frac12m\bigl[\dot x^2+(\dot x-\dot X)^2\tan^2\alpha\bigr]+mg(x-X)\tan\alpha .
$$

$x$和$X$都在势能里出现，都不是循环坐标。改用相对坐标${u=x-X}$，和水平方向的质心坐标${X_{\mathrm{c}}=\frac{MX+mx}{M+m}}$。反解出速度，

$$
\dot X=\dot X_{\mathrm{c}}-\frac{m}{M+m}\dot u,\qquad \dot x=\dot X_{\mathrm{c}}+\frac{M}{M+m}\dot u .
$$

代进去，交叉项相消：

$$
L=\frac12(M+m)\dot X_{\mathrm{c}}^2+\frac12\Bigl(\frac{Mm}{M+m}+m\tan^2\alpha\Bigr)\dot u^2+mgu\tan\alpha .
$$

$X_{\mathrm{c}}$是循环坐标，守恒的是

$$
p_{X_{\mathrm{c}}}=(M+m)\dot X_{\mathrm{c}}=M\dot X+m\dot x ,
$$

还是水平方向的总动量。

守恒量是运动自己的，换坐标换不掉它。坐标选得好，它就摆在眼前。选得不好，它就藏在几个坐标的组合里。

## 常见误区

- 「:term[广义动量]{id="physics.analytical-mechanics.generalized-momentum"}就是$m\dot q$。」坐标是质点绕轴的转角时，它是角动量。坐标耦合时，它还混进别的速度，如斜面例子的${p_X=(M+m)\dot X+m\cos\alpha\,\dot s}$。
- 「势能里不含$q_j$，$q_j$就是:term[循环坐标]{id="physics.analytical-mechanics.cyclic-coordinate"}。」要整个$L$不含$q_j$。球面摆的动能里有$\sin^2\theta\,\dot\varphi^2$，就算没有重力，$\theta$也不是循环坐标。
- 「把守恒量代进$L$，就得到少一个坐标的:term[拉格朗日量]{id="physics.analytical-mechanics.lagrangian"}。」直接代入会把有效势里那一项的符号弄反。要代进运动方程。
- 「找不到循环坐标，就没有守恒量。」循环坐标依赖坐标的选择，换一组坐标可能就有了（例 2）。能量守恒也不是从循环坐标来的，见[能量函数与能量守恒](lesson:physics.analytical-mechanics.energy-function)。
