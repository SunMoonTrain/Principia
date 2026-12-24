---
id: math.calculus.monotonicity
title: |
  单调性与极值的判别
goal: |
  会用导数的符号判断函数的单调区间，并用一阶导数判别极值。
prerequisites: [math.calculus.mean-value-theorem]
minutes: 31
summary: |
  $f'>0$的区间上$f$严格递增，$f'<0$的严格递减；$f$连续、$f'$变号处取极值。
status: reviewed
---

## 这一节要回答的问题

把$100$拆成若干个同样大的正数，再把它们乘起来。拆成$10$个$10$，乘积是$10^{10}$。拆成$20$个$5$，乘积约是$9.5\times10^{13}$，差不多是刚才的一万倍。可也不是拆得越细越好：拆成$100$个$1$，乘积只有$1$。

每一份取多大，乘积最大？一个个去试，试不完。每一份从小变大时，要是知道乘积在哪一段里升、在哪一段里降，最高处就找到了。升和降，能不能从:term[导数]{id="math.calculus.derivative"}（derivative）的正负看出来？

## 讲解

### 递增与递减

$x^2$在$(-\infty,0]$上越来越小，在$[0,+\infty)$上越来越大。说一个函数「增」还是「减」，要说在哪个区间上。

::anchor{id="def-monotonic"}
设$f$在区间$I$上有定义，并且对$I$里任意$x_1<x_2$都有$f(x_1)\le f(x_2)$，就说$f$在$I$上递增（increasing）。如果都有$f(x_1)<f(x_2)$，就说严格递增（strictly increasing）。把不等号反过来，就是递减（decreasing）和严格递减（strictly decreasing）。递增、递减统称单调（monotonic），严格递增、严格递减统称严格单调。

读法：在这个区间里从左往右走，递增就是一步也不下降，可以走平路。严格递增就是一直在升，连平路也没有。

为什么这样定义：和:term[极值]{id="math.calculus.local-extremum"}（local extremum）的定义一样，用不严格的不等号（见[极值与费马定理](lesson:math.calculus.local-extrema#def-local-extremum)）。这样下面的定理说得最干净，代价是常数函数既递增又递减。要排除平路时，就说「严格」。中学课本的「单调递增」就是这里的严格递增。

边界情况：单调是对一个区间说的。$\frac1x$在$(-\infty,0)$和$(0,+\infty)$上都严格递减，在两段合起来的集合上却不是。$-1$比 1 小，$\frac1{-1}$也比$\frac11$小。

### 用导数判断单调性

::anchor{id="thm-monotonic-derivative"}
**定理**　设$f$在区间$I$上:term[连续]{id="math.calculus.continuous"}（continuous），在$I$的内部:term[可导]{id="math.calculus.differentiable"}（differentiable）。（1）$f$在$I$上递增，当且仅当$I$的内部处处$f'(x)\ge0$。（2）如果$I$的内部处处$f'(x)>0$，那么$f$在$I$上严格递增。把不等号反过来，就是递减的情形。

读法：每一点处的变化率都是正的，合起来就是一路上升。内部不包括区间的端点，端点处只要连续。

道理：任取$I$里的${x_1<x_2}$。由:term[中值定理]{id="math.calculus.mean-value-theorem"}（mean value theorem），两点之间有一点$\xi$，使

$$
f(x_2)-f(x_1)=f'(\xi)(x_2-x_1).
$$

处处${f'>0}$时，右边为正，$f$严格递增。处处${f'\ge0}$时，右边不为负，$f$递增。

反过来，设$f$递增，看内部一点$x$处的:term[差商]{id="math.calculus.difference-quotient"}（difference quotient）$\frac{f(x+h)-f(x)}h$。$h$为正时分子不为负，$h$为负时分子不为正，所以差商总不为负。它的:term[极限]{id="math.calculus.limit"}（limit，lim）$f'(x)$也就不为负。

边界情况：（2）反过来不成立。$x^3$在$\R$上严格递增，可它在 0 处的:term[导数]{id="math.calculus.derivative"}是 0。准确的说法是：${f'\ge0}$，并且在任何一小段区间上都不恒为 0，$f$就严格递增。

理由是，这样的$f$至少是递增的。如果有两点处的函数值相等，中间的函数值夹在它们之间，也只能是这个数。$f$在这两点之间就是常数，$f'$在这一段内部恒为 0，和条件矛盾。

（2）要的是整个内部都有${f'>0}$。只知道一点处${f'(x_0)>0}$，还不能说$f$在$x_0$附近递增，反例见[极值与费马定理](lesson:math.calculus.local-extrema)第 6 题。

定理还要求$I$是区间。$-\frac1x$的导数$\frac1{x^2}$处处为正，可$-\frac1x$在它的定义域上不递增。原因和上面的$\frac1x$一样，定义域断成了两段。

### 单调区间

::anchor{id="def-monotonic-interval"}
$f$在其上严格单调的区间，叫作$f$的单调区间（interval of monotonicity）。

读法：在一个单调区间里，$f$只朝一个方向走，要么一直升，要么一直降。

为什么这样定义：画图、求:term[极值]{id="math.calculus.local-extremum"}、解不等式，都要先知道函数在哪里升、在哪里降。

边界情况：两个单调区间不能随手并起来写。${f(x)=x^3-3x}$在$(-\infty,-1]$上和$[1,+\infty)$上都严格递增。可${f(-1)=2}$，${f(1)=-2}$。从$-1$走到 1，函数值反而小了，所以它在两段的并集上不递增。

设$f$在一个区间上:term[连续]{id="math.calculus.continuous"}，求它的单调区间分三步：

1. 找出${f'(x)=0}$的点和$f'$不存在的点。它们是分界点，把区间分成几段。
2. 在每一段里任取一点，看$f'$的正负。整段的正负都和这一点一样。
3. ${f'>0}$的段上$f$严格递增。${f'<0}$的段上$f$严格递减。

第 2 步为什么只看一点就够？定义域中间断开时又该怎么办？见第 8 题。

### 一阶导数判别法

[极值与费马定理](lesson:math.calculus.local-extrema)说过，:term[极值点]{id="math.calculus.extremum-point"}（extremum point）只能是:term[驻点]{id="math.calculus.stationary-point"}（stationary point）或不可导的点。是不是极值点，看$f'$在它两侧变不变号。

::anchor{id="thm-first-derivative-test"}
**定理（:term[一阶导数判别法]{id="math.calculus.first-derivative-test"}，first derivative test）**　设$f$在$x_0$处:term[连续]{id="math.calculus.continuous"}，在$x_0$附近（$x_0$本身可以除外）:term[可导]{id="math.calculus.differentiable"}。（1）如果$x_0$左侧附近$f'>0$、右侧附近$f'<0$，那么$f(x_0)$是:term[极大值]{id="math.calculus.local-maximum"}（local maximum）。（2）左侧$f'<0$、右侧$f'>0$，$f(x_0)$是:term[极小值]{id="math.calculus.local-minimum"}（local minimum）。（3）两侧$f'$同为正或同为负，$x_0$不是极值点。

读法：从左往右走，先上坡后下坡，中间是山顶。先下坡后上坡，中间是谷底。前后都是上坡或都是下坡，中间哪个也不是。

道理：取一小段$[x_0-\delta,x_0+\delta]$，$f$在上面连续。

- （1）左半段$[x_0-\delta,x_0]$的内部${f'>0}$，$f$在左半段上严格递增。所以左边的函数值都比$f(x_0)$小。右半段严格递减，右边的函数值也都比$f(x_0)$小。
- （2）同理，不等号反过来。
- （3）$f$在整段上严格单调。$x_0$附近一侧的值比$f(x_0)$大，另一侧的比它小。

边界情况：

- $f$在$x_0$处连续不能少。取一个函数，在 0 处等于 1，在别处等于$x^2$。$f'$在 0 左侧为负、右侧为正，可$f(0)$比附近的值都大，0 是极大值点。
- $x_0$处可以不可导。$|x|$在 0 处不可导，两侧:term[导数]{id="math.calculus.derivative"}左负右正，0 是极小值点。

## 几何图像

:::anim{component="function-plot"}
range: { x: [-2.2, 2.2], y: [-4, 4] }
functions:
  - expr: "x^3/3 + a*x"
    label: |
      $y=f(x)=\frac{x^3}3+ax$
  - expr: "x^2 + a"
    label: |
      $y=f'(x)=x^2+a$
sliders:
  - name: a
    min: -2
    max: 1
    step: 0.1
    default: -1
    label: |
      $a$
:::

蓝色是${f(x)=\frac{x^3}3+ax}$，橙色是它的:term[导函数]{id="math.calculus.derivative-function"}（derivative function）${f'(x)=x^2+a}$。橙色曲线在横轴上方的地方，蓝色曲线上升。橙色在横轴下方的地方，蓝色下降。拖动$a$，有三种情形：

- ${a<0}$时，$f'$在$\pm\sqrt{-a}$处变号。$f$在$-\sqrt{-a}$处取:term[极大值]{id="math.calculus.local-maximum"}，在$\sqrt{-a}$处取:term[极小值]{id="math.calculus.local-minimum"}。
- ${a=0}$时，${f'(0)=0}$，两侧都为正。$0$是:term[驻点]{id="math.calculus.stationary-point"}，不是:term[极值点]{id="math.calculus.extremum-point"}。
- ${a>0}$时，处处${f'>0}$，$f$在整条数轴上严格递增。

## 例题

### 例 1　驻点不一定是极值点

求${f(x)=x^4-4x^3}$的单调区间和:term[极值]{id="math.calculus.local-extremum"}。

**为什么想到这么做**：$f$处处:term[可导]{id="math.calculus.differentiable"}，分界点只有:term[驻点]{id="math.calculus.stationary-point"}。先看每一段上$f'$的正负，再用:term[一阶导数判别法]{id="math.calculus.first-derivative-test"}看驻点两侧变不变号。

**推导**：先求导，

$$
f'(x)=4x^3-12x^2=4x^2(x-3),
$$

驻点是$0$和$3$。因子$4x^2$不为负，$f'$的正负看$x-3$：

| $x$ | $(-\infty,0)$ | $0$ | $(0,3)$ | $3$ | $(3,+\infty)$ |
| --- | --- | --- | --- | --- | --- |
| $f'$ | $-$ | $0$ | $-$ | $0$ | $+$ |
| $f$ | 降 | $0$ | 降 | $-27$ | 升 |

$3$的左边，$f'$只在$0$这一点为零，别处都为负。所以$f$在$(-\infty,3]$上严格递减，在$[3,+\infty)$上严格递增。

$0$两侧$f'$都为负，$0$不是:term[极值点]{id="math.calculus.extremum-point"}。$3$两侧左负右正，$3$是极小值点，:term[极小值]{id="math.calculus.local-minimum"}是${f(3)=-27}$。

曲线一路下降，到$0$处放平了一下，又接着往下走，到$3$才见底。只解${f'(x)=0}$，分不出这两种点。

### 例 2　$\frac{\ln x}x$的最高点

求${f(x)=\frac{\ln x}x}$（${x>0}$）的单调区间和:term[极值]{id="math.calculus.local-extremum"}，并回答开头的问题。

**为什么想到这么做**：设每一份是$x$，份数就是$\frac{100}x$，乘积是

$$
x^{\frac{100}x}=e^{100\cdot\frac{\ln x}x}.
$$

$\frac{\ln x}x$越大，乘积就越大。它的定义域是$(0,+\infty)$，用:term[商法则]{id="math.calculus.quotient-rule"}（quotient rule）求$f'$，正负只看分子。

**推导**：由商法则，

$$
f'(x)=\frac{\frac1x\cdot x-\ln x}{x^2}=\frac{1-\ln x}{x^2}.
$$

${0<x<e}$时${\ln x<1}$，${f'>0}$。${x>e}$时${f'<0}$。所以$f$在$(0,e]$上严格递增，在$[e,+\infty)$上严格递减。

$e$是极大值点，:term[极大值]{id="math.calculus.local-maximum"}是${f(e)=\frac1e}$。它也是$f$在整个定义域上的最大值，${x\ne e}$时都有${\frac{\ln x}x<\frac1e}$。

回到开头。份数不必是整数的话，每一份取${e\approx2.718}$，乘积最大。份数必须是整数时，37 份的每一份约是 2.703，比$e$小一点。36 份的约是 2.778，比$e$大一点。

$f$在$e$左边递增、右边递减，所以最好的只能是这两种之一。算一下，37 份的乘积约是$9.47\times10^{15}$，36 份的约是$9.40\times10^{15}$。所以拆成 37 份，乘积最大。

## 常见误区

- 「单调区间的分界点只有:term[驻点]{id="math.calculus.stationary-point"}。」不:term[可导]{id="math.calculus.differentiable"}的点也可能是。$|x^2-1|$在$\pm1$处不可导，单调性在那里也会改变。
- 「:term[极值点]{id="math.calculus.extremum-point"}两侧的:term[导数]{id="math.calculus.derivative"}一定一正一负。」常数函数的每一点都是极值点，两侧导数都是$0$。按这里的定义，极值点两侧$f'$不一定变号。
