---
id: math.ode.chaos
title: |
  混沌初步
goal: |
  会通过洛伦茨系统认识对初值的敏感依赖，并说明为什么平面自治系统不会出现混沌。
prerequisites: [math.ode.limit-cycles, math.ode.lyapunov-stability]
minutes: 48
summary: |
  洛伦茨系统：有界、不周期、对初值敏感；平面自治系统不会混沌。
status: reviewed
---

## 这一节要回答的问题

1961 年，气象学家洛伦茨（Edward Lorenz）想把一次模拟天气的计算从中间接着重算。他照着打印纸，把中间一行的数敲进计算机。机器里存的是$0.506127$，纸上只印了$0.506$。

方程一样，机器一样。两次的结果起初差不多，后来越差越远，最后成了完全不同的天气。方程里没有任何随机的成分，初值只差万分之几，结果为什么会面目全非？把初值抄得再准一些，能不能救回来？

## 讲解

### 洛伦茨系统

两年后，洛伦茨发表了一个简单得多的例子，只有三个方程。它来自一层流体的对流：下面加热，上面冷却，热的往上升，冷的往下沉。

::anchor{id="def-lorenz"}
方程组$x'=\sigma(y-x)$、$y'=x(\rho-z)-y$、$z'=xy-\beta z$（$\sigma,\rho,\beta>0$）叫作:term[洛伦茨系统]{id="math.ode.lorenz-system"}（Lorenz system）。洛伦茨取的参数是$\sigma=10$、$\beta=\frac83$、$\rho=28$，下面不加说明时都用这一组。

读法：$x$大致是流体翻滚得多快，$y$是上升和下沉的流体的温差。$z$是上下的温度分布被搅乱了多少，$\rho$是加热的强弱。

为什么拿它当例子：它是三维的:term[自治]{id="math.ode.autonomous-equation"}（autonomous）方程组，非线性项只有$xz$和$xy$两个。形式这样简单，却已经能产生复杂的运动。

它的:term[平衡点]{id="math.ode.equilibrium-point"}（equilibrium point）是原点，${\rho>1}$时还有两个（例 1）：

$$
C_\pm=\bigl(\pm\sqrt{\beta(\rho-1)},\ \pm\sqrt{\beta(\rho-1)},\ \rho-1\bigr) .
$$

边界情况：${\rho<1}$时原点是唯一的平衡点，所有的解都趋于它（第 5 题）。加热太弱，流体不翻滚。

再看${\rho=28}$时它们稳不稳定。在每个平衡点:term[线性化]{id="math.ode.linearization"}（linearization），求雅可比矩阵（Jacobian matrix）的特征值（eigenvalue）：

- 原点：有一个特征值约是$11.83$，是正的（例 1）。只要${\rho>1}$，原点就总有一个正的特征值。
- $C_\pm$：数值算出约是$-13.85$和${0.094\pm10.19i}$，后两个的实部是正的。

特征值的实部都不为零，三个平衡点都是双曲的。:term[哈特曼-格罗布曼定理]{id="math.ode.hartman-grobman-theorem"}（Hartman-Grobman theorem）在三维同样成立，这里不证。所以三个平衡点都不稳定。

可以证明，所有的解最后都进入同一个有界的椭球（第 6 题）。跑不出去，里面又没有稳定的平衡点。数值计算也找不到稳定的周期运动。除了少数特别的初值，例如$z$轴上的点会趋于原点，解就在里面永远绕来绕去，从不重复。

### 耗散与吸引子

三个未知函数$(x,y,z)$是三维空间里的一点，这个空间叫作状态空间（state space）。在里面取一小团初值，让每一点都随着解走，这一团的体积就会变化。

单位时间里体积变化的比例，叫作体积的相对变化率。可以证明，它等于雅可比矩阵的迹（trace），也就是

$$
\frac{\partial f_1}{\partial x}+\frac{\partial f_2}{\partial y}+\frac{\partial f_3}{\partial z} .
$$

一般情形的推导，见分析力学[相空间与刘维尔定理](lesson:physics.analytical-mechanics.phase-space-liouville#thm-liouville)。常系数线性方程组这一特殊情形，另见[矩阵指数](lesson:math.ode.matrix-exponential)第 5 题。对:term[洛伦茨系统]{id="math.ode.lorenz-system"}，它处处等于${-\sigma-1-\beta=-\frac{41}{3}}$，体积按$e^{-41t/3}$缩小。

::anchor{id="def-dissipative"}
如果方程组让状态空间里任何一团初值的体积都随时间缩小，就说它是:term[耗散系统]{id="math.ode.dissipative-system"}（dissipative system）。非空的有界闭集$A$（包括自己的边界在内），如果从$A$里出发的解都留在$A$里，$A$附近出发的解都随$t\to+\infty$趋近$A$，并且$A$里没有更小的这种集合，就叫作:term[吸引子]{id="math.ode.attractor"}（attractor）。

读法：吸引子是解最后的归宿。附近的解都被它吸过去，进去了就不再出来。

为什么这样定义：耗散系统里，一团初值越缩越小。解又都有界时，它只能贴向一个体积为零的集合。系统长期是什么样子，就看这个集合。

为什么要求最小：第 6 题里那个椭球，解进去就出不来，附近的解也都进去，满足前两条。可它有体积，里面的解还会接着缩。长期的样子，要看最后贴上的那一部分。

:term[渐近稳定]{id="math.ode.asymptotically-stable"}（asymptotically stable）的:term[平衡点]{id="math.ode.equilibrium-point"}、稳定的:term[极限环]{id="math.ode.limit-cycle"}（limit cycle）都是吸引子。

边界情况：分析力学里的哈密顿系统（Hamiltonian system）保持体积不变，不是耗散的。它会不会有吸引子，见第 8 题。

::anchor{id="def-strange-attractor"}
既不是平衡点、也不是:term[闭轨]{id="math.ode.closed-orbit"}（closed orbit），而是一层叠一层、有无穷多层的吸引子，叫作:term[奇怪吸引子]{id="math.ode.strange-attractor"}（strange attractor）。洛伦茨系统的吸引子就是这样，体积是零，形状像一对蝴蝶的翅膀，上面的运动对初值敏感。

读法：看上去像两片薄薄的翅膀，放大了看，每一片里还有一层一层，永远分不完。「对初值敏感」是什么意思，下面就来说。

### 对初值的敏感依赖

::anchor{id="def-sensitive"}
在:term[吸引子]{id="math.ode.attractor"}上任取一点，离它无论多近，都有这样的点：从这两点出发的解会分开，在它们还很近的时候，距离$|\vb\delta(t)|$平均说来按$|\vb\delta(0)|e^{\lambda t}$增长，$\lambda>0$。这叫作:term[对初值的敏感依赖]{id="math.ode.sensitive-dependence"}（sensitive dependence on initial conditions）。增长率$\lambda$叫作:term[李雅普诺夫指数]{id="math.ode.lyapunov-exponent"}（Lyapunov exponent）。

读法：误差像复利一样滚大。每过同样长的一段时间，就变为原来的 10 倍，这段时间是$\frac{\ln10}{\lambda}$。

「还很近的时候」不能省。解都在有界的范围里，距离不会一直增长下去。等它长到和整个吸引子差不多大，就不再长了，这时两个解已经毫不相干。

为什么这样定义：误差按指数增长，就有一个「可预报时间」（predictability time）。设初值误差是$\delta_0$，能容忍的误差是$\Delta$，$\Delta$还比吸引子小得多。大约只能算到

$$
t\approx\frac1\lambda\ln\frac{\Delta}{\delta_0} .
$$

对数长得很慢。初值精度提高到原来的 10 倍，可预报时间只多$\frac{\ln10}{\lambda}$，是一段固定的时间。数值计算给出:term[洛伦茨系统]{id="math.ode.lorenz-system"}的${\lambda\approx0.9}$。所以每多算准一位有效数字，只多换来约$2.6$个时间单位。

开头的问题就有了答案。$0.506$和$0.506127$相差约$10^{-4}$。这点误差一路放大，过一阵就和天气本身的变化一样大。

把数抄得再准一些，也救不回来，只是把分手的时刻往后推一小段。那次用的是一个更大的天气模型，$\lambda$的值不同，道理一样。

边界情况：看:term[渐近稳定]{id="math.ode.asymptotically-stable"}的:term[平衡点]{id="math.ode.equilibrium-point"}，或者稳定的:term[极限环]{id="math.ode.limit-cycle"}。附近的解互相靠近，或者大致保持距离，${\lambda\le0}$。那里长期是可以预报的。

::anchor{id="def-chaos"}
有界、长期既不趋于平衡点也不趋于周期运动、又对初值敏感依赖（李雅普诺夫指数为正）的确定性（deterministic）运动，叫作:term[混沌]{id="math.ode.chaos"}（chaos）。

读法：规则完全写死，走法却乱得没法长期预报。

为什么要这几条：

- 有界。${x'=x}$的误差也按指数增长，可解只是一路跑远，谈不上复杂。
- 不趋于平衡点或周期运动。趋于它们的解，长期的样子是清楚的。
- 对初值敏感。两个振动的周期之比是无理数时，叠在一起也永不重复。可误差并不按指数放大，长期仍算得准。
- 确定性。混沌不是随机，同样的初值永远给出同样的解。

严格的定义有好几种，这里用的是描述性的说法。

边界情况：混沌不一定要有吸引子。保守的哈密顿系统也会混沌，见[哈密顿系统中的混沌](lesson:physics.analytical-mechanics.hamiltonian-chaos)。那里的敏感依赖，说的是一片区域里的解。

### 平面上为什么没有混沌

设平面上的一条:term[轨线]{id="math.ode.trajectory"}（trajectory）一直留在一个有界闭区域里，里面没有:term[平衡点]{id="math.ode.equilibrium-point"}。[极限环](lesson:math.ode.limit-cycles#thm-poincare-bendixson)里说，它是一条:term[闭轨]{id="math.ode.closed-orbit"}，或者趋于一条闭轨。区域里有平衡点时，可能的归宿多几种，仍然都不乱。

::anchor{id="thm-no-planar-chaos"}
**平面上没有:term[混沌]{id="math.ode.chaos"}**　设平面:term[自治]{id="math.ode.autonomous-equation"}方程组$\vb x'=\vb f(\vb x)$的$\vb f$有连续的偏导数（partial derivative），只有有限个平衡点。则一条${t\ge0}$时有界的轨线随$t\to+\infty$趋于一个平衡点、一条闭轨，或者由几个平衡点和连接它们的轨线组成的闭环。

读法：平面上跑不远的轨线，长期只有三种归宿。它可以停下，可以转圈，也可以沿着平衡点之间的连线绕，越绕越慢。哪一种都不乱。

:::proof
**证明思路**：这里不证，它是:term[庞加莱-本迪克松定理]{id="math.ode.poincare-bendixson-theorem"}（Poincaré-Bendixson theorem）的推广。关键同样是平面上的轨线不能相交。有界的轨线转回来时，会被自己走过的路挡住，没有不规则地来回的余地。
:::

三维时，这个限制消失了。:term[洛伦茨系统]{id="math.ode.lorenz-system"}的轨线可以从旁边绕过去。它在两个翅膀之间不规则地来回，永远不闭合也不停下。

右边显含$t$的二维方程组，例如受周期外力驱动的振子，不在这个定理的范围里。它会不会混沌，看下面的动画。为什么会这样，见第 7 题。

## 几何图像

![左：洛伦茨系统的一条轨线从 t = 5 到 45 投影到 xz 平面上，形成两片翅膀，两个圆点是平衡点 C₊、C₋，轨线绕着其中一个转几圈，又不规则地跳到另一个周围。右：两个初值只差 0.00001 的解的 x(t)，t 约 21 以前两条曲线重合，以后完全分开](lorenz.svg)

左图是:term[洛伦茨系统]{id="math.ode.lorenz-system"}的一条:term[轨线]{id="math.ode.trajectory"}投影到$xz$平面，两个圆点是:term[平衡点]{id="math.ode.equilibrium-point"}$C_\pm$。轨线绕着一个转几圈，又不规则地跳到另一个周围。这就是洛伦茨的:term[奇怪吸引子]{id="math.ode.strange-attractor"}。

右图是从$(1,1,1)$和$(1,1,1.00001)$出发的两个解的$x(t)$。初值只差$10^{-5}$，在${t\approx21}$以前两条曲线分不开，以后就各走各的，这正是:term[对初值的敏感依赖]{id="math.ode.sensitive-dependence"}。

用${\lambda\approx0.9}$粗算，误差长到$1$只要约$13$个时间单位。这一对慢得多，是因为开头几个时间单位里误差几乎没有长。$\lambda$是长期的平均，具体的一对有快有慢。

:::anim{component="phase-portrait"}
system: { x: "y", y: "x - x^3 - 0.25*y + g*cos(t)" }
range: { x: [-2, 2], y: [-1.5, 1.5] }
dt: 0.01
initial:
  - [1, 0]
  - [1.001, 0]
sliders:
  - name: g
    min: 0
    max: 0.4
    step: 0.1
    default: 0.3
    label: |
      驱动的幅度$\gamma$
:::

这是受周期驱动的:term[杜芬振子]{id="physics.oscillations-waves.duffing-oscillator"}（Duffing oscillator）${x''+0.25x'-x+x^3=\gamma\cos t}$。横轴是$x$，纵轴是$x'$（图上写作 y）。右边显含$t$，图上的小箭头是当前时刻的方向，会随时间变化。所以轨线并不沿着某一时刻的箭头走。

两条轨线从相距$0.001$的两点出发。拖动$\gamma$：

- ${\gamma=0}$时没有驱动，两条都停向平衡点$(1,0)$。
- $\gamma$是$0.1$、$0.2$时，两条一直贴在一起，最后落到同一个周期运动上。
- $\gamma$是$0.3$、$0.4$时，两条起初重合，约三十个时间单位以后分开，各走各的。数值算出的:term[李雅普诺夫指数]{id="math.ode.lyapunov-exponent"}都是正的，在$0.1$到$0.2$之间。

## 例题

### 例 1　洛伦茨系统的平衡点

求:term[洛伦茨系统]{id="math.ode.lorenz-system"}（${\sigma=10}$、${\beta=\frac83}$、${\rho=28}$）的全部:term[平衡点]{id="math.ode.equilibrium-point"}，并说明原点是否稳定。

**为什么想到这么做**：平衡点要三个方程的右边同时为零。原点是否稳定，用雅可比矩阵在原点:term[线性化]{id="math.ode.linearization"}来看。只要它是双曲的，由:term[哈特曼-格罗布曼定理]{id="math.ode.hartman-grobman-theorem"}，结论就可靠。

**推导**：第一个方程给出${y=x}$，第三个给出${z=\frac{x^2}{\beta}}$。代入第二个，得${x(\rho-1-z)=0}$。所以${x=0}$或${z=\rho-1=27}$。

- ${x=0}$时，${y=z=0}$，是原点。
- ${z=27}$时，${x^2=27\beta=72}$，${x=y=\pm\sqrt{72}\approx\pm8.485}$。这就是$C_+$和$C_-$。

原点处的雅可比矩阵是

$$
\begin{pmatrix}-10&10&0\\28&-1&0\\0&0&-\frac83\end{pmatrix}.
$$

它的特征值是$-\frac83$和${\lambda^2+11\lambda-270=0}$的两个根。两根之积是$-270$，一正一负，正的那个是${\frac{-11+\sqrt{1201}}{2}\approx11.83}$。三个特征值的实部都不为零，有一个是正的，所以原点不稳定。

原点就是流体静止不动。加热到这么强，静止的流体受一点扰动就翻滚起来。

### 例 2　体积和可预报时间

:term[洛伦茨系统]{id="math.ode.lorenz-system"}里一团初值的体积，每过一个时间单位缩小到原来的几分之一？初值的误差是$10^{-6}$，取${\lambda=0.9}$，误差长到$1$大约要多久？

**为什么想到这么做**：体积的相对变化率是雅可比矩阵的迹，对:term[耗散系统]{id="math.ode.dissipative-system"}它不会是正的。误差大致按$e^{\lambda t}$增长，解方程${10^{-6}e^{\lambda t}=1}$就行。

**推导**：迹是${-\sigma-1-\beta=-\frac{41}{3}}$，处处相同，体积按$e^{-41t/3}$变化。一个时间单位缩小到原来的${e^{-41/3}\approx1.2\times10^{-6}}$，不到八十万分之一。

误差长到$1$，要${t=\frac{\ln10^6}{0.9}\approx15.4}$。初值误差降到$10^{-7}$，时间变成${\frac{\ln10^7}{0.9}\approx17.9}$，只多出约$2.6$。

体积飞快地缩小，两点之间的距离却在增大。这不矛盾：一团初值在一个方向上被拉长，在另一个方向上被压扁得更厉害。面团越擀越长，也越擀越薄。

## 常见误区

- 「:term[混沌]{id="math.ode.chaos"}就是随机。」方程是确定的，同样的初值永远给出同样的解。不可预测，是因为初值的微小误差被指数地放大。
- 「初值测得足够准，就能一直预报下去。」误差大致按$e^{\lambda t}$增长，初值精度提高到原来的 10 倍，只多换来$\frac{\ln10}{\lambda}$的时间。
- 「非线性项够复杂，平面:term[自治]{id="math.ode.autonomous-equation"}方程组也能混沌。」不会。平面上的:term[轨线]{id="math.ode.trajectory"}不能相交，和非线性项有多复杂没有关系。
- 「:term[耗散系统]{id="math.ode.dissipative-system"}最后都停在:term[平衡点]{id="math.ode.equilibrium-point"}或周期运动上。」:term[洛伦茨系统]{id="math.ode.lorenz-system"}是耗散的，体积缩小到零。可它的:term[吸引子]{id="math.ode.attractor"}是:term[奇怪吸引子]{id="math.ode.strange-attractor"}，上面的运动是混沌的。
