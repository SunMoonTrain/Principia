---
id: math.vector-calculus.space-curves
title: |
  空间曲线：速度与弧长
goal: |
  会求向量值函数的导数，把它解释成速度向量，并计算空间曲线的弧长。
prerequisites: [math.calculus.parametric-curves, math.linear-algebra.dot-product]
minutes: 29
summary: |
  曲线$\vb r(t)$的导数是速度向量，速率对时间积分得到弧长。
status: reviewed
---

## 这一节要回答的问题

一只鹰借着上升的热气流盘旋。它离中间的竖直轴始终是 30 米，一边绕一边匀匀地升高，每圈升 20 米。和在水平面上绕同样大的一圈相比，它要多飞多少米？是 20 米，还是别的数？

再设它飞得匀，每一刻都一样快。这段时间里，它的速度变了没有？

## 讲解

### 空间曲线和它的导数

鹰的位置随时间$t$变化，记作${\vb r(t)=\bigl(x(t),y(t),z(t)\bigr)}$。$t$在一个区间里变化时，$\vb r(t)$描出一条空间曲线。例如${\vb r(t)=(\cos t,\sin t,0.22t)}$，它绕$z$轴盘旋上升，叫作螺旋线（helix）。

这种自变量只有一个的:term[向量值函数]{id="math.vector-calculus.vector-valued-function"}（vector-valued function），就是曲线的参数方程（parametric equation）。平面上的参数曲线（parametric curve）是$z$分量为零的情形。

::anchor{id="def-velocity-vector"}
如果极限${\vb r'(t)=\lim_{h\to0}\frac{\vb r(t+h)-\vb r(t)}h=\bigl(x'(t),y'(t),z'(t)\bigr)}$存在，就把它叫作$\vb r$在$t$处的导数。$t$是时间时，$\vb r'(t)$叫作:term[速度向量]{id="math.vector-calculus.velocity-vector"}（velocity vector），它的长度$|\vb r'(t)|$叫作速率（speed）。

读法：速度向量一次记下两件事，这一刻往哪个方向走，走得多快。速率只记后一件。极限按分量取，所以求导就是对三个分量分别求导。

为什么这样定义：$\vb r(t+h)-\vb r(t)$是一小段时间里的位移，除以$h$是这一段的平均速度。让$h$趋于$0$，它的长度趋于这一刻走得多快。这一刻的速率不为零时，它的方向趋于曲线在这一点的走向。

边界情况：${\vb r'(t)=\vb 0}$时，这一刻的速率是零，速度向量没有方向。曲线在这里可以有尖角（第 7 题）。

::anchor{id="def-tangent-vector"}
${\vb r'(t)\ne\vb 0}$时，它叫作曲线在这一点的:term[切向量]{id="math.vector-calculus.tangent-vector"}（tangent vector），${\vb T=\frac{\vb r'(t)}{|\vb r'(t)|}}$叫作:term[单位切向量]{id="math.vector-calculus.unit-tangent-vector"}（unit tangent vector）。$\vb r'$连续（continuous）且处处不为零的曲线叫作:term[光滑曲线]{id="math.vector-calculus.smooth-curve"}（smooth curve）。由有限段光滑曲线首尾相接组成的曲线叫作:term[分段光滑]{id="math.vector-calculus.piecewise-smooth"}（piecewise smooth）的，例如三角形的边界。

读法：单位切向量只留下走向，去掉了快慢。在光滑曲线上，处处都有走向，走向也不会突然改变。

### 求导法则

::anchor{id="thm-derivative-rules"}
**求导法则**　$\vb u$、$\vb v$是可导的:term[向量值函数]{id="math.vector-calculus.vector-valued-function"}，$f$是可导的一元函数，则${(\vb u+\vb v)'=\vb u'+\vb v'}$，${(f\vb u)'=f'\vb u+f\vb u'}$，${(\vb u\cdot\vb v)'=\vb u'\cdot\vb v+\vb u\cdot\vb v'}$。

读法：和一元的加法、乘积法则一样，两个因子轮流求导。乘积可以是数乘向量，也可以是点积（dot product）。

:::proof
**证明思路**：按分量写开，用一元的乘积求导法则。例如点积是

$$
\vb u\cdot\vb v=u_1v_1+u_2v_2+u_3v_3 .
$$

逐项求导，${(u_kv_k)'=u_k'v_k+u_kv_k'}$。前一部分加起来是$\vb u'\cdot\vb v$，后一部分加起来是$\vb u\cdot\vb v'$。
:::

为什么有用：长度的平方是${|\vb r(t)|^2=\vb r\cdot\vb r}$，求导得$2\vb r\cdot\vb r'$。这样就能求到原点的距离怎样变化。距离保持不变时，:term[速度向量]{id="math.vector-calculus.velocity-vector"}处处和位置向量（position vector）垂直，道理见例 2。

### 弧长

::anchor{id="def-arc-length"}
设$\vb r'$连续。曲线$\vb r(t)$从${t=a}$到${t=b}$（${a<b}$）的弧长（arc length）是${L=\int_a^b|\vb r'(t)|\dd t=\int_a^b\sqrt{x'(t)^2+y'(t)^2+z'(t)^2}\dd t}$，也就是速率对时间的积分。:term[分段光滑]{id="math.vector-calculus.piecewise-smooth"}的曲线，把各段的弧长加起来。

读法：每一小段时间里走的路，约等于速率乘以时间。全部加起来就是走过的路程。

为什么这样定义：取分点${t_0<t_1<\dots<t_n}$，把曲线上相邻的两点连起来，得到一条折线。第$k$段的时间是${\Delta t_k=t_k-t_{k-1}}$，长度约是$|\vb r'(t_k)|\Delta t_k$。分点越来越密，折线的长度趋于这个积分。平面上它就是参数曲线的弧长公式，空间里只多了一项$z'^2$。

边界情况：同一段路走两遍，积分也算两遍。例如让$t$从$0$走到$4\pi$，绕圆走两圈，算出的是周长的两倍。只要每一点只走一遍、不往回走，弧长就和参数的取法无关（第 5 题）。

### 按弧长取参数

::anchor{id="def-arc-length-parameter"}
从$t_0$开始量，${s(t)=\int_{t_0}^t|\vb r'(u)|\dd u}$是走到$t$时的路程（${t<t_0}$时取负值）。在:term[光滑曲线]{id="math.vector-calculus.smooth-curve"}上${s'(t)=|\vb r'(t)|>0}$，$s$随$t$严格增大，可以反过来用$s$作参数，这叫作按弧长取参数（arc-length parametrization）。这时${\bigl|\dv{\vb r}s\bigr|=1}$，$\dv{\vb r}s$正是:term[单位切向量]{id="math.vector-calculus.unit-tangent-vector"}。

读法：像公路边的里程碑，曲线上的每一点，都用从起点走过来的路程编号。照这个编号走，速率恒为$1$。

为什么有用：速率恒为$1$，走得快慢就不来搅和。曲线弯得多厉害、怎样扭，都由它本身的形状决定。以后在微分几何里研究曲线的弯曲，就从这里出发。

边界情况：实际算起来，$s(t)$常常写不成简单的式子，或者反解不出$t$。这时还是用原来的参数。第 6 题是能算出来的例子。

## 几何图像

![斜视图，z 轴向上。一条绕 z 轴盘旋上升两圈的螺旋线，朝前的部分画实线，绕到后面的部分画虚线；左上角写着 r(t) = (cos t, sin t, 0.22t)。第一圈上画着一条绿色的内接折线，八段，顶点都在螺旋线上，标着「内接折线」。第二圈朝前的部分上两个点各画一个蓝色箭头，是那一点的速度向量，都贴着曲线的走向；右边那个标着 r′(t)。](helix.svg)

蓝色箭头是:term[速度向量]{id="math.vector-calculus.velocity-vector"}，每一点都贴着曲线的走向。这条螺旋线的速率处处一样。两支箭头在空间里一样长，方向却不同。图是斜着看的，画出来的长短略有差别。

绿色折线比螺旋线短一点。分点越密，它的长度越接近弧长。

## 例题

### 例 1　螺旋线

${\vb r(t)=(a\cos t,\ a\sin t,\ bt)}$，${a>0}$，${b\ne0}$。求它的:term[速度向量]{id="math.vector-calculus.velocity-vector"}、速率、:term[单位切向量]{id="math.vector-calculus.unit-tangent-vector"}和$z$轴的夹角，以及绕一圈的弧长。再代入开头那只鹰的数。

**为什么想到这么做**：对三个分量分别求导得到速度向量，速率是它的长度。求单位切向量和$z$轴的夹角，用它和$(0,0,1)$的点积。

**推导**：速度向量是${\vb r'(t)=(-a\sin t,\ a\cos t,\ b)}$。速率是

$$
|\vb r'(t)|=\sqrt{a^2\sin^2t+a^2\cos^2t+b^2}=\sqrt{a^2+b^2},
$$

它是常数。单位切向量和$z$轴夹角的余弦是${\vb T\cdot(0,0,1)=\frac b{\sqrt{a^2+b^2}}}$，也是常数。所以夹角处处一样，是$\arccos\frac b{\sqrt{a^2+b^2}}$。绕一圈，$t$增加$2\pi$，弧长是

$$
\int_0^{2\pi}\sqrt{a^2+b^2}\dd t=2\pi\sqrt{a^2+b^2}.
$$

验算：把圆柱面沿一条竖线剪开、铺平，一圈螺旋线变成一条斜线。它是直角三角形的斜边，两条直角边是$2\pi a$和$2\pi|b|$，长度正好是这个数。

**代入鹰的数**：${a=30}$，${2\pi b=20}$，长度以米计。水平的一圈长$60\pi\approx188.5$，盘旋的一圈长$\sqrt{(60\pi)^2+20^2}\approx189.6$。升高 20 米，只多飞了约 1 米。

铺平以后就看得出道理：斜边很平缓，只比水平的直角边长一点点。

速度变了没有？鹰飞得匀，升得也匀，转过的角度就和时间成正比。选好时间的单位，$t$就是时间。

这时速率$\sqrt{a^2+b^2}$没有变，速度向量$(-a\sin t,\ a\cos t,\ b)$却一直在变。它的竖直分量不变，水平部分随着鹰转圈。飞得匀，说的只是速率不变。

### 例 2　长度不变的向量

设$\vb r(t)$可导，$|\vb r(t)|$是常数。证明${\vb r(t)\cdot\vb r'(t)=0}$，并说明它的几何意义。

**为什么想到这么做**：长度不好直接求导。长度的平方是$\vb r\cdot\vb r$，可以用点积的求导法则。

**推导**：${|\vb r|^2=\vb r\cdot\vb r}$是常数，求导得

$$
\vb r'\cdot\vb r+\vb r\cdot\vb r'=2\,\vb r\cdot\vb r'=0 .
$$

到原点的距离不变，点就在以原点为球心的球面上走。上式说，:term[速度向量]{id="math.vector-calculus.velocity-vector"}处处和位置向量垂直，也就是贴着球面。只要有一点朝外或朝里的速度，就会离开球面。

反过来也对。在一个区间上$\vb r\cdot\vb r'$处处为零，$|\vb r|^2$的导数就处处为零，长度保持不变。

这个结论不只管位置。哪个可导的向量长度不变，就可以对哪个用（第 8 题）。

## 常见误区

- 「速率是:term[速度向量]{id="math.vector-calculus.velocity-vector"}的导数。」速率是速度向量的长度$|\vb r'(t)|$。速度向量的导数$\vb r''(t)$是加速度（acceleration）。
- 「到原点的距离的变化率就是速率。」在以原点为圆心的圆上匀速走，距离不变，速率却不为零。距离只管朝外、朝里的那一部分运动（第 4 题）。
- 「换一种参数，弧长就变了。」只要每一点只走一遍、不往回走，弧长和参数的取法无关（第 5 题）。同一段走两遍，才会算成两倍。
- 「$\vb r'(t)$处处存在，曲线就没有尖角。」星形线${(\cos^3t,\sin^3t,0)}$处处可导，却有四个尖角，见[参数曲线](lesson:math.calculus.parametric-curves)例 2。毛病出在哪里，见第 7 题。
