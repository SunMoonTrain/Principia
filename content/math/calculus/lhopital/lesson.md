---
id: math.calculus.lhopital
title: |
  洛必达法则
goal: |
  会用洛必达法则求$\frac{0}{0}$型、$\frac{\infty}{\infty}$型等不定式的极限。
prerequisites: [math.calculus.mean-value-theorem, math.calculus.chain-rule]
minutes: 26
summary: |
  $\frac00$型、$\frac\infty\infty$型的极限，可以换成分子、分母各自求导后的比的极限。
status: reviewed
---

## 这一节要回答的问题

$x$越来越大时，$\ln x$和$x^{0.01}$哪个更大？取${x=10^{100}}$，可观测宇宙里的原子也没有这么多。这时$\ln x$约是 230，$x^{0.01}$才是 10。对数会一直这样领先下去吗？

再看$\frac{x-\sin x}{x^3}$。${x=0.01}$时它约是$0.16667$，像是趋于$\frac16$。可让电脑照常用的双精度小数算${x=10^{-8}}$，得到的却是$0$。${x\to0}$时它的:term[极限]{id="math.calculus.limit"}（limit，lim）到底是多少？

把第一个问题写成$\frac{\ln x}{x^{0.01}}$，两个问题就成了一类。分子、分母要么同时趋于:term[无穷大]{id="math.calculus.infinity"}（infinity），要么同时趋于 0。有没有一个办法，两个都能算？

## 讲解

### 不定式

::anchor{id="def-indeterminate-form"}
$x\to a$时分子、分母都趋于$0$的分式叫作:term[$\frac00$型]{id="math.calculus.zero-over-zero"}（indeterminate form 0/0，见[极限的运算法则与夹逼定理](lesson:math.calculus.limit-laws#def-zero-over-zero)）。分子、分母都趋于:term[无穷大]{id="math.calculus.infinity"}的，叫作:term[$\frac\infty\infty$型]{id="math.calculus.infinity-over-infinity"}（indeterminate form ∞/∞）。这两类，连同后面的$0\cdot\infty$、$\infty-\infty$、$1^\infty$、$0^0$、$\infty^0$型，统称:term[不定式]{id="math.calculus.indeterminate-form"}（indeterminate form）。$x\to a^\pm$、$x\to\pm\infty$时也这样叫。

读法：不定式是一个提醒。只看各部分趋于什么，答案还没有定下来。

为什么这样定义：知道了各部分的:term[极限]{id="math.calculus.limit"}，还定不出整体的极限，要看分子、分母谁变得快。下面三个都是$\frac\infty\infty$型，${x\to+\infty}$时结果各不相同：

- ${\frac{x^2}x\to+\infty}$，分子快。
- ${\frac x{x^2}\to0}$，分母快。
- ${\frac{2x+1}x\to2}$，$x$很大时，分子大约是分母的两倍。

边界情况：分子趋于$0$、分母趋于无穷大的「$\frac0\infty$」不是不定式。分子已经很靠近$0$，又除以一个绝对值很大的数，比值一定趋于$0$。

### 柯西中值定理

要比较$f$和$g$在同一段上的增量，先想到的是:term[拉格朗日中值定理]{id="math.calculus.mean-value-theorem"}（mean value theorem，见[微分中值定理](lesson:math.calculus.mean-value-theorem#thm-mean-value)）。对它们各用一次：

$$
f(b)-f(a)=f'(\xi_1)(b-a),\qquad g(b)-g(a)=g'(\xi_2)(b-a).
$$

可$\xi_1$、$\xi_2$一般不是同一个点。两式相除，得不到$f'$、$g'$在同一点的比。下面的定理给出同一个$\xi$。

::anchor{id="thm-cauchy-mean-value"}
**定理（:term[柯西中值定理]{id="math.calculus.cauchy-mean-value-theorem"}，Cauchy's mean value theorem）**　设$f$、$g$在$[a,b]$上:term[连续]{id="math.calculus.continuous"}（continuous），在$(a,b)$内:term[可导]{id="math.calculus.differentiable"}（differentiable），并且$(a,b)$内处处$g'(x)\ne0$，那么至少有一点$\xi\in(a,b)$，使$\frac{f(b)-f(a)}{g(b)-g(a)}=\frac{f'(\xi)}{g'(\xi)}$。

读法：两个人同时出发、同时停下，都沿直线往前走。甲走的路程是乙的两倍，乙中途一刻也没有停。那么总有某一刻，甲的速度正好是乙的两倍。

道理：先说分母不为零。如果${g(b)=g(a)}$，由:term[罗尔定理]{id="math.calculus.rolle-theorem"}（Rolle's theorem），有一点使${g'=0}$，和条件矛盾。

再记${k=\frac{f(b)-f(a)}{g(b)-g(a)}}$，令${\varphi(x)=f(x)-kg(x)}$。照$k$的取法，

$$
\varphi(b)-\varphi(a)=\bigl(f(b)-f(a)\bigr)-k\bigl(g(b)-g(a)\bigr)=0 .
$$

由罗尔定理，有${\xi\in(a,b)}$使${\varphi'(\xi)=f'(\xi)-kg'(\xi)=0}$。两边除以$g'(\xi)$，就是结论。

取${g(x)=x}$，就回到拉格朗日中值定理。

边界情况：${g'\ne0}$不能少。在$[-1,1]$上看${f(x)=x^2}$和${g(x)=x^3}$，两个增量分别是 0 和 2，比是 0。

可${\xi\ne0}$时，${\frac{f'(\xi)}{g'(\xi)}=\frac2{3\xi}}$，它不等于 0。${\xi=0}$时分母是 0，这个比没有定义。毛病出在${g'(0)=0}$。

### 洛必达法则

::anchor{id="thm-lhopital"}
**定理（:term[洛必达法则]{id="math.calculus.lhopital-rule"}，L'Hôpital's rule）**　设$x\to a$时$\frac{f(x)}{g(x)}$是:term[$\frac00$型]{id="math.calculus.zero-over-zero"}或:term[$\frac\infty\infty$型]{id="math.calculus.infinity-over-infinity"}，$f$、$g$在$a$附近（$a$本身可以除外）:term[可导]{id="math.calculus.differentiable"}，并且$g'(x)\ne0$。如果$\lim_{x\to a}\frac{f'(x)}{g'(x)}=L$，$L$是一个数或$\infty$，那么$\lim_{x\to a}\frac{f(x)}{g(x)}=L$。把$x\to a$换成$x\to a^\pm$、$x\to\pm\infty$，结论也成立。

读法：比不出两个量谁快时，就改比它们的:term[导数]{id="math.calculus.derivative"}（derivative）。导数之比有了结果，原来的比就是同一个结果。

这条法则最早印在洛必达（Guillaume de l'Hôpital）1696 年出版的微积分课本里。发现它的是教过他的约翰·伯努利（Johann Bernoulli）。

为什么想得到：先看最简单的情形。设两个函数在$a$处都等于 0，都可导，并且${g'(a)\ne0}$。把分子、分母同除以$x-a$，

$$
\frac{f(x)}{g(x)}=\frac{f(x)-f(a)}{x-a}\Big/\frac{g(x)-g(a)}{x-a}\to\frac{f'(a)}{g'(a)}.
$$

在$a$附近，两条曲线都像各自的:term[切线]{id="math.calculus.tangent-line"}（tangent line）。趋于零的快慢，就看切线的斜率（见几何图像）。

一般情形的道理，只说${x\to a^+}$时的$\frac00$型。$f$、$g$在$a$处的值不影响:term[极限]{id="math.calculus.limit"}，就规定它们都是 0。于是$f$、$g$在$[a,x]$上:term[连续]{id="math.calculus.continuous"}。由:term[柯西中值定理]{id="math.calculus.cauchy-mean-value-theorem"}，在$a$和$x$之间有一点$\xi$，使

$$
\frac{f(x)}{g(x)}=\frac{f(x)-f(a)}{g(x)-g(a)}=\frac{f'(\xi)}{g'(\xi)}.
$$

${x\to a^+}$时，夹在中间的$\xi$也趋于$a$。所以式子的右边趋于$L$。${x\to a^-}$时同理。$\frac\infty\infty$型和${x\to\pm\infty}$的情形也是定理，这里不证。

求导以后还是:term[不定式]{id="math.calculus.indeterminate-form"}，就可以再用一次。每一步都要先查是不是不定式（例 1）。

边界情况：定理有一个前提，$\frac{f'}{g'}$要么有极限，要么是:term[无穷大]{id="math.calculus.infinity"}。如果$\frac{f'}{g'}$一直来回摆动，哪个数也不趋近，前提就不满足，法则用不上。原来的极限这时会怎样，见第 7 题。

### 化成分式

另外几种:term[不定式]{id="math.calculus.indeterminate-form"}，先化成:term[$\frac00$型]{id="math.calculus.zero-over-zero"}或:term[$\frac\infty\infty$型]{id="math.calculus.infinity-over-infinity"}。

**$0\cdot\infty$型**：把一个因子挪到分母上。${x\to0^+}$时，${x\ln x=\frac{\ln x}{1/x}}$是$\frac\infty\infty$型。分子、分母各自求导，得${\frac{1/x}{-1/x^2}=-x\to0}$，所以${x\ln x\to0}$。对数虽然冲向$-\infty$，却冲得太慢，被$x$压了下去。

**$\infty-\infty$型**：想办法写成一个分式。两个分式相减时，通分就行（第 3 题）。

**$1^\infty$、$0^0$、$\infty^0$型**：都是幂，底数和指数同时在变，把变化都挪到指数上去。

记这个幂是$u^v$（${u>0}$），写成${u^v=e^{v\ln u}}$。指数$v\ln u$是$0\cdot\infty$型，先求出它的:term[极限]{id="math.calculus.limit"}$c$。$c$是一个数时，由$e^x$的:term[连续性]{id="math.calculus.continuous"}，原式趋于$e^c$。

例如${x\to0^+}$时，${x^{2x}=e^{2x\ln x}}$是$0^0$型。刚才算过${x\ln x\to0}$，所以指数趋于$0$，${x^{2x}\to1}$。

## 几何图像

:::anim{component="function-plot"}
range: { x: [-0.4, 2], y: [-1, 2.5] }
functions:
  - expr: "ln(1 + 2x)"
    label: |
      $y=f(x)=\ln(1+2x)$
  - expr: "sin(x)"
    label: |
      $y=g(x)=\sin x$
  - expr: "ln(1 + 2h)/h * x"
    label: |
      过原点和$\bigl(h,f(h)\bigr)$的直线
  - expr: "sin(h)/h * x"
    label: |
      过原点和$\bigl(h,g(h)\bigr)$的直线
points:
  - { x: "h", y: "ln(1 + 2h)" }
  - { x: "h", y: "sin(h)" }
sliders:
  - name: h
    min: 0.05
    max: 1.8
    step: 0.05
    default: 1.2
    label: |
      $h$
:::

两条曲线都过原点，${f(0)=g(0)=0}$。绿色、紫色两条直线的斜率是$\frac{f(h)}h$和$\frac{g(h)}h$，相除正是$\frac{f(h)}{g(h)}$。

把$h$拖向$0$，两条直线变成两条曲线在原点的:term[切线]{id="math.calculus.tangent-line"}。斜率分别趋于${f'(0)=2}$和${g'(0)=1}$，所以${\frac{f(h)}{g(h)}\to2}$。

## 例题

### 例 1　连用三次

接开头的问题，求$\lim_{x\to0}\frac{x-\sin x}{x^3}$。

**为什么想到这么做**：分子、分母都趋于$0$，是:term[$\frac00$型]{id="math.calculus.zero-over-zero"}。求一次导还是$\frac00$型，就接着用，每次先查一遍。

**推导**：

$$
\lim_{x\to0}\frac{x-\sin x}{x^3}=\lim_{x\to0}\frac{1-\cos x}{3x^2}=\lim_{x\to0}\frac{\sin x}{6x}=\lim_{x\to0}\frac{\cos x}{6}=\frac16.
$$

前两步之后都还是$\frac00$型。最后一步分母是$6$，不再趋于$0$，直接代入。

所以:term[极限]{id="math.calculus.limit"}是$\frac16$，电脑给出的 0 是假的。$x$很小时，${x-\sin x\approx\frac{x^3}6}$，比$x$本身小得多。${x=10^{-8}}$时，这个差还不到$x$的$10^{-16}$。双精度小数大约只记得住 16 位有效数字，把$\sin x$和$x$当成了同一个数，相减就成了 0。

### 例 2　谁增长得快

${a>0}$。求$\lim_{x\to+\infty}\frac{\ln x}{x^a}$和$\lim_{x\to+\infty}\frac{x^{10}}{e^x}$。

**为什么想到这么做**：${x\to+\infty}$时，两个都是:term[$\frac\infty\infty$型]{id="math.calculus.infinity-over-infinity"}。第一个求一次导，$\ln x$就变成$\frac1x$。第二个每求一次导，分子的次数降一次，分母$e^x$不变。

**推导**：第一个，分子、分母各自求导，

$$
\frac{(\ln x)'}{(x^a)'}=\frac{1/x}{ax^{a-1}}=\frac1{ax^a}\to0 ,
$$

所以${\frac{\ln x}{x^a}\to0}$。

第二个连用十次:term[洛必达法则]{id="math.calculus.lhopital-rule"}。每次用之前都还是$\frac\infty\infty$型，最后得到${\frac{10!}{e^x}\to0}$，所以${\frac{x^{10}}{e^x}\to0}$。

把$10$换成任何正数$b$，结论都一样。取一个不小于$b$的正整数$n$。${x>1}$时，$\frac{x^b}{e^x}$是正数，不超过$\frac{x^n}{e^x}$。后者连用$n$次法则，趋于 0，所以前者也趋于 0。

这两个:term[极限]{id="math.calculus.limit"}排出了快慢：$\ln x$比$x$的任何正数次幂都增长得慢，这些幂又都比$e^x$增长得慢。取${a=0.01}$，就回答了开头的问题。对数不会一直领先，$x$超过大约$10^{281}$以后，$x^{0.01}$就一直在前面。

## 常见误区

- 「分式的:term[极限]{id="math.calculus.limit"}都可以用:term[洛必达法则]{id="math.calculus.lhopital-rule"}。」不是:term[不定式]{id="math.calculus.indeterminate-form"}时不能用。直接代入，${\lim_{x\to0}\frac{x^2+1}{x+1}=1}$。分子、分母各自求导，却得到${\frac{2x}1\to0}$。
- 「用一次之后，接着再用。」每一步都要先查。$\lim_{x\to0}\frac{e^x-1}{x^2+x}$用一次，得${\frac{e^x}{2x+1}\to1}$。这时已经不是不定式，再求导会得到错误的$\frac12$。
- 「洛必达法则是对商求导。」是分子、分母各自求导再相除，不是用:term[商法则]{id="math.calculus.quotient-rule"}（quotient rule）求$\Bigl(\frac fg\Bigr)'$。
