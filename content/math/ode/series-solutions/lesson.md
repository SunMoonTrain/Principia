---
id: math.ode.series-solutions
title: |
  幂级数解法
goal: |
  会在常点附近用幂级数求二阶线性方程的解，并得到系数的递推公式。
prerequisites: [math.ode.second-order-linear, math.calculus.power-series-calculus, math.complex-analysis.complex-numbers]
minutes: 21
summary: |
  常点附近的解是幂级数；代入方程比较系数，得到系数的递推公式。
status: reviewed
---

## 这一节要回答的问题

1838 年，艾里（George Biddell Airy）计算彩虹边缘附近的光强，要用到一个函数。适当选取变量以后，它满足${y''=xy}$。

这个方程看上去很简单。可它的系数里有$x$，不是常数，:term[特征方程]{id="math.ode.characteristic-equation"}（characteristic equation）那一套用不上。除了零解，它的解也写不成初等函数（elementary function）。这是定理，这里不证。

写不出公式，却算得出数。拿满足${y(0)=1}$、${y'(0)=0}$的解来说，只要把四个数加起来，$y(1)$就准到五位小数。这四个数是从哪里来的？

## 讲解

### 常点与奇点

把方程写成标准形式${y''+P(x)y'+Q(x)y=0}$，讨论它在一点$x_0$附近的解。

::anchor{id="def-ordinary-point"}
如果$P$、$Q$在$x_0$附近都能写成收敛的幂级数（power series），也就是写成${\sum_{n=0}^\infty c_n(x-x_0)^n}$的样子，就说$x_0$是方程的:term[常点]{id="math.ode.ordinary-point"}（ordinary point）；否则说$x_0$是方程的:term[奇点]{id="math.ode.singular-point"}（singular point）。

读法：系数在哪一点附近是「好」的函数，哪一点就是常点。

为什么这样定义：系数能写成幂级数，就可以期望解也是幂级数。

系数是多项式的方程${a(x)y''+b(x)y'+c(x)y=0}$最常见。满足${a(x_0)\ne0}$的点都是常点。$a$的零点一般是奇点，只有$b$、$c$也在那里为零时，才要约去公因子再看。

边界情况：${y''+y=0}$处处是常点。${(1-x^2)y''-2xy'+2y=0}$的奇点是$\pm1$。

::anchor{id="thm-series-solution"}
**常点附近的幂级数解**　设$x_0$是$y''+P(x)y'+Q(x)y=0$的常点，$P$、$Q$的幂级数在$|x-x_0|<R$里收敛。则方程有两个线性无关的解，都是幂级数$\sum_{n=0}^{\infty}a_n(x-x_0)^n$，在$|x-x_0|<R$里收敛；其中$a_0=y(x_0)$、$a_1=y'(x_0)$可以任意给定，其余的系数由方程确定。

读法：在常点附近，解总能写成幂级数。系数的幂级数管到多远，解的幂级数至少也管到那么远。给定了头两个系数，后面的都能算出来。

:::proof
**证明思路**：把级数代入方程，在收敛的范围里可以[逐项求导](lesson:math.calculus.power-series-calculus#thm-termwise)（term-by-term differentiation）。合并同次幂以后，每个$(x-x_0)^n$的系数都要为零。这给出用前面的系数表示$a_{n+2}$的式子。

由它算出的级数确实收敛，收敛半径（radius of convergence）不小于$R$。证明要用一个处处更大的级数来控制，这里不证。
:::

系数是多项式时，$R$怎样取？设$a(x)$的零点都是实数。这时$R$可以取$x_0$到最近的零点的距离。$a(x)$是非零常数时，幂级数解对所有$x$都收敛。

$a(x)$还有不是实数的零点（见[复数与复平面](lesson:math.complex-analysis.complex-numbers)）时，只看实数轴会看错，见第 7 题。

### 递推公式

先拿解早就知道的${y''+y=0}$试一试。设${y=\sum_{n=0}^{\infty}a_nx^n}$，逐项求导两次：

$$
y''=\sum_{n=2}^{\infty}n(n-1)a_nx^{n-2}=\sum_{n=0}^{\infty}(n+2)(n+1)a_{n+2}x^n .
$$

第二步只是把下标移齐：原来的$n$写成$n+2$。两个级数都写成$x^n$的系数以后，才能逐项相加。

$y''+y$的$x^n$的系数是${(n+2)(n+1)a_{n+2}+a_n}$。一个幂级数的和恒为零，它的系数就全是零，所以

$$
a_{n+2}=-\frac{a_n}{(n+2)(n+1)} .
$$

取${a_0=1}$、${a_1=0}$，奇数项都为零。偶数项依次是${a_2=-\frac1{2!}}$，${a_4=\frac1{4!}}$，…。得到的级数是${1-\frac{x^2}{2!}+\frac{x^4}{4!}-\cdots}$，正是$\cos x$。

::anchor{id="def-recurrence"}
把幂级数代入方程，令各次幂的系数为零，得到的用前面的系数表示后面系数的式子，叫作系数的:term[递推公式]{id="math.ode.recurrence-relation"}（recurrence relation）。

读法：一条由前面的系数算后面的系数的规则。

为什么这样定义：有了递推公式，任意多项系数都能一个一个算出来，有时还能看出通项。

边界情况：后面的系数可能要由前面的好几个来定。比如${y''+(1+x)y=0}$，算$a_5$就要用到$a_2+a_3$。系数照样一个个算得出来，通项却不容易看出来。

系数里有$x$时，移下标的方向相反：${xy=\sum_{n=0}^{\infty}a_nx^{n+1}=\sum_{n=1}^{\infty}a_{n-1}x^n}$。例 1 就要用它。

## 几何图像

:::anim{component="function-plot"}
range: { x: [-8, 2.5], y: [-3, 6] }
functions:
  - expr: "sum(k, 0, N, x^(3*k) / prod(j, 1, k, (3*j - 1)*(3*j)))"
    label: |
      部分和$\sum_{k=0}^{N}a_{3k}x^{3k}$
sliders:
  - name: N
    min: 0
    max: 25
    step: 1
    default: 3
    label: |
      保留到第$N$项
:::

这是${y''=xy}$满足${y(0)=1}$、${y'(0)=0}$的解的部分和（例 1）。拖动$N$：项数越多，曲线在越来越宽的范围里不再变化。$x$离$0$越远，需要的项越多。${N=25}$时，整个画面里的曲线都已经稳定。

这个解在两边的样子很不同。${x<0}$时，方程像一根弹簧，$|x|$越大弹簧越硬，解来回振荡。${x>0}$时，$y''$和$y$都是正的，曲线越来越陡，增长得很快。二阶常系数齐次方程没有这样的解：它们要么两边都振荡，要么两边都不振荡。

## 例题

### 例 1　艾里方程

求艾里方程（Airy equation）${y''=xy}$满足${y(0)=1}$、${y'(0)=0}$的幂级数解。再算出$y(1)$，准到五位小数。

**为什么想到这么做**：系数$x$是多项式，$0$是:term[常点]{id="math.ode.ordinary-point"}（ordinary point）。设${y=\sum a_nx^n}$，求出:term[递推公式]{id="math.ode.recurrence-relation"}。

**推导**：把两边都写成$x^n$的系数，

$$
\sum_{n=0}^{\infty}(n+2)(n+1)a_{n+2}x^n=\sum_{n=1}^{\infty}a_{n-1}x^n .
$$

比较常数项，得${2a_2=0}$。比较$x^n$（${n\ge1}$）的系数，得

$$
a_{n+2}=\frac{a_{n-1}}{(n+2)(n+1)},
$$

下标每次跳$3$。由${a_1=0}$、${a_2=0}$，不为零的只有$a_{3k}$。由${a_0=1}$，

$$
a_3=\frac{1}{2\cdot3},\qquad a_6=\frac{1}{(2\cdot3)(5\cdot6)},\qquad\dots
$$

一般地，

$$
a_{3k}=\frac{1}{(2\cdot3)(5\cdot6)\cdots((3k-1)\cdot3k)},\qquad y=\sum_{k=0}^{\infty}a_{3k}x^{3k} .
$$

取${x=1}$，把前四项加起来：

$$
1+\frac16+\frac1{180}+\frac1{12960}\approx1.17230 .
$$

下一项是$\frac1{12960\cdot11\cdot12}$，不到$10^{-6}$，再往后更小得多。所以${y(1)\approx1.17230}$。

开头说的四个数，就是这里头四个不为零的系数。写不出公式解，方程却一步步告诉我们下一个系数是多少。

这里方程没有:term[奇点]{id="math.ode.singular-point"}，级数对每个$x$都收敛。$x$大了要多取几项，取到${x=-10}$会怎样，见第 8 题。

### 例 2　截断成多项式

求${(1-x^2)y''-2xy'+6y=0}$在$0$附近的一个多项式解。

**为什么想到这么做**：$0$是:term[常点]{id="math.ode.ordinary-point"}，先求:term[递推公式]{id="math.ode.recurrence-relation"}。系数里会出现$n(n+1)-6$。它在某个$n$处等于零，递推就让后面的系数全为零，级数截断成多项式。

**推导**：代入$\sum a_nx^n$，$x^n$的系数是

$$
(n+2)(n+1)a_{n+2}-\bigl(n(n-1)+2n-6\bigr)a_n .
$$

令它为零，得

$$
a_{n+2}=\frac{n(n+1)-6}{(n+2)(n+1)}a_n .
$$

取${a_0=1}$、${a_1=0}$，奇数项都为零。偶数项里${a_2=\frac{-6}{2}=-3}$，${a_4=\frac{2\cdot3-6}{4\cdot3}a_2=0}$，以后的也都为零。所以${y=1-3x^2}$是一个解。

代回验证：

$$
(1-x^2)(-6)-2x(-6x)+6(1-3x^2)=0 .
$$

$\pm1$是方程的:term[奇点]{id="math.ode.singular-point"}，这个解在那里却好好的。奇点处的解不一定都出毛病，只是定理不再保证它好。

## 常见误区

- 「代入以后，几个求和逐项相加、令每一项为零。」要先把下标移齐，都写成同一个$x^n$的系数，再令系数为零。
- 「$a_0$、$a_1$也由:term[递推公式]{id="math.ode.recurrence-relation"}决定。」它们是两个任意常数，就是$y(x_0)$、$y'(x_0)$，对应解空间是二维的。
- 「实数轴上没有:term[奇点]{id="math.ode.singular-point"}，幂级数解就对所有实数都收敛。」不一定，第 7 题的方程就是反例。
- 「幂级数解只能在$0$附近求。」在任何:term[常点]{id="math.ode.ordinary-point"}$x_0$附近都可以，用$x-x_0$的幂。
