---
id: math.differential-geometry.lie-derivative
title: |
  李导数与基灵向量场
goal: |
  会计算李导数，用基灵方程找出度量的对称性（基灵向量场），并由它写出沿测地线不变的量。
prerequisites: [math.differential-geometry.tensor-covariant-derivative, math.differential-geometry.geodesics-on-manifolds]
minutes: 122
summary: |
  沿流搬回来再求导；度规的李导数为零，就有沿测地线不变的量。
status: reviewed
---

## 这一节要回答的问题

北美大陆上有上千个卫星定位的测站。照全球统一的参考架来量，纽芬兰的一个每年往西北挪约$1.9$厘米。黄刀镇的一个往西南挪约$2.0$厘米，佛罗里达的一个往西挪约$1.1$厘米。

快慢不同，方向也不同。地质学家却说，这块大陆的内部几乎没有变形，只是整块在挪。凭什么这样说？

## 讲解

### 各处速度不同，也可以没有变形

先看平地上不大的一块。测站的速度合起来，是平面上的一个:term[向量场]{id="math.differential-geometry.vector-field"}（vector field）$X$。取直角坐标，用平常的点积，所以$X_i$和$X^i$是同一个数。

取两个挨得很近的测站，从前一个指到后一个的小箭记作$w$。箭的两头各走各的，所以箭每年的改变，第$j$个分量近似是$w^i\,\partial_iX_j$。

有没有变形，看距离变不变。距离的平方每年的改变，近似是

$$
2\,w^j\,w^i\,\partial_iX_j=w^iw^j\,(\partial_iX_j+\partial_jX_i).
$$

要每个方向上的距离都不变，恰好就是${\partial_iX_j+\partial_jX_i=0}$。这个条件没有说$X$处处相同。例如取三个常数，令

$$
X=(a-\omega y)\,\partial_x+(b+\omega x)\,\partial_y .
$$

${\partial_xX_x}$和${\partial_yX_y}$都是零，${\partial_xX_y+\partial_yX_x=\omega-\omega=0}$。所以它没有变形。

${\omega\ne0}$时，$\bigl(-\frac b\omega,\frac a\omega\bigr)$那一点不动，别的点都绕着它转。离得越远，走得越快，方向也跟着位置变。

地面是球面，道理一样，只是转动绕着过地心的轴。

::anchor{id="def-euler-pole"}
设一块板贴着球面，整块绕过球心的一根轴转动，不变形。转轴穿出球面的点叫作这个运动的欧拉极（Euler pole）。

读法：从地球外面正对着这一点看，板像唱片上的一块，绕着它转。这一点不必在板上。一动不动的板没有欧拉极。

轴穿出球面两次，两点都是欧拉极。板上一点的速率，是转动的角速度乘上它到转轴的距离。测站离欧拉极的角距离记作$\Theta$，球面半径是$a$，这个距离就是$a\sin\Theta$。

照同一个参考架，北美这块板的一个欧拉极，约在南纬$5^\circ$、西经$88^\circ$，秘鲁西北角以西的海上。每一百万年约转$0.19^\circ$。大陆内部测站的水平速度，扣掉这一个转动以后，剩下的多数不到每年$1$毫米。

这就是地质学家的根据。看的不是速度相不相同，而是距离变不变。

用经纬度作坐标，球面的$g_{ij}$随点变，$\partial_iX_j+\partial_jX_i$就不管用了。要找一个在任何:term[光滑流形]{id="math.differential-geometry.smooth-manifold"}（smooth manifold）上都说得出的写法。

### 搬回来，再求导

板上一点$p$处有两支小箭$v$、$w$，板带着它们走。$X$的:term[流]{id="math.differential-geometry.flow"}（flow）是$\phi_t$。走了$t$以后，两支箭到了$\phi_t(p)$，成了

$$
\dd(\phi_t)_p(v),\qquad \dd(\phi_t)_p(w).
$$

拿:term[度规]{id="math.differential-geometry.pseudo-riemannian-metric"}（metric tensor）$g$在那里量，得到一个数。照:term[拉回]{id="math.differential-geometry.pullback"}（pullback）的[定义](lesson:math.differential-geometry.tensor-fields#def-pullback-tensor)，这正是$\phi_t^*g$在$p$处对原来的两支箭报的数。

$\phi_t^*g$跟着$t$变。可是在$p$处，它吃的一直是$T_pM$里的箭，所以对$t$求导没有障碍。别的:term[张量场]{id="math.differential-geometry.tensor-field"}（tensor field）也这样做。

::anchor{id="def-lie-derivative"}
设$X$是:term[光滑流形]{id="math.differential-geometry.smooth-manifold"}$M$上的:term[向量场]{id="math.differential-geometry.vector-field"}，流是$\phi_t$，$p\in M$。对$M$上的$(0,s)$型张量场$T$，令${(\Lie_XT)_p=\frac{\dd}{\dd t}\,(\phi_t^*T)_p\Big\vert_{t=0}}$，${s=0}$时$T$是光滑函数，${\phi_t^*T=T\circ\phi_t}$。对$M$上的向量场$Y$，令${(\Lie_XY)_p=\frac{\dd}{\dd t}\,\dd(\phi_{-t})_{\phi_t(p)}\bigl(Y_{\phi_t(p)}\bigr)\Big\vert_{t=0}}$。这样得到的$\Lie_XT$、$\Lie_XY$，分别叫作$T$、$Y$沿$X$的:term[李导数]{id="math.differential-geometry.lie-derivative"}（Lie derivative）。

读法：顺着$X$走一小段，把那里的东西搬回$p$，看它变得多快。

正负号怎样记？两条都是把$\phi_t(p)$处的东西搬回$p$。$T$是吃箭的，把$p$处的箭送过去给它量，就等于把它搬了回来，用$\phi_t$。$Y$自己是箭，要倒着送回来，用$\phi_{-t}$。

$X$不必完备（complete）。由[流的性质](lesson:math.differential-geometry.vector-fields-flows#thm-flow) (1)，在$p$附近的一小片开集（open set）上，$\lvert t\rvert$够小时$\phi_t$都有定义。它对时间和点又是光滑的。求${t=0}$处的导数，只用到这一小段时间、这一小片地方。

固定$p$，搬回来的东西都在同一个向量空间（vector space）里。相减、取极限，得到的还是$(0,s)$型的:term[张量]{id="math.differential-geometry.tensor"}（tensor），或者还是:term[切向量]{id="math.differential-geometry.tangent-vector"}（tangent vector）。

它的分量，是时间和点的光滑函数对$t$的导数，所以随点光滑地变。因此$\Lie_XT$是$(0,s)$型张量场，$\Lie_XY$是向量场。

最简单的是函数$f$。跟着流走，量$f(\phi_t(p))$在出发那一刻变得多快，这正是$f$沿$X$的变化率。所以${\Lie_Xf=Xf}$。

为什么非要搬回来？在实数轴上取${X=x\,\partial_x}$，取:term[1 形式]{id="math.differential-geometry.one-form"}（one-form）${T=\dd x}$。它的分量处处是$1$，直接拿两处的分量相减，得到零。

只看${x>0}$，换坐标${y=\ln x}$。这时${X=\partial_y}$，${\dd x=e^y\,\dd y}$。分量$e^y$沿$X$在变，两张卡的答案对不上。

照定义来算，${\phi_t(x)=e^tx}$，${\phi_t^*\dd x=e^t\,\dd x}$。所以${\Lie_X\dd x=\dd x}$，用哪张卡算都是它。流把两点拉开，尺子照旧，量出的长度就在涨。

带上标的别的型，也能沿$\phi_t$搬回来，照样求导。这一节只用到上面两种。

::anchor{id="thm-lie-invariance"}
**定理（李导数为零，就是流不改变它）**　设$X$是光滑流形$M$上的向量场，流是$\phi_t$，$T$是$M$上的$(0,s)$型张量场。则在$M$上处处${\Lie_XT=0}$，当且仅当对每个$t$，在$\phi_t$有定义的每一点都有${\phi_t^*T=T}$。

:::proof
**证明**：若${\phi_t^*T=T}$总成立，导数就是零。反过来，固定$p$，让$t$在有定义的区间里变。

$h$很小时，在$p$附近${\phi_{t+h}=\phi_h\circ\phi_t}$。所以沿$\phi_{t+h}$拉回，就是先沿$\phi_h$拉回，再沿$\phi_t$拉回。

对$h$求导，在${h=0}$处取值。$\phi_t$的:term[切映射]{id="math.differential-geometry.differential-of-map"}（differential）和$h$无关，于是

$$
\frac{\dd}{\dd t}\,(\phi_t^*T)_p=\bigl(\phi_t^*(\Lie_XT)\bigr)_p .
$$

右边处处是零，所以$(\phi_t^*T)_p$不随$t$变。${t=0}$时它是$T_p$，所以一直是$T_p$。
:::

读法：每一刻的变化率都是零，走多久也不会变。

### 对向量场，它就是李括号

::anchor{id="thm-lie-bracket"}
**定理（向量场的:term[李导数]{id="math.differential-geometry.lie-derivative"}）**　设$X$、$Y$是:term[光滑流形]{id="math.differential-geometry.smooth-manifold"}上的:term[向量场]{id="math.differential-geometry.vector-field"}，则${\Lie_XY=[X,Y]}$，右边是:term[李括号]{id="math.differential-geometry.lie-bracket"}（Lie bracket）。

:::proof
**证明**：取含$p$的一张:term[坐标卡]{id="math.differential-geometry.chart"}（coordinate chart），把:term[流]{id="math.differential-geometry.flow"}写成$\phi_t^k(x)$。令${B(t)^k{}_i=\partial_i\phi_t^k}$，在$p$处取值，它是$\dd(\phi_t)_p$的矩阵。

$\phi_0$是恒等映射，所以$B(0)$是单位矩阵$I$。$\phi_t^k(x)$是$(t,x)$的光滑函数，偏导数可以换次序。在${t=0}$处，它对$t$的导数是$X^k$。所以${B'(0)^k{}_i=\partial_iX^k}$。

$\dd(\phi_{-t})_{\phi_t(p)}$是$\dd(\phi_t)_p$的逆，矩阵记作$A(t)$。对${A(t)B(t)=I}$求导，在${t=0}$处得${A'(0)=-B'(0)}$。

搬回来的箭，第$k$个分量是$A(t)^k{}_i\,Y^i(\phi_t(p))$。在${t=0}$处求导，

$$
-\,Y^i\,\partial_iX^k+X^i\,\partial_iY^k .
$$

这正是$[X,Y]$的[第$k$个分量](lesson:math.differential-geometry.vector-fields-flows#thm-bracket-formula)。
:::

读法：李括号有了新的意思。它就是站在$p$，看$Y$被$X$的流搬回来以后，变得多快。

[李括号的几何意义](lesson:math.differential-geometry.vector-fields-flows#thm-bracket-gap)里，四步的次序是先$X$后$Y$，缺口是${t^2[X,Y]}$。这里的正负号要和它合得上。拿那里的一对场来对：${X=\partial_x}$，${Y=x\,\partial_y}$。

$X$的流是往右平移$t$，送箭时分量不变。搬回来的箭是${(x+t)\,\partial_y}$，导数是$\partial_y$，就是$[X,Y]$。

把两个场对调。$x\,\partial_y$的流是${(x,y)\mapsto(x,\,y+tx)}$。把$\partial_x$倒着送回来，得${\partial_x-t\,\partial_y}$。导数是$-\partial_y$，也对。

第二个例子里，$\partial_x$的分量处处相同，李导数却不是零。变化全来自$\phi_{-t}$，也就是$X$在附近怎样变。

由李括号的性质，${\Lie_YX=-\Lie_XY}$，${\Lie_XX=0}$。[两个流可交换](lesson:math.differential-geometry.vector-fields-flows#thm-commuting-flows)的条件，现在可以念成：$Y$沿$X$的李导数处处为零。

### 用分量来算

每次都去解:term[流]{id="math.differential-geometry.flow"}，太费事。对吃箭的:term[张量场]{id="math.differential-geometry.tensor-field"}，也有不用流的式子。

::anchor{id="thm-lie-formula"}
**定理（:term[李导数]{id="math.differential-geometry.lie-derivative"}写成分量）**　设$X$是$n$维:term[光滑流形]{id="math.differential-geometry.smooth-manifold"}上的:term[向量场]{id="math.differential-geometry.vector-field"}，$\omega$是:term[1 形式]{id="math.differential-geometry.one-form"}，$T$是$(0,2)$型张量场。在每张:term[坐标卡]{id="math.differential-geometry.chart"}里，(1) ${(\Lie_X\omega)_i=X^k\,\partial_k\omega_i+\omega_k\,\partial_iX^k}$；(2) ${(\Lie_XT)_{ij}=X^k\,\partial_kT_{ij}+T_{kj}\,\partial_iX^k+T_{ik}\,\partial_jX^k}$。

:::proof
**证明思路**：先写 1 形式。搬回来以后的分量是${\partial_i\phi_t^k\cdot\omega_k(\phi_t(p))}$。和上一个证明一样，${t=0}$时第一个因子是单位矩阵，对$t$的导数是$\partial_iX^k$。照乘积求导，第二个因子给出$X^k\,\partial_k\omega_i$，第一个给出$\omega_k\,\partial_iX^k$。

两个下标时有两个$\partial_i\phi_t^k$这样的因子，各出一项。完整的见第 5 题。
:::

读法：第一项是分量自己沿$X$的变化。后面每个下标补一项，记的是箭被流拉长、转向。

例子：平面上取${X=x\,\partial_y}$，${\omega=\dd y}$。$\omega$的分量是常数，第一项没有。$\dd x$的系数是${\omega_y\,\partial_xX^y=1}$，另一个系数是零。所以${\Lie_X\dd y=\dd x}$。

$\partial_x$本来是水平的，$\dd y$对它报零。它被流带歪，往上翘了，$\dd y$就开始报数。

向量场的${X^i\partial_iY^k-Y^i\partial_iX^k}$也是这个样子，只是补的一项是减。所以李导数是下标加、上标减。[协变导数](lesson:math.differential-geometry.tensor-covariant-derivative#thm-tensor-derivative-formula)正好相反，上标加、下标减，两边别记混。

边界情况：$X$的分量在这张卡里全是常数时，补的项都没有了，$\Lie_X$就是$X^k\,\partial_k$作用在分量上。特别地，${X=\partial_1}$时，$\Lie_X$就是对$x^1$求偏导数。

对函数和向量场，已经会算了。把$T$喂满，也有乘积的求导法则。

::anchor{id="thm-lie-leibniz"}
**定理（李导数的乘积法则）**　设$X$、$Y$、$Z$是光滑流形上的向量场，$T$是$(0,2)$型张量场，则${X\bigl(T(Y,Z)\bigr)=(\Lie_XT)(Y,Z)+T([X,Y],Z)+T(Y,[X,Z])}$。

读法：报出的数沿$X$在变，来源有三份。张量场自己一份，喂进去的$Y$、$Z$各一份。证明见第 5 题。

李导数和:term[协变导数]{id="math.differential-geometry.covariant-derivative"}（covariant derivative）都是「搬回来再求导」，搬法不同。逐条比一比：

| | $\Lie_XT$ | $\nabla_XT$ |
| --- | --- | --- |
| 事先要有 | 光滑流形就够 | 还要选一个:term[联络]{id="math.differential-geometry.connection"}（connection） |
| 怎样搬回来 | 用$X$的流 | 沿曲线:term[平行移动]{id="math.differential-geometry.parallel-transport"}（parallel transport） |
| 对$X$要知道 | $X$在$p$附近的样子 | 只要$p$处的一支箭 |
| $X$换成$fX$ | 一般多出含$f$的偏导数的项 | 只乘上$f$ |
| 作用在:term[度规]{id="math.differential-geometry.pseudo-riemannian-metric"}$g$上 | 为零是例外，说明有对称性 | 联络与$g$相容时总是零 |

第四行的多出项，拿向量场来看：${[fX,Y]=f\,[X,Y]-(Yf)\,X}$。所以$\Lie$不能当联络用，「$Y$朝某支箭的方向变得多快」这种话，它答不了。

两者也有关系。联络无挠（torsion-free）时，${\Lie_XY=\nabla_XY-\nabla_YX}$。

### 度规变了多少

回到板块。要的写法就是$\Lie_Xg$，它报的是带着走的箭，两两的内积变得多快。有了:term[度规]{id="math.differential-geometry.pseudo-riemannian-metric"}，它还有一个短的式子。

::anchor{id="thm-killing-equation"}
**定理（度规的:term[李导数]{id="math.differential-geometry.lie-derivative"}）**　设$g$是:term[光滑流形]{id="math.differential-geometry.smooth-manifold"}$M$上的度规，正定不正定都行，$\nabla$是它的:term[列维-奇维塔联络]{id="math.differential-geometry.levi-civita-connection"}（Levi-Civita connection），$X$是$M$上的:term[向量场]{id="math.differential-geometry.vector-field"}，${X_i=g_{ij}X^j}$。则在每张:term[坐标卡]{id="math.differential-geometry.chart"}里${(\Lie_Xg)_{ij}=\nabla_iX_j+\nabla_jX_i}$。

:::proof
**证明**：两边都是:term[张量场]{id="math.differential-geometry.tensor-field"}的分量，所以在每一点$p$，[在一张卡里验证就够](lesson:math.differential-geometry.tensor-fields#thm-tensor-equation)。取[$p$处${\Gamma=0}$的坐标](lesson:math.differential-geometry.tensor-covariant-derivative#thm-coordinates-at-point)，那里$g_{ij}$的一阶偏导数全是零。

在$p$处，李导数的分量式只剩两项：

$$
(\Lie_Xg)_{ij}=g_{kj}\,\partial_iX^k+g_{ik}\,\partial_jX^k .
$$

$\Gamma$在这一点又是零，所以$\partial_iX^k$就是$\nabla_iX^k$。降指标和$\nabla$可以交换，所以${g_{kj}\nabla_iX^k=\nabla_iX_j}$。另一项一样。
:::

读法：平地上的${\partial_iX_j+\partial_jX_i}$，把偏导数换成:term[协变导数]{id="math.differential-geometry.covariant-derivative"}，到处都能用。

带着走的箭$v$，长度的平方变得多快，就是${(\Lie_Xg)(v,v)}$。此刻长度是$1$的箭，长度变得多快，是它的一半，因为平方求导多出一个$2$。

::anchor{id="def-strain-rate"}
设$g$是流形上的:term[黎曼度量]{id="math.differential-geometry.riemannian-metric"}（Riemannian metric），$X$是物质流动的速度场。对称的张量场${e=\frac12\Lie_Xg}$，分量是${e_{ij}=\frac12(\nabla_iX_j+\nabla_jX_i)}$，叫作应变率（strain rate）。

读法：带着走的箭$v$，每单位时间伸长的比例，在这一刻是${\frac{e(v,v)}{g(v,v)}}$。它是负的，就是在缩短。应变率处处是零，就是没有变形。冰川、地壳的变形都用它来记。

$\nabla_iX_j$还有反对称的一半，它记的是小块在怎样转，不进应变率。所以光看速度的偏导数不是零，不能说有变形。

拿[张量的协变导数](lesson:math.differential-geometry.tensor-covariant-derivative)开头的南风来试。那里${v^\lambda=\frac va}$，${v^\varphi=0}$，度量是${a^2\,\dd\lambda^2+a^2\cos^2\lambda\,\dd\varphi^2}$。照分量式，只有一个分量不是零：

$$
(\Lie_vg)_{\varphi\varphi}=\frac va\,\partial_\lambda(a^2\cos^2\lambda)=-2av\sin\lambda\cos\lambda .
$$

除以$2g_{\varphi\varphi}$，东西方向每单位时间缩短的比例是$\frac{v\tan\lambda}a$。那里算出的空气堆积，就是从这里来的。一般地，${g^{ij}e_{ij}=\nabla_iX^i}$，各个方向的伸缩加起来，是:term[散度]{id="math.differential-geometry.covariant-divergence"}（divergence）。

### 基灵向量场

::anchor{id="def-killing-field"}
设$g$是:term[光滑流形]{id="math.differential-geometry.smooth-manifold"}$M$上的:term[度规]{id="math.differential-geometry.pseudo-riemannian-metric"}，正定不正定都行，$\xi$是$M$上的:term[向量场]{id="math.differential-geometry.vector-field"}。若处处${\Lie_\xi g=0}$，就说$\xi$是$g$的:term[基灵向量场]{id="math.differential-geometry.killing-field"}（Killing vector field）。写成分量，条件是${\nabla_i\xi_j+\nabla_j\xi_i=0}$，叫作:term[基灵方程]{id="math.differential-geometry.killing-equation"}（Killing equation），其中${\xi_j=g_{jk}\xi^k}$，$\nabla$是$g$的:term[列维-奇维塔联络]{id="math.differential-geometry.levi-civita-connection"}。

读法：顺着$\xi$流动，尺子量出的一切都不变。名字来自德国数学家基灵（Wilhelm Killing），他在 1892 年的文章里写下了这个方程。

::anchor{id="thm-killing-flow"}
**定理（基灵向量场的流）**　设$g$是$M$上的度规，$\xi$是$M$上的向量场，:term[流]{id="math.differential-geometry.flow"}是$\phi_t$，$U_t$是$\phi_t$有定义的点的全体。则$\xi$是基灵向量场，当且仅当对每个$t$，$\phi_t$都是$U_t$到$U_{-t}$的:term[等距]{id="math.differential-geometry.isometry"}（isometry），两边都用$g$来量。

:::proof
**证明**：由[流的性质](lesson:math.differential-geometry.vector-fields-flows#thm-flow) (3)，$\phi_t$是$U_t$到$U_{-t}$的:term[微分同胚]{id="math.differential-geometry.diffeomorphism"}（diffeomorphism）。它是等距，就是在$U_t$上${\phi_t^*g=g}$。由[李导数为零，就是流不改变它](lesson:math.differential-geometry.lie-derivative#thm-lie-invariance)，取${T=g}$，这对每个$t$成立，当且仅当处处${\Lie_\xi g=0}$。
:::

读法：基灵方程处处成立，恰好就是沿$\xi$不论走多久都是等距。

为什么要这个概念：对称性本来是一整族映射，要一个一个去查。现在只要一个向量场，查一个对$\xi$是线性的方程。

等距保持列维-奇维塔联络，也保持:term[平行移动]{id="math.differential-geometry.parallel-transport"}（parallel transport），见[列维-奇维塔联络](lesson:math.differential-geometry.levi-civita-connection)第 5 题（3）。那里是整个$M$到自己的映射，两片开集之间道理一样。所以$\phi_t$把:term[测地线]{id="math.differential-geometry.geodesic"}（geodesic）送成测地线。

有的基灵向量场，看一眼度规就知道。

::anchor{id="thm-killing-coordinate"}
**定理（度规里不出现的坐标）**　设$g$是$n$维光滑流形$M$上的度规。(1) 在一张:term[坐标卡]{id="math.differential-geometry.chart"}里，坐标场$\partial_1$是这片开集上的基灵向量场，当且仅当全部分量$g_{ij}$对$x^1$的偏导数都是零。(2) 设$\xi$是$M$上的基灵向量场，${\xi_p\ne0}$，则有含$p$的坐标卡，使在这张卡里${\xi=\partial_1}$。

读法：某个坐标在每个$g_{ij}$里都不出现，沿这个坐标平移就是对称性。反过来，在箭不为零的地方，附近总能找到这样一个坐标。

:::proof
**证明**：(1) $\partial_1$的分量是常数，所以${(\Lie_{\partial_1}g)_{ij}=\partial_1g_{ij}}$。

(2) 取含$p$的一张卡$y^1,\dots,y^n$，使$p$的坐标全是零。必要时作一次线性换元，使$\xi_p$是$y^1$的坐标场在$p$处的箭。

从坐标是$(0,x^2,\dots,x^n)$的点出发，沿$\xi$走时间$x^1$。到达的点记作$F(x^1,\dots,x^n)$。

在原点，$F$对$x^1$的偏导数是$\xi_p$。它对其余各个坐标的偏导数，是相应的坐标场在$p$处的箭。所以雅可比矩阵（Jacobian matrix）是单位矩阵。

由[光滑的反函数定理](lesson:math.differential-geometry.manifolds#thm-smooth-inverse)，$x^1,\dots,x^n$是$p$附近的坐标。只让$x^1$变，就是沿$\xi$的流走，所以${\xi=\partial_1}$。
:::

平地的点积里，$x$、$y$都不出现，两个平移都是。换成极坐标（polar coordinates），${\dd\rho^2+\rho^2\,\dd\psi^2}$里不出现$\psi$，所以绕原点的转动也是。

反例：平面上的${X=x\,\partial_x+y\,\partial_y}$。${\partial_iX_j}$是单位矩阵，所以${\Lie_Xg=2g}$，不是零。它的流是以原点为中心的放大。

同一个场放到:term[双曲半平面]{id="math.differential-geometry.hyperbolic-half-plane"}（hyperbolic half-plane）上，却是基灵向量场。那里的度量是${\frac{\dd x^2+\dd y^2}{y^2}}$。放大是等距，[黎曼度量](lesson:math.differential-geometry.riemannian-metrics)第 6 题（3）证过。所以是不是基灵向量场，要连着度规一起说。

边界情况：恒为零的场总是基灵向量场，它的流一动不动。别的基灵向量场也可以在个别点上是零，例如转动的中心。

### 沿测地线不变的量

[流形上的测地线](lesson:math.differential-geometry.geodesics-on-manifolds)的两道例题，各碰上一个沿路不变的量。:term[双曲半平面]{id="math.differential-geometry.hyperbolic-half-plane"}上是$\frac{x'}{y^2}$，斜坡上的海啸是$\frac{\sin\psi}{\sqrt h}$。两处的$g_{ij}$里都没有$x$。现在看得出来，$\partial_x$都是:term[基灵向量场]{id="math.differential-geometry.killing-field"}。

::anchor{id="thm-killing-conserved"}
**定理（基灵向量场给出测地线的不变量）**　设$g$是:term[光滑流形]{id="math.differential-geometry.smooth-manifold"}$M$上的:term[度规]{id="math.differential-geometry.pseudo-riemannian-metric"}，正定不正定都行，$\xi$是$g$的基灵向量场，${\gamma:I\to M}$是$g$的:term[测地线]{id="math.differential-geometry.geodesic"}。则$g(\xi,\gamma')$在$I$上是常数。特别地，在一张:term[坐标卡]{id="math.differential-geometry.chart"}里，若全部$g_{ij}$对$x^1$的偏导数都是零，则在整段落在这张卡里的测地线上，${g_{1j}\,(x^j)'}$是常数。

:::proof
**证明**：由[相容的那条定理](lesson:math.differential-geometry.levi-civita-connection#thm-compatible-parallel) (b)，

$$
\bigl(g(\xi,\gamma')\bigr)'=g\Bigl(\frac{D\xi}{\dd t},\gamma'\Bigr)+g\Bigl(\xi,\frac{D\gamma'}{\dd t}\Bigr).
$$

$\gamma$是测地线，所以后一项是零。沿曲线，${\Bigl(\frac{D\xi}{\dd t}\Bigr)^k=(x^i)'\,\nabla_i\xi^k}$，降下指标，前一项是${(x^i)'(x^j)'\,\nabla_i\xi_j}$。

$(x^i)'(x^j)'$对调$i$、$j$不变。所以把$\nabla_i\xi_j$换成它和$\nabla_j\xi_i$的平均，和不变：

$$
(x^i)'(x^j)'\,\nabla_i\xi_j=\tfrac12\,(x^i)'(x^j)'\,(\nabla_i\xi_j+\nabla_j\xi_i)=0 .
$$

末一步是:term[基灵方程]{id="math.differential-geometry.killing-equation"}。导数处处是零，$I$是区间，所以$g(\xi,\gamma')$是常数。

再看坐标里的特例。$x^1$不在度规里出现，所以$\partial_1$是基灵向量场，而${g(\partial_1,\gamma')=g_{1j}\,(x^j)'}$。
:::

读法：每有一个对称性，直着走的时候就有一个数一路不变。这个数是速度和$\xi$的内积。

证明里没有除以长度，也没有用到正定。所以:term[不定度规]{id="math.differential-geometry.indefinite-metric"}（indefinite metric）照样成立，:term[零测地线]{id="math.differential-geometry.null-geodesic"}（null geodesic）也算在内。广义相对论里，绕一颗球形的星运动的物体和光，各有不变的能量、:term[角动量]{id="physics.newtonian-mechanics.angular-momentum"}（angular momentum）。用的就是这一条，见[史瓦西解](lesson:physics.general-relativity.schwarzschild-solution)。

两道例题的量，一步就写得出来。双曲半平面上，${g(\partial_x,\gamma')=\frac{x'}{y^2}}$。斜坡上，度量是${\frac{\dd x^2+\dd y^2}{g_0h}}$，$h$是水深，$g_0$是重力加速度。这时${g(\partial_x,\gamma')=\frac{x'}{g_0h}}$，按时间走时${x'=\sqrt{g_0h}\,\sin\psi}$，代进去就是$\frac{\sin\psi}{\sqrt h}$的常数倍。

两个条件都不能少。

- $\gamma$要是测地线，按测地线自己的参数走。同一条路换成忽快忽慢，$\gamma'$的长短在变，$g(\xi,\gamma')$一般就不是常数。
- $\xi$要是基灵向量场。平面上沿直线匀速走，对${X=x\,\partial_x+y\,\partial_y}$，$g(X,\gamma')$的导数是${\lvert\gamma'\rvert^2}$，一路在增加。

由不变的量倒推测地线，也不行。双曲半平面上沿水平线${y=1}$匀速走，$\frac{x'}{y^2}$是常数，可是水平线不是测地线。有一个量不变，不说明走得直。

### 一共能有多少

::anchor{id="thm-killing-algebra"}
**定理（:term[基灵向量场]{id="math.differential-geometry.killing-field"}的全体）**　设$g$是$n$维:term[光滑流形]{id="math.differential-geometry.smooth-manifold"}$M$上的:term[度规]{id="math.differential-geometry.pseudo-riemannian-metric"}，正定不正定都行。(1) 若$\xi$、$\eta$是基灵向量场，$a$、$b$是常数，则${a\xi+b\eta}$和:term[李括号]{id="math.differential-geometry.lie-bracket"}$[\xi,\eta]$也是基灵向量场。(2) 若$M$的任意两点都有分段光滑曲线（piecewise smooth curve）相连，则线性无关的基灵向量场至多有$\frac{n(n+1)}2$个，这里的线性组合只用常数作系数。

:::proof
**证明思路**：(1) :term[基灵方程]{id="math.differential-geometry.killing-equation"}对$\xi$是线性的，系数是常数时没有别的项。李括号的一半见第 5 题（4）。

(2) 取一点$p$，只看$p$处。$\xi_i$是$n$个数。$\nabla_i\xi_j$的两个指标对调就变号，只有$\frac{n(n-1)}2$个数是自由的。加起来是$\frac{n(n+1)}2$个。

剩下要说明，这些数定下整个$\xi$。两个场在$p$处的这些数相同，相减就全是零，所以只要看它们全是零的情形。这时$\xi$的:term[流]{id="math.differential-geometry.flow"}$\phi_t$让$p$不动。

$\phi_t$在$p$处的:term[切映射]{id="math.differential-geometry.differential-of-map"}，矩阵记作$B(t)$。照[向量场的李导数](lesson:math.differential-geometry.lie-derivative#thm-lie-bracket)那条定理的证明，$B'(0)$的元素是$\partial_i\xi^k$。那里$\xi$是零，$\Gamma$的一项没有了，所以这些元素就是$\nabla_i\xi^k$，也是零。$p$又不动，所以${B(t+h)=B(h)\,B(t)}$，$B(t)$的导数一直是零，它一直是单位矩阵。

$\phi_t$又是:term[等距]{id="math.differential-geometry.isometry"}，把从$p$出发的:term[测地线]{id="math.differential-geometry.geodesic"}送成初速度相同的测地线，也就是它自己。由[用指数映射作坐标](lesson:math.differential-geometry.geodesics-on-manifolds#def-normal-coordinates)的定理，$p$附近的每一点都在这样一条测地线上。所以$p$附近的点都不动，$\xi$在那里是零。

再从$p$沿曲线推到别的点，一路上$\xi$、$\nabla\xi$都连续地变。取它们一路全为零的最长的一截，由连续性，末端那一点上也全为零。刚才的道理在末端照样能用，末端附近$\xi$恒为零，$\nabla\xi$也是零。末端要是还没有到终点，这一截就能再长，矛盾。

所以$\xi$处处是零。每一步的细节这里不补。
:::

读法：把两个对称性叠起来，还是对称性。李括号也给出对称性。空间里正着绕$x$轴、$y$轴的两个转动，李括号是反着绕$z$轴的转动。见[向量场的流与李括号](lesson:math.differential-geometry.vector-fields-flows)第 6 题（1）。

总数有上限，正定时看得最清楚：在一点处，能做的只有往各个方向挪，和绕着这一点转。

(2) 的条件说的就是$M$:term[连通]{id="math.topology.connected"}（connected）。两张分开的平面放在一起，各挪各的，个数就超过了上限。

开头的问题也答全了。球面是二维的，上限是$3$个。例 1 写出绕三根互相垂直的轴的转动，它们线性无关，所以已经取满。

一块连成一片的板，要是处处没有变形，速度场就只能是这三个的常系数组合。那就是绕某一根轴的转动，或者一动不动。

::anchor{id="def-maximally-symmetric"}
设$g$是$n$维连通的光滑流形$M$上的度规。若$M$上有$\frac{n(n+1)}2$个线性无关的基灵向量场，也就是取到了上限，就说$M$连同$g$是:term[最大对称]{id="math.differential-geometry.maximally-symmetric"}（maximally symmetric）的。

读法：只看近处，没有哪一点特别。任取一点、那里的任一支箭，都有基灵向量场在那里正好是这支箭。因为一点处的那些数，每一组都取得到。

平面配上点积，有两个平移和绕原点的转动，正好$3$个。球面也是$3$个。宇宙学假定，在大尺度上，同一时刻的空间是最大对称的，见[宇宙学原理与 FLRW 度规](lesson:physics.general-relativity.flrw-metric)。

边界情况：对每个场，定义只查基灵方程，不要求流一直走得下去。所以平面上去掉边的圆盘也是最大对称的，那三个场限制上去仍线性无关。圆心离边最远，可是只看近处看不出来。

反过来，把平面上坐标差整数的点看成同一点，仍用${\dd x^2+\dd y^2}$来量，得到平的环面（flat torus）。它在每一点附近都和平面一样，却不是最大对称的。

环面上的基灵向量场，放回平面上看，也合乎基灵方程。平面已经取到上限，所以它总是这一节开头的${(a-\omega y)\,\partial_x+(b+\omega x)\,\partial_y}$。

$x$加$1$，第二个分量就多出$\omega$。可是这两处在环面上是同一点，只能有一支箭。所以${\omega=0}$，只剩两个平移。

### 对称性和守恒的流

::anchor{id="thm-killing-current"}
**定理（:term[基灵向量场]{id="math.differential-geometry.killing-field"}给出守恒的流）**　设$g$是:term[光滑流形]{id="math.differential-geometry.smooth-manifold"}$M$上的:term[度规]{id="math.differential-geometry.pseudo-riemannian-metric"}，正定不正定都行，$\nabla$是它的:term[列维-奇维塔联络]{id="math.differential-geometry.levi-civita-connection"}，$\xi$是$g$的基灵向量场。设$T$是$(2,0)$型:term[张量场]{id="math.differential-geometry.tensor-field"}，${T^{ij}=T^{ji}}$，并且${\nabla_iT^{ij}=0}$。令${J^i=T^{ij}\,\xi_j}$，则${\nabla_iJ^i=0}$。

:::proof
**证明**：照乘积求导，

$$
\nabla_iJ^i=(\nabla_iT^{ij})\,\xi_j+T^{ij}\,\nabla_i\xi_j .
$$

前一项是零。$T$对称，后一项等于${\frac12\,T^{ij}\,(\nabla_i\xi_j+\nabla_j\xi_i)}$，由:term[基灵方程]{id="math.differential-geometry.killing-equation"}也是零。
:::

读法：${\nabla_iT^{ij}=0}$说的是箭，不同点的箭不能直接相加。拿$\xi$去配，配出来的$J$报的是数的流动，流进流出就能算账。有几个线性无关的基灵向量场，就有几笔账。

[张量的协变导数](lesson:math.differential-geometry.tensor-covariant-derivative)第 7 题（3）取的就是${\xi=\partial_\varphi}$，算出的是大气绕地轴的角动量。那里要用的「球面绕轴转动不变」，一般的说法就是$\xi$合乎基灵方程。

再看一块静止的物体，不计重力，应力是$T^{ij}$。取平移，$J$的账是力的平衡。取转动，$J$的账是力矩的平衡。

$T$的对称不能少。平面上取常数的${T^{12}=1}$，${T^{21}=-1}$，另外两个是零。${\nabla_iT^{ij}=0}$成立。取${\xi=-y\,\partial_x+x\,\partial_y}$，得${J=x\,\partial_x+y\,\partial_y}$，:term[散度]{id="math.differential-geometry.covariant-divergence"}是$2$。

旁白：对 1 形式和更一般的:term[微分形式]{id="math.differential-geometry.differential-form"}（differential form），:term[李导数]{id="math.differential-geometry.lie-derivative"}还有一个更短的写法，${\Lie_X=\dd\,\iota_X+\iota_X\,\dd}$，叫嘉当公式（Cartan's formula）。$\iota_X$是:term[内乘]{id="math.differential-geometry.interior-product"}（interior product），$\dd$是:term[外微分]{id="math.differential-geometry.exterior-derivative"}（exterior derivative），见[微分形式与外积](lesson:math.differential-geometry.differential-forms)和[外微分](lesson:math.differential-geometry.exterior-derivative)。这里不证，后面也不用它。

## 几何图像

![从空中看的地球，画出北美洲的大致轮廓。中美洲以南的海上有一个强调色的圆点，标着「欧拉极」。围着它有三圈虚线，离它 30 度、50 度、70 度。大陆上标着 1 到 5 五个圆点，各有一支强调色的箭，都顺着虚线圈的方向，围着欧拉极逆时针转。1 号丘吉尔港和 2 号黄刀镇在最北，离欧拉极最远，箭指向西和西南。3 号圣约翰斯在最东，箭指向西北。4 号奥斯汀指向西，略偏南。5 号迈阿密离欧拉极最近，箭最短，指向西，略偏北。右边列出每年各走多少毫米：丘吉尔港 19.4，黄刀镇 20.3，圣约翰斯 18.9，奥斯汀 12.9，迈阿密 11.4。](plate.svg)

例 1 的速度场，画在五个地方。箭长按速度的比例，照图上的比例尺画，靠近地球边缘的看上去短一点。海岸线只是示意。

五支箭都顺着以欧拉极为心的圆，离得越远越长。各处的速度全不相同，距离却没有变。

![平面上，左下角的圆点标着「转动的中心」。以它为圆心的一段虚线圆弧上有两个点，下面的标着 p，上面的标着 φt(p)，中间一个小箭头标着「沿 X 流走 t」，方向是逆时针。上面那点有一支水平向右的箭，标着「那里的 Y」。p 处有两支一样长的箭：一支水平向右，标着「p 处的 Y」；一支强调色，向右下倾斜 35 度，标着「从那里搬回来的 Y」。两支箭的末端用强调色的虚线连着，虚线从水平箭的末端往下，略偏左。](pull-back.svg)

$X$是绕中心的转动，$Y$处处是同一支水平的箭。图上${t\approx0.61}$，也就是转了$35^\circ$。把$\phi_t(p)$处的箭搬回来，要倒着转$35^\circ$，所以它往下歪。

$t$越小，两支箭的差越接近竖直往下。除以$t$，再取极限，就是${\Lie_XY=-\partial_y}$，箭长取作$1$。

## 例题

### 例 1　北美板块的三个数

球面的半径是$a$，用余纬（colatitude）$\theta$、经度$\varphi$作坐标，去掉两极。度量是${a^2\,\dd\theta^2+a^2\sin^2\theta\,\dd\varphi^2}$。直角坐标的$z$轴指北极，$x$轴指赤道上经度为零的点。

(1) 绕三根坐标轴转动，每单位时间都转$1$弧度。把它们依次写成球面上的:term[向量场]{id="math.differential-geometry.vector-field"}$\xi_1$、$\xi_2$、$\xi_3$。用分量式验证$\xi_1$是:term[基灵向量场]{id="math.differential-geometry.killing-field"}。

(2) 照全球统一的参考架，北美板块的运动近似是${\xi=w_1\xi_1+w_2\xi_2+w_3\xi_3}$，${(w_1,w_2,w_3)=(0.024,\,-0.694,\,-0.063)}$，单位是毫角秒每年。求欧拉极的位置，再求纽芬兰的圣约翰斯的速度。它在北纬$47.6^\circ$、西经$52.7^\circ$。

**为什么想到这么做**：转动在空间的直角坐标里最好写。球面上的点只有两个坐标，看直角坐标怎样变，就能反推$\theta$、$\varphi$怎样变。(2) 里三个常数正好是角速度的三个分量，所以转轴的方向可以直接读出来。

**推导**：(1) $\xi_3$只让$\varphi$变，${\xi_3=\partial_\varphi}$。

绕$x$轴转时，${x'=0}$，${z'=y}$。代进${z=a\cos\theta}$，${y=a\sin\theta\sin\varphi}$，得${\theta'=-\sin\varphi}$。再代进${x=a\sin\theta\cos\varphi}$，

$$
\cos\theta\cos\varphi\;\theta'-\sin\theta\sin\varphi\;\varphi'=0,\qquad \varphi'=-\cot\theta\cos\varphi .
$$

后一式除了一次$\sin\varphi$。${\sin\varphi=0}$的地方，由连续也对。绕$y$轴的情形，把$\varphi$换成${\varphi-90^\circ}$就行。所以

$$
\begin{aligned}
\xi_1&=-\sin\varphi\,\partial_\theta-\cot\theta\cos\varphi\,\partial_\varphi,\\
\xi_2&=\cos\varphi\,\partial_\theta-\cot\theta\sin\varphi\,\partial_\varphi .
\end{aligned}
$$

验证$\xi_1$。约去公共的$a^2$，$\Lie_{\xi_1}g$的三个分量依次是

$$
\begin{aligned}
\theta\theta:&\quad 2\,\partial_\theta(-\sin\varphi)=0,\\
\theta\varphi:&\quad \partial_\varphi(-\sin\varphi)+\sin^2\theta\;\partial_\theta(-\cot\theta\cos\varphi)=-\cos\varphi+\cos\varphi=0,\\
\varphi\varphi:&\quad -\sin\varphi\;\partial_\theta(\sin^2\theta)+2\sin^2\theta\;\partial_\varphi(-\cot\theta\cos\varphi)=0 .
\end{aligned}
$$

末一个里，前一项是${-2\sin\theta\cos\theta\sin\varphi}$，后一项是它的相反数。

度量里没有$\varphi$，所以$\xi_3$一眼就看得出。另外两个，在这套坐标里看不出来，要算。

三个场线性无关。在赤道上经度为零的地方，它们依次是$0$、$\partial_\theta$、$\partial_\varphi$，所以组合为零时，后两个系数是零。在${\varphi=90^\circ}$处，$\xi_1$是$-\partial_\theta$，所以头一个系数也是零。

(2) 转轴沿${(w_1,w_2,w_3)}$的方向。它的长度是$0.697$，所以${\cos\theta=\frac{-0.063}{0.697}}$，是南纬$5.2^\circ$。经度由${\tan\varphi=\frac{-0.694}{0.024}}$定，差$180^\circ$的两个都合。$w_1$为正，$w_2$为负，所以是西经$88.0^\circ$。

$0.697$毫角秒每年，合每一百万年$0.194^\circ$。$1$毫角秒在地面上约$30.9$毫米。离欧拉极$90^\circ$的地方走得最快，每年${0.697\times30.9\approx21.5}$毫米。

圣约翰斯处${\theta=42.4^\circ}$，${\varphi=-52.7^\circ}$。代进$\xi$的两个分量，

$$
\begin{aligned}
\theta'&=-0.024\sin\varphi-0.694\cos\varphi\approx-0.401,\\
\sin\theta\;\varphi'&=\cos\theta\,(-0.024\cos\varphi+0.694\sin\varphi)-0.063\sin\theta\approx-0.461 .
\end{aligned}
$$

$\theta$减少就是往北。所以往北每年${0.401\times30.9\approx12.4}$毫米，往西${0.461\times30.9\approx14.2}$毫米，合起来约$18.9$毫米，朝西北。

一块几千千米宽的板，每一处的速度都由三个数定下。黄刀镇、佛罗里达的速度，代进同一个式子就有，和开头说的一样。三个数取自公开的板块运动模型，写到这里的位数。模型只管水平方向，也不管地面缓慢的升降。

### 例 2　不解方程，求出测地线

[黎曼度量](lesson:math.differential-geometry.riemannian-metrics)里，在河滩上走得最快的路，是:term[双曲半平面]{id="math.differential-geometry.hyperbolic-half-plane"}上的一段圆弧。飞机的直飞航线是球面上的大圆（great circle）。[流形上的测地线](lesson:math.differential-geometry.geodesics-on-manifolds)里，求前一种要解方程。能不能只靠对称性？

(1) 球面上，用三个转动证明：走着的:term[测地线]{id="math.differential-geometry.geodesic"}画出来都在大圆上。

(2) 双曲半平面上，用${\xi=\partial_x}$和${\eta=x\,\partial_x+y\,\partial_y}$求出全部测地线走的路。

**为什么想到这么做**：二维里，一个不变量把速度的两个分量捆成一个关系。再来一个，就能把速度整个消去，剩下的只是点的坐标满足的方程，那就是路。

**推导**：(1) 把球面放在空间里，球心在原点，点的位置向量是$\vb r$。绕单位向量$\vb e$转动，速度是$\vb e\times\vb r$。它是:term[基灵向量场]{id="math.differential-geometry.killing-field"}，所以沿测地线

$$
(\vb e\times\vb r)\cdot\vb r'=\vb e\cdot(\vb r\times\vb r')
$$

是常数，这里用了混合积（scalar triple product）的轮换。$\vb e$依次取三根坐标轴的方向，就知道$\vb r\times\vb r'$的三个分量都不变，它是常向量，记作$\vb c$。

$\vb r'$沿着球面，和$\vb r$垂直，两个都不是零向量，所以${\vb c\ne\vb 0}$。又${\vb c\cdot\vb r=0}$，所以整条路在过球心、垂直于$\vb c$的平面里，正是大圆。

只看$\xi_3$，不变的是${g(\partial_\varphi,\gamma')=a^2\sin^2\theta\,\varphi'}$。速率取$1$，速度和经线成角$\psi$。朝东的分量${a\sin\theta\,\varphi'}$就是$\sin\psi$，所以${\sin\theta\sin\psi}$不变。

这是克莱罗关系（Clairaut's relation）。[变分法](lesson:math.calculus-of-variations.holonomic-constraints)第 5 题和[测地线](lesson:math.differential-geometry.geodesics)例 2 各推过一次，这里一步写出。

(2) $\xi$、$\eta$的:term[流]{id="math.differential-geometry.flow"}是左右平移和以原点为中心的放大，都是:term[等距]{id="math.differential-geometry.isometry"}。所以沿测地线有两个常数：

$$
c_1=\frac{x'}{y^2},\qquad c_2=\frac{xx'+yy'}{y^2}.
$$

${c_1=0}$时，$x$不变，是竖直线，或者停着不动。${c_1\ne0}$时，令${x_0=\frac{c_2}{c_1}}$。两式相除，得${xx'+yy'=x_0x'}$，也就是

$$
\bigl((x-x_0)^2+y^2\bigr)'=2(x-x_0)\,x'+2yy'=0 .
$$

所以${(x-x_0)^2+y^2}$是常数，路在圆心为$(x_0,0)$的半圆上。

反过来，过一点、朝一个方向，这样的竖直线或半圆恰有一条，测地线走的路也恰有一条。所以每条竖直线、每个圆心在$x$轴上的半圆，都是测地线走的路。

[流形上的测地线](lesson:math.differential-geometry.geodesics-on-manifolds)例 1 求它时，用了两条测地线方程，还用了速率不变。这里连:term[克里斯托费尔符号]{id="math.differential-geometry.christoffel-symbols"}（Christoffel symbols）也没有算。对称性够多的时候，路是由不变量拼出来的。

## 常见误区

- 「:term[李导数]{id="math.differential-geometry.lie-derivative"}和:term[协变导数]{id="math.differential-geometry.covariant-derivative"}都是沿$X$的变化率，是一回事。」平面上取${X=-y\,\partial_x+x\,\partial_y}$，${Y=\partial_x}$，$\nabla$是平常的方向导数。$Y$处处一样，${\nabla_XY=0}$。可是${\Lie_XY=[X,Y]=-\partial_y}$，因为搬箭的:term[流]{id="math.differential-geometry.flow"}自己在转。
- 「:term[度规]{id="math.differential-geometry.pseudo-riemannian-metric"}有一个分量里没有$x^1$，就有沿:term[测地线]{id="math.differential-geometry.geodesic"}不变的量。」要全部分量都没有。平面的极坐标里，${g_{\rho\rho}=1}$不含$\rho$，可是${g_{\psi\psi}=\rho^2}$含。沿不过原点的直线匀速走，${g_{\rho j}(x^j)'=\rho'}$就不是常数。
- 「每个坐标都在度规里出现，就没有对称性。」平面上改用${u=e^x}$，${v=e^y}$作坐标，度量成了${\frac{\dd u^2}{u^2}+\frac{\dd v^2}{v^2}}$，两个坐标都出现。平面的:term[基灵向量场]{id="math.differential-geometry.killing-field"}却一个也没有少，例如$u\,\partial_u$就是原来的$\partial_x$。看不出来，只是坐标没有顺着对称性铺。
