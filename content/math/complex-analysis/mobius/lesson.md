---
id: math.complex-analysis.mobius
title: |
  分式线性变换
goal: |
  会用分式线性变换在圆和直线之间映射，并求把给定三点映到另外三点的变换。
prerequisites: [math.complex-analysis.conformal-maps]
minutes: 35
summary: |
  $\frac{az+b}{cz+d}$（$ad-bc\ne0$）把圆和直线映成圆和直线，三点确定一个变换。
status: reviewed
---

## 这一节要回答的问题

上半平面无边无际，单位圆盘的面积只有$\pi$。能不能把上半平面一点不漏、一点不重地装进单位圆盘，而且每个角都保持不变？

[复变函数与映射](lesson:math.complex-analysis.complex-functions)一节里，$\frac1z$把不过原点的直线映成过原点的圆。有没有一类:term[映射]{id="math.logic-sets.map"}（map），专门在圆和直线之间转换？要是再指定三个点各去哪里，这样的映射找得到吗，有几个？

## 讲解

### 扩充复平面

::anchor{id="def-extended-plane"}
在:term[复平面]{id="math.complex-analysis.complex-plane"}（complex plane）上添一个点$\infty$，得到的$\C\cup\{\infty\}$叫作:term[扩充复平面]{id="math.complex-analysis.extended-complex-plane"}（extended complex plane）。$z\to\infty$指$|z|\to+\infty$。

读法：给平面补上一个「无穷远点」。不管朝哪个方向走，只要离原点的距离趋于无穷大，就算趋于这同一个点。

为什么这样定义：分式$\frac{az+b}{cz+d}$在${z=-\frac dc}$处分母为$0$。只要分子在那里不为$0$，$z$靠近这一点时，分式的:term[模]{id="math.complex-analysis.modulus"}（modulus）就趋于无穷大。添上$\infty$，就可以说这一点映成$\infty$。

直线向两头无限延伸，也可以看成经过$\infty$的「圆」。这样，圆和直线可以放在一起处理。

边界情况：$\infty$不是:term[复数]{id="math.complex-analysis.complex-number"}（complex number）。$\infty-\infty$、$0\cdot\infty$这些式子没有意义。下面用到它的地方，都写明怎么算。

### 分式线性变换

::anchor{id="def-mobius"}
设$a$、$b$、$c$、$d$是:term[复数]{id="math.complex-analysis.complex-number"}，$ad-bc\ne0$。$T(z)=\frac{az+b}{cz+d}$叫作:term[分式线性变换]{id="math.complex-analysis.mobius-transformation"}（Möbius transformation），也叫默比乌斯变换。$c\ne0$时规定$T\bigl(-\frac dc\bigr)=\infty$、$T(\infty)=\frac ac$。$c=0$时规定$T(\infty)=\infty$。

读法：分子、分母都是$z$的一次式，也可以有一个是常数。分母为$0$的那一点送到$\infty$，$\infty$送到两个一次项系数之比。

为什么要${ad-bc\ne0}$：它保证$T$是一一的。看

$$
T(z)-T(w)=\frac{(ad-bc)(z-w)}{(cz+d)(cw+d)},
$$

${z\ne w}$时它不为$0$。要是${ad-bc=0}$，要么分母恒为$0$，要么分式恒等于一个常数，都不合用。

倒过来也行。从${w=\frac{az+b}{cz+d}}$解出${z=\frac{dw-b}{-cw+a}}$，所以$T$的:term[逆映射]{id="math.logic-sets.inverse-map"}（inverse map）也是分式线性变换。连同$\infty$一起看，$T$是:term[扩充复平面]{id="math.complex-analysis.extended-complex-plane"}到自身的一一映射。直接代入还可以验证，两个分式线性变换的复合仍是分式线性变换。

它也保角。导数${T'(z)=\frac{ad-bc}{(cz+d)^2}}$不为$0$。所以${c\ne0}$时，$T$在去掉$-\frac dc$的:term[复平面]{id="math.complex-analysis.complex-plane"}上是:term[共形映射]{id="math.complex-analysis.conformal-map"}（conformal map）。

边界情况：${c=0}$时，$T$就是一次函数$\frac adz+\frac bd$。它把$\infty$映成$\infty$，在整个复平面上共形。

### 分解成三种简单变换

::anchor{id="thm-mobius-decomposition"}
**定理**　每个:term[分式线性变换]{id="math.complex-analysis.mobius-transformation"}都由平移$z\mapsto z+\beta$、旋转伸缩$z\mapsto\alpha z$（$\alpha\ne0$）和倒数$z\mapsto\frac1z$复合而成。

读法：不管系数多复杂，它做的只是挪动、旋转、伸缩和取倒数。

:::proof
**证明**：${c=0}$时${d\ne0}$，${T(z)=\frac adz+\frac bd}$，先旋转伸缩、再平移。${c\ne0}$时，

$$
T(z)=\frac ac-\frac{ad-bc}{c^2}\cdot\frac1{z+\frac dc}.
$$

照这个式子依次做四步：

- 平移$z\mapsto z+\frac dc$。
- 取倒数。
- 乘以$-\frac{ad-bc}{c^2}$，它不为$0$。
- 平移$z\mapsto z+\frac ac$。
:::

### 圆和直线的像

::anchor{id="thm-circles"}
**定理**　:term[分式线性变换]{id="math.complex-analysis.mobius-transformation"}把圆或直线映成圆或直线。$c\ne0$时，原来的圆或直线经过$-\frac dc$，像（image）就是直线，否则是圆。$c=0$时，圆映成圆，直线映成直线。

读法：圆和直线是一家，出不了这一家。经过分母为$0$的点，那一点就被送到$\infty$，所以像是直线。

:::proof
**证明**：由上面的分解，对三种简单变换分别证就行。平移、旋转伸缩把圆映成圆，把直线映成直线。

剩下倒数。圆和直线都能写成

$$
A|z|^2+\bar Bz+B\bar z+C=0,
$$

其中$A$、$C$是实数，${|B|^2>AC}$。反过来，这样的方程表示的都是圆或直线：

- ${A\ne0}$时，配方得$\bigl|z+\frac BA\bigr|^2=\frac{|B|^2-AC}{A^2}$，是圆。
- ${A=0}$时，${B\ne0}$，方程是${2\Re(\bar Bz)+C=0}$，是直线。

令${z=\frac1w}$，两边乘以$|w|^2$，得

$$
C|w|^2+Bw+\bar B\bar w+A=0.
$$

形状相同，系数满足同样的不等式，所以像也是圆或直线。${C=0}$时像是直线，否则是圆，而${C=0}$正是原来经过$0$的情形。

再合起来。${c\ne0}$时，第一步平移把$-\frac dc$送到$0$。所以原来的圆或直线经过$-\frac dc$，取倒数以后就是直线，否则是圆，后两步不改变这一点。${c=0}$时没有取倒数这一步，圆仍是圆，直线仍是直线。
:::

为什么有用：求像不必逐点去算，三步就够。

- 看原来的圆或直线经不经过分母为$0$的点，定下像是直线还是圆。
- 在上面取三个点，算出像。三点定一个圆或一条直线。
- 要知道一个:term[区域]{id="math.complex-analysis.domain"}（domain）映到边界的哪一边，再取区域里一点，看它的像在哪一边。

最后一步只看一点就够。因为圆或直线把:term[扩充复平面]{id="math.complex-analysis.extended-complex-plane"}分成两侧。同一侧的两点，可以用一条不碰边界的曲线连起来，路上绕开分母为$0$的点和$\infty$。$T$连续又一一，像曲线就不碰边界的像，也就换不到另一侧。

对:term[逆映射]{id="math.logic-sets.inverse-map"}同样说一遍，一侧就恰好映成一侧。

边界情况：圆心一般不映成像的圆心，例子见常见误区。

### 三点确定一个变换

::anchor{id="def-cross-ratio"}
设$z_1$、$z_2$、$z_3$是:term[扩充复平面]{id="math.complex-analysis.extended-complex-plane"}上互不相同的三点。$(z,z_1,z_2,z_3)=\frac{(z-z_1)(z_2-z_3)}{(z-z_3)(z_2-z_1)}$叫作$z$、$z_1$、$z_2$、$z_3$的:term[交比]{id="math.complex-analysis.cross-ratio"}（cross-ratio）。某个$z_k$是$\infty$时，把含它的两个因子去掉。

读法：拿三个点当基准，给每个$z$一个数。三个基准点自己的数，依次是$0$、$1$、$\infty$。

为什么这样定义：作为$z$的函数，交比是一个:term[分式线性变换]{id="math.complex-analysis.mobius-transformation"}，把$z_1,z_2,z_3$依次映成$0,1,\infty$。三点都不是$\infty$时，它的$ad-bc$是

$$
(z_2-z_3)(z_2-z_1)(z_1-z_3),
$$

不为$0$。有一点是$\infty$时，照样可以验证。所以任何三个点，总能先送到这三个标准位置。

边界情况：三点要互不相同，不然交比就不是一一的变换了。${z_1=z_2}$时，分母恒为$0$。${z_2=z_3}$时，它恒等于$0$。${z_1=z_3}$时，它恒等于$1$。

::anchor{id="thm-three-points"}
**定理**　设$z_1$、$z_2$、$z_3$是扩充复平面上互不相同的三点，$w_1$、$w_2$、$w_3$也是。则恰有一个分式线性变换$T$，使$T(z_k)=w_k$，$k=1,2,3$。

读法：指定三个点各去哪里，变换就定下来了。一定有，也只有一个。这回答了开头的第二个问题。

:::proof
**证明**：先证存在。记${S(z)=(z,z_1,z_2,z_3)}$，${S'(w)=(w,w_1,w_2,w_3)}$，取${T=S'^{-1}\circ S}$。$S$把$z_1,z_2,z_3$依次映成$0,1,\infty$。$S'^{-1}$再把它们依次映成$w_1,w_2,w_3$。

再证唯一。设$T_1$、$T_2$都满足，令${U=T_2^{-1}\circ T_1}$。$U$把$z_1,z_2,z_3$都映成自己，所以至少有三个:term[不动点]{id="math.topology.fixed-point"}（fixed point）。

写成${U(z)=\frac{az+b}{cz+d}}$，数一数它能有几个不动点：

- ${c\ne0}$时，${U(\infty)=\frac ac}$，$\infty$不是不动点。别的不动点满足${cz^2+(d-a)z-b=0}$，至多两个。
- ${c=0}$时，$\infty$是不动点。别的不动点满足${(a-d)z+b=0}$。除非${a=d}$并且${b=0}$，否则至多一个。

所以只能是${b=c=0}$、${a=d}$。这时$U$是:term[恒等映射]{id="math.logic-sets.identity-map"}（identity map），即${T_1=T_2}$。
:::

为什么有用：要求出这个变换，写出

$$
(w,w_1,w_2,w_3)=(z,z_1,z_2,z_3),
$$

再解出$w$。三个点又确定一个圆或一条直线，所以任何一个圆或直线，都能映成任何另一个圆或直线。

边界情况：再多指定一个点的像，一般就做不到。$T$有四个系数，同乘一个不为$0$的数又不变，真正能调的只有三个。

## 几何图像

![两栏图。左边 z 平面：灰色的实轴，三条蓝色横线，三条绿色竖线，圆点 i 在中间那条竖线上。右边 w 平面：灰色的单位圆周是实轴的像；三条横线变成三个在点 1 处和单位圆相切的蓝色圆；三条竖线变成三条从单位圆周出发、终点都在点 1 的绿色曲线，中间那条是沿实轴从 −1 到 1 的直径；圆点 0 是 i 的像。](cayley.svg)

左边是上半平面里的横线${y=\frac12,1,2}$（蓝）和竖线${x=-1,0,1}$（绿）。右边是它们在${w=\frac{z-i}{z+i}}$下的像（例 1）。

- :term[实轴]{id="math.complex-analysis.real-axis"}（real axis）映成单位圆周，$\infty$映成$1$。
- 横线不经过$-i$，映成圆。它们都经过$\infty$，所以像都过点$1$。
- 竖线只画了上半段，映成以$1$为终点的圆弧。${x=0}$的那条成了沿实轴的直径。
- 竖线和横线的像仍交成直角。

$i$映成圆心$0$。整个上半平面落在单位圆里面。

## 例题

### 例 1　把上半平面映成单位圆盘

证明$T(z)=\frac{z-i}{z+i}$把上半平面$\{\Im z>0\}$一一地映成单位圆盘$\{|w|<1\}$。

**为什么想到这么做**：$|T(z)|$是两个距离之比：分子是到$i$的距离，分母是到$-i$的距离。上半平面里的点离$i$更近，这个比就小于$1$。

**推导**：展开相减，得

$$
|z-i|^2-|z+i|^2=-4\Im z .
$$

所以${\Im z>0}$时${|z-i|<|z+i|}$，${|T(z)|<1}$。上半平面的像都在圆盘里。${\Im z=0}$时${|T(z)|=1}$，实轴的像在圆周上。

反过来，设${|w|<1}$。由${w=\frac{z-i}{z+i}}$解出${z=\frac{i(1+w)}{1-w}}$，算得

$$
\Im z=\frac{1-|w|^2}{|1-w|^2}>0 .
$$

所以单位圆盘里的每一点，都恰好来自上半平面的一点。

这就回答了开头的第一个问题。$T$一点不漏、一点不重，又是:term[共形映射]{id="math.complex-analysis.conformal-map"}，每个角都不变。变的是大小。伸缩的倍数是${|T'(z)|=\frac2{|z+i|^2}}$，离$-i$越远，倍数越小。

所以远处无穷大的一片，都被压到点$1$附近。

### 例 2　把三个点映到$0$、$1$、$\infty$

求把$1,i,-1$依次映成$0,1,\infty$的:term[分式线性变换]{id="math.complex-analysis.mobius-transformation"}，并说出它把单位圆盘映成什么。

**为什么想到这么做**：把三个点映成$0,1,\infty$的变换就是:term[交比]{id="math.complex-analysis.cross-ratio"}$(z,1,i,-1)$。

**推导**：照交比的定义，

$$
T(z)=\frac{(z-1)(i+1)}{(z+1)(i-1)}.
$$

分子、分母同乘$-1-i$，化简常数：

$$
\frac{i+1}{i-1}=\frac{(1+i)(-1-i)}{(-1+i)(-1-i)}=\frac{-2i}2=-i .
$$

所以${T(z)=-i\cdot\frac{z-1}{z+1}}$。

$1,i,-1$都在单位圆周上。所以单位圆周映成经过$0,1,\infty$的直线，即:term[实轴]{id="math.complex-analysis.real-axis"}。再看圆心：${T(0)=i}$，在上半平面。所以单位圆盘映成上半平面。

它和例 1 的方向相反，却不是例 1 的:term[逆映射]{id="math.logic-sets.inverse-map"}。例 1 的逆映射把$1$送到$\infty$，这里送到那里的却是$-1$。

## 常见误区

- 「:term[分式线性变换]{id="math.complex-analysis.mobius-transformation"}把圆映成圆。」也可能映成直线：经过$-\frac dc$的圆映成直线，比如$\frac1z$把经过原点的圆映成直线。
- 「圆心映成像的圆心。」一般不对。$\frac{2z+1}{z+2}$把单位圆周映成自己（第 6 题的特例），圆心$0$却映成$\frac12$。
- 「$\frac{az+b}{cz+d}$只要分母不恒为$0$就是分式线性变换。」还要${ad-bc\ne0}$。$\frac{2z+2}{z+1}$在${z\ne-1}$处恒等于$2$，不是一一的。
