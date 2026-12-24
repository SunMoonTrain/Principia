---
id: math.ode.eigen-solutions
title: |
  用特征值解线性方程组
goal: |
  会用特征值和特征向量写出常系数线性方程组的通解。
prerequisites: [math.ode.first-order-systems, math.linear-algebra.diagonalization]
minutes: 30
summary: |
  试$\vb x=e^{\lambda t}\vb v$得$A\vb v=\lambda\vb v$；$n$个无关的特征向量给出通解。
status: reviewed
---

## 这一节要回答的问题

培养皿里的一种细胞有甲、乙两种状态，数目大致各占一半。有人只挑出甲来单独养，皿里一个乙也没有。过一段时间再数，又差不多是一半对一半。只挑乙来养，结果也一样。

没有谁在清点数目。每个细胞只管自己分裂，偶尔变成另一种状态。比例怎么会自己回到老样子？要是开始时按别的比例配，也会这样吗？

## 讲解

### 指数解与特征向量

先把细胞的规律写成方程。设甲、乙的数目是$x_1$、$x_2$，以千个为单位。数目很多时，把它们当作连续变化的量。

适当选取时间单位，设想两种细胞都以速率$3$分裂，又都以速率$2$变成另一种。甲分裂带来$3x_1$，变走$2x_1$，乙又变来$2x_2$。乙也是这样，所以

$$
x_1'=x_1+2x_2,\qquad x_2'=2x_1+x_2 .
$$

要是两种一样多，${x_1=x_2=u}$，两个方程就都成了${u'=3u}$，解是${u=Ce^{3t}}$。这时比例一直不变，整体按同一个指数增长。

一般的常系数齐次（homogeneous）方程组${\vb x'=A\vb x}$，有没有这种「整体按同一个指数变化」的解？一个方程${x'=ax}$的解是$Ce^{at}$，常系数的二阶方程也是试$e^{rx}$解出来的。这里照样试：设${\vb x=e^{\lambda t}\vb v}$，$\vb v$是不为零的常数向量。代入得

$$
\lambda e^{\lambda t}\vb v=e^{\lambda t}A\vb v .
$$

$e^{\lambda t}$不为零，消去它，条件就是${A\vb v=\lambda\vb v}$。

::anchor{id="thm-eigen-solution"}
**特征值（eigenvalue）给出的解**　设$A$是$n$阶的常数方阵，$\vb v$是不为零的常数向量。则$\vb x(t)=e^{\lambda t}\vb v$是$\vb x'=A\vb x$的解，当且仅当$A\vb v=\lambda\vb v$，也就是$\lambda$是$A$的特征值，$\vb v$是对应的特征向量（eigenvector）。

读法：$\lambda$是实数时，从特征向量上出发，就一直待在它的方向上，会变的只有长短。

:::proof
**证明思路**：就是上面的代入。${\vb x'=A\vb x}$对所有$t$成立，当且仅当${\lambda\vb v=A\vb v}$。
:::

设$\lambda$、$\vb v$是实的，$A$是二阶的。在:term[相平面]{id="math.ode.phase-plane"}（phase plane）上，看从$\vb v$出发的:term[轨线]{id="math.ode.trajectory"}（trajectory）：

- ${\lambda<0}$时，它沿着$\vb v$的方向，笔直地趋向原点。
- ${\lambda>0}$时，它笔直地离开原点。
- ${\lambda=0}$时，解是常数，点停在$\vb v$不动。

边界情况：代入时没有用到$\lambda$是实数，所以换成复数，这个定理也成立。不过那样得到的解是复的。怎样从中取出实的解，见以后的[平面线性系统的相图](lesson:math.ode.phase-plane-linear#thm-complex-solutions)。

二阶方程${y''+py'+qy=0}$可以化成方程组，再用这里的办法解。这和直接解:term[特征方程]{id="math.ode.characteristic-equation"}（characteristic equation）是不是一回事？留给第 6 题。

### 通解

一个特征向量给出一个解。凑够$n$个线性无关的特征向量，就得到全部的解。

::anchor{id="thm-eigen-general"}
**用特征向量写出全部的解**　设$n\times n$的实矩阵$A$有$n$个线性无关的特征向量$\vb v_1,\dots,\vb v_n$，对应的特征值$\lambda_1,\dots,\lambda_n$都是实数（可以有相同的）。则$\vb x'=A\vb x$的:term[通解]{id="math.ode.general-solution"}（general solution）是$\vb x=c_1e^{\lambda_1t}\vb v_1+\dots+c_ne^{\lambda_nt}\vb v_n$，以$e^{\lambda_it}\vb v_i$为列的矩阵是一个:term[基本解矩阵]{id="math.ode.fundamental-matrix"}（fundamental matrix）。

读法：每个特征向量管一个方向，各按自己的指数变化。任何一个解，都由它们按某个比例配成。

:::proof
**证明思路**：由[特征值给出的解](lesson:math.ode.eigen-solutions#thm-eigen-solution)，每个$e^{\lambda_it}\vb v_i$都是解。它们在${t=0}$处的值是$\vb v_1,\dots,\vb v_n$，线性无关。

由[解的结构](lesson:math.ode.first-order-systems#thm-linear-system-space)，这$n$个解也线性无关，正好是$n$维解空间的一组基（basis）。
:::

系数由初值${\vb x(0)=\vb x_0}$定出：

$$
c_1\vb v_1+\dots+c_n\vb v_n=\vb x_0 .
$$

所以$c_i$是$\vb x_0$在特征向量这组基下的坐标。

$n$个实特征值互不相同时，对应的特征向量[一定线性无关](lesson:math.linear-algebra.diagonalization#thm-distinct-independent)，定理的条件自动满足。特征值有相同的时，只要特征向量够数，照样可以用（例 2）。有两种情形用不了：

- 有的特征值不是实数。二阶的情形见[平面线性系统的相图](lesson:math.ode.phase-plane-linear)。
- 线性无关的特征向量不够$n$个。见[矩阵指数](lesson:math.ode.matrix-exponential)。

### 对角化与解耦

方程组难解，难在各个未知数缠在一起。换一组坐标，能不能把它们拆开？

::anchor{id="thm-decoupling"}
**解耦（decoupling）**　设$A=PDP^{-1}$，$D=\operatorname{diag}(\lambda_1,\dots,\lambda_n)$，$P$的各列是对应的特征向量。令$\vb x=P\vb y$，方程组$\vb x'=A\vb x$就化成$\vb y'=D\vb y$，即$y_i'=\lambda_iy_i$（$i=1,\dots,n$），$n$个方程各管各的。

读法：对角化（diagonalization）在方程组里的意思正在于此。换到特征向量作基的坐标里，每个坐标只按自己的指数变化，互不牵连。

:::proof
**证明思路**：$P$是常数矩阵，所以${\vb x'=P\vb y'}$。代入得${P\vb y'=AP\vb y}$，两边左乘$P^{-1}$，

$$
\vb y'=P^{-1}AP\vb y=D\vb y .
$$

于是${y_i=c_ie^{\lambda_it}}$，${\vb x=P\vb y=\sum c_ie^{\lambda_it}\vb v_i}$，和上面写出的:term[通解]{id="math.ode.general-solution"}一致。
:::

由此看得出解的长期行为。设有一个${\lambda_i>0}$，初值在$\vb v_i$方向上的坐标$c_i$又不为零。这时$y_i$随$t$增大而无界。由${\vb y=P^{-1}\vb x}$，解$\vb x$要是有界，$y_i$也就有界，所以解无界。

所有的特征值都是负数时，每一项都趋于$\vb 0$，解就都趋于$\vb 0$。只要有一个${\lambda_i\ge0}$，从$\vb v_i$出发的解就不趋于$\vb 0$。有正有负时，看一眼初值，能不能就说出解往哪里去？见第 5 题。

## 几何图像

:::anim{component="phase-portrait"}
system: { x: "a*x + (b - a)*y", y: "b*y" }
range: { x: [-3, 3], y: [-3, 3] }
dt: 0.01
initial:
  - [2.5, 0]
  - [-2.5, 0]
  - [2, 2]
  - [-2, -2]
  - [-2.5, 1]
  - [2.5, -1]
  - [0.5, -2.5]
  - [-0.5, 2.5]
sliders:
  - name: a
    min: -2
    max: 2
    step: 0.5
    default: -1
    label: |
      沿$(1,0)$的特征值$a$
  - name: b
    min: -2
    max: 2
    step: 0.5
    default: 0.5
    label: |
      沿$(1,1)$的特征值$b$
:::

这是${\vb x'=A\vb x}$，$A=\begin{pmatrix}a&b-a\\0&b\end{pmatrix}$。特征向量$(1,0)$的特征值是$a$。特征向量$(1,1)$的特征值是$b$。

- 从这两条直线上出发的四条:term[轨线]{id="math.ode.trajectory"}沿直线走。特征值小于$0$时向原点走，大于$0$时向外走，等于$0$时不动。
- 其余的轨线是两种运动的叠加。

拖动滑块，比较两种情形：

- 两个特征值都小于$0$，又不相等：所有轨线都进入原点。衰减得快的那条直线上的两条，沿自己的直线进入。其余的都贴着衰减得慢的特征向量的方向进入。
- 一正一负：负特征值那条直线上的两条进入原点。其余的都跑远，而且越来越贴近正特征值的那条直线。

## 例题

### 例 1　两个不同的特征值

解$\vb x'=\begin{pmatrix}1&2\\2&1\end{pmatrix}\vb x$，$\vb x(0)=(1,3)$。这就是开头的细胞，开始时甲有$1$千个，乙有$3$千个。

**为什么想到这么做**：矩阵是二阶的。先由特征多项式（characteristic polynomial）求两个特征值，再求特征向量，写出:term[通解]{id="math.ode.general-solution"}。最后由初值定系数。

**推导**：${\det(A-\lambda I)=(1-\lambda)^2-4=0}$，特征值是$3$和$-1$。

- ${\lambda=3}$时，由${(A-3I)\vb v=\vb 0}$，取${\vb v_1=(1,1)}$。
- ${\lambda=-1}$时，由${(A+I)\vb v=\vb 0}$，取${\vb v_2=(1,-1)}$。

所以通解是

$$
\vb x=c_1e^{3t}(1,1)+c_2e^{-t}(1,-1) .
$$

由初值，${c_1+c_2=1}$，${c_1-c_2=3}$。解得${c_1=2}$，${c_2=-1}$。所求的解是

$$
\vb x=\bigl(2e^{3t}-e^{-t},\ 2e^{3t}+e^{-t}\bigr) .
$$

第一份$2e^{3t}(1,1)$里两种一样多，越长越大。第二份很快就没有了。所以两种的数目之比趋于$1$，尽管开始时乙是甲的$3$倍。

开头只放甲，就是换成${\vb x(0)=(1,0)}$。这时${c_1=c_2=\frac12}$。过了$1$个单位时间，甲、乙约有$10.23$千和$9.86$千个，已经差不多一半对一半。

按别的比例配也一样。把初值的两个分量相加，得${c_1=\frac{x_1(0)+x_2(0)}2}$。只要开始时有细胞，它就是正的，增长的那一份总在，最后压倒另一份。

所以最后的比例由特征向量$(1,1)$定，和开始时怎么配无关。甲、乙的速率要是各不相同，特征向量一般就不是$(1,1)$，最后的比例也不再是一半对一半。

速率$3$和$2$是为了好算编的。现象是真的。有人把一种乳腺癌细胞按状态分开来养，几种状态的比例又慢慢回到了老样子。

### 例 2　特征值相同、特征向量够数

解$\vb x'=A\vb x$，$A=\begin{pmatrix}1&1&1\\1&1&1\\1&1&1\end{pmatrix}$。

**为什么想到这么做**：矩阵的元素全是$1$，所以$A\vb v$的三个分量都等于${v_1+v_2+v_3}$。特征向量可以直接看出来。分量之和为零的向量，被$A$变成零。$(1,1,1)$被放大到$3$倍。

**推导**：${A(1,1,1)=(3,3,3)}$，所以$3$是特征值。

${A\vb v=\vb 0}$的解是平面${v_1+v_2+v_3=0}$。在上面取两个线性无关的向量$(1,-1,0)$、$(1,0,-1)$，它们都属于特征值$0$。

三个特征向量线性无关，所以:term[通解]{id="math.ode.general-solution"}是

$$
\vb x=c_1e^{3t}(1,1,1)+c_2(1,-1,0)+c_3(1,0,-1) .
$$

特征值$0$是二重的，但特征向量够数，定理照样能用。

从通解看得出，总和${x_1+x_2+x_3}$按$e^{3t}$变化，两两之差却一直不变。直接看方程也对：三个分量的变化率相同，都等于总和，所以差距既不拉大也不缩小。

## 常见误区

- 「${\vb x=e^{\lambda t}\vb v}$里的$\vb v$可以是任意向量。」$\vb v$只能是属于$\lambda$的特征向量。一般的初值，要用几个这样的解组合出来。
- 「特征值有重复，就写不出:term[通解]{id="math.ode.general-solution"}。」只要对应的特征向量够数（例 2），照样写。不够时要用[矩阵指数](lesson:math.ode.matrix-exponential)。
- 「通解里的系数$c_i$就是$\vb x(0)$的分量。」$c_i$是$\vb x(0)$在特征向量这组基下的坐标，要解${\sum c_i\vb v_i=\vb x(0)}$。
- 「有一个特征值大于$0$，不恒为零的解就都无界。」初值在那个特征向量方向上的坐标为零时，那一项不出现。几何图像里${a<0<b}$时，从$(2.5,0)$出发的:term[轨线]{id="math.ode.trajectory"}就趋于原点。
