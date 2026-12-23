---
id: math.complex-analysis.real-integrals
title: |
  用留数计算实积分
goal: |
  会用留数定理计算有理函数在实轴上的积分，以及三角函数有理式在一个周期上的积分。
prerequisites: [math.complex-analysis.residue-theorem, math.calculus.trig-integrals]
minutes: 36
summary: |
  周期积分令$z=e^{i\theta}$，实轴上的积分补上上半圆周，再用留数定理。
status: reviewed
---

## 这一节要回答的问题

曲线${y=\frac1{x^2+1}}$和$x$轴之间的面积是$\pi$。给它乘上$\cos x$，曲线就上下振荡，面积要正负相抵。抵完以后剩下

$$
\int_{-\infty}^{+\infty}\frac{\cos x}{x^2+1}\,\dd x=\frac\pi e\approx1.16 .
$$

$\pi$不奇怪，$e$是从哪里来的？左边只有余弦和多项式，看不见$e$。被积函数的原函数（antiderivative）又写不成初等函数（elementary function），这是定理，这里不证。所以没法代上下限去算。

再看一个写得出原函数的积分。[三角函数的积分](lesson:math.calculus.trig-integrals)一节第 6 题求过$\int_0^{2\pi}\frac{\dd x}{2+\cos x}$，用的是万能代换（universal substitution）${t=\tan\frac x2}$。它在${x=\pi}$处从$+\infty$跳到$-\infty$。

直接换上下限，两端都是${t=0}$，会得到$0$，漏掉的正是这一跳。能不能换一个不会跳的代换？

两个问题用同一个办法回答。先把实积分变成平面上沿闭曲线（closed curve）的积分，再用:term[留数定理]{id="math.complex-analysis.residue-theorem"}（residue theorem）。

## 讲解

### 三角函数有理式的周期积分

先算第二个积分。令${z=e^{i\theta}}$，${0\le\theta\le2\pi}$。$\theta$增大时，$z$沿单位圆周逆时针走一圈。

由:term[欧拉公式]{id="math.complex-analysis.euler-formula"}（Euler's formula），${e^{\pm i\theta}=\cos\theta\pm i\sin\theta}$。所以在单位圆周上，

$$
\cos\theta=\frac{z+z^{-1}}2,\qquad\sin\theta=\frac{z-z^{-1}}{2i}.
$$

再看$\dd\theta$怎么换。由:term[复积分]{id="math.complex-analysis.contour-integral"}（contour integral）的[定义](lesson:math.complex-analysis.contour-integrals#def-contour-integral)，

$$
\oint_{|z|=1}F(z)\,\dd z=\int_0^{2\pi}F(e^{i\theta})\,ie^{i\theta}\,\dd\theta .
$$

右边多出一个因子$ie^{i\theta}$，它就是$iz$。所以让$F$先带上$\frac1{iz}$，把它约掉。取

$$
F(z)=\frac1{2+\frac12(z+z^{-1})}\cdot\frac1{iz}=\frac2{i(z^2+4z+1)},
$$

右边的被积函数（integrand）就正好是$\frac1{2+\cos\theta}$。于是

$$
\int_0^{2\pi}\frac{\dd\theta}{2+\cos\theta}=\oint_{|z|=1}\frac{2\,\dd z}{i(z^2+4z+1)}.
$$

分母的根是$-2\pm\sqrt3$，只有${z_1=-2+\sqrt3}$在单位圆里。它是分母的:term[单零点]{id="math.complex-analysis.order-of-zero"}（simple zero），所以是被积函数的:term[一阶极点]{id="math.complex-analysis.pole"}（simple pole）。由[极点处留数的定理](lesson:math.complex-analysis.residue-theorem#thm-residue-poles)，它的:term[留数]{id="math.complex-analysis.residue"}（residue）是

$$
\frac2{i(2z_1+4)}=\frac2{2\sqrt3\,i}=\frac1{\sqrt3\,i}.
$$

由:term[留数定理]{id="math.complex-analysis.residue-theorem"}，积分是${2\pi i\cdot\frac1{\sqrt3\,i}=\frac{2\pi}{\sqrt3}}$，和那道第 6 题算出的一样。

这一次什么也没有漏掉。$z$沿圆周连续地走。${\theta=\pi}$时，它只是经过$-1$，没有跳。

::anchor{id="thm-trig-period"}
**定理**　设$R(\sin\theta,\cos\theta)$是三角函数有理式（rational function of sine and cosine），对每个实数$\theta$都有定义（算的时候不出现除以$0$）。令$F(z)=\frac1{iz}R\Bigl(\frac{z-z^{-1}}{2i},\frac{z+z^{-1}}2\Bigr)$，则$F$在单位圆周上处处:term[全纯]{id="math.complex-analysis.holomorphic-function"}（holomorphic），在单位圆里只有有限个:term[孤立奇点]{id="math.complex-analysis.isolated-singularity"}（isolated singularity）$z_1,\dots,z_n$，并且$\int_0^{2\pi}R(\sin\theta,\cos\theta)\,\dd\theta=2\pi i\sum_{k=1}^n\Res_{z=z_k}F(z)$。

读法：把正弦、余弦都换成$z$的式子，再除以$iz$。单位圆里各个奇点的留数加起来，乘$2\pi i$，就是积分。

:::proof
**证明**：$F$由$z$和常数经有限次四则运算得到，是$z$的有理函数（rational function）。它的奇点只能是分母的根，只有有限个。

再看圆周上。${z=e^{i\theta}}$时，由欧拉公式，

$$
\frac{z-z^{-1}}{2i}=\sin\theta,\qquad\frac{z+z^{-1}}2=\cos\theta .
$$

所以算$F(z)$，就是照同样的步骤算$R(\sin\theta,\cos\theta)$，最后除以$iz$。哪一步都不出现除以$0$。

各个分母又都连续，在圆周上每一点的附近也不为$0$。所以$F$在单位圆周上全纯。由复积分的定义，

$$
\oint_{|z|=1}F(z)\,\dd z=\int_0^{2\pi}F(e^{i\theta})\,ie^{i\theta}\,\dd\theta=\int_0^{2\pi}R(\sin\theta,\cos\theta)\,\dd\theta.
$$

平面去掉$F$在圆外的奇点，是:term[开集]{id="math.complex-analysis.open-set"}（open set）。它包含单位圆周和圆周围成的部分。$F$在上面除$z_1,\dots,z_n$外全纯。由留数定理，左边等于$2\pi i\sum_{k=1}^n\Res_{z=z_k}F(z)$。
:::

为什么有用：连原函数都不必求，只要解代数方程、求导数。[柯西积分定理](lesson:math.complex-analysis.cauchy-theorem)一节第 6 题用过同一个代换，方向相反：那里把$\oint_{|z|=1}e^z\,\dd z$化成实积分。

边界情况：$R$在某个$\theta$处没有定义时，定理不管。比如$\frac1{1+\cos\theta}$在${\theta=\pi}$处没有定义。化出来的${F(z)=\frac2{i(z+1)^2}}$，在圆周上的$-1$处有二阶极点。被积函数在$\pi$附近无界，$\int_0^{2\pi}\frac{\dd\theta}{1+\cos\theta}$连定积分（definite integral）都不是。

### 有理函数在实轴上的积分

再看$\int_{-\infty}^{+\infty}\frac{\dd x}{x^2+1}$。用反正切函数（arctangent）算，它是${\frac\pi2+\frac\pi2=\pi}$，正好拿来检验新办法。

:term[实轴]{id="math.complex-analysis.real-axis"}（real axis）不是闭曲线，就补上一段。取${\rho>1}$，先从$-\rho$沿实轴走到$\rho$。再沿上半圆周$C_\rho$回到$-\rho$。$C_\rho$写成${z=\rho e^{it}}$，${0\le t\le\pi}$。

这条闭曲线围着$i$，不围着$-i$。$i$是$\frac1{z^2+1}$的:term[一阶极点]{id="math.complex-analysis.pole"}，:term[留数]{id="math.complex-analysis.residue"}是${\lim_{z\to i}\frac{z-i}{z^2+1}=\frac1{2i}}$。沿实轴那一段取${z=x}$，就是普通的定积分。由:term[留数定理]{id="math.complex-analysis.residue-theorem"}，

$$
\int_{-\rho}^{\rho}\frac{\dd x}{x^2+1}+\int_{C_\rho}\frac{\dd z}{z^2+1}=2\pi i\cdot\frac1{2i}=\pi.
$$

第二个积分不用算出来，只要估计它有多大。在$C_\rho$上，由:term[三角不等式]{id="math.complex-analysis.triangle-inequality"}（triangle inequality），${|z^2+1|\ge|z|^2-1=\rho^2-1}$。

$C_\rho$长$\pi\rho$。由 :term[ML 不等式]{id="math.complex-analysis.ml-inequality"}（ML inequality），它的:term[模]{id="math.complex-analysis.modulus"}（modulus）不超过$\frac{\pi\rho}{\rho^2-1}$。${\rho\to+\infty}$时这个界趋于$0$，和[复积分](lesson:math.complex-analysis.contour-integrals)一节例 2 是同一种估计。

所以${\int_{-\rho}^{\rho}\frac{\dd x}{x^2+1}\to\pi}$，和反正切算出的一样。

::anchor{id="def-contour"}
为了用留数定理算积分而选取的分段光滑（piecewise smooth）的简单闭曲线（simple closed curve），叫作:term[围道]{id="math.complex-analysis.contour"}（contour）。上面由线段$[-\rho,\rho]$和上半圆周$C_\rho$拼成的就是一个围道。

读法：要算的积分只占围道的一段，其余各段是为了把曲线合上才补的。

为什么这样定义：留数定理只管简单闭曲线。补上去的各段也不能随便选，要让上面的积分好处理。最常见的是像$C_\rho$这样，能估计出积分趋于什么。

边界情况：「8」字形的闭曲线不是围道，因为它自己相交。那时留数要乘上绕的圈数，见[留数定理](lesson:math.complex-analysis.residue-theorem)一节第 8 题。

::anchor{id="thm-rational-real"}
**定理**　设$P$、$Q$是实系数多项式，$Q$的次数至少比$P$的次数高$2$，$Q$没有实根。则$\int_{-\infty}^{+\infty}\frac{P(x)}{Q(x)}\,\dd x$绝对收敛（absolutely convergent），并且等于$2\pi i\sum_{k=1}^n\Res_{z=z_k}\frac{P(z)}{Q(z)}$，其中$z_1,\dots,z_n$是$Q$在上半平面（upper half-plane）$\Im z>0$里互不相同的全部根。

读法：找出分母在上半平面的根，把那里的留数加起来，乘$2\pi i$。下半平面的根不用管。

:::proof
**证明**：先估计$|z|$很大时的$\frac{P(z)}{Q(z)}$。设${Q(z)=b_qz^q+\dots+b_1z+b_0}$，${b_q\ne0}$。记${B=|b_0|+\dots+|b_{q-1}|}$，$A$是$P$的各系数的模之和。取

$$
\rho_0=\max\Bigl\{1,\frac{2B}{|b_q|}\Bigr\}.
$$

设${|z|\ge\rho_0}$。这时${|z|\ge1}$，并且${B\le\frac{|b_q|}2|z|}$，所以

$$
|Q(z)-b_qz^q|\le B|z|^{q-1}\le\frac{|b_q|}2|z|^q .
$$

由三角不等式，${|Q(z)|\ge\frac{|b_q|}2|z|^q}$。$P$的次数不超过$q-2$，所以${|P(z)|\le A|z|^{q-2}}$。两式相除，

$$
\Bigl|\frac{P(z)}{Q(z)}\Bigr|\le\frac K{|z|^2}\qquad\Bigl(|z|\ge\rho_0,\ K=\frac{2A}{|b_q|}\Bigr).
$$

收敛：${x\ge\rho_0}$时${\bigl|\frac{P(x)}{Q(x)}\bigr|\le\frac K{x^2}}$。由[比较判别法](lesson:math.calculus.improper-integrals#thm-improper-comparison)（comparison test），$\int_{\rho_0}^{+\infty}\bigl|\frac{P(x)}{Q(x)}\bigr|\,\dd x$收敛。把$x$换成$-x$，$\int_{-\infty}^{-\rho_0}$同理。

$Q$没有实根，$\frac PQ$在$[-\rho_0,\rho_0]$上连续。所以这个反常积分（improper integral）绝对收敛，因而收敛。

求值：由上面的估计，$Q$的根都满足${|z|<\rho_0}$。取${\rho>\rho_0}$，用线段$[-\rho,\rho]$和$C_\rho$拼成的围道。它围着$z_1,\dots,z_n$，$Q$在下半平面的根都在外面，围道上没有根。由留数定理，

$$
\int_{-\rho}^{\rho}\frac{P(x)}{Q(x)}\,\dd x+\int_{C_\rho}\frac{P(z)}{Q(z)}\,\dd z=2\pi i\sum_{k=1}^n\Res_{z=z_k}\frac{P(z)}{Q(z)}.
$$

由 ML 不等式，第二个积分的模不超过${\frac K{\rho^2}\cdot\pi\rho=\frac{\pi K}\rho}$，${\rho\to+\infty}$时趋于$0$。

第一个积分拆成$\int_{-\rho}^0$和$\int_0^\rho$。前面已经证明积分收敛，所以两项各自趋于$\int_{-\infty}^0$和$\int_0^{+\infty}$。第一个积分于是趋于$\int_{-\infty}^{+\infty}\frac{P(x)}{Q(x)}\,\dd x$，它就等于右边。
:::

为什么要先证收敛：围道直接给出的，只是对称的极限$\lim_{\rho\to+\infty}\int_{-\rho}^{\rho}$。[无穷区间上的反常积分](lesson:math.calculus.improper-integrals#def-improper-both-ends)要求两端各自收敛，要求更高。比如$\frac x{1+x^2}$，它在对称的区间上积分总是$0$。可它在整条实轴上的积分发散，见那一节的常见误区。

边界情况：定理的条件不满足时，分几种情形。

- 分母只比分子高一次：ML 不等式给的界不再趋于$0$，上面的证明走不通。大半圆上的积分这时究竟怎样，见第 8 题。
- 分母只高一次，却带着$e^{ix}$这样的因子：可以换更细的估计，见[若尔当引理与傅里叶型积分](lesson:math.complex-analysis.jordan-lemma)。
- $Q$有实根：围道正好穿过那里，见[柯西主值与实轴上的极点](lesson:math.complex-analysis.cauchy-principal-value)。

## 几何图像

![两栏图。左边：浅蓝色的单位圆盘，边界是蓝色的单位圆周，带逆时针方向的箭头；圆周上的一点 z 和圆心连成线段，它和实轴的夹角标着 θ。实轴上有两个圆点：−2+√3 在圆里，−2−√3 在圆外。右边：实轴上从 −ρ 到 ρ 的线段和上半圆周 Cρ 拼成的蓝色闭曲线，线段上的箭头向右，圆弧顶上的箭头向左，围成的半圆盘涂成浅蓝色；圆点 i 在里面，圆点 −i 在实轴下方、在外面。](contours.svg)

左图是三角函数有理式的情形。${z=e^{i\theta}}$沿单位圆周逆时针连续地转一圈。两个圆点是讲解开头那个积分化出来的:term[一阶极点]{id="math.complex-analysis.pole"}$-2\pm\sqrt3$，只有圆里的那个参与计算。

右图是有理函数在:term[实轴]{id="math.complex-analysis.real-axis"}上的积分用的:term[围道]{id="math.complex-analysis.contour"}，两个圆点是$\frac1{z^2+1}$的极点$\pm i$。$\rho$足够大时，上半平面的极点都在里面，下半平面的都在外面。分母比分子至少高$2$次时，圆弧上的积分在${\rho\to+\infty}$时趋于$0$，剩下的就是实轴上的积分。

## 例题

### 例 1　分母是平方

求$\int_{-\infty}^{+\infty}\frac{\dd x}{(x^2+1)^2}$。

**为什么想到这么做**：分母比分子高$4$次，没有实根，可以用讲解里有理函数的那条定理。分母在上半平面里只有一个根$i$，是:term[二阶极点]{id="math.complex-analysis.pole"}。由[极点处留数的定理](lesson:math.complex-analysis.residue-theorem#thm-residue-poles)，求一次导数就得到:term[留数]{id="math.complex-analysis.residue"}，比先求原函数省事。

**推导**：先把分母拆开，

$$
\frac1{(z^2+1)^2}=\frac1{(z-i)^2(z+i)^2}.
$$

令${g(z)=\frac1{(z+i)^2}}$，它在$i$附近:term[全纯]{id="math.complex-analysis.holomorphic-function"}。由极点处留数的定理（${m=2}$），留数是${g'(i)=-\frac2{(2i)^3}=\frac1{4i}}$。所以

$$
\int_{-\infty}^{+\infty}\frac{\dd x}{(x^2+1)^2}=2\pi i\cdot\frac1{4i}=\frac\pi2.
$$

分母平方以后，曲线在两边降得更快，面积只剩原来的$\pi$的一半。

### 例 2　分子带余弦

求开头的$\int_{-\infty}^{+\infty}\frac{\cos x}{x^2+1}\,\dd x$。

**为什么想到这么做**：被积函数不是有理函数，讲解里的定理用不上。可以照它的证明，用同一个:term[围道]{id="math.complex-analysis.contour"}。难处在分子换成$z$的什么函数：

- 直接换成$\cos z$不行。由[复变函数与映射](lesson:math.complex-analysis.complex-functions#thm-sin-modulus)，${\cos(iy)=\cosh y}$。所以在$C_\rho$的顶点处，它是$\cosh\rho$。半径很大时，这远大于$\rho^2$，:term[ML 不等式]{id="math.complex-analysis.ml-inequality"}给的界就不趋于$0$。
- 换成$e^{iz}$可以。$\cos x$是$e^{ix}$的:term[实部]{id="math.complex-analysis.real-part"}（real part）。写${z=x+iy}$，在${y\ge0}$处${|e^{iz}|=|e^{ix}e^{-y}|=e^{-y}\le1}$。

**推导**：先看收敛。${\bigl|\frac{\cos x}{x^2+1}\bigr|\le\frac1{x^2+1}}$，由比较判别法，积分绝对收敛。

$\frac{e^{iz}}{z^2+1}$在围道里只有:term[一阶极点]{id="math.complex-analysis.pole"}$i$，:term[留数]{id="math.complex-analysis.residue"}是${\frac{e^{i\cdot i}}{2i}=\frac1{2ie}}$。由:term[留数定理]{id="math.complex-analysis.residue-theorem"}，

$$
\int_{-\rho}^{\rho}\frac{e^{ix}}{x^2+1}\,\dd x+\int_{C_\rho}\frac{e^{iz}}{z^2+1}\,\dd z=2\pi i\cdot\frac1{2ie}=\frac\pi e.
$$

在$C_\rho$上${|e^{iz}|\le1}$，${|z^2+1|\ge\rho^2-1}$。由 ML 不等式，第二个积分的:term[模]{id="math.complex-analysis.modulus"}不超过$\frac{\pi\rho}{\rho^2-1}$，趋于$0$。这正是[复积分](lesson:math.complex-analysis.contour-integrals)一节第 5 题。

第一个积分的被积函数是:term[复值函数]{id="math.complex-analysis.complex-valued-function"}（complex-valued function）。按[定义](lesson:math.complex-analysis.complex-exponential#def-complex-valued-function)，它的实部是$\int_{-\rho}^{\rho}\frac{\cos x}{x^2+1}\,\dd x$，:term[虚部]{id="math.complex-analysis.imaginary-part"}（imaginary part）是$\int_{-\rho}^{\rho}\frac{\sin x}{x^2+1}\,\dd x$。取实部，令${\rho\to+\infty}$。积分收敛，所以和讲解里定理的证明一样，得到

$$
\int_{-\infty}^{+\infty}\frac{\cos x}{x^2+1}\,\dd x=\frac\pi e.
$$

现在可以回答开头的问题：$e$来自极点$i$。$e^{iz}$沿实轴只振荡，大小不变。从原点竖直往上走，它就按指数衰减，走到$i$时恰好剩下$\frac1e$。

虚部趋于$0$，和$\frac{\sin x}{x^2+1}$是奇函数（odd function）相符。

[若尔当引理与傅里叶型积分](lesson:math.complex-analysis.jordan-lemma)一节要算的$\int_{-\infty}^{+\infty}\frac{x\sin x}{x^2+1}\,\dd x$，得数也是$\frac\pi e$。那是另一个积分，它的分母只比分子高一次。在整个$C_\rho$上用 ML 不等式，那时就不够了。

## 常见误区

- 「三角函数有理式化成$z$的有理函数以后，单位圆里的:term[极点]{id="math.complex-analysis.pole"}只来自原来的分母。」$\frac1{iz}$和$z^{-1}$的各次幂，还可能在$0$处带来极点。$\cos^2\theta$根本没有分母，化成${\frac{(z+z^{-1})^2}{4iz}=\frac{z^2+2+z^{-2}}{4iz}}$以后，$0$是三阶极点。那里的:term[留数]{id="math.complex-analysis.residue"}是$\frac1{2i}$，所以${\int_0^{2\pi}\cos^2\theta\,\dd\theta=\pi}$，不是$0$。
- 「算有理函数在:term[实轴]{id="math.complex-analysis.real-axis"}上的积分，上半平面、下半平面的极点都要算。」只算:term[围道]{id="math.complex-analysis.contour"}里面的，用上半圆周时就是上半平面的。分母比分子至少高$2$次时，全部极点处的留数之和是$0$（[留数定理](lesson:math.complex-analysis.residue-theorem)一节第 5 题），全都算上只会得到$0$。例如$\frac1{z^2+1}$在$\pm i$处的留数$\pm\frac1{2i}$正好抵消。
