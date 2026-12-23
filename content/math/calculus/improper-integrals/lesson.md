---
id: math.calculus.improper-integrals
title: |
  无穷区间上的反常积分
goal: |
  会计算无穷区间上的反常积分，并用比较判别法判断它是否收敛。
prerequisites: [math.calculus.fundamental-theorem]
minutes: 31
summary: |
  $\int_a^{+\infty}f\,\dd x=\lim_{b\to+\infty}\int_a^bf\,\dd x$；$\int_1^{+\infty}\frac{\dd x}{x^p}$在$p>1$时收敛。
status: reviewed
---

## 这一节要回答的问题

离地球再远，它的引力也不会变成$0$。把 1 千克的东西从地面一直送到无穷远，一路上都得用力，路程又没有尽头。要做的功是有限的吗？如果有限，折合多少度电？

再看一个图形。曲线${y=\frac1{x^2}}$从${x=1}$往右，和$x$轴之间夹着一条越来越细的长尾巴，一直伸到无穷远。它的面积是有限的吗？

两件事都要把积分做到无穷远。可:term[定积分]{id="math.calculus.definite-integral"}（definite integral）只对有界的闭区间定义，:term[分割]{id="math.calculus.partition"}（partition）只能分成有限段。:term[积分区间]{id="math.calculus.interval-of-integration"}（interval of integration）伸到无穷远时，该怎么理解？

## 讲解

### 定义

::anchor{id="def-improper-integral"}
设$f$在$[a,+\infty)$上:term[连续]{id="math.calculus.continuous"}（continuous）。如果$b\to+\infty$时$\int_a^bf(x)\,\dd x$的:term[无穷远处的极限]{id="math.calculus.limit-at-infinity"}（limit at infinity）存在，就说:term[反常积分]{id="math.calculus.improper-integral"}（improper integral）$\int_a^{+\infty}f(x)\,\dd x$收敛（converge），并把这个极限作为它的值。极限不存在，就说它发散（diverge）。$\int_{-\infty}^bf(x)\,\dd x$同样定义，让下限趋于$-\infty$。

读法：先积到$b$，再让$b$一直往右走。结果趋于一个确定的数，就是收敛。

为什么这样定义：在每个有限的区间$[a,b]$上，积分都有意义，说不清的只是「积到无穷远」。所以先在有限的区间上积，再取极限。看两个例子：

$$
\int_1^b\frac{\dd x}{x^2}=1-\frac1b,\qquad\int_1^b\frac{\dd x}x=\ln b .
$$

$b\to+\infty$时，第一个趋于$1$。开头那条无限长的尾巴，面积就是$1$。第二个没有上界，所以$\int_1^{+\infty}\frac{\dd x}x$发散。

边界情况：发散不一定是越积越大。$\int_0^b\cos x\,\dd x$等于$\sin b$。它在$-1$和$1$之间来回摆，没有极限。所以$\int_0^{+\infty}\cos x\,\dd x$也发散。

$F$是$f$的:term[原函数]{id="math.calculus.antiderivative"}（antiderivative）时，由:term[牛顿-莱布尼茨公式]{id="math.calculus.newton-leibniz-formula"}（Newton-Leibniz formula），${\int_a^bf(x)\,\dd x=F(b)-F(a)}$。所以反常积分收敛，就是$\lim_{b\to+\infty}F(b)$存在。这时记

$$
F(x)\Big|_a^{+\infty}=\lim_{b\to+\infty}F(b)-F(a),
$$

计算就可以写得很短，比如${\int_1^{+\infty}\frac{\dd x}{x^2}=-\frac1x\Big|_1^{+\infty}=1}$。

::anchor{id="def-improper-both-ends"}
设$f$在$(-\infty,+\infty)$上连续，任取一点$c$。如果$\int_{-\infty}^cf(x)\,\dd x$和$\int_c^{+\infty}f(x)\,\dd x$都收敛，就说$\int_{-\infty}^{+\infty}f(x)\,\dd x$收敛，值是两者之和。有一个发散，它就发散。

读法：从中间切一刀，左右两边都收敛才算收敛。

为什么要拆成两个：两端各自伸到无穷远，互不相干，要分别取极限。切在哪里不要紧。由:term[区间可加性]{id="math.calculus.additivity-over-intervals"}（additivity over intervals），换一个$c$，一边多出的正是另一边少掉的，那是一个有限的数。收不收敛不变，总和也不变。

边界情况：只有一端收敛还不够。看$e^{-x}$，它往右的积分是${\int_0^{+\infty}e^{-x}\,\dd x=1}$。往左却是${\int_{-b}^0e^{-x}\,\dd x=e^b-1}$，没有上界。所以$\int_{-\infty}^{+\infty}e^{-x}\,\dd x$发散。

能不能让两端一起往外伸，只看$\int_{-b}^bf(x)\,\dd x$的极限？见第 7 题。

### 幂函数的反常积分

::anchor{id="thm-power-improper"}
**定理**　$\int_1^{+\infty}\frac{\dd x}{x^p}$在$p>1$时收敛，值是$\frac1{p-1}$。在$p\le1$时，它发散。

读法：以$\frac1x$为界。比它降得快的幂，面积有限。其余的幂，连$\frac1x$自己在内，面积都无限。

道理：${p\ne1}$时，

$$
\int_1^b\frac{\dd x}{x^p}=\frac{b^{1-p}-1}{1-p}.
$$

再让${b\to+\infty}$：

- ${p>1}$时，${b^{1-p}\to0}$，积分趋于$\frac1{p-1}$。
- ${p<1}$时，$b^{1-p}$没有上界，积分也没有上界。
- ${p=1}$时，积分是$\ln b$，同样没有上界。

为什么重要：这一族积分好算，下面拿它们作比较的标准。下限$1$换成别的正数，只差一段有限的积分，收不收敛不变。

边界情况：:term[被积函数]{id="math.calculus.integrand"}（integrand）趋于$0$，不能保证:term[反常积分]{id="math.calculus.improper-integral"}收敛。$\frac1x$和$\frac1{x^2}$都趋于$0$。前者降得太慢，面积越积越多，没有止境。后者够快，面积有限。

### 比较判别法

::anchor{id="thm-improper-comparison"}
**定理（:term[比较判别法]{id="math.calculus.improper-comparison-test"}，comparison test）**　设$f$、$g$在$[a,+\infty)$上:term[连续]{id="math.calculus.continuous"}，并且$0\le f(x)\le g(x)$。如果$\int_a^{+\infty}g(x)\,\dd x$收敛，那么$\int_a^{+\infty}f(x)\,\dd x$也收敛。如果$\int_a^{+\infty}f(x)\,\dd x$发散，那么$\int_a^{+\infty}g(x)\,\dd x$也发散。

读法：两条曲线都不在$x$轴下方。上面那条盖住的面积有限，下面那条的也有限。下面那条的面积无限，上面那条的也无限。

道理：记${\Phi(b)=\int_a^bf(x)\,\dd x}$。${f\ge0}$，所以$b$增大时$\Phi(b)$不减。由:term[保序性]{id="math.calculus.integral-monotonicity"}（monotonicity，见[定积分的性质](lesson:math.calculus.integral-properties#thm-monotone-integral)），它不超过$\int_a^{+\infty}g(x)\,\dd x$。

递增、有上界的函数，在$b\to+\infty$时有:term[极限]{id="math.calculus.limit-at-infinity"}。这和[两个重要极限](lesson:math.calculus.special-limits)里用的:term[单调有界原理]{id="math.analysis.monotone-convergence-theorem"}（monotone convergence theorem）是一回事，这里不证。后一半是前一半的:term[逆否命题]{id="math.logic-sets.contrapositive"}（contrapositive）。

不等式不必从$a$起就成立，从某一处$X$往后成立就行。$[a,X]$上的积分是一个有限的数，不影响收不收敛。

为什么有用：很多时候写不出:term[原函数]{id="math.calculus.antiderivative"}的式子，可往往只要知道:term[反常积分]{id="math.calculus.improper-integral"}收不收敛。比如$\int_1^{+\infty}e^{-x^2}\,\dd x$。${x\ge1}$时${x^2\ge x}$，所以${0<e^{-x^2}\le e^{-x}}$。而${\int_1^{+\infty}e^{-x}\,\dd x=\frac1e}$，所以它收敛。

$e^{-x^2}$是偶函数（even function），往左的一半也收敛，所以$\int_{-\infty}^{+\infty}e^{-x^2}\,\dd x$收敛。它的值是$\sqrt\pi$，要到[极坐标下的二重积分](lesson:math.vector-calculus.polar-double-integrals)里才算。

边界情况：判别法只管两个方向，由大的收敛推出小的收敛，由小的发散推出大的发散。比积分发散的函数小，或者比积分收敛的函数大，什么也推不出来。

### 绝对收敛

::anchor{id="def-absolute-convergence"}
设$f$在$[a,+\infty)$上:term[连续]{id="math.calculus.continuous"}。如果$\int_a^{+\infty}|f(x)|\,\dd x$收敛，就说$\int_a^{+\infty}f(x)\,\dd x$:term[绝对收敛]{id="math.calculus.absolutely-convergent-integral"}（absolutely convergent）。绝对收敛的:term[反常积分]{id="math.calculus.improper-integral"}一定收敛。

读法：把$x$轴下方的部分都翻到上面，不许正负抵消，总面积还是有限的。

道理：${0\le f+|f|\le2|f|}$。由:term[比较判别法]{id="math.calculus.improper-comparison-test"}，$\int_a^{+\infty}\bigl(f+|f|\bigr)\dd x$收敛。而${f=\bigl(f+|f|\bigr)-|f|}$，两个收敛的反常积分相减，仍然收敛。

为什么有用：$f$有正有负时，比较判别法不能直接用，先看$|f|$。比如${\Bigl|\frac{\sin x}{x^2}\Bigr|\le\frac1{x^2}}$，所以$\int_1^{+\infty}\frac{\sin x}{x^2}\,\dd x$绝对收敛。

边界情况：收敛不一定绝对收敛。$\int_1^{+\infty}\frac{\sin x}x\,\dd x$收敛，靠的是正负抵消。$\int_1^{+\infty}\frac{|\sin x|}x\,\dd x$却发散。两件事都在第 6 题里证。

## 几何图像

:::anim{component="function-plot"}
range: { x: [-1, 41], y: [-0.4, 4.2] }
functions:
  - expr: "1/x^2 + 0*sqrt(x - 1)"
    label: |
      $y=\frac1{x^2}$
  - expr: "1/x + 0*sqrt(x - 1)"
    label: |
      $y=\frac1x$
  - expr: "1 - 1/x + 0*sqrt((x - 1)*(b - x))"
    label: |
      $\int_1^x\frac{\dd t}{t^2}=1-\frac1x$
  - expr: "ln(x) + 0*sqrt((x - 1)*(b - x))"
    label: |
      $\int_1^x\frac{\dd t}t=\ln x$
points:
  - { x: "b", y: "1 - 1/b" }
  - { x: "b", y: "ln(b)" }
sliders:
  - name: b
    min: 3
    max: 40
    step: 0.5
    default: 5
    label: |
      积分上限$b$
:::

蓝色曲线${y=\frac1{x^2}}$和橙色曲线${y=\frac1x}$都从${x=1}$出发。两条都贴着$x$轴趋于$0$，往右看几乎分不出来。绿色、紫色曲线是它们从 1 积到$x$的面积，画到上限$b$为止。拖动$b$：

- 绿色曲线越来越平，贴近高度$1$，再往右也越不过$1$。这就是${\int_1^{+\infty}\frac{\dd x}{x^2}=1}$。
- 紫色曲线也越来越平，却一直在升。${b=40}$时，高度约为$3.7$。要升到$10$，$b$得超过$22000$。它没有上界，$\int_1^{+\infty}\frac{\dd x}x$发散。

## 例题

### 例 1　把物体移到无穷远

地球的质量为$M$，半径为$R$。质量为$m$的物体离地心$r$时，受到的万有引力大小是$\frac{GMm}{r^2}$。其中$G$是引力常量（gravitational constant）。只考虑地球的引力，把物体从地面缓慢地移到无穷远，克服引力要做多少功？

**为什么想到这么做**：力随距离变化，可在每一小段上几乎不变。功近似是各段的「力乘距离」之和，所以是力对距离的积分，和由速度求路程一样。距离从$R$一直增大，:term[积分上限]{id="math.calculus.upper-limit-of-integration"}（upper limit of integration）是$+\infty$。

**推导**：

$$
W=\int_R^{+\infty}\frac{GMm}{r^2}\,\dd r=GMm\Bigl(-\frac1r\Bigr)\Big|_R^{+\infty}=\frac{GMm}R.
$$

功是有限的。引力随距离减弱得够快，这和$\int_1^{+\infty}\frac{\dd x}{x^2}$收敛是一个道理。要是引力只按$\frac1r$减弱，要做的功就没有上限。

现在回答开头的问题。在地面上，不计地球自转，引力就是重力，${\frac{GMm}{R^2}=mg}$，所以${W=mgR}$。取${m=1\,\mathrm{kg}}$，${g=9.8\,\mathrm{m/s^2}}$，${R=6.4\times10^6\,\mathrm m}$，

$$
W\approx6.3\times10^7\,\mathrm J .
$$

一度电是$3.6\times10^6\,\mathrm J$，折合约$17$度。路程无限长，代价却只是一个家庭几天的用电。

反过来看，给 1 千克的物体这么多动能，从地面往上抛，它就能一直飞到无穷远。这里不计空气阻力，也不计别的天体的引力。真的火箭还得带着燃料一起飞，费的能量要多得多。

### 例 2　看被积函数在远处像什么

判断$\int_1^{+\infty}\frac{\dd x}{\sqrt{x^3+x}}$和$\int_1^{+\infty}\frac{x\,\dd x}{x^2+1}$是否收敛。

**为什么想到这么做**：只问收不收敛，用:term[比较判别法]{id="math.calculus.improper-comparison-test"}。先看$x$很大时，:term[被积函数]{id="math.calculus.integrand"}像哪一个幂。

- $\sqrt{x^3+x}$主要是$x^{3/2}$，第一个像$\frac1{x^{3/2}}$，应当收敛。要找一个比它大、积分收敛的函数。
- $\frac x{x^2+1}$主要是$\frac1x$，第二个应当发散。要找一个比它小、积分发散的函数。

**推导**：${\sqrt{x^3+x}\ge x^{3/2}}$，所以${0<\frac1{\sqrt{x^3+x}}\le\frac1{x^{3/2}}}$。右边是${p=\frac32}$的幂，积分收敛，所以第一个积分收敛。

${x\ge1}$时${x^2+1\le2x^2}$，所以${\frac x{x^2+1}\ge\frac1{2x}}$。$\int_1^{+\infty}\frac{\dd x}{2x}$发散，所以第二个积分发散。

两个被积函数都趋于$0$。一个比$\frac1x$快出半次方，面积就有限。另一个和$\frac1x$一样慢，面积就无限。

## 常见误区

- 「:term[被积函数]{id="math.calculus.integrand"}趋于$0$，:term[反常积分]{id="math.calculus.improper-integral"}就收敛。」$\frac1x$趋于$0$，$\int_1^{+\infty}\frac{\dd x}x$却发散。
- 「$\int_{-\infty}^{+\infty}f(x)\,\dd x$就是$\lim_{b\to+\infty}\int_{-b}^bf(x)\,\dd x$。」定义要两端各自收敛。$\frac x{1+x^2}$是奇函数（odd function），所以${\int_{-b}^b\frac{x\,\dd x}{1+x^2}=0}$。可${\int_0^b\frac{x\,\dd x}{1+x^2}=\frac12\ln(1+b^2)}$没有上界，$\int_{-\infty}^{+\infty}\frac{x\,\dd x}{1+x^2}$发散。
- 「${0\le f\le g}$，$\int_a^{+\infty}g(x)\,\dd x$发散，所以$\int_a^{+\infty}f(x)\,\dd x$也发散。」比发散的小，推不出发散。${x\ge1}$时${\frac1{x^2}\le\frac1x}$，$\int_1^{+\infty}\frac{\dd x}{x^2}$却收敛。
