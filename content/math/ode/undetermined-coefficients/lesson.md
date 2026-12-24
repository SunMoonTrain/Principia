---
id: math.ode.undetermined-coefficients
title: |
  待定系数法
goal: |
  会用待定系数法求常系数非齐次线性方程的特解。
prerequisites: [math.ode.constant-coefficients]
minutes: 27
summary: |
  照右边的样子写出带未知系数的特解；撞上特征根时乘上$x$。
status: reviewed
---

## 这一节要回答的问题

一个没有阻尼的弹簧振子，静止在平衡位置。选好单位，它的位移$y$满足${y''+y=g(t)}$，$g(t)$是外力。

给它一个不变的力${g=1}$，它最远只到$2$，然后往回走，就这样来回振动。现在把力换成$\cos\omega t$，一会儿推，一会儿拉，大小从不超过$1$。这样能不能把它弄到$100$以外？

由[非齐次方程的解的结构](lesson:math.ode.second-order-linear#thm-nonhomogeneous)，难处只在找出一个:term[特解]{id="math.ode.particular-solution"}（particular solution）。$\cos\omega t$求导以后，还是正弦、余弦。能不能照着它的样子，把特解猜出来？

## 讲解

### 照右边的样子猜

记${L[y]=y''+ay'+by}$，$a$、$b$是实常数。要解的方程是${L[y]=g(x)}$。

先看${y''+3y'+2y=10\cos x}$。余弦求导，只会变出正弦和余弦，所以试${y=A\cos x+B\sin x}$，两个系数先不定。代进去，左边是

$$
y''+3y'+2y=(A+3B)\cos x+(B-3A)\sin x .
$$

它要等于$10\cos x$，就得${A+3B=10}$，${B-3A=0}$。解出${A=1}$，${B=3}$，所以${\cos x+3\sin x}$就是一个解。一次积分也没有做，只解了两个一次方程。

::anchor{id="def-undetermined-coefficients"}
按右边$g(x)$的样子写出含未知系数的试探解（trial solution），代入$L[y]=g$，比较两边同类项的系数来定出这些系数，这种求:term[特解]{id="math.ode.particular-solution"}的方法叫作:term[待定系数法]{id="math.ode.method-of-undetermined-coefficients"}（method of undetermined coefficients）。

读法：先猜样子，再让方程自己把系数定下来。

为什么这样定义：指数函数$e^{kx}$求导，还是它的常数倍。$\cos\beta x$、$\sin\beta x$求导，互相变换。多项式乘上它们，求导以后也还是这几类。所以右边是这几类时，代入以后两边能逐项比较，求特解变成了解线性方程组。

边界情况：${g=\tan x}$就不行。照它的样子试$A\tan x$，求两次导会冒出$2A\sec^2x\tan x$，配不平。什么样的右边才行，见第 7 题。像$\tan x$这样的，可以用:term[常数变易法]{id="math.ode.variation-of-parameters-method"}（variation of parameters），见[常数变易法](lesson:math.ode.variation-of-parameters)。

::anchor{id="thm-trial-form"}
**试探解的样子**　设$a$、$b$是实数，$g(x)=P_n(x)e^{kx}$，$P_n$是$n$次多项式。若$k$不是特征根（characteristic root），则$L[y]=g$有形如$Q_n(x)e^{kx}$的特解。若$k$是$m$重的特征根（$m=1$或$2$），则有形如$x^mQ_n(x)e^{kx}$的特解。这里$Q_n$是系数待定的$n$次多项式。

读法：右边是什么样子，就照着写什么样子。$k$是几重特征根，就多乘几个$x$。右边只是多项式时，${k=0}$，要看的是$0$是不是特征根。

::anchor{id="thm-trial-form-trig"}
**右边带正弦、余弦时**　设$a$、$b$、$\alpha$、$\beta$是实数，$\beta>0$，$g(x)=e^{\alpha x}\bigl(P(x)\cos\beta x+R(x)\sin\beta x\bigr)$，$P$、$R$是实系数多项式，次数较高的那个是$n$次。若$\alpha+\beta i$不是特征根，则$L[y]=g$有形如$e^{\alpha x}\bigl(Q(x)\cos\beta x+S(x)\sin\beta x\bigr)$的特解。若$\alpha+\beta i$是特征根，则把这个式子再乘上$x$。这里$Q$、$S$是系数待定的、次数不超过$n$的多项式。

读法：这时拿去和特征根比的，是复数$\alpha+\beta i$。右边只有余弦一项，试探解里正弦、余弦也都要写上。

:::proof
**证明思路**：记${p(r)=r^2+ar+b}$。直接求导可得（第 5 题）

$$
L[u(x)e^{kx}]=\bigl(u''+p'(k)u'+p(k)u\bigr)e^{kx} .
$$

只要找多项式$u$，使括号等于$P_n$。分三种情形：

- $k$不是特征根，${p(k)\ne0}$。$u$是$n$次的，括号也是$n$次的。比较系数，从最高次起，一项一项就能解出$u$。
- $k$是单根，${p(k)=0}$，${p'(k)\ne0}$。括号剩下${u''+p'(k)u'}$，次数比$u$低一次。所以$u$要取$n+1$次的。它的常数项不起作用，取$0$，就是$xQ_n$的样子。
- $k$是二重根，${p(k)=p'(k)=0}$。括号只剩$u''$，所以$u$取$x^2Q_n$的样子。

$k$是复数时，道理一样。由欧拉公式（Euler's formula），带正弦、余弦的$g$是${\bigl(P-iR\bigr)e^{(\alpha+\beta i)x}}$的实部。先对这个复的右边求出特解。$a$、$b$是实数，它的实部就是原方程的特解。

方程的系数是实数，复根就成对出现。所以$\alpha+\beta i$至多是单根，至多乘一个$x$。
:::

右边是几项之和时，可以对每一项分别求出特解，再加起来。因为$L$是线性的，${L[y_1]=g_1}$，${L[y_2]=g_2}$，所以

$$
L[y_1+y_2]=g_1+g_2 .
$$

这和:term[叠加原理]{id="math.ode.superposition-principle"}（superposition principle）是同一个道理。

### 共振

回到开头的振子，写成${y''+\omega_0^2y=\cos\omega t}$，$\omega_0$、$\omega$都是正数。不受力时，它自己以角频率$\omega_0$来回振动，特征根是$\pm i\omega_0$。

${\omega\ne\omega_0}$时，$i\omega$不是特征根。试$A\cos\omega t+B\sin\omega t$。方程里没有$y'$，比较系数得${B=0}$，${A(\omega_0^2-\omega^2)=1}$。:term[特解]{id="math.ode.particular-solution"}是

$$
y_p=\frac{\cos\omega t}{\omega_0^2-\omega^2} .
$$

$\omega$从一侧靠近$\omega_0$时，分母趋于$0$，它的振幅越来越大。正好相等时，这个式子没有意义，要按定理乘上$t$。

::anchor{id="def-resonance"}
无阻尼的振子$y''+\omega_0^2y=\cos\omega t$（$\omega_0>0$），外力的角频率$\omega$正好等于$\omega_0$时，有特解$\frac{t\sin\omega_0t}{2\omega_0}$，它的振幅随时间线性增长。这种现象叫作:term[共振]{id="math.ode.resonance"}（resonance）。

读法：外力的节奏和振子自己的节奏正好对上，力再小，振幅也会一直涨上去。

为什么这样定义：$i\omega_0$恰好是特征根，试探解要多乘一个$t$，增长就是从这个$t$来的。从物理上看，$t$大了以后，这个解的速度差不多就是$\frac t2\cos\omega_0t$，和外力同向，外力几乎一直在往里送能量。

现在回答开头的问题。取${\omega_0=1}$，从静止出发，${y(0)=y'(0)=0}$：

- 不变的力${g=1}$，解是$1-\cos t$，最远到$2$。
- $\cos t$，解是$\frac{t\sin t}2$。每过一个周期，峰大约高出$\pi$。$t$到$203$左右，位移就超过$100$了。
- $\cos\omega t$，${\omega\ne1}$，解是$\frac{\cos\omega t-\cos t}{1-\omega^2}$。分子的绝对值不超过$2$，所以${|y|\le\frac2{|1-\omega^2|}}$。要过$100$，${|1-\omega^2|}$必须小于$0.02$。也就是说，$\omega$和$1$顶多差百分之一左右。

所以能弄到$100$以外，可节奏要对得很准。

边界情况：$\omega$接近$\omega_0$又不相等时，上面第三个解的振幅时大时小，形成:term[拍]{id="physics.oscillations-waves.beats"}（beats）。实际的振子总有阻尼，振幅不会无限增长。阻尼很小时，$\omega$在$\omega_0$附近，振幅仍会很大，物理里也把它叫作共振。有阻尼时的振幅见第 6 题。

## 几何图像

:::anim{component="function-plot"}
range: { x: [0, 130], y: [-12, 12] }
functions:
  - expr: "(cos(w*x) - cos(x)) / (1 - w^2)"
    label: |
      解$y=\frac{\cos\omega x-\cos x}{1-\omega^2}$
  - expr: "2*abs(sin((w - 1)*x/2)) / abs(1 - w^2)"
    label: |
      包络
  - expr: "x*sin(x)/2"
    label: |
      $\omega=1$时的解$\frac{x\sin x}{2}$
sliders:
  - name: w
    min: 0.5
    max: 1.5
    step: 0.2
    default: 0.9
    label: |
      外力的角频率$\omega$
:::

横轴是时间，图上写作 x。前两条画的是${y''+y=\cos\omega x}$从静止出发的解，和它的:term[包络]{id="physics.oscillations-waves.envelope"}（envelope）。$\omega$接近$1$时，解在包络和它的倒影之间快速振荡，包络自己慢慢地一起一落。这就是:term[拍]{id="physics.oscillations-waves.beats"}。

拖动$\omega$，让它从一侧往$1$靠。包络的最高处是$\frac{2}{|1-\omega^2|}$，越来越高。再看看拍变快了还是变慢了，第 8 题要用。

第三条是${\omega=1}$时的解$\frac{x\sin x}{2}$，也就是:term[共振]{id="math.ode.resonance"}。它没有拍，振幅一直涨，很快跑出画面。

## 例题

### 例 1　多项式加指数

求${y''-y'-2y=4x+e^{3x}}$的一个:term[特解]{id="math.ode.particular-solution"}。

**为什么想到这么做**：右边是两项之和，分别求特解再相加。:term[特征方程]{id="math.ode.characteristic-equation"}（characteristic equation）${r^2-r-2=(r-2)(r+1)=0}$的根是$2$、$-1$。右边两项对应$0$和$3$，都不是特征根，试探解不用乘$x$。

**推导**：对$4x$，试$Ax+B$，

$$
L[Ax+B]=-A-2(Ax+B)=-2Ax-(A+2B) .
$$

它要等于$4x$，所以${A=-2}$，${B=1}$。

对$e^{3x}$，试$Ce^{3x}$。代入得${(9-3-2)Ce^{3x}=e^{3x}}$，所以${C=\frac14}$。相加，一个特解是${y_p=-2x+1+\frac14e^{3x}}$。

右边的多项式只有$4x$这一项，特解里却多出一个常数$1$。它用来抵消$-2x$求导后留下的那个$2$。所以试探解要从最高次一直写到常数项，中间缺的也要写上。

### 例 2　共振时的特解

求${y''+4y=\sin2x}$的一个:term[特解]{id="math.ode.particular-solution"}。

**为什么想到这么做**：特征根是$\pm2i$。右边$\sin2x$对应的$2i$恰好是特征根，试探解要乘上$x$。余弦、正弦两项都要写。

**推导**：设${u=xv}$，${v=A\cos2x+B\sin2x}$。由乘积的求导法则（product rule），${u''=2v'+xv''}$。又因为${v''=-4v}$，

$$
u''+4u=2v'=-4A\sin2x+4B\cos2x .
$$

令它等于$\sin2x$，得${A=-\frac14}$，${B=0}$。特解是${y_p=-\frac x4\cos2x}$。

振幅是$\frac x4$，随$x$线性增长，这正是:term[共振]{id="math.ode.resonance"}。右边只有正弦，特解里留下的却是余弦。要是只试$Bx\sin2x$，就找不到它。

## 常见误区

- 「右边是$e^{kx}$，:term[特解]{id="math.ode.particular-solution"}就是$Ae^{kx}$。」$k$是特征根时，$Ae^{kx}$代进去，左边是$0$，配不出右边。要乘上$x$，二重根时乘上$x^2$。
- 「右边只有$\cos\beta x$，试探解就只写$A\cos\beta x$。」方程里有$y'$项时，求导会冒出$\sin\beta x$。${\beta i}$是特征根时，像例 2 那样，留下的会是另一项。两项都写上才稳妥。
- 「:term[待定系数法]{id="math.ode.method-of-undetermined-coefficients"}什么右边都能用。」本节的定理只管常系数方程，右边是多项式、指数函数、正弦余弦的乘积与和。右边是$\tan x$、$\ln x$时，照着样子试，配不平。
- 「外力的节奏一对上，真的振子也会越振越大，没有尽头。」一直线性增长的是没有阻尼的理想振子。有一点阻尼，振幅就有上限。
