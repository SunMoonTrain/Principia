---
id: math.differential-geometry.riemann-curvature
title: |
  黎曼曲率张量
goal: |
  会由联络算出黎曼曲率张量，并把它解释成向量沿小闭合回路平行移动一圈后的变化。
prerequisites: [math.differential-geometry.tensor-covariant-derivative, math.differential-geometry.theorema-egregium]
minutes: 124
summary: |
  搬箭走一小圈差多少，由黎曼张量定；它处处为零，恰是局部平坦。
status: reviewed
---

## 这一节要回答的问题

住在曲面上的人，只量地面就能知道地面弯了多少。每一点一个数$K$，也就说完了。

我们住的空间是三维的。要是它也弯，每一点还是一个数就够吗？住在里面的人没有「外面」可去，又怎样把它量出来？

## 讲解

### 两条路，两支箭

把地球看成半径为$a$的球。取两条纬线，纬度是$\lambda_1$和$\lambda_2$，后一条靠北。再取经度相差$\Delta\varphi$的两条经线，围出一块地。

从西南角到东北角有两条路。甲先往北，再往东。乙先往东，再往北。两人各拿一支箭，出发时都指正北，一路上照:term[平行移动]{id="math.differential-geometry.parallel-transport"}（parallel transport）搬。

沿经线走，箭和经线的夹角不变。沿纬度$\lambda$的纬线往东走，箭相对正北往右偏，每走一弧度经度，偏$\sin\lambda$弧度。这在[协变导数与平行移动](lesson:math.differential-geometry.covariant-derivative)例 2 里算过。

甲在北边的纬线上往东走，箭偏了${\Delta\varphi\sin\lambda_2}$。乙在南边的纬线上往东走，箭偏了${\Delta\varphi\sin\lambda_1}$。碰头时，两支箭差的角是

$$
\Delta\varphi\,(\sin\lambda_2-\sin\lambda_1).
$$

这块地的面积，恰好是它的$a^2$倍。球面的:term[高斯曲率]{id="math.differential-geometry.gaussian-curvature"}（Gaussian curvature）是${K=\frac1{a^2}}$，所以两支箭差的角就是$K$乘面积。

在平地上，搬箭就是平移，走哪条路都一样。所以「换个次序，差多少」量得出弯曲，用不着离开地面。这一节要把它变成每一点处的一个量，再搬到任意维。

路很短的时候，搬箭就成了求导。[张量的协变导数](lesson:math.differential-geometry.tensor-covariant-derivative)那一节的误区里留下一个数。单位球面上取${V=\partial_\lambda}$，换个次序求两次:term[协变导数]{id="math.differential-geometry.covariant-derivative"}（covariant derivative），差$-1$。后面会看到，它和这两支箭说的是同一件事。

### 求导换次序

设$\nabla$是:term[联络]{id="math.differential-geometry.connection"}（connection）。取三个:term[向量场]{id="math.differential-geometry.vector-field"}（vector field）$X$、$Y$、$Z$。把$Z$沿$X$、沿$Y$各求一次导，换个次序，差的是

$$
\nabla_X\nabla_YZ-\nabla_Y\nabla_XZ .
$$

先看平直的$\R^n$，$\nabla$是平常的方向导数。$Z$的每个分量$Z^k$是函数，换次序差${X(YZ^k)-Y(XZ^k)}$。这正是:term[李括号]{id="math.differential-geometry.lie-bracket"}（Lie bracket）$[X,Y]$作用在$Z^k$上，所以

$$
\nabla_X\nabla_YZ-\nabla_Y\nabla_XZ=\nabla_{[X,Y]}Z .
$$

可见空间一点不弯，它也可以不是零。这一份来自$X$、$Y$自己在变，要先扣掉。

::anchor{id="def-riemann-tensor"}
设$\nabla$是:term[光滑流形]{id="math.differential-geometry.smooth-manifold"}（smooth manifold）$M$上的联络。对$M$上的向量场$X$、$Y$、$Z$，令${R(X,Y)Z=\nabla_X\nabla_YZ-\nabla_Y\nabla_XZ-\nabla_{[X,Y]}Z}$。$R$叫作$\nabla$的:term[黎曼曲率张量]{id="math.differential-geometry.riemann-tensor"}（Riemann curvature tensor）。$\nabla$是:term[度规]{id="math.differential-geometry.pseudo-riemannian-metric"}（metric tensor）$g$的:term[列维-奇维塔联络]{id="math.differential-geometry.levi-civita-connection"}（Levi-Civita connection）时，$R$也叫$g$的黎曼曲率张量。

读法：对$Z$沿两个方向各求一次导，换个次序，差多少。两个场自己变化带来的一份，已经扣掉了。带正号的一项，是先沿$Y$、再沿$X$。

度规定下列维-奇维塔联络，联络又定下$R$。所以住在里面的人，只靠量长度就算得出$R$。

边界情况：${X=Y}$时，$R(X,X)Z$总是零。照刚才的计算，$\R^n$用平常的方向导数，$R$处处是零。

黎曼（Bernhard Riemann）1861 年交给巴黎科学院的一篇讲导热的文章里，已经写出了这个量，带着四个指标。那时还没有联络的说法，他直接由度规的系数和它们的偏导数来写。

名字里有「:term[张量]{id="math.differential-geometry.tensor"}」（tensor），要验证。

::anchor{id="thm-riemann-tensorial"}
**定理（$R$是张量）**　设$\nabla$是光滑流形$M$上的联络，${p\in M}$。则$R(X,Y)Z$在$p$处的值，只由$X$、$Y$、$Z$在$p$处的:term[切向量]{id="math.differential-geometry.tangent-vector"}（tangent vector）决定，对每一个都是线性的。照$Z$、$X$、$Y$的次序喂进去，$R$是$M$上的$(1,3)$型:term[张量场]{id="math.differential-geometry.tensor-field"}（tensor field）。

读法：要问的是这一点弯了多少。三个场在附近怎样变，都不影响答案。

:::proof
**证明思路**：用[张量判别法](lesson:math.differential-geometry.tensor-fields#thm-tensoriality)。可加看得出来，只要查光滑函数$f$能不能从每个入口原样提出来。先看$Z$，用两次乘积的求导法则：

$$
\nabla_X\nabla_Y(fZ)=X(Yf)\,Z+(Yf)\,\nabla_XZ+(Xf)\,\nabla_YZ+f\,\nabla_X\nabla_YZ .
$$

中间两项合起来，把$X$、$Y$对调也不变，相减时抵消。所以定义的前两项相减，多出来的是${\bigl(X(Yf)-Y(Xf)\bigr)Z}$，也就是${([X,Y]f)\,Z}$。

第三项${\nabla_{[X,Y]}(fZ)}$恰好也多出${([X,Y]f)\,Z}$。减掉以后，${R(X,Y)(fZ)=f\,R(X,Y)Z}$。$X$、$Y$两个入口见第 5 题。
:::

反例：不扣第三项，就不是张量。在平面上取${X=\partial_x}$，${Y=x\,\partial_y}$，${Z=y\,\partial_x}$。由前面的式子，没有扣的差是${\nabla_{\partial_y}(y\,\partial_x)=\partial_x}$。在$y$轴上${Y=0}$，张量有一个入口喂进零，只能报零，这里却不是零。

### 写成分量

真的去算，要用坐标。先把指标的次序定下来。

::anchor{id="thm-riemann-components"}
**定理（:term[黎曼曲率张量]{id="math.differential-geometry.riemann-tensor"}的分量）**　设$\nabla$是$n$维:term[光滑流形]{id="math.differential-geometry.smooth-manifold"}上的:term[联络]{id="math.differential-geometry.connection"}，在一张:term[坐标卡]{id="math.differential-geometry.chart"}（coordinate chart）里系数是$\Gamma^k_{ij}$，${\nabla_{\partial_i}\partial_j=\Gamma^k_{ij}\,\partial_k}$。分量$R^l{}_{kij}$由${R(\partial_i,\partial_j)\partial_k=R^l{}_{kij}\,\partial_l}$规定，则${R^l{}_{kij}=\partial_i\Gamma^l_{jk}-\partial_j\Gamma^l_{ik}+\Gamma^l_{im}\Gamma^m_{jk}-\Gamma^l_{jm}\Gamma^m_{ik}}$。有:term[度规]{id="math.differential-geometry.pseudo-riemannian-metric"}$g$时，记${R_{lkij}=g_{lm}\,R^m{}_{kij}}$，它就是${g\bigl(R(\partial_i,\partial_j)\partial_k,\,\partial_l\bigr)}$。

读法：后两个下标$i$、$j$说沿哪两个方向换次序。第一个下标$k$说被求导的是哪支箭，上标$l$说结果的哪个分量。

[取值是向量的张量](lesson:math.differential-geometry.tensor-fields#def-vector-valued-tensor)，下标照喂进去的次序排。这里$k$排在最前，所以最先喂的是$Z$。

:::proof
**证明**：[坐标场的李括号是零](lesson:math.differential-geometry.vector-fields-flows#thm-coordinate-fields)，定义里的第三项不见了。先算一种次序：

$$
\nabla_{\partial_i}\nabla_{\partial_j}\partial_k=\nabla_{\partial_i}\bigl(\Gamma^m_{jk}\,\partial_m\bigr)=(\partial_i\Gamma^l_{jk})\,\partial_l+\Gamma^m_{jk}\,\Gamma^l_{im}\,\partial_l .
$$

把$i$、$j$对调，相减，读出$\partial_l$前面的系数。
:::

别的书约定不一定相同。有的把整个$R$多乘一个负号，有的把$\partial_k$的那个下标排在最后。翻开别的书，先对这两条，再用里面的公式。

拿半径为$a$的球面来试，用余纬（colatitude）$\theta$和经度$\varphi$。不为零的系数只有${\Gamma^\theta_{\varphi\varphi}=-\sin\theta\cos\theta}$和${\Gamma^\varphi_{\theta\varphi}=\Gamma^\varphi_{\varphi\theta}=\cot\theta}$。取${l=i=\theta}$，${k=j=\varphi}$，

$$
\begin{aligned}
R^\theta{}_{\varphi\theta\varphi}&=\partial_\theta\Gamma^\theta_{\varphi\varphi}-\Gamma^\theta_{\varphi\varphi}\,\Gamma^\varphi_{\theta\varphi}\\
&=-\cos^2\theta+\sin^2\theta+\cos^2\theta=\sin^2\theta .
\end{aligned}
$$

它不是零，球面是弯的。

平面用极坐标，$\Gamma^k_{ij}$也不全是零。这时不必去算，直角坐标里系数全是零，$R$的分量也就全是零。:term[张量]{id="math.differential-geometry.tensor"}在一张卡里分量全是零，[在每张卡里都是零](lesson:math.differential-geometry.tensor-fields#thm-tensor-equation)。

$\Gamma^k_{ij}$做不到这一点，它不是张量。[曲面上的克里斯托费尔符号](lesson:math.differential-geometry.christoffel-symbols)第 7 题卡在这里。[高斯绝妙定理](lesson:math.differential-geometry.theorema-egregium)那一节给曲面找到了$K$，现在有了任意维都能用的$R$。

边界情况：一维时，每个指标都只能取$1$，$R$总是零。曲线在空间里拐弯，曲线上的人量不出来。

### 第一种意思：指标的次序

现在来接那个$-1$。记号$\nabla_i\nabla_jV^l$要分两步读。先求出$\nabla_jV^l$，它是$(1,1)$型:term[张量场]{id="math.differential-geometry.tensor-field"}。再对它沿$\partial_i$求:term[协变导数]{id="math.differential-geometry.tensor-covariant-derivative"}。

::anchor{id="thm-ricci-identity"}
**定理（里奇恒等式，Ricci identity）**　设$\nabla$是:term[光滑流形]{id="math.differential-geometry.smooth-manifold"}上无挠（torsion-free）的:term[联络]{id="math.differential-geometry.connection"}，$V$是:term[向量场]{id="math.differential-geometry.vector-field"}，$\omega$是:term[1 形式]{id="math.differential-geometry.one-form"}（one-form）。在每张:term[坐标卡]{id="math.differential-geometry.chart"}里，${\nabla_i\nabla_jV^l-\nabla_j\nabla_iV^l=R^l{}_{kij}\,V^k}$，${\nabla_i\nabla_j\omega_l-\nabla_j\nabla_i\omega_l=-R^k{}_{lij}\,\omega_k}$。

读法：换一次次序，每个上标多出一项$R$，每个下标少一项$R$。函数没有指标，一项也没有，所以函数的[二阶协变导数](lesson:math.differential-geometry.tensor-covariant-derivative#def-second-covariant-derivative)可以换次序。

:::proof
**证明思路**：对$\nabla V$求导时，喂进去的$\partial_j$自己也在变，要扣掉它的一份。所以$\nabla_i\nabla_jV^l$是向量

$$
\nabla_{\partial_i}\nabla_{\partial_j}V-\nabla_W V,\qquad W=\nabla_{\partial_i}\partial_j
$$

的第$l$个分量。无挠时${\nabla_{\partial_i}\partial_j=\nabla_{\partial_j}\partial_i}$，对调相减，后一项抵消。坐标场的:term[李括号]{id="math.differential-geometry.lie-bracket"}是零，剩下的正是$R(\partial_i,\partial_j)V$。1 形式的一条见第 5 题。
:::

回到单位球面，用纬度$\lambda$和经度$\varphi$，${V=\partial_\lambda}$。定理说，那里的差应当是$R^\varphi{}_{\lambda\lambda\varphi}$。用得上的系数是${\Gamma^\varphi_{\varphi\lambda}=\Gamma^\varphi_{\lambda\varphi}=-\tan\lambda}$，所以

$$
R^\varphi{}_{\lambda\lambda\varphi}=\partial_\lambda(-\tan\lambda)+\tan^2\lambda=-\frac1{\cos^2\lambda}+\tan^2\lambda=-1 .
$$

正是那一节误区里的数。那一节第 6 题还写出过${\Gamma(p)=0}$的坐标里差多少，就是这里的分量去掉两项$\Gamma\Gamma$。

有挠时，前一式的右边还要减去${T^k{}_{ij}\,\nabla_kV^l}$，$T$是:term[挠率张量]{id="math.differential-geometry.torsion-tensor"}（torsion tensor），见第 5 题。这时连函数也不能随便换次序。

里奇恒等式和以后的[里奇张量与标量曲率](lesson:math.differential-geometry.ricci-curvature)说的是两件东西，只是用了同一个人的名字。

### 第二种意思：走一小圈

开头的两条路，合起来就是一圈。现在在任意的:term[光滑流形]{id="math.differential-geometry.smooth-manifold"}上，沿坐标线走很小的一圈。

::anchor{id="thm-small-loop"}
**定理（沿小回路搬一圈）**　设$\nabla$是光滑流形上的:term[联络]{id="math.differential-geometry.connection"}，在含$p$的一张:term[坐标卡]{id="math.differential-geometry.chart"}里取定两个不同的指标$i$、$j$。从$p$出发，依次让$x^i$增加$\varepsilon$，让$x^j$增加$\delta$，让$x^i$减少$\varepsilon$，让$x^j$减少$\delta$，回到$p$。把$p$处的:term[切向量]{id="math.differential-geometry.tangent-vector"}$V$沿这一圈作:term[平行移动]{id="math.differential-geometry.parallel-transport"}，回来时成了${V+\Delta V}$。则${\Delta V^l=-\varepsilon\delta\,R^l{}_{kij}(p)\,V^k+\varepsilon\delta\,O(\lvert\varepsilon\rvert+\lvert\delta\rvert)}$，末一项在$\varepsilon$、$\delta$够小时，绝对值不超过$\lvert\varepsilon\delta\rvert(\lvert\varepsilon\rvert+\lvert\delta\rvert)$的某个常数倍。

读法：箭的变化，主要的一份和走过的小块的大小成正比，比例由$R$定。边长都减半，这一份剩四分之一，误差的上界剩八分之一。

:::proof
**证明思路**：取$p$的坐标全是零，别的坐标不动。${x^i=s}$、${x^j=t}$的点记作$(s,t)$。

先沿$x^i$方向，把$V$搬到各个$(s,0)$。再从那里沿$x^j$方向，搬到$(s,t)$。于是这一小片上每点有一支箭$E(s,t)$。

$E$光滑地依赖位置。把点的坐标$x$和箭的分量$Y$合在一起，当作未知数。沿$x^j$方向搬箭，就是解

$$
(x^j)'=1,\qquad (Y^l)'=-\Gamma^l_{jk}(x)\,Y^k,
$$

别的坐标不变。右边都是光滑函数，所以搬箭就是一个光滑的:term[向量场]{id="math.differential-geometry.vector-field"}的:term[流]{id="math.differential-geometry.flow"}（flow），沿$x^i$方向也一样。由[流的性质](lesson:math.differential-geometry.vector-fields-flows#thm-flow)，搬到的箭，光滑地依赖起点、起点处的箭和走了多远。两段接起来，$E$就是$s$、$t$的光滑函数。

让$E$不随别的坐标变，它就是$p$附近的向量场。照做法，在这一片上处处${\nabla_{\partial_j}E=0}$，在${t=0}$处还有${\nabla_{\partial_i}E=0}$。由$R$的定义，

$$
\nabla_{\partial_j}\nabla_{\partial_i}E=\nabla_{\partial_i}\nabla_{\partial_j}E+R(\partial_j,\partial_i)E=-R(\partial_i,\partial_j)E .
$$

所以$\nabla_{\partial_i}E$从${t=0}$处的零长出来。在$(s,t)$处，

$$
\nabla_{\partial_i}E=-t\,R(\partial_i,\partial_j)V+t\,O(\lvert s\rvert+\lvert t\rvert).
$$

走完前两段，手里的箭是$E(\varepsilon,\delta)$。第三段沿${t=\delta}$往回走，手里的箭$W$平行，$E$却不平行。所以${W-E}$的:term[协变导数]{id="math.differential-geometry.covariant-derivative"}是${-\nabla_{\partial_i}E}$，约等于${\delta\,R(\partial_i,\partial_j)V}$。

$x^i$减少$\varepsilon$，差攒到约${-\varepsilon\delta\,R(\partial_i,\partial_j)V}$。第四段沿${s=0}$走，$E$在这里是平行的，走回来正好是$V$。差跟着搬回来，只再改变更高阶的零头。
:::

用球面把正负号验一遍。取${x^i=\theta}$，${x^j=\varphi}$，也就是先往南，再往东，再往北，再往西。从球外往下看，这一圈是逆时针的。

取箭指正东，${V=\partial_\varphi}$。于是${\Delta V^\theta\approx-\varepsilon\delta\,\sin^2\theta}$，是负的，箭往北偏了一点。由正东转向正北，正是逆时针。

再看大小。往北的一份长${a\,\varepsilon\delta\sin^2\theta}$，箭长${a\sin\theta}$，转过的角约是${\varepsilon\delta\sin\theta}$。小块的面积约是${a^2\varepsilon\delta\sin\theta}$。相除得$\frac1{a^2}$，和开头的两支箭一样。

### 有哪些对称性

$R$带四个指标，$n$维时有$n^4$个分量。四维就是$256$个。其实远没有这么多，它们之间有许多关系。

从[一点处${\Gamma=0}$的坐标](lesson:math.differential-geometry.tensor-covariant-derivative#thm-coordinates-at-point)来看，最清楚。

::anchor{id="thm-riemann-at-point"}
**定理（由:term[度规]{id="math.differential-geometry.pseudo-riemannian-metric"}的二阶导数写$R$）**　设$g$是:term[光滑流形]{id="math.differential-geometry.smooth-manifold"}上的度规，正定不正定都行，$R_{lkij}$由$g$的:term[列维-奇维塔联络]{id="math.differential-geometry.levi-civita-connection"}算出。若在一张:term[坐标卡]{id="math.differential-geometry.chart"}里，$g_{ij}$的一阶偏导数在点$p$处全是零，则在$p$这一点，${R_{lkij}=\tfrac12\bigl(\partial_i\partial_kg_{lj}+\partial_j\partial_lg_{ik}-\partial_i\partial_lg_{jk}-\partial_j\partial_kg_{il}\bigr)}$。

读法：一阶的变化调平以后，$R$就是度规的四个二阶偏导数加加减减，再取一半。

:::proof
**证明**：先在$p$附近写全。由[克里斯托费尔符号的公式](lesson:math.differential-geometry.levi-civita-connection#thm-christoffel-general)，

$$
g_{lm}\,\Gamma^m_{jk}=\tfrac12\bigl(\partial_jg_{kl}+\partial_kg_{jl}-\partial_lg_{jk}\bigr).
$$

两边对$x^i$求偏导，再代$p$。在$p$处$g_{lm}$的偏导数是零，左边就是${g_{lm}\,\partial_i\Gamma^m_{jk}}$。把$i$、$j$对调，相减，${\partial_i\partial_jg_{kl}}$抵消，剩下右边的四项。

在$p$处$\Gamma^k_{ij}$也是零，所以分量式里两项$\Gamma\Gamma$不见了。所以左边相减的结果，正是$R_{lkij}$。
:::

这个式子只管$p$这一点。离开$p$，要把带$\Gamma\Gamma$的项补回来。

::anchor{id="thm-riemann-symmetries"}
**定理（:term[黎曼曲率张量]{id="math.differential-geometry.riemann-tensor"}的对称性）**　设$\nabla$是光滑流形上的:term[联络]{id="math.differential-geometry.connection"}，$g$是度规，正定不正定都行，则 (1) 对任何$\nabla$，${R^l{}_{kij}=-R^l{}_{kji}}$。(2) $\nabla$无挠时，${R^l{}_{kij}+R^l{}_{ijk}+R^l{}_{jki}=0}$，这叫作第一比安基恒等式（first Bianchi identity）。(3) $\nabla$与$g$相容（metric-compatible）时，${R_{lkij}=-R_{klij}}$。(4) $\nabla$是$g$的列维-奇维塔联络时，${R_{lkij}=R_{ijlk}}$。

读法：把四个下标分成前后两对。每一对自己对调，变号。两对整个互换，不变。后三个下标轮换着加，得零。

:::proof
**证明思路**：先设$\nabla$是列维-奇维塔联络。四条都是:term[张量]{id="math.differential-geometry.tensor"}等式，任取一点$p$，用由二阶导数写$R$的那条定理，右边有四项。

- $l$、$k$对调，第一项和第三项互换，第二项和第四项互换，正负都相反。这是 (3)。
- 前后两对互换，头两项互换，后两项各自不变。这是 (4)。
- $i$、$j$对调得 (1)。$k$、$i$、$j$轮换三次相加，十二项两两抵消，得 (2)。

条件少的时候，不能用这种坐标，要另证。(1) 由$R$的定义直接看出。(2) 只要${\Gamma^k_{ij}=\Gamma^k_{ji}}$：把分量式轮换三次相加，每一项都有一个和它相消。

(3) 只要相容，见第 5 题。(4) 由前三条推出，见第 6 题，所以无挠和相容都用上了。
:::

条件不能省。在$\R^3$里用点积，规定联络的系数只有两个不是零：${\Gamma^z_{yy}=x}$，${\Gamma^y_{yz}=-x}$。意思是沿$y$方向走，箭就绕$x$轴的方向转，转的快慢和$\lvert x\rvert$成正比。

它与点积相容，但是有挠。算得

$$
R(\partial_x,\partial_y)\partial_z=-\partial_y,\qquad R(\partial_y,\partial_z)\partial_x=0,\qquad R(\partial_z,\partial_x)\partial_y=0 .
$$

三个加起来不是零，(2) 不成立。(4) 也不成立：${R_{zyxy}=1}$，${R_{xyzy}=0}$。

### 每一点要几个数

::anchor{id="thm-riemann-count"}
**定理（独立分量的个数）**　设${n\ge1}$。满足 (a) ${R_{lkij}=-R_{lkji}=-R_{klij}}$，(b) ${R_{lkij}=R_{ijlk}}$，(c) ${R_{lkij}+R_{lijk}+R_{ljki}=0}$的$n^4$个数，全体组成$\frac{n^2(n^2-1)}{12}$维的向量空间（vector space）。并且不论取什么:term[号差]{id="math.differential-geometry.metric-signature"}（signature），每一组这样的数，都是$\R^n$原点附近某个:term[度规]{id="math.differential-geometry.pseudo-riemannian-metric"}在原点处的$R_{lkij}$。

| 维数 | 1 | 2 | 3 | 4 |
| --- | --- | --- | --- | --- |
| 要几个数 | 0 | 1 | 6 | 20 |

读法：在一点处取定一组基，曲面上一个数够用，三维空间要六个，四维时空要二十个。这就回答了开头的问题。后半句还说，这些数一个也不多余，别的关系是没有的。

:::proof
**证明思路**：前一对下标反对称，只有${N=\frac{n(n-1)}2}$种取法。后一对也一样。由 (b)，排成一个$N$阶的对称矩阵（symmetric matrix），有$\frac{N(N+1)}2$个数。

(c) 只在四个下标各不相同时才添新的要求，每四个不同的值添一条。相减就是要的个数。

反过来，给了一组数，在原点附近取${g_{ij}=\pm\delta_{ij}-\frac13R_{ikjl}\,x^kx^l}$。代进由二阶导数写$R$的式子，用 (a) 到 (c) 整理，正好得回这组数。完整的见第 6 题。
:::

还欠着一个问题。[张量的协变导数](lesson:math.differential-geometry.tensor-covariant-derivative)那一节说，一阶偏导数可以在一点处全消掉。二阶的呢？

::anchor{id="thm-second-derivatives"}
**定理（二阶偏导数消不消得掉）**　设$g$是$n$维:term[光滑流形]{id="math.differential-geometry.smooth-manifold"}上的度规，正定不正定都行，$p$是一点。有含$p$的:term[坐标卡]{id="math.differential-geometry.chart"}，使$g_{ij}$的一阶、二阶偏导数在$p$处全是零，当且仅当$g$的:term[黎曼曲率张量]{id="math.differential-geometry.riemann-tensor"}在$p$处是零。

读法：一阶的总消得掉。二阶的消不消得掉，就看$R$。

:::proof
**证明**：有这样的卡，由二阶导数的式子，$R$在$p$处的分量全是零。

反过来，先取一张卡，使$p$的坐标全是零，${\partial_kg_{ij}(p)=0}$，于是${\Gamma^k_{ij}(p)=0}$。取下面三个数在$p$处的平均，记作$S^k_{lij}$：

$$
\partial_l\Gamma^k_{ij},\qquad \partial_i\Gamma^k_{jl},\qquad \partial_j\Gamma^k_{li}.
$$

它对三个下标都对称。令

$$
\bar x^k=x^k+\tfrac16\,S^k_{lij}\,x^lx^ix^j .
$$

新旧坐标只差三次项。所以$\bar x^k$在附近也是坐标，$g_{ij}$和一阶偏导数在$p$处的值都不变。

照[联络系数的换法](lesson:math.differential-geometry.levi-civita-connection#thm-connection-change)，新的$\partial_l\Gamma^k_{ij}$在$p$处是旧的减去$S^k_{lij}$。所以在新坐标里，那三个数的平均是零。

现在用上${R=0}$。在$p$处${\Gamma=0}$，它就是说${\partial_i\Gamma^k_{jl}=\partial_j\Gamma^k_{il}}$。$\Gamma$的两个下标又能对调，所以$\partial_l\Gamma^k_{ij}$对三个下标都对称，那三个数相等。平均是零，它们就都是零。

最后，对${\partial_kg_{ij}=\Gamma^l_{ki}\,g_{lj}+\Gamma^l_{kj}\,g_{il}}$再求一次偏导，代$p$，得二阶偏导数全是零。
:::

个数也对得上。四维时，$g_{ij}$有十个，每个有十个二阶偏导数，一共$100$个数。换坐标时，三次项有$80$个系数可以调。剩下的$20$个调不掉，正好是$R$的个数。

所以那一节赤道上的$-2$，不是坐标挑得不好。不论换什么坐标，总有一个一阶或二阶的偏导数留着，因为地球是弯的。

### 第三种意思：高斯曲率

二维时只剩一个数，它应当就是:term[高斯曲率]{id="math.differential-geometry.gaussian-curvature"}。

::anchor{id="thm-gauss-curvature-match"}
**定理（二维时就是高斯曲率）**　设$g$是:term[正则曲面]{id="math.differential-geometry.regular-surface"}（regular surface）的:term[第一基本形式]{id="math.differential-geometry.first-fundamental-form"}（first fundamental form），$K$是高斯曲率。在每个:term[局部参数化]{id="math.differential-geometry.local-parametrization"}（local parametrization）下，${K=\frac{R_{1212}}{g_{11}g_{22}-g_{12}^2}}$，并且${R_{lkij}=K\,(g_{li}\,g_{kj}-g_{lj}\,g_{ki})}$。

读法：知道了$K$和$g_{ij}$，$R$的每个分量就都知道了，没有别的内容。

:::proof
**证明**：在分量式里取${l=i=2}$，${k=j=1}$：

$$
R^2{}_{121}=\partial_2\Gamma^2_{11}-\partial_1\Gamma^2_{21}+\Gamma^2_{2m}\Gamma^m_{11}-\Gamma^2_{1m}\Gamma^m_{21}.
$$

把$m$的两项写开，它和[高斯方程](lesson:math.differential-geometry.theorema-egregium#thm-gauss-equation)的右边逐项相同。高斯方程的左边是$EK$，也就是${g_{11}K}$，所以${R^2{}_{121}=g_{11}K}$。

前一对下标反对称，${R_{1121}=0}$，也就是${g_{11}R^1{}_{121}+g_{12}R^2{}_{121}=0}$。所以${R^1{}_{121}=-g_{12}K}$。于是

$$
R_{2121}=g_{21}R^1{}_{121}+g_{22}R^2{}_{121}=(g_{11}g_{22}-g_{12}^2)\,K .
$$

两对下标各对调一次，${R_{1212}=R_{2121}}$。其余的分量，或者是零，或者和它只差正负号，和第二个式子的右边逐个对得上。
:::

高斯方程的证明用到了曲面在空间里的样子。现在右边的一切都由:term[度规]{id="math.differential-geometry.pseudo-riemannian-metric"}算出，不提空间。

所以没有放在空间里的二维流形，也可以拿定理的第一个式子来定义高斯曲率。

::anchor{id="def-gaussian-curvature-2d"}
设$g$是二维:term[光滑流形]{id="math.differential-geometry.smooth-manifold"}上的:term[黎曼度量]{id="math.differential-geometry.riemannian-metric"}（Riemannian metric），不论这个流形放没放在空间里。$R_{lkij}$是$g$的:term[黎曼曲率张量]{id="math.differential-geometry.riemann-tensor"}在一张:term[坐标卡]{id="math.differential-geometry.chart"}里的分量。把$\frac{R_{1212}}{g_{11}g_{22}-g_{12}^2}$叫作$g$的高斯曲率，仍记作$K$。

读法：不管$g$从哪里来，都照同一个式子算。正则曲面用自己的第一基本形式时，算出的就是原来的$K$。

$K$和坐标无关，理由在后面给出，那时说的是朝哪张平面看。${R_{lkij}=K\,(g_{li}\,g_{kj}-g_{lj}\,g_{ki})}$也照样成立，由$K$的这个式子和$R$的对称性就得出。

边界情况：度规不定时，分母是负的，比值照样算得出。它后面另起名字，不叫高斯曲率。

[黎曼度量](lesson:math.differential-geometry.riemannian-metrics)第 7 题要找一个由度量算出、换坐标不变的数，这就是了。那里算出北极周围的圈长$2\pi\sin r$，比平面上的$2\pi r$短，球面上${K>0}$。

试一个没有放在空间里的。:term[双曲半平面]{id="math.differential-geometry.hyperbolic-half-plane"}（hyperbolic half-plane）的度量是$\frac{\dd x^2+\dd y^2}{y^2}$。不为零的系数是${\Gamma^x_{xy}=\Gamma^x_{yx}=\Gamma^y_{yy}=-\frac1y}$和${\Gamma^y_{xx}=\frac1y}$，所以

$$
R^x{}_{yxy}=-\partial_y\Gamma^x_{xy}+\Gamma^x_{xy}\Gamma^y_{yy}-\Gamma^x_{yx}\Gamma^x_{xy}=-\frac1{y^2}+\frac1{y^2}-\frac1{y^2}=-\frac1{y^2}.
$$

两个对角元都是$\frac1{y^2}$，得${K=-1}$，处处一样。它的正负和球面相反。

搬箭走一小圈的说法，在二维也简单了，可以只说一个角。

::anchor{id="thm-loop-angle"}
**定理（二维时箭转过的角）**　设$g$是二维光滑流形上的黎曼度量，$K$是它的高斯曲率，$x^1$、$x^2$是含$p$的坐标，从$\partial_1$转向$\partial_2$算逆时针。从$p$出发，沿坐标线逆时针走一小圈，两边各让坐标增加$\varepsilon$、$\delta$，都是正数。用$g$的:term[列维-奇维塔联络]{id="math.differential-geometry.levi-civita-connection"}把一支箭沿这一圈作:term[平行移动]{id="math.differential-geometry.parallel-transport"}，它逆时针转过$K(p)$乘面积那么多弧度，误差是${\varepsilon\delta\,O(\varepsilon+\delta)}$。${K<0}$时是顺时针转。

读法：${K>0}$时，箭跟着绕圈的方向转。${K<0}$时，箭反着转。

:::proof
**证明**：在$p$处取互相垂直的单位箭$e_1$、$e_2$，从前一支到后一支是逆时针。由${R_{lkij}=K(g_{li}g_{kj}-g_{lj}g_{ki})}$，

$$
R(e_1,e_2)e_1=-K\,e_2,\qquad R(e_1,e_2)e_2=K\,e_1 .
$$

所以${-R(e_1,e_2)}$把每支箭逆时针转$90^\circ$，再乘上$K$。记$\lvert g\rvert$为$\det(g_{ij})$。因为$R$对这两个入口是反对称的，${R(\partial_1,\partial_2)=\sqrt{\lvert g\rvert}\,R(e_1,e_2)}$。

小块的面积约是${\sqrt{\lvert g\rvert}\,\varepsilon\delta}$。由小回路的定理，把$V$逆时针转$90^\circ$，再乘上$K$和面积，就近似是箭的变化。平行移动保持长度，这样的变化就是转过$K$乘面积。
:::

「转过一个角」要有两个条件：二维，正定。三维以上，不同的箭一般转得不一样多。:term[不定度规]{id="math.differential-geometry.indefinite-metric"}（indefinite metric）下，箭变成什么样，一般不能用转动来说。小回路的定理本身，不用这两个条件。

### 朝哪张平面看

三维以上，$R$有许多个数。可以一张平面一张平面地看，每次还是只有一个数。

::anchor{id="def-sectional-curvature"}
设$g$是$n$维:term[光滑流形]{id="math.differential-geometry.smooth-manifold"}$M$上的:term[度规]{id="math.differential-geometry.pseudo-riemannian-metric"}，${n\ge2}$，$R$是它的:term[黎曼曲率张量]{id="math.differential-geometry.riemann-tensor"}，${p\in M}$。设$X$、$Y$是$p$处线性无关的:term[切向量]{id="math.differential-geometry.tangent-vector"}，并且${D=g(X,X)\,g(Y,Y)-g(X,Y)^2\ne0}$。令${K(X,Y)=\frac{g(R(X,Y)Y,\,X)}D}$，这个数叫作$X$、$Y$张成的平面的:term[截面曲率]{id="math.differential-geometry.sectional-curvature"}（sectional curvature）。

读法：度规正定时，沿这张平面走一小圈。一支在平面里的箭，回来时在平面里转过的那一份，除以小圈的面积，就近似是它。

写成分量，分子是${R_{lkij}\,X^lY^kX^iY^j}$。二维时只有一张平面，取$X$、$Y$为两个坐标场，就是刚才的$\frac{R_{1212}}{g_{11}g_{22}-g_{12}^2}$。

它为什么只和平面有关？在同一张平面里换两支箭，${X'=aX+bY}$，${Y'=cX+dY}$。$R$对后两个入口反对称，所以${R(X',Y')=(ad-bc)\,R(X,Y)}$。

由对称性 (3)，前一对也反对称，又多出一个${ad-bc}$。分子一共乘上${(ad-bc)^2}$，$D$也乘上${(ad-bc)^2}$，比值不变。二维的$K$和坐标无关，就是这个道理。

为什么要${D\ne0}$：度规正定时，它是平行四边形面积的平方，总是正的。度规不定时可以是零。看度规${\dd t^2-\dd x^2-\dd y^2}$，取${X=\partial_t+\partial_x}$，${Y=\partial_y}$。这时${g(X,X)=g(X,Y)=0}$，所以${D=0}$，这张平面没有截面曲率。

由$R$算得出截面曲率，反过来也行。

::anchor{id="thm-sectional-determines"}
**定理（截面曲率定下$R$）**　设$g$是$n$维光滑流形上的度规，正定不正定都行，${n\ge2}$，$p$是一点。在$p$处，已知$g$，又已知每一张有截面曲率的平面的截面曲率，那里的$R$就定下来了。

读法：一张一张平面看下去，$R$的消息一点也没有丢。

说准一点。设一组数$S_{lkij}$也有$R_{lkij}$的那些对称性。对每一张这样的平面，由它算出的截面曲率又和由$R_{lkij}$算出的一样。那么两组数逐个相同。

这是定理，这里不证。证它只用对称性，把一般的$g(R(X,Y)Z,W)$写成许多张平面的分子加加减减，是一段长的代数。

度规不定时，${D=0}$的平面没有截面曲率，这也不碍事。$D$是两支箭的分量的多项式，又不恒为零。所以把两支箭稍稍挪动，总能使${D\ne0}$。

分子随箭连续地变，附近的都知道了，这些平面的分子也就跟着定下来。

### 什么时候是平的

::anchor{id="def-flat"}
设$g$是$n$维:term[光滑流形]{id="math.differential-geometry.smooth-manifold"}$M$上的:term[度规]{id="math.differential-geometry.pseudo-riemannian-metric"}。如果每一点都有含它的:term[坐标卡]{id="math.differential-geometry.chart"}，在整张卡上${g_{ij}=\pm\delta_{ij}}$，就说$g$是:term[平坦]{id="math.differential-geometry.flat-metric"}（flat）的。

读法：每一小片拿来量，都和$\R^n$的一小片一样。正定时，$\R^n$用的就是点积。

::anchor{id="thm-flat"}
**定理（平坦的判据）**　设$g$是光滑流形$M$上的度规，正定不正定都行。$g$是平坦的，当且仅当$g$的:term[黎曼曲率张量]{id="math.differential-geometry.riemann-tensor"}在$M$上处处是零。

:::proof
**证明思路**：$g$平坦时，在那样的卡里系数都是常数，$\Gamma^k_{ij}$全是零，所以${R=0}$。

反过来，设${R=0}$，取一点$p$。在$p$处取一组两两垂直的基，每支$v_a$都有${g(v_a,v_a)=\pm1}$。先沿$x^1$方向，再沿$x^2$方向，这样依次走到最后一个坐标，把它们:term[平行移动]{id="math.differential-geometry.parallel-transport"}到附近各点。得到的场记作$E_a$，它们是光滑的，道理和小回路的证明里一样。

一般说来，$E_a$只沿最后走的方向平行。拿头两个方向来看，和小回路的证明一样，${\nabla_{\partial_2}E_a=0}$。又${R=0}$，所以

$$
\nabla_{\partial_2}\nabla_{\partial_1}E_a=\nabla_{\partial_1}\nabla_{\partial_2}E_a=0 .
$$

$\nabla_{\partial_1}E_a$沿$x^2$方向平行，在${x^2=0}$处是零，所以处处是零。每多走一个方向，照样论证一次。最后，$E_a$沿每个方向都平行。

:term[列维-奇维塔联络]{id="math.differential-geometry.levi-civita-connection"}无挠，所以${[E_a,E_b]=\nabla_{E_a}E_b-\nabla_{E_b}E_a=0}$。这在$p$附近处处成立，$E_a$又线性无关。由[什么样的场是坐标场](lesson:math.differential-geometry.vector-fields-flows#thm-coordinate-fields)，有坐标使$E_a$正是它的坐标场。

它又与$g$相容，所以$g(E_a,E_b)$在这一片上是常数，处处等于$\pm\delta_{ab}$。
:::

三个条件各有用处。${R=0}$使一小片里搬箭和路无关，无挠使搬来的箭能当坐标场，相容使$g_{ij}$不变。

于是判断弯不弯，有了一个机械的办法。有一个分量在一点处不是零，就是弯的，不必再去试别的坐标。印刷厂想找一套坐标，使小的色差处处等于直线距离。能不能在小范围里找到，看颜色组成的流形上，$R$是不是处处为零。

例子：[列维-奇维塔联络](lesson:math.differential-geometry.levi-civita-connection)那一节的${x^2\,\dd t^2-\dd x^2}$，${x>0}$。系数${\Gamma^x_{tt}=x}$，${\Gamma^t_{tx}=\Gamma^t_{xt}=\frac1x}$，都不是零。搬箭时一个方向拉长，一个方向压短，样子很怪。可是

$$
R^x{}_{txt}=\partial_x\Gamma^x_{tt}-\Gamma^x_{tt}\,\Gamma^t_{xt}=1-x\cdot\frac1x=0 .
$$

二维只有这一个独立的分量，所以它是平坦的。

坐标也找得到。令${U=x\,e^t}$，${W=x\,e^{-t}}$，则${\dd U\,\dd W=\dd x^2-x^2\,\dd t^2}$。再令${T=\frac{U-W}2}$，${X=\frac{U+W}2}$。度规${x^2\,\dd t^2-\dd x^2}$就写成了${\dd T^2-\dd X^2}$，原来只是平坦的一片换了一套坐标。

边界情况有两种：

- 只在一点处${R=0}$，不够。:term[环面]{id="math.topology.torus"}（torus）像轮胎，顶上那一圈，$K$是零，可是附近的$K$不是零。那里取不到平坦的坐标。
- 整个流形不一定是$\R^n$。圆柱面是平坦的，可绕一圈会回到原处。圆锥面去掉尖也平坦，箭绕着尖搬一圈，[却转了一个角](lesson:math.differential-geometry.covariant-derivative)，见那一节例 1。${R=0}$只保证在一小片里搬箭和路无关。

## 几何图像

![两个并排的球，都从斜上方看，各画出同一块地：南北两边是北纬 10 度和 60 度的纬线，东西两边是相差 60 度的两条经线。左图标题是「两条路」。从西南角出发有一支指正北的箭。实线的路标着「甲」，先沿西边的经线往北，再沿北边的纬线往东。虚线的路标着「乙」，先沿南边的纬线往东，再沿东边的经线往北。东北角画着两支强调色的箭，都偏在正北的右边，甲的偏得多，乙的偏得少。右图标题是「走一圈」。从西北角出发，四条边依次标着 1、2、3、4，方向是往南、往东、往北、往西，从外面看是逆时针。每个角上画着搬到那里的箭。西北角有两支：一支指正北，标着「出发时」；一支偏在它的左边，标着「回来时」。](two-routes.svg)

左图是开头的两个人。块很大，差得看得清：甲的箭偏约$52^\circ$，乙的约$10^\circ$，相差约$42^\circ$。

右图把同一块地绕一圈，逆时针走，箭也逆时针转了同样的约$42^\circ$。用角的弧度数除以面积，得到的就是$\frac1{a^2}$。

## 例题

### 例 1　用多大的球代替椭球面

地球的赤道鼓出来一点，两极扁一点，常用椭球面（ellipsoid）来代表。赤道半径${a=6378.1}$千米，极半径${b=6356.8}$千米。

工程测量里，一小片地方常拿一个球面来代替它，计算简单得多。球的半径该取多少？赤道鼓出来，那里是不是弯得最厉害？

用纬度$\lambda$（法线和赤道面的夹角）和经度$\varphi$作坐标。记${w=a^2\cos^2\lambda+b^2\sin^2\lambda}$，椭球面的度量当作已知：

$$
M^2\,\dd\lambda^2+N^2\cos^2\lambda\,\dd\varphi^2,\qquad M=\frac{a^2b^2}{w^{3/2}},\quad N=\frac{a^2}{w^{1/2}} .
$$

(1) 求$R^\lambda{}_{\varphi\lambda\varphi}$和:term[高斯曲率]{id="math.differential-geometry.gaussian-curvature"}$K$。

(2) 在一处取球面的半径，使箭搬一小圈转过的角，和椭球面上一样。赤道、北纬$45^\circ$、北极处各取多少？

**为什么想到这么做**：$M$、$N$的式子很繁，直接求导会一团糟。先不代进去，看几何上有没有现成的关系。

${\rho=N\cos\lambda}$是到地轴的距离。往北走一小段${M\,\dd\lambda}$，经线的方向朝地轴倾斜，$\rho$减少${M\sin\lambda\,\dd\lambda}$。所以${\rho'=-M\sin\lambda}$，撇号表示对$\lambda$求导。

**推导**：(1) 度量是对角的，${g_{\lambda\lambda}=M^2}$，${g_{\varphi\varphi}=\rho^2}$，都只随纬度变。不为零的系数是

$$
\Gamma^\lambda_{\lambda\lambda}=\frac{M'}M,\qquad \Gamma^\lambda_{\varphi\varphi}=-\frac{\rho\rho'}{M^2}=\frac{\rho\sin\lambda}M,\qquad \Gamma^\varphi_{\lambda\varphi}=\Gamma^\varphi_{\varphi\lambda}=\frac{\rho'}\rho=-\frac{M\sin\lambda}\rho .
$$

代进分量式，

$$
\begin{aligned}
R^\lambda{}_{\varphi\lambda\varphi}&=\partial_\lambda\Gamma^\lambda_{\varphi\varphi}+\Gamma^\lambda_{\lambda\lambda}\Gamma^\lambda_{\varphi\varphi}-\Gamma^\lambda_{\varphi\varphi}\Gamma^\varphi_{\lambda\varphi}\\
&=\Bigl(\frac{\rho\cos\lambda}M-\sin^2\lambda-\frac{M'\rho\sin\lambda}{M^2}\Bigr)+\frac{M'\rho\sin\lambda}{M^2}+\sin^2\lambda\\
&=\frac{\rho\cos\lambda}M .
\end{aligned}
$$

$M'$自己消掉了。降下指标，乘上$M^2$，再除以${g_{\lambda\lambda}g_{\varphi\varphi}=M^2\rho^2}$，

$$
K=\frac{\cos\lambda}{M\rho}=\frac1{MN}.
$$

(2) 箭转过的角约是$K$乘面积，所以要两边的$K$相等。球的半径取$\frac1{\sqrt K}=\sqrt{MN}$。

- 赤道：${M=\frac{b^2}a}$，${N=a}$，半径是${b=6356.8}$千米。
- 北纬$45^\circ$：${w=\frac{a^2+b^2}2}$。半径是${\frac{a^2b}w=\frac{2a^2b}{a^2+b^2}}$，约$6378.1$千米。
- 北极：$(\lambda,\varphi)$在那里不是坐标，让纬度趋于$90^\circ$取极限。$M$和$N$都趋于$\frac{a^2}b$，它就是半径。代进去约是$6399.5$千米。

球越小，弯得越厉害。所以赤道上确实弯得最厉害，两极最平。赤道处的$K$是北极处的${\frac{a^4}{b^4}\approx1.013}$倍。

有意思的是赤道上的半径。那里离地心$6378.1$千米，代替的球却只有$6356.8$千米。弯多少和离地心多远是两件事，$K$只听量地面的人说。

### 例 2　航图上的空间

航线多长，习惯上按地面量，不管飞机飞得多高。飞在一万米高处，实际走的路长一点点，图上就略去了。

把地球看成半径为$a$的球，$z$是高度，$\theta$是余纬。照这个习惯，地面以上的空间配的度量是

$$
a^2(\dd\theta^2+\sin^2\theta\,\dd\varphi^2)+\dd z^2 .
$$

(1) 求它的:term[黎曼曲率张量]{id="math.differential-geometry.riemann-tensor"}。

(2) 求水平的平面、竖直的平面的:term[截面曲率]{id="math.differential-geometry.sectional-curvature"}。

(3) 真实的空间，高处的一圈更长，度量是${(a+z)^2(\dd\theta^2+\sin^2\theta\,\dd\varphi^2)+\dd z^2}$。它的黎曼曲率张量是什么？

**为什么想到这么做**：三维有六个独立的分量，先看哪些不用算。航图的度量里，高度和水平的两个坐标各管各的，带$z$的系数应当全是零。

**推导**：(1) $g_{ij}$都不随$z$变，$g_{zz}$是常数。所以指标里有$z$的系数全是零。别的和球面的一样，也不随高度变。

代进分量式，四个指标里只要有一个是$z$，每一项就都是零。只剩下球面的那一个：

$$
R_{\theta\varphi\theta\varphi}=a^2\cdot\sin^2\theta .
$$

连同对称性给出的几个，别的都是零。

(2) 水平的平面由$\partial_\theta$、$\partial_\varphi$张成，

$$
\frac{a^2\sin^2\theta}{a^2\cdot a^2\sin^2\theta}=\frac1{a^2}.
$$

竖直的平面由一支水平的箭$X$和$\partial_z$张成。$R$喂进$\partial_z$就是零，所以截面曲率是$0$。

同一点处，朝不同的平面看，弯得不一样。所以三维里一个数不够。

(3) 现在${\Gamma^\theta_{\theta z}=\frac1{a+z}}$，${\Gamma^z_{\varphi\varphi}=-(a+z)\sin^2\theta}$，不再是零。上面那个分量多出一项：

$$
R^\theta{}_{\varphi\theta\varphi}=\sin^2\theta+\Gamma^\theta_{\theta z}\,\Gamma^z_{\varphi\varphi}=\sin^2\theta-\sin^2\theta=0 .
$$

别的不必再算。这个度量就是$\R^3$的点积写成球坐标，在直角坐标里$\Gamma^k_{ij}$全是零，所以${R=0}$。真实的空间在这里当作平直的。

航图略去的只是$\frac za$。一万米高处，长度只差约千分之一点六，空间却由平的变成了弯的。长度上差得很少，不保证$R$还是零，因为$R$里有$g_{ij}$的二阶偏导数。

## 常见误区

- 「在$p$处${\Gamma^k_{ij}=0}$，那里就不弯。」球面用纬度和经度，赤道上$\Gamma^k_{ij}$全是零，$K$仍是$\frac1{a^2}$。$R$里有$\Gamma^k_{ij}$的偏导数，要看附近怎样变。

  某一套坐标里，它们在一整片上全是零，这一片就是平的。平的一片换一套坐标，它们又可以不全是零，平面用极坐标就是这样。
- 「$R$的分量越大，弯得越厉害。」单位球面上${R^\theta{}_{\varphi\theta\varphi}=\sin^2\theta}$，赤道上是$1$，靠近北极时趋于零。球面处处弯得一样，变的是$\partial_\varphi$的长短。要比较，得看:term[截面曲率]{id="math.differential-geometry.sectional-curvature"}这样和坐标无关的量。
- 「搬一小圈，每支箭都转$K$乘面积那么多。」二维、:term[度规]{id="math.differential-geometry.pseudo-riemannian-metric"}正定时才是。例 2 的航图上，沿水平面走一小圈，水平的箭转了一点，竖直的箭回来时一点没变。
