---
id: physics.electromagnetism.electrostatic-separation
title: |
  分离变量法解静电问题
goal: |
  会用分离变量法求导体球放进匀强电场后的电势和感应电荷。
prerequisites: [physics.electromagnetism.images-uniqueness, math.pde.legendre-polynomials, physics.electromagnetism.electric-dipole]
minutes: 41
summary: |
  轴对称时电势按勒让德多项式展开，由边界条件定出系数。
status: reviewed
---

## 这一节要回答的问题

雷雨云里量到的:term[电场]{id="physics.electromagnetism.electric-field"}（electric field），大多是每米十几万到几十万伏。空气要放电，得有每米一百多万到三百万伏，越高的地方要得越少。云里飘着许多水滴，水滴导电，会让旁边有些地方的电场变强。

大水滴和小水滴，哪一种能让旁边的电场变得更强？[导体与静电平衡](lesson:physics.electromagnetism.conductors)说过，弯得厉害的地方:term[电荷]{id="physics.electromagnetism.electric-charge"}（electric charge）往往更密。照这样想，该是小水滴。真是这样吗？

要回答它，得求出一个:term[导体]{id="physics.electromagnetism.conductor"}（conductor）球放进匀强电场以后的电场。球面上的:term[感应电荷]{id="physics.electromagnetism.induced-charge"}（induced charge）怎样分布，事先并不知道。

用:term[镜像法]{id="physics.electromagnetism.method-of-images"}（method of images），也一下想不出像该放在哪里。能不能直接解:term[拉普拉斯方程]{id="physics.electromagnetism.laplace-equation"}（Laplace's equation）？

## 讲解

### 轴对称的通解

用球坐标$(r,\theta,\psi)$，$\theta$是和$z$轴正方向的夹角。方位角这里写作$\psi$，$\varphi$留给:term[电势]{id="physics.electromagnetism.electric-potential"}（electric potential）。很多问题绕$z$轴对称，电势不依赖$\psi$。

试着把电势写成${\varphi=f(r)\,g(\theta)}$，代进:term[拉普拉斯方程]{id="physics.electromagnetism.laplace-equation"}。含$r$的和含$\theta$的能分到等号两边，这就是分离变量法（separation of variables）。

$g$在${\theta=0}$和$\pi$处还要有限。这样的$g$只能是勒让德多项式（Legendre polynomials）$P_l(\cos\theta)$的倍数，见[球坐标下的分离变量与勒让德多项式](lesson:math.pde.legendre-polynomials)。

::anchor{id="thm-axisymmetric"}
定理（轴对称的拉普拉斯方程的通解）：以原点为心、半径为$a$和$b$的两个球面之间没有:term[电荷]{id="physics.electromagnetism.electric-charge"}，电势不依赖方位角。这里${0\le a<b}$，$b$可以是无穷大。那么在${a<r<b}$里，电势可以写成${\varphi(r,\theta)=\sum_{l=0}^\infty\Bigl(A_lr^l+\frac{B_l}{r^{l+1}}\Bigr)P_l(\cos\theta)}$，其中${P_0=1}$，${P_1(\cos\theta)=\cos\theta}$，${P_2(\cos\theta)=\frac{3\cos^2\theta-1}{2}}$，往后依次是更高次的勒让德多项式。

:::proof
**证明思路**：分离变量后，$g(\theta)$满足的方程里有一个待定的常数。它取$l(l+1)$，${l=0,1,2,\dots}$，方程才有在两极有限的解，就是$P_l(\cos\theta)$。对应的$f(r)$满足

$$
\dv{}{r}\Bigl(r^2\dv{f}{r}\Bigr)=l(l+1)f ,
$$

两个独立的解是$r^l$和$r^{-(l+1)}$。

拉普拉斯方程是线性的，把这些解加起来仍是解。反过来，这样的区域里任何轴对称的解都能这样展开。这是定理，这里不证。
:::

读法：每一项都是$r$的一个幂，乘一种固定的随角度变化的样子。求电势，就变成求一串系数。

边界情况：区域不是这种形状时，一套系数可能不够。例如$z$轴上${z=c}$处有一个:term[点电荷]{id="physics.electromagnetism.point-charge"}（point charge）。${r<c}$和${r>c}$是两个区域，要各用一套系数。

用法是先按区域定下哪些项可以出现，再用边界条件定系数：

- 区域包含原点时，$\frac{B_l}{r^{l+1}}$在原点发散，只能取${B_l=0}$。
- 区域伸到无穷远时，${l\ge1}$的$A_lr^l$随$r$增长。远处本来就有:term[电场]{id="physics.electromagnetism.electric-field"}（如匀强电场）时，才允许它出现。
- 边界上两个这样的和处处相等，系数就一项一项相等。这靠的是各个$P_l$的[正交性](lesson:math.pde.legendre-polynomials#thm-legendre-orthogonality)（orthogonality）。

求出的电势满足方程和边界条件，按:term[唯一性定理]{id="physics.electromagnetism.uniqueness-theorem"}（uniqueness theorem），它就是答案。唯一性定理原来要求电势在无穷远处趋于零。远处有匀强电场时，两个解的差在远处仍趋于零，论证照样成立。

### 匀强电场里的导体球

半径为$R$、不带电的:term[导体]{id="physics.electromagnetism.conductor"}球，球心在原点，放进沿$z$轴的匀强:term[电场]{id="physics.electromagnetism.electric-field"}$E_0\uv z$。没有球时，:term[电势]{id="physics.electromagnetism.electric-potential"}是${-E_0z=-E_0r\cos\theta}$。放进球以后，条件有三个：

- 球面上，电势处处相同。
- 球的总:term[电荷]{id="physics.electromagnetism.electric-charge"}是零。
- 远处，电势趋于$-E_0r\cos\theta$。

::anchor{id="thm-sphere-in-field"}
定理（匀强电场里的导体球）：半径为$R$、不带电的导体球放进匀强电场$E_0\uv z$，球心在原点，周围是真空，取远处的电势趋于$-E_0r\cos\theta$。（1）球外的电势是${\varphi=-E_0\Bigl(r-\frac{R^3}{r^2}\Bigr)\cos\theta}$。（2）球面上:term[感应电荷]{id="physics.electromagnetism.induced-charge"}的:term[面电荷密度]{id="physics.electromagnetism.charge-density"}（surface charge density）是${\sigma=3\varepsilon_0E_0\cos\theta}$。（3）球外的电场等于原来的匀强电场，加上一个位于球心的:term[电偶极子]{id="physics.electromagnetism.electric-dipole"}（electric dipole）的电场，它的:term[电偶极矩]{id="physics.electromagnetism.dipole-moment"}（electric dipole moment）是${\vb p=4\pi\varepsilon_0R^3E_0\uv z}$。

:::proof
**证明思路**：远处的条件只含$\cos\theta$，先试只留${l=1}$的两项：

$$
\varphi=\Bigl(A_1r+\frac{B_1}{r^2}\Bigr)\cos\theta .
$$

远处的条件给出${A_1=-E_0}$。球面上的电势是$\Bigl(-E_0R+\frac{B_1}{R^2}\Bigr)\cos\theta$，要和$\theta$无关，括号里就得是零，所以${B_1=E_0R^3}$。

再看电荷。紧贴球面外侧，电场沿径向的分量是

$$
E_r=-\pdv{\varphi}{r}\Big|_{r=R}=E_0\Bigl(1+\frac{2R^3}{r^3}\Bigr)\cos\theta\,\Big|_{r=R}=3E_0\cos\theta ,
$$

所以${\sigma=\varepsilon_0E_r=3\varepsilon_0E_0\cos\theta}$。它在上下两半大小相等、符号相反，总电荷是零。三个条件都满足，由[给定导体电荷时的唯一性](lesson:physics.electromagnetism.images-uniqueness#thm-uniqueness-conductors)，这就是答案。

$\frac{E_0R^3}{r^2}\cos\theta$这一项，正是电偶极子的电势$\frac{1}{4\pi\varepsilon_0}\frac{p\cos\theta}{r^2}$，其中${p=4\pi\varepsilon_0R^3E_0}$。
:::

读法：迎着电场的一半（${\theta>\frac\pi2}$）带负电，另一半带正电，总量为零。从外面看，球就像球心处的一个电偶极子。

为什么恰好只要一项就够了，球的电势又为什么是零，见第 7 题。

这套办法可以归纳成四步：

1. 按对称性选坐标。
2. 写出通解。
3. 用边界条件定系数。
4. 用:term[唯一性定理]{id="physics.electromagnetism.uniqueness-theorem"}确认。

### 大水滴和小水滴

现在回答开头的问题。把水滴看作不带电的:term[导体]{id="physics.electromagnetism.conductor"}球，离别的水滴很远。球面两极处的:term[电场]{id="physics.electromagnetism.electric-field"}最强，是$3E_0$，式子里没有半径$R$。大水滴和小水滴一样，都是原来的三倍。

直觉错在哪里？「弯得厉害的地方:term[电荷]{id="physics.electromagnetism.electric-charge"}往往更密」，比的是同一个导体上不同的地方。这里比的是两个导体。两个球上，:term[感应电荷]{id="physics.electromagnetism.induced-charge"}的面密度都是$3\varepsilon_0E_0\cos\theta$，一样密。

每米三十万伏变成三倍，也只有九十万，还是不够。所以光靠圆水滴，闪电还起不了头。水滴在强电场里会被拉长，两头变尖，旁边的电场还能更强。闪电究竟怎样起头，至今没有完全弄清。

## 几何图像

![匀强电场里的导体球：电场线从左边来，弯向球面并垂直地落在左半个球面上，从右半个球面出发再离开；虚线是等势线](sphere-field.svg)

图里是过球心、沿:term[电场]{id="physics.electromagnetism.electric-field"}方向的截面。:term[电场线]{id="physics.electromagnetism.field-line"}（electric field line）画成实线，从左边来。靠近球的那几条弯向球面，垂直地终止在左半个球面的:term[负电荷]{id="physics.electromagnetism.electric-charge"}上。右半个球面上的正电荷，又发出同样多的电场线。

虚线是:term[等势面]{id="physics.electromagnetism.equipotential-surface"}（equipotential surface）与纸面的交线。它们在球面附近绕着球弯，远处又回到等间距的直线。

:term[电势]{id="physics.electromagnetism.electric-potential"}为零的等势面有两块：球面本身，和过球心、垂直于电场的平面。后一块图里没有画出来。纸面上电场线的疏密只能定性地看。

## 例题

### 例 1　球面上给定的电势

半径为$R$的球面上分布着某种:term[电荷]{id="physics.electromagnetism.electric-charge"}，使球面上的:term[电势]{id="physics.electromagnetism.electric-potential"}是${\varphi(R,\theta)=V_0\cos\theta}$。球里球外都没有别的电荷，无穷远处电势为零。求球里和球外的电势，以及球面上的:term[面电荷密度]{id="physics.electromagnetism.charge-density"}。

**为什么想到这么做**：球里、球外是两个区域，各用一个通解。球里不能有$\frac{B_l}{r^{l+1}}$，球外不能有$A_lr^l$。边界上的电势只含$P_1(\cos\theta)$，两边都只留${l=1}$的一项。

**推导**：球里${\varphi=A_1r\cos\theta}$，球面上的条件给出${A_1R=V_0}$。球外${\varphi=\frac{B_1}{r^2}\cos\theta}$，条件是${\frac{B_1}{R^2}=V_0}$。所以

$$
\varphi_{\text{内}}=V_0\frac rR\cos\theta,\qquad \varphi_{\text{外}}=V_0\frac{R^2}{r^2}\cos\theta .
$$

面电荷密度由球面两侧:term[电场]{id="physics.electromagnetism.electric-field"}的径向分量之差得出：

$$
\sigma=\varepsilon_0\Bigl(-\pdv{\varphi_{\text{外}}}{r}+\pdv{\varphi_{\text{内}}}{r}\Bigr)\Big|_{r=R}=\varepsilon_0\Bigl(\frac{2V_0}{R}+\frac{V_0}{R}\Bigr)\cos\theta=\frac{3\varepsilon_0V_0}{R}\cos\theta .
$$

球里的电势就是$\frac{V_0}{R}z$，电场是匀强的$-\frac{V_0}{R}\uv z$。电荷只铺在球面上，却能在整个球里造出一片处处相同的电场，关键是要按$\cos\theta$来铺。

### 例 2　带电的导体球放进匀强电场

:term[导体]{id="physics.electromagnetism.conductor"}球带电$Q$，放进匀强:term[电场]{id="physics.electromagnetism.electric-field"}$E_0\uv z$，远处的条件和不带电时一样。求球外的:term[电势]{id="physics.electromagnetism.electric-potential"}和球面上的:term[面电荷密度]{id="physics.electromagnetism.charge-density"}。

**为什么想到这么做**：:term[拉普拉斯方程]{id="physics.electromagnetism.laplace-equation"}是线性的，可以在定理的解上再加一个${l=0}$的项$\frac{B_0}{r}$。它在球面上是常数，不破坏等势，又能给球带上:term[电荷]{id="physics.electromagnetism.electric-charge"}。

**推导**：取

$$
\varphi=-E_0\Bigl(r-\frac{R^3}{r^2}\Bigr)\cos\theta+\frac{1}{4\pi\varepsilon_0}\frac Qr .
$$

逐条检查：

- 它满足拉普拉斯方程，远处趋于$-E_0r\cos\theta$。
- 球面上是常数$\frac{1}{4\pi\varepsilon_0}\frac QR$。
- 穿过包住球的闭合曲面，:term[电通量]{id="physics.electromagnetism.electric-flux"}（electric flux）是$\frac{Q}{\varepsilon_0}$，所以球带的电荷是$Q$。

按[给定导体电荷时的唯一性](lesson:physics.electromagnetism.images-uniqueness#thm-uniqueness-conductors)，这就是答案。面电荷密度是

$$
\sigma=3\varepsilon_0E_0\cos\theta+\frac{Q}{4\pi R^2} .
$$

前一份是感应出来的，后一份均匀分布，两份互不影响。球带的正电够多时，后一份盖过前一份。${Q\ge12\pi\varepsilon_0R^2E_0}$时，球面上就没有一处带负电了。

## 常见误区

- 「通解里的每一项在哪个区域都能用。」包含原点的区域里，$\frac{B_l}{r^{l+1}}$发散。伸到无穷远的区域里，${l\ge1}$的$A_lr^l$发散。要按区域取舍。
- 「:term[导体]{id="physics.electromagnetism.conductor"}球放进:term[电场]{id="physics.electromagnetism.electric-field"}以后，球外的电场还是原来的电场。」还要加上:term[感应电荷]{id="physics.electromagnetism.induced-charge"}的电场。它就是一个:term[电偶极子]{id="physics.electromagnetism.electric-dipole"}的电场，靠近球面时不能忽略。
- 「导体球不带电，球面上就没有:term[电荷]{id="physics.electromagnetism.electric-charge"}。」总电荷为零，:term[面电荷密度]{id="physics.electromagnetism.charge-density"}却是$3\varepsilon_0E_0\cos\theta$，一半正、一半负。
- 「边界条件只要在几个点上满足就够了。」要在整个边界上处处满足，系数才能一项一项定出来。
