---
id: math.representation-theory.spherical-harmonics-so3
title: |
  SO(3) 的表示与球谐函数
goal: |
  会把球谐函数看成$\SO(3)$的不可约表示的基，并说明为什么这里只出现整数的角动量。
prerequisites: [math.representation-theory.su2-representations, physics.quantum-mechanics.symmetries]
minutes: 95
summary: |
  球面上每个非负整数$l$的不可约表示恰有一份，基是$Y_l^m$。
status: reviewed
---

## 这一节要回答的问题

天空里有大爆炸留下的微波。除掉地球自己运动带来的那一份，各个方向的温度只差十万分之几。把剩下的花样照粗细拆开，最粗的一层是五个数。

设想两个小组拿同一张天图来算，一组以银河系的北极为北极，一组以地球的北极为北极。算出来的五个数，一个也对不上。不许去转天图，光看这五个数和那五个数，怎样看出他们量的会不会是同一片天？

## 讲解

### 一支箭头，三个数

先看更简单的花样。设球面上的点是$(x,y,z)$，温度是${p_xx+p_yy+p_zz}$，三个系数是常数。它一边热，正对面冷。

把三个系数排成向量$\vb p$，在方向$\uv n$上，温度就是点积（dot product）$\vb p\cdot\uv n$。最热的方向，正是$\vb p$指的方向。

把这张花样整个转一下，转动写成矩阵$R$。新的花样在$\uv n$处的值，要到转以前的位置$R^{-1}\uv n$去找。转动不改变点积，所以

$$
\vb p\cdot(R^{-1}\uv n)=(R\vb p)\cdot\uv n .
$$

花样转了，三个系数排成的箭头跟着转，不多也不少。换一套坐标轴，三个数一般都变，箭头还是那一支，长度也没有变。

这种花样由$z$和$x\pm iy$配成。它们各乘一个常数，就是[球谐函数](lesson:math.pde.spherical-harmonics#def-spherical-harmonic)（spherical harmonic）$Y_1^0$、$Y_1^{\pm1}$。所以${l=1}$的三个数，换个写法，就是一支箭头的三个分量。

天空最粗的那五个数，是${l=2}$的系数。五个数排不成空间里的箭头。那么有两件事要问：

- 换轴的时候，五个数是全搅在一起，还是分成两伙，各搅各的？
- 有没有一样东西，像箭头的长度那样，怎样换轴都不变？

### 花样跟着球转

先把「花样跟着球转」写成式子。[有限集上的函数](lesson:math.representation-theory.representations#def-function-representation)已经有现成的写法，换成球面，照抄就行。

::anchor{id="def-sphere-representation"}
设$f$是单位球面上的连续函数，取复数值，${R\in\SO(3)}$。规定${(R\cdot f)(\uv n)=f(R^{-1}\uv n)}$，叫作:term[旋转群]{id="math.representation-theory.rotation-group"}（rotation group）在球面函数上的作用（action on functions on the sphere）。设$W$是这些函数组成的有限维子空间，不是$\{0\}$。如果每个$R$都把$W$里的函数变成$W$里的函数，就说$W$是有限维的:term[不变子空间]{id="math.representation-theory.invariant-subspace"}（invariant subspace），$\SO(3)$在$W$上得到一个:term[表示]{id="math.representation-theory.representation"}（representation）。

读法：想知道转过以后$\uv n$处是多少，就倒转回去，查原来那里是多少。量子力学的[转动算符](lesson:physics.quantum-mechanics.symmetries#def-rotation-operator)（rotation operator），用的也是这条式子。

为什么要挑出有限维的$W$：全体连续函数是无穷维的，不合表示的定义。只要找到一批函数，怎样转都不出这一批，就能照表示来研究。

边界情况：

- 常数的倍数是一维的不变子空间，怎样转都不动。
- $z$的倍数不是。把球转$90^\circ$，它就能变成$x$。
- ${l=1}$的三个函数张成的三维空间是。它就是箭头。

先后相乘的规矩，和有限集上的核法一样。换轴也用不着另外讲。把三根轴一起用$R$转过去，拿新轴读原来的花样，读到的正是旧轴下的$R^{-1}\cdot f$。轴往前转，和花样往回转，是一回事。

后面要拆这个表示，也要找不变的长度，先备好两件事。

一件是内积（inner product）。取${\langle f,g\rangle=\oint\overline f\,g\,\dd a}$，在单位球面上按面积积分。转动不改变面积，所以${\langle R\cdot f,R\cdot g\rangle=\langle f,g\rangle}$。$W$带着它，是:term[酉表示]{id="math.representation-theory.unitary-representation"}（unitary representation）。

另一件是连续，$\SU(2)$的分类定理说的就是连续的表示。球面有界又是闭的，连续函数在上面一致连续（uniformly continuous）。所以$R$变一点点，$R\cdot f$处处只变一点点。取一组正交规范基（orthonormal basis）写成矩阵，里面的数都是内积，也就只变一点点。

### 次数挡住了去路

${l=1}$的三个，怎样转都不出去。${l=2}$的五个呢？

记$H_l$为${Y_l^{-l},\dots,Y_l^l}$的全体线性组合。它们正交规范，所以$H_l$是$2l+1$维的。

[调和多项式的那条定理](lesson:math.pde.spherical-harmonics#thm-harmonic-polynomials)给了它另一副面孔。取$l$次齐次（homogeneous）调和（harmonic）多项式，只看单位球面上的值，得到的就是$H_l$。这副面孔里没有提到$z$轴。

::anchor{id="thm-hl-invariant"}
**定理**　设${l=0,1,2,\dots}$，$H_l$是全体$l$次齐次调和多项式在单位球面上的值。对每个${R\in\SO(3)}$，$f$在$H_l$里，$R\cdot f$也在$H_l$里。

:::proof
**证明**：设$f$是多项式$h(\vb r)$在球面上的值。$R\cdot f$就是$h(R^{-1}\vb r)$在球面上的值。$R^{-1}\vb r$的三个分量都是坐标的一次式，所以换进去以后仍是$l$次齐次多项式。

还要看它调和不调和。记${A=R^{-1}}$，${\vb r'=A\vb r}$。由链式法则（chain rule），对$x$、$y$、$z$各求两次偏导数再相加，得到

$$
\Delta\bigl(h(A\vb r)\bigr)=\sum_{j,k}\Bigl(\sum_iA_{ji}A_{ki}\Bigr)\pdv{^2h}{x'_j\,\partial x'_k} .
$$

$A$是正交矩阵（orthogonal matrix），两行的点积在${j=k}$时是 1，否则是 0。所以右边就是$\Delta h$在$A\vb r$处的值，是 0。
:::

读法：转动把三根轴搅在一起，可是数次数、求$\Delta$，都不管哪根是哪根。所以谁也出不了自己的$l$。例如$3z^2-1$转到$x$轴上，成了$3x^2-1$，仍是那五个的组合。

边界情况：丢掉「调和」，六个二次单项式张成的空间，照样怎样转都不出去。可是里面藏着$x^2+y^2+z^2$，它在球面上是常数，自己就留得住。所以那六维拆得开，拆成${1+5}$。

### 只看绕一根轴

剩下的五维，还能不能再拆？要是能拆成两份，天空的五个数就分成两伙，各有各的「长度」。

[只看绕$z$轴](lesson:math.representation-theory.su2-representations#thm-weights-determine)就够。转$\alpha$，经度$\varphi$换成${\varphi-\alpha}$。$Y_l^m$里和经度有关的，只有$e^{im\varphi}$这个因子。所以

$$
R_z(\alpha)\cdot Y_l^m=e^{-im\alpha}\,Y_l^m .
$$

$Y_l^m$的:term[权]{id="math.representation-theory.weight"}（weight）就是$m$。从$-l$到$l$，每个整数恰好出现一次。这正是一架梯子的样子。

::anchor{id="thm-hl-irreducible"}
**定理**　$\SO(3)$在$H_l$上的:term[表示]{id="math.representation-theory.representation"}（representation）是:term[不可约表示]{id="math.representation-theory.irreducible-representation"}（irreducible representation）。接在:term[二重覆盖]{id="math.representation-theory.double-cover"}（double cover）${\Phi:\SU(2)\to\SO(3)}$后面，它和:term[自旋$j$的表示]{id="math.representation-theory.spin-j-representation"}（spin-$j$ representation）$V_j$在${j=l}$时:term[等价]{id="math.representation-theory.equivalent-representations"}（equivalent）。$\SO(3)$的每个连续有限维不可约表示，都恰好和${H_0,H_1,H_2,\dots}$中的一个等价。

:::proof
**证明**：让${U\in\SU(2)}$照$\Phi(U)$去转函数，$H_l$就成了它的连续表示。$e^{\alpha s_z}$对应的是绕$z$轴转$\alpha$。所以权从$-l$到$l$，各出现一次。

拆开以后，$V_j$的份数是权$j$的次数减去权$j+1$的次数，见[数权的那条定理](lesson:math.representation-theory.su2-representations#thm-weights-determine)。只有${j=l}$时得 1，别的都得 0。所以它等价于$V_l$，不可约。

$\Phi$是满射，所以对$\SU(2)$不变和对$\SO(3)$不变是一回事。$H_l$作为$\SO(3)$的表示，也就不可约。最后，$\SO(3)$的连续有限维不可约表示[恰好是${V_0,V_1,V_2,\dots}$](lesson:math.representation-theory.su2-representations#thm-su2-classification)，见那条定理后面的一段。
:::

读法：五个数拆不成两伙。$V_l$原来写在两个复变量的多项式上，看不见摸不着，现在画在球面上了。

量子力学早就走到过这里。看转动在$H_l$上[起步的速度](lesson:math.representation-theory.su2-representations#thm-derived-representation)，乘上$i\hbar$。绕三根轴的三个，就是[角动量算符](lesson:physics.quantum-mechanics.symmetries#thm-angular-momentum-generates)（angular momentum operator）的三个分量。

它们在$Y_l^m$上[升降的系数](lesson:physics.quantum-mechanics.angular-momentum#thm-orbital-angular-momentum)，和分类定理里那架梯子一字不差，连正负号都配好了。

所以$Y_l^m$不只是一组基，还正好是梯子上的$\ket{l,m}$。用$l$、$m$给原子里的状态编号，就是在说它属于哪个不可约表示，又排在第几级。

### 整数一个不缺

$\SO(3)$能用的$V_l$，都在球面上露了面。会不会有的露面两次？会不会还有别的，藏在更复杂的函数里？

担心的是两种花样。一种斜着躺在$H_1$和$H_2$中间，两边都沾一点，转起来却自己留得住。一种根本不是多项式，哪个$H_l$里都没有它。

办法是给每个$l$配一张筛子，只让$l$的那一份漏下来。拿一块拆不开的花样逐张去筛，看它在哪几张下面有东西。结果会是恰好一张。

::anchor{id="thm-sphere-decomposition"}
**定理**　(1) 次数不超过$N$的多项式在单位球面上的值，全体是直和（direct sum）${H_0\oplus H_1\oplus\dots\oplus H_N}$。(2) 单位球面上连续函数的每个有限维:term[不变子空间]{id="math.representation-theory.invariant-subspace"}（invariant subspace），都是若干个不同的$H_l$的直和。

:::proof
**证明**：(1) [球谐函数](lesson:math.pde.spherical-harmonics)第 5 题（3）证过，这样的函数都是${l\le N}$的$Y_l^m$的组合。不同的$Y_l^m$正交，所以写法只有一种。

(2) 用两件事。

其一，从$f$里取出$l$的一份，${P_lf=\sum_m\langle Y_l^m,f\rangle Y_l^m}$。这一步和转动能换先后。因为对每个${h\in H_l}$，

$$
\langle h,P_l(R\cdot f)\rangle=\langle R^{-1}\cdot h,f\rangle=\langle R^{-1}\cdot h,P_lf\rangle=\langle h,R\cdot P_lf\rangle ,
$$

中间一步用了$R^{-1}\cdot h$还在$H_l$里。

其二，连续函数$f$的每一份$P_lf$都是 0，$f$就是 0。球面上的连续函数能用多项式一致地逼近，这里不证。现在$f$和每个多项式都正交，所以${\langle f,f\rangle=\langle f,f-q\rangle}$对每个多项式$q$成立。$q$越来越靠近$f$，右边要多小有多小，所以左边是 0。

现在设$W$是有限维的不变子空间。接在$\Phi$后面，它是$\SU(2)$的连续:term[表示]{id="math.representation-theory.representation"}（representation），[完全可约](lesson:math.representation-theory.su2-representations#thm-su2-completely-reducible)。设$U$是拆出来的不可约的一份，和$V_j$:term[等价]{id="math.representation-theory.equivalent-representations"}（equivalent）。

由其二，总有一个$l$使$P_l$在$U$上不是零映射。它和转动能换先后，两边都不可约，由:term[舒尔引理]{id="math.representation-theory.schur-lemma"}（Schur's lemma）[那条定理](lesson:math.representation-theory.schur-lemma#thm-schur)，它可逆。所以$U$和$H_l$等价，两个编号相同，就是$j$。换成别的$l$，得到的都是零映射。

任取${g\in U}$。${g-P_jg}$的每一份都是 0，由其二，${g=P_jg}$，它在$H_j$里。$U$和$H_j$维数相同，所以${U=H_j}$。不同的两份只有公共元素 0，所以是不同的$H_l$。
:::

读法：转动搬得动的、有限维的花样，只有这些$H_l$和它们的拼盘。每个非负整数$l$恰好一份。

足够光滑的函数，也能[写成各个$l$的一份一份之和](lesson:math.pde.spherical-harmonics#thm-sh-expansion)，不过一般要无穷多份。

半整数的一个也没有，理由现在一句话就说得完。绕任何一根轴转满一圈，球面上的每一点都回到原处，函数的值当然也回来。半整数的$V_j$转一圈却要[变号](lesson:math.representation-theory.su2-representations#thm-half-integer-not-so3)。

量子力学的[角动量算符](lesson:physics.quantum-mechanics.angular-momentum)第 6 题走得更远：就算准许函数转一圈变号，${l=\frac12}$的梯子也搭不成。那里只算了$\frac12$。这里的函数都写在球面上，转一圈必定回来，所有的半整数就一次说完。:term[自旋]{id="physics.quantum-mechanics.spin"}（spin）$\frac12$不可能是球面上的某种花样。

### 新的五个数怎样由旧的来

一组有五个数，另一组也有五个数，中间隔着一个五阶矩阵。给它起个名字，半整数的也一起说。

::anchor{id="def-rotation-matrix-elements"}
设$j$是$0,\frac12,1,\dots$中的一个。在:term[自旋$j$的表示]{id="math.representation-theory.spin-j-representation"}（spin-$j$ representation）里取定一个:term[不变内积]{id="math.representation-theory.invariant-inner-product"}（invariant inner product）。$\ket{j,m}$是:term[权]{id="math.representation-theory.weight"}为$m$的正交规范基，相位照升降的系数都不为负来配。对${U\in\SU(2)}$，由${U\ket{j,m}=\sum_{m'}D^j_{m'm}(U)\ket{j,m'}}$定出的$2j+1$阶矩阵$D^j(U)$，叫作:term[维格纳$D$矩阵]{id="math.representation-theory.wigner-d-matrix"}（Wigner D-matrix）。

读法：第$m$列说的是，原来在$m$这一级的状态，转过以后各级占多少。

$j$是整数时，$U$和$-U$给出同一个矩阵。所以可以改用转动来编号，写成$D^l(R)$。放到球面上，它管的就是

$$
R\cdot Y_l^m=\sum_{m'}D^l_{m'm}(R)\,Y_l^{m'} .
$$

为什么要配好相位：同一个权的基向量，乘上模为 1 的数还是正交规范的。相位不说定，矩阵就定不下来。只剩一个公共的相位没有定，它不影响矩阵。不变内积也只差一个正的倍数，换一个，矩阵不变。

一组的系数是$a_{lm}$，花样就是${f=\sum a_{lm}Y_l^m}$。转过以后，新的系数是

$$
a'_{lm'}=\sum_mD^l_{m'm}(R)\,a_{lm} .
$$

右边只有同一个$l$的。求和里没有别的$l$，这就是$H_l$留得住的意思。

边界情况：绕$z$轴转$\alpha$时，矩阵是对角的，对角线上是$e^{-im\alpha}$。这时每个数只变相位，大小不变。两组只要北极相同，经度从哪里量起不要紧。

北极一动，就搅起来了，拿${l=1}$写开来看。绕$y$轴转$\beta$，北极转到$(\sin\beta,0,\cos\beta)$。花样$z$就成了${z\cos\beta+x\sin\beta}$。

再换回球谐函数，${z=\sqrt{\frac{4\pi}3}\,Y_1^0}$，${x=\sqrt{\frac{2\pi}3}\,(Y_1^{-1}-Y_1^1)}$。代进去，就是中间的一列。里面一正一负，是从$x$的这条式子里来的。另外两列照样算。

行和列都从${m=1}$排到${m=-1}$。记${c=\cos\beta}$，${s=\sin\beta}$，结果是

$$
D^1=\begin{pmatrix}\frac{1+c}2&-\frac s{\sqrt2}&\frac{1-c}2\\[6pt] \frac s{\sqrt2}&c&-\frac s{\sqrt2}\\[6pt] \frac{1-c}2&\frac s{\sqrt2}&\frac{1+c}2\end{pmatrix}.
$$

正中间的一格是$\cos\beta$，也就是勒让德多项式（Legendre polynomial）$P_1(\cos\beta)$。这不是巧合。

::anchor{id="thm-d00-legendre"}
**定理**　设$l$是非负整数，${R\in\SO(3)}$，$\beta$是$z$轴和转过以后的$z$轴$R\uv z$的夹角。则${D^l_{00}(R)=P_l(\cos\beta)}$。

:::proof
**证明**：看${R\cdot Y_l^0=\sum_{m'}D^l_{m'0}(R)Y_l^{m'}}$在北极$\uv z$处的值。${m'\ne0}$的$Y_l^{m'}$含有因子$\sin\theta$，在北极是 0。右边只剩$D^l_{00}(R)\,Y_l^0(\uv z)$。

左边是$Y_l^0(R^{-1}\uv z)$。这个函数是常数乘$P_l$，只看和$z$轴夹角的余弦，这里是

$$
\uv z\cdot R^{-1}\uv z=R\uv z\cdot\uv z=\cos\beta .
$$

又${P_l(1)=1}$，两边一除，就得要证的。
:::

读法：花样绕旧轴对称时，新的北极底下那个${m=0}$的数，只看两根轴歪了多少度。$P_l$原来是解微分方程解出来的，现在它是转动矩阵正中的一格。

### 两组人对账

::anchor{id="thm-rotational-invariants"}
**定理**　设$f$是单位球面上的连续函数，${a_{lm}=\langle Y_l^m,f\rangle}$。对每个$l$，$\sum_{m=-l}^l\lvert a_{lm}\rvert^2$不因$f$换成$R\cdot f$而改变，${R\in\SO(3)}$。

:::proof
**证明**：$H_l$是:term[酉表示]{id="math.representation-theory.unitary-representation"}（unitary representation），$Y_l^m$是它的正交规范基，所以$D^l(R)$是酉矩阵（unitary matrix）。取出$l$的一份和转动[能换先后](lesson:math.representation-theory.spherical-harmonics-so3#thm-sphere-decomposition)，见那条定理的证明。所以新的$2l+1$个数，是旧的排成一列，左乘一个酉矩阵。长度的平方不变。
:::

读法：每个$l$有自己的一份「长度」，换轴改不了它。

::anchor{id="def-angular-power-spectrum"}
设$f$是单位球面上的连续函数，${a_{lm}=\langle Y_l^m,f\rangle}$。对每个$l$，${C_l=\frac1{2l+1}\sum_{m=-l}^l\lvert a_{lm}\rvert^2}$叫作$f$的:term[角功率谱]{id="math.representation-theory.angular-power-spectrum"}（angular power spectrum）。

读法：$C_l$是第$l$层每个系数平均下来的平方。除以$2l+1$，不同粗细的层才好放在一起比。宇宙学家画的那条有名的起伏曲线，画的就是它，再乘上一个只和$l$有关的数。报出$C_l$，不必交代北极取在哪里。

现在对账。两组的五个数，各自平方加起来。不相等，量的就不是同一片天，除非有人算错。

相等呢？还不能下结论。实的花样，${l=1}$时够了：一样长的两支箭头，总能转到一起。

${l=2}$的花样比箭头复杂。$f$是实的，就能写成${f(\uv n)=\uv n\T Q\uv n}$。这里$Q$是三阶实对称矩阵（real symmetric matrix），迹是 0。转动把它变成$RQR\T$。

[对称矩阵能用正交矩阵化成对角的](lesson:math.linear-algebra.spectral-theorem)，行列式不是 1 时，把一列变号就成了转动。所以怎样转都改不了的，正是三个特征值（eigenvalue）。

它们的和是 0，自由的只有两个数。一个可以取特征值的平方和，它和五个数的平方和成正比。另一个可以取$Q$的行列式。

所以${l=2}$的账要对两笔：平方和，行列式。特征值是一个三次方程的三个根，和、平方和、乘积一知道，方程的系数就定了。两笔都对上，三个特征值就一样，两个花样一定能转到一起。

五个数里，三个只说北极和经度取在哪里，真正属于天空的是两个。$l$再大，要对的账更多，这里不讲。

边界情况：$2z^2-x^2-y^2$和$\sqrt3(x^2-y^2)$，平方和一样。前一个绕$z$轴怎样转都不变，后一个绕哪根轴都没有这样的对称。行列式一个是 2，一个是 0。

### 认不出方向的机器

月亮的引力把地球拉长一点，坚实的地面也跟着起伏，一天两回，每回几十厘米。引力里起作用的，主要是${l=2}$的一层，有五种花样。随地球自转，它们有的半天一变，有的一天一变，有的要半个月。

地面在每一种花样下要升多高？看上去要量五个系数，还要防着一种花样引起另一种起伏，那就是$5\times5$个数。1909 年，勒夫（Augustus Love）说，管地面升降的，一个数就够。凭什么？

把地球设想成不自转的球，里面一层一层，每一层各处都一样，力变得又很慢。那么花样转一下，起伏也只是跟着转一下。地球认不出方向。

::anchor{id="thm-commuting-operators-on-sphere"}
**定理**　设$T$是线性映射，把单位球面上的多项式函数变成连续函数，并且${T(R\cdot f)=R\cdot(Tf)}$对每个${R\in\SO(3)}$成立。则对每个$l$有一个复数$\lambda_l$，使${Tf=\lambda_lf}$对$H_l$里的每个$f$成立。

:::proof
**证明**：设$H_l$里被$T$变成 0 的函数组成$K$。怎样转都不出$K$，而$H_l$不可约。所以$K$只有两种可能，$\{0\}$或整个$H_l$。是后一种时，取${\lambda_l=0}$。

是前一种时，$T(H_l)$是有限维的:term[不变子空间]{id="math.representation-theory.invariant-subspace"}（invariant subspace），和$H_l$:term[等价]{id="math.representation-theory.equivalent-representations"}（equivalent）。由[球面函数的拆分](lesson:math.representation-theory.spherical-harmonics-so3#thm-sphere-decomposition)，它是几个$H_k$的直和。它不可约，又和$H_l$等价，只能就是$H_l$。

于是$T$把$H_l$变成自己，又和转动能换先后。由[舒尔引理](lesson:math.representation-theory.schur-lemma#thm-schur-scalar)，它是乘一个数。
:::

读法：一台机器只要认不出方向，它对每一层花样就只能做一件事：整个乘一个数。层和层之间不会串，同一层的几种花样也不会厚此薄彼。

拿一层处处听从引力的水来比，水面升 1 米的地方，地面升约 0.6 米。在设想的地球上，五种花样都是这个数，它是勒夫数（Love number）里的一个。

真的地球稍扁，又在自转，几种花样的数略有出入，多半离 0.6 不远。一天一变的里头有个别的，正好碰上液态地核的共振，差得就多了。

手边还有两个例子。$\Delta_S$和转动能换先后，它在$H_l$上乘的是$-l(l+1)$。把每一点换到正对面，${f(\uv n)\to f(-\uv n)}$，也能换先后，乘的是$(-1)^l$。解微分方程和数次数得来的这两个数，都不可能和$m$有关。

条件有两处要留神：

- 要和每个转动都能换先后。对经度求导$\pdv{}\varphi$只和绕$z$轴的转动能换，它乘的是$im$，每一级不同。
- 每个$l$恰好一份，这里用上了。空间里的函数还随$r$变，同一个$V_l$有许多份。那时和转动能换先后的算子，只定得下它不看$m$，在几份之间怎样配，转动管不着。乘以$r^2$就是一例，它不是乘一个常数。

所以吸引力不挑方向的原子，能量可以随$l$变，也可以随径向的样子变，单单不能随$m$变。

## 几何图像

![左右两格，各有一个同样的球和一排柱子。两个球上的花样相同：上下两顶涂淡蓝色，中间一带不涂，两条水平线是零线。左边的箭头从球心竖直向上，标着北极。右边的箭头往右歪 45 度，也标着北极。左边的五根柱子标着负 2 到 2，只有 0 那一根有高度，旁边的总高是 1。右边的五根从左到右约是 0.09、0.38、0.06、0.38、0.09，旁边把它们叠成一摞，总高也是 1](two-norths.svg)

两个球是同一片天，涂色的地方偏热。左边把花样自己的轴当北极，右边的北极歪了$45^\circ$。

下面的五根柱子是$\lvert a_{2m}\rvert^2$，再右边把五根叠起来。五根全变了，叠起来一样高。右边的数在例 1 里算。

## 例题

### 例 1　歪了 45 度的北极

设天空${l=2}$的一层，正好绕一根轴对称。第一组运气好，拿这根轴当$z$轴，算出${a_{20}=1}$，另外四个是 0。第二组的三根轴，由第一组的绕$y$轴转$45^\circ$得来。

第二组的五个数各是多少？

**为什么想到这么做**：直接去算五阶的$D^2$，要填 25 格。可是花样是二次多项式，把旧坐标用新坐标写出来，代进去整理，五个数就在系数里。

**推导**：第一组的花样，在球面上是

$$
f=k(3z^2-1),\qquad k=\sqrt{\tfrac5{16\pi}} .
$$

新的轴是${\uv z'=\frac1{\sqrt2}(\uv x+\uv z)}$，${\uv x'=\frac1{\sqrt2}(\uv x-\uv z)}$，$y$轴没动。所以${z=\frac1{\sqrt2}(z'-x')}$，代进去，把 1 写成${x'^2+y'^2+z'^2}$：

$$
3z^2-1=\tfrac12x'^2-y'^2+\tfrac12z'^2-3x'z' .
$$

平方项的系数之和是 0，可以由$2z'^2-x'^2-y'^2$和$x'^2-y'^2$配出来。比较$z'^2$，前一个的系数是$\frac14$。比较$x'^2$，后一个是$\frac34$。于是

$$
f=k\Bigl[\tfrac14(2z'^2-x'^2-y'^2)+\tfrac34(x'^2-y'^2)-3x'z'\Bigr].
$$

再对照[球谐函数的表](lesson:math.pde.spherical-harmonics#def-spherical-harmonic)，换成$Y_2^m$。用新坐标写，

$$
\begin{aligned}
k(2z'^2-x'^2-y'^2)&=Y_2^0,\\
k(x'^2-y'^2)&=\tfrac1{\sqrt6}(Y_2^2+Y_2^{-2}),\\
-3k\,x'z'&=\tfrac3{2\sqrt6}(Y_2^1-Y_2^{-1}).
\end{aligned}
$$

五个数从${m=-2}$排到${m=2}$，是

$$
\tfrac{\sqrt6}8,\quad-\tfrac{\sqrt6}4,\quad\tfrac14,\quad\tfrac{\sqrt6}4,\quad\tfrac{\sqrt6}8 .
$$

约是 0.306、$-0.612$、0.250、0.612、0.306。平方和是${2\times\frac6{64}+2\times\frac6{16}+\frac1{16}=1}$，和第一组一样。

正中的$\frac14$也对得上：${P_2(\cos45^\circ)=\frac12\bigl(3\times\frac12-1\bigr)=\frac14}$。

**白话**：第一组说「只有一个数，别的都是 0」，第二组说「五个数个个都有」。说的是同一片天。花样简单不简单，一半在天上，一半在北极取得巧不巧。

### 例 2　液体里有没有藏着二十面体

液体冷过了凝固点，有时还赖着不结晶。有人猜，每个原子四周的 12 个邻居，悄悄排成了正二十面体（regular icosahedron）的 12 个顶点。1981 年，斯坦哈特（Paul Steinhardt）和两位同事去查这件事，用计算机模拟了 864 个原子。

邻居的方向，画成球面上的一张图，哪边有邻居，哪边就亮。每一团朝哪边歪，事先不知道。该去看第几层的系数？

**为什么想到这么做**：排得正好时，这张图在正二十面体的 60 个旋转下都不变。取出$l$的一份和转动[能换先后](lesson:math.representation-theory.spherical-harmonics-so3#thm-sphere-decomposition)，所以每一份$P_lf$也都不变。$H_l$里要是没有不为零的不动的函数，那一层就一定是 0，看也白看。

**推导**：不动的函数有几维，就是:term[平凡表示]{id="math.representation-theory.trivial-representation"}（trivial representation）在$H_l$里出现几次。60 个旋转是有限群，这个数是[特征标的平均](lesson:math.representation-theory.orthogonality-relations#thm-multiplicity)。转$\alpha$的:term[特征标]{id="math.representation-theory.character"}（character）[算过](lesson:math.representation-theory.su2-representations#thm-su2-character)，是

$$
\chi_l(\alpha)=1+2\cos\alpha+2\cos2\alpha+\dots+2\cos l\alpha .
$$

60 个旋转里，不转 1 个。绕过顶点的轴，转$72^\circ$、$144^\circ$的各 12 个。绕过面中心的轴转$120^\circ$的 20 个，绕过棱中点的轴转$180^\circ$的 15 个。转$72^\circ$和转$144^\circ$的两类，个数一样，把两个特征标加起来填在一列：

| $l$ | 不转 | $72^\circ$加$144^\circ$ | $120^\circ$ | $180^\circ$ |
| --- | --- | --- | --- | --- |
| $1$ | $3$ | $1$ | $0$ | $-1$ |
| $2$ | $5$ | $0$ | $-1$ | $1$ |
| $3$ | $7$ | $-1$ | $1$ | $-1$ |
| $4$ | $9$ | $-2$ | $0$ | $1$ |
| $5$ | $11$ | $2$ | $-1$ | $-1$ |
| $6$ | $13$ | $1$ | $1$ | $1$ |

每一行依次乘以 1、12、20、15，加起来再除以 60。拿两行来看，

$$
\begin{aligned}
l=4:&\quad 9-24+0+15=0,\\
l=6:&\quad 13+12+20+15=60 .
\end{aligned}
$$

另外四行也都得 0。所以前五行是 0 维，第六行是 1 维。

所以${l=1}$到 5 的层全是 0，${l=6}$才头一回有东西，而且只有一种花样。要量的是第六层的 13 个系数。每一团朝哪边不知道，单个的系数没有用，要用的是平方和$\sum_m\lvert a_{6m}\rvert^2$。

**白话**：正二十面体太圆了。拿粗到细的筛子一层层去筛，前五层都当它是个均匀的球。晶体里常见的立方体排法没有这么圆，${l=4}$的一层就露出来了。

模拟的液体冷到凝固点以下约一成，二十面体的朝向就开始隔着许多原子彼此看齐。两年后的长文里，他们用来分辨各种小团的，正是这样的平方和，还有一种三次的不变量。

## 常见误区

- 「换了轴，$m$只是换了编号，还是原来那五个数。」例 1 里，一个 1 和四个 0，变成了五个都不是 0 的数。留得住的是整个$H_l$，不是单个的$Y_l^m$。
- 「$H_2$拆不开，所以里面随便两个花样，都能互相转过去。」转不过去。$2z^2-x^2-y^2$绕一根轴对称，转到哪里都还绕一根轴对称，变不成$xy$。拆不开，说的是没有更小的:term[不变子空间]{id="math.representation-theory.invariant-subspace"}（invariant subspace），没有说光靠转动就能从一个走到另一个。
- 「平方和不变，所以换轴只是五个数重新分一分，怎样分都行。」一次转动只有三个可以调的数，配不出五维里的每一种转法。行列式就是它碰不到的。
