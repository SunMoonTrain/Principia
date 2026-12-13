---
id: math.abstract-algebra.modular-arithmetic
title: |
  同余与模 n 的剩余类
goal: |
  会做同余运算，把剩余类看成等价类，并求模$n$的乘法逆元。
prerequisites: [math.abstract-algebra.divisibility, math.logic-sets.equivalence-relations]
minutes: 30
summary: |
  模$n$的剩余类组成$\Z_n$，可加可乘；$[a]$有乘法逆元当且仅当$\gcd(a,n)=1$。
status: reviewed
---

## 这一节要回答的问题

身份证号的最后一位有时不是数字，而是字母 X。号码里抄错任何一位，拿最后一位一验就会露馅。一位数字为什么不够用？凭什么抄错哪一位都逃不过？

## 讲解

### 同余

今天星期日，再过$100$天是星期几？每过$7$天，星期几不变。${100=14\times7+2}$，所以和过$2$天一样，是星期二。天数相差$7$的倍数，星期几就相同。

::anchor{id="def-congruence"}
设$n$是正整数。若整数$a$、$b$满足${n\mid a-b}$，就说$a$与$b$模$n$:term[同余]{id="math.abstract-algebra.congruence"}（congruent modulo $n$），记作${a\equiv b\pmod n}$，$n$叫作模（modulus）。

为什么用差来定义：不必先算余数，整除的性质直接用得上。边界情况：负数也行，${-1\equiv6\pmod7}$，昨天和$6$天后都是星期六。

[等价关系与商集](lesson:math.logic-sets.equivalence-relations#def-congruence)给过这个定义。那里证过它是等价关系（equivalence relation），还证过同余就是除以$n$的余数相同，见[那条定理](lesson:math.logic-sets.equivalence-relations#thm-congruence-equivalence)。记号$\equiv$是高斯（Carl Friedrich Gauss）1801 年在《算术研究》里引入的。

::anchor{id="thm-congruence-arithmetic"}
**定理**　设$n$是正整数，${a\equiv a'\pmod n}$，${b\equiv b'\pmod n}$。则${a+b\equiv a'+b'\pmod n}$，${ab\equiv a'b'\pmod n}$。

读法：算和、积除以$n$的余数，每个数都可以先换成和它同余的数。

:::proof
**证明**：设${a-a'=kn}$，${b-b'=ln}$，这里$k,l$是整数。则

$$
(a+b)-(a'+b')=(k+l)n,\qquad ab-a'b'=a(b-b')+(a-a')b'=(al+kb')n.
$$

两个差都是$n$的倍数。这和[等价关系与商集](lesson:math.logic-sets.equivalence-relations)第 6 题（1）一样。
:::

再过$100\times100$天呢？由同余可以相乘，${100\times100\equiv2\times2\pmod7}$，是星期四。不必先算出一万。

### 剩余类

模$7$时，和$0$:term[同余]{id="math.abstract-algebra.congruence"}的天数是$\dots,-7,0,7,14,\dots$，都是星期日。七个星期几，把整数分成了七类。

::anchor{id="def-residue-class"}
设$n$是正整数，$a$是整数。$a$关于模$n$同余的等价类（equivalence class）${[a]=\{x\in\Z:x\equiv a\pmod n\}}$，叫作$a$模$n$的:term[剩余类]{id="math.abstract-algebra.residue-class"}（residue class），也叫同余类，几个模数并用时写成$[a]_n$。全部剩余类组成的集合记作$\Z_n$。

为什么这样定义：模$n$的问题里，一类里的数可以看成一样。边界情况：$[a]$是整数的集合。模$7$时${[3]=[10]=[-4]}$，类里每个数都能当代表元（representative）。

::anchor{id="thm-zn-elements"}
**定理**　设$n$是正整数。则${\Z_n=\{[0],[1],\dots,[n-1]\}}$，并且这$n$个类两两不同。

:::proof
**证明**：每个整数和它除以$n$的余数同余。$0,1,\dots,n-1$里两个不同的数相差不到$n$，不同余。由[等价类的那条定理](lesson:math.logic-sets.equivalence-relations#thm-class-lemma)，两个类相等当且仅当代表元同余，即得。
:::

所以$\Z_n$就是$\Z$关于模$n$同余的[商集](lesson:math.logic-sets.equivalence-relations#def-quotient-set)（quotient set）。星期轮就是$\Z_7$：星期日是$[0]$，星期一是$[1]$，依此类推。

### 良定义

在$\Z_5$上规定「$[a]$的奇偶就是$a$的奇偶」，行不行？${[1]=[6]}$，按代表元$1$是奇，按$6$却是偶。同一个类得出两个答案，这个规定说不清。

::anchor{id="def-well-defined"}
借代表元给商集的类规定一个值或一种运算时，换成同一个类里别的代表元，结果都不变，就说这个规定是:term[良定义]{id="math.abstract-algebra.well-defined"}的（well-defined）。

为什么这样定义：一个类往往有好几个代表元，规定要给每个类恰好一个结果。上面的「奇偶」不是良定义的。$\mathbb{N}$上模$3$时，${[a]^{[b]}=[a^b]}$也不是，见[等价关系与商集](lesson:math.logic-sets.equivalence-relations)第 6 题（3）。这个名字逻辑与集合也起过，见[用等价类构造整数](lesson:math.logic-sets.number-constructions#def-well-defined)。

::anchor{id="thm-zn-operations"}
**定理**　设$n$是正整数。在$\Z_n$上规定${[a]+[b]=[a+b]}$，${[a][b]=[ab]}$，这两个规定都是良定义的。

:::proof
**证明**：设${[a]=[a']}$，${[b]=[b']}$。由[等价类的那条定理](lesson:math.logic-sets.equivalence-relations#thm-class-lemma)，${a\equiv a'\pmod n}$，${b\equiv b'\pmod n}$。由:term[同余]{id="math.abstract-algebra.congruence"}可以相加、相乘的定理，${a+b\equiv a'+b'\pmod n}$，${ab\equiv a'b'\pmod n}$。再用一次等价类的那条定理，${[a+b]=[a'+b']}$，${[ab]=[a'b']}$。
:::

星期轮上，${[5]+[4]=[2]}$：星期五过四天是星期二。代表元换成$12$，${12+4=16}$仍在$[2]$里。

### 乘法逆元

$\Z_7$里${[3][5]=[15]=[1]}$。乘上$[3]$以后，再乘$[5]$就撤回了。$\Z_6$里却有${[2][3]=[0]}$。$[2]$乘上什么，都只得到$[0],[2],[4]$之一，撤不回。

::anchor{id="def-multiplicative-inverse"}
设$n$是正整数，${[a]\in\Z_n}$。若有${[b]\in\Z_n}$使${[a][b]=[1]}$，就说$[b]$是$[a]$的:term[乘法逆元]{id="math.abstract-algebra.multiplicative-inverse"}（multiplicative inverse），也说$[a]$可逆。

为什么这样定义：有了它，${[a][x]=[c]}$两边乘$[b]$，就解出${[x]=[b][c]}$。边界情况：${n\ge2}$时$[0]$不可逆，$[1]$的逆元是它自己。$n=1$时${[0]=[1]}$，$[0]$反倒可逆。

::anchor{id="thm-inverse"}
**定理**　设$n$是正整数，$a$是整数。$[a]$在$\Z_n$里有乘法逆元，当且仅当${\gcd(a,n)=1}$；有的话只有一个。

读法：$[a]$可逆，恰好是$a$与$n$:term[互素]{id="math.abstract-algebra.coprime"}（coprime）的时候。

:::proof
**证明**：设${\gcd(a,n)=1}$。由:term[贝祖定理]{id="math.abstract-algebra.bezout-theorem"}（Bézout's identity，见[整除与最大公因数](lesson:math.abstract-algebra.divisibility#thm-bezout)），有整数$x,y$使${ax+ny=1}$。于是${ax\equiv1\pmod n}$，即${[a][x]=[1]}$。

反过来，设${[a][b]=[1]}$，即$n$整除$ab-1$。写${ab-1=nk}$，就有${ab+n(-k)=1}$。$a,n$的公因数都整除左边，也就整除$1$，所以$a,n$互素。

只有一个：设${[a][b]=[a][b']=[1]}$。由$\Z_n$乘法的规定和整数乘法的交换律、结合律，

$$
[b]=[b][ab']=[(ba)b']=[ba][b']=[b'].
$$
:::

模数是素数$p$时，$[1],[2],\dots,[p-1]$都可逆。素数不整除的数，都和它互素。逆元怎样求，见例 2。

### 欧拉函数

::anchor{id="def-euler-phi"}
设$n$是正整数。$\Z_n$里有:term[乘法逆元]{id="math.abstract-algebra.multiplicative-inverse"}的类的个数记作$\varphi(n)$，$\varphi$叫作:term[欧拉函数]{id="math.abstract-algebra.euler-phi"}（Euler's totient function）。由乘法逆元何时存在的那条定理，$\varphi(n)$也就是$1,2,\dots,n$里与$n$:term[互素]{id="math.abstract-algebra.coprime"}的数的个数。

为什么起名：以后数可逆的类时总要用它，它以欧拉（Leonhard Euler）命名。例如${\varphi(9)=6}$：$1,2,4,5,7,8$与$9$互素。边界情况：${\varphi(1)=1}$，素数$p$有${\varphi(p)=p-1}$。

## 几何图像

![一个圆盘等分成七个扇形，从正上方起顺时针依次标着日 [0]、一 [1]、二 [2]、三 [3]、四 [4]、五 [5]、六 [6]。每个扇形里从圆心往外排着四个数，相邻的差 7：最上面的扇形用强调色，里面是 −7、0、7、14；顺时针下一个是 −6、1、8、15，依此类推，到最后一个是 −1、6、13、20。圆盘外有一段强调色的弧形箭头，从日 [0] 顺时针绕到三 [3]，旁边写着加 [3]，三 [3] 所在的扇形颜色稍深](week-wheel.svg)

七个扇形就是$\Z_7$的七个:term[剩余类]{id="math.abstract-algebra.residue-class"}。同一个扇形里的数从里往外依次大$7$，往里、往外都还有无穷多个。整数$0,1,2,\dots$顺时针一圈圈往外排，每转一圈多$7$。加$[3]$就是顺时针转三格：每个数加$3$，正好落进顺时针数过去的第三个扇形。

## 例题

### 例 1　书号的校验位

旧式的国际标准书号 ISBN（International Standard Book Number）有 10 位。设它的各位依次是$d_1,d_2,\dots,d_{10}$，规定

$$
10d_1+9d_2+8d_3+\cdots+2d_9+d_{10}\equiv0\pmod{11}.
$$

最后一位$d_{10}$叫作校验位（check digit），它是$10$时写成 X。

(1) 一个编出来的书号，前 9 位依次是$7,2,4,2,7,0,2,3,3$。求校验位。

(2) 证明：只抄错一位，加权和就不再和$0$模$11$:term[同余]{id="math.abstract-algebra.congruence"}。

**为什么想到这么做**：(1) 前 9 位的加权和定了，$d_{10}$也就定了。(2) 看抄错一位，加权和变了多少，说明它不是$11$的倍数。

**推导**：(1) 前 9 位的加权和是

$$
70+18+32+14+42+0+8+9+6=199=18\times11+1.
$$

所以要${1+d_{10}\equiv0\pmod{11}}$，$d_{10}$只能是$10$。这个书号以 X 结尾。

(2) 设抄错的那一位权是$w$，从$d$错成了$d'$。这里${d\ne d'}$，加权和变了$w(d'-d)$。设它是$11$的倍数，即${[w][d'-d]=[0]}$。

权都在$1$到$10$之间，和$11$:term[互素]{id="math.abstract-algebra.coprime"}。所以$[w]$有:term[乘法逆元]{id="math.abstract-algebra.multiplicative-inverse"}，记作$[u]$。两边乘$[u]$，得${[d'-d]=[0]}$。

两个数字都在$0$到$10$之间。所以$d'-d$非零，绝对值又小于$11$，矛盾。

身份证号的第 18 位也用模$11$校验，前 17 位各乘一个$1$到$10$之间的权。道理和 (2) 一样，抄错一位一定查得出。校验位要有$11$种取值，数字只有$10$个，多出的那一种就写成 X。

### 例 2　仿射密码的解密

凯撒（Julius Caesar）写密信时，把每个字母换成往后第三个。把字母编号为$0$到$25$，先乘一个数再加，就是仿射密码（affine cipher）。设加密把$x$换成$11x+3$除以$26$的余数。收到密文，怎样还原？

**为什么想到这么做**：还原要从${y\equiv11x+3\pmod{26}}$里「除以$11$」，也就是乘$[11]$的:term[乘法逆元]{id="math.abstract-algebra.multiplicative-inverse"}。${\gcd(11,26)=1}$，逆元存在。像[整除与最大公因数](lesson:math.abstract-algebra.divisibility)例 1 那样，:term[辗转相除]{id="math.abstract-algebra.euclidean-algorithm"}（Euclidean algorithm）再往回代。

**推导**：辗转相除的过程是

$$
26=2\times11+4,\qquad 11=2\times4+3,\qquad 4=1\times3+1.
$$

从最后一行往回代：

$$
\begin{aligned}
1&=4-3=4-(11-2\times4)=3\times4-11\\
&=3\times(26-2\times11)-11=3\times26-7\times11.
\end{aligned}
$$

所以${[11][-7]=[1]}$，$[11]$的逆元是${[-7]=[19]}$。验算：${11\times19=209=8\times26+1}$。

${y-3\equiv11x\pmod{26}}$两边乘$19$，得到还原的规则${x\equiv19(y-3)\pmod{26}}$。例如收到 C（编号$2$），${19\times(2-3)=-19\equiv7\pmod{26}}$，原文是 H。

秦九韶 1247 年的《数书九章》求这种乘数，叫大衍求一术，用的也是辗转相除。「求一」就是求出让余数变成$1$的乘数。

## 常见误区

- 「${ac\equiv bc\pmod n}$，就能消去$c$，得${a\equiv b\pmod n}$。」不对：${2\times1\equiv2\times4\pmod6}$，可${1\not\equiv4\pmod6}$。$c$与$n$:term[互素]{id="math.abstract-algebra.coprime"}时可以消去，两边乘$[c]$的:term[乘法逆元]{id="math.abstract-algebra.multiplicative-inverse"}就行。不互素时$[c]$不可逆，就可能消不掉。
- 「$[a]$的乘法逆元就是$\bigl[\frac1a\bigr]$。」不对：:term[剩余类]{id="math.abstract-algebra.residue-class"}里装的是整数，$\frac1a$一般不是整数，没有这个类。$\Z_7$里$[3]$的逆元是$[5]$。${3\times5=15}$，除以$7$余$1$。
