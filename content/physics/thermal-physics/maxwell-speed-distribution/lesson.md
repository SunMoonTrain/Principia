---
id: physics.thermal-physics.maxwell-speed-distribution
title: |
  麦克斯韦速率分布
goal: |
  会推出麦克斯韦速率分布，并求最概然速率、平均速率和方均根速率。
prerequisites: [physics.thermal-physics.boltzmann-distribution, math.vector-calculus.cylindrical-spherical]
minutes: 80
summary: |
  平衡态里，分子速率的概率密度正比于$v^2e^{-mv^2/2\kB T}$，峰在${\sqrt{2\kB T/m}}$。
status: reviewed
---

## 这一节要回答的问题

氢是宇宙里最多的元素，地球的大气里却几乎没有氢气。常听到的解释是，氢太轻，跑掉了。

可$300\,\mathrm K$时，氢分子的:term[方均根速率]{id="physics.thermal-physics.rms-speed"}（root-mean-square speed）只有约$1.93\,\mathrm{km/s}$。要从地面离开地球，得有$11.2\,\mathrm{km/s}$。差这么远，它们是怎样跑光的？

## 讲解

### 一个分子的速度怎样分布

屋里的空气是$300\,\mathrm K$。一个氮分子不停地被撞，速度时时在变。先只看它朝东的分量$v_x$。$v_x$在 0 附近，和在$800\,\mathrm{m/s}$附近，哪个更常见？

别的都一样，只有动能$\frac12mv_x^2$不同，$m$是分子的质量。$800\,\mathrm{m/s}$时，这份动能约是$3.6\,\kB T$，$\kB$是:term[玻尔兹曼常量]{id="physics.thermal-physics.boltzmann-constant"}（Boltzmann constant）。所以那里的:term[玻尔兹曼因子]{id="physics.thermal-physics.boltzmann-factor"}（Boltzmann factor）只有 0 附近的约$\frac1{36}$。朝东飞得越快，越少见，朝西也一样。

三个分量要放在一起看。[联合密度](lesson:math.probability.joint-distributions#def-joint-density)（joint probability density）只讲了两个量，三个量的说法在这里补上。

::anchor{id="def-velocity-density"}
把速度的三个分量$v_x$、$v_y$、$v_z$当作三根轴上的坐标，得到的空间叫作速度空间（velocity space）。设$f_{\vb v}(v_x,v_y,v_z)$不取负值。如果速度落在速度空间任一个长方体里的概率，都等于$f_{\vb v}$在这个长方体上的三重积分（triple integral），就说$f_{\vb v}$是速度的概率密度（probability density）。

读法：速度空间里的一点是一个速度，不是一个地方。速度落在一小块里的概率，约是$f_{\vb v}$乘上小块的体积$\dd v_x\dd v_y\dd v_z$。

为什么这样定义：速度连续地变，正好等于某个矢量的概率是 0。能问的是它落在一小块里的机会。

边界情况：$f_{\vb v}$的值不是概率，单位是$\mathrm{(m/s)^{-3}}$。区域换成球，概率也是$f_{\vb v}$在上面的三重积分，这里不证。

::anchor{id="thm-velocity-distribution"}
**定理（:term[麦克斯韦速度分布]{id="physics.thermal-physics.maxwell-velocity-distribution"}，Maxwell velocity distribution）**　设许多分子组成一个系统，整体不流动，和:term[温度]{id="physics.thermal-physics.temperature"}（temperature）为$T$的:term[热库]{id="physics.thermal-physics.heat-reservoir"}（heat reservoir）处在:term[平衡态]{id="physics.thermal-physics.equilibrium-state"}（equilibrium state），合:term[玻尔兹曼分布]{id="physics.thermal-physics.boltzmann-distribution"}（Boltzmann distribution）的条件。经典力学（classical mechanics）适用，势能只由各个原子的位置定，和速度无关。那么其中质量为$m$的一个分子，质心（center of mass）速度的概率密度是${f_{\vb v}=\bigl(\frac m{2\pi\kB T}\bigr)^{3/2}e^{-mv^2/2\kB T}}$，${v^2=v_x^2+v_y^2+v_z^2}$。$v_x$、$v_y$、$v_z$都服从期望为 0、方差为$\frac{\kB T}m$的正态分布（normal distribution），并且[相互独立](lesson:math.probability.joint-distributions#def-independent-rv)（independent）。

:::proof
**证明**：第一步，把全部分子当作一个系统，状态由各个原子的位置和动量（momentum）说清。由[连续状态的玻尔兹曼分布](lesson:physics.thermal-physics.boltzmann-distribution#thm-boltzmann-density)，格子在这些量上均匀。概率密度和$e^{-E/\kB T}$成正比，$E$是全部分子的总能量。

速度和动量成正比，格子在速度分量上也均匀。把一个分子里各原子的速度，换成质心的速度和相对质心的速度。这是线性的换法，体积只差一个常数倍，格子仍然均匀。

第二步，把能量拆开。质心的动能单独是一份，[双原子分子](lesson:physics.thermal-physics.equipartition#def-dof)就是这样。别的分子也一样，各原子相对质心的动量加起来是零，交叉项就抵消了，见[质心系](lesson:physics.newtonian-mechanics.center-of-mass-frame#thm-koenig)。于是$E$等于$\frac12mv^2$加上其余的部分，势能在其余的部分里，那里不含$\vb v$。

指数里相加，就是两个因子相乘。把别的量的各种取法都加起来，不含$\vb v$的因子只给出一个常数。所以

$$
f_{\vb v}\propto e^{-mv_x^2/2\kB T}\,e^{-mv_y^2/2\kB T}\,e^{-mv_z^2/2\kB T} .
$$

第三步，定系数。每个因子和[正态分布的密度](lesson:math.probability.normal-distribution#def-normal-distribution)比一比，期望是 0，方差是$\frac{\kB T}m$。各乘上$\sqrt{\frac m{2\pi\kB T}}$，在整条数轴上的积分就是 1。

第四步，看独立。密度是三个一元密度之积，在长方体上的三重积分就拆成三个一元积分之积。每个一元积分，是一个分量落在自己那个区间里的概率。这正是相互独立的意思。
:::

读法：每个方向上都是一条钟形曲线，中心在 0，宽度约是$\sqrt{\frac{\kB T}m}$。$300\,\mathrm K$的氮气，这个宽度是$298\,\mathrm{m/s}$。温度越高，曲线越宽。分子越重，曲线越窄。

定理没有要求分子互不作用，液体里也成立。液体里的一个分子，和邻居牵连的能量不小，不能只把它自己当作系统。把整块液体当作系统就行了，势能再复杂，也只和位置有关。

麦克斯韦（James Clerk Maxwell）1860 年得到这个分布，靠的是两条假设：各个方向都一样，三个分量相互独立。推法见[多元正态分布](lesson:math.probability.multivariate-normal)第 7 题。现在两条都成了推出来的结果。

边界情况：

- 一大箱气体和外界隔开，没有外面的热库，平衡时也服从这个分布。分子极多、之间牵连的能量可以不计时，盯住一个分子，其余的就是它的热库。这时$T$是气体自己的温度。
- 刮风时，钟形曲线的中心移到风速上，形状不变。
- 室温下，氮分子的振动几乎冻住，要用量子力学算。质心的动能是单独的一份，结论不变。
- 粒子越轻、越密，温度就要越高，经典力学才适用。金属里的电子，室温还远远不够高，定理不成立。怎样判断，见[理想气体的配分函数](lesson:physics.thermal-physics.ideal-gas-partition-function)。

### 从速度到速率

速率只管多快，不管朝哪个方向。问速率在$500$到$501\,\mathrm{m/s}$之间的概率，就要把朝各个方向的都加起来。在速度空间里，这些速度排成一层球壳，半径是 500，厚度是 1，见几何图像。

速率在 0 到$1\,\mathrm{m/s}$之间的，只是一个半径为 1 的小球。那层球壳的体积约是小球的 75 万倍，小格的个数也约是这么多倍。[玻尔兹曼分布与配分函数](lesson:physics.thermal-physics.boltzmann-distribution#thm-equipartition-proof)那一节说，换成速率，小格就不均匀了，指的正是这件事。

::anchor{id="thm-maxwell-speed"}
**定理（:term[麦克斯韦速率分布]{id="physics.thermal-physics.maxwell-speed-distribution"}，Maxwell speed distribution）**　设:term[温度]{id="physics.thermal-physics.temperature"}为$T$的:term[平衡态]{id="physics.thermal-physics.equilibrium-state"}里，质量为$m$的分子服从:term[麦克斯韦速度分布]{id="physics.thermal-physics.maxwell-velocity-distribution"}。那么它的速率${v=|\vb v|}$的概率密度是${f(v)=4\pi\bigl(\frac m{2\pi\kB T}\bigr)^{3/2}v^2e^{-mv^2/2\kB T}}$，${v\ge0}$。

:::proof
**证明**：速率不超过$v$，就是速度落在速度空间里以原点为中心、半径为$v$的球里。换成[球坐标](lesson:math.vector-calculus.cylindrical-spherical#thm-spherical)（spherical coordinates），离原点的距离记作$w$，体积元（volume element）是$w^2\sin\theta\,\dd w\dd\theta\dd\varphi$。

$f_{\vb v}$只和$w$有关，两个角度先积，得$4\pi$。所以

$$
P(\text{速率}\le v)=\int_0^v4\pi w^2\Bigl(\frac m{2\pi\kB T}\Bigr)^{3/2}e^{-mw^2/2\kB T}\,\dd w .
$$

由概率密度的定义，被积的函数就是速率的密度，把$w$写回$v$即得。多出的$4\pi v^2$，是半径为$v$的球面的面积，和[那一节](lesson:math.vector-calculus.cylindrical-spherical)第 8 题一样。
:::

读法：速率越大，球壳越大，小格越多，这是$v^2$。可每个小格的份量也越轻，这是指数。先是$v^2$占上风，后是指数占上风，中间就有一个峰。

分子很多时，速率在$v$到${v+\dd v}$之间的分子，约占全部的$f(v)\,\dd v$。这里的$f$是概率密度，不是[能量均分定理](lesson:physics.thermal-physics.equipartition#def-quadratic-term)里平方项的个数。

边界情况：速度空间里，密度最大的一点是原点，$f(0)$却是 0。两句话不矛盾，原点附近没有几个小格。

### 三个速率

用一个数概括这条曲线，常用的有三个。:term[方均根速率]{id="physics.thermal-physics.rms-speed"}已经见过，先给另外两个起名。

::anchor{id="def-most-probable-speed"}
气体处在:term[平衡态]{id="physics.thermal-physics.equilibrium-state"}时，使速率的概率密度$f(v)$最大的那个速率，叫作分子的:term[最概然速率]{id="physics.thermal-physics.most-probable-speed"}（most probable speed），记作$v_{\mathrm p}$。

读法：取一样窄的一小段速率，放在$v_{\mathrm p}$那里，框住的分子最多。为什么专门起名：它是峰的位置，下面还要拿它当量速率的尺子。

边界情况：速率正好等于$v_{\mathrm p}$的概率是 0。

::anchor{id="def-mean-speed"}
同一时刻所有分子的速率的平均值，叫作:term[平均速率]{id="physics.thermal-physics.mean-speed"}（mean speed），记作$\langle v\rangle$。分子很多时，它几乎等于按概率求的期望$\int_0^{+\infty}vf(v)\,\dd v$，下面把两者当作一回事。

读法：不管方向，只问平均跑多快。为什么专门起名：每秒有多少分子撞到器壁，由它和气体的疏密定。

边界情况：它不是平均速度的大小。气体不流动时，朝各个方向的互相抵消，速度矢量平均起来是零。

::anchor{id="thm-three-speeds"}
**定理**　在:term[温度]{id="physics.thermal-physics.temperature"}为$T$的:term[麦克斯韦速率分布]{id="physics.thermal-physics.maxwell-speed-distribution"}里，质量为$m$的分子的最概然速率${v_{\mathrm p}=\sqrt{\frac{2\kB T}m}}$，平均速率${\langle v\rangle=\sqrt{\frac{8\kB T}{\pi m}}}$，方均根速率${v_{\mathrm{rms}}=\sqrt{\frac{3\kB T}m}}$。

:::proof
**证明**：记${a=\frac m{2\kB T}}$，则${f(v)=4\pi\bigl(\frac a\pi\bigr)^{3/2}v^2e^{-av^2}}$。

最概然速率。求导，

$$
\bigl(v^2e^{-av^2}\bigr)'=2v\,(1-av^2)\,e^{-av^2} .
$$

${v<\frac1{\sqrt a}}$时它是正的，${v>\frac1{\sqrt a}}$时是负的。所以峰在${\frac1{\sqrt a}=\sqrt{\frac{2\kB T}m}}$。

平均速率。直接求导可以验证，$-\frac{av^2+1}{2a^2}e^{-av^2}$的导数是$v^3e^{-av^2}$。它在${v=0}$处是$-\frac1{2a^2}$，${v\to+\infty}$时趋于 0，所以

$$
\int_0^{+\infty}v^3e^{-av^2}\,\dd v=\frac1{2a^2} ,\qquad\langle v\rangle=4\pi\Bigl(\frac a\pi\Bigr)^{3/2}\cdot\frac1{2a^2}=\frac2{\sqrt{\pi a}}=\sqrt{\frac{8\kB T}{\pi m}} .
$$

方均根速率。每个分量的期望是 0，$\langle v_x^2\rangle$就是[方差](lesson:math.probability.normal-distribution#thm-normal-moments)$\frac{\kB T}m$。三个分量相加，${\langle v^2\rangle=\frac{3\kB T}m}$，再开方。
:::

读法：三个速率之比约是${1:1.128:1.225}$。快的一侧拖着长尾巴，把平均速率拉到峰的右边。求方均根时先平方，快的分子份量更重，所以它最大。

[气体动理论](lesson:physics.thermal-physics.kinetic-theory#def-rms-speed)由压强得到的方均根速率，也是这个式子，两条路对上了。

拿$v_{\mathrm p}$当尺子，记${u=\frac v{v_{\mathrm p}}}$，$u$的概率密度是

$$
\frac4{\sqrt\pi}\,u^2e^{-u^2} .
$$

式子里没有温度，也没有质量。各种气体、各种温度共用一条曲线，不同的只是尺子有多长。

### 每秒有多少分子撞到器壁

一块器壁每秒挨多少次撞？[气体的黏性](lesson:physics.thermal-physics.viscosity)、[热传导与扩散](lesson:physics.thermal-physics.heat-conduction-diffusion)数过穿过一个平面的分子。那里粗略地当作六分之一朝着平面飞，现在准确地数。

::anchor{id="thm-effusion"}
**定理**　气体分子的:term[数密度]{id="physics.thermal-physics.number-density"}（number density）处处是$\frac NV$。设每一种速率的分子，速度的方向在各个方向上机会均等，:term[平均速率]{id="physics.thermal-physics.mean-speed"}是$\langle v\rangle$。那么单位时间里，撞到单位面积器壁上的分子数是${\frac14\cdot\frac NV\langle v\rangle}$。

:::proof
**证明**：第一步，先看一种速率$v$、一个方向。设速度和器壁的法线（指向器壁的一侧）成$\theta$角，${\theta<\frac\pi2}$。照[气体动理论](lesson:physics.thermal-physics.kinetic-theory)第 6 题，$\Delta t$里撞到面积$\Delta A$上的，都在长$v\Delta t$的斜柱体里，见几何图像的右图。

斜柱体的体积是$v\cos\theta\,\Delta t\,\Delta A$。$\Delta t$取得很短，柱体里的分子还来不及互相碰撞。所以单位时间撞到单位面积上的这种分子，个数是它们的数密度乘上$v\cos\theta$。

第二步，对方向求平均。方向机会均等，就是在单位球面上，面积相等的两块机会相等。由球坐标的体积元，$\theta$到${\theta+\dd\theta}$的那一圈，面积是$2\pi\sin\theta\,\dd\theta$。它占整个球面$4\pi$的$\frac12\sin\theta\,\dd\theta$。

记${c=\cos\theta}$，$\sin\theta\,\dd\theta$正好是$c$减少的量。所以$c$落在一段里的概率，是这一段长度的一半，$c$在$[-1,1]$上均匀分布。

背着器壁飞的，${c<0}$，撞不上，贡献是 0。朝着器壁飞的，贡献和$c$成正比。所以$v\cos\theta$对方向求平均，是$v$乘上

$$
\int_0^1c\cdot\frac12\,\dd c=\frac14 .
$$

第三步，对速率求平均。速率为$v$的那些分子，贡献是$\frac14v$乘上自己的数密度。各种速率加起来，就是$\frac14\cdot\frac NV\langle v\rangle$。
:::

读法：$\frac14$里，一个$\frac12$是只有一半朝着器壁飞，另一个$\frac12$是斜着飞的靠近得慢。

速率怎样分布都行，哪怕全都相同，例如:term[光子]{id="physics.quantum-mechanics.photon"}（photon）。[光子气体与斯特藩-玻尔兹曼定律](lesson:physics.thermal-physics.photon-gas)算小孔漏出多少光，用的也是这个$\frac14$。

服从:term[麦克斯韦分布]{id="physics.thermal-physics.maxwell-speed-distribution"}时，$\frac14\langle v\rangle$约是$0.230\,v_{\mathrm{rms}}$，$v_{\mathrm{rms}}$是:term[方均根速率]{id="physics.thermal-physics.rms-speed"}。粗估用的是$\frac16v_{\mathrm{rms}}$，少了将近三成。差的只是一个系数，那两节的结论怎样随:term[温度]{id="physics.thermal-physics.temperature"}、压强变，不受影响。

::anchor{id="def-effusion"}
器壁上开一个小孔，外面是真空。孔比分子的:term[平均自由程]{id="physics.thermal-physics.mean-free-path"}（mean free path，相邻两次碰撞之间平均飞过的路程）小得多，壁又很薄时，分子一个一个各自穿过孔飞出去，这叫作:term[泻流]{id="physics.thermal-physics.effusion"}（effusion）。

读法：每秒漏出的个数，就是本来要撞在这块面积上的个数，每单位面积是$\frac14\cdot\frac NV\langle v\rangle$。为什么要求孔小：分子在孔附近几乎不相撞，少了这几个，别的分子的方向仍然均匀。

:term[理想气体]{id="physics.thermal-physics.ideal-gas"}（ideal gas）服从麦克斯韦速率分布时，每单位面积每秒漏出${\frac p{\sqrt{2\pi m\kB T}}}$个，$p$是压强。推导见例 2。

边界情况：孔比平均自由程大得多时，气体成股地喷出来，定理不能用。车胎扎了洞漏气是这一种，不是泻流。

### 尾巴有多长

::anchor{id="thm-speed-tail"}
**定理**　在:term[麦克斯韦速率分布]{id="physics.thermal-physics.maxwell-speed-distribution"}里，设${u>0}$，速率超过$uv_{\mathrm p}$的分子占的比例，是${\frac2{\sqrt\pi}\Bigl(ue^{-u^2}+\int_u^{+\infty}e^{-w^2}\,\dd w\Bigr)}$，$v_{\mathrm p}$是:term[最概然速率]{id="physics.thermal-physics.most-probable-speed"}。只留括号里的第一项，算出的比例偏小，真实的比例比它多出的部分，不超过它的$\frac1{2u^2}$。

:::proof
**证明**：比例是${\frac4{\sqrt\pi}\int_u^{+\infty}w^2e^{-w^2}\,\dd w}$。$we^{-w^2}$的原函数是$-\frac12e^{-w^2}$，用[分部积分](lesson:math.calculus.integration-by-parts#thm-parts-definite)（integration by parts），

$$
\int_u^{+\infty}w\cdot we^{-w^2}\,\dd w=\frac12ue^{-u^2}+\frac12\int_u^{+\infty}e^{-w^2}\,\dd w .
$$

乘上$\frac4{\sqrt\pi}$，就是第一句。剩下的积分里${w\ge u}$，所以

$$
0<\int_u^{+\infty}e^{-w^2}\,\dd w\le\int_u^{+\infty}\frac wu\,e^{-w^2}\,\dd w=\frac{e^{-u^2}}{2u} .
$$

它和$ue^{-u^2}$之比，不超过$\frac1{2u^2}$。
:::

读法：尾巴大致按$e^{-u^2}$变短。超过$v_{\mathrm p}$的 2 倍，约占 4.6%。超过 3 倍，约占万分之四。比例掉得极快，却不会是零。

现在回到开头。地面附近的氢气，$11.2\,\mathrm{km/s}$约是$v_{\mathrm p}$的 7 倍，够快的几乎没有。就算有，也立刻撞上别的分子。

真正的出口在约五百千米的高处。那里空气极稀，朝上飞的分子多半不会再撞上别的。那里也热得多，随太阳活动变，取$1000\,\mathrm K$。氢在那里是一个个原子，${v_{\mathrm p}\approx4.06\,\mathrm{km/s}}$。

那里的:term[逃逸速度]{id="physics.newtonian-mechanics.escape-velocity"}（escape velocity）约是$10.8\,\mathrm{km/s}$，算法见[引力势能与逃逸速度](lesson:physics.newtonian-mechanics.gravitational-potential)。它约是$v_{\mathrm p}$的 2.66 倍。由尾巴的式子，够快的氢原子约占 0.27%。跑掉一批以后，碰撞又把别的氢原子推进尾巴，几十亿年就这样漏下去。

换成氧原子，指数$-u^2$约是$-112$，几十亿年也几乎漏不掉。所以要看的是尾巴，不是:term[方均根速率]{id="physics.thermal-physics.rms-speed"}。

这是一幅粗略的图景。氢还有别的逃法，例如高空里很快的质子抢来一个电子，变成氢原子飞走。逃得多快，也受下面的氢补上来的快慢限制。

## 几何图像

![左右两幅示意图。左图是速度空间的截面，横轴标着 vx，竖轴标着 vy，画满了横竖间隔都相等的小点，一个点代表一个小格。原点周围有一圈涂成强调色的圆环，从原点画了一个箭头指到环上。右图右侧是一道竖直的器壁，壁上一小段画粗，标着 ΔA。一个淡色的斜平行四边形从 ΔA 向左上方伸出去，它的上边标着 v Δt，中间的箭头指向器壁。一条水平虚线是器壁的法线，它和箭头的夹角标着 θ](velocity-shell.svg)

左图：小格在速度空间里处处一样密。箭头的长度是$v$，圈的厚度是$\dd v$，速率在这一小段里的都落在圈里。图上只画了截面，实际是一层球壳。

右图：证明里的斜柱体。飞得越斜，柱体越矮。示意图，不按比例。

:::anim{component="function-plot"}
range: { x: [0, 2000], y: [0, 3.8] }
functions:
  - expr: "4000*pi*(0.02801/(2*pi*8.314*T))^1.5*x^2*exp(-0.02801*x^2/(2*8.314*T))"
    label: |
      氮气，温度由滑块定
  - expr: "4000*pi*(0.02801/(2*pi*8.314*300))^1.5*x^2*exp(-0.02801*x^2/(2*8.314*300))"
    label: |
      氮气，$300\,\mathrm K$
sliders:
  - name: T
    min: 100
    max: 1000
    step: 50
    default: 600
    label: |
      温度$T$（$\mathrm K$）
:::

氮气的:term[麦克斯韦速率分布]{id="physics.thermal-physics.maxwell-speed-distribution"}。横轴（图上写作 x）是速率$v$，单位是$\mathrm{m/s}$。纵轴（图上写作 y）是$f(v)$，单位是$10^{-3}\,\mathrm{s/m}$。

拖动滑块，:term[温度]{id="physics.thermal-physics.temperature"}越高，峰越往右、越矮，曲线越宽。曲线下的面积始终是 1，所以变宽了就得变矮。$1000\,\mathrm K$时，画面右边以外还有不到千分之四的分子。

## 例题

### 例 1　比步枪子弹还快的氮分子

步枪子弹出膛时，速率大多在每秒几百米到一千米。$300\,\mathrm K$的空气里，氮分子的三个速率各是多少？速率超过$1000\,\mathrm{m/s}$的占多少？氮气的:term[摩尔质量]{id="physics.thermal-physics.molar-mass"}（molar mass）取$28.01\,\mathrm{g/mol}$。

**为什么想到这么做**：三个速率套定理。分子、分母同乘:term[阿伏伽德罗常量]{id="physics.thermal-physics.avogadro-constant"}（Avogadro constant），$\frac{\kB}m$就换成$\frac RM$。求比例，先看$1000\,\mathrm{m/s}$是:term[最概然速率]{id="physics.thermal-physics.most-probable-speed"}的几倍，再用尾巴的式子。

**推导**：${\frac RM=\frac{8.314}{0.02801}\,\mathrm{J/(kg\cdot K)}\approx296.8\,\mathrm{J/(kg\cdot K)}}$，乘上$300\,\mathrm K$，约是$8.905\times10^4\,\mathrm{m^2/s^2}$。所以

$$
\begin{aligned}
v_{\mathrm p}&=\sqrt{2\times8.905\times10^4}\,\mathrm{m/s}\approx422\,\mathrm{m/s},\\
\langle v\rangle&\approx1.128\,v_{\mathrm p}\approx476\,\mathrm{m/s},\\
v_{\mathrm{rms}}&\approx1.225\,v_{\mathrm p}\approx517\,\mathrm{m/s} .
\end{aligned}
$$

$1000\,\mathrm{m/s}$是$v_{\mathrm p}$的${u\approx2.37}$倍，比例是

$$
\frac2{\sqrt\pi}\Bigl(2.37\,e^{-2.37^2}+\int_{2.37}^{+\infty}e^{-w^2}\,\dd w\Bigr)\approx0.0097+0.0008\approx1.05\% .
$$

最后的积分没有初等的原函数，交给计算机算。只留第一项得 0.97%，少算了约十三分之一，在定理给的范围以内。

屋里的空气看着一动不动，可每一百个氮分子里，就约有一个快过出膛的子弹。

### 例 2　干净的表面能干净多久

研究晶体表面的人，要把样品放进真空室。压强抽到$1.0\times10^{-6}\,\mathrm{Pa}$，:term[温度]{id="physics.thermal-physics.temperature"}是$300\,\mathrm K$，剩下的气体当作氮气，看成:term[理想气体]{id="physics.thermal-physics.ideal-gas"}。

每平方米的表面每秒挨多少次撞？表面每平方米约有$10^{19}$个位置能粘住分子。要是撞上就粘住，多久会铺满一层？

**为什么想到这么做**：题里给的是压强，撞壁的定理要的是:term[数密度]{id="physics.thermal-physics.number-density"}和:term[平均速率]{id="physics.thermal-physics.mean-speed"}。由${p=\frac NV\kB T}$，两样都写成压强、温度的式子。

**推导**：把${\frac NV=\frac p{\kB T}}$和${\langle v\rangle=\sqrt{\frac{8\kB T}{\pi m}}}$代进去，

$$
\frac14\cdot\frac NV\langle v\rangle=\frac14\cdot\frac p{\kB T}\sqrt{\frac{8\kB T}{\pi m}}=\frac p{\sqrt{2\pi m\kB T}} .
$$

一个氮分子的质量${m\approx4.65\times10^{-26}\,\mathrm{kg}}$，${\kB T\approx4.14\times10^{-21}\,\mathrm J}$，分母约是$3.48\times10^{-23}\,\mathrm{kg\cdot m/s}$。每平方米每秒约挨$2.9\times10^{16}$次撞。

铺满一层要约$\frac{10^{19}}{2.9\times10^{16}}$秒，约 350 秒。

这样的真空，压强只有大气压的约千亿分之一，刚清理好的表面也不过干净五六分钟。压强低到千分之一，时间就长到一千倍。所以研究表面常要抽到$10^{-9}\,\mathrm{Pa}$上下，铺满一层才要好几天。

实际上撞上的不一定粘住，剩下的也不只是氮气，这里只估计快慢。

## 常见误区

- 「:term[最概然速率]{id="physics.thermal-physics.most-probable-speed"}就是大多数分子的速率。」不对，速率和$v_{\mathrm p}$相差不到百分之一的分子，只占约 1.7%。它是曲线的峰，不是多数。
- 「:term[温度]{id="physics.thermal-physics.temperature"}一样时，轻的分子跑得快，平均动能也大。」不对，$\langle v^2\rangle$和质量成反比，乘上$\frac12m$正好约掉。各种分子的:term[平均平动动能]{id="physics.thermal-physics.mean-translational-kinetic-energy"}（mean translational kinetic energy）都是$\frac32\kB T$。
- 「分子撞来撞去，撞久了速率都会一样。」不对，碰撞也会把一样快的撞成不一样快。两个相同的光滑弹性小球一样快，一个朝东、一个朝北，相撞时球心的连线沿东西方向。它们互换东西方向的速度，一个停下，另一个的速率变为$\sqrt2$倍。
