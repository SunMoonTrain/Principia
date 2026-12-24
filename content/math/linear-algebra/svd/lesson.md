---
id: math.linear-algebra.svd
title: |
  奇异值分解
goal: |
  会求矩阵的奇异值分解，并用它说明矩阵怎样把单位圆变成椭圆。
prerequisites: [math.linear-algebra.spectral-theorem]
minutes: 23
summary: |
  矩阵都能写成$U\Sigma V\T$：转动或翻转，沿坐标轴伸缩，再转动或翻转。
status: reviewed
---

## 这一节要回答的问题

$A=\begin{pmatrix}1&1\\0&1\end{pmatrix}$的:term[特征值]{id="math.linear-algebra.eigenvalue"}（eigenvalue）只有$1$。看上去，它不会把向量拉长。可是把单位圆上的点一个个变过去，最远的会落到离原点约$1.618$的地方。特征值没有告诉我们的这个倍数，从哪里来？

[实对称矩阵的谱定理](lesson:math.linear-algebra.spectral-theorem)管的是:term[对称矩阵]{id="math.linear-algebra.symmetric-matrix"}（symmetric matrix）。它们的伸缩都沿着:term[特征向量]{id="math.linear-algebra.eigenvector"}（eigenvector）的方向，看特征值就够了。

上面的$A$却不对称。有的矩阵连:term[方阵]{id="math.linear-algebra.square-matrix"}（square matrix）都不是，谈不上特征值。它们把单位圆变成什么？能不能也拆成几个简单的变换？

## 讲解

### 奇异值

一般的$m\times n$矩阵$A$，没有:term[谱定理]{id="math.linear-algebra.spectral-theorem"}（spectral theorem）可用。可是$A\T A$是$n$阶:term[对称矩阵]{id="math.linear-algebra.symmetric-matrix"}，因为${(A\T A)\T=A\T A}$。先看它的:term[特征值]{id="math.linear-algebra.eigenvalue"}说明什么。

设${A\T A\vb v=\lambda\vb v}$，${|\vb v|=1}$。那么

$$
\lambda=\vb v\T(\lambda\vb v)=\vb v\T A\T A\vb v=|A\vb v|^2\ge0 .
$$

所以$A\T A$的特征值都不是负数。这个等式还说明，$A$把:term[单位特征向量]{id="math.linear-algebra.eigenvector"}$\vb v$变成:term[长度]{id="math.linear-algebra.length"}（length）为$\sqrt\lambda$的向量。

::anchor{id="def-singular-value"}
设$A$是$m\times n$矩阵，$A\T A$的特征值（重根重复写）从大到小是$\lambda_1\ge\lambda_2\ge\dots\ge\lambda_n\ge0$。$\sigma_i=\sqrt{\lambda_i}$叫作$A$的:term[奇异值]{id="math.linear-algebra.singular-value"}（singular value）。

读法：算出$A\T A$的特征值，再开平方。$A$有几列，奇异值就有几个。

为什么这样定义：由谱定理，$A\T A$有一组正交规范的特征向量$\vb v_1,\dots,\vb v_n$。上面算过，${|A\vb v_i|=\sigma_i}$。所以奇异值就是$A$把这组互相垂直的:term[单位向量]{id="math.linear-algebra.unit-vector"}（unit vector）变成的长度。

变过以后，它们两两也:term[正交]{id="math.linear-algebra.orthogonal"}（orthogonal）。${i\ne j}$时，

$$
A\vb v_i\cdot A\vb v_j=\vb v_i\T A\T A\vb v_j=\lambda_j\,\vb v_i\cdot\vb v_j=0 .
$$

一组互相垂直的方向，变过去仍互相垂直。这是关键的一点。随便取两个垂直的向量，一般做不到。

边界情况：

- :term[正交矩阵]{id="math.linear-algebra.orthogonal-matrix"}（orthogonal matrix）保持长度，奇异值都是$1$。
- :term[零矩阵]{id="math.linear-algebra.zero-matrix"}（zero matrix）把每个向量都变成$\vb 0$，奇异值都是$0$。

对称矩阵自己就有特征值。它的奇异值和特征值有什么关系，见第 7 题。

### 奇异值分解

::anchor{id="thm-svd"}
**:term[奇异值分解]{id="math.linear-algebra.svd"}（singular value decomposition）**　每个$m\times n$实矩阵$A$都能写成$A=U\Sigma V\T$：$U$是$m$阶:term[正交矩阵]{id="math.linear-algebra.orthogonal-matrix"}，$V$是$n$阶正交矩阵，$\Sigma$是$m\times n$矩阵，主对角线（main diagonal）上依次是:term[奇异值]{id="math.linear-algebra.singular-value"}$\sigma_1\ge\sigma_2\ge\dots$（$n>m$时只写前$m$个，后面的都是$0$），其余元素都是$0$。

读法：任何矩阵都是「转动或翻转，沿坐标轴伸缩，再转动或翻转」。

:::proof
**证明思路**：$V$的各列取上面的$\vb v_1,\dots,\vb v_n$。设前$r$个奇异值不为 0，对${i\le r}$令${\vb u_i=\frac{A\vb v_i}{\sigma_i}}$。由上面的计算，它们的:term[长度]{id="math.linear-algebra.length"}都是 1，两两:term[正交]{id="math.linear-algebra.orthogonal"}。

$\R^m$里两两正交的非零向量最多$m$个，所以${r\le m}$。再把它们补成$\R^m$的一组:term[正交规范基]{id="math.linear-algebra.orthonormal-basis"}（orthonormal basis）$\vb u_1,\dots,\vb u_m$，作$U$的各列。

现在逐列比较$AV$和$U\Sigma$：

- ${i\le r}$时，${A\vb v_i=\sigma_i\vb u_i}$。
- ${i>r}$时，${|A\vb v_i|=\sigma_i=0}$，两边的这一列都是$\vb 0$。

所以${AV=U\Sigma}$，两边右乘$V\T$即得。
:::

$U\Sigma V\T$作用在向量上，要从右往左看：

1. $V\T$把$\vb v_i$转到第$i$条坐标轴上。
2. $\Sigma$把第$i$个坐标乘以$\sigma_i$。不是:term[方阵]{id="math.linear-algebra.square-matrix"}时，它还补上几个$0$坐标，或者丢掉几个坐标。
3. $U$把第$i$条坐标轴转到$\vb u_i$上。

平面上的正交矩阵是旋转或反射（reflection）。一般地，正交矩阵只是转动、翻转，不改变长度。改变长度的只有中间那一步。

设$A$有两列，至少有两行。它把平面上的单位圆变成椭圆，两条半轴沿$\vb u_1$和$\vb u_2$，长度就是对应的奇异值。只有一个奇异值不为 0 时，另一个方向被压扁，椭圆退化成线段（例 2）。两个都是 0 时，只剩原点。

列数更多、奇异值都不为$0$时，单位球面变成椭球面，道理一样。

回到开头的矩阵：

$$
A=\begin{pmatrix}1&1\\0&1\end{pmatrix},\qquad A\T A=\begin{pmatrix}1&1\\1&2\end{pmatrix}.
$$

$A\T A$的:term[特征多项式]{id="math.linear-algebra.characteristic-polynomial"}（characteristic polynomial）是$\lambda^2-3\lambda+1$，:term[特征值]{id="math.linear-algebra.eigenvalue"}是$\frac{3\pm\sqrt5}2$。开平方得$\frac{\sqrt5\pm1}2$，约是$1.618$和$0.618$。单位圆变成了以它们为半轴的椭圆，最远的点就在长轴的端点上。

特征值$1$只管$(1,0)$这一个方向，那里确实没有拉长。拉得最长的方向是$\vb v_1$，它不是$A$的:term[特征向量]{id="math.linear-algebra.eigenvector"}，所以特征值看不到它。

把$U\Sigma V\T$按列乘开，还可以写成一串矩阵之和：

$$
A=\sigma_1\vb u_1\vb v_1\T+\dots+\sigma_r\vb u_r\vb v_r\T .
$$

它和:term[谱分解]{id="math.linear-algebra.spectral-decomposition"}（spectral decomposition）的样子一样，只是左右两边的向量不同。不为零的奇异值的个数$r$就是$A$的:term[秩]{id="math.linear-algebra.rank"}（rank），证明见第 6 题。只留下前几项来代替$A$，会差多少，见第 8 题。

### 怎样求

1. 算$A\T A$的:term[特征值]{id="math.linear-algebra.eigenvalue"}和:term[单位特征向量]{id="math.linear-algebra.eigenvector"}，得到:term[奇异值]{id="math.linear-algebra.singular-value"}和$V$。
2. 用${\vb u_i=\frac{A\vb v_i}{\sigma_i}}$算出$U$的前$r$列。
3. ${m>r}$时，用[施密特正交化](lesson:math.linear-algebra.gram-schmidt#thm-gram-schmidt)（Gram-Schmidt process）把它们补成:term[正交规范基]{id="math.linear-algebra.orthonormal-basis"}（例 1）。

奇异值是确定的，$U$和$V$却不唯一。例如$\vb v_1$可以换成$-\vb v_1$，这时$\vb u_1$也跟着换号。

## 几何图像

:::anim{component="linear-map-2d"}
steps:
  - matrix: [[1/sqrt(2), 1/sqrt(2)], [-1/sqrt(2), 1/sqrt(2)]]
    label: |
      先作用$V\T$：$\vb v_1$、$\vb v_2$转到两条坐标轴上
  - matrix: [[3, 0], [0, 1]]
    label: |
      再作用$\Sigma$：横坐标乘以$3$，纵坐标不变
  - matrix: [[1/sqrt(10), -3/sqrt(10)], [3/sqrt(10), 1/sqrt(10)]]
    label: |
      最后作用$U$：两条坐标轴转到$\vb u_1$、$\vb u_2$上
range: { x: [-3.5, 3.5], y: [-3.5, 3.5] }
show: [circle, basis]
vectors:
  - x: 1/sqrt(2)
    y: 1/sqrt(2)
    label: |
      $\vb v_1$
  - x: -1/sqrt(2)
    y: 1/sqrt(2)
    label: |
      $\vb v_2$
:::

动画把$A=\frac1{\sqrt5}\begin{pmatrix}3&0\\4&5\end{pmatrix}$拆成三步。$A\T A=\begin{pmatrix}5&4\\4&5\end{pmatrix}$，:term[特征值]{id="math.linear-algebra.eigenvalue"}是 9 和 1，所以:term[奇异值]{id="math.linear-algebra.singular-value"}是 3 和 1。两个方向是

$$
\vb v_1=\frac1{\sqrt2}(1,1),\qquad\vb v_2=\frac1{\sqrt2}(-1,1).
$$

三步依次是：

- $V\T$顺时针转$45^\circ$，单位圆看上去没有变。
- $\Sigma$把单位圆变成横放的椭圆，半轴是$3$和$1$。
- $U$把椭圆转过去。$\vb v_1$最后落在长轴的端点$3\vb u_1$上。$\vb v_2$落在短轴的端点$\vb u_2$上。

第一步、第三步都是旋转，途中图形会先缩小一点，那只是过渡。每一步要看的是开头和结尾。

## 例题

### 例 1　一个$3\times2$矩阵

求$A=\begin{pmatrix}1&1\\0&1\\1&0\end{pmatrix}$的:term[奇异值分解]{id="math.linear-algebra.svd"}。

**为什么想到这么做**：$A$不是:term[方阵]{id="math.linear-algebra.square-matrix"}，没有:term[特征值]{id="math.linear-algebra.eigenvalue"}可说，先算二阶的:term[对称矩阵]{id="math.linear-algebra.symmetric-matrix"}$A\T A$。$U$是三阶的，由$A\vb v_i$只能得到两列，第三列要补。

**推导**：$A\T A=\begin{pmatrix}2&1\\1&2\end{pmatrix}$，特征值是 3 和 1，所以:term[奇异值]{id="math.linear-algebra.singular-value"}是$\sqrt3$和$1$。对应的:term[单位特征向量]{id="math.linear-algebra.eigenvector"}是

$$
\vb v_1=\frac1{\sqrt2}(1,1),\qquad\vb v_2=\frac1{\sqrt2}(1,-1).
$$

用$A$作用，再除以奇异值：

$$
\vb u_1=\frac{A\vb v_1}{\sqrt3}=\frac1{\sqrt6}(2,1,1),\qquad\vb u_2=\frac{A\vb v_2}1=\frac1{\sqrt2}(0,-1,1).
$$

和这两个都:term[正交]{id="math.linear-algebra.orthogonal"}的:term[单位向量]{id="math.linear-algebra.unit-vector"}，可以取${\vb u_3=\frac1{\sqrt3}(1,-1,-1)}$。于是${A=U\Sigma V\T}$，其中

$$
U=\begin{pmatrix}\frac2{\sqrt6}&0&\frac1{\sqrt3}\\\frac1{\sqrt6}&-\frac1{\sqrt2}&-\frac1{\sqrt3}\\\frac1{\sqrt6}&\frac1{\sqrt2}&-\frac1{\sqrt3}\end{pmatrix},\quad
\Sigma=\begin{pmatrix}\sqrt3&0\\0&1\\0&0\end{pmatrix},\quad
V=\begin{pmatrix}\frac1{\sqrt2}&\frac1{\sqrt2}\\\frac1{\sqrt2}&-\frac1{\sqrt2}\end{pmatrix}.
$$

$A$把平面上的单位圆送进空间，变成一个斜放的椭圆，半轴是$\sqrt3$和$1$。椭圆所在的平面和$\vb u_3$垂直。

### 例 2　秩为$1$的矩阵

求$A=\begin{pmatrix}2&2\\1&1\end{pmatrix}$的:term[奇异值]{id="math.linear-algebra.singular-value"}，说明它把单位圆变成什么。

**为什么想到这么做**：两列相同，$A$的:term[秩]{id="math.linear-algebra.rank"}是$1$，应该只有一个奇异值不为$0$。

**推导**：$A\T A=\begin{pmatrix}5&5\\5&5\end{pmatrix}$，:term[特征值]{id="math.linear-algebra.eigenvalue"}是 10 和 0，奇异值是$\sqrt{10}$和$0$。不为 0 的那个对应

$$
\vb v_1=\frac1{\sqrt2}(1,1),\qquad\vb u_1=\frac{A\vb v_1}{\sqrt{10}}=\frac1{\sqrt{20}}(4,2)=\frac1{\sqrt5}(2,1).
$$

所以${A=\sqrt{10}\,\vb u_1\vb v_1\T}$，只有一项。

单位圆被压成一条线段，它沿$(2,1)$方向，长是$2\sqrt{10}$，中点在原点。压掉的是${\vb v_2=\frac1{\sqrt2}(1,-1)}$这个方向：不管沿它走多远，变过去都停在同一点。

## 常见误区

- 「:term[奇异值]{id="math.linear-algebra.singular-value"}就是:term[特征值]{id="math.linear-algebra.eigenvalue"}。」开头的$\begin{pmatrix}1&1\\0&1\end{pmatrix}$，特征值都是 1，奇异值却约是 1.618 和 0.618。特征值看的是变过以后仍在原来那条直线上的向量，变成了原来的几倍。奇异值看的是$\vb v_i$这组互相垂直的:term[单位向量]{id="math.linear-algebra.unit-vector"}，变成了多长。
- 「:term[奇异值分解]{id="math.linear-algebra.svd"}里${U=V}$。」一般不相等。例 1 里$U$是三阶的，$V$是二阶的，连阶数都不同。
- 「奇异值可以是负数。」奇异值是平方根，量的是:term[长度]{id="math.linear-algebra.length"}，不小于$0$。
- 「只有:term[方阵]{id="math.linear-algebra.square-matrix"}才有奇异值分解。」例 1 是$3\times2$矩阵。任何实矩阵都有。
