---
id: math.differential-geometry.second-fundamental-form
title: |
  第二基本形式与法曲率
goal: |
  会求曲面的第二基本形式，并用它求曲面上曲线的法曲率。
prerequisites: [math.differential-geometry.first-fundamental-form, math.differential-geometry.curvature]
minutes: 29
summary: |
  按参数化自带的$\vb n$，曲线的法曲率只由切方向$\vb w$定，等于$\frac{\mathrm{II}(\vb w)}{\mathrm I(\vb w)}$。
status: reviewed
---

## 这一节要回答的问题

测量员把水准仪调平，设想他能看清$1$千米外竖着的一根标尺。视线明明是水平的，打在标尺上的那一点，海拔却比望远镜高了约$8$厘米。这还没算空气让光线变弯。高出的这一截是从哪来的？

品客薯片往一个方向向上翘，往另一个方向向下弯。中间有没有一点也不弯的方向？

## 讲解

### 地面离开切平面有多快

把地球看成半径为$R$的球，水准仪放在点$p$。水平的视线落在$p$处的切平面（tangent plane）里。沿地面走出弧长（arc length）$s$，地面比这个平面低

$$
R-R\cos\frac sR=2R\sin^2\frac s{2R}\approx\frac{s^2}{2R}.
$$

约等号用的是$x$很小时$\sin x\approx x$。代入${s=1\,\mathrm{km}}$、${R=6371\,\mathrm{km}}$，得约$7.8\,\mathrm{cm}$。视线伸出$1$千米，地面就落下约$8$厘米。伸出$2$千米，落下的是$1$千米时的$4$倍。

别的曲面上，往不同方向走，落得一样快吗？设曲面上的:term[正则曲线]{id="math.differential-geometry.regular-curve"}（regular curve）$\vb r(s)$以弧长为参数，${\vb r(0)=p}$。记$\vb n$为曲面在$p$处的单位法向量，曲线离切平面的高度是${h(s)=\bigl(\vb r(s)-p\bigr)\cdot\vb n}$。

$\vb r'(0)$在切平面里，所以${h(0)=h'(0)=0}$。曲线离开切平面多快，看${h''(0)=\vb r''(0)\cdot\vb n}$。旁白：$s$很小时${h(s)\approx\frac12h''(0)\,s^2}$，这由一元的:term[泰勒公式]{id="math.calculus.taylor-formula"}（Taylor's formula）得到。

用:term[局部参数化]{id="math.differential-geometry.local-parametrization"}（local parametrization）把曲线写成$\vb r\bigl(u(s),v(s)\bigr)$。$u$、$v$的二阶导数也连续，道理同[正则曲面与切平面](lesson:math.differential-geometry.regular-surfaces)第 6 题，这里不细说。由链式法则（chain rule），

$$
\vb r''=\vb r_{uu}u'^2+2\vb r_{uv}u'v'+\vb r_{vv}v'^2+\vb r_uu''+\vb r_vv''.
$$

最后两项在切平面里，点乘$\vb n$是零。离开切平面的快慢，只和$\vb r_{uu}$、$\vb r_{uv}$、$\vb r_{vv}$的法向分量有关。

### 第二基本形式

::anchor{id="def-second-fundamental-form"}
设$\vb r(u,v)$是:term[正则曲面]{id="math.differential-geometry.regular-surface"}（regular surface）$S$的:term[局部参数化]{id="math.differential-geometry.local-parametrization"}，单位法向量${\vb n=\frac{\vb r_u\times\vb r_v}{|\vb r_u\times\vb r_v|}}$。记${L=\vb r_{uu}\cdot\vb n}$，${M=\vb r_{uv}\cdot\vb n}$，${N=\vb r_{vv}\cdot\vb n}$。:term[切向量]{id="math.differential-geometry.tangent-vector"}（tangent vector）${\vb w=\xi\vb r_u+\eta\vb r_v}$的二次式${\mathrm{II}(\vb w)=L\xi^2+2M\xi\eta+N\eta^2}$叫作$S$的:term[第二基本形式]{id="math.differential-geometry.second-fundamental-form"}（second fundamental form），常写成${\mathrm{II}=L\,\dd u^2+2M\,\dd u\,\dd v+N\,\dd v^2}$。

读法：曲线以弧长为参数、切向量是$\vb w$时，$\mathrm{II}(\vb w)$就是$h''(0)$。它量的是曲面沿$\vb w$往$\vb n$那一侧弯了多少。

为什么只取法向分量：切向部分和参数的取法有关。平面用极坐标（polar coordinates）写成$(\rho\cos\psi,\ \rho\sin\psi,\ 0)$，${\vb r_{\psi\psi}\ne\vb 0}$，平面却一点也不弯。法向分量才量得出曲面本身的弯曲。

边界情况：$\vb n$换成反方向，三个系数全变号。平面上三个二阶偏导数都在平面里，所以${\mathrm{II}=0}$。注意：系数$N$是一个数，和:term[主法向量]{id="math.differential-geometry.principal-normal"}（principal normal）$\vb N$不是一回事。

球面照[第一基本形式](lesson:math.differential-geometry.first-fundamental-form)一节写成${\vb r(\theta,\varphi)=(a\sin\theta\cos\varphi,\ a\sin\theta\sin\varphi,\ a\cos\theta)}$，自带的$\vb n$是$\frac{\vb r}a$，朝外。求导可得${\vb r_{\theta\theta}=-\vb r}$，又$\vb r_{\theta\varphi}$垂直于$\vb r$。$\vb r_{\varphi\varphi}$点乘$\vb n$得$-a\sin^2\theta$。所以

$$
L=-a,\qquad M=0,\qquad N=-a\sin^2\theta.
$$

和:term[第一基本形式]{id="math.differential-geometry.first-fundamental-form"}（first fundamental form）${\mathrm I=a^2(\dd\theta^2+\sin^2\theta\,\dd\varphi^2)}$比，${\mathrm{II}=-\frac1a\mathrm I}$。

### 法曲率

::anchor{id="def-normal-curvature"}
设$\vb r(s)$是:term[正则曲面]{id="math.differential-geometry.regular-surface"}$S$上以弧长为参数的曲线，$\vb n$是$S$的单位法向量。${\kappa_n=\vb r''(s)\cdot\vb n}$叫作这条曲线在这一点的:term[法曲率]{id="math.differential-geometry.normal-curvature"}（normal curvature）。

读法：$\vb r''$里垂直于曲面的那一部分，也就是曲线随曲面离开切平面的快慢。

为什么要它：$\vb r''$的长度是:term[曲率]{id="math.differential-geometry.curvature"}（curvature）。曲线弯，一部分是曲面逼着它弯，一部分是它在曲面上自己拐弯，法曲率只取前一部分。边界情况：曲面上的直线${\vb r''=\vb 0}$，法曲率是$0$。平面上的曲线，法曲率也都是$0$。

::anchor{id="thm-normal-curvature"}
**定理**　设$\vb w$是$T_pS$里的非零向量，$S$上过$p$的:term[正则曲线]{id="math.differential-geometry.regular-curve"}在$p$处的:term[切向量]{id="math.differential-geometry.tangent-vector"}和$\vb w$平行。它在$p$处的法曲率（按:term[局部参数化]{id="math.differential-geometry.local-parametrization"}$\vb r$自带的$\vb n$算）是${\kappa_n=\frac{\mathrm{II}(\vb w)}{\mathrm I(\vb w)}}$。

读法：法曲率只看方向，不看是哪条曲线。所以$\vb n$取同一侧时，${\mathrm{II}(\vb w)=\kappa_n\mathrm I(\vb w)}$和参数的取法无关。

:::proof
**证明思路**：以弧长为参数，$p$处的切向量$\vb r'$是单位向量，和$\vb w$平行。把$\vb r''$的展开式点乘$\vb n$，得${\kappa_n=\mathrm{II}(\vb r')=\frac{\mathrm{II}(\vb r')}{\mathrm I(\vb r')}}$。$\vb w$换成$c\vb w$，分子、分母都乘上$c^2$，比值不变。完整的证明见第 5 题。
:::

球面上取朝外的$\vb n$，往哪个方向都有${\kappa_n=-\frac1a}$。球面往各个方向弯得一样，都弯向球心，离开朝外的$\vb n$，所以是负的。取朝里的$\vb n$，就都是$\frac1a$。

### 默尼耶定理

::anchor{id="thm-meusnier"}
**定理（默尼耶定理，Meusnier's theorem）**　设曲面上的:term[正则曲线]{id="math.differential-geometry.regular-curve"}在$p$处:term[曲率]{id="math.differential-geometry.curvature"}${\kappa>0}$，:term[主法向量]{id="math.differential-geometry.principal-normal"}$\vb N$和曲面的单位法向量$\vb n$成角$\theta$，则${\kappa_n=\kappa\cos\theta}$。若${\kappa_n\ne0}$，过$p$、切方向相同、曲率不为零的曲线，:term[密切圆]{id="math.differential-geometry.osculating-circle"}（osculating circle）都落在球心为${p+\frac1{\kappa_n}\vb n}$、半径为$\frac1{|\kappa_n|}$的同一个球面上。

读法：切方向定了，:term[法曲率]{id="math.differential-geometry.normal-curvature"}就定了。法曲率不为零时，曲线的主法向量和$\vb n$斜得越厉害，它自己就弯得越厉害。

:::proof
**证明思路**：以弧长为参数时${\vb r''=\kappa\vb N}$，两边点乘$\vb n$。后一半见第 6 题。
:::

这条定理以 18 世纪后期的法国人默尼耶命名。

::anchor{id="def-normal-section"}
过$p$、含$\vb n$和$\vb w$的平面，和曲面交出的曲线，叫作沿$\vb w$的法截线（normal section）。

为什么起名：法截线曲率不为零时，主法向量和$\vb n$在同一条直线上。所以它的曲率总是$|\kappa_n|$，同一个切方向上，没有曲线比它弯得更少。边界情况：圆柱面的母线（generatrix）是沿母线方向的法截线，${\kappa_n=0}$。

## 几何图像

![两幅并排的图。左图是地面的剖面：一段向右下方弯的圆弧是地面，左端的圆点标着 p；从 p 向右画一条水平的强调色直线，标着「水平视线」，它是圆弧在 p 处的切线；右边一根粗线是标尺，沿它脚下那一点的铅垂线（指向圆弧圆心的方向）立在地面上，因为弯曲画得夸张，看上去向右斜，旁边标着「标尺」；标尺左边一条和它平行、两头带箭头的短线段标着 h，是沿铅垂线从地面量到视线的距离；上方一条两端带短竖线的线段从 p 到标尺，标着 d。左图下方写着：水准测量（弯曲画得很夸张）。右图是一个球，从斜上方看，顶上一点标着 p，那里画一块浅色的切平面；从 p 向上的箭头标着粗体的 n，向右下方、贴着切平面的箭头标着粗体的 w。较粗的线是过 p、沿 w 方向的一个大圆，引线标着「大圆（法截线）」；强调色的是过 p、在 p 处和大圆相切、往前倾的一个小圆，引线标着「斜着切出的小圆」；大圆转到背面的部分画虚线。右图下方写着：球面上同一切方向的两条截线。](sections.svg)

左图是开头的水准测量，长短不按比例。标尺沿它脚下的铅垂线立着，弯曲画得夸张，它才显得斜。地面离开水平视线，高度$h$大约和$d^2$成正比。

右图的两条截线过同一点$p$，切方向都是$\vb w$。斜着切出的小圆比大圆弯，可两者的:term[法曲率]{id="math.differential-geometry.normal-curvature"}一样，这就是默尼耶定理。

## 例题

### 例 1　品客薯片的两个弯

品客薯片的形状近似双曲抛物面（hyperbolic paraboloid）。把中心放在原点、取适当的长度单位，它是${z=\frac{x^2-y^2}2}$。取朝上的单位法向量，求原点处沿各个方向的:term[法曲率]{id="math.differential-geometry.normal-curvature"}。

**为什么想到这么做**：先按定义求$L$、$M$、$N$，再用法曲率的定理。

**推导**：用$(x,y)$作参数，${\vb r=\bigl(x,\ y,\ \frac{x^2-y^2}2\bigr)}$。在原点，${\vb r_x=(1,0,0)}$，${\vb r_y=(0,1,0)}$，所以${\vb n=(0,0,1)}$朝上。

又${\vb r_{xx}=(0,0,1)}$，${\vb r_{xy}=\vb 0}$，${\vb r_{yy}=(0,0,-1)}$。所以${L=1}$，${M=0}$，${N=-1}$。原点处${\mathrm I=\dd x^2+\dd y^2}$。

和$x$轴成角$\alpha$的单位向量是${\vb w=(\cos\alpha,\sin\alpha,0)}$，所以

$$
\kappa_n=\cos^2\alpha-\sin^2\alpha=\cos2\alpha.
$$

沿$x$轴${\kappa_n=1}$，往$\vb n$那一侧，也就是向上弯。沿$y$轴是$-1$，向下弯。${\alpha=45^\circ}$时${\kappa_n=0}$，这个方向不弯。薯片上正好躺着直线${y=x}$、${z=0}$，${\alpha=135^\circ}$的方向也一样。

### 例 2　斜切香肠

香肠近似半径${a=1.5\,\mathrm{cm}}$的圆柱面。刀面和香肠的轴成$30^\circ$，斜着切下去，切口是椭圆。求切口在长轴端点（最尖处）和短轴端点处的:term[曲率半径]{id="math.differential-geometry.radius-of-curvature"}（radius of curvature）。

**为什么想到这么做**：切口是曲面上的曲线。先求圆柱面的:term[法曲率]{id="math.differential-geometry.normal-curvature"}，再看切口的:term[主法向量]{id="math.differential-geometry.principal-normal"}斜了多少，用默尼耶定理。

**推导**：用$(z,\varphi)$作参数，${\vb r=(a\cos\varphi,\ a\sin\varphi,\ z)}$，$z$轴是香肠的轴。${\vb r_z\times\vb r_\varphi}$指向轴，所以$\vb n$朝里。求导可得

$$
L=M=0,\quad N=a,\qquad E=1,\quad F=0,\quad G=a^2.
$$

和轴成角$\gamma$的单位切向量是${\cos\gamma\,\vb r_z+\frac{\sin\gamma}a\vb r_\varphi}$，所以${\kappa_n=\frac{\sin^2\gamma}a}$。沿轴不弯，绕着轴的方向弯得最厉害。

最尖处的:term[切向量]{id="math.differential-geometry.tangent-vector"}绕着轴，${\kappa_n=\frac1a}$。切口的主法向量$\vb N$在刀面里，指向椭圆中心。$\vb n$在横截面里指向轴，和$\vb N$的夹角就是刀面和横截面的夹角$60^\circ$。由默尼耶定理，

$$
\kappa=\frac{\kappa_n}{\cos60^\circ}=\frac2a,
$$

曲率半径是${\frac a2=0.75\,\mathrm{cm}}$。

短轴端点处，切口的切向量在刀面里，和轴成$30^\circ$，所以${\kappa_n=\frac{\sin^230^\circ}a=\frac1{4a}}$。刀面在这里含着$\vb n$，切口是法截线，:term[曲率]{id="math.differential-geometry.curvature"}就是$\frac1{4a}$，曲率半径是${4a=6\,\mathrm{cm}}$。

尖头弯得是香肠横截面那个圆的$2$倍，两侧却平得多。椭圆的半轴是$1.5\,\mathrm{cm}$和$3\,\mathrm{cm}$，用曲率的公式直接算顶点处，结果一样。

## 常见误区

- 「:term[法曲率]{id="math.differential-geometry.normal-curvature"}就是这条曲线的:term[曲率]{id="math.differential-geometry.curvature"}。」由默尼耶定理，两者差一个因子$\cos\theta$。:term[主法向量]{id="math.differential-geometry.principal-normal"}斜着时，法曲率的绝对值比曲率小。平面上半径为$1$的圆，曲率是$1$，法曲率却是$0$。
- 「$L$、$M$、$N$只由曲面定，换参数也不变。」球面改用${\psi=\frac\varphi2}$作参数，$N$和$G$都变成原来的 4 倍。不变的是法曲率，以及$\vb n$不反向时$\mathrm{II}(\vb w)$的值。
