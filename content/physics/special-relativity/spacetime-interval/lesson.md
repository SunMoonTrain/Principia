---
id: physics.special-relativity.spacetime-interval
title: |
  时空间隔与固有时
goal: |
  会计算时空间隔，判断它是类时、类空还是类光的，并求固有时。
prerequisites: [physics.special-relativity.lorentz-transformation, math.calculus.fundamental-theorem]
minutes: 54
summary: |
  $c^2\Delta t^2-\Delta x^2-\Delta y^2-\Delta z^2$在所有惯性系里相同。
status: reviewed
---

## 这一节要回答的问题

缪子（muon）静止时平均只活$2.2\,\mu\mathrm s$。让它以$0.9994c$飞行，实验室量到它平均活了约$64\,\mu\mathrm s$，飞过约$19\,\mathrm{km}$。跟着它飞的人却说，它只活了$2.2\,\mu\mathrm s$，一步也没有动。时间和路程，两边都谈不拢，有没有一个量是两边都同意的？

1977 年，欧洲核子研究中心（CERN）让缪子在储存环（storage ring）里绕圈。它一直在拐弯，没有哪个:term[惯性系]{id="physics.special-relativity.inertial-frame"}（inertial frame）能一直跟着它。这样的缪子，自己的钟走了多久，又该怎么算？

## 讲解

### 时空间隔

在平面上转动坐标轴，点的坐标变了，两点之间的距离$\sqrt{\Delta x^2+\Delta y^2}$却不变。换:term[惯性系]{id="physics.special-relativity.inertial-frame"}也是换坐标，用的是:term[洛伦兹变换]{id="physics.special-relativity.lorentz-transformation"}（Lorentz transformation）。它也留下了一个不变的量，同样由坐标差组成。

::anchor{id="def-interval"}
两个:term[事件]{id="physics.special-relativity.event"}（event）的坐标差组成的量$\Delta s^2=c^2\Delta t^2-\Delta x^2-\Delta y^2-\Delta z^2$，叫作这两个事件之间的:term[时空间隔]{id="physics.special-relativity.spacetime-interval"}（spacetime interval）。这里$\Delta t^2$指$(\Delta t)^2$，其余同理。

读法：先看光在这段时间里能走多远，取平方，再减去两地距离的平方。

为什么这样定义：下面的定理说明它和惯性系无关，地位相当于平面上的距离平方。时间项取正号，是为了让一只匀速运动的钟先后两次读数之间的间隔是正的。它正好等于$c^2$乘以钟走过的时间的平方。

边界情况：$\Delta s^2$可以是负数，也可以是零，所以它不一定是某个实数的平方，只是一个记号。有的书把整体取负号，物理内容一样。

::anchor{id="thm-interval-invariance"}
定理（间隔不变）：同一对事件之间的时空间隔，在所有惯性系里都相同。

读法：各人量到的时间差、距离都不同，照上面的办法合起来，得到的数却一样。

:::proof
**证明**：先看:term[标准位形]{id="physics.special-relativity.standard-configuration"}（standard configuration）。坐标差满足

$$
c\Delta t'=\gamma(c\Delta t-\beta\Delta x),\quad \Delta x'=\gamma(\Delta x-\beta c\Delta t),\quad \Delta y'=\Delta y,\quad \Delta z'=\Delta z .
$$

把前两个平方以后相减，交叉项抵消：

$$
\begin{aligned}
c^2\Delta t'^2-\Delta x'^2&=\gamma^2\bigl[(c\Delta t-\beta\Delta x)^2-(\Delta x-\beta c\Delta t)^2\bigr]\\
&=\gamma^2(1-\beta^2)(c^2\Delta t^2-\Delta x^2)=c^2\Delta t^2-\Delta x^2 .
\end{aligned}
$$

再减去不变的$\Delta y^2+\Delta z^2$，得$\Delta s'^2=\Delta s^2$。

任意两个惯性系，转动坐标轴、平移原点和计时零点以后，都能摆成标准位形。平移不改变坐标差。空间转动不改变$\Delta t$，也不改变$\Delta x^2+\Delta y^2+\Delta z^2$。每一步都保持$\Delta s^2$，所以定理对任意两个惯性系成立。
:::

光速不变也包含在这个定理里。一束光经过的两个事件，$\Delta s^2=0$。换了惯性系它仍是零，光速也就仍是$c$，和:term[光速不变原理]{id="physics.special-relativity.light-postulate"}（constancy of the speed of light）一致。

再看开头那个缪子。跟着它飞的人说，产生和衰变在同一地点，相隔$2.2\,\mu\mathrm s$，光在这段时间里走约$0.66\,\mathrm{km}$。所以间隔是$(0.66\,\mathrm{km})^2$。

实验室里${\Delta x=0.9994\,c\Delta t}$，而$c\Delta t$约是$19\,\mathrm{km}$：

$$
c^2\Delta t^2-\Delta x^2=(1-0.9994^2)(c\Delta t)^2\approx0.0012\times(19\,\mathrm{km})^2\approx(0.66\,\mathrm{km})^2 .
$$

两个很大的数几乎抵消，剩下的和那边算的一样。两边都同意的，就是这个间隔。

### 类时、类空、类光

::anchor{id="def-interval-types"}
$\Delta s^2>0$的间隔叫作:term[类时]{id="physics.special-relativity.timelike"}（timelike）的，$\Delta s^2<0$的叫作:term[类空]{id="physics.special-relativity.spacelike"}（spacelike）的，$\Delta s^2=0$的叫作:term[类光]{id="physics.special-relativity.lightlike"}（lightlike）的。

读法：拿两个:term[事件]{id="physics.special-relativity.event"}之间的距离，和光在这段时间里走的路比。

- 类时：距离短一些，比光慢的信号就能把两个事件连起来。
- 类光：正好相等，要用一束光才连得起来。
- 类空：距离长一些，连光都来不及。

为什么这样分类：间隔和:term[惯性系]{id="physics.special-relativity.inertial-frame"}无关，所以这个分类也和惯性系无关。

边界情况：一个事件和它自己的间隔是 0，照定义算类光。这种平凡的情形下面不讨论。

::anchor{id="thm-interval-classification"}
定理（同地与同时）：两个不同的事件，间隔是类时的，当且仅当存在一个惯性系，在其中它们发生在同一地点。间隔是类空的，当且仅当存在一个惯性系，在其中它们同时发生。

读法：类时的一对，总能找到一个人，两件事都在他身边发生。类空的一对，总能找到一个人，说它们同时发生。

:::proof
**证明**：转动$S$的坐标轴，让两个事件的空间位移沿$x$轴，于是${\Delta y=\Delta z=0}$。再取一个沿这条轴运动的惯性系$S'$，它的速度$v$待定，要求$|v|<c$。

间隔是类时的，即$|\Delta x|<c|\Delta t|$。这时$\Delta t\ne0$，取$v=\frac{\Delta x}{\Delta t}$，它的绝对值小于$c$，这样的惯性系存在。在这个惯性系里

$$
\Delta x'=\gamma(\Delta x-v\Delta t)=0 ,
$$

两个事件同地。

间隔是类空的，即$c|\Delta t|<|\Delta x|$。这时$\Delta x\ne0$，取$v=\frac{c^2\Delta t}{\Delta x}$，它的绝对值也小于$c$。在这个惯性系里

$$
\Delta t'=\gamma\Bigl(\Delta t-\frac{v\Delta x}{c^2}\Bigr)=0 ,
$$

两个事件同时。

反过来，设某个惯性系里两个事件同地。它们不是同一个事件，所以$\Delta t'\ne0$，那里$\Delta s^2=c^2\Delta t'^2>0$。设某个惯性系里两个事件同时，它们就不同地，那里$\Delta s^2=-(\Delta x'^2+\Delta y'^2+\Delta z'^2)<0$。间隔不变，所以在原来的惯性系里，$\Delta s^2$也分别为正、为负。
:::

### 固有时

设两个:term[事件]{id="physics.special-relativity.event"}的间隔是:term[类时]{id="physics.special-relativity.timelike"}的。在它们同地的那个:term[惯性系]{id="physics.special-relativity.inertial-frame"}里，$\Delta s^2=c^2\Delta t'^2$。这个$\Delta t'$正是两个事件之间的:term[固有时]{id="physics.special-relativity.proper-time"}（proper time）$\Delta\tau$。

间隔不变，所以在任何惯性系里都可以直接算，不必先换过去：

$$
\Delta\tau=\frac{\sqrt{\Delta s^2}}c=\sqrt{\Delta t^2-\frac{\Delta x^2+\Delta y^2+\Delta z^2}{c^2}} .
$$

一只钟以速率$u$匀速运动时，走过的距离是$u\Delta t$，代进去得$\Delta\tau=\Delta t\sqrt{1-\frac{u^2}{c^2}}$。它和[时间延缓](lesson:physics.special-relativity.time-dilation)一致。

钟的速度在变化时，把它的:term[世界线]{id="physics.special-relativity.worldline"}（world line）分成许多小段。每一小段里近似匀速，钟走过的时间是$\sqrt{1-\frac{u^2}{c^2}}\,\dd t$。把它们加起来，就是下面的定义。

::anchor{id="def-proper-time-worldline"}
质点在惯性系里以速度$\vb u(t)$运动，速率$u=|\vb u|$始终小于$c$。从$t_1$到$t_2$，它的世界线上的固有时规定为$\tau=\int_{t_1}^{t_2}\sqrt{1-\frac{u(t)^2}{c^2}}\,\dd t$。

读法：它就是跟着质点走的钟，在这段路上走过的时间。

为什么这样规定：每一小段近似匀速，就按匀速时的公式算。这里默认了一件事，钟的快慢和加速度无关。

边界情况：每一小段的固有时都由那一小段的间隔决定，和惯性系无关，所以积分也和惯性系无关。换一个惯性系来算，被积函数和积分限都变，结果却相同。

::anchor{id="def-clock-hypothesis"}
假定一只理想的钟走得多快只取决于它此刻的速度、和加速度无关，这个假定叫作:term[时钟假设]{id="physics.special-relativity.clock-hypothesis"}（clock hypothesis）。

读法：一只钟在拐弯，另一只在直走，只要此刻一样快，它们就走得一样慢。

为什么要单独假定：:term[时间延缓]{id="physics.special-relativity.time-dilation"}（time dilation）的定理只管匀速运动的钟，加速的钟它推不出来。

边界情况：不是什么钟都配得上「理想」二字。摆钟靠重力摆动，船一加速它就乱了。原子钟和粒子的寿命则很接近理想的钟。

这个假定经过很严的检验。储存环里的缪子一直在拐弯，在瞬时和它一起走的惯性系里量，加速度约是重力加速度的$10^{18}$倍。它的寿命仍旧延长到约$\gamma$倍，和预言相差在千分之一的量级以内（例 2）。

::anchor{id="thm-max-proper-time"}
定理（直线的固有时最长）：设两个事件的间隔是类时的。在连接它们的所有世界线中（速度处处小于$c$），匀速直线运动的那条固有时最长，等于$\frac{\sqrt{\Delta s^2}}{c}$。

读法：从一件事赶到另一件事，直接匀速过去的钟走得最多，绕路的、忽快忽慢的都走得少。

:::proof
**证明**：在两个事件同地的惯性系里计算，设它们分别发生在$t_1$、$t_2$，${t_1<t_2}$。那里的匀速直线世界线就是静止不动，固有时是$t_2-t_1$。

任取另一条连接它们的世界线。它的每一小段都是类时的，换到这个惯性系里还是，速率仍小于$c$。所以

$$
\tau=\int_{t_1}^{t_2}\sqrt{1-\frac{u^2}{c^2}}\,\dd t\le\int_{t_1}^{t_2}\dd t=t_2-t_1 .
$$

速度除有限个折点外是连续的，所以只有$u$一直是 0 时才取等号。固有时和惯性系无关，这个结论在任何惯性系里都对。
:::

平面上两点之间直线最短，这里的直线却最长，原因在间隔里的减号。这个定理就是:term[双生子佯谬]{id="physics.special-relativity.twin-paradox"}（twin paradox）的答案，见[双生子佯谬与其他佯谬](lesson:physics.special-relativity.twin-paradox)。

## 几何图像

:::anim{component="function-plot"}
range: { x: [-5.8, 5.9], y: [-2.5, 4.5] }
functions:
  - expr: "x"
    label: |
      光线$x=ct$
  - expr: "-x"
    label: |
      光线$x=-ct$
  - expr: "sqrt(x^2 + 4)"
    label: |
      $c^2t^2-x^2=4$
  - expr: "sqrt(x^2 - 4)"
    label: |
      $c^2t^2-x^2=-4$
  - expr: "-sqrt(x^2 - 4)"
    label: |
      $c^2t^2-x^2=-4$（下半支）
points:
  - { x: "(1.5 - u*2.5)/sqrt(1 - u^2)", y: "(2.5 - u*1.5)/sqrt(1 - u^2)" }
  - { x: "(2.5 - u*1.5)/sqrt(1 - u^2)", y: "(1.5 - u*2.5)/sqrt(1 - u^2)" }
sliders:
  - name: u
    min: -0.5
    max: 0.9
    step: 0.01
    default: 0
    label: |
      观察者惯性系的速度$v/c$
:::

横轴是$x$，纵轴是$ct$，原点是一个:term[事件]{id="physics.special-relativity.event"}。两个圆点是另外两个事件，画的是它们在速度为$v$的:term[惯性系]{id="physics.special-relativity.inertial-frame"}里的坐标。$v=0$时：

- 上面的圆点在$x=1.5$、$ct=2.5$，和原点的间隔是:term[类时]{id="physics.special-relativity.timelike"}的。
- 下面的圆点在$x=2.5$、$ct=1.5$，和原点的间隔是:term[类空]{id="physics.special-relativity.spacelike"}的。

拖动滑块换惯性系，坐标跟着变，两个圆点却始终各自留在一条双曲线上。这就是间隔不变。

类时的圆点总在两条光线的上方，换到某一个惯性系，它正好落在纵轴上，和原点同地。类空的圆点总在光线$x=ct$的下方，换到某一个惯性系，它落在横轴上，和原点同时。

## 例题

### 例 1　判断间隔并求固有时

空间站静止在:term[惯性系]{id="physics.special-relativity.inertial-frame"}$S$的原点。$t=0$时，一艘匀速飞行的飞船从它旁边掠过，这是:term[事件]{id="physics.special-relativity.event"} A。$t=5\,\mathrm s$时，飞船经过 3 光秒外的信标，这是事件 B（光秒是光在$1\,\mathrm s$里走的距离）。

判断 A、B 的间隔是哪一类。如果是:term[类时]{id="physics.special-relativity.timelike"}的，求两个事件之间的:term[固有时]{id="physics.special-relativity.proper-time"}，以及让它们同地的惯性系的速度。

**为什么想到这么做**：用秒和光秒作单位，$c=1$，$\Delta s^2=\Delta t^2-\Delta x^2$，直接就能算。速度用「同地与同时」那条定理的证明里的$v=\frac{\Delta x}{\Delta t}$。

**推导**：$\Delta s^2=5^2-3^2=16$（光秒$^2$），是类时的。固有时是$\Delta\tau=\sqrt{16}=4\,\mathrm s$。让它们同地的惯性系，速度是$v=\frac35c=0.6c$。

用:term[洛伦兹变换]{id="physics.special-relativity.lorentz-transformation"}验证。$\gamma=1.25$，所以

$$
\Delta t'=1.25\times(5-0.6\times3)\,\mathrm s=4\,\mathrm s ,
$$

和固有时一致。

让两个事件同地的，就是飞船自己的惯性系。空间站说这段路用了 5 秒，飞船上的钟只走了 4 秒。

### 例 2　储存环里的缪子

1977 年 CERN 的储存环里，缪子（muon）以$\gamma=29.33$的速率沿圆周运动，静止时的平均寿命（mean lifetime）是$2.197\,\mu\mathrm s$。按沿:term[世界线]{id="physics.special-relativity.worldline"}的:term[固有时]{id="physics.special-relativity.proper-time"}的定义，实验室里测到的平均寿命应是多少？缪子做圆周运动，这会不会影响结论？

**为什么想到这么做**：缪子衰变，是它自身的「钟」走完了一段固有时。圆周运动时速率不变，被积函数$\sqrt{1-\frac{u^2}{c^2}}=\frac1\gamma$是常数。

**推导**：设实验室里过了$T$，固有时是

$$
\tau=\int_0^T\frac{\dd t}{\gamma}=\frac T\gamma .
$$

所以实验室里的平均寿命是$T=\gamma\tau=29.33\times2.197\,\mu\mathrm s\approx64.4\,\mu\mathrm s$，和实测一致。

速度的方向一直在变，加速度极大，结论却只用到速率。这正是对:term[时钟假设]{id="physics.special-relativity.clock-hypothesis"}的检验。

开头的第二个问题也有了答案。没有哪个:term[惯性系]{id="physics.special-relativity.inertial-frame"}能一直跟着绕圈的缪子，可每一小段路都有一个。一段一段算出固有时，再加起来，就是它自己的钟走过的时间。

## 常见误区

- 「:term[时空间隔]{id="physics.special-relativity.spacetime-interval"}总是正的。」:term[类空]{id="physics.special-relativity.spacelike"}的间隔是负的，:term[类光]{id="physics.special-relativity.lightlike"}的是零。$\Delta s^2$只是一个记号。
- 「时空间隔就是两个:term[事件]{id="physics.special-relativity.event"}的空间距离。」它把时间差和空间差合在一起。距离、时间差各自都随:term[惯性系]{id="physics.special-relativity.inertial-frame"}变，这样合起来才不变。
- 「两只钟从同一个事件赶到另一个事件，不管怎么走，走过的时间都一样。」钟走过的是沿自己那条:term[世界线]{id="physics.special-relativity.worldline"}的:term[固有时]{id="physics.special-relativity.proper-time"}，走法不同，结果一般也不同。$\frac{\sqrt{\Delta s^2}}{c}$只是匀速直线那条的固有时，也是最长的。
- 「类空间隔的两个事件，换个惯性系就能用信号联系起来。」类型和惯性系无关。类空的两个事件，在任何惯性系里都来不及用光联系。
