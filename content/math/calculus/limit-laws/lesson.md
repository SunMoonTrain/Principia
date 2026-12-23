---
id: math.calculus.limit-laws
title: |
  极限的运算法则与夹逼定理
goal: |
  会用极限的四则运算法则和夹逼定理求函数的极限。
prerequisites: [math.calculus.limits-intuition]
minutes: 27
summary: |
  两个极限都存在时可以逐项加减乘除；拆不开的就上下夹逼。
status: reviewed
---

## 这一节要回答的问题

$\sin\frac1x$在 0 附近摆动无穷多次，${x\to0}$时没有:term[极限]{id="math.calculus.limit"}（limit，lim）。乘上$x^2$，得到的$x^2\sin\frac1x$照样摆动无穷多次，却有极限。一个没有极限的函数，乘一下怎么就有了？这个极限又是多少？

还有更平常的问题。数值表只能帮我们猜极限。$\lim_{x\to2}\frac{x^3-3x}{x+1}$能不能不列表，一步步算出来？

## 讲解

### 两个最简单的极限

常数函数${y=c}$的图像是一条水平线，所以${\lim_{x\to a}c=c}$。${y=x}$的图像是一条斜线，自变量靠近哪个数，函数值就靠近哪个数，所以${\lim_{x\to a}x=a}$。下面的法则把复杂的:term[极限]{id="math.calculus.limit"}一步步拆成这两个。

### 四则运算法则

::anchor{id="thm-limit-laws"}
**:term[极限的四则运算法则]{id="math.calculus.limit-laws"}（limit laws）**　设$\lim_{x\to a}f(x)=A$，$\lim_{x\to a}g(x)=B$，$A$、$B$都是数。那么$\lim_{x\to a}[f(x)\pm g(x)]=A\pm B$，$\lim_{x\to a}f(x)g(x)=AB$。如果还有$B\ne0$，那么$\lim_{x\to a}\frac{f(x)}{g(x)}=\frac AB$。

读法：先分别求:term[极限]{id="math.calculus.limit"}，再加减乘除，结果就是整个式子的极限。前提是拆出来的两个极限都存在，相除时分母的极限还不能是零。

道理：两个函数各自离$A$、$B$很近时，它们的和到$A+B$的距离不超过两个距离之和：

$$
\bigl|(f+g)-(A+B)\bigr|\le|f-A|+|g-B| .
$$

差也一样。乘积的误差拆成两项：

$$
fg-AB=(f-A)g+A(g-B) .
$$

$g$靠近$B$，跑不远，两项都能任意小（写全见第 5 题）。商要求${B\ne0}$：这时在$a$附近，$g$和 0 隔着一段距离，除以它不会把小误差放得任意大。

严格的证明在数学分析里。先对数列证，见[极限的四则运算与夹逼定理](lesson:math.analysis.limit-arithmetic)。再搬到函数，见[函数极限的严格定义](lesson:math.analysis.function-limits)。

为什么要求两个极限都存在：法则说的是「已知两个极限，求它们组合的极限」，缺一个就无从算起。例如${x\to0}$时，$\frac1x-\frac1x$一直是 0，极限是 0。可$\frac1x$本身没有极限，不能拆成两项分别求。

硬拆开，会得到「$\infty-\infty$」，它不是一个数。乘积硬拆开，也可能得到「$0\cdot\infty$」这种不是数的东西。

把${x\to a}$换成只从一侧靠近$a$，法则照样成立，道理一样。

反复用乘法和常数倍，就得到下面这条最常用的结论。

::anchor{id="thm-substitution"}
**:term[代入法]{id="math.calculus.direct-substitution"}（direct substitution）**　多项式$p(x)$满足$\lim_{x\to a}p(x)=p(a)$。$p$、$q$都是多项式、$q(a)\ne0$时，$\lim_{x\to a}\frac{p(x)}{q(x)}=\frac{p(a)}{q(a)}$。开方也一样：在$a$附近$f(x)\ge0$、$\lim_{x\to a}f(x)=A$时，$\lim_{x\to a}\sqrt{f(x)}=\sqrt A$。

读法：多项式直接把$a$代进去。两个多项式相除，只要分母在$a$处不是零，也直接代。

前两句由四则运算法则逐项推出，比如${\lim_{x\to a}x^2=a\cdot a}$。开方这一句这里不证，从${y=\sqrt x}$的图像没有断开看得出来。

现在可以算开头那个极限。分母在 2 处是 3，不为零，直接代入：

$$
\lim_{x\to2}\frac{x^3-3x}{x+1}=\frac{8-6}{3}=\frac23 .
$$

这不是从表里猜的，是一步步推出来的，不会再上数值表的当。

### $\frac00$型

$\lim_{x\to2}\frac{x^2-4}{x^2-3x+2}$不能这样算：分母在 2 处是零，商的法则用不上。分子在 2 处也是零，两者都有因式$x-2$。${x\ne2}$时可以约掉它：

$$
\frac{x^2-4}{x^2-3x+2}=\frac{(x-2)(x+2)}{(x-2)(x-1)}=\frac{x+2}{x-1} .
$$

:term[极限]{id="math.calculus.limit"}不看${x=2}$这一点，所以约分不改变极限。再代入，得 4。

::anchor{id="def-zero-over-zero"}
$x\to a$时分子、分母都趋于$0$的分式，叫作:term[$\frac00$型]{id="math.calculus.zero-over-zero"}（indeterminate form 0/0）。商的法则对它用不上，要用别的办法求极限，最常用的是先变形。

读法：$\frac00$型是一个提醒，不是一个数。看到它，只知道不能直接代入，还不知道极限是多少。

为什么单起名字：只凭「分子、分母都趋于 0」，定不下结果。同样是$\frac00$型，上面那个的极限是 4，例 1 那个是$\frac14$。常用的变形有两种：约去公因式，以及含根式时乘共轭根式（有理化）。

边界情况：分子靠近一个不为零的数、分母靠近 0 但不等于 0 时，不是$\frac00$型。这时商的绝对值无限增大，是:term[无穷大]{id="math.calculus.infinity"}（infinity），比如$\frac{x+1}{x}$在 0 处。为什么一定这样，见第 7 题。

### 夹逼定理

开头的$x^2\sin\frac1x$拆不开：${x\to0}$时$\sin\frac1x$没有:term[极限]{id="math.calculus.limit"}，乘积的法则用不上。可是正弦的绝对值不超过 1，所以${x\ne0}$时

$$
-x^2\le x^2\sin\frac1x\le x^2 .
$$

它被两条抛物线夹在中间，而这两条抛物线在${x\to0}$时都趋于 0。

::anchor{id="thm-squeeze"}
**:term[夹逼定理]{id="math.calculus.squeeze-theorem"}（squeeze theorem）**　如果在$a$附近（$x=a$可以除外）总有$g(x)\le f(x)\le h(x)$，并且$\lim_{x\to a}g(x)=\lim_{x\to a}h(x)=L$，那么$\lim_{x\to a}f(x)=L$。

读法：上下两个函数走向同一个数，夹在中间的只好跟着走过去。

道理：上下两个函数和$L$都相差不到某个小数时，夹在中间的$f(x)$和$L$也相差不到这个数。上下两个要多近有多近，中间的也就要多近有多近。

于是${\lim_{x\to0}x^2\sin\frac1x=0}$，开头的问题有了答案。$\sin\frac1x$还在摆，可它摆不出$-1$到 1 的范围。乘上的$x^2$把摆动的幅度压到了 0，摆动的次数再多也没有用。

最常用的是上下界正好相反的情形：如果${|f(x)|\le h(x)}$，而且${h(x)\to0}$，那么${f(x)\to0}$。这是因为${-h(x)\le f(x)\le h(x)}$，两边都趋于 0。

两个条件都不能少：

- 没有不等式，就谈不上夹。
- 上下两个函数不趋于同一个数，也夹不住。比如${-1\le\sin\frac1x\le1}$，对极限什么都没说。

另一方面，不等式只要在$a$附近成立，离$a$远的地方怎样都行。:term[单侧极限]{id="math.calculus.one-sided-limit"}（one-sided limit）也有同样的夹逼定理，不等式只要在那一侧成立。

## 几何图像

:::anim{component="function-plot"}
range: { x: [-0.5, 0.5], y: [-1.2, 1.2] }
functions:
  - expr: "abs(x)^p * sin(1/x)"
    label: |
      $|x|^p\sin\frac1x$
  - expr: "abs(x)^p"
    label: |
      $|x|^p$
  - expr: "-abs(x)^p"
    label: |
      $-|x|^p$
sliders:
  - name: p
    min: 0
    max: 2
    step: 0.1
    default: 1
    label: |
      指数$p$
:::

蓝色曲线是$|x|^p\sin\frac1x$，它在 0 附近摆动无穷多次，图上只能画出一团。它始终夹在$-|x|^p$和$|x|^p$之间。${p>0}$时上下两条曲线都趋于 0，由:term[夹逼定理]{id="math.calculus.squeeze-theorem"}，中间的曲线也趋于 0。在画出的这一段上，$p$越大，夹得越紧。

把$p$拖到 0，上下界变成$\pm1$，夹不住了，夹逼定理什么也说不出。而中间的$\sin\frac1x$在 0 处本来就没有:term[极限]{id="math.calculus.limit"}。

## 例题

### 例 1　有理化

求$\lim_{x\to4}\frac{\sqrt x-2}{x-4}$。

**为什么想到这么做**：${x=4}$时分子、分母都是 0，是:term[$\frac00$型]{id="math.calculus.zero-over-zero"}。分子有根式，乘上$\sqrt x+2$，平方差公式会让根式消失，同时冒出因式$x-4$，和分母约掉。

**推导**：${x\ge0}$而且${x\ne4}$时，

$$
\frac{\sqrt x-2}{x-4}=\frac{(\sqrt x-2)(\sqrt x+2)}{(x-4)(\sqrt x+2)}=\frac{x-4}{(x-4)(\sqrt x+2)}=\frac1{\sqrt x+2} .
$$

由:term[代入法]{id="math.calculus.direct-substitution"}，${x\to4}$时${\sqrt x+2\to4}$，所以原式的:term[极限]{id="math.calculus.limit"}是$\frac14$。

这个数说明：$x$在 4 附近变一点点，$\sqrt x$大约只变它的四分之一。比如$x$从 4 变到 4.1，多了 0.1。${\sqrt{4.1}\approx2.0248}$，只多了约 0.0248。

### 例 2　夹逼

求$\lim_{x\to0^+}\sqrt x\cdot2^{\sin\frac1x}$。

**为什么想到这么做**：$2^{\sin\frac1x}$在${x\to0^+}$时来回摆动，没有:term[极限]{id="math.calculus.limit"}，乘积的法则用不上。可正弦在$-1$和 1 之间，所以$2^{\sin\frac1x}$总在$\frac12$和 2 之间，有界。前面的$\sqrt x$趋于 0，正好用来夹。

**推导**：${x>0}$时${\frac12\le2^{\sin\frac1x}\le2}$，乘上正数$\sqrt x$，得

$$
\frac12\sqrt x\le\sqrt x\cdot2^{\sin\frac1x}\le2\sqrt x .
$$

${x\to0^+}$时两边都趋于 0，由:term[单侧极限]{id="math.calculus.one-sided-limit"}的:term[夹逼定理]{id="math.calculus.squeeze-theorem"}，所求的极限是 0。

摆动的那个因子最多把$\sqrt x$放大到 2 倍，挡不住它趋于 0。比如${x=10^{-4}}$时，不管正弦取什么值，乘积都不超过 0.02。

## 常见误区

- 「$f(x)+g(x)$有:term[极限]{id="math.calculus.limit"}，所以$f(x)$和$g(x)$都有极限。」${x\to0}$时，$\frac1x$和$-\frac1x$的和一直是 0，极限存在。可两项各自都没有极限。
- 「$\lim_{x\to0}x\sin\frac1x=\lim_{x\to0}x\cdot\lim_{x\to0}\sin\frac1x=0$。」结果碰巧对，理由错。第二个极限不存在，乘积的法则用不上，要用:term[夹逼定理]{id="math.calculus.squeeze-theorem"}。
- 「:term[$\frac00$型]{id="math.calculus.zero-over-zero"}的极限是 1（或 0，或不存在）。」它可以是任何数，也可以不存在，要看具体的式子（第 7 题）。
- 「夹逼定理里的不等式要对所有$x$成立。」只要在$a$附近成立，离$a$远的地方怎样都行。
