---
id: math.abstract-algebra.divisibility
title: |
  整除与最大公因数
goal: |
  会用辗转相除法求最大公因数，并用贝祖定理把它写成两个数的整系数组合。
prerequisites: [math.logic-sets.induction]
minutes: 30
summary: |
  $a$、$b$不全为$0$时，$\gcd(a,b)$可辗转相除求出，是$ax+by$（$x,y\in\Z$）里最小的正数。
status: reviewed
---

## 这一节要回答的问题

手边只有一只 5 升的桶和一只 3 升的桶，桶上没有刻度，水随便用。能不能量出正好 4 升水？能，例 2 会给出倒法。

换成 6 升和 9 升的两只桶，却怎样倒都量不出 4 升。桶更大了，为什么反而不行？

## 讲解

### 整除

::anchor{id="def-divides"}
设$a$、$b$是整数。有整数$k$使$b=ak$时，说$a$整除$b$，记作$a\mid b$，否则记作$a\nmid b$。这时$a$叫作$b$的因数（divisor），$b$叫作$a$的倍数（multiple）。

为什么用乘法定义：不必做除法，$a=0$时也说得通。边界情况：每个整数都整除$0$，$0$却只整除$0$。

::anchor{id="def-integer-combination"}
设$a,b$是整数。形如$ax+by$的数叫作$a,b$的整系数组合（integer combination），这里$x,y$是整数。

为什么起名：这一节要问的，正是这样的数能取到哪些值。边界情况：$x=1$、$y=0$时就是$a$本身。两个数都是$d$的倍数时，它们的整系数组合也是：$dk\cdot x+dl\cdot y=d(kx+ly)$。

中学学过带余除法（division with remainder）：设$b$是正整数，则每个整数$a$都写得成$a=qb+r$。这里$q,r$是整数，$0\le r<b$，$r$叫作余数。写法只有一种，这是余数的唯一性（uniqueness of remainder），见[直接证明与逆否证明](lesson:math.logic-sets.direct-proof#thm-remainder-unique)。

### 辗转相除法

约公元前 300 年，欧几里得（Euclid）的《几何原本》第七卷讲了怎样找两个数共同的量尺。用几何的话说：长$1071$、宽$462$的长方形，要用同样大的正方形铺满，边长最大是多少？

先切掉两个边长$462$的正方形，再切三个边长$147$的，最后七个边长$21$的正好切完。即

$$
\begin{aligned}
1071&=2\times462+147,\\
462&=3\times147+21,\\
147&=7\times21.
\end{aligned}
$$

边长$21$的正方形铺得满，也没有更大的。

::anchor{id="def-gcd"}
设整数$a$、$b$不全为$0$。同时整除$a$、$b$的整数，叫作它们的公因数（common divisor）。公因数里最大的一个，叫作:term[最大公因数]{id="math.abstract-algebra.gcd"}（greatest common divisor，gcd），记作$\gcd(a,b)$，也叫最大公约数。

为什么要不全为$0$：每个整数都整除$0$，两个$0$的公因数没有最大的。$1$总是公因数，$a\ne0$时公因数又都不超过$|a|$，所以最大的一个一定有。边界情况：$a\ne0$时$\gcd(a,0)=|a|$。

::anchor{id="thm-gcd-step"}
**引理**　设整数$a$、$b$、$q$、$r$满足$a=qb+r$。则$a$、$b$的公因数和$b$、$r$的公因数完全相同。$b$、$r$不全为$0$时，$\gcd(a,b)=\gcd(b,r)$。

读法：把$a$换成$a-qb$，公因数一个也不变。

:::proof
**证明**：$a,b$的公因数都整除$a-qb=r$。反过来，$b,r$的公因数都整除$qb+r=a$。两组公因数相同。后一对不全为$0$时，前一对也不全为$0$，最大的公因数也相同。
:::

::anchor{id="thm-euclidean-algorithm"}
**定理（:term[辗转相除法]{id="math.abstract-algebra.euclidean-algorithm"}，Euclidean algorithm）**　设$a$是整数，$b$是正整数。把一对数$(a,b)$换成$(b,r)$，$r$是$a$除以$b$的余数；只要新的一对里第二个数不是$0$，就照样再换。则有限步后一定换成$(d,0)$，并且$d=\gcd(a,b)$。

读法：第二个数越换越小，公因数始终不变。这个办法也叫欧几里得算法。上面的长方形就是这样换的：

$$
(1071,462)\to(462,147)\to(147,21)\to(21,0).
$$

所以$\gcd(1071,462)=21$。

:::proof
**证明**：对$b$用强归纳法（strong induction，见[数学归纳法](lesson:math.logic-sets.induction#thm-strong-induction)）。要证的是：对每个整数$a$，从$(a,b)$起总会停在$(\gcd(a,b),0)$。

设第二个数是比$b$小的正整数时都对。余数$r=0$时，一步停在$(b,0)$。这时$b\mid a$，$\gcd(a,b)=b$。$b=1$时只有这一种，这就是奠基（base case）。

$r>0$时$1\le r<b$。由归纳假设（induction hypothesis），从$(b,r)$起会停在$(\gcd(b,r),0)$。由引理，$\gcd(b,r)=\gcd(a,b)$。
:::

### 贝祖定理

形如$1071x+462y$的数，$x,y$取整数，都是$21$的倍数。反过来，$21$本身能写成这个样子吗？能，见例 1。

::anchor{id="thm-bezout"}
**定理（:term[贝祖定理]{id="math.abstract-algebra.bezout-theorem"}，Bézout's identity）**　设整数$a$、$b$不全为$0$。则有整数$x$、$y$使$ax+by=\gcd(a,b)$，并且$a$、$b$的每个公因数都整除$\gcd(a,b)$。

读法：:term[最大公因数]{id="math.abstract-algebra.gcd"}能由$a$、$b$加减凑出来，它还是每个公因数的倍数。

:::proof
**证明**：记$S$为形如$ax+by$的正整数组成的集合，$x,y$取遍整数。$a^2+b^2$在$S$里，所以$S$非空。由良序原理（well-ordering principle，见[数学归纳法](lesson:math.logic-sets.induction#def-well-ordering)），$S$里有最小的数，记作$d=ax_0+by_0$。

先证$d\mid a$。用带余除法写$a=qd+r$，$0\le r<d$，则

$$
r=a-q(ax_0+by_0)=a(1-qx_0)+b(-qy_0).
$$

$r>0$时它在$S$里，却比$d$小，不可能。所以$r=0$，$d\mid a$。同理$d\mid b$。

再设$c$是一个公因数，则$c$整除$ax_0+by_0=d$。$d$是$|c|$的正整数倍，所以$|c|\le d$。于是$d=\gcd(a,b)$，并且每个公因数都整除它。
:::

反过来，$ax+by$都是$\gcd(a,b)$的倍数。所以整系数组合取到的，正好是$\gcd(a,b)$的全部倍数。

定理以法国数学家贝祖（Étienne Bézout）命名。

### 互素

$\frac{1071}{462}$约去$21$得$\frac{51}{22}$。$51$和$22$的公因数只剩$\pm1$，约不下去了。

::anchor{id="def-coprime"}
设整数$a$、$b$不全为$0$。$\gcd(a,b)=1$时，说$a$与$b$:term[互素]{id="math.abstract-algebra.coprime"}（coprime）。由:term[贝祖定理]{id="math.abstract-algebra.bezout-theorem"}，这等价于有整数$x$、$y$使$ax+by=1$。反过来的一半：这时公因数都整除$1$，:term[最大公因数]{id="math.abstract-algebra.gcd"}只能是$1$。

为什么起这个名字：两个数除了$\pm1$没有共同的因数。分数化到最简，就是让分子、分母互素。边界情况：相邻的整数$n$、$n+1$互素，因为公因数整除它们的差$1$。

$6\mid4\times9$，可$6\nmid4$，$6\nmid9$。要由$a\mid bc$推出$a\mid c$，得加一个条件。

::anchor{id="thm-euclid-lemma"}
**欧几里得引理**（Euclid's lemma）　设$a$、$b$、$c$是整数，$a\mid bc$，并且$a$与$b$互素。则$a\mid c$。特别地，素数$p$整除$bc$时，$p\mid b$或$p\mid c$。

读法：素数整除一个乘积，就一定整除其中一个因子。

:::proof
**证明**：由互素，有整数$x$、$y$使$ax+by=1$。两边乘$c$，得$c=acx+bcy$。右边两项都是$a$的倍数，所以$a\mid c$。

素数$p$的正因数只有$1$和$p$。$p\nmid b$时，$\gcd(p,b)=1$，由上面就得$p\mid c$。
:::

::anchor{id="def-lcm"}
设$a$、$b$是正整数。同时是$a$、$b$的倍数的正整数叫作公倍数（common multiple）。其中最小的叫作最小公倍数（least common multiple），记作$\operatorname{lcm}(a,b)$。它等于$\frac{ab}{\gcd(a,b)}$，证明见第 5 题。

为什么限定为正：$0$和负数也是倍数，算进来就没有最小的。边界情况：$a\mid b$时，$\operatorname{lcm}(a,b)=b$。

## 几何图像

![一个长方形，上边标着 1071，左边标着 462。左边切出两个边长 462 的大正方形，颜色最浅；右边剩下的竖条里，从上往下切出三个边长 147 的中正方形，颜色深一些；竖条最下面剩下的一条横条，切成七个边长 21 的小正方形，用强调色。图下三行依次写着 1071 = 2 × 462 + 147、462 = 3 × 147 + 21、147 = 7 × 21，每行前面有一个和对应正方形同色的小方块](euclid-rectangle.svg)

长方形按比例画，每一层正方形对应:term[辗转相除法]{id="math.abstract-algebra.euclidean-algorithm"}的一行。上一层切剩的窄条，就是下一层要铺的长方形。最小的正方形边长$21$，正好铺满它所在的窄条，所以一层层往回也都铺得满。

## 例题

### 例 1　拼出 21 毫米

木工有很多根$1071\,\mathrm{mm}$和$462\,\mathrm{mm}$的木条，没有尺子。怎样用它们比出$21\,\mathrm{mm}$？

**为什么想到这么做**：要找整数$x,y$使$1071x+462y=21$，:term[贝祖定理]{id="math.abstract-algebra.bezout-theorem"}说一定有。:term[辗转相除]{id="math.abstract-algebra.euclidean-algorithm"}的每一行，都把余数写成了上面两个数的组合，从下往上代回去就行。

**推导**：由辗转相除的前两行，

$$
147=1071-2\times462,\qquad 21=462-3\times147.
$$

把前一式代进后一式：

$$
21=462-3\times(1071-2\times462)=7\times462-3\times1071.
$$

也就是说，$7$根短木条首尾相接，比$3$根长木条接起来长出$21\,\mathrm{mm}$。

### 例 2　量水

只有 5 升和 3 升的两只桶，没有刻度，水随便用。

(1) 怎样量出正好 4 升？

(2) 换成 6 升和 9 升的桶，为什么量不出 4 升？

**为什么想到这么做**：(1) 两个容积的:term[最大公因数]{id="math.abstract-algebra.gcd"}是$1$，先凑出$4=5x+3y$，就知道各倒几次。(2) 每次只能装满、倒空，或在两桶之间倒到一只空、一只满为止。找一个每次操作都保持的性质。

**推导**：(1) $4=2\times5-2\times3$：大桶装满两次，倒给小桶的水装满小桶两次。

1. 装满大桶，倒满小桶，大桶剩 2 升。
2. 倒空小桶，把这 2 升倒进小桶。
3. 再装满大桶，倒满小桶，只倒出 1 升，大桶剩 4 升。

(2) 开始水量是$0$。设某一步前，两桶的水量都是$3$的倍数。装满、倒空后是$6$、$9$或$0$。两桶之间倒的，是一桶的水或另一桶空着的部分，也是$3$的倍数。

所以水量总是$3$的倍数，量不出$4$升。这里的$3$正是$\gcd(6,9)$：能量出的水量，都是两个容积的最大公因数的倍数。

## 常见误区

- 「求:term[最大公因数]{id="math.abstract-algebra.gcd"}，得先把两个数分解成素数。」不对：:term[辗转相除法]{id="math.abstract-algebra.euclidean-algorithm"}只做带余除法，不用分解。讲解里的$\gcd(1071,462)$就是这样求的。
- 「$ax+by=d$有整数解，$d$就是$\gcd(a,b)$。」不对：$2\times5-2\times3=4$，而$\gcd(5,3)=1$。有整数解只说明$d$是$\gcd(a,b)$的倍数。
- 「两个数:term[互素]{id="math.abstract-algebra.coprime"}，就是说它们都是素数。」不对：$8$和$9$都不是素数，却互素。两个素数也不一定互素，$\gcd(7,7)=7$。
