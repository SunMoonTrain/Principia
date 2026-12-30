---
id: physics.continuum-mechanics.elastic-constants
title: |
  应变与两个弹性常数
goal: |
  会由位移求应变，证明没有方向的材料只要两个弹性常数，并在几种常用的常数之间换算。
prerequisites: [physics.continuum-mechanics.stress-tensor]
minutes: 119
summary: |
  小形变、没有方向的材料只要两个弹性常数：$K$管大小，$\mu$管样子。
status: reviewed
---

## 这一节要回答的问题

一根钢丝，下面挂一个重物。它长了一点，也细了一点。

变长，体积该大些。变细，体积该小些。两样一起来，这根钢丝的体积到底变大、变小，还是不变？

## 讲解

### 先拉一根钢丝

找一根 2 米长、直径 1 毫米的钢丝，上头固定，下头挂 10 千克的重物。重物往下拉 98 牛，钢丝自己的重量不计。拿显微镜看着下端，它往下移了$1.25$毫米。

换一根 4 米长的，同样粗，同样挂，下移$2.5$毫米。每一米钢丝都照样伸长，所以总数翻倍。要说钢这种东西，就不该问伸长多少毫米，该问伸长了几分之几：

$$
\frac{1.25\,\text{毫米}}{2000\,\text{毫米}}=6.25\times10^{-4} .
$$

换一根粗的也一样。截面积变为两倍，伸长就减半。要紧的不是多少牛，是每平方米多少牛，也就是:term[正应力]{id="physics.continuum-mechanics.normal-stress"}（normal stress）：

$$
\frac{98\,\text{牛}}{7.85\times10^{-7}\,\text{平方米}}=1.25\times10^8\,\text{帕}=125\,\text{兆帕} .
$$

重物加一倍，伸长也加一倍。这是胡克定律（Hooke's law），只是换成了和粗细、长短都无关的两个量。两者相除，得到一个只属于钢的数，约 2000 亿帕。

钢丝同时在变细。拿光学的办法才量得出来：直径少了大约$0.18$微米，是原来的万分之$1.8$。和伸长的比例比，约是$0.29$倍。

::anchor{id="def-young-poisson"}
一根均匀的直杆，沿着杆均匀地拉，每平方米的拉力是$\sigma$，四周什么也不碰。它伸长的比例是$\varepsilon$，横着缩细的比例是$\varepsilon'$。形变很小时，${E=\frac\sigma\varepsilon}$叫作这种材料的:term[杨氏模量]{id="physics.continuum-mechanics.youngs-modulus"}（Young's modulus），${\nu=\frac{\varepsilon'}\varepsilon}$叫作:term[泊松比]{id="physics.continuum-mechanics.poissons-ratio"}（Poisson's ratio）。

读法：$E$说这种材料多难拉长，单位是帕。$\nu$说拉长一分，它跟着细几分，没有单位。

为什么要除来除去：长短、粗细、挂多重，都是这一根杆子的事。除掉以后，剩下的才是材料的事。

边界情况：「四周什么也不碰」不能省。杆子要是浇在混凝土里，不许它变细，同样的拉力就拉不出同样的伸长，量到的比值也不再是$E$。

$E$很大，不等于很结实。它只说伸长一分要多大的力，不说拉到什么时候断。做弹簧的硬钢丝和绑东西的软铁丝，$E$几乎一样大，断的时候却差好几倍。

拉一根杆，两个数够用了。可是桥墩两头被压着，轴在被拧着，罐子里的气往四面推。每换一种受力的办法，是不是都要另量一个数？要回答它，先得有一个办法，把随便什么样的形变都记下来。

### 一块果冻怎样歪

盘子里放一块果冻，每边 10 厘米。手掌贴住顶面往右推，顶面挪了 1 毫米，底面粘在盘子上不动。中间各层，越高的挪得越多。

::anchor{id="def-displacement"}
物体变形以前在位置$\vb r$的那一点，变形以后到了${\vb r+\boldsymbol\xi(\vb r)}$。$\boldsymbol\xi(\vb r)$叫作位移场（displacement field）。

读法：每一点画一支小箭头，从原来的地方指到现在的地方。

取$x$轴朝右，$y$轴朝上，这块果冻的位移是${\boldsymbol\xi=(0.01y,0,0)}$。

位移大，不等于变形大。把果冻连盘子端到隔壁，每一点都挪了几米，果冻一点没有歪。变形只看相邻的两点，挪得一样不一样。所以要看位移的导数。

那么导数不是零，就是变形了吗？也不一定。把果冻原样转过一个很小的角，各点挪得都不一样，导数不是零，果冻还是没有歪。

推歪的果冻里，其实两样都有。看两条对角线，原来都长$10\sqrt2$厘米。

- 从左下到右上的一条，水平跨度由 10 变成$10.1$，长了千分之五。
- 从右下到左上的一条，水平跨度由 10 变成$9.9$，短了千分之五。

所以这块果冻，是沿一条对角线拉长、沿另一条压短，再顺时针转一点点，把底面转回水平。真正费力的是前一半。后一半只是转，不费力。

下面把这两半分开。记$J$为位移的[雅可比矩阵](lesson:math.vector-calculus.jacobian#def-jacobian-matrix)（Jacobian matrix）。它的元素是${J_{ij}=\pdv{\xi_i}{x_j}}$，一行管位移的一个分量，一列管一个方向。它总能写成对称的一份加反对称的一份：

$$
J=\tfrac12(J+J\T)+\tfrac12(J-J\T) .
$$

::anchor{id="def-strain"}
设位移场$\boldsymbol\xi(\vb r)$有连续的偏导数，而且各个偏导数都远小于 1。对称矩阵$e$，元素是${e_{ij}=\frac12\bigl(\pdv{\xi_i}{x_j}+\pdv{\xi_j}{x_i}\bigr)}$，叫作这一点的:term[应变张量]{id="physics.continuum-mechanics.strain-tensor"}（strain tensor），简称应变（strain）。

读法：把位移的导数排成一张表，和它的转置取平均。余下的反对称那一份丢掉。

这一节里的$e$是一张表，不是自然对数的底。广义相对论讲:term[引力波]{id="physics.general-relativity.gravitational-wave"}（gravitational wave）时，也有一个词叫:term[应变]{id="physics.general-relativity.gravitational-wave-strain"}。那里说的是空间里的距离在变，和这里材料的应变是两回事。

丢掉的反对称一份，真的只是转吗？先拿果冻对一次。它的这一份，第一行第二格是$0.005$，第二行第一格是$-0.005$，别的是零。拿它去乘 10 厘米长的底边，右端往下挪$0.05$厘米，正是顺时针转了$0.005$弧度。

转动可以记成一个矢量$\boldsymbol\omega$，方向沿转轴，照右手螺旋取，长短是转过的角。这里它朝着$z$轴的负方向，${\omega_z=-0.005}$。再算位移的[旋度](lesson:math.vector-calculus.curl-divergence#def-curl)（curl），$z$分量是${0-0.01=-0.01}$，正好是它的两倍。

所以在果冻里，$\boldsymbol\omega$是旋度的一半。一般的位移也是这样。对称的六个数又各说什么，一起由下面这条定理回答。

::anchor{id="thm-strain-meaning"}
**定理（应变的意思）**　设位移场有连续的偏导数，各个偏导数都远小于 1，只保留它们的一次项。则在每一点附近，很短的一段$\delta\vb l$变成${\delta\vb l+e\,\delta\vb l+\boldsymbol\omega\times\delta\vb l}$，其中${\boldsymbol\omega=\frac12\curl\boldsymbol\xi}$，最后一项是转过一个小角，不改变长度和夹角。沿单位向量$\vb n$的小段，伸长的比例是${\vb n\cdot e\,\vb n}$。原来互相垂直的两个方向$\vb m$、$\vb n$，夹角变成${\frac\pi2-2\,\vb m\cdot e\,\vb n}$。

:::proof
**证明**：小段的两头原来在$\vb r$和${\vb r+\delta\vb l}$，各自挪走以后，小段变成

$$
\delta\vb l+\boldsymbol\xi(\vb r+\delta\vb l)-\boldsymbol\xi(\vb r)=\delta\vb l+J\,\delta\vb l .
$$

这里用了[局部线性近似](lesson:math.vector-calculus.jacobian#thm-local-linear)，差的一点比$|\delta\vb l|$更小。

先看反对称的一份。它对角线上是零，左下和右上互为相反数，只有三个独立的数。照旋度的定义写开，三个数正是$\boldsymbol\omega$的分量，这一份乘$\delta\vb l$就是${\boldsymbol\omega\times\delta\vb l}$。

它和$\delta\vb l$垂直。由勾股定理，长度的平方只多出${|\boldsymbol\omega\times\delta\vb l|^2}$，是二次项，丢掉。每一段都绕同一根轴转过同一个小角$|\boldsymbol\omega|$，所以夹角也不变。

再看伸长。沿$\vb n$的单位小段变成${\vb n+J\vb n}$，它和自己的点积是

$$
1+2\,\vb n\cdot J\vb n+\text{二次项}=1+2\,\vb n\cdot e\,\vb n+\text{二次项} .
$$

反对称的一份在${\vb n\cdot J\vb n}$里抵消了。开方，长度是${1+\vb n\cdot e\,\vb n}$。

最后看夹角。两个单位小段变成${\vb m+J\vb m}$和${\vb n+J\vb n}$，点积是

$$
\vb m\cdot J\vb n+\vb n\cdot J\vb m+\text{二次项}=2\,\vb m\cdot e\,\vb n+\text{二次项} .
$$

两段的长度都接近 1，所以这就是夹角的余弦。夹角比直角小${2\,\vb m\cdot e\,\vb n}$。
:::

读法：把$\vb n$取成$x$轴的方向，得到$e_{xx}$。所以对角线上的一格，是沿那根轴伸长的比例。

把$\vb m$、$\vb n$取成两根坐标轴的方向，得到$e_{xy}$。所以不对角的一格，是那个直角歪掉的一半。

果冻的应变只有${e_{xy}=e_{yx}=0.005}$，别的都是零。左下角的直角歪掉$0.01$弧度，正好是它的两倍。有的书把整个歪掉的角叫作切应变，查表时要看清楚差没差这个 2。

$e$和$\sigma$一样是对称矩阵，所以[谱定理](lesson:math.linear-algebra.spectral-theorem#thm-spectral)（spectral theorem）照样能用。每一点总有三个互相垂直的方向，沿着它们只有伸缩，直角不歪。果冻的两个，就是那两条对角线。

体积也能从这张表上读出来。

::anchor{id="thm-dilatation"}
**定理（体积的变化）**　设位移场有连续的偏导数，各个偏导数都远小于 1，只保留它们的一次项。则一小块物质体积变大的比例，是应变张量的迹（trace）${\operatorname{tr}e=e_{xx}+e_{yy}+e_{zz}=\divg\boldsymbol\xi}$。

:::proof
**证明**：从旧位置到新位置，雅可比矩阵是${I+J}$。由[雅可比行列式](lesson:math.vector-calculus.change-of-variables#def-jacobian-determinant)（Jacobian determinant），体积变为$\det(I+J)$倍。

展开行列式，用到对角线以外的项至少要用两个，都是二次项。一次项只来自对角线，是${1+\operatorname{tr}J}$。$J$和$e$的对角线相同。
:::

读法：长、宽、高各伸长万分之一，体积就大万分之三。算法和[小块体积的变化率](lesson:physics.continuum-mechanics.material-derivative#thm-volume-rate)那里一样，只是那里看每秒，这里看前后。

果冻的迹是零。推歪它，体积不变，只是走了样。

### 三十六个数，只剩两个

有了记形变的表，也有了记力的表，:term[应力张量]{id="physics.continuum-mechanics.stress-tensor"}（stress tensor）$\sigma$。形变很小时，力和形变成正比，这是胡克的经验。推广到两张表，就是说$\sigma$的每一格，都是$e$的各格的一次式，没有常数项。

$e$有六个独立的数，$\sigma$也有六个。最一般的一次式，要${6\times6=36}$个系数。难道一种材料要量 36 个数？

木头也许真要量许多个，它顺着纹和横着纹不一样。钢块、玻璃、果冻里没有纹，朝哪边看都一样。

::anchor{id="def-isotropic"}
坐标轴用[正交矩阵](lesson:math.linear-algebra.orthogonal-matrices#def-orthogonal-matrix)（orthogonal matrix）$Q$转过去或者照个镜子，第$j$根新轴是${\vb e_j'=Q\vb e_j}$，:term[应变]{id="physics.continuum-mechanics.strain-tensor"}的新表是$Q\T eQ$，应力的新表是$Q\T\sigma Q$。如果对每个正交矩阵$Q$，用新表算和用旧表算，由应变求应力的规则都是同一条，就说这种材料没有方向，也叫各向同性（isotropic）。

读法：蒙上眼睛把样品随便转一转，再量，数和原来的一样。

为什么用两边乘$Q$的写法：新表的一格是${\vb e_i'\cdot e\,\vb e_j'}$，照上面那条定理，它说的就是沿新轴的伸长和歪角。把${\vb e_j'=Q\vb e_j}$代进去，得到$Q\T eQ$。应力也一样。

照镜子会不会比转一转多要求了什么？不会。照一面镜子，等于绕垂直于镜面的轴转半圈，再把三根轴全部反向。全部反向时${Q=-I}$，两张表一格也不变。

边界情况：一块普通的钢，是许多小晶粒朝四面八方乱着长成的。每一粒自己有方向，合起来看不出方向。轧过的钢板、抽过的铜丝，晶粒被捋顺了，就有了一点方向。

::anchor{id="thm-two-constants"}
**定理（两个常数）**　设形变很小，应力是应变的一次式，没有应变时没有应力，材料没有方向。则有两个常数$\lambda$、$\mu$，使得对每个应变都有${\sigma=\lambda(\operatorname{tr}e)I+2\mu e}$，即${\sigma_{ij}=\lambda e_{kk}\delta_{ij}+2\mu e_{ij}}$。这里$e_{kk}$是${e_{11}+e_{22}+e_{33}}$的简写，$\delta_{ij}$在${i=j}$时是 1，别的是 0。这两个数叫作:term[拉梅常数]{id="physics.continuum-mechanics.lame-constants"}（Lamé constants）。

:::proof
**证明**：先挑好算的应变。前面说过，每一点总有三个互相垂直的方向，沿着它们只有伸缩，直角不歪。坐标轴先站到这三个方向上，应变就是对角的。坐标轴不在这三个方向上时，留到第三步。

第一步，应变是对角的，应力也是对角的。这时三根轴各伸各的，左右两边一模一样。要是冒出一个偏左的:term[切应力]{id="physics.continuum-mechanics.shear-stress"}（shear stress），凭什么偏左，不偏右？照一照镜子就知道。

设$e$不在对角线上的格子全是零，对角线上依次是$e_1,e_2,e_3$。对着垂直于$x$轴的镜子照一照，取

$$
M=\begin{pmatrix}-1&0&0\\0&1&0\\0&0&1\end{pmatrix} .
$$

${M\T eM}$还是原来的$e$。规则没有变，算出的应力也就没有变，所以${M\T\sigma M=\sigma}$。

可是乘出来，$\sigma_{12}$、$\sigma_{13}$都变了号。一个数等于自己的相反数，只能是零。再对着垂直于$y$轴的镜子照一次，得${\sigma_{23}=0}$。

第二步，数一数还剩几个系数。沿第一根轴的应力是三个伸长的一次式，写成${\sigma_1=ae_1+be_2+ce_3}$。

有一面镜子，正好把$y$轴、$z$轴对调。照一照，$\sigma_1$不变，后两个伸长却换了位置，所以${b=c}$。

再把三根轴轮换：第一根换到第二根，第二根换到第三根，第三根换到第一根。规则不变，所以另外两个方向用的是同样的$a$和$b$：

$$
\sigma_1=ae_1+b(e_2+e_3)=(a-b)e_1+b(e_1+e_2+e_3) .
$$

记${\lambda=b}$，${2\mu=a-b}$。三个方向合起来，对角的应变都有${\sigma=\lambda(\operatorname{tr}e)I+2\mu e}$。

第三步，随便什么应变。由谱定理，有正交矩阵$Q$，使${D=Q\T eQ}$是对角的。在新轴下用第二步，应力的新表是${\lambda(\operatorname{tr}D)I+2\mu D}$。换回旧轴，

$$
\sigma=Q\bigl(\lambda(\operatorname{tr}D)I+2\mu D\bigr)Q\T=\lambda(\operatorname{tr}e)I+2\mu e .
$$

最后一步用了${QDQ\T=e}$，还有相似的矩阵迹相同。
:::

读法：36 个数，照几次镜子就只剩两个。一个管三个方向合起来胀了多少，一个管各个方向自己的样子。

反过来，$\lambda$、$\mu$随便取两个数，这条式子都没有方向。所以光凭没有方向，不能再少了。

一个数够不够，两个数多不多，十九世纪的人争了几十年，见[舒尔引理](lesson:math.representation-theory.schur-lemma)第 8 题。那里和[SU(2) 的表示](lesson:math.representation-theory.su2-representations)例 2，各换一种办法数出了同一个 2。

证明只用到两件事：一次式，没有方向。把应变换成应变变化的快慢，它照样成立。流体的黏性应力就这样得来，见[纳维-斯托克斯方程](lesson:physics.continuum-mechanics.navier-stokes)。

### 拉、压、错，各抵抗什么

$\lambda$、$\mu$是推出来的，不好直接量。实验室里顺手的是三种小方块：四面压它，搓歪它，拉长它。

**四面压。** 泡进水里加压，应力是${\sigma=-pI}$。没有方向的材料三个方向缩得一样，设各缩$\varepsilon$，体积缩$3\varepsilon$。代进定理，${p=(3\lambda+2\mu)\varepsilon}$。

::anchor{id="def-solid-bulk"}
没有方向的固体四面受同样的压强$p$，体积缩小的比例很小时，$p$除以这个比例，叫作它的:term[体积模量]{id="physics.oscillations-waves.bulk-modulus"}（bulk modulus）$K$，等于${K=\lambda+\frac23\mu}$。

读法：它抵抗的是变小。样子没有变，只有大小在变。液体、气体也有体积模量，意思一样。

**搓歪。** 果冻那样的形变，迹是零，对角线以外的一格是${\sigma_{xy}=2\mu e_{xy}}$，而$2e_{xy}$就是直角歪掉的角。

::anchor{id="def-shear-modulus"}
没有方向的材料，形变很小时，:term[切应力]{id="physics.continuum-mechanics.shear-stress"}$\sigma_{xy}$除以直角歪掉的角度$2e_{xy}$，叫作它的:term[剪切模量]{id="physics.continuum-mechanics.shear-modulus"}（shear modulus），它就是第二个:term[拉梅常数]{id="physics.continuum-mechanics.lame-constants"}$\mu$。

读法：它抵抗的是走样。大小没有变，只有样子在变。静止的水不抵抗走样，相当于${\mu=0}$，定理就剩下${\sigma=-pI}$。

**拉长。** 拉一根杆，四周空着，应力只有顺着杆的一格$\sigma$。把对角线上的三格拆成两份：

$$
(\sigma,\,0,\,0)=\Bigl(\frac\sigma3,\,\frac\sigma3,\,\frac\sigma3\Bigr)+\Bigl(\frac{2\sigma}3,\,-\frac\sigma3,\,-\frac\sigma3\Bigr) .
$$

前一份四面一样地拉，只胀大，不走样。它相当于${p=-\frac\sigma3}$，体积大$\frac\sigma{3K}$，每个方向伸长$\frac\sigma{9K}$。

后一份的三格加起来是零。把定理里三条对角的式子相加，得${3K\operatorname{tr}e=0}$，所以体积不变，只走样。这时应力就是$2\mu$乘伸长。顺着杆伸长$\frac\sigma{3\mu}$，横着的两个方向各缩$\frac\sigma{6\mu}$。

应力是应变的一次式，两份伸长可以相加：

$$
\frac\sigma E=\frac\sigma{9K}+\frac\sigma{3\mu},\qquad\text{也就是}\qquad\frac1E=\frac1{9K}+\frac1{3\mu} .
$$

拉长一根杆，一份是撑大它，一份是让它走样。哪一样容易，就主要靠哪一样。横着的两份也相加，就得到$\nu$。

::anchor{id="thm-moduli"}
**定理（四个常数，两个说了算）**　设材料没有方向，形变很小，应力是应变的一次式，${K>0}$，${\mu>0}$。则${E=\frac{9K\mu}{3K+\mu}}$，${\nu=\frac{3K-2\mu}{2(3K+\mu)}}$。反过来，${K=\frac E{3(1-2\nu)}}$，${\mu=\frac E{2(1+\nu)}}$。

:::proof
**证明**：上面把单拉的应力拆成两份，每一份的伸长都由两个常数的定理算出。$K$、$\mu$都不是零，除得下去。顺着杆的伸长记作$e_1$，横着的记作$e_2$，两份相加再通分：

$$
e_1=\frac\sigma{9K}+\frac\sigma{3\mu}=\frac{3K+\mu}{9K\mu}\,\sigma,\qquad e_2=\frac\sigma{9K}-\frac\sigma{6\mu}=-\frac{3K-2\mu}{18K\mu}\,\sigma .
$$

由定义，${E=\frac\sigma{e_1}}$，${\nu=-\frac{e_2}{e_1}}$，就得到前两条。由它们算出

$$
1+\nu=\frac{9K}{2(3K+\mu)},\qquad1-2\nu=\frac{3\mu}{3K+\mu} ,
$$

拿$E$去除，就是后两条。
:::

读法：四个常数里，前两个量到了，后两个就不用再量，反过来也一样。拿钢来验。

手册上常见的一组值是${K=160}$吉帕，${\mu=79.3}$吉帕，1 吉帕是十亿帕。前一个靠四面加压来量，后一个靠扭一根圆杆来量。谁也没有去拉它，却算得出拉的结果：

$$
E=\frac{9\times160\times79.3}{480+79.3}=204\,\text{吉帕},\qquad\nu=\frac{480-158.6}{2\times559.3}=0.29 .
$$

直接去拉，不同的钢，:term[杨氏模量]{id="physics.continuum-mechanics.youngs-modulus"}多半在 200 到 210 吉帕之间，:term[泊松比]{id="physics.continuum-mechanics.poissons-ratio"}多半在$0.27$到$0.30$之间。对得上。

反着用的时候也很多：知道应力，要求应变。一次式可以叠加，三个方向各拉各的，再加起来就行。

::anchor{id="thm-inverse-hooke"}
**定理（由应力求应变）**　设材料没有方向，形变很小，应力是应变的一次式，${K>0}$，${\mu>0}$。则${e=\frac{1+\nu}E\sigma-\frac\nu E(\operatorname{tr}\sigma)I}$。在:term[主应力]{id="physics.continuum-mechanics.principal-stress"}（principal stress）的方向上，它就是${e_1=\frac1E\bigl(\sigma_1-\nu(\sigma_2+\sigma_3)\bigr)}$，另外两个方向轮换。

:::proof
**证明**：只有$\sigma_1$时，沿 1 伸长$\frac{\sigma_1}E$，沿 2、沿 3 各缩$\frac{\nu\sigma_1}E$。只有$\sigma_2$、只有$\sigma_3$时照样写。三份相加，得到主方向上的式子。它可以写成${e_1=\frac{1+\nu}E\sigma_1-\frac\nu E(\sigma_1+\sigma_2+\sigma_3)}$，三个方向合成一张对角的表，再转回原来的坐标轴。
:::

读法：一个方向伸长多少，自己的拉力管一份，旁边两个方向的拉力各扣一份。

[应力张量](lesson:physics.continuum-mechanics.stress-tensor)那一节留下一笔欠账：三条平衡的方程，六个未知的应力，不够。现在够了。六个应力都由应变定，应变又由位移的三个分量定。三个未知数，三条方程。

那里的例子是一根钢柱，外面紧套一圈一样高的橡皮，上下盖着硬板往下压。设两者截面一样大，橡皮的$E$取$1.5$兆帕，两者之间的挤压不计。

硬板逼着它们缩短同样的比例，所以扛的力和$E$成正比。钢扛的力，是橡皮扛的十三万倍。光看平衡说不出的话，加上形变就说得出了。

### 存进去的能量

$E$、$K$、$\mu$都是正的，这有没有道理？$\nu$又能取哪些数？弹性的东西压下去会弹回来，说明压它的时候存进了能量。从这里就能定出范围。

::anchor{id="thm-strain-energy"}
**定理（弹性能的密度）**　设形变很小，应力是应变的一次式，材料没有方向，变形慢慢进行，冷热不变。则每立方米存的弹性能是${w=\frac12\sum_{i,j}\sigma_{ij}e_{ij}=\frac12K(\operatorname{tr}e)^2+\mu(d_1^2+d_2^2+d_3^2)}$。这里$d_i$是三个主方向的伸长$e_i$减去它们的平均值。

:::proof
**证明**：取主方向作坐标轴，看一个单位的小立方体。由两个常数的定理，这时应力也只有对角的三个数。让应变从零慢慢长到$e$，途中是$se$，数$s$从 0 走到 1。应力和应变成正比，途中就是$s\sigma$。

再走一小步$\dd s$，沿 1 的一对面拉开${e_1\,\dd s}$，拉力是$s\sigma_1$。三个方向的功加起来，再积分：

$$
w=\int_0^1s(\sigma_1e_1+\sigma_2e_2+\sigma_3e_3)\,\dd s=\tfrac12(\sigma_1e_1+\sigma_2e_2+\sigma_3e_3) .
$$

换坐标轴时，两张表对应的格子相乘再相加，得到的数不变，所以一般地就是$\frac12\sum\sigma_{ij}e_{ij}$。

记${T=\operatorname{tr}e}$，写${e_i=\frac T3+d_i}$，三个$d_i$加起来是零。代进${\sigma_i=\lambda T+2\mu e_i}$，

$$
w=\tfrac12\lambda T^2+\mu\Bigl(\frac{T^2}3+d_1^2+d_2^2+d_3^2\Bigr)=\tfrac12KT^2+\mu(d_1^2+d_2^2+d_3^2) .
$$
:::

读法：变小存一份，走样存一份，各存各的。前面拉杆时把伸长拆成两份，道理也在这里。

它像弹簧的$\frac12kx^2$，只是按每立方米算。单拉一根杆，它就是$\frac12E\varepsilon^2$。

::anchor{id="thm-poisson-range"}
**定理（:term[泊松比]{id="physics.continuum-mechanics.poissons-ratio"}的范围）**　设形变很小，应力是应变的一次式，材料没有方向。若凡是不为零的应变，弹性能都大于零，则${K>0}$，${\mu>0}$，${E>0}$，并且${-1<\nu<\frac12}$。

:::proof
**证明**：取四面一样胀的应变，${d_i=0}$，能量是$\frac12KT^2$，所以${K>0}$。取只走样的应变，${T=0}$，能量只剩$\mu$的一份，所以${\mu>0}$。

于是${E=\frac{9K\mu}{3K+\mu}>0}$。前面算过，$1+\nu$和$1-2\nu$都是正数除以正数，也都大于零，这就是${-1<\nu<\frac12}$。
:::

读法：要是哪种形变存的能量是负的，材料自己变成那个样子反而放出能量。它会一路变下去，不会好好地待在那里。

几种材料落在哪里：

- 泊松比靠近$\frac12$，是$K$比$\mu$大得多。样子容易变，大小很难变。橡皮就是这样，离$\frac12$只差万分之几。
- 软木的约为零，竖着压，横着几乎不鼓。
- 玻璃约$0.22$，钢约$0.29$。
- 范围里还有负数。一拉反而变粗的东西，能量并不禁止。第 7 题来找它。

泊松比是不是对所有材料都一样，当年吵过。1848 年，韦特海姆（Guillaume Wertheim）量了五种玻璃、三种黄铜，得到的都在三分之一左右。他就主张，所有的材料都是三分之一。

今天量，玻璃多半在$0.2$到$0.25$之间，他量高了。更要紧的是，这个公共的数本来就没有。

边界情况：三个条件缺一个，范围就不管用。有方向的材料，沿某个方向拉，横着可以缩得比一半还多。形变大了，伸长和拉力不再成正比，这几个数也就不再是常数。

### 小到什么程度才算小

把一块钢原样转过$1^\circ$，它一点没有变形。照应变的式子算，却凭空冒出$-1.5\times10^{-4}$的伸长，已经是钢能承受的十分之一上下。

全节都写「很小」。有三件事要分别看，头一件最容易漏。

- **转过的角。** 应变的式子只留了一次项，所以要求$\boldsymbol\omega$也很小。伸缩很小，不等于转角很小。
- **应力和应变还成不成正比。** 普通的钢拉长千分之一二，就开始回不到原样了。玻璃差不多到千分之一就裂，多半先从表面的小划痕开始。橡皮能拉长几倍，但是拉到百分之几十，就已经明显不成正比。
- **丢掉的二次项。** 应变是千分之一时，丢掉的是百万分之一，相对的误差约千分之一。果冻推歪百分之一，误差约百分之一。

转角大、伸缩小的东西，手边就有。一根薄薄的长钢尺，可以弯得两头碰头。里面每一处的伸缩仍然只有千分之几，可是各处转过的角很大。

这时候的办法是跟着尺子走，每一小段各取自己的坐标轴。[梁的弯曲与扭转](lesson:physics.continuum-mechanics.beam-bending)就这样做。

## 几何图像

![三幅图并排。左图是一块果冻的侧面：虚线是原来的正方形，实线是推歪以后，底边不动，顶边往右挪，两条对角线一条变长、一条变短。中图是只拉压的一份：正方形沿左下到右上的对角线拉长，沿另一条压短，变成菱形。右图是只转的一份：正方形样子不变，顺时针转过一个小角。左图和中图之间写着等号，中图和右图之间写着加号。](shear-split.svg)

推歪一块果冻，等于沿对角线一拉一压，再转一点。图上把歪的角放大到了$0.3$弧度，真的只有$0.01$。中间那幅记进:term[应变]{id="physics.continuum-mechanics.strain-tensor"}，右边那幅不记。

![三个小方块并排，虚线是原样，实线是变形以后，蓝色箭头是受的力。左边四面受压，方块均匀缩小，下面写着「大小变，样子不变」和 K。中间上下两面、左右两面都被顺着面搓，方块变成菱形，写着「样子变，大小不变」和 μ。右边左右两面往外拉，方块变长变扁，写着「两样都变一点」和 E。](three-blocks.svg)

三个常数，各抵抗一种变化。变形都放大了许多。拉的那一个，既胀大又走样，所以$E$是由$K$和$\mu$合成的。

## 例题

### 例 1　钢丝的体积

回到开头的问题。把钢丝拉长千分之一，它的体积变了几分之几？要是有一种材料，怎么拉体积都不变，它的:term[泊松比]{id="physics.continuum-mechanics.poissons-ratio"}是多少？

**为什么想到这么做**：体积变化看应变的迹。拉一根杆，三个主方向上的伸长都知道：顺着杆是$\varepsilon$，横着的两个方向都是$-\nu\varepsilon$。

**推导**：迹是

$$
\operatorname{tr}e=\varepsilon-\nu\varepsilon-\nu\varepsilon=(1-2\nu)\varepsilon .
$$

钢取${\nu=0.29}$，${1-2\nu=0.42}$。拉长千分之一，体积大万分之$4.2$。

体积怎么拉都不变，就要${1-2\nu=0}$，${\nu=\frac12}$。由泊松比的范围，满足条件的真材料只能靠近它，碰不到它。${\nu=\frac12}$相当于$K$无穷大，是「完全压不动」的理想情形。

所以开头的答案是变大。细下去的那一点，只抵掉了一半多。原子被拉开以后，旁边的并没有完全挤过来补上，钢丝的密度小了万分之四。

误差有多大：丢掉的二次项和$\varepsilon^2$同量级，是百万分之一。更大的误差在$\nu$，换一种钢，结果就能差到一成。

### 例 2　不留缝的铁轨

老火车一路哐当哐当，是因为两根铁轨之间留着缝，夏天好让它伸长。现在的铁路把轨焊成一整根，几十公里不留缝。那伸长的一截去哪里了？

设焊好、锁紧的那天，轨里没有应力。后来轨温高了 40 度。钢每热 1 度，不拦它，每米就伸长$1.15\times10^{-5}$米。取${E=200}$吉帕，${\nu=0.29}$，一根轨的截面积$76.7$平方厘米。

求轨里的应力、一根轨上压着多少力、轨横着胀了几分之几。

**为什么想到这么做**：热胀和受力各使轨伸缩一份，很小的形变可以相加。枕木和石子拽着轨，不许它顺着长变。所以顺着轨，两份加起来是零。轨的顶面、侧面空着，横着没有应力。

**推导**：不拦它，每个方向都伸长

$$
1.15\times10^{-5}\times40=4.6\times10^{-4} .
$$

也就是每公里 46 厘米。拦住它，顺着轨的应力$\sigma$要正好抵掉这一份：

$$
\frac\sigma E+4.6\times10^{-4}=0,\qquad\sigma=-2\times10^{11}\times4.6\times10^{-4}\,\text{帕}=-92\,\text{兆帕} .
$$

负号是压。乘上截面积，

$$
9.2\times10^7\times7.67\times10^{-3}\,\text{牛}\approx7.1\times10^5\,\text{牛} ,
$$

约合 72 吨重。横着的两个方向，热胀一份，被顺着轨的压力挤出来一份：

$$
4.6\times10^{-4}+\frac{0.29\times9.2\times10^7}{2\times10^{11}}=5.9\times10^{-4} .
$$

伸长的一截哪里也没有去，它变成了压力。轨顺着长一动不动，里面却压着 72 吨。横着没有人拦，反而比自由热胀时更粗一点。

一整根轨有几十公里，力却和长短没有关系。10 米长的一段，两头卡死，也是 72 吨。冬天冷下来，压就变成拉。所以焊轨要挑一个不冷不热的温度锁紧，两边都留有余地。

这里把轨看成完全动不了，两头靠近伸缩接头的一段不算。92 兆帕离钢屈服的几百兆帕还远。可是细长的东西受压，不等压坏就可能先往旁边拱出去，见[压杆失稳](lesson:physics.continuum-mechanics.euler-buckling#def-buckling)。

## 常见误区

- 「拉长了多少，就细掉多少，体积不变。」那要${\nu=\frac12}$。橡皮很接近，钢差得远，玻璃更远。
- 「位移的导数不是零，就是变形了。」整块转过一个小角，导数也不是零。要看对称的那一半。
- 「这个方向没有伸缩，这个方向就没有应力。」夏天的铁轨顺着长一点没有变，里面压着 92 兆帕。反过来，它横着胀了，横着却没有应力。
- 「:term[杨氏模量]{id="physics.continuum-mechanics.youngs-modulus"}大，就结实。」它只管变形的多少。玻璃的$E$和铝差不多，一个一敲就碎，一个能敲成薄片。
- 「$e_{xy}$就是直角歪掉的角。」它是一半。拿歪角去乘$2\mu$，:term[切应力]{id="physics.continuum-mechanics.shear-stress"}就多算了一倍。
