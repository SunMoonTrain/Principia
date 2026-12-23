---
id: math.differential-geometry.levi-civita-connection
title: |
  列维-奇维塔联络
goal: |
  会由度量算出克里斯托费尔符号，并计算流形上向量场的协变导数和平行移动。
prerequisites: [math.differential-geometry.riemannian-metrics, math.differential-geometry.covariant-derivative, math.differential-geometry.vector-fields-flows]
minutes: 93
summary: |
  度规恰好定下一个无挠又相容的联络，平行移动由此而来。
status: reviewed
---

## 这一节要回答的问题

一架飞机从北纬$60^\circ$出发，沿纬线往东飞$1000$千米。机上有两样仪器，都管「方向不变」。一样是罗盘，当它准准地指着正北。另一样是陀螺稳住的平台，扣掉地球自转以后，它贴着地面，从不左右拧。

出发时，平台上的箭和罗盘都指正北。飞完一看，两个方向差了约$16^\circ$。哪一个才算「方向不变」？

在地面上，还能去看外面的空间。[黎曼度量](lesson:math.differential-geometry.riemannian-metrics)里全体颜色组成的流形，外面什么也没有。只给每一点一个内积，「方向不变」还说得出来吗？说法会不会不止一种？

## 讲解

### 投影留下了什么

曲面上有现成的办法。[协变导数与平行移动](lesson:math.differential-geometry.covariant-derivative)那一节，先在空间里求导，再投影回切平面（tangent plane）。这要用到空间。可算出来的[坐标公式](lesson:math.differential-geometry.covariant-derivative#thm-covariant-formula)里，没有空间的影子：

$$
\Bigl(\frac{D\vb w}{\dd t}\Bigr)^k=(w^k)'+\Gamma^k_{ij}\,(u^i)'\,w^j .
$$

:term[克里斯托费尔符号]{id="math.differential-geometry.christoffel-symbols"}（Christoffel symbols）$\Gamma^k_{ij}$又[只由$g_{ij}$算出](lesson:math.differential-geometry.christoffel-symbols#thm-christoffel-formula)。空间帮了忙，答案里却没有它。

那就倒过来做。先看「求导再投影」有哪些性质，再丢开空间，直接拿这些性质当要求。

设$X$、$Y$是曲面上的切:term[向量场]{id="math.differential-geometry.vector-field"}（vector field）。在每一点，沿$X$的箭走，求$Y$的变化率，再投影到切平面，得到一个:term[切向量]{id="math.differential-geometry.tangent-vector"}（tangent vector）。各点合起来，记作$\nabla_XY$。由求导的法则，看得出两件事：

- $X$乘上函数$f$，结果就乘上$f$。$X$只管往哪边走、走多快。
- $Y$乘上函数$f$，结果多出一项。因为沿路走时，$f$自己也在变。

### 联络

::anchor{id="def-connection"}
设$M$是:term[光滑流形]{id="math.differential-geometry.smooth-manifold"}（smooth manifold），规则$\nabla$把$M$上任意两个:term[向量场]{id="math.differential-geometry.vector-field"}$X$、$Y$变成$M$上的一个向量场$\nabla_XY$。如果对$M$上任意的向量场$X$、$X'$、$Y$、$Y'$和任意的光滑函数（smooth function）$f$，都有 (1) ${\nabla_{X+X'}Y=\nabla_XY+\nabla_{X'}Y}$，${\nabla_{fX}Y=f\,\nabla_XY}$；(2) ${\nabla_X(Y+Y')=\nabla_XY+\nabla_XY'}$；(3) ${\nabla_X(fY)=(Xf)\,Y+f\,\nabla_XY}$，就说$\nabla$是$M$上的:term[联络]{id="math.differential-geometry.connection"}（connection）。$\nabla_XY$叫作$Y$沿$X$的:term[协变导数]{id="math.differential-geometry.covariant-derivative"}（covariant derivative）。

读法：沿$X$走，$Y$变得多快？联络在每一点用一支箭来回答。

为什么两个位置的要求不同：$X$只当方向用，函数可以原样提出来。$Y$是被求导的，乘上$f$就要照乘积的求导法则，多出$f$的变化率。

两个例子：

- $\R^n$的直角坐标里，对$Y$的每个分量求方向导数，${(\nabla_XY)^k=X(Y^k)}$。
- :term[正则曲面]{id="math.differential-geometry.regular-surface"}（regular surface）上，先在空间里求导，再投影。

反例：:term[李括号]{id="math.differential-geometry.lie-bracket"}（Lie bracket）$[X,Y]$也吃两个向量场。由[它的运算规则](lesson:math.differential-geometry.vector-fields-flows#thm-bracket-properties) (3)，

$$
[X,fY]=f\,[X,Y]+(Xf)\,Y,\qquad [fX,Y]=f\,[X,Y]-(Yf)\,X .
$$

前一式合乎联络的 (3)，后一式不合乎 (1)。所以李括号不是联络。它不只看$X$在这一点的箭，还要看$X$在附近怎样变。

联络的定义只收整个$M$上的场。坐标场$\partial_i$只在一张卡里有定义，要先说明能不能用。

::anchor{id="thm-connection-local"}
**定理（联络只看附近）**　设$\nabla$是光滑流形$M$上的联络，${p\in M}$。则$\nabla_XY$在$p$处的值，只由$X$在$p$处的:term[切向量]{id="math.differential-geometry.tangent-vector"}和$Y$在$p$附近的值决定。对$M$的每个开集（open set）$U$，恰有一个$U$上的联络，使$M$上的任意向量场$X$、$Y$限制到$U$以后，它给出的正是$\nabla_XY$在$U$上的限制。这个联络仍记作$\nabla$。

:::proof
**证明思路**：先看$X$。固定$Y$，由 (1)，规则${X\mapsto\nabla_XY}$合乎[张量判别法](lesson:math.differential-geometry.tensor-fields#thm-tensoriality)的条件。所以它在$p$处的值只看$X_p$。

再看$Y$。设$Y$在含$p$的一个开集上处处为零。取:term[截断函数]{id="math.differential-geometry.cutoff-function"}（cutoff function，见[张量场与指标记号](lesson:math.differential-geometry.tensor-fields#thm-cutoff)）$\chi$，使${\chi(p)=1}$，在这个开集里的一个闭集外为零。于是$\chi Y$在整个$M$上为零，

$$
0=\nabla_X(\chi Y)=(X\chi)\,Y+\chi\,\nabla_XY .
$$

在$p$处，$Y$是零，${\chi=1}$。右边只剩$\nabla_XY$，所以它是零。两个场在$p$附近相同时，对它们的差用这句话，就知道结果相同。

最后看只在$U$上有定义的场$X$、$Y$。任取${p\in U}$，再取在$U$里的截断函数$\chi$。把两个场都乘上$\chi$，在$U$外补成零，就是整个$M$上的场。

先设$Z$是整个$M$上的场。要合乎 (1)，在$\chi$不为零的地方只能规定${\nabla_XZ=\frac1\chi\,\nabla_{\chi X}Z}$。由第一段的判别法，$\nabla_{\chi X}Z$在每一点由$\chi X$在那里的箭线性地定下。除以$\chi$，就只看$X$的箭，换一个截断函数也不变。

再把$\chi Y$当作这样的$Z$。要合乎 (3)，在$\chi$不为零的地方只能规定

$$
\nabla_XY=\frac1\chi\bigl(\nabla_X(\chi Y)-(X\chi)\,Y\bigr).
$$

换一个截断函数$\eta$，把$\nabla_X(\eta\chi Y)$用 (3) 按两种次序展开：

$$
(X\eta)\,\chi Y+\eta\,\nabla_X(\chi Y)=(X\chi)\,\eta Y+\chi\,\nabla_X(\eta Y).
$$

两边除以$\eta\chi$再移项，两种规定的结果一样。拿它当定义，(1) 到 (3) 逐条代入都成立。
:::

所以$\partial_i$可以放心地代进去。

### 坐标里的样子

::anchor{id="thm-connection-coordinates"}
**定理（:term[联络]{id="math.differential-geometry.connection"}写成坐标）**　设$\nabla$是$n$维:term[光滑流形]{id="math.differential-geometry.smooth-manifold"}$M$上的联络。在一张:term[坐标卡]{id="math.differential-geometry.chart"}（coordinate chart）里写${\nabla_{\partial_i}\partial_j=\Gamma^k_{ij}\,\partial_k}$，这$n^3$个光滑函数$\Gamma^k_{ij}$叫作$\nabla$在这张卡里的联络系数（connection coefficients）。则${(\nabla_XY)^k=X^i\bigl(\partial_iY^k+\Gamma^k_{ij}Y^j\bigr)}$。反过来，在一张卡的定义域上任意给$n^3$个光滑函数$\Gamma^k_{ij}$，用这个式子规定的$\nabla$是这片开集上的联络。

读法：分量自己的变化，加上:term[坐标基]{id="math.differential-geometry.coordinate-basis"}（coordinate basis）的变化。

$\Gamma^k_{ij}$的两个下标，第一个$i$是求导的方向，第二个$j$是被求导的那一个。有的书次序相反。本站都照这里写。

:::proof
**证明**：把${Y=Y^j\partial_j}$代进去，用 (1) 和 (3)，

$$
\nabla_XY=X^i\,\nabla_{\partial_i}(Y^j\partial_j)=X^i\bigl((\partial_iY^j)\,\partial_j+Y^j\,\Gamma^k_{ij}\,\partial_k\bigr).
$$

前一项的哑指标改写成$k$，就是要证的式子。反过来，式子里$X^i$没有被求导，所以 (1) 成立。$Y^k$乘上$f$，多出的正是${(X^i\partial_if)\,Y^k}$，所以 (3) 成立。(2) 看得出来。
:::

式子里括号的部分有专门的记号：

$$
\nabla_iY^k=\partial_iY^k+\Gamma^k_{ij}\,Y^j .
$$

固定$Y$，规则${X\mapsto\nabla_XY}$对$X$能原样提出函数。由[张量判别法](lesson:math.differential-geometry.tensor-fields#thm-tensoriality)，它是一个$(1,1)$型:term[张量场]{id="math.differential-geometry.tensor-field"}（tensor field），$\nabla_iY^k$就是它的分量。

[张量场与指标记号](lesson:math.differential-geometry.tensor-fields)里说过，偏导数$\partial_iY^k$不是:term[张量]{id="math.differential-geometry.tensor"}（tensor）。那里的例子是转盘的速度场。在极坐标（polar coordinates）$(\rho,\psi)$里，它的分量处处是$(0,1)$，偏导数全是零。换成直角坐标，偏导数却不全是零。

拿平面上平常的方向导数当联络，它在极坐标里的系数，[以前算过](lesson:math.differential-geometry.christoffel-symbols)：${\Gamma^\rho_{\psi\psi}=-\rho}$，${\Gamma^\psi_{\rho\psi}=\Gamma^\psi_{\psi\rho}=\frac1\rho}$，其余是零。代进去，

$$
\nabla_\psi Y^\rho=-\rho,\qquad \nabla_\rho Y^\psi=\frac1\rho .
$$

两套坐标现在说的是同一句话：转盘上的速度，从一点到另一点在变。

系数自己怎样换？

::anchor{id="thm-connection-change"}
**定理（联络系数的换法）**　设$x^i$、$\bar x^a$是两张坐标卡的坐标，联络$\nabla$在两张卡里的系数是$\Gamma^k_{ij}$、$\bar\Gamma^c_{ab}$。在两张卡相交的地方，${\bar\Gamma^c_{ab}=\pdv{\bar x^c}{x^k}\Bigl(\pdv{x^i}{\bar x^a}\,\pdv{x^j}{\bar x^b}\,\Gamma^k_{ij}+\pdv{^2x^k}{\bar x^a\partial\bar x^b}\Bigr)}$。

:::proof
**证明**：记${\bar\partial_a=\pdv{x^i}{\bar x^a}\,\partial_i}$。由 (1) 和 (3)，

$$
\nabla_{\bar\partial_a}\bar\partial_b=\bar\partial_a\Bigl(\pdv{x^k}{\bar x^b}\Bigr)\partial_k+\pdv{x^i}{\bar x^a}\,\pdv{x^j}{\bar x^b}\,\Gamma^k_{ij}\,\partial_k .
$$

再把${\partial_k=\pdv{\bar x^c}{x^k}\,\bar\partial_c}$代进去，读出$\bar\partial_c$前面的系数。
:::

曲面上的这个式子，[以前证过](lesson:math.differential-geometry.christoffel-symbols)，在那一节的第 6 题。现在维数任意，也不要求${\Gamma^k_{ij}=\Gamma^k_{ji}}$。

括号里第一项是张量的换法，第二项是多出来的。所以$\Gamma^k_{ij}$带着三个指标，却不是张量。平面就是例子：直角坐标里全是零，极坐标里不是。

偏导数$\partial_iY^k$换坐标时也多出一项。两边多出的恰好抵消，加起来就是张量。[张量场与指标记号](lesson:math.differential-geometry.tensor-fields)第 8 题在极坐标里凑出过一组修正$C^i$，它就是$\Gamma^i_{jk}\,(x^j)'(x^k)'$。

### 沿着曲线求导

箭常常只在一条路上有，例如飞机上的那一支。沿路求导，用同一组系数。

::anchor{id="def-derivative-along-curve"}
设$\nabla$是:term[光滑流形]{id="math.differential-geometry.smooth-manifold"}$M$上的:term[联络]{id="math.differential-geometry.connection"}，$I$是开区间，${\gamma:I\to M}$是光滑曲线（smooth curve）。给每个${t\in I}$配一个$\gamma(t)$处的:term[切向量]{id="math.differential-geometry.tangent-vector"}$Y(t)$，分量都是$t$的光滑函数，叫作沿$\gamma$的:term[向量场]{id="math.differential-geometry.vector-field"}。在:term[坐标卡]{id="math.differential-geometry.chart"}里令${\Bigl(\frac{DY}{\dd t}\Bigr)^k=(Y^k)'+\Gamma^k_{ij}\,(x^i)'\,Y^j}$，$\Gamma^k_{ij}$在$\gamma(t)$处取值。这样得到的沿$\gamma$的向量场$\frac{DY}{\dd t}$，叫作$Y$沿$\gamma$的:term[协变导数]{id="math.differential-geometry.covariant-derivative"}。

它和选哪张卡无关。在一张卡里验算，它有三条性质：

- 对$Y$可加。
- $f$是$t$的光滑函数时，${\frac{D(fY)}{\dd t}=f'\,Y+f\,\frac{DY}{\dd t}}$。
- 设$\tilde Y$是整个流形上的向量场，$Y(t)$是它在$\gamma(t)$处的值。这时${\frac{DY}{\dd t}=\nabla_{\gamma'}\tilde Y}$。

另取一张卡，把$Y$写成${\bar Y^b\,\bar\partial_b}$。用这三条，就得到$(\bar Y^b)'\,\bar\partial_b+\bar Y^b\,\nabla_{\gamma'}\bar\partial_b$，正是在新卡里照定义算的结果。

取$Y$为速度$\gamma'$，分量是

$$
\Bigl(\frac{D\gamma'}{\dd t}\Bigr)^k=(x^k)''+\Gamma^k_{ij}\,(x^i)'(x^j)' .
$$

$\R^n$用平常的方向导数时，这就是平常的加速度，不论用哪套坐标来写。边界情况：曲线停在一点不动时，${\frac{DY}{\dd t}}$就是同一个:term[切空间]{id="math.differential-geometry.tangent-space"}（tangent space）里平常的导数。

::anchor{id="def-parallel-manifold"}
设$\nabla$是$M$上的联络，$Y$是沿光滑曲线$\gamma$的向量场。若沿$\gamma$处处${\frac{DY}{\dd t}=0}$，就说$Y$沿$\gamma$是平行的（parallel）。由$Y(t_0)$得到$Y(t_1)$，叫作按$\nabla$沿$\gamma$的:term[平行移动]{id="math.differential-geometry.parallel-transport"}（parallel transport）。

读法：箭跟着点走，自己不变。「不变」照$\nabla$的意思说，换一个联络，意思就换了。

::anchor{id="thm-parallel-manifold"}
**定理（平行移动存在唯一）**　设$\nabla$是$M$上的联络，$I$是开区间，${\gamma:I\to M}$是光滑曲线，${t_0,t_1\in I}$。(1) 对每个${v\in T_{\gamma(t_0)}M}$，沿$\gamma$恰有一个平行的向量场$Y$满足${Y(t_0)=v}$，它在整个$I$上有定义。(2) 由$Y(t_0)$得到$Y(t_1)$的映射，是$T_{\gamma(t_0)}M$到$T_{\gamma(t_1)}M$的线性同构（linear isomorphism）。

:::proof
**证明思路**：(1) 在一张卡里，平行的条件是

$$
(Y^k)'=-\Gamma^k_{ij}\bigl(\gamma(t)\bigr)\,(x^i)'(t)\,Y^j .
$$

$\gamma$已经给定，未知的只有$Y^1,\dots,Y^n$，方程组对它们是线性的。系数在曲线留在卡里的那段时间上连续。由[一阶线性方程组解的结构](lesson:math.ode.first-order-systems#thm-linear-system-space)，解在整段时间上存在，并且唯一。右边光滑，所以解也光滑。

$I$里的每个闭区间，由[紧致性](lesson:math.topology.heine-borel#thm-heine-borel)（compactness），能分成有限段，每段落在一张卡里，逐段接上。

(2) 方程组是线性的，解的和、常数倍还是解，所以映射是线性的。从$t_1$走回$t_0$，由唯一性，正好是它的逆。
:::

拐弯有限次的曲线，在每一段上各做一次。走的路不同，结果可以不同，球面上[已经见过](lesson:math.differential-geometry.covariant-derivative)。所以联络只约定了「怎样搬」，沿哪条路搬，仍要另外说。

不同点的箭本来不能相减。现在可以先搬到一处再减，协变导数正是这样来的。

::anchor{id="thm-transport-derivative"}
**定理（先搬回来，再求导）**　设$\nabla$是$M$上的联络，$Y$是沿光滑曲线$\gamma$的向量场。把$Y(t_0+h)$沿$\gamma$平行移动回$\gamma(t_0)$，得到的切向量记作${W(h)\in T_{\gamma(t_0)}M}$。则${\frac{DY}{\dd t}(t_0)=\lim_{h\to0}\frac{W(h)-Y(t_0)}h}$。

:::proof
**证明**：在$\gamma(t_0)$处取一组基（basis），各自沿$\gamma$平行移动，得到平行的$E_1(t),\dots,E_n(t)$。平行移动是同构，所以它们在每一刻都是基。写${Y(t)=y^j(t)\,E_j(t)}$。

因为${\frac{DE_j}{\dd t}=0}$，所以${\frac{DY}{\dd t}=(y^j)'\,E_j}$。另一边，把$Y(t_0+h)$搬回来，得到${W(h)=y^j(t_0+h)\,E_j(t_0)}$。求极限，两边相同。
:::

「联络」的名字就从这里看出来：它把沿路各点的切空间连成一串，箭可以搬来搬去。

### 再加两条要求

一张卡上，$\Gamma^k_{ij}$可以随便给，所以:term[联络]{id="math.differential-geometry.connection"}多得很。要由:term[度规]{id="math.differential-geometry.pseudo-riemannian-metric"}（metric tensor）定出一个，还得加要求。再回头看投影，它还有两条性质。

第一条：二阶偏导数$\vb r_{ij}$的两个下标可以对调，所以曲面上${\Gamma^k_{ij}=\Gamma^k_{ji}}$。先把它写成不靠坐标的样子。

::anchor{id="def-torsion-free"}
设$\nabla$是:term[光滑流形]{id="math.differential-geometry.smooth-manifold"}$M$上的联络。对:term[向量场]{id="math.differential-geometry.vector-field"}$X$、$Y$，令${T(X,Y)=\nabla_XY-\nabla_YX-[X,Y]}$，$T$叫作$\nabla$的:term[挠率张量]{id="math.differential-geometry.torsion-tensor"}（torsion tensor）。若$T$处处为零，就说$\nabla$是无挠的（torsion-free）。

$T$是:term[张量]{id="math.differential-geometry.tensor"}，要验证。由:term[李括号]{id="math.differential-geometry.lie-bracket"}的运算规则 (3)，

$$
\begin{aligned}
T(fX,Y)&=f\,\nabla_XY-\bigl((Yf)\,X+f\,\nabla_YX\bigr)-\bigl(f\,[X,Y]-(Yf)\,X\bigr)\\
&=f\,T(X,Y).
\end{aligned}
$$

又${T(Y,X)=-T(X,Y)}$，所以另一个入口也一样。由[张量判别法](lesson:math.differential-geometry.tensor-fields#thm-tensoriality)，$T$是$(1,2)$型:term[张量场]{id="math.differential-geometry.tensor-field"}。式子里减去$[X,Y]$，正是为了消掉$(Yf)\,X$。

[坐标场的李括号是零](lesson:math.differential-geometry.vector-fields-flows#thm-coordinate-fields)，所以在:term[坐标卡]{id="math.differential-geometry.chart"}里

$$
T(\partial_i,\partial_j)=\bigl(\Gamma^k_{ij}-\Gamma^k_{ji}\bigr)\,\partial_k .
$$

无挠，就是在每张卡里${\Gamma^k_{ij}=\Gamma^k_{ji}}$。

读法：在一张坐标卡里看，在$p$处取两支箭$u$、$v$。先沿$u$直着走一小步，坐标增加$\varepsilon u^k$，把$v$沿这一段平行地搬过去。再沿搬到的箭直着走，坐标增加它的分量的$\varepsilon$倍。然后从$p$起换个次序，先沿$v$走，把$u$搬过去，再做一遍。

由平行的方程，$v$搬到以后，分量减去了$\varepsilon\,\Gamma^k_{ij}u^iv^j$，零头是$\varepsilon^2$量级。这里$\Gamma^k_{ij}$在$p$处取值。搬$u$时，式子里的$u$、$v$对调。

第二步又乘了一个$\varepsilon$。所以前一个终点的坐标减去后一个的，是$-\varepsilon^2\,T(u,v)$的分量，还有$\varepsilon^3$量级的零头。无挠，说的是这个小平行四边形在$\varepsilon^2$这一级合得拢。

空间曲线也有:term[挠率]{id="math.differential-geometry.torsion"}（torsion），量的是曲线扭得多快。那是一个数，和这里的张量是两回事，只是名字相同。

第二条：切向量场的点积求导，可以照乘积的法则，换成各自的:term[协变导数]{id="math.differential-geometry.covariant-derivative"}。因为投影去掉的法向部分，和:term[切向量]{id="math.differential-geometry.tangent-vector"}点乘是零。

::anchor{id="def-metric-compatible"}
设$\nabla$是$M$上的联络，$g$是$M$上的度规。若对$M$上任意的向量场$X$、$Y$、$Z$都有${X\,g(Y,Z)=g(\nabla_XY,Z)+g(Y,\nabla_XZ)}$，就说$\nabla$与$g$相容（metric-compatible）。

读法：求$g(Y,Z)$的变化率，只要管$Y$、$Z$各自的变化。尺子自己不变。

::anchor{id="thm-compatible-parallel"}
**定理（相容就是平行移动保持$g$）**　设$\nabla$是$M$上的联络，$g$是$M$上的度规。下面三句话等价：(a) $\nabla$与$g$相容。(b) 沿每条光滑曲线，对沿它的任意向量场$Y$、$Z$，都有${\bigl(g(Y,Z)\bigr)'=g\bigl(\tfrac{DY}{\dd t},Z\bigr)+g\bigl(Y,\tfrac{DZ}{\dd t}\bigr)}$。(c) 沿每条光滑曲线，对沿它平行的任意两个向量场$Y$、$Z$，$g(Y,Z)$不变。

:::proof
**证明思路**：在坐标里，(a) 就是

$$
\partial_kg_{ij}=\Gamma^l_{ki}\,g_{lj}+\Gamma^l_{kj}\,g_{il}.
$$

用它和链式法则（chain rule）展开${\bigl(g_{ij}Y^iZ^j\bigr)'}$，得 (b)。(b) 显然推出 (c)。由 (c) 回到 (a)，沿坐标线把坐标基平行移动，在起点求导，就得到上面的式子。完整的见第 5 题。
:::

$g$是:term[黎曼度量]{id="math.differential-geometry.riemannian-metric"}（Riemannian metric）时，(c) 说:term[平行移动]{id="math.differential-geometry.parallel-transport"}保持长度和夹角。

两条要求各管各的，缺哪一条都不行：

- 只相容，不够。罗盘给的平行保持长度和夹角，却有挠，见例 2。
- 只无挠，也不够。在去掉原点的平面上，规定每张极坐标卡里${\Gamma^k_{ij}=0}$。极角的取法只差常数，所以各卡对得上。它无挠，$\partial_\psi$沿任何路都平行，可它的长度是$\rho$，往外走就变长了。

### 度规定下一个联络

::anchor{id="thm-levi-civita"}
**定理（黎曼几何基本定理，fundamental theorem of Riemannian geometry）**　设$g$是:term[光滑流形]{id="math.differential-geometry.smooth-manifold"}$M$上的:term[度规]{id="math.differential-geometry.pseudo-riemannian-metric"}，正定不正定都行。则$M$上恰有一个:term[联络]{id="math.differential-geometry.connection"}，既无挠，又与$g$相容。它叫作$g$的:term[列维-奇维塔联络]{id="math.differential-geometry.levi-civita-connection"}（Levi-Civita connection）。

读法：给了每一点的内积，「方向不变」就有了一种现成的说法。只要它保持内积，又无挠，就没有第二种。

证明分两步。先假定有这样的联络，把它解出来。

::anchor{id="thm-koszul"}
**定理（科斯居尔公式，Koszul formula）**　设联络$\nabla$无挠，并且与度规$g$相容。对$M$上任意的:term[向量场]{id="math.differential-geometry.vector-field"}$X$、$Y$、$Z$，记${P=X\,g(Y,Z)+Y\,g(X,Z)-Z\,g(X,Y)}$，${Q=g([X,Y],Z)-g([X,Z],Y)-g([Y,Z],X)}$。则${2\,g(\nabla_XY,Z)=P+Q}$。

:::proof
**证明**：把相容写三遍，$X$、$Y$、$Z$轮流当求导的方向：

$$
\begin{aligned}
X\,g(Y,Z)&=g(\nabla_XY,Z)+g(Y,\nabla_XZ),\\
Y\,g(X,Z)&=g(\nabla_YX,Z)+g(X,\nabla_YZ),\\
Z\,g(X,Y)&=g(\nabla_ZX,Y)+g(X,\nabla_ZY).
\end{aligned}
$$

前两式相加，减去第三式，按配的是谁来归类：

$$
P=g(\nabla_XY+\nabla_YX,\,Z)+g(\nabla_XZ-\nabla_ZX,\,Y)+g(\nabla_YZ-\nabla_ZY,\,X).
$$

由无挠，${\nabla_YX=\nabla_XY-[X,Y]}$，${\nabla_XZ-\nabla_ZX=[X,Z]}$，${\nabla_YZ-\nabla_ZY=[Y,Z]}$。代进去，

$$
P=2\,g(\nabla_XY,Z)-g([X,Y],Z)+g([X,Z],Y)+g([Y,Z],X).
$$

后三项移到左边，合起来正是$Q$。
:::

:::proof
**证明**：这里证基本定理，先证至多一个。设$\nabla$、$\nabla'$都合要求。科斯居尔公式的右边只有$g$和:term[李括号]{id="math.differential-geometry.lie-bracket"}（Lie bracket），没有联络。所以对任意的$Z$，${g(\nabla_XY-\nabla'_XY,\,Z)=0}$。

每一点的每个:term[切向量]{id="math.differential-geometry.tangent-vector"}，都是某个向量场$Z$在那里的值。所以在每一点，$\nabla_XY-\nabla'_XY$和每个切向量配都报$0$。$g$非退化，它只能是零。这是第一次用到非退化。

再证有一个。固定$X$、$Y$，把${P+Q}$看成$Z$的函数，记作$K(Z)$。它对$Z$可加。把$Z$换成$fZ$，多出来的项是

$$
(Xf)\,g(Y,Z)+(Yf)\,g(X,Z)-(Xf)\,g(Z,Y)-(Yf)\,g(Z,X)=0 .
$$

前两项来自$P$，后两项来自$[X,fZ]$和$[Y,fZ]$。所以${K(fZ)=f\,K(Z)}$。由[张量判别法](lesson:math.differential-geometry.tensor-fields#thm-tensoriality)，$\frac12K$是一个:term[1 形式]{id="math.differential-geometry.one-form"}（one-form）。

$g$非退化，逆矩阵$g^{ij}$处处都有，并且光滑。把这个 1 形式的[指标升上去](lesson:math.differential-geometry.riemannian-metrics#def-raise-lower)，恰好得到一个向量场，记作$\nabla_XY$。它对每个$Z$都满足${2\,g(\nabla_XY,Z)=P+Q}$。这是第二次用到非退化。

剩下要查，这样规定的$\nabla$合乎每一条要求。下面常要由「和每个$Z$配都报同一个数」推出两个向量场相等，靠的也是非退化。

**联络的 (1)**：$P$、$Q$对$X$可加。把$X$换成$fX$，多出来的项是

$$
(Yf)\,g(X,Z)-(Zf)\,g(X,Y)-(Yf)\,g(X,Z)+(Zf)\,g(X,Y)=0 .
$$

前两项来自$P$，后两项来自$[fX,Y]$和$[fX,Z]$。所以${\nabla_{fX}Y=f\,\nabla_XY}$。

**联络的 (2) 和 (3)**：对$Y$也可加。把$Y$换成$fY$，多出来的项是

$$
(Xf)\,g(Y,Z)-(Zf)\,g(X,Y)+(Xf)\,g(Y,Z)+(Zf)\,g(Y,X)=2\,(Xf)\,g(Y,Z).
$$

前两项来自$P$，后两项来自$[X,fY]$和$[fY,Z]$。所以

$$
2\,g(\nabla_X(fY),Z)=2\,g\bigl(f\,\nabla_XY+(Xf)\,Y,\,Z\bigr).
$$

$Z$是任意的，$g$非退化，所以 (3) 成立。

**无挠**：把$X$、$Y$对调，$P$不变。$Q$的第一项变号，后两项互换。相减，

$$
2\,g(\nabla_XY-\nabla_YX,\,Z)=2\,g([X,Y],Z).
$$

所以${\nabla_XY-\nabla_YX=[X,Y]}$。

**相容**：把$Y$、$Z$对调，再和原来的相加。$P$的后两项各自抵消，剩下$2X\,g(Y,Z)$。

$Q$的第一、二项互相抵消。第三项换成$-g([Z,Y],X)$，也和原来的抵消。所以

$$
2\,g(\nabla_XY,Z)+2\,g(\nabla_XZ,Y)=2X\,g(Y,Z).
$$

这就是与$g$相容。
:::

证明里没有用到正定，只用到非退化。所以:term[黎曼度量]{id="math.differential-geometry.riemannian-metric"}、:term[不定度规]{id="math.differential-geometry.indefinite-metric"}（indefinite metric）一起证完了。

非退化不能省。平面的坐标写作$(t,x)$，看退化的$\dd t^2$。规定${\Gamma^t_{ij}=0}$，$\Gamma^x_{ij}$取任意的光滑函数，只要对两个下标对称。

这些联络都无挠。$\dd t^2$只看$t$分量，所以它们也都满足相容的式子。这样的联络有无穷多个。

### 由度规直接算

::anchor{id="thm-christoffel-general"}
**定理（:term[克里斯托费尔符号]{id="math.differential-geometry.christoffel-symbols"}的公式）**　设$g$是$n$维:term[光滑流形]{id="math.differential-geometry.smooth-manifold"}上的:term[度规]{id="math.differential-geometry.pseudo-riemannian-metric"}，$\nabla$是它的:term[列维-奇维塔联络]{id="math.differential-geometry.levi-civita-connection"}。在任一张:term[坐标卡]{id="math.differential-geometry.chart"}里，$\nabla$的联络系数是${\Gamma^k_{ij}=\tfrac12\,g^{kl}\bigl(\partial_ig_{jl}+\partial_jg_{il}-\partial_lg_{ij}\bigr)}$，满足${\Gamma^k_{ij}=\Gamma^k_{ji}}$。它们叫作$g$的克里斯托费尔符号。

:::proof
**证明**：在科斯居尔公式里取$\partial_i$、$\partial_j$、$\partial_l$。坐标场的李括号都是零，只剩

$$
2\,\Gamma^m_{ij}\,g_{ml}=\partial_ig_{jl}+\partial_jg_{il}-\partial_lg_{ij}.
$$

两边乘$\frac12g^{kl}$，对$l$求和。
:::

读法：知道$g_{ij}$和它们的一阶偏导数，就能算出怎样搬箭。

式子和曲面上的一模一样，只是求和从$2$项变成$n$项。$g_{ij}$的矩阵是对角的时候，不为零的只可能是下面几种。这里${i\ne j}$，都不求和：

$$
\Gamma^i_{ij}=\Gamma^i_{ji}=\frac{\partial_jg_{ii}}{2g_{ii}},\qquad
\Gamma^i_{jj}=-\frac{\partial_ig_{jj}}{2g_{ii}},\qquad
\Gamma^i_{ii}=\frac{\partial_ig_{ii}}{2g_{ii}} .
$$

三个指标各不相同时，$\Gamma^k_{ij}$是零。

放在空间里的:term[正则曲面]{id="math.differential-geometry.regular-surface"}，现在有两种:term[协变导数]{id="math.differential-geometry.covariant-derivative"}。投影得来的一种无挠，也与:term[第一基本形式]{id="math.differential-geometry.first-fundamental-form"}（first fundamental form）相容。由唯一性，两种是同一个。以后说曲面上的:term[平行移动]{id="math.differential-geometry.parallel-transport"}，不必再问是哪一种。

倒过来却不行：由:term[联络]{id="math.differential-geometry.connection"}认不出度规。

- 把$g$换成$cg$，常数${c\ne0}$。逆矩阵除以$c$，括号里乘$c$，所以$\Gamma^k_{ij}$不变。
- 取${c=-1}$，:term[号差]{id="math.differential-geometry.metric-signature"}（signature）由$(+,-,-,-)$变成$(-,+,+,+)$。不论照哪种习惯写，协变导数和平行移动都一样。
- 平面上${\dd x^2+\dd y^2}$和${\dd x^2-\dd y^2}$，系数都是常数，$\Gamma^k_{ij}$都是零。两个很不一样的度规，共用一个联络。

:term[不定度规]{id="math.differential-geometry.indefinite-metric"}下，平行移动仍保持$g$，样子却可以不是转动。取${x>0}$的半平面，配上${x^2\,\dd t^2-\dd x^2}$。照对角的公式，

$$
\Gamma^t_{tx}=\Gamma^t_{xt}=\frac1x,\qquad \Gamma^x_{tt}=x,
$$

其余是零。沿${x=x_0}$走，参数取$t$。

记${A=x_0\,Y^t}$，${B=Y^x}$。平行的条件是${A'=-B}$，${B'=-A}$。所以

$$
(A+B)'=-(A+B),\qquad (A-B)'=A-B .
$$

${A+B}$按$e^{-t}$缩小。${A-B}$按$e^t$放大。两者的乘积${A^2-B^2=g(Y,Y)}$不变。

相对坐标方向看，这样搬箭不是转动，是在一个方向上拉长，在另一个方向上压短。狭义相对论（special relativity）里，设换到匀速运动的参考系，坐标轴的方向不变。这时用的:term[洛伦兹变换]{id="physics.special-relativity.lorentz-transformation"}（Lorentz transformation）就是这个样子。

## 几何图像

![两个并排的球，都从斜上方看，画出赤道和北纬 50 度的纬线，球面背后的部分画虚线，北极用圆点标出。两幅图都在这条纬线的正面，从左到右取五个点，经度相隔 30 度，每点画一支强调色的箭，左端标着「出发」。左图标题是「罗盘的平行」，五支箭都沿经线指向北极。右图标题是「无挠的平行」，最左边的一支也指向北极，往右一支比一支更往右偏，到最右边已经贴着纬线的方向，约转了 92 度。](compass.svg)

沿北纬$50^\circ$往东走，同一支箭按两种规则搬。左图按罗盘，处处指正北。右图按:term[列维-奇维塔联络]{id="math.differential-geometry.levi-civita-connection"}，相对正北一路顺时针偏。

![双曲半平面的一块，横轴是 x，从 0 到 4，底边标着「x 轴（不在里面）」，竖轴标出 y = 1 和 y = 2。两条水平的虚线分别在这两个高度。每条线上从 x = 0 起每隔 1 画一支箭，共五支。x = 0 处的两支都朝正右，上面一支的长度是下面的两倍。沿 y = 1 往右，箭每走 1 就顺时针转 1 弧度，走到 4 时已经转过大半圈。沿 y = 2 往右，每走 1 只转半弧度，走到 4 时转了约 115 度。同一条线上的箭画得一样长。](half-plane.svg)

:term[双曲半平面]{id="math.differential-geometry.hyperbolic-half-plane"}（hyperbolic half-plane）上，沿两条水平线，各把一支箭作:term[平行移动]{id="math.differential-geometry.parallel-transport"}，出发时都朝正右。两支箭按度量算一样长，所以上面的画成下面的两倍长。同样往右走$1$，上面的箭只转下面的一半，算法见例 1。

## 例题

### 例 1　沿水平线搬箭

:term[双曲半平面]{id="math.differential-geometry.hyperbolic-half-plane"}是${y>0}$的点，:term[黎曼度量]{id="math.differential-geometry.riemannian-metric"}是${\frac{\dd x^2+\dd y^2}{y^2}}$。这个度量是直接规定的，没有给出摆在空间里的曲面，投影用不上。

(1) 求全部:term[克里斯托费尔符号]{id="math.differential-geometry.christoffel-symbols"}。

(2) 在$(0,1)$处取$\partial_x$，沿水平线:term[平行移动]{id="math.differential-geometry.parallel-transport"}到$(2,1)$，得到什么？

(3) 把$(0,1)$处的$\partial_x$沿竖直线移到$(0,3)$，得到什么？

**为什么想到这么做**：度量是对角的，查讲解里的公式。平行的条件是线性方程组，两个分量互相牵着，看样子是转动，可以用正弦、余弦来解。

**推导**：(1) ${g_{xx}=g_{yy}=\frac1{y^2}}$，只对$y$的偏导数不为零，是$-\frac2{y^3}$。所以

$$
\Gamma^x_{xy}=\Gamma^x_{yx}=-\frac1y,\qquad \Gamma^y_{xx}=\frac1y,\qquad \Gamma^y_{yy}=-\frac1y,
$$

其余四个是零。

(2) 沿${y=1}$，参数取$x$。平行的条件是

$$
(Y^x)'-Y^y=0,\qquad (Y^y)'+Y^x=0 .
$$

起点是$(1,0)$，解是${Y^x=\cos x}$，${Y^y=-\sin x}$。到$(2,1)$处，

$$
Y=\cos2\,\partial_x-\sin2\,\partial_y\approx-0.416\,\partial_x-0.909\,\partial_y .
$$

箭顺时针转了$2$弧度，约$114.6^\circ$。

(3) 沿竖直线，参数取$y$。$Y^x$满足${(Y^x)'-\frac1y\,Y^x=0}$，$Y^y$满足同样的方程。起点是$(1,0)$，所以${Y^x=y}$，${Y^y=0}$。到$(0,3)$处是$3\,\partial_x$。

(2) 说，水平线在这里不是「不拐弯」的路。箭自己没有转，它相对路往右下偏，就是说路一直在往左上拐。(3) 说，往上走时，箭在图上越画越长。按度量算，$3\,\partial_x$在${y=3}$处的长度是$1$，和起点的一样。

### 例 2　罗盘给的平行

航海的人说「一路朝东北」，意思是航向相对正北、正东不变。把地球看成半径为$a$的球，用余纬（colatitude）$\theta$和经度$\varphi$作坐标，去掉两极。正南、正东的单位:term[向量场]{id="math.differential-geometry.vector-field"}是

$$
E_1=\frac1a\,\partial_\theta,\qquad E_2=\frac1{a\sin\theta}\,\partial_\varphi .
$$

规定这两个场沿每条路都平行。也就是对任意的光滑函数$f_1$、$f_2$，令

$$
\nabla'_X(f_1E_1+f_2E_2)=(Xf_1)\,E_1+(Xf_2)\,E_2 .
$$

(1) 说明$\nabla'$是:term[联络]{id="math.differential-geometry.connection"}，并且与球面的度量相容。

(2) 求它的:term[挠率张量]{id="math.differential-geometry.torsion-tensor"}。

(3) 照$\nabla'$的意思「一直不拐弯」的船，走的是什么曲线？

(4) 算出开头的$16^\circ$。

**为什么想到这么做**：$E_1$、$E_2$处处互相垂直、长度是$1$。它们都平行时，长度和夹角自动不变。:term[列维-奇维塔联络]{id="math.differential-geometry.levi-civita-connection"}只有一个，罗盘的一种既然和它不同，就一定不是无挠的。

**推导**：(1) 右边对$X$没有求导，对$f_1$、$f_2$合乎乘积的求导法则，联络的三条都成立。设${Y=f_1E_1+f_2E_2}$，${Z=h_1E_1+h_2E_2}$，则${g(Y,Z)=f_1h_1+f_2h_2}$。沿$X$求导，

$$
X\,g(Y,Z)=(Xf_1)h_1+(Xf_2)h_2+f_1(Xh_1)+f_2(Xh_2),
$$

正是$g(\nabla'_XY,Z)+g(Y,\nabla'_XZ)$。

(2) ${\nabla'_{E_1}E_2=\nabla'_{E_2}E_1=0}$，所以${T(E_1,E_2)=-[E_1,E_2]}$。$E_1$的分量是常数，$E_2$的分量随$\theta$变：

$$
[E_1,E_2]=\frac1a\,\partial_\theta\Bigl(\frac1{a\sin\theta}\Bigr)\partial_\varphi=-\frac{\cos\theta}{a^2\sin^2\theta}\,\partial_\varphi=-\frac{\cot\theta}a\,E_2 .
$$

所以${T(E_1,E_2)=\frac{\cot\theta}a\,E_2}$，在赤道以外不为零。

(3) 不拐弯，是速度沿自己平行。速度写成${c_1E_1+c_2E_2}$，条件就是$c_1$、$c_2$不变。所以速率不变，和每条经线的夹角也不变。

这是:term[恒向线]{id="math.differential-geometry.rhumb-line"}（rhumb line），例如一路朝东北。它一般不是大圆（great circle）。

(4) 按列维-奇维塔联络搬的箭，[以前算过](lesson:math.differential-geometry.covariant-derivative)。往东每走一弧度经度，它相对正北顺时针转$\cos\theta$弧度。北纬$60^\circ$处，${\cos\theta=\sin60^\circ}$。取${a=6371}$千米，$1000$千米对应的经度是

$$
\Delta\varphi=\frac{1000}{6371\cos60^\circ}\approx0.3139\ \text{弧度}\approx18.0^\circ .
$$

乘上$\sin60^\circ$，约是$15.6^\circ$。

罗盘和平台都没有坏，它们守的是两种平行。两种都保持长度和夹角，单凭这一条分不出谁对。只用内积就说得出、又无挠的，是平台的那一种。罗盘的一种还得先告诉你哪边是北。

## 常见误区

- 「$\nabla_XY$在一点处的值，只看那里的两支箭。」$X$是这样，$Y$不是。平面上用平常的方向导数，取${X=\partial_x}$，${Y=x\,\partial_y}$。在原点，$Y$是零向量，${\nabla_XY=\partial_y}$却不是零。
- 「:term[联络]{id="math.differential-geometry.connection"}无挠，系数的两个下标就总能对调。」这要用坐标场作基，例 2 的$E_1$、$E_2$不是坐标场。按球面的:term[列维-奇维塔联络]{id="math.differential-geometry.levi-civita-connection"}算，${\nabla_{E_1}E_2=0}$，${\nabla_{E_2}E_1=\frac{\cot\theta}a\,E_2}$。它无挠，两者却不相等，差的正是$[E_1,E_2]$。
- 「$\Gamma^k_{ij}$不全为零，说明箭真的在转。」平面用极坐标，$\Gamma^k_{ij}$不全为零，:term[平行移动]{id="math.differential-geometry.parallel-transport"}仍是平移。变的是:term[坐标基]{id="math.differential-geometry.coordinate-basis"}，$\Gamma^k_{ij}$记的就是它的变化。
