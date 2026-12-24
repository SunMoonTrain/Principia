---
id: math.analysis.intermediate-value
title: |
  介值定理
goal: |
  会用闭区间套严格证明介值定理，并说清证明在哪一步用到了实数的完备性。
prerequisites: [math.analysis.continuity, math.analysis.nested-intervals, math.calculus.closed-interval-properties]
minutes: 23
summary: |
  闭区间上的连续函数，取遍两端函数值之间的每一个值。
status: reviewed
---

## 这一节要回答的问题

微积分里常这样找方程的根：$f$在$[a,b]$上:term[连续]{id="math.analysis.continuous-function"}（continuous），两端的函数值一负一正。图像从横轴下方走到上方，中间总得穿过横轴。

这看上去显然，可只用有理数就不对了。$x^2-2$在$[1,2]$里的有理数上连续。它在 1 处是$-1$，在 2 处是 2，从负走到正，却没有一个有理数是它的零点。函数处处连续，怎么就跨过了$0$？

所以这个结论一定用到了:term[实数的完备性]{id="math.analysis.real-completeness"}（completeness of the real numbers）。它到底是在哪一步用到的？

## 讲解

### 零点定理

::anchor{id="thm-bolzano"}
**定理 1**　设$f$在$[a,b]$上:term[连续]{id="math.analysis.continuous-function"}，$f(a)$与$f(b)$异号，则有$\xi\in(a,b)$使$f(\xi)=0$。这叫作:term[零点定理]{id="math.analysis.bolzano-theorem"}（Bolzano's theorem）。

读法：连续的函数两端一正一负，中间一定有一处等于$0$。

:::proof
**证明**：不妨设${f(a)<0<f(b)}$，否则把$f$换成$-f$。用二分法造区间。令${[a_1,b_1]=[a,b]}$。已有$[a_n,b_n]$，并且${f(a_n)<0<f(b_n)}$时，取中点$m$：

- 若${f(m)=0}$，零点已经找到，证明结束。
- 若${f(m)<0}$，令${[a_{n+1},b_{n+1}]=[m,b_n]}$。
- 若${f(m)>0}$，令${[a_{n+1},b_{n+1}]=[a_n,m]}$。

如果中点一直不是零点，就得到一串一个套一个的闭区间。每个都满足${f(a_n)<0<f(b_n)}$，长度是

$$
b_n-a_n=\frac{b-a}{2^{n-1}}\to0 .
$$

这是一个:term[闭区间套]{id="math.analysis.nested-intervals"}（nested intervals）。由:term[闭区间套定理]{id="math.analysis.nested-interval-theorem"}（nested interval theorem），有$\xi$属于每一个区间，并且${a_n\to\xi}$，${b_n\to\xi}$。

$f$在$\xi$处连续。由[用数列刻画连续的定理](lesson:math.analysis.continuity#thm-sequential-continuity)，${f(a_n)\to f(\xi)}$，${f(b_n)\to f(\xi)}$。再由:term[保不等式性]{id="math.analysis.order-limit-theorem"}（order limit theorem）：

- 由${f(a_n)<0}$，得${f(\xi)\le0}$。
- 由${f(b_n)>0}$，得${f(\xi)\ge0}$。

所以${f(\xi)=0}$。两个端点处的函数值都不是 0，所以$\xi$不是端点，在$(a,b)$里。
:::

### 证明用到了什么

:term[完备性]{id="math.analysis.real-completeness"}用在:term[闭区间套定理]{id="math.analysis.nested-interval-theorem"}上。它保证二分出来的区间真的夹住了一个数。

在有理数里，对$x^2-2$在$[1,2]$上做同样的二分。区间的端点都是有理数，一个套一个，长度趋于$0$。可它们夹住的是$\sqrt2$，没有一个有理数属于所有的区间。证明的其余部分在$\Q$里照样成立，走不通的只有「存在$\xi$」这一步。

这就回答了开头的问题。函数处处连续却跨过了$0$，是因为该等于$0$的那个位置上没有有理数，数轴在那里有个洞。

:term[连续]{id="math.analysis.continuous-function"}用在${f(a_n)\to f(\xi)}$这一步。去掉它，结论就不对。在$[0,1]$上令

$$
f(x)=\begin{cases}-1,&x<\frac12,\\1,&x\ge\frac12.\end{cases}
$$

两端异号，却没有零点。二分照样能做，${\xi=\frac12}$也找得到。只是$f(a_n)$一直是$-1$，:term[极限]{id="math.analysis.sequence-limit"}（limit of a sequence，lim）也是$-1$。$f(\xi)$却是$1$，两者合不上。

定义域是一个区间，这一条也不能少。在$[0,1]\cup[2,3]$上，令$f$在前一段等于$-1$，在后一段等于 1。它在定义域的每一点都连续，两端异号，也没有零点。中间那段空着，二分的第一个中点$1.5$就落在没有定义的地方。

### 介值定理

::anchor{id="thm-intermediate-value"}
**定理 2**　设$f$在$[a,b]$上:term[连续]{id="math.analysis.continuous-function"}，$c$严格介于$f(a)$与$f(b)$之间，则有$\xi\in(a,b)$使$f(\xi)=c$。这叫作:term[介值定理]{id="math.analysis.intermediate-value-theorem"}（intermediate value theorem）。

读法：连续变化的量从一个值变到另一个值，中间的每个值都要经过。

:::proof
**证明**：令${g(x)=f(x)-c}$，它在$[a,b]$上连续，两端的函数值异号。由:term[零点定理]{id="math.analysis.bolzano-theorem"}，有${\xi\in(a,b)}$使${g(\xi)=0}$，即${f(\xi)=c}$。
:::

换个说法：区间上的连续函数，取到的值也排成一个区间。设$f$在区间$I$上连续，任取两个不同的函数值。取到它们的两点之间，是$I$里的一个闭区间。对它用定理 2，两个函数值之间的每个数也都是函数值。

两个数在里面，它们之间的数就都在里面，这正是区间的特征。边界情况是常数函数，它只取一个值，这时区间缩成一个点。

两条定理都只说「有」，不说有几个，也不说在哪里。二分法倒是顺便给出了近似值，误差不超过最后那个区间的长度。

## 几何图像

![零点定理的二分：f(x) = 3x − x³ − 1 在 0 到 1 之间，区间缩向零点 ξ ≈ 0.347](bisection-root.svg)

上面是${f(x)=3x-x^3-1}$的图像，${f(0)=-1}$，${f(1)=1}$。下面每一行是证明里的一个区间，左端点处${f<0}$，右端点处${f>0}$。

下一行取上一行的左半或右半，看中点处$f$的符号。区间一个套一个，缩向图像和横轴的交点$\xi$。

:::anim{component="function-plot"}
range: { x: [-2.3, 2.3], y: [-2.6, 2.6] }
functions:
  - expr: "x^3 - 3 * x"
    label: |
      $y=x^3-3x$
  - expr: "c"
    label: |
      $y=c$
points:
  - { x: "2 * cos(acos(c / 2) / 3)", y: "c" }
  - { x: "2 * cos((acos(c / 2) + 2 * pi) / 3)", y: "c" }
  - { x: "2 * cos((acos(c / 2) - 2 * pi) / 3)", y: "c" }
sliders:
  - name: c
    min: -2
    max: 2
    step: 0.05
    default: 0.5
    label: |
      $c$
:::

${f(x)=x^3-3x}$在$[-2,2]$上:term[连续]{id="math.analysis.continuous-function"}，左端的值是$-2$，右端的是 2。拖动滑块改变$c$。只要$c$严格在$-2$和 2 之间，横线${y=c}$就和曲线相交，这是:term[介值定理]{id="math.analysis.intermediate-value-theorem"}保证的。

图上标出了所有的交点，这时有三个。定理只说至少一个。

## 例题

### 例 1　奇数次多项式至少有一个实根

设$n$是奇数，

$$
p(x)=x^n+a_{n-1}x^{n-1}+\cdots+a_1x+a_0 .
$$

证明$p$至少有一个实数零点。

**为什么想到这么做**：要用:term[零点定理]{id="math.analysis.bolzano-theorem"}，得找到两个函数值异号的点。$|x|$很大时，最高次项$x^n$压倒其余各项，$p(x)$的符号跟着它走。$n$是奇数，$x^n$在正、负两边符号相反。剩下的事，是把「$|x|$很大」说具体。

**推导**：令${M=1+|a_{n-1}|+\cdots+|a_0|}$，则${M\ge1}$。设${|x|\ge M}$。因为${|x|\ge1}$，次数不超过$n-1$的幂，绝对值都不超过$|x|^{n-1}$。所以

$$
\begin{aligned}
\bigl|a_{n-1}x^{n-1}+\cdots+a_0\bigr|
&\le\bigl(|a_{n-1}|+\cdots+|a_0|\bigr)|x|^{n-1}\\
&<M|x|^{n-1}\le|x|^n .
\end{aligned}
$$

其余各项加起来，绝对值比$x^n$的小。于是${|x|\ge M}$时，$p(x)$与$x^n$同号。$n$是奇数，所以${p(M)>0}$，${p(-M)<0}$。

多项式处处:term[连续]{id="math.analysis.continuous-function"}。由零点定理，$p$在$(-M,M)$里有零点。

最高次项的系数不是$1$时，先除以它，零点不变。所以奇数次的方程不管系数是什么，总有实根，而且事先就知道到哪里去找。例如${x^3+2x-5=0}$，${M=8}$，根在$(-8,8)$里。偶数次就不一定了，$x^2+1$没有实数零点。

### 例 2　$[0,1]$到自身的连续函数有不动点

设$f$在$[0,1]$上:term[连续]{id="math.analysis.continuous-function"}，并且所有的函数值都在$[0,1]$里。证明有${\xi\in[0,1]}$使${f(\xi)=\xi}$。

**为什么想到这么做**：满足${f(\xi)=\xi}$的点叫作不动点（fixed point）。这个等式就是${f(\xi)-\xi=0}$，找不动点变成了找零点。

看两端。函数值都在$[0,1]$里，所以$f(x)-x$在 0 处不小于 0，在 1 处不大于 0，正好用:term[零点定理]{id="math.analysis.bolzano-theorem"}。几何上，曲线从正方形的左边连到右边，总要碰到对角线${y=x}$。

**推导**：令${g(x)=f(x)-x}$，它在$[0,1]$上连续，

$$
g(0)=f(0)\ge0,\qquad g(1)=f(1)-1\le0 .
$$

- 若${g(0)=0}$，取${\xi=0}$。
- 若${g(1)=0}$，取${\xi=1}$。
- 否则${g(0)>0>g(1)}$。由零点定理，有${\xi\in(0,1)}$使${g(\xi)=0}$，即${f(\xi)=\xi}$。

把一根橡皮筋拿起来，拉一拉、折一折，再放回它原来占的那一段里，不许出头。这个结论说，总有一点正好回到原来的位置。微积分里[闭区间上连续函数的性质](lesson:math.calculus.closed-interval-properties)第 6 题做过同一件事，那里承认了零点定理，这里已经证明了它。

## 常见误区

- 「$f(a)$、$f(b)$异号，中间就有零点。」还要$f$在整个闭区间上:term[连续]{id="math.analysis.continuous-function"}，中间不能有没有定义的地方。讲解里各有反例。
- 「:term[介值定理]{id="math.analysis.intermediate-value-theorem"}保证零点唯一。」不对，它只保证至少一个。$x^3-3x$在$(-2,2)$里取值 0 三次。
- 「两端异号，用二分法就能找出所有的零点。」不对，它只找到其中一个。还是$x^3-3x$，从$[-2,2]$开始，第一个中点 0 就是零点，二分到此结束。另外两个零点$\pm\sqrt3$，它都没有碰到。
- 「连续函数在$[a,b]$上的值，都在$f(a)$和$f(b)$之间。」定理没有这样说。它说的是两者之间的值都取得到，没有说取不到别的值。$\sin x$在$[0,\pi]$的两端都是 0，中间却升到 1。
