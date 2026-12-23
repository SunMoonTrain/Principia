---
id: math.vector-calculus.legendre-transform
title: |
  勒让德变换
goal: |
  会对凸函数做勒让德变换，并知道变换后的函数以原来函数的导数为自变量。
prerequisites: [math.vector-calculus.multivariable-chain-rule, math.calculus.concavity]
minutes: 24
summary: |
  勒让德变换把自变量换成导数，变换两次回到原来的函数。
status: reviewed
---

## 这一节要回答的问题

一家面包店不肯透露成本，只给你一张表：面包单价是$p$元时，它一天最多能赚多少钱。单价由市场定，做多少都卖得掉，只是做得越多，多做一个就越贵。

表上没有产量，也没有成本。只凭单价和最大利润，能不能一分不差地算出做$x$个面包要花多少成本？

## 讲解

### 勒让德变换

一条向上弯的曲线${y=f(x)}$，可以用每个$x$处的高度来描述，也可以用它的切线来描述。每个斜率$p$对应一条切线，记下这条切线在$y$轴上的截距就行。这样，自变量就从$x$换成了斜率${p=f'(x)}$。

设$f$在开区间$I$上二阶可导，并且${f''>0}$。这时$f$严格凸（strictly convex），图像向上弯，见[凹凸性与拐点](lesson:math.calculus.concavity#thm-convex-second-derivative)。它的导数严格单调增加，所以对导数取得到的每个值$p$，方程${f'(x)=p}$恰好有一个解。

::anchor{id="def-legendre-transform"}
设$f$在开区间$I$上二阶可导，${f''>0}$，$x(p)$是方程${f'(x)=p}$的解。函数${f^*(p)=p\,x(p)-f\bigl(x(p)\bigr)}$叫作$f$的:term[勒让德变换]{id="math.vector-calculus.legendre-transform"}（Legendre transform），它的自变量$p$取遍$f'$的值。

读法：给一个斜率$p$，找到斜率是$p$的那条切线，$f^*(p)$就是它的截距的相反数。

为什么这样定义：这条切线过点$\bigl(x(p),f(x(p))\bigr)$，方程是

$$
y=f\bigl(x(p)\bigr)+p\bigl(x-x(p)\bigr)=px-f^*(p) ,
$$

所以截距正是$-f^*(p)$。

还有另一种看法。取定$p$，让$x$变动，看$px-f(x)$怎样变。它的导数是$p-f'(x)$，在$x(p)$处由正变负。所以

$$
f^*(p)=\max_x\bigl(px-f(x)\bigr) ,
$$

它是直线${y=px}$高出曲线最多的那个量。算出来是负数时，说明这条直线处处低于曲线。

面包店的表就是这样来的。$x$个面包卖$px$元，成本是$f(x)$元。两者之差就是利润，最大利润正是$f^*(p)$。「做得越多，多做一个就越贵」说的是${f''>0}$。

最简单的例子是${f(x)=\frac{x^2}2}$，这时${x(p)=p}$，${f^*(p)=\frac{p^2}2}$。$e^x$的变换见例 1。

边界情况：$f$是一次函数时$f'$是常数，解不出$x(p)$，变换做不了。${f''<0}$时$x(p)$照样唯一，也能照这个式子定义，只是最大值要换成最小值。本节只讲${f''>0}$。

物理里常用这个变换。分析力学由:term[拉格朗日量]{id="physics.analytical-mechanics.lagrangian"}（Lagrangian）得到:term[哈密顿量]{id="physics.analytical-mechanics.hamiltonian"}（Hamiltonian），做的就是它。热学里由:term[内能]{id="physics.thermal-physics.internal-energy"}（internal energy）得到:term[自由能]{id="physics.thermal-physics.helmholtz-free-energy"}（free energy），用的是差一个负号的$f-px$，见[热力学势](lesson:physics.thermal-physics.thermodynamic-potentials)。

### 变换后的导数

::anchor{id="thm-legendre-derivative"}
**:term[勒让德变换]{id="math.vector-calculus.legendre-transform"}的导数**　设$f$在开区间$I$上二阶可导，${f''>0}$，$x(p)$是方程${f'(x)=p}$的解。则$f^*$在每一点都可导，并且${(f^*)'(p)=x(p)}$：变换后的函数对新变量的导数，正是原来的自变量。

:::proof
**证明思路**：任取$f'$的两个值$p$、$q$。$f^*(q)$是$qx-f(x)$的最大值，不小于它在$x(p)$处的值，所以

$$
f^*(q)\ge q\,x(p)-f\bigl(x(p)\bigr)=f^*(p)+(q-p)\,x(p) .
$$

交换$p$、$q$，得${f^*(p)\ge f^*(q)+(p-q)\,x(q)}$。两式合起来，${q>p}$时

$$
x(p)\le\frac{f^*(q)-f^*(p)}{q-p}\le x(q) .
$$

$f'$严格增加又:term[连续]{id="math.vector-calculus.continuous"}（continuous），它的反函数$x(p)$也随$p$连续变化。令${q\to p}$，由夹逼得${(f^*)'(p)=x(p)}$。${q<p}$时同理。
:::

读法：面包单价涨一点点，最大利润增加得多快，正好等于这时的产量。涨价会让面包店多做一些，可它本来就在利润最大处，多做这一点几乎不影响利润。所以多赚的钱，几乎就是产量乘以涨价的数目。

${p=f'(x)}$和${x=(f^*)'(p)}$是一对互逆的关系：两个函数互相用对方的导数当自变量。$x(p)$严格增加，所以$f^*$也严格凸。进一步还有${(f^*)''(p)=\frac{1}{f''(x(p))}}$，证明见第 6 题。

### 变换两次回到原来的函数

::anchor{id="thm-legendre-involution"}
**对合性**　设$f$在开区间$I$上二阶可导，${f''>0}$。对$f^*$再做一次:term[勒让德变换]{id="math.vector-calculus.legendre-transform"}，得到原来的函数：${(f^*)^*=f}$。

:::proof
**证明思路**：由第 6 题，$f^*$的二阶导数也是正的，所以可以再变换一次。它的导数是$x(p)$，要由${x(p)=x}$解出$p$。解是${p=f'(x)}$，代进定义，

$$
\begin{aligned}
(f^*)^*(x)&=x\,f'(x)-f^*\bigl(f'(x)\bigr)\\
&=x\,f'(x)-\bigl(f'(x)\,x-f(x)\bigr)=f(x) .
\end{aligned}
$$
:::

读法：换自变量没有丢掉信息，知道了$f^*$，就能把$f$完全变回来。几何上，曲线是它全部切线的包络（envelope），也就是和每条切线都相切的那条曲线。$f^*$记下了每个斜率的切线截距，切线族就确定了曲线。

写成对称的样子，就是${f(x)+f^*(p)=px}$，其中${p=f'(x)}$。

现在可以算面包店的成本了。假如表上的最大利润是${f^*(p)=25p^2}$元。对$p$求导，产量是${x=50p}$，即${p=\frac x{50}}$。再变换一次，成本是

$$
f(x)=px-f^*(p)=\frac{x^2}{50}-25\Bigl(\frac x{50}\Bigr)^2=\frac{x^2}{100} .
$$

拿单价 2 元核对：做 100 个，卖 200 元，成本 100 元，赚 100 元。表上写的也是${25\times2^2=100}$元。产量和成本虽然没写在表上，却都藏在利润随单价的变化里。

### 多个变量

设$n$元函数$f(x_1,\dots,x_n)$:term[可微]{id="math.vector-calculus.differentiable"}（differentiable）。令${p_i=\pdv{f}{x_i}}$，${i=1,\dots,n}$。如果由这$n$个方程能唯一地解出$x_1,\dots,x_n$，并且它们都是$p_1,\dots,p_n$的可微函数，就同样定义

$$
f^*(p_1,\dots,p_n)=\sum_jp_jx_j-f ,
$$

其中$x_j$都用$p_1,\dots,p_n$表示。这时仍有${\pdv{f^*}{p_i}=x_i}$。道理是用:term[链式法则]{id="math.vector-calculus.chain-rule"}（chain rule）求导：

$$
\pdv{f^*}{p_i}=x_i+\sum_jp_j\pdv{x_j}{p_i}-\sum_j\pdv{f}{x_j}\pdv{x_j}{p_i} .
$$

因为${\pdv{f}{x_j}=p_j}$，后两项正好抵消。

也可以只对一部分变量做变换，其余变量只是跟着的参数，不参加变换。分析力学里${H(q,p,t)=\sum_jp_j\dot q_j-L}$就是这样。它只换掉:term[广义速度]{id="physics.analytical-mechanics.generalized-velocity"}（generalized velocity）$\dot q_j$，$q$、$t$不动。

## 几何图像

![坐标系里画着蓝色曲线 y = e^x 和三条虚线切线，斜率分别是 1/2（绿色）、1（棕色）、2（灰色），切点都画成小圆点，三条切线和 y 轴的交点也画成同色的小圆点。右侧图例：虚线是斜率为 p 的切线 y = px − f*(p)；p = 1/2 时截距 −f*(p) ≈ 0.85，p = 1 时截距 = 1，p = 2 时截距 ≈ 0.61。下方两行字：每个斜率 p 对应一条切线，截距是 −f*(p)，知道了 f*，就能画出全部切线；曲线是这些切线的包络，所以换成以斜率为自变量，不丢信息。](tangents.svg)

图里${f(x)=e^x}$，例 1 会算出${f^*(p)=p\ln p-p}$。斜率为$p$的切线在${x=\ln p}$处和曲线相切，截距是${-f^*(p)=p-p\ln p}$。

- ${p=\frac12}$时，截距约是$0.85$。
- ${p=1}$时，截距是$1$。
- ${p=2}$时，截距约是$0.61$。

:term[勒让德变换]{id="math.vector-calculus.legendre-transform"}就是这张「斜率—截距」表，只差一个负号。把所有切线画出来，曲线就是它们的包络。

## 例题

### 例 1　$e^x$的勒让德变换

求${f(x)=e^x}$的:term[勒让德变换]{id="math.vector-calculus.legendre-transform"}$f^*$，验证${(f^*)'(p)=x(p)}$。再对$f^*$变换一次，验证回到$e^x$。

**为什么想到这么做**：${f''=e^x>0}$，可以变换。先由${f'(x)=p}$解出$x(p)$，再代入定义。

**推导**：由${e^x=p}$得${x(p)=\ln p}$，其中${p>0}$。代入定义，

$$
f^*(p)=p\ln p-e^{\ln p}=p\ln p-p .
$$

求导得${(f^*)'(p)=\ln p+1-1=\ln p}$，正是$x(p)$。

再变换一次：由${\ln p=x}$解出${p=e^x}$，

$$
(f^*)^*(x)=x\,e^x-\bigl(e^x\cdot x-e^x\bigr)=e^x ,
$$

回到了原来的函数。

$f^*$里没有指数，看上去和$e^x$毫不相干。可它记着$e^x$的全部切线，所以变得回来。

### 例 2　两个变量

${f(x,y)=\frac{x^2}2+2y^2+x}$。求它的:term[勒让德变换]{id="math.vector-calculus.legendre-transform"}$f^*(p,q)$，并验证${\pdv{f^*}p=x}$、${\pdv{f^*}q=y}$。

**为什么想到这么做**：先由${p=f_x}$、${q=f_y}$解出两个自变量，再代入${f^*=px+qy-f}$。

**推导**：${p=f_x=x+1}$，${q=f_y=4y}$。解得${x=p-1}$，${y=\frac q4}$。代入得

$$
\begin{aligned}
f^*(p,q)&=p(p-1)+\frac{q^2}4-\Bigl(\frac{(p-1)^2}2+\frac{q^2}8+(p-1)\Bigr)\\
&=\frac{(p-1)^2}2+\frac{q^2}8 .
\end{aligned}
$$

于是${\pdv{f^*}p=p-1=x}$，${\pdv{f^*}q=\frac q4=y}$。

$f$里的一次项，让新函数的最低点从${p=0}$移到了${p=1}$。原来的函数在$y$方向弯得厉害，新函数在$q$方向反而平缓。

## 常见误区

- 「$f^*(p)$就是把$p$代进$f$。」它是$px-f(x)$，而且$x$要换成$x(p)$。${f=\frac{x^2}2}$时碰巧${f^*(p)=\frac{p^2}2}$，例 1 的$e^x$就不是这样。
- 「:term[勒让德变换]{id="math.vector-calculus.legendre-transform"}就是求$f'$的反函数。」那个反函数$x(p)$是$f^*$的导数，不是$f^*$本身。
- 「任何函数都能照这个定义做勒让德变换。」要能由${p=f'(x)}$唯一解出$x$。一次函数做不了，有的地方向上弯、有的地方向下弯的函数也做不了。后一种还有没有别的办法，见第 8 题。
- 「$f$和$f+C$的变换一样，常数项的信息丢了。」${(f+C)^*=f^*-C}$，常数项变成了截距的平移，并没有丢。
