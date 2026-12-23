---
id: math.complex-analysis.complex-roots
title: |
  复数的$n$次方根
goal: |
  会用指数形式求复数的$n$次方根，并知道$n$次单位根在单位圆上均匀分布。
prerequisites: [math.complex-analysis.complex-exponential]
minutes: 24
summary: |
  $w=\rho e^{i\varphi}\ne0$恰有$n$个$n$次方根$\sqrt[n]\rho\,e^{i(\varphi+2k\pi)/n}$。
status: reviewed
---

## 这一节要回答的问题

让 Python 3 算$-8$的$\frac13$次方，得到的不是$-2$，而是一个:term[复数]{id="math.complex-analysis.complex-number"}（complex number）。它约为$1+1.732i$。算错了吗？

再看$z^3=1$。它在实数里只有一个解$1$，在复数里还有别的解吗？一般的$z^n=w$有几个解，它们在:term[复平面]{id="math.complex-analysis.complex-plane"}（complex plane）上怎样排列？

## 讲解

### 棣莫弗公式

::anchor{id="thm-de-moivre"}
**定理（:term[棣莫弗公式]{id="math.complex-analysis.de-moivre-formula"}，de Moivre's formula）**　对每个整数$n$和实数$\theta$，$(\cos\theta+i\sin\theta)^n=\cos n\theta+i\sin n\theta$，即$(e^{i\theta})^n=e^{in\theta}$。

:::proof
**证明**：分三种情形。

- ${n>0}$时，把$n$个$e^{i\theta}$相乘。由[指数法则](lesson:math.complex-analysis.complex-exponential#thm-exp-addition)，指数相加，得$e^{in\theta}$。
- ${n=0}$时，两边都是$1$。
- ${n<0}$时，记${m=-n}$。由第一种情形，左边等于$\frac1{e^{im\theta}}$。再由${\frac1{e^{i\alpha}}=e^{-i\alpha}}$，它等于${e^{-im\theta}=e^{in\theta}}$。

把两边按:term[指数形式]{id="math.complex-analysis.exponential-form"}（exponential form）的定义写开，就是要证的等式。
:::

读法：单位圆上的数取$n$次幂，仍在单位圆上，:term[辐角]{id="math.complex-analysis.argument"}（argument）变成$n$倍。$n$是负数时，就是朝反方向转。

为什么有用：设非零:term[复数]{id="math.complex-analysis.complex-number"}${z=re^{i\theta}}$，则${z^n=r^ne^{in\theta}}$。:term[模]{id="math.complex-analysis.modulus"}（modulus）变成$r^n$，辐角变成$n\theta$，不必把$n$个因子乘开。例如${1+i=\sqrt2e^{i\pi/4}}$，所以${(1+i)^8=16e^{2\pi i}=16}$。

边界情况：$n$不是整数时，公式不能照搬。$\bigl(e^{i\theta}\bigr)^{1/2}$连意思都还没有。平方等于$e^{i\theta}$的数有两个，是$e^{i\theta/2}$和$-e^{i\theta/2}$。

### $n$次方根

::anchor{id="def-nth-root"}
设$n$是正整数，$w$是:term[复数]{id="math.complex-analysis.complex-number"}。满足$z^n=w$的复数$z$叫作$w$的:term[$n$次方根]{id="math.complex-analysis.nth-root"}（nth root）。

读法：自乘$n$次得到$w$的数，都算，不只挑一个。

为什么这样定义：实数里的规则各不相同。

- 正数的平方根有两个，负数没有平方根。
- 每个实数的立方根都恰有一个。

复数里规则统一：非零复数恰有$n$个$n$次方根，见下面的定理。所以对复数一般不用根号表示「那个」方根。本节里$\sqrt[n]{\rho}$只留给正实数$\rho$，表示它的正的实根。

边界情况：$0$的$n$次方根只有$0$。因为${|z|^n=|z^n|=0}$迫使${z=0}$。

::anchor{id="thm-nth-roots"}
**定理**　设$n$是正整数，$w=\rho e^{i\varphi}$，$\rho>0$。则$w$恰有$n$个$n$次方根$z_k=\sqrt[n]\rho\,e^{i(\varphi+2k\pi)/n}$，$k=0,1,\dots,n-1$。它们都在以原点为圆心、$\sqrt[n]\rho$为半径的圆上，辐角依次相差$\frac{2\pi}n$；$n\ge3$时，它们是这个圆的一个内接正$n$边形的顶点。

:::proof
**证明**：${w\ne0}$，所以$0$不是它的$n$次方根。设${z=re^{i\theta}}$（${r>0}$）。由:term[棣莫弗公式]{id="math.complex-analysis.de-moivre-formula"}，${z^n=w}$就是${r^ne^{in\theta}=\rho e^{i\varphi}}$。

两个非零复数相等，当且仅当:term[模]{id="math.complex-analysis.modulus"}相等、:term[辐角]{id="math.complex-analysis.argument"}相差$2\pi$的整数倍。所以要求

$$
r^n=\rho,\qquad n\theta=\varphi+2k\pi\quad(k\text{ 是整数}),
$$

也就是

$$
r=\sqrt[n]\rho,\qquad \theta=\frac{\varphi+2k\pi}n .
$$

把$k$换成$k+n$，辐角增加$2\pi$，得到的是同一个点。所以$k$只要取$0,1,\dots,n-1$。

这样得到的$n$个点两两不同：任意两个辐角之差不为$0$，绝对值又小于$2\pi$，不会是一整圈的整数倍。它们的模都是$\sqrt[n]\rho$。辐角依次相差$\frac{2\pi}n$，所以它们把圆周等分成$n$份。${n\ge3}$时，圆周的$n$个等分点就是内接正$n$边形的顶点。
:::

读法：模开$n$次方，辐角除以$n$，再一次次加上一整圈的$\frac1n$。${n=1}$时只有$w$自己，${n=2}$时两个根是一条直径的两端。

### 单位根

::anchor{id="def-root-of-unity"}
$1$的$n$个:term[$n$次方根]{id="math.complex-analysis.nth-root"}$e^{2k\pi i/n}$（$k=0,1,\dots,n-1$）叫作$n$次:term[单位根]{id="math.complex-analysis.root-of-unity"}（root of unity）。记$\omega=e^{2\pi i/n}$，它们就是$1,\omega,\omega^2,\dots,\omega^{n-1}$。

读法：从$1$出发，把单位圆等分成$n$份，分点就是$n$次单位根。开头的${z^3=1}$有三个解，除了$1$，还有$-\frac12\pm\frac{\sqrt3}2i$。

为什么这样定义：$1$的方根清楚了，别的数的方根也就清楚了。设${w\ne0}$，$z_0$是它的一个$n$次方根。那么它的全部$n$次方根是

$$
z_0,\ z_0\omega,\ \dots,\ z_0\omega^{n-1}.
$$

这$n$个数两两不同，$n$次方又都是${z_0^n=w}$。在图上看，就是把全体$n$次单位根一起转一个角、再伸缩一下。

${n\ge2}$时，单位根之和为$0$。这时${\omega\ne1}$，而${\omega^n=1}$，由等比数列求和，

$$
1+\omega+\dots+\omega^{n-1}=\frac{1-\omega^n}{1-\omega}=0 .
$$

在图上看，从原点指向各个分点的$n$个向量正好互相抵消。

边界情况：${n=1}$时单位根只有$1$，和不是$0$。${n=2}$时单位根是$\pm1$。${n=4}$时单位根是$\pm1$和$\pm i$。

### 复系数的二次方程

::anchor{id="thm-quadratic"}
**定理**　设$a$、$b$、$c$是:term[复数]{id="math.complex-analysis.complex-number"}，$a\ne0$，$s$是$b^2-4ac$的一个平方根。则$az^2+bz+c=0$的根恰是$\frac{-b+s}{2a}$和$\frac{-b-s}{2a}$。

:::proof
**证明**：配方，

$$
4a(az^2+bz+c)=(2az+b)^2-(b^2-4ac).
$$

${a\ne0}$，所以原方程等价于${(2az+b)^2=s^2}$，即

$$
(2az+b-s)(2az+b+s)=0 .
$$

由${|z_1z_2|=|z_1||z_2|}$，两个复数的积为$0$，当且仅当其中一个为$0$。所以${z=\frac{-b+s}{2a}}$或${z=\frac{-b-s}{2a}}$。
:::

读法：中学的求根公式照用，只是把根号换成「平方等于判别式的一个数」。

为什么有用：判别式不必是正实数，取它的哪一个平方根都行。另一个平方根是$-s$，只是把两个根的名字对调。实系数的方程判别式为负时，$s$是:term[纯虚数]{id="math.complex-analysis.purely-imaginary"}（purely imaginary number），就得到一对:term[共轭]{id="math.complex-analysis.conjugate"}（complex conjugate）的根。

边界情况：${s=0}$时两个根重合，是一个二重根。

## 几何图像

:::anim{component="function-plot"}
range: { x: [-1.8, 1.8], y: [-1.08, 1.08] }
functions:
  - expr: "sqrt(max(0, 1 - x^2)) + 0*sqrt(1.01 - abs(x))"
    label: |
      单位圆的上半
  - expr: "-sqrt(max(0, 1 - x^2)) + 0*sqrt(1.01 - abs(x))"
    label: |
      单位圆的下半
points:
  - { x: "cos((a*pi/180 + 2*pi*0)/N)", y: "sin((a*pi/180 + 2*pi*0)/N)" }
  - { x: "cos((a*pi/180 + 2*pi*1)/N)", y: "sin((a*pi/180 + 2*pi*1)/N)" }
  - { x: "cos((a*pi/180 + 2*pi*2)/N)", y: "sin((a*pi/180 + 2*pi*2)/N)" }
  - { x: "cos((a*pi/180 + 2*pi*3)/N)", y: "sin((a*pi/180 + 2*pi*3)/N)" }
  - { x: "cos((a*pi/180 + 2*pi*4)/N)", y: "sin((a*pi/180 + 2*pi*4)/N)" }
  - { x: "cos((a*pi/180 + 2*pi*5)/N)", y: "sin((a*pi/180 + 2*pi*5)/N)" }
  - { x: "cos((a*pi/180 + 2*pi*6)/N)", y: "sin((a*pi/180 + 2*pi*6)/N)" }
  - { x: "cos((a*pi/180 + 2*pi*7)/N)", y: "sin((a*pi/180 + 2*pi*7)/N)" }
sliders:
  - name: N
    min: 1
    max: 8
    step: 1
    default: 5
    label: |
      次数$n$
  - name: a
    min: -180
    max: 180
    step: 15
    default: 60
    label: |
      $w$的辐角$\alpha$（度）
:::

蓝线和橙线合起来是单位圆。圆点是${w=e^{i\alpha}}$的全部:term[$n$次方根]{id="math.complex-analysis.nth-root"}，即$e^{i(\alpha+2k\pi)/n}$。图里的$\alpha$按度数调。

- 拖动$n$：圆点把单位圆等分成$n$份，:term[辐角]{id="math.complex-analysis.argument"}依次相差$\frac{2\pi}n$。${n\ge3}$时它们排成正$n$边形。${\alpha=0}$时，它们就是$n$次:term[单位根]{id="math.complex-analysis.root-of-unity"}。
- 把$\alpha$从最左拖到最右：$w$绕原点正好转一整圈，回到原处。盯住其中一个圆点，看它停在哪里，第 7 题要问。

## 例题

### 例 1　$-8$的立方根

求$-8$的三个立方根。

**为什么想到这么做**：把$-8$写成:term[指数形式]{id="math.complex-analysis.exponential-form"}，用讲解里求$n$次方根的定理。

**推导**：${-8=8e^{i\pi}}$，所以立方根是$2e^{i(\pi+2k\pi)/3}$。依次取${k=0,1,2}$，得

$$
2e^{i\pi/3}=1+\sqrt3i,\qquad 2e^{i\pi}=-2,\qquad 2e^{5\pi i/3}=1-\sqrt3i.
$$

验算第一个：${(1+\sqrt3i)^2=-2+2\sqrt3i}$，再乘一次，

$$
(-2+2\sqrt3i)(1+\sqrt3i)=-2-2\sqrt3i+2\sqrt3i+6i^2=-8 .
$$

实数立方根$-2$只是其中之一。三个根是半径为$2$的圆的一个内接正三角形的顶点。

开头 Python 给出的约$1+1.732i$，正是${k=0}$的那个根$1+\sqrt3i$。它没有算错，只是从三个里挑了一个。它取的是$-8$的:term[辐角主值]{id="math.complex-analysis.principal-argument"}（principal argument）$\pi$，再除以$3$。为什么这样挑，见[复对数与幂函数](lesson:math.complex-analysis.complex-logarithm)。

### 例 2　复系数的二次方程

解$z^2+(1-i)z-i=0$。

**为什么想到这么做**：用求根公式，关键是求判别式的一个平方根。可以设平方根为$p+qi$，$p$、$q$是实数，再比较:term[实部]{id="math.complex-analysis.real-part"}（real part）和:term[虚部]{id="math.complex-analysis.imaginary-part"}（imaginary part）。这样不必先求判别式的:term[辐角]{id="math.complex-analysis.argument"}。

**推导**：判别式是${(1-i)^2+4i=2i}$。设${(p+qi)^2=2i}$，比较两边，

$$
p^2-q^2=0,\qquad 2pq=2 .
$$

由第二式，$p$、$q$同号，所以${p=q=\pm1}$。取${s=1+i}$，得

$$
z=\frac{-(1-i)\pm(1+i)}2,
$$

两个根是$i$和$-1$。验算：${(z-i)(z+1)=z^2+(1-i)z-i}$。

两个根一个是实数，一个不是，并不:term[共轭]{id="math.complex-analysis.conjugate"}。系数里有非实数时，根不必共轭成对。

## 常见误区

- 「$-8$的立方根是$-2$。」实数里只有这一个。在:term[复数]{id="math.complex-analysis.complex-number"}里，$-8$有三个立方根，$-2$只是其中之一（例 1）。
- 「$1$就是$e^{2\pi i}$，所以它开平方得${e^{\pi i}=-1}$。」${(e^{i\theta})^n=e^{in\theta}}$只对整数$n$证过，次数是$\frac12$时不能照搬。$1$的平方根有两个，是$\pm1$。复数的「开平方」不是一个确定的运算。
- 「复系数的二次方程要看判别式的正负。」复数不比大小。不管判别式是哪个复数，取它的任一个平方根代进求根公式，都得到全部的根。
