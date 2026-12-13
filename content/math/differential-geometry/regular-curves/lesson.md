---
id: math.differential-geometry.regular-curves
title: |
  正则曲线与弧长参数
goal: |
  会判断曲线是否正则，并把曲线改写成以弧长为参数。
prerequisites: [math.vector-calculus.space-curves, math.calculus.higher-derivatives]
minutes: 27
summary: |
  $\vb r$各阶导数连续、$\vb r'$处处非零叫正则；正则曲线都能以弧长为参数。
status: reviewed
---

## 这一节要回答的问题

跑步软件每秒记一次你的位置，连成一条轨迹。半路上你在红灯前站了一分钟，六十个点落在同一处。路还是那条顺滑的路，可按时间记的位置，在这一分钟里速度是零。

这算不算毛病？软件又怎样不管快慢，只按跑过的路程，把轨迹重新标一遍？

## 讲解

### 速度为零的地方

把轨迹写成$\vb r(t)$，$t$是时间。撇号表示对曲线自己的参数求导，如$\vb r'(t)$。站着的那一分钟里，$\vb r'(t)=\vb 0$。

速度为零处可能有尖角，如摆线（cycloid）落地处，见[参数曲线](lesson:math.calculus.parametric-curves)例 1。也可能没有。$(t^3,t^3)$在$t=0$时速度为零，画的却是直线$y=x$。人停一下，路并没有拐弯。

### 正则曲线

::anchor{id="def-regular-curve"}
设$I$是区间，$\vb r:I\to\R^3$。如果$\vb r$的各阶导数都连续，并且$\vb r'(t)$处处不为$\vb 0$，就说参数化（parametrization）$\vb r$是正则的，它描出的曲线叫作:term[正则曲线]{id="math.differential-geometry.regular-curve"}（regular curve）。使$\vb r'(t)=\vb 0$的参数值$t$叫作奇点（singular point）。

读法：一直在走，从不停下，求几次导都行。平面曲线看成第三个分量为$0$。

为什么这样定义：$\vb r'\ne\vb 0$，单位切向量（unit tangent vector）$\frac{\vb r'}{|\vb r'|}$才有定义，每点才有切线方向。$\vb r'\ne\vb 0$还保证：参数取在一点附近时，平面曲线的那一小段是可导函数的图像（第 6 题）。空间曲线同理。量弯曲要用二阶导数，量扭转要用三阶，这里干脆要求各阶。

边界情况：正则说的是参数化，不是轨迹。$(t,t)$处处正则，画同一条直线的$(t^3,t^3)$却不是。正则曲线可以自交，如$(\sin t,\sin2t)$画出躺倒的「8」字。

多变量微积分的光滑曲线（smooth curve）只要求$\vb r'$连续且不为$\vb 0$，见[空间曲线：速度与弧长](lesson:math.vector-calculus.space-curves#def-tangent-vector)。正则曲线都是光滑曲线，反过来不一定。$(t,\ t|t|)$的导数$(1,\ 2|t|)$连续且不为零，在$t=0$却没有二阶导数。本领域说光滑曲线，就指那里的定义。

### 参数变换

时间可以按秒记，也可以按分钟记，这是$t=60u$。回放还能倒着放，这是$t=-u$。这样只换了编号，没换路。

::anchor{id="def-reparametrization"}
设$\vb r:I\to\R^3$的各阶导数都连续。函数$\varphi$定义在区间$J$上，值域是$I$，各阶导数都连续，并且$\varphi'$处处不为$0$。用$t=\varphi(u)$把参数换成$u$，得到$\vb q(u)=\vb r\bigl(\varphi(u)\bigr)$，这叫作:term[参数变换]{id="math.differential-geometry.reparametrization"}（reparametrization）。$\varphi'>0$时叫保向的（orientation-preserving），$\varphi'<0$时叫反向的（orientation-reversing）。

读法：快慢可以变，方向可以反，只是不许停。

为什么要$\varphi'\ne0$：由链式法则（chain rule），$\vb q'(u)=\vb r'\bigl(\varphi(u)\bigr)\,\varphi'(u)$，两个因子都不为零。再反复用链式法则和乘积法则（product rule），各阶导数也都连续。所以:term[正则曲线]{id="math.differential-geometry.regular-curve"}换了参数，仍是正则曲线。

边界情况：$(t,t)$换成$t=u^3$，就得到不正则的$(u^3,u^3)$。$\varphi'$连续又不为零，就不会变号，$\varphi$严格单调，能换回去。所以合格的参数变换既不造出奇点，也不消掉奇点。

### 弧长参数

公路边的里程碑上，写着从起点量起的路程。按这个数给路上的点编号，车速就不影响编号。

::anchor{id="def-arc-length-parametrization"}
:term[正则曲线]{id="math.differential-geometry.regular-curve"}$\vb r(s)$如果处处满足$|\vb r'(s)|=1$，就说它以弧长为参数，这样的参数化叫作:term[弧长参数化]{id="math.differential-geometry.arc-length-parametrization"}（arc-length parametrization）。

为什么这样定义：速率（speed）恒为$1$，参数之差就是弧长（arc length），正像里程碑上的数。速率是别的常数不行。$(\cos2s,\ \sin2s)$的参数走了$\pi$，路程却是$2\pi$。

从$t_0$量起，路程是$s(t)=\int_{t_0}^t|\vb r'(u)|\dd u$，$t<t_0$时取负值。[空间曲线：速度与弧长](lesson:math.vector-calculus.space-curves#def-arc-length-parameter)按弧长取参数，用的也是它。

::anchor{id="thm-arc-length-parametrization"}
**定理**　设$\vb r:I\to\R^3$是正则曲线，$t_0\in I$。则$s(t)$严格增，它的反函数$t=\varphi(s)$是保向的:term[参数变换]{id="math.differential-geometry.reparametrization"}，$\vb r\bigl(\varphi(s)\bigr)$是弧长参数化。一个弧长参数化再经参数变换$s=\psi(\sigma)$，仍以弧长为参数，当且仅当$\psi(\sigma)=\pm\sigma+c$，$c$是常数。

读法：正则曲线都能照里程碑的办法编号，只差从哪里数起、朝哪边数。

:::proof
**证明思路**：由微积分基本定理（fundamental theorem of calculus），$s'(t)=|\vb r'(t)|>0$，所以$s$严格增，有反函数$\varphi$。由反函数的求导法则（inverse function rule，见[隐函数与反函数的求导](lesson:math.calculus.implicit-differentiation#thm-inverse-derivative)），$\varphi'(s)=\frac1{|\vb r'(\varphi(s))|}$。再由链式法则，

$$
\Bigl|\frac{\dd}{\dd s}\vb r\bigl(\varphi(s)\bigr)\Bigr|=\bigl|\vb r'\bigl(\varphi(s)\bigr)\bigr|\,\varphi'(s)=1.
$$

后半：由链式法则，$|\psi'|=1$。$\psi'$又连续，只能恒为$1$或恒为$-1$。$\varphi$的各阶导数为什么连续，后半的细节，见第 5 题。
:::

为什么有用：速率恒为$1$，$\vb r''(s)$就只反映曲线怎样拐弯，不混进快慢。由[空间曲线：速度与弧长](lesson:math.vector-calculus.space-curves)例 2，$|\vb r'(s)|=1$还推出$\vb r''(s)$和$\vb r'(s)$垂直。很多曲线的$s(t)$写不成简单的式子。这时弧长参数化照样存在，只是多用来推理。

## 几何图像

![同一条起伏的路上下画了两遍。上面一条写着每隔一秒记一个点。路上的蓝色圆点两头间隔均匀，往中间的谷底越来越密。谷底画了一个圈，圈下写着红灯前站了一分钟，这些点都叠在这里。过了谷底，点又越来越疏。下面一条写着每隔一段相等的路程标一个点，蓝色圆点间隔都一样，依次标着 0 到 12。](runner.svg)

上面一条按时间编号，是开头跑步软件的记法。快到红灯时减速，点越来越密。站着的那一分钟，点全叠在一处。那里速度为零，这个参数化不正则。

下面一条是同一条路的:term[弧长参数化]{id="math.differential-geometry.arc-length-parametrization"}，相邻两点之间的路程都一样，像里程碑。路没有变，变的只是编号的办法。

## 例题

### 例 1　按链长给悬链线编号

两端挂起的均匀链条，形状是悬链线（catenary）$y=\frac a2\bigl(e^{x/a}+e^{-x/a}\bigr)$，$a>0$，见[双曲函数](lesson:math.calculus.hyperbolic-functions#def-catenary)。链条由一样长的小环连成，按环的编号排，就是以弧长为参数。从最低点$(0,a)$往右量链长$s$（往左取负值），那个环在哪里？

**为什么想到这么做**：以$x$为参数，先求从最低点量起的弧长$s$。再反解出$x$。

**推导**：记$w=e^{x/a}$，则$y=\frac a2(w+w^{-1})$，$y'(x)=\frac12(w-w^{-1})$。于是

$$
1+y'(x)^2=\frac14\bigl(w+w^{-1}\bigr)^2,\qquad s=\int_0^x\frac12\bigl(e^{u/a}+e^{-u/a}\bigr)\dd u=\frac a2\bigl(w-w^{-1}\bigr).
$$

离开最低点，链长随$x$按指数增长。

$s$的式子两边乘$\frac{2w}a$，得$w^2-\frac{2s}aw-1=0$。取正根$w=\frac{s+\sqrt{s^2+a^2}}a$，就得到$x$。高度更简单：$y^2-s^2=a^2$，而$y>0$。于是

$$
\vb r(s)=\Bigl(a\ln\frac{s+\sqrt{s^2+a^2}}a,\ \sqrt{s^2+a^2}\Bigr),\qquad s\in\R.
$$

验算：$x'(s)=\frac a{\sqrt{s^2+a^2}}$，$y'(s)=\frac s{\sqrt{s^2+a^2}}$，平方和是$1$。$s$很大时$y'(s)$接近$1$：链条每多一段，高度几乎涨同样多，那里几乎是竖着的。

### 例 2　跑道上停了一瞬

绕半径$R$的圆形跑道跑步，你在起跑线上停了一瞬，前后都在跑。设位置是$\vb r(t)=R(\cos t^3,\ \sin t^3)$，$t\in\R$。

它在哪里不正则？换个参数能变正则吗？写出这条轨迹的:term[弧长参数化]{id="math.differential-geometry.arc-length-parametrization"}。

**为什么想到这么做**：先看速度在哪里为零。角度$t^3$忽快忽慢，把它整个当成新参数，就是匀速绕圈。

**推导**：$\vb r'(t)=3Rt^2(-\sin t^3,\ \cos t^3)$，速率是$3Rt^2$。只有$t=0$是奇点，你只在那一瞬停下。

令$u=t^3$，得$\vb q(u)=R(\cos u,\ \sin u)$，速率处处是$R$，正则。可$t=u^{1/3}$在$u=0$处不可导，这不是合格的:term[参数变换]{id="math.differential-geometry.reparametrization"}。合格的换法消不掉奇点，这里消掉了，靠的正是不合格的那一点。轨迹本来就是圆，毛病只在记录方式上。

$\vb q$正则，可以用定理。从$u=0$量起，$s=Ru$，所以弧长参数化是$\vb p(s)=R\bigl(\cos\frac sR,\ \sin\frac sR\bigr)$。参数每增加$2\pi R$，正好绕跑道一圈。原来的$\vb r$不能直接用定理：$s(t)=Rt^3$的导数在$t=0$为零，反函数不可导。

## 常见误区

- 「速度为零的地方，轨迹一定有尖角。」不一定。例 2 的轨迹在奇点处仍是圆，没有尖角。速度为零只说明这个参数化在那里不正则。
- 「:term[正则曲线]{id="math.differential-geometry.regular-curve"}上，参数相差多少，路程就相差多少。」只有:term[弧长参数化]{id="math.differential-geometry.arc-length-parametrization"}才这样。例 1 里横坐标从$0$走到$x>0$，链长是$\frac a2\bigl(e^{x/a}-e^{-x/a}\bigr)$。它比横坐标的差长。
