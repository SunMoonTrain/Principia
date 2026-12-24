---
id: math.representation-theory.irreducible-representations
title: |
  不变子空间与不可约表示
goal: |
  会找出表示的不变子空间，判断表示是否不可约，并把表示写成直和。
prerequisites: [math.representation-theory.representations, math.linear-algebra.orthogonal-projection]
minutes: 90
summary: |
  不变子空间只有零和整个空间的表示，叫不可约表示。
status: reviewed
---

## 这一节要回答的问题

四旋翼无人机（quadrotor）的飞手，手里只有四样东西可调：四个螺旋桨各出多大的拉力。可他心里想的是另外四样：升降、前后倾、左右倾、原地转向。

四个拉力怎样变成这四样？照机身的对称来分，这四样要归成三组，个数是 1、2、1。为什么前后倾和左右倾非捆在一起不可，原地转向却自成一组？

## 讲解

### 四个桨，三组配法

把四个桨放在正方形的四个角上。编号照[群表示](lesson:math.representation-theory.representations)那一节，右上角是 1 号，逆时针数到 4 号。从上往下看，机头朝着图的上方，所以 1、2 号在前，3、4 号在后。

桨往一边转，机身就受到往另一边的扭矩。所以让 1、3 号往一个方向转，2、4 号往反方向转。这里用理想的模型：四个桨一样，机身受的扭矩和拉力成正比。四个拉力相等时，扭矩正好抵消。

从悬停出发，四个桨的拉力各加一点或减一点，依次写成$(a,b,c,d)$，减就写成负数。有四种配法特别好认：

- ${\vb u=(1,1,1,1)}$：四个一起加，机身上升。
- ${\vb x=(1,-1,-1,1)}$：右边加，左边减，机身左右倾。
- ${\vb y=(1,1,-1,-1)}$：前面加，后面减，机身前后倾。
- ${\vb t=(1,-1,1,-1)}$：1、3 号加，2、4 号减。总拉力不变，也不倾斜，只是扭矩不再抵消，机身原地转向。

现在让正方形的 8 个对称来挪这四个数。照厚的那本舞谱（4 行 4 列的那本），$r$把每个数逆时针挪一个角，$s$把左右两边的数对调：

$$
r(a,b,c,d)=(d,a,b,c),\qquad s(a,b,c,d)=(b,a,d,c).
$$

这就是$D_4$的 4 维:term[置换表示]{id="math.representation-theory.permutation-representation"}（permutation representation）。挪的只是数，没有真的去翻机身。四种配法各变成什么，一个一个算：

$$
\begin{aligned}
r\vb u&=\vb u, & r\vb x&=\vb y, & r\vb y&=-\vb x, & r\vb t&=-\vb t,\\
s\vb u&=\vb u, & s\vb x&=-\vb x, & s\vb y&=\vb y, & s\vb t&=-\vb t.
\end{aligned}
$$

上升还是上升。转向最多变个号，成了往反方向转向。

两种倾斜却混在一起：把「左右倾」转$90^\circ$，就成了「前后倾」。单留一种，一转就跑掉了。两种一起留，才怎样挪都在里面。1、2、1 就是这样来的。

再看中间那一组。拿$\vb x$、$\vb y$当基，两个对称的矩阵是

$$
r:\ \begin{pmatrix}0&-1\\1&0\end{pmatrix},\qquad s:\ \begin{pmatrix}-1&0\\0&1\end{pmatrix}.
$$

一个数也不差，正是薄的那本舞谱，2 行 2 列的那本。[群表示](lesson:math.representation-theory.representations)的例 1 留下一个问题：4 维的那本厚册子里，能不能找出 2 维的薄册子。找到了，它就藏在两种倾斜里。

这不是碰巧。四个角的坐标依次是

$$
(1,1),\quad(-1,1),\quad(-1,-1),\quad(1,-1).
$$

把四个横坐标抄下来，就是$\vb x$。把四个纵坐标抄下来，就是$\vb y$。

### 不变子空间

::anchor{id="def-invariant-subspace"}
设$V$是群$G$的:term[表示]{id="math.representation-theory.representation"}（representation），$W$是$V$的子空间（subspace）。如果对每个${g\in G}$和每个${\vb w\in W}$，都有${g\vb w\in W}$，就说$W$是这个表示的:term[不变子空间]{id="math.representation-theory.invariant-subspace"}（invariant subspace）。

读法：从$W$里出发，群怎样挪都跑不出$W$。

[线性算子的矩阵与相似](lesson:math.linear-algebra.similarity)的第 6 题，对一个线性算子问过同样的事。这里多了一条：同一个$W$，要对全体$g$同时管用。比如$\vb x$的倍数组成的直线，$s$留得住，$r$留不住。它就不是$D_4$的不变子空间。

不必把 8 个元素都试一遍。每个元素都由$r$、$s$相乘得到。这两个都留得住$W$，它们的积也就留得住。

为什么这样定义：只有留得住，$W$里的事才能关起门来单独算。

::anchor{id="def-subrepresentation"}
设$V$是群$G$的表示，${W\ne\{\vb 0\}}$是它的不变子空间。每个$\rho(g)$都只在$W$上看，得到$G$在$W$上的一个表示，叫作$V$的:term[子表示]{id="math.representation-theory.subrepresentation"}（subrepresentation）。

读法：大册子的每一页都只抄$W$那一块，得到一本小册子。

它确实是表示：乘法本来就配得上。用$g$挪过去，再用$g^{-1}$挪回来，一直没有出$W$，所以每一步都撤得回，也可逆。

在四个桨的例子里，$\vb u$的倍数组成一条不变的直线，子表示是:term[平凡表示]{id="math.representation-theory.trivial-representation"}（trivial representation）$\mathbf1$。$\vb t$的倍数是另一条，$r$、$s$在上面都让向量变号。$\vb x$、$\vb y$生成（span）的平面是第三个。

反例：只动 1 号桨，也就是$(a,0,0,0)$这样的向量。$r$一挪，就成了只动 2 号桨。所以它们组成的直线不是不变子空间。

边界情况：$\{\vb 0\}$和$V$自己总是不变子空间，对每个表示都一样，说明不了什么。要找的是这两个以外的。

### 不可约：里面没有更小的一块

::anchor{id="def-irreducible"}
设$V$是群$G$的:term[表示]{id="math.representation-theory.representation"}。如果$V$的:term[不变子空间]{id="math.representation-theory.invariant-subspace"}（invariant subspace）只有$\{\vb 0\}$和$V$，就说$V$是不可约的，叫作:term[不可约表示]{id="math.representation-theory.irreducible-representation"}（irreducible representation）。还有别的不变子空间时，就说$V$是可约的（reducible）。

读法：不可约的册子，里面再找不出更薄的一本。

为什么这样定义：它好比整数里的素数，里面没有更小的零件。一个表示要是能分成几块不可约的，许多问题只要对每一块问一遍。能不能总分得成，这一节后面再说。

一维表示都不可约，因为一条直线的子空间只有$\{\vb 0\}$和它自己。四个桨的 4 维表示是可约的。那么薄的那本呢？2 维的空间里，别的子空间只有过原点的直线，所以先看直线怎样才不变。

::anchor{id="thm-invariant-line"}
**定理**　设$V$是群$G$的表示，${\vb v\in V}$，${\vb v\ne\vb 0}$。$\vb v$的倍数组成的直线是不变子空间，当且仅当$\vb v$是每一个$\rho(g)$的特征向量（eigenvector）。所以 2 维表示可约，当且仅当全体$\rho(g)$有一个公共的特征向量。

读法：找不变的直线，就是找大家共有的特征向量。对不同的$g$，特征值可以不同。

:::proof
**证明**：设直线不变。$g\vb v$仍在直线上，是$\vb v$的倍数，所以$\vb v$是特征向量。反过来，设对每个$g$都有${g\vb v=\lambda_g\vb v}$，则$g(c\vb v)=c\lambda_g\vb v$，仍在直线上。

设$V$是 2 维的。除了$\{\vb 0\}$和$V$，子空间只剩一维的，也就是直线。所以可约就是有一条不变的直线，也就是有一个公共的特征向量。
:::

拿薄的那本来试。[复数里总有特征值](lesson:math.linear-algebra.complex-eigenvalues#def-complex-eigenvalue)，$r$的矩阵有两个：

$$
\begin{pmatrix}0&-1\\1&0\end{pmatrix}\begin{pmatrix}1\\-i\end{pmatrix}=i\begin{pmatrix}1\\-i\end{pmatrix},\qquad
\begin{pmatrix}0&-1\\1&0\end{pmatrix}\begin{pmatrix}1\\i\end{pmatrix}=-i\begin{pmatrix}1\\i\end{pmatrix}.
$$

两个特征值不同，所以$r$的特征向量只有这两个和它们的倍数。再用$s$去试：

$$
\begin{pmatrix}-1&0\\0&1\end{pmatrix}\begin{pmatrix}1\\-i\end{pmatrix}=\begin{pmatrix}-1\\-i\end{pmatrix}=-\begin{pmatrix}1\\i\end{pmatrix}.
$$

$s$把第一条直线送到了第二条，两条都没留住。所以没有公共的特征向量，薄的那本不可约。前后倾和左右倾捆在一起，用上复数也分不开。

边界情况：定理的后一半只管 2 维。维数再高，没有公共的特征向量，也可能可约。

拿两本薄册子并排放，一本管前两个坐标，一本管后两个。这是 4 维的表示，明明有不变的平面。可是它一个公共的特征向量也没有，不然取出那个向量的前一半或者后一半，薄册子就有了。

### 实数里拆不开，复数里拆得开

把薄册子里的四个翻折撕掉，只留四个旋转。剩下的是$\Z_4$的 2 维:term[表示]{id="math.representation-theory.representation"}，$[k]$配的是转$k$个直角。

画在纸上看，平面里没有一条直线转$90^\circ$以后还在原处。只许用实数，它就拆不开。可是在$\C^2$里，刚才那两个特征向量还在，跟它们作对的$s$却没有了。

所以$(1,-i)$、$(1,i)$的倍数各是一条不变的直线，这个表示可约。

可见「拆不拆得开」要先说清用什么数。这个领域约定用复数，好处正在这里：[$n$阶复矩阵总有特征值](lesson:math.linear-algebra.complex-eigenvalues#def-complex-eigenvalue)，拆起来不会因为缺数而卡住。

两条复的直线画不出来，它们有没有看得见的意思？例 2 用一个摆来回答。

### 把表示写成直和

四种配法$\vb u,\vb x,\vb y,\vb t$线性无关，是$\C^4$的一组基。所以每一种拉力，都能分成上升、倾斜、转向三份，分法只有一种。线性代数里给[两个子空间](lesson:math.linear-algebra.orthogonal-projection#def-direct-sum)定义过直和（direct sum），这里要推广到几个。

::anchor{id="def-direct-sum-many"}
设$W_1,\dots,W_k$是向量空间$V$的子空间。如果$V$的每个向量都能唯一地写成$\vb w_1+\dots+\vb w_k$，其中每个${\vb w_i\in W_i}$，就说$V$是$W_1,\dots,W_k$的直和，记作${V=W_1\oplus\dots\oplus W_k}$。

读法：每一份各出一个向量，加起来凑成$\vb v$，总凑得出，凑法只有一种。这时把各份的基合在一起，就是$V$的基，所以维数相加。

边界情况：份数到了三个，光看「两两只有$\vb 0$公共」就不够了。平面上三条过原点的不同直线，两两只有$\vb 0$公共，合起来也生成整个平面。可是第三条上的向量，能由前两条凑出来，写法就不唯一。

::anchor{id="def-direct-sum-representation"}
设$V$、$W$是同一个群$G$的两个:term[表示]{id="math.representation-theory.representation"}。在全体数对$(\vb v,\vb w)$组成的空间上规定${g(\vb v,\vb w)=(g\vb v,g\vb w)}$，得到的表示叫作这两个表示的直和，记作${V\oplus W}$。更多个时照样做，$m$个$V$的直和记作$mV$。

读法：两本册子每一页并排钉在一起，各管各的坐标。矩阵就成了这样：

$$
\begin{pmatrix}\rho(g)&O\\O&\sigma(g)\end{pmatrix},
$$

$\rho(g)$、$\sigma(g)$依次是两本册子的矩阵，$O$是零块。这样的矩阵叫作分块对角的（block diagonal）。

为什么两处用同一个记号？设$V$是几个:term[不变子空间]{id="math.representation-theory.invariant-subspace"}（invariant subspace）的直和，每个都不是$\{\vb 0\}$。取各份的基合起来，$V$的矩阵就是把各个:term[子表示]{id="math.representation-theory.subrepresentation"}（subrepresentation）的矩阵排在对角线上。所以$V$和这几个子表示的直和:term[等价]{id="math.representation-theory.equivalent-representations"}（equivalent）。

四个桨的表示就是这样：一个:term[平凡表示]{id="math.representation-theory.trivial-representation"}（trivial representation），一个 2 维的，再加一个一维的。

要是只找到一个不变子空间，还没有找到另一半呢？看一个例子，$n$取遍整数：

$$
\begin{pmatrix}1&n\\0&1\end{pmatrix}.
$$

两个这样的矩阵相乘，右上角的数相加，所以它们是整数加法群$\Z$的一个 2 维表示。每个矩阵都把第一个基向量留在原处，所以左下角全是 0。

右上角的$n$却还在，两个坐标没有分开。换一组基，能不能把右上角一齐变成 0？下面的定理说，要是找得到不变的另一半，就能。

::anchor{id="thm-block-form"}
**定理**　设$V$是群$G$的$n$维表示，$W$是$k$维的不变子空间，${0<k<n}$。(1) 取$W$的一组基，补成$V$的基，则每个$\rho(g)$的矩阵同时成为$\begin{pmatrix}A(g)&B(g)\\O&D(g)\end{pmatrix}$，$A(g)$是$k$阶的，就是$W$上子表示的矩阵。(2) 如果还有不变子空间$U$使${V=W\oplus U}$，把$W$、$U$的基合起来，则对每个$g$都有${B(g)=O}$。

读法：有一个不变子空间，左下角就能一齐变成零。要右上角也一齐变成零，还得有一个不变的另一半。

:::proof
**证明**：(1) 矩阵的第$j$列是第$j$个基向量被$g$挪到的地方。${j\le k}$时，这个基向量在$W$里，挪完还在里面，只用到$W$的基向量。所以这一列下面的$n-k$行都是 0，上面$k$行就是在$W$上看到的矩阵。这对每个$g$都成立，用的是同一组基。

(2) ${j>k}$时，这个基向量在$U$里，挪完还在里面，只用到$U$的基向量。所以这一列上面的$k$行都是 0，也就是${B(g)=O}$。
:::

定理里的两个字最要紧：「同时」。单独一个矩阵，挑一组合它的基，往往就能变简单。难的是一组基让全体$\rho(g)$一齐变简单。上面那个$n$去不去得掉，等讲到存钱罐时再答。

### 平均分和离均差

一个班考完试，老师先算平均分，再看每人比平均分高多少、低多少。三个人考了 60、80、100 分，就是

$$
(60,80,100)=(80,80,80)+(-20,0,20).
$$

把三个人的名字怎样调换，前一份不变，后一份的数跟着人走，加起来仍是 0。这又是一次拆分，对多少人都行。

设${n\ge2}$，对称群（symmetric group）$S_n$挪$n$个名字。它在$\C^n$上的:term[置换表示]{id="math.representation-theory.permutation-representation"}（permutation representation），规定是${\sigma\vb e_i=\vb e_{\sigma(i)}}$。

::anchor{id="def-standard-representation"}
设${n\ge2}$。$\C^n$里坐标之和为 0 的全体向量，是$S_n$调换坐标的:term[不变子空间]{id="math.representation-theory.invariant-subspace"}（invariant subspace），$n-1$维。它给出的:term[子表示]{id="math.representation-theory.subrepresentation"}（subrepresentation）叫作$S_n$的:term[标准表示]{id="math.representation-theory.standard-representation"}（standard representation），记作$V_{\mathrm{std}}$。

读法：只看每人比平均分高多少，不看平均分是多少。

为什么不变：坐标只是换了位置，和不会变。设一个向量的$n$个坐标的平均数是$m$，减去$(m,\dots,m)$，剩下的坐标之和就是 0。

坐标全相同、和又是 0 的，只有$\vb 0$，所以这种拆法唯一。坐标全相同的向量谁也动不了，组成:term[平凡表示]{id="math.representation-theory.trivial-representation"}（trivial representation）。所以

$$
\C^n=\mathbf1\oplus V_{\mathrm{std}} .
$$

边界情况：${n=2}$时，$V_{\mathrm{std}}$只有一维，由$(1,-1)$生成。两人对调，它变号。

离均差还能不能再拆？也许能找出更小的一类，怎样换名字都留得住。

::anchor{id="thm-standard-irreducible"}
**定理**　设${n\ge2}$，则$S_n$的标准表示$V_{\mathrm{std}}$是:term[不可约表示]{id="math.representation-theory.irreducible-representation"}（irreducible representation）。

读法：随便给一组不全是 0 的离均差。只靠换名字、乘以一个数、几组相加，就能凑出任何一组离均差。

:::proof
**证明**：设${W\ne\{\vb 0\}}$是$V_{\mathrm{std}}$里的不变子空间。在$W$里取不为零的向量$\vb a$。它的坐标不会全相等，不然和为 0 就逼得它们全是 0。设${a_i\ne a_j}$。

把第$i$、第$j$个坐标对调，记这个置换为$\tau$。$\vb a$和$\tau\vb a$只在这两处不同，所以

$$
\vb a-\tau\vb a=(a_i-a_j)(\vb e_i-\vb e_j).
$$

左边在$W$里，除以不为零的$a_i-a_j$，得${\vb e_i-\vb e_j\in W}$。

任取两个不同的号码$k,l$，有一个置换把$i,j$依次送到$k,l$。所以${\vb e_k-\vb e_l\in W}$。

最后，坐标之和为 0 的向量$\vb b$，最后一个坐标是前面各个之和的相反数，所以

$$
\vb b=b_1(\vb e_1-\vb e_n)+\dots+b_{n-1}(\vb e_{n-1}-\vb e_n).
$$

右边每一项都在$W$里，所以${W=V_{\mathrm{std}}}$。
:::

证明里没有用到虚数。只许用实数，照样一步不差。它用到的是全体置换。

### 可约，却拆不干净

讲分块时有一个矩阵还没有答。除它以外，前面几个例子里，留住了一块，总还能再找到留得住的另一半。是不是总这样？

一个存钱罐里有$x$元，每月固定放进$y$元。过$n$个月，罐里有$x+ny$元，每月放的仍是$y$元。$n$取负数，就是往回翻账。写成矩阵，正是还没有答的那个：

$$
\rho(n)=\begin{pmatrix}1&n\\0&1\end{pmatrix},\qquad
\begin{pmatrix}1&m\\0&1\end{pmatrix}\begin{pmatrix}1&n\\0&1\end{pmatrix}=\begin{pmatrix}1&m+n\\0&1\end{pmatrix}.
$$

所以它是整数加法群$\Z$的一个 2 维:term[表示]{id="math.representation-theory.representation"}。${y=0}$的那条直线是不再放钱的罐子，过多少个月都一样，它不变。那么另一半呢？

::anchor{id="def-completely-reducible"}
设$V$是群$G$的表示。如果$V$能写成若干个:term[不变子空间]{id="math.representation-theory.invariant-subspace"}（invariant subspace）的直和，每一个上的:term[子表示]{id="math.representation-theory.subrepresentation"}（subrepresentation）都是:term[不可约表示]{id="math.representation-theory.irreducible-representation"}（irreducible representation），就说$V$是:term[完全可约]{id="math.representation-theory.completely-reducible"}（completely reducible）的。只有一份也算，所以不可约表示自己也是完全可约的。

读法：能一直拆到底，每一块都不可约，块和块之间没有牵连。

为什么要另起一个名字：「可约」只说里面有一块不变，没有说能拆干净。四个桨的表示完全可约，存钱罐却不是。

::anchor{id="thm-shear-not-completely-reducible"}
**定理**　$\Z$在$\C^2$上的表示${\rho(n)=\begin{pmatrix}1&n\\0&1\end{pmatrix}}$可约，却不完全可约。它的一维不变子空间只有${y=0}$这一条直线。

读法：不再放钱的罐子能单独说。「每月放多少」却没法单独说，它总在牵动罐里的钱。

:::proof
**证明**：由[不变的直线就是公共的特征向量](lesson:math.representation-theory.irreducible-representations#thm-invariant-line)，先找$\rho(1)$的特征向量。设${(x+y,y)=\lambda(x,y)}$。

假如${y\ne0}$，看第二个坐标得${\lambda=1}$，再看第一个得${y=0}$，矛盾。所以${y=0}$，特征向量只有$(x,0)$这一种。它被每个$\rho(n)$留在原处，所以这条直线不变，而且只有这一条。

表示有一条不变的直线，所以可约。假如它完全可约，2 维的空间就要写成两条不同的不变直线的直和，可是只有一条。
:::

对照分块的定理，左下角的 0 有了，右上角的$n$却怎样换基也消不掉。要是消掉了，第二个基向量也撑起一条不变的直线，就有两条了。

这个群是无限的。有限群会不会也出这种事？[马施克定理](lesson:math.representation-theory.maschke-theorem)那一节来回答。

## 几何图像

![四幅并排的四旋翼俯视图，机头都朝上。每幅是两根交叉的机臂，四个端点各有一个圆代表桨，从右上角起逆时针标着 1、2、3、4。第一幅四个圆里都是加号，下面写着上升 u。第二幅右边的 1、4 号是加号，左边的 2、3 号是减号，写着左右倾 x。第三幅前面的 1、2 号是加号，后面的 3、4 号是减号，写着前后倾 y。第四幅 1、3 号是加号，2、4 号是减号，写着转向 t。加号的圆用强调色填满，减号的圆是空心的。最下面三个横括号，第一个罩住第一幅，写着 1 维，第二个罩住中间两幅，写着 2 维，第三个罩住第四幅，写着 1 维](quadrotor-patterns.svg)

加号是加拉力，减号是减拉力。把每幅图整个逆时针转$90^\circ$，再和原来的四幅比。

第一幅不变。第四幅的加号和减号互换，还是它自己的倍数。

第二幅转过去，成了第三幅。第三幅转过去，成了第二幅的加减互换。所以中间两幅只能罩在一个括号里。

## 例题

### 例 1　把四个拉力拆到底

四个桨的拉力，从 1 号起依次加了 7、4、3、2 个单位。上升、倾斜、转向各占多少？拆成 1、2、1 三份，是不是唯一的拆法？

**为什么想到这么做**：上升的那份，$r$挪它不变。转向的那份，$r$让它变号。倾斜的那份，$r^2$让它变号。所以把$\vb v$自己转几次，再加加减减，就能把别的份消掉。

**推导**：设${\vb v=(a,b,c,d)}$。转$90^\circ$、$180^\circ$、$270^\circ$，依次得到

$$
r\vb v=(d,a,b,c),\qquad r^2\vb v=(c,d,a,b),\qquad r^3\vb v=(b,c,d,a).
$$

先四个相加，再加减相间，最后减去转了半圈的：

$$
\begin{aligned}
\vb v+r\vb v+r^2\vb v+r^3\vb v&=(a+b+c+d)\,\vb u,\\
\vb v-r\vb v+r^2\vb v-r^3\vb v&=(a-b+c-d)\,\vb t,\\
\vb v-r^2\vb v&=(a-c,\ b-d,\ c-a,\ d-b).
\end{aligned}
$$

前两行各取$\frac14$，第三行取$\frac12$，加起来正好是$\vb v$。代入${\vb v=(7,4,3,2)}$，得

$$
\vb v=4\vb u+1\vb t+(2,1,-2,-1),\qquad (2,1,-2,-1)=\tfrac12\vb x+\tfrac32\vb y .
$$

所以总的是上升 4 份、转向 1 份。倾斜里，左右占$\frac12$，前后占$\frac32$。

再看拆法是不是唯一。设$W$是任意一个:term[不变子空间]{id="math.representation-theory.invariant-subspace"}（invariant subspace），不是$\{\vb 0\}$。在里面取$\vb v$，上面三行的左边，都由$\vb v$转几次再加减得到，所以都在$W$里。也就是说，$\vb v$的三份各自都在$W$里。

$\vb v$不是$\vb 0$时，三份里至少有一份不是$\vb 0$。那一份所在的子空间是直线或者平面，记作$U$。$U$和$W$的公共部分也是不变的，里面又有不是$\vb 0$的向量。$U$不可约，公共部分只能是它的全部，所以它整个落在$W$里。

于是不可约的$W$只能是三个之一：上升的直线、转向的直线、倾斜的平面。拆到底，只有这一种拆法。

用$\vb u,\vb x,\vb y,\vb t$当基，两个矩阵都成了三块：

$$
r:\ \begin{pmatrix}1&0&0&0\\0&0&-1&0\\0&1&0&0\\0&0&0&-1\end{pmatrix},\qquad
s:\ \begin{pmatrix}1&0&0&0\\0&-1&0&0\\0&0&1&0\\0&0&0&-1\end{pmatrix}.
$$

**白话**：飞手要的四样，正好是这组基的四个坐标。要上升多少、倾斜多少、转向多少，可以分开想好，再合成四个拉力，互不干扰。归成三组，是对称逼出来的，不是谁规定的。

### 例 2　往左转圈和往右转圈

让一个摆的摆锤沿水平的圆周转，绳子扫出一个圆锥。它可以逆时针转圈，也可以顺时针转圈。1851 年，布拉维（Auguste Bravais）比较这两种转圈的周期，发现不一样，拿它当地球自转的证据。

地球要是不转，绕竖直轴转一个角，或者对着竖直的平面照镜子，摆的规律都不变。地球一转，镜子就不能用了：镜子里的地球往反方向转。这里用理想的模型，当作绕竖直轴的转动仍然不改变规律。

取${n\ge3}$。平面上转$\frac{360^\circ}n$和翻折给出$D_n$的 2 维:term[表示]{id="math.representation-theory.representation"}（representation）。只留旋转，是$\Z_n$的 2 维表示。

它们各自不可约吗？这和两种转圈有什么关系？

**为什么想到这么做**：2 维表示可约，就是有公共的特征向量。旋转的特征向量在复数里，先把它们找出来，再看翻折留不留得住。

**推导**：记${\theta=\frac{360^\circ}n}$，$R$是逆时针转$\theta$的矩阵。直接相乘，

$$
R\begin{pmatrix}1\\-i\end{pmatrix}=\begin{pmatrix}\cos\theta+i\sin\theta\\\sin\theta-i\cos\theta\end{pmatrix}=(\cos\theta+i\sin\theta)\begin{pmatrix}1\\-i\end{pmatrix}.
$$

两边取共轭，得$(1,i)$也是特征向量，特征值是${\cos\theta-i\sin\theta}$。${n\ge3}$时$\sin\theta$不是 0，两个特征值不同，所以$R$的特征向量只有这两个和它们的倍数。

别的旋转都是$R$的幂，特征向量照样是这两个。所以$\Z_n$的表示可约，$\C^2$是这两条直线的直和。

$D_n$多了翻折，它把$(1,-i)$变成$-(1,i)$，把两条直线对调。没有公共的特征向量，所以$D_n$的表示不可约。

现在看这两条直线是什么。取${\omega>0}$，让$(1,-i)$随时间走起来：每一刻乘上一个模为 1 的复数$\cos\omega t+i\sin\omega t$。它一直留在原来的直线上。纸上看得见的是实部，

$$
(\cos\omega t,\ \sin\omega t),
$$

这是逆时针转圈。$(1,i)$照样做，得到$(\cos\omega t,\ -\sin\omega t)$，是顺时针转圈。两条复的直线，就是两种转圈。

只有旋转时，这两种转圈各成一份，对称没有说它们有什么关系，周期可以不同。有了镜子，一种转圈照出来就是另一种，同一套规律管着，周期只能相同。

**白话**：两种转圈的周期一有差别，就说明镜子那一半对称没有了。布拉维不用看窗外的星星，掐着表就能说地球在转。

边界情况：${n=2}$时只剩转半圈，矩阵是$-I$，每条直线都不变。特征值不再分成两个，上面的推理就用不上。

## 常见误区

- 「:term[表示]{id="math.representation-theory.representation"}（representation）可约，就能写成两个表示的直和。」不一定。存钱罐的那个表示里有不变的直线，却没有不变的另一半。
- 「每个矩阵都能对角化，表示就能拆成一维的。」要用同一组基让它们一齐对角化才行。薄的那本舞谱，$r$、$s$的矩阵各自都能对角化，可是没有公共的特征向量，一条不变的直线也没有。
