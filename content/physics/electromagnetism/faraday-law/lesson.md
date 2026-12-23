---
id: physics.electromagnetism.faraday-law
title: |
  法拉第电磁感应定律
goal: |
  会由磁通量的变化求感应电动势，并用楞次定律判断感应电流的方向。
prerequisites: [physics.electromagnetism.ampere-law, physics.electromagnetism.dc-circuits]
minutes: 57
summary: |
  穿过回路的磁通量变化时，回路里有感应电动势$-\dv{\Phi}{t}$。
status: reviewed
---

## 这一节要回答的问题

手摇发电机空转时很轻。接上一只小灯泡，摇柄立刻沉了。灯泡只用两根导线连着，并没有压在摇柄上。是什么在拦着手？

发电机里没有电池，只有磁铁和线圈。一转起来，线圈里就有了:term[电动势]{id="physics.electromagnetism.electromotive-force"}（electromotive force）。可是把一块很强的磁铁静静地放在线圈旁边，线圈里什么也没有。什么时候会有电动势，它有多大、朝哪个方向？

## 讲解

### 电磁感应

1820 年，奥斯特（Hans Christian Ørsted）发现:term[电流]{id="physics.electromagnetism.electric-current"}（electric current）能产生:term[磁场]{id="physics.electromagnetism.magnetic-field"}（magnetic field）。反过来，磁场能不能产生电流？法拉第（Michael Faraday）断断续续试了好几年。

1831 年 8 月 29 日，他在一个铁环上绕了两组互相绝缘的线圈。一组接电池，一组接检流计（galvanometer）。电池接通和断开的一瞬间，检流计都会摆动。电流稳定以后，它却一动不动。

后来他又发现，把磁铁插进线圈或从线圈里拔出时，线圈里也有电流。美国的亨利（Joseph Henry）独立地发现了同样的现象，1832 年发表。关键不在于磁场有多强，而在于有什么东西正在变。

::anchor{id="def-induction"}
穿过闭合回路的:term[磁通量]{id="physics.electromagnetism.magnetic-flux"}（magnetic flux）变化时，回路里出现:term[电动势]{id="physics.electromagnetism.electromotive-force"}，这种现象叫作:term[电磁感应]{id="physics.electromagnetism.electromagnetic-induction"}（electromagnetic induction）。这时的电动势叫作:term[感应电动势]{id="physics.electromagnetism.induced-emf"}（induced electromotive force），它推动的电流叫作感应电流（induced current）。

读法：要紧的不是磁通量有多大，而是它正在变。

为什么这样定义：法拉第的实验有好几种。磁铁和线圈相对运动，另一个线圈的电流变化，线圈变形或者转动，都能产生电流。它们共同的一点，是穿过线圈的磁通量变了。磁通量不变，磁场再强也没有电流。

先说电动势、后说电流，是因为电动势只由磁通量变化的快慢决定。电流还要看回路的:term[电阻]{id="physics.electromagnetism.resistance"}（resistance），电阻不同，电流就不同。

边界情况：回路不必全是导线。断开的线圈，两端照样有感应电动势，只是没有持续的电流。

### 法拉第定律

::anchor{id="thm-faraday"}
定理（:term[法拉第电磁感应定律]{id="physics.electromagnetism.faraday-law"}，Faraday's law of induction）：设闭合回路$C$上凡是有:term[导体]{id="physics.electromagnetism.conductor"}（conductor）的地方，$C$都跟着导体一起动。那么$C$里的:term[感应电动势]{id="physics.electromagnetism.induced-emf"}是${\mathcal E=-\dv{\Phi}{t}}$，$\Phi$是穿过以$C$为边界的曲面的:term[磁通量]{id="physics.electromagnetism.magnetic-flux"}。$\mathcal E$的正方向（沿$C$绕行的方向）和曲面的方向按右手定则对应。$N$匝线圈串在一起、穿过每一匝的磁通量都是$\Phi$时，${\mathcal E=-N\dv{\Phi}{t}}$。

读法：磁通量变得越快，感应电动势越大。负号管的是方向，下一小段专门讲它。为什么要求回路跟着导体动，见第 7 题。

证明思路：先看:term[磁场]{id="physics.electromagnetism.magnetic-field"}不随时间变、回路在运动的情形。导线里的:term[载流子]{id="physics.electromagnetism.charge-carrier"}（charge carrier）随导线以速度$\vb v$运动，[受磁力](lesson:physics.electromagnetism.lorentz-force#def-lorentz-force)$q\vb v\times\vb B$。单位:term[正电荷]{id="physics.electromagnetism.electric-charge"}（positive charge）受的非静电力就是$\vb v\times\vb B$，所以[电动势](lesson:physics.electromagnetism.dc-circuits#def-emf)是

$$
\mathcal E=\oint_C(\vb v\times\vb B)\cdot\dd\vb l .
$$

载流子还沿着导线漂移。这一份速度带来的磁力垂直于导线，对积分没有贡献。

再看磁通量变了多少。$\dd t$时间里，线元$\dd\vb l$扫过一小块面积$(\vb v\,\dd t)\times\dd\vb l$。各段扫过的合起来，是新、旧回路之间的一圈窄带。

穿过窄带的磁通量，就是磁通量的增加。把混合积轮换一下，

$$
\dd\Phi=\oint_C\vb B\cdot\bigl((\vb v\,\dd t)\times\dd\vb l\bigr)=-\dd t\oint_C(\vb v\times\vb B)\cdot\dd\vb l .
$$

和上面的$\mathcal E$一比，就是${\mathcal E=-\dv{\Phi}{t}}$。

再看磁场随时间变、回路不动的情形。导线里的电荷原来不动，磁力是零。推动它们的，是变化的磁场产生的:term[电场]{id="physics.electromagnetism.electric-field"}（electric field，见[感生电场](lesson:physics.electromagnetism.induced-electric-field)）。实验表明，这时${\mathcal E=-\dv{\Phi}{t}}$照样成立。

所以一个式子把两种情形都包括了进去。两种原因同时存在时，它也成立。

式子里说的是「穿过回路的磁通量」，没有说是哪一个曲面。这没有关系：以同一条闭合曲线为边界的任意两个曲面，[磁通量相同](lesson:physics.electromagnetism.ampere-law#def-magnetic-flux)。

有变化的磁通量穿过电路时，基尔霍夫的[回路定律](lesson:physics.electromagnetism.dc-circuits#thm-kirchhoff)要改写。感应电动势和电池的:term[电动势]{id="physics.electromagnetism.electromotive-force"}一样，算进电动势之和里。

网线里的双绞线（twisted pair）用的也是这条定律。每绞半圈，相邻两段回路的方向就反过来。外面的磁场变化时，两段里的电动势一正一负，互相抵消（见[毕奥-萨伐尔定律](lesson:physics.electromagnetism.biot-savart)第 8 题）。

### 楞次定律

::anchor{id="thm-lenz"}
定理（:term[楞次定律]{id="physics.electromagnetism.lenz-law"}，Lenz's law）：:term[感应电流]{id="physics.electromagnetism.electric-current"}的方向，总是使它自己产生的:term[磁场]{id="physics.electromagnetism.magnetic-field"}阻碍引起感应的:term[磁通量]{id="physics.electromagnetism.magnetic-flux"}的变化。

读法：感应电流总和变化作对。磁通量要增加，它就让磁通量少增加一些。磁通量要减少，它就让磁通量少减少一些。

证明思路：这是:term[法拉第定律]{id="physics.electromagnetism.faraday-law"}里负号的意思。绕行的正方向和曲面的方向按右手定则对应。

- 磁通量增加时${\mathcal E<0}$，感应电流沿反方向流。它在回路围成的面上产生的磁场和曲面的方向相反，抵掉一部分增加。
- 磁通量减少时${\mathcal E>0}$，感应电流沿正方向流。它的磁场和曲面的方向相同，补上一部分减少。

1833 年 11 月，楞次（Heinrich Lenz）在圣彼得堡科学院宣读了这条判断方向的规则，第二年发表。

楞次定律和能量守恒是一回事。把磁铁的 N 极推向线圈，感应电流使线圈朝向磁铁的一面也像一个 N 极，把磁铁往回推。人推磁铁要做功，这些功变成线圈里的:term[焦耳热]{id="physics.electromagnetism.joule-heating"}（Joule heating）。如果感应电流反过来帮助磁通量变化，磁铁会被越吸越快，凭空得到能量。

手摇发电机变沉，也是这个道理。空转时电路没有接通，没有感应电流，磁场对线圈就没有力。接上灯泡，线圈里有了感应电流，磁场对它的力总是阻碍转动。灯丝和线圈每秒放出多少热，手每秒就要多做多少功。

### 发电机

::anchor{id="thm-generator"}
定理（转动线圈的:term[电动势]{id="physics.electromagnetism.electromotive-force"}）：$N$匝面积为$A$的平面线圈放在匀强:term[磁场]{id="physics.electromagnetism.magnetic-field"}$\vb B$里，绕垂直于$\vb B$的轴以角速度$\omega$匀速转动。取线圈平面的法线和绕行的正方向按右手定则对应，${t=0}$时法线和$\vb B$同向。那么线圈里的:term[感应电动势]{id="physics.electromagnetism.induced-emf"}是${\mathcal E=NBA\omega\sin\omega t}$。

读法：电动势按正弦规律变化，峰值是$NBA\omega$。线圈转得越快，峰值越高，变向也越勤。

证明思路：线圈平面的法线和$\vb B$的夹角是$\omega t$，穿过每一匝的:term[磁通量]{id="physics.electromagnetism.magnetic-flux"}是$BA\cos\omega t$。由:term[法拉第定律]{id="physics.electromagnetism.faraday-law"}，

$$
\mathcal E=-N\dv{}{t}(BA\cos\omega t)=NBA\omega\sin\omega t .
$$

最简单的交流发电机就是这样工作的。接上电路，就得到:term[交流电]{id="physics.electromagnetism.alternating-current"}（alternating current，怎样计算见[交流电路与阻抗](lesson:physics.electromagnetism.ac-circuits)）。

线圈的导线在磁场里运动，推动:term[电荷]{id="physics.electromagnetism.electric-charge"}的正是磁力$q\vb v\times\vb B$。[电动势与直流电路](lesson:physics.electromagnetism.dc-circuits)一节说「发电机里是磁力」，指的就是它。

电动机用的是同一个装置，只是反过来：给线圈通电，磁场使它转动。转起来以后会发生什么，见第 8 题。

## 几何图像

![平行导轨上向右滑动的金属杆：磁场垂直纸面向外，杆里的电荷受磁力沿杆向下，电流在回路里顺时针流动，杆受的安培力向左](sliding-rod.svg)

图里两条平行的导轨左端接着:term[电阻]{id="physics.electromagnetism.resistance"}$R$，金属杆架在导轨上，以速度$\vb v$向右滑动。匀强:term[磁场]{id="physics.electromagnetism.magnetic-field"}$\vb B$垂直纸面向外。杆里的:term[正电荷]{id="physics.electromagnetism.electric-charge"}受磁力$q\vb v\times\vb B$，沿杆向下。所以:term[电流]{id="physics.electromagnetism.electric-current"}在回路里沿顺时针方向流动。

用:term[楞次定律]{id="physics.electromagnetism.lenz-law"}判断，结果一样。回路围成的面积在增大，向外的:term[磁通量]{id="physics.electromagnetism.magnetic-flux"}在增加。顺时针的感应电流在回路里产生向里的磁场，阻碍磁通量增加。杆受的磁力$I\vb L\times\vb B$向左，阻碍杆的运动（例 1）。

:::anim{component="function-plot"}
range: { x: [-4, 4], y: [-2, 2] }
functions:
  - expr: "1/(1 + (v*x)^2)^1.5"
    label: |
      穿过线圈的磁通量
  - expr: "3*v^2*x/(1 + (v*x)^2)^2.5"
    label: |
      线圈里的感应电动势
sliders:
  - name: v
    min: 0.5
    max: 2
    step: 0.25
    default: 1
    label: |
      磁铁的速度$v$
:::

动画画的是一块小磁铁沿一个圆线圈的轴线匀速穿过线圈。横轴是时间（图上写作$x$），${x=0}$时磁铁正好在线圈中心。长度以线圈的半径$R$为单位，速度以每单位时间走过的$R$为单位。

小磁铁当作:term[磁矩]{id="physics.electromagnetism.magnetic-moment"}（magnetic dipole moment）为$m$的一点，磁矩沿着轴线。它离线圈中心$z$时，穿过线圈的磁通量是

$$
\Phi=\frac{\mu_0mR^2}{2(R^2+z^2)^{3/2}} .
$$

纵轴上，磁通量以它在${z=0}$时的值为单位。:term[电动势]{id="physics.electromagnetism.electromotive-force"}是它的变化率的负值：

- 磁铁靠近时，磁通量增加，电动势为负。
- 穿过中心的一刻，磁通量最大，变化率是零，电动势也是零。
- 磁铁离开时，磁通量减少，电动势为正。

拖动滑块让磁铁更快，电动势的两个峰就更高、更窄。每个峰和横轴围成的面积却不变，都等于磁通量的最大值。两个峰一负一正，合起来是零。

## 例题

### 例 1　导轨上的金属杆

两条相距$L$的平行导轨左端接着:term[电阻]{id="physics.electromagnetism.resistance"}$R$。金属杆架在导轨上，以速度$v$向右匀速滑动。匀强:term[磁场]{id="physics.electromagnetism.magnetic-field"}$B$垂直于导轨平面。导轨光滑，导轨和杆的电阻不计，:term[电流]{id="physics.electromagnetism.electric-current"}自己产生的磁场也不计。

求杆里的电流和杆受的磁力。要维持匀速运动，外力的功率是多少？

**为什么想到这么做**：回路围成的面积以$Lv$的速率增大，:term[磁通量]{id="physics.electromagnetism.magnetic-flux"}的变化率就是$BLv$。由:term[法拉第定律]{id="physics.electromagnetism.faraday-law"}得到:term[电动势]{id="physics.electromagnetism.electromotive-force"}，再求电流。有了电流，就能用[导线在磁场里受的力](lesson:physics.electromagnetism.magnetic-force-on-currents#thm-force-current)求磁力。

**推导**：电动势的大小是${\mathcal E=BLv}$，所以电流是${I=\frac{BLv}{R}}$。方向由:term[楞次定律]{id="physics.electromagnetism.lenz-law"}定，见几何图像。杆受的磁力和速度方向相反，大小是

$$
F=ILB=\frac{B^2L^2v}{R} .
$$

要匀速，就要用同样大小的外力拉着杆走。外力的功率是

$$
Fv=\frac{B^2L^2v^2}{R}=I^2R ,
$$

正好等于电阻上的:term[焦耳热]{id="physics.electromagnetism.joule-heating"}。外力做的功经过:term[电磁感应]{id="physics.electromagnetism.electromagnetic-induction"}，全部变成了热。

$R$在分母上：电阻越小，电流越大，杆越难拉。手摇发电机也这样，多并联几只灯泡，总电阻变小，摇起来就更沉。电路断开时没有电流，杆不受磁力，拉它不费劲。

### 例 2　法拉第圆盘

半径为$a$的铜盘放在匀强:term[磁场]{id="physics.electromagnetism.magnetic-field"}$B$里，绕通过盘心、平行于磁场的轴以角速度$\omega$转动。一个电刷接触盘的边缘，另一个接触转轴。求两个电刷之间的:term[电动势]{id="physics.electromagnetism.electromotive-force"}。

**为什么想到这么做**：盘上离轴$r$的一点速度是$\omega r$，那里的:term[电荷]{id="physics.electromagnetism.electric-charge"}受沿半径方向的磁力。把盘看成许多根从轴通到边缘的导线。单位正电荷受的磁力沿一根导线积分，就是电动势。

**推导**：单位正电荷受的非静电力是$\vb v\times\vb B$，沿半径方向，大小$\omega rB$。从轴到边缘积分，

$$
\mathcal E=\int_0^a\omega Br\,\dd r=\frac12B\omega a^2 .
$$

代几个数看看。盘的半径是$0.10\,\mathrm m$，磁场是$0.50\,\mathrm T$，每秒转 50 圈。电动势只有约$0.8\,\mathrm V$。整个盘只相当于一匝线圈，电压自然不高。

1831 年，法拉第用转动的铜盘得到了持续的:term[电流]{id="physics.electromagnetism.electric-current"}，做出了最早的发电机。他用的是一块磁铁的两极，磁场只穿过盘的一部分，不是匀强的，道理一样。

## 常见误区

- 「:term[磁场]{id="physics.electromagnetism.magnetic-field"}越强，:term[感应电动势]{id="physics.electromagnetism.induced-emf"}越大。」:term[电动势]{id="physics.electromagnetism.electromotive-force"}由:term[磁通量]{id="physics.electromagnetism.magnetic-flux"}变化得多快决定。磁场再强，线圈和磁场都不动、不变，就没有电动势。
- 「:term[感应电流]{id="physics.electromagnetism.electric-current"}的磁场总和原来的磁场反向。」它阻碍的是磁通量的变化。磁通量减少时，感应电流的磁场和原来的磁场同向。
- 「没有闭合的导线，就没有感应电动势。」电动势照样有，只是没有持续的电流。断开的线圈两端会出现:term[电势差]{id="physics.electromagnetism.potential-difference"}（potential difference）。
- 「:term[导体]{id="physics.electromagnetism.conductor"}在磁场里运动，里面就一定有持续的电流。」一根两头不接的直导线，在匀强磁场里匀速横着移动。磁力把:term[电荷]{id="physics.electromagnetism.electric-charge"}推向两端，两端积累的电荷很快就把后来的顶住，电流随即停下。
