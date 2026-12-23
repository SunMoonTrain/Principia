---
id: math.differential-geometry.exterior-derivative
title: |
  外微分
goal: |
  会计算微分形式的外微分，知道$\dd^2=0$，把梯度、旋度、散度写成外微分，并判断闭形式在什么区域上恰当。
prerequisites: [math.differential-geometry.differential-forms, math.vector-calculus.potentials]
minutes: 104
summary: |
  外微分作两次得零；$\R^n$的星形开集上，正次数的闭形式都恰当。
status: reviewed
---

## 这一节要回答的问题

许多电磁学教科书里印着一张表，列的是梯度（gradient）、旋度（curl）和散度（divergence）。直角坐标、柱坐标、球坐标各写一遍，九条公式，长相各不相同。球坐标的旋度里，塞满了$r$和$\sin\theta$。

可是求导只问一个数变得多快，用不着量长度。这些因子是求导带来的，还是别处混进来的？能不能只记一条规则，换什么坐标都照算？

## 讲解

### 两种走法差多少

[余切空间与 1 形式](lesson:math.differential-geometry.cotangent-spaces)例 2 比过两种走法。$1$摩尔气体先升温$10$开，再把压强加大$1\%$，或者次序倒过来。始末状态一样，气体对外做的功却差约$0.83$焦。

这个差额，能不能不走这两趟，直接由:term[1 形式]{id="math.differential-geometry.one-form"}（one-form）$p\,\dd V$读出来？

先看平面上一般的 1 形式${\omega=P\,\dd x+Q\,\dd y}$。一种走法先往右走一小段$a$，再往上走一小段$b$。另一种走法先往上，再往右。每一段上，$\omega$累积的数近似是系数乘位移。

两种走法用到的系数不一样。先往右的，往上走时$Q$近似多了$\pdv Qx\,a$。先往上的，往右走时$P$近似多了$\pdv Py\,b$。两个近似的总数相减，

$$
\Bigl(Pa+\Bigl(Q+\pdv Qx\,a\Bigr)b\Bigr)-\Bigl(Qb+\Bigl(P+\pdv Py\,b\Bigr)a\Bigr)=\Bigl(\pdv Qx-\pdv Py\Bigr)ab .
$$

右边正是 2 形式（2-form）${\bigl(\pdv Qx-\pdv Py\bigr)\,\dd x\wedge\dd y}$，喂进两条边$a\,\partial_x$、$b\,\partial_y$报的数。系数是老朋友，它就是[格林公式](lesson:math.vector-calculus.greens-theorem#thm-green)（Green's theorem）里的被积函数。

这个 2 形式有省事的算法。对每个系数求:term[微分]{id="math.differential-geometry.differential-of-function"}（differential），放在前面，再作:term[外积]{id="math.differential-geometry.wedge-product"}（wedge product）：

$$
\dd P\wedge\dd x+\dd Q\wedge\dd y=\pdv Py\,\dd y\wedge\dd x+\pdv Qx\,\dd x\wedge\dd y=\Bigl(\pdv Qx-\pdv Py\Bigr)\dd x\wedge\dd y .
$$

$\dd P$和$\dd Q$各有一项的因子重复了，所以消失。

拿气体来试。用温度$T$和压强$p$作坐标，那一例算得

$$
p\,\dd V=R\,\dd T-\frac{RT}p\,\dd p .
$$

$R$是常数，约$8.314$焦每开。照上面的算法，第一项给出零，第二项给出

$$
-\dd\Bigl(\frac{RT}p\Bigr)\wedge\dd p=-\frac Rp\,\dd T\wedge\dd p .
$$

两条边是$10\,\partial_T$和$0.01p\,\partial_p$。它报的数是${-\frac Rp\cdot10\cdot0.01p\approx-0.83}$。先升温的一种少做$0.83$焦，和那里走两趟算出的一样。

### 一条规则

系数求微分，再作:term[外积]{id="math.differential-geometry.wedge-product"}，对任何次数的形式都做得来。

::anchor{id="def-exterior-derivative"}
设$M$是$n$维:term[光滑流形]{id="math.differential-geometry.smooth-manifold"}（smooth manifold），$U$是它的一张:term[坐标卡]{id="math.differential-geometry.chart"}（coordinate chart）的定义域，坐标是$x^1,\dots,x^n$。设${k\ge1}$，把$U$上的$k$形式照编号从小到大写成${\omega=\sum_{i_1<\dots<i_k}\omega_{i_1\cdots i_k}\,\dd x^{i_1}\wedge\dots\wedge\dd x^{i_k}}$，则${(k+1)}$形式${\dd\omega=\sum_{i_1<\dots<i_k}\dd\omega_{i_1\cdots i_k}\wedge\dd x^{i_1}\wedge\dots\wedge\dd x^{i_k}}$叫作$\omega$的:term[外微分]{id="math.differential-geometry.exterior-derivative"}（exterior derivative）。0 形式$f$，也就是光滑函数，外微分规定为它的:term[微分]{id="math.differential-geometry.differential-of-function"}$\dd f$。$M$上的$k$形式，在每张坐标卡里各这样算，相交的地方算出的相同（这一节后面会证），合起来是$M$上的${(k+1)}$形式，也记作$\dd\omega$。

读法：每个系数换成它的微分，放在最前面，和后面的作外积。次数升了一。编号从小到大时，系数由$\omega$定死，见[$k$形式的基](lesson:math.differential-geometry.differential-forms#thm-wedge-basis)。所以在一张卡里，$\dd\omega$只有一个答案。

为什么要作外积：光把系数求偏导数（partial derivative），得到的东西跟着坐标变，不成一个对象。1 形式的$n^2$个数$\partial_i\omega_j$，换一张卡就多出一项。[张量场与指标记号](lesson:math.differential-geometry.tensor-fields)第 6 题（4）算过，多出的一项对$i$、$j$是对称的。外积只留下反对称（antisymmetric）的部分，它就没有了。

1 形式写开来看。照:term[求和约定]{id="math.differential-geometry.summation-convention"}（summation convention），${\dd\omega=\partial_i\omega_j\,\dd x^i\wedge\dd x^j}$，每一对编号出现两次，合并得

$$
\dd\omega=\sum_{i<j}(\partial_i\omega_j-\partial_j\omega_i)\,\dd x^i\wedge\dd x^j .
$$

所以$\dd\omega$的分量是${\partial_i\omega_j-\partial_j\omega_i}$。刚才那道题也证过，它是一个反对称的:term[张量场]{id="math.differential-geometry.tensor-field"}（tensor field）。

2 形式的外微分，分量是三项轮换相加：${\partial_i\omega_{jk}+\partial_j\omega_{ki}+\partial_k\omega_{ij}}$。在$\R^3$上举一个例子：

$$
\dd\bigl(xy\,\dd y\wedge\dd z+x^2z\,\dd x\wedge\dd y\bigr)=y\,\dd x\wedge\dd y\wedge\dd z+x^2\,\dd z\wedge\dd x\wedge\dd y .
$$

第一项里，$\dd(xy)$含$\dd y$的部分因重复而消失。第二项里，$\dd z$越过两个 1 形式，变两次号，等于没变。合起来是${(x^2+y)\,\dd x\wedge\dd y\wedge\dd z}$。

许多书对全部编号求和，不限大小，这时前面要带$\frac1{k!}$：

$$
\dd\omega=\frac1{k!}\,\partial_j\omega_{i_1\cdots i_k}\,\dd x^j\wedge\dd x^{i_1}\wedge\dots\wedge\dd x^{i_k}.
$$

它只是防止把同一项数上$k!$遍，和$\omega$自己的那个$\frac1{k!}$是同一个。

边界情况：$n$维流形上，$n$形式的外微分是零，因为${(n+1)}$形式只有零。一张卡里系数全是常数的形式，外微分也是零。

### 四条性质

定义里用了坐标。要说它和坐标无关，先找出几条不提坐标的性质，再证明它们把$\dd$定死。

::anchor{id="thm-d-properties"}
**定理（:term[外微分]{id="math.differential-geometry.exterior-derivative"}的性质）**　设$U$是$n$维:term[光滑流形]{id="math.differential-geometry.smooth-manifold"}的一张:term[坐标卡]{id="math.differential-geometry.chart"}的定义域，$\dd$照这张卡的坐标算，下面的形式都在$U$上。(1) $\alpha$、$\alpha'$次数相同，$a$、$b$是实数时，${\dd(a\alpha+b\alpha')=a\,\dd\alpha+b\,\dd\alpha'}$；(2) $\alpha$是$k$形式，$\beta$是$l$形式时，${\dd(\alpha\wedge\beta)=\dd\alpha\wedge\beta+(-1)^k\,\alpha\wedge\dd\beta}$；(3) 对每个形式$\omega$都有${\dd(\dd\omega)=0}$，简写成${\dd^2=0}$；(4) 光滑函数$f$的$\dd f$就是它的:term[微分]{id="math.differential-geometry.differential-of-function"}。

读法：外微分像普通的求导，有乘积法则，只是要留神正负号。它又不像普通的求导，作两次总得零。

:::proof
**证明思路**：(4) 就是定义，(1) 直接看出。先说一件小事：

$$
\dd(f\,\dd x^{i_1}\wedge\dots\wedge\dd x^{i_k})=\dd f\wedge\dd x^{i_1}\wedge\dots\wedge\dd x^{i_k}
$$

在编号没有从小到大排、甚至有重复时也对。把次序理顺时，两边变一样多次号。有重复时，两边都是零。

(2) 由 (1)，只要看${\alpha=f\mu}$，${\beta=g\nu}$。这里$\mu$是$k$个坐标微分的:term[外积]{id="math.differential-geometry.wedge-product"}，$\nu$也是几个坐标微分的外积。于是

$$
\dd(fg\,\mu\wedge\nu)=(g\,\dd f+f\,\dd g)\wedge\mu\wedge\nu=(\dd f\wedge\mu)\wedge(g\nu)+(-1)^k(f\mu)\wedge(\dd g\wedge\nu).
$$

最后一步，$\dd g$越过$\mu$里的$k$个 1 形式，每越过一个变一次号。

(3) 先看函数。${\dd(\dd f)=\partial_i\partial_jf\,\dd x^i\wedge\dd x^j}$。由[施瓦茨定理](lesson:math.vector-calculus.partial-derivatives#thm-schwarz)（Schwarz's theorem），$f$光滑，所以${\partial_i\partial_jf=\partial_j\partial_if}$。系数对称，外积反对称，成对抵消。

再看${\omega=f\mu}$。$\mu$的系数是$1$，所以${\dd\mu=0}$。由 (2)，${\dd(\dd f\wedge\mu)=\dd(\dd f)\wedge\mu-\dd f\wedge\dd\mu=0}$。
:::

反过来，只要认可这四条，就没有第二种求导的办法。

::anchor{id="thm-d-unique"}
**定理（四条定死外微分）**　设$U$是光滑流形的一张坐标卡的定义域，$\dd$照这张卡的坐标算。设规则$D$对每个${k\ge0}$把$U$上的$k$形式变成$U$上的${(k+1)}$形式，并且 (1) ${D(a\alpha+b\alpha')=a\,D\alpha+b\,D\alpha'}$，$a$、$b$是实数；(2) $\alpha$是$k$形式时，${D(\alpha\wedge\beta)=D\alpha\wedge\beta+(-1)^k\,\alpha\wedge D\beta}$；(3) ${D(D\omega)=0}$；(4) 对光滑函数$f$，$Df$就是微分$\dd f$。则对$U$上的每个形式$\omega$都有${D\omega=\dd\omega}$。

:::proof
**证明思路**：由 (1)，只要看${\omega=f\mu}$，$\mu$还是几个坐标微分的外积。它是 0 形式$f$和$\mu$的外积，由 (2) 和 (4)，

$$
D(f\mu)=\dd f\wedge\mu+f\,D\mu .
$$

坐标$x^i$自己也是函数。由 (4)，$\dd x^i$就是$Dx^i$。由 (3)，${D(\dd x^i)=D(Dx^i)=0}$。

$\mu$的每个因子都被$D$变成零，反复用 (2)，得${D\mu=0}$。剩下的$\dd f\wedge\mu$正是$\dd(f\mu)$。
:::

两条定理完整的证明见第 5 题。四条性质各管一件事：

- (1) 让算法可以逐项做。
- (2) 管正负号。$(-1)^k$是$\dd$越过$\alpha$的代价。
- (3) 是用到施瓦茨定理的一条，用在系数的二阶偏导数上。
- (4) 定下起点：函数的外微分是什么。

边界情况：${k=0}$时 (2) 没有负号，就是${\dd(f\beta)=\dd f\wedge\beta+f\,\dd\beta}$。$l$也是零时，回到函数的乘积求导法则。

::anchor{id="thm-d-chart-free"}
**定理（外微分和坐标无关）**　设$U$、$V$是光滑流形$M$的两张坐标卡的定义域，$\omega$是${U\cap V}$上的$k$形式。用两张卡的坐标各算一次$\dd\omega$，结果相同。所以$M$上的每个$k$形式有确定的外微分，性质 (1) 到 (4) 对$M$上的形式也成立。

读法：挑哪张卡来算都行，答案是同一个形式。

:::proof
**证明**：设${U\cap V}$不是空集。它是开集，两组坐标限制在上面，都是它的坐标。照第二组坐标算的外微分记作$D$。由外微分的性质，$D$满足那四条。

四条里没有提坐标。现在换成第一组坐标。四条定死外微分，所以$D$就是照第一组坐标算的外微分。

$M$上的形式，在每张卡里各算各的，相交处一致，合起来就是一个${(k+1)}$形式。四条都是在每一点成立的等式，而每一点都在某一张卡里，所以对$M$也成立。
:::

拿极坐标代一遍。取平面上的${\omega=x\,\dd y-y\,\dd x}$。用直角坐标算，${\dd\omega=\dd x\wedge\dd y-\dd y\wedge\dd x=2\,\dd x\wedge\dd y}$。

原点以外，再用极坐标（polar coordinates）算。[余切空间与 1 形式](lesson:math.differential-geometry.cotangent-spaces#thm-pullback-df)那里把它化成了$r^2\,\dd\theta$。所以

$$
\dd\omega=\dd(r^2)\wedge\dd\theta=2r\,\dd r\wedge\dd\theta .
$$

由[有向面积元](lesson:math.differential-geometry.differential-forms#thm-area-form)，${\dd x\wedge\dd y=r\,\dd r\wedge\dd\theta}$。两个答案是同一个 2 形式。算的时候不必知道$r$、$\theta$的几何意思，只要会求偏导数。

这里还清一笔旧账。[余切空间与 1 形式](lesson:math.differential-geometry.cotangent-spaces#thm-exact-necessary)给过一个必要条件：$\omega$是某个函数的微分时，${\partial_i\omega_j=\partial_j\omega_i}$。那里又说，选哪张卡来查都行，没有讲理由。

现在看得出，这个等式说的就是${\dd\omega=0}$。$\dd\omega$和坐标无关。所以在一点处，等式在一张卡里成立，在含这一点的每张卡里就都成立。

### 拉回

形式能沿映射:term[拉回]{id="math.differential-geometry.pullback"}（pullback）。先求导再拉回，和先拉回再求导，会不会差出什么？

::anchor{id="thm-d-pullback"}
**定理（:term[外微分]{id="math.differential-geometry.exterior-derivative"}和拉回可以交换）**　设${F:M\to N}$是:term[光滑流形]{id="math.differential-geometry.smooth-manifold"}之间的:term[光滑映射]{id="math.differential-geometry.smooth-map"}（smooth map），$\omega$是$N$上的$k$形式，${k\ge0}$，则${F^*(\dd\omega)=\dd(F^*\omega)}$。

读法：不会差，哪个先做都行。

:::proof
**证明**：${k=0}$时，就是[拉回和微分可以交换](lesson:math.differential-geometry.cotangent-spaces#thm-pullback-df)的 (1)。

设${k\ge1}$。取$N$的一张:term[坐标卡]{id="math.differential-geometry.chart"}，坐标是$y^1,\dots,y^n$。只看$M$中被$F$送进这张卡的部分，它是开集。两边对相加都保持，所以只要看${\omega=f\,\dd y^{a_1}\wedge\dots\wedge\dd y^{a_k}}$。

记${F^a=y^a\circ F}$。由[拉回保持外积](lesson:math.differential-geometry.differential-forms#thm-wedge-pullback)的 (3)，

$$
F^*\omega=(f\circ F)\,\dd F^{a_1}\wedge\dots\wedge\dd F^{a_k}.
$$

再求外微分。由${\dd^2=0}$，${\dd(\dd F^a)=0}$，所以反复用乘积法则，只剩对$f\circ F$求导的一项：

$$
\dd(F^*\omega)=\dd(f\circ F)\wedge\dd F^{a_1}\wedge\dots\wedge\dd F^{a_k}.
$$

另一边，${\dd\omega=\dd f\wedge\dd y^{a_1}\wedge\dots\wedge\dd y^{a_k}}$。把它拉回，可以逐个因子来做。$\dd f$变成$\dd(f\circ F)$，坐标的微分变成各个$\dd F^a$，就得到同一个式子。
:::

$F$不必可逆，两边的维数也不必相同。所以可以把一个形式先限制到一条曲线、一张曲面上，再在那上面求外微分，不会算错。

边界情况：$k$不小于$M$的维数时，两边的次数都超过维数，所以都是零。

### 梯度、旋度、散度

[对照表](lesson:math.differential-geometry.differential-forms#thm-dictionary)把$\R^3$上的:term[向量场]{id="math.differential-geometry.vector-field"}（vector field）${\vb F=(P,Q,R)}$翻译成两种形式：

$$
\theta_{\vb F}=P\,\dd x+Q\,\dd y+R\,\dd z,\qquad
\Phi_{\vb F}=P\,\dd y\wedge\dd z+Q\,\dd z\wedge\dd x+R\,\dd x\wedge\dd y .
$$

$\theta_{\vb F}$吃一支箭，报${\vb F\cdot\vb v}$。$\Phi_{\vb F}$吃两支箭，报${\vb F\cdot(\vb v\times\vb w)}$。翻译用的是直角坐标、标准的内积（inner product）和右手系（right-handed coordinate system）。

::anchor{id="thm-grad-curl-div"}
**定理（梯度、旋度、散度都是:term[外微分]{id="math.differential-geometry.exterior-derivative"}）**　设$W$是$\R^3$的开集，取右手的直角坐标$x,y,z$和标准的内积，$\theta_{\vb F}$、$\Phi_{\vb F}$照对照表。对$W$上的光滑函数$f$和向量场$\vb F$，有 (1) ${\dd f=\theta_{\nabla f}}$，(2) ${\dd\theta_{\vb F}=\Phi_{\nabla\times\vb F}}$，(3) ${\dd\Phi_{\vb F}=(\nabla\cdot\vb F)\,\dd x\wedge\dd y\wedge\dd z}$。

:::proof
**证明**：(1) 两边都是${\pdv fx\,\dd x+\pdv fy\,\dd y+\pdv fz\,\dd z}$。

(2) 设${\vb F=(P,Q,R)}$。${\dd\theta_{\vb F}=\dd P\wedge\dd x+\dd Q\wedge\dd y+\dd R\wedge\dd z}$，展开后丢掉有重复因子的，剩六项：

$$
\begin{aligned}
&\pdv Py\,\dd y\wedge\dd x+\pdv Pz\,\dd z\wedge\dd x+\pdv Qx\,\dd x\wedge\dd y\\
&\quad+\pdv Qz\,\dd z\wedge\dd y+\pdv Rx\,\dd x\wedge\dd z+\pdv Ry\,\dd y\wedge\dd z .
\end{aligned}
$$

照${\dd y\wedge\dd z}$、${\dd z\wedge\dd x}$、${\dd x\wedge\dd y}$的次序归拢，三个系数依次是

$$
\pdv Ry-\pdv Qz,\qquad \pdv Pz-\pdv Rx,\qquad \pdv Qx-\pdv Py ,
$$

正是[旋度](lesson:math.vector-calculus.curl-divergence#def-curl)的三个分量。

(3) $\dd\Phi_{\vb F}$的三项里，各只剩一个偏导数：

$$
\pdv Px\,\dd x\wedge\dd y\wedge\dd z+\pdv Qy\,\dd y\wedge\dd z\wedge\dd x+\pdv Rz\,\dd z\wedge\dd x\wedge\dd y .
$$

后两个三重的:term[外积]{id="math.differential-geometry.wedge-product"}都等于${\dd x\wedge\dd y\wedge\dd z}$，因为一个 1 形式越过两个，变两次号。系数之和就是散度。
:::

三种求导排成一列，每一步都是同一个$\dd$：

| 从 | 到 | $\dd$做的事 |
| --- | --- | --- |
| 函数$f$ | 1 形式 | 梯度 |
| 1 形式$\theta_{\vb F}$ | 2 形式 | 旋度 |
| 2 形式$\Phi_{\vb F}$ | 3 形式 | 散度 |

连走两步，由${\dd^2=0}$总是零。从函数走两步，${\Phi_{\nabla\times\nabla f}=\dd(\dd f)=0}$。从$\theta_{\vb F}$走两步，得${\nabla\cdot(\nabla\times\vb F)=0}$。

[向量微分恒等式](lesson:math.vector-calculus.vector-identities#thm-two-zeros)里分开写的两条，原来是一条。那里两次搬出施瓦茨定理，为的就是$\dd^2=0$。条件有一点不同：那里只要求二阶偏导数连续，这里的函数和场都是光滑的。

哪一步用了尺子？$\dd$没有用，它连直角坐标都不要。用到的是翻译。$\theta_{\vb F}$要用内积，$\Phi_{\vb F}$除了内积，还要用右手的约定，因为叉积（cross product）的朝向由它来定。

求散度时，末了要把 3 形式翻译成函数，也就是除以$\dd x\wedge\dd y\wedge\dd z$。它报的是有向体积，单位体积也要用尺子才定得下来。

开头的问题就有了答案。球坐标公式里的$r$和$\sin\theta$，是翻译时带进的：箭翻译成形式，形式再翻译回箭或函数。中间那次求导，在球坐标里和在直角坐标里一样干净。例 1 照这个办法算一遍。

$\dd$也不限于三维。四维里 2 形式有六个系数，旋度画不成箭，$\dd$照算。例如:term[电磁场张量]{id="physics.special-relativity.field-tensor"}（electromagnetic field tensor）$F$是时空上的 2 形式，[无源的两个麦克斯韦方程](lesson:physics.special-relativity.covariant-maxwell#thm-homogeneous)合起来就是${\dd F=0}$。

### 不用坐标的写法

:term[外微分]{id="math.differential-geometry.exterior-derivative"}和坐标无关，就该有一个不提坐标的公式。拿 1 形式来说，$\dd\omega$吃两个:term[向量场]{id="math.differential-geometry.vector-field"}$X$、$Y$，报一个函数，怎样直接写出来？

$\omega(Y)$是一个函数。沿$X$的方向求它的变化率，记作$X(\omega(Y))$，在坐标里就是${X^i\,\partial_i\bigl(\omega(Y)\bigr)}$。

::anchor{id="thm-d-invariant"}
**定理**　设$M$是:term[光滑流形]{id="math.differential-geometry.smooth-manifold"}，$\omega$是$M$上的:term[1 形式]{id="math.differential-geometry.one-form"}，$X$、$Y$是$M$上的向量场。在任何一张:term[坐标卡]{id="math.differential-geometry.chart"}里，记${Z^k=X^i\,\partial_iY^k-Y^i\,\partial_iX^k}$，则${\dd\omega(X,Y)=X\bigl(\omega(Y)\bigr)-Y\bigl(\omega(X)\bigr)-\omega_kZ^k}$。

:::proof
**证明**：在一张坐标卡里算。${\omega(Y)=\omega_jY^j}$，用乘积的求导法则，

$$
\begin{aligned}
X\bigl(\omega(Y)\bigr)&=X^iY^j\,\partial_i\omega_j+\omega_jX^i\,\partial_iY^j,\\
Y\bigl(\omega(X)\bigr)&=X^iY^j\,\partial_j\omega_i+\omega_jY^i\,\partial_iX^j .
\end{aligned}
$$

相减。第一项之差是${X^iY^j(\partial_i\omega_j-\partial_j\omega_i)}$，正是$\dd\omega(X,Y)$。第二项之差是$\omega_jZ^j$。移项就得到要证的式子。
:::

读法：前两项看$\omega$报的数沿两个场各变得多快。可是两个场自己也在变，这一份不该算在$\omega$头上，第三项把它扣掉。

少了第三项就不对。平面上取${\omega=\dd y}$，${X=\partial_x}$，${Y=x\,\partial_y}$。${\dd\omega=0}$，可${X(\omega(Y))=\partial_x(x)=1}$，${Y(\omega(X))=0}$。这时$Z^k$是$\partial_y$的分量，${\omega_kZ^k=1}$，扣掉以后才是零。

$n$个数$Z^k$是用坐标算的，合起来却是一个不随坐标变的场。在两张卡相交的地方各算一遍。等式里另外三项都和坐标无关，所以$\omega_kZ^k$也相同。

这对相交处的每个 1 形式$\omega$都成立，可以逐个取第一张卡的$\dd x^1,\dots,\dd x^n$。每个$\dd x^k$对两张卡算出的箭，报的数都相同。这些数就是箭在第一张卡里的分量，所以是同一支箭。

这个场叫作$X$和$Y$的:term[李括号]{id="math.differential-geometry.lie-bracket"}（Lie bracket），记作$[X,Y]$，在[向量场的流与李括号](lesson:math.differential-geometry.vector-fields-flows#def-lie-bracket)里讲。于是公式的末一项也写成$\omega([X,Y])$。

系数也要对一句。本节的:term[外积]{id="math.differential-geometry.wedge-product"}在单位正方形上报$1$，这条公式就没有多余的系数。有的书给外积配上$\frac12$，公式的右边也就跟着多一个$\frac12$。

边界情况：取${X=\partial_i}$，${Y=\partial_j}$，分量都是常数，所以$Z^k$全是零。公式变回${\partial_i\omega_j-\partial_j\omega_i}$。

### 闭形式与恰当形式

::anchor{id="def-closed-exact"}
设$\omega$是:term[光滑流形]{id="math.differential-geometry.smooth-manifold"}$M$上的$k$形式，${k\ge0}$。${\dd\omega=0}$时，$\omega$叫作:term[闭形式]{id="math.differential-geometry.closed-form"}（closed form），也说$\omega$是闭的。${k\ge1}$并且$M$上有${(k-1)}$形式$\eta$使${\omega=\dd\eta}$时，$\omega$叫作:term[恰当形式]{id="math.differential-geometry.exact-form"}（exact form），也说$\omega$在$M$上恰当。

读法：闭的，是说求导得零。恰当的，是说它自己就是求导得来的。由${\dd^2=0}$，恰当形式都是闭的。

为什么要分成两个词：闭不闭，在每一点附近求导就查得出。恰当不恰当，要在整个$M$上找一个$\eta$，查不完。先用容易的一条去筛，再问筛剩下的是不是都行。

多变量微积分里的四个词，照对照表各是其中一种。设$W$是$\R^3$的开集，$\vb F$是上面的光滑的场：

| $\vb F$在$W$上 | 对应的形式 |
| --- | --- |
| 旋度处处为零，是无旋场（irrotational field） | $\theta_{\vb F}$闭 |
| 是某个函数的梯度，有[标量势](lesson:math.vector-calculus.potentials#def-scalar-potential)（scalar potential） | $\theta_{\vb F}$恰当 |
| 散度处处为零，是无散场（divergence-free field） | $\Phi_{\vb F}$闭 |
| 是某个场的旋度，有[矢量势](lesson:math.vector-calculus.potentials#def-vector-potential)（vector potential） | $\Phi_{\vb F}$恰当 |

反例：${x\,\dd y-y\,\dd x}$的:term[外微分]{id="math.differential-geometry.exterior-derivative"}是${2\,\dd x\wedge\dd y}$，它不闭，所以在平面的任何一个非空开集上都不恰当。

边界情况：$\omega$恰当时，$\eta$不止一个。给$\eta$加上任何一个同次数的闭形式，$\dd\eta$不变。标量势可以差一个常数，矢量势可以差一个梯度，都是这件事。

### 庞加莱引理

[余切空间与 1 形式](lesson:math.differential-geometry.cotangent-spaces#thm-exact-necessary)留下一问：1 形式$\omega$处处满足${\partial_i\omega_j=\partial_j\omega_i}$，它就一定是某个函数的:term[微分]{id="math.differential-geometry.differential-of-function"}吗？换成现在的话，:term[闭形式]{id="math.differential-geometry.closed-form"}是不是都恰当？要看它定义在什么样的区域上。

::anchor{id="thm-poincare-lemma"}
**定理（:term[庞加莱引理]{id="math.differential-geometry.poincare-lemma"}，Poincaré lemma）**　设${k\ge1}$，$U$是$\R^n$的开集，并且是星形的（star-shaped）：$U$里有一点$p_0$，$U$的每一点和$p_0$的连线段都整个在$U$里。则$U$上的每个闭的$k$形式都在$U$上恰当。特别地，$\omega$是$U$上闭的 1 形式、$p_0$是原点时，令${f(x)=\int_0^1\omega_i(tx)\,x^i\,\dd t}$，$f$在$U$上光滑，并且${\dd f=\omega}$。

:::proof
**证明**：这里证${k=1}$。把坐标平移一下，可以设$p_0$是原点。这时${x\in U}$、${0\le t\le1}$就保证${tx\in U}$，积分有意义。

对$x^j$求偏导数，移到积分号里面。$\omega_i$光滑，被积函数和它的偏导数都连续，所以可以移，见[含参变量积分](lesson:math.analysis.parameter-integrals#thm-leibniz-rule)。于是

$$
\partial_jf(x)=\int_0^1\bigl(t\,x^i\,\partial_j\omega_i(tx)+\omega_j(tx)\bigr)\dd t .
$$

$\omega$是闭的，${\partial_j\omega_i=\partial_i\omega_j}$。换进去，被积函数就成了一个导数：

$$
t\,x^i\,\partial_i\omega_j(tx)+\omega_j(tx)=\frac{\dd}{\dd t}\bigl(t\,\omega_j(tx)\bigr).
$$

从$0$积到$1$，得到$\omega_j(x)$。所以${\partial_jf=\omega_j}$，也就是${\dd f=\omega}$。$f$的一阶偏导数都是光滑函数，所以$f$光滑。
:::

读法：$f(x)$是沿直线从中心走到$x$，把$\omega$一路报的数累加起来。每一点都要有这样一条直线，所以要星形。闭，保证换一条路去算也得到同样的增量。星形的例子和反例，见[标量势与矢量势](lesson:math.vector-calculus.potentials#def-star-shaped)。

它和[标量势的公式](lesson:math.vector-calculus.potentials#thm-scalar-potential)是同一个构造，差一个负号。那里照物理的习惯写${\vb F=-\nabla U}$，这里是${\theta_{\vb F}=\dd f}$。所以${U=-f}$。

一般的$k$，也沿从中心出发的线段积分。中心在原点时，先把位置$x$当作一支箭喂进第一个入口，再乘$t^{k-1}$积分：

$$
\eta_{i_2\cdots i_k}(x)=\int_0^1t^{k-1}\,x^i\,\omega_{i\,i_2\cdots i_k}(tx)\,\dd t .
$$

$\omega$闭时，${\dd\eta=\omega}$，证明见第 6 题。${k=1}$时它就是上面的$f$。

在$\R^3$里取${k=2}$，${\omega=\Phi_{\vb G}}$，它给出[标量势与矢量势](lesson:math.vector-calculus.potentials)第 5 题的矢量势。那一节只写了公式，验了两个例子，一般的证明也包含在第 6 题里。

流形上没有「直线」，用不着整块都像星形。任取一点，用一张:term[坐标卡]{id="math.differential-geometry.chart"}把它附近的一小块搬成$\R^n$里的球，球是星形的。

:term[外微分]{id="math.differential-geometry.exterior-derivative"}和:term[拉回]{id="math.differential-geometry.pullback"}可以交换，所以搬过去的闭形式还是闭的。在球上找到$\eta$，再把它搬回来就行。所以${k\ge1}$的闭形式在每一点附近都恰当。

能不能处处合成一个，要看整体的形状。去掉原点的平面上，看

$$
\omega=\frac{x\,\dd y-y\,\dd x}{x^2+y^2}.
$$

[保守场与路径无关](lesson:math.vector-calculus.conservative-fields)例 2 算过，它对应的场旋度处处为零，绕原点一圈的环量（circulation）却是$2\pi$。所以$\omega$是闭的，却不恰当。

高一次的例子在去掉原点的空间里：

$$
\frac{x\,\dd y\wedge\dd z+y\,\dd z\wedge\dd x+z\,\dd x\wedge\dd y}{(x^2+y^2+z^2)^{3/2}} .
$$

它对应平方反比的场，散度为零，穿过单位球面的通量（flux）却是$4\pi$。[标量势与矢量势](lesson:math.vector-calculus.potentials)第 6 题证过它没有矢量势，所以这个 2 形式闭而不恰当。

星形是充分的，不是必要的。${k=1}$时，平面和空间里的[单连通区域](lesson:math.vector-calculus.conservative-fields#def-simply-connected)（simply connected region）就够了，见[单连通区域上的判别法](lesson:math.vector-calculus.conservative-fields#thm-simply-connected)。次数高了，单连通不够：去掉原点的空间是单连通的，上面那个 2 形式仍不恰当。

闭而不恰当的形式有多少，说的是区域里有什么样的洞，次数不同，查的是不同的洞。这门学问叫德拉姆上同调（de Rham cohomology），这里不讲。

## 几何图像

![左右两幅图，画的是同一种气体的同一组状态。左边是 p-V 图，三条实线从左上往右下弯，右端依次标着 540 K、420 K、300 K，三条虚线更陡，下端依次标着 S₁、S₂、S₃。实线和虚线围成两行两列四个弯曲的细长格子，左上一格涂蓝色，右下一格涂绿色。右边是 T-S 图，三条水平的实线标着 540 K、420 K、300 K，三条竖直的虚线标着 S₁、S₂、S₃，围成四个一样大的矩形，左上一格涂蓝色，右下一格涂绿色。](equal-cells.svg)

气体是$1$摩尔单原子理想气体（monatomic ideal gas）。实线是等温线（isotherm）。虚线是可逆的绝热线（adiabat），沿它熵（entropy）不变，相邻两条的熵相差$\frac R2$，约$4.16$焦每开。

两幅图的比例取得一致：纸上同样大的面积，代表同样多的焦耳。$S$从哪里算起不要紧，所以横轴上没有标数。

右边每一格是$120$开乘$4.16$焦每开，约$499$焦。左边的格子又弯又细，每一格也是$499$焦。

两幅图画的是同一片状态，中间没有缺口。所以每一格的四条边，连同围住的状态，在两幅图上一一对应。例 2 说明面积为什么相等。

## 例题

### 例 1　哪里的空气自己转得最快

地面上的空气大体跟着地球转。赤道上每秒走约$465$米，越往两极走得越慢，极点处不动。要是盯着一小片空气，看它自己绕竖直方向转得多快，哪里最快？

用球坐标（spherical coordinates）$(r,\theta,\varphi)$，$\theta$从北极量起，$\varphi$往东增加。三个坐标方向上的单位向量记作$\vb e_r$、$\vb e_\theta$、$\vb e_\varphi$，依次指向上、南、东。场写成${\vb F=F_r\vb e_r+F_\theta\vb e_\theta+F_\varphi\vb e_\varphi}$。

(1) 用:term[外微分]{id="math.differential-geometry.exterior-derivative"}求$\nabla\times\vb F$沿这三个方向的分量。

(2) 设想空气完全跟着地球转，${F_\varphi=\Omega r\sin\theta}$，另两个分量是零，${\Omega=7.29\times10^{-5}}$弧度每秒。求旋度，比较赤道、北纬$30^\circ$、北极三处的竖直分量。

**为什么想到这么做**：求导的一步不挑坐标，难处只在翻译。先把$\vb F$翻译成 1 形式，用$r,\theta,\varphi$写出来。求外微分，再照对照表翻译回一支箭。

**推导**：(1) 先看三个坐标方向。[球坐标](lesson:math.vector-calculus.cylindrical-spherical#def-spherical)里，只让$\theta$每秒增加$1$弧度，点就走在半径为$r$的圆上。只让$\varphi$这样变，圆的半径是$r\sin\theta$。所以

$$
\partial_r=\vb e_r,\qquad \partial_\theta=r\,\vb e_\theta,\qquad \partial_\varphi=r\sin\theta\,\vb e_\varphi .
$$

为免和角$\theta$混淆，把$\theta_{\vb F}$改记作$\omega$。它对一支箭报点积，所以三个分量是${\vb F\cdot\partial_r}$、${\vb F\cdot\partial_\theta}$、${\vb F\cdot\partial_\varphi}$：

$$
\omega=F_r\,\dd r+rF_\theta\,\dd\theta+r\sin\theta\,F_\varphi\,\dd\varphi .
$$

求外微分，和直角坐标里一样，每一对坐标给出一个差：

$$
\begin{aligned}
\dd\omega={}&\Bigl(\pdv{(r\sin\theta F_\varphi)}{\theta}-\pdv{(rF_\theta)}{\varphi}\Bigr)\dd\theta\wedge\dd\varphi\\
&+\Bigl(\pdv{F_r}{\varphi}-\pdv{(r\sin\theta F_\varphi)}{r}\Bigr)\dd\varphi\wedge\dd r\\
&+\Bigl(\pdv{(rF_\theta)}{r}-\pdv{F_r}{\theta}\Bigr)\dd r\wedge\dd\theta .
\end{aligned}
$$

再翻译回去。记${\vb G=\nabla\times\vb F}$，则${\dd\omega=\Phi_{\vb G}}$，它对两支箭报${\vb G\cdot(\vb v\times\vb w)}$。$\vb e_r$、$\vb e_\theta$、$\vb e_\varphi$两两垂直，照这个次序成右手系，所以

$$
\begin{aligned}
\Phi_{\vb G}(\partial_\theta,\partial_\varphi)&=r^2\sin\theta\,G_r,\\
\Phi_{\vb G}(\partial_\varphi,\partial_r)&=r\sin\theta\,G_\theta,\\
\Phi_{\vb G}(\partial_r,\partial_\theta)&=r\,G_\varphi .
\end{aligned}
$$

左边的三个数就是$\dd\omega$的三个系数。地轴以外${r\sin\theta\ne0}$，各自除过去，得

$$
\begin{aligned}
G_r&=\frac1{r\sin\theta}\Bigl(\pdv{(\sin\theta F_\varphi)}{\theta}-\pdv{F_\theta}{\varphi}\Bigr),\\
G_\theta&=\frac1{r\sin\theta}\pdv{F_r}{\varphi}-\frac1r\pdv{(rF_\varphi)}{r},\\
G_\varphi&=\frac1r\Bigl(\pdv{(rF_\theta)}{r}-\pdv{F_r}{\theta}\Bigr).
\end{aligned}
$$

[柱坐标与球坐标下的梯度、散度和旋度](lesson:math.vector-calculus.curvilinear-coordinates#thm-curvilinear-curl)用别的办法也得到这三条。式子里的$r$和$\sin\theta$，全来自翻译。

(2) 这时${\omega=\Omega r^2\sin^2\theta\,\dd\varphi}$，

$$
\dd\omega=2\Omega r\sin^2\theta\,\dd r\wedge\dd\varphi+2\Omega r^2\sin\theta\cos\theta\,\dd\theta\wedge\dd\varphi .
$$

和上面三式比较，注意${\dd r\wedge\dd\varphi=-\dd\varphi\wedge\dd r}$，得到

$$
G_r=2\Omega\cos\theta,\qquad G_\theta=-2\Omega\sin\theta,\qquad G_\varphi=0 .
$$

竖直分量是$G_r$。赤道上${\theta=90^\circ}$，它是$0$。北纬$30^\circ$处${\theta=60^\circ}$，它是${\Omega=7.29\times10^{-5}}$每秒。北极处趋于${2\Omega\approx1.46\times10^{-4}}$每秒。

旋度是转动角速度的两倍，见[散度与旋度](lesson:math.vector-calculus.curl-divergence#def-curl)。所以走得最快的赤道空气，绕竖直方向一点不转，只是被带着走。极点处的空气没有走动，却一天原地转一圈。

题目问的「哪里最快」，答案是两极：离极点越近，绕竖直方向转得越快。南半球的竖直分量是负的，转的方向和北半球相反。

三个分量合起来，长度处处是$2\Omega$，方向处处平行于地轴。用直角坐标看更清楚：${\omega=\Omega\,(x\,\dd y-y\,\dd x)}$，${\dd\omega=2\Omega\,\dd x\wedge\dd y}$，系数是常数。各地看到的不同，是因为各地的「竖直」不同。

### 例 2　两张图上相等的面积

研究热机的人画两种图。一种横轴是体积$V$，竖轴是压强$p$。另一种横轴是熵$S$，竖轴是温度$T$。同一个循环，在两张图上形状完全不同，围出的面积却一样大。

一定量的气体，经历可逆过程（reversible process），只做体积变化的功。它的内能（internal energy）$U$满足${\dd U=T\,\dd S-p\,\dd V}$，见[克劳修斯不等式与熵](lesson:physics.thermal-physics.entropy#thm-fundamental-relation)，这里当作已知。

(1) 说明两块面积为什么相等。

(2) 用$(T,V)$作坐标，把两样东西联系起来：温度不变时熵随体积变得多快，体积不变时压强随温度变得多快。

**为什么想到这么做**：气体的状态由两个数定下，全体状态是一个二维流形。$U,T,S,p,V$都是上面的函数，设它们光滑。基本方程是 1 形式的等式。左边是恰当的，再求一次:term[外微分]{id="math.differential-geometry.exterior-derivative"}就消失，剩下的正好是画在轴上的四个量。

**推导**：(1) 两边求外微分。由乘积法则，${\dd(T\,\dd S)=\dd T\wedge\dd S}$，${\dd(p\,\dd V)=\dd p\wedge\dd V}$。左边是${\dd(\dd U)=0}$，所以

$$
\dd T\wedge\dd S=\dd p\wedge\dd V .
$$

这是两个 2 形式的等式。取一片状态，循环和它围住的状态都在里面。设$(V,p)$和$(S,T)$在这片状态上都能当坐标。由[有向面积元的换法](lesson:math.differential-geometry.differential-forms#thm-area-form)，从$(V,p)$换到$(S,T)$的雅可比行列式（Jacobian determinant）处处是$1$。

再由[重积分的换元公式](lesson:math.vector-calculus.change-of-variables#thm-change-of-variables)，同一片状态画在两张图上，面积相等。从一张图到另一张图，点是一一对应的，来回都连续。循环围住的状态又都在里面，所以两张图上围住的是同样的状态，两块面积相等。行列式又是正的，所以在一张图上顺时针走的循环，在另一张图上也顺时针。

要是围住的地方有缺口，单凭这个 2 形式的等式，推不出面积相等，也推不出转向相同。

$p$-$V$图上的面积是一圈的净功。$T$-$S$图上的面积是一圈净吸的热。一圈下来内能还原，两个数本来就该相等。2 形式的等式说得更细：不必等一圈走完，不论多小的一格，两边都一样大。

(2) 在坐标$(T,V)$下，

$$
\dd T\wedge\dd S=\dd T\wedge\Bigl(\pdv ST\,\dd T+\pdv SV\,\dd V\Bigr)=\pdv SV\,\dd T\wedge\dd V .
$$

同样，$\dd p$里只有含$\dd T$的一项留下来，${\dd p\wedge\dd V=\pdv pT\,\dd T\wedge\dd V}$。系数相等：

$$
\pdv SV\bigg|_T=\pdv pT\bigg|_V .
$$

竖线右下角写的是不变的量。左边很难量：温度不变时让气体膨胀，熵增加得多快。右边容易量：把体积封死，加热时压强升得多快。

热学里它是[麦克斯韦关系](lesson:physics.thermal-physics.maxwell-relations#thm-maxwell)（Maxwell relations）中的一条。那里要先造一个新的函数，再交换求偏导数的次序。这里没有造新的函数，换一组坐标去读同一个 2 形式就行。换成别的坐标，还能读出另外几条。

## 常见误区

- 「${\dd\omega=0}$，说明$\omega$处处不变。」函数的导数处处是零，在连成一片的区域上它是常数。形式不是这样。${y\,\dd x+x\,\dd y=\dd(xy)}$是:term[闭形式]{id="math.differential-geometry.closed-form"}，系数却处处在变。
- 「记号写成$\dd\theta$，就是某个函数的:term[微分]{id="math.differential-geometry.differential-of-function"}，所以恰当。」去掉原点的平面上，极坐标给出的$\dd\theta$确实是一个:term[1 形式]{id="math.differential-geometry.one-form"}。可是整片上没有光滑的函数$\theta$，绕一圈它要多出$2\pi$。
