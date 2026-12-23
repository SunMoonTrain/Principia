---
id: physics.optics.prisms-dispersion
title: |
  棱镜与色散
goal: |
  会求光通过棱镜的偏向角，并用折射率随波长的变化解释色散。
prerequisites: [physics.optics.reflection-refraction]
minutes: 52
summary: |
  光经过棱镜偏折；不同颜色折射率不同，白光被分开。
status: reviewed
---

## 这一节要回答的问题

窗玻璃和三棱镜，可以用同一种玻璃做成。阳光穿过窗户，照在地上是白的。穿过三棱镜，墙上却出现一条彩带，红、橙、黄、绿、蓝、紫依次排开。

同一种玻璃，同一束阳光，为什么一个分得出颜色，另一个分不出？

## 讲解

### 棱镜的偏向角

三棱镜是两个平面夹着一个角的透明块，这两个面之间的夹角$\alpha$是顶角（apex angle）。光从一个侧面射进去，从另一个侧面射出来，在两个面上各折射一次。光左右大致对称地穿过时，两次都偏向棱镜较厚的底边，偏折加在一起。

::anchor{id="def-deviation"}
射出光线的方向和入射光线的方向之间的夹角$\delta$，叫作偏向角（angle of deviation）。

读法：光穿过棱镜以后，比原来的方向拐了多少度。

为什么这样定义：只看光进去和出来的方向，不管它在棱镜里走了哪条路，$\delta$就是棱镜把光「掰」了多少。

边界情况：顶角${\alpha=0}$时两个面平行，就是平行玻璃板。射出的光和入射光平行，${\delta=0}$，只有侧移（见[反射定律与折射定律](lesson:physics.optics.reflection-refraction)第 3 题）。

::anchor{id="thm-prism-deviation"}
定理（棱镜的偏向角）：顶角为$\alpha$、:term[折射率]{id="physics.optics.refractive-index"}（refractive index）为$n$的棱镜放在空气里，光在和两个侧面都垂直的平面里走，从第二个面射出。光在第一个面上的入射角为$\theta_1$、折射角为$\theta_1'$，在第二个面上的入射角为$\theta_2'$、折射角为$\theta_2$。那么${\theta_1'+\theta_2'=\alpha}$，${\sin\theta_1=n\sin\theta_1'}$，${\sin\theta_2=n\sin\theta_2'}$，偏向角${\delta=\theta_1+\theta_2-\alpha}$。

:::proof
**证明思路**：两个侧面的法线之间的夹角也是$\alpha$。棱镜里那段光线和两条法线围成三角形，$\alpha$是它的一个外角，所以${\theta_1'+\theta_2'=\alpha}$。两个面上分别用:term[折射定律]{id="physics.optics.law-of-refraction"}（law of refraction），空气一侧的折射率当作$1$。

第一次折射把光转过${\theta_1-\theta_1'}$，第二次转过${\theta_2-\theta_2'}$，转向相同。相加得

$$
\delta=\theta_1+\theta_2-(\theta_1'+\theta_2')=\theta_1+\theta_2-\alpha .
$$
:::

读法：进去的角加上出来的角，减掉顶角，就是光拐的角度。

边界情况有两种。

- 角度有正负。空气里的光线在法线靠底边的一侧，$\theta_1$、$\theta_2$算正的，在靠顶角的一侧算负的。$\theta_1'$、$\theta_2'$分别和它们同号。这样上面的式子照样成立。
- $\theta_2'$大到${n\sin\theta_2'>1}$时，光在第二个面上全部反射，射不出来（见[全反射与光纤](lesson:physics.optics.total-internal-reflection)）。

::anchor{id="def-thin-prism"}
顶角很小的棱镜叫作:term[薄棱镜]{id="physics.optics.thin-prism"}（thin prism）。它放在空气里、光接近垂直地射入时，入射角也很小，正弦可以换成角度本身，${\theta_1\approx n\theta_1'}$，${\theta_2\approx n\theta_2'}$，于是${\delta\approx(n-1)\alpha}$，和入射角无关。

读法：薄棱镜把光拐过的角度，是顶角的$n-1$倍。

为什么这样定义：这时偏向角只由顶角和折射率决定，又正比于$n-1$。比较不同颜色、不同玻璃偏折得多少，用它最方便。透镜的边缘也可以看成一块薄棱镜。

边界情况：顶角不小时，偏向角随入射角变化很大。例如${n=1.5168}$、顶角$60^\circ$的玻璃棱镜，几个入射角对应的偏向角约是：

- 入射角$30^\circ$，偏向角$52^\circ$。
- 入射角$49^\circ$附近，偏向角降到最小，$39^\circ$。
- 入射角$70^\circ$，偏向角又回到$44^\circ$。

### 最小偏向角

转动棱镜改变入射角，偏向角先变小、后变大，中间有一个最小值。

::anchor{id="thm-minimum-deviation"}
定理（最小偏向角，minimum deviation）：顶角为$\alpha$、:term[折射率]{id="physics.optics.refractive-index"}为$n$的棱镜放在空气里，${n>1}$，${n\sin\frac\alpha2<1}$。光对称地穿过棱镜，即${\theta_1=\theta_2}$、${\theta_1'=\theta_2'=\frac\alpha2}$时，偏向角最小，最小偏向角$\delta_{\min}$满足${n=\frac{\sin\frac{\alpha+\delta_{\min}}2}{\sin\frac\alpha2}}$。

:::proof
**证明思路**：设偏向角在入射角为$\theta_1$时取最小值，出射角为$\theta_2$。由:term[光路可逆]{id="physics.optics.reversibility"}（principle of reversibility），让光从出射的方向反着射回去，它沿原路走。这时入射角是$\theta_2$，偏向角不变，还是那个最小值。

使偏向角最小的入射角只有一个（第 5 题用求导证明），所以${\theta_2=\theta_1}$，${\theta_1'=\theta_2'=\frac\alpha2}$。代入${\delta=\theta_1+\theta_2-\alpha}$，得${\theta_1=\frac{\alpha+\delta_{\min}}2}$。再用${\sin\theta_1=n\sin\frac\alpha2}$，就是要证的式子。
:::

读法：量出两个角度，顶角和最小偏向角，就算得出折射率。

边界情况：${n\sin\frac\alpha2>1}$时，不管从哪个角度射来，光都不能只折射两次就穿过去。顶角$90^\circ$、折射率$1.5$的棱镜就是这样。

在最小偏向角附近，入射角稍有变化，偏向角几乎不变。射出光线的方向最稳定，读数也最准。所以在光谱仪上测棱镜的折射率，常用的办法是转动棱镜，找到偏向角最小的位置，量出$\alpha$和$\delta_{\min}$，再算出$n$。

1814 年前后，夫琅禾费（Joseph von Fraunhofer）为望远镜研制玻璃。他用太阳光谱里的暗线当作固定的波长标记，逐条测出玻璃在光谱各处的折射率。

### 色散

1672 年，牛顿（Isaac Newton）发表论文，讲他让阳光穿过棱镜，在墙上展开成一条彩带。他断定，白光本来就是各种颜色的光混在一起的，棱镜对它们的偏折不同，把它们分开了。他还用第二块棱镜检验了这个说法（第 8 题）。

::anchor{id="def-dispersion"}
介质的:term[折射率]{id="physics.optics.refractive-index"}随光的波长变化的现象，叫作:term[色散]{id="physics.optics.dispersion"}（dispersion）。

读法：同一块玻璃，对不同颜色的光，折射率不一样。

为什么这样定义：棱镜分开颜色，靠的就是不同波长的光折射率不同，偏向角也就不同。玻璃、水在可见光范围里，波长越短折射率越大，所以紫光偏折得最多，红光最少。这叫正常色散（normal dispersion）。折射率为什么随波长变，要用光和物质里电子的相互作用来解释（见[介质的色散](lesson:physics.electromagnetism.dispersion)）。

边界情况：真空里各种颜色的光速都是$c$，没有色散。在物质强烈吸收的那几种颜色附近，折射率反而随波长增大而增大。

描述玻璃的色散，常用三条谱线：

- C 线，氢的红线，$656.3\,\mathrm{nm}$。
- d 线，氦的黄线，$587.6\,\mathrm{nm}$。
- F 线，氢的蓝线，$486.1\,\mathrm{nm}$。

玻璃对它们的折射率记作$n_{\mathrm C}$、$n_{\mathrm d}$、$n_{\mathrm F}$。$n_{\mathrm d}$当作玻璃「的」折射率，${n_{\mathrm F}-n_{\mathrm C}}$表示色散的大小。

现在可以回答开头的问题了。窗玻璃也有色散，各种颜色的光在玻璃里走的方向并不一样。可是它的两个面平行，不管折射率是多少，每种颜色射出来，都和射进去时一个方向，只差一点侧移。

阳光以$45^\circ$射进$5\,\mathrm{mm}$厚的窗玻璃，红光和蓝光的侧移只差约$0.01\,\mathrm{mm}$。各种颜色仍叠在一起，看上去还是白的。棱镜的两个面不平行，偏向角随折射率变，各种颜色就朝不同的方向射出。离棱镜越远，它们分得越开。

::anchor{id="def-abbe-number"}
${V=\frac{n_{\mathrm d}-1}{n_{\mathrm F}-n_{\mathrm C}}}$叫作玻璃的:term[阿贝数]{id="physics.optics.abbe-number"}（Abbe number）。

读法：$V$越大，把光偏折同样多时，颜色分得越少。

为什么这样定义：:term[薄棱镜]{id="physics.optics.thin-prism"}对 d 线的偏向角约是$(n_{\mathrm d}-1)\alpha$，红光和蓝光的偏向角之差约是$(n_{\mathrm F}-n_{\mathrm C})\alpha$。后者和前者之比，正是$\frac1V$。

边界情况：没有色散的介质${n_{\mathrm F}=n_{\mathrm C}}$，分母是零。这时说$V$是无穷大。

::anchor{id="def-crown-flint"}
阿贝数大、色散小的光学玻璃叫作:term[冕牌玻璃]{id="physics.optics.crown-glass"}（crown glass），阿贝数小、色散大的叫作:term[火石玻璃]{id="physics.optics.flint-glass"}（flint glass）。

肖特（SCHOTT）公司的两种常用玻璃，可以拿来比一比：

- 冕牌玻璃 N-BK7：${n_{\mathrm d}=1.51680}$，${n_{\mathrm F}-n_{\mathrm C}=0.008054}$，${V\approx64.2}$。
- 火石玻璃 N-F2：${n_{\mathrm d}\approx1.620}$，${n_{\mathrm F}-n_{\mathrm C}\approx0.0170}$，${V\approx36.4}$。

为什么这样定义：透镜要让不同颜色的光会聚到同一点，常用的办法是把两种色散不同的玻璃组合起来（见[像差](lesson:physics.optics.aberrations)）。所以光学玻璃按色散的大小分成这两大类，设计时常从两类里各挑一种。

边界情况：两类之间没有物理上的分界，划在哪里是约定。常用的约定看$n_{\mathrm d}$。它大于$1.60$的玻璃，以阿贝数$50$为界。小于$1.60$的，以$55$为界。

## 几何图像

![顶角为 α 的三棱镜：白光从左侧面射入，入射角 θ₁，向底边偏折；紫光偏折得多、红光偏折得少，从右侧面射出时分开。红光射出后反向延长，和入射光线的延长线相交，夹角 δ 是红光的偏向角](prism.svg)

图里白光以中间颜色的最小偏向角射入。红光、紫光在棱镜里就已分开，射出时分得更开。标出的$\delta$是红光的偏向角。

为了看清，:term[色散]{id="physics.optics.dispersion"}画得夸大了，红光按${n=1.50}$、紫光按${n=1.56}$画。真实的 N-BK7 玻璃，两者只差不到$0.02$。

:::anim{component="function-plot"}
range: { x: [0, 90], y: [0, 70] }
functions:
  - expr: "x + asin(1.52238*sin(a*pi/180 - asin(sin(x*pi/180)/1.52238)))*180/pi - a"
    label: |
      F 线（蓝光），$n=1.52238$
  - expr: "x + asin(1.51432*sin(a*pi/180 - asin(sin(x*pi/180)/1.51432)))*180/pi - a"
    label: |
      C 线（红光），$n=1.51432$
points:
  - x: "asin(1.5168*sin(a*pi/360))*180/pi"
    y: "2*asin(1.5168*sin(a*pi/360))*180/pi - a"
sliders:
  - name: a
    min: 20
    max: 70
    step: 1
    default: 60
    label: |
      顶角$\alpha$（度）
:::

横轴是入射角$\theta_1$（图上写作 x），纵轴是偏向角$\delta$（图上写作 y），都以度为单位，棱镜是 N-BK7 玻璃。

两条曲线都先降后升，最低点就是最小偏向角。图上的点画的是 d 线的。蓝光的曲线比红光的高，高出来的就是棱镜把两种颜色分开的角度。顶角调大，最小偏向角变大，两条曲线也分得更开。

顶角超过约$41^\circ$时，曲线不从$0$开始。入射角太小，光在第二个面上发生:term[全反射]{id="physics.optics.total-internal-reflection"}（total internal reflection），射不出来。

## 例题

### 例 1　望远镜转多少度

光谱仪上放着一块顶角$60^\circ$的 N-BK7 棱镜，用氦灯照它。把棱镜转到最小偏向角的位置，要在射出的光里找到黄色的 d 线，望远镜得从正对入射光的方向转过多少度？这时的入射角是多少？对 d 线，${n_{\mathrm d}=1.51680}$。

**为什么想到这么做**：望远镜转过的角度就是偏向角。偏向角最小时，光对称地穿过棱镜，棱镜里的折射角都是$\frac\alpha2$。先由:term[折射定律]{id="physics.optics.law-of-refraction"}求入射角，再求偏向角。

**推导**：${\sin\theta_1=n\sin30^\circ=0.7584}$，所以${\theta_1\approx49.323^\circ}$。对称时${\theta_2=\theta_1}$，

$$
\delta_{\min}=2\times49.323^\circ-60^\circ\approx38.65^\circ .
$$

望远镜要转过约$38.65^\circ$，入射角约$49.32^\circ$。

同样可以算出另外两条谱线的最小偏向角。C 线约$38.43^\circ$，F 线约$39.14^\circ$，相差约$0.71^\circ$。光拐了将近$39^\circ$，红、蓝两色分开的还不到$1^\circ$。

### 例 2　眼镜片上的彩边

有的人看东西重影，这叫复视（diplopia）。矫正用的眼镜片带一点棱镜，把像挪开几度。设镜片是顶角$6.0^\circ$的:term[薄棱镜]{id="physics.optics.thin-prism"}，用 N-BK7 玻璃做成，光接近垂直地射入。求 d 线的偏向角，以及 F 线和 C 线的偏向角之差。

**为什么想到这么做**：顶角和入射角都小，用薄棱镜的近似${\delta\approx(n-1)\alpha}$。两种颜色的差，只来自:term[折射率]{id="physics.optics.refractive-index"}之差。

**推导**：d 线的偏向角是

$$
\delta_{\mathrm d}\approx(1.5168-1)\times6.0^\circ\approx3.10^\circ .
$$

F 线和 C 线的偏向角之差是

$$
\delta_{\mathrm F}-\delta_{\mathrm C}\approx(n_{\mathrm F}-n_{\mathrm C})\alpha=0.008054\times6.0^\circ\approx0.048^\circ\approx2.9' .
$$

两者之比约$\frac1{64}$，正是$\frac1V$。

像挪开了约$3^\circ$，颜色也跟着分开了约$3'$。眼睛大约能分辨$1'$，所以透过这样的镜片看黑白分明的边缘，会看到淡淡的彩边。同一种玻璃，把光偏折得越多，颜色也分得越开。

## 常见误区

- 「棱镜把白光染成了彩色。」颜色本来就在白光里，棱镜只是把不同颜色偏折得不一样。怎样用实验分清这两种说法，见第 8 题。
- 「紫光的偏向角比红光小。」玻璃对紫光的:term[折射率]{id="physics.optics.refractive-index"}比对红光大，紫光偏折得更多。
- 「偏向角最小时，光在棱镜里走的路最短。」光以同样的角度射入，越靠近顶角，在棱镜里走的路越短，偏向角却一点不变。偏向角最小的条件是对称，不是路短。
- 「折射率大的玻璃，:term[色散]{id="physics.optics.dispersion"}一定也大。」含镧的:term[冕牌玻璃]{id="physics.optics.crown-glass"} N-LAK9，$n_{\mathrm d}$约$1.691$，比 N-F2 大。它的${n_{\mathrm F}-n_{\mathrm C}}$却只有约$0.0126$，比 N-F2 小。偏折得多不多和颜色分得开不开，要分开描述。
