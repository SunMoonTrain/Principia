---
id: math.linear-algebra.dual-space
title: |
  对偶空间与对偶基
goal: |
  会求对偶基，并知道向量和线性函数（余向量）在换基时按相反的方式变换。
prerequisites: [math.linear-algebra.change-of-basis, math.linear-algebra.kernel-image]
minutes: 35
summary: |
  线性函数组成对偶空间；换基时余向量和向量的坐标反着变。
status: reviewed
---

## 这一节要回答的问题

设想一家早点铺，豆浆 3 元一杯，油条 2 元一根。有人买了 3 杯豆浆、4 根油条，付了 17 元。

后来铺子改成只卖两种套餐，价钱照单价加起来算。甲套餐是 1 杯豆浆、1 根油条，5 元。乙套餐是 1 杯豆浆、2 根油条，7 元。同样这些早点，正好是 2 份甲、1 份乙，还是 17 元。

订单从$(3,4)$变成了$(2,1)$，两个数都变小了。价目表从$(3,2)$变成了$(5,7)$，两个数都变大了。改用套餐只是换了一种数法，为什么这两组数往相反的方向变，总价却分文不差？

订单是向量。[坐标与基变换](lesson:math.linear-algebra.change-of-basis)讲了换一组:term[基]{id="math.linear-algebra.basis"}（basis）时，向量的坐标怎样变。价目表把每份订单变成一个数。这种「把向量变成数」的东西，本身算不算向量，坐标又怎样变？

## 讲解

### 线性函数与对偶空间

买$x$杯豆浆、$y$根油条，总价是${f(x,y)=3x+2y}$。为了能放心地做向量运算，这里让$x$、$y$取任意实数。

两份订单合起来付的钱，等于分开付的钱之和。订单变成$c$倍，总价也变成$c$倍。所以算总价是一个:term[线性映射]{id="math.linear-algebra.linear-map"}（linear map），只是结果是一个数。

把豆浆和油条的单价换掉，就得到另一个这样的$f$。两张价目表还可以相加。比如一张是进价，一张是每件赚的钱，加起来就是售价。

::anchor{id="def-dual-space"}
从:term[向量空间]{id="math.linear-algebra.vector-space"}（vector space）$V$到$\R$的线性映射，叫作$V$上的:term[线性函数]{id="math.linear-algebra.linear-functional"}（linear functional），也叫:term[余向量]{id="math.linear-algebra.covector"}（covector）。$V$上全体线性函数按$(f+g)(\vb v)=f(\vb v)+g(\vb v)$、$(cf)(\vb v)=cf(\vb v)$相加、:term[数乘]{id="math.linear-algebra.scalar-multiplication"}（scalar multiplication），组成一个向量空间，叫作$V$的:term[对偶空间]{id="math.linear-algebra.dual-space"}（dual space），记作$V^*$。

读法：线性函数吃进一个向量，吐出一个数。两个线性函数相加，就是把各自吐出的数相加。

为什么这样定义：线性函数能相加、能数乘，八条运算律都归结为数的运算律。所以它们自己也组成向量空间。于是:term[基]{id="math.linear-algebra.basis"}、:term[维数]{id="math.linear-algebra.dimension"}（dimension）、坐标这些办法，对它们照样能用。

在$\R^n$上，线性函数由它在:term[标准基向量]{id="math.linear-algebra.standard-basis-vector"}（standard basis vectors）上的值决定。记${a_i=f(\vb e_i)}$，则

$$
f(\vb x)=a_1x_1+\dots+a_nx_n .
$$

$\R^3$上的$2x-y+3z$就是一个例子。它在三个标准基向量上的值依次是$2$、$-1$、$3$，正好是三个系数。所以$\R^n$上的$f$就是一个$1\times n$矩阵，也就是一个行向量（row vector）。它乘列向量（column vector）$\vb x$，得到一个数。

$V$不一定是$\R^n$。在$P_2$上取值${p\mapsto p(1)}$，也是一个线性函数。

边界情况：

- 处处为$0$的零函数也是线性函数，它是$V^*$的:term[零向量]{id="math.linear-algebra.zero-vector"}（zero vector）。
- 中学里的一次函数${y=kx+b}$，在${b\ne0}$时不把零送到零，不是这里说的线性函数。要是早点铺每单另收 1 元包装费，总价也就不是订单的线性函数了。

### 对偶基

接着看套餐。取$\R^2$的:term[基]{id="math.linear-algebra.basis"}${\vb b_1=(1,1)}$、${\vb b_2=(1,2)}$，它们就是甲、乙两种套餐。订单${\vb v=(x,y)}$合多少份甲、多少份乙？由[坐标与向量](lesson:math.linear-algebra.change-of-basis#thm-basis-matrix)，这两个数是$P_{\mathcal B}^{-1}\vb v$，其中

$$
P_{\mathcal B}=\begin{pmatrix}1&1\\1&2\end{pmatrix},\qquad
P_{\mathcal B}^{-1}=\begin{pmatrix}2&-1\\-1&1\end{pmatrix}.
$$

所以甲要$2x-y$份，乙要$-x+y$份。两个份数都由订单决定，而且都是订单的:term[线性函数]{id="math.linear-algebra.linear-functional"}。

::anchor{id="def-dual-basis"}
设$\mathcal B=(\vb b_1,\dots,\vb b_n)$是$V$的一组基。满足$f_i(\vb b_i)=1$、$f_i(\vb b_j)=0$（$j\ne i$）的线性函数$f_1,\dots,f_n$，叫作$\mathcal B$的:term[对偶基]{id="math.linear-algebra.dual-basis"}（dual basis）。

读法：$f_i$专管第$i$个基向量。它在$\vb b_i$上报$1$，在别的基向量上都报$0$。

为什么这样定义：设${\vb v=c_1\vb b_1+\dots+c_n\vb b_n}$。把$f_i$作用上去，别的项都是$0$，只剩${f_i(\vb v)=c_i}$。所以$f_i$正是「取第$i$个坐标」这个函数。套餐的例子里，${f_1=2x-y}$数甲的份数，${f_2=-x+y}$数乙的份数。

边界情况：$f_i$由整组基决定，不是只由$\vb b_i$决定。甲套餐不变，只把乙套餐换掉，同一份订单要的甲的份数一般也会变。所以单给一个向量$\vb b_1$，谈不上「$\vb b_1$的对偶」是哪一个函数。

::anchor{id="thm-dual-basis"}
**对偶基是一组基**　设$\mathcal B=(\vb b_1,\dots,\vb b_n)$是$V$的一组基。它的对偶基存在而且唯一，是$V^*$的一组基，所以$\dim V^*=\dim V$；每个线性函数都写成$f=f(\vb b_1)f_1+\dots+f(\vb b_n)f_n$。在$\R^n$里，$f_i$就是矩阵$P_{\mathcal B}^{-1}$的第$i$行（乘列向量$\vb x$）。

读法：要知道一个线性函数，只要问它在每个基向量上取什么值。这些值就是它在对偶基下的坐标。早点铺只要给每种套餐标上价钱，所有订单的总价就都定了。

:::proof
**证明思路**：先看存在和唯一。设${\vb v=c_1\vb b_1+\dots+c_n\vb b_n}$。线性函数$f$在$\vb v$上的值是${c_1f(\vb b_1)+\dots+c_nf(\vb b_n)}$。所以$f$由它在基上的值完全决定。

这些值又可以随便指定。要${f(\vb b_j)=a_j}$，令${f(\vb v)=a_1c_1+\dots+a_nc_n}$就行。坐标保持加法和:term[数乘]{id="math.linear-algebra.scalar-multiplication"}，所以它是线性的。于是满足条件的$f_i$存在，而且只有一个。

再看:term[线性无关]{id="math.linear-algebra.linearly-independent"}（linearly independent）。设${a_1f_1+\dots+a_nf_n=0}$。两边作用在$\vb b_j$上，左边只剩$a_j$，所以${a_j=0}$。每个系数都这样看一遍，就全是零。

再看:term[生成]{id="math.linear-algebra.span"}（span）。把${f(\vb b_1)f_1+\dots+f(\vb b_n)f_n}$作用在$\vb b_j$上，得到的正是$f(\vb b_j)$。它和$f$在整组基上的值都一样，所以两者是同一个函数。每个线性函数都这样写得出来，对偶基就生成$V^*$。

最后看$\R^n$。矩阵$P_{\mathcal B}$的第$j$列是$\vb b_j$。拿$P_{\mathcal B}^{-1}$的第$i$行去乘它，得到的就是${P_{\mathcal B}^{-1}P_{\mathcal B}=I}$里的一个数。这个数在${i=j}$时是 1，否则是 0，正是$f_i$该有的值。
:::

### 换基时，向量和余向量反着变

上面的定理说，:term[线性函数]{id="math.linear-algebra.linear-functional"}$f$在:term[对偶基]{id="math.linear-algebra.dual-basis"}下的坐标，就是它在各个基向量上的值。把它们写成一行，记作

$$
[f]_{\mathcal B}=\bigl(f(\vb b_1),\dots,f(\vb b_n)\bigr).
$$

于是${f(\vb v)=[f]_{\mathcal B}[\vb v]_{\mathcal B}}$，就是行乘列。换一组:term[基]{id="math.linear-algebra.basis"}时，这一行怎样变？

::anchor{id="thm-dual-change"}
**:term[余向量]{id="math.linear-algebra.covector"}的坐标跟着基变**　设$\mathcal B$、$\mathcal C$是$V$的两组基。则$[f]_{\mathcal C}=[f]_{\mathcal B}P_{\mathcal B\leftarrow\mathcal C}$，而$[\vb v]_{\mathcal C}=P_{\mathcal B\leftarrow\mathcal C}^{-1}[\vb v]_{\mathcal B}$：余向量的坐标用$P_{\mathcal B\leftarrow\mathcal C}$去乘，向量的坐标用它的逆去乘，两者正好相反。

读法：矩阵$P_{\mathcal B\leftarrow\mathcal C}$的各列，写的是新的基向量怎样由旧的配成。余向量的坐标照着这个配法变，向量的坐标倒着变。

:::proof
**证明思路**：记${P_{\mathcal B\leftarrow\mathcal C}=(p_{jk})}$。它的第$k$列是$[\vb c_k]_{\mathcal B}$，即${\vb c_k=\sum_jp_{jk}\vb b_j}$。$f$是线性的，所以

$$
f(\vb c_k)=\sum_jf(\vb b_j)p_{jk}.
$$

左边是$[f]_{\mathcal C}$的第$k$个数。右边正是行$[f]_{\mathcal B}$乘矩阵的第$k$列。

向量那一边就是[换算坐标](lesson:math.linear-algebra.change-of-basis#thm-change-of-basis)，加上${P_{\mathcal C\leftarrow\mathcal B}=P_{\mathcal B\leftarrow\mathcal C}^{-1}}$。
:::

两者一乘，中间的矩阵和它的逆消掉了：

$$
[f]_{\mathcal C}[\vb v]_{\mathcal C}=[f]_{\mathcal B}P_{\mathcal B\leftarrow\mathcal C}\,P_{\mathcal B\leftarrow\mathcal C}^{-1}[\vb v]_{\mathcal B}=[f]_{\mathcal B}[\vb v]_{\mathcal B}.
$$

所以$f(\vb v)$这个数和基无关。

现在回答早点铺的问题。旧的基$\mathcal B$是「一杯豆浆」和「一根油条」，新的基$\mathcal C$是甲、乙两种套餐。前面讲对偶基时只用到套餐这一组基，那里把它记作$\mathcal B$，这里换了记号。

矩阵$P_{\mathcal B\leftarrow\mathcal C}$简写成$P$，它的两列就是两种套餐的配法，${P=\begin{pmatrix}1&1\\1&2\end{pmatrix}}$。价目表是余向量，订单是向量：

$$
(3,2)P=(5,7),\qquad P^{-1}\begin{pmatrix}3\\4\end{pmatrix}=\begin{pmatrix}2\\1\end{pmatrix}.
$$

套餐比单件装得多，所以每份的价钱变大，这份订单要的份数变少。一个乘了$P$，一个乘了$P^{-1}$，乘起来正好抵消，${5\times2+7\times1=3\times3+2\times4=17}$。

两组数一个变大、一个变小，是这个例子里的数凑成的。「反着变」说的是一个乘$P$、一个乘$P^{-1}$，不是说每个数的大小总相反。例如买 3 杯豆浆、3 根油条，合 3 份甲、0 份乙，第一个数就没有变。

## 几何图像

![一个平面图：从原点 O 出发的两个基向量 b1 = (1, 1)、b2 = (1, 2)。四条虚线：f1 = 0 过原点、沿 b2 的方向；f1 = 1 过 b1 的终点、也平行于 b2；f2 = 0 过原点、沿 b1 的方向；f2 = 1 过 b2 的终点、平行于 b1。每条虚线旁标着它的名字。下面一行写着 f1(b1) = 1，f1(b2) = 0；f2(b1) = 0，f2(b2) = 1](dual-basis.svg)

图里是套餐例子的:term[基]{id="math.linear-algebra.basis"}${\vb b_1=(1,1)}$、${\vb b_2=(1,2)}$。它的:term[对偶基]{id="math.linear-algebra.dual-basis"}是${f_1=2x-y}$、${f_2=-x+y}$。

在平面上，不为零的:term[线性函数]{id="math.linear-algebra.linear-functional"}取同一个值的点，组成一条直线。每条虚线旁标出了是哪个函数取哪个值。

- $f_1$的两条直线都:term[平行]{id="math.linear-algebra.parallel"}（parallel）于$\vb b_2$。沿$\vb b_2$走，$f_1$的值不变，所以${f_1(\vb b_2)=0}$。
- $\vb b_1$从${f_1=0}$走到${f_1=1}$。它一直留在${f_2=0}$上。所以${f_1(\vb b_1)=1}$，${f_2(\vb b_1)=0}$。

$f_i(\vb b_j)$是$1$还是$0$，从图上直接就能读出来。

## 例题

### 例 1　求对偶基

取$\R^3$的一组:term[基]{id="math.linear-algebra.basis"}：

$$
\vb b_1=(1,0,0),\qquad\vb b_2=(1,1,0),\qquad\vb b_3=(1,1,1).
$$

求它的:term[对偶基]{id="math.linear-algebra.dual-basis"}。

**为什么想到这么做**：对偶基就是$P_{\mathcal B}^{-1}$的各行。$P_{\mathcal B}$的左下角全是$0$，逆很好求。

**推导**：由[用初等行变换求逆](lesson:math.linear-algebra.matrix-inverse#thm-gauss-jordan)得

$$
P_{\mathcal B}=\begin{pmatrix}1&1&1\\0&1&1\\0&0&1\end{pmatrix},\qquad
P_{\mathcal B}^{-1}=\begin{pmatrix}1&-1&0\\0&1&-1\\0&0&1\end{pmatrix}.
$$

所以${f_1=x-y}$，${f_2=y-z}$，${f_3=z}$。

拿${f_2=y-z}$验算一下。它在三个基向量上的值依次是${0-0=0}$、${1-0=1}$、${1-1=0}$。另外两个同样验得。

这个结果说明，要把$(x,y,z)$写成这组基的组合，系数不用解方程组，直接代进三个函数：

$$
(x,y,z)=(x-y)\vb b_1+(y-z)\vb b_2+z\vb b_3 .
$$

### 例 2　反过来：由线性函数找基

取$P_2$上的三个:term[线性函数]{id="math.linear-algebra.linear-functional"}：

$$
E_0(p)=p(0),\qquad E_1(p)=p(1),\qquad E_2(p)=p(2).
$$

求$P_2$的一组:term[基]{id="math.linear-algebra.basis"}$p_0,p_1,p_2$，使$E_0,E_1,E_2$正好是它的:term[对偶基]{id="math.linear-algebra.dual-basis"}。

**为什么想到这么做**：$E_i(p_j)$就是$p_j$在${x=i}$处的值。要它在${i=j}$时是$1$，否则是$0$。所以在 0、1、2 三个点里，$p_j$只在${x=j}$处取 1，在另外两点都取零。两个零点给出两个因式，只差一个倍数。

**推导**：$p_0$在 1、2 两处为零，所以${p_0=c(x-1)(x-2)}$。由${p_0(0)=2c=1}$，得${c=\frac12}$。另外两个同样求，

$$
p_0=\tfrac12(x-1)(x-2),\qquad p_1=-x(x-2),\qquad p_2=\tfrac12x(x-1).
$$

再验证它们是一组基。设${a_0p_0+a_1p_1+a_2p_2=0}$。在${x=0}$处取值，后两项是$0$，得${a_0=0}$。同样在 1、2 两处取值，得${a_1=0}$、${a_2=0}$。

所以它们:term[线性无关]{id="math.linear-algebra.linearly-independent"}。$P_2$是三维的，三个线性无关的向量就是一组基（[个数对了，只需查一条](lesson:math.linear-algebra.basis-dimension#thm-basis-criteria)）。

对偶基里的$E_i$就是「取坐标」。所以每个${p\in P_2}$都写成

$$
p=p(0)p_0+p(1)p_1+p(2)p_2 .
$$

这个式子说，知道了$p$在三个点上的值，不用解方程，就能把$p$写出来。[线性映射的核与像](lesson:math.linear-algebra.kernel-image)第 7 题说明这样的多项式存在而且唯一，这里给出了它的式子。它叫作插值多项式（interpolation polynomial）。

## 常见误区

- 「:term[对偶基]{id="math.linear-algebra.dual-basis"}里的$f_1$只由$\vb b_1$决定。」取${\vb b_1=(1,0)}$。配上${\vb b_2=(0,1)}$时，${f_1=x}$。配上${\vb b_2=(1,1)}$时，${f_1=x-y}$，因为它要在新的$\vb b_2$上取零。
- 「:term[余向量]{id="math.linear-algebra.covector"}的坐标和向量的坐标用同一个矩阵换算。」一个用$P_{\mathcal B\leftarrow\mathcal C}$，一个用它的逆。正因为这样，$f(\vb v)$才和:term[基]{id="math.linear-algebra.basis"}无关。
- 「$V^*$和$V$是同一个空间。」$V$是:term[有限维]{id="math.linear-algebra.finite-dimensional"}（finite-dimensional）的时，两者:term[维数]{id="math.linear-algebra.dimension"}相同，却是不同的东西。$P_2^*$里的元素是${p\mapsto p(1)}$这样的函数，不是多项式。
- 「$f(\vb v)$的值随着基变。」变的只是坐标，$f(\vb v)$是一个数，和基无关。换成套餐来数，那份订单还是 17 元。
