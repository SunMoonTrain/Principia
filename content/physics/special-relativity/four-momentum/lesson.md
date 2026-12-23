---
id: physics.special-relativity.four-momentum
title: |
  四维速度与四维动量
goal: |
  会求四维动量，并使用能量-动量关系$E^2=p^2c^2+m^2c^4$。
prerequisites: [physics.special-relativity.four-vectors, physics.special-relativity.velocity-transformation, physics.newtonian-mechanics.collisions]
minutes: 45
summary: |
  四维动量$(E/c,\vb p)$守恒，由它的内积得到$E^2=p^2c^2+m^2c^4$。
status: reviewed
---

## 这一节要回答的问题

设想两个一样的泥球，各以$0.6c$迎面相撞，粘成一团停了下来。动量守恒在这里很好验：撞之前一左一右正好抵消，撞之后不动，前后都是零。

现在坐上一艘飞船，跟着其中一个泥球飞，看同一次碰撞。这个泥球不动，另一个以约$0.88c$撞过来，粘成的一团以$0.6c$运动。

每个泥球的质量是$m$，合起来是$2m$。照牛顿的$m\vb u$算，撞之前的总动量是$0.88mc$，撞之后是$1.2mc$。没有谁在外面推，动量却多出了三成多。是动量守恒失灵了，还是$m\vb u$这个式子该换？

## 讲解

### 四维速度

用速度凑成的$(c,\vb u)$不是:term[四维矢量]{id="physics.special-relativity.four-vector"}（four-vector），见[四维矢量与闵可夫斯基度规](lesson:physics.special-relativity.four-vectors)例 2。毛病出在除数$\dd t$上，它随:term[惯性系]{id="physics.special-relativity.inertial-frame"}（inertial frame）变。

质点自己的钟走过的时间，和惯性系无关。拿它作除数，得到的就是四维矢量了。

::anchor{id="def-four-velocity"}
设质点的速率小于$c$。沿着它的:term[世界线]{id="physics.special-relativity.worldline"}（world line），坐标对:term[固有时]{id="physics.special-relativity.proper-time"}（proper time）的导数${U^\mu=\dv{x^\mu}{\tau}}$，叫作质点的:term[四维速度]{id="physics.special-relativity.four-velocity"}（four-velocity）。质点在某个惯性系里的速度是$\vb u$时，${U^\mu=\gamma_u(c,\vb u)}$，其中${\gamma_u=\frac{1}{\sqrt{1-u^2/c^2}}}$。

读法：跟着质点走的钟每过 1 秒，质点在这个惯性系里的四个坐标各增加多少。

为什么这样定义：两个相邻:term[事件]{id="physics.special-relativity.event"}（event）的坐标差$\dd x^\mu$是四维矢量，$\dd\tau$是:term[洛伦兹标量]{id="physics.special-relativity.lorentz-scalar"}（Lorentz scalar）。两者相除，仍是四维矢量。沿世界线${\dd\tau=\frac{\dd t}{\gamma_u}}$，所以

$$
U^\mu=\dv{x^\mu}{\tau}=\gamma_u\dv{x^\mu}{t}=\gamma_u(c,\vb u) .
$$

它和自己的内积是

$$
U\cdot U=\gamma_u^2(c^2-u^2)=c^2 .
$$

不管哪个质点、跑得多快、在哪个惯性系里量，都是这个数。

边界情况：沿光走过的世界线，${\dd\tau=0}$，不能作除数。所以光没有四维速度。

记号：从这一节起，$\gamma$仍专指两个惯性系的相对速度$v$对应的:term[洛伦兹因子]{id="physics.special-relativity.lorentz-factor"}（Lorentz factor）。质点自己的速度$u$对应的，写成$\gamma_u$。

### 四维动量

::anchor{id="def-four-momentum"}
质量为$m$的质点，${P^\mu=mU^\mu=(\gamma_umc,\gamma_um\vb u)}$叫作它的:term[四维动量]{id="physics.special-relativity.four-momentum"}（four-momentum）。记${E=\gamma_umc^2}$，${\vb p=\gamma_um\vb u}$，则${P^\mu=\bigl(\frac Ec,\vb p\bigr)}$。$E$叫作质点的能量，$\vb p$叫作它的（相对论）动量（relativistic momentum）。

读法：牛顿的动量是质量乘速度，这里是质量乘:term[四维速度]{id="physics.special-relativity.four-velocity"}。多出来的那个时间分量，是能量除以$c$。

为什么这样定义：$m$是常数，$U$是:term[四维矢量]{id="physics.special-relativity.four-vector"}，所以$P$也是四维矢量。

为什么把它们叫作动量和能量：速度低时${\gamma_u\approx1+\frac{u^2}{2c^2}}$，见[时间延缓](lesson:physics.special-relativity.time-dilation#def-lorentz-factor)。代进去就是

$$
\vb p\approx m\vb u,\qquad E\approx mc^2+\frac12mu^2 .
$$

空间分量回到牛顿力学的动量。能量是一个常数，加上牛顿力学的动能（kinetic energy）。

本领域说的质量$m$，都是质点静止时量到的质量。它是:term[洛伦兹标量]{id="physics.special-relativity.lorentz-scalar"}，不随速度变。

边界情况：质点静止时${\vb p=0}$，能量却是$mc^2$，不是零。它的意义见[质能关系](lesson:physics.special-relativity.mass-energy)。

::anchor{id="thm-conservation-frames"}
定理（守恒和:term[惯性系]{id="physics.special-relativity.inertial-frame"}无关）：如果一个过程（碰撞、衰变等）前后，各粒子四维动量之和在某个惯性系里相等，那么在每个惯性系里都相等。

读法：一个人看到守恒，人人都看到守恒。

:::proof
**证明**：设在$S$里，过程前各粒子的四维动量是$P_i$，过程后是$P_j$，两个和相等。换到$S'$，每一个都乘同一个矩阵$\Lambda$。变换是线性的，所以

$$
\sum_{\text{前}}P'_i=\Lambda\sum_{\text{前}}P_i=\Lambda\sum_{\text{后}}P_j=\sum_{\text{后}}P'_j .
$$
:::

边界情况：这里比的是「过程前」和「过程后」。那时各粒子互不作用，各自的四维动量不变。正在碰的时候，它们都在变。这时「同一时刻各是多少」，要看用哪个惯性系的钟，这个定理管不着。

::anchor{id="def-four-momentum-conservation"}
四维动量守恒定律（conservation of four-momentum）：孤立系统（isolated system，不受外界作用）里，粒子碰撞、衰变、产生和湮灭前后，各粒子四维动量之和不变。空间分量守恒就是动量守恒，时间分量$\frac Ec$守恒就是能量守恒。

读法：能量守恒和动量守恒，原来是同一条定律的两个部分。

为什么相信它：这是实验定律，粒子物理里的碰撞、衰变一直在检验它。上面的定理保证它和:term[相对性原理]{id="physics.special-relativity.principle-of-relativity"}（principle of relativity）相容。

$\sum m\vb u$做不到这一点。在牛顿力学里，换惯性系时每个速度都减去同一个$\vb v$，碰撞前后的质量之和又不变。所以一个惯性系里守恒，别的惯性系里也守恒。可是相对论的:term[速度变换]{id="physics.special-relativity.velocity-transformation"}（velocity transformation）不是简单的相减，换一个惯性系，它就不守恒了（例 2）。

边界情况：守恒的是能量之和，不是质量之和。过程前后，各粒子的质量之和可以变（例 2）。

### 能量-动量关系

::anchor{id="thm-energy-momentum"}
定理（:term[能量-动量关系]{id="physics.special-relativity.energy-momentum-relation"}，energy–momentum relation）：质量为$m$的质点，能量和动量满足${E^2=p^2c^2+m^2c^4}$，速度${\vb u=\frac{\vb pc^2}{E}}$。

读法：以$pc$和$mc^2$为两条直角边，$E$就是斜边。

:::proof
**证明**：$P\cdot P$用两种办法算。由定义和${U\cdot U=c^2}$，它等于$m^2c^2$。直接按分量算，它等于$\frac{E^2}{c^2}-p^2$。所以

$$
\frac{E^2}{c^2}-p^2=m^2c^2 ,
$$

乘上$c^2$就是第一式。再由$E$和$\vb p$的定义，

$$
\frac{\vb p}{E}=\frac{\gamma_um\vb u}{\gamma_umc^2}=\frac{\vb u}{c^2} .
$$
:::

能量和动量各自随:term[惯性系]{id="physics.special-relativity.inertial-frame"}变，$E^2-p^2c^2$却在每个惯性系里都是$m^2c^4$。所以质量就是:term[四维动量]{id="physics.special-relativity.four-momentum"}的「长度」除以$c$。

以$pc$为横轴、$E$为纵轴画图。同一个质点在各个惯性系里的四维动量，都落在一条双曲线上（见几何图像）。

边界情况：速率远小于光速时，$pc$比$mc^2$小得多，斜边几乎就是$mc^2$。速率接近光速时，$pc$大得多，${E\approx pc}$。

### 无质量粒子

::anchor{id="def-massless-particle"}
质量为零的粒子叫作:term[无质量粒子]{id="physics.special-relativity.massless-particle"}（massless particle）。它的能量不为零，:term[四维动量]{id="physics.special-relativity.four-momentum"}${P=\bigl(\frac Ec,\vb p\bigr)}$满足${P\cdot P=0}$，即${E=pc}$。

读法：直角三角形的一条边$mc^2$缩成了零，斜边$E$就和另一条边$pc$一样长。

为什么能有这样的粒子：${m=0}$时，${P=mU}$失去了意义。可是:term[能量-动量关系]{id="physics.special-relativity.energy-momentum-relation"}里只有$E$、$\vb p$和$m$，照样能用。

它的速率由极限来定。让动量不变，$m$越来越小。这时$E$趋于$pc$，速率趋于$c$：

$$
E=\sqrt{p^2c^2+m^2c^4}\to pc,\qquad u=\frac{pc^2}{E}\to c .
$$

所以无质量粒子的速率是$c$。${P\cdot P=0}$在每个:term[惯性系]{id="physics.special-relativity.inertial-frame"}里都成立，它在每个惯性系里也就都以光速运动。:term[光子]{id="physics.quantum-mechanics.photon"}（photon）就是这样的粒子。

边界情况：无质量粒子没有:term[四维速度]{id="physics.special-relativity.four-velocity"}，它的能量也不由速率定。速率都是$c$，能量却可以是任何正数。光的频率越高，光子的能量越大，这是量子力学（quantum mechanics）的内容。

### 单位

粒子物理里，能量的单位常用电子伏特（electronvolt，eV）：

$$
1\,\mathrm{eV}=1.602\,176\,634\times10^{-19}\,\mathrm J,\quad 1\,\mathrm{MeV}=10^6\,\mathrm{eV},\quad 1\,\mathrm{GeV}=10^9\,\mathrm{eV} .
$$

动量用$\mathrm{MeV}/c$作单位，质量用$\mathrm{MeV}/c^2$作单位。:term[能量-动量关系]{id="physics.special-relativity.energy-momentum-relation"}就写成

$$
E^2=(pc)^2+(mc^2)^2 ,
$$

三项都以$\mathrm{MeV}^2$计，不必再代$c$的数值。例如电子的${m_ec^2=0.511\,\mathrm{MeV}}$，质子的${m_pc^2=938.3\,\mathrm{MeV}}$。

## 几何图像

:::anim{component="function-plot"}
range: { x: [-2.5, 2.5], y: [0, 3] }
functions:
  - expr: "sqrt(1 + x^2)"
    label: |
      $E^2-p^2c^2=m^2c^4$
  - expr: "abs(x)"
    label: |
      无质量粒子$E=|\vb p|c$
  - expr: "1 + x^2/2"
    label: |
      牛顿力学$E=mc^2+\frac{p^2}{2m}$
  - expr: "x/u + 0*sqrt(x*(u/sqrt(1 - u^2) - x))"
    label: |
      四维动量$P$
points:
  - { x: "u/sqrt(1 - u^2)", y: "1/sqrt(1 - u^2)" }
sliders:
  - name: u
    min: -0.9
    max: 0.9
    step: 0.01
    default: 0.6
    label: |
      质点的速度$u/c$
:::

横轴是$pc$，正负表示朝哪一边运动。纵轴是$E$。两者都以$mc^2$为单位。

拖动滑块改变质点的速度，相当于在不同的:term[惯性系]{id="physics.special-relativity.inertial-frame"}里看同一个质点。:term[四维动量]{id="physics.special-relativity.four-momentum"}的端点沿双曲线移动。它在纸面上看着时长时短，$\sqrt{P\cdot P}$却始终是$mc$。

速度越接近光速，端点越贴近:term[无质量粒子]{id="physics.special-relativity.massless-particle"}的那两条线。牛顿力学的抛物线，只在动量小的地方和双曲线几乎重合。

## 例题

### 例 1　电子的能量和动量

电子以$0.6c$运动，${m_ec^2=0.511\,\mathrm{MeV}}$。求它的能量和动量，并验证:term[能量-动量关系]{id="physics.special-relativity.energy-momentum-relation"}。

**为什么想到这么做**：直接按定义算$\gamma_u$、$E$和$\vb p$。用$\mathrm{MeV}$和$\mathrm{MeV}/c$作单位，不必代$c$的数值。

**推导**：${\gamma_u=\frac{1}{\sqrt{1-0.36}}=1.25}$，所以

$$
\begin{aligned}
E&=\gamma_um_ec^2=1.25\times0.511\,\mathrm{MeV}=0.63875\,\mathrm{MeV} ,\\
pc&=\gamma_um_euc=0.6E=0.38325\,\mathrm{MeV} .
\end{aligned}
$$

能量约$0.639\,\mathrm{MeV}$，动量约$0.383\,\mathrm{MeV}/c$。验证，以$\mathrm{MeV}^2$为单位：

$$
(pc)^2+(m_ec^2)^2\approx0.1469+0.2611=0.4080,\qquad E^2\approx0.4080 .
$$

反过来，${\frac{pc}{E}=0.6}$，正是以$c$为单位的速率。

跑到$0.6c$，能量也只是静止时的 1.25 倍。电子的能量里，大头仍是静止时就有的$0.511\,\mathrm{MeV}$。

### 例 2　牛顿力学的动量换个惯性系就不守恒

开头的两个泥球，这里叫小球 1、小球 2，质量都是$m$。在$S$里，它们的速度分别是$0.6c$和$-0.6c$，迎面相撞，粘成一个物体。求这个物体的质量。

再换到小球 2 静止的:term[惯性系]{id="physics.special-relativity.inertial-frame"}$S'$里，检验碰撞前后$\sum m\vb u$是否相等，$\sum\vb p$是否相等。

**为什么想到这么做**：在$S$里两球对称，合成的物体静止，用能量守恒就能求出它的质量。再用:term[速度变换]{id="physics.special-relativity.velocity-transformation"}求各物体在$S'$里的速度，两种动量各算一遍。

**推导**：先在$S$里看。碰撞前总动量为零，两球的${\gamma_u=1.25}$，总能量是${2\gamma_umc^2=2.5mc^2}$。碰撞后物体静止，质量记作$M$，能量是$Mc^2$。所以${M=2.5m}$，比$2m$大。

再换到$S'$，它相对$S$以$-0.6c$运动。小球 2 静止，合成的物体以$0.6c$运动，小球 1 的速度是

$$
\frac{0.6c+0.6c}{1+0.6\times0.6}=\frac{15}{17}c\approx0.882c .
$$

先算$\sum m\vb u$。碰撞前是$0.882mc$。碰撞后，质量按$2m$算，是$1.2mc$。按$2.5m$算，是$1.5mc$，都不相等。

再算$\sum\vb p$。小球 1 的:term[洛伦兹因子]{id="physics.special-relativity.lorentz-factor"}是$\frac{17}8$，合成的物体的是$1.25$：

$$
\begin{aligned}
\text{碰撞前：}&\quad\tfrac{17}8\cdot m\cdot\tfrac{15}{17}c=\tfrac{15}8mc ,\\
\text{碰撞后：}&\quad1.25\times2.5m\times0.6c=\tfrac{15}8mc .
\end{aligned}
$$

相等。能量也守恒：

$$
\begin{aligned}
\text{碰撞前：}&\quad\tfrac{17}8mc^2+mc^2=\tfrac{25}8mc^2 ,\\
\text{碰撞后：}&\quad1.25\times2.5mc^2=\tfrac{25}8mc^2 .
\end{aligned}
$$

开头的问题就有了答案。动量守恒没有失灵，该换的是$m\vb u$这个式子。换成$\gamma_um\vb u$，在哪个惯性系里都守恒。

不过还有一笔账要认：粘成的一团，质量是$2.5m$，不是$2m$。两球的动能，变成了合成物体多出来的质量，见[质能关系](lesson:physics.special-relativity.mass-energy)。

## 常见误区

- 「$\gamma_um\vb u$说明运动物体的质量变大了。」本领域说的质量不随速度变。$\gamma_u$来自$\dd\tau$和$\dd t$的换算。有的书给$\gamma_um$另起了名字，这样好不好，见第 7 题。
- 「${E=\gamma_umc^2}$是动能。」它包括质点静止时就有的$mc^2$。动能是$E-mc^2$，见[质能关系](lesson:physics.special-relativity.mass-energy)。
- 「光子没有质量，所以没有动量。」:term[无质量粒子]{id="physics.special-relativity.massless-particle"}的动量是$\frac Ec$。光照在物体上，会对它产生压力。
- 「:term[四维速度]{id="physics.special-relativity.four-velocity"}的空间分量就是速度，所以不超过$c$。」空间分量是$\gamma_u\vb u$，可以任意大。小于$c$的是$\vb u$本身。
- 「能量和动量都和:term[惯性系]{id="physics.special-relativity.inertial-frame"}无关。」它们各自随惯性系变，不变的是$E^2-p^2c^2$。
