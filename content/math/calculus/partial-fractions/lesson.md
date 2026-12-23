---
id: math.calculus.partial-fractions
title: |
  有理函数的积分
goal: |
  会把有理函数拆成部分分式并逐项积分。
prerequisites: [math.calculus.substitution, math.calculus.implicit-differentiation]
minutes: 24
summary: |
  化成真分式，按分母的因式拆成部分分式，再逐项积分。
status: reviewed
---

## 这一节要回答的问题

$\frac1{x^2+1}$有一个:term[原函数]{id="math.calculus.antiderivative"}（antiderivative）是$\arctan x$，它出自三角函数。把分母里的加号改成减号，$\frac1{x^2-1}$的原函数里却一个三角函数也没有，全是对数。只差一个符号，怎么差得这么远？

再看$\frac K{y(K-y)}$，$K$是正的常数。解种群增长的方程，就要对$y$积它（见[可分离变量的方程](lesson:math.ode.separable)）。像这样两个多项式之比，是不是都积得出来？

## 讲解

### 真分式与多项式除法

::anchor{id="def-proper-fraction"}
设$P$、$Q$是多项式，$Q$不恒为$0$。两者之比$\frac{P(x)}{Q(x)}$叫作有理函数（rational function）。$P$的次数低于$Q$的次数时，它叫作真分式（proper fraction），否则叫作假分式（improper fraction）。

读法：和分数一样，分子比分母「低」的是真分式。只是这里比的不是大小，是次数。

为什么要分：假分式先做多项式除法，写成多项式加真分式。比如

$$
\frac{x^3}{x-1}=x^2+x+1+\frac1{x-1}.
$$

多项式那一部分直接积，下面只要处理真分式。

边界情况：分子、分母次数相同，也是假分式。比如${\frac{x^2}{x^2-1}=1+\frac1{x^2-1}}$。

### 分母的分解与部分分式

::anchor{id="thm-real-factorization"}
**定理**　次数不小于$1$的实系数多项式，能分解成一个常数、若干个一次因式$x-a$和若干个不可约的二次因式$x^2+px+q$的乘积。二次因式不可约（irreducible）是说${p^2-4q<0}$，它没有实根。

读法：分母再复杂，拆到底，除了一个常数，也只有两种零件。比如${x^2-1=(x-1)(x+1)}$，拆成两个一次因式。$x^2+1$就拆不动。

这里不证。它来自:term[代数基本定理]{id="math.complex-analysis.fundamental-theorem-of-algebra"}（fundamental theorem of algebra）：次数不小于$1$的复系数多项式总有复数根。实系数多项式的虚根成对出现。一对共轭的虚根合起来，就是一个不可约的二次因式。

::anchor{id="def-partial-fractions"}
设$\frac{P(x)}{Q(x)}$是真分式。把$Q$分解，相同的因式合并成幂。每个$(x-a)^k$对应$\frac{A_1}{x-a}+\frac{A_2}{(x-a)^2}+\cdots+\frac{A_k}{(x-a)^k}$，每个$(x^2+px+q)^m$对应$\frac{B_1x+C_1}{x^2+px+q}+\cdots+\frac{B_mx+C_m}{(x^2+px+q)^m}$，$\frac PQ$等于所有这些项的和，其中的常数唯一确定。这些项叫作$\frac PQ$的:term[部分分式]{id="math.calculus.partial-fraction"}（partial fractions）。

读法：一次因式上面放常数，二次因式上面放一次式。因式有几次幂，就从一次幂到最高次幂各写一项。

为什么这样设：几个简单的分式通分，会合成一个复杂的分式。它的分母由各项的分母凑成。现在要倒着走回去，所以每一项的分母都从$Q$的因式里取。

这些常数存在而且唯一，这里不证。常数的个数为什么正好够用，见第 8 题。

求常数时，两边乘以$Q$，再比较同次项的系数，或者代入几个特殊的$x$。比如设

$$
\frac1{x^2-1}=\frac A{x-1}+\frac B{x+1}.
$$

两边乘以$x^2-1$，得${1=A(x+1)+B(x-1)}$。代入${x=1}$，得${A=\frac12}$。代入${x=-1}$，得${B=-\frac12}$。

原来的分式在${x=\pm1}$处没有定义，为什么能代？乘过以后，两边都是多项式，除了这两点处处相等。多项式:term[连续]{id="math.calculus.continuous"}（continuous），所以在这两点也相等。

边界情况有两种，都是少写了项：

- 二次因式上面的分子要设成$Bx+C$，只设一个常数不够。$\frac x{x^2+1}$就写不成$\frac C{x^2+1}$。
- 重因式的每一次幂都要有一项。${\frac1{x^2(x+1)}=-\frac1x+\frac1{x^2}+\frac1{x+1}}$，里面的$-\frac1x$少不得。

### 逐项积分

:term[部分分式]{id="math.calculus.partial-fraction"}只有四种。下面把:term[积分常数]{id="math.calculus.constant-of-integration"}（constant of integration）写成$C_0$，免得和系数$C$混。前两种直接积：

$$
\begin{aligned}
\int\frac{A\,\dd x}{x-a}&=A\ln|x-a|+C_0,\\
\int\frac{A\,\dd x}{(x-a)^k}&=-\frac A{(k-1)(x-a)^{k-1}}+C_0\qquad(k\ge2).
\end{aligned}
$$

第三种是$\frac{Bx+C}{x^2+px+q}$，要先配方。${p^2-4q<0}$，所以可以记${r=\sqrt{q-\frac{p^2}4}>0}$。分母和分子分别写成

$$
\begin{aligned}
x^2+px+q&=\Bigl(x+\frac p2\Bigr)^2+r^2,\\
Bx+C&=\frac B2(2x+p)+\Bigl(C-\frac{Bp}2\Bigr).
\end{aligned}
$$

分子的两块，用下面两个式子各积各的：

$$
\Bigl[\ln\bigl(x^2+px+q\bigr)\Bigr]'=\frac{2x+p}{x^2+px+q},\qquad\Bigl[\frac1r\arctan\frac{x+\frac p2}r\Bigr]'=\frac1{\bigl(x+\frac p2\bigr)^2+r^2}.
$$

- 第一块把常数$\frac B2$提到外面，剩下的分子正好是分母的:term[导数]{id="math.calculus.derivative"}（derivative）。由:term[第一类换元法]{id="math.calculus.substitution-first-kind"}（substitution of the first kind），令${u=x^2+px+q}$，得到对数。
- 第二块的分子是常数。令${u=\frac{x+p/2}r}$，化成$\frac1r\int\frac{\dd u}{u^2+1}$，得到:term[反正切函数]{id="math.calculus.arctangent"}（arctangent）。

第四种是$\frac{Bx+C}{(x^2+px+q)^m}$（${m\ge2}$）。配方以后，用递推公式一次次降低$m$（第 5 题）。

所以每个有理函数都积得出来。它的:term[原函数]{id="math.calculus.antiderivative"}总能写成有理函数、对数和反正切的组合，是:term[初等函数]{id="math.calculus.elementary-function"}（elementary function）。真正动手时，难处常常在分解分母。

现在回答开头的问题。$x^2-1$有实根，能拆成两个一次因式，每一项都积成对数：

$$
\int\frac{\dd x}{x^2-1}=\frac12\ln|x-1|-\frac12\ln|x+1|+C_0 .
$$

$x^2+1$没有实根，拆不动，积出来就是反正切。一个符号，决定了分母有没有实根。

种群增长的那个式子，分母已经分解好了。${\frac K{y(K-y)}=\frac1y+\frac1{K-y}}$，也积成两个对数。

边界情况：分母不可约，积出来也不一定有反正切，要看分子。$\frac{2x}{x^2+1}$只积成对数$\ln(x^2+1)$。

## 几何图像

:::anim{component="function-plot"}
range: { x: [-5, 5], y: [-6, 6] }
functions:
  - expr: "(x + 5)/((x - 1)*(x + 2))"
    label: |
      $y=\frac{x+5}{(x-1)(x+2)}$
  - expr: "2/(x - 1)"
    label: |
      $y=\frac2{x-1}$
  - expr: "-1/(x + 2)"
    label: |
      $y=-\frac1{x+2}$
points:
  - { x: "c", y: "(c + 5)/((c - 1)*(c + 2))" }
  - { x: "c", y: "2/(c - 1)" }
  - { x: "c", y: "-1/(c + 2)" }
sliders:
  - name: c
    min: -4.9
    max: 4.9
    step: 0.05
    default: 2.5
    label: |
      横坐标$c$
:::

蓝色曲线是橙色、绿色两条曲线之和：

$$
\frac{x+5}{(x-1)(x+2)}=\frac2{x-1}-\frac1{x+2}.
$$

拖动$c$，蓝色曲线上圆点的高度，总是另外两个圆点的高度之和。橙色曲线只在${x=1}$处断开，绿色曲线只在${x=-2}$处断开。蓝色曲线在两处都断开，每个:term[部分分式]{id="math.calculus.partial-fraction"}只管其中的一处。

把$c$分别拖近$1$和$-2$，看看蓝色的圆点跟着哪一个走。为什么会这样，见第 8 题。

## 例题

### 例 1　分母是不同的一次因式

求$\int\frac{x+5}{x^2+x-2}\,\dd x$。

**为什么想到这么做**：分子的次数低于分母，已经是真分式。分母${x^2+x-2=(x-1)(x+2)}$，是两个不同的一次因式。所以设成$\frac A{x-1}+\frac B{x+2}$。

**推导**：两边乘以分母，得${x+5=A(x+2)+B(x-1)}$。

- 代入${x=1}$，得${6=3A}$，${A=2}$。
- 代入${x=-2}$，得${3=-3B}$，${B=-1}$。

所以

$$
\begin{aligned}
\int\frac{x+5}{x^2+x-2}\,\dd x&=\int\Bigl(\frac2{x-1}-\frac1{x+2}\Bigr)\dd x\\
&=2\ln|x-1|-\ln|x+2|+C.
\end{aligned}
$$

拆得对不对，代一个数就能查。${x=0}$时，左边的分式是$-\frac52$，右边是${-2-\frac12}$，对得上。原来看不出:term[原函数]{id="math.calculus.antiderivative"}，拆开以后每一项都是现成的。

### 例 2　分母有不可约的二次因式

求$\int\frac{x+1}{x(x^2+1)}\,\dd x$。

**为什么想到这么做**：$x^2+1$不可约，它上面的分子要设成$Bx+C$，即

$$
\frac{x+1}{x(x^2+1)}=\frac Ax+\frac{Bx+C}{x^2+1}.
$$

**推导**：两边乘以分母，得${x+1=A(x^2+1)+(Bx+C)x}$。

- 代入${x=0}$，得${A=1}$。
- 比较$x^2$的系数，得${0=A+B}$，所以${B=-1}$。
- 比较$x$的系数，得${C=1}$。

二次因式那一项是$\frac{-x+1}{x^2+1}$，再拆成两块。$\frac{-x}{x^2+1}$凑成对数，$\frac1{x^2+1}$给出:term[反正切]{id="math.calculus.arctangent"}。:term[积分常数]{id="math.calculus.constant-of-integration"}仍写成$C_0$：

$$
\begin{aligned}
\int\frac{x+1}{x(x^2+1)}\,\dd x&=\int\Bigl(\frac1x-\frac x{x^2+1}+\frac1{x^2+1}\Bigr)\dd x\\
&=\ln|x|-\frac12\ln\bigl(x^2+1\bigr)+\arctan x+C_0.
\end{aligned}
$$

一个分式积出了三项：两个对数，一个反正切。分母的一次因式给一个对数，二次因式把另外两项都给了。

## 常见误区

- 「假分式也直接按分母拆。」把$\frac{x^2}{x^2-1}$设成$\frac A{x-1}+\frac B{x+1}$，右边通分后分子最多一次，永远对不上$x^2$。要先除出$1$。
- 「不可约二次因式上面只要一个常数。」把$\frac{x+1}{x(x^2+1)}$设成$\frac Ax+\frac C{x^2+1}$，比较系数会得到矛盾。由常数项${A=1}$，由平方项${A=0}$。分子要设成$Bx+C$。
- 「$\int\frac{\dd x}{x^2+1}=\ln(x^2+1)+C$。」求导验算：${\bigl[\ln(x^2+1)\bigr]'=\frac{2x}{x^2+1}}$，多出一个$2x$。正确的是$\arctan x+C$。
