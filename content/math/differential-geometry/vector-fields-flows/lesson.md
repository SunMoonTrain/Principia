---
id: math.differential-geometry.vector-fields-flows
title: |
  向量场的流与李括号
goal: |
  会求向量场的积分曲线和流，并计算两个向量场的李括号。
prerequisites: [math.differential-geometry.tangent-spaces, math.ode.existence-uniqueness, math.vector-calculus.taylor-multivariable]
minutes: 103
summary: |
  沿场送点得到流；李括号量出两个流换次序差多少。
status: reviewed
---

## 这一节要回答的问题

路边有一个空位，前后都停着车。轮子不能横着滚，司机能做的只有两件事：打方向盘，往前或往后开。

停在原地打方向盘，车身不动。往前开一段再照原样退回来，车也回到原处。可是来回挪几把，车横着进了空位。横的位移是从哪里来的？

## 讲解

### 一团染料被拉长

1934 年，泰勒（G. I. Taylor）发表了一组实验。四只滚筒在液体里转动，中间放一滴油，看它怎样被拉变形。

四只滚筒正中间的一小块，液体的运动近似很简单。取合适的坐标和时间单位，$(x,y)$处的速度就是$(x,-y)$：一个方向往外拉，一个方向往里压。

把油滴换成一小团染料，让它跟着液体走。从$(a,b)$出发的一点，位置满足${x'=x}$，${y'=-y}$。两个方程各管一个坐标，解是

$$
x(t)=ae^t,\qquad y(t)=be^{-t}.
$$

这是盯着一点，看它走出的曲线。现在换一种看法：把时间$t$定住，盯着全体的点。记

$$
\phi_t(a,b)=(e^ta,\ e^{-t}b).
$$

$\phi_t$是平面到自己的一个映射，把每一点送到它$t$以后的位置。一团圆的染料，被它送成一个扁长的椭圆。

先走$t$，再走$s$，和一次走${s+t}$一样，因为指数相加。走$t$再走$-t$，就回到原处。后面会看到，这两件事不靠这里的算式。换成别的光滑的场，只要每一步都走得到，也是这样。

要在流形上做同样的事，先得说清「每一点有一个速度」是什么意思。

### 向量场

::anchor{id="def-vector-field"}
设$M$是$n$维:term[光滑流形]{id="math.differential-geometry.smooth-manifold"}（smooth manifold），给每一点${p\in M}$配一个:term[切向量]{id="math.differential-geometry.tangent-vector"}（tangent vector）${X_p\in T_pM}$。在:term[坐标卡]{id="math.differential-geometry.chart"}（coordinate chart）里写成${X_p=\sum_iX^i(p)\,\partial_i}$。若在每张坐标卡里，系数$X^1,\dots,X^n$都是光滑函数（smooth function），就说$X$是$M$上的:term[向量场]{id="math.differential-geometry.vector-field"}（vector field），$X^i$叫作它在这张卡里的分量。

读法：每一点给一支箭，从一点到另一点，箭变得光滑。

查的时候，挑一套盖住$M$的卡就够了。由[分量的换法](lesson:math.differential-geometry.tangent-spaces#thm-tangent-change)，新分量是${\sum_i\pdv{\bar x^a}{x^i}X^i}$，光滑函数相乘、相加还是光滑的。

多变量微积分也讲:term[向量场]{id="math.vector-calculus.vector-field"}，见[那里的定义](lesson:math.vector-calculus.vector-fields#def-vector-field)。平面上写成$(P,Q)$的场，在这里就是${P\,\partial_x+Q\,\partial_y}$。有一处不同：那里没有要求分量光滑，本节的向量场都要求。

切向量能作用在函数上，向量场也就能。

::anchor{id="def-field-on-function"}
设$X$是$M$上的向量场，$f$是$M$的开集（open set）$W$上的光滑函数。令${(Xf)(p)=X_p(f)}$，$p$取遍$W$，得到$W$上的函数$Xf$，叫作$X$作用在$f$上的结果。在坐标卡里，${Xf=\sum_iX^i\,\pdv{f}{x^i}}$。

读法：从$p$出发，照$X$的箭头走，$f$此刻变得多快。这就是$Xf$在$p$处的值。

有三件小事后面常用：

- $Xf$仍是光滑函数，因为$X^i$和$\pdv{f}{x^i}$都光滑。
- 把$X$作用在坐标上，正好得到它的分量：${X(x^k)=X^k}$。
- 由莱布尼茨规则（Leibniz rule），${X(fg)=(Xf)\,g+f\,(Xg)}$。

为什么要求分量光滑：这样$Xf$还能再求导，下面要对它作用第二次。解微分方程（differential equation）时，也要靠分量的导数来保证解唯一。

反例：在$\R$上给每一点配${\lvert x\rvert\,\partial_x}$。每点都有切向量，可它作用在函数$x$上得到$\lvert x\rvert$，在$0$处不可导。它不是向量场。

边界情况：在地球表面，给两极以外的每一点，配一支指向正北的单位箭。它是「去掉两极的球面」上的向量场，却补不到北极。沿不同的经线走近北极，箭在空间里指着不同的方向。

### 积分曲线与流

::anchor{id="def-integral-curve"}
设$X$是:term[光滑流形]{id="math.differential-geometry.smooth-manifold"}$M$上的:term[向量场]{id="math.differential-geometry.vector-field"}，$I$是开区间，${\gamma:I\to M}$是光滑曲线（smooth curve）。若对每个${t\in I}$都有${\gamma'(t)=X_{\gamma(t)}}$，就说$\gamma$是$X$的:term[积分曲线]{id="math.differential-geometry.integral-curve"}（integral curve）。

读法：曲线走到哪里，速度就正好是场在那里的箭。多变量微积分把它叫作:term[流线]{id="math.vector-calculus.flow-line"}（flow line）。边界情况：${X_p=0}$时，停在$p$不动的曲线是积分曲线。

在:term[坐标卡]{id="math.differential-geometry.chart"}里，记${x^k(t)=x^k(\gamma(t))}$，条件写成

$$
\frac{\dd x^k}{\dd t}=X^k\bigl(x^1(t),\dots,x^n(t)\bigr),\qquad k=1,\dots,n .
$$

这是:term[一阶方程组]{id="math.ode.first-order-system"}（system of first-order equations），右边不直接含$t$。所以什么时候出发不要紧：$\gamma(t)$是积分曲线时，把时间平移，$\gamma(t+s)$也是。

::anchor{id="thm-maximal-curve"}
**定理（最长的积分曲线）**　设$X$是光滑流形$M$上的向量场，$p\in M$。则有含$0$的开区间$I_p$和$X$的积分曲线${\gamma_p:I_p\to M}$，使${\gamma_p(0)=p}$，并且每条在时刻$0$过$p$的积分曲线，定义区间都含于$I_p$，在自己的区间上都和$\gamma_p$相同。

读法：从$p$出发，照箭头走，走法只有一种。$I_p$是能走的全部时间，可以不是整个$\R$。

:::proof
**证明**：先看$p$附近。取一张含$p$的坐标卡，在$p$的坐标周围取一个小的闭方块。$X^k$的偏导数（partial derivative）连续，在闭方块上有界。

沿两点的连线用链式法则（chain rule）和微分中值定理（mean value theorem），就知道方程组的右边满足利普希茨条件（Lipschitz condition）。由[方程组的存在唯一定理](lesson:math.ode.existence-uniqueness#thm-systems)，$0$附近恰有一个解过$p$。

解的导数等于右边。解可导，右边就可导，于是解有二阶导数（second derivative）。这样一阶一阶往上推，解是光滑的。

再证两条积分曲线不会中途分开。设$\alpha$、$\beta$都从$p$出发，却在某个正时刻不同，两边在那时都有定义。看这样的数$b$：两条曲线在$[0,b]$上处处相同。取$c$为这些数的上确界（supremum）。

假如${\alpha(c)\ne\beta(c)}$，那么${c>0}$。$M$是豪斯多夫空间（Hausdorff space），有两个不相交（disjoint）的开集分别含这两点。曲线连续，所以从左边接近$c$的时刻，两条曲线分在两个开集里，不会相同。这和$c$的取法矛盾。

所以${\alpha(c)=\beta(c)}$。从这一点再用一次局部的唯一性，两条曲线在$c$之后的一小段还相同，又和$c$的取法矛盾。负的时刻一样证。

最后，把时刻$0$过$p$的积分曲线全部取来。它们在公共的时刻都相同，可以拼成一条。各个定义区间都含$0$，并起来是开区间，这就是$I_p$。
:::

[光滑流形的定义](lesson:math.differential-geometry.manifolds#def-smooth-manifold)要求豪斯多夫，在这里用上了。没有它，一条曲线可以走到岔口，分成两条。

::anchor{id="def-flow"}
设$X$是$M$上的向量场，$\gamma_p$是从$p$出发的最长的积分曲线，定义在$I_p$上。对${t\in I_p}$，记${\phi_t(p)=\gamma_p(t)}$。这族映射$\phi_t$叫作$X$的:term[流]{id="math.differential-geometry.flow"}（flow）。

读法：$\phi_t$把点沿着场送$t$那么久。走不到那么久的点，$\phi_t$在那里没有定义。固定$p$、让$t$变，看到的是一条曲线。固定$t$、让$p$变，看到的是一个映射。

为什么这样定义：积分曲线一条一条地回答「从这里出发会到哪里」。流把全部答案收在一起，这才谈得上两个动作先后做、倒过来做。

::anchor{id="thm-flow"}
**定理（流的性质）**　设$X$是光滑流形$M$上的向量场，流是$\phi_t$，$U_t$是全体使$\phi_t(p)$有定义的点$p$。(1) 若$\phi_{t_0}(p)$有定义，则有含$p$的开集$U$和含$t_0$的开区间$J$，使${q\in U}$、${t\in J}$时$\phi_t(q)$都有定义，并且是$(t,q)$的光滑函数。(2) ${\phi_0(p)=p}$；$\phi_t(p)$有定义时，${\phi_s(\phi_t(p))}$和${\phi_{s+t}(p)}$或者都有定义并且相等，或者都没有定义。(3) $U_t$是开集，$\phi_t$是$U_t$到$U_{-t}$的:term[微分同胚]{id="math.differential-geometry.diffeomorphism"}（diffeomorphism），逆是$\phi_{-t}$。

读法：出发点挪一点，终点也只挪一点，而且挪得光滑。先走$t$再走$s$，等于一次走${s+t}$。走过去的，都能照原路走回来。

:::proof
**证明思路**：(1) 是微分方程的解对初值的光滑依赖，这是定理，这里不证。证它要先写出「解对初值的导数」自己满足的方程，再估计误差。那是微分方程理论里的另一件事。

(2) 固定$p$和${t\in I_p}$，记${q=\phi_t(p)}$。曲线${s\mapsto\gamma_p(s+t)}$是积分曲线，${s=0}$时在$q$。由最长的积分曲线的定理，只要${s+t\in I_p}$，就有${s\in I_q}$，并且${\phi_s(q)=\phi_{s+t}(p)}$。

取${s=-t}$，得$\phi_{-t}(q)$有定义，就是$p$。再从$q$出发，把时间倒过来，同样的话再用一次：只要${s\in I_q}$，就有${s+t\in I_p}$。两边合起来就是 (2)。

(3) 由 (1)，$U_t$是开集，$\phi_t$光滑。由 (2)，$\phi_t$把$U_t$送进$U_{-t}$，反方向也一样。两个映射先后做一遍，每一点都回到自己。
:::

(2) 里「有定义」不能省。有的场，从有的点出发，走不了多久就到了头。没有这种情形的场，起一个名字。

::anchor{id="def-complete-field"}
设$X$是$M$上的向量场。若每一点$p$都有${I_p=\R}$，就说$X$是完备（complete）的。

读法：不论从哪里出发，往前、往后走多久都行。

这时每个$\phi_t$都是整个$M$到自己的微分同胚，${\phi_s\circ\phi_t=\phi_{s+t}}$总成立。染料的那个场是完备的。

反例一：$\R$上的$x^2\,\partial_x$。从${a>0}$出发，解是$\frac a{1-at}$，不到$\frac1a$的时间就跑出任何界限。箭按$x$的平方变长，变得太快，有限的时间里就走完了无穷的路，见[解的存在唯一性](lesson:math.ode.existence-uniqueness)。

反例二：开区间$(0,1)$上的$\partial_x$。箭的长短没有变，从$a$出发，走${1-a}$就到了头。毛病不在场，在流形缺了边上的点。

旁白：在:term[紧致]{id="math.topology.compact"}（compact）的流形上，例如球面，向量场都完备。这是定理，这里不证。

### 换个次序，差多少

轮椅能原地转，也能直着走。它的状态是位置$(x,y)$和朝向$\theta$，朝向从$x$轴逆时针量。原地左转、直着往前，各是一个:term[向量场]{id="math.differential-geometry.vector-field"}：

$$
R=\partial_\theta,\qquad D=\cos\theta\,\partial_x+\sin\theta\,\partial_y .
$$

从原点出发，朝向取$0$，两个动作各做很短的$t$。先转再走，停在$(t\cos t,\,t\sin t)$。先走再转，停在$(t,0)$。最后的朝向都是$t$。

两个终点，左右差${t\sin t\approx t^2}$，前后差${t(1-\cos t)\approx\frac12t^3}$。所以主要差在左右。$t$减半，差大约变成四分之一。

差出来的原因也看得见。转过以后，「往前」指的方向变了，$D$的分量沿着$R$在变。反过来，沿着$D$走，$R$的分量不变。

一般的两个场$X$、$Y$，沿一个走时，另一个在变，两边都可能有变化。差多少，要看两种变化相减。最省事的写法是看它们作用在函数上。

::anchor{id="def-lie-bracket"}
设$X$、$Y$是:term[光滑流形]{id="math.differential-geometry.smooth-manifold"}$M$上的向量场。对$M$的开集上的光滑函数$f$，令${[X,Y]f=X(Yf)-Y(Xf)}$。这条规则$[X,Y]$叫作$X$与$Y$的:term[李括号]{id="math.differential-geometry.lie-bracket"}（Lie bracket）。

读法：把函数先用$Y$再用$X$，减去换个次序的结果。它给每个光滑函数，配一个定义域相同的光滑函数。

式子里求了两次导，看上去不像向量场。下面的定理说，它确实是。

::anchor{id="thm-bracket-formula"}
**定理（李括号的分量）**　设$X$、$Y$是$n$维光滑流形$M$上的向量场，则$[X,Y]$也是$M$上的向量场：对每个$p\in M$，规则${f\mapsto([X,Y]f)(p)}$是$p$处的:term[切向量]{id="math.differential-geometry.tangent-vector"}。在任何一张:term[坐标卡]{id="math.differential-geometry.chart"}里，它的分量是${[X,Y]^k=X(Y^k)-Y(X^k)=\sum_i\Bigl(X^i\,\pdv{Y^k}{x^i}-Y^i\,\pdv{X^k}{x^i}\Bigr)}$。

读法：沿$X$走时，看$Y$的第$k$个分量变得多快。沿$Y$走时，看$X$的第$k$个分量变得多快。前一个减后一个。

:::proof
**证明**：固定$p$。对$p$附近的光滑函数$f$，记${B(f)=X_p(Yf)-Y_p(Xf)}$。[莱布尼茨规则的定理](lesson:math.differential-geometry.tangent-spaces#thm-leibniz)说，给$p$附近的光滑函数配数的规则，只要线性、合乎莱布尼茨规则，就是$p$处的切向量。那里的和、乘积，都定义在两个定义域的交集上。

$B$是线性的，因为$X$、$Y$作用在函数上都是线性的。再看乘积。先用$Y$，得${Y(fg)=(Yf)g+f(Yg)}$。再用$X_p$，

$$
X_p\bigl(Y(fg)\bigr)=X_p(Yf)\,g(p)+(Yf)(p)\,(Xg)(p)+(Xf)(p)\,(Yg)(p)+f(p)\,X_p(Yg).
$$

中间两项合起来，把$X$、$Y$对调也不变。所以减去对调的式子时，它们抵消，剩下

$$
B(fg)=B(f)\,g(p)+f(p)\,B(g).
$$

所以$B$是切向量。它的第$k$个分量，是把它作用在$x^k$上得到的数。${Y(x^k)=Y^k}$，${X(x^k)=X^k}$，所以分量是${X(Y^k)-Y(X^k)}$。它是光滑函数，$[X,Y]$是向量场。
:::

二阶导数到哪里去了，在坐标里展开看得更清楚。连用两次，

$$
X(Yf)=\sum_{i,k}X^i\,\pdv{Y^k}{x^i}\,\pdv{f}{x^k}+\sum_{i,k}X^iY^k\,\frac{\partial^2f}{\partial x^i\,\partial x^k}.
$$

第二个和里都是二阶偏导数（second-order partial derivative）。$f$光滑，由[施瓦茨定理](lesson:math.vector-calculus.partial-derivatives#thm-schwarz)（Schwarz's theorem），求导的次序可以交换。所以$X$、$Y$对调，第二个和不变，相减时整个抵消。

单独的$X(Yf)$就不行。取${X=Y=\partial_x}$，它是$\pdv{^2f}{x^2}$，不是哪个切向量报的数。

为什么一定要相减：单看${X(Y^k)}$，换一张卡就换一个答案。平面上取${X=Y=\partial_\theta}$。在极坐标（polar coordinates）里，它的分量是常数，变化率都是$0$。

在直角坐标里，${\partial_\theta=-y\,\partial_x+x\,\partial_y}$。沿它自己走，两个分量的变化率是$-x$和$-y$，不是$0$。相减以后，和卡有关的那部分才消掉。

回到轮椅。$R$的分量是常数，李括号的分量就只剩$D$的分量对$\theta$的导数：

$$
[R,D]=-\sin\theta\,\partial_x+\cos\theta\,\partial_y .
$$

它指向正左方。朝向是$0$时，它就是$\partial_y$，乘上$t^2$，正是刚才左右差的主要部分。

算李括号，常用下面几条。

::anchor{id="thm-bracket-properties"}
**定理（李括号的运算）**　设$X$、$Y$、$Z$是光滑流形$M$上的向量场，$f$是$M$上的光滑函数，$a$、$b$是实数。(1) ${[aX+bY,Z]=a[X,Z]+b[Y,Z]}$；(2) ${[Y,X]=-[X,Y]}$，所以${[X,X]=0}$。(3) ${[X,fY]=f\,[X,Y]+(Xf)\,Y}$，${[fX,Y]=f\,[X,Y]-(Yf)\,X}$。(4) 雅可比恒等式（Jacobi identity）：${[X,[Y,Z]]+[Y,[Z,X]]+[Z,[X,Y]]=0}$。

读法：常数可以直接提出来。函数提出来要多一项，因为沿另一个场走时，这个函数也在变。

(1)、(2) 由定义直接看出，(3) 的前一半和 (4) 见第 5 题。(3) 的后一半由前一半推出：把那里的$X$、$Y$对调，得${[Y,fX]=f\,[Y,X]+(Yf)\,X}$。两边变号，再用 (2)，就是${[fX,Y]=f\,[X,Y]-(Yf)\,X}$。

### 四步走不回原处

把两个动作各做一遍，再各倒着做一遍，每步都走$t$。次序是先沿$X$、再沿$Y$，然后照同样的次序，各倒着走一次。

::anchor{id="thm-bracket-gap"}
**定理（李括号的几何意义）**　设$X$、$Y$是:term[光滑流形]{id="math.differential-geometry.smooth-manifold"}$M$上的:term[向量场]{id="math.differential-geometry.vector-field"}，:term[流]{id="math.differential-geometry.flow"}分别是$\phi_t$、$\psi_t$，$p\in M$。$\lvert t\rvert$够小时，${c(t)=\psi_{-t}\bigl(\phi_{-t}\bigl(\psi_t\bigl(\phi_t(p)\bigr)\bigr)\bigr)}$有定义。在任何一张含$p$的:term[坐标卡]{id="math.differential-geometry.chart"}里，${x^k(c(t))-x^k(p)=t^2\,[X,Y]^k(p)+O(t^3)}$，${k=1,\dots,n}$。这里$O(t^3)$表示一个量，$\lvert t\rvert$够小时它的绝对值不超过$\lvert t\rvert^3$的某个常数倍。

读法：四步走完，差一个缺口。含$t$一次方的项全都抵消了，缺口的主要部分是$t^2$乘上:term[李括号]{id="math.differential-geometry.lie-bracket"}。

:::proof
**证明思路**：先比两种次序的终点。第一步沿$X$走，坐标近似增加$tX^k$。第二步沿$Y$走，用的是新位置处的$Y$，而

$$
Y^k(\text{新位置})=Y^k(p)+t\,X_p(Y^k)+O(t^2).
$$

所以先$X$后$Y$，终点的坐标里多出一项${t^2X_p(Y^k)}$。先$Y$后$X$，多出的是${t^2Y_p(X^k)}$。别的不超过$t^2$的项，两边都一样。两种次序的终点因此差${t^2[X,Y]^k(p)+O(t^3)}$。

再看四步的后两步。先$Y$后$X$的终点，照后两步走，正好回到$p$。先$X$后$Y$的终点，和它差一点，也照同样的两步送回来。

所以要看的，是这个差被送回来以后剩多少。$t$很小时，送回来几乎不改变坐标的差，只多出$t^3$量级的零头。完整的证明见第 5 题。
:::

次序不能换。把两个场对调，每步仍走$t$，缺口的主要部分就变成${-t^2[X,Y]}$。本站都照这里的次序和正负号。

拿一对最简单的场验一遍。平面上取${X=\partial_x}$，${Y=x\,\partial_y}$，从$(1,0)$出发，四步依次停在

$$
(1+t,\,0),\quad (1+t,\,t+t^2),\quad (1,\,t+t^2),\quad (1,\,t^2).
$$

第二步在${x=1+t}$处往上，第四步在${x=1}$处往下。上去得快，下来得慢，剩下$t^2$。另一边，照分量算，${[X,Y]=\partial_x(x)\,\partial_y=\partial_y}$。两边一致，这里连$O(t^3)$都没有。

边界情况：${[X,Y]_p=0}$只说$t^2$的项没有了，缺口可以还有$t^3$的项。李括号在$p$附近处处为零时，$\lvert t\rvert$够小就一点缺口也没有，理由在下面。

### 什么时候可以换次序

::anchor{id="thm-commuting-flows"}
**定理（两个流可交换）**　设$X$、$Y$是:term[光滑流形]{id="math.differential-geometry.smooth-manifold"}$M$上的:term[向量场]{id="math.differential-geometry.vector-field"}，:term[流]{id="math.differential-geometry.flow"}分别是$\phi_t$、$\psi_t$。下面两句话等价：(a) $[X,Y]$在$M$上处处为零。(b) 每个${p\in M}$都有含它的开集$U$和${\varepsilon>0}$，使${q\in U}$、${\lvert s\rvert<\varepsilon}$、${\lvert t\rvert<\varepsilon}$时，${\phi_s(\psi_t(q))}$和${\psi_t(\phi_s(q))}$都有定义并且相等。若$X$、$Y$都完备，则 (a) 成立时，${\phi_s\circ\psi_t=\psi_t\circ\phi_s}$对一切实数$s$、$t$成立。

读法：:term[李括号]{id="math.differential-geometry.lie-bracket"}处处为零，恰好就是两个动作在小范围里可以随便换次序。

:::proof
**证明思路**：由 (b) 推 (a)。$\lvert t\rvert$够小时，可以把四步里的前两步换个次序。于是从$p$出发，四步走完正好回到$p$，缺口是零。由李括号的几何意义，${[X,Y]_p=0}$。

由 (a) 推 (b)。先看沿$X$的流，把$Y$的箭送到哪里。固定$q$，用:term[切映射]{id="math.differential-geometry.differential-of-map"}（differential）把$\phi_s(q)$处的箭搬回$q$：

$$
V(s)=\dd(\phi_{-s})_{\phi_s(q)}\bigl(Y_{\phi_s(q)}\bigr)\in T_qM .
$$

$V(s)$都在同一个向量空间（vector space）$T_qM$里，可以对$s$求导。$s$很小时，$\phi_{-s}$的雅可比矩阵（Jacobian matrix）近似是单位矩阵（identity matrix）减去$s\,\pdv{X^k}{x^i}$。$Y$的分量近似是${Y^k+s\,X(Y^k)}$。乘起来，$s$的一次项是${X(Y^k)-Y(X^k)}$，所以${V'(0)=[X,Y]_q}$。

别的时刻，用${\phi_{-s-h}=\phi_{-s}\circ\phi_{-h}}$。$V'(s)$就是把$\phi_s(q)$处的李括号照样搬回$q$，也是零。所以$V(s)$不变，一直等于$Y_q$。换句话说，$\phi_s$把$Y$的箭送成$Y$的箭。

于是$\phi_s$把$Y$的:term[积分曲线]{id="math.differential-geometry.integral-curve"}送成$Y$的积分曲线。${t\mapsto\phi_s(\psi_t(q))}$是从$\phi_s(q)$出发的一条，${t\mapsto\psi_t(\phi_s(q))}$也是。由唯一性，两条相同。

$s$、$t$够小，是为了让途中每一步都有定义。两个场都完备时，每一步总有定义，就不必限制了。
:::

证明里把别处的箭搬回来再求导，这个办法以后在[李导数与基灵向量场](lesson:math.differential-geometry.lie-derivative)里还要用。

「小范围」这句不能去掉。取两张去掉原点的平面，都沿$x$轴的正半轴剪开，再交叉着粘起来。不论往上还是往下穿过切口，都到了另一张。在每张上都取$\partial_x$、$\partial_y$，粘起来仍是两个光滑的场，李括号是零。

从$(-1,-1)$出发，先往右$2$再往上$2$，途中从下往上穿过切口。先往上$2$再往右$2$，不碰切口。两次都停在写着$(1,1)$的地方，却在两张不同的平面上。

$n$维流形上，$n$个场在一点处线性无关，附近又两两可以换次序，就能换来一套坐标。

::anchor{id="thm-coordinate-fields"}
**定理（什么样的场是坐标场）**　设$M$是$n$维光滑流形，$X_1,\dots,X_n$是${p\in M}$附近的向量场。若它们在$p$处线性无关，并且在$p$附近两两的李括号都是零，则有含$p$的:term[坐标卡]{id="math.differential-geometry.chart"}$y^1,\dots,y^n$，使在这张卡上${X_j=\pdv{}{y^j}}$，${j=1,\dots,n}$。反过来，任何一张坐标卡上都有${[\partial_i,\partial_j]=0}$。

读法：设$n$个场在一点处线性无关。它们在这一点附近能不能同时当「只让一个坐标变」的场？看附近两两的李括号是不是零就知道。

:::proof
**证明思路**：先看反过来的一半。$\partial_i$、$\partial_j$的分量都是常数，照李括号的分量公式，得到零。

正着的一半，拿时间当坐标。设$X_j$的流是$\phi^j_t$，令

$$
F(t^1,\dots,t^n)=\phi^1_{t^1}\bigl(\phi^2_{t^2}\bigl(\cdots\phi^n_{t^n}(p)\bigr)\bigr).
$$

$F$在$0$附近光滑。这些流在小范围里可以换次序，所以能把$\phi^j$换到最外面。只让$t^j$变时，像点沿$X_j$的积分曲线走，速度正是那里的$X_j$。

在$0$处，这些速度就是各个场在$p$处的箭。它们线性无关，所以雅可比矩阵的行列式不为$0$。由[光滑的反函数定理](lesson:math.differential-geometry.manifolds#thm-smooth-inverse)（inverse function theorem），$F$在$0$附近有光滑的逆。逆给出的$n$个数，就是要的坐标。
:::

反例：平面上用$\partial_r$和${\frac1r\,\partial_\theta}$，两者都是单位长，处处垂直，看上去很适合当坐标场。可由李括号的运算 (3)，

$$
\Bigl[\partial_r,\ \frac1r\,\partial_\theta\Bigr]=\frac1r\,[\partial_r,\partial_\theta]-\frac1{r^2}\,\partial_\theta=-\frac1{r^2}\,\partial_\theta\ne0 .
$$

所以没有哪套坐标，使这两个场正好是它的$\partial_1$、$\partial_2$。各走一小步的四边形合不拢，铺不成坐标网。

## 几何图像

![平面第一象限，横轴 x 往外拉，竖轴 y 往里压。灰色小箭头表示速度 (x, −y)：越往右，向右的分量越长；越往上，向下的分量越长。一团圆形的染料圆心在 (0.6, 1.4)，半径 0.35，标着 t = 0。圆心沿一条往右下弯的虚线移动。t = 0.6 时它变成横着的椭圆，t = 1.2 时变成更扁更长的椭圆。三团都用强调色，圆心都落在虚线上。](patch.svg)

染料那个场的:term[流]{id="math.differential-geometry.flow"}，把同一团圆送到两个时刻。虚线是圆心走的:term[积分曲线]{id="math.differential-geometry.integral-curve"}。水平方向拉长几倍，竖直方向就缩短到几分之一，所以面积没有变。

![两幅并排的图，比例相同，灰色的竖直箭头表示场 Y = x∂y，越往右越长。两图都从点 p = (1, 0) 出发，沿 X = ∂x 往右、沿 Y 往上、沿 −X 往左、沿 −Y 往下，四段标着 1、2、3、4。左图 t = 1，四段的长依次是 1、2、1、1，终点在 p 上方 1 处。右图 t = 1/2，四段的长依次是 0.5、0.75、0.5、0.5，终点在 p 上方 0.25 处。终点和 p 之间的缺口用强调色的粗线画出。](gap.svg)

讲解里验算过的那一对场，四步各走$t$。第 2 步在右边，箭长。第 4 步在左边，箭短。

两步抵不掉，就剩下缺口。$t$减半，缺口从$1$变成$\frac14$。

![两幅图。左图是一辆车的俯视图：后轮连线的中点标着 (x, y)，车身的中线和水平虚线的夹角标着 θ，前轮和中线的夹角标着 δ，前后轮的距离标着 L。右图是原地转、往前开、转回来、往后退的四步：虚线画的车停在起点 O，朝右；从 O 沿着和水平线成 30 度的方向走到 P，再从 P 水平往左退到 Q，实线画的车停在 Q，也朝右。强调色的箭头从 O 指向 Q，主要往上，也就是往车的左侧，稍微偏后。](car.svg)

左图是例 2 的四个量。右图也是四步：沿$W$原地转车头，沿$D$往前开，再各倒着做一遍。斜着开出去，直着退回来，车的朝向没变，身子横过去了。

为了看得清，图上转的角取了$30^\circ$，比实际挪车时大得多。

## 例题

### 例 1　倒推漂流

海面上有一处旋涡。水一边绕中心逆时针转，一边往中心聚，到了中心就往下沉。以中心为原点，$x$往东，$y$往北，单位是千米，时间的单位是小时。漂浮物的速度场设为

$$
X=(-\kappa x-\omega y)\,\partial_x+(\omega x-\kappa y)\,\partial_y,\qquad \kappa=0.1,\quad\omega=0.2 .
$$

(1) 求$X$的:term[流]{id="math.differential-geometry.flow"}，验证${\phi_s\circ\phi_t=\phi_{s+t}}$。(2) 在$(3,1)$处捞到一只救生圈。五小时前它在哪里？

**为什么想到这么做**：两个方程缠在一起，直接解不方便。水是绕着中心转的，用极坐标大概能拆开。求从前的位置，不必从头解，把流的时间取成负数就行。

**推导**：(1) 在原点以外取极坐标$r$、$\theta$。把$X$作用在这两个坐标函数上，就是它的两个分量：

$$
X(r)=\frac{x\,X(x)+y\,X(y)}r=-\kappa r,\qquad
X(\theta)=\frac{x\,X(y)-y\,X(x)}{r^2}=\omega .
$$

所以:term[积分曲线]{id="math.differential-geometry.integral-curve"}满足${r'=-\kappa r}$，${\theta'=\omega}$。解出来，$r$乘上$e^{-\kappa t}$，角增加$\omega t$。写回直角坐标，

$$
\phi_t(x,y)=e^{-\kappa t}\bigl(x\cos\omega t-y\sin\omega t,\ x\sin\omega t+y\cos\omega t\bigr).
$$

原点处${X=0}$，点停着不动，式子也对。它对每个$t$都有定义，所以$X$是完备的。

先走$t$再走$s$，转过的角相加。倍数是${e^{-\kappa t}e^{-\kappa s}=e^{-\kappa(s+t)}}$。合起来正是$\phi_{s+t}$。

(2) 五小时前的位置是$\phi_{-5}(3,1)$。这时${\omega t=-1}$，倍数是${e^{0.5}\approx1.6487}$，

$$
\phi_{-5}(3,1)=e^{0.5}\bigl(3\cos1+\sin1,\ -3\sin1+\cos1\bigr)\approx(4.06,\,-3.27).
$$

它在中心的东南方，离中心约$5.2$千米。捞到时离中心约$3.2$千米。

算一次流，从哪里出发、往前还是往后，都用同一个式子。搜救时倒推落水的位置，想法就是这样。

这里的数是设的，场也取得简单。真的海流随时间变，还有风。那时只说「走了多久」不够，还要说从什么时刻出发，$\phi_t$就不够用了。

### 例 2　侧方停车

把车看成理想模型：轮子只滚不滑，左右两个前轮并成一个，后轮也一样。车的状态是四个数$(x,y,\theta,\delta)$：

- $(x,y)$是后轮中点在地面上的位置，单位是米。
- $\theta$是车头的朝向，从$x$轴逆时针量，用弧度。
- $\delta$是前轮相对车身的转角，往左为正，用弧度。它在$-\delta_m$和$\delta_m$之间，${0<\delta_m<\frac\pi2}$。

前后轮的距离叫轴距（wheelbase），记作$L$。司机能用的两个场是

$$
S=\partial_\delta,\qquad
D=\cos\theta\,\partial_x+\sin\theta\,\partial_y+\frac{\tan\delta}L\,\partial_\theta .
$$

(1) 说明$D$就是「前轮的转角不变，后轮中点以单位速率前进」。

(2) 求:term[李括号]{id="math.differential-geometry.lie-bracket"}${W=[S,D]}$。

再取${L=2.7}$，从朝向为$0$、前轮回正的状态出发，依次做四步。前轮左打$0.3$弧度，前进$0.5$米。前轮回正，再后退$0.5$米。车头净转了多少，和李括号给的差多少？

(3) 求$[W,D]$。前轮回正时，它是什么动作？

**为什么想到这么做**：$S$和$D$里都没有「横着走」，所以单独用哪个都不行。可两个动作换次序有差别，差别由李括号给出。它是一个新的动作，还能再拿去和$D$作李括号。

**推导**：(1) 后轮中点只能沿车身的方向走，速度是$(\cos\theta,\sin\theta)$。前轮的中点在${(x+L\cos\theta,\,y+L\sin\theta)}$，它的速度分成两份：沿车身是$1$，垂直车身往左是$L\theta'$。

前轮也只滚不滑，速度要沿前轮的方向，和车身成$\delta$角。所以${L\theta'=\tan\delta}$，这就是$D$的第三项。$D$里没有$\partial_\delta$，前轮的转角不变。

(2) $S$的分量是常数，所以只要把$D$的分量对$\delta$求导。含$\delta$的只有第三项：

$$
W=[S,D]=\frac1{L\cos^2\delta}\,\partial_\theta .
$$

它只改变$\theta$：后轮中点不动，车头原地转。真车没有这个动作，四步合起来却近似是它。

直接算四步。第二步里前轮固定在$0.3$弧度，走$0.5$米，车头转过

$$
\frac{0.5\tan0.3}{2.7}\approx0.0573\ \text{弧度}\approx3.3^\circ .
$$

第四步前轮是正的，直着退，朝向不变。所以净转约$3.3^\circ$。

再用李括号估计。把$0.3S$和$0.5D$当作两个场，各走单位时间。它们的李括号是$0.15\,W$，在前轮回正处是${\frac{0.15}{2.7}\,\partial_\theta}$，约$3.2^\circ$。

两个数差约$0.1^\circ$，来自更高次的项。

(3) 记${W=w\,\partial_\theta}$，${w=\frac1{L\cos^2\delta}}$。$w$只和前轮的转角有关，沿$D$走时转角不变，所以${Dw=0}$。由李括号的运算 (3)，

$$
[W,D]=w\,[\partial_\theta,D]-(Dw)\,\partial_\theta=\frac1{L\cos^2\delta}\bigl(-\sin\theta\,\partial_x+\cos\theta\,\partial_y\bigr).
$$

前轮回正时，它是$\frac1L$乘上「正对车身左侧平移」。

所以横的位移是这样来的：打轮和前进换次序，换出了转车头。转车头和前进再换次序，换出了横挪。轮子每一刻都没有横着滚。

在每个状态下，两个场连同上面的两个李括号，给出四个线性无关的:term[切向量]{id="math.differential-geometry.tangent-vector"}。前轮、前后、朝向、左右，四个方向都凑得出来。

周炜良（Wei-Liang Chow）1939 年证明了一条定理。用在这里，它保证在没有障碍的平地上，车能从任何状态开到任何状态。这是定理，这里不证。

## 常见误区

- 「先沿$X$走、再沿$Y$走，没有回到出发点，所以${[X,Y]\ne0}$。」只走两步，本来就回不来。平面上先沿$\partial_x$走、再沿$\partial_y$走，离原处很远，:term[李括号]{id="math.differential-geometry.lie-bracket"}却是零。要把四步走满，再看缺口。
- 「两个场的李括号在一点处是什么，只看这一点的两支箭。」还要看两个场在附近怎样变。取${X=\partial_x}$、${Y=x\,\partial_y}$。在原点$Y$是零向量（zero vector），可${[X,Y]=\partial_y}$，不是零。
- 「两个:term[向量场]{id="math.differential-geometry.vector-field"}的:term[积分曲线]{id="math.differential-geometry.integral-curve"}画出来一样，:term[流]{id="math.differential-geometry.flow"}就一样。」画出来的只有轨迹，没有快慢。在${x>0}$的半直线上，$x\,\partial_x$和$x^2\,\partial_x$从同一点出发，往前走的都是同一条射线。前一个完备，后一个在有限时间里跑到无穷远。
