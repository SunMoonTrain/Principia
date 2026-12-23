---
id: physics.newtonian-mechanics.friction
title: |
  摩擦力
goal: |
  会区分静摩擦力和滑动摩擦力，求出它们的大小和方向，并解有摩擦的斜面、连接体和平路转弯问题。
prerequisites: [physics.newtonian-mechanics.free-body-diagrams, physics.newtonian-mechanics.circular-dynamics]
minutes: 33
summary: |
  静摩擦力需要多少给多少，最大$\mu_{\mathrm s}N$；滑动摩擦力是$\mu_{\mathrm k}N$。
status: reviewed
---

## 这一节要回答的问题

推一个很重的箱子，轻轻推，推不动，加一把劲，还是不动。再加，到某个程度，箱子突然动了，动起来以后反而好推一些。箱子不动的时候，地面拦它的:term[力]{id="physics.newtonian-mechanics.force"}（force）有多大？拦得住的力有没有一个顶？

汽车在平路上转弯，也要靠地面给的力。没有这个力提供:term[向心力]{id="physics.newtonian-mechanics.centripetal-force"}（centripetal force），车就只能直着冲出去。路面结了冰，要开得多慢才转得过去？

## 讲解

### 摩擦力和静摩擦力

推箱子时，地面沿着水平方向拦它。:term[支持力]{id="physics.newtonian-mechanics.normal-force"}（normal force）只管垂直于接触面的方向，管不到这里。沿着接触面的作用，要另外起个名字。

::anchor{id="def-friction"}
两个互相接触的物体之间，沿着接触面、阻碍它们相对滑动的:term[力]{id="physics.newtonian-mechanics.force"}，叫作:term[摩擦力]{id="physics.newtonian-mechanics.friction"}（friction）。两者相对静止时，叫作:term[静摩擦力]{id="physics.newtonian-mechanics.static-friction"}（static friction）。两者相对滑动时，叫作:term[滑动摩擦力]{id="physics.newtonian-mechanics.kinetic-friction"}（kinetic friction）。

读法：有滑动的趋势而没有滑，受的是静摩擦力。已经在滑，受的是滑动摩擦力。

为什么强调「相对」：它拦的是两个物体之间的滑动。所以判断方向时，要看一个物体相对另一个怎样动，不看它们各自对地面怎样动。

边界情况：水平传送带向前加速，上面的货物没有打滑。货物受的静摩擦力向前，正是它带着货物加速。这时摩擦力没有拦着货物前进，反而推它前进。

再看静摩擦力有多大。慢慢加大推箱子的力，箱子不动，它受的:term[合力]{id="physics.newtonian-mechanics.net-force"}（net force）就是零。由:term[牛顿第二定律]{id="physics.newtonian-mechanics.newtons-second-law"}（Newton's second law），静摩擦力和你推的力一样大，方向相反。

你加力，它跟着加。推到某个值，箱子突然动了，说明它有一个上限。

::anchor{id="def-max-static"}
静摩擦力的大小不是固定的。它正好等于让两个物体保持相对静止所需要的值，但有一个上限${f_{\max}=\mu_{\mathrm s}N}$，叫作:term[最大静摩擦力]{id="physics.newtonian-mechanics.maximum-static-friction"}（maximum static friction）。这里$N$是两者之间的支持力，$\mu_{\mathrm s}$叫作:term[静摩擦因数]{id="physics.newtonian-mechanics.coefficient-of-static-friction"}（coefficient of static friction）。

读法：需要多少给多少，给到顶为止。

为什么上限写成$\mu_{\mathrm s}N$：实验发现，它和压紧两者的支持力成正比，和接触面积几乎无关。比例系数看的是两个表面是什么材料、什么状况。

边界情况：没有相对滑动的趋势时，静摩擦力是零。静止在水平桌面上的书就是这样。

### 滑动摩擦力

::anchor{id="def-kinetic"}
两个物体相对滑动时，:term[滑动摩擦力]{id="physics.newtonian-mechanics.kinetic-friction"}的大小是${f=\mu_{\mathrm k}N}$，方向和物体相对接触面的:term[速度]{id="physics.newtonian-mechanics.velocity"}（velocity）相反。$\mu_{\mathrm k}$叫作:term[动摩擦因数]{id="physics.newtonian-mechanics.coefficient-of-kinetic-friction"}（coefficient of kinetic friction），一般比$\mu_{\mathrm s}$略小。

读法：一旦滑起来，它的大小就只看:term[支持力]{id="physics.newtonian-mechanics.normal-force"}。你水平地推，用力大些小些，它都不变。

为什么这样定义：实验发现，滑动摩擦力主要和支持力成正比。滑得多快、接触面积多大，影响都不大。所以一个系数就够描述。

开头的箱子动起来以后好推一些，就是因为${\mu_{\mathrm k}<\mu_{\mathrm s}}$。让它动，要顶过$\mu_{\mathrm s}N$。动了以后，顶住$\mu_{\mathrm k}N$就能匀速前进。

边界情况：这只是近似的经验规律。速度很大、接触面有润滑，或者接触面很软时，都可能不准。

### 先判断滑不滑

遇到:term[摩擦力]{id="physics.newtonian-mechanics.friction"}，先看两个物体这时有没有相对滑动。

- 已经在滑：大小就是$\mu_{\mathrm k}N$，方向和相对滑动的方向相反。
- 原来相对静止：先假设它们继续相对静止。画出:term[受力图]{id="physics.newtonian-mechanics.free-body-diagram"}（free-body diagram），用牛顿定律算出需要的:term[静摩擦力]{id="physics.newtonian-mechanics.static-friction"}$f$，再和上限比。

算出的$f$可正可负，正负表示方向，比的是绝对值。${|f|\le\mu_{\mathrm s}N}$时，假设成立，摩擦力就是$f$。超过了，两者就开始相对滑动，摩擦力改用$\mu_{\mathrm k}N$。

滑着滑着停下来的那一刻，要照第二条重新判断一次。

## 几何图像

:::anim{component="function-plot"}
range: { x: [0, 12], y: [0, 9.5] }
functions:
  - expr: "x + 0*sqrt(10*s - x)"
    label: |
      静摩擦力（木块静止）
  - expr: "10*s*r + 0*sqrt(x - 10*s)"
    label: |
      滑动摩擦力（木块滑动）
sliders:
  - name: s
    min: 0.3
    max: 0.8
    step: 0.05
    default: 0.5
    label: |
      静摩擦因数$\mu_{\mathrm s}$
  - name: r
    min: 0.5
    max: 1
    step: 0.05
    default: 0.8
    label: |
      动摩擦因数和静摩擦因数之比$\frac{\mu_{\mathrm k}}{\mu_{\mathrm s}}$
:::

水平地面上放着一个木块，地面对它的:term[支持力]{id="physics.newtonian-mechanics.normal-force"}是$10\,\mathrm N$。用水平的绳子拉它，慢慢加大:term[拉力]{id="physics.newtonian-mechanics.tension"}（tension）。横轴是拉力（图上写作$x$），纵轴是:term[摩擦力]{id="physics.newtonian-mechanics.friction"}的大小，单位都是$\mathrm N$。

- 拉力不超过:term[最大静摩擦力]{id="physics.newtonian-mechanics.maximum-static-friction"}$10\mu_{\mathrm s}$时，木块不动。:term[静摩擦力]{id="physics.newtonian-mechanics.static-friction"}等于拉力，图上是一条斜率为$1$的直线。
- 拉力一超过它，木块就滑动。摩擦力突然降到$10\mu_{\mathrm k}$，以后不再随拉力变化。

把两个因数之比拖到$1$，突然下降的那一截就没有了。

## 例题

### 例 1　斜面上的木块什么时候开始滑

木块放在木板上，木板的倾角可以调节。两者之间${\mu_{\mathrm s}=0.50}$，${\mu_{\mathrm k}=0.40}$。$g$取$9.8\,\mathrm{m/s^2}$。

慢慢抬高木板，倾角多大时木块开始滑动？抬到$30^\circ$时，木块下滑的:term[加速度]{id="physics.newtonian-mechanics.acceleration"}（acceleration）多大？

**为什么想到这么做**：木块原来静止。先假设它继续静止，算出需要的:term[静摩擦力]{id="physics.newtonian-mechanics.static-friction"}，和:term[最大静摩擦力]{id="physics.newtonian-mechanics.maximum-static-friction"}比。滑动以后，就改用:term[滑动摩擦力]{id="physics.newtonian-mechanics.kinetic-friction"}。

**推导**：木块静止时，沿斜面和垂直于斜面，:term[力]{id="physics.newtonian-mechanics.force"}各自平衡：

$$
f=mg\sin\theta,\qquad N=mg\cos\theta .
$$

需要的静摩擦力不超过$\mu_{\mathrm s}N$，就是${\tan\theta\le\mu_{\mathrm s}}$。所以倾角超过$\arctan0.50\approx26.6^\circ$时，木块开始滑。

:term[质量]{id="physics.newtonian-mechanics.mass"}（mass）约掉了，木块多重都一样。量出这个角，就量出了:term[静摩擦因数]{id="physics.newtonian-mechanics.coefficient-of-static-friction"}。

$30^\circ$时木块已经在滑，:term[摩擦力]{id="physics.newtonian-mechanics.friction"}沿斜面向上，大小是$\mu_{\mathrm k}mg\cos30^\circ$：

$$
ma=mg\sin30^\circ-\mu_{\mathrm k}mg\cos30^\circ .
$$

所以

$$
a=9.8\times(0.500-0.40\times0.866)\approx1.5\,\mathrm{m/s^2} .
$$

斜面光滑时，加速度是$4.9\,\mathrm{m/s^2}$。摩擦力抵掉了三分之二还多。

### 例 2　平路转弯的最大速率

汽车在水平弯道上转弯，弯道的半径是$50\,\mathrm m$。轮胎和路面之间${\mu_{\mathrm s}=0.60}$，$g$取$9.8\,\mathrm{m/s^2}$。汽车不打滑的最大:term[速率]{id="physics.newtonian-mechanics.speed"}（speed）是多少？路面结冰，$\mu_{\mathrm s}$降到$0.10$时呢？

**为什么想到这么做**：轮胎没有往侧面滑，所以侧向受的是:term[静摩擦力]{id="physics.newtonian-mechanics.static-friction"}。它指向弯道内侧，就是:term[向心力]{id="physics.newtonian-mechanics.centripetal-force"}。它不能超过:term[最大静摩擦力]{id="physics.newtonian-mechanics.maximum-static-friction"}，速率也就有了上限。

**推导**：竖直方向${N=mg}$，水平方向

$$
\frac{mv^2}R=f\le\mu_{\mathrm s}mg .
$$

:term[质量]{id="physics.newtonian-mechanics.mass"}约掉，得

$$
v_{\max}=\sqrt{\mu_{\mathrm s}gR}=\sqrt{0.60\times9.8\times50}\approx17.1\,\mathrm{m/s} ,
$$

约$62\,\mathrm{km/h}$。结冰时是

$$
\sqrt{0.10\times9.8\times50}=7.0\,\mathrm{m/s} ,
$$

约$25\,\mathrm{km/h}$，和骑得快一些的自行车差不多。

再快一点，弯就转不过去。路面给不出那么大的:term[力]{id="physics.newtonian-mechanics.force"}，车会滑向弯道外侧。摩擦因数一样时，大车小车的上限也一样，车重帮不上忙。

## 常见误区

- 「:term[摩擦力]{id="physics.newtonian-mechanics.friction"}总是阻碍物体运动。」它阻碍的是两个物体之间的相对滑动。人走路时，鞋底有往后滑的趋势，地面对它的:term[静摩擦力]{id="physics.newtonian-mechanics.static-friction"}就向前，推着人前进。
- 「静摩擦力总等于$\mu_{\mathrm s}N$。」那只是它的最大值。木板抬到$26.6^\circ$以前，例 1 的木块用不着那么大的:term[力]{id="physics.newtonian-mechanics.force"}就停得住。
- 「物体在运动，受的就是:term[滑动摩擦力]{id="physics.newtonian-mechanics.kinetic-friction"}。」要看接触的地方有没有相对滑动。例 2 的汽车在动，轮胎却没有打滑，受的是静摩擦力。
