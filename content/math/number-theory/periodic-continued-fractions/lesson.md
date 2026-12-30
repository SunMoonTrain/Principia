---
id: math.number-theory.periodic-continued-fractions
title: |
  循环连分数与佩尔方程
goal: |
  会证明连分数循环当且仅当这个数是整系数二次方程的无理根，并用它求出佩尔方程的全部正整数解。
prerequisites: [math.number-theory.continued-fractions]
minutes: 91
summary: |
  二次无理数的连分数必循环；正整数$d$非平方数时$x^2-dy^2=1$必有正整数解。
status: reviewed
---

## 这一节要回答的问题

求正整数$x,y$，使${x^2-60y^2=1}$。试几下就有：$31$和$4$。把$60$换成$62$，也容易，是 63 和 8。

中间的$61$呢？从${y=1}$试到一亿，一个也没有。可是解是有的，最小的$y$是$226153980$。

三个挨着的数，怎么会差这么多？又凭什么知道一定有解，不会白白试下去？

## 讲解

### 只用整数，展开$\sqrt7$

$\sqrt7=2.6457513110\cdots$，小数看不出规律。把它写成:term[连分数]{id="math.number-theory.continued-fraction"}（continued fraction）试试。[连分数与最佳逼近](lesson:math.number-theory.continued-fractions)里的办法是取整数部分，把零头取倒数，再来一遍。这一次不算小数，让根号一直留着。

$\sqrt7$在 2 和 3 之间，所以整数部分是$2$，零头是$\sqrt7-2$。取倒数，分子分母同乘$\sqrt7+2$，得$\frac{\sqrt7+2}3$。它的整数部分是$1$，零头是$\frac{\sqrt7-1}3$。接着做：

$$
\begin{aligned}
\frac3{\sqrt7-1}&=\frac{\sqrt7+1}2=1+\frac{\sqrt7-1}2,\\
\frac2{\sqrt7-1}&=\frac{\sqrt7+1}3=1+\frac{\sqrt7-2}3,\\
\frac3{\sqrt7-2}&=\sqrt7+2=4+(\sqrt7-2).
\end{aligned}
$$

最后的零头，和第一步的零头一模一样。往后每一步都只看手里的零头，所以只能照样重来：

$$
\sqrt7=[2;1,1,1,4,1,1,1,4,1,1,1,4,\dots].
$$

手算四步，就知道了无穷多个:term[部分商]{id="math.number-theory.partial-quotient"}（partial quotient）。这个规律不是看出来的，是推出来的。

算的时候，分母依次是$3,2,3,1$，它们也跟着循环。这四个数后面大有用处。

### 会循环的是哪些数

::anchor{id="def-periodic-cf"}
设$[a_0;a_1,a_2,\dots]$是无限:term[连分数]{id="math.number-theory.continued-fraction"}。假如有${N\ge0}$和${n\ge1}$，使每个${k\ge N}$都有${a_{k+n}=a_k}$，就叫它:term[循环连分数]{id="math.number-theory.periodic-continued-fraction"}（periodic continued fraction），最小的这样的$n$叫作它的周期（period）。重复的一段上面画横线，写成$[a_0;\dots,a_{N-1},\overline{a_N,\dots,a_{N+n-1}}]$。$N$能取$0$时，说它从头循环（purely periodic）。

读法：${\sqrt7=[2;\overline{1,1,1,4}]}$，周期是$4$，开头的$2$不在循环里。${\sqrt7+2=[\overline{4;1,1,1}]}$是从头循环的。

为什么容许开头几项不循环：减整数、取倒数，只是把数搬了个地方，后面的零头一点没变。

从头循环时，周期$n$也从第$0$项起就管用。设从第$0$项起，每隔$P$项重复。对任何${k\ge0}$，把正整数$M$取得很大，就有

$$
a_{k+n}=a_{k+n+MP}=a_{k+MP}=a_k.
$$

边界情况：有规律不等于循环。${e=[2;1,2,1,1,4,1,1,6,\dots]}$很有规律，可里面的$2,4,6,\dots$越来越大，所以不循环。写得完的连分数不算在内。

设${x=[\overline{1;2}]}$。去掉前两项，剩下的还是$x$，所以

$$
x=1+\cfrac1{2+\cfrac1x}=\frac{3x+1}{2x+1},\qquad\text{即}\quad2x^2-2x-1=0.
$$

循环把一个无穷的式子，变成了一个二次方程。先给这种方程的根一个名字。

::anchor{id="def-quadratic-irrational"}
设$a,b,c$是整数，${a\ne0}$。方程${ax^2+bx+c=0}$的实根，假如是无理数，就叫作二次无理数（quadratic irrational）。这个方程的另一个根，叫作它的共轭根（conjugate）。$\alpha$的共轭根记作$\alpha'$。

读法：$\sqrt7$满足${x^2-7=0}$，共轭根是$-\sqrt7$。$\frac{\sqrt7+2}3$的共轭根是$\frac{2-\sqrt7}3$，只把根号前的正负号换掉。

为什么说「另一个根」不含糊：两根之和$-\frac ba$是有理数，所以$\alpha'$也是无理数，而且不等于$\alpha$。换一个整系数二次方程，只要也以$\alpha$为根，两个方程就只差一个倍数。不然把$x^2$项消去，$\alpha$就会满足一个有理系数的一次方程。

边界情况：${x^2-9=0}$的根是有理数，不算。

::anchor{id="thm-periodic-quadratic"}
**定理（欧拉，1737 年）**　循环连分数的值都是二次无理数。

读法：:term[部分商]{id="math.number-theory.partial-quotient"}一旦循环，这个数就是整系数二次方程的无理根。

:::proof
**证明**：[无限连分数的值是无理数](lesson:math.number-theory.continued-fractions#thm-infinite-cf)，所以只要找出方程。

先看从头循环的${\beta=[\overline{b_0;b_1,\dots,b_{n-1}}]}$。把这一段写两遍也行，所以可设${n\ge2}$。去掉前$n$项，剩下的仍是$\beta$，即${\beta=[b_0;b_1,\dots,b_{n-1},\beta]}$。

记$\frac pq$、$\frac{p'}{q'}$是$[b_0;b_1,\dots,b_{n-1}]$的末一个和倒数第二个:term[渐近分数]{id="math.number-theory.convergent"}（convergent）。由[递推式](lesson:math.number-theory.continued-fractions#thm-convergent-recursion)，

$$
\beta=\frac{p\beta+p'}{q\beta+q'},\qquad\text{即}\quad q\beta^2+(q'-p)\beta-p'=0.
$$

${q\ge1}$，这是整系数二次方程。

再看一般的${\alpha=[a_0;\dots,a_{N-1},\beta]}$，${N\ge1}$。这里$\beta$从头循环，所以满足某个${A\beta^2+B\beta+C=0}$。同样有${\alpha=\frac{p\beta+p'}{q\beta+q'}}$，$\frac pq,\frac{p'}{q'}$换成${[a_0;\dots,a_{N-1}]}$的末两个。${N=1}$时，$\frac{p'}{q'}$就是规定的$\frac10$。

解出${\beta=\frac{p'-q'\alpha}{q\alpha-p}}$，代进去，去分母：

$$
A(p'-q'\alpha)^2+B(p'-q'\alpha)(q\alpha-p)+C(q\alpha-p)^2=0.
$$

系数都是整数。还要查$\alpha^2$的系数${Aq'^2-Bqq'+Cq^2}$不是$0$。

假如它是零，两边除以$q^2$，可见$-\frac{q'}q$是${Ax^2+Bx+C=0}$的根。这是个有理数。可这个方程有无理根$\beta$，另一个根也是无理数，矛盾。
:::

### 反过来，二次无理数都循环

这一半难得多。随手写一个${3x^2-5x-4=0}$，凭什么它的正根展开到最后总会重来？

照$\sqrt7$的经验，只要零头重复一次，就循环了。零头取倒数，就是:term[完全商]{id="math.number-theory.complete-quotient"}（complete quotient），[前面起过名](lesson:math.number-theory.continued-fractions#def-complete-quotient)：$\alpha_k$是$\alpha$去掉前$k$项剩下的部分。

先盯着方程看，不管根。正根约是$2.26$，取整数部分，令${x=2+\frac1y}$。代进去，去分母，得${2y^2-7y-3=0}$。

它的正根约是$3.89$，再令${y=3+\frac1z}$，得${6z^2-5z-2=0}$。每一步的方程，都由上一步的系数加减乘出来。这样做下去，头一个系数总取成正的，三个系数依次是

$$
\begin{aligned}
&(3,-5,-4),\ (2,-7,-3),\ (6,-5,-2),\ (1,-7,-6),\ (6,-7,-1),\\
&(2,-5,-6),\ (3,-7,-2),\ (4,-5,-3),\ (4,-3,-4),\ (3,-5,-4),\ \dots
\end{aligned}
$$

第九步回到了出发的方程，往后当然重来。更奇怪的是，乘了这么多次，系数没有变大，一直是一位数。

再算算${b^2-4ac}$：每一个方程都是$73$。看来有什么东西在管着系数，不让它们跑远。系数跑不远，方程就只有有限多种，早晚要重复。证明就照这个想法走。

::anchor{id="thm-lagrange-periodic"}
**定理（拉格朗日，1770 年）**　二次无理数的:term[连分数]{id="math.number-theory.continued-fraction"}都是:term[循环连分数]{id="math.number-theory.periodic-continued-fraction"}。

读法：和欧拉那一条合起来，连分数循环，当且仅当这个数是整系数二次方程的无理根。

:::proof
**证明**：设${f(x)=ax^2+bx+c}$，$\alpha$是它的无理根，记${D=b^2-4ac}$。$\frac{p_k}{q_k}$是$\alpha$的第$k$个:term[渐近分数]{id="math.number-theory.convergent"}。以下${k\ge1}$。

**每个完全商的方程**。把${\alpha=\frac{\alpha_{k+1}p_k+p_{k-1}}{\alpha_{k+1}q_k+q_{k-1}}}$代进${f(\alpha)=0}$，去分母，得${A_k\alpha_{k+1}^2+B_k\alpha_{k+1}+C_k=0}$，其中

$$
\begin{aligned}
A_k&=ap_k^2+bp_kq_k+cq_k^2,\\
B_k&=2ap_kp_{k-1}+b(p_kq_{k-1}+p_{k-1}q_k)+2cq_kq_{k-1},\\
C_k&=ap_{k-1}^2+bp_{k-1}q_{k-1}+cq_{k-1}^2=A_{k-1}.
\end{aligned}
$$

三个系数都是整数。${A_k=q_k^2f\left(\frac{p_k}{q_k}\right)}$，而$f$没有有理根，所以${A_k\ne0}$。

**判别式不变**。想证的是${B_k^2-4A_kC_k}$一直等于$D$。$D$是配方时露面的：${4af(x)=(2ax+b)^2-D}$。所以把三个系数也配方。

记${u=2ap_k+bq_k}$，${v=2ap_{k-1}+bq_{k-1}}$。在配方的式子里令${x=\frac{p_k}{q_k}}$，两边乘$q_k^2$，就得下面第一式。第二式一样。第三式把$A_k$里的平方换成交叉相乘，展开就能验证：

$$
4aA_k=u^2-Dq_k^2,\quad4aC_k=v^2-Dq_{k-1}^2,\quad2aB_k=uv-Dq_kq_{k-1}.
$$

所以

$$
4a^2(B_k^2-4A_kC_k)=(uv-Dq_kq_{k-1})^2-(u^2-Dq_k^2)(v^2-Dq_{k-1}^2)=D(uq_{k-1}-vq_k)^2.
$$

右边的${uq_{k-1}-vq_k=2a(p_kq_{k-1}-p_{k-1}q_k)=\pm2a}$，用的是[相邻渐近分数的定理](lesson:math.number-theory.continued-fractions#thm-convergent-determinant)。于是${B_k^2-4A_kC_k=D}$。

**系数有界**。记${\varepsilon=\frac{p_k}{q_k}-\alpha}$。由[误差定理](lesson:math.number-theory.continued-fractions#thm-convergent-error)，${|\varepsilon|<\frac1{q_kq_{k+1}}\le\frac1{q_k^2}}$。因为${f(\alpha)=0}$，

$$
A_k=q_k^2f(\alpha+\varepsilon)=q_k^2\varepsilon(2a\alpha+b)+aq_k^2\varepsilon^2.
$$

所以${|A_k|<|2a\alpha+b|+|a|}$，这个界和$k$无关。${k\ge2}$时，${C_k=A_{k-1}}$也在这个界以内。再由${B_k^2=D+4A_kC_k}$，$B_k$也有界。

**只有有限种**。有界的整数只有有限个，所以${k\ge2}$的方程只有有限种。每个方程至多两个根，所以完全商也只有有限多种不同的值。

可是$\alpha_3,\alpha_4,\dots$有无穷多个。所以有${i<j}$使${\alpha_i=\alpha_j}$。[同一个无理数只有一种写法](lesson:math.number-theory.continued-fractions#thm-infinite-cf)，于是对每个${m\ge0}$都有${a_{i+m}=a_{j+m}}$。从第$i$项起，每隔${j-i}$项就重复。
:::

想法只有一句：在有限个房间里走无穷多步，总会走回走过的房间。每间房只有一个出口，所以走回来以后，就要绕着圈走下去。

边界情况：「二次」不能丢。换成整系数三次方程，去分母后要多乘一个$q_k$，上面的界就推不出来了。结论也真的不成立。由欧拉那一条，会循环的都是二次无理数，所以不是二次无理数的一定不循环，例如$\sqrt[3]2$。

### 什么时候从头就循环

$\sqrt7$的开头$2$不在循环里，加上$2$以后就从头循环。那么加$1$、加$3$呢？多试几个：

| 数 | $\sqrt7$ | $\sqrt7+1$ | $\sqrt7+2$ | $\sqrt7+3$ | $\frac{\sqrt7+1}2$ |
| --- | --- | --- | --- | --- | --- |
| 展开的开头 | $2;1,1,1,4$ | $3;1,1,1,4$ | $4;1,1,1,4$ | $5;1,1,1,4$ | $1;1,4,1,1$ |
| 从头循环 | 否 | 否 | 是 | 否 | 是 |

五个数都大于$1$，单看它们自己，看不出差别。可是每个数都带着一个共轭根，差别也许藏在那里。依次算出来，约是

$$
-2.65,\quad-1.65,\quad-0.65,\quad0.35,\quad-0.82.
$$

先猜一猜：要从头循环，共轭根该落在哪一段？

从头循环的两个，都在$-1$和$0$之间。不从头循环的三个，都在外面。另外，从头循环时，开头一项后面还会出现，所以它至少是$1$，这个数就大于$1$。

::anchor{id="thm-galois-pure"}
**定理（伽罗瓦，1829 年）**　设$\alpha$是二次无理数，$\alpha'$是它的共轭根。则$\alpha$的:term[连分数]{id="math.number-theory.continued-fraction"}从头循环，当且仅当${\alpha>1}$并且${-1<\alpha'<0}$。

读法：自己比$1$大，共轭根落在$-1$和$0$之间，这样的数没有不循环的开头。

下面证「不等式成立，就从头循环」，这一节用的就是它。反过来那一半在第 5 题里证，那里还有一个更漂亮的结论。

:::proof
**证明**：先看共轭根怎样变。${\alpha_{k+1}=\frac1{\alpha_k-a_k}}$，即${\alpha_k=a_k+\frac1{\alpha_{k+1}}}$。代进$\alpha_k$的二次方程，去分母，就是$\alpha_{k+1}$的二次方程。两个方程的根照同一个式子对应，所以${\alpha_{k+1}'=\frac1{\alpha_k'-a_k}}$。

**不等式会传下去**。设${\alpha_k>1}$，${-1<\alpha_k'<0}$。则${a_k\ge1}$，${\alpha_k'-a_k<-1}$，取倒数得${-1<\alpha_{k+1}'<0}$。

:term[完全商]{id="math.number-theory.complete-quotient"}从第$1$个起都大于$1$。所以从${\alpha_0=\alpha}$起，每个完全商都满足这两个不等式。

**每一步都倒得回去**。由上式，${-\frac1{\alpha_{k+1}'}=a_k-\alpha_k'}$，它在$a_k$和${a_k+1}$之间。所以$a_k$是$-\frac1{\alpha_{k+1}'}$的整数部分。知道了$\alpha_{k+1}$，就知道$a_k$，也就知道$\alpha_k$。

由拉格朗日的定理，有${i<j}$使${\alpha_i=\alpha_j}$。一步步往回倒，得${\alpha_{i-1}=\alpha_{j-1}}$，直到${\alpha_0=\alpha_{j-i}}$。所以从第$0$项起就循环。
:::

用房间打比方：每间房不但只有一个出口，还只有一个入口。所以绕圈的路上，不会有从外面走进来的一段。

### 展开$\sqrt d$的快办法

以下$d$都是正整数，不是平方数。$\sqrt7$那样的手算可以做成一张整数表。:term[完全商]{id="math.number-theory.complete-quotient"}都写成$\frac{\sqrt d+m}Q$的样子，只记$m$和$Q$。

减掉整数部分，零头是$\frac{\sqrt d-m'}Q$的样子，$m'$是整数。取倒数，去掉分母里的根号：

$$
\frac Q{\sqrt d-m'}=\frac{Q(\sqrt d+m')}{d-m'^2}.
$$

它还得是$\frac{\sqrt d+m'}{Q'}$的样子，分母$Q'$也是整数。所以$Q$要整除${d-m'^2}$。$\sqrt7$那几步每次都约得掉，例如第二步的$3$整除${7-1^2}$。下面会证明，这不是运气，每一步都约得掉。

::anchor{id="thm-sqrt-algorithm"}
**定理（展开$\sqrt d$的算法）**　设$d$是正整数，不是平方数。令${m_0=0}$，${Q_0=1}$，对${k\ge0}$取$a_k$为$\frac{\sqrt d+m_k}{Q_k}$的整数部分，再令${m_{k+1}=a_kQ_k-m_k}$，${Q_{k+1}=\frac{d-m_{k+1}^2}{Q_k}}$。则$m_k$都是整数，$Q_k$都是正整数，$\frac{\sqrt d+m_k}{Q_k}$是$\sqrt d$的第$k$个完全商，$a_k$是第$k$个:term[部分商]{id="math.number-theory.partial-quotient"}。${k\ge1}$时，${0<m_k<\sqrt d}$，${Q_k<2\sqrt d}$。

读法：每一步只有整数的加减乘除，数还都很小。

求$a_k$也不用小数。把$\sqrt d$换成它的整数部分$a_0$，算$\frac{a_0+m_k}{Q_k}$的整数部分，结果一样。因为$t$是整数时，${tQ_k-m_k}$也是整数。整数不超过$\sqrt d$，就是不超过$a_0$。

:::proof
**证明**：**都是整数**。用数学归纳法证明：$m_k,Q_k$都是整数，$Q_k$不是零，并且整除${d-m_k^2}$。${k=0}$时成立。设对$k$成立，则

$$
d-m_{k+1}^2=(d-m_k^2)+a_kQ_k(2m_k-a_kQ_k)
$$

是$Q_k$的倍数，所以$Q_{k+1}$是整数。$d$不是平方数，所以它不是$0$。又${Q_kQ_{k+1}=d-m_{k+1}^2}$，所以$Q_{k+1}$整除${d-m_{k+1}^2}$。

**是完全商**。记${\alpha_k=\frac{\sqrt d+m_k}{Q_k}}$。则

$$
\frac1{\alpha_k-a_k}=\frac{Q_k}{\sqrt d-m_{k+1}}=\frac{Q_k(\sqrt d+m_{k+1})}{d-m_{k+1}^2}=\frac{\sqrt d+m_{k+1}}{Q_{k+1}}=\alpha_{k+1}.
$$

**大小**。${\alpha_1=\frac1{\sqrt d-a_0}>1}$。它的共轭根是${-\frac1{\sqrt d+a_0}}$，在$-1$和$0$之间。由伽罗瓦定理的证明，这两个不等式一直传下去，对每个${k\ge1}$成立。

于是${\alpha_k-\alpha_k'=\frac{2\sqrt d}{Q_k}>0}$，得${Q_k>0}$。${\alpha_k+\alpha_k'=\frac{2m_k}{Q_k}>0}$，得${m_k>0}$。${\alpha_k'<0}$，得${m_k<\sqrt d}$。最后由${\alpha_k>1}$，${Q_k<\sqrt d+m_k<2\sqrt d}$。
:::

$\sqrt7$的那几步，写成表是这样：

| $k$ | $0$ | $1$ | $2$ | $3$ | $4$ | $5$ |
| --- | --- | --- | --- | --- | --- | --- |
| $m_k$ | $0$ | $2$ | $1$ | $1$ | $2$ | $2$ |
| $Q_k$ | $1$ | $3$ | $2$ | $3$ | $1$ | $3$ |
| $a_k$ | $2$ | $1$ | $1$ | $1$ | $4$ | $1$ |

$Q_k$回到$1$的那一列，部分商是$4$，恰好是开头那一项的两倍。这不是巧合。

::anchor{id="thm-sqrt-period"}
**定理（$\sqrt d$的循环节）**　设$d$是正整数，不是平方数，$a_0$是$\sqrt d$的整数部分，$n$是$\sqrt d$的:term[连分数]{id="math.number-theory.continued-fraction"}的周期。则${\sqrt d=[a_0;\overline{a_1,\dots,a_{n-1},2a_0}]}$。并且${k\ge1}$时，${Q_k=1}$当且仅当$k$是$n$的倍数。

读法：开头一项不循环，从第二项起循环，每一段以$2a_0$收尾。${n=1}$时就是$[a_0;\overline{2a_0}]$，例如${\sqrt{10}=[3;\overline6]}$。

:::proof
**证明**：看${\sqrt d+a_0}$。它大于$1$。共轭根${a_0-\sqrt d}$在$-1$和$0$之间，所以它从头循环。它的开头一项是$2a_0$，往后各项和$\sqrt d$的一样，周期也就一样：

$$
\sqrt d+a_0=[\overline{2a_0;a_1,\dots,a_{n-1}}].
$$

减去$a_0$，就得要证的式子。

再看$Q_k$，${k\ge1}$。$k$是$n$的倍数时，${\alpha_k=[2a_0;a_1,a_2,\dots]=\sqrt d+a_0}$。所以${Q_k=1}$。

反过来，设${Q_k=1}$，则${\alpha_k=\sqrt d+m_k}$。前面证过，${k\ge1}$时完全商的共轭根都在$-1$和$0$之间。这里的共轭根是${m_k-\sqrt d}$，所以$m_k$正是$a_0$。也就是${\alpha_k=\sqrt d+a_0=\alpha_n}$。

于是对每个${j\ge1}$，${a_{j+k}=a_{j+n}=a_j}$，每隔$k$项也重复。

把$k$除以$n$，余数记作$r$。假如${r>0}$，那么每隔$r$项也重复。可是${r<n}$，和周期是最小的矛盾。所以$n$整除$k$。
:::

### 佩尔方程

开头的问题，现在有工具了。

::anchor{id="def-pell"}
设$d$是正整数，不是平方数。求整数$x,y$使${x^2-dy^2=1}$，这个方程叫作:term[佩尔方程]{id="math.number-theory.pell-equation"}（Pell equation）。

为什么不许$d$是平方数：设${d=c^2}$，方程就是${(x-cy)(x+cy)=1}$。两个整数相乘得$1$，只能同是$1$，或同是$-1$。所以${y=0}$，没有意思。

边界情况：不管$d$是多少，${x=\pm1}$，${y=0}$总是解。要找的是正整数解。

佩尔（John Pell）和它没有多大关系。欧拉把布龙克尔（William Brouncker）的解法误记在他名下，名字就这样传开了。

佩尔方程和:term[连分数]{id="math.number-theory.continued-fraction"}有什么关系？两边除以${y(x+y\sqrt d)}$：

$$
\frac xy-\sqrt d=\frac1{y(x+y\sqrt d)}.
$$

右边小得很。所以解出$x,y$，就是找到一个和$\sqrt d$极近的分数。$\sqrt7$的:term[渐近分数]{id="math.number-theory.convergent"}都很近，把它们一个个代进${p^2-7q^2}$：

| $\frac{p_k}{q_k}$ | $\frac21$ | $\frac31$ | $\frac52$ | $\frac83$ | $\frac{37}{14}$ | $\frac{45}{17}$ | $\frac{82}{31}$ | $\frac{127}{48}$ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| $p_k^2-7q_k^2$ | $-3$ | $2$ | $-3$ | $1$ | $-3$ | $2$ | $-3$ | $1$ |

分子、分母越来越大，值却在原地打转。去掉正负号，$3,2,3,1$正是展开$\sqrt7$时的那几个分母。

::anchor{id="thm-norm-convergent"}
**定理**　设$d$是正整数，不是平方数，$\frac{p_k}{q_k}$是$\sqrt d$的第$k$个渐近分数，$Q_k$是展开$\sqrt d$的算法里的分母。则对每个${k\ge0}$，${p_k^2-dq_k^2=(-1)^{k+1}Q_{k+1}}$。特别地，它的绝对值小于$2\sqrt d$。

读法：渐近分数$\frac{p_k}{q_k}$代进去得多少，看下一步的$Q$就知道，不用去算两个大数的差。

:::proof
**证明**：$m_{k+1},Q_{k+1}$简记作$m,Q$。第${k+1}$个:term[完全商]{id="math.number-theory.complete-quotient"}就是$\frac{\sqrt d+m}Q$。把它代进${\sqrt d=\frac{\alpha_{k+1}p_k+p_{k-1}}{\alpha_{k+1}q_k+q_{k-1}}}$，分子分母同乘$Q$，再去分母：

$$
\sqrt d\,\bigl((\sqrt d+m)q_k+Qq_{k-1}\bigr)=(\sqrt d+m)p_k+Qp_{k-1}.
$$

$\sqrt d$是无理数，所以两边不带根号的部分相等，$\sqrt d$的系数也相等：

$$
dq_k=mp_k+Qp_{k-1},\qquad p_k=mq_k+Qq_{k-1}.
$$

后一式乘$p_k$，减去前一式乘$q_k$，含$m$的项消去：

$$
p_k^2-dq_k^2=Q(p_kq_{k-1}-p_{k-1}q_k)=(-1)^{k-1}Q_{k+1}.
$$

最后一步是相邻渐近分数的定理。而${(-1)^{k-1}=(-1)^{k+1}}$。
:::

要得到$1$，就要${Q_{k+1}=1}$。循环保证了它一定会回到$1$。

::anchor{id="thm-pell-solvable"}
**定理**　设$d$是正整数，不是平方数，$n$是$\sqrt d$的连分数的周期。则${x^2-dy^2=1}$一定有正整数解。$n$是偶数时，$(p_{n-1},q_{n-1})$就是一组。$n$是奇数时，$(p_{2n-1},q_{2n-1})$是一组，而${p_{n-1}^2-dq_{n-1}^2=-1}$。

读法：周期是偶数，走完一个循环节就到。周期是奇数，走完一个循环节只到$-1$，还要再走一遍。

:::proof
**证明**：由循环节的定理，${Q_n=Q_{2n}=1}$。代进${p_k^2-dq_k^2=(-1)^{k+1}Q_{k+1}}$。${k=n-1}$时得$(-1)^n$。${k=2n-1}$时得${(-1)^{2n}=1}$。
:::

$\sqrt7$的周期是$4$，是偶数。第$3$个渐近分数是$\frac83$，正好${8^2-7\times3^2=1}$。

费马在 1657 年说这样的方程总有解，没有留下证明。完整的证明要等一百多年，由拉格朗日给出。

### 有没有漏掉更小的解

读出来的是一组解。会不会还有更小的，藏在别处？

::anchor{id="thm-pell-convergent"}
**定理**　设$d$是正整数，不是平方数，$n$是$\sqrt d$的:term[连分数]{id="math.number-theory.continued-fraction"}的周期。设正整数$x,y$使${x^2-dy^2}$等于$1$或$-1$。则有${k\ge0}$使${x=p_k}$，${y=q_k}$，${k+1}$是$n$的倍数，并且${x^2-dy^2=(-1)^{k+1}}$。

读法：值是$\pm1$的正整数解，全在:term[渐近分数]{id="math.number-theory.convergent"}里，而且都在循环节的末尾。

:::proof
**证明**：由${(x-y\sqrt d)(x+y\sqrt d)=\pm1}$，

$$
\left|\frac xy-\sqrt d\right|=\frac1{y(x+y\sqrt d)}.
$$

${d\ge2}$，所以${x^2\ge dy^2-1\ge y^2}$，${x\ge y}$。又${y\sqrt d>y}$。所以右边小于$\frac1{2y^2}$。由[勒让德判据](lesson:math.number-theory.continued-fractions#thm-legendre-criterion)，$\frac xy$的值等于某个$\frac{p_k}{q_k}$。

$x,y$的公因数整除${x^2-dy^2=\pm1}$，所以$x,y$互素（coprime）。$p_k,q_k$也互素，所以${x=p_k}$，${y=q_k}$。

于是${(-1)^{k+1}Q_{k+1}=\pm1}$，而${Q_{k+1}>0}$，所以${Q_{k+1}=1}$。由循环节的定理，${k+1}$是$n$的倍数。
:::

$k$变大时，$p_k$总是变大。所以按周期读出来的头一组，就是最小的，没有漏掉。

::anchor{id="def-fundamental-solution"}
设$d$是正整数，不是平方数。:term[佩尔方程]{id="math.number-theory.pell-equation"}${x^2-dy^2=1}$的正整数解里，$x$最小的一组$(x_1,y_1)$，叫作它的:term[基本解]{id="math.number-theory.fundamental-solution"}（fundamental solution）。

读法：由${dy^2=x^2-1}$，$x$越大$y$也越大。所以它的$y$也最小。例如${d=7}$时是$(8,3)$。

为什么叫「基本」：别的解都由它生出来。看${d=7}$的下一组，表里是$(127,48)$，而${(8+3\sqrt7)^2=127+48\sqrt7}$。

::anchor{id="thm-pell-all"}
**定理**　设$d$是正整数，不是平方数，$(x_1,y_1)$是${x^2-dy^2=1}$的基本解。对${k\ge1}$，用${x_k+y_k\sqrt d=(x_1+y_1\sqrt d)^k}$规定正整数$x_k,y_k$。则$(x_k,y_k)$，${k=1,2,3,\dots}$，恰好是全部正整数解。

读法：找到最小的一组，不停地自乘，就得到所有的解，一组不多，一组不少。

:::proof
**证明**：先看乘法。设${(x+y\sqrt d)(u+w\sqrt d)=X+Y\sqrt d}$，这里都是整数。把$\sqrt d$都换成$-\sqrt d$，等式仍对，因为乘开时只用到它的平方是$d$。两式相乘，得

$$
X^2-dY^2=(x^2-dy^2)(u^2-dw^2).
$$

所以解乘解还是解，每个$(x_k,y_k)$都是解。

再证没有别的。记${\varepsilon=x_1+y_1\sqrt d}$，它大于$1$。设$(x,y)$是正整数解。$\varepsilon$的各次幂要多大有多大，所以有${k\ge0}$使${\varepsilon^k\le x+y\sqrt d<\varepsilon^{k+1}}$。

${\varepsilon(x_1-y_1\sqrt d)=1}$，所以除以$\varepsilon$就是乘${x_1-y_1\sqrt d}$。令${v=\frac{x+y\sqrt d}{\varepsilon^k}}$，它仍能写成${a+b\sqrt d}$，$a,b$是整数。由乘法，${a^2-db^2=1}$。由$k$的取法，${1\le v<\varepsilon}$。

假如${v>1}$。由${(a+b\sqrt d)(a-b\sqrt d)=1}$，${a-b\sqrt d=\frac1v}$。所以

$$
a=\frac12\left(v+\frac1v\right)>0,\qquad b\sqrt d=\frac12\left(v-\frac1v\right)>0.
$$

$(a,b)$是正整数解，却有${a+b\sqrt d<\varepsilon}$，比基本解还小，矛盾。所以${v=1}$，${x+y\sqrt d=\varepsilon^k}$。${x+y\sqrt d>1}$，所以${k\ge1}$。
:::

${d=2}$时，[欧几里得整环](lesson:math.abstract-algebra.euclidean-domains)第 5 题用过同样的除法。印度的婆罗摩笈多很早就会把两组解乘成新的一组，见[行列式的性质](lesson:math.linear-algebra.determinant-properties)第 7 题的${d=92}$。

### 右边换成$-1$

::anchor{id="thm-negative-pell"}
**定理**　设$d$是正整数，不是平方数，$n$是$\sqrt d$的:term[连分数]{id="math.number-theory.continued-fraction"}的周期。则${x^2-dy^2=-1}$有整数解，当且仅当$n$是奇数。这时最小的正整数解是${s=p_{n-1}}$，${t=q_{n-1}}$，并且:term[佩尔方程]{id="math.number-theory.pell-equation"}${x^2-dy^2=1}$的:term[基本解]{id="math.number-theory.fundamental-solution"}满足${x_1+y_1\sqrt d=(s+t\sqrt d)^2}$。

读法：$+1$总有解，$-1$要看周期。有解的时候，$+1$的最小解是它的平方，位数大约翻倍。

:::proof
**证明**：设有整数解。${d\ge2}$，所以$x,y$都不是$0$，把正负号去掉就是正整数解。前面证过，它是某个$(p_k,q_k)$，并且${k+1}$是$n$的倍数。值是$-1$，所以${k+1}$是奇数，$n$也就是奇数。

反过来，$n$是奇数时，$(p_{n-1},q_{n-1})$就是一组，它也是最小的。

再证平方。记${\eta=s+t\sqrt d}$，${\varepsilon=x_1+y_1\sqrt d}$。$\eta^2$给出$+1$的一组正整数解，所以${\varepsilon\le\eta^2}$。假设${\varepsilon<\eta^2}$。

照前面求全部解的办法，用除法造一个更小的解。令${v=\frac\varepsilon\eta}$。因为${\eta(t\sqrt d-s)=1}$，所以${v=a+b\sqrt d}$，$a,b$是整数。

由乘法，${a^2-db^2=-1}$，可见${v\ne1}$。又${\frac1\eta<v<\eta}$。

关键的一步是取倒数：${\frac1v=-a+b\sqrt d}$。它和$v$两个里，恰有一个在$1$和$\eta$之间。把这一个写成${w=A+B\sqrt d}$，也有${A^2-dB^2=-1}$。

仍像那里一样算，只是${A-B\sqrt d=-\frac1w}$。所以${2A=w-\frac1w}$，${2B\sqrt d=w+\frac1w}$，都是正数。这是$-1$的一组正整数解，比$(s,t)$还小，矛盾。所以${\varepsilon=\eta^2}$。
:::

例如${d=10}$，周期是$1$，${3^2-10\times1^2=-1}$。平方得${(3+\sqrt{10})^2=19+6\sqrt{10}}$，正好${19^2-10\times6^2=1}$。${d=7}$的周期是$4$，所以${x^2-7y^2=-1}$一组解也没有。看余数也行：$d$只要有一个除以 4 余 3 的素因数，$-1$就不是模它的平方，见[二次剩余](lesson:math.number-theory.quadratic-residues#thm-minus-one-residue)。

## 几何图像

![坐标图。横轴是 y，从 0 到 3；纵轴是 x，从 0 到 9，横竖两个方向的格子大小不同，每个整数点上有一个小圆点。一条虚线从原点向右上方走。三条曲线越往右越贴近虚线：虚线上方两条，其中靠里的一条用强调色画粗；虚线下方一条。四个格点画成大圆点：y 等于 1、x 等于 2 的在下方曲线上，标着 2/1，值是 −3；y 等于 1、x 等于 3 的在最上方曲线上，标着 3/1，值是 2；y 等于 2、x 等于 5 的又在下方曲线上，标着 5/2，值是 −3；y 等于 3、x 等于 8 的在粗曲线上，标着 8/3，值是 1](pell-hyperbola.svg)

虚线是${x=\sqrt7\,y}$。粗线是双曲线${x^2-7y^2=1}$，两条细线是${x^2-7y^2=2}$和${x^2-7y^2=-3}$。

虚线从原点以外的格点旁边经过，一个也碰不到，因为$\sqrt7$是无理数。:term[渐近分数]{id="math.number-theory.convergent"}画成格点$(q_k,p_k)$，一个在虚线下方，一个在上方，越走越贴近虚线。

它们不会乱落，只落在这三条曲线上。落上粗线的那一刻，:term[佩尔方程]{id="math.number-theory.pell-equation"}就解出来了。粗线的起点$(0,1)$也是格点，那是${y=0}$的一组，不算。

这里走到第四个点，也就是$\frac83$。往后还是这三条曲线，照$-3,2,-3,1$的次序轮流。

## 例题

### 例 1　费马的$61$

1657 年 2 月，费马写信给弗雷尼克勒（Bernard Frénicle de Bessy），请他求最小的平方数，乘$61$再加$1$以后，仍是平方数。五百年前，印度的婆什迦罗（Bhāskara）已经解过这一题。

求${x^2-61y^2=1}$最小的正整数解。为什么它比$60$和$62$的大那么多？

**为什么想到这么做**：$y$从$1$试起，要试两亿多次。照算法展开$\sqrt{61}$，每步只有几个小整数的加减乘除，等$Q$回到$1$就行。

**推导**：$\sqrt{61}$的整数部分是$7$。逐步算得：

| $k$ | $0$ | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ | $7$ | $8$ | $9$ | $10$ | $11$ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| $m_k$ | $0$ | $7$ | $5$ | $7$ | $5$ | $4$ | $6$ | $4$ | $5$ | $7$ | $5$ | $7$ |
| $Q_k$ | $1$ | $12$ | $3$ | $4$ | $9$ | $5$ | $5$ | $9$ | $4$ | $3$ | $12$ | $1$ |
| $a_k$ | $7$ | $1$ | $4$ | $3$ | $1$ | $2$ | $2$ | $1$ | $3$ | $4$ | $1$ | $14$ |

${Q_{11}=1}$是头一次回到$1$，所以周期是$11$。用递推式算第$10$个:term[渐近分数]{id="math.number-theory.convergent"}，分子、分母依次是

$$
\frac71,\ \frac81,\ \frac{39}5,\ \frac{125}{16},\ \frac{164}{21},\ \frac{453}{58},\ \frac{1070}{137},\ \frac{1523}{195},\ \frac{5639}{722},\ \frac{24079}{3083},\ \frac{29718}{3805}.
$$

$11$是奇数，所以这一组给出的是$-1$：${29718^2-61\times3805^2=-1}$。前面证过，[这一组的平方](lesson:math.number-theory.periodic-continued-fractions#thm-negative-pell)就是:term[基本解]{id="math.number-theory.fundamental-solution"}：

$$
\begin{aligned}
x_1&=29718^2+61\times3805^2=1766319049,\\
y_1&=2\times29718\times3805=226153980.
\end{aligned}
$$

再和邻居比。${\sqrt{60}=[7;\overline{1,2,1,14}]}$，${\sqrt{62}=[7;\overline{1,6,1,14}]}$。周期都是$4$，走到第$3$个渐近分数就到了。

$61$要走到第$21$个。每走一步，分母至少变成前两个之和，走得久，数多半就大。

**这个结果意味着什么**：从$61$这个数的样子看不出它难，难处藏在循环节里。展开十一步，就省下了两亿多次试算。

### 例 2　阿基米德的牛群

1773 年，莱辛（Gotthold Ephraim Lessing）刊出一首希腊文的诗，题目说是阿基米德写给亚历山大城的学者们的。太阳神有一大群牛，分四种颜色，各有公牛、母牛。问一共多少头。

头七个条件是一次方程，解出来，总数是$50389082n$，$n$是正整数。还有两个条件。白公牛和黑公牛一共$17826996n$头，排得成正方形。黄公牛和花公牛一共$11507447n$头，排得成三角形，也就是${1+2+\cdots+j}$头。

（1）这样的牛群存不存在？

（2）最少的一群有几位数？

**为什么想到这么做**：一个数是平方数，另一个数是${\frac{j(j+1)}2}$。后者乘$8$加$1$，就是${(2j+1)^2}$，也是平方数。两个平方数只差$1$，正是:term[佩尔方程]{id="math.number-theory.pell-equation"}。

**推导**：（1）${17826996n=4\times4456749n}$，而${4456749=3\times11\times29\times4657}$，是四个不同的素数相乘。要它是平方数，$n$就得把这四个素数各补上一个，所以${n=4456749v^2}$，$v$是正整数。

代进第二个条件，记${u=2j+1}$：

$$
u^2=8\times11507447\times4456749v^2+1,\qquad\text{即}\quad u^2-410286423278424v^2=1.
$$

这个大数里，素因数 2 恰好出现三次，所以它不是平方数。由[佩尔方程总有解的定理](lesson:math.number-theory.periodic-continued-fractions#thm-pell-solvable)，方程有正整数解。$u^2$是奇数，所以$u$是奇数，$j$是整数。牛群存在。

（2）直接展开这个大数的平方根，周期有$203254$。1880 年阿姆托尔（August Amthor）换了个走法：

$$
410286423278424=4729494\times9314^2.
$$

令${y=9314v}$，就化成${x^2-4729494y^2=1}$。只要挑出$y$是$9314$的倍数的那些解。这个方程的周期只有$92$，:term[基本解]{id="math.number-theory.fundamental-solution"}的$x_1$有$45$位。

由全部解的定理，一次次自乘，每次只看$y_k$除以$9314$的余数。用计算机算，头一次除得尽是${k=2329}$。

剩下的你自己就能按。记${\varepsilon=x_1+y_1\sqrt{4729494}}$，算得${\log_{10}\varepsilon\approx44.3421541}$。而$\varepsilon^{2329}$约是$2y\sqrt{4729494}$，差的那一点不到$1$。总数里有$y$的平方，所以它是$\varepsilon^{4658}$乘上一个固定的数：

$$
50389082\times4456749\times\left(\frac y{9314}\right)^2\approx0.137\times\varepsilon^{4658}.
$$

前一个因数的对数约是$-0.86$，后一个的是${4658\times44.3421541\approx206545.75}$。加起来约$206544.89$。所以最少的一群，头数有$206545$位。

**这个结果意味着什么**：能不能找到，和找得到的有多大，是两回事。「有解」只用了一条定理，一行就够。全部$206545$位数字，到 1965 年才由三个人用计算机算出来。阿基米德知不知道答案，没有人说得清。

## 常见误区

- 「:term[循环连分数]{id="math.number-theory.periodic-continued-fraction"}就是循环小数。」正好相反。循环小数是有理数，有理数的:term[连分数]{id="math.number-theory.continued-fraction"}写得完。$\sqrt7$的连分数循环，小数永远不循环。
- 「试了一亿个$y$都没有，多半没有解。」只要正整数$d$不是平方数，${x^2-dy^2=1}$就一定有正整数解，$61$就是例子。试不出来，只说明解很大。
- 「$+1$总有解，$-1$想必也总有解。」${x^2-7y^2=-1}$就没有。$-1$要周期是奇数才行。
