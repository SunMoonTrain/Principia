---
id: math.complex-analysis.analytic-continuation
title: |
  解析延拓
goal: |
  知道解析延拓是什么、为什么唯一，并会把一个幂级数延拓到它的收敛圆盘以外。
prerequisites: [math.complex-analysis.identity-theorem]
minutes: 44
summary: |
  区域上的解析延拓唯一；换个中心重新展开，往往能越过收敛圆周。
status: reviewed
---

## 这一节要回答的问题

从${\sqrt1=1}$出发，沿单位圆周逆时针走。每走一小步，都只有一种办法把$\sqrt z$:term[全纯]{id="math.complex-analysis.holomorphic-function"}（holomorphic）地接下去。可是走完一圈回到$1$，得到的却是$-1$。每一步都定死了，结果怎么会变？

再看幂级数（power series）$\sum_{n=0}^\infty z^n$。它只在${|z|<1}$里收敛，和是$\frac1{1-z}$。这个式子在${z\ne1}$处都有定义，而且全纯。在单位圆盘外面，把它当作这个级数的「继续」，是唯一的接法吗？

假如不知道和的公式，手里只有一串系数，还走得出单位圆盘吗？

## 讲解

### 解析延拓

${f(z)=\sum_{n=0}^\infty z^n}$在:term[开圆盘]{id="math.complex-analysis.open-disc"}（open disc）${|z|<1}$上:term[全纯]{id="math.complex-analysis.holomorphic-function"}，在那里等于$\frac1{1-z}$。${|z|\ge1}$时，通项的:term[模]{id="math.complex-analysis.modulus"}（modulus）不小于$1$，级数发散。可$\frac1{1-z}$在更大的:term[区域]{id="math.complex-analysis.domain"}（domain）${\C\setminus\{1\}}$上全纯。级数发散的地方，除了$1$，它都接着给出值。

::anchor{id="def-continuation"}
设${D_1\subset D_2}$都是区域，$f$在$D_1$上全纯。如果$F$在$D_2$上全纯，并且在$D_1$上处处${F=f}$，就说$F$是$f$到$D_2$的:term[解析延拓]{id="math.complex-analysis.analytic-continuation"}（analytic continuation），也说把$f$解析延拓到$D_2$。

读法：$F$的定义域包含原来的区域，在那里和$f$一模一样，而且处处全纯。$\frac1{1-z}$就是上面的$f$到${\C\setminus\{1\}}$的解析延拓。

为什么这样定义：级数、积分常常只在一部分地方有意义，延拓把别处补上。补的办法要是随便挑，就没有意义。要求$F$全纯，延拓就是唯一的，这是下面的定理。

对实函数只要求无穷次可导就不够，看[零点的孤立性与唯一性定理](lesson:math.complex-analysis.identity-theorem)一节的$\varphi$。乘上不同的常数，它在${x\le0}$处都是$0$，在${x>0}$处却各不相同。

边界情况：延拓不一定存在。上面的$f$不能延拓到含$1$的区域。否则$F$在$1$处连续，在$1$附近有界。可$z$在单位圆盘里趋于$1$时，${|F(z)|=\frac1{|1-z|}\to+\infty}$，矛盾。

::anchor{id="thm-continuation-unique"}
**定理**　设${D_1\subset D_2}$都是区域，$F$、$G$都是$f$到$D_2$的解析延拓，则$F$、$G$在$D_2$上处处相等。

读法：延拓到一个取定的区域，要么做不到，要么只有一种结果。

:::proof
**证明**：两个延拓都在$D_2$上全纯，在:term[开集]{id="math.complex-analysis.open-set"}（open set）$D_1$上都等于$f$。所以在$D_1$中一点处，两者的函数值、各阶导数都分别相等。由:term[唯一性定理]{id="math.complex-analysis.identity-theorem"}（identity theorem），$F$、$G$在$D_2$上处处相等。
:::

为什么有用：于是可以说「$f$到$D_2$的那个解析延拓」，用什么办法找到它都一样。[伽马函数的解析延拓](lesson:math.complex-analysis.gamma-continuation)一节就靠这一点。这也回答了开头的第二个问题：在${\C\setminus\{1\}}$上，要全纯地接着$\sum z^n$，只有$\frac1{1-z}$这一种接法。

边界情况：$D_2$要连成一片。$D_2$是两个:term[不相交]{id="math.logic-sets.disjoint"}（disjoint）的开圆盘时，延拓就不唯一，例子见[唯一性定理](lesson:math.complex-analysis.identity-theorem#thm-identity)后面的边界情况。

### 越过收敛圆周

仍看${f(z)=\sum_{n=0}^\infty z^n}$，它的收敛圆周（circle of convergence）是${|z|=1}$。换一个中心，取${b=-\frac12}$。在它附近${f(z)=\frac1{1-z}}$，所以${f^{(k)}(b)}$是

$$
\frac{k!}{(1-b)^{k+1}}=k!\Bigl(\frac23\Bigr)^{k+1}.
$$

于是它在$b$处的泰勒级数（Taylor series）是

$$
\sum_{k=0}^\infty\Bigl(\frac23\Bigr)^{k+1}\Bigl(z+\frac12\Bigr)^k,
$$

收敛半径（radius of convergence）是$\frac32$。新的:term[收敛圆盘]{id="math.complex-analysis.disc-of-convergence"}（disc of convergence）${\bigl|z+\frac12\bigr|<\frac32}$伸出了单位圆盘。

拿${z=-1.2}$来试。原来的级数在这里发散。新级数是公比为$-\frac7{15}$的等比级数（geometric series），和是$\frac1{2.2}$，正是$\frac1{1-z}$的值。

::anchor{id="thm-recenter"}
**定理**　设幂级数$\sum_{n=0}^\infty a_n(z-a)^n$的收敛半径${R>0}$，收敛圆盘是$\Delta$，和函数（sum function）是$f$，${b\in\Delta}$。则$f$在$b$处的泰勒级数的收敛半径${R_b\ge R-|b-a|}$（${R=+\infty}$时$R_b$也是$+\infty$）。记这个泰勒级数的收敛圆盘为$\Delta_b$、和函数为$g$，则在${\Delta\cap\Delta_b}$上${g=f}$。于是$f$、$g$合起来是$f$到${\Delta\cup\Delta_b}$的:term[解析延拓]{id="math.complex-analysis.analytic-continuation"}。

读法：在收敛圆盘里换一个中心重新展开，新圆盘至少大到碰着旧的收敛圆周，还可能伸到外面。两个圆盘重叠的地方，两个和相等，所以能拼成一个函数。

:::proof
**证明**：由[逐项求导的定理](lesson:math.complex-analysis.complex-power-series#thm-termwise-complex)，$f$在$\Delta$上:term[全纯]{id="math.complex-analysis.holomorphic-function"}。由:term[三角不等式]{id="math.complex-analysis.triangle-inequality"}（triangle inequality），以$b$为圆心、半径为$R-|b-a|$的:term[开圆盘]{id="math.complex-analysis.open-disc"}含在$\Delta$里。由[泰勒展开的定理](lesson:math.complex-analysis.power-series#thm-taylor)，$f$在这个小圆盘里等于它在$b$处的泰勒级数。所以${R_b\ge R-|b-a|}$，并且在这个小圆盘里${g=f}$。

再看整个${\Delta\cap\Delta_b}$。由三角不等式，开圆盘里两点连成的线段仍在圆盘里。所以${\Delta\cap\Delta_b}$里两点连成的线段也在它里面，它是:term[区域]{id="math.complex-analysis.domain"}。

$f$、$g$在它上面全纯，在$b$附近相等。由:term[唯一性定理]{id="math.complex-analysis.identity-theorem"}，在整个${\Delta\cap\Delta_b}$上${g=f}$。

于是旧圆盘上取$f$，新圆盘上取$g$，两种取法在重叠的地方一致。拼成的函数在每一点附近等于$f$或$g$，因而全纯。${\Delta\cup\Delta_b}$里的点都能经过$b$用折线连起来，所以它也是区域。
:::

为什么有用：只要新圆盘伸出旧圆盘，$f$就延拓到了更大的区域。再换一个中心，还可以接着往外走。重新展开只要用$f$在$b$处的各阶导数，它们由原来的级数逐项求导就能算出。所以不知道和的公式，只凭系数，也可能走出单位圆盘。

边界情况：往有的方向走不出去。把$\sum z^n$在$\frac12$处重新展开，新圆盘就只碰到旧圆周，伸不出去。因为${z\to1}$时${\bigl|\frac1{1-z}\bigr|\to+\infty}$，由[收敛半径和最近的不全纯点](lesson:math.complex-analysis.power-series#thm-radius-nearest)的定理，收敛半径只有$\frac12$。还有的级数往哪个方向都走不出去，见第 6 题。

### 沿曲线延拓

函数的定义域不是圆盘时，重新展开得到的级数不一定处处和它相等。看$\Log z$在$-1+i$处的泰勒级数。由[全纯函数的幂级数展开](lesson:math.complex-analysis.power-series)第 8 题，它的收敛半径是$\sqrt2$。把它的和记作$F$，$F$在圆盘${|z-(-1+i)|<\sqrt2}$上:term[全纯]{id="math.complex-analysis.holomorphic-function"}。

$\Log$的:term[支割线]{id="math.complex-analysis.branch-cut"}（branch cut）把这个圆盘切成上下两块，两块不连成一片。在含$-1+i$的上面一块，由:term[唯一性定理]{id="math.complex-analysis.identity-theorem"}，${F=\Log z}$。唯一性定理管不到下面一块。

再看下面一块。${e^{F(z)}=z}$在$-1+i$附近成立，由唯一性定理，在整个圆盘上都成立。所以在下面一块里，$F$和$\Log z$都是对数，只差$2\pi i$的整数倍。两者在这一块里都连续，所以差的处处是同一个数。

$F$连续地越过:term[负实轴]{id="math.complex-analysis.real-axis"}（negative real axis）。刚到下方时，它的:term[虚部]{id="math.complex-analysis.imaginary-part"}（imaginary part）在$\pi$附近，$\Log z$的虚部却在$-\pi$附近。所以那里${F=\Log z+2\pi i}$。

也就是说，延拓出来的是$\log z$的另一个:term[分支]{id="math.complex-analysis.branch"}（branch），不是$\Log z$。要说清楚往哪里延拓，就得说清楚沿哪条路走。

::anchor{id="def-chain-continuation"}
设曲线$\gamma(t)$（${0\le t\le1}$）从$z_0$走到$z_1$。取${0=t_0<t_1<\dots<t_k=1}$和以$\gamma(t_j)$为圆心的:term[开圆盘]{id="math.complex-analysis.open-disc"}$\Delta_j$（${j=0,1,\dots,k}$），使$\gamma$在${t_{j-1}\le t\le t_j}$上的一段落在$\Delta_{j-1}$里。如果$f_j$在$\Delta_j$上全纯，并且在${\Delta_{j-1}\cap\Delta_j}$上${f_j=f_{j-1}}$（${j=1,\dots,k}$），就说$f_k$是$f_0$沿$\gamma$的解析延拓（analytic continuation along a curve）。

读法：沿曲线摆一串圆盘，后一个的圆心落在前一个里。每个圆盘上放一个全纯函数，相邻的两个在重叠的地方相等。最后一个圆盘上的函数，就是延拓的结果。

为什么这样定义：一个圆盘装不下整条曲线，就用一串圆盘一段一段地接。相邻两个圆盘的公共部分是:term[区域]{id="math.complex-analysis.domain"}。由唯一性定理，$f_{j-1}$定了，$f_j$就定了，只要它存在。找$f_j$的一个办法，是在$\gamma(t_j)$处把$f_{j-1}$重新展开。

分点和圆盘可以有许多种取法。曲线不变，起点附近的函数也不变时，终点附近得到的函数总是一样的。这是定理，这里不证。

边界情况：曲线回到出发点、取${\Delta_k=\Delta_0}$时，$f_k$不一定等于$f_0$。沿单位圆周逆时针走一圈，有这样几个例子：

- $\Log z$从$1$出发，回来时多了$2\pi i$，见[复对数与幂函数](lesson:math.complex-analysis.complex-logarithm)一节第 7 题。
- $\sqrt z$回来变成$-\sqrt z$，见例 2。
- :term[$n$次方根]{id="math.complex-analysis.nth-root"}（nth root）回来变成相邻的根，见[复数的$n$次方根](lesson:math.complex-analysis.complex-roots)一节第 7 题。

这不违背:term[解析延拓]{id="math.complex-analysis.analytic-continuation"}的唯一性。唯一性管的是同一个区域上的函数。这里的圆盘拼起来围着原点，上面没有哪个函数，能在每个$\Delta_j$上都等于$f_j$。否则在${\Delta_0=\Delta_k}$上，它既是$f_0$又是$f_k$。

开头的第一个谜就在这里。每一步唯一，说的是相邻两个圆盘。走完一圈，拿最后一个函数和第一个比，没有哪条定理说它们相等。

## 几何图像

![单位圆周画成带箭头的蓝线，表示沿它逆时针走一圈；原点是一个圆点，旁边写着 0。圆周上排着 12 个互相重叠的浅色小圆盘，圆心是圆周上的圆点，都不含原点；z = 1 处的圆盘边界画成绿色，它右边写着「出发：√z = 1」和「回来：√z = −1」，左边 z = −1 处的圆盘旁写着「√z = i」。](chain.svg)

图上是例 2 的延拓。:term[开圆盘]{id="math.complex-analysis.open-disc"}$\Delta_0,\dots,\Delta_{11}$的圆心依次排在单位圆周上，都不含原点。绿色的$\Delta_0$也是最后一个$\Delta_{12}$。

每个圆盘里取一个:term[全纯]{id="math.complex-analysis.holomorphic-function"}的$\sqrt z$，每一步都只有一种接法。出发时的值是$1$，走半圈时是$i$，走完一圈变成了$-1$。

:::anim{component="function-plot"}
range: { x: [-2.4, 0.9], y: [-1, 4] }
functions:
  - expr: "1/(1-x)"
    label: |
      $\frac1{1-x}$
  - expr: "sum(k, 0, N, x^k)"
    label: |
      $\sum_{k=0}^{N}x^k$
  - expr: "sum(k, 0, N, (2/3)^(k+1) * (x + 1/2)^k)"
    label: |
      $\sum_{k=0}^{N}\bigl(\frac23\bigr)^{k+1}\bigl(x+\frac12\bigr)^k$
sliders:
  - name: N
    min: 1
    max: 40
    step: 1
    default: 6
    label: |
      求和到$k=N$
:::

在:term[实轴]{id="math.complex-analysis.real-axis"}（real axis）上看重新展开，$z$图上写作$x$。蓝线是$\frac1{1-x}$。橙线是原来的级数的部分和（partial sum），绿线是在$-\frac12$处重新展开的级数的部分和。滑块调求和到第几次。

项数加多时，橙线只在${-1<x<1}$里贴向蓝线。绿线在${-2<x<1}$里都贴向蓝线，越过了$-1$。

## 例题

### 例 1　把$\sum\frac{z^n}n$延拓出去

设${|z|<1}$时${f(z)=\sum_{n=1}^\infty\frac{z^n}n}$。求$f$到:term[区域]{id="math.complex-analysis.domain"}${\C\setminus[1,+\infty)}$的:term[解析延拓]{id="math.complex-analysis.analytic-continuation"}。

**为什么想到这么做**：逐项求导得到$\frac1{1-z}$。在大区域上找一个:term[全纯]{id="math.complex-analysis.holomorphic-function"}函数，让它的导数也是$\frac1{1-z}$。再用:term[唯一性定理]{id="math.complex-analysis.identity-theorem"}说明，两者在单位圆盘里相等。

**推导**：由[逐项求导的定理](lesson:math.complex-analysis.complex-power-series#thm-termwise-complex)，${|z|<1}$时

$$
f'(z)=\sum_{n=1}^\infty z^{n-1}=\frac1{1-z},\qquad f(0)=0 .
$$

令${F(z)=-\Log(1-z)}$。$\Log$在去掉$(-\infty,0]$的平面上全纯。而$1-z$落在这条射线上，当且仅当$z$落在$[1,+\infty)$上。所以由[对数的导数](lesson:math.complex-analysis.complex-logarithm#thm-log-derivative)和[求导法则](lesson:math.complex-analysis.complex-derivative#thm-derivative-rules)，$F$在${\C\setminus[1,+\infty)}$上全纯，并且

$$
F'(z)=\frac1{1-z},\qquad F(0)=0 .
$$

在单位圆盘上${f'=F'}$，又${f(0)=F(0)}$。所以两者在$0$处的函数值、各阶导数都相等。由唯一性定理，在单位圆盘上${f=F}$。

${\C\setminus[1,+\infty)}$是区域，所以$F$就是$f$到它的解析延拓。由延拓的唯一性，也只有这一个。

级数只在单位圆盘里有意义，延拓以后，几乎整个平面都有了值，只缺一条射线。

### 例 2　沿单位圆延拓$\sqrt z$

在$1$附近取$\sqrt z$的主值$e^{\frac12\Log z}$。沿单位圆周逆时针走一圈，把它:term[解析延拓]{id="math.complex-analysis.analytic-continuation"}回$1$附近，得到什么函数？

**为什么想到这么做**：不含原点的小圆盘里能取$\log z$的:term[分支]{id="math.complex-analysis.branch"}$F$，$e^{F/2}$就是一个:term[全纯]{id="math.complex-analysis.holomorphic-function"}的平方根。只要让相邻圆盘里的:term[辐角]{id="math.complex-analysis.argument"}（argument）接得上。

**推导**：取几何图像里的圆盘。记${\theta_j=\frac{j\pi}6}$（${j=0,1,\dots,12}$）。$\Delta_j$的圆心是$e^{i\theta_j}$，半径是$\frac35$。相邻两个圆心之间的一段圆弧，离前一个圆心不超过

$$
2\sin\frac\pi{12}\approx0.52<\frac35,
$$

所以落在前一个圆盘里，符合定义。

在$\Delta_j$里${\bigl|ze^{-i\theta_j}-1\bigr|<\frac35}$，所以$ze^{-i\theta_j}$在右半平面里，

$$
F_j(z)=\Log\bigl(ze^{-i\theta_j}\bigr)+i\theta_j
$$

在$\Delta_j$上全纯，${e^{F_j(z)}=z}$。它的:term[虚部]{id="math.complex-analysis.imaginary-part"}是$z$的一个辐角，和$\theta_j$相差不到$\frac\pi2$。令${f_j=e^{F_j/2}}$，$f_0$就是主值。

再验证相邻的两个接得上。在两个圆盘的公共部分上，$F_j$、$F_{j-1}$的:term[实部]{id="math.complex-analysis.real-part"}（real part）都是$\ln|z|$。虚部都是$z$的辐角，相差$2\pi$的整数倍。又

$$
|\Im F_j-\Im F_{j-1}|<\frac\pi2+\frac\pi6+\frac\pi2<2\pi ,
$$

所以虚部相等，${F_j=F_{j-1}}$，${f_j=f_{j-1}}$。因此$f_{12}$就是$f_0$沿单位圆周的解析延拓。

最后看${\Delta_{12}=\Delta_0}$。${\theta_{12}=2\pi}$，所以${F_{12}(z)=\Log z+2\pi i}$，

$$
f_{12}(z)=e^{\frac12\Log z}\,e^{\pi i}=-f_0(z).
$$

每一步都由:term[唯一性定理]{id="math.complex-analysis.identity-theorem"}定死了，回来时却是$-\sqrt z$。绕原点一圈，辐角多了$2\pi$，平方根的辐角多了它的一半$\pi$，正好变号。

## 常见误区

- 「起点、终点相同，沿哪条路延拓，结果都一样。」沿单位圆周把$\sqrt z$延拓一圈，回来是$-\sqrt z$。停在$1$处不动，得到的是$\sqrt z$（例 2）。
- 「幂级数在收敛圆周上的某点发散，和函数就延拓不过这一点。」$\sum z^n$在${|z|=1}$上处处发散。可在$-\frac12$处重新展开，新的:term[收敛圆盘]{id="math.complex-analysis.disc-of-convergence"}就盖住了$-1$。它的和函数只在${z=1}$处延拓不过去。
