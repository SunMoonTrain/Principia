---
id: physics.electromagnetism.gauss-law
title: |
  电通量与高斯定律
goal: |
  会计算电通量，并说明高斯定律$\oint\vb{E}\cdot\dd\vb{a}=\frac{Q}{\varepsilon_0}$的含义。
prerequisites: [physics.electromagnetism.continuous-charge, math.vector-calculus.surface-integrals]
minutes: 39
summary: |
  穿出闭合曲面的电通量只由面内的电荷决定，等于$\frac{Q_{\text{内}}}{\varepsilon_0}$。
status: reviewed
---

## 这一节要回答的问题

一个形状古怪的纸盒，自己不带电，里面封着一些:term[电荷]{id="physics.electromagnetism.electric-charge"}（electric charge）。盒子外面还放着别的带电体。不许打开盒子，也不许动外面的东西，只许在盒子表面各处量:term[电场]{id="physics.electromagnetism.electric-field"}（electric field）。能不能算出盒子里一共有多少电荷？

:term[库仑定律]{id="physics.electromagnetism.coulomb-law"}（Coulomb's law）说，力和距离的平方成反比。这个「平方」在这里又起什么作用？

## 讲解

### 电通量

匀强的:term[电场]{id="physics.electromagnetism.electric-field"}$\vb E$垂直穿过面积为$A$的平面，穿过的:term[电场线]{id="physics.electromagnetism.field-line"}（electric field line）条数和$EA$成正比。平面转过一个角$\theta$，穿过的条数就只和$EA\cos\theta$成正比了。一般的曲面上，电场各处不同，要一小块一小块地加起来。

::anchor{id="def-electric-flux"}
电场穿过曲面$S$的:term[电通量]{id="physics.electromagnetism.electric-flux"}（electric flux）是曲面积分（surface integral）$\Phi_E=\int_S\vb E\cdot\dd\vb a$。面元（vector area element）$\dd\vb a$的大小是这一小块的面积，方向沿这一小块的法线。闭合曲面上，法线一律取指向外面的方向。

读法：电通量量的是穿过曲面的电场线的净条数。顺着法线穿过去的算正，逆着的算负。对闭合曲面，就是穿出为正，穿进为负。

为什么这样定义：$\vb E\cdot\dd\vb a$只计电场垂直于这一小块的分量，它和穿过这一小块的电场线条数成正比。

边界情况：电场平行于曲面时，电通量为零。一条电场线穿进一个闭合曲面又穿出去，两处的贡献一负一正，正好抵消。

### 立体角

:term[点电荷]{id="physics.electromagnetism.point-charge"}（point charge）的:term[电场]{id="physics.electromagnetism.electric-field"}穿过一小块曲面，:term[电通量]{id="physics.electromagnetism.electric-flux"}有多大？这要看从:term[电荷]{id="physics.electromagnetism.electric-charge"}那里望过去，这一小块「看上去」有多大。

::anchor{id="def-solid-angle"}
一小块面积$\dd a$离点$O$为$r$，它的法线和$O$到它的连线的夹角为$\alpha$，则它对$O$张的:term[立体角]{id="physics.electromagnetism.solid-angle"}（solid angle）是$\dd\Omega=\frac{\dd a\cos\alpha}{r^2}$，单位是球面度（steradian），记作$\mathrm{sr}$。一块曲面对$O$张的立体角，是这些$\dd\Omega$之和。

读法：以$O$为中心作一个单位球面，把这一小块沿视线投影上去，投影的面积就是立体角。

为什么这样定义：$\dd a\cos\alpha$是这一小块正对着视线的那部分面积，除以$r^2$，就缩到了单位球面上。同一个细圆锥，在远处、近处截出的小块大小不同，立体角却一样。平面角$\dd\theta=\frac{\dd l}{r}$是同样的想法，这里只是多了一维。整个球面对球心张的立体角是$4\pi$。

边界情况：法线背离$O$时，$\dd\Omega$是正的，法线朝向$O$时是负的。$O$在闭合曲面外面时，一条视线穿进去又穿出来，两处的立体角正负抵消。

### 高斯定律

下面这个定理，最早由拉格朗日（Joseph-Louis Lagrange）在 1773 年写出，他那时在研究椭球体的引力。高斯（Carl Friedrich Gauss）在 1835 年也得到了它。

::anchor{id="thm-gauss-law"}
定理（:term[高斯定律]{id="physics.electromagnetism.gauss-law"}，Gauss's law）：对任意闭合曲面$S$，只要面上没有:term[点电荷]{id="physics.electromagnetism.point-charge"}，也没有哪一块和带电的薄层重合，就有$\oint_S\vb E\cdot\dd\vb a=\frac{Q_{\text{内}}}{\varepsilon_0}$，$Q_{\text{内}}$是$S$里面的总:term[电荷]{id="physics.electromagnetism.electric-charge"}。$S$外面的电荷对这个:term[电通量]{id="physics.electromagnetism.electric-flux"}没有贡献。

读法：把闭合曲面各处的电通量加起来，乘上一个常数$\varepsilon_0$，就是里面的总电荷。

:::proof
**证明思路**：先看一个点电荷$q$。它的:term[电场]{id="physics.electromagnetism.electric-field"}穿过一小块面积的电通量是

$$
\frac{1}{4\pi\varepsilon_0}\frac{q\,\dd a\cos\alpha}{r^2}=\frac{q}{4\pi\varepsilon_0}\,\dd\Omega .
$$

$q$在面内时，曲面把它整个围住，:term[立体角]{id="physics.electromagnetism.solid-angle"}加起来是$4\pi$，电通量是$\frac{q}{\varepsilon_0}$，和曲面的形状无关。曲面有凹陷时，有的小圆锥会多穿几次，多出来的总是一进一出，立体角抵消。

$q$在面外时，从它出发的每个小圆锥都穿过曲面偶数次，一进一出，立体角正负抵消，电通量为零。

一般的电荷分布，由:term[叠加原理]{id="physics.electromagnetism.superposition-principle"}（superposition principle），把各个点电荷的电通量加起来。
:::

关键在平方反比。电场随$\frac{1}{r^2}$变弱，同一个小圆锥截出的面积却随$r^2$变大，两者正好抵消，电通量才和曲面离电荷多远无关。指数要是差一点点，会怎样？这留给第 5 题，也可以先在几何图像的动画里看。

对静止的电荷，由:term[库仑定律]{id="physics.electromagnetism.coulomb-law"}推出了高斯定律。反过来，高斯定律加上「点电荷的电场球对称」，也推得回库仑定律。电荷动起来以后，两者还是一回事吗？见第 7 题。

高斯定律后来成了:term[麦克斯韦方程组]{id="physics.electromagnetism.maxwell-equations"}（Maxwell's equations）里的一条，见[位移电流与麦克斯韦方程组](lesson:physics.electromagnetism.maxwell-equations)。

也可以用:term[电场线]{id="physics.electromagnetism.field-line"}来说。单独一个$q$发出的电场线，条数和$q$成正比，它们全都穿出包住$q$的闭合曲面。面外的电荷发出的线穿进来又穿出去，净条数为零。

所以电场线在没有电荷的地方不会凭空出现或中断，电场为零的个别点除外。这正是[电场](lesson:physics.electromagnetism.electric-field)那一节留下没有说明的一点。

开头的纸盒就这样办：在盒子表面一小块一小块地量电场，算出总的电通量。它乘上$\varepsilon_0$，就是盒里的总电荷。盒子是什么形状、外面放着什么，都不影响。

## 几何图像

![一个闭合曲面：面内的电荷 q 发出的小圆锥只穿出一次，面外的电荷 q′ 发出的小圆锥穿进、穿出各一次](gauss-surface.svg)

面内的:term[电荷]{id="physics.electromagnetism.electric-charge"}$q$发出的小圆锥只穿出曲面一次，:term[立体角]{id="physics.electromagnetism.solid-angle"}是正的。面外的电荷$q'$发出的小圆锥穿进、穿出各一次。两小块对$q'$张的立体角一负一正，大小相等。把所有方向的小圆锥都加起来，$q$贡献$\frac{q}{\varepsilon_0}$，$q'$贡献零。

:::anim{component="function-plot"}
range: { x: [0, 5], y: [0, 2] }
functions:
  - expr: "x^(-d)"
    label: |
      力和$\frac{1}{r^{2+\delta}}$成正比时
  - expr: "1"
    label: |
      平方反比
sliders:
  - name: d
    min: -0.3
    max: 0.3
    step: 0.1
    default: 0.1
    label: |
      指数的偏离$\delta$
:::

以:term[点电荷]{id="physics.electromagnetism.point-charge"}为中心作半径为$r$的球面，动画画的是穿出它的:term[电通量]{id="physics.electromagnetism.electric-flux"}。横轴是$r$（图上写作$x$），纵轴以$r=1$时的电通量为单位。拖动滑块，让力的指数偏离 2 一点点，看曲线还平不平。

## 例题

### 例 1　立方体中心的点电荷

:term[点电荷]{id="physics.electromagnetism.point-charge"}$q$放在一个立方体的中心。穿过立方体的一个面的:term[电通量]{id="physics.electromagnetism.electric-flux"}是多少？

**为什么想到这么做**：直接对一个面积分很麻烦，:term[电场]{id="physics.electromagnetism.electric-field"}在面上处处不同。但整个立方体是包住$q$的闭合曲面，总电通量由:term[高斯定律]{id="physics.electromagnetism.gauss-law"}直接得到。$q$在中心，六个面完全对称。

**推导**：穿出整个立方体的电通量是$\frac{q}{\varepsilon_0}$。六个面的地位相同，每个面分到$\frac{q}{6\varepsilon_0}$。

这个结果和立方体的大小无关：大的立方体，面上的电场弱，面积却大，两者正好抵消。

### 例 2　匀强电场中的半球面

匀强:term[电场]{id="physics.electromagnetism.electric-field"}$\vb E$中有一个半径为$R$的半球面。它的底面是一个圆面，和电场垂直，电场从底面那一侧进来。穿出半球面（弯曲的部分）的:term[电通量]{id="physics.electromagnetism.electric-flux"}是多少？

**为什么想到这么做**：弯曲的面上，电场和法线的夹角处处不同，直接积分要用球坐标。添上底面，半球面和底面合起来是一个闭合曲面。它里面没有:term[电荷]{id="physics.electromagnetism.electric-charge"}，总电通量是零。

**推导**：底面的法线（向外）和电场方向相反，穿过底面的电通量是$-\pi R^2E$。总电通量为零，所以穿出弯曲部分的电通量是$+\pi R^2E$。

进来多少条:term[电场线]{id="physics.electromagnetism.field-line"}，就出去多少条。所以把弯曲的部分换成别的形状，只要边缘还是那个圆，里面又没有电荷，答案不变。

## 常见误区

- 「闭合曲面上的:term[电场]{id="physics.electromagnetism.electric-field"}只由面内的:term[电荷]{id="physics.electromagnetism.electric-charge"}决定。」只由面内电荷决定的，是总的:term[电通量]{id="physics.electromagnetism.electric-flux"}。面上每一点的电场，面外的电荷也有份。
- 「电通量为零，曲面上的电场就处处为零。」例 2 的闭合曲面电通量为零，曲面上的电场处处是$\vb E$。
- 「:term[高斯定律]{id="physics.electromagnetism.gauss-law"}只对球面成立。」它对任何形状的闭合曲面都成立。常取球面，是因为电荷分布球对称时，用球面最容易求出电场。
- 「电通量是有什么东西在穿过曲面流动。」静电场不随时间变，没有东西流过去。电通量是一个积分，「穿出」「穿进」是从水流那里借来的说法。
