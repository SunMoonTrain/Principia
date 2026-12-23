---
id: math.differential-geometry.tensor-fields
title: |
  张量场与指标记号
goal: |
  会用指标记号写出张量的分量，并推出它们在坐标变换下怎样变换（爱因斯坦求和约定）。
prerequisites: [math.differential-geometry.cotangent-spaces, math.linear-algebra.tensor-product, math.differential-geometry.first-fundamental-form]
minutes: 120
summary: |
  张量吃进切向量和余切向量，换坐标时每个指标各换一次。
status: reviewed
---

## 这一节要回答的问题

19 世纪，法国人蒂索（Nicolas Auguste Tissot）想看清一张世界地图把地面拉歪了多少。办法是在地面各处取同样大小的小圆，看它们画到图上成了什么。

图上是一片椭圆，有的胖，有的扁，有的歪向一边。描述一个椭圆要三个数。换一种投影，同一个地方的三个数一般就全变了。

地面上的小圆一点没变。这三个数说的到底是地图，还是地面？

## 讲解

### 椭圆的三个数

把地球近似看成球面，取它的半径为长度单位。用纬度$\lambda$、经度$\varphi$作坐标，都以弧度计，两极除外。球面的:term[第一基本形式]{id="math.differential-geometry.first-fundamental-form"}（first fundamental form）是${\dd\lambda^2+\cos^2\lambda\,\dd\varphi^2}$。

[以前定义的](lesson:math.differential-geometry.first-fundamental-form#def-first-fundamental-form)$\mathrm I(w)$，是:term[切向量]{id="math.differential-geometry.tangent-vector"}（tangent vector）$w$的长度的平方。这一节用两个入口的写法：在一点处，它吃进两个切向量，报出点积（dot product），记作$\mathrm I(v,w)$。两个都喂$w$，就回到$\mathrm I(w)$。

固定一个，$\mathrm I(v,w)$对另一个是线性的。所以它是切平面（tangent plane）上的双线性函数（bilinear form）。

取一张:term[坐标卡]{id="math.differential-geometry.chart"}（coordinate chart），:term[坐标基]{id="math.differential-geometry.coordinate-basis"}（coordinate basis）记作$\partial_1$、$\partial_2$。令${g_{ij}=\mathrm I(\partial_i,\partial_j)}$。两个向量换个次序，点积不变，所以${g_{12}=g_{21}}$。

独立的数有三个，就是以前的$E$、$F$、$G$：

$$
g_{11}=E,\qquad g_{12}=g_{21}=F,\qquad g_{22}=G .
$$

把两个坐标直接当作图上的横竖距离，画成一张地图。地面上从这一点走很短的一段$\varepsilon$，走到的点围成一个小圆。画到图上，位移$(v^1,v^2)$近似满足

$$
g_{11}(v^1)^2+2g_{12}\,v^1v^2+g_{22}(v^2)^2=\varepsilon^2 .
$$

这是一个椭圆。$\varepsilon$越小，近似得越准。

::anchor{id="def-tissot"}
在地图上一点处，按这一点的$g_{ij}$画出的椭圆${\sum_{i,j}g_{ij}v^iv^j=\varepsilon^2}$，叫作蒂索指线（Tissot's indicatrix），$\varepsilon$是选定的正数。

真的小圆在世界地图上小得看不见，所以画的时候统一放大。放大以后，它只表示这一点处的变形。

换一种投影，就是换一张坐标卡。$g_{ij}$怎样变，[第一基本形式](lesson:math.differential-geometry.first-fundamental-form)第 5 题证过，是${\hat M=J^{\mathsf T}MJ}$。这里$M$是$g_{ij}$排成的矩阵，$J$是换算的雅可比矩阵（Jacobian matrix）。

所以开头的三个数，既和地图有关，也和地面有关。不变的是$\mathrm I$：给两个切向量，它报一个数。三个数是它在一张卡里的分量，换卡时按一条定死的规则跟着变。

下面讲一般的情形：吃进几个切向量、几个:term[余切向量]{id="math.differential-geometry.cotangent-vector"}（cotangent vector），都行。先要一套省事的写法。

### 求和约定

吃得越多，求和号就越多。看以前的式子：

$$
v=\sum_iv^i\partial_i,\qquad \omega(v)=\sum_i\omega_iv^i,\qquad \bar v^a=\sum_i\pdv{\bar x^a}{x^i}v^i .
$$

求和的编号都是一上一下，恰好各出现一次。所以求和号可以省掉。

::anchor{id="def-summation"}
设空间是$n$维的。约定：在同一项（几个因子的乘积）里，同一个指标在上面恰好出现一次，在下面也恰好出现一次，就表示对它从$1$到$n$求和，求和号省去不写。这叫作:term[爱因斯坦求和约定]{id="math.differential-geometry.summation-convention"}（Einstein summation convention）。写在偏导数（partial derivative）分母里的上标，算在下面。

被求和的指标叫哑指标（dummy index）。换一个这一项里没用过的字母，意思不变：${\omega_iv^i=\omega_kv^k}$。没有配对的指标叫自由指标（free index），取$1$到$n$的每个值，各得一个式子。

读法：看到一上一下的同一个字母，就全部加起来。例如二维时，$g_{ij}v^iw^j$是四项之和：

$$
g_{ij}v^iw^j=g_{11}v^1w^1+g_{12}v^1w^2+g_{21}v^2w^1+g_{22}v^2w^2 .
$$

写式子时守三条：

- 同一项里，一个字母至多出现两次。出现两次时，必须一上一下。
- 等号两边、相加的各项，自由指标要一样，上下的位置也一样。
- 两个各自求过和的式子相乘，哑指标要换成不同的字母。

三个合法的例子：

- $g_{ij}v^iw^j$：两个字母各配成一对，没有自由指标，是一个数。
- ${\bar v^a=\pdv{\bar x^a}{x^i}v^i}$：$i$是哑指标。两边都剩一个在上的$a$，一共$n$个式子。
- ${u_i=g_{ij}v^j+\omega_i}$：$j$只在一项里求和。每一项都剩一个在下的$i$。

三个不合法的例子：

- $v^iw^i$：两个都在上面。真要加，就把求和号写出来。
- $g_{ij}v^iw^i$：$i$出现了三次，看不出谁和谁配。
- ${u_i=g_{jk}v^k}$：左边剩$i$，右边剩$j$，对不上。

边界情况：泛指矩阵$A^i{}_j$的单独一个对角元时，写$A^i{}_i$要注明「不求和」。上标是编号不是乘方，平方要加括号，写$(v^1)^2$。

[狭义相对论的求和约定](lesson:physics.special-relativity.four-vectors#def-summation-convention)是同一条，字母的用法不同。那里坐标从$0$编到$3$，希腊字母管全部四个，拉丁字母只管三个空间坐标。这里的拉丁字母管全部坐标，从$1$到$n$。

从这里起都用这个约定，不再写求和号。

### 张量和它的分量

:term[第一基本形式]{id="math.differential-geometry.first-fundamental-form"}吃两个:term[切向量]{id="math.differential-geometry.tangent-vector"}，1 形式在每一点吃一个。切向量自己也能看成吃东西的：把$v$看成规则${\omega\mapsto\omega(v)}$，它吃一个:term[余切向量]{id="math.differential-geometry.cotangent-vector"}。

:term[余切空间]{id="math.differential-geometry.cotangent-space"}（cotangent space）是有限维的。由[对偶空间与对偶基](lesson:math.linear-algebra.dual-space)第 8 题，它上面的每个线性函数，都这样来自恰好一个切向量。把这几种放进同一个定义。

::anchor{id="def-tensor"}
设$M$是$n$维:term[光滑流形]{id="math.differential-geometry.smooth-manifold"}（smooth manifold），$p\in M$，$r$、$s$是非负整数。函数$T$吃进$p$处的$r$个余切向量和$s$个切向量，报出一个实数。如果固定其余的，它对每一个都是线性的，$T$就叫作$p$处的$(r,s)$型:term[张量]{id="math.differential-geometry.tensor"}（tensor）；${r=s=0}$时，就是一个实数。取含$p$的一张:term[坐标卡]{id="math.differential-geometry.chart"}，坐标是$x^1,\dots,x^n$，$n^{r+s}$个数${T^{i_1\cdots i_r}{}_{j_1\cdots j_s}=T(\dd x^{i_1},\dots,\dd x^{i_r},\partial_{j_1},\dots,\partial_{j_s})}$叫作$T$在这张卡里的分量。

读法：$T$是一台有${r+s}$个入口的机器。把:term[坐标基]{id="math.differential-geometry.coordinate-basis"}和它的对偶基（dual basis）逐个喂进去，报出的数就是分量。

先定下指标的次序：

- 没有特别说明时，余切向量的入口排在前面，切向量的排在后面。
- 指标从左到右，和入口一一对应。吃余切向量的入口，指标写在上面。吃切向量的入口，指标写在下面。
- 一个位置上写了上标，它的正下方就空着。

例如$(1,2)$型的分量是

$$
T^i{}_{jk}=T(\dd x^i,\partial_j,\partial_k).
$$

$T^i{}_{jk}$和$T^i{}_{kj}$是把同样两个向量按不同的次序喂进去，一般不相等。以后[黎曼曲率张量](lesson:math.differential-geometry.riemann-curvature)写成$R^i{}_{jkl}$，四个位置不能随便调换，全靠次序认。

$T_j{}^i$就表示第一个入口吃切向量，第二个吃余切向量。两种次序是同一组数时，才对齐了写，如下面的$\delta^i_j$。

最常见的几种：

| 型 | 是什么 | 分量 |
| --- | --- | --- |
| $(0,0)$ | 实数 | 一个数，没有指标 |
| $(1,0)$ | 切向量 | ${v^i=\dd x^i(v)}$ |
| $(0,1)$ | 余切向量 | ${\omega_i=\omega(\partial_i)}$ |
| $(0,2)$ | 如第一基本形式 | $g_{ij}$ |
| $(1,1)$ | 如:term[切空间]{id="math.differential-geometry.tangent-space"}（tangent space）上的线性算子（linear operator） | $A^i{}_j$ |

最后一行要解释。设$A$是切空间上的线性算子。令${T(\omega,v)=\omega(Av)}$，它对两个入口都是线性的。分量就是$A$的矩阵，上标管行，下标管列。

反过来，设$T$是$(1,1)$型张量，固定$v$。这时${\omega\mapsto T(\omega,v)}$是余切空间上的线性函数，来自恰好一个切向量。把它记作$Av$，$A$就是线性算子。

::anchor{id="def-vector-valued-tensor"}
设$p$是光滑流形的一点，规则$A$吃进$p$处的$s$个切向量，得到$p$处的一个切向量，对每一个都是线性的。令${T(\omega,v_1,\dots,v_s)=\omega\bigl(A(v_1,\dots,v_s)\bigr)}$，得到一个$(1,s)$型张量，每个$(1,s)$型张量都恰好这样来自一个$A$。以后把$A$和$T$看成同一个东西。

道理和线性算子一样。固定这些切向量，剩下的线性函数来自恰好一个切向量。

反例：把切向量送到它的长度，这条规则不是张量。$v$和$-v$长度相同，它不是线性的。长度的平方$\mathrm I(v)$也不是，$v$加倍，它变成$4$倍。是张量的，是有两个入口的$\mathrm I(v,w)$。

::anchor{id="thm-tensor-components"}
**定理（分量定出张量）**　设$p$是$n$维光滑流形的一点，取定含$p$的一张坐标卡。$(r,s)$型张量$T$报的数，等于它的分量依次和喂进去的各个余切向量、切向量的分量配对求和，例如$(1,2)$型是${T(\omega,v,w)=T^i{}_{jk}\,\omega_iv^jw^k}$。反过来，任意给$n^{r+s}$个数，恰有一个$p$处的$(r,s)$型张量，在这张卡里以它们为分量。

读法：在一张卡里，张量就是一张数表。指标有几个，数表就有几维。

:::proof
**证明**：写${(1,2)}$型的，一般的情形只是多几个字母。把喂进去的三样都用基写出来，对每个入口用线性，

$$
T(\omega_i\,\dd x^i,\,v^j\partial_j,\,w^k\partial_k)=\omega_iv^jw^k\,T(\dd x^i,\partial_j,\partial_k)=T^i{}_{jk}\,\omega_iv^jw^k .
$$

所以分量定了，$T$就定了。反过来，任意给一组数$T^i{}_{jk}$，就用右边的式子规定$T$。它对三个入口都是线性的。喂进坐标基和对偶基，得到的正是给定的数。
:::

第一基本形式是球面上每一点各有一个。各点合起来，要求和 1 形式一样：分量光滑。

::anchor{id="def-tensor-field"}
设$M$是$n$维光滑流形。给每一点${p\in M}$配一个$p$处的$(r,s)$型张量$T_p$。如果在$M$的每张坐标卡里，每个分量$T^{i_1\cdots i_r}{}_{j_1\cdots j_s}$都是$p$的光滑函数（smooth function），就说$T$是$M$上的$(r,s)$型:term[张量场]{id="math.differential-geometry.tensor-field"}（tensor field）。

$(0,0)$型张量场就是光滑函数。$(0,1)$型就是:term[1 形式]{id="math.differential-geometry.one-form"}（one-form）。$(1,0)$型给每一点配一个切向量，分量光滑，叫作:term[向量场]{id="math.differential-geometry.vector-field"}（vector field）。不会弄混时，张量场也简称张量。

为什么要求光滑：以后要对分量求导。查一族盖住$M$的坐标卡就够，理由和 1 形式的一样。边界情况：分量全是零的，也是张量场，叫作零张量。

### 和张量积的张量是一回事

[张量积](lesson:math.linear-algebra.tensor-product#def-tensor-product)（tensor product）那一节，张量是$V\otimes W$的元素，不是函数。两种说法要对一对。这里只管有限维的向量空间（vector space）。

先看只吃向量的。那一节的[定理](lesson:math.linear-algebra.tensor-product#thm-universal)说，$V\times W$上的双线性函数，和$V\otimes W$上的线性函数一一对应。所以$p$处的$(0,2)$型:term[张量]{id="math.differential-geometry.tensor"}，就是${T_pM\otimes T_pM}$上的线性函数。

再看$V\otimes W$的元素本身。由两个向量$v$、$w$，造一个吃余向量（covector）的函数：

$$
(f,g)\mapsto f(v)\,g(w),\qquad f\in V^*,\ g\in W^* .
$$

它对$v$、对$w$都是线性的。由同一条定理，它扩充成一个线性映射$\Phi$，从$V\otimes W$到${V^*\times W^*}$上的双线性函数。

取两边的基，$\Phi$把$b_i\otimes c_j$送到一个双线性函数。把对偶基成对地喂给它，只有编号是$(i,j)$的一对报$1$，别的都报$0$。照上面分量定出张量的道理，这些函数正好是一组基。

$\Phi$把基送到基，所以是同构（isomorphism）。造它时没有选基，这个对应也就和基无关。取${V=W=T_pM}$，它说${T_pM\otimes T_pM}$的元素就是$(2,0)$型张量。

第二个因子换成:term[余切空间]{id="math.differential-geometry.cotangent-space"}，得到的就是$(1,1)$型张量，因为它的对偶空间（dual space）又和$T_pM$看成一样。因子更多时照样做。

::anchor{id="def-tensor-field-product"}
设$S$、$T$是同一点处的两个张量，分别是$(r,s)$型、$(r',s')$型。先喂$S$的入口，再喂$T$的入口，把报出的两个数相乘。这样得到的$(r+r',s+s')$型张量叫作$S$和$T$的张量积，记作$S\otimes T$，它的分量是两边分量的乘积。

例如${(v\otimes\omega)^i{}_j=v^i\omega_j}$。两种入口交错时，指标也照着交错，如${(A\otimes v)^i{}_j{}^k=A^i{}_jv^k}$。用张量积可以把张量连同基一起写出来：

$$
T=T^i{}_j\,\partial_i\otimes\dd x^j,\qquad g=g_{ij}\,\dd x^i\otimes\dd x^j .
$$

:term[第一基本形式]{id="math.differential-geometry.first-fundamental-form"}以前写成${E\,\dd u^2+2F\,\dd u\,\dd v+G\,\dd v^2}$，是给两个入口喂同一个向量时的样子。这时$\dd u\otimes\dd v$和$\dd v\otimes\dd u$报的数相同，合成了$2F\,\dd u\,\dd v$。两个张量并不相等：喂$(\partial_1,\partial_2)$，前一个报$1$，后一个报$0$。

### 换坐标：每个指标各换一次

::anchor{id="thm-tensor-change"}
**定理（:term[张量]{id="math.differential-geometry.tensor"}的换法）**　设$M$是$n$维:term[光滑流形]{id="math.differential-geometry.smooth-manifold"}，$x^1,\dots,x^n$和$\bar x^1,\dots,\bar x^n$是含$p$的两张:term[坐标卡]{id="math.differential-geometry.chart"}的坐标，下面的偏导数都在$p$处取值。$p$处的$(r,s)$型张量在两张卡里的分量满足${\bar T^{a_1\cdots a_r}{}_{b_1\cdots b_s}=\pdv{\bar x^{a_1}}{x^{i_1}}\cdots\pdv{\bar x^{a_r}}{x^{i_r}}\,\pdv{x^{j_1}}{\bar x^{b_1}}\cdots\pdv{x^{j_s}}{\bar x^{b_s}}\,T^{i_1\cdots i_r}{}_{j_1\cdots j_s}}$。

读法：一个上标乘一个$\pdv{\bar x}{x}$，一个下标乘一个$\pdv{x}{\bar x}$，有几个指标就乘几次。不用死记哪个在上。求和要一上一下，自由指标两边要对上，照这个凑就不会错。

:::proof
**证明思路**：新分量是把新卡的两组基喂进去得到的数。把$\pdv{}{\bar x^b}$记作$\bar\partial_b$。由[余切向量的换法](lesson:math.differential-geometry.cotangent-spaces#thm-covector-change)的 (1) 和[切向量分量的换法](lesson:math.differential-geometry.tangent-spaces#thm-tangent-change)的 (1)，

$$
\dd\bar x^a=\pdv{\bar x^a}{x^i}\,\dd x^i,\qquad \bar\partial_b=\pdv{x^j}{\bar x^b}\,\partial_j .
$$

代进$T$，对每个入口用线性，系数就都提到外面。完整的见第 5 题。
:::

几个小的型列成表。$J$的元素是$\pdv{x^i}{\bar x^a}$，$i$管行。$Q$的元素是$\pdv{\bar x^a}{x^i}$，$a$管行。两个矩阵互为逆。

| 型 | 换法 | 写成矩阵 |
| --- | --- | --- |
| $(1,0)$ | ${\bar v^a=\pdv{\bar x^a}{x^i}v^i}$ | $Qv$ |
| $(0,1)$ | ${\bar\omega_b=\pdv{x^j}{\bar x^b}\omega_j}$ | $J^{\mathsf T}\omega$ |
| $(0,2)$ | ${\bar g_{ab}=\pdv{x^i}{\bar x^a}\pdv{x^j}{\bar x^b}g_{ij}}$ | $J^{\mathsf T}gJ$ |
| $(2,0)$ | ${\bar T^{ab}=\pdv{\bar x^a}{x^i}\pdv{\bar x^b}{x^j}T^{ij}}$ | $QTQ^{\mathsf T}$ |
| $(1,1)$ | ${\bar A^a{}_b=\pdv{\bar x^a}{x^i}\pdv{x^j}{\bar x^b}A^i{}_j}$ | $QAQ^{-1}$ |

前两行是:term[切向量]{id="math.differential-geometry.tangent-vector"}和:term[余切向量]{id="math.differential-geometry.cotangent-vector"}的分量，写成一列。第三行就是${\hat M=J^{\mathsf T}MJ}$。后两行见[张量积的换基公式](lesson:math.linear-algebra.tensor-product#thm-tensor-change)。

算一个。平面的直角坐标里，点积的分量是${g_{11}=g_{22}=1}$，${g_{12}=0}$。换到极坐标（polar coordinates）${x=\rho\cos\psi}$，${y=\rho\sin\psi}$，这里${\rho>0}$。

$$
\begin{aligned}
\bar g_{\rho\rho}&=\Bigl(\pdv x\rho\Bigr)^2+\Bigl(\pdv y\rho\Bigr)^2=\cos^2\psi+\sin^2\psi=1,\\
\bar g_{\rho\psi}&=\pdv x\rho\pdv x\psi+\pdv y\rho\pdv y\psi=-\rho\cos\psi\sin\psi+\rho\sin\psi\cos\psi=0,\\
\bar g_{\psi\psi}&=\Bigl(\pdv x\psi\Bigr)^2+\Bigl(\pdv y\psi\Bigr)^2=\rho^2 .
\end{aligned}
$$

所以在极坐标里，长度的平方是${\dd\rho^2+\rho^2\,\dd\psi^2}$，和以前说的一样。

反过来，手里只有一族数，怎样知道它们是张量？

::anchor{id="thm-tensor-by-components"}
**定理（由分量造张量）**　设$M$是$n$维光滑流形，取一族盖住$M$的坐标卡。给其中每一张卡配$n^{r+s}$个函数，都是这张卡的定义域上的光滑函数。若这族里任意两张卡配的函数，在两个定义域相交处的每一点，都合乎张量的换法，则$M$上恰有一个$(r,s)$型:term[张量场]{id="math.differential-geometry.tensor-field"}，在这族里每张卡中的分量就是配给它的函数。

读法：各卡报各卡的数，只要两两对得上，说的就是同一个东西。

:::proof
**证明思路**：在点$p$，任取这族里含$p$的一张卡，用配给它的数定出一个张量$T_p$。由张量的换法，$T_p$在另一张卡里的分量，正是配给那张卡的数。所以不论从哪张卡开始，得到同一个$T_p$。

在不属于这族的卡里，分量由换法算出。系数都光滑，所以分量也光滑。完整的见第 5 题。
:::

许多物理书直接拿它当定义：张量是按这条规则变的一族数。数学书说张量是多重线性（multilinear）的函数。由这两条定理，两种定义是一回事。

反例：在平面的每张卡里，都把$(0,2)$型的分量配成单位矩阵的四个数。取${\bar x^i=2x^i}$，照换法，新卡里对角线上应当是$\frac14$。所以它不是张量。[张量积](lesson:math.linear-algebra.tensor-product)第 7 题是同一类例子。

同样的四个数当作$(1,1)$型却可以。用$\delta^i_j$记单位矩阵的元素。由链式法则（chain rule），

$$
\pdv{\bar x^a}{x^i}\pdv{x^j}{\bar x^b}\,\delta^i_j=\pdv{\bar x^a}{x^i}\pdv{x^i}{\bar x^b}=\pdv{\bar x^a}{\bar x^b}=\delta^a_b .
$$

它在每张卡里都是同一组数，是:term[切空间]{id="math.differential-geometry.tangent-space"}的恒等映射（identity map）。

::anchor{id="thm-tensor-equation"}
**定理（张量等式和坐标无关）**　设$S$、$T$是$p$处的两个同型的张量。若在含$p$的某一张坐标卡里，它们对应的分量全都相等，则在含$p$的每一张坐标卡里，对应的分量都相等。特别地，若一个张量在某一张卡里分量全是零，则在每一张卡里全是零。

理由：一张卡里的分量定出张量，所以${S=T}$。

所以要证一个张量等式，挑最省事的卡来算就行。

### 求偏导数，就不是张量了

:term[向量场]{id="math.differential-geometry.vector-field"}$v$的分量$v^i$是函数，可以求偏导数。$n^2$个数$\partial_jv^i$带着一个上标、一个下标，看样子像$(1,1)$型。它是不是？

一个转盘匀速转动，每秒转$1$弧度。盘面上各点的速度合起来，是平面的一个向量场。在直角坐标里它是$(-y,x)$，四个偏导数里有两个不是零。

换到极坐标，原点除外。每一点的$\rho$不变，$\psi$每秒加$1$。分量处处是$(0,1)$，四个偏导数全是零。

要是:term[张量]{id="math.differential-geometry.tensor"}，在一张卡里全是零，在别的卡里也全是零。所以它不是。原因在哪里？对分量的换法求导，

$$
\pdv{\bar v^a}{\bar x^b}=\pdv{x^j}{\bar x^b}\pdv{}{x^j}\Bigl(\pdv{\bar x^a}{x^i}v^i\Bigr)=\pdv{\bar x^a}{x^i}\pdv{x^j}{\bar x^b}\,\partial_jv^i+\pdv{x^j}{\bar x^b}\,\pdv{^2\bar x^a}{x^j\partial x^i}\,v^i .
$$

第一项正是张量该有的样子。第二项是多出来的，含换算的二阶偏导数（second-order partial derivative）。

换算的系数$\pdv{\bar x^a}{x^i}$自己也随点变，求导时它也被求了一次。相邻两点的:term[切向量]{id="math.differential-geometry.tangent-vector"}，是各按各的系数换的。

边界情况：换算是一次函数时，二阶偏导数全是零，多出的一项就没有了。

1 形式的$\partial_i\omega_j$也一样，多出一项。不过把两个指标对调再相减，多出的两项会抵消，留下的是真正的张量，见第 6 题。

要给向量场求一个是张量的导数，得另添东西，以后在[列维-奇维塔联络](lesson:math.differential-geometry.levi-civita-connection)里讲。

### 相加、相乘和缩并

同型的:term[张量场]{id="math.differential-geometry.tensor-field"}在每一点相加，或者乘一个光滑函数，还是同型的张量场。不同型的不能相加，自由指标也对不上。张量积也在每一点做，得到的还是张量场。

::anchor{id="def-contraction"}
设$T$是$(r,s)$型:term[张量]{id="math.differential-geometry.tensor"}，${r\ge1}$，${s\ge1}$。选定它的一个上标和一个下标，令两个取同一个值，从$1$到$n$求和，得到一个$(r-1,s-1)$型张量，叫作$T$对这两个指标的:term[缩并]{id="math.differential-geometry.contraction"}（contraction）。例如$T^i{}_{jk}$对前两个指标缩并，得到${S_k=T^i{}_{ik}}$。

读法：把机器的一个上口和一个下口接在一起。

「得到一个张量」要证。只看$(1,1)$型：

$$
\bar T^a{}_a=\pdv{\bar x^a}{x^i}\pdv{x^j}{\bar x^a}\,T^i{}_j=\delta^j_i\,T^i{}_j=T^i{}_i .
$$

一个上标、一个下标，换算的系数正好互为逆，配成$\delta^j_i$消掉了。别的指标不受影响，一般的情形见第 5 题。

熟悉的几样东西都是缩并：

- $\omega_iv^i$是$v\otimes\omega$的缩并，也就是$\omega(v)$。
- $A^i{}_i$是线性算子的迹（trace）。它和基无关，见[相似的矩阵迹相同](lesson:math.linear-algebra.diagonalization#thm-similar-charpoly)。
- $A^i{}_jv^j$是$A\otimes v$缩并一次，得到:term[切向量]{id="math.differential-geometry.tangent-vector"}$Av$。
- $g_{ij}v^iw^j$是$g\otimes v\otimes w$缩并两次，得到$\mathrm I(v,w)$。

选哪两个指标要说清。$T^i{}_{ik}$和$T^i{}_{ki}$都是 1 形式的分量，一般不是同一个。

反例：两个下标不能这样加。平面的直角坐标里${g_{11}+g_{22}=2}$，换成${\bar x^i=2x^i}$，和变成$\frac12$。两个系数都是$\pdv{x}{\bar x}$，不会抵消。两个上标也一样。

约定把$v^iw^i$这种写法算作不合法，道理就在这里。要把两个下标配对，得先把一个搬到上面。那要用到度规（metric tensor），以后在[黎曼度量](lesson:math.differential-geometry.riemannian-metrics)里讲。

::anchor{id="def-symmetric-tensor"}
设$T$是$(0,s)$型张量，${s\ge2}$。若调换任意两个入口的向量，$T$报的数都不变，就说$T$是对称的（symmetric）；若都变号，就说$T$是反对称的（antisymmetric）。${s=2}$时，分量依次满足${T_{ij}=T_{ji}}$和${T_{ij}=-T_{ji}}$。$(r,0)$型的一样规定。

:term[第一基本形式]{id="math.differential-geometry.first-fundamental-form"}是对称的。行列式（determinant）对它的各列是反对称的。定义里没有坐标，所以在一张卡里查分量就够。

反对称时，两个入口喂同一个向量，报的数等于自己的相反数，只能是$0$。每个$(0,2)$型张量，都恰好写成一个对称的加一个反对称的：

$$
T_{ij}=\frac12(T_{ij}+T_{ji})+\frac12(T_{ij}-T_{ji}) .
$$

两个入口必须是同一种。一个吃:term[余切向量]{id="math.differential-geometry.cotangent-vector"}、一个吃切向量时，调换没有意义。例如线性算子的矩阵是$\begin{pmatrix}1&0\\0&2\end{pmatrix}$，是对称的。换成${\bar x^1=x^1+x^2}$、${\bar x^2=x^2}$，矩阵变成$\begin{pmatrix}1&1\\0&2\end{pmatrix}$，不对称了。

### 不看坐标，怎样认出张量

以后会遇到这样的规则：吃进几个:term[向量场]{id="math.differential-geometry.vector-field"}，求导、组合以后，得出一个函数。它是不是来自一个:term[张量场]{id="math.differential-geometry.tensor-field"}？照换法去查往往很长，有一条省事的判别法。

$(0,1)$型张量场$T$吃进向量场$X$，得到一个函数。乘一个光滑函数$f$，就有${T(fX)=f\,T(X)}$，因为在每一点，$f$的值只是一个数。关键在于倒过来也对。

倒过来时有一个障碍：规则只收整个$M$上的向量场，$\partial_i$却只在一张卡里有定义。办法是乘一个光滑的「开关」。

::anchor{id="thm-cutoff"}
**定理（截断函数，cutoff function）**　设$M$是:term[光滑流形]{id="math.differential-geometry.smooth-manifold"}，$p\in M$，$U$是含$p$的一张:term[坐标卡]{id="math.differential-geometry.chart"}的定义域。则有$M$上的光滑函数$\chi$和$M$的闭集（closed set）${K\subseteq U}$，使${\chi(p)=1}$，并且$\chi$在$K$外处处是$0$。

读法：$\chi$在$p$处开着，离开一段就光滑地关掉，关掉以后还在$U$里。

:::proof
**证明思路**：先造一个从零光滑地离开的一元函数。${t>0}$时令${\eta(t)=e^{-1/t}}$，别处令它为$0$。

${t>0}$时，它的各阶导数都是$\frac1t$的多项式乘$e^{-1/t}$。${t\to0^+}$时，指数函数压过多项式，所以它们都趋于$0$。两边由此接得上，$\eta$在$\R$上光滑。

$p$的坐标记作$c$。坐标卡的值域是开集（open set），所以有以$c$为中心、半径为正数$\delta$的闭球，整个在值域里。把这个闭球搬回$M$，就是$K$。在$U$上，设点的坐标是$y$，令

$$
\chi=\frac{\eta\bigl(\delta^2-\lvert y-c\rvert^2\bigr)}{\eta(\delta^2)},
$$

在$U$外令它为零。它在$p$处是$1$，在$K$外是零。

剩下要看$K$是闭集。闭球有界、是闭集，所以是[紧致的](lesson:math.topology.heine-borel#thm-heine-borel)（compact）。坐标卡是同胚（homeomorphism），$K$也紧致。$M$是豪斯多夫空间（Hausdorff space），[其中的紧致集都是闭集](lesson:math.topology.heine-borel#thm-compact-closed)。

于是$U$和$K$的补集都是开集，合起来是$M$。$\chi$在前一个上光滑，在后一个上恒为$0$，所以在整个$M$上光滑。
:::

这张卡里的光滑函数乘上$\chi$，在卡外补成零，就在整个$M$上光滑，理由和证明的末段一样。$\chi\,\partial_i$也这样补，就是整个$M$上的向量场。

::anchor{id="thm-tensoriality"}
**定理（张量判别法）**　设$M$是$n$维光滑流形，${s\ge1}$，规则$A$把$M$上的任意$s$个向量场变成$M$上的一个光滑函数。设对每个入口，固定其余的向量场，对$M$上任意的向量场$X$、$Y$和任意的光滑函数$f$，都有 (1) ${A(\dots,X+Y,\dots)=A(\dots,X,\dots)+A(\dots,Y,\dots)}$，(2) ${A(\dots,fX,\dots)=f\,A(\dots,X,\dots)}$。则$M$上恰有一个$(0,s)$型张量场$T$，使对任意向量场$X_1,\dots,X_s$和任意$p\in M$，$A(X_1,\dots,X_s)$在$p$处的值等于$T_p$对这些向量场在$p$处的:term[切向量]{id="math.differential-geometry.tangent-vector"}报的数。若$A$的结果是$M$上的向量场，条件照旧，则得到的是$(1,s)$型张量场。

读法：函数能从每个入口原样提出来，结果在$p$点的值就只看各个向量场在$p$点的箭，不看附近。

:::proof
**证明思路**：先看一个入口。取含$p$的一张卡，取上面的截断函数$\chi$，设${X=X^i\partial_i}$。记${E_i=\chi\,\partial_i}$。它和$\chi X^i$都在卡外补成零，于是在整个$M$上

$$
\chi^2X=(\chi X^i)\,E_i .
$$

用$A$作用两边。由 (1) 和 (2)，${\chi^2A(X)=(\chi X^i)\,A(E_i)}$。在$p$处取值，${\chi(p)=1}$，得

$$
A(X)(p)=X^i(p)\cdot A(E_i)(p) .
$$

右边的$A(E_i)(p)$和$X$无关。$X$只出现它在$p$处的分量，所以左边只看$X_p$，而且是线性的。这就是$T_p$，它的分量是$A(E_i)(p)$。

入口多时，一个一个地做，别的先固定。光滑、唯一和取值是向量场的情形，见第 6 题。
:::

反例：在$\R^2$上取定直角坐标，令${A(X,Y)=X^i\,\partial_iY^1}$。它是$Y$的第一个分量沿$X$的变化率。对$X$，函数提得出来。对$Y$就不行：

$$
A(X,fY)=X^i\,\partial_i(fY^1)=f\,A(X,Y)+(X^i\partial_if)\,Y^1 .
$$

多出一项，正因为它要看$Y$在附近怎样变。所以$A$不来自张量场。

(2) 里的$f$必须取遍光滑函数，不能只取常数。上面的$A$，乘常数时是提得出来的。

### 拉回

:term[1 形式]{id="math.differential-geometry.one-form"}能沿映射搬回来，见[余切空间与 1 形式](lesson:math.differential-geometry.cotangent-spaces#def-pullback-form)。只吃:term[切向量]{id="math.differential-geometry.tangent-vector"}的:term[张量]{id="math.differential-geometry.tensor"}，照样能。

::anchor{id="def-pullback-tensor"}
设${F:M\to N}$是:term[光滑流形]{id="math.differential-geometry.smooth-manifold"}之间的:term[光滑映射]{id="math.differential-geometry.smooth-map"}（smooth map），$T$是$N$上的$(0,s)$型:term[张量场]{id="math.differential-geometry.tensor-field"}，${s\ge1}$。对$p\in M$和${v_1,\dots,v_s\in T_pM}$，令${(F^*T)_p(v_1,\dots,v_s)=T_{F(p)}\bigl(\dd F_p(v_1),\dots,\dd F_p(v_s)\bigr)}$，其中$\dd F_p$是:term[切映射]{id="math.differential-geometry.differential-of-map"}（differential）。这样得到的$M$上的$(0,s)$型张量场$F^*T$，叫作$T$沿$F$的:term[拉回]{id="math.differential-geometry.pullback"}（pullback）。

读法：先把箭都送过去，再让$T$报数。${s=1}$时就是 1 形式的拉回。

在两边的坐标里，把$F$写成${y^a=F^a(x)}$。$\partial_i$送过去，分量是$\pdv{F^a}{x^i}$，所以${s=2}$时

$$
(F^*T)_{ij}=\pdv{F^a}{x^i}\pdv{F^b}{x^j}\,(T_{ab}\circ F) .
$$

两种指标各取到自己那边的维数。右边都是光滑函数，所以$F^*T$是张量场。

:term[第一基本形式]{id="math.differential-geometry.first-fundamental-form"}就是一个拉回。$\R^3$的点积在直角坐标里，分量是单位矩阵的数，记作$\delta_{ab}$。沿:term[局部参数化]{id="math.differential-geometry.local-parametrization"}（local parametrization）$\vb r(u^1,u^2)$拉回，分量是

$$
\delta_{ab}\,\pdv{r^a}{u^i}\pdv{r^b}{u^j}=\pdv{\vb r}{u^i}\cdot\pdv{\vb r}{u^j},
$$

也就是$E$、$F$、$G$。曲面上的长度，是从空间里搬来的。

边界情况：拉回会丢掉东西。$F$把空间投影到水平面时，竖直的箭送过去是零向量，拉回来的点积对它报$0$。

带上标的张量一般不能这样搬。它要吃$N$上的:term[余切向量]{id="math.differential-geometry.cotangent-vector"}，而$M$上的余切向量一般送不过去。$F$是:term[微分同胚]{id="math.differential-geometry.diffeomorphism"}（diffeomorphism）时，来回都有路，各型的张量都能搬。

## 几何图像

![上下两排图。上排左边是经纬度画成方格的地图，右边是正弦投影的地图，都画出赤道到北纬 75 度、经度 0 度到 150 度。左图的经线是等距的竖线。右图的 0 度经线是竖直的，别的经线从赤道往上向左收拢，越往东弯得越厉害。两幅图上各画九个椭圆，分在赤道、北纬 30 度、北纬 60 度三排，每排三个，经度约 0 度、60 度、120 度。左图里赤道上的是圆，越往北横向越宽，都不歪。右图里赤道上和 0 度经线上的是圆，其余的长轴从左上往右下斜，越往东北越扁。北纬 30 度最右边的一个画成强调色。下排把这两个强调色的椭圆放大。左边的横轴略长，箭头指向右上方。右边的椭圆从左上往右下斜，箭头竖直向上。两支箭头都标着往东北，都从中心指到椭圆上。](tissot.svg)

同一片地面的两张地图。每个椭圆都是地面上同样大小的小圆，按那一点的$g_{ij}$放大了画。左图把纬度、经度直接画成方格，右图是例 1 的投影。

强调色的一个在武汉附近，下面是它的放大。箭头表示同一段地面上的位移，朝东北。两个椭圆样子不同，箭头却都恰好够到自己的椭圆，因为两边的$g_{ij}v^iv^j$是同一个数。

## 例题

### 例 1　武汉在两张地图上

世界地图有一种画法叫正弦投影（sinusoidal projection），每条纬线的长度照地面的比例画。以地球半径为单位，纬度$\lambda$、经度$\varphi$的点画在

$$
x=\varphi\cos\lambda,\qquad y=\lambda .
$$

武汉在北纬$30.6^\circ$、东经$114.3^\circ$附近。为了好算，取${\lambda=\frac\pi6}$，${\varphi=2}$弧度，约合$114.6^\circ$。

(1) 用:term[张量]{id="math.differential-geometry.tensor"}的换法，求这一点$g_{ij}$在$(x,y)$里的分量。

(2) 那里的蒂索指线，长轴、短轴之比是多少，往哪边歪？

(3) 图上从武汉竖直往上画一支短箭，在地面上朝哪个方向？

**为什么想到这么做**：$(\lambda,\varphi)$和$(x,y)$是同一片地面的两张:term[坐标卡]{id="math.differential-geometry.chart"}。$g_{ij}$有两个下标，各乘一个旧坐标对新坐标的偏导数，所以先把旧坐标用新坐标写出来。箭是:term[切向量]{id="math.differential-geometry.tangent-vector"}，只有一个上标。

**推导**：(1) 反解得${\lambda=y}$，${\varphi=\frac x{\cos y}}$。四个偏导数是

$$
\pdv\lambda x=0,\quad \pdv\lambda y=1,\quad \pdv\varphi x=\frac1{\cos\lambda}=\frac2{\sqrt3},\quad \pdv\varphi y=\frac{x\sin y}{\cos^2y}=\varphi\tan\lambda=\frac2{\sqrt3}.
$$

旧的分量是${g_{\lambda\lambda}=1}$，${g_{\varphi\varphi}=\cos^2\lambda=\frac34}$，${g_{\lambda\varphi}=0}$。代进换法，每个分量只剩两项：

$$
\begin{aligned}
\bar g_{xx}&=1\cdot0^2+\frac34\cdot\Bigl(\frac2{\sqrt3}\Bigr)^2=1,\\
\bar g_{xy}&=\bar g_{yx}=1\cdot0\cdot1+\frac34\cdot\frac2{\sqrt3}\cdot\frac2{\sqrt3}=1,\\
\bar g_{yy}&=1\cdot1^2+\frac34\cdot\Bigl(\frac2{\sqrt3}\Bigr)^2=2 .
\end{aligned}
$$

(2) 指线是${(v^x)^2+2v^xv^y+2(v^y)^2=\varepsilon^2}$。由[主轴定理](lesson:math.linear-algebra.quadratic-forms#thm-principal-axes)，两根轴沿矩阵$\begin{pmatrix}1&1\\1&2\end{pmatrix}$的特征向量（eigenvector），半轴长是$\varepsilon$除以特征值（eigenvalue）的平方根。

特征值是$\frac{3\pm\sqrt5}2$，约$2.618$和$0.382$。所以半轴长约是$0.618\,\varepsilon$和$1.618\,\varepsilon$，长轴是短轴的约$2.62$倍。

长轴对应小的特征值，方向满足${(1-0.382)\,v^x+v^y=0}$，也就是$(1,-0.618)$。它往右下方歪，和水平线成约$31.7^\circ$。

(3) 图上竖直的箭是${v=\partial_y}$，分量是$(0,1)$。换回经纬度，

$$
v^\lambda=\pdv\lambda y=1,\qquad v^\varphi=\pdv\varphi y=\frac2{\sqrt3}.
$$

往北走的距离是$1$。往东走的距离是${\cos\lambda\cdot v^\varphi=1}$。两边一样，所以它朝正东北，长$\sqrt2$。用新的分量验算，长度的平方是${\bar g_{yy}(v^y)^2=2}$，对得上。

在这张图上，武汉的正上方不是正北，是东北。带上那里的$g_{ij}$，长度和夹角都能从图上算准。

### 例 2　斜着锯的木板

木头顺着纹理导热快，横着纹理导热慢。一块木板斜着锯，木纹和横向成$30^\circ$。

左边缘保持较高的温度，右边缘保持较低的温度。板的上下很长，两头的影响不计，所以温度只沿横向变。热会笔直地往右流吗？

设热流的分量是$q^i$，它是一个:term[切向量]{id="math.differential-geometry.tangent-vector"}。温度记作$\Theta$，$\partial_j\Theta$是:term[余切向量]{id="math.differential-geometry.cotangent-vector"}的分量。

材料在各个方向导热一样时，热流和温度的梯度（gradient）成正比，方向相反。这是[傅里叶定律](lesson:math.pde.heat-equation#def-fourier-law)（Fourier's law）。木头要把比例系数换成一张数表：

$$
q^i=-k^{ij}\,\partial_j\Theta .
$$

$k^{ij}$是对称的$(2,0)$型:term[张量]{id="math.differential-geometry.tensor"}，叫作:term[热导率]{id="math.pde.thermal-conductivity"}（thermal conductivity）张量。顺纹取$0.35$，横纹取$0.15$，单位是$\mathrm{W/(m\,K)}$。数是照木材常见的量级设的。只看板面里的两个方向。

(1) $x$轴横着往右，$y$轴在板面里往上。木纹从$x$轴往$y$轴偏$30^\circ$。求$k^{ij}$。

(2) 温度只随$x$变，往右降低。热流朝哪个方向？

**为什么想到这么做**：沿木纹取坐标，数表最简单，是对角的。再用张量的换法转到横竖的坐标。

**推导**：(1) 沿木纹取直角坐标$x'$，垂直木纹取$y'$。在这里${k^{x'x'}=0.35}$，${k^{y'y'}=0.15}$，${k^{x'y'}=0}$。换算是

$$
x=x'\cos30^\circ-y'\sin30^\circ,\qquad y=x'\sin30^\circ+y'\cos30^\circ .
$$

两个上标，各乘一个新坐标对旧坐标的偏导数：

$$
\begin{aligned}
k^{xx}&=0.35\cos^230^\circ+0.15\sin^230^\circ=0.30,\\
k^{xy}&=(0.35-0.15)\sin30^\circ\cos30^\circ\approx0.0866,\\
k^{yy}&=0.35\sin^230^\circ+0.15\cos^230^\circ=0.20 .
\end{aligned}
$$

对称，所以$k^{yx}$和$k^{xy}$相同。

(2) ${\partial_y\Theta=0}$，所以${q^x=-0.30\,\partial_x\Theta}$，${q^y=-0.0866\,\partial_x\Theta}$。温度往右降，$\partial_x\Theta$是负的，两个分量都是正的。偏角满足${\tan\alpha=\frac{0.0866}{0.30}}$，${\alpha\approx16.1^\circ}$。

热没有笔直往右，朝木纹那边偏了约$16^\circ$。也没有顺着木纹走，那要偏$30^\circ$。

这里只在直角坐标之间转动。转动的矩阵，逆等于转置，所以上标、下标换起来一样，不分也行。换到别的坐标，就要分清了。

## 常见误区

- 「:term[张量]{id="math.differential-geometry.tensor"}就是矩阵。」矩阵是一张卡里的数表。两个指标的张量有三种，换卡时各乘各的矩阵，只看一张卡里的数看不出是哪一种。指标有三个时，连矩阵也排不成。
- 「带指标的就是张量。」坐标$x^i$就带指标。把原点挪一下，${\bar x^i=x^i+c^i}$，:term[切向量]{id="math.differential-geometry.tangent-vector"}的分量不变，坐标的数却变了。所以$x^i$不是哪个切向量的分量。
- 「一个分量在这张卡里是零，换卡也是零。」例 2 里沿木纹的坐标，${k^{x'y'}=0}$，换到横竖的坐标就是$0.0866$。换卡后保证还是零的，是全部分量都为零的张量。
