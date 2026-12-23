---
id: physics.electromagnetism.electrostatic-energy
title: |
  静电场的能量
goal: |
  会求电荷系的静电能，并把它写成电场能量密度$\frac{\varepsilon_0}{2}E^2$的积分。
prerequisites: [physics.electromagnetism.conductors, physics.electromagnetism.gauss-differential]
minutes: 41
summary: |
  连续分布时，静电能是$\frac{\varepsilon_0}{2}E^2$的全空间积分，能量在电场里。
status: reviewed
---

## 这一节要回答的问题

一个铀核裂成两半，放出约两亿:term[电子伏特]{id="physics.electromagnetism.electron-volt"}（electron volt）的能量，大家叫它核能。可是核力（nuclear force）把质子和中子拉在一起，裂开时反而要克服它。那么这份能量是从哪里来的？

先问一个更基本的问题。把一组:term[电荷]{id="physics.electromagnetism.electric-charge"}（electric charge）从彼此离得很远的地方搬到一起，要做多少功？这份能量放在哪里，是在电荷上，还是在它们周围的:term[电场]{id="physics.electromagnetism.electric-field"}（electric field）里？

[电容器](lesson:physics.electromagnetism.capacitors)一节里，:term[平行板电容器]{id="physics.electromagnetism.capacitor"}（parallel-plate capacitor）的能量正好是$\frac{\varepsilon_0}{2}E^2$乘以两板之间的体积。别的电荷分布也这样吗？

## 讲解

### 点电荷系的静电能

先放下:term[点电荷]{id="physics.electromagnetism.point-charge"}（point charge）$q_1$，周围还没有:term[电场]{id="physics.electromagnetism.electric-field"}，不用做功。再把$q_2$从无穷远搬到离$q_1$为$r_{12}$处。外力做的功是$q_2$乘以$q_1$在那里的:term[电势]{id="physics.electromagnetism.electric-potential"}（electric potential），即$\frac{1}{4\pi\varepsilon_0}\frac{q_1q_2}{r_{12}}$。

再搬$q_3$，要克服前两个的电场，做功

$$
\frac{1}{4\pi\varepsilon_0}\Bigl(\frac{q_1q_3}{r_{13}}+\frac{q_2q_3}{r_{23}}\Bigr).
$$

依此类推，每一对:term[电荷]{id="physics.electromagnetism.electric-charge"}贡献一项。

::anchor{id="def-electrostatic-energy"}
把一组电荷从彼此相距无穷远、静止的状态，慢慢搬到现在的位置，外力做的总功叫作这组电荷的:term[静电能]{id="physics.electromagnetism.electrostatic-energy"}（electrostatic energy）$U$。对真空里的点电荷系，${U=\sum_{i<j}\frac{1}{4\pi\varepsilon_0}\frac{q_iq_j}{r_{ij}}}$，$r_{ij}$是$q_i$和$q_j$之间的距离。

读法：每两个电荷算一次，全部加起来。点电荷本身当作现成的，不算把它造出来要做的功。

为什么这样定义：静电力是保守力。慢慢搬时，外力做的功和搬运的顺序、路径都无关，只由最后的位置决定。所以它就是这组电荷的:term[电势能]{id="physics.electromagnetism.potential-energy"}（electric potential energy）。每一对电荷算一次，正是[电势](lesson:physics.electromagnetism.electric-potential)一节第 8 题说的两者共有的相互作用能。

边界情况：同号电荷的这一项为正，推到一起要做功。异号电荷的这一项为负，它们自己会靠拢。

::anchor{id="thm-energy-sum"}
定理（静电能的另一种写法）：取无穷远处电势为零。点电荷系的静电能是${U=\frac12\sum_iq_i\varphi_i}$，$\varphi_i$是除$q_i$以外的电荷在$q_i$处产生的电势。电荷连续分布在有限区域里、:term[体电荷密度]{id="physics.electromagnetism.charge-density"}（volume charge density）$\rho$处处有限时，${U=\frac12\int\rho\varphi\,\dd V}$，$\varphi$是全部电荷的电势。

读法：每个电荷乘上它所在处的电势，加起来，再折半。

证明思路：把$\varphi_i$写开，

$$
\frac12\sum_iq_i\varphi_i=\frac12\sum_i\sum_{j\ne i}\frac{1}{4\pi\varepsilon_0}\frac{q_iq_j}{r_{ij}}.
$$

每一对在两个求和里出现两次，乘以$\frac12$，正好每对一次。

连续分布时，把求和换成积分。一小块电荷自己在自己所在处产生的电势，随这一块变小而趋于零，所以不用特意扣掉。电荷铺在表面上时，把体电荷换成面电荷，道理一样。

:term[导体]{id="physics.electromagnetism.conductor"}（conductor）上的电势处处相同，积分就变成$\frac12\sum_kQ_k\varphi_k$，对每个导体求和。:term[电容器]{id="physics.electromagnetism.capacitor"}（capacitor）的两个极板（plate）带$\pm Q$，得到$\frac12Q(\varphi_+-\varphi_-)$，正是[电容器储存的能量](lesson:physics.electromagnetism.capacitors#thm-capacitor-energy)。

### 能量密度

把${\rho=\varepsilon_0\divg\vb E}$代进$\frac12\int\rho\varphi\,\dd V$，里面出现$\varphi\divg\vb E$。在直角坐标里逐项用乘积的求导法则，${\divg(\varphi\vb E)=\varphi\divg\vb E+\vb E\cdot\nabla\varphi}$。又有${\nabla\varphi=-\vb E}$，所以

$$
\varphi\divg\vb E=\divg(\varphi\vb E)+E^2 .
$$

::anchor{id="thm-field-energy"}
定理（:term[静电能]{id="physics.electromagnetism.electrostatic-energy"}写成:term[电场]{id="physics.electromagnetism.electric-field"}的积分）：真空里，:term[电荷]{id="physics.electromagnetism.electric-charge"}连续分布在有限区域里，:term[体电荷密度]{id="physics.electromagnetism.charge-density"}处处有限。那么${U=\frac{\varepsilon_0}{2}\int E^2\,\dd V}$，积分遍及全空间。

读法：不必知道电荷在哪里，只看每一处的电场有多强，就能算出总的能量。

证明思路：取一个很大的球$V$，在里面积分，

$$
U=\frac{\varepsilon_0}{2}\int_V\bigl[\divg(\varphi\vb E)+E^2\bigr]\dd V .
$$

前一项由散度定理（divergence theorem）化成球面上的$\oint\varphi\vb E\cdot\dd\vb a$。球的半径$R$很大时，$\varphi\vb E$至少像$\frac{1}{R^3}$那样衰减。球面积只按$R^2$增大，所以这一项趋于零。剩下的就是定理里的积分。

边界情况：电荷铺在一个面上时，例如在:term[导体]{id="physics.electromagnetism.conductor"}表面，体电荷密度不再有限，定理仍然成立。把这个面看成很薄的一层，层里的电场有限，体积却趋于零，对积分没有贡献。

::anchor{id="def-energy-density"}
真空里，单位体积的电场储存的能量${u=\frac{\varepsilon_0}{2}E^2}$，叫作电场的:term[能量密度]{id="physics.electromagnetism.energy-density"}（energy density），单位是$\mathrm{J/m^3}$。

为什么这样定义：静电学里，能量写成$\frac12\int\rho\varphi\,\dd V$还是$\int u\,\dd V$，总数一样。前者把能量算在电荷所在的地方，后者算在有电场的地方。

要分出哪一种说法对，得看电荷动起来以后。:term[电磁波]{id="physics.electromagnetism.em-wave"}（electromagnetic wave）离开了电荷，照样带着能量（见[电场](lesson:physics.electromagnetism.electric-field)一节）。只有后一种说法讲得通，所以说能量储存在场里。

边界情况：$u$处处不小于零，可两个异号:term[点电荷]{id="physics.electromagnetism.point-charge"}的静电能是负的。这矛盾吗？先算一算单个点电荷，再到第 7 题里回答。

单个点电荷的电场是${E=\frac{1}{4\pi\varepsilon_0}\frac{q}{r^2}}$，对全空间积分，

$$
\int_0^\infty\frac{\varepsilon_0}{2}E^2\cdot4\pi r^2\,\dd r=\frac{q^2}{8\pi\varepsilon_0}\int_0^\infty\frac{\dd r}{r^2}.
$$

它在${r\to0}$处发散，结果是无穷大。这里面包含了把这个点电荷本身「攒」起来要做的功。

::anchor{id="def-self-energy"}
一个带电体单独存在时，它自己的电场的能量，叫作它的自能（self-energy）。

读法：把零散的电荷攒成这个带电体要做的功。点电荷的自能是无穷大，有一定大小的带电球，自能是有限的（例 1）。

用$\sum_{i<j}$写的静电能只算点电荷之间的相互作用，不含自能，用$\int u\,\dd V$算就含自能。体电荷密度有限的连续分布没有这个差别，$\frac12\int\rho\varphi\,\dd V$和$\int u\,\dd V$都含自能，完全一样。

## 几何图像

:::anim{component="function-plot"}
range: { x: [0, 4], y: [0, 4.2] }
functions:
  - expr: "min(x^4/R^6, 1/x^2)"
    label: |
      均匀带电的球体
  - expr: "(1 + sign(x - R))/2/x^2"
    label: |
      均匀带电的球面
sliders:
  - name: R
    min: 0.5
    max: 1.5
    step: 0.25
    default: 1
    label: |
      半径$R$
:::

均匀带电的球体和球面，总:term[电荷]{id="physics.electromagnetism.electric-charge"}都是$Q$。动画画的是:term[电场]{id="physics.electromagnetism.electric-field"}的能量在离中心不同距离处的分布。

横轴是到中心的距离$r$（图上写作$x$）。纵轴是$4\pi r^2u$，就是薄球壳里的能量除以球壳的厚度，以$\frac{Q^2}{8\pi\varepsilon_0}$除以长度单位的平方为单位。曲线下的面积就是:term[静电能]{id="physics.electromagnetism.electrostatic-energy"}。

两者在外面一样，都按$\frac{1}{r^2}$衰减。球体里面还有一部分电场，多出一块能量。半径越小，能量越集中在中心附近，总能量也越大。

## 例题

### 例 1　均匀带电球体的静电能

真空里，半径为$R$的球体均匀带电$Q$，求它的:term[静电能]{id="physics.electromagnetism.electrostatic-energy"}。先按定义一层一层地搬:term[电荷]{id="physics.electromagnetism.electric-charge"}，再用:term[能量密度]{id="physics.electromagnetism.energy-density"}核对。

**为什么想到这么做**：按定义，要从无穷远搬来一层层薄球壳。每次搬的电荷，落在已经攒好的小球表面上，那里的:term[电势]{id="physics.electromagnetism.electric-potential"}是知道的。:term[电场]{id="physics.electromagnetism.electric-field"}里外都已知，能量密度的积分也不难。

**推导**：攒到半径$r$时，小球带电$Q\frac{r^3}{R^3}$，表面的电势是$\frac{1}{4\pi\varepsilon_0}\frac{Qr^2}{R^3}$。再搬来$\dd q=\frac{3Qr^2}{R^3}\dd r$，做的功是两者相乘。从零积到$R$：

$$
U=\int_0^R\frac{1}{4\pi\varepsilon_0}\frac{3Q^2r^4}{R^6}\,\dd r=\frac35\cdot\frac{1}{4\pi\varepsilon_0}\frac{Q^2}{R}.
$$

再用能量密度算。球里${E=\frac{1}{4\pi\varepsilon_0}\frac{Qr}{R^3}}$，积分得$\frac{1}{4\pi\varepsilon_0}\frac{Q^2}{10R}$。球外${E=\frac{1}{4\pi\varepsilon_0}\frac{Q}{r^2}}$，积分得$\frac{1}{4\pi\varepsilon_0}\frac{Q^2}{2R}$。两部分相加，也是$\frac35\cdot\frac{1}{4\pi\varepsilon_0}\frac{Q^2}{R}$。

能量的六分之五在球外面的空间里，球里只有六分之一。

现在回答开头的问题。把铀核近似当作均匀带电的球，它有 92 个质子，半径约$7.4\times10^{-15}\,\mathrm m$。代进去，静电能约十亿:term[电子伏特]{id="physics.electromagnetism.electron-volt"}。

设它裂成两个一样的小球，总体积不变。每个带一半电荷，半径变为原来的$2^{-1/3}$倍，两个加起来是原来的

$$
2\times\frac{(1/2)^2}{2^{-1/3}}=2^{-2/3}\approx0.63
$$

倍。静电能少了三亿多电子伏特，其中一部分用来克服核力，剩下的约两亿放了出来。所以裂变放出的能量，来自挤在一起的质子互相排斥的静电能。这是粗略的估算，真实的铀核多半裂成一大一小两块。

### 例 2　孤立导体球的静电能

真空里，半径为$R$的孤立:term[导体]{id="physics.electromagnetism.conductor"}球带电$Q$。用$\frac12\sum_kQ_k\varphi_k$和:term[电场]{id="physics.electromagnetism.electric-field"}的能量，各算一次它的:term[静电能]{id="physics.electromagnetism.electrostatic-energy"}。

**为什么想到这么做**：导体上的:term[电势]{id="physics.electromagnetism.electric-potential"}处处相同，第一种写法只要知道这个电势。电场只在球外，和:term[点电荷]{id="physics.electromagnetism.point-charge"}的一样。

**推导**：导体球的电势是$\frac{1}{4\pi\varepsilon_0}\frac QR$，所以${U=\frac12Q\varphi=\frac{1}{8\pi\varepsilon_0}\frac{Q^2}{R}}$。电场的能量是

$$
\int_R^\infty\frac{\varepsilon_0}{2}\Bigl(\frac{1}{4\pi\varepsilon_0}\frac{Q}{r^2}\Bigr)^2\cdot4\pi r^2\,\dd r=\frac{1}{8\pi\varepsilon_0}\frac{Q^2}{R},
$$

一样。

它是:term[电荷]{id="physics.electromagnetism.electric-charge"}、半径都相同的均匀带电球体（例 1）的六分之五。外面的电场没有差别，少的正是球里面的那一份。电荷能自由移动时，会全部跑到表面上，能量就降了下来。

## 常见误区

- 「:term[静电能]{id="physics.electromagnetism.electrostatic-energy"}是$\sum_iq_i\varphi_i$。」这样每一对:term[电荷]{id="physics.electromagnetism.electric-charge"}算了两次，要乘以$\frac12$。
- 「两个:term[电场]{id="physics.electromagnetism.electric-field"}叠加，能量也相加。」:term[能量密度]{id="physics.electromagnetism.energy-density"}和$E^2$成正比。$(\vb E_1+\vb E_2)^2$里多出交叉项$2\vb E_1\cdot\vb E_2$，它的积分一般不是零（第 5 题）。
- 「能量密度处处非负，所以两个异号:term[点电荷]{id="physics.electromagnetism.point-charge"}的静电能不可能是负的。」照定义一算，它就是负的。能量密度的积分和它不是同一个数，差在哪里，见第 7 题。
- 「静电学的公式已经证明，能量储存在电场里。」静电学里两种说法给出同样的总数，分不出能量在哪里。要到电磁场（electromagnetic field）随时间变化时，才看得出只有「在场里」讲得通，见[坡印亭定理](lesson:physics.electromagnetism.poynting-theorem)。
