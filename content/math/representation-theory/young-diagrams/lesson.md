---
id: math.representation-theory.young-diagrams
title: |
  对称群的表示与杨图
goal: |
  会用杨图列出对称群的不可约表示，用钩长公式求出它们的维数，并说明几个同样的东西合在一起时有哪几种对称型。
prerequisites: [math.representation-theory.tensor-products]
minutes: 102
summary: |
  $S_n$的不可约表示和$n$格的杨图一一对应，维数由钩长算出。
status: reviewed
---

## 这一节要回答的问题

1926 年 11 月 12 日，维格纳（Eugene Wigner）交出一篇论文，把三个电子的对称算清了。他在末尾承认，电子再多，这套办法就繁得没法用。

他去问冯·诺伊曼（John von Neumann）。冯·诺伊曼叫他去读舒尔（Issai Schur）讲:term[特征标]{id="math.representation-theory.character"}（character）的文章。26 日，任意$n$个电子的论文也交了出去，前后只隔两个星期。

那里面的答案简单得出奇。把$n$写成几个正整数之和，有几种写法，$n$个一样的东西最多就有几种对称型。拆一个整数，凭什么管得住电子？

## 讲解

### 三个电子，八种写法

沿一根轴去测电子的:term[自旋]{id="physics.quantum-mechanics.spin"}（spin），不是朝上就是朝下。三个电子只看自旋，有${2^3=8}$种写法。按朝下的个数分成四组：

$$
\begin{array}{c}
\uparrow\uparrow\uparrow\\
\uparrow\uparrow\downarrow\quad\uparrow\downarrow\uparrow\quad\downarrow\uparrow\uparrow\\
\uparrow\downarrow\downarrow\quad\downarrow\uparrow\downarrow\quad\downarrow\downarrow\uparrow\\
\downarrow\downarrow\downarrow
\end{array}
$$

给每种写法配一个系数，加起来，就是 8 维空间里的一个向量。对调两个电子，就是把两个位置上的箭头换过来。朝下的个数不变，所以四组各管各的。

第一组、最后一组，怎样换都不动，各是一份:term[平凡表示]{id="math.representation-theory.trivial-representation"}（trivial representation）$\mathbf1$。

第二组只要说清朝下的那个在哪里。换位置，就是把 1、2、3 三个号码换来换去。这是$S_3$调换三个坐标，[拆成$\mathbf1$和标准表示](lesson:math.representation-theory.irreducible-representations#def-standard-representation)（standard representation）$V_{\mathrm{std}}$。

第三组只要说清朝上的在哪里，也一样。所以

$$
8\ \text{维}=4\,\mathbf1\oplus2V_{\mathrm{std}} .
$$

三个电子的自旋，对称型只有两种。一种怎样对调都不变，占 4 维。[全同粒子](lesson:physics.quantum-mechanics.identical-particles)那一节说「剩下的 4 维里，对调不同的两个，结果不一样」，那 4 维就是两份$V_{\mathrm{std}}$。

拿里面的一个向量看看：

$$
\vb u=\ \uparrow\uparrow\downarrow\ -\ \downarrow\uparrow\uparrow .
$$

对调第 1、第 3 个位置，它变成$-\vb u$。对调第 1、第 2 个位置，它变成$\uparrow\uparrow\downarrow-\uparrow\downarrow\uparrow$，既不是$\vb u$，也不是$-\vb u$。[表示的张量积](lesson:math.representation-theory.tensor-products)说，三个以上的因子乘起来，还有别的份。说的就是这种。

:term[符号表示]{id="math.representation-theory.sign-representation"}（sign representation）一份也没有。只有两种箭头，三个位置上总有两个相同。对调这两个，写法没变，就谈不上变号。

位置多了，不能总这样一组一组看。先把换位置这件事说清楚，再求它的迹。

::anchor{id="def-place-permutation"}
设$V$是$d$维复向量空间，${n\ge1}$。让置换（permutation）${\sigma\in S_n}$把$V^{\otimes n}$里第$i$个位置上的因子挪到第$\sigma(i)$个位置，对每个$i$都这样做，得到$S_n$在$V^{\otimes n}$上的一个:term[表示]{id="math.representation-theory.representation"}（representation），叫作换位置的表示（place-permutation representation）。

读法：每样东西是什么状态不变，变的是第几个。

为什么它是表示：先做$\tau$，第$i$个因子到了$\tau(i)$。再做$\sigma$，它到$\sigma(\tau(i))$。这和直接做$\sigma\tau$一样。

边界情况：这里动的是$S_n$。[$V^{\otimes n}$上每个因子做同一个动作](lesson:math.representation-theory.tensor-products#def-tensor-representation)，动的是另一个群，两件事别混。

::anchor{id="thm-place-character"}
**定理**　设$V$是$d$维的，${\sigma\in S_n}$写成不相交的轮换（cycle）之积时一共有$c(\sigma)$个轮换，不动的元素各算一个。则$\sigma$在$V^{\otimes n}$上换位置，迹是$d^{\,c(\sigma)}$。

读法：一个轮换里的位置得写同一个字母，几个轮换就有几次自由挑选。

:::proof
**证明**：取$V$的一组基，当作$d$个字母。$n$个字母排成一串，叫一个词，对应$V^{\otimes n}$的一个基向量。换位置把词换成词，所以[迹就是不动的词的个数](lesson:math.representation-theory.characters#thm-permutation-character)。

$\sigma$不改变一个词，当且仅当第$i$个字母总和第$\sigma(i)$个相同。也就是同一个轮换里的字母全相同。每个轮换有$d$种挑法，彼此不相干。
:::

拿三个电子查一遍，${d=2}$。不动的有三个轮换，对调有两个，轮换一圈是一个，所以迹是$8,4,2$。三类各有$1,3,2$个元素。和$S_3$的三行做内积：

$$
\begin{aligned}
\mathbf1:&\quad\tfrac16(8+12+4)=4,\\
\sgn:&\quad\tfrac16(8-12+4)=0,\\
V_{\mathrm{std}}:&\quad\tfrac16(16+0-4)=2 .
\end{aligned}
$$

和上面一组一组数的一样。

### 几种拆法，几种不可约表示

三个电子只露出两种对称型，$S_3$却有三种:term[不可约表示]{id="math.representation-theory.irreducible-representation"}（irreducible representation）。电子换成别的东西，状态多一些，第三种也会露面。所以先问$S_n$一共有几种。

::anchor{id="def-partition"}
设$n$是正整数。把$n$写成若干个正整数之和，不计次序，每一种写法叫作$n$的一个:term[分拆]{id="math.representation-theory.partition"}（partition），记作${\lambda=(\lambda_1,\dots,\lambda_k)}$，约定从大到小写。

4 有五个分拆：

$$
(4),\quad(3,1),\quad(2,2),\quad(2,1,1),\quad(1,1,1,1).
$$

读法：把$n$掰成几份，只管每份多大，不管先后。为什么从大到小写：不计次序，就得约定只写其中一种，免得重复。

边界情况：$(n)$只有一项，也算。1 只有一个分拆。逻辑里把集合分成几块，英文也叫 partition，那里叫划分，是另一件事。

::anchor{id="thm-sn-irreducible-count"}
**定理**　$S_n$两两不:term[等价]{id="math.representation-theory.equivalent-representations"}（equivalent）的不可约表示，种数等于$n$的分拆的个数。

:::proof
**证明**：[不可约表示的种数等于共轭类的个数](lesson:math.representation-theory.regular-representation#thm-number-of-irreducibles)。[$S_n$里两个置换共轭，当且仅当轮换型相同](lesson:math.abstract-algebra.class-equation#thm-sn-conjugacy)。轮换型（cycle type）就是把$n$拆成各轮换长度之和，每一种拆法都做得出。
:::

读法：$S_4$有五种，$S_5$有七种，都不必先写出矩阵。

个数对上了，可是只对上了个数。五个分拆和五种不可约表示，谁配谁？定理一个字也没有说。要配对，先把分拆画出来。

::anchor{id="def-young-diagram"}
设${\lambda=(\lambda_1,\dots,\lambda_k)}$是$n$的分拆。从上到下画$k$行格子，第$i$行画$\lambda_i$格，左边对齐，得到的图形叫作$\lambda$的:term[杨图]{id="math.representation-theory.young-diagram"}（Young diagram），也用$\lambda$记它。

比如${(3,1)}$和${(2,2)}$：

$$
\begin{array}{l}\square\square\square\\[-2pt]\square\end{array}\qquad\qquad
\begin{array}{l}\square\square\\[-2pt]\square\square\end{array}
$$

读法：一行一项，长的在上面。

为什么要画：写成数，只看得见行。画出来，列也看得见，后面两样都要用。

边界情况：上短下长的图不算，那是同一个分拆没有照约定写。

### 一步冒出一种

现在来配对。开头那八种写法，是按朝下的有几个分的组。照样来：手里有四个位置，照一个:term[分拆]{id="math.representation-theory.partition"}发字母，看对调位置以后冒出哪些对称型。

$(2,1,1)$就是两个 1、一个 2、一个 3，排成词有 12 种。$(4)$是四个 1，只有 1111 一种。

::anchor{id="def-word-representation"}
设${\lambda=(\lambda_1,\dots,\lambda_k)}$是$n$的分拆。取全部由$\lambda_1$个 1、$\lambda_2$个 2……$\lambda_k$个$k$排成的词，$S_n$照换位置的办法调换它们，得到的:term[置换表示]{id="math.representation-theory.permutation-representation"}（permutation representation）记作$M^\lambda$。

读法：一行有多长，那个字母就重复几次。对调两个相同的字母，看不出来。

边界情况：$M^{(n)}$只有一个词，就是$\mathbf1$。$M^{(1,\dots,1)}$里字母各不相同，每个词由 12…$n$换一次得来，它就是:term[正则表示]{id="math.representation-theory.regular-representation"}（regular representation）。

数不动的词，得到$S_4$的五个$M^\lambda$的迹。列的次序照[$S_4$的特征标表](lesson:math.representation-theory.character-tables#def-sign-representation)：

$$
\begin{array}{lrrrrr}
&e&(1\ 2\ 3\ 4)&(1\ 2)(3\ 4)&(1\ 2\ 3)&(1\ 2)\\
M^{(4)}&1&1&1&1&1\\
M^{(3,1)}&4&0&0&1&2\\
M^{(2,2)}&6&0&2&0&2\\
M^{(2,1,1)}&12&0&0&0&2\\
M^{(1,1,1,1)}&24&0&0&0&0
\end{array}
$$

比如$(1\ 2)$不改变的$(2,2)$型的词，前两个字母得相同，只有 1122 和 2211。

拿它们和:term[特征标表]{id="math.representation-theory.character-table"}（character table）的五行各做内积。表里有一种 2 维的，记作$W$，迹是$2,0,2,-1,0$。比如它在$M^{(2,2)}$里的份数是

$$
\tfrac1{24}(1\cdot2\cdot6+6\cdot0+3\cdot2\cdot2+8\cdot0+6\cdot0)=1 .
$$

别的照做。最后一种不可约的，是$V_{\mathrm{std}}$乘上符号。全拆出来是

$$
\begin{aligned}
M^{(4)}&=\mathbf1,\\
M^{(3,1)}&=\mathbf1\oplus V_{\mathrm{std}},\\
M^{(2,2)}&=\mathbf1\oplus V_{\mathrm{std}}\oplus W,\\
M^{(2,1,1)}&=\mathbf1\oplus2V_{\mathrm{std}}\oplus W\oplus(V_{\mathrm{std}}\otimes\sgn),\\
M^{(1,1,1,1)}&=\mathbf1\oplus3V_{\mathrm{std}}\oplus2W\oplus3(V_{\mathrm{std}}\otimes\sgn)\oplus\sgn .
\end{aligned}
$$

从上往下看，每一行恰好多出一个新面孔，而且头一次露面只有一份。五行出来五个。谁配谁，这就定了。

别的$n$也这样。要先说清「从上往下」是什么次序：两个分拆，先比第一行，长的在前。

::anchor{id="thm-specht"}
**定理**　设${n\ge1}$。把$n$的分拆排成一列，第一行长的在前，第一行一样长就比第二行，照此往下。则每个$M^\lambda$里，恰有一种:term[不可约表示]{id="math.representation-theory.irreducible-representation"}没有在前面的各个$M^\mu$里出现过，而且它在$M^\lambda$里只有一份，记作$S^\lambda$。不同的$\lambda$给出不:term[等价]{id="math.representation-theory.equivalent-representations"}的$S^\lambda$，$S_n$的每种不可约表示都等价于其中一个。

这是定理，这里不证。

这一节一共有五条定理只叙述、不证，各拿小的图核对：

- 每个图配一种，就是上面这一条。${n=4}$的，刚才逐个对过了。
- 怎样把$S^\lambda$挑出来。拿三个电子的 8 维空间验。
- 撤走一个东西以后怎样拆。拿$S_4$的两种迹验。
- 维数的公式。拿四个小图验，两行的图在第 5 题里证。
- 图翻过来是哪一种。拿$S_4$的五种验。

别的定理，都从这五条和前面的小节推出来，写了证明。

读法：一个:term[杨图]{id="math.representation-theory.young-diagram"}，一种对称型，不重也不漏。$S^\lambda$的上标写着图，指的是一种对称型。$S_n$的下标写着数，指的是群。

为什么要照这个次序：$M^\lambda$里装的对称型，除了$S^\lambda$自己，图都排在$\lambda$前面。照这个次序走到$\lambda$，别的都见过了，新的只剩一种。

倒过来就不灵。要是从$(1,1,1,1)$看起，五种一齐冒出来，分不清谁配谁。

三种有名字的，现在能认出来。

- $S^{(n)}$是$\mathbf1$，由头一个词看出。
- ${n\ge2}$时，$S^{(n-1,1)}$是$V_{\mathrm{std}}$。词里只有一个 2，说清它在第几个位置就行，所以${M^{(n-1,1)}=\mathbf1\oplus V_{\mathrm{std}}}$。
- ${n\ge2}$时，$S^{(1,\dots,1)}$是$\sgn$。别的$M^\lambda$，每个词都有两个相同的字母。对调这两处，词没有变，系数却要变号，只好是 0。所以$\sgn$非等到最后一步不可。

$S_4$的五种，照这个办法各有了自己的图：

$$
\begin{array}{ccccc}
(4)&(3,1)&(2,2)&(2,1,1)&(1,1,1,1)\\
\mathbf1&V_{\mathrm{std}}&W&V_{\mathrm{std}}\otimes\sgn&\sgn
\end{array}
$$

### 行里相加，列里相减

知道有这么一份，怎样把它从$M^\lambda$里挑出来？先拿三个不同的字母试。1、2、3 有六种排法，张成 6 维，就是$S_3$的:term[正则表示]{id="math.representation-theory.regular-representation"}。里面混着三样：一份$\mathbf1$，一份$\sgn$，两份$V_{\mathrm{std}}$。

怎样只留中间那样？两头的各有一个弱点。

- 对调第 1、第 2 个位置，和原来的相加。在$\sgn$里，对调要变号，加起来是 0。
- 对调第 1、第 3 个位置，从原来的里减去。在$\mathbf1$里，对调什么也没变，减出来是 0。

两步接着做，两头都没了。拿 123 试一次。第一步得$123+213$，第二步得

$$
123+213-321-312 .
$$

系数加起来是 0，$\mathbf1$不在里面了。各乘上排列的符号再加，是${1-1+1-1=0}$，$\sgn$也不在里面了。剩下的全在中间那样里。

1900 年，杨（Alfred Young）给出的办法就是这样：行里相加，列里相减。他是英国人，后来当了乡村牧师。

::anchor{id="def-young-symmetrizer"}
设$S_n$在$V$上有一个:term[表示]{id="math.representation-theory.representation"}，在$n$格的:term[杨图]{id="math.representation-theory.young-diagram"}$\lambda$里填 1 到$n$，每个数用一次，记作$T$。算子$c_T$分两步做：先取全部只在各行之内调换数的置换，各作用一遍，加起来；再取全部只在各列之内调换数的置换，各作用一遍，乘上自己的符号，加起来。$c_T$叫作杨对称化子（Young symmetrizer）。

读法：同一行的先揉到分不出彼此，再让同一列的一对调就变号。

先看${n=2}$。图是一行时，$c_T$把${\vb v\otimes\vb w}$变成${\vb v\otimes\vb w+\vb w\otimes\vb v}$，落进:term[对称平方]{id="math.representation-theory.symmetric-square"}（symmetric square）。图是一列时，中间换成减号，落进:term[反对称平方]{id="math.representation-theory.alternating-square"}（alternating square）。

再看${n=3}$，图是$(2,1)$，第一行填 1、2，第二行填 3。对 123 做的正是刚才那两步。换成 112，得$2(112-211)$。朝上写 1，朝下写 2，这就是开头那个$\vb u$的 2 倍。

::anchor{id="thm-young-symmetrizer"}
**定理**　设$S_n$在有限维空间$V$上有一个表示，$T$是$n$格的杨图$\lambda$的一种填法，$c_T$是它的杨对称化子。则$c_T$的像的维数，等于$S^\lambda$在$V$里的:term[重数]{id="math.representation-theory.multiplicity"}（multiplicity）。从像里任取一个不为零的向量，让$S_n$挪动它，张成的子空间恰是一份$S^\lambda$。

这是定理，这里不证。

读法：$c_T$从每一份$S^\lambda$里各挑出一个方向，别的对称型一律清零。

拿 8 维空间验一次，还用上面那个$T$。111 和 222 变成 0。

- 112、121、211 依次变成${112-211}$的$2,-1,-1$倍。
- 122、212、221 依次变成${122-221}$的$1,1,-2$倍。

像是 2 维，$V_{\mathrm{std}}$正好两份。

为什么两样都要做：看刚才的 123，只做列，还混着$\sgn$。只做行，还混着$\mathbf1$。先后只是约定，先列后行也挑得出同一种对称型，方向一般不同。

边界情况：格子里的数换个填法，$c_T$一般会变，挑出的方向也跟着变，挑的还是同一种对称型。只有一行或一列的图，怎样填都是同一个。

### 竖着的格子，要靠状态撑起来

三个电子的:term[自旋]{id="physics.quantum-mechanics.spin"}里没有$\sgn$，因为状态只有两种。一般地，状态少了，哪些:term[杨图]{id="math.representation-theory.young-diagram"}会缺席？

::anchor{id="thm-tensor-power-symmetry"}
**定理**　设$V$是$d$维的，${d\ge1}$，$\lambda$是$n$格的杨图。$S_n$在$V^{\otimes n}$上换位置，则$S^\lambda$在里面出现，当且仅当$\lambda$的行数不超过$d$。

读法：同一列里的几样东西，状态得各不相同。所以一列最多排$d$格。同一行里的，可以一样。

:::proof
**证明**：设行数大于$d$。任取一种填法$T$，看$c_T$怎样作用在一个词上。第一步得到若干个词相加，每个词再单独做第二步。

第一列的格子多于$d$个，字母只有$d$种。所以第一列的位置里，总有两处字母相同。先对调这两处，词不变，符号却相反，所以第二步的各项两两配对，全消掉了。

于是$c_T$把每个词都变成 0。由[杨对称化子的定理](lesson:math.representation-theory.young-diagrams#thm-young-symmetrizer)，$S^\lambda$一份也没有。

再设行数不超过$d$。$M^\lambda$的词用到的字母不多于$d$个，全在$V^{\otimes n}$里。所以$M^\lambda$是$V^{\otimes n}$的一部分，它里面有$S^\lambda$。
:::

这个证明用到了$S^\lambda$的来历和杨对称化子那两条，它们都没有证。${n=3}$时，下面用迹另算一遍。

边界情况：${d=1}$时，只有一行的图。全是同一个状态，怎样换都看不出。

${n=3}$时，各有几份，用迹就算得出来。$S_3$的不动、对调、轮换，迹依次是$d^3,d^2,d$。和三行做内积，份数是

$$
\begin{array}{lll}
(3)&\mathbf1&\frac{d(d+1)(d+2)}6\\[8pt]
(2,1)&V_{\mathrm{std}}&\frac{d(d^2-1)}3\\[8pt]
(1,1,1)&\sgn&\frac{d(d-1)(d-2)}6
\end{array}
$$

中间那种每份 2 维，三样合起来恰好是$d^3$。

### 一次添一格

$S^\lambda$是几维？${n=4}$有表可查，再大就没有了。换个办法，从小往大长。

让$S_4$只调换前三个，第四个站着不动，剩下的就是$S_3$。拿$S^{(3,1)}$做一遍。前三个里不动、对调两个、轮换三个，放在$S_4$里，还是不动、对调两个、轮换三个。所以从$S_4$的表里照抄这三格，迹是$(3,1,0)$。

和$\mathbf1$做内积，${\tfrac16(3+3\cdot1+2\cdot0)=1}$，里面有一份$\mathbf1$。减去它的$(1,1,1)$，剩下$(2,0,-1)$。这正是$S_3$的$V_{\mathrm{std}}$那一行。

$S^{(2,2)}$也照抄，直接就是$(2,0,-1)$。所以只看$S_3$时，

$$
S^{(3,1)}\cong S^{(3)}\oplus S^{(2,1)},\qquad S^{(2,2)}\cong S^{(2,1)} .
$$

再看图。$(3,1)$拿掉一格，可以变成$(3)$，也可以变成$(2,1)$。$(2,2)$只能拿掉右下角，变成$(2,1)$。

::anchor{id="thm-branching"}
**定理（分支规则，branching rule）**　设${n\ge2}$，$\lambda$是$n$格的:term[杨图]{id="math.representation-theory.young-diagram"}。让$S_n$里不动$n$的置换组成$S_{n-1}$。则$S^\lambda$只看$S_{n-1}$时，:term[等价]{id="math.representation-theory.equivalent-representations"}于若干个$S^\mu$的直和（direct sum），$\mu$取遍$\lambda$去掉一格以后仍是杨图的那些图，每个出现一次。

这是定理，这里不证。

读法：撤走一个人，剩下的对称型，就是图上去掉一个角。只有右边、下边都没有格子的，才去得掉。

反过来，每个图都是从一格起，一次添一格长出来的。把第几次添的记在格子里，就成了一张表。

::anchor{id="def-standard-tableau"}
设$\lambda$是$n$格的杨图。在格子里填 1 到$n$，每个数用一次，使每一行从左到右变大，每一列从上到下变大，得到的叫作一张形状是$\lambda$的:term[标准杨表]{id="math.representation-theory.standard-young-tableau"}（standard Young tableau）。

$(3,1)$有三张，$(2,2)$有两张：

$$
\begin{array}{l}\boxed1\boxed2\boxed3\\ \boxed4\end{array}\quad
\begin{array}{l}\boxed1\boxed2\boxed4\\ \boxed3\end{array}\quad
\begin{array}{l}\boxed1\boxed3\boxed4\\ \boxed2\end{array}\qquad\qquad
\begin{array}{l}\boxed1\boxed2\\ \boxed3\boxed4\end{array}\quad
\begin{array}{l}\boxed1\boxed3\\ \boxed2\boxed4\end{array}
$$

读法：一张表，是这个图的一部生长史。为什么要两个方向都变大：每添一格，停下来看，都得是一个杨图。

边界情况：只有一行，或者只有一列时，只有一张。1 总在左上角。

::anchor{id="thm-dimension-tableaux"}
**定理**　$S^\lambda$的维数，等于形状是$\lambda$的标准杨表的张数。

:::proof
**证明**：对$n$归纳（induction）。${n=1}$时两边都是 1。

设${n\ge2}$，结论对$n-1$格成立。由[分支规则](lesson:math.representation-theory.young-diagrams#thm-branching)，$\dim S^\lambda$是各个$\dim S^\mu$之和，$\mu$是去掉一格得到的图。

标准杨表里，$n$的右边、下边都没有格子，去掉它，得到一张形状是某个$\mu$的表。反过来，每张这样的表，在去掉的地方补上$n$，又是原来形状的表。所以张数也是同样几个数之和。
:::

读法：$S_4$的 3 维、2 维从哪里来，不用找立方体了，数填表的办法就行。

### 钩子

$(3,2)$的表，一张一张写，有五张。格子有十几个时，动辄几百张，写不过来。能不能看着图就算出张数？

不管大小随便填，有$n!$种。先看它是张数的几倍：

$$
\begin{array}{ll}
(2,1):&6\div2=3\\
(3,1):&24\div3=8\\
(2,2):&24\div2=12\\
(3,2):&120\div5=24
\end{array}
$$

这些数藏在图上哪里？看$(2,1)$。站在左上角那一格，往右、往下看，连自己看见 3 格。

$(3,1)$也这样看。左上角看见 4 格，它右边那一格看见 2 格，别的两格只看见自己，${4\times2=8}$。另外两个图是不是也这样？先给看见的格数起个名字。

::anchor{id="def-hook-length"}
取:term[杨图]{id="math.representation-theory.young-diagram"}$\lambda$的一格。这一格自己，加上同一行里在它右边的格子，加上同一列里在它下边的格子，一共的格数，叫作这一格的:term[钩长]{id="math.representation-theory.hook-length"}（hook length）。

$(3,2)$各格的钩长，写进格子里是

$$
\begin{array}{l}\boxed4\boxed3\boxed1\\ \boxed2\boxed1\end{array}
$$

读法：从这一格往右、往下各看到底，看见几格。左上角的那一格，右边有 2 格，下边有 1 格，加上自己是 4。

边界情况：拐弯处的自己只算一次。角上去得掉的格子，钩长是 1。

::anchor{id="thm-hook-length"}
**定理（钩长公式，hook length formula）**　设$\lambda$是$n$格的杨图，各格的钩长乘起来是$H$。则形状是$\lambda$的:term[标准杨表]{id="math.representation-theory.standard-young-tableau"}恰有$\frac{n!}H$张，所以${\dim S^\lambda=\frac{n!}H}$。

这是定理，这里不证，两行的图在第 5 题里证。

读法：$n!$是随便填的办法数。钩子越长，要守的大小规矩越多，留下的就越少。

拿前面四个倍数来验。钩长乘起来，依次是

$$
3\cdot1\cdot1=3,\quad4\cdot2\cdot1\cdot1=8,\quad3\cdot2\cdot2\cdot1=12,\quad4\cdot3\cdot1\cdot2\cdot1=24 ,
$$

四个都对上了。

单看式子，连它除得尽都不明显。可是左边是维数，非是整数不可，所以$n!$总能被全部钩长之积除尽。

### 横过来看

$S_4$的维数是$1,3,2,3,1$，前后对称。图也一样：$(3,1)$沿对角线翻过来，就是$(2,1,1)$。

::anchor{id="def-conjugate-partition"}
把:term[杨图]{id="math.representation-theory.young-diagram"}$\lambda$的行改成列、列改成行，得到的杨图叫作$\lambda$的转置（conjugate partition），记作$\lambda'$。

比如$(4)$的转置是$(1,1,1,1)$，$(2,2)$的是它自己。

::anchor{id="thm-transpose"}
**定理**　设${n\ge2}$，$\lambda$是$n$格的杨图。则$S^{\lambda'}$:term[等价]{id="math.representation-theory.equivalent-representations"}于$S^\lambda\otimes\sgn$。

这是定理，这里不证。$S_4$的五种，由上面的对照逐个看得出来。$\mathbf1$和$\sgn$互换，两种 3 维的互换，$W$不变。

读法：图沿对角线翻过来，整本册子就乘上符号。

为什么会这样，回头看[杨对称化子](lesson:math.representation-theory.young-diagrams#def-young-symmetrizer)。要从$V\otimes\sgn$里挑$S^\lambda$，照样行里相加，列里相减。可是乘上$\sgn$以后，每个置换多带一个自己的符号。放回$V$里看，做的就成了行里相减，列里相加。

把图翻过来，行变成列，列变成行。于是做的正是$\lambda'$的那两步，只是先列后行，先后又不影响挑中哪一种。所以在$V\otimes\sgn$里取一份$S^\lambda$。放回$V$里看，它就是一份$S^{\lambda'}$。

有了它，两种对称型怎样拼到一起，就说得清了。

电子不只有:term[自旋]{id="physics.quantum-mechanics.spin"}，还有位置。对调两个电子，位置和自旋一起换。整个状态的规矩很严，对调任意两个都得变号。单看位置、单看自旋，却可以不守。

::anchor{id="thm-symmetric-pairs"}
**定理**　设${n\ge2}$，$\lambda$、$\mu$是$n$格的杨图。$S^\lambda\otimes S^\mu$里最多有一份$\mathbf1$，有一份当且仅当${\mu=\lambda}$。最多有一份$\sgn$，有一份当且仅当${\mu=\lambda'}$。

读法：要整个不变，两边的图得一样。要整个变号，两边的图得互为转置。

:::proof
**证明**：$S_n$里，一个置换和它的逆轮换型相同，所以共轭，[特征标全是实数](lesson:math.representation-theory.character-tables#thm-real-table)。因此$S^\lambda$和它的:term[对偶表示]{id="math.representation-theory.dual-representation"}（dual representation）迹处处相同，两者等价。由[乘积里的平凡表示](lesson:math.representation-theory.tensor-products#thm-trivial-in-product)，${S^\lambda\otimes S^\mu}$里最多有一份$\mathbf1$。有一份当且仅当${S^\mu\cong S^\lambda}$，也就是${\mu=\lambda}$。

再看$\sgn$。整个乘积再乘上$\sgn$，里面的$\sgn$就变成$\mathbf1$，份数不变。由[转置的定理](lesson:math.representation-theory.young-diagrams#thm-transpose)，乘上以后是${S^\lambda\otimes S^{\mu'}}$。它里面有$\mathbf1$，当且仅当${\mu'=\lambda}$，两边再转置一次，就是${\mu=\lambda'}$。
:::

维格纳要的正是这种搭配。电子的自旋只有两种状态，自旋的图最多两行，所以位置的图最多两列。

三个电子时，自旋是$(3)$，位置就得是$(1,1,1)$。自旋是$(2,1)$，位置也得是$(2,1)$。

一般的粒子也一样。对调不变的叫:term[玻色子]{id="physics.quantum-mechanics.boson"}（boson），整个状态只许一行。对调变号的叫:term[费米子]{id="physics.quantum-mechanics.fermion"}（fermion），整个状态只许一列。中间的图，只用来说位置、自旋这些部分。

回头答开头那一问。对称型就是$S_n$的:term[不可约表示]{id="math.representation-theory.irreducible-representation"}，它的种数等于共轭类的个数。共轭类看轮换的长短，轮换的长短就是$n$的一种拆法。电子不认识整数，只认识对调。

## 几何图像

![四层杨图，从上到下是 1 格、2 格、3 格、4 格。第一层一个图，只有一格，维数 1。第二层两个图：一行两格，一列两格，维数都是 1。第三层三个图：一行三格，维数 1；上行两格、下行一格，维数 2；一列三格，维数 1。第四层五个图：一行四格，维数 1；上行三格、下行一格，维数 3；两行各两格，维数 2；上行两格、下面两行各一格，维数 3；一列四格，维数 1。添一格能得到的，上下用线连起来：第三层的一行三格连着第四层的头两个，中间那个连着第四层的中间三个，一列三格连着第四层的后两个](young-lattice.svg)

:term[杨图]{id="math.representation-theory.young-diagram"}一格一格往下长。去掉一格就能变成上面那个图的，用线连起来。

每个图下面写着维数。从第二层起，它等于上一层和它相连的几个数之和。第四层第二个的 3，就是${1+2}$。从最上面走到某个图，有几条路，就有几张:term[标准杨表]{id="math.representation-theory.standard-young-tableau"}。

整幅图左右对称，左边的图翻过来就是右边的。每层维数的平方加起来，依次是 1、2、6、24。

## 例题

### 例 1　信里的七个维数

1896 年 4 月 26 日，弗罗贝尼乌斯（Ferdinand Georg Frobenius）写信给戴德金（Richard Dedekind）。信里列出了$S_5$的七个不可约:term[特征标]{id="math.representation-theory.character"}（character）。[正则表示](lesson:math.representation-theory.regular-representation)第 1 题由平方和凑出维数，是$1,1,4,4,5,5,6$。可是谁是谁，凑不出来。

（1）七个维数各配哪个:term[杨图]{id="math.representation-theory.young-diagram"}？（2）两种 5 维的，差在哪里？对调两个的那一类，各自的迹是几？

**为什么想到这么做**：维数用:term[钩长]{id="math.representation-theory.hook-length"}（hook length）算，或者由四格的图往上长，两条路可以互相查。迹也能往上长：$(1\ 2)$不动 5，它本来就在$S_4$里，$S_4$的表是现成的。

**推导**：（1）5 的:term[分拆]{id="math.representation-theory.partition"}有七个。由[分支规则](lesson:math.representation-theory.young-diagrams#thm-branching)，把四格的维数加起来：

$$
\begin{array}{lll}
(5)&\text{去掉一格得}\ (4)&1\\
(4,1)&(4),\ (3,1)&1+3=4\\
(3,2)&(3,1),\ (2,2)&3+2=5\\
(3,1,1)&(3,1),\ (2,1,1)&3+3=6\\
(2,2,1)&(2,2),\ (2,1,1)&2+3=5\\
(2,1,1,1)&(2,1,1),\ (1,1,1,1)&3+1=4\\
(1,1,1,1,1)&(1,1,1,1)&1
\end{array}
$$

用钩长查一个。$(3,1,1)$的钩长是$5,2,1,2,1$，${120\div20=6}$，对。再查总数，${1+16+25+36+25+16+1=120}$，正好是$S_5$的元素个数。

（2）$(3,2)$翻过来是$(2,2,1)$，所以两种 5 维的差一个符号。$(1\ 2)$在$S_4$的五种里，迹依次是$1,1,0,-1,-1$。于是

$$
\begin{aligned}
S^{(3,2)}:&\quad S^{(3,1)}\text{ 的 }1\ \text{加}\ S^{(2,2)}\text{ 的 }0\ =1,\\
S^{(2,2,1)}:&\quad S^{(2,2)}\text{ 的 }0\ \text{加}\ S^{(2,1,1)}\text{ 的 }-1\ =-1 .
\end{aligned}
$$

正好相反，和转置的定理一致。

**白话**：七个数里成对的，图上都是一横一竖。6 只有一个，因为$(3,1,1)$翻过来还是自己。从头到尾没有写过一个$5\times5$的矩阵。

### 例 2　三种甲烷

甲烷（methane）的分子里有四个氢原子。每个氢原子核是一个质子，:term[自旋]{id="physics.quantum-mechanics.spin"}也只有朝上、朝下两种。同样是甲烷，却混着三种，核的自旋不一样。在低温的固体里，从一种变成另一种，常要以小时计。

为什么是三种？各占几维？

**为什么想到这么做**：四个质子一模一样，$S_4$调换它们。只看核的自旋，空间是$(\C^2)^{\otimes4}$，16 维。拆成对称型，看有几种。迹是 2 的几次方，数轮换就行。

**推导**：不动的元素也各算一个轮换。五类依次是不动、四个轮换、两两对调、三个轮换、对调两个，轮换各有$4,1,2,2,3$个。所以迹是

$$
16,\quad2,\quad4,\quad4,\quad8 ,
$$

各类有$1,6,3,8,6$个。和[$S_4$的表](lesson:math.representation-theory.character-tables#def-sign-representation)逐行做内积：

$$
\begin{aligned}
(4):&\quad\tfrac1{24}(16+12+12+32+48)=5,\\
(3,1):&\quad\tfrac1{24}(48-12-12+0+48)=3,\\
(2,2):&\quad\tfrac1{24}(32+0+24-32+0)=1,\\
(2,1,1):&\quad\tfrac1{24}(48+12-12+0-48)=0,\\
(1,1,1,1):&\quad\tfrac1{24}(16-12+12+32-48)=0 .
\end{aligned}
$$

三行以上的图都缺席，和[行数的定理](lesson:math.representation-theory.young-diagrams#thm-tensor-power-symmetry)一致。剩下三种，维数是

$$
5\times1+3\times3+1\times2=5+9+2=16 .
$$

三种甲烷就是这三个图。量子力学里，:term[总自旋]{id="physics.quantum-mechanics.total-spin"}（total spin）是 2、1、0 的一组状态，各有 5、3、1 个，[正是三种的份数](lesson:physics.quantum-mechanics.adding-angular-momenta#thm-angular-momentum-addition)。

再看分子别的部分，怎样转、怎样振动。质子是:term[费米子]{id="physics.quantum-mechanics.fermion"}（fermion），整个状态对调得变号。所以核自旋是哪个图，别的部分就得是它的转置：

$$
(4)\leftrightarrow(1,1,1,1),\qquad(3,1)\leftrightarrow(2,1,1),\qquad(2,2)\leftrightarrow(2,2).
$$

**白话**：核的自旋和分子别的部分牵连很弱，平时可以不管。可是它的对称型，管着整个分子能怎样转。要从一种甲烷变成另一种，两部分得一起变，牵连又弱，所以变得慢。

## 常见误区

- 「:term[杨图]{id="math.representation-theory.young-diagram"}（Young diagram）$(3,1)$，说的是轮换三个的那一类置换。」一个图有两种用法，别混。当轮换型用，它是一类元素。写在$S^{(3,1)}$里，它是一种:term[表示]{id="math.representation-theory.representation"}，$S_4$的 24 个元素每个都在里面有矩阵。

  两边只是个数相同。$(4)$当轮换型，是四个轮换一圈，动得最厉害。$S^{(4)}$却是什么都不动的$\mathbf1$。
- 「三个电子合起来的整个状态，可以是$(2,1)$这种对称型。」不行，整个状态只许是一列。单说自旋，或者单说位置，才可以是$(2,1)$。

  两个$(2,1)$乘起来是 4 维，里面恰好有一份$\sgn$。自旋是$(2,1)$的真状态，用的就是这一份。
