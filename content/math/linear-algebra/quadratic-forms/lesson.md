---
id: math.linear-algebra.quadratic-forms
title: |
  二次型与正定矩阵
goal: |
  会用主轴变换化简二次型、判断它是否正定，并知道正项和负项的个数不随换元改变（惯性定理）。
prerequisites: [math.linear-algebra.spectral-theorem]
minutes: 42
summary: |
  二次型能用正交变换化成平方和，正负项的个数不随换元改变。
status: reviewed
---

## 这一节要回答的问题

比较两个二次式：

$$
5x^2-4xy+8y^2,\qquad x^2+4xy+y^2 .
$$

前一个带着负号，后一个的系数全是正的。哪一个会取到负值？偏偏是后一个：把$(1,-1)$代进去，得${1-4+1=-2}$。前一个除了在原点是$0$，处处都是正的。

看不准，是因为有交叉项$xy$，它的正负跟着$x$、$y$变。换一组坐标轴，能不能把交叉项消掉？消掉以后，怎样判断一个二次式会不会取负值？消法不止一种，消完以后正项、负项的个数会不会不一样？

## 讲解

### 二次型和它的矩阵

::anchor{id="def-quadratic-form"}
$n$个变量的二次齐次多项式$Q(\vb x)=\sum_{i,j}a_{ij}x_ix_j$叫作:term[二次型]{id="math.linear-algebra.quadratic-form"}（quadratic form）。把$x_ix_j$（$i\ne j$）的系数平分给$a_{ij}$和$a_{ji}$，就能写成$Q(\vb x)=\vb x\T A\vb x$，$A$是:term[对称矩阵]{id="math.linear-algebra.symmetric-matrix"}（symmetric matrix），叫作这个二次型的矩阵。

读法：每一项都是一个数乘以两个变量，两个变量可以相同。平方项的系数放在主对角线（main diagonal）上，交叉项的系数对半放在两个对称的位置上。

这一节的系数都是实数。例如$5x^2-4xy+8y^2$，交叉项的系数平分成两个$-2$，矩阵是$\begin{pmatrix}5&-2\\-2&8\end{pmatrix}$。

为什么这样定义：要求对称，是为了让二次型和矩阵一一对应。不要求的话，$\begin{pmatrix}5&-4\\0&8\end{pmatrix}$也给出同一个二次式。平分以后，写法就只剩一种。

边界情况：二次型的矩阵是:term[对角矩阵]{id="math.linear-algebra.diagonal-matrix"}（diagonal matrix）时，没有交叉项，${\vb x\T D\vb x=d_1x_1^2+\dots+d_nx_n^2}$。

::anchor{id="thm-polarization"}
**极化恒等式（polarization identity）**　对称矩阵$A$满足$\vb x\T A\vb y=\frac14\bigl[(\vb x+\vb y)\T A(\vb x+\vb y)-(\vb x-\vb y)\T A(\vb x-\vb y)\bigr]$。所以对称矩阵由它的二次型完全决定：两个对称矩阵的二次型处处相等，它们就相等。

读法：右边只用到二次型的值。知道了二次型在每个向量上的值，两个不同向量夹着$A$算出的数也就知道了。

:::proof
**证明思路**：展开右边的两项，$\vb x\T A\vb x$和$\vb y\T A\vb y$都相消，方括号里剩下${2\vb x\T A\vb y+2\vb y\T A\vb x}$。

$\vb y\T A\vb x$是一个数，等于它自己的:term[转置]{id="math.linear-algebra.transpose"}（transpose）。$A$对称，所以${\vb y\T A\vb x=(\vb y\T A\vb x)\T=\vb x\T A\vb y}$。方括号里就是$4\vb x\T A\vb y$，等式成立。

设两个对称矩阵的二次型处处相等。由这个等式，它们夹在任意$\vb x$、$\vb y$之间算出的数也相等。这两个向量取成$\vb e_i$和$\vb e_j$，得到的就是矩阵的元素$a_{ij}$，所以每个元素都相等。[内积空间](lesson:math.linear-algebra.inner-product-spaces)第 5 题是同一个等式。
:::

### 主轴变换

::anchor{id="thm-principal-axes"}
**主轴定理（principal axis theorem）**　设$A$是:term[实对称矩阵]{id="math.linear-algebra.symmetric-matrix"}，由:term[谱定理]{id="math.linear-algebra.spectral-theorem"}（spectral theorem），$A=QDQ\T$，$Q$是:term[正交矩阵]{id="math.linear-algebra.orthogonal-matrix"}（orthogonal matrix），$D$的对角元（diagonal entries）是:term[特征值]{id="math.linear-algebra.eigenvalue"}（eigenvalue）$\lambda_1,\dots,\lambda_n$。令$\vb x=Q\vb y$，则$\vb x\T A\vb x=\lambda_1y_1^2+\dots+\lambda_ny_n^2$。$Q$的各列叫作这个:term[二次型]{id="math.linear-algebra.quadratic-form"}的主轴（principal axes）。

读法：沿:term[特征向量]{id="math.linear-algebra.eigenvector"}（eigenvector）取坐标轴，交叉项就没有了，剩下的平方项的系数正是特征值。

:::proof
**证明思路**：${Q\T AQ=D}$，所以${\vb x\T A\vb x=\vb y\T Q\T AQ\vb y=\vb y\T D\vb y}$。$D$是:term[对角矩阵]{id="math.linear-algebra.diagonal-matrix"}，没有交叉项。
:::

主轴是互相垂直的单位特征向量，$y_1,\dots,y_n$是沿主轴的坐标。${\vb x=Q\vb y}$是:term[正交变换]{id="math.linear-algebra.orthogonal-transformation"}（orthogonal transformation），不改变:term[长度]{id="math.linear-algebra.length"}（length）和:term[夹角]{id="math.linear-algebra.angle"}（angle）。所以曲线${\vb x\T A\vb x=1}$只是换了个方向，形状没有变。变量更多时，曲面也是这样。

两个变量时，沿主轴写成${\lambda_1u^2+\lambda_2v^2=1}$，看特征值的正负就知道是什么：

- 两个都为正，是椭圆。
- 一正一负，是双曲线。
- 一个为正，一个是$0$，是两条平行直线。
- 两个都不为正，没有满足方程的点。

### 正定

::anchor{id="def-positive-definite"}
若对所有$\vb x\ne\vb 0$都有$\vb x\T A\vb x>0$，就说:term[二次型]{id="math.linear-algebra.quadratic-form"}和:term[对称矩阵]{id="math.linear-algebra.symmetric-matrix"}$A$是:term[正定]{id="math.linear-algebra.positive-definite"}（positive definite）的；对所有$\vb x$都有$\vb x\T A\vb x\ge0$，叫作半正定（positive semidefinite）的；既能取正值又能取负值，叫作不定（indefinite）的。

读法：正定就是除了原点，处处取正值。开头的两个二次式，前一个正定，后一个不定。

为什么这样定义：正定的二次型好比距离的平方，只在原点为$0$，别处都是正的。[内积空间](lesson:math.linear-algebra.inner-product-spaces)里:term[内积]{id="math.linear-algebra.inner-product"}（inner product）的第 (3) 条，要的正是${\langle\vb v,\vb v\rangle}$有这个性质。

找极小值时也会碰到它。设:term[多元函数]{id="math.vector-calculus.multivariable-function"}（function of several variables）足够光滑，某处是它的:term[驻点]{id="math.vector-calculus.stationary-point"}（stationary point）。在驻点附近，函数值和驻点处的值之差，近似是位移的一个二次型。它正定时，那里就是极小值点。

力学里把这用在势能上。平衡位置就是势能的驻点，那里的二次型正定时，平衡是稳定的，见[小振动与简正坐标](lesson:physics.analytical-mechanics.small-oscillations)。

边界情况：

- $x^2$当作两个变量$x$、$y$的二次型，只是半正定。它在$(0,1)$处是$0$。
- 正定的二次型，限制到任何:term[子空间]{id="math.linear-algebra.subspace"}（subspace）上仍然正定。要检查的向量少了，条件照样满足。

::anchor{id="thm-positive-definite-eigen"}
**用:term[特征值]{id="math.linear-algebra.eigenvalue"}判断**　对称矩阵$A$正定，当且仅当它的特征值都是正数。

读法：只要沿每条主轴看都是正的，原点以外就处处是正的，不必一个一个向量去试。

:::proof
**证明思路**：由主轴定理，${\vb x\T A\vb x=\lambda_1y_1^2+\dots+\lambda_ny_n^2}$。这里${\vb y=Q\T\vb x}$，而$Q$是:term[可逆]{id="math.linear-algebra.invertible"}（invertible）的。所以${\vb x\ne\vb 0}$当且仅当${\vb y\ne\vb 0}$。

各个特征值都为正时，右边每一项都不小于$0$。${\vb y\ne\vb 0}$，至少有一项大于$0$，所以和为正。

反过来，设某个${\lambda_i\le0}$。取${\vb y=\vb e_i}$，对应的$\vb x$不是$\vb 0$。这时的值是$\lambda_i$，不是正数，所以$A$不正定。
:::

二阶时不用求特征值。$\begin{pmatrix}a&b\\b&c\end{pmatrix}$的两个特征值之和是$a+c$，积是$ac-b^2$。由此可以推出，它正定当且仅当${a>0}$并且${ac-b^2>0}$，证明见第 6 题。

拿开头的两个二次式试一试：

- $5x^2-4xy+8y^2$：${5>0}$，${5\cdot8-(-2)^2=36>0}$，正定。
- $x^2+4xy+y^2$：${1\cdot1-2^2=-3<0}$，两个特征值一正一负，不定。

所以光看系数带不带负号，判断不了。平方项的系数都为正时，还要看交叉项压不压得过它们。${b^2<ac}$时压不过，二次型的正负就由平方项说了算。

$n$阶时也有类似的判别法，叫作西尔维斯特判别法（Sylvester's criterion）。依次取左上角的 1 阶、2 阶、……、$n$阶子矩阵，算它们的:term[行列式]{id="math.linear-algebra.determinant"}（determinant）。对称矩阵正定，当且仅当这些行列式都为正。这是定理，这里不证。

### 惯性定理

用主轴变换化成平方和，系数是:term[特征值]{id="math.linear-algebra.eigenvalue"}。用别的:term[可逆]{id="math.linear-algebra.invertible"}换元，比如配方，也能化成平方和，系数却可能不一样，见例 2。系数变了，什么没变？

::anchor{id="thm-inertia"}
**:term[惯性定理]{id="math.linear-algebra.law-of-inertia"}（Sylvester's law of inertia）**　设$A$是:term[实对称矩阵]{id="math.linear-algebra.symmetric-matrix"}。无论用怎样的可逆线性换元$\vb x=P\vb y$把$\vb x\T A\vb x$化成$d_1y_1^2+\dots+d_ny_n^2$，正系数的个数$p$、负系数的个数$q$都不变，分别等于$A$的正特征值、负特征值的个数（按:term[代数重数]{id="math.linear-algebra.algebraic-multiplicity"}（algebraic multiplicity）算）。$p$、$q$叫作:term[二次型]{id="math.linear-algebra.quadratic-form"}的正惯性指数（positive index of inertia）、负惯性指数（negative index of inertia），$p-q$叫作符号差（signature）。

读法：换元的办法不同，系数的大小会变，有几个正的、几个负的却是二次型自己的性质。

:::proof
**证明思路**：主轴变换是一种化法，它的正、负系数个数就是正、负特征值的个数。所以只要证明，任意两种化法的正系数一样多，负系数也一样多。

设两种化法的正系数个数是$p$和$p'$，并且${p>p'}$。换元${\vb x=P\vb y}$里，$P$的各列就是新坐标轴的方向。取两个:term[子空间]{id="math.linear-algebra.subspace"}：

- $U$由第一种化法里系数为正的$p$个坐标方向:term[生成]{id="math.linear-algebra.span"}（span）。$U$里除$\vb 0$以外的向量，值都为正。
- $W$由第二种化法里系数不为正的$n-p'$个坐标方向生成。$W$里的向量，值都不为正。

两个子空间的:term[基]{id="math.linear-algebra.basis"}（basis）合起来有$p+n-p'$个向量，比$n$多，必:term[线性相关]{id="math.linear-algebra.linearly-dependent"}（linearly dependent）。把相关关系里$U$的部分留在左边，$W$的部分移到右边。两边是同一个向量，它同时在两个子空间里。

这个向量不是$\vb 0$。不然两边的系数都得是$0$，就不是相关关系了。于是它的值既为正，又不为正，矛盾。

所以${p\le p'}$。两种化法对调，又得${p'\le p}$，两者相等。把$A$换成$-A$，正负系数对调，同样的论证说明负系数也一样多。
:::

边界情况：系数是$0$的项的个数是$n-p-q$，也不变。

物理里也用 signature 这个词，中文叫:term[号差]{id="math.differential-geometry.metric-signature"}（signature），常指正负号的排列本身。它和这里的符号差不是一回事，后者只是一个数$p-q$。[四维矢量与闵可夫斯基度规](lesson:physics.special-relativity.four-vectors)里用的就是号差，第 8 题会碰到那里的二次型。

## 几何图像

![左右两幅坐标图。左图标题「5x² − 4xy + 8y² = 36：正定，椭圆」，画一个倾斜的椭圆，两条虚线主轴分别沿 (2, 1) 和 (1, −2)，长半轴 3、短半轴 2。右图标题「x² + 4xy + y² = 3：不定，双曲线」，画一条双曲线的两支，两条虚线主轴沿 (1, 1) 和 (1, −1)。下方写：虚线是主轴；沿主轴的坐标里没有交叉项：左边是 4u² + 9v² = 36，右边是 3u² − v² = 3。](level-sets.svg)

图里画的是开头那两个:term[二次型]{id="math.linear-algebra.quadratic-form"}取定一个值时的曲线。

左图的矩阵是$\begin{pmatrix}5&-2\\-2&8\end{pmatrix}$，:term[特征值]{id="math.linear-algebra.eigenvalue"}是$4$、$9$，都为正，所以:term[正定]{id="math.linear-algebra.positive-definite"}，曲线是椭圆。沿主轴的坐标里，它是${4u^2+9v^2=36}$，半轴是$3$和$2$（例 1）。

右图的矩阵是$\begin{pmatrix}1&2\\2&1\end{pmatrix}$，特征值是$3$、$-1$，不定，曲线是双曲线。沿主轴的坐标里，它是${3u^2-v^2=3}$。

两幅图里，交叉项都让曲线斜着。换到虚线方向的坐标，交叉项就没有了。

## 例题

### 例 1　化简一个二元二次型

用主轴变换化简$5x^2-4xy+8y^2$，说明${5x^2-4xy+8y^2=36}$是什么曲线。

**为什么想到这么做**：:term[二次型]{id="math.linear-algebra.quadratic-form"}的矩阵对称，由:term[谱定理]{id="math.linear-algebra.spectral-theorem"}能用:term[正交矩阵]{id="math.linear-algebra.orthogonal-matrix"}:term[对角化]{id="math.linear-algebra.diagonalization"}（diagonalization）。:term[特征向量]{id="math.linear-algebra.eigenvector"}就是主轴的方向。

**推导**：矩阵是$A=\begin{pmatrix}5&-2\\-2&8\end{pmatrix}$。${\tr A=13}$，${\det A=36}$，:term[特征值]{id="math.linear-algebra.eigenvalue"}是 4 和 9。再求特征向量：

- $A-4I=\begin{pmatrix}1&-2\\-2&4\end{pmatrix}$，取$(2,1)$。
- $A-9I=\begin{pmatrix}-4&-2\\-2&-1\end{pmatrix}$，取$(1,-2)$。

两个向量的:term[长度]{id="math.linear-algebra.length"}都是$\sqrt5$。令

$$
Q=\frac1{\sqrt5}\begin{pmatrix}2&1\\1&-2\end{pmatrix},\qquad\begin{pmatrix}x\\y\end{pmatrix}=Q\begin{pmatrix}u\\v\end{pmatrix},
$$

二次型就变成$4u^2+9v^2$。方程成了

$$
4u^2+9v^2=36,\qquad\text{即}\quad\frac{u^2}9+\frac{v^2}4=1 .
$$

它是椭圆，半轴是$3$和$2$，长轴沿$(2,1)$。长轴对应的是较小的特征值$4$。沿这个方向二次型长得慢，要走得更远才到$36$。

### 例 2　两种化法，同样的正负个数

把${Q(\vb x)=2x_1x_2+2x_2x_3+2x_1x_3}$分别用配方和主轴变换化成平方和，比较系数。

**为什么想到这么做**：没有平方项，不能直接配方。先令${x_1=y_1+y_2}$、${x_2=y_1-y_2}$造出平方项，$x_3$不动。

**推导**：先配方。代入得

$$
\begin{aligned}
2(y_1^2-y_2^2)+4y_1x_3
&=2y_1^2+4y_1x_3-2y_2^2\\
&=2(y_1+x_3)^2-2y_2^2-2x_3^2 .
\end{aligned}
$$

把$y_1+x_3$、$y_2$、$x_3$当作新变量，每一步换元都能倒回去，所以是:term[可逆]{id="math.linear-algebra.invertible"}的。系数是$2$、$-2$、$-2$。

再用主轴变换。这里的矩阵，是元素全为 1 的矩阵减去$I$。前者的:term[特征值]{id="math.linear-algebra.eigenvalue"}是 3、0、0。各减 1，就得到$2$、$-1$、$-1$。

两种化法的系数不一样，正的却都是一个，负的都是两个。正惯性指数是$1$，负惯性指数是$2$。这个:term[二次型]{id="math.linear-algebra.quadratic-form"}既能取正值又能取负值，是不定的。只想知道正负个数时，配方就够了，不用去求特征值。

## 常见误区

- 「:term[二次型]{id="math.linear-algebra.quadratic-form"}的矩阵，把系数照抄进去就行。」交叉项的系数要平分。$5x^2-4xy+8y^2$的矩阵是$\begin{pmatrix}5&-2\\-2&8\end{pmatrix}$，不是$\begin{pmatrix}5&-4\\0&8\end{pmatrix}$。
- 「主对角元都是正数，二次型就:term[正定]{id="math.linear-algebra.positive-definite"}。」开头的$x^2+4xy+y^2$，主对角元都是$1$，却不定。交叉项太大，就压过了平方项。
- 「正定矩阵的元素都是正数。」$\begin{pmatrix}2&-1\\-1&2\end{pmatrix}$的:term[特征值]{id="math.linear-algebra.eigenvalue"}是$1$、$3$，正定，却有负元素。
- 「:term[惯性定理]{id="math.linear-algebra.law-of-inertia"}说，化成平方和以后的系数总是特征值。」系数随换元而变，例 2 里两种化法的系数就不一样。不变的只是正系数、负系数各有几个。
