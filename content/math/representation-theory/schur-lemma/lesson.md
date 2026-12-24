---
id: math.representation-theory.schur-lemma
title: |
  舒尔引理
goal: |
  会用舒尔引理说明不可约表示之间的交缠算子要么是零、要么可逆，并推出交换群的不可约表示都是一维的。
prerequisites: [math.representation-theory.irreducible-representations]
minutes: 106
summary: |
  不可约表示间的交缠算子不是零就可逆，复数上到自己的是数乘。
status: reviewed
proofPolicy: full
---

## 这一节要回答的问题

木头顺着纹路传热快，横着纹路慢，干木头里大约差一倍。食盐的晶体是一个个小立方体，原子沿着棱排得最密。热在里面沿棱走得快，还是沿体对角线走得快？

不许做实验，也不许查原子之间的力。只知道它和立方体一样对称，够不够断定？

## 讲解

### 九个数剩下一个

先把问题写成矩阵。温度往低处降，降得最快的方向和快慢，用一个向量$\vb h$来记。热往哪里流、流得多急，记作$\vb q$。温差不太大时，$\vb q$由$\vb h$线性地定下来：

$$
\vb q=K\vb h .
$$

$K$是$3\times3$的实矩阵，一共九个数。木头的$K$，沿纹路的那个数大，所以热偏爱顺着纹路走。

坐标轴取在食盐的三条棱上。把晶体绕$z$轴转$90^\circ$，原子的排列和原来一模一样，所以$K$也没有变。记这个转动的矩阵是$R$，那么下面两种做法结果相同：

- 先把$\vb h$转$90^\circ$，再问热往哪里流，得$KR\vb h$。
- 先问热往哪里流，再把答案转$90^\circ$，得$RK\vb h$。

对每个$\vb h$都相同，就是${KR=RK}$。这一条式子能管住几个数？硬算一遍。

$R$把$\vb e_z$留在原处。另外两个基向量转$90^\circ$，所以${R\vb e_x=\vb e_y}$，${R\vb e_y=-\vb e_x}$。$K$的三列，就是三个基向量被$K$送到的地方。由${KR=RK}$，

$$
\begin{aligned}
K\vb e_z&=KR\vb e_z=R(K\vb e_z),\\
K\vb e_y&=KR\vb e_x=R(K\vb e_x),\\
-K\vb e_x&=KR\vb e_y=R(K\vb e_y).
\end{aligned}
$$

第一行说，第三列被$R$留在原处，所以它是$(0,0,c)$。

设第一列是$(a,b,d)$。第二行说，第二列是它转$90^\circ$，得$(-b,a,d)$。再转一次得$(-a,-b,d)$，第三行说这是$(-a,-b,-d)$，所以${d=0}$。

九个数只剩三个：

$$
K=\begin{pmatrix}a&-b&0\\b&a&0\\0&0&c\end{pmatrix}.
$$

再绕$x$轴转$90^\circ$。它把$\vb e_x$留在原处，把$\vb e_y$送到$\vb e_z$。照样推：第一列$(a,b,0)$要被它留在原处，所以${b=0}$。第三列要由第二列$(0,a,0)$转过来，所以${c=a}$。

$$
K=\begin{pmatrix}a&0&0\\0&a&0\\0&0&a\end{pmatrix}=aI .
$$

九个数只剩一个。${\vb q=a\vb h}$，热总是顺着降温最快的方向走，沿哪个方向都一样快。沿棱和沿体对角线，没有差别。

这个结果有点奇怪。原子的排列明明有疏有密，热却看不出来。换一种晶体、换一个群，难道每次都要把矩阵写开来硬算？下面找出背后的道理。

### 先动再送，和先送再动

刚才的条件，是先转再过$K$，和先过$K$再转，结果一样。这里$K$从一个空间到它自己。放宽一点，让它从一个空间到另一个空间。

::anchor{id="def-intertwiner"}
设$V$、$W$是同一个群$G$的两个:term[表示]{id="math.representation-theory.representation"}（representation），$\rho$、$\sigma$依次是它们的同态。如果线性映射（linear map）${T:V\to W}$对每个${g\in G}$都满足${T\rho(g)=\sigma(g)T}$，就说$T$是$V$到$W$的:term[交缠算子]{id="math.representation-theory.intertwiner"}（intertwining operator，也叫 intertwiner）。$V$到$W$的全体交缠算子记作$\Hom_G(V,W)$。

读法：先在$V$里动再送过去，和先送过去再在$W$里动，结果一样。写成$T(g\vb v)=g(T\vb v)$，就是$g$可以从括号里提出来。

为什么这样定义：$T$代表一条规律，比如热怎样流。条件说的是，把整个局面挪一挪，规律照旧。

两个交缠算子相加、乘以一个复数，仍然满足那条等式。所以$\Hom_G(V,W)$是一个复的向量空间（vector space），问得出它有几维。食盐的$K$就在$\Hom_G(\C^3,\C^3)$里，$G$由立方体的 24 个旋转组成。

$K$明明是实矩阵，怎么放进了$\C^3$？实数也是复数，$K$照样可以乘复的向量，${KR=RK}$一个字也不用改。以后用复数算出${K=\lambda I}$，$\lambda$就是$K$左上角的那个数，所以还是实数。

再看几个：

- 两个表示:term[等价]{id="math.representation-theory.equivalent-representations"}（equivalent），就是有一个可逆的交缠算子。定义里的${P\rho'(g)=\rho(g)P}$，正是这条式子。
- 四个数求平均。把$(a,b,c,d)$送到${\frac14(a+b+c+d)}$，它从正方形四个角上的:term[置换表示]{id="math.representation-theory.permutation-representation"}（permutation representation）到:term[平凡表示]{id="math.representation-theory.trivial-representation"}（trivial representation）$\mathbf1$。四个数怎样换位置，平均数都不变。
- 反例：只抄第一个数，把$(a,b,c,d)$送到$a$。挪一个角再抄，抄到的是$d$，和先抄再挪不一样。它偏心，认准了一个角。

边界情况：把每个向量都送到$\vb 0$的零映射，总是交缠算子。所以$\Hom_G(V,W)$里至少有它。

要核对的式子不必一个一个元素去核。$T$对$g$、$h$都满足那条式子，就有

$$
T\rho(g)\rho(h)=\sigma(g)T\rho(h)=\sigma(g)\sigma(h)T,
$$

所以对$gh$也满足。前面只用了绕$z$轴、绕$x$轴的两个转动，靠的就是这一条。

### 压扁的和到得了的，都跑不出去

守规矩的映射不偏心。它要是把某个向量压成$\vb 0$，这个向量转到别处，也得压成$\vb 0$。

::anchor{id="thm-kernel-image-invariant"}
**定理**　设$V$、$W$是群$G$的:term[表示]{id="math.representation-theory.representation"}，${T:V\to W}$是:term[交缠算子]{id="math.representation-theory.intertwiner"}（intertwining operator）。则核$\ker T$是$V$的:term[不变子空间]{id="math.representation-theory.invariant-subspace"}（invariant subspace），像$\im T$是$W$的不变子空间。

读法：被压成$\vb 0$的向量，怎样挪还是被压成$\vb 0$。到得了的向量，怎样挪还是到得了。

:::proof
**证明**：[核和像都是子空间](lesson:math.linear-algebra.kernel-image#thm-subspaces)，只要核对不变。设${T\vb v=\vb 0}$，则${T(g\vb v)=g(T\vb v)=\vb 0}$，所以$g\vb v$还在核里。设${\vb w=T\vb v}$，则${g\vb w=g(T\vb v)=T(g\vb v)}$，所以$g\vb w$还在像里。
:::

拿求平均的那个来看。核是加起来等于 0 的四个数，怎样换位置，和还是 0。

现在设$V$里除了$\{\vb 0\}$和它自己，根本没有别的不变子空间。核还能是什么？

### 不是零，就可逆

::anchor{id="thm-schur"}
**定理（:term[舒尔引理]{id="math.representation-theory.schur-lemma"}，Schur's lemma）**　设$V$、$W$是同一个群$G$的:term[不可约表示]{id="math.representation-theory.irreducible-representation"}（irreducible representation），${T:V\to W}$是:term[交缠算子]{id="math.representation-theory.intertwiner"}（intertwining operator）。则$T$要么是零映射，要么是可逆的。所以$V$和$W$不:term[等价]{id="math.representation-theory.equivalent-representations"}（equivalent）时，$V$到$W$的交缠算子只有零映射。

读法：两本不能再拆的册子之间，守规矩的送法只有两种。要么全送成$\vb 0$，要么一个不漏、一个不混，说明两本本来就是同一本。

:::proof
**证明**：$\ker T$是$V$的:term[不变子空间]{id="math.representation-theory.invariant-subspace"}（invariant subspace）。$V$不可约，所以核是$\{\vb 0\}$或者$V$。同样，$\im T$是$W$的不变子空间。$W$不可约，所以像是$\{\vb 0\}$或者$W$。

设$T$不是零映射。这时${\ker T\ne V}$，所以${\ker T=\{\vb 0\}}$，$T$是单射（injective）。又${\im T\ne\{\vb 0\}}$，所以${\im T=W}$，$T$是满射（surjective）。又单又满的线性映射可逆。

$T$可逆时，由${T\rho(g)=\sigma(g)T}$得${\rho(g)=T^{-1}\sigma(g)T}$，这就是等价。所以$V$、$W$不等价时，$T$只能是零映射。
:::

看看用了哪些条件。群没有要求有限，也没有用到复数。矩阵只许用实数时，「不可约」就是说，除了$\{\vb 0\}$和整个空间，没有别的实的不变子空间。每一步照样成立。

「不可约」去不掉。求平均的那个映射，从四个数到一个数，不是零，也不可逆。它做得到，是因为四个角上的册子拆得开，核是里面 3 维的一块。

一条推论马上能用。维数不同的两个不可约表示，不会等价。所以它们之间守规矩的线性联系，一点也没有。

### 到自己去的，只是乘一个数

食盐的$K$从$\C^3$到$\C^3$。可逆的矩阵多得很，刚才的定理只说可逆，怎么会只剩$aI$？还差一步，这一步要用到复数。

::anchor{id="thm-schur-scalar"}
**定理**　设$V$是群$G$的:term[不可约表示]{id="math.representation-theory.irreducible-representation"}（irreducible representation），照约定是有限维复向量空间。${T:V\to V}$是:term[交缠算子]{id="math.representation-theory.intertwiner"}（intertwining operator），则有一个复数$\lambda$，使${T=\lambda I}$。

读法：和不可约表示的每个$\rho(g)$都能换先后的算子，对每个方向一视同仁，都乘同一个数。

:::proof
**证明**：[复矩阵总有特征值](lesson:math.linear-algebra.complex-eigenvalues#def-complex-eigenvalue)，取$T$的一个特征值$\lambda$。$T$和每个$\rho(g)$交换，$\lambda I$也是。所以$T-\lambda I$也是交缠算子。

有不为零的向量$\vb v$，使${(T-\lambda I)\vb v=\vb 0}$，所以$T-\lambda I$不可逆。由:term[舒尔引理]{id="math.representation-theory.schur-lemma"}（Schur's lemma），它只能是零映射，${T=\lambda I}$。
:::

证明的巧处，是从$T$里减去一个数，逼它不可逆。不可逆又守规矩，就只好是零。

有限维也用在取特征值这一步。无限维的空间上，算子可以一个特征值也没有。比如把数列$(x_1,x_2,\dots)$整个往后挪一格，前面补 0。

于是两个不可约表示之间有多少守规矩的联系，可以数清楚。

::anchor{id="thm-hom-dimension"}
**定理**　设$V$、$W$是同一个群$G$的不可约表示。$V$、$W$:term[等价]{id="math.representation-theory.equivalent-representations"}（equivalent）时，$\Hom_G(V,W)$是 1 维的。不等价时，它是 0 维的，只有零映射。

读法：同一本不可约的册子换轴重抄，搬法除了一个倍数，只有一种。

:::proof
**证明**：不等价时就是舒尔引理。等价时取一个可逆的交缠算子${S:V\to W}$。

再任取一个$T$，也是$V$到$W$的交缠算子。先用$T$送过去，再用$S^{-1}$送回来，合起来是$S^{-1}T$。它和每个$\rho(g)$交换：

$$
S^{-1}T\rho(g)=S^{-1}\sigma(g)T=\rho(g)S^{-1}T .
$$

$V$不可约，由[到自己去的只是乘一个数](lesson:math.representation-theory.schur-lemma#thm-schur-scalar)，${S^{-1}T=\lambda I}$，也就是${T=\lambda S}$。所以每个交缠算子都是$S$的倍数。
:::

要是空间可约，可是拆得开呢？拿磷灰石（apatite）来看。它的晶体绕一根竖直的轴转$60^\circ$不变，竖直方向自成一份，水平方向是另一份。温度只沿竖直方向降，会不会逼出一股水平的热流？

设会。把整个局面转$60^\circ$，水平的那股热流也跟着转，朝向变了。可是晶体和原来一样，竖直的温差也没有变，热流就该和原来一样。两句话对不上，所以不会，竖直的一份送不到水平的一份里去。

只要几份都不可约，又两两不等价，就总是这样。磷灰石水平的那一份，用复数看还拆得开，后面再细看。

::anchor{id="thm-intertwiner-blocks"}
**定理**　设群$G$的:term[表示]{id="math.representation-theory.representation"}（representation）$V$是:term[不变子空间]{id="math.representation-theory.invariant-subspace"}（invariant subspace）$W_1,\dots,W_k$的直和，每个$W_i$上的:term[子表示]{id="math.representation-theory.subrepresentation"}（subrepresentation）都不可约，而且两两不等价。则$V$到自己的每个交缠算子$T$，在每个$W_i$上都只是乘以一个数$\lambda_i$。反过来，任意给定$\lambda_1,\dots,\lambda_k$，这样规定的$T$都是交缠算子。

读法：几份互不相同，就几个数，各管各的，互不串门。

:::proof
**证明**：每个${\vb v\in V}$唯一写成${\vb v=\vb w_1+\dots+\vb w_k}$，${\vb w_i\in W_i}$。规定${P_j\vb v=\vb w_j}$，它是线性的。

$g\vb v$写开就是${g\vb w_1+\dots+g\vb w_k}$，每一项还在自己那一份里。所以${P_j(g\vb v)=g(P_j\vb v)}$，$P_j$是交缠算子。

从$W_i$出发，用$T$送走，再用$P_j$取出一份。合起来是$W_i$到$W_j$的交缠算子。${j\ne i}$时两份不等价，它是零映射。所以$W_i$里的向量送走以后，在别的份里都没有分量，还在$W_i$里。

$W_i$不可约，由[到自己去的只是乘一个数](lesson:math.representation-theory.schur-lemma#thm-schur-scalar)，$T$在它上面乘一个数$\lambda_i$。

反过来，每一份上乘一个数。$g$把每一份送回它自己，在一份里面，乘以一个数和$g$可以换先后，所以$T$是交缠算子。
:::

「两两不等价」不能省。两份要是同一本册子，就可以从一份送到另一份，第 5 题专门看这种情形。

### 只许用实数，热会不会打转

人们常把前面两条合起来叫:term[舒尔引理]{id="math.representation-theory.schur-lemma"}（Schur's lemma）。前一半说不是零就可逆，它不挑数。后一半说只是乘一个数，它用了特征值，那是复数的好处。只许用实数，后一半真的会坏吗？

回头看硬算到一半的时候。只要求绕$z$轴转$90^\circ$不变，水平方向剩下$\begin{pmatrix}a&-b\\b&a\end{pmatrix}$。这两个数哪里来的，现在说得清了。

[不变子空间与不可约表示](lesson:math.representation-theory.irreducible-representations)那一节讲过，$\Z_4$转平面，只许用实数就拆不开。平面里没有一条直线留得住，这就是在实数里:term[不可约]{id="math.representation-theory.irreducible-representation"}（irreducible）。可是和它交换的实矩阵有一大批，转任何角度的都是，不只是数的倍数。所以在实数里，后一半真的坏了。

坏在哪一步？这个矩阵的特征值是$a\pm bi$，${b\ne0}$时都不是实数。证明里「取一个特征值」，在实数里取不到。

放进复数里再看，$\C^2$拆成$(1,-i)$和$(1,i)$两条不变的直线。$90^\circ$的转动在两条上各乘$i$和$-i$，所以它们不:term[等价]{id="math.representation-theory.equivalent-representations"}（equivalent）。于是一份一个数，正是$a+bi$和$a-bi$。

这不只是数学上的区别。设${b\ne0}$，让温度沿$x$轴往下降，${\vb h=(1,0,0)}$。热流却是

$$
\vb q=K\vb h=(a,\ b,\ 0),
$$

有一部分横着走了。在一片这样的晶体正中加热，热会打着旋往外流。

真有这样的晶体吗？磷灰石就是。它除了那根竖直的轴，没有别的转轴，也没有一面竖着的镜子。用复数照样算，$K$还是上面那个样子，对称允许它有$b$。

1893 年起，索雷（Charles Soret）去找这种旋涡，没有找到。1903 年，福格特（Woldemar Voigt）做得更细。他量磷灰石和白云石（dolomite），$b$就算有，也不到$a$的 0.05%。

对称没有逼$b$等于 0，它却是 0。理由要到别处去找。

1931 年，昂萨格（Lars Onsager）给出了一个。不加磁场时，原子的运动倒着放，也合乎同样的规律。他由此推出${b=0}$。

所以用对称推理时，两句话要分清。舒尔引理说不许有的，一定没有。它没有禁止的，有没有还得另外去查。

### 可约的时候，数可以不止一个

把实数的事放下，仍旧用复数。:term[不可约]{id="math.representation-theory.irreducible-representation"}（irreducible）去掉，后一半也会坏。

最小的例子是两个不同的一维:term[表示]{id="math.representation-theory.representation"}并排。取$D_n$，旋转都作用成$\begin{pmatrix}1&0\\0&1\end{pmatrix}$，翻折都作用成$\begin{pmatrix}1&0\\0&-1\end{pmatrix}$。

每个对角矩阵都和它们交换，比如$\begin{pmatrix}1&0\\0&2\end{pmatrix}$，它不是一个数的倍数。两份各乘各的数，这就是分块的那条定理。

### 都能换先后的群，不可约的只有一维

平移一个钟头再平移三个钟头，和倒过来做一样。这样的交换群（abelian group），不能再拆的册子是什么样子？

::anchor{id="thm-abelian-one-dimensional"}
**定理**　交换群的:term[不可约表示]{id="math.representation-theory.irreducible-representation"}（irreducible representation）都是一维的。

读法：群里做事不分先后，不可约的册子每页就只写一个数。

:::proof
**证明**：设$V$是交换群$G$的不可约表示。取定${h\in G}$。对每个${g\in G}$，${gh=hg}$，所以

$$
\rho(h)\rho(g)=\rho(hg)=\rho(gh)=\rho(g)\rho(h).
$$

这说明$\rho(h)$自己就是$V$到$V$的:term[交缠算子]{id="math.representation-theory.intertwiner"}（intertwining operator），所以它是一个数的倍数。$h$是任取的，所以每个$\rho(h)$都只是乘一个数。

乘以一个数，把每条直线都留在原处。所以$V$的每条直线都是:term[不变子空间]{id="math.representation-theory.invariant-subspace"}（invariant subspace）。$V$不可约，只能自己就是一条直线。
:::

条件一个也省不得：

- 群要交换。$D_3$在平面上的:term[表示]{id="math.representation-theory.representation"}（representation）不可约，却是 2 维的。
- 数要用复数。$\Z_4$转平面，在实数里是 2 维的不可约表示。
- 表示要不可约。$\Z_4$转$\C^2$是 2 维的，它可约，定理管不着。

群可以是无限的，证明没有数过元素。

定理只管不可约的，没有说每本册子都拆得开。[存钱罐的那个表示](lesson:math.representation-theory.irreducible-representations#thm-shear-not-completely-reducible)，群是交换的，照样拆不干净。

既然不可约的都是一维，就可以一个一个列出来。先看转圈的群。

::anchor{id="thm-cyclic-irreducibles"}
**定理**　设$n$是正整数。加法群$\Z_n$恰有$n$个互不:term[等价]{id="math.representation-theory.equivalent-representations"}（equivalent）的不可约表示，它们是${\chi_k([j])=e^{2\pi ikj/n}}$，${k=0,1,\dots,n-1}$。

读法：把一圈分成$n$格，第$k$个表示让每走一格就转$k$格的角度。

:::proof
**证明**：$\Z_n$交换，不可约表示都是一维的。设$[1]$配的数是$\lambda$。由[有限群里特征值的那条定理](lesson:math.representation-theory.representations#thm-representation-basic)，${\lambda^n=1}$。反过来，只要${\lambda^n=1}$，由[乘$n$次回到$I$的那条定理](lesson:math.representation-theory.representations#thm-cyclic-criterion)就有这样的表示，而且只有一个。

写成${\lambda=re^{i\theta}}$，${\lambda^n=1}$就成了两条。${r^n=1}$，而且$n\theta$是$2\pi$的整数倍。所以${r=1}$，${\theta=\frac{2\pi k}n}$，$k$是整数。

两个$k$差$n$的倍数时，$\lambda$相同，否则不同。所以恰有$n$个值，取${k=0,\dots,n-1}$。这时$[j]$配的是${\lambda^j=e^{2\pi ikj/n}}$。

一维表示等价，只有逐个元素的数都相同才行。这$n$个在$[1]$处就不同，所以两两不等价。
:::

${k=0}$是:term[平凡表示]{id="math.representation-theory.trivial-representation"}（trivial representation）。${n=2}$时只有两个，$[1]$配的是$\pm1$。

画出来看：把$n$格围成一圈，每格的明暗照$\chi_k$的实部来定。${k\le\frac n2}$时，一圈就是$k$道明暗相间的条纹。第 3 题拿一台相机去拍它们。

再举一个例子。一排$n$个开关，拨动其中几个算一个操作，写成$n$个 0 和 1。连做两次就复原，所以接连做是逐位相加，$1+1$算 0。

::anchor{id="thm-bit-irreducibles"}
**定理**　设${n\ge1}$。$n$个 0 和 1 排成的串$(a_1,\dots,a_n)$逐位模 2 相加，组成交换群。它恰有$2^n$个互不等价的不可约表示：任选若干个位置，把串配上$1$或者$-1$，看选中的位置上 1 的个数是偶数还是奇数。

读法：每个不可约表示盯住几个开关，只问其中拨了奇数个还是偶数个。

:::proof
**证明**：不可约表示是一维的。单拨一个开关，连做两次复原，配的数只能是$1$或$-1$。每个串都由这$n$种单拨加起来，所以$n$个开关各配一个数，整个表示就定了，至多$2^n$个。

反过来，$n$个正负号随便指定，把配$-1$的位置选出来。两个串相加，选中的位置上 1 的个数，奇偶也相加，所以乘法配得上。选的位置不同，单拨某个开关时就不同，所以两两不等价。
:::

$n$个 0 和 1 的串正好也有$2^n$个。所以两个群都是有几个元素，就有几个不可约表示。有限交换群是不是总这样，留给[正则表示](lesson:math.representation-theory.regular-representation)那一节。

### 和谁都能换先后的元素

整个群不交换，也可能有个别元素和谁都能换先后。推理里只用到$h$和每个$g$交换，所以照搬过来就行。

::anchor{id="thm-center-scalar"}
**定理**　设${z\in G}$和$G$的每个元素都交换。则在$G$的每个:term[不可约表示]{id="math.representation-theory.irreducible-representation"}（irreducible representation）里，$\rho(z)$都是一个数的倍数。

:::proof
**证明**：对每个${g\in G}$，${\rho(z)\rho(g)=\rho(zg)=\rho(gz)=\rho(g)\rho(z)}$。所以$\rho(z)$是$V$到自己的:term[交缠算子]{id="math.representation-theory.intertwiner"}（intertwining operator），$V$不可约，它是一个数的倍数。
:::

例子：正方形转半圈，和别的对称都能换先后。在平面上它是$-I$，每个点都到对面，确实是一个数的倍数。

再用它看:term[四元数群]{id="math.representation-theory.quaternion-group"}（quaternion group）$Q_8$。$-1$和谁都交换，平方是 1。所以在每个不可约表示里，它是$I$或者$-I$。

假如它是$I$，那么${\mathbf i\mathbf j=-\mathbf j\mathbf i}$两边配的矩阵就相同。$\mathbf j\mathbf k$、$\mathbf k\mathbf i$也一样，所有的矩阵都能换先后。照证交换群的办法，每个矩阵都是一个数的倍数，所以这个:term[表示]{id="math.representation-theory.representation"}（representation）是一维的。

所以$Q_8$的不可约表示，只要超过一维，$-1$一定作用成$-I$。没有写出一个矩阵，已经知道了这么多。

边界情况：$z$是单位元（identity element）时，$\rho(z)$就是$I$，定理什么也没有多说。

## 几何图像

![左右两幅，各是一片正中加热的薄片。左边是木头，底子上画着横的木纹，三圈等温线是椭圆，长的方向顺着木纹，长轴是短轴的约 1.4 倍，八支从中心附近往外的箭头，横着的长，竖着的短，长度差一倍。右边是食盐，底子上画着正方形的格子，三圈等温线是圆，八支箭头一样长](wood-and-salt.svg)

两片都从正中加热，一圈圈是温度相同的线，箭头是同样大小的$\vb h$转到八个方向时的热流。同一幅里的箭头长短按比例画，两幅之间不能比。

左边是木头，取顺纹的导热正好是横纹的 2 倍。箭头横着长、竖着短，斜着的还偏向木纹。等温线是椭圆。

右边是食盐。底子上的格子转$45^\circ$就对不上，沿格线和沿对角线明明不一样。八支箭头却一样长，等温线是正圆。

## 例题

### 例 1　有条纹的立方体

黄铁矿（pyrite）常长成很方正的立方体，可是每个面上有一道道平行的细纹。把一个面转$90^\circ$，细纹的方向就变了，和原来对不上。

所以它没有立方体那么对称。能转的只有 12 种：不动，绕三条棱的方向各转$180^\circ$，绕四条体对角线各转$120^\circ$和$240^\circ$。它的导热沿各个方向还一样快吗？

**为什么想到这么做**：开头的硬算靠的是$90^\circ$的转动，这里一个也没有，算法用不上。换成先问，$\C^3$在这 12 个转动下还能不能再拆。只要拆不开，$K$就只能是一个数。

**推导**：绕$x$轴转半圈，把$(x,y,z)$变成$(x,-y,-z)$。绕过$(1,1,1)$的体对角线转三分之一圈，把三个坐标轮换，得$(z,x,y)$。

设${W\ne\{\vb 0\}}$是$\C^3$的:term[不变子空间]{id="math.representation-theory.invariant-subspace"}（invariant subspace）。取${\vb w=(x,y,z)\in W}$，不是$\vb 0$。三个坐标里有不为 0 的，轮换几次，可以设${x\ne0}$。

把$\vb w$绕$x$轴转半圈，得到的还在$W$里，两个加起来也在：

$$
(x,y,z)+(x,-y,-z)=(2x,0,0).
$$

除以$2x$，得${\vb e_x\in W}$。再轮换，$\vb e_y$、$\vb e_z$也在$W$里。所以${W=\C^3}$，这个:term[表示]{id="math.representation-theory.representation"}（representation）:term[不可约]{id="math.representation-theory.irreducible-representation"}（irreducible）。

$K$和这 12 个转动都交换，是:term[交缠算子]{id="math.representation-theory.intertwiner"}（intertwining operator），所以${K=\kappa I}$。$K$是实矩阵，$\kappa$是实数。黄铁矿沿各个方向导热一样快。

食盐有立方体全部 24 个旋转，这 12 个也在里面。对 24 个都不变的子空间，只会更少，不会更多，所以$\C^3$照样不可约。开头那一页硬算，这里几行就有了。

**白话**：要让导热没有方向，用不着像球那么对称。三根轴能互相轮换，又能绕着每根轴转半圈，就够了。面上的细纹看着有方向，热却不理会它。

### 例 2　断了一根线的电动机

三相电动机（three-phase motor）的机壳里有三个一样的线圈，依次错开$120^\circ$。每根线接一个线圈，三个线圈的另一头接在一起。三个电流都随时间一高一低，也依次错开三分之一个周期。合起来的磁场就转着圈走，拖着转子转。

断掉一根线，电流只能从一根线进、另一根线出。停着的电动机这时嗡嗡响，就是转不起来。

可是负载不重时，用手往哪边拨一把，它就往哪边转下去。为什么？这里用理想的模型来解释。

**为什么想到这么做**：机壳转$120^\circ$，三个线圈轮换，机器和原来一样。所以三个电流组成$\C^3$，$\Z_3$在上面轮换。把断线时的电流，照不变的直线拆开看。

**推导**：三个电流按同一个周期变化，角频率是$\omega_0$。每个用一个复数$I$来记，时刻$t$的电流是$Ie^{i\omega_0t}$的实部。记${\omega=e^{2\pi i/3}}$，则${1+\omega+\omega^2=0}$。三个线圈的电流写成$(I_a,I_b,I_c)$，轮换一格，成了$(I_c,I_a,I_b)$。

$\Z_3$的:term[不可约表示]{id="math.representation-theory.irreducible-representation"}（irreducible representation）是三个一维的，轮换一格依次乘${1,\ \omega,\ \omega^2}$。对应的三条直线，由下面三个向量生成：

$$
\vb z=(1,1,1),\qquad \vb p=(1,\omega^2,\omega),\qquad \vb n=(1,\omega,\omega^2).
$$

比如$\vb p$轮换一格是$(\omega,1,\omega^2)$，正是$\omega\vb p$。这和[拿破仑定理](lesson:math.representation-theory.irreducible-representations)那道题里的三条直线是一样的，那里拆的是三角形。

1918 年，福蒂斯丘（Charles Fortescue）用一篇一百多页的论文，把任意不平衡的三相电都这样拆成三份。今天管它们叫零序、正序、负序。

它们各管什么？把垂直于转轴的平面看成复平面，三个线圈的朝向就是$1,\omega,\omega^2$。磁场正比于每个线圈此刻的电流乘以它的朝向，再加起来。

此刻的电流是实部，要换个写法。一个数的实部，是它加上自己的共轭，再除以 2。所以$a$线圈此刻的电流是

$$
\frac12\bigl(I_ae^{i\omega_0t}+\bar I_ae^{-i\omega_0t}\bigr),
$$

另外两个照样。依次乘以$1,\omega,\omega^2$，相加，带$e^{i\omega_0t}$的归在一起，带$e^{-i\omega_0t}$的归在一起。取共轭的只有电流，朝向不动。所以磁场正比于

$$
\frac12\Bigl[(I_a+\omega I_b+\omega^2I_c)e^{i\omega_0t}+(\bar I_a+\omega\bar I_b+\omega^2\bar I_c)e^{-i\omega_0t}\Bigr].
$$

前一项逆时针转，后一项顺时针转。代入$\vb p$，前一个括号是${1+\omega^3+\omega^3=3}$。后一个括号里，电流取了共轭，成了$(1,\omega,\omega^2)$，所以得${1+\omega^2+\omega^4=0}$。只剩前一项，磁场逆时针转。

代入$\vb n$，前一个括号是 0，后一个是 3，磁场顺时针转。代入$\vb z$，两个都是 0，没有磁场。

现在断掉$c$线，电流是$(1,-1,0)$。设它等于${x\vb z+y\vb p+w\vb n}$。算${I_a+\omega I_b+\omega^2I_c}$，由上面刚算的，只有$\vb p$那份留下来，得$3y$。

同样，${I_a+\omega^2I_b+\omega I_c}$只留下$3w$。三个直接相加留下$3x$。所以

$$
x=0,\qquad y=\frac{1-\omega}3,\qquad w=\frac{1-\omega^2}3 .
$$

$1,\omega,\omega^2$在单位圆上排成正三角形，边长是$\sqrt3$。所以${|y|=|w|=\frac1{\sqrt3}}$，正序和负序一样大。

两个磁场一样强，一个逆时针转，一个顺时针转。停着的转子从两边看一模一样，两边的拉力正好抵消，所以起动不了。拨一把以后，转子跟着其中一个，迎着另一个，两边就不再一样了。

转起来以后，两份电流能不能分开算？设转子匀速转，绕一圈处处一样。转子上没有哪一处特别，把三个线圈轮换一格，整台机器还是和原来一样。所以电压怎样由电流定，是一个$3\times3$的矩阵，它和轮换交换。

三份两两不:term[等价]{id="math.representation-theory.equivalent-representations"}（equivalent），所以这个矩阵在每一份上只是乘一个数，九个数剩三个。

**白话**：断一根线，不是少了三分之一的力，而是多出一个往回转的磁场。三份电流在对称的机器里互不相干，工程师一份一份算完，再加起来。

## 常见误区

- 「和一个:term[表示]{id="math.representation-theory.representation"}（representation）里每个矩阵都交换的，一定是一个数乘单位矩阵。」要:term[不可约]{id="math.representation-theory.irreducible-representation"}（irreducible），还要用复数。可约时可以各份乘各的数，只许用实数时还会有转动。
- 「:term[交缠算子]{id="math.representation-theory.intertwiner"}（intertwining operator）不是零就可逆。」两头都不可约才对。四个数求平均，就既不是零，也不可逆。
