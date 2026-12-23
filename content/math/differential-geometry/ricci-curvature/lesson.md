---
id: math.differential-geometry.ricci-curvature
title: |
  里奇张量与标量曲率
goal: |
  会由黎曼曲率张量缩并出里奇张量和标量曲率，在球面上算出它们，并说明爱因斯坦张量的散度为零。
prerequisites: [math.differential-geometry.riemann-curvature]
minutes: 109
summary: |
  黎曼张量缩并得$R_{ij}$，再缩并得$R$；$R_{ij}-\frac12Rg_{ij}$散度恒为零。
status: reviewed
---

## 这一节要回答的问题

空间弯了多少，三维里每一点要六个数才说得完，四维要二十个。

能不能只问一件事：从一点出发，朝各个方向走同样远，围出的球，比平直空间里的大，还是小？这样问，留下了几个数，又丢掉了什么？

## 讲解

### 小了一点的圆

先看地面。把地球看成半径为$a$的球。从北极出发，朝各个方向都走$r$那么远，终点围成一圈。

[黎曼度量](lesson:math.differential-geometry.riemannian-metrics)第 7 题在半径为$1$的球面上算过，这一圈长$2\pi\sin r$。半径是$a$时，长${2\pi a\sin\frac ra}$，比平面上的$2\pi r$短。

[高斯绝妙定理](lesson:math.differential-geometry.theorema-egregium)那一节给出过一般的样子。$r$很小时，圈长约是${2\pi r-\frac\pi3Kr^3}$，$K$是:term[高斯曲率]{id="math.differential-geometry.gaussian-curvature"}（Gaussian curvature）。所以在曲面上，留到$r^3$这一级，「圆比平面上的大还是小」，一个$K$就答完了。

到了三维，各个方向不一样。[黎曼曲率张量](lesson:math.differential-geometry.riemann-curvature)那一节的例 2 里，航图上的空间是$a^2(\dd\theta^2+\sin^2\theta\,\dd\varphi^2)+\dd z^2$，$z$是高度。水平的平面，:term[截面曲率]{id="math.differential-geometry.sectional-curvature"}（sectional curvature）是$\frac1{a^2}$，竖直的平面是$0$。

一个球朝各个方向都伸出去，每张平面都要出一份。要回答大小，得把各张平面的弯曲合在一起。

合起来的办法，:term[张量]{id="math.differential-geometry.tensor"}（tensor）里早有了，就是:term[缩并]{id="math.differential-geometry.contraction"}（contraction）。一个上标、一个下标取同一个值，再求和。

### 里奇张量

:term[黎曼曲率张量]{id="math.differential-geometry.riemann-tensor"}（Riemann curvature tensor）$R^l{}_{kij}$只有一个上标，下标有三个。拿上标和哪一个下标:term[缩并]{id="math.differential-geometry.contraction"}？

- 和第一个下标：$R^i{}_{ikj}$。:term[升降指标]{id="math.differential-geometry.raising-lowering"}（raising and lowering indices），写成${g^{il}R_{likj}}$。前一对下标反对称，$g^{il}$对称，所以它是零，什么也不剩。
- 和第二个下标：$R^i{}_{kij}$。
- 和第三个下标：$R^i{}_{kji}$。后一对下标反对称，所以它只是上一个变号。

实质上只有一种选法。

::anchor{id="def-ricci-tensor"}
设$g$是:term[光滑流形]{id="math.differential-geometry.smooth-manifold"}（smooth manifold）$M$上的:term[度规]{id="math.differential-geometry.pseudo-riemannian-metric"}（metric tensor），正定不正定都行，$R^l{}_{kij}$是$g$的黎曼曲率张量的分量，次序由${R(\partial_i,\partial_j)\partial_k=R^l{}_{kij}\,\partial_l}$规定。把上标和中间的下标缩并，得到的$(0,2)$型:term[张量场]{id="math.differential-geometry.tensor-field"}（tensor field）叫作$g$的:term[里奇张量]{id="math.differential-geometry.ricci-tensor"}（Ricci tensor），分量记作${R_{kj}=R^i{}_{kij}}$，把两个:term[切向量]{id="math.differential-geometry.tangent-vector"}（tangent vector）$Y$、$Z$喂进去得到的数记作${\mathrm{Ric}(Y,Z)=R_{kj}Y^kZ^j}$。

读法：把四个指标数作第一到第四，合掉的是第一、第三个。剩下的还是一个吃两支箭的:term[张量]{id="math.differential-geometry.tensor"}。

拿半径为$a$的球面来试，用余纬$\theta$和经度$\varphi$。那一节算过${R^\theta{}_{\varphi\theta\varphi}=\sin^2\theta}$，所以${R_{\varphi\varphi}=\sin^2\theta}$。同理${R_{\theta\theta}=1}$，${R_{\theta\varphi}=0}$。合起来，$R_{ij}$就是$\frac1{a^2}$乘$g_{ij}$，两个对角元都是正的。

别的书可能缩并第一、第四个，或者把$R^l{}_{kij}$整个变号。先拿球面试一次，看得到的是正是负，就知道它的里奇张量和这里的相同，还是差一个负号。

边界情况：一维时$R^l{}_{kij}$总是零，里奇张量也是零。:term[平坦]{id="math.differential-geometry.flat-metric"}（flat）的度规，里奇张量处处是零。反过来对不对，要看维数，见第 8 题。

[里奇恒等式](lesson:math.differential-geometry.riemann-curvature#thm-ricci-identity)说的是求导换次序，和里奇张量是两件东西。两个名字都来自里奇（Gregorio Ricci-Curbastro）。

::anchor{id="thm-ricci-symmetric"}
**定理（里奇张量是对称的）**　设$g$是光滑流形上的度规，正定不正定都行，$R_{kj}$由$g$的:term[列维-奇维塔联络]{id="math.differential-geometry.levi-civita-connection"}（Levi-Civita connection）算出，则在每张:term[坐标卡]{id="math.differential-geometry.chart"}（coordinate chart）里${R_{kj}=R_{jk}}$。

读法：先喂哪一支箭都行。$n$维时，它在一点处至多有$\frac{n(n+1)}2$个独立的数。三维是六个，四维是十个。

:::proof
**证明**：写成${R_{kj}=g^{li}R_{lkij}}$。由[黎曼曲率张量的对称性](lesson:math.differential-geometry.riemann-curvature#thm-riemann-symmetries)的第 (4) 条，两对下标可以整个互换，${R_{lkij}=R_{ijlk}}$。所以

$$
R_{kj}=g^{li}R_{ijlk}=g^{il}R_{ijlk}=R_{jk}.
$$

中间用了$g^{li}$对称。最后一步，$g^{il}$合掉的正是$R_{ijlk}$的第一、第三个指标，照定义就是$R_{jk}$。
:::

第 (4) 条要:term[联络]{id="math.differential-geometry.connection"}（connection）无挠（torsion-free），又要它与度规相容（metric-compatible）。讲对称性的那一段有个相容却有挠的例子。$\R^3$里用点积，不为零的系数是${\Gamma^z_{yy}=x}$和${\Gamma^y_{yz}=-x}$。对它照样缩并，得${R_{zx}=1}$，${R_{xz}=0}$，不对称。

无挠却不相容时会怎样，见第 5 题。

真的去算，有一个省事的式子。

::anchor{id="thm-ricci-formula"}
**定理（由:term[克里斯托费尔符号]{id="math.differential-geometry.christoffel-symbols"}（Christoffel symbols）算里奇张量）**　设$g$是光滑流形上的度规，正定不正定都行，在一张坐标卡里$\Gamma^k_{ij}$是它的克里斯托费尔符号，$\lvert g\rvert$是$\det(g_{ij})$的绝对值，则${R_{kj}=\partial_i\Gamma^i_{jk}-\partial_j\partial_k\ln\sqrt{\lvert g\rvert}+\Gamma^m_{jk}\,\partial_m\ln\sqrt{\lvert g\rvert}-\Gamma^i_{jm}\Gamma^m_{ik}}$。

:::proof
**证明**：在[分量的式子](lesson:math.differential-geometry.riemann-curvature#thm-riemann-components)里令${l=i}$，对$i$求和：

$$
R_{kj}=\partial_i\Gamma^i_{jk}-\partial_j\Gamma^i_{ik}+\Gamma^i_{im}\Gamma^m_{jk}-\Gamma^i_{jm}\Gamma^m_{ik}.
$$

由[散度的公式](lesson:math.differential-geometry.tensor-covariant-derivative#thm-divergence-formula)，${\Gamma^i_{ik}=\partial_k\ln\sqrt{\lvert g\rvert}}$。代进第二、第三项。
:::

读法：先把:term[体积元]{id="math.differential-geometry.volume-element"}（volume element）里的$\sqrt{\lvert g\rvert}$求出来。四项里有两项，就只要对它的对数求导。

### 它量的是什么

$R_{kj}$是分量的和。它报的数有没有看得见的意思？

::anchor{id="thm-ricci-sum"}
**定理（:term[里奇张量]{id="math.differential-geometry.ricci-tensor"}是:term[截面曲率]{id="math.differential-geometry.sectional-curvature"}之和）**　设$g$是$n$维:term[光滑流形]{id="math.differential-geometry.smooth-manifold"}上的:term[黎曼度量]{id="math.differential-geometry.riemannian-metric"}（Riemannian metric），${n\ge2}$，$v$是点$p$处的单位:term[切向量]{id="math.differential-geometry.tangent-vector"}。任取单位切向量$e_2,\dots,e_n$，使它们和$v$一起两两垂直，则${\mathrm{Ric}(v,v)=K(v,e_2)+\cdots+K(v,e_n)}$，$K(v,e_a)$是$v$、$e_a$张成的平面的截面曲率。

读法：绕着$v$看一圈，把含$v$、又两两垂直的${n-1}$张平面的弯曲加起来。除以${n-1}$，就是含$v$的平面平均弯了多少。

:::proof
**证明**：记${e_1=v}$。取一张含$p$的:term[坐标卡]{id="math.differential-geometry.chart"}，使$p$处的:term[坐标基]{id="math.differential-geometry.coordinate-basis"}（coordinate basis）正是$e_1,\dots,e_n$，这用常系数的线性换元就办得到。在$p$处${g_{ij}=\delta_{ij}}$，所以

$$
\mathrm{Ric}(v,v)=R_{11}=\sum_iR_{i1i1}.
$$

${i=1}$的一项是零，因为后一对下标反对称。${i\ge2}$时，$R_{i1i1}$就是${g(R(e_i,e_1)e_1,\,e_i)}$。这两支箭垂直，又都是单位长，截面曲率的分母是$1$。所以它就是$K(e_i,e_1)$。
:::

等式左边只提到$v$。所以那${n-1}$支箭换另一组两两垂直的，单个的截面曲率会变，和不变。

里奇张量是对称的。所以知道了每个单位箭$v$的$\mathrm{Ric}(v,v)$，它也就全定下来了：

$$
2\,\mathrm{Ric}(v,w)=\mathrm{Ric}(v+w,v+w)-\mathrm{Ric}(v,v)-\mathrm{Ric}(w,w).
$$

航图上的空间里，竖直的单位箭含在两张竖直的平面里，${\mathrm{Ric}(v,v)=0+0=0}$。水平的单位箭含在一张水平的、一张竖直的平面里，得${\frac1{a^2}+0=\frac1{a^2}}$。

定理要求正定。:term[不定度规]{id="math.differential-geometry.indefinite-metric"}（indefinite metric）下，一支箭和自己配可以是$-1$。取$v$、$e_2,\dots,e_n$两两垂直，每支和自己配都是$\pm1$。

证明照旧，只有两处要改。:term[缩并]{id="math.differential-geometry.contraction"}时，$e_a$的一项多乘$g(e_a,e_a)$。截面曲率的分母不再是$1$，是$g(v,v)\,g(e_a,e_a)$。两个$g(e_a,e_a)$相乘得$1$，所以

$$
\mathrm{Ric}(v,v)=g(v,v)\,\bigl(K(v,e_2)+\cdots+K(v,e_n)\bigr).
$$

正负号只有一个，由$v$定，整个乘在和的外面。还有的箭和自己配得零，化不成这样的箭，这个式子不管它。

里奇张量的定义、对称性，和由$\Gamma^k_{ij}$算它的式子，都用不着正定。

### 标量曲率

再合一次，就只剩一个数。两个下标不能直接配，先用$g^{kj}$把一个升上去。

::anchor{id="def-scalar-curvature"}
设$g$是:term[光滑流形]{id="math.differential-geometry.smooth-manifold"}$M$上的:term[度规]{id="math.differential-geometry.pseudo-riemannian-metric"}，$R_{kj}$是$g$的:term[里奇张量]{id="math.differential-geometry.ricci-tensor"}。函数${R=g^{kj}R_{kj}}$叫作$g$的:term[标量曲率]{id="math.differential-geometry.scalar-curvature"}（scalar curvature）。

读法：每一点一个数，和坐标无关。度规正定时，取$n$支两两垂直的单位箭$e_1,\dots,e_n$，它就是${\mathrm{Ric}(e_1,e_1)+\cdots+\mathrm{Ric}(e_n,e_n)}$。

这样，$e_a$和$e_b$张成的平面数了两遍，每支箭带着它数一遍。所以$R$是$\frac{n(n-1)}2$张两两垂直的平面的:term[截面曲率]{id="math.differential-geometry.sectional-curvature"}之和，再乘$2$。

::anchor{id="thm-ricci-2d"}
**定理（二维时）**　设$g$是二维光滑流形上的:term[黎曼度量]{id="math.differential-geometry.riemannian-metric"}，$K$是它的:term[高斯曲率]{id="math.differential-geometry.gaussian-curvature"}，则${R_{ij}=K\,g_{ij}}$，${R=2K}$。

读法：二维时，里奇张量、标量曲率说的都是$K$，没有别的内容。

:::proof
**证明**：没有放在空间里的流形，$K$照[二维黎曼度量的高斯曲率](lesson:math.differential-geometry.riemann-curvature#def-gaussian-curvature-2d)来定，那里说过${R_{lkij}=K\,(g_{li}\,g_{kj}-g_{lj}\,g_{ki})}$。乘$g^{li}$求和，${g^{li}g_{li}=2}$，${g^{li}g_{lj}g_{ki}=g_{kj}}$，所以

$$
R_{kj}=K\,(2g_{kj}-g_{kj})=K\,g_{kj}.
$$

再乘$g^{kj}$求和，得${R=2K}$。
:::

度规不定时，把$K$换成仅有的那张平面的截面曲率，两个式子也对，证明一样。

标量曲率和高斯曲率差一个$2$倍。半径为$a$的球面，${K=\frac1{a^2}}$，${R=\frac2{a^2}}$。

现在回到开头的球。球很小时，它的大小和平直空间里的差多少，主要看$R$。下面这个式子只当旁白，推理里不用。

设$g$是黎曼度量，$r$是很小的正数。到$p$的距离不超过$r$的点，占了一块地方。它的体积，和$\R^n$里半径为$r$的球的体积之比，约是

$$
1-\frac{R(p)}{6(n+2)}\,r^2 .
$$

略去的是$r$的更高次项。这是定理，这里不证。证明要用从$p$出发的:term[测地线]{id="math.differential-geometry.geodesic"}（geodesic）作坐标，把度量展开到二阶。那样的坐标见[流形上的测地线](lesson:math.differential-geometry.geodesics-on-manifolds#thm-normal-coordinates)。

读法：$r$很小时，看$R$的正负。$R$是正的，球比平直空间里的小。$R$是负的，球就大。三维时，比是${1-\frac R{30}r^2}$。

拿二维来对一遍。${R=2K}$，比是${1-\frac K{12}r^2}$，面积约是${\pi r^2-\frac\pi{12}Kr^4}$。对$r$求导，得${2\pi r-\frac\pi3Kr^3}$，正是开头的圈长。

所以开头的问题有了一半的答案。只问很小的球有多大，留到$r^2$这一级，每一点一个数$R$就够了。代价是，各个方向的差别全被平均掉了。$R_{ij}$留下的多一些，怎样把它也量出来，见第 8 题。

边界情况：${R=0}$只说各份弯曲加起来是零，正的和负的可以抵消。

### 处处一样弯

最简单的弯曲，是每一点、每张平面都弯得一样。

::anchor{id="def-constant-curvature"}
设${n\ge2}$，$g$是$n$维:term[光滑流形]{id="math.differential-geometry.smooth-manifold"}$M$上的:term[度规]{id="math.differential-geometry.pseudo-riemannian-metric"}，正定不正定都行，$k$是实数。如果在每一点，每一张有:term[截面曲率]{id="math.differential-geometry.sectional-curvature"}的平面，截面曲率都是$k$，就说$g$是:term[常曲率]{id="math.differential-geometry.constant-curvature"}（constant curvature）的，曲率是$k$。

读法：换一个地方、换一个朝向，都看不出弯曲有差别。

例子：半径为$a$的球面是，${k=\frac1{a^2}}$。:term[双曲半平面]{id="math.differential-geometry.hyperbolic-half-plane"}（hyperbolic half-plane）是，${k=-1}$。

反例：椭球面（ellipsoid）不是，各处的$K$不同。航图上的空间，每一点都和别的点一样，可是也不是。同一点处，水平的平面和竖直的平面弯得不同。

::anchor{id="thm-constant-curvature-ricci"}
**定理（常曲率时的各个曲率）**　设$g$是$n$维光滑流形上的度规，正定不正定都行，${n\ge2}$，$g$是常曲率的，曲率是$k$。则${R_{lkij}=k\,(g_{li}\,g_{kj}-g_{lj}\,g_{ki})}$，${R_{ij}=(n-1)\,k\,g_{ij}}$，${R=n(n-1)\,k}$。

读法：弯曲的全部消息就是一个数$k$。三维时${R_{ij}=2k\,g_{ij}}$，${R=6k}$。

:::proof
**证明**：任取一点。把第一个式子的右边记作$S_{lkij}$。先看它有没有$R_{lkij}$的那些对称性。

- $i$、$j$对调，括号里两项互换，变号。$l$、$k$对调也一样。
- 前后两对互换，成了${k\,(g_{il}\,g_{jk}-g_{ik}\,g_{jl})}$。$g$对称，所以不变。
- $k$、$i$、$j$轮换三次相加，六项两两抵消，得零。

再求它的截面曲率。喂进$X$、$Y$，

$$
S_{lkij}X^lY^kX^iY^j=k\,\bigl(g(X,X)\,g(Y,Y)-g(X,Y)^2\bigr).
$$

除以括号里的数，恰好是$k$。所以对每一张有截面曲率的平面，由$S_{lkij}$和由$R_{lkij}$算出的都是$k$。照[截面曲率定下$R$](lesson:math.differential-geometry.riemann-curvature#thm-sectional-determines)后面「说准一点」的一段，两组数逐个相同。

乘$g^{li}$求和，${g^{li}g_{li}=n}$，得${R_{kj}=k\,(n\,g_{kj}-g_{kj})}$。再乘$g^{kj}$求和，得${R=(n-1)\,k\cdot n}$。
:::

证明是一点一点做的。所以只在某一点处，各张平面的截面曲率都是同一个数，那一点处的三个式子也成立。

倒过来，若$R_{lkij}$处处是第一个式子的样子，由同一个算式，$g$就是常曲率的。

三维有一个常用的写法。宇宙学里写空间的形状，用的就是它，见[宇宙学原理与 FLRW 度规](lesson:physics.general-relativity.flrw-metric)。

::anchor{id="thm-constant-curvature-metric"}
**定理（三维的一种常曲率度量）**　设$k$是实数，用坐标$(r,\theta,\varphi)$，${r>0}$，${0<\theta<\pi}$，$\varphi$在一个长度不超过$2\pi$的开区间里，${k>0}$时还要求${r<\frac1{\sqrt k}}$。则:term[黎曼度量]{id="math.differential-geometry.riemannian-metric"}${\frac{\dd r^2}{1-kr^2}+r^2(\dd\theta^2+\sin^2\theta\,\dd\varphi^2)}$是常曲率的，曲率是$k$，所以${R_{ij}=2k\,g_{ij}}$，${R=6k}$。

读法：$r$和两个角，像球坐标那样标出点。只在$\dd r^2$下面添一个分母，空间就处处弯得一样。

:::proof
**证明**：记${f=1-kr^2}$，在给定的范围里${f>0}$，所以这是黎曼度量。度量是对角的，不为零的系数是

$$
\begin{gathered}
\Gamma^r_{rr}=-\frac{f'}{2f},\qquad \Gamma^r_{\theta\theta}=-rf,\qquad \Gamma^r_{\varphi\varphi}=-rf\sin^2\theta,\\
\Gamma^\theta_{r\theta}=\Gamma^\theta_{\theta r}=\Gamma^\varphi_{r\varphi}=\Gamma^\varphi_{\varphi r}=\frac1r,\\
\Gamma^\theta_{\varphi\varphi}=-\sin\theta\cos\theta,\qquad \Gamma^\varphi_{\theta\varphi}=\Gamma^\varphi_{\varphi\theta}=\cot\theta .
\end{gathered}
$$

三维有六个独立的分量。先算三张坐标平面的：

$$
\begin{aligned}
R^r{}_{\theta r\theta}&=\partial_r\Gamma^r_{\theta\theta}+\Gamma^r_{rr}\Gamma^r_{\theta\theta}-\Gamma^r_{\theta\theta}\Gamma^\theta_{r\theta}\\
&=(-f-rf')+\tfrac12rf'+f=-\tfrac12rf'=kr^2,\\
R^\theta{}_{\varphi\theta\varphi}&=\sin^2\theta+\Gamma^\theta_{\theta r}\Gamma^r_{\varphi\varphi}=(1-f)\sin^2\theta=kr^2\sin^2\theta .
\end{aligned}
$$

后一行的$\sin^2\theta$是只用角的几项，和单位球面上一样。$R^r{}_{\varphi r\varphi}$和第一行的算法相同，每一项多乘$\sin^2\theta$，得${kr^2\sin^2\theta}$。降下指标，三个数依次是$k\,g_{rr}g_{\theta\theta}$、$k\,g_{\theta\theta}g_{\varphi\varphi}$、$k\,g_{rr}g_{\varphi\varphi}$。

另外三个都是零。$R_{r\theta r\varphi}$、$R_{r\theta\theta\varphi}$里$\varphi$出现一次。换坐标${\bar\varphi=-\varphi}$，照:term[张量]{id="math.differential-geometry.tensor"}的换法，这样的分量变号。可是度量的式子一字不改，也不含$\varphi$，所以算出的分量又应当不变。

两件事合起来，它们只能是零。剩下的一个直接算：

$$
R^r{}_{\varphi\theta\varphi}=\partial_\theta\Gamma^r_{\varphi\varphi}+\Gamma^r_{\theta\theta}\Gamma^\theta_{\varphi\varphi}-\Gamma^r_{\varphi\varphi}\Gamma^\varphi_{\theta\varphi}=(-2+1+1)\,rf\sin\theta\cos\theta=0 .
$$

于是六个分量都和${k\,(g_{li}\,g_{kj}-g_{lj}\,g_{ki})}$一样，每张平面的截面曲率都是$k$。
:::

定理只说这样写出来的度量是常曲率的。反过来，常曲率的三维度量是不是都能写成这样，它没有说。

三种情形的样子：

- ${k=0}$，就是$\R^3$的点积写成球坐标，:term[平坦]{id="math.differential-geometry.flat-metric"}。
- ${k>0}$，记${a=\frac1{\sqrt k}}$，令${r=a\sin\chi}$。${\dd r^2=a^2\cos^2\chi\,\dd\chi^2}$，${1-kr^2=\cos^2\chi}$，所以度量是

  $$
  a^2\bigl[\dd\chi^2+\sin^2\chi\,(\dd\theta^2+\sin^2\theta\,\dd\varphi^2)\bigr].
  $$

  它是三维球面（three-sphere）的度量。$\R^4$里到原点的距离是$a$的点，用$\R^4$的点积来量，就是三维球面。像球坐标那样，$\chi$是从北极往下量的角。
- ${k<0}$，是双曲空间（hyperbolic space）的度量。${k=-1}$时，二维的样子就是双曲半平面。球面上圆比平面的小，这里比平面的大。

$r$不是到中心的距离，它说的是圈长。取定$r$，在${\theta=90^\circ}$处转一整圈，长$2\pi r$。沿$r$的方向走到中心，路长是

$$
\int_0^r\frac{\dd s}{\sqrt{1-ks^2}} .
$$

${k>0}$时它就是$a\chi$，比$r$长。

所以${r=\frac1{\sqrt k}}$处不是空间的尽头，那里是三维球面的「赤道」，${\chi=90^\circ}$。再往前走，圈反而越来越短，$r$又从$a$往回减。只是$(r,\theta,\varphi)$这套坐标盖不过去。

### 相邻的点不能各弯各的

只看一点，$R_{lkij}$合乎那几条对称性就行，此外可以随意给。[独立分量的个数](lesson:math.differential-geometry.riemann-curvature#thm-riemann-count)那条定理说过这件事。可是邻近各点的$R_{lkij}$都由同一个:term[度规]{id="math.differential-geometry.pseudo-riemannian-metric"}算出，它们的变化率之间，有一条躲不开的关系。

::anchor{id="thm-second-bianchi"}
**定理（第二:term[比安基恒等式]{id="math.differential-geometry.bianchi-identity"}，second Bianchi identity）**　设$g$是:term[光滑流形]{id="math.differential-geometry.smooth-manifold"}上的度规，正定不正定都行，$\nabla$是它的:term[列维-奇维塔联络]{id="math.differential-geometry.levi-civita-connection"}，$R^l{}_{mij}$是它的:term[黎曼曲率张量]{id="math.differential-geometry.riemann-tensor"}。则在每张:term[坐标卡]{id="math.differential-geometry.chart"}里，${\nabla_iR^l{}_{mjk}+\nabla_jR^l{}_{mki}+\nabla_kR^l{}_{mij}=0}$。

读法：求导的方向和后两个下标，三个轮换着加，得零。以后单说比安基恒等式，指的都是这一条。第一比安基恒等式里没有求导，是另一条。

:::proof
**证明**：左边是:term[张量场]{id="math.differential-geometry.tensor-field"}的分量，所以任取一点$p$，在一张卡里证明它在$p$处是零就够了。取[一点处${\Gamma=0}$的坐标](lesson:math.differential-geometry.tensor-covariant-derivative#thm-coordinates-at-point)，使全部${\Gamma^k_{ij}(p)=0}$。

$\Gamma$只在$p$是零，所以先在$p$附近写全：

$$
R^l{}_{mjk}=\partial_j\Gamma^l_{km}-\partial_k\Gamma^l_{jm}+\Gamma^l_{jn}\Gamma^n_{km}-\Gamma^l_{kn}\Gamma^n_{jm}.
$$

沿$\partial_i$求:term[协变导数]{id="math.differential-geometry.tensor-covariant-derivative"}（covariant derivative）。补上的各项都带一个没有求过导的$\Gamma$，在$p$处是零。所以在$p$处，$\nabla_i$就是$\partial_i$。

$\partial_i$作用在后两项上，每次只动两个$\Gamma$里的一个，另一个还在，在$p$处也是零。于是

$$
\nabla_iR^l{}_{mjk}(p)=\partial_i\partial_j\Gamma^l_{km}(p)-\partial_i\partial_k\Gamma^l_{jm}(p).
$$

把三个指标轮换两次，三行写在一起，都在$p$处取值：

$$
\begin{aligned}
\nabla_iR^l{}_{mjk}&=\partial_i\partial_j\Gamma^l_{km}-\partial_i\partial_k\Gamma^l_{jm},\\
\nabla_jR^l{}_{mki}&=\partial_j\partial_k\Gamma^l_{im}-\partial_j\partial_i\Gamma^l_{km},\\
\nabla_kR^l{}_{mij}&=\partial_k\partial_i\Gamma^l_{jm}-\partial_k\partial_j\Gamma^l_{im}.
\end{aligned}
$$

$\Gamma$光滑，二阶偏导数可以换次序，所以六项两两抵消。$p$是任意的。
:::

证明没有用到正定，靠的只是有${\Gamma(p)=0}$的坐标。

引的那条定理说的是列维-奇维塔联络。可是得到这种坐标的一步，是给坐标添上二次项，没有用到度规。它消掉的是$\Gamma^k_{ij}(p)$里对$i$、$j$对称的一份，无挠时这就是全部。所以无挠的联络也有同样的恒等式。

「先写全，再代$p$」不能省。由二阶偏导数写$R$的[那个式子](lesson:math.differential-geometry.riemann-curvature#thm-riemann-at-point)，只在$p$这一点成立，拿它去求导是不对的。

边界情况：二维时，轮换的三个指标里总有两个相同。于是一项是零，另两项只差正负号，恒等式什么也没说。三维起才有内容。

恒等式带着五个指标。和前面一样，把它合起来看。

::anchor{id="thm-contracted-bianchi"}
**定理（:term[缩并]{id="math.differential-geometry.contraction"}以后的比安基恒等式，contracted Bianchi identity）**　设$g$是光滑流形上的度规，正定不正定都行，$\nabla$是它的列维-奇维塔联络，$R_{ij}$、$R$是它的:term[里奇张量]{id="math.differential-geometry.ricci-tensor"}和:term[标量曲率]{id="math.differential-geometry.scalar-curvature"}。则${\nabla^iR_{ij}=\frac12\,\partial_jR}$，其中${\nabla^i=g^{ik}\nabla_k}$。

左边叫作里奇张量的:term[散度]{id="math.differential-geometry.covariant-divergence"}（divergence），和两个上标的张量场的散度一样，只是把指标降了下来。

读法：里奇张量的散度，恰好是标量曲率变化率的一半。

:::proof
**证明**：在第二比安基恒等式里，令${l=j}$，求和。求导和缩并可以交换，所以可以先缩并。三项依次是：

- $R^j{}_{mjk}$合掉第一、第三个指标，就是$R_{mk}$，得${\nabla_iR_{mk}}$。
- 第二项不动，是${\nabla_jR^j{}_{mki}}$。
- 后一对下标反对称，${R^j{}_{mij}=-R^j{}_{mji}=-R_{mi}}$，得${-\nabla_kR_{mi}}$。

合起来，

$$
\nabla_iR_{mk}-\nabla_kR_{mi}+\nabla_jR^j{}_{mki}=0 .
$$

再乘$g^{mk}$，求和。联络相容，${\nabla g=0}$，$g^{mk}$可以[移到求导里面](lesson:math.differential-geometry.tensor-covariant-derivative#thm-metric-parallel)。

- 第一项里${g^{mk}R_{mk}=R}$，得${\nabla_iR=\partial_iR}$。
- 第二项是${-\nabla^mR_{mi}}$。
- 第三项里，先把上标降下来，再用前一对下标反对称，${R_{lmki}=-R_{mlki}}$。所以

  $$
  g^{mk}R^j{}_{mki}=g^{jl}g^{mk}R_{lmki}=-g^{jl}g^{mk}R_{mlki}=-g^{jl}R_{li}.
  $$

  最后一步，$g^{mk}$合掉的正是第一、第三个指标。这一项是${-\nabla^lR_{li}}$。

后两项一样，加起来得${\partial_iR-2\,\nabla^mR_{mi}=0}$。移项，把$i$改写成$j$，就是要证的。
:::

除了第二比安基恒等式，还用到后一对反对称、前一对反对称和相容。没有用到正定，所以什么:term[号差]{id="math.differential-geometry.metric-signature"}（signature）都行。

例子：:term[常曲率]{id="math.differential-geometry.constant-curvature"}时，$R_{ij}$是$g_{ij}$的常数倍，$R$是常数，两边都是零。曲面上${R_{ij}=K\,g_{ij}}$，左边是$\partial_jK$，右边是${\frac12\,\partial_j(2K)}$，也对得上。

### 爱因斯坦张量

缩并的恒等式说，:term[里奇张量]{id="math.differential-geometry.ricci-tensor"}的:term[散度]{id="math.differential-geometry.covariant-divergence"}一般不是零，但是差多少一清二楚。于是可以把它补成零。

::anchor{id="def-einstein-tensor"}
设$g$是:term[光滑流形]{id="math.differential-geometry.smooth-manifold"}上的:term[度规]{id="math.differential-geometry.pseudo-riemannian-metric"}，正定不正定都行，$R_{ij}$、$R$是它的里奇张量和:term[标量曲率]{id="math.differential-geometry.scalar-curvature"}。$(0,2)$型:term[张量场]{id="math.differential-geometry.tensor-field"}${G_{ij}=R_{ij}-\frac12\,R\,g_{ij}}$叫作$g$的:term[爱因斯坦张量]{id="math.differential-geometry.einstein-tensor"}（Einstein tensor）。它是对称的，并且对每一个度规都有${\nabla^iG_{ij}=0}$。

散度为零，是因为${\nabla g=0}$，

$$
\nabla^iG_{ij}=\nabla^iR_{ij}-\tfrac12\,g_{ij}\,\nabla^iR=\tfrac12\,\partial_jR-\tfrac12\,\partial_jR=0 .
$$

读法：任意给一个度规，不管弯成什么样，都不必去解方程，算出的$G_{ij}$散度就是零。

为什么要造它？物质的能量和动量，在弯曲时空里由一个对称的:term[张量]{id="math.differential-geometry.tensor"}$T_{ij}$记着，守恒写成散度为零。这归[弯曲时空中的能量-动量张量](lesson:physics.general-relativity.stress-energy-curved)那一节讲。想让弯曲和物质相等，弯曲的一边也得散度为零，并且最好对每个度规自动成立。

爱因斯坦（Albert Einstein）1915 年找引力的定律，在这里走过一段弯路，见第 7 题。定律本身归[爱因斯坦场方程](lesson:physics.general-relativity.einstein-field-equations)那一节讲。

这样的量不只一个。再加上$g_{ij}$的常数倍，散度仍是零。

边界情况：二维时${R_{ij}=\frac12R\,g_{ij}}$，正定不正定都对，所以$G_{ij}$恒为零。三维起它才有内容。

$n$维时再合一次，${g^{ij}G_{ij}=R-\frac n2R}$。四维时它是$-R$，三维时是$-\frac12R$。

所以三维以上，在一点处${G_{ij}=0}$和${R_{ij}=0}$是一回事。由前者合一次，得${R=0}$，代回定义就是后者。反过来直接看定义。

### 度规整个变号

讲广义相对论（general relativity）的书，有的取$(+,-,-,-)$，有的取$(-,+,+,+)$。同一个时空，两边的:term[度规]{id="math.differential-geometry.pseudo-riemannian-metric"}差一个负号。照这一节的式子去算，哪些量相同？

::anchor{id="thm-sign-flip"}
**定理（度规整体变号）**　设$g$是:term[光滑流形]{id="math.differential-geometry.smooth-manifold"}上的度规，${\tilde g=-g}$，两边的各个量照同样的定义算。则$\Gamma^k_{ij}$、$R^l{}_{kij}$、$R_{ij}$、$G_{ij}$都不变，而$g_{ij}$、$g^{ij}$、$R_{lkij}$、$R$都变号，有:term[截面曲率]{id="math.differential-geometry.sectional-curvature"}的平面，截面曲率也都变号。

读法：由$g$算到上面任何一个量，数一数一路上乘了几次$g_{ij}$或$g^{ij}$，求过偏导数的也算。偶数次的不变，奇数次的变号，除以一次也算一次。

:::proof
**证明**：[克里斯托费尔符号的公式](lesson:math.differential-geometry.levi-civita-connection#thm-christoffel-general)里，$g^{kl}$和$g_{ij}$的偏导数各变一次号，$\Gamma^k_{ij}$不变。$R^l{}_{kij}$只由它们算出，$R_{ij}$又是直接:term[缩并]{id="math.differential-geometry.contraction"}得来的，所以也都不变。

${R_{lkij}=g_{lm}R^m{}_{kij}}$、${R=g^{ij}R_{ij}}$各用一次度规，变号。$G_{ij}$里的$R\,g_{ij}$变两次号，不变。

截面曲率的分子$g(R(X,Y)Y,X)$用一次$g$，变号。分母是$g$的二次式，不变。
:::

求导的指标升上去，也要用一次度规。$\nabla_k$只靠$\Gamma^k_{ij}$，不变，所以${\nabla^i=g^{ik}\nabla_k}$变号。$R_{ij}$、$G_{ij}$自己不变。它们的:term[散度]{id="math.differential-geometry.covariant-divergence"}是用$\nabla^i$求的，所以变号，是零的仍是零。

在半径为$a$的球面上核一遍。${R_{\theta\theta}=1}$，${R_{\varphi\varphi}=\sin^2\theta}$，${R=\frac2{a^2}}$。换成$-g$，前两个不变，$R$成了$-\frac2{a^2}$。球面没有变，变的只是记账的正负号。

常系数的${\dd t^2-\dd x^2-\dd y^2-\dd z^2}$，$\Gamma^k_{ij}$全是零，曲率怎么算都是零，变不变号也就看不出来。

再把空间换成半径为$a$的三维球面，时间照旧，取$\dd t^2$减去它的度量。这时:term[里奇张量]{id="math.differential-geometry.ricci-tensor"}只剩空间的部分，和三维球面自己的一样。$R$却是$-\frac6{a^2}$，三维球面自己的是$\frac6{a^2}$。

所以照$(+,-,-,-)$的约定，时间照旧、空间像球面那样弯，算出来的$R$是负的。看到书上的一个$R$，先问它用哪种:term[号差]{id="math.differential-geometry.metric-signature"}。

正负号还有别的来源，例如缩并哪两个指标。对照两本书时，要一条一条地换。

## 几何图像

![从一点画出三支两两垂直的箭，竖直向上的强调色的箭标着 v，向右的标着 e₂，斜向左下、朝着读者的标着 e₃。两张涂了淡色的平行四边形都含着 v：一张由 v 和 e₂ 张成，标着「K(v, e₂)」；一张由 v 和 e₃ 张成，标着「K(v, e₃)」。底下由 e₂ 和 e₃ 张成的一张只画虚线边，没有涂色，标着「不含 v，不算」。右边写着：两张含 v 的平面，截面曲率相加，就是 Ric(v, v)。](ricci-sum.svg)

三维空间里，把竖直的单位箭$v$喂给:term[里奇张量]{id="math.differential-geometry.ricci-tensor"}两次。它把含$v$的两张平面的:term[截面曲率]{id="math.differential-geometry.sectional-curvature"}加起来。换一对垂直的$e_2$、$e_3$，相当于让两张涂色的平面绕着$v$一起转，和不变。

![横轴是球的半径 r，以 a 为单位，从 0 到 2。竖轴是体积和平直空间里同半径球的体积之比，从 0 到 2.2。三条实线都从高度 1 出发。水平的一条标着「平直」。往下弯的一条标着「三维球面，R 是正的」，在 r 等于 2 处降到约 0.45。往上弯的一条强调色，标着「双曲空间，R 是负的」，在 r 等于 2 处升到约 2.18。后两条旁边各有一条虚线，是小球的近似式，r 小于约 0.7 时和实线几乎重合，往右越离越开。](ball-volume.svg)

三维里三种:term[常曲率]{id="math.differential-geometry.constant-curvature"}空间，半径相同的球装得下多少。实线是准确的值，虚线是${1-\frac R{30}r^2}$。球面和双曲空间的曲率依次是$\frac1{a^2}$和$-\frac1{a^2}$，所以两条虚线一升一降，开头弯得一样快。

球面的体积公式在例 1 里算。双曲空间的是${2\pi a^3\bigl(\frac12\sinh\frac{2r}a-\frac ra\bigr)}$，$\sinh$是双曲正弦，见[双曲函数](lesson:math.calculus.hyperbolic-functions#def-hyperbolic)，这里只用来画图。

## 例题

### 例 1　弯曲空间里的水箱

设想空间是半径${a=2}$千米的三维球面。有人在里面造一个球形的水箱，从中心到箱壁处处是$1$千米。买水时，他照平直空间的$\frac43\pi r^3$来买。水会多还是会少，差百分之几？

三维球面的度量照讲解的写法：

$$
a^2\bigl[\dd\chi^2+\sin^2\chi\,(\dd\theta^2+\sin^2\theta\,\dd\varphi^2)\bigr].
$$

(1) 不用:term[常曲率]{id="math.differential-geometry.constant-curvature"}的定理，由:term[克里斯托费尔符号]{id="math.differential-geometry.christoffel-symbols"}算出$R_{\chi\chi}$，再求:term[标量曲率]{id="math.differential-geometry.scalar-curvature"}。

(2) 求水箱的容积，和小球的近似式比一比。

**为什么想到这么做**：由$\sqrt{\lvert g\rvert}$写的那个式子，算一个分量只要几个系数。三维球面朝哪个方向看都一样，算出一个方向，别的就都有了。

**推导**：(1) ${\sqrt{\lvert g\rvert}=a^3\sin^2\chi\,\sin\theta}$。取${k=j=\chi}$。${\Gamma^i_{\chi\chi}}$全是零，所以第一、第三项没有了。第四项只用到${\Gamma^\theta_{\chi\theta}=\Gamma^\varphi_{\chi\varphi}=\cot\chi}$：

$$
\begin{aligned}
R_{\chi\chi}&=-\partial_\chi^2\ln(\sin^2\chi)-\Gamma^\theta_{\chi\theta}\Gamma^\theta_{\theta\chi}-\Gamma^\varphi_{\chi\varphi}\Gamma^\varphi_{\varphi\chi}\\
&=\frac2{\sin^2\chi}-2\cot^2\chi=2 .
\end{aligned}
$$

沿$\chi$方向的单位箭是${v=\frac1a\,\partial_\chi}$，所以${\mathrm{Ric}(v,v)=\frac2{a^2}}$。

$\R^4$的转动保持三维球面和它的度量，又能把任一点处的任一支单位箭，转成别处的任一支。所以每支单位箭都报$\frac2{a^2}$，也就是${R_{ij}=\frac2{a^2}\,g_{ij}}$。三支垂直的箭加起来，

$$
R=\frac6{a^2}=1.5\ \text{每平方千米}.
$$

和${k=\frac1{a^2}}$时的${R=6k}$一样。

(2) 把水箱的中心放在${\chi=0}$。走过$\dd\chi$，路长至少是$a\,\dd\chi$，沿$\chi$方向直走恰好取到。所以离中心不超过$r$的点，就是${\chi\le\frac ra}$的点。

$\theta$、$\varphi$积出$4\pi$，容积是

$$
V=4\pi a^3\int_0^{r/a}\sin^2\chi\,\dd\chi=2\pi a^3\Bigl(\frac ra-\frac12\sin\frac{2r}a\Bigr).
$$

代进${a=2}$、${r=1}$，得约$3.984$立方千米。平直的球是${\frac43\pi\approx4.189}$立方千米。比是$0.951$，水箱少装约$4.9\%$，水会多出来。

近似式给出${1-\frac{1.5}{30}\times1^2=0.95}$，少$5\%$，已经很近。

箱壁离中心处处是$1$千米，里面却没有那么大的地方。半径量得一点没错，是空间自己装不下。半径改成$100$米，差的份额约变为原来的百分之一，只有万分之五。球越小，越像在平直空间里。

### 例 2　航图上的空间，地面换成椭球面

[黎曼曲率张量](lesson:math.differential-geometry.riemann-curvature)那一节把地面当作球。真的地面更像一个椭球面，赤道处弯得最厉害，两极最平。航线的长度仍按地面量，不管飞得多高。于是航图上的空间，度量是椭球面的度量再加上$\dd z^2$，$z$是高度。

(1) 求:term[里奇张量]{id="math.differential-geometry.ricci-tensor"}、:term[标量曲率]{id="math.differential-geometry.scalar-curvature"}和:term[爱因斯坦张量]{id="math.differential-geometry.einstein-tensor"}。

(2) 里奇张量的:term[散度]{id="math.differential-geometry.covariant-divergence"}是零吗？爱因斯坦张量的呢？

(3) $G_{ij}$报的是什么？

**为什么想到这么做**：地面是球面时，$K$处处相同，$R$是常数。里奇张量和爱因斯坦张量的散度都是零，分不出谁更特别。椭球面的$K$随纬度变，差别就露出来了。

**推导**：(1) 椭球面的度量记作$h_{ij}$，$K$是它的:term[高斯曲率]{id="math.differential-geometry.gaussian-curvature"}，那一节的例 1 算过。整个度量不随$z$变，$g_{zz}$是$1$。所以指标里带$z$的系数全是零，带$z$的$R_{lkij}$也全是零，和那一节例 2 的道理相同。

只剩地面的两个坐标，由二维的定理，

$$
R_{ij}=K\,h_{ij},\qquad R_{iz}=R_{zz}=0,\qquad R=2K .
$$

前一式的$i$、$j$只取地面的坐标。于是地面的分量${G_{ij}=K\,h_{ij}-\frac12\cdot2K\,h_{ij}=0}$。只剩一个不是零：

$$
G_{zz}=0-\tfrac12\cdot2K\cdot1=-K .
$$

$R_{ij}$不是$g_{ij}$的倍数，$z$方向和地面的方向不一样。

(2) 记${n_i}$为$\dd z$的分量，只有${n_z=1}$。带$z$的$\Gamma$是零，所以${\nabla_in_j=0}$。这样就可以一次写出全部分量：

$$
R_{ij}=K\,(g_{ij}-n_in_j),\qquad G_{ij}=-K\,n_in_j .
$$

求散度，只有$K$要求导。$K$不随高度变，${n^i\,\partial_iK=\partial_zK=0}$，所以

$$
\begin{aligned}
\nabla^iR_{ij}&=\partial_jK-n_j\,n^i\,\partial_iK=\partial_jK,\\
\nabla^iG_{ij}&=-n_j\,n^i\,\partial_iK=0 .
\end{aligned}
$$

里奇张量的散度不是零。它正是$\frac12\partial_jR$，和缩并的恒等式一致。沿经线从赤道走向北极，$K$在减小，总共减小约$1.3\%$。爱因斯坦张量的散度处处是零。

(3) 竖直的单位箭喂两次，$G$报$-K$。$K$是水平的平面的:term[截面曲率]{id="math.differential-geometry.sectional-curvature"}，那张平面恰好和这支箭垂直。

这不是巧合。在三维的黎曼流形（Riemannian manifold）上，取两两垂直的单位箭$v$、$e_2$、$e_3$。$\mathrm{Ric}(v,v)$是含$v$的两张平面之和，$\frac12R$是全部三张之和。相减，

$$
G(v,v)=-K(e_2,e_3).
$$

里奇张量报含着$v$的平面，爱因斯坦张量报和$v$垂直的平面，再变号。

回头看航图。$G_{zz}$随纬度变，却不随高度变。这里系数带$z$的都是零，散度的$z$分量就是$\partial_zG_{zz}$，查的正是后一件。

## 常见误区

- 「:term[标量曲率]{id="math.differential-geometry.scalar-curvature"}就是:term[高斯曲率]{id="math.differential-geometry.gaussian-curvature"}换了个名字。」单位球面上，高斯曲率是$1$，标量曲率是$2$。二维时两者总差$2$倍。三维以上，高斯曲率没有定义，标量曲率照样有，它不是哪一张平面的弯曲。
- 「标量曲率是零，空间就不弯。」拿单位球面和:term[双曲半平面]{id="math.differential-geometry.hyperbolic-half-plane"}合成四维的流形，两边的坐标各管各的。$R$是${2+(-2)=0}$，可是沿球面的那张平面，:term[截面曲率]{id="math.differential-geometry.sectional-curvature"}是$1$。正的和负的抵消了，弯曲还在。
- 「${\nabla^iG_{ij}=0}$是一条要去解的方程，只有合适的:term[度规]{id="math.differential-geometry.pseudo-riemannian-metric"}才满足。」它是恒等式，随手写一个度规都成立。例 2 的航图和引力毫无关系，也成立。三维以上，${G_{ij}=0}$才是对度规的要求，例 2 的度量就不满足它。
