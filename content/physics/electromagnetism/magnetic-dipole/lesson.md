---
id: physics.electromagnetism.magnetic-dipole
title: |
  磁偶极子
goal: |
  会求小电流环远处的磁场，并和电偶极子的电场比较。
prerequisites: [physics.electromagnetism.vector-potential, physics.electromagnetism.electric-dipole]
minutes: 43
summary: |
  远处看小电流环，磁场只由磁矩决定，形状和电偶极子的一样。
status: reviewed
---

## 这一节要回答的问题

在地磁赤道附近的地面上，地球的:term[磁场]{id="physics.electromagnetism.magnetic-field"}（magnetic field）大约是$3\times10^{-5}\,\mathrm T$。到了地磁两极，大约是$6\times10^{-5}\,\mathrm T$，差不多正好两倍。

地球的磁场来自地核里液态铁中的:term[电流]{id="physics.electromagnetism.electric-current"}（electric current）。那里怎样流动，没有人见过，想必很乱。这么乱的源头，怎么会给出这么整齐的两倍？

:term[电偶极子]{id="physics.electromagnetism.electric-dipole"}（electric dipole）的:term[电场]{id="physics.electromagnetism.electric-field"}（electric field），在同样远的地方，轴上也是中垂面上的两倍。这是巧合吗？

## 讲解

### 小电流环的磁矢势

:term[电流]{id="physics.electromagnetism.electric-current"}$I$沿一个小的闭合回路流动。取回路附近的一点为原点，回路上的点$\vb r'$离原点都很近，${|\vb r'|\ll r}$。它的:term[磁矢势]{id="physics.electromagnetism.vector-potential"}（magnetic vector potential）是

$$
\vb A=\frac{\mu_0I}{4\pi}\oint\frac{\dd\vb l'}{|\vb r-\vb r'|}.
$$

和[电偶极子的电势](lesson:physics.electromagnetism.electric-dipole#thm-dipole-potential)一样，把分母用泰勒公式（Taylor's formula）展开，只留到$\frac{r'}{r}$的一次项：

$$
\frac{1}{|\vb r-\vb r'|}\approx\frac1r+\frac{\uv r\cdot\vb r'}{r^2}.
$$

代进去，分成两项：

$$
\vb A\approx\frac{\mu_0I}{4\pi}\Bigl(\frac1r\oint\dd\vb l'+\frac{1}{r^2}\oint(\uv r\cdot\vb r')\,\dd\vb l'\Bigr).
$$

第一项是零，因为沿闭合回路走一圈，位移之和${\oint\dd\vb l'=\vb 0}$。

:term[电荷]{id="physics.electromagnetism.electric-charge"}（electric charge）分布的展开里，对应的一项由总电荷决定，不一定是零。这里的第一项却总是零。所以小电流环的:term[磁场]{id="physics.electromagnetism.magnetic-field"}衰减得更快，不像:term[点电荷]{id="physics.electromagnetism.point-charge"}（point charge）的:term[电场]{id="physics.electromagnetism.electric-field"}那样按$\frac1{r^2}$变。这和[磁单极子](lesson:physics.electromagnetism.ampere-law#def-monopole)不存在是一致的。

第二项要用下面的恒等式来算。

::anchor{id="thm-loop-identity"}
定理（平面回路的一个积分）：对平面上不自己相交的闭合回路和任一常矢量$\vb c$，${\oint(\vb c\cdot\vb r')\,\dd\vb l'=\vb a\times\vb c}$。$\vb a$是回路的面积矢量（area vector）：大小是回路围成的面积，方向垂直于回路平面，和绕行方向按右手定则对应。

:::proof
**证明思路**：取回路平面为$xy$平面，绕行方向为逆时针，${\vb a=a\uv z}$。由[格林公式](lesson:math.vector-calculus.greens-theorem)（Green's theorem），

$$
\oint x'\,\dd x'=\oint y'\,\dd y'=0,\qquad\oint x'\,\dd y'=a,\qquad\oint y'\,\dd x'=-a .
$$

所以积分的三个分量是：

- $x$分量：${c_x\oint x'\,\dd x'+c_y\oint y'\,\dd x'=-ac_y}$。
- $y$分量：${c_x\oint x'\,\dd y'+c_y\oint y'\,\dd y'=ac_x}$。
- $z$分量：零。

合起来正是$a\uv z\times\vb c$。原点不在回路平面上时，$\vb r'$只多出一个常矢量。它乘上${\oint\dd\vb l'=\vb 0}$，没有贡献。
:::

读法：这个积分只看回路的面积和朝向，不看形状。

::anchor{id="def-magnetic-dipole"}
从比电流回路的大小远得多的地方看的小电流环，叫作:term[磁偶极子]{id="physics.electromagnetism.magnetic-dipole"}（magnetic dipole）。那里的磁矢势近似为${\vb A=\frac{\mu_0}{4\pi}\frac{\vb m\times\uv r}{r^2}}$，${\vb m=I\vb a}$是回路的:term[磁矩]{id="physics.electromagnetism.magnetic-moment"}（magnetic dipole moment）。

为什么这样定义：把恒等式里的$\vb c$取成$\uv r$，第二项就是$\frac{\mu_0I}{4\pi r^2}\vb a\times\uv r$。回路的种种细节，只剩下$I\vb a$这一个矢量。

读法：远处的磁场只由磁矩决定。回路是圆是方、是大是小，电流是多少，都不要紧，只要$I\vb a$相同，远处的磁场就相同。:term[电偶极子]{id="physics.electromagnetism.electric-dipole"}只由$\vb p$决定，也是这个意思。

边界情况：离回路不够远时，展开里更高阶的项不能忽略，磁场就不只由磁矩决定。多远才算远，见例 2。

::anchor{id="def-vector-area"}
对任一闭合回路，$\frac12\oint\vb r'\times\dd\vb l'$叫作它的矢量面积（vector area）。

读法：$\frac12\vb r'\times\dd\vb l'$是原点和$\dd\vb l'$围成的小三角形的面积矢量，矢量面积就是这些小三角形的和。平面回路的矢量面积，就是上面的面积矢量。

为什么这样定义：回路不在一个平面上时，说不清它「围成的面积」是哪一块。把$\vb a$换成矢量面积，恒等式和上面的结论就都还成立，这里不证。

边界情况：把一个回路拧成 8 字形，两半一样大。两半的绕向相反，矢量面积是零，尽管它围着两块地方。

### 磁偶极子的磁场

::anchor{id="thm-dipole-field"}
定理（:term[磁偶极子]{id="physics.electromagnetism.magnetic-dipole"}的:term[磁场]{id="physics.electromagnetism.magnetic-field"}）：真空里，磁偶极子在远处产生的磁场是${\vb B=\frac{\mu_0}{4\pi}\frac{3(\vb m\cdot\uv r)\uv r-\vb m}{r^3}}$。设$\theta$是$\vb r$和$\vb m$的夹角，沿径向的分量是${B_r=\frac{\mu_0}{4\pi}\frac{2m\cos\theta}{r^3}}$，沿$\theta$增大方向的分量是${B_\theta=\frac{\mu_0}{4\pi}\frac{m\sin\theta}{r^3}}$。

:::proof
**证明思路**：取${\vb m=m\uv z}$，:term[磁矢势]{id="physics.electromagnetism.vector-potential"}是${\vb A=\frac{\mu_0m}{4\pi}\frac{(-y,\,x,\,0)}{r^3}}$。直接求旋度：

$$
\begin{aligned}
B_x&=-\partial_zA_y=\frac{\mu_0m}{4\pi}\frac{3xz}{r^5},\\
B_y&=\partial_zA_x=\frac{\mu_0m}{4\pi}\frac{3yz}{r^5},\\
B_z&=\partial_xA_y-\partial_yA_x=\frac{\mu_0m}{4\pi}\frac{3z^2-r^2}{r^5}.
\end{aligned}
$$

三个分量合起来，正是$\frac{\mu_0}{4\pi}\frac{3(\vb m\cdot\vb r)\vb r-r^2\vb m}{r^5}$。

再把$\vb m$分解成${m\cos\theta\,\uv r-m\sin\theta\,\uv\theta}$，代进去，就得到两个分量。
:::

读法：磁场随$\frac1{r^3}$衰减，方向由$\theta$定。有两处特别好记：

- 在轴上，磁场和$\vb m$同向，大小是$\frac{\mu_0}{4\pi}\frac{2m}{r^3}$。
- 在中垂面上，磁场和$\vb m$反向，大小是同样远的轴上的一半。

拿它和[电偶极子的电场](lesson:physics.electromagnetism.electric-dipole#thm-dipole-field)对照：

$$
\vb E=\frac{1}{4\pi\varepsilon_0}\frac{3(\vb p\cdot\uv r)\uv r-\vb p}{r^3}.
$$

把$\frac{\vb p}{\varepsilon_0}$换成$\mu_0\vb m$，两者一模一样。轴上的值，也和[圆线圈轴线上的磁场](lesson:physics.electromagnetism.biot-savart#thm-loop-axis)在远处的极限一致。

现在可以回答开头的问题。地核里的:term[电流]{id="physics.electromagnetism.electric-current"}再乱，也可以看成许多闭合的电流环，各自的:term[磁矩]{id="physics.electromagnetism.magnetic-moment"}加起来是一个总磁矩。只要它不是零，远处剩下的就主要是一个磁偶极子的磁场。

磁赤道在中垂面上，两极在轴上，到地心一样远，磁场就正好差两倍。这不是巧合，:term[电偶极子]{id="physics.electromagnetism.electric-dipole"}和它有同样的公式。不过实测只是大致两倍，为什么，见第 8 题。

1600 年，吉尔伯特（William Gilbert）在《论磁》（De Magnete）里就把地球看成一块大磁铁。地球的磁矩约为$8\times10^{22}\,\mathrm{A\,m^2}$（例 1），方向大致指向地理南极。所以在赤道附近的地面上，磁场和它反向，大致指向北方，指南针的 N 极也就指向北方。

### 和电偶极子的不同

远处两者形状一样，源的中间却不同：

- :term[电偶极子]{id="physics.electromagnetism.electric-dipole"}的:term[电场线]{id="physics.electromagnetism.field-line"}（electric field line）从$+q$出发，终止在$-q$上。两个:term[电荷]{id="physics.electromagnetism.electric-charge"}中间的:term[电场]{id="physics.electromagnetism.electric-field"}和$\vb p$反向。
- :term[磁偶极子]{id="physics.electromagnetism.magnetic-dipole"}里没有「:term[磁荷]{id="physics.electromagnetism.magnetic-monopole"}」（magnetic charge）。:term[磁场线]{id="physics.electromagnetism.magnetic-field-line"}（magnetic field line）从电流环中间穿过去，绕到外面再回来。环中间的:term[磁场]{id="physics.electromagnetism.magnetic-field"}和$\vb m$同向。

安培在 1820 年代就猜想，磁铁的磁性来自物质内部大量微小的:term[环形电流]{id="physics.electromagnetism.electric-current"}。今天知道，原子的:term[磁矩]{id="physics.electromagnetism.magnetic-moment"}主要来自电子的轨道运动和:term[自旋]{id="physics.quantum-mechanics.spin"}（spin）。原子、原子核这么小，怎么知道它们像电流环，不像一对磁荷？见第 7 题。

磁偶极子放在外磁场里，也和电偶极子对应：

- 匀强磁场里，它只受力矩$\vb m\times\vb B$，见[电流受到的磁力](lesson:physics.electromagnetism.magnetic-force-on-currents#thm-torque)。
- 不均匀的磁场里，它还受合力。磁矩和磁场同向时，被拉向磁场强的地方，见第 6 题。

## 几何图像

![左：小电流环过轴截面上的磁场线，从环中间穿过、在外面绕回来；右：电偶极子的电场线，从正电荷出发到负电荷终止；远处两者形状相同](dipoles.svg)

左图是半径为$0.4$的小电流环，画的是过轴线的截面上的:term[磁场线]{id="physics.electromagnetism.magnetic-field-line"}，:term[磁矩]{id="physics.electromagnetism.magnetic-moment"}向上。右图是相距$0.8$的:term[电偶极子]{id="physics.electromagnetism.electric-dipole"}的:term[电场线]{id="physics.electromagnetism.field-line"}，:term[电偶极矩]{id="physics.electromagnetism.dipole-moment"}（electric dipole moment）也向上。两图的单位相同，都是精确计算后画出的。

离源远的地方，两边的线形状相同，都从上方出来，绕到下方回去。

中间完全不同。左边，环里的:term[磁场]{id="physics.electromagnetism.magnetic-field"}向上，磁场线穿过电流环，自己闭合。右边，两个:term[电荷]{id="physics.electromagnetism.electric-charge"}之间的:term[电场]{id="physics.electromagnetism.electric-field"}向下，电场线从$+q$出发，终止在$-q$上。

:::anim{component="function-plot"}
range: { x: [0, 4], y: [0, 3] }
functions:
  - expr: "1/(R^2 + x^2)^1.5"
    label: |
      圆电流环轴线上的磁场
  - expr: "1/x^3"
    label: |
      磁偶极子的近似
sliders:
  - name: R
    min: 0.25
    max: 1.5
    step: 0.25
    default: 0.5
    label: |
      电流环的半径$R$
:::

动画比较圆电流环在轴线上的磁场，和:term[磁偶极子]{id="physics.electromagnetism.magnetic-dipole"}的近似。拖动滑块，半径变，磁矩$m$不变。横轴是到环心的距离$z$（图上写作 x），纵轴（图上写作 y）以$\frac{\mu_0m}{2\pi}$为单位。精确的值是

$$
\frac{\mu_0IR^2}{2(R^2+z^2)^{3/2}}=\frac{\mu_0m}{2\pi(R^2+z^2)^{3/2}},
$$

近似值是$\frac{\mu_0m}{2\pi z^3}$。

离环心只有一两个半径时，近似值偏大很多。$z$超过几个半径以后，两条曲线几乎重合。半径越小，近似成立的范围越大。

## 例题

### 例 1　地球的磁偶极矩

把地球的:term[磁场]{id="physics.electromagnetism.magnetic-field"}看成地心处一个:term[磁偶极子]{id="physics.electromagnetism.magnetic-dipole"}的磁场。在磁赤道附近的地面上，它约为$3.0\times10^{-5}\,\mathrm T$。地球的半径是$6.37\times10^6\,\mathrm m$。求地球的:term[磁矩]{id="physics.electromagnetism.magnetic-moment"}，以及地磁两极的地面附近的磁场。

**为什么想到这么做**：磁赤道在磁偶极子的中垂面上，磁场的大小是$\frac{\mu_0}{4\pi}\frac{m}{r^3}$，反过来就能求$m$。两极在轴上，磁场是它的$2$倍。

**推导**：

$$
m=\frac{4\pi}{\mu_0}Br^3=10^7\times3.0\times10^{-5}\times(6.37\times10^6)^3\,\mathrm{A\,m^2}\approx7.8\times10^{22}\,\mathrm{A\,m^2}.
$$

两极附近的磁场约为$6.0\times10^{-5}\,\mathrm T$。实测的地面磁场在$25$到$65\,\mu\mathrm T$之间，和这个简单的图像大体相符。

这个磁矩有多大？要是让一圈:term[电流]{id="physics.electromagnetism.electric-current"}绕着赤道流，除以这一圈的面积$\pi r^2$，得有六亿安。真正的电流在小得多的地核里，还要更大。

### 例 2　多远才算远

半径为$R$的圆电流环，在轴线上离环心$z$处，:term[磁偶极子]{id="physics.electromagnetism.magnetic-dipole"}的近似和精确值差多少？分别取$z=2R$、$5R$、$10R$。

**为什么想到这么做**：轴线上的精确:term[磁场]{id="physics.electromagnetism.magnetic-field"}已经知道，见[毕奥-萨伐尔定律](lesson:physics.electromagnetism.biot-savart#thm-loop-axis)。把它和近似值相除，比值只和$\frac Rz$有关。

**推导**：精确值和近似值之比是

$$
\frac{z^3}{(R^2+z^2)^{3/2}}=\Bigl(1+\frac{R^2}{z^2}\Bigr)^{-3/2}.
$$

三处分别是：

- ${z=2R}$：比值$0.716$，近似值偏大约$40\%$。
- ${z=5R}$：比值$0.943$，偏大约$6\%$。
- ${z=10R}$：比值$0.985$，偏大约$1.5\%$。

所以离开五个半径，近似就准到百分之几了。${z\gg R}$时，相对误差约是$\frac{3R^2}{2z^2}$。距离加倍，误差变成原来的四分之一。

## 常见误区

- 「:term[磁偶极子]{id="physics.electromagnetism.magnetic-dipole"}就是一对 N、S :term[磁荷]{id="physics.electromagnetism.magnetic-monopole"}。」没有找到过磁荷。用一对磁荷来算，远处的:term[磁场]{id="physics.electromagnetism.magnetic-field"}和电流环一样，源的里面却不一样。
- 「磁偶极子的磁场在任何地方都和:term[电偶极子]{id="physics.electromagnetism.electric-dipole"}的:term[电场]{id="physics.electromagnetism.electric-field"}形状相同。」只在远处相同。靠近源时，形状就有差别，到了源的中间，连方向都相反。
- 「远处的磁场和电流环的形状有关。」只要:term[磁矩]{id="physics.electromagnetism.magnetic-moment"}相同，形状不同的小电流环在远处的磁场几乎相同。形状的影响随距离衰减得更快。
- 「磁偶极子在匀强磁场里会被拉向某个方向。」匀强磁场里只有力矩，没有合力。磁场不均匀时才有合力。
