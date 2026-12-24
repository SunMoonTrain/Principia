---
id: math.linear-algebra.matrix-powers
title: |
  矩阵的幂与线性递推
goal: |
  会用对角化计算矩阵的高次幂，并用它解斐波那契数列这样的线性递推。
prerequisites: [math.linear-algebra.diagonalization]
minutes: 30
summary: |
  $A=PDP^{-1}$时$A^k=PD^kP^{-1}$；线性递推的通项由特征值的幂组成。
status: reviewed
---

## 这一节要回答的问题

设想一个地区，人只在城区和郊区之间搬家，不计出生和死亡。每年城区有$10\%$的人迁往郊区，郊区有$20\%$的人迁往城区，和[矩阵与矩阵乘法](lesson:math.linear-algebra.matrices)第 8 题里一样。假如一开始所有人都住在郊区，几十年以后，人口会怎样分布？换成一开始所有人都住在城区，几十年以后会差多少？

斐波那契数列（Fibonacci sequence）$0,1,1,2,3,5,8,\dots$从第三个数起，每个数是前两个之和。记开头的 0 为$F_0$，一项一项加到$F_{100}$，要做 99 次加法。

有一个式子能把$F_{100}$直接写出来。奇怪的是，数列里全是整数，式子里却有$\sqrt5$。这个式子是怎样来的？

## 讲解

### 用对角化算幂

人口每年按同一个矩阵$M$变一次，$k$年后就是$M^k\vb x$。要算的是矩阵的高次幂。:term[对角矩阵]{id="math.linear-algebra.diagonal-matrix"}（diagonal matrix）的幂最好算，所以先把矩阵化成它。

::anchor{id="thm-power"}
**:term[对角化]{id="math.linear-algebra.diagonalization"}（diagonalization）以后算幂**　设$k$是正整数，${A=PDP^{-1}}$，$D$是主对角元（diagonal entries）为$\lambda_1,\dots,\lambda_n$的对角矩阵。则${A^k=PD^kP^{-1}}$，$D^k$的主对角元是$\lambda_1^k,\dots,\lambda_n^k$。记$P$的各列为$\vb v_1,\dots,\vb v_n$，若${\vb x=c_1\vb v_1+\dots+c_n\vb v_n}$，则${A^k\vb x=c_1\lambda_1^k\vb v_1+\dots+c_n\lambda_n^k\vb v_n}$。

读法：矩阵的$k$次幂，归结为$n$个数的$k$次方。对向量也一样，把它拆成$n$份，每一份各乘自己那个数的$k$次方。

:::proof
**证明思路**：两个$PDP^{-1}$相乘，中间的$P^{-1}P$消掉：

$$
A^2=PDP^{-1}PDP^{-1}=PD^2P^{-1}.
$$

$k$个相乘，中间的$P^{-1}P$同样一个个消掉。对角矩阵相乘，就是对应的主对角元相乘，所以$D^k$的主对角元是各$\lambda_i^k$。

再看第二个式子。由[对角化就是找够特征向量](lesson:math.linear-algebra.diagonalization#thm-diagonalizable)，$P$的各列满足${A\vb v_i=\lambda_i\vb v_i}$。作用$k$次，得$\lambda_i^k\vb v_i$。$A^k$的作用是线性的，把$n$份加起来就是结论。
:::

所以把$\vb x$按:term[特征向量]{id="math.linear-algebra.eigenvector"}（eigenvector）分解，每个方向各自按$\lambda_i^k$变，互不牵连。这要求$A$能对角化。不能对角化的矩阵，幂里可能多出$k\lambda^{k-1}$这样的项，见[若尔当标准形](lesson:math.linear-algebra.jordan-form)第 7 题。

### 长期的样子

要是有一个$\lambda_i$的模比别的都大，$k$很大时，$\lambda_i^k$就压倒其余各项。实数的模，就是它的绝对值。

::anchor{id="thm-dominant"}
**模最大的:term[特征值]{id="math.linear-algebra.eigenvalue"}（eigenvalue）决定长期的样子**　设$A$可以:term[对角化]{id="math.linear-algebra.diagonalization"}，$\vb v_1,\dots,\vb v_n$是:term[线性无关]{id="math.linear-algebra.linearly-independent"}（linearly independent）的:term[特征向量]{id="math.linear-algebra.eigenvector"}，依次属于$\lambda_1,\dots,\lambda_n$（重复的特征值重复写）。设${\lambda_1\ne0}$，并且$\lambda_1$的模比$\lambda_2,\dots,\lambda_n$的模都大，这样的$\lambda_1$叫作主导特征值（dominant eigenvalue）。若${\vb x=c_1\vb v_1+\dots+c_n\vb v_n}$且${c_1\ne0}$，则${k\to\infty}$时，$\frac{A^k\vb x}{\lambda_1^k}\to c_1\vb v_1$，$A^k\vb x$所在的直线越来越接近$\vb v_1$所在的直线。

读法：时间一长，别的方向上的份额和主导特征值那一份比，小到可以不管。

:::proof
**证明思路**：由[对角化以后算幂](lesson:math.linear-algebra.matrix-powers#thm-power)，

$$
\frac{A^k\vb x}{\lambda_1^k}=c_1\vb v_1+\sum_{i\ge2}c_i\Bigl(\frac{\lambda_i}{\lambda_1}\Bigr)^k\vb v_i .
$$

和式里的$\frac{\lambda_i}{\lambda_1}$，模都小于 1。$k$越来越大时，它们的$k$次方都趋于 0。
:::

定理说的是直线，不是方向。${\lambda_1>0}$时，$A^k\vb x$的方向也趋于$c_1\vb v_1$的方向。${\lambda_1<0}$时，每作用一次，$\vb v_1$那一份就反一次向，向量在直线的两头来回跳。

现在算开头的人口。把城区、郊区的人口排成${\vb x=(x_1,x_2)}$，矩阵是

$$
M=\begin{pmatrix}0.9&0.2\\0.1&0.8\end{pmatrix}.
$$

它的特征值是 1 和 0.7。属于 1 的特征向量取${\vb v_1=(2,1)}$，属于 0.7 的取${\vb v_2=(1,-1)}$。${\vb x=c_1\vb v_1+c_2\vb v_2}$时，

$$
M^k\vb x=c_1\vb v_1+0.7^kc_2\vb v_2 .
$$

第二项一年年变小，人口趋于$c_1\vb v_1$。

再求$c_1$。$\vb v_1$的两个:term[分量]{id="math.linear-algebra.component"}（component）之和是 3，$\vb v_2$的是 0。比较${\vb x=c_1\vb v_1+c_2\vb v_2}$两边的分量之和，得${c_1=\frac{x_1+x_2}3}$。所以人口趋于

$$
(x_1+x_2)\Bigl(\frac23,\frac13\Bigr).
$$

几十年以后，约三分之二的人住在城区，约三分之一住在郊区。这个结果只看总人口，和一开始怎样分布无关。

开头问的两种情形，一种全从郊区出发，一种全从城区出发。$k$年后，两种情形的城区人口相差总人口的$0.7^k$。${k=30}$时，这个差约是总人口的十万分之二，几乎看不出来。

### 线性递推

斐波那契数列满足${F_0=0}$、${F_1=1}$、${F_{k+2}=F_{k+1}+F_k}$。把相邻两项排成向量${\vb u_k=(F_{k+1},F_k)}$，往前走一步就是乘一个矩阵：

$$
\vb u_{k+1}=A\vb u_k,\qquad A=\begin{pmatrix}1&1\\1&0\end{pmatrix}.
$$

于是${\vb u_k=A^k\vb u_0}$，求第$k$项又成了求矩阵的幂。

::anchor{id="def-linear-recurrence"}
设$p$、$q$是常数，${q\ne0}$。数列$a_0,a_1,\dots$若对每个${k\ge0}$满足${a_{k+2}=pa_{k+1}+qa_k}$，就说它满足一个二阶的线性递推（linear recurrence）。$a_0$、$a_1$给定后，整个数列就定了。

读法：每一项都由它前面的两项，按同一个配方算出来。

为什么这样定义：后一项是前两项的:term[线性组合]{id="math.linear-algebra.linear-combination"}（linear combination），系数又固定不变。排成向量$(a_{k+1},a_k)$，每走一步就是乘同一个矩阵$\begin{pmatrix}p&q\\1&0\end{pmatrix}$，可以用矩阵的幂来算。它的:term[特征多项式]{id="math.linear-algebra.characteristic-polynomial"}（characteristic polynomial）是$\lambda^2-p\lambda-q$，它的根就是方程${\lambda^2=p\lambda+q}$的根。

边界情况：${q=0}$时，${a_{k+2}=pa_{k+1}}$，每一项只看前一项，用不着两项的向量。所以定义里要求${q\ne0}$。

::anchor{id="thm-recurrence"}
**线性递推的通项**　设${q\ne0}$，方程${\lambda^2=p\lambda+q}$有两个不同的实数根$r_1$、$r_2$。则满足${a_{k+2}=pa_{k+1}+qa_k}$的数列都能写成${a_k=\alpha r_1^k+\beta r_2^k}$，其中$\alpha$、$\beta$由$a_0$、$a_1$唯一决定。

读法：通项是两列等比数列，各乘一个固定的系数，再相加。公比是那两个根，系数看开头两项。

:::proof
**证明思路**：矩阵$\begin{pmatrix}p&q\\1&0\end{pmatrix}$的两个:term[特征值]{id="math.linear-algebra.eigenvalue"}$r_1$、$r_2$不同，可以:term[对角化]{id="math.linear-algebra.diagonalization"}。由[对角化以后算幂](lesson:math.linear-algebra.matrix-powers#thm-power)，$(a_{k+1},a_k)$是$r_1^k$、$r_2^k$分别乘两个固定的向量，再相加。取第二个:term[分量]{id="math.linear-algebra.component"}，就是$\alpha r_1^k+\beta r_2^k$。

再定系数。取${k=0}$和${k=1}$，

$$
\alpha+\beta=a_0,\qquad \alpha r_1+\beta r_2=a_1 .
$$

因为${r_1\ne r_2}$，由这两个方程能唯一解出$\alpha$、$\beta$。

反过来，这样的式子都满足递推。因为${r_i^2=pr_i+q}$，两边乘$r_i^k$，得${r_i^{k+2}=pr_i^{k+1}+qr_i^k}$。两列各乘系数再相加，等式仍成立。
:::

两个根要不同。${a_{k+2}=2a_{k+1}-a_k}$的两个根都是$1$，${a_k=k}$满足它。可是$\alpha\cdot1^k+\beta\cdot1^k$总是常数，写不出这个数列。

根是不是实数倒不要紧。两个根是不同的复数时，照样能由$a_0$、$a_1$定出系数，式子也照样满足递推，只是系数一般也是复数。

斐波那契数列的方程是${\lambda^2=\lambda+1}$，两个根是

$$
\varphi=\frac{1+\sqrt5}2,\qquad \psi=\frac{1-\sqrt5}2 .
$$

由${F_0=0}$，得${\beta=-\alpha}$。再由${F_1=1}$，得${\alpha(\varphi-\psi)=1}$，而${\varphi-\psi=\sqrt5}$。所以${\alpha=\frac1{\sqrt5}}$，

$$
F_k=\frac{\varphi^k-\psi^k}{\sqrt5}.
$$

这就是开头说的式子。$\sqrt5$是从方程的根里来的。

$\varphi$是主导特征值。$\psi$约是$-0.618$，它的高次幂很快变得微不足道。其实$F_k$就是离$\frac{\varphi^k}{\sqrt5}$最近的整数，道理留给第 7 题。所以只要把$\frac{\varphi^{100}}{\sqrt5}$算得足够准，再取最近的整数，就得到

$$
F_{100}=354224848179261915075 .
$$

## 几何图像

:::anim{component="linear-map-2d"}
steps:
  - matrix: [[0.9, 0.2], [0.1, 0.8]]
    label: |
      第一年
  - matrix: [[0.9, 0.2], [0.1, 0.8]]
    label: |
      第二年
  - matrix: [[0.9, 0.2], [0.1, 0.8]]
    label: |
      第三年
range: { x: [-1.5, 3], y: [-1.5, 2] }
show: [grid, eigen]
vectors:
  - x: 2
    y: 1
    label: |
      $\vb v_1$
  - x: 1
    y: -1
    label: |
      $\vb v_2$
:::

动画把人口的矩阵$M$连续作用三次，虚线是它的两条:term[特征向量]{id="math.linear-algebra.eigenvector"}所在的直线。

- ${\vb v_1=(2,1)}$属于:term[特征值]{id="math.linear-algebra.eigenvalue"}$1$，三年都不动。
- ${\vb v_2=(1,-1)}$属于$0.7$，每一年都变成前一年的$0.7$倍。

整个网格一年年向$\vb v_1$那条直线挤过去。不论从哪里出发，长期看都只剩下$\vb v_1$方向的那一部分。

## 例题

### 例 1　算$A^k$的公式

求$A=\begin{pmatrix}1&2\\2&1\end{pmatrix}$的$A^k$，$k$是正整数。

**为什么想到这么做**：先:term[对角化]{id="math.linear-algebra.diagonalization"}，再用${A^k=PD^kP^{-1}}$。:term[对角矩阵]{id="math.linear-algebra.diagonal-matrix"}的幂一步就能写出。

**推导**：:term[特征多项式]{id="math.linear-algebra.characteristic-polynomial"}是${\lambda^2-2\lambda-3=(\lambda-3)(\lambda+1)}$。:term[特征值]{id="math.linear-algebra.eigenvalue"}是 3 和 −1，:term[特征向量]{id="math.linear-algebra.eigenvector"}依次取$(1,1)$、$(1,-1)$。所以

$$
P=\begin{pmatrix}1&1\\1&-1\end{pmatrix},\qquad P^{-1}=\frac12\begin{pmatrix}1&1\\1&-1\end{pmatrix}.
$$

三个矩阵乘起来，

$$
A^k=P\begin{pmatrix}3^k&0\\0&(-1)^k\end{pmatrix}P^{-1}
=\frac12\begin{pmatrix}3^k+(-1)^k&3^k-(-1)^k\\3^k-(-1)^k&3^k+(-1)^k\end{pmatrix}.
$$

验算：${k=1}$时正是$A$。${k=2}$时是$\begin{pmatrix}5&4\\4&5\end{pmatrix}$，和直接算$A^2$一样。

$k$很大时，$3^k$很大，$(-1)^k$和它比小到可以不管，四个元素几乎一样。所以一个向量只要不正好沿$(1,-1)$，被$A^k$作用以后就几乎沿着$(1,1)$那条直线。

### 例 2　解一个线性递推

数列满足${a_0=0}$、${a_1=1}$、${a_{k+2}=a_{k+1}+2a_k}$。求$a_k$的通项。

**为什么想到这么做**：解${\lambda^2=\lambda+2}$。两个根不同，由[线性递推的通项](lesson:math.linear-algebra.matrix-powers#thm-recurrence)，${a_k=\alpha r_1^k+\beta r_2^k}$。再用$a_0$、$a_1$定系数。

**推导**：${\lambda^2-\lambda-2=(\lambda-2)(\lambda+1)}$，所以${r_1=2}$，${r_2=-1}$。系数满足${\alpha+\beta=0}$和${2\alpha-\beta=1}$。两式相加，得${\alpha=\frac13}$，所以${\beta=-\frac13}$。于是

$$
a_k=\frac{2^k-(-1)^k}3 .
$$

验算：由通项，$a_2,a_3,a_4$是$1,3,5$。照递推一项项算，也是$1,3,5$。

这列数能用来数铺法。一条走道宽 2、长$n$，用$1\times2$的长砖和$2\times2$的方砖铺满，铺法记作$t_n$种。看最右端：

- 竖着放一块长砖，剩下长$n-1$，有$t_{n-1}$种铺法。
- 横着叠两块长砖，或者放一块方砖，都剩下长$n-2$，各有$t_{n-2}$种。

所以${t_n=t_{n-1}+2t_{n-2}}$，和上面是同一个递推。${t_1=1}$，${t_2=3}$，对照得${t_n=a_{n+1}}$。长 10 的走道，铺法有${a_{11}=\frac{2^{11}+1}3=683}$种，不用一种种画出来。

## 常见误区

- 「$A^k$就是把每个元素$k$次方。」:term[对角矩阵]{id="math.linear-algebra.diagonal-matrix"}可以这样算，一般的矩阵不行。例 1 的$A^2$左上角是$5$，不是$1^2$。
- 「有一个:term[特征值]{id="math.linear-algebra.eigenvalue"}是$1$、其余的模都小于$1$，$A^k$就趋于:term[零矩阵]{id="math.linear-algebra.zero-matrix"}（zero matrix）。」人口的$M^k$趋于$\begin{pmatrix}\frac23&\frac23\\\frac13&\frac13\end{pmatrix}$，不是零矩阵。它把每个$\vb x$变成$c_1\vb v_1$。只有全部特征值的模都小于$1$时，$A^k$才趋于零矩阵。
- 「不论从哪个$\vb x$出发，$A^k\vb x$最后总靠近主导特征值的:term[特征向量]{id="math.linear-algebra.eigenvector"}所在的直线。」这要求${c_1\ne0}$。$\vb x$正好落在其余特征向量:term[生成]{id="math.linear-algebra.span"}（span）的:term[子空间]{id="math.linear-algebra.subspace"}（subspace）里时，就不会。
- 「通项里有$\sqrt5$，$F_k$就不是整数。」把$\varphi^k$和$\psi^k$展开，不含$\sqrt5$的部分相同，含它的部分正好相反。两者相减，只剩$\sqrt5$的倍数。再除以$\sqrt5$，式子里就没有它了。
