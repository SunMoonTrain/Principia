---
id: math.probability.multivariate-normal
title: |
  多元正态分布
goal: |
  会用均值向量和协方差矩阵写出多元正态分布，并知道它的线性变换仍是正态分布。
prerequisites: [math.probability.covariance, math.probability.normal-distribution, math.linear-algebra.quadratic-forms, math.vector-calculus.change-of-variables]
minutes: 60
summary: |
  $\vb Z$标准正态时，$\vb X=A\vb Z+\boldsymbol\mu$的协方差矩阵是$AA\T$，线性变换后仍是多元正态。
status: reviewed
---

## 这一节要回答的问题

一家工厂成对地加工孔和轴：先镗孔、量出孔径，再照这个孔径车配套的轴。孔径、轴径都有偏差，偶尔有轴装不进孔。改成把孔和轴分开堆放、随便各拿一个配装，两种零件各自的分布一点没变。装不进的却变成了原来的约三倍（例 2）。

单看每个零件的分布，看不出这件事，要看两者怎样一起变。几个零件的尺寸一起变时，该用什么样的分布来描述？它们的差、和又服从什么分布？

## 讲解

### 一起偏大、一起偏小

照孔径车出的轴，带着孔的那一份偏差，又多一份自己的。取两个:term[相互独立]{id="math.probability.independent-random-variables"}（independent）的随机变量（random variable）$Z_1$、$Z_2$，都服从:term[标准正态分布]{id="math.probability.standard-normal-distribution"}（standard normal distribution）。设${0<\rho<1}$，令

$$
X_1=Z_1,\qquad X_2=\rho Z_1+\sqrt{1-\rho^2}\,Z_2 .
$$

$X_1$、$X_2$是折算过单位的孔径、轴径的偏差，$Z_1$是共有的那一份，这是设的模型。

两者共用$Z_1$，所以常常一起偏大、一起偏小。由[协方差与相关系数](lesson:math.probability.covariance#thm-covariance-formula)那一节的定理 4，独立的$Z_1$、$Z_2$乘上常数以后，:term[协方差]{id="math.probability.covariance"}（covariance）仍是$0$。再由那一节[和的方差那条定理](lesson:math.probability.covariance#thm-variance-of-sum)，$X_2$的:term[方差]{id="math.probability.variance"}（variance）是${\rho^2+(1-\rho^2)=1}$。

$X_1$、$X_2$的协方差照那一节的约定，按$(Z_1,Z_2)$的函数来求。两者的均值都是 0，由独立，${\E(Z_1Z_2)=0}$，所以协方差是${\E(X_1X_2)=\rho\E(Z_1^2)=\rho}$。:term[相关系数]{id="math.probability.correlation-coefficient"}（correlation coefficient）也是$\rho$。

把几个独立的标准正态用矩阵混起来，就是这一节的分布。

### 标准正态向量

[联合分布与边缘分布](lesson:math.probability.joint-distributions)只对两个随机变量定义了:term[联合密度]{id="math.probability.joint-density"}（joint probability density），这里先推广到$n$个。

::anchor{id="def-joint-density-n"}
同一个:term[样本空间]{id="math.probability.sample-space"}（sample space）上的$n$个随机变量$X_1,\dots,X_n$写成列向量$\vb X=(X_1,\dots,X_n)\T$，叫作$n$维随机向量（random vector）。设$f(x_1,\dots,x_n)$不取负值、处处连续。如果对每个$n$维长方体${[a_1,b_1]\times\cdots\times[a_n,b_n]}$，事件${\{a_1<X_1\le b_1,\ \dots,\ a_n<X_n\le b_n\}}$的概率都等于$f$在这个长方体上的$n$重积分，就说$f$是$\vb X$的联合密度。

为什么这样定义：${n=2}$时，这是[联合分布与边缘分布](lesson:math.probability.joint-distributions#def-joint-density)那一节的定义里$f$处处连续的情形。那一节还允许$f$在有限条曲线上间断，常见误区里的例子就是这样，用的是那一节的定义。$n$重积分就是逐个变量地积。

读法：$f$乘上一个小长方体的体积，约是$\vb X$落在里面的概率。边界情况：${n=1}$时，它就是处处连续的:term[密度]{id="math.probability.probability-density"}（probability density）。

$X_1,\dots,X_n$:term[相互独立]{id="math.probability.independent-random-variables"}、各有处处连续的密度时，各自的密度之积是它们的联合密度。反过来，联合密度能写成各自的密度之积，它们就相互独立。${n=2}$时，这两条是[判定独立的那条定理](lesson:math.probability.joint-distributions#thm-independence-criteria)的 (3)、(2)，一般的$n$照样成立，这里不证。

::anchor{id="def-standard-normal-vector"}
设$Z_1,\dots,Z_n$相互独立，都服从$N(0,1)$，则${\vb Z=(Z_1,\dots,Z_n)\T}$叫作$n$维标准正态向量（standard normal vector）。

由上面说的乘积和独立的关系，它的联合密度是$n$个$\varphi(z_i)$之积。记$|\vb z|$为$\vb z$的长度，

$$
\varphi_n(\vb z)=\frac1{(2\pi)^{n/2}}e^{-(z_1^2+\cdots+z_n^2)/2}=\frac1{(2\pi)^{n/2}}e^{-|\vb z|^2/2} .
$$

读法：密度只和点到原点的距离有关。${n=2}$时，密度相等的点连成同心圆。为什么从它出发：各分量互不相干，又最简单。边界情况：${n=1}$时，它就是一个服从$N(0,1)$的随机变量。

### 多元正态分布

::anchor{id="def-multivariate-normal"}
设$\vb Z$是$n$维标准正态向量，$A$是$n$阶实矩阵，$\boldsymbol\mu$是$n$维列向量。随机向量${\vb X=A\vb Z+\boldsymbol\mu}$的分布叫作:term[多元正态分布]{id="math.probability.multivariate-normal-distribution"}（multivariate normal distribution），说$\vb X$服从多元正态分布。${n=2}$时也叫二元正态分布（bivariate normal distribution）。$A$不可逆时，说这个分布是退化的（degenerate）。

读法：$X_i$是$a_{i1}Z_1+\cdots+a_{in}Z_n$再加上$\mu_i$。每个分量都是同一组独立标准正态的一次式，系数是$A$的第$i$行。为什么这样定义：开头的模型正是${\boldsymbol\mu=\vb 0}$、

$$
A=\begin{pmatrix}1&0\\ \rho&\sqrt{1-\rho^2}\end{pmatrix}
$$

的二元正态。共用的$Z_1$让两个分量相关，系数定下相关得多紧。

边界情况：${n=1}$时${X=aZ+\mu}$。${a>0}$时，由[正态分布](lesson:math.probability.normal-distribution#thm-from-standard-normal)那一节的推论，它服从$N(\mu,a^2)$。${a<0}$时也是，见那一节第 5 题。${a=0}$时$X$恒等于$\mu$。

照[正态分布](lesson:math.probability.normal-distribution#def-normal-distribution)的定义，$\sigma$要大于$0$。常数没有:term[密度]{id="math.probability.probability-density"}，不算服从:term[正态分布]{id="math.probability.normal-distribution"}（normal distribution）。所以这一节说「服从多元正态分布」时包括退化的情形，常数也算在内。说「服从正态分布」仍照原来的定义。

### 均值向量和协方差矩阵

[协方差与相关系数](lesson:math.probability.covariance#def-covariance)一节只对两个都是离散型、或有:term[联合密度]{id="math.probability.joint-density"}的一对定义了:term[协方差]{id="math.probability.covariance"}。多元正态的两个分量可能没有联合密度，如${X_2=2X_1}$。它们都是$\vb Z$的函数，协方差照那一节的约定，按$\vb Z$的函数来求，二重积分换成$n$重积分。:term[期望的线性性]{id="math.probability.linearity-of-expectation"}（linearity of expectation）和协方差的展开照样成立，这里不证。

::anchor{id="def-mean-vector"}
设随机向量$\vb X$的各分量都有:term[期望]{id="math.probability.expectation"}（expectation），${\E(\vb X)=\bigl(\E(X_1),\dots,\E(X_n)\bigr)\T}$叫作它的均值向量（mean vector）。

读法：把各分量的期望排成一列。为什么这样定义：由定理 1，多元正态的均值向量正是定义里的$\boldsymbol\mu$，和一维时$N(\mu,\sigma^2)$的$\mu$一样。边界情况：${n=1}$时，它就是期望。

::anchor{id="def-covariance-matrix"}
设随机向量$\vb X$的各分量都有:term[方差]{id="math.probability.variance"}，每两个分量的协方差都有定义，以$\Cov(X_i,X_j)$为第$i$行第$j$列元素的$n$阶矩阵叫作$\vb X$的:term[协方差矩阵]{id="math.probability.covariance-matrix"}（covariance matrix），常记作$\Sigma$。

$\Sigma$是大写的希腊字母西格玛，不是求和号$\sum$。为什么这样定义：$n$个分量两两之间怎样一起变，一张表全记下了。对角线上是${\Cov(X_i,X_i)=\Var(X_i)}$。边界情况：分量两两:term[不相关]{id="math.probability.uncorrelated"}（uncorrelated）时，$\Sigma$是对角矩阵（diagonal matrix）。

::anchor{id="thm-mvn-moments"}
**定理 1**　设${\vb X=A\vb Z+\boldsymbol\mu}$服从:term[多元正态分布]{id="math.probability.multivariate-normal-distribution"}，则$\E(\vb X)=\boldsymbol\mu$，协方差矩阵$\Sigma=AA\T$。$\Sigma$是对称矩阵（symmetric matrix），并且半正定（positive semidefinite）：对每个$n$维列向量$\vb v$，${\vb v\T\Sigma\vb v=|A\T\vb v|^2\ge0}$。

:::proof
**证明思路**：每个$Z_k$的期望是$0$，由线性性，${\E(X_i)=\mu_i}$。乘开得

$$
(X_i-\mu_i)(X_j-\mu_j)=\sum_{k=1}^n\sum_{l=1}^na_{ik}a_{jl}Z_kZ_l .
$$

${k\ne l}$时，$Z_k$、$Z_l$独立。由[乘积的期望拆得开那条定理](lesson:math.probability.covariance#thm-independent-product)，${\E(Z_kZ_l)=0}$。${k=l}$时${\E(Z_k^2)=1}$。所以${\Cov(X_i,X_j)=\sum_ka_{ik}a_{jk}}$，正是$AA\T$的$(i,j)$元。

最后，${\vb v\T AA\T\vb v=(A\T\vb v)\T(A\T\vb v)}$。
:::

读法：$A$的两行的点积，就是对应的两个分量的协方差。$\vb v\T\Sigma\vb v$正是一次式$\vb v\T\vb X$的方差，所以不会是负的。

边界情况：$\Sigma$可以不可逆。$A$的第二行是第一行的 2 倍、${\boldsymbol\mu=\vb 0}$时，${X_2=2X_1}$。这时$\Sigma$的行列式是$0$。

### 密度

::anchor{id="thm-mvn-density"}
**定理 2**　设${\vb X=A\vb Z+\boldsymbol\mu}$服从:term[多元正态分布]{id="math.probability.multivariate-normal-distribution"}，:term[协方差矩阵]{id="math.probability.covariance-matrix"}$\Sigma$可逆（invertible）。记${q(\vb x)=(\vb x-\boldsymbol\mu)\T\Sigma^{-1}(\vb x-\boldsymbol\mu)}$，则$\vb X$有:term[联合密度]{id="math.probability.joint-density"}$f(\vb x)=\frac{e^{-q(\vb x)/2}}{(2\pi)^{n/2}\sqrt{\det\Sigma}}$。

:::proof
**证明思路**：只看${n=2}$，由[乘积的行列式](lesson:math.linear-algebra.determinant-properties#thm-det-product)和[转置不变](lesson:math.linear-algebra.determinant-properties#thm-det-transpose)，${\det\Sigma=(\det A)^2}$，所以$A$可逆。取矩形$R$，它在映射${\vb x\mapsto A^{-1}(\vb x-\boldsymbol\mu)}$下的像$E$是一个平行四边形。${\vb X\in R}$就是${\vb Z\in E}$。照[联合分布与边缘分布](lesson:math.probability.joint-distributions)里区域上的公式，这个概率是$\varphi_2$在$E$上的积分。

换元${\vb z=A^{-1}(\vb x-\boldsymbol\mu)}$把$R$一对一地变成$E$。它的偏导数都是常数，$\varphi_2$又连续，合[重积分的换元公式](lesson:math.vector-calculus.change-of-variables#thm-change-of-variables)（change of variables formula）的条件。雅可比行列式（Jacobian determinant）是$\det A^{-1}$，绝对值是$\frac1{\sqrt{\det\Sigma}}$。

由[转置的运算律](lesson:math.linear-algebra.matrix-inverse#thm-transpose-laws)和[逆矩阵的运算律](lesson:math.linear-algebra.matrix-inverse#thm-inverse-laws)，${(A^{-1})\T A^{-1}=(AA\T)^{-1}=\Sigma^{-1}}$。所以${|\vb z|^2=q(\vb x)}$。换元以后，$\varphi_2$在$E$上的积分正是$f$在矩形上的积分。一般的$n$要用$n$个变量的换元公式，这里不证。
:::

读法：:term[密度]{id="math.probability.probability-density"}只通过$q(\vb x)$依赖$\vb x$。分母里的$\sqrt{\det\Sigma}$，就是$A$把面积放大的倍数。$f$处处连续、处处为正，合联合密度的约定。

取${n=2}$、${\boldsymbol\mu=\vb 0}$，设$\Sigma^{-1}$的对角元是 2、另两个元是 1。这时$\frac12q(\vb x)$正是${x^2+xy+y^2}$。[重积分的换元与雅可比行列式](lesson:math.vector-calculus.change-of-variables)第 6 题算出的$\frac{2\pi}{\sqrt3}$，就是这时的$2\pi\sqrt{\det\Sigma}$。

由定理 2，$\Sigma$可逆时，$\vb X$落在每个长方体里的概率只由均值向量和协方差矩阵定，和取哪个$A$无关。$\Sigma$不可逆时这也对，${n=2}$的证明见第 5 题，一般的$n$这里不证。所以均值向量为$\boldsymbol\mu$、协方差矩阵为$\Sigma$的多元正态分布记作$N(\boldsymbol\mu,\Sigma)$。

边界情况：$\Sigma$不可逆时没有联合密度。这时有${\vb v\ne\vb 0}$使${\Sigma\vb v=\vb 0}$。于是${|A\T\vb v|^2=\vb v\T\Sigma\vb v=0}$，${\vb v\T\vb X=\vb v\T\boldsymbol\mu}$恒成立。

${n=2}$时，$\vb X$总落在一条直线上。可有联合密度时，落在直线上的概率是$0$：直线的每一段都能用面积任意小的长条盖住。一般的$n$时，$\vb X$总落在${\{\vb x:\ \vb v\T\vb x=\vb v\T\boldsymbol\mu\}}$里，没有联合密度的道理一样，这里不证。

所以直接用密度来定义，只管得到$\Sigma$可逆的情形，用$A\vb Z+\boldsymbol\mu$定义，退化的也管得到。

### 转一转、合一合

::anchor{id="thm-rotation-invariance"}
**推论**　设$\vb Z$是$n$维标准正态向量，$Q$是$n$阶正交矩阵（orthogonal matrix），则$Q\vb Z$也是$n$维标准正态向量。

:::proof
**证明思路**：$Q\vb Z$的:term[协方差矩阵]{id="math.probability.covariance-matrix"}是${QQ\T=I}$，可逆。由定理 2，$Q\vb Z$的:term[联合密度]{id="math.probability.joint-density"}是$\varphi_n$，和$\vb Z$的一样。对其余变量积分，各分量的:term[密度]{id="math.probability.probability-density"}都是$\varphi$（${n=2}$时由[边缘分布](lesson:math.probability.joint-distributions#def-marginal)的定义和[钟形下的面积](lesson:math.probability.normal-distribution#thm-bell-area)）。所以$\varphi_n$是各分量的密度之积，由上面说的乘积和独立的关系，各分量:term[相互独立]{id="math.probability.independent-random-variables"}、都服从$N(0,1)$。
:::

读法：标准正态向量绕原点转一转，或者照一面镜子，分布不变。原因是它的密度只看离原点多远，而正交变换（orthogonal transformation）不改变长度。

::anchor{id="thm-mvn-combination"}
**定理 3**　设$\vb Z$是$n$维标准正态向量，$\vb c$是$n$维列向量，$m$是常数。${\vb c\ne\vb 0}$时，$\vb c\T\vb Z+m$服从$N(m,|\vb c|^2)$；${\vb c=\vb 0}$时，它恒等于$m$。

:::proof
**证明思路**：记${\vb u=\vb c/|\vb c|}$。照[基总是存在](lesson:math.linear-algebra.basis-dimension#thm-basis-exists)的证明，从$\vb u$开始逐个添向量，扩充成$\R^n$的一组基。再做[施密特正交化](lesson:math.linear-algebra.gram-schmidt#thm-gram-schmidt)（Gram-Schmidt process），第一步只把单位向量（unit vector）$\vb u$除以它的长度 1。这样得到以$\vb u$打头的正交规范基（orthonormal basis）。

以它们为各列得正交矩阵$P$，取${Q=P\T}$。$Q$也是正交矩阵，第一行是$\vb u\T$。$Q\vb Z$的第一个分量是$\vb u\T\vb Z$，由推论，它服从$N(0,1)$。于是${\vb c\T\vb Z+m=m+|\vb c|\,\vb u\T\vb Z}$，由[正态分布](lesson:math.probability.normal-distribution#thm-from-standard-normal)那一节的推论，它服从$N(m,|\vb c|^2)$。
:::

读法：独立标准正态的一次式还服从:term[正态分布]{id="math.probability.normal-distribution"}，:term[方差]{id="math.probability.variance"}是系数的平方和。

::anchor{id="thm-mvn-linear"}
**定理 4**　设$\vb X$服从$N(\boldsymbol\mu,\Sigma)$。(1) $B$是$n$阶矩阵、$\vb d$是$n$维列向量时，$B\vb X+\vb d$服从$N(B\boldsymbol\mu+\vb d,\ B\Sigma B\T)$。(2) $\vb b$是$n$维列向量、$d$是常数时，$\vb b\T\vb X+d$的均值是$\vb b\T\boldsymbol\mu+d$，方差是$\vb b\T\Sigma\vb b$。这个方差大于$0$时，它服从正态分布；等于$0$时，它恒为常数。

:::proof
**证明思路**：设${\vb X=A\vb Z+\boldsymbol\mu}$，${AA\T=\Sigma}$。(1) $B\vb X+\vb d$等于${(BA)\vb Z+(B\boldsymbol\mu+\vb d)}$，照定义是多元正态，再由定理 1 求均值和协方差矩阵。(2) $\vb b\T\vb X+d$等于${(A\T\vb b)\T\vb Z+(\vb b\T\boldsymbol\mu+d)}$。而${|A\T\vb b|^2=\vb b\T\Sigma\vb b}$，用定理 3。
:::

读法：多元正态经过线性变换还是多元正态。每个分量、分量的每个一次式都服从正态分布，方差为$0$的除外，那时是常数。

### 不相关与独立

::anchor{id="thm-mvn-uncorrelated"}
**定理 5**　设$\vb X$服从$N(\boldsymbol\mu,\Sigma)$，$\Sigma$是对角矩阵，对角元$\sigma_1^2,\dots,\sigma_n^2$都大于$0$。则$X_1,\dots,X_n$:term[相互独立]{id="math.probability.independent-random-variables"}，$X_i$服从$N(\mu_i,\sigma_i^2)$。

:::proof
**证明思路**：$\Sigma^{-1}$是对角矩阵，对角元是$\frac1{\sigma_i^2}$。代入定理 2，$q(\vb x)$拆成$n$个平方项之和，:term[联合密度]{id="math.probability.joint-density"}拆成$n$个正态:term[密度]{id="math.probability.probability-density"}之积。${n=2}$时，对一个变量积分，由[钟形下的面积](lesson:math.probability.normal-distribution#thm-bell-area)得出:term[边缘密度]{id="math.probability.marginal-distribution"}（marginal density）。再用判定独立的那条定理的 (2)，一般的$n$用上面说的乘积和独立的关系。
:::

读法：多元正态的分量两两:term[不相关]{id="math.probability.uncorrelated"}，就相互独立。

条件是$\vb X$合起来服从多元正态。只知道$X_1$、$X_2$各自服从:term[正态分布]{id="math.probability.normal-distribution"}、又不相关，推不出它们独立，第 8 题造一个例子。

边界情况：对角元有$0$时，那个分量恒为常数。常数落在一个区间里的事件不是$\varnothing$就是$\Omega$，和什么事件都独立。所以${n=2}$时，$\Sigma$是对角矩阵就够了，一般的$n$这里不证。

${n=2}$时把密度具体写开，见[二元正态分布与回归](lesson:math.probability.bivariate-normal)。

## 几何图像

![左右两幅坐标图，坐标轴都从 −3 画到 3。左图标题 ρ = 0，画两个同心圆，半径 1 和 2。右图标题 ρ = 0.6，画两个斜放的同心椭圆，长轴沿 y = x 方向，内圈长半轴约 1.26、短半轴约 0.63，外圈是内圈的 2 倍；两条虚线分别沿 y = x 和 y = −x，是椭圆的长轴、短轴所在的直线，标着主轴。](ellipses.svg)

两幅都画均值向量为$\vb 0$的:term[二元正态分布]{id="math.probability.multivariate-normal-distribution"}，内圈、外圈分别是${q(\vb x)=1}$、${q(\vb x)=4}$的等密度线。定理 2 的证明里${|\vb z|^2=q(\vb x)}$，所以等密度线正是$\vb Z$的同心圆经$A$变过去的像。左边${\Sigma=I}$，等密度线就是半径 1、2 的圆。右边的:term[协方差矩阵]{id="math.probability.covariance-matrix"}是

$$
\Sigma=\begin{pmatrix}1&0.6\\ 0.6&1\end{pmatrix} .
$$

两个分量的:term[相关系数]{id="math.probability.correlation-coefficient"}是 0.6。取$D$为对角元是$\sqrt{1.6}$、$\sqrt{0.4}$的对角矩阵。$Q$为逆时针转$45^\circ$的正交矩阵，令${A=QD}$。可以验算${AA\T=\Sigma}$。

左图的内圈先被$D$沿坐标轴伸缩，成为半轴约 1.26、0.63 的椭圆。再被$Q$转过去，长轴就沿直线${y=x}$。两条虚线是它的主轴（principal axes），即长轴、短轴所在的直线。外圈的半轴是内圈的 2 倍。

## 例题

### 例 1　手机定位的误差圆

手机里的全球定位系统（Global Positioning System，GPS）报出的位置，和真位置之间有误差。设东西、南北两个方向的误差$X$、$Y$（米）:term[相互独立]{id="math.probability.independent-random-variables"}，都服从$N(0,\sigma^2)$，这是设的模型。实际的接收机，两个方向的误差常常不一样大，也可能相关。

落点离真位置的距离记作${R=\sqrt{X^2+Y^2}}$。求${P(R\le r)}$，再求半数落点落在多大的圆里。

**为什么想到这么做**：$\frac X\sigma$落在一个区间里，就是$X$落在另一个区间里。$Y$也一样，所以$\frac X\sigma$、$\frac Y\sigma$也相互独立。$(X,Y)$是二维标准正态向量乘上$\sigma$。它的:term[联合密度]{id="math.probability.joint-density"}只看离原点多远，在圆盘上积分，换成极坐标（polar coordinates）最方便。

**推导**：由定理 2，$(X,Y)$的联合密度是$\frac1{2\pi\sigma^2}e^{-(x^2+y^2)/(2\sigma^2)}$。圆盘由上下两个半圆围成，由[极坐标下的二重积分](lesson:math.vector-calculus.polar-double-integrals#thm-polar)，

$$
P(R\le r)=\int_0^{2\pi}\!\!\int_0^r\frac1{2\pi\sigma^2}e^{-s^2/(2\sigma^2)}\,s\,\dd s\,\dd\theta=1-e^{-r^2/(2\sigma^2)} .
$$

令它等于$\frac12$，得${r=\sigma\sqrt{2\ln2}\approx1.177\sigma}$。

这个半径叫作圆概率误差（circular error probable），接收机的说明书常用它标定位精度。$\sigma$是一个方向上的误差的:term[标准差]{id="math.probability.standard-deviation"}（standard deviation），半数落点所在的圆，半径约是它的$1.18$倍。

### 例 2　成对配装的孔和轴

设开头那家工厂里一对的孔径$H$和轴径$S$（毫米）服从:term[二元正态分布]{id="math.probability.multivariate-normal-distribution"}，数都是设的。两者的:term[标准差]{id="math.probability.standard-deviation"}分别是 0.03、0.04，:term[相关系数]{id="math.probability.correlation-coefficient"}是 0.375，平均间隙${\E(H-S)=0.09}$。间隙${H-S<0}$时，轴装不进孔。

成对配装时，装不进的概率是多少？改成随便各拿一个配装，孔径、轴径的分布都不变，只是两者:term[相互独立]{id="math.probability.independent-random-variables"}了。这个概率变成多少？给${\Phi(1.8)\approx0.9641}$，${\Phi(2.25)\approx0.9878}$。

**为什么想到这么做**：装不进就是一次式$H-S$小于 0。由定理 4 的 (2)，它服从:term[正态分布]{id="math.probability.normal-distribution"}，只要求出均值和:term[方差]{id="math.probability.variance"}。两种配法只差在:term[协方差]{id="math.probability.covariance"}上。

**推导**：成对配装时，由相关系数的定义，${\Cov(H,S)=0.375\times0.03\times0.04}$。取${\vb b=(1,-1)\T}$，$H-S$的均值是 0.09。记$(H,S)$的:term[协方差矩阵]{id="math.probability.covariance-matrix"}为$\Sigma$，方差是

$$
\vb b\T\Sigma\vb b=0.03^2+0.04^2-2\times0.375\times0.03\times0.04=0.0016 ,
$$

标准差是 0.04。方差的算法和[协方差与相关系数](lesson:math.probability.covariance)第 4 题一样。:term[标准化]{id="math.probability.standardization"}（standardization）以后，${P(H-S<0)=\Phi(-2.25)=1-\Phi(2.25)\approx0.0122}$。

随便配装时，孔径、轴径标准化以后的$Z_1$、$Z_2$也相互独立，道理和例 1 一样。$(H,S)$是它们的一次式，仍服从二元正态，协方差是 0。同样的算法给出方差${0.0009+0.0016=0.0025}$，标准差是 0.05，概率是${1-\Phi(1.8)\approx0.0359}$。

平均间隙不变，标准差只从 0.04 变成 0.05，装不进的却成了约三倍。0 离平均间隙从 2.25 个标准差缩到 1.8 个，正态分布的尾巴在这一段降得很快。

## 常见误区

- 「$X$、$Y$各自服从:term[正态分布]{id="math.probability.normal-distribution"}，$(X,Y)$就服从:term[二元正态分布]{id="math.probability.multivariate-normal-distribution"}。」不对：设$(X,Y)$的:term[联合密度]{id="math.probability.joint-density"}在第一、三象限是${2\varphi(x)\varphi(y)}$，在第二、四象限是$0$。对$y$积分，$X$的:term[边缘密度]{id="math.probability.marginal-distribution"}是$\varphi(x)$。$Y$也一样，两者都服从$N(0,1)$。

  可$(X,Y)$落在第二象限里一个正方形中的概率是$0$。要是二元正态，$\Sigma$可逆时:term[密度]{id="math.probability.probability-density"}处处为正，这个概率是正的。$\Sigma$不可逆时$(X,Y)$总落在一条直线上，可有联合密度时这样的概率是$0$。两头都矛盾。
