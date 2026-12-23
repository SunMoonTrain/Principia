---
id: physics.special-relativity.velocity-transformation
title: |
  速度变换
goal: |
  会用相对论的速度变换公式合成速度，并验证结果不会超过光速。
prerequisites: [physics.special-relativity.lorentz-transformation]
minutes: 31
summary: |
  沿运动方向$u'=\frac{u-v}{1-uv/c^2}$；比光慢的速度怎样合成都比光慢。
status: reviewed
---

## 这一节要回答的问题

设想一列车以$0.6c$行驶。车上的人向前扔出一个球，球相对列车的速度也是$0.6c$。照伽利略变换（Galilean transformation），球相对地面的速度是$1.2c$，比光还快。相对论里的答案是什么？

列车又向前射出一束光。光离开列车时是$c$，列车自己还在往前跑。为什么它相对地面仍是$c$，一点也没有变快？

## 讲解

### 速度变换公式

速度是位移除以时间。换一个:term[惯性系]{id="physics.special-relativity.inertial-frame"}（inertial frame），位移变了，时间也变了，所以两样都要重新算。

::anchor{id="thm-velocity-transformation"}
定理（:term[速度变换]{id="physics.special-relativity.velocity-transformation"}，velocity transformation）：:term[标准位形]{id="physics.special-relativity.standard-configuration"}（standard configuration）下，$S'$相对$S$的速度是$v$，$|v|<c$。质点或光信号在$S$里的速度为$(u_x,u_y,u_z)$，速率不超过$c$。它在$S'$里的速度为$u_x'=\frac{u_x-v}{1-u_xv/c^2}$，$u_y'=\frac{u_y}{\gamma(1-u_xv/c^2)}$，$u_z'=\frac{u_z}{\gamma(1-u_xv/c^2)}$，其中$\gamma$对应$S'$的速度$v$。

读法：沿运动方向，先照老办法相减，再除以一个修正。横向的速度也除以这个修正，还要再除以$\gamma$。

:::proof
**证明**：取质点:term[世界线]{id="physics.special-relativity.worldline"}（world line）上相邻的两个:term[事件]{id="physics.special-relativity.event"}（event），在$S$里相隔$\Delta t$。它们的空间坐标差是

$$
\Delta x=u_x\Delta t,\quad \Delta y=u_y\Delta t,\quad \Delta z=u_z\Delta t .
$$

质点匀速时，这对任意$\Delta t$成立，否则在$\Delta t\to0$时成立。

:term[洛伦兹变换]{id="physics.special-relativity.lorentz-transformation"}（Lorentz transformation）是线性的，坐标差照同样的公式变换：

$$
\begin{aligned}
\Delta x'&=\gamma(\Delta x-v\Delta t)=\gamma(u_x-v)\Delta t ,\\
\Delta t'&=\gamma\Bigl(\Delta t-\frac{v\Delta x}{c^2}\Bigr)=\gamma\Bigl(1-\frac{u_xv}{c^2}\Bigr)\Delta t ,
\end{aligned}
$$

而$\Delta y'=\Delta y$，$\Delta z'=\Delta z$。因为$|u_x|\le c$、$|v|<c$，所以$1-\frac{u_xv}{c^2}>0$。于是$\Delta t'\ne0$，相除就得到三个公式。
:::

为什么不是简单相减：两个惯性系的时间间隔不相等。沿运动方向，分子、分母里的$\gamma$约掉了，剩下的修正来自$\Delta t'$里含$\Delta x$的那一项，也就是:term[同时的相对性]{id="physics.special-relativity.relativity-of-simultaneity"}（relativity of simultaneity）。横向的位移不变，没有$\gamma$可约，于是:term[时间延缓]{id="physics.special-relativity.time-dilation"}（time dilation）也留了下来。

已知相对$S'$的速度、要求相对$S$的速度时，用逆变换。把$v$换成$-v$，带撇的和不带撇的对调：

$$
u_x=\frac{u_x'+v}{1+u_x'v/c^2} .
$$

横向的两个公式照样改。沿同一条直线合成两个速度，用的就是上面这个式子。

边界情况：两个速度都远小于$c$时，分母接近 1，回到伽利略的$u_x'=u_x-v$。例如两个速度都是$100\,\mathrm{m/s}$，分母和 1 只差约$10^{-13}$，平常根本看不出来。

### 比光慢的速度合成后仍比光慢

::anchor{id="thm-subluminal"}
定理（速度不超过光速）：设质点在$S$里的速率$u<c$，$|v|<c$，那么它在$S'$里的速率$u'<c$。如果$u=c$，那么$u'=c$。

读法：一个东西比光慢，换到哪个:term[惯性系]{id="physics.special-relativity.inertial-frame"}看都比光慢。光则对谁都是$c$，往哪个方向传播都一样。

:::proof
**证明**：由:term[速度变换]{id="physics.special-relativity.velocity-transformation"}公式，三个分量的平方加起来是

$$
u'^2=\frac{(u_x-v)^2+(u_y^2+u_z^2)(1-v^2/c^2)}{(1-u_xv/c^2)^2} .
$$

分母和分子的第一项展开以后，交叉项抵消：

$$
\begin{aligned}
\Bigl(1-\frac{u_xv}{c^2}\Bigr)^2-\frac{(u_x-v)^2}{c^2}&=1-\frac{u_x^2}{c^2}-\frac{v^2}{c^2}+\frac{u_x^2v^2}{c^4}\\
&=\Bigl(1-\frac{u_x^2}{c^2}\Bigr)\Bigl(1-\frac{v^2}{c^2}\Bigr) .
\end{aligned}
$$

再减去$\frac{u_y^2+u_z^2}{c^2}\bigl(1-\frac{v^2}{c^2}\bigr)$，提出公因子，得到

$$
1-\frac{u'^2}{c^2}=\frac{(1-u^2/c^2)(1-v^2/c^2)}{(1-u_xv/c^2)^2} .
$$

$u<c$时右边为正，所以$u'<c$。$u=c$时右边为零，所以$u'=c$。
:::

$u<c$时，把这个恒等式两边开方、取倒数，还得到

$$
\frac{1}{\sqrt{1-u'^2/c^2}}=\frac{1-u_xv/c^2}{\sqrt{1-u^2/c^2}\sqrt{1-v^2/c^2}} .
$$

以后讲:term[四维速度]{id="physics.special-relativity.four-velocity"}（four-velocity）时会用到它。

### 快度

沿同一条直线的速度，合成公式$\frac{u+v}{1+uv/c^2}$不是简单相加。换一个量来描述速度，可以让合成变成相加。

::anchor{id="def-rapidity"}
对速度$u$（$|u|<c$），满足$\tanh\varphi=\frac uc$的实数$\varphi$叫作$u$的:term[快度]{id="physics.special-relativity.rapidity"}（rapidity），这里$\tanh\varphi=\frac{e^\varphi-e^{-\varphi}}{e^\varphi+e^{-\varphi}}$。

读法：快度是给速度换的一把尺子。慢的时候，它几乎就是$\frac uc$。越接近光速，速度再加一点点，快度就要加上一大截。

为什么这样定义：$\tanh$在实数上严格递增，取值充满$(-1,1)$，所以比光慢的每个速度都有唯一的快度。解出来是$\varphi=\frac12\ln\frac{c+u}{c-u}$。更要紧的是下面这个恒等式：

$$
\tanh(\varphi_1+\varphi_2)=\frac{\tanh\varphi_1+\tanh\varphi_2}{1+\tanh\varphi_1\tanh\varphi_2} .
$$

它和速度的合成公式形状相同。所以沿同一条直线合成速度，就是把快度相加。

:::proof
**证明**：记$a=e^{\varphi_1}$、$b=e^{\varphi_2}$。这时$\tanh\varphi_1=\frac{a^2-1}{a^2+1}$，$\tanh\varphi_2=\frac{b^2-1}{b^2+1}$。恒等式右边的分子、分母同乘$(a^2+1)(b^2+1)$，化为

$$
\frac{2a^2b^2-2}{2a^2b^2+2}=\frac{a^2b^2-1}{a^2b^2+1}=\tanh(\varphi_1+\varphi_2) .
$$
:::

拿开头的列车试一试。$0.6c$的快度是$\frac12\ln\frac{1.6}{0.4}=\ln2$。球的快度就是$2\ln2$，对应的速度是

$$
c\tanh(2\ln2)=\frac{4-\frac14}{4+\frac14}c=\frac{15}{17}c\approx0.882c .
$$

它比光慢。例 1 用合成公式再算一遍。

边界情况：$u\to\pm c$时$\varphi\to\pm\infty$。有限个快度相加还是有限的数，所以比光慢的速度合成有限次，永远到不了光速。

## 几何图像

:::anim{component="function-plot"}
range: { x: [-1, 1], y: [-1.6, 2] }
functions:
  - expr: "(x + v)/(1 + x*v)"
    label: |
      相对论：$\frac{u'+v}{1+u'v/c^2}$
  - expr: "x + v"
    label: |
      伽利略：$u'+v$
  - expr: "1"
    label: |
      光速$c$
  - expr: "-1"
    label: |
      光速$-c$
sliders:
  - name: v
    min: 0
    max: 0.9
    step: 0.1
    default: 0.5
    label: |
      $S'$相对$S$的速度$v/c$
:::

横轴是物体相对$S'$的速度$u'$，纵轴是它相对$S$的速度，都以光速为单位。

只要$v>0$，伽利略的直线就会冲出光速线。相对论的曲线始终夹在两条光速线之间，只在${u'=\pm c}$处正好碰到它们，因为光相对谁都是$c$。$u'$和$v$都小时，两条线几乎重合。

## 例题

### 例 1　列车上扔出的球和发出的光

列车以$0.6c$行驶，车上的人向前扔出相对列车$0.6c$的球，又向前发出一束光。求球和光相对地面的速度。

**为什么想到这么做**：取地面为$S$、列车为$S'$。已知的是相对$S'$的速度，所以用逆变换$u=\frac{u'+v}{1+u'v/c^2}$。

**推导**：先看球，

$$
u=\frac{0.6c+0.6c}{1+0.6\times0.6}=\frac{1.2}{1.36}c\approx0.882c ,
$$

比光慢。再看光，

$$
u=\frac{c+0.6c}{1+0.6}=c ,
$$

和:term[光速不变原理]{id="physics.special-relativity.light-postulate"}（constancy of the speed of light）一致。

伽利略变换给出的$1.2c$和$1.6c$都错了，它以为地面和列车用的是同一个时间。照相对论，列车的速度让分子变大，也让分母变大。对光来说，两者变大的倍数正好一样，所以光一点也没有变快。

### 例 2　流水中的光

光在折射率（refractive index）为$n$的静止的水里，速度是$\frac cn$。水以速度$v$沿光的传播方向流动，$v\ll c$。实验室里测得的光速是多少？取$n=1.333$、$v=7\,\mathrm{m/s}$，光速比在静止的水里快了多少？

**为什么想到这么做**：在随水流动的参考系（frame of reference）里，水是静止的，光速是$\frac cn$。实验室相对它以$-v$运动，所以用速度合成公式，再利用$v\ll c$做近似。

**推导**：把$\frac cn$和$v$合成，略去$v^2$项：

$$
u=\frac{c/n+v}{1+v/(nc)}\approx\Bigl(\frac cn+v\Bigr)\Bigl(1-\frac{v}{nc}\Bigr)\approx\frac cn+v\Bigl(1-\frac{1}{n^2}\Bigr) .
$$

光速只增加了

$$
v\Bigl(1-\frac1{n^2}\Bigr)\approx0.437\times7\,\mathrm{m/s}\approx3.1\,\mathrm{m/s} .
$$

水流有$7\,\mathrm{m/s}$，光却只快了不到一半。

1851 年，菲佐（Hippolyte Fizeau）用流水的干涉实验测到了这个效应。菲涅耳（Augustin-Jean Fresnel）早在 1818 年就预言过系数$1-\frac1{n^2}$，他用的说法是「以太（ether）被物质部分拖动」。1907 年，劳厄（Max von Laue）指出，它正是相对论速度合成的结果。两种说法怎样比较，见第 7 题。

## 常见误区

- 「:term[速度变换]{id="physics.special-relativity.velocity-transformation"}只改沿运动方向的分量，横向分量不变。」横向分量变成$\frac{u_y}{\gamma(1-u_xv/c^2)}$。横向的长度不变，时间间隔却变了。
- 「在地面看，两艘飞船各以$0.9c$相向飞行，它们之间的距离以$1.8c$缩小，这违反相对论。」不违反。$1.8c$是在地面参考系里距离的变化率，不是任何物体的速度。在一艘飞船的参考系里，另一艘的速度约是$0.994c$。
- 「:term[快度]{id="physics.special-relativity.rapidity"}和速度一样，合成时要用特别的公式。」快度的好处，正是沿同一条直线合成时直接相加。不过两个速度方向不同时，快度也不能简单相加。
