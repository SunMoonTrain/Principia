---
id: math.vector-calculus.line-integrals
title: |
  曲线积分
goal: |
  会计算对弧长的曲线积分和向量场沿曲线的积分（做功）。
prerequisites: [math.vector-calculus.vector-fields, math.vector-calculus.space-curves]
minutes: 24
summary: |
  曲线积分沿曲线逐段累加：对弧长积得质量，沿切向积得功。
status: reviewed
---

## 这一节要回答的问题

一个圆形水池里，水绕着中心逆时针转，离中心越远，流得越快。小船停在东边的池沿，要把它慢慢拖到正对面的西边。可以贴着北边的池沿走半圈，也可以贴着南边的池沿走半圈。

两条路一样长，起点、终点也都一样。水推船的力，在两条路上做的功（work）一样多吗？一路上力的方向时时在变，这样的功又该怎样算？

## 讲解

### 对弧长的曲线积分

先看一件和方向无关的事。一根弯铁丝，各处粗细不一样，它的质量怎样算？把它截成很多小段，每一小段差不多是均匀的。小段的质量是线密度（linear density，单位长度的质量）乘长度，加起来就近似是总质量。

::anchor{id="def-arc-length-integral"}
设$C$是:term[光滑曲线]{id="math.vector-calculus.smooth-curve"}（smooth curve）$\vb r(t)$（${a\le t\le b}$），$f$在$C$上:term[连续]{id="math.vector-calculus.continuous"}（continuous）。把$C$分成小段，第$k$段的弧长（arc length）是$\Delta s_k$，在上面任取一点$\vb r_k^*$。和$\sum f(\vb r_k^*)\Delta s_k$在小段越分越细时的极限，叫作$f$沿$C$的:term[对弧长的曲线积分]{id="math.vector-calculus.arc-length-line-integral"}（line integral with respect to arc length），记作$\int_Cf\,\dd s$。用参数算，就是${\int_Cf\,\dd s=\int_a^bf\bigl(\vb r(t)\bigr)|\vb r'(t)|\,\dd t}$。

读法：沿着曲线，把每一小段上的$f$值乘上这一段的长度，加起来。$f$是铁丝的线密度时，得到质量。$f$处处等于$1$时，得到弧长。

为什么能用参数算：参数走过一小步$\Delta t_k$，曲线上走过的长度约是$|\vb r'(t_k)|\Delta t_k$。所以${\dd s=|\vb r'(t)|\,\dd t}$。长度没有正负，反着走结果不变。换一种参数，结果也不变（第 5 题）。

边界情况：同一段路走了两遍，就算两遍。例如绕圆走两圈，$f$处处等于$1$时得到的是周长的两倍。

一个常用的估计：设曲线的弧长是$L$，在曲线上${|f|\le M}$，则

$$
\Bigl|\int_Cf\,\dd s\Bigr|\le ML .
$$

积分算不出来时，用它也能知道积分的绝对值至多有多大。

### 向量场的曲线积分

再看开头的船。走过一小段位移$\Delta\vb r$，力$\vb F$做的功是$\vb F\cdot\Delta\vb r$。只有沿位移方向的分力做功：顺着走是正的，逆着走是负的，和位移垂直的分力不做功。

::anchor{id="def-line-integral"}
$C$是从$A$到$B$的:term[光滑曲线]{id="math.vector-calculus.smooth-curve"}$\vb r(t)$（${a\le t\le b}$，${\vb r(a)=A}$，${\vb r(b)=B}$），:term[向量场]{id="math.vector-calculus.vector-field"}（vector field）$\vb F$在$C$上:term[连续]{id="math.vector-calculus.continuous"}。${\int_C\vb F\cdot\dd\vb r=\int_a^b\vb F\bigl(\vb r(t)\bigr)\cdot\vb r'(t)\,\dd t}$叫作$\vb F$沿$C$的:term[曲线积分]{id="math.vector-calculus.line-integral"}（line integral）。$\vb F$是力时，它就是力沿$C$做的功。分量写法是$\int_CP\,\dd x+Q\,\dd y+R\,\dd z$，物理书常把$\dd\vb r$写成$\dd\vb l$。

读法：把曲线切成一小段一小段的位移，把每一段上力做的功加起来。

为什么这样定义：参数走过一小步$\Delta t$，位移约是$\vb r'(t)\Delta t$，做的功约是$\vb F\cdot\vb r'(t)\Delta t$。小段越分越细，这些功的和就趋于上面的积分。

它也能写成:term[对弧长的曲线积分]{id="math.vector-calculus.arc-length-line-integral"}。记$\vb T$为:term[单位切向量]{id="math.vector-calculus.unit-tangent-vector"}（unit tangent vector），则

$$
\vb F\cdot\vb r'(t)\,\dd t=(\vb F\cdot\vb T)\,\dd s .
$$

所以它累加的正是切向分量$\vb F\cdot\vb T$。走的方向反过来，每一段位移变号，积分也变号。方向不变时换一种参数，结果不变（第 5 题）。

::anchor{id="def-oriented-curve"}
规定了沿哪个方向走的曲线叫作:term[有向曲线]{id="math.vector-calculus.oriented-curve"}（oriented curve）。$-C$表示同一条曲线反着走，${\int_{-C}\vb F\cdot\dd\vb r=-\int_C\vb F\cdot\dd\vb r}$。

曲线有尖角、但是:term[分段光滑]{id="math.vector-calculus.piecewise-smooth"}（piecewise smooth）时，上面两种积分都逐段算，再相加。例如沿三角形的边界走一圈，就是三条边上的积分之和。

### 环量

::anchor{id="def-circulation"}
起点和终点重合的曲线叫作:term[闭曲线]{id="math.vector-calculus.closed-curve"}（closed curve）。:term[向量场]{id="math.vector-calculus.vector-field"}$\vb F$沿有向闭曲线$C$的:term[曲线积分]{id="math.vector-calculus.line-integral"}记作$\oint_C\vb F\cdot\dd\vb r$，叫作$\vb F$沿$C$的:term[环量]{id="math.vector-calculus.circulation"}（circulation）。

闭曲线的走向说的是往哪边绕，例如逆时针。从哪一点算起，环量都一样：换一个起点，只是把同样的几段换个次序相加。

为什么这样定义：$\vb F$是水的速度场（velocity field）时，环量量的是水总体上顺不顺着这一圈流。绕原点转动的场$(-y,x)$，沿逆时针的圆处处顺着走，环量为正（例 2）。它和:term[旋度]{id="math.vector-calculus.curl"}（curl）的关系，到[格林公式](lesson:math.vector-calculus.greens-theorem)里会看得清楚。

边界情况：环量为零，场不一定为零，也不一定处处和曲线垂直。常向量场$(1,0)$沿逆时针的单位圆，上半圈逆着场走，下半圈顺着场走。两半正好抵消，环量是零。

## 几何图像

![三幅小图并排。左图：一条从 A 弯到 B 的曲线，曲线上四个点各画一个灰色箭头表示力 F，和一个蓝色箭头表示 F 沿曲线切线方向的分量，下面写着「功：切向分量乘小段长度，加起来」。中图：单位圆和场 (−y, x) 在圆上八个点的箭头，箭头都顺着逆时针方向贴着圆，下面写着「(−y, x)：处处顺着走，环量为正」。右图：单位圆和场 (x, y) 在圆上八个点的箭头，箭头都沿半径朝外、和圆周垂直，下面写着「(x, y)：箭头处处和圆垂直」。](work.svg)

左图里，只有蓝色的切向分量做功，和曲线垂直的那部分不做功。中、右两图是同一个圆，换了场。中图的箭头处处顺着圆走，:term[环量]{id="math.vector-calculus.circulation"}是正的。右图的场沿圆走一段做多少功，留给第 7 题。

## 例题

### 例 1　半圆形铁丝的质量

铁丝弯成半圆${x^2+y^2=1}$（${y\ge0}$），线密度是${\rho=y}$，越往上越粗。求铁丝的质量。

**为什么想到这么做**：质量是线密度的:term[对弧长的曲线积分]{id="math.vector-calculus.arc-length-line-integral"}。半圆用角度作参数最方便，$\dd s$就是$|\vb r'(t)|\,\dd t$。

**推导**：取${\vb r(t)=(\cos t,\sin t)}$，${0\le t\le\pi}$。这时${|\vb r'(t)|=1}$，所以${\dd s=\dd t}$。在铁丝上${y=\sin t}$，质量是

$$
\int_Cy\,\dd s=\int_0^\pi\sin t\,\dd t=2 .
$$

铁丝长$\pi$，所以平均的线密度约是$0.64$，比最大值$1$的一半还多。这是因为粗的部分占得多：线密度超过$\frac12$的那一段，占了铁丝的三分之二。

### 例 2　同一个场，两条路

接开头的问题。设水推船的力和当地的流速成正比，取合适的单位，就是${\vb F=(-y,x)}$。池沿是单位圆，$x$轴指向东。

求$\vb F$沿单位圆逆时针一圈的:term[环量]{id="math.vector-calculus.circulation"}。再求从$(1,0)$到$(-1,0)$，分别沿上半圆（北边）和下半圆（南边）的:term[曲线积分]{id="math.vector-calculus.line-integral"}。

**为什么想到这么做**：每条路都用角度作参数，算出$\vb F\bigl(\vb r(t)\bigr)\cdot\vb r'(t)$再积分。下半圆也要从东走到西，所以参数取成$(\cos t,-\sin t)$，${0\le t\le\pi}$。

**推导**：逆时针一圈取${\vb r=(\cos t,\sin t)}$，这时

$$
\vb F\cdot\vb r'=(-\sin t,\cos t)\cdot(-\sin t,\cos t)=1 ,
$$

环量是${\int_0^{2\pi}1\,\dd t=2\pi}$。上半圆就是这一圈的前一半，积分是$\pi$。

下半圆取${\vb r=(\cos t,-\sin t)}$，${\vb F=(\sin t,\cos t)}$，这时

$$
\vb F\cdot\vb r'=(\sin t,\cos t)\cdot(-\sin t,-\cos t)=-1 ,
$$

积分是$-\pi$。

两条路的起点、终点都相同，功却一正一负。贴着北边走，水一路推着船，做功$\pi$。贴着南边走，水一路顶着船，做功$-\pi$。两者相差$2\pi$，正好是一圈的环量。

## 常见误区

- 「:term[对弧长的曲线积分]{id="math.vector-calculus.arc-length-line-integral"}反着走也要变号。」$\dd s$是长度，不分走向，所以它不变号。变号的是:term[向量场]{id="math.vector-calculus.vector-field"}的:term[曲线积分]{id="math.vector-calculus.line-integral"}，因为每一段位移都反了。
- 「换一种参数，$\int_C\vb F\cdot\dd\vb r$就变了。」只要走向不变，结果和参数的取法无关（第 5 题）。走向反了才变号。
- 「${\int_Cf\,\dd s=\int_a^bf\bigl(\vb r(t)\bigr)\,\dd t}$。」这里漏了$|\vb r'(t)|$。$\dd t$是参数的增量，不是长度。${|\vb r'(t)|=1}$时两者正好一样，例 1 就是这样，别的参数就不一定了。
- 「:term[环量]{id="math.vector-calculus.circulation"}为零，场就处处和曲线垂直。」环量是各段贡献的总和，正负可以抵消。讲解里的常向量场$(1,0)$就是例子。
