---
id: math.representation-theory.so3-su2
title: |
  SO(3) 与 SU(2)
goal: |
  会写出$\so(3)$和$\su(2)$的生成元和对易关系，说明$\SU(2)$是$\SO(3)$的二重覆盖，并用单位四元数合成转动。
prerequisites: [math.representation-theory.lie-algebras, math.topology.covering-spaces, math.linear-algebra.cross-product]
minutes: 115
summary: |
  $\SU(2)$两个对一个地盖住$\SO(3)$，转一圈走到$-I$。
status: reviewed
---

## 这一节要回答的问题

有一种采血机，边抽血边把血液分开。装血的转盘一刻不停地转，一束软管一头接着人，一头接着转盘。中间没有会转的接头，那种接头会漏，还会伤到血细胞。

转盘转了几万圈，软管为什么没有越拧越紧，最后绞断？

## 讲解

### 先拿一条皮带试

把皮带拉直，一头用书压住。捏着另一头，把皮带拧两整圈。从这时起，手只许平移，不许再转。把手里这一头从皮带下面绕过去，再拉直，皮带就平了。

要是反而拧得更紧，就从另一边绕。

只拧一圈，再怎样绕也平不了。绕一次，不过是变成反着拧一圈，绕错了边还会变成三圈。

一圈和两圈，差在哪里？软管的谜也藏在这里。要说清楚，得先把空间里的转动算明白。

### 每个转动都有一根轴

坐标系取右手系，转动照右手算：拇指指着轴的正方向，四指弯的方向是正转。

拿一个盒子，先绕$x$轴转$90^\circ$，再绕$y$轴转同样多。先做的写在右边，乘起来是

$$
R=\begin{pmatrix}0&0&1\\0&1&0\\-1&0&0\end{pmatrix}\begin{pmatrix}1&0&0\\0&0&-1\\0&1&0\end{pmatrix}=\begin{pmatrix}0&1&0\\0&0&-1\\-1&0&0\end{pmatrix}.
$$

盒子停下来的样子，能不能只绕一根轴、一口气转到？直接验算，$(1,1,-1)$经过$R$一动不动。所以要是能，轴只能沿着它。转多少度，还看不出来。

先把绕斜轴的转动写出来，从起步的速度写起。

::anchor{id="def-so3-generators"}
矩阵${L_x=\begin{pmatrix}0&0&0\\0&0&-1\\0&1&0\end{pmatrix}}$，${L_y=\begin{pmatrix}0&0&1\\0&0&0\\-1&0&0\end{pmatrix}}$，${L_z=\begin{pmatrix}0&-1&0\\1&0&0\\0&0&0\end{pmatrix}}$叫作$\so(3)$的一组生成元（generators）。它们满足${[L_x,L_y]=L_z}$，${[L_y,L_z]=L_x}$，${[L_z,L_x]=L_y}$。

读法：它们是绕三根坐标轴正转、刚起步时的速度。三条关系在[李代数与指数映射](lesson:math.representation-theory.lie-algebras)里算过。$\so(3)$的每个元素，都恰有一种办法写成${aL_x+bL_y+cL_z}$。

轴是斜的，就把三个速度照轴的方向配起来。取单位向量${\uv n=(n_1,n_2,n_3)}$，记

$$
\uv n\cdot\vb L=n_1L_x+n_2L_y+n_3L_z=\begin{pmatrix}0&-n_3&n_2\\n_3&0&-n_1\\-n_2&n_1&0\end{pmatrix}.
$$

拿它乘一个向量$\vb v$，三个分量正好是叉积（cross product）的三个分量，见[叉积](lesson:math.linear-algebra.cross-product#def-cross-product)：

$$
(\uv n\cdot\vb L)\vb v=\uv n\times\vb v .
$$

绕$\uv n$转动时，每一点的速度都垂直于轴，也垂直于这一点的位置，说的就是它。为什么这样配：一个转动，写清了轴就写清了速度，不必每次重算矩阵。

边界情况：$\uv n$和$\vb v$平行时，速度是零向量。轴上的点不动。

::anchor{id="thm-axis-angle"}
**定理（轴和角）**　$\SO(3)$的每个元素$R$都是绕某个单位向量$\uv n$照右手转$\theta$，${0\le\theta\le\pi}$。写成矩阵，${R=e^{\theta\,\uv n\cdot\vb L}=I+\sin\theta\,N+(1-\cos\theta)N^2}$，其中${N=\uv n\cdot\vb L}$。它的迹是${\tr R=1+2\cos\theta}$。

:::proof
**证明**：先找轴。由${RR\T=I}$和${\det R=1}$，

$$
\det(R-I)=\det\bigl(R(I-R\T)\bigr)=\det(I-R)=-\det(R-I).
$$

最后一步是因为三阶矩阵变号，行列式也变号。所以它是$0$，有单位向量$\uv n$使${R\uv n=\uv n}$。

$R$保持点积，所以把垂直于$\uv n$的平面送回自己。整个行列式是$1$，轴又不动，所以平面里的行列式也是$1$。由[平面上的正交矩阵](lesson:math.linear-algebra.orthogonal-matrices#thm-2d-orthogonal)，它在那里转一个角，取在$-\pi$到$\pi$之间。角是负的，就把$\uv n$换成$-\uv n$。

再写成式子。把$\vb v$拆成沿轴的$\vb v_1$和垂直于轴的$\vb v_2$，前一份不动。$\uv n\times\vb v_2$是把$\vb v_2$在平面里正转$90^\circ$，所以

$$
R\vb v=\vb v_1+\cos\theta\,\vb v_2+\sin\theta\,\uv n\times\vb v_2 .
$$

用$N$乘$\vb v$一次，得$\uv n\times\vb v_2$。再乘一次，得$-\vb v_2$。代进上式，就是

$$
R=I+\sin\theta\,N+(1-\cos\theta)N^2 .
$$

最后看指数。由${N^3=-N}$，级数里奇数次的项合成$\sin\theta\,N$，偶数次的项合成${(1-\cos\theta)N^2}$，结果一样。取轴和平面里两个互相垂直的方向作基，迹就是${1+2\cos\theta}$。
:::

读法：不管怎样翻来翻去，最后的朝向，一口气绕一根轴就转得到。转了多少度，看迹就知道。

指数的这个式子，叫罗德里格斯公式（Rodrigues' rotation formula）。式子里只有$N$是反对称的，$I$和$N^2$都对称。所以${R-R\T=2\sin\theta\,N}$。转角在$0^\circ$和$180^\circ$之间时，轴也读得出来。

回到盒子。$R$的迹是$0$，所以${\cos\theta=-\frac12}$。它转了$120^\circ$。再算

$$
R-R\T=\begin{pmatrix}0&1&1\\-1&0&-1\\-1&1&0\end{pmatrix}.
$$

除以${2\sin\theta=\sqrt3}$，照$\uv n\cdot\vb L$的样子对出来，轴是$\frac1{\sqrt3}(1,1,-1)$。两次$90^\circ$，合起来不是$180^\circ$，是绕斜着的轴转$120^\circ$。

边界情况：${\theta=0}$时，随便哪根轴都行。转$180^\circ$时，$\uv n$和$-\uv n$给出同一个转动。在两者之间，轴只有一个。

::anchor{id="def-rotation-group"}
$\SO(3)$恰好由绕过原点的轴的全体转动组成，叫作空间的:term[旋转群]{id="math.representation-theory.rotation-group"}（rotation group）。

为什么要说「恰好」：它的定义里只写了保持长度、不翻成镜像，没有提轴。边界情况：换到四维，这句话就不对了。那里的转动，可以让每个非零向量都动。

### 起步一样的另一个群

:term[李代数]{id="math.representation-theory.lie-algebra"}（Lie algebra）记下群在$I$附近怎样乘。有没有另一个群，在$I$附近和:term[旋转群]{id="math.representation-theory.rotation-group"}一模一样，走远了却不同？

去$\SU(2)$里找。$\su(2)$由迹为$0$的二阶反厄米矩阵组成，也是三维的。先看厄米的，乘上$i$就成了反厄米的。迹为$0$的二阶厄米矩阵（Hermitian matrix），都写得成

$$
\begin{pmatrix}c&a-ib\\a+ib&-c\end{pmatrix}=a\sigma_x+b\sigma_y+c\sigma_z ,
$$

$a$、$b$、$c$是实数。这三个矩阵是

$$
\sigma_x=\begin{pmatrix}0&1\\1&0\end{pmatrix},\qquad\sigma_y=\begin{pmatrix}0&-i\\i&0\end{pmatrix},\qquad\sigma_z=\begin{pmatrix}1&0\\0&-1\end{pmatrix}.
$$

物理里叫它们:term[泡利矩阵]{id="physics.quantum-mechanics.pauli-matrices"}（Pauli matrices）。直接相乘，${\sigma_x\sigma_y=i\sigma_z}$，换个次序就变号。所以:term[对易子]{id="physics.quantum-mechanics.commutator"}（commutator）是

$$
[\sigma_x,\sigma_y]=2i\sigma_z .
$$

这离${[L_x,L_y]=L_z}$只差一个倍数。乘上$-\frac i2$，既成了反厄米的，倍数也凑好了。

::anchor{id="def-su2-generators"}
记$\sigma_x$、$\sigma_y$、$\sigma_z$为三个泡利矩阵。${s_x=-\frac i2\sigma_x}$，${s_y=-\frac i2\sigma_y}$，${s_z=-\frac i2\sigma_z}$叫作$\su(2)$的一组生成元。它们满足${[s_x,s_y]=s_z}$，${[s_y,s_z]=s_x}$，${[s_z,s_x]=s_y}$。

核一条，另外两条一样：

$$
[s_x,s_y]=\Bigl(-\frac i2\Bigr)^2\cdot2i\sigma_z=-\frac i2\sigma_z=s_z .
$$

读法：$\su(2)$的每个元素，都恰有一种办法由它们配出来。照前面的样子，记${\uv n\cdot\vb s=n_1s_x+n_2s_y+n_3s_z}$。

反例：去掉$\frac12$，用$-i\sigma_x$这一组，对易关系的右边就多出一个$2$。它和$\so(3)$的那一张对不上。这个$\frac12$以后处处露面。

::anchor{id="thm-same-lie-algebra"}
**定理**　把$L_x$、$L_y$、$L_z$依次送到$s_x$、$s_y$、$s_z$的线性映射，是李代数的同构（isomorphism），所以${\so(3)\cong\su(2)}$。

:::proof
**证明**：两边都是三维，基送到基，所以它是双射。括号由基上的三条关系定下来，两边的三条一模一样。
:::

读法：两个群刚起步时分不出彼此。它们是不是同一个群，得往远处走着看。

### 让 $\SU(2)$ 去转空间

二阶的复矩阵，怎样去转三维的向量？把向量也写成二阶矩阵。空间里的点${\vb x=(x,y,z)}$，写成

$$
\vb x\cdot\boldsymbol\sigma=x\sigma_x+y\sigma_y+z\sigma_z=\begin{pmatrix}z&x-iy\\x+iy&-z\end{pmatrix}.
$$

算它的行列式，得到${-(x^2+y^2+z^2)}$。长度藏在行列式里。所以一种做法只要不改变行列式，就不改变长度。

拿起步的$s_z$试试。它是对角矩阵，走到转角$\theta$时成了

$$
U=e^{\theta s_z}=\begin{pmatrix}e^{-i\theta/2}&0\\0&e^{i\theta/2}\end{pmatrix}.
$$

怎样乘，乘出来的才还读得成一个点？它得是厄米的。左边乘$U$，右边就配上$U\HT$，取共轭转置时两边正好对调：

$$
U\begin{pmatrix}z&x-iy\\x+iy&-z\end{pmatrix}U\HT=\begin{pmatrix}z&e^{-i\theta}(x-iy)\\e^{i\theta}(x+iy)&-z\end{pmatrix}.
$$

$z$没有变，$x+iy$乘上了$e^{i\theta}$。这正是绕$z$轴转$\theta$。左边给出半个角，右边又给出半个角，合起来才是$\theta$。

换成$\SU(2)$里别的$U$，道理一样。${U\HT=U^{-1}}$，所以两边一夹，厄米、迹为$0$、行列式，三样都不变。迹为$0$的厄米矩阵又都读得成一个点，于是$\vb x$变成了另一个点，长度不变。

::anchor{id="thm-su2-to-so3"}
**定理**　对${U\in\SU(2)}$，由${U(\vb x\cdot\boldsymbol\sigma)U\HT=(\Phi(U)\vb x)\cdot\boldsymbol\sigma}$定出的$\Phi(U)$属于$\SO(3)$。${\Phi:\SU(2)\to\SO(3)}$是连续的满同态，核正好是$\{I,-I\}$，并且${\Phi(e^{\theta\,\uv n\cdot\vb s})=e^{\theta\,\uv n\cdot\vb L}}$。所以${\SU(2)/\{I,-I\}\cong\SO(3)}$。

:::proof
**证明**：左边对$\vb x$是线性的，又不改变长度，所以$\Phi(U)$是[正交矩阵](lesson:math.linear-algebra.orthogonal-matrices#thm-preserve-dot)。它的元素由$U$的元素和它们的共轭相乘、相加得来，所以$\Phi$连续。先用$V$夹，再用$U$夹，等于用$UV$夹，所以它是同态。

$\Phi(U)$的行列式连续地变，又只取$1$和$-1$。在单位矩阵处，它是$1$。[$\SU(2)$连通](lesson:math.representation-theory.matrix-lie-groups#thm-connected-classical)，所以它总是$1$。

再求核。核里的$U$和三个$\sigma_a$都交换。由[$\SU(2)$的写法](lesson:math.representation-theory.matrix-lie-groups#thm-su2-sphere)，

$$
U=\begin{pmatrix}a&-\bar b\\b&\bar a\end{pmatrix},\qquad\lvert a\rvert^2+\lvert b\rvert^2=1 .
$$

和$\sigma_z$交换，推出${b=0}$。和$\sigma_x$交换，推出$a$是实数。所以$a$只能是$1$或$-1$。

再看起步的速度。取${U=e^{t\,\uv n\cdot\vb s}}$，在${t=0}$处求导，左边得到:term[对易子]{id="physics.quantum-mechanics.commutator"}$[\uv n\cdot\vb s,\ \vb x\cdot\boldsymbol\sigma]$。这里${\sigma_a=2is_a}$，而$s_a$的对易子和叉积是同一套运算，所以

$$
[\uv n\cdot\vb s,\ \vb x\cdot\boldsymbol\sigma]=2i\,(\uv n\times\vb x)\cdot\vb s=(\uv n\times\vb x)\cdot\boldsymbol\sigma .
$$

可见$\Phi$的导数把$\uv n\cdot\vb s$送到「和$\uv n$作叉积」。写成矩阵，就是$\uv n\cdot\vb L$。由[同态的导数](lesson:math.representation-theory.lie-algebras#thm-derived-homomorphism)，指数也跟着送过去：

$$
\Phi(e^{\theta\,\uv n\cdot\vb s})=e^{\theta\,\uv n\cdot\vb L}.
$$

由轴和角的定理，右边取遍$\SO(3)$，所以$\Phi$是满射。最后一句由[同态基本定理](lesson:math.abstract-algebra.isomorphism-theorems#thm-first-isomorphism)得来。
:::

读法：$\SU(2)$的每个元素都给出一个转动，$U$和$-U$给出的是同一个。每个转动都恰好有这样两个矩阵。[群表示](lesson:math.representation-theory.representations)第 7 题里，$\mathbf i$和$-\mathbf i$存着同一个转动，就是这个缘故。

### 转角减了一半

::anchor{id="thm-su2-explicit"}
**定理**　${e^{\theta\,\uv n\cdot\vb s}=\cos\frac\theta2\,I-i\sin\frac\theta2\,\uv n\cdot\boldsymbol\sigma}$，它的迹是$2\cos\frac\theta2$。$\SU(2)$的每个元素都能这样写，${0\le\theta\le2\pi}$。

:::proof
**证明**：把$\uv n\cdot\boldsymbol\sigma$自乘，非对角的数消掉，对角的两个都是${n_1^2+n_2^2+n_3^2=1}$，所以平方是$I$。要取的是它乘上$-\frac{i\theta}2$的指数。级数的偶数次项合成余弦，奇数次项合成正弦，就是要证的式子。

把式子写成矩阵，左边一列的两个数是

$$
a=\cos\tfrac\theta2-in_3\sin\tfrac\theta2,\qquad b=(n_2-in_1)\sin\tfrac\theta2 .
$$

$\SU(2)$的元素由满足${\lvert a\rvert^2+\lvert b\rvert^2=1}$的两个复数给出，也就是四维空间里的单位球面$S^3$上的一点。第一个坐标在$-1$到$1$之间，写成$\cos\frac\theta2$。

剩下三个坐标的长度就是$\sin\frac\theta2$，把它提出来，便是$\uv n$。长度要是$0$，元素就是$I$或$-I$，轴可以随便取。
:::

读法：在球面$S^3$上，$I$是北极，$-I$是南极。绕$\uv n$转，就是从北极沿一条经线往南走。物体转过$\theta$，这里只走了$\frac\theta2$。

绕$z$轴一直转下去，两个群各走到哪里？

| 转过的角 | $\SO(3)$里 | $\SU(2)$里 |
| --- | --- | --- |
| $0^\circ$ | $I$ | $I$ |
| $180^\circ$ | $\operatorname{diag}(-1,-1,1)$ | $-i\sigma_z$ |
| $360^\circ$ | $I$ | $-I$ |
| $540^\circ$ | $\operatorname{diag}(-1,-1,1)$ | $i\sigma_z$ |
| $720^\circ$ | $I$ | $I$ |

这就是远处的不同。转了一圈，$\SO(3)$说已经复原，$\SU(2)$说才走到南极，还要再转一圈。

::anchor{id="thm-not-isomorphic"}
**定理**　$\SU(2)$和$\SO(3)$不同构。

:::proof
**证明**：数一数，有几个元素和群里每个元素都交换。同构不改变这个数。

$\SU(2)$里至少有$I$和$-I$两个。

设$\SO(3)$里的$R$和每个转动都交换。绕$\uv n$转$90^\circ$的转动记作$D$。$RDR^{-1}$也转$90^\circ$，轴却是$R\uv n$。

两者相等，而转$90^\circ$时轴只有一个，所以${R\uv n=\uv n}$。不论$\uv n$是什么都这样，所以${R=I}$，只有一个。
:::

读法：:term[李代数]{id="math.representation-theory.lie-algebra"}同构，群却可以不同构。把$U$和$-U$粘成一个，两个群才成了一个。

### 每个转动上方有两片

$U$和$-U$总是成对。能不能给每个转动挑定其中一个，挑得处处连续？

先在$I$附近挑。转得不到半圈时，$\frac\theta2$不到$90^\circ$，两个里面一个迹为正，一个迹为负。挑迹为正的就行。

转到$180^\circ$，两个的迹都是$0$，这个办法断了。是办法不够好，还是根本挑不出？这个问题先放着。每一小块地方都挑得出，倒是不难证，这正是[覆叠映射](lesson:math.topology.covering-spaces#def-covering-map)（covering map）的意思。

::anchor{id="thm-double-cover"}
**定理**　${\Phi:\SU(2)\to\SO(3)}$是二重覆叠（double covering），习惯上说$\SU(2)$是$\SO(3)$的:term[二重覆盖]{id="math.representation-theory.double-cover"}（double cover）。每个转角小于$180^\circ$的$D$上方，迹为正的$U$恰有一个，它随$D$连续地变。

:::proof
**证明**：设${D=\Phi(U)}$，转角是$\theta$。两个迹有关系

$$
(\tr U)^2=4\cos^2\tfrac\theta2=2+2\cos\theta=1+\tr D .
$$

取迹大于$-1$的转动，也就是转角小于$180^\circ$的，组成开集$W$。它上方恰好是迹不为$0$的$U$。

迹为正的组成$V_+$，迹为负的组成$V_-$。两者都是开集，互不相交。$D$的两个原像只差一个负号，一边一个。

在$V_+$上能连续地倒回去。记${x_0=\frac12\sqrt{1+\tr D}}$，它就是$\cos\frac\theta2$。由${D-D\T=2\sin\theta\,\uv n\cdot\vb L}$，

$$
\sin\tfrac\theta2\,\uv n\cdot\vb L=\frac{D-D\T}{4x_0}.
$$

右边对$D$连续，$U$的四个坐标都读得出来。所以$\Phi$把$V_+$同胚地送到$W$，另一片只多一个负号，也一样。

别处搬过去就行，任取$R_0$，设${\Phi(U_0)=R_0}$。$W$里的每个转动都右乘$R_0$，得到开集$WR_0$。$R_0$自己就在里面。它的上方是$V_+U_0$和$V_-U_0$这两片。
:::

读法：$\SO(3)$的每一小块，上方都摞着两张一样的复印件。「覆盖」在这里就是拓扑里的「覆叠」，和「开覆盖」没有关系。

边界情况：回到放着的问题，答案是根本挑不出，整个$\SO(3)$上没有连续的一片。假如挑得出，让转角从$0^\circ$连续加到$360^\circ$，看挑出的矩阵怎样走。它从$I$或$-I$出发，沿经线走到相反的那一极。可是头尾是同一个转动，挑的只能是同一个矩阵，矛盾。

所以$\SU(2)$不是两个$\SO(3)$放在一起。它是连通的一整片，从一张复印件上一直走，能走到另一张上去。

### 一圈解不开，两圈解得开

回到皮带。每一处的皮带都有一个朝向，和拉平时相比，差一个转动。从钉住的一头走到手里的一头，这些转动连成$\SO(3)$里的一条道路，从$I$出发，回到$I$。

拧一圈，这条道路就绕着一根轴走一圈。手只平移、不转，两头就一直停在$I$。皮带绕来绕去，动的是中间，道路跟着连续地变。

::anchor{id="def-loop-deformation"}
设$\gamma_0$、$\gamma_1$是$\SO(3)$里从$I$出发、回到$I$的道路。如果有连续映射${H:[0,1]\times[0,1]\to\SO(3)}$，满足${H(0,t)=\gamma_0(t)}$，${H(1,t)=\gamma_1(t)}$，${H(s,0)=H(s,1)=I}$，就说$\gamma_0$能连续地变成$\gamma_1$。能变成一直停在$I$的那一条，就说$\gamma_0$缩得掉。

读法：$t$说的是皮带上的哪一处，$s$说的是什么时候。每个时刻都是一条完整的道路。拓扑里管这叫:term[道路同伦]{id="math.topology.path-homotopy"}（path homotopy）。

为什么要两头不动：手要是能转，拧几圈都能转回来，就没有谜了。边界情况：一直停在$I$的道路自己，当然缩得掉。

单看$\SO(3)$，转一圈和转两圈都回到原处，分不出来。那就提到$\SU(2)$里去看。由[道路提升](lesson:math.topology.covering-spaces#thm-path-lifting)（path lifting），$\gamma$恰有一条从$I$出发的提升（lift）$\tilde\gamma$。它是$\SU(2)$里的道路，用$\Phi$送下去就是$\gamma$。

转一圈的道路，提上去是从北极走到南极。转两圈的，走成封口的一整圈。皮带绕来绕去的时候，南极会不会忽然变成北极？

::anchor{id="thm-lift-endpoint"}
**定理（终点不变）**　$\SO(3)$里从$I$出发、回到$I$的两条道路，如果一条能连续地变成另一条，它们在$\Phi$下从$I$出发的提升，终点就相同。

下面的证明只防一件事：道路才动了一点点，终点就从一极跳到另一极。

:::proof
**证明**：设$H$是一次变动。先说明，时刻靠得够近，两条道路处处都差不多。取$\delta$，使${\lvert s-s'\rvert<\delta}$时，不论$t$是多少，

$$
D(t)=H(s',t)H(s,t)^{-1}
$$

的迹都大于$-1$，也就是两者之差不到半圈。

这样的$\delta$是有的。假如没有，就能取一列成对的时刻，两个越靠越近，而每一对都在某一处$t$，迹不大于$-1$。

$[0,1]\times[0,1]$紧致，由[紧致的度量空间列紧](lesson:math.topology.sequential-compactness#thm-compact-sequential)，可以取收敛的子列。极限处两个时刻重合，$D$是$I$，迹却是$3$，矛盾。

取定这样的两个时刻。$D(t)$上方迹为正的那个矩阵，记作$u(t)$。它随$t$连续地变。两头的$D$是$I$，所以$u$在那里也是单位矩阵。

设$q(t)$是道路$H(s,\cdot)$从$I$出发的提升。$u(t)q(t)$也从$I$出发，送下去正是$H(s',t)$。提升[只有一条](lesson:math.topology.covering-spaces#thm-lift-unique)，所以它就是$H(s',\cdot)$的提升，终点还是$q(1)$。

把$s$从$0$到$1$分成小步，每一步终点都不变。
:::

读法：终点只有两极可选，离得远远的。道路连续地变，终点跳不过去。所以拧一圈解不开，不是手不够巧。

反过来，提上去封了口的，是不是都缩得掉？

::anchor{id="thm-sphere-loops-shrink"}
**定理（球面上的圈缩得掉）**　设$\tilde\gamma$是$\SU(2)$里从$I$出发、回到$I$的道路。则有连续映射${\tilde H:[0,1]\times[0,1]\to\SU(2)}$，满足${\tilde H(0,t)=\tilde\gamma(t)}$，${\tilde H(1,t)=I}$，${\tilde H(s,0)=\tilde H(s,1)=I}$。

想法是找一个道路没碰到的点，把整条道路从那里推开。下面的证明要防的，是道路弯得太怪，把整个球面都填满，找不到这样的点。

:::proof
**证明**：把$\SU(2)$看成四维空间里的单位球面$S^3$。先把道路变得规矩一点。把它切成有限小段，使每一段里的点离这一段的起点都不到$1$。每一段都推到两端之间的短弧上去。

怎样推？道路上的点，沿线段走向短弧上对应的点，每一刻除以长度，就留在球面上。对应的两点离得不到$2$，不会正好相对，所以长度不为$0$。各段的端点没有动。

现在这条路由有限段圆弧组成，每一段都落在四维空间的一个二维子空间里。有限个二维子空间盖不满球面。例如把$(1,u,u^2,u^3)$除以长度，$u$取不同的实数，得到无穷多个点。

一个二维子空间里，至多有其中三个。理由是，二维子空间里的点都满足某个不全为$0$的一次方程

$$
c_0x_0+c_1x_1+c_2x_2+c_3x_3=0 .
$$

代进去，是$u$的次数不超过三的方程，至多三个根。

所以球面上有一点$-m$，这条路不经过它。把路记作$p(t)$，令$f_s(t)$为

$$
(1-s)\,p(t)+s\,m
$$

除以长度。$p(t)$不是$-m$，所以长度不为$0$。${s=1}$时，整条路都推到了$m$。

中途两头离开了$I$，用乘法带回来。取

$$
f_s(t)\,f_s(0)^{-1}.
$$

一开始，它就是$p(t)$。到了${s=1}$，它处处是$I$。$p$的头尾是同一点，所以${f_s(1)=f_s(0)}$，两头一直是$I$。

先把$\tilde\gamma$变成$p$，再照上式变下去，两段接起来就是要的$\tilde H$。
:::

两条定理合起来，就把皮带说清了。

::anchor{id="thm-full-turn-loop"}
**定理**　设$\gamma$是$\SO(3)$里从$I$出发、回到$I$的道路，$\tilde\gamma$是它在$\Phi$下从$I$出发的提升。则$\gamma$缩得掉，当且仅当${\tilde\gamma(1)=I}$。绕一根轴匀速转$k$整圈的道路，提升的终点是$(-1)^kI$，所以$k$是偶数时缩得掉，是奇数时缩不掉。

:::proof
**证明**：一直停在$I$的道路，提升的终点是$I$。终点在变动中不变，所以缩得掉的，终点必是$I$。

反过来，设${\tilde\gamma(1)=I}$。球面上的圈缩得掉，把那次变动的每一刻都用$\Phi$送下去，$\gamma$就缩掉了。

匀速转$k$圈，提升是$e^{2\pi kt\,\uv n\cdot\vb s}$。${t=1}$时，它是${\cos k\pi\,I=(-1)^kI}$。
:::

读法：从$I$出发、回到$I$的道路只分两类，记得住的只有奇偶。三圈和一圈是一类，四圈和不拧是一类。

缩不掉的为什么都算一类？设$\gamma_0$、$\gamma_1$的提升都停在$-I$。逐点相乘，$\gamma_0(t)\gamma_1(t)^{-1}$的提升停在$I$，所以缩得掉。把它缩掉的每一刻都右乘$\gamma_1(t)$，$\gamma_0$就变成了$\gamma_1$。

手里托一只盘子，手心总朝上，也能试出来。让盘子转一圈，胳膊别扭着。接着再转一圈，胳膊反而舒展了。

边界情况：定理管的是朝向怎样连续地变。真的皮带有长短、有宽窄，还要留出让一头绕过去的余地。朝向缩不掉，皮带就一定解不开。反过来，皮带够长够软时，朝向缩得掉，皮带就真的解得开，这里不证。

:term[旋转群]{id="math.representation-theory.rotation-group"}里有缩不掉的圈，$S^3$上没有。所以$\SO(3)$和$\SU(2)$不但不同构，连同胚也不是。

### 四个数记一个转动

$\SU(2)$的元素是四维空间里单位球面上的点，用四个实数就写得下。把它们写成一种会乘的数，合成转动就只剩一次乘法。

::anchor{id="def-unit-quaternion"}
设${\mathbf i=-i\sigma_x}$，${\mathbf j=-i\sigma_y}$，${\mathbf k=-i\sigma_z}$，$1$代表$I$。实系数的${q=a+b\,\mathbf i+c\,\mathbf j+d\,\mathbf k}$叫作四元数（quaternion），$a$叫它的实部。${a^2+b^2+c^2+d^2=1}$时叫作:term[单位四元数]{id="math.representation-theory.unit-quaternion"}（unit quaternion）。

为什么带负号：前面转$\theta$的矩阵是${\cos\frac\theta2\,I-i\sin\frac\theta2\,\uv n\cdot\boldsymbol\sigma}$。把负号收进这三个记号，它就写成了${\cos\frac\theta2+\sin\frac\theta2\,(n_1\mathbf i+n_2\mathbf j+n_3\mathbf k)}$。

三个矩阵直接相乘，得到

$$
\mathbf i^2=\mathbf j^2=\mathbf k^2=\mathbf i\mathbf j\mathbf k=-1,\qquad\mathbf i\mathbf j=\mathbf k,\qquad\mathbf j\mathbf i=-\mathbf k .
$$

这和[四元数群](lesson:math.representation-theory.representations#def-quaternion-group)里的乘法一样。

把$q$写成矩阵，

$$
q=\begin{pmatrix}a-id&-c-ib\\c-ib&a+id\end{pmatrix}.
$$

这正是$\SU(2)$元素的样子，所以单位四元数对乘法组成的群就是$\SU(2)$。

为什么要「单位」：平方和是这个矩阵的行列式。不是$1$的四元数也能乘，可它不在$\SU(2)$里。边界情况：$1$和$-1$都是单位四元数，都代表不转。

实部是$0$的四元数，当作空间里的向量。$(b,c,d)$写成${b\,\mathbf i+c\,\mathbf j+d\,\mathbf k}$。两个这样的$\vb u$、$\vb v$相乘，照$\mathbf i,\mathbf j,\mathbf k$的乘法展开，得到

$$
\vb u\vb v=-\vb u\cdot\vb v+\vb u\times\vb v .
$$

一次乘法，点积和叉积（cross product）都有了。前面半角的式子，写成四元数就是${\cos\frac\theta2+\sin\frac\theta2\,\uv n}$。

::anchor{id="thm-quaternion-composition"}
**定理**　设${q=\cos\frac\theta2+\sin\frac\theta2\,\uv n}$，则$q\vb vq^{-1}$是把$\vb v$绕$\uv n$照右手转$\theta$。先做$q_1$的转动，再做$q_2$的，合起来是$q_2q_1$的。写成${q_1=a_1+\vb v_1}$，${q_2=a_2+\vb v_2}$，则${q_2q_1=a_2a_1-\vb v_2\cdot\vb v_1+a_2\vb v_1+a_1\vb v_2+\vb v_2\times\vb v_1}$。

:::proof
**证明**：写成矩阵，向量$\vb v$是$-i\,\vb v\cdot\boldsymbol\sigma$。$q$是$e^{\theta\,\uv n\cdot\vb s}$。拿$q$从两边一夹，正是$\Phi$的定义。前面证过，它绕$\uv n$转$\theta$。

接连做两次，

$$
q_2(q_1\vb vq_1^{-1})q_2^{-1}=(q_2q_1)\vb v(q_2q_1)^{-1}.
$$

最后的式子，把乘积展开就得到。
:::

再拿盒子来算。两次各转$90^\circ$，四元数是$\frac1{\sqrt2}(1+\mathbf i)$和$\frac1{\sqrt2}(1+\mathbf j)$。后做的在左边，

$$
\tfrac12(1+\mathbf j)(1+\mathbf i)=\tfrac12(1+\mathbf i+\mathbf j-\mathbf k).
$$

实部是$\frac12$，半角是$60^\circ$，所以转了$120^\circ$。轴沿$(1,1,-1)$。和前面用矩阵算的一样，这回只写了一行。

只问转多少，不问轴，看实部就够。第一次的轴沿$\uv m$，第二次的沿$\uv n$，两个正方向夹$\varphi$角。先转$\alpha$，再转$\beta$，合起来转$\omega$。

定理里的实部是${a_2a_1-\vb v_2\cdot\vb v_1}$。代进${a_1=\cos\frac\alpha2}$，${\vb v_1=\sin\frac\alpha2\,\uv m}$，第二次的也这样代。又有${\uv n\cdot\uv m=\cos\varphi}$，于是

$$
\cos\tfrac\omega2=\cos\tfrac\alpha2\cos\tfrac\beta2-\sin\tfrac\alpha2\sin\tfrac\beta2\cos\varphi .
$$

罗德里格斯（Olinde Rodrigues）1840 年用球面上的几何，推出过两次转动怎样合成，比四元数早三年。

边界情况：算出的$\omega$在$0$到$360^\circ$之间。超过$180^\circ$时，也可以说成绕相反的轴，转$360^\circ$减去它。那是把$q$换成$-q$来读。

飞船、手机、游戏里的朝向，常用四元数来存。它只有四个数，合成时只做乘法和加法。算久了有误差，除以长度就修好了。

三个角的写法总有失灵的朝向，四元数没有，见[刚体的角速度与欧拉角](lesson:physics.analytical-mechanics.rigid-body-kinematics)第 8 题。代价是同一个朝向有两种写法，例 2 里两台相机就为它吵了起来。

### 物理书上的写法

物理书写同样的生成元，总带着$i$和:term[约化普朗克常量]{id="physics.quantum-mechanics.reduced-planck-constant"}（reduced Planck constant）$\hbar$。换算只要一条式子。

::anchor{id="def-physicist-generators"}
设$X_x$、$X_y$、$X_z$是满足${[X_x,X_y]=X_z}$和轮换两式的反厄米矩阵，$\hbar$是约化普朗克常量（一个取定的正数）。${\hat J_a=i\hbar X_a}$（$a$取$x$、$y$、$z$）叫作物理学家的生成元，它们是厄米矩阵。

| | 这里的写法 | 物理书的写法 |
| --- | --- | --- |
| 对易关系 | ${[X_x,X_y]=X_z}$ | ${[\hat J_x,\hat J_y]=i\hbar\hat J_z}$ |
| 绕$\uv n$转$\theta$ | $e^{\theta\,\uv n\cdot\vb X}$ | $e^{-i\theta\,\uv n\cdot\hat{\vb J}/\hbar}$ |
| $\SU(2)$的 | ${s_a=-\frac i2\sigma_a}$ | ${\hat J_a=\frac\hbar2\sigma_a}$ |

为什么有两套：$X_a$是群的元素对转角求导，直接得来的，实的群用不着$i$。$\hat J_a$的特征值是实数，可以当仪器的读数，带上$\hbar$又有了:term[角动量]{id="physics.newtonian-mechanics.angular-momentum"}（angular momentum）的单位。

边界情况：两边说的是同一个转动。可是$L_z$和物理书上的$\hat L_z$长得像，却不是一个东西。前者是三阶矩阵，后者作用在:term[波函数]{id="physics.quantum-mechanics.wave-function"}（wave function）上，中间还隔着$i\hbar$这个倍数。

## 几何图像

![三个一样大的圆并排，圆心标着 I。第一幅写着「转两圈」：强调色的线从 I 往上走到圆周上的 A，第二种颜色的线从正对面的 A′ 竖直往上走到 A 旁边的 B，第三段线从 B 的正对面 B′ 往上回到 I。第二幅写着「把 B 挪开」：A 和 A′ 没有动，B 顺着圆周挪到右边，B′ 跟着到了左边，第二段线从下边的 A′ 斜着走到右边的 B。第三幅写着「中间一段快没了」：B 已经挪到 A′ 旁边，第二段线只剩很短一截，B′ 到了 A 旁边](two-turns.svg)

:term[旋转群]{id="math.representation-theory.rotation-group"}（rotation group）可以画成半径为$\pi$的实心球，这里画的是过球心的一个截面。从球心朝$\uv n$走多远，就代表绕$\uv n$转多少弧度。转半圈时，轴反过来还是同一个转动，所以球面上正对着的两点算同一点。

转一圈，是从球心走到$A$，从$A'$冒出来，再回到球心。转两圈要这样走两趟，图里把两趟稍稍错开了。第二趟穿出去的地方$B$可以在球面上挪，$B'$总跟在正对面。

$B$挪到和$A'$重合，中间一段就缩没了。这时$B'$也和$A$重合，剩下的是从球心走到$A$，再原路退回，慢慢缩回球心就行。只转一圈，没有第二趟可挪，$A$和$A'$永远隔着一条直径。

![侧面看的采血机。最上面是不动的支架，强调色的软管从支架正中往下，向右绕出去，绕过扁圆的转盘，从下面往上接到转盘的正中。软管的右边写着「软管绕成的环，转速 ω」，转盘的左边写着「转盘，转速 2ω」。一圈虚线是软管最外一点走的路，虚线和转盘上各有一支箭头，在靠前的一侧都指向右](separator.svg)

这是例 1 的软管。从上往下看，软管绕成的环和转盘都逆时针转，转盘的转速是环的 2 倍。

## 例题

### 例 1　拧不紧的软管

1976 年申请的一件血液离心机专利，写明了两个转速。带着软管转的架子以角速度$\omega$转，转盘朝同一个方向，以$2\omega$转。

把软管当成理想的，可以随便弯，粗细不计。它从支架下来，绕到转盘下面，再往上接到转盘正中。下面把它绕出来的这个环叫作半环。能不能写出软管每一处在每个时刻的朝向，说明它从来不会越拧越紧？

**为什么想到这么做**：半环转一圈，转盘正好转两圈。两圈的道路缩得掉。要找的就是一个具体的缩法，让皮带上的位置和时间换个角色。

**推导**：竖直向上是$z$轴，开始时软管弯在过轴的一个竖直平面里。软管每一处的走向，写成$R_x(s)\vb e_3$。$s$说的是走向歪了多少，不是离支架多远。转盘那一头朝上，${s=0}$。

支架那一头朝下，${s=\pi}$。软管离开支架时先往外拐，那一段的$s$会超过$\pi$再退回来，下面的式子照样管用。

半环转过的角记作${\alpha=\omega t}$。走向是$s$的那一处，朝向和开始时相比差一个转动，记作$Q(s,\alpha)$。它由两件事拼出来。

第一件，软管的样子不变，只是整个跟着架子绕竖直的轴转$\alpha$。所以最左边有一个$R_z(\alpha)$。

第二件，软管在这一处还可以绕着自己的走向打转，样子一点不变。打转多少先不知道，记作$\beta$。先把走向摆回竖直，转$\beta$，再摆回去，写出来就是

$$
R_x(s)\,R_z(\beta)\,R_x(-s).
$$

两件合起来，${Q=R_z(\alpha)R_x(s)R_z(\beta)R_x(-s)}$。$\beta$由支架那头定。${s=\pi}$时，走向朝下，夹在中间的$R_z(\beta)$被颠倒过来：

$$
R_x(\pi)\,R_z(\beta)\,R_x(-\pi)=R_z(-\beta).
$$

支架不动，要求${R_z(\alpha)R_z(-\beta)=I}$，所以取${\beta=\alpha}$。软管要不拧，每一处就得打转一样多，于是

$$
Q(s,\alpha)=R_z(\alpha)\,R_x(s)\,R_z(\alpha)\,R_x(-s).
$$

再看转盘那头对不对。${s=0}$时，它是${R_z(\alpha)R_z(\alpha)=R_z(2\alpha)}$，正是以$2\omega$转的转盘。两头都对上了。

最后看半环转满一圈。这时$R_z(\alpha)$是$I$，不论$s$是多少，

$$
Q=R_x(s)R_x(-s)=I .
$$

软管处处都回到开始时的朝向，下一圈从头来过。

**白话**：转几万轮和转一轮没有差别，所以拧不紧。[望远镜的电缆](lesson:math.topology.covering-spaces)却真的会越缠越多。它的每一处只绕竖直的轴转，用不上$R_x(s)$，就没有掉头的余地。真的软管有粗细，也不能弯得太急，机器里要用架子托住它。

### 例 2　两台相机吵架

卫星上两台相机各认一次星星，算出卫星的朝向，报成四元数的四个数$(a,b,c,d)$。它说的是：从标准朝向出发，照$q$转一下，就到现在的朝向。两台报来的是

$$
(0.70715,\ 0,\ 0,\ 0.70706),\qquad(-0.70706,\ 0,\ 0,\ -0.70715).
$$

（1）软件取平均，得到的四个数几乎全是$0$。是不是有一台坏了？朝向该取多少？

（2）接着要把卫星转到朝向${p=\frac12(1+\mathbf i+\mathbf j+\mathbf k)}$。该绕哪根轴转多少度？轴照标准朝向的坐标轴说。

**为什么想到这么做**：两份报告像是只差一个负号，而$q$和$-q$是同一个朝向。第（2）问里，要找的转动接在$q$后面做，结果是$p$，所以它乘在左边。

**推导**：（1）把第二份整个变号，成了$(0.70706,0,0,0.70715)$。实部是半角的余弦，两份报的都是绕$z$轴。转角一个约$89.993^\circ$，一个约$90.007^\circ$，只差约$0.015^\circ$。两台都没坏。

变号以后再平均，除以长度，得到

$$
q=\tfrac1{\sqrt2}(1+\mathbf k),
$$

也就是绕$z$轴转$90^\circ$。

（2）要的转动$r$满足${rq=p}$，所以${r=pq^{-1}}$。取逆，是把后三个数变号：

$$
r=\tfrac1{2\sqrt2}(1+\mathbf i+\mathbf j+\mathbf k)(1-\mathbf k).
$$

用${\mathbf i\mathbf k=-\mathbf j}$，${\mathbf j\mathbf k=\mathbf i}$，${\mathbf k^2=-1}$展开，

$$
(1+\mathbf i+\mathbf j+\mathbf k)-(\mathbf k-\mathbf j+\mathbf i-1)=2+2\,\mathbf j ,\qquad r=\tfrac1{\sqrt2}(1+\mathbf j).
$$

半角的余弦和正弦都是$\frac1{\sqrt2}$，所以是绕$y$轴照右手转$90^\circ$。

**白话**：两台相机吵的是写法，不是朝向。要把四元数相加、平均的程序，都得先把正负号对齐。第（2）问里，$p$自己是绕体对角线转$120^\circ$，看着和$q$差得很远。除一下才看出，两者之间只隔着绕一根坐标轴的$90^\circ$。

## 常见误区

- 「四元数的第一个数是转角的余弦。」是半个转角的余弦。转一个直角的四元数，第一个数约是$0.707$或$-0.707$，不是$0$。
- 「$U$和$-U$是两个相反的转动。」它们是同一个转动。相反的转动是$U^{-1}$，要把$\uv n$反过来，不是把整个矩阵变号。
- 「皮带戏法说明，拧两圈等于没有拧。」拧了两圈的皮带是真的拧着。它只是解得开，还得让一头绕过去才行。
