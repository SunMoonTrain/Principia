---
id: math.probability.bivariate-normal
title: |
  二元正态分布与回归
goal: |
  会写出二元正态分布的密度和条件分布，并用它解释向平均回归。
prerequisites: [math.probability.multivariate-normal, math.probability.conditional-expectation]
proofPolicy: sketch
minutes: 52
summary: |
  二元正态、${|\rho|<1}$时，给定${X=x}$的$Y$仍是正态，条件期望落在回归线上。
status: reviewed
---

## 这一节要回答的问题

1886 年，英国的高尔顿（Galton）发表了约两百个家庭里父母和成年子女的身高。父母特别高的，子女平均也偏高，却没有父母那么高。父母特别矮的，子女平均也没有那么矮。他把这种现象叫作向平庸回归（regression towards mediocrity），今天叫作向平均回归。

是遗传里有一种力，把子女往平均拉吗？要是这样，过上几代，人的身高岂不是越来越整齐？

## 讲解

### 二元正态的密度

[多元正态分布](lesson:math.probability.multivariate-normal#def-multivariate-normal)一节里，二维的$A\vb Z+\boldsymbol\mu$服从的分布叫作:term[二元正态分布]{id="math.probability.multivariate-normal-distribution"}（bivariate normal distribution）。这一节专讲它，两个分量记作$X$、$Y$。设$\sigma_1$、$\sigma_2$都大于 0，${-1\le\rho\le1}$，取

$$
A=\begin{pmatrix}\sigma_1&0\\ \rho\sigma_2&\sigma_2\sqrt{1-\rho^2}\end{pmatrix} .
$$

由那一节的[定理 1](lesson:math.probability.multivariate-normal#thm-mvn-moments)，$A\vb Z+\boldsymbol\mu$的:term[协方差矩阵]{id="math.probability.covariance-matrix"}（covariance matrix）和它的行列式是

$$
\Sigma=AA\T=\begin{pmatrix}\sigma_1^2&\rho\sigma_1\sigma_2\\ \rho\sigma_1\sigma_2&\sigma_2^2\end{pmatrix},\qquad \det\Sigma=\sigma_1^2\sigma_2^2(1-\rho^2) .
$$

所以两个分量的:term[标准差]{id="math.probability.standard-deviation"}（standard deviation）是$\sigma_1$、$\sigma_2$，:term[协方差]{id="math.probability.covariance"}（covariance）是$\rho\sigma_1\sigma_2$。任给这样的三个数，二元正态分布都取得到。均值向量$\boldsymbol\mu$也可以任取，记作$(\mu_1,\mu_2)\T$。

${|\rho|<1}$时${\det\Sigma>0}$。由那一节的[定理 2](lesson:math.probability.multivariate-normal#thm-mvn-density)，这时$(X,Y)$有:term[联合密度]{id="math.probability.joint-density"}（joint probability density），$\rho$正是两者的:term[相关系数]{id="math.probability.correlation-coefficient"}（correlation coefficient）。由[二阶矩阵的逆](lesson:math.linear-algebra.matrix-inverse#thm-two-by-two)求出$\Sigma^{-1}$，代入定理 2。记${u=\frac{x-\mu_1}{\sigma_1}}$、${v=\frac{y-\mu_2}{\sigma_2}}$，得

$$
f(x,y)=\frac1{2\pi\sigma_1\sigma_2\sqrt{1-\rho^2}}\exp\Bigl(-\frac{u^2-2\rho uv+v^2}{2(1-\rho^2)}\Bigr) .
$$

${\rho=\pm1}$时${\det\Sigma=0}$，分布是退化的。那一节说过，这时$(X,Y)$总落在一条直线上，没有联合密度。这一节下面都设${|\rho|<1}$。

:term[密度]{id="math.probability.probability-density"}（probability density）相等的点满足$q$等于常数，$q$是定理 2 里的二次式，这里就是$\frac{u^2-2\rho uv+v^2}{1-\rho^2}$。$A$可逆。${\vb w\ne\vb 0}$时${\vb w\T\Sigma^{-1}\vb w=|A^{-1}\vb w|^2>0}$，所以这个二次式是正定（positive definite）的二次型（quadratic form）。

由[主轴定理](lesson:math.linear-algebra.quadratic-forms#thm-principal-axes)（principal axis theorem），等密度线是椭圆，主轴（principal axes）沿$\Sigma^{-1}$的特征向量（eigenvector）。它们也是$\Sigma$的特征向量，两个矩阵对应的特征值（eigenvalue）互为倒数。

取均值都是 0、${\sigma_1=\sigma_2=1}$。这时$(1,1)$是$\Sigma$的特征向量，对应的特征值是$1+\rho$。$\Sigma$的另一个特征向量是$(1,-1)$，特征值是$1-\rho$。等密度线${q=k^2}$沿这两个方向的半轴是$k\sqrt{1+\rho}$、$k\sqrt{1-\rho}$。

${\rho>0}$时椭圆的长轴沿直线${y=x}$，$\rho$越接近 1 越扁。${\rho<0}$时长轴沿${y=-x}$。${\rho=0}$时等密度线是圆。

### 最好的直线

回到高尔顿的问题：知道了父母的身高，怎样猜子女的身高？设父母两人身高的平均和子女的身高服从:term[二元正态分布]{id="math.probability.multivariate-normal-distribution"}。两者都:term[标准化]{id="math.probability.standardization"}（standardization）以后记作$X$、$Y$。

由[多元正态分布](lesson:math.probability.multivariate-normal#thm-mvn-linear)一节线性变换那条定理的 (1)，$(X,Y)$仍服从二元正态分布。标准化使${\mu_1=\mu_2=0}$，${\sigma_1=\sigma_2=1}$。由[协方差与相关系数](lesson:math.probability.covariance#def-correlation-coefficient)一节，换单位、换零点，$\rho$都不变。

用一条直线$a+bX$去猜$Y$，猜错的量是${Y-a-bX}$。猜得好不好，用${\E\bigl((Y-a-bX)^2\bigr)}$来量，越小越好。记${W=Y-bX}$。由线性变换那条定理的 (2)，$W$的均值是$0$，:term[方差]{id="math.probability.variance"}（variance）是${1-2b\rho+b^2}$。

这个方差等于${(b-\rho)^2+1-\rho^2}$。由多元正态分布那一节的定理 2，$(X,Y)$有:term[联合密度]{id="math.probability.joint-density"}。照[协方差与相关系数](lesson:math.probability.covariance#thm-linearity-density)一节的定理 2，展开${(W-a)^2}$、逐项求:term[期望]{id="math.probability.expectation"}（expectation），得

$$
\E\bigl((W-a)^2\bigr)=\Var(W)+\bigl(\E(W)-a\bigr)^2 .
$$

这和[方差与标准差](lesson:math.probability.variance)第 7 题（1）的算法一样，那里是离散型。

所以先取${a=\E(W)=0}$，再选$b$使$\Var(W)$最小。${\Var(W)=(b-\rho)^2+1-\rho^2}$在${b=\rho}$时最小。最好的直线是${y=\rho x}$，平均平方误差是${1-\rho^2}$。父母比平均高 2 个:term[标准差]{id="math.probability.standard-deviation"}的，子女就猜高出$2\rho$个标准差，不到 2 个。

不标准化时，同样记${W=Y-bX}$，它的方差是

$$
\Var(W)=\sigma_2^2-2b\rho\sigma_1\sigma_2+b^2\sigma_1^2=\sigma_1^2\Bigl(b-\rho\frac{\sigma_2}{\sigma_1}\Bigr)^2+\sigma_2^2(1-\rho^2) .
$$

所以${b=\rho\frac{\sigma_2}{\sigma_1}}$，${a=\E(W)=\mu_2-b\mu_1}$。求最好的直线，用到的只是$X$、$Y$的均值、方差和:term[协方差]{id="math.probability.covariance"}。

::anchor{id="def-regression-line"}
设$(X,Y)$服从二元正态分布，均值是$\mu_1$、$\mu_2$，标准差$\sigma_1$、$\sigma_2$都大于$0$，:term[相关系数]{id="math.probability.correlation-coefficient"}${|\rho|<1}$。直线${y=\mu_2+\rho\frac{\sigma_2}{\sigma_1}(x-\mu_1)}$叫作$Y$对$X$的:term[回归线]{id="math.probability.regression-line"}（regression line）。

读法：用$X$的一次式去猜$Y$，平均平方误差最小的就是它。它过点$(\mu_1,\mu_2)$，斜率是$\rho\frac{\sigma_2}{\sigma_1}$，最小的平均平方误差是${\sigma_2^2(1-\rho^2)}$。为什么叫这个名字：高尔顿正是用它来说子女向平均回归。

边界情况：${\rho<0}$时它向下斜。${\rho=0}$时它是水平线${y=\mu_2}$，用一次式猜，也不比只猜$\mu_2$好。

### 条件分布

最好的直线只是一次式里最好的。知道了${X=x}$，$Y$到底怎样分布？[条件分布与条件期望](lesson:math.probability.conditional-expectation#def-conditional-density)一节定义了:term[条件密度]{id="math.probability.conditional-distribution"}（conditional density），那里是给定$Y$看$X$。把角色对调，给定${X=x}$时，$Y$的条件密度是

$$
f_{Y\mid X}(y\mid x)=\frac{f(x,y)}{f_X(x)},\qquad f_X(x)>0 ,
$$

$f_X$是$X$的:term[边缘密度]{id="math.probability.marginal-distribution"}（marginal density）。那一节还提醒过，单独一个$x$处的条件密度，:term[联合分布]{id="math.probability.joint-distribution"}（joint distribution）本身定不下来。要么取在那里连续的:term[联合密度]{id="math.probability.joint-density"}，要么把各个$x$合起来用。这一节的$f$都取定理 2 给出的那一个，它处处连续，处处为正。

::anchor{id="thm-bvn-conditional"}
**定理**　设$(X,Y)$服从:term[二元正态分布]{id="math.probability.multivariate-normal-distribution"}，均值是$\mu_1$、$\mu_2$，:term[标准差]{id="math.probability.standard-deviation"}$\sigma_1$、$\sigma_2$都大于$0$，:term[相关系数]{id="math.probability.correlation-coefficient"}${|\rho|<1}$，$f$是[多元正态分布](lesson:math.probability.multivariate-normal#thm-mvn-density)一节定理 2 给出的联合密度。则对每个$x$，给定${X=x}$时$Y$的条件密度是${N\bigl(\mu_2+\rho\frac{\sigma_2}{\sigma_1}(x-\mu_1),\ \sigma_2^2(1-\rho^2)\bigr)}$的:term[密度]{id="math.probability.probability-density"}。所以$Y$的:term[条件期望]{id="math.probability.conditional-expectation"}（conditional expectation）是${\E(Y\mid X=x)=\mu_2+\rho\frac{\sigma_2}{\sigma_1}(x-\mu_1)}$，落在:term[回归线]{id="math.probability.regression-line"}上。

:::proof
**证明思路**：配方，

$$
u^2-2\rho uv+v^2=(v-\rho u)^2+(1-\rho^2)u^2 .
$$

记${m=\mu_2+\rho\frac{\sigma_2}{\sigma_1}(x-\mu_1)}$，则${\sigma_2(v-\rho u)=y-m}$。代进二元正态的密度，$f(x,y)$拆成两个因子之积：

$$
f(x,y)=\frac{e^{-u^2/2}}{\sqrt{2\pi}\,\sigma_1}\cdot\frac1{\sqrt{2\pi}\,\sigma_2\sqrt{1-\rho^2}}\exp\Bigl(-\frac{(y-m)^2}{2\sigma_2^2(1-\rho^2)}\Bigr) .
$$

固定$x$，后一个因子正是${N\bigl(m,\ \sigma_2^2(1-\rho^2)\bigr)}$的密度。由[边缘分布](lesson:math.probability.joint-distributions#def-marginal)的定义，$f_X(x)$是$f(x,y)$对$y$的积分。由[钟形下的面积](lesson:math.probability.normal-distribution#thm-bell-area)，后一个因子积出$1$，所以$f_X(x)$就是前一个因子，处处为正。

两者相除就得到条件密度。由[正态分布](lesson:math.probability.normal-distribution#thm-normal-moments)那一节的定理 2，这个:term[正态分布]{id="math.probability.normal-distribution"}（normal distribution）的均值是$m$，这就是条件期望。
:::

读法：知道了${X=x}$，$Y$仍服从正态分布。它的中心挪到回归线上，标准差缩成原来的$\sqrt{1-\rho^2}$倍，缩多少和$x$无关。

边界情况：${\rho=0}$时，条件分布就是$Y$本来的分布$N(\mu_2,\sigma_2^2)$。知道了$X$也毫无用处。这和[多元正态分布](lesson:math.probability.multivariate-normal#thm-mvn-uncorrelated)一节的定理 5 一致：这时$X$、$Y$:term[相互独立]{id="math.probability.independent-random-variables"}（independent）。$|\rho|$越接近 1，条件分布越窄，$X$定下$Y$的部分越多。

所以对二元正态，回归线有两层意思：它是一次式里最好的猜法，也是条件期望。其实在处处连续的函数$g$里，用$g(X)$猜$Y$，也是取条件期望最好，证明见第 5 题。

### 向平均回归

把$X$、$Y$都:term[标准化]{id="math.probability.standardization"}，由上面的定理，${\E(Y\mid X=x)=\rho x}$。

::anchor{id="def-regression-to-mean"}
设$(X,Y)$服从:term[二元正态分布]{id="math.probability.multivariate-normal-distribution"}，$X$、$Y$都已标准化，:term[相关系数]{id="math.probability.correlation-coefficient"}${|\rho|<1}$。${x\ne0}$时${|\E(Y\mid X=x)|=|\rho x|<|x|}$：距离都按各自的:term[标准差]{id="math.probability.standard-deviation"}量，给定$X$离平均$|x|$个标准差，$Y$的:term[条件期望]{id="math.probability.conditional-expectation"}离平均更近。这叫作向平均回归（regression toward the mean）。

读法：$Y$的条件期望离平均的距离，只有$X$离平均的距离的$|\rho|$倍。为什么用条件期望来说：高尔顿说的子女平均偏高，正是给定父母平均身高时子女身高的条件期望。

边界情况：${\rho=0}$时，条件期望一下子回到平均。${\rho<0}$时，它落在平均的另一侧，离平均仍然更近。$|\rho|$越接近 1，回归得越少。

两者用同一种单位、不标准化时，就不一定回归了。例如${\rho=0.48}$、${\sigma_1=1.8}$、${\sigma_2=4}$时，:term[回归线]{id="math.probability.regression-line"}的斜率约是 1.07，大于 1。这时按原来的单位，$Y$的条件期望离平均，反倒比$X$的取值离平均更远。按各自的标准差量，前者仍只是后者的$0.48$倍，所以向平均回归要按各自的标准差来量。

定义里的${|\rho x|<|x|}$，没有用到任何把子女往平均拉的力，只用到${|\rho|<1}$。把$Y$拆成${\rho X}$和${Y-\rho X}$两部分。由线性变换那条定理，$X$和后一部分合起来仍服从二元正态分布。两者的:term[协方差]{id="math.probability.covariance"}是${\rho-\rho=0}$，后一部分的:term[方差]{id="math.probability.variance"}${1-\rho^2}$大于 0。

由[多元正态分布](lesson:math.probability.multivariate-normal#thm-mvn-uncorrelated)一节的定理 5，后一部分和$X$:term[相互独立]{id="math.probability.independent-random-variables"}，均值是 0。父母特别高的那些家庭里，这一部分仍然有高有低、平均为 0，子女的条件期望就只剩${\rho x}$。

所以向平均回归是相关不完全的结果，不是因果。两个量服从二元正态、又不完全相关，就会有它，用不着什么原因。

它说的是条件期望，不是每一个人。给定${X=x}$，$Y$仍然散开，标准差是$\sqrt{1-\rho^2}$。父母特别高的家庭里，也有子女比父母那一档还高的。

## 几何图像

![左右两幅坐标图，横轴从 −3 画到 3，纵轴从 −3.5 画到 3.5。左图标题是等密度椭圆，ρ = 0.6：两个斜放的同心椭圆，长轴沿 y = x 方向；两条虚线是主轴，沿 y = x 和 y = −x，标着主轴；一条强调色的直线过原点，斜率 0.6，标着回归线 y = 0.6x，它比主轴 y = x 平；回归线上有四个强调色的圆点，横坐标是 −2、−1、1、2，每个圆点处有一段强调色的竖直虚线，和椭圆相切。右图标题是给定 X = x 时 Y 的条件密度：同样的回归线，在横坐标 −1.5、0、1.5 三处各画一条朝右鼓出的钟形曲线，钟形的中心是回归线上的强调色圆点，三个钟形一样宽、一样高。](regression.svg)

两幅都画${\sigma_1=\sigma_2=1}$、均值都是$0$、${\rho=0.6}$的:term[二元正态分布]{id="math.probability.multivariate-normal-distribution"}。左幅是${q=1}$、${q=4}$两条等密度线。竖线截椭圆得到的弦，中点都在:term[回归线]{id="math.probability.regression-line"}上：固定$x$，$q$在${y=0.6x}$处最小。所以回归线经过椭圆上切线竖直的那些点（圆点），长轴经过的却是离中心最远的点。

右幅在${x=-1.5}$、$0$、$1.5$三处，把:term[条件密度]{id="math.probability.conditional-distribution"}横着画出来，横向的长短按同一比例。三个钟形的中心都在回归线上，宽窄都一样。

## 例题

### 例 1　高尔顿的中亲回归

高尔顿把女性的身高都乘上$1.08$，再拿父母的身高取平均，叫作中亲（mid-parent）的身高。他从数据里得出，中亲每比平均高$1$英寸，子女平均约高$\frac23$英寸。

设中亲身高$X$和子女身高$Y$（英寸）服从:term[二元正态分布]{id="math.probability.multivariate-normal-distribution"}，这是设的模型。中亲身高的:term[标准差]{id="math.probability.standard-deviation"}是$1.8$，子女身高的是$2.5$，这两个数也是设的。照这个模型，$X$、$Y$的:term[相关系数]{id="math.probability.correlation-coefficient"}是多少？中亲比平均高 3 英寸的家庭，子女身高的:term[条件期望]{id="math.probability.conditional-expectation"}比平均高多少，:term[条件分布]{id="math.probability.conditional-distribution"}的标准差是多少？

**为什么想到这么做**：高尔顿说的子女平均，在模型里就是给定${X=x}$时$Y$的条件期望。由讲解里条件分布的定理，它落在:term[回归线]{id="math.probability.regression-line"}上，所以$\frac23$就是回归线的斜率$\rho\frac{\sigma_2}{\sigma_1}$。

**推导**：由${\rho\times\frac{2.5}{1.8}=\frac23}$，得${\rho=\frac23\times\frac{1.8}{2.5}=0.48}$。中亲高出$3$英寸时，子女身高的条件期望比平均高${\frac23\times3=2}$英寸。由同一条定理，条件分布的标准差是

$$
2.5\sqrt{1-0.48^2}\approx2.19\ \text{英寸} .
$$

折成各自的标准差，中亲高出${\frac3{1.8}\approx1.67}$个，子女平均高出${\frac2{2.5}=0.8}$个，正是$0.48$倍。

**白话**：高尔顿的斜率$\frac23$是用英寸量的：中亲高 3 英寸的家庭，子女平均只高 2 英寸。讲解里的向平均回归按各自的标准差量，那样量是原来的 0.48 倍，回归了约一半。斜率$\frac23$比$0.48$大，是因为子女身高散得比中亲开：中亲是两个人的平均，散布小一些。

可同一档里子女仍散开约 2.2 英寸，比全体中亲的标准差 1.8 还大。回归说的是条件期望，各家的子女照样有高有矮。

### 例 2　几代以后会越来越整齐吗

开头的担心：每一代都向平均回归，几代以后，人的身高岂不是越来越整齐？设父亲的身高$X$服从$N(\mu,\sigma^2)$，成年儿子的身高是

$$
Y=\mu+\rho(X-\mu)+\sigma\sqrt{1-\rho^2}\,V ,
$$

其中$V$服从$N(0,1)$，和$X$:term[相互独立]{id="math.probability.independent-random-variables"}。${0<\rho<1}$，这是设的模型。儿子身高的分布是什么？给定父亲的身高时呢？

**为什么想到这么做**：要看的是儿子一代散得比父亲一代开还是窄。$Y$是两个独立的正态随机变量的一次式。把$X$:term[标准化]{id="math.probability.standardization"}，就能写成讲解开头$A\vb Z+\boldsymbol\mu$的样子，再用二元正态的结论。

**推导**：记${Z_1=\frac{X-\mu}\sigma}$，由[正态分布](lesson:math.probability.normal-distribution#thm-standardize-normal)那一节的定理 3，它服从$N(0,1)$。$Z_1$落在一个区间里，就是$X$落在另一个区间里。所以它和$V$也相互独立。于是$(Z_1,V)\T$是[标准正态向量](lesson:math.probability.multivariate-normal#def-standard-normal-vector)（standard normal vector），并且

$$
\begin{pmatrix}X\\ Y\end{pmatrix}=\begin{pmatrix}\sigma&0\\ \rho\sigma&\sigma\sqrt{1-\rho^2}\end{pmatrix}\begin{pmatrix}Z_1\\ V\end{pmatrix}+\begin{pmatrix}\mu\\ \mu\end{pmatrix} .
$$

这正是讲解开头的$A$，取${\sigma_1=\sigma_2=\sigma}$。所以$(X,Y)$服从:term[二元正态分布]{id="math.probability.multivariate-normal-distribution"}，两个分量的:term[标准差]{id="math.probability.standard-deviation"}都是$\sigma$，:term[相关系数]{id="math.probability.correlation-coefficient"}是$\rho$。由[多元正态分布](lesson:math.probability.multivariate-normal#thm-mvn-linear)一节线性变换那条定理的 (2)，$Y$服从$N(\mu,\sigma^2)$。由讲解里:term[条件分布]{id="math.probability.conditional-distribution"}的定理，给定${X=x}$时，$Y$服从${N\bigl(\mu+\rho(x-\mu),\ \sigma^2(1-\rho^2)\bigr)}$。

**白话**：$A$的第二行长度的平方是${\rho^2\sigma^2+(1-\rho^2)\sigma^2}$，儿子身高的:term[方差]{id="math.probability.variance"}由这两份合成。前一份是组间的，回归只管这一份。父亲身高相同的一组里，儿子的:term[条件期望]{id="math.probability.conditional-expectation"}向$\mu$收拢，各组之间的差距缩成原来的$\rho$倍。后一份是组内的方差，每一组里儿子的身高又散开。

这个模型把组内的方差设成了${(1-\rho^2)\sigma^2}$，两份加起来正好是$\sigma^2$，所以儿子一代仍是$N(\mu,\sigma^2)$。组内的方差设得小一些（仍大于 0），回归照样有，儿子一代就比父亲一代整齐。设得大一些，就更散。

所以开头那一问的答案是：单凭向平均回归，推不出越来越整齐，也推不出不会。一代一代方差不变，是另外加的假设。

## 常见误区

- 「:term[回归线]{id="math.probability.regression-line"}就是等密度椭圆的主轴。」不对：设两个均值都是$0$，${\sigma_1=\sigma_2}$，${0<|\rho|<1}$。这时主轴总沿${y=\pm x}$，回归线却是${y=\rho x}$，比主轴平，几何图像里看得出。主轴说的是椭圆朝哪个方向最长，回归线说的是用$X$猜$Y$时平均平方误差最小，两件事不同。
- 「向平均回归是父母影响子女的结果，所以只在从父母到子女这个方向上出现。」不对：把$X$、$Y$的角色对调，讲解里:term[条件分布]{id="math.probability.conditional-distribution"}的定理照样成立。给定${Y=y}$时，$X$的:term[条件期望]{id="math.probability.conditional-expectation"}是${\mu_1+\rho\frac{\sigma_1}{\sigma_2}(y-\mu_2)}$。

  :term[标准化]{id="math.probability.standardization"}以后，它是${\rho y}$：子女特别高的家庭，父母的平均也没有那么高。子女影响不了父母的身高，回归却照样出现。
