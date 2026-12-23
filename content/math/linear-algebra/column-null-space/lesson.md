---
id: math.linear-algebra.column-null-space
title: |
  列空间与零空间
goal: |
  会求矩阵的列空间和零空间的基，并说明它们和方程组$A\vb{x}=\vb{b}$的解的关系。
prerequisites: [math.linear-algebra.basis-dimension, math.linear-algebra.matrices]
minutes: 28
summary: |
  列空间由各列生成，零空间是齐次解集；基从主元列和通解读出。
status: reviewed
---

## 这一节要回答的问题

一张两行两列的小表被茶水泡了，四个数都看不清，只剩边上的合计。两行的合计是 8 和 5，两列的合计是 7 和 6。四个未知数、四个合计，能不能把原来的四个数算回来？

要是抄下来的两列合计是 7 和 7，又会怎样？

由四个数算四个合计，是乘一个矩阵。所以这里问的是：对一个$m\times n$矩阵$A$，所有的$A\vb x$组成什么？${A\vb x=\vb 0}$的解又组成什么？它们和方程组${A\vb x=\vb b}$有没有解、有多少解，有什么关系？

## 讲解

### 两个子空间

把表里的四个数，从左到右、从上到下，记作$x_1,x_2,x_3,x_4$。四个合计就是

$$
\begin{pmatrix}1&1&0&0\\0&0&1&1\\1&0&1&0\\0&1&0&1\end{pmatrix}\begin{pmatrix}x_1\\x_2\\x_3\\x_4\end{pmatrix}=\begin{pmatrix}x_1+x_2\\x_3+x_4\\x_1+x_3\\x_2+x_4\end{pmatrix}.
$$

前两个是两行的合计，后两个是两列的合计。关于这个矩阵$A$，有两件事可以问：

- 哪四个数能当合计？也就是说，$A\vb x$能取到哪些向量？
- 怎样改动表里的数，四个合计一个也不变？改动前后相减，就是问${A\vb x=\vb 0}$有哪些解。

::anchor{id="def-column-null-space"}
$m\times n$矩阵$A$的各列在$\R^m$里:term[生成]{id="math.linear-algebra.span"}（span）的:term[子空间]{id="math.linear-algebra.subspace"}（subspace），叫作$A$的:term[列空间]{id="math.linear-algebra.column-space"}（column space），记作$C(A)$；:term[齐次方程组]{id="math.linear-algebra.homogeneous-system"}（homogeneous linear system）$A\vb x=\vb 0$的全部解组成的$\R^n$的子空间，叫作$A$的:term[零空间]{id="math.linear-algebra.null-space"}（null space），记作$N(A)$。

读法：列空间是$A$能给出的全部结果。零空间是被$A$变成零的全部向量。

为什么这样定义：由[按列算矩阵乘向量](lesson:math.linear-algebra.matrices#def-matrix-vector)，

$$
A\vb x=x_1\vb a_1+\dots+x_n\vb a_n .
$$

右边是$A$各列的:term[线性组合]{id="math.linear-algebra.linear-combination"}（linear combination）。系数取遍各种数，就得到各列的全部组合。所以$C(A)$正是全体$A\vb x$。齐次方程组的解组成子空间，见[生成与子空间](lesson:math.linear-algebra.span-subspaces#thm-homogeneous-subspace)。

两者住在不同的地方。列空间在$\R^m$里，一个向量有$m$个数。零空间在$\R^n$里，一个向量有$n$个数。

边界情况：

- $N(A)$总含有$\vb 0$。
- $A$是:term[零矩阵]{id="math.linear-algebra.zero-matrix"}（zero matrix）时，${C(A)=\{\vb 0\}}$，${N(A)=\R^n}$。

小表的两个问题，现在就能答。

先看列空间。四个合计依次记作$b_1,b_2,b_3,b_4$。两行的合计相加是全表的总数，两列的合计相加也是，所以必须${b_1+b_2=b_3+b_4}$。反过来，只要这个等式成立，下面这张表就配得上：

$$
\begin{pmatrix}b_3&b_1-b_3\\0&b_2\end{pmatrix}.
$$

再看零空间。四个合计都是$0$，每一行、每一列的两个数就都互为相反数。所以零空间由$(1,-1,-1,1)$生成。左上、右下各加上同一个数，另外两个各减去它，合计不变。

::anchor{id="thm-solvability"}
**两个子空间管着方程组**　$A\vb x=\vb b$有解，当且仅当$\vb b\in C(A)$；有解时，全部的解是$\vb p+\vb h$，$\vb p$是任意一个:term[特解]{id="math.linear-algebra.particular-solution"}（particular solution），$\vb h$取遍$N(A)$。所以有解时解唯一，当且仅当$N(A)=\{\vb 0\}$，即$A$的各列:term[线性无关]{id="math.linear-algebra.linearly-independent"}（linearly independent）。

读法：有没有解，看列空间。有解的话，解有多少，看零空间。

:::proof
**证明思路**：第一句就是$C(A)$等于全体$A\vb x$。第二句是[解集的结构](lesson:math.linear-algebra.solution-sets#thm-structure)。

再看最后一句。${N(A)=\{\vb 0\}}$时，$\vb h$没有别的取法，解只有$\vb p$一个。$N(A)$里还有别的向量时，解就不止一个。

各列线性无关，说的是只有${\vb x=\vb 0}$使${x_1\vb a_1+\dots+x_n\vb a_n=\vb 0}$。左边就是$A\vb x$，所以这正是${N(A)=\{\vb 0\}}$。
:::

现在回答开头的问题。合计是$(8,5,7,6)$时，${8+5=7+6}$，它在列空间里，有解。可零空间不只有$\vb 0$，所以解不唯一，原来的四个数算不回来。例如这两张表，四个合计完全一样：

$$
\begin{pmatrix}3&5\\4&1\end{pmatrix},\qquad\begin{pmatrix}4&4\\3&2\end{pmatrix}.
$$

合计是$(8,5,7,7)$时，$8+5$是 13，$7+7$是 14。它不在列空间里，没有哪张表配得上，一定有数抄错了。

四个方程为什么管不住四个未知数？因为第四个合计能由前三个算出来，它没有带来新的消息。

### 求两组基

::anchor{id="thm-column-basis"}
**:term[列空间]{id="math.linear-algebra.column-space"}的:term[基]{id="math.linear-algebra.basis"}（basis）**　把$A$化成:term[行阶梯形]{id="math.linear-algebra.row-echelon-form"}（row echelon form），有:term[主元]{id="math.linear-algebra.pivot"}（pivot）的那些列对应的$A$的原来的列，是$C(A)$的一组基；$C(A)$的:term[维数]{id="math.linear-algebra.dimension"}（dimension）等于主元的个数。

读法：有几个主元，$A\vb x$就能往几个独立的方向走。

:::proof
**证明思路**：$C(A)$由$A$的各列:term[生成]{id="math.linear-algebra.span"}，用[挑出一组基的办法](lesson:math.linear-algebra.basis-dimension#thm-pivot-basis)即得。
:::

一定要用原来的列。:term[初等行变换]{id="math.linear-algebra.elementary-row-operation"}（elementary row operations）会改变各列本身，列空间也就可能跟着变。列都变了，为什么还认得出该留哪几列？道理见第 5 题。

::anchor{id="thm-null-basis"}
**:term[零空间]{id="math.linear-algebra.null-space"}的基**　把$A\vb x=\vb 0$的:term[通解]{id="math.linear-algebra.general-solution"}（general solution）写成$t_1\vb v_1+\dots+t_k\vb v_k$，每个:term[自由变量]{id="math.linear-algebra.free-variable"}（free variable）对应一个向量，$\vb v_1,\dots,\vb v_k$就是$N(A)$的一组基；$N(A)$的维数等于自由变量的个数。

读法：每个自由变量给出一个方向，沿着它走，$A\vb x$一直是零。

:::proof
**证明思路**：由[齐次解的基](lesson:math.linear-algebra.basis-dimension#thm-solution-basis)即得。
:::

边界情况：没有自由变量时，零空间只有$\vb 0$，维数是$0$，基是一个向量也不取。

每一列要么有主元，要么对应一个自由变量。两种个数加起来等于列数$n$，所以

$$
\dim C(A)+\dim N(A)=n .
$$

小表的例子里，零空间是$1$维的，列空间就是${4-1=3}$维的。列数取定时，列空间越大，零空间就越小。这件事在[秩与秩-零化度定理](lesson:math.linear-algebra.rank-nullity)里会单独讲。

## 几何图像

:::anim{component="linear-map-2d"}
matrix: [[1, 2], [0.5, k]]
range: { x: [-1.5, 3.5], y: [-1.5, 3] }
show: [grid, square, basis]
vectors:
  - x: 2
    y: -1
    label: |
      $(2,-1)$
  - x: 1
    y: 1
    label: |
      $(1,1)$
sliders:
  - name: k
    min: 0
    max: 2
    step: 0.25
    default: 1
    label: |
      $k$
:::

动画把平面上的每个$\vb x$慢慢送到$A\vb x$，$A=\begin{pmatrix}1&2\\0.5&k\end{pmatrix}$。把矩阵看成变换，见[线性变换及其矩阵](lesson:math.linear-algebra.linear-maps)。动画的中途只是从$I$到$A$的过渡，看终点就行。

一开始${k=1}$，两列$(1,0.5)$、$(2,1)$:term[平行]{id="math.linear-algebra.parallel"}（parallel）。整个平面被压到直线${y=\frac x2}$上：

- 这条直线就是:term[列空间]{id="math.linear-algebra.column-space"}。$(1,1)$落在它上面的$(3,1.5)$。
- $(2,-1)$被送到原点。它:term[生成]{id="math.linear-algebra.span"}的直线就是:term[零空间]{id="math.linear-algebra.null-space"}。

拖动$k$离开$1$，两列不再平行。列空间成了整个平面，零空间只剩原点，$(2,-1)$也不再被送到原点。

## 例题

### 例 1　求列空间和零空间的基

设$A=\begin{pmatrix}1&2&0&1\\2&4&1&4\\1&2&1&3\end{pmatrix}$。求$C(A)$和$N(A)$的一组:term[基]{id="math.linear-algebra.basis"}和:term[维数]{id="math.linear-algebra.dimension"}。

**为什么想到这么做**：化成:term[行阶梯形]{id="math.linear-algebra.row-echelon-form"}，:term[主元]{id="math.linear-algebra.pivot"}列给出:term[列空间]{id="math.linear-algebra.column-space"}的基。再化成:term[简化行阶梯形]{id="math.linear-algebra.reduced-row-echelon-form"}（reduced row echelon form），写出:term[通解]{id="math.linear-algebra.general-solution"}，就有了:term[零空间]{id="math.linear-algebra.null-space"}的基。

**推导**：先做$R_2-2R_1$、$R_3-R_1$，再做$R_3-R_2$：

$$
\begin{pmatrix}1&2&0&1\\2&4&1&4\\1&2&1&3\end{pmatrix}\to\begin{pmatrix}1&2&0&1\\0&0&1&2\\0&0&1&2\end{pmatrix}\to\begin{pmatrix}1&2&0&1\\0&0&1&2\\0&0&0&0\end{pmatrix}.
$$

主元在第一、三列。取原来的第一、三列，$C(A)$的一组基是$(1,2,1)$、$(0,1,1)$。它的维数是$2$。

最后的矩阵已经是简化行阶梯形。它说的是${x_1=-2x_2-x_4}$、${x_3=-2x_4}$。:term[自由变量]{id="math.linear-algebra.free-variable"}是$x_2$、$x_4$，通解是

$$
\vb x=x_2(-2,1,0,0)+x_4(-1,0,-2,1).
$$

所以$N(A)$的一组基是$(-2,1,0,0)$、$(-1,0,-2,1)$。它的维数也是$2$。两个维数加起来，${2+2=4}$，正是列数。

$A$有四列，列空间却只是$\R^3$里过原点的一个平面。四个数里有两个方向的改动，在$A\vb x$里一点也看不出来。

### 例 2　有没有解，有多少解

设$A$是例 1 的矩阵。判断${\vb b=(1,3,2)}$、${\vb c=(1,3,3)}$是否在$C(A)$里。在的话，以它为常数项，写出方程组的全部解。

**为什么想到这么做**：在不在:term[列空间]{id="math.linear-algebra.column-space"}里，就看方程组有没有解。有解时找一个:term[特解]{id="math.linear-algebra.particular-solution"}，加上:term[零空间]{id="math.linear-algebra.null-space"}。

**推导**：对:term[增广矩阵]{id="math.linear-algebra.augmented-matrix"}（augmented matrix）做例 1 的那些行变换。常数项取$\vb b$，得到的是左边这个。常数项取$\vb c$，得到的是右边这个：

$$
\left(\begin{array}{cccc|c}1&2&0&1&1\\0&0&1&2&1\\0&0&0&0&0\end{array}\right),\qquad
\left(\begin{array}{cccc|c}1&2&0&1&1\\0&0&1&2&1\\0&0&0&0&1\end{array}\right).
$$

左边没有矛盾的行，有解，$\vb b$在$C(A)$里。让两个:term[自由变量]{id="math.linear-algebra.free-variable"}都取$0$，得${x_1=1}$、${x_3=1}$。所以${\vb p=(1,0,1,0)}$是一个特解，全部的解是

$$
\vb x=(1,0,1,0)+s(-2,1,0,0)+t(-1,0,-2,1).
$$

右边的最后一行说的是${0=1}$，无解，$\vb c$不在$C(A)$里。

$\vb b$和$\vb c$只差最后一个数。$\vb b$落在列空间那个平面上，解有无穷多个。$\vb c$掉到了平面外面，就一个解也没有。

## 常见误区

- 「:term[列空间]{id="math.linear-algebra.column-space"}由:term[行阶梯形]{id="math.linear-algebra.row-echelon-form"}的各列:term[生成]{id="math.linear-algebra.span"}。」行变换改变了列。例 1 的行阶梯形，各列的第三个数都是$0$，怎样组合都得不到$A$的第一列$(1,2,1)$。要取原来的列。
- 「:term[零空间]{id="math.linear-algebra.null-space"}和列空间在同一个空间里。」对$m\times n$矩阵，零空间在$\R^n$里，列空间在$\R^m$里。${m\ne n}$时，连向量的:term[分量]{id="math.linear-algebra.component"}（component）个数都不同。
- 「${A\vb x=\vb b}$的:term[解集]{id="math.linear-algebra.solution-set"}（solution set）也是:term[子空间]{id="math.linear-algebra.subspace"}。」只有${\vb b=\vb 0}$时是。${\vb b\ne\vb 0}$时，解集不含$\vb 0$：有解时，它是零空间平移到$\vb p$的结果。无解时，它是空集。
- 「零空间只有:term[零向量]{id="math.linear-algebra.zero-vector"}（zero vector），方程组就一定有解。」${N(A)=\{\vb 0\}}$只保证有解时解唯一。例如$\begin{pmatrix}1\\1\end{pmatrix}x=\begin{pmatrix}1\\2\end{pmatrix}$就无解。
