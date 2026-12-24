---
id: physics.analytical-mechanics.hamilton-jacobi
title: |
  哈密顿-雅可比方程
goal: |
  会写出哈密顿-雅可比方程，并用分离变量求出谐振子和有心力问题的解。
prerequisites: [physics.analytical-mechanics.canonical-transformations, physics.newtonian-mechanics.kepler-orbits]
minutes: 40
summary: |
  让新哈密顿量为零的生成函数满足$H+\frac{\partial S}{\partial t}=0$，解出它就解出了运动。
status: reviewed
---

## 这一节要回答的问题

天文台登记一颗小行星，记下的主要是几个数。照着这几个数，过一年、过十年，还能算出它在哪里。

小行星一刻不停地在动。不计别的行星的影响，这几个数却一直不变。会动的东西，怎么能用几个不动的数说完？

## 讲解

### 哈密顿-雅可比方程

[正则变换](lesson:physics.analytical-mechanics.canonical-transformations#def-canonical-transformation)（canonical transformation）里，谐振子换了变量以后，一个新变量不变，另一个匀速增加。现在要求再高一点，让新变量一个都不动。

先看最简单的例子。自由质点的:term[哈密顿量]{id="physics.analytical-mechanics.hamiltonian"}（Hamiltonian）是${H=\frac{p^2}{2m}}$。取$F_2$型的:term[生成函数]{id="physics.analytical-mechanics.generating-function"}（generating function）

$$
S(q,\alpha,t)=\alpha q-\frac{\alpha^2t}{2m} ,
$$

新动量记作$\alpha$。新的哈密顿量是

$$
K=H+\frac{\partial S}{\partial t}=\frac{1}{2m}\Bigl(\frac{\partial S}{\partial q}\Bigr)^2+\frac{\partial S}{\partial t}=\frac{\alpha^2}{2m}-\frac{\alpha^2}{2m}=0 .
$$

$K$恒为零，:term[正则方程]{id="physics.analytical-mechanics.hamiltons-equations"}（Hamilton's canonical equations）的右边就全是零。所以新动量$\alpha$不变，新坐标

$$
\beta=\frac{\partial S}{\partial\alpha}=q-\frac{\alpha t}{m}
$$

也不变。倒过来就是${q=\beta+\frac{\alpha}{m}t}$，又有${p=\frac{\partial S}{\partial q}=\alpha}$。这是匀速直线运动，没有解任何微分方程。

一般的系统也这样做。取$F_2$型的生成函数$S(q,P,t)$，新的哈密顿量是

$$
K=H\Bigl(q,\frac{\partial S}{\partial q},t\Bigr)+\frac{\partial S}{\partial t} .
$$

要它恒为零，$S$就得满足下面的方程。这时${\dot Q_j=0}$，${\dot P_j=0}$，新变量全是常数。把它们记作${P_j=\alpha_j}$、${Q_j=\beta_j}$。

::anchor{id="def-hamilton-jacobi"}
函数$S(q,t)$满足的偏微分方程$H\bigl(q_1,\dots,q_n,\frac{\partial S}{\partial q_1},\dots,\frac{\partial S}{\partial q_n},t\bigr)+\frac{\partial S}{\partial t}=0$叫作:term[哈密顿-雅可比方程]{id="physics.analytical-mechanics.hamilton-jacobi-equation"}（Hamilton–Jacobi equation）。含$n$个独立常数$\alpha_1,\dots,\alpha_n$的解$S(q,\alpha,t)$叫作它的:term[完全积分]{id="physics.analytical-mechanics.complete-integral"}（complete integral），用作生成函数时也叫:term[哈密顿主函数]{id="physics.analytical-mechanics.principal-function"}（Hamilton's principal function）。「独立」是说矩阵$\frac{\partial^2S}{\partial q_i\,\partial\alpha_j}$的行列式不为零，加在$S$上的常数不算。

读法：$2n$个变量的运动，全装在一个函数$S$里。系统有几个:term[自由度]{id="physics.analytical-mechanics.degrees-of-freedom"}（degrees of freedom），完全积分里就有几个可以随意取的常数。

有了完全积分，剩下的只是代数运算：

1. 由$n$个式子${\beta_j=\frac{\partial S}{\partial\alpha_j}(q,\alpha,t)}$解出$q(t)$。
2. 代进${p_j=\frac{\partial S}{\partial q_j}}$，得到动量。
3. $2n$个常数$\alpha$、$\beta$，由初始的位置和动量定出。

第 1 步要解得出$q$，所以常数要独立。反例是平面上的自由质点。取

$$
S=(\alpha_1+\alpha_2)(q_1+q_2)-\frac{(\alpha_1+\alpha_2)^2t}{m} ,
$$

它满足方程，写着两个常数。可是起作用的只有它们的和，两个式子其实是同一个，解不出两个坐标。它不是完全积分。

为什么这样定义：常微分方程组换成了一个偏微分方程，看起来是倒退。可是这个偏微分方程常常能拆开，化成几个一元函数的积分（例 1、例 2）。

$S$还有物理意义。沿着真实运动，它的增加量正好是那一段的:term[作用量]{id="physics.analytical-mechanics.action"}（action），见第 5 题。

边界情况：完全积分不唯一。给$S$加一个常数，或者把$\alpha$可逆地换成另一组常数，来回都可导，得到的还是完全积分。运动不变，变的只是常数的意思。

### 不显含时间：特征函数与分离变量

$H$不显含时间时，能量$E$守恒，可以把它取作其中一个常数。令

$$
S(q,\alpha,t)=W(q,\alpha)-Et .
$$

代进:term[哈密顿-雅可比方程]{id="physics.analytical-mechanics.hamilton-jacobi-equation"}，时间消掉了：

$$
H\Bigl(q_1,\dots,q_n,\frac{\partial W}{\partial q_1},\dots,\frac{\partial W}{\partial q_n}\Bigr)=E .
$$

::anchor{id="def-characteristic-function"}
设$H$不显含时间。方程$H\bigl(q,\frac{\partial W}{\partial q}\bigr)=E$的解$W(q,\alpha)$，含有$n$个独立常数，其中一个是$E$，就叫作:term[哈密顿特征函数]{id="physics.analytical-mechanics.characteristic-function"}（Hamilton's characteristic function）。

由它读出运动，分成两份：

- ${\beta_E=\frac{\partial S}{\partial E}=\frac{\partial W}{\partial E}-t}$，定出$q$怎样随时间变。
- 其余的${\beta_j=\frac{\partial W}{\partial\alpha_j}}$，定出轨道的形状。

读法：$t$只出现在$-Et$这一项里。对别的常数求导时，它就不见了。所以管时间的只有$E$对应的那一个式子。

为什么把$W$单独拿出来：沿着运动，

$$
\dv{W}{t}=\sum_j\frac{\partial W}{\partial q_j}\dot q_j=\sum_jp_j\dot q_j ,\qquad W=\int\sum_jp_j\,\dd q_j .
$$

它是沿着走过的路，把动量一段一段累加起来，式子里没有时间。

边界情况：来回运动时，$q$回到原处，$W$却多了$\oint p\,\dd q$，所以它是多值的。这个增量是什么，见第 8 题。[作用量-角变量](lesson:physics.analytical-mechanics.action-angle-variables)就从它开始。

::anchor{id="def-separation"}
设上面的方程能整理成两边：左边$f\bigl(q_1,\frac{\partial W}{\partial q_1}\bigr)$只含$q_1$和对它的偏导数，右边只含其余的坐标和对它们的偏导数。这时设$W=W_1(q_1)+W'(q_2,\dots,q_n)$。左边只能随$q_1$变，右边不随$q_1$变，所以两边都等于同一个常数$\alpha_1$。这种解法叫作分离变量（separation of variables）。

读法：一次剥下一个坐标。剥下来的是只含$q_1$的常微分方程，剩下的方程少了一个变量，可以接着剥。

最简单的情形是:term[循环坐标]{id="physics.analytical-mechanics.cyclic-coordinate"}（cyclic coordinate）。$H$里不出现$q_k$，动量${p_k=\alpha_k}$就守恒。$W$里的这一项就是$\alpha_kq_k$。

边界情况：不是每个方程都拆得开。例如势能里有$q_1^2q_2^2$这样的一项，在这组坐标里，$q_1$和$q_2$就分不到两边去。

只有一个:term[自由度]{id="physics.analytical-mechanics.degrees-of-freedom"}时，不用拆就能积出来：

$$
\frac{1}{2m}\Bigl(\frac{\dd W}{\dd q}\Bigr)^2+V(q)=E,\qquad W=\int\sqrt{2m(E-V)}\,\dd q .
$$

根号取正，对应$q$增大的那一段运动。$q$减小时取负号。再在积分号下对$E$求导，由${\beta=\frac{\partial W}{\partial E}-t}$得到

$$
t+\beta=\int\frac{m\,\dd q}{\sqrt{2m(E-V)}} .
$$

被积的正是$\frac{\dd q}{\dot q}$，也就是由能量守恒求运动时的那个积分。

## 几何图像

![五条形状相同的抛体轨道从地面的不同位置斜向右上升，越往上越平，到同一条水平线处变水平。八条虚线是特征函数的等值线，从地面向左上方弯，越往上越陡，每个交点处都和轨道垂直](wavefronts.svg)

取${m=g=1}$。实线是一族抛体的轨道，从地面不同的位置抛出，只画上升的一段。它们的水平动量都是$1$，能量都是$2.5$。虚线是:term[哈密顿特征函数]{id="physics.analytical-mechanics.characteristic-function"}的等值线，

$$
W(x,y)=x+\frac13\bigl[8-(4-2y)^{3/2}\bigr] .
$$

沿等值线走一小步$(\dd x,\dd y)$，$W$不变，所以${p_x\,\dd x+p_y\,\dd y=0}$。这一小步和动量垂直。

这里用的是直角坐标，动量和速度同方向。所以轨道处处垂直于$W$的等值线，就像光线处处垂直于波面。

## 例题

### 例 1　谐振子

用:term[哈密顿-雅可比方程]{id="physics.analytical-mechanics.hamilton-jacobi-equation"}求谐振子的运动，

$$
H=\frac{p^2}{2m}+\frac12m\omega^2q^2 .
$$

**为什么想到这么做**：$H$不显含时间，只有一个:term[自由度]{id="physics.analytical-mechanics.degrees-of-freedom"}，$W$可以直接积出来。运动怎样随时间变，由${\beta=\frac{\partial W}{\partial E}-t}$读出来。

[正则变换与生成函数](lesson:physics.analytical-mechanics.canonical-transformations)例 1 要先猜对:term[生成函数]{id="physics.analytical-mechanics.generating-function"}。这里的生成函数是从方程里解出来的。

**推导**：先看${p>0}$的半程，${W=\int\sqrt{2mE-m^2\omega^2q^2}\,\dd q}$。记${a=\sqrt{\frac{2E}{m\omega^2}}}$，在积分号下对$E$求导：

$$
\begin{aligned}
\beta&=\int\frac{m\,\dd q}{\sqrt{2mE-m^2\omega^2q^2}}-t\\
&=\frac1\omega\int\frac{\dd q}{\sqrt{a^2-q^2}}-t=\frac1\omega\arcsin\frac{q}{a}-t .
\end{aligned}
$$

由此解出$q$，再由${p=\frac{\partial W}{\partial q}}$得到动量：

$$
q=\sqrt{\frac{2E}{m\omega^2}}\sin\bigl(\omega(t+\beta)\bigr),\qquad p=\sqrt{2mE}\cos\bigl(\omega(t+\beta)\bigr) .
$$

${p<0}$的半程不用重算。直接求导就能验证，这两个式子在任何时刻都满足正则方程。

结果和那里一样。整个来回摆动，两个不动的数就说完了。$E$定出振幅，$-\beta$是$q$从负变正、经过原点的一个时刻。

### 例 2　有心力与开普勒轨道

质点在平面上受有心力，势能是$V(r)$，角动量不为零。

（1）用极坐标分离变量，写出:term[特征函数]{id="physics.analytical-mechanics.characteristic-function"}，得到轨道方程和$r$随时间的关系。

（2）对引力${V=-\frac{k}{r}}$（${k>0}$）算出轨道。

**为什么想到这么做**：极坐标里的:term[哈密顿量]{id="physics.analytical-mechanics.hamiltonian"}是

$$
H=\frac{p_r^2}{2m}+\frac{p_\varphi^2}{2mr^2}+V(r) .
$$

$\varphi$是:term[循环坐标]{id="physics.analytical-mechanics.cyclic-coordinate"}，所以$W$里有一项$\alpha_\varphi\varphi$。剩下的只含$r$。$\alpha_\varphi$就是守恒的角动量。

**推导**：（1）取$\varphi$增大的方向和质点转的方向一致，于是${\alpha_\varphi>0}$。设${W=\alpha_\varphi\varphi+W_r(r)}$，方程变成

$$
\frac{1}{2m}\Bigl(\frac{\dd W_r}{\dd r}\Bigr)^2+\frac{\alpha_\varphi^2}{2mr^2}+V(r)=E .
$$

所以

$$
W=\alpha_\varphi\varphi+\int\sqrt{2m(E-V)-\frac{\alpha_\varphi^2}{r^2}}\,\dd r .
$$

根号里是$2m$乘能量减[有效势](lesson:physics.newtonian-mechanics.central-forces#def-effective-potential)（effective potential）。取正号，对应$r$增大的那一段。对两个常数求导：

$$
\begin{aligned}
\varphi-\beta_\varphi&=\int\frac{\alpha_\varphi\,\dd r}{r^2\sqrt{2m(E-V)-\alpha_\varphi^2/r^2}} ,\\
t+\beta_E&=\int\frac{m\,\dd r}{\sqrt{2m(E-V)-\alpha_\varphi^2/r^2}} .
\end{aligned}
$$

第一式是轨道方程，第二式给出$r(t)$。不管$V(r)$是什么函数，都只剩两个一元积分。

（2）代入${V=-\frac{k}{r}}$，令${u=\frac1r}$，${\frac{\dd r}{r^2}=-\dd u}$。根号里配方：

$$
2mE+2mku-\alpha_\varphi^2u^2=\alpha_\varphi^2\bigl[C^2-(u-u_0)^2\bigr] ,
$$

其中

$$
u_0=\frac{mk}{\alpha_\varphi^2},\qquad C=u_0e,\qquad e=\sqrt{1+\frac{2E\alpha_\varphi^2}{mk^2}} .
$$

${e>0}$时积分，得

$$
\varphi-\beta_\varphi=-\int\frac{\dd u}{\sqrt{C^2-(u-u_0)^2}}=\arccos\frac{u-u_0}{C} ,
$$

$$
r=\frac{\alpha_\varphi^2/(mk)}{1+e\cos(\varphi-\beta_\varphi)} .
$$

这是焦点在力心的圆锥曲线，偏心率是$e$。${E<0}$时${e<1}$，是椭圆。${e=0}$时$r$一直不变，是圆。这和[开普勒定律与轨道方程](lesson:physics.newtonian-mechanics.kepler-orbits#thm-eccentricity-energy)里的结论一致。

现在回答开头的问题。第二式的积分，从离太阳最近的地方算起。小行星在自己的轨道平面里怎样动，四个不动的数就说完了：

- 能量$E$：定出椭圆有多大。
- 角动量$\alpha_\varphi$：大小定了以后，定出椭圆有多扁。
- $\beta_\varphi$：近日点在哪个方向。
- $\beta_E$：它经过近日点的时刻是$-\beta_E$。

空间里还要两个数，说明轨道平面朝哪边。小行星在动，这几个数不动。时间只在算它走到哪里时才用上。

## 常见误区

- 「:term[哈密顿-雅可比方程]{id="physics.analytical-mechanics.hamilton-jacobi-equation"}是偏微分方程，比:term[正则方程]{id="physics.analytical-mechanics.hamiltons-equations"}难，没什么用。」它常常能分离变量，化成一元积分（例 2）。它还把力学和波联系起来（几何图像）。
- 「:term[完全积分]{id="physics.analytical-mechanics.complete-integral"}里的常数越多越好。」要恰好$n$个独立的常数，加在$S$上的那个不算。少了，就不能由${\beta_j=\frac{\partial S}{\partial\alpha_j}}$定出$q$。再多也不会都独立，因为坐标只有$n$个。
- 「$\beta_j$是新引进的、和初始条件无关的量。」$\beta_j$是新坐标，运动中不变。它和$\alpha_j$一起，由初始的位置和动量定出。
- 「换什么坐标都能分离变量。」这既要看$H$，也要看坐标。有心力问题在极坐标里能分离，换成直角坐标一般就不行（各向同性振子是例外）。三体问题一般找不到能分离变量的坐标。
