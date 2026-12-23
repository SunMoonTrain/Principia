---
id: physics.newtonian-mechanics.shell-theorem
title: |
  球壳定理
goal: |
  会证明均匀球壳对外部质点的引力如同质量全部集中在球心，对内部质点的引力为零。
prerequisites: [physics.newtonian-mechanics.gravitational-potential, math.vector-calculus.cylindrical-spherical]
minutes: 37
summary: |
  均匀球壳对外面的质点如同质量集中在球心，对里面的没有引力。
status: reviewed
---

## 这一节要回答的问题

站在地面上，脚下的泥土离你不到两米，地球另一头的石头离你一万两千多千米。地球各处拉你的方向不同，轻重也不同。可是算:term[引力]{id="physics.newtonian-mechanics.gravitation"}（gravitation）时，都把地球当作:term[质量]{id="physics.newtonian-mechanics.mass"}（mass）集中在地心的一个质点。这样算为什么对？

再设想沿地球的直径挖一条隧道，穿过地心。人掉进去，越靠近地心，拉他的力是越大还是越小？

## 讲解

### 引力势能的叠加

几个质点同时吸引质点$m$时，它们的:term[引力]{id="physics.newtonian-mechanics.gravitation"}按矢量相加，得到:term[合力]{id="physics.newtonian-mechanics.net-force"}（net force）。合力做的:term[功]{id="physics.newtonian-mechanics.work"}（work），等于各个:term[力]{id="physics.newtonian-mechanics.force"}（force）做的功之和。

所以合力的:term[势能]{id="physics.newtonian-mechanics.potential-energy"}（potential energy），就是各个:term[引力势能]{id="physics.newtonian-mechanics.gravitational-potential-energy-universal"}（gravitational potential energy）之和：

$$
U=-\sum_i\frac{GM_im}{r_i} .
$$

$M_i$是各个质点的:term[质量]{id="physics.newtonian-mechanics.mass"}，$r_i$是它们到$m$的距离。参考点都取在无穷远处。连续分布的物体，把它分成许多小块，求和就变成积分。

势能是标量。把势能加起来，比把一个个引力按矢量相加省事得多。

### 球壳定理

::anchor{id="thm-shell"}
定理（:term[球壳定理]{id="physics.newtonian-mechanics.shell-theorem"}，shell theorem）：薄球壳的:term[质量]{id="physics.newtonian-mechanics.mass"}为$M$、半径为$R$，质量均匀分布，质点$m$离球心$r$。$r>R$时，球壳对质点的:term[引力]{id="physics.newtonian-mechanics.gravitation"}和质量全部集中在球心时一样，指向球心，大小是$\frac{GMm}{r^2}$。$r<R$时，球壳对质点的引力为零。

读法：在外面，单凭引力分不出它是一个壳，还是球心处的一个点。到了里面，不管在哪个位置，都觉不出有这个壳。

:::proof
**证明思路**：先求:term[势能]{id="physics.newtonian-mechanics.potential-energy"}，再由势能求力。质点的位置记作$P$。以球心$O$为原点、$OP$为$z$轴取球坐标（spherical coordinates）。

把球壳切成细环，极角在$\theta$到$\theta+\dd\theta$之间的算一个。由球坐标的体积元（volume element），它占整个球壳的

$$
\frac{2\pi R^2\sin\theta\,\dd\theta}{4\pi R^2}=\frac12\sin\theta\,\dd\theta ,
$$

所以质量是${\dd M=\frac M2\sin\theta\,\dd\theta}$。

环上各点到$P$的距离都相同，由余弦定理（law of cosines），${s=\sqrt{r^2+R^2-2rR\cos\theta}}$。把各个环的势能加起来：

$$
U(r)=-\frac{GMm}2\int_0^\pi\frac{\sin\theta}{s}\,\dd\theta .
$$

设${r>0}$。由链式法则（chain rule），${\dv s\theta=\frac{rR\sin\theta}s}$，所以被积函数（integrand）有原函数（antiderivative）$\frac s{rR}$。由牛顿-莱布尼茨公式（Newton-Leibniz formula），

$$
U(r)=-\frac{GMm}{2rR}\bigl[s(\pi)-s(0)\bigr]=-\frac{GMm}{2rR}\bigl[(r+R)-|r-R|\bigr] .
$$

分两种情形：

- ${r>R}$时，方括号是$2R$，${U=-\frac{GMm}r}$，和质量集中在球心时的:term[引力势能]{id="physics.newtonian-mechanics.gravitational-potential-energy-universal"}一样。
- ${r<R}$时，方括号是$2r$，${U=-\frac{GMm}R}$，是常数。${r=0}$时，$s$处处等于$R$，算出的也是这个数。

再求:term[力]{id="physics.newtonian-mechanics.force"}。每个细环都关于$OP$对称，对质点的引力沿着$OP$。整个球壳的引力也就沿着$OP$。让$P$沿这条直线移动，由[势能与机械能守恒](lesson:physics.newtonian-mechanics.potential-energy#thm-force-from-potential)里的定理，力是$-\dv Ur$。

球壳外，它是$-\frac{GMm}{r^2}$，负号表示指向球心。球壳内，它是零。
:::

质量球对称分布的天体，可以看成许多同心的薄球壳。每一个壳对外面的质点，都如同质量集中在球心，合起来也就一样。[万有引力定律](lesson:physics.newtonian-mechanics.gravitation)里算$g$和圆轨道，正是这样做的。

证明里，$s$刚好能约掉，靠的是引力和距离的平方成反比。换成别的规律，一般就约不掉，球壳里面一般也就有引力了。

边界情况有两种：

- 质点正好在球壳上时，定理没有说。从外面穿过薄球壳，引力一下子由$\frac{GMm}{R^2}$变到零。
- 质量分布不均匀时，这个证明就用不上了，结果会怎样，见第 8 题。

### 均匀球体

::anchor{id="thm-solid-sphere"}
定理：:term[质量]{id="physics.newtonian-mechanics.mass"}为$M$、半径为$R$的均匀球体，对离球心$r$的质点$m$的:term[引力]{id="physics.newtonian-mechanics.gravitation"}指向球心。$r\ge R$时大小是$\frac{GMm}{r^2}$，如同质量集中在球心。$r<R$时大小是$\frac{GMmr}{R^3}$，和$r$成正比。

:::proof
**证明思路**：把球体分成许多同心的薄球壳。质点在球内时，半径大于$r$的球壳对它的引力都是零。半径小于$r$的球壳，每一个都像质量集中在球心。

所以起作用的，只是半径为$r$的那部分球体，它的质量是$M\frac{r^3}{R^3}$。引力的大小是

$$
\frac{Gm}{r^2}\cdot M\frac{r^3}{R^3}=\frac{GMmr}{R^3} .
$$

${r\ge R}$时，所有的球壳都在里面，起作用的是全部质量$M$。
:::

读法：掉进球里以后，只有比你更靠近球心的那部分还在拉你。外面的一层层壳，各自的引力都抵消光了。

密度只随到球心的距离变化的球体，也是这个道理。对外面的质点，它如同质量集中在球心。对里面的质点，只有半径$r$以内的质量起作用。

开头的隧道就有了答案。均匀的地球里，越靠近地心，拉人的力越小，$g$从地面到地心按$r$线性减小到零。真实的地球越往里越密，从地面往下走，$g$起先反而略有增大。不过到了地心，它总归是零。

## 几何图像

![把半径为 R 的球壳以 OP 为轴切成细环。左图质点 P 在球壳外，离球心 O 为 r，画出的细环上的点和 O 的连线与 OP 成 θ 角，到 P 的距离都是 s。右图 P 在球壳内，细环画在球心的另一侧](shell.svg)

两幅图都以$OP$为轴，把球壳切成细环。同一个细环上的点，到$P$的距离都是$s$。$\theta$从 0 变到$\pi$时，$s$一路增大：

- 左图，质点在球壳外，$s$从$r-R$变到$r+R$。
- 右图，质点在球壳内，$s$从$R-r$变到$R+r$。

两种情形只差在$s$最小是多少。算出的:term[引力势能]{id="physics.newtonian-mechanics.gravitational-potential-energy-universal"}，一个随$r$变，一个是常数。

:::anim{component="function-plot"}
range: { x: [0, 3], y: [0, 1.15] }
functions:
  - expr: "min(x, 1)^3/x^2"
    label: |
      均匀球体
  - expr: "max(min(x, 1)^3 - a^3, 0)/((1 - a^3)*x^2)"
    label: |
      内半径为$aR$的空心球
sliders:
  - name: a
    min: 0
    max: 0.95
    step: 0.05
    default: 0.6
    label: |
      空心球的内半径$a$（以$R$为单位）
:::

横轴是$\frac rR$，图上写作 x。纵轴（图上写作 y）是:term[引力]{id="physics.newtonian-mechanics.gravitation"}的大小，以球面上的$\frac{GMm}{R^2}$为单位。两个球的:term[质量]{id="physics.newtonian-mechanics.mass"}都是$M$，外半径都是$R$。

- 蓝线是均匀球体。球内引力和$r$成正比，球外按$\frac1{r^2}$减小。
- 橙线是挖去中心的空心球。${r<aR}$时引力为零，正是:term[球壳定理]{id="physics.newtonian-mechanics.shell-theorem"}。

${r>R}$时两条线重合。$a$接近$1$时，空心球就接近一个薄球壳。

## 例题

### 例 1　地面下的重力加速度

把地球当作均匀球体，半径$6.37\times10^6\,\mathrm m$，地面上的:term[重力加速度]{id="physics.newtonian-mechanics.gravitational-acceleration"}（gravitational acceleration）是$9.8\,\mathrm{m/s^2}$，不计地球的自转。地下$1000\,\mathrm{km}$处的重力加速度是多少？离地面多高处和它相同？

**为什么想到这么做**：地下只有半径$r$以内的部分起作用，:term[引力]{id="physics.newtonian-mechanics.gravitation"}和$r$成正比，所以${g(r)=g\frac rR}$。地面以上照旧是$g\frac{R^2}{r^2}$。

**推导**：地下$1000\,\mathrm{km}$处，${r=5.37\times10^6\,\mathrm m}$，

$$
g(r)=9.8\,\mathrm{m/s^2}\times\frac{5.37}{6.37}\approx8.26\,\mathrm{m/s^2} .
$$

地面以上高$h$处和它相同，要${\frac{R^2}{(R+h)^2}=\frac{5.37}{6.37}}$。解出来是

$$
R+h=R\sqrt{\frac{6.37}{5.37}}\approx1.089R,\qquad h\approx5.7\times10^5\,\mathrm m .
$$

往下要走$1000\,\mathrm{km}$，往上只要约$570\,\mathrm{km}$，$g$就减小得一样多。往上走，离全部的质量都远了。往下走，起作用的质量少了，离地心却也近了，一部分抵消。

这是均匀的模型。真实的地球里面密得多，地下$1000\,\mathrm{km}$处的$g$其实不比地面上小。

### 例 2　穿过地心的隧道

设想沿地球的一条直径挖一条光滑的隧道，不计空气和地球的自转。把地球当作均匀球体，半径${R=6.37\times10^6\,\mathrm m}$，地面上${g=9.8\,\mathrm{m/s^2}}$。物体从隧道口由静止落下，到达地心时:term[速率]{id="physics.newtonian-mechanics.speed"}（speed）多大？

**为什么想到这么做**：隧道里物体只受:term[引力]{id="physics.newtonian-mechanics.gravitation"}，沿隧道做直线运动，引力随位置变化。所以用一维的:term[功]{id="physics.newtonian-mechanics.work"}$\int F\,\dd r$和:term[动能定理]{id="physics.newtonian-mechanics.work-energy-theorem"}（work-energy theorem）。

**推导**：离地心$r$处，引力指向地心，大小是${\frac{GMmr}{R^3}=\frac{mgr}R}$。从${r=R}$落到${r=0}$，引力做的功等于增加的:term[动能]{id="physics.newtonian-mechanics.kinetic-energy"}（kinetic energy）：

$$
\frac12mv^2=\int_R^0\Bigl(-\frac{mgr}R\Bigr)\dd r=\frac12mgR .
$$

所以${v=\sqrt{gR}\approx7.9\,\mathrm{km/s}}$，正好是:term[第一宇宙速度]{id="physics.newtonian-mechanics.first-cosmic-velocity"}（first cosmic velocity）。

到了地心，引力是零，物体却跑得最快，所以停不下来。它冲过地心以后一路减速，到另一端的隧道口时:term[速度]{id="physics.newtonian-mechanics.velocity"}（velocity）为零，然后再落回来。

## 常见误区

- 「均匀球壳里面没有:term[引力]{id="physics.newtonian-mechanics.gravitation"}，那里的:term[引力势能]{id="physics.newtonian-mechanics.gravitational-potential-energy-universal"}也是零。」引力为零说明:term[势能]{id="physics.newtonian-mechanics.potential-energy"}处处相同，不说明它是零。取无穷远处为参考点，球壳里的引力势能是$-\frac{GMm}R$。
- 「离地心越近，引力越大，到了地心就是无穷大。」把地球当作质点，只对外面的物体成立。到了里面，起作用的:term[质量]{id="physics.newtonian-mechanics.mass"}越来越少，在地心处引力是零。
- 「任何形状的物体，对外面的质点的引力，都可以看作质量集中在它的中心。」这一节只对球对称的分布证明了它。换成一根长棒，在棒的附近就不行。
