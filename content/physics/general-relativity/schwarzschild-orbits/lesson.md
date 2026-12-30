---
id: physics.general-relativity.schwarzschild-orbits
title: |
  史瓦西时空中的轨道
goal: |
  会用守恒的能量和角动量写出史瓦西时空中的有效势，并求最内稳定圆轨道。
prerequisites: [physics.general-relativity.schwarzschild-solution, physics.newtonian-mechanics.central-forces]
minutes: 103
summary: |
  史瓦西时空里，自由的物体只在${r>\frac{6GM}{c^2}}$处有稳定的圆轨道。
status: reviewed
---

## 这一节要回答的问题

照牛顿引力，一样东西只要绕着中心转，就掉不进中心去。角动量（angular momentum）筑起一堵墙，越往里越高。彗星贴着太阳急转一个弯又飞走，靠的就是它。

:term[黑洞]{id="physics.general-relativity.black-hole"}（black hole）旁边，这堵墙不是越往里越高。它到某一处就到了顶，再往里反而塌下去。

塌在哪里？挨着塌口转圈的东西会怎样？

## 讲解

### 牛顿的墙

先把[牛顿力学里的有效势](lesson:physics.newtonian-mechanics.central-forces#def-effective-potential)（effective potential）改写成每千克的。物体绕着质量为$M$的天体转，只受它的引力。除以物体的质量，机械能（mechanical energy）守恒就是

$$
\frac12\Bigl(\dv rt\Bigr)^2+V_{\mathrm N}(r)=\text{常数},\qquad V_{\mathrm N}(r)=-\frac{GM}r+\frac{\ell^2}{2r^2} .
$$

$\ell$是每千克的角动量。这一节总让$\varphi$朝着物体转的方向增大，所以${\ell\ge0}$。

$\frac{\ell^2}{2r^2}$就是那堵墙。绕着转也要用掉动能（kinetic energy）。靠得越近，转得越快，用掉的越多，能拿来靠近的就越少。

墙挡得住，靠两件事：$\ell$一路不变，墙又比引力势能升得快。在史瓦西的时空里，头一件还成立。后一件要重新算。

### 重新算这堵墙

物体在一颗球形天体的外面，或者在不转动的:term[黑洞]{id="physics.general-relativity.black-hole"}外面。那里的时空是:term[史瓦西度规]{id="physics.general-relativity.schwarzschild-metric"}（Schwarzschild metric），${r>r_{\mathrm s}}$，$r_{\mathrm s}$是:term[史瓦西半径]{id="physics.general-relativity.schwarzschild-radius"}（Schwarzschild radius）。$r$是:term[面积半径]{id="physics.general-relativity.areal-radius"}（areal radius），也就是一圈的周长除以$2\pi$，不是到中心的距离。

设物体合乎:term[测地线假设]{id="physics.general-relativity.geodesic-principle"}（geodesic principle）的条件，自由下落，四周是真空。它的路[总在一张过中心的平面里](lesson:physics.general-relativity.schwarzschild-solution#thm-orbit-plane)，取作${\theta=\frac\pi2}$。沿路又有[两个量不变](lesson:physics.general-relativity.schwarzschild-solution#thm-schwarzschild-conserved)，$\mathcal E$和$\ell$。所以

$$
\dv t\tau=\frac{\mathcal E}{1-\frac{r_{\mathrm s}}r},\qquad \dv\varphi\tau=\frac\ell{r^2} .
$$

$\tau$是物体自己的固有时（proper time）。$t$是:term[坐标时]{id="physics.general-relativity.coordinate-time"}（coordinate time），这里等于极远处静止的钟的读数。

还缺$\dv r\tau$。四维速度（four-velocity）和自己的内积[总是$c^2$](lesson:physics.general-relativity.geodesic-equation#thm-timelike-geodesic)，正好再给一条：

$$
\Bigl(1-\frac{r_{\mathrm s}}r\Bigr)c^2\Bigl(\dv t\tau\Bigr)^2-\frac1{1-\frac{r_{\mathrm s}}r}\Bigl(\dv r\tau\Bigr)^2-r^2\Bigl(\dv\varphi\tau\Bigr)^2=c^2 .
$$

代进前面两式，再乘上$1-\frac{r_{\mathrm s}}r$：

$$
\Bigl(\dv r\tau\Bigr)^2+\Bigl(1-\frac{r_{\mathrm s}}r\Bigr)\Bigl(c^2+\frac{\ell^2}{r^2}\Bigr)=c^2\mathcal E^2 .
$$

展开括号，两边减去$c^2$，再除以$2$。把$r_{\mathrm s}$写成$\frac{2GM}{c^2}$，式子就和牛顿的排成了一个样子。

::anchor{id="def-gr-effective-potential"}
在史瓦西度规${r>r_{\mathrm s}}$的真空里，设物体合乎测地线假设的条件，自由下落。沿路不变的能量是:term[静能]{id="physics.special-relativity.rest-energy"}（rest energy）的$\mathcal E$倍，沿路不变的每千克的角动量是$\ell$。${V_{\text{eff}}(r)=-\frac{GM}r+\frac{\ell^2}{2r^2}-\frac{GM\ell^2}{c^2r^3}}$叫作它的有效势（effective potential）。于是${\frac12\bigl(\dv r\tau\bigr)^2+V_{\text{eff}}(r)=\frac{c^2}2(\mathcal E^2-1)}$，$r$是面积半径，$\tau$是物体的固有时。

读法：和牛顿的相比，只多了末一项。它是负的，把墙往下拉，越往里拉得越狠。

为什么这样定义：$t$和$\varphi$怎样变，两个不变的量已经管住了。剩下的$r$，就能用[势能曲线与平衡](lesson:physics.newtonian-mechanics.energy-diagrams)里的办法，看一条曲线和一条水平线。

为什么会多出一项？展开以前，绕圈的$\frac{\ell^2}{r^2}$前面有一个${1-\frac{r_{\mathrm s}}r}$，$c^2$前面也有。静止在$r$处的人量到的能量，算到极远处都要打折扣，越靠近中心折扣越大。

能量的折扣是$\sqrt{1-\frac{r_{\mathrm s}}r}$。式子里的是能量的平方，所以折扣也要平方，正好是$1-\frac{r_{\mathrm s}}r$。静能的那一份打了折，就是牛顿的$-\frac{GM}r$。绕圈的那一份也要打同样的折，这就是多出来的一项。

它像一维运动，只是算式像。有三处不要读错。

- $r$是由周长定的标签，沿半径用尺量到的比$r$之差长。
- 求导用的是物体自己的钟，不是远处的钟。
- 右边不是能量，是$\frac{c^2}2(\mathcal E^2-1)$。场弱、物体慢时，$\mathcal E$和$1$差得极少，它才近似是每千克的机械能。

多出的一项有多大？它是墙的$\frac{r_{\mathrm s}}r$。和$\frac{GM}r$相比，它是$\frac{\ell^2}{c^2r^2}$。物体慢的时候，这约是$\frac{v^2}{c^2}$，$v$是绕圈的速率。

[牛顿极限](lesson:physics.general-relativity.newtonian-limit#thm-g00-potential)那一节说过，慢的物体受到两份小修正。一份有$|h_{ij}|$那么大，也就是$\frac{r_{\mathrm s}}r$上下，一份有$\frac{v^2}{c^2}$那么大。被中心束缚住的轨道上，$v^2$和$\frac{GM}r$差不多大，所以两份差不多大，谁也不能单独扔掉。地球的轨道上，它们都在$10^{-8}$上下。

边界情况：

- ${\ell=0}$，物体笔直地落，${V_{\text{eff}}=-\frac{GM}r}$，和牛顿的一字不差。
- 走到$r_{\mathrm s}$近旁，$1-\frac{r_{\mathrm s}}r$趋于零。所以不管$\ell$多大，$V_{\text{eff}}$都趋于$-\frac{c^2}2$。水平线$\frac{c^2}2(\mathcal E^2-1)$却总比这个数高。墙不管筑得多高，到这里一定已经塌光。
- 天体有表面时，只看表面以外的一段。

开头的问题有了一半答案。墙是一定会塌的，塌口在哪里，要看$\ell$。

### 半径怎样加速

能量的式子只管$\dv r\tau$的平方。对它求导，得到的是

$$
\dv r\tau\Bigl(\dv{^2r}{\tau^2}+V_{\text{eff}}'(r)\Bigr)=0 .
$$

转圆圈时$\dv r\tau$一直是零，约不掉。这时括号里是不是零，它没有说。要回到测地线方程（geodesic equation）。

::anchor{id="thm-radial-acceleration"}
**定理（半径的加速度）**　在:term[史瓦西度规]{id="physics.general-relativity.schwarzschild-metric"}${r>r_{\mathrm s}}$的真空里，物体合乎:term[测地线假设]{id="physics.general-relativity.geodesic-principle"}的条件，自由下落，$V_{\text{eff}}$是它的有效势，$\tau$是它的固有时。则沿路处处有${\dv{^2r}{\tau^2}=-V_{\text{eff}}'(r)}$，转圆圈时也一样。

:::proof
**证明**：记${A=1-\frac{r_{\mathrm s}}r}$，撇号表示对$r$求导。[史瓦西解](lesson:physics.general-relativity.schwarzschild-solution)里写过$r$的那一条测地线方程，代进${B=\frac1A}$，${\theta=\frac\pi2}$：

$$
\dv{^2r}{\tau^2}+\frac{AA'}2c^2\Bigl(\dv t\tau\Bigr)^2-\frac{A'}{2A}\Bigl(\dv r\tau\Bigr)^2-Ar\Bigl(\dv\varphi\tau\Bigr)^2=0 .
$$

代进${\dv t\tau=\frac{\mathcal E}A}$和${\dv\varphi\tau=\frac\ell{r^2}}$，

$$
\dv{^2r}{\tau^2}=-\frac{A'}{2A}\Bigl[c^2\mathcal E^2-\Bigl(\dv r\tau\Bigr)^2\Bigr]+\frac{A\ell^2}{r^3} .
$$

方括号等于$A\bigl(c^2+\frac{\ell^2}{r^2}\bigr)$，这正是展开以前的能量式。所以

$$
\dv{^2r}{\tau^2}=-\frac{A'}2\Bigl(c^2+\frac{\ell^2}{r^2}\Bigr)+\frac{A\ell^2}{r^3}=-\frac{\dd}{\dd r}\Bigl[\frac A2\Bigl(c^2+\frac{\ell^2}{r^2}\Bigr)\Bigr] .
$$

右边方括号里，就是$V_{\text{eff}}$加上常数$\frac{c^2}2$。
:::

读法：曲线往哪边低，半径就往哪边加速。走到${\dv r\tau=0}$的地方，要是曲线不平，物体就在那里掉头。

### 两条圆轨道

圆轨道是$r$一直不变的轨道。由刚才的定理，${V_{\text{eff}}'=0}$的地方才有：

$$
V_{\text{eff}}'(r)=\frac{GM}{r^4}\Bigl(r^2-\frac{\ell^2}{GM}\,r+\frac{3\ell^2}{c^2}\Bigr)=0 .
$$

照牛顿引力，每个$\ell$只配一个半径。现在括号里是二次式，最多有两个。

::anchor{id="thm-circular-orbits"}
**定理（自由下落的圆轨道）**　在:term[史瓦西度规]{id="physics.general-relativity.schwarzschild-metric"}${r>r_{\mathrm s}}$的真空里，物体合乎:term[测地线假设]{id="physics.general-relativity.geodesic-principle"}的条件，自由下落，每千克的角动量是$\ell$。${\ell<\frac{\sqrt{12}\,GM}c}$时没有圆轨道。${\ell>\frac{\sqrt{12}\,GM}c}$时恰有两条，半径是${r_\pm=\frac{\ell^2}{2GM}\Bigl(1\pm\sqrt{1-\frac{12G^2M^2}{c^2\ell^2}}\Bigr)}$。两条的半径都大于$\frac{3GM}{c^2}$，外面的$r_+$稳定，里面的$r_-$不稳定。

:::proof
**证明**：$r_\pm$是二次式的两个根。判别式要不小于零，就是${\ell^2\ge\frac{12G^2M^2}{c^2}}$。

看根在哪里。把${r=\frac{3GM}{c^2}}$代进二次式，含$\ell$的两项抵消，得数是正的。两根的平均是$\frac{\ell^2}{2GM}$，至少是$\frac{6GM}{c^2}$。所以两个根都在$\frac{3GM}{c^2}$的右边。

再看稳不稳。二次式在两根之间是负的，在两边是正的。所以$V_{\text{eff}}$从里往外先升到$r_-$，再降到$r_+$，然后又升。$r_-$是山顶，$r_+$是谷底。

$r$的加速度是$-V_{\text{eff}}'$，和一维运动一样，[谷底稳定，山顶不稳定](lesson:physics.newtonian-mechanics.energy-diagrams#thm-stability)。
:::

读法：同样的角动量，配得上两个圈。外面的一个，引力和绕转摆得平，碰一下还在附近。里面的一个像把球放在山顶上，朝哪边碰一下就往哪边去。

这里说的稳定，指$\ell$不变，沿半径轻轻推一下，$r$以后只在原处附近来回。$\ell$也变一点点时，谷底只跟着挪一点点，结论不变。

$\ell$很大时，外面的一条约在$\frac{\ell^2}{GM}$，正是牛顿的圆轨道。里面的一条贴近$\frac{3GM}{c^2}$，那就是墙顶。

边界情况：

- 物体得碰得到那里才算数。地球的$\ell$约是$10^4\frac{GM}c$。照式子算，墙也有顶，半径约$4.4$千米。太阳的半径有$70$万千米，那里早就是太阳里面，史瓦西度规管不着。
- 飞船开着发动机，不在自由下落，可以在别的半径上硬转，见第 8 题。

### 最里面的一条

$\ell$一点点减小，墙就一点点矮下去。墙顶往外挪，谷底往里挪，直到两个碰在一起。

::anchor{id="thm-isco"}
**定理（:term[最内稳定圆轨道]{id="physics.general-relativity.isco"}，innermost stable circular orbit，ISCO）**　在:term[史瓦西度规]{id="physics.general-relativity.schwarzschild-metric"}的真空里，自由下落的物体要有稳定的圆轨道，半径必须大于${r=\frac{6GM}{c^2}=3r_{\mathrm s}}$，大于它的每个半径上又都有一条。这个半径上的圆轨道叫作最内稳定圆轨道，那里${\ell=\frac{\sqrt{12}\,GM}c}$。

:::proof
**证明**：稳定的只有$r_+$。它的式子是$\frac{\ell^2}{2GM}$乘一个括号，$\ell$增大时两个因子都增大。${\ell=\frac{\sqrt{12}\,GM}c}$时，根号是零，它是$\frac{6GM}{c^2}$。

$\ell$再往上增大，它就连续地增大，要多大有多大。所以$r_+$恰好取遍大于$\frac{6GM}{c^2}$的数。

正好在分界上，${V_{\text{eff}}'=\frac{GM}{r^4}\bigl(r-\frac{6GM}{c^2}\bigr)^2}$。它在两边都是正的。往里偏一点，就一直往里加速，再也回不来。
:::

读法：从外往里，稳定的圆轨道到这里为止。它自己是一道边线，准确地说已经站不稳了。照习惯，名字里仍叫「稳定」。

为什么单给它起名：转圈的东西慢慢往里挪，过了这道线，就没有稳稳转圈的地方了。不转动的:term[黑洞]{id="physics.general-relativity.black-hole"}，旁边要是有一个发光的盘，亮的一段大体上到这里为止。

不转动的黑洞和太阳一样重时，它的半径是$8.86$千米。银河系中心的黑洞，质量是太阳的${4.3\times10^6}$倍。它要是不转，这个半径约是$0.25$个日地距离。

三段分清楚：

| 半径 | 自由的圆轨道 |
| --- | --- |
| ${r>\frac{6GM}{c^2}}$ | 有，稳定 |
| ${\frac{3GM}{c^2}<r\le\frac{6GM}{c^2}}$ | 有，不稳定 |
| ${r_{\mathrm s}<r\le\frac{3GM}{c^2}}$ | 没有 |

边界情况：

- 天体比$\frac{6GM}{c^2}$大，外面就没有这一条。:term[白矮星]{id="physics.thermal-physics.white-dwarf"}（white dwarf）、太阳都是这样。:term[中子星]{id="physics.astrophysics.neutron-star"}（neutron star）差不多就在边上。$1.4$个太阳那么重的，算出来是$12.4$千米，星自己的半径约$12$千米。
- 黑洞转动时，:term[度规]{id="physics.general-relativity.spacetime-metric"}（metric）不是史瓦西的，这个半径要重算，见[旋转黑洞](lesson:physics.general-relativity.kerr-black-holes)。

### 圆轨道上的快慢

::anchor{id="thm-circular-clock"}
**定理（圆轨道转多快）**　在:term[史瓦西度规]{id="physics.general-relativity.schwarzschild-metric"}里，物体沿:term[面积半径]{id="physics.general-relativity.areal-radius"}为$r$的圆轨道自由地转，${r>\frac{3GM}{c^2}}$。$t$是极远处静止的钟的读数，$\tau$是物体自己的固有时。则${\bigl(\dv\varphi t\bigr)^2=\frac{GM}{r^3}}$，${\dv\tau t=\sqrt{1-\frac{3GM}{c^2r}}}$。

:::proof
**证明**：$r$不变，$r$的测地线方程里只剩两项，

$$
\frac{AA'}2c^2\Bigl(\dv t\tau\Bigr)^2=Ar\Bigl(\dv\varphi\tau\Bigr)^2 .
$$

两边相除，约去$\tau$，${\bigl(\dv\varphi t\bigr)^2=\frac{c^2A'}{2r}}$。代进${A'=\frac{2GM}{c^2r^2}}$，就是第一式。

再由线元（line element），${c^2\,\dd\tau^2=Ac^2\,\dd t^2-r^2\,\dd\varphi^2}$，所以

$$
\Bigl(\dv\tau t\Bigr)^2=1-\frac{2GM}{c^2r}-\frac{r^2}{c^2}\cdot\frac{GM}{r^3}=1-\frac{3GM}{c^2r} .
$$
:::

读法：远处的人数圈数，数到的规律和[牛顿的圆轨道](lesson:physics.newtonian-mechanics.gravitation#thm-circular-orbit)一字不差。圈上的钟走得慢，一份是因为站得低，一份是因为跑得快。

一字不差，不是说那里还能用牛顿力学。$r$换成了周长除以$2\pi$，$t$换成了远处的钟。式子能这样整齐，靠的就是这两个标签挑得好。

换成当地的尺和钟，样子就变了。静止在$r$处的人，量到走过的长是$r\,\dd\varphi$，自己的钟读${\sqrt{1-\frac{r_{\mathrm s}}r}\,\dd t}$。两样相除，他量到的速率是

$$
v=\sqrt{\frac{GM}{r-r_{\mathrm s}}} .
$$

半径越小，它比牛顿的$\sqrt{\frac{GM}r}$快得越多。$r$减到$\frac{3GM}{c^2}$，它就要到光速。所以再往里，没有东西能自由地转圈。边界上轮到光了，见[光线偏折](lesson:physics.general-relativity.light-deflection)。

离中心很远时，把根号展开，${\dv\tau t\approx1-\frac{3GM}{2c^2r}}$。[全球定位系统里的相对论](lesson:physics.general-relativity.gps-clocks)由:term[引力时间延缓]{id="physics.general-relativity.gravitational-time-dilation"}（gravitational time dilation）和运动两份相加，得过同一个式子。读这一节不需要先读它。

### 往里落，放出多少能量

::anchor{id="def-accretion"}
气体、尘埃、彗星这类零散的物质受天体的引力，落到天体上，或者落进:term[黑洞]{id="physics.general-relativity.black-hole"}，使它的质量增加，这个过程叫作:term[吸积]{id="physics.general-relativity.accretion"}（accretion）。落下的气体常常先绕着中心排成一个扁平的盘，叫作:term[吸积盘]{id="physics.astrophysics.accretion-disk"}（accretion disk）。

读法：天体用引力把四周的东西收进来。

为什么单给它起名：东西往低处落，能放出能量。气体互相摩擦，变得极热，就发出光来。拿一样重、都有表面的天体来比，天体越小，东西落得越深，每千克放出的也就越多。

边界情况：

- 一颗彗星直着撞上:term[中子星]{id="physics.astrophysics.neutron-star"}，也算。落下的不必是气体，也不必有盘。
- 从旁边掠过又飞走的，不算。
- 两颗差不多重的星撞成一颗，不算，那叫:term[并合]{id="physics.general-relativity.merger"}（merger）。
- 定义里没有说一定发光。不声不响地掉进去，也算。

黑洞没有表面，气体能放出多少？先设它自由下落，$\mathcal E$不变，一点也没有放出。

气体摩擦、发光，$\mathcal E$就变了。每次碰撞、每次发光，都在一个事件处，那里四维动量（four-momentum）的总和不变。两次之间，把气体当作自由下落，各自的$\mathcal E$不变。光带的能量，算到极远处也不变。

所以把每一份气体的静能乘上它的$\mathcal E$，全部加起来，再加上光的那一份，总数一路不变。一团物质少掉的，不是给了光，就是给了别的气体。

::anchor{id="thm-isco-energy"}
**定理（转到:term[最内稳定圆轨道]{id="physics.general-relativity.isco"}为止）**　在:term[史瓦西度规]{id="physics.general-relativity.schwarzschild-metric"}的最内稳定圆轨道上，${\mathcal E=\sqrt{\frac89}\approx0.943}$。设质量为$m$的一团冷的物质，从极远处几乎静止地出发，沿一圈圈近似是圆的轨道慢慢移到那里，仍是冷的，途中丢掉的能量全都变成光，光都传到了极远处。则极远处静止的人一共收到${\bigl(1-\sqrt{\frac89}\bigr)mc^2\approx0.057\,mc^2}$的能量。

:::proof
**证明**：圆轨道上${\dv r\tau=0}$，展开以前的能量式给出${\mathcal E^2=\bigl(1-\frac{r_{\mathrm s}}r\bigr)\bigl(1+\frac{\ell^2}{c^2r^2}\bigr)}$。代进${r=\frac{6GM}{c^2}}$和${\ell^2=\frac{12G^2M^2}{c^2}}$，

$$
\mathcal E^2=\frac23\Bigl(1+\frac{12}{36}\Bigr)=\frac89 .
$$

出发时${\mathcal E=1}$，物质在极远处值$mc^2$。到了这里，对极远处来说只值$0.943\,mc^2$。照条件，丢掉的差额全都变成了光，又都传到极远处，所以那里收到的正好是这个差额。
:::

读法：每落下一千克，放出的光约合$57$克的静能。氢聚变成氦，每千克只放出约$7$克。落向黑洞，约是聚变的八倍。

这是理想化的账。

- 气体往里挪，通常要把角动量交给外面的气体，能量会跟着过去一点。交出同样多的角动量，最后接手的气体离得越远，得到的能量越少。这里当作接手的在极远处，这一份是零。
- 过了这道线，气体很快掉进去，来不及再发多少光，这里当作不发。:term[磁场]{id="physics.electromagnetism.magnetic-field"}（magnetic field）要是还拽着它，就能多放出一些。
- 靠近黑洞发出的光，有的被黑洞吞掉，传不到远处。这一份这里没有计。不转动的黑洞，它只占很小一部分。
- 黑洞转动时，能放出的可以多得多，见[旋转黑洞](lesson:physics.general-relativity.kerr-black-holes)。

### 从很远处来的

彗星从很远处来，几乎没有速度，${\mathcal E=1}$。右边的$\frac{c^2}2(\mathcal E^2-1)$是零。所以看的是：墙顶高过零没有？

::anchor{id="thm-orbit-types-gr"}
**定理（从远处几乎静止地来的）**　在:term[史瓦西度规]{id="physics.general-relativity.schwarzschild-metric"}${r>r_{\mathrm s}}$的真空里，物体合乎:term[测地线假设]{id="physics.general-relativity.geodesic-principle"}的条件，自由下落，${\mathcal E=1}$，正在往里走，还在${r>\frac{4GM}{c^2}}$的地方。${\ell>\frac{4GM}c}$时，它还没到${r=\frac{4GM}{c^2}}$就掉头，回到极远处。${\ell<\frac{4GM}c}$时，它一直往里，一步步逼近$r_{\mathrm s}$，中途不掉头。

:::proof
**证明**：${\mathcal E=1}$时${\bigl(\dv r\tau\bigr)^2=-2V_{\text{eff}}}$，

$$
\Bigl(\dv r\tau\Bigr)^2=\frac{2GM}{r^3}\Bigl(r^2-\frac{\ell^2}{2GM}\,r+\frac{\ell^2}{c^2}\Bigr) .
$$

括号里的判别式是${\ell^2\bigl(\frac{\ell^2}{4G^2M^2}-\frac4{c^2}\bigr)}$，正负由$\ell$和$\frac{4GM}c$谁大来定。

${\ell<\frac{4GM}c}$时，括号总是正的，$\dv r\tau$永远不是零。往里走的，就一直往里。

${\ell>\frac{4GM}c}$时有两个根。把${r=\frac{4GM}{c^2}}$代进括号，得数是负的，所以它夹在两根之间。物体在它外面，就只能在大的一个根外面，往里走先碰到这个根。

从根往外，$V_{\text{eff}}$由零变负，所以那里${V_{\text{eff}}'<0}$，半径往外加速，物体掉头。往外再没有别的根，它就回到极远处。
:::

读法：转得不够，墙就太矮，翻过去就回不来了。墙顶在$V_{\text{eff}}$的零线上时，分界的$\ell$是$\frac{4GM}c$。

和牛顿的比一比。那里只要${\ell\ne0}$，就到不了中心。同样是$\frac{4GM}c$，照牛顿引力，最近也还离着$\frac{8GM}{c^2}$。

边界情况：

- 正好${\ell=\frac{4GM}c}$时，物体越来越慢地靠近${r=\frac{4GM}{c^2}}$的圆，绕上无数圈，永远不到。
- 真的东西在远处总有一点速度$v$，分界就挪动一点点，挪动的比例约是$\frac{v^2}{c^2}$。由它可以算出，:term[黑洞]{id="physics.general-relativity.black-hole"}能直接吞掉多宽的一束尘埃，见第 6 题。
- ${\mathcal E<1}$的物体到不了极远处。水平线夹在谷底和墙顶之间，物体又在墙外，$r$就在两个转折点（turning point）之间来回。这和椭圆轨道相仿。

### 轨道是什么形状

最后换一个问法：不管何时走到哪里，只问路画出来是什么样。和角度有关的，用${u=\frac1r}$最省事。

::anchor{id="thm-orbit-shape"}
**定理（轨道的形状方程）**　在:term[史瓦西度规]{id="physics.general-relativity.schwarzschild-metric"}${r>r_{\mathrm s}}$的真空里，物体合乎:term[测地线假设]{id="physics.general-relativity.geodesic-principle"}的条件，自由下落，${\ell\ne0}$。把${u=\frac1r}$看成$\varphi$的函数，则${\dv{^2u}{\varphi^2}+u=\frac{GM}{\ell^2}+\frac{3GM}{c^2}\,u^2}$。

:::proof
**证明**：由${\dv\varphi\tau=\ell u^2}$和链式法则（chain rule），

$$
\dv r\tau=-\frac1{u^2}\,\dv u\varphi\cdot\ell u^2=-\ell\,\dv u\varphi,\qquad
\dv{^2r}{\tau^2}=-\ell^2u^2\,\dv{^2u}{\varphi^2} .
$$

另一边，${-V_{\text{eff}}'(r)=-GMu^2+\ell^2u^3-\frac{3GM\ell^2}{c^2}u^4}$。两边相等，除以$-\ell^2u^2$，移项就得到它。
:::

读法：照牛顿引力，右边只有第一项。解出来是圆、椭圆、抛物线和双曲线，见[开普勒定律与轨道方程](lesson:physics.newtonian-mechanics.kepler-orbits)。这里多出一项，越靠近中心越要紧。

行星轨道上，多出的一项和$u$相比，只有$\frac{3GM}{c^2r}$，最大的水星也不到千万分之一。它使椭圆自己慢慢地转，一百年才转出几十角秒，见[水星近日点的进动](lesson:physics.general-relativity.perihelion-precession)。

边界情况：圆轨道也满足它，这时$u$是常数。推导没有除以$\dv u\varphi$，所以不必另外讨论。

## 几何图像

:::anim{component="function-plot"}
range: { x: [2, 24], y: [-0.1, 0.13] }
functions:
  - expr: "-1/x + L^2/(2*x^2) - L^2/x^3"
    label: |
      史瓦西时空的$V_{\text{eff}}$
  - expr: "-1/x + L^2/(2*x^2)"
    label: |
      牛顿引力的$V_{\mathrm N}$
  - expr: "s"
    label: |
      水平线$\frac{c^2}2(\mathcal E^2-1)$
points:
  - { x: "L^2/2*(1 - sqrt(1 - 12/L^2))", y: "-1/(L^2/2*(1 - sqrt(1 - 12/L^2))) + L^2/(2*(L^2/2*(1 - sqrt(1 - 12/L^2)))^2) - L^2/(L^2/2*(1 - sqrt(1 - 12/L^2)))^3" }
  - { x: "L^2/2*(1 + sqrt(1 - 12/L^2))", y: "-1/(L^2/2*(1 + sqrt(1 - 12/L^2))) + L^2/(2*(L^2/2*(1 + sqrt(1 - 12/L^2)))^2) - L^2/(L^2/2*(1 + sqrt(1 - 12/L^2)))^3" }
sliders:
  - name: L
    min: 3
    max: 4.8
    step: 0.1
    default: 4.3
    label: |
      角动量$\ell$，以$\frac{GM}c$为单位（图上写作 L）
  - name: s
    min: -0.06
    max: 0.1
    step: 0.005
    default: 0
    label: |
      水平线的高度，以$c^2$为单位（图上写作 s）
:::

横轴是$r$，以$\frac{GM}{c^2}$为单位，图上写作 x，左端就是:term[史瓦西半径]{id="physics.general-relativity.schwarzschild-radius"}。纵轴以$c^2$为单位。两个圆点是两条圆轨道，左边的在墙顶，右边的在谷底。物体只能待在曲线不高过水平线的地方。

- 先看远处，两条曲线几乎重合。往左走，牛顿的墙一直升，史瓦西的到顶就塌。
- 减小 L，墙顶变矮，两个圆点靠拢，合在一起，然后消失。以后就没有圆轨道了。
- 把水平线放在零上，再调 L。墙顶在水平线上面时，远处来的物体碰到墙就掉头。墙顶落到水平线下面，它就一路进去。

![一张俯视的轨道图。正中有一个灰色的圆，外面套着一圈点线的圆。右上角的圆点标着「从远处来」，三条线从那里同时出发，往左下方走，起初几乎重合。虚线拐弯最早，绕过中心的左上方，从下边出去，末端有箭头。实线钻得更近，几乎贴着点线的圆绕过去，从左边出去，末端也有箭头。强调色的粗线紧挨着实线进来，再往里转进灰色的圆。右下方是图例：细实线，角动量等于 4.05 倍 GM 除以 c，转一圈多，离开；强调色粗线，3.95 倍，掉进去；虚线，4.05 倍，照牛顿引力；灰色圆点，史瓦西半径以内。](two-fates.svg)

三条路都从远处几乎静止地来，从同一处、几乎朝同一个方向出发。实线和粗线的角动量只差$2.5\%$，一条绕过一圈多又飞走，一条掉了进去。虚线的角动量和实线一样，只是照牛顿引力算。

图上把$r$和$\varphi$当作平面上的极坐标（polar coordinates）来画。$r$不是到中心的距离，所以靠近中心处，图上的长短和尺量的不一样。点线的圆是${r=\frac{4GM}{c^2}}$。

## 例题

### 例 1　类星体靠什么发光

类星体（quasar）看着像一颗星，实际上在几十亿光年以外。一颗典型的亮类星体，功率约$10^{39}$瓦，抵得上两三万亿个太阳。有的类星体，X 射线的亮度一天之内就明显变了。

取${c=2.998\times10^8\,\mathrm{m/s}}$。太阳的质量${M_\odot=1.989\times10^{30}\,\mathrm{kg}}$，${\frac{GM_\odot}{c^2}=1.477}$千米。一年是$3.156\times10^7$秒。

(1) 靠:term[吸积]{id="physics.general-relativity.accretion"}供能时，物质转到不转动的:term[黑洞]{id="physics.general-relativity.black-hole"}的:term[最内稳定圆轨道]{id="physics.general-relativity.isco"}为止。途中丢掉的能量全都变成光，传到极远处。一年要落进多少？靠氢聚变成氦，一年要烧掉多少？

(2) 一天之内就变，说明发光的地方有多大？放得下吗？

**为什么想到这么做**：功率除以每千克放出的能量，就是每秒要多少千克。大小看光：整团东西要一起变亮，消息得先从一头传到另一头，最快也是光速。

**推导**：(1) 每千克放出$0.0572c^2$，

$$
\frac{10^{39}}{0.0572\times(2.998\times10^8)^2}\,\mathrm{kg/s}\approx1.95\times10^{23}\,\mathrm{kg/s} .
$$

乘上一年的秒数，是$6.1\times10^{30}$千克，约$3.1$个太阳。氢聚变每千克只放出$0.007c^2$，一年要烧$25$个太阳。

(2) 光一天走$2.6\times10^{10}$千米，约$170$个日地距离。发 X 射线的地方不会比这大多少，和太阳系差不多。

设中心的黑洞有$10^8$个太阳那么重。最内稳定圆轨道的半径是${6\times1.477\times10^8\approx8.9\times10^8}$千米，约$6$个日地距离，放得下。

亮上一千万年，吸积只要三千万个太阳的物质，聚变要两亿五千万个。后一种还得让这么多恒星挤在太阳系大小的地方，一起猛烧。所以天文学家相信，类星体的中心是正在进食的黑洞。

一年落进三个太阳，就比整个银河系的星光还亮得多。靠的不是吃得多，是落得深。

### 例 2　银河系中心的亮斑

银河系中心有一个:term[黑洞]{id="physics.general-relativity.black-hole"}，质量约$4.3\times10^6$个太阳。2018 年，GRAVITY 干涉仪（interferometer）三次看到它旁边闪起亮斑，在天上绕着圈走，约$45$分钟一圈，误差约$15$分钟。

把亮斑当作绕着不转动的黑洞、沿圆轨道自由转的一团热气体。取${\frac{GM_\odot}{c^2}=1.477}$千米，${c=2.998\times10^8\,\mathrm{m/s}}$。

(1) 圆轨道的半径是$\frac{GM}{c^2}$的几倍？

(2) 它和:term[最内稳定圆轨道]{id="physics.general-relativity.isco"}相比，在里面还是在外面？

(3) 静止在那里的人，量到亮斑跑得多快？

**为什么想到这么做**：我们离得极远，几乎不动。亮斑每圈都回到同一处，从那里来的光，路上花的时间也一样。所以我们数到的一圈，就是$t$走过的一圈。时间换成半径，用${\bigl(\dv\varphi t\bigr)^2=\frac{GM}{r^3}}$。

**推导**：(1) 记${x=\frac{c^2r}{GM}}$。一圈的时间是

$$
T=2\pi\sqrt{\frac{r^3}{GM}}=2\pi\,\frac{GM}{c^3}\,x^{3/2} .
$$

先求$\frac{GM}{c^3}$，它是光走过$\frac{GM}{c^2}$的时间：

$$
\frac{GM}{c^3}=\frac{4.3\times10^6\times1477}{2.998\times10^8}\,\mathrm s\approx21.2\,\mathrm s .
$$

$T$是$2700$秒，所以

$$
x=\Bigl(\frac{2700}{2\pi\times21.2}\Bigr)^{2/3}\approx7.4 .
$$

(2) 最内稳定圆轨道是${x=6}$，亮斑正好在它外面一点。

可是要算上误差。一圈要是$30$分钟，${x\approx5.7}$。要是$60$分钟，${x\approx9.0}$。所以只能说，它挨着这道线，多半在外面。

(3) ${\frac vc=\sqrt{\frac{GM}{c^2(r-r_{\mathrm s})}}=\frac1{\sqrt{x-2}}\approx0.43}$。

这个圈的半径只有$0.32$个日地距离，比水星的轨道还小，中间却有四百多万个太阳那么重。一团气体以光速的四成多绕着它跑。在这样的地方，广义相对论不再是小数点后许多位的修正。

真的黑洞也许在转，轨道面也不一定正对着我们。GRAVITY 的人用更细的模型算，得到的是$6$到$10$倍，和这里的估计合得上。

## 常见误区

- 「:term[黑洞]{id="physics.general-relativity.black-hole"}旁边，什么都会被吸进去。」离得远，两条曲线几乎重合，照样稳稳地转圈。太阳换成一样重的黑洞，地球的轨道一点不变。

  要当心的有两种。一种是正在往里走、角动量又太小的，不管从多远处来，墙都挡不住。一种是挨得太近的，没有稳定的圆轨道可走。
- 「:term[最内稳定圆轨道]{id="physics.general-relativity.isco"}就是黑洞的边缘。」它在$3r_{\mathrm s}$处，那里没有面，也没有墙。飞船到了它里面，只要还在$r_{\mathrm s}$外面，发动机够强，照样出得来。往外飞得够快的石头，不用发动机也出得来。

  到此为止的，只是不费力地稳稳转圈。
- 「$\bigl(\dv\varphi t\bigr)^2=\frac{GM}{r^3}$准确成立，所以圆轨道上牛顿力学也准。」照牛顿力学，每个半径的圆轨道都稳定，静止的人量到的速率是$\sqrt{\frac{GM}r}$，转圈的钟也不会变慢。这三样到了近处都不对。
