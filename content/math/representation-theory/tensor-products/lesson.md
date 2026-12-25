---
id: math.representation-theory.tensor-products
title: |
  表示的张量积
goal: |
  会求两个表示的张量积、对称平方和反对称平方的特征标，并把它们分解成不可约表示。
prerequisites: [math.representation-theory.character-tables, math.linear-algebra.tensor-product]
minutes: 97
summary: |
  两个表示做张量积，特征标逐页相乘，再用内积数出各有几份。
status: reviewed
---

## 这一节要回答的问题

1880 年，居里兄弟（Jacques Curie、Pierre Curie）压一块水晶，晶体的两面冒出了电荷。今天石英表里的那片水晶，用的是反过来的一面：通上电，它就变形。

食盐的晶体怎样压，都压不出电来。不看里面的原子，只看晶体怎样转、怎样翻以后和原来分不出，就能断定食盐一定不行。凭什么？

水晶行。那么要量几个数，才说得清压它会出多少电？

## 讲解

### 压一下，箭头往哪边

压得很轻时，出多少电和用多大力成正比。先把两头各写成数。

正电荷往哪边挪，是一个箭头$\vb P$，三个数。怎样压、怎样错开，用一个三阶对称矩阵$S$来记，六个数。对角线上的$S_{xx}$是沿$x$方向的拉或压。别处的$S_{xy}$是把一层推着错开，叫剪。

这是理想化的模型，只管压得轻、处处一样压的时候。

所以要找的是一条线性的规则，吃进$S$，吐出$\vb P$。把每个方向$\vb x$换成$R\vb x$。箭头变成$R\vb P$，对称矩阵变成$RSR\T$。

食盐有一个对称，把每个方向都反过来，${R=-I}$。箭头变成$-\vb P$。可是$S$两边各乘一个$-I$，一点没变：

$$
(-I)\,S\,(-I)\T=S .
$$

晶体转完和原来分不出，规则也就和原来一样。压法没有变，箭头却该反过来，于是${\vb P=-\vb P}$，${\vb P=\vb 0}$。食盐压不出电，说完了。

水晶没有这个对称，这句话用不上。它有别的对称，每一个都管着规则一点。一个一个去管，头绪太多。

先看清难在哪里。$S_{xy}$这种数带着两个方向，转一下，两个方向一起变。它像是两支箭头的坐标相乘。所以先问：两个量各照自己的册子变，它们的乘积照什么册子变？

### 同一个动作，两边一起做

先在平面里做。取两支箭头${\vb v=(v_1,v_2)}$，${\vb w=(w_1,w_2)}$，坐标两两相乘，得四个数。

把两支箭头一起逆时针转$90^\circ$。$(v_1,v_2)$变成$(-v_2,v_1)$，另一支也一样。四个乘积于是变成

$$
\begin{pmatrix}v_1w_1\\v_1w_2\\v_2w_1\\v_2w_2\end{pmatrix}\ \longmapsto\ \begin{pmatrix}v_2w_2\\-v_2w_1\\-v_1w_2\\v_1w_1\end{pmatrix}=\begin{pmatrix}0&0&0&1\\0&0&-1&0\\0&-1&0&0\\1&0&0&0\end{pmatrix}\begin{pmatrix}v_1w_1\\v_1w_2\\v_2w_1\\v_2w_2\end{pmatrix}.
$$

右边那个矩阵里没有$\vb v$，也没有$\vb w$，只看转了多少。所以每个动作都给四个乘积配了一个矩阵。

两两相乘的坐标，正是[张量积](lesson:math.linear-algebra.tensor-product#def-tensor-product)（tensor product）$\vb v\otimes\vb w$的系数。那一节用的是实数，换成复数，定义和定理一个字也不用改。

::anchor{id="def-tensor-representation"}
设$V$、$W$是群$G$的两个:term[表示]{id="math.representation-theory.representation"}（representation），$\rho$、$\sigma$依次是它们的同态。给每个${g\in G}$配上$V\otimes W$上的线性算子$(\rho\otimes\sigma)(g)$，它对所有${\vb v\in V}$、${\vb w\in W}$都满足${(\rho\otimes\sigma)(g)(\vb v\otimes\vb w)=\rho(g)\vb v\otimes\sigma(g)\vb w}$。这样得到$G$的一个表示，叫作$V$和$W$的:term[张量积]{id="math.representation-theory.tensor-product-representation"}（tensor product of representations），空间还记作$V\otimes W$。

读法：同一个动作，两个因子一起做，各翻各的册子。

这样的算子有，而且只有一个。固定一个变量时，$\rho(g)\vb v\otimes\sigma(g)\vb w$对另一个变量是线性的，[双线性的映射恰好对应一个线性映射](lesson:math.linear-algebra.tensor-product#thm-universal)。

它也守乘法。单位元在两边都什么也不做，所以配$I$。先做$h$再做$g$，两个因子各自都和直接做$gh$一样。每个张量都是若干个$\vb v\otimes\vb w$之和，所以在整个空间上都一样。

为什么不能用别的配法：试试把两边的变化加起来，给$\vb v\otimes\vb w$配${\rho(g)\vb v\otimes\vb w+\vb v\otimes\sigma(g)\vb w}$。单位元配出来的，是把每个张量乘以 2。它不是$I$，就不是表示。

边界情况：

- $W$是 1 维时，$V\otimes W$就是[整本册子每一页各乘一个数](lesson:math.representation-theory.character-tables#thm-twist)。
- $W$是:term[平凡表示]{id="math.representation-theory.trivial-representation"}（trivial representation）时，$V\otimes W$和$V$:term[等价]{id="math.representation-theory.equivalent-representations"}（equivalent）。
- 维数是相乘，不是相加。两本 3 维的册子，乘出来每一页是$9\times9$。

因子可以不止两个。$n$个$V$乘起来记作$V^{\otimes n}$，每个因子做同一个动作。约定$V^{\otimes0}$是平凡表示$\mathbf1$。

### 迹跟着相乘

$9\times9$的矩阵，24 页，没有人愿意写。好在要的只是每页的迹。

::anchor{id="thm-tensor-character"}
**定理**　设$V$、$W$是群$G$的:term[表示]{id="math.representation-theory.representation"}，$G$可以有无限多个元素。则对每个${g\in G}$都有${\chi_{V\otimes W}(g)=\chi_V(g)\,\chi_W(g)}$。

读法：两本册子做张量积，每一页的迹就是原来两页的迹相乘。

:::proof
**证明**：给$V$取一组基，记作$\vb b_i$。给$W$取一组基，记作$\vb c_j$。$\rho(g)$的矩阵，对角线上第$i$格记作$a_{ii}$。$\sigma(g)$的，第$j$格记作$b_{jj}$。

所以$\vb b_i$动过以后，它自己的系数是$a_{ii}$。同样，$\vb c_j$自己的系数是$b_{jj}$。两者的张量积动过以后展开，$\vb b_i\otimes\vb c_j$的系数是$a_{ii}b_{jj}$。这就是对角线上的一格，全部加起来，

$$
\sum_{i,j}a_{ii}b_{jj}=\Bigl(\sum_ia_{ii}\Bigr)\Bigl(\sum_jb_{jj}\Bigr)=\chi_V(g)\chi_W(g).
$$
:::

拿立方体的 24 个旋转来看。它们转动三维空间，:term[特征标]{id="math.representation-theory.character"}（character）在五类上依次是$3,1,-1,0,-1$，次序照[特征标表](lesson:math.representation-theory.character-tables)那一节。自己乘自己，得

$$
9,\quad1,\quad1,\quad0,\quad1 .
$$

9 维的册子，矩阵一个也没有写，要用的数已经齐了。

边界情况：这里相乘的，是同一页上两本册子的迹。同一本册子里两页的迹相乘，说明不了什么，$\chi(gh)$一般不是$\chi(g)\chi(h)$。

迹相乘可以换次序。其实不看迹也一样：把$\vb v\otimes\vb w$送到$\vb w\otimes\vb v$，和每个动作都能换先后。所以$V\otimes W$和$W\otimes V$总是:term[等价]{id="math.representation-theory.equivalent-representations"}的。

### 乘出来的有哪几份

两本都不能再拆，乘起来还拆得开吗？拿$S_3$的:term[标准表示]{id="math.representation-theory.standard-representation"}（standard representation）来试，它是 2 维的。把$S_3$的表翻出来，三列是不动、对调、轮换，底下添一行，写它的:term[特征标]{id="math.representation-theory.character"}的平方：

$$
\begin{array}{lrrr}
\mathbf1&1&1&1\\
\sgn&1&-1&1\\
V_{\mathrm{std}}&2&0&-1\\
V_{\mathrm{std}}\otimes V_{\mathrm{std}}&4&0&1
\end{array}
$$

上面三行加起来，恰好是最后一行。[特征标相同就等价](lesson:math.representation-theory.orthogonality-relations#thm-same-character)，所以 4 维的乘积拆成了三份：平凡的，符号的，还有一份它自己。

::anchor{id="thm-tensor-multiplicity"}
**定理**　设$G$是有限群，$V_1,\dots,V_r$是它的全部两两不:term[等价]{id="math.representation-theory.equivalent-representations"}的:term[不可约表示]{id="math.representation-theory.irreducible-representation"}（irreducible representation），维数是$d_1,\dots,d_r$，特征标是$\chi_1,\dots,\chi_r$。则$V_i\otimes V_j$等价于各$V_k$取$N_{ij}^k$份的直和，其中${N_{ij}^k=\langle\chi_k,\chi_i\chi_j\rangle=\frac1{\lvert G\rvert}\sum_{g\in G}\overline{\chi_k(g)}\,\chi_i(g)\chi_j(g)}$。这些数都是不小于 0 的整数，而且${\sum_kN_{ij}^kd_k=d_id_j}$。

读法：把表里两行逐格相乘，再和每一行做内积，就知道乘出来的东西里每种有几份。

:::proof
**证明**：由[马施克定理](lesson:math.representation-theory.maschke-theorem#thm-maschke)，$V_i\otimes V_j$拆成不可约的几份。由[重数的公式](lesson:math.representation-theory.orthogonality-relations#thm-multiplicity)，$V_k$的:term[重数]{id="math.representation-theory.multiplicity"}（multiplicity）是$\langle\chi_k,\chi_{V_i\otimes V_j}\rangle$。后一个特征标，[就是两个相乘](lesson:math.representation-theory.tensor-products#thm-tensor-character)。最后一式数的是维数。
:::

边界情况：同一种可以出现好几份。$A_4$的:term[特征标表]{id="math.representation-theory.character-table"}（character table）里，3 维那一行是$3,-1,0,0$，各类有$1,3,4,4$个。平方是$9,1,0,0$，和自己做内积，得

$$
\tfrac1{12}\bigl(1\cdot3\cdot9+3\cdot(-1)\cdot1\bigr)=2 .
$$

所以 9 维里，3 维的它自己有两份。剩下的 3 维，是三种 1 维的各一份。

### 规则也是张量

回到居里兄弟的晶体。压法照一本册子变，箭头照另一本。规则和晶体的每个对称都能换先后，这正是:term[交缠算子]{id="math.representation-theory.intertwiner"}（intertwining operator）。要量几个数，就是问这种算子组成几维的空间。

能不能也只看迹？那得先把规则自己看成一本册子里的向量。

拿平面来看，规则是一个$2\times2$的矩阵。记$f_1,f_2$是读出两个坐标的线性函数，$\vb e_1,\vb e_2$是两个坐标方向。矩阵只在第 1 行第 2 列有个 1 时，它读出$\vb v$的第二个坐标，乘上$\vb e_1$。把这条规则记作$\vb e_1\otimes f_2$，四格就是四个这样的张量：

$$
\begin{pmatrix}a&b\\c&d\end{pmatrix}\ \longleftrightarrow\ a\,\vb e_1\otimes f_1+b\,\vb e_1\otimes f_2+c\,\vb e_2\otimes f_1+d\,\vb e_2\otimes f_2 .
$$

一般的$V$、$W$也这样。$\vb w\otimes f$对应的映射，把$\vb v$送到$f(\vb v)\vb w$。[线性代数的张量积](lesson:math.linear-algebra.tensor-product)第 8 题说明了，$V$到$W$的线性映射和${W\otimes V^*}$的张量就这样一一对应。

::anchor{id="thm-hom-tensor"}
**定理**　设$V$、$W$是群$G$的:term[表示]{id="math.representation-theory.representation"}，$\rho$、$\sigma$依次是它们的同态。(1) 在$V$到$W$的全体线性映射组成的空间$\Hom(V,W)$上，规定${g\cdot T=\sigma(g)\,T\,\rho(g)^{-1}}$，它成为$G$的表示，和${W\otimes V^*}$:term[等价]{id="math.representation-theory.equivalent-representations"}。(2) $T$是这个表示里的不动向量，当且仅当$T$是交缠算子。(3) $G$是有限群时，${\dim\Hom_G(V,W)=\langle\chi_V,\chi_W\rangle}$。

读法：守规矩的规则，就是谁也挪不动的张量。有几种，拿两列迹做一次内积就知道。

:::proof
**证明**：(1) $V^*$是:term[对偶表示]{id="math.representation-theory.dual-representation"}（dual representation）。[那里](lesson:math.representation-theory.characters#def-dual-representation)写的是系数怎样变。写成线性函数$f$，就是被$g$变成$f\circ\rho(g)^{-1}$。向量和它一起变，算出的值就不变。

于是$g$把$\vb w\otimes f$变成$\sigma(g)\vb w\otimes(f\circ\rho(g)^{-1})$。它对应的映射，把$\vb v$送到

$$
f\bigl(\rho(g)^{-1}\vb v\bigr)\,\sigma(g)\vb w ,
$$

这正是$\sigma(g)T\rho(g)^{-1}$，$T$是$\vb w\otimes f$原来对应的映射。每个张量都是这种项之和，所以那个一一对应和每个$g$都能换先后。

(2) ${g\cdot T=T}$，两边右乘$\rho(g)$，就是${\sigma(g)T=T\rho(g)}$。

(3) 由[不动向量的维数公式](lesson:math.representation-theory.maschke-theorem#thm-fixed-vectors)，$\dim\Hom_G(V,W)$是${W\otimes V^*}$的迹的平均。这个迹是[$\chi_W$乘以$\chi_V$的共轭](lesson:math.representation-theory.characters#thm-dual-character)，平均起来就是$\langle\chi_V,\chi_W\rangle$。
:::

(3) 不要求:term[不可约]{id="math.representation-theory.irreducible-representation"}。所以晶体的那一问，等压法那一头的迹也算出来，做一次内积就行。

反过来也可以问，乘积里什么时候有一个谁也挪不动的量？两本都不能再拆时，答案很干脆。

::anchor{id="thm-trivial-in-product"}
**定理**　设$V$、$W$是有限群$G$的不可约表示。则$V\otimes W$里最多有一份:term[平凡表示]{id="math.representation-theory.trivial-representation"}，有一份当且仅当${W\cong V^*}$。

读法：两本不能再拆的册子，只有互为对偶时，乘起来才留得下一个谁也挪不动的量，而且只有一个。

:::proof
**证明**：[规则也是张量的那条定理](lesson:math.representation-theory.tensor-products#thm-hom-tensor)里，把$V$换成$V^*$。它的对偶又是$V$，所以$W\otimes V$等价于$\Hom(V^*,W)$。里面的不动向量，就是$V^*$到$W$的交缠算子。

$V^*$和$V$的迹互为共轭，自己和自己的内积相同，所以$V^*$也不可约。再用[舒尔引理数交缠算子的那一条](lesson:math.representation-theory.schur-lemma#thm-hom-dimension)，等价时是 1 维，不等价时是 0 维。
:::

边界情况：$V\otimes V$里不一定有平凡表示。

拿$\Z_3$来看，记${\omega=e^{2\pi i/3}}$。它有一本给$[1]$配$\omega$。自己乘自己，配的是$\omega^2$，不是 1。要乘它的对偶才行。

### 对调两个因子

压法有六个数，$V\otimes V$却有九个。差在哪里？压法里$S_{xy}$和$S_{yx}$是同一个数，两个因子对调一下看不出来。

$V\otimes V$里有一个现成的动作，把$\vb v\otimes\vb w$送到$\vb w\otimes\vb v$。它是线性的，记作$\tau$，做两次就复原。所以每个张量$T$都拆得成两份：

$$
T=\tfrac12\bigl(T+\tau T\bigr)+\tfrac12\bigl(T-\tau T\bigr).
$$

前一份对调以后不变，后一份变号。

::anchor{id="def-symmetric-square"}
设$V$是群$G$的$d$维:term[表示]{id="math.representation-theory.representation"}。$V\otimes V$里满足${\tau T=T}$的张量组成子空间$\Sym^2V$，叫作$V$的:term[对称平方]{id="math.representation-theory.symmetric-square"}（symmetric square）。${d\ge2}$时，满足${\tau T=-T}$的张量组成子空间$\Lambda^2V$，叫作$V$的:term[反对称平方]{id="math.representation-theory.alternating-square"}（alternating square）。两者在$G$下都不变，维数是$\frac{d(d+1)}2$和$\frac{d(d-1)}2$，并且${V\otimes V=\Sym^2V\oplus\Lambda^2V}$。

读法：对调两个因子，看不出来的归前一份，变号的归后一份。

为什么都不变：两个因子做的是同一个动作，先对调再动，和先动再对调，结果一样。

维数这样数，取基$\vb b_1,\dots,\vb b_d$。前一份的基有$d$个$\vb b_i\otimes\vb b_i$，每对不同的下标再添一个$\vb b_i\otimes\vb b_j+\vb b_j\otimes\vb b_i$。后一份的基，每对只有一个$\vb b_i\otimes\vb b_j-\vb b_j\otimes\vb b_i$。

三维空间里，前一份是 6 维，正好是压法的六个数。后一份是 3 维，三个数是$v_1w_2-v_2w_1$这样的，也就是叉积的坐标。

边界情况：${d=1}$时，$\Lambda^2V$里只有零向量，不算表示。${d\ge2}$时，两份都不是零，所以$V\otimes V$总是可约的。

:term[特征标]{id="math.representation-theory.character"}怎样算？两份的迹加起来已经知道，是$\chi(g)^2$。还差一个差。而对调$\tau$恰好在前一份上乘 1，在后一份上乘$-1$，拿它就造得出这个差。

::anchor{id="thm-square-characters"}
**定理**　设$V$是群$G$的表示，$G$可以有无限多个元素，$\chi$是$V$的特征标。则对每个${g\in G}$，$g$在$\Sym^2V$上的迹是$\frac12\bigl(\chi(g)^2+\chi(g^2)\bigr)$，在$\Lambda^2V$上的迹是$\frac12\bigl(\chi(g)^2-\chi(g^2)\bigr)$。

读法：两份加起来是$\chi(g)^2$，相减是$\chi(g^2)$。所以要多看一列，每一类平方以后落在哪里。

:::proof
**证明**：取一组基$\vb b_1,\dots,\vb b_d$。记${A=\rho(g)}$，它的一格记作$a_{ki}$，先写行号，后写列号。${A\otimes A}$在两份上的迹，依次记作$p$和$q$。由迹相乘的定理，${p+q=\chi(g)^2}$。

再看先做${A\otimes A}$、后做对调$\tau$。前一份上乘了 1，后一份上乘了$-1$，所以合起来的迹是$p-q$。

直接算这个迹。基向量$\vb b_i\otimes\vb b_j$变成

$$
\tau\Bigl(\sum_{k,l}a_{ki}a_{lj}\,\vb b_k\otimes\vb b_l\Bigr)=\sum_{k,l}a_{ki}a_{lj}\,\vb b_l\otimes\vb b_k .
$$

$\vb b_i\otimes\vb b_j$自己的系数，要${l=i}$，${k=j}$。这一项是$a_{ji}a_{ij}$。全部加起来，恰好是$A^2$的对角线之和，也就是$\chi(g^2)$。

所以${p-q=\chi(g^2)}$。和前一式相加、相减，再除以 2。
:::

拿立方体的旋转试$\Lambda^2V$，$V$是三维空间。各列依次是：

- 不转。
- 绕面心轴转$90^\circ$。
- 绕面心轴转$180^\circ$。
- 绕体对角线转$120^\circ$。
- 绕棱中点轴转$180^\circ$。

做两次以后，转$90^\circ$的成了转$180^\circ$，转$180^\circ$的成了不转：

$$
\begin{array}{lrrrrr}
\chi(g)&3&1&-1&0&-1\\
\chi(g)^2&9&1&1&0&1\\
\chi(g^2)&3&-1&3&0&3\\
\Lambda^2V&3&1&-1&0&-1
\end{array}
$$

最后一行和第一行一样。只看这 24 个旋转，后一份和空间自己:term[等价]{id="math.representation-theory.equivalent-representations"}，所以叉积可以画成箭头，跟着一起转。

量子力学里也有这两份。两个一样的粒子，状态各在$V$里，合起来在$V\otimes V$里。

对调不变的叫:term[玻色子]{id="physics.quantum-mechanics.boson"}（boson），只用前一份。对调变号的叫:term[费米子]{id="physics.quantum-mechanics.fermion"}（fermion），只用后一份。

$V$至少 2 维时，三个以上的$V$乘起来，空间里还有别的份。对调里面的因子，它们既不是处处不变，也不是处处变号，见[对称群的表示与杨图](lesson:math.representation-theory.young-diagrams)。粒子还是只有这两种。

### 要量几个数

现在回答开头的问题。晶体在某个对称下和原来分不出，它的性质也就应当在这个对称下不变。这叫诺伊曼原理（Neumann's principle）。它是物理上的假设，不是定理，拿它来算的数都要靠实验验。

性质要是一条线性规则，要量的个数就是两头的迹做一次内积。食盐还可以更省。它有反演中心（inversion center），也就是把每个方向都反过来，和原来分不出。这时连内积也不用做，数一数奇偶就行。

::anchor{id="thm-invariant-tensors"}
**定理**　设$G$是有限个三阶实正交矩阵组成的群，它作用在${V=\C^3}$上。设$A$是$V^{\otimes k}$的:term[不变子空间]{id="math.representation-theory.invariant-subspace"}（invariant subspace），$B$是$V^{\otimes l}$的不变子空间，都不是零空间。则$A$到$B$的线性规则里，和$G$的每个元素都能换先后的，组成$\langle\chi_A,\chi_B\rangle$维的空间。如果${-I\in G}$，而且$k+l$是奇数，这样的规则只有零。

读法：晶体有反演中心时，两头一共带奇数个方向的性质一概没有。

方向的个数这样数。把每个方向都反过来，跟着反向的箭头算带一个方向，比如电荷挪动、热流。磁场不反向，它像叉积，算带两个。

:::proof
**证明**：前一半就是[交缠算子的维数公式](lesson:math.representation-theory.tensor-products#thm-hom-tensor)。

再看$-I$。它在每个因子上乘$-1$，所以在$A$上一共乘$(-1)^k$。在$B$上是乘$(-1)^l$。规则$T$和它能换先后，就有${(-1)^kT=(-1)^lT}$。

$k+l$是奇数时，${T=-T}$，${T=0}$。
:::

实验室里量的是实数，定理却在复数上数。两边的个数一样。压法、箭头这些空间，都由实系数的向量张成。条件也是一组实系数的线性方程，用实数和用复数解，解空间的维数相同。

拿三样来试。

- 导热。温度往哪边降，是一个箭头，热流也是一个箭头。立方体的旋转下，要量的个数是$\langle\chi,\chi\rangle$，等于 1。[舒尔引理](lesson:math.representation-theory.schur-lemma)那一节说食盐导热只有一个数，说的就是它。
- 压出电。压法带两个方向，箭头带一个，一共三个。食盐有反演中心，3 是奇数，所以是 0。
- 通上电变形。食盐也会变形一点点，变形和电场的平方成正比。电场的平方带两个方向，变形也带两个，一共四个，是偶数，奇偶这一条管不着它。

开头还问，水晶要量几个数。没有对称帮忙时，六个数的压法配三个数的箭头，要量${6\times3=18}$个。对称放行的有几个，拿压法、箭头两行迹做一次内积就知道，见第 4 题。

没有反演中心的晶体，是不是个个压得出电？见第 7 题。算出来的个数不是 0 时，这个数实际有多大，还要去量，甚至可以小到量不出。

### 从一本册子造出全部

把同一个$V$乘了又乘，新的:term[不可约表示]{id="math.representation-theory.irreducible-representation"}会不会一直冒出来，直到一个不缺？

$S_3$的$V_{\mathrm{std}}$乘两次，三种已经齐了。可是:term[符号表示]{id="math.representation-theory.sign-representation"}（sign representation）乘多少次，都只有它自己和平凡的。它分不清不动和轮换一圈，乘多少次还是分不清。

::anchor{id="thm-powers-contain-all"}
**定理**　设$G$是有限群，$V$是$G$的:term[忠实]{id="math.representation-theory.faithful-representation"}（faithful）:term[表示]{id="math.representation-theory.representation"}。则$G$的每个不可约表示，都在某个$V^{\otimes k}$里出现，$k$是不小于 0 的整数。

读法：一本册子只要分得清每个元素，反复自乘就造得出所有的册子。

:::proof
**证明思路**：忠实的册子里，[迹恰好等于维数的只有单位元](lesson:math.representation-theory.characters#thm-character-bound)。$V^{\otimes k}$的迹是$\chi_V^k$，由它数得出每种有几份。怎样由这两点推出每一种都会露面，连同最多要乘几次，见第 6 题。
:::

不同的不可约表示，可以在不同的$k$露面。有没有一个$k$，把它们一次装齐？定理没有说，也在第 6 题里问。

## 几何图像

![上半幅是三行三列的九格。对角线上依次是 v₁w₁、v₂w₂、v₃w₃。对角线右上方三格是两项之和，如 v₁w₂ 加 v₂w₁。这六格涂蓝色，旁边写着：6 格，对调两支箭头不变。对角线左下方三格是两项之差，如 v₁w₂ 减 v₂w₁，涂黄色，旁边写着：3 格，对调两支箭头变号。下半幅是五个四瓣或带腰花瓣的图形，分成两组。左边一组两个，x²−y² 的四个花瓣正对 x 轴和 y 轴，3z²−r² 的两个大花瓣沿 z 轴，腰上另有两个小花瓣沿 x 轴，括号下写着：2 维的一份，花瓣正对着坐标轴。右边一组三个，xy、yz、zx 各有四个花瓣，伸向两根轴之间 45 度的方向，写着：3 维的一份，花瓣伸向两根轴的正中间](squares-and-d-states.svg)

上面是两支箭头的九个乘积，重新组合过。蓝的六格是:term[对称平方]{id="math.representation-theory.symmetric-square"}，黄的三格是:term[反对称平方]{id="math.representation-theory.alternating-square"}。

下面是例 2 用到的五个式子。每个画一张剖面，离中心多远，表示这个方向上的数有多大。深的是正，浅的是负。立方体的旋转只会在同一组里把它们换来换去、相加相减，左边两个到不了右边。

## 例题

### 例 1　拉一张三个原子厚的薄片

单层的二硫化钼（molybdenum disulfide），从正上方看是蜂窝形，六角形的顶点上钼和硫隔一个换一个。石墨烯（graphene）也是蜂窝形，每个顶点都是碳。

把它们沿平面里的某个方向拉一下，哪一张会在平面里出电？要量几个数，电荷往哪边挪？

**为什么想到这么做**：平面里的拉和剪，用二阶对称矩阵$S$记，是平面$V$的:term[对称平方]{id="math.representation-theory.symmetric-square"}。所以数一数它里面有几份$V$就行。想知道电荷往哪边，还得把那一份真的写出来。平面里的箭头可以当复数，转动就是乘一个数，写起来最省事。

**推导**：先看石墨烯。绕六角形的中心转$180^\circ$，碳还落在碳上。在平面里，这就是把每个方向反过来。带的方向一共三个，照食盐的说法，一定没有电。

二硫化钼转$180^\circ$，钼落到了硫上，不行。留下的对称，有转$120^\circ$的$r$，还有三条镜线。取$x$轴从一个钼指向相邻的一个硫，它是一条镜线，沿它的翻折记作$s$。这个群是$D_3$，和$S_3$是同一个群。

$V$的:term[特征标]{id="math.representation-theory.character"}在不动、翻折、转动三类上是$2,0,-1$。翻折平方以后是不动，转动平方以后还是转动。所以

$$
\begin{aligned}
\Sym^2V:&\quad\tfrac12(4+2),\ \tfrac12(0+2),\ \tfrac12(1-1)=3,\ 1,\ 0,\\
\Lambda^2V:&\quad\tfrac12(4-2),\ \tfrac12(0-2),\ \tfrac12(1+1)=1,\ -1,\ 1 .
\end{aligned}
$$

前一个是${\mathbf1\oplus V}$，后一个是符号的那一行$\sgn$。对称平方里恰好有一份$V$，所以只要量 1 个数。

再写出来。两支箭头写成复数${z=x_1+iy_1}$，${w=x_2+iy_2}$，记${\omega=e^{2\pi i/3}}$。转动$r$把箭头乘以$\omega$，翻折$s$把箭头换成共轭，两支都一样。

两支箭头各取一个，取不取共轭随意，乘出来只有$zw$、$\bar zw$和这两个的共轭。转动时每一个都只乘上一个数，要找的份就藏在里面。

先看$\bar zw$。转动时$\bar\omega\omega$消掉，它不变。翻折时它变成自己的共轭，实部不变，虚部变号。所以

$$
x_1x_2+y_1y_2,\qquad x_1y_2-y_1x_2
$$

依次是平凡的一份和符号的一份。前者是点积，后者是带正负号的面积。

再看$u=\overline{zw}$。转动时它乘上$\overline{\omega^2}$，也就是$\omega$。翻折时它变成$\bar u$。这和箭头$z$的变法一模一样，所以$u$就是那一份$V$：

$$
u=(x_1x_2-y_1y_2)-i\,(x_1y_2+y_1x_2).
$$

把两两相乘换成$S$的数，规则就写出来了：

$$
\vb P=c\,\bigl(S_{xx}-S_{yy},\ -2S_{xy}\bigr).
$$

$c$就是要量的那个数。

**白话**：沿$x$轴拉，电荷沿$x$轴挪。改成沿$y$轴拉，电荷还是沿$x$轴挪，只是反了个向。两支箭头乘出了第三支。奥妙在转两个$120^\circ$就等于倒转一个，乘出来的倒着转，取个共轭又正了过来。

2014 年，真有人把这样的薄片拉出了电。单层的有，两层叠起来，上下两层朝向相反，就没有了。

### 例 2　五个状态分成两级

孤立的原子里，$d$态有五个，能量相同。它们随方向变化的部分，可以取成下面五个二次式：

$$
x^2-y^2,\quad3z^2-r^2,\quad xy,\quad yz,\quad zx,\qquad r^2=x^2+y^2+z^2 .
$$

把原子放进晶体，四周的邻居排得和立方体一样对称。五个状态的能量还相同吗？最多分成几级？

**为什么想到这么做**：二次式就是两个方向对称地乘在一起，全体二次式是:term[对称平方]{id="math.representation-theory.symmetric-square"}，6 维。去掉怎样转都不变的$r^2$，剩下的 5 维就是$d$态。[舒尔引理](lesson:math.representation-theory.schur-lemma)第 8 题当已知用过${6=1+2+3}$，没有说每一份为什么不能再拆。现在用迹来补上。

**推导**：$V$是三维空间，讲解里已经列出$\chi(g)^2$和$\chi(g^2)$两行。相加除以 2，

$$
\Sym^2V:\quad 6,\ 0,\ 2,\ 0,\ 2 .
$$

自己和自己做内积，各类有$1,6,3,8,6$个，

$$
\tfrac1{24}(36+0+12+0+24)=3 .
$$

3 只能是${1+1+1}$，所以恰好三份，两两不:term[等价]{id="math.representation-theory.equivalent-representations"}，每一份都:term[不可约]{id="math.representation-theory.irreducible-representation"}。

再认是哪三份。第 8 题那三份，换成二次式是：

- 1 维：$r^2$的倍数。
- 2 维：$ax^2+by^2+cz^2$，其中${a+b+c=0}$。
- 3 维：$xy$、$yz$、$zx$配上系数加起来。

三份都留得住，一共又恰好只能拆成三份，所以每一份都不能再拆。

迹也对得上。平凡的那一行是$1,1,1,1,1$，2 维的那一行是$2,0,2,-1,0$。从上面减去这两行，得

$$
3,\ -1,\ -1,\ 0,\ 1 ,
$$

正是表里$V_{\mathrm{std}}$的那一行。它不是三维空间自己的那一行，差在两列的正负号上。

所以$d$态的:term[特征标]{id="math.representation-theory.character"}是${6-1,\ 0-1,\ 2-1,\ 0-1,\ 2-1}$，也就是$5,-1,1,-1,1$，拆成 2 维和 3 维各一份。

能量和 24 个旋转都能换先后。由[几份互不等价时的那条定理](lesson:math.representation-theory.schur-lemma#thm-intertwiner-blocks)，它在每一份上只是乘一个数。所以五个状态最多分成两级，一级两个，一级三个。

**白话**：图里看得出是哪两级。邻居要是正坐在六个面的方向上，头两个的花瓣就直冲着邻居，后三个伸向空当，能量自然不同。至于哪一级高、差多少，对称说不出来，要看邻居是什么。

1929 年，贝特（Hans Bethe）就这样把原子的能级一种一种地算过去，见第 3 题。邻居不全一样远时还会再分，[对称性与守恒量](lesson:physics.quantum-mechanics.symmetries)第 3 题的那五个状态就分成了四级。

## 常见误区

- 「两本册子都不能再拆，乘起来也不能再拆。」${d\ge2}$时，$V\otimes V$一定可约，因为:term[对称平方]{id="math.representation-theory.symmetric-square"}和:term[反对称平方]{id="math.representation-theory.alternating-square"}都留得住。两本里有一本是 1 维时，这句话倒是对的。
- 「$V\otimes V$分成对称、反对称两份，所以恰好是两份:term[不可约]{id="math.representation-theory.irreducible-representation"}的。」这两份自己还可以再拆。例 2 里，6 维的对称平方又拆成了三份。
- 「:term[张量积]{id="math.representation-theory.tensor-product-representation"}的维数大，里面总该有原来的$V$。」不一定。$\Z_3$里配$\omega$的那一本，自己乘自己得到配$\omega^2$的，里面没有原来的那一本。
