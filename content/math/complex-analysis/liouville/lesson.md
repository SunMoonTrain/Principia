---
id: math.complex-analysis.liouville
title: |
  刘维尔定理与代数基本定理
goal: |
  会用柯西估计证明刘维尔定理，再推出代数基本定理。
prerequisites: [math.complex-analysis.higher-derivatives, math.complex-analysis.complex-roots]
minutes: 22
summary: |
  有界整函数是常数；由此，不是常数的复系数多项式在复数里有根。
status: reviewed
---

## 这一节要回答的问题

1702 年，莱布尼茨（Gottfried Wilhelm Leibniz）研究怎样积$\frac1{x^4+a^4}$。他认为，$x^4+a^4$没法分解成两个实系数的二次式。[有理函数的积分](lesson:math.calculus.partial-fractions)第 7 题说明他错了：每个根和自己的共轭配成一对，虚的部分就消掉。

可是要配对，先得有根。实系数的多项式，只要不是常数，在复数里总有根吗？

往下问，是一个更大的问题。${x^2+1=0}$在实数里没有根，添上$i$就有了。复系数的多项式方程，会不会又需要更大的数？

回答它的工具，看上去和方程不相干。$\sin x$在:term[实轴]{id="math.complex-analysis.real-axis"}（real axis）上有界，可$|\sin z|$沿:term[虚轴]{id="math.complex-analysis.imaginary-axis"}（imaginary axis）无限增大，见[复变函数与映射](lesson:math.complex-analysis.complex-functions#thm-sin-modulus)。有没有哪个:term[整函数]{id="math.complex-analysis.entire-function"}（entire function），不是常数，在整个:term[复平面]{id="math.complex-analysis.complex-plane"}（complex plane）上又有界？

## 讲解

### 柯西估计

::anchor{id="thm-cauchy-estimate"}
**定理（:term[柯西估计]{id="math.complex-analysis.cauchy-estimate"}，Cauchy's estimate）**　设$f$在以$a$为圆心、半径为$R$的:term[开圆盘]{id="math.complex-analysis.open-disc"}（open disc）上:term[全纯]{id="math.complex-analysis.holomorphic-function"}（holomorphic），${0<r<R}$，在圆周${|z-a|=r}$上处处${|f(z)|\le M}$。则对每个正整数$n$，${|f^{(n)}(a)|\le\frac{n!\,M}{r^n}}$。

读法：只要知道$|f|$在一个圆周上不超过多少，就能管住它在圆心的各阶导数。

:::proof
**证明**：由:term[高阶导数公式]{id="math.complex-analysis.higher-derivative-formula"}（Cauchy's integral formula for derivatives），

$$
f^{(n)}(a)=\frac{n!}{2\pi i}\oint_{|\zeta-a|=r}\frac{f(\zeta)}{(\zeta-a)^{n+1}}\,\dd\zeta .
$$

圆周上被积函数的:term[模]{id="math.complex-analysis.modulus"}（modulus）不超过$\frac M{r^{n+1}}$，圆周长$2\pi r$。由:term[ML 不等式]{id="math.complex-analysis.ml-inequality"}（ML inequality），

$$
|f^{(n)}(a)|\le\frac{n!}{2\pi}\cdot\frac M{r^{n+1}}\cdot2\pi r=\frac{n!\,M}{r^n}.
$$
:::

为什么有用：$M$不变时，圆越大，这个界越小。让${r\to+\infty}$，就得到下面的定理。

边界情况：这个估计不能再改进。${f(z)=\frac{M(z-a)^n}{r^n}}$在圆周上${|f|=M}$，而${f^{(n)}(a)=\frac{n!\,M}{r^n}}$，等号成立。

### 刘维尔定理

::anchor{id="thm-liouville"}
**定理（:term[刘维尔定理]{id="math.complex-analysis.liouville-theorem"}，Liouville's theorem）**　有界的:term[整函数]{id="math.complex-analysis.entire-function"}一定是常数。

读法：整函数只要不是常数，它的:term[模]{id="math.complex-analysis.modulus"}就没有上限。随便说一个数，平面上总有地方超过它。

:::proof
**证明**：设处处${|f(z)|\le M}$。任取一点$a$和${r>0}$。$f$在整个平面上:term[全纯]{id="math.complex-analysis.holomorphic-function"}，所以可以对圆周${|z-a|=r}$用:term[柯西估计]{id="math.complex-analysis.cauchy-estimate"}。取${n=1}$，得${|f'(a)|\le\frac Mr}$。

左边和$r$无关，而$r$可以任意大，所以${f'(a)=0}$。

$a$是任取的，所以$f'$在整个平面上为$0$。平面是:term[区域]{id="math.complex-analysis.domain"}（domain），由[柯西-黎曼方程与全纯函数](lesson:math.complex-analysis.holomorphic)第 5 题，$f$是常数。
:::

为什么有用：反过来用它更方便。不是常数的整函数一定无界，$\sin z$、$\cos z$、$e^z$都是这样。所以开头问的那种整函数，一个也没有。

实函数不是这样。$\sin x$、$\frac1{1+x^2}$在:term[实轴]{id="math.complex-analysis.real-axis"}上有界、无穷次可导，却不是常数。这和定理不矛盾，定理说的是整个平面。$\sin z$沿:term[虚轴]{id="math.complex-analysis.imaginary-axis"}无界，$\frac1{1+z^2}$在$\pm i$处没有定义。

边界情况：定理的两个条件都要管到整个平面。

- 「整个平面」不能换成圆盘。${f(z)=z}$在单位圆盘里有界、全纯，不是常数。
- 「有界」也不能只在一条直线上。在虚轴上${|e^{iy}|=1}$，可$e^z$在整个平面上无界。

### 代数基本定理

::anchor{id="thm-fundamental-algebra"}
**定理（:term[代数基本定理]{id="math.complex-analysis.fundamental-theorem-of-algebra"}，fundamental theorem of algebra）**　设${p(z)=a_nz^n+\dots+a_1z+a_0}$是复系数多项式，${n\ge1}$，${a_n\ne0}$。则$p$在:term[复数]{id="math.complex-analysis.complex-number"}（complex number）里至少有一个根。

读法：多项式只要不是常数，在复数里就有根。系数是复数也一样，不必再添新的数。

:::proof
**证明**：先看$z$离原点远的时候。记

$$
A=|a_0|+\dots+|a_{n-1}|,\qquad\rho=\max\Bigl\{1,\frac{2A}{|a_n|}\Bigr\}.
$$

设${|z|\ge\rho}$。这时${|z|\ge1}$，所以${k<n}$的项满足${|a_kz^k|\le|a_k||z|^{n-1}}$。又${A\le\frac{|a_n|}2|z|}$，所以

$$
|p(z)|\ge|a_n||z|^n-A|z|^{n-1}\ge\frac{|a_n|}2|z|^n\ge\frac{|a_n|}2 .
$$

假如$p$没有根。令${g=\frac1p}$，它是:term[整函数]{id="math.complex-analysis.entire-function"}。由上面的估计，${|z|\ge\rho}$时${|g(z)|\le\frac2{|a_n|}}$。

再看${|z|<\rho}$的时候，对圆周${|\zeta|=2\rho}$用:term[柯西积分公式]{id="math.complex-analysis.cauchy-integral-formula"}（Cauchy's integral formula）。圆周上${|\zeta-z|>\rho}$，$|g|$仍不超过$\frac2{|a_n|}$。圆周长$4\pi\rho$。由:term[ML 不等式]{id="math.complex-analysis.ml-inequality"}，

$$
|g(z)|\le\frac1{2\pi}\cdot\frac2{|a_n|\rho}\cdot4\pi\rho=\frac4{|a_n|}.
$$

于是$g$是有界的整函数。由:term[刘维尔定理]{id="math.complex-analysis.liouville-theorem"}，它是常数，$p$也就是常数。可${|z|\ge\rho}$时${|p(z)|\ge\frac{|a_n|}2|z|^n}$，$p$无界，矛盾。所以$p$有根。
:::

为什么有用：有了一个根，就能把多项式一直拆下去。设$z_1$是根，由

$$
z^k-z_1^k=(z-z_1)(z^{k-1}+z^{k-2}z_1+\dots+z_1^{k-1}),
$$

$p(z)-p(z_1)$能提出因子$z-z_1$。而${p(z_1)=0}$，所以${p(z)=(z-z_1)q(z)}$。这里$q$是$n-1$次多项式，最高次项的系数还是$a_n$。

只要$q$不是常数，它又有根。一次次做下去，

$$
p(z)=a_n(z-z_1)(z-z_2)\cdots(z-z_n).
$$

所以$p$在复数里恰好有$n$个根，重根按重数计。这就回答了开头的第二个问题：解复系数的多项式方程，用不着更大的数。

系数是实数时，还可以只用实系数的因式，拆到一次式和二次式为止。单变量微积分[有理函数的积分](lesson:math.calculus.partial-fractions#thm-real-factorization)一节说「这里不证」的定理，就是这件事。证明见第 6 题，例 2 是一个例子。

边界情况：条件${n\ge1}$不能少。不为$0$的常数也是多项式，它没有根。

## 几何图像

:::anim{component="function-plot"}
range: { x: [-6.3, 6.3], y: [0, 11] }
functions:
  - expr: "sqrt(sin(x)^2 + sinh(c)^2)"
    label: |
      $|\sin(x+ic)|$
  - expr: "1"
    label: |
      高度$1$
sliders:
  - name: c
    min: 0
    max: 3
    step: 0.1
    default: 0
    label: |
      虚部$c$
:::

横轴是$\Re z$（图上写作 x），纵轴是$|\sin z|$。蓝线是$|\sin z|$沿水平线${\Im z=c}$的值，由${|\sin(x+ic)|^2=\sin^2x+\sinh^2c}$画出。滑块调这条水平线的高度$c$。橙线是高度$1$。

${c=0}$时，蓝线就是$|\sin x|$，不超过$1$。$c$变大，整条曲线抬高，最低点是$\sinh c$。${c=3}$时，它已经超过$10$。

所以$\sin z$在:term[实轴]{id="math.complex-analysis.real-axis"}上有界，在整个平面上却无界。这正合:term[刘维尔定理]{id="math.complex-analysis.liouville-theorem"}：不是常数的:term[整函数]{id="math.complex-analysis.entire-function"}不可能在整个平面上有界。

## 例题

### 例 1　增长不快的整函数

设$f$是:term[整函数]{id="math.complex-analysis.entire-function"}，处处${|f(z)|\le1+|z|}$。证明${f(z)=cz+d}$，$c$、$d$是常数。

**为什么想到这么做**：$f$不一定有界，:term[刘维尔定理]{id="math.complex-analysis.liouville-theorem"}不能直接用。改对二阶导数用:term[柯西估计]{id="math.complex-analysis.cauchy-estimate"}。分母是$r^2$，分子大约只按$r$增长，圆越大，界越小。

**推导**：任取$a$和${r>0}$。圆周${|z-a|=r}$上${|f(z)|\le1+|a|+r}$。由柯西估计（${n=2}$），

$$
|f''(a)|\le\frac{2(1+|a|+r)}{r^2}.
$$

${r\to+\infty}$时右边趋于$0$，所以${f''(a)=0}$。$a$是任取的，所以$f''$处处为$0$。于是$f'$是常数，记作$c$。$f(z)-cz$的导数处处为$0$，所以它也是常数，记作$d$。

整函数的增长被管住，样子也就定了。界是常数，它就是常数。界像一次函数那样增长，它至多是一次函数。

### 例 2　分解$z^4+4$

在:term[复数]{id="math.complex-analysis.complex-number"}里把$z^4+4$分解成一次因式，再合成实系数的二次因式。

**为什么想到这么做**：根是$-4$的四个:term[四次方根]{id="math.complex-analysis.nth-root"}（nth root）。它们成对:term[共轭]{id="math.complex-analysis.conjugate"}（complex conjugate），共轭的一对乘起来，是实系数的二次式。

**推导**：${-4=4e^{i\pi}}$，四次方根是$\sqrt2e^{i(\pi/4+k\pi/2)}$（${k=0,1,2,3}$），即

$$
1+i,\qquad-1+i,\qquad-1-i,\qquad1-i .
$$

所以

$$
z^4+4=(z-1-i)(z-1+i)(z+1-i)(z+1+i).
$$

前两个因式共轭，乘起来是${(z-1)^2+1=z^2-2z+2}$。后两个乘起来是${(z+1)^2+1=z^2+2z+2}$。所以

$$
z^4+4=(z^2-2z+2)(z^2+2z+2).
$$

$x^4+4$没有实根，照样拆得开，莱布尼茨的判断不对。没有实根，只说明它没有实系数的一次因式。

## 常见误区

- 「$\sin z$在:term[实轴]{id="math.complex-analysis.real-axis"}上有界，所以是有界的:term[整函数]{id="math.complex-analysis.entire-function"}。」只在实轴上有界不够，${|\sin(iy)|=|\sinh y|}$无界。由:term[刘维尔定理]{id="math.complex-analysis.liouville-theorem"}，不是常数的整函数都无界。
- 「由:term[代数基本定理]{id="math.complex-analysis.fundamental-theorem-of-algebra"}，实系数多项式至少有一个实根。」定理说的是在:term[复数]{id="math.complex-analysis.complex-number"}里有根。$z^2+1$的根是$\pm i$，都不是实数。次数是奇数时情形不同，见第 6 题。
- 「代数基本定理给出了求根的办法。」它只保证根存在，没有给出求根的办法。证明里的估计只说明，根都在圆盘${|z|<\rho}$里。
