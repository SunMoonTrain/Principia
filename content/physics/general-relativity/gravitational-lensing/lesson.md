---
id: physics.general-relativity.gravitational-lensing
title: |
  引力透镜
goal: |
  会用透镜方程求像的位置、爱因斯坦环的大小和放大率，并由它们估计透镜天体的质量。
prerequisites: [physics.general-relativity.light-deflection]
minutes: 115
summary: |
  圆对称的薄透镜，由环的角半径和三段距离就定出环里的质量。
status: reviewed
---

## 这一节要回答的问题

1979 年，天文学家看到天上有两颗类星体（quasar），相隔只有$6$角秒。它们的光谱几乎一模一样，谱线也向红端移了同样多。

是一对双胞胎，还是同一颗被看见了两次？要是看见了两次，中间就得有个东西把光弄弯。那个东西有多重？

## 讲解

### 不止一条路

[光线偏折](lesson:physics.general-relativity.light-deflection#thm-light-deflection)那一节算过一条光路。球形天体的质量是$M$，光从极远处来，一路都在天体外的真空里，又去极远处。:term[瞄准距离]{id="physics.general-relativity.impact-parameter"}（impact parameter）$b$远大于:term[史瓦西半径]{id="physics.general-relativity.schwarzschild-radius"}（Schwarzschild radius）$r_{\mathrm s}$时，光朝天体偏

$$
\delta\approx\frac{2r_{\mathrm s}}b=\frac{4GM}{c^2b} .
$$

现在不只看一条。远处有一颗星，近处有一个天体，差不多挡在它前面。星光朝各个方向射出。从天体上方经过的一束往下弯，从下方经过的一束往上弯，两束就可能进同一只眼睛。

眼睛不知道光拐过弯，只会顺着光最后来的方向看回去。于是同一颗星，在两个方向上各看见一次。

::anchor{id="def-gravitational-lens"}
光源的光经过一个天体，受到:term[引力偏折]{id="physics.general-relativity.gravitational-light-deflection"}（gravitational deflection of light），才到人这里。人看到的方向、形状、亮度，或者看到几个，因此和没有这个天体时不一样。这样的天体叫作:term[引力透镜]{id="physics.general-relativity.gravitational-lens"}（gravitational lens），这种现象也叫引力透镜。光源的光从哪个方向来，那个方向上就有它的一个像（image）。

读法：透镜只管把路弄弯，自己不必发光。

为什么叫透镜：它和玻璃透镜一样，靠让光拐弯来改变人看见的样子。脾气却正相反。放大镜里，光离中心越远偏得越多，平行光就聚到一点，那里叫:term[焦点]{id="physics.optics.focal-point"}（focal point），见[薄透镜](lesson:physics.optics.thin-lenses)。

引力透镜里，光离中心越远偏得越少。一束平行光里，近的一圈在近处就碰到轴，远的一圈要到远处才碰到，所以没有焦点。它更像高脚酒杯的杯脚：中间斜得厉害，往边上渐渐平了。隔着杯脚看一点烛光，会看到两个亮点，或者一个圈。

边界情况：

- 1919 年日食时往外挪的星，也是被太阳透镜了，只是每颗星仍只看见一个像。为什么没有第二个，下面会说到。
- 天上靠得很近的两个天体，红移要是差得多，就是一远一近的两样东西，不是同一个源的两个像。

光偏多少和颜色没有关系。在球形天体外面的真空里，[光的径向方程](lesson:physics.general-relativity.light-deflection#thm-photon-potential)两边一除，光的能量就约掉了。

星系这样的透镜，光从它里面穿过，那条方程管不到。那里的偏折由各份质量给的偏折相加，见「给看不见的东西称重」。每一份都和颜色无关，加起来也一样。

所以各种颜色的像落在同一个地方，这也是认出引力透镜的一个办法。

### 只拐一次弯

光在哪里拐弯？那一节照 1911 年的算法积过分。最近点前后各$x$长的一段路，占那里算出的偏折的$\frac x{\sqrt{x^2+b^2}}$。${x=10b}$时，它是$99.5\%$。

那只是时间的一半。另一半来自空间的弯曲，也集中在差不多长的一段路上。

在天上张一角秒的$b$，距离是它的二十万倍。和这么长的路相比，拐弯的一段短得可以当成一个点。所以把光路画成两段直线，中间折一下。

::anchor{id="def-thin-lens-approximation"}
光只在:term[引力透镜]{id="physics.general-relativity.gravitational-lens"}附近拐弯，这一段远短于透镜到人、到源的距离，别处都走直线，所有的角都远小于$1$弧度。这时把拐弯看成在透镜那么远的一个点上完成，叫作薄透镜近似（thin-lens approximation）。

读法：透镜再厚，和前后的路比，也只是一张薄片。边界情况：光先后经过两个离得很远的天体，就要折两次，不能压成一个点。

::anchor{id="def-lens-equation"}
设透镜从人看去绕中心圆对称，满足薄透镜近似的条件，人到透镜、人到源、透镜到源的距离依次是$D_{\mathrm L}$、$D_{\mathrm S}$、$D_{\mathrm{LS}}$。以透镜中心的方向为零，沿着透镜和源的连线量角，源的一边取正，源的真方向是$\beta$，像的方向是$\theta$。那束光朝透镜偏了$\delta(\theta)$，它和$\theta$取同样的正负号。则${\beta=\theta-\frac{D_{\mathrm{LS}}}{D_{\mathrm S}}\,\delta(\theta)}$叫作:term[透镜方程]{id="physics.general-relativity.lens-equation"}（lens equation）。

它从哪里来？在源那么远的地方，横着量高度，几何图像的第一张图就是这样画的。

- 顺着像的方向看过去，指到的高度是$D_{\mathrm S}\theta$。
- 源其实在高度$D_{\mathrm S}\beta$处。
- 光在透镜处折了$\delta$，又走了$D_{\mathrm{LS}}$，挪开的高度是$D_{\mathrm{LS}}\delta$。

所以${D_{\mathrm S}\beta=D_{\mathrm S}\theta-D_{\mathrm{LS}}\delta}$，两边除以$D_{\mathrm S}$就是。

读法：真方向，等于看到的方向扣掉光拐弯造成的一份。给定$\beta$，去找所有合乎方程的$\theta$，每找到一个就是一个像。

为什么只沿一条线找：透镜圆对称时，光正对着中心偏，不会偏到旁边去。所以光路不离开人、透镜、源所在的平面。源不在正背后时，像都落在天上过透镜和源的那条线上。源在正背后时没有这样一条确定的线，见「一个环，两个像」。

边界情况：

- 在银河系里，三个都是普通的距离，${D_{\mathrm{LS}}=D_{\mathrm S}-D_{\mathrm L}}$。
- 源在几十亿光年外时，光还在路上，宇宙已经胀大了。这时三个都要用:term[角直径距离]{id="physics.general-relativity.angular-diameter-distance"}（angular diameter distance），见[宇宙学红移](lesson:physics.general-relativity.cosmological-redshift#def-angular-diameter-distance)。那一节不在这一节的前置里，这里只当旁白。

角直径距离是照「横着的大小除以张角」定的。其中$D_{\mathrm{LS}}$由透镜那里的人看源来定，看的时刻是光经过透镜的时候。这样，上面横着量高度的推导就仍然成立。可是减法不再成立。

拿开头的两颗类星体来说，照现在的宇宙学参数，人到透镜约$10.4$亿:term[秒差距]{id="physics.astrophysics.parsec"}（parsec），人到源约$17.4$亿秒差距。透镜到源约$11.5$亿秒差距，并不是前两个数的差。

### 一个环，两个像

先看最简单的:term[透镜]{id="physics.general-relativity.gravitational-lens"}：质量集中在一个小天体里，光都从它外面过。人离透镜很远，光经过时离中心${b=D_{\mathrm L}\theta}$。把$\delta$代进:term[透镜方程]{id="physics.general-relativity.lens-equation"}，得

$$
\beta=\theta-\frac{4GM}{c^2}\,\frac{D_{\mathrm{LS}}}{D_{\mathrm L}D_{\mathrm S}}\,\frac1\theta .
$$

$\theta$前面的一堆常数，单位是角的平方。给它的平方根起个名字。

::anchor{id="def-einstein-radius"}
设引力透镜是质量为$M$的球形天体，光都从它外面的真空里经过，${b\gg r_{\mathrm s}}$，薄透镜近似的条件都满足。角${\theta_{\mathrm E}=\sqrt{\frac{4GM}{c^2}\,\frac{D_{\mathrm{LS}}}{D_{\mathrm L}D_{\mathrm S}}}}$叫作它的爱因斯坦角半径（Einstein radius），透镜方程就是${\beta=\theta-\frac{\theta_{\mathrm E}^2}\theta}$。一个很小的源正在透镜中心背后时，它的像是一整个圆环，角半径是$\theta_{\mathrm E}$，叫作:term[爱因斯坦环]{id="physics.general-relativity.einstein-ring"}（Einstein ring）。别的圆对称的透镜，源在正背后时也会有这样的环，名字相同。

为什么是环：${\beta=0}$时，方程给出${\theta=\pm\theta_{\mathrm E}}$。人、透镜、源排成一条线，过这条线的每一个平面都一样，每个平面里都有这样两个方向，合起来就是一圈。

读法：质量变成四倍，环的半径变成两倍。

为什么要单给它起名：它是这种透镜唯一的角度标尺。下面的式子里，质量和三个距离不再单独出现，只看$\beta$是$\theta_{\mathrm E}$的几倍。

边界情况：

- 源不在正背后时没有环，$\theta_{\mathrm E}$照样算得出，照样管用。
- 从地球看，太阳的$\theta_{\mathrm E}$是$41$角秒，太阳自己的角半径却是$959$角秒。这样的光要从太阳里面穿过，过不来，所以没有环。
- 1988 年，射电望远镜第一次看到这样的环。透镜是一个星系，不是一个点，怎样算见「给看不见的东西称重」。

源稍微偏开一点，环就断成两个像。

::anchor{id="thm-two-images"}
**定理（两个像）**　设透镜是球形天体，满足爱因斯坦角半径定义里的条件，源很小，${\beta>0}$。则透镜方程恰好有两个解${\theta_\pm=\frac12\Bigl(\beta\pm\sqrt{\beta^2+4\theta_{\mathrm E}^2}\Bigr)}$。$\theta_+$和源在透镜的同一边，在爱因斯坦环的位置以外。$\theta_-$在另一边，在环的位置以内。

:::proof
**证明**：方程两边乘$\theta$，得${\theta^2-\beta\theta-\theta_{\mathrm E}^2=0}$，它的两个根就是$\theta_\pm$，都不是零。

根号大于$\beta$，所以${\theta_-<0}$，像在另一边。根号又大于$2\theta_{\mathrm E}$，所以${\theta_+>\theta_{\mathrm E}}$。

两边都平方就知道，根号小于${\beta+2\theta_{\mathrm E}}$。所以$\theta_-$的大小，也就是${\frac12\bigl(\sqrt{\beta^2+4\theta_{\mathrm E}^2}-\beta\bigr)}$，小于$\theta_{\mathrm E}$。
:::

读法：两个像把透镜夹在中间。它们相隔$\sqrt{\beta^2+4\theta_{\mathrm E}^2}$，不会小于$2\theta_{\mathrm E}$。望远镜分不分得开，先看$\theta_{\mathrm E}$有多大。

边界情况：$\beta$比$\theta_{\mathrm E}$大得多时，${\theta_+\approx\beta+\frac{\theta_{\mathrm E}^2}\beta}$，只往外挪了一点，回到了只看一条光路的情形。另一个像紧贴着透镜。真的天体有大小，这束光多半撞在它身上。太阳旁边的星只看见一个像，道理就在这里。

### 变亮多少

:term[透镜]{id="physics.general-relativity.gravitational-lens"}还会让源变亮。一小块天空送来的:term[能流]{id="physics.oscillations-waves.energy-flux"}（energy flux），就是它的光在单位时间里，落在正对着它的单位面积上的能量。能流除以这一小块在天上占的角面积，叫作它的面亮度（surface brightness）。

透镜不动，光路上没有吸收和散射，透镜就不改变面亮度。这是定理，这里不证：要把一束光里每条光线的位置和方向一起追着走，超出了这一节。它的意思是，透过透镜看去，源的表面还是那么亮，不会更耀眼。

那为什么会变亮？因为像占的角面积变了。面积是原来的几倍，送来的光就是原来的几倍。

::anchor{id="def-lensing-magnification"}
有引力透镜时，源的一个像送来的能流，除以没有透镜时这个源送来的能流，叫作这个像的放大率（magnification）。各个像的放大率加起来，叫作总放大率，记作$\mu$。

读法：$\mu$说的是亮了几倍，不是长了几倍。

为什么这样定义：像常常小得看不出形状，亮度却总量得到。边界情况：一个像的放大率可以小于$1$。这时它比没有透镜时的源还暗，几何图像第二张图左边的小像就是这样。

对圆对称的透镜，放大率可以直接算。在天上绕着透镜中心取一小块源，离中心$\beta$，沿半径宽$\dd\beta$，绕中心张的角是$\dd\varphi$。它的角面积是$\beta\,\dd\beta\,\dd\varphi$。

光路不离开自己的平面，所以像张的$\dd\varphi$不变，角面积是$|\theta|\,|\dd\theta|\,\dd\varphi$。两块相除，一个像的放大率就是

$$
\left|\frac\theta\beta\,\dv\theta\beta\right| .
$$

第一个因子说像绕着透镜拉长了多少，第二个说它沿半径伸缩了多少。

::anchor{id="thm-magnification"}
**定理（点质量透镜的放大率）**　设透镜是球形天体，满足爱因斯坦角半径定义里的条件，并且不动，光路上没有吸收和散射。源的角半径远小于$\beta$，也远小于$\theta_{\mathrm E}$。记${u=\frac\beta{\theta_{\mathrm E}}>0}$，则总放大率${\mu=\frac{u^2+2}{u\sqrt{u^2+4}}}$。

:::proof
**证明思路**：在$\theta_+$和$\theta_-$处各求一次$\dv\theta\beta$，代进上面的式子，再把两个像相加。完整的推导见第 5 题。
:::

读法：亮了几倍，只看源偏开几个$\theta_{\mathrm E}$。偏开一个，亮到$1.34$倍。偏开两个，只有$1.06$倍。源在环的位置以内时亮得明显，出了环，很快就看不出来。

$\mu$总大于$1$，因为${(u^2+2)^2=u^2(u^2+4)+4}$，分子总比分母大些。

边界情况：$u$趋于零时，$\mu$没有上限。那是把源当成点的结果。真的源是一个小圆面，角半径不能再当成远小于$\beta$，定理的条件就不满足了。它最亮能到多少，见第 5 题。

### 分不开的像

拿一颗星给另一颗星当:term[透镜]{id="physics.general-relativity.gravitational-lens"}，$\theta_{\mathrm E}$常常只有千分之几角秒以下，望远镜分不开两个像。可是总亮度量得到。人、透镜、源都在动，$\beta$就在变，亮度也跟着变。

::anchor{id="def-microlensing"}
引力透镜把源分成几个像，像靠得太近，望远镜分不开，人只看到源的总亮度随人、透镜和源的相对运动而变。这叫作:term[微引力透镜]{id="physics.general-relativity.microlensing"}（microlensing）。

最简单的情形，透镜是一个质点，源相对它在天上匀速走过。设最近时${u=u_0}$，时间从那一刻算起，走过一个$\theta_{\mathrm E}$要用$t_{\mathrm E}$。由勾股定理，

$$
u(t)=\sqrt{u_0^2+\Bigl(\frac t{t_{\mathrm E}}\Bigr)^2} .
$$

放大率的定理要透镜不动，这里的透镜却在走。不过银河系里的星，速率一般不到光速的百分之一。光从透镜旁边经过的那一会儿，透镜挪的路和$b$比很小。所以在每一刻都可以当它没有动，式子照用。

代进$\mu$，就是亮度随时间的曲线，叫作光变曲线（light curve）。

读法：看不清像，就看亮度。要量的不再是一个小角，而是亮了几倍、过了几天。

边界情况：天上会自己变亮变暗的星很多，不能见亮就算。这种最简单的透镜给出的曲线左右对称，各种颜色亮同样的倍数，一颗星又很难碰上两回。透镜要是两颗互相绕着转的星，曲线常会多出尖峰，也不再对称。

最近时要偏在一两个$\theta_{\mathrm E}$以内才看得出，这种巧事很少。朝银河系中心的方向看，几十万到上百万颗星里，任一时刻大约才有一颗正在明显变亮。

二十世纪九十年代初起，几个小组每夜给几百万颗星拍照，由计算机去找，1993 年报告了第一批。

那时已经从别的证据推断，银河系外围有许多看不见的质量。他们原来想看，这些质量是不是许多不发光的暗天体。结果是，月亮到十几个太阳那么重的，加起来远远不够。

### 给看不见的东西称重

真的星系不是一个点，光还从它里面穿过。[弱偏折的定理](lesson:physics.general-relativity.light-deflection#thm-light-deflection)只管球形天体外面的真空，这里用不上，要另找理由。

有一条当作已知。设:term[透镜]{id="physics.general-relativity.gravitational-lens"}各处的引力都弱，物质走得比光慢得多，压强比$\rho c^2$小得多。这时每一小份质量使光偏的角可以直接相加，方向也算进去。

它的来头是，场很弱时，[爱因斯坦场方程](lesson:physics.general-relativity.einstein-field-equations)只留下一次项，几份源的效果就互不干扰。细致的说法见[线性化引力](lesson:physics.general-relativity.linearized-gravity)，它也不在前置里。

::anchor{id="thm-lens-mass"}
**定理（环里的质量）**　设引力透镜各处引力都弱，物质的速度远小于$c$，压强远小于$\rho c^2$。它在天上的投影绕中心圆对称，薄透镜近似的条件都满足，光路上没有别的透镜。则离中心$b$处经过的光偏${\delta=\frac{4GM(b)}{c^2b}}$，$M(b)$是以过中心的视线为轴、半径为$b$的圆柱里的质量。一个很小的源正在中心背后，看到的:term[爱因斯坦环]{id="physics.general-relativity.einstein-ring"}角半径是$\theta_{\mathrm E}$时，环里的质量是${M(D_{\mathrm L}\theta_{\mathrm E})=\frac{c^2}{4G}\,\frac{D_{\mathrm L}D_{\mathrm S}}{D_{\mathrm{LS}}}\,\theta_{\mathrm E}^2}$。

:::proof
**证明**：先看一小份质量$m$，光从离它$s$处经过。光线偏折那一节算过，沿整条路，把:term[引力场]{id="physics.general-relativity.gravitational-field"}（gravitational field）横着的一份加起来，

$$
\int g_\perp\,\dd l=\frac{2Gm}s .
$$

它乘上$\frac2{c^2}$，正好是这一小份质量给的偏折角$\frac{4Gm}{c^2s}$。各份的偏折角相加，各份的引力场也相加。所以整个透镜给的偏折角，就是总的引力场横着的一份沿路积分，再乘$\frac2{c^2}$。

再求这个积分。取一个很长的圆柱，半径是$b$，轴是过中心的视线。上面的积分里只有$s$，没有这一小份在前还是在后，所以积分只看质量在天上的投影。投影圆对称，圆柱侧面的每一条母线上，积分$I$就都一样大，方向都正对着轴。

用:term[引力的高斯定律]{id="physics.general-relativity.gauss-law-gravity"}（Gauss's law for gravity）算穿出圆柱的通量（flux）。两头的底面面积不变，推得越远，那里的引力越弱，穿过底面的通量就趋于零。只剩侧面：

$$
-2\pi b\,I=-4\pi G\,M(b),\qquad I=\frac{2GM(b)}b .
$$

所以${\delta=\frac2{c^2}I=\frac{4GM(b)}{c^2b}}$。源在正背后时${\beta=0}$，:term[透镜方程]{id="physics.general-relativity.lens-equation"}成了${\theta_{\mathrm E}=\frac{D_{\mathrm{LS}}}{D_{\mathrm S}}\,\delta}$，其中${b=D_{\mathrm L}\theta_{\mathrm E}}$。解出$M$，就是要证的式子。
:::

读法：量出环有多大，再知道三个距离，就知道环圈住了多少质量。里面的质量怎样摆、发不发光，都不问。环外面的质量，只要也圆对称，一点不起作用。

边界情况：

- 圆柱很长。中心前面、后面的质量，只要落在圆柱里，全都算了进去。所以它不是半径为$b$的球里的质量，一般比那个多。
- 质量全缩在中心时，$M(b)$就是$M$，回到点质量的式子。
- 源很小时，透镜不圆，或源没有对正，一般就没有完整的环。几个像大致围成一圈时，拿这一圈当环，算出的是近似值。

用这个办法称出了什么？有些星系的中央，环里的质量和看得见的星差不多。圈得越大，一般差得越多。

星系团（galaxy cluster）也这样称。背后的星系有些被它拉成长长的弧（arc），绕着它的中心弯。把弧离中心的角度近似当作$\theta_{\mathrm E}$，就由上面的式子估出圆柱里的质量。三个距离一定时，光偏得越多，弧离中心越远，算出的质量就越大。

结果是，这份质量往往是里面的星和气体加起来的好几倍。照看得见的物质算，光不该偏这么多。

这里要把两句话分开。观测要求的是：照广义相对论，那里的引力配得上这么多质量，看得见的东西却远远不够。说缺的是一种看不见的新物质，既不是普通物质，也不是由普通物质塌成的，这是再往前推的一步。这种物质叫:term[暗物质]{id="physics.general-relativity.dark-matter"}（dark matter）。

单凭透镜还定不下它是什么。几方面的证据合起来看，见[宇宙的膨胀历史](lesson:physics.general-relativity.cosmic-expansion-history)。

### 一先一后的闪光

真的星系多半不圆，像就可以不止两个。四个像也常见，有时一个背景星系被拉成一段弧。像的样子越细，对:term[透镜]{id="physics.general-relativity.gravitational-lens"}里质量的分布就知道得越多。

两条光路还不一样长，经过的:term[引力场]{id="physics.general-relativity.gravitational-field"}深浅也不同。[光线偏折](lesson:physics.general-relativity.light-deflection)第 6 题说过，光贴着天体过，还会迟到一点。所以源忽然亮一下，几个像一般不会同时亮，要一个接一个地亮。

开头的谜，就是这样定案的。两颗类星体中间，后来找到了一个星系，它在一个星系团里。离星系远的那个像先变亮变暗，过$417$天，另一个照着同样的样子再变一遍。

双胞胎不会这样听话。这是同一颗，被看见了两次。

中间的东西有多重？两个像相隔约$6.2$角秒，粗略地拿一半当环的角半径。再代进前面的三个距离，环里的质量约是两万亿个太阳。除了那个星系，星系团也有一份落在圆柱里。

这个时间差还有别的用处。角度里没有长度，单凭像的位置，定不出离我们多远。时间差乘上$c$，却是一段真的长度。1964 年雷夫斯达尔（Sjur Refsdal）提出，可以由它反推距离，从而量:term[哈勃常数]{id="physics.general-relativity.hubble-constant"}（Hubble constant）。

## 几何图像

![左边的圆点标着「人」，中间的圆点标着「透镜」，右边的圆点标着「源」，源比过透镜的水平线高一些。两条强调色的光路从源出发：粗的从透镜上方过，细的从透镜下方过，都在透镜那里折一下，再到人。从人到源画一条虚线，和水平线的夹角标着 β。从人看出去，粗光路的方向和水平线的夹角标着 θ，它的延长线是点线，指到右上角的空心圆，标着「像」。点线和折过以后的光路夹角标着 δ。下方标出人到透镜的距离 D_L、透镜到源的距离 D_LS、人到源的距离 D_S。](geometry.svg)

角度都夸大了，高低是照同一条:term[透镜方程]{id="physics.general-relativity.lens-equation"}配的。右边那条竖线上，源和像隔开的高度就是$D_{\mathrm{LS}}\delta$。下面的细光路给出另一个像，它的方向指到水平线以下，图上没有画。

![三幅图并排，都是天上的样子。每幅正中的圆点是透镜，点线的圆是爱因斯坦环的位置，空心小圆是源的真位置，强调色的斑是看到的像。左图标着「源偏得远」：源在环外的右边，它右侧有一个略大的像，透镜左边、环里有一个很小的像。中图标着「源偏得近」：源在环里，两边的像都拉成弯弯的弧，右边的在环外，左边的在环里。右图标着「源在正背后」：像是一整个圆环，骑在点线上。](images.svg)

同一个源，从偏得远走到正背后。像绕着:term[透镜]{id="physics.general-relativity.gravitational-lens"}越拉越长，后来两段弧接成了一个环。三幅里源的表面一样亮，像的面积越大，送来的光越多。

:::anim{component="function-plot"}
range: { x: [-2.5, 2.5], y: [0, 6] }
functions:
  - expr: "(u^2+x^2+2)/sqrt((u^2+x^2)*(u^2+x^2+4))"
    label: |
      总放大率$\mu$
  - expr: "1"
    label: |
      没有透镜时
sliders:
  - name: u
    min: 0.2
    max: 1.6
    step: 0.1
    default: 0.6
    label: |
      最近时的$u_0$
:::

:term[微引力透镜]{id="physics.general-relativity.microlensing"}的光变曲线。横轴（图上写作 x）是时间，以$t_{\mathrm E}$为单位，最近的一刻是零。把$u_0$调小，峰变高变尖。不管$u_0$是多少，曲线都左右对称，越往两头越接近$1$。

## 例题

### 例 1　爱因斯坦十字

1985 年，赫克拉（John Huchra）等人发现，一个不远的旋涡星系（spiral galaxy）正中有一颗类星体，它的红移却大得多。看得再细些，星系中心四周排着四个像，像一个十字，离中心都约$0.9$角秒。

星系离我们约$160$百万:term[秒差距]{id="physics.astrophysics.parsec"}，类星体远得多，取${\frac{D_{\mathrm{LS}}}{D_{\mathrm S}}\approx1}$。一秒差距是$3.086\times10^{16}$米，一弧度是$206265$角秒。太阳的${\frac{GM_\odot}{c^2}=1.477}$千米。

(1) 四个像圈住了多少个太阳的质量？

(2) 光从离星系中心多远处经过？能直接套用球形天体外面的弱偏折定理吗？

(3) 光拐了多少角秒？

**为什么想到这么做**：四个像离中心差不多远，近似围成一圈。拿这一圈当:term[爱因斯坦环]{id="physics.general-relativity.einstein-ring"}，它的大小就给出质量，再乘上距离，就知道光从哪里经过。

**推导**：(1) ${\theta_{\mathrm E}=\frac{0.9}{206265}\approx4.36\times10^{-6}}$，${D_{\mathrm L}\approx4.94\times10^{24}}$米。环里的质量是太阳的

$$
\frac M{M_\odot}=\frac{D_{\mathrm L}\,\theta_{\mathrm E}^2}{4GM_\odot/c^2}\approx\frac{4.94\times10^{24}\times1.90\times10^{-11}}{4\times1477}\approx1.6\times10^{10}
$$

倍。

(2) ${b=D_{\mathrm L}\theta_{\mathrm E}\approx2.15\times10^{19}}$米，约$700$秒差距，合两千多光年。这么多质量的:term[史瓦西半径]{id="physics.general-relativity.schwarzschild-radius"}约是$4.7\times10^{13}$米，$b$是它的四十多万倍，引力确实很弱。

可是离中心两千光年的地方，还在星系里面。光从星和气体中间穿过，「一路都在天体外面的真空里」不满足，弱偏折的定理不能直接套。要用环里的质量那条定理，它管得到穿过去的光。

(3) 源在正背后时${\theta_{\mathrm E}=\frac{D_{\mathrm{LS}}}{D_{\mathrm S}}\delta}$，比值取$1$，所以${\delta\approx0.9}$角秒。

一百六十亿个太阳，挤在星系中央半径两千多光年的一根长筒里。那里本来就满是星，这个数和星的数目配得上，还不必请别的东西来补。

四个像摆成十字，没有都落在过中心的一条线上，说明这个:term[透镜]{id="physics.general-relativity.gravitational-lens"}不圆。透镜不圆，很小的源就算正在中心背后，一般也只成几个像，不成一整圈。四个像离中心差不多远，倒说明源离正背后不远。

拿这一圈当环，结果只是近似的。$\frac{D_{\mathrm{LS}}}{D_{\mathrm S}}$其实约是$0.96$，算上它，质量只多百分之四。

### 例 2　一颗看不见的星走过

设银河系里有一颗不发光的天体，和太阳一样重，离我们$4$千:term[秒差距]{id="physics.astrophysics.parsec"}。它从$8$千秒差距外一颗星的前面走过，相对我们和那颗星的连线，横着的速度是$200$千米每秒。

(1) $\theta_{\mathrm E}$是多少毫角秒？哈勃望远镜大约能分辨$50$毫角秒，分得开两个像吗？

(2) 它走过一个$\theta_{\mathrm E}$要多少天？

(3) 最近时${u_0=0.5}$，那颗星最亮时是平时的几倍？

**为什么想到这么做**：角太小，看不清像。换成时间和亮度，就可能量得出，所以三个量都要估一估。

**推导**：(1) 都在银河系里，${D_{\mathrm{LS}}=8-4=4}$千秒差距，

$$
\frac{D_{\mathrm{LS}}}{D_{\mathrm L}D_{\mathrm S}}=\frac4{4\times8}\ \text{每千秒差距}=\frac1{2.47\times10^{20}\,\mathrm m} .
$$

$$
\theta_{\mathrm E}=\sqrt{\frac{4\times1477}{2.47\times10^{20}}}\approx4.89\times10^{-9} ,
$$

合$1.0$毫角秒。两个像相隔约$2$毫角秒，望远镜分辨不出。

(2) 在:term[透镜]{id="physics.general-relativity.gravitational-lens"}那里，一个$\theta_{\mathrm E}$是${D_{\mathrm L}\theta_{\mathrm E}\approx6.04\times10^{11}}$米，约是地球到太阳的四倍。除以$2\times10^5$米每秒，得$3.02\times10^6$秒，约$35$天。

(3) ${u=0.5}$时，

$$
\mu=\frac{0.25+2}{0.5\sqrt{0.25+4}}\approx2.18 .
$$

一颗星在两三个月里亮起来，又暗回去，最亮时是平时的两倍多。不大的望远镜，只要天天拍，也看得出。

天体自己始终没有露面。说出它在那里的，是它的引力。

## 常见误区

- 「:term[引力透镜]{id="physics.general-relativity.gravitational-lens"}像一块放大镜，把远处的东西聚成一个清楚的像。」它没有焦点，给出的是几个像或者弧，每个都拉歪了。要知道源原来的样子，得先算出透镜的质量怎样分布，再倒着还原。
- 「:term[爱因斯坦环]{id="physics.general-relativity.einstein-ring"}有多大，透镜那个天体就有多大。」环的半径由环里的质量和三个距离一起定，不是天体自己的尺寸。例 2 里换成一样重的:term[黑洞]{id="physics.general-relativity.black-hole"}（black hole），它的:term[史瓦西半径]{id="physics.general-relativity.schwarzschild-radius"}只有$3$千米。环在那里的半径却是这个数的两亿倍，和:term[黑洞的影子]{id="physics.general-relativity.black-hole-shadow"}（black hole shadow）也不是一回事。
- 「有一条:term[微引力透镜]{id="physics.general-relativity.microlensing"}的光变曲线，就知道透镜多重。」由曲线读得出$u_0$和$t_{\mathrm E}$。$t_{\mathrm E}$里却混着质量、距离和速度，重而快的和轻而慢的，可以给出一样的曲线。要称出一颗，还得另外量，例如量像挪了多少。
