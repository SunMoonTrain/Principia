---
id: physics.continuum-mechanics.water-waves
title: |
  水波的快慢
goal: |
  会推出水波的色散关系，用它判断深水、浅水和细波纹各跑多快，并说明海啸为什么到岸边才变高。
prerequisites: [physics.continuum-mechanics.potential-flow, physics.continuum-mechanics.surface-tension, physics.oscillations-waves.group-velocity, math.calculus.hyperbolic-functions]
minutes: 102
summary: |
  小振幅水波${\omega^2=gk\tanh kh}$：深水里越长越快，浅水里都是$\sqrt{gh}$。
status: reviewed
---

## 这一节要回答的问题

2004 年 12 月 26 日，印度洋海底大地震。两小时以后，一颗卫星正好飞过，量到了大洋里的海啸（tsunami）：只有约 60 厘米高。它每小时跑约七百公里，船上的人却不知道它从脚下过去了。到了岸边，它成了几米到几十米高的水墙。

池塘里的细波纹，每秒只走二十几厘米。都是水，快慢为什么差了八百多倍？那堵墙又是从哪里来的？

## 讲解

### 先晃一盆水

端着一盆水走两步，水就晃起来。左头高，右头低，再反过来。来回一趟要几秒？

设盆是长方的，长$L$，静止时水深$h$，水深比长度小得多。$x$从左壁量起。水面在$x$处比静止时高出$\zeta(x,t)$，低下去就是负数。

水面大概像半个余弦：左头最高，正中不动，右头最低。先这样猜，记作${\zeta=A(t)\cos\frac{\pi x}L}$。水又浅，再猜一条：同一个$x$处，从面到底一样快地横着流，流速是$u$。

![一只长方的盆，左壁到右壁标着 L，静止的水面是一条虚线。实线的水面像半个余弦，左头最高，正中和虚线相交，右头最低。水里有五支朝右的蓝色箭头，正中一支最长，越靠近两壁越短。](basin.svg)

图里左头正在往下落，水往右流，正中流得最快。这从下面第一笔账就看得出来。一共两笔账。

第一笔，水没有少。$x$左边的水面，一共鼓起

$$
\int_0^x\zeta\,\dd x'=\frac L\pi A\sin\frac{\pi x}L .
$$

它每秒少掉多少，就有多少水从$x$处往右流过去。水的截面高约$h$，所以

$$
hu=-\frac L\pi\dv At\sin\frac{\pi x}L .
$$

第二笔，谁在推水。水面高的一头，底下的压强大。隔着$\dd x$的两处，压强差是${\rho g\pdv\zeta x\,\dd x}$，它推着当中的水往低的一头加速：

$$
\pdv ut=-g\pdv\zeta x=\frac{\pi g}LA\sin\frac{\pi x}L .
$$

第一笔对时间再求一次导，和第二笔放在一起。两边都是同一个正弦，每一处$x$都能约掉。猜的形状过关了，剩下

$$
\dv{^2A}{t^2}=-gh\frac{\pi^2}{L^2}A .
$$

这是简谐运动（simple harmonic motion），角频率是$\frac{\pi\sqrt{gh}}L$。

::anchor{id="thm-slosh"}
**定理（晃一盆水）**　长方的盆不动，长$L$，水深$h$，$h$比$L$小得多。水没有黏性（viscosity），密度处处一样，起伏比$h$小得多，水面是半个余弦的样子。那么水来回晃一趟的时间近似是${T=\frac{2L}{\sqrt{gh}}}$。

读法：好像有一个浪头以$\sqrt{gh}$从左壁跑到右壁，再跑回来，路程正好是$2L$。

为什么水越浅晃得越慢？同样多的水要从左头搬到右头，口子矮了，搬得就吃力。

浴缸里的水长 1.2 米、深 20 厘米，算出来是 1.7 秒。下回洗澡推一把，数十个来回就能对。

这一盆水里，已经有了水波的两件要紧事。水面升降，水就得流来流去。水面有高低，压强就推着水走。

毛病出在第二条猜测，「从面到底一样快」。池塘两米深，水面上一厘米长的波纹走过，塘底的水怎么会知道？动静能传多深，得认真算。

### 水面上的两个条件

水从静止开始动，没有黏性，密度处处一样，就[有速度势](lesson:physics.continuum-mechanics.potential-flow#thm-potential-exists)：${\vb v=\nabla\varphi}$，${\lap\varphi=0}$。那里的证明只靠跟着水走的圈，圈碰到的是固体还是水面都一样，这里照样能用。:term[速度势]{id="physics.continuum-mechanics.velocity-potential"}（velocity potential）的零点可以随意挑。

设水面静止时是${z=0}$，$z$往上量，水底是平的，在${z=-h}$。波沿$x$方向走，另一个横向处处一样。水面此刻在${z=\zeta(x,t)}$。

水底好办：水不穿过去，${z=-h}$处${\pdv\varphi z=0}$。

水面麻烦，因为它自己会动。要两个条件。

**一，水面上的水一直在水面上。** 跟着水面上的一小块走，它的高度$z$总等于脚下那一处的$\zeta$。它往上的快慢，等于$\zeta$沿着它的路变化的快慢，也就是:term[物质导数]{id="physics.continuum-mechanics.material-derivative"}（material derivative）：

$$
\pdv\varphi z=\pdv\zeta t+\pdv\varphi x\pdv\zeta x\qquad(z=\zeta).
$$

右边两项，好比一个人在会升降的斜坡上走。坡整个抬起来，他就升高。坡不动，他往上坡走，也升高。后一份等于走的快慢乘坡度。

**二，水面上的压强就是大气压。** 用[不定常的伯努利方程](lesson:physics.continuum-mechanics.potential-flow#thm-unsteady-bernoulli)（unsteady Bernoulli equation）。它说，同一时刻${\pdv\varphi t+\frac12v^2+\frac p\rho+gz}$处处相等。

沿着水面，$p$处处是大气压，又有${z=\zeta}$。处处相等的那个数只随时间变，连同大气压的一份，可以并进$\varphi$里去。$\varphi$加上一个只随$t$变的函数，求梯度时没有了，流速一点不变。剩下

$$
\pdv\varphi t+\frac12v^2+g\zeta=0\qquad(z=\zeta).
$$

两条都是准的，可是难解：里面有乘积，水面在哪里又正是要求的东西。浪很平缓时，可以丢掉三样：

- 第一条里的乘积$\pdv\varphi x\pdv\zeta x$。
- 第二条里的$\frac12v^2$。
- 「在${z=\zeta}$处」换成「在${z=0}$处」。

留下来的，每一项只含一次$\varphi$或$\zeta$：

$$
\pdv\varphi z=\pdv\zeta t,\qquad \pdv\varphi t+g\zeta=0\qquad(z=0).
$$

这还是盆里的两笔账。第一条：水面往上升，是因为底下的水在往上来。第二条：高出的水面，换来底下水的加速。

凭什么能丢？先报一个数。深海上有一种涌浪（swell，风暴吹起、传到远处的长浪），10 秒一个，从谷到峰 2 米高。对它来说，丢掉的最多约是留下的$4\%$，来历等求出解以后回头量。

只含一次有一个大好处：两个解加起来，还是解。水面不管是什么形状，都可以拆成许多列简谐波（harmonic wave），各走各的。所以只要把一列算透。

### 每一种波长解一次

取一列往右走的简谐波，${\zeta=a\cos(\omega t-kx)}$。$a$是振幅，$k$是波数（wave number），波长${\lambda=\frac{2\pi}k}$。

第一条说$\pdv\varphi z$和$\pdv\zeta t$同步，而$\pdv\zeta t$是个正弦。所以试${\varphi=f(z)\sin(\omega t-kx)}$。代进拉普拉斯方程（Laplace's equation），正弦约掉，剩下

$$
\dv{^2f}{z^2}=k^2f .
$$

这样的$f$有哪些？令${q=\dv fz+kf}$，方程说${\dv qz=kq}$。所以$q$是常数乘$e^{kz}$。

同样，$\dv fz-kf$是常数乘$e^{-kz}$。两式相减，$f$就是$e^{kz}$和$e^{-kz}$各乘一个常数，加起来。

水底要${\dv fz=0}$。两个指数得配成一对，成为双曲余弦（hyperbolic cosine）：

$$
f=C\cosh k(z+h) .
$$

::anchor{id="thm-water-dispersion"}
**定理（水波的色散关系）**　水没有黏性，密度处处一样，从静止开始动，静止时深度处处是$h$。水面上的压强处处一样，:term[表面张力]{id="physics.continuum-mechanics.surface-tension"}（surface tension）不计。波峰是平行的直线，起伏很小，也就是振幅$a$满足${\frac{ka}{\tanh kh}\ll1}$。那么波数为$k$的简谐波的角频率近似满足${\omega^2=gk\tanh kh}$。

:::proof
**证明**：第一条水面条件给出${\dv fz(0)=-a\omega}$，所以${Ck\sinh kh=-a\omega}$。第二条给出${\omega f(0)=-ga}$，所以${\omega C\cosh kh=-ga}$。两式相除，

$$
\frac{\omega\cosh kh}{k\sinh kh}=\frac g\omega ,
$$

就是${\omega^2=gk\tanh kh}$。两条都满足以后，$C$也定了，所以这样的波真的存在。
:::

读法：给出波长和水深，这一条就说出浪几秒来一个、跑多快。它就是水波的色散关系（dispersion relation）。波峰的速度，也就是相速度（phase velocity），是

$$
c=\frac\omega k=\sqrt{\frac gk\tanh kh} .
$$

$\rho$没有了。重力拉得多，水也重得多，两样抵消，和落体不分轻重是一个道理。

往左走的波，$\omega$一样。左右两列一样的波叠起来，就是来回晃的水，所以晃动也归这一条管。盆里的半个余弦，${k=\frac\pi L}$。

现在回头查丢掉的三样。

::anchor{id="thm-linear-error"}
**定理（丢掉的有多小）**　照上面的解算，丢掉的三样和留下的项比，都不超过约$\frac{ka}{\tanh kh}$倍。

:::proof
**证明**：在水面附近，由解得出竖直流速最大是$a\omega$，水平流速最大是${kC\cosh kh}$的大小，即${U=\frac{a\omega}{\tanh kh}}$。水面的坡度最大是$ka$。记${\varepsilon=\frac{ka}{\tanh kh}}$。

- 乘积$\pdv\varphi x\pdv\zeta x$不超过${U\cdot ka=\varepsilon\,a\omega}$。留下的项是$a\omega$。
- $\frac12v^2$不超过${\frac12U^2}$，由色散关系，它等于$\frac12\varepsilon\,ga$。留下的项是$ga$。
- 从${z=0}$挪到${z=\zeta}$，最多挪$a$。$\pdv\varphi z$改变约${a\cdot k^2\lvert f\rvert}$，又是$\varepsilon\,a\omega$。$\pdv\varphi t$改变约$a^2\omega^2$，也就是${ga\cdot ka\tanh kh}$，更小。
:::

读法：水很深时，$\varepsilon$就是$ka$，要坡度小。水很浅时，$\varepsilon$约是$\frac ah$，要浪比水浅得多。

刚才那列涌浪，${ka\approx0.04}$，就是$4\%$。海啸在大洋里，${\frac ah}$约是万分之一。快要碎的浪，$\varepsilon$约是$0.45$，照这一条算就粗了。

有水面的水，还有一处不一样。[没有水面时](lesson:physics.continuum-mechanics.potential-flow#thm-no-memory)，固体此刻怎样动，水就怎样流，不记得从前的事。水面却会把从前的事存下来：它此刻的高低，和此刻升降的快慢。拍一张照片只得到前一样，所以从照片上看不出浪往左还是往右走。

### 深水和浅水

${\tanh kh}$管着两头。$kh$很大时它约是 1，$kh$很小时它约是$kh$。

::anchor{id="def-deep-shallow"}
水深超过半个波长的水波，叫作:term[深水波]{id="physics.continuum-mechanics.deep-water-wave"}（deep-water wave）。水深不到波长二十分之一的水波，叫作:term[浅水波]{id="physics.continuum-mechanics.shallow-water-wave"}（shallow-water wave）。

读法：深不深，要拿波长去比。同一片海，对涌浪来说是深的，对海啸来说是浅的。

为什么挑这两个数：到了那里，下面两个简单的式子和准的只差$0.2\%$和$1.6\%$。这是习惯，不是自然界里的一道线。介于两者之间的，就用完整的$\tanh kh$。

::anchor{id="thm-deep-shallow-speed"}
**定理（两头的波速）**　条件同「水波的色散关系」那一条。${kh\to\infty}$时，波速趋于${c=\sqrt{\frac gk}=\sqrt{\frac{g\lambda}{2\pi}}}$。${kh\to0}$时，$c$和$\sqrt{gh}$之比趋于 1。

:::proof
**证明**：水很深时，${\tanh kh\to1}$，$c^2$趋于$\frac gk$。另一头，$c^2$和$gh$之比是$\frac{\tanh kh}{kh}$。水越浅，它越靠近 1。
:::

读法：深水里越长越快，水底在哪里不要紧。浅水里不论长短都一样快，只看水深。盆里的$\sqrt{gh}$也从这里来。

代几个数。深水里，一米长的浪每秒走$1.2$米，和人散步差不多。一百米长的浪每秒$12.5$米，短跑冠军冲到最快也就这样。

浴缸介于两头之间，${kh\approx0.52}$。用完整的式子重算，晃一趟是$1.8$秒，前面的$1.7$秒少了 4%。盆底的水其实比水面动得慢一点，「从面到底一样快」差就差在这里。

好几节书把这两个式子当已知用过：[海浪转向岸边](lesson:physics.optics.huygens-principle)、[海啸最先走哪条路](lesson:math.differential-geometry.geodesics-on-manifolds)、[由浪的周期找风暴](lesson:physics.oscillations-waves.group-velocity)、[扔石头激起的水圈](lesson:physics.oscillations-waves.dispersion-relations)。来历都在这里。

第一个给水波算快慢的是牛顿。1687 年，他拿 U 形管里一上一下的水来比，得出波长四倍、快一倍，这一条对了。

数却差一点。他说波长约$0.99$米的浪，1 秒走过一个波长。照上面的式子只要$0.80$秒。他自己写明了为什么不准：水不是直上直下，是在绕圈。

绕的是什么样的圈？把解写成流速就看见了。深水里${C\cosh k(z+h)}$成了$-\frac{a\omega}ke^{kz}$，于是

$$
\pdv\varphi x=a\omega e^{kz}\cos(\omega t-kx),\qquad
\pdv\varphi z=-a\omega e^{kz}\sin(\omega t-kx) .
$$

::anchor{id="thm-orbits"}
**定理（水绕的圈）**　条件同「水波的色散关系」那一条，只算到振幅的一次方。${kh\to\infty}$时，平均位置在水面以下$d$处的一小块水，绕一个圆圈走，半径是$ae^{-kd}$，一个周期一圈，在圈顶时往波走的方向去。${kh\to0}$时，圈压成扁椭圆，横着的半轴从面到底都约是$\frac a{kh}$，竖着的半轴在水面是$a$，往下均匀地减到水底的零。

:::proof
**证明**：小块离平均位置不远，流速就取平均位置$(x_0,-d)$处的，差的是二次项。对时间积分，离开平均位置的位移是

$$
\bigl(ae^{-kd}\sin(\omega t-kx_0),\ ae^{-kd}\cos(\omega t-kx_0)\bigr) .
$$

这是半径$ae^{-kd}$的圆。竖直位移最大时，水平流速是正的，往$x$方向去。

水深有限时，同样得到横、竖两个半轴${\frac{a\cosh k(h-d)}{\sinh kh}}$和${\frac{a\sinh k(h-d)}{\sinh kh}}$。${kh\to0}$时，前者近似是$\frac a{kh}$，后者近似是${a\bigl(1-\frac dh\bigr)}$。
:::

读法：浪往前走，水在原地打转。波峰底下的水往前，波谷底下的水往后，在海里漂着时能觉出来。

深水里，每往下半个波长，圈就剩$4\%$。海面上浪长一百米，潜到五十米深几乎是静的。这就是「半个波长」那条线的来历。

边界情况：只算到一次方，圈是合拢的。细算起来差一点点。

::anchor{id="def-stokes-drift"}
水波经过时，水面附近的小块每转一圈，都比出发的地方往前挪了一点。这样攒出来的慢慢往前走，叫作:term[斯托克斯漂移]{id="physics.continuum-mechanics.stokes-drift"}（Stokes drift），是 1847 年斯托克斯（George Gabriel Stokes）算出来的。去和回为什么抵不平，漂得有多快，见第 5 题。

### 细波纹：换了一根弹簧

照深水的式子，波越短走得越慢，短到极点就几乎不动。可是拿牙签点一下水面，一圈细纹跑得飞快。

漏掉的是:term[表面张力]{id="physics.continuum-mechanics.surface-tension"}$\gamma$。水面弯了，它就想绷平。同样高的起伏，波越短，弯得越厉害。

水面拱起时，里面的压强比外面高。由[杨-拉普拉斯公式](lesson:physics.continuum-mechanics.surface-tension#thm-young-laplace)（Young–Laplace equation），高出的是$\gamma$除以弯曲的半径。水面自己几乎没有质量，所以它动的时候，这一条照样成立。

坡度小时，弯曲半径的倒数就是${-\pdv{^2\zeta}{x^2}}$，拱起处是正的。第二条水面条件多出一项：

$$
\pdv\varphi t+g\zeta-\frac\gamma\rho\pdv{^2\zeta}{x^2}=0\qquad(z=0).
$$

对简谐波，${-\pdv{^2\zeta}{x^2}=k^2\zeta}$。所以别的都不用重算，只要把$g$换成${g+\frac{\gamma k^2}\rho}$。

::anchor{id="thm-capillary-gravity"}
**定理（加上表面张力）**　条件同「水波的色散关系」那一条，只是表面张力处处是$\gamma$，要算进去。那么${\omega^2=\bigl(gk+\frac{\gamma k^3}\rho\bigr)\tanh kh}$。${kh\to\infty}$时，波速满足${c^2=\frac gk+\frac{\gamma k}\rho}$，在${k=\sqrt{\frac{\rho g}\gamma}}$处最小，最小值是${c_{\min}=\sqrt{2\sqrt{\frac{g\gamma}\rho}}}$。

:::proof
**证明**：换掉$g$就得第一式。两个正数的和不小于乘积的平方根的两倍，所以${c^2\ge2\sqrt{\frac{g\gamma}\rho}}$。两项相等时取等号，这时${k^2=\frac{\rho g}\gamma}$。
:::

读法：长波靠重力拉平，短波靠表面张力拉平。两根弹簧都不大得力的地方，波最慢。

那一处的$\frac1k$正好是[毛细长度](lesson:physics.continuum-mechanics.surface-tension#def-capillary-length)（capillary length），水是$2.7$毫米。所以最慢的波长是${2\pi\times2.73\approx17}$毫米。

最慢有多慢？取${\gamma=0.073\,\mathrm{N/m}}$，${c_{\min}\approx0.231}$米每秒，每秒 23 厘米。

::anchor{id="def-capillary-wave"}
水面上主要靠表面张力拉平的短波，叫作:term[毛细波]{id="physics.continuum-mechanics.capillary-wave"}（capillary wave）。在深水上，就是波长比$2\pi\sqrt{\frac\gamma{\rho g}}$短的波，对水约是 1.7 厘米。

读法：比 1.7 厘米长，越长越快。比它短，反而越短越快。

开头那两样，一头是水深撑住的$\sqrt{gh}$，一头是两根弹簧最弱的地方。八百多倍就在这中间。

这个数 1871 年就有人在海上量过。开尔文（那时叫 William Thomson）的游艇在苏格兰外海没有风，漂着走，每小时约半英里。一根坠着铅的钓线竖在水里，前面贴着一排细纹，后面拖着长一些的波。

他算出了每秒 23 厘米。三个星期以后，海面像玻璃，他和亥姆霍兹（Hermann von Helmholtz）、哥哥詹姆斯一起去量。

他们把沾湿的纸片扔进水里。船上有两个记号，相隔 9 米多，看纸片从一个走到另一个要几秒，就得出船速。得出的几个数，都在每秒 23 厘米上下。

船速刚刚高过那个数时，钓线前面有一排细纹。刚刚低过去，细纹一下子全没有了。

道理不难。船匀速走，一直跟着它的波，得和它并着走。比最慢的波还慢的船，没有一种波能和它同步，水面就是平的。第 1 题接着看那根钓线。

### 能量跟着哪个速度走

往塘里扔块石头，散出去的是一群波。[群速度](lesson:physics.oscillations-waves.group-velocity#thm-envelope-velocity)（group velocity）说，波数集中在$k$附近的一群，整群以${v_{\mathrm g}=\dv\omega k}$走。

水波的三种情形，$\omega$都正比于$k$的某个次方$n$。求导就得${v_{\mathrm g}=n\frac\omega k}$，是波峰速度的$n$倍：

| | $\omega$正比于 | $v_{\mathrm g}$是波峰速度的 |
| --- | --- | --- |
| 深水，波长远大于 1.7 厘米 | $k^{1/2}$ | 一半 |
| 浅水 | $k$ | 一样 |
| 深水，波长远小于 1.7 厘米 | $k^{3/2}$ | 一倍半 |

一群波里有多少能量？:term[表面张力]{id="physics.continuum-mechanics.surface-tension"}不计时，水面每平方米平均有$\frac12\rho ga^2$。

:::proof
**证明思路**：把水从静止的水面搬高、搬低，势能每平方米是$\frac12\rho g\zeta^2$，平均下来是$\frac14\rho ga^2$。

深水里每一处流速的大小是$a\omega e^{kz}$，动能从面加到底是${\frac12\rho a^2\omega^2\cdot\frac1{2k}}$。由${\omega^2=gk}$，它也是$\frac14\rho ga^2$。水深有限时动能照样和势能相等，浅水的一份见第 6 题。
:::

群的外面，水几乎不动，也就几乎没有能量。所以能量只能跟着整群走，走的是群速度，不是波峰的速度。

深水里为什么偏偏是一半？还是不计表面张力。能量是压强送过去的：后面的水推着前面的水走。

只留一次项时，水动起来多出的压强是${-\rho\pdv\varphi t=\rho gae^{kz}\cos(\omega t-kx)}$，往前的流速是$a\omega e^{kz}\cos(\omega t-kx)$。静止时就有的那份压强，乘上有来有回的流速，平均是零，不用管。

上面两样相乘，就是竖着的截面上，每平方米每秒送过的能量。取平均，再从水底加到水面，

$$
\frac12\rho ga^2\,\omega\int_{-\infty}^0e^{2kz}\,\dd z=\frac12\rho ga^2\cdot\frac\omega{2k} .
$$

每平方米水面有$\frac12\rho ga^2$，所以它走的快慢是$\frac\omega{2k}$，正好是波峰的一半。

浅水里，压强和流速从面到底都一样，送得就多，能量和波峰走得一样快。算法见第 6 题。

### 海啸到了岸边

海啸是:term[浅水波]{id="physics.continuum-mechanics.shallow-water-wave"}，整群和波峰一样快，都是$\sqrt{gh}$。水浅了，它就慢下来。

前面的先慢，后面的还快，于是挤在一起。一秒钟进来几个浪头，就出去几个，周期不变，波长跟着$\sqrt h$变短。

能量也挤在一起。每一米宽的浪头，每秒送过的能量，是每平方米的能量乘群速度，也就是${\frac12\rho ga^2}$乘上$\sqrt{gh}$。

::anchor{id="thm-shoaling"}
**定理（格林定律，Green's law）**　浅水波正对着岸走，等深线和波峰平行，水深在一个波长里只变一点点。没有黏性，浪不碎，$a$比$h$小得多。那么振幅$a$近似正比于$h^{-1/4}$。

:::proof
**证明思路**：水深变得慢，浪几乎不被弹回去。能量没有别的去处，每秒送过每一处的就一样多，所以${a^2\sqrt h}$不变。细算见第 6 题。
:::

读法：水深减到十六分之一，浪高才加倍。

所以大洋里六十厘米的起伏，到浅海成了两三米。再往里，浪高和水深差不多，这条定律不管了，浪头变陡，冲上岸还要再高。

### 什么时候不能信它

- **浪太陡。** 深水里，浪高超过波长的约七分之一，浪尖就碎了，这里不推。
- **走得太远。** 丢掉的项虽小，会一路积攒。高浪慢慢追上低浪，还有一种水包不散不变，留给[涌潮与孤立波](lesson:physics.continuum-mechanics.solitary-waves)，那一节还没有写。
- **波太短。** 黏性把细纹很快磨掉。照通行的式子估，波长 1.7 厘米的约 4 秒就剩三分之一多，10 秒一个的涌浪却要将近十年。这个式子这里不推。
- **水面上有风，水底高低变得急，水自己在流。** 都要另算。风怎样吹起浪，见[流动失稳](lesson:physics.continuum-mechanics.shear-instabilities)，那一节也还没有写。

船后面为什么总拖着人字形的波，留给[船后面的尾迹](lesson:physics.continuum-mechanics.ship-wakes)，也还没有写。

## 几何图像

![横轴是波长，从 1 毫米到 1000 千米，每格十倍。纵轴是波速，从每秒 0.1 米到 1000 米，每格十倍。水深 4000 米的蓝线从左边降到一个最低点，标着「最慢，每秒 23 厘米」，然后一路斜着升，到右边变平，变平的地方有一个圆点，标着「海啸」。水深 10 米的橙线左边和蓝线重合，在波长几十米处拐平，停在每秒约 10 米。](speeds.svg)

从细波纹到海啸，一张图装得下。最低点左边归:term[表面张力]{id="physics.continuum-mechanics.surface-tension"}管，右边归重力管。

斜坡上，两种水深的线叠在一起：短的波不知道水有多深。波长长到够着水底，线就拐平，从此只看水深。

![左图是深水：水面是一段波，往右走。水面以下四个深度各画一个圆，从上到下迅速变小，最下面一个标着半个波长，几乎只是一个点。右图是浅水：虚线是静止的水面。四个深度各画一个扁椭圆，横着差不多一样长，竖着越往下越扁，到水底成了一条横线。画了箭头的圈，箭头都在圈顶，朝右。](orbits.svg)

左图的圆照$e^{-kd}$画，右图取${kh=0.3}$，波长太长，只画得下一小段水面。左边的水底不知道有浪。右边的水底，水照样来回跑，只是不上下。两幅图的比例不同。

## 例题

### 例 1　从脚下过去的海啸

大洋深 4000 米，海啸每 20 分钟起伏一次，振幅 0.5 米。它跑多快？波长多少？船上的人觉得出吗？

走到 10 米深的近海，振幅多大？$g$取$9.8$米每二次方秒。

**为什么想到这么做**：大洋再深，也要和波长比。先猜它是:term[浅水波]{id="physics.continuum-mechanics.shallow-water-wave"}，用$\sqrt{gh}$算出波长，再回头查猜得对不对。

**推导**：波速是${\sqrt{9.8\times4000}\approx198}$米每秒，每小时 713 公里。波长是${198\times1200\approx2.38\times10^5}$米，238 公里，是水深的 59 倍，的确是浅水波。

船跟着水面升降，最快是

$$
a\omega=0.5\times\frac{2\pi}{1200}\approx2.6\times10^{-3}\,\text{米每秒} .
$$

十分钟里升高一米。水横着流，最快是${\frac{a\omega}{kh}=a\sqrt{\frac gh}\approx2.5}$厘米每秒，从海面到海底一样。普通的涌浪十秒就把船举起来又放下，这一点起伏完全淹没在里面。

到了 10 米深处，波速是$9.9$米每秒，每小时 36 公里。设海底一路缓缓地浅上来，振幅由格林定律，是

$$
0.5\times\Bigl(\frac{4000}{10}\Bigr)^{1/4}=0.5\times4.47\approx2.2\,\text{米} .
$$

波长缩到 12 公里。现在振幅是水深的两成多，再往里就要变陡、冲上岸，小起伏的算法到此为止。

海啸不是一堵墙横过大洋。它是几百公里长、几千米厚的一层水在走，到了岸边，厚度没有了，才翻成高度。

### 例 2　端汤比端咖啡难

2012 年，两位研究者认真查过人走路为什么会把咖啡晃出来。一部分原因是，走路时身子的晃动里，有一份离咖啡自己晃的快慢不远。

把咖啡杯当成 7 厘米见方、水深 8 厘米的盒子，汤碗当成 20 厘米见方、水深 6 厘米的盒子。人走路每秒约两步。哪一样更容易洒？

**为什么想到这么做**：晃动是左右两列波叠成的，仍归${\omega^2=gk\tanh kh}$管。半个波长正好塞满宽度，${k=\frac\pi L}$。两样都不够浅，不能用$\sqrt{gh}$，要用完整的式子。

**推导**：杯子的${k=\frac\pi{0.07}\approx44.9}$每米，${kh\approx3.6}$，${\tanh kh\approx1.00}$，已经是深水。

$$
f=\frac1{2\pi}\sqrt{9.8\times44.9\times1.00}\approx3.3\,\text{赫} .
$$

汤碗的${k=\frac\pi{0.20}\approx15.7}$每米，${kh\approx0.94}$，${\tanh kh\approx0.74}$。

$$
f=\frac1{2\pi}\sqrt{9.8\times15.7\times0.74}\approx1.7\,\text{赫} .
$$

步子是每秒 2 次。咖啡晃得快过步子不少，只有步子里更细碎的抖动才够得着它。汤却几乎和步子合拍，每一步都差不多推在点子上，越晃越高。

真的杯子是圆的。同样宽的圆筒，算出来杯子约$3.6$赫，汤碗约$1.9$赫，结论不变，这里不推。:term[表面张力]{id="physics.continuum-mechanics.surface-tension"}在杯子里只让频率高出不到百分之一。

所以端汤要改步子：要么明显慢下来，要么步子又快又碎。别只慢一点点。从每秒两步稍稍放慢，先撞上的正是汤自己的拍子。

## 常见误区

- 「浪把海水一路推到岸边。」浪头跑过几千公里，水差不多在原地绕圈。每圈只漏过去一点点，和浪头的快慢比小得多。
- 「大洋有四千米深，海啸当然是:term[深水波]{id="physics.continuum-mechanics.deep-water-wave"}。」深浅要和波长比。海啸的波长有一两百公里，甚至更长，大洋对它只是薄薄一层。
- 「海越深，浪跑得越快。」水深过了半个波长，再深也没有用。一百米长的浪，在一百米和四千米深的海上一样快。
- 「水银比水重十三倍，水银面上的长浪就走得慢。」拉它回来的力也大了十三倍。只要:term[表面张力]{id="physics.continuum-mechanics.surface-tension"}不计，密度就约掉了。
