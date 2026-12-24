---
id: math.analysis.differentiability
title: |
  可导性与链式法则的证明
goal: |
  会用「线性近似」的形式刻画可导，并据此严格证明链式法则。
prerequisites: [math.analysis.continuity, math.calculus.chain-rule]
minutes: 34
summary: |
  可导就是能用一次函数近似，误差比$h$高阶；链式法则由此得证。
status: reviewed
---

## 这一节要回答的问题

看函数$\bigl(1+x^2\sin\frac1x\bigr)^{10}$，规定它在$0$处的值是$1$。它在$0$附近上下摆动无穷多次。它在$0$处有没有导数？有的话是多少？

它是复合函数$f(g(x))$。外层是${f(u)=(1+u)^{10}}$。里层$g(x)$是$x^2\sin\frac1x$，规定${g(0)=0}$。微积分里常见的推导，把差商（difference quotient）拆成两个差商相乘：

$$
\frac{f(g(x))-f(g(a))}{x-a}=\frac{f(g(x))-f(g(a))}{g(x)-g(a)}\cdot\frac{g(x)-g(a)}{x-a} .
$$

取${a=0}$。不管离$0$多近，都有无穷多个$x$使${g(x)=0}$。这时右边第一个分式的分母是$0$，推导走不通。能不能换一种方式描述「:term[可导]{id="math.analysis.differentiable-function"}（differentiable）」，把除以零绕开？

## 讲解

### 导数的定义

::anchor{id="def-differentiable"}
设$f$在$a$的某个:term[邻域]{id="math.analysis.neighborhood"}（neighborhood）里有定义。如果:term[极限]{id="math.analysis.function-limit"}（limit of a function）$\lim_{h\to0}\frac{f(a+h)-f(a)}{h}$存在，就说$f$在$a$处:term[可导]{id="math.analysis.differentiable-function"}，这个极限叫作$f$在$a$处的导数，记作$f'(a)$。在区间的每一点都可导的函数，叫作这个区间上的可导函数（differentiable function）。区间的端点处，只看区间里的那一侧。

读法：从$a$走到$a+h$，算出这一段的平均变化率。$h$越来越小时，它若稳定到一个数上，这个数就是导数。

为什么这样定义：差商$\frac{f(a+h)-f(a)}{h}$，是过$(a,f(a))$和$(a+h,f(a+h))$的割线的斜率。如果图像在$a$处有切线，切线又不竖直，${h\to0}$时割线就转向切线。割线的斜率也就趋于切线的斜率。

有了[函数极限的严格定义](lesson:math.analysis.function-limits#def-function-limit)，「差商趋于$f'(a)$」有了确切的意思。任给${\varepsilon>0}$，有${\delta>0}$，使${0<|h|<\delta}$时

$$
\left|\frac{f(a+h)-f(a)}{h}-f'(a)\right|<\varepsilon .
$$

${h=0}$被排除在外，差商在那里本来就没有定义。

::anchor{id="def-one-sided-derivative"}
设$f$在$a$和它右边附近有定义。极限$\lim_{h\to0^+}\frac{f(a+h)-f(a)}{h}$叫作$f$在$a$处的右导数（right derivative）。设$f$在$a$和它左边附近有定义，把$h\to0^+$换成$h\to0^-$，就是左导数（left derivative）。两者合称单侧导数（one-sided derivative）。

读法：只往一边走，看平均变化率趋于哪个数。

为什么要单侧导数：区间的端点只有一侧有定义域里的点，那里只能看一侧。

不是端点的地方，它也有用。设$f$在$a$的某个邻域里有定义。它在$a$处可导，当且仅当左、右导数都存在并且相等。这是[单侧极限](lesson:math.analysis.function-limits#def-one-sided-limit)（one-sided limit）那条结论的直接推论。

反例：$|x|$在 0 处的右导数是$1$，左导数是$-1$。所以它在 0 处不可导，尽管它在那里:term[连续]{id="math.analysis.continuous-function"}（continuous）。

::anchor{id="thm-differentiable-continuous"}
**定理 1**　$f$在$a$处可导，则$f$在$a$处连续。

读法：有导数的地方，函数值不会跳。

:::proof
**证明**：${h\ne0}$时，

$$
f(a+h)-f(a)=\frac{f(a+h)-f(a)}{h}\cdot h .
$$

${h\to0}$时，右边第一个因子趋于$f'(a)$，第二个趋于$0$。由:term[极限的四则运算法则]{id="math.analysis.algebraic-limit-theorem"}（algebraic limit theorem），左边趋于$0$，即${\lim_{h\to0}f(a+h)=f(a)}$。
:::

反过来不成立，$|x|$在$0$处就是例子。

### 线性近似

把差商的:term[极限]{id="math.analysis.function-limit"}换一种写法。用一次函数${f(a)+f'(a)h}$代替$f(a+h)$，误差是

$$
r(h)=f(a+h)-f(a)-f'(a)h .
$$

${h\ne0}$时，两边除以$h$，得

$$
\frac{r(h)}{h}=\frac{f(a+h)-f(a)}{h}-f'(a) .
$$

:term[可导]{id="math.analysis.differentiable-function"}的定义，说的正是右边趋于$0$。所以误差不只是趋于$0$，它和$h$相比也小得可以不计。

::anchor{id="thm-linear-approximation"}
**定理 2**　设$f$在$a$的某个:term[邻域]{id="math.analysis.neighborhood"}里有定义。$f$在$a$处可导，当且仅当有常数$A$和定义在$0$附近的函数$r(h)$，使$f(a+h)=f(a)+Ah+r(h)$，并且$\lim_{h\to0}\frac{r(h)}{h}=0$。这时$A=f'(a)$。$f(a)+Ah$叫作$f$在$a$处的:term[线性近似]{id="math.analysis.linear-approximation"}（linear approximation）。

读法：在$a$附近，可以用一条直线代替曲线，误差和走开的距离相比小得可以不计。能这样代替的直线只有一条，斜率就是$f'(a)$。

:::proof
**证明**：设$f$在$a$处可导。取${A=f'(a)}$，$r(h)$就取上面的误差。前面已经算出，${h\ne0}$时

$$
\frac{r(h)}{h}=\frac{f(a+h)-f(a)}{h}-f'(a)\to0 .
$$

反过来，设有这样的$A$和$r(h)$。${h\ne0}$时，

$$
\frac{f(a+h)-f(a)}{h}=A+\frac{r(h)}{h}\to A ,
$$

所以$f$在$a$处可导，${f'(a)=A}$。
:::

反例：看$|x|$在 0 处，误差是${r(h)=|h|-Ah}$。${h>0}$时，$\frac{r(h)}h$恒等于$1-A$。${h<0}$时，它恒等于$-1-A$。这两个数不会都是 0，所以不管$A$取什么数，都不合格。

为什么要这样写：它把「可导」说成在$a$附近能用一次函数近似，误差比$h$高阶。几何上，就是放大了看，曲线越来越像切线。

这个说法只拿误差和位移比大小，不必拿位移去除函数值的差。所以它能推广到差商写不出来的地方，比如自变量是平面上的点（第 7 题）。微积分里的:term[微分]{id="math.calculus.differential"}（differential）${\dd y=f'(x)\dd x}$，说的也是这件事，见[微分与线性近似](lesson:math.calculus.differentials)。

线性近似还有一种不带$r(h)$的写法。下面证明:term[链式法则]{id="math.analysis.chain-rule"}（chain rule）时要用它。

::anchor{id="thm-slope-function"}
**定理 3**　设$f$在$a$的某个邻域里有定义。$f$在$a$处可导，当且仅当有一个在$a$处:term[连续]{id="math.analysis.continuous-function"}的函数$\varphi$，使$a$附近的$x$都满足$f(x)-f(a)=\varphi(x)(x-a)$。这时$\varphi(a)=f'(a)$。

读法：在$a$以外，$\varphi(x)$是割线的斜率，割线的一头固定在$(a,f(a))$。可导，就是这个斜率函数能在$a$处补上一个值，补完以后连续。补上的值就是$f'(a)$。

:::proof
**证明**：设$f$在$a$处可导。${x\ne a}$时令${\varphi(x)=\frac{f(x)-f(a)}{x-a}}$，再令${\varphi(a)=f'(a)}$。

先看等式。${x\ne a}$时它成立。${x=a}$时两边都是$0$，也成立。再看连续：

$$
\lim_{x\to a}\varphi(x)=f'(a)=\varphi(a) ,
$$

所以$\varphi$在$a$处连续。

反过来，设有这样的$\varphi$。${x\ne a}$时${\frac{f(x)-f(a)}{x-a}=\varphi(x)}$。由连续，${x\to a}$时它趋于$\varphi(a)$。这说明$f$在$a$处可导，${f'(a)=\varphi(a)}$。
:::

再看$|x|$在$0$处。它的斜率函数在$0$的右边恒为$1$，左边恒为$-1$。在$0$处补什么值，都不连续。

定理 1 到定理 3 对区间的端点也成立。证明照搬，只是$x$限制在区间里。

### 链式法则

::anchor{id="thm-chain-rule"}
**定理 4**　设$g$在$a$处:term[可导]{id="math.analysis.differentiable-function"}，$f$在$b=g(a)$处可导，则复合函数$f\circ g$在$a$处可导，并且$(f\circ g)'(a)=f'(g(a))\,g'(a)$。这叫作:term[链式法则]{id="math.analysis.chain-rule"}。

读法：里外两层各自可导，合起来就可导，导数是两层的导数之积。$g$在$a$附近回到$g(a)$多少次，都不碍事。

:::proof
**证明**：对$g$和$f$各用一次定理 3。有在$a$处:term[连续]{id="math.analysis.continuous-function"}的$\psi$。有在$b$处连续的$\varphi$。它们满足

$$
\begin{aligned}
g(x)-g(a)&=\psi(x)(x-a),&\psi(a)&=g'(a),\\
f(y)-f(b)&=\varphi(y)(y-b),&\varphi(b)&=f'(b).
\end{aligned}
$$

第二行只对$b$附近的$y$成立。$g$在$a$处可导，由定理 1 也连续。所以$x$离$a$足够近时，$g(x)$就落进这个范围。这时$f(g(x))$有定义，第二行也用得上。

把${y=g(x)}$代进第二行，再用第一行：

$$
\begin{aligned}
f(g(x))-f(g(a))&=\varphi(g(x))\bigl(g(x)-g(a)\bigr)\\
&=\varphi(g(x))\,\psi(x)\,(x-a) .
\end{aligned}
$$

里层在$a$处连续，$\varphi$在$b$处连续。由[连续函数的运算](lesson:math.analysis.continuity#thm-continuity-arithmetic)，$\varphi\circ g$在$a$处连续。再乘上在$a$处连续的$\psi$，乘积仍在$a$处连续。

由定理 3，$f\circ g$在$a$处可导，导数是

$$
\varphi(g(a))\,\psi(a)=f'(g(a))\,g'(a) .
$$
:::

为什么想到这么做：开头那个推导的毛病，出在除以$g(x)-g(a)$。定理 3 把除法换成了乘法。${g(x)=g(a)}$时，等式变成

$$
f(g(x))-f(g(a))=\varphi(g(x))\cdot0 ,
$$

两边都是$0$，照样成立，用不着单独处理。微积分[链式法则](lesson:math.calculus.chain-rule)第 5 题用的也是这个$\varphi$。

## 几何图像

:::anim{component="function-plot"}
range: { x: [0.3, 1.7], y: [-2.4, 5.2] }
functions:
  - expr: "x^3"
    label: |
      $y=x^3$
  - expr: "1 + 3 * (x - 1)"
    label: |
      切线$y=1+3(x-1)$
  - expr: "1 + (3 + eps) * (x - 1)"
    label: |
      $y=1+(3+\varepsilon)(x-1)$
  - expr: "1 + (3 - eps) * (x - 1)"
    label: |
      $y=1+(3-\varepsilon)(x-1)$
points:
  - { x: "1", y: "1" }
  - { x: "1 + (sqrt(9 + 4 * eps) - 3) / 2", y: "(1 + (sqrt(9 + 4 * eps) - 3) / 2)^3" }
  - { x: "1 - (sqrt(9 + 4 * eps) - 3) / 2", y: "(1 - (sqrt(9 + 4 * eps) - 3) / 2)^3" }
sliders:
  - name: eps
    min: 0.1
    max: 1.5
    step: 0.05
    default: 0.8
    label: |
      $\varepsilon$
:::

曲线是${f(x)=x^3}$，它在 1 处的导数是 3，切线是${y=1+3(x-1)}$。另外两条直线也过$(1,1)$，斜率是$3\pm\varepsilon$，夹出左右两个角形区域。

两侧标出的点，横坐标是$1\pm\delta$，其中

$$
\delta=\frac{\sqrt{9+4\varepsilon}-3}{2} .
$$

两点之间的那段曲线，全在这两个角形区域里。右边那个点正好落在斜率为$3+\varepsilon$的直线上。

拖动滑块把$\varepsilon$调小，区域收窄，$\delta$也跟着变小，却总存在。这就是${|r(h)|\le\varepsilon|h|}$，也就是定理 2 里的${\frac{r(h)}{h}\to0}$。

![左：x³ 在 a = 1 处的割线斜率 φ(x) = x² + x + 1，补上 φ(1) = 3 后连续；右：|x| 在 0 处的割线斜率只取 ±1，在 0 处补不成连续](slope-function.svg)

这是定理 3 的图。左边是${f(x)=x^3}$在${a=1}$处的割线斜率：

$$
\varphi(x)=\frac{x^3-1}{x-1}=x^2+x+1 .
$$

${x=1}$处原本是个洞。补上${\varphi(1)=3=f'(1)}$，就连成一条完整的曲线。

右边是$|x|$在$0$处的割线斜率。它在$0$的右边是$1$，左边是$-1$，中间断成两截。补什么值都接不上，所以$|x|$在$0$处不:term[可导]{id="math.analysis.differentiable-function"}。

## 例题

### 例 1　$\sqrt x$在哪里可导

设${a>0}$。证明$\sqrt x$在$a$处:term[可导]{id="math.analysis.differentiable-function"}，导数是$\frac{1}{2\sqrt a}$。再说明它在定义域的端点$0$处不可导。

**为什么想到这么做**：差商$\frac{\sqrt{a+h}-\sqrt a}{h}$的分子、分母都趋于$0$，直接看不出:term[极限]{id="math.analysis.function-limit"}。和[连续函数的严格定义](lesson:math.analysis.continuity)的例 1 一样，先分子有理化。分子变成$h$，正好和分母约掉。

**推导**：${h\ne0}$且${a+h\ge0}$时，

$$
\frac{\sqrt{a+h}-\sqrt a}{h}=\frac{(a+h)-a}{h\bigl(\sqrt{a+h}+\sqrt a\bigr)}=\frac{1}{\sqrt{a+h}+\sqrt a} .
$$

$\sqrt x$在$a$处:term[连续]{id="math.analysis.continuous-function"}，这是那里的例 1 证过的。所以${h\to0}$时，分母趋于$2\sqrt a$，它是正数。由:term[极限的四则运算法则]{id="math.analysis.algebraic-limit-theorem"}，差商趋于$\frac{1}{2\sqrt a}$。

在$0$处只能看右边。${h>0}$时，

$$
\frac{\sqrt h-0}{h}=\frac{1}{\sqrt h} .
$$

${h\to0^+}$时，它要多大有多大。右导数不存在，所以$\sqrt x$在$0$处不可导。

$a$越靠近 0，图像越陡。${a=0.01}$时斜率是 5，${a=0.0001}$时是 50。到了 0 处，切线是竖直的，斜率不再是一个实数。

### 例 2　$g(x)=x^2\sin\frac1x$与链式法则

设${x\ne0}$时${g(x)=x^2\sin\frac1x}$，又设${g(0)=0}$。设$f$在$0$处:term[可导]{id="math.analysis.differentiable-function"}。证明$f\circ g$在$0$处可导，并求$(f\circ g)'(0)$。

**为什么想到这么做**：先看$g$在$0$处可不可导，再用:term[链式法则]{id="math.analysis.chain-rule"}。开头那个拆差商的办法在这里行不通。${x_k=\frac{1}{k\pi}}$时${g(x_k)=0=g(0)}$。这些点要多靠近$0$有多靠近，在那里没法除以$g(x)-g(0)$。

**推导**：${h\ne0}$时，

$$
\left|\frac{g(h)-g(0)}{h}\right|=\left|h\sin\frac1h\right|\le|h| .
$$

由:term[夹逼定理]{id="math.analysis.squeeze-theorem"}（squeeze theorem），${g'(0)=0}$。$f$在${g(0)=0}$处可导。由链式法则，$f\circ g$在$0$处可导，

$$
(f\circ g)'(0)=f'(0)\cdot0=0 .
$$

也可以直接验证。由定理 3，${f(y)-f(0)=\varphi(y)\,y}$，其中$\varphi$在$0$处:term[连续]{id="math.analysis.continuous-function"}。于是${h\ne0}$时

$$
\left|\frac{f(g(h))-f(0)}{h}\right|=\bigl|\varphi(g(h))\bigr|\cdot\left|\frac{g(h)}{h}\right|\le\bigl|\varphi(g(h))\bigr|\,|h| .
$$

${h\to0}$时，$\varphi(g(h))$趋于$\varphi(0)$，所以右边趋于 0。在${g(h)=0}$的那些点，左边本来就是$0$，不需要单独处理。

这就回答了开头的问题。取${f(u)=(1+u)^{10}}$，它在$0$处的导数是$10$。所以开头的函数在$0$处有导数，是${10\cdot0=0}$。

里层摆动无穷多次，没有关系。它的摆幅被$x^2$压得很小，从原点出发的割线，斜率仍趋于$0$。

## 常见误区

- 「用直线代替曲线，误差$r(h)$趋于$0$，就是:term[可导]{id="math.analysis.differentiable-function"}。」不够：只要$f$在$a$处:term[连续]{id="math.analysis.continuous-function"}，不管$A$取什么数，误差都趋于 0。可导要的是误差除以$h$以后还趋于 0。
- 「对称差商（symmetric difference quotient）$\frac{f(a+h)-f(a-h)}{2h}$有:term[极限]{id="math.analysis.function-limit"}，$f$就在$a$处可导。」不对：$|x|$在$0$处的对称差商恒为$0$，它却不可导。反过来，可导时对称差商一定趋于$f'(a)$，这是第 6 题（1）的特例。
- 「在一点可导，在它附近也可导。」不对，反例见[导数的定义](lesson:math.calculus.derivative)第 5 题：有理数处取$x^2$，无理数处取$0$。${\bigl|\frac{f(h)}{h}\bigr|\le|h|}$，所以它在 0 处可导。在别的点$a$，沿有理数列函数值趋于$a^2$，沿无理数列却趋于 0，连连续都谈不上。
