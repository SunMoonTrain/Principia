---
id: physics.newtonian-mechanics.gyroscopes
title: |
  陀螺与进动
goal: |
  会用角动量定理解释陀螺的进动，并求进动的角速度。
prerequisites: [physics.newtonian-mechanics.fixed-axis-rotation, physics.newtonian-mechanics.rotating-frames]
minutes: 31
summary: |
  快速自转的陀螺在重力矩下进动，角速度约为$\frac{Mgl}{I_3\omega_3}$。
status: reviewed
---

## 这一节要回答的问题

不转的陀螺，一放手就倒下。转得很快的陀螺斜着立在桌上，却不倒。它的轴绕着竖直线，慢慢画出一个圆锥。

:term[重力]{id="physics.newtonian-mechanics.weight"}（weight）明明一直在把它往下拉，它为什么不倒？轴转一圈要多久？

## 讲解

### 陀螺仪近似

陀螺关于自己的对称轴（symmetry axis）是对称的。尖端$O$支在桌面上不动，:term[质心]{id="physics.newtonian-mechanics.center-of-mass"}（center of mass）在对称轴上。要用到这些量：

- $M$是陀螺的:term[质量]{id="physics.newtonian-mechanics.mass"}（mass），$l$是质心到$O$的距离。
- $\vb e_3$是沿对称轴、从$O$指向质心的单位矢量。
- $\theta$是$\vb e_3$和竖直向上的方向之间的夹角。
- $I_3$是陀螺对对称轴的:term[转动惯量]{id="physics.newtonian-mechanics.moment-of-inertia"}（moment of inertia）。
- $\omega_3$是绕对称轴自转的:term[角速度]{id="physics.newtonian-mechanics.angular-velocity"}（angular velocity），正负按右手定则（right-hand rule）对$\vb e_3$规定。

::anchor{id="def-gyroscopic-approximation"}
陀螺自转得很快时，把它对$O$的:term[角动量]{id="physics.newtonian-mechanics.angular-momentum"}（angular momentum）近似看成只有自转的那一部分，${\vb L=I_3\omega_3\vb e_3}$，这叫作陀螺仪近似（gyroscopic approximation）。陀螺仪（gyroscope）就是装在框架里、绕对称轴高速转动的转子。

读法：角动量这个箭头，当作总是贴着对称轴。轴转到哪里，它就跟到哪里。

为什么这样定义：陀螺只绕对称轴转动时，角动量正是$I_3\omega_3\vb e_3$。对称的:term[刚体]{id="physics.newtonian-mechanics.rigid-body"}（rigid body）绕对称轴转，角动量就沿着转轴，见[刚体的定轴转动与转动惯量](lesson:physics.newtonian-mechanics.fixed-axis-rotation#def-moment-of-inertia)。

轴在兜圈子时，这个式子就不完全准了。自转得越快，差得越少。差的是什么，见第 7 题。

边界情况：陀螺转慢了，这个近似就不成立。它会剧烈地晃动，最后倒下。

### 进动

::anchor{id="def-precession"}
自转的:term[刚体]{id="physics.newtonian-mechanics.rigid-body"}，自转轴又绕着另一根固定的直线转动，叫作:term[进动]{id="physics.newtonian-mechanics.precession"}（precession）。快速自转的陀螺，对称轴绕竖直线慢慢转动，就是进动。

读法：一边自己转，一边让转轴在空间里兜圈子。

为什么这样定义：这正是开头的现象。:term[重力]{id="physics.newtonian-mechanics.weight"}没有让陀螺倒下，而是让它的轴兜圈子。下面的定理说明，这是:term[力矩]{id="physics.newtonian-mechanics.torque"}（torque）改变:term[角动量]{id="physics.newtonian-mechanics.angular-momentum"}的结果。

边界情况有三种：

- 不自转的陀螺，开始时角动量是零。重力矩让它得到沿水平方向的角动量，它就绕这个方向倒下去，不会进动。
- 力矩正好沿着自转轴时，例如给飞轮刹车，改变的只是自转的快慢，轴的方向不动。
- 不受:term[外力]{id="physics.newtonian-mechanics.external-force"}（external force）的力矩，自转轴也可能兜圈子，见分析力学的[欧拉方程与自由刚体](lesson:physics.analytical-mechanics.euler-equations)。这一节只讲重力矩引起的。

::anchor{id="thm-precession"}
定理：设陀螺只受重力和作用在$O$的:term[力]{id="physics.newtonian-mechanics.force"}（force），${0<\theta<\pi}$。陀螺仪近似下，对称轴绕竖直线匀速转动，$\theta$不变，:term[角速度]{id="physics.newtonian-mechanics.angular-velocity"}是${\dot\varphi=\frac{Mgl}{I_3\omega_3}}$，和$\theta$无关。这里$\varphi$是对称轴的水平投影转过的角，从上往下看逆时针为正，$\dot\varphi$表示$\dv\varphi t$。进动的方向由矢量$\frac{Mgl}{I_3\omega_3}\vb e_z$给出，$\vb e_z$竖直向上：${\omega_3>0}$时，从上往下看，对称轴逆时针转动。

:::proof
**证明思路**：桌面的力作用在$O$，对$O$没有力矩。重力对$O$的力矩是

$$
\sum_i\vb r_i\times m_i\vb g=Ml\vb e_3\times(-g\vb e_z)=Mgl\,\vb e_z\times\vb e_3 .
$$

由[质点系的角动量守恒](lesson:physics.newtonian-mechanics.angular-momentum-systems#thm-system-angular-momentum)里的定理，$\dv{\vb L}t$就等于它。

再设对称轴以角速度$\Omega$绕竖直线匀速转动。$\vb L$贴着对称轴，跟着一起转。由[转动参考系：离心力与科里奥利力](lesson:physics.newtonian-mechanics.rotating-frames#thm-rotating-derivative)里的变化率公式，

$$
\dv{\vb L}t=\Omega\vb e_z\times\vb L=\Omega I_3\omega_3\,\vb e_z\times\vb e_3 .
$$

两个式子相等，就要${\Omega=\frac{Mgl}{I_3\omega_3}}$。两边的$\sin\theta$因子都在$\vb e_z\times\vb e_3$里，消掉了。
:::

读法：重力矩越大，轴兜得越快。自转越快，轴兜得越慢。

边界情况：轴正好竖直时，重力对$O$的力矩是零，轴就停在原处，不兜圈子。

陀螺为什么不倒，也就清楚了。重力往下拉，产生的力矩却是水平的，而且总垂直于$\vb L$。它不改变$\vb L$的大小，只改变方向。

于是$\vb L$的末端在水平面上画圆，对称轴跟着转。陀螺是往旁边走，不是往下倒。

陀螺仪近似要求$\dot\varphi$比$\omega_3$小得多，算完要验证（例 1）。

地球也是一个陀螺。它的赤道部分鼓起，太阳和月亮的引力对它有力矩。自转轴和黄道面（ecliptic plane）的法线成约$23.4^\circ$，绕这根法线进动，每约$2.6$万年一圈。

## 几何图像

![陀螺的进动：尖端 O 支在桌面上，对称轴和竖直方向成 θ 角，质心离 O 为 l。角动量 L 沿对称轴斜向上，重力 Mg 作用在质心、竖直向下，重力对 O 的力矩 τ 水平、垂直于纸面向里。L 的末端在水平面上画圆，dL 沿这个圆的切线，和 τ 同向；对称轴跟着绕竖直线转动](precession.svg)

:term[重力]{id="physics.newtonian-mechanics.weight"}作用在:term[质心]{id="physics.newtonian-mechanics.center-of-mass"}上。它对尖端$O$的:term[力矩]{id="physics.newtonian-mechanics.torque"}$\boldsymbol\tau$是水平的，在图里垂直于纸面向里。

$\dd t$时间里，:term[角动量]{id="physics.newtonian-mechanics.angular-momentum"}改变${\dd\vb L=\boldsymbol\tau\,\dd t}$，和$\vb L$垂直。所以$\vb L$的末端沿水平的圆移动，对称轴就绕竖直线转起来。这就是:term[进动]{id="physics.newtonian-mechanics.precession"}。

## 例题

### 例 1　玩具陀螺

玩具陀螺的:term[质量]{id="physics.newtonian-mechanics.mass"}是$0.15\,\mathrm{kg}$，:term[质心]{id="physics.newtonian-mechanics.center-of-mass"}离尖端$4.0\,\mathrm{cm}$。它对对称轴的:term[转动惯量]{id="physics.newtonian-mechanics.moment-of-inertia"}是$2.0\times10^{-4}\,\mathrm{kg\cdot m^2}$，每秒自转 50 圈。$g$取$9.8\,\mathrm{m/s^2}$。

它:term[进动]{id="physics.newtonian-mechanics.precession"}的:term[角速度]{id="physics.newtonian-mechanics.angular-velocity"}是多少，轴转一圈要多久？陀螺仪近似成立吗？

**为什么想到这么做**：自转很快，先用陀螺仪近似，由${\dot\varphi=\frac{Mgl}{I_3\omega_3}}$来算。再比较$\dot\varphi$和$\omega_3$，看近似是否站得住。

**推导**：自转的角速度是${\omega_3=2\pi\times50\,\mathrm{rad/s}\approx314\,\mathrm{rad/s}}$。自转的:term[角动量]{id="physics.newtonian-mechanics.angular-momentum"}和重力矩的系数依次是

$$
I_3\omega_3\approx6.28\times10^{-2}\,\mathrm{kg\cdot m^2/s},\qquad
Mgl=0.15\times9.8\times0.040\,\mathrm{N\cdot m}=5.88\times10^{-2}\,\mathrm{N\cdot m} .
$$

两者相除，${\dot\varphi\approx0.936\,\mathrm{rad/s}}$。轴转一圈约${\frac{2\pi}{0.936}\,\mathrm s\approx6.7\,\mathrm s}$。

最后验证：${\frac{\dot\varphi}{\omega_3}\approx0.003}$，进动比自转慢得多，近似成立。

轴慢悠悠地兜一圈要六七秒，这段时间里陀螺自己已经转了三百多圈。

### 例 2　车轮陀螺仪

自行车轮的:term[质量]{id="physics.newtonian-mechanics.mass"}集中在轮缘，看成质量$2.0\,\mathrm{kg}$、半径$0.30\,\mathrm m$的细圆环，装在一根轻轴上。轮子以$30\,\mathrm{rad/s}$自转，轴保持水平。轴的一端用绳子吊着，绳子看成始终竖直，轮子的中心离吊点$0.20\,\mathrm m$。

轴绕竖直的绳子转一圈要多久？$g$取$9.8\,\mathrm{m/s^2}$。

**为什么想到这么做**：吊点就是支点（pivot）。对称轴水平，${\theta=90^\circ}$，可是$\dot\varphi$和$\theta$无关，公式照样用。圆环的${I_3=MR^2}$。

**推导**：自转的:term[角动量]{id="physics.newtonian-mechanics.angular-momentum"}和重力矩依次是

$$
I_3\omega_3=2.0\times0.30^2\times30\,\mathrm{kg\cdot m^2/s}=5.4\,\mathrm{kg\cdot m^2/s},
$$

$$
Mgl=2.0\times9.8\times0.20\,\mathrm{N\cdot m}=3.92\,\mathrm{N\cdot m} .
$$

所以${\dot\varphi\approx0.726\,\mathrm{rad/s}}$，转一圈约$8.7\,\mathrm s$。进动的快慢只有自转的$2\%$左右，近似成立。

轴只有一头吊着，另一头悬空，轮子却不往下掉，只是绕着绳子慢慢地转。

## 常见误区

- 「:term[重力]{id="physics.newtonian-mechanics.weight"}向下拉，陀螺就应该向下倒。」:term[力矩]{id="physics.newtonian-mechanics.torque"}改变的是:term[角动量]{id="physics.newtonian-mechanics.angular-momentum"}。陀螺自转得很快时，角动量很大，水平的重力矩只让它转向，陀螺就兜圈子而不倒下。
- 「陀螺转得越快，:term[进动]{id="physics.newtonian-mechanics.precession"}越快。」恰好相反，$\dot\varphi$和$\omega_3$成反比。
- 「陀螺倾斜得越厉害，进动越快。」从竖直斜到水平，重力矩越来越大，角动量的水平分量也越来越大。两者都和$\sin\theta$成正比，相除就消掉了，$\dot\varphi$和$\theta$无关。
