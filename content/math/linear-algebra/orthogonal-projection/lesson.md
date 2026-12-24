---
id: math.linear-algebra.orthogonal-projection
title: |
  正交补与正交投影
goal: |
  会求一个向量在子空间上的正交投影，说明它是子空间里离这个向量最近的点，并把空间写成子空间和它的正交补的直和。
prerequisites: [math.linear-algebra.inner-product-spaces]
minutes: 37
summary: |
  向量在子空间上的正交投影，是子空间里离它最近的点。
status: reviewed
---

## 这一节要回答的问题

在$[0,1]$上，要用一条直线代替抛物线${y=x^2}$，哪一条最好？最先想到的，多半是连接两个端点的${y=x}$。它在两头分毫不差。

可要是拿误差的平方在$[0,1]$上的积分来计较，${y=x}$并不是最好的。另有一条直线，算出的积分只有它的六分之一，两头却都没有碰到抛物线。它是哪一条，怎样不靠试就把它找出来？

[内积空间](lesson:math.linear-algebra.inner-product-spaces)里说，函数也是向量，误差平方的积分就是两个函数之差的:term[长度]{id="math.linear-algebra.length"}（length）的平方。所以这其实是一道几何题：在一个:term[子空间]{id="math.linear-algebra.subspace"}（subspace）里，找离给定的向量最近的那一点。

## 讲解

### 正交补

在$\R^3$里取:term[点积]{id="math.linear-algebra.dot-product"}（dot product），看一个过原点的平面。和平面里每个向量都:term[正交]{id="math.linear-algebra.orthogonal"}（orthogonal）的向量，组成一条过原点的直线。反过来，和这条直线上每个向量都正交的向量，正好又组成原来的平面。换成一般的:term[子空间]{id="math.linear-algebra.subspace"}，也可以这样配上另一半。

::anchor{id="def-orthogonal-complement"}
设$W$是:term[内积空间]{id="math.linear-algebra.inner-product-space"}（inner product space）$V$的子空间。$V$中和$W$里每个向量都正交的向量全体，叫作$W$的:term[正交补]{id="math.linear-algebra.orthogonal-complement"}（orthogonal complement），记作$W^\perp$。

读法：$W^\perp$里的向量，要和$W$里的向量个个正交，有一个不正交就不算。

为什么这样定义：后面要把一个向量分成两部分。一部分在$W$里，另一部分要和$W$里每个向量都正交，它就落在$W^\perp$里。

$W^\perp$也是子空间。$\vb 0$和每个向量都正交，所以在$W^\perp$里。两个向量和每个${\vb w\in W}$的:term[内积]{id="math.linear-algebra.inner-product"}（inner product）都是$0$时，它们相加，或者乘以一个数，结果仍是这样。

要判断一个向量在不在$W^\perp$里，不必把$W$里的向量全试一遍。设$W$由$\vb w_1,\dots,\vb w_k$:term[生成]{id="math.linear-algebra.span"}（span），只要和这$k$个向量都正交就够了。$W$里的向量都是它们的:term[线性组合]{id="math.linear-algebra.linear-combination"}（linear combination），内积可以逐项拆开，每一项都是$0$。

边界情况：

- ${\{\vb 0\}^\perp=V}$，因为每个向量都和$\vb 0$正交。
- ${V^\perp=\{\vb 0\}}$。$V^\perp$里的向量也要和自己正交，这样的向量只有$\vb 0$。
- 同样的道理，${W\cap W^\perp=\{\vb 0\}}$。

### 正交投影

::anchor{id="def-orthogonal-projection"}
设$W$是:term[内积空间]{id="math.linear-algebra.inner-product-space"}$V$的:term[子空间]{id="math.linear-algebra.subspace"}，$\vb v\in V$。如果$\vb p\in W$，并且$\vb v-\vb p\in W^\perp$，就说$\vb p$是$\vb v$在$W$上的:term[正交投影]{id="math.linear-algebra.orthogonal-projection"}（orthogonal projection），记作$\operatorname{proj}_W\vb v$。

读法：$\vb p$是$W$里的向量。从$\vb v$里拿走它，剩下的和$W$里每个向量都:term[正交]{id="math.linear-algebra.orthogonal"}。

为什么这样定义：这样就把$\vb v$写成了${\vb p+(\vb v-\vb p)}$。前一部分在$W$里，后一部分在$W^\perp$里。

$W$是一条直线时，由一个不为零的向量$\vb u$生成。这时$\vb p$就是[点积、长度与夹角](lesson:math.linear-algebra.dot-product#def-projection)里$\vb v$在$\vb u$上的:term[投影]{id="math.linear-algebra.projection"}（projection）。

这样的$\vb p$最多一个。设$\vb p'$也满足条件，$\vb p-\vb p'$就在$W$里。它又等于${(\vb v-\vb p')-(\vb v-\vb p)}$，是$W^\perp$中两个向量之差，也在$W^\perp$里。两个子空间只有$\vb 0$是公共的，所以${\vb p=\vb p'}$。

边界情况：

- ${\vb v\in W}$时，${\operatorname{proj}_W\vb v=\vb v}$，剩下的是$\vb 0$。$\vb 0$没有方向，所以只说它和$W$「正交」，不说「垂直」。
- ${\vb v\in W^\perp}$时，${\operatorname{proj}_W\vb v=\vb 0}$。

::anchor{id="thm-projection-exists"}
**投影的存在和求法**　设$W$是:term[有限维]{id="math.linear-algebra.finite-dimensional"}（finite-dimensional）的子空间，$\vb w_1,\dots,\vb w_k$是它的一组:term[基]{id="math.linear-algebra.basis"}（basis）。则$\operatorname{proj}_W\vb v=c_1\vb w_1+\dots+c_k\vb w_k$存在，系数由方程组$\sum_{j=1}^kc_j\langle\vb w_j,\vb w_i\rangle=\langle\vb v,\vb w_i\rangle$（$i=1,\dots,k$）唯一确定；若这组基两两正交，$c_i=\frac{\langle\vb v,\vb w_i\rangle}{\langle\vb w_i,\vb w_i\rangle}$。

读法：有几个基向量，就列几个一次方程。第$i$个方程说的是，减去投影以后剩下的向量和$\vb w_i$正交。基两两正交时，每个方程只剩一个未知数，系数直接写得出来。

:::proof
**证明思路**：要${\vb v-\sum_jc_j\vb w_j}$和每个$\vb w_i$正交。把:term[内积]{id="math.linear-algebra.inner-product"}展开，正是定理里的方程组，有$k$个方程、$k$个未知数。

先看对应的:term[齐次线性方程组]{id="math.linear-algebra.homogeneous-system"}（homogeneous linear system）。设${\sum_jc_j\langle\vb w_j,\vb w_i\rangle=0}$对每个$i$成立，令${\vb u=\sum_jc_j\vb w_j}$。这就是说$\vb u$和每个$\vb w_i$正交，所以

$$
\langle\vb u,\vb u\rangle=\sum_ic_i\langle\vb u,\vb w_i\rangle=0 .
$$

于是${\vb u=\vb 0}$。基是:term[线性无关]{id="math.linear-algebra.linearly-independent"}（linearly independent）的，所以各${c_j=0}$。齐次方程组只有零解（trivial solution）。

因此化成:term[行阶梯形]{id="math.linear-algebra.row-echelon-form"}（row echelon form）以后，每一列都有:term[主元]{id="math.linear-algebra.pivot"}（pivot）。方程和未知数一样多，每一行也就都有主元，原方程组恰有一个解。

基两两正交时，第$i$个方程只剩${c_i\langle\vb w_i,\vb w_i\rangle=\langle\vb v,\vb w_i\rangle}$。基向量不是$\vb 0$，$\langle\vb w_i,\vb w_i\rangle$不为零，除过去就得$c_i$。
:::

所以两两正交的基最方便。这时只要分别投到每个基向量上，再加起来。基不正交时要解方程组，例 1 就是这样。

定理只要求$W$有限维，$V$可以是无限维（infinite-dimensional）的，例如$C[a,b]$。向一个有限维的函数子空间投影，总是做得到。$W$无限维时，这条定理就不能保证投影存在。

### 最近的点

空间里一点到一个平面，垂线段最短。换成:term[内积空间]{id="math.linear-algebra.inner-product-space"}里的:term[子空间]{id="math.linear-algebra.subspace"}，道理一样。

::anchor{id="thm-best-approximation"}
**:term[正交投影]{id="math.linear-algebra.orthogonal-projection"}离得最近**　设$\vb p=\operatorname{proj}_W\vb v$。对$W$中每个$\vb w$，都有$\|\vb v-\vb w\|\ge\|\vb v-\vb p\|$，等号只在$\vb w=\vb p$时成立。

读法：只许用$W$里的向量代替$\vb v$时，用投影误差最小，换成别的都更差。

:::proof
**证明思路**：把误差拆成两段，

$$
\vb v-\vb w=(\vb v-\vb p)+(\vb p-\vb w).
$$

后一段在$W$里，前一段在$W^\perp$里，两段:term[正交]{id="math.linear-algebra.orthogonal"}。由[勾股定理](lesson:math.linear-algebra.inner-product-spaces#thm-pythagorean)，

$$
\|\vb v-\vb w\|^2=\|\vb v-\vb p\|^2+\|\vb p-\vb w\|^2\ge\|\vb v-\vb p\|^2 .
$$

等号只在${\vb p-\vb w=\vb 0}$时成立。
:::

所以$\|\vb v-\operatorname{proj}_W\vb v\|$就是$\vb v$到$W$的距离。

在$C[a,b]$里，两个函数之差的:term[范数]{id="math.linear-algebra.norm"}（norm）的平方是

$$
\|f-g\|^2=\int_a^b\bigl(f(x)-g(x)\bigr)^2\dd x .
$$

所以$f$的正交投影，就是$W$里使误差平方的积分最小的那个函数。开头要找的直线就这样求（例 2）。

同一个办法也用在$[-\pi,\pi]$上的三角函数上。取定$N$，拿下面这些函数作:term[线性组合]{id="math.linear-algebra.linear-combination"}：

$$
1,\ \cos x,\ \sin x,\ \dots,\ \cos Nx,\ \sin Nx .
$$

这样得到的函数，叫作次数不超过$N$的三角多项式（trigonometric polynomial）。它们组成一个子空间，$f$在上面的正交投影，正是:term[傅里叶级数]{id="math.analysis.fourier-series"}（Fourier series）的第$N$个:term[部分和]{id="math.calculus.partial-sum"}（partial sum）。证明见[贝塞尔不等式与帕塞瓦尔等式](lesson:math.analysis.parseval#thm-best-approximation)。

### 直和

$\R^3$里每个向量都能分成水平、竖直两部分，而且只有一种分法。把这件事说得一般一些：

::anchor{id="def-direct-sum"}
设$W_1$、$W_2$是:term[向量空间]{id="math.linear-algebra.vector-space"}（vector space）$V$的:term[子空间]{id="math.linear-algebra.subspace"}。如果$V$的每个向量都能唯一地写成$W_1$中一个向量与$W_2$中一个向量之和，就说$V$是$W_1$与$W_2$的:term[直和]{id="math.linear-algebra.direct-sum"}（direct sum），记作$V=W_1\oplus W_2$。

读法：两边各出一个向量，加起来凑成$\vb v$。总凑得出，而且只有一种凑法。

为什么这样定义：这样分了以后，一个向量就相当于一对向量，两部分可以分开处理。$\R^3$是$xy$平面和$z$轴的直和，分出的就是水平、竖直两部分。

每个向量都写得出来以后，「唯一」等价于${W_1\cap W_2=\{\vb 0\}}$：

- 设交集（intersection）里只有$\vb 0$。若${\vb x+\vb y=\vb x'+\vb y'}$，则${\vb x-\vb x'=\vb y'-\vb y}$同时在两个子空间里，只能是$\vb 0$。两种写法就是同一种。
- 设交集里有不为零的$\vb z$。它可以写成$\vb z+\vb 0$，$\vb z$由$W_1$出。也可以写成$\vb 0+\vb z$，$\vb z$由$W_2$出。写法就不唯一。

边界情况：$xy$平面和$xz$平面，加起来也得到整个$\R^3$。可是它们的交集是$x$轴，分法不唯一，所以不是直和。

::anchor{id="thm-orthogonal-decomposition"}
**:term[正交分解]{id="math.linear-algebra.orthogonal-decomposition"}（orthogonal decomposition）**　$W$是:term[内积空间]{id="math.linear-algebra.inner-product-space"}$V$的:term[有限维]{id="math.linear-algebra.finite-dimensional"}子空间时，$V=W\oplus W^\perp$。$V$也有限维时，$\dim W+\dim W^\perp=\dim V$，并且$(W^\perp)^\perp=W$。

读法：$W$和它的:term[正交补]{id="math.linear-algebra.orthogonal-complement"}，把整个空间不缺不重地分成两份。$V$有限维时，两份的:term[维数]{id="math.linear-algebra.dimension"}（dimension）加起来正好是总数，再取一次正交补，又回到$W$。

:::proof
**证明思路**：每个$\vb v$都写得出来，

$$
\vb v=\operatorname{proj}_W\vb v+(\vb v-\operatorname{proj}_W\vb v),
$$

前一项在$W$里，后一项在$W^\perp$里。又${W\cap W^\perp=\{\vb 0\}}$，所以写法唯一。

把两个子空间的:term[基]{id="math.linear-algebra.basis"}合起来，就是$V$的一组基，所以维数相加。这一步和${(W^\perp)^\perp=W}$的完整证明都在第 5 题。
:::

## 几何图像

![斜着画的一个平行四边形代表平面 W。从原点 O 出发的向量 v 指向平面上方，v 的终点向平面作竖直的虚线，落在平面上的点 p = proj_W v，那里画了直角记号；平面上另取一点 w，从 v 的终点到 w、从 p 到 w 各画一条虚线。下方两行字：v − p 和 W 里每个向量都正交，所以 ‖v − w‖² = ‖v − p‖² + ‖p − w‖² ≥ ‖v − p‖²。](projection.svg)

图里斜放的平行四边形，代表二维的:term[子空间]{id="math.linear-algebra.subspace"}$W$。从$\vb v$的终点向$W$作垂线，垂足就是${\vb p=\operatorname{proj}_W\vb v}$。图上画成虚线的$\vb v-\vb p$，和$W$里每个向量都:term[正交]{id="math.linear-algebra.orthogonal"}。

在平面里任取另一点$\vb w$，它和$\vb v$、$\vb p$连成一个直角三角形。直角在$\vb p$处。$\|\vb v-\vb w\|$是斜边，总比直角边$\|\vb v-\vb p\|$长。这就是讲解里最近的点的定理。

## 例题

### 例 1　向平面投影

在$\R^3$里取:term[点积]{id="math.linear-algebra.dot-product"}。$W$由${\vb w_1=(1,1,0)}$、${\vb w_2=(1,0,1)}$:term[生成]{id="math.linear-algebra.span"}。求${\vb v=(1,2,3)}$在$W$上的:term[正交投影]{id="math.linear-algebra.orthogonal-projection"}，以及它到$W$的距离。

**为什么想到这么做**：${\vb w_1\cdot\vb w_2=1}$，不是$0$，这组:term[基]{id="math.linear-algebra.basis"}不:term[正交]{id="math.linear-algebra.orthogonal"}。不能分别:term[投影]{id="math.linear-algebra.projection"}再相加，要解定理里的方程组。

**推导**：先算五个点积，

$$
\begin{gathered}
\vb w_1\cdot\vb w_1=2,\qquad\vb w_1\cdot\vb w_2=1,\qquad\vb w_2\cdot\vb w_2=2,\\
\vb v\cdot\vb w_1=3,\qquad\vb v\cdot\vb w_2=4 .
\end{gathered}
$$

方程组是${2c_1+c_2=3}$、${c_1+2c_2=4}$。解得${c_1=\frac23}$、${c_2=\frac53}$。所以

$$
\begin{aligned}
\vb p&=\tfrac23(1,1,0)+\tfrac53(1,0,1)=\bigl(\tfrac73,\tfrac23,\tfrac53\bigr),\\
\vb v-\vb p&=\tfrac43(-1,1,1).
\end{aligned}
$$

$\vb v-\vb p$和两个基向量的点积都是$0$，投影没有算错。距离是

$$
\|\vb v-\vb p\|=\frac43\sqrt3=\frac4{\sqrt3}\approx2.31 .
$$

平面$W$里，离$(1,2,3)$最近的点是$\bigl(\frac73,\frac23,\frac53\bigr)$。平面里别的点，都比这一点离它更远。

还可以绕到另一边验算。${\vb n=(-1,1,1)}$和两个基向量都正交，它生成$W^\perp$。$\vb v$在$\vb n$上的投影是

$$
\frac{\vb v\cdot\vb n}{\vb n\cdot\vb n}\vb n=\frac43\vb n ,
$$

正是$\vb v-\vb p$。

### 例 2　用一次函数逼近$x^2$

在$C[0,1]$里取:term[积分内积]{id="math.linear-algebra.inner-product"}。$W$是由$1$、$x$:term[生成]{id="math.linear-algebra.span"}的:term[子空间]{id="math.linear-algebra.subspace"}，里面的函数画出来都是直线。求$x^2$在$W$上的:term[正交投影]{id="math.linear-algebra.orthogonal-projection"}，并和过两个端点的直线${y=x}$比较误差。

**为什么想到这么做**：直线写成${y=c_0+c_1x}$，最好的那一条要让$\int_0^1(x^2-c_0-c_1x)^2\dd x$最小。由[正交投影离得最近](lesson:math.linear-algebra.orthogonal-projection#thm-best-approximation)，它正是正交投影。${\langle1,x\rangle=\frac12}$，$1$和$x$不:term[正交]{id="math.linear-algebra.orthogonal"}，所以要解方程组。

**推导**：五个内积都是幂函数的积分，

$$
\begin{gathered}
\langle1,1\rangle=1,\qquad\langle1,x\rangle=\tfrac12,\qquad\langle x,x\rangle=\tfrac13,\\
\langle x^2,1\rangle=\tfrac13,\qquad\langle x^2,x\rangle=\tfrac14 .
\end{gathered}
$$

方程组是${c_0+\frac12c_1=\frac13}$、${\frac12c_0+\frac13c_1=\frac14}$。解得${c_1=1}$、${c_0=-\frac16}$。所以投影是$x-\frac16$。再比较误差平方的积分：

$$
\begin{aligned}
\int_0^1\bigl(x^2-x+\tfrac16\bigr)^2\dd x&=\frac1{180},\\
\int_0^1(x^2-x)^2\dd x&=\frac1{30}.
\end{aligned}
$$

开头要找的就是直线${y=x-\frac16}$，它的误差是${y=x}$的六分之一。

它是把${y=x}$整体往下移了$\frac16$。两头本来没有误差，现在各差$\frac16$。中间那一点，误差的大小从$\frac14$减到$\frac1{12}$。两头让出一点，中间补回来更多。

## 常见误区

- 「:term[正交投影]{id="math.linear-algebra.orthogonal-projection"}就是分别投到每个基向量上，再加起来。」要:term[基]{id="math.linear-algebra.basis"}两两:term[正交]{id="math.linear-algebra.orthogonal"}才能这样做。例 1 里分别:term[投影]{id="math.linear-algebra.projection"}再相加，得${\frac32(1,1,0)+2(1,0,1)=\bigl(\frac72,\frac32,2\bigr)}$。从$\vb v$里减去它，剩下的和$\vb w_1$的:term[点积]{id="math.linear-algebra.dot-product"}是$-2$，并不正交。
- 「${V=W\oplus W^\perp}$，所以每个向量不在$W$里，就在$W^\perp$里。」它说的是每个向量能唯一地写成两部分之和。拿$\R^2$来说，$W$取横轴，$W^\perp$就是纵轴。$(1,1)$两条轴都不在。
- 「逼近一个函数，最好的直线是过两个端点的那条。」例 2 里过端点的直线，误差平方的积分是正交投影的$6$倍。
- 「:term[子空间]{id="math.linear-algebra.subspace"}里离$\vb v$最近的点，要在子空间里一点一点地找。」子空间是:term[有限维]{id="math.linear-algebra.finite-dimensional"}的时候，解一个方程组就得到投影。最近的点的定理保证，别的点都更远。
