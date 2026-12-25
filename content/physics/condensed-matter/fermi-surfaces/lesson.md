---
id: physics.condensed-matter.fermi-surfaces
title: |
  费米面与量子振荡
goal: |
  会由磁场里的轨道和量子条件推出振荡的周期，并由周期量出费米面的截面积。
prerequisites: [physics.condensed-matter.tight-binding, physics.thermal-physics.fermi-gas, physics.quantum-mechanics.aharonov-bohm, physics.quantum-mechanics.wkb-approximation]
minutes: 114
summary: |
  磁性对$\frac1B$等间隔地摆，间隔给出费米面最胖、最细处的截面积。
status: reviewed
---

## 这一节要回答的问题

1930 年，莱顿的德哈斯（Wander de Haas）和范阿尔芬（Pieter van Alphen）把一块铋晶体冷到液氢的温度，慢慢加大磁场（magnetic field）。磁场只往一个方向加，铋的磁性却忽强忽弱，来回地摆。

二十多年以后，人们才明白这张起伏的记录说的是什么。金属里能量最高的那些电子，在$\vb k$空间里排成一个面。记录上两次摆动隔多远，就写着这个面的一处截面有多大。

没有人看得见$\vb k$空间。磁铁和一块金属，凭什么能量出那里的面积？

## 讲解

### 电子填出来的面

[简并费米气体](lesson:physics.thermal-physics.fermi-gas#def-fermi-surface)里，电子从低往高填，占着的状态填成一个球。那里的电子是自由的，能量只看$|\vb k|$。同一段还说，铜填出来的不是正圆的球，有几处鼓出来，像短短的脖子。

脖子是怎样长出来的？看[方格子](lesson:physics.condensed-matter.tight-binding)。

电子填得少，边界是一个圈。填到一半，圈撑成斜放的正方形，角顶到:term[布里渊区]{id="physics.condensed-matter.brillouin-zone"}（Brillouin zone）的边上。再往上填，这几个角就越过边界，和隔壁布里渊区里的那一份连成一片。

铜也是这样，只是在三维里。布里渊区的边上，能带（energy band）被离子的势能压低了一些，那里的状态就提早填上。离原点最近的边界面有八个，球面朝它们鼓过去，碰上，接通，成了八截脖子。

::anchor{id="def-crystal-fermi-surface"}
设电子互不影响，或者彼此的作用只当作平均值并进了能带。电子从低往高填进晶体的能带，整个系统处在能量最低的状态，至少有一个能带只填了一部分。$\vb k$空间里，占着的状态和空着的状态的分界面叫作晶体的:term[费米面]{id="physics.condensed-matter.fermi-surface"}（Fermi surface），面上的能量处处是费米能（Fermi energy）$\varepsilon_{\mathrm F}$。平面里的晶体，它是线。

读法：它是$\vb k$空间里的一条海岸线，里面是满的，外面是空的。

为什么要它：轻轻推一下，深处的电子没有空位可去。能改换状态的，只有海岸边上的。所以金属怎样导电、怎样收热，都看这个面。

边界情况：

- 每个能带不是全满就是全空时，没有这样的面。这样的晶体是绝缘体（insulator）。
- 几个能带都只填了一部分时，面有好几片，各画各的。
- $\vb k$差一个倒格矢，说的是同一批状态。面可以只在布里渊区里画，也可以一格一格地重复着画出去。后一种画法看得出哪里连着。

![一片剖面图，横着并排两只大球，占着的地方涂了淡色。左边的球心和右边的球心各有一个圆点，右边的旁边写着隔壁的中心。两只球中间由一截细脖子接通，两只球的外侧也各有一截脖子，通到画外。正中间有一条竖的虚线，写着布里渊区的边。左边球心处画了一条贯穿上下的竖红线，写着肚子。脖子最细处画了一条短的竖绿线，写着脖子。右下角有一个朝右的箭头，写着 B](copper.svg)

铜的费米面，过球心切开的一片。描出的线是费米面，涂了淡色的是占着的状态。这是用紧束缚的模型算出来的示意图，肚子和脖子的粗细照铜的调好。

左边的大球属于这一格，右边的是隔壁一格的同一份，两只在布里渊区的边上接通。八截脖子里，这一片只切到两截。

磁场朝右时，垂直于它一片一片地切。红线是过球心的一片，比紧挨着它的都大，叫它肚子。绿线是脖子最细的一片，比紧挨着它的都小。这两片后面要派大用场。

离子能把这个面捏成各种样子。有一件事它捏不动。

::anchor{id="thm-fermi-volume"}
**定理（费米面装多少）**　设晶体首尾相接，每格有$N_{\mathrm e}$个电子，电子互不影响，能量和自旋（spin）无关，温度趋于绝对零度。把各个能带里占着的区域的体积加起来，等于布里渊区体积的$\frac{N_{\mathrm e}}2$倍。平面里的晶体，体积换成面积。

:::proof
**证明**：由[布洛赫定理](lesson:physics.condensed-matter.tight-binding#thm-bloch-lattice)（Bloch's theorem），一个能带里的$\vb k$恰好一格一个，均匀地铺满布里渊区。每个$\vb k$容得下自旋一上一下两个电子。所以一个能带里占着的区域是布里渊区的几分之几，乘 2，就是它装了每格几个。各带相加，得$N_{\mathrm e}$。
:::

读法：每格一个电子，就占半个布里渊区，不管占成什么形状。

铜每个原子交出一个，每格一个原子。脖子里多装了一些，肚子就得小一点。例 1 会看到，量出来的正是这样。

### 先拿一片薄片，亲手算

为什么加磁场，金属的磁性会来回摆？先不管离子，拿一片很薄的自由电子来算。自旋先不计，每平方米有$n_{\mathrm s}$个电子。

[电磁势与阿哈罗诺夫-玻姆效应](lesson:physics.quantum-mechanics.aharonov-bohm)第 6 题，算过垂直于薄片的磁场里的能级（energy level）。编号$n$从 0 起，第$n$级是${\hbar\omega_{\mathrm c}\bigl(n+\frac12\bigr)}$。这里的${\omega_{\mathrm c}=\frac{eB}m}$。每平方米薄片，每一级容得下$\frac{eB}h$个电子，记作$N_{\mathrm L}$。

取一个磁场，使电子正好填满最低三级。总能量是

$$
N_{\mathrm L}\hbar\omega_{\mathrm c}\Bigl(\frac12+\frac32+\frac52\Bigr)=\frac92N_{\mathrm L}\hbar\omega_{\mathrm c} .
$$

没有磁场时呢？薄片里的状态沿能量是均匀铺开的，每段$\hbar\omega_{\mathrm c}$里有$N_{\mathrm L}$个。$3N_{\mathrm L}$个电子从 0 填到$3\hbar\omega_{\mathrm c}$，平均$\frac32\hbar\omega_{\mathrm c}$。总能量也是$\frac92N_{\mathrm L}\hbar\omega_{\mathrm c}$。

两样一点不差。磁场只是把铺开的状态收拢成一级一级，每一级正好收在自己那一段的正中。填满整数级时，一半电子抬高，一半电子降低，抵消了。

现在填满$j$级，再上面的一级只填了一份$x$，${0\le x\le1}$。有磁场时的能量减去没有磁场时的，得

$$
\Delta U=N_{\mathrm L}\hbar\omega_{\mathrm c}\Bigl[\frac{j^2}2+x\Bigl(j+\frac12\Bigr)-\frac{(j+x)^2}2\Bigr]=\frac12N_{\mathrm L}\hbar\omega_{\mathrm c}\,x(1-x) .
$$

${x=0}$和${x=1}$时它是 0，中间拱起来。最上面那一级半空半满时，能量多得最多。

磁场变，总能量跟着一拱一拱地变。[环上的电流](lesson:physics.quantum-mechanics.aharonov-bohm#thm-ring-current)是能量对磁通量（magnetic flux）的变化率取负号。电流乘上圈的面积，就是磁矩（magnetic dipole moment），所以磁矩是${-\dv UB}$。

能量一拱一拱，磁矩就忽正忽负。这就是那种摆动。

隔多远摆一次？填满的级数是${\nu=\frac{n_{\mathrm s}}{N_{\mathrm L}}=\frac{n_{\mathrm s}h}{eB}}$。$\nu$每变 1，能量拱一次。$\nu$正比于$\frac1B$，所以

$$
\Delta\Bigl(\frac1B\Bigr)=\frac e{hn_{\mathrm s}} .
$$

取${n_{\mathrm s}=1.0\times10^{16}\,\mathrm{m^{-2}}}$。正好填满 5、6、7、8 级的磁场，依次是

$$
8.27,\quad6.89,\quad5.91,\quad5.17\,\mathrm T .
$$

照$B$看，它们越来越挤。换成$\frac1B$，每次都隔$0.024\,\mathrm{T^{-1}}$，一样宽。

所以这片电子的记录，照$\frac1B$重画，就是一把均匀的尺，刻度的间隔说出$n_{\mathrm s}$。不必数电子，听它摆就行。

真的金属有两处不同。一是电子在离子中间跑，能量不是$\frac{\hbar^2k^2}{2m}$，上面的能级不能照搬。二是它有厚度。下面一处一处地补。

### 磁场里，标号在等能面上转圈

波包（wave packet）集中在标号$\vb k$附近，一直待在同一个能带里，不碰撞。这时它照两句话走，电子的电荷是$-e$：

$$
\vb v=\frac1\hbar\nabla_{\vb k}E,\qquad \hbar\dv{\vb k}t=-e\,\vb v\times\vb B .
$$

$\nabla_{\vb k}$是对$\vb k$的三个分量求梯度（gradient）。[能带中的电子与有效质量](lesson:physics.quantum-mechanics.bloch-electrons)证过一维、恒力的情形，磁场里的这一句当已知用。这里也一样，不证。留在同一个能带里也是近似，磁场很强、两带靠得很近时会失效，这里先当它成立。

由后一句立刻读出两件事。力垂直于$\vb B$，所以$\vb k$沿磁场的分量不变。力垂直于$\vb v$，而$\vb v$就是能量升得最快的方向，所以能量不变。

$\vb k$只剩一条路：垂直于磁场切一刀，它沿着切口上能量相等的线走。

::anchor{id="thm-two-orbits"}
**定理（两个空间里的轨道）**　设电子照上面两句话走，磁场是匀强的，不随时间变，大小是$B$，朝着我们。那么$\vb k$沿一条等能线走，这条线在垂直于$\vb B$的平面里。电子的真实位置在这个平面上的投影，走的是把这条线顺时针转$90^\circ$、再乘上$\frac\hbar{eB}$的线，放在哪里由起点定。

:::proof
**证明**：第一句刚才说过。取$z$轴沿磁场，$\vb r_\perp$是位置垂直于磁场的部分。把${\hbar\,\dd\vb k=-eB\,\dd\vb r\times\uv z}$两边从左边叉乘$\uv z$。由${\uv z\times(\dd\vb r\times\uv z)=\dd\vb r_\perp}$，得

$$
\dd\vb r_\perp=-\frac\hbar{eB}\,\uv z\times\dd\vb k .
$$

$\uv z\times$把平面里的箭头逆时针转$90^\circ$，添一个负号就是顺时针转$90^\circ$。每一小步都这样，整条线也这样。
:::

读法：电子在真实空间里描出的圈，就是等能线的样子，转了直角，按比例放大或缩小。磁场越强，真实的圈越小。$\vb k$空间里的那一圈，大小由能量定，不随磁场变。

真实的圈有多大？铜的:term[费米面]{id="physics.condensed-matter.fermi-surface"}，半径约$1.3\times10^{10}\,\mathrm{m^{-1}}$。1 特斯拉时乘上$\frac\hbar{eB}$，约$9\,\mu\mathrm m$，横跨几万格。电子的波包比一格大得多，又比这一圈小得多，两句话才用得上。

::anchor{id="def-closed-orbit"}
在一格一格重复着画的$\vb k$空间里看等能线。绕一圈回到原处的，叫闭轨道（closed orbit）。从一格走进下一格，一直走下去，再也不回到原处的，叫开轨道（open orbit）。

为什么要分：绕得回来，才谈得上转一圈要多久、圈住多大的面积。开轨道没有这些。

闭轨道还分两种转向。磁场朝着我们，里面的能量比线上低，电子就逆时针转，和自由的电子一样。里面的能量比线上高，它就顺时针转，像一个带正电的粒子。后一种圈住的是空位，例如方格子填过一半以后的四个角落。

### 转一圈要多久

后面会看到，电子越重，那种摆动越难听见。可是晶体里的电子，往不同的方向推，轻重可以不一样。这个「重」是哪一种重？

摆动来自转圈。所以要问的是整整一圈转得快还是慢。先把转一圈的时间算出来。

记$S$是等能线在$\vb k$空间里圈住的面积。许多书把它写成$A$，这里$\vb A$要留给矢势（vector potential）。

::anchor{id="thm-cyclotron-period"}
**定理（转一圈的时间）**　设[两个空间里的轨道](lesson:physics.condensed-matter.fermi-surfaces#thm-two-orbits)那条定理的条件都满足，$\vb k$的轨道是一条闭的等能线，沿途速度垂直于磁场的部分都不是 0。沿磁场的$k_z$取定，$S(E)$是能量为$E$的等能线圈住的面积。那么转一圈的时间是${T_{\mathrm c}=\frac{\hbar^2}{eB}\Bigl|\dv SE\Bigr|}$。

:::proof
**证明**：由第二句，${\Bigl|\dv{\vb k}t\Bigr|=\frac{eB}\hbar v_\perp}$，$v_\perp$是速度垂直于磁场的大小。走一小段$\dd l$，花的时间是$\frac{\hbar\,\dd l}{eBv_\perp}$。

再看面积。能量加大$\dd E$，等能线往外挪一条窄边。由第一句，那一处的斜率是$\hbar v_\perp$，所以窄边宽$\frac{\dd E}{\hbar v_\perp}$，

$$
\Bigl|\dv SE\Bigr|=\oint\frac{\dd l}{\hbar v_\perp} .
$$

和时间的积分一比，只差$\frac{\hbar^2}{eB}$。
:::

读法：能量抬高一点，圈子大出一圈边。边越宽，说明那里走得越慢，转一圈就越久。

$T_{\mathrm c}$是时间，后面的$T$是温度，正体的$\mathrm T$是特斯拉。三样别看混。

::anchor{id="def-cyclotron-mass"}
由${m_{\mathrm c}=\frac{\hbar^2}{2\pi}\Bigl|\dv SE\Bigr|}$定出的$m_{\mathrm c}$，叫作这条闭轨道的:term[回旋质量]{id="physics.condensed-matter.cyclotron-mass"}（cyclotron mass）。$S$是$k_z$取定时，等能线在$\vb k$空间圈住的面积，取$E$等于轨道的能量。转圈的角频率是${\omega_{\mathrm c}=\frac{eB}{m_{\mathrm c}}}$。

为什么这样定义：自由电子的$S$是${\pi\bigl(\frac{2mE}{\hbar^2}-k_z^2\bigr)}$，求导再代进去，得到的正是$m$。所以$\omega_{\mathrm c}$的样子和真空里的回旋频率（cyclotron frequency）一样，离子的事全收进了$m_{\mathrm c}$。

读法：它管整整一圈转得快慢，不管某一点上推起来有多重。

边界情况：带底附近，能带沿两个方向弯得不一样，$E=\frac{\hbar^2k_x^2}{2m_1}+\frac{\hbar^2k_y^2}{2m_2}$。等能线是椭圆，${S=\frac{2\pi E}{\hbar^2}\sqrt{m_1m_2}}$，所以${m_{\mathrm c}=\sqrt{m_1m_2}}$。讲[有效质量](lesson:physics.quantum-mechanics.bloch-electrons#def-band-effective-mass)时说过，方向不同时一个数不够用。转圈把两个方向都走到，又只剩一个数。

### 圈的大小，也是一格一格的

自由的电子在磁场里只许有一级一级的能量。晶体里的电子也绕圈，圈接得上，波才接得上。这样想，就不必重新解方程。

::anchor{id="thm-onsager"}
**定理（昂萨格的量子条件，Onsager's quantization condition）**　设匀强磁场$B$里的电子一直待在同一个能带里，照上面两句话走，自旋不计，不碰撞。$\vb k$的轨道是闭的，圈住的面积是$S$，处处离别的能带很远，轨道上和轨道里都没有别的能带碰上来。圈在垂直于磁场的一个方向上只折返两次，晶体每一点换到中心的正对面还是原来的样子，晶体自己没有磁性。那么许可的面积是${S_n=\Bigl(n+\frac12\Bigr)\frac{2\pi eB}\hbar}$，$n$是不小于 0 的整数，$n$越大越准。

:::proof
**证明思路**：磁场沿$z$轴，取${\vb A=(0,Bx,0)}$。真空里，电荷是$-e$的粒子，机械动量是正则动量（canonical momentum）$\vb p$加上$e\vb A$，磁力推的是机械动量。晶体里，磁力推的是$\hbar\vb k$，所以让它站在这个位置上，${\hbar\vb k=\vb p+e\vb A}$。写成分量，

$$
p_x=\hbar k_x,\qquad p_y=\hbar k_y-eBx .
$$

和前面的第二句话对一对。它的$y$分量是${\hbar\dv{k_y}t=eBv_x}$，所以$\hbar k_y-eBx$一直不变。$\vb A$里没有$y$，$p_y$本来就该不变，两边对上了。

剩下的是一个沿$x$来回的运动，折返两次。[WKB 的量子化条件](lesson:physics.quantum-mechanics.wkb-approximation#thm-wkb-quantization)说，来回一趟，动量沿途积分得${\oint p_x\,\dd x=\bigl(n+\frac12\bigr)h}$。

那里的动能是$\frac{p^2}{2m}$，这里换成了能带。要紧的只是两头。在折返的地方，能量对$k_x$的斜率是 0。只要它在那里弯得不是 0，附近照样是抛物线，照样各出一份$\frac\pi4$。

最后换成面积。$p_y$不变，所以${\dd x=\frac\hbar{eB}\,\dd k_y}$，

$$
\oint p_x\,\dd x=\frac{\hbar^2}{eB}\oint k_x\,\dd k_y=\frac{\hbar^2}{eB}\,S .
$$

令它等于$\bigl(n+\frac12\bigr)h$，就得到要证的。顺时针转的圈，两边都取大小。
:::

读法：$\vb k$空间里，许可的圈一圈套一圈，相邻两圈之间的面积都是$\frac{2\pi eB}\hbar$。磁场加大一倍，每一圈的面积都大一倍。

它也可以在真实空间里说。真实的圈，面积是$\bigl(\frac\hbar{eB}\bigr)^2S$。乘上$B$，圈住的磁通量是

$$
\Phi=\Bigl(n+\frac12\Bigr)\frac he .
$$

相邻两圈正好差一份[磁通量子](lesson:physics.quantum-mechanics.aharonov-bohm#def-flux-quantum)（magnetic flux quantum）。

相位的账是这样的。每走一小步$\dd\vb r$，波的相位添上$\frac{\vb p\cdot\dd\vb r}\hbar$，而${\vb p=\hbar\vb k-e\vb A}$，所以有两份。

先看$\vb k$那一份。拿自由的电子来说，真实的圈是半径$r$的圆，$\vb k$一直顺着路，大小是$\frac{eB}\hbar r$。积一圈，得${\frac{eB}\hbar r\cdot2\pi r}$，是$\frac{eB}\hbar$乘圆面积的两倍，也就是$\frac{2e\Phi}\hbar$。圈不圆时，由转$90^\circ$那条定理，也是面积的两倍。

矢势那一份是$-\frac{e\Phi}\hbar$，正是阿哈罗诺夫-玻姆的相位。两份合起来是$\frac{e\Phi}\hbar$，要等于$2\pi\bigl(n+\frac12\bigr)$。

拿自由的薄片核对。${S=\frac{2\pi mE}{\hbar^2}}$，代进去得${E=\frac{\hbar eB}m\bigl(n+\frac12\bigr)}$，和直接解方程的结果一点不差。间隔也对得上。相邻两圈的能量差${\hbar\omega_{\mathrm c}}$，就是$\frac h{T_{\mathrm c}}$，和[WKB 近似里相邻两级的间隔](lesson:physics.quantum-mechanics.wkb-approximation#thm-level-spacing)一样。

更一般的写法是${S_n=(n+\gamma)\frac{2\pi eB}\hbar}$，定理里的${\gamma=\frac12}$。推导只看了能量$E(\vb k)$，没有管布洛赫态（Bloch state）自己绕一圈回来是不是原样。

轨道圈住两带相碰的地方时，这一点就靠不住。晶体没有中心对称，或者自己带磁性时，也靠不住。那时$\gamma$可以是别的数，第 4 题由实验来读。

（讲[贝里相位](lesson:physics.condensed-matter.berry-phase)的文章里，$\gamma$常常记绕一圈多出的相位本身，单位是弧度。和这里的$\gamma$不是一回事。）

1952 年，昂萨格（Lars Onsager）发表这个条件时，全文只有三页。他在剑桥访问，那里正有人年年在量这种摆动，催了又催，他才写下来。

### 一圈一圈地穿过去

现在把前面几样放在一起。:term[费米面]{id="physics.condensed-matter.fermi-surface"}不动。磁场加大，许可的圈一齐往外胀。

$k_z$取定的一片里，费米面的切口面积是$S$。每当有一圈胀到这么大，正要越过费米面，它上面的电子就得倒进下面的圈里。薄片上那种一拱，就来一次。

第$n$圈穿过去，是在${\frac1B=\bigl(n+\frac12\bigr)\frac{2\pi e}{\hbar S}}$。所以在$\frac1B$上，两次之间的间隔是$\frac{2\pi e}{\hbar S}$。

薄片里算的是另一种情形。那里电子的个数定死，费米能自己跟着磁场上下跳。这里费米能不动，因为别的切片像一个大水库，哪一片多了、少了，都由它垫着。

两种算法为什么给出同一个间隔？数的是同一件事：没有磁场时的那块面积$S$里，装得下几圈。每多装一圈，就摆一次。

可是金属有厚度，$k_z$有很多很多个，每一片的$S$不一样大，各摆各的。加起来不就抹平了吗？

看看差多少。10 特斯拉时，铜的费米面里约有六千圈。两片的面积只要差一万分之一，摆的次数就差半次多，一个朝上，一个朝下。费米面的斜坡上，邻近的切片都这样两两抵消。

有两种地方抵消不掉：最胖的一片，和最细的一片。那里$S$随$k_z$变得最慢，走开一点，面积几乎不变。一大叠切片步调一致，剩下来的就是它们的声音。

::anchor{id="thm-oscillation-period"}
**定理（两次摆动的间隔）**　设金属里的电子互不影响，又冷，又几乎不碰撞，磁场均匀，费米能几乎不随磁场变，[昂萨格的量子条件](lesson:physics.condensed-matter.fermi-surfaces#thm-onsager)能用。垂直于磁场切费米面，$k_z$变时面积$S$取极大或者极小的闭的切口，各给出一串摆动。每一串在$\frac1B$上等间隔，${\Delta\Bigl(\frac1B\Bigr)=\frac{2\pi e}{\hbar S}}$。从${\frac1B=0}$数起，摆动的次数很大时，别的切口互相抵消，看不见。

读法：$\vb k$空间里的面积越大，摆得越密。

倒过来写更顺手。${F=\frac{\hbar S}{2\pi e}}$叫这一串摆动的频率，$\frac1B$每变$\frac1F$，摆一次。它数的是「每单位$\frac1B$里摆几次」，单位是特斯拉。这里的$F$不是力。

拿薄片核对。它的费米面是半径$k_{\mathrm F}$的圆，不计自旋，${n_{\mathrm s}=\frac S{(2\pi)^2}}$。代进去，$\frac e{hn_{\mathrm s}}$就是$\frac{2\pi e}{\hbar S}$，和前面算的一样。

::anchor{id="def-quantum-oscillations"}
金属的磁性、电阻（resistance）、热容（heat capacity）这类量，在很低的温度下随$\frac1B$等间隔地来回变，间隔由费米面的极大、极小截面定，这叫作:term[量子振荡]{id="physics.condensed-matter.quantum-oscillations"}（quantum oscillations）。磁性的叫德哈斯-范阿尔芬效应（de Haas–van Alphen effect），电阻的叫舒布尼科夫-德哈斯效应（Shubnikov–de Haas effect）。

为什么放在一起说：它们是同一批圈穿过同一个面，只是拿不同的表去看。

边界情况：费米面上没有闭的切口时，这样的摆动就没有，见例 2。

于是有了一把尺。磁场朝着一个方向，量出最胖、最细的几个面积。把晶体转一点，再量。转遍各个方向，一个谁也看不见的面，就一刀一刀地摸出来了。

### 又冷，又净，又匀

为什么平常的磁铁边上看不到这些？三样条件，缺一样就抹平了。

**冷。** 热运动使:term[费米面]{id="physics.condensed-matter.fermi-surface"}自己毛糙，占着和空着之间有一段几个$\kB T$宽的过渡。它要是比两级的间隔$\hbar\omega_{\mathrm c}$还宽，一圈穿过去就没有动静。算下来，幅度要乘上

$$
\frac X{\sinh X},\qquad X=\frac{2\pi^2\kB T}{\hbar\omega_{\mathrm c}}=14.7\,\frac{m_{\mathrm c}}{m_{\mathrm e}}\cdot\frac{T/\mathrm K}{B/\mathrm T} .
$$

这一条不推，推它要把许多级连同热分布一起加起来。式子里${\sinh X=\frac12(e^X-e^{-X})}$。$X$小时因子接近 1，$X$大时约是$2Xe^{-X}$。

取${m_{\mathrm c}=m_{\mathrm e}}$，磁场 10 特斯拉。1 开时因子是 0.71，4.2 开时只剩 0.026。电子越重，越要冷。

反过来，看幅度随温度怎样掉，就量出了$m_{\mathrm c}$。

**净。** 电子碰撞一次，绕圈的步调就乱了。设平均隔$\tau$碰撞一次，$\tau$要不短于转过一弧度的时间，也就是${\omega_{\mathrm c}\tau\gtrsim1}$。更细的算法给出因子$e^{-\pi/\omega_{\mathrm c}\tau}$，这里也不推。

**匀。** 样品的两头磁场不一样，摆的次数就不一样。两头要差得远不到一次，加起来才不抵消。

这三样都和费米面有多大、电子有多重连在一起。1930 年偏偏是铋先给看见了，第 5 题来算为什么。

## 几何图像

![左右两幅，中间一个圆圈里点一点，写着 B 朝着读者。左幅是 k 空间，横轴 kx，纵轴 ky，画着一条上下对称、右边鼓出去的闭曲线，像一只横放的蛋，曲线上有逆时针的箭头。最右边的一点是实心，标着甲，正上方的一点是空心，标着乙。右幅是真实空间，横轴 x，纵轴 y，画着同一个形状，鼓出去的一头朝下，也有逆时针的箭头。实心的甲在最下面，空心的乙在最右边](orbit.svg)

同一个电子的两圈。左边是它的$\vb k$走的等能线，里面的能量比线上低。右边是它在真实空间里走的路，形状一样，顺时针转了$90^\circ$，大小不按比例。甲、乙各是同一时刻。

在甲，左图的等能线往右边胀得最远，那里的速度朝右。右图里，它正好在最下面，往右走。两边都逆时针转。

![左边是一根竖着的柱子的侧影，柱身一胖一细地起伏，磁场 B 朝上。最胖的地方画了一圈，上下两个最细的地方各画了一圈。右边是一条曲线，纵轴是 kz，横轴是面积 S，和左边一样高低对齐。曲线在最胖处有一个往右凸出的圆点，标着最胖，在上下两个最细处各有一个圆点，标着最细](column.svg)

有些金属由一层层原子叠成，电子不容易从一层跳到另一层。它们的:term[费米面]{id="physics.condensed-matter.fermi-surface"}像一根有起伏的柱子。磁场沿着柱子，每切一片，得到一个面积。

曲线在圆点那里是竖直的，$k_z$走开一点，面积几乎不变，那里的摆动留得下来。别处的切片各摆各的，抵消了。所以听到的是两个频率，一胖一细，两个很接近时合成拍（beat）。

:::anim{component="function-plot"}
range: { x: [4, 8], y: [-1.3, 1.3] }
functions:
  - expr: "2/pi*(sin(2*pi*x)*s/sinh(s) + sin(4*pi*x)*s/sinh(2*s) + sin(6*pi*x)*s/sinh(3*s) + sin(8*pi*x)*s/sinh(4*s) + sin(10*pi*x)*s/sinh(5*s) + sin(12*pi*x)*s/sinh(6*s) + sin(14*pi*x)*s/sinh(7*s) + sin(16*pi*x)*s/sinh(8*s) + sin(18*pi*x)*s/sinh(9*s) + sin(20*pi*x)*s/sinh(10*s))"
    label: |
      磁矩
sliders:
  - name: s
    min: 0.4
    max: 6
    step: 0.2
    default: 0.4
    label: |
      温度，用$X$来量（图上写作 s）
:::

薄片的磁矩。横轴（图上写作 x）是填满的级数$\nu$，它正比于$\frac1B$。纵轴（图上写作 y）是每个电子平均的磁矩，以$\frac{e\hbar}{2m}$为单位，只画来回摆的部分。

画的这几次摆动里，$X$当作不变。还略去了一个小项，图上这一段里，它不超过$\frac18$个单位。

冷的时候，它像锯齿。每填满一级，磁矩从一头猛地跳到另一头。把温度拖高，尖角先磨掉，成了正弦曲线，然后整条矮下去。

## 例题

### 例 1　铜的肚子

铜每立方米有$8.50\times10^{28}$个原子，每个交出一个电子。1966 年发表的测量里，磁场沿两个方向，最大的频率分别是$5.85\times10^4\,\mathrm T$和$6.03\times10^4\,\mathrm T$。

（1）照自由电子，:term[费米面]{id="physics.condensed-matter.fermi-surface"}是球，频率该是多少？（2）量到的和它差多少？说明了什么？

**为什么想到这么做**：频率和截面积只差一个常数。球从哪边切，最胖的一片都过球心，面积是$\pi k_{\mathrm F}^2$。$k_{\mathrm F}$由电子的密度就能定。

**推导**：（1）由[费米波数](lesson:physics.thermal-physics.fermi-gas#thm-fermi-wavenumber)（Fermi wavenumber）的式子，

$$
k_{\mathrm F}=(3\pi^2\times8.50\times10^{28})^{1/3}\,\mathrm{m^{-1}}\approx1.36\times10^{10}\,\mathrm{m^{-1}} ,
$$

$$
F=\frac{\hbar\,\pi k_{\mathrm F}^2}{2\pi e}=\frac{\hbar k_{\mathrm F}^2}{2e}\approx6.09\times10^4\,\mathrm T .
$$

（2）量到的小$4\%$和$1\%$。把一块金属当成一盒互不理睬的电子，居然只错这么一点。

两个数不相等，说明它不是球。两个都偏小，也有来历。电子的个数定死了面里装多少，八截脖子里多装了一些，肚子就得瘦一点。

这里的$6\times10^4$特斯拉，没有哪台磁铁做得到，也不必做到。它说的是摆得多密。10 特斯拉时，$\frac1B$从 0 数起，已经是第六千次上下。

### 例 2　磁场关不住的电子

有些有机晶体里，扁平的分子叠成一摞一摞。电子沿着一摞跳得容易，从一摞跳到旁边一摞很难。拿这个模型来看，数照这类晶体的大小取：

$$
E=-2t_x\cos k_xa-2t_y\cos k_yb ,
$$

${t_x=0.25\,\mathrm{eV}}$，${t_y=0.025\,\mathrm{eV}}$。一摞里每两个分子合成一格，一格长${a=0.73\,\mathrm{nm}}$。相邻两摞隔${b=0.77\,\mathrm{nm}}$。这里把一格当成一个落脚点，是简化。

每格算一个能走的电荷，填到${E=0}$。磁场 10 特斯拉，垂直于这个平面。

（1）:term[费米面]{id="physics.condensed-matter.fermi-surface"}是什么样？（2）电子在真实空间里怎样走？离开原来那一摞多远？（3）磁场加大，会怎样？

**为什么想到这么做**：只要画得出等能线，真实的路就画得出来：转$90^\circ$，乘$\frac\hbar{eB}$。所以先看等能线闭不闭合。

**推导**：（1）${E=0}$就是${\cos k_xa=-0.1\cos k_yb}$。右边总很小，所以$k_xa$总在$\pm\frac\pi2$附近，

$$
k_xa\approx\pm\Bigl(\frac\pi2+0.1\cos k_yb\Bigr) .
$$

这是两条微微起伏的线，一左一右，从:term[布里渊区]{id="physics.condensed-matter.brillouin-zone"}的底边一直通到顶边。它们都不闭合。

（2）取右边的一条。$\vb k$顺着$k_y$一直走，不回头，只在$k_x$方向上晃。晃的全幅是${\frac{0.2}a\approx0.27\,\mathrm{nm^{-1}}}$。

转$90^\circ$，电子就沿着$x$，也就是沿着一摞，一直往前走，只在$y$方向上晃。晃的全幅是

$$
\frac\hbar{eB}\times\frac{0.2}a=\frac{6.58\times10^{-16}}{10}\times2.7\times10^8\,\mathrm m\approx18\,\mathrm{nm} ,
$$

约 23 摞。$k_y$走完一格$\frac{2\pi}b$，电子往前走了${\frac h{eBb}\approx0.54\,\mu\mathrm m}$，晃完一个来回。

（3）晃的幅度和$\frac1B$成正比。磁场越强，电子越贴着自己那一摞走。

磁场本来是叫电子转圈的。这里它转不成圈，反而把电子赶回一条直线上。圈不闭合，昂萨格的条件用不上，这里讲的那种摆动也就没有。

真的这类晶体，在强磁场里还会重新排列自己，那时又有别的花样，这个模型管不到。

## 常见误区

- 「磁场越强，电子在$\vb k$空间里转的圈越小。」

  变小的是真实空间里的圈。:term[费米面]{id="physics.condensed-matter.fermi-surface"}上的电子，在$\vb k$空间里走的那条线由费米能定，和磁场无关。许可的那一套圈倒是随磁场变的，它们越来越大。
- 「频率是几万特斯拉，要有那么强的磁场才看得见。」

  $F$的单位是特斯拉，可它不是要加到的磁场。$F$除以$B$，是从${\frac1B=0}$数起大约第几次摆动。磁场够不够强，要看$\hbar\omega_{\mathrm c}$赢不赢得过冷热和碰撞。
- 「昂萨格的条件说，穿过样品的磁通量只能一份一份地取。」

  磁场由磁铁定，取什么值都行。一份一份的是每一圈圈住的磁通量，圈会自己变大变小去凑。[超导环](lesson:physics.quantum-mechanics.aharonov-bohm#thm-flux-quantization)里，总的磁通量才真的是一份一份的，那是另一件事。
