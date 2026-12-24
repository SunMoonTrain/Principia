---
id: math.pde.spherical-waves
title: |
  球面波与球对称的初值问题
goal: |
  会把球对称的三维波动方程化成一维波动方程，写出向外、向内传播的球面波，并用达朗贝尔公式解球对称的初值问题。
prerequisites: [math.pde.wave-dalembert, math.vector-calculus.curvilinear-coordinates]
minutes: 30
summary: |
  球面波乘$r$满足一维波动方程，在原点有界时向内向外两部分配对。
status: reviewed
---

## 这一节要回答的问题

设想在空气里划出一个小球。此刻球里球外的压强都一样。可是球里的空气正往中间挤，各处的压强都以同一个快慢升高，球外的压强还没有变。以后，球心的压强会怎样变？

[一维波动方程与达朗贝尔公式](lesson:math.pde.wave-dalembert)例 1 里，弦被敲了一下。波走过以后，它停在高处，没有回到原来的位置。球心的压强会不会也停在高处？还是升到头，再慢慢落回来？

空气压强的微小变化满足三维的:term[波动方程]{id="math.pde.wave-equation"}（wave equation）。这里的扰动向各个方向都一样，只和到球心的距离有关。这样的解，能不能像一维时那样，用:term[达朗贝尔公式]{id="math.pde.dalembert-formula"}（d'Alembert's formula）求出来？

## 讲解

### 球对称的波动方程

三维的:term[波动方程]{id="math.pde.wave-equation"}是

$$
u_{tt}=c^2\Delta u,\qquad\Delta u=u_{xx}+u_{yy}+u_{zz}.
$$

$\Delta$就是[拉普拉斯算子](lesson:math.vector-calculus.vector-identities#def-laplacian)（Laplacian），那里写成$\nabla^2$。

设$u$只依赖时间$t$和到原点的距离${r=|\vb r|}$，也就是球对称（spherically symmetric）。用球坐标（spherical coordinates）来写，拉普拉斯算子只剩第一项（见[柱坐标与球坐标下的梯度、散度和旋度](lesson:math.vector-calculus.curvilinear-coordinates#thm-curvilinear-laplacian)）。${r>0}$处

$$
\Delta u=u_{rr}+\frac2ru_r .
$$

再看$ru$。对$r$求两次导，${(ru)_{rr}=ru_{rr}+2u_r}$，正好是上式右边的$r$倍。所以

$$
\Delta u=\frac1r(ru)_{rr}\qquad(r>0).
$$

这就是那一节的第 7 题（1）。

::anchor{id="thm-radial-reduction"}
**定理 1**　设$u$只依赖$r$和$t$，在${r>0}$、$t$取一切实数的范围里二阶偏导数（second-order partial derivative）连续，记${w=ru}$。$u$满足三维的波动方程，当且仅当$w$满足一维的波动方程${w_{tt}=c^2w_{rr}}$；这时${u=\frac{F(r-ct)+G(r+ct)}r}$，$F$、$G$是二阶导数（second derivative）连续的一元函数。

读法：三维的球对称问题，乘上$r$就成了弦的问题。

:::proof
**证明思路**：$r$不随时间变，所以${w_{tt}=ru_{tt}}$。由上面的式子，${c^2w_{rr}=rc^2\Delta u}$。两边都只多了一个不为零的因子$r$，所以两个方程是一回事。

$w$的通解（general solution）照[一维波动方程与达朗贝尔公式](lesson:math.pde.wave-dalembert#thm-general-solution)的定理 1 求。令${\xi=r-ct}$、${\eta=r+ct}$，方程变成${w_{\xi\eta}=0}$，积分两次。

那里的$x$取一切实数，这里只有${r>0}$，也就是半平面${\xi+\eta>0}$。固定$\xi$，$\eta$仍在一个区间里变。固定$\eta$时也一样，所以积分照样成立。
:::

只看${t\ge0}$时，定理也成立，理由相同。

乘上$r$，三维的问题就成了半直线${r>0}$上的一维问题。多出的端点${r=0}$要满足什么条件，后面再说。

### 向外和向内的球面波

::anchor{id="def-spherical-wave"}
三维的:term[波动方程]{id="math.pde.wave-equation"}只依赖$r$和$t$的解，叫作:term[球面波]{id="math.pde.spherical-wave"}（spherical wave）；其中$\frac{F(r-ct)}r$叫作向外传播的球面波，$\frac{G(r+ct)}r$叫作向内传播的球面波（${r>0}$）。

读法：每个时刻，$u$在以原点为心的同一个球面上处处一样。

为什么这样定义：$\frac{F(r-ct)}r$里，$F$的形状以速度$c$向外走。高低却按$\frac1r$变小，离得越远越弱。$\frac{G(r+ct)}r$向内走，越走越高。

由定理 1，${r>0}$处的球面波都能写成这两种之和。[平面波与球面波](lesson:physics.oscillations-waves.waves-in-3d#thm-spherical-wave)一节只验证了向外的$\frac{f(r-vt)}r$是解，那里的$v$就是这里的$c$。

越传越弱，不等于能量丢了。设介质不吸收，离波源又比波长远得多。这时:term[能流]{id="physics.oscillations-waves.energy-flux"}（energy flux）和振幅的平方成正比（见[平面波与球面波](lesson:physics.oscillations-waves.waves-in-3d)）。

振幅按$\frac1r$变小，能流就按$\frac1{r^2}$变小。乘上球面的面积$4\pi r^2$，正好不变。

边界情况：${r>0}$处，向内的和向外的一样满足方程。要只取向外的一种，得另加条件。例如电磁学[推迟势](lesson:physics.electromagnetism.retarded-potentials)一节依据的是「没有从远处射来的波」。

### 球对称的初值问题

给出开始时的$u$和$u_t$，求以后的:term[球面波]{id="math.pde.spherical-wave"}，这是一个:term[初值问题]{id="math.pde.initial-value-problem"}（initial value problem）：

$$
u(r,0)=\varphi(r),\qquad u_t(r,0)=\psi(r)\qquad(r\ge0).
$$

初值在原点也有定义，要找的是整个空间里的解。所以还要求$u$在原点附近有界。

这个条件排除了原点处有源的情形。例如$\frac Br$（$B$是不为零的常数）在${r>0}$处满足方程。可是$\nabla\bigl(\frac Br\bigr)$穿过以原点为心的球面的通量（flux）总是$-4\pi B$，球面缩得再小也一样。

光滑的场不会这样。球面缩向一点时，它的通量趋于$0$，见[高斯公式（散度定理）](lesson:math.vector-calculus.divergence-theorem)。所以原点处像放着一个:term[点源]{id="math.vector-calculus.point-source"}（point source）。[柱坐标与球坐标下的梯度、散度和旋度](lesson:math.vector-calculus.curvilinear-coordinates)第 7 题要求解在原点附近有界，排除的也是它。

$u$有界，所以${r\to0^+}$时${ru\to0}$。由定理 1，${t>0}$时${F(-ct)+G(ct)=0}$，也就是

$$
G(s)=-F(-s)\qquad(s>0).
$$

向内传播的部分由向外的部分定出，两者配成一对。

::anchor{id="thm-spherical-ivp"}
**定理 2**　设$\varphi$在${r\ge0}$上有连续的二阶导数，${\varphi'(0)=0}$，$\psi$在${r\ge0}$上有连续的导数。在${r>0}$处二阶偏导数连续、在原点附近有界、满足这两个初值的球面波恰好有一个：把$r\varphi(r)$、$r\psi(r)$延成奇函数，即$s\varphi(|s|)$、$s\psi(|s|)$（$s$取一切实数），代进:term[达朗贝尔公式]{id="math.pde.dalembert-formula"}求出$w$，再除以$r$。

读法：乘上$r$，当弦来算，算完再除以$r$。

写出来，${r>0}$、${t\ge0}$时

$$
u(r,t)=\frac{(r-ct)\varphi(|r-ct|)+(r+ct)\varphi(r+ct)}{2r}+\frac1{2cr}\int_{r-ct}^{r+ct}s\psi(|s|)\dd s .
$$

:::proof
**证明思路**：$w$满足一维的:term[波动方程]{id="math.pde.wave-equation"}，在原点处是$0$。开始时${w=r\varphi}$，${w_t=r\psi}$。这正是[一维波动方程与达朗贝尔公式](lesson:math.pde.wave-dalembert)第 5 题里左端固定的弦。初值延成奇函数以后，公式在端点给出$0$。

${\varphi'(0)=0}$保证$s\varphi(|s|)$在${s=0}$处也有连续的二阶导数，所以公式给出真正的解。$w$在原点处是$0$，偏导数又连续，所以$\frac wr$在原点附近有界。

再看唯一。有界的解都是$\frac{F(r-ct)+G(r+ct)}r$。初值定出$F$、$G$在正半轴上的值，只差一个消得掉的常数。${G(s)=-F(-s)}$再定出$F$在负半轴上的值。
:::

边界情况：${\varphi'(0)\ne0}$时，开始的形状在原点有个尖，例如${\varphi(r)=e^{-r}}$。这时公式给出的只是放宽了意思的解。

$u$在原点处的值，取${r\to0^+}$时的极限。一般的式子见第 5 题。

## 几何图像

:::anim{component="function-plot"}
range: { x: [0.02, 4.2], y: [-0.05, 1.05] }
functions:
  - expr: "max(0, (min(x + s, 1)^2 - max(x - s, -1)^2)/4)"
    label: |
      $w=ru$
  - expr: "max(0, (min(x + s, 1)^2 - max(x - s, -1)^2)/(4*x))"
    label: |
      $u$
sliders:
  - name: s
    min: 0
    max: 3
    step: 0.02
    default: 0.5
    label: |
      时间$t$（$c=1$，$a=1$，$v_0=1$）
:::

图上是例 1 取${c=1}$、${a=1}$、${v_0=1}$的情形。蓝线是${w=ru}$，橙线是$u$，纵轴写作 y。横轴写作 x，是$r$。它从$0.02$起，所以最左端差不多就是球心。

拖动时间滑块，依次会看到：

- ${t=0}$时只有初速度，两条线都贴在横轴上。
- ${t<1}$时，球心附近的橙线整块上升，高度就是$t$。球的边缘附近，变化正往里、往外传。
- $t$过了$1$，球心附近回到$0$，只剩一个向外走的球壳。

此后蓝线像弦上的波，形状不变地向右走。橙线是它除以$r$，越走越矮。

## 例题

### 例 1　球里有均匀的初速度

回到开头的小球。设它的半径是$a$，球里压强升高的快慢是$v_0$，都是正常数。也就是说${\varphi=0}$，

$$
\psi(r)=v_0\ \ (r<a),\qquad\psi(r)=0\ \ (r>a).
$$

求$u$。

球心处的值怎样随时间变化？${r>a}$处什么时候开始动，什么时候又静止？

$\psi$在${r=a}$处跳跃，这样的$u$只是放宽了意思的解。这里直接照定理 2 的公式算。

**为什么想到这么做**：${\varphi=0}$，公式只剩积分那一项。$s\psi(|s|)$在$(-a,a)$里是$v_0s$，在外面是零。所以要看积分区间$[r-ct,r+ct]$和$(-a,a)$怎样重叠。

**推导**：设${r>0}$、${t>0}$。重叠部分是$(A,B)$时，$v_0s$在上面的积分是$\frac{v_0}2(B^2-A^2)$，所以

$$
u=\frac{v_0(B^2-A^2)}{4cr}.
$$

不重叠时${u=0}$。分三种情形：

- ${r+ct\le a}$：积分区间整个在$[-a,a]$里。${(r+ct)^2-(r-ct)^2=4crt}$，所以${u=v_0t}$。
- ${|r-ct|<a<r+ct}$：重叠部分是$(r-ct,a)$，所以${u=\frac{v_0[a^2-(r-ct)^2]}{4cr}}$。
- ${|r-ct|\ge a}$：${r-ct\ge a}$时不重叠。${r-ct\le-a}$时盖住整个$(-a,a)$，奇函数在上面的积分是$0$。两种都有${u=0}$。

先看球心，令${r\to0^+}$。${ct<a}$时落在第一种情形，${u\to v_0t}$。${ct>a}$时落在第三种，${u=0}$。

所以球心处的值从$0$开始均匀增大，在${t=\frac ac}$之前升到接近$\frac{v_0a}c$。一过这个时刻，它一下子变成$0$，以后一直是$0$。为什么会跳，见第 7 题。

再看${r>a}$处：

- ${ct\le r-a}$时不动。
- ${r-a<ct<r+a}$时是第二种情形，${u>0}$。
- ${ct\ge r+a}$以后又是$0$。

所以这里从${t=\frac{r-a}c}$动到${t=\frac{r+a}c}$。扰动是一个厚$2a$、以速度$c$向外走的球壳。它走到$r$处时，最高是$\frac{v_0a^2}{4cr}$。

这就回答了开头的问题。球心的压强既不停在高处，也不慢慢落回来，而是升到头，一下子回到平常。球壳走过的地方，都完全静止下来。

弦却停在了高处。三维和一维为什么不同，见[三维波动方程与惠更斯原理](lesson:math.pde.wave-3d)。

## 常见误区

- 「${w=ru}$满足一维的:term[波动方程]{id="math.pde.wave-equation"}，所以$u$也形状不变地传播。」形状不变的是$w$里向外、向内的两部分。$u$还要除以$r$，向外走时越来越矮，向内走时越来越高。向外的情形，对比几何图像里的蓝线和橙线就看得出。
- 「:term[球面波]{id="math.pde.spherical-wave"}的振幅按$\frac1{r^2}$变小，因为球面积和$r^2$成正比。」被越来越大的球面摊薄的是:term[能流]{id="physics.oscillations-waves.energy-flux"}，它和振幅的平方成正比。所以振幅按$\frac1r$变小。
