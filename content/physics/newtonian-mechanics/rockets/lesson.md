---
id: physics.newtonian-mechanics.rockets
title: |
  火箭与变质量系统
goal: |
  会推导火箭方程，并求火箭的末速度。
prerequisites: [physics.newtonian-mechanics.momentum-conservation, math.ode.separable, physics.newtonian-mechanics.common-forces]
minutes: 35
summary: |
  不受外力时，火箭速度的增加是排气速度乘$\ln\frac{m_0}m$。
status: reviewed
---

## 这一节要回答的问题

1920 年，《纽约时报》的社论嘲笑火箭先驱戈达德（Robert Goddard）。它说，太空里没有东西可以推，火箭到了那里就没法加速。1969 年，阿波罗 11 号已经在飞往月球的路上，这家报纸才登出更正。

没有东西可推，火箭靠什么加速？喷出的燃气每秒走几千米，火箭自己能不能飞得比这还快？

## 讲解

### 反冲

开枪时，子弹往前飞，枪身往后撞肩膀。两个人在冰面上互推，也各自往后滑开。

::anchor{id="def-recoil"}
原来静止的物体在:term[内力]{id="physics.newtonian-mechanics.internal-force"}（internal force）作用下分成两部分，:term[外力]{id="physics.newtonian-mechanics.external-force"}（external force）可以忽略时，总:term[动量]{id="physics.newtonian-mechanics.momentum"}（momentum）仍然为零，$m_1\vb v_1+m_2\vb v_2=\vb 0$。两部分朝相反的方向运动，:term[速度]{id="physics.newtonian-mechanics.velocity"}（velocity）的大小和:term[质量]{id="physics.newtonian-mechanics.mass"}（mass）成反比，这叫作:term[反冲]{id="physics.newtonian-mechanics.recoil"}（recoil）。

读法：一部分往前冲，另一部分就往后退，轻的那部分快。

为什么这样定义：这类现象只看总动量就能算，不用知道中间的:term[力]{id="physics.newtonian-mechanics.force"}（force）有多大。火箭把燃气一小份一小份地向后喷出，就是连续不断的反冲。

边界情况：原来在运动的物体分成两部分，两部分的动量之和等于原来的动量。它们不一定朝相反的方向运动。

### 变质量系统

::anchor{id="def-variable-mass"}
不断有一部分:term[质量]{id="physics.newtonian-mechanics.mass"}离开或并入、自身质量随时间变化的物体，叫作:term[变质量系统]{id="physics.newtonian-mechanics.variable-mass-system"}（variable-mass system），例如喷气的火箭、在雨中不断接住雨水的敞篷车。

读法：前一刻和后一刻的火箭，已经不是同样多的东西了。

为什么这样定义：:term[牛顿第二定律]{id="physics.newtonian-mechanics.newtons-second-law"}（Newton's second law）是对质量不变的质点说的。质量在变时，不能直接把$\dv{(m\vb v)}t$当作:term[合力]{id="physics.newtonian-mechanics.net-force"}（net force）。

办法是把这段时间里离开或并入的那一小部分也算进来。这样得到的系统质量不变，没有:term[外力]{id="physics.newtonian-mechanics.external-force"}时就可以用:term[动量守恒]{id="physics.newtonian-mechanics.conservation-of-momentum"}（conservation of momentum）。

边界情况：一辆车在光滑轨道上滑行，沙子从车底漏出去。沙子离开时和车的:term[速度]{id="physics.newtonian-mechanics.velocity"}相同，带走的正是自己原有的那份:term[动量]{id="physics.newtonian-mechanics.momentum"}，所以车的速度不变。照搬「$mv$不变」，就会错算成车越来越快。

### 火箭的运动方程

火箭沿$x$轴飞行，不受:term[外力]{id="physics.newtonian-mechanics.external-force"}。$t$时刻，火箭连同剩下的燃料，:term[质量]{id="physics.newtonian-mechanics.mass"}是$m$，:term[速度]{id="physics.newtonian-mechanics.velocity"}是$v$。

在$\dd t$里，它向后喷出质量为$\dd m'$的燃气，自己的速度变成$v+\dd v$。燃气离开时相对火箭的速度是$-u$，相对地面就是$v+\dd v-u$。

火箭和这份燃气合起来，用:term[动量守恒]{id="physics.newtonian-mechanics.conservation-of-momentum"}：

$$
mv=(m-\dd m')(v+\dd v)+\dd m'(v+\dd v-u) .
$$

展开以后，两边的$mv$消去，含$\dd m'(v+\dd v)$的两项也消去，剩下${m\,\dd v=u\,\dd m'}$。火箭的质量减少了$\dd m'$，即${\dd m=-\dd m'}$，所以

$$
m\dv vt=-u\dv mt .
$$

::anchor{id="def-thrust"}
燃气离开火箭时，相对火箭的速度大小$u$叫作:term[排气速度]{id="physics.newtonian-mechanics.exhaust-velocity"}（exhaust velocity）。火箭的质量$m$随时间减小，$-u\dv mt=u\Bigl|\dv mt\Bigr|$叫作火箭的:term[推力]{id="physics.newtonian-mechanics.thrust"}（thrust）。

读法：每秒喷出的质量，乘上喷出的快慢，就是推力。

为什么这样定义：上面的方程写成${m\dv vt=u\bigl|\dv mt\bigr|}$，和:term[牛顿第二定律]{id="physics.newtonian-mechanics.newtons-second-law"}的样子相同。推力就像一个推着火箭的:term[力]{id="physics.newtonian-mechanics.force"}。

它其实是燃气对火箭的反作用。火箭每秒把质量$\bigl|\dv mt\bigr|$的燃气向后加速到相对速度$u$，用的力正是$u\bigl|\dv mt\bigr|$。燃气就以同样大的力向前推火箭。

那篇社论就错在这里。火箭推的是自己带着的燃气，用不着周围有空气，在真空里照样有推力。

边界情况：真实的发动机，燃气在喷口处还没有完全散开，会再顶火箭一把。工程上把这一份折算进$u$，这里不细算。

### 火箭方程

::anchor{id="thm-rocket-equation"}
定理（火箭方程，rocket equation，也叫齐奥尔科夫斯基公式，Tsiolkovsky rocket equation）：在:term[惯性系]{id="physics.newtonian-mechanics.inertial-frame"}（inertial frame）里，设火箭不受:term[外力]{id="physics.newtonian-mechanics.external-force"}，燃气始终沿同一条直线向后喷出，:term[排气速度]{id="physics.newtonian-mechanics.exhaust-velocity"}$u$不变。:term[质量]{id="physics.newtonian-mechanics.mass"}从$m_0$减到$m$，:term[速度]{id="physics.newtonian-mechanics.velocity"}就从$v_0$增加到$v=v_0+u\ln\frac{m_0}m$。

:::proof
**证明思路**：${m\dv vt=-u\dv mt}$是一个可分离变量的方程（separable equation），两边除以$m$：

$$
\dv vt=-\frac um\dv mt .
$$

由链式法则（chain rule），右边是$-u\ln m$对$t$的导数。所以$v+u\ln m$不随时间变化，一直等于开始时的值：

$$
v+u\ln m=v_0+u\ln m_0 .
$$

移项就是要证的式子。
:::

读法：速度增加多少，只看排气速度和质量比（mass ratio）$\frac{m_0}m$。式子里没有时间，所以和燃料烧得快慢无关。

火箭能不能比喷出的燃气还快？能。质量比超过${e\approx2.72}$，速度的增加就超过$u$。

不过对数增长得很慢。要增加$3u$，质量比得是${e^3\approx20}$，燃料要占起飞质量的$95\%$。

真实的火箭做成多级（multistage），一级的燃料烧完，就把它的空壳扔掉。这样能快多少，见第 5 题。

边界情况：有:term[重力]{id="physics.newtonian-mechanics.weight"}（weight）时，速度的增加要少一些，见例 2。

## 几何图像

![火箭喷气前后的速度。上面一行是 t 时刻：质量为 m 的火箭以速度 v 向右飞。下面一行是 t 加 Δt 时刻：火箭的质量少了 Δm′，速度增大到 v 加 Δv；它后面的一团燃气 Δm′ 相对地面以较小的速度向左运动。右边是两条相对地面的速度数轴：上面一条只有火箭的速度；下面一条上火箭的速度向右、燃气的速度向左，两个箭头末端之间的距离标为 u，就是燃气相对火箭的速度。速度箭头按同一比例画，Δm′ 取 m 的十分之一](rocket.svg)

图里喷出的燃气，:term[质量]{id="physics.newtonian-mechanics.mass"}取火箭的十分之一。所以$\Delta v$也是$u$的十分之一。

燃气相对火箭总是向后喷出，相对地面却未必向后。火箭的:term[速度]{id="physics.newtonian-mechanics.velocity"}超过$u$以后，喷出的燃气相对地面也向前运动，只是比火箭慢。不管哪种情况，火箭和燃气的总:term[动量]{id="physics.newtonian-mechanics.momentum"}都不变。

## 例题

### 例 1　单级火箭够不够快

一枚火箭的:term[排气速度]{id="physics.newtonian-mechanics.exhaust-velocity"}是$3.0\,\mathrm{km/s}$，燃料占:term[起飞质量]{id="physics.newtonian-mechanics.mass"}的$90\%$。不计:term[外力]{id="physics.newtonian-mechanics.external-force"}，它从静止出发，燃料烧完时:term[速度]{id="physics.newtonian-mechanics.velocity"}是多少？

绕地球表面附近做圆周运动，需要约$7.9\,\mathrm{km/s}$（见[万有引力定律](lesson:physics.newtonian-mechanics.gravitation)），它够吗？

**为什么想到这么做**：不计外力，直接用火箭方程。燃料烧完时只剩起飞质量的$10\%$，质量比是 10。

**推导**：${v=3.0\,\mathrm{km/s}\times\ln10\approx6.9\,\mathrm{km/s}}$，不到$7.9\,\mathrm{km/s}$。

燃料占了九成，还是不够快。实际上还要克服地球的吸引和空气的阻碍，差得更多。所以单级的化学火箭很难把东西送上轨道，要用多级火箭。

### 例 2　竖直起飞

火箭竖直起飞，:term[起飞质量]{id="physics.newtonian-mechanics.mass"}$1.0\times10^4\,\mathrm{kg}$，每秒喷出$100\,\mathrm{kg}$燃气，:term[排气速度]{id="physics.newtonian-mechanics.exhaust-velocity"}$2.5\,\mathrm{km/s}$。空气的影响可以忽略，$g$取$9.8\,\mathrm{m/s^2}$且不随高度变化。

起飞时的:term[推力]{id="physics.newtonian-mechanics.thrust"}和:term[重力]{id="physics.newtonian-mechanics.weight"}各是多少？$60\,\mathrm s$末火箭的:term[速度]{id="physics.newtonian-mechanics.velocity"}多大？

**为什么想到这么做**：有重力时，火箭和燃气的总:term[动量]{id="physics.newtonian-mechanics.momentum"}不再守恒，它的变化率[等于外力](lesson:physics.newtonian-mechanics.momentum-conservation#thm-cm-motion)。取向上为正，:term[运动方程]{id="physics.newtonian-mechanics.equation-of-motion"}（equation of motion）的右边就多出$-mg$：

$$
m\dv vt=u\Bigl|\dv mt\Bigr|-mg .
$$

两边除以$m$，速度的变化率就是火箭方程里的那一项减去$g$。

**推导**：起飞时推力是${2500\times100\,\mathrm N=2.5\times10^5\,\mathrm N}$，重力是$9.8\times10^4\,\mathrm N$。推力比重力大，火箭能起飞。

再求速度。把${\dv vt=-\frac um\dv mt-g}$对时间积分，得到${v=u\ln\frac{m_0}m-gt}$。$60\,\mathrm s$末，火箭还剩$4000\,\mathrm{kg}$，所以

$$
v=2500\ln2.5\,\mathrm{m/s}-9.8\times60\,\mathrm{m/s}\approx1.70\times10^3\,\mathrm{m/s} .
$$

不计重力时，这么多燃料能让火箭加速到约$2290\,\mathrm{m/s}$。现在少了$588\,\mathrm{m/s}$，约是四分之一。少掉的$gt$叫作重力损失（gravity loss），怎样减小它，见第 7 题。

## 常见误区

- 「火箭靠喷出的燃气推开周围的空气前进，在真空里就飞不动了。」:term[推力]{id="physics.newtonian-mechanics.thrust"}来自燃气对火箭的反作用，和外面有没有空气无关。
- 「火箭的:term[速度]{id="physics.newtonian-mechanics.velocity"}不会超过:term[排气速度]{id="physics.newtonian-mechanics.exhaust-velocity"}。」排气速度是燃气相对火箭的速度，不是火箭速度的上限。火箭飞得再快，燃气仍以$u$相对它向后喷，照样推它。
- 「:term[质量]{id="physics.newtonian-mechanics.mass"}在变的物体，也可以用$\vb F=\dv{(m\vb v)}t$。」质量不变时它对，质量在变时一般不对。:term[变质量系统]{id="physics.newtonian-mechanics.variable-mass-system"}要把离开或并入的部分算进来，见讲解里漏沙的车。
