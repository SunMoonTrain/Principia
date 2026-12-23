---
id: math.complex-analysis.gamma-continuation
title: |
  伽马函数的解析延拓
goal: |
  会把伽马函数解析延拓到去掉非正整数的复平面上，并求出它在这些点处的留数。
prerequisites: [math.complex-analysis.analytic-continuation, math.complex-analysis.residue-theorem, math.analysis.gamma-function]
minutes: 37
summary: |
  $\Gamma$唯一地延拓到去掉$0,-1,-2,\dots$的平面上，$-k$是一阶极点，留数$\frac{(-1)^k}{k!}$。
status: reviewed
---

## 这一节要回答的问题

[伽马函数](lesson:math.analysis.gamma-function)一节第 7 题算出${\Gamma\bigl(-\frac12\bigr)=-2\sqrt\pi}$。可是把$-\frac12$代进伽马函数（gamma function）的定义，得到的是

$$
\int_0^{+\infty}t^{-\frac32}e^{-t}\,\dd t .
$$

被积函数处处是正的，这个积分发散到$+\infty$。那个负数是从哪里来的？

那道题是用递推公式，把$\Gamma$「另行定义」到负数上的。这只是一种约定，还是只能这样取？把自变量换成:term[复数]{id="math.complex-analysis.complex-number"}（complex number），$\Gamma$能推广到多大的范围？$0,-1,-2,\dots$又是什么样的点？

## 讲解

### 复变量的伽马函数

设${z=x+iy}$。${t>0}$时，$t^{z-1}$取:term[幂函数]{id="math.complex-analysis.power-function"}（power function）的主值$e^{(z-1)\Log t}$，见[复数的幂](lesson:math.complex-analysis.complex-logarithm#def-power)。正实数的:term[对数主值]{id="math.complex-analysis.principal-logarithm"}（principal logarithm）就是$\ln t$，所以

$$
t^{z-1}=t^{x-1}e^{iy\ln t}.
$$

它的:term[模]{id="math.complex-analysis.modulus"}（modulus）是$t^{x-1}$，$y$只让它转圈，不改变大小。所以$|t^{z-1}e^{-t}|$正是实的$\Gamma(x)$的被积函数（integrand）。

要把积分搬到:term[复数]{id="math.complex-analysis.complex-number"}上，先说清:term[复值函数]{id="math.complex-analysis.complex-valued-function"}（complex-valued function）的反常积分（improper integral）。

::anchor{id="def-complex-improper"}
设$g$是$(0,+\infty)$上连续的复值函数。如果$\Re g$、$\Im g$在$(0,+\infty)$上的反常积分都收敛，就规定${\int_0^{+\infty}g\,\dd t=\int_0^{+\infty}\Re g\,\dd t+i\int_0^{+\infty}\Im g\,\dd t}$。如果$\int_0^{+\infty}|g|\,\dd t$收敛，就说$\int_0^{+\infty}g\,\dd t$绝对收敛（absolutely convergent）。

读法：:term[实部]{id="math.complex-analysis.real-part"}（real part）、:term[虚部]{id="math.complex-analysis.imaginary-part"}（imaginary part）各积各的。绝对收敛，就是连模的积分都是有限的。

为什么这样定义：有限区间上就是这样分开积分的，见[实变量的复值函数](lesson:math.complex-analysis.complex-exponential#def-complex-valued-function)。$|\Re g|$、$|\Im g|$都不超过$|g|$。由比较判别法（comparison test），绝对收敛时，两部分的积分都收敛。这时还有

$$
\Bigl|\int_0^{+\infty}g\,\dd t\Bigr|\le\int_0^{+\infty}|g|\,\dd t .
$$

它的来历是：在$[\varepsilon,A]$上用[积分的模不超过模的积分](lesson:math.complex-analysis.contour-integrals#thm-integral-modulus)，再取极限。

边界情况：积分收敛不一定绝对收敛。实值的$\frac{\sin t}t$就是例子，见[无穷区间上的反常积分](lesson:math.calculus.improper-integrals#def-absolute-convergence)。

::anchor{id="thm-gamma-holomorphic"}
**定理**　设${\Re z>0}$。则$\int_0^{+\infty}t^{z-1}e^{-t}\dd t$绝对收敛，记作$\Gamma(z)$。这样得到的$\Gamma$在右半平面${\Re z>0}$上:term[全纯]{id="math.complex-analysis.holomorphic-function"}（holomorphic），${\Gamma'(z)=\int_0^{+\infty}t^{z-1}\ln t\,e^{-t}\dd t}$。

读法：$z$是复数时，只要在:term[虚轴]{id="math.complex-analysis.imaginary-axis"}（imaginary axis）右边，原来的积分照样能用。得到的函数处处能求导，求导可以搬到积分号里面去做。

:::proof
**证明**：记${x=\Re z}$。由[伽马函数](lesson:math.analysis.gamma-function#thm-gamma-converges)一节的定理 1，${s>0}$时$\int_0^{+\infty}t^{s-1}e^{-t}\dd t$收敛。取${s=x}$，就知道$\Gamma(z)$绝对收敛。

再证可导。先准备两个不等式。第一个：对复数$w$，由[指数函数的幂级数](lesson:math.complex-analysis.complex-power-series#thm-exp-power-series)，

$$
|e^w-1-w|\le\sum_{n\ge2}\frac{|w|^n}{n!}\le|w|^2e^{|w|}.
$$

第二个：由[微分中值定理](lesson:math.calculus.mean-value-theorem)第 5 题，${e^u\ge1+u>u}$。取${u=\frac x8|\ln t|}$。$t^{x/8}$、$t^{-x/8}$中较大的那个就是$e^u$，所以

$$
|\ln t|<\frac8x\bigl(t^{x/8}+t^{-x/8}\bigr).
$$

取${0<|h|\le\frac x2}$。由[指数法则](lesson:math.complex-analysis.complex-exponential#thm-exp-addition)，${t^{z+h-1}=t^{z-1}e^{h\ln t}}$。在第一个不等式里取${w=h\ln t}$，用${e^{|h||\ln t|}\le t^{x/2}+t^{-x/2}}$。再把第二个不等式平方，用${(a+b)^2\le2a^2+2b^2}$，得

$$
\Bigl|t^{z-1}e^{-t}\,\frac{e^{h\ln t}-1-h\ln t}h\Bigr|\le\frac{128|h|}{x^2}\,t^{x-1}e^{-t}\bigl(t^{\frac x4}+t^{-\frac x4}\bigr)\bigl(t^{\frac x2}+t^{-\frac x2}\bigr).
$$

右边乘开是四项，每一项是常数乘$t^{s-1}e^{-t}$，$s$依次取

$$
\frac{7x}4,\quad\frac{5x}4,\quad\frac{3x}4,\quad\frac x4 .
$$

它们都是正数，所以右边的积分收敛，可以写成$K|h|$，$K$和$h$无关。同样由第二个不等式，候选的导数$\int_0^{+\infty}t^{z-1}\ln t\,e^{-t}\dd t$也绝对收敛。

左边正是一个差的模：差商（difference quotient）的被积函数，减去候选导数的被积函数。所以差商和候选导数相差不超过$K|h|$，${h\to0}$时趋于$0$。于是$\Gamma$在$z$处:term[复可导]{id="math.complex-analysis.complex-derivative"}（complex differentiable），导数就是这个积分。
:::

为什么想到这么做：伽马函数一节的定理 4 用了积分号下求导（differentiation under the integral sign），可它只管实参数。这里照的是[高阶导数与莫雷拉定理](lesson:math.complex-analysis.higher-derivatives#thm-cauchy-type)一节第一个定理的证明：对所有$t$统一地控制那个差。控制它的，是$|h|$乘上一个和$h$无关的可积函数。

为什么有用：右半平面是:term[区域]{id="math.complex-analysis.domain"}（domain），$\Gamma$在上面全纯。:term[唯一性定理]{id="math.complex-analysis.identity-theorem"}（identity theorem）和:term[解析延拓]{id="math.complex-analysis.analytic-continuation"}（analytic continuation）就都用得上了。$z$取正实数时，积分和导数就是伽马函数一节的$\Gamma(x)$和定理 4。

边界情况：${\Re z\le0}$时，$|t^{z-1}e^{-t}|$的积分发散，见那一节的定理 1。积分本身在${t\to0^+}$那一端也发散，这里不证。所以积分只在右半平面上给出$\Gamma$。

### 递推公式

::anchor{id="thm-gamma-recursion-complex"}
**定理**　${\Re z>0}$时${\Gamma(z+1)=z\Gamma(z)}$。

读法：对正实数成立的递推公式，对右半平面里的:term[复数]{id="math.complex-analysis.complex-number"}照样成立。

:::proof
**证明**：${\Re(z+1)>1}$。由[求导法则](lesson:math.complex-analysis.complex-derivative#thm-derivative-rules)，$\Gamma(z+1)$和$z\Gamma(z)$都在右半平面上:term[全纯]{id="math.complex-analysis.holomorphic-function"}。

由[伽马函数](lesson:math.analysis.gamma-function#thm-gamma-recursion)一节的定理 2，两者在:term[正实轴]{id="math.complex-analysis.real-axis"}（positive real axis）上相等。特别是在点$1+\frac1k$（${k=1,2,\dots}$）上相等，这列点收敛到$1$。右半平面是:term[区域]{id="math.complex-analysis.domain"}，由:term[唯一性定理]{id="math.complex-analysis.identity-theorem"}，两者在整个右半平面上相等。
:::

为什么这样证：唯一性定理把正实轴上的等式，直接推到整个右半平面。不必对复数再做一遍:term[分部积分]{id="math.calculus.integration-by-parts"}（integration by parts）。

### 延拓到去掉非正整数的平面

递推公式倒过来写，是${\Gamma(z)=\frac{\Gamma(z+1)}z}$。右边只要${\Re z>-1}$、${z\ne0}$就有意义，比左边的积分多管了一条带子。一步步往左推，就是下面的定理。

::anchor{id="thm-gamma-continuation"}
**定理**　对正整数$n$，记$D_n$是半平面${\Re z>-n}$去掉$0,-1,\dots,-(n-1)$得到的集合，${\Gamma_n(z)=\frac{\Gamma(z+n)}{z(z+1)\cdots(z+n-1)}}$。则$\Gamma_n$在$D_n$上:term[全纯]{id="math.complex-analysis.holomorphic-function"}，在右半平面上等于$\Gamma$，并且在$D_n$上${\Gamma_{n+1}=\Gamma_n}$。于是在${D=\C\setminus\{0,-1,-2,\dots\}}$上令${\Gamma(z)=\Gamma_n(z)}$（$n$取任何一个使${\Re z>-n}$的正整数），就得到$\Gamma$到$D$的:term[解析延拓]{id="math.complex-analysis.analytic-continuation"}，它是唯一的，并且在整个$D$上${\Gamma(z+1)=z\Gamma(z)}$。

读法：要算左边一点的$\Gamma$，就往右挪$n$步，挪进右半平面。在那里用积分算，再除以一路上的$n$个因子。多挪几步，结果也一样。

:::proof
**证明**：先看$\Gamma_n$。${z\in D_n}$时${\Re(z+n)>0}$，分母也不为$0$。由求导法则，$\Gamma_n$在$D_n$上全纯。

设${\Re z>0}$，依次对$z+n-1$、…、$z$用递推公式，

$$
\Gamma(z+n)=(z+n-1)\cdots(z+1)z\,\Gamma(z),
$$

即${\Gamma_n(z)=\Gamma(z)}$。

再设${z\in D_n}$，这时${z+n\ne0}$。由递推公式${\Gamma(z+n+1)=(z+n)\Gamma(z+n)}$，$\Gamma_{n+1}(z)$的分子、分母可以约去$z+n$。约完就是$\Gamma_n(z)$。

所以$D$上的$\Gamma$不依赖$n$的取法。它在每个$D_n$上等于$\Gamma_n$，因而全纯。

$D$是:term[区域]{id="math.complex-analysis.domain"}，理由有两条：

- 每一点离$0,-1,-2,\dots$都有一段正的距离。所以以它为圆心的小:term[开圆盘]{id="math.complex-analysis.open-disc"}（open disc）落在$D$里。
- 每一点都能竖直移到:term[虚部]{id="math.complex-analysis.imaginary-part"}为$1$或$-1$的直线上，路上不越过:term[实轴]{id="math.complex-analysis.real-axis"}。再水平移进右半平面。

由[延拓的唯一性](lesson:math.complex-analysis.analytic-continuation#thm-continuation-unique)，这个解析延拓是唯一的。

最后看递推公式。$z$在$D$里时，$z+1$也在。所以$\Gamma(z+1)$和$z\Gamma(z)$都在$D$上全纯。它们在右半平面上相等，由:term[唯一性定理]{id="math.complex-analysis.identity-theorem"}，在$D$上处处相等。
:::

开头的问题有了答案。$-2\sqrt\pi$不是那个发散积分的值，积分只管右半平面。它来自延拓，取${n=1}$，

$$
\Gamma\Bigl(-\frac12\Bigr)=\frac{\Gamma(\frac12)}{-\frac12}=-2\sqrt\pi .
$$

「另行定义」也不是随手的约定。在$D$上全纯、在正实轴上等于积分的函数，只有这一个。用什么办法找到它都一样，第 5 题就是另一种写法。

边界情况：把$\Gamma$定下来的，是全纯加上它在正实轴上的值，光有递推公式不够。[伽马函数](lesson:math.analysis.gamma-function)一节第 8 题的例子，换成复变量是

$$
f(z)=\Gamma(z)\Bigl(1+\frac12\sin2\pi z\Bigr).
$$

它同样在$D$上全纯，满足${f(z+1)=zf(z)}$和${f(1)=1}$。可它不是$\Gamma$。那道题要补上对数凸（logarithmically convex）这个条件，全纯代替不了它。

### 极点和留数

::anchor{id="thm-gamma-poles"}
**定理**　对每个自然数$k$，$-k$是$\Gamma$的:term[一阶极点]{id="math.complex-analysis.pole"}（simple pole），:term[留数]{id="math.complex-analysis.residue"}（residue）${\Res_{z=-k}\Gamma(z)=\frac{(-1)^k}{k!}}$。所以$\Gamma$是$\C$上的:term[亚纯函数]{id="math.complex-analysis.meromorphic-function"}（meromorphic function）。

读法：$0,-1,-2,\dots$都是最轻的一种极点。留数的绝对值是阶乘的倒数，往左很快变小。

:::proof
**证明**：在延拓公式里取${n=k+1}$。在$-k$附近${\Gamma(z)=\frac{g(z)}{z+k}}$，其中

$$
g(z)=\frac{\Gamma(z+k+1)}{z(z+1)\cdots(z+k-1)}.
$$

${k=0}$时分母是$1$。$g$在:term[开圆盘]{id="math.complex-analysis.open-disc"}${|z+k|<1}$上:term[全纯]{id="math.complex-analysis.holomorphic-function"}，圆心处的值是

$$
g(-k)=\frac{\Gamma(1)}{(-k)(-k+1)\cdots(-1)}=\frac{(-1)^k}{k!}\ne0 .
$$

$\Gamma$在${0<|z+k|<1}$上全纯，$-k$是:term[孤立奇点]{id="math.complex-analysis.isolated-singularity"}（isolated singularity）。由[极点的阶](lesson:math.complex-analysis.singularities#thm-pole-order)的定理（2），它是一阶极点。由[极点处的留数](lesson:math.complex-analysis.residue-theorem#thm-residue-poles)的定理（1），取${m=1}$，留数是$g(-k)$。

$\Gamma$在其余各点都全纯，所以它在$\C$上亚纯。
:::

为什么有用：有了留数，就能用:term[留数定理]{id="math.complex-analysis.residue-theorem"}（residue theorem）算$\Gamma$沿简单闭曲线（simple closed curve）的积分。只要曲线不经过极点就行，见例 2。

边界情况：$0$仍不在定义域里。${z\to0}$时${z\Gamma(z)=\Gamma(z+1)\to1}$，所以${|\Gamma(z)|\to+\infty}$，补上什么值都不连续。这和伽马函数一节在:term[正实轴]{id="math.complex-analysis.real-axis"}上看到的一致。

延拓去掉的，只是「积分发散」这一层限制。极点处的毛病是$\Gamma$自己的，去不掉。

## 几何图像

![复平面的示意图：水平的实轴和竖直的虚轴。虚轴右边的右半平面涂成浅蓝色，上方写着「积分」；它左边是四条宽为 1 的竖直带子，蓝色一条比一条浅，上方依次写着 n = 1、n = 2、n = 3、n = 4，带子之间用虚线隔开。实轴上 0、−1、−2、−3、−4 处各有一个空心圆点，都落在分界线上。](strips.svg)

浅蓝色的右半平面上，$\Gamma$由积分给出。往左走，每一步多出一条宽为$1$的带子：

- 延拓公式取${n=1}$，推到${\Re z>-1}$，只去掉$0$。
- 取${n=2}$，再往左推一条，又去掉$-1$。
- 照这样推下去，除了去掉的点，左半平面里每一点都会轮到。

去掉的点画成空心圆点，都是$\Gamma$的:term[极点]{id="math.complex-analysis.pole"}。

:::anim{component="function-plot"}
range: { x: [-3.4, 4.4], y: [-5, 6] }
functions:
  - expr: "sum(j, 0, 699, 0.02 * (0.01*(j + 0.5))^(2*x + 7) * exp(-(0.01*(j + 0.5))^2)) / (x*(x + 1)*(x + 2)*(x + 3))"
    label: |
      $\Gamma(x)$
  - expr: "(-1)^m / (prod(j, 1, m, j) * (x + m))"
    label: |
      $\frac{(-1)^m}{m!\,(x+m)}$
sliders:
  - name: m
    min: 0
    max: 3
    step: 1
    default: 1
    label: |
      看哪一个极点：$-m$
:::

在:term[实轴]{id="math.complex-analysis.real-axis"}上看$\Gamma$。蓝线是$\Gamma(x)$，照延拓公式取${n=4}$画出。画面里$x+4$不小于$0.6$，所以分子$\Gamma(x+4)$能用积分直接算。蓝线在$0,-1,-2,-3$处断开，冲出画面。

橙线是$\frac{(-1)^m}{m!\,(x+m)}$。拖动$m$，橙线在$-m$附近和蓝线并在一起往外冲。这就是一阶极点的样子，$\frac1{x+m}$前面的系数正是那里的:term[留数]{id="math.complex-analysis.residue"}。

## 例题

### 例 1　$\Gamma\bigl(-\frac32\bigr)$

求$\Gamma\bigl(-\frac32\bigr)$。

**为什么想到这么做**：$-\frac32$在左半平面，积分在那里发散，要用延拓公式。往右挪两步，正好到$\frac12$，而${\Gamma\bigl(\frac12\bigr)=\sqrt\pi}$是已知的。

**推导**：由延拓的定理，取${n=2}$，

$$
\Gamma\Bigl(-\frac32\Bigr)=\frac{\Gamma(\frac12)}{(-\frac32)(-\frac12)}=\frac{\sqrt\pi}{\frac34}=\frac43\sqrt\pi\approx2.363.
$$

积分在$-\frac32$处发散，延拓却给出一个有限的数。一路上真正要算的积分只有一个，就是$\Gamma\bigl(\frac12\bigr)$。

### 例 2　$\Gamma$沿圆周$|z|=\frac52$的积分

求$\oint_{|z|=5/2}\Gamma(z)\,\dd z$，圆周取逆时针方向。

**为什么想到这么做**：$\Gamma$在$\C$上:term[亚纯]{id="math.complex-analysis.meromorphic-function"}，圆周不经过:term[极点]{id="math.complex-analysis.pole"}，正好用:term[留数定理]{id="math.complex-analysis.residue-theorem"}。:term[留数]{id="math.complex-analysis.residue"}已经有公式，不必写出:term[洛朗级数]{id="math.complex-analysis.laurent-series"}（Laurent series）。

**推导**：圆里的非正整数只有$0$、$-1$、$-2$。在包含圆周和圆内部的:term[开集]{id="math.complex-analysis.open-set"}（open set）${|z|<3}$上，$\Gamma$除这三点外处处:term[全纯]{id="math.complex-analysis.holomorphic-function"}。三点处的留数依次是$1$、$-1$、$\frac12$。由留数定理，

$$
\oint_{|z|=5/2}\Gamma(z)\,\dd z=2\pi i\Bigl(1-1+\frac12\Bigr)=\pi i.
$$

$\Gamma$在圆周上的值很难算，绕一圈的积分却只用到三个留数，前两个还抵消了。

## 常见误区

- 「负数处的$\Gamma$只是用递推公式规定出来的，换一种推广的办法，可能得到别的值。」设推广出的函数在${D=\C\setminus\{0,-1,-2,\dots\}}$上:term[全纯]{id="math.complex-analysis.holomorphic-function"}，在:term[正实轴]{id="math.complex-analysis.real-axis"}上等于积分。由:term[唯一性定理]{id="math.complex-analysis.identity-theorem"}，它就处处等于这一节的$\Gamma$。不要求全纯，才谈得上「规定」，那样负数处的值可以随便取。
- 「${x>0}$时${|\Gamma(x+iy)|=\Gamma(x)}$，因为${|t^{z-1}|=t^{x-1}}$。」由被积函数的:term[模]{id="math.complex-analysis.modulus"}，只能推出${|\Gamma(x+iy)|\le\Gamma(x)}$，因为积分的模不超过模的积分，等号一般不成立。假如${y=2}$时等号总成立，由递推公式${\Gamma(2+2i)=(1+2i)\Gamma(1+2i)}$，两边取模就得${\Gamma(2)=\sqrt5\,\Gamma(1)}$。可$\Gamma(1)$、$\Gamma(2)$都是$1$。
