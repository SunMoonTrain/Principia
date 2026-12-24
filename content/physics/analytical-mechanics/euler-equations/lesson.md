---
id: physics.analytical-mechanics.euler-equations
title: |
  欧拉方程与自由刚体
goal: |
  会写出刚体转动的欧拉方程，并解释绕中间主轴的转动为什么不稳定。
prerequisites: [physics.analytical-mechanics.inertia-tensor, physics.newtonian-mechanics.rotating-frames, physics.oscillations-waves.simple-harmonic-motion]
minutes: 56
summary: |
  用欧拉方程写刚体的转动；自由刚体绕中间主轴转不稳定。
status: reviewed
---

## 这一节要回答的问题

拿一本书，合上，用皮筋扎紧，抛起来让它在空中转。绕平行于最长棱的轴转，很稳。绕垂直于封面的轴转，也很稳。绕平行于中间那条棱的轴转，书几乎总要翻个面。

书在空中只受重力，重力对质心（center of mass）没有力矩（torque），角动量（angular momentum）守恒。没有什么东西去拧它，它为什么自己会翻过来？三根轴里，又为什么偏偏是中间那一根？

## 讲解

### 欧拉方程

刚体（rigid body）绕固定点$O$转动，或者取质心作$O$，角动量定理（angular momentum theorem）都给出${\dot{\vb{L}}=\boldsymbol{\tau}}$。$\boldsymbol{\tau}$是外力对$O$的力矩。

要由它求转动，得把$\vb{L}$用:term[角速度]{id="physics.analytical-mechanics.angular-velocity"}（angular velocity）写出来，${\vb{L}=I\boldsymbol{\omega}}$。$I$是:term[惯性张量]{id="physics.analytical-mechanics.inertia-tensor"}（inertia tensor）。坐标轴有两种选法，各有麻烦：

- 用空间坐标轴（space axes），刚体一转，$I$的元素就跟着变。
- 用体坐标轴（body axes），$I$是常数，可是坐标轴自己在转。

我们取后一种。记$R$为:term[转动矩阵]{id="physics.analytical-mechanics.rotation-matrix"}（rotation matrix），三个矢量的体分量是

$$
L'=R\T\vb{L},\qquad \omega'=R\T\boldsymbol{\omega},\qquad \tau'=R\T\boldsymbol{\tau} .
$$

对${\vb{L}=RL'}$求导。$\dot RL'$这一份，来自矢量跟着刚体一起转。由[刚体的角速度](lesson:physics.analytical-mechanics.rigid-body-kinematics#thm-angular-velocity)，它等于${\boldsymbol{\omega}\times(RL')}$，所以

$$
\boldsymbol{\tau}=\dot{\vb{L}}=\dot RL'+R\dot L'=\boldsymbol{\omega}\times\vb{L}+R\dot L' .
$$

两边左乘$R\T$。转动矩阵保持叉积（cross product），于是

$$
\dot L'+\omega'\times L'=\tau' .
$$

[转动参考系：离心力与科里奥利力](lesson:physics.newtonian-mechanics.rotating-frames#thm-rotating-derivative)里有同样的关系。同一个矢量$\vb{A}$，在惯性系（inertial frame）和转动参考系（rotating frame）里看，变化率相差$\boldsymbol{\omega}\times\vb{A}$。那里的转轴是固定的。上面的推导说明，转轴的方向一直在变时，它也成立。

再把体坐标轴取得巧一点，方程就更简单。

::anchor{id="thm-euler-equations"}
定理：刚体绕固定点$O$转动，或者取质心作$O$。取对$O$的:term[惯量主轴]{id="physics.analytical-mechanics.principal-axes"}（principal axes of inertia）为体坐标轴，主转动惯量（principal moments of inertia）是$I_1,I_2,I_3$，角速度、外力矩的体分量简写成$\omega_k$、$\tau_k$。那么刚体满足:term[欧拉方程]{id="physics.analytical-mechanics.euler-equations"}（Euler's equations）：$I_1\dot\omega_1-(I_2-I_3)\,\omega_2\omega_3=\tau_1$，$I_2\dot\omega_2-(I_3-I_1)\,\omega_3\omega_1=\tau_2$，$I_3\dot\omega_3-(I_1-I_2)\,\omega_1\omega_2=\tau_3$。

:::proof
**证明**：在主轴坐标下，${L'=(I_1\omega_1,I_2\omega_2,I_3\omega_3)\T}$，$I_k$都是常数。所以${\dot L'_1=I_1\dot\omega_1}$。叉积的第一个分量是

$$
(\omega'\times L')_1=\omega_2\cdot I_3\omega_3-\omega_3\cdot I_2\omega_2=-(I_2-I_3)\,\omega_2\omega_3 .
$$

代进${\dot L'+\omega'\times L'=\tau'}$的第一个分量，就是第一个方程。另外两个，把下标按${1\to2\to3\to1}$轮换得到。
:::

读法：每个方程都像定轴转动的那一条，转动惯量乘角加速度等于力矩。不同的是多出一项，含另外两个分量的乘积。它来自坐标轴自己在转。

方程里没有刚体的取向。力矩的体分量只依赖角速度和时间时，可以先解出角速度，再由它求取向。没有力矩就是最简单的例子。

边界情况有两种：

- 刚体绕一根主轴匀速转动。这时另外两个分量是零，乘积项全都消失，所以没有力矩也能一直这样转。
- 角速度不沿主轴。这时即使没有力矩，$\dot\omega_k$一般也不是零，角速度自己会变。

### 自由刚体的两个守恒量

没有外力矩的自由刚体（free rigid body），例如抛在空中的书，$\vb{L}$在空间里不变。它的体分量$L'$却会变，因为体坐标轴在转。

不过有两个数是不变的。换坐标轴不改变矢量的长短，所以$|L'|$一直等于$|\vb{L}|$。没有外力矩，就没有谁对转动做功，所以转动动能也不变。

::anchor{id="thm-free-body-invariants"}
定理：$\boldsymbol{\tau}=\vb{0}$时，$|L'|^2=I_1^2\omega_1^2+I_2^2\omega_2^2+I_3^2\omega_3^2$和转动动能$T=\frac12(I_1\omega_1^2+I_2\omega_2^2+I_3\omega_3^2)$都不随时间变。

:::proof
**证明**：直接从:term[欧拉方程]{id="physics.analytical-mechanics.euler-equations"}算。没有力矩，${I_1\dot\omega_1=(I_2-I_3)\,\omega_2\omega_3}$，另外两个类推。所以

$$
\begin{aligned}
\dv{}{t}\frac12|L'|^2&=\sum_kI_k\omega_k\cdot I_k\dot\omega_k\\
&=\omega_1\omega_2\omega_3\bigl[I_1(I_2-I_3)+I_2(I_3-I_1)+I_3(I_1-I_2)\bigr]=0 .
\end{aligned}
$$

动能也一样：

$$
\begin{aligned}
\dv{T}{t}&=\sum_k\omega_k\cdot I_k\dot\omega_k\\
&=\omega_1\omega_2\omega_3\bigl[(I_2-I_3)+(I_3-I_1)+(I_1-I_2)\bigr]=0 .
\end{aligned}
$$
:::

读法：角动量有多长、转动动能有多大，松手那一刻就定了。

以${L_k=I_k\omega_k}$为坐标，这两个守恒量（conserved quantity）各是一个曲面：

$$
L_1^2+L_2^2+L_3^2=|\vb{L}|^2,\qquad \frac{L_1^2}{I_1}+\frac{L_2^2}{I_2}+\frac{L_3^2}{I_3}=2T .
$$

前一个是球面，后一个是椭球面（ellipsoid）。$L'$同时在两个面上，所以只能沿它们的交线运动。几何图像里画的就是这些交线。

### 绕主轴转动的稳定性

::anchor{id="thm-intermediate-axis"}
定理（中间轴定理，intermediate axis theorem）：设自由刚体的$I_1<I_2<I_3$。绕$1$轴或$3$轴的匀速转动是稳定的：对任何$\varepsilon>0$，只要起初另外两个:term[角速度]{id="physics.analytical-mechanics.angular-velocity"}分量足够小，它们的大小以后就一直不超过$\varepsilon$。绕$2$轴的匀速转动不稳定：:term[线性化]{id="math.ode.linearization"}（linearization）以后，偏离一般按指数增长。

读法：转动惯量最小、最大的两根轴，转起来都稳。夹在中间的那一根，稍微偏一点就越偏越多。

:::proof
**证明**：先看$3$轴。两个守恒量合起来，$2TI_3-|L'|^2$也守恒，它正好不含$\omega_3$：

$$
2TI_3-|L'|^2=I_1(I_3-I_1)\,\omega_1^2+I_2(I_3-I_2)\,\omega_2^2 .
$$

两个系数都是正的。左边一直等于初值，右边的每一项就都不超过它。起初$\omega_1$、$\omega_2$很小，初值就很小，它们以后也一直很小。

对$1$轴也一样，用的是

$$
|L'|^2-2TI_1=I_2(I_2-I_1)\,\omega_2^2+I_3(I_3-I_1)\,\omega_3^2 .
$$

再看$2$轴。类似的守恒量是

$$
|L'|^2-2TI_2=I_3(I_3-I_2)\,\omega_3^2-I_1(I_2-I_1)\,\omega_1^2 .
$$

这次一正一负，$\omega_1$、$\omega_3$可以一起变大而差不变，守恒量管不住偏离。

那就看它怎样偏离。设${\omega_2\approx\Omega}$，$\omega_1$、$\omega_3$很小，略去它们的乘积。:term[欧拉方程]{id="physics.analytical-mechanics.euler-equations"}给出${\dot\omega_2\approx0}$，以及

$$
I_1\dot\omega_1=(I_2-I_3)\,\Omega\,\omega_3,\qquad I_3\dot\omega_3=(I_1-I_2)\,\Omega\,\omega_1 .
$$

再求一次导数，消去$\omega_3$：

$$
\ddot\omega_1=\lambda^2\omega_1,\qquad \lambda^2=\frac{(I_2-I_1)(I_3-I_2)}{I_1I_3}\Omega^2>0 .
$$

取${\lambda>0}$，令${u=\dot\omega_1+\lambda\omega_1}$，则${\dot u=\lambda u}$。于是$ue^{-\lambda t}$的导数是零，${u=u(0)e^{\lambda t}}$。只要${u(0)\ne0}$，偏离就按$e^{\lambda t}$增长。
:::

偏离长大以后，线性化的方程就不能用了。真正的运动也确实会离开$2$轴，第 6 题的精确解就是例子。

同样的线性化可以用在任何一根:term[主轴]{id="physics.analytical-mechanics.principal-axes"}上。设刚体绕第$k$根主轴以$\Omega$转动，下标$i,j$指另外两根。这时每个小偏离都满足

$$
\ddot\omega_i=-\frac{(I_k-I_i)(I_k-I_j)}{I_iI_j}\,\Omega^2\omega_i .
$$

$I_k$最大或最小时，右边的系数是负的，偏离做简谐运动（simple harmonic motion），来回晃而不长大。$I_k$居中时，两个括号一正一负，系数就成了正的。偏偏是中间那根轴不稳，原因就在这里。

### 自由对称陀螺

::anchor{id="def-symmetric-top"}
$I_1=I_2\ne I_3$的刚体叫作:term[对称陀螺]{id="physics.analytical-mechanics.symmetric-top"}（symmetric top），$3$轴叫作它的对称轴（symmetry axis）。

读法：三个主转动惯量里，有两个相等，另一个不同。不同的那根轴就是对称轴。

为什么这样定义：有的刚体绕一根轴转$\frac1n$圈，就和原来重合。$n$不小于 3 时，它们都满足${I_1=I_2}$，见[惯性张量与惯量主轴](lesson:physics.analytical-mechanics.inertia-tensor)第 6 题。圆盘、玩具陀螺都是，地球近似看作扁球（oblate spheroid），也是。

这时$1'2'$平面里任何方向都是:term[主轴]{id="physics.analytical-mechanics.principal-axes"}，只有对称轴特殊，运动比一般刚体简单得多。「陀螺」只是名字，不要求有固定点，也不要求在转。

边界情况：${I_1=I_2=I_3}$时，每个方向都是主轴，$\vb{L}$和$\boldsymbol{\omega}$总是平行。所以自由转动时，$\boldsymbol{\omega}$根本不变。

中间轴定理要求三个主转动惯量两两不同。对称陀螺没有「中间」的主轴，要另外算。

::anchor{id="thm-free-symmetric-top"}
定理：自由的对称陀螺，$\omega_3$不变。在体坐标系里，$(\omega_1,\omega_2)$以:term[角速度]{id="physics.analytical-mechanics.angular-velocity"}$\Omega_b=\frac{I_3-I_1}{I_1}\omega_3$绕对称轴匀速转动。在空间里，$\vb{L}$不变，对称轴和$\boldsymbol{\omega}$都以角速度$|\vb{L}|/I_1$绕$\vb{L}$转动，三者始终在同一个平面里。

读法：在刚体上看，角速度绕着对称轴兜圈子。在空间里看，对称轴和角速度一起，绕着不动的角动量兜圈子。

:::proof
**证明**：${I_1=I_2}$时，第三个:term[欧拉方程]{id="physics.analytical-mechanics.euler-equations"}是${I_3\dot\omega_3=0}$，$\omega_3$不变。前两个是

$$
\dot\omega_1=-\Omega_b\omega_2,\qquad \dot\omega_2=\Omega_b\omega_1 .
$$

所以${\ddot\omega_1=-\Omega_b^2\omega_1}$。${\Omega_b\ne0}$时，由简谐运动的结论，${\omega_1=A\cos(\Omega_bt+\alpha)}$。于是${\omega_2=-\dot\omega_1/\Omega_b=A\sin(\Omega_bt+\alpha)}$，正是匀速转动。${\Omega_b=0}$时，两个分量都不变。

再到空间里看。把$\vb{L}$按体坐标轴展开，

$$
\vb{L}=I_1(\omega_1\vb{e}'_1+\omega_2\vb{e}'_2)+I_3\omega_3\vb{e}'_3=I_1\boldsymbol{\omega}+(I_3-I_1)\,\omega_3\vb{e}'_3 .
$$

所以$\vb{L}$、$\boldsymbol{\omega}$、$\vb{e}'_3$共面。解出$\boldsymbol{\omega}$，再求$\vb{e}'_3$的变化率。它固连在刚体上，又有${\vb{e}'_3\times\vb{e}'_3=\vb{0}}$，所以

$$
\dot{\vb{e}}'_3=\boldsymbol{\omega}\times\vb{e}'_3=\frac{\vb{L}}{I_1}\times\vb{e}'_3 .
$$

$\vb{L}$不变，所以$\vb{e}'_3$绕它转，角速度是$\vb{L}/I_1$。$\boldsymbol{\omega}$等于$\vb{L}$、$\vb{e}'_3$各乘一个不变的系数再相加，就跟着一起转。
:::

取空间的$z$轴沿$\vb{L}$。对称轴和$z$轴的夹角不变，方位角匀速增加。这正是[刚体的角速度与欧拉角](lesson:physics.analytical-mechanics.rigid-body-kinematics)例 1 的规则进动（regular precession）。三个:term[欧拉角]{id="physics.analytical-mechanics.euler-angles"}（Euler angles）的变化率见第 5 题。

## 几何图像

![球面上画着自由刚体的角动量在体坐标系里走的路径，背面的部分是虚线。1 轴指向左前方，2 轴指向右前方，3 轴朝上。1 轴、3 轴周围是一圈套一圈的绿色闭合曲线，箭头标出运动方向。两条蓝色的大圆在 2 轴处交叉](angular-momentum-sphere.svg)

图里三个主转动惯量是 1、2、3，球面是${|L'|=1}$。曲线是球面和不同能量的椭球面的交线，也就是$L'$实际走的路径。它们由:term[欧拉方程]{id="physics.analytical-mechanics.euler-equations"}数值积分画出。

- $1$轴、$3$轴附近，交线是绕着它们的小圈。起初离轴近，以后一直近，转动稳定。
- 蓝色的两个大圆是分界线（separatrix），能量满足${2T=|\vb{L}|^2/I_2}$，在$2$轴处交叉。从$2$轴附近出发的$L'$，沿着分界线旁边，一路走到对面的$-2$轴附近。

$\vb{L}$在空间里不动。在刚体上看，它却从$2$轴跑到了$-2$轴。这说明刚体在空间里翻了个面。

:::anim{component="phase-portrait"}
system: { w2: "(3 - a)*w3/2", w3: "(a - 2)*w2/3" }
range: { w2: [-1, 1], w3: [-1, 1] }
dt: 0.01
initial:
  - [0.5, 0]
  - [0, 0.4]
  - [0.2, 0.1]
sliders:
  - name: a
    min: 1
    max: 5
    step: 0.1
    default: 2.5
    label: |
      绕它转的那根主轴的转动惯量$I_1=a$
:::

刚体绕$1$轴以${\Omega=1}$转动。另外两根:term[主轴]{id="physics.analytical-mechanics.principal-axes"}的转动惯量是${I_2=2}$、${I_3=3}$。图里画的是另外两个:term[角速度]{id="physics.analytical-mechanics.angular-velocity"}分量，横轴$\omega_2$（图上写作 w2），纵轴$\omega_3$（写作 w3）。它们满足线性化的方程

$$
\dot\omega_2=\frac{3-a}{2}\,\omega_3,\qquad \dot\omega_3=\frac{a-2}{3}\,\omega_2 .
$$

- ${a<2}$时$1$轴的转动惯量最小，${a>3}$时最大。轨迹是闭合的椭圆，偏离始终有界。$a$越接近 2 或 3，绕一圈越慢，椭圆也越扁长。
- ${2<a<3}$时$1$轴成了中间主轴，原点是:term[鞍点]{id="math.ode.saddle-point"}（saddle point），三条轨迹都越跑越远，最后跑出画面。

## 例题

### 例 1　抛起的书

一本书近似看作均匀长方体，三条棱长${a=24\,\mathrm{cm}}$、${b=17\,\mathrm{cm}}$、${c=2\,\mathrm{cm}}$。分别让它绕过质心、平行于三条棱的:term[主轴]{id="physics.analytical-mechanics.principal-axes"}以$\Omega$转动。求小偏离振动的角频率（angular frequency）或增长率$\lambda$，用$\Omega$表示。

**为什么想到这么做**：过质心、平行于表面的三个平面，都是长方体的对称面。所以平行于棱的三根轴就是主轴。代进讲解里线性化的结果，只要比较三个转动惯量谁最大、谁最小。

**推导**：由三重积分（triple integral），绕平行于棱$a$的轴，转动惯量是$\frac{M}{12}(b^2+c^2)$，另外两个类推。以$\frac{M}{12}\,\mathrm{cm^2}$为单位：

- 平行于$a$：${I_1=17^2+2^2=293}$。
- 平行于$b$：${I_2=24^2+2^2=580}$。
- 垂直于封面：${I_3=24^2+17^2=865}$。

正好${I_1<I_2<I_3}$。绕$1$轴、$3$轴，偏离是小幅振动，角频率分别是

$$
\sqrt{\frac{(I_2-I_1)(I_3-I_1)}{I_2I_3}}\,\Omega\approx0.572\,\Omega,\qquad \sqrt{\frac{(I_3-I_1)(I_3-I_2)}{I_1I_2}}\,\Omega\approx0.979\,\Omega .
$$

绕$2$轴，偏离按$e^{\lambda t}$增长：

$$
\lambda=\sqrt{\frac{(I_2-I_1)(I_3-I_2)}{I_1I_3}}\,\Omega\approx0.568\,\Omega .
$$

书每秒转两圈时，${\Omega\approx12.6\,\mathrm{rad/s}}$，${\lambda\approx7.1\,\mathrm{s^{-1}}}$。起初$1\%$的偏离，长到和$\Omega$同一量级，大约只要${\frac{\ln100}{7.1}\approx0.65\,\mathrm{s}}$。

书抛到一米高再落回手里，约要 0.9 秒，手上的偏差通常还不止$1\%$，所以来得及翻面。没有谁去拧它，是一点偏差自己长大了。角动量始终没有变，变的是书相对角动量的取向。

### 例 2　地球的自由进动

地球近似是:term[对称陀螺]{id="physics.analytical-mechanics.symmetric-top"}，${\frac{I_3-I_1}{I_1}\approx\frac{1}{305}}$，绕对称轴大约每天转一圈。设自转轴（$\boldsymbol{\omega}$的方向）和对称轴稍有偏离。在地面上看，自转轴绕对称轴转一圈要多久？

**为什么想到这么做**：地面固连在地球上，看到的就是体坐标系里的运动。定理说，$(\omega_1,\omega_2)$以:term[角速度]{id="physics.analytical-mechanics.angular-velocity"}$\Omega_b$绕对称轴转。太阳、月亮的力矩很小，先把地球当作自由刚体。

**推导**：

$$
\Omega_b=\frac{I_3-I_1}{I_1}\omega_3\approx\frac{\omega_3}{305} ,
$$

周期是自转周期的 305 倍，约 305 天。

欧拉（Leonhard Euler）在十八世纪就做了这个预言。1891 年，钱德勒（S. C. Chandler）从各地纬度的微小变化里，真的找到了这样的摆动。后来它叫作钱德勒摆动（Chandler wobble）。可是它的周期约是 433 天，长了四成。

差别主要来自地球不是刚体。地幔（mantle）有弹性，海洋会流动。所以这个摆动的周期，反过来告诉我们地球内部有多软。

摆动的幅度只有零点几角秒（arcsecond），在地面上相当于几米。自转轴穿出地面的那一点，就在这么大的范围里兜圈子。

## 常见误区

- 「没有外力矩，:term[角速度]{id="physics.analytical-mechanics.angular-velocity"}就不变。」守恒的是$\vb{L}$。角速度沿:term[惯量主轴]{id="physics.analytical-mechanics.principal-axes"}时才保证不变。自由的:term[对称陀螺]{id="physics.analytical-mechanics.symmetric-top"}，角速度一般就绕着角动量转。
- 「刚体的转动方程是$I\dot{\boldsymbol{\omega}}=\boldsymbol{\tau}$，和$m\vb{a}=\vb{F}$一样。」应当是${\boldsymbol{\tau}=\dot{\vb{L}}}$，写成体分量还有$\omega'\times L'$这一项。少了它，就得不出绕中间主轴不稳定。
- 「绕中间主轴转不稳，是空气阻力或者抛的手法造成的。」这是:term[欧拉方程]{id="physics.analytical-mechanics.euler-equations"}本身的性质，方程里没有空气，也没有手。失重的空间站里，飘着的螺母也照样翻，见第 8 题。
- 「绕转动惯量最大和最小的主轴转，一样稳定，用哪个都行。」对严格的刚体是这样。真的卫星不是严格的刚体，差别很大，见第 7 题。
