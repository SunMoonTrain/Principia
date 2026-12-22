---
id: physics.quantum-mechanics.scattering-states
title: |
  散射态：反射与透射
goal: |
  会由概率流定义反射系数和透射系数，并求势阶和$\delta$势的反射与透射。
prerequisites: [physics.quantum-mechanics.delta-potential, physics.quantum-mechanics.free-particle]
minutes: 64
summary: |
  $R$、$T$是概率流之比，${R+T=1}$；势能突降，粒子也可能弹回。
status: reviewed
---

## 这一节要回答的问题

一辆车冲到悬崖边，当然是掉下去。没有谁见过车在崖边被弹回来，前面明明什么也没有。

金属里的势能比外面低。一个电子从外面射来，到了表面，就像到了悬崖边，只会被往里拉。可是照:term[薛定谔方程]{id="physics.quantum-mechanics.schrodinger-equation"}（Schrödinger equation）算，它有相当的机会掉头回去。

没有东西挡它，它怎么会弹回来？弹回来的机会又怎样算？

## 讲解

### 一个波包分成两份

让电子从左边远处射来，它是一个:term[波包]{id="physics.quantum-mechanics.wave-packet"}（wave packet）。中间有一段势能起伏，两边远处各是平的。波包碰到起伏，过一阵就分成两份，一份往回走，一份往前走。

往前走的那一份，$|\Psi|^2$的积分是多少，在右边找到电子的机会就是多少。这就是要算的数。

照着波包一步一步解，很麻烦。[自由粒子](lesson:physics.quantum-mechanics.free-particle#def-plane-wave-idealization)那一节给过一个省事的办法：波数（wave number）的散布够小时，用一列平面波（plane wave）代替波包，只算比值。

为什么行得通？设波数是$k$的那一列，过去的比例是$T(k)$。${\tilde\psi(k)}$是射来的波包的[波数成分](lesson:physics.quantum-mechanics.uncertainty-wave-packets#def-wavenumber-components)，$|\tilde\psi|^2$的积分是 1。

再设开始时波包整个在起伏的左边，离得很远，往左走的成分少到可以不计。这时整个波包过去的比例，就是按强弱取的加权平均，只对往右走的${k>0}$来取：

$$
\int_0^{\infty}T(k)\,|\tilde\psi(k)|^2\,\dd k\approx T(k_0) .
$$

$k_0$是平均波数。约等号要成立，$T(k)$在用到的那一段波数里得几乎不变。这才是条件，光说「波包够长」不够。散开了很久的波包也很长，波数却可以散得很开。

加权平均这一步，这里不证。这里照物理的办法用，严格的说法要泛函分析（functional analysis），这里不讲。

### 用流的比值来定义

剩下的事，是对一列平面波求$T$。它的能量是确定的，所以要解的是:term[定态薛定谔方程]{id="physics.quantum-mechanics.time-independent-schrodinger-equation"}（time-independent Schrödinger equation），用的是:term[散射态]{id="physics.quantum-mechanics.scattering-state"}（scattering state）。

设左边远处${V=0}$，右边远处${V=V_+}$。能量${E>0}$，也就是高于射来的那一头。左边远处的解是两列平面波，${k_1=\frac{\sqrt{2mE}}\hbar}$：

$$
\psi=Ae^{ik_1x}+Be^{-ik_1x} .
$$

哪一列往右走？乘上时间因子$e^{-iEt/\hbar}$，看波峰往哪边移。$A$那一列往右，是射来的。$B$那一列往左，是弹回的。

右边远处，${E>V_+}$时也有两列。电子是从左边射来的，右边没有东西往回射，所以只留往右的一列$Ce^{ik_2x}$，${k_2=\frac{\sqrt{2m(E-V_+)}}\hbar}$。这不是方程的要求。方程也允许右边有往左的波，那说的是另一件事：右边也有粒子射来。

过去的机会，是不是$\frac{|C|^2}{|A|^2}$？这只是密度之比，还差一个因子。

取一段射来的波，长$L$，密度$|A|^2$，速度${v_1=\frac{\hbar k_1}m}$。它全部到齐，要用时间$\frac L{v_1}$。在这段时间里，过去的波以速度${v_2=\frac{\hbar k_2}m}$往前走，所以长度是$\frac{v_2}{v_1}L$，密度是$|C|^2$。这里的$v_1$、$v_2$是:term[波包]{id="physics.quantum-mechanics.wave-packet"}整体前进的速度，不是波峰的速度，见[自由粒子](lesson:physics.quantum-mechanics.free-particle#thm-free-momentum)。

机会是密度乘长度。过去的和射来的相比，是

$$
\frac{|C|^2\,\frac{v_2}{v_1}L}{|A|^2\,L}=\frac{|C|^2v_2}{|A|^2v_1} .
$$

右边的分子、分母，正好是两列平面波各自的:term[概率流]{id="physics.quantum-mechanics.probability-current"}（probability current）。所以用流来定义，速度就自动算进去了。

先把要解的状态写清楚，再下定义。

::anchor{id="def-incident-state"}
设势能$V(x)$取实数值，不随时间变，左边远处恒为 0，右边远处恒为$V_+$，中间一段分段连续，另外可以有有限个$\delta$势，没有无限高的墙。能量${E>0}$的粒子从左边射来的状态，指这样的:term[定态]{id="physics.quantum-mechanics.stationary-state"}（stationary state）$\psi$。左边远处，它是${Ae^{ik_1x}+Be^{-ik_1x}}$，${A\ne0}$，${k_1=\frac{\sqrt{2mE}}\hbar}$。右边远处，${E>V_+}$时它是$Ce^{ik_2x}$，${k_2=\frac{\sqrt{2m(E-V_+)}}\hbar}$，${E<V_+}$时是往右衰减的指数函数，${E=V_+}$时是常数。

读法：左边有来有回，右边只有去的，没有来的。为什么这样规定，上面已经说了：右边没有东西射过来。

边界情况有两个：

- ${E<V_+}$时，照经典力学，粒子到不了右边远处。$\psi$在那里也只剩一条越来越小的尾巴。
- $\delta$势写成$-\alpha\,\delta(x-x_0)$，$\alpha$可以是负数，这时它是一道[极高又极薄的墙](lesson:physics.quantum-mechanics.delta-potential#def-delta-well)。它没有厚度，不算这里说的无限高的墙。那种墙有厚度，$\psi$在墙上必须是 0，这里没有这个要求。

::anchor{id="def-reflection-transmission"}
设两边远处的势能各是常数，左边是 0，右边是$V_+$，$\psi$是能量${E>0}$的粒子[从左边射来的状态](lesson:physics.quantum-mechanics.scattering-states#def-incident-state)。入射波、反射波、透射波各自的概率流记作$j_{\text{入}}$、$j_{\text{反}}$、$j_{\text{透}}$。${R=\frac{|j_{\text{反}}|}{j_{\text{入}}}=\frac{|B|^2}{|A|^2}}$叫作:term[反射系数]{id="physics.quantum-mechanics.reflection-coefficient"}（reflection coefficient），${T=\frac{j_{\text{透}}}{j_{\text{入}}}}$叫作:term[透射系数]{id="physics.quantum-mechanics.transmission-coefficient"}（transmission coefficient）。${E>V_+}$时${T=\frac{k_2|C|^2}{k_1|A|^2}}$，${E\le V_+}$时${T=0}$。

式子里用的是[两列平面波的概率流](lesson:physics.quantum-mechanics.schrodinger-equation#thm-two-wave-current)。

读法：射来许多个粒子，$R$是弹回的占几成，$T$是过去的占几成。粒子从右边射来时，左右对调，照样定义。

为什么用流，不用密度：右边快，波就拉得长，密度小，过去的不一定少。右边慢，情形相反。流把密度和速度乘在一起，两边才比得起来。

边界情况有两个：

- ${E\le V_+}$时，右边远处没有往外走的波，流是 0。所以${T=0}$是算出来的，不是另外的规定。
- 弦上的波也有[反射系数和透射系数](lesson:physics.oscillations-waves.reflection-transmission#def-coefficients)，记作$r$、$\tau$。那是位移之比，可以是负数，$\tau$还可以大于 1。这里的$R$、$T$是机会，都在 0 和 1 之间。

### 弹回的加过去的

::anchor{id="thm-flux-conservation"}
定理：设势能$V$和能量$E$满足[从左边射来的状态](lesson:physics.quantum-mechanics.scattering-states#def-incident-state)的条件。那么这样的$\psi$一定有，而且只差一个常数倍。它的:term[反射系数]{id="physics.quantum-mechanics.reflection-coefficient"}和:term[透射系数]{id="physics.quantum-mechanics.transmission-coefficient"}满足${R+T=1}$。

:::proof
**证明**：右边远处的$\psi$，形式已经写死，只差一个常数倍。取一个不为 0 的常数，从右往左解。二阶方程的解由一点上的值和导数定死，过$\delta$时值不变，导数的跳跃由值定出。所以整个$\psi$一定有，也只差一个常数倍。

这个$\psi$在两边远处都有界，在中间那一段上连续，也有界。所以它处处有界，是:term[定态]{id="physics.quantum-mechanics.stationary-state"}。

定态的:term[概率流]{id="physics.quantum-mechanics.probability-current"}$j$处处相等，见[δ 势阱](lesson:physics.quantum-mechanics.delta-potential#thm-delta-cancel)那一节，一个$\delta$也没有时同样管用。比较两边远处：

$$
\frac{\hbar k_1}m\bigl(|A|^2-|B|^2\bigr)=j_{\text{透}} .
$$

${E>V_+}$时，右边是$\frac{\hbar k_2}m|C|^2$。${E\le V_+}$时，右边远处的$\psi$是实函数乘常数，流是 0。

还要看$A$是不是 0。$j_{\text{透}}$不是负数，所以${|A|\ge|B|}$。$A$要是 0，$B$也是 0，$\psi$就处处是 0，这不行。两边除以$\frac{\hbar k_1}m|A|^2$，就是${1-R=T}$。
:::

读法：粒子没有第三个去处。算出$R$，$T$就有了。

边界情况：$V$取实数值这一条不能省。实数的势能不会让粒子消失。有的材料会吸收粒子，那时${R+T<1}$，少的一份就是被吸收的。

### 势阶

最简单的起伏，是只有一级台阶。

::anchor{id="def-potential-step"}
设$V_0$是不为 0 的实数。${x<0}$时${V=0}$，${x>0}$时${V=V_0}$，这样的势能叫作:term[势阶]{id="physics.quantum-mechanics.potential-step"}（potential step）。

读法：${V_0>0}$是往上的台阶，${V_0<0}$是往下的台阶，也就是开头的悬崖。

为什么要它：粒子从一种材料进到另一种，势能换了一个值。只留下这一个差别，就是势阶。边界情况：真实的界面总有厚度。它够薄时，才能当成在一点上跳，见[衔接条件](lesson:physics.quantum-mechanics.bound-states#thm-matching)（matching conditions）。

弹回是怎样来的？设${E>V_0}$，假设一点也没有弹回。这时左边是$Ae^{ik_1x}$，右边是$Ce^{ik_2x}$。

$\psi$在 0 处连续，要${C=A}$。$\psi'$连续，要${k_2C=k_1A}$。${k_1\ne k_2}$时，两条做不到一起。

所以必须再有一列波，把差的补上。它只能往左走。台阶往上还是往下，这里都一样：只要两边的波数不同，就有弹回。

::anchor{id="thm-potential-step"}
定理（势阶的反射与透射）：质量为$m$的粒子从左边射向势阶，能量${E>0}$，${k_1=\frac{\sqrt{2mE}}\hbar}$。（1）${E>V_0}$时，记${k_2=\frac{\sqrt{2m(E-V_0)}}\hbar}$，$V_0$可正可负。那么${\frac BA=\frac{k_1-k_2}{k_1+k_2}}$，${\frac CA=\frac{2k_1}{k_1+k_2}}$，${R=\bigl(\frac{k_1-k_2}{k_1+k_2}\bigr)^2}$，${T=\frac{4k_1k_2}{(k_1+k_2)^2}}$。（2）${0<E<V_0}$时，记${\kappa=\frac{\sqrt{2m(V_0-E)}}\hbar}$，那么${x>0}$处${\psi=Ce^{-\kappa x}}$，${\frac BA=\frac{k_1-i\kappa}{k_1+i\kappa}}$，${\frac CA=\frac{2k_1}{k_1+i\kappa}}$，${R=1}$，${T=0}$。

:::proof
**证明**：（1）$V$在 0 处只有有限的跳跃，$\psi$和$\psi'$都连续：

$$
A+B=C,\qquad k_1(A-B)=k_2C .
$$

第一式乘$k_1$，和第二式相加，得${2k_1A=(k_1+k_2)C}$。再由${B=C-A}$得$\frac BA$。$R$是它的平方，$T$是$\frac{k_2|C|^2}{k_1|A|^2}$。

（2）右边的解换成$Ce^{-\kappa x}$，它的导数是$-\kappa Ce^{-\kappa x}$。和$ik_2C$相比，只是把$k_2$换成了$i\kappa$，所以上面的代数照用。${k_1-i\kappa}$和${k_1+i\kappa}$互为共轭，模相等，所以${R=1}$。
:::

读法：能量高于台阶时，弹回多少只看两边的波数相差几倍。相差的倍数越大，弹回越多。能量低于台阶时，全部弹回。

（1）里的两个比值，和[弦上的反射](lesson:physics.oscillations-waves.reflection-transmission#thm-reflection)是同一个样子，只要把阻抗（impedance）换成波数。那里也是两个条件：弦不断开，也不折角。区别在后一步，这里要的是机会，所以取模的平方，再乘上速度之比。

再看（2）。照经典力学，粒子到 0 处就掉头。这里它也全部弹回，可是${x>0}$处的$\psi$不是 0。由${|C|^2=\frac{4k_1^2}{k_1^2+\kappa^2}|A|^2}$，

$$
|\psi(0)|^2=\frac{4E}{V_0}\,|A|^2 .
$$

往里走$\frac1\kappa$，$\psi$就降到$\frac1e$。所以:term[波包]{id="physics.quantum-mechanics.wave-packet"}到来的时候，在台阶里面找得到粒子，多半在深约$\frac1\kappa$的一层里。

概率先流进去，后来又流出来。波包退走以后，里面也就没有了。:term[定态]{id="physics.quantum-mechanics.stationary-state"}在那里的流是 0，说的是进去多少就出来多少。

边界情况：${E=V_0}$夹在两种情形中间。这时右边是常数。（1）里让$k_2$趋于 0，或者（2）里让$\kappa$趋于 0，都得到这个结果。粒子仍旧全部弹回。

### $\delta$势

:term[$\delta$势阱]{id="physics.quantum-mechanics.delta-potential-well"}（delta potential well）极窄极深，两边${V=0}$。粒子的能量高于两边的势能，路上只有一个点大的坑。它过得去吗？

::anchor{id="thm-delta-scattering"}
定理（$\delta$势的反射与透射）：设${V(x)=-\alpha\,\delta(x)}$，$\alpha$是不为 0 的实数，可正可负。质量为$m$的粒子从左边射来，能量${E>0}$。记${k=\frac{\sqrt{2mE}}\hbar}$，${g=\frac{m\alpha}{\hbar^2}}$。那么${\frac CA=\frac k{k-ig}}$，${\frac BA=\frac{ig}{k-ig}}$，${T=\frac1{1+g^2/k^2}=\frac1{1+\frac{m\alpha^2}{2\hbar^2E}}}$，${R=\frac{g^2}{k^2+g^2}}$。

:::proof
**证明**：左边是${Ae^{ikx}+Be^{-ikx}}$，右边是$Ce^{ikx}$。在 0 处[$\psi$连续，$\psi'$跳$-2g\,\psi(0)$](lesson:physics.quantum-mechanics.delta-potential#def-delta-equation)：

$$
A+B=C,\qquad ikC-ik(A-B)=-2gC .
$$

由第一式，${A-B=2A-C}$。代进第二式，得${2ik(C-A)=-2gC}$，也就是${(k-ig)C=kA}$。再由${B=C-A}$得$\frac BA$。

两边的波数相同，所以${T=\frac{|C|^2}{|A|^2}=\frac{k^2}{k^2+g^2}}$，$R$照样算。最后代进$g$和$k$。
:::

读法：能量越高，越容易过去。能量趋于 0 时，$T$也趋于 0，哪怕这是一个坑。

式子里只有$\alpha^2$，所以$\alpha$变号，$T$不变。$\alpha$是负数时，它是一道极高又极薄的墙，能量再大也低于墙顶。照经典力学，粒子一个也过不去，这里却总有一部分过去。

这道墙没有厚度，真实的墙总有厚度。有厚度时还能不能过去，见[势垒与隧穿](lesson:physics.quantum-mechanics.tunneling)。

## 几何图像

![上下三栏，一条竖直虚线标出势阶的位置。上栏是射来的波包，在势阶左边，又窄又高。中栏是碰到势阶以后：左边一个同样宽、只有四分之一高的波包往回走，右边一个三倍宽、也是四分之一高的波包往前走，它的箭头是左边那支的三倍长。下栏是势能，左边是 0，到虚线处突然降到负 8E，能量 E 画成一条水平虚线，比左边的势能略高](packet.svg)

上面两栏画的是$|\Psi|^2$。:term[势阶]{id="physics.quantum-mechanics.potential-step"}往下降$8E$，所以${k_2=3k_1}$，过去的部分速度是原来的 3 倍。:term[波包]{id="physics.quantum-mechanics.wave-packet"}的宽度、高度和走过的距离都按比例画，波包自身的展宽略去不计。

过去的波包只有四分之一高，却有三倍宽。面积是射来的$\frac34$，这就是$T$。弹回的面积是$\frac14$，这就是$R$。只比高度，两边一样高，会以为弹回和过去的一样多。

:::anim{component="function-plot"}
range: { x: [-14, 8], y: [-2.2, 2.2] }
functions:
  - expr: "cos(sqrt(w)*min(x,0)-2*pi*s) + min(2*w-1,1)/(sqrt(max(w,1))+sqrt(max(0,w-1)))^2*cos(sqrt(w)*min(x,0)+2*pi*s) - 2*sqrt(w*max(0,1-w))*sin(sqrt(w)*min(x,0)+2*pi*s) + exp(-sqrt(max(0,1-w))*max(x,0))*((1+min(2*w-1,1)/(sqrt(max(w,1))+sqrt(max(0,w-1)))^2)*cos(sqrt(max(0,w-1))*max(x,0)-2*pi*s) + 2*sqrt(w*max(0,1-w))*sin(sqrt(max(0,w-1))*max(x,0)-2*pi*s)) - (1+min(2*w-1,1)/(sqrt(max(w,1))+sqrt(max(0,w-1)))^2)*cos(2*pi*s) + 2*sqrt(w*max(0,1-w))*sin(2*pi*s)"
    label: |
      $\Psi$的实部
  - expr: "sqrt((1+min(2*w-1,1)/(sqrt(max(w,1))+sqrt(max(0,w-1)))^2*cos(2*sqrt(w)*min(x,0))-2*sqrt(w*max(0,1-w))*sin(2*sqrt(w)*min(x,0)))^2+(2*sqrt(w*max(0,1-w))*cos(2*sqrt(w)*min(x,0))+min(2*w-1,1)/(sqrt(max(w,1))+sqrt(max(0,w-1)))^2*sin(2*sqrt(w)*min(x,0)))^2) + sqrt((1+min(2*w-1,1)/(sqrt(max(w,1))+sqrt(max(0,w-1)))^2)^2+4*w*max(0,1-w))*(exp(-sqrt(max(0,1-w))*max(x,0))-1)"
    label: |
      $|\Psi|$
sliders:
  - name: w
    min: 0.2
    max: 1.8
    step: 0.1
    default: 1.3
    label: |
      能量$\frac E{V_0}$
  - name: s
    min: 0
    max: 1
    step: 0.05
    default: 0
    label: |
      时间（以一个周期为单位）
:::

这是往上的势阶，台阶在${x=0}$处。横轴是位置（图上写作 x），以$\frac\hbar{\sqrt{2mV_0}}$为单位。纵轴（图上写作 y）是:term[波函数]{id="physics.quantum-mechanics.wave-function"}（wave function）的值，射来的那一列振幅取 1。

先把能量放在 1 以上，拖动时间。右边的波往前走，$|\Psi|$是平的。左边的$|\Psi|$有起伏，因为射来的和弹回的在干涉（interference）。

再把能量拖到 1 以下。左边起伏的最低处碰到 0，实部只在原地上下，不再往前走。右边只剩一截贴着台阶的尾巴。能量离 1 越近，尾巴越长。

:::anim{component="function-plot"}
range: { x: [0.02, 1.6], y: [-0.05, 1.1] }
functions:
  - expr: "((1-sqrt(max(0,1-1/x)))/(1+sqrt(max(0,1-1/x))))^2"
    label: |
      $R$
  - expr: "1-((1-sqrt(max(0,1-1/x)))/(1+sqrt(max(0,1-1/x))))^2"
    label: |
      $T$
:::

还是往上的势阶。横轴是$\frac E{V_0}$（图上写作 x），纵轴（图上写作 y）是:term[反射系数]{id="physics.quantum-mechanics.reflection-coefficient"}$R$和:term[透射系数]{id="physics.quantum-mechanics.transmission-coefficient"}$T$。

能量不到 1 时，两条线是平的。一过 1，$R$就陡陡地降下来：能量只高出两成，$R$已经不到两成。所以能量贴近台阶顶上时，波包的波数要散得特别窄，才能只用一列平面波来算。

## 例题

### 例 1　镍镜上的中子

极慢的中子（neutron）碰到镍的表面，感到的是一个往上的:term[势阶]{id="physics.quantum-mechanics.potential-step"}，高约$252\,\mathrm{neV}$。$1\,\mathrm{neV}$是$10^{-9}\,\mathrm{eV}$。镍对中子的吸收很少，略去不计。

能量$300\,\mathrm{neV}$的中子垂直射来，被弹回的机会有多大？能量低于$252\,\mathrm{neV}$时又怎样？这个能量对应多大的速度？中子的质量是$1.675\times10^{-27}\,\mathrm{kg}$。

**为什么想到这么做**：能量和台阶的高度都有了，${R}$只要两边波数的比。波数正比于动能的平方根，质量和$\hbar$在比值里消掉。

**推导**：中子进到镍里，动能剩下${(300-252)\,\mathrm{neV}=48\,\mathrm{neV}}$。所以

$$
\frac{k_2}{k_1}=\sqrt{\frac{48}{300}}=0.40,\qquad
R=\Bigl(\frac{1-0.40}{1+0.40}\Bigr)^2\approx0.184 .
$$

能量足够翻过台阶，还是有近两成被弹回。

能量低于$252\,\mathrm{neV}$时，${R=1}$，最后全部弹回，没有一个留在镍里。这个能量对应的速度是

$$
v=\sqrt{\frac{2\times252\times10^{-9}\times1.602\times10^{-19}\,\mathrm J}{1.675\times10^{-27}\,\mathrm{kg}}}\approx6.9\,\mathrm{m/s} .
$$

这和人快跑的速度差不多。比这更慢的中子叫作超冷中子（ultracold neutron），可以像水一样装在瓶子里。

### 例 2　掉进金属的电子

动能$1.0\,\mathrm{eV}$的电子在真空里垂直射向金属表面。金属里面的势能比外面低约$10\,\mathrm{eV}$。把表面当成:term[势阶]{id="physics.quantum-mechanics.potential-step"}，被弹回的机会有多大？

**为什么想到这么做**：这就是开头的悬崖。势阶的公式里$V_0$可以是负数，直接代${V_0=-10\,\mathrm{eV}}$。

**推导**：电子进到里面，动能变成${1.0-(-10)=11}$，以$\mathrm{eV}$为单位。所以

$$
\frac{k_2}{k_1}=\sqrt{11}\approx3.32,\qquad
R=\Bigl(\frac{1-3.32}{1+3.32}\Bigr)^2\approx0.288 .
$$

前面没有东西挡着，反而往里拉，照样弹回近三成。原因不是有推力，是波长突然变了，变成原来的$\frac1{3.3}$。单独一列往前的波，在表面上接不住。

真实的表面不是陡的，势能要经过一小段才降下来。单看这一条，弹回的会比算出的小一些。陡不陡要和什么比，见第 8 题。

## 常见误区

- 「$E$处处高于$V$，粒子就一定过得去。」经典力学里是这样。这里只要势能在很短的距离里变，就可能弹回一部分，往下掉也不例外。
- 「例 1 里弹回 18%，是说每个中子都分出 18% 那么大的一块弹回去。」分成两份的是:term[波函数]{id="physics.quantum-mechanics.wave-function"}，不是中子。在两边各放一个探测器，每个中子只会让其中一个响。射来一万个同样的中子，约有一千八百个在弹回的那一边响。
