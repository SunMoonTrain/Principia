---
id: math.differential-geometry.curvature
title: |
  曲线的曲率
goal: |
  会计算平面曲线和空间曲线的曲率，并把它解释成切向量转动的快慢。
prerequisites: [math.differential-geometry.regular-curves, math.linear-algebra.cross-product]
minutes: 27
summary: |
  正则曲线的曲率是单位切向量对弧长转动的快慢：$\kappa=|\vb r''(s)|$。
status: reviewed
---

## 这一节要回答的问题

开车过弯，方向盘该打多少？同一个弯，开得快和开得慢，要打的一样吗？

挂起的链条越往两边越陡。它是不是也越往两边弯得越厉害？

## 讲解

### 朝向转得多快

过弯时，车头的朝向在转。把路写成:term[弧长参数化]{id="math.differential-geometry.arc-length-parametrization"}（arc-length parametrization）$\vb r(s)$，车头的朝向就是单位切向量（unit tangent vector）${\vb T(s)=\vb r'(s)}$。

量弯得多厉害，要看每走一米，朝向转过多少弧度。按每秒算不行：同一个弯，开得越快，每秒转得越多。半径$R$的圆，走一圈是$2\pi R$米，朝向转过$2\pi$。所以每米转$\frac1R$弧度。

::anchor{id="def-curvature"}
设$\vb r(s)$是以弧长为参数的:term[正则曲线]{id="math.differential-geometry.regular-curve"}（regular curve）。${\kappa(s)=|\vb T'(s)|=|\vb r''(s)|}$叫作它在这一点的:term[曲率]{id="math.differential-geometry.curvature"}（curvature）。

读法：$\vb T$是单位向量，端点离原点总是$1$。平面曲线的$\vb T$在单位圆上走，空间曲线的在单位球面上走。$\vb T$转过小角$\Delta\theta$时，端点约挪动$\Delta\theta$。所以$|\vb T'(s)|$正是朝向每走单位长度转过的弧度。

为什么用弧长：车速变了，弯还是那个弯。两个弧长参数化只差${s\mapsto\pm s+c}$，$\vb r''$不变，曲率也不变。

边界情况：直线的$\vb T$不变，曲率处处是$0$。$(t^3,t^2)$在原点有尖角，朝向在那里一下子掉头，谈不上每米转多少。所以曲率只对正则曲线定义。

### 主法向量与密切圆

$|\vb T|=1$，由[空间曲线：速度与弧长](lesson:math.vector-calculus.space-curves)例 2，$\vb T'$和$\vb T$垂直。:term[曲率]{id="math.differential-geometry.curvature"}不为$0$时，把$\vb T'$的方向单独记下来。

::anchor{id="def-principal-normal"}
设${\kappa(s)>0}$。单位向量${\vb N(s)=\frac{\vb T'(s)}{\kappa(s)}}$叫作:term[主法向量]{id="math.differential-geometry.principal-normal"}（principal normal）。它和$\vb T$垂直，指向曲线弯向的那一侧。

为什么这样定义：曲率只说弯得多厉害，$\vb N$说往哪边弯。过弯时，它从车指向弯道内侧。边界情况：${\kappa=0}$处没有主法向量，直线往哪边都不弯。

方向盘固定在一个角度，车不打滑时会绕一个圆走（第 6 题）。过弯的每一刻，都有一个和路贴得最紧的圆。

::anchor{id="def-osculating-circle"}
设${\kappa>0}$。$\frac1\kappa$叫作:term[曲率半径]{id="math.differential-geometry.radius-of-curvature"}（radius of curvature），点$\vb r+\frac1\kappa\vb N$叫作曲率中心（center of curvature）。在$\vb T$、$\vb N$所在的平面里，以曲率中心为圆心、$\frac1\kappa$为半径的圆，叫作:term[密切圆]{id="math.differential-geometry.osculating-circle"}（osculating circle）。

为什么这样定义：密切圆过这一点，切线、曲率、弯的方向都和曲线一样。这样的圆只有一个，它和曲线贴得最紧，这里不证。边界情况：${\kappa=0}$处没有密切圆，半径无穷大的「圆」就是切线。

回到开头的问题。把车看成轮子只沿自己的朝向滚、不往侧面滑的理想模型，车慢时差不多如此。这时方向盘打多少只看密切圆多大，也就是看曲率，和车速无关。

真车开快了，轮胎受侧向力会有一点侧偏，同一个弯要多打一点。可决定打多少的，主要仍是路的曲率。

### 一般参数下的公式

很多曲线的:term[弧长参数化]{id="math.differential-geometry.arc-length-parametrization"}写不出来。这时就用原来的参数$t$。

::anchor{id="thm-curvature-formula"}
**定理**　设$\vb r(t)$是:term[正则曲线]{id="math.differential-geometry.regular-curve"}，速率（speed）${v=|\vb r'(t)|}$。下面的$\kappa$、$\vb T$、$\vb N$都取在同一点。在${\kappa>0}$处，${\vb r''=v'\vb T+\kappa v^2\vb N}$。在每一点，${\kappa=\frac{|\vb r'\times\vb r''|}{|\vb r'|^3}}$。

读法：$t$是时间时，$\vb r''$是加速度（acceleration）。沿$\vb T$的部分改变快慢，沿$\vb N$的部分$\kappa v^2$改变方向，就是向心加速度。

:::proof
**证明思路**：${\vb r'=v\vb T}$。由链式法则（chain rule），${\frac{\dd\vb T}{\dd t}=v\,\vb T'(s)=\kappa v\vb N}$。再用乘积的求导法则（product rule），就得到$\vb r''$的式子。

两边和${\vb r'=v\vb T}$作叉积（cross product）。${\vb T\times\vb T=\vb 0}$。$\vb T$、$\vb N$是互相垂直的单位向量，所以${|\vb T\times\vb N|=1}$。于是${|\vb r'\times\vb r''|=\kappa v^3}$。

${\kappa=0}$的点和完整的证明，见第 5 题。
:::

### 平面曲线的有向曲率

平面上分得出左拐、右拐。把$\vb T$逆时针转$90^\circ$，记作$J\vb T$。$\vb T'$和$\vb T$垂直，所以它是$J\vb T$的倍数。

::anchor{id="def-signed-curvature"}
设平面上的:term[正则曲线]{id="math.differential-geometry.regular-curve"}$\vb r(s)$以弧长为参数。由${\vb T'(s)=k(s)\,J\vb T(s)}$定出的数$k(s)$，叫作有向曲率（signed curvature）。

读法：${|k|=\kappa}$，左拐时${k>0}$，右拐时${k<0}$。把$\vb T$写成$(\cos\theta,\sin\theta)$，$\theta$是方向角。$\theta$可导时${\vb T'=\theta'J\vb T}$，所以${k=\theta'}$：方向角每走单位长度转过的弧度，逆时针为正。

为什么要它：:term[曲率]{id="math.differential-geometry.curvature"}分不出左右，$k$分得出。边界情况：空间曲线没有有向曲率。同一个弯，从上面看是左拐，从下面看就是右拐。平面上用$J$约定了逆时针，也就约定了从哪一侧看，空间里没有公认的一侧。

把平面向量补上第三个分量$0$，$\vb r'\times\vb r''$就只有第三个分量${x'y''-x''y'}$。由上面的定理，$|k|$等于它的绝对值除以$v^3$。正负也对得上（第 5 题）：

$$
k=\frac{x'y''-x''y'}{(x'^2+y'^2)^{3/2}}.
$$

函数$y=f(x)$的图像以$x$为参数，${k=\frac{f''}{(1+f'^2)^{3/2}}}$。所以$f''$大，曲线不一定弯得厉害：陡的地方，分母会把它压下去。

## 几何图像

:::anim{component="function-plot"}
range: { x: [-4, 4], y: [-0.4, 4.4] }
functions:
  - expr: "cosh(x)"
    label: |
      悬链线$y=\frac12(e^x+e^{-x})$
  - expr: "2*cosh(u) - sqrt(max(0, cosh(u)^4 - (x - u + sinh(u)*cosh(u))^2)) + 0*sqrt(1.01*cosh(u)^2 - abs(x - u + sinh(u)*cosh(u)))"
    label: |
      切点处密切圆的下半
points:
  - { x: "u", y: "cosh(u)" }
  - { x: "u - sinh(u)*cosh(u)", y: "2*cosh(u)" }
sliders:
  - name: u
    min: 0
    max: 1.4
    step: 0.1
    default: 0.6
    label: |
      切点的横坐标$u$
:::

蓝色是例 1 的悬链线（catenary），取${a=1}$。橙色是切点处:term[密切圆]{id="math.differential-geometry.osculating-circle"}的下半，两个圆点是切点和曲率中心。两轴按大致相同的比例画，圆看上去是圆。

拖动$u$，切点往右挪，圆越变越大，悬链线越往外越直。${u=0}$时圆贴在最低点，:term[曲率半径]{id="math.differential-geometry.radius-of-curvature"}最小。

## 例题

### 例 1　越陡越直的悬链线

两端挂起的链条是悬链线$y=\frac a2\bigl(e^{x/a}+e^{-x/a}\bigr)$，${a>0}$。它越往两边越陡，是不是也越弯？求它的:term[曲率]{id="math.differential-geometry.curvature"}，再写成从最低点量起的链长$s$的函数。

**为什么想到这么做**：曲线是函数的图像，用图像的公式。链长在[正则曲线与弧长参数](lesson:math.differential-geometry.regular-curves)例 1 算过，拿来代入。

**推导**：记${w=e^{x/a}}$。那一例算过${1+y'(x)^2=\frac14(w+w^{-1})^2}$，也就是$\frac{y^2}{a^2}$。再求一次导，${y''(x)=\frac{w+w^{-1}}{2a}=\frac y{a^2}}$。于是

$$
\kappa=\frac{y/a^2}{(y/a)^3}=\frac a{y^2}.
$$

最低点$y=a$，曲率是$\frac1a$，:term[曲率半径]{id="math.differential-geometry.radius-of-curvature"}正好是$a$。往两边走，$y$变大，曲率按$y^2$的倒数变小。

那一例还得出${y^2=s^2+a^2}$，所以${\kappa(s)=\frac a{a^2+s^2}}$。沿链条走出$10a$，曲率只剩最低点的$\frac1{101}$。

$y''$越往两边越大，曲率却越来越小。$y''$大，说的是斜率涨得快。可陡的地方斜率再涨，朝向也几乎不转。

### 例 2　螺旋形停车坡道

停车楼里盘旋上升的坡道，车道中线是螺旋线（helix）$\vb r(t)=(a\cos t,\ a\sin t,\ bt)$，${a>0}$。设中线的半径是$10$米，每绕一圈升高$3$米。求它的:term[曲率]{id="math.differential-geometry.curvature"}，和平地上半径$10$米的圆比一比。

**为什么想到这么做**：$t$不是弧长。用一般参数的公式，只要求两次导、作一次叉积。

**推导**：

$$
\vb r'=(-a\sin t,\ a\cos t,\ b),\qquad\vb r''=(-a\cos t,\ -a\sin t,\ 0).
$$

叉积是$(ab\sin t,\ -ab\cos t,\ a^2)$，长度是$a\sqrt{a^2+b^2}$。又${|\vb r'|=\sqrt{a^2+b^2}}$，所以

$$
\kappa=\frac{a\sqrt{a^2+b^2}}{(a^2+b^2)^{3/2}}=\frac a{a^2+b^2}.
$$

曲率处处一样。${b=0}$时退成半径$a$的圆。$b$越大，坡越陡，弯得越缓。

代入数：${2\pi b=3}$，$b\approx0.477$，${a=10}$。算得$\kappa\approx0.0998$（$\mathrm{m^{-1}}$），:term[曲率半径]{id="math.differential-geometry.radius-of-curvature"}约$10.02$米。坡道只比平地上的圆缓了千分之二，绕起来几乎一样急。

## 常见误区

- 「$y''$越大，曲线弯得越厉害。」:term[曲率]{id="math.differential-geometry.curvature"}是$\frac{|y''|}{(1+y'^2)^{3/2}}$，还要除掉陡度的影响。例 1 的悬链线越往两边$y''$越大，曲率反而越小。
- 「曲率就是加速度的大小。」以弧长为参数时，$|\vb r''|$处处是曲率。按时间走，它一般不是曲率，还和速率$v$有关。匀速绕半径$R$的圆时，加速度的大小是$\frac{v^2}R$，曲率却是$\frac1R$。
