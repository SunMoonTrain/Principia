---
id: physics.quantum-field-theory.pair-annihilation
title: |
  湮灭、造对和康普顿散射
goal: |
  会把同一张树图转个身，算光子撞电子的截面、正负电子湮灭的快慢和电子偶素的寿命，并说明光在什么条件下能变成一对电子。
prerequisites: [physics.quantum-field-theory.qed-processes, physics.quantum-mechanics.compton-scattering]
minutes: 98
summary: |
  一张图转三个身：光撞电子、一对变成光、光变成一对。
status: reviewed
---

## 这一节要回答的问题

日全食的几分钟里，黑太阳外面浮出一圈白光，那是日冕（corona）。把靠里的那一圈摊成光谱，各种颜色的多少，和太阳光几乎一样。

可是太阳光的光谱里有几百条细细的暗线，在这圈光里，它们差不多全不见了。

光是从太阳来的。有谁在半路上把它转送到我们眼前，颜色看不出有偏，却顺手把暗线抹掉了。先猜一猜：是谁，怎么抹的？

## 讲解

### 一张图，转三个身

先不管太阳。取最简单的一种转送：一个光子（photon）撞上一个电子，弹开。

用:term[自然单位]{id="physics.quantum-field-theory.natural-units"}（natural units），${\alpha=\frac{e^2}{4\pi}}$，$e$是正的。电子带着$p$进来，$p'$出去。光子带着$k$进来，$k'$出去。它的偏振（polarization），进来时是$\varepsilon$，出去时是$\varepsilon'$。

[三张规则卡](lesson:physics.quantum-field-theory.qed-processes#thm-qed-rules)都现成。一个点上只有一条光子线，所以要两个点。电子的线从头走到尾，穿过这两个点。先吞后吐是一张图，先吐后吞是另一张。

两张图只是点的先后不同，没有对调过费米子，所以直接相加。$\gamma^\mu p_\mu$简写成$\gamma\cdot p$。再记${a=\gamma\cdot\varepsilon}$，${a'=\gamma\cdot\varepsilon'^*}$。照规则写，

$$
\mathcal M=-e^2\,\bar u(\vb p')\Bigl[a'\,\frac{\gamma\cdot(p+k)+m}{2p\cdot k}\,a-a\,\frac{\gamma\cdot(p-k')+m}{2p\cdot k'}\,a'\Bigr]u(\vb p) .
$$

分母是中间那条线的${q^2-m^2}$。先吞的是${(p+k)^2-m^2=2p\cdot k}$，先吐的是${(p-k')^2-m^2=-2p\cdot k'}$，所以第二项前面是减号。

现在把纸转个方向看。

![三幅并排的图，时间都从左往右走，直线是电子的线，波浪线是光子。左幅：电子从左下进来，碰上从左上进来的光子，走一小段，放出一个光子往右上，自己往右下出去。中幅：电子从左上进来，在上面的点放出一个光子往右上，线往下走到下面的点，再放出一个光子往右下，线的箭头指回左下，标着正电子。右幅：两个光子从左边进来，电子的线从右下标着正电子的一头指进来，往上走，再从右上出去，标着电子](turns.svg)

三幅是同一张图，摆法不同。中间一幅里，电子的线从左边进来，又回到左边去。箭头跟着粒子数走，逆着飞行方向的一头，就是进来的正电子（positron）。

所以左幅说的是散射，中幅说的是一对变成两个光子，右幅说的是两个光子变成一对。图没有变，式子会不会也不用重写？

::anchor{id="thm-crossing"}
**定理（转身）**　:term[量子电动力学]{id="physics.quantum-field-theory.quantum-electrodynamics"}（quantum electrodynamics）的树图里，把一个进来的粒子换成出去的:term[反粒子]{id="physics.quantum-field-theory.antiparticle"}（antiparticle），或者反过来换，图不变，只在式子里把它的四维动量换成负的，$u$换成$v$，光子换$\varepsilon$和$\varepsilon^*$。得到的就是新过程的:term[不变振幅]{id="physics.quantum-field-theory.invariant-amplitude"}（invariant amplitude），至多差一个总的正负号。对自旋、偏振求和以后，$|\mathcal M|^2$的式子也照用，每换一个费米子，多乘一个$-1$。这叫作:term[交叉对称]{id="physics.quantum-field-theory.crossing"}（crossing symmetry）。

:::proof
**证明**：看线的一头。$\psi$取走一个动量是$p$的电子，留下$u(\vb p)e^{-ip\cdot x}$。它造出一个动量是$\tilde p$的正电子，[留下](lesson:physics.quantum-field-theory.dirac-field#def-dirac-continuum)$v(\tilde{\vb p})e^{+i\tilde p\cdot x}$。两者只差${p=-\tilde p}$和$u$换$v$。

点上的矩阵没有动。中间的线带多少动量，由每个点上的守恒定下来，用的正是$e$指数上的那个$p$。所以里面的式子一个字也不改。光子的$\varepsilon e^{-ik\cdot x}$和$\varepsilon^*e^{+ik\cdot x}$同样。

再看求和。[两种自旋加起来](lesson:physics.quantum-field-theory.dirac-field#thm-spin-sums)，$u\bar u$是${\gamma\cdot p+m}$。代${p=-\tilde p}$，成了${-(\gamma\cdot\tilde p-m)}$，正好是$v\bar v$的反号。光子的求和不变。
:::

读法：进来一个电子，和出去一个正电子，对图来说是同一件事。

为什么值得单独说：算一次，得到三个过程。[μ 子对](lesson:physics.quantum-field-theory.qed-processes#thm-muon-pair)的那张图也能转，转过来就是电子撞 μ 子。

边界情况：照用的是式子，不是数。散射里${p\cdot k>0}$，转成湮灭以后，这个位置上是负的。式子一样，代进去的数不一样，所以两边的机会并不相等。

### 漏画一张会怎样

两张图只差一个先后。嫌麻烦，只画先吞后吐的那一张，行不行？

有一个查法。$\varepsilon$加上一份$k$，就是一次规范变换（gauge transformation）。电场和磁场都没有动，答案当然不许动。振幅对$\varepsilon$是一次的，所以把$\varepsilon$整个换成$k$，振幅该是 0。

拿进来的光子试，$a$换成$\gamma\cdot k$。

第一项里，写${\gamma\cdot k=\bigl(\gamma\cdot(p+k)-m\bigr)-(\gamma\cdot p-m)}$。后一个括号碰到$u(\vb p)$得 0，这是:term[狄拉克方程]{id="physics.quantum-field-theory.dirac-equation"}（Dirac equation）。前一个和分子相乘，是${(p+k)^2-m^2}$，和分母约掉。这一项只剩${\bar u(\vb p')\,a'\,u(\vb p)}$。

第二项从左边做，${p-k'=p'-k}$，同样约掉，剩下的是${-\bar u(\vb p')\,a'\,u(\vb p)}$。两项加起来，正好是 0。

一张图自己不行，两张一起才行。漏画一张，这一条就破了，换个惯性系答案也会变。

这一条还顺手省下一件麻烦事。不管偏振时，要对它求和。

光子只有两种偏振，都垂直于$\vb k$。换一个惯性系，「垂直」就变了样，写起来很难看。有了上面这一条，可以换一种写法。

::anchor{id="thm-polarization-sum"}
**定理（偏振求和）**　振幅写成${\mathcal M=\varepsilon_\mu^*\mathcal M^\mu}$，$k$是这个光子的四维动量，${k^2=0}$。如果${k_\mu\mathcal M^\mu=0}$，那么对两种横的偏振求和，${\sum|\mathcal M|^2=-g_{\mu\nu}\mathcal M^\mu\mathcal M^{\nu*}}$。

:::proof
**证明**：让$z$轴顺着$\vb k$，${k=\omega(1,0,0,1)}$。条件说${\mathcal M^0=\mathcal M^3}$。右边是

$$
-|\mathcal M^0|^2+|\mathcal M^1|^2+|\mathcal M^2|^2+|\mathcal M^3|^2=|\mathcal M^1|^2+|\mathcal M^2|^2 ,
$$

就是两种横的偏振。
:::

读法：时间的一份和纵的一份正好抵消，所以可以放心地四个分量一起加。

边界情况：条件就是刚才查过的那一条，查的时候没有用到$\varepsilon'$是横的。所以两个光子可以先后都这样换。下面算能量高的光子时，用的就是它。

### 慢光撞上慢电子

回到散射。让电子静止，光子的能量$\omega$比$m$小得多。$\varepsilon$只取空间分量，${a=-\boldsymbol\varepsilon\cdot\boldsymbol\gamma}$，于是${p\cdot\varepsilon=0}$。

看分子里的${(\gamma\cdot p+m)\,a\,u(\vb p)}$。两个:term[伽马矩阵]{id="physics.quantum-field-theory.gamma-matrices"}（gamma matrices）对调次序，${\gamma\cdot p\;a=2p\cdot\varepsilon-a\;\gamma\cdot p}$，所以它等于${-a(\gamma\cdot p-m)u(\vb p)=0}$。大的一份没有了，分子里只剩光子的动量：

$$
\mathcal M=-e^2\,\bar u(\vb p')\Bigl[a'\frac{\gamma\cdot k}{2m\omega}a+a\frac{\gamma\cdot k'}{2m\omega'}a'\Bigr]u(\vb p) .
$$

上下各有一个$\omega$。约掉以后，光是红是蓝，式子就不知道了。

::anchor{id="thm-thomson"}
**定理（慢光散射）**　质量$m$、电荷$\pm e$、自旋$\frac12$的自由粒子，速率远小于光速，光子的能量${\omega\ll m}$，只算树图。那么${\dv\sigma\Omega=\frac{\alpha^2}{m^2}\,|\boldsymbol\varepsilon'^*\cdot\boldsymbol\varepsilon|^2}$。偏振不挑时，${\dv\sigma\Omega=\frac{\alpha^2}{2m^2}(1+\cos^2\theta)}$，总截面${\sigma_{\mathrm T}=\frac{8\pi}3\frac{\alpha^2}{m^2}}$，补回单位是${\frac{8\pi}3\alpha^2\bigl(\frac\hbar{mc}\bigr)^2}$。它叫作:term[汤姆孙截面]{id="physics.quantum-field-theory.thomson-cross-section"}（Thomson cross section），电子的是$0.665$靶。

:::proof
**证明**：略去$\frac\omega m$大小的修正，电子前后都当作静止，${\omega'=\omega}$。${\frac{\gamma\cdot k}\omega=\gamma^0-\vb n\cdot\boldsymbol\gamma}$，$\vb n$是光子的方向。

静止时${\gamma^0u=u}$，${\bar u\gamma^0=\bar u}$。三个空间的$\gamma$夹在当中是 0，因为把一个$\gamma^0$从左搬到右，要变三次号。所以$\vb n\cdot\boldsymbol\gamma$的一项没有贡献。

$\gamma^0$的一项，${a'\gamma^0a=-a'a\gamma^0}$。两张图合起来，方括号是${-\frac1{2m}(a'a+aa')}$。而

$$
a'a+aa'=2\,\varepsilon'^*\cdot\varepsilon=-2\,\boldsymbol\varepsilon'^*\cdot\boldsymbol\varepsilon ,
$$

是一个数。再用${\bar uu=2m\,\xi'^\dagger\xi}$，得${\mathcal M=-2e^2\,(\boldsymbol\varepsilon'^*\cdot\boldsymbol\varepsilon)\,\xi'^\dagger\xi}$。自旋没有被碰到，对末态求和是 1。

[截面的式子](lesson:physics.quantum-field-theory.qed-processes#thm-two-body-cross-section)里，${s\approx m^2}$，${p_f\approx p_i}$，${\dv\sigma\Omega=\frac{4e^4}{64\pi^2m^2}|\boldsymbol\varepsilon'^*\cdot\boldsymbol\varepsilon|^2}$，就是定理的第一条。

偏振：进来的光垂直于散射平面振动，因子是 1。在平面里振动，因子是$\cos^2\theta$。各半，得${\frac12(1+\cos^2\theta)}$。对方向积分，${\int(1+\cos^2\theta)\,\dd\Omega=\frac{16\pi}3}$。
:::

读法：每个电子好像一个小靶子，只有约$10^{-24}$平方厘米大，红光蓝光看它一样大。

这和经典的算法一字不差，见[拉莫尔公式](lesson:physics.electromagnetism.larmor-formula)第 5 题。补回单位，$\alpha\frac\hbar{mc}$里的$\hbar$约掉了，剩下的就是经典电子半径。光慢的时候，一个个光子去撞，和电子跟着电场晃，说的是一回事。

开头的问题，答案出来了一半。转送光的是日冕里的自由电子。红光蓝光它一样送，所以送出来的还是太阳光的样子。

边界情况有两个：

- 质量在分母里，还是平方。质子的$\sigma_{\mathrm T}$只有电子的$\frac1{1836^2}$，约三百万分之一。所以日冕里的质子差不多不管这件事。
- 电子要自由。空气里的电子绑在分子上，蓝光就散得比红光多得多，天空因此是蓝的，见[电偶极辐射](lesson:physics.electromagnetism.dipole-radiation)。

暗线怎么不见的，还没有回答。留到例 1。

### 光子有了力气

光子的能量和$m$差不多时，电子会被撞走，光子丢掉一部分能量，丢多少由[康普顿公式](lesson:physics.quantum-mechanics.compton-scattering#thm-compton-shift)定。机会也变了。

::anchor{id="thm-klein-nishina"}
**定理（克莱因-仁科公式，Klein–Nishina formula）**　能量是$\omega$的光子撞上静止的自由电子，自旋、偏振都不挑，只算树图。弹到$\theta$方向的光子能量是$\omega'$，${\frac1{\omega'}-\frac1\omega=\frac{1-\cos\theta}m}$。那么${\dv\sigma\Omega=\frac{\alpha^2}{2m^2}\bigl(\frac{\omega'}\omega\bigr)^2\bigl(\frac{\omega'}\omega+\frac\omega{\omega'}-\sin^2\theta\bigr)}$。

这里不推。办法全有了：两张图的和平方，用$-g_{\mu\nu}$对偏振求和，用迹对自旋求和。迹里最多有八个$\gamma$，要写满两页，没有新的想法。

读法：括号外的$\bigl(\frac{\omega'}\omega\bigr)^2$专罚拐弯大的光子，丢的能量越多，机会越小。所以能量一高，光子多半只擦个边，继续往前。

后面那个圆括号，可以拆成${1+\cos^2\theta}$和${\frac{\omega'}\omega+\frac\omega{\omega'}-2}$。前一份是慢光的老样子。后一份从来不是负的，光子丢了能量才有。

边界情况：${\omega\ll m}$时${\omega'=\omega}$，后一份是 0，只剩${1+\cos^2\theta}$，回到:term[汤姆孙截面]{id="physics.quantum-field-theory.thomson-cross-section"}（Thomson cross section）。能量升到${\omega=m}$，总截面只剩$\sigma_{\mathrm T}$的$0.43$倍，再高还要少。

1928 年，克莱因（Oskar Klein）和仁科芳雄（Yoshio Nishina）拿刚出炉的:term[狄拉克方程]{id="physics.quantum-field-theory.dirac-equation"}算出了它。那时他们还把光当作经典的波。

### 转过来，一对变成光

现在把图转过去，算正电子碰上电子。两个都慢，都当作静止，总能量是$2m$。

两个光子总动量是 0，所以背靠背飞走，能量各是$m$，就是$0.511\,\mathrm{MeV}$。一个的方向是$\vb n$，另一个是$-\vb n$。

照:term[交叉对称]{id="physics.quantum-field-theory.crossing"}（crossing symmetry）去换。出去的电子换成进来的正电子，$\bar u(\vb p')$就换成$\bar v(\vb p_2)$。进来的光子换成出去的，$k$就换成$-k_1$。原来出去的光子不动，改叫$k_2$。

慢光那个式子里，${(\gamma\cdot p+m)a\,u=0}$这一步只用到静止的$p$，照样成立。于是

$$
\mathcal M=\mp\frac{e^2}{2m^2}\,\bar v(\vb p_2)\bigl[a_2\,\gamma\cdot k_1\,a_1+a_1\,\gamma\cdot k_2\,a_2\bigr]u(\vb p_1) ,\qquad a_j=\gamma\cdot\varepsilon_j^* .
$$

前面的正负号不要紧。式子几乎一样，答案却正好反过来。

散射里留下来的$\gamma^0$那一项，这回是 0。它凑成一个数乘$\bar vu$，静止时${\bar vu=0}$。活下来的是另一项，$\vb n\cdot\boldsymbol\gamma$的那一项。

::anchor{id="thm-slow-annihilation"}
**定理（慢速湮灭）**　自由的电子和正电子，相对速率${v\ll1}$，但${v\gg\alpha}$，两者的吸引可以略去，变成两个光子，只算树图。$\vb n$是一个光子的方向，$\xi$、$\eta$记电子、正电子的自旋，长度是 1。振幅的大小是${2e^2\,|\vb n\cdot(\boldsymbol\varepsilon_1^*\times\boldsymbol\varepsilon_2^*)|\,|\eta^\dagger\xi|}$。于是$\sigma v$是常数：自旋处在单态（singlet state）时是$\frac{4\pi\alpha^2}{m^2}$，处在三重态（triplet state）时是 0，不挑自旋时平均是$\frac{\pi\alpha^2}{m^2}$，补回单位是${\pi\alpha^2\bigl(\frac\hbar{mc}\bigr)^2c}$。

:::proof
**证明**：分三步走。先把一串矩阵收成一个，再夹上两个自旋，最后数偏振和方向。

第一步，矩阵。记${N=\vb n\cdot\boldsymbol\gamma}$。${\gamma\cdot k_1=m(\gamma^0-N)}$，${\gamma\cdot k_2=m(\gamma^0+N)}$。$\gamma^0$的一项已经说过是 0。

两个偏振都垂直于$\vb n$，所以$N$和两个$a$都反对易。剩下的是

$$
m\,(-a_2Na_1+a_1Na_2)=m\,N(a_2a_1-a_1a_2) .
$$

把${a_j=-\boldsymbol\varepsilon_j^*\cdot\boldsymbol\gamma}$写成泡利矩阵，${a_2a_1-a_1a_2=2i\,\boldsymbol\sigma\cdot(\boldsymbol\varepsilon_1^*\times\boldsymbol\varepsilon_2^*)}$，左手、右手两块一样。叉积顺着$\vb n$，记${\kappa=\vb n\cdot(\boldsymbol\varepsilon_1^*\times\boldsymbol\varepsilon_2^*)}$，它就是$2i\kappa\,\boldsymbol\sigma\cdot\vb n$。

第二步，自旋。$N$里也有一个$\boldsymbol\sigma\cdot\vb n$，两个相乘是 1。静止时${u=\sqrt m\,(\xi,\xi)}$，${v=\sqrt m\,(\eta,-\eta)}$，直接乘，

$$
\bar v\begin{pmatrix}0&1\\-1&0\end{pmatrix}u=-2m\,\eta^\dagger\xi .
$$

三个因子乘起来，大小是${\frac{e^2}{2m^2}\cdot m\cdot2|\kappa|\cdot2m|\eta^\dagger\xi|}$，就是定理里的振幅。

剩下数$\eta^\dagger\xi$。[$\eta$的编号](lesson:physics.quantum-field-theory.dirac-field#thm-dirac-quanta)是反着的：正电子朝上，$\eta$写成朝下的那一个。

所以电子朝上、正电子朝下，$\eta^\dagger\xi$是$-1$。电子朝下、正电子朝上，是$+1$。两个朝同一边，是 0。

单态是前两种相减，除以$\sqrt2$，得$-\sqrt2$。相加的一种得 0。所以三重态的三种都是 0。

第三步，偏振。单态的${|\mathcal M|^2=8e^4\kappa^2}$。每个光子要么朝$x$振动，要么朝$y$，一共四种搭配。

两个朝同一边，叉积是 0。一个朝$x$、一个朝$y$，${\kappa^2=1}$，这样的有两种。加起来是$16e^4$。

截面：${s=4m^2}$，${p_f=m}$，${p_i=\frac{mv}2}$。对全部方向积分，两个光子一样，再除以 2：

$$
\sigma=\frac12\cdot4\pi\cdot\frac1{64\pi^2\cdot4m^2}\cdot\frac2v\cdot16e^4=\frac{4\pi\alpha^2}{m^2v} .
$$

四种自旋状态里只有一种管用，平均就是四分之一。
:::

读法：自旋一正一反还不够，要正好拼成单态，才放得出两个光子。

这还了一笔账。[量子电动力学的树图](lesson:physics.quantum-field-theory.qed-processes)的误区里说过，飞得快的一对变成一个光子，自旋要朝同一边。慢的一对要变成一个，也得是三重态。

变成两个，规矩整个倒了过来，只许单态。三重态不行，[电荷共轭](lesson:physics.quantum-field-theory.dirac-field#def-charge-conjugation)（charge conjugation）早已说过，这里是直接算出来的。

再看偏振。散射里是$\boldsymbol\varepsilon'^*\cdot\boldsymbol\varepsilon$，平行最好。湮灭里是叉积，两个光子的线偏振要互相垂直，平行的一次也没有。同一张图，转个身，点乘成了叉乘。

边界情况：截面正比于$\frac1v$，越慢越大。可是每秒的机会是$n\sigma v$，$n$是电子的密度，它有限。[狄拉克方程第 4 题](lesson:physics.quantum-field-theory.dirac-equation)当已知的湮灭快慢，就是这一条，当时已经对自旋取过平均。

还有一头也有限制。两个电荷相吸，慢到${v\lesssim\alpha}$时，它们会先被拉到一起，不能再当作自由的。那就索性看绑在一起的。

### 绑在一起的一对，活多久

电子和正电子绕着转，成了一个小原子，叫[电子偶素](lesson:physics.quantum-mechanics.adding-angular-momenta)（positronium）。它哪里也不去，随时可能湮灭。寿命怎么算？

自由的一对要先碰面。绑着的，天天见面，只是见得勤不勤的问题。

::anchor{id="thm-bound-annihilation"}
**定理（绑着的一对）**　电子和正电子绑在一起，轨道角动量是 0，相对运动的波函数$\psi$归一，自旋是单态。设原子比$\frac1m$大得多，里面的速率远小于光速。那么最低一次，它变成两个光子的衰变率是${\Gamma=\frac{4\pi\alpha^2}{m^2}|\psi(0)|^2}$。

:::proof
**证明**：先看自由的一对，关在体积$V$里，相对运动的波函数是平面波，处处有${|\psi|^2=\frac1V}$。每秒湮灭的机会是$\frac{\sigma v}V$，也就是$(\sigma v)|\psi(0)|^2$。

绑着时，$\psi$是许多平面波的叠加，动量都远小于$m$。上面算过，慢的时候振幅和动量无关，每个平面波乘同一个数。加起来，正比于各个平面波在原点的和，就是$\psi(0)$。

所以把$\frac1V$换成$|\psi(0)|^2$，别的照旧。
:::

读法：湮灭是贴身的事。中间那条线的${q^2-m^2=-2m^2}$，它只伸得出去约$\frac1m$，原子却大得多。所以只问两个粒子叠在一处的机会。

[数颜色那一节](lesson:physics.quantum-field-theory.qed-processes)第 7 题说，介子变回正负电子的宽度正比于$|\psi(0)|^2$。道理就是这一条，换了末态，前面的数也跟着换。

边界情况：三重态的这个式子是 0。不过它能先并成一个光子，再变回来。一来一回不算湮灭，却把三重态的能级抬高一点。[两个自旋相加](lesson:physics.quantum-mechanics.adding-angular-momenta)的例 1 说「还有一份和湮灭有关」，指的就是它，大小这里不算。

### 再转一次，光变成一对

右边那幅图，两个光子进来，一对出去。倒过来走得通吗？

::anchor{id="thm-two-photon-threshold"}
**定理（两个光子的门槛）**　真空里的两个光子，能量是$E_1$、$E_2$，方向的夹角是$\theta$。变成一个电子加一个正电子，能量、动量守恒许可的条件是${E_1E_2(1-\cos\theta)\ge2m^2}$，$m$是电子的质量。迎头撞时就是${E_1E_2\ge m^2}$，补回单位是${E_1E_2\ge(mc^2)^2}$。

:::proof
**证明**：总的四维动量的平方是${s=(k_1+k_2)^2=2k_1\cdot k_2=2E_1E_2(1-\cos\theta)}$。一对粒子的$\sqrt s$[至少是$2m$](lesson:physics.special-relativity.relativistic-collisions#thm-invariant-mass-bound)，所以${s\ge4m^2}$。

反过来，设${s\ge4m^2}$。在总动量是 0 的参考系里，让两个粒子背靠背飞，各带一半能量，就守恒了。
:::

读法：看的是乘积，不是加起来。一个很弱的光子，只要对面来的够强，也能凑成。

边界情况：同向飞的，${\theta=0}$，能量再高也不行。换一个追着它们跑的参考系，两个都可以变得要多弱有多弱。

够了门槛，机会有多大？还是那张图，还是$\frac{\alpha^2}{m^2}$的大小。刚过门槛时有多大，留给第 5 题。迎头撞时，最大的地方约是$\sigma_{\mathrm T}$的四分之一，能量再高又小下去（只叙述）。

光从四面八方来，要取平均。同向飞的追不上，迎头来的碰得最勤，所以每个方向按$1-\cos\theta$的份量去算。单取能量最合适的光，平均下来约是$\sigma_{\mathrm T}$的五分之一，也就是$1.4\times10^{-25}$平方厘米。

一个光子单独行吗？不行。它的四维动量平方是 0，凑不出$4m^2$。要有别人来接动量，常见的是旁边的原子核。

::anchor{id="def-pair-production"}
光子或者别的能量，变成一个粒子和它的:term[反粒子]{id="physics.quantum-field-theory.antiparticle"}，叫作:term[对产生]{id="physics.quantum-field-theory.pair-production"}（pair production），也叫造对。

读法：付得出两份静能（rest energy），守恒的账也平，光就能变成物质。

为什么单独起名：粒子的个数变了。只认一个粒子的方程，写不出这件事。

边界情况：原子核旁边的造对，门槛略高于${2m=1.022\,\mathrm{MeV}}$，高出的是核带走的一点点。两个光子的造对，门槛由上面的定理管。

原子核怎样接？它的电场也是一条光子线，接在图上，代替第二个光子。这条线的一头是核的电荷$Ze$，振幅多乘$Z$，所以机会正比于$Z^2$。这里只叙述，核的电场很强时还要改动一点。

## 几何图像

:::anim{component="function-plot"}
range: { x: [0, 180], y: [0, 1.05] }
functions:
  - expr: "0.5*(1/(1+k*(1-cos(x*pi/180))))^2*(1/(1+k*(1-cos(x*pi/180)))+1+k*(1-cos(x*pi/180))-sin(x*pi/180)^2)"
    label: |
      每单位立体角里的多少
sliders:
  - name: k
    min: 0
    max: 5
    step: 0.1
    default: 0
    label: |
      光子的能量，以$m$为单位
:::

横轴（图上写作 x）是光子拐过的角度，单位是度。纵轴（图上写作 y）是微分截面，以$\frac{\alpha^2}{m^2}$为单位。

滑块在最左边，是慢光，前后一样多，侧面少一半。往右拉，正前方的 1 不动，后面塌下去。能量越高，光子越不肯回头。

## 例题

### 例 1　日冕里的暗线

太阳光里最粗的几条暗线，有一条是钙的，波长$393.4\,\mathrm{nm}$，旁边隔$3.5\,\mathrm{nm}$还有一条。日冕里的电子把这样的光转了个弯送给我们。电子要是在乱跑，暗线会被抹开多宽？太阳表面约六千开（K），就按六千开算一次，再按一百万开算一次。

**为什么想到这么做**：静止的电子不改波长。跑着的呢？迎着光跑，它看见的光就偏蓝，转手送出来还是偏蓝。每个电子跑得不一样，同一条线就被送到许多个颜色上去。

**推导**：先看一个电子，速度是$\vb v$。光进来的方向是$\vb n$，出去的是$\vb n'$。

守恒说${p\cdot k=p\cdot k'+k\cdot k'}$。最后一项和前面的相比，只有$\frac\omega m$的大小，这里不到十万分之一，略去。于是${\omega(1-\vb v\cdot\vb n)=\omega'(1-\vb v\cdot\vb n')}$，速率不大时，

$$
\frac{\omega'-\omega}\omega\approx\vb v\cdot(\vb n'-\vb n) .
$$

从地球看太阳的边上，光差不多拐了直角，${|\vb n'-\vb n|=\sqrt2}$。真的日冕里，光从太阳的各处来，拐多少的都有。这里取直角作代表，只求大小。

再看一大群。温度$T$时，速度沿任何一个方向的分量，平方的平均是$\frac{k_{\mathrm B}T}m$，见[能量均分定理](lesson:physics.thermal-physics.equipartition)。补回$c$，波长抹开的大小（标准差）是

$$
\Delta\lambda=\sqrt2\,\lambda\sqrt{\frac{k_{\mathrm B}T}{mc^2}} .
$$

六千开时，根号是$1.0\times10^{-3}$，${\Delta\lambda=0.56\,\mathrm{nm}}$。一百万开时，根号是$1.3\times10^{-2}$，${\Delta\lambda=7.2\,\mathrm{nm}}$。

**白话**：六千开的电子已经抹得掉细线，可是两条粗的还分得开。一百万开时，抹开的宽度是两条线间隔的两倍，它们化成了一个浅浅的坑。光谱整体的颜色只被挪动百分之几，所以看上去仍是太阳的颜色。

1931 年，格罗特里安（Walter Grotrian）发表了日食时拍的光谱。他在那里看见的正是一个抹开约十纳米的浅坑，由此推出电子每秒跑约$7500$公里。

这么快，要一百多万开。太阳表面只有六千开，外面怎么会更热？他没有往高温上说。

又过了十来年，人们从日冕的几条亮线里，认出了缺掉十来个电子的铁离子。头一条还是格罗特里安自己在 1939 年认的。这才信了那里真有这么热。它为什么这么热，至今没有完全说清。

### 例 2　电子偶素的八十亿分之一秒

算出处在最低一级的单态电子偶素能活多久，和量到的比。

**为什么想到这么做**：绑着的一对，只要知道两个粒子叠在一处的机会。这和氢原子里电子落在质子上的机会一样算，只是要换质量。

**推导**：氢原子的基态，${|\psi(0)|^2=\frac1{\pi r_0^3}}$，$r_0$是原子的大小，${r_0=\frac1{\alpha m}}$。电子偶素里两个一样重，[折合质量](lesson:physics.newtonian-mechanics.two-body-problem)（reduced mass）是$\frac m2$，$r_0$就换成$\frac2{\alpha m}$，大了一倍。所以

$$
|\psi(0)|^2=\frac{\alpha^3m^3}{8\pi},\qquad \Gamma=\frac{4\pi\alpha^2}{m^2}\cdot\frac{\alpha^3m^3}{8\pi}=\frac12\alpha^5m .
$$

补回单位，寿命是

$$
\tau=\frac{2\hbar}{\alpha^5mc^2}=2\times137.04^5\times1.288\times10^{-21}\,\mathrm s=1.245\times10^{-10}\,\mathrm s .
$$

量到的是多少？1994 年，密歇根的两个人报出每微秒衰变$7990.9\pm1.7$次，就是$0.1251\,\mathrm{ns}$。只差千分之五。

这千分之五也有来历。再往上算一次，图里添上一个圈，衰变率要乘${1-\bigl(5-\frac{\pi^2}4\bigr)\frac\alpha\pi}$（只叙述），少掉约千分之六。更高的几次再补回来一点，今天算到每微秒$7989.6$次，和量到的合。

**白话**：五次方里，两次是两个光子要的，三次是两个粒子碰面要的。八十亿分之一秒听上去极短，可是在这段时间里，它们已经互相绕了约四十万圈。

一张树图，一个氢原子的波函数，没有一个能调的数，就准到千分之五。

## 常见误区

- 「先吞后吐占几成，先吐后吞占几成，可以分开算。」分不开。偏振加上一份$k$，电场、磁场没有动，两张图各自的份额却变了。有意思的是加起来的和，第 6 题问正能、负能各出几成，也得先把偏振的写法说定。
- 「正电子越慢，截面越大，趋于无穷大，所以一停下来就没了。」每秒的机会是$n\sigma v$，这个数是有限的。慢的截面大，碰面却少，两样抵消，所以还要等上一阵。
- 「两个光子的能量加起来够$1.022\,\mathrm{MeV}$，就能变成一对。」还要看方向。两个$0.6\,\mathrm{MeV}$的光子成$60^\circ$角飞来，加起来够。可是${E_1E_2(1-\cos\theta)}$只有$0.18\,\mathrm{MeV^2}$，门槛要$0.52\,\mathrm{MeV^2}$。
- 「汤姆孙散射是经典的，康普顿散射是量子的，是两种不同的过程。」是同一个振幅。${\omega\ll m}$时光子丢的能量太少，看不出来，才像是经典的。
