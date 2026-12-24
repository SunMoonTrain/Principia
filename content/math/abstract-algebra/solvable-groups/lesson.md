---
id: math.abstract-algebra.solvable-groups
title: |
  可解群
goal: |
  会用换位子群或一串子群判断一个群是否可解，并证明$n\ge5$时$S_n$不可解。
prerequisites: [math.abstract-algebra.isomorphism-theorems, math.abstract-algebra.permutation-parity]
minutes: 78
summary: |
  一次次取换位子群能取到$\{e\}$的群是可解群；${n\ge5}$时$S_n$不可解。
status: reviewed
---

## 这一节要回答的问题

四个数$a,b,c,d$随便换位置，一共 24 种换法。$ab+cd$却只取得到 3 个不同的值。1770 年前后，拉格朗日（Joseph-Louis Lagrange）从这类式子看出，四次方程为什么能化成三次方程。

换成五个数，能不能也造出一个只取 3 个或 4 个值的式子？鲁菲尼（Paolo Ruffini）从 1799 年起发表文章，证明不能。四个数做得到的事，为什么到五个数就不行了？

## 讲解

### 四个数：分三层拆开

四个数记作$x_1,x_2,x_3,x_4$，当成互不相关的字母。值不同，指写出来是不同的式子。用:term[置换]{id="math.abstract-algebra.permutation"}（permutation）${\sigma\in S_4}$换位置，就是把每个$x_i$换成$x_{\sigma(i)}$。$x_1x_2+x_3x_4$取到的三个值是

$$
u=x_1x_2+x_3x_4,\qquad v=x_1x_3+x_2x_4,\qquad w=x_1x_4+x_2x_3.
$$

动手试两种换法。:term[对换]{id="math.abstract-algebra.transposition"}（transposition）$(1\ 2)$不动$u$，把另外两个对调。$(2\ 3)$不动$w$，也把另外两个对调。每个$\sigma$都这样把三个值换来换去，给出三个值的一个置换，记作$\varphi(\sigma)$。

先按$\tau$换、再按$\sigma$换，就是按$\sigma\tau$换一次。所以$\varphi$是:term[同态]{id="math.abstract-algebra.homomorphism"}（homomorphism）。把三个值编号 1、2、3，它从$S_4$到$S_3$。

$\varphi$的像是$S_3$的:term[子群]{id="math.abstract-algebra.subgroup"}（subgroup），含$e$和两个对换。每个对换和$e$组成 2 个元素的子群。由[拉格朗日定理](lesson:math.abstract-algebra.cosets-lagrange#thm-lagrange)，像的元素个数是 2 的倍数，又整除 6。元素不止两个，所以只能是 6 个，$\varphi$是满射（surjective）。

再看哪些换法让三个值都不动，也就是$\varphi$的:term[核]{id="math.abstract-algebra.kernel"}（kernel）。记

$$
V=\{e,\ (1\ 2)(3\ 4),\ (1\ 3)(2\ 4),\ (1\ 4)(2\ 3)\}.
$$

直接代进去看，这四种换法都不改变$u,v,w$。核里还有别的吗？没有。

:::proof
**证明**：设$\sigma$让三个值都不动，先设${\sigma(1)=1}$。$u$里和$x_1$相乘的是$x_2$。$u$不变，$x_1$也没有动，所以${\sigma(2)=2}$。同样看$v$和$w$，3、4 也都不动，即${\sigma=e}$。

一般地，$V$的四个元素依次把 1 送到 1、2、3、4，所以有${\rho\in V}$使${\rho(1)=\sigma(1)}$。$\rho^{-1}\sigma$也让三个值都不动，又不动 1。由上一段，${\rho^{-1}\sigma=e}$，即${\sigma=\rho\in V}$。
:::

所以$V$是$S_4$的:term[正规子群]{id="math.abstract-algebra.normal-subgroup"}（normal subgroup）。由:term[同态基本定理]{id="math.abstract-algebra.first-isomorphism-theorem"}（fundamental homomorphism theorem，[定理和证明](lesson:math.abstract-algebra.isomorphism-theorems#thm-first-isomorphism)），$S_4/V$:term[同构]{id="math.abstract-algebra.isomorphism"}（isomorphism）于$S_3$。24 种换法里，三个值只看得见 6 种。

$S_3$还不能交换，再拆一层。$V$里都是:term[偶置换]{id="math.abstract-algebra.even-permutation"}（even permutation），所以它含于:term[交错群]{id="math.abstract-algebra.alternating-group"}（alternating group）$A_4$。于是有一串子群

$$
\{e\}\subset V\subset A_4\subset S_4,
$$

元素个数依次是 1、4、12、24。$V$在$S_4$里正规，在$A_4$里也就正规。$A_4$是:term[符号]{id="math.abstract-algebra.sign"}（sign of a permutation，sgn）这个同态的核，在$S_4$里正规。

相邻两个的:term[商群]{id="math.abstract-algebra.quotient-group"}（quotient group）依次有 4、3、2 个元素。元素个数是素数的:term[群]{id="math.abstract-algebra.group"}（group）是:term[循环群]{id="math.abstract-algebra.cyclic-group"}（cyclic group），所以后两个是:term[阿贝尔群]{id="math.abstract-algebra.abelian-group"}（abelian group）。第一个就是$V$，里面三个不是$e$的元素，任取两个相乘都得第三个，它也是阿贝尔群。

24 种换法不能随便交换次序。拆成三层以后，每一层都能交换。

四次方程的解法也是这样分层的。把四个字母看成方程的四个根，首项系数取 1。$u,v,w$是一个三次方程的三个根，它的系数能由四次方程的系数算出来。

先解出$u,v,w$，剩下的只有$V$这一层。例如$x_1x_2$和$x_3x_4$，它们的和是$u$，积是四次方程的常数项。和、积都知道了，它们就是一个二次方程的两根。再这样解几个二次方程，就够了。

### 可解群

::anchor{id="def-solvable-group"}
设$G$是:term[群]{id="math.abstract-algebra.group"}。若有有限的一串:term[子群]{id="math.abstract-algebra.subgroup"}${\{e\}=G_0\le G_1\le\dots\le G_n=G}$，其中每个$G_i$（${0\le i<n}$）都是$G_{i+1}$的:term[正规子群]{id="math.abstract-algebra.normal-subgroup"}，并且:term[商群]{id="math.abstract-algebra.quotient-group"}$G_{i+1}/G_i$都是:term[阿贝尔群]{id="math.abstract-algebra.abelian-group"}，就说$G$是:term[可解群]{id="math.abstract-algebra.solvable-group"}（solvable group），也说$G$可解。

读法：整个群不能交换不要紧，只要能拆成有限层，每一层能交换。

为什么这样定义：上面解四次方程，正是一层一层来的，后一层只管前一层剩下的换法。名字也从解方程来。方程能不能用加减乘除和开方解出来，要看和它相配的一个群可不可解，见[五次方程没有求根公式](lesson:math.abstract-algebra.quintic)。

边界情况有两种。阿贝尔群都可解，取${\{e\}\le G}$这一层就行。另外，定义只要求$G_i$在后一个$G_{i+1}$里正规。例如在$\{e\}$和$V$之间，可以再插进${N=\{e,(1\ 2)(3\ 4)\}}$。

$V$是阿贝尔群，所以$N$在$V$里正规。它在$A_4$里却不正规。用$(1\ 2\ 3)$去:term[共轭]{id="math.abstract-algebra.conjugate"}（conjugate）$(1\ 2)(3\ 4)$，由[换标签的定理](lesson:math.abstract-algebra.symmetric-groups#thm-relabel)得$(2\ 3)(1\ 4)$。它跑出了$N$。

照定义，插进$N$以后的这一串仍然合格。

要说明一个群可解，找出一串就行。要说明$S_5$不可解，却得说明怎样找都找不到。一串串地试太费事，元素个数一换又得从头来。最好有一个只看$G$自己的办法。

### 换位子

:term[商群]{id="math.abstract-algebra.quotient-group"}要能交换，得商掉什么？两种次序$ab$和$ba$之间，差的是一个因子：

$$
ab=(aba^{-1}b^{-1})\,ba.
$$

::anchor{id="def-commutator"}
设$a$、$b$是:term[群]{id="math.abstract-algebra.group"}$G$的元素。元素$aba^{-1}b^{-1}$叫作$a$和$b$的:term[换位子]{id="math.abstract-algebra.commutator"}（commutator），记作$[a,b]$。

为什么这样定义：求逆要把次序倒过来写，${(ab)^{-1}=b^{-1}a^{-1}}$。换位子偏偏照原来的次序写成$a^{-1}b^{-1}$，和$ab$乘起来就不一定抵消得干净。剩下的那一点，就是次序带来的差别。边界情况：${[a,b]=e}$当且仅当${ab=ba}$。

方括号在这里装着两个元素，和:term[剩余类]{id="math.abstract-algebra.residue-class"}（residue class）$[a]$不是一回事。有的书把$a^{-1}b^{-1}ab$记作$[a,b]$，读的时候要留意。

::anchor{id="def-derived-subgroup"}
设$G$是群。$G$中有限个换位子相乘，得到的全体元素组成$G$的:term[子群]{id="math.abstract-algebra.subgroup"}，$e$算作 0 个换位子之积。它叫作$G$的:term[换位子群]{id="math.abstract-algebra.commutator-subgroup"}（commutator subgroup），也叫导群（derived subgroup），记作$G'$。

它确实是子群。两个这样的积接起来，还是这样的积。换位子的:term[逆元]{id="math.abstract-algebra.inverse-element"}（inverse element）又是换位子：${[a,b]^{-1}=bab^{-1}a^{-1}=[b,a]}$。

为什么要取乘积：两个换位子之积不一定还是换位子。不过反例不小，元素最少的也有 96 个元素。这是定理，这里不证。边界情况：$G$是:term[阿贝尔群]{id="math.abstract-algebra.abelian-group"}，当且仅当${G'=\{e\}}$。

::anchor{id="thm-derived-subgroup"}
**定理**　设$G$是群。(1) $G'$是$G$的:term[正规子群]{id="math.abstract-algebra.normal-subgroup"}。(2) 设${N\normal G}$，则$G/N$是阿贝尔群，当且仅当${G'\subseteq N}$。

读法：要让商群交换，至少得商掉$G'$。商掉$G'$也就够了。

:::proof
**证明**：(1) 设${g\in G}$。在$gaba^{-1}b^{-1}g^{-1}$的每两个字母之间插进$g^{-1}g$，得

$$
g[a,b]g^{-1}=[gag^{-1},\,gbg^{-1}].
$$

所以换位子的:term[共轭]{id="math.abstract-algebra.conjugate"}仍是换位子。同样插进$g^{-1}g$，换位子之积的共轭，是各个共轭之积。所以${gG'g^{-1}\subseteq G'}$，由[正规子群的判别](lesson:math.abstract-algebra.normal-subgroups#thm-normal-criterion)，$G'$正规。

(2) 在$G/N$里，

$$
(aN)(bN)=abN=[a,b]\,ba\,N.
$$

由:term[陪集]{id="math.abstract-algebra.coset"}（coset）的乘法，右边等于$([a,b]N)(baN)$。它等于$(bN)(aN)$，也就是$baN$，当且仅当$[a,b]N$是:term[单位元]{id="math.abstract-algebra.identity-element"}（identity element）。这就是${[a,b]\in N}$。

所以$G/N$是阿贝尔群，当且仅当每个换位子都在$N$里。$N$是子群，含全部换位子，就含它们的积，也就含$G'$。反过来，含$G'$当然含每个换位子。
:::

[正规子群与商群](lesson:math.abstract-algebra.normal-subgroups)例 1 里，正方形的杯垫有 8 种挪法。商掉四个旋转，剩下的商群就能交换。是不是商多了？

不妨对一般的:term[二面体群]{id="math.abstract-algebra.dihedral-group"}（dihedral group）$D_n$（${n\ge3}$）算，杯垫是${n=4}$。$r$是转$\frac{360^\circ}n$，$s$是一个翻折。翻过来、转、再翻回去，转向就反了，所以${srs^{-1}=r^{-1}}$，${sr^{-k}s^{-1}=r^k}$。于是

$$
[r^k,s]=r^k\,(sr^{-k}s^{-1})=r^{2k}.
$$

$D_n'$因此含$\langle r^2\rangle$。反过来，$\langle r^2\rangle$正规：共轭只会把$r^{2k}$变成它自己或$r^{-2k}$。

在$D_n/\langle r^2\rangle$里，$r$和$r^{-1}$落在同一个陪集。由${sr=r^{-1}s}$，$s$和$r$的陪集可以交换，商群是阿贝尔群。所以${D_n'=\langle r^2\rangle}$。

转动都由$r$的幂给出，彼此可交换，所以${\{e\}\le D_n'\le D_n}$这一串合格，$D_n$可解。回到杯垫：$D_4'$只有$e$和$r^2$两个元素。商掉这两个就已经够了，四个旋转确实商多了。

### 一次次取下去

要让:term[商群]{id="math.abstract-algebra.quotient-group"}能交换，最少要商掉:term[换位子群]{id="math.abstract-algebra.commutator-subgroup"}$G'$。剩下的$G'$自己也许还不能交换，那就对它再做同样的事，这样一路往下。

::anchor{id="def-derived-series"}
设$G$是:term[群]{id="math.abstract-algebra.group"}。规定${G^{(0)}=G}$，${G^{(k+1)}=(G^{(k)})'}$（${k=0,1,2,\dots}$）。这一串:term[子群]{id="math.abstract-algebra.subgroup"}叫作$G$的导出列（derived series）。

为什么这样定义：每一步都取最省的，商掉的刚好够用。边界情况：若${G'=G}$，这一串就停在$G$，永远不变小。无限群里，这一串也可能一直变小，却永远到不了$\{e\}$，这里不举例。

::anchor{id="thm-solvable-derived"}
**定理**　群$G$是:term[可解群]{id="math.abstract-algebra.solvable-group"}，当且仅当有自然数$m$使${G^{(m)}=\{e\}}$。

读法：可解，就是一次次取换位子群，有限次就能取到底。

:::proof
**证明**：先设$G$可解，有定义里那样的一串$G_0,\dots,G_n$。对$k$归纳证明${G^{(k)}\subseteq G_{n-k}}$，${0\le k\le n}$。${k=0}$时两边都是$G$。

设${k<n}$，${G^{(k)}\subseteq G_{n-k}}$。商群$G_{n-k}/G_{n-k-1}$是:term[阿贝尔群]{id="math.abstract-algebra.abelian-group"}，由[换位子群的定理](lesson:math.abstract-algebra.solvable-groups#thm-derived-subgroup)，${(G_{n-k})'\subseteq G_{n-k-1}}$。$G^{(k)}$里的:term[换位子]{id="math.abstract-algebra.commutator"}也是$G_{n-k}$里的换位子，所以

$$
G^{(k+1)}=(G^{(k)})'\subseteq(G_{n-k})'\subseteq G_{n-k-1}.
$$

归纳完成。取${k=n}$，得${G^{(n)}\subseteq G_0=\{e\}}$。

反过来，设${G^{(m)}=\{e\}}$。看这一串

$$
\{e\}=G^{(m)}\le G^{(m-1)}\le\dots\le G^{(1)}\le G^{(0)}=G.
$$

由同一条定理，每个$G^{(k+1)}$在$G^{(k)}$里正规，商群是阿贝尔群。所以$G$可解。
:::

有了它，不必再去找一串子群。只要老老实实算换位子群，看有限次以后到不到得了$\{e\}$。

:term[有限群]{id="math.abstract-algebra.finite-group"}（finite group）里，这一串每变一次就少一些元素，所以有限步以后一定停住。停在$\{e\}$就可解，停在别处就不可解。

算$S_n$要先认识$A_n$由什么拼成。

::anchor{id="thm-three-cycles-generate"}
**定理**　设${n\ge3}$。:term[交错群]{id="math.abstract-algebra.alternating-group"}$A_n$的每个元素都是 3-:term[轮换]{id="math.abstract-algebra.cycle"}（cycle）之积，$e$算作 0 个 3-轮换之积。所以$S_n$的子群只要含全部 3-轮换，就含$A_n$。

读法：:term[偶置换]{id="math.abstract-algebra.even-permutation"}都能拼出来，每次只让三个数转一圈。

:::proof
**证明**：[置换的奇偶性](lesson:math.abstract-algebra.permutation-parity)第 6 题（1）证过，这里重写一遍。偶置换是偶数个:term[对换]{id="math.abstract-algebra.transposition"}之积，从左起两两分组。一组里的两个对换相同时，积是$e$。

不同时，看它们有没有公共元素。设$a,b,c,d$互不相同，乘积先做右边，直接验算得

$$
(a\ b)(a\ c)=(a\ c\ b),\qquad (a\ b)(c\ d)=(a\ b\ c)(b\ c\ d).
$$

每组都换成了 3-轮换之积，合起来就是 3-轮换之积。
:::

现在算$S_4$。$S_4/A_4$只有两个元素，是阿贝尔群，所以${S_4'\subseteq A_4}$。对任意三个不同的数$a,b,c$，

$$
[(a\ b),(a\ c)]=\bigl((a\ b)(a\ c)\bigr)^2=(a\ c\ b)^2=(a\ b\ c).
$$

$S_4'$含全部 3-轮换，由上面的定理，${S_4'=A_4}$。

再算$A_4'$。$A_4/V$有 3 个元素，是阿贝尔群，所以${A_4'\subseteq V}$。设$a,b,c,d$就是 1 到 4，次序随意。乘出来是

$$
[(a\ b\ c),(a\ b\ d)]=(a\ b)(c\ d).
$$

$V$里三个不是$e$的元素都这样得到，所以${A_4'=V}$。$V$是阿贝尔群，${V'=\{e\}}$。导出列是

$$
S_4\supset A_4\supset V\supset\{e\}.
$$

开头从三个值里看出来的那一串，不看任何式子，单凭换位子又算了出来。

### 子群、商群和拼接

不必每个:term[群]{id="math.abstract-algebra.group"}都从头算导出列。很多时候，它和已经判过的群有关系，凭关系就能下结论。

::anchor{id="thm-solvable-sub-quotient"}
**定理**　设$G$是:term[可解群]{id="math.abstract-algebra.solvable-group"}。(1) $G$的:term[子群]{id="math.abstract-algebra.subgroup"}都可解。(2) 设${\varphi:G\to H}$是:term[群同态]{id="math.abstract-algebra.homomorphism"}（group homomorphism），则像$\varphi(G)$可解。特别地，${N\normal G}$时，:term[商群]{id="math.abstract-algebra.quotient-group"}$G/N$可解。

读法：从可解的群里切一块，或者把它压扁一点，都还可解。

:::proof
**证明**：由[导出列的判别](lesson:math.abstract-algebra.solvable-groups#thm-solvable-derived)，有$m$使${G^{(m)}=\{e\}}$。

(1) 设${K\le G}$。$K$里的:term[换位子]{id="math.abstract-algebra.commutator"}也是$G$里的换位子，所以${K'\subseteq G'}$。一步步归纳，${K^{(k)}\subseteq G^{(k)}}$。于是${K^{(m)}=\{e\}}$。

(2) 同态保持乘积和:term[逆元]{id="math.abstract-algebra.inverse-element"}，所以${\varphi([a,b])=[\varphi(a),\varphi(b)]}$。像里的换位子，正好是$G$里换位子的像，乘积也一样。所以${\varphi(G)'=\varphi(G')}$。

一步步归纳，${\varphi(G)^{(k)}=\varphi(G^{(k)})}$。取${k=m}$，$\varphi(G)^{(m)}$只含:term[单位元]{id="math.abstract-algebra.identity-element"}。$G/N$是:term[自然同态]{id="math.abstract-algebra.natural-homomorphism"}（natural homomorphism）${G\to G/N}$的像。
:::

::anchor{id="thm-solvable-extension"}
**定理**　设${N\normal G}$。若$N$和$G/N$都可解，则$G$可解。

读法：底下一块可解，上面一层也可解，拼起来就可解。

:::proof
**证明**：记${q:G\to G/N}$为自然同态。由上一条证明里的等式，${q(G^{(k)})=(G/N)^{(k)}}$。$G/N$可解，所以有$k$使$q(G^{(k)})$只含单位元。$q$的:term[核]{id="math.abstract-algebra.kernel"}是$N$，所以${G^{(k)}\subseteq N}$。

$N$可解，所以有$m$使${N^{(m)}=\{e\}}$。由${G^{(k)}\subseteq N}$，

$$
G^{(k+m)}=(G^{(k)})^{(m)}\subseteq N^{(m)}=\{e\}.
$$

由导出列的判别，$G$可解。
:::

边界情况：两个条件一个也不能少。取${N=\{e\}}$，$N$总是可解的。取${N=G}$，$G/N$只有一个元素，也总是可解的。两种情形各有一个条件自动成立，$G$却可以不可解，下面要证的$S_5$就是。

拿一个列不完的群试一试。一张纸平放在桌面上，可以滑、可以转，不许翻面，桌面当成无限大。全体这样的动作接连做，组成一个无限群$G$。纸上每一点都落在同样地方的，算同一个动作。

$G$不能交换：先往右滑、再绕桌角转，和先转后滑，纸落在不同的地方。

每个动作把纸转过一个角度，相差整圈的算同一个角度。两个动作接连做，角度相加，所以取角度是同态。它的核里，动作只滑不转，先滑哪一下都一样，核是:term[阿贝尔群]{id="math.abstract-algebra.abelian-group"}。角度相加也不计次序，所以像也是阿贝尔群。

由:term[同态基本定理]{id="math.abstract-algebra.first-isomorphism-theorem"}，商掉核得到的商群:term[同构]{id="math.abstract-algebra.isomorphism"}于像。两头都可解，拼起来，$G$就可解。这里没有列元素，也没有算一个换位子。

### 五个元素起，拆不开了

$S_4$的 3-:term[轮换]{id="math.abstract-algebra.cycle"}在$A_4$里还有，到${A_4'=V}$就一个也不剩了。要是每次取:term[换位子群]{id="math.abstract-algebra.commutator-subgroup"}，3-轮换都还在，就永远取不到底。

所以要问：能不能只用 3-轮换，做出一个 3-轮换来？设想

$$
(a\ b\ c)=[x,y]=x\cdot(yx^{-1}y^{-1}).
$$

第二个因子是$x^{-1}$的:term[共轭]{id="math.abstract-algebra.conjugate"}。由[换标签的定理](lesson:math.abstract-algebra.symmetric-groups#thm-relabel)，它就是把$x^{-1}$里的每个数换成$y$送它去的数。

$x$怎样取？$(a\ b\ c)$把$a$送到$b$。先让$x$也做这一步。再添一个帮手$p$凑成 3-轮换，就是${x=(a\ b\ p)}$。

于是${x^{-1}=(p\ b\ a)}$，里面还没有$c$。把$a$换成$c$，别的不变，它就成了$(p\ b\ c)$。

所以要找的$y$，得把$a$送到$c$，又不动另外两个数。

先验一下乘积对不对。先做右边，逐个数追：

$$
(a\ b\ p)(p\ b\ c):\quad a\to b,\quad b\to c,\quad c\to p\to a,\quad p\to b\to p.
$$

正好是$(a\ b\ c)$。只剩下找这样一个$y$。

只有$a,b,c,p$四个元素时，$y$只能是$(a\ c)$。它是:term[奇置换]{id="math.abstract-algebra.odd-permutation"}（odd permutation），不在$A_4$里。有了第五个元素$q$，就能取${y=(a\ c\ q)}$，它也是 3-轮换。差别就在这里。

::anchor{id="thm-three-cycle-commutator"}
**定理**　设${n\ge5}$，$a,b,c,p,q$是$1,\dots,n$里互不相同的五个数。则在$S_n$里${(a\ b\ c)=[(a\ b\ p),(a\ c\ q)]}$。

读法：一个 3-轮换，是另外两个 3-轮换的:term[换位子]{id="math.abstract-algebra.commutator"}。要两个帮手$p$和$q$，四个元素凑不出两个帮手。

:::proof
**证明**：记${x=(a\ b\ p)}$，${y=(a\ c\ q)}$。由[换标签的定理](lesson:math.abstract-algebra.symmetric-groups#thm-relabel)，${yx^{-1}y^{-1}=(y(p)\ y(b)\ y(a))=(p\ b\ c)}$。所以${[x,y]=(a\ b\ p)(p\ b\ c)}$，上面已算出它是$(a\ b\ c)$。
:::

::anchor{id="thm-sn-not-solvable"}
**定理**　设${n\ge5}$。则:term[对称群]{id="math.abstract-algebra.symmetric-group"}（symmetric group）$S_n$和:term[交错群]{id="math.abstract-algebra.alternating-group"}$A_n$都不是:term[可解群]{id="math.abstract-algebra.solvable-group"}。

读法：五个或更多的元素随便换，怎样都拆不成有限层，使每一层能交换。

:::proof
**证明**：设$G$是$S_n$或$A_n$。对$k$归纳证明，$G^{(k)}$含$S_n$的全部 3-轮换。${k=0}$时，3-轮换都是:term[偶置换]{id="math.abstract-algebra.even-permutation"}，所以都在$G$里。

设$G^{(k)}$含全部 3-轮换，任取一个$(a\ b\ c)$。${n\ge5}$，所以还有另外两个数$p$、$q$。$(a\ b\ p)$和$(a\ c\ q)$都在$G^{(k)}$里。由[3-轮换是换位子的定理](lesson:math.abstract-algebra.solvable-groups#thm-three-cycle-commutator)，它们的换位子是$(a\ b\ c)$，在$G^{(k+1)}$里。

所以每个$G^{(k)}$都不是$\{e\}$。由[导出列的判别](lesson:math.abstract-algebra.solvable-groups#thm-solvable-derived)，$G$不可解。
:::

再算准一点，就知道它停在哪里。

::anchor{id="thm-an-perfect"}
**定理**　设${n\ge5}$。则${S_n'=A_n}$，${A_n'=A_n}$。

读法：$S_n$取一次换位子群落到$A_n$，从此原地不动。

:::proof
**证明**：换位子$[\sigma,\tau]$的:term[符号]{id="math.abstract-algebra.sign"}是$\sgn\sigma\sgn\tau\sgn\sigma\sgn\tau$，等于 1。所以$S_n'$、$A_n'$都含于$A_n$。由上一条定理的证明，两者都含全部 3-轮换。由[$A_n$由 3-轮换拼成](lesson:math.abstract-algebra.solvable-groups#thm-three-cycles-generate)，两者都含$A_n$。
:::

旁白：$A_5$还满足更强的一条，除了$\{e\}$和它自己，它没有别的:term[正规子群]{id="math.abstract-algebra.normal-subgroup"}，见[用西罗定理分析有限群](lesson:math.abstract-algebra.sylow-applications)。这里用不着这一条。

元素个数有时也能透出消息。伯恩赛德（William Burnside）1911 年猜想的一件事，等于说元素个数是奇数的:term[群]{id="math.abstract-algebra.group"}都可解。1963 年，费特（Walter Feit）和汤普森（John G. Thompson）证出了它，论文长 255 页。这是定理，这里不证。

## 几何图像

![三个并排的小图，每个有四个圆点排成正方形，左上标 1，右上标 2，左下标 3，右下标 4。左图连着 1 和 2、3 和 4 两条横线，下面写着 u，再下面写着对调 1、2：不变。中图连着 1 和 3、2 和 4 两条竖线，下面写着 v。右图连着 1 和 4、2 和 3 两条对角线，下面写着 w。中图和右图的连线用强调色，两图下面合写着对调 1、2：这两种互换](pairings.svg)

四个点两两配对，恰好有三种配法，就是$u,v,w$。连线的两个点，下标的字母相乘。对调点 1 和点 2，左图的连线不变，中图和右图互换。这就是:term[同态]{id="math.abstract-algebra.homomorphism"}$\varphi$在$(1\ 2)$处的值。

![左右两座从左往右下的阶梯。左边一座有四级平台，依次写着 S4 有 24 个、A4 有 12 个、V 有 4 个、只含 e 的子群有 1 个，三段竖直的台阶旁依次写着商群 2 个、3 个、4 个，下面写着四个元素：三级走到底。右边一座的第一级平台写着 S5 有 120 个，竖直的台阶旁写着商群 2 个，第二级平台写着 A5 有 60 个，再往右是同样高的平台，仍写着 A5 有 60 个，中间用一条短竖线隔开，短竖线下写着商群 1 个，最右边是一段虚线，下面写着五个元素：第二级起原地打转](stairs.svg)

每往右一级，就取一次:term[换位子群]{id="math.abstract-algebra.commutator-subgroup"}。数字是元素个数，台阶的高低不按比例。左边三级走到$\{e\}$，所以$S_4$可解。右边走到$A_5$就不再下降，虚线表示一直这样平下去，所以$S_5$不可解。

## 例题

### 例 1　哈密顿的三个符号

1856 年 10 月，哈密顿（William Rowan Hamilton）写下一种新的算法。他设三个符号，满足

$$
\iota^2=1,\qquad \kappa^3=1,\qquad \lambda^5=1,\qquad \lambda=\iota\kappa.
$$

他紧接着提醒：$\iota\kappa$和$\kappa\iota$一定要分开。不然就会有${\lambda^6=1}$，从而${\lambda=1}$。

把 1 看成$e$。设:term[群]{id="math.abstract-algebra.group"}$G$不止一个元素，含两个满足这些式子的元素$\iota$、$\kappa$。再设$G$的每个元素都由这两个和它们的:term[逆元]{id="math.abstract-algebra.inverse-element"}相乘得到，乘有限次。

$G$可解吗？要是把${\lambda^5=1}$改成${\lambda^4=1}$，还推得出同样的结论吗？

**为什么想到这么做**：不知道$G$有哪些元素，照样能算$G/G'$。那里能交换次序，哈密顿提醒的那件事恰好发生。

**推导**：在:term[商群]{id="math.abstract-algebra.quotient-group"}$G/G'$里，元素所在的:term[陪集]{id="math.abstract-algebra.coset"}用加一横来记，例如$\iota$的陪集记作$\bar\iota$。$G/G'$是:term[阿贝尔群]{id="math.abstract-algebra.abelian-group"}，所以

$$
\bar\lambda^6=(\bar\iota\bar\kappa)^6=\bar\iota^6\,\bar\kappa^6=e.
$$

又有${\bar\lambda^5=e}$，所以${\bar\lambda=e}$。这正是哈密顿那句话。

于是${\bar\iota\bar\kappa=e}$，${\bar\kappa=\bar\iota^{-1}=\bar\iota}$。所以${\bar\kappa^2=\bar\iota^2=e}$。再由${\bar\kappa^3=e}$，得${\bar\kappa=e}$，${\bar\iota=e}$。

$G$的元素都由$\iota$、$\kappa$和它们的逆元乘成，所以商群里只有一个元素。这就是${G'=G}$。

导出列一步也不下降，$G$又不是$\{e\}$，所以$G$不可解。这样的$G$确实有。例如在$S_5$里取

$$
\iota=(1\ 2)(3\ 4),\qquad \kappa=(2\ 4\ 5),\qquad \iota\kappa=(1\ 2\ 3\ 4\ 5).
$$

这两个元素和它们的逆元乘出来的全体，就是一个这样的群。

改成${\lambda^4=1}$，上面的推理就断了。由${\bar\lambda^6=\bar\lambda^4=e}$只得${\bar\lambda^2=e}$，推不出${\bar\lambda=e}$。结论也真的会变。在$S_4$里取

$$
\iota=(1\ 2),\qquad \kappa=(2\ 3\ 4),\qquad \iota\kappa=(1\ 2\ 3\ 4).
$$

$\iota\kappa$的 4 次方是$e$。它们乘出来的群是$S_4$的:term[子群]{id="math.abstract-algebra.subgroup"}，所以可解。

式子里只有一个 5 换成了 4，一边拆不开，一边拆得开。判断时没有列出$G$的任何一张表，只问了一句：假如能交换，还剩下什么？

### 例 2　鲁菲尼：不能恰好取 3 个或 4 个值

$f$是五个互不相关的字母$x_1,\dots,x_5$的式子。证明：随便换字母的位置，$f$不能恰好取 3 个或 4 个不同的值。

**为什么想到这么做**：讲解开头，换字母把三个值换来换去，给出了:term[同态]{id="math.abstract-algebra.homomorphism"}${S_4\to S_3}$。这里也有同态，从$S_5$到$S_3$或$S_4$。一头不可解，另一头可解，两头很难配得上。

**推导**：设$f$恰好取$k$个值，$k$是 3 或 4。每个${\sigma\in S_5}$把这$k$个式子换来换去。照讲解开头的理由，这给出同态${\varphi:S_5\to S_k}$。

记${P=\varphi(A_5)}$。由[可解群的子群和像的定理](lesson:math.abstract-algebra.solvable-groups#thm-solvable-sub-quotient)的证明，${P'=\varphi(A_5')}$。又由[${A_5'=A_5}$](lesson:math.abstract-algebra.solvable-groups#thm-an-perfect)，得${P'=P}$。所以$P$的导出列不会下降。

$P$又是$S_k$的:term[子群]{id="math.abstract-algebra.subgroup"}。$S_4$可解，而$S_3$:term[同构]{id="math.abstract-algebra.isomorphism"}于:term[商群]{id="math.abstract-algebra.quotient-group"}$S_4/V$，也可解。所以$P$可解，导出列要降到$\{e\}$。两件事合起来，只能是${P=\{e\}}$。

这说明:term[偶置换]{id="math.abstract-algebra.even-permutation"}一个值也不动，特别是不改变$f$。任取两个:term[奇置换]{id="math.abstract-algebra.odd-permutation"}$\sigma$、$\tau$。$\sigma^{-1}\tau$是偶置换，不改变$f$，所以两者把$f$变成同一个式子。于是$f$至多取两个值，和${k\ge3}$矛盾。

所以五个字母的式子，要么取 1 个或 2 个值，要么至少取 5 个。取 1 个值的如${x_1+x_2+x_3+x_4+x_5}$。取 5 个值的如$x_1$本身。

拉格朗日在四次方程里靠的是取 3 个值的式子。换成五个字母，取 3 个值的造不出来，取 4 个值的也造不出来。

## 常见误区

- 「只有:term[阿贝尔群]{id="math.abstract-algebra.abelian-group"}才可解。」不对：可解只要求拆开以后每一层能交换。$S_4$有 24 个元素，次序很要紧，它也可解。
- 「:term[换位子]{id="math.abstract-algebra.commutator"}的全体就是:term[换位子群]{id="math.abstract-algebra.commutator-subgroup"}。」不一定：$S_4$、$S_5$里恰好是这样，别的:term[群]{id="math.abstract-algebra.group"}里可能有乘出来就不是换位子的。所以换位子群的定义里要写「之积」。
- 「:term[可解群]{id="math.abstract-algebra.solvable-group"}的:term[商群]{id="math.abstract-algebra.quotient-group"}都能交换。」不对：$S_4$可解，$S_4/V$却:term[同构]{id="math.abstract-algebra.isomorphism"}于$S_3$，不能交换。定义只管那一串里相邻两个的商群。
