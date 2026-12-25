---
id: math.representation-theory.lorentz-group
title: |
  洛伦兹群
goal: |
  会写出洛伦兹群的四块和李代数，说明两次推进合起来为什么会多出一个转动，并说明$\SL(2,\C)$是它的单位元那一块的二重覆盖。
prerequisites: [math.representation-theory.so3-su2, physics.special-relativity.four-vectors, physics.special-relativity.velocity-transformation]
minutes: 100
summary: |
  洛伦兹群有六维、四块；不共线的两次推进合起来多出转动。
status: reviewed
---

## 这一节要回答的问题

飞船里有一只陀螺，没有力矩去扭它，指着哪边就一直指着哪边。出发时它指着正北，和地球上的一只陀螺一样。

船先往东加速到光速的 0.6 倍。再照船上的人看，往正北加速到同样快。最后直着刹住，和地球相对不动。一路上船只推，从来没有转过。

把两只陀螺摆在一起，却差了约$13^\circ$。谁转了它？

## 讲解

### 两次推进，乘起来不对称

地球当作惯性系（inertial frame），引力不计。$x$轴指东，$y$轴指北，$z$轴朝上。船的每次加速，都当作一下子完成。

事件（event）的坐标写成$(ct,x,y,z)$。换一个惯性系，就是乘一个四阶矩阵$\Lambda$，见[四维矢量与闵可夫斯基度规](lesson:physics.special-relativity.four-vectors)。这一节里，$\Lambda$总是换坐标用的：右边放旧坐标，左边得新坐标。接连换两次，先换的写在右边。

船先沿$x$轴推进到$0.6c$。这时洛伦兹因子（Lorentz factor）是${\gamma=\frac54}$，${\gamma\beta=\frac34}$。第二次照船自己的$y$轴推进，用的还是这两个数。$z$没有变，略去不写，两个矩阵乘起来是

$$
\frac14\begin{pmatrix}5&0&-3\\0&4&0\\-3&0&5\end{pmatrix}\cdot\frac14\begin{pmatrix}5&-3&0\\-3&5&0\\0&0&4\end{pmatrix}=\frac1{16}\begin{pmatrix}25&-15&-12\\-12&20&0\\-15&9&20\end{pmatrix}.
$$

左边两个矩阵都是对称的，沿对角线对折，数对得上。右边的却不对称：最下面一行有个$9$，对过去是$0$。

难道不是合成一次斜着的推进吗？先把「朝任意方向推进一次」写清楚，再来比。

::anchor{id="def-boost"}
设$\boldsymbol\beta$是长度$\beta$小于$1$的三维向量，方向是单位向量$\uv n$，${\gamma=\frac1{\sqrt{1-\beta^2}}}$。矩阵${B(\boldsymbol\beta)=\begin{pmatrix}\gamma&-\gamma\boldsymbol\beta\T\\-\gamma\boldsymbol\beta&I+(\gamma-1)\uv n\uv n\T\end{pmatrix}}$叫作以速度$c\boldsymbol\beta$的推进（boost）。${\boldsymbol\beta=\vb0}$时，规定它是$I$。

读法：先转动坐标轴，让$x$轴沿着速度。照四维矢量那一节的$\Lambda(\beta)$推进，再把坐标轴照原样转回去。三个矩阵乘起来，就是上面的式子。

为什么要转回去：转过去多少，就转回来多少，所以新旧坐标轴算作互相平行。有一个看得见的标志：两边互相看对方的速度，三个分量正好都反号。

边界情况：$B(\boldsymbol\beta)$总是对称的，行列式是$1$，逆是$B(-\boldsymbol\beta)$。沿$x$轴时，它就是$\Lambda(\beta)$。

推进的矩阵都对称，而两次推进乘出来的不对称。所以合起来不是一次推进，里面还夹着别的东西。

陀螺托在质心上，加速时没有力矩。船也只推不转。所以在船的坐标里，陀螺一直指着$y$轴。要问陀螺歪了多少，就是问船的坐标轴和地球的坐标轴差了多少。

船还在飞时，和它比的是另一副坐标轴。那是把地球的坐标轴直直推进一次，带到和船一起走的惯性系里得来的。

### 不改动间隔的矩阵

推进和转动混在一起乘，会乘出些什么？先把它们放进一个装得下的群里。

::anchor{id="def-lorentz-group"}
设${\eta=\operatorname{diag}(1,-1,-1,-1)}$。满足${\Lambda\T\eta\Lambda=\eta}$的四阶实矩阵全体，对乘法组成的群叫作:term[洛伦兹群]{id="math.representation-theory.lorentz-group"}（Lorentz group），记作$\mathrm O(1,3)$。

读法：[保持时空间隔的线性变换](lesson:physics.special-relativity.four-vectors#thm-metric-preserved)，恰好就是这些。它是群，在那一节第 5 题证过。条件是用等号写的，取极限以后还是等号，所以它是:term[矩阵李群]{id="math.representation-theory.matrix-lie-group"}（matrix Lie group）。

为什么这样定义：:term[正交群]{id="math.representation-theory.orthogonal-group"}（orthogonal group）$\mathrm O(4)$的条件是${R\T IR=I}$，守住四个平方之和。这里把$I$换成$\eta$，只多了三个负号。后面的新鲜事，都从这三个负号来。

边界情况：平移不是线性的，不在里面。照镜子、把时间倒过来，都不改动间隔，所以都在里面。

1905 年，庞加莱（Henri Poincaré）指出这些变换成一个群，用洛伦兹（Hendrik Lorentz）的名字叫它。他的群里还多一种变换：四个坐标一起放大同样的倍数。后来说的洛伦兹群不包括它。

### 哪些走得到

从$I$出发，一点一点地推，一点一点地转，能走到群里的每一处吗？先找走路时变不了的东西。

第一样是行列式，它只能是$1$或$-1$。第二样是左上角的$\Lambda^0{}_0$。

由${\Lambda^{-1}=\eta\Lambda\T\eta}$，得${\Lambda\eta\Lambda\T=\eta}$。比较两边左上角的数，

$$
(\Lambda^0{}_0)^2=1+(\Lambda^0{}_1)^2+(\Lambda^0{}_2)^2+(\Lambda^0{}_3)^2\ge1 .
$$

所以它不小于$1$，或者不大于$-1$。沿着道路（path）走，两样都连续地变，中间又隔着空当，所以都跳不过去。

::anchor{id="def-proper-orthochronous"}
:term[洛伦兹群]{id="math.representation-theory.lorentz-group"}里满足${\det\Lambda=1}$、${\Lambda^0{}_0\ge1}$的矩阵全体，叫作:term[正规正时洛伦兹群]{id="math.representation-theory.proper-orthochronous-lorentz-group"}（proper orthochronous Lorentz group），记作$\SO^+(1,3)$。

读法：$\Lambda^0{}_0$是正的，说的是两边的钟都往前走。再加上行列式是$1$，就没有把左手换成右手。

为什么把它挑出来：从$I$出发走得到的，都在里面。它是不是群，里面是不是处处走得到，要靠下面的分解。边界情况：单看行列式不够。$-I$的行列式也是$1$，可它把时间倒了过来。

下面说的空间转动，只动空间坐标。写成矩阵，左上角是$1$，右下角的三阶块属于$\SO(3)$，其余是$0$。

::anchor{id="thm-boost-rotation"}
**定理（先推进，再转动）**　$\SO^+(1,3)$的每个元素，恰有一种办法写成${\Lambda=RB(\boldsymbol\beta)}$，$R$是空间转动，$\boldsymbol\beta$的长度小于$1$。$\boldsymbol\beta$由第$0$行读出：${\beta_i=-\Lambda^0{}_i/\Lambda^0{}_0}$，其中$i$取$1$、$2$、$3$。

:::proof
**证明**：照定理里的式子取$\boldsymbol\beta$。讲定义以前，比较两边左上角的数，得过一条等式。它的两边除以$(\Lambda^0{}_0)^2$，得${1-\beta^2=(\Lambda^0{}_0)^{-2}}$。

所以${\beta<1}$，它的$\gamma$正是$\Lambda^0{}_0$。于是$\Lambda$和$B(\boldsymbol\beta)$的第$0$行一样。

令${R=\Lambda B(-\boldsymbol\beta)}$。它的第$0$行，和${B(\boldsymbol\beta)B(-\boldsymbol\beta)}$的一样。后者是单位矩阵，所以这一行是$(1,0,0,0)$。

$R$也满足${R\eta R\T=\eta}$。拿第$0$行和第$i$行去配，得${R^i{}_0=0}$。剩下的三阶块由同一个等式知道是正交矩阵。两个因子的行列式都是$1$，所以$R$的也是$1$，它是空间转动。

再看唯一。左乘空间转动不改动第$0$行。所以${RB(\boldsymbol\beta)=R'B(\boldsymbol\beta')}$时，两次推进的第$0$行相同，${\boldsymbol\beta=\boldsymbol\beta'}$。两边右乘$B(-\boldsymbol\beta)$，得${R=R'}$。
:::

读法：不管中途怎样推、怎样转，最后换到的惯性系，都顶得上直直地推一次，再把坐标轴转一下。一共六个数，速度三个，转动三个。

飞船直着刹住，在这里也写得出来。船换到了$RB(\boldsymbol\beta)$。照船上看，地球的速度是$-cR\boldsymbol\beta$。船照着它推进一次，就和地球相对不动了：

$$
B(-R\boldsymbol\beta)\,R\,B(\boldsymbol\beta)=R\,B(-\boldsymbol\beta)B(\boldsymbol\beta)=R .
$$

第一个等号用了${B(R\boldsymbol\beta)=RB(\boldsymbol\beta)R^{-1}}$：坐标轴转一下，速度的分量跟着换一种写法。刹住以后，两边只差一个$R$。所以$R$不是记账的手段，摆在一起就看得见。

现在可以数块了。记${P=\operatorname{diag}(1,-1,-1,-1)}$，空间翻过去。记${T=\operatorname{diag}(-1,1,1,1)}$，时间倒过来。

::anchor{id="thm-four-components"}
**定理（四块）**　$\SO^+(1,3)$是洛伦兹群的:term[单位元分支]{id="math.representation-theory.identity-component"}（identity component），所以是正规子群。洛伦兹群恰好有四块，由$\det\Lambda$的正负和$\Lambda^0{}_0$的正负分开，$I$、$P$、$T$、$-I$各在一块里。

:::proof
**证明**：设${\Lambda=RB(\boldsymbol\beta)}$在$\SO^+(1,3)$里。让速度慢慢减到零，沿$RB(s\boldsymbol\beta)$走到${s=0}$，就连到了$R$。[$\SO(3)$连通](lesson:math.representation-theory.matrix-lie-groups#thm-connected-rotations)，$R$又能连到$I$。

反过来，从$I$出发走得到的，行列式和$\Lambda^0{}_0$的正负都变不了，所以都在$\SO^+(1,3)$里。它就是单位元分支，[单位元分支总是正规子群](lesson:math.representation-theory.matrix-lie-groups#thm-identity-component)。

再看其余的。左乘$P$，只有行列式变号。左乘$-I$，只有$\Lambda^0{}_0$变号。左乘$T$，两样都变号。

所以别的矩阵左乘这三个中的一个，正好能乘进$\SO^+(1,3)$。

于是另外三类各是$\SO^+(1,3)$乘上一个矩阵搬过去的，各自连通。四类之间走不通，所以恰好四块。
:::

读法：四维矢量那一节说过，只把$x$变号，合乎定义，却不是换惯性系。道理就在这里：慢慢加速、慢慢转身，走不到那一块。

### 推起来没有尽头

开头的两把推得越狠，陀螺歪得越多，后面会算出来。推得狠，有没有尽头？转动转满一圈就回来了，推进呢？

[速度变换](lesson:physics.special-relativity.velocity-transformation#def-rapidity)里讲过快度（rapidity），${\tanh\varphi=\beta}$，沿同一条直线合成时它直接相加。这里改用$\zeta$记它。

::anchor{id="thm-boost-hyperbolic"}
**定理**　设沿$x$轴推进的快度是$\zeta$，即${\beta=\tanh\zeta}$。则${\gamma=\cosh\zeta}$，${\gamma\beta=\sinh\zeta}$，推进矩阵左上角的二阶块是$\begin{pmatrix}\cosh\zeta&-\sinh\zeta\\-\sinh\zeta&\cosh\zeta\end{pmatrix}$。沿同一方向先推进$\zeta_1$、再推进$\zeta_2$，等于推进${\zeta_1+\zeta_2}$。

:::proof
**证明**：这里${\cosh\zeta=\frac{e^\zeta+e^{-\zeta}}2}$，${\sinh\zeta=\frac{e^\zeta-e^{-\zeta}}2}$，分别叫作:term[双曲余弦]{id="math.calculus.hyperbolic-cosine"}（hyperbolic cosine）和:term[双曲正弦]{id="math.calculus.hyperbolic-sine"}（hyperbolic sine）。后者除以前者是$\tanh\zeta$，两者的平方相减是$1$。

所以${1-\beta^2=\frac1{\cosh^2\zeta}}$，${\gamma=\cosh\zeta}$，${\gamma\beta=\sinh\zeta}$。

再看相加。两个二阶块乘起来，左上角是${\cosh\zeta_1\cosh\zeta_2+\sinh\zeta_1\sinh\zeta_2}$。照双曲余弦、双曲正弦的式子展开，它就是$\cosh(\zeta_1+\zeta_2)$。右上角也这样展开，得到$-\sinh(\zeta_1+\zeta_2)$。
:::

读法：转动的矩阵里是余弦、正弦，绕着圈走。推进的矩阵里是双曲余弦、双曲正弦，一直往外走。

::anchor{id="thm-lorentz-noncompact"}
**定理**　:term[洛伦兹群]{id="math.representation-theory.lorentz-group"}和$\SO^+(1,3)$都不是:term[紧群]{id="math.representation-theory.compact-group"}（compact group）。

:::proof
**证明**：沿$x$轴的推进都在里面，左上角的数是$\cosh\zeta$。$\zeta$没有上界，这个数也没有，所以群无界。紧的矩阵群都有界。
:::

白话：速度封了顶，推进却没有封顶。越推越接近光速，永远还能再推一把。照开头那样飞，陀螺歪的角封不封顶？这留给第 3 题。

$\mathrm O(4)$只差三个负号，却是紧的。不紧会带来什么，见[洛伦兹群的有限维表示](lesson:math.representation-theory.lorentz-representations)。

### 多出来的转动

回到开头的两次推进。乘积的第$0$行交代了速度，剩下的$R$是多少？

::anchor{id="thm-wigner-rotation"}
**定理**　设$\beta_1$、$\beta_2$的绝对值都小于$1$，对应的洛伦兹因子是$\gamma_1$、$\gamma_2$。先沿$x$轴推进$\beta_1$，再照新坐标系的$y$轴推进$\beta_2$，合起来是$RB(\boldsymbol\beta)$。其中${\boldsymbol\beta=(\beta_1,\frac{\beta_2}{\gamma_1},0)}$，$R$在$x$、$y$上是$\begin{pmatrix}\cos\alpha&-\sin\alpha\\\sin\alpha&\cos\alpha\end{pmatrix}$，$z$不动，${\cos\alpha=\frac{\gamma_1+\gamma_2}{1+\gamma_1\gamma_2}}$，${\sin\alpha=\frac{\gamma_1\beta_1\gamma_2\beta_2}{1+\gamma_1\gamma_2}}$。

:::proof
**证明**：把两个矩阵乘出来，第$0$行是

$$
(\gamma_1\gamma_2,\ -\gamma_1\gamma_2\beta_1,\ -\gamma_2\beta_2,\ 0).
$$

照分解定理读出$\boldsymbol\beta$，它的洛伦兹因子是${\gamma=\gamma_1\gamma_2}$。

$z$始终不动，所以$R$是绕$z$轴的转动。只看$x$、$y$两行两列。乘积在这里是

$$
M=\begin{pmatrix}\gamma_1&0\\\gamma_1\beta_1\gamma_2\beta_2&\gamma_2\end{pmatrix}.
$$

它也等于$RS$，$S$是$B(\boldsymbol\beta)$在这里的一块。$S$对称，迹是${2+(\gamma-1)=1+\gamma_1\gamma_2}$。

$R$的角先记作$\alpha$。$S$对称，两个不在对角线上的数一样，所以写成${S=\begin{pmatrix}p&q\\q&r\end{pmatrix}}$。直接相乘，

$$
RS=\begin{pmatrix}p\cos\alpha-q\sin\alpha&q\cos\alpha-r\sin\alpha\\p\sin\alpha+q\cos\alpha&q\sin\alpha+r\cos\alpha\end{pmatrix}.
$$

对角线上的两个数相加，$q$的两项抵消，剩下$(p+r)\cos\alpha$。左下角减右上角，$q$又抵消，剩下$(p+r)\sin\alpha$。${p+r}$就是$S$的迹${1+\gamma_1\gamma_2}$。

在$M$里，这两样是${\gamma_1+\gamma_2}$和$\gamma_1\beta_1\gamma_2\beta_2$。一比，两个式子就出来了。
:::

::anchor{id="def-wigner-rotation"}
把几次推进的乘积写成$RB(\boldsymbol\beta)$，其中的空间转动$R$叫作这几次推进的:term[维格纳转动]{id="math.representation-theory.wigner-rotation"}（Wigner rotation）。

读法：两次推进里谁也没有转，乘起来却冒出一个转动。$\beta_1$、$\beta_2$都是正数时，$\sin\alpha$也是正数。

要当心方向。$R$换的是坐标。坐标轴往一边转，坐标就往另一边变。船自己的$y$轴，在和地球平行的坐标轴里写出来，是$R$的第二行：

$$
(\sin\alpha,\ \cos\alpha).
$$

它偏向东边。所以从上往下看，船的坐标轴连同陀螺，顺时针转了$\alpha$。船的航向先东后北，是逆时针拐的，两者正好相反。

为什么要给它起名：它只由几次推进定下来，和船上有什么、陀螺怎样造都没有关系。

边界情况：两次推进沿同一条直线时，乘积就是一次推进，没有多出转动。不在一条直线上，就总有。

:::proof
**证明**：设两次推进是$B(\vb a)$和$B(\vb b)$，速度都不是零。$B(\vb b)$恰好不动这样的向量：没有时间分量，空间部分$\vb u$和$\vb b$垂直。

为什么没有别的？取$x$轴沿$\vb b$。推进矩阵左上角的二阶块减去单位矩阵，行列式是${2-2\cosh\zeta}$，$\zeta$是$\vb b$的快度。这个数不是$0$，所以那里只有零向量不动。

假如两次推进能交换，$B(\vb a)$就把这些向量送回它们自己中间。可是送过去以后，时间分量是$-\gamma\,\vb a\cdot\vb u$，$\gamma$是$\vb a$的洛伦兹因子。

这个分量必须总是$0$。也就是说，和$\vb b$垂直的向量，都和$\vb a$垂直。所以$\vb a$和$\vb b$平行。

所以不在一条直线上时，两个矩阵不能交换。两个对称矩阵不能交换，乘积就不对称，不会只是一次推进。
:::

[李代数与指数映射](lesson:math.representation-theory.lie-algebras)的开头有一件相像的事：手臂挥一圈回到原处，手腕没有扭，拇指却转了$90^\circ$。那里是手臂的方向绕了一圈，这里是船的速度绕了一圈。

### 负号藏在李代数里

这个转动从哪里来？去看刚起步的时候。

三个转动的生成元（generators）在[SO(3) 与 SU(2)](lesson:math.representation-theory.so3-su2#def-so3-generators)里写过。添上全是零的第$0$行、第$0$列，就成了四阶的，记号照旧。推进的也写三个：

$$
K_x=\begin{pmatrix}0&1&0&0\\1&0&0&0\\0&0&0&0\\0&0&0&0\end{pmatrix},\quad
K_y=\begin{pmatrix}0&0&1&0\\0&0&0&0\\1&0&0&0\\0&0&0&0\end{pmatrix},\quad
K_z=\begin{pmatrix}0&0&0&1\\0&0&0&0\\0&0&0&0\\1&0&0&0\end{pmatrix}.
$$

::anchor{id="thm-lorentz-algebra"}
**定理**　:term[洛伦兹群]{id="math.representation-theory.lorentz-group"}的:term[李代数]{id="math.representation-theory.lie-algebra"}（Lie algebra）记作$\so(1,3)$，由满足${X\T\eta+\eta X=0}$的四阶实矩阵组成。它是六维的，$L_x,L_y,L_z,K_x,K_y,K_z$是一组基。对易关系是${[L_x,L_y]=L_z}$，${[L_x,K_y]=K_z}$，${[K_x,L_y]=K_z}$，${[K_x,K_y]=-L_z}$，连同把$x,y,z$轮换得到的各式。同一根轴的$L$和$K$可交换。

:::proof
**证明**：设每个$t$都有${(e^{tX})\T\eta e^{tX}=\eta}$。两边在${t=0}$处求导，得${X\T\eta+\eta X=0}$。

反过来，设$X$满足它。两边左乘$\eta$，得${\eta X\T\eta=-X}$。取指数，就有${\eta(e^{tX})\T\eta=e^{-tX}}$。两边右乘$e^{tX}$、左乘$\eta$，得到${(e^{tX})\T\eta e^{tX}=\eta}$。

把条件写到每一处：对角线上是$0$，第$0$行和第$0$列对称，剩下的三阶块反对称。对称的一份有三个数，反对称的一份也有三个数，正好由六个矩阵配出来。对易关系直接相乘就得到。
:::

读法：六维，三个管转动，三个管推进。$\SO^+(1,3)$里每个元素用六个数说清，和分解成一次推进、一个转动时数的一样。

转动和推进差在哪里？$L_x$反对称，$K_x$对称。${K_x^2=\operatorname{diag}(1,1,0,0)}$，级数照奇偶分开，得到

$$
e^{-\zeta K_x}=\text{沿 }x\text{ 轴、快度 }\zeta\text{ 的推进}.
$$

指数上的负号，是因为$\Lambda$换的是坐标。坐标轴照$X$动，坐标就乘$e^{-X}$。转动也一样：坐标轴绕$z$轴正转$\theta$，坐标乘$e^{-\theta L_z}$。

开头两次推进多出的$R$是$e^{\alpha L_z}$，所以坐标轴倒转了$\alpha$。这和讲:term[维格纳转动]{id="math.representation-theory.wigner-rotation"}时说的顺时针对得上。

最要紧的是${[K_x,K_y]=-L_z}$。两个推进的:term[对易子]{id="physics.quantum-mechanics.commutator"}（commutator）不是推进，是转动。所以推进自己不成群，非得把转动带上。两次小的推进，由[贝克-坎贝尔-豪斯多夫公式](lesson:math.representation-theory.lie-algebras#thm-bch)，

$$
e^{-\zeta_2K_y}e^{-\zeta_1K_x}=e^{-\zeta_1K_x-\zeta_2K_y+\frac12\zeta_1\zeta_2L_z+\cdots}.
$$

多出来的角约是$\frac12\zeta_1\zeta_2$，也就是$\frac12\beta_1\beta_2$。先东后北那条定理里$\sin\alpha$的式子，在速度小时也给出它。

那个负号，记着这个世界有一个不变的速度。快度约是$\frac vc$，所以按速度来量，推进的生成元是$\frac1cK_x$。两个这样的对易子是

$$
\Bigl[\tfrac1cK_x,\tfrac1cK_y\Bigr]=-\tfrac1{c^2}L_z .
$$

$c$越大，右边越小。让$c$趋于无穷，右边成了$0$。伽利略变换（Galilean transformation）的推进就可以随便换次序，陀螺不会歪。

### 拐弯就会歪

船不必一下一下地推。只要速度的方向在变，每一刻都是一次小小的横向推进，歪掉的角就一点点攒起来。

::anchor{id="thm-thomas-rate"}
**定理**　设飞船以不变的速率$v$作匀速圆周运动，每一刻都只照自己的坐标轴推进，不另外转动。换到船的坐标系写成$RB(\boldsymbol\beta)$，则速度方向转满一圈时，$R$说的坐标轴往相反方向一共转了$2\pi(\gamma-1)$。$v$远小于$c$时，反转的角速度约为$\frac{va}{2c^2}$，$a$是加速度的大小。

:::proof
**证明思路**：某一刻换到$RB(\boldsymbol\beta)$，接着是一次小推进$B(\boldsymbol\delta)$。由${B(\boldsymbol\delta)R=R\,B(R^{-1}\boldsymbol\delta)}$，可以把$R$提到最左边。所以每一步新添的角，和$R$已经攒了多少没有关系。转轴都是垂直于圆面的那一根，角直接相加。

取$x$轴沿这一刻的速度，$\gamma$、$\beta$就是船现在的。速率不变，小推进只能沿横向，大小记作$\delta$。

由两次垂直推进的[那条定理](lesson:math.representation-theory.lorentz-group#thm-wigner-rotation)，新的速度是${(\beta,\frac\delta\gamma,0)}$。方向转了多少，是横向的$\frac\delta\gamma$除以纵向的$\beta$，所以${\dd\theta=\frac\delta{\gamma\beta}}$。多出来的角是

$$
\dd\alpha=\frac{\gamma\beta\,\delta}{1+\gamma}=\frac{\gamma^2\beta^2}{1+\gamma}\,\dd\theta=(\gamma-1)\,\dd\theta .
$$

最后一步用了${\gamma^2\beta^2=\gamma^2-1}$。每一步的误差是$\dd\theta$的二次，步子取细，加起来趋于$0$。一圈下来，合计$2\pi(\gamma-1)$。

速度方向转动的角速度是$\frac av$。速率小时${\gamma-1\approx\frac{v^2}{2c^2}}$，相乘得$\frac{va}{2c^2}$。
:::

这就是[自旋-轨道耦合](lesson:physics.quantum-mechanics.spin-orbit-coupling#def-thomas-precession)里的:term[托马斯进动]{id="physics.quantum-mechanics.thomas-precession"}（Thomas precession）。那里只用了结论，说「这里不证」，现在补上了。

读法：朝左拐，坐标轴就往右歪一点。拐得越急、跑得越快，歪得越快。边界情况：直着加速、直着减速，速度的方向不变，一点也不歪。

### 装进两行两列

${[K_x,K_y]=-L_z}$里的负号，前面是直接相乘得来的。换成两行两列的矩阵，它的来历一眼就看得见。高速飞过的球看上去是什么样子，也靠这样的矩阵来答，见第 6 题。

$\SU(2)$两个对一个地盖住:term[旋转群]{id="math.representation-theory.rotation-group"}（rotation group）。:term[洛伦兹群]{id="math.representation-theory.lorentz-group"}也有这样一位搭档吗？

那时用三个:term[泡利矩阵]{id="physics.quantum-mechanics.pauli-matrices"}（Pauli matrices），把空间的点写成${\vb x\cdot\boldsymbol\sigma=x\sigma_x+y\sigma_y+z\sigma_z}$，它的行列式是$-\lvert\vb x\rvert^2$。这回多了时间，就再添一个单位矩阵：

$$
X=ct\,I+\vb x\cdot\boldsymbol\sigma=\begin{pmatrix}ct+z&x-iy\\x+iy&ct-z\end{pmatrix}.
$$

二阶厄米矩阵（Hermitian matrix）恰好都是这个样子，四个实数一个不多。它的行列式是

$$
\det X=c^2t^2-x^2-y^2-z^2 ,
$$

正好是间隔。那么一个线性变换，只要不改动行列式，又保持厄米，就是洛伦兹变换。左右一夹，写成$AXA\HT$，厄米就保住了。${\det A=1}$时，行列式也保住了。

::anchor{id="thm-sl2c-cover"}
**定理**　设${A\in\SL(2,\C)}$。由${A(ct\,I+\vb x\cdot\boldsymbol\sigma)A\HT=ct'I+\vb x'\cdot\boldsymbol\sigma}$定出的四阶矩阵，记作$\Psi(A)$。则${\Psi:\SL(2,\C)\to\SO^+(1,3)}$是连续的满同态，核是$\{I,-I\}$，并且是:term[二重覆盖]{id="math.representation-theory.double-cover"}（double cover）。它在$\SU(2)$上就是$\SU(2)$到$\SO(3)$的那个$\Phi$，并且${\Psi(e^{-\zeta\sigma_x/2})=e^{-\zeta K_x}}$。

:::proof
**证明**：左边对四个坐标是线性的，行列式不变，所以$\Psi(A)$在洛伦兹群里。先用$A'$夹，再用$A$夹，等于用$AA'$夹，所以它是同态。它的元素由$A$的元素和共轭相乘、相加得来，所以连续。

:term[特殊线性群]{id="math.representation-theory.special-linear-group"}（special linear group）$\SL(2,\C)$[连通](lesson:math.representation-theory.matrix-lie-groups#thm-connected-classical)，$I$又送到$I$。所以像都落在:term[单位元分支]{id="math.representation-theory.identity-component"}$\SO^+(1,3)$里。

求核。设$A$在核里。取${X=I}$，得${AA\HT=I}$，所以${A\in\SU(2)}$。时间不变，空间照[$\Phi$的定义](lesson:math.representation-theory.so3-su2#thm-su2-to-so3)变，而$\Phi$的核正是$\{I,-I\}$。

再看推进。取${A=e^{-\zeta\sigma_x/2}}$，它是厄米矩阵。$\sigma_x$和$\sigma_y$相乘，换次序就变号，所以${A\sigma_yA=\sigma_yA^{-1}A=\sigma_y}$。

可见$y$不变，$z$也一样。剩下的两项和$A$可交换：

$$
A^2(ct\,I+x\sigma_x)=(\cosh\zeta\,I-\sinh\zeta\,\sigma_x)(ct\,I+x\sigma_x).
$$

展开以后，正是沿$x$轴推进$\zeta$。别的方向，前后各夹一个转动就得到。每个元素都是$RB(\boldsymbol\beta)$，两个因子都在像里，所以$\Psi$是满射。

最后看覆盖。在$RB(\boldsymbol\beta)$里，只取转动部分不到$180^\circ$的，它们组成开集$W$。这样的转动上方，[迹为正的矩阵恰有一个](lesson:math.representation-theory.so3-su2#thm-double-cover)，随$R$连续地变。

推进上方也取迹为正的那个，就是厄米矩阵$e^{-\zeta\,\uv n\cdot\boldsymbol\sigma/2}$，$\uv n$是速度的方向。它的迹是$2\cosh\frac\zeta2$。这个矩阵随$\boldsymbol\beta$连续地变。

两者乘起来，给$W$上方挑出连续的一片，记作$s$。$W$上方的$A$，不是$s(\Psi(A))$，就是它的相反数。差的正负号连续地变，又只有两种可能，所以$W$上方分成两片开集，各和$W$同胚。别处右乘一个元素搬过去就行。
:::

读法：四维的时空，两行两列就装得下，代价是$A$和$-A$分不出来。

转动和推进在这里成了一对。绕$x$轴的转动，生成元是${s_x=-\frac i2\sigma_x}$。沿$x$轴的推进，生成元是$\frac12\sigma_x$，正好是$i$乘上前一个。推进就像转了一个虚的角。

$i$乘两次出一个负号，${[K_x,K_y]=-L_z}$的负号也就不奇怪了：

$$
\Bigl[\tfrac12\sigma_x,\tfrac12\sigma_y\Bigr]=\tfrac i2\sigma_z=-s_z .
$$

边界情况：$e^{-\zeta\sigma_x/2}$不是酉矩阵，$\zeta$越大，它拉得越长。$\SL(2,\C)$也不紧。

## 几何图像

![四个分开的圆角框排成两行两列。左列写着空间没有翻，右列写着空间翻了，上排写着钟往前走，下排写着钟倒着走。左上的框用强调色画，里面写着 det = 1，有一个标着 I 的圆点，从它伸出一条弯弯的箭头，留在框里。右上写着 det = −1，圆点标着 P。左下写着 det = −1，圆点标着 T。右下写着 det = 1，圆点标着 −I。相邻的框之间是虚线](four-blocks.svg)

:term[洛伦兹群]{id="math.representation-theory.lorentz-group"}有四块，虚线的地方没有路。左上角是:term[正规正时洛伦兹群]{id="math.representation-theory.proper-orthochronous-lorentz-group"}。慢慢加速、慢慢转身，走的都是这一块里的路。

![两幅俯视图，上北右东。左图写着先往东、再往北，顺时针歪 12.7 度：一支长 0.6 的箭头向右，接一支长 0.48 的箭头向上，粗箭头从起点直指终点，标着 0.768。终点处两条虚线朝上、朝右，代表把地球的北、东直直推进一次得到的轴，两支强调色的箭头标着船的北、船的东，比虚线顺时针偏一点。右图写着先往北、再往东，逆时针歪 12.7 度：0.6 的箭头向上，0.48 的箭头向右，粗箭头也标着 0.768，船的北、船的东比虚线逆时针偏一点](gyro-tilt.svg)

这是开头的飞船在刹住以前的样子。细箭头是速度一步步怎样加上去，粗箭头是相对地球的总速度，都以光速为单位，照地球上量。

两副坐标轴却是在和船一起走的惯性系里量的。虚线是把地球的东、北直直推进一次带过来的，算作和地球平行。强调色的箭头是船自己的坐标轴。两者的夹角，就是刹住以后看得见的那个角。

从地球上量正在飞的船，还有长度收缩（length contraction）掺在里面，样子又不同。先东后北的船上，陀螺这时仍指着正北，只是短成原来的 0.8 倍。直着刹住以后，歪掉的角才露出来。

两种先后，总速度一样大，方向差了$12.7^\circ$。船的坐标轴一个顺时针歪，一个逆时针歪，歪的也是这么多。这不是碰巧。推进的矩阵都对称，先东后北的乘积$RB(\boldsymbol\beta)$转置一下，就是先北后东的：

$$
B(\boldsymbol\beta)R^{-1}=R^{-1}B(R\boldsymbol\beta).
$$

所以先北后东时，总速度是$R\boldsymbol\beta$，正好是先东后北的那个速度转了一个$R$。多出的转动是$R^{-1}$，歪得一样多，方向相反。

## 例题

### 例 1　谁转了陀螺

开头的飞船，先往东推进到$0.6c$，再照船上的人看，往正北推进到$0.6c$，最后直着刹住，和地球相对不动。

（1）陀螺和地球的正北差多少度，偏向哪边？刹住以前，船相对地球有多快？

（2）换成先往北、再照船上看往东，结果有什么不同？

**为什么想到这么做**：刹住以后，两边只差一个$R$。$R$里的角，由两次垂直推进的那条定理算出。速度从乘积的第$0$行读。

**推导**：（1）两次的洛伦兹因子都是$\frac54$，${\gamma\beta=\frac34}$。代进去，

$$
\cos\alpha=\frac{\frac54+\frac54}{1+\frac{25}{16}}=\frac{40}{41},\qquad\sin\alpha=\frac{\frac9{16}}{1+\frac{25}{16}}=\frac9{41}.
$$

所以${\alpha\approx12.68^\circ}$。船的北，在地球的坐标轴里是${(\frac9{41},\frac{40}{41})}$，偏向东边。

总速度是${(0.6,\ 0.48)}$倍光速，大小是${\sqrt{0.36+0.2304}\approx0.768}$倍光速。

拿开头乘出来的矩阵核对。总的洛伦兹因子是$\frac{25}{16}$，${1-\frac{256}{625}=0.5904}$，开方也是$0.768$。

（2）把东和北对调，就是关于东北方向的那条线照一次镜子。总速度成了${(0.48,\ 0.6)}$，大小没有变，方向更靠北。照过镜子，顺时针成了逆时针。所以陀螺还是歪$12.68^\circ$，这回偏向西边。

**白话**：没有谁转它，也没有力矩。陀螺一直照着船的坐标轴，指着船的正北。是三次推进合起来，自己多出了一个转动。

每推一次，新旧两副坐标轴都算互相平行。可是「平行」不能一站一站往下传。第一站和地球平行，第二站和第一站平行，第二站和地球却不平行。

换成小汽车的速度，这个角小得量不出来，可它不是$0$。

### 例 2　大了一倍的分裂

1925 年，电子有:term[自旋]{id="physics.quantum-mechanics.spin"}（spin）的想法刚提出来，照它算出的:term[能级]{id="physics.quantum-mechanics.energy-level"}（energy level）分裂，总是实测的两倍。当时的算法是这样。

电子绕原子核转圈，速率$v$远小于$c$，加速度的大小是$a$。跟着电子看，是带电的原子核绕着它转，所以电子处有磁场（magnetic field）。磁场使自旋的轴转动，方向和电子绕圈的方向相同，角速度是$\frac{va}{c^2}$。能级的分裂和自旋轴转动的角速度成正比。

这几条都当作已知，电子的:term[g 因子]{id="physics.quantum-mechanics.g-factor"}（g-factor）取$2$，来历见[自旋-轨道耦合](lesson:physics.quantum-mechanics.spin-orbit-coupling)。漏了什么？补上以后，分裂是原来的几分之几？

**为什么想到这么做**：$\frac{va}{c^2}$是对着电子自己的坐标轴说的。那些坐标轴跟着电子拐弯，每一刻都只有小小的推进。它们自己转不转？

**推导**：由匀速转圈的[那条定理](lesson:math.representation-theory.lorentz-group#thm-thomas-rate)，电子的坐标轴往绕圈的反方向转，角速度是$\frac{va}{2c^2}$。从原子核看，自旋的轴转动的角速度，是两样合起来：

$$
\frac{va}{c^2}-\frac{va}{2c^2}=\frac{va}{2c^2}.
$$

正好是原来的一半。分裂和它成正比，也减到一半，和实测对上了。

**白话**：漏掉的那一份和磁场没有关系，只因为电子在拐弯。$v$和$a$是多少都不必知道。所以只要速率远小于光速，不论哪种原子、哪个能级，照当时的办法算出的分裂都大了一倍。1926 年，托马斯（Llewellyn Thomas）在《自然》杂志上发表了这个结果。

## 常见误区

- 「两次推进合起来，还是一次推进。」只在两次沿同一条直线时才对。不在一条直线上，就要多出一个:term[维格纳转动]{id="math.representation-theory.wigner-rotation"}。
- 「陀螺歪了只是看上去的，船在飞才这样，停下来就复原。」船直着刹住，和地球相对不动了，那个转动还在。两只陀螺可以拿在手里比。
- 「绕一圈回来，速度和出发时一样，陀螺也就和出发时一样。」速度复原了，坐标轴却反转了$2\pi(\gamma-1)$，一般不是整圈。
