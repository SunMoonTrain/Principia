---
id: physics.quantum-field-theory.anomalous-moment
title: |
  反常磁矩
goal: |
  会算出电子磁矩的第一级修正，说明高阶怎样排、实验怎样对，并讲清 μ 子那场二十年的争论现在到了哪里。
prerequisites: [physics.quantum-field-theory.vacuum-polarization]
minutes: 105
summary: |
  电子放出光子再收回，磁矩就大一点，多出的比例约是$\frac\alpha{2\pi}$。
status: reviewed
---

## 这一节要回答的问题

施温格（Julian Schwinger）葬在美国剑桥的奥本山公墓。他一生做过许多事，墓碑上刻的式子只有短短一个：$\frac\alpha{2\pi}$。

它回答的是一个零头。狄拉克（Paul Dirac）的方程说，电子的$g$是 2。量出来是 2.0023。多出来的千分之一，是从哪里来的？

$\alpha$是电荷的平方，说的是电子和光碰得多勤。身边一束光也没有的电子，磁矩里怎么会有它？

## 讲解

### 先把零头单独量出来

用:term[自然单位]{id="physics.quantum-field-theory.natural-units"}（natural units），${\varepsilon_0=1}$。$e$是正的，电子的电荷是$-e$，精细结构常数（fine-structure constant）是${\alpha=\frac{e^2}{4\pi}}$。

::anchor{id="def-anomalous-magnetic-moment"}
自旋$\frac12$的粒子，电荷是$q$（不为 0），质量是$m$，自旋带来的磁矩是${g\,\frac q{2m}\hat{\vb S}}$。:term[狄拉克方程]{id="physics.quantum-field-theory.dirac-equation"}（Dirac equation）给出${g=2}$。多出的比例${a=\frac{g-2}2}$，叫作它的:term[反常磁矩]{id="physics.quantum-field-theory.anomalous-magnetic-moment"}（anomalous magnetic moment）。

读法：$a$是 0.001，磁矩就比方程说的大千分之一。

为什么单独拿出来：那个 2 [已经有了来历](lesson:physics.quantum-field-theory.dirac-equation#thm-dirac-moment)。剩下的$a$，才说得出电子周围还发生着什么。

边界情况：质子的$a$是 1.79，比 1 还大。它是一团:term[夸克]{id="physics.quantum-field-theory.quark"}（quark），不能当作一个点，这一节的算法管不到它。它的名字，和量子化带来的:term[反常]{id="physics.quantum-field-theory.anomaly"}（anomaly）、反常色散（anomalous dispersion）、:term[反常塞曼效应]{id="physics.quantum-mechanics.zeeman-effect"}（anomalous Zeeman effect）都无关。

1947 年底，哥伦比亚大学的库施（Polykarp Kusch）和弗利（Henry Foley）比较镓原子两个能级的磁性，看见了电子自己的零头。第二年他们又拿钠和铟来比，几组合起来是${a=0.00119\pm0.00005}$。

那时量的是整个$g$。零头只有它的千分之一，误差却全压在零头上。

有更好的办法。电子在磁场里转圈，自旋也绕着磁场转。[狄拉克方程那一节](lesson:physics.quantum-field-theory.dirac-equation)例 1 说过，$g$要是正好等于 2，两样就一样快。

真的$g$大一点，自旋就转得快一点。两个频率的差，除以转圈的频率，正好是$a$：

$$
\frac{f_{\text{自旋}}-f_{\text{转圈}}}{f_{\text{转圈}}}=\frac g2-1=a .
$$

让仪器直接去量这个差，2 就自动减掉了，误差也只落在零头上。

今天的做法，是把单独一个电子关在磁场和电场做成的阱里，一关就是几个月。冷下来以后，它只坐在能级梯子最低的几级上。让它往上跳一级，要一种频率。让它跳一级的同时翻个身，要的就是上面那个差。

加布里埃尔斯（Gerald Gabrielse）的小组 2023 年公布

$$
a=0.001\,159\,652\,180\,59(13) .
$$

括号里是末两位的误差。理论要追的就是这个数。

### 磁矩写在顶角的哪里

外磁场推电子一下，图上是一个点。进来的电子四维动量是$p$，出去的是$p'$，场给了${q=p'-p}$。从这里起，$q$只表示四维动量，不再表示电荷。

照[规则](lesson:physics.quantum-field-theory.qed-processes#thm-qed-rules)，这个点乘$ie\gamma^\mu$。两头接着旋量$\bar u(\vb p')$和$u(\vb p)$，头一个下面简写成$\bar u'$。

电子和自己的光子打交道以后，中间的$\gamma^\mu$会变成一大串矩阵，记作$\Gamma^\mu$。它再复杂，能变成的样子也不多。

::anchor{id="thm-vertex-form"}
**定理（顶角的样子）**　电子被外电磁场从$p$推到$p'$，${p^2=p'^2=m^2}$，${q=p'-p}$，相互作用左右对称，电流守恒。把连着外场的图全加起来，$\gamma^\mu$换成$\Gamma^\mu$，夹在$\bar u(\vb p')$和$u(\vb p)$之间，它总可以写成${\Gamma^\mu=\bigl[F_1(q^2)+F_2(q^2)\bigr]\gamma^\mu-F_2(q^2)\frac{(p+p')^\mu}{2m}}$。$e$取量到的电荷，则${F_1(0)=1}$，:term[反常磁矩]{id="physics.quantum-field-theory.anomalous-magnetic-moment"}是${a=F_2(0)}$，也就是${g=2+2F_2(0)}$。

:::proof
**证明**：先看样子。带着指标$\mu$的，只能是一个$\gamma^\mu$，或者某一个动量。

别的:term[伽马矩阵]{id="physics.quantum-field-theory.gamma-matrices"}（gamma matrices），有的两两配成一对，照后面第一步的办法收掉。其余的都和动量配成$\gamma\cdot p$、$\gamma\cdot p'$。把它们一步步挪到两头，碰上旋量，:term[狄拉克方程]{id="physics.quantum-field-theory.dirac-equation"}说${\gamma\cdot p\,u=mu}$，${\bar u'\,\gamma\cdot p'=m\bar u'}$，就变成了数。

相互作用左右对称，图里只有$\gamma$和动量，没有分得清左右的东西。乘来乘去，用对易的规矩化简，不会多出别的样子。

所以只剩三样：$\gamma^\mu$、$(p+p')^\mu$、$q^\mu$。前面的系数是数，只能看$q^2$，因为两个动量自己的平方都定死了，是$m^2$。

电流守恒要求乘上$q_\mu$得 0。前两样自己就是 0：

$$
\bar u'(\gamma\cdot p'-\gamma\cdot p)u=(m-m)\,\bar u'u=0,\qquad q\cdot(p+p')=p'^2-p^2=0 .
$$

第三样给出$q^2$，不是 0，它的系数就只好是 0。${q^2=0}$处，由连续得到。剩下两个系数，换个写法就是$F_1$、$F_2$。

再读磁矩。电子慢时，照[平面波的写法](lesson:physics.quantum-field-theory.dirac-equation#thm-dirac-plane-waves)，$u$的左右两份约是${\sqrt m\,(1\mp\frac{\boldsymbol\sigma\cdot\vb p}{2m})\,\xi}$。直接乘，只留动量的一次项，

$$
\bar u'\gamma^iu=\xi'^\dagger\bigl[(\boldsymbol\sigma\cdot\vb p')\sigma_i+\sigma_i(\boldsymbol\sigma\cdot\vb p)\bigr]\xi .
$$

泡利矩阵相乘，${\sigma_j\sigma_i=\delta_{ji}+i\sum_l\varepsilon_{jil}\sigma_l}$，所以

$$
\bar u'\gamma^iu=\xi'^\dagger\bigl[(\vb p+\vb p')_i-i(\vb q\times\boldsymbol\sigma)_i\bigr]\xi .
$$

头一项和自旋无关，是电子走动的电流。第二项呢？场是$\vb Ae^{i\vb q\cdot\vb x}$时，${\vb B=i\vb q\times\vb A}$。把第二项点乘$\vb A$，三个矢量换一次次序，多一个负号：

$$
-i(\vb q\times\boldsymbol\sigma)\cdot\vb A=i(\vb q\times\vb A)\cdot\boldsymbol\sigma=\boldsymbol\sigma\cdot\vb B .
$$

这就是小磁针。

所以小磁针有多大，由$\gamma^\mu$的系数${F_1+F_2}$定。$\frac{(p+p')^\mu}{2m}$那一样，在这一级里不带自旋。

电荷看${\mu=0}$、${q\to0}$。这时$\bar u\gamma^0u$和$\frac{(p+p')^0}{2m}\bar uu$都是$2m$。$F_2$抵消，只剩$F_1(0)$。电荷取量到的，它就是 1。

小磁针原来是 1 份，现在是${1+F_2(0)}$份，多出的正是$F_2(0)$。
:::

读法：$F_1$管电荷，$F_2$只管多出来的磁矩。光子不管怎样绕，最后只剩这两个数。

别的书常把$\Gamma^\mu$写成

$$
\gamma^\mu F_1+\frac{i\sigma^{\mu\nu}q_\nu}{2m}F_2,\qquad\sigma^{\mu\nu}=\frac i2(\gamma^\mu\gamma^\nu-\gamma^\nu\gamma^\mu) .
$$

两种写法是一回事，换来换去靠戈登恒等式（Gordon identity）：

$$
\bar u'\gamma^\mu u=\frac1{2m}\,\bar u'\bigl[(p+p')^\mu+i\sigma^{\mu\nu}q_\nu\bigr]u .
$$

它把电流拆成走动的一份和自旋的一份，上面慢电子的那一行就是它的样子。

边界情况：只有一个点时，$\Gamma^\mu$就是$\gamma^\mu$。这时${F_2=0}$，回到${g=2}$。

这条定理省下一大半力气。要$a$，不必管$\gamma^\mu$前面是什么，只要盯住$(p+p')^\mu$的系数。

### 一个光子跨过去

再往下算一阶，:term[费曼图]{id="physics.quantum-field-theory.feynman-diagram"}（Feynman diagram）上多一条光子线。放的地方有三种：

- 两头落在同一条外线上。它改质量，改外线的归一化。
- 外场的光子半路鼓出一个电子圈。它改电荷。
- 跨过外场的那个点，两头落在两条外线上。

前两种只给$\gamma^\mu$乘上一个数，$F_2$里没有它们。要算的是第三种。

![左边一条带箭头的线从左下进来，标着 p，到顶上一点，再往右下出去，标着 p 撇，一条竖的波浪线从上面落到这一点，标着 q。右边同样的折线，另有一条横的波浪线跨在两条边之间，标着 k，横线以上的两段边标着 p 减 k 和 p 撇减 k](vertex.svg)

电子先放出光子$k$，被磁场推一下，再把$k$收回来。中间这一段，它的动量是${r=p-k}$，推过以后是${r'=p'-k}$。

照规则写，三个点、两条电子线、一条光子线。约掉公共的$ie$，剩下

$$
\delta\Gamma^\mu=-ie^2\int\frac{\dd^4k}{(2\pi)^4}\,\frac{N^\mu}{(r'^2-m^2)\,(r^2-m^2)\,k^2} ,
$$

$$
N^\mu=\gamma^\rho\,(\gamma\cdot r'+m)\,\gamma^\mu\,(\gamma\cdot r+m)\,\gamma_\rho .
$$

分母里各有一个$+i\varepsilon$，先不写。

先猜一猜大小。多出两个点，给一个$e^2$。一个圈，$\frac1{(2\pi)^4}$乘上四维的一圈方向，约是$\frac1{8\pi^2}$。合起来是$\frac{e^2}{8\pi^2}$上下，千分之一。

$F_2$没有单位，图里又只有一种质量，所以答案里连$m$也不会有。要算的，只是前面那个不大不小的倍数。

麻烦也看得见。$k$很大时，分子像$k^2$，分母像$k^6$。$\dd^4k$带来$k^3\dd k$，合起来是$\frac{\dd k}k$，对数发散。先不慌，看看是谁在发散。

下面分四步，每步先说扔掉什么。想先看个大概的，只读每一步的开头。

### 第一步　只留要的那一样

**扔掉**：分子里所有正比于$\gamma^\mu$的项。为什么扔得掉？它们只进${F_1+F_2}$那个系数。$F_2$自己已经可以从$(p+p')^\mu$那边读出来，不必再看它们。

分子里头尾各有一个$\gamma$，中间夹着一串。要用三条恒等式，把头尾的这一对收掉：

$$
\begin{aligned}
\gamma^\rho\,\gamma^\mu\,\gamma_\rho&=-2\gamma^\mu,\\
\gamma^\rho\,(\gamma\cdot r')\,\gamma^\mu\,\gamma_\rho&=4r'^\mu,\\
\gamma^\rho\,(\gamma\cdot r')\,\gamma^\mu\,(\gamma\cdot r)\,\gamma_\rho&=-2(\gamma\cdot r)\,\gamma^\mu\,(\gamma\cdot r') .
\end{aligned}
$$

:::proof
**证明**：办法只有一个，照${\gamma^\rho\gamma^\mu+\gamma^\mu\gamma^\rho=2g^{\rho\mu}}$，把最前面的$\gamma^\rho$往右挪一格。先记住${\gamma^\rho\gamma_\rho=4}$。

第一条，挪过$\gamma^\mu$：${2\gamma^\mu-\gamma^\mu\gamma^\rho\gamma_\rho=2\gamma^\mu-4\gamma^\mu}$。

第二条，挪过$\gamma\cdot r'$，再用第一条：

$$
2\gamma^\mu(\gamma\cdot r')-(\gamma\cdot r')(-2\gamma^\mu)=2\cdot2r'^\mu .
$$

第三条，挪过$\gamma\cdot r'$，再用第二条：

$$
2\gamma^\mu(\gamma\cdot r)(\gamma\cdot r')-(\gamma\cdot r')\,4r^\mu .
$$

头一项里，把$\gamma^\mu$和$\gamma\cdot r$换个次序，多出$2r^\mu$。它带来的$4r^\mu(\gamma\cdot r')$正好和后一项抵消。
:::

把$N^\mu$的两个括号乘开，一共四项。含$m^2$的一项正比于$\gamma^\mu$，扔掉。含一个$m$的两项用第二条，不含$m$的用第三条：

$$
N^\mu\simeq-2(\gamma\cdot r)\,\gamma^\mu\,(\gamma\cdot r')+4m\,(r+r')^\mu .
$$

$\simeq$表示只差正比于$\gamma^\mu$的项。

### 第二步　三个分母并成一个

**扔掉**：分子里含积分变量的部分。为什么扔得掉？分母并好以后，只看积分变量的平方，所以含一次的正负相消。

含二次的，各个方向平均以后又正比于$\gamma^\mu$。发散全在这一份里，跟着它一起走了。

三个不同的分母乘在一起，没法直接积。有一件工具，把乘积换成同一个分母的许多份。

::anchor{id="thm-feynman-parameters"}
**定理（费曼参数，Feynman parameters）**　$A$、$B$、$C$的虚部都是正的，则${\frac1{ABC}=2\int\frac{\dd x\,\dd y\,\dd z}{(xA+yB+zC)^3}}$，在${x,y,z\ge0}$、${x+y+z=1}$的三角形上积分，$\dd x\,\dd y\,\dd z$指在这个约束下只积其中两个。

:::proof
**证明**：虚部为正时，${\frac1A=-i\int_0^\infty e^{isA}\,\dd s}$，积分收敛。三个相乘，是对$s_1$、$s_2$、$s_3$的三重积分。

记总和是$T$，令${(s_1,s_2,s_3)=T(x,y,z)}$，则${\dd s_1\dd s_2\dd s_3=T^2\,\dd T\,\dd x\,\dd y}$。指数成了$iTM$，${M=xA+yB+zC}$。对$T$积分，

$$
(-i)^3\int_0^\infty T^2e^{iTM}\,\dd T=\frac2{M^3} .
$$
:::

读法：三个分母各占一份，份额怎样分都算上。虚部为正，正是那个$+i\varepsilon$保证的。

现在用它。$p$、$p'$的平方都是$m^2$，三个分母化开是

$$
r^2-m^2=k^2-2p\cdot k,\qquad r'^2-m^2=k^2-2p'\cdot k,\qquad k^2 .
$$

依次配上三个份额：$x$、$y$归电子的两段，$z$归光子。加起来是${k^2-2k\cdot(xp+yp')}$。配方，令${\ell=k-xp-yp'}$，就只剩${\ell^2-\Delta}$，

$$
\Delta=(xp+yp')^2=(1-z)^2m^2-xy\,q^2 .
$$

后一步用了${2p\cdot p'=2m^2-q^2}$和${x+y=1-z}$。

分子里的$k$也换成${\ell+xp+yp'}$。$\ell$和$-\ell$一样多，一次项积出来是 0。

二次项来自${-2(\gamma\cdot\ell)\gamma^\mu(\gamma\cdot\ell)}$。哪个方向也不特别，$\ell^\alpha\ell^\beta$平均以后只能是${\frac14\ell^2g^{\alpha\beta}}$。再用第一步的第一条，得到$\ell^2\gamma^\mu$。它正比于$\gamma^\mu$，扔掉。

最凶的一项就这样走了。剩下的分子里没有$\ell$，大的一头，积分像${\int\frac{\ell^3\,\dd\ell}{\ell^6}}$，收敛得很好。

### 第三步　让两头的旋量替我们算

先看清要去哪里：把夹在旋量中间的一整串矩阵，变成一个数乘$(p+p')^\mu$。那个数会是$2z(1-z)m$。

**扔掉**：仍是正比于$\gamma^\mu$的项，还有$x$、$y$对调时反号的部分。为什么扔得掉？${\Delta}$里$x$、$y$的地位相同，反号的部分积出来是 0。磁场变化得缓，最后把$q^2$也取作 0。

去掉$\ell$以后，两个动量是

$$
r=(1-x)p-yp',\qquad r'=(1-y)p'-xp .
$$

左端的$\gamma\cdot p'$、右端的$\gamma\cdot p$都能换成$m$，矩阵就这样一个个变成数。

:::proof
**证明**：$\gamma\cdot r$紧挨着左边的$\bar u'$。把里面的$p$写成${p'-q}$。这样除了$q$，别的都够得着$\bar u'$，能换成$m$。

另一个紧挨着右边的$u$，把里面的$p'$写成${p+q}$，办法一样。用${1-x-y=z}$，

$$
\gamma\cdot r\to zm-(1-x)\,\gamma\cdot q,\qquad\gamma\cdot r'\to zm+(1-y)\,\gamma\cdot q .
$$

还要知道$\gamma\cdot q$和$\gamma^\mu$挨在一起是什么。${\gamma\cdot q=\gamma\cdot p'-\gamma\cdot p}$，再照第一步的办法挪一格：

$$
\begin{aligned}
\gamma^\mu\,\gamma\cdot q&\to2p'^\mu-2m\gamma^\mu,\\
\gamma\cdot q\,\gamma^\mu&\to2m\gamma^\mu-2p^\mu,\\
\gamma\cdot q\,\gamma^\mu\,\gamma\cdot q&\to-q^2\gamma^\mu .
\end{aligned}
$$

现在把${(\gamma\cdot r)\gamma^\mu(\gamma\cdot r')}$乘开，一共四项。两头都取$zm$的，两头都取$\gamma\cdot q$的，都正比于$\gamma^\mu$，扔掉。剩下两个交叉项：

$$
\begin{aligned}
zm\,(1-y)\;\gamma^\mu\,\gamma\cdot q&\simeq2zm\,(1-y)\,p'^\mu,\\
-zm\,(1-x)\;\gamma\cdot q\,\gamma^\mu&\simeq2zm\,(1-x)\,p^\mu .
\end{aligned}
$$

第二行里两个负号碰在一起，成了正的。加起来，

$$
(\gamma\cdot r)\gamma^\mu(\gamma\cdot r')\simeq2zm\bigl[(1-y)\,p'^\mu+(1-x)\,p^\mu\bigr] .
$$

$x$、$y$对调一下，再取平均。两个括号都换成$\frac{1+z}2$，得到${zm(1+z)(p+p')^\mu}$。

另一项，${(r+r')^\mu=(1-2x)p^\mu+(1-2y)p'^\mu}$，平均以后是$z(p+p')^\mu$。
:::

两项合起来，

$$
N^\mu\simeq\bigl[-2z(1+z)+4z\bigr]\,m\,(p+p')^\mu=2z(1-z)\,m\,(p+p')^\mu .
$$

矩阵全没有了，只剩一个数，乘上想要的那一样。

### 第四步　把能量转到虚轴

**扔掉**：$+i\varepsilon$，还有转动时扫过的两段大圆弧。为什么扔得掉？转过去以后，分母再也不会碰到 0。圆弧上的函数小得很快，积出来是 0。

::anchor{id="thm-loop-integral"}
**定理（一个圈的积分）**　${\Delta>0}$，$\ell$是四维动量，则${\int\frac{\dd^4\ell}{(2\pi)^4}\,\frac1{(\ell^2-\Delta+i\varepsilon)^3}=\frac{-i}{32\pi^2\Delta}}$。

:::proof
**证明**：${\ell^2=(\ell^0)^2-|\boldsymbol\ell|^2}$。把被积函数看成$\ell^0$的函数，两个极点（pole）在${\pm(\sqrt{|\boldsymbol\ell|^2+\Delta}-i\varepsilon)}$。右边的一个在实轴下面，左边的一个在实轴上面。

把实轴逆时针转$90^\circ$，扫过的是第一、第三象限，正好碰不到它们。圆弧上函数按$\frac1{|\ell^0|^6}$变小，积分趋于 0。所以沿实轴积和沿虚轴积是一回事，令${\ell^0=i\ell_4}$。

这样$\ell^2$成了${-(\ell_4^2+|\boldsymbol\ell|^2)}$。四个方向地位相同，记这个平方和是$\ell_{\mathrm E}^2$，积分变成

$$
-i\int\frac{\dd^4\ell_{\mathrm E}}{(2\pi)^4}\,\frac1{(\ell_{\mathrm E}^2+\Delta)^3} .
$$

四维里，半径是$\ell_{\mathrm E}$的球面有$2\pi^2\ell_{\mathrm E}^3$这么大。要验它，把$e^{-\ell_{\mathrm E}^2}$积两遍：逐个方向积是$\pi^2$，按半径积是${2\pi^2\cdot\frac12}$，两边相等。

剩下按半径积一次，${\int_0^\infty\frac{\ell_{\mathrm E}^3\,\dd\ell_{\mathrm E}}{(\ell_{\mathrm E}^2+\Delta)^3}=\frac1{4\Delta}}$。乘起来就是结论。
:::

读法：时间和空间之间的那个负号不见了，四维就像平常的空间。这一转叫威克转动（Wick rotation）。

现在收账。前面有${-ie^2}$，合分母时多一个 2。${q^2=0}$时${\Delta=(1-z)^2m^2}$，所以

$$
\delta\Gamma^\mu\simeq-ie^2\cdot2\int\dd x\,\dd y\,\dd z\;\frac{-i}{32\pi^2}\cdot\frac{2z(1-z)\,m}{(1-z)^2m^2}\,(p+p')^\mu .
$$

分子的${1-z}$约掉分母的一个，剩下的一个由$x$来约。$z$取定时，$x$从 0 走到${1-z}$，长度正好是它。只剩${\int_0^1z\,\dd z=\frac12}$。

$$
\delta\Gamma^\mu\simeq-\frac{e^2}{8\pi^2}\,\frac{(p+p')^\mu}{2m} .
$$

和[顶角的样子](lesson:physics.quantum-field-theory.anomalous-moment#thm-vertex-form)一对，$F_2$就在眼前。

::anchor{id="thm-schwinger-term"}
**定理（施温格的一项）**　电子只和电磁场作用，只算到一个圈，外磁场弱、变化缓。那么${F_2(0)=\frac{e^2}{8\pi^2}=\frac\alpha{2\pi}}$，电子的:term[反常磁矩]{id="physics.quantum-field-theory.anomalous-magnetic-moment"}约是${a\approx0.0011614}$。

读法：电子有一小部分时候带着一个自己放出的光子。这时磁场推它，推法就和单独一个电子不同。平均下来，磁矩多出千分之一。

和开头的数比。量到的是$0.0011597$，差千分之一点五。库施和弗利的$0.00119(5)$，误差早把它罩在里面。

边界情况：$z$接近 1 时，$\Delta$接近 0，中间的光子几乎是真的、能量极低的光子。分子里有${1-z}$压着，这里不出乱子。同样一段在$F_1$里就要小心，低能的光子会带来另一种发散，和实验合起来才消得掉。

### 无穷大到哪里去了

$F_1$是发散的，$F_2$从头到尾有限。这不是运气。

$F_1(0)$说的是电荷。这张图里发散的一份，由外线上挂的圈正好抵掉，[圈图那一节](lesson:physics.quantum-field-theory.vacuum-polarization)引过沃德的定理。剩下的改动只来自光子线，由:term[电荷重整化]{id="physics.quantum-field-theory.charge-renormalization"}（charge renormalization）并进量到的$e$。

$F_2$却没有地方可以并。原来的理论只有$\gamma^\mu$一种点，没有给电子另写一项天生的零头，也就没有哪个量到的数能替它收下无穷大。它要是发散，就只好另添一个要靠实验去定的数，理论也就算不出磁矩了。

它有限，理论才说得出一个可以被实验驳倒的数。墓碑上刻它，不算过分。

有没有不用算的办法，一眼看出它是正的？[兰姆移位](lesson:physics.quantum-field-theory.lamb-shift)里有一幅现成的画：:term[真空]{id="physics.quantum-field-theory.vacuum"}（vacuum）里的场推着电子抖。照样想，抖动的磁场晃着自旋，磁针不能老指着一个方向，平均下来该短一点。

这样得到的是负数，方向错了。韦尔顿（Theodore Welton）的这幅画讲得通兰姆移位，拿来讲磁矩，正负号就反了。它只算了真空的场怎样晃电子，漏了电子自己的场怎样拖住电子。

有人只用慢电子，把两样都算过。自己的场把转圈拖慢了，对自旋的拖累小得多。$a$比的正是这两个频率，所以是正的（只叙述）。画能帮人想，不能替人算。

### 氢原子也收到一份

[兰姆移位](lesson:physics.quantum-field-theory.lamb-shift)的表里有一行，写着电子的磁矩多出来，2s 和$2p_{1/2}$之差要添$68$兆赫。现在可以对账了。

磁矩大一点，电子绕核走时，自旋和轨道的来往也强一点。算出来，自旋-轨道耦合要再乘${1+2a}$，s 态的达尔文项（Darwin term）也一样（只叙述）。

${2a\approx\frac\alpha\pi}$。$2p_{1/2}$的自旋-轨道耦合原来是$-7.30$千兆赫，于是多出$-17$兆赫。2s 的达尔文项原来是$21.9$千兆赫，多出$51$兆赫。两个一减，正是$68$。

一只阱里的电子，和一个氢原子，量的是同一个零头。

### 再往下数

每多一个圈，多一个$\frac\alpha\pi$：

$$
a=C_1\,\frac\alpha\pi+C_2\Bigl(\frac\alpha\pi\Bigr)^2+C_3\Bigl(\frac\alpha\pi\Bigr)^3+\cdots .
$$

只有光子和电子时，这些系数是：

| 第几项 | 图有几张 | 系数 |
| --- | --- | --- |
| 1 | 1 | $\frac12$ |
| 2 | 7 | $-0.3285$ |
| 3 | 72 | $1.1812$ |
| 4 | 891 | $-1.9122$ |
| 5 | 12672 | 约$5.9$ |

图越来越多，系数却没有跟着疯长，因为有正有负，大半抵消了。这些都只叙述。第 2 项有一段故事，见第 5 题。

圈里还套着小圈，小圈自己会发散。它们照旧并进$e$和$m$，并完以后，每个系数都是有限的。这是重整化真正的考试，这里也不证。再加上重粒子的几份，合起来约$4\times10^{-12}$，理论就齐了。

可是拿什么去考它？理论要先有$\alpha$才算得出数，而$\alpha$是量来的。用电子磁矩自己定的$\alpha$，等于自己给自己打分，得另找一个。

最准的办法是看原子往后退。原子吃掉一个光子，得到动量$\hbar k$，后退的速度是$\frac{\hbar k}M$，量它就定出$\frac hM$。氢的谱线又把${\alpha^2m_ec}$和$h$牢牢拴在一起：里德伯常量（Rydberg constant）是${R_\infty=\frac{\alpha^2m_ec}{2h}}$。两样一合，

$$
\alpha^2=\frac{2R_\infty}c\cdot\frac M{m_e}\cdot\frac hM .
$$

$R_\infty$和质量之比都量得更准，难处只在后退的速度。那两样里也用到了圈图，不过只当很小的改正，早已算得比这里需要的准得多。这样定$\alpha$，没有拿阱里量到的那个$a$当输入，所以它可以当裁判。

用这样的$\alpha$去算，整个$\frac g2$和实验合到一万亿分之一上下，小数点后十一二位都对得上。物理学里很少有数验得这样细。

这么好的级数，也[多半是发散的](lesson:physics.quantum-mechanics.perturbation-theory)，见微扰论第 7 题，还有[费曼图那一节](lesson:physics.quantum-field-theory.feynman-diagrams)第 5 题的玩具。那种级数的各项先变小，到很高的阶才开始变大。现在每一项都还不到前一项的百分之一，离变坏还远。

### 重一点的电子：μ 子

μ 子（muon）和电子只差质量，是电子的 206.8 倍。第一项里没有质量，所以两个一样，也是$\frac\alpha{2\pi}$。

从第二项起就不同了，光子线半路会鼓出电子圈。μ 子重，圈上的动量也大，照[跑动的$\alpha$](lesson:physics.quantum-field-theory.vacuum-polarization#thm-log-running)，它看到的电荷大一点。它的:term[反常磁矩]{id="physics.quantum-field-theory.anomalous-magnetic-moment"}因此比电子的大千分之五。

不认识的重粒子更要紧。图里要是跑着很重的粒子，质量是$M$，它的一份通常正比于$\frac{m^2}{M^2}$。第 6 题会拿一种粒子推出它。

所以同一种粒子，在 μ 子上留下的是电子上的${206.8^2\approx4.3}$万倍。μ 子平均只活两微秒，量起来差得多，可是这四万倍值得。

麻烦也出在这里。π 介子这类强子（hadron），也照$\frac{m^2}{M^2}$出力，约占 μ 子零头的十万分之六。:term[夸克]{id="physics.quantum-field-theory.quark"}关在里面，没法一张一张画图。算法有两种：

- 从对撞数据算。光子线上鼓出的强子圈，[由它吃掉多少来定](lesson:physics.quantum-field-theory.vacuum-polarization#thm-subtracted-dispersion)。把量到的正负电子变强子的截面积进去就行。能量低的一头最要紧，七成多来自「变成一对 π 介子」。
- [把时空切成格点](lesson:physics.quantum-field-theory.quark-confinement)（lattice），用计算机直接从强作用的理论算。

2001 年起，美国布鲁克海文的实验一直比理论高。2021 年，费米实验室的结果和它合起来，高出$251(59)\times10^{-11}$，是 4.2 个标准差。许多人盼着，这是新粒子。

[自旋的进动](lesson:physics.quantum-mechanics.spin-precession)第 8 题讲过那个大圆环怎样量，也问过对不上时有哪几种可能。四年以后，这个差几乎没有了。挪的是哪一边？

不是实验。费米实验室 2025 年公布最后一批数据，世界平均是

$$
a_\mu=116\,592\,071.5(14.5)\times10^{-11} .
$$

它和 2021 年的几乎一样，只是误差小了近三分之二，准到约一千万分之一。

挪的是理论里强子那一份，2021 年用的是第一种算法。2023 年，新西伯利亚的 CMD-3 又量 π 对，[比从前各家都高](lesson:physics.quantum-field-theory.qed-processes)，照它算出的理论值也高。几家的数据合不成一个数了。几个小组用格点算的，也偏在高的一边，互相又合得来。

2025 年的汇总于是改用格点，给出$116\,592\,033(62)\times10^{-11}$。和实验只差$38(63)\times10^{-11}$，不到一个标准差。

对撞的数据还没有摆平。2026 年 11 月，巴巴尔组（BaBar）换了分辨 π 和 μ 的办法，又报了一次新的数。它和从前各家怎样合到一起，还在看。

所以到 2026 年底，能说的是：没有看到新粒子的迹象。至于各家的对撞数据为什么合不拢，还没有定论。

## 几何图像

![横轴是圈上动量的上限，以电子质量为单位，从百分之一到一百，每格十倍。纵轴从 0 到 1。蓝色实线标着多出的磁矩，左边贴着 0，在 1 附近迅速升高，过了 10 就平在 1 上。虚线标着电荷的那一份，从 1 附近起一直斜着往上走，到右端还在升](range.svg)

第四步里不把动量积到无穷，只积到某个上限，看攒了多少。实线是$F_2$，以$\frac\alpha{2\pi}$为单位。虚线是第二步里扔掉的发散的一份，单位相同，画的时候缩小到五分之一。

$F_2$主要在电子质量上下挣到手，合:term[约化康普顿波长]{id="physics.quantum-field-theory.reduced-compton-wavelength"}（reduced Compton wavelength）386 飞米远近。更高的动量几乎不出力。虚线每过十倍就添差不多一样多，没有尽头。

![横轴是 μ 子反常磁矩减去 116591000 以后剩下的数，单位是十的负十一次方，从 700 到 1200。从上到下四行：理论 2020，在 810，误差 43。实验 2021，在 1061，误差 41。理论 2025，在 1033，误差 62。实验 2025，在 1071.5，误差 14.5。上面两行的误差线隔得很开，下面两行叠在一起](muon.svg)

μ 子的四个数。圆点是中间值，横线是一个标准差。从上面一对到下面一对，实验几乎没有动，只是准了。挪了一大步的是理论。

## 例题

### 例 1　不懂高能，凭什么敢算

1947 年 12 月 30 日，施温格寄出一封短信，报告了$\frac\alpha{2\pi}$。他在信里先承认：能量极高时，电动力学无疑要改。能量不太高时，大概还是准的。

圈上的动量却要积到无穷。他凭什么敢信这个数？

（1）圈上的动量，指第四步转到虚轴以后的$\ell_{\mathrm E}$。它不超过$m$的部分，占$\frac\alpha{2\pi}$的几成？

（2）理论要是在$\Lambda$以上全错，粗略把那一段整个扔掉，$a$会错多少？$\Lambda$远大于$m$。

**为什么想到这么做**：第四步先对$\ell_{\mathrm E}$积，再对$z$加。把上限从无穷换成$K$，就知道每一段动量出了多少力。

**推导**：对$\ell_{\mathrm E}$积到$K$为止，占全部的比例是

$$
\int_0^K\frac{4\Delta\,\ell_{\mathrm E}^3\,\dd\ell_{\mathrm E}}{(\ell_{\mathrm E}^2+\Delta)^3}=\Bigl(\frac{K^2}{K^2+\Delta}\Bigr)^2 .
$$

两边对$K$求导就能验。${\Delta=(1-z)^2m^2}$，各个$z$的份量是$2z\,\dd z$，再加起来。

（1）取${K=m}$，令${u=1-z}$，

$$
\int_0^1\frac{2(1-u)}{(1+u^2)^2}\,\dd u=\Bigl(\frac12+\frac\pi4\Bigr)-\frac12=\frac\pi4\approx0.785 .
$$

近八成，动量还不到一个电子质量。

（2）取${K=\Lambda}$。每个$z$少掉约$\frac{2\Delta}{\Lambda^2}$，加起来，

$$
\frac{\delta a}a\approx-\int_0^12z\cdot\frac{2(1-z)^2m^2}{\Lambda^2}\,\dd z=-\frac{m^2}{3\Lambda^2} .
$$

**白话**：$\Lambda$取$1\,\mathrm{GeV}$，$a$只错一千万分之一。1947 年谁也说不清$1\,\mathrm{GeV}$以上有什么，这不妨碍他算出零头。

反过来，量得越准，看得越高。电子的$a$准到一百亿分之一，照这个粗式子，看得见$28\,\mathrm{GeV}$上下的事。μ 子的只准到一千万分之一，看得见的反而是$170\,\mathrm{GeV}$上下。$m^2$帮了大忙。

### 例 2　拿一个电子称出$\alpha$

$\alpha$可以靠别的实验量，手册上${\frac1\alpha=137.036}$。现在倒过来，只用 2023 年量到的${a=0.00115965218}$求$\frac1\alpha$。只用第一项是多少？加上第二项呢？

**为什么想到这么做**：理论说$a$是$\alpha$的函数，系数都算好了。量到$a$，解方程就行。

**推导**：只用第一项，${\frac1\alpha=\frac1{2\pi a}=137.244}$。

加上第二项，记${x=\frac\alpha\pi}$，要解${\frac x2-0.3285x^2=a}$。第二项很小，可以一步步逼近。改写成${x=2a+0.657x^2}$，右边先代$2a$：

$$
x=0.00231930+0.657\times(0.00231930)^2=0.00232284 .
$$

再代一次，是$0.00232285$，已经不大动了。于是${\frac1\alpha=\frac1{\pi x}=137.034}$。

**白话**：第一项对到千分之一点五，加一项就对到十万分之一点三。五项和重粒子的几份全用上，2023 年的数给出${\frac1\alpha=137.035\,999\,166(15)}$，是今天定$\alpha$最准的办法之一。

一只阱、一个电子，不用高能对撞，也不用一克样品，就称出了电磁作用有多强。

## 常见误区

- 「$g$比 2 大，是因为电子有大小，是一个转着的小球。」这里的电子始终是一个点，算的时候没有用到任何半径。多出来的磁矩，来自它和电磁场打交道。真有大小，反倒会另外添一份，至今没有看见。
- 「圈图都发散，$\frac\alpha{2\pi}$是减掉无穷大剩下的。」它没有减过任何东西。发散的一份正比于$\gamma^\mu$，那是电荷的事。
- 「理论把磁矩算到了十二位，所以$\alpha$也是理论算出来的。」$\alpha$是量来的，至今没有人能从理论算出它。理论说的是，几样量到的东西之间该有什么关系。
