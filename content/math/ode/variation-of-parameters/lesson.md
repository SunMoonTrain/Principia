---
id: math.ode.variation-of-parameters
title: |
  常数变易法
goal: |
  会用常数变易法求非齐次线性方程的特解。
prerequisites: [math.ode.constant-coefficients]
minutes: 20
summary: |
  把通解里的常数换成函数，再加一个条件，就能解出特解的公式。
status: reviewed
---

## 这一节要回答的问题

${y''+y=0}$的解是${C_1\cos x+C_2\sin x}$，里面有两个常数。这两个数要是随$x$变了，得到的一般就不再是解。

右边换成$\tan x$，得到${y''+y=\tan x}$。[待定系数法](lesson:math.ode.undetermined-coefficients)（method of undetermined coefficients）对付不了它。有一个办法却对付得了，也不挑右边是什么样子：偏偏让$C_1$、$C_2$变起来。

常数一变，本来就坏了事。为什么反而能解出新的方程？该让它们怎么变？

## 讲解

### 一阶时的做法

先看[一阶线性方程](lesson:math.ode.linear-first-order)${y'+p(x)y=q(x)}$，$p$、$q$连续。对应的齐次方程（homogeneous equation）的:term[通解]{id="math.ode.general-solution"}（general solution）是$Ce^{-P(x)}$，$P$是$p$的一个原函数。

把常数$C$换成待定的函数$C(x)$，代进去。含$C(x)$本身的两项抵消，只剩

$$
C'(x)e^{-P(x)}=q(x) .
$$

$C$要是真的不变，左边就是$0$。让它变，多出来的这一项正好拿去凑$q$。由此求出$C'$，再求一次原函数，就得到$C(x)$。结果和用:term[积分因子]{id="math.ode.integrating-factor"}（integrating factor）解出的一样，那一节的第 8 题就是这件事。

### 推广到二阶

看${y''+p(x)y'+q(x)y=g(x)}$。设$y_1$、$y_2$是对应的齐次方程的:term[基本解组]{id="math.ode.fundamental-set"}（fundamental set of solutions）。照样把:term[通解]{id="math.ode.general-solution"}里的两个常数换成函数，设${y=u_1(x)y_1+u_2(x)y_2}$。求导，

$$
y'=u_1y_1'+u_2y_2'+(u_1'y_1+u_2'y_2) .
$$

现在有两个未知函数，它们只要满足一个方程，所以可以再加一个条件。加一个最省事的：要求括号里为零。这样$y'$就和$u_1$、$u_2$是常数时一样。

再求一次导，代回方程。$y_1$、$y_2$满足齐次方程，所以两个新函数没有求导的那些项都抵消，只剩

$$
u_1'y_1'+u_2'y_2'=g .
$$

::anchor{id="def-variation-of-parameters"}
把齐次方程通解里的常数换成待定的函数，设$y=u_1y_1+u_2y_2$，并要求$u_1'y_1+u_2'y_2=0$，再由方程定出$u_1'$、$u_2'$，这种求:term[特解]{id="math.ode.particular-solution"}（particular solution）的方法叫作:term[常数变易法]{id="math.ode.variation-of-parameters-method"}（variation of parameters）。

读法：样子还是齐次方程的解的样子，只是让里面的两个常数变起来。

为什么这样定义：有了附加的条件，$y'$里不出现$u_1'$、$u_2'$。再求一次导，也就不出现$u_1$、$u_2$的二阶导数。对每一个$x$，解一个二元一次方程组，就得到$u_1'$、$u_2'$，不必再解一个二阶方程。

边界情况：${g\equiv0}$时，下面的公式给出${u_1'=u_2'=0}$，两个常数就真的不变。一阶方程只有一个常数，不需要附加条件。

::anchor{id="thm-variation-formula"}
**常数变易公式**　设$p$、$q$、$g$在区间$I$上连续，$y_1$、$y_2$是齐次方程$y''+py'+qy=0$的基本解组，$W=y_1y_2'-y_1'y_2$是它们的:term[朗斯基行列式]{id="math.ode.wronskian"}（Wronskian）。取$u_1$、$u_2$，使$u_1'=-\frac{y_2g}{W}$、$u_2'=\frac{y_1g}{W}$。则$y_p=u_1y_1+u_2y_2$是$y''+py'+qy=g$在$I$上的一个特解。

读法：知道齐次方程的两个线性无关的解，再求两次原函数，就得到一个特解。$g$只要连续，是什么样子都行。

:::proof
**证明思路**：$u_1'$、$u_2'$要满足的方程组是

$$
\begin{cases}u_1'y_1+u_2'y_2=0,\\u_1'y_1'+u_2'y_2'=g.\end{cases}
$$

它的系数正好组成朗斯基行列式。由:term[阿贝尔公式]{id="math.ode.abel-formula"}（Abel's formula，见[二阶线性方程的解的结构](lesson:math.ode.second-order-linear#thm-abel)），基本解组的$W$在$I$上处处不为零。消元就得到上面两个式子。

它们在$I$上连续，所以原函数存在。$y_p$满足方程，详细的验证见第 5 题。
:::

开头的两问可以回答了。两个常数不变，左边总是$0$。让它们变，左边就多出${u_1'y_1'+u_2'y_2'}$这一项，变得合适，它正好等于$g$。怎样算合适，由公式定。

### 写成一个积分

取从$x_0$开始的变上限积分作原函数，:term[特解]{id="math.ode.particular-solution"}就合成一个积分：

$$
y_p(x)=\int_{x_0}^{x}\frac{y_1(s)y_2(x)-y_1(x)y_2(s)}{W(s)}\,g(s)\dd s .
$$

它满足${y_p(x_0)=0}$、${y_p'(x_0)=0}$，见第 6 题。

例如${y''+y=g}$。取${y_1=\cos x}$、${y_2=\sin x}$，则${W=1}$。分子正好是正弦的差角公式，

$$
y_p(x)=\int_{x_0}^{x}\sin(x-s)\,g(s)\dd s .
$$

把$x$看成时间，$g$看成外力。$s$时刻的力，到$x$时刻还留着$g(s)\sin(x-s)$这么大的影响。各个时刻的影响加起来，就是特解。这个看法在[阶跃函数、冲激与卷积](lesson:math.ode.convolution-impulse)里还会见到。

## 几何图像

:::anim{component="function-plot"}
range: { x: [-1.5, 1.5], y: [-1.5, 1.5] }
functions:
  - expr: "-cos(x) * ln(1/cos(x) + tan(x))"
    label: |
      特解$y_p$
  - expr: "(sin(c) - ln(1/cos(c) + tan(c))) * cos(x) - cos(c) * sin(x)"
    label: |
      冻结在$x=c$处的齐次解
points:
  - { x: "c", y: "-cos(c) * ln(1/cos(c) + tan(c))" }
sliders:
  - name: c
    min: -1.3
    max: 1.3
    step: 0.05
    default: 0.6
    label: |
      冻结的位置$c$
:::

一条曲线是${y''+y=\tan x}$在$\bigl(-\frac\pi2,\frac\pi2\bigr)$上的:term[特解]{id="math.ode.particular-solution"}${y_p=u_1\cos x+u_2\sin x}$，算法见例 1。另一条把$u_1$、$u_2$冻结在${x=c}$处的值上。两个系数成了常数，它就是齐次方程的一个解。

拖动$c$。两条曲线在${x=c}$处不但相交，而且相切。这是因为附加条件让$y_p'$也等于冻结以后的导数。

所以$y_p$在每一点都和齐次方程的一个解贴在一起，只是贴着的那一个随点慢慢变。「常数变易」说的就是这件事。

## 例题

### 例 1　右边是$\tan x$

求${y''+y=\tan x}$在$\bigl(-\frac\pi2,\frac\pi2\bigr)$上的一个:term[特解]{id="math.ode.particular-solution"}。

**为什么想到这么做**：照着$\tan x$的样子猜，配不平。齐次方程的:term[基本解组]{id="math.ode.fundamental-set"}$\cos x$、$\sin x$却是现成的，用常数变易公式。

**推导**：${W(\cos x,\sin x)=1}$。先求$u_1$，

$$
u_1'=-\sin x\tan x=-\frac{\sin^2x}{\cos x}=\cos x-\frac{1}{\cos x} .
$$

取${u_1=\sin x-\ln\bigl(\frac{1}{\cos x}+\tan x\bigr)}$，求导就能验证。再求$u_2$，${u_2'=\cos x\tan x=\sin x}$，取${u_2=-\cos x}$。

合起来，$\sin x\cos x$的两项抵消，

$$
y_p=u_1\cos x+u_2\sin x=-\cos x\ln\Bigl(\frac{1}{\cos x}+\tan x\Bigr) .
$$

答案里有对数，从$\tan x$的样子很难猜到。右边在${x\to\frac\pi2}$时趋于无穷，这个解却趋于$0$，图上也看得出来。

### 例 2　变系数的方程

设${x>0}$。已知${y_1=x}$、${y_2=x^2}$是${x^2y''-2xy'+2y=0}$的:term[基本解组]{id="math.ode.fundamental-set"}。求${x^2y''-2xy'+2y=x^3}$的一个:term[特解]{id="math.ode.particular-solution"}。

**为什么想到这么做**：:term[常数变易法]{id="math.ode.variation-of-parameters-method"}只要知道基本解组，不要求系数是常数。但公式里的$g$是标准形式的右边，$y''$的系数要是$1$。所以先把方程两边除以$x^2$。

**推导**：标准形式是${y''-\frac2xy'+\frac2{x^2}y=x}$，所以${g=x}$，不是$x^3$。:term[朗斯基行列式]{id="math.ode.wronskian"}是${W=x\cdot2x-1\cdot x^2=x^2}$。代入公式，

$$
u_1'=-\frac{x^2\cdot x}{x^2}=-x,\qquad u_2'=\frac{x\cdot x}{x^2}=1 .
$$

取${u_1=-\frac{x^2}{2}}$，${u_2=x}$，得${y_p=-\frac{x^3}{2}+x^3=\frac{x^3}{2}}$。代回验证，

$$
x^2\cdot3x-2x\cdot\frac{3x^2}{2}+2\cdot\frac{x^3}{2}=x^3 .
$$

要是忘了先化成标准形式，拿$x^3$当$g$，就会算出$\frac{x^5}{12}$。代回去得到$x^5$，不是$x^3$。最后这一步验证，正好能查出这种错。

## 常见误区

- 「公式里的$g$就是原方程的右边。」$y''$的系数不是$1$时不对。要先化成标准形式，$g$是那时的右边，见例 2。
- 「附加条件${u_1'y_1+u_2'y_2=0}$是从方程推出来的。」它是我们自己加的。换一个条件会怎样，见第 7 题。
- 「求原函数时没写任意常数，:term[特解]{id="math.ode.particular-solution"}就错了。」不会错。常数多带来的是${C_1y_1+C_2y_2}$，它是齐次方程的解，加不加都是特解。
- 「:term[常数变易法]{id="math.ode.variation-of-parameters-method"}只能用于常系数方程。」只要知道齐次方程的:term[基本解组]{id="math.ode.fundamental-set"}就能用，见例 2。系数是常数时，由:term[特征方程]{id="math.ode.characteristic-equation"}（characteristic equation）就能写出基本解组。系数不是常数时，它不一定写得出来，难处在这里。
