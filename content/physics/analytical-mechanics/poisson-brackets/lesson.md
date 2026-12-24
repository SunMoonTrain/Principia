---
id: physics.analytical-mechanics.poisson-brackets
title: |
  泊松括号
goal: |
  会计算泊松括号，并用它判断一个量是否守恒。
prerequisites: [physics.analytical-mechanics.hamiltons-equations]
minutes: 37
summary: |
  $\dv{f}{t}=\pb{f}{H}+\frac{\partial f}{\partial t}$：不显含时间的$f$守恒当且仅当$\pb{f}{H}=0$。
status: reviewed
---

## 这一节要回答的问题

把一个球斜着抛出去。空气阻力不计，它沿两个水平方向的动量都不变，竖直方向的动量却一直在变。可见动量有两个分量不变，第三个不一定跟着不变。

角动量却不是这样。设一个系统不管怎样运动，绕$x$轴、绕$y$轴的角动量都不变。那么绕$z$轴的角动量也一定不变，不用再查。

同样是三个分量，为什么角动量有这种连带，动量没有？

## 讲解

### 泊松括号

先看例子。一维运动，${H=\frac{p^2}{2m}+V(q)}$，看${f=qp}$怎样变。沿着运动，由链式法则（chain rule）和:term[正则方程]{id="physics.analytical-mechanics.hamiltons-equations"}（Hamilton's canonical equations），

$$
\dv{f}{t}=\frac{\partial f}{\partial q}\dot q+\frac{\partial f}{\partial p}\dot p=\frac{\partial f}{\partial q}\frac{\partial H}{\partial p}-\frac{\partial f}{\partial p}\frac{\partial H}{\partial q}=p\cdot\frac{p}{m}-q\,V'(q).
$$

$f$的变化率只由$f$和:term[哈密顿量]{id="physics.analytical-mechanics.hamiltonian"}（Hamiltonian）的偏导数决定，不用先解出运动。

有$n$个:term[自由度]{id="physics.analytical-mechanics.degrees-of-freedom"}（degrees of freedom）、$f(q,p,t)$也可能显含时间时，同样的计算给出

$$
\dv{f}{t}=\sum_j\Bigl(\frac{\partial f}{\partial q_j}\frac{\partial H}{\partial p_j}-\frac{\partial f}{\partial p_j}\frac{\partial H}{\partial q_j}\Bigr)+\frac{\partial f}{\partial t} .
$$

::anchor{id="def-poisson-bracket"}
设$f$、$g$是以$q$、$p$（也可以再加上$t$）为自变量的两个可导函数，${\pb{f}{g}=\sum_j\bigl(\frac{\partial f}{\partial q_j}\frac{\partial g}{\partial p_j}-\frac{\partial f}{\partial p_j}\frac{\partial g}{\partial q_j}\bigr)}$叫作它们的:term[泊松括号]{id="physics.analytical-mechanics.poisson-bracket"}（Poisson bracket）。于是沿着运动，$\dv{f}{t}=\pb{f}{H}+\frac{\partial f}{\partial t}$。

读法：$\pb{f}{H}$说的是，系统被$H$推着走，$f$因此变得多快。$\frac{\partial f}{\partial t}$说的是，系统停着不动，$f$自己随时间变得多快。

为什么这样定义，有两个理由：

- 任何一个量怎样变，都装进了同一个式子。正则方程本身也变成${\dot q_j=\pb{q_j}{H}}$、${\dot p_j=\pb{p_j}{H}}$。
- 括号对两个函数一视同仁，不只用在$H$上。下面会看到，它有很好的代数性质。

有的书把括号里的两项反过来写，差一个负号，读别的书时要留意。

边界情况：$f$显含时间时，$\pb{f}{H}$不为零，$f$也可能守恒。例如自由质点${H=\frac{p^2}{2m}}$，取${f=q-\frac{pt}{m}}$：

$$
\pb{f}{H}=\frac{p}{m},\qquad \frac{\partial f}{\partial t}=-\frac{p}{m} .
$$

两者相加是零，$f$守恒。它就是${t=0}$时的位置。

### 基本泊松括号和运算规则

坐标和动量之间的括号，可以直接由定义算出来。

::anchor{id="def-fundamental-brackets"}
:term[基本泊松括号]{id="physics.analytical-mechanics.fundamental-poisson-brackets"}（fundamental Poisson brackets）：$\pb{q_i}{q_j}=0$，$\pb{p_i}{p_j}=0$，$\pb{q_i}{p_j}=\delta_{ij}$，其中$\delta_{ij}$在$i=j$时为$1$、否则为$0$，叫作克罗内克符号（Kronecker delta）。

读法：每个坐标只和自己的那个动量配成一对，括号是 1。别的搭配都是零。

例如第三个，求和里只有第$i$个坐标、第$j$个动量的偏导数不为零：

$$
\pb{q_i}{p_j}=\sum_k\Bigl(\frac{\partial q_i}{\partial q_k}\frac{\partial p_j}{\partial p_k}-\frac{\partial q_i}{\partial p_k}\frac{\partial p_j}{\partial q_k}\Bigr)=\sum_k\delta_{ik}\delta_{jk}=\delta_{ij} .
$$

计算括号时很少直接套定义。常用下面三条规则，把复杂的函数拆到基本括号上。设$a$、$b$是常数：

1. 反对称：$\pb{f}{g}=-\pb{g}{f}$，特别地$\pb{f}{f}=0$。
2. 线性：$\pb{af+bg}{h}=a\pb{f}{h}+b\pb{g}{h}$。
3. 乘积法则：$\pb{fg}{h}=f\pb{g}{h}+\pb{f}{h}\,g$。

它们都从定义直接得到。交换$f$、$g$，两项对调、变号，这是第一条。求偏导数是线性的，又满足乘积法则，这给出后两条。

由求导的链式法则，还有${\pb{\phi(f)}{h}=\phi'(f)\pb{f}{h}}$。例如${\pb{f^2}{h}=2f\pb{f}{h}}$。

::anchor{id="thm-jacobi"}
设$f$、$g$、$h$都有连续的二阶偏导数。括号还满足:term[雅可比恒等式]{id="physics.analytical-mechanics.jacobi-identity"}（Jacobi identity）：$\pb{f}{\pb{g}{h}}+\pb{g}{\pb{h}{f}}+\pb{h}{\pb{f}{g}}=0$。

读法：三个函数轮流换位，嵌套着算三次，加起来正好抵消。它不像前三条那样一眼看得出来。由两个守恒量造出第三个，靠的就是它。

:::proof
**证明**：把左边按定义展开，每一项都是一个二阶偏导数乘两个一阶偏导数。先看含$f$的二阶偏导数的项。第一个括号里没有这样的项，它们来自后两个括号。由反对称，后两个括号之和是

$$
\pb{g}{\pb{h}{f}}-\pb{h}{\pb{g}{f}} .
$$

把「和$g$做括号」看成一种求导，记作$D_g$：

$$
D_gu=\pb{g}{u}=\sum_k\Bigl(\frac{\partial g}{\partial q_k}\frac{\partial u}{\partial p_k}-\frac{\partial g}{\partial p_k}\frac{\partial u}{\partial q_k}\Bigr) .
$$

$D_h$也一样。上面的差就是${D_g(D_hf)-D_h(D_gf)}$。

把各个坐标、动量统一记作$x_1,\dots,x_{2n}$，把这两种求导写成

$$
D_g=\sum_kc_k\frac{\partial}{\partial x_k},\qquad D_h=\sum_ld_l\frac{\partial}{\partial x_l} .
$$

系数$c_k$、$d_l$里没有$f$。两种求导先后作用在$f$上，含$f$的二阶偏导数的部分分别是

$$
\sum_{k,l}c_kd_l\frac{\partial^2f}{\partial x_k\partial x_l},\qquad \sum_{k,l}d_lc_k\frac{\partial^2f}{\partial x_l\partial x_k} .
$$

混合偏导数和次序无关，两者相等，相减抵消。

所以左边不含$f$的二阶偏导数。三个函数在恒等式里轮流换位，地位一样，所以也不含$g$、$h$的二阶偏导数。可是每一项都含一个二阶偏导数，左边只能是零。
:::

### 判断守恒

::anchor{id="thm-conserved-bracket"}
定理：设$f(q,p)$不显含时间。$f$沿每一个运动都守恒，当且仅当处处$\pb{f}{H}=0$。

:::proof
**证明**：这时${\dv{f}{t}=\pb{f}{H}}$。右边处处是零，$f$就沿每一个运动守恒。反过来，每一个状态都有一个运动经过它。$f$沿这个运动不变，右边在这个状态就是零。
:::

读法：判断守恒只要算一个括号，不用解方程，也不用先找到合适的坐标。

$H$本身就是例子。由反对称，${\pb{H}{H}=0}$，所以$H$不显含时间时守恒。这和[正则方程那里的结论](lesson:physics.analytical-mechanics.hamiltons-equations#thm-hamiltonian-conservation)一致。

边界情况：要的是「每一个」运动。只在某一个运动里碰巧不变，说明不了括号是零。例如弹簧振子停在平衡位置不动，这时它的位置也不变。

::anchor{id="thm-poisson"}
:term[泊松定理]{id="physics.analytical-mechanics.poisson-theorem"}（Poisson's theorem）：设$H$、$f$、$g$都不显含时间，都有连续的二阶偏导数。如果$f$和$g$沿每一个运动都守恒，那么$\pb{f}{g}$也守恒。

:::proof
**证明**：对$f$、$g$、$H$用:term[雅可比恒等式]{id="physics.analytical-mechanics.jacobi-identity"}，

$$
\pb{f}{\pb{g}{H}}+\pb{g}{\pb{H}{f}}+\pb{H}{\pb{f}{g}}=0 .
$$

两者都守恒，所以${\pb{g}{H}=0}$，${\pb{H}{f}=-\pb{f}{H}=0}$。前两项都是和零做括号，等于零。剩下${\pb{H}{\pb{f}{g}}=0}$，所以$\pb{f}{g}$守恒。
:::

读法：手里有两个守恒量，做一次括号，得到的还是守恒量。它有没有新东西，要算出来才知道。

## 几何图像

![(q, p) 平面。蓝色的圆是 H 的等值线，箭头表示顺时针走。虚线是 qp 的等值线，都是双曲线。圆和 qp = 1、qp = −1 的双曲线相切于四个绿点。p 轴左边靠近圆顶处有一个小圆点，圆在那里横穿 qp = −1/2 的虚线，箭头指向右上](level-curves.svg)

取${H=\frac12(q^2+p^2)}$，运动沿着$H$的等值线（蓝色的圆）顺时针走。$qp$沿这条路的变化率，就是:term[泊松括号]{id="physics.analytical-mechanics.poisson-bracket"}

$$
\pb{qp}{H}=p^2-q^2 .
$$

- 在带箭头的那一点，圆横穿过${qp=-\frac12}$那条虚线，$qp$在变。
- 在四个绿点处，圆和虚线相切，括号为零。$qp$在那里取最大值 1 或最小值 −1。

$f$守恒，就是运动的路线始终不穿过$f$的等值线。

## 例题

### 例 1　有心力下角动量守恒

质点在三维空间里受有心力（central force），

$$
H=\frac{p_x^2+p_y^2+p_z^2}{2m}+V(r),\qquad r=\sqrt{x^2+y^2+z^2} .
$$

用:term[泊松括号]{id="physics.analytical-mechanics.poisson-bracket"}证明${L_z=xp_y-yp_x}$守恒。

**为什么想到这么做**：$L_z$不显含时间，只要证明${\pb{L_z}{H}=0}$。$H$由动量的平方和$r^2$的函数组成。先算出$L_z$和各个坐标、动量的括号，再用乘积法则和复合函数的规则组装起来。

**推导**：由乘积法则和:term[基本泊松括号]{id="physics.analytical-mechanics.fundamental-poisson-brackets"}，

$$
\pb{L_z}{x}=\pb{xp_y}{x}-\pb{yp_x}{x}=0-y\pb{p_x}{x}=y .
$$

同样算出另外几个：

$$
\pb{L_z}{x}=y,\qquad \pb{L_z}{y}=-x,\qquad \pb{L_z}{p_x}=p_y,\qquad \pb{L_z}{p_y}=-p_x .
$$

$L_z$里没有$z$和$p_z$，所以和这两个的括号为零。于是

$$
\begin{aligned}
\pb{L_z}{x^2+y^2+z^2}&=2x\cdot y+2y\cdot(-x)=0,\\
\pb{L_z}{p_x^2+p_y^2+p_z^2}&=2p_xp_y-2p_yp_x=0 .
\end{aligned}
$$

$V(r)$是$r^2$的函数。由复合函数的规则，

$$
\pb{L_z}{V(r)}=\frac{V'(r)}{2r}\pb{L_z}{r^2}=0 .
$$

所以${\pb{L_z}{H}=0}$，$L_z$守恒。同样的计算对$L_x$、$L_y$也成立。

从头到尾没有问过$V$是什么函数。引力也好，斥力也好，只要势能只看离中心多远，角动量就守恒。

### 例 2　两个分量守恒，第三个也守恒

设一个系统的$H$不显含时间。已经知道不管它怎样运动，$L_x$和$L_y$都守恒。不去算$\pb{L_z}{H}$，证明$L_z$也守恒。这里仍设系统是一个质点。

**为什么想到这么做**：手里有两个守恒量，:term[泊松定理]{id="physics.analytical-mechanics.poisson-theorem"}说它们的括号也守恒。只要看出$\pb{L_x}{L_y}$就是$L_z$。

**推导**：${L_x=yp_z-zp_y}$，${L_y=zp_x-xp_z}$。按线性展开成四个括号。其中两个是零，因为里面没有一对配好的坐标和动量：

$$
\pb{yp_z}{xp_z}=0,\qquad \pb{zp_y}{zp_x}=0 .
$$

另外两个用乘积法则：

$$
\pb{yp_z}{zp_x}=y\pb{p_z}{z}p_x=-yp_x,\qquad \pb{zp_y}{xp_z}=x\pb{z}{p_z}p_y=xp_y .
$$

所以

$$
\pb{L_x}{L_y}=-yp_x+xp_y=L_z .
$$

由泊松定理，$L_z$守恒。

现在回答开头的问题。角动量的三个分量，两个做括号就得到第三个，所以有连带。

动量不是这样，${\pb{p_x}{p_y}=0}$。泊松定理只告诉我们零是守恒的，等于什么也没说。所以抛出去的球，水平的两个动量守恒，管不着竖直的那个。

「不管它怎样运动」这个前提不能丢。例如质点一直在$xy$平面里运动，$L_x$、$L_y$都是零，自然不变。这时$L_z$却可以变。

## 常见误区

- 「${\pb{f}{H}=0}$是$f$守恒的充要条件。」$f$显含时间时不是，还要加上$\frac{\partial f}{\partial t}$。自由质点的$q-\frac{pt}{m}$守恒，括号却不为零。
- 「:term[泊松括号]{id="physics.analytical-mechanics.poisson-bracket"}和次序无关。」它是反对称的，${\pb{f}{g}=-\pb{g}{f}}$。不同的书还可能整体差一个负号，要看清定义。
- 「:term[泊松定理]{id="physics.analytical-mechanics.poisson-theorem"}总能造出新的守恒量。」括号可能只是零，例 2 末尾的两个动量就是这样。
- 「算括号要把每个函数都完全展开。」用线性、乘积法则和:term[基本泊松括号]{id="physics.analytical-mechanics.fundamental-poisson-brackets"}，常常几行就算完（例 1、例 2）。
