---
id: physics.analytical-mechanics.inertia-tensor
title: |
  惯性张量与惯量主轴
goal: |
  会计算惯性张量、求出惯量主轴，并用$\vb{L}=I\boldsymbol{\omega}$说明角动量和角速度不一定同向。
prerequisites: [physics.analytical-mechanics.rigid-body-kinematics, math.linear-algebra.spectral-theorem, math.vector-calculus.triple-integrals, physics.newtonian-mechanics.rotational-energy]
minutes: 53
summary: |
  $\vb{L}=I\boldsymbol{\omega}$、$T=\frac12\boldsymbol{\omega}\T I\boldsymbol{\omega}$；角速度沿惯量主轴时，角动量才和它同向。
status: reviewed
---

## 这一节要回答的问题

一根轻杆的两头各装一个小球，两个球一样重。把杆的正中间斜着焊在一根竖直的轴上，让轴匀速转起来。

质心（center of mass）正好在轴上，转速也一直不变。可是除了托住它的重量，轴承（bearing）还得不停地使劲，使劲的方向跟着杆一圈圈地变。转速加倍，这股劲就变成四倍。

转动既没有变快，也没有变慢，这股劲用到哪里去了？

## 讲解

### 惯性张量

定轴转动（fixed-axis rotation）时，角动量（angular momentum）沿转轴的分量是${L_z=I\omega}$，转动动能（rotational kinetic energy）是$\frac12I\omega^2$。转动惯量（moment of inertia）${I=\sum_im_id_i^2}$只和质量相对转轴的分布有关。

刚体（rigid body）绕固定点转动时，:term[角速度]{id="physics.analytical-mechanics.angular-velocity"}（angular velocity）可以指向任何方向。这时一个数$I$就不够用了。

设刚体绕固定点$O$转动，角速度是$\boldsymbol{\omega}$。第$i$个质点的质量是$m_i$，它相对$O$的位置记作

$$
\vb{r}_i=(x_i,y_i,z_i)\T=(x_{i1},x_{i2},x_{i3})\T .
$$

它的速度是${\vb{v}_i=\boldsymbol{\omega}\times\vb{r}_i}$，见[刚体的角速度与欧拉角](lesson:physics.analytical-mechanics.rigid-body-kinematics#thm-angular-velocity)。用恒等式${\vb{a}\times(\vb{b}\times\vb{c})=\vb{b}(\vb{a}\cdot\vb{c})-\vb{c}(\vb{a}\cdot\vb{b})}$，对$O$的角动量是

$$
\vb{L}=\sum_im_i\vb{r}_i\times(\boldsymbol{\omega}\times\vb{r}_i)=\sum_im_i\bigl(r_i^2\boldsymbol{\omega}-(\vb{r}_i\cdot\boldsymbol{\omega})\vb{r}_i\bigr).
$$

它是$\boldsymbol{\omega}$的一次式。写成分量，就是

$$
L_j=\sum_kI_{jk}\omega_k,\qquad I_{jk}=\sum_im_i\bigl(r_i^2\delta_{jk}-x_{ij}x_{ik}\bigr).
$$

这里的$\delta_{jk}$在${j=k}$时为 1，否则为 0。系数$I_{jk}$只和质量分布有关。

::anchor{id="def-inertia-tensor"}
以$I_{jk}=\sum_im_i(r_i^2\delta_{jk}-x_{ij}x_{ik})$为元素的$3\times3$对称矩阵（symmetric matrix）$I$叫作刚体对$O$点的:term[惯性张量]{id="physics.analytical-mechanics.inertia-tensor"}（inertia tensor），于是$\vb{L}=I\boldsymbol{\omega}$。连续分布的刚体把求和换成体积分，$I_{jk}=\iiint\rho\,(r^2\delta_{jk}-x_jx_k)\,\dd V$，$\rho$是密度。对角元如$I_{11}=\sum_im_i(y_i^2+z_i^2)$是对坐标轴的转动惯量；非对角元如$I_{12}=-\sum_im_ix_iy_i$叫作惯量积（product of inertia）。

读法：给它一个角速度，它就给出角动量。两个矢量不一定同向，所以一个数不够，要用一个矩阵。

::anchor{id="thm-rotational-kinetic-energy"}
定理：刚体绕固定点$O$转动，$\vb{L}$、$I$是对$O$的角动量和惯性张量，则动能是$T=\frac12\boldsymbol{\omega}\cdot\vb{L}=\frac12\boldsymbol{\omega}\T I\boldsymbol{\omega}$。

:::proof
**证明**：${T=\frac12\sum_im_i|\boldsymbol{\omega}\times\vb{r}_i|^2}$。三重积（triple product）可以轮换，所以

$$
(\boldsymbol{\omega}\times\vb{r}_i)\cdot(\boldsymbol{\omega}\times\vb{r}_i)=\boldsymbol{\omega}\cdot\bigl(\vb{r}_i\times(\boldsymbol{\omega}\times\vb{r}_i)\bigr) .
$$

乘上$\frac12m_i$，再对$i$求和，右边的和正是$\frac12\boldsymbol{\omega}\cdot\vb{L}$。
:::

读法：质点的动能是动量和速度的点积的一半，刚体的动能是角动量和角速度的点积的一半。

为什么这样定义惯性张量：同一个$I$，既把角速度变成角动量，又给出动能。它只和质量分布有关，和此刻转得多快、绕哪个方向转都没有关系。

它也包括了定轴转动。设刚体绕单位矢量$\vb{n}$方向的轴转动，${\boldsymbol{\omega}=\omega\vb{n}}$，则${T=\frac12(\vb{n}\T I\vb{n})\omega^2}$。和$\frac12I\omega^2$对比，$\vb{n}\T I\vb{n}$就是对这根轴的转动惯量。直接展开也是这样：

$$
\vb{n}\T I\vb{n}=\sum_im_i\bigl(r_i^2-(\vb{n}\cdot\vb{r}_i)^2\bigr)=\sum_im_id_i^2 ,
$$

$d_i$是第$i$个质点到这根轴的距离。

绕$z$轴转时，${L_z=I_{33}\omega}$，和定轴转动一致。可是$\vb{L}$还有分量$I_{13}\omega$和$I_{23}\omega$。这两个惯量积只要有一个不为零，角动量就不沿转轴。

边界情况：所有质点都在过$O$的一条直线上时，绕这条直线的转动惯量是零，理想的细杆就是这样。这时$I$只是半正定（positive semidefinite）的。其他情况下，对任何单位矢量$\vb{n}$都有${\vb{n}\T I\vb{n}>0}$，$I$是:term[正定]{id="math.linear-algebra.positive-definite"}（positive definite）的。

### 换一组坐标轴

$I$的元素和坐标轴的选取有关。换一组右手正交规范基（orthonormal basis），把新的基矢量排成:term[转动矩阵]{id="physics.analytical-mechanics.rotation-matrix"}（rotation matrix）$Q$的各列。角速度、角动量的分量就变成$Q\T\boldsymbol{\omega}$和$Q\T\vb{L}$，满足

$$
Q\T\vb{L}=(Q\T IQ)(Q\T\boldsymbol{\omega}) .
$$

所以新的元素是$Q\T IQ$。按这种方式变换的量，是二阶张量（tensor），「:term[惯性张量]{id="physics.analytical-mechanics.inertia-tensor"}」的名字由此而来。

体坐标轴（body axes）下，各质点的坐标不随时间变，惯性张量是常数矩阵，记作$I'$。空间坐标轴（space axes）下，它是${I=RI'R\T}$，$R$是刚体此刻的转动矩阵。刚体在转，这个矩阵一般也跟着变。

所以讲刚体的转动时，通常在体坐标轴下写$\vb{L}$和$T$。

### 惯量主轴

$I$是实对称矩阵（real symmetric matrix）。由[谱定理](lesson:math.linear-algebra.spectral-theorem#thm-spectral)（spectral theorem），有一组正交规范的特征向量（eigenvector）$\vb{u}_1,\vb{u}_2,\vb{u}_3$，满足${I\vb{u}_k=I_k\vb{u}_k}$。必要时把其中一个反向，可以让它们构成右手系（right-handed system）。

::anchor{id="def-principal-axes"}
过$O$、沿惯性张量的三个正交规范的特征向量$\vb{u}_1,\vb{u}_2,\vb{u}_3$的三根轴，叫作刚体对$O$点的:term[惯量主轴]{id="physics.analytical-mechanics.principal-axes"}（principal axes of inertia），简称主轴。对应的特征值（eigenvalue）$I_1,I_2,I_3$叫作主转动惯量（principal moments of inertia）。

读法：绕主轴转动时，角动量和角速度在一条直线上。

取惯量主轴为体坐标轴，:term[惯性张量]{id="physics.analytical-mechanics.inertia-tensor"}就是对角矩阵（diagonal matrix）$\operatorname{diag}(I_1,I_2,I_3)$。用$\omega'_k$记:term[角速度]{id="physics.analytical-mechanics.angular-velocity"}的体分量，

$$
\begin{aligned}
\vb{L}&=I_1\omega'_1\vb{e}'_1+I_2\omega'_2\vb{e}'_2+I_3\omega'_3\vb{e}'_3,\\
T&=\frac12\bigl(I_1(\omega'_1)^2+I_2(\omega'_2)^2+I_3(\omega'_3)^2\bigr).
\end{aligned}
$$

为什么这样定义：在主轴坐标下，三个方向互不干扰。角速度沿第$k$根主轴时，${\vb{L}=I_k\boldsymbol{\omega}}$。反过来，三个主转动惯量互不相等时，角速度不沿主轴，$\vb{L}$就和$\boldsymbol{\omega}$不平行。

转动惯量的最大值和最小值也在主轴上。设$n_k$是单位矢量$\vb{n}$在主轴上的分量，

$$
\vb{n}\T I\vb{n}=I_1n_1^2+I_2n_2^2+I_3n_3^2 .
$$

过$O$的轴里，转动惯量最大的是最大的$I_k$那根主轴，最小的是最小的$I_k$那根。剩下的一根夹在中间，一般既不是最大，也不是最小。

边界情况：

- 有两个主转动惯量相等时，主轴就不唯一。例如${I_1=I_2}$时，$1'2'$平面里任何方向都是主轴。
- 均匀的球和立方体，对中心的三个主转动惯量都相等，每个方向都是主轴（例 1）。

::anchor{id="thm-symmetry-plane"}
定理：若刚体的质量分布关于过$O$的某个平面镜面对称（mirror symmetric），这个平面的法线就是刚体对$O$点的一根惯量主轴。

:::proof
**证明**：取这个平面为${z=0}$。镜面对称是说，把每个质点从$(x,y,z)$换到$(x,y,-z)$，质量分布不变。

所以$\sum_im_ix_iz_i$和$\sum_im_iy_iz_i$里的项成对抵消，平面上的质点贡献是零。于是${I_{13}=I_{23}=0}$，也就是${I\vb{e}_3=I_{33}\vb{e}_3}$。
:::

读法：左右对称的东西，垂直于对称面的那根轴就是主轴。飞机左右对称，过质心、横着指向两翼的那根轴，就是它对质心的一根主轴。

取整数${n\ge2}$。绕一根轴转$\frac{2\pi}{n}$，质量分布不变，这根轴就叫刚体的$n$次对称轴（$n$-fold symmetry axis）。${n\ge3}$时，它是主轴，另外两个主转动惯量相等，证明见第 6 题。

### 平行轴定理

::anchor{id="thm-parallel-axis"}
定理：设刚体的总质量是$M$，质心$C$相对$O$的位置是$\vb{d}$，$I^C$是刚体对$C$点的:term[惯性张量]{id="physics.analytical-mechanics.inertia-tensor"}，坐标轴的方向和对$O$的相同，那么对$O$的惯性张量是$I^O_{jk}=I^C_{jk}+M\bigl(|\vb{d}|^2\delta_{jk}-d_jd_k\bigr)$。

:::proof
**证明**：记${\vb{r}_i=\vb{d}+\vb{s}_i}$，$\vb{s}_i$是各质点相对质心的位置，所以${\sum_im_i\vb{s}_i=0}$。代进${I_{jk}=\sum_im_i\bigl(r_i^2\delta_{jk}-x_{ij}x_{ik}\bigr)}$，展开时用

$$
r_i^2=|\vb{d}|^2+2\vb{d}\cdot\vb{s}_i+s_i^2 .
$$

交叉项都带着因子$\sum_im_i\vb{s}_i$，等于零。剩下两份，一份是$I^C_{jk}$，另一份是放在质心、质量为$M$的质点对$O$的惯性张量。
:::

读法：先当全部质量都集中在质心，算出一份。再加上刚体对自己质心的那一份。

两边取$\vb{n}\T(\cdot)\vb{n}$，右边的$|\vb{d}|^2-(\vb{n}\cdot\vb{d})^2$是两根平行轴之间距离的平方。得到的正是转动惯量的[平行轴定理](lesson:physics.newtonian-mechanics.rotational-energy#thm-parallel-axis)（parallel axis theorem）。

有了它，只要知道对质心的惯性张量，就能写出对任何点的。

## 几何图像

![倾斜的哑铃。一根杆过竖直转轴上的 O 点，向右上方倾斜，和转轴成 β 角，两端各有一个小球 m。角速度 ω 沿转轴朝上。角动量 L 从 O 指向左上方，和杆垂直，箭头尖画出一个绕转轴的虚线圆。右下方标出力矩 τ，朝纸外](tilted-dumbbell.svg)

两个质量$m$的小球装在长$2a$的轻杆两端。杆的中点$O$在竖直的转轴上，杆和转轴成$\beta$角，整体绕转轴匀速转动（例 2）。

角动量$\vb{L}$垂直于杆，不沿转轴。刚体一转，$\vb{L}$跟着杆一起绕转轴转，箭头尖画出虚线圆。$\vb{L}$一直在变，就一直要有力矩（torque）。图里$\boldsymbol{\omega}$和$\vb{L}$是两种量，箭头的长短不能互相比。

:::anim{component="function-plot"}
range: { x: [0, 3.1416], y: [0, 3] }
functions:
  - expr: "2*cos(x)^2 + 2*c*sin(x)*cos(x) + sin(x)^2"
    label: |
      $\vb{n}\T I\vb{n}$
  - expr: "1.5 + sqrt(0.25 + c^2)"
    label: |
      $I_1$
  - expr: "1.5 - sqrt(0.25 + c^2)"
    label: |
      $I_2$
points:
  - { x: "0.5*atan2(2*c, 1) + pi*(1 - sign(c + 1e-9))/2", y: "1.5 + sqrt(0.25 + c^2)" }
  - { x: "0.5*atan2(2*c, 1) + pi*(1 - sign(c + 1e-9))/2 - (pi/2)*sign(0.5*atan2(2*c, 1) + pi*(1 - sign(c + 1e-9))/2 - pi/2)", y: "1.5 - sqrt(0.25 + c^2)" }
sliders:
  - name: c
    min: -1
    max: 1
    step: 0.05
    default: 0.6
    label: |
      惯量积$I_{12}=c$
:::

设$1'2'$平面是刚体的对称面，$3'$轴就已经是一根:term[主轴]{id="physics.analytical-mechanics.principal-axes"}。:term[惯性张量]{id="physics.analytical-mechanics.inertia-tensor"}里还要看的是${I_{11}=2}$、${I_{22}=1}$和${I_{12}=c}$，单位任取。

在$1'2'$平面里取一根轴，它和$1'$轴的夹角是$x$。曲线是绕它的转动惯量

$$
\vb{n}\T I\vb{n}=I_{11}\cos^2x+2I_{12}\sin x\cos x+I_{22}\sin^2x .
$$

两条水平线是左上角$2\times2$块的两个特征值。曲线的最高点、最低点正好碰到它们。这两处的角度相差$\frac\pi2$，就是$1'2'$平面里的两根主轴。

拖动$c$，主轴的方向跟着转。${c=0}$时，主轴就是$1'$轴和$2'$轴。

## 例题

### 例 1　立方体对顶点和对中心的惯性张量

均匀的立方体，质量是$M$，棱长是$a$。取一个顶点为$O$，从$O$出发的三条棱为坐标轴。

求它对$O$的:term[惯性张量]{id="physics.analytical-mechanics.inertia-tensor"}和:term[惯量主轴]{id="physics.analytical-mechanics.principal-axes"}，再求它对中心的惯性张量。

**为什么想到这么做**：立方体占据${0\le x,y,z\le a}$，可以直接做三重积分。三个坐标地位相同，只要算一个对角元、一个非对角元。体对角线（body diagonal）的方向$(1,1,1)$，在三个坐标轮换下不变，可以猜它是主轴。

**推导**：密度是${\rho=M/a^3}$。两个元素是

$$
\begin{aligned}
I_{11}&=\rho\iiint(y^2+z^2)\,\dd V=\rho\cdot2\cdot a\cdot a\cdot\frac{a^3}{3}=\frac23Ma^2,\\
I_{12}&=-\rho\iiint xy\,\dd V=-\rho\cdot\frac{a^2}{2}\cdot\frac{a^2}{2}\cdot a=-\frac14Ma^2 .
\end{aligned}
$$

所以

$$
I^O=Ma^2\begin{pmatrix}\frac23&-\frac14&-\frac14\\-\frac14&\frac23&-\frac14\\-\frac14&-\frac14&\frac23\end{pmatrix} .
$$

它作用在任何矢量$\vb{v}$上，得

$$
I^O\vb{v}=Ma^2\Bigl(\frac{11}{12}\vb{v}-\frac14(v_1+v_2+v_3)(1,1,1)\T\Bigr).
$$

由此读出特征值：

- ${\vb{v}=(1,1,1)\T}$是特征向量，特征值是${Ma^2\bigl(\frac{11}{12}-\frac34\bigr)=\frac16Ma^2}$。
- 和它垂直的$\vb{v}$满足${v_1+v_2+v_3=0}$，特征值都是$\frac{11}{12}Ma^2$。

所以一根主轴是体对角线，另外两根可以取任意两根和它垂直、彼此也垂直的轴。

绕一条棱转动时，${\boldsymbol{\omega}=\omega\vb{e}_1}$，角动量是${\vb{L}=Ma^2\omega\bigl(\frac23,-\frac14,-\frac14\bigr)\T}$。它不沿这条棱。

再看对中心。质心相对$O$的位置是${\vb{d}=\frac a2(1,1,1)\T}$。所以${|\vb{d}|^2=\frac34a^2}$，${d_jd_k=\frac{a^2}{4}}$。由平行轴定理，$I^C$的对角元和非对角元分别是

$$
\frac23Ma^2-M\Bigl(\frac34-\frac14\Bigr)a^2=\frac16Ma^2,\qquad -\frac14Ma^2+\frac14Ma^2=0 .
$$

所以$I^C$是$\frac16Ma^2$乘单位矩阵（identity matrix）。立方体有棱有角，可是对中心来说，它和球一样：过中心的每根轴都是主轴，转动惯量都是$\frac16Ma^2$。

### 例 2　倾斜的哑铃

两个质量$m$的小球装在长$2a$的轻杆两端，做成一个哑铃（dumbbell）。杆的中点$O$固定，杆和竖直轴成$\beta$角。整体以恒定的:term[角速度]{id="physics.analytical-mechanics.angular-velocity"}${\boldsymbol{\omega}=\omega\vb{e}_3}$绕竖直轴转。求角动量，以及维持这个转动所需的力矩。

**为什么想到这么做**：只有两个质点，:term[惯性张量]{id="physics.analytical-mechanics.inertia-tensor"}直接按定义写。力矩等于$\dot{\vb{L}}$，要先知道$\vb{L}$怎样变。

$\boldsymbol{\omega}$沿转轴不变，转轴又固连在刚体上，所以它的体分量也不变。体坐标轴下的惯性张量是常数，$\vb{L}$的体分量就跟着不变，$\vb{L}$像是画在刚体上的一个箭头。刚体上的箭头以$\boldsymbol{\omega}$转动，所以${\dot{\vb{L}}=\boldsymbol{\omega}\times\vb{L}}$。

**推导**：取此刻杆在$xz$平面里，方向是${\vb{u}=(\sin\beta,0,\cos\beta)\T}$，两个小球在$\pm a\vb{u}$。每个小球的${r^2=a^2}$，${x_jx_k=a^2u_ju_k}$，所以${I_{jk}=2ma^2(\delta_{jk}-u_ju_k)}$，

$$
\vb{L}=2ma^2\bigl(\boldsymbol{\omega}-(\vb{u}\cdot\boldsymbol{\omega})\vb{u}\bigr)=2ma^2\omega\sin\beta\,(-\cos\beta,\,0,\,\sin\beta)\T .
$$

${\vb{L}\cdot\vb{u}=0}$，所以角动量垂直于杆，和转轴成$\frac\pi2-\beta$角。

质心就在$O$，重力对$O$没有力矩。轴承要提供的力矩是

$$
\boldsymbol{\tau}=\dot{\vb{L}}=\boldsymbol{\omega}\times\vb{L}=-2ma^2\omega^2\sin\beta\cos\beta\,\vb{e}_2,\qquad|\boldsymbol{\tau}|=ma^2\omega^2\sin2\beta .
$$

它垂直于杆和转轴所在的平面，随刚体一起转。

${\beta=0}$或$\frac\pi2$时，转轴沿杆或垂直于杆，本身就是:term[主轴]{id="physics.analytical-mechanics.principal-axes"}，力矩为零。${\beta=\frac\pi4}$时力矩最大。

这就回答了开头的问题。转速虽然不变，角动量的方向却一直在变。轴承除了托住重量，使的劲全用来把它不停地转过去。力矩正比于$\omega^2$，所以转速加倍，劲就变成四倍。

## 常见误区

- 「角动量总是和:term[角速度]{id="physics.analytical-mechanics.angular-velocity"}同向。」只有角速度沿:term[惯量主轴]{id="physics.analytical-mechanics.principal-axes"}时才同向。例 2 的哑铃，角动量垂直于杆，和转轴成$\frac\pi2-\beta$角。
- 「:term[惯性张量]{id="physics.analytical-mechanics.inertia-tensor"}是刚体自己的性质，和参考点、坐标轴无关。」它依赖参考点（平行轴定理），元素还依赖坐标轴。参考点定了以后，主转动惯量才和坐标轴无关。
- 「立方体绕体对角线转，和绕过中心、平行于棱的轴转，转动惯量不同。」对中心的惯性张量是$\frac16Ma^2$乘单位矩阵，过中心的每根轴转动惯量都一样（例 1）。
- 「主轴要靠对称性才找得到。」谱定理保证，任何刚体对任何点都有三根互相垂直的主轴。对称性只是帮忙一眼看出它们。
- 「转动动能就是$\frac12I\omega^2$，$I$是一个固定的转动惯量。」一般情况下${T=\frac12\boldsymbol{\omega}\T I\boldsymbol{\omega}}$。它等于对瞬时转轴（instantaneous axis of rotation）的转动惯量乘$\frac12|\boldsymbol{\omega}|^2$，而瞬时转轴一般随时间变。
