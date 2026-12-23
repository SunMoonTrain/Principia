---
id: math.calculus.higher-derivatives
title: |
  高阶导数
goal: |
  会求函数的高阶导数，并用莱布尼茨公式求乘积的高阶导数。
prerequisites: [math.calculus.elementary-derivatives, math.calculus.chain-rule]
minutes: 24
summary: |
  导数再求导得高阶导数；乘积的$n$阶导数按二项式系数展开。
status: reviewed
---

## 这一节要回答的问题

1972 年秋天，美国总统尼克松宣布，通货膨胀加剧的速度正在放慢。听上去是个好消息。照这句话，当时的物价是在涨，还是在跌？

后来有数学家打趣说，在任的总统为了连任用上这个数学概念，这还是头一次。他说的是哪个概念？

还有一个问题。$\sin x$求一次导是$\cos x$。求一百次导，会得到什么？

## 讲解

### 二阶导数

自由下落的物体，$t$秒内大约落下${s(t)=4.9t^2}$米，速度是${v(t)=s'(t)=9.8t}$米每秒。速度也在变，每秒增加$9.8$米每秒：${v'(t)=9.8}$，这就是重力加速度。加速度是:term[导数]{id="math.calculus.derivative"}（derivative）的导数。

::anchor{id="def-second-derivative"}
设$f$在$x$和它附近都:term[可导]{id="math.calculus.differentiable"}（differentiable）。如果:term[导函数]{id="math.calculus.derivative-function"}（derivative function）$f'$在$x$处又可导，它的导数叫作$f$在$x$处的:term[二阶导数]{id="math.calculus.second-derivative"}（second derivative），记作$f''(x)$、$y''$或$\dv{^2y}{x^2}$。

读法：先求一次导，得到一个新函数，再对它求一次导。

为什么这样定义：$f'$说的是$f$变化的快慢。$f'$自己也在变，它变化的快慢就是$f''$。位置的二阶导数是加速度。

在图上，$f'$是:term[切线]{id="math.calculus.tangent-line"}（tangent line）的斜率，$f''$就是斜率的变化率。它的正负在图上怎样看，见第 7 题和[凹凸性与拐点](lesson:math.calculus.concavity)。

边界情况：$f$可导，$f'$不一定可导。${f(x)=x|x|}$的导数是${f'(x)=2|x|}$。它在$0$处不可导，所以$f''(0)$不存在。

### n 阶导数

::anchor{id="def-higher-derivative"}
一般地，$f$的$n-1$阶导数的:term[导数]{id="math.calculus.derivative"}叫作$f$的$n$阶导数，记作$f^{(n)}(x)$或$\dv{^ny}{x^n}$。二阶和二阶以上的导数统称:term[高阶导数]{id="math.calculus.higher-derivative"}（higher-order derivative）。约定$f^{(0)}=f$，$f^{(1)}=f'$。

读法：$n$阶导数就是接连求$n$次导。

为什么要这样记：一撇一撇写下去，$f''''$很难数清楚，所以四阶起写成$f^{(4)}$。括号用来和$4$次方$f^4$区分。

边界情况：对$m$次多项式求$m$次导，得到一个常数，等于最高次项的系数乘$m!$。再求导就一直是$0$。

现在看开头的那句话。记物价为$P(t)$，粗略地说，通货膨胀就是物价上涨的速度$P'$。通货膨胀加剧的速度，就是$P'$增大的速度$P''$。

说它正在放慢，就是说$P''$在减小，也就是三阶导数$P'''$是负的。那位数学家说的概念，正是三阶导数。

可$P''$减小，不等于$P''$已经是负的。有通货膨胀，$P'$就是正的。通货膨胀还在加剧，$P''$就也是正的，$P'$还在变大。

所以照这句话，物价不但在涨，而且越涨越快。好消息只有一条：它变快的势头弱了一点。

几个常用函数的$n$阶导数，可以先求几阶，看出规律：

$$
\begin{aligned}
(e^{ax})^{(n)}&=a^ne^{ax},\\
(\sin x)^{(n)}&=\sin\Bigl(x+\frac{n\pi}2\Bigr),\\
(\cos x)^{(n)}&=\cos\Bigl(x+\frac{n\pi}2\Bigr).
\end{aligned}
$$

第一个由:term[链式法则]{id="math.calculus.chain-rule"}（chain rule，见[链式法则](lesson:math.calculus.chain-rule)）得到：每求一次导，多一个因子$a$。

第二个是因为${(\sin x)'=\cos x=\sin\bigl(x+\frac\pi2\bigr)}$。求一次导，图像向左平移$\frac\pi2$。再求导，再平移（见几何图像）。第三个同理。

平移四次，合起来是$2\pi$，正好是一个周期，$\sin x$又回到自己。一百是四的倍数，所以求一百次导，得到的还是$\sin x$。

严格地说，看出规律以后，要用:term[数学归纳法]{id="math.logic-sets.mathematical-induction"}（mathematical induction）证明。例 1 是一个完整的例子。

### 莱布尼茨公式

乘积求两次导：

$$
(uv)''=(u'v+uv')'=u''v+2u'v'+uv''.
$$

再求一次导，得

$$
(uv)'''=u'''v+3u''v'+3u'v''+uv'''.
$$

系数$1,2,1$和$1,3,3,1$，正是展开平方、立方时的二项式系数。

::anchor{id="thm-leibniz"}
**:term[莱布尼茨公式]{id="math.calculus.leibniz-formula"}（Leibniz rule）**　$u$、$v$都$n$阶:term[可导]{id="math.calculus.differentiable"}时，$uv$也$n$阶可导，并且$(uv)^{(n)}=\sum_{k=0}^n\binom nku^{(n-k)}v^{(k)}$。

读法：$n$次求导，每一次落在$u$上或者落在$v$上。有$k$次落在$v$上的分法共$\binom nk$种，这就是那一项的系数。

道理：和二项式定理的证明一样，用:term[数学归纳法]{id="math.logic-sets.mathematical-induction"}。${n=1}$时就是:term[乘积法则]{id="math.calculus.product-rule"}（product rule）。设公式对$n$成立，再求一次导。由乘积法则，每一项里的$u^{(n-k)}v^{(k)}$变成

$$
u^{(n-k+1)}v^{(k)}+u^{(n-k)}v^{(k+1)}.
$$

再合并同类项。${1\le k\le n}$时，$u^{(n+1-k)}v^{(k)}$有两个来源，系数是

$$
\binom nk+\binom n{k-1}=\binom{n+1}k.
$$

头尾两项$u^{(n+1)}v$和$uv^{(n+1)}$都只有一个来源，系数是$1$。这正是$n+1$时的公式。

它最有用的时候，是有一个因子是多项式。多项式求几次导就变成$0$，和式里只剩几项（例 2）。

边界情况：公式要两个因子各自$n$阶可导，只知道乘积$n$阶可导不够。比如${|x|\cdot|x|=x^2}$处处可导，$|x|$在$0$处却不可导，公式的右边没有意义。

## 几何图像

:::anim{component="function-plot"}
range: { x: [-6.3, 6.3], y: [-1.6, 1.6] }
functions:
  - expr: "sin(x)"
    label: |
      $y=\sin x$
  - expr: "sin(x + k*pi/2)"
    label: |
      $y=(\sin x)^{(k)}$
sliders:
  - name: k
    min: 0
    max: 8
    step: 1
    default: 1
    label: |
      求导的次数$k$
:::

橙色曲线是$\sin x$的$k$阶:term[导数]{id="math.calculus.derivative"}。${k=1}$时它是$\cos x$，也就是把蓝色曲线向左平移$\frac\pi2$。每多求一次导，就再向左平移$\frac\pi2$。

${k=2}$时得到$-\sin x$，两条曲线上下相反。${k=4}$时橙色和蓝色重合，又回到$\sin x$。$\sin x$的各阶导数，四个一循环。

## 例题

### 例 1　看出规律，再用归纳法证明

求${f(x)=\frac1{1+x}}$的$n$阶:term[导数]{id="math.calculus.derivative"}。再写出$\ln(1+x)$的$n$阶导数（${x>-1}$）。

**为什么想到这么做**：${f=(1+x)^{-1}}$是整数次幂。每求一次导，指数减$1$，前面多一个因子。先算几阶找规律，再用:term[数学归纳法]{id="math.logic-sets.mathematical-induction"}证明。

**推导**：先求三阶，

$$
f'=-(1+x)^{-2},\quad f''=2(1+x)^{-3},\quad f'''=-6(1+x)^{-4}.
$$

符号正负相间，系数是阶乘，指数每次减$1$。所以猜

$$
f^{(n)}=(-1)^nn!\,(1+x)^{-n-1}.
$$

${n=1}$时它成立。设它对$n$成立，再求一次导，得

$$
\begin{aligned}
f^{(n+1)}&=(-1)^nn!\cdot(-n-1)(1+x)^{-n-2}\\
&=(-1)^{n+1}(n+1)!\,(1+x)^{-n-2}.
\end{aligned}
$$

这正是把$n$换成$n+1$的式子，所以它对每个正整数$n$成立。

再看$\ln(1+x)$，它的一阶导数就是$f$。所以它的$n$阶导数是$f$的$n-1$阶导数，

$$
\bigl(\ln(1+x)\bigr)^{(n)}=f^{(n-1)}=\frac{(-1)^{n-1}(n-1)!}{(1+x)^n},\qquad n\ge1.
$$

在${x=0}$处，$\ln(1+x)$的各阶导数，绝对值依次是$1,1,2,6,24,\dots$，越来越大。它的图像在原点附近看着平缓，求导次数多了，得到的数却大得惊人。

### 例 2　一个因子是多项式

求$(x^2\sin x)^{(10)}$。

**为什么想到这么做**：直接求十次导太长。用:term[莱布尼茨公式]{id="math.calculus.leibniz-formula"}，取${u=\sin x}$，${v=x^2}$。$x^2$的三阶以上（含三阶）:term[导数]{id="math.calculus.derivative"}都是$0$，和式里只剩${k=0,1,2}$三项。

**推导**：三项是

$$
\begin{aligned}
(x^2\sin x)^{(10)}&=\binom{10}0(\sin x)^{(10)}\,x^2+\binom{10}1(\sin x)^{(9)}\cdot2x\\
&\quad+\binom{10}2(\sin x)^{(8)}\cdot2.
\end{aligned}
$$

$\sin x$的导数四个一循环。求八次回到$\sin x$，再求一次是$\cos x$，再求一次是$-\sin x$。代进去，

$$
(x^2\sin x)^{(10)}=-x^2\sin x+20x\cos x+90\sin x.
$$

求了十次导，写出来只有三项。这是因为$x^2$求三次导就成了$0$，后面的项一个也不剩。

## 常见误区

- 「$f^{(n)}(x)$是$f(x)$的$n$次方。」带括号的$n$表示求导的次数。$n$次方写成$f^n$或$[f(x)]^n$。
- 「$(uv)''=u''v''$。」取${u=v=x}$。左边是${(x^2)''=2}$，右边却是$0$。正确的是$u''v+2u'v'+uv''$。
- 「$f$:term[可导]{id="math.calculus.differentiable"}，$f'$就可导。」$x|x|$处处可导，它的:term[导数]{id="math.calculus.derivative"}$2|x|$在$0$处不可导。
