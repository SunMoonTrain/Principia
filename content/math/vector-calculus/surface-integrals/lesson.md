---
id: math.vector-calculus.surface-integrals
title: |
  曲面积分与通量
goal: |
  会计算对面积的曲面积分和向量场穿过曲面的通量。
prerequisites: [math.vector-calculus.parametric-surfaces, math.vector-calculus.vector-fields]
minutes: 29
summary: |
  曲面积分把曲面上的小块累加；通量是场沿法向的分量的面积分。
status: reviewed
---

## 这一节要回答的问题

河里拦一张平的渔网，网眼很大，不妨碍水流。网正对着水流时，每秒有 2 立方米的水穿过它。把网斜过来，让它的正面偏开水流 60°。水一样急，网一样大，每秒穿过的水还有多少？

真的渔网会鼓成一个兜，各处斜的角度都不同。这时每秒穿过的水，又该怎样加起来？

## 讲解

### 对面积的曲面积分

先看一件和方向无关的事。一个圆顶用同一种材料做成，各处厚薄不一样，它的质量怎样算？把它分成很多小块，每一小块差不多是均匀的。小块的质量是面密度（surface density，单位面积的质量）乘面积，加起来就近似是总质量。

::anchor{id="def-surface-integral-area"}
设$S$是:term[光滑曲面]{id="math.vector-calculus.smooth-surface"}（smooth surface）$\vb r(u,v)$，$(u,v)$在有界闭区域$D$里变化，$D$里不同的点变成$S$上不同的点，$f$在$S$上:term[连续]{id="math.vector-calculus.continuous"}（continuous）。把$S$分成小块，第$k$块的面积是$\Delta a_k$，在上面任取一点$\vb r_k^*$。和$\sum f(\vb r_k^*)\Delta a_k$在小块越分越细时的极限，叫作$f$在$S$上的:term[对面积的曲面积分]{id="math.vector-calculus.surface-integral-area"}（surface integral with respect to area），记作$\iint_Sf\,\dd a$。用参数算，就是${\iint_Sf\,\dd a=\iint_Df\bigl(\vb r(u,v)\bigr)|\vb r_u\times\vb r_v|\,\dd u\dd v}$。

在$D$的边界上可以放宽：不同的点可以变成同一点，$\vb r_u\times\vb r_v$也可以是$\vb 0$。用经度、纬度描球面，就是这样。

读法：把曲面上每一小块的$f$值，乘上这一块的面积，加起来。$f$是面密度时，得到质量。$f$处处等于$1$时，得到曲面的面积。

为什么能用参数算：每一小块的面积约是$|\vb r_u\times\vb r_v|\Delta u\Delta v$。这正是[参数曲面与曲面面积](lesson:math.vector-calculus.parametric-surfaces#thm-surface-area)里的:term[面积元]{id="math.vector-calculus.area-element"}（area element）$\dd a$。

曲面由几块光滑曲面拼成时，逐块算，再相加。例如立方体的表面，就是六个面上的积分之和。

边界情况：$\dd a$是面积，没有正负，不管曲面的哪一面朝外。换一组参数，只要同样只描一遍，结果也不变。

### 有向曲面

再看开头的渔网。水从这一面流到那一面算正，流回来就算负。所以得先说好，网的哪一面是正面。

::anchor{id="def-oriented-surface"}
在:term[光滑曲面]{id="math.vector-calculus.smooth-surface"}$S$上处处选定一个单位法向量（unit normal vector）$\vb n$，并且让它随点:term[连续]{id="math.vector-calculus.continuous"}地变化，这样的曲面叫作:term[有向曲面]{id="math.vector-calculus.oriented-surface"}（oriented surface）。曲面:term[分片光滑]{id="math.vector-calculus.piecewise-smooth-surface"}（piecewise smooth）时，在每一块上这样选，并且跨过棱走到相邻的一块，$\vb n$仍指向曲面的同一侧。包住一块空间的曲面叫作:term[闭曲面]{id="math.vector-calculus.closed-surface"}（closed surface），例如球面、立方体的表面。闭曲面上约定$\vb n$指向外面，叫作:term[外法向]{id="math.vector-calculus.outward-normal"}（outward normal）。

读法：$\vb n$从哪一面伸出来，哪一面就是正面。反着水流撑一张网，和顺着撑，正面不同，算出的正负就不同。

为什么棱上要另说：立方体的顶面，法向量朝上。侧面的法向量朝旁边。跨过一条棱，$\vb n$的方向突然变了，不可能连续。可是两块上的$\vb n$都指向外面，仍是同一侧。

一一对应的光滑:term[参数曲面]{id="math.vector-calculus.parametric-surface"}（parametric surface）自带一个方向：

$$
\vb n=\frac{\vb r_u\times\vb r_v}{|\vb r_u\times\vb r_v|} .
$$

交换$u$、$v$的次序，方向就反过来。参数区域的两条边在曲面上粘到一起时，还要看两边算出的$\vb n$一不一样。

边界情况：把长纸带扭半圈，两端粘起来，得到:term[莫比乌斯带]{id="math.topology.mobius-strip"}（Möbius strip）。它只有一面，不能取成有向曲面。为什么，留给第 7 题。

::anchor{id="def-vector-area-element"}
有向曲面上的${\dd\vb a=\vb n\,\dd a}$叫作:term[有向面积元]{id="math.vector-calculus.vector-area-element"}（vector area element）：方向是法向量，长度是一小块的面积。用参数算时，$\vb r_u\times\vb r_v$和$\vb n$同向的话，${\dd\vb a=(\vb r_u\times\vb r_v)\,\dd u\dd v}$。反向时，右边要添一个负号。

读法：一支箭头垂直立在小块的正面。它一次记下两件事：这一块有多大，朝着哪边。

### 通量

看渔网上面积为$\Delta a$的一小块，水以速度$\vb F$斜着穿过它。在很短的时间$\Delta t$里，穿过去的水填满一个斜着的柱体。柱体的底面积是$\Delta a$，高是位移$\vb F\Delta t$沿法向的分量$(\vb F\cdot\vb n)\Delta t$。所以每秒穿过这一小块的水是$(\vb F\cdot\vb n)\Delta a$。

::anchor{id="def-flux"}
:term[向量场]{id="math.vector-calculus.vector-field"}（vector field）$\vb F$在:term[有向曲面]{id="math.vector-calculus.oriented-surface"}$S$上:term[连续]{id="math.vector-calculus.continuous"}，${\iint_S\vb F\cdot\vb n\,\dd a=\iint_S\vb F\cdot\dd\vb a}$叫作$\vb F$穿过$S$的:term[通量]{id="math.vector-calculus.flux"}（flux）。用参数算（$\vb r_u\times\vb r_v$和$\vb n$同向）：${\iint_S\vb F\cdot\dd\vb a=\iint_D\vb F\bigl(\vb r(u,v)\bigr)\cdot(\vb r_u\times\vb r_v)\,\dd u\dd v}$。$S$是:term[闭曲面]{id="math.vector-calculus.closed-surface"}、取:term[外法向]{id="math.vector-calculus.outward-normal"}时，记作$\oint_S\vb F\cdot\dd\vb a$。

读法：$\vb F$是水的流速时，通量是每秒从反面穿到正面的水，倒着穿过来的算负。闭曲面取外法向时，通量就是每秒净流出去的水。

为什么只用法向的分量：贴着曲面流的那一部分，不穿过它。

现在可以回答开头的问题。设水流处处一样，网是平的。水流和$\vb n$的夹角记作$\theta$，网的面积记作$A$，通量就是

$$
\vb F\cdot\vb n\,A=|\vb F|\,A\cos\theta .
$$

正对着水流时是 2 立方米。偏开 60°，${\cos60°=\frac12}$，只剩 1 立方米。偏到 90°，水贴着网流，一点也不穿过。

网鼓成兜时，各处的$\theta$不同，就一小块一小块地算，再加起来。上面的积分做的正是这件事。

边界情况：$\vb n$换成相反的方向，通量变号。通量是零，是不是就没有水穿过？留给第 8 题。

## 几何图像

![两幅图并排。左图：曲面上的一小块，画成斜放的平行四边形，涂成浅蓝色；它的法向量 n 画成绿色箭头，水的速度 v 画成另一个箭头，斜着穿过这一小块；以这一小块为底、沿 v 拉出的斜柱体用虚线画出，下面写着「每秒穿过的水 = (v · n) Δa」。右图：一个球面，球面上几个点画着朝外的绿色法向量，下面写着「闭曲面取外法向：通量是净流出的量」。](flux.svg)

左图里，让流速大小不变，把速度和法向量的夹角从 0° 加大到 90°。斜柱体越来越扁，穿过的水越来越少。到 90° 时，速度贴着曲面，一点也不穿过。箭头和柱体的长短没有按同一个比例画。

右图里，:term[闭曲面]{id="math.vector-calculus.closed-surface"}默认取:term[外法向]{id="math.vector-calculus.outward-normal"}，往外流出的算正，流进来的算负。

## 例题

### 例 1　半球壳的质量

一个圆顶是半径为$a$的上半球面${x^2+y^2+z^2=a^2}$（${z\ge0}$）。取合适的单位，面密度是${\rho=z}$，越往上越厚。求它的质量。

**为什么想到这么做**：质量是面密度的:term[对面积的曲面积分]{id="math.vector-calculus.surface-integral-area"}。用:term[球坐标]{id="math.vector-calculus.spherical-coordinates"}（spherical coordinates）的两个角作参数，${\dd a=a^2\sin\theta\,\dd\theta\dd\varphi}$，上半球是${0\le\theta\le\frac\pi2}$。

**推导**：在球面上${z=a\cos\theta}$，质量是

$$
\int_0^{2\pi}\int_0^{\pi/2}a\cos\theta\cdot a^2\sin\theta\,\dd\theta\dd\varphi=2\pi a^3\cdot\frac12=\pi a^3 .
$$

圆顶的面积是$2\pi a^2$，所以平均的面密度是$\frac a2$，正好是顶上那个最大值的一半。

[曲线积分](lesson:math.vector-calculus.line-integrals)例 1 里半圆形的铁丝，也是越往上越粗，平均值却约是最大值的$0.64$倍。

差别在哪里？铁丝在顶上走得平，靠近最高处的部分占得多。球面上，高度差一样的带子面积都一样，每个高度占得一样多。这条性质见[参数曲面与曲面面积](lesson:math.vector-calculus.parametric-surfaces)第 7 题。

### 例 2　沿半径向外的场穿过球面

求${\vb F=(x,y,z)}$穿过半径为$a$、以原点为球心的球面的:term[通量]{id="math.vector-calculus.flux"}，取:term[外法向]{id="math.vector-calculus.outward-normal"}。

**为什么想到这么做**：球面上的外法向就是$\frac{\vb r}a$，$\vb F$也沿半径。点积（dot product）很好算，不必用参数硬算。

**推导**：在球面上${\vb n=\frac{(x,y,z)}a}$，所以

$$
\vb F\cdot\vb n=\frac{x^2+y^2+z^2}a=a ,
$$

是常数。通量是${\oint_Sa\,\dd a=a\cdot4\pi a^2=4\pi a^3}$，前一个$a$是半径，$\dd a$是:term[面积元]{id="math.vector-calculus.area-element"}。

再用参数验算。${\vb r_\theta\times\vb r_\varphi=a\sin\theta\,\vb r}$，和外法向同向。${\vb F\cdot(\vb r_\theta\times\vb r_\varphi)=a^3\sin\theta}$，积分是

$$
\int_0^{2\pi}\int_0^\pi a^3\sin\theta\,\dd\theta\dd\varphi=4\pi a^3 .
$$

半径变为 2 倍，通量变为 8 倍：球面上的流速变为 2 倍，面积变为 4 倍。通量和球的体积按同样的倍数变，这不是巧合，道理见[高斯公式（散度定理）](lesson:math.vector-calculus.divergence-theorem)。

## 常见误区

- 「:term[通量]{id="math.vector-calculus.flux"}是$\iint_S|\vb F|\,\dd a$。」只有沿法向的分量$\vb F\cdot\vb n$才穿过曲面。贴着曲面的部分不算，倒着穿过来的还要算负。
- 「用参数算通量时，$\vb r_u\times\vb r_v$朝哪边都不用管。」它可能和选定的$\vb n$反向，这时要添一个负号。通量由场、曲面和选定的$\vb n$决定，和用哪组参数无关。
- 「${\iint_Sf\,\dd a=\iint_Df\,\dd u\dd v}$。」漏了$|\vb r_u\times\vb r_v|$。$\dd u\dd v$是参数区域的面积，不是曲面上的面积。
- 「每张曲面都能分出正面和反面。」:term[莫比乌斯带]{id="math.topology.mobius-strip"}只有一面，不能取成:term[有向曲面]{id="math.vector-calculus.oriented-surface"}（第 7 题）。
