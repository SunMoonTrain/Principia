---
id: math.linear-algebra.basis-dimension
title: |
  基与维数
goal: |
  会求子空间的一组基和它的维数，并把向量写成基下的坐标。
prerequisites: [math.linear-algebra.linear-independence]
minutes: 43
summary: |
  基是线性无关的生成组；同一子空间的基个数相同，就是维数。
status: reviewed
---

## 这一节要回答的问题

暗室里有四盏灯，发出四种颜色的光，随便哪四种都行，亮度可以随意调。把它们分成两拨，一拨照白幕的左半边，一拨照右半边。有的灯可以不开，但不能全关。

总有一种分法和一组亮度，使左右两半看上去颜色、明暗都一样。灯是随便挑的，凭什么总做得到？换成三盏灯，还一定做得到吗？

这背后是数个数的问题。[向量与线性运算](lesson:math.linear-algebra.vectors)里有:term[标准基向量]{id="math.linear-algebra.standard-basis-vector"}（standard basis vector）$\vb e_1,\dots,\vb e_n$。每个向量都能唯一地写成它们的组合，系数就是它的各个:term[分量]{id="math.linear-algebra.component"}（component）。

$\R^3$里一个过原点的平面也能这样吗？拿哪几个向量当「坐标轴」，平面上每个向量的坐标（coordinates）是什么？这样的向量要几个，是不是不论怎么选都一样多？

## 讲解

### 基与坐标

在$\R^2$里取$(1,0)$和$(1,1)$这两个向量。任给一个向量$(x,y)$，都有

$$
(x,y)=(x-y)(1,0)+y(1,1),
$$

而且写法只有这一种。所以它们和:term[标准基向量]{id="math.linear-algebra.standard-basis-vector"}一样，也能当「坐标轴」用。把这个本事说成一般的话，就是下面的定义。

::anchor{id="def-basis"}
设$V$是$\R^n$的:term[子空间]{id="math.linear-algebra.subspace"}（subspace）。如果$V$里的向量$\vb b_1,\dots,\vb b_k$:term[线性无关]{id="math.linear-algebra.linearly-independent"}（linearly independent），并且:term[生成]{id="math.linear-algebra.span"}（span）$V$，就说它们是$V$的一组:term[基]{id="math.linear-algebra.basis"}（basis）。$\vb e_1,\dots,\vb e_n$是$\R^n$的一组基，叫作标准基（standard basis）。

读法：基不多也不少。它们够用，组合得出$V$里的每个向量。它们又没有多余的，去掉哪一个都不够用了。

为什么这样定义，两条各管一件事：

- 生成$V$，保证$V$里每个向量都能写成它们的:term[线性组合]{id="math.linear-algebra.linear-combination"}（linear combination）。
- 线性无关，保证写法只有一种（[写法唯一](lesson:math.linear-algebra.linear-independence#thm-unique-coefficients)）。

合起来，$V$里的每个向量都恰好对应一组系数。这就像$\R^n$里的向量对应它的各个:term[分量]{id="math.linear-algebra.component"}。

边界情况：

- $\{\vb 0\}$约定以「一个向量也不取」为基。不能拿$\vb 0$自己当基，因为单独一个:term[零向量]{id="math.linear-algebra.zero-vector"}（zero vector）是:term[线性相关]{id="math.linear-algebra.linearly-dependent"}（linearly dependent）的。
- 别的子空间，基都不止一组。例如$(1,0)$、$(1,1)$是$\R^2$的一组基，标准基是另一组。

::anchor{id="def-coordinates"}
设$\mathcal B=(\vb b_1,\dots,\vb b_k)$是$V$的一组基，排好了顺序。$V$里每个向量$\vb v$都唯一地写成$\vb v=c_1\vb b_1+\dots+c_k\vb b_k$，数组$(c_1,\dots,c_k)$叫作$\vb v$在基$\mathcal B$下的:term[坐标向量]{id="math.linear-algebra.coordinate-vector"}（coordinate vector），记作$[\vb v]_{\mathcal B}$。

读法：坐标说的是，沿每个基向量各走几份，才能走到$\vb v$。

为什么这样定义：这是把$\R^n$里「沿坐标轴分解」推广到任何子空间、任何一组基。基的顺序也算在内，换了顺序，坐标也跟着换顺序。

边界情况：在标准基下，$\vb v$的坐标向量就是$\vb v$自己。

### 维数

::anchor{id="thm-exchange"}
**个数的上限**　若:term[子空间]{id="math.linear-algebra.subspace"}$V$由$k$个向量:term[生成]{id="math.linear-algebra.span"}，那么$V$里任何多于$k$个的向量都:term[线性相关]{id="math.linear-algebra.linearly-dependent"}。

读法：$k$个向量撑起来的地方，容不下多于$k$个:term[线性无关]{id="math.linear-algebra.linearly-independent"}的向量。

:::proof
**证明思路**：先看$V$由两个向量$\vb v_1$、$\vb v_2$生成的情形。在$V$里取三个向量$\vb w_1,\vb w_2,\vb w_3$，每一个都写成${\vb w_j=a_{1j}\vb v_1+a_{2j}\vb v_2}$。于是

$$
\begin{aligned}
x_1\vb w_1+x_2\vb w_2+x_3\vb w_3
&=(a_{11}x_1+a_{12}x_2+a_{13}x_3)\vb v_1\\
&\quad+(a_{21}x_1+a_{22}x_2+a_{23}x_3)\vb v_2 .
\end{aligned}
$$

让两个括号都等于$0$，就得到一个:term[齐次线性方程组]{id="math.linear-algebra.homogeneous-system"}（homogeneous linear system）。它有两个方程、三个未知数。

方程比未知数少，所以它有不全为零的解（[线性方程组与高斯消元](lesson:math.linear-algebra.linear-systems)第 6 题）。拿这个解当系数，左边等于$\vb 0$，三个$\vb w_j$线性相关。

一般情形照样做。设$V$由$\vb v_1,\dots,\vb v_k$生成。在$V$里取$\vb w_1,\dots,\vb w_m$，其中${m>k}$。这时

$$
\sum_{j=1}^mx_j\vb w_j=\sum_{i=1}^k\Bigl(\sum_{j=1}^ma_{ij}x_j\Bigr)\vb v_i .
$$

让每个括号都等于$0$，得到$k$个方程、$m$个未知数。方程仍比未知数少，也有不全为零的解。
:::

开头的四盏灯就是这样。色觉正常的人，眼睛里有三种管颜色的细胞，叫视锥细胞（cone cell）。一束光引起三种细胞的反应各有多强，记成$\R^3$里的一个向量。两束光的向量相同，看上去就一样。

几束光混在一起，向量相加。亮度调成$c$倍，向量也乘以$c$。这是理想化的规律，光不太暗、也不太亮时近似成立。

四盏灯的向量记作$\vb v_1,\dots,\vb v_4$。$\R^3$由$3$个向量生成，所以它们线性相关，有不全为零的系数使

$$
c_1\vb v_1+c_2\vb v_2+c_3\vb v_3+c_4\vb v_4=\vb 0 .
$$

把系数为负的项移到右边，两边就都没有负系数了。留在左边的灯照左半边，移到右边的灯照右半边，亮度照系数来调。系数为零的灯不开。这时左右两半看上去就一样。

两边都有灯开着。假如开着的灯全在一边，就是几束看得见的光混在一起，却等于没有光，这不可能。

三盏灯就不一定做得到，因为$\R^3$里三个向量可以线性无关。屏幕用的红、绿、蓝三种光就是这样：哪一种都不能用另外两种混出来。

::anchor{id="def-dimension"}
子空间$V$的任何两组:term[基]{id="math.linear-algebra.basis"}含有同样多的向量；这个个数叫作$V$的:term[维数]{id="math.linear-algebra.dimension"}（dimension），记作$\dim V$。

个数为什么一样：设$\mathcal B$、$\mathcal C$是$V$的两组基。$\mathcal C$线性无关，而$\mathcal B$生成$V$。由「个数的上限」，$\mathcal C$的个数不超过$\mathcal B$的。两组基对调，再说一遍，就知道两者相等。

读法：维数说的是这个子空间有几个「独立的方向」。

- $\R^n$是$n$维的，因为标准基有$n$个向量。
- 过原点的直线是$1$维的，过原点的平面是$2$维的。
- 边界情况：${\dim\{\vb 0\}=0}$。

::anchor{id="thm-basis-exists"}
**基总是存在**　$\R^n$的每个子空间$V$都有一组基，并且$\dim V\le n$。

读法：每个子空间都找得到自己的「坐标轴」，根数不会比外面的空间多。

:::proof
**证明思路**：${V=\{\vb 0\}}$时，基就是一个向量也不取。否则从$V$里一个不是:term[零向量]{id="math.linear-algebra.zero-vector"}的向量开始，一个一个往里加：

- 当前这组向量还生成不了$V$，就从$V$里再取一个向量加进去，它不在已生成的子空间里。
- 由[线性无关](lesson:math.linear-algebra.linear-independence)第 5 题，加进去以后仍线性无关。

$\R^n$里多于$n$个向量一定线性相关，所以至多加到$n$个就停。停下时，这组向量生成$V$，又线性无关，是一组基。
:::

::anchor{id="thm-basis-criteria"}
**个数对了，只需查一条**　设$\dim V=k$。$V$里的$k$个向量只要线性无关，就是$V$的一组基；只要生成$V$，也是$V$的一组基。

读法：知道了维数，要检查的就少一半。个数等于维数时，「线性无关」和「生成」只要有一条成立，另一条自动成立。

:::proof
**证明思路**：先设$V$里$k$个向量线性无关。假如它们生成不了$V$，就再加一个不在已生成的子空间里的向量。这样得到$V$里$k+1$个线性无关的向量。可$V$的一组基只有$k$个向量，它们生成$V$，这和「个数的上限」矛盾。

再设$k$个向量生成$V$。假如它们线性相关，${k\ge2}$时其中有一个多余，去掉它，剩下的$k-1$个仍生成$V$。可$V$的一组基有$k$个线性无关的向量，又和「个数的上限」矛盾。${k=1}$时，线性相关的只有零向量，它生成不了$1$维的$V$。
:::

### 求一组基

::anchor{id="thm-pivot-basis"}
**挑出一组:term[基]{id="math.linear-algebra.basis"}的办法**　以$\vb v_1,\dots,\vb v_k$为各列化成:term[行阶梯形]{id="math.linear-algebra.row-echelon-form"}（row echelon form），有:term[主元]{id="math.linear-algebra.pivot"}（pivot）的那些列对应的原来的向量，是$\Span\{\vb v_1,\dots,\vb v_k\}$的一组基。

读法：从左到右看，有主元的向量留下，没有主元的去掉。

:::proof
**证明思路**：先看没有主元的列。由[按列消元判断](lesson:math.linear-algebra.linear-independence#thm-independence-pivots)，这一列的向量能用它前面主元列的向量表示。所以去掉这些向量，:term[生成]{id="math.linear-algebra.span"}的:term[子空间]{id="math.linear-algebra.subspace"}不变。

再看留下的这些。只对它们消元，做同样的行变换，每一列都有主元。所以它们:term[线性无关]{id="math.linear-algebra.linearly-independent"}。
:::

要取原来的向量，不是行阶梯形里的那些列。行变换改变了各列，却不改变各列之间的线性关系（linear relation）。所以只能靠行阶梯形认出留下哪几个，不能拿它的列来用。

边界情况：各个$\vb v_i$都是:term[零向量]{id="math.linear-algebra.zero-vector"}时，一个主元也没有，基就是一个向量也不取。

::anchor{id="thm-solution-basis"}
**齐次解的基**　:term[齐次线性方程组]{id="math.linear-algebra.homogeneous-system"}的:term[通解]{id="math.linear-algebra.general-solution"}（general solution）$t_1\vb v_1+\dots+t_k\vb v_k$里的$\vb v_1,\dots,\vb v_k$，是它的:term[解集]{id="math.linear-algebra.solution-set"}（solution set）的一组基；解集的:term[维数]{id="math.linear-algebra.dimension"}等于:term[自由变量]{id="math.linear-algebra.free-variable"}（free variable）的个数。

读法：有几个自由变量，解集就有几个独立的方向。

:::proof
**证明思路**：由[解集的结构](lesson:math.linear-algebra.solution-sets#thm-homogeneous-combinations)，齐次方程组的全部解正是这些向量的:term[线性组合]{id="math.linear-algebra.linear-combination"}。所以它们生成解集。

每个$\vb v_i$在自己的自由变量的位置上是$1$，在别的自由变量的位置上是$0$。所以组合等于$\vb 0$时，每个系数都只能是$0$，它们线性无关。
:::

边界情况：没有自由变量时，只有零解，解集是$\{\vb 0\}$，维数是$0$。

## 几何图像

![两幅平面网格图。左：普通的方格网，从原点 O 出发有两个短箭头 e₁、e₂ 和一个长箭头 v，虚线从 e₁ 的终点竖直向上到 v 的终点，下面写着标准基：v = e₁ + 5e₂，坐标 (1, 5)。右：斜着的网格，网格线分别平行于两个短箭头 b₁、b₂，同一个 v 从原点出发，虚线沿 b₁ 的方向走两格、再沿 b₂ 的方向走三格到 v 的终点，下面写着基 b₁、b₂：v = 2b₁ + 3b₂，坐标 (2, 3)](basis-grid.svg)

左图：在:term[标准基]{id="math.linear-algebra.basis"}下，${\vb v=(1,5)}$的坐标就是$(1,5)$。

右图：换成基${\vb b_1=(2,1)}$、${\vb b_2=(-1,1)}$，网格线改成沿这两个向量的方向。这时${\vb v=2\vb b_1+3\vb b_2}$，:term[坐标向量]{id="math.linear-algebra.coordinate-vector"}变成$(2,3)$。

向量没变，变的是用来量它的那把「尺子」。两种坐标之间怎样换算，在[坐标与基变换](lesson:math.linear-algebra.change-of-basis)里讲。

## 例题

### 例 1　平面的基与坐标

求$\R^3$里的平面${V=\{(x,y,z):x+y-2z=0\}}$的一组:term[基]{id="math.linear-algebra.basis"}和:term[维数]{id="math.linear-algebra.dimension"}，并求${\vb v=(3,1,2)}$在这组基下的坐标。

**为什么想到这么做**：$V$是齐次方程的:term[解集]{id="math.linear-algebra.solution-set"}，:term[通解]{id="math.linear-algebra.general-solution"}里的向量就是一组基。坐标就是把$\vb v$写成基向量的组合时的系数。

**推导**：$y$、$z$是:term[自由变量]{id="math.linear-algebra.free-variable"}。令${y=s}$、${z=t}$，得${x=-s+2t}$。通解是

$$
(x,y,z)=s(-1,1,0)+t(2,0,1).
$$

所以${\vb b_1=(-1,1,0)}$、${\vb b_2=(2,0,1)}$是一组基，${\dim V=2}$。

再求坐标。${3+1-4=0}$，$\vb v$在$V$里。设

$$
(3,1,2)=c_1\vb b_1+c_2\vb b_2=(-c_1+2c_2,\ c_1,\ c_2).
$$

比较后两个:term[分量]{id="math.linear-algebra.component"}，得${c_1=1}$、${c_2=2}$。第一个分量${-1+4=3}$也对上。所以${[\vb v]_{\mathcal B}=(1,2)}$。

这就回答了开头关于平面的问题。平面上的向量有三个分量，只要两个数就定得下来。拿来当「坐标轴」的两个向量可以换，个数总是两个。

### 例 2　从生成组里挑出一组基

求下面四个向量:term[生成]{id="math.linear-algebra.span"}的:term[子空间]{id="math.linear-algebra.subspace"}的一组:term[基]{id="math.linear-algebra.basis"}和:term[维数]{id="math.linear-algebra.dimension"}：

$$
(1,2,1),\quad(2,4,2),\quad(1,0,1),\quad(3,4,3).
$$

**为什么想到这么做**：以四个向量为各列化成:term[行阶梯形]{id="math.linear-algebra.row-echelon-form"}。有:term[主元]{id="math.linear-algebra.pivot"}的列对应的原来的向量，就是一组基。

**推导**：做$R_2-2R_1$和$R_3-R_1$：

$$
\begin{pmatrix}1&2&1&3\\2&4&0&4\\1&2&1&3\end{pmatrix}\to\begin{pmatrix}1&2&1&3\\0&0&-2&-2\\0&0&0&0\end{pmatrix}.
$$

主元在第一、三列。所以$(1,2,1)$、$(1,0,1)$是一组基，维数是$2$。验算去掉的两个：

$$
\begin{aligned}
(2,4,2)&=2(1,2,1),\\
(3,4,3)&=2(1,2,1)+(1,0,1).
\end{aligned}
$$

四个向量看着不少，独立的方向其实只有两个。它们生成的是$\R^3$里过原点的一个平面。

## 常见误区

- 「一个:term[子空间]{id="math.linear-algebra.subspace"}只有一组:term[基]{id="math.linear-algebra.basis"}。」只有$\{\vb 0\}$是这样。别的子空间，基都有无穷多组：光把一个基向量乘上各个不为零的数，就得到无穷多组。不变的是基里向量的个数。
- 「$\R^3$里过原点的平面是$2$维的，所以它就是$\R^2$。」平面上的向量仍有三个:term[分量]{id="math.linear-algebra.component"}，它是$\R^3$的子空间，不是$\R^2$。两者有什么联系，见第 7 题。
- 「:term[维数]{id="math.linear-algebra.dimension"}就是向量分量的个数。」例 1 的平面里，每个向量有三个分量，维数却是$2$。
- 「用:term[主元]{id="math.linear-algebra.pivot"}列找基，取:term[行阶梯形]{id="math.linear-algebra.row-echelon-form"}里的那几列。」行变换改变了列本身，要取原来的向量。例 2 里，行阶梯形的第一列是$(1,0,0)$，它不在原来那四个向量:term[生成]{id="math.linear-algebra.span"}的子空间里。
- 「坐标和基的顺序无关。」基写成$(\vb b_1,\vb b_2)$，还是写成$(\vb b_2,\vb b_1)$，两个坐标的先后正好相反。
