---
id: math.abstract-algebra.radical-extensions
title: |
  根式扩张
goal: |
  会把根式求解写成一串根式扩张，用它看懂三次方程的求根公式，并证明根式可解的多项式的伽罗瓦群可解。
prerequisites: [math.abstract-algebra.galois-correspondence, math.abstract-algebra.solvable-groups]
minutes: 101
summary: |
  特征为 0 时，方程的根全用根式写得出，它的伽罗瓦群就可解。
status: reviewed
---

## 这一节要回答的问题

1535 年 2 月，菲奥尔（Antonio Maria Fior）和塔尔塔利亚（Niccolò Tartaglia）公开比试，各给对方出三十道题。菲奥尔的第一题是：求一个数，加上它的立方根等于 6。

他的三十道全是同一种三次方程。他手里只有一条老师传下来的秘密公式。

后来三次、四次方程都有了公式，式子里只有四则运算和开方。五次以上的，此后两百多年谁也没有找到。

是人不够聪明，还是本来就没有？要答这一问，先得把「用根号写得出来」变成一件能证明、也能否定的事。它到底是什么意思？

## 讲解

这一节里的:term[域]{id="math.abstract-algebra.field"}（field），:term[特征]{id="math.abstract-algebra.characteristic"}（characteristic）都是 0。所以多项式的:term[分裂域]{id="math.abstract-algebra.splitting-field"}（splitting field）[都是伽罗瓦扩张](lesson:math.abstract-algebra.galois-extensions#thm-galois-equivalent)，不用操心可分。始终记${\omega=e^{2\pi i/3}}$，它满足${\omega^2+\omega+1=0}$，${\omega^3=1}$。底下的域不在$\C$里时，$\omega$就指满足前一个等式的元素。

### 一次平方根，一次立方根

先动手解一个：${x^3=6x+9}$。

办法是把$x$拆成两个数的和，${x=u+v}$。展开，把同类的收在一起：

$$
(u+v)^3=3uv\,(u+v)+(u^3+v^3).
$$

和原方程一对，只要${3uv=6}$、${u^3+v^3=9}$，就成了。

所以$u^3$和$v^3$的和是 9，积是${2^3=8}$。它们是二次方程${t^2-9t+8=0}$的两个根，也就是 8 和 1。于是${u=2}$，${v=1}$，${x=3}$。验一下，${27=18+9}$。

另外两个根呢？8 的立方根不止 2，还有$2\omega$和$2\omega^2$。可是积要守住${uv=2}$。

所以$2\omega$只能配$\omega^2$。$2\omega^2$只能配$\omega$。另外两个根是

$$
2\omega+\omega^2,\qquad 2\omega^2+\omega.
$$

一个三次方程，先开一次平方，再开一次立方，就解完了。

换成一般的系数，照样走得通。${x^3+px+q=0}$配上展开式，要的是${3uv=-p}$、${u^3+v^3=-q}$。于是两个立方的和是$-q$，积是$-\frac{p^3}{27}$。它们是下面这个二次方程的两个根：

$$
t^2+qt-\frac{p^3}{27}=0.
$$

解它，两个根是${-\frac q2\pm s}$，$s$是$\frac{q^2}4+\frac{p^3}{27}$的平方根。开头的 8 和 1，就是${\frac92\pm\frac72}$。

::anchor{id="thm-cardano"}
**定理（:term[卡尔达诺公式]{id="math.abstract-algebra.cardano-formula"}，Cardano's formula）**　设:term[域]{id="math.abstract-algebra.field"}$F$的:term[特征]{id="math.abstract-algebra.characteristic"}是$0$，${p,q\in F}$。在$F$的一个够大的扩张里，有满足${\omega^2+\omega+1=0}$的$\omega$，满足${s^2=\frac{q^2}4+\frac{p^3}{27}}$的$s$，以及满足${u^3=-\frac q2+s}$、${v^3=-\frac q2-s}$、${3uv=-p}$的$u$、$v$。取定这样的一组，则${x^3+px+q=(x-u-v)(x-\omega u-\omega^2v)(x-\omega^2u-\omega v)}$。

:::proof
**证明**：[多项式的根总能添得进来](lesson:math.abstract-algebra.splitting-fields#thm-adjoin-root)，所以$\omega$、$s$、$u$都取得到。两个要开立方的数，积是

$$
\Bigl(-\frac q2+s\Bigr)\Bigl(-\frac q2-s\Bigr)=\frac{q^2}4-s^2=-\frac{p^3}{27}.
$$

${u\ne0}$时，取${v=-\frac p{3u}}$，${3uv=-p}$就对了。它的立方是$-\frac{p^3}{27}$除以$u^3$，由上式，正是${-\frac q2-s}$。

${u=0}$时，上式的左边是 0，所以${p=0}$。随便取一个$v$，使${v^3=-\frac q2-s}$，积都是 0，也对。

再把右边乘开。用${\omega+\omega^2=-1}$，后两个因式的积是

$$
x^2+(u+v)x+(u^2-uv+v^2).
$$

乘上${x-(u+v)}$，得到${x^3-3uv\,x-(u^3+v^3)}$。${3uv=-p}$，${u^3+v^3=-q}$，正是${x^3+px+q}$。
:::

读法：$s$是平方根，$u$、$v$是立方根。搭配好的一对，乘上$\omega$的幂转两次，就给出另外两个根。

平常把它写成一行：

$$
x=\sqrt[3]{-\frac q2+\sqrt{\frac{q^2}4+\frac{p^3}{27}}}+\sqrt[3]{-\frac q2-\sqrt{\frac{q^2}4+\frac{p^3}{27}}}.
$$

一行式子里看不见${3uv=-p}$这一条，用的时候要自己记着。随便搭配会得到什么，见第 7 题。

有$x^2$项的也不怕。${x^3+ax^2+bx+c}$里令${x=y-\frac a3}$，平方项就消掉了。

1545 年，卡尔达诺（Gerolamo Cardano）把公式登在《大术》里，写明了是从别人那里得来的。

### 一串域，一步开一次方

公式写出来是一长串根号。要证明一件事，长串的式子不好用。把它拆开，看每一步手里有哪些数。

从$F$起，先添$\omega$，再添$s$。最后添$u$。${p\ne0}$时$u$不是 0，由它算得出$v$，不用另添：

$$
F\subseteq F(\omega)\subseteq F(\omega,s)\subseteq F(\omega,s,u).
$$

新添的数，自己不一定在前一个:term[域]{id="math.abstract-algebra.field"}里，它的某次方却在。$\omega^3$是 1。$s^2$在$F$里。$u^3$在$F(\omega,s)$里。

添一次，就是开一次方。

::anchor{id="def-radical-extension"}
设$K/F$是:term[域扩张]{id="math.abstract-algebra.field-extension"}（field extension），:term[特征]{id="math.abstract-algebra.characteristic"}是$0$。若有一串域${F=K_0\subseteq K_1\subseteq\dots\subseteq K_r=K}$，每一步都是${K_{i+1}=K_i(a_i)}$，并且有正整数$n_i$使${a_i^{n_i}\in K_i}$，就说$K/F$是:term[根式扩张]{id="math.abstract-algebra.radical-extension"}（radical extension）。

::anchor{id="def-solvable-by-radicals"}
设域$F$的特征是$0$，${f\in F[x]}$，${\deg f\ge1}$。若有$F$的一个根式扩张$K$，使$f$在$K$上分裂成一次因式之积，就说$f$在$F$上:term[根式可解]{id="math.abstract-algebra.solvable-by-radicals"}（solvable by radicals）。

$K/F$的斜杠还是「扩张」，不是商。

读法：根式扩张，就是从$F$出发，一次开一个方，有限步走到的地方。根都落在这样的地方，就叫根式可解。

为什么这样定义：四则运算在一个域里随便做，走不出去。走出去的那一步只有开方。所以一个式子写得再长，只要记下它开过哪些方。

要证「写不出来」，就证哪一座这样的塔都装不下它的全部根。

为什么只要根落在$K$里，不要求$K$恰好是:term[分裂域]{id="math.abstract-algebra.splitting-field"}？因为公式常常要借道外面的数。看${x^3-3x+1}$，它的分裂域是[$\Q(2\cos40^\circ)$，在$\Q$上是 3 次的](lesson:math.abstract-algebra.splitting-fields)，全是实数。

它自己就不是$\Q$的根式扩张。假如是，3 是素数，那一串里真正变大的只有一步，也就是添了某个$a$，$a^n$是有理数。$a$有 3 个不同的像，[都在这个域里](lesson:math.abstract-algebra.galois-extensions#thm-images-minimal-polynomial)，$n$次方都是同一个有理数。

所以三个像的绝对值一样大。实数里这样的至多两个，$a$和$-a$，凑不够三个。

可是公式告诉我们，这个方程根式可解。只是塔要搭到外面去，先添上不是实数的$\omega$。

边界情况有三种。

- ${K=F}$也算，一次方也没有开。
- 根式扩张不一定是:term[伽罗瓦扩张]{id="math.abstract-algebra.galois-extension"}（Galois extension）。$\Q(\sqrt[3]2)/\Q$就不是。
- 定义没有规定开方取哪一个值，所以 1 的方根也随便添，$\omega$就是这样来的。这算不算占便宜，见第 8 题。

也有怎么开方都到不了的数。每一步都是:term[有限扩张]{id="math.abstract-algebra.finite-extension"}（finite extension），所以$\Q$的根式扩张里全是:term[代数数]{id="math.abstract-algebra.algebraic-number"}（algebraic number）。[$\pi$不是代数数](lesson:math.abstract-algebra.field-extensions#def-transcendental-number)，就一定不在里面。

### 平方根里装的是什么

塔里的$s$是解方程时冒出来的。它和三个根是什么关系？

把$s$换成$-s$试试。$u$和$v$的立方对调，两个数也跟着对调。三个根是

$$
\alpha=u+v,\qquad \beta=\omega u+\omega^2v,\qquad \gamma=\omega^2u+\omega v.
$$

$\alpha$不动，$\beta$和$\gamma$换了位置。所以$s$变号，就是对调两个根。能不能直接用三个根，写出一个对调两个根就变号的式子？

一个差${\beta-\gamma}$，对调$\beta$和$\gamma$就变号，对调别的根却不是。那就把三个差都乘上：

$$
\delta=(\alpha-\beta)(\beta-\gamma)(\gamma-\alpha).
$$

把三个根转一圈，三个因式换了次序，$\delta$不变。对调$\alpha$和$\beta$，得到${(\beta-\alpha)(\alpha-\gamma)(\gamma-\beta)=-\delta}$。对调另外两对，也是这样。

所以六种换法里，三种不动$\delta$，三种把它变号。平方以后，六种都看不出来了。

::anchor{id="def-cubic-discriminant"}
设$F$是:term[域]{id="math.abstract-algebra.field"}，${f\in F[x]}$是首一的三次多项式，在:term[分裂域]{id="math.abstract-algebra.splitting-field"}里的三个根是$\alpha$、$\beta$、$\gamma$（可以有相同的）。${\Delta=\bigl((\alpha-\beta)(\beta-\gamma)(\gamma-\alpha)\bigr)^2}$叫作三次多项式$f$的判别式（discriminant of a cubic polynomial）。

读法：根与根的差，全乘起来，再平方。根怎样编号都一样。

为什么这样定义：二次多项式${x^2+bx+c}$的判别式${b^2-4c}$，正好是两根之差的平方。三次的照着来。边界情况：${\Delta=0}$，当且仅当有重根。

用$\Delta$不必先求出根。

::anchor{id="thm-cubic-discriminant"}
**定理**　设域$F$的:term[特征]{id="math.abstract-algebra.characteristic"}是$0$，${p,q\in F}$。则${x^3+px+q}$的判别式是${\Delta=-4p^3-27q^2}$。若$s$满足${s^2=\frac{q^2}4+\frac{p^3}{27}}$，则${\Delta=-108s^2}$。

:::proof
**证明**：照:term[卡尔达诺公式]{id="math.abstract-algebra.cardano-formula"}取$u$、$v$。三个根就是前面写的$\alpha$、$\beta$、$\gamma$。两两相减，用${1+\omega=-\omega^2}$提出公因数：

$$
\begin{aligned}
\alpha-\beta&=(1-\omega)(u-\omega^2v),\\
\beta-\gamma&=(\omega-\omega^2)(u-v),\\
\gamma-\alpha&=(\omega^2-1)(u-\omega v).
\end{aligned}
$$

三个带$u$、$v$的因式，乘起来是${u^3-v^3=2s}$。前面三个数，头尾两个的积是${-(1-\omega)(1-\omega^2)=-3}$。所以

$$
\delta=-3(\omega-\omega^2)\cdot2s=-6(\omega-\omega^2)\,s.
$$

${(\omega-\omega^2)^2=\omega^2-2+\omega=-3}$，所以${\Delta=\delta^2=36\cdot(-3)\,s^2=-108s^2}$。把$s^2$代进去，就是${-27q^2-4p^3}$。
:::

读法：公式里的平方根，除了一个和方程无关的常数，就是$\delta$。

拿开头的${x^3-6x-9}$验一下。${s=\frac{8-1}2=\frac72}$，${-108s^2=-1323}$。另一边是${4\times216-27\times81=-1323}$，对上了。

${4p^3+27q^2=0}$是有重根的条件，这在[分裂域](lesson:math.abstract-algebra.splitting-fields)第 6 题见过。现在看得见它的来历。

于是开平方开掉了什么，可以说清楚了。$\delta$看得见对调。它要是已经在底下的域里，就谁也挪不动它，对调两个根的换法就做不到。

::anchor{id="thm-cubic-group"}
**定理**　设域$F$的特征是$0$，三次多项式${f\in F[x]}$首一，在$F$上:term[不可约]{id="math.abstract-algebra.irreducible-polynomial"}（irreducible），判别式是$\Delta$。若$\Delta$是$F$里某个元素的平方，则$f$在$F$上的:term[伽罗瓦群]{id="math.abstract-algebra.galois-group"}（Galois group）是$A_3$，有 3 个元素。否则是$S_3$，有 6 个元素。

:::proof
**证明**：设$E$是分裂域，${G=\Gal(E/F)}$。[三个根各不相同](lesson:math.abstract-algebra.splitting-fields#thm-irreducible-char-zero)，所以${\delta\ne0}$。给根编上号，[$G$就写成$S_3$的子群](lesson:math.abstract-algebra.galois-groups#thm-galois-permutation)。

${[F(\alpha):F]=3}$，它整除${[E:F]=|G|}$。$S_3$的:term[子群]{id="math.abstract-algebra.subgroup"}（subgroup）里，元素个数是 3 的倍数的只有$A_3$和$S_3$。

转圈的换法不动$\delta$，对调两个根的把它变号。所以${G=A_3}$，当且仅当每个${\sigma\in G}$都不动$\delta$。[谁也挪不动的只有$F$的元素](lesson:math.abstract-algebra.galois-extensions#thm-galois-equivalent)，所以这就是${\delta\in F}$。

${\Delta=\delta^2}$。$\delta$在$F$里，$\Delta$就是平方。反过来，设$\Delta$是$c^2$，${c\in F}$。则${\delta=\pm c}$，也在$F$里。
:::

读法：不用解方程。算一个数，看它是不是平方，就知道换法有三种还是六种。

「不可约」要先查。${x^3-x}$的判别式是${4=2^2}$，三个根却都是有理数，:term[群]{id="math.abstract-algebra.group"}（group）里只有$e$。

「在哪个域上」也要紧。${x^3-2}$的判别式是$-108$，在$\Q$里不是平方。所以群是$S_3$。底下换成$\Q(\omega)$，${-108=\bigl(6(\omega-\omega^2)\bigr)^2}$成了平方。

3 次的根不在 2 次的$\Q(\omega)$里，所以${x^3-2}$在那里仍不可约，群只剩$A_3$。

所以底下先有了$\omega$，后面的两步各管一层。添$s$，就是添$\delta$，对调做不到了。$S_3$变成$A_3$。再添$u$，三个根全有了，$A_3$变成$\{e\}$。

判别式的正负也有用。三个根都是实数，又各不相同，$\delta$就是不为 0 的实数，${\Delta>0}$。可是${\Delta=-108s^2}$，所以这时$s^2$是负数。

::anchor{id="def-casus-irreducibilis"}
设三次多项式$f$的系数是有理数，在$\Q$上不可约，三个根都是实数。这叫作三次方程的不可约情形（casus irreducibilis）。这时公式里的$s^2$是负数，$s$不是实数。

读法：根都是实数，公式却从复数里过。它比「多项式不可约」多一条，三个根还要都是实数。

边界情况：${x^3-2}$也不可约，可它只有一个实根，不算。${x^3-x}$的三个根都是实数，可它在$\Q$上拆得开，也不算。

例 2 就是一个。换个聪明的写法，能不能只用实数的根号？见第 6 题。

### 四次方程：先三次，再二次

费拉里（Lodovico Ferrari）解四次方程，要先解一个三次方程。那个三次方程从哪里来？

设${x^4+px^2+qx+r}$的系数在$F$里，四个根的和是 0。把四个根两两配成两对，有三种配法。每种配法里，两对的和互为相反数，平方以后是同一个数，记作$t$。

取一个不是 0 的$t$，开平方，得到一对根的和，记作$m$。另一对的和是$-m$，多项式就拆成${(x^2-mx+k)(x^2+mx+l)}$。比较系数：

$$
k+l=p+m^2,\qquad m(k-l)=q,\qquad kl=r.
$$

前两条给出$k$和$l$。剩下两个二次方程，四个根就都有了。三个$t$都是 0 时，四个根都是 0，不用解。

$t$自己从哪里来？${(k+l)^2-(k-l)^2=4kl}$。两边乘上$t$，也就是$m^2$，再把三条代进去。三个$t$都满足下面这个三次方程，系数都在$F$里：

$$
t^3+2pt^2+(p^2-4r)t-q^2=0.
$$

用:term[群]{id="math.abstract-algebra.group"}的话说，这是[可解群](lesson:math.abstract-algebra.solvable-groups)里拆$S_4$的那一串，${S_4\supset A_4\supset V\supset\{e\}}$。$V$的四种换法不动任何一种配法。所以三个$t$只看得见:term[商群]{id="math.abstract-algebra.quotient-group"}（quotient group）$S_4/V$，也就是$S_3$。三次方程走前两层，最后的$V$留给二次方程。

拿${g=x^4-4x+1}$来说，三次方程是${t^3-4t-16=0}$。[伽罗瓦基本定理](lesson:math.abstract-algebra.galois-correspondence)第 5 题直接用过一件事：$g$的四个根，24 种换法全做得到。现在补上理由。

:::proof
**证明**：$g$在$\Q$上的:term[伽罗瓦群]{id="math.abstract-algebra.galois-group"}记作$G$，写成$S_4$的:term[子群]{id="math.abstract-algebra.subgroup"}。[尺规作图问题](lesson:math.abstract-algebra.constructibility)第 6 题证过，$g$和${t^3-4t-16}$在$\Q$上都:term[不可约]{id="math.abstract-algebra.irreducible-polynomial"}。它们的根都在$g$的:term[分裂域]{id="math.abstract-algebra.splitting-field"}里，所以 4 和 3 都整除$|G|$。元素个数是 12 或 24。

假如是 12。$G$的:term[指数]{id="math.abstract-algebra.index"}（index）是 2，在$S_4$里正规，商群能交换。[所以$G$含有$S_4$的换位子群](lesson:math.abstract-algebra.solvable-groups#thm-derived-subgroup)，那是$A_4$，也有 12 个元素。于是${G=A_4}$。

$A_4/V$只有 3 个元素，三个$t$至多转圈，它们的判别式就是有理数的平方。可是${-4\times(-4)^3-27\times16^2=-6656}$，是负数，矛盾。所以${G=S_4}$。
:::

### 先添单位根

三次、四次都是一层一层来的。能不能对任何一座塔说：每开一次方，:term[群]{id="math.abstract-algebra.group"}就掉一层，每层都能交换？

直接说不行。$\Q(\sqrt[3]2)/\Q$开了一次立方，:term[自同构]{id="math.abstract-algebra.field-automorphism"}（automorphism）却只有$e$，从群里看不出开过立方。三次公式里先添$\omega$，原来有大用处。底下有了$\omega$，$\sqrt[3]2$就有三个去处：

$$
\sqrt[3]2,\qquad \omega\sqrt[3]2,\qquad \omega^2\sqrt[3]2.
$$

接连做两次，$\omega$的指数相加。谁先谁后，加出来都一样。所以这一步能交换。

一般地开$n$次方，要用的是${x^n-1}$的根。底下不在$\C$里时，它们也叫$n$次单位根（root of unity）。

只要一个$\zeta$，它的$n$次方是 1，比$n$小的正整数次方都不是 1。那么${1,\zeta,\dots,\zeta^{n-1}}$就两两不同，${x^n-1}$的根全在这里。这样的$\zeta$，在乘法里:term[阶]{id="math.abstract-algebra.element-order"}（order of an element）是$n$。

::anchor{id="thm-cyclotomic-abelian"}
**定理**　设:term[域]{id="math.abstract-algebra.field"}$F$的:term[特征]{id="math.abstract-algebra.characteristic"}是$0$，$n$是正整数。(1) 在${x^n-1}$在$F$上的:term[分裂域]{id="math.abstract-algebra.splitting-field"}里，有阶是$n$的$\zeta$。(2) 任取$F$的扩张里阶是$n$的$\zeta$，$F(\zeta)/F$是:term[伽罗瓦扩张]{id="math.abstract-algebra.galois-extension"}，它的:term[伽罗瓦群]{id="math.abstract-algebra.galois-group"}:term[同构]{id="math.abstract-algebra.isomorphism"}（isomorphism）于$\Z_n^\times$的一个:term[子群]{id="math.abstract-algebra.subgroup"}，是:term[阿贝尔群]{id="math.abstract-algebra.abelian-group"}（abelian group）。

:::proof
**证明**：(1) 特征是 0，正整数在$F$里都不是 0，除得过去，所以$F$含有$\Q$。从那个分裂域里取出${x^n-1}$的全部根，添到$\Q$上，得到它在$\Q$上的分裂域。

[分裂域不计同构只有一个](lesson:math.abstract-algebra.splitting-fields#thm-splitting-unique)，所以它和$\C$里的$\Q(e^{2\pi i/n})$同构。$e^{2\pi i/n}$的阶是$n$，它对应的元素阶也是$n$。

(2) ${x^n-1}$的根都是$\zeta$的幂，所以$F(\zeta)$是它的分裂域，是伽罗瓦扩张。设$\sigma$是伽罗瓦群的元素。$\sigma(\zeta)$的阶还是$n$，它是某个$\zeta^b$。

$b$和$n$:term[互素]{id="math.abstract-algebra.coprime"}（coprime）。不然，设公因数${d>1}$，$\zeta^b$的$\frac nd$次方就已经是 1。把$\sigma$送到$b$的:term[剩余类]{id="math.abstract-algebra.residue-class"}（residue class），再验乘法。设$\tau(\zeta)$是$\zeta^c$，则

$$
\sigma\tau(\zeta)=\sigma(\zeta)^c=\zeta^{bc}.
$$

所以这是到$\Z_n^\times$的同态。[$\zeta$去哪里，$\sigma$就定死了](lesson:math.abstract-algebra.galois-groups#thm-determined-by-generators)，所以它是单射，群同构于它的像。$\Z_n^\times$能交换，子群也能。
:::

读法：添单位根这一步，换法就是指数相乘，乘法能交换。

为什么说「一个子群」：底下的域大了，有的换法就做不到。取${\zeta=e^{2\pi i/8}}$，它满足${x^4+1=0}$。在$\Q$上，$\zeta$有四个去处，是它的 1、3、5、7 次方。

底下换成$\Q(i)$，${\zeta^2=i}$不许动。$\zeta^3$和$\zeta^7$的平方都是$-i$，不行了。只剩$\zeta$和$\zeta^5$。

单位根有了，再开方呢？还是看那个数能去哪里。证法和上一条是一个样子，只是指数相乘换成了相加。

::anchor{id="thm-kummer-abelian"}
**定理**　设域$F$的特征是$0$，$F$含有阶是$n$的$\zeta$。$a$在$F$的某个扩张里，${a^n\in F}$。则$F(a)/F$是伽罗瓦扩张，它的伽罗瓦群同构于$(\Z_n,+)$的一个子群，是阿贝尔群。

:::proof
**证明**：${a=0}$时${F(a)=F}$，不用证。

设${a\ne0}$。${x^n-a^n}$的系数在$F$里。它的根是${a,\zeta a,\dots,\zeta^{n-1}a}$，都在$F(a)$里。所以$F(a)$是分裂域，是伽罗瓦扩张。

设${\sigma(a)=\zeta^ka}$，${\tau(a)=\zeta^ma}$。$\zeta$在$F$里，谁也不动它，所以

$$
\sigma\tau(a)=\sigma(\zeta^ma)=\zeta^m\sigma(a)=\zeta^{m+k}a.
$$

把$\sigma$送到$k$的剩余类，就是到$(\Z_n,+)$的同态。$a$去哪里，$\sigma$就定死了，所以它是单射。
:::

读法：单位根已经有了，再开方，换法就是指数相加。

仍然要说「一个子群」。取${F=\Q(i)}$，${n=4}$，看$\sqrt2$。它的四次方是 4，在$F$里。

可是$\sqrt2$只能去$\pm\sqrt2$，对应的指数只有 0 和 2。开的次数说多了，群自己会缩回来。

「$F$含有$\zeta$」不能省，$\sqrt[3]2$就是反例。所以要先添单位根，再开方。

### 把塔补齐

还差一件事。先添单位根，每一步就都是:term[伽罗瓦扩张]{id="math.abstract-algebra.galois-extension"}。可是每一步都是，整座塔却不一定是。

例如${\Q\subset\Q(\sqrt2)\subset\Q(\sqrt{1+\sqrt2})}$，两步都是开平方，[合起来却不是伽罗瓦扩张](lesson:math.abstract-algebra.galois-extensions)，那一节例 1 查过，它缺$\pm\sqrt{1-\sqrt2}$两个根。

缺什么就补什么。补进来的$\sqrt{1-\sqrt2}$，平方是${1-\sqrt2}$，早就在$\Q(\sqrt2)$里。所以补的这一步也是开方：

$$
\Q\subset\Q(\sqrt2)\subset\Q(\sqrt{1+\sqrt2})\subset\Q(\sqrt{1+\sqrt2},\sqrt{1-\sqrt2}).
$$

这不是碰巧。$\sqrt2$变号，${1+\sqrt2}$就变成${1-\sqrt2}$。一个数的某次方在下面那层里，它的像的同次方，就在下面那层的像里。只要把下面那层的像先添齐，上面补的就总是开方。

::anchor{id="thm-radical-galois-closure"}
**定理**　设:term[域]{id="math.abstract-algebra.field"}$F$的:term[特征]{id="math.abstract-algebra.characteristic"}是$0$，$K/F$是:term[根式扩张]{id="math.abstract-algebra.radical-extension"}。则有$K$的扩张$L$，使$L/F$是伽罗瓦扩张，并且有正整数$n$和一串域${F\subseteq L_0\subseteq L_1\subseteq\dots\subseteq L_m=L}$，其中${L_0=F(\zeta)}$，$\zeta$的:term[阶]{id="math.abstract-algebra.element-order"}是$n$，每个${L_{j+1}=L_j(b_j)}$，${b_j^n\in L_j}$。

:::proof
**证明**：设$K$由一串域${F=K_0\subseteq\dots\subseteq K_r=K}$给出。第$i$步是${K_{i+1}=K_i(a_i)}$，${a_i^{n_i}\in K_i}$。

取$n$为各个$n_i$的积，一步也没有时取 1。于是每个$a_i^n$也在$K_i$里。

**先造$L$。** $K/F$是:term[有限扩张]{id="math.abstract-algebra.finite-extension"}，每个$a_i$在$F$上有:term[极小多项式]{id="math.abstract-algebra.minimal-polynomial"}（minimal polynomial）。把它们全乘起来，再乘上${x^n-1}$，得到$f$。往$K$上添齐$f$的根，得到的域记作$L$。

$K$是往$F$上添各个$a_i$得到的。它们又都是$f$的根。所以$L$就是$f$在$F$上的:term[分裂域]{id="math.abstract-algebra.splitting-field"}。$L/F$是伽罗瓦扩张，群记作$G$。

**再搭塔。** $L$里有阶是$n$的$\zeta$。先添它，得到$L_0$。

然后按下标从小到大，把每个$a_i$的全部像$\sigma(a_i)$一个一个添进去。$\sigma$取遍$G$，$G$有限，所以有限步添完。

看添$\sigma(a_i)$的那一步。$K_i$由$F$和下标更小的那几个数生成。所以$\sigma(K_i)$由$F$和它们的像生成。那些像都已经添过了，$\sigma(K_i)$也就含在手里的域里。

再看它的$n$次方：

$$
\sigma(a_i)^n=\sigma(a_i^n)\in\sigma(K_i).
$$

所以这一步也是开$n$次方。

**添完就是$L$。** [$a_i$的极小多项式的根，恰好是它的全部像](lesson:math.abstract-algebra.galois-extensions#thm-images-minimal-polynomial)，${x^n-1}$的根都是$\zeta$的幂。$f$的根一个不缺，得到的就是$L$。
:::

读法：一座歪的塔，把每层的像都补上，就成了一座端正的塔。补的时候用的还是开方。

### 开一次方，群掉一层

工具齐了。塔是:term[域]{id="math.abstract-algebra.field"}的一串，照:term[伽罗瓦对应]{id="math.abstract-algebra.galois-correspondence"}（Galois correspondence）翻译过去，就是:term[子群]{id="math.abstract-algebra.subgroup"}的一串。

先拿$\sqrt[3]2$走一遍。先添$\omega$，再开立方，最上面已经是${x^3-2}$的:term[分裂域]{id="math.abstract-algebra.splitting-field"}，不用再补：

$$
\Q\subset\Q(\omega)\subset\Q(\omega,\sqrt[3]2).
$$

不动最下面$\Q$的换法有 6 种，是整个$S_3$。不动$\Q(\omega)$的有 3 种，是$A_3$。不动最上面那个域的，只有$e$。

添$\omega$，6 种减到 3 种，掉下的一层是$S_3/A_3$，2 个元素。开立方，3 种减到 1 种，掉下的一层是$A_3$，3 个元素。两层都能交换，$S_3$就拆完了。

要是一上来就开立方，不动$\Q(\sqrt[3]2)$的子群有 2 个元素，在$S_3$里不正规，说不上掉下哪一层。所以次序不能反。

别的塔，补齐以后也这样一层一层走。

::anchor{id="thm-solvable-necessary"}
**定理**　设域$F$的:term[特征]{id="math.abstract-algebra.characteristic"}是$0$，${f\in F[x]}$，${\deg f\ge1}$。若$f$在$F$上:term[根式可解]{id="math.abstract-algebra.solvable-by-radicals"}，则$f$在$F$上的:term[伽罗瓦群]{id="math.abstract-algebra.galois-group"}是:term[可解群]{id="math.abstract-algebra.solvable-group"}（solvable group）。

:::proof
**证明**：$f$在某个:term[根式扩张]{id="math.abstract-algebra.radical-extension"}$K$上分裂。照[补齐的定理](lesson:math.abstract-algebra.radical-extensions#thm-radical-galois-closure)，把$K$放大成$L$，$L/F$是:term[伽罗瓦扩张]{id="math.abstract-algebra.galois-extension"}。取那里的一串域

$$
F=M_0\subseteq M_1\subseteq\dots\subseteq M_k=L.
$$

第一步$M_1$是$F(\zeta)$，后面每步开一次$n$次方。记${G=\Gal(L/F)}$，${H_j=\Gal(L/M_j)}$。于是${H_0=G}$，${H_k=\{e\}}$，后一个总在前一个里面。

**每一层都能交换。** 第一步[添单位根](lesson:math.abstract-algebra.radical-extensions#thm-cyclotomic-abelian)，是伽罗瓦扩张，:term[群]{id="math.abstract-algebra.group"}是:term[阿贝尔群]{id="math.abstract-algebra.abelian-group"}。后面每一步，$\zeta$已经在$M_j$里，[再开方](lesson:math.abstract-algebra.radical-extensions#thm-kummer-abelian)，也是伽罗瓦扩张，群也是阿贝尔群。

**翻译成群。** $L/F$是伽罗瓦扩张，[底下抬高，仍是伽罗瓦扩张](lesson:math.abstract-algebra.galois-extensions#thm-galois-intermediate)。所以$L/M_j$是伽罗瓦扩张，群是$H_j$。$M_{j+1}$是它的中间域，对应$H_{j+1}$。

$M_{j+1}/M_j$又是伽罗瓦扩张，所以由[正规子群的定理](lesson:math.abstract-algebra.galois-correspondence#thm-normal-intermediate)，$H_{j+1}$在$H_j$里正规，并且

$$
H_j/H_{j+1}\cong\Gal(M_{j+1}/M_j).
$$

右边是阿贝尔群。所以从$\{e\}$到$G$的这一串，合乎可解群的定义，$G$可解。

**回到$f$。** $f$的根全在$L$里。把它们添到$F$上，得到$f$的分裂域$E$。它在$L$里面，$E/F$也是伽罗瓦扩张。

再用一次同一条定理，$\Gal(E/F)$:term[同构]{id="math.abstract-algebra.isomorphism"}于$G$的一个:term[商群]{id="math.abstract-algebra.quotient-group"}。[可解群的商群可解](lesson:math.abstract-algebra.solvable-groups#thm-solvable-sub-quotient)，所以$\Gal(E/F)$可解。
:::

读法：补齐的塔，每添一次，群至多掉一层，掉下的那层能交换。开到头，群就拆完了。拆不成这样的群，就没有这样的式子。

开头那个问题，现在能证明，也能否定了。根号有无穷多种写法，试不完。群只有有限个元素，查得完。

证明里绕的弯各有用处。先添单位根，是为了让每次开方都看得见换法。补齐，是为了让整座塔配得上一个群。最后取商群，是因为塔往往比$f$的分裂域大，多出来的要丢掉。

拿刚才补齐的塔数一数。${\Q\subset\Q(\sqrt2)\subset\Q(\sqrt{1+\sqrt2})\subset L}$，每步都开平方，取${n=2}$就够，不必照证明取积 4。单位根$-1$本来就有。

$\sqrt{1+\sqrt2}$在$\Q$上的四个像里有两个不是实数，$L$的最后一步是 2 次的。三步各 2 次，群的元素个数依次是 8、4、2、1，每层的商群都是 2 个元素。

「特征是 0」用在哪里？用在分裂域都是伽罗瓦扩张，也用在阶是$n$的单位根总找得到。别的特征要另说，这里不讲。

反过来也对。

::anchor{id="thm-galois-criterion"}
**定理（伽罗瓦）**　设域$F$的特征是$0$，${f\in F[x]}$，${\deg f\ge1}$。则$f$在$F$上根式可解，当且仅当$f$在$F$上的伽罗瓦群可解。

「仅当」就是[根式可解推出群可解](lesson:math.abstract-algebra.radical-extensions#thm-solvable-necessary)。「当」这一半是定理，这里不证。关键的一步放在第 5 题：底下有了$\omega$，群有 3 个元素，那个扩张就是开一次立方得到的。

读法：能不能用根号解，只看群。

例如不超过四次的多项式，不同的根至多四个，群写得成$S_4$的子群。[$S_4$可解，可解群的子群都可解](lesson:math.abstract-algebra.solvable-groups#thm-solvable-sub-quotient)。所以它们总是根式可解，和已经找到的公式对得上。

到了五次，[$S_5$不可解](lesson:math.abstract-algebra.solvable-groups#thm-sn-not-solvable)。真有哪个五次方程的群是$S_5$吗？见[五次方程没有求根公式](lesson:math.abstract-algebra.quintic)。

## 几何图像

![三列并排，从上到下四行，行与行之间用箭头相连。左列是域：Q，Q(ω)，Q(ω, s)，Q(ω, s, u)。中列是不动这个域的换法组成的群，依次有 12 个、6 个、3 个、1 个元素，第二行旁标着 S₃，第三行旁标着 A₃，第四行旁标着只剩 e。右列写着每一步添了什么：第一步添 ω，ω 的立方是 1；第二步开平方，s 的平方等于负 7；第三步开立方，u 的立方等于负 1 加 s。中列相邻两行之间标着商群有 2 个、2 个、3 个元素](tower.svg)

这是${x^3-6x+2=0}$的塔。${p=-6}$，${q=2}$，所以${s^2=1-8=-7}$，公式写出来是

$$
x=\sqrt[3]{-1+\sqrt{-7}}+\sqrt[3]{-1-\sqrt{-7}}.
$$

左列越往下:term[域]{id="math.abstract-algebra.field"}越大，中列越往下:term[群]{id="math.abstract-algebra.group"}越小。横着看，同一行的域和群互相对应。两行之间，左边开一次方，中间就掉一层，标着的是那一层的:term[商群]{id="math.abstract-algebra.quotient-group"}有几个元素。

三层的商群都能交换，所以最上面 12 个元素的群可解。添$v$不用另算一步，${v=\frac2u}$已经在最下面的域里了。

## 例题

### 例 1　菲奥尔的第一题

求一个数，加上它的立方根等于 6。

**为什么想到这么做**：设立方根是$y$，这个数就是$y^3$。方程成了${y^3+y-6=0}$，没有平方项，正好用公式。

**推导**：${p=1}$，${q=-6}$。先算平方根里的数：

$$
s^2=\frac{q^2}4+\frac{p^3}{27}=9+\frac1{27}.
$$

它是正数，$s$取正的平方根，是实数。${-\frac q2=3}$，所以

$$
y=\sqrt[3]{3+\sqrt{9+\tfrac1{27}}}+\sqrt[3]{3-\sqrt{9+\tfrac1{27}}}.
$$

两个立方根都取实数的那一个。它们的积是实数，立方是$-\frac1{27}$，所以积是$-\frac13$，正好等于$-\frac p3$，搭配对了。

按计算器，第一个约是 1.8177，第二个约是$-0.1834$，加起来${y\approx1.634}$。所求的数是${y^3=6-y\approx4.366}$。

另外两个根是不是实数？${\Delta=-108s^2<0}$，而三个实根的判别式不会是负数。所以实数的答案只有这一个。

**这意味着什么**：手里有公式，三十道题就是同一件事做三十遍。塔尔塔利亚赶在限期前几天自己找到了公式，据他说，两小时就把三十道全做完了。塔尔塔利亚出的题各式各样，菲奥尔只会这一种，没做出几道。

### 例 2　三个实根，公式却绕进复数

用公式解${x^3-3x+1=0}$，和[分裂域](lesson:math.abstract-algebra.splitting-fields)例 1 求出的三个根对一对。

**为什么想到这么做**：那里用三倍角公式，得到三个实根$2\cos40^\circ$、$2\cos80^\circ$、$2\cos160^\circ$。[判别式](lesson:math.abstract-algebra.radical-extensions#thm-cubic-discriminant)是${108-27=81}$，大于 0，这是不可约情形。公式一定要经过复数，看它怎样绕回来。

**推导**：${p=-3}$，${q=1}$。于是

$$
s^2=\frac14-1=-\frac34,\qquad s=\frac{\sqrt3}2i.
$$

$$
u^3=-\frac12+\frac{\sqrt3}2i=\omega,\qquad v^3=-\frac12-\frac{\sqrt3}2i=\omega^2.
$$

要给$\omega$开立方。$\omega$的模是 1，辐角是$120^\circ$。取${u=e^{2\pi i/9}}$，辐角是$40^\circ$。

${3uv=-p=3}$，所以${uv=1}$。于是${v=e^{-2\pi i/9}}$，正是$u$的共轭复数（complex conjugate）。两个加起来，虚部抵消：

$$
u+v=2\cos40^\circ.
$$

再转两次。$\omega u$的辐角是$160^\circ$，$\omega^2v$是它的共轭复数。加起来是$2\cos160^\circ$。

$\omega^2u$的辐角是$280^\circ$，$\omega v$是它的共轭复数。加起来是${2\cos280^\circ=2\cos80^\circ}$。三个根都对上了。

![复平面上的单位圆和三对箭头。每对箭头从圆心出发，指到圆上关于实轴对称的两点，辐角依次是正负 40 度、正负 160 度、正负 80 度。每对的两个箭头用虚线补成菱形，菱形的另一个顶点落在实轴上，分别标着约 1.53、约负 1.88、约 0.35](conjugates.svg)

图上每对箭头是一次搭配，一个是$u$转过来的，一个是$v$转过来的。它们一上一下，离实轴一样远，加起来就落在实轴上。

判别式${81=9^2}$是有理数的平方，所以:term[伽罗瓦群]{id="math.abstract-algebra.galois-group"}是$A_3$，只有 3 个元素。知道一个根，另外两个就跟着有。这和那一节算出的${\alpha\mapsto\alpha^2-2}$是一件事。

**这意味着什么**：三个根都在实轴上，$u$和$v$一个也不在。公式给出的不是假的答案，是绕了路的答案。

公式里冒出负数的平方根，卡尔达诺早就碰到了。1539 年他写信去问塔尔塔利亚，${x^3=9x+10}$该怎么办，对方只说他没有用对方法。

## 常见误区

- 「:term[根式扩张]{id="math.abstract-algebra.radical-extension"}都是:term[伽罗瓦扩张]{id="math.abstract-algebra.galois-extension"}。」$\Q(\sqrt[3]2)/\Q$只开了一次方，就不是。能做到的是[放大成一个](lesson:math.abstract-algebra.radical-extensions#thm-radical-galois-closure)，放大以后仍是一次次开方。
- 「三个根都是实数，公式里就该都是实数。」正好相反。三个不同的实根，${\Delta>0}$，$s^2$就是负数，公式里的平方根一定不是实数。
- 「:term[根式可解]{id="math.abstract-algebra.solvable-by-radicals"}的多项式，它的:term[分裂域]{id="math.abstract-algebra.splitting-field"}就是根式扩张。」$\Q(2\cos40^\circ)$就不是$\Q$的根式扩张。根要落在某个根式扩张里面，那个扩张可以大得多。
- 「:term[伽罗瓦群]{id="math.abstract-algebra.galois-group"}可解，根的式子就好写。」定理只说有，不说短。[伽罗瓦基本定理](lesson:math.abstract-algebra.galois-correspondence)第 8 题里，正 65537 边形的:term[群]{id="math.abstract-algebra.group"}能交换，写作法的人照样花了约十年。
