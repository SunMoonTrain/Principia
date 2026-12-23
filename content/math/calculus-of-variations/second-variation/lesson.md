---
id: math.calculus-of-variations.second-variation
title: |
  第二变分与勒让德条件
goal: |
  会用第二变分判断极值曲线是极小还是极大，并检验勒让德条件。
prerequisites: [math.calculus-of-variations.euler-lagrange, math.vector-calculus.taylor-multivariable]
minutes: 29
summary: |
  局部极小处第二变分非负，沿曲线还要有$F_{y'y'}\ge0$。
status: reviewed
---

## 这一节要回答的问题

设想从$(0,0)$到$(1,0)$修一条路，造价按坡度算。坡度是$p$的地方，每单位水平距离要付$(p^2-1)^2$。平路$y=0$满足:term[欧拉-拉格朗日方程]{id="math.calculus-of-variations.euler-lagrange-equation"}（Euler–Lagrange equation），是一条:term[极值曲线]{id="math.calculus-of-variations.extremal"}（extremal），总价是$1$。可要是修成锯齿形，坡度在$1$和$-1$之间来回换，总价几乎是$0$。

方程只保证:term[第一变分]{id="math.calculus-of-variations.first-variation"}（first variation）为零。它挑出来的可能是极小，可能是极大，也可能两样都不是。不去另找锯齿形，只看平路自己，能不能判定它不是极小？

## 讲解

### 第二变分

先看另一个例子。:term[泛函]{id="math.calculus-of-variations.functional"}（functional）${J[y]=\int_0^b\bigl(y'^2-y^2\bigr)\dd x}$的端点条件是${y(0)=y(b)=0}$，$y=0$是它的一条:term[极值曲线]{id="math.calculus-of-variations.extremal"}。取两端为零的$\eta$，直接代进去：

$$
J[\varepsilon\eta]=\varepsilon^2\int_0^b\bigl(\eta'^2-\eta^2\bigr)\dd x .
$$

这个式子是精确的。里面没有$\varepsilon$的一次项，所以:term[第一变分]{id="math.calculus-of-variations.first-variation"}为零。$y=0$是不是极小，全看这个二次项的符号。

取${\eta=\sin\frac{\pi x}{b}}$，二次项是$\frac b2\bigl(\frac{\pi^2}{b^2}-1\bigr)\varepsilon^2$。${b>\pi}$时它是负的，$y=0$就不是极小。

一般地，固定:term[容许函数]{id="math.calculus-of-variations.admissible-function"}（admissible function）$y$和两端为零的$\eta$，令${\Phi(\varepsilon)=J[y+\varepsilon\eta]}$。设$F$有连续的二阶偏导数（second-order partial derivative），就可以在积分号下对$\varepsilon$求两次导数。

被积函数的二阶导数，正是多元泰勒公式（Taylor's formula）里二次项的两倍。也就是把$F$对$(y,p)$的黑塞矩阵（Hessian matrix）作用在$(\eta,\eta')$上：

$$
\Phi''(0)=\int_a^b\bigl(F_{yy}\,\eta^2+2F_{yy'}\,\eta\eta'+F_{y'y'}\,\eta'^2\bigr)\dd x .
$$

::anchor{id="def-second-variation"}
设$F$有连续的二阶偏导数，$\eta$两端为零。${\Phi(\varepsilon)=J[y+\varepsilon\eta]}$在${\varepsilon=0}$处的二阶导数叫作$J$在$y$处沿$\eta$的:term[第二变分]{id="math.calculus-of-variations.second-variation"}（second variation），记作${\delta^2J[y;\eta]=\int_a^b\bigl(F_{yy}\,\eta^2+2F_{yy'}\,\eta\eta'+F_{y'y'}\,\eta'^2\bigr)\dd x}$。

读法：把$y$沿$\eta$这个方向推一推，$J$的值画成一条曲线。第二变分说的是，这条曲线在原地往上弯还是往下弯，弯得有多厉害。一个$\eta$只管一个方向。

为什么这样定义：它是一元函数二阶导数的对应物。$J$在$y$处取局部极小时，$\Phi(0)$也是局部极小值，那里的二阶导数就不小于零。每个方向都这样，所以局部极小处对所有$\eta$都有${\delta^2J\ge0}$，这是必要条件。局部极大时反过来，对所有$\eta$都有${\delta^2J\le0}$。

边界情况：第二变分可以对所有$\eta$都为零，这时什么也判断不了。例如${J[y]=\int_0^1y'^3\,\dd x}$，端点条件是${y(0)=y(1)=0}$。在$y=0$处${F_{y'y'}=6y'=0}$，另外两个二阶偏导数也是零，所以第二变分恒为零。可是

$$
J[\varepsilon\eta]=\varepsilon^3\int_0^1\eta'^3\,\dd x ,
$$

取${\eta=x(1-x)^2}$，右边的积分是$\frac2{35}$，不为零。这时$J$的值随$\varepsilon$变号，所以$y=0$既不是极小也不是极大。

第二变分的中间一项可以分部积分（integration by parts）。为此设$F$有连续的三阶偏导数，极值曲线有连续的二阶导数。这样$F_{yy'}$沿曲线就能对$x$求导。因为${2\eta\eta'=(\eta^2)'}$，而$\eta$两端为零，

$$
\int_a^b2F_{yy'}\,\eta\eta'\,\dd x=-\int_a^b\Bigl(\dv{}{x}F_{yy'}\Bigr)\eta^2\,\dd x .
$$

于是

$$
\delta^2J=\int_a^b\bigl(P\,\eta'^2+Q\,\eta^2\bigr)\dd x ,\qquad P=F_{y'y'},\quad Q=F_{yy}-\dv{}{x}F_{yy'} .
$$

$P$、$Q$都沿极值曲线取值，是$x$的已知函数。$P$管的是斜率改了多少，$Q$管的是高度改了多少。上面那个例子里${F=p^2-y^2}$，所以${P=2}$，${Q=-2}$。

### 勒让德条件

$P$和$Q$哪个说了算？取$\eta$是一个又窄又矮的「小鼓包」，宽$2h$，高约$h$。鼓包越做越小，它的斜率却不变小，所以：

- $\int P\eta'^2\,\dd x$大约和$h$成正比，因为只在宽$2h$的一段上不为零。
- $\int Q\eta^2\,\dd x$至多和$h^3$差不多大，因为高度的平方又只有$h^2$那么大。

$h$很小时，前一项说了算。只要鼓包所在处$P$不是零，:term[第二变分]{id="math.calculus-of-variations.second-variation"}的符号就由那里$P$的符号决定。

::anchor{id="thm-legendre"}
**定理（:term[勒让德条件]{id="math.calculus-of-variations.legendre-condition"}，Legendre condition）**　设$F$有连续的二阶偏导数，:term[极值曲线]{id="math.calculus-of-variations.extremal"}$y$有连续的二阶导数。如果$J$在$y$处取局部极小，那么沿这条曲线处处${F_{y'y'}\bigl(x,y(x),y'(x)\bigr)\ge0}$；取局部极大时，处处${F_{y'y'}\le0}$。

读法：在极小处，$F$随斜率变化的曲线不能往下弯。要是哪一处往下弯，就在那里让斜率一小段高一点、一小段低一点，$J$反而变小。

:::proof
**证明思路**：假如某点$x_0$处${P(x_0)<0}$，就在$x_0$附近放上面那样的小鼓包。$h$足够小时${\delta^2J<0}$，和「局部极小处${\delta^2J\ge0}$」矛盾。完整的证明见第 5 题。

$F$只有连续的二阶偏导数时，不做分部积分。中间一项$\int2F_{yy'}\eta\eta'\,\dd x$至多和$h^2$差不多大，也比不过第一项，结论照样成立。
:::

勒让德条件检查起来很方便，只要算一个二阶偏导数。例如长度的${F=\sqrt{1+p^2}}$，${F_{y'y'}=(1+p^2)^{-3/2}}$总是正的，任何曲线上都满足取极小的条件。

边界情况：它只是必要条件。讲第二变分时的那个例子处处${P=2>0}$，${b>\pi}$时$y=0$仍然不是极小。

鼓包很窄时是$P$占上风。可$\sin\frac{\pi x}{b}$铺满整个区间，$\eta^2$和$\eta'^2$相比不再是小量。这时$Q$就压过了$P$。区间要多长$Q$才压得过$P$，要靠[雅可比条件与共轭点](lesson:math.calculus-of-variations.jacobi-condition)回答。

## 几何图像

:::anim{component="function-plot"}
range: { x: [-0.5, 0.5], y: [-0.8, 5.6] }
functions:
  - expr: "b/2*(pi^2/b^2 - 1)*x^2"
    label: |
      $J[\varepsilon\eta_1]$，$\eta_1=\sin\frac{\pi x}{b}$
  - expr: "b/2*(9*pi^2/b^2 - 1)*x^2"
    label: |
      $J[\varepsilon\eta_2]$，$\eta_2=\sin\frac{3\pi x}{b}$
sliders:
  - name: b
    min: 2
    max: 6
    step: 0.05
    default: 2.5
    label: |
      区间长度$b$
:::

横轴是$\varepsilon$。两条抛物线是:term[泛函]{id="math.calculus-of-variations.functional"}${J=\int_0^b(y'^2-y^2)\,\dd x}$从$y=0$出发，沿两个方向变动时的值。${b<\pi}$时两条都开口向上。

$b$一超过$\pi$，平缓的$\eta_1$方向就翻成开口向下。这时$y=0$不再是极小。振荡得快的$\eta_2$，在滑块的范围里一直开口向上。振荡得越快，$\eta'^2$那一项越占上风，:term[勒让德条件]{id="math.calculus-of-variations.legendre-condition"}看的正是这种变动。

## 例题

### 例 1　谐振子型泛函的第二变分

设${J[y]=\int_0^b\bigl(y'^2-y^2\bigr)\dd x}$，端点条件是${y(0)=y(b)=0}$。求它在:term[极值曲线]{id="math.calculus-of-variations.extremal"}$y=0$处的$P$、$Q$。检验:term[勒让德条件]{id="math.calculus-of-variations.legendre-condition"}，并说明${b>\pi}$时$y=0$不是局部极小。

**为什么想到这么做**：${F=p^2-y^2}$的二阶偏导数都是常数，$P$、$Q$可以直接写出。要说明「不是极小」，只要找一个使:term[第二变分]{id="math.calculus-of-variations.second-variation"}为负的方向。

**推导**：三个二阶偏导数是${F_{yy}=-2}$，${F_{yy'}=0}$，${F_{y'y'}=2}$。所以${P=2>0}$，勒让德条件满足，而${Q=-2}$。

取${\eta=\sin\frac{\pi x}{b}}$，它满足${\int_0^b\eta'^2\,\dd x=\frac{\pi^2}{2b}}$和${\int_0^b\eta^2\,\dd x=\frac b2}$，所以

$$
\delta^2J=2\Bigl(\frac{\pi^2}{2b}-\frac b2\Bigr)=\frac{\pi^2-b^2}{b} ,
$$

${b>\pi}$时为负。被积函数只有二次项，所以${\varepsilon\ne0}$时${J[\varepsilon\eta]=\frac12\varepsilon^2\,\delta^2J}$也是负的，比${J[0]=0}$小。$y=0$不是局部极小。

同一个被积函数，同一条曲线，区间一长，结论就变了。反过来，${b<\pi}$时这个$\eta$给出正值，还不能说明$y=0$是极小。那要对所有$\eta$都成立才行。

### 例 2　勒让德条件挑掉的直线

接开头修路的问题：${J[y]=\int_0^1\bigl(y'^2-1\bigr)^2\dd x}$，${y(0)=y(1)=0}$。说明:term[极值曲线]{id="math.calculus-of-variations.extremal"}$y=0$不满足取极小的:term[勒让德条件]{id="math.calculus-of-variations.legendre-condition"}，并找一列函数，使$J$的值比$J[0]$小。

**为什么想到这么做**：${F=(p^2-1)^2}$只含$p$，方程说明$F_{y'}$是常数。所以极值曲线是直线，过两端点的是$y=0$。在${p=0}$处求$F_{y'y'}$，看符号就行。

**推导**：${F_{y'y'}=12p^2-4}$，在$y=0$上等于${-4<0}$。勒让德条件不满足，$y=0$不可能是局部极小。

它附近就有更便宜的路。任取两端为零、不恒为零的$\eta$，

$$
J[\varepsilon\eta]=1-2\varepsilon^2\int_0^1\eta'^2\,\dd x+\varepsilon^4\int_0^1\eta'^4\,\dd x .
$$

$\varepsilon$不为零又足够小时，它比${J[0]=1}$小。

走远一点，还能更便宜。取斜率在$1$和$-1$之间来回切换的锯齿形曲线，把尖角磨圆一点，使导数连续。被积函数除磨圆的小段外都是$0$，在小段里也不超过$1$。小段的总长可以任意短，所以$J$可以任意接近$0$。

这就回答了开头的问题：只看平路自己，一个二阶偏导数的符号就够了。单价$(p^2-1)^2$在${p=0}$附近往下弯。与其处处水平，不如一半上坡、一半下坡，坡度大小都是$1$。

平路其实还是局部极大：坡度大小不超过$1$的路，处处的单价都不超过$1$。

## 常见误区

- 「:term[勒让德条件]{id="math.calculus-of-variations.legendre-condition"}满足了，就是极小。」它只是必要条件。例 1 处处${P=2>0}$，${b>\pi}$时仍不是极小。
- 「$F_{yy'}\eta\eta'$这一项可以略去。」不能略去。分部积分以后它并进$Q$，和$F_{yy}$一起决定$\eta^2$的系数。
- 「在一个方向上${\delta^2J>0}$，就说明是极小。」要对所有两端为零的$\eta$都成立。例 1 中${b<\pi}$时，${\eta=\sin\frac{\pi x}{b}}$给出正值，单凭它下不了结论。
- 「:term[第二变分]{id="math.calculus-of-variations.second-variation"}对所有$\eta$都为零，就说明是极小。」这时什么也判断不了。讲解里$\int y'^3\,\dd x$的例子，既不是极小也不是极大。
