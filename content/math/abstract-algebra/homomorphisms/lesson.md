---
id: math.abstract-algebra.homomorphisms
title: |
  群同态与同构
goal: |
  会判断映射是不是群同态，求它的核与像，并判断两个群是否同构。
prerequisites: [math.abstract-algebra.subgroups, math.logic-sets.composition-inverse]
minutes: 30
summary: |
  同态保持运算，核只有单位元时是单射；双射的同态是同构。
status: reviewed
---

## 这一节要回答的问题

电子计算器普及以前，工程师算乘除常用计算尺（slide rule）。尺上刻的是对数刻度，把两段长度接起来，读出的却是两个数的积。

「加」凭什么能代替「乘」？正方形的 4 个旋转、长方形的 4 个:term[对称]{id="math.abstract-algebra.symmetry"}（symmetry），各组成一个有 4 个元素的:term[群]{id="math.abstract-algebra.group"}（group）。这两个群算不算一样？

## 讲解

### 把乘法变成加法

计算尺上，数$x$刻在离左端$c\lg x$远的地方，$c$是取定的长度。由${\lg(xy)=\lg x+\lg y}$，两段长度接起来，正好落在$xy$的刻度上，见几何图像。

记全体正实数为$\R_{>0}$。用:term[群]{id="math.abstract-algebra.group"}的话说，$\lg$把$(\R_{>0},\times)$的乘法变成了$(\R,+)$的加法。

${n\mapsto(-1)^n}$把$(\Z,+)$送到$(\{1,-1\},\times)$。「奇数加奇数是偶数」，就是${(-1)(-1)=1}$。

### 群同态

::anchor{id="def-homomorphism"}
设$G$、$H$是:term[群]{id="math.abstract-algebra.group"}，${\varphi:G\to H}$是映射（map）。若对任意$a,b\in G$都有${\varphi(ab)=\varphi(a)\varphi(b)}$，就说$\varphi$是:term[群同态]{id="math.abstract-algebra.homomorphism"}（group homomorphism），简称同态。左边的积在$G$里算，右边的积在$H$里算。

为什么这样定义：先在$G$里算再送过去，和先送过去再在$H$里算，结果一样。这样就能拿$H$的运算替$G$算。边界情况：把$G$的元素都送到$H$的:term[单位元]{id="math.abstract-algebra.identity-element"}（identity element），也是同态。

::anchor{id="thm-hom-basic"}
**定理**　设${\varphi:G\to H}$是同态，$e$、$e'$分别是$G$、$H$的单位元，$a\in G$，$k$是整数。则${\varphi(e)=e'}$，${\varphi(a^{-1})=\varphi(a)^{-1}}$，${\varphi(a^k)=\varphi(a)^k}$。

读法：同态把单位元送到单位元，把:term[逆元]{id="math.abstract-algebra.inverse-element"}（inverse element）送到逆元，把幂送到幂。对数里，这就是${\lg1=0}$、${\lg\frac1x=-\lg x}$和${\lg x^k=k\lg x}$。

:::proof
**证明**：${\varphi(e)\varphi(e)=\varphi(ee)=\varphi(e)=\varphi(e)e'}$。由[消去律](lesson:math.abstract-algebra.groups#thm-cancellation)（cancellation law），${\varphi(e)=e'}$。

又${\varphi(a)\varphi(a^{-1})=\varphi(aa^{-1})=e'}$，同样${\varphi(a^{-1})\varphi(a)=e'}$。由[逆元只有一个](lesson:math.abstract-algebra.groups#thm-unique)，${\varphi(a^{-1})=\varphi(a)^{-1}}$。

$k=0$时就是${\varphi(e)=e'}$。$k>0$时对$k$归纳，递推一步是${\varphi(a^{k+1})=\varphi(a^ka)=\varphi(a)^k\varphi(a)=\varphi(a)^{k+1}}$。$k<0$时，令$m=-k$。由[幂的定义](lesson:math.abstract-algebra.subgroups#def-power)，${\varphi(a^k)=\varphi\bigl((a^{-1})^m\bigr)=\varphi(a^{-1})^m}$，它等于${\bigl(\varphi(a)^{-1}\bigr)^m=\varphi(a)^k}$。
:::

### 核与像

::anchor{id="def-kernel"}
设${\varphi:G\to H}$是:term[同态]{id="math.abstract-algebra.homomorphism"}，$e'$是$H$的:term[单位元]{id="math.abstract-algebra.identity-element"}。集合${\ker\varphi=\{a\in G:\varphi(a)=e'\}}$叫作$\varphi$的:term[核]{id="math.abstract-algebra.kernel"}（kernel）。$\varphi$的像集（range）$\varphi(G)$也记作$\im\varphi$，叫作$\varphi$的像（image）。

为什么起名：核里的元素都被$\varphi$看成单位元，像是$\varphi$取到的元素。${n\mapsto(-1)^n}$的核是全体偶数，$\lg$的核只有$1$。边界情况：把$G$都送到$e'$的同态，核是整个$G$。像是整个$H$时，$\varphi$是满射（surjective）。

::anchor{id="thm-kernel-image"}
**定理**　设${\varphi:G\to H}$是同态，则${\ker\varphi\le G}$，${\varphi(G)\le H}$。

读法：同态的核、像都是:term[子群]{id="math.abstract-algebra.subgroup"}（subgroup）。

:::proof
**证明**：由${\varphi(e)=e'}$，$e\in\ker\varphi$，$e'\in\varphi(G)$，两者都不空。对$a,b\in G$，由同态的定义和${\varphi(b^{-1})=\varphi(b)^{-1}}$，

$$
\varphi(ab^{-1})=\varphi(a)\varphi(b)^{-1}.
$$

${a,b\in\ker\varphi}$时右边是$e'$，所以${ab^{-1}\in\ker\varphi}$。$\varphi(a)$、$\varphi(b)$是像里任意两个元素，右边等于$\varphi(ab^{-1})$，也在像里。由[子群判别](lesson:math.abstract-algebra.subgroups#thm-subgroup-test)即得。
:::

::anchor{id="thm-kernel-injective"}
**定理**　同态${\varphi:G\to H}$是单射（injective），当且仅当${\ker\varphi=\{e\}}$。

读法：同态是不是单射，只看哪些元素被送到单位元。

:::proof
**证明**：设$\varphi$是单射。只有$e$被送到$e'$，所以${\ker\varphi=\{e\}}$。反过来，设${\ker\varphi=\{e\}}$，${\varphi(a)=\varphi(b)}$。则${\varphi(ab^{-1})=\varphi(a)\varphi(b)^{-1}=e'}$，所以${ab^{-1}=e}$，${a=b}$。
:::

[单射、满射与双射](lesson:math.logic-sets.injective-surjective)第 8 题对保持加法的映射说过这个道理。$\lg$的核只有$1$，所以不同的正数对数不同，对数表查得回去。

### 同构

::anchor{id="def-isomorphism"}
双射（bijective）的:term[同态]{id="math.abstract-algebra.homomorphism"}叫作:term[同构]{id="math.abstract-algebra.isomorphism"}（isomorphism）。有$G\to H$的同构时，说$G$与$H$同构，记作${G\cong H}$。

为什么这样定义：同构只是把$G$的元素一一改个名字，群表（group table）改名以后一格不差。$\lg$是${(\R_{>0},\times)\to(\R,+)}$的同构，它的逆映射（inverse map）是${x\mapsto10^x}$。

边界情况：${n\mapsto2n}$是${(\Z,+)\to(2\Z,+)}$的同构，而偶数只是整数的一部分。

[群的定义](lesson:math.abstract-algebra.groups)例 2 涨跌幅的:term[群]{id="math.abstract-algebra.group"}$(G,*)$也是一例，这里${G=(-1,+\infty)}$。${a\mapsto1+a}$是${G\to\R_{>0}}$的双射，又有${1+a*b=(1+a)(1+b)}$，所以它是同构。涨跌幅的合成，换个名字就是价格倍数的相乘。

::anchor{id="thm-iso-inverse"}
**定理**　(1) 同构${\varphi:G\to H}$的逆映射$\varphi^{-1}$也是同构。(2) 同态${\varphi:G\to H}$与${\psi:H\to K}$的复合（composition）$\psi\circ\varphi$是同态，两个都是同构时，复合也是同构。

:::proof
**证明**：(1) 由[双射的复合与逆的那条定理](lesson:math.logic-sets.composition-inverse#thm-inverse-composite)，$\varphi^{-1}$是双射。任取${x,y\in H}$，记${a=\varphi^{-1}(x)}$，${b=\varphi^{-1}(y)}$。由${\varphi(ab)=\varphi(a)\varphi(b)=xy}$，得${\varphi^{-1}(xy)=ab}$，正是$\varphi^{-1}(x)\varphi^{-1}(y)$。

(2) 对$a,b\in G$，

$$
\psi\bigl(\varphi(ab)\bigr)=\psi\bigl(\varphi(a)\varphi(b)\bigr)=\psi\bigl(\varphi(a)\bigr)\psi\bigl(\varphi(b)\bigr).
$$

由同一条定理，双射的复合是双射。
:::

所以「同构」可以像「相等」一样用：

- ${G\cong G}$，用恒等映射（identity map）。
- ${G\cong H}$时${H\cong G}$。
- ${G\cong H}$、${H\cong K}$时${G\cong K}$。

### 同构保持什么

::anchor{id="thm-iso-invariants"}
**定理**　设${\varphi:G\to H}$是:term[同构]{id="math.abstract-algebra.isomorphism"}。(1) 对每个$g\in G$，$\varphi(g)$与$g$的:term[阶]{id="math.abstract-algebra.element-order"}（order of an element）相同，即${\ord(\varphi(g))=\ord(g)}$，无限阶的送到无限阶的。(2) $G$是:term[阿贝尔群]{id="math.abstract-algebra.abelian-group"}（abelian group），当且仅当$H$是阿贝尔群。

读法：同构不改变元素的阶，也不改变能不能交换。

:::proof
**证明**：(1) 对整数$k$，${\varphi(g)^k=\varphi(g^k)}$。它等于$e'$，当且仅当$g^k$在:term[核]{id="math.abstract-algebra.kernel"}里。$\varphi$是单射，核是$\{e\}$，所以这又当且仅当${g^k=e}$。使幂等于:term[单位元]{id="math.abstract-algebra.identity-element"}的正整数，两边是同一批，阶就相同。

(2) 设$G$是阿贝尔群。$H$的元素都能写成$\varphi(a)$，并且

$$
\varphi(a)\varphi(b)=\varphi(ab)=\varphi(ba)=\varphi(b)\varphi(a).
$$

反过来，对同构$\varphi^{-1}$用同样的论证。
:::

由 (1)，$\varphi$把阶为$n$的元素一一送到阶为$n$的元素，同构的两个:term[群]{id="math.abstract-algebra.group"}各种阶的元素一样多。要说明两个群不同构，就找一样不同的：元素个数、能不能交换、某种阶的元素个数。

### 循环群的分类

::anchor{id="thm-cyclic-classification"}
**定理（:term[循环群]{id="math.abstract-algebra.cyclic-group"}（cyclic group）的分类）**　设循环群${G=\langle g\rangle}$。若$g$的:term[阶]{id="math.abstract-algebra.element-order"}是$n$，则${[k]\mapsto g^k}$是${\Z_n\to G}$的:term[同构]{id="math.abstract-algebra.isomorphism"}；若$g$是无限阶的，则${k\mapsto g^k}$是${\Z\to G}$的同构。

读法：有$n$个元素的循环群都同构于$\Z_n$，无限的循环群都同构于$\Z$。

:::proof
**证明**：设${\ord(g)=n}$。由[幂的运算律](lesson:math.abstract-algebra.subgroups#thm-power-laws)，${g^k=g^l}$当且仅当${g^{k-l}=e}$。由[阶的定理](lesson:math.abstract-algebra.subgroups#thm-order)，这又当且仅当${n\mid k-l}$，即${[k]=[l]}$。

从右往左读，规定${[k]\mapsto g^k}$不依赖代表元，是:term[良定义]{id="math.abstract-algebra.well-defined"}的（well-defined）。从左往右读，它是单射。$G$的元素都是$g$的幂，所以它是满射。由${g^{k+l}=g^kg^l}$，它是:term[同态]{id="math.abstract-algebra.homomorphism"}。

$g$是无限阶的时，由同一条定理，各个$g^k$两两不同，$k\mapsto g^k$是单射，其余同上。
:::

## 几何图像

![两把横放的尺子上下紧贴，都刻着对数刻度 1 到 10，越往右刻度越密。下尺从左端起刻着 1、2、3 直到 10；上尺往右错开了一段，它的 1 正对着下尺的 2，它的 3 正对着下尺的 6，这两对刻度和数字用强调色。下尺下方有两段相接的括线，从下尺的 1 到 2 标着 lg 2，从 2 到 6 标着 lg 3；再下面一段长括线从 1 到 6，标着 lg 2 加 lg 3 等于 lg 6。上尺左边写着上尺，下尺右边写着下尺](slide-rule.svg)

两把尺子都刻着对数刻度：数$x$离尺子左端的距离与$\lg x$成正比。上尺的 1 对准下尺的 2，上尺就往右挪了$\lg2$。上尺上 1 到 5 的每个刻度$x$，都对着下尺的$2x$，例如 3 对着 6。

:term[同态]{id="math.abstract-algebra.homomorphism"}$\lg$把「乘以 2」变成了「往右挪$\lg2$」。它把:term[逆元]{id="math.abstract-algebra.inverse-element"}送到逆元，所以「除以 2」就是往左挪$\lg2$。

## 例题

### 例 1　正方形的旋转和长方形的对称

正方形的 4 个旋转，长、宽不相等的长方形的 4 个:term[对称]{id="math.abstract-algebra.symmetry"}，各在复合下组成一个:term[群]{id="math.abstract-algebra.group"}。后者是不动、转$180^\circ$和沿两条对称轴的翻折。两个群都有 4 个元素，它们:term[同构]{id="math.abstract-algebra.isomorphism"}吗？

**为什么想到这么做**：元素个数分不出它们。同构不改变元素的:term[阶]{id="math.abstract-algebra.element-order"}，就比一比各有几个阶为$4$的元素。

**推导**：正方形转$90^\circ$要连做 4 次才回到原样，阶是$4$。长方形的 3 个非:term[单位元]{id="math.abstract-algebra.identity-element"}，各做两次就回到原样，阶都是$2$。

假如有同构$\varphi$从前者到后者，由同构保持阶的定理，转$90^\circ$的像的阶也是$4$。可后者没有阶为$4$的元素，所以两个群不同构。

水分子$\mathrm{H_2O}$的 4 个对称操作是不动、绕对称轴转$180^\circ$和两个镜面反射。它们也是每个做两次就回到原样，同理和正方形的旋转不同构。

### 例 2　干支纪年和生肖

干支纪年把十个天干和十二个地支依次配对，60 年一轮。生肖跟着地支走，12 年一轮。

把一轮里的年份依次记作$\Z_{60}$的$[0]_{60},[1]_{60},\dots,[59]_{60}$，甲子年是$[0]_{60}$。生肖从鼠起依次记作$\Z_{12}$的元素，鼠是$[0]_{12}$。规定${\varphi([k]_{60})=[k]_{12}}$，验证$\varphi$是:term[良定义]{id="math.abstract-algebra.well-defined"}的:term[同态]{id="math.abstract-algebra.homomorphism"}，求它的:term[核]{id="math.abstract-algebra.kernel"}与像。

**为什么想到这么做**：同一类的代表元相差$60$的倍数，要看差是不是也是$12$的倍数。核就是一轮里的鼠年。

**推导**：设${[k]_{60}=[l]_{60}}$，则${60\mid k-l}$。由${12\mid60}$，得${12\mid k-l}$，即${[k]_{12}=[l]_{12}}$。所以$\varphi$是良定义的。又${\varphi([k]_{60}+[l]_{60})=[k+l]_{12}=[k]_{12}+[l]_{12}}$，它是同态。

核是代表元为$12$的倍数的那些类：

$$
\ker\varphi=\{[0]_{60},[12]_{60},[24]_{60},[36]_{60},[48]_{60}\}.
$$

一轮 60 年里恰有 5 个鼠年：甲子、丙子、戊子、庚子、壬子。像是整个$\Z_{12}$，每个生肖都轮得到。核不只有:term[单位元]{id="math.abstract-algebra.identity-element"}，$\varphi$不是单射：只知道生肖，推不出是一轮里的哪一年。

## 常见误区

- 「映射把:term[单位元]{id="math.abstract-algebra.identity-element"}送到单位元，就是:term[同态]{id="math.abstract-algebra.homomorphism"}。」不对：${(\R_{>0},\times)\to(\R,+)}$的${x\mapsto x-1}$把 1 送到 0，却不是同态。$2\times2=4$被送到 3，而 2 的像加两次是 2。
- 「两个:term[群]{id="math.abstract-algebra.group"}的元素一样多，就:term[同构]{id="math.abstract-algebra.isomorphism"}。」不对：例 1 的两个群都有 4 个元素，却不同构。两个:term[循环群]{id="math.abstract-algebra.cyclic-group"}元素一样多时，倒是一定同构，见循环群的分类。
- 「:term[核]{id="math.abstract-algebra.kernel"}只有单位元，同态就是同构。」不对：这只说明它是单射，还要满射。${(\Z,+)\to(\Z,+)}$的${n\mapsto3n}$，核是$\{0\}$，像却只有 3 的倍数。
