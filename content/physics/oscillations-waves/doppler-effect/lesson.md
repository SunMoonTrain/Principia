---
id: physics.oscillations-waves.doppler-effect
title: |
  多普勒效应
goal: |
  会求波源或观察者运动时接收到的频率，并解释激波和马赫锥。
prerequisites: [physics.oscillations-waves.harmonic-waves]
minutes: 39
summary: |
  波源动：$f=\frac{f_0}{1-(u_{\mathrm s}/v)\cos\theta}$；观察者动：$f=f_0\bigl(1+\frac{u_{\mathrm o}}v\cos\theta'\bigr)$；波源比波快时形成马赫锥，$\sin\alpha=\frac v{u_{\mathrm s}}$。
status: reviewed
---

## 这一节要回答的问题

一辆救护车鸣着笛，沿直路匀速开来，从你身边经过，再开远。它越来越近，笛声就越来越响。音调是不是也越来越高？

换成一架飞机，一直飞得比声音还快。它从你头顶飞过的那一刻，你会听到什么？

## 讲解

### 多普勒效应

::anchor{id="def-doppler"}
波源或观察者相对介质运动时，观察者接收到的:term[频率]{id="physics.oscillations-waves.frequency"}（frequency）一般和波源发出的频率不同，这种现象叫作:term[多普勒效应]{id="physics.oscillations-waves.doppler-effect"}（Doppler effect）。接收频率相对发出频率的变化叫作:term[频移]{id="physics.oscillations-waves.frequency-shift"}（frequency shift）。接收频率比发出的低，叫作:term[红移]{id="physics.oscillations-waves.redshift"}（redshift）。比发出的高，叫作:term[蓝移]{id="physics.oscillations-waves.blueshift"}（blueshift）。

读法：你听到的音调，不只由喇叭决定，还看喇叭和你各自怎样动。

为什么这样定义：接收频率是观察者每秒数到的波峰个数。波源朝观察者赶，或者观察者迎着波走，后一个波峰在路上花的时间就短些。波峰来得密，每秒数到的就多。两者互相离开时，正好反过来。

红移、蓝移的名字来自光谱，可见光里红光的频率最低。:term[声波]{id="physics.oscillations-waves.sound-wave"}（sound wave）没有颜色，也照样用这两个词。

边界情况：波源和观察者都相对介质静止时，不论相距多远，接收频率都等于发出频率。

::anchor{id="thm-doppler"}
定理：介质里的:term[波速]{id="physics.oscillations-waves.wave-speed"}（wave speed）是$v$，波源发出频率为$f_0$的波，速度都相对介质，波源和观察者离得足够远。（1）观察者静止，波源以速率${u_{\mathrm s}<v}$运动。一个波峰发出时，波源的速度和它到观察者的连线成$\theta$角，则观察者收到这个波峰时的接收频率是${f=\frac{f_0}{1-(u_{\mathrm s}/v)\cos\theta}}$。（2）波源静止，观察者以速率${u_{\mathrm o}<v}$运动，他收到一个波峰时，速度和他到波源的连线成$\theta'$角，则这时的接收频率是${f=f_0\bigl(1+\frac{u_{\mathrm o}}v\cos\theta'\bigr)}$。

读法：朝对方去，频率变高。离对方而去，频率变低。「足够远」说的是，从一个波峰到下一个波峰，连线的方向几乎不变。

:::proof
**证明思路**：先看（1）。波源每隔$\frac1{f_0}$发出一个波峰。这段时间里，它朝观察者走近了$\frac{u_{\mathrm s}\cos\theta}{f_0}$，后一个波峰就少走这段路。所以两个波峰到达的时间间隔是

$$
\frac1{f_0}-\frac{u_{\mathrm s}\cos\theta}{vf_0}=\frac1{f_0}\Bigl(1-\frac{u_{\mathrm s}}v\cos\theta\Bigr) .
$$

取倒数，就是接收频率。

${\theta=0}$时，前方相邻波峰的间距，也就是:term[波长]{id="physics.oscillations-waves.wavelength"}（wavelength），被压缩成$\frac{v-u_{\mathrm s}}{f_0}$。

再看（2）。波源静止，波长仍是${\lambda_0=\frac v{f_0}}$。由[参考系与相对运动](lesson:physics.newtonian-mechanics.relative-motion#thm-galilean)，波峰沿连线相对观察者的速度是$v+u_{\mathrm o}\cos\theta'$。它除以波长，就是他每秒遇到的波峰个数：

$$
f=\frac{v+u_{\mathrm o}\cos\theta'}{\lambda_0}=f_0\Bigl(1+\frac{u_{\mathrm o}}v\cos\theta'\Bigr) .
$$
:::

两种情形并不对称。波源运动时，波长变了。观察者运动时，波长没变，变的是他遇到波峰的快慢。迎面运动时，两个角都是 0，两式分别成为

$$
\frac{f_0}{1-u_{\mathrm s}/v},\qquad f_0\Bigl(1+\frac{u_{\mathrm o}}v\Bigr) .
$$

速率一样大，结果也不相等。速率小时两者很接近，速率大了才分得开。差多少，见第 6 题。

光没有介质，说不上谁相对介质在动。[相对论多普勒效应](lesson:physics.special-relativity.relativistic-doppler)里的公式只有一个，里面的速度是光源相对观察者的速度。

现在可以回答救护车的问题。车还远时，$\theta$接近 0。车越开越近，$\theta$越来越大，开远以后接近$\pi$。$\cos\theta$一路减小，接收频率也就一路降低。

所以笛声越来越响的时候，音调并没有升高，反而在慢慢降低。它一开始就比车上听到的高，经过你身边前后降得最快。

### 激波和马赫锥

波源比波跑得还快时，上面（1）的条件就不满足了。

::anchor{id="def-mach-cone"}
波源沿直线匀速运动，速率$u_{\mathrm s}$大于:term[波速]{id="physics.oscillations-waves.wave-speed"}$v$时，它在各个时刻发出的波向四周扩展成一个个球面。这些球面的包络（envelope）是以波源为顶点、向后张开的圆锥面，叫作:term[马赫锥]{id="physics.oscillations-waves.mach-cone"}（Mach cone）。${M=\frac{u_{\mathrm s}}v}$叫作马赫数（Mach number）。锥面上各个波的扰动叠在一起，形成压强的突变，叫作激波（shock wave）。

读法：包络就是和这些球面都相切的那个面，波源拖着它往前跑。

为什么这样定义：波源比波跑得快，它发出的波就都落在锥面以内。锥面外边还没有任何扰动，里外的分界正是这个面。

边界情况：波源还比波慢、速率却越来越接近$v$时，正前方的波峰越挤越密，$\frac{f_0}{1-u_{\mathrm s}/v}$趋于无穷。真实的空气里，压强起伏大到这样，上面的公式早就不准了。飞机接近:term[声速]{id="physics.oscillations-waves.speed-of-sound"}（speed of sound）时阻力急剧变大，人们把这叫作「声障」，它就和这种堆积有关。

::anchor{id="thm-mach-angle"}
定理：马赫锥的半顶角$\alpha$满足${\sin\alpha=\frac v{u_{\mathrm s}}=\frac1M}$。

:::proof
**证明思路**：设波源此刻在$Q$，经过$P$是时间$t$以前的事。那么${PQ=u_{\mathrm s}t}$。它在$P$发出的波，此刻是以$P$为球心、半径为$vt$的球面。

从$Q$作这个球面的切线，切点到$P$的距离是$vt$。所以切线和$QP$的夹角满足

$$
\sin\alpha=\frac{vt}{u_{\mathrm s}t}=\frac v{u_{\mathrm s}} .
$$

它和$t$无关，所以各个时刻发出的球面，都和同一个圆锥相切。
:::

读法：锥有多尖，只看马赫数，和飞机多大、飞了多久都没有关系。飞机近旁的激波很强，跑得比$v$快，定理说的是离得较远的地方。

现在可以回答飞机的问题。它从你头顶飞过的那一刻，你还在锥面外边，听不到它的一点声音。要等锥面扫到你，才听到一声巨响，叫作音爆（sonic boom）。要等多久，见例 2。

## 几何图像

![左图：波源以 0.5v 向右运动，四个圆是先后发出的四个波峰此刻的位置，圆心是发出时波源所在处，右边挤、左边疏。右图：波源以 2v 向右运动，圆都在以波源为顶点、向左张开的圆锥里，锥面和每个圆相切，半顶角 α 满足 sin α = 1/2](doppler.svg)

两幅图都是某一时刻的截面。大的圆点是波源，箭头只表示它向右运动，长短不按比例。蓝色的圆是先后发出的波峰此刻的位置，小圆点是发出时波源所在处。

左图右边的波峰挤在一起，那里收到的:term[频率]{id="physics.oscillations-waves.frequency"}高。左边的疏开，频率低。右图波源的速率是:term[波速]{id="physics.oscillations-waves.wave-speed"}的 2 倍，圆都包在绿色的:term[马赫锥]{id="physics.oscillations-waves.mach-cone"}里，锥面以外还听不到声音。

## 例题

### 例 1　驶过身边的救护车

救护车的警笛:term[频率]{id="physics.oscillations-waves.frequency"}是$700\,\mathrm{Hz}$。车以$25\,\mathrm{m/s}$驶近、再驶离站在路边的行人，:term[声速]{id="physics.oscillations-waves.speed-of-sound"}取$340\,\mathrm{m/s}$。车离得还远时和开远以后，行人听到的频率各是多少？

**为什么想到这么做**：观察者静止、波源运动，用定理的（1）。车还远时正对着行人驶来，${\theta=0}$。开远以后背着他驶去，${\theta=\pi}$。

**推导**：驶近时

$$
f=\frac{700}{1-25/340}\,\mathrm{Hz}=\frac{700\times340}{315}\,\mathrm{Hz}\approx756\,\mathrm{Hz} .
$$

驶离时

$$
f=\frac{700}{1+25/340}\,\mathrm{Hz}=\frac{700\times340}{365}\,\mathrm{Hz}\approx652\,\mathrm{Hz} .
$$

车从驶近到驶离，音调一共降了约$100\,\mathrm{Hz}$，相当于钢琴上的两三个半音，耳朵很容易听出来。

### 例 2　超音速飞机的音爆

飞机以马赫数$2$在离地$9.0\,\mathrm{km}$的高空水平匀速飞行。:term[声速]{id="physics.oscillations-waves.speed-of-sound"}取$300\,\mathrm{m/s}$，并当作不随高度变化。飞机从一个人的头顶飞过以后，再过多久他听到音爆？

**为什么想到这么做**：:term[马赫锥]{id="physics.oscillations-waves.mach-cone"}的锥面扫到人的时刻，他听到音爆。锥面跟着飞机走。所以先求半顶角，再算锥面扫到这个人时，飞机飞到了哪里。

**推导**：${\sin\alpha=\frac12}$，${\alpha=30^\circ}$。锥面经过这个人时，他到飞机的连线和飞行方向成$30^\circ$。这时飞机已经飞过他的头顶，水平方向上超出

$$
\frac{9.0\,\mathrm{km}}{\tan30^\circ}\approx15.6\,\mathrm{km} .
$$

飞机的速度是$600\,\mathrm{m/s}$，所以再过$\frac{15.6\times10^3}{600}\,\mathrm s\approx26\,\mathrm s$他才听到。

等到那一声巨响传来，飞机早已在十几公里以外了。

## 常见误区

- 「波源以$u$靠近静止的观察者，和观察者以$u$靠近静止的波源，听到的:term[频率]{id="physics.oscillations-waves.frequency"}一样。」前者是$\frac{f_0}{1-u/v}$，后者是$f_0\bigl(1+\frac uv\bigr)$，速率越大差得越多。有介质时，谁相对介质在动是分得出来的。
- 「救护车经过身边的一瞬间，频率从高跳到低。」$\theta$从 0 连续变到$\pi$，频率也连续变化。人离车道越近，$\theta$在车经过时变得越快，音调降得越突然。
- 「超音速飞机只在冲破声障的那一刻发出音爆。」:term[马赫锥]{id="physics.oscillations-waves.mach-cone"}一直跟着超音速飞行的飞机，锥面扫过哪里，哪里就听到音爆。
