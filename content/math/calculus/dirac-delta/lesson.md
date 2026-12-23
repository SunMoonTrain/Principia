---
id: math.calculus.dirac-delta
title: |
  狄拉克 δ 函数
goal: |
  会把$\delta$函数理解成越来越窄的尖峰的极限，并用它的筛选性质计算积分。
prerequisites: [math.calculus.improper-integrals]
minutes: 25
summary: |
  $\delta$是面积为$1$的尖峰的极限；$\int f(x)\delta(x-a)\dd x=f(a)$。
status: reviewed
---

## 这一节要回答的问题

一根细棒的总质量是$1$，全部均匀地挤在原点附近长$\varepsilon$的一小段上。那一段上，每单位长度的质量（线密度）是$\frac1\varepsilon$，别处是$0$。把这一段压得越来越短，那里的线密度越来越大，总质量却始终是$1$。

压到最后，质量全部集中在原点这一点上，这时的线密度该怎样写？它在原点以外处处是$0$。可这样的普通函数，不管在原点取多大的值，积分都是$0$，不是$1$。质量到哪里去了？

## 讲解

### 越来越窄的尖峰

对${\varepsilon>0}$，记

$$
\delta_\varepsilon(x)=\begin{cases}\dfrac1\varepsilon, & |x|\le\dfrac\varepsilon2,\\[4pt] 0, & |x|>\dfrac\varepsilon2.\end{cases}
$$

它的图像是一个矩形尖峰，高$\frac1\varepsilon$，宽$\varepsilon$。开头那根细棒的线密度，正是这样的尖峰。

:term[反常积分]{id="math.calculus.improper-integral"}（improper integral）$\int_{-\infty}^{+\infty}\delta_\varepsilon(x)\,\dd x$其实只在$\bigl[-\frac\varepsilon2,\frac\varepsilon2\bigr]$上积，等于${\frac1\varepsilon\cdot\varepsilon=1}$。不管$\varepsilon$多小，尖峰和$x$轴围成的面积都是$1$。

$\varepsilon\to0^+$时，再一点一点地看：

- 取定一个${x\ne0}$。$\varepsilon$小于$2|x|$以后，尖峰就够不着它，${\delta_\varepsilon(x)=0}$。
- 在${x=0}$处，${\delta_\varepsilon(0)=\frac1\varepsilon}$，趋于:term[无穷大]{id="math.calculus.infinity"}（infinity）。

边界情况：能不能先在每一点取:term[极限]{id="math.calculus.limit"}（limit），再积分？不能。先取极限，得到的「函数」在${x\ne0}$处都是$0$。不管在$0$处补上什么值，它的积分都是$0$。

开头丢掉的质量，就丢在这一步。要留住面积$1$，得先积分，再取极限。

### 狄拉克$\delta$函数

::anchor{id="def-dirac-delta"}
尖峰$\delta_\varepsilon$在$\varepsilon\to0^+$时的:term[极限]{id="math.calculus.limit"}记作$\delta(x)$，叫作:term[狄拉克$\delta$函数]{id="math.calculus.dirac-delta"}（Dirac delta function），简称$\delta$函数。它不是逐点取值的普通函数，只有放在积分里才有意义：设$f$在包含$a$的一个开区间上:term[连续]{id="math.calculus.continuous"}（continuous），规定$\int_{-\infty}^{+\infty}f(x)\,\delta(x-a)\,\dd x$等于$\int_{-\infty}^{+\infty}f(x)\,\delta_\varepsilon(x-a)\,\dd x$在$\varepsilon\to0^+$时的极限。:term[积分区间]{id="math.calculus.interval-of-integration"}（interval of integration）换成$[p,q]$或$[p,+\infty)$，$a$又不是端点时，同样规定。

读法：看到$\delta$，就先换成尖峰$\delta_\varepsilon$，乘好、积好，最后让尖峰变窄。

为什么这样定义：质量集中在一点时，要算的是一段棒的总质量。锤子敲一下小球，要算的是小球一共得到多少速度。这些量都是积分。所以只要规定$\delta$在积分里是什么意思，不必说它在每一点取什么值。

狄拉克（Paul Dirac）在 1930 年出版的《量子力学原理》里就用了它，也说明它不是通常意义上的函数。

取${f=1}$，${a=0}$，得${\int_{-\infty}^{+\infty}\delta(x)\,\dd x=1}$。这就回答了开头的问题：质量全部集中在原点时，线密度写成$\delta(x)$，积分正是总质量$1$。

再看$[p,q]$不含$a$的情形。$\varepsilon$足够小以后，整个尖峰都在$[p,q]$外面，积分就是$0$。平时说「$\delta(x-a)$在${x\ne a}$处为$0$」，意思就是这个。

边界情况：$f$在$a$处间断时，极限可能随尖峰的形状变，见「常见误区」。

### 筛选性质

::anchor{id="thm-sifting"}
**定理（:term[筛选性质]{id="math.calculus.sifting-property"}，sifting property）**　设$f$在包含$a$的一个开区间上:term[连续]{id="math.calculus.continuous"}，则${\int_{-\infty}^{+\infty}f(x)\,\delta(x-a)\,\dd x=f(a)}$。:term[积分区间]{id="math.calculus.interval-of-integration"}换成$[p,q]$（${p<a<q}$）或$[p,+\infty)$（${p<a}$）时也一样。

读法：一个连续的函数乘上$\delta(x-a)$再积分，只要$a$在积分区间里面，得到的就是它在$a$处的值。

道理：$\varepsilon$足够小时，整个尖峰都落在这个开区间里，也落在积分区间里。尖峰以外:term[被积函数]{id="math.calculus.integrand"}（integrand）是$0$，所以

$$
\int_{-\infty}^{+\infty}f(x)\,\delta_\varepsilon(x-a)\,\dd x=\frac1\varepsilon\int_{a-\varepsilon/2}^{a+\varepsilon/2}f(x)\,\dd x .
$$

由:term[积分中值定理]{id="math.calculus.integral-mean-value-theorem"}（mean value theorem for integrals），右边等于$f(\xi_\varepsilon)$，$\xi_\varepsilon$是这一小段上的某一点。$\varepsilon\to0^+$时，这一段向$a$缩拢，$\xi_\varepsilon\to a$。$f$在$a$处连续，所以$f(\xi_\varepsilon)\to f(a)$。

右边那个式子，就是$f$在尖峰底下那一小段上的:term[平均值]{id="math.calculus.average-value"}（average value）。这一段缩向$a$时，平均值就趋于$f(a)$。

为什么叫筛选：整条曲线$f$进到积分里，出来的只是它在$a$处的一个值，别处的值都被筛掉了。比如

$$
\int_0^{+\infty}\cos t\,\delta(t-\pi)\,\dd t=\cos\pi=-1 .
$$

边界情况：$a$正好是积分区间的端点时，要另外约定。看$\int_0^{+\infty}f(x)\,\delta(x)\,\dd x$，用不同的尖峰，结果可以不同：

- 对称的矩形$\delta_\varepsilon$，只有右边一半在区间里，积分趋于$\frac{f(0)}2$。
- 换成$[0,\varepsilon]$上高$\frac1\varepsilon$的矩形，积分趋于$f(0)$。

### 伸缩

::anchor{id="thm-delta-scaling"}
**定理**　设${\lambda\ne0}$，$f$在包含$a$的一个开区间上:term[连续]{id="math.calculus.continuous"}。积分里的$\delta\bigl(\lambda(x-a)\bigr)$，同样规定为换成$\delta_\varepsilon\bigl(\lambda(x-a)\bigr)$积分，再取$\varepsilon\to0^+$时的:term[极限]{id="math.calculus.limit"}。则${\int_{-\infty}^{+\infty}f(x)\,\delta\bigl(\lambda(x-a)\bigr)\,\dd x=\frac{f(a)}{|\lambda|}}$。也就是说，在积分里$\delta\bigl(\lambda(x-a)\bigr)$可以换成$\frac1{|\lambda|}\delta(x-a)$。

读法：括号里乘上$\lambda$，尖峰的宽变为原来的$\frac1{|\lambda|}$，高不变。面积跟着变，筛出来的值也乘上$\frac1{|\lambda|}$。

道理：${\bigl|\lambda(x-a)\bigr|\le\frac\varepsilon2}$就是${|x-a|\le\frac\varepsilon{2|\lambda|}}$。所以$\delta_\varepsilon\bigl(\lambda(x-a)\bigr)$的图像是以$a$为中心的矩形。它的高是$\frac1\varepsilon$，宽是$\frac\varepsilon{|\lambda|}$。

记${\eta=\frac\varepsilon{|\lambda|}}$。$\delta_\eta(x-a)$和它一样宽，高是${\frac1\eta=\frac{|\lambda|}\varepsilon}$。所以

$$
\delta_\varepsilon\bigl(\lambda(x-a)\bigr)=\frac1{|\lambda|}\,\delta_\eta(x-a).
$$

$\varepsilon\to0^+$时$\eta$也趋于$0$。由:term[筛选性质]{id="math.calculus.sifting-property"}，积分趋于$\frac{f(a)}{|\lambda|}$。

为什么有用：$\delta$的括号里是$2x-1$这样的一次式时，用这条定理就能化成筛选性质的样子。取${\lambda=-1}$，得${\delta(-x)=\delta(x)}$，尖峰左右对称。

单位也看得出来。设$x$以米为单位。$\delta(x)$的积分是纯数 1，所以它的单位是$\mathrm m^{-1}$。质量$m$集中在原点，线密度是$m\,\delta(x)$，单位正好是千克每米。

边界情况：$\lambda$不能是$0$。${\lambda=0}$时，$\delta_\varepsilon\bigl(\lambda(x-a)\bigr)$在每一点都是$\frac1\varepsilon$，没有尖峰可言。

## 几何图像

:::anim{component="function-plot"}
range: { x: [-2, 2], y: [-0.5, 10.5] }
functions:
  - expr: "(1 + sign(eps/2 - abs(x)))/(2*eps)"
    label: |
      矩形尖峰$y=\delta_\varepsilon(x)$
  - expr: "max(0, eps - abs(x))/eps^2"
    label: |
      三角形尖峰，高$\frac1\varepsilon$、底宽$2\varepsilon$
sliders:
  - name: eps
    min: 0.1
    max: 1.5
    step: 0.05
    default: 0.5
    label: |
      宽度参数$\varepsilon$
:::

蓝色的是矩形尖峰$\delta_\varepsilon$，橙色的是三角形尖峰。两者的高都是$\frac1\varepsilon$。矩形的宽是$\varepsilon$，三角形的底宽是$2\varepsilon$，所以面积都是$1$。

把$\varepsilon$往小拖，两个尖峰都越来越高、越来越窄，面积却一直是$1$。盯住$0$以外的某一点看，$\varepsilon$小到一定程度以后，两个尖峰在那里都是$0$。

形状不同，得到的却是同一个:term[$\delta$函数]{id="math.calculus.dirac-delta"}。放在积分里，三角形尖峰也把:term[连续函数]{id="math.calculus.continuous"}在$0$处的值筛出来（第 6 题）。

## 例题

### 例 1　筛出一个值

计算$\int_{-\infty}^{+\infty}(x^3-2x)\,\delta(x-2)\,\dd x$和$\int_{-1}^{1}\cos x\,\delta(x-3)\,\dd x$。

**为什么想到这么做**：两个:term[被积函数]{id="math.calculus.integrand"}都是:term[连续函数]{id="math.calculus.continuous"}乘$\delta(x-a)$，用:term[筛选性质]{id="math.calculus.sifting-property"}。要看的只有一件事：$a$在不在:term[积分区间]{id="math.calculus.interval-of-integration"}里面。

**推导**：$x^3-2x$处处连续，${a=2}$，第一个积分等于${2^3-2\cdot2=4}$。

第二个积分里${a=3}$，不在$[-1,1]$上。${\varepsilon<4}$时，尖峰$\delta_\varepsilon(x-3)$整个在$[-1,1]$外面。所以积分是$0$。

第一个积分只问了曲线在${x=2}$处的高度，别处怎么弯都不影响结果。第二个积分的尖峰在区间外面，什么也没有筛到。

### 例 2　括号里有系数

计算$\int_{-\infty}^{+\infty}(x^2+x)\,\delta(6-2x)\,\dd x$。

**为什么想到这么做**：括号里不是$x-a$，:term[筛选性质]{id="math.calculus.sifting-property"}不能直接用。先写成$\lambda(x-a)$的样子，${6-2x=-2(x-3)}$，再用伸缩的定理。

**推导**：${\lambda=-2}$，${a=3}$，积分等于${\frac{3^2+3}{|-2|}=6}$。

检验一下正负：尖峰处处不小于$0$，${x=3}$附近${x^2+x>0}$，结果应当是正的。忘了取绝对值，会得到$-6$。忘了除以$|\lambda|$，会得到$12$。

括号里哪一点为$0$，决定尖峰立在哪里。$x$前面的系数，决定尖峰有多少面积。两件事要分开看。

## 常见误区

- 「$\delta(x)$是在$0$处取很大值、别处为$0$的普通函数。」这样的普通函数，积分是$0$，不是$1$。:term[$\delta$函数]{id="math.calculus.dirac-delta"}只有放在积分里才有意义，算的时候用:term[筛选性质]{id="math.calculus.sifting-property"}。
- 「$\delta(2x)$和$\delta(x)$一样，反正在$0$处都是:term[无穷大]{id="math.calculus.infinity"}。」尖峰窄了一半，高没有变，面积也只剩一半：${\delta(2x)=\frac12\delta(x)}$。
- 「$f$在$a$处间断也能筛出$f(a)$。」看一个台阶：${x<0}$时取 0，${x\ge0}$时取 1，所以${f(0)=1}$。在 0 处，对称的矩形尖峰筛出$\frac12$，$[0,\varepsilon]$上的矩形才筛出 1。结果和尖峰的形状有关，所以筛选性质要求$f$在$a$附近:term[连续]{id="math.calculus.continuous"}。
