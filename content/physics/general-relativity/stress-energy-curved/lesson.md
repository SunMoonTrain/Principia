---
id: physics.general-relativity.stress-energy-curved
title: |
  弯曲时空中的能量-动量张量
goal: |
  会写出弯曲时空中的能量-动量张量，并说明协变守恒$\nabla_\mu T^{\mu\nu}=0$的含义。
prerequisites: [physics.general-relativity.newtonian-limit, physics.special-relativity.stress-energy-tensor, math.differential-geometry.tensor-covariant-derivative]
minutes: 106
summary: |
  照最小耦合，物质满足${\nabla_\mu T^{\mu\nu}=0}$；静止的流体里，压强也有重量。
status: reviewed
---

## 这一节要回答的问题

一块$1$千克的石头，从$5$米高处松手，不计空气。它的动能从零长到$49$焦。

[能量-动量张量](lesson:physics.special-relativity.stress-energy-tensor#thm-local-conservation)那一节说，能量不会凭空出现，一处多了，就是从旁边流过来的。可是石头周围是真空，什么也没有流过来。这$49$焦是从哪里来的？

## 讲解

### 同一团尘埃，两个参考系

一间小舱正在自由下落。舱里飘着一团均匀的尘埃（dust），相对小舱静止，每立方米的质量是$\rho$。

用小舱的坐标来看，能量-动量张量（stress-energy tensor）只有一个分量不为零，${T^{00}=\rho c^2}$。它处处一样，也不随时间变。所以${\partial_\mu T^{\mu\nu}=0}$，四个分量都成立。

再从地面看同一团尘埃。竖直坐标$x$朝上，尘埃在${t=0}$时从静止下落。重力加速度记作$\alpha$，$g$留给:term[度规]{id="physics.general-relativity.spacetime-metric"}（metric）。速度是${v=-\alpha t}$，比光慢得多，所以

$$
T^{0x}\approx\rho cv,\qquad T^{xx}\approx\rho v^2 .
$$

两个分量都不随$x$变。照狭义相对论的守恒式，看$x$方向的动量：

$$
\partial_\mu T^{\mu x}\approx\pdv{(\rho v)}t=-\rho\alpha\ne0 .
$$

每立方米的动量一直在变，却没有哪一份是从旁边流进来的。守恒式在地面的坐标里坏了。

尘埃还是那团尘埃，坏的是写法。狭义相对论的守恒式，只对惯性系的直角坐标说话。小舱可以当作惯性系，地面不行，[地面的参考系](lesson:physics.general-relativity.einstein-equivalence-principle#thm-ground-frame)和加速的火箭分不出来。

所以要另找一种写法，在哪套坐标里都对，到了小舱里又变回原来的样子。

### 从平直搬到弯曲

办法几乎是现成的。先把定律写成张量（tensor）等式，再换两样东西。

::anchor{id="def-minimal-coupling"}
设一条定律在狭义相对论里能写成张量等式（两边是标量、四维矢量的也算），每一个事件处写一条，里面只有描述物质、电磁场和观察者的洛伦兹标量（Lorentz scalar）、四维矢量（four-vector）、四维张量（four-tensor），常数，$\eta_{\mu\nu}$和它的逆矩阵$\eta^{\mu\nu}$，以及惯性系直角坐标里的偏导数$\partial_\mu$。把$\eta_{\mu\nu}$换成:term[时空度规]{id="physics.general-relativity.spacetime-metric"}$g_{\mu\nu}$，$\eta^{\mu\nu}$换成它的逆矩阵$g^{\mu\nu}$，把$\partial_\mu$换成$g$的列维-奇维塔联络（Levi-Civita connection）的协变导数（covariant derivative）$\nabla_\mu$，别的什么也不添，就当作弯曲时空里的定律。这样的做法叫作:term[最小耦合]{id="physics.general-relativity.minimal-coupling"}（minimal coupling）。

读法：物质只通过度规知道有引力。定律的其余部分照抄。

为什么可以这样换？任取一个事件$p$，用$p$处的[局部惯性系的坐标](lesson:physics.general-relativity.geodesic-equation#thm-local-inertial-coordinates)。那里${g_{\mu\nu}=\eta_{\mu\nu}}$，克里斯托费尔符号（Christoffel symbols）全是零，$\nabla_\mu$作用一次就等于$\partial_\mu$。

所以没有导数、或者只含一阶导数的定律，新旧两种写法在$p$处一字不差。:term[爱因斯坦等效原理]{id="physics.general-relativity.einstein-equivalence-principle"}（Einstein equivalence principle）说，小舱里的物理就照狭义相对论。旧的写法在那里对，新的写法在$p$处也就对。

新的写法又是张量等式，[在一套坐标里成立，在每套坐标里就都成立](lesson:math.differential-geometry.tensor-fields#thm-tensor-equation)。$p$是任取的。所以这样的定律，旧的写法要是在每间小舱里都一点不差，新的写法就处处都对。

它的身份要说清：「一点不差」是假设，不是定理。上面那条原理只管足够小的范围，和:term[时空弯曲]{id="physics.general-relativity.spacetime-curvature"}（spacetime curvature）成正比的小项，它看不出来。这样的项添进去，在小舱里也不会露出大的破绽。

「别的什么也不添」，就是假设没有这样的项。立:term[测地线假设]{id="physics.general-relativity.geodesic-principle"}（geodesic principle）的时候，也[留过同样的一步](lesson:physics.general-relativity.geodesic-equation#def-geodesic-postulate)。

边界情况：

- 没有导数的定律，只换$\eta$就行。[量到的能量](lesson:physics.general-relativity.geodesic-equation#thm-measured-energy)${E=g_{\mu\nu}P^\mu U^\nu}$就是这样来的。
- 含二阶导数时，换法可以不止一种。平直时空里$\partial_\mu\partial_\nu V^\mu$和$\partial_\nu\partial_\mu V^\mu$是一回事。换成$\nabla$，两种次序[一般不相等](lesson:math.differential-geometry.tensor-covariant-derivative)，差一项曲率乘$V$，见[黎曼曲率张量](lesson:math.differential-geometry.riemann-curvature)。这时要另外说明取哪一种。
- 「孤立系统的总能量不变」搬不过来。它要把许多地方的能量加在一起，不是每一个事件处写一条的等式。

### 弯曲时空里的$T^{\mu\nu}$

先把$T^{\mu\nu}$搬过来。

::anchor{id="def-stress-energy-curved"}
时空上一个对称的$(2,0)$型张量场（tensor field）$T^{\mu\nu}$，如果在每个事件$p$处，换用$p$处任何一个:term[局部惯性系]{id="physics.general-relativity.local-inertial-frame"}（local inertial frame）的坐标，它在$p$处的分量，就是在那个惯性系里量到的能量密度（energy density）、能流密度（energy flux density）、动量密度（momentum density）和应力（stress），排法照[狭义相对论的能量-动量张量](lesson:physics.special-relativity.stress-energy-tensor#def-stress-energy-tensor)，就叫作弯曲时空里这些物质的能量-动量张量。

读法：$T^{\mu\nu}$是什么意思，到小舱里去读。换别的坐标，分量跟着张量的规律变，意思不再是现成的。

为什么这样定：同一个事件处，两间小舱的坐标在那一点差一个洛伦兹变换（Lorentz transformation）。狭义相对论里的$T^{\mu\nu}$正好也这样变，所以挑哪间小舱都不矛盾。

::anchor{id="thm-perfect-fluid-curved"}
**定理（弯曲时空里的理想流体）**　设理想流体（perfect fluid）的四维速度（four-velocity）是$U^\mu$，在随它一起运动的局部惯性系里，能量密度是$\varepsilon$，压强是$p$。则在任何坐标里，${T^{\mu\nu}=(\varepsilon+p)\,\frac{U^\mu U^\nu}{c^2}-p\,g^{\mu\nu}}$。尘埃的${p=0}$，记${\rho=\frac\varepsilon{c^2}}$，就是${T^{\mu\nu}=\rho\,U^\mu U^\nu}$。

:::proof
**证明**：在局部惯性系里，${g^{\mu\nu}=\eta^{\mu\nu}}$，它就是[狭义相对论的式子](lesson:physics.special-relativity.stress-energy-tensor#thm-perfect-fluid)。两边都是张量，在一套坐标里相等，在每套坐标里都相等。
:::

$\varepsilon$、$p$、$\rho$都是随着流体去量的，和坐标无关。狭义相对论那一节里，尘埃的$\rho$写作$mn_0$。

$T^{\mu\nu}$的分量却跟着坐标走。拿平直时空里一团静止的尘埃来看，${T^{00}=\rho c^2}$。把时间坐标换个标法，令${\bar x^0=2x^0}$，别的不动。每个$0$指标多乘一个$2$，所以${\bar T^{00}=4\rho c^2}$。

尘埃没有变密，变的只是标签。那么，能量密度该怎样从分量里读出来？

::anchor{id="thm-measured-energy-density"}
**定理（量到的能量密度）**　设观察者经过事件$p$，四维速度是$W^\mu$。他用随身的钟和尺，量到$p$处的能量密度是$\frac1{c^2}\,T_{\mu\nu}W^\mu W^\nu$，其中$T_{\mu\nu}=g_{\mu\rho}\,g_{\nu\sigma}T^{\rho\sigma}$。

:::proof
**证明**：在$p$处取此刻和他同速的局部惯性系，那里${W^\mu=(c,0,0,0)}$，式子成为$T_{00}$。那里:term[度规]{id="physics.general-relativity.spacetime-metric"}是$\eta$，两个$0$指标降下来不变号，所以它等于$T^{00}$，照定义就是他量到的能量密度。式子没有剩下的指标，在哪套坐标里算都一样。
:::

读法：能量密度也是两样东西合起来的数，一样是物质，一样是去量的人。

观察者随流体一起走时${W=U}$。代进理想流体的式子，用${g_{\mu\nu}U^\mu U^\nu=c^2}$，得到的正是$\varepsilon$。${\varepsilon+p>0}$时，相对流体运动的人量到的更大。

### 协变守恒

::anchor{id="thm-covariant-conservation"}
**定理（:term[协变守恒]{id="physics.general-relativity.covariant-conservation"}，covariant conservation）**　设$T^{\mu\nu}$是一块时空里全部物质和光合起来的能量-动量张量，$\nabla$是:term[时空度规]{id="physics.general-relativity.spacetime-metric"}的列维-奇维塔联络。照:term[最小耦合]{id="physics.general-relativity.minimal-coupling"}的假设，${\nabla_\mu T^{\mu\nu}=0}$。在每套坐标里，它就是${\frac1{\sqrt{\lvert g\rvert}}\,\partial_\mu\bigl(\sqrt{\lvert g\rvert}\,T^{\mu\nu}\bigr)+\Gamma^\nu_{\mu\lambda}\,T^{\mu\lambda}=0}$，$\lvert g\rvert$是度规矩阵的行列式的绝对值。

:::proof
**证明**：狭义相对论里，没有外力时${\partial_\mu T^{\mu\nu}=0}$。它是张量等式，只含一阶导数，照最小耦合换成${\nabla_\mu T^{\mu\nu}=0}$。

写开时，两个上标各补一项，

$$
\nabla_\mu T^{\mu\nu}=\partial_\mu T^{\mu\nu}+\Gamma^\mu_{\mu\lambda}\,T^{\lambda\nu}+\Gamma^\nu_{\mu\lambda}\,T^{\mu\lambda} .
$$

前两项合成带$\sqrt{\lvert g\rvert}$的一项，这就是[两个上标时的散度](lesson:math.differential-geometry.tensor-covariant-derivative#thm-tensor-divergence)那条定理。它要求$\Gamma$是度规的克里斯托费尔符号，散度（divergence）对第一个指标取，这里都满足。
:::

读法：到任何一个事件处的小舱里去看，那里的能量和动量只在流进流出，没有凭空多出来的。

两种写法里，后一种更能看出门道。前一项是流进流出的账，$\sqrt{\lvert g\rvert}$管的是坐标盒子的体积。$T^{\mu\nu}$是对称的，后一项一般消不掉，它不是从边界流进来的。

拿开头的尘埃来试。地面附近${g_{00}\approx1+\frac{2\alpha x}{c^2}}$，由[牛顿极限](lesson:physics.general-relativity.newtonian-limit)那一节，${\Gamma^x_{00}\approx\frac12\,\partial_xg_{00}=\frac\alpha{c^2}}$。所以${\nu=x}$时，后一项约是

$$
\Gamma^x_{00}\,T^{00}\approx\frac\alpha{c^2}\cdot\rho c^2=\rho\alpha .
$$

$\Gamma$的别的分量也有贡献，都小得多，下面会估。它和前面算出的$-\rho\alpha$加起来，正好是零。守恒式修好了。

$-\Gamma^\nu_{\mu\lambda}T^{\mu\lambda}$挪到右边，样子就像每立方米受的外力，这里就是重力。可是它不是张量，换到小舱里，它在那个事件处就没有了。外力做不到这一点。

边界情况：

- $T^{\mu\nu}$要把参加交换的东西都算上。只算带电的尘埃，不算它四周的电磁场，$\nabla_\mu T^{\mu\nu}$就不是零，等于电磁场给尘埃的力密度。
- 引力不在$T^{\mu\nu}$里，也不写在右边。它已经在$\nabla$里了。
- 真空里${T^{\mu\nu}=0}$，等式自动成立，什么也没有说。

这个等式以后还有一个来历。有了[爱因斯坦场方程](lesson:physics.general-relativity.einstein-field-equations)，它会自动成立，不必另外假设。

### 弱而慢的时候

在:term[牛顿极限]{id="physics.general-relativity.newtonian-limit"}（Newtonian limit）里，它应当变回牛顿力学的式子。

照抄[那里的条件](lesson:physics.general-relativity.newtonian-limit#def-newtonian-limit)：场弱，不随时间变或者变得很慢，物体和物质里的粒子都比光慢得多。末一条用到流体上，这里要的是压强也远小于$\rho c^2$。

气体的压强，至多和每立方米的质量乘上粒子速率的平方同量级。粒子慢，它就远小于$\rho c^2$。液体、固体里粒子还互相推斥，压强不能这样估，平常的也都远小于$\rho c^2$。

::anchor{id="thm-newtonian-fluid"}
**定理（弱场里慢的流体）**　设在:term[静态坐标]{id="physics.general-relativity.static-spacetime"}（static coordinates）里${g_{\mu\nu}=\eta_{\mu\nu}+h_{\mu\nu}}$，${|h_{\mu\nu}|\ll1}$，${g_{00}\approx1+\frac{2\Phi}{c^2}}$，$\Phi$是:term[引力势]{id="physics.general-relativity.gravitational-potential"}（gravitational potential），$h_{ij}$和它的空间导数不比$h_{00}$的大出许多。理想流体的坐标速度${v^i=\dv{x^i}t}$比光慢得多，压强${p\ll\rho c^2}$，${\rho=\frac\varepsilon{c^2}}$，并且${\nabla_\mu T^{\mu\nu}=0}$。则 (1) ${\nu=0}$的分量近似是${\pdv\rho t+\partial_j(\rho v^j)=0}$；(2) ${\nu=i}$的分量近似是${\pdv{(\rho v^i)}t+\partial_j(\rho v^iv^j)=-\partial_ip-\rho\,\partial_i\Phi}$。

读法：前一条说质量不增不减。后一条说，每立方米的动量变了，或者是流来的，或者是压强的差推的，或者是重力拉的。它们就是牛顿力学里流体的连续性方程（continuity equation）和运动方程。

:::proof
**证明思路**：流体慢，所以${T^{00}\approx\rho c^2}$，${T^{0i}\approx\rho cv^i}$，${T^{ij}\approx\rho v^iv^j+p\,\delta^{ij}}$。用上一条定理写开的式子，对$x^0$求导是对$t$求导再除以$c$。

静态的弱场里，不为零的$\Gamma$都只有$\frac1{c^2}\lvert\nabla\Phi\rvert$上下那么大。

(1) 取${\nu=0}$，除以$c$，流进流出的一项就是结论。带$\Gamma$的项和它相比，只有$\frac{\lvert\Phi\rvert}{c^2}$上下，丢掉。这里比的是$\Phi$在流体所占的范围里的变化。

(2) 取${\nu=i}$，带$\Gamma$的项里，最大的一项乘着$T^{00}$：

$$
\Gamma^i_{00}\,T^{00}\approx\frac1{c^2}\,\partial_i\Phi\cdot\rho c^2=\rho\,\partial_i\Phi .
$$

别的各项乘的是$T^{jk}$，比$T^{00}$小得多，丢掉。
:::

丢掉的到底有多大？和留下的主要几项比：

| 丢掉的 | 约是主项的 |
| --- | --- |
| 速度使$U^0$偏离$c$的一份，以及$\Gamma^i_{jk}\,\rho v^jv^k$ | $\frac{v^2}{c^2}$ |
| :term[度规]{id="physics.general-relativity.spacetime-metric"}和$\eta$的差别，它使$U^0$偏离$c$的一份、$h_{ij}$的也在内 | $\lvert h_{\mu\nu}\rvert$ |
| 惯性和重量里的压强 | $\frac p{\rho c^2}$ |

$h_{ij}$对慢的东西有两份影响。一份跟着$\Gamma^i_{jk}$来，大小是$\frac{v^2}{c^2}$。另一份藏在$g^{ij}$里，大小是$|h_{ij}|$，东西停着也有。

场不是静态、只是变得很慢时，还要添几项。它们也小，有多小，还要看产生场的物质动得多快，见[牛顿极限](lesson:physics.general-relativity.newtonian-limit)第 5 题。

第一条只说了质量，没有看见动能。原因就在上面的表里。$1$千克石头的:term[静能]{id="physics.special-relativity.rest-energy"}（rest energy）$mc^2$是$9\times10^{16}$焦。落下来得到的$49$焦，只有它的$5\times10^{-16}$，正好在丢掉的那一档里。

要看见动能，得先把静能的那一大份扣干净，例 1 就来做这件事。

### 尘埃自己会走测地线

:term[测地线假设]{id="physics.general-relativity.geodesic-principle"}说，只受引力的小物体走测地线（geodesic）。[测地线方程与自由下落](lesson:physics.general-relativity.geodesic-equation)那一节许诺过，对一团尘埃，这一条可以推出来。

::anchor{id="thm-dust-geodesic"}
**定理（尘埃走测地线）**　设尘埃的能量-动量张量是${T^{\mu\nu}=\rho\,U^\mu U^\nu}$，$\rho$和$U^\mu$光滑，处处${g_{\mu\nu}U^\mu U^\nu=c^2}$，$\nabla$是:term[时空度规]{id="physics.general-relativity.spacetime-metric"}的列维-奇维塔联络。如果${\nabla_\mu T^{\mu\nu}=0}$，那么${\nabla_\mu(\rho\,U^\mu)=0}$，并且在${\rho>0}$的地方${U^\mu\nabla_\mu U^\nu=0}$，也就是每颗尘粒的世界线（world line）都是类时（timelike）测地线。

:::proof
**证明**：照乘积求导，

$$
\nabla_\mu(\rho\,U^\mu U^\nu)=U^\nu\,\nabla_\mu(\rho\,U^\mu)+\rho\,U^\mu\nabla_\mu U^\nu=0 .
$$

用$U_\nu$去乘，对$\nu$求和。度规的协变导数是零，所以对${U_\nu U^\nu=c^2}$求导，得${2\,U_\nu\nabla_\mu U^\nu=0}$。后一项没有了，剩下${c^2\,\nabla_\mu(\rho\,U^\mu)=0}$。

这是头一个结论。代回原式，前一项是零，所以${\rho\,U^\mu\nabla_\mu U^\nu=0}$。${\rho>0}$的地方可以除掉它。$U^\mu\nabla_\mu U^\nu$就是沿尘粒自己的世界线求的$\frac{DU^\nu}{\dd\tau}$，它等于零，正是[类时测地线的方程](lesson:physics.general-relativity.geodesic-equation#thm-timelike-geodesic)。
:::

读法：能量和动量处处不多不少，尘粒就没有别的路可走。它的四个式子，一个管质量守恒，三个管怎样落。

证法和狭义相对论里[尘埃的运动](lesson:physics.special-relativity.stress-energy-tensor#thm-dust-motion)一样，只是$\partial$换成了$\nabla$。那里的结论是匀速直线，这里是测地线。

有什么意义？[万有引力定律和运动定律](lesson:physics.newtonian-mechanics.gravitation)在牛顿力学里是两条，各说各的。这里物质怎样在引力里走，已经包含在能量和动量的守恒里了。

边界情况：

- 有压强就不能照搬，见第 6 题。
- 真的石头里有内力，不是尘埃。小物体走测地线，也有人由${\nabla_\mu T^{\mu\nu}=0}$证出来，要的条件更多，这里不证，仍当作假设。

### 压强也有重量

反过来看不落的东西。大气、海水、星体里的物质，被下面的压强托着。托住它们，要多大的压强差？

::anchor{id="thm-hydrostatic"}
**定理（静止流体的平衡）**　设一团理想流体在:term[静态坐标]{id="physics.general-relativity.static-spacetime"}里静止，也就是${U^i=0}$，它的能量-动量张量满足${\nabla_\mu T^{\mu\nu}=0}$。则对${j=1,2,3}$都有${\partial_jp=-(\varepsilon+p)\,\partial_j\ln\sqrt{g_{00}}}$。

:::proof
**证明**：静止时${(U^0)^2=\frac{c^2}{g_{00}}}$。把$T^{\mu\nu}$拆成两份，

$$
T^{\mu\nu}=S^{\mu\nu}-p\,g^{\mu\nu},\qquad S^{00}=\frac{\varepsilon+p}{g_{00}} ,
$$

$S^{\mu\nu}$的别的分量全是零。

取${\nu=i}$。:term[度规]{id="physics.general-relativity.spacetime-metric"}的协变导数是零，静态坐标里${g^{0i}=0}$，所以${\nabla_\mu(p\,g^{\mu i})=g^{ij}\,\partial_jp}$。

$S^{\mu i}$全是零，${\nabla_\mu S^{\mu i}}$就只剩${\Gamma^i_{00}\,S^{00}}$。静态坐标里[${\Gamma^i_{00}=-\frac12\,g^{ij}\,\partial_jg_{00}}$](lesson:physics.general-relativity.newtonian-limit)，这是精确的。合起来，

$$
-\frac{\varepsilon+p}{2g_{00}}\,g^{ij}\,\partial_jg_{00}-g^{ij}\,\partial_jp=0 .
$$

$g^{ij}$可逆，可以去掉。${\frac{\partial_jg_{00}}{2g_{00}}=\partial_j\ln\sqrt{g_{00}}}$，就是要证的式子。
:::

读法：每往下一点，压强都要多出一份，去托住上面那一层。这一层有多重，不光看能量密度$\varepsilon$，还要加上压强。

弱场、${p\ll\varepsilon}$时，${\ln\sqrt{g_{00}}\approx\frac\Phi{c^2}}$，它就是${\nabla p\approx-\rho\,\nabla\Phi}$。水下每深一米压强增加多少，牛顿力学就是这样算的。

压强为什么有重量？狭义相对论里已经见过，流体以速度$u$运动时，低速下动量密度约是${(\varepsilon+p)\frac u{c^2}}$。所以推动它，每立方米要的力是$\frac{\varepsilon+p}{c^2}$乘上加速度，压强也贡献惯性。

照:term[等效原理]{id="physics.general-relativity.equivalence-principle"}（equivalence principle），把流体托在地面上，和在火箭里推着它加速，是一回事。推起来多费的力，称起来就是多出的重量。

平时察觉不到。地面空气的压强是$10^5$帕，$\rho c^2$却有$10^{17}$焦每立方米，压强那一份只有一万亿分之一。光里不同，压强是能量密度的三分之一。:term[中子星]{id="physics.astrophysics.neutron-star"}（neutron star）里，压强也可以有能量密度的十分之几。

边界情况：

- 尘埃的${p=0}$。只要${\varepsilon>0}$，定理就要求$g_{00}$在那里不随地点变。所以$g_{00}$随地点变的地方，尘埃停不住。
- 流体在流动、星体在转动时，${U^i\ne0}$，这个式子不能用，要回到一般的守恒式。
- 式子里的$\varepsilon$和$p$是随流体去量的，不是$T^{\mu\nu}$的坐标分量。

### 没有现成的总能量

平直时空里，物质只占有限的地方时，把${\partial_\mu T^{\mu\nu}=0}$在全空间积分，就得到总能量、总动量不变。弯曲时空里，这一步一般走不通。

- 写开以后，除了流进流出，还多出$\Gamma^\nu_{\mu\lambda}T^{\mu\lambda}$。积分时它留在里面，成不了边界上的账。
- $\nu$是切向量（tangent vector）的指标。各处的动量属于不同的切空间（tangent space），搬到一处再加，走的路不同，结果可以不同。[张量的协变导数](lesson:math.differential-geometry.tensor-covariant-derivative)第 7 题（2）在球面上说过这件事。

所以${\nabla_\mu T^{\mu\nu}=0}$是一条只管近处的守恒。它保证每个事件旁边没有东西凭空出现，不保证有一个总数不变。

:term[度规]{id="physics.general-relativity.spacetime-metric"}不随时间变时，可以救回一个总数，见第 5 题。膨胀的宇宙里度规一直在变，这一个也没有了，见[宇宙学红移](lesson:physics.general-relativity.cosmological-redshift)。

## 几何图像

![左右两幅图，横轴从低处到高处，竖轴是时间，各有一个虚线的方框。左图标着「自由下落的小舱里看」：四条竖直的世界线从方框下边进来，从上边出去，进出时都有一支竖直向上的强调色箭头，一样长。右图标着「地面上看」：五条世界线起初竖直，往上越来越向低处弯。四条从方框下边进来，箭头竖直。一条从高处一边进来，一条从低处一边出去，这两支箭头斜得一样。四条从上边出去，箭头都向低处斜。](dust-two-frames.svg)

同一团尘埃，画在两套坐标里。每条线是一颗尘粒的世界线，虚线框是固定在那套坐标里的一小段地方、一小段时间。箭头是穿过边界的那一刻，尘粒的四维动量（four-momentum），竖直的一份是能量，水平的一份是动量。右图的倾斜极度夸张了。

左图进四条，出四条，箭头也配得上。右图进五条，出五条，尘粒没有多也没有少，箭头却配不上。侧边的一进一出抵消了，下边进来的箭头笔直，上边出去的都朝低处斜。

多出来的朝下的动量，没有从哪条边流进来。它来自守恒式里带$\Gamma$的那一项。

## 例题

### 例 1　石头的动能是谁量到的

$1$千克的石头从离地$5$米处松手，不计空气，重力加速度取$9.8\,\mathrm{m/s^2}$。把它当作一小团尘埃，质量记作$m$。取随地面静止的:term[静态坐标]{id="physics.general-relativity.static-spacetime"}。

(1) 守恒式的${\nu=0}$分量，对石头的$U^0$说了什么？

(2) 沿途每一处都有人站着，相对地面不动。石头经过时，他们量到的能量怎样变？

(3) 换成一间和石头一起下落的小舱，同一件事是什么样？

**为什么想到这么做**：能量的守恒该看${\nu=0}$。讲解说过，动能比:term[静能]{id="physics.special-relativity.rest-energy"}小太多，直接取近似就看不见了。所以先不取近似，靠质量守恒把静能那一份干净地分出来，最后才用弱场。

**推导**：(1) 尘埃的${T^{\mu0}=\rho\,U^\mu U^0}$。由尘埃走测地线的定理，${\nabla_\mu(\rho\,U^\mu)=0}$，所以${\nu=0}$的分量只剩

$$
\rho\,U^\mu\partial_\mu U^0+\Gamma^0_{\mu\lambda}\,\rho\,U^\mu U^\lambda=0 .
$$

静态坐标里，上标是$0$的$\Gamma$只有${\Gamma^0_{0j}=\Gamma^0_{j0}=\frac{\partial_jg_{00}}{2g_{00}}}$不为零。$U^\mu\partial_\mu$就是沿世界线对$\tau$求导，约去$\rho$，

$$
\dv{U^0}\tau+\frac{U^0}{g_{00}}\,\dv{g_{00}}\tau=0,\qquad\text{也就是}\quad\dv{(g_{00}U^0)}\tau=0 .
$$

一路上$g_{00}U^0$不变。

(2) 站着的人只有${W^0=\frac c{\sqrt{g_{00}}}}$不为零。石头的四维动量是$mU^\mu$，他量到的能量是

$$
E=m\,g_{00}\,U^0W^0=\frac{mc\,(g_{00}U^0)}{\sqrt{g_{00}}} .
$$

分子不变，分母随高度变。刚松手时石头静止，${U^0=\frac c{\sqrt{g_{00}}}}$，$g_{00}$取松手处的值，记作$g_{00}(\text{起})$。所以

$$
E=mc^2\,\sqrt{\frac{g_{00}(\text{起})}{g_{00}}}\approx mc^2+m\,(\Phi_{\text{起}}-\Phi) .
$$

末一步用了${g_{00}\approx1+\frac{2\Phi}{c^2}}$，丢掉的是$\bigl(\frac\Phi{c^2}\bigr)^2$那么大的项。

多出$mc^2$的就是动能。每下落一米，它多$9.8$焦，到地面是$49$焦，和牛顿力学一样。对时间求导，它的增长率是${-m\,\vb v\cdot\nabla\Phi}$，正是重力的功率。每立方米的尘埃，就是${-\rho\,\vb v\cdot\nabla\Phi}$。

(3) 在小舱的坐标里，石头停着，在石头所在的事件处$\Gamma$全是零。它没有动能，也没有谁给它功率。${\partial_\mu T^{\mu\nu}=0}$的每一项都是零。

所以石头自己什么也没有发生，真空里也没有能量流过来。变的是去量的人。沿途站着的人，每一个都被地面推着，在小舱看来，他们一个比一个迎面冲得更快。石头对他们的动能，也就一个比一个大。

把账记在地面的坐标里，就要靠${\Gamma^0_{0j}T^{0j}}$这一类的项来平账，平常说动能是从:term[引力场]{id="physics.general-relativity.gravitational-field"}（gravitational field）来的。这是一种记账的说法，换一套坐标，这笔收入就没有了。

真去写开，这笔收入还不止重力的功率。${\nu=0}$的分量里，$\Gamma^0_{\mu\lambda}T^{\mu\lambda}$有相同的两份，合起来是$2\,\Gamma^0_{0j}T^{0j}$。弱场里${\Gamma^0_{0j}\approx\frac{\partial_j\Phi}{c^2}}$，尘埃慢，${T^{0j}\approx\rho cv^j}$。挪到右边，乘上$c$换成功率：

$$
-c\cdot2\,\Gamma^0_{0j}T^{0j}\approx-2\rho\,\vb v\cdot\nabla\Phi .
$$

这是重力功率的两倍。一半变成了动能。另一半记的是坐标分量自己的变化：石头就算停着，${U^0=\frac c{\sqrt{g_{00}}}}$，低处的也比高处的大。

所以动能要照 (2) 那样，由站着的人去量，不能直接从坐标分量里读。

### 例 2　热也往下沉

1930 年，托尔曼（Richard Tolman）讨论过一个问题：热要是有重量，:term[热平衡]{id="physics.thermal-physics.thermal-equilibrium"}（thermal equilibrium）会是什么样？

一只竖直的空腔里装满:term[热辐射]{id="physics.thermal-physics.thermal-radiation"}（thermal radiation），相对:term[静态坐标]{id="physics.general-relativity.static-spacetime"}静止，早已不再变化。辐射各个方向都一样，是理想流体，${p=\frac\varepsilon3}$。

(1) 能量密度$\varepsilon$随高度怎样变？

(2) :term[温度]{id="physics.thermal-physics.temperature"}（temperature）怎样变？热辐射的能量密度和温度的四次方成正比，这里当已知，见[光子气体与斯特藩-玻尔兹曼定律](lesson:physics.thermal-physics.photon-gas#thm-radiation-energy)。

(3) 地面上每低$1$千米，差多少？一颗:term[中子星]{id="physics.astrophysics.neutron-star"}的表面${g_{00}=0.655}$，那里和极远处比呢？

**为什么想到这么做**：静止的流体，压强怎样随高度变，由平衡的定理定死。光的压强又由能量密度定，所以方程里只剩一个未知的量，可以积分出来。

**推导**：(1) 把${p=\frac\varepsilon3}$代进${\partial_jp=-(\varepsilon+p)\,\partial_j\ln\sqrt{g_{00}}}$，

$$
\tfrac13\,\partial_j\varepsilon=-\tfrac43\,\varepsilon\,\partial_j\ln\sqrt{g_{00}},\qquad
\partial_j\ln\varepsilon=-2\,\partial_j\ln g_{00} .
$$

所以${\partial_j\ln(\varepsilon\,g_{00}^2)=0}$，空腔里$\varepsilon\,g_{00}^2$处处相同。低处$g_{00}$小，能量密度就大，辐射往下沉了一点。

(2) $\varepsilon$正比于$T^4$，这里$T$是温度，由当地静止的人去量。于是$T^4g_{00}^2$处处相同，开四次方，

$$
T\sqrt{g_{00}}=\text{常数} .
$$

热平衡的时候，不是各处一样热，低处反而更热。别的东西和当地的辐射处在热平衡，温度也就一样，所以这个结论不只管光。

(3) 地面附近，$\ln\sqrt{g_{00}}$每低一米减小$\frac{9.8}{c^2}$，低$1$千米，温度只高出

$$
\frac{9.8\times1000}{(2.998\times10^8)^2}\approx1.1\times10^{-13}
$$

那么大的比例，量不出来。中子星表面${\frac1{\sqrt{0.655}}\approx1.24}$，比极远处热$24\%$。

热是能量，能量有重量，所以热平衡也分上下。人们一向把「处处一样热」当作热平衡的意思，那是忽略了重力才对的说法。

低处更热，热为什么不往上流？用[静态时空里的频移](lesson:physics.general-relativity.newtonian-limit#thm-static-redshift)看一眼就明白。光往上爬，频率之比是${\sqrt{\frac{g_{00}(\text{发})}{g_{00}(\text{收})}}}$，恰好也是高处和低处温度的比。

热辐射的频率全按同一个比例变小，得到的仍是热辐射，温度也按这个比例变低。这里当已知，它靠的是[普朗克定律](lesson:physics.thermal-physics.blackbody-radiation#thm-planck-law)（Planck's law）。照那条定律，每个模式（mode）里平均有几个光子（photon），只看频率和温度的比。光往上爬，这个数不变，所以频率和温度按同一个比例变。

所以下面来的光爬到上面，看着就和上面的辐射一样热，谁也不多给谁。

真的大气上冷下热，每高一千米要冷几度，是另一回事。地面被太阳晒着，空气又不停地上下翻动，它不在热平衡里。

## 常见误区

- 「对尘埃，测地线是由守恒推出来的，所以:term[爱因斯坦等效原理]{id="physics.general-relativity.einstein-equivalence-principle"}用不着了。」推的时候用的${\nabla_\mu T^{\mu\nu}=0}$，是照:term[最小耦合]{id="physics.general-relativity.minimal-coupling"}写出来的。里面已经有这条原理，还有「别的什么也不添」的假设。省掉的只是单独为尘埃立的那一条。
- 「压强往外推，所以压强越大，流体越容易撑住自己。」托住东西的是上下压强的差，不是压强本身。能量密度一样时，压强越大，${\varepsilon+p}$越大，每往下一段，压强就要多增加一些才托得住。
- 「例 2 里低处更热，拿一根铜棒把上下连起来，热就会往上流，直到一样热。」照例 2 的比例，上下已经是:term[热平衡]{id="physics.thermal-physics.thermal-equilibrium"}，铜棒里也不会有热流。要是真的弄成上下一样热，热反而要往低处流，直到低处热出那一点点来。
