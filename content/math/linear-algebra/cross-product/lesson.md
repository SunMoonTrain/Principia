---
id: math.linear-algebra.cross-product
title: |
  叉积
goal: |
  会计算空间向量的叉积，并用它求平行四边形的面积和同时垂直于两个向量的向量。
prerequisites: [math.linear-algebra.dot-product]
minutes: 28
summary: |
  叉积垂直于两个因子，长度是以它们为邻边的平行四边形面积。
status: reviewed
---

## 这一节要回答的问题

院子的墙角绷着一块三角形帆布。两面墙和地面两两垂直，从墙角出发有三条棱。帆布的三个角钉在这三条棱上，离墙角 1 米、2 米、3 米。3 米的那个钉在竖直的棱上。

太阳正当头时，帆布在地上的影子只有 1 平方米。帆布自己有多大？它正对着哪个方向？

用数学的话说：给定空间里的两个向量，怎样找一个同时垂直于它们的向量？以它们为邻边的平行四边形，面积怎样直接从:term[分量]{id="math.linear-algebra.component"}（component）算出来？

## 讲解

### 叉积

把帆布的两条边看成向量$\vb u$、$\vb v$。要找同时垂直于它们的向量$\vb w$，就要${\vb w\cdot\vb u=0}$、${\vb w\cdot\vb v=0}$。下面定义的向量满足这两个条件，它的:term[长度]{id="math.linear-algebra.length"}（length）又正好是那个平行四边形的面积。

::anchor{id="def-cross-product"}
$\R^3$中的向量$\vb u=(u_1,u_2,u_3)$与$\vb v=(v_1,v_2,v_3)$的:term[叉积]{id="math.linear-algebra.cross-product"}（cross product）是向量$\vb u\times\vb v=(u_2v_3-u_3v_2,\ u_3v_1-u_1v_3,\ u_1v_2-u_2v_1)$，也叫向量积（vector product）。

读法：第一个:term[分量]{id="math.linear-algebra.component"}只用第二、三个分量，第二个只用第三、一个，第三个只用第一、二个。下标按${1\to2\to3\to1}$转圈，每个分量都是「顺着转的乘积减去逆着转的乘积」。

为什么这样定义：这三个数和$\vb u$的分量对应相乘再相加，六项正好两两抵消，和$\vb v$也一样。所以它同时垂直于两个因子。最简单的例子是三个:term[标准基向量]{id="math.linear-algebra.standard-basis-vector"}（standard basis vector），照定义算得

$$
\vb e_1\times\vb e_2=\vb e_3,\qquad \vb e_2\times\vb e_3=\vb e_1,\qquad \vb e_3\times\vb e_1=\vb e_2 .
$$

边界情况：叉积只在$\R^3$里有定义，结果是向量。:term[点积]{id="math.linear-algebra.dot-product"}（dot product）在每个$\R^n$里都有，结果是数。

::anchor{id="thm-cross-laws"}
**叉积的运算律**　对$\R^3$中的向量$\vb u$、$\vb v$、$\vb w$和数$c$：(1) $\vb v\times\vb u=-(\vb u\times\vb v)$；(2) $\vb u\times(\vb v+\vb w)=\vb u\times\vb v+\vb u\times\vb w$，$(c\vb u)\times\vb v=c(\vb u\times\vb v)=\vb u\times(c\vb v)$；(3) $\vb u\times\vb u=\vb 0$。

:::proof
**证明思路**：叉积的每个分量都形如$u_iv_j-u_jv_i$。

(1) 交换$\vb u$、$\vb v$，每个分量都变号。

(2) 每个乘积里，$\vb u$、$\vb v$的分量各恰好出现一个，都是一次的。所以倍数可以提出来，和可以拆开。

(3) ${\vb u=\vb v}$时，每个分量都是${u_iu_j-u_ju_i=0}$。
:::

读法：叉积可以像数的乘法那样拆括号、提出倍数。第一个因子是和时，由 (1)、(2) 也能拆开。不同的是，交换两个因子要变号，一个向量和自己的叉积是:term[零向量]{id="math.linear-algebra.zero-vector"}（zero vector）。

### 几何意义

::anchor{id="thm-cross-geometry"}
**:term[叉积]{id="math.linear-algebra.cross-product"}的几何意义**　设$\vb u$、$\vb v$是$\R^3$中的向量：(1) $\vb u\times\vb v$与$\vb u$、$\vb v$都:term[正交]{id="math.linear-algebra.orthogonal"}（orthogonal）；(2) $|\vb u\times\vb v|^2=|\vb u|^2|\vb v|^2-(\vb u\cdot\vb v)^2$；两者都不为零时，设它们的:term[夹角]{id="math.linear-algebra.angle"}（angle）是$\theta$，则$|\vb u\times\vb v|=|\vb u||\vb v|\sin\theta$，等于以$\vb u$、$\vb v$为邻边的平行四边形的面积；(3) $\vb u\times\vb v=\vb 0$当且仅当$\vb u$与$\vb v$:term[平行]{id="math.linear-algebra.parallel"}（parallel）。

读法：叉积把两件事装进一个向量。它的方向垂直于两个因子，它的:term[长度]{id="math.linear-algebra.length"}是平行四边形的面积。两个因子平行时，平行四边形被压扁，面积是零，叉积也就是:term[零向量]{id="math.linear-algebra.zero-vector"}。

:::proof
**证明思路**：(1) 直接计算，六项两两相消：

$$
\begin{aligned}
\vb u\cdot(\vb u\times\vb v)&=u_1(u_2v_3-u_3v_2)+u_2(u_3v_1-u_1v_3)\\
&\quad+u_3(u_1v_2-u_2v_1)=0 .
\end{aligned}
$$

$\vb v$同样。

(2) 把第一个式子的两边按:term[分量]{id="math.linear-algebra.component"}展开，可以验证它们相等（第 5 题）。两个向量都不为零时，代入${\vb u\cdot\vb v=|\vb u||\vb v|\cos\theta}$，右边成为$|\vb u|^2|\vb v|^2\sin^2\theta$。${0\le\theta\le\pi}$时${\sin\theta\ge0}$，可以直接开平方。平行四边形以$|\vb u|$为底，高是$|\vb v|\sin\theta$，乘起来就是面积。

(3) 由 (2)，${\vb u\times\vb v=\vb 0}$当且仅当${|\vb u\cdot\vb v|=|\vb u||\vb v|}$。由:term[柯西-施瓦茨不等式]{id="math.linear-algebra.cauchy-schwarz-inequality"}（Cauchy-Schwarz inequality）的等号条件，这正是两者平行。
:::

::anchor{id="def-right-hand-rule"}
$\vb u$、$\vb v$不平行时，$\vb u\times\vb v$的方向由:term[右手定则]{id="math.linear-algebra.right-hand-rule"}（right-hand rule）确定：右手四指从$\vb u$经过小于$\pi$的角弯向$\vb v$，伸直的拇指就指向$\vb u\times\vb v$；这里的坐标系取右手系（right-handed coordinate system），即$x$轴、$y$轴、$z$轴的正方向依次符合右手定则。

为什么这样定义：长度和「同时垂直于$\vb u$、$\vb v$」还没有把向量定死。一条直线上有两个相反的方向，得说清是哪一个。

先看${\vb e_1\times\vb e_2=\vb e_3}$。四指从$x$轴弯向$y$轴，拇指指向$z$轴，和右手系的约定一致。对一般的$\vb u$、$\vb v$也是这样，这是定理，这里不证。

边界情况：${\vb v\times\vb u=-(\vb u\times\vb v)}$。四指反过来弯，拇指也反过来。

拧螺丝时就能看到右手定则。从螺丝指向用力点的向量是$\vb r$，力是$\vb F$，两者都在垂直于螺丝的平面里。物理里的:term[力矩]{id="physics.newtonian-mechanics.torque"}（torque）就是$\vb r\times\vb F$，见以后的[力矩与角动量](lesson:physics.newtonian-mechanics.angular-momentum)。

它的长度是$|\vb r||\vb F|\sin\theta$。力的大小不变时，扳手越长、力越接近垂直于扳手，这个数就越大，螺丝就越容易拧动。它的方向沿着螺丝，常见的右旋螺丝正是朝这个方向前进。

### 混合积

::anchor{id="def-triple-product"}
三个向量$\vb u$、$\vb v$、$\vb w$的:term[混合积]{id="math.linear-algebra.scalar-triple-product"}（scalar triple product）是数$(\vb u\times\vb v)\cdot\vb w$；它的绝对值等于以$\vb u$、$\vb v$、$\vb w$为棱的平行六面体（parallelepiped）的体积。

读法：:term[叉积]{id="math.linear-algebra.cross-product"}管底面积，:term[点积]{id="math.linear-algebra.dot-product"}再乘上高，得到的就是体积，只可能差一个正负号。

为什么这样定义：平行六面体的底是以$\vb u$、$\vb v$为邻边的平行四边形，面积是$|\vb u\times\vb v|$。高沿垂直于底面的方向量，这正是$\vb u\times\vb v$的方向。

所以高是$\vb w$在这个方向上的:term[投影]{id="math.linear-algebra.projection"}（projection）的:term[长度]{id="math.linear-algebra.length"}。设$\vb w$与这个方向的:term[夹角]{id="math.linear-algebra.angle"}是$\varphi$，高就是$|\vb w||\cos\varphi|$。两者相乘，

$$
|\vb u\times\vb v|\cdot|\vb w||\cos\varphi|=|(\vb u\times\vb v)\cdot\vb w| .
$$

边界情况：混合积为零，当且仅当三个向量落在同一个过原点的平面上。这时平行六面体被压扁，体积为零。分两种情形看：

- ${\vb u\times\vb v=\vb 0}$。这时$\vb u$、$\vb v$:term[平行]{id="math.linear-algebra.parallel"}，总有一个过原点的平面同时含有三个向量。
- ${\vb u\times\vb v\ne\vb 0}$。混合积为零，就是$\vb w$与它:term[正交]{id="math.linear-algebra.orthogonal"}，也就是$\vb w$在前两个向量所在的平面里。

以后在[行列式：有向面积与体积](lesson:math.linear-algebra.determinant)里会看到，混合积正是三阶:term[行列式]{id="math.linear-algebra.determinant"}（determinant）。

## 几何图像

![两幅斜着看的立体图。左：从原点出发的 u 和 v 都在底面上，围成一个淡色的平行四边形，u × v 从原点竖直向上，底面上一段小弧从 u 弯向 v；下方写着平行四边形的面积等于 u × v 的长度。右：u、v 和斜向上的 w 从原点出发，虚线补成一个平行六面体，下方写着它的体积等于 (u × v) · w 的绝对值](cross-product.svg)

左图里，${\vb u=(1.6,0.4,0)}$、${\vb v=(0.4,1.6,0)}$都在底面上，${\vb u\times\vb v=(0,0,2.4)}$竖直向上。它的:term[长度]{id="math.linear-algebra.length"}$2.4$就是阴影平行四边形的面积。底面上的小弧表示右手四指从$\vb u$弯向$\vb v$，这时拇指朝上。

右图再加一个$\vb w$，三条棱围成平行六面体。它的体积是:term[混合积]{id="math.linear-algebra.scalar-triple-product"}的绝对值。

## 例题

### 例 1　求叉积并验证垂直

求${\vb u=(1,2,3)}$与${\vb v=(4,5,6)}$的:term[叉积]{id="math.linear-algebra.cross-product"}，并验证它与两个因子都:term[正交]{id="math.linear-algebra.orthogonal"}。

**为什么想到这么做**：按定义逐个:term[分量]{id="math.linear-algebra.component"}算，每个都是「顺着转的乘积减去逆着转的乘积」。验证正交就是算:term[点积]{id="math.linear-algebra.dot-product"}。

**推导**：三个分量依次是

$$
\begin{aligned}
2\cdot6-3\cdot5&=-3,\\
3\cdot4-1\cdot6&=6,\\
1\cdot5-2\cdot4&=-3 .
\end{aligned}
$$

所以${\vb u\times\vb v=(-3,6,-3)}$。验算：

$$
\begin{aligned}
\vb u\cdot(\vb u\times\vb v)&=-3+12-9=0,\\
\vb v\cdot(\vb u\times\vb v)&=-12+30-18=0 .
\end{aligned}
$$

两个点积都是零，它确实同时垂直于两个因子。算完叉积都可以这样验一遍，算错了多半当场就能发现。

### 例 2　三角形的面积

求以$A(1,0,0)$、$B(0,2,0)$、$C(0,0,3)$为顶点的三角形的面积。它就是开头的帆布：墙角是原点，三条棱是坐标轴，$z$轴竖直向上，单位是米。

**为什么想到这么做**：三角形是以$\overrightarrow{AB}$、$\overrightarrow{AC}$为邻边的平行四边形的一半。平行四边形的面积是:term[叉积]{id="math.linear-algebra.cross-product"}的:term[长度]{id="math.linear-algebra.length"}。

**推导**：两条边是${\overrightarrow{AB}=(-1,2,0)}$、${\overrightarrow{AC}=(-1,0,3)}$。叉积的三个:term[分量]{id="math.linear-algebra.component"}依次是

$$
\begin{aligned}
2\cdot3-0\cdot0&=6,\\
0\cdot(-1)-(-1)\cdot3&=3,\\
(-1)\cdot0-2\cdot(-1)&=2 .
\end{aligned}
$$

所以${\overrightarrow{AB}\times\overrightarrow{AC}=(6,3,2)}$，长度是${\sqrt{36+9+4}=7}$。三角形的面积是$\frac72$。

帆布有$3.5$平方米，正对着$(6,3,2)$的方向。它绷得很陡，所以地上的影子只有 1 平方米。

三个分量各取一半，是$3$、$1.5$、$1$，正好是帆布往两面墙和地面上垂直投下的影子的面积。它们的平方和是${9+2.25+1=12.25}$，等于$3.5^2$，这是面积的勾股定理。

## 常见误区

- 「${\vb u\times\vb v=\vb v\times\vb u}$。」:term[叉积]{id="math.linear-algebra.cross-product"}换了次序要变号，${\vb v\times\vb u=-(\vb u\times\vb v)}$。
- 「三个向量连着叉乘，括号加在哪里都一样。」叉积不满足结合律，$\vb u\times\vb v\times\vb w$这样不加括号的式子没有确定的意思（第 6 题）。
- 「${|\vb u\times\vb v|=|\vb u||\vb v|\cos\theta}$。」叉积的:term[长度]{id="math.linear-algebra.length"}带的是$\sin\theta$，带$\cos\theta$的是:term[点积]{id="math.linear-algebra.dot-product"}。两个因子的长度取定时，互相垂直的叉积最长，互相:term[平行]{id="math.linear-algebra.parallel"}的叉积是零。
- 「平面上的向量也有叉积。」叉积只对$\R^3$定义。可以把平面向量写成$(u_1,u_2,0)$、$(v_1,v_2,0)$，它们的叉积是$(0,0,u_1v_2-u_2v_1)$。第三个:term[分量]{id="math.linear-algebra.component"}带符号地给出平行四边形的面积。
