---
id: math.complex-analysis.residue-theorem
title: |
  留数定理
goal: |
  会计算极点处的留数，并用留数定理计算闭曲线上的积分。
prerequisites: [math.complex-analysis.singularities]
minutes: 38
summary: |
  $f$在$C$上全纯、$C$里面只有有限个奇点时，$\oint_Cf\,\dd z$是$2\pi i$乘各点留数之和。
status: reviewed
---

## 这一节要回答的问题

在原点附近，$e^{1/z}$乱得没有规律。随便指定一个数，不管离原点多近，都有$z$使$e^{1/z}$和它要多接近就多接近（见[孤立奇点的分类](lesson:math.complex-analysis.singularities#thm-casorati)）。可是沿单位圆周逆时针走一圈，它的积分正好是$2\pi i$，和$\frac1z$的一样。为什么？

再看两道旧题。[柯西积分公式](lesson:math.complex-analysis.cauchy-integral-formula)一节第 3 题沿圆周积分$\frac{e^z}{z(z-1)}$，先要把分式拆成两项。[高阶导数与莫雷拉定理](lesson:math.complex-analysis.higher-derivatives)一节第 3 题把分母里的$z$换成$z^2$，就要拆成三项。

闭曲线里面的:term[孤立奇点]{id="math.complex-analysis.isolated-singularity"}（isolated singularity）一多、:term[极点]{id="math.complex-analysis.pole"}（pole）的阶一高，这样拆就越来越麻烦。能不能不拆，每个孤立奇点各算出一个数，加起来就得到积分？

## 讲解

### 留数

先算开头那个积分。在去掉原点的平面上，处处有

$$
e^{1/z}=1+z^{-1}+\frac{z^{-2}}{2!}+\frac{z^{-3}}{3!}+\cdots .
$$

它就是$e^{1/z}$在$0$处的:term[洛朗级数]{id="math.complex-analysis.laurent-series"}（Laurent series）。由[收敛的定理](lesson:math.complex-analysis.laurent-series#thm-laurent-convergence)，它可以沿单位圆周逐项积分。

由[一个最重要的例子](lesson:math.complex-analysis.contour-integrals#thm-power-integral)，$z$的整数次幂里，只有$z^{-1}$绕一圈的积分不是$0$。所以

$$
\oint_{|z|=1}e^{1/z}\,\dd z=2\pi i .
$$

整个积分只由$z^{-1}$的系数决定。$0$是:term[本性奇点]{id="math.complex-analysis.essential-singularity"}（essential singularity），也不碍事。

::anchor{id="def-residue"}
设$f$在:term[去心圆盘]{id="math.complex-analysis.punctured-disc"}（punctured disc）${0<|z-a|<R}$上:term[全纯]{id="math.complex-analysis.holomorphic-function"}（holomorphic），它在这个去心圆盘里的洛朗级数是$\sum_{n=-\infty}^{\infty}a_n(z-a)^n$。系数$a_{-1}$叫作$f$在$a$处的:term[留数]{id="math.complex-analysis.residue"}（residue），记作$\Res_{z=a}f(z)$。由[洛朗展开](lesson:math.complex-analysis.laurent-series#thm-laurent)的系数公式，${\Res_{z=a}f(z)=\frac1{2\pi i}\oint_{C_r}f(z)\,\dd z}$，这里$C_r$是逆时针的圆周${|z-a|=r}$，${0<r<R}$。

读法：在洛朗级数里，只看$(z-a)^{-1}$前面的那个数。绕着$a$逆时针走一小圈，积分就是$2\pi i$乘这个数。

为什么这样定义：沿绕着$a$的小圆周逐项积分，只有$(z-a)^{-1}$这一项「留」下了值，「留数」的名字由此而来。系数公式里的$r$可以任意小，所以留数只由$a$附近的$f$决定。

边界情况：

- $a$是:term[可去奇点]{id="math.complex-analysis.removable-singularity"}（removable singularity）时，:term[主部]{id="math.complex-analysis.principal-part"}（principal part）是$0$，留数也是$0$。
- 反过来不成立。$\frac1{z^2}$以原点为:term[二阶极点]{id="math.complex-analysis.pole"}，没有$z^{-1}$项，留数却是$0$。它绕原点一圈的积分是$0$，见[柯西积分定理](lesson:math.complex-analysis.cauchy-theorem)一节第 5 题（3）。

### 留数定理

::anchor{id="thm-residue"}
**定理（:term[留数定理]{id="math.complex-analysis.residue-theorem"}，residue theorem）**　设$C$是分段光滑（piecewise smooth）的简单闭曲线（simple closed curve），取逆时针方向，$z_1,\dots,z_n$是$C$围成的部分里面互不相同的点，$f$在一个包含$C$和它围成的部分的:term[开集]{id="math.complex-analysis.open-set"}（open set）上除$z_1,\dots,z_n$外处处:term[全纯]{id="math.complex-analysis.holomorphic-function"}。则${\oint_Cf(z)\,\dd z=2\pi i\sum_{k=1}^n\Res_{z=z_k}f(z)}$。

读法：把闭曲线里面每个:term[孤立奇点]{id="math.complex-analysis.isolated-singularity"}的:term[留数]{id="math.complex-analysis.residue"}加起来，再乘$2\pi i$，就是绕一圈的积分。外面的点不算。

:::proof
**证明**：先把$f$在各个$z_k$处的毛病减掉。$f$在每个$z_k$的某个:term[去心圆盘]{id="math.complex-analysis.punctured-disc"}上全纯，把它在那里的:term[主部]{id="math.complex-analysis.principal-part"}记作$h_k$。由[主部](lesson:math.complex-analysis.laurent-series#def-principal-part)那里的说明：

- $h_k$在去掉$z_k$的整个平面上全纯。
- $f-h_k$在$z_k$处补上值以后，在$z_k$附近全纯。

令${g=f-h_1-\dots-h_n}$。它等于$f-h_k$，再减去别的点处的主部。这些主部在$z_k$附近都全纯。所以在每个$z_k$处都补上值以后，$g$在整个开集上全纯。

由:term[柯西积分定理]{id="math.complex-analysis.cauchy-theorem"}（Cauchy's integral theorem），${\oint_Cg\,\dd z=0}$。定理要的$g'$连续，由[导数自动连续](lesson:math.complex-analysis.higher-derivatives#thm-derivative-continuous)保证。所以

$$
\oint_Cf\,\dd z=\sum_{k=1}^n\oint_Ch_k\,\dd z .
$$

再算每个$\oint_Ch_k\,\dd z$。$C$不经过$z_k$，所以$|z(t)-z_k|$在参数区间上连续、处处为正。由最值定理（extreme value theorem），它有正的最小值$\delta$。于是取$\rho$足够大，$C$就落在${\delta\le|z-z_k|\le\rho}$里。

$h_k$是只有负次幂的:term[洛朗级数]{id="math.complex-analysis.laurent-series"}，在${0<|z-z_k|<+\infty}$里处处收敛。由[收敛的定理](lesson:math.complex-analysis.laurent-series#thm-laurent-convergence)，它可以沿$C$逐项积分。各项的积分是：

- $-1$次幂：${\oint_C\frac{\dd z}{z-z_k}=2\pi i}$，见[变形积分路径](lesson:math.complex-analysis.cauchy-theorem#thm-deformation)后面的说明。
- $-j$次幂（${j\ge2}$）有:term[原函数]{id="math.complex-analysis.antiderivative"}（antiderivative）$\frac{(z-z_k)^{1-j}}{1-j}$。这在去掉$z_k$的平面上处处成立，所以[沿闭曲线的积分是$0$](lesson:math.complex-analysis.cauchy-theorem#thm-antiderivative-integral)。

所以$\oint_Ch_k\,\dd z$是$2\pi i$乘主部里$(z-z_k)^{-1}$的系数。这个系数正是$f$在$z_k$处的留数。对$k$相加，就是要证的式子。
:::

为什么有用：它回答了开头的最后一问。分式不用拆，每个孤立奇点各算一个数就行。在:term[极点]{id="math.complex-analysis.pole"}处，这个数还有现成的公式，见下面一段。

证明里为什么要先减去主部：[变形积分路径](lesson:math.complex-analysis.cauchy-theorem#thm-deformation)的定理只换一条内圈，奇点不止一个时套不上。也可以不减，对$C$和绕各奇点的小圆周之间的部分用格林公式（Green's theorem）。

边界情况：

- 奇点落在$C$上时，定理不管。这时积分一般不存在，比如$\oint_{|z|=1}\frac{\dd z}{z-1}$。
- $C$自己相交时，定理也不管，见第 8 题。

### 极点处的留数

在:term[极点]{id="math.complex-analysis.pole"}处，不用写出整个:term[洛朗级数]{id="math.complex-analysis.laurent-series"}，下面的公式就能算出:term[留数]{id="math.complex-analysis.residue"}。

::anchor{id="thm-residue-poles"}
**定理**　设$f$在:term[去心圆盘]{id="math.complex-analysis.punctured-disc"}${0<|z-a|<R}$上:term[全纯]{id="math.complex-analysis.holomorphic-function"}。（1）设$m$是正整数，$(z-a)^mf(z)$在$a$处补上一个值以后在${|z-a|<R}$上全纯，补好的函数记作$g(z)$，则${\Res_{z=a}f(z)=\frac{g^{(m-1)}(a)}{(m-1)!}}$，特别地，${m=1}$时${\Res_{z=a}f(z)=\lim_{z\to a}(z-a)f(z)}$。$a$是$f$的$m$阶极点（pole of order m）时，条件成立，见[极点的阶的定理](lesson:math.complex-analysis.singularities#thm-pole-order)。（2）设${f=\frac pq}$，$p$、$q$在${|z-a|<R}$上全纯，$a$是$q$的:term[单零点]{id="math.complex-analysis.order-of-zero"}（simple zero），$q$在去心圆盘里不为$0$，则${\Res_{z=a}f(z)=\frac{p(a)}{q'(a)}}$。

读法：

- 一阶极点（simple pole）：乘上$z-a$，再取极限。
- $m$阶极点：乘上$(z-a)^m$，少求一次导，即求$m-1$次。再除以$(m-1)!$。
- 分母是单零点的分式：分子的值，除以分母的导数。

:::proof
**证明**：（1）$g$在${|z-a|<R}$上全纯。由[泰勒展开的定理](lesson:math.complex-analysis.power-series#thm-taylor)，它等于自己的泰勒级数（Taylor series）

$$
g(z)=\sum_{k\ge0}\frac{g^{(k)}(a)}{k!}(z-a)^k .
$$

在去心圆盘里除以$(z-a)^m$，得到的就是$f$的洛朗级数，因为展开是唯一的。$(z-a)^{-1}$这一项来自${k=m-1}$，系数正是要证的式子。

${m=1}$时，留数是$g(a)$。$g$在$a$处连续，所以${g(a)=\lim_{z\to a}g(z)=\lim_{z\to a}(z-a)f(z)}$。

（2）由[零点的阶](lesson:math.complex-analysis.identity-theorem#def-zero-order)，${q(z)=(z-a)q_1(z)}$。这里$q_1$在${|z-a|<R}$上全纯，${q_1(a)=q'(a)\ne0}$。$q$在去心圆盘里没有零点，所以$q_1$在整个${|z-a|<R}$上都没有零点。

于是在去心圆盘里${(z-a)f(z)=\frac{p(z)}{q_1(z)}}$。右边在整个${|z-a|<R}$上全纯。由（1），取${m=1}$，留数是${\frac{p(a)}{q_1(a)}=\frac{p(a)}{q'(a)}}$。
:::

为什么有用：以前算过的几个积分，现在都是它的特例。

- 设$F$在${|z-a|<R}$上全纯。取${m=1}$，$\frac{F(z)}{z-a}$在圆心处的留数就是$F(a)$。所以:term[柯西积分公式]{id="math.complex-analysis.cauchy-integral-formula"}（Cauchy's integral formula）是:term[留数定理]{id="math.complex-analysis.residue-theorem"}的特例。
- [高阶导数与莫雷拉定理](lesson:math.complex-analysis.higher-derivatives)一节第 3 题的$\frac{e^z}{z^2(z-1)}$有两个极点。$1$是一阶极点，留数是$e$。$0$是二阶极点，${g(z)=\frac{e^z}{z-1}}$，留数是${g'(0)=-2}$。相加正是那里的$e-2$。
- 同一节的例 1，是${m=3}$的情形。
- [柯西积分公式](lesson:math.complex-analysis.cauchy-integral-formula)一节误区 2 的$\frac1{\zeta(\zeta-\frac12)}$有两个一阶极点。在原点处留数是$-2$，在$\frac12$处是$2$。相加是$0$，正是那里的「实际积分是$0$」。

边界情况：（1）里的$m$可以取得比极点的阶大。这时$g$照样全纯，只是${g(a)=0}$。$m$却不能取小。对$\frac1{z^2}$取${m=1}$，得到的是$\frac1z$，在原点补不上值。

::anchor{id="def-meromorphic"}
设$D$是:term[开集]{id="math.complex-analysis.open-set"}，$f$在$D$上除去一些点（也可以没有）以外处处全纯，并且这些点都是$f$的极点。这样的$f$叫作$D$上的:term[亚纯函数]{id="math.complex-analysis.meromorphic-function"}（meromorphic function）。

读法：在$D$里，亚纯函数的毛病只有极点这一种。

为什么这样定义：最常用的函数很多是这一类。$\frac1{\sin z}$在$\C$上亚纯。有理函数（rational function）约成最简分式以后也是。它们的留数，都能用上面的公式算。

极点也不会太多。在$D$里的有界闭区域（bounded closed region）上，亚纯函数只有有限个极点。假如有无穷多个，照[有界闭区域里只有有限个零点](lesson:math.complex-analysis.identity-theorem#thm-finite-zeros)的证明，有一列互不相同的极点收敛到$D$里一点$z^*$。可$z^*$不管是不是极点，都有一个去心圆盘，$f$在里面处处全纯，矛盾。

所以只要$C$和它围成的部分都在$D$里、$C$上没有极点，就能用留数定理。

边界情况：

- $e^{1/z}$在$\C$上不是亚纯函数，$0$是它的:term[本性奇点]{id="math.complex-analysis.essential-singularity"}。
- $\frac1{\sin(\pi/z)}$在去掉原点的平面上亚纯，在$\C$上却不是。它的极点挤向$0$，$0$不是:term[孤立奇点]{id="math.complex-analysis.isolated-singularity"}。

## 几何图像

![蓝色的不规则简单闭曲线 C，带逆时针方向的箭头。C 围成的部分里有三个圆点 z₁、z₂、z₃，各被一个绿色小圆周围着，小圆周也都带逆时针方向的箭头；C 和三个小圆周之间涂成浅蓝色。C 外面还有一个圆点 w。](residues.svg)

蓝色的简单闭曲线$C$和三个绿色小圆周，都取逆时针方向。$f$在浅蓝色的部分和这些曲线上:term[全纯]{id="math.complex-analysis.holomorphic-function"}。三个圆点$z_1$、$z_2$、$z_3$是它在蓝色曲线里面的:term[孤立奇点]{id="math.complex-analysis.isolated-singularity"}。

沿每个小圆周的积分，是$2\pi i$乘那一点的:term[留数]{id="math.complex-analysis.residue"}。:term[留数定理]{id="math.complex-analysis.residue-theorem"}说，沿$C$的积分正是这三个积分之和。$C$外面的$w$不管是什么样的点，都不影响沿$C$的积分。

## 例题

### 例 1　$\frac1{\sin z}$沿圆周$|z|=4$的积分

求$\oint_{|z|=4}\frac{\dd z}{\sin z}$，圆周取逆时针方向。

**为什么想到这么做**：$\frac1{\sin z}$只在$\sin z$的零点处不:term[全纯]{id="math.complex-analysis.holomorphic-function"}。这些零点只有$k\pi$，$k$是整数，见[复变函数与映射](lesson:math.complex-analysis.complex-functions#thm-sin-modulus)一节。圆里只有有限个。它们都是:term[单零点]{id="math.complex-analysis.order-of-zero"}，用$\frac{p(a)}{q'(a)}$算:term[留数]{id="math.complex-analysis.residue"}最省事。

**推导**：半径$4$在$\pi$和$2\pi$之间。所以圆里只有$0$、$\pi$、$-\pi$三个零点，圆周上没有。${(\sin z)'=\cos z}$在$k\pi$处是$(-1)^k$，不为零，所以它们都是单零点。三点的留数依次是

$$
\frac1{\cos0}=1,\qquad\frac1{\cos\pi}=-1,\qquad\frac1{\cos(-\pi)}=-1 .
$$

由:term[留数定理]{id="math.complex-analysis.residue-theorem"}，

$$
\oint_{|z|=4}\frac{\dd z}{\sin z}=2\pi i(1-1-1)=-2\pi i.
$$

让圆周从小往大长。半径不到$\pi$时，圈住的只有$0$，积分是$2\pi i$。半径一越过$\pi$，就多圈进两个$-1$，积分跳成$-2\pi i$。半径变化的一路上，只要圆周没有碰到零点，积分就不变。

### 例 2　三阶极点的留数

求$\oint_{|z|=1}\frac{\dd z}{z^2\sin z}$，圆周取逆时针方向。

**为什么想到这么做**：单位圆里$\sin z$只有零点$0$，它是:term[单零点]{id="math.complex-analysis.order-of-zero"}。所以$0$是分母$z^2\sin z$的三阶零点，是被积函数（integrand）的:term[三阶极点]{id="math.complex-analysis.pole"}，见[极点的阶的定理](lesson:math.complex-analysis.singularities#thm-pole-order)。

用极点处留数的定理的（1），取${m=3}$，要算${g(z)=\frac z{\sin z}}$的二阶导数。直接求导再取极限很繁。写成${g=\frac1s}$，${s(z)=\frac{\sin z}z}$在$0$处的各阶导数可以从级数读出来。

**推导**：补上${s(0)=1}$以后，

$$
s(z)=1-\frac{z^2}{3!}+\frac{z^4}{5!}-\cdots
$$

是:term[整函数]{id="math.complex-analysis.entire-function"}（entire function）。由级数的系数，${s(0)=1}$，${s'(0)=0}$，${s''(0)=-\frac13}$。${g=\frac1s}$在$0$附近:term[全纯]{id="math.complex-analysis.holomorphic-function"}，

$$
g'=-\frac{s'}{s^2},\qquad g''=\frac{2s'^2-ss''}{s^3}.
$$

代入得${g''(0)=\frac13}$，所以:term[留数]{id="math.complex-analysis.residue"}是${\frac{g''(0)}{2!}=\frac16}$，

$$
\oint_{|z|=1}\frac{\dd z}{z^2\sin z}=2\pi i\cdot\frac16=\frac{\pi i}3.
$$

极点虽然是三阶的，最厉害的那一项$z^{-3}$对积分没有贡献。留下来的只有$z^{-1}$前面那个不起眼的$\frac16$。

## 常见误区

- 「:term[留数]{id="math.complex-analysis.residue"}是$0$的点，是:term[可去奇点]{id="math.complex-analysis.removable-singularity"}。」:term[极点]{id="math.complex-analysis.pole"}处的留数也可以是$0$。$\frac1{z^2}$在$0$处是二阶极点，:term[洛朗级数]{id="math.complex-analysis.laurent-series"}里没有$z^{-1}$项。所以闭曲线围着极点，积分也可能是$0$。
- 「$m$阶极点处的留数是$\frac{g^{(m)}(a)}{m!}$。」差了一阶。留数是$g$的泰勒级数里$(z-a)^{m-1}$的系数，所以是$\frac{g^{(m-1)}(a)}{(m-1)!}$。拿一阶极点核对：那里的留数是$g(a)$，不是$g'(a)$。
- 「:term[留数定理]{id="math.complex-analysis.residue-theorem"}只管极点。」它要求$f$在$C$上:term[全纯]{id="math.complex-analysis.holomorphic-function"}，在$C$里面除有限个:term[孤立奇点]{id="math.complex-analysis.isolated-singularity"}外也全纯，不管奇点是哪一类。讲解开头的$\oint_{|z|=1}e^{1/z}\,\dd z$，奇点就是:term[本性奇点]{id="math.complex-analysis.essential-singularity"}。只是在本性奇点处，没有上面那样的公式，留数要从洛朗级数里找。
