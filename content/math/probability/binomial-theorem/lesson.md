---
id: math.probability.binomial-theorem
title: |
  二项式定理
goal: |
  会用二项式定理展开$(a+b)^n$，并用组合数的意义证明二项式系数的性质。
prerequisites: [math.probability.counting]
minutes: 30
summary: |
  $n$个因式里取$k$个出$b$，所以$a$、$b$是数时，$(a+b)^n=\sum_{k=0}^n\binom nka^{n-k}b^k$。
status: reviewed
---

## 这一节要回答的问题

乘开$(a+b)^3$，得到${a^3+3a^2b+3ab^2+b^3}$。系数 1、3、3、1，正好是[排列与组合](lesson:math.probability.counting)里的$\binom30,\binom31,\binom32,\binom33$。那里数的是「三个里挑几个，有几种挑法」，乘法里却看不出谁在挑东西。这是巧合吗？

再往下乘，$(a+b)^{10}$展开以后，$a^7b^3$的系数是多少？一次一次地乘太慢，能不能不展开就写出来？

## 讲解

### 二项式定理

把$(a+b)(a+b)(a+b)$乘开，就是从三个因式里各挑一个字母相乘，再把所有挑法得到的积加起来。每个因式有两种挑法，一共${2\times2\times2=8}$个积。

挑出一个$b$、两个$a$的积有三个：aab、aba、baa。由${ab=ba}$，它们都等于$a^2b$，合起来是$3a^2b$。系数 3 就是「三个因式里让哪一个出$b$」的取法数，也就是:term[组合数]{id="math.probability.binomial-coefficient"}（binomial coefficient）$\binom31$。

别的系数也是这样数出来的。$ab^2$的系数是${\binom32=3}$。$a^3$和$b^3$的系数是${\binom30=\binom33=1}$。所以不是巧合：乘开括号，本来就是在每个括号里挑一个字母。

::anchor{id="thm-binomial"}
**定理（:term[二项式定理]{id="math.probability.binomial-theorem"}，binomial theorem）**　设$n$是正整数，$a$、$b$是数，则$(a+b)^n=\sum_{k=0}^n\binom nka^{n-k}b^k$，其中$a^0$、$b^0$都按$1$算。右边的$\binom nka^{n-k}b^k$（$k=0,1,\dots,n$）叫作展开式的通项（general term）。

读法：有$k$个括号出$b$，其余的都出$a$，就得到通项里的那个积。出$b$的是哪几个括号，有几种挑法，系数就是几。

:::proof
**证明**：反复用分配律（distributive law），$n$个因式$a+b$的积等于所有挑法得到的积之和。一种挑法，就是在每个因式里挑$a$或者挑$b$。

先看恰有$k$个因式挑$b$、其余都挑$a$的挑法。由${ab=ba}$，它们的积都等于$a^{n-k}b^k$。这样的挑法由哪$k$个因式出$b$决定，有$\binom nk$种。所以这些积合起来是$\binom nka^{n-k}b^k$。

让$k$从$0$取到$n$，每种挑法恰好算了一次，加起来就是右边。
:::

为什么有用：要哪一项就直接写通项，不必全部展开。开头问的$a^7b^3$是第 10 次幂里${k=3}$的一项，系数是${\binom{10}3=120}$。$\binom nk$又叫二项式系数，名字就是这样来的。

取${a=1}$、${b=x}$，得到最常用的写法

$$
(1+x)^n=\sum_{k=0}^n\binom nkx^k .
$$

这时$\binom nk$成了多项式的系数，多项式的运算就能用来算组合数，见第 5 题。

边界情况：${a=0}$时，右边只剩${k=n}$的一项$\binom nna^0b^n$。$a^0$按$1$算，它才等于$b^n$。${n=0}$时把$(a+b)^0$也按$1$算，式子照样成立。

定理说$a$、$b$是数，不能随便换掉。把 aab、aba、baa 合成一项，用到了${ab=ba}$。矩阵的乘法一般不能交换。两个矩阵$A$、$B$的和的平方是

$$
(A+B)^2=A^2+AB+BA+B^2 .
$$

${AB\ne BA}$时，它就不等于${A^2+2AB+B^2}$，见常微分方程[矩阵指数](lesson:math.ode.matrix-exponential)第 7 题。${AB=BA}$时，证明照样成立。

### 杨辉三角

把${n=1,2,3}$的系数一行一行写下来：

$$
\begin{gathered}
1\quad1\\
1\quad2\quad1\\
1\quad3\quad3\quad1
\end{gathered}
$$

除了两头的$1$，每个数都是上一行相邻两个数的和。为什么？

::anchor{id="thm-pascal-rule"}
**定理**　$1\le k\le n$时，$\binom nk=\binom{n-1}{k-1}+\binom{n-1}k$。

:::proof
**证明**：从$n$个对象里取$k$个，盯住其中一个，按取没取到它分成两类。

- 取到它的，还要在其余$n-1$个里取$k-1$个，有$\binom{n-1}{k-1}$种。
- 没取到它的，要在其余$n-1$个里取$k$个，有$\binom{n-1}k$种。${k=n}$时取不出来，这个数是$0$。

每种取法恰好属于其中一类。由:term[加法原理]{id="math.probability.addition-principle"}（addition principle），两类的个数相加就是$\binom nk$。
:::

读法：多了一个对象，新的取法数就是「带上它」的加上「不带它」的。

::anchor{id="def-yanghui-triangle"}
把$\binom n0,\binom n1,\dots,\binom nn$写成一行，$n=0,1,2,\dots$的各行从上到下居中排好，得到的三角形数表叫作杨辉三角（Yang Hui's triangle，英文书里多叫 Pascal's triangle）。

为什么排成这样：$\binom{n-1}{k-1}$、$\binom{n-1}k$正好在$\binom nk$的左上方和右上方。两头写$1$，中间的数由上一行相邻两数相加得到，不用算:term[阶乘]{id="math.probability.factorial"}（factorial）。每一行左右对称，这就是[排列与组合](lesson:math.probability.counting#thm-binomial-symmetry)里的${\binom nk=\binom n{n-k}}$。

边界情况：行数从$0$数起。最上面一行只有${\binom00=1}$，也就是${(a+b)^0=1}$。

有了递推，:term[二项式定理]{id="math.probability.binomial-theorem"}也可以用:term[数学归纳法]{id="math.logic-sets.mathematical-induction"}（mathematical induction）证，见第 5 题。单变量微积分的:term[莱布尼茨公式]{id="math.calculus.leibniz-formula"}（Leibniz rule，见[高阶导数](lesson:math.calculus.higher-derivatives#thm-leibniz)），系数也是这一张表，证法正是这样。

### 几个恒等式

杨辉三角里把一行加起来，${1+3+3+1=8}$。正负相间地加，${1-3+3-1=0}$。

::anchor{id="thm-binomial-sums"}
**定理**　$n$是正整数时，$\sum_{k=0}^n\binom nk=2^n$，$\sum_{k=0}^n(-1)^k\binom nk=0$。

:::proof
**证明**：在:term[二项式定理]{id="math.probability.binomial-theorem"}里取${a=b=1}$，得第一式。取${a=1}$、${b=-1}$，左边是${0^n=0}$，得第二式。
:::

读法：$n$个元素的集合有$2^n$个子集（subset），第一式就是把它们按元素个数分类，再加起来。${n=3}$时，就是[集合与子集](lesson:math.logic-sets.sets#thm-subset-count)图上的四层，依次有 1、3、3、1 个。

第二式说的是：有偶数个元素的子集，和有奇数个元素的一样多。道理是盯住一个元素，子集里有它就去掉，没有就添上。这样元素个数的奇偶正好变一变，再做一次又变回来。两种子集就一个配一个了。

边界情况：${n=0}$时没有元素可盯，第二式的左边是${\binom00=1}$，不是$0$。第一式照样成立。

::anchor{id="thm-choose-leader"}
**定理**　$1\le k\le n$时，$k\binom nk=n\binom{n-1}{k-1}$；$2\le k\le n$时，$k(k-1)\binom nk=n(n-1)\binom{n-2}{k-2}$。

:::proof
**证明**：从$n$个人里选$k$个组成一队，再从队里选一名队长。用:term[乘法原理]{id="math.probability.multiplication-principle"}（multiplication principle）数两遍。

- 先选队、后选队长，有$\binom nk\cdot k$种。
- 先选队长，再从其余$n-1$人里选$k-1$名队员，有$n\binom{n-1}{k-1}$种。

数的是同一件事，所以相等，这就是第一式。

${k\ge2}$时，队长以外再选一名副队长。先选队、后选正副队长，有$\binom nk\cdot k(k-1)$种。先选正副队长、后选队员，有$n(n-1)\binom{n-2}{k-2}$种。两者相等，就是第二式。
:::

读法：先组队再选队长，和先定队长再补队员，数出来的一样多。

为什么有用：左边的因数$k$换成了和$k$无关的$n$，求和时可以提出去，见例 2。以后[数学期望](lesson:math.probability.expectation)、[方差与标准差](lesson:math.probability.variance)两节求和都要用。数学分析[魏尔斯特拉斯逼近定理](lesson:math.analysis.weierstrass-approximation)里的引理，也是用这两个等式算的。

边界情况：${k=0}$时第一式的左边是$0$，右边的$\binom{n-1}{-1}$却没有规定。所以要求${k\ge1}$。

## 几何图像

![左边是一个棱长 a 加 b 的立方体，宽、高、深三个方向都切成长 a 的一段和长 b 的一段，一共切成 8 块。右边把 8 块分开画成四列：第一列是 aaa 一块，第二列是 aab、aba、baa 三块，用强调色，第三列是 abb、bab、bba 三块，第四列是 bbb 一块。最下面一行写着 (a + b)³ = a³ + 3a²b + 3ab² + b³，左边对着整个立方体，右边四项各对着一列](cube.svg)

设$a$、$b$是正数，立方体的棱长是$a+b$。把宽、高、深都切成两段，一段长$a$，一段长$b$，得到 8 块。每块在三个方向上各取一段，就像在三个因式里各挑一个字母。块上的三个字母依次是宽、高、深，体积就是它们的积。

强调色的 aab、aba、baa 三块形状一样、摆法不同。它们的体积都是$a^2b$，合起来是$3a^2b$。8 块的体积加起来，就是$(a+b)^3$的展开式。

![杨辉三角的第 0 行到第 6 行，每行的数居中排列，依次是 1；1、1；1、2、1；1、3、3、1；1、4、6、4、1；1、5、10、10、5、1；1、6、15、20、15、6、1。第 4 行的 4 和 6 之间写着加号，各有一条强调色的线连到第 5 行夹在两者下方的 10。右边两列写着各行的行号 n 等于 0 到 6，和一行的和 1、2、4、8、16、32、64](triangle.svg)

这是杨辉三角的前几行。每一行从左到右是${k=0,1,\dots,n}$，右边标着行号$n$和一行的和$2^n$。强调色的两条线是递推的一个例子：${\binom41+\binom42=4+6=10=\binom52}$。左右对折，每一行都重合。

## 例题

### 例 1　求某一项

求$\bigl(2x-\frac1{x^2}\bigr)^6$的展开式里的常数项（${x\ne0}$）。

**为什么想到这么做**：只要一项，不必全部展开。写出通项，看$x$的指数什么时候是$0$。

**推导**：取${a=2x}$、${b=-\frac1{x^2}}$，通项是

$$
\binom6k(2x)^{6-k}\Bigl(-\frac1{x^2}\Bigr)^k=(-1)^k2^{6-k}\binom6kx^{6-3k} .
$$

${6-3k=0}$时${k=2}$，常数项是${2^4\binom62=16\times15=240}$。

展开式一共 7 项，只有这一项不含$x$，它在六个因式里有两个出$-\frac1{x^2}$。负号和$2$的幂都要算进去，光写${\binom62=15}$不够。

### 例 2　各个小组的人数加起来

$n$是正整数，求$\sum_{k=1}^nk\binom nk$。

**为什么想到这么做**：每一项都带着$k$，不能直接用${\sum_{k=0}^n\binom nk=2^n}$。用${k\binom nk=n\binom{n-1}{k-1}}$，就把$k$换掉了。

**推导**：先换掉$k$，把$n$提到求和号外面，再令${j=k-1}$，

$$
\sum_{k=1}^nk\binom nk=n\sum_{k=1}^n\binom{n-1}{k-1}=n\sum_{j=0}^{n-1}\binom{n-1}j=n2^{n-1} .
$$

最后一步用的是一行的和。${n=1}$时这个和是${\binom00=1}$，也等于$2^0$。

也可以直接数。小组就是这$n$个人的子集，$k$人的小组有$\binom nk$个，所以左边是把所有小组的人数加起来。另一方面，每个人恰在$2^{n-1}$个小组里，因为其余$n-1$人各有在、不在两种。$n$个人一共被数了$n2^{n-1}$次。

连空的一组在内，共有$2^n$个小组，平均每组$\frac n2$人。每个人在与不在的小组各占一半，平均下来就是总人数的一半。

## 常见误区

- 「$(a+b)^n$的第$k$项是$\binom nka^{n-k}b^k$。」差了一位：$k$从$0$取起，它是从左往右的第$k+1$项。展开式一共有$n+1$项。
- 「$(1-2x)^5$展开以后，$x^3$的系数就是:term[二项式系数]{id="math.probability.binomial-coefficient"}$\binom53$。」不对：要乘方的是整个$-2x$，系数是${\binom53(-2)^3=-80}$。二项式系数只由$n$和$k$决定，和括号里的两项是什么无关。
- 「${\binom nk+\binom n{k+1}=\binom{n+1}k}$。」差了一位：下面的数跟着大的那个，是$\binom{n+1}{k+1}$。比如${\binom41+\binom42=10=\binom52}$，而${\binom51=5}$。
