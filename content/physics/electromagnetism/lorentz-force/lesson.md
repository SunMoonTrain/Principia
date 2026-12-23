---
id: physics.electromagnetism.lorentz-force
title: |
  磁场与洛伦兹力
goal: |
  会用洛伦兹力$q(\vb{E}+\vb{v}\times\vb{B})$分析带电粒子的运动，并求回旋半径和回旋频率。
prerequisites: [physics.electromagnetism.electric-field, physics.newtonian-mechanics.circular-dynamics, math.linear-algebra.cross-product, physics.newtonian-mechanics.work-energy]
minutes: 54
summary: |
  磁力垂直于速度，不做功。速度垂直于匀强磁场时，粒子绕圈。
status: reviewed
---

## 这一节要回答的问题

1932 年，劳伦斯（Ernest Lawrence）和利文斯顿（M. Stanley Livingston）发表了他们造的一台机器。它只用几千伏的:term[电压]{id="physics.electromagnetism.potential-difference"}（voltage），就让质子得到了一百多万伏才能给的能量。机器里最重的部件，是一块大磁铁。

可是磁铁对质子的力，一点也不能让质子跑得更快。那么磁铁到底帮了什么忙？

这要先弄清两件事。运动的:term[电荷]{id="physics.electromagnetism.electric-charge"}（electric charge）在磁铁旁边受多大的力，朝哪个方向？它在这个力的作用下怎样运动？

## 讲解

### 磁场

[库仑定律](lesson:physics.electromagnetism.coulomb-law)只管静止的:term[电荷]{id="physics.electromagnetism.electric-charge"}。电荷动起来以后，还会受到另一种力。

1820 年 7 月，奥斯特（Hans Christian Ørsted）发表了一个实验：导线里通电时，旁边的小磁针会偏转。可见电和磁有联系。

后来的实验表明，电荷在磁铁或:term[电流]{id="physics.electromagnetism.electric-current"}（electric current）附近运动时，会受到额外的力。1897 年，汤姆孙（J. J. Thomson）用磁铁和:term[电场]{id="physics.electromagnetism.electric-field"}（electric field）使阴极射线（cathode ray）偏转，测出了电子的荷质比（charge-to-mass ratio）。

这种力有三个特点：

- 它和电荷$q$成正比。
- 它总和速度垂直。
- 空间的每一点有一个特殊的方向，力也总和这个方向垂直。速度沿着它时，力为零。速度和它成$\theta$角时，力和$v\sin\theta$成正比。

::anchor{id="def-magnetic-field"}
以速度$\vb v$运动的:term[点电荷]{id="physics.electromagnetism.point-charge"}（point charge）$q$，在没有电场的地方受力${\vb F=q\vb v\times\vb B}$，这里的矢量场$\vb B$叫作:term[磁场]{id="physics.electromagnetism.magnetic-field"}（magnetic field），也叫磁感应强度（magnetic flux density）。磁场的单位是特斯拉（tesla），记作$\mathrm T$，${1\,\mathrm T=1\,\mathrm{N/(A\,m)}}$。

读法：知道了一处的$\vb B$，不论什么电荷、以什么速度经过那里，受的磁力都算得出来。

为什么这样定义：[叉积](lesson:math.linear-algebra.cross-product)（cross product）$q\vb v\times\vb B$恰好具备上面三个特点。它和$q$成正比，和$\vb v$、$\vb B$都垂直。它的大小是$|q|vB\sin\theta$，$\vb v$平行于$\vb B$时为零。

那个特殊的方向，就是磁场的方向。沿着它有两种指向，取小磁针静止时 N 极所指的一边。

边界情况：磁场对静止的电荷没有力，这和电场不同。

地面附近，地球磁场的大小在$25$到$65\,\mu\mathrm T$之间。医院里磁共振成像（magnetic resonance imaging，MRI）的磁体，常见的是$1.5\,\mathrm T$和$3\,\mathrm T$，是地球磁场的上万倍。

::anchor{id="def-magnetic-field-line"}
和:term[电场线]{id="physics.electromagnetism.field-line"}（electric field line）一样，处处和磁场方向相切、按磁场方向标上箭头的曲线，叫作:term[磁场线]{id="physics.electromagnetism.magnetic-field-line"}（magnetic field line），也叫磁感线。磁场强的地方画得密。

读法：顺着一条磁场线走，每到一处，前进的方向就是那里磁场的方向。

为什么这样定义：在磁铁上面放一张纸，撒上铁屑，轻敲几下。铁屑排成的曲线，大致就是磁场线的样子。

边界情况：电场线从正电荷出发，磁场线却没有这样的起点。以后会看到，找不到一处东西只往外发出磁场线，见[安培环路定理](lesson:physics.electromagnetism.ampere-law#def-monopole)。

### 洛伦兹力

::anchor{id="def-lorentz-force"}
:term[电荷]{id="physics.electromagnetism.electric-charge"}$q$以速度$\vb v$在:term[电场]{id="physics.electromagnetism.electric-field"}$\vb E$和:term[磁场]{id="physics.electromagnetism.magnetic-field"}$\vb B$里运动时，受的力是${\vb F=q(\vb E+\vb v\times\vb B)}$，叫作:term[洛伦兹力]{id="physics.electromagnetism.lorentz-force"}（Lorentz force）。

读法：电场的那一份，静止时也有。磁场的那一份，动起来才有，而且总是从侧面推。

为什么这样定义：电场力$q\vb E$和磁力$q\vb v\times\vb B$同时作用时，直接相加。1889 年，亥维赛（Oliver Heaviside）得出运动电荷受的磁力是$q\vb v\times\vb B$。1895 年，洛伦兹（Hendrik Lorentz）把电力和磁力合在一起，写成这个式子。

中学物理常把磁场的那一份单独叫作洛伦兹力。这里按通行的说法，把电场的那一份也算进去。

边界情况：$\vb v$是在测量$\vb E$、$\vb B$的那个参考系里的速度。换一个参考系，电场和磁场都会变，见狭义相对论的[电磁场张量](lesson:physics.special-relativity.field-tensor#thm-field-boost)。

两个电荷都在运动时，彼此之间一般除了电力，还有磁力。运动电荷的磁场怎样算，见[毕奥-萨伐尔定律](lesson:physics.electromagnetism.biot-savart)。速度远小于光速时，磁力比电力小得多，小多少见第 7 题。

::anchor{id="thm-magnetic-no-work"}
定理（磁力不做功）：磁力$q\vb v\times\vb B$总和速度垂直，它的功率$\vb F\cdot\vb v$为零。只受磁力的带电粒子，速率和动能都不变，磁力只改变速度的方向。

:::proof
**证明思路**：$\vb v\times\vb B$和$\vb v$垂直，所以${(q\vb v\times\vb B)\cdot\vb v=0}$。由[动能定理](lesson:physics.newtonian-mechanics.work-energy#thm-work-energy)（work-energy theorem），动能的变化率等于合力的功率：

$$
\dv{}{t}\Bigl(\frac12mv^2\Bigr)=\vb F\cdot\vb v=0 .
$$
:::

读法：磁力只管拐弯，不管快慢。

边界情况：电荷拐弯时会辐射:term[电磁波]{id="physics.electromagnetism.em-wave"}（electromagnetic wave），带走一点能量，见[拉莫尔公式](lesson:physics.electromagnetism.larmor-formula)。这一节都不计这一点损失。

### 匀强磁场里的运动

::anchor{id="thm-cyclotron"}
定理（回旋运动）：质量为$m$、:term[电荷]{id="physics.electromagnetism.electric-charge"}为$q$的粒子，在匀强:term[磁场]{id="physics.electromagnetism.magnetic-field"}$\vb B$里只受磁力，以垂直于$\vb B$的速度$v$运动，$v$远小于光速。它做匀速圆周运动，半径是${R=\frac{mv}{|q|B}}$，转一圈的时间是${T=\frac{2\pi m}{|q|B}}$，和速率无关。$R$叫作回旋半径（cyclotron radius），${f_{\mathrm c}=\frac1T=\frac{|q|B}{2\pi m}}$叫作:term[回旋频率]{id="physics.electromagnetism.cyclotron-frequency"}（cyclotron frequency），对应的角频率是${\omega_{\mathrm c}=\frac{|q|B}{m}}$。

读法：同一种粒子，快的绕大圈，慢的绕小圈，绕一圈用的时间却一样长。

:::proof
**证明思路**：取${\vb B=B\uv z}$，记${\omega=\frac{qB}{m}}$。牛顿第二定律给出

$$
\dv{v_x}t=\omega v_y,\qquad \dv{v_y}t=-\omega v_x .
$$

$v_z$不变，这里是 0。设开始时速度沿$x$方向，满足这两个方程的是

$$
v_x=v\cos\omega t,\qquad v_y=-v\sin\omega t .
$$

速度的大小不变，方向匀速转动。再积分一次，位置在一个圆上，半径是${\frac{v}{|\omega|}=\frac{mv}{|q|B}}$。
:::

核对一下：磁力$|q|vB$正好提供[圆周运动](lesson:physics.newtonian-mechanics.circular-dynamics)需要的向心力（centripetal force）$\frac{mv^2}{R}$。速率大，半径按比例变大，周长也按比例变大，所以一圈的时间不变。

往哪边转：让磁场迎面朝你指过来。这时${q>0}$的粒子顺时针转，${q<0}$的逆时针转。

速度有平行于$\vb B$的分量时，这个分量不受影响。粒子一边绕圈，一边沿磁场方向匀速前进，轨道是一条螺旋线（helix）。

边界情况：速率接近光速时，要把$m$换成$\gamma m$，其中${\gamma=\frac{1}{\sqrt{1-v^2/c^2}}}$。道理是力等于[相对论动量](lesson:physics.special-relativity.four-force#def-relativistic-force)的变化率，而磁力不改变速率，$\gamma$也就不变。能量越高，$\gamma$越大，回旋频率越低。

现在回答开头的问题。劳伦斯和利文斯顿的机器，叫作回旋加速器（cyclotron）。磁力不做功，质子的能量全部来自:term[电场]{id="physics.electromagnetism.electric-field"}。

磁铁的用处，是让质子拐弯。质子每转半圈，就回到同一道缝隙，被那里的电场再推一把。每次几千伏，推上三百来次，就有一百多万伏。没有磁铁，质子推过一次就飞走了。

电场怎样每次都赶上，见第 6 题。

### 电场和磁场互相垂直

::anchor{id="thm-crossed-fields"}
定理（互相垂直的:term[电场]{id="physics.electromagnetism.electric-field"}和:term[磁场]{id="physics.electromagnetism.magnetic-field"}里的运动）：匀强电场$\vb E$和匀强磁场$\vb B$互相垂直，${E\ll cB}$，带电粒子的速率也远小于光速。它在垂直于$\vb B$的平面里的运动，是一个匀速圆周运动，加上整体以速度${\vb u=\frac{\vb E\times\vb B}{B^2}}$的匀速平移。$\vb u$和粒子的:term[电荷]{id="physics.electromagnetism.electric-charge"}、质量都无关。

读法：粒子一边绕圈，一边横着漂。漂的方向不是电场的方向，而是和电场、磁场都垂直。

:::proof
**证明思路**：换到以$\vb u$匀速运动的参考系里。粒子的速度变成${\vb v'=\vb v-\vb u}$，[加速度不变](lesson:physics.newtonian-mechanics.relative-motion#thm-galilean)。把:term[洛伦兹力]{id="physics.electromagnetism.lorentz-force"}拆开：

$$
q(\vb E+\vb v\times\vb B)=q(\vb E+\vb u\times\vb B)+q\vb v'\times\vb B .
$$

取${\vb E=E\uv y}$，${\vb B=B\uv z}$，那么${\vb u=\frac EB\uv x}$，

$$
\vb u\times\vb B=\frac EB\uv x\times B\uv z=-E\uv y=-\vb E .
$$

所以右边第一项为零，只剩下$q\vb v'\times\vb B$。在新的参考系里，粒子的运动和只受磁力时一样，是匀速圆周运动。回到原来的参考系，再加上平移$\vb u$。

条件${E\ll cB}$保证${u\ll c}$，伽利略变换（Galilean transformation）才能用。
:::

边界情况：速度正好等于$\vb u$的粒子，圆的半径是零，只剩下平移。

::anchor{id="def-velocity-selector"}
速度恰好是$\vb u$的粒子，${\vb v'=0}$，电力和磁力抵消，沿直线匀速穿过。利用这一点，从沿$\vb u$方向射入的粒子里挑出速率为$\frac EB$的那些，这种装置叫作速度选择器（velocity selector）。挑出的速率和粒子的电荷、质量都无关。

别的速率的粒子会偏开，被出口的窄缝挡住。装置不能太长。粒子每绕完一圈，都会回到原来的直线上，所以装置要比绕一圈里漂移的路程短。

汤姆孙在 1897 年测荷质比时，就是先调到电力和磁力抵消，求出了阴极射线粒子的速度。

## 几何图像

![左右两幅图，磁场都垂直纸面向外。左：匀强磁场里，正电荷顺时针、负电荷逆时针做圆周运动，两个圆一样大，力 F 都指向圆心。右：电场竖直向上，正电荷的四条轨道上下排开，各从左端的圆点出发，都向右漂移。初速度是 −u 的轨道打出小环，初速度是 0 的有尖点，初速度是 u/2 的是起伏的波浪，初速度是 u 的是直线](orbits.svg)

左图里:term[磁场]{id="physics.electromagnetism.magnetic-field"}垂直纸面向外。:term[正电荷]{id="physics.electromagnetism.electric-charge"}和负电荷的质量相同，电荷大小相同，速率也相同。:term[洛伦兹力]{id="physics.electromagnetism.lorentz-force"}$\vb F$总指向圆心，两者转向相反。

右图里:term[电场]{id="physics.electromagnetism.electric-field"}竖直向上，磁场仍垂直纸面向外。四条曲线是正电荷从圆点出发、初速度水平时的轨道，由计算机数值求解运动方程画出，${u=\frac EB}$。

四条轨道都向右漂移，平均速度都是$u$。差别在初速度：

- 初速度是$u$：电力和磁力抵消，走直线。
- 初速度是$0$：在以$u$运动的参考系里看，粒子以速率$u$绕圈。轨道是有尖点的摆线（cycloid）。
- 初速度是$-u$：绕圈的速率是$2u$，比平移快，轨道打出小环。
- 初速度是$\frac u2$：绕圈的速率是$\frac u2$，比平移慢，轨道只是起伏的波浪。

## 例题

### 例 1　电子在磁场里绕圈

真空管里，电子以$2.0\times10^6\,\mathrm{m/s}$的速度垂直射入$1.0\,\mathrm{mT}$的匀强:term[磁场]{id="physics.electromagnetism.magnetic-field"}。求它的回旋半径和:term[回旋频率]{id="physics.electromagnetism.cyclotron-frequency"}。取${m_{\mathrm e}=9.109\times10^{-31}\,\mathrm{kg}}$，${e=1.602\times10^{-19}\,\mathrm C}$。

**为什么想到这么做**：速度垂直于磁场，电子做匀速圆周运动。半径和频率都由回旋运动的定理给出，电荷取大小$e$。

**推导**：回旋半径是

$$
R=\frac{m_{\mathrm e}v}{eB}=\frac{9.109\times10^{-31}\times2.0\times10^6}{1.602\times10^{-19}\times1.0\times10^{-3}}\,\mathrm m\approx1.14\times10^{-2}\,\mathrm m .
$$

回旋频率是

$$
f_{\mathrm c}=\frac{eB}{2\pi m_{\mathrm e}}=\frac{1.602\times10^{-19}\times1.0\times10^{-3}}{2\pi\times9.109\times10^{-31}}\,\mathrm{Hz}\approx2.80\times10^7\,\mathrm{Hz} .
$$

这个磁场只有地球磁场的二十倍左右。每秒飞两千公里的电子，却被它关在一枚硬币大小的圈里，每秒绕两千八百万圈。

圈数和速度无关，只看磁场。每特斯拉约$28\,\mathrm{GHz}$，所以测出这个频率，就知道磁场有多强。

### 例 2　质谱仪

有一类质谱仪（mass spectrometer），让带正电的离子先通过速度选择器。那里的:term[电场]{id="physics.electromagnetism.electric-field"}$E$和:term[磁场]{id="physics.electromagnetism.magnetic-field"}$B_1$互相垂直。

离子从出口射出，再垂直射入另一个匀强磁场$B_2$。它转过半圈后打在底片上，落点离入口$d$。求离子的荷质比$\frac qm$。

**为什么想到这么做**：能沿直线穿过速度选择器的离子，速率都一样，由$E$和$B_1$定。进入$B_2$以后它做匀速圆周运动，$d$是直径。知道了速率和半径，就能反推荷质比。

**推导**：速率是${v=\frac{E}{B_1}}$。半径是

$$
\frac d2=\frac{mv}{qB_2}=\frac{mE}{qB_1B_2},
$$

所以

$$
\frac qm=\frac{2E}{B_1B_2d} .
$$

:term[电荷]{id="physics.electromagnetism.electric-charge"}相同时，$d$和质量成正比。氖有两种常见的同位素（isotope），质量约是氢原子的 20 倍和 22 倍，落点到入口的距离就相差一成。底片上出现两条线，等于用一把尺子称出了两种原子的质量。

## 常见误区

- 「磁铁的力能让带电粒子越跑越快。」磁力总和速度垂直，不做功，只改变速度的方向。要改变速率，得靠:term[电场]{id="physics.electromagnetism.electric-field"}。
- 「速度越大，粒子回旋一圈的时间越长。」半径和速率成正比，周长也是，所以一圈的时间不变。速度接近光速时，一圈的时间才会变长。
- 「:term[磁场]{id="physics.electromagnetism.magnetic-field"}的方向就是运动:term[电荷]{id="physics.electromagnetism.electric-charge"}受力的方向。」受力$q\vb v\times\vb B$和磁场垂直，也和速度垂直。
- 「正电荷在磁场里总是逆时针转。」转向取决于从哪一侧看。磁场迎面朝你指来时，正电荷顺时针转，负电荷逆时针转。从背后看，两者都反过来。
