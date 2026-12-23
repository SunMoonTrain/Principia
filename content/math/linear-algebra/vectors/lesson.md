---
id: math.linear-algebra.vectors
title: |
  向量与线性运算
goal: |
  会在平面和空间中做向量的加法和数乘，并把向量写成坐标和线性组合。
prerequisites: []
minutes: 47
summary: |
  向量按分量相加、数乘；每个向量都是标准基向量的线性组合。
status: reviewed
---

## 这一节要回答的问题

先向东走 3 千米，再向北走 4 千米。两段路一共 7 千米，可这时离出发点的直线距离只有 5 千米。

3 和 4 合起来怎么会是 5？路程照数的加法相加，得 7。从出发点指到终点的那支箭头，显然不是这样加出来的，那它该怎样加？把每段路拆成「向东多少、向北多少」，能不能又变回数的加法？

## 讲解

### 向量

走路的结果，只看从哪里到了哪里。在操场上先向东 3 米、再向北 4 米，结果是「东 3 北 4」。换一个地方出发，照样走一遍，结果还是「东 3 北 4」。

::anchor{id="def-vector"}
既有大小又有方向、彼此按下面的平行四边形法则相加的量，叫作向量（vector），画成一个箭头：箭头的:term[长度]{id="math.linear-algebra.length"}（length）表示大小，指向表示方向。长度和方向都相同的两个箭头表示同一个向量，不管起点在哪里。大小为零的向量叫作:term[零向量]{id="math.linear-algebra.zero-vector"}（zero vector），记作$\vb 0$，它没有确定的方向。只用一个数就说得清的量叫作数量，也叫标量（scalar）。

读法：向量只管「多大、朝哪边」，不管从哪里出发。

向量印成粗体字母$\vb u$、$\vb v$，手写时常写成$\vec v$。物理书里的「矢量」（vector）就是向量。

为什么这样定义：位移、速度、力都有大小，也都有方向。把箭头平移到别处，表示的还是同一个位移。温度、质量用一个数就说得清，是标量。

边界情况：零向量的大小是零，指向无从谈起。只有它没有确定的方向。

### 加法与数乘

开头那趟路是两支箭头首尾相接。从出发点直接指到终点的第三支箭头，就是这两支合起来的结果。

::anchor{id="def-addition"}
把$\vb v$的起点接到$\vb u$的终点，从$\vb u$的起点指向$\vb v$的终点的向量叫作$\vb u$与$\vb v$的和，记作$\vb u+\vb v$。两者的方向不在同一条直线上时，也可以把它们画成从同一点出发的两条边。以它们为邻边作平行四边形，从这一点出发的对角线就是$\vb u+\vb v$，这叫作平行四边形法则（parallelogram rule）。

读法：向量相加就是先走一段，再接着走一段，和是从头直接到尾的那支箭头。

为什么两种画法结果一样：从同一点出发先走$\vb v$、再走$\vb u$，沿的是平行四边形的另外两条边，到的是同一个顶点。所以${\vb u+\vb v=\vb v+\vb u}$。两者的方向在同一条直线上时，平行四边形压扁了，首尾相接还是得到同一个终点。

这就回答了开头的问题。两段路互相垂直，由勾股定理，和的:term[长度]{id="math.linear-algebra.length"}是${\sqrt{3^2+4^2}=5}$千米。3 和 4 是直角边，5 是斜边。

边界情况：${\vb v+\vb 0=\vb v}$，加上:term[零向量]{id="math.linear-algebra.zero-vector"}等于原地不动。

有大小、有方向的量不一定是向量，还要看它怎样相加。电流有大小，也说方向，可方向只有沿导线的两种，用正负号就分得清。两股电流汇成一股时，大小直接相加，不管两根导线夹多大的角。所以电流是标量。

::anchor{id="def-scalar-multiplication"}
数$c$与向量$\vb v$的乘积$c\vb v$是这样一个向量：长度是$\vb v$的$|c|$倍，$c>0$时与$\vb v$同向，$c<0$时与$\vb v$反向，$c=0$或$\vb v=\vb 0$时是$\vb 0$。这种运算叫作:term[数乘]{id="math.linear-algebra.scalar-multiplication"}（scalar multiplication），加法和数乘合称线性运算（linear operations）。$(-1)\vb v$记作$-\vb v$，减法规定为$\vb u-\vb v=\vb u+(-\vb v)$。

读法：数乘只把箭头拉长、缩短或掉头，不会让它转到别的直线方向上。

为什么这样定义：$2\vb v$是同一方向走两倍远，$-\vb v$是原路走回来，正对应「放大」和「反向」。按减法的规定，${\vb v-\vb v=\vb v+(-\vb v)=\vb 0}$，走过去再走回来，等于没走。

两个向量从同一点出发时，$\vb u-\vb v$从$\vb v$的终点指向$\vb u$的终点。这是因为先走$\vb v$，再走$\vb u-\vb v$，正好到$\vb u$的终点。在平行四边形里，它是另一条对角线。

::anchor{id="def-parallel"}
如果有某个数$c$，使$\vb u=c\vb v$或$\vb v=c\vb u$成立，就说$\vb u$与$\vb v$:term[平行]{id="math.linear-algebra.parallel"}（parallel）。两个非零向量平行，就是方向相同或相反。零向量和任何向量平行。

读法：平行就是其中一个能由另一个数乘得到。

为什么要写「或」：这是为了照顾零向量。设${\vb u\ne\vb 0}$，${\vb v=\vb 0}$。这时$\vb u$不是$\vb v$的倍数，可是${\vb v=0\vb u}$。

### 坐标

在平面上取直角坐标系，把向量的起点放在原点，看终点落在哪一点。终点的两个坐标就把向量完全确定了。

::anchor{id="def-components"}
把向量$\vb v$的起点放在原点$O$时，终点的坐标$v_1$、$v_2$（空间里是$v_1$、$v_2$、$v_3$）叫作$\vb v$的:term[分量]{id="math.linear-algebra.component"}（component）。它写成一列$\vb v=\begin{pmatrix}v_1\\v_2\end{pmatrix}$，行文里为了省地方也写成$\vb v=(v_1,v_2)$，两种写法表示同一个向量。从原点指向点$P$的向量叫作$P$的:term[位置向量]{id="math.linear-algebra.position-vector"}（position vector），它的分量就是$P$的坐标。

读法：分量就是「沿横轴走多少、沿纵轴走多少」。让横轴朝东、纵轴朝北，单位取千米，开头的两段路就是$(3,0)$和$(0,4)$。

为什么这样定义：起点放在哪里都表示同一个向量。统一放在原点，向量和它的终点就一一对应，于是向量可以用数来算。分量写成一列，是为了以后和矩阵相乘时对得上（见[矩阵与矩阵乘法](lesson:math.linear-algebra.matrices)）。

边界情况：:term[零向量]{id="math.linear-algebra.zero-vector"}的分量全是 0。箭头的起点不在原点时，用终点坐标减起点坐标。从点$A(a_1,a_2)$到点$B(b_1,b_2)$的向量是

$$
\overrightarrow{AB}=(b_1-a_1,\ b_2-a_2).
$$

::anchor{id="thm-componentwise"}
**按分量运算**　设$\vb u=(u_1,u_2)$，$\vb v=(v_1,v_2)$，$c$是数，则$\vb u+\vb v=(u_1+v_1,\,u_2+v_2)$，$c\vb v=(cv_1,\,cv_2)$。空间里多一个分量，同样逐个分量相加、相乘。

读法：向量的加法和:term[数乘]{id="math.linear-algebra.scalar-multiplication"}，拆到每个分量上就是数的加法和乘法。开头的两段路加起来是${(3,0)+(0,4)=(3,4)}$，也就是向东 3 千米、向北 4 千米。

:::proof
**证明思路**：从原点先走$\vb u$，到点$(u_1,u_2)$。再走$\vb v$，两个坐标分别增加$v_1$和$v_2$。终点就是$(u_1+v_1,\,u_2+v_2)$。

数乘把箭头按同一比例拉长、缩短，或者再掉头。由相似三角形，两个分量都乘以$c$。
:::

有了分量，:term[平行]{id="math.linear-algebra.parallel"}也好判断。$(-2,-4)$是$(1,2)$的$-2$倍，两者平行。$(1,2)$和$(2,1)$不平行：要从前者得到后者，第一个分量得乘 2，第二个得乘$\frac12$，不是同一个数。

### 更多分量的向量

一家商店记下五种商品的库存，是五个数。来了一批货，每种商品各加各的。这也是逐个相加，只是画不出箭头。

::anchor{id="def-rn"}
由$n$个实数$v_1,\dots,v_n$排成的一列$\vb v=(v_1,\dots,v_n)$也叫作向量，$v_i$是它的第$i$个:term[分量]{id="math.linear-algebra.component"}。这样的向量的全体记作$\R^n$，其中的加法和:term[数乘]{id="math.linear-algebra.scalar-multiplication"}规定为按分量进行。

读法：$\R^n$里的一个向量就是一张有$n$个数、次序固定的单子。

为什么这样定义：${n\ge4}$时画不出箭头，可按分量相加、数乘照样有意义。取定坐标系以后，$\R^2$、$\R^3$就是平面和空间里的向量，$\R^1$就是数本身。

边界情况：分量个数不同的向量不能相加，$(1,2)+(1,2,3)$没有意义。

::anchor{id="thm-laws"}
**运算律**　对$\R^n$中的向量$\vb u$、$\vb v$、$\vb w$和数$c$、$d$：$\vb u+\vb v=\vb v+\vb u$，$(\vb u+\vb v)+\vb w=\vb u+(\vb v+\vb w)$，$\vb v+\vb 0=\vb v$，$\vb v+(-\vb v)=\vb 0$，$c(\vb u+\vb v)=c\vb u+c\vb v$，$(c+d)\vb v=c\vb v+d\vb v$，$(cd)\vb v=c(d\vb v)$，$1\vb v=\vb v$。

读法：向量的加法可以换次序、换括号，数乘可以照数的乘法那样去括号。所以化简只含加法和数乘的向量式子，和合并同类项的做法一样。

:::proof
**证明思路**：每一条都按分量写开，在每个分量上都是数的运算律。例如$c(\vb u+\vb v)$的第$i$个分量是${c(u_i+v_i)=cu_i+cv_i}$。这正是$c\vb u+c\vb v$的那个分量。
:::

以后在[抽象向量空间](lesson:math.linear-algebra.vector-spaces)里，这八条会成为:term[向量空间]{id="math.linear-algebra.vector-space"}（vector space）定义里的条件。

### 线性组合

假如只许沿$\vb u$、$\vb v$两个方向走，走多远都行，也可以倒着走。这样能走到哪些地方？一般地说，只用加法和:term[数乘]{id="math.linear-algebra.scalar-multiplication"}，能从几个给定的向量造出哪些向量？

::anchor{id="def-linear-combination"}
给定$\R^n$中的向量$\vb v_1,\dots,\vb v_k$和数$c_1,\dots,c_k$，向量$c_1\vb v_1+c_2\vb v_2+\dots+c_k\vb v_k$叫作$\vb v_1,\dots,\vb v_k$的:term[线性组合]{id="math.linear-algebra.linear-combination"}（linear combination），$c_1,\dots,c_k$叫作组合的系数（coefficient）。

读法：每个向量各取若干份，再加起来。份数可以是负数，也可以是分数。

为什么这样定义：加法和数乘是向量最基本的两种运算。只用这两种运算能得到的向量，不多不少，就是全部的线性组合。

判断一个向量是不是给定向量的线性组合，要解关于系数的方程（例 2）。这正是以后[线性方程组与高斯消元](lesson:math.linear-algebra.linear-systems)要讲的。

边界情况：一个非零向量$\vb v$的线性组合就是它的全部倍数，终点落在一条过原点的直线上。系数全取 0，得到$\vb 0$，所以$\vb 0$是任何一组向量的线性组合。

::anchor{id="def-standard-basis"}
$\R^n$中第$i$个:term[分量]{id="math.linear-algebra.component"}是$1$、其余分量是$0$的向量记作$\vb e_i$，$\vb e_1,\dots,\vb e_n$叫作:term[标准基向量]{id="math.linear-algebra.standard-basis-vector"}（standard basis vectors）。每个向量都能写成它们的线性组合$\vb v=v_1\vb e_1+\dots+v_n\vb e_n$，系数正是$\vb v$的分量。

读法：任何向量都可以拆成沿各条坐标轴分别走多少步。

为什么这样定义：$\R^3$里的三个标准基向量沿坐标轴的正方向，:term[长度]{id="math.linear-algebra.length"}都是 1。平面上也一样，开头的「东 3 北 4」就是$3\vb e_1+4\vb e_2$。

空间里的这三个向量，物理书常写作$\uv x$、$\uv y$、$\uv z$。也有书写作$\vb i$、$\vb j$、$\vb k$。「:term[基]{id="math.linear-algebra.basis"}（basis）」的一般含义，以后在[基与维数](lesson:math.linear-algebra.basis-dimension)里讲。

边界情况：系数是唯一的。${v_1\vb e_1+\dots+v_n\vb e_n}$的第$i$个分量就是$v_i$，所以两组不同的系数给出不同的向量。

## 几何图像

![两幅图。左：网格上从原点出发的两个向量 u = (3, 1) 和 v = (1, 2)，虚线把它们平移接成平行四边形，对角线是 u + v = (4, 3)。右：三支方向相同或相反的箭头：v，与 v 同向、长度加倍的 2v，与 v 反向的 −v](vector-operations.svg)

左图是平行四边形法则，${\vb u=(3,1)}$，${\vb v=(1,2)}$。虚线把两个向量平移，接成平行四边形。对角线是${\vb u+\vb v=(4,3)}$，正好是:term[分量]{id="math.linear-algebra.component"}相加。

右图是:term[数乘]{id="math.linear-algebra.scalar-multiplication"}。$2\vb v$与$\vb v$同向，:term[长度]{id="math.linear-algebra.length"}加倍。$-\vb v$与$\vb v$反向，长度不变。

:::anim{component="function-plot"}
range: { x: [-8, 8], y: [-4.8, 4.8] }
functions:
  - expr: "x/3"
    label: |
      $\vb u$方向的直线
  - expr: "2*x"
    label: |
      $\vb v$方向的直线
  - expr: "(a + 2*b) + (x - (3*a + b))/3"
    label: |
      过$a\vb u+b\vb v$、平行于$\vb u$
  - expr: "(a + 2*b) + 2*(x - (3*a + b))"
    label: |
      过$a\vb u+b\vb v$、平行于$\vb v$
points:
  - { x: "3*a", y: "a" }
  - { x: "b", y: "2*b" }
  - { x: "3*a + b", y: "a + 2*b" }
sliders:
  - name: a
    min: -1.5
    max: 1.5
    step: 0.5
    default: 1
    label: |
      系数$a$
  - name: b
    min: -1.5
    max: 1.5
    step: 0.5
    default: 0.5
    label: |
      系数$b$
:::

这是同样的$\vb u$、$\vb v$的:term[线性组合]{id="math.linear-algebra.linear-combination"}$a\vb u+b\vb v$。横轴、纵轴就是平面上的两个坐标，三个点依次是$a\vb u$、$b\vb v$和$a\vb u+b\vb v$。

前两个点落在$\vb u$、$\vb v$方向的直线上。过第三个点的两条直线，分别:term[平行]{id="math.linear-algebra.parallel"}于$\vb u$、$\vb v$。$a$、$b$都不为零时，四条直线围成平行四边形。

拖动$a$、$b$，第三个点在平面上移动。滑块只能取几个值，系数却可以取任何实数。$a$、$b$取遍所有实数时，它能到达平面上的任何一点（证明见第 6 题）。

## 例题

### 例 1　按分量计算

设${\vb u=(1,-2,3)}$，${\vb v=(2,0,-1)}$。求$2\vb u-3\vb v$，并把它写成:term[标准基向量]{id="math.linear-algebra.standard-basis-vector"}的:term[线性组合]{id="math.linear-algebra.linear-combination"}。

**为什么想到这么做**：$\R^3$里的加法和:term[数乘]{id="math.linear-algebra.scalar-multiplication"}都按:term[分量]{id="math.linear-algebra.component"}进行，所以先各自数乘，再逐个分量相减。写成标准基向量的线性组合时，系数就是分量。

**推导**：先算${2\vb u=(2,-4,6)}$，${3\vb v=(6,0,-3)}$。再逐个分量相减：

$$
\begin{aligned}
2\vb u-3\vb v&=\bigl(2-6,\ -4-0,\ 6-(-3)\bigr)\\
&=(-4,-4,9)\\
&=-4\vb e_1-4\vb e_2+9\vb e_3 .
\end{aligned}
$$

也就是说，沿三条坐标轴依次走$-4$、$-4$、9 步，到的是同一个终点。

### 例 2　写成线性组合

把${\vb w=(5,5)}$写成${\vb u=(1,2)}$与${\vb v=(3,1)}$的:term[线性组合]{id="math.linear-algebra.linear-combination"}。

**为什么想到这么做**：设${\vb w=c_1\vb u+c_2\vb v}$。两边的:term[分量]{id="math.linear-algebra.component"}分别相等，就得到关于$c_1$、$c_2$的两个方程。

**推导**：右边是${c_1(1,2)+c_2(3,1)=(c_1+3c_2,\ 2c_1+c_2)}$。它要等于$(5,5)$，所以

$$
\begin{cases}
c_1+3c_2=5,\\
2c_1+c_2=5.
\end{cases}
$$

由第二个方程，${c_2=5-2c_1}$。代入第一个，得${c_1+15-6c_1=5}$，所以${c_1=2}$，于是${c_2=1}$。

所以${\vb w=2\vb u+\vb v}$。验算：${(2,4)+(3,1)=(5,5)}$。

从原点出发，沿$\vb u$走两个箭头长，再沿$\vb v$走一个，就到了$(5,5)$。解方程的每一步都没有别的选择，所以系数只能是 2 和 1。

## 常见误区

- 「向量就是一个点。」点是位置，向量说的是走多远、朝哪边。「东 3 北 4」从哪里出发都是同一个向量，走到的点却各不相同。约定起点都放在原点以后，向量和终点就一一对应（第 7 题）。
- 「两个向量相加，:term[长度]{id="math.linear-algebra.length"}也相加。」$(3,0)$和$(0,4)$的和是$(3,4)$，长度是 5，不是 7。两个非零向量，只有方向相同时长度才相加。
- 「$(1,2)$和$(2,1)$是同一个向量。」:term[分量]{id="math.linear-algebra.component"}有顺序。前者是横走 1、纵走 2，后者是横走 2、纵走 1，方向不同。
- 「$\vb 0$和 0 是一回事。」$\vb 0$是分量全为零的向量，0 是数。写${0\vb v=\vb 0}$时，左边的 0 是数，右边是:term[零向量]{id="math.linear-algebra.zero-vector"}。
