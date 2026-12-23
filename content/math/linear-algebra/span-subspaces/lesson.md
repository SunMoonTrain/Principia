---
id: math.linear-algebra.span-subspaces
title: |
  生成与子空间
goal: |
  会判断一个向量是否在一组向量生成的子空间里，并验证一个子集是不是子空间。
prerequisites: [math.linear-algebra.solution-sets]
minutes: 37
summary: |
  生成的集合是子空间；向量在不在其中，看方程组有没有解。
status: reviewed
---

## 这一节要回答的问题

设想一台微调架，上面装着两个旋钮。第一个旋钮每转一圈，架子移动$(1,2,1)$毫米。第二个每转一圈，架子移动$(-1,1,0)$毫米。旋钮可以正转、反转，转几圈、几分之几圈都行，圈数也没有限制。

从原点出发，架子到得了${(1,5,2)}$吗？${(1,5,3)}$只差 1 毫米，也到得了吗？再装上第三个旋钮，每转一圈移动$(0,3,1)$毫米，是不是就哪里都到得了？

[向量与线性运算](lesson:math.linear-algebra.vectors)里，平面上两个不:term[平行]{id="math.linear-algebra.parallel"}（parallel）的向量，用它们的:term[线性组合]{id="math.linear-algebra.linear-combination"}（linear combination）能到达平面上的每一点。换成一般的一组向量，全部线性组合会组成一个什么样的集合？

## 讲解

### 生成

开头的架子停在哪里，看两个旋钮各转了几圈。第一个转$c_1$圈，第二个转$c_2$圈，架子就在${c_1(1,2,1)+c_2(-1,1,0)}$。所以架子能到的地方，就是两个向量全部的:term[线性组合]{id="math.linear-algebra.linear-combination"}。

::anchor{id="def-span"}
设$\vb v_1,\dots,\vb v_k$是$\R^n$里的向量。它们的全部线性组合$c_1\vb v_1+\dots+c_k\vb v_k$（$c_1,\dots,c_k$取遍全体实数）组成的集合，叫作$\vb v_1,\dots,\vb v_k$:term[生成]{id="math.linear-algebra.span"}（span）的集合，记作$\Span\{\vb v_1,\dots,\vb v_k\}$，也说它们张成这个集合。

为什么这样定义：加法和:term[数乘]{id="math.linear-algebra.scalar-multiplication"}（scalar multiplication）是向量最基本的两种运算。从一组向量出发，只用这两种运算能到的地方，就是它们生成的集合。

几种常见的情形：

- $\R^3$里一个不为零的向量，生成过原点的一条直线。
- $\R^3$里两个不:term[平行]{id="math.linear-algebra.parallel"}的向量，生成过原点的一个平面。
- :term[标准基向量]{id="math.linear-algebra.standard-basis-vector"}（standard basis vector）$\vb e_1,\dots,\vb e_n$生成整个$\R^n$，因为${\vb v=v_1\vb e_1+\dots+v_n\vb e_n}$。
- 边界情况：:term[零向量]{id="math.linear-algebra.zero-vector"}（zero vector）生成的只有零向量自己。约定一个向量也不取时，生成的是$\{\vb 0\}$。

::anchor{id="thm-span-system"}
**判断在不在生成的集合里**　$\vb b\in\Span\{\vb v_1,\dots,\vb v_k\}$，当且仅当以$\vb v_1,\dots,\vb v_k$为各列系数、$\vb b$为常数项的:term[线性方程组]{id="math.linear-algebra.linear-system"}（system of linear equations）$x_1\vb v_1+\dots+x_k\vb v_k=\vb b$有解；它的每一个解$(x_1,\dots,x_k)$都给出$\vb b$的一种写法。

:::proof
**证明思路**：$\vb b$在里面，就是有数$x_1,\dots,x_k$使${x_1\vb v_1+\dots+x_k\vb v_k=\vb b}$。按:term[分量]{id="math.linear-algebra.component"}（component）写开，每个分量是一个方程。$n$个分量正好组成$n$个方程、$k$个未知数的方程组。它的:term[增广矩阵]{id="math.linear-algebra.augmented-matrix"}（augmented matrix）的各列，依次是$\vb v_1,\dots,\vb v_k,\vb b$。
:::

读法：问一个向量到不到得了，就是问一个方程组有没有解。解出来的数，就是各个旋钮要转的圈数。

::anchor{id="thm-span-rn"}
**生成整个$\R^n$**　$\vb v_1,\dots,\vb v_k$生成$\R^n$，当且仅当以它们为各列的系数部分化成:term[行阶梯形]{id="math.linear-algebra.row-echelon-form"}（row echelon form）后，每一行都有:term[主元]{id="math.linear-algebra.pivot"}（pivot）。特别地，少于$n$个向量生成不了$\R^n$。

:::proof
**证明思路**：先设每一行都有主元。不论常数项是什么，化成行阶梯形后都不会出现$(0\ \cdots\ 0\mid c)$、${c\ne0}$这样的行。由[解的三种情况](lesson:math.linear-algebra.linear-systems#thm-three-cases)，方程组总有解。

反过来，设有一行没有主元。全为零的行都排在最下面，所以系数部分的最后一行全是零。让最后一行的常数项是$1$，别的行是$0$，这个方程组无解。再把做过的:term[初等行变换]{id="math.linear-algebra.elementary-row-operation"}（elementary row operations）倒着做回去，常数项变成某个$\vb b$。

初等行变换不改变:term[解集]{id="math.linear-algebra.solution-set"}（solution set），所以以这个$\vb b$为常数项的方程组也无解，$\vb b$不在生成的集合里。最后，主元的个数不超过列数$k$。${k<n}$时，总有一行没有主元。
:::

读法：每一行都有主元，就是常数项随便给什么都解得出来。$\R^3$里只有两个向量，不论怎样挑都不够。所以开头只装两个旋钮时，一定有到不了的地方。装上第三个够不够，要看主元，例 1 里算。

### 子空间

[解集的结构](lesson:math.linear-algebra.solution-sets#thm-homogeneous-combinations)里，:term[齐次方程组]{id="math.linear-algebra.homogeneous-system"}（homogeneous linear system）的解相加、:term[数乘]{id="math.linear-algebra.scalar-multiplication"}，得到的仍是解。一组向量:term[生成]{id="math.linear-algebra.span"}的集合也是这样：两个:term[线性组合]{id="math.linear-algebra.linear-combination"}相加，还是线性组合，乘以数也是。把这个共同点单独拿出来，就是下面的定义。

::anchor{id="def-subspace"}
$\R^n$的子集$V$如果满足：(1) $\vb 0\in V$；(2) $\vb u,\vb v\in V$时$\vb u+\vb v\in V$；(3) $\vb u\in V$、$c$是数时$c\vb u\in V$，就叫作$\R^n$的:term[子空间]{id="math.linear-algebra.subspace"}（subspace）。

读法：从$V$里拿向量出来相加、数乘，怎样算都跑不出$V$。

为什么这样定义：后两条反复用，$V$里向量的任何线性组合就都在$V$里。所以在$V$里可以放心地做线性运算，就像在$\R^n$里一样。有了 (3)，只要$V$里有向量，取${c=0}$就得到$\vb 0$。可见 (1) 只是说$V$不是空集。

边界情况：$\{\vb 0\}$和$\R^n$本身都是子空间。不过原点的直线、平面都不是，因为不含$\vb 0$。

后两条缺一不可。含原点、却只满足其中一条的集合，两种都有：

- $\R^2$里两个:term[分量]{id="math.linear-algebra.component"}都是整数的向量，相加仍是这样的向量。可$(1,0)$乘以$\frac12$就跑了出去。
- $\R^2$的两条坐标轴合在一起，数乘跑不出去。可${(1,0)+(0,1)=(1,1)}$不在上面。

::anchor{id="thm-span-subspace"}
**生成的集合是子空间**　$\Span\{\vb v_1,\dots,\vb v_k\}$是$\R^n$的子空间，它含有每个$\vb v_i$；任何含有$\vb v_1,\dots,\vb v_k$的子空间都包含它，所以它是含有这些向量的最小的子空间。

:::proof
**证明思路**：系数全取$0$，得到$\vb 0$。两个线性组合相加，就是系数对应相加。线性组合乘以数，就是每个系数都乘这个数。得到的仍是线性组合，所以三条都成立。

一个系数取$1$，其余都取$0$，得到的就是那一个向量自己。所以每个$\vb v_i$都在里面。若子空间$W$含有每个$\vb v_i$，反复用 (2)、(3)，$W$就含有它们的每个线性组合。
:::

读法：子空间要装下这几个向量，就得把它们的线性组合全装下。生成的集合只装了线性组合，所以最小。以后子空间$V$等于$\Span\{\vb v_1,\dots,\vb v_k\}$时，也说这组向量生成$V$。

::anchor{id="thm-homogeneous-subspace"}
**齐次解组成子空间**　$n$个未知数的齐次线性方程组的:term[解集]{id="math.linear-algebra.solution-set"}是$\R^n$的子空间；常数项不全为零的方程组，解集不是子空间。

:::proof
**证明思路**：由[齐次解相加、数乘仍是解](lesson:math.linear-algebra.solution-sets#thm-homogeneous-combinations)，后两条成立。零解又在里面，所以三条都成立。

常数项不全为零时，把$\vb 0$代进去，每个方程的左边都是$0$。有一个方程的常数项不是$0$，两边不相等，所以$\vb 0$不是解。
:::

读法：看一个线性方程组的解集是不是子空间，只要看常数项是不是全为零。

所以子空间有两种常见的给法：

- 用一组向量生成，这是从里往外造。
- 写成一个齐次方程组的解集，这是用条件去筛。例 2 把第二种换成了第一种。

在[列空间与零空间](lesson:math.linear-algebra.column-null-space)里，这两种给法分别成为矩阵的:term[列空间]{id="math.linear-algebra.column-space"}（column space）和:term[零空间]{id="math.linear-algebra.null-space"}（null space）。

## 几何图像

![两幅斜着看的立体图。左：过原点 O 的一条直线，上面有从原点出发的向量 u，以及 −u、2u 两个点；下面写着 span{u}：过原点的直线。右：一块倾斜的平面，从原点出发的 u 和 v 都躺在平面上，虚线补成平行四边形，第四个顶点在平面上；另一个向量 b 从原点斜向上伸出平面，一条竖直的虚线把它的终点连到平面上；下面写着 span{u, v}：过原点的平面，b 不在上面](span-plane.svg)

左图：$\vb u$不是:term[零向量]{id="math.linear-algebra.zero-vector"}，它:term[生成]{id="math.linear-algebra.span"}的是过原点的直线，$-\vb u$、$2\vb u$都在上面。

右图：$\vb u$、$\vb v$不:term[平行]{id="math.linear-algebra.parallel"}，它们生成的是过原点的平面，图上画的是其中一块。虚线补出平行四边形，第四个顶点${\vb u+\vb v}$也在平面上。$\vb b$不在这个平面上。照上面判断在不在生成的集合里的定理，方程组${x_1\vb u+x_2\vb v=\vb b}$无解。

## 例题

### 例 1　判断向量在不在生成的集合里

接开头的微调架。设${\vb v_1=(1,2,1)}$、${\vb v_2=(-1,1,0)}$。判断${\vb b=(1,5,2)}$和${\vb c=(1,5,3)}$是否在$\Span\{\vb v_1,\vb v_2\}$里。在的话，写出用$\vb v_1$、$\vb v_2$表示的式子。

再添上${\vb v_3=(0,3,1)}$，三个向量:term[生成]{id="math.linear-algebra.span"}$\R^3$吗？

**为什么想到这么做**：在不在里面，就看方程组${x_1\vb v_1+x_2\vb v_2=\vb b}$有没有解。把:term[增广矩阵]{id="math.linear-algebra.augmented-matrix"}化成:term[行阶梯形]{id="math.linear-algebra.row-echelon-form"}，看有没有$(0\ \ 0\mid c)$、${c\ne0}$这样的行。生成不生成$\R^3$，看每一行有没有:term[主元]{id="math.linear-algebra.pivot"}。

**推导**：先看$\vb b$。先做$R_2-2R_1$、$R_3-R_1$，再做$R_3-\frac13R_2$：

$$
\left(\begin{array}{cc|c}1&-1&1\\2&1&5\\1&0&2\end{array}\right)\to\left(\begin{array}{cc|c}1&-1&1\\0&3&3\\0&1&1\end{array}\right)\to\left(\begin{array}{cc|c}1&-1&1\\0&3&3\\0&0&0\end{array}\right).
$$

于是${x_2=1}$、${x_1=2}$，${\vb b=2\vb v_1+\vb v_2}$。验算：${2(1,2,1)+(-1,1,0)=(1,5,2)}$。

对$\vb c$，同样的变换把第三行化成$(0\ \ 0\mid1)$。方程组无解，$\vb c$不在里面。

所以第一个旋钮正转两圈、第二个正转一圈，架子就到了$(1,5,2)$。$(1,5,3)$只高 1 毫米，却怎样转都到不了，因为它在两个旋钮能到的那个平面外面。

再添上$\vb v_3$。系数部分的三行是$(1,-1,0)$、$(2,1,3)$、$(1,0,1)$。做同样的变换，第三行全是零，没有主元。所以三个向量生成不了$\R^3$。

开头的问题就有了答案：装上第三个旋钮，仍有到不了的地方。$(1,5,3)$就是一个：常数项取$\vb c$，第三行化成$(0\ \ 0\ \ 0\mid1)$。

### 例 2　哪些子集是子空间

判断$\R^3$的下面两个子集是不是:term[子空间]{id="math.linear-algebra.subspace"}。是的话，找几个向量:term[生成]{id="math.linear-algebra.span"}它。

$$
V=\{(x,y,z):x+2y-z=0\},\qquad W=\{(x,y,z):x+2y-z=1\}.
$$

**为什么想到这么做**：$V$是一个齐次方程的:term[解集]{id="math.linear-algebra.solution-set"}，$W$的常数项不是零，直接用上面的定理。生成$V$的向量，从:term[通解]{id="math.linear-algebra.general-solution"}（general solution）里读出来。

**推导**：$V$是齐次方程的解集，是子空间。$y$、$z$是:term[自由变量]{id="math.linear-algebra.free-variable"}（free variable）。令${y=s}$、${z=t}$，得${x=-2s+t}$。通解是${s(-2,1,0)+t(1,0,1)}$，所以${V=\Span\{(-2,1,0),(1,0,1)\}}$。

$W$不含$\vb 0$，不是子空间。

这个结果说明，$V$是过原点的平面，由平面上两个不:term[平行]{id="math.linear-algebra.parallel"}的向量生成。$W$是把$V$平移到经过$(1,0,0)$的位置得到的平面。两个平面形状一样，只差过不过原点，就一个是子空间，一个不是。

## 常见误区

- 「过原点的集合都是:term[子空间]{id="math.linear-algebra.subspace"}。」两条坐标轴合在一起也过原点，可${(1,0)+(0,1)}$不在上面。子空间要对加法和:term[数乘]{id="math.linear-algebra.scalar-multiplication"}都封闭。
- 「两个向量:term[生成]{id="math.linear-algebra.span"}一个平面。」两个向量:term[平行]{id="math.linear-algebra.parallel"}时，生成的不是平面。只要其中有一个不是:term[零向量]{id="math.linear-algebra.zero-vector"}，生成的就是一条直线。两个都是零向量时，只有原点。
- 「$\R^2$是$\R^3$的子空间。」$\R^2$里的向量只有两个:term[分量]{id="math.linear-algebra.component"}，所以$\R^2$不是$\R^3$的子集。$\R^3$里和它对应的是平面${z=0}$，即$\Span\{\vb e_1,\vb e_2\}$，那才是子空间。
- 「$\vb b$在$\Span\{\vb v_1,\dots,\vb v_k\}$里，写法就只有一种。」方程组可以有无穷多个解。例如${\vb v_3=\vb v_1+\vb v_2}$时，$\Span\{\vb v_1,\vb v_2,\vb v_3\}$里的每个$\vb b$都有许多写法。什么时候写法唯一，是[线性无关](lesson:math.linear-algebra.linear-independence)要回答的。
