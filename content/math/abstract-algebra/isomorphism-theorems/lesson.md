---
id: math.abstract-algebra.isomorphism-theorems
title: |
  同态基本定理
goal: |
  会用同态基本定理识别商群，例如证明$\R/\Z$同构于单位圆上的乘法群。
prerequisites: [math.abstract-algebra.normal-subgroups, math.complex-analysis.complex-numbers]
minutes: 25
summary: |
  群同态$\varphi$满足$G/\ker\varphi\cong\im\varphi$；$\R/\Z$同构于圆周群$S^1$。
status: reviewed
---

## 这一节要回答的问题

钢琴上的 A4 定为 440 Hz，高一个八度（octave）的 A5 是 880 Hz，音名却都是 A。音高可以一直往上走，音名升一个八度就转回原处。

把频率之比是$2^k$（$k$是整数）的两个音看成一样，剩下的是什么形状？为什么偏偏是一个圆？

## 讲解

### 圆周群

[复数与复平面](lesson:math.complex-analysis.complex-numbers#def-complex-plane)里说过，模（modulus）为$1$的复数组成以原点为圆心的单位圆。

::anchor{id="def-circle-group"}
集合${S^1=\{z\in\C:|z|=1\}}$配上复数的乘法，叫作:term[圆周群]{id="math.abstract-algebra.circle-group"}（circle group）。下面的定理说明它是:term[群]{id="math.abstract-algebra.group"}（group）。

**定理**　$S^1$对复数的乘法成:term[阿贝尔群]{id="math.abstract-algebra.abelian-group"}（abelian group）。

:::proof
**证明**：由[复数与复平面](lesson:math.complex-analysis.complex-numbers#def-exponential-form)的指数形式（exponential form），$S^1$的元素都写得成$e^{i\theta}$，$\theta$是实数。由那里[乘法的定理](lesson:math.complex-analysis.complex-numbers#thm-multiplication)，模相乘、辐角（argument）相加，所以${e^{i\alpha}e^{i\beta}=e^{i(\alpha+\beta)}}$，积仍在$S^1$里。

复数的乘法满足结合律、交换律。${1=e^{i0}}$在$S^1$里，是:term[单位元]{id="math.abstract-algebra.identity-element"}（identity element）。$e^{i\theta}$的:term[逆元]{id="math.abstract-algebra.inverse-element"}（inverse element）是$e^{-i\theta}$，也在$S^1$里。
:::

为什么起名：$S^1$里相乘就是转角相加，圆上的点像指针一样转。[子群与循环群](lesson:math.abstract-algebra.subgroups)第 1 题的选项 C 判过，它是$\C\setminus\{0\}$的:term[子群]{id="math.abstract-algebra.subgroup"}（subgroup）。

边界情况：$S^1$只对乘法成群。$1+i$是$S^1$里两个元素之和，模却是$\sqrt2$。

拓扑里把圆周写成${S^1=\{(x,y)\in\R^2:x^2+y^2=1\}}$，见[连续映射与同胚](lesson:math.topology.continuous-maps)。那是同一个圆：写${z=x+iy}$，${|z|=1}$就是${x^2+y^2=1}$。

### 把时间卷到圆上

分针一小时转一圈。从零点起过了$t$小时，分针转了$t$圈。只看它指向哪里，$t$和${t+1}$分不出来。

把钟面看成单位圆，规定${\varphi(t)=e^{2\pi it}}$。钟面上的指针顺时针转，这里换成逆时针，道理一样。由指数形式的乘法，${\varphi(s+t)=\varphi(s)\varphi(t)}$。所以$\varphi$是${(\R,+)\to S^1}$的:term[同态]{id="math.abstract-algebra.homomorphism"}（homomorphism）。

${\varphi(t)=1}$当且仅当${\cos2\pi t=1}$，即$t$是整数。所以$\varphi$的:term[核]{id="math.abstract-algebra.kernel"}（kernel）是$\Z$。${\varphi(s)=\varphi(t)}$就是${\varphi(s-t)=1}$，即${s-t\in\Z}$。两个时刻分针指向相同，恰好在相差整数个小时的时候。

$(\R,+)$是:term[阿贝尔群]{id="math.abstract-algebra.abelian-group"}，$\Z$是:term[正规子群]{id="math.abstract-algebra.normal-subgroup"}（normal subgroup）。:term[商群]{id="math.abstract-algebra.quotient-group"}（quotient group）$\R/\Z$的元素是:term[陪集]{id="math.abstract-algebra.coset"}（coset）${t+\Z}$，一个陪集就是分针指向相同的全部时刻。[等价关系与商集](lesson:math.logic-sets.equivalence-relations)第 7 题（3）证过，每个陪集里恰有一个$[0,1)$中的数。它就是钟面上的读数。

让陪集${t+\Z}$对应$\varphi(t)$。换代表元不改变指向，不同的陪集指向不同，陪集相加变成点相乘。这正是说$\R/\Z$和$S^1$:term[同构]{id="math.abstract-algebra.isomorphism"}（isomorphism）。下面对一般的同态说清这件事。

### 同态基本定理

::anchor{id="thm-first-isomorphism"}
**定理（:term[同态基本定理]{id="math.abstract-algebra.first-isomorphism-theorem"}，fundamental homomorphism theorem）**　设${\varphi:G\to H}$是:term[同态]{id="math.abstract-algebra.homomorphism"}，记${K=\ker\varphi}$。则$K$是$G$的:term[正规子群]{id="math.abstract-algebra.normal-subgroup"}，规定${\psi(aK)=\varphi(a)}$是:term[良定义]{id="math.abstract-algebra.well-defined"}的（well-defined），并且$\psi$是${G/K\to\im\varphi}$的:term[同构]{id="math.abstract-algebra.isomorphism"}。所以${G/\ker\varphi\cong\im\varphi}$。这条定理也叫第一同构定理（first isomorphism theorem）。

读法：把$\varphi$看成一样的元素粘成一个，得到的正是$\varphi$的像（image）。

:::proof
**证明**：由[正规子群与商群](lesson:math.abstract-algebra.normal-subgroups#thm-kernel-normal)里的定理，同态的:term[核]{id="math.abstract-algebra.kernel"}是正规子群，所以${K\normal G}$，$G/K$是:term[群]{id="math.abstract-algebra.group"}。记$H$的:term[单位元]{id="math.abstract-algebra.identity-element"}为$e'$。同态把:term[逆元]{id="math.abstract-algebra.inverse-element"}送到逆元（见[群同态与同构](lesson:math.abstract-algebra.homomorphisms#thm-hom-basic)），所以${\varphi(a^{-1}b)=\varphi(a)^{-1}\varphi(b)}$。再由:term[左陪集]{id="math.abstract-algebra.coset"}何时相等的[判法](lesson:math.abstract-algebra.cosets-lagrange#thm-coset-partition)，

$$
aK=bK\iff a^{-1}b\in K\iff\varphi(a)^{-1}\varphi(b)=e'\iff\varphi(a)=\varphi(b).
$$

从左往右读，$\psi$是良定义的。从右往左读，$\psi$是单射（injective）。由:term[商群]{id="math.abstract-algebra.quotient-group"}的乘法，

$$
\psi\bigl((aK)(bK)\bigr)=\psi(abK)=\varphi(ab)=\varphi(a)\varphi(b)=\psi(aK)\psi(bK),
$$

所以$\psi$是同态。像里的元素都是某个$\varphi(a)$，也就是$\psi(aK)$。所以$\psi$是满射（surjective）。
:::

上面那串等价也说明：${\varphi(a)=\varphi(b)}$，恰好在$a$、$b$落在核的同一个陪集里的时候。

记$q$为:term[自然同态]{id="math.abstract-algebra.natural-homomorphism"}（natural homomorphism）${G\to G/K}$。对每个$a$都有${\psi(q(a))=\varphi(a)}$，即${\varphi=\psi\circ q}$。每个同态都是先归类、再一一改名：$q$把元素归进陪集，$\psi$给陪集换上$H$里的名字。

为什么有用：要认出商群$G/N$是什么，就找一个核是$N$的同态，再看它的像。[群同态与同构](lesson:math.abstract-algebra.homomorphisms)例 2 的干支纪年，核有 5 个元素，像是整个$\Z_{12}$。由定理，$\Z_{60}$商掉这个核，同构于$\Z_{12}$。

边界情况：$\varphi$是单射时，核是$\{e\}$。这时定理说，$G$同构于$\varphi$的像。把$G$都送到$e'$的同态，核是整个$G$，商群只有一个元素。

### 实数模整数

::anchor{id="thm-r-mod-z"}
**推论**　${\R/\Z\cong S^1}$，:term[同构]{id="math.abstract-algebra.isomorphism"}是${t+\Z\mapsto e^{2\pi it}}$。

读法：实数轴按长为 1 的一段段卷起来，正好绕成:term[圆周群]{id="math.abstract-algebra.circle-group"}。

:::proof
**证明**：上面的${\varphi(t)=e^{2\pi it}}$是${(\R,+)\to S^1}$的:term[同态]{id="math.abstract-algebra.homomorphism"}，:term[核]{id="math.abstract-algebra.kernel"}是$\Z$。单位圆上的$e^{i\theta}$等于$\varphi\bigl(\frac\theta{2\pi}\bigr)$，所以$\varphi$是满射。由:term[同态基本定理]{id="math.abstract-algebra.first-isomorphism-theorem"}即得。
:::

角也一样：${\theta\mapsto e^{i\theta}}$是${(\R,+)\to S^1}$的满同态，核是$2\pi\Z$。所以${\R/2\pi\Z\cong S^1}$：差$2\pi$的整数倍的角算同一个，就是单位圆上的点。

整数也能这样卷。设$n$是正整数。${k\mapsto e^{2\pi ik/n}}$是${(\Z,+)\to S^1}$的同态，核是$n\Z$。

像由${k=0,1,\dots,n-1}$时的$n$个点${e^{2\pi ik/n}}$组成。由定理，$\Z_n$同构于这个$n$个元素的:term[子群]{id="math.abstract-algebra.subgroup"}。复分析里把这些点叫作$n$次:term[单位根]{id="math.complex-analysis.root-of-unity"}（root of unity）。

拓扑里，把$[0,1]$的两端粘在一起，得到和圆周:term[同胚]{id="math.topology.homeomorphism"}（homeomorphism）的空间。那里只管哪些点挨得近，这里粘的还有加法。同构写作$\cong$，拓扑的同胚不用这个记号。

## 几何图像

:::anim{component="function-plot"}
range: { x: [-2.5, 2.5], y: [-1.75, 1.25] }
functions:
  - expr: "sqrt(max(0, 1 - x^2)) + 0*sqrt(1.01 - abs(x))"
    label: |
      单位圆的上半
  - expr: "-sqrt(max(0, 1 - x^2)) + 0*sqrt(1.01 - abs(x))"
    label: |
      单位圆的下半
  - expr: "-1.5 + 0*sqrt(2.3 - abs(x))"
    label: |
      实数轴，挪到$y=-1.5$
sequences:
  - expr: "-1.5"
    n: [-2, 2]
    label: |
      整数，即核$\Z$
points:
  - { x: "s", y: "-1.5" }
  - { x: "cos(2*pi*s)", y: "sin(2*pi*s)" }
sliders:
  - name: s
    min: -2
    max: 2
    step: 0.05
    default: 0.3
    label: |
      $t$
:::

圆是$S^1$，横轴（图上写作 x）是实部，纵轴（图上写作 y）是虚部。下面的横线是实数轴，挪到了${y=-1.5}$处，线上的彩色圆点是整数，也就是:term[核]{id="math.abstract-algebra.kernel"}$\Z$。拖动滑块$t$，两个和文字同色的圆点跟着动：横线上的走到$t$，圆上的走到$e^{2\pi it}$。$t$每走过长为 1 的一段，圆上的点正好绕一圈。

![一条螺线从中心附近逆时针一圈圈往外绕，绕了两圈多，线上有一个小箭头指着逆时针方向。螺线里面是一个强调色的单位圆，圆里写着 S 右上角一个 1。螺线和向右的水平方向交于三个圆点，右边写着 t 等于 0、1、2，一条水平虚线从最外面的那点连到单位圆最右边的强调色圆点，那点旁边写着 1。螺线和向上的竖直方向交于三个圆点，上方写着 t 等于 1/4、5/4、9/4，一条竖直虚线从最外面的那点连到单位圆最上面的强调色圆点，那点旁边写着 i。左下角写着：螺线是实数轴卷起来，离中心越远 t 越大；虚线是压到单位圆上](winding.svg)

螺线是实数轴，离中心越远$t$越大。沿虚线把它压到单位圆上，就是${t\mapsto e^{2\pi it}}$。$t$取下面同一组里的值时，压到圆上的同一点：

$$
0,\ 1,\ 2\ \mapsto\ 1,\qquad \tfrac14,\ \tfrac54,\ \tfrac94\ \mapsto\ i.
$$

同一个:term[陪集]{id="math.abstract-algebra.coset"}里的数压到同一点，核$\Z$就这样被粘掉了。

## 例题

### 例 1　八度与音名

两个音的频率之比叫作音程（interval）。先升一个音程、再升一个，比相乘，所以音程组成$(\R_{>0},\times)$，$\R_{>0}$是全体正实数。

把相差整数个八度的音程看成一样，就是商掉:term[子群]{id="math.abstract-algebra.subgroup"}${\langle2\rangle=\{2^k:k\in\Z\}}$。说明${\R_{>0}/\langle2\rangle\cong S^1}$。

**为什么想到这么做**：要认出:term[商群]{id="math.abstract-algebra.quotient-group"}，就找一个:term[核]{id="math.abstract-algebra.kernel"}恰好是$\langle2\rangle$的:term[同态]{id="math.abstract-algebra.homomorphism"}。升一个八度该转一整圈，所以先取以 2 为底的对数，数出升了几个八度。

**推导**：规定${\psi(r)=e^{2\pi i\log_2r}}$。由${\log_2(rs)=\log_2r+\log_2s}$和:term[圆周群]{id="math.abstract-algebra.circle-group"}的乘法，${\psi(rs)=\psi(r)\psi(s)}$，它是同态。

${\psi(r)=1}$当且仅当$\log_2r$是整数，即${r=2^k}$。所以核是$\langle2\rangle$。单位圆上的$e^{i\theta}$等于$\psi\bigl(2^{\theta/2\pi}\bigr)$，所以$\psi$是满射。由:term[同态基本定理]{id="math.abstract-algebra.first-isomorphism-theorem"}，${\R_{>0}/\langle2\rangle\cong S^1}$。

升一个八度，$\psi$转一整圈；升半个八度，转半圈。取定 A4 作起点，每个音对应它和 A4 的频率之比。一个音名，就是同一个:term[陪集]{id="math.abstract-algebra.coset"}里的全部音，它们对着圆上的同一点。

十二平均律（twelve-tone equal temperament）的半音（semitone）是$2^{1/12}$，$\psi$把它转$30^\circ$。12 个音名正是上面${n=12}$时的 12 个点。[循环群的子群](lesson:math.abstract-algebra.cyclic-groups)把它们排在钟面上。

## 常见误区

- 「$G/\ker\varphi$:term[同构]{id="math.abstract-algebra.isomorphism"}于$H$。」不对：它同构于$\varphi$的像，$\varphi$不是满射时像比$H$小。${\Z_4\to\Z_8}$的${[a]_4\mapsto[2a]_8}$是:term[同态]{id="math.abstract-algebra.homomorphism"}，:term[核]{id="math.abstract-algebra.kernel"}只有$[0]_4$。$\Z_4$商掉它还有 4 个元素，$\Z_8$却有 8 个。
- 「$\R/\Z$就是$[0,1)$。」不对：$[0,1)$只是一组代表元，对普通的加法不封闭。:term[商群]{id="math.abstract-algebra.quotient-group"}里${(0.6+\Z)+(0.7+\Z)=1.3+\Z}$，这个:term[陪集]{id="math.abstract-algebra.coset"}的代表元要取$0.3$，绕回去了。
