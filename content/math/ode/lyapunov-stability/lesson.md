---
id: math.ode.lyapunov-stability
title: |
  李雅普诺夫函数与稳定性
goal: |
  会构造类似能量的李雅普诺夫函数，并用它判断平衡点是否稳定。
prerequisites: [math.ode.nonlinear-systems, math.vector-calculus.gradient]
minutes: 28
summary: |
  找一个像能量的$V$：沿解不增则稳定，严格减小则渐近稳定。
status: reviewed
---

## 这一节要回答的问题

碗底的小球，没有摩擦时轻轻一碰，会一直来回滚。有摩擦时，它会慢慢停回碗底。两种情况都该叫「稳定」，可只有后一种，球最后回到了:term[平衡点]{id="math.ode.equilibrium-point"}（equilibrium point）。

要说清这件事，不必解出球怎样滚，看能量就够了：能量不会变多，球就跑不远。没有球、也没有碗的方程组，能不能照样办？有些平衡点，[非线性系统与线性化](lesson:math.ode.nonlinear-systems)里的:term[线性化]{id="math.ode.linearization"}（linearization）判断不了。能不能给它们也造一个「能量」？

## 讲解

### 稳定与渐近稳定

::anchor{id="def-lyapunov-stable"}
设$\vb x^*$是$\vb x'=\vb f(\vb x)$的:term[平衡点]{id="math.ode.equilibrium-point"}。如果对任意$\varepsilon>0$，都有$\delta>0$，使从$|\vb x(0)-\vb x^*|<\delta$出发的解对所有$t\ge0$都满足$|\vb x(t)-\vb x^*|<\varepsilon$，就说$\vb x^*$是:term[稳定]{id="math.ode.lyapunov-stable"}的（stable，也叫李雅普诺夫稳定，Lyapunov stable），否则说它不稳定（unstable）。如果$\vb x^*$稳定，并且附近出发的解在$t\to+\infty$时都趋于$\vb x^*$，就说它:term[渐近稳定]{id="math.ode.asymptotically-stable"}（asymptotically stable）。

读法：稳定，就是轻轻推一下不会跑远。渐近稳定，就是不但不跑远，最后还会回来。

为什么这样定义：「不跑远」要说清楚多远。你先画一个圈，半径$\varepsilon$随你定，多小都行。只要出发时离得足够近，解就一直待在这个圈里。

边界情况：平面上的:term[中心]{id="math.ode.center"}（center）是稳定而不渐近稳定的。附近的解绕着它转，不跑远，也不靠近。没有摩擦的小球就是这样，[小振动与简正坐标](lesson:physics.analytical-mechanics.small-oscillations)里没有阻尼时的:term[稳定平衡点]{id="physics.newtonian-mechanics.stable-equilibrium"}（stable equilibrium point）也是。

[自治方程与平衡点](lesson:math.ode.autonomous-equations#def-stability)里，把渐近稳定简称为稳定。那里的方程是一维的。平衡点孤立（附近没有别的平衡点）时，一维的稳定和渐近稳定确实是一回事，见第 6 题。到了平面上，两者就要分开说。

### 李雅普诺夫函数

设$V(\vb x)$有连续的偏导数（partial derivative），$\vb x(t)$是一个解。由链式法则（chain rule），$V$沿着这个解的变化率是

$$
\frac{\dd}{\dd t}V(\vb x(t))=\nabla V\cdot\vb f(\vb x) .
$$

$\nabla V$是$V$的梯度（gradient）。右边记作$\dot V(\vb x)$。它只依赖于点$\vb x$，不用解出$\vb x(t)$就能算。

::anchor{id="def-lyapunov-function"}
设$V$在:term[平衡点]{id="math.ode.equilibrium-point"}$\vb x^*$附近有连续的偏导数，$V(\vb x^*)=0$，附近别的点上$V>0$。如果在$\vb x^*$附近$\dot V=\nabla V\cdot\vb f\le0$，就说$V$是$\vb x^*$的:term[李雅普诺夫函数]{id="math.ode.lyapunov-function"}（Lyapunov function）。如果除$\vb x^*$外$\dot V<0$，就说它是严格的李雅普诺夫函数（strict Lyapunov function）。

读法：$V$像一个碗，碗底在$\vb x^*$。沿着解走，在碗里的高度只降不升。

为什么这样定义：$\vb x^*$附近$V$的等值线（level curve），通常是一圈套一圈的闭曲线。梯度$\nabla V$不为零时，垂直于等值线，指向$V$增大的那一侧，也就是圈外。${\dot V\le0}$说明速度$\vb f$和$\nabla V$成钝角或直角。所以:term[轨线]{id="math.ode.trajectory"}（trajectory）只能往圈里走，或者顺着等值线走，出不去。

边界情况：能量不变时，它也算。看没有阻尼的振子${x'=v}$、${v'=-x}$。取${V=\frac12(x^2+v^2)}$，则${\dot V=xv-vx=0}$。它是李雅普诺夫函数，但不是严格的。

::anchor{id="thm-lyapunov"}
**李雅普诺夫稳定性定理（Lyapunov stability theorem）**　设$\vb f$有连续的偏导数，$V$是平衡点$\vb x^*$的李雅普诺夫函数，则$\vb x^*$:term[稳定]{id="math.ode.lyapunov-stable"}。如果$V$是严格的李雅普诺夫函数，则$\vb x^*$:term[渐近稳定]{id="math.ode.asymptotically-stable"}。

读法：找得到一个只降不升的高度，就跑不远。高度一直在降，就回到碗底。

:::proof
**证明思路**：先看稳定。给定小的$\varepsilon$，画圆周${|\vb x-\vb x^*|=\varepsilon}$。$V$在上面的最小值$m$是正的。$V$连续，在碗底是零，所以离碗底足够近时${V<m}$。

从那里出发，$V$不增，始终小于$m$，到不了那个圆周。

再看渐近稳定。$V(\vb x(t))$单调减小，有极限${c\ge0}$。假如${c>0}$，解就始终待在${V\ge c}$的地方，离$\vb x^*$有一段距离。

那里$\dot V$有负的上界，$V$会一直降到负数，矛盾。所以${c=0}$，解趋于$\vb x^*$。

详细的证明见第 5 题。
:::

### 拉萨尔不变原理

有阻尼时，能量常常只是「不增」，不是严格减小。看有阻尼的单摆${\theta'=v}$、${v'=-\sin\theta-bv}$，${b>0}$。取能量${E=\frac12v^2+1-\cos\theta}$，算出来${\dot E=-bv^2\le0}$（例 1）。在${v=0}$的那条线上，它等于零。

李雅普诺夫稳定性定理只给出:term[稳定]{id="math.ode.lyapunov-stable"}。可用:term[线性化]{id="math.ode.linearization"}能看出，$(0,0)$是:term[渐近稳定]{id="math.ode.asymptotically-stable"}的，摆确实会停下来。差的这一步，由下面的定理补上。

::anchor{id="thm-lasalle"}
**:term[拉萨尔不变原理]{id="math.ode.lasalle-invariance-principle"}（LaSalle's invariance principle）**　设$\vb f$有连续的偏导数，$V$是:term[平衡点]{id="math.ode.equilibrium-point"}$\vb x^*$的:term[李雅普诺夫函数]{id="math.ode.lyapunov-function"}。如果在$\vb x^*$附近，除了$\vb x^*$本身，没有一个解能一直待在$\dot V=0$的点组成的集合里，则$\vb x^*$渐近稳定。

读法：能量偶尔停一下不降，不要紧。只要解没法一直停在不降的地方，能量迟早还要降，最后降到碗底。

:::proof
**证明思路**：这里不证，只说直观的道理。$V$沿着解不增，趋于某个值。解越来越靠近的那些点上，$V$不再变化。

从这样的点出发的解，要一直保持${\dot V=0}$。如果只有平衡点本身做得到，解就只能趋于它。
:::

单摆正是这样。摆到最高处的一瞬间${v=0}$，能量暂时不降。可它在那里停不住，马上又往回摆，能量接着往下降。

边界情况：没有阻尼时，每个解都一直保持${\dot V=0}$，定理的条件不满足。结论也确实不成立，摆不会停。

## 几何图像

![V = x² + y² 的四条等值线是同心圆，一条轨线从外圈出发，绕着原点一圈圈地往里走，每次穿过圆周都是从外往里。在轨线和一个圆周的交点上画了两个箭头：沿半径向外的是梯度 ∇V，沿轨线的是速度 f，两者成钝角](lyapunov-level-sets.svg)

这是例 2 的方程组${x'=-y-x^3}$、${y'=x-y^3}$，取${V=x^2+y^2}$。虚线是$V$的等值线，实线是从$(2,0)$出发的一条:term[轨线]{id="math.ode.trajectory"}。速度$\vb f$和梯度$\nabla V$成钝角，轨线每次穿过等值线都从外往里走，$V$越来越小。

:::anim{component="phase-portrait"}
system: { x: "-y - a*x^3", y: "x - a*y^3" }
range: { x: [-2.5, 2.5], y: [-2.5, 2.5] }
dt: 0.01
initial:
  - [2, 0]
  - [0, -1.5]
  - [0.5, 0]
sliders:
  - name: a
    min: -1
    max: 1
    step: 0.5
    default: 0.5
    label: |
      $a$
:::

这是${x'=-y-ax^3}$、${y'=x-ay^3}$。不论$a$取多少，原点处的:term[线性化]{id="math.ode.linearization"}都是${x'=-y}$、${y'=x}$，是:term[中心]{id="math.ode.center"}。

仍取${V=x^2+y^2}$，照例 2 那样算，${\dot V=-2a(x^4+y^4)}$。拖动$a$：

- ${a>0}$时$V$严格减小，轨线慢慢盘旋着进入原点，原点:term[渐近稳定]{id="math.ode.asymptotically-stable"}。
- ${a=0}$时$V$不变，轨线是圆，原点:term[稳定]{id="math.ode.lyapunov-stable"}而不渐近稳定。
- ${a<0}$时$V$一直增大，轨线盘旋着离开，原点不稳定。

## 例题

### 例 1　有阻尼的单摆

有阻尼的单摆是${\theta'=v}$、${v'=-\sin\theta-bv}$，其中${b>0}$。证明:term[平衡点]{id="math.ode.equilibrium-point"}$(0,0)$:term[渐近稳定]{id="math.ode.asymptotically-stable"}。

**为什么想到这么做**：能量${E=\frac12v^2+1-\cos\theta}$在$(0,0)$处为零，附近为正，是天然的候选。阻尼让它不增，但${v=0}$时它不减。最后一步要用:term[拉萨尔不变原理]{id="math.ode.lasalle-invariance-principle"}。

**推导**：${0<|\theta|<\pi}$时${1-\cos\theta>0}$。所以在$(0,0)$附近，除了这一点，$E$都是正的。沿着解求导，

$$
\dot E=\sin\theta\cdot\theta'+v\cdot v'=v\sin\theta+v(-\sin\theta-bv)=-bv^2\le0 .
$$

所以$E$是:term[李雅普诺夫函数]{id="math.ode.lyapunov-function"}。

${\dot E=0}$就是${v=0}$。一个解要一直保持${v\equiv0}$，就得${v'=-\sin\theta\equiv0}$。在${|\theta|<\pi}$里，只有${\theta=0}$，也就是停在平衡点上的那个解。由拉萨尔不变原理，$(0,0)$渐近稳定。

有摩擦的小球也是这个道理。不用知道它怎样滚，就知道它最后停回碗底。

### 例 2　线性化判断不了

判断${x'=-x^3-y}$、${y'=x-y^3}$的:term[平衡点]{id="math.ode.equilibrium-point"}$(0,0)$是否:term[稳定]{id="math.ode.lyapunov-stable"}。

**为什么想到这么做**：原点处的:term[线性化]{id="math.ode.linearization"}是${x'=-y}$、${y'=x}$，是:term[中心]{id="math.ode.center"}。它不是双曲的，线性化判断不了。这里没有现成的能量，先试最简单的碗${V=x^2+y^2}$。

**推导**：沿着解求导，$xy$项正好抵消，

$$
\begin{aligned}
\dot V&=2x(-x^3-y)+2y(x-y^3)\\
&=-2x^4-2xy+2xy-2y^4=-2(x^4+y^4) .
\end{aligned}
$$

除原点外它小于零，$V$是严格的:term[李雅普诺夫函数]{id="math.ode.lyapunov-function"}。由李雅普诺夫稳定性定理，$(0,0)$:term[渐近稳定]{id="math.ode.asymptotically-stable"}。

所以没有球、没有碗的方程组，也可以造一个「能量」来判断。线性部分只让点转圈，是三次项把它慢慢拉向原点。

## 常见误区

- 「:term[稳定]{id="math.ode.lyapunov-stable"}就是附近的解都趋于:term[平衡点]{id="math.ode.equilibrium-point"}。」那是:term[渐近稳定]{id="math.ode.asymptotically-stable"}。:term[中心]{id="math.ode.center"}附近的解留在附近，却不趋于它，稳定而不渐近稳定。
- 「找不到:term[李雅普诺夫函数]{id="math.ode.lyapunov-function"}，平衡点就不稳定。」定理只是充分条件，没找到说明不了什么。要证明不稳定，得另想办法。
- 「${\dot V\le0}$就能推出渐近稳定。」只能推出稳定。要靠$V$推出渐近稳定，得有${\dot V<0}$，或者用:term[拉萨尔不变原理]{id="math.ode.lasalle-invariance-principle"}排除别的一直待在${\dot V=0}$上的解。
- 「李雅普诺夫函数只有一个。」同一个平衡点可以有很多个，例如$V$的$2$倍也是。常从能量、平方和$x^2+cy^2$这类函数试起（第 3 题）。
