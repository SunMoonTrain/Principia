---
id: math.calculus.hyperbolic-functions
title: |
  双曲函数
goal: |
  会用指数函数定义$\sinh x$、$\cosh x$、$\tanh x$，推出它们的导数和$\cosh^2x-\sinh^2x=1$，并认出悬链线、终端速度这些用到它们的场合。
prerequisites: [math.calculus.higher-derivatives]
minutes: 23
summary: |
  $\cosh x$、$\sinh x$是$e^x$的偶、奇部分，$\cosh^2x-\sinh^2x=1$。
status: reviewed
---

## 这一节要回答的问题

捏住一条项链的两头，让它自然垂下来。它弯成的样子很像抛物线。1646 年，十七岁的惠更斯（Christiaan Huygens）证明，它不是抛物线。

那它是什么曲线？过了四十多年，才有人给出答案。照今天的写法，式子里只用到$e^x$和$e^{-x}$。

可$e^x$的图像一头贴着横轴，一头直冲上去。项链左右对称，底部圆圆的，怎么会从它来？

## 讲解

### 定义

任何定义在整条数轴上的函数，都能拆成一个偶函数加一个奇函数。$e^x$拆出来是

$$
e^x=\frac{e^x+e^{-x}}2+\frac{e^x-e^{-x}}2 .
$$

自变量变号，$e^x$和$e^{-x}$就互换。前一半不变，它是偶函数，图像左右对称。后一半变成相反数，它是奇函数。这两部分有专门的名字。

::anchor{id="def-hyperbolic"}
$\sinh x=\frac{e^x-e^{-x}}2$叫作:term[双曲正弦]{id="math.calculus.hyperbolic-sine"}（hyperbolic sine，sinh），$\cosh x=\frac{e^x+e^{-x}}2$叫作:term[双曲余弦]{id="math.calculus.hyperbolic-cosine"}（hyperbolic cosine，cosh），$\tanh x=\frac{\sinh x}{\cosh x}=\frac{e^x-e^{-x}}{e^x+e^{-x}}$叫作:term[双曲正切]{id="math.calculus.hyperbolic-tangent"}（hyperbolic tangent，tanh），它们统称:term[双曲函数]{id="math.calculus.hyperbolic-functions"}（hyperbolic functions）。

读法：双曲余弦是$e^x$和$e^{-x}$的平均。双曲正弦是两者之差的一半。双曲正切是它们的比。

为什么这样定义：前两个加起来正好是$e^x$，一个是偶的部分，一个是奇的部分。它们和$\cos x$、$\sin x$还有一整套平行的公式，所以借了正弦、余弦的名字。下面的恒等式和:term[导数]{id="math.calculus.derivative"}（derivative）就是这样的公式。

边界情况要记住三条：

- $\cosh x\ge1$，只在${x=0}$处等于$1$。这是因为${\cosh x-1=\frac12\bigl(e^{x/2}-e^{-x/2}\bigr)^2}$。
- $\sinh x$取遍所有实数。
- $\tanh x$总在$-1$和$1$之间。${x\to\pm\infty}$时它趋于$\pm1$，所以${y=\pm1}$是它的:term[水平渐近线]{id="math.calculus.horizontal-asymptote"}（horizontal asymptote）。

$x$很大时，$e^{-x}$可以忽略。这时$\cosh x$、$\sinh x$都约等于$\frac{e^x}2$（见几何图像）。

### 恒等式与双曲线

把定义代进去，

$$
\begin{aligned}
\cosh^2x-\sinh^2x&=\frac{(e^x+e^{-x})^2-(e^x-e^{-x})^2}4\\
&=\frac{4e^x\cdot e^{-x}}4=1 .
\end{aligned}
$$

::anchor{id="thm-hyperbolic-identity"}
**定理 1**　$\cosh^2x-\sinh^2x=1$。

读法：不管$x$是多少，:term[双曲余弦]{id="math.calculus.hyperbolic-cosine"}的平方总比:term[双曲正弦]{id="math.calculus.hyperbolic-sine"}的平方多$1$。

这就是名字里「双曲」的来历。点$(\cos t,\sin t)$在单位圆${x^2+y^2=1}$上。点$(\cosh t,\sinh t)$在双曲线${x^2-y^2=1}$上。又因为${\cosh t\ge1}$，它总在右边那一支。

两边同除以$\cosh^2x$，又得到

$$
1-\tanh^2x=\frac1{\cosh^2x} .
$$

边界情况：$t$不再是角度，它不是点和原点连线的转角。那个转角的正切是${\frac{\sinh t}{\cosh t}=\tanh t}$，绝对值永远小于$1$。所以连线总在两条渐近线${y=\pm x}$之间。

### 导数

由:term[链式法则]{id="math.calculus.chain-rule"}（chain rule，见[链式法则](lesson:math.calculus.chain-rule)），${(e^{-x})'=-e^{-x}}$。于是

$$
(\sinh x)'=\frac{e^x+e^{-x}}2=\cosh x,\qquad(\cosh x)'=\frac{e^x-e^{-x}}2=\sinh x .
$$

再用:term[商法则]{id="math.calculus.quotient-rule"}（quotient rule）和定理 1，

$$
(\tanh x)'=\frac{\cosh^2x-\sinh^2x}{\cosh^2x}=\frac1{\cosh^2x} .
$$

::anchor{id="thm-hyperbolic-derivatives"}
**定理 2**　$(\sinh x)'=\cosh x$，$(\cosh x)'=\sinh x$，$(\tanh x)'=\frac1{\cosh^2x}=1-\tanh^2x$。

读法：:term[双曲正弦]{id="math.calculus.hyperbolic-sine"}和:term[双曲余弦]{id="math.calculus.hyperbolic-cosine"}，求导就换成对方，两边都不带负号。三角函数不同，${(\cos x)'=-\sin x}$带着负号。所以$\sin x$求两次导得到$-\sin x$，$\sinh x$求两次导得到它自己。

$\tanh x$的:term[导数]{id="math.calculus.derivative"}处处为正，最大值是${x=0}$处的$1$。曲线在原点最陡，往两边越来越平。

### 用到双曲函数的场合

::anchor{id="def-catenary"}
两端挂起、只受重力的均匀柔软链条，形状是$y=a\cosh\frac xa$，这条曲线叫作悬链线（catenary）。这里$x$轴水平、$y$轴竖直，最低点取在$(0,a)$；$a>0$是最低点处的张力和单位长度的重量之比。

读法：把$\cosh x$的图像整个放大到$a$倍，就是链条的形状。链条绷得越紧，$a$越大，曲线越平缓。

为什么是它：力学上可以推出，链条的形状满足

$$
y''=\frac1a\sqrt{1+y'^2} .
$$

$y''$是$y'$再求一次导，见[高阶导数](lesson:math.calculus.higher-derivatives#def-second-derivative)。这个方程的推导要用到以后的内容，这里只验证。由:term[链式法则]{id="math.calculus.chain-rule"}，

$$
y'=\sinh\frac xa,\qquad y''=\frac1a\cosh\frac xa .
$$

由定理 1，

$$
\cosh\frac xa=\sqrt{1+\sinh^2\frac xa}=\sqrt{1+y'^2},
$$

正好满足。

现在回答开头的问题。单靠一个指数函数，画不出项链的曲线。它是$e^{x/a}$和$e^{-x/a}$的平均，再乘$a$。

往右走，前一个把它抬起来。往左走，后一个把它抬起来，抬得一样高。在正中间，两个一升一降，快慢正好抵消，:term[切线]{id="math.calculus.tangent-line"}（tangent line）是平的，底部就圆圆的。

它也不是抛物线。抛物线${y=kx^2+bx+c}$求两次导，得到的是常数。悬链线求两次导，得到的是$\frac1a\cosh\frac xa$，越往两边越大。两条曲线到底差多少，见第 8 题。

::anchor{id="def-terminal-velocity"}
雨滴这类在空气里下落的物体，受的阻力大约和速度的平方成正比。照这个模型，从静止开始下落时，$t$秒后的速度是$v(t)=v_T\tanh\frac{gt}{v_T}$，$g$是重力加速度。$t\to+\infty$时$\tanh\frac{gt}{v_T}\to1$，速度趋于$v_T$，$v_T$叫作终端速度（terminal velocity）。

读法：雨滴越落越快，却快不过$v_T$。落得够久，速度就和$v_T$相差无几。

为什么是它：由链式法则和定理 2，

$$
v'(t)=v_T\cdot\frac g{v_T}\Bigl(1-\tanh^2\frac{gt}{v_T}\Bigr)=g\Bigl(1-\frac{v^2}{v_T^2}\Bigr).
$$

加速度一开始是$g$，随速度增大而减小。$v$趋于$v_T$时，阻力越来越接近重力，加速度趋于零。这个方程从受力怎样得到，见牛顿力学的[与速度有关的阻力](lesson:physics.newtonian-mechanics.drag)。

## 几何图像

:::anim{component="function-plot"}
range: { x: [-3, 3], y: [-3.5, 5] }
functions:
  - expr: "cosh(x)"
    label: |
      $y=\cosh x$
  - expr: "sinh(x)"
    label: |
      $y=\sinh x$
  - expr: "tanh(x)"
    label: |
      $y=\tanh x$
  - expr: "exp(x)/2"
    label: |
      $y=\frac{e^x}2$
:::

蓝色的$\cosh x$像一条悬着的链子，最低点是$(0,1)$。橙色的$\sinh x$穿过原点。绿色的$\tanh x$夹在${y=-1}$和${y=1}$之间。

$x$往右走，蓝色、橙色都贴向紫色的$\frac{e^x}2$。一条在它上面，一条在它下面，都只差$\frac{e^{-x}}2$，很快就看不出区别。

## 例题

### 例 1　由恒等式求其余的值

已知${x>0}$，${\cosh x=\frac{13}{12}}$。求$\sinh x$、$\tanh x$和$x$。

**为什么想到这么做**：和由$\cos x$求$\sin x$一样，用定理 1。${x>0}$时${\sinh x>0}$，开方取正号。求$x$时用${\cosh x+\sinh x=e^x}$，不用解二次方程。

**推导**：先开方，

$$
\sinh x=\sqrt{\cosh^2x-1}=\sqrt{\frac{169}{144}-1}=\frac5{12} .
$$

两者相除，${\tanh x=\frac{5/12}{13/12}=\frac5{13}}$。两者相加，

$$
e^x=\cosh x+\sinh x=\frac{18}{12}=\frac32 ,
$$

所以${x=\ln\frac32}$。

条件${x>0}$少不得。$\cosh x$是偶函数，$-\ln\frac32$处的值也是$\frac{13}{12}$。只知道$\cosh x$，分不出是左边那个还是右边那个。

### 例 2　悬链线的切线

悬链线$y=\cosh x$上，哪一点的:term[切线]{id="math.calculus.tangent-line"}和直线$y=x$平行？

**为什么想到这么做**：切线平行于${y=x}$，斜率就是$1$，即${(\cosh x)'=\sinh x=1}$。解这个方程，要把$\sinh x$写回指数函数。

**推导**：${\frac{e^x-e^{-x}}2=1}$，两边乘$2e^x$，得

$$
e^{2x}-2e^x-1=0 .
$$

这是关于$e^x$的二次方程。$e^x$是正数，舍去负根，得${e^x=1+\sqrt2}$，${x=\ln(1+\sqrt2)}$。

由定理 1，这一点的纵坐标是${\cosh x=\sqrt{1+\sinh^2x}=\sqrt2}$。所以切点是$\bigl(\ln(1+\sqrt2),\sqrt2\bigr)$。

它不在直线${y=x}$上，两条线确实平行。$\ln(1+\sqrt2)$约是$0.88$：从最低点往右不到一个单位，链条就已经以$45^\circ$往上走了。

## 常见误区

- 「$(\cosh x)'=-\sinh x$，和$\cos x$一样带负号。」$(\cosh x)'=\frac{e^x-e^{-x}}2=\sinh x$，不带负号。
- 「$\cosh^2x+\sinh^2x=1$。」中间应当是减号。相加得到的是$\cosh2x$，在${x\ne0}$时大于$1$。
- 「悬挂的链条是一条抛物线。」在最低点附近，两者很像，却不是同一条曲线。抛物线求两次导是常数，悬链线不是。
