---
id: math.ode.first-order-systems
title: |
  一阶线性方程组
goal: |
  会把高阶方程化成一阶方程组，并写成$\vb{x}'=A\vb{x}$的矩阵形式。
prerequisites: [math.ode.constant-coefficients, math.linear-algebra.matrices]
minutes: 40
summary: |
  状态排成向量，方程写成$\vb x'=A\vb x$；齐次方程组的解组成$n$维空间。
status: reviewed
---

## 这一节要回答的问题

两个物块用三根弹簧串在两堵墙之间，左右晃动。某一刻拍下一张照片，两个物块都恰好在平衡位置上。一秒以后，它们在哪里？

照片回答不了。它们也许一直静止，也许正飞快地冲过平衡位置。那么除了照片，还要再记下几个数，才能定下以后的运动？

麻烦还不止这一处。每个物块的加速度，都取决于两个物块的位置，两个方程缠在一起。能不能只用一张数表，写清楚「现在怎样」决定「接下来怎样变」？

## 讲解

### 一阶方程组

先看一个物块。适当选取单位，弹簧振子满足${y''=-y}$。只知道位移$y$，说不出它下一刻往哪边走，见[微分方程与方向场](lesson:math.ode.what-is-ode)第 8 题。把速度${v=y'}$也当作未知函数，方程就成了两个：

$$
y'=v,\qquad v'=-y .
$$

右边只用到此刻的$y$和$v$。知道了这两个数，就知道它们各自变化得多快。

::anchor{id="def-system"}
$n$个未知函数$x_1(t),\dots,x_n(t)$满足的一组方程${x_i'=f_i(t,x_1,\dots,x_n)}$（$i=1,\dots,n$）叫作:term[一阶方程组]{id="math.ode.first-order-system"}（system of first-order equations）。把未知函数排成向量${\vb x=(x_1,\dots,x_n)}$，它写成${\vb x'=\vb f(t,\vb x)}$。再给定${\vb x(t_0)=\vb x_0}$，就是方程组的:term[初值问题]{id="math.ode.initial-value-problem"}（initial value problem）。

读法：$\vb x$记下系统此刻的全部状态。状态变化得多快，由此刻的时间和状态决定。

为什么这样定义：它和一个方程${y'=f(t,y)}$是同一个意思，只是数$y$换成了向量$\vb x$。以前的许多结论因此可以照搬。

比如存在唯一性。设$\vb f$连续，对$\vb x$又满足[方程组与高阶方程](lesson:math.ode.existence-uniqueness#thm-systems)里的:term[利普希茨条件]{id="math.ode.lipschitz-condition"}（Lipschitz condition）。这时初值问题在$t_0$附近有唯一的解。这个条件是充分的，不是必要的：它不满足时，解也可能唯一。

边界情况：${n=1}$时就是以前的一阶方程。

### 高阶方程化成方程组

上面对${y''=-y}$的做法，对每个解出了最高阶导数的方程都行。

::anchor{id="thm-reduction"}
**高阶方程化成方程组**　令${x_1=y}$、${x_2=y'}$、…、${x_n=y^{(n-1)}}$，$n$阶方程${y^{(n)}=g(t,y,y',\dots,y^{(n-1)})}$就化成:term[一阶方程组]{id="math.ode.first-order-system"}${x_1'=x_2}$、…、${x_{n-1}'=x_n}$、${x_n'=g(t,x_1,\dots,x_n)}$。方程的解$y$和方程组的解$\vb x$通过${\vb x=(y,y',\dots,y^{(n-1)})}$一一对应。

读法：一个$n$阶方程，和一个有$n$个未知函数的一阶方程组，是同一个问题的两种写法。

:::proof
**证明思路**：设$y$是方程的解，照上面的方式排出$\vb x$。前$n-1$个方程只是记号的定义，最后一个就是原方程。所以$\vb x$满足方程组。

反过来，设$\vb x$满足方程组，令${y=x_1}$。前$n-1$个方程依次给出

$$
x_2=y',\quad x_3=y'',\quad\dots,\quad x_n=y^{(n-1)} .
$$

代进最后一个方程，它就是$y$满足的$n$阶方程。

初值也一一对应。$n$阶方程的$n$个初值，正是$\vb x(t_0)$的各个分量。
:::

例如${y''+p(t)y'+q(t)y=g(t)}$化成

$$
x_1'=x_2,\qquad x_2'=-q(t)x_1-p(t)x_2+g(t) .
$$

几个高阶方程连在一起时也一样。每个未知函数和它的各阶导数都当作新的未知函数，只有最高阶的导数除外。例 1 就是这样。

### 矩阵形式与解的结构

上面那个二阶方程化成的方程组，右边对$x_1$、$x_2$都是一次的。这样的方程组可以用矩阵写成一个式子。

::anchor{id="def-linear-system"}
右边对$\vb x$是线性的方程组${\vb x'=A(t)\vb x+\vb g(t)}$叫作:term[一阶线性方程组]{id="math.ode.first-order-linear-system"}（first-order linear system），其中$A(t)$是$n\times n$的矩阵，每个元素是$t$的函数，$\vb g(t)$是:term[向量值函数]{id="math.vector-calculus.vector-valued-function"}（vector-valued function）。${\vb g\equiv\vb 0}$时叫作齐次的（homogeneous）。

读法：状态的变化率，等于一张数表乘以状态，再加上一个和状态无关的项。

为什么这样定义：$A\vb x$的第$i$个分量，正是第$i$个方程右边的线性部分。$n$个方程就压成了一个式子。上面那个二阶方程写出来是

$$
\vb x'=\begin{pmatrix}0&1\\-q&-p\end{pmatrix}\vb x+\begin{pmatrix}0\\g\end{pmatrix}.
$$

边界情况：$A$是常数矩阵、$\vb g$恒为零时，得到常系数的齐次方程组${\vb x'=A\vb x}$。它的解法见[用特征值解线性方程组](lesson:math.ode.eigen-solutions)。

::anchor{id="thm-linear-system-space"}
**解的结构**　设$A(t)$、$\vb g(t)$在区间$I$上连续，${t_0\in I}$。则对任意$\vb x_0$，:term[初值问题]{id="math.ode.initial-value-problem"}${\vb x'=A(t)\vb x+\vb g(t)}$、${\vb x(t_0)=\vb x_0}$在整个$I$上有唯一的解。齐次方程组${\vb x'=A(t)\vb x}$在$I$上的全部解组成$n$维的向量空间（vector space），并且$n$个解线性无关，当且仅当它们在$t_0$处的值是$n$个线性无关的向量。

读法：某一时刻的状态一定，以前和以后的状态就都定了。齐次时，找到$n$个线性无关的解，就等于全找到了。要查它们是否线性无关，只看一个时刻就够。

:::proof
**证明思路**：

- 存在唯一性和[二阶线性方程](lesson:math.ode.second-order-linear#thm-existence-linear)的情形一样。在$I$的每个有界闭子区间上，右边对$\vb x$满足:term[利普希茨条件]{id="math.ode.lipschitz-condition"}。它又至多线性增长，所以解不会在$I$内部跑到无穷。这里不细证。
- 解空间的部分照搬[解空间是二维的](lesson:math.ode.second-order-linear#thm-solution-space)的证明。把解$\vb x$对应到它在$t_0$处的值$\vb x(t_0)$，这个对应是线性的。由存在性，$\R^n$里的每个向量都取得到。由唯一性，只有零解对应零向量。
- 所以解空间和$\R^n$一样是$n$维的，线性无关的解对应线性无关的初值。详细的证明见第 5 题。
:::

::anchor{id="def-fundamental-matrix"}
设$A(t)$在区间$I$上连续。以齐次方程组${\vb x'=A(t)\vb x}$的$n$个线性无关的解为列排成的矩阵$\Phi(t)$叫作这个方程组的:term[基本解矩阵]{id="math.ode.fundamental-matrix"}（fundamental matrix）。这时${\Phi'=A\Phi}$，齐次方程组的:term[通解]{id="math.ode.general-solution"}（general solution）是${\vb x=\Phi(t)\vb c}$，$\vb c$是任意的常数向量。

读法：这张表的每一列是一个解。乘上一个常数向量，就把它们配成一个新的解。

为什么这样定义：$\Phi(t)\vb c$就是这$n$个解的线性组合，系数是$\vb c$的分量。由解的结构那条定理，它取遍全部的解。要满足初值，只需解线性方程组${\Phi(t_0)\vb c=\vb x_0}$。$\Phi(t_0)$的各列线性无关，所以$\vb c$恰有一个。

非齐次方程组的解，是一个:term[特解]{id="math.ode.particular-solution"}（particular solution）加上$\Phi(t)\vb c$。道理和[一阶线性方程](lesson:math.ode.linear-first-order#thm-linear-structure)一样：两个解之差满足齐次方程组。

边界情况：方程组来自二阶方程时，$\Phi$的第一行就是一个:term[基本解组]{id="math.ode.fundamental-set"}（fundamental set of solutions），第二行是它们的导数。

### 相平面

再看${y''=-y}$化成的${y'=v}$、${v'=-y}$。把状态$(y,v)$画成平面上的一点，看它怎样走。沿着解，

$$
\frac{\dd}{\dd t}(y^2+v^2)=2yv-2vy=0 .
$$

$y^2+v^2$不变，所以点一直走在以原点为圆心的圆上。

::anchor{id="def-phase-plane"}
设${n=2}$，方程组是:term[自治]{id="math.ode.autonomous-equation"}（autonomous）的，即右边不显含$t$：${\vb x'=\vb f(\vb x)}$。以$x_1$、$x_2$为坐标的平面叫作:term[相平面]{id="math.ode.phase-plane"}（phase plane）。一个解$\vb x(t)$在相平面上描出的曲线，按$t$增大的方向标上箭头，叫作这个解的:term[轨线]{id="math.ode.trajectory"}（trajectory）。

读法：相平面上的一点，就是系统的一个状态。时间过去，点沿着轨线走。轨线丢掉了「什么时刻到哪里」，留下的是「从哪里出发、往哪里去」。

为什么这样定义：自治时，点的速度$\vb f(\vb x)$只由它在哪里决定，和什么时刻到那里无关。所以可以像:term[方向场]{id="math.ode.direction-field"}（direction field）那样，在平面上的每一点画出方向，轨线顺着方向走。

边界情况：满足${\vb f(\vb x^*)=\vb 0}$的点$\vb x^*$是:term[平衡点]{id="math.ode.equilibrium-point"}（equilibrium point）。那里没有方向。一直停在那里不动，就是一个解，它的轨线只有一个点。

解唯一时，自治方程组的两条不同的轨线不会相交。假如两条轨线经过同一点，就把其中一个解在时间上平移，让它们同时到达这一点。自治时，平移以后仍是解。由唯一性，两者重合。

详细的证明见第 6 题，那里设解在整个数轴上都有定义。

## 几何图像

:::anim{component="phase-portrait"}
system: { y: "v", v: "-y - c*v" }
range: { y: [-3, 3], v: [-3, 3] }
dt: 0.01
initial:
  - [1, 0]
  - [2, 0]
  - [0, 2.5]
sliders:
  - name: c
    min: 0
    max: 1
    step: 0.1
    default: 0
    label: |
      $y''+cy'+y=0$里的$c$
:::

这是${y''+cy'+y=0}$化成的方程组${y'=v}$、${v'=-y-cv}$在:term[相平面]{id="math.ode.phase-plane"}上的样子。横轴是$y$，纵轴是$v$。

- ${c=0}$时就是${y''=-y}$，三条:term[轨线]{id="math.ode.trajectory"}都是绕原点的圆。上半平面里$v$是正的，$y$在增大，所以点顺时针转。转一圈的时间是$2\pi$，和圆的大小无关。
- 把$c$往大拖，轨线一圈圈地向原点盘旋。这对应振幅越来越小的振动。
- 在图上点一下，可以从那里放一条新的轨线。

## 例题

### 例 1　两个物块

把开头的问题写成方程。两个物块的质量都是$1$，三根弹簧的劲度系数都是$k$。它们偏离平衡位置的位移$y_1$、$y_2$满足

$$
y_1''=-2ky_1+ky_2,\qquad y_2''=ky_1-2ky_2 .
$$

把它写成:term[一阶线性方程组]{id="math.ode.first-order-linear-system"}${\vb x'=A\vb x}$。

**为什么想到这么做**：两个方程都是二阶的。每个未知函数和它的一阶导数都当作新的未知函数，一共四个。再用这四个量表示出它们的导数。

**推导**：记${v_1=y_1'}$、${v_2=y_2'}$，令${\vb x=(y_1,y_2,v_1,v_2)}$。前两个分量的导数就是$v_1$、$v_2$，后两个的导数由方程给出。写成矩阵是

$$
\vb x'=\begin{pmatrix}0&0&1&0\\0&0&0&1\\-2k&k&0&0\\k&-2k&0&0\end{pmatrix}\vb x.
$$

开头要的数表，就是这个$4\times4$的矩阵。

初值是$\vb x(0)$，一共四个数：两个位移，两个速度。照片只给出两个位移，还要再记下两个速度。四个数齐了，由解的结构那条定理，以后的运动就全定了。弹簧换硬一些，只改变表里的数，要记的还是四个。

### 例 2　基本解矩阵与初值

看方程组${\vb x'=\begin{pmatrix}0&1\\1&0\end{pmatrix}\vb x}$。验证下面两个向量函数是它的解：

$$
\vb x_1=\begin{pmatrix}e^t\\e^t\end{pmatrix},\qquad\vb x_2=\begin{pmatrix}e^{-t}\\-e^{-t}\end{pmatrix}.
$$

写出:term[基本解矩阵]{id="math.ode.fundamental-matrix"}，并求满足${\vb x(0)=(2,0)}$的解。

**为什么想到这么做**：是不是解，代入就知道。能不能组成基本解矩阵，看它们在${t=0}$处的值是否线性无关。初值再给出关于$\vb c$的线性方程组。

**推导**：代入验证，

$$
A\vb x_1=\begin{pmatrix}e^t\\e^t\end{pmatrix}=\vb x_1',\qquad A\vb x_2=\begin{pmatrix}-e^{-t}\\e^{-t}\end{pmatrix}=\vb x_2' .
$$

${\vb x_1(0)=(1,1)}$和${\vb x_2(0)=(1,-1)}$不成比例，所以线性无关。基本解矩阵是

$$
\Phi(t)=\begin{pmatrix}e^t&e^{-t}\\e^t&-e^{-t}\end{pmatrix}.
$$

由${\Phi(0)\vb c=(2,0)}$，得${c_1+c_2=2}$，${c_1-c_2=0}$。所以${c_1=c_2=1}$，所求的解是

$$
\vb x=(e^t+e^{-t},\ e^t-e^{-t}) .
$$

这个解里两列各出一份。$t$很大时，$e^{-t}$那一份几乎没有了，两个分量几乎相等。

## 常见误区

- 「化成方程组以后，初值只要给$y(t_0)$。」初值是整个向量$\vb x(t_0)$。对二阶方程，就是$y(t_0)$和$y'(t_0)$两个数。
- 「:term[轨线]{id="math.ode.trajectory"}就是解的图像。」轨线是点$(x_1(t),x_2(t))$描出的曲线，上面看不出$t$。解的图像以时间为横轴，画的是$x_1$、$x_2$各自怎样变化。
- 「:term[相平面]{id="math.ode.phase-plane"}上两条轨线可以相交。」解唯一时，:term[自治]{id="math.ode.autonomous-equation"}方程组的两条不同的轨线不相交。右边显含$t$时会怎样，见第 7 题。
- 「几个解两两不成比例，就线性无关。」只有两个解时是对的，三个起就不一定。例 2 的$\vb x_1$、$\vb x_2$和${\vb x_1+\vb x_2}$两两不成比例，第三个却是前两个的和。要看它们在某一时刻的值是否线性无关。
