---
id: physics.oscillations-waves.oscillation-energy
title: |
  简谐运动的能量与小振动
goal: |
  会求简谐运动的动能、势能和机械能，并说明势能极小点附近的小振动都近似是简谐运动。
prerequisites: [physics.oscillations-waves.simple-harmonic-motion]
minutes: 30
summary: |
  简谐运动的机械能是$\frac12kA^2$；势能极小点附近$\omega=\sqrt{U''(x_0)/m}$。
status: reviewed
---

## 这一节要回答的问题

把一小块冰放进圆底的碗里，轻轻一推，它就在碗底来回滑。碗不是弹簧，可是只要推得轻，滑一个来回用的时间，就几乎和推得多轻没有关系，好像它连在弹簧上。这是为什么？碗底做成什么样，这件事就不灵了？

要让它滑出去的距离变为原来的 2 倍，得给它原来几倍的能量？

## 讲解

### 简谐运动的能量

先看弹簧。光滑水平面上，劲度系数（spring constant）为$k$的弹簧连着质量为$m$的物块，$x$从弹簧原长处量起。物块做:term[简谐运动]{id="physics.oscillations-waves.simple-harmonic-motion"}（simple harmonic motion）${x=A\cos(\omega_0t+\varphi)}$，${\omega_0^2=\frac km}$。它的动能（kinetic energy）是

$$
K=\frac12m\dot x^2=\frac12mA^2\omega_0^2\sin^2(\omega_0t+\varphi)=\frac12kA^2\sin^2(\omega_0t+\varphi) .
$$

弹性势能（elastic potential energy）以原长为零点，是

$$
U=\frac12kx^2=\frac12kA^2\cos^2(\omega_0t+\varphi) .
$$

::anchor{id="thm-shm-energy"}
定理：光滑水平面上的弹簧振子做简谐运动，弹性势能以原长为零点。它的机械能（mechanical energy）${E=K+U=\frac12kA^2}$，不随时间变化。动能和势能都在$0$和$E$之间来回变化，一个:term[周期]{id="physics.oscillations-waves.period"}（period）里的平均值都是$\frac E2$。位移为$x$时，速率是${v=\omega_0\sqrt{A^2-x^2}}$。

:::proof
**证明思路**：两式相加，由${\sin^2\theta+\cos^2\theta=1}$得${E=\frac12kA^2}$。

再看平均值。记${\theta=\omega_0t+\varphi}$，则${\sin^2\theta=\frac12(1-\cos2\theta)}$。一个周期里$\theta$走过$2\pi$，$\cos2\theta$正负抵消，平均是零。所以$\sin^2\theta$的平均是$\frac12$，$\cos^2\theta$也一样。

最后，${\frac12mv^2=E-\frac12kx^2=\frac12k(A^2-x^2)}$，由此解出速率。
:::

读法：能量在动能和势能之间来回倒换，总数不变，平均下来各占一半。

总数和:term[振幅]{id="physics.oscillations-waves.amplitude"}（amplitude）的平方成正比。物块经过平衡位置时速率最大，是$\omega_0A$。

[简谐运动](lesson:physics.oscillations-waves.simple-harmonic-motion#thm-initial-conditions)里，由初位置$x_0$和初速度$v_0$求振幅，用的是${A^2=x_0^2+\frac{v_0^2}{\omega_0^2}}$。两边乘$\frac12k$，就是

$$
\frac12kA^2=\frac12kx_0^2+\frac12mv_0^2 ,
$$

正是机械能守恒（conservation of mechanical energy）。

### 势能极小点附近的振动

再看碗里的冰块。摩擦可以忽略，它沿碗的一条竖直剖线滑过碗底。用$s$表示它沿剖线离碗底的路程，一边取正，一边取负，它的高度是$h(s)$。

碗的支持力垂直于运动方向，不做功，所以机械能$\frac12m\dot s^2+mgh(s)$不变。对时间求导，再约去$\dot s$，得

$$
m\ddot s=-mgh'(s) .
$$

折回的一瞬${\dot s=0}$，由连续性，上式也成立。质点在直线上运动、势能是$mgh(s)$时，方程也是这一个。所以只要弄清直线上的情形。

质点沿$x$轴运动、只受保守力（conservative force）时，${F=-U'(x)}$，见[势能与机械能守恒](lesson:physics.newtonian-mechanics.potential-energy#thm-force-from-potential)。设$x_0$是$U$的极小点，那里${U'(x_0)=0}$，合力为零，是平衡位置。如果还有${U''(x_0)>0}$，稍稍离开，力就把质点推回来，这是:term[稳定平衡]{id="physics.newtonian-mechanics.stable-equilibrium"}（stable equilibrium）。

::anchor{id="thm-small-oscillation"}
定理：质点沿直线运动，只受势能为$U(x)$的保守力，${U'(x_0)=0}$，${U''(x_0)>0}$。偏离$x_0$很小时，质点受的力近似是:term[线性回复力]{id="physics.oscillations-waves.restoring-force"}（restoring force）$-U''(x_0)(x-x_0)$。它绕$x_0$近似做:term[简谐运动]{id="physics.oscillations-waves.simple-harmonic-motion"}，:term[角频率]{id="physics.oscillations-waves.angular-frequency"}（angular frequency）是${\omega=\sqrt{U''(x_0)/m}}$。

:::proof
**证明思路**：由${F(x)=-U'(x)}$，得${F(x_0)=0}$，${F'(x_0)=-U''(x_0)}$。照[简谐运动](lesson:physics.oscillations-waves.simple-harmonic-motion#def-restoring-force)里的做法，用泰勒公式（Taylor's formula）：

$$
F(x)=-U''(x_0)(x-x_0)+o(x-x_0) .
$$

略去高阶小量，就是劲度系数为$U''(x_0)$的线性回复力。再由那一节的[定理](lesson:physics.oscillations-waves.simple-harmonic-motion#thm-shm-solution)得到$\omega$。
:::

读法：$U''(x_0)$大于零时，极小点附近就好像装着一根弹簧，$U''(x_0)$是它的劲度系数。用势能来说，

$$
U(x)\approx U(x_0)+\frac12U''(x_0)(x-x_0)^2 ,
$$

图像在极小点附近近似是一条抛物线，和弹簧的势能一样。

把$x$换成$s$，就是碗里的冰块。设碗底的剖线是半径为$R$的圆弧，则

$$
h(s)=R\Bigl(1-\cos\frac sR\Bigr)\approx\frac{s^2}{2R},\qquad h''(0)=\frac1R .
$$

所以${\omega=\sqrt{\frac gR}}$。取${R=10\,\mathrm{cm}}$，来回一次约$0.63\,\mathrm s$。推得再轻一点，冰块滑得近一点，这个时间几乎不变。

能量和弹簧上的一样，近似同滑出去的距离的平方成正比。要滑到原来的 2 倍远，就得给它原来 4 倍的能量。

偏离多小才算「很小」？要$U$的三次、四次项和二次项比起来可以略去。:term[振幅]{id="physics.oscillations-waves.amplitude"}大了，略去的项就起作用，:term[周期]{id="physics.oscillations-waves.period"}一般会随振幅变。

定理不管的有两种情形：

- ${U''(x_0)<0}$：$x_0$是极大点。质点稍一离开就被推得更远，不会绕着它做小振动。
- ${U''(x_0)=0}$：比如${U=cx^4}$，${c>0}$。这时力是$-4cx^3$，质点也来回振动，可偏离再小也不是简谐运动，见[简谐运动](lesson:physics.oscillations-waves.simple-harmonic-motion)第 7 题。碗底做得这样平，来回一次的时间就和推得多轻有关了。

## 几何图像

:::anim{component="function-plot"}
range: { x: [0, 4.2], y: [0, 1.2] }
functions:
  - expr: "(1 - exp(1 - x))^2"
    label: |
      势能$U(x)$
  - expr: "(x - 1)^2"
    label: |
      极小点处的抛物线近似
  - expr: "w + 0*sqrt((x - 1 + ln(1 + sqrt(w))) * (1 - ln(1 - sqrt(w)) - x))"
    label: |
      机械能$E$
points:
  - { x: "1 - ln(1 + sqrt(w))", y: "w" }
  - { x: "1 - ln(1 - sqrt(w))", y: "w" }
sliders:
  - name: w
    min: 0.05
    max: 0.9
    step: 0.01
    default: 0.1
    label: |
      机械能$E$
:::

横轴是位置$x$，纵轴是能量。

- 蓝线是势能$U(x)$，形状像双原子分子里两个原子之间的势能，极小点在${x=1}$。
- 橙线是它在极小点处的抛物线近似。
- 绿线是机械能$E$。在两个圆点处，势能等于$E$，速度为零，质点折回。

$E$小时，两个圆点之间蓝线和橙线很接近，质点近似做:term[简谐运动]{id="physics.oscillations-waves.simple-harmonic-motion"}。拖大$E$，蓝线右边比抛物线平缓得多，右边的圆点跑得很远。这时的振动就不再近似是简谐运动了。

## 例题

### 例 1　由能量求速率

质量$0.40\,\mathrm{kg}$的物块连在劲度系数$160\,\mathrm{N/m}$的弹簧上，在光滑水平面上振动，:term[振幅]{id="physics.oscillations-waves.amplitude"}是$5.0\,\mathrm{cm}$。求机械能、最大速率和经过${x=3.0\,\mathrm{cm}}$时的速率。

**为什么想到这么做**：机械能由振幅定。知道了位置，势能就定了，剩下的是动能。

**推导**：机械能是

$$
E=\frac12kA^2=\frac12\times160\times0.050^2\,\mathrm J=0.20\,\mathrm J .
$$

${\omega_0=\sqrt{\frac{160}{0.40}}\,\mathrm{rad/s}=20\,\mathrm{rad/s}}$，所以最大速率是${\omega_0A=1.0\,\mathrm{m/s}}$。经过${x=3.0\,\mathrm{cm}}$时，

$$
v=20\sqrt{0.050^2-0.030^2}\,\mathrm{m/s}=0.80\,\mathrm{m/s} .
$$

离开平衡位置已经有振幅的六成，速率才降了两成。剩下的八成，都在最后四成的路上丢掉。

### 例 2　双势阱

质点沿$x$轴运动，势能是${U(x)=U_0\Bigl(\frac{x^2}{a^2}-1\Bigr)^2}$。这里$U_0$、$a$是正的常数。它能在哪些位置附近做:term[振幅]{id="physics.oscillations-waves.amplitude"}很小的振动？这时的:term[角频率]{id="physics.oscillations-waves.angular-frequency"}是多少？

**为什么想到这么做**：先找${U'=0}$的点，再看$U''$的正负。$U''$是正的，就是极小点，附近的振动近似是:term[简谐运动]{id="physics.oscillations-waves.simple-harmonic-motion"}，${\omega=\sqrt{U''/m}}$。

**推导**：求两次导数，

$$
U'(x)=\frac{4U_0}{a^2}x\Bigl(\frac{x^2}{a^2}-1\Bigr),\qquad U''(x)=\frac{4U_0}{a^2}\Bigl(\frac{3x^2}{a^2}-1\Bigr) .
$$

$U'$在$0$和$\pm a$处为零。${U''(\pm a)=\frac{8U_0}{a^2}}$是正的，${U''(0)=-\frac{4U_0}{a^2}}$是负的。所以质点能在${x=\pm a}$附近做小振动，角频率是

$$
\omega=\sqrt{\frac{8U_0}{ma^2}} .
$$

${x=0}$是极大点，质点稍一偏离就滑向一边。机械能超过$U_0$时，质点越过中间的高峰，在两个阱之间来回，那就不是振幅很小的振动了。

中间的峰越高，两个阱挨得越近，阱底就弯得越厉害，小振动也越快。

## 常见误区

- 「:term[振幅]{id="physics.oscillations-waves.amplitude"}变为原来的 2 倍，振动的能量也变为原来的 2 倍。」机械能$\frac12kA^2$和振幅的平方成正比，应当是原来的 4 倍。
- 「势能为零的地方就是平衡位置。」势能的零点可以随意取，平衡位置要看${U'=0}$。小振动的:term[角频率]{id="physics.oscillations-waves.angular-frequency"}只由质量和$U''(x_0)$定，和$U(x_0)$是多少无关。
- 「势能有极小点，附近的振动就一定近似是:term[简谐运动]{id="physics.oscillations-waves.simple-harmonic-motion"}。」还要${U''(x_0)>0}$。前面的$cx^4$在${x=0}$处也有极小点，那里$U''$却是零。
