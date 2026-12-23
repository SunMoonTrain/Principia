---
id: math.complex-analysis.complex-numbers
title: |
  复数与复平面
goal: |
  会做复数的四则运算，并用模和辐角把复数的乘法看成旋转加伸缩。
prerequisites: []
minutes: 35
summary: |
  复数是平面上的点；乘以$re^{i\theta}$就是转$\theta$角、伸缩$r$倍。
status: reviewed
---

## 这一节要回答的问题

16 世纪的意大利人找到了三次方程的求根公式。拿它去解${x^3=15x+4}$，得到的是

$$
x=\sqrt[3]{2+\sqrt{-121}}+\sqrt[3]{2-\sqrt{-121}}.
$$

负数怎么能开平方？可这个方程明明有一个根是$4$，代进去，两边都是$64$。

1572 年，邦贝利（Rafael Bombelli）在书里干脆把$\sqrt{-1}$当成一个数，照算不误，真的从这个式子里算出了$4$。他是怎么算的？这样的数能不能画出来？乘以这样一个数，在图上又是什么动作？

## 讲解

### 复数

::anchor{id="def-complex-number"}
设$a$、$b$是实数，形如${z=a+bi}$的数叫作:term[复数]{id="math.complex-analysis.complex-number"}（complex number），其中$i$满足${i^2=-1}$，叫作虚数单位（imaginary unit）。$a$叫作$z$的:term[实部]{id="math.complex-analysis.real-part"}（real part），记作$\Re z$，$b$叫作$z$的:term[虚部]{id="math.complex-analysis.imaginary-part"}（imaginary part），记作$\Im z$。虚部为$0$的复数就是实数，实部为$0$、虚部不为$0$的叫作:term[纯虚数]{id="math.complex-analysis.purely-imaginary"}（purely imaginary number）。实部、虚部分别相等的两个复数相等，全体复数记作$\C$。

读法：一个复数就是一对实数，中间用$i$隔开。虚部是$b$，不是$bi$。

为什么这样定义：照多项式的规矩算，遇到$i^2$就换成$-1$，结果总还是$a+bi$的形式：

$$
\begin{aligned}
(a+bi)+(c+di)&=(a+c)+(b+d)i,\\
(a+bi)(c+di)&=(ac-bd)+(ad+bc)i.
\end{aligned}
$$

实数的交换律、结合律、分配律照样成立，逐条展开验证即可。

现在可以回答开头的问题。邦贝利把$\sqrt{-121}$写成$11i$，再去找一个立方等于$2+11i$的数。${2+i}$正好合用：

$$
\begin{aligned}
(2+i)^2&=3+4i,\\
(2+i)^3&=(3+4i)(2+i)=2+11i.
\end{aligned}
$$

同样，$2-i$的立方是$2-11i$。两个立方根加起来，$i$正好消掉，剩下$4$。算的途中绕道去了复数，起点和终点却都是实数。

边界情况：复数不比大小。设想给$i$和$0$排个大小，要它和乘法合得来，也和实数原来的大小合得来。

- ${i>0}$时，两边乘以正数$i$，得${-1>0}$。
- ${i<0}$时，两边乘以负数$i$要变号，还是得${-1>0}$。

可是$-1$比$0$小，两头都走不通。

### 共轭复数与除法

::anchor{id="def-conjugate"}
:term[复数]{id="math.complex-analysis.complex-number"}${z=a+bi}$的:term[共轭复数]{id="math.complex-analysis.conjugate"}（complex conjugate）是${\bar z=a-bi}$。

读法：:term[实部]{id="math.complex-analysis.real-part"}不动，:term[虚部]{id="math.complex-analysis.imaginary-part"}变号。上面的$2+11i$和$2-11i$就是一对。

为什么这样定义：${z\bar z=a^2+b^2}$是非负实数，借它可以把除法变成乘法。${z\ne0}$时，分子、分母同乘$\bar z$，得${\frac wz=\frac{w\bar z}{z\bar z}}$，分母就成了正实数。所以除数不为$0$时，复数总能相除。

下面几条按定义展开就能验证：

- ${\overline{z+w}=\bar z+\bar w}$，${\overline{zw}=\bar z\,\bar w}$。先算再取共轭，和先取共轭再算，结果一样。
- ${\Re z=\frac{z+\bar z}2}$，${\Im z=\frac{z-\bar z}{2i}}$。

边界情况：${\bar z=z}$当且仅当$z$是实数。${\bar z=-z}$当且仅当$z$是:term[纯虚数]{id="math.complex-analysis.purely-imaginary"}或$0$。

### 复平面与模

::anchor{id="def-complex-plane"}
把:term[复数]{id="math.complex-analysis.complex-number"}$a+bi$画成平面上的点$(a,b)$，这样表示复数的平面叫作:term[复平面]{id="math.complex-analysis.complex-plane"}（complex plane）。横轴叫作:term[实轴]{id="math.complex-analysis.real-axis"}（real axis），纵轴叫作:term[虚轴]{id="math.complex-analysis.imaginary-axis"}（imaginary axis）。$z$到原点的距离${|z|=\sqrt{a^2+b^2}}$叫作$z$的:term[模]{id="math.complex-analysis.modulus"}（modulus）。

为什么这样定义：复数由两个实数决定，正好对应一个点，也对应从原点指向这个点的向量。复数的运算在图上都有样子：

- 复数相加，就是向量按平行四边形法则相加。
- $|z-w|$就是$z$、$w$两点间的距离。
- 取:term[共轭]{id="math.complex-analysis.conjugate"}，就是关于实轴作反射。

读法：模就是实数绝对值的推广，量的都是离原点多远。积的模等于模的积，这一点也和绝对值一样。这是因为${|z|^2=z\bar z}$，所以

$$
|zw|^2=zw\,\overline{zw}=z\bar z\cdot w\bar w=|z|^2|w|^2 .
$$

边界情况：${|z|=0}$只在${z=0}$时成立。模为$1$的复数组成以原点为圆心的单位圆。

::anchor{id="thm-triangle-inequality"}
**定理（:term[三角不等式]{id="math.complex-analysis.triangle-inequality"}，triangle inequality）**　对任意复数$z$、$w$，${|z+w|\le|z|+|w|}$。${w\ne0}$时，等号成立当且仅当${z=tw}$，其中$t$是不小于$0$的实数。

读法：先走$z$、再走$w$，离出发点不会比两段路加起来还远。只有两段路朝同一个方向（或有一段是$0$），才正好一样远。

:::proof
**证明**：由${|z|^2=z\bar z}$，

$$
|z+w|^2=(z+w)(\bar z+\bar w)=|z|^2+|w|^2+2\Re(z\bar w).
$$

:term[实部]{id="math.complex-analysis.real-part"}不超过模，所以${\Re(z\bar w)\le|z\bar w|=|z||w|}$。于是${|z+w|^2\le(|z|+|w|)^2}$，开方即得。

再看等号。它成立当且仅当${\Re(z\bar w)=|z\bar w|}$，也就是$z\bar w$是一个非负实数，记作$s$。这时

$$
z=\frac s{\bar w}=\frac s{|w|^2}\,w,
$$

取${t=\frac s{|w|^2}}$即可。反过来，${z=tw}$而${t\ge0}$时，两边都是$(t+1)|w|$。
:::

为什么叫三角不等式：$z$、$w$、$z+w$对应的向量首尾相接，围成一个三角形，三个向量共线时压扁了。不等式说的就是，一边不超过另两边之和。以后估计积分时，常用它把一串复数之和的模放大成模之和。

它还能反过来估计差的模，给出${\bigl||z|-|w|\bigr|\le|z-w|}$，证明见第 5 题。

### 辐角与三角形式

::anchor{id="def-argument"}
设${z\ne0}$。从:term[正实轴]{id="math.complex-analysis.real-axis"}转到$z$所在的射线，转过的角$\theta$（逆时针为正）叫作$z$的:term[辐角]{id="math.complex-analysis.argument"}（argument），记作$\arg z$。它可以差$2\pi$的整数倍，其中落在$(-\pi,\pi]$里的那一个叫作$z$的:term[辐角主值]{id="math.complex-analysis.principal-argument"}（principal argument），记作$\Arg z$。记${r=|z|}$，则${z=r(\cos\theta+i\sin\theta)}$，这叫作$z$的:term[三角形式]{id="math.complex-analysis.trigonometric-form"}（trigonometric form）。

读法：:term[模]{id="math.complex-analysis.modulus"}说离原点多远，辐角说朝哪个方向。例如$1+i$的模是$\sqrt2$，辐角主值是$\frac\pi4$。再多转一圈，$\frac{9\pi}4$也是它的一个辐角。

为什么这样定义：点的位置也可以由距离和方向决定，${a=r\cos\theta}$，${b=r\sin\theta}$。这和:term[极坐标]{id="math.calculus.polar-coordinates"}（polar coordinates）是一回事。转一整圈回到原处，所以辐角只能确定到$2\pi$的整数倍，要选一个代表时取主值。

记号要留神。高中课本的主值取在$[0,2\pi)$里，并且就记作$\arg z$。这里照复分析的习惯，小写的$\arg z$有无穷多个值，大写的$\Arg z$才是主值，取在$(-\pi,\pi]$里。以后:term[复对数]{id="math.complex-analysis.complex-logarithm"}（complex logarithm）的主值和它配套，见[复对数与幂函数](lesson:math.complex-analysis.complex-logarithm)一节。

边界情况：$0$没有辐角，它的方向无从说起。负实轴上的点取$\pi$，不取$-\pi$，所以${\Arg(-1)=\pi}$。:term[负虚轴]{id="math.complex-analysis.imaginary-axis"}上则有${\Arg(-i)=-\frac\pi2}$。

### 乘法是旋转加伸缩

::anchor{id="thm-multiplication"}
**定理**　设非零:term[复数]{id="math.complex-analysis.complex-number"}${z_1=r_1(\cos\theta_1+i\sin\theta_1)}$，${z_2=r_2(\cos\theta_2+i\sin\theta_2)}$，$r_1$、$r_2$是它们的:term[模]{id="math.complex-analysis.modulus"}。则${z_1z_2=r_1r_2\bigl(\cos(\theta_1+\theta_2)+i\sin(\theta_1+\theta_2)\bigr)}$：模相乘，:term[辐角]{id="math.complex-analysis.argument"}相加。

:::proof
**证明**：展开乘积，再用两角和的余弦、正弦公式，

$$
\begin{aligned}
z_1z_2&=r_1r_2\bigl[(\cos\theta_1\cos\theta_2-\sin\theta_1\sin\theta_2)+i(\sin\theta_1\cos\theta_2+\cos\theta_1\sin\theta_2)\bigr]\\
&=r_1r_2\bigl(\cos(\theta_1+\theta_2)+i\sin(\theta_1+\theta_2)\bigr).
\end{aligned}
$$
:::

读法：取定${w=r(\cos\theta+i\sin\theta)}$，${r>0}$。:term[映射]{id="math.logic-sets.map"}（map）${z\mapsto wz}$把每个点到原点的距离乘以$r$，把辐角加上$\theta$。所以乘以一个非零复数，就是绕原点转$\theta$角，再伸缩为$r$倍。

乘$i$是转$90^\circ$。再乘一次，又转$90^\circ$，合起来正好掉头，也就是乘$-1$。${i^2=-1}$说的就是「转两次直角等于掉头」。开头那个看着不像话的$\sqrt{-1}$，在图上不过是转一次直角。

除法反过来，模相除，辐角相减：$\frac{z_1}{z_2}$的模是$\frac{r_1}{r_2}$，辐角是${\theta_1-\theta_2}$。

边界情况：辐角相加，只在差$2\pi$的整数倍的意义下成立。:term[主值]{id="math.complex-analysis.principal-argument"}相加可能跑出$(-\pi,\pi]$。例如${\Arg(-1)+\Arg(-1)=2\pi}$，而${(-1)(-1)=1}$，它的主值是$0$。

### 记号$e^{i\theta}$

::anchor{id="def-exponential-form"}
对实数$\theta$，记${e^{i\theta}=\cos\theta+i\sin\theta}$。于是非零:term[复数]{id="math.complex-analysis.complex-number"}可以写成${z=re^{i\theta}}$，其中${r=|z|}$，$\theta$是$z$的一个:term[辐角]{id="math.complex-analysis.argument"}，这叫作$z$的:term[指数形式]{id="math.complex-analysis.exponential-form"}（exponential form）。

读法：$r$管远近，$e^{i\theta}$管方向。乘以$e^{i\theta}$，就是绕原点转$\theta$角，不伸也不缩。

为什么这样定义：用这个记号写，上面的定理就是${e^{i\alpha}e^{i\beta}=e^{i(\alpha+\beta)}}$，和实数的指数法则${e^ae^b=e^{a+b}}$一模一样。:term[模]{id="math.complex-analysis.modulus"}和:term[共轭]{id="math.complex-analysis.conjugate"}也好写：

$$
|e^{i\theta}|=1,\qquad \overline{e^{i\theta}}=e^{-i\theta}=\frac1{e^{i\theta}}.
$$

现在它只是一个记号。它确实就是$e^x$在${x=i\theta}$处的值，要用:term[泰勒级数]{id="math.calculus.taylor-series"}（Taylor series）说明，见[欧拉公式与复指数](lesson:math.complex-analysis.complex-exponential)。

边界情况：$e^{i\theta}$总在单位圆上，$\theta$差$2\pi$的整数倍时是同一个点。所以${e^{2\pi i}=1}$，而${e^{i\pi}=-1}$。

## 几何图像

:::anim{component="linear-map-2d"}
matrix: [[r*cos(th*pi/180), -r*sin(th*pi/180)], [r*sin(th*pi/180), r*cos(th*pi/180)]]
range: { x: [-3, 3], y: [-3, 3] }
show: [grid, circle, basis]
sliders:
  - name: r
    min: 0.25
    max: 2
    step: 0.25
    default: 1.5
    label: |
      模$r$
  - name: th
    min: -180
    max: 180
    step: 15
    default: 30
    label: |
      辐角$\theta$（度）
:::

这是:term[复平面]{id="math.complex-analysis.complex-plane"}上的方格乘以${w=re^{i\theta}}$以后的样子。进度条从$0$拖到底，平面从原样变成乘过以后的样子。途中只是两头之间的过渡，不是匀速转动，要看的是终点。

- 网格是方格的像（image）。
- 「e₁ 的像」那支箭头是$1$的像，也就是$w$本身。「e₂ 的像」那支是$i$的像$iw$。
- 「单位圆的像」是单位圆乘以$w$以后的样子，半径变成$r$。

拖动$r$、$\theta$，方格始终还是方格，只是转了、大了或小了。e₂ 的像始终和 e₁ 的像垂直、一样长。不伸缩、只转$90^\circ$，就是乘$i$。转$180^\circ$时，e₁ 的像指向:term[负实轴]{id="math.complex-analysis.real-axis"}。

## 例题

### 例 1　除法、模与辐角

求$\frac{1+3i}{1-2i}$，以及它的:term[模]{id="math.complex-analysis.modulus"}和:term[辐角主值]{id="math.complex-analysis.principal-argument"}。

**为什么想到这么做**：分子、分母同乘分母的:term[共轭复数]{id="math.complex-analysis.conjugate"}，分母就变成实数。模也可以由相除的法则另算一遍，用来验算。

**推导**：

$$
\frac{1+3i}{1-2i}=\frac{(1+3i)(1+2i)}{(1-2i)(1+2i)}=\frac{-5+5i}5=-1+i.
$$

$-1+i$的模是$\sqrt2$。它在第二象限，和:term[负实轴]{id="math.complex-analysis.real-axis"}成$45^\circ$，所以辐角主值是$\frac{3\pi}4$。

验算：由相除的法则，模是${\frac{|1+3i|}{|1-2i|}=\frac{\sqrt{10}}{\sqrt5}=\sqrt2}$，对得上。

放到图上看，从分母$1-2i$出发，逆时针转$135^\circ$，再放大到$\sqrt2$倍，就到了分子那一点。相除问的就是：从分母到分子，要转多少、伸缩多少。

### 例 2　正三角形的第三个顶点

正三角形的两个顶点是$0$和$2+2i$，求第三个顶点。

**为什么想到这么做**：从$0$出发的两条边一样长，夹角是$60^\circ$。所以第三个顶点，就是$2+2i$绕原点转$60^\circ$或$-60^\circ$得到的点。转角用乘法来做，乘以$e^{i\pi/3}$或$e^{-i\pi/3}$。

**推导**：${e^{i\pi/3}=\frac12+\frac{\sqrt3}2i}$，所以转$60^\circ$得

$$
(2+2i)\Bigl(\frac12+\frac{\sqrt3}2i\Bigr)=(1-\sqrt3)+(1+\sqrt3)i .
$$

转$-60^\circ$得

$$
(2+2i)\Bigl(\frac12-\frac{\sqrt3}2i\Bigr)=(1+\sqrt3)+(1-\sqrt3)i .
$$

验算第一个点。它到两个已知顶点的距离的平方，都是${(1-\sqrt3)^2+(1+\sqrt3)^2=8}$。已知那条边，长的平方也是$8$。

两个答案分别在已知那条边的两侧，各对应一个正三角形。不用设坐标、列距离的方程，两次乘法就把两个点都找齐了。

## 常见误区

- 「${\sqrt{-1}\cdot\sqrt{-1}=\sqrt{(-1)(-1)}=1}$。」${\sqrt a\sqrt b=\sqrt{ab}}$在$a$、$b$都是负数时不成立。按定义，$i\cdot i$是$-1$。
- 「${z^2=|z|^2}$。」这只对实数成立，因为${|z|^2=z\bar z}$，$z$不是实数时${\bar z\ne z}$。比如${i^2=-1}$，而${|i|^2=1}$。
- 「${\Arg(z_1z_2)=\Arg z_1+\Arg z_2}$。」:term[辐角]{id="math.complex-analysis.argument"}相加，只在差$2\pi$的整数倍的意义下成立。两个$-i$的:term[主值]{id="math.complex-analysis.principal-argument"}加起来是$-\pi$。可${(-i)^2=-1}$，它的主值是$\pi$。
