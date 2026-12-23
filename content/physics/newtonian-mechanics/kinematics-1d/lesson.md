---
id: physics.newtonian-mechanics.kinematics-1d
title: |
  直线运动
goal: |
  会用导数由位置求速度和加速度，并用积分由加速度和初始条件求出运动。
prerequisites: [math.calculus.antiderivatives, math.calculus.higher-derivatives]
minutes: 39
summary: |
  速度是位置对时间的导数，加速度是速度的导数；反过来求原函数。
status: reviewed
---

## 这一节要回答的问题

汽车的速度表每一刻都有读数。可平常说的「路程除以时间」，放在一个时刻上说不通：一瞬间车并没有走出一段路。某一时刻的:term[速度]{id="physics.newtonian-mechanics.velocity"}（velocity）到底是什么？

反过来，只知道每一刻的:term[加速度]{id="physics.newtonian-mechanics.acceleration"}（acceleration）和出发时的情况，能算出车在任何时刻的位置吗？

## 讲解

### 位移和速度

一辆车沿笔直的路行驶。和走过的路比，车的大小可以不计，就把它看成质点。在路上取一点作原点，再取一个方向为正。车的位置就是一个坐标$x$，它是时间的函数$x(t)$。

::anchor{id="def-displacement"}
从时刻$t_1$到$t_2$，质点位置的改变$\Delta x=x(t_2)-x(t_1)$叫作这段时间里的:term[位移]{id="physics.newtonian-mechanics.displacement"}（displacement）。

读法：位移说的是，终点在起点的哪一边、隔多远。

为什么这样定义：只比较起点和终点，位移的正负就说明质点往哪边移动了。

边界情况：车开出去又开回原处，位移是零，走过的路程却不是零。只有一路不掉头时，路程才等于位移的大小。

::anchor{id="def-velocity"}
位移和所用时间之比$\frac{\Delta x}{\Delta t}$叫作这段时间里的平均速度（average velocity）。让${\Delta t\to0}$，它的极限$v(t)=\lim_{\Delta t\to0}\frac{x(t+\Delta t)-x(t)}{\Delta t}=\dv xt$叫作$t$时刻的瞬时速度（instantaneous velocity），简称:term[速度]{id="physics.newtonian-mechanics.velocity"}（velocity）。

读法：速度是位置对时间的导数（derivative），说的是位置此刻变得多快、往哪边变。

为什么这样定义：时间段取得很短，平均速度就和那一刻运动的快慢差不多。取了极限，就不必再管时间段有多长。

现在可以回答开头的第一个问题。一瞬间没有走出一段路，可包含这一瞬间的短短一段时间里，车走出了路。速度是这些平均速度的极限，用不着拿零去除。

速度的正负表示方向，绝对值表示快慢。速度表显示的是绝对值。

边界情况：质点掉头的那一刻速度为零。可它并没有停住，下一刻就往回走了。

### 加速度

::anchor{id="def-acceleration"}
:term[速度]{id="physics.newtonian-mechanics.velocity"}对时间的导数$a(t)=\dv vt=\frac{\dd^2x}{\dd t^2}$（也就是位置对时间的二阶导数，second derivative）叫作:term[加速度]{id="physics.newtonian-mechanics.acceleration"}（acceleration）。

读法：加速度说的是速度变得多快。单位$\mathrm{m/s^2}$就是「每秒速度改变多少$\mathrm{m/s}$」。

为什么这样定义：起步、刹车时速度在变。同样从静止加速到$20\,\mathrm{m/s}$，用 5 秒和用 20 秒，坐在车里的感觉很不一样。加速度说的就是这个差别。

加速度的正负表示方向，不表示「加速」还是「减速」：

- $a$和$v$同号时，速度的绝对值增大。
- $a$和$v$异号时，速度的绝对值减小。

边界情况：竖直上抛的物体到最高点时${v=0}$，加速度却不是零。要是从那一刻起加速度一直是零，它就停在空中了。

### 由加速度求运动

::anchor{id="thm-motion"}
定理（由:term[加速度]{id="physics.newtonian-mechanics.acceleration"}求运动）：设一段时间里质点的加速度$a(t)$已知，其中某一时刻$t_0$的:term[速度]{id="physics.newtonian-mechanics.velocity"}$v_0$和位置$x_0$也已知。这两个数叫作:term[初始条件]{id="physics.newtonian-mechanics.initial-conditions"}（initial conditions）。那么在$a(t)$的原函数里，$v(t)$是满足${v(t_0)=v_0}$的那一个。在$v(t)$的原函数里，$x(t)$是满足${x(t_0)=x_0}$的那一个，运动由此唯一确定。

:::proof
**证明思路**：${\dv vt=a}$，所以$v$是$a$的一个原函数。同一个函数在一个区间上的原函数[只差一个常数](lesson:math.calculus.antiderivatives#thm-antiderivatives)，${v(t_0)=v_0}$把这个常数定下来。由$v$求$x$也一样。
:::

读法：加速度只说速度怎样变。再告诉你某一时刻有多快、在哪里，这段时间里的运动就全定了。

所以开头的第二个问题，答案是能。潜艇在水下收不到卫星信号，用的就是这个办法。仪器不停地量加速度，由出发时的速度和位置，算出现在到了哪里。这叫惯性导航（inertial navigation），实际做的时候，三个方向都要这样算。

边界情况：刚踩下刹车的一刻，加速度可以看成突然跳了一下。这时就从那一刻把时间分成两段，每一段用一次定理。前一段末了的速度和位置，就是后一段的初始条件。

::anchor{id="def-uniform"}
加速度不随时间变化的直线运动叫作:term[匀变速直线运动]{id="physics.newtonian-mechanics.uniformly-accelerated-motion"}（uniformly accelerated motion）。设${t=0}$时的速度是$v_0$，位置是$x_0$，那么${v=v_0+at}$，${x=x_0+v_0t+\frac12at^2}$，消去$t$还有${v^2-v_0^2=2a(x-x_0)}$。

读法：每过一秒，速度都改变同样多。前两个式子就是把定理用在不变的$a$上，求两次原函数得来的。

为什么这样定义：加速度不变是最简单的情形，也很常见。[平面运动与抛体](lesson:physics.newtonian-mechanics.kinematics-vectors)里的抛体，就是两个方向上的这种运动合在一起。

边界情况：

- ${a=0}$时速度不变，就是匀速直线运动。
- 加速度随时间变化时，这几个公式都不能用，要回到由加速度求运动的定理（例 2）。

::anchor{id="def-g"}
在地面附近、空气的影响可以忽略时，同一地点各种物体下落的加速度都相同，方向竖直向下，大小约为$9.8\,\mathrm{m/s^2}$。这个加速度叫作:term[重力加速度]{id="physics.newtonian-mechanics.gravitational-acceleration"}（gravitational acceleration），记作$g$。

读法：松手以后，每过一秒，下落的速度就增加约$9.8\,\mathrm{m/s}$。

为什么这样定义：伽利略（Galileo Galilei）认识到，不计空气的影响，轻重不同的物体下落得一样快。这个加速度只和地点有关，和物体无关，值得起个名字。

边界情况：$g$随纬度和高度略有不同，海平面上赤道约$9.78\,\mathrm{m/s^2}$，两极约$9.83\,\mathrm{m/s^2}$。羽毛在空气里落得慢，是受了空气的阻碍。在抽成真空的管子里，它和铁球落得一样快。

## 几何图像

:::anim{component="function-plot"}
range: { x: [0, 4.5], y: [-22, 22] }
functions:
  - expr: "u*x - 4.9*x^2 + 0*sqrt(2*u/9.8 - x)"
    label: |
      位置$y$（$\mathrm m$）
  - expr: "u - 9.8*x + 0*sqrt(2*u/9.8 - x)"
    label: |
      速度$v$（$\mathrm{m/s}$）
sliders:
  - name: u
    min: 8
    max: 20
    step: 2
    default: 14
    label: |
      抛出时的速度$v_0$（$\mathrm{m/s}$）
:::

这是竖直上抛，取向上为正，位置$y$从抛出点量起。横轴是时间$t$，以秒计（图上写作 x）。两条曲线是位置$y(t)$和:term[速度]{id="physics.newtonian-mechanics.velocity"}$v(t)$，都画到落回抛出点为止。从抛出点算起，$y$也就是:term[位移]{id="physics.newtonian-mechanics.displacement"}。

速度是位置曲线的斜率。位置到最高点时，速度正好穿过零。速度的图像是一条斜率为$-g$的直线，因为:term[加速度]{id="physics.newtonian-mechanics.acceleration"}不变。

滑块调抛出时的速度。最高点的高度随它的平方增大，上升和下落用的时间总是一样长。

## 例题

### 例 1　由位置求速度

质点沿直线运动，位置是${x(t)=t^3-6t^2+9t}$，$x$以米计，$t$以秒计。什么时刻:term[速度]{id="physics.newtonian-mechanics.velocity"}为零？前 4 秒里的:term[位移]{id="physics.newtonian-mechanics.displacement"}和走过的路程各是多少？

**为什么想到这么做**：速度是$x(t)$的导数。求路程，要在掉头的时刻把时间分段，每段取位移的大小再相加。

**推导**：求导，

$$
v=3t^2-12t+9=3(t-1)(t-3) .
$$

${t=1\,\mathrm s}$和${t=3\,\mathrm s}$时速度为零。速度在这两个时刻都变了号，所以质点掉头两次。把起点、终点和掉头时的位置都算出来，以米计：

$$
x(0)=0,\qquad x(1)=4,\qquad x(3)=0,\qquad x(4)=4 .
$$

所以位移是$4\,\mathrm m$，路程是${4+4+4=12\,\mathrm m}$。同一段路它走了三遍，位移只算一遍。

再看:term[加速度]{id="physics.newtonian-mechanics.acceleration"}，${a=6t-12}$。第 1 秒末到第 2 秒末之间，$v$和$a$都是负的，速度的绝对值反而在增大：质点正在往回加速。

### 例 2　加速度随时间减小

汽车从静止起步，:term[加速度]{id="physics.newtonian-mechanics.acceleration"}是${a(t)=a_0\bigl(1-\frac t\tau\bigr)}$，${0\le t\le\tau}$。其中${a_0=3\,\mathrm{m/s^2}}$，${\tau=10\,\mathrm s}$。$\tau$时刻汽车的:term[速度]{id="physics.newtonian-mechanics.velocity"}多大，走了多远？

**为什么想到这么做**：加速度在变，:term[匀变速直线运动]{id="physics.newtonian-mechanics.uniformly-accelerated-motion"}的公式不能用，要用由加速度求运动的定理。求两次原函数，先得到$v$，再得到$x$。两个常数由:term[初始条件]{id="physics.newtonian-mechanics.initial-conditions"}定。

**推导**：第一次求原函数，

$$
v=a_0\Bigl(t-\frac{t^2}{2\tau}\Bigr)+C_1 .
$$

汽车从静止起步，${v(0)=0}$，所以${C_1=0}$，

$$
v(\tau)=\frac{a_0\tau}2=15\,\mathrm{m/s} .
$$

第二次求原函数，

$$
x=a_0\Bigl(\frac{t^2}2-\frac{t^3}{6\tau}\Bigr)+C_2 .
$$

取起点为原点，${C_2=0}$，

$$
x(\tau)=\frac{a_0\tau^2}3=100\,\mathrm m .
$$

所以 10 秒里汽车加速到$15\,\mathrm{m/s}$，也就是$54\,\mathrm{km/h}$，走了 100 米。

若取平均加速度（average acceleration）$\frac{a_0}2$，去套匀变速的公式，末速度是对的，距离却成了$75\,\mathrm m$。原因是前一半时间加速度大，汽车早早就跑快了。

## 常见误区

- 「:term[加速度]{id="physics.newtonian-mechanics.acceleration"}为负，物体就在减速。」还要看:term[速度]{id="physics.newtonian-mechanics.velocity"}的正负。例 1 里第 1 秒末到第 2 秒末之间就是反例。
- 「:term[位移]{id="physics.newtonian-mechanics.displacement"}的大小就是走过的路程。」中途掉头时两者不同，例 1 里位移$4\,\mathrm m$，路程$12\,\mathrm m$。
- 「${x=v_0t+\frac12at^2}$对直线运动都成立。」它只对从原点出发的:term[匀变速直线运动]{id="physics.newtonian-mechanics.uniformly-accelerated-motion"}成立。加速度在变时，要按定理求原函数（例 2）。
