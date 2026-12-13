---
id: math.differential-geometry.frenet-frame
title: |
  挠率与弗雷内公式
goal: |
  会求空间曲线的弗雷内标架和挠率，并用弗雷内公式描述曲线的弯曲和扭转。
prerequisites: [math.differential-geometry.curvature]
minutes: 29
summary: |
  挠率由$\vb B'(s)=-\tau\vb N$定出，$|\tau|$是副法向量转动的快慢。
status: reviewed
---

## 这一节要回答的问题

弹簧和旋转楼梯的扶手，都是螺旋线（helix）。由[曲线的曲率](lesson:math.differential-geometry.curvature)例 2，螺旋线的:term[曲率]{id="math.differential-geometry.curvature"}（curvature）处处一样，圆也是。可螺旋线显然不是圆，差的是哪个量？

DNA 的双螺旋是「右手」的。这句话能用一个数说出来吗？

## 讲解

### 密切平面

弹簧的一小段像圆弧，可它一边绕一边往上爬，不肯待在一个平面里。

设:term[正则曲线]{id="math.differential-geometry.regular-curve"}（regular curve）$\vb r(s)$以弧长为参数，撇号表示对$s$求导。$\vb T$是单位切向量（unit tangent vector），${\kappa>0}$处还有:term[主法向量]{id="math.differential-geometry.principal-normal"}（principal normal）$\vb N$。

::anchor{id="def-osculating-plane"}
设${\kappa(s)>0}$。过$\vb r(s)$、和$\vb T(s)$、$\vb N(s)$都平行的平面，叫作曲线在这一点的密切平面（osculating plane）。

为什么这样定义：曲线在这一点附近，差不多就在它里面弯。:term[密切圆]{id="math.differential-geometry.osculating-circle"}（osculating circle）也在它上面。边界情况：平面曲线在${\kappa>0}$处的密切平面，就是它所在的平面。${\kappa=0}$处没有密切平面。

螺旋线的密切平面是斜的，还跟着曲线绕轴转（例 1）。曲线离开平面有多快，就看密切平面转得多快。

### 副法向量与弗雷内标架

密切平面怎样转，看它的法向量。

::anchor{id="def-frenet-frame"}
设${\kappa(s)>0}$。单位向量${\vb B=\vb T\times\vb N}$叫作:term[副法向量]{id="math.differential-geometry.binormal"}（binormal vector）。三个向量$(\vb T,\vb N,\vb B)$合起来，叫作曲线在这一点的:term[弗雷内标架]{id="math.differential-geometry.frenet-frame"}（Frenet frame）。

为什么这样定义：$\vb T$、$\vb N$是互相垂直的单位向量。由[叉积](lesson:math.linear-algebra.cross-product#thm-cross-geometry)（cross product）的几何意义，$\vb B$也是单位向量，垂直于密切平面。三者两两垂直，次序符合[右手定则](lesson:math.linear-algebra.cross-product#def-right-hand-rule)（right-hand rule），像一副跟着曲线走的坐标轴。边界情况：${\kappa=0}$处没有弗雷内标架，直线上处处如此。

### 挠率

$\vb B$的长度不变。和$\vb T$一样，由[空间曲线：速度与弧长](lesson:math.vector-calculus.space-curves)例 2，$\vb B'$和$\vb B$垂直。再对${\vb B\cdot\vb T=0}$求导：

$$
\vb B'\cdot\vb T+\vb B\cdot\vb T'=0.
$$

第二项里的${\vb T'=\kappa\vb N}$和$\vb B$垂直，是零。于是$\vb B'$也和$\vb T$垂直，只能是$\vb N$的倍数。

::anchor{id="def-torsion"}
设以弧长为参数的曲线在一点${\kappa>0}$。由${\vb B'(s)=-\tau(s)\vb N(s)}$定出的数$\tau(s)$，叫作曲线在这一点的:term[挠率]{id="math.differential-geometry.torsion"}（torsion）。

读法：${|\tau|=|\vb B'|}$，是密切平面每走单位长度转过的弧度。:term[曲率]{id="math.differential-geometry.curvature"}量弯得多快，挠率量扭得多快。

为什么带负号：让右手螺旋（right-handed helix）的挠率为正（例 1）。边界情况：处处${\kappa>0}$的平面曲线，$\vb B$一直是那个平面的单位法向量，挠率处处是$0$。

### 弗雷内公式

::anchor{id="thm-frenet-formulas"}
**定理（:term[弗雷内公式]{id="math.differential-geometry.frenet-formulas"}，Frenet formulas）**　设以弧长为参数的:term[正则曲线]{id="math.differential-geometry.regular-curve"}$\vb r(s)$处处${\kappa>0}$，则${\vb T'=\kappa\vb N}$，${\vb N'=-\kappa\vb T+\tau\vb B}$，${\vb B'=-\tau\vb N}$。这组公式也叫弗雷内-塞雷公式（Frenet–Serret formulas）。

读法：$\vb T$只往$\vb N$那边转，$\vb B$也是。$\vb N$夹在中间，两头都牵着它。

这组公式由 19 世纪的法国数学家弗雷内（Jean Frédéric Frenet）和塞雷（Joseph Alfred Serret）各自得到。

:::proof
**证明思路**：第一条是:term[主法向量]{id="math.differential-geometry.principal-normal"}的定义，第三条是:term[挠率]{id="math.differential-geometry.torsion"}的定义。中间一条，看$\vb N'$沿:term[弗雷内标架]{id="math.differential-geometry.frenet-frame"}三个方向的分量，也就是它和三者的点积（dot product）。

对${\vb N\cdot\vb T=0}$求导，得${\vb N'\cdot\vb T=-\vb N\cdot\vb T'=-\kappa}$。$\vb N$是单位向量，所以${\vb N'\cdot\vb N=0}$。对${\vb N\cdot\vb B=0}$求导，得${\vb N'\cdot\vb B=-\vb N\cdot\vb B'=\tau}$。三个分量合起来，就是中间一条。
:::

### 一般参数下的挠率

很多曲线写不出:term[弧长参数化]{id="math.differential-geometry.arc-length-parametrization"}（arc-length parametrization），就用原来的参数$t$。

::anchor{id="thm-torsion-formula"}
**定理**　设$\vb r(t)$是:term[正则曲线]{id="math.differential-geometry.regular-curve"}。在${\kappa>0}$的点，:term[挠率]{id="math.differential-geometry.torsion"}${\tau=\frac{(\vb r'\times\vb r'')\cdot\vb r'''}{|\vb r'\times\vb r''|^2}}$。

读法：分子是$\vb r'$、$\vb r''$、$\vb r'''$的混合积（scalar triple product）。前两个都和密切平面平行，$\vb r'''$也平行时分子是$0$，这一刻不扭。证明见第 5 题。

### 不扭的曲线是平的

::anchor{id="thm-planar-curve"}
**定理**　设以弧长为参数的:term[正则曲线]{id="math.differential-geometry.regular-curve"}$\vb r(s)$处处${\kappa>0}$。则它的:term[挠率]{id="math.differential-geometry.torsion"}处处为$0$，当且仅当整条曲线落在一个平面里。

读法：一直弯着又不扭，就是平的。

:::proof
**证明思路**：只看一个方向。挠率处处为零时，${\vb B'=\vb 0}$，$\vb B$是常向量。记它为$\vb B_0$。于是${(\vb r\cdot\vb B_0)'=\vb T\cdot\vb B_0=0}$，${\vb r\cdot\vb B_0}$是常数。

这说明曲线在以$\vb B_0$为法向量的一个平面里。另一个方向和完整的证明，见第 5 题。
:::

### 曲率和挠率定下曲线

回到开头的问题：圆的:term[挠率]{id="math.differential-geometry.torsion"}是$0$，螺旋线的不是（例 1）。反过来，:term[曲率]{id="math.differential-geometry.curvature"}和挠率合起来，就把曲线定死了。

::anchor{id="thm-fundamental-curves"}
**曲线论基本定理**（fundamental theorem of the local theory of curves）　给定区间上各阶导数都连续的函数${\kappa(s)>0}$和$\tau(s)$。以$s$为弧长参数、曲率和挠率分别是它们的曲线一定存在。两条这样的曲线，经一次转动加一次平移就能重合。

读法：怎样弯、怎样扭说定了，曲线的样子也就定了。

道理是：:term[弗雷内公式]{id="math.differential-geometry.frenet-formulas"}是$\vb T$、$\vb N$、$\vb B$满足的线性方程组，系数连续。先用转动加平移，把两条曲线开头一点的位置和:term[弗雷内标架]{id="math.differential-geometry.frenet-frame"}对齐。两个都是右手标架，对得齐。

由[解的存在唯一性](lesson:math.ode.existence-uniqueness#thm-systems)那条定理，这时解只有一个，标架和曲线都重合。那条定理只管开头一点附近。整个区间上的存在唯一、三个向量一直两两垂直，都要另证，这里不证。

## 几何图像

![斜着看的一条螺旋线，绕竖直的轴盘旋上升一圈半，朝前的部分画实线，绕到后面的部分画浅色虚线，轴画成竖直的虚线。线上三个圆点各画一组三个箭头，两个点在朝前的实线上，一个点在后面的虚线上。蓝色的顺着曲线的走向，绿色的水平地指向轴，橙色的大致朝上：前面两个点的稍稍歪向左，后面那个点的稍稍歪向右。右边的图例写着蓝色 T 是单位切向量，绿色 N 是主法向量、指向轴，橙色 B 是副法向量。](frenet.svg)

螺旋线上画了三个点的:term[弗雷内标架]{id="math.differential-geometry.frenet-frame"}：蓝色是$\vb T$，绿色是$\vb N$，橙色是$\vb B$。三个点的$\vb N$都水平地指向轴。三个箭头在空间里一样长，斜着看才显得长短不一。

$\vb B$大致朝上，歪向和前进相反的一侧。前面两个点往右走，$\vb B$歪向左。后面那个点往左走，$\vb B$歪向右。$\vb B$就这样跟着曲线绕轴转，密切平面也跟着转。

## 例题

### 例 1　DNA 的双螺旋有多扭

细胞里的 DNA 多是 B 型双螺旋，每条主链近似是右手螺旋线。右手螺旋是说：右手拇指指着沿轴前进的方向，四指弯的方向就是它绕的方向。主链离轴约$1\,\mathrm{nm}$，每绕一圈升高约$3.4\,\mathrm{nm}$，这是真实数据的约数。

求螺旋线${\vb r(t)=(a\cos t,\ a\sin t,\ bt)}$（${a>0}$）的:term[弗雷内标架]{id="math.differential-geometry.frenet-frame"}和:term[挠率]{id="math.differential-geometry.torsion"}，再代入 DNA 的数。

**为什么想到这么做**：速率是常数${c=\sqrt{a^2+b^2}}$。对弧长求导，就是对$t$求导再除以$c$。

**推导**：${\vb T=\frac1c(-a\sin t,\ a\cos t,\ b)}$，对$s$求导，

$$
\vb T'(s)=\frac a{c^2}(-\cos t,\ -\sin t,\ 0).
$$

所以:term[曲率]{id="math.differential-geometry.curvature"}是$\frac a{c^2}$，:term[主法向量]{id="math.differential-geometry.principal-normal"}${\vb N=(-\cos t,\ -\sin t,\ 0)}$水平地指向轴。作叉积，

$$
\vb B=\vb T\times\vb N=\frac1c(b\sin t,\ -b\cos t,\ a).
$$

再对$s$求导，

$$
\vb B'(s)=\frac b{c^2}(\cos t,\ \sin t,\ 0)=-\frac b{a^2+b^2}\vb N.
$$

所以挠率处处是${\tau=\frac b{a^2+b^2}}$。${b>0}$时是右手螺旋，挠率为正。${b<0}$时是左手螺旋，挠率为负。

代入${a=1}$、${2\pi b=3.4}$，单位是 nm，得${b\approx0.541}$。于是

$$
\kappa\approx0.77\,\mathrm{nm^{-1}},\qquad\tau\approx0.42\,\mathrm{nm^{-1}}.
$$

沿主链每走$1\,\mathrm{nm}$，密切平面转约$0.42$弧度，约$24^\circ$。开头说的「右手」，用数说就是挠率为正。

### 例 2　弯丝机弯出的钢丝圈

数控弯丝机按程序把钢丝弯成一圈，中线是

$$
\vb r(t)=(\cos t+\sin t,\ \cos t-\sin t,\ 2\sin t),\qquad0\le t\le2\pi.
$$

三个坐标都在变，像是拧着的。这圈钢丝能平放在桌上、处处贴着桌面吗？

**为什么想到这么做**：处处贴着桌面，就是整圈在一个平面里。照上面的定理，查:term[曲率]{id="math.differential-geometry.curvature"}处处不为零、:term[挠率]{id="math.differential-geometry.torsion"}处处为零。

**推导**：求两次导，得${\vb r''=-\vb r}$，于是${\vb r'''=-\vb r'}$。叉积和自己的因子垂直，所以混合积

$$
(\vb r'\times\vb r'')\cdot\vb r'''=-(\vb r'\times\vb r'')\cdot\vb r'=0.
$$

直接算得${\vb r'\times\vb r''=(2,\ -2,\ -2)}$，处处不为零，所以曲率处处为正。

于是挠率处处为零，钢丝圈是平的。它的$\vb B$沿$(1,-1,-1)$的方向。平面又过点$(1,1,0)$，所以是${x-y-z=0}$。

钢丝圈没有拧，只是斜放着，放倒就处处贴着桌面。

## 常见误区

- 「把钢丝绕着自己拧几圈，它的:term[挠率]{id="math.differential-geometry.torsion"}就变了。」挠率只看曲线的形状，这里就是钢丝中线的形状。中线没动，:term[曲率]{id="math.differential-geometry.curvature"}和挠率就都没变。拧进去的是钢丝材料的扭转，不是曲线的。
