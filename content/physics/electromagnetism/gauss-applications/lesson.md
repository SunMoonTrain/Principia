---
id: physics.electromagnetism.gauss-applications
title: |
  用高斯定律求对称电场
goal: |
  会选取高斯面，求球对称、轴对称和面对称的电荷分布产生的电场。
prerequisites: [physics.electromagnetism.gauss-law]
minutes: 39
summary: |
  电荷分布足够对称时，选对高斯面，高斯定律一步就给出电场。
status: reviewed
---

## 这一节要回答的问题

两块很大的平板平行放着，均匀地带上等量异号的:term[电荷]{id="physics.electromagnetism.electric-charge"}（electric charge）。把探头伸到板的外侧，只要离边缘远，就几乎量不到:term[电场]{id="physics.electromagnetism.electric-field"}（electric field）。电荷明明就在旁边，它们的电场哪里去了？

:term[高斯定律]{id="physics.electromagnetism.gauss-law"}（Gauss's law）只给出穿出闭合曲面的:term[电通量]{id="physics.electromagnetism.electric-flux"}（electric flux），那是一个总数。什么时候能由这个总数，反过来求出每一点的电场？

## 讲解

### 对称性和高斯面

均匀带电的球体，绕球心怎么转都不变，它的:term[电场]{id="physics.electromagnetism.electric-field"}也必须这样。所以每一点的电场沿径向，大小只和到球心的距离有关。

为什么一定沿径向？假如某一点的电场偏离了径向，就把整个:term[电荷]{id="physics.electromagnetism.electric-charge"}分布绕着过这一点的半径转半圈。电荷分布和原来一样，那一点的电场却转到了另一个方向，矛盾。

::anchor{id="def-gaussian-surface"}
为了用:term[高斯定律]{id="physics.electromagnetism.gauss-law"}求电场而选的闭合曲面，叫作:term[高斯面]{id="physics.electromagnetism.gaussian-surface"}（Gaussian surface）。

读法：它是想出来的一个面，不是真的有一层壳，形状、大小都由我们挑。

为什么这样定义：高斯定律对任何闭合曲面都成立。可只有面选得好，$\oint\vb E\cdot\dd\vb a$才能写成「电场的大小乘面积」，从而解出电场。好的面，每一部分都属于下面两种之一：

- 和电场垂直，而且这一部分上电场的大小处处相同。
- 和电场平行，:term[电通量]{id="physics.electromagnetism.electric-flux"}为零。

边界情况：高斯面可以穿过带电体，面内的电荷只算被它围住的那一部分。电荷分布没有足够的对称性时，高斯定律照样成立，这个办法却用不上，见第 7 题。

求对称电场分三步：

1. 由对称性定出电场的方向，以及它只依赖哪个坐标。
2. 选高斯面，让它的每一部分都符合上面的要求。
3. 算出面内的电荷，由高斯定律解出电场的大小。

### 球对称

::anchor{id="thm-spherical"}
定理（球对称的:term[电荷]{id="physics.electromagnetism.electric-charge"}分布）：电荷分布绕中心球对称时，离中心$r$处的:term[电场]{id="physics.electromagnetism.electric-field"}沿径向，以向外为正，是$E=\frac{1}{4\pi\varepsilon_0}\frac{Q(r)}{r^2}$，$Q(r)$是半径为$r$的球里的总电荷。

读法：半径$r$以内的电荷，就像全部集中在中心。半径$r$以外的电荷，合起来没有贡献。

:::proof
**证明思路**：取以中心为球心、半径为$r$的球面作:term[高斯面]{id="physics.electromagnetism.gaussian-surface"}。面上电场沿法线，大小处处相同，:term[电通量]{id="physics.electromagnetism.electric-flux"}是$E\cdot4\pi r^2$。由:term[高斯定律]{id="physics.electromagnetism.gauss-law"}，它等于$\frac{Q(r)}{\varepsilon_0}$。
:::

所以球对称的带电体外面，电场就像全部电荷集中在中心的:term[点电荷]{id="physics.electromagnetism.point-charge"}（point charge）。均匀带电的球面里面$Q(r)=0$，电场为零。这两点以前要靠繁琐的积分才能得到，见[连续分布电荷的电场](lesson:physics.electromagnetism.continuous-charge)的第 6 题，现在一行就够了。

边界情况：刚好在带电的球面上，里外两侧的电场不一样大，那里没有一个确定的值。

### 轴对称

::anchor{id="thm-cylindrical"}
定理（轴对称的:term[电荷]{id="physics.electromagnetism.electric-charge"}分布）：电荷沿一条无限长的轴均匀分布，又绕着这条轴对称时，离轴$s$处的:term[电场]{id="physics.electromagnetism.electric-field"}垂直于轴、沿径向，以向外为正，是$E=\frac{1}{2\pi\varepsilon_0}\frac{\lambda(s)}{s}$，$\lambda(s)$是半径为$s$的圆柱里单位长度的电荷。

读法：在带电体外面，离轴的距离加倍，电场只减半。

:::proof
**证明思路**：把电荷分布对着任何一个过轴的平面、或者任何一个垂直于轴的平面照镜子，都和原来一样。所以电场既没有绕轴的分量，也没有沿轴的分量，只能沿径向。

取和轴同轴、半径为$s$、长为$L$的圆柱面作:term[高斯面]{id="physics.electromagnetism.gaussian-surface"}。侧面上电场沿法线，大小处处相同。两个底面和电场平行。所以:term[电通量]{id="physics.electromagnetism.electric-flux"}是$E\cdot2\pi sL$，面内的电荷是$\lambda(s)L$，由:term[高斯定律]{id="physics.electromagnetism.gauss-law"}解出$E$。
:::

无限长的均匀带电直线就是$\lambda(s)=\lambda$的情形，$E=\frac{\lambda}{2\pi\varepsilon_0s}$。[连续分布电荷的电场](lesson:physics.electromagnetism.continuous-charge)例 1 取极限，得到的也是它。

### 面对称

::anchor{id="thm-planar"}
定理（无穷大的均匀带电平面）：:term[面电荷密度]{id="physics.electromagnetism.charge-density"}（surface charge density）为$\sigma$的无穷大均匀带电平面，两侧的:term[电场]{id="physics.electromagnetism.electric-field"}都垂直于平面，$\sigma>0$时背离平面，$\sigma<0$时指向平面，大小都是$\frac{|\sigma|}{2\varepsilon_0}$，和到平面的距离无关。

读法：退得再远，电场也不减弱，只有换到另一侧时才掉头。

:::proof
**证明思路**：绕任何一条垂直于平面的直线转，:term[电荷]{id="physics.electromagnetism.electric-charge"}分布都不变，所以电场垂直于平面。两侧的电场关于平面对称，记作$E$，以背离平面为正。

取一个垂直穿过平面的圆柱面作:term[高斯面]{id="physics.electromagnetism.gaussian-surface"}，两个底面到平面一样远，面积都是$A$。侧面和电场平行，所以:term[电通量]{id="physics.electromagnetism.electric-flux"}是$2EA$，面内的电荷是$\sigma A$。由${2EA=\frac{\sigma A}{\varepsilon_0}}$，得$E=\frac{\sigma}{2\varepsilon_0}$。$\sigma<0$时它是负的，电场指向平面。
:::

有厚度的均匀带电平板，可以照这样求。几块平行的带电平面，把各个平面的电场叠加起来就行（例 2）。

## 几何图像

![三种对称和各自的高斯面：同心球面、同轴圆柱面、穿过平面的圆柱面，电场都垂直穿过高斯面上有电通量的那一部分](gaussian-surfaces.svg)

三种对称各配一种:term[高斯面]{id="physics.electromagnetism.gaussian-surface"}（虚线）。每一种里，:term[电场]{id="physics.electromagnetism.electric-field"}都垂直穿过高斯面上有:term[电通量]{id="physics.electromagnetism.electric-flux"}的那一部分，在那里大小处处相同。

中间的两个底面、右边的侧面，都和电场平行，没有电通量。

:::anim{component="function-plot"}
range: { x: [0, 5], y: [0, 1.1] }
functions:
  - expr: "min(x/R^3, 1/x^2)"
    label: |
      均匀带电的球体
  - expr: "(1 + sign(x - R))/2/x^2"
    label: |
      电荷相同的均匀带电球面
sliders:
  - name: R
    min: 1
    max: 2
    step: 0.25
    default: 1.5
    label: |
      半径$R$
:::

动画画的是均匀带电球体和均匀带电球面的电场，两者的:term[电荷]{id="physics.electromagnetism.electric-charge"}都是$Q$，半径都是$R$。横轴是离中心的距离$r$（图上写作$x$），纵轴以$\frac{Q}{4\pi\varepsilon_0}$除以长度单位的平方为单位。

两者在外面完全一样，像:term[点电荷]{id="physics.electromagnetism.point-charge"}。球体里面，电场随$r$线性增大，在表面最大。球面里面电场为零，到表面突然跳上去。

## 例题

### 例 1　均匀带电的球体

半径为$R$的球体均匀带电$Q$，求球里面离球心$r$处的:term[电场]{id="physics.electromagnetism.electric-field"}。

**为什么想到这么做**：:term[电荷]{id="physics.electromagnetism.electric-charge"}分布球对称，取半径为$r$的同心球面作:term[高斯面]{id="physics.electromagnetism.gaussian-surface"}，只要算出它里面的电荷。

**推导**：:term[体电荷密度]{id="physics.electromagnetism.charge-density"}（volume charge density）是$\frac{3Q}{4\pi R^3}$，半径为$r$的球里的电荷是$Q(r)=Q\frac{r^3}{R^3}$。由球对称的定理，

$$
E=\frac{1}{4\pi\varepsilon_0}\frac{Q(r)}{r^2}=\frac{1}{4\pi\varepsilon_0}\frac{Qr}{R^3} ,
$$

$Q>0$时沿径向向外。它在球心为零，随$r$线性增大，到表面是$\frac{1}{4\pi\varepsilon_0}\frac{Q}{R^2}$，和外面的:term[点电荷]{id="physics.electromagnetism.point-charge"}公式接上。

越往里走，离中心越近，电场却越弱：围住的电荷按$r^3$减少，$\frac{1}{r^2}$的增大补不回来。

### 例 2　两块平行的带电平面

两块平行的无穷大平面，:term[面电荷密度]{id="physics.electromagnetism.charge-density"}分别是$+\sigma$和$-\sigma$，$\sigma>0$。求两板之间和两板外面的:term[电场]{id="physics.electromagnetism.electric-field"}。

**为什么想到这么做**：每一块平面的电场都已经知道。它的大小是$\frac{\sigma}{2\varepsilon_0}$，和距离无关，方向由在平面的哪一侧决定。把两块的电场叠加起来就行。

**推导**：$+\sigma$的电场背离它，$-\sigma$的电场指向它。

- 在两板之间，两个电场都从正板指向负板，大小相加，$E=\frac{\sigma}{\varepsilon_0}$。
- 在两板外面，两个电场大小相同、方向相反，抵消为零。

这就回答了开头的问题：在板的外侧，两块板的电场抵消了。能抵消得干净，靠的是电场和距离无关，远的那一块不比近的那一块弱。

所以电场全部集中在两板之间，而且是匀强的。:term[平行板电容器]{id="physics.electromagnetism.capacitor"}（parallel-plate capacitor）就是这样，见[电容器](lesson:physics.electromagnetism.capacitors)。

## 常见误区

- 「有了:term[高斯定律]{id="physics.electromagnetism.gauss-law"}，任何带电体的:term[电场]{id="physics.electromagnetism.electric-field"}都能求出来。」高斯定律总是成立，但只有:term[电荷]{id="physics.electromagnetism.electric-charge"}分布足够对称时，才能单靠它解出电场。
- 「均匀带电球体里面，外层的电荷对里面没有作用，是因为它们离得远。」外层电荷的作用不是变小了，而是各部分的作用正好抵消。均匀带电球面里面电场为零就是这样。
- 「世上没有无限长的线、无穷大的板，轴对称和面对称的公式用不上。」它们是很好的近似。离带电的线、板很近，离它的边缘很远时，误差就很小。
- 「:term[高斯面]{id="physics.electromagnetism.gaussian-surface"}一定要取成和带电体一样的形状。」它要和电场的对称性配合，例如无穷大平面用的是圆柱面，不是平面。
