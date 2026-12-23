---
id: math.linear-algebra.rank-nullity
title: |
  秩与秩-零化度定理
goal: |
  会求矩阵的秩，并用秩-零化度定理（秩与零空间维数之和等于列数）分析方程组的解。
prerequisites: [math.linear-algebra.column-null-space]
minutes: 35
summary: |
  秩是主元个数，秩与零化度之和等于列数。
status: reviewed
---

## 这一节要回答的问题

看下面这张 3 行 5 列的数表：

$$
\begin{pmatrix}1&2&1&0&3\\2&4&3&1&7\\1&2&2&1&4\end{pmatrix}
$$

第三行等于第二行减第一行，是多余的。前两行谁也不是谁的倍数。所以三行里，最多挑得出两行:term[线性无关]{id="math.linear-algebra.linearly-independent"}（linearly independent）的。五列里，最多挑得出几列线性无关的？

一行有五个数，一列只有三个数，行和列看上去各是各的事。可是不管写出怎样一张数表，行里最多挑得出几行线性无关的，列里就最多挑得出几列。这是为什么？

这个共同的个数还有别的用处。把数表当成一个方程组的系数，能不能用它看出方程组有没有解、有多少解？

## 讲解

### 秩与零化度

先看两个一样大的矩阵：

$$
\begin{pmatrix}1&2\\3&4\end{pmatrix},\qquad\begin{pmatrix}1&2\\2&4\end{pmatrix}.
$$

第一个的两列不:term[平行]{id="math.linear-algebra.parallel"}（parallel），$A\vb x$能到达平面上的每一点。第二个的两列平行，$A\vb x$只能落在直线${y=2x}$上。两个矩阵都是两行两列，:term[列空间]{id="math.linear-algebra.column-space"}（column space）却一个是二维的，一个是一维的。看一个矩阵能到达多少地方，要紧的是这个:term[维数]{id="math.linear-algebra.dimension"}（dimension），不是它有几列。

::anchor{id="def-rank"}
矩阵$A$的列空间的维数叫作$A$的:term[秩]{id="math.linear-algebra.rank"}（rank），记作$\rank A$；:term[零空间]{id="math.linear-algebra.null-space"}（null space）的维数叫作$A$的:term[零化度]{id="math.linear-algebra.nullity"}（nullity）。

读法：秩说的是$A\vb x$能到达多少个独立的方向。零化度说的是有多少个独立的方向被压成$\vb 0$。

为什么这样定义：一个数说矩阵留下了多少，一个数说它丢掉了多少。两个数又都能从:term[行阶梯形]{id="math.linear-algebra.row-echelon-form"}（row echelon form）里数出来：

- 由[列空间的基](lesson:math.linear-algebra.column-null-space#thm-column-basis)，$\rank A$等于:term[主元]{id="math.linear-algebra.pivot"}（pivot）的个数。
- 由[零空间的基](lesson:math.linear-algebra.column-null-space#thm-null-basis)，零化度等于:term[自由变量]{id="math.linear-algebra.free-variable"}（free variable）的个数。

边界情况：:term[零矩阵]{id="math.linear-algebra.zero-matrix"}（zero matrix）的秩是$0$，每个方向都被压成了$\vb 0$。$m\times n$矩阵每行、每列都至多有一个主元。所以秩不超过行数$m$，也不超过列数$n$。

::anchor{id="thm-rank-nullity"}
**秩与零化度之和**　$m\times n$矩阵$A$满足$\rank A+\dim N(A)=n$，这叫作:term[秩-零化度定理]{id="math.linear-algebra.rank-nullity-theorem"}（rank–nullity theorem）。

读法：能到达的独立方向有几个，被压成$\vb 0$的独立方向有几个，两者合起来总是列数。

:::proof
**证明思路**：把齐次方程组${A\vb x=\vb 0}$的系数$A$化成行阶梯形。[解集的结构](lesson:math.linear-algebra.solution-sets#def-free-variable)里说过，有主元的列对应主变量（pivot variable），没有主元的列对应自由变量。$n$个未知数各归一类，不重也不漏。

主变量的个数等于主元的个数，也就是秩。自由变量的个数是零化度。两者加起来，正好是$n$。
:::

这个等式把两件看起来无关的事绑在了一起。未知数的个数$n$一定时，$A$能到达的方向越多，被压成$\vb 0$的方向就越少。只要算出一个，另一个用减法就得到。

### 行秩等于列秩

::anchor{id="def-row-space"}
把$m\times n$矩阵$A$的各行看成$\R^n$里的向量，它们:term[生成]{id="math.linear-algebra.span"}（span）的:term[子空间]{id="math.linear-algebra.subspace"}（subspace）叫作$A$的行空间（row space）。

读法：从$A$的各行出发，只用加法和:term[数乘]{id="math.linear-algebra.scalar-multiplication"}（scalar multiplication），能配出来的全部向量。

为什么这样定义：方程组${A\vb x=\vb b}$的每个方程，左边的系数就是$A$的一行。把几个方程各乘一个数再加起来，得到一个新方程，它的系数也在行空间里。

:term[初等行变换]{id="math.linear-algebra.elementary-row-operation"}（elementary row operations）不改变行空间。变换以后的每一行，都是原来各行的:term[线性组合]{id="math.linear-algebra.linear-combination"}（linear combination），所以新的行空间包含在原来的里面。行变换又能撤销，所以反过来也包含。

边界情况：行空间和:term[列空间]{id="math.linear-algebra.column-space"}一般不是同一个子空间。${m\ne n}$时，一个在$\R^n$里，一个在$\R^m$里，连所在的空间都不同。

::anchor{id="thm-row-rank"}
**:term[行秩]{id="math.linear-algebra.rank"}（row rank）等于列秩（column rank）**　行空间的:term[维数]{id="math.linear-algebra.dimension"}（行秩）等于列空间的维数（列秩），也就是$\rank A$。所以一个矩阵的行里最多有几个:term[线性无关]{id="math.linear-algebra.linearly-independent"}，列里也就最多有几个。

:::proof
**证明思路**：行变换不改变行空间，所以只看化成的:term[行阶梯形]{id="math.linear-algebra.row-echelon-form"}。它的非零行生成行空间，下面说明它们线性无关。

设非零行的一个线性组合等于$\vb 0$。看第一个:term[主元]{id="math.linear-algebra.pivot"}所在的列，只有第一行在那里不为零，所以第一行的系数是$0$。

再看第二个主元所在的列。第一行已经不算了，剩下的只有第二行在那里不为零，所以第二行的系数也是$0$。这样一行一行看下去，系数全是$0$。

所以非零行是行空间的一组:term[基]{id="math.linear-algebra.basis"}（basis）。每个非零行恰好有一个主元，非零行的个数就是主元的个数，即$\rank A$。
:::

读法：行和列各数各的，最后数的都是主元。一个主元既占一行，又占一列，所以两边的个数一定相同。

现在回答开头的问题。那张数表的行里，最多挑得出两行线性无关的。所以列里也恰好最多挑得出两列，不用再去看各列。例 1 会用主元再验一遍。

### 用秩看方程组

两个方程${x_1+x_2=1}$、${x_1+x_2=2}$互相矛盾，无解。这件事也能从:term[秩]{id="math.linear-algebra.rank"}看出来。

:term[系数矩阵]{id="math.linear-algebra.coefficient-matrix"}（coefficient matrix）的两列都是$(1,1)$，秩是$1$。常数项那一列是$(1,2)$，不是$(1,1)$的倍数。把它添上去，秩就变成了$2$。

::anchor{id="thm-rank-solvability"}
**判断方程组的解**　设$A$是$m\times n$矩阵。$A\vb x=\vb b$有解，当且仅当$\rank A=\rank(A\mid\vb b)$；有解时，:term[解集]{id="math.linear-algebra.solution-set"}（solution set）是一个:term[特解]{id="math.linear-algebra.particular-solution"}（particular solution）加上$n-\rank A$维的:term[零空间]{id="math.linear-algebra.null-space"}，所以这时解唯一当且仅当$\rank A=n$。$A\vb x=\vb b$对每个$\vb b$都有解，当且仅当$\rank A=m$。

读法：

- 有没有解：添上常数项那一列，看秩变不变。变大了，就无解。
- 有解时解有多少：拿秩和未知数的个数$n$比。相等就只有一个，比$n$小就有无穷多个。
- 是不是不论常数项取什么都有解：拿秩和方程的个数$m$比。

:::proof
**证明思路**：把:term[增广矩阵]{id="math.linear-algebra.augmented-matrix"}（augmented matrix）化成:term[行阶梯形]{id="math.linear-algebra.row-echelon-form"}。由[解的三种情况](lesson:math.linear-algebra.linear-systems#thm-three-cases)，无解恰好是多出一行$(0\ \cdots\ 0\mid c)$、${c\ne0}$。这时:term[主元]{id="math.linear-algebra.pivot"}比系数部分的多一个，增广矩阵的秩就大$1$。

有解时，由[两个子空间管着方程组](lesson:math.linear-algebra.column-null-space#thm-solvability)，解集是特解加零空间。零空间的:term[维数]{id="math.linear-algebra.dimension"}由:term[秩-零化度定理]{id="math.linear-algebra.rank-nullity-theorem"}得出。解唯一，就是零空间只有$\vb 0$，也就是${n-\rank A=0}$。

${\rank A=m}$，就是每一行都有主元。由[生成整个$\R^n$](lesson:math.linear-algebra.span-subspaces#thm-span-rn)，这等价于$A$的各列:term[生成]{id="math.linear-algebra.span"}$\R^m$。生成$\R^m$，说的就是对每个$\vb b$都有解。
:::

$A$是:term[方阵]{id="math.linear-algebra.square-matrix"}（square matrix）时${m=n}$，后两条都成了${\rank A=n}$。所以这时「对每个$\vb b$都有解」和「有解时解唯一」是一回事。这和[方程个数等于未知数个数时](lesson:math.linear-algebra.linear-systems#thm-square)的定理合得上。

## 几何图像

:::anim{component="linear-map-2d"}
matrix: [[2, 1], [s, 1]]
range: { x: [-2, 4], y: [-2.5, 4.5] }
show: [grid, square, basis]
vectors:
  - x: 1
    y: -2
    label: |
      $(1,-2)$
sliders:
  - name: s
    min: 0
    max: 3
    step: 0.5
    default: 1
    label: |
      $s$
:::

动画把每个$\vb x$慢慢送到$A\vb x$，这里${A=\begin{pmatrix}2&1\\s&1\end{pmatrix}}$。把矩阵看成变换，见[线性变换及其矩阵](lesson:math.linear-algebra.linear-maps)。动画的中途只是从$I$到$A$的过渡，看终点就行。

- ${s\ne2}$时，两列不:term[平行]{id="math.linear-algebra.parallel"}，:term[秩]{id="math.linear-algebra.rank"}是$2$。:term[列空间]{id="math.linear-algebra.column-space"}是整个平面，:term[零空间]{id="math.linear-algebra.null-space"}只有原点，${2+0=2}$。
- 拖到${s=2}$，两列$(2,2)$、$(1,1)$平行，秩是 1。整个平面被压到直线${y=x}$上，$(1,-2)$被送到原点。零空间是$(1,-2)$:term[生成]{id="math.linear-algebra.span"}的直线，${1+1=2}$。

两种情形里，留下的:term[维数]{id="math.linear-algebra.dimension"}和压掉的维数加起来都是$2$。

## 例题

### 例 1　求秩和零化度

接开头的数表。求$A=\begin{pmatrix}1&2&1&0&3\\2&4&3&1&7\\1&2&2&1&4\end{pmatrix}$的:term[秩]{id="math.linear-algebra.rank"}、:term[零化度]{id="math.linear-algebra.nullity"}和行空间的一组:term[基]{id="math.linear-algebra.basis"}。

**为什么想到这么做**：化成:term[行阶梯形]{id="math.linear-algebra.row-echelon-form"}，数:term[主元]{id="math.linear-algebra.pivot"}就得到秩。零化度用:term[秩-零化度定理]{id="math.linear-algebra.rank-nullity-theorem"}，做一次减法。行空间的基就是那些非零行。

**推导**：先做$R_2-2R_1$、$R_3-R_1$，再做$R_3-R_2$：

$$
A\to\begin{pmatrix}1&2&1&0&3\\0&0&1&1&1\\0&0&1&1&1\end{pmatrix}\to\begin{pmatrix}1&2&1&0&3\\0&0&1&1&1\\0&0&0&0&0\end{pmatrix}.
$$

主元在第一、三列，所以${\rank A=2}$，零化度是${5-2=3}$。没有主元的是第二、四、五列，:term[自由变量]{id="math.linear-algebra.free-variable"}$x_2$、$x_4$、$x_5$正好 3 个。

行空间的一组基是$(1,2,1,0,3)$、$(0,0,1,1,1)$，:term[维数]{id="math.linear-algebra.dimension"}也是$2$。

再回头看开头的说法。五列里最多挑得出两列:term[线性无关]{id="math.linear-algebra.linearly-independent"}的，例如第一、三列。第二列是第一列的$2$倍，第四列是第三列减第一列，第五列是第一列的$2$倍加第三列。

### 例 2　带参数的方程组

$a$、$b$取什么值时，下面的方程组无解、有唯一解、有无穷多个解？

$$
\begin{cases}
x_1+x_2+x_3=1,\\
x_1+2x_2+3x_3=2,\\
2x_1+3x_2+ax_3=b
\end{cases}
$$

**为什么想到这么做**：化成:term[行阶梯形]{id="math.linear-algebra.row-echelon-form"}，比较:term[系数矩阵]{id="math.linear-algebra.coefficient-matrix"}和:term[增广矩阵]{id="math.linear-algebra.augmented-matrix"}的:term[秩]{id="math.linear-algebra.rank"}。两个都从同一次消元里读出来。

**推导**：先做$R_2-R_1$、$R_3-2R_1$，再做$R_3-R_2$：

$$
\begin{aligned}
\left(\begin{array}{ccc|c}1&1&1&1\\1&2&3&2\\2&3&a&b\end{array}\right)
&\to\left(\begin{array}{ccc|c}1&1&1&1\\0&1&2&1\\0&1&a-2&b-2\end{array}\right)\\
&\to\left(\begin{array}{ccc|c}1&1&1&1\\0&1&2&1\\0&0&a-4&b-3\end{array}\right).
\end{aligned}
$$

三种情形列成表：

| | 系数矩阵的秩 | 增广矩阵的秩 | 解 |
| --- | --- | --- | --- |
| ${a\ne4}$ | 3 | 3 | 唯一 |
| ${a=4}$、${b\ne3}$ | 2 | 3 | 无解 |
| ${a=4}$、${b=3}$ | 2 | 2 | 无穷多个 |

最后一种情形里，:term[零空间]{id="math.linear-algebra.null-space"}是${3-2=1}$维的，:term[解集]{id="math.linear-algebra.solution-set"}是一条直线。

所以只要$a$不是$4$，$b$取什么都有唯一解。$a$恰好是$4$时，有没有解才要看$b$。这时只有${b=3}$有解，差一点也不行。

## 常见误区

- 「:term[秩]{id="math.linear-algebra.rank"}就是非零行的个数。」要先化成:term[行阶梯形]{id="math.linear-algebra.row-echelon-form"}再数。$\begin{pmatrix}1&1\\2&2\end{pmatrix}$有两个非零行，秩却是$1$。
- 「行空间和:term[列空间]{id="math.linear-algebra.column-space"}是同一个:term[子空间]{id="math.linear-algebra.subspace"}。」一定相同的只是:term[维数]{id="math.linear-algebra.dimension"}。上面那个矩阵的行空间由$(1,1)$:term[生成]{id="math.linear-algebra.span"}，列空间由$(1,2)$生成，是两条不同的直线。
- 「方程比未知数多，方程组就无解。」${x_1=1}$、${x_2=2}$、${x_1+x_2=3}$是三个方程、两个未知数，却有解。有没有解，看的是$\rank A$和$\rank(A\mid\vb b)$相不相等。
- 「$\rank A$等于列数，方程组就总有解。」这只保证有解时解唯一。例如${x=1}$、${x=2}$两个方程，:term[系数矩阵]{id="math.linear-algebra.coefficient-matrix"}只有一列，秩是$1$，却无解。要对每个$\vb b$都有解，秩得等于行数。
