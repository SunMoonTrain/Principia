---
id: math.ode.frobenius
title: |
  弗罗贝尼乌斯方法与贝塞尔方程
goal: |
  会在正则奇点附近用弗罗贝尼乌斯方法求解，并由此得到贝塞尔函数。
prerequisites: [math.ode.series-solutions]
minutes: 29
summary: |
  正则奇点附近试$x^r\sum a_nx^n$；指标方程定出$r$，得到贝塞尔函数。
status: reviewed
---

## 这一节要回答的问题

在圆鼓的正中敲一下，鼓面一圈圈地上下振动。看其中只含一个频率的那种振动。离鼓心$x$处的振幅记作$y(x)$，正负表示往哪一侧动。适当选取长度单位，它满足${x^2y''+xy'+x^2y=0}$，推导见[圆膜振动与贝塞尔函数](lesson:math.pde.bessel-functions)。

二阶方程本来要给两个条件，$y(0)$和$y'(0)$。这个方程却只要规定鼓心的振幅${y(0)=1}$，整个鼓面的形状就全定了。$y'(0)$不用给，也不能随便给。另一个条件到哪里去了？

原因就在鼓心。${x=0}$处，$y''$的系数是零，那里是方程的:term[奇点]{id="math.ode.singular-point"}（singular point）。解写成幂级数（power series）的那条定理，在这里用不上。

奇点附近的解是什么样子？还能不能一个系数一个系数地算出来？

## 讲解

### 正则奇点

最简单的有:term[奇点]{id="math.ode.singular-point"}的方程是${x^2y''+axy'+by=0}$（${x>0}$）。两个常数$a$、$b$不全为零。$x^r$每求一次导降一次幂，方程里又正好乘回一个$x$，所以试${y=x^r}$。代进左边，得

$$
\bigl(r(r-1)+ar+b\bigr)x^r .
$$

$x^r$是解，当且仅当$r$满足二次方程${r(r-1)+ar+b=0}$。它的根常常不是非负整数，这时$x^r$在$0$处不是幂级数。这就是[常系数齐次线性方程](lesson:math.ode.constant-coefficients)第 6 题的欧拉方程（Cauchy–Euler equation）。

有些方程在奇点附近很像它，也就可以照它来猜解的样子。

::anchor{id="def-regular-singular-point"}
设$0$是${y''+P(x)y'+Q(x)y=0}$的奇点。如果$xP(x)$和$x^2Q(x)$在$0$附近都能写成收敛的幂级数，就说$0$是这个方程的:term[正则奇点]{id="math.ode.regular-singular-point"}（regular singular point）。

读法：系数在奇点处有毛病，可是毛病不重。$P$只要乘上$x$就好了。$Q$只要乘上$x^2$就好了。

为什么这样定义：记${p=xP}$、${q=x^2Q}$，方程两边乘$x^2$，写成

$$
x^2y''+xp(x)y'+q(x)y=0 .
$$

记${p_0=p(0)}$，${q_0=q(0)}$。$p$、$q$是幂级数，在$0$附近接近这两个常数。所以方程就像上面那个最简单的方程，两个常数系数换成了$p_0$和$q_0$。

在别的点$x_0$处同样定义，把$x$换成$x-x_0$。

拿开头的方程来看。系数是多项式时，先约去公因子，见[幂级数解法](lesson:math.ode.series-solutions#def-ordinary-point)。约去一个$x$，剩下${xy''+y'+xy=0}$。首项系数$x$在鼓心处仍是零，所以那里真的是奇点。

这里${p=1}$，${q=x^2}$，所以它是正则奇点。

边界情况：${x^2y''+y'+y=0}$在$0$处，${xP=\frac1x}$不是幂级数。$0$是奇点，但不是正则奇点。

### 弗罗贝尼乌斯方法

$p$、$q$都是常数时，解是$x^r$。它们不是常数时，就在$x^r$后面乘上一个幂级数来修正。

::anchor{id="def-frobenius"}
设$0$是${x^2y''+xp(x)y'+q(x)y=0}$的:term[正则奇点]{id="math.ode.regular-singular-point"}，$p$、$q$是幂级数，${p_0=p(0)}$，${q_0=q(0)}$。试形如${y=x^r\sum_{n=0}^{\infty}a_nx^n}$（$a_0\ne0$，$x>0$）的解，代入方程求$r$和各个$a_n$，这种方法叫作:term[弗罗贝尼乌斯方法]{id="math.ode.frobenius-method"}（Frobenius method）。最低次幂的系数给出的方程${r(r-1)+p_0r+q_0=0}$叫作:term[指标方程]{id="math.ode.indicial-equation"}（indicial equation）。

读法：先定出解在$0$附近像$x$的哪一次方，再一项一项地修正。

为什么这样定义：代入以后，最低次幂是$x^r$，它的系数是${a_0\bigl(r(r-1)+p_0r+q_0\bigr)}$。${a_0\ne0}$，所以$r$必须满足指标方程。定了$r$，再比较更高次幂的系数，就得到各个$a_n$的:term[递推公式]{id="math.ode.recurrence-relation"}（recurrence relation）。

边界情况：$p$、$q$都是常数时，指标方程的每个根直接给出解$x^r$，不用再修正。

::anchor{id="thm-frobenius"}
**弗罗贝尼乌斯定理**　设$0$是正则奇点，$p$、$q$的幂级数在${|x|<R}$里收敛，指标方程有两个实根${r_1\ge r_2}$。则方程在${0<x<R}$上有一个解${y_1=x^{r_1}\sum_{n=0}^{\infty}a_nx^n}$（$a_0=1$）。若$r_1-r_2$不是整数，还有一个与它线性无关的解${x^{r_2}\sum_{n=0}^{\infty}b_nx^n}$（$b_0=1$）。$r_1-r_2$是整数（包括$0$）时，与它线性无关的解里可能含有$\ln x$乘$y_1$的一项，${r_1=r_2}$时一定含有。

$r_1-r_2$是整数时，第二个解的样子可以写得更细：

- ${r_1=r_2}$时，它形如${y_1\ln x+x^{r_1}\sum_{n=1}^{\infty}b_nx^n}$。
- $r_1-r_2$是正整数时，它形如${Cy_1\ln x+x^{r_2}\sum_{n=0}^{\infty}b_nx^n}$（$b_0=1$）。$C$是常数，可能是$0$。

读法：较大的根总给出一个解。较小的根不一定。两根之差是正整数时，第二个解里可能出现$\ln x$。两根相等时，一定出现。

指标方程的根也可能是一对复数，这里不讲。

:::proof
**证明思路**：记${F(r)=r(r-1)+p_0r+q_0}$。又设${p=\sum p_jx^j}$，${q=\sum q_jx^j}$。代入以后，令$x^{r+n}$的系数为零，得

$$
F(r+n)a_n=-\sum_{k=0}^{n-1}\bigl((r+k)p_{n-k}+q_{n-k}\bigr)a_k .
$$

只要$F(r+n)$不是零，就能由前面的系数算出$a_n$。

- 取${r=r_1}$。$r_1$是较大的根，$r_1+n$比它还大，不会是$F$的根。所以每个$a_n$都算得出来。
- 取${r=r_2}$，设两根不相等。$r_2+n$是$F$的根，只能是它等于$r_1$。$r_1-r_2$不是整数时，这不会发生。
- 设${r_1-r_2=N}$是正整数。这时${F(r_2+N)=0}$，算到第$N$步可能卡住。对数项就从这里来。
- 两根相等时，$r_1$、$r_2$给出的是同一个解，另一个要另找。它为什么带$\ln x$，见第 7 题。

级数的收敛和:term[常点]{id="math.ode.ordinary-point"}（ordinary point）的情形相仿，第二个解的样子也要另证，这里都不证。
:::

### 贝塞尔方程

圆形鼓面的振动、圆柱里的热传导，都会遇到下面的方程。开头的方程是${\nu=0}$的情形。

::anchor{id="def-bessel"}
方程${x^2y''+xy'+(x^2-\nu^2)y=0}$（$\nu\ge0$）叫作:term[贝塞尔方程]{id="math.ode.bessel-equation"}（Bessel's equation）。${\nu=n}$是非负整数时，它在$0$处有界的解${J_n(x)=\sum_{k=0}^{\infty}\frac{(-1)^k}{k!\,(k+n)!}\bigl(\frac x2\bigr)^{2k+n}}$叫作$n$阶:term[贝塞尔函数]{id="math.ode.bessel-function"}（Bessel function）。

读法：$J_n$在$0$附近像$x^n$的倍数，后面隔一次幂加一项修正。

为什么这样定义：这里${p=1}$，${q=x^2-\nu^2}$，$0$是:term[正则奇点]{id="math.ode.regular-singular-point"}。:term[指标方程]{id="math.ode.indicial-equation"}是${r^2-\nu^2=0}$，根是$\pm\nu$。取${r=n}$，比较系数，得${a_1=0}$。${m\ge2}$时，

$$
a_m=-\frac{a_{m-2}}{m(m+2n)} .
$$

取${a_0=\frac{1}{2^nn!}}$，就得到上面的级数。这是习惯的取法。

为什么只提有界的解：由上面写出的样子，另一个线性无关的解在$0$处是无界的。${n=0}$时它含$\ln x$。${n\ge1}$时它在$0$附近像$x^{-n}$。所以$0$处有界的解，都是$J_n$的倍数。

鼓心的振幅是有限的，这类物理问题里就只留下$J_n$。

边界情况：$\nu$不是整数时，级数里的$n$换成$\nu$。这时$(k+\nu)!$没有意义，换成:term[伽马函数]{id="math.analysis.gamma-function"}（gamma function）的值$\Gamma(k+\nu+1)$。

## 几何图像

:::anim{component="function-plot"}
range: { x: [0, 20], y: [-1, 1.2] }
functions:
  - expr: "sum(k, 0, N, (-1)^k * (x/2)^(2*k) / prod(j, 1, k, j)^2)"
    label: |
      部分和$\sum_{k=0}^{N}\frac{(-1)^k}{(k!)^2}\bigl(\frac x2\bigr)^{2k}$
sliders:
  - name: N
    min: 0
    max: 40
    step: 1
    default: 6
    label: |
      保留到第$N$项
:::

这是$J_0$的部分和。拖动$N$：项数越多，曲线在越来越宽的范围里稳定下来。${N=28}$以后，整个画面里的曲线都不再变化。

曲线从鼓心处的$1$出发，起步是水平的。往外走，$J_0$像一个振幅慢慢变小的余弦。相邻零点的间隔越来越接近$\pi$，但不是等间隔的。这些零点对应鼓面上不动的圆圈。

## 例题

### 例 1　两个指数

求${2x^2y''+xy'-(x+1)y=0}$在$0$附近的:term[指标方程]{id="math.ode.indicial-equation"}的根，并写出较大的根对应的解的前三项。

**为什么想到这么做**：两边除以$2$，得${x^2y''+\frac12xy'-\frac{1+x}{2}y=0}$。这里${p=\frac12}$，${q=-\frac{1+x}{2}}$，都是多项式。所以$0$是:term[正则奇点]{id="math.ode.regular-singular-point"}，用:term[弗罗贝尼乌斯方法]{id="math.ode.frobenius-method"}。

**推导**：${p_0=\frac12}$，${q_0=-\frac12}$，指标方程是

$$
r(r-1)+\tfrac12r-\tfrac12=0,\qquad\text{即}\quad(2r+1)(r-1)=0 .
$$

根是$1$和$-\frac12$。它们的差$\frac32$不是整数，所以两个根各给一个解。

把${y=\sum a_nx^{n+r}}$代入原方程，令$x^{n+r}$的系数为零，得

$$
\bigl(2(n+r)^2-(n+r)-1\bigr)a_n=a_{n-1}\qquad(n\ge1).
$$

取较大的根${r=1}$，括号里是$n(2n+3)$，所以${a_n=\frac{a_{n-1}}{n(2n+3)}}$。取${a_0=1}$，得${a_1=\frac15}$，${a_2=\frac1{70}}$。解是

$$
y_1=x\Bigl(1+\frac x5+\frac{x^2}{70}+\cdots\Bigr).
$$

$x$很小时，$y_1$几乎就是$x$。另一个解在$0$附近像$x^{-1/2}$，趋于无穷。所以这个方程在$0$处有界的解，也只有$y_1$的倍数。

### 例 2　$J_0$的级数

用:term[弗罗贝尼乌斯方法]{id="math.ode.frobenius-method"}求${x^2y''+xy'+x^2y=0}$在$0$处有界的解。

**为什么想到这么做**：这是开头的鼓面方程，也就是${\nu=0}$的:term[贝塞尔方程]{id="math.ode.bessel-equation"}。${p_0=1}$，${q_0=0}$。:term[指标方程]{id="math.ode.indicial-equation"}是${r^2=0}$，有重根$0$。它只给出一个弗罗贝尼乌斯解，先把这个解求出来。

**推导**：代入${y=\sum_{n=0}^{\infty}a_nx^n}$，两部分分别是

$$
x^2y''+xy'=\sum_{n=1}^{\infty}n^2a_nx^n,\qquad x^2y=\sum_{n=2}^{\infty}a_{n-2}x^n .
$$

比较$x^1$的系数，得${a_1=0}$。${n\ge2}$时，${a_n=-\frac{a_{n-2}}{n^2}}$。所以奇数项都是零。取${a_0=1}$，偶数项依次是

$$
a_2=-\frac14,\qquad a_4=\frac{1}{4\cdot16},\qquad\dots,\qquad a_{2k}=\frac{(-1)^k}{4^k(k!)^2} .
$$

这就是$J_0$的级数：

$$
J_0(x)=\sum_{k=0}^{\infty}\frac{(-1)^k}{(k!)^2}\Bigl(\frac x2\Bigr)^{2k} .
$$

另一个解含$\ln x$，在$0$处无界。所以有界的解都是$J_0$的倍数。鼓心的振幅定为$1$，就只剩$J_0$。

开头少掉的那个条件，就在「有界」两个字里。它排除了含$\ln x$的解。$y'(0)$也由不得我们：${a_1=0}$说的就是${y'(0)=0}$，这是方程自己定下的。

形状既然定了，数也就算得出来。${x=1}$处的振幅约是

$$
1-\frac14+\frac1{64}-\frac1{2304}\approx0.765 ,
$$

也就是鼓心的$76.5\%$左右。

## 常见误区

- 「:term[奇点]{id="math.ode.singular-point"}附近一定没有像样的解。」:term[正则奇点]{id="math.ode.regular-singular-point"}附近有形如$x^r\sum a_nx^n$的解，$r$可以不是整数。例 1 的$y_1$就是一个。
- 「:term[指标方程]{id="math.ode.indicial-equation"}有两个实根，就总给出两个线性无关的弗罗贝尼乌斯解。」两根相等时，只有一个，第二个解带$\ln x$。两根之差是正整数时，第二个解也可能要带$\ln x$。
- 「$J_0$的零点是等间隔的。」相邻零点的间隔只是越来越接近$\pi$。
- 「$a_0$可以取$0$。」${a_0\ne0}$是规定。否则最低次幂就不是$x^r$，指标方程也推不出来。
