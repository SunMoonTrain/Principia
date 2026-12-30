---
id: physics.continuum-mechanics.stress-tensor
title: |
  应力张量
goal: |
  会用一张对称的表记下物体里每一点受的力，求出最怕拉、最怕错开的方向，并写出连续介质的运动方程。
prerequisites: [physics.continuum-mechanics.material-derivative, math.linear-algebra.spectral-theorem, physics.newtonian-mechanics.angular-momentum-systems, physics.newtonian-mechanics.friction]
minutes: 130
summary: |
  三个面上的力排成对称矩阵$\sigma$，任何切口上${\vb t=\sigma\vb n}$。
status: reviewed
---

## 这一节要回答的问题

把一滴熔化的玻璃滴进冷水，它凝成一条小蝌蚪，头圆尾细，叫鲁珀特之泪（Prince Rupert's drop）。拿锤子砸它的头，砸不碎。掐断细细的尾巴，整颗立刻炸成粉末。

没有人碰它的头。把头炸开的力，是谁给的？

## 讲解

### 一块豆腐，三种切法

看不见的力，先从看得见的东西想起。盘子里放一块豆腐，每边长 10 厘米。手掌平放在上面，往下压 40 牛。豆腐自己的重量先不算，四个侧面都空着。

豆腐里面也受着力。要说清这个力，得先想象一刀：切开的两半，隔着切口互相推多大的力？在豆腐正中间切三次，每次刀口朝向不同。

- **平着切**。上半块把 40 牛传给下半块。切口$0.01$平方米，每平方米 4000 牛，正对着切口压下去。
- **竖着切**。左右两半谁也不推谁，每平方米 0 牛。
- **斜着切**，刀口和水平面成$45^\circ$。上面那块照样把 40 牛竖直传下去。切口是平切的$\sqrt2$倍大，每平方米约 2800 牛。这个力和切口不垂直，分成两份，正对切口 2000，顺着切口也是 2000。

同一块豆腐，同一处，三刀切出三个答案。只有斜的那一刀，两半想沿着切口滑开。

所以只问「这一点受多大的力」，问得不够。还要说清切口朝哪边。

::anchor{id="def-traction"}
在:term[连续介质]{id="physics.continuum-mechanics.continuum"}（continuum）里，过一点取一个平的小切口，面积是$\Delta a$，单位法向量（normal vector）是$\vb n$。$\vb n$指着的那一侧的物质，隔着切口对另一侧的作用力是$\Delta\vb F$。${\Delta a\to0}$时$\frac{\Delta\vb F}{\Delta a}$的极限记作$\vb t(\vb n)$，叫作这一点、这个切口上的:term[应力矢量]{id="physics.continuum-mechanics.traction"}（traction），单位是帕斯卡。

读法：切一刀，看对面每平方米给我多大的力，往哪边。

为什么可以这样定义：分子之间推拉的力，只够得着紧挨着的邻居。两半之间的作用，都挤在切口上，所以和切口的面积成正比。重力（gravity）不一样，它隔着老远也拉得到里面的每一小块，要按体积另外算，叫作体积力（body force）。

两侧互相作用，由牛顿第三定律（Newton's third law），力大小相等、方向相反。换到另一侧看，法向量也反过来，所以${\vb t(-\vb n)=-\vb t(\vb n)}$。

$\vb n$是切口的方向，$\vb t$是力的方向。平切时两者在一条线上，斜切时就不在，要分开看。

::anchor{id="def-normal-shear"}
应力矢量沿法向的分量${\sigma_n=\vb n\cdot\vb t(\vb n)}$，叫作这个切口上的:term[正应力]{id="physics.continuum-mechanics.normal-stress"}（normal stress），拉为正，压为负。余下的部分${\vb t(\vb n)-\sigma_n\vb n}$沿着切口，它（常常只说它的大小$\tau$）叫作:term[切应力]{id="physics.continuum-mechanics.shear-stress"}（shear stress）。

读法：正应力想把两半拉开，或者压紧。切应力想让两半沿着切口错开。

豆腐平切时，正应力是$-4000$帕，切应力是零。斜切时，正应力是$-2000$帕，切应力的大小是$2000$帕。

为什么拉算正：以后要问东西会不会被拉断，拉是主角。流体里大家习惯把压强（pressure）记成正数，两种习惯差一个负号，碰头的时候要当心。

边界情况：切口正好取在物体的表面，$\vb n$朝外，$\vb t$就是外面给它的力。表面空着，又不计空气，那里的$\vb t$就是零。

切口大了，各处的$\vb t$可以不一样大。它们都朝同一个方向时，加起来的合力，相当于作用在切口平面的某一个点上。哪边压得狠，这个点就偏向哪边。

### 三刀管住所有的刀

过一点的切口有无数个朝向。难道每个朝向都要切一刀，另记一个力？1822 年 9 月 30 日，柯西（Augustin-Louis Cauchy）在巴黎的科学院宣布了他的答案：不用，三刀就够。

他的办法是看很小的一块。先用豆腐试一试，把整块按比例缩小。

| 边长 | 自己的重量 | 顶面受的力 | 两者之比 |
| --- | --- | --- | --- |
| 10 厘米 | 10 牛 | 40 牛 | 四分之一 |
| 1 厘米 | 0.01 牛 | 0.4 牛 | 四十分之一 |
| 1 毫米 | 0.00001 牛 | 0.004 牛 | 四百分之一 |

边长缩到十分之一，面积缩到百分之一，体积缩到千分之一。越小的东西，表面上的力越要紧，自己的重量越不要紧。小到极限，表面上的几个力必须自己先平衡。

所以在那一点取一个小四面体。三个面各垂直于一根坐标轴，第四个面朝着想要的方向$\vb n$。前三个面上的力知道了，第四个面上的力就跑不掉。

::anchor{id="thm-cauchy"}
**定理（柯西的四面体）**　设物质可以看成:term[连续介质]{id="physics.continuum-mechanics.continuum"}，在一点附近，密度、加速度、每立方米受的体积力都有界。又设:term[应力矢量]{id="physics.continuum-mechanics.traction"}随位置和切口的朝向连续变化，并且${\vb t(-\vb n)=-\vb t(\vb n)}$。则在这一点有一个三阶矩阵$\sigma$，使得对每个单位向量$\vb n$都有${\vb t(\vb n)=\sigma\vb n}$。$\sigma$的第$j$列就是$\vb t(\vb e_j)$，$\vb e_j$是第$j$根坐标轴的单位向量。

:::proof
**证明**：先设法向量${\vb n=(n_1,n_2,n_3)}$的三个分量都是正的。小四面体的斜面朝着$\vb n$，面积是$A$。另外三个面贴着坐标平面，编号${j=1,2,3}$。第$j$个面朝外的法向量是$-\vb e_j$，面积记作$A_j$。

三个面积都能由$A$算出。对常矢量场用[散度定理](lesson:math.vector-calculus.divergence-theorem#thm-divergence)（divergence theorem），散度是零，所以闭合曲面上各个面的「面积乘朝外的法向量」加起来是零：

$$
A\vb n-A_1\vb e_1-A_2\vb e_2-A_3\vb e_3=\vb0 .
$$

于是${A_j=An_j}$。

再用牛顿第二定律（Newton's second law）。斜面到对着它的顶点，距离记作$h$，体积就是$\frac13hA$。应力矢量是连续的，四面体又很小，每个面上都可以用这一点的值，误差随$h$一起趋于零。四个面上的力，加上体积力，等于质量乘加速度：

$$
A\,\vb t(\vb n)+\sum_{j=1}^3An_j\,\vb t(-\vb e_j)+A\cdot(\text{趋于零的量})=\frac13hA\,(\rho\vb a-\vb f) .
$$

$\vb a$是加速度的平均值，$\vb f$是每立方米受的体积力。两边除以$A$，再让${h\to0}$。右边有界的量乘上$h$，趋于零。用${\vb t(-\vb e_j)=-\vb t(\vb e_j)}$，得到

$$
\vb t(\vb n)=n_1\vb t(\vb e_1)+n_2\vb t(\vb e_2)+n_3\vb t(\vb e_3) .
$$

右边正是以三个$\vb t(\vb e_j)$为列的矩阵乘$\vb n$。

$\vb n$有负的分量时，把那根坐标轴掉个头，同样的四面体照样取得出。掉头以后$n_j$和$\vb t(\vb e_j)$一起变号，乘积不变，式子还是原来那个。$\vb n$有等于零的分量时，拿分量都不为零的方向去逼近它，两边都连续，等式就留了下来。
:::

读法：先切三刀，刀口各垂直于一根坐标轴，记下九个数。别的朝向不用再切，拿法向量乘一下就行。

::anchor{id="def-stress-tensor"}
这个矩阵$\sigma$叫作这一点的:term[应力张量]{id="physics.continuum-mechanics.stress-tensor"}（stress tensor）。它的元素$\sigma_{ij}$，是法向量沿第$j$根坐标轴的切口上，应力矢量的第$i$个分量。法向量是$\vb n$的切口上，应力矢量是${\vb t(\vb n)=\sigma\vb n}$，:term[正应力]{id="physics.continuum-mechanics.normal-stress"}是${\vb n\cdot\sigma\vb n}$。

读法：一张表，横竖各三格。竖着看一列，是一个面上受的力。对角线上的三格是正应力，别的六格是:term[切应力]{id="physics.continuum-mechanics.shear-stress"}的分量。

$z$轴朝上，那块豆腐里的应力张量是

$$
\sigma=\begin{pmatrix}0&0&0\\0&0&0\\0&0&-4000\end{pmatrix}\,\text{帕} .
$$

斜切的刀口取${\vb n=\frac1{\sqrt2}(1,0,1)}$，乘出来是$\frac1{\sqrt2}(0,0,-4000)$，约 2800 帕，竖直向下。和刚才直接数的一样。

为什么不叫矩阵，叫张量：坐标轴是人挑的，切口和力却是真的。换一组坐标轴，九个数都会变，「给一个切口，还你一个力」的规则不变。

坐标轴用[正交矩阵](lesson:math.linear-algebra.orthogonal-matrices#def-orthogonal-matrix)（orthogonal matrix）$Q$转过去，第$j$根新轴是${\vb e_j'=Q\vb e_j}$。新表的第$(i,j)$格，是法向量沿$\vb e_j'$的切口上，应力矢量在$\vb e_i'$方向的分量：

$$
\vb e_i'\cdot\sigma\vb e_j'=(Q\vb e_i)\cdot\sigma Q\vb e_j=\vb e_i\cdot(Q\T\sigma Q)\vb e_j .
$$

所以新的表是$Q\T\sigma Q$。

边界情况：两种材料粘在一起，在胶缝上，两边的$\sigma$可以不相等。隔着胶缝互相作用的$\vb t$仍然大小相等，方向相反。表里别的格子，允许在那里跳一下。

### 每一小块怎样动

知道了切口上的力，就能对任意一团物质写牛顿第二定律。固体也看成一小块一小块的，每一块有自己的密度$\rho$和速度$\vb v$。[物质导数](lesson:physics.continuum-mechanics.material-derivative#def-material-derivative)那一节的式子，只用到始终是同样那些小块，没有用到物质会不会流。固体照样能用。

::anchor{id="thm-equation-of-motion"}
**定理（连续介质的运动方程）**　在惯性系（inertial frame）里，设物质可以看成:term[连续介质]{id="physics.continuum-mechanics.continuum"}，质量守恒，体积力只有重力，$\vb g$是重力加速度。又设$\rho$、$\vb v$、$\sigma$都有连续的偏导数。则处处有${\rho\frac{\mathrm D\vb v}{\mathrm Dt}=\divg\sigma+\rho\vb g}$，其中$\divg\sigma$是矢量，第$i$个分量是${\sum_j\pdv{\sigma_{ij}}{x_j}}$。固体、流体都成立。

:::proof
**证明**：认定一团物质，它占的区域是$V(t)$，跟着物质一起动。它的总动量（momentum）是$\rho\vb v$的积分。对三个分量各用一次[按每千克算的输运定理](lesson:physics.continuum-mechanics.material-derivative#thm-transport-per-mass)，总动量的变化率是

$$
\dv{}t\iiint_{V(t)}\rho\vb v\,\dd V=\iiint_{V(t)}\rho\frac{\mathrm D\vb v}{\mathrm Dt}\,\dd V .
$$

它等于这一团受的外力。外力有两份，表面上的$\sigma\vb n$，和里面的重力：

$$
\iiint_{V(t)}\rho\frac{\mathrm D\vb v}{\mathrm Dt}\,\dd V=\oint_{\partial V(t)}\sigma\vb n\,\dd a+\iiint_{V(t)}\rho\vb g\,\dd V .
$$

表面这一份，第$i$个分量是矢量场$(\sigma_{i1},\sigma_{i2},\sigma_{i3})$穿出表面的通量。用散度定理，它等于$\sum_j\pdv{\sigma_{ij}}{x_j}$在里面的积分。三个分量合起来，

$$
\iiint_{V(t)}\Bigl(\rho\frac{\mathrm D\vb v}{\mathrm Dt}-\divg\sigma-\rho\vb g\Bigr)\dd V=\vb0 .
$$

这对每一团物质都成立。括号里要是在某一点有一个分量不为零，它是连续的，在那点附近一小团里就保持同一个符号，积分不会是零。所以括号里处处是零。
:::

读法：每立方米的质量乘加速度，等于每立方米受的力。应力的那一份，看它从一处到另一处变了多少。

推动一小块的，不是应力大，是相对两面的应力不一样大。两边一样大地压，压得再紧，它也不会动起来。

拿豆腐的自重验一验。手拿开，让它自己站着，高 10 厘米。它不动，加速度是零，九格里只有$\sigma_{zz}$不为零。方程剩下${\dv{\sigma_{zz}}z-\rho g=0}$，顶面空着，那里${\sigma_{zz}=0}$。

密度取每立方米 1000 公斤，积下来，底面是$-980$帕。正是上面一整柱豆腐的重量，分在每平方米上。

体积力不止重力时，把$\rho\vb g$换成每立方米受的全部体积力$\vb f$。下面讲对称的那条定理也可以这样换，只要这些力不直接拧小块。

边界情况：$\sigma$或$\vb v$在某个面上跳一下，那里就没有偏导数，方程不能用。积分的式子照样能用，后面讲[激波](lesson:physics.continuum-mechanics.gas-shocks)（shock wave）就靠它。

### 切应力总是成对

表里有九个数，要不要量九次？

两只手掌夹住豆腐，上面的往右搓，下面的往左搓。上下两面都有了:term[切应力]{id="physics.continuum-mechanics.shear-stress"}。要是只有这两个力，中间的每一小块都会打转。豆腐没有打转，说明竖着的面上也有切应力，把它拧了回来。

拧回来的那一份要多大？取边长$s$的一个小方块，上下两面的切应力是$\tau$，每面的力是$\tau s^2$。两个力正好隔着一个边长，合起来的力矩（torque）是$\tau s^3$。左右两面的切应力是$\tau'$，反着拧，力矩是$\tau's^3$。

两份要是差一点，剩下的力矩跟着$s^3$走。小方块转起来的难易，看质量乘到中心距离的平方，跟着$s^5$走。方块缩到十分之一，每秒多出来的转速就是原来的一百倍。没有哪块豆腐里面这样疯转，所以两份一样大。

[谱定理](lesson:math.linear-algebra.spectral-theorem)第 7 题把${S\vb n}$当已知，也这样算过。那个$S$就是这里的$\sigma$，在小方块里当作处处一样。下面的证明不必这样假定。

::anchor{id="thm-symmetric"}
**定理（:term[应力张量]{id="physics.continuum-mechanics.stress-tensor"}对称）**　条件同[连续介质的运动方程](lesson:physics.continuum-mechanics.stress-tensor#thm-equation-of-motion)。另设一团物质受到的外力矩，只来自表面上的:term[应力矢量]{id="physics.continuum-mechanics.traction"}和里面的重力。体积上、表面上都没有另外直接拧它的力偶（couple），内力也不改变总角动量（angular momentum）。则处处${\sigma_{ij}=\sigma_{ji}}$，即${\sigma\T=\sigma}$。

:::proof
**证明**：仍取跟着物质走的一团$V(t)$，对固定的原点算角动量，先看$z$分量。[质点系的角动量定理](lesson:physics.newtonian-mechanics.angular-momentum-systems#thm-system-angular-momentum)说，它的变化率等于外力矩。

左边用按每千克算的输运定理，$g$取${xv_y-yv_x}$。跟着小块走，${\frac{\mathrm D}{\mathrm Dt}(xv_y-yv_x)=xa_y-ya_x}$，因为多出来的${v_xv_y-v_yv_x}$是零。$\vb a$是小块的加速度。于是

$$
\iiint_V\rho(xa_y-ya_x)\,\dd V=\oint_{\partial V}(xt_y-yt_x)\,\dd a+\iiint_V\rho(xg_y-yg_x)\,\dd V .
$$

把表面上的一份换成体积分。${xt_y-yt_x}$是矢量场${x\sigma_{yj}-y\sigma_{xj}}$（${j=x,y,z}$）的法向分量。它的散度里，$x$和$y$自己也要求导，多出两项：

$$
\sum_j\pdv{}{x_j}(x\sigma_{yj}-y\sigma_{xj})=\sigma_{yx}-\sigma_{xy}+x(\divg\sigma)_y-y(\divg\sigma)_x .
$$

代回去。由运动方程，${\rho\vb a-\rho\vb g=\divg\sigma}$，带$x$、$y$的各项全部消去，只剩

$$
\iiint_V(\sigma_{yx}-\sigma_{xy})\,\dd V=0 .
$$

这对每一团都成立，被积函数又连续，所以处处${\sigma_{yx}=\sigma_{xy}}$。另外两根轴同样算。
:::

读法：横着的面往右搓，竖着的面就往上搓，一样大。切应力从来不单独来。

所以每一点只有六个数：三个:term[正应力]{id="physics.continuum-mechanics.normal-stress"}，三个切应力。

边界情况：条件里的「没有另外的力偶」不是白写的。磁铁放在斜着的磁场里，每一小块都被磁场直接拧着。这时角动量的账上多出一项，$\sigma$就不对称了。普通的豆腐、钢、水、空气，在没有这种拧的时候，都放心地当成对称。

### 例 1　煮裂的香肠

香肠煮过了头，肠衣一涨就裂。裂口几乎总是顺着长，很少横着一圈断开。为什么？

设香肠是两头封住的圆筒，半径${r=1}$厘米，皮厚${w=0.05}$毫米。里面的压强比外面高${p=5.0\times10^4}$帕，约半个大气压。皮上绕着一圈的拉力、顺着长的拉力，每平方米各多大？

**为什么想到这么做**：皮很薄，厚度里各处的应力可以当作一样大。哪个方向的应力要紧，就垂直于那个方向切一刀，再看半边怎样平衡。香肠很轻，重力不计。

**推导**：先顺着长剖开，取长$L$的一段，看上半边。里面的压强把它往上推，合力是$p$乘剖面的面积$2rL$。拉住它的只有两条切边，每条的面积是$wL$：

$$
p\cdot2rL=2\,\sigma_{\text{绕}}\,wL,\qquad\sigma_{\text{绕}}=\frac{pr}w=\frac{5.0\times10^4\times0.01}{5\times10^{-5}}\,\text{帕}=10\,\text{兆帕} .
$$

再横着切断，看左半截。压强推的是一个圆，面积$\pi r^2$。拉住它的是一整圈切边，面积$2\pi rw$：

$$
p\,\pi r^2=\sigma_{\text{顺}}\,2\pi rw,\qquad\sigma_{\text{顺}}=\frac{pr}{2w}=5\,\text{兆帕} .
$$

剖开的切边上，会不会还有顺着长的:term[切应力]{id="physics.continuum-mechanics.shear-stress"}？要是有，它得指向某一头。可是把左右两头对调，香肠还是那根香肠，箭头却反了过来，所以它只能是零。切应力成对，横着切断的切边上，绕着圈的那一份也就是零。

皮的里外两面，只有压强正对着推，大小不过是那两个拉力的百分之几，可以不计。

绕一圈的拉力是顺着长的两倍。肠衣先被绕圈的方向撑破，裂口垂直于这个方向，正好顺着长。

误差有多大：把应力当作在厚度里处处一样，差的比例和$\frac wr$同量级，这里是千分之五。真的肠衣，顺着长和绕着圈的结实程度也不一样，模型没有管。水管冻裂、鼓起的旧煤气罐裂开，口子也多半顺着长，道理相同。

### 最怕拉和最怕错开的方向

压着的豆腐平着切、竖着切，香肠皮顺着切、横着切，都没有:term[切应力]{id="physics.continuum-mechanics.shear-stress"}。斜着切就有。换一种受力，还找得到没有切应力的切法吗？

::anchor{id="thm-principal-stress"}
**定理（主方向和:term[主应力]{id="physics.continuum-mechanics.principal-stress"}，principal stress）**　设一点的:term[应力张量]{id="physics.continuum-mechanics.stress-tensor"}$\sigma$对称。则过这一点总有三个互相垂直的方向$\vb q_1$、$\vb q_2$、$\vb q_3$，垂直于它们的切口上都没有切应力。这三个方向叫作主方向（principal direction），三个切口上的:term[正应力]{id="physics.continuum-mechanics.normal-stress"}$\sigma_1$、$\sigma_2$、$\sigma_3$叫作主应力，它们是$\sigma$的特征值（eigenvalue），按${\sigma_1\ge\sigma_2\ge\sigma_3}$排。

:::proof
**证明**：切口上没有切应力，就是说$\sigma\vb n$和$\vb n$在一条线上。这样的$\vb n$是特征向量（eigenvector）。$\sigma$是实对称矩阵，由[谱定理](lesson:math.linear-algebra.spectral-theorem#thm-spectral)（spectral theorem），三维空间有一组由它的特征向量组成的正交规范基（orthonormal basis）。这三个就是要的方向。
:::

读法：不管物体怎样受力，在每一点都能摆好一个小方块，让它的六个面只受拉或压。乱糟糟的六个数，转对了方向，就只剩三个。

香肠皮上的 10 和 5 兆帕，就是它最大的两个主应力。

主应力有两个相等时，主方向不止一组。豆腐的主应力是 0、0、$-4000$，水平方向随便怎样转都行。三个主方向在每一点是互相垂直的，从一点到另一点，它们可以慢慢转过去。

主应力为什么要紧？因为别的切口都夹在它们中间。

::anchor{id="thm-max-shear"}
**定理（最狠的拉、最狠的错开）**　设一点的应力张量对称，主应力是${\sigma_1\ge\sigma_2\ge\sigma_3}$。则过这一点的各个切口上，正应力都在$\sigma_3$和$\sigma_1$之间，两头都取得到。切应力的大小不超过${\tau_{\max}=\frac{\sigma_1-\sigma_3}2}$，法向量是${\frac1{\sqrt2}(\vb q_1\pm\vb q_3)}$的两个切口上正好取到。

:::proof
**证明**：用主方向作坐标轴，法向量写成$(n_1,n_2,n_3)$。记${m_i=n_i^2}$，三个$m_i$都不小于零，加起来是 1。切口上的:term[应力矢量]{id="physics.continuum-mechanics.traction"}是$(\sigma_1n_1,\sigma_2n_2,\sigma_3n_3)$，正应力是

$$
\sigma_n=m_1\sigma_1+m_2\sigma_2+m_3\sigma_3 .
$$

它是三个主应力的加权平均，所以在最大和最小的中间。

再看切应力。从应力矢量里减去$c\vb n$，$c$是随便一个数。改的只是正对切口的那一份，切应力不变。

减过以后，应力矢量的第$i$个分量是${(\sigma_i-c)n_i}$，正应力是${\sigma_n-c}$。切应力的平方，是应力矢量的长度平方减去正应力的平方：

$$
\tau^2=\sum_im_i(\sigma_i-c)^2-(\sigma_n-c)^2 .
$$

$c$取多少最好用？取中点${c=\frac{\sigma_1+\sigma_3}2}$，因为从中点量，离得最远的就是两头。三个主应力离$c$都不超过$\frac{\sigma_1-\sigma_3}2$，第一项就不超过它的平方。第二项减掉一个不小于零的数，所以${\tau\le\frac{\sigma_1-\sigma_3}2}$。

取${m_1=m_3=\frac12}$，${m_2=0}$，第一项正好到顶，第二项是零。这就是法向量在$\vb q_1$和$\vb q_3$正中间的切口。
:::

读法：最怕拉的切口，正对着$\sigma_1$的方向。最怕错开的切口，在两个极端的主方向正中间，和它们各成$45^\circ$。最大的切应力只看最大和最小的主应力差多少，中间那个不出声。

一样东西先从哪里坏，还要看它怕什么。

- 玻璃、粉笔、石头怕拉。裂缝沿着垂直于$\sigma_1$的面张开。
- 低碳钢、铜这类能掰弯的金属怕错开。它们多半在切应力最大的那些面上先滑动。

这里的定理只说哪个面上的力最大，不说材料撑不撑得住。

边界情况：恰好有两个主应力相等时，最怕错开的切口不止两个。三个全相等时，哪个切口上都没有切应力。压着的豆腐，凡是和水平面成$45^\circ$的切口，切应力都是 2000 帕，绕着竖直方向一整圈都是。

### 不动的水

豆腐能斜着受力，水不能。推一下水面，它就流走了。

::anchor{id="thm-static-fluid"}
**定理（静止的流体）**　流体（fluid）静止时，任何切口上都没有:term[切应力]{id="physics.continuum-mechanics.shear-stress"}。这时一点的:term[应力张量]{id="physics.continuum-mechanics.stress-tensor"}是${\sigma=-pI}$，$I$是单位矩阵（identity matrix），$p$是那一点的压强。

:::proof
**证明**：第一句是[流体](lesson:physics.newtonian-mechanics.fluid-statics#def-pressure)的性质，当作已知：静止时还有切应力，它就会流动，不会静止。于是每个切口上${\tau=0}$。取垂直于坐标轴的三个切口，表里不在对角线上的六格就都是零，所以$\sigma$对称。

最大的切应力也是零，三个:term[主应力]{id="physics.continuum-mechanics.principal-stress"}只能相等，记作$-p$。$\sigma$在三个主方向上都只是乘$-p$，在任何方向上也就都是这样，所以${\sigma=-pI}$。
:::

读法：不论切口朝哪边，水都正对着它推，一样大。[静止流体中的压强](lesson:physics.newtonian-mechanics.fluid-statics#thm-isotropic)那一节证过，静止流体里一点的压强和面的方向无关。那条定理，就是这张只剩一个数的表。

代进运动方程，加速度是零，${\divg(-pI)=-\nabla p}$，得到

$$
\nabla p=\rho\vb g .
$$

竖直方向正是${\dv pz=-\rho g}$，水越深压强越大。

那一节第 7 题问过：为什么一块砖里，各个方向的压强不一样？

砖静静地立着，主应力是 0、0、$-p$，$p$是上面的砖压在每平方米上的重量。竖着切是零，平着切压着$p$。斜$45^\circ$切，压和错开各是$\frac p2$。

固体静止时也扛得住切应力，表里就不必只剩一个数。

边界情况：流动着的水可以有切应力，那是黏性，[纳维-斯托克斯方程](lesson:physics.continuum-mechanics.navier-stokes)一节再讲。黏性可以不计时，流动的流体也写成$-pI$，[动量的账](lesson:physics.continuum-mechanics.momentum-flux)从这里起步。

### 三条方程，六个未知数

现在数一数。物体静止时，平衡的方程${\divg\sigma+\rho\vb g=\vb0}$有三条，每一点的未知数却有六个。方程不够。

静止的水只有一个未知数$p$，三条方程绰绰有余。

固体就不行。一根钢柱，外面紧紧套一圈一样高的橡皮，上下盖着硬板往下压。光看平衡，只知道钢和橡皮一共扛多少，说不出各扛多少。[刚体的平衡](lesson:physics.newtonian-mechanics.statics)那一节的四条腿的桌子，也是这回事。

所以还缺一条消息：这种材料受了这么大的力，会变形多少。固体的在[应变与两个弹性常数](lesson:physics.continuum-mechanics.elastic-constants)里补，黏性流体的在纳维-斯托克斯方程一节里补。

有时东西的样子特别简单，平衡就够用，例 1 的薄皮就是。有时工程师先假定一条关系，凑够方程，再拿实验去对，第 3 题就是这样。

### 玻璃泪里的力

方程不够，倒解释了一件怪事。外面没有人推，重力也小得不计，表面处处${\vb t=\vb0}$，${\divg\sigma=\vb0}$。里面的$\sigma$可以不是零。

::anchor{id="def-residual-stress"}
物体不受任何外力，各处冷热也一样时，里面仍然留着的应力，叫作残余应力（residual stress）。

读法：没有人碰它，里面照样绷着，外面看不出来。

为什么单独起名：它不是谁现在给的，是做这件东西的时候存进去的。

边界情况：杯子刚倒进开水，里外冷热不一样，也会绷着。原来不绷的杯子，凉匀以后就又不绷了。那是热应力（thermal stress），不算在内。

玻璃泪是这样存进去的。熔化的玻璃掉进冷水，外皮先变硬，里面还是软的。里面慢慢凉下来，想缩小，外皮已经硬了，不肯跟着缩。

最后，里面被外皮撑着，受拉。外皮被里面往里拽，受压。

当年有人把它说反了。1875 年，工程师纳西（Perry Nursey）写道，里面的玻璃受着压，被一层硬皮关住。第二年 1 月，在玻璃厂干了二十年的莱顿（William Leighton）反驳：玻璃变硬时要缩小，里面是在拽外壳。

2016 年登出的一项实验，用:term[偏振光]{id="physics.electromagnetism.wave-polarization"}（polarized light）穿过玻璃泪，量出头的表面压着 400 到 700 兆帕。普通的窗玻璃，拉到几十兆帕就会裂。

玻璃怕拉，毛病多半出在表面。那里总有看不见的小划痕，一拉就张开，见[裂纹为什么会自己长](lesson:physics.continuum-mechanics.griffith-cracks#thm-griffith)。锤子砸头，也会在表面拉出一点力来，可是要先把几百兆帕的压抵掉，才轮得到张开划痕。所以头砸不碎。

尾巴很细，一掐，断口就通到了受拉的里面。里面处处绷着，裂口一开，两边马上往后缩，把裂口扯得更长。高速照相量到，裂纹从尾往头跑，每秒 1450 到 1900 米。

没有人碰头。把头炸开的力，是它凉下来的时候自己存进去的。

## 几何图像

![三幅图并排，都是手压着的同一块豆腐，从侧面看，只画切口下面那一半受的力。左图平着切，蓝色箭头竖直向下，写着「4000 帕，正对切口」。中图竖着切，没有箭头，写着「0」。右图斜着切，刀口从左下到右上，蓝色箭头仍然竖直向下，短一些，写着「2800 帕」；两支橙色虚线箭头把它分成一样长的两份，一份正对切口，一份顺着切口往左下。](tofu.svg)

三刀的位置一样，朝向不同。蓝色箭头是切口对面每平方米给的力，箭头长短按同一比例画。右图里的两支虚线箭头，就是分出来的:term[正应力]{id="physics.continuum-mechanics.normal-stress"}和:term[切应力]{id="physics.continuum-mechanics.shear-stress"}。

![斜着看的一个小四面体，直角的顶点在后面，三条棱沿 x、y、z 三根坐标轴。朝前的斜面涂成淡蓝色，面积标着 A。斜面正中伸出两支箭头：黑色的 n 垂直于斜面，蓝色的 t(n) 朝另一个方向。底面、左后面、右后面旁边分别标着面积 A n₃、A n₂、A n₁。](tetrahedron.svg)

柯西的四面体。三个贴着坐标平面的面，各是斜面投下的影子，面积是$A$乘法向量的分量。$\vb n$和$\vb t(\vb n)$从同一点伸出，方向不同。图里的$\vb t(\vb n)$是随手画的，它可以朝任何方向。

![一根两头封住的圆筒，两种切法。左图是从端头看的上半个圆筒：里面的压强往上推，写着「推：p×2rL」；两条切边各有一支向下的蓝色箭头，写着「拉：2×σ绕×wL」。右图是从侧面看的左半截圆筒：里面的压强往左推，写着「推：p×πr²」；一圈切边上，蓝色箭头向右，写着「拉：σ顺×2πrw」。](sausage.svg)

例 1 的两种切法。左边顺着长剖开，只有两条边拉着。右边横着切断，一整圈的边都在拉。箭头只表示方向，长短不按比例。

![从天上往下看的一块方形岩石，北在上方。东北、西南两角各有一支长箭头往里压，标着 120；西北、东南两角各有一支短箭头往里压，标着 60。一条竖直的线从北到南穿过中间，是断层；线的东边有一支往南的蓝色箭头，西边有一支往北的蓝色箭头。](fault.svg)

例 2 的断层，从上往下看，单位是兆帕，压的箭头按比例画。东北和西南两边压得最狠，断层落在两个主方向的正中间。蓝色箭头是两边错开的方向。

## 例题

例 1 是讲解里煮裂的香肠。这里再算一道。

### 例 2　断层往哪边错

地震多半是地下的岩石沿一个面突然错开，这个面叫断层（fault）。1905 年，苏格兰的地质学家安德森（E. M. Anderson）发现，只要想一想地面，就能给断层分类。

设在平原下面 3 公里深处量得：岩石里竖直方向压着 80 兆帕。水平方向，$x$轴朝东，$y$轴朝北，

$$
\sigma_{xx}=\sigma_{yy}=-90,\qquad\sigma_{xy}=-30\quad(\text{兆帕}) .
$$

数是设的。岩石最容易沿哪个面错开？两边往哪边走？

**为什么想到这么做**：要找:term[切应力]{id="physics.continuum-mechanics.shear-stress"}最大的面，先找三个主方向。地面是空着的，空气拖不动它，那里的切应力是零。所以在地面上，竖直方向是一个主方向。往下几公里，近似当作还是这样，这就是安德森的那一步。

**推导**：竖直方向的:term[主应力]{id="physics.continuum-mechanics.principal-stress"}是$-80$。量级对得上：岩石每立方米约 2700 公斤，3 公里厚压下来正是 79 兆帕。

剩下水平的两个，求特征值。${\begin{pmatrix}-90&-30\\-30&-90\end{pmatrix}}$乘$(1,1)$，得$-120$倍。乘$(1,-1)$，得$-60$倍。

所以东北到西南方向压得最狠，120 兆帕。西北到东南方向压得最轻，60 兆帕。

照拉为正排好：

$$
\sigma_1=-60,\qquad\sigma_2=-80,\qquad\sigma_3=-120 .
$$

最大的切应力是${\frac{-60+120}2=30}$兆帕。它在哪两个面上？法向量在$(1,-1)$和$(1,1)$两个方向的正中间，也就是正东或者正北。

竖直方向的主应力排在中间，没有份。所以断层面是竖直的，走向是南北，或者东西。

取南北走向的那个面，法向量朝东。东边对西边的作用是

$$
\sigma\begin{pmatrix}1\\0\end{pmatrix}=\begin{pmatrix}-90\\-30\end{pmatrix} .
$$

第一个数是压紧。第二个数说，东边把西边往南拖。反过来，西边把东边往北拖着，不让它走。

真的滑起来，就是东边往南，西边往北。这叫走滑断层（strike-slip fault）。路和篱笆被它错成两段，一样高低。

竖直的压力在三个里排第几，决定了断层的样子：

| 竖直方向的压 | 岩石怎样错开 | 名字 |
| --- | --- | --- |
| 排中间 | 两边水平地错开 | 走滑断层 |
| 最狠 | 斜面上，上面那块往下滑 | 正断层（normal fault） |
| 最轻 | 斜面上，上面那块往上爬 | 逆断层（reverse fault） |

所以站在地面上，看一条断层怎样错，就能大致猜出它错开的那时候，地下哪个方向压得最狠。

真的断层面并不正好和主方向成$45^\circ$。岩石压得越紧，越不容易滑，面上的摩擦（friction）会把它带偏一些。摩擦怎样挑面，见第 4 题。

## 常见误区

- 「一点受的应力，就是一个箭头。」一个箭头只管一个切口。同一点换个朝向再切，箭头就变了。九个数的表才管得住全部切口。
- 「切口上的力总和切口垂直。」静止的流体里是这样，四面八方压得一样的固体里也是这样。别的时候，斜着的切口上多半还有顺着切口的一份。
- 「从上面压一样东西，它里面只有压，没有错开。」压着一根四面空着的柱子，斜$45^\circ$的切口上，:term[切应力]{id="physics.continuum-mechanics.shear-stress"}有平切时压应力的一半那么大。压坏的水泥柱，断口常常是斜的。
- 「应力越大，那一小块就动得越快。」加速度看的是应力从一处到另一处变了多少。处处一样大的应力，再大也推不动它。
