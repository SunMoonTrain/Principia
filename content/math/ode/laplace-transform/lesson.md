---
id: math.ode.laplace-transform
title: |
  拉普拉斯变换
goal: |
  会求常见函数的拉普拉斯变换，并用平移和微分的性质推出新的变换。
prerequisites: [math.calculus.improper-integrals, math.calculus.integration-by-parts]
minutes: 30
summary: |
  $F(s)=\int_0^\infty e^{-st}f(t)\dd t$；求导变成乘以$s$再减去初值，乘$e^{at}$变成平移。
status: reviewed
---

## 这一节要回答的问题

有一笔奖金，每年付 1 万元，永远付下去。付款的总额没有尽头，可它今天只值 25 万元。这里设存款按每年$4\%$的速率连续增长。

要是付款额也按每年$3\%$的速率上涨，它今天值多少？按$4\%$呢？

算这种「今天值多少」，用的是积分$\int_0^{+\infty}e^{-st}f(t)\dd t$。它还是解:term[微分方程]{id="math.ode.differential-equation"}（differential equation）的工具：它把求导变成乘法，还顺便把初值带进来。一个算钱的积分，怎么会有这个本事？

## 讲解

### 定义

先把开头的 25 万算出来。今天存入$e^{-st}$元，按每年$s$的速率连续增长，$t$年后正好是 1 元。所以$t$年后的 1 元，今天只值$e^{-st}$元。

设钱是连续地付的，$t$时刻每年付$f(t)$万元。把各个时刻的付款都折到今天，再加起来，就是$\int_0^{+\infty}e^{-st}f(t)\dd t$万元。每年固定付 1 万元时，${f\equiv1}$。${s>0}$时，

$$
\int_0^{+\infty}e^{-st}\dd t=\frac1s .
$$

取${s=0.04}$，得到 25 万元。越远的付款折得越小，所以无穷多年加起来仍然有限。换个办法验算：25 万元存着，一年的利息正好是 1 万元。只付利息，本金不动，就能一直付下去。

::anchor{id="def-laplace"}
设$f$定义在$[0,+\infty)$上。对使反常积分（improper integral）收敛的$s$，函数${F(s)=\int_0^{+\infty}e^{-st}f(t)\dd t}$叫作$f$的:term[拉普拉斯变换]{id="math.ode.laplace-transform"}（Laplace transform），记作$\mathcal L\{f\}$。

读法：把$f$按权重$e^{-st}$从头加到无穷远，每个使积分收敛的$s$得到一个数。这些数合成一个新的函数$F$。

为什么这样定义：${s>0}$时，$e^{-st}$把$f$在远处的值压小。$s$越大，压得越狠。许多一直增长的函数，这样一压，积分就收敛了。更要紧的是，指数函数求导只多出一个常数因子，下面求$f'$的变换就靠这一点。

边界情况：${f\equiv1}$的变换$\frac1s$只在${s>0}$时有。${s\le0}$时${e^{-st}\ge1}$，积分发散。$\frac1s$在${s=-1}$处也算得出一个数，可那不是$f$的变换。

::anchor{id="def-exponential-order"}
如果有常数$M$、$a$、$T$，使${t\ge T}$时${|f(t)|\le Me^{at}}$，就说$f$是:term[指数阶]{id="math.ode.exponential-order"}（exponential order）的函数。

读法：从某个时刻往后，$f$一直被一个指数函数管着。

为什么这样定义：这时${e^{-st}|f(t)|\le Me^{-(s-a)t}}$。只要${s>a}$，右边的积分就收敛。由比较判别法（comparison test），$f$在远处的这一段就不会让积分发散。

多项式、$e^{kt}$、$\sin bt$、$\cos bt$都是指数阶的。常数$a$不止一个。拿${f(t)=t}$来说，任何${a>0}$都行，${a=0}$却不行。

边界情况：$e^{t^2}$不是指数阶的，它长得比哪一个$e^{at}$都快。它的变换见第 7 题。

下面常要求$f$分段连续（piecewise continuous）：每个有限的区间上只有有限个间断点（point of discontinuity），在那里左、右极限（left-hand and right-hand limits）都存在。这样的$f$在每个有界的闭区间上有界。积分时在各段上分别积，再相加。

::anchor{id="thm-laplace-exists"}
**存在性**　设$f$在$[0,+\infty)$上分段连续，并且${t\ge T}$时${|f(t)|\le Me^{at}}$。则$F(s)$在${s>a}$时存在，并且${s\to+\infty}$时${F(s)\to0}$。

:::proof
**证明思路**：不妨设${T\ge0}$。$f$在$[0,T]$上有界，设${|f|\le K}$。${t\ge T}$时${|e^{-st}f(t)|\le Me^{-(s-a)t}}$，右边在$[T,+\infty)$上的积分收敛。由[比较判别法](lesson:math.calculus.improper-integrals#thm-improper-comparison)，$F(s)$的积分绝对收敛（absolutely convergent），所以收敛。

那条判别法是对连续函数写的。它的道理是积分随上限增大而增大，又有上界。对分段连续的函数，这个道理照样成立。

$s$比$a$和$0$都大时，

$$
|F(s)|\le\int_0^TKe^{-st}\dd t+\int_T^{+\infty}Me^{-(s-a)t}\dd t\le\frac Ks+\frac{M}{s-a}.
$$

${s\to+\infty}$时，右边趋于$0$。
:::

读法：$f$分段连续，又长得不比某个指数函数快，那么$s$够大时变换就存在。$s$很大时，变换很小。

### 常用的变换

| $f(t)$ | $F(s)$ | $s$的范围 |
| --- | --- | --- |
| $1$ | $\frac1s$ | ${s>0}$ |
| $e^{at}$ | $\frac{1}{s-a}$ | ${s>a}$ |
| $t^n$（$n=0,1,2,\dots$） | $\frac{n!}{s^{n+1}}$ | ${s>0}$ |
| $\sin bt$ | $\frac{b}{s^2+b^2}$ | ${s>0}$ |
| $\cos bt$ | $\frac{s}{s^2+b^2}$ | ${s>0}$ |

第二行直接积分：${s>a}$时，${\int_0^{+\infty}e^{-(s-a)t}\dd t=\frac{1}{s-a}}$。取${a=0}$，就是第一行。$t^n$那一行用分部积分（integration by parts）归纳得到，见第 6 题。后两行见例 1。

现在可以回答开头的两问。付款额按$3\%$的速率涨，就是${f(t)=e^{0.03t}}$。今天值${\frac1{0.04-0.03}=100}$万元，是不涨时的 4 倍。

按$4\%$的速率涨时，${a=s}$，哪一年的付款折到今天都一样多，积分发散。照这个算法，多少钱也买不下它。

::anchor{id="thm-laplace-shift"}
**线性与平移**　设$\mathcal L\{f\}=F$、$\mathcal L\{g\}=G$，$\alpha$、$\beta$、$a$是常数。则在$F$、$G$都存在的$s$处，${\mathcal L\{\alpha f+\beta g\}=\alpha F+\beta G}$。在使$F(s-a)$存在的$s$处，${\mathcal L\{e^{at}f(t)\}=F(s-a)}$。

读法：相加、乘以常数，变换以后还是相加、乘以常数。乘上$e^{at}$，变换的图像就向右平移$a$，${a<0}$时是向左。用奖金来说，付款额上涨的速率多了$a$，等于利率少了$a$。

:::proof
**证明思路**：积分对被积函数是线性的，这是第一条。第二条把两个指数合起来：

$$
\int_0^{+\infty}e^{-st}e^{at}f(t)\dd t=\int_0^{+\infty}e^{-(s-a)t}f(t)\dd t .
$$

右边正是$F$在$s-a$处的值。
:::

::anchor{id="thm-laplace-derivative"}
**导数的变换**　设$f$在$[0,+\infty)$上连续，$f'$分段连续，$f$是:term[指数阶]{id="math.ode.exponential-order"}的：$t$足够大时${|f(t)|\le Me^{at}}$。则${s>a}$时${\mathcal L\{f'\}=sF(s)-f(0)}$。如果$f'$也连续、也满足这样的估计（$a$相同），$f''$分段连续，那么${s>a}$时${\mathcal L\{f''\}=s^2F(s)-sf(0)-f'(0)}$。

读法：求导变成乘以$s$，再减去初值。每多求一次导，就多乘一个$s$，多带进来一个初值。

:::proof
**证明思路**：在$[0,T]$上分部积分，

$$
\int_0^{T}e^{-st}f'(t)\dd t=e^{-sT}f(T)-f(0)+s\int_0^{T}e^{-st}f(t)\dd t .
$$

设${s>a}$，让${T\to+\infty}$。这时${e^{-sT}f(T)\to0}$，右边趋于$sF(s)-f(0)$。详细的证明见第 5 题。

把这个公式用在$f'$上，就得到二阶的公式：

$$
\mathcal L\{f''\}=s\mathcal L\{f'\}-f'(0)=s^2F(s)-sf(0)-f'(0).
$$
:::

这就是那个本事的来历。对$t$求导，分部积分把它挪到$e^{-st}$上，那里求导只是乘以$-s$。积分又从${t=0}$开始，端点项就把初值$f(0)$留了下来。

### 逆变换

::anchor{id="def-inverse-laplace"}
如果$\mathcal L\{f\}=F$，就说$f$是$F$的:term[拉普拉斯逆变换]{id="math.ode.inverse-laplace-transform"}（inverse Laplace transform），记作${f=\mathcal L^{-1}\{F\}}$。

读法：由变换往回找，看它是谁变来的。

为什么这样定义：往回找，先要保证找到的是同一个函数。可以证明，两个连续函数的:term[拉普拉斯变换]{id="math.ode.laplace-transform"}相同，它们本身就相同。这是定理，这里不证。所以对连续函数，逆变换是确定的。

实际求的时候，通常把$F$拆成表里有的几项，再用线性和平移逐项写出来。

边界情况：改动$f$在一个点上的值，积分不变，变换也不变。所以在分段连续的函数里，逆变换只确定到间断点以外。两个这样的函数变换相同时，它们只可能在间断点上不同。

## 几何图像

:::anim{component="function-plot"}
range: { x: [0, 15], y: [-0.6, 1.6] }
functions:
  - expr: "exp(-s*x) * sin(x)"
    label: |
      被积函数$e^{-st}\sin t$
  - expr: "(1 - exp(-s*x) * (s*sin(x) + cos(x))) / (s^2 + 1)"
    label: |
      积分$\int_0^te^{-s\tau}\sin\tau\dd\tau$
  - expr: "1 / (s^2 + 1)"
    label: |
      $F(s)=\frac{1}{s^2+1}$
sliders:
  - name: s
    min: 0.2
    max: 3
    step: 0.1
    default: 0.5
    label: |
      $s$
:::

横轴是$t$（图上写作 x）。蓝色曲线是被积函数$e^{-st}\sin t$。橙色曲线是它从$0$积到$t$的积分。

$t$增大时，橙色曲线趋于绿色的水平线$\frac{1}{s^2+1}$。这个高度就是$\sin t$的:term[拉普拉斯变换]{id="math.ode.laplace-transform"}在$s$处的值。

拖动$s$：

- $s$越大，$e^{-st}$衰减得越快，积分越早稳定下来，水平线也越低。
- ${s=0.2}$时，积分在水平线上下来回摆，过很久才稳下来。${t=15}$处离它还有约$0.03$。

## 例题

### 例 1　正弦和余弦的变换

求$\mathcal L\{\sin bt\}$和$\mathcal L\{\cos bt\}$（${b>0}$）。

**为什么想到这么做**：直接积分要分部积分两次。更快的办法是用导数的变换。${f=\sin bt}$满足${f''=-b^2f}$，两边取变换，就得到$F$的一个代数方程。

**推导**：${f(0)=0}$，${f'(0)=b}$。$f$、$f'$都有界，估计里可以取${a=0}$。所以${s>0}$时能用导数的变换。两边取变换，

$$
s^2F-b=-b^2F,\qquad F=\frac{b}{s^2+b^2}.
$$

${g=\cos bt}$满足同一个方程，只是${g(0)=1}$，${g'(0)=0}$。同样得到

$$
s^2G-s=-b^2G,\qquad G=\frac{s}{s^2+b^2}.
$$

两个函数满足同一个方程，变换不同，全因为初值不同。:term[微分方程]{id="math.ode.differential-equation"}变成了一个一次方程，解它只要移项。用变换解一般的常系数方程，走的就是这条路，见[用拉普拉斯变换解初值问题](lesson:math.ode.laplace-ivp)。

### 例 2　平移

（1）求$\mathcal L\{e^{at}\sin bt\}$（${b>0}$）。

（2）求${F(s)=\frac{s+2}{s^2+4s+13}}$的:term[拉普拉斯逆变换]{id="math.ode.inverse-laplace-transform"}。

**为什么想到这么做**：乘$e^{at}$对应把变换平移$a$。反过来，先把分母配方。配出$(s-a)^2+b^2$的样子，就是平移过的正弦、余弦。

**推导**：（1）由平移，把$\sin bt$的变换里的$s$换成$s-a$：

$$
\mathcal L\{e^{at}\sin bt\}=\frac{b}{(s-a)^2+b^2}\qquad(s>a).
$$

（2）${s^2+4s+13=(s+2)^2+9}$，所以

$$
F(s)=\frac{s+2}{(s+2)^2+3^2}.
$$

把$\frac{s}{s^2+9}$里的$s$换成$s+2$，就得到它。而${\frac{s}{s^2+9}=\mathcal L\{\cos3t\}}$，平移量是${a=-2}$，因此${\mathcal L^{-1}\{F\}=e^{-2t}\cos3t}$。

$F$看上去只是一个分式。配方以后，就读得出$t$那一边的样子：它在振荡，角频率是$3$，振幅按$e^{-2t}$衰减。

## 常见误区

- 「每个函数都有:term[拉普拉斯变换]{id="math.ode.laplace-transform"}。」反常积分要收敛才行。$e^{t^2}$对哪一个$s$都没有变换，见第 7 题。
- 「$\mathcal L\{fg\}=FG$。」乘积的变换一般不是变换的乘积。取${f=g=1}$，左边是$\frac1s$，右边是$\frac1{s^2}$。变换的乘积对应的是:term[卷积]{id="math.ode.convolution"}（convolution），见[阶跃函数、冲激与卷积](lesson:math.ode.convolution-impulse)。
- 「$\mathcal L\{f'\}=sF(s)$。」还要减去$f(0)$。拿${f\equiv1}$来试，左边是$0$，右边却是$1$。减去初值，才对得上。
- 「$F(s)$的式子在哪里算得出数，变换就在哪里有定义。」只有使积分收敛的$s$才算。$e^{t}$的变换只在${s>1}$时有。式子$\frac1{s-1}$在${s=0}$处也算得出数，那却不是它的变换。
