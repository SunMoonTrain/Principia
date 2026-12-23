---
id: math.vector-calculus.curvilinear-coordinates
title: |
  柱坐标与球坐标下的梯度、散度和旋度
goal: |
  会在柱坐标和球坐标下计算梯度、散度、旋度和拉普拉斯算子。
prerequisites: [math.vector-calculus.divergence-theorem, math.vector-calculus.vector-identities, math.vector-calculus.stokes-theorem]
minutes: 35
summary: |
  按尺度因子把坐标的变化换成长度，再用通量和环量推出各个公式。
status: reviewed
---

## 这一节要回答的问题

散场了，广场中心的人群往四面走。每个人都背对中心笔直往外，快慢都一样，每秒$1$米。没有谁追上前面的人，也没有谁落下。人群会越走越稀吗？

把速度写成「沿半径的分量是$1$，别的分量是$0$」。分量处处是常数，求导全是零。可一小群人占的地方变不变大，看的正是速度场的:term[散度]{id="math.vector-calculus.divergence"}（divergence）。它到底是不是零？

点电荷的电场只和到中心的距离有关，绕长直导线的磁场只和到导线的距离有关。这样的场，用:term[球坐标]{id="math.vector-calculus.spherical-coordinates"}（spherical coordinates）、:term[柱坐标]{id="math.vector-calculus.cylindrical-coordinates"}（cylindrical coordinates）写最简单。:term[梯度]{id="math.vector-calculus.gradient"}（gradient）、散度、:term[旋度]{id="math.vector-calculus.curl"}（curl）的公式原来都用$x$、$y$、$z$写，换了坐标会变成什么样？

## 讲解

### 正交曲线坐标和单位向量

::anchor{id="def-orthogonal-coordinates"}
在:term[柱坐标]{id="math.vector-calculus.cylindrical-coordinates"}$(s,\varphi,z)$或:term[球坐标]{id="math.vector-calculus.spherical-coordinates"}$(r,\theta,\varphi)$里，让一个坐标稍稍增加、另两个不动，点就沿一个方向移动。在$z$轴以外的每一点，这三个方向两两垂直。这样的坐标叫作正交曲线坐标（orthogonal curvilinear coordinates）。沿这三个方向的单位向量，柱坐标里记作$\uv s$、$\uv\varphi$、$\uv z$，球坐标里记作$\uv r$、$\uv\theta$、$\uv\varphi$。

读法：站在地面上，把球坐标的原点放在地心、北极朝着$z$轴正方向。这时$\uv r$朝天，$\uv\theta$朝南，$\uv\varphi$朝东。换一个地方站，这三个方向就跟着变。

写成直角坐标的分量，柱坐标的三个是

$$
\uv s=(\cos\varphi,\sin\varphi,0),\qquad\uv\varphi=(-\sin\varphi,\cos\varphi,0),\qquad\uv z=(0,0,1) .
$$

球坐标的$\uv\varphi$和它一样，另外两个是

$$
\begin{aligned}
\uv r&=(\sin\theta\cos\varphi,\ \sin\theta\sin\varphi,\ \cos\theta),\\
\uv\theta&=(\cos\theta\cos\varphi,\ \cos\theta\sin\varphi,\ -\sin\theta) .
\end{aligned}
$$

按这个次序，它们排成右手系：${\uv s\times\uv\varphi=\uv z}$，${\uv r\times\uv\theta=\uv\varphi}$。

为什么这样定义：场可以写成${\vb F=F_r\uv r+F_\theta\uv\theta+F_\varphi\uv\varphi}$。分量${F_r=\vb F\cdot\uv r}$是沿当地径向的一份。点电荷的电场就只剩这一个分量。代价是单位向量随点变，直角坐标的三个方向却处处一样。

边界情况：在$z$轴上，方位角（azimuthal angle）$\varphi$可以取任何值。靠它定方向的$\uv s$、$\uv\theta$、$\uv\varphi$就都定不下来。站在北极点上，往哪边走都是南，也没有哪边是东。原点处连$\uv r$也没有定义，那些地方要换回直角坐标看。

### 尺度因子

::anchor{id="def-scale-factor"}
坐标$q$增加$\dd q$、另两个坐标不动时，点移动的距离写成$h\,\dd q$，$h$叫作这个坐标的尺度因子（scale factor）。:term[柱坐标]{id="math.vector-calculus.cylindrical-coordinates"}里${h_s=1}$，${h_\varphi=s}$，${h_z=1}$。:term[球坐标]{id="math.vector-calculus.spherical-coordinates"}里${h_r=1}$，${h_\theta=r}$，${h_\varphi=r\sin\theta}$。

读法：坐标变一点点，乘上尺度因子，就换算成走了多远。

为什么这样定义：$\theta$、$\varphi$是角度，不是长度。

- $\theta$增加$\dd\theta$，点在半径为$r$的圆上走。走过的弧长是$r\,\dd\theta$。
- $\varphi$增加$\dd\varphi$，点绕$z$轴走。这个圆的半径是$r\sin\theta$，所以弧长是$r\sin\theta\,\dd\varphi$。

在赤道上，经度差 1 度约合 111 公里。到了北纬 60 度，$\sin\theta$只剩一半，经度差 1 度只有约 56 公里。

三个方向两两垂直，小盒子的:term[体积元]{id="math.vector-calculus.volume-element"}（volume element）就是三条棱长之积$h_1h_2h_3\,\dd q_1\dd q_2\dd q_3$。球坐标里它是$r^2\sin\theta\,\dd r\dd\theta\dd\varphi$，和[柱坐标与球坐标下的三重积分](lesson:math.vector-calculus.cylindrical-spherical#thm-spherical)里一样。

边界情况：在$z$轴上${h_\varphi=0}$，$\varphi$怎么变，点都不动。

### 梯度

::anchor{id="thm-curvilinear-gradient"}
设正交曲线坐标$(q_1,q_2,q_3)$的单位向量是$\uv e_1$、$\uv e_2$、$\uv e_3$，尺度因子是$h_1$、$h_2$、$h_3$，$f$:term[可微]{id="math.vector-calculus.differentiable"}（differentiable）。在尺度因子都不为零的地方，$\nabla f=\frac1{h_1}\pdv f{q_1}\uv e_1+\frac1{h_2}\pdv f{q_2}\uv e_2+\frac1{h_3}\pdv f{q_3}\uv e_3$。

读法：对坐标求导，得到的是坐标每变$1$、$f$变多少。除以尺度因子，才是每走一单位长度$f$变多少。

在:term[球坐标]{id="math.vector-calculus.spherical-coordinates"}、:term[柱坐标]{id="math.vector-calculus.cylindrical-coordinates"}里，依次是

$$
\begin{aligned}
\nabla f&=\pdv fr\uv r+\frac1r\pdv f\theta\uv\theta+\frac1{r\sin\theta}\pdv f\varphi\uv\varphi,\\
\nabla f&=\pdv fs\uv s+\frac1s\pdv f\varphi\uv\varphi+\pdv fz\uv z .
\end{aligned}
$$

:::proof
**证明思路**：$\nabla f\cdot\uv e_1$是沿$\uv e_1$的:term[方向导数]{id="math.vector-calculus.directional-derivative"}（directional derivative）。朝这个方向走$h_1\,\dd q_1$这么长，$f$变了$\pdv f{q_1}\dd q_1$。所以每单位长度的变化是$\frac1{h_1}\pdv f{q_1}$。

另两个分量同理。三个单位向量两两垂直，合起来就是:term[梯度]{id="math.vector-calculus.gradient"}。
:::

验算：${f=r\cos\theta}$就是$z$。公式给出${\nabla f=\cos\theta\,\uv r-\sin\theta\,\uv\theta}$。把上面$\uv r$、$\uv\theta$的分量代进去，正是$(0,0,1)$。

### 散度

::anchor{id="thm-curvilinear-divergence"}
设$\vb F=F_1\uv e_1+F_2\uv e_2+F_3\uv e_3$有:term[连续]{id="math.vector-calculus.continuous"}（continuous）的:term[偏导数]{id="math.vector-calculus.partial-derivative"}（partial derivative）。在尺度因子都不为零的地方，$\divg\vb F=\frac1{h_1h_2h_3}\Bigl[\pdv{}{q_1}(h_2h_3F_1)+\pdv{}{q_2}(h_3h_1F_2)+\pdv{}{q_3}(h_1h_2F_3)\Bigr]$。

读法：每个分量先乘上它穿过的那个面的大小，再求导。三项加起来，除以小盒子的体积。

在:term[球坐标]{id="math.vector-calculus.spherical-coordinates"}、:term[柱坐标]{id="math.vector-calculus.cylindrical-coordinates"}里，依次是

$$
\divg\vb F=\frac1{r^2}\pdv{}r(r^2F_r)+\frac1{r\sin\theta}\pdv{}\theta(\sin\theta\,F_\theta)+\frac1{r\sin\theta}\pdv{F_\varphi}\varphi,
$$

$$
\divg\vb F=\frac1s\pdv{}s(sF_s)+\frac1s\pdv{F_\varphi}\varphi+\pdv{F_z}z .
$$

:::proof
**证明思路**：:term[散度]{id="math.vector-calculus.divergence"}是单位体积往外流出的:term[通量]{id="math.vector-calculus.flux"}（flux），见[高斯公式（散度定理）](lesson:math.vector-calculus.divergence-theorem)。取每个坐标各变一点的小盒子。和$\uv e_1$垂直的两个面，面积约是$h_2h_3\Delta q_2\Delta q_3$，可两个面上的$h_2h_3$不一样大。从这两个面流出的净量约是

$$
\bigl[h_2h_3F_1\bigr]_{q_1}^{q_1+\Delta q_1}\Delta q_2\Delta q_3\approx\pdv{}{q_1}(h_2h_3F_1)\,\Delta q_1\Delta q_2\Delta q_3 .
$$

三对面加起来，除以体积$h_1h_2h_3\Delta q_1\Delta q_2\Delta q_3$，就是上面的公式。
:::

为什么$h$要放进求导里面：同样大的分量，穿过大的面，流得就多。开头的人群正是这样。速度场是${\vb v=\uv s}$，${v_s=1}$，套柱坐标的公式，

$$
\divg\vb v=\frac1s\pdv{}s(s\cdot1)=\frac1s .
$$

它不是零，所以人群越走越稀。离中心$10$米处，散度是每秒$0.1$：一小群人占的面积，正以每秒一成的快慢变大。沿半径方向，前后的距离没有变。沿圆周方向，左右的人却越隔越开。

再用球坐标核对一个旧结论。${\vb F=\frac{\uv r}{r^2}}$时${r^2F_r=1}$，散度在原点以外处处为零，和[高斯公式（散度定理）](lesson:math.vector-calculus.divergence-theorem)里说的一样。

### 旋度

::anchor{id="thm-curvilinear-curl"}
设$\vb F$有:term[连续]{id="math.vector-calculus.continuous"}的:term[偏导数]{id="math.vector-calculus.partial-derivative"}，$\uv e_1$、$\uv e_2$、$\uv e_3$按次序排成右手系。在尺度因子都不为零的地方，${\curl\vb F}$沿$\uv e_1$的分量是$\frac1{h_2h_3}\Bigl[\pdv{}{q_2}(h_3F_3)-\pdv{}{q_3}(h_2F_2)\Bigr]$，另两个分量把下标按${1\to2\to3\to1}$轮换。

读法：每个分量先乘上它那条边的长度，再交叉求导、相减。最后除以那一小块面的面积。

在:term[球坐标]{id="math.vector-calculus.spherical-coordinates"}里，

$$
\begin{aligned}\curl\vb F=&\ \frac1{r\sin\theta}\Bigl[\pdv{}\theta(\sin\theta\,F_\varphi)-\pdv{F_\theta}\varphi\Bigr]\uv r\\&+\frac1r\Bigl[\frac1{\sin\theta}\pdv{F_r}\varphi-\pdv{}r(rF_\varphi)\Bigr]\uv\theta+\frac1r\Bigl[\pdv{}r(rF_\theta)-\pdv{F_r}\theta\Bigr]\uv\varphi .\end{aligned}
$$

在:term[柱坐标]{id="math.vector-calculus.cylindrical-coordinates"}里，

$$
\curl\vb F=\Bigl[\frac1s\pdv{F_z}\varphi-\pdv{F_\varphi}z\Bigr]\uv s+\Bigl[\pdv{F_s}z-\pdv{F_z}s\Bigr]\uv\varphi+\frac1s\Bigl[\pdv{}s(sF_\varphi)-\pdv{F_s}\varphi\Bigr]\uv z .
$$

:::proof
**证明思路**：:term[旋度]{id="math.vector-calculus.curl"}沿$\uv e_1$的分量，是垂直于$\uv e_1$的面上单位面积的:term[环量]{id="math.vector-calculus.circulation"}（circulation），见[斯托克斯公式](lesson:math.vector-calculus.stokes-theorem#thm-curl-circulation)。让$q_1$不变，取一个小「矩形」，两边长$h_2\Delta q_2$、$h_3\Delta q_3$。从$\uv e_2$往$\uv e_3$转，绕它一圈。

- 沿$\uv e_2$的两条边走向相反。每条边的贡献约是$F_2h_2\Delta q_2$，两条合起来约是$-\pdv{}{q_3}(h_2F_2)\,\Delta q_2\Delta q_3$。
- 沿$\uv e_3$的两条边，合起来约是$\pdv{}{q_2}(h_3F_3)\,\Delta q_2\Delta q_3$。

加起来，除以面积$h_2h_3\Delta q_2\Delta q_3$，就是公式。
:::

为什么有用：绕着一根轴、朝着一个点的场，在这两种坐标里分量少，套公式只剩一两项（例 1）。

边界情况：公式里的$\frac1s$、$\frac1{r\sin\theta}$在$z$轴上没有意义。那是坐标的问题。场在轴上是否光滑，要换回直角坐标判断。

### 拉普拉斯算子

::anchor{id="thm-curvilinear-laplacian"}
设$f$有:term[连续]{id="math.vector-calculus.continuous"}的:term[二阶偏导数]{id="math.vector-calculus.second-partial-derivative"}（second-order partial derivative）。在尺度因子都不为零的地方，:term[拉普拉斯算子]{id="math.vector-calculus.laplacian"}（Laplacian）在正交曲线坐标下是$\lap f=\frac1{h_1h_2h_3}\Bigl[\pdv{}{q_1}\Bigl(\frac{h_2h_3}{h_1}\pdv f{q_1}\Bigr)+\pdv{}{q_2}\Bigl(\frac{h_3h_1}{h_2}\pdv f{q_2}\Bigr)+\pdv{}{q_3}\Bigl(\frac{h_1h_2}{h_3}\pdv f{q_3}\Bigr)\Bigr]$。

它来自${\lap f=\divg(\nabla f)}$：:term[梯度]{id="math.vector-calculus.gradient"}的分量是${F_i=\frac1{h_i}\pdv f{q_i}}$，代进:term[散度]{id="math.vector-calculus.divergence"}的公式就是。

读法：除一次尺度因子，把求导换成每单位长度的变化。再乘上面的大小，把它换成流量。

在:term[球坐标]{id="math.vector-calculus.spherical-coordinates"}、:term[柱坐标]{id="math.vector-calculus.cylindrical-coordinates"}里，依次是

$$
\lap f=\frac1{r^2}\pdv{}r\Bigl(r^2\pdv fr\Bigr)+\frac1{r^2\sin\theta}\pdv{}\theta\Bigl(\sin\theta\pdv f\theta\Bigr)+\frac1{r^2\sin^2\theta}\pdv{^2f}{\varphi^2},
$$

$$
\lap f=\frac1s\pdv{}s\Bigl(s\pdv fs\Bigr)+\frac1{s^2}\pdv{^2f}{\varphi^2}+\pdv{^2f}{z^2} .
$$

为什么有用：只依赖$r$的函数，球坐标的式子只剩第一项，${\lap f=f''+\frac2rf'}$。[向量微分恒等式与拉普拉斯算子](lesson:math.vector-calculus.vector-identities)第 8 题用直角坐标求过它，结果一样。例如${r\ne0}$时${\lap\frac1r=0}$。

边界情况：$f$还依赖$\theta$或$\varphi$时，后面的项一样要算（例 2）。电磁学里$\varphi$留给电势，方位角改写成$\psi$，球坐标的最后一项就写成$\frac1{r^2\sin^2\theta}\pdv{^2f}{\psi^2}$。

## 几何图像

![两幅图，下面各有两行说明。左图是 z 不变的截面：从原点 O 出发两条射线，夹角 Δφ，和半径为 s、s + Δs 的两段圆弧围成一个浅蓝色的小块；里边的弧标着 sΔφ，外边的弧标着 (s + Δs)Δφ，沿射线的边标着 Δs。里外两段弧上各画三个沿半径向外的绿色箭头，表示径向的场。下面写着：外边比里边长：(s + Δs)Δφ 对 sΔφ；流出、流入的量里都要乘上边长。右图是 xy 平面上一个圆，圆上两点各画两个箭头：蓝色的标着 ŝ，沿半径向外；绿色的标着带帽的 φ，沿逆时针的切线方向；两点上的箭头方向各不相同。下面写着：两个单位向量随点变：在不同的点指向不同的方向。](cylinder-box.svg)

左图是:term[柱坐标]{id="math.vector-calculus.cylindrical-coordinates"}里$z$不变的一个小块。里边长$s\Delta\varphi$，外边长$(s+\Delta s)\Delta\varphi$。向外的场在里外两边一样大时，从外边流出的就比从里边流进的多。

一般地，两边的差约是$\pdv{}s(sF_s)\,\Delta s\Delta\varphi$。除以面积$s\Delta s\Delta\varphi$，正是:term[散度]{id="math.vector-calculus.divergence"}公式的第一项$\frac1s\pdv{}s(sF_s)$。

右图是两个点上的$\uv s$、$\uv\varphi$。它们随点转动，所以对坐标求导时，不能把它们当成常向量。

## 例题

### 例 1　绕轴转的两个场

一根很长的直导线，截面上各处的电流一样密。导线外的磁场是${\vb F=\frac1s\uv\varphi}$乘一个常数，导线里的磁场是${\vb G=s\uv\varphi}$乘一个常数。求$\vb F$、$\vb G$的:term[散度]{id="math.vector-calculus.divergence"}和:term[旋度]{id="math.vector-calculus.curl"}，并和直角坐标的写法对照。

**为什么想到这么做**：两个场只有$\uv\varphi$分量，大小只依赖$s$。用:term[柱坐标]{id="math.vector-calculus.cylindrical-coordinates"}的公式，每个只剩一两项。

**推导**：先算散度。两个场的$F_\varphi$都不含$\varphi$，所以${\divg\vb F=\divg\vb G=0}$。

再算旋度。只剩$\uv z$分量$\frac1s\pdv{}s(sF_\varphi)$：

- $\vb F$的是${\frac1s\pdv{}s\bigl(s\cdot\frac1s\bigr)=0}$。
- $\vb G$的是${\frac1s\pdv{}s(s\cdot s)=2}$。

对照直角坐标。${\vb G=(-y,x,0)}$，旋度是$(0,0,2)$，和这里一致。${\vb F=\frac{(-y,x,0)}{x^2+y^2}}$，旋度在$z$轴以外为零，也一致。

两个场的:term[流线]{id="math.vector-calculus.flow-line"}（flow line）都是绕轴的圆，旋度却一个是零、一个不是。磁场的旋度只在有电流流过的地方不为零，正好对上：导线里有，导线外没有。

### 例 2　用球坐标算$\lap(z^2)$

$z^2$在:term[球坐标]{id="math.vector-calculus.spherical-coordinates"}里是$r^2\cos^2\theta$。用球坐标的:term[拉普拉斯算子]{id="math.vector-calculus.laplacian"}算$\lap(z^2)$，和直角坐标的结果$2$对照。

**为什么想到这么做**：直角坐标里一眼看出${\lap(z^2)=2}$，正好拿来验算球坐标的公式。这个函数又依赖$\theta$，看得清$\theta$那一项能不能丢。

**推导**：第一项是

$$
\frac1{r^2}\pdv{}r\bigl(r^2\cdot2r\cos^2\theta\bigr)=6\cos^2\theta .
$$

第二项里${\pdv f\theta=-2r^2\cos\theta\sin\theta}$，所以是

$$
\frac1{\sin\theta}\pdv{}\theta\bigl(-2\cos\theta\sin^2\theta\bigr)=2\sin^2\theta-4\cos^2\theta .
$$

$f$不含$\varphi$，第三项是零。合起来是${6\cos^2\theta+2\sin^2\theta-4\cos^2\theta=2}$，和直角坐标一致。

只算第一项，会得到$6\cos^2\theta$，随方向变，而正确的答案处处是$2$。所以函数依赖$\theta$时，$\theta$那一项不能丢。

## 常见误区

- 「:term[球坐标]{id="math.vector-calculus.spherical-coordinates"}下:term[散度]{id="math.vector-calculus.divergence"}是$\pdv{F_r}r+\pdv{F_\theta}\theta+\pdv{F_\varphi}\varphi$。」它没管小盒子的面随$r$、$\theta$变大变小。对$\frac{\uv r}{r^2}$，它给出$-\frac2{r^3}$，正确的是$0$。
- 「:term[梯度]{id="math.vector-calculus.gradient"}的$\theta$分量是$\pdv f\theta$。」$\theta$是角度，要除以尺度因子$r$，才是沿$\uv\theta$方向每单位长度的变化。
- 「$\uv r$的长度总是$1$，所以是常向量，求导时可以提到外面。」长度不变，方向却随$\theta$、$\varphi$转，它对这两个角的导数都不是零（第 6 题）。
- 「公式在$z$轴上算出无穷大，场在那里就有奇点（singularity）。」可能只是坐标的毛病。处处一样的场$(1,0,0)$写成:term[柱坐标]{id="math.vector-calculus.cylindrical-coordinates"}是$\cos\varphi\,\uv s-\sin\varphi\,\uv\varphi$。散度公式的前两项是$\frac{\cos\varphi}s$和$-\frac{\cos\varphi}s$，靠近$z$轴时一般都趋于无穷，加起来却处处是零。
