---
id: physics.analytical-mechanics.rigid-body-kinematics
title: |
  刚体的角速度与欧拉角
goal: |
  会用转动矩阵和欧拉角描述刚体的取向，并写出它的角速度。
prerequisites: [physics.analytical-mechanics.constraints, physics.newtonian-mechanics.fixed-axis-rotation, math.linear-algebra.orthogonal-matrices]
minutes: 73
summary: |
  刚体的取向用转动矩阵或三个欧拉角描述，角速度矢量由$\dot RR\T$给出。
status: reviewed
---

## 这一节要回答的问题

把一个蛋筒放倒在桌面上，固定住尖端，轻轻一推。它贴着桌面滚动，绕着尖端兜圈子。

蛋筒绕自己的中轴转，同时又绕着过尖端的竖直线转。那么此刻，它到底在绕哪一条直线转？是中轴，是竖直线，还是别的什么线？

连转轴自己都在动，还说得上「:term[角速度]{id="physics.analytical-mechanics.angular-velocity"}」（angular velocity）吗？

## 讲解

### 转动矩阵

刚体（rigid body）上任意两点间的距离不变，这是一组:term[完整约束]{id="physics.analytical-mechanics.holonomic-constraint"}（holonomic constraint）。在刚体上取不共线的三个点，它们定下了刚体的位置。

三个点有九个坐标，其中三个距离保持不变，剩下六个:term[自由度]{id="physics.analytical-mechanics.degrees-of-freedom"}（degrees of freedom）。三个描述某一点的位置，三个描述绕这一点的取向（orientation）。

所有质点都在一条直线上的细杆不算在内。它绕自己转一转，各点都没有动，所以少一个自由度。

这一节只看取向，先选好一个点$O$。陀螺（top）的支点（pivot）固定不动，就取支点。在空中翻滚的书没有固定点，就取质心（center of mass），只看相对质心的转动。

::anchor{id="def-body-axes"}
在空间里取一组固定的右手正交规范基（orthonormal basis）$\vb{e}_1,\vb{e}_2,\vb{e}_3$，原点在$O$，叫作空间坐标轴（space axes），也记作$x,y,z$轴。在刚体上固连一组右手正交规范基$\vb{e}'_1,\vb{e}'_2,\vb{e}'_3$，原点也在$O$，叫作体坐标轴（body axes），也记作$1',2',3'$轴。

读法：空间坐标轴钉在房间里，体坐标轴画在刚体上，跟着它转。以下把$z$轴当作竖直的，$xy$平面就是水平面。

令${R_{jk}=\vb{e}_j\cdot\vb{e}'_k}$。矩阵$R$的第$k$列，就是$\vb{e}'_k$在空间坐标轴下的分量。所以$R$记下的是：画在刚体上的三根轴，现在各指向房间的哪里。

刚体上一点相对$O$的位置矢量写成${\vb{r}=\sum_k\rho_k\vb{e}'_k}$。${\rho=(\rho_1,\rho_2,\rho_3)\T}$叫作体分量，不随时间变。以下$\vb{r}$这样的矢量，也指它在空间坐标轴下的分量列，于是${\vb{r}=R\rho}$。

::anchor{id="def-rotation-matrix"}
满足$R\T R=I$、$\det R=1$的$3\times3$实矩阵叫作:term[转动矩阵]{id="physics.analytical-mechanics.rotation-matrix"}（rotation matrix）。

上面的$R$就是转动矩阵。它的三列是正交规范的，所以${R\T R=I}$。两组基都是右手系（right-handed system），所以${\det R=\vb{e}'_1\cdot(\vb{e}'_2\times\vb{e}'_3)=1}$。

反过来，任何转动矩阵的三列都是一组右手正交规范基，可以拿来当体坐标轴。所以刚体绕$O$的每个取向，恰好对应一个转动矩阵。

为什么这样定义，两个条件各管一件事：

- ${R\T R=I}$说明$R$是正交矩阵（orthogonal matrix），它保持点积（dot product）。所以刚体上两点间的距离、两条线的夹角都不变。
- ${\det R=1}$排除了镜像。把每个矢量反向的$-I$也是正交矩阵，行列式（determinant）却是$-1$。它把右手变成左手，刚体转不过去。

刚体从${R=I}$出发连续运动时，$\det R$也连续变化。它又只能取$\pm1$，所以始终等于 1。

再数一遍自由度。$R$有九个元素。$R\T R$是对称矩阵（symmetric matrix），所以${R\T R=I}$只有上三角部分的六个方程是独立的。剩下三个自由度，和前面数的一样。

例如，绕$z$轴、绕$x$轴按右手方向转$\alpha$角，转动矩阵分别是

$$
R_z(\alpha)=\begin{pmatrix}\cos\alpha&-\sin\alpha&0\\\sin\alpha&\cos\alpha&0\\0&0&1\end{pmatrix},\qquad R_x(\alpha)=\begin{pmatrix}1&0&0\\0&\cos\alpha&-\sin\alpha\\0&\sin\alpha&\cos\alpha\end{pmatrix}.
$$

### 角速度

刚体转动时，$R$随时间变，设它可导。刚体上一点的$\rho$不变，又有${\rho=R\T\vb{r}}$，所以它的速度是

$$
\dot{\vb{r}}=\dot R\rho=\dot RR\T\vb{r} .
$$

记${\Omega=\dot RR\T}$。对${RR\T=I}$求导，得${\dot RR\T+R\dot R\T=0}$，也就是${\Omega\T=-\Omega}$。这样的$\Omega$叫反对称矩阵（antisymmetric matrix），只有三个独立的元素，可以写成

$$
\Omega=\begin{pmatrix}0&-\omega_3&\omega_2\\\omega_3&0&-\omega_1\\-\omega_2&\omega_1&0\end{pmatrix}.
$$

令${\boldsymbol{\omega}=(\omega_1,\omega_2,\omega_3)\T}$。直接乘出来可以验证，对任何矢量$\vb{r}$，都有${\Omega\vb{r}=\boldsymbol{\omega}\times\vb{r}}$。

::anchor{id="thm-angular-velocity"}
定理：刚体绕固定点$O$转动，$R(t)$可导，则每个时刻都有唯一的矢量$\boldsymbol{\omega}$，使固连在刚体上的每一点的速度都是$\vb{v}=\boldsymbol{\omega}\times\vb{r}$，$\vb{r}$是从$O$到这一点的矢量。

:::proof
**证明**：存在性就是上面的计算。

再看唯一。设$\tilde{\boldsymbol{\omega}}$也满足要求。取$\vb{r}$为$\vb{e}'_1$和$\vb{e}'_2$，两种算法给出同样的速度，所以

$$
(\boldsymbol{\omega}-\tilde{\boldsymbol{\omega}})\times\vb{e}'_1=(\boldsymbol{\omega}-\tilde{\boldsymbol{\omega}})\times\vb{e}'_2=\vb{0} .
$$

一个矢量和两个不共线的矢量都平行，只能是零。所以${\tilde{\boldsymbol{\omega}}=\boldsymbol{\omega}}$。
:::

读法：刚体上各点的速度各不相同，一个矢量$\boldsymbol{\omega}$就全都定下来了。

::anchor{id="def-angular-velocity"}
定理里的$\boldsymbol{\omega}$叫作刚体的:term[角速度矢量]{id="physics.analytical-mechanics.angular-velocity"}（angular velocity vector），常简称角速度。$\boldsymbol{\omega}\ne\vb{0}$时，过$O$、沿$\boldsymbol{\omega}$方向的直线上，各点此刻的速度都是零，这条直线叫作瞬时转轴（instantaneous axis of rotation）。

读法：别的点此刻都在绕瞬时转轴转。速度的大小，是$|\boldsymbol{\omega}|$乘这一点到瞬时转轴的距离。

为什么这样定义：它包括了定轴转动（fixed-axis rotation）。绕$z$轴转时${R=R_z(\theta(t))}$，乘出来

$$
\Omega=\dot\theta\begin{pmatrix}0&-1&0\\1&0&0\\0&0&0\end{pmatrix},\qquad \boldsymbol{\omega}=\dot\theta\,\vb{e}_3 .
$$

这正是定轴转动里沿转轴、由$\dot\theta$给出的角速度。

一般情况下，$\boldsymbol{\omega}$的方向随时间变，瞬时转轴也跟着变。刚体在一段时间里，并不绕一根固定的轴转。

边界情况有两种：

- ${\boldsymbol{\omega}=\vb{0}}$时，刚体此刻不转，谈不上瞬时转轴。
- 定轴转动时，把转角乘上转轴的方向，得到一个矢量，它的导数就是$\boldsymbol{\omega}$。转轴在动时，有没有一个由取向决定的「角度矢量」，它的导数总是$\boldsymbol{\omega}$？有限的转动要讲先后次序，这件事没有那么简单，见第 7 题。

### 角速度的组合

要从具体的坐标算出:term[角速度]{id="physics.analytical-mechanics.angular-velocity"}，常把一次转动拆成几次来做。先准备一个性质：:term[转动矩阵]{id="physics.analytical-mechanics.rotation-matrix"}保持叉积（cross product），也就是对任何矢量$\vb{a}$、$\vb{b}$，都有${R\vb{a}\times R\vb{b}=R(\vb{a}\times\vb{b})}$。

:::proof
**证明**：三重积（triple product）等于行列式。记$(\vb{a},\vb{b},\vb{c})$为以这三个矢量为列的矩阵。对任何矢量$\vb{c}$，

$$
\begin{aligned}
(R\vb{a}\times R\vb{b})\cdot R\vb{c}&=\det\bigl(R(\vb{a},\vb{b},\vb{c})\bigr)=\det R\,\det(\vb{a},\vb{b},\vb{c})\\
&=(\vb{a}\times\vb{b})\cdot\vb{c}=R(\vb{a}\times\vb{b})\cdot R\vb{c} .
\end{aligned}
$$

最后一步用了$R$保持点积。$R\vb{c}$可以是任何矢量，所以两边点乘它的那两个矢量相等。
:::

读法：先转再叉乘，和先叉乘再转，结果一样。

::anchor{id="thm-angular-velocity-addition"}
定理（角速度的组合）：设$R(t)=R_1(t)R_2(t)$，$R_1$、$R_2$都是可导的转动矩阵，由$\dot R_1R_1\T$、$\dot R_2R_2\T$定出的角速度分别是$\boldsymbol{\omega}_1$、$\boldsymbol{\omega}_2$，那么$R$的角速度是$\boldsymbol{\omega}=\boldsymbol{\omega}_1+R_1\boldsymbol{\omega}_2$。

:::proof
**证明**：用乘积的求导法则，

$$
\dot RR\T=(\dot R_1R_2+R_1\dot R_2)R_2\T R_1\T=\dot R_1R_1\T+R_1(\dot R_2R_2\T)R_1\T .
$$

右边第二项作用在$\vb{r}$上。因为转动矩阵保持叉积，

$$
R_1\bigl(\boldsymbol{\omega}_2\times R_1\T\vb{r}\bigr)=R_1\boldsymbol{\omega}_2\times\vb{r} .
$$

所以${\dot RR\T\vb{r}=(\boldsymbol{\omega}_1+R_1\boldsymbol{\omega}_2)\times\vb{r}}$。
:::

读法：角速度可以相加。只是第二个转动是跟着第一个一起转的，$\boldsymbol{\omega}_2$要先用$R_1$转过来，再加。

$\boldsymbol{\omega}$在体坐标轴上的分量也常用，记作${\omega'=R\T\boldsymbol{\omega}}$，即${\boldsymbol{\omega}=\sum_k\omega'_k\vb{e}'_k}$。它对应的反对称矩阵是$R\T\dot R$：

$$
R\T\dot R\rho=R\T(\boldsymbol{\omega}\times R\rho)=R\T\boldsymbol{\omega}\times\rho=\omega'\times\rho .
$$

这里$R\T$也是转动矩阵，同样保持叉积。讲刚体的动力学时，许多量在体坐标轴下写最简单，用的正是$\omega'$。

### 欧拉角

:term[转动矩阵]{id="physics.analytical-mechanics.rotation-matrix"}有九个元素，却只有三个:term[自由度]{id="physics.analytical-mechanics.degrees-of-freedom"}。要给取向配上:term[广义坐标]{id="physics.analytical-mechanics.generalized-coordinates"}（generalized coordinates），需要三个独立的参数。最常用的是下面这组角，这里用的是物理书里常见的$z$-$x$-$z$约定。

::anchor{id="def-euler-angles"}
把转动矩阵写成$R=R_z(\varphi)R_x(\theta)R_z(\psi)$，$0\le\varphi<2\pi$，$0\le\theta\le\pi$，$0\le\psi<2\pi$，这三个角叫作:term[欧拉角]{id="physics.analytical-mechanics.euler-angles"}（Euler angles）。单位矢量$\vb{e}_N=R_z(\varphi)\vb{e}_1$所在的直线叫作节线（line of nodes）。

要看出三个角各是什么，先准备两条规则。

- 把刚体整个转一个$Q$，每根体坐标轴$\vb{e}'_k$都变成$Q\vb{e}'_k$。所以取向从$R$变成$QR$。
- 记$R_{\vb{n}}(\alpha)$为绕单位矢量$\vb{n}$按右手方向转$\alpha$角的转动矩阵。绕$R_1\vb{n}$转$\alpha$角的，就是$R_1R_{\vb{n}}(\alpha)R_1\T$。它不动$R_1\vb{n}$，在垂直于$R_1\vb{n}$的平面里转$\alpha$角。

设刚体原来和空间坐标轴重合，依次转三次：

1. 绕$z$轴转$\varphi$。取向是$R_z(\varphi)$，$1'$轴转到节线上。
2. 绕$1'$轴，也就是节线，转$\theta$。取向变成${\bigl(R_z(\varphi)R_x(\theta)R_z(\varphi)\T\bigr)R_z(\varphi)=R_z(\varphi)R_x(\theta)}$。$3'$轴从$z$轴倾斜$\theta$角。
3. 绕新的$3'$轴转$\psi$。同理，取向变成$R_z(\varphi)R_x(\theta)R_z(\psi)$，就是$R$。

所以三个角的几何意义是：

- $\varphi$是$xy$平面里从$x$轴到节线的角。
- $\theta$是$z$轴和$3'$轴的夹角。
- $\psi$是$1'2'$平面里从节线到$1'$轴的角。

节线同时垂直于$z$轴和$3'$轴。${0<\theta<\pi}$时，它就是$xy$平面和$1'2'$平面的交线。

::anchor{id="thm-euler-angles"}
定理：每个转动矩阵都能写成$R_z(\varphi)R_x(\theta)R_z(\psi)$。$0<\theta<\pi$时三个角是唯一的；$\theta=0$时只有$\varphi+\psi$确定，$\theta=\pi$时只有$\varphi-\psi$确定，都不计$2\pi$的整数倍。

:::proof
**证明**：先设$3'$轴不沿$z$轴，即${\vb{e}'_3\ne\pm\vb{e}_3}$。这时$\vb{e}_3\times\vb{e}'_3$不是零，取沿着它的单位矢量当$\vb{e}_N$。再照几何意义取三个角，转向都按右手法则（right-hand rule）：

- $\theta$是$\vb{e}_3$和$\vb{e}'_3$的夹角，既不是零，也不是平角。
- $\varphi$是在水平面里，从$\vb{e}_1$转到$\vb{e}_N$的角。
- $\psi$是从$\vb{e}_N$转到$\vb{e}'_1$的角。这两个矢量都垂直于$\vb{e}'_3$。

记${R'=R_z(\varphi)R_x(\theta)R_z(\psi)}$，来看它的三列。$\vb{e}_N$是沿$\vb{e}_3\times\vb{e}'_3$取的。所以第二次转动，也就是绕它转$\theta$，恰好把$\vb{e}_3$转到$\vb{e}'_3$。第三次绕$\vb{e}'_3$转，不再动它，并把$\vb{e}_N$转到$\vb{e}'_1$。

所以$R'$的第三列是$\vb{e}'_3$，第一列是$\vb{e}'_1$。第二列是${\vb{e}'_3\times\vb{e}'_1=\vb{e}'_2}$。三列都和$R$相同，${R'=R}$。

再看唯一。$\theta$是夹角，只有一个值。节线要同时垂直于$z$轴和$3'$轴，只能沿$\pm\vb{e}_N$。

取$-\vb{e}_N$时，绕它要转$-\theta$才到$\vb{e}'_3$，不在规定的范围里。所以节线的指向定了，$\varphi$、$\psi$也就定了。

剩下$3'$轴沿$z$轴的两种情形。

${\vb{e}'_3=\vb{e}_3}$时，$R$的第三列是$(0,0,1)\T$。正交矩阵的行也是单位向量，所以第三行也是$(0,0,1)$。左上角是行列式为 1 的二阶正交矩阵，于是${R=R_z(\beta)}$。取${\theta=0}$，只要${\varphi+\psi=\beta}$就行，因为${R_z(\varphi)R_z(\psi)=R_z(\varphi+\psi)}$。

${\vb{e}'_3=-\vb{e}_3}$时，$RR_x(\pi)$的第三列是$\vb{e}_3$。由刚才的论证，它等于某个$R_z(\beta)$，所以${R=R_z(\beta)R_x(\pi)}$。又因为${R_x(\pi)R_z(\psi)=R_z(-\psi)R_x(\pi)}$，

$$
R_z(\varphi)R_x(\pi)R_z(\psi)=R_z(\varphi-\psi)R_x(\pi) .
$$

只要${\varphi-\psi=\beta}$就行。
:::

读法：$3'$轴只要不正好竖直，一个取向就对应一组角。

为什么这样定义：每次只绕一根轴转，三次正好对应三个自由度。三个角也正好是描述陀螺最自然的三个量。拿陀螺的轴当$3'$轴，$\varphi$管它朝哪个方位，$\theta$管它倾斜多少。$\psi$管陀螺绕这根轴自转。

边界情况：${\theta=0}$或$\pi$时，节线不确定，三个角不再一一对应于取向。这就像极坐标（polar coordinates）里，原点处的极角没有意义。

### 用欧拉角写角速度

绕固定的轴$\vb{e}_3$、$\vb{e}_1$转动时，:term[角速度]{id="physics.analytical-mechanics.angular-velocity"}就是转角的导数乘这根轴。把$R$看成$R_z(\varphi)$乘$R_x(\theta)R_z(\psi)$，用两次组合公式：

$$
\boldsymbol{\omega}=\dot\varphi\,\vb{e}_3+R_z(\varphi)\bigl(\dot\theta\,\vb{e}_1+R_x(\theta)\,\dot\psi\,\vb{e}_3\bigr) .
$$

$R_z(\varphi)\vb{e}_1$就是$\vb{e}_N$。$R_z(\psi)$不动$\vb{e}_3$，所以${R_z(\varphi)R_x(\theta)\vb{e}_3=R\vb{e}_3=\vb{e}'_3}$。于是

$$
\boldsymbol{\omega}=\dot\varphi\,\vb{e}_3+\dot\theta\,\vb{e}_N+\dot\psi\,\vb{e}'_3 .
$$

读法：三项分别是绕$z$轴、绕节线、绕$3'$轴的转动，合起来就是整个转动。

再求体坐标轴下的分量，要把三根轴都用$R\T$变过去。$R\T\vb{e}_3$就是$R$的第三行，写成列：

$$
\begin{aligned}
R\T\vb{e}_3&=(\sin\theta\sin\psi,\ \sin\theta\cos\psi,\ \cos\theta)\T ,\\
R\T\vb{e}_N&=R_z(-\psi)R_x(-\theta)\vb{e}_1=(\cos\psi,\ -\sin\psi,\ 0)\T ,\\
R\T\vb{e}'_3&=\vb{e}_3 .
\end{aligned}
$$

由此得到

$$
\begin{aligned}
\omega'_1&=\dot\varphi\sin\theta\sin\psi+\dot\theta\cos\psi,\\
\omega'_2&=\dot\varphi\sin\theta\cos\psi-\dot\theta\sin\psi,\\
\omega'_3&=\dot\varphi\cos\theta+\dot\psi .
\end{aligned}
$$

节线和另外两根轴都垂直，而${\vb{e}_3\cdot\vb{e}'_3=\cos\theta}$。所以

$$
|\boldsymbol{\omega}|^2=\dot\varphi^2+\dot\theta^2+\dot\psi^2+2\dot\varphi\dot\psi\cos\theta .
$$

三根轴一般不两两垂直。所以三个角的变化率，一般不是$\boldsymbol{\omega}$在哪组正交坐标轴下的分量。

::anchor{id="def-gimbal-lock"}
使坐标不再一一对应于取向的点，叫作这组坐标的奇点（singularity），例如:term[欧拉角]{id="physics.analytical-mechanics.euler-angles"}的$\theta=0$和$\theta=\pi$。用三个框架依次实现这三次转动的万向支架（gimbal），到了奇点会失去一个转动方向，这种现象叫作万向节锁（gimbal lock）。

失去的是哪个方向？${\theta=0}$时${\vb{e}'_3=\vb{e}_3}$，角速度成了

$$
\boldsymbol{\omega}=(\dot\varphi+\dot\psi)\,\vb{e}_3+\dot\theta\,\vb{e}_N .
$$

它只能落在$\vb{e}_3$、$\vb{e}_N$张成的平面里。还有一根轴，在水平面里和此刻的节线垂直。绕它的转动，三个角的变化率取多大的有限值，都表示不出来。

读法：第一根轴和第三根轴重合了，三个框架只剩两个方向可转。

这是欧拉角这组坐标的毛病，不是运动本身有什么特别。经纬度在南北极也有这个毛病，那里的地面和别处并没有两样。

边界情况：欧拉角的奇点只有${\theta=0}$和${\theta=\pi}$两处。换一组欧拉角，比如倾斜改从$x$轴量起，原来的奇点就成了普通的点。能不能把奇点都换掉，见第 8 题。

## 几何图像

![z-x-z 欧拉角。灰色虚线是空间坐标轴 x、y、z，蓝色实线是体坐标轴 1′、2′、3′，绿色虚线是节线 N。灰色虚线圆在 xy 平面里，蓝色虚线圆在 1′2′ 平面里，两个圆交在节线上。三段带箭头的弧标出 φ、θ、ψ](euler-angles.svg)

灰色虚线是空间坐标轴，蓝色实线是体坐标轴，绿色虚线是节线。两个虚线圆，一个在$xy$平面里，一个在刚体的$1'2'$平面里。它们的交线就是节线。

三段弧标出三个:term[欧拉角]{id="physics.analytical-mechanics.euler-angles"}，箭头是转动的方向：

- $\varphi$在$xy$平面里，从$x$轴量到节线。
- $\theta$从$z$轴量到$3'$轴。
- $\psi$在$1'2'$平面里，从节线量到$1'$轴。

$\theta$变小时，两个圆越来越贴近。${\theta=0}$时它们重合，交线不再确定，这就是欧拉角的奇点。

## 例题

### 例 1　规则进动的角速度

斜着飞转的陀螺，轴常常绕竖直线慢慢画圈。把它理想化。设:term[欧拉角]{id="physics.analytical-mechanics.euler-angles"}${\theta=\beta}$不变，${0<\beta<\pi}$。再设${\dot\varphi=\Omega}$、${\dot\psi=s}$都是不为零的常数。

这样的运动叫作规则进动（regular precession）。$3'$轴以固定的倾角绕$z$轴匀速转，刚体同时绕$3'$轴匀速自转。

求$\boldsymbol{\omega}$在空间坐标轴和体坐标轴下的分量。它在空间里、在刚体里，各怎样运动？

**为什么想到这么做**：欧拉角的变化率已经给出，直接代进${\boldsymbol{\omega}=\dot\varphi\,\vb{e}_3+\dot\theta\,\vb{e}_N+\dot\psi\,\vb{e}'_3}$。求空间分量，要用$\vb{e}'_3$的空间分量，也就是$R$的第三列。体分量直接用讲解里的公式。

**推导**：${\dot\theta=0}$，所以${\boldsymbol{\omega}=\Omega\,\vb{e}_3+s\,\vb{e}'_3}$。乘出来，$R$的第三列是

$$
\vb{e}'_3=(\sin\varphi\sin\beta,\ -\cos\varphi\sin\beta,\ \cos\beta)\T .
$$

于是空间分量是

$$
\boldsymbol{\omega}=\bigl(s\sin\beta\sin\varphi,\ -s\sin\beta\cos\varphi,\ \Omega+s\cos\beta\bigr)\T,\qquad \varphi=\Omega t+\varphi_0 ,
$$

体分量是

$$
\omega'=\bigl(\Omega\sin\beta\sin\psi,\ \Omega\sin\beta\cos\psi,\ \Omega\cos\beta+s\bigr)\T,\qquad \psi=st+\psi_0 .
$$

大小${|\boldsymbol{\omega}|=\sqrt{\Omega^2+s^2+2\Omega s\cos\beta}}$不变，方向在变：

- 在空间里，$\boldsymbol{\omega}$的$z$分量不变。水平部分长$|s|\sin\beta$，以:term[角速度]{id="physics.analytical-mechanics.angular-velocity"}$\Omega$绕$z$轴转。$\boldsymbol{\omega}$扫出一个绕$z$轴的圆锥，叫作空间锥（space cone）。
- 在刚体里，$\omega'_3$不变。垂直于$3'$轴的部分长$|\Omega|\sin\beta$，以角速度$-s$绕这根轴转。$\omega'$扫出一个绕$3'$轴的圆锥，叫作本体锥（body cone）。

所以瞬时转轴既不停在空间里，也不停在刚体里。它既不沿竖直线，也不沿陀螺的轴。

边界情况：${\Omega+s\cos\beta=0}$时，$\boldsymbol{\omega}$总是水平的，空间锥摊平成一个水平面。下一个例子就是这样。${\Omega\cos\beta+s=0}$时，本体锥也摊平，成为垂直于$3'$轴的平面。

### 例 2　在桌面上纯滚动的圆锥

现在回到开头的蛋筒，把它当作半顶角（half-apex angle）为$\alpha$的正圆锥。顶点固定在水平桌面上的$O$点，侧面贴着桌面纯滚动（rolling without slipping）。

圆锥和桌面相接的那条直线叫接触线（line of contact）。它以:term[角速度]{id="physics.analytical-mechanics.angular-velocity"}$\Omega$绕过$O$的竖直线转动。求圆锥的角速度$\boldsymbol{\omega}$，以及它绕自身对称轴（symmetry axis）自转的$\dot\psi$。

**为什么想到这么做**：把$3'$轴取在圆锥的对称轴上。它和竖直方向的夹角不变，方位角随接触线一起匀速改变。这正是例 1 的规则进动，只是$s$未知。

纯滚动时，接触线上各点此刻的速度为零，见[约束与广义坐标](lesson:physics.analytical-mechanics.constraints)。所以接触线就是瞬时转轴，$\boldsymbol{\omega}$沿接触线。这个条件定出$s$。

**推导**：对称轴高出桌面$\alpha$角，所以${\theta=\frac\pi2-\alpha}$不变。方位角的变化率是${\dot\varphi=\Omega}$。由例 1，${\omega_z=\Omega+s\cos\theta=\Omega+s\sin\alpha}$。接触线是水平的，${\omega_z=0}$，所以

$$
\dot\psi=s=-\frac{\Omega}{\sin\alpha} .
$$

再求大小：

$$
|\boldsymbol{\omega}|^2=\Omega^2+s^2+2\Omega s\cos\theta=\Omega^2+\frac{\Omega^2}{\sin^2\alpha}-2\Omega^2=\Omega^2\cot^2\alpha ,
$$

所以${|\boldsymbol{\omega}|=|\Omega|\cot\alpha}$。

检验方向。由例 1，$\boldsymbol{\omega}$的水平部分是$s\cos\alpha\,(\sin\varphi,-\cos\varphi,0)\T$。接触线是对称轴的水平投影，正沿$(\sin\varphi,-\cos\varphi,0)\T$。两者确实在一条直线上。

这就回答了开头的问题。此刻蛋筒绕的既不是中轴，也不是竖直线，而是它贴着桌面的那条线。绕中轴、绕竖直线的两个转动，合起来正好是绕这条线的一个转动。

兜圈的快慢相同时，蛋筒越尖，绕中轴转得越快。半顶角是$30^\circ$时，${|\dot\psi|=2|\Omega|}$。这样兜一圈，侧面上每条母线（generatrix）都碰桌面两次。

## 常见误区

- 「$\dot\varphi$、$\dot\theta$、$\dot\psi$就是:term[角速度]{id="physics.analytical-mechanics.angular-velocity"}的三个分量。」它们是把$\boldsymbol{\omega}$沿$z$轴、节线、$3'$轴分解的系数，这三个方向一般不两两垂直。体坐标轴下的分量要用讲解里的公式算，$|\boldsymbol{\omega}|^2$还有交叉项$2\dot\varphi\dot\psi\cos\theta$。
- 「角速度是矢量，所以有限的转角也能当矢量相加。」有限的转动一般不能交换次序，两次转动的结果和先后有关。能相加的是角速度，而且要按组合公式$\boldsymbol{\omega}_1+R_1\boldsymbol{\omega}_2$加。
- 「正交矩阵都能描述刚体的取向。」行列式为$-1$的正交矩阵含有镜像，刚体不可能连续地转过去。:term[转动矩阵]{id="physics.analytical-mechanics.rotation-matrix"}还要求${\det R=1}$。
- 「瞬时转轴上的点一直不动。」固定点$O$是一直不动的。别的点一般只是此刻速度为零，$\boldsymbol{\omega}$的方向一般随时间变。例 2 里接触线在桌面上一直转，刚体上落在接触线上的点，除了$O$也一批换一批。
