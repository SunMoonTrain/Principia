---
id: physics.general-relativity.schwarzschild-solution
title: |
  史瓦西解
goal: |
  会由球对称的真空推出史瓦西度规，求史瓦西半径、球面上光的红移，并写出沿测地线不变的能量和角动量。
prerequisites: [physics.general-relativity.einstein-field-equations, math.differential-geometry.lie-derivative, physics.newtonian-mechanics.angular-momentum]
minutes: 102
summary: |
  球对称星体外的真空只有一种时空，里面只有$M$一个数。
status: reviewed
---

## 这一节要回答的问题

设想今晚太阳忽然塌下去，成了半径不到$3$千米的一团。八分多钟以后，天黑了。

地球会不会被它吸进去？

要回答，先得知道太阳外面的时空到底是什么样子。还要知道，太阳在塌的时候，外面有什么在变。

## 讲解

### 先把未知的函数减少

太阳近似是一个球，四周几乎是真空。真空是说，那里没有物质，没有光，也没有电场和:term[磁场]{id="physics.electromagnetism.magnetic-field"}（magnetic field）。这时能量-动量张量（stress-energy tensor）${T_{\mu\nu}=0}$。照[爱因斯坦场方程](lesson:physics.general-relativity.einstein-field-equations#def-vacuum-equations)那一节，:term[宇宙学常数]{id="physics.general-relativity.cosmological-constant"}（cosmological constant）又取零时，要解的是:term[真空场方程]{id="physics.general-relativity.vacuum-field-equations"}（vacuum field equations）${R_{\mu\nu}=0}$。

方程有十个。未知的:term[时空度规]{id="physics.general-relativity.spacetime-metric"}（spacetime metric），分量$g_{\mu\nu}$也是十个，直接解没有头绪。先用对称性，把未知的函数减到最少。

提三条要求。

- 球对称（spherically symmetric）：绕中心怎样转，时空都和原来一样。
- :term[静态]{id="physics.general-relativity.static-spacetime"}（static）：取得到静态坐标（static coordinates），并且转动不改变其中的:term[坐标时]{id="physics.general-relativity.coordinate-time"}（coordinate time）$t$。
- 从里往外，各层球面的大小一直在变，凭大小就分得清是哪一层。

一条一条地用。静态坐标里没有$\dd t$和空间坐标的交叉项，系数都不含$t$。剩下的是同一个$t$的空间，它由一层层球面组成。

在一层球面上标好$\theta$、$\varphi$。沿着和球面垂直的线走到别的层，规定$\theta$、$\varphi$不变。转动把垂线送成垂线，所以各层的角就此对齐，$\dd r$和$\dd\theta$、$\dd\varphi$的交叉项也没有了。

第三条让我们能用球面的大小当标签。取$r$是:term[面积半径]{id="physics.general-relativity.areal-radius"}（areal radius），照[它的定义](lesson:physics.general-relativity.spacetime-metric#def-areal-radius)，角的部分就是${r^2(\dd\theta^2+\sin^2\theta\,\dd\varphi^2)}$。同一层上各点地位相同，所以余下的两个系数只能随$r$变：

$$
\dd s^2=A(r)\,c^2\,\dd t^2-B(r)\,\dd r^2-r^2(\dd\theta^2+\sin^2\theta\,\dd\varphi^2),\qquad A>0,\quad B>0 .
$$

十个未知的函数，只剩下两个。

$t$和$r$都是标签。静止的钟读的是$\sqrt A\,\dd t$，静止的尺沿半径量到的是$\sqrt B\,\dd r$。只有绕着球面铺尺子，$2\pi r$才直接是量到的长度。

### 算里奇张量

要算里奇张量（Ricci tensor），先要克里斯托费尔符号（Christoffel symbols）。[测地线方程和$L$的欧拉-拉格朗日方程组是同一组条件](lesson:math.differential-geometry.geodesics-on-manifolds#thm-energy-variation)，所以写出$L$就能读出它们。点表示对参数求导，${x^0=ct}$，

$$
L=\tfrac12\bigl(A\,(\dot x^0)^2-B\,\dot r^2-r^2\,\dot\theta^2-r^2\sin^2\theta\;\dot\varphi^2\bigr) .
$$

拿$r$的方程做一次。撇号表示对$r$求导，整理以后是

$$
\ddot r+\frac{A'}{2B}(\dot x^0)^2+\frac{B'}{2B}\,\dot r^2-\frac rB\,\dot\theta^2-\frac{r\sin^2\theta}B\,\dot\varphi^2=0 .
$$

四个平方项前面的系数，就是上标为$r$的四个$\Gamma$。另外三个方程照做。两个下标不同的，系数要平分给对调的两个。不为零的全在这里：

$$
\begin{gathered}
\Gamma^0_{0r}=\frac{A'}{2A},\qquad \Gamma^r_{00}=\frac{A'}{2B},\qquad \Gamma^r_{rr}=\frac{B'}{2B},\\
\Gamma^r_{\theta\theta}=-\frac rB,\qquad \Gamma^r_{\varphi\varphi}=-\frac rB\sin^2\theta,\\
\Gamma^\theta_{r\theta}=\Gamma^\varphi_{r\varphi}=\frac1r,\qquad \Gamma^\theta_{\varphi\varphi}=-\sin\theta\cos\theta,\qquad \Gamma^\varphi_{\theta\varphi}=\cot\theta .
\end{gathered}
$$

代进[由$\Gamma$算里奇张量的式子](lesson:math.differential-geometry.ricci-curvature#thm-ricci-formula)，得到

$$
\begin{aligned}
R_{00}&=\frac{A''}{2B}-\frac{A'}{4B}\Bigl(\frac{A'}A+\frac{B'}B\Bigr)+\frac{A'}{rB},\\
R_{rr}&=-\frac{A''}{2A}+\frac{A'}{4A}\Bigl(\frac{A'}A+\frac{B'}B\Bigr)+\frac{B'}{rB},\\
R_{\theta\theta}&=1-\frac1B-\frac r{2B}\Bigl(\frac{A'}A-\frac{B'}B\Bigr),\\
R_{\varphi\varphi}&=\sin^2\theta\;R_{\theta\theta} .
\end{aligned}
$$

下标不同的分量都是零。计算不难，只是长，放在第 5 题。先用平直的时空核一遍：${A=B=1}$，四个式子都是零。

### 解出来

::anchor{id="thm-schwarzschild-metric"}
**定理（球对称、:term[静态]{id="physics.general-relativity.static-spacetime"}的真空）**　设一块时空的线元是${\dd s^2=A(r)\,c^2\,\dd t^2-B(r)\,\dd r^2-r^2(\dd\theta^2+\sin^2\theta\,\dd\varphi^2)}$，${A>0}$，${B>0}$，$r$从某个数一直取到无穷大，处处满足:term[真空场方程]{id="physics.general-relativity.vacuum-field-equations"}，并且$t$是极远处静止的钟的读数。则有一个常数$r_{\mathrm s}$，使${\dd s^2=\Bigl(1-\frac{r_{\mathrm s}}r\Bigr)c^2\,\dd t^2-\frac{\dd r^2}{1-\frac{r_{\mathrm s}}r}-r^2(\dd\theta^2+\sin^2\theta\,\dd\varphi^2)}$，${r>r_{\mathrm s}}$。这个:term[度规]{id="physics.general-relativity.spacetime-metric"}叫作:term[史瓦西度规]{id="physics.general-relativity.schwarzschild-metric"}（Schwarzschild metric），也叫史瓦西解（Schwarzschild solution）。

:::proof
**证明**：$R_{00}$和$R_{rr}$里，含$A''$和含括号的项只差一个倍数。所以取一个组合，把它们消掉：

$$
\frac BA\,R_{00}+R_{rr}=\frac1r\Bigl(\frac{A'}A+\frac{B'}B\Bigr)=\frac{(AB)'}{rAB} .
$$

左边是零，所以$AB$是常数，记作$K$，${K>0}$。

这时${\frac{B'}B=-\frac{A'}A}$，${\frac1B=\frac AK}$。代进$R_{\theta\theta}$：

$$
0=R_{\theta\theta}=1-\frac AK-\frac{rA'}K=1-\frac{(rA)'}K .
$$

所以${(rA)'=K}$，${rA=Kr+C}$，$C$是常数。写成${C=-Kr_{\mathrm s}}$，就是${A=K\bigl(1-\frac{r_{\mathrm s}}r\bigr)}$。

${r\to\infty}$时${A\to K}$。静止的钟读数是$\sqrt A\,\dd t$，而$t$就是极远处静止的钟的读数，所以${K=1}$。于是${B=\frac1A}$，${A>0}$就是${r>r_{\mathrm s}}$。

还要核一遍，剩下的方程也成立。${AB=1}$时，

$$
R_{00}=\frac A{2r}\,(rA)''=0,\qquad R_{rr}=-\frac BA\,R_{00}=0 .
$$

$R_{\varphi\varphi}$是$R_{\theta\theta}$的倍数，也是零。
:::

读法：球形的星静止不动，外面又是真空，那里的时空就全由一个长度$r_{\mathrm s}$定下。星是什么做的，里面怎样分布，外面都看不出来。

有三处值得留意。

- 没有要求远处平直，它是算出来的。越往远处，$A$、$B$都越接近$1$。
- 如果$r$只取到有限远，得到的是${A=K\bigl(1-\frac{r_{\mathrm s}}r\bigr)}$。把$\sqrt K\,t$改叫$t$，式子就和定理的一样，只是这个$t$不再是哪只远处的钟的读数。
- $r_{\mathrm s}$是正是负，是不是零，方程管不着。${r_{\mathrm s}=0}$就是平直的时空。

空间的一半，另有一条路可以核。[爱因斯坦场方程](lesson:physics.general-relativity.einstein-field-equations)第 6 题把静态的空间写成${\frac{\dd r^2}f+r^2(\dd\theta^2+\sin^2\theta\,\dd\varphi^2)}$，算过三张坐标平面的截面曲率（sectional curvature）。含竖直方向的两张都是$-\frac{f'}{2r}$，水平的一张是$\frac{1-f}{r^2}$。代进${f=1-\frac{r_{\mathrm s}}r}$，依次是

$$
-\frac{r_{\mathrm s}}{2r^3},\qquad -\frac{r_{\mathrm s}}{2r^3},\qquad \frac{r_{\mathrm s}}{r^3} .
$$

三个加起来是零，[静态的真空里正应如此](lesson:physics.general-relativity.einstein-field-equations#thm-space-curvature)。[里奇张量与标量曲率](lesson:math.differential-geometry.ricci-curvature)第 1 题说，贴近地面处三张平面各弯$-q$、$-q$、$2q$。那三个数就是从这里来的，${q=\frac{r_{\mathrm s}}{2r^3}}$，$r$取地球的半径。

这个解来得很快。1915 年 11 月底，爱因斯坦（Albert Einstein）刚把:term[场方程]{id="physics.general-relativity.einstein-field-equations"}（field equations）定下来。他自己算水星的轨道，用的还是近似。

不到一个月，史瓦西（Karl Schwarzschild）就从俄国前线的炮兵部队寄来了准确的解。论文 1916 年刊出，他在当年 5 月病逝。他用的坐标和今天的不同，现在的写法出自同一年德罗斯特（Johannes Droste）的论文。

### 那个常数就是质量

$r_{\mathrm s}$由什么定？到很远处去看，那里场弱，慢的东西照牛顿引力走。

把这套坐标的空间部分当作球坐标，换成直角坐标，再写${g_{\mu\nu}=\eta_{\mu\nu}+h_{\mu\nu}}$。这时各个$h_{\mu\nu}$都只有$\frac{r_{\mathrm s}}r$那么大，或者更小，变化率也差不多。所以[$g_{00}$和引力势](lesson:physics.general-relativity.newtonian-limit#thm-g00-potential)那条定理的条件满足，${g_{00}\approx1+\frac{2\Phi}{c^2}}$，$\Phi$是:term[引力势]{id="physics.general-relativity.gravitational-potential"}（gravitational potential）。

天体的质量是$M$时，${\Phi=-\frac{GM}r}$。两边一比，常数就定了。

::anchor{id="def-schwarzschild-radius"}
质量为$M$的天体，长度${r_{\mathrm s}=\frac{2GM}{c^2}}$叫作它的:term[史瓦西半径]{id="physics.general-relativity.schwarzschild-radius"}（Schwarzschild radius）。天体球对称，外面满足:term[真空场方程]{id="physics.general-relativity.vacuum-field-equations"}时，它就是外面的:term[史瓦西度规]{id="physics.general-relativity.schwarzschild-metric"}里的常数$r_{\mathrm s}$。$M$由极远处慢慢绕行的物体的轨道，照牛顿引力定出。

读法：把质量换算成长度。拿它和天体的半径比，就知道在天体表面，慢的东西照牛顿引力算准不准。比值远小于$1$，就差得很少。表面的重力有多大，却不能单看这个比值，还要知道半径。

为什么单给它起名：外面的时空里只有这一个长度。离得有多远，算不算近，都要和它比。

| 天体 | 质量 | $r_{\mathrm s}$ | 天体自己的半径 |
| --- | --- | --- | --- |
| 地球 | $5.97\times10^{24}$千克 | $8.87$毫米 | $6371$千米 |
| 太阳 | $1.99\times10^{30}$千克 | $2.95$千米 | $6.96\times10^5$千米 |
| 一颗:term[中子星]{id="physics.astrophysics.neutron-star"}（neutron star） | $1.4M_\odot$ | $4.14$千米 | 约$12$千米 |
| 银河系中心的:term[黑洞]{id="physics.general-relativity.black-hole"}（black hole） | $4.3\times10^6M_\odot$ | $0.085$天文单位 | |
| 星系 M87 中心的黑洞 | $6.5\times10^9M_\odot$ | $128$天文单位 | |

$M_\odot$是太阳的质量。M87 的那一个，$r_{\mathrm s}$是冥王星到太阳平均距离的三倍多。

牛顿力学里，逃逸速度（escape velocity）等于光速时的半径，写出来也是$\frac{2GM}{c^2}$，见[引力势能与逃逸速度](lesson:physics.newtonian-mechanics.gravitational-potential)第 6 题。那里的估计并不严格。式子为什么会一样，第 4 题里能看出来。

这个解管到哪里，要说清楚。

- 只管星体外面。太阳的$r_{\mathrm s}$深深埋在里面，那里有物质，时空是另一个样子。
- 只管${r>r_{\mathrm s}}$。${r=r_{\mathrm s}}$处$g_{00}$成了零，$g_{rr}$没有意义。是时空出了毛病，还是坐标用到了头，见[视界与黑洞](lesson:physics.general-relativity.black-holes)。

$M$到底包括些什么？往星体里面看就知道。设星体静止，球对称，$\rho$是静止的人量到的能量密度（energy density）除以$c^2$。[爱因斯坦场方程](lesson:physics.general-relativity.einstein-field-equations)第 6 题得到，里面空间的那一项是

$$
f(r)=1-\frac{2G\,m(r)}{rc^2},\qquad m'(r)=4\pi r^2\rho,\qquad m(0)=0 .
$$

密度有限时$m(r)$连续，到了表面，正好和外面接上。所以${M=\int_0^R4\pi r^2\rho\,\dd r}$，$R$是星体的:term[面积半径]{id="physics.general-relativity.areal-radius"}。那道题的推导不要求弱场，这里也就不要求。

它看着像把密度乘体积加起来，其实不是。取很薄的一层，两面的$r$相差$\dd r$。用尺去量，它厚$\frac{\dd r}{\sqrt f}$，不止$\dd r$。照尺量的体积来加，得数就比$M$大。

中子星可以当作一样密的球来估，$1.4M_\odot$，半径$12$千米。这样加出来的，约是$M$的$1.13$倍。

差掉的一成多，是星体自己的引力束缚。要把它一层层拆散，搬到极远处，大致得另外给它这么多能量。从远处称，称到的是扣掉以后的$M$。

### 星体在动，外面照旧

开头的太阳不是:term[静态]{id="physics.general-relativity.static-spacetime"}的，它在往下塌。静态的假设能不能去掉？

::anchor{id="thm-birkhoff"}
**定理（:term[伯克霍夫定理]{id="physics.general-relativity.birkhoff-theorem"}，Birkhoff's theorem）**　设一片时空球对称，是真空，也就是没有物质，没有光，也没有电场和:term[磁场]{id="physics.electromagnetism.magnetic-field"}，${T_{\mu\nu}=0}$，并且${\Lambda=0}$。又设:term[面积半径]{id="physics.general-relativity.areal-radius"}$r$能当空间坐标，线元写成${\dd s^2=A(t,r)\,c^2\,\dd t^2-B(t,r)\,\dd r^2-r^2(\dd\theta^2+\sin^2\theta\,\dd\varphi^2)}$，${A>0}$，${B>0}$，$t$、$r$各取遍一个区间。则$B$不随$t$变，并且只要换一个:term[坐标时]{id="physics.general-relativity.coordinate-time"}，线元就成为${r>r_{\mathrm s}}$的:term[史瓦西度规]{id="physics.general-relativity.schwarzschild-metric"}，$r_{\mathrm s}$是常数。

读法：球对称的真空，只要$r$当得了空间坐标，自己就是静态的。静态不必当条件，它是结论。

为什么可以写成这个样子：两个角不动，每个事件处，$r$不变的方向有一条，和它垂直的方向也有一条。顺着垂直的方向连成曲线，每条曲线标上一个$t$，$\dd t\,\dd r$的交叉项就没有了。

这要求$r$能当空间坐标，也就是停在同一个$r$上走得比光慢。如果$r$当不了空间坐标，就到了${r\le r_{\mathrm s}}$的地方，那里不能说是静态的，见[视界与黑洞](lesson:physics.general-relativity.black-holes)。

:::proof
**证明思路**：$A$、$B$含有$t$时，里奇张量多出一个不为零的分量，

$$
R_{0r}=\frac1{crB}\,\pdv Bt .
$$

真空里它是零，所以$B$不含$t$。这时另外四个分量里，对$t$的偏导数正好全部消去，式子和静态时一样。

照上一条定理的算法，在每个$t$，${B=\frac1{1-r_{\mathrm s}/r}}$，${A=K(t)\bigl(1-\frac{r_{\mathrm s}}r\bigr)}$。既然$B$不随时间变，各个时刻的$r_{\mathrm s}$就是同一个数。

剩下的$K(t)$只是钟的刻度不匀。令${\dd\bar t=\sqrt{K(t)}\,\dd t}$，用$\bar t$作坐标时，$K$就没有了。完整的计算见第 6 题。
:::

伯克霍夫（George David Birkhoff）1923 年证了它。挪威的耶布森（Jørg Tofte Jebsen）1921 年已经发表过，很久没有人注意。

现在可以回答开头。设太阳不带电，塌的时候一直是球对称的，不往外抛东西。它原来的表面以外，始终是真空，始终是同一个史瓦西度规。塌之前和塌之后，连常数$r_{\mathrm s}$都没有变。

地球在$1.5$亿千米以外，走的是这个时空里的测地线（geodesic）。时空一点没有变，轨道也就一点不变。天黑了，也冷了，一年还是三百六十五天多。

真的太阳不会这样。它太轻，塌不成$3$千米，到老了也不会一夜之间塌下去。

条件都不能少。

- 要球对称。转得快、扁的星，外面不是史瓦西度规。太阳转得慢，差别极小。
- 要真空。星体发着光，外面就有光，定理只近似管用。太阳周围的光很稀，这里不计。
- 真空里也不能有电场、磁场。星体带着电，外面就有电场。电场有能量，那里的$T_{\mu\nu}$不是零，时空也就不是史瓦西度规。平常的天体几乎不带电，磁场的能量也很小，都可以不计。
- 真空不一定在星体外面。球壳里的空腔也合条件，那里会得到什么，见第 6 题。

### 钟慢多少，光红多少

::anchor{id="thm-schwarzschild-redshift"}
**定理（球形天体旁的红移）**　设时空是:term[史瓦西度规]{id="physics.general-relativity.schwarzschild-metric"}，$t$是极远处静止的钟的读数。光源静止在:term[面积半径]{id="physics.general-relativity.areal-radius"}${r>r_{\mathrm s}}$处，当地静止的钟量出它的频率是$f_0$。光在真空里传到极远处静止的接收器，一路都在${r>r_{\mathrm s}}$的地方，那里量出频率$f$。则${\frac f{f_0}=\sqrt{1-\frac{r_{\mathrm s}}r}}$，静止在$r$处的钟，读数$\tau$也满足${\dv\tau t=\sqrt{1-\frac{r_{\mathrm s}}r}}$。

:::proof
**证明**：把${g_{00}=1-\frac{r_{\mathrm s}}r}$代进[静态时空里的频移](lesson:physics.general-relativity.newtonian-limit#thm-static-redshift)，接收处${g_{00}=1}$。钟的一句，就是静止的钟${\dd\tau=\sqrt{g_{00}}\,\dd t}$。
:::

读法：越靠近$r_{\mathrm s}$，钟走得越慢，发出的光到远处就越红。这不是弱场的近似。

场弱时把根号展开，${\frac f{f_0}\approx1-\frac{r_{\mathrm s}}{2r}=1-\frac{GM}{rc^2}}$，回到:term[引力红移]{id="physics.general-relativity.gravitational-redshift"}（gravitational redshift）那一节的式子。

边界情况：

- 接收器在有限远的$r_{\text{收}}$处，根号里要再除以$1-\frac{r_{\mathrm s}}{r_{\text{收}}}$。
- 光源在动，要先换成当地静止的人量到的频率，再用这条定理。
- $r$越接近$r_{\mathrm s}$，比值越接近零。静止的星体半径能不能这样小，另有限制，见第 7 题。

### 两层球面隔着多远

沿半径铺尺子，量到的是:term[固有距离]{id="physics.general-relativity.proper-distance"}（proper distance）。在${r>r_{\mathrm s}}$的地方，照[它的定义](lesson:physics.general-relativity.spacetime-metric#def-proper-distance)，

$$
\ell_{\text{固}}=\int_{r_1}^{r_2}\frac{\dd r}{\sqrt{1-\frac{r_{\mathrm s}}r}}>r_2-r_1 .
$$

两层球面，周长相差$2\pi$千米，沿半径却隔着不止$1$千米。

能不能把这样的空间画出来？取一个时刻，只看过中心的一片，也就是赤道面${\theta=\frac\pi2}$。它是一张曲面，线元是${\frac{\dd r^2}{1-r_{\mathrm s}/r}+r^2\,\dd\varphi^2}$。

在平常的三维空间里，找一张绕竖直轴转成的面${z=z(r)}$，使它的长度和这张面处处一样。转成的面上，沿半径方向的一小段满足

$$
\dd\ell_{\text{固}}^2=\Bigl[1+\Bigl(\dv zr\Bigr)^2\Bigr]\dd r^2 .
$$

令方括号等于$\frac1{1-r_{\mathrm s}/r}$，就得${\Bigl(\dv zr\Bigr)^2=\frac{r_{\mathrm s}}{r-r_{\mathrm s}}}$。积分一次，

$$
z^2=4r_{\mathrm s}(r-r_{\mathrm s}) .
$$

它像一只往上张开的喇叭。弗拉姆（Ludwig Flamm）1916 年就讲到了它。

这张图只画了一个时刻，又只画了空间的一片。真实的是贴着面量出的长度。竖直的方向是画图借来的，那里没有东西，往下也不表示引力往下拉。科学馆里的橡皮膜和它像不像，见第 8 题。

### 一路不变的能量和角动量

行星、光、扔出去的石头，走的都是测地线。直接解测地线方程很麻烦。[牛顿极限](lesson:physics.general-relativity.newtonian-limit)那一节用过一个省事的办法：:term[度规]{id="physics.general-relativity.spacetime-metric"}里没有$t$，沿路就有一个量不变。

现在的度规，全部分量里既没有$t$，也没有$\varphi$。所以有两个。

::anchor{id="thm-schwarzschild-conserved"}
**定理（沿路不变的两个量）**　在:term[史瓦西度规]{id="physics.general-relativity.schwarzschild-metric"}${r>r_{\mathrm s}}$的真空里，设物体合乎:term[测地线假设]{id="physics.general-relativity.geodesic-principle"}（geodesic principle）的条件，自由下落，$\tau$是它的固有时（proper time）。则${\mathcal E=\Bigl(1-\frac{r_{\mathrm s}}r\Bigr)\dv t\tau}$和${\ell=r^2\sin^2\theta\,\dv\varphi\tau}$沿路不变。光也一样，只是把$\tau$换成使${P^\mu=\dv{x^\mu}\lambda}$的仿射参数（affine parameter）$\lambda$，$P^\mu$是光的四维动量（four-momentum）。

:::proof
**证明**：度规的全部分量都不含$t$和$\varphi$。所以这两个坐标的坐标场[都是基灵向量场](lesson:math.differential-geometry.lie-derivative#thm-killing-coordinate)（Killing vector field）。物体按固有时走的是测地线，见[类时测地线](lesson:physics.general-relativity.geodesic-equation#thm-timelike-geodesic)。

由[基灵向量场给出的不变量](lesson:math.differential-geometry.lie-derivative#thm-killing-conserved)，$g_{0\nu}\dv{x^\nu}\tau$和$g_{\varphi\nu}\dv{x^\nu}\tau$沿路不变。度规没有交叉项，所以它们就是$c\,\mathcal E$和$-\ell$。

那条定理对长度是零的测地线也成立。光照$\lambda$走的正是[这样的测地线](lesson:physics.general-relativity.geodesic-equation#thm-light-geodesic)，算法一字不改。
:::

读法：时空不随时间变，就有一个「能量」不变。绕着轴转一转，时空也不变，就有一个「角动量」不变。

先看$\mathcal E$是什么。静止在$r$处的人，四维速度（four-velocity）只有${W^0=\frac c{\sqrt{1-r_{\mathrm s}/r}}}$。质量为$m$的物体经过他身边，[他量到的能量](lesson:physics.general-relativity.geodesic-equation#thm-measured-energy)是

$$
E=m\,g_{00}\,\dv{x^0}\tau\,W^0=\frac{mc^2\,\mathcal E}{\sqrt{1-\frac{r_{\mathrm s}}r}} .
$$

极远处分母是$1$。所以$mc^2\mathcal E$就是物体在极远处时，那里静止的人量到的能量。物体到不了极远处时，$\mathcal E$照样算得出来。例如绕太阳转的行星，它比$1$略小。

再看近处。物体往里落，沿途静止的人量到的$E$一个比一个大，$\mathcal E$却不变。多出的动能，全在分母里。

这里有三样东西，不要混。[弯曲时空中的能量-动量张量](lesson:physics.general-relativity.stress-energy-curved)例 1 拿落下的石头分过一次。

- 动能，由当地静止的人去量。
- 坐标分量${U^0=\dv{x^0}\tau}$。它一路在增加，弱场里乘上$mc$，增量是动能的两倍，不能当动能读。
- $g_{00}U^0$，也就是$c\,\mathcal E$。守恒的是它。

场弱、物体慢时，${E\approx mc^2+\frac12mv^2}$，$v$是静止的人量到的速率。乘上${\sqrt{1-r_{\mathrm s}/r}\approx1-\frac{GM}{rc^2}}$，只留最低的一阶，

$$
mc^2\,\mathcal E\approx mc^2+\tfrac12mv^2-\frac{GMm}r .
$$

除去:term[静能]{id="physics.special-relativity.rest-energy"}（rest energy），正是牛顿力学的机械能（mechanical energy）。

$\ell$更容易认。场弱、物体慢时，固有时和$t$几乎一样，$m\ell$就是${mr^2\sin^2\theta\,\dv\varphi t}$。这是[角动量](lesson:physics.newtonian-mechanics.angular-momentum#def-angular-momentum)（angular momentum）$\vb r\times m\vb v$沿${\theta=0}$那根轴的分量。

所以$\ell$是每千克的角动量。场强时，就拿这个不变的量当角动量。

光没有固有时。$c^2\mathcal E$换成光在极远处的能量，$\ell$换成光自己的角动量，不再除以质量。红移的式子也可以从这里来：静止的人量到的能量是不变量除以$\sqrt{1-\frac{r_{\mathrm s}}r}$，频率跟着能量走。

绕别的轴转，时空也不变，应当还有不变的量。它们管的是轨道在哪个平面里。

::anchor{id="thm-orbit-plane"}
**定理（轨道在一个平面里）**　在史瓦西度规${r>r_{\mathrm s}}$的真空里，设物体合乎测地线假设的条件，自由下落，则它的整条路都在一张过中心的平面里。沿测地线走的光也一样。转动坐标，总可以使这张平面是${\theta=\frac\pi2}$。

:::proof
**证明**：取路上的一个事件。由球对称，转动坐标，使那里${\theta=\frac\pi2}$。再绕过那一点的半径转，使速度没有$\theta$方向的分量，即${\dot\theta=0}$。

由$L$写出$\theta$的方程：

$$
\ddot\theta+\frac2r\,\dot r\,\dot\theta-\sin\theta\cos\theta\,\dot\varphi^2=0 .
$$

${\theta=\frac\pi2}$满足它。配上另外三个方程在赤道面里的解，就是一条初值相同的测地线。[初值相同的测地线只有一条](lesson:math.differential-geometry.geodesics-on-manifolds#thm-geodesic-ivp)，所以物体走的就是它。
:::

以后都取${\theta=\frac\pi2}$，于是${\ell=r^2\,\dv\varphi\tau}$。沿半径直落的，过这条半径的平面都可以，${\ell=0}$。

到这里，未知的只剩$r$怎样变。$t$和$\varphi$的快慢，已经由两个不变的量定下。

物体的四维速度，长度是$c$。光的$P^\mu$，长度是零。这又给出一条式子，怎样由它求出轨道，见[史瓦西时空中的轨道](lesson:physics.general-relativity.schwarzschild-orbits)。

边界情况：

- 要自由下落。飞船开着发动机，$\mathcal E$、$\ell$一般就在变。
- 光的$\lambda$换成它的常数倍，两个量一起乘上一个常数，比值不变。

## 几何图像

![左右两幅图。左图标着「赤道面的空间」：一张往上张开的喇叭形曲面，用一圈圈椭圆表示，最里面一圈以内是涂浅灰的圆底，标着「星体里面」，图下写着「每一圈的周长都是 2πr」。右图标着「竖着切开，只看右边一半」：左边一条竖直虚线是转轴，下面是标着 r 的横轴，刻度有 1、3、5 个史瓦西半径。曲线从转轴处水平出发，粗的灰色一段标着「星体里面」，到标着「星体表面」的圆点为止，再往右上方越来越平缓地升高。从 3 到 5 个史瓦西半径的一段是强调色的粗线，标着「尺量 2.32 倍史瓦西半径」，它下面的水平虚线标着「r 相差 2 倍史瓦西半径」。从星体表面往下还有一条虚线，弯向 1 个史瓦西半径处，变成竖直，标着「没有星体时，一直收到史瓦西半径」。](funnel.svg)

设一颗密度均匀的星，:term[面积半径]{id="physics.general-relativity.areal-radius"}是$2.5r_{\mathrm s}$。喇叭面只画到星体表面。里面接的是球面的一块，那是星体里面的解，不是:term[史瓦西度规]{id="physics.general-relativity.schwarzschild-metric"}。

右图里两个方向的比例一样，所以强调色的线有多长，尺就量出多长。左图是斜着看的，竖直方向还放大了一些，长度不能直接量。

## 例题

### 例 1　那颗中子星的谱线

[引力红移](lesson:physics.general-relativity.gravitational-redshift)第 8 题估过一颗:term[中子星]{id="physics.astrophysics.neutron-star"}：质量$2.8\times10^{30}$千克，半径$12$千米。那里说，一阶的式子只能估个大概。现在算准。

常数照那里，${G=6.67\times10^{-11}\,\mathrm{N\,m^2/kg^2}}$，${c=3.00\times10^8\,\mathrm{m/s}}$。星不转动，半径当作:term[面积半径]{id="physics.general-relativity.areal-radius"}。

(1) 表面发出的光，到极远处频率低了百分之几？

(2) 一阶的式子差多少，差在哪里？

(3) 表面的钟走过一年，远处过了多久？

**为什么想到这么做**：星是球形的，外面是真空，所以外面的时空只看$r_{\mathrm s}$。求出它，和半径一比，三问都有了。

**推导**：(1) :term[史瓦西半径]{id="physics.general-relativity.schwarzschild-radius"}是

$$
r_{\mathrm s}=\frac{2\times6.67\times10^{-11}\times2.8\times10^{30}}{(3.00\times10^8)^2}\,\mathrm m\approx4.15\,\mathrm{km},\qquad
\frac{r_{\mathrm s}}r\approx0.346 .
$$

所以

$$
\frac f{f_0}=\sqrt{1-0.346}\approx0.809 ,
$$

频率低了$19.1\%$。

(2) 一阶的式子给${\frac{r_{\mathrm s}}{2r}\approx0.173}$，低$17.3\%$，少算了将近一成。根号再展开一项，

$$
1-\sqrt{1-u}=\frac u2+\frac{u^2}8+\cdots,\qquad u=\frac{r_{\mathrm s}}r .
$$

第二项是$0.015$，补上它就到了$18.8\%$，差别大半在这里。

(3) ${\dv\tau t=0.809}$，所以远处过了${\frac1{0.809}\approx1.24}$年。

中子星表面的一切，在远处看来都慢了将近两成，不只是发光的原子。设想有人站得住，他看自己一切如常，倒是远处的天空走得快了。

### 例 2　只在外面，也知道空间弯了

1900 年，史瓦西还没有广义相对论可用，就问过一个问题：我们周围的空间一定是平的吗？他拿恒星的:term[视差]{id="physics.astrophysics.parallax"}（parallax）去量，只能说，要是弯，也弯得极轻。设想把他送到一颗$1.4M_\odot$的:term[中子星]{id="physics.astrophysics.neutron-star"}旁边。

绕着星有两圈环形的脚手架，都不转动。用尺铺过去，里圈的周长是${2\pi\times12}$千米，贴着星面，外圈是${2\pi\times24}$千米。取${\frac{GM_\odot}{c^2}=1.477}$千米。

(1) 沿半径用尺量，两圈相隔多远？

(2) 他不知道星的质量，也进不去星体里面。只凭三段尺长，他能知道什么？

(3) 在地球旁边试一次。从地面铺尺子，一直铺到月球那么远，$38.4$万千米，比$r$之差多出多少？不计月球的引力，也不计地球的自转。

**为什么想到这么做**：周长除以$2\pi$就是$r$。沿半径量的是另一样东西，要积分。空间要是平的，两者应当一致，所以拿它们相减。

**推导**：(1) ${r_{\mathrm s}=2\times1.4\times1.477\approx4.136}$千米。${\frac1{\sqrt{1-r_{\mathrm s}/r}}}$的一个原函数是

$$
F(r)=\sqrt{r(r-r_{\mathrm s})}+r_{\mathrm s}\,\mathrm{artanh}\sqrt{1-\frac{r_{\mathrm s}}r} ,
$$

$\mathrm{artanh}$是双曲正切$\tanh$（hyperbolic tangent）的反函数。对$F$求导就能验证。代进两头，${F(24)-F(12)\approx13.8}$千米。

(2) 平的空间里，周长是$2\pi\times12$和$2\pi\times24$的两个同心圆，正好相隔$12$千米。他量到$13.8$千米，所以空间在这里是弯的。他没有看过星体里面，也没有画出中心在哪里。

把今天的:term[史瓦西度规]{id="physics.general-relativity.schwarzschild-metric"}也交给他，还能知道更多。$r$的两头定了，$r_{\mathrm s}$越大，积分就越大。所以$13.8$千米只对应一个$r_{\mathrm s}$，也就对应一个质量。他用尺子称出了这颗星。

(3) 地球的$\frac{r_{\mathrm s}}r$很小，${\frac1{\sqrt{1-r_{\mathrm s}/r}}\approx1+\frac{r_{\mathrm s}}{2r}}$，丢掉的只有它的平方那么大。多出的是

$$
\frac{r_{\mathrm s}}2\ln\frac{r_2}{r_1}=4.435\ \text{毫米}\times\ln\frac{384400}{6371}\approx18.2\ \text{毫米} .
$$

中子星旁边，$12$千米里多出近两千米，尺一铺就看得出来。地球旁边，三十八万千米里才多出不到两厘米，史瓦西在 1900 年当然量不到。

## 常见误区

- 「太阳变成:term[黑洞]{id="physics.general-relativity.black-hole"}，引力就变强了。」同一个$r$处，$\frac{r_{\mathrm s}}r$一点没有变。变的是可以走得更近。

  从前走到$69.6$万千米就碰上太阳表面，再往里，头顶上的那些层不再往下拉。塌了以后，走到哪里，全部的质量都还在脚下，离中心越近引力就越强。
- 「$M$就是组成星体的原子，一个个称好加起来。」把原子拆开，摆到极远处，加起来比$M$大。它们聚成星的时候放出过能量，那份能量带着质量走掉了。单算引力束缚的这一份，太阳只有百万分之几，:term[中子星]{id="physics.astrophysics.neutron-star"}却有一成上下。
- 「:term[引力场]{id="physics.general-relativity.gravitational-field"}（gravitational field）里的尺子会缩短，所以沿半径量出来才更长。」尺没有变。拿尺去量当地的原子，或者用当地的钟量光走过一把尺的时间，结果和远处一样。是两层球面之间，本来就放得下更多的尺。
