---
id: math.calculus-of-variations.several-functions
title: |
  多个未知函数与高阶导数
goal: |
  会对含多个未知函数或高阶导数的泛函写出欧拉-拉格朗日方程组。
prerequisites: [math.calculus-of-variations.euler-lagrange]
minutes: 24
summary: |
  每个未知函数各有一个方程；含$y''$时一般是四阶的欧拉-泊松方程。
status: reviewed
---

## 这一节要回答的问题

从前造船画曲线，用的是一根有弹性的细木条。拿重物把它压在几个点上，让它自己弯好，再照着描下来。弯得不厉害时，相邻两个压点之间，木条的形状可以当成一个三次多项式。木条不会算，为什么偏偏是三次？

木条停在弯曲能量最小的形状上，这个能量里出现二阶导数（second derivative）$y''$。要描述空间里的曲线，又得有两个函数$y(x)$、$z(x)$。

:term[泛函]{id="math.calculus-of-variations.functional"}（functional）含几个未知函数或高阶导数（higher-order derivative）时，:term[欧拉-拉格朗日方程]{id="math.calculus-of-variations.euler-lagrange-equation"}（Euler–Lagrange equation）变成什么样？端点上又要给几个条件？

## 讲解

### 几个未知函数

先看空间里的曲线，写成两个函数$y(x)$、$z(x)$。它两端固定在${A=(a,y_a,z_a)}$和${B=(b,y_b,z_b)}$。它的长度是${\int_a^b\sqrt{1+y'^2+z'^2}\,\dd x}$，未知的是两个函数。

一般地，设

$$
J[y_1,\dots,y_n]=\int_a^bF\bigl(x,y_1,\dots,y_n,y_1',\dots,y_n'\bigr)\dd x ,
$$

每个$y_k$的两端都给定。

::anchor{id="thm-el-system"}
**定理（:term[欧拉-拉格朗日方程组]{id="math.calculus-of-variations.euler-lagrange-equation"}）**　设$F$有连续的二阶偏导数（partial derivative），$y_1,\dots,y_n$有连续的二阶导数，两端的值都给定。如果$J$在$(y_1,\dots,y_n)$处取局部极值，那么${F_{y_k}-\dv{}{x}F_{y_k'}=0}$，${k=1,\dots,n}$。

读法：有几个未知函数，就有几个方程。变动哪一个，就得到哪一个的方程，写法和只有一个未知函数时一样。

:::proof
**证明思路**：只把第$k$个函数换成$y_k+\varepsilon\eta$，其余不动。这时$J$成了只含一个未知函数的:term[泛函]{id="math.calculus-of-variations.functional"}。照[第一变分与欧拉-拉格朗日方程](lesson:math.calculus-of-variations.euler-lagrange)的推导，就得到第$k$个方程。
:::

边界情况：上面要求各个$y_k$能各自独立地变动。如果它们之间有:term[完整约束]{id="math.calculus-of-variations.holonomic-constraint"}（holonomic constraint），例如曲线必须落在一张曲面上，一般就不能只动一个。那要用乘子（multiplier），见[约束在曲面上的变分问题](lesson:math.calculus-of-variations.holonomic-constraints)。

$n$个方程一般各是二阶的，解里共有$2n$个任意常数。两端的条件也是$2n$个，个数正好对得上。

$F$不含某个$y_k$时，对应的方程积分一次，就是${F_{y_k'}=C}$。它是一个:term[首次积分]{id="math.calculus-of-variations.first-integral"}（first integral）。

分析力学里的:term[哈密顿原理]{id="physics.analytical-mechanics.hamiltons-principle"}（Hamilton's principle）用的就是这个定理。那里把$x$换成时间，把$y_k$换成描述位置的坐标，见[哈密顿原理](lesson:physics.analytical-mechanics.hamiltons-principle)。

### 含二阶导数

开头的细木条弯得越厉害，储存的能量越多。弯得不厉害时，能量近似正比于$\int y''^2\,\dd x$。弹性梁（elastic beam）也是这样，见[梁的弯曲与扭转](lesson:physics.continuum-mechanics.beam-bending#thm-bending-energy)。

这类:term[泛函]{id="math.calculus-of-variations.functional"}写成${J[y]=\int_a^bF(x,y,y',y'')\,\dd x}$。比较的函数，两端的$y$给定，两端的斜率$y'$也给定。所以变动$\eta$在两端满足${\eta=\eta'=0}$，并且要有连续的二阶导数。比较两个函数的远近时，也要算上二阶导数的差。

:term[第一变分]{id="math.calculus-of-variations.first-variation"}（first variation）是

$$
\delta J=\int_a^b\bigl(F_y\eta+F_{y'}\eta'+F_{y''}\eta''\bigr)\dd x .
$$

第二项分部积分（integration by parts）一次，得到$-\int_a^b\bigl(\dv{}{x}F_{y'}\bigr)\eta\,\dd x$。第三项分部积分两次：

$$
\int_a^bF_{y''}\eta''\,\dd x=\Bigl[F_{y''}\eta'-\Bigl(\dv{}{x}F_{y''}\Bigr)\eta\Bigr]_a^b+\int_a^b\frac{\dd^2}{\dd x^2}F_{y''}\,\eta\,\dd x .
$$

两端${\eta=\eta'=0}$，方括号为零。合起来，

$$
\delta J=\int_a^b\Bigl(F_y-\dv{}{x}F_{y'}+\frac{\dd^2}{\dd x^2}F_{y''}\Bigr)\eta\,\dd x .
$$

最后用:term[变分法基本引理]{id="math.calculus-of-variations.fundamental-lemma"}（fundamental lemma of the calculus of variations）。这里的$\eta$比引理里要求得多，要有连续的二阶导数，两端的$\eta'$还要为零。引理照样成立：证明它的「小鼓包」${(x-x_0+r)^2(x_0+r-x)^2}$，把两个平方都换成立方，就满足这些要求。

::anchor{id="thm-euler-poisson"}
**定理（:term[欧拉-泊松方程]{id="math.calculus-of-variations.euler-poisson-equation"}，Euler–Poisson equation）**　设$F$有连续的三阶偏导数，$y$有连续的四阶导数，两端的$y$、$y'$都给定。如果${J[y]=\int_a^bF(x,y,y',y'')\,\dd x}$在$y$处取局部极值，那么${F_y-\dv{}{x}F_{y'}+\frac{\dd^2}{\dd x^2}F_{y''}=0}$。

读法：先对$y$、$y'$、$y''$各求一次偏导数。这三项再依次对$x$求导零次、一次、两次，符号一正一负地交替。每分部积分一次，就变一次号。

${F_{y''y''}\ne0}$时这是四阶方程，解里有四个任意常数。两端的$y$、$y'$正好是四个条件。

边界情况：如果两端只给定$y$、不给定$y'$，上面方括号里的$F_{y''}\eta'$就不再消失。这时两端要另外满足${F_{y''}=0}$，证明见第 5 题。

含更高阶导数时规律相同：$y^{(m)}$的那一项带$(-1)^m\frac{\dd^m}{\dd x^m}$。

## 几何图像

:::anim{component="function-plot"}
range: { x: [0, 1], y: [-0.2, 1.2] }
functions:
  - expr: "2*x^2 - x^3"
    label: |
      $y=2x^2-x^3$
  - expr: "2*x^2 - x^3 + a*x^2*(1-x)^2"
    label: |
      $y+a\,x^2(1-x)^2$
  - expr: "x"
    label: |
      在$(1,1)$处的切线$y=x$
sliders:
  - name: a
    min: -6
    max: 6
    step: 0.25
    default: 3
    label: |
      变动的幅度$a$
:::

:::anim{component="function-plot"}
range: { x: [-6, 6], y: [0, 34] }
functions:
  - expr: "4 + 0.8*x^2"
    label: |
      $\int_0^1y''^2\,\dd x$，横轴是$a$
points:
  - { x: "a", y: "4 + 0.8*a^2" }
sliders:
  - name: a
    min: -6
    max: 6
    step: 0.25
    default: 3
    label: |
      变动的幅度$a$
:::

两张图对应例 2，两端的高度和斜率都给定。曲线${y=2x^2-x^3}$在原点处与横轴相切，在$(1,1)$处与直线${y=x}$相切。

加上的$x^2(1-x)^2$，在两端的值和斜率都是零，所以变动后的曲线满足同样的四个条件。下图是弯曲能量随$a$的变化，最低点在${a=0}$。

## 例题

### 例 1　空间中的最短曲线

空间里两端固定在$A$、$B$的曲线，照讲解写成两个函数。求长度的:term[极值曲线]{id="math.calculus-of-variations.extremal"}（extremal）。

**为什么想到这么做**：${F=\sqrt{1+y'^2+z'^2}}$只含两个导数，不含$y$、$z$。两个方程都能积分一次，得到两个:term[首次积分]{id="math.calculus-of-variations.first-integral"}。

**推导**：两个首次积分是

$$
F_{y'}=\frac{y'}{\sqrt{1+y'^2+z'^2}}=C_1,\qquad F_{z'}=\frac{z'}{\sqrt{1+y'^2+z'^2}}=C_2 .
$$

两式平方相加，

$$
\frac{y'^2+z'^2}{1+y'^2+z'^2}=C_1^2+C_2^2 .
$$

所以${y'^2+z'^2}$是常数，根号也是常数。再看两个首次积分，$y'$、$z'$就各是常数。

极值曲线是直线，两个投影$y(x)$、$z(x)$都是一次函数。多了一个方向可以走，最短路的候选仍旧只有直线。它确实最短，把[泛函与变分问题](lesson:math.calculus-of-variations.functionals)例 2 的不等式添上一项就能证。

### 例 2　弯曲能量最小的曲线

细木条的一段，两端的高度和斜率都给定：${y(0)=y'(0)=0}$，${y(1)=y'(1)=1}$。求${J[y]=\int_0^1y''^2\,\dd x}$的:term[极值曲线]{id="math.calculus-of-variations.extremal"}，并说明它使$J$最小。

**为什么想到这么做**：被积函数含$y''$，用:term[欧拉-泊松方程]{id="math.calculus-of-variations.euler-poisson-equation"}。$F$只依赖$y''$，方程会很简单。四个端点条件，正好定出四阶方程的四个常数。

**推导**：${F_y=F_{y'}=0}$，${F_{y''}=2y''}$，方程是${2y''''=0}$。所以$y$是三次多项式${y=c_3x^3+c_2x^2+c_1x+c_0}$。

左端的两个条件给出${c_0=c_1=0}$。右端的两个条件给出

$$
c_3+c_2=1,\qquad 3c_3+2c_2=1 .
$$

解得${c_3=-1}$，${c_2=2}$，即${y=2x^2-x^3}$。

再看它是不是最小。任取两端${\eta=\eta'=0}$的$\eta$，

$$
J[y+\eta]=J[y]+2\int_0^1y''\eta''\,\dd x+\int_0^1\eta''^2\,\dd x .
$$

中间一项分部积分两次，等于${2\int_0^1y''''\eta\,\dd x=0}$。最后一项不小于零，所以${J[y+\eta]\ge J[y]}$。最小值是${J[y]=\int_0^1(4-6x)^2\,\dd x=4}$。

这就回答了开头的问题。能量是二阶导数的平方，分部积分两次，方程成了「四阶导数为零」。满足它的函数，就是次数不超过三的多项式。木条自重不计，相邻两个压点之间就不受别的力，停在能量最小处，形状正是这样。

工程上画图用的样条（spline），常取每两个相邻点之间都是三次多项式，道理就在这里。

## 常见误区

- 「有几个未知函数时，对其中一个求变分就够了。」每个函数都要单独变动一次，有几个未知函数就有几个方程。少一个，解就定不下来。
- 「含$y''$的:term[泛函]{id="math.calculus-of-variations.functional"}，只要固定两端的$y$。」:term[欧拉-泊松方程]{id="math.calculus-of-variations.euler-poisson-equation"}一般是四阶的，还需要两个条件。给定两端的$y'$是一种。不给定时，由取极值自动补上端点的条件。
- 「方程组里方程的个数等于未知函数的个数，所以解总能由端点条件唯一定出。」不一定。曲线写成参数形式$x(t)$、$y(t)$时，长度的两个方程并不独立，端点条件就定不下解，见第 6 题。
