---
id: math.ode.second-order-linear
title: |
  二阶线性方程的解的结构
goal: |
  知道二阶齐次线性方程的解组成二维向量空间，并会用朗斯基行列式判断两个解是否线性无关。
prerequisites: [math.ode.linear-first-order, math.linear-algebra.vector-spaces]
minutes: 39
summary: |
  齐次方程的解组成二维向量空间，通解是两个无关解的组合。
status: reviewed
---

## 这一节要回答的问题

弹簧上有一个小球，给它拍两段录像。第一段从偏离平衡位置 1 厘米处松手。第二段从平衡位置出发，以每秒 1 厘米的速度往同一侧推出去。

现在换一种起动：先拉到这一侧 3 厘米处，再以每秒 2 厘米往回推。不解方程，也不再做实验。只把两段录像里的位移各乘一个数，再相加，能不能得到小球每一刻的位置？只有一段录像，光靠乘一个数行不行？

## 讲解

### 二阶线性方程

弹力和位移成正比、阻力和速度成正比时，小球的位移满足${my''+cy'+ky=0}$。单摆的小振动满足${\theta''+\frac gl\theta=0}$。两个方程里，未知函数和它的一阶、二阶导数都以一次的形式出现。

::anchor{id="def-second-order-linear"}
形如${y''+p(x)y'+q(x)y=g(x)}$的方程叫作:term[二阶线性方程]{id="math.ode.second-order-linear-equation"}（second-order linear equation），$p$、$q$、$g$是区间$I$上给定的函数。$g\equiv0$时叫作齐次的（homogeneous），否则叫作非齐次的（nonhomogeneous）。

读法：$y$、$y'$、$y''$各乘一个已知的函数，加起来等于一个已知的函数。齐次就是右边为$0$。

为什么这样定义：未知函数和它的导数都只以一次的形式出现，系数只依赖$x$。所以齐次方程的两个解相加，仍然是解。解乘以常数，也仍然是解。下面的结构都由此而来。

$y''$前面有系数时，看方程${a(x)y''+b(x)y'+c(x)y=d(x)}$。只要$a(x)$在$I$上处处不为零，两边就可以除以它，化成上面的样子。$y''$的系数是$1$的样子，叫作标准形式（standard form）。

边界情况：$a$在某点为零时不能这样除，那一点附近解的样子可能完全不同，见第 7 题。

::anchor{id="thm-existence-linear"}
**存在唯一性**　设$p$、$q$、$g$在区间$I$上连续，${x_0\in I}$。对任意给定的两个数$a$、$b$，方程${y''+p(x)y'+q(x)y=g(x)}$在整个$I$上有唯一的解满足${y(x_0)=a}$、${y'(x_0)=b}$。

读法：某一刻的位置和速度一定，整个运动就定了，以后的和以前的都定了。

:::proof
**证明思路**：

- 令${u=y}$、${v=y'}$。方程化成:term[一阶方程组]{id="math.ode.first-order-system"}（system of first-order equations）：${u'=v}$，${v'=g-pv-qu}$。
- 在$I$的每个有界闭子区间上，右边对$(u,v)$满足:term[利普希茨条件]{id="math.ode.lipschitz-condition"}（Lipschitz condition）。常数可以取${1+|p|+|q|}$的最大值。
- 由[方程组与高阶方程](lesson:math.ode.existence-uniqueness#thm-systems)的定理，解在$x_0$附近存在，而且唯一。
- 右边对$(u,v)$至多线性增长，所以在有界闭子区间上，解至多指数增长，不会爆破（blow-up）。道理和[一阶线性方程](lesson:math.ode.linear-first-order)第 7 题一样。
- 只要解有界，就能一段段接下去，铺满整个$I$，见[解的存在唯一性](lesson:math.ode.existence-uniqueness)。这里不细证。
:::

### 叠加原理与解空间

::anchor{id="thm-superposition"}
**:term[叠加原理]{id="math.ode.superposition-principle"}（superposition principle）**　若$y_1$、$y_2$是齐次方程${y''+py'+qy=0}$的解，则对任意常数$C_1$、$C_2$，$C_1y_1+C_2y_2$也是解。所以齐次方程在$I$上的全部解组成一个向量空间（vector space）。

读法：两个解按任何比例混在一起，还是解。

:::proof
**证明思路**：记${L[y]=y''+py'+qy}$。求导对加法和数乘都是线性的，所以

$$
L[C_1y_1+C_2y_2]=C_1L[y_1]+C_2L[y_2]=0 .
$$

$I$上的函数按逐点相加、数乘，组成一个向量空间。全部解是其中的一个子集，含有零函数，对加法和数乘封闭。所以它是一个子空间（subspace）。
:::

::anchor{id="thm-solution-space"}
**解空间是二维的**　设$p$、$q$在区间$I$上连续，则齐次方程${y''+p(x)y'+q(x)y=0}$在$I$上的解组成二维的向量空间：任取两个线性无关（linearly independent）的解$y_1$、$y_2$，每个解都能唯一地写成$C_1y_1+C_2y_2$。

读法：解有无穷多个，可只要找到两个线性无关的，就等于全找到了。

:::proof
**证明思路**：取${x_0\in I}$。由存在唯一性，有两个特别的解$\phi$、$\psi$，它们在$x_0$处的值和导数是

$$
\phi(x_0)=1,\quad\phi'(x_0)=0;\qquad\psi(x_0)=0,\quad\psi'(x_0)=1 .
$$

它们张成（span）整个解空间。任取一个解$y$，看${y(x_0)\phi+y'(x_0)\psi}$。它也是解，在$x_0$处的值和导数都和$y$相同。由唯一性，两者相等。

它们线性无关。设${C_1\phi+C_2\psi\equiv0}$。在$x_0$处取值，得${C_1=0}$。在$x_0$处取导数，得${C_2=0}$。

所以$\phi$、$\psi$是一组基（basis），维数（dimension）是$2$。二维空间里，任意两个线性无关的向量都是一组基，$y_1$、$y_2$也是。
:::

现在回答开头的问题。取${x_0=0}$，自变量$x$就是时间。第一段录像正是$\phi$，第二段正是$\psi$。

换一种起动，${y(0)=3}$，${y'(0)=-2}$，小球的位置就是${3\phi-2\psi}$。这里只用到一条：位移满足齐次线性方程。弹簧有多硬、阻力有多大，都不用知道。

只有一段录像，光靠乘一个数不够。$\phi$的倍数，在开头那一刻速度都是$0$。一开始就在动的，凑不出来。

这个小球另有一条路：方程的系数是常数，两边求导就知道，$\phi'$也是解。它在开头处值为$0$，乘上一个数就是$\psi$。系数随$x$变时，$\phi'$一般不是解，这条路就走不通了。

::anchor{id="def-fundamental-set"}
设$p$、$q$在$I$上连续。齐次方程的两个线性无关的解$y_1$、$y_2$叫作一个:term[基本解组]{id="math.ode.fundamental-set"}（fundamental set of solutions），这时$y=C_1y_1+C_2y_2$是齐次方程的:term[通解]{id="math.ode.general-solution"}（general solution）。

读法：基本解组就是解空间的一组基，别的解都由它配出来。

为什么这样定义：有了基本解组，只要定出$C_1$、$C_2$两个数，就能满足任何一组初值。它们由两个一次方程解出来。

边界情况：$\cos x$、$\sin x$是${y''+y=0}$的基本解组。$\cos x$和$2\cos x$虽然都是解，却线性相关（linearly dependent）。它们怎么组合，也得不到$\sin x$。

### 朗斯基行列式

两个函数是否线性无关，按定义要看由${C_1y_1+C_2y_2\equiv0}$能不能推出${C_1=C_2=0}$，这要看整个区间。对同一个齐次方程的两个解，只看一点就够了。

::anchor{id="def-wronskian"}
设$y_1$、$y_2$在$I$上可导。函数$W(x)=y_1(x)y_2'(x)-y_1'(x)y_2(x)$叫作$y_1$、$y_2$的:term[朗斯基行列式]{id="math.ode.wronskian"}（Wronskian），记作$W(y_1,y_2)$，它就是二阶行列式$\begin{vmatrix}y_1&y_2\\y_1'&y_2'\end{vmatrix}$。

读法：把两个函数在一点的值和导数排成一张表，交叉相乘再相减。

为什么这样定义：要${C_1y_1+C_2y_2}$在$x_0$处的值和导数都为零，就是解方程组

$$
\begin{cases}C_1y_1(x_0)+C_2y_2(x_0)=0,\\C_1y_1'(x_0)+C_2y_2'(x_0)=0.\end{cases}
$$

消去$C_2$，得${C_1W(x_0)=0}$。消去$C_1$，得${C_2W(x_0)=0}$。所以${W(x_0)\ne0}$时，方程组只有零解。${W(x_0)=0}$时，它有不全为零的解，见第 5 题。

边界情况：两个函数的次序不能随便换，换了以后$W$变号。${W(\cos x,\sin x)=\cos^2x+\sin^2x=1}$，${W(\sin x,\cos x)=-1}$。

名字里的「行列式」（determinant）见[行列式](lesson:math.linear-algebra.determinant)，这里只用到上面这个式子。

::anchor{id="thm-abel"}
**:term[阿贝尔公式]{id="math.ode.abel-formula"}（Abel's formula）**　设$p$、$q$在$I$上连续，$y_1$、$y_2$是齐次方程${y''+py'+qy=0}$在$I$上的解，$P$是$p$的一个原函数，则${W(y_1,y_2)=Ce^{-P(x)}}$，$C$是常数。所以$W$要么在$I$上处处为零，要么处处不为零；处处为零当且仅当$y_1$、$y_2$线性相关。

读法：要查两个解是否线性无关，挑最好算的一点，看$W$在那里是不是零就行。

:::proof
**证明思路**：直接求导，${W'=y_1y_2''-y_1''y_2}$。把${y_i''=-py_i'-qy_i}$代进去，含$q$的两项抵消，剩下${W'=-pW}$。这是:term[一阶线性方程]{id="math.ode.linear-first-order-equation"}（first-order linear equation），所以${W=Ce^{-P}}$。${C=0}$时$W$处处为零，否则处处不为零。

设${W(x_0)=0}$。可以挑一个系数不全为零的组合${C_1y_1+C_2y_2}$，它在$x_0$处的值和导数都为零。由唯一性，它恒为零，所以$y_1$、$y_2$线性相关。

反过来，设$y_1$、$y_2$线性相关，其中一个就是另一个的常数倍。把${y_2=ky_1}$代进去，${W=ky_1y_1'-ky_1'y_1=0}$。${y_1=ky_2}$时一样。详细的证明见第 5 题。
:::

### 非齐次方程

::anchor{id="thm-nonhomogeneous"}
**非齐次方程的解**　设$p$、$q$、$g$在$I$上连续，$y_p$是${y''+py'+qy=g}$的一个解，$y_1$、$y_2$是对应的齐次方程的:term[基本解组]{id="math.ode.fundamental-set"}。则对任意常数$C_1$、$C_2$，$y=y_p+C_1y_1+C_2y_2$都是非齐次方程的解，而且每个解都能这样写。

读法：非齐次方程的全部解，是它的一个:term[特解]{id="math.ode.particular-solution"}（particular solution）加上齐次方程的:term[通解]{id="math.ode.general-solution"}。

:::proof
**证明思路**：非齐次方程的两个解相减，右边的$g$抵消，差满足齐次方程。解空间是二维的，所以这个差等于某个${C_1y_1+C_2y_2}$。反过来，$y_p$加上齐次方程的解，代进去右边仍是$g$。
:::

这和[一阶线性方程](lesson:math.ode.linear-first-order#thm-linear-structure)的情形一样。怎样找特解，见[待定系数法](lesson:math.ode.undetermined-coefficients)和[常数变易法](lesson:math.ode.variation-of-parameters)。

## 几何图像

:::anim{component="function-plot"}
range: { x: [-6.3, 6.3], y: [-3, 3] }
functions:
  - expr: "a*cos(x) + b*sin(x)"
    label: |
      解$y=a\cos x+b\sin x$
  - expr: "a + b*x"
    label: |
      $x=0$处的切线
points:
  - { x: "0", y: "a" }
sliders:
  - name: a
    min: -2
    max: 2
    step: 0.1
    default: 1
    label: |
      $y(0)=a$
  - name: b
    min: -2
    max: 2
    step: 0.1
    default: 0.5
    label: |
      $y'(0)=b$
:::

这是${y''+y=0}$的解${y=a\cos x+b\sin x}$，相当于没有阻力的小球。$a$是$y(0)$。$b$是$y'(0)$，也就是那条切线的斜率。拖动$a$、$b$：

- ${a=1}$、${b=0}$是开头的第一段录像。${a=0}$、${b=1}$是第二段。
- $b$不变，只改$a$，曲线在${x=0}$处的那一点上下移动，切线的斜率不变。
- ${a=b=0}$时得到零解。

一对数$(a,b)$对应一个解，不多也不少。解空间是二维的，说的就是这件事。

## 例题

### 例 1　验证基本解组并解初值问题

验证${y_1=e^x}$、${y_2=e^{-2x}}$是${y''+y'-2y=0}$的:term[基本解组]{id="math.ode.fundamental-set"}。再求满足${y(0)=1}$、${y'(0)=4}$的解。

**为什么想到这么做**：先代入，验证它们是解。再用:term[朗斯基行列式]{id="math.ode.wronskian"}判断是否线性无关。最后由初值条件列出$C_1$、$C_2$的两个方程。

**推导**：代入验证，

$$
\begin{aligned}
y_1''+y_1'-2y_1&=e^x+e^x-2e^x=0,\\
y_2''+y_2'-2y_2&=4e^{-2x}-2e^{-2x}-2e^{-2x}=0.
\end{aligned}
$$

再算朗斯基行列式，

$$
W=e^x\cdot(-2e^{-2x})-e^x\cdot e^{-2x}=-3e^{-x}\ne0 .
$$

所以$y_1$、$y_2$线性无关，是基本解组。这也符合:term[阿贝尔公式]{id="math.ode.abel-formula"}：这里${p=1}$，${W=Ce^{-x}}$。

:term[通解]{id="math.ode.general-solution"}是${y=C_1e^x+C_2e^{-2x}}$。由初值，${C_1+C_2=1}$，${C_1-2C_2=4}$。解得${C_1=2}$，${C_2=-1}$。所求的解是${y=2e^x-e^{-2x}}$。

两个解各出多少，全由初值定。$x$很大时$e^{-2x}$几乎没有了，剩下的主要是$2e^x$。

### 例 2　知道一个解，求另一个

已知${y_1=e^x}$是${xy''-(x+1)y'+y=0}$（${x>0}$）的一个解，求另一个与它线性无关的解。

**为什么想到这么做**：设${y_2=vy_1}$，只差求出$v$。由商的求导法则（quotient rule），

$$
v'=\Bigl(\frac{y_2}{y_1}\Bigr)'=\frac{y_1y_2'-y_1'y_2}{y_1^2}=\frac{W}{y_1^2} .
$$

$W$可以由:term[阿贝尔公式]{id="math.ode.abel-formula"}直接写出来，这样只要再求一次原函数。

**推导**：两边除以$x$，标准形式是${y''-\bigl(1+\frac1x\bigr)y'+\frac1xy=0}$，所以${p=-1-\frac1x}$。取原函数${P=-x-\ln x}$，得${W=Ce^{x+\ln x}=Cxe^x}$，于是${v'=\frac{W}{y_1^2}=Cxe^{-x}}$。

求导可以验证，${\bigl((x+1)e^{-x}\bigr)'=-xe^{-x}}$。所以取${C=-1}$，${v=(x+1)e^{-x}}$，得到${y_2=vy_1=x+1}$。

代回原方程验证，${x\cdot0-(x+1)\cdot1+(x+1)=0}$。这时${W=-xe^x}$在${x>0}$时不为零，两个解线性无关。

手里有了一个没有零点的解，另一个就不必再猜。求两次原函数就行，先求$P$，再求$v$。

## 常见误区

- 「两个解都不是零函数，就能组成:term[基本解组]{id="math.ode.fundamental-set"}。」还要线性无关：$\cos x$和$2\cos x$就不行。
- 「:term[朗斯基行列式]{id="math.ode.wronskian"}在某一点为零，这两个函数就线性相关。」这个结论有前提：两个函数是同一个齐次方程的解，方程写成标准形式后系数连续。随便拿两个函数来，推不出，见第 8 题。
- 「非齐次方程的解也组成向量空间。」两个解之和，满足的是$g$换成$2g$的方程。非齐次方程的解，是一个:term[特解]{id="math.ode.particular-solution"}加上一个二维空间里的函数。
- 「二阶方程给一个初值就够了。」要同时给$y(x_0)$和$y'(x_0)$。只知道小球在哪里，不知道它往哪边动，定不出以后的运动。
