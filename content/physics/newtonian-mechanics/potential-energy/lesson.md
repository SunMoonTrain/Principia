---
id: physics.newtonian-mechanics.potential-energy
title: |
  势能与机械能守恒
goal: |
  会求重力势能和弹性势能，并用机械能守恒解一维问题。
prerequisites: [physics.newtonian-mechanics.work-energy]
minutes: 43
summary: |
  保守力做的功等于势能的减少；只有保守力做功时，机械能守恒。
status: reviewed
---

## 这一节要回答的问题

过山车被拖到坡顶，一松开就全靠自己跑。轨道拐弯、翻圈、忽高忽低，要算它到某一处有多快，好像得把整条轨道都算进去。其实摩擦和空气的影响可以忽略时，只要量一个高度差。轨道的形状为什么可以不管？

把石头举高，它好像「存」下了什么，一放手就越落越快。压缩的弹簧一松开，能把木块弹出去。这些存起来的东西是什么？它什么时候能原封不动地变回:term[动能]{id="physics.newtonian-mechanics.kinetic-energy"}（kinetic energy）？

## 讲解

### 保守力

先算地面附近:term[重力]{id="physics.newtonian-mechanics.weight"}（weight）做的:term[功]{id="physics.newtonian-mechanics.work"}（work）。它是恒力，可以提到积分号外面。质点从高$h_1$处移到高$h_2$处，不管中间怎么走，重力做的功都是

$$
\int m\vb g\cdot\vb v\,\dd t=m\vb g\cdot\Delta\vb r=-mg(h_2-h_1) .
$$

它只看高度改变了多少。这样的:term[力]{id="physics.newtonian-mechanics.force"}（force）很省事，值得起一个名字。

::anchor{id="def-conservative-force"}
如果一个力只随质点的位置变化，对质点做的功又只取决于质点的起点和终点，和中间走过的路径无关，这个力就叫作:term[保守力]{id="physics.newtonian-mechanics.conservative-force"}（conservative force）。不是保守力的力叫作:term[非保守力]{id="physics.newtonian-mechanics.nonconservative-force"}（nonconservative force）。

读法：要算保守力做了多少功，只问从哪里到哪里，不问怎么走。

弹簧的:term[弹力]{id="physics.newtonian-mechanics.elastic-force"}（elastic force）是另一个例子。弹簧一端固定，质点沿直线运动，弹力只随位置变化。它做的功是$\int_{x_1}^{x_2}F\,\dd x$，[中途折返也一样](lesson:physics.newtonian-mechanics.work-energy#def-work-general)，只取决于两端。沿直线运动时，只随位置连续变化的力都是保守力，证明见第 6 题。

边界情况：:term[滑动摩擦力]{id="physics.newtonian-mechanics.kinetic-friction"}（kinetic friction，见[摩擦力](lesson:physics.newtonian-mechanics.friction)）是非保守力。木箱在静止的地面上滑，摩擦力总和运动的方向相反。它的大小不变时，做的负功就是这个大小乘走过的路程，绕了远路，负功就多。

滑动摩擦力也不总做负功。把木箱轻轻放上开动的传送带，它起初跟不上带子，滑动摩擦力推着它向前，做的是正功。

还有的力做的功总是零，却随:term[速度]{id="physics.newtonian-mechanics.velocity"}（velocity）变化。不动的光滑曲面的:term[支持力]{id="physics.newtonian-mechanics.normal-force"}（normal force）就是这样。照定义它不算保守力，不过它也不妨碍后面的守恒定律。

### 势能

::anchor{id="def-potential-energy"}
:term[保守力]{id="physics.newtonian-mechanics.conservative-force"}从$A$到$B$做的:term[功]{id="physics.newtonian-mechanics.work"}只取决于$A$、$B$两点，可以写成一个位置函数的差${W_{AB}=U(A)-U(B)}$。函数$U$叫作这个保守力的:term[势能]{id="physics.newtonian-mechanics.potential-energy"}（potential energy）。选定参考点$O$，规定${U(O)=0}$，质点在$A$处的势能就是从$A$移到$O$时保守力做的功。

读法：保守力做多少正功，势能就减少多少。

为什么能写成差：质点从$A$移到$O$，中途经过$B$也好，不经过也好，保守力做的功相同。所以

$$
W_{AB}+W_{BO}=W_{AO},\qquad W_{AB}=W_{AO}-W_{BO}=U(A)-U(B) .
$$

这就像把功「存」进了势能，又从里面取了出来。

边界情况：换一个参考点，各处的势能都加上同一个常数，两处的差不变。有意义的只是差。:term[非保守力]{id="physics.newtonian-mechanics.nonconservative-force"}没有势能。

### 重力势能和弹性势能

::anchor{id="def-gravitational-pe"}
在地面附近，:term[重力]{id="physics.newtonian-mechanics.weight"}的:term[势能]{id="physics.newtonian-mechanics.potential-energy"}是${U=mgh}$，$h$是质点比参考点高出的高度，叫作:term[重力势能]{id="physics.newtonian-mechanics.gravitational-potential-energy"}（gravitational potential energy）。弹簧的:term[弹力]{id="physics.newtonian-mechanics.elastic-force"}的势能是${U=\frac12kx^2}$，$x$是弹簧的伸长量或压缩量，参考点取在原长，叫作:term[弹性势能]{id="physics.newtonian-mechanics.elastic-potential-energy"}（elastic potential energy）。

读法：物体举得越高，重力势能越大。弹簧离原长越远，弹性势能越大。

这两个式子是由势能的定义算出来的，就是移到参考点时力做的:term[功]{id="physics.newtonian-mechanics.work"}：

- 从高$h$处移到参考点，重力做的功是$mgh$。
- 弹簧从形变量$x$回到原长，弹力$-kx'$做的功是${\int_x^0(-kx')\,\dd x'=\frac12kx^2}$。

边界情况：重力势能可以是负的，参考点上方为正，下方为负。弹性势能总不为负，伸长和压缩同样多时，弹性势能相同。

离地面很远时，重力明显变小，不再是恒力，$mgh$就不能用了，见[引力势能与逃逸速度](lesson:physics.newtonian-mechanics.gravitational-potential)。

### 由势能求力

::anchor{id="thm-force-from-potential"}
定理：质点沿$x$轴运动，受的:term[保守力]{id="physics.newtonian-mechanics.conservative-force"}$F(x)$随位置连续变化时，${F(x)=-U'(x)}$，即:term[力]{id="physics.newtonian-mechanics.force"}等于:term[势能]{id="physics.newtonian-mechanics.potential-energy"}对$x$的导数的相反数。

:::proof
**证明思路**：取参考点$x_0$。由势能的定义和[功与动能定理](lesson:physics.newtonian-mechanics.work-energy#def-work-general)里一维的:term[功]{id="physics.newtonian-mechanics.work"}$\int F\,\dd x$，

$$
U(x)=\int_x^{x_0}F(s)\,\dd s=-\int_{x_0}^xF(s)\,\dd s .
$$

$F$连续，可以用微积分基本定理（fundamental theorem of calculus）。变上限积分（integral with variable upper limit）对上限的导数，就是被积函数（integrand）在上限处的值。所以${U'(x)=-F(x)}$。
:::

读法：力不为零时，总指向势能降低的一边。

拿两个例子验算：

- :term[弹性势能]{id="physics.newtonian-mechanics.elastic-potential-energy"}$\frac12kx^2$给出${F=-kx}$，正是弹簧的:term[弹力]{id="physics.newtonian-mechanics.elastic-force"}。
- $x$轴竖直向上时，:term[重力势能]{id="physics.newtonian-mechanics.gravitational-potential-energy"}$mgx$给出${F=-mg}$，正是向下的:term[重力]{id="physics.newtonian-mechanics.weight"}。

### 机械能守恒

::anchor{id="def-mechanical-energy"}
质点的:term[动能]{id="physics.newtonian-mechanics.kinetic-energy"}和:term[势能]{id="physics.newtonian-mechanics.potential-energy"}之和${E=K+U}$叫作它的:term[机械能]{id="physics.newtonian-mechanics.mechanical-energy"}（mechanical energy）。有几个:term[保守力]{id="physics.newtonian-mechanics.conservative-force"}时，$U$是它们的势能之和。

为什么这样定义：只有保守力做:term[功]{id="physics.newtonian-mechanics.work"}时，动能增加多少，势能就减少多少。单看哪一个都可能在变，加起来却不变。

边界情况：换一个参考点，机械能也加上同一个常数。比较两个时刻的机械能，要用同一个参考点。

::anchor{id="thm-mechanical-energy"}
定理（:term[机械能守恒]{id="physics.newtonian-mechanics.conservation-of-mechanical-energy"}，conservation of mechanical energy）：在:term[惯性系]{id="physics.newtonian-mechanics.inertial-frame"}（inertial frame）里，只有保守力做功、别的:term[力]{id="physics.newtonian-mechanics.force"}都不做功时，质点的机械能保持不变。

:::proof
**证明思路**：由:term[动能定理]{id="physics.newtonian-mechanics.work-energy-theorem"}（work-energy theorem），所有力做的功之和等于动能的改变$\Delta K$。保守力做的功等于势能的减少$-\Delta U$，别的力不做功。所以${\Delta K=-\Delta U}$，即${\Delta(K+U)=0}$。
:::

读法：别的力不插手做功，能量就只在动能和势能之间倒换。存进势能的，能原封不动地变回动能。

别的力做的功合起来是$W'$时，同样的推理给出${\Delta E=W'}$。木箱在静止的地面上滑，:term[滑动摩擦力]{id="physics.newtonian-mechanics.kinetic-friction"}做负功，机械能减少，变成了内能（internal energy）。

「别的力不做功」包括受力却不做功的情形。物体沿不动的光滑曲面滑动，:term[支持力]{id="physics.newtonian-mechanics.normal-force"}和:term[速度]{id="physics.newtonian-mechanics.velocity"}垂直，就不做功。由静止滑下高度$h$时，${\frac12mv^2=mgh}$，:term[速率]{id="physics.newtonian-mechanics.speed"}（speed）是$\sqrt{2gh}$，和曲面的形状无关。

开头的过山车也是这样。轨道的支持力一路上变个不停，却从来不做功。做功的只有:term[重力]{id="physics.newtonian-mechanics.weight"}，它只看高度差，所以轨道的形状可以不管。

## 几何图像

![重力做的功和路径无关：质点从高处的 A 点移到较低的 B 点，画了三条路径。第一条是直的斜线；第二条是弯曲的路径，先降到比 B 还低的地方再升上来；第三条是台阶状的折线，由水平段和竖直段交替组成。上方偏右画着竖直向下的重力 mg，它在各处都一样。左边标出 A 离地面的高度 hA，右边标出 B 离地面的高度 hB](paths.svg)

台阶状的路径最容易看清。水平的每一段，:term[重力]{id="physics.newtonian-mechanics.weight"}和:term[位移]{id="physics.newtonian-mechanics.displacement"}（displacement）垂直，不做:term[功]{id="physics.newtonian-mechanics.work"}。竖直的每一段，重力做的功是$mg$乘下降的高度，加起来是$mg(h_A-h_B)$。

另外两条路径上的功也是这么多。弯曲的路径降到$B$以下，多做了一份正功。再升上来时重力做负功，正好把它抵掉。

## 例题

### 例 1　过山车

过山车从高$20\,\mathrm m$的坡顶由静止出发，沿轨道滑下，再冲上高$12\,\mathrm m$的第二个坡。轨道的摩擦和空气的影响可以忽略，$g$取$9.8\,\mathrm{m/s^2}$。过山车到第二个坡顶时的:term[速率]{id="physics.newtonian-mechanics.speed"}多大？

**为什么想到这么做**：过山车受:term[重力]{id="physics.newtonian-mechanics.weight"}和轨道的:term[支持力]{id="physics.newtonian-mechanics.normal-force"}。支持力和:term[速度]{id="physics.newtonian-mechanics.velocity"}垂直，不做:term[功]{id="physics.newtonian-mechanics.work"}，所以:term[机械能守恒]{id="physics.newtonian-mechanics.conservation-of-mechanical-energy"}。轨道的形状题目没有说，也用不着知道。

**推导**：取地面为参考点。起点只有:term[重力势能]{id="physics.newtonian-mechanics.gravitational-potential-energy"}，第二个坡顶还有:term[动能]{id="physics.newtonian-mechanics.kinetic-energy"}：

$$
mg\times20\,\mathrm m=\frac12mv^2+mg\times12\,\mathrm m .
$$

所以

$$
v=\sqrt{2\times9.8\times8}\,\mathrm{m/s}\approx12.5\,\mathrm{m/s} .
$$

这约是每小时$45$千米，全由$8\,\mathrm m$的落差决定。:term[质量]{id="physics.newtonian-mechanics.mass"}（mass）约掉了，坐满人和空车的速率一样。

### 例 2　落在弹簧上的小球

竖直的轻弹簧下端固定，:term[劲度系数]{id="physics.newtonian-mechanics.spring-constant"}（spring constant）是$200\,\mathrm{N/m}$。:term[质量]{id="physics.newtonian-mechanics.mass"}$0.50\,\mathrm{kg}$的小球，从弹簧上端正上方$0.40\,\mathrm m$处由静止落下。空气的影响可以忽略，$g$取$9.8\,\mathrm{m/s^2}$。弹簧最多被压缩多少？

**为什么想到这么做**：小球只受:term[重力]{id="physics.newtonian-mechanics.weight"}和弹簧的:term[弹力]{id="physics.newtonian-mechanics.elastic-force"}，两个都是:term[保守力]{id="physics.newtonian-mechanics.conservative-force"}，:term[机械能]{id="physics.newtonian-mechanics.mechanical-energy"}守恒。压缩最多的一刻，小球的:term[速度]{id="physics.newtonian-mechanics.velocity"}为零。开始时速度也为零，两个时刻的:term[动能]{id="physics.newtonian-mechanics.kinetic-energy"}都不用管。

**推导**：设最多压缩$x$，以$\mathrm m$为单位。取这时小球的位置为:term[重力势能]{id="physics.newtonian-mechanics.gravitational-potential-energy"}的参考点，小球一共下降了$0.40+x$。重力势能全部变成:term[弹性势能]{id="physics.newtonian-mechanics.elastic-potential-energy"}：

$$
mg(0.40+x)=\frac12kx^2,\qquad 100x^2-4.9x-1.96=0 .
$$

取正根，${x\approx0.167\,\mathrm m}$。

小球静止放在弹簧上时，压缩量只有${\frac{mg}k\approx0.0245\,\mathrm m}$。落下来的小球把弹簧压到它的$7$倍左右。小球经过那个位置时，重力和弹力正好抵消，可它跑得正快，停不下来。

## 常见误区

- 「物体在某处的:term[势能]{id="physics.newtonian-mechanics.potential-energy"}有确定的值。」势能的值随参考点变，有意义的只是两处的势能差。
- 「物体除了:term[保守力]{id="physics.newtonian-mechanics.conservative-force"}还受别的:term[力]{id="physics.newtonian-mechanics.force"}，例如:term[支持力]{id="physics.newtonian-mechanics.normal-force"}，:term[机械能]{id="physics.newtonian-mechanics.mechanical-energy"}就不守恒。」要看那些力做的:term[功]{id="physics.newtonian-mechanics.work"}是不是零。沿不动的光滑曲面滑动时，支持力和:term[速度]{id="physics.newtonian-mechanics.velocity"}垂直，不做功，机械能照样守恒（例 1）。
- 「:term[机械能守恒]{id="physics.newtonian-mechanics.conservation-of-mechanical-energy"}就是:term[动能]{id="physics.newtonian-mechanics.kinetic-energy"}和势能都不变。」守恒的是两者之和。动能和势能各自都可以变，一个增加多少，另一个就减少多少。
