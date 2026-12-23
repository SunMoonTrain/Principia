---
id: math.calculus-of-variations.isoperimetric-problems
title: |
  等周问题
goal: |
  会用拉格朗日乘子处理带积分约束的变分问题，例如周长固定时围成面积最大的曲线。
prerequisites: [math.calculus-of-variations.euler-lagrange, math.vector-calculus.lagrange-multipliers]
minutes: 28
summary: |
  局部极值满足$F-\lambda G$的方程，除非它是约束积分自身的极值曲线。
status: reviewed
---

## 这一节要回答的问题

传说迦太基的女王狄多（Dido）得到许可，可以占有「一张牛皮能圈住的土地」。她把牛皮切成细条，连成长绳，靠着海岸圈出了一大块地。绳子的长度一定，怎样围出的面积最大？

这类问题除了要让:term[泛函]{id="math.calculus-of-variations.functional"}（functional）取极值，还多了一个积分形式的约束（constraint）：绳长必须等于给定的值。这个约束该怎样处理？

## 讲解

### 等周问题

把海岸取作$x$轴，绳子从$(-a,0)$拉到$(a,0)$。它的形状写成${y=y(x)\ge0}$，围出的面积和绳长是

$$
A[y]=\int_{-a}^{a}y\,\dd x ,\qquad L[y]=\int_{-a}^{a}\sqrt{1+y'^2}\,\dd x .
$$

绳长给定为$\ell$，${\ell>2a}$。要在${L[y]=\ell}$的前提下让$A[y]$最大。

::anchor{id="def-isoperimetric-problem"}
在:term[容许函数]{id="math.calculus-of-variations.admissible-function"}（admissible function）中求$J[y]=\int_a^bF(x,y,y')\,\dd x$的极值，同时要求另一个:term[泛函]{id="math.calculus-of-variations.functional"}$K[y]=\int_a^bG(x,y,y')\,\dd x$等于给定的值$\ell$，这样的:term[变分问题]{id="math.calculus-of-variations.variational-problem"}（variational problem）叫作:term[等周问题]{id="math.calculus-of-variations.isoperimetric-problem"}（isoperimetric problem），${K[y]=\ell}$叫作积分约束（integral constraint）。

读法：每条曲线都有两笔总账。一笔必须等于给定的数，再让另一笔尽量大，或者尽量小。

为什么这样定义：名字来自「在周长相等的曲线中比较面积」。只要约束本身是一个积分，处理的办法都一样，所以统称等周问题。

积分约束管的是整条曲线的总量，不是每一点。「曲线必须落在一张曲面上」那种约束是逐点的。它的处理办法不同，见[约束在曲面上的变分问题](lesson:math.calculus-of-variations.holonomic-constraints)。

边界情况：设约束是绳长，$\ell$又恰好等于两端点间的距离。这时满足约束的容许函数只有直线段一条。没有别的曲线可比，「求极值」就没有内容了，下面的乘子法则（multiplier rule）也不适用。

### 乘子法则

::anchor{id="thm-multiplier-rule"}
**定理（乘子法则，multiplier rule）**　设$F$、$G$有连续的二阶偏导数（partial derivative），$y$有连续的二阶导数（second derivative）。设$y$是:term[等周问题]{id="math.calculus-of-variations.isoperimetric-problem"}的局部极值，并且$y$不是$K$的:term[极值曲线]{id="math.calculus-of-variations.extremal"}（extremal）。那么有常数$\lambda$，使$y$满足${H=F-\lambda G}$的:term[欧拉-拉格朗日方程]{id="math.calculus-of-variations.euler-lagrange-equation"}（Euler–Lagrange equation）${H_y-\dv{}{x}H_{y'}=0}$。

读法：从$F$里减去$\lambda$份$G$，就可以当作没有约束那样列方程。代价是多一个未知的常数$\lambda$，最后由约束定出。

:::proof
**证明思路**：只沿一个方向${y+\varepsilon\eta}$变动，一般会破坏约束。所以取两个在两端为零的函数$\eta_1$、$\eta_2$，用两个方向：

$$
\begin{aligned}
\varphi(\varepsilon_1,\varepsilon_2)&=J[y+\varepsilon_1\eta_1+\varepsilon_2\eta_2] ,\\
\psi(\varepsilon_1,\varepsilon_2)&=K[y+\varepsilon_1\eta_1+\varepsilon_2\eta_2]-\ell .
\end{aligned}
$$

问题就变成：在曲线${\psi=0}$上，$\varphi$在原点取局部极值。

$y$不是$K$的极值曲线，所以$K$沿某个方向的:term[第一变分]{id="math.calculus-of-variations.first-variation"}（first variation）不为零。把这个方向取作$\eta_2$，原点处就有${\frac{\partial\psi}{\partial\varepsilon_2}=\delta K[y;\eta_2]\ne0}$。由拉格朗日乘数法（Lagrange multiplier method），原点处两个梯度（gradient）平行：

$$
\delta J[y;\eta_i]=\lambda\,\delta K[y;\eta_i] ,\qquad i=1,2 .
$$

${i=2}$的式子定出${\lambda=\frac{\delta J[y;\eta_2]}{\delta K[y;\eta_2]}}$，它和$\eta_1$无关。${i=1}$的式子于是说：对每个$\eta_1$，都有${\delta(J-\lambda K)[y;\eta_1]=0}$。

再由:term[变分法基本引理]{id="math.calculus-of-variations.fundamental-lemma"}（fundamental lemma of the calculus of variations），得到$H$的方程。完整的证明见第 5 题。
:::

解出来的通解一般含两个常数，再加上$\lambda$，共三个未知数。两个端点条件和约束${K[y]=\ell}$，正好也是三个条件。

有几个积分约束，就引入几个乘子：${H=F-\sum_i\lambda_iG_i}$。这时的条件是，各个约束在$y$处的第一变分线性无关：没有哪一个是其余几个的线性组合。只有一个约束时，这就是「$y$不是$K$的极值曲线」。

### 狄多问题的解

${\ell>2a}$时满足约束的曲线不是直线，而长度的:term[极值曲线]{id="math.calculus-of-variations.extremal"}只有直线，所以乘子法则适用。这里${H=y-\lambda\sqrt{1+y'^2}}$，方程是

$$
1+\dv{}{x}\frac{\lambda y'}{\sqrt{1+y'^2}}=0 .
$$

积分一次，$c$是常数：

$$
\frac{\lambda y'}{\sqrt{1+y'^2}}=-(x-c) .
$$

曲线在$x$轴上方，两端落在$x$轴上，斜率得从正变到负，所以${\lambda>0}$。两边平方解出$y'$，再照上式定符号：

$$
y'=-\frac{x-c}{\sqrt{\lambda^2-(x-c)^2}} .
$$

右边正是$\sqrt{\lambda^2-(x-c)^2}$的导数，所以${y=\sqrt{\lambda^2-(x-c)^2}+d}$，$d$是常数。也就是${(x-c)^2+(y-d)^2=\lambda^2}$：极值曲线是半径为$\lambda$的圆弧。

两端一样高，所以${c=0}$，圆心在$(0,d)$。设圆弧的圆心角是$2\alpha$，则${\sin\alpha=\frac a\lambda}$，弧长（arc length）${\ell=2\lambda\alpha}$。$\lambda$由这两个式子定出。

乘子法则只挑出候选者。绳子不到半圆那么长（${\ell<\pi a}$）时，可以直接证明这条圆弧的面积确实最大。

:::proof
**证明**：任取两个数$p$、$q$。因为两边相差$(p-q)^2$，所以${(1+pq)^2\le(1+p^2)(1+q^2)}$。两边开方，再除以$\sqrt{1+p^2}$，得

$$
\sqrt{1+q^2}\ge\frac{1+pq}{\sqrt{1+p^2}}=\sqrt{1+p^2}+\frac{p\,(q-p)}{\sqrt{1+p^2}} .
$$

设$y$是那条圆弧，$y+\eta$是另一条两端相同、长度也是$\ell$的曲线。取${p=y'}$、${q=y'+\eta'}$，在$[-a,a]$上积分。两条曲线一样长，所以

$$
0\ge\int_{-a}^{a}\frac{y'}{\sqrt{1+y'^2}}\,\eta'\,\dd x .
$$

$\eta$在两端为零。分部积分（integration by parts），再用圆弧满足的方程，右边等于$\frac1\lambda\int_{-a}^{a}\eta\,\dd x$。而${\lambda>0}$，所以${\int_{-a}^{a}\eta\,\dd x\le0}$：换成别的曲线，面积不会更大。
:::

$\ell$增大到$\pi a$时，圆弧变成半圆，它在两端是竖直的。$\ell$再大，圆弧超过半圆，不能再写成${y=y(x)}$，要改用参数曲线（parametric curve）。可以证明最好的仍是圆弧，这里不证。

所以两端取定时，女王该把绳子拉成圆弧。要是两端还能沿着海岸挪动，取在哪里最好？没有海岸、绳子首尾相接，又该围成什么形状？见第 7 题。

## 几何图像

![长度相同的三条曲线围成的面积](equal-length.svg)

三条曲线都从$(-1,0)$连到$(1,0)$，长度都是${\ell=\frac{4\pi}{3\sqrt3}\approx2.418}$。阴影是圆弧和$x$轴围成的区域。圆弧（例 2 的解）围出的面积最大。抛物线已经很接近，但仍小一点，折线差得多。

## 例题

### 例 1　带一个积分约束的二次问题

在${y(0)=y(1)=0}$、${\int_0^1xy\,\dd x=1}$的条件下，求${J[y]=\int_0^1y'^2\,\dd x}$的最小值。

**为什么想到这么做**：这是:term[等周问题]{id="math.calculus-of-variations.isoperimetric-problem"}，${F=p^2}$，${G=xy}$。用乘子法则写出${H=p^2-\lambda xy}$的方程，解出含$\lambda$的函数族，再用约束定出$\lambda$。$J$是二次的，最小性可以直接展开验证。

**推导**：${H_y=-\lambda x}$，${H_{y'}=2y'}$。方程是${-\lambda x-2y''=0}$，即${y''=-\frac{\lambda}{2}x}$。积分两次，用上${y(0)=y(1)=0}$，得${y=\frac{\lambda}{12}(x-x^3)}$。

代进约束：

$$
\int_0^1x\cdot\frac{\lambda}{12}(x-x^3)\,\dd x=\frac{\lambda}{12}\cdot\frac{2}{15}=\frac{\lambda}{90}=1 .
$$

所以${\lambda=90}$，${y=\frac{15}{2}(x-x^3)}$，

$$
J=\int_0^1\frac{225}{4}(1-3x^2)^2\,\dd x=45 .
$$

最小性：设$y+\eta$也满足条件，则${\eta(0)=\eta(1)=0}$，${\int_0^1x\eta\,\dd x=0}$。展开得

$$
J[y+\eta]=J[y]+2\int_0^1y'\eta'\,\dd x+\int_0^1\eta'^2\,\dd x .
$$

中间一项分部积分，等于${-2\int_0^1y''\eta\,\dd x=\lambda\int_0^1x\eta\,\dd x=0}$。所以${J[y+\eta]\ge J[y]=45}$。约束保证了交叉项消失，这正是乘子在起作用。

这个结果的样子也合理。约束里的$xy$给靠右的部分更大的权重，在右边鼓起来更划算。所以曲线的最高点偏右，在${x=\frac1{\sqrt3}\approx0.58}$处。

### 例 2　狄多问题的一个具体情形

绳子长${\ell=\frac{4\pi}{3\sqrt3}}$，两端在$(\pm1,0)$。求它和$x$轴围成的最大面积。

**为什么想到这么做**：讲解已经得出，绳子不到半圆那么长时，最优的曲线是过$(\pm1,0)$的圆弧。这里${\ell\approx2.418}$，小于$\pi$。由弦长$2$和弧长$\ell$定出半径和圆心角，面积就是扇形减去三角形。

**推导**：设圆心角为$2\alpha$、半径为$\lambda$。由弦长得${\lambda\sin\alpha=1}$，由弧长得${2\lambda\alpha=\ell}$。试${\alpha=\frac\pi3}$：${\lambda=\frac{2}{\sqrt3}}$，${2\lambda\alpha=\frac{4\pi}{3\sqrt3}}$，正好。而$\frac{\alpha}{\sin\alpha}$在$(0,\frac\pi2]$上递增，所以解只有这一个。

面积是扇形减去三角形：

$$
\frac12\lambda^2\cdot2\alpha-\frac12\lambda^2\sin2\alpha=\frac43\Bigl(\frac\pi3-\frac{\sqrt3}{4}\Bigr)=\frac{4\pi}{9}-\frac{\sqrt3}{3}\approx0.819 .
$$

几何图像里同样长度的抛物线围出约$0.811$，折线只有约$0.680$。圆弧比折线多围出两成，比抛物线却只多$1\%$。在最优的曲线附近，形状差一点，面积几乎不变，所以女王不必把圆弧拉得分毫不差。

## 常见误区

- 「把约束解出来代进去就行。」积分约束没法逐点解出$y$。乘子法则把带约束的问题变成了不带约束的:term[欧拉-拉格朗日方程]{id="math.calculus-of-variations.euler-lagrange-equation"}。代价是多一个未知常数$\lambda$。
- 「乘子$\lambda$只是个辅助的未知数，解完就没用了。」它有自己的意义。狄多问题里它是圆弧的半径，一般的情形见第 8 题。
- 「乘子法则总能用。」$y$恰好是$K$的:term[极值曲线]{id="math.calculus-of-variations.extremal"}时可能失效，例如绳长正好等于两端点间的距离。
- 「:term[等周问题]{id="math.calculus-of-variations.isoperimetric-problem"}的答案总是圆弧。」那只是面积和长度这一对。例 1 的答案是三次曲线，悬挂的链条也是等周问题，它的形状见第 6 题。
