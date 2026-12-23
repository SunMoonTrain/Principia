---
id: math.complex-analysis.identity-theorem
title: |
  零点的孤立性与唯一性定理
goal: |
  知道不恒为零的全纯函数的零点是孤立的，并会用唯一性定理判断两个函数是否相等。
prerequisites: [math.complex-analysis.power-series]
minutes: 44
summary: |
  不恒为$0$就零点孤立；在区域内收敛的互异点列上相等就恒等。
status: reviewed
---

## 这一节要回答的问题

有的实函数在整个负半轴上都是$0$，过了原点才慢慢抬起来。接头处无穷次可导，一点痕迹也看不出。:term[全纯函数]{id="math.complex-analysis.holomorphic-function"}（holomorphic function）能不能也这样，在一小块地方恒为$0$，到别处又不是$0$？

[复幂级数](lesson:math.complex-analysis.complex-power-series)一节还留下一个问题。只知道在:term[实轴]{id="math.complex-analysis.real-axis"}（real axis）上${\sum\frac{x^n}{n!}=e^x}$，能不能推出在整个:term[复平面]{id="math.complex-analysis.complex-plane"}（complex plane）上${\sum\frac{z^n}{n!}=e^z}$？实轴在平面上只是细细的一条线。

合起来问：两个全纯函数要在多少个点上相等，才能断定它们处处相等？

## 讲解

### 零点的阶

先看$\sin z$在$\pi$处。${\sin z=-\sin(z-\pi)}$，把正弦的幂级数（power series）代进去，提出一个$z-\pi$，

$$
\sin z=(z-\pi)g(z),\qquad g(z)=-1+\frac{(z-\pi)^2}{3!}-\cdots .
$$

$g(\pi)$是$-1$，不为零，不能再提出一个$z-\pi$了。零点处能提出几次方，说明函数在那里贴着$0$贴得多紧。

::anchor{id="def-zero-order"}
设$f$在以$a$为圆心的:term[开圆盘]{id="math.complex-analysis.open-disc"}（open disc）$\Delta$上:term[全纯]{id="math.complex-analysis.holomorphic-function"}，${f(a)=0}$，并且$f$在$\Delta$上不恒为$0$。如果$m$是使${f^{(m)}(a)\ne0}$的最小正整数，就说$a$是$f$的:term[$m$阶零点]{id="math.complex-analysis.order-of-zero"}（zero of order m），$m$叫作这个零点的阶（order），${m=1}$时$a$叫作单零点（simple zero）。这时${f(z)=(z-a)^mg(z)}$，$g$在$\Delta$上全纯，${g(a)=\frac{f^{(m)}(a)}{m!}\ne0}$，见[导数为零的点附近](lesson:math.complex-analysis.power-series#thm-local-form)的定理。

读法：在$a$附近，$f$差不多就是一个不为零的常数乘以$(z-a)^m$。阶越高，贴得越紧。

为什么这样的$m$一定有：在$\Delta$上，$f$等于它在圆心处的泰勒级数（Taylor series，见[泰勒展开的定理](lesson:math.complex-analysis.power-series#thm-taylor)）。函数不恒为零，系数就不全为零。常数项$f(a)$是零，所以后面总有不为零的系数。

反过来，也可以用分解来认出阶。设${f(z)=(z-a)^mg(z)}$，其中$g$在$a$附近全纯。又设${g(a)\ne0}$。

把$g$的泰勒级数乘以$(z-a)^m$，得到一个和为$f$的幂级数。系数由和函数（sum function）决定（见[逐项求导的定理](lesson:math.complex-analysis.complex-power-series#thm-termwise-complex)），所以它就是$f$的泰勒级数。它从$m$次项开始，所以$a$是$m$阶零点。特别地，多项式的$m$重根，正是$m$阶零点。

边界情况：把实函数$e^{-1/x^2}$在$0$处补上函数值$0$。它不恒为零，在原点的各阶导数却都是零（见[泰勒级数](lesson:math.calculus.taylor-series#thm-taylor-series-sum)），找不到这样的$m$。:term[区域]{id="math.complex-analysis.domain"}（domain）上不恒为零的全纯函数不会这样，下面就来证明。

### 零点的孤立性

::anchor{id="thm-flat-zero"}
**引理**　设$f$在:term[区域]{id="math.complex-analysis.domain"}$D$上:term[全纯]{id="math.complex-analysis.holomorphic-function"}，${a\in D}$，$f(a)$和$f$在$a$处的各阶导数都是$0$。则$f$在$D$上恒为$0$。

读法：只要在一点处，函数值和各阶导数全是零，函数在整个区域上就处处是零。

:::proof
**证明**：在$D$里，函数值和各阶导数都为零的点组成一个集合，记作$E$。$a$就在$E$里。任取${w\in D}$，要证$w$也在$E$里。

由区域的定义，有落在$D$里的折线从$a$连到$w$。把它写成$\gamma(s)$，${0\le s\le1}$。有的$t$使折线从起点到$\gamma(t)$整段都在$E$里，起点自己就是。记这些$t$的上确界（supremum）为$s^*$，再记${b=\gamma(s^*)}$。

先说明$b$在$E$里。${s^*=0}$时$b$就是$a$。${s^*>0}$时，折线上$b$前面的点都在$E$里，函数和各阶导数在那里都是零。它们都:term[复可导]{id="math.complex-analysis.complex-derivative"}（complex differentiable），因而连续（见[泰勒展开的定理](lesson:math.complex-analysis.power-series#thm-taylor)），所以在$b$处也是零。

取以$b$为圆心、含在$D$里的:term[开圆盘]{id="math.complex-analysis.open-disc"}$\Delta$。在$\Delta$上，$f$等于它在$b$处的泰勒级数，系数全是零。所以函数和各阶导数在$\Delta$上都是零，整个$\Delta$都在$E$里。

假如${s^*<1}$。折线是连续的，所以过了$b$以后，它还有一小段在$\Delta$里，也就在$E$里。这样，整段在$E$里的部分就能再长一点，和$s^*$是上确界矛盾。

所以${s^*=1}$，${b=w}$，它在$E$里。
:::

实函数$e^{-1/x^2}$在$0$处也是各阶导数全为$0$。证明的别的步骤对它都行得通，做不到的就是「在$\Delta$上等于泰勒级数」这一步。

::anchor{id="thm-isolated-zeros"}
**定理（:term[零点的孤立性]{id="math.complex-analysis.isolated-zeros"}，principle of isolated zeros）**　设$f$在区域$D$上全纯，在$D$上不恒为$0$，${a\in D}$，${f(a)=0}$。则$a$是$f$的某个:term[$m$阶零点]{id="math.complex-analysis.order-of-zero"}，并且以$a$为圆心的某个开圆盘里，除$a$以外$f$没有零点。

读法：不恒为零的全纯函数，零点一个个隔开，每个零点周围都有一小圈没有别的零点。

:::proof
**证明**：由引理，$f$在$a$处有某阶导数不为零。所以$a$是某个$m$阶零点。这时${f(z)=(z-a)^mg(z)}$，其中$g(a)$不为零。

$g$在$a$处连续，所以在以$a$为圆心的某个开圆盘里不为零。在这个圆盘里，只要${z\ne a}$，$(z-a)^m$也不为零。两个因子都不为零，$f(z)$就不为零。
:::

为什么有用：零点可以有无穷多个，比如$\sin z$的$k\pi$，但每一个都和别的隔开。[复幂级数](lesson:math.complex-analysis.complex-power-series)第 8 题（3）对幂级数用过同一个想法。

### 唯一性定理

先看开头那个$e^z$的问题。${E(z)=\sum\frac{z^n}{n!}}$和$e^z$都是:term[整函数]{id="math.complex-analysis.entire-function"}（entire function），在:term[实轴]{id="math.complex-analysis.real-axis"}上相等（见[泰勒级数](lesson:math.calculus.taylor-series#thm-exp-sin-cos-series)）。所以它们的差在$\frac1n$这些点处都是$0$，这些点又挤向$0$。

差要是不恒为$0$，$0$就成了一个不孤立的零点，这不可能。所以对一切:term[复数]{id="math.complex-analysis.complex-number"}（complex number）${E(z)=e^z}$。[复幂级数](lesson:math.complex-analysis.complex-power-series#thm-exp-power-series)一节用求导证过它，这里换了一条路。一般的说法是下面的定理。

::anchor{id="thm-identity"}
**定理（:term[唯一性定理]{id="math.complex-analysis.identity-theorem"}，identity theorem）**　设$f$、$g$在:term[区域]{id="math.complex-analysis.domain"}$D$上:term[全纯]{id="math.complex-analysis.holomorphic-function"}，并且下面两条有一条成立：（1）$D$里有一列互不相同的点$z_n$，${f(z_n)=g(z_n)}$，${z_n\to z^*\in D}$；（2）在$D$里的一点$a$处，$f$和$g$的函数值、各阶导数都分别相等。则$f$、$g$在$D$上处处相等。

读法：两个全纯函数在一列点上相等，这列点又挤向区域里的某一点，它们就是同一个函数。在一点处函数值和各阶导数全对得上，也是这样。

:::proof
**证明**：令${h=f-g}$，它在$D$上全纯。条件（2）成立时，$h$和各阶导数在$a$处都是$0$。由引理，$h$恒为$0$。

条件（1）成立时，由连续性，${h(z^*)=\lim h(z_n)=0}$。假如$h$不恒为零，由:term[零点的孤立性]{id="math.complex-analysis.isolated-zeros"}，以$z^*$为圆心的某个:term[开圆盘]{id="math.complex-analysis.open-disc"}里，除圆心外没有$h$的零点。

可是$n$足够大时，$z_n$都落在这个圆盘里，又都是$h$的零点。它们互不相同，至多一项是圆心。所以圆盘里还有别的零点，矛盾。
:::

为什么有用：它答了开头的最后一问。要紧的不是点有多少，是它们挤不挤向区域里的一点。在一条线段、一段圆弧上相等，就够了。

[柯西积分公式](lesson:math.complex-analysis.cauchy-integral-formula)一节说，圆内的值由整个圆周上的值决定。现在看，圆周上一小段弧的值就已经把它们定死了。

[复变函数与映射](lesson:math.complex-analysis.complex-functions)一节展开验证过${\sin^2z+\cos^2z=1}$。现在不用展开：两边都是整函数，在实轴上相等，就处处相等。那一节又说，不等式却不一定照旧，原因见第 7 题。

边界情况：「区域」和「${z^*\in D}$」都不能少。

- 设$D$是两个:term[不相交]{id="math.logic-sets.disjoint"}（disjoint）的开圆盘，它没有连成一片。在一个上取$0$，在另一个上取$1$，得到的函数全纯。它在第一个圆盘上和$0$相等，却不恒为$0$。
- $\sin\frac\pi z$在去掉原点的平面上全纯，不恒为$0$。它的零点是$\frac1k$，$k$是非零整数。它们挤向$0$，可$0$不在定义域里。

### 两个推论

::anchor{id="thm-local-constant"}
**推论**　设$f$在:term[区域]{id="math.complex-analysis.domain"}$D$上:term[全纯]{id="math.complex-analysis.holomorphic-function"}，在$D$里某个:term[开圆盘]{id="math.complex-analysis.open-disc"}上恒等于常数$c$。则$f$在$D$上恒等于$c$。

读法：在一小块地方是常数，在整个区域上就是常数。

这也回答了开头的第一个问题。取${c=0}$，就知道区域上的全纯函数不能在一小块地方恒为零，到别处又不是零。

:::proof
**证明**：沿这个开圆盘的一条半径，取一列互不相同、收敛到圆心的点。在这些点上$f$等于$c$。对$f$和常数函数$c$用:term[唯一性定理]{id="math.complex-analysis.identity-theorem"}。
:::

为什么有用：[平均值性质与最大模原理](lesson:math.complex-analysis.maximum-modulus)一节有这样一步。假如在$z_0$附近，$|f|$不超过$|f(z_0)|$，函数在这点附近就是常数。有了这条推论，它在整个区域上就是常数。

::anchor{id="thm-finite-zeros"}
**推论**　设$f$在区域$D$上全纯，在$D$上不恒为$0$，$K$是含在$D$里的有界闭区域（bounded closed region），即包括边界在内、能放进某个圆盘里的集合（它不是:term[开集]{id="math.complex-analysis.open-set"}（open set））。则$f$在$K$里只有有限个零点。

读法：不恒为零的全纯函数，在一块有界、连边界都在定义域里的地方，零点数得完。

:::proof
**证明**：假如有无穷多个，就能取$K$里一列互不相同的零点$z_n$。$K$有界，所以可以用平面上的致密性定理（Bolzano-Weierstrass theorem，见[子列与致密性定理](lesson:math.analysis.subsequences)第 7 题）。它说，有子列（subsequence）收敛到某一点$z^*$。

以$z^*$为圆心的每个圆盘里都有$K$的点。$z^*$不在$K$里，就在$K$的边界上。$K$包括边界，所以总有${z^*\in K\subset D}$。

对这个子列用唯一性定理，$f$在$D$上恒为$0$，矛盾。
:::

为什么有用：[辐角原理](lesson:math.complex-analysis.argument-principle)一节要数闭曲线里有几个零点，这条推论保证个数有限。

边界情况：边界不能缺。$\sin\frac\pi z$在${0<|z|\le1}$里有无穷多个零点，这个集合缺了边界上的$0$。

## 几何图像

![浅蓝色的不规则区域 D，下边缘凹进去一块；左下有点 a，右下有点 w。一条三段的折线 γ 从 a 向上、向右、再向下连到 w，从 a 到上面一段中间的点 b 画成粗线。以 b 为圆心有一个绿色的小圆盘 Δ，整个落在 D 里，折线的细线部分从 b 穿过它继续通向 w。](polygon.svg)

图上是引理证明里的情形。粗线是折线上已经知道落在$E$里的一段。假设它停在$b$，没到$w$。

在绿色的:term[开圆盘]{id="math.complex-analysis.open-disc"}$\Delta$上，:term[全纯函数]{id="math.complex-analysis.holomorphic-function"}等于它在$b$处的泰勒级数，系数全是$0$。所以$\Delta$整个在$E$里，粗线还能越过$b$往前推。它不会停在半路，一直推到$w$。

:::anim{component="function-plot"}
range: { x: [-2, 4], y: [-0.1, 1] }
functions:
  - expr: "exp(-1/max(x, 1e-9))"
    label: |
      $\varphi(x)$
  - expr: "exp(-1/max(x^2, 1e-12))"
    label: |
      $e^{-1/x^2}$
:::

和实函数对照。蓝线是开头说的那种函数$\varphi$。${x>0}$时${\varphi(x)=e^{-1/x}}$，${x\le0}$时函数值是零。可以验证它无穷次可导，在原点的各阶导数都是零，道理和$e^{-1/x^2}$一样，这里不证。

橙线是$e^{-1/x^2}$（在原点补上$0$）。它只在原点为零，那里各阶导数也都是零。:term[区域]{id="math.complex-analysis.domain"}上不恒为零的全纯函数，两样都做不到：不能在一段线上为零，也不能在一点处连同各阶导数都为零。

## 例题

### 例 1　求零点的阶

求$\sin z-z$在$0$处:term[零点的阶]{id="math.complex-analysis.order-of-zero"}。

**为什么想到这么做**：阶就是泰勒级数里第一个不为$0$的系数的次数，用已知的幂级数最快。

**推导**：把$\sin z$的幂级数减去$z$，

$$
\sin z-z=-\frac{z^3}{3!}+\frac{z^5}{5!}-\cdots=z^3g(z),\qquad g(0)=-\frac16 .
$$

$g(0)$不为$0$，所以$0$是三阶零点。

这说明在原点附近，$\sin z$和$z$贴得很紧，相差大约是$-\frac{z^3}6$。$z$缩小一半，差就只剩八分之一左右。

### 例 2　一列点上的值

有没有这样的函数$f$：它在${|z|<1}$上:term[全纯]{id="math.complex-analysis.holomorphic-function"}，并且对一切${n\ge2}$，

$$
f\Bigl(\frac1n\Bigr)=f\Bigl(-\frac1n\Bigr)=\frac1n\ ?
$$

**为什么想到这么做**：点$\frac1n$收敛到圆盘里的$0$。由:term[唯一性定理]{id="math.complex-analysis.identity-theorem"}，这些点上的值就把$f$定死了。所以用一半条件找出$f$，再拿另一半检验。

**推导**：假如有这样的$f$。函数$z$也在这个圆盘上全纯，在点$\frac1n$处和$f$相等。这些点互不相同，收敛到$0$。由唯一性定理，${f(z)=z}$。

于是${f\bigl(-\frac1n\bigr)=-\frac1n}$，不是题目要的$\frac1n$，矛盾。所以这样的函数不存在。

只要求连续的话，$|z|$就满足这些条件。连续函数在左、右两边可以各取各的值。全纯函数不行，右边一列点上的值，已经把左边也管住了。

## 常见误区

- 「两个:term[全纯函数]{id="math.complex-analysis.holomorphic-function"}在无穷多个点上相等，就处处相等。」$\sin z$和$0$在一切$k\pi$处相等，却不是同一个函数。:term[唯一性定理]{id="math.complex-analysis.identity-theorem"}的条件（1）要一列互不相同、收敛到区域中一点的点。这些$k\pi$彼此至少隔开$\pi$，取不出这样的一列。
- 「唯一性定理对任何:term[开集]{id="math.complex-analysis.open-set"}都成立。」开集还要连成一片，是:term[区域]{id="math.complex-analysis.domain"}。在两个:term[不相交]{id="math.logic-sets.disjoint"}的:term[开圆盘]{id="math.complex-analysis.open-disc"}上分别取$0$和$1$，得到的函数在第一个圆盘上和常数$0$相等，在第二个上却不相等。
- 「不恒为$0$的全纯函数只有有限个零点。」$\sin z$有无穷多个零点$k\pi$。定义域是区域时，保证有限的只是含在里面的有界闭区域里的零点（上面的第二个推论）。
