---
id: physics.electromagnetism.lienard-wiechert
title: |
  运动点电荷的场
goal: |
  会写出李纳-维谢尔势，并求匀速运动的点电荷的电场。
prerequisites: [physics.electromagnetism.retarded-potentials]
minutes: 49
summary: |
  运动点电荷的势要乘一个因子；匀速时电场从此刻的位置出发。
status: reviewed
---

## 这一节要回答的问题

一个电子以$0.80c$从你面前 3 米处飞过。它离你最近的那一刻，你量它的:term[电场]{id="physics.electromagnetism.electric-field"}（electric field）。

光走过 3 米也要$10\,\mathrm{ns}$，这段时间里电子又飞出去两米多。所以你此刻收到的消息，是它还在别处时发出的。那么你量到的电场，沿着哪条连线？是连到它发出消息的地方，还是连到它此刻的位置？

[毕奥-萨伐尔定律](lesson:physics.electromagnetism.biot-savart)一节给过运动:term[点电荷]{id="physics.electromagnetism.point-charge"}（point charge）的:term[磁场]{id="physics.electromagnetism.magnetic-field"}（magnetic field），那只在速度远小于光速时成立。速度大了，就要从:term[推迟势]{id="physics.electromagnetism.retarded-potentials"}（retarded potentials）重新算起。

## 讲解

### 推迟位置

:term[点电荷]{id="physics.electromagnetism.point-charge"}$q$沿轨迹$\vb w(t)$运动，速度是${\vb v=\dv{\vb w}t}$。设它的速率不超过某个小于$c$的值。

由[推迟势](lesson:physics.electromagnetism.retarded-potentials#thm-retarded-potentials)的定理，场点此刻的势，只取决于:term[电荷]{id="physics.electromagnetism.electric-charge"}（electric charge）在:term[推迟时间]{id="physics.electromagnetism.retarded-time"}（retarded time）$t_{\mathrm r}$的状态。点电荷在动，$t_{\mathrm r}$就要由一个方程来定：

$$
|\vb r-\vb w(t_{\mathrm r})|=c(t-t_{\mathrm r}) .
$$

意思是，电荷在$t_{\mathrm r}$时刻所在的位置发出的消息，正好在$t$时刻到达场点$\vb r$。

::anchor{id="thm-retarded-time-unique"}
定理（推迟时间只有一个）：电荷的速率不超过某个小于$c$的值时，对每个场点$\vb r$和时刻$t$，满足${|\vb r-\vb w(t_{\mathrm r})|=c(t-t_{\mathrm r})}$的$t_{\mathrm r}$恰有一个。

读法：跑得比光慢的电荷，在任何时刻只能在一个位置上被「看到」。

:::proof
**证明思路**：看函数${g(t')=c(t-t')-|\vb r-\vb w(t')|}$。它的零点就是推迟时间。

前一项随$t'$以速率$c$减小。后一项是电荷到场点的距离，变化的速率不超过电荷的速率，比$c$小。所以$g$严格减小，零点至多一个。

${t'=t}$时，${g=-|\vb r-\vb w(t)|\le0}$。往过去推，两项之差越拉越大，${t'\to-\infty}$时${g\to+\infty}$。所以$g$恰有一个零点（几何图像里的动画）。
:::

::anchor{id="def-retarded-position"}
$\vb w(t_{\mathrm r})$叫作电荷的推迟位置（retarded position）。记${\vb R=\vb r-\vb w(t_{\mathrm r})}$，它的长度是${R=c(t-t_{\mathrm r})}$，方向是${\uv R=\frac{\vb R}{R}}$。

读法：$\vb R$是从「看到的」电荷指向场点的箭头。

为什么这样定义：$t$时刻场点「看到」的电荷，就在推迟位置上。今晚看到的星星也是这样，它在天上的位置，是发光时的位置。

边界情况：电荷静止时，推迟位置就是它的位置。电荷的速度接近光速时，推迟位置可以远远落在此刻位置的后面（例 1）。

### 李纳-维谢尔势

::anchor{id="thm-lienard-wiechert"}
定理（:term[李纳-维谢尔势]{id="physics.electromagnetism.lienard-wiechert-potentials"}，Liénard–Wiechert potentials）：真空里，:term[点电荷]{id="physics.electromagnetism.point-charge"}$q$的速率不超过某个小于$c$的值。它产生的:term[推迟势]{id="physics.electromagnetism.retarded-potentials"}是${\varphi(\vb r,t)=\frac{q}{4\pi\varepsilon_0}\cdot\frac{1}{R-\vb R\cdot\vb v/c}}$，${\vb A(\vb r,t)=\frac{\vb v}{c^2}\varphi(\vb r,t)}$，其中$\vb R$、$R$和$\vb v$都取:term[推迟时间]{id="physics.electromagnetism.retarded-time"}$t_{\mathrm r}$的值。

读法：和静止的点电荷比，势多了因子$\frac{1}{1-\uv R\cdot\vb v/c}$。电荷发出消息时正朝着场点来，因子大于 1，势就放大。正离场点而去，因子小于 1，势就缩小。

:::proof
**证明思路**：把点电荷看成很小的一团:term[电荷]{id="physics.electromagnetism.electric-charge"}，代入推迟势。

各处取的推迟时间不同，离场点远的部分取较早的时刻。电荷团朝场点运动时，在被信号「扫过」的过程中，自己还在前进。扫过的范围就比它实际的大小大。所以$\int\rho(\vb r',t_{\mathrm r})\dd V'$不等于$q$，而是$\frac{q}{1-\uv R\cdot\vb v/c}$（第 5 题）。

电荷团很小，分母里的$|\vb r-\vb r'|$都可以换成$R$，就得到$\varphi$。$\vb A$里的:term[电流密度]{id="physics.electromagnetism.current-density"}（current density）是$\rho\vb v$，做法一样。
:::

李纳（Alfred-Marie Liénard）在 1898 年，维谢尔（Emil Wiechert）在 1900 年，各自独立得到这两个公式。那时还没有狭义相对论。这样的公式，对接近光速的电荷还靠得住吗？第 8 题来谈。

### 运动点电荷的电场和磁场

::anchor{id="thm-lw-fields"}
定理（运动:term[点电荷]{id="physics.electromagnetism.point-charge"}的场）：真空里，点电荷$q$的速率不超过某个小于$c$的值。记${\vb u=c\uv R-\vb v}$，$\vb a$是:term[电荷]{id="physics.electromagnetism.electric-charge"}在:term[推迟时间]{id="physics.electromagnetism.retarded-time"}的加速度，$\vb v$、$\vb R$也取这一时刻的值，则${\vb E(\vb r,t)=\frac{q}{4\pi\varepsilon_0}\cdot\frac{R}{(\vb R\cdot\vb u)^3}\bigl[(c^2-v^2)\vb u+\vb R\times(\vb u\times\vb a)\bigr]}$，${\vb B(\vb r,t)=\frac1c\uv R\times\vb E(\vb r,t)}$。

读法：场点此刻的场，由电荷在推迟时间的位置、速度和加速度全部定下来。

:::proof
**证明思路**：把:term[李纳-维谢尔势]{id="physics.electromagnetism.lienard-wiechert-potentials"}代入${\vb E=-\nabla\varphi-\pdv{\vb A}t}$、${\vb B=\curl\vb A}$。

计算很长，要点是$t_{\mathrm r}$随场点和时刻变。对${|\vb r-\vb w(t_{\mathrm r})|=c(t-t_{\mathrm r})}$两边求导，得

$$
\pdv{t_{\mathrm r}}t=\frac{cR}{\vb R\cdot\vb u},\qquad \nabla t_{\mathrm r}=-\frac{\vb R}{\vb R\cdot\vb u} .
$$

对$\vb v(t_{\mathrm r})$求导时，就出现了加速度。
:::

::anchor{id="def-radiation-field"}
运动点电荷的:term[电场]{id="physics.electromagnetism.electric-field"}里，和加速度无关的第一项叫作:term[速度场]{id="physics.electromagnetism.velocity-field"}（velocity field），正比于加速度的第二项叫作:term[辐射场]{id="physics.electromagnetism.radiation-field"}（radiation field）。

读法：第一份只看电荷怎样走，第二份只在电荷改变速度时才有。

为什么这样定义：两份随距离减小的快慢不同。${\vb R\cdot\vb u=R(c-\uv R\cdot\vb v)}$，和$R$成正比。代进去就看出，在取定的方向上：

- 速度场按$\frac1{R^2}$减小，和库仑场一样。
- 辐射场只按$\frac1R$减小。

辐射场和相应的:term[磁场]{id="physics.electromagnetism.magnetic-field"}的乘积，按$\frac1{R^2}$减小。球面越大，面积越大，两者正好抵消。所以穿过大球面的能流不随球面增大而减小，能把能量带到无穷远（见[拉莫尔公式](lesson:physics.electromagnetism.larmor-formula)）。

边界情况：电荷匀速运动时没有辐射场。电荷静止时，速度场就是库仑场。

### 匀速运动的点电荷

::anchor{id="thm-uniform-charge"}
定理（匀速运动的:term[点电荷]{id="physics.electromagnetism.point-charge"}的场）：真空里，:term[电荷]{id="physics.electromagnetism.electric-charge"}$q$一直以速度$\vb v$匀速运动，${v<c}$。记${\vb R_{\mathrm p}=\vb r-\vb w(t)}$，它从电荷此刻的位置指向场点，$\theta$是它和$\vb v$的夹角，${\beta=\frac vc}$。$t$时刻的:term[电场]{id="physics.electromagnetism.electric-field"}是${\vb E=\frac{q}{4\pi\varepsilon_0}\cdot\frac{1-\beta^2}{(1-\beta^2\sin^2\theta)^{3/2}}\cdot\frac{\uv R_{\mathrm p}}{R_{\mathrm p}^2}}$，:term[磁场]{id="physics.electromagnetism.magnetic-field"}是${\vb B=\frac{1}{c^2}\vb v\times\vb E}$。

读法：电场沿着从电荷此刻的位置引出的半径。${q>0}$时向外，${q<0}$时向里。大小和方向有关：

- 运动方向上（${\theta=0}$），是静止时的$1-\beta^2$倍，变弱。
- 垂直方向上，是静止时的$\frac{1}{\sqrt{1-\beta^2}}$倍，变强。

所以电场向垂直于运动的方向聚拢。

:::proof
**证明思路**：${\vb a=\vb 0}$，只剩:term[速度场]{id="physics.electromagnetism.velocity-field"}。

电荷从推迟位置走到此刻的位置，用了${t-t_{\mathrm r}=\frac Rc}$，走过$\frac Rc\vb v$。所以

$$
\vb R_{\mathrm p}=\vb R-\frac Rc\vb v,\qquad R\vb u=c\vb R-R\vb v=c\vb R_{\mathrm p} .
$$

可见$\vb u$沿着从此刻的位置指向场点的方向（下图）。由这个三角形还能算出

$$
\vb R\cdot\vb u=cR_{\mathrm p}\sqrt{1-\beta^2\sin^2\theta} ,
$$

代入就得$\vb E$（第 6 题）。

再看磁场。在${\vb B=\frac1c\uv R\times\vb E}$里，把$\uv R$写成$\frac1R\bigl(\vb R_{\mathrm p}+\frac Rc\vb v\bigr)$。和$\vb E$平行的部分叉乘为零，剩下$\frac1{c^2}\vb v\times\vb E$。
:::

奇怪的地方在于，电荷并没有办法把此刻的位置告诉远处。远处收到的，只有它在推迟位置时发出的消息。电场怎么会指得这样准？第 7 题来谈。

这种聚拢的形状，和狭义相对论有什么关系，见第 8 题。

边界情况：速度远小于光速时，$\vb E$就是此刻位置的库仑场，磁场成为

$$
\vb B=\frac{1}{c^2}\vb v\times\vb E\approx\frac{\mu_0}{4\pi}\frac{q\vb v\times\uv R_{\mathrm p}}{R_{\mathrm p}^2} ,
$$

正是[毕奥-萨伐尔定律](lesson:physics.electromagnetism.biot-savart)一节里运动电荷的磁场。

## 几何图像

![匀速向右运动的正点电荷：推迟位置、此刻的位置和场点组成一个三角形；从推迟位置到场点的距离是光走过的距离，从推迟位置到此刻位置是电荷走过的距离，场点处的电场沿此刻的位置指向场点的方向](retarded-geometry.svg)

:term[正电荷]{id="physics.electromagnetism.electric-charge"}匀速向右运动。$t_{\mathrm r}$时刻它在推迟位置。从那里发出的消息走过${R=c(t-t_{\mathrm r})}$，在$t$时刻到达场点$P$。这段时间里电荷走了$\frac Rc\vb v$，到了此刻的位置。

三角形的第三条边是$\vb R_{\mathrm p}$，从此刻的位置指向场点。匀速运动时，$P$处的:term[电场]{id="physics.electromagnetism.electric-field"}正沿着它。

:::anim{component="function-plot"}
range: { x: [-6, 1], y: [0, 6] }
functions:
  - expr: "-x"
    label: |
      $c(t-t')$：$t'$时刻发出的消息到$t$时刻走过的距离
  - expr: "sqrt(1 + b^2*x^2)"
    label: |
      $t'$时刻电荷到场点的距离
points:
  - { x: "-1/sqrt(1 - b^2)", y: "1/sqrt(1 - b^2)" }
sliders:
  - name: b
    min: 0
    max: 0.95
    step: 0.05
    default: 0.8
    label: |
      电荷的速度和光速之比$\beta$
:::

电荷沿直线匀速运动，${t'=0}$时经过离场点最近的点，最近距离是$d$。我们问的是场点在${t=0}$时刻的场。横轴是时刻$t'$，以$\frac dc$为单位。纵轴是距离，以$d$为单位。

斜线是$t'$时刻发出的消息，到${t=0}$时能走多远。曲线是$t'$时刻电荷到场点的距离。两者的交点（图上的点）就是:term[推迟时间]{id="physics.electromagnetism.retarded-time"}。

曲线升降得总比斜线慢，所以只有一个交点。$\beta$越大，交点越往左，推迟位置落得越远。

## 例题

### 例 1　飞过的电子

一个电子以$0.80c$沿直线匀速飞行，离场点最近时相距${d=3.0\,\mathrm m}$，取这一时刻为${t=0}$。

求场点在${t=0}$时刻的:term[推迟时间]{id="physics.electromagnetism.retarded-time"}和推迟位置。这一时刻场点处的:term[电场]{id="physics.electromagnetism.electric-field"}，是静止时同样距离上库仑场的几倍，沿什么方向？

**为什么想到这么做**：推迟时间由${|\vb r-\vb w(t_{\mathrm r})|=c(0-t_{\mathrm r})}$定。电场用匀速运动的定理，此刻的位置就是离场点最近的点，${\theta=90^\circ}$。

**推导**：取电子沿$x$轴运动，${t=0}$时在原点，场点在$(0,d,0)$。把${\sqrt{(vt_{\mathrm r})^2+d^2}=-ct_{\mathrm r}}$两边平方，得${t_{\mathrm r}^2(c^2-v^2)=d^2}$。取负根：

$$
t_{\mathrm r}=-\frac{d}{c\sqrt{1-\beta^2}}=-\frac{3.0}{3.00\times10^8\times0.60}\,\mathrm s\approx-1.67\times10^{-8}\,\mathrm s .
$$

推迟位置在${x=vt_{\mathrm r}=-4.0\,\mathrm m}$。它到场点的距离是${\sqrt{4.0^2+3.0^2}\,\mathrm m=5.0\,\mathrm m}$，正是光在$16.7\,\mathrm{ns}$里走过的距离。

${\theta=90^\circ}$时，电场是库仑场的${\frac{1}{\sqrt{1-\beta^2}}=\frac53\approx1.67}$倍。它沿着场点和原点的连线。电子带负电，所以指向原点，也就是电子此刻的位置。

开头的问题有了答案。你收到的消息，是电子还差 4 米才飞到你面前时发出的。消息斜着走了 5 米，所以比走 3 米的$10\,\mathrm{ns}$还要久。量到的电场却不指向它当时的位置，而是正对着它此刻的位置，比静止时还强了三分之二。

### 例 2　绕核运动的电子产生的磁场

按玻尔模型的经典图像，氢原子里的电子以$2.19\times10^6\,\mathrm{m/s}$的速率绕原子核做半径为${5.29\times10^{-11}\,\mathrm m}$的圆周运动。估计它在原子核处产生的:term[磁场]{id="physics.electromagnetism.magnetic-field"}。

**为什么想到这么做**：[毕奥-萨伐尔定律](lesson:physics.electromagnetism.biot-savart)一节例 2 算过它，用的是低速的公式。现在有了精确的场，可以查一查那样算漏了什么。

**推导**：先看推迟。${\beta=\frac vc\approx0.0073}$。光从电子走到核的时间里，电子只转过$\frac{v}{R}\cdot\frac Rc$，也就是$\beta$弧度，不到半度。况且圆轨道上，电子在哪一处给核的磁场都一样，推迟没有影响。

再看:term[速度场]{id="physics.electromagnetism.velocity-field"}。速度和半径垂直，它带来的磁场是低速结果的$1-\beta^2$倍。低速的结果是

$$
B\approx\frac{\mu_0}{4\pi}\frac{ev}{R^2}=10^{-7}\times\frac{1.602\times10^{-19}\times2.19\times10^6}{(5.29\times10^{-11})^2}\,\mathrm T\approx12.5\,\mathrm T .
$$

方向垂直于轨道平面。

最后看:term[辐射场]{id="physics.electromagnetism.radiation-field"}。电子有向心加速度，在原子核处，它正好沿着$\uv R$。代进定理算下来，辐射场带来的磁场和上面的同方向。它的大小是上面的$\beta^2$倍，也就是十万分之五左右。

这一小份正好补上速度场短少的那一份。所以低速的公式用在这里，一点也没有算漏。铁芯电磁铁的磁场受铁的磁饱和限制，一般只有约$2\,\mathrm T$，原子内部的磁场比它强得多。

真实的氢原子要用量子力学描述，这个经典估计给出的只是数量级（见[原子光谱与玻尔模型](lesson:physics.quantum-mechanics.bohr-model)）。

## 常见误区

- 「运动:term[电荷]{id="physics.electromagnetism.electric-charge"}的:term[电场]{id="physics.electromagnetism.electric-field"}，沿着从推迟位置引出的半径。」匀速运动时，它沿着从此刻的位置引出的半径。推迟位置是消息发出的地方，不是电场指着的地方（例 1）。
- 「:term[李纳-维谢尔势]{id="physics.electromagnetism.lienard-wiechert-potentials"}只是低速时的近似。」它是:term[推迟势]{id="physics.electromagnetism.retarded-potentials"}对:term[点电荷]{id="physics.electromagnetism.point-charge"}的精确结果，推导里没有假定速度小。速度接近光速时照样能用，道理见第 8 题。
- 「点电荷的推迟势，就是把库仑势里的距离换成推迟时的距离。」还要乘以$\frac{1}{1-\uv R\cdot\vb v/c}$。电荷团被信号扫过时自己也在动，积分不等于$q$。
