---
id: physics.newtonian-mechanics.conservative-forces
title: |
  保守力与势能的梯度
goal: |
  会判断一个力是否保守，并用$\vb{F}=-\nabla U$在势能和力之间换算。
prerequisites: [physics.newtonian-mechanics.potential-energy, math.vector-calculus.conservative-fields]
minutes: 32
summary: |
  保守力是势能的负梯度$\vb F=-\nabla U$；单连通区域里旋度为零的力是保守力。
status: reviewed
---

## 这一节要回答的问题

埃舍尔（M. C. Escher）有一幅版画，叫《瀑布》。水从高处落下，冲动水轮，再顺着水渠往低处流，却又流回了瀑布顶上。真有这样的地方，水轮就能一直白白地转下去。

真实的:term[重力]{id="physics.newtonian-mechanics.weight"}（weight）办不到。它是:term[保守力]{id="physics.newtonian-mechanics.conservative-force"}（conservative force），走一圈回到原处，做的总:term[功]{id="physics.newtonian-mechanics.work"}（work）正好是零。

现在有一个写成公式的:term[力]{id="physics.newtonian-mechanics.force"}（force）${\vb F=(2xy,\ x^2)}$，随位置变化。会不会有一条闭合的路，沿它走一圈能白赚到功？闭合的路有无穷多条，不可能一条条去试。怎样才能一眼看出来？

## 讲解

### 力是势能的负梯度

::anchor{id="def-force-field"}
只随位置变化、在一个区域里每一点都有确定值的:term[力]{id="physics.newtonian-mechanics.force"}$\vb F(\vb r)$，叫作力场（force field）。

读法：给定了位置，就给定了力，不用问质点怎么来的、跑得多快。

为什么这样定义：地面附近的:term[重力]{id="physics.newtonian-mechanics.weight"}处处一样。一端固定的弹簧，:term[弹力]{id="physics.newtonian-mechanics.elastic-force"}（elastic force）只看另一端在哪里。这样的力，才谈得上做的:term[功]{id="physics.newtonian-mechanics.work"}只看起点和终点。

边界情况：空气的:term[阻力]{id="physics.newtonian-mechanics.drag"}（drag）随:term[速度]{id="physics.newtonian-mechanics.velocity"}（velocity）变化。经过同一个位置，跑得快慢不同，受的阻力就不同。它不是力场，也就谈不上:term[势能]{id="physics.newtonian-mechanics.potential-energy"}（potential energy）。

质点沿曲线$C$运动时，把功按时间参数化，它就是曲线积分（line integral）：

$$
\int\vb F\cdot\vb v\,\dd t=\int_C\vb F\cdot\dd\vb r .
$$

所以力场是:term[保守力]{id="physics.newtonian-mechanics.conservative-force"}，正好就是数学里说的[保守场](lesson:math.vector-calculus.conservative-fields#def-conservative)（conservative field）。

::anchor{id="thm-gradient"}
定理：在一个区域里，连续的力场$\vb F$是保守力，当且仅当有函数$U$使${\vb F=-\nabla U}$。这个$U$就是它的势能。

写成分量是

$$
F_x=-\frac{\partial U}{\partial x},\qquad F_y=-\frac{\partial U}{\partial y},\qquad F_z=-\frac{\partial U}{\partial z} .
$$

沿直线运动时，它就是[势能与机械能守恒](lesson:physics.newtonian-mechanics.potential-energy#thm-force-from-potential)里推出的${F=-\dv Ux}$。

:::proof
**证明思路**：[保守场就是梯度场](lesson:math.vector-calculus.conservative-fields#thm-potential)（gradient field），也就是说，有势函数（potential function）$f$使${\vb F=\nabla f}$。

由曲线积分基本定理（fundamental theorem for line integrals），从$A$到$B$做的功是$f(B)-f(A)$。势能的定义是${W_{AB}=U(A)-U(B)}$。两相对照，${U=-f}$就是势能。
:::

读法：保守力由一个函数就能全部写出来。这个函数往哪边降得最快，力就指向哪边。

为什么有负号：数学书的势函数满足${\vb F=\nabla f}$，物理的势能和它差一个负号。梯度（gradient）指向$U$增加最快的方向，加了负号才指向降低最快的方向。这样，力做正功时，势能减少。

边界情况：$U$加上一个常数，力不变。把$U$画成等值线，力和这些线是什么关系，见第 8 题。

### 怎样判断力是否保守

::anchor{id="thm-curl-test"}
定理：在单连通区域（simply connected region）里，有连续偏导数（partial derivative）的力场$\vb F$是:term[保守力]{id="physics.newtonian-mechanics.conservative-force"}，当且仅当它的旋度（curl）处处为零，${\nabla\times\vb F=\vb 0}$。在平面上就是${\frac{\partial F_y}{\partial x}=\frac{\partial F_x}{\partial y}}$。

这是[保守场与路径无关](lesson:math.vector-calculus.conservative-fields#thm-simply-connected)里的判别法换成力的说法。

读法：平面上的区域没有洞时，不用一条条路去试，求两个偏导数、比一比就行。

开头的${\vb F=(2xy,\ x^2)}$，两个偏导数是

$$
\frac{\partial F_y}{\partial x}=2x,\qquad \frac{\partial F_x}{\partial y}=2x ,
$$

处处相等，而整个平面没有洞。所以它是保守力。不管沿哪条闭合的路走一圈，它做的总:term[功]{id="physics.newtonian-mechanics.work"}都是零，白赚不到。

判断一个有连续偏导数的力场，常用的办法是：

- 说它保守，可以在单连通区域里验算旋度处处为零，也可以直接找出$U$。找到了$U$，就不必再管区域是不是单连通。
- 说它不保守，只要找到旋度不为零的一点。找到一条闭曲线，:term[力]{id="physics.newtonian-mechanics.force"}沿它走一圈做的功不为零，也行。

找$U$也有两种办法：

- 从参考点出发，沿一条方便的路径把$-\vb F\cdot\dd\vb r$积起来，例如先沿$x$轴走，再平行于$y$轴走。
- 先由${F_x=-\frac{\partial U}{\partial x}}$对$x$积分。平面上，这时还差一个只含$y$的函数，再用$F_y$把它定出来。

边界情况：区域不是单连通时，旋度处处为零还不够，见下面的误区。

## 几何图像

:::anim{component="vector-field-2d"}
field: { x: "-x - c*y", y: "-y + c*x" }
range: { x: [-3, 3], y: [-3, 3] }
dt: 0.02
particles: 300
sliders:
  - name: c
    min: 0
    max: 2
    step: 0.1
    default: 0
    label: |
      绕原点转的那部分力的强弱$c$
:::

箭头是力场${\vb F=(-x-cy,\ -y+cx)}$的方向。粒子沿着力的方向跑，只是画出力的走向，不是质点真实的运动。

${c=0}$时，:term[力]{id="physics.newtonian-mechanics.force"}处处指向原点，大小正比于离原点的距离。它是${U=\frac12(x^2+y^2)}$的负梯度，是:term[保守力]{id="physics.newtonian-mechanics.conservative-force"}。

拖动$c$，力多了一个绕原点转的部分$c(-y,\ x)$，粒子沿螺线转进原点。这时旋度不再是零，力也不再保守。沿以原点为圆心的圆走一圈，这一部分力做多少:term[功]{id="physics.newtonian-mechanics.work"}，见第 5 题。

## 例题

### 例 1　判断并求势能

力场${\vb F=(2xy+3,\ x^2)}$，:term[力]{id="physics.newtonian-mechanics.force"}以$\mathrm N$为单位，坐标以$\mathrm m$为单位。它是不是:term[保守力]{id="physics.newtonian-mechanics.conservative-force"}？如果是，求它的:term[势能]{id="physics.newtonian-mechanics.potential-energy"}。质点从原点移到$(1,2)$时，它做多少:term[功]{id="physics.newtonian-mechanics.work"}？

**为什么想到这么做**：力场定义在整个平面上，平面是单连通的，只要比较两个偏导数。相等就积分求$U$，再用${W_{AB}=U(A)-U(B)}$，不必选定一条路去算曲线积分。

**推导**：先判断。${\frac{\partial F_y}{\partial x}=2x}$，${\frac{\partial F_x}{\partial y}=2x}$，处处相等，是保守力。

再求$U$。由${-\frac{\partial U}{\partial x}=2xy+3}$，对$x$积分，

$$
U=-x^2y-3x+g(y) ,
$$

$g(y)$是还没定下来的只含$y$的函数。代进$F_y$的式子，

$$
-\frac{\partial U}{\partial y}=x^2-g'(y)=x^2 ,
$$

所以${g'(y)=0}$，$g$是常数。取原点为参考点，${U=-x^2y-3x}$。

最后求功：

$$
W=U(0,0)-U(1,2)=0-(-2-3)=5\,\mathrm J .
$$

走直线、绕远路，都是$5\,\mathrm J$。功是正的，质点到了势能更低的地方。

### 例 2　平方反比的吸引力

太阳对行星的引力指向太阳，大小和距离的平方成反比。把太阳放在原点，把行星当作质点，它受的:term[力]{id="physics.newtonian-mechanics.force"}是

$$
\vb F=-\frac k{r^2}\uv r,\qquad \uv r=\frac{\vb r}r ,
$$

$r$是它离原点的距离，常数${k>0}$。验证$\vb F$是:term[保守力]{id="physics.newtonian-mechanics.conservative-force"}，:term[势能]{id="physics.newtonian-mechanics.potential-energy"}是${U=-\frac kr}$，无穷远处为零。

**为什么想到这么做**：力只沿半径，大小只和$r$有关，猜势能也只和$r$有关。算出$-\nabla U$，看是不是$\vb F$。

**推导**：先看$r$怎样随$x$变。由链式法则（chain rule），

$$
\frac{\partial r}{\partial x}=\frac{\partial}{\partial x}\sqrt{x^2+y^2+z^2}=\frac xr ,
$$

对$y$、$z$也一样。所以只和$r$有关的函数$U(r)$满足

$$
\nabla U=U'(r)\,\frac{\vb r}r=U'(r)\,\uv r .
$$

${U=-\frac kr}$时，${U'(r)=\frac k{r^2}}$，${-\nabla U=-\frac k{r^2}\uv r=\vb F}$，所以它是保守力。$r$趋于无穷大时，$U$趋于零。

原点处力没有定义，要把它从区域里去掉。不过已经找到了$U$，不必再问剩下的区域是不是单连通，也不必再算旋度。

行星离太阳远一点，势能就高一点，靠近时又降回来。不管轨道绕成什么样，回到同一个位置，引力做的总:term[功]{id="physics.newtonian-mechanics.work"}都是零。

## 常见误区

- 「${\vb F=-\nabla U}$里的负号可有可无。」负号决定:term[力]{id="physics.newtonian-mechanics.force"}的方向，力指向:term[势能]{id="physics.newtonian-mechanics.potential-energy"}降低的一边。石头往低处落，正是因为:term[重力势能]{id="physics.newtonian-mechanics.gravitational-potential-energy"}（gravitational potential energy）在低处小。
- 「旋度处处为零的力一定是:term[保守力]{id="physics.newtonian-mechanics.conservative-force"}。」还要区域单连通。例如挖掉一条直线，剩下的空间就不是单连通的。旋度为零的力绕这条直线走一圈，做的:term[功]{id="physics.newtonian-mechanics.work"}可以不为零，见[保守场与路径无关](lesson:math.vector-calculus.conservative-fields)例 2。
- 「保守力的大小一定不变。」弹簧的:term[弹力]{id="physics.newtonian-mechanics.elastic-force"}随伸长量变化，例 2 的力随距离变化，它们都是保守力。保守看的是做功和路径有没有关系，不看大小变不变。
