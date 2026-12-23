---
id: math.complex-analysis.laurent-series
title: |
  洛朗级数
goal: |
  会在圆环区域内把函数展开成洛朗级数。
prerequisites: [math.complex-analysis.power-series, math.complex-analysis.higher-derivatives]
minutes: 43
summary: |
  圆环里全纯就能唯一地展开成$\sum_{n=-\infty}^{\infty}a_n(z-a)^n$，系数是圆周上的积分。
status: reviewed
---

## 这一节要回答的问题

在${0<|z|<1}$里，由等比级数（geometric series），

$$
\frac1{z(1-z)}=\frac1z\sum_{n=0}^\infty z^n=z^{-1}+1+z+z^2+\cdots .
$$

在${|z|>1}$里，同一个函数却等于另一串：

$$
\frac1{z(1-z)}=-z^{-2}-z^{-3}-z^{-4}-\cdots .
$$

把两串一项一项地比，没有哪个次幂的系数是相同的。同一个函数，怎么会有两个完全不同的展开式？

再沿圆周${|z|=\frac12}$和${|z|=2}$各逆时针绕一圈，求它的积分。前一个是$2\pi i$，后一个是$0$。这能从两串展开式里看出来吗？

${z\to0}$时，这个函数的:term[模]{id="math.complex-analysis.modulus"}（modulus）趋于$+\infty$，所以它没有以$0$为中心的泰勒级数（Taylor series）。上面两串都用到了负次幂。:term[全纯函数]{id="math.complex-analysis.holomorphic-function"}（holomorphic function）什么时候能写成这样的级数，在哪里成立，写法唯一吗？

## 讲解

### 圆环

第二个展开式也来自等比级数。${|z|>1}$时${\bigl|\frac1z\bigr|<1}$，所以

$$
\frac1{z(1-z)}=-\frac1{z^2}\cdot\frac1{1-\frac1z}=-\sum_{n=2}^\infty z^{-n}.
$$

两个展开式成立的范围是${0<|z|<1}$和${|z|>1}$。它们都以$0$为中心，只限制$|z|$的大小。

::anchor{id="def-annulus"}
设${0\le r<R\le+\infty}$。集合${\{z:r<|z-a|<R\}}$叫作以$a$为中心的:term[圆环]{id="math.complex-analysis.annulus"}（annulus）。${r=0}$时它是${0<|z-a|<R}$，叫作:term[去心圆盘]{id="math.complex-analysis.punctured-disc"}（punctured disc）：$R$有限时是:term[开圆盘]{id="math.complex-analysis.open-disc"}（open disc）去掉圆心，${R=+\infty}$时是去掉$a$的整个平面。

读法：圆环只管点到中心$a$的距离，要它大于$r$、小于$R$。

为什么这样定义：展开式成立的范围里，不能有函数出毛病的点。上面的函数在$0$和$1$处没有定义。以$0$为中心，避开这两个点，就得到${0<|z|<1}$和${|z|>1}$两个圆环。[函数极限的严格定义](lesson:math.analysis.function-limits)一节的去心邻域（punctured neighborhood）搬到平面上，就是去心圆盘。

边界情况：圆环不含边界上的点。${r=0}$时，挖掉的只是圆心。不管$r$、$R$怎样取，圆环都是:term[区域]{id="math.complex-analysis.domain"}（domain）。

### 洛朗级数

::anchor{id="def-laurent-series"}
形如$\sum_{n=-\infty}^{\infty}a_n(z-a)^n$的级数叫作以$a$为中心的:term[洛朗级数]{id="math.complex-analysis.laurent-series"}（Laurent series），$n$取一切整数。它在$z$处收敛，指非负次幂的部分$\sum_{n\ge0}a_n(z-a)^n$和负次幂的部分$\sum_{n\ge1}a_{-n}(z-a)^{-n}$在$z$处都收敛，和就是两部分的和相加。

读法：把级数分成非负次幂、负次幂两半。两半都收敛，才算收敛。

为什么这样定义：令${w=\frac1{z-a}}$，负次幂的部分就是$w$的幂级数（power series）。两部分于是都能用幂级数的办法处理。为什么要各自收敛，见第 8 题。

边界情况：$\sum_{n\ne0}\frac{z^n}{n^2}$只在圆周${|z|=1}$上收敛。非负次幂的部分要${|z|\le1}$，负次幂的部分要${|z|\ge1}$，两个条件只在圆周上同时满足。

::anchor{id="thm-laurent-convergence"}
**定理**　设洛朗级数$\sum_{n=-\infty}^{\infty}a_n(z-a)^n$在:term[圆环]{id="math.complex-analysis.annulus"}${r<|z-a|<R}$里处处收敛。则它在圆环里绝对收敛（absolute convergence），和在圆环上:term[全纯]{id="math.complex-analysis.holomorphic-function"}。设${r<\rho_1<\rho_2<R}$，则非负次幂的部分在${|z-a|\le\rho_2}$上、负次幂的部分在${|z-a|\ge\rho_1}$上都一致收敛（uniform convergence）。所以沿${\rho_1\le|z-a|\le\rho_2}$里的分段光滑（piecewise smooth）曲线$C$，乘上$C$上的连续函数以后可以逐项积分。

读法：在圆环里，洛朗级数用起来和幂级数一样。它的和全纯，也可以一项一项地积分。

:::proof
**证明**：先看收敛半径（radius of convergence）。非负次幂的部分是幂级数。由[复幂级数](lesson:math.complex-analysis.complex-power-series#thm-disc-of-convergence)一节的定理，点离中心比收敛半径远，级数就发散。可它在圆环里处处收敛，所以它的收敛半径不小于$R$。

负次幂的部分是${w=\frac1{z-a}}$的幂级数。在圆环里，$|w|$可以取得任意接近$\frac1r$。同理，它的收敛半径不小于$\frac1r$。这里${r=0}$时，$\frac1r$指$+\infty$。

幂级数在:term[收敛圆盘]{id="math.complex-analysis.disc-of-convergence"}（disc of convergence）里绝对收敛，所以两部分在圆环里都绝对收敛。由[逐项求导的定理](lesson:math.complex-analysis.complex-power-series#thm-termwise-complex)，两部分的和分别是$z$、$w$的全纯函数。再由复合函数的[求导法则](lesson:math.complex-analysis.complex-derivative#thm-derivative-rules)，后一个对$z$也全纯。

再看一致收敛。$\rho_2$小于前一个收敛半径，所以$\sum_{n\ge0}|a_n|\rho_2^n$收敛。非负次幂的部分取到第$N$次，${|z-a|\le\rho_2}$时余项（remainder）的:term[模]{id="math.complex-analysis.modulus"}不超过$\sum_{n>N}|a_n|\rho_2^n$。这个数和$z$无关，${N\to\infty}$时趋于$0$。

负次幂的部分同样。${|z-a|\ge\rho_1}$时，余项的模不超过$\sum_{n>N}|a_{-n}|\rho_1^{-n}$。

最后看逐项积分。设曲线的长度是$L$，乘上的连续函数在曲线上的模不超过$K$。两部分都取到第$N$次，把剩下的乘上这个函数，沿$C$积分。由 :term[ML 不等式]{id="math.complex-analysis.ml-inequality"}（ML inequality），积分的模不超过$KL$乘以上面两个余项的界之和，${N\to\infty}$时趋于$0$。
:::

为什么有用：下面求系数、证唯一性，都要沿圆环里的曲线逐项积分。以后的[留数定理](lesson:math.complex-analysis.residue-theorem)一节也要用。

边界情况：靠近圆环的边界时，不一定一致收敛。$\sum_{n\ge0}z^n$在${|z|<1}$里处处收敛，余项是$\frac{z^{N+1}}{1-z}$。不管$N$多大，${z\to1}$时它的模都趋于$+\infty$。

### 洛朗展开

::anchor{id="thm-laurent"}
**定理**　设$f$在:term[圆环]{id="math.complex-analysis.annulus"}${r<|z-a|<R}$上:term[全纯]{id="math.complex-analysis.holomorphic-function"}。则在这个圆环里${f(z)=\sum_{n=-\infty}^{\infty}a_n(z-a)^n}$，其中${a_n=\frac1{2\pi i}\oint_{C_\rho}\frac{f(\zeta)}{(\zeta-a)^{n+1}}\,\dd\zeta}$，$n$取一切整数，$C_\rho$是逆时针的圆周${|\zeta-a|=\rho}$，${r<\rho<R}$，$a_n$和$\rho$的取法无关。在这个圆环里处处成立的这种展开式只有一个，它叫作$f$在这个圆环里的:term[洛朗级数]{id="math.complex-analysis.laurent-series"}。

读法：函数在圆环里全纯，就能在整个圆环里写成洛朗级数，而且只有一种写法。系数是沿圆环里一个圆周的积分，圆周取大取小都一样。

:::proof
**证明**：分四步。

**第一步，用两个圆周上的积分表示$f(z)$。**[柯西积分公式](lesson:math.complex-analysis.cauchy-integral-formula)一节的定理，都要$f$在曲线围成的整块上全纯，套不上圆环。取定圆环里的$z$，再取${r<\rho_1<|z-a|<\rho_2<R}$。令

$$
g(\zeta)=\frac{f(\zeta)-f(z)}{\zeta-z}\quad(\zeta\ne z),\qquad g(z)=f'(z).
$$

$g$在圆环上连续，除$z$以外全纯。由[高阶导数与莫雷拉定理](lesson:math.complex-analysis.higher-derivatives#thm-morera)一节的结论，它在整个圆环上全纯，$g'$也[自动连续](lesson:math.complex-analysis.higher-derivatives#thm-derivative-continuous)。由[变形积分路径](lesson:math.complex-analysis.cauchy-theorem#thm-deformation)，

$$
\oint_{C_{\rho_2}}g\,\dd\zeta=\oint_{C_{\rho_1}}g\,\dd\zeta .
$$

$z$在$C_{\rho_2}$里面，在$C_{\rho_1}$外面。由变形积分路径那条定理后面的说明，

$$
\oint_{C_{\rho_2}}\frac{\dd\zeta}{\zeta-z}=2\pi i,\qquad\oint_{C_{\rho_1}}\frac{\dd\zeta}{\zeta-z}=0 .
$$

把$g$的式子代进去，$f(z)$是常数，可以提到积分号外面。于是

$$
f(z)=\frac1{2\pi i}\oint_{C_{\rho_2}}\frac{f(\zeta)}{\zeta-z}\,\dd\zeta-\frac1{2\pi i}\oint_{C_{\rho_1}}\frac{f(\zeta)}{\zeta-z}\,\dd\zeta.
$$

**第二步，把两个积分展开。**外圈$C_{\rho_2}$上${\bigl|\frac{z-a}{\zeta-a}\bigr|<1}$。照[全纯函数的幂级数展开](lesson:math.complex-analysis.power-series#thm-taylor)一节的证明，第一个积分展开成$\sum_{n\ge0}a_n(z-a)^n$，$a_n$按$C_{\rho_2}$算。

内圈$C_{\rho_1}$上反过来，${\bigl|\frac{\zeta-a}{z-a}\bigr|<1}$。这时${-\frac1{\zeta-z}=\frac1{(z-a)-(\zeta-a)}}$，由等比数列求和，

$$
-\frac1{\zeta-z}=\sum_{k=1}^{N}\frac{(\zeta-a)^{k-1}}{(z-a)^k}+\frac{(\zeta-a)^N}{(z-a)^N(z-\zeta)}.
$$

乘以$\frac{f(\zeta)}{2\pi i}$，沿$C_{\rho_1}$积分。$(z-a)^{-k}$的系数正是按$C_{\rho_1}$算的$a_{-k}$。设$C_{\rho_1}$上${|f|\le M}$，由 :term[ML 不等式]{id="math.complex-analysis.ml-inequality"}，最后一项的积分，:term[模]{id="math.complex-analysis.modulus"}不超过

$$
\frac{M\rho_1}{|z-a|-\rho_1}\Bigl(\frac{\rho_1}{|z-a|}\Bigr)^N .
$$

${N\to\infty}$时它趋于$0$。所以第一步的式子里，减去第二个积分，就是加上$\sum_{k\ge1}a_{-k}(z-a)^{-k}$。

**第三步，系数和$\rho$无关。**$\frac{f(\zeta)}{(\zeta-a)^{n+1}}$在圆环上全纯。由变形积分路径，沿任意两个$C_\rho$的积分相等。所以两组系数都可以改按同一个$C_\rho$算，也不随$z$变。

**第四步，唯一性。**设圆环里处处${f(\zeta)=\sum_nb_n(\zeta-a)^n}$。取定整数$k$，乘以$\frac{(\zeta-a)^{-k-1}}{2\pi i}$，沿$C_\rho$积分。

由[收敛的定理](lesson:math.complex-analysis.laurent-series#thm-laurent-convergence)，可以逐项积分。再由[一个最重要的例子](lesson:math.complex-analysis.contour-integrals#thm-power-integral)，只剩${n=k}$的一项，得${b_k=a_k}$。
:::

为什么有用：有了唯一性，求洛朗级数就不必算那些积分。[全纯函数的幂级数展开](lesson:math.complex-analysis.power-series)一节误区 3 借已知的级数凑泰勒级数，这里也一样，见例 1、例 2。

系数里最特别的是${n=-1}$的那个。这时系数公式就是

$$
\oint_{C_\rho}f\,\dd\zeta=2\pi i\,a_{-1},
$$

绕一圈的积分只由一个系数决定。以后[留数定理](lesson:math.complex-analysis.residue-theorem)一节专门讲它。

现在可以回答开头的问题。${0<|z|<1}$和${|z|>1}$是两个不同的圆环，中间隔着函数没有定义的点$1$。唯一性只管同一个圆环，所以两串系数不同并不矛盾。

两个圆周上的积分，看两串里$z^{-1}$的系数就知道：

- 前一串里它是$1$，沿${|z|=\frac12}$的积分是$2\pi i$。
- 后一串里它是$0$，沿${|z|=2}$的积分是$0$。

边界情况：设$f$在整个${|z-a|<R}$上全纯。${n<0}$时，系数公式里的被积函数（integrand）也全纯，积分是$0$。这时在:term[去心圆盘]{id="math.complex-analysis.punctured-disc"}${0<|z-a|<R}$里，洛朗级数就是泰勒级数。

### 主部

::anchor{id="def-principal-part"}
设$f$在:term[去心圆盘]{id="math.complex-analysis.punctured-disc"}${0<|z-a|<R}$上:term[全纯]{id="math.complex-analysis.holomorphic-function"}，它在这个去心圆盘里的:term[洛朗级数]{id="math.complex-analysis.laurent-series"}是$\sum_{n=-\infty}^{\infty}a_n(z-a)^n$。负次幂的部分$\sum_{n\ge1}a_{-n}(z-a)^{-n}$叫作$f$在$a$处的:term[主部]{id="math.complex-analysis.principal-part"}（principal part）。

读法：主部是洛朗级数里所有负次幂的项合起来的那个函数。

为什么这样定义：$f$在$a$处的毛病全在主部里。非负次幂的部分是幂级数，收敛半径不小于$R$，和在${|z-a|<R}$上全纯。所以$f$减去主部，再在圆心补上常数项$a_0$，就在整个圆盘上全纯。

主部是$\frac1{z-a}$的幂级数，在$|z-a|$任意小的地方都收敛，所以收敛半径是$+\infty$。由[收敛的定理](lesson:math.complex-analysis.laurent-series#thm-laurent-convergence)，它在去掉$a$的整个平面上处处收敛，而且全纯。取定${\delta>0}$，它在${|z-a|\ge\delta}$上一致收敛。

系数公式里的$\rho$可以取得任意小。所以主部只由$a$附近的$f$决定，和$R$取多大无关。

边界情况：主部可以是$0$，可以只有几项，也可以有无穷多项。

- $\frac{\sin z}z$在$0$处的主部是$0$。
- $\frac1{z(1-z)}$在$0$处的主部是$\frac1z$。
- ${e^{1/z}=\sum_{n\ge0}\frac{z^{-n}}{n!}}$在$0$处的主部有无穷多项。

[孤立奇点的分类](lesson:math.complex-analysis.singularities)一节就按这三种情形分类。

## 几何图像

![以 a 为中心的圆环涂成浅蓝色，内外两条边界圆周画成虚线，半径标作 r、R。圆环里有两个实线圆周：外面的蓝色圆周 Cρ₂ 和里面的绿色圆周 Cρ₁，都带逆时针方向的箭头。两圈之间有一点 z，用线段连到 a；蓝色、绿色圆周上各有一点 ζ，也用灰色线段连到 a。](annulus.svg)

浅蓝色的是:term[圆环]{id="math.complex-analysis.annulus"}${r<|z-a|<R}$。蓝、绿两个圆周是证明里的$C_{\rho_2}$、$C_{\rho_1}$，都取逆时针方向，$z$夹在中间。

- 外圈上的$\zeta$离$a$比$z$远。按$\frac{z-a}{\zeta-a}$的幂展开，得到非负次幂。
- 内圈上的$\zeta$离$a$比$z$近。改按$\frac{\zeta-a}{z-a}$的幂展开，才会收敛，得到负次幂。

## 例题

### 例 1　同一个函数的两个洛朗级数

把$\frac1{(z-1)(z-2)}$分别在:term[圆环]{id="math.complex-analysis.annulus"}${1<|z|<2}$和${|z|>2}$里展开成:term[洛朗级数]{id="math.complex-analysis.laurent-series"}。

**为什么想到这么做**：拆成两项，每一项$\frac1{z-c}$（${c\ne0}$）用等比级数展开。${|z|<|c|}$时，按$\frac zc$的幂展开。${|z|>|c|}$时，按$\frac cz$的幂展开。由唯一性，凑出来的就是洛朗级数。

**推导**：写成$\frac A{z-1}+\frac B{z-2}$，通分以后比较分子，${1=A(z-2)+B(z-1)}$。所以${A+B=0}$，${-2A-B=1}$。解得${A=-1}$，${B=1}$。

先看${1<|z|<2}$。这时${\bigl|\frac1z\bigr|<1}$，${\bigl|\frac z2\bigr|<1}$，

$$
\begin{aligned}
\frac1{z-1}&=\frac1z\cdot\frac1{1-\frac1z}=\sum_{n=1}^\infty z^{-n},\\
\frac1{z-2}&=-\frac12\cdot\frac1{1-\frac z2}=-\sum_{n=0}^\infty\frac{z^n}{2^{n+1}}.
\end{aligned}
$$

所以

$$
\frac1{(z-1)(z-2)}=-\sum_{n=1}^\infty z^{-n}-\sum_{n=0}^\infty\frac{z^n}{2^{n+1}}.
$$

再看${|z|>2}$。$\frac1{z-1}$的展开式照旧。这时${\bigl|\frac2z\bigr|<1}$，$\frac1{z-2}$要换一种展开：

$$
\frac1{z-2}=\frac1z\cdot\frac1{1-\frac2z}=\sum_{n=1}^\infty2^{n-1}z^{-n}.
$$

相减，${n=1}$的项抵消，

$$
\frac1{(z-1)(z-2)}=\sum_{n=2}^\infty(2^{n-1}-1)z^{-n}.
$$

越过$2$所在的圆周，$\frac1{z-2}$就从非负次幂的级数换成了负次幂的级数。在外面的圆环里，整个函数只剩下负次幂。

### 例 2　$\frac{\sin z}{z^4}$的洛朗级数

求$\frac{\sin z}{z^4}$在:term[去心圆盘]{id="math.complex-analysis.punctured-disc"}${0<|z|<+\infty}$里的:term[洛朗级数]{id="math.complex-analysis.laurent-series"}和它在$0$处的:term[主部]{id="math.complex-analysis.principal-part"}。再求$\oint_{|z|=1}\frac{\sin z}{z^4}\,\dd z$，圆周取逆时针方向。

**为什么想到这么做**：$\sin z$的级数除以$z^4$，是一个在去心圆盘里处处成立的洛朗级数。由唯一性，它就是要求的。积分只看$z^{-1}$的系数。

**推导**：${\sin z=z-\frac{z^3}{3!}+\frac{z^5}{5!}-\frac{z^7}{7!}+\cdots}$，所以${z\ne0}$时

$$
\frac{\sin z}{z^4}=z^{-3}-\frac{z^{-1}}6+\frac z{120}-\frac{z^3}{5040}+\cdots .
$$

主部是${z^{-3}-\frac{z^{-1}}6}$，其中${a_{-1}=-\frac16}$。由系数公式（${\rho=1}$），

$$
\oint_{|z|=1}\frac{\sin z}{z^4}\,\dd z=2\pi i\cdot\Bigl(-\frac16\Bigr)=-\frac{\pi i}3 .
$$

[高阶导数与莫雷拉定理](lesson:math.complex-analysis.higher-derivatives)一节第 6 题用:term[高阶导数公式]{id="math.complex-analysis.higher-derivative-formula"}（Cauchy's integral formula for derivatives）沿正方形算出的也是这个数。这里不必求导，写出级数，读一个系数就行。

## 常见误区

- 「同一个函数以同一点为中心，只有一个:term[洛朗级数]{id="math.complex-analysis.laurent-series"}。」唯一性说的是在同一个:term[圆环]{id="math.complex-analysis.annulus"}里。中心相同、圆环不同，展开式可以不同。例 1 的函数在${1<|z|<2}$里正负次幂都有，在${|z|>2}$里只有负次幂。
- 「洛朗级数的系数就是$\frac{f^{(n)}(a)}{n!}$。」${n<0}$时这个式子没有意义，$f$在$a$处也可能没有定义。就算$f$在$a$附近:term[全纯]{id="math.complex-analysis.holomorphic-function"}，也可能不对。$\frac1{z-2}$在$0$附近全纯，可它在${|z|>2}$里的洛朗级数没有非负次幂（例 1）。
