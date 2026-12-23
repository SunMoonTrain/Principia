---
id: math.calculus.substitution
title: |
  换元积分法
goal: |
  会用第一类和第二类换元法求不定积分，并在定积分里换元。
prerequisites: [math.calculus.fundamental-theorem]
minutes: 23
summary: |
  $\int f(\varphi(x))\varphi'(x)\,\dd x=\int f(u)\,\dd u$；定积分换元时上下限跟着换。
status: reviewed
---

## 这一节要回答的问题

在$[0,1]$上画两条曲线，${y=2xe^{-x^2}}$和${y=e^{-x}}$。它们一点也不像：前一条从$0$开始，先升后降，后一条从$1$开始，一路往下降。可两条曲线下面的面积一样大，都约是$0.632$。这是巧合吗？

把前一条的因子$2x$去掉，剩下$e^{-x^2}$，式子更短了。可[原函数与不定积分](lesson:math.calculus.antiderivatives)第 8 题说过，它的:term[原函数]{id="math.calculus.antiderivative"}（antiderivative）写不成:term[初等函数]{id="math.calculus.elementary-function"}（elementary function）。多乘一个$2x$，原函数反而一写就出来。为什么式子变长了，倒好积了？

## 讲解

### 第一类换元法

::anchor{id="def-integration-by-substitution"}
把:term[积分变量]{id="math.calculus.integration-variable"}（variable of integration）换成新的变量，使:term[被积函数]{id="math.calculus.integrand"}（integrand）变简单，这样求积分的方法叫作:term[换元积分法]{id="math.calculus.integration-by-substitution"}（integration by substitution）。它有两种用法：把式子里的一块看成新变量，或者把原来的变量写成新变量的函数。

为什么要换：基本积分表里只有$\cos x$、$e^x$这样的简单函数。$\cos2x$、$e^{3x}$就不在里面。求导时，有:term[链式法则]{id="math.calculus.chain-rule"}（chain rule）对付复合函数。换元就是把链式法则倒过来用。

::anchor{id="thm-substitution-first"}
**定理（:term[第一类换元法]{id="math.calculus.substitution-first-kind"}，substitution of the first kind）**　设在一个区间上${F'(u)=f(u)}$。又设${u=\varphi(x)}$在区间$I$上:term[可导]{id="math.calculus.differentiable"}（differentiable），取值都在前一个区间里。则在$I$上$\int f\bigl(\varphi(x)\bigr)\varphi'(x)\,\dd x=F\bigl(\varphi(x)\bigr)+C$。

读法：被积函数里有一块$\varphi(x)$，外面又正好乘着它的:term[导数]{id="math.calculus.derivative"}（derivative）。这时就把这一块当成$u$，对$u$积分，再代回去。

道理：由链式法则，

$$
\bigl[F(\varphi(x))\bigr]'=f\bigl(\varphi(x)\bigr)\varphi'(x),
$$

所以右边的$F\bigl(\varphi(x)\bigr)$正是被积函数的一个:term[原函数]{id="math.calculus.antiderivative"}。

导数的记号是${\dv ux=\varphi'(x)}$，形式上可以写成${\dd u=\varphi'(x)\,\dd x}$。这样写，定理就成了

$$
\int f\bigl(\varphi(x)\bigr)\varphi'(x)\,\dd x=\int f(u)\,\dd u.
$$

用的时候，在被积函数里找出$\varphi'(x)\,\dd x$，把它凑成$\dd u$。所以这个方法也叫凑微分法。

求$\int\cos2x\,\dd x$，令${u=2x}$，则${\dd x=\frac12\,\dd u}$：

$$
\int\cos2x\,\dd x=\frac12\int\cos u\,\dd u=\frac12\sin2x+C.
$$

一般地，${a\ne0}$时${\int f(ax+b)\,\dd x=\frac1aF(ax+b)+C}$。比如${\int e^{3x}\,\dd x=\frac13e^{3x}+C}$。

再看开头的$2xe^{-x^2}$。令${u=x^2}$，剩下的$2x\,\dd x$正好是$\dd u$：

$$
\int2xe^{-x^2}\,\dd x=\int e^{-u}\,\dd u=-e^{-u}+C=-e^{-x^2}+C.
$$

这就是第二个问题的答案：$2x$不是累赘，它正是$x^2$的导数，有了它才凑得成。

边界情况：被积函数里要有$\varphi'(x)$这个因子，差一个常数倍可以补上，比如${\int xe^{-x^2}\,\dd x=-\frac12e^{-x^2}+C}$。差一个$x$就不能这样补，因为$x$不是常数，不能提到积分号外面。$\int e^{-x^2}\,\dd x$缺的正是$x$，这样凑不出来。

### 第二类换元法

:term[被积函数]{id="math.calculus.integrand"}里有$\sqrt x$这样碍事的部分时，可以反过来令${x=t^2}$，根号就没了。

::anchor{id="thm-substitution-second"}
**定理（:term[第二类换元法]{id="math.calculus.substitution-second-kind"}，substitution of the second kind）**　设${x=\psi(t)}$在一个区间上有:term[连续]{id="math.calculus.continuous"}（continuous）的:term[导数]{id="math.calculus.derivative"}并且严格单调，$f$在$\psi$的取值范围上连续。设$G(t)$是$f\bigl(\psi(t)\bigr)\psi'(t)$的一个:term[原函数]{id="math.calculus.antiderivative"}，则在$\psi$的取值范围上$\int f(x)\,\dd x=G\bigl(\psi^{-1}(x)\bigr)+C$，其中$\psi^{-1}$是$\psi$的反函数（inverse function）。

读法：把$x$写成$t$的函数，整个积分都改用新变量来写，$\dd x$也要换。对$t$积完，再用反函数换回$x$。

道理：$f$连续，由:term[微积分基本定理]{id="math.calculus.fundamental-theorem-of-calculus"}（fundamental theorem of calculus），它有原函数$F$。由:term[第一类换元法]{id="math.calculus.substitution-first-kind"}，$F\bigl(\psi(t)\bigr)$也是$f\bigl(\psi(t)\bigr)\psi'(t)$的原函数，它和$G$只差一个常数：

$$
G(t)=F\bigl(\psi(t)\bigr)+C_1.
$$

代入${t=\psi^{-1}(x)}$，得${G\bigl(\psi^{-1}(x)\bigr)=F(x)+C_1}$，它正是$f$的原函数。

为什么要单调：积完要换回原来的变量，每个$x$只能对应一个$t$。

比如求$\int\frac{\dd x}{1+\sqrt x}$。令${x=t^2}$，取${t\ge0}$。于是${\sqrt x=t}$，${\dd x=2t\,\dd t}$：

$$
\begin{aligned}
\int\frac{\dd x}{1+\sqrt x}&=\int\frac{2t}{1+t}\,\dd t=\int\Bigl(2-\frac2{1+t}\Bigr)\dd t\\
&=2t-2\ln(1+t)+C\\
&=2\sqrt x-2\ln\bigl(1+\sqrt x\bigr)+C.
\end{aligned}
$$

边界情况：${x=t^2}$在整个实数轴上不单调，要先选定一支。选${t\ge0}$，才有${\sqrt x=t}$。选${t\le0}$也行，不过要写${\sqrt x=-t}$。

### 定积分的换元

::anchor{id="thm-substitution-definite"}
**定理**　设$\varphi$在$[\alpha,\beta]$上有:term[连续]{id="math.calculus.continuous"}的:term[导数]{id="math.calculus.derivative"}，$f$在包含$\varphi$的所有取值的区间上连续，则$\int_\alpha^\beta f\bigl(\varphi(t)\bigr)\varphi'(t)\,\dd t=\int_{\varphi(\alpha)}^{\varphi(\beta)}f(x)\,\dd x$。

读法：换了变量，下限、上限也换成新变量的起点、终点，积分的值不变。$\varphi(\alpha)$可以比$\varphi(\beta)$大，这时右边按[上下限对调的约定](lesson:math.calculus.integral-properties#def-reversed-limits)来算。

道理：设$F$是$f$的:term[原函数]{id="math.calculus.antiderivative"}。由:term[第一类换元法]{id="math.calculus.substitution-first-kind"}，$F\bigl(\varphi(t)\bigr)$是左边:term[被积函数]{id="math.calculus.integrand"}的原函数。由:term[牛顿-莱布尼茨公式]{id="math.calculus.newton-leibniz-formula"}（Newton-Leibniz formula），两边都等于

$$
F\bigl(\varphi(\beta)\bigr)-F\bigl(\varphi(\alpha)\bigr).
$$

为什么方便：上下限跟着换成新变量的范围，积完不必换回原来的变量。公式两个方向都用得上：

- 从左往右用，是第一类换元法。令${u=x^2}$，${\int_0^{\sqrt\pi}2x\cos x^2\,\dd x=\int_0^\pi\cos u\,\dd u=0}$。
- 从右往左用，是:term[第二类换元法]{id="math.calculus.substitution-second-kind"}。令${x=\varphi(t)}$，再选好$t$的范围，让$x$正好从原来的下限走到上限（例 2）。

现在回答开头的第一个问题。令${u=x^2}$。$x$从 0 走到 1 时，$u$也从 0 走到 1：

$$
\int_0^12xe^{-x^2}\,\dd x=\int_0^1e^{-u}\,\dd u=1-\frac1e\approx0.632.
$$

右边换个字母，就是$e^{-x}$在$[0,1]$上的积分。两块面积相等不是巧合，它们是同一个积分的两种写法。

有两个常用的特例：

- 平移：${\int_a^bf(x+c)\,\dd x=\int_{a+c}^{b+c}f(u)\,\dd u}$。图形左右平移，面积不变。
- 伸缩：${k\ne0}$时，${\int_a^bf(kx)\,\dd x=\frac1k\int_{ka}^{kb}f(u)\,\dd u}$。${k>0}$时，图形的宽变为原来的$\frac1k$，高不变，面积也变为原来的$\frac1k$。

边界情况：被积函数要整个写成新变量的函数，一个旧变量也不能剩。剩下一个$x$时照感觉硬换，会算出荒唐的结果，例子见第 8 题。

## 几何图像

:::anim{component="function-plot"}
range: { x: [-0.2, 5], y: [-3, 2.3] }
functions:
  - expr: "2*x*cos(x^2) + 0*sqrt(x*(b - x))"
    label: |
      $y=2x\cos x^2$，$0\le x\le b$
  - expr: "cos(x) + 0*sqrt(x*(b^2 - x))"
    label: |
      $y=\cos u$，$0\le u\le b^2$
  - expr: "sin(x^2) + 0*sqrt(x*(b - x))"
    label: |
      $\int_0^x2t\cos t^2\,\dd t=\sin x^2$
  - expr: "sin(x) + 0*sqrt(x*(b^2 - x))"
    label: |
      $\int_0^u\cos s\,\dd s=\sin u$
points:
  - { x: "b", y: "sin(b^2)" }
  - { x: "b^2", y: "sin(b^2)" }
sliders:
  - name: b
    min: 0.5
    max: 2.2
    step: 0.02
    default: 1.2
    label: |
      积分上限$b$
:::

横轴同时当$x$轴和$u$轴用。蓝色曲线是${y=2x\cos x^2}$，画在$[0,b]$上。橙色曲线是${y=\cos u}$，画在$[0,b^2]$上。绿色、紫色曲线分别是它们从$0$积起的积分。

拖动$b$，两个圆点总在同一高度$\sin b^2$，也就是${\int_0^b2x\cos x^2\,\dd x=\int_0^{b^2}\cos u\,\dd u}$。

把两块图形都切成窄条。蓝色曲线下$x$处的一条，对应橙色曲线下${u=x^2}$处的一条，两条的面积相等。它们的高一般不同，差的是因子$2x$，靠宽来补。宽怎样变，见第 7 题。

## 例题

### 例 1　两个凑微分

求$\int\tan x\,\dd x$和$\int\frac{\dd x}{x\ln x}$。

**为什么想到这么做**：${\tan x=\frac{\sin x}{\cos x}}$，分子差一个负号就是分母的:term[导数]{id="math.calculus.derivative"}，所以令${u=\cos x}$。第二个里有因子$\frac1x$，它正是$\ln x$的导数，所以令${u=\ln x}$。

**推导**：第一个，${u=\cos x}$，${\dd u=-\sin x\,\dd x}$，

$$
\int\tan x\,\dd x=-\int\frac{\dd u}u=-\ln|u|+C=-\ln|\cos x|+C.
$$

第二个，${u=\ln x}$，${\dd u=\frac{\dd x}x}$，

$$
\int\frac{\dd x}{x\ln x}=\int\frac{\dd u}u=\ln|u|+C=\ln\bigl|\ln x\bigr|+C.
$$

两个结果都在:term[被积函数]{id="math.calculus.integrand"}有定义的每个区间上成立。看上去毫不相干的两个积分，换元以后是同一个$\int\frac{\dd u}u$。凑的时候要练的眼力，就是看出哪一块是哪一块的导数。

### 例 2　去掉根号

求$\int_1^4\frac{\dd x}{x+\sqrt x}$。

**为什么想到这么做**：麻烦在$\sqrt x$。令${x=t^2}$，取${t\ge0}$，根号就成了$t$。$x$从 1 走到 4 时，$t$从 1 走到 2。上下限换成 1 和 2，积完不必代回。

**推导**：${\dd x=2t\,\dd t}$，所以

$$
\begin{aligned}
\int_1^4\frac{\dd x}{x+\sqrt x}&=\int_1^2\frac{2t\,\dd t}{t^2+t}=\int_1^2\frac{2\,\dd t}{t+1}\\
&=2\ln(t+1)\Big|_1^2=2\ln\frac32\approx0.811.
\end{aligned}
$$

估一估大小：在$[1,4]$上，:term[被积函数]{id="math.calculus.integrand"}从$\frac12$降到$\frac16$。区间长 3，所以积分在$\frac12$和$\frac32$之间，算出的数在里面。

## 常见误区

- 「$\int\cos2x\,\dd x=\sin2x+C$。」求导验算，${(\sin2x)'=2\cos2x}$，多了因子$2$。正确的是$\frac12\sin2x+C$。
- 「:term[定积分]{id="math.calculus.definite-integral"}（definite integral）换元以后，上下限不用换。」$\int_0^{\sqrt\pi}2x\cos x^2\,\dd x$令${u=x^2}$，上下限如果照抄，就得到错误的$\sin\sqrt\pi$。要么换限、不代回，要么代回、用原来的限，不能混着来。
- 「换元时只换:term[被积函数]{id="math.calculus.integrand"}里的$x$，$\dd x$不用管。」看$\int_0^1\sqrt x\,\dd x$，令${x=t^2}$。$\dd x$也要换成$2t\,\dd t$，得${\int_0^12t^2\,\dd t=\frac23}$。写成${\int_0^1t\,\dd t=\frac12}$就错了。
