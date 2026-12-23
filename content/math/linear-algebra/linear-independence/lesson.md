---
id: math.linear-algebra.linear-independence
title: |
  线性无关
goal: |
  会判断一组向量是否线性无关，并在线性相关时找出能被其余向量表示的那一个。
prerequisites: [math.linear-algebra.span-subspaces]
minutes: 31
summary: |
  只有零组合等于零向量叫线性无关；相关时有一个能用其余表示。
status: reviewed
---

## 这一节要回答的问题

设想一台微调架，上面装着三个旋钮。每转一圈，架子分别移动$(1,2,0)$、$(0,1,1)$、$(2,3,-1)$毫米。旋钮可以正转、反转，转几圈、几分之几圈都行。

现在三个旋钮都转过了，没有一个转回原位。架子有没有可能恰好停在出发的地方？要是有可能，是不是说明有一个旋钮多余，拆掉它，能到的地方一点不少？

[生成与子空间](lesson:math.linear-algebra.span-subspaces)的第 6 题说，能用别的向量表示的那一个可以去掉，:term[生成]{id="math.linear-algebra.span"}（span）的:term[子空间]{id="math.linear-algebra.subspace"}（subspace）不变。怎样判断一组向量里有没有这样多余的向量？没有多余的向量时，同一个向量的写法是不是就唯一了？

## 讲解

### 线性无关与线性相关

架子停在哪里，由三个旋钮的圈数决定，是三个向量的:term[线性组合]{id="math.linear-algebra.linear-combination"}（linear combination）。三个圈数都是零，架子当然没有动。要问的是：圈数不全为零时，这个组合能不能也是:term[零向量]{id="math.linear-algebra.zero-vector"}（zero vector）。

::anchor{id="def-linear-independence"}
如果只有$c_1=\dots=c_k=0$时才有$c_1\vb v_1+\dots+c_k\vb v_k=\vb 0$，就说$\vb v_1,\dots,\vb v_k$:term[线性无关]{id="math.linear-algebra.linearly-independent"}（linearly independent）；否则，即有不全为零的$c_1,\dots,c_k$使这个组合等于$\vb 0$，就说它们:term[线性相关]{id="math.linear-algebra.linearly-dependent"}（linearly dependent），这个等式叫作它们之间的一个线性关系（linear relation）。

读法：线性无关，就是除了系数全取零，没有别的办法把它们凑成零向量。

为什么这样定义：系数全取零，任何一组向量都凑得出零向量，这说明不了什么。别的凑法才说明这些向量之间有牵连。例如$(1,0)$、$(0,1)$线性无关。而${2(1,2)-(2,4)=\vb 0}$，所以$(1,2)$、$(2,4)$线性相关。

边界情况：

- 含有零向量的一组一定线性相关。给零向量配系数$1$，其余配$0$就行。
- 单个向量线性无关，当且仅当它不是零向量。
- 两个向量线性相关，当且仅当它们:term[平行]{id="math.linear-algebra.parallel"}（parallel）。

::anchor{id="thm-dependent-redundant"}
**相关就有多余的向量**　$\vb v_1,\dots,\vb v_k$（$k\ge2$）线性相关，当且仅当其中某一个能用其余的向量线性表示；这时去掉它，:term[生成]{id="math.linear-algebra.span"}的:term[子空间]{id="math.linear-algebra.subspace"}不变。

:::proof
**证明思路**：设${c_1\vb v_1+\dots+c_k\vb v_k=\vb 0}$而${c_j\ne0}$。两边除以$c_j$再移项，就把$\vb v_j$写成了别的向量的组合。

反过来，设$\vb v_j$是别的向量的组合。把它移到另一边，就得到一个线性关系。其中$\vb v_j$的系数是$-1$，不是零，所以线性相关。

去掉以后生成的子空间不变，正是[生成与子空间](lesson:math.linear-algebra.span-subspaces)第 6 题。
:::

读法：线性相关，就是至少有一个向量是多余的，没有它也到得了同样的地方。线性关系里系数不为零的那些，去掉哪一个都行。系数为零的那些，这个关系说明不了它们多余。

### 用主元判断

::anchor{id="thm-independence-pivots"}
**按列消元判断**　把$\vb v_1,\dots,\vb v_k$作为各列，化成:term[行阶梯形]{id="math.linear-algebra.row-echelon-form"}（row echelon form）。它们:term[线性无关]{id="math.linear-algebra.linearly-independent"}，当且仅当每一列都有:term[主元]{id="math.linear-algebra.pivot"}（pivot）；第$j$列没有主元时，$\vb v_j$能用它前面有主元的那些列对应的向量表示。

:::proof
**证明思路**：线性无关，就是:term[齐次线性方程组]{id="math.linear-algebra.homogeneous-system"}（homogeneous linear system）${x_1\vb v_1+\dots+x_k\vb v_k=\vb 0}$只有零解。这就是没有:term[自由变量]{id="math.linear-algebra.free-variable"}（free variable），也就是每一列都有主元。

若第$j$列没有主元，化成:term[简化行阶梯形]{id="math.linear-algebra.reduced-row-echelon-form"}（reduced row echelon form），令${x_j=1}$，其余自由变量取$0$。主元在第$j$列右边的那些行，在第$j$列都是$0$。所以右边的主变量（pivot variable）解出来都是$0$。

这个解里不为零的，只有$x_j$和它左边的主变量。移项，就把$\vb v_j$写成了它前面的主元列对应的向量的组合。
:::

读法：从左到右一列一列看，有主元的列带来新的方向，没有主元的列是多余的。边界情况：前面一个主元列也没有时，$\vb v_j$就是:term[零向量]{id="math.linear-algebra.zero-vector"}。

::anchor{id="thm-too-many"}
**向量太多一定相关**　$\R^n$里多于$n$个向量一定:term[线性相关]{id="math.linear-algebra.linearly-dependent"}。

:::proof
**证明思路**：主元个数不超过行数$n$。多于$n$列时，一定有一列没有主元。这也就是[线性方程组与高斯消元](lesson:math.linear-algebra.linear-systems)第 6 题：方程比未知数少的齐次方程组，有不全为零的解。
:::

读法：$\R^3$里随便取四个向量，不用算就知道有多余的。反过来不成立：个数不多于$n$，也可能线性相关，开头的三个旋钮就是这样（例 1）。

### 线性无关与唯一的写法

::anchor{id="thm-unique-coefficients"}
**写法唯一**　$\vb v_1,\dots,\vb v_k$:term[线性无关]{id="math.linear-algebra.linearly-independent"}，当且仅当$\Span\{\vb v_1,\dots,\vb v_k\}$里的每个向量都只有一种写法。

:::proof
**证明思路**：设它们线性无关，而$\vb b$有两种写法，系数分别是$a_i$和$b_i$。两式相减，得${\sum(a_i-b_i)\vb v_i=\vb 0}$。线性无关时每个${a_i-b_i=0}$，两种写法相同。

反过来，:term[零向量]{id="math.linear-algebra.zero-vector"}总有一种写法${0\vb v_1+\dots+0\vb v_k}$。写法唯一，就说明只有系数全为零的组合等于零向量。
:::

读法：没有多余的旋钮，每个到得了的位置就只有一种转法。有多余的旋钮，同一个位置就有无穷多种转法。这是因为在一种写法上加上线性关系的任意倍数，到的还是同一个位置。

[解集的结构](lesson:math.linear-algebra.solution-sets)第 6 题证明了，:term[齐次方程组]{id="math.linear-algebra.homogeneous-system"}的:term[通解]{id="math.linear-algebra.general-solution"}（general solution）里参数的取法唯一。这说的正是通解里那几个向量线性无关。道理是：每个向量在自己的:term[自由变量]{id="math.linear-algebra.free-variable"}的位置上是$1$，在别的自由变量的位置上是$0$。

## 几何图像

:::anim{component="function-plot"}
range: { x: [-4, 4], y: [-2.4, 2.4] }
functions:
  - expr: "x/2"
    label: |
      $\vb v_1$生成的直线
  - expr: "m*x"
    label: |
      $\vb v_2$生成的直线
points:
  - { x: "2", y: "1" }
  - { x: "1", y: "m" }
sliders:
  - name: m
    min: -2
    max: 2
    step: 0.25
    default: 1.5
    label: |
      斜率$m$
:::

两个点是${\vb v_1=(2,1)}$和${\vb v_2=(1,m)}$的终点，两条直线是它们各自:term[生成]{id="math.linear-algebra.span"}的集合。${m\ne\frac12}$时两条直线不同，$\vb v_1$、$\vb v_2$不:term[平行]{id="math.linear-algebra.parallel"}，所以:term[线性无关]{id="math.linear-algebra.linearly-independent"}。它们的组合能到达平面上的每一点。

拖到${m=\frac12}$，两条直线重合。这时${\vb v_2=\frac12\vb v_1}$，两个向量:term[线性相关]{id="math.linear-algebra.linearly-dependent"}，组合起来只能到达这条直线上的点。

三维时道理一样。[生成与子空间](lesson:math.linear-algebra.span-subspaces)的图里，$\vb u$、$\vb v$不平行，$\vb b$不在它们生成的平面上，所以三个向量线性无关（道理见第 5 题）。把$\vb b$换成平面上的${\vb u+\vb v}$，就线性相关了。

## 例题

### 例 1　判断并找出线性关系

接开头的三个旋钮。判断${\vb v_1=(1,2,0)}$、${\vb v_2=(0,1,1)}$、${\vb v_3=(2,3,-1)}$是否:term[线性无关]{id="math.linear-algebra.linearly-independent"}。相关的话，写出一个线性关系，并把$\vb v_3$用另外两个表示。

**为什么想到这么做**：以三个向量为各列化成:term[行阶梯形]{id="math.linear-algebra.row-echelon-form"}，看每一列有没有:term[主元]{id="math.linear-algebra.pivot"}。没有主元的那一列，由:term[齐次方程组]{id="math.linear-algebra.homogeneous-system"}的解读出线性关系。

**推导**：先做$R_2-2R_1$，再做$R_3-R_2$：

$$
\begin{pmatrix}1&0&2\\2&1&3\\0&1&-1\end{pmatrix}\to\begin{pmatrix}1&0&2\\0&1&-1\\0&1&-1\end{pmatrix}\to\begin{pmatrix}1&0&2\\0&1&-1\\0&0&0\end{pmatrix}.
$$

第三列没有主元，所以:term[线性相关]{id="math.linear-algebra.linearly-dependent"}。令${x_3=1}$。由第二行${x_2-x_3=0}$，得${x_2=1}$。由第一行${x_1+2x_3=0}$，得${x_1=-2}$。

线性关系是${-2\vb v_1+\vb v_2+\vb v_3=\vb 0}$，即${\vb v_3=2\vb v_1-\vb v_2}$。验算：${2(1,2,0)-(0,1,1)=(2,3,-1)}$。

所以开头说的事真的会发生：第一个旋钮反转两圈，另外两个各正转一圈，架子回到出发的地方。第三个旋钮转一圈，和第一个正转两圈、第二个反转一圈，效果一样，拆掉它，能到的地方一点不少。这个线性关系里三个系数都不是零，拆掉另外两个里的一个也行，但只能拆一个：剩下的两个向量不:term[平行]{id="math.linear-algebra.parallel"}，没有多余的了。

### 例 2　向量太多

$\R^3$里有四个向量

$$
(1,0,0),\quad(1,1,0),\quad(1,1,1),\quad(3,2,1).
$$

说明它们一定:term[线性相关]{id="math.linear-algebra.linearly-dependent"}，并找出可以去掉的一个。

**为什么想到这么做**：四个向量多于$3$个，一定相关。按列排好以后已经是:term[行阶梯形]{id="math.linear-algebra.row-echelon-form"}，没有:term[主元]{id="math.linear-algebra.pivot"}的那一列就可以去掉。

**推导**：以四个向量为各列，三行是

$$
(1,1,1,3),\qquad(0,1,1,2),\qquad(0,0,1,1).
$$

这已经是行阶梯形，前三列有主元，第四列没有。所以$(3,2,1)$能用前三个表示。

设系数依次是$a$、$b$、$c$。由第三行，${c=1}$。由第二行${b+c=2}$，得${b=1}$。由第一行${a+b+c=3}$，得${a=1}$，也就是

$$
(3,2,1)=(1,0,0)+(1,1,0)+(1,1,1).
$$

去掉$(3,2,1)$，:term[生成]{id="math.linear-algebra.span"}的:term[子空间]{id="math.linear-algebra.subspace"}不变。剩下的三个各有主元，:term[线性无关]{id="math.linear-algebra.linearly-independent"}，再去掉哪一个，能到的地方都会变少。

## 常见误区

- 「两两不:term[平行]{id="math.linear-algebra.parallel"}的三个向量就:term[线性无关]{id="math.linear-algebra.linearly-independent"}。」不对，例如$(1,0,0)$、$(0,1,0)$、$(1,1,0)$。它们两两不平行，却都在平面${z=0}$上，第三个是前两个之和。
- 「:term[线性相关]{id="math.linear-algebra.linearly-dependent"}时，每一个向量都能用其余的表示。」只保证有一个能。例如$(1,0)$、$(2,0)$、$(0,1)$线性相关，但最后一个不能用前两个表示。
- 「线性无关的一组里再加进一个向量，仍然线性无关。」要看新向量在不在原来:term[生成]{id="math.linear-algebra.span"}的:term[子空间]{id="math.linear-algebra.subspace"}里（第 5 题）。
- 「判断线性无关，要看方程组${x_1\vb v_1+\dots+x_k\vb v_k=\vb b}$有没有解。」要看的是常数项全为零的:term[齐次方程组]{id="math.linear-algebra.homogeneous-system"}是不是只有零解。有没有解，是「$\vb b$在不在生成的子空间里」的问题。
