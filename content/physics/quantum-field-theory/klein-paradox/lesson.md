---
id: physics.quantum-field-theory.klein-paradox
title: |
  克莱因佯谬：一个粒子不够用
goal: |
  会说明把粒子关进康普顿波长以内、或台阶高过两份静能时，为什么不能再只讲一个粒子，会算没有自旋的粒子在高台阶上的反射，并会用自然单位换算。
prerequisites: [physics.quantum-mechanics.wkb-approximation, physics.special-relativity.relativistic-collisions]
minutes: 129
summary: |
  关得太紧、墙太高又太陡时，粒子会成对冒出来，得换成场来记账。
status: reviewed
---

## 这一节要回答的问题

一堵墙挡住一个电子。把墙加高，电子过不去。再加高，还是过不去。照量子力学，它会伸进墙里一点点，墙越高，伸进去的越少。

1929 年，克莱因（Oskar Klein）拿刚出现一年的相对论电子方程，重算了这道题。对很慢的电子，墙高过约一百万电子伏以后，电子又过去了。墙再高也拦不住，总有一部分过去。

换成另一类粒子，结果更怪。把墙加到差不多高，射去一百个，弹回来的可以有几百个。

两处的算式都没有错。那么，题目里哪一句话说错了？

## 讲解

### 把一个粒子关得太紧

先不管墙，只问一件小事：一个电子的位置，能定得多准？

[不确定关系](lesson:physics.quantum-mechanics.uncertainty-wave-packets#thm-uncertainty)（uncertainty principle）本身没有设下限。想定得准，就让动量散得开，动量散得开，能量就大。照量子力学，付得起能量，想多准就多准。

相对论在这里插进一句话。能量够大，就能变成新的粒子。动能超过$2mc^2$，就够造出一对新的：一个电子，一个正电子（positron）。正电子和电子一样重，电荷相反，是电子的反粒子（antiparticle）。

所以要算一笔账：关到多紧，动能才会到$2mc^2$？

把粒子关在大小约$a$的地方，动量的大小一般有${p\sim\frac\hbar a}$。这是[不确定关系那一节](lesson:physics.quantum-mechanics.uncertainty-wave-packets#thm-confinement-energy)用过的粗估，只看数量级。粒子可能很快，所以动能要用相对论的写法，也就是总能量减去:term[静能]{id="physics.special-relativity.rest-energy"}（rest energy，静止时的能量）：

$$
K=\sqrt{p^2c^2+m^2c^4}-mc^2 .
$$

只有一个长度能拿来和$a$比。

::anchor{id="def-reduced-compton-wavelength"}
设粒子的质量是$m$，${m>0}$。${\bar\lambda=\frac\hbar{mc}}$叫作这种粒子的:term[约化康普顿波长]{id="physics.quantum-field-theory.reduced-compton-wavelength"}（reduced Compton wavelength）。

读法：动量是$mc$的波，相位走过 1 弧度的那段长度。电子的是$386\,\mathrm{fm}$，${1\,\mathrm{fm}=10^{-15}\,\mathrm m}$。

为什么要它：由$\hbar$、$c$和一个质量，只凑得出这一个长度。粒子越重，它越短。质子的只有$0.21\,\mathrm{fm}$。

它乘上$2\pi$，就是[康普顿散射](lesson:physics.quantum-mechanics.compton-scattering#def-compton-wavelength)里的康普顿波长（Compton wavelength）。边界情况：没有质量的粒子，例如光子（photon），没有这样一个长度。

代进去算，电子的$mc^2$是$0.511\,\mathrm{MeV}$。

| 关到多大 | $pc$ | 动能 |
| --- | --- | --- |
| $\bar\lambda$ | $mc^2$ | $0.41\,mc^2$ |
| $\frac{\bar\lambda}2$ | $2mc^2$ | $1.24\,mc^2$ |
| $\frac{\bar\lambda}3$ | $3mc^2$ | $2.16\,mc^2$ |

关到$\bar\lambda$的三分之一，动能就够造一对了。这是粗估，系数不能当真，靠得住的是：转折发生在$\bar\lambda$上下。

换一个办法，结果也一样。要看清电子在哪里，就拿光去照，波长得比想要的精度短。光子打在静止的电子上，造出一对正负电子，[阈能](lesson:physics.special-relativity.relativistic-collisions#thm-threshold)（threshold energy）的定理给出

$$
E_\gamma=\frac{(3m)^2c^4-m^2c^4}{2mc^2}=4mc^2 .
$$

这样的光子，波长除以$2\pi$是$\frac{\bar\lambda}4$。光再短下去，照完一看，那里可能有两个电子和一个正电子。哪一个是原来那个？电子个个一样，没有办法问。

所以「一个电子的位置」这句话，只准到$\bar\lambda$上下。再往下，连「一个」都保不住。

那么以前为什么从来没有出过事？因为氢原子比$\bar\lambda$大得多。照同样的粗估，那里电子的动能只有十几电子伏，离一百万电子伏差得远。

### 能量有两个根

再看方程。相对论里，能量和动量满足${E^2=p^2c^2+m^2c^4}$。开方有两个根：

$$
E=\pm\sqrt{p^2c^2+m^2c^4} .
$$

下面那一支是负的，而且没有底。教相对论时，它被一句「能量是正的」打发掉了。

真的电子带着:term[自旋]{id="physics.quantum-mechanics.spin"}（spin），也就是自己带着的一份角动量，方程要复杂得多。先拿没有自旋的粒子来算，$\pi^-$介子（negative pion）就是一种。两类粒子的结论，后面并排写出来。

把$E$、$p$换成对时间、对位置求导，就得到方程。[薛定谔方程](lesson:physics.quantum-mechanics.schrodinger-equation)第 7 题见过它没有势能时的样子。那里算出两件事：$|\psi|^2$的总量会变，另有一个量$Q$守恒，却可以是负的。

现在加上墙。墙由静电做成，粒子在$x$处的电势能是$V(x)$。总能量$E$里，有$V$这么多是电势能，剩下的$E-V$才是:term[静能]{id="physics.special-relativity.rest-energy"}加动能。所以该写${(E-V)^2=p^2c^2+m^2c^4}$。

::anchor{id="def-klein-gordon"}
质量是$m$、没有自旋的带电粒子，沿一条直线运动，静电势能$V(x)$不随时间变。方程${\bigl(i\hbar\pdv{}t-V\bigr)^2\psi=-\hbar^2c^2\pdv{^2\psi}{x^2}+m^2c^4\psi}$叫作:term[克莱因-戈尔登方程]{id="physics.quantum-field-theory.klein-gordon-equation"}（Klein–Gordon equation）。

读法：就是${(E-V)^2=p^2c^2+m^2c^4}$，把能量换成对时间求导，动量换成对位置求导。

为什么这样写：平面波（plane wave）代进去，正好得到相对论的能量和动量。它对时间求两次导数，所以两个根都在里面，去不掉。

边界情况有两个。有一种墙不抬高能量，而是让粒子变重，那就要加在$m$上。那样的墙越高，挡得越严，下面讲的怪事不会有。粒子不带电的话，静电做的墙它根本看不见。

能量确定的解写成${\psi=\varphi(x)e^{-iEt/\hbar}}$，方程化成

$$
-\hbar^2c^2\dv{^2\varphi}{x^2}=\bigl[(E-V)^2-m^2c^4\bigr]\varphi .
$$

方括号是正数，$\varphi$就是一起一伏的波。是负数，$\varphi$就按指数变。

方括号里是平方，全部怪事都从这里来。$V$抬高时，$(E-V)^2$先变小。等$V$超过$E$，它又变大了。

还要知道什么东西守恒，才说得出「弹回多少」。

::anchor{id="thm-charge-flow"}
**定理**　设$\psi$满足静电势能是$V(x)$的克莱因-戈尔登方程，$V$取实数值，不随时间变。记${D\psi=\pdv\psi t+\frac{iV}\hbar\psi}$，${\rho=\frac{i\hbar}{2mc^2}\bigl(\psi^*D\psi-\psi(D\psi)^*\bigr)}$，${j=\frac\hbar m\Im\bigl(\psi^*\pdv\psi x\bigr)}$。那么${\pdv\rho t+\pdv jx=0}$。能量是$E$的定态（stationary state）上，${\rho=\frac{E-V}{mc^2}|\psi|^2}$，$j$处处相等。

:::proof
**证明**：方程写成${D^2\psi=c^2\pdv{^2\psi}{x^2}-\frac{m^2c^4}{\hbar^2}\psi}$。$V$取实数值，所以${\pdv{}t(\psi^*D\psi)=|D\psi|^2+\psi^*D^2\psi}$。减去共轭，$|D\psi|^2$消去，含$m^2$的项也消去：

$$
\begin{aligned}
\pdv\rho t&=\frac{i\hbar}{2m}\Bigl(\psi^*\pdv{^2\psi}{x^2}-\psi\pdv{^2\psi^*}{x^2}\Bigr)\\
&=\pdv{}x\Bigl[\frac{i\hbar}{2m}\Bigl(\psi^*\pdv\psi x-\psi\pdv{\psi^*}x\Bigr)\Bigr]=-\pdv jx .
\end{aligned}
$$

定态上${i\hbar D\psi=(E-V)\psi}$，代进$\rho$就得到第二个式子。这时$\rho$不随时间变，所以${\pdv jx=0}$。
:::

读法：$j$和薛定谔方程里的概率流（probability current）长得一样，$\rho$却多了一个因子。粒子很慢、$V$又小时，这个因子接近 1，就回到$|\psi|^2$。

因子的正负，看的是$E-V$。取正根的地方，$\rho$是正的。取负根的地方，$\rho$是负的。概率不能是负数，这个读法只好放弃。

那么$\rho$是什么？它没有方向，总量不随时间变，又能正能负。这样的量，平常最眼熟的是电荷。

所以把$\rho$读成电荷，以射来的粒子的电荷作单位。$\rho$是负的，就是那里带着相反的电荷。这个读法从哪里来，[标量场的量子化](lesson:physics.quantum-field-theory.scalar-field-quantization)里再推，这里先用着。

自由的粒子，两支互不来往。一开始只有正根的波，以后也只有正根的波。这时说「丢掉负根」，没有人反对。

可是遇到一堵够高的墙，就丢不掉了。墙里只剩负根的波，不用它，两边接不上。下面就来接。

### 台阶一点点加高

取最简单的墙：左边${V=0}$，右边${V=V_0}$，在 0 处一步跳上去。这就是势阶（potential step）。[散射态](lesson:physics.quantum-mechanics.scattering-states#thm-potential-step)那一节用薛定谔方程算过它，那里墙一高过能量，就全部弹回，不会再有别的事。

现在用相对论的式子。粒子从左边射来，能量是$E$，${E>mc^2}$。把$V_0$从 0 慢慢加高，只看墙里的$(E-V_0)^2$和$m^2c^4$谁大。

- ${V_0<E-mc^2}$，墙低。墙里粒子还剩一些动能，波过得去。
- $V_0$在$E-mc^2$和$E+mc^2$之间。方括号是负的，波在墙里按指数变小。这是经典禁区（classically forbidden region），粒子全部弹回。
- ${V_0>E+mc^2}$，墙高。方括号又成了正的，墙里又有了波。

中间那一段只有$2mc^2$宽。电子的是$1.02\,\mathrm{MeV}$，这就是开头说的一百万电子伏。

第三种情形里，墙里的波是哪一支？$E-V_0$是负的，所以是负根。照上面的读法，它带着相反的电荷。

接下来有一处很容易错。右边的波写成$e^{iqx}$，$q$可以取正，也可以取负，该留哪一个？

题目说右边没有东西射来，所以要留往右走的。哪一个往右走，看的是波包（wave packet）整体往哪边去，也就是群速度（group velocity）。对${(E-V_0)^2=\hbar^2q^2c^2+m^2c^4}$两边求导，

$$
v_{\mathrm g}=\frac1\hbar\dv Eq=\frac{\hbar q\,c^2}{E-V_0} .
$$

平常$E-V_0$是正的，$q$为正就往右走。现在$E-V_0$是负的，往右走的波，$q$反而是负的。它的波峰往左移，整个波包却往右去。

::anchor{id="thm-klein-step"}
**定理（没有:term[自旋]{id="physics.quantum-mechanics.spin"}的粒子碰上台阶）**　设粒子满足:term[克莱因-戈尔登方程]{id="physics.quantum-field-theory.klein-gordon-equation"}，${x<0}$处${V=0}$，${x>0}$处${V=V_0>0}$，$V_0$是常数。能量${E>mc^2}$的粒子从左边射来，右边没有东西射来。记${k=\frac{\sqrt{E^2-m^2c^4}}{\hbar c}}$，${q=\frac{\sqrt{|(E-V_0)^2-m^2c^4|}}{\hbar c}}$，反射系数（reflection coefficient）$R$是弹回的$j$与射来的$j$大小之比。那么（1）${V_0<E-mc^2}$时${R=\bigl(\frac{k-q}{k+q}\bigr)^2<1}$，（2）${E-mc^2\le V_0\le E+mc^2}$时${R=1}$，（3）${V_0>E+mc^2}$且${V_0\ne2E}$时${R=\bigl(\frac{k+q}{k-q}\bigr)^2>1}$。

:::proof
**证明**：左边的解是${e^{ikx}+r\,e^{-ikx}}$，那里${E-V=E>0}$，第一项往右，第二项往左。$V$在 0 处只跳有限的一段，所以$\varphi$和$\varphi'$都连续。

右边的波统一写成$t\,e^{iq'x}$，$q'$随情形取。两个条件是

$$
1+r=t,\qquad k(1-r)=q't ,
$$

解得

$$
r=\frac{k-q'}{k+q'},\qquad t=\frac{2k}{k+q'} .
$$

墙低时，${E-V_0>0}$，往右走的波${q'=q}$，得第一个式子。

中间一段，右边要往里衰减，${q'=iq}$。分子、分母互为共轭，所以${|r|^2=1}$。两头${q=0}$，右边是常数，也得 1。

墙高时，${E-V_0<0}$，由群速度，往右走的波${q'=-q}$，于是${r=\frac{k+q}{k-q}}$。$k$、$q$都是正数，所以${|r|>1}$。只有${k=q}$，也就是${V_0=2E}$时，分母是 0，要除外。
:::

读法：墙低时弹回一部分，墙中等高时全部弹回，墙很高时弹回来的比射去的还多。量子力学里的反射系数是机会，不会大于 1。这里它是电荷的流之比，没有这个限制。

多出来的从哪里来？在墙的两边各算一次$j$，它处处相等：

$$
\frac{\hbar k}m\bigl(1-|r|^2\bigr)=-\frac{\hbar q}m|t|^2 .
$$

左边是负的，因为弹回的多。右边也是负的，那是墙里的一份流。它往右走，带的却是相反的电荷。

两边一比，就看懂了。左边每多出一个粒子，墙里就有一个电荷相反的粒子往里走。多出来的粒子是和反粒子成对冒出来的，总电荷没有变。

造一对要能量，谁付的？先看反粒子的方程。把克莱因-戈尔登方程整条取共轭，$\psi^*$满足的还是这个方程，只是$V$换成了$-V$。电荷相反的粒子，势能正是$-V$。

再看能量。$\psi$随时间的变化是$e^{-iEt/\hbar}$。取了共轭，变成$e^{iEt/\hbar}$，所以反粒子的总能量是$-E$。

墙对它不是墙，是一个深$V_0$的坑。在坑里，电势能是$-V_0$，:term[静能]{id="physics.special-relativity.rest-energy"}加动能是$V_0-E$，合起来是$-E$。外面多出的那个，能量是$E$。两个加起来是 0，不用另外付。

这笔账也说明了门槛。外面的至少要$mc^2$，里面的至少要$mc^2$，坑至少得有$2mc^2$深。真去算总账，付钱的是撑着这堵墙的电场，冒出来的电荷会把墙一点点抵消掉。

::anchor{id="def-klein-paradox"}
质量是$m$、总能量是$E$的带电粒子，碰上静电势能做成的台阶。台阶高过${E+mc^2}$时，相对论的方程给出墙里不衰减的波，粒子像是穿进了最不该去的地方。这件事叫作:term[克莱因佯谬]{id="physics.quantum-field-theory.klein-paradox"}（Klein paradox）。

读法：墙高过头，就不再是墙。

为什么叫佯谬：矛盾只在「从头到尾只有一个粒子」这个前提里。放弃这个前提，方程说的就是:term[对产生]{id="physics.quantum-field-theory.pair-production"}（pair production）。佯谬这个名字，索特（Fritz Sauter）1931 年的文章里已经在用了。

边界情况：墙里外的势能差不到$2mc^2$时，不论$E$取多少，都没有这件事。

回到电子。它有自旋，要用:term[狄拉克方程]{id="physics.quantum-field-theory.dirac-equation"}（Dirac equation），推导放在[狄拉克方程](lesson:physics.quantum-field-theory.dirac-equation)那一节，这里只写结论。

| | 没有自旋的粒子 | 电子 |
| --- | --- | --- |
| 墙里有波的条件 | ${V_0>E+mc^2}$ | ${V_0>E+mc^2}$ |
| 反射系数 | 大于 1 | 小于 1 |
| 墙无限高 | 趋于 1 | 趋于一个小于 1 的数 |
| 发生了什么 | 成对产生，射来的粒子使它更多 | 成对产生，射来的粒子把它压低 |

最后一行的差别，来自两类粒子的脾气。电子一个状态里只容得下一个，射来的电子先占住了位子，那里就造不出新的。$\pi^-$这样的粒子正相反，越多越爱往一处凑。这一句是旁白，道理见[全同粒子](lesson:physics.quantum-mechanics.identical-particles)。

再看定理里除外的那一点。${V_0=2E}$时$R$成了无穷大，意思是不用射来任何东西，两边也有往外走的波。这是一个征兆。

场的理论算得更清楚：墙里外差过$2mc^2$，没有人射粒子，墙自己也在往外吐。高墙旁边的真空是不稳的，见例 1。

真的墙总有坡度，无穷大会变成一个有限的数。下一段就来看坡度。

### 墙还得够陡

1933 年，麻省理工学院的人造了一对大金属球，一个带正电，一个带负电。后来两球之间加到过约五百一十万伏。电子从一球到另一球，势能差$5.1\,\mathrm{MeV}$，是$2mc^2$的五倍。这台机器后来搬进波士顿的科学博物馆，至今还在给观众放电。

照上一段，墙早就够高了。可是没有人见过真空在那里吐出电子对。少了什么？

少的是陡。先用数值办法试一试。把跳上去的台阶换成一道光滑的坡，取${E=1.25\,mc^2}$，${V_0=2.5\,mc^2}$，坡宽是$V$从一成升到九成走过的路。直接解:term[克莱因-戈尔登方程]{id="physics.quantum-field-theory.klein-gordon-equation"}，得到

| 坡宽 | $0.22\,\bar\lambda$ | $1.1\,\bar\lambda$ | $2.2\,\bar\lambda$ | $4.4\,\bar\lambda$ |
| --- | --- | --- | --- | --- |
| $R$ | 23.7 | 1.68 | 1.08 | 1.003 |

坡摊到几个$\bar\lambda$，多弹回的那一点就几乎没有了。原因是坡上有一段路过不去，波要隧穿（quantum tunneling）。坡越缓，这段路越长。

来算这段路。让势能沿$x$均匀升高，${V=Fx}$，$F$是电场对粒子的力的大小。场强的大小记作$\mathcal E$，粒子的电荷大小是$e$，${F=e\mathcal E}$。（这里$E$已经是能量，所以场强换一个字体。）

过不去的地方是${|E-V|<mc^2}$。$E-V$从$mc^2$降到$-mc^2$，势能要抬高两份静能。所以这段路长

$$
d=\frac{2mc^2}{e\mathcal E} .
$$

在里面，方程是${\varphi''=\kappa^2\varphi}$，和[WKB 近似](lesson:physics.quantum-mechanics.wkb-approximation#thm-wkb-tunneling)（WKB approximation）那一节垒里的方程一个样子，只是$\kappa$换成了

$$
\kappa=\frac{\sqrt{m^2c^4-(E-V)^2}}{\hbar c} .
$$

它在正中间最大，等于$\frac1{\bar\lambda}$，到两头降成 0。

波每打到这段路上一次，就算尝试一次。没有人射粒子时，真空自己也在尝试，次数后面再估。

::anchor{id="thm-pair-exponent"}
**定理**　设电荷大小是$e$、质量是$m$的粒子处在匀强的静电场里，场强大小是$\mathcal E$，除此以外没有别的力。记${\mathcal E_{\mathrm c}=\frac{m^2c^3}{e\hbar}}$。那么${\mathcal E\ll\mathcal E_{\mathrm c}}$时，波从正根的一支穿到负根的一支，每次尝试的机会约是${e^{-\pi\mathcal E_{\mathrm c}/\mathcal E}}$，前面的系数不算在内。

:::proof
**证明**：照势垒的定理，机会约是$e^{-2\gamma}$，$\gamma$是$\kappa$在过不去的那段路上的积分。换元${u=E-V=E-e\mathcal Ex}$，${\dd x=-\frac{\dd u}{e\mathcal E}}$。$u$从$mc^2$走到$-mc^2$，所以

$$
\gamma=\frac1{\hbar c\,e\mathcal E}\int_{-mc^2}^{mc^2}\sqrt{m^2c^4-u^2}\,\dd u .
$$

被积函数画出半个圆，半径是$mc^2$，面积是$\frac\pi2m^2c^4$。所以

$$
2\gamma=\frac{\pi m^2c^3}{\hbar e\mathcal E}=\frac{\pi\mathcal E_{\mathrm c}}{\mathcal E} .
$$

用 WKB 近似，要${\gamma\gg1}$，也就是${\mathcal E\ll\mathcal E_{\mathrm c}}$。这时过不去的路很长，$\kappa$变得缓，两头也都是平缓的转折点（turning point）。
:::

读法：场弱一半，指数就加倍。指数里没有$E$，因为能量换一换，只是把这段路挪一个地方。

这个机会，就是走进墙里的那份流和射来的之比。没有自旋的粒子，它等于$R$比 1 多出来的那一点。上面的表里，坡摊到$4.4\,\bar\lambda$，只剩 0.003。

这里只算了指数。1951 年，施温格（Julian Schwinger）由场的理论算出了匀强电场里造对的快慢。指数正是这个，有:term[自旋]{id="physics.quantum-mechanics.spin"}、没有自旋都一样。系数要有场的理论才算得出，这里不推。

::anchor{id="def-schwinger-field"}
设粒子的质量是$m$，电荷大小是$e$。${\mathcal E_{\mathrm c}=\frac{m^2c^3}{e\hbar}}$叫作:term[临界电场]{id="physics.quantum-field-theory.schwinger-field"}（Schwinger critical field），也叫施温格场。电子的约是$1.32\times10^{18}\,\mathrm{V/m}$。

读法：在这样的电场里，走过一个$\bar\lambda$，势能正好变了一份$mc^2$。

为什么是这个组合：过不去的路长${d=2\bar\lambda\frac{\mathcal E_{\mathrm c}}{\mathcal E}}$。场强到了$\mathcal E_{\mathrm c}$，这段路只剩两个$\bar\lambda$，不再算厚。

边界情况有两个：

- 它不是一道开关。场弱于它，机会也不是 0，只是在指数上变小。
- 质量在里面是平方。换成$\mu$子（muon），重约 207 倍，$\mathcal E_{\mathrm c}$就是电子的四万多倍。所以先冒出来的总是最轻的带电粒子，也就是正负电子。

回到那两个大球。就算它们只隔$5\,\mathrm m$，场强约是$10^6\,\mathrm{V/m}$，离$\mathcal E_{\mathrm c}$还差一万亿倍以上。机会写成小数，小数点后面有一万多亿个 0。

再看激光。2021 年，韩国的一组人把激光聚到每平方厘米$10^{23}$瓦，是当时的纪录。电场的峰值约是$8.7\times10^{14}\,\mathrm{V/m}$，只有$\mathcal E_{\mathrm c}$的$\frac1{1500}$。照上面的指数，机会是$10^{-2080}$。

激光的电场一直在变，凭什么用匀强静电场的式子？因为这里过不去的那段路只有约$1.2\,\mathrm{nm}$，激光的波长约$800\,\mathrm{nm}$，在这一小段里可以当作匀强的。磁场的一份略去不计，这里只看数量级。

次数多一点能不能补回来？粗粗地说，每一块$\bar\lambda^3$大的地方，每过$\frac{\bar\lambda}c$尝试一次。一立方微米、三十飞秒的激光，约尝试$4\times10^{26}$次。乘上$10^{-2080}$，还是等于没有。

倒过来，要凑出一对，指数得降到 60 上下，场强约是$\mathcal E_{\mathrm c}$的二十分之一。激光的强度正比于场强的平方，还得再强几千倍。

所以到 2026 年底为止，静止的真空还没有被电场撕开过。实验室里另有一条路：不等电场变强，让高速的电子迎头去撞激光。1997 年，斯坦福的人用这个办法数到了正电子，见第 6 题。近几年斯坦福等地在重做，到 2026 年底，查得到的文章里还没有造对的数据。

这个指数还有一样古怪。把$e^{-\pi\mathcal E_{\mathrm c}/\mathcal E}$当成$\mathcal E$的函数，在 0 处展开成幂级数，每一项的系数都是 0。场很弱，效果也很小，可是一阶一阶地算，永远算不出来。以后在[渐近自由](lesson:physics.quantum-field-theory.asymptotic-freedom)和[库珀对与 BCS 理论](lesson:physics.condensed-matter.bcs-theory)里，还会遇到这样的指数。

### 漏到光锥外面

还有人不死心：不要墙，不要电场，不去关它。让一个自由的粒子安安静静待着，只用正根的波，总可以只讲一个粒子了吧？

也不行。设时刻 0，一个粒子在原点附近，过一小会儿再去找它。照相对论，它最远走到$ct$，再远就出了:term[光锥]{id="physics.special-relativity.light-cone"}（light cone）。光从那个事件出发，走到的地方围成光锥，锥外面连光也来不及到。

只用正根的波去算，光锥外面的振幅不是 0。时刻刚过 0，到离原点$r$的地方去找，振幅大致按$e^{-r/\bar\lambda}$变小。

为什么会漏？要从一小块里干干净净地出发，波在那一块以外得是 0，它随时间变的快慢也得是 0。正根、负根两支都用上，这两样可以各自随便定。只剩正根，波一定下来，变的快慢就跟着定死了，外面总拖着一条尾巴。

尾巴为什么正好是这个指数，这里不推，要挪动积分的路线，[传播子、因果和力](lesson:physics.quantum-field-theory.propagators)里补上。

薛定谔方程里也有这样的事，不过它本来就没有把光速放进去。现在方程合相对论，照样漏，就说不过去了。第 8 题接着问。

三件事指着同一个长度。位置定不准，准到$\bar\lambda$。墙要在$\bar\lambda$那么短的路上升起来。粒子漏到光锥外面，也漏$\bar\lambda$那么远。

### 换一本账

毛病出在哪里，现在可以说清了。方程没有错，错的是「有一个粒子」这句话。

[波函数](lesson:physics.quantum-mechanics.wavefunction)（wave function）$\psi(x)$问的是：这个粒子在哪里？它一开口，就认定了粒子有一个，而且总是一个。

粒子可以成对冒出来，也可以成对消失。这时该问的是：现在有几个？要有一样东西，装得下 0 个、1 个、2 个，还说得出个数怎样变。

这样东西就是场（field）。弦上可以有许多种振动，每一种又可以强、可以弱。[标量场的量子化](lesson:physics.quantum-field-theory.scalar-field-quantization)里会看到，场的每一种振动，强弱是一份一份的，每一份就是一个粒子。

这样一来，粒子的个数不再是开头就写死的数，是要算的量。负根的那一支也有了去处：它说的是:term[反粒子]{id="physics.quantum-field-theory.antiparticle"}。

### 换一套尺子

这一节的三件事都落在$\frac\hbar{mc}$上。说到底只有一个数，就是质量，$\hbar$和$c$只管换单位。往后式子更长，索性把它们省掉。

::anchor{id="def-natural-units"}
取${\hbar=1}$、${c=1}$的单位制，叫作:term[自然单位]{id="physics.quantum-field-theory.natural-units"}（natural units）。

这时质量、动量和能量用同一种单位，常用$\mathrm{MeV}$或$\mathrm{GeV}$。长度和时间也用同一种单位，是能量单位的倒数。

读法：能量和长度，知道一个就知道另一个。能量越大，对应的长度越短。

为什么可以这样：$c$把时间换成长度，$\hbar c$把能量换成长度的倒数。两个换算的比例哪里都一样，写不写出来，意思不变。

边界情况：自然单位里的式子，少写了$\hbar$和$c$，不是它们不起作用。要代进实验的数，就得补回去。补法只有一种，看两边的单位就行。

要背的只有三个数：

$$
\begin{aligned}
\hbar c&=197.327\,\mathrm{MeV\cdot fm},\\
1\,\mathrm{GeV^{-2}}&=0.3894\,\mathrm{mb},\\
\frac\hbar{1\,\mathrm{GeV}}&=6.58\times10^{-25}\,\mathrm s .
\end{aligned}
$$

$\mathrm{mb}$是毫靶（millibarn），面积的单位，${1\,\mathrm{mb}=10^{-31}\,\mathrm{m^2}}$。第二个数就是第一个的平方，换了单位。

拿电子试一遍。它的${m=5.11\times10^{-4}\,\mathrm{GeV}}$，前面出现过的长度和时间，现在都是$\frac1m$。

- 长度。${\bar\lambda=\frac1m}$，也就是${\frac{197.327}{0.511}\,\mathrm{fm}\approx386\,\mathrm{fm}}$。
- 时间。光走过一个$\bar\lambda$也是$\frac1m$，${\frac{6.58\times10^{-25}}{5.11\times10^{-4}}\,\mathrm s\approx1.3\times10^{-21}\,\mathrm s}$。上面数激光的尝试次数，用的就是它。
- 面积。边长是$\bar\lambda$的方块，面积是$\frac1{m^2}$。它约是$3.83\times10^6\,\mathrm{GeV^{-2}}$，合$1.49\times10^6\,\mathrm{mb}$。

再把:term[临界电场]{id="physics.quantum-field-theory.schwinger-field"}补一次。自然单位里它是${e\mathcal E_{\mathrm c}=m^2}$。左边是力，单位是能量除以长度。右边是能量的平方，差一个能量乘长度，所以除以$\hbar c$：

$$
e\mathcal E_{\mathrm c}=\frac{(mc^2)^2}{\hbar c}=\frac{0.511^2}{197.327}\,\mathrm{MeV/fm}\approx1.32\times10^{-3}\,\mathrm{MeV/fm} .
$$

$1\,\mathrm{MeV/fm}$是$10^{21}\,\mathrm{eV/m}$，正好得到$1.32\times10^{18}\,\mathrm{V/m}$。

电磁的单位还要另定一条，用到时再说。从[标量场的量子化](lesson:physics.quantum-field-theory.scalar-field-quantization)起，这个领域都用自然单位。和实验比的数，都换回来算。

## 几何图像

![三幅并排的能量图，从左到右墙越来越高。每幅左半是墙外，右半是墙里，中间一条竖线是台阶。墙外有一条灰带，从负的一份静能到正的一份静能，墙里的灰带同样宽，整条往上抬了墙高那么多。水平的蓝线是粒子的能量，三幅里一样高，在墙外都比灰带高。左幅里，墙里的灰带也在蓝线下面，蓝线一直是实线。中幅里，墙里的灰带盖住蓝线，盖住的一段画成虚线。右幅里，墙里的灰带整个在蓝线上面，蓝线又是实线，下面写着负根](step-bands.svg)

灰带是${|E-V|<mc^2}$的地方，那里没有波，宽$2mc^2$。灰带上面是正根，下面是负根。墙加高，就是把墙里的灰带往上抬。

抬到盖住蓝线，粒子全部弹回。再抬，蓝线从灰带底下露了出来，又有了波，不过是负根的。

:::anim{component="function-plot"}
range: { x: [0, 7], y: [-0.4, 12] }
functions:
  - expr: "min(50, ((0.75 - sign(1.25-x)*sqrt(max(0,(1.25-x)^2-1)))/(0.75 + sign(1.25-x)*sqrt(max(0,(1.25-x)^2-1))))^2)"
    label: |
      $R$
  - expr: "1 + 0*x"
    label: |
      射来的
:::

这是没有自旋的粒子，能量取${E=1.25\,mc^2}$。横轴是墙高$V_0$，以$mc^2$为单位（图上写作 x），纵轴（图上写作 y）是反射系数$R$。

从左往右：先很快升到 1，再有一段平的，宽 2。过了 2.25，曲线冲上去，在 2.5 处冲到无穷大。以后慢慢降下来，可是一直在 1 上面。

![横轴是位置，纵轴是能量。一条灰带从左下往右上斜着升高，上下边沿之间竖直量总是两份静能。水平的蓝线是粒子的能量，从左边来，在灰带左上方是实线，碰到灰带的上沿变成虚线，从灰带的下沿出来又成为实线。虚线的一段标着两份静能除以力](slope.svg)

把一步跳上去的墙换成匀强电场，灰带就斜了。它的竖直宽度总是$2mc^2$，蓝线被它盖住的一段，长$\frac{2mc^2}{e\mathcal E}$。

场越强，灰带越陡，虚线越短。墙一步跳上去时，这一段缩成 0，波就直接从正根接到负根。

## 例题

### 例 1　洪德的账本

1940 年前后，洪德（Friedrich Hund）拿没有自旋的带电粒子，重算了克莱因的台阶。设想有这样一堵墙，一束$\pi^-$射过去，总能量是${E=1.25\,mc^2}$。

墙高依次取 0.2、1、3、20，以$mc^2$为单位。每射去 100 个，平均弹回几个？只算因为射来而有的，墙自己往外吐的另算。墙里流着什么？

**为什么想到这么做**：台阶的定理分三段，先看每个墙高落在哪一段。然后只要$k$和$q$的比。能量以$mc^2$为单位，波数以$\frac1{\bar\lambda}$为单位，数最省事。墙里的流不用另算，$j$两边相等，由弹回的个数就定下来。

**推导**：${k=\sqrt{1.25^2-1}=0.75}$。分界在$0.25$和$2.25$。

墙高 0.2，在第一段。${q=\sqrt{1.05^2-1}\approx0.320}$，

$$
R=\Bigl(\frac{0.75-0.320}{0.75+0.320}\Bigr)^2\approx0.16 .
$$

弹回 16 个，有 84 个$\pi^-$走进墙里。

墙高 1，在中间一段，100 个全部弹回，墙里的流是 0。

墙高 3，在第三段。${q=\sqrt{1.75^2-1}\approx1.436}$，

$$
R=\Bigl(\frac{0.75+1.436}{0.75-1.436}\Bigr)^2\approx10.2 .
$$

平均弹回约一千个。比射去的多出约九百个，墙里就有约九百个$\pi^+$往里走。

墙高 20，${q=\sqrt{18.75^2-1}\approx18.72}$，${R\approx1.17}$。弹回 117 个，墙里走着 17 个$\pi^+$。

所以墙不是越高越厉害。没有自旋的粒子，墙无限高时又成了一面好镜子。最厉害的是${V_0=2E}$那里，这个能量下正好刚过门槛不远。

洪德还算了一件更要紧的事：一个粒子也不射过去。他用场的理论得出，墙的势能差超过$2mc^2$，两边就一直有电流往外走。粒子和反粒子成对地从墙边出来。射去的那 100 个，只是让它吐得更多。

这是理想的陡墙。真的$\pi$介子要这样，$280\,\mathrm{MeV}$的势能差得在大约$1\,\mathrm{fm}$里升起来，没有人做得出这样的电场。

### 例 2　元素到 137 号为止吗

流传着一种说法：元素周期表最多排到 137 号，再往后，最里层的电子就待不住了。它从哪里来，对不对？

把原子核当作一个点，电荷是$Ze$，旁边只有一个电子。只用粗估，看它的能量有没有最低值。

**为什么想到这么做**：[氢原子为什么有这么大](lesson:physics.quantum-mechanics.uncertainty-wave-packets)用过同样的办法。关得越紧，动能越高，势能越低，看谁赢。这里电子可能很快，动能要换成相对论的。

那一节第 8 题（4）只看最紧的那一头，已经估出界线在 137 上下。这里把静能也留着，多问一句：撑得住时，能量最低是多少？

**推导**：先引进一个没有单位的数，:term[精细结构常数]{id="physics.quantum-mechanics.fine-structure-constant"}（fine-structure constant）：

$$
\alpha=\frac{e^2}{4\pi\varepsilon_0\hbar c}\approx\frac1{137} .
$$

电子在大小约$r$的地方，势能约是$-\frac{Z\alpha\hbar c}r$。取${p=\frac\hbar r}$，势能就是$-Z\alpha\,pc$。所以

$$
E(p)=\sqrt{p^2c^2+m^2c^4}-Z\alpha\,pc .
$$

关得很紧时$p$很大，根号约等于$pc$，

$$
E\approx(1-Z\alpha)\,pc .
$$

${Z\alpha<1}$时，这个数往上走，能量有最低值。对$p$求导，得${\frac{pc}{\sqrt{p^2c^2+m^2c^4}}=Z\alpha}$，最低值是

$$
E_{\min}=mc^2\sqrt{1-(Z\alpha)^2} .
$$

$Z$很小时，它比$mc^2$低${\frac12(Z\alpha)^2mc^2}$。氢的正好是$13.6\,\mathrm{eV}$。

${Z\alpha>1}$时，$(1-Z\alpha)pc$往下走。关得越紧，能量越低，没有底。电子会一直往里掉。这就是 137 的来历。

薛定谔方程里没有这种事。那里动能按$p^2$长，总能赢过势能。相对论里，动能最后只按$p$长，和势能一样快，谁赢就看系数。

不过这个说法不对，有两层。

- 这里只是粗估，门槛的准确位置要解方程。没有自旋的粒子，${Z\alpha>\frac12}$就坏了，也就是从 69 号起。电子的方程正好在${Z\alpha=1}$坏掉。粗估得出的$E_{\min}$恰好和电子的准确结果一样，那是碰巧。
- 真的原子核不是一个点。电子钻进核里，势能就不再往下掉。照有大小的核去解，137 号平平常常地过去，最低一级一直降，到约 173 号才降到$-mc^2$。

降到$-mc^2$，意思就和高墙一样了。电子坐在这一级上，能量是$-mc^2$。再造一个静止的正电子，要$mc^2$。加起来正好是 0，不用谁付。

这一级要是空着，又再低一点，真空就会自己造一对来填它。电子留在里面，正电子跑掉。

现在造出的最重的元素是 118 号，离这里还远。可是两个重核擦身而过时，合起来的电荷可以超过 173。人们真的去找过，见第 5 题。

## 常见误区

- 「:term[克莱因佯谬]{id="physics.quantum-field-theory.klein-paradox"}就是隧穿得特别厉害。」台阶高过$E+mc^2$，墙里根本没有要衰减的一段，波一路不变小。走进去的也不是射来的粒子，是电荷相反的那一种。
- 「加上一百多万伏的电压，真空就会冒出电子对。」势能差超过$2mc^2$只是允许，快慢看坡度。要紧的是走过一个$\bar\lambda$势能变多少，不是总共变多少。
- 「能量远远超过$mc^2$的粒子，就不能当作一个粒子。」加速器里的电子，能量可以是静能的十万倍，在真空里直着飞，一直是一个。换到跟它一起走的惯性系，它就是静止的。出事的是关得太紧，或者碰上又强又陡的场。
- 「负根的解没有意义，扔掉就行。」自由的粒子，扔掉看上去没事，可是会漏到:term[光锥]{id="physics.special-relativity.light-cone"}外面。碰上高墙就更明显，墙里只有这一支，扔掉就接不上了。它说的是:term[反粒子]{id="physics.quantum-field-theory.antiparticle"}，不是能量为负的粒子。
