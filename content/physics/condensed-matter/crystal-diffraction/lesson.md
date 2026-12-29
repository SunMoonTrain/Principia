---
id: physics.condensed-matter.crystal-diffraction
title: |
  晶体衍射与倒格子
goal: |
  会用倒格子写出晶体衍射的条件，并由斑点或圆环的位置和强弱判断原子怎样排。
prerequisites: [physics.quantum-mechanics.born-approximation, math.linear-algebra.dual-space, physics.optics.diffraction-gratings]
minutes: 130
summary: |
  斑点的位置看点阵，强弱看一格里装了什么原子。
status: reviewed
---

## 这一节要回答的问题

2012 年 10 月，好奇号火星车铲起一小撮土，筛细，拿 X 射线（X-ray）照了一夜又一夜。探测器上出现几圈明暗不同的环。

地球上的人看完说：这里面有长石、辉石、橄榄石，像夏威夷的火山土。没有人摸过这撮土，也没有人看见里面的一个原子。

几圈环，凭什么认得出矿物？

## 讲解

### 先照一块纱布

原子太小，先拿看得见的东西练手。细纱布上，纱线横竖交错，留下一片整齐的小孔。拿一支绿激光笔照它，远处的墙上不是一个光点，是一片方格子的亮点。

设相邻两个孔隔$0.20\,\mathrm{mm}$，墙在$3.0\,\mathrm m$外，光的波长是$532\,\mathrm{nm}$。每个孔往外发出一份光。把一个孔取作原点，另一个孔在$\vb R$处，到墙上同一点，两份光走的路不一样长。

[玻恩近似](lesson:physics.quantum-mechanics.born-approximation)那一节算过这个差。射来的波矢是$\vb k_0$，飞走的是$\vb k$，${\vb q=\vb k-\vb k_0}$叫作动量转移（momentum transfer）。从$\vb R$出来的那一份，相位多出${-\vb q\cdot\vb R}$。

所有的孔要同相，每个$\vb q\cdot\vb R$就都得是$2\pi$的整数倍。横着走一格是$\vb a_1$，竖着走一格是$\vb a_2$。孔的位置是${\vb R=n_1\vb a_1+n_2\vb a_2}$，$n_1$、$n_2$是整数。只要走一格的两个相位都对，走几格都对：

$$
\vb q\cdot\vb a_1=2\pi m_1,\qquad \vb q\cdot\vb a_2=2\pi m_2 ,
$$

$m_1$、$m_2$是整数。偏开的角度很小时，墙上离正中$x$远的地方，${q\approx\frac{2\pi}\lambda\cdot\frac xL}$，$L$是墙的距离。所以横竖两个方向上，亮点的间隔都是

$$
\frac{\lambda L}{0.20\,\mathrm{mm}}=\frac{532\times10^{-9}\times3.0}{0.20\times10^{-3}}\,\mathrm m\approx8.0\,\mathrm{mm} .
$$

这不过是横竖两块衍射光栅（diffraction grating）叠在一起。孔越密，亮点隔得越开。

现在捏住纱布的一角，斜着扯。横的纱线没有动，竖的纱线往右倒了。取${\vb a_1=(0.20,0)}$，${\vb a_2=(0.10,0.20)}$，单位是毫米。把两个条件写开，

$$
0.20\,q_x=2\pi m_1,\qquad 0.10\,q_x+0.20\,q_y=2\pi m_2 .
$$

先取${m_1=1}$、${m_2=0}$，记作甲，得${\vb q=2\pi(5,-2.5)\,\mathrm{mm^{-1}}}$。这个亮点往右$8.0\,\mathrm{mm}$、往下$4.0\,\mathrm{mm}$。再取${m_1=0}$、${m_2=1}$，记作乙，得${\vb q=2\pi(0,5)\,\mathrm{mm^{-1}}}$。这个亮点正好往上$8.0\,\mathrm{mm}$。

纱布上倒下去的是竖的一组，墙上竖着的一列亮点却一动不动。纱布上没有动的是横的一组，墙上横着的一排反倒往下斜了。

![左右两幅，都是斜的格子。左幅是扯斜的纱布上的小孔，a1 水平向右，a2 往右上方斜。右幅是墙上的亮点，b1 往右下方斜，b2 竖直向上。b1 和 a2 垂直，b2 和 a1 垂直。b1 就是正文里的甲，b2 是乙](oblique.svg)

原因就写在条件里。甲的$\vb q$和$\vb a_2$的点积是 0，所以它垂直于$\vb a_2$。乙的$\vb q$垂直于$\vb a_1$。

墙上也是一张格子，不过是一张反着来的。纱布上密的，墙上疏。纱布上往这边倒，墙上往那边斜。晶体做的是同一件事，只是孔换成了原子，再加上第三个方向。

### 点阵和一格里的东西

::anchor{id="def-lattice"}
取空间里三个线性无关的矢量$\vb a_1$、$\vb a_2$、$\vb a_3$。$n_1$、$n_2$、$n_3$取遍全部整数，${\vb R=n_1\vb a_1+n_2\vb a_2+n_3\vb a_3}$给出的点的全体叫作一个:term[点阵]{id="physics.condensed-matter.lattice"}（lattice）。每个$\vb R$叫作一个格矢（lattice vector）。在平面里只取两个矢量，规定相同。

读法：站在任何一个格点上往四周看，景象都一模一样。为什么这样定义：晶体的要紧处是重复。这里先记下挪哪些矢量会和原来重合，还没有说重复的是什么。

边界情况：排得整齐，不等于是点阵。下图是蜂窝，石墨的一层碳原子就这样排。实心点往上有一个邻居，空心点往上没有。站在两种点上看见的不一样，所以全体的点合起来不是点阵。

![蜂窝的一片。实心点和空心点交错，每个点有三个邻居。实心点的三个邻居在正上方、左下方、右下方，空心点的三个邻居在正下方、左上方、右上方。a1 水平向右，a2 往右上方，都从一个实心点指到另一个实心点。阴影的平行四边形以 a1、a2 为边，里面有一个实心点和一个空心点](honeycomb.svg)

可是实心点自己是一个点阵，每个实心点再带上一个空心点，整个蜂窝就有了。

所以晶体要分两步说：**一个点阵，加上每个格点带着的一组原子**。

::anchor{id="def-primitive-cell"}
设点阵由$\vb a_1$、$\vb a_2$、$\vb a_3$给出。空间的一块区域，挪过全部格矢以后，正好不重不漏地铺满整个空间，边界上的重合不计，就叫作一个:term[原胞]{id="physics.condensed-matter.primitive-cell"}（primitive cell）。以这三个矢量为棱的平行六面体是一个原胞，每个原胞的体积都是${V_{\mathrm c}=|\vb a_1\cdot(\vb a_2\times\vb a_3)|}$。

读法：一个原胞摊到一个格点。为什么要它：晶体有几格、一格有几个原子，都照它来数。蜂窝的一个原胞里有两个碳原子。

边界情况：原胞的形状不唯一。同一个点阵换别的矢量来写，棱长、夹角会变，体积不变。平面上哪些换法给出同一个点阵，见[坐标与基变换](lesson:math.linear-algebra.change-of-basis)的第 6 题。

许多金属的点阵比最简单的立方多几个点。下面两种最常见。

::anchor{id="def-cubic-lattices"}
取边长是$a$的立方体，一块挨一块铺满空间，$a$叫作晶格常数（lattice constant）。格点只在立方体的顶点上，叫作简单立方（simple cubic）点阵。在每个立方体的正中心再添一个格点，叫作:term[体心立方]{id="physics.condensed-matter.body-centered-cubic"}（body-centered cubic）点阵。改在每个面的中心各添一个，叫作:term[面心立方]{id="physics.condensed-matter.face-centered-cubic"}（face-centered cubic）点阵。

读法：每个顶点由八个立方体分，每个面心由两个分。所以一个立方体摊到的格点，三种依次是 1 个、2 个、4 个。

为什么这样叫：体心、面心的平行六面体原胞是歪的，看不出立方的对称。人们宁可用大一些的立方体来说话，叫它晶胞（conventional cell），里面不止一个格点。

边界情况：它们真的是点阵。体心的格点由${\frac a2(-1,1,1)}$、${\frac a2(1,-1,1)}$、${\frac a2(1,1,-1)}$三个矢量给出，从中心看出去和从顶点看出去一样。中心和顶点上是两种原子时，格点只剩下顶点，又是简单立方了。

### X 射线看见的是电子

X 射线照到原子上，推着电子抖，电子就往四周发出同样频率的波。电子在哪里密，哪里发出的就强。

各处发出的波，相位差还是$-\vb q\cdot\vb r$。加起来，往$\vb k$方向的总振幅正比于

$$
A(\vb q)=\iiint\rho(\vb r)\,e^{-i\vb q\cdot\vb r}\,\dd^3r ,
$$

$\rho$是电子的数密度。这是一个傅里叶变换（Fourier transform），和电子打在电荷上的那条[形状因子定理](lesson:physics.quantum-mechanics.born-approximation#thm-form-factor)是同一种算法。中子（neutron）打在晶体上，则由各个原子核发出波，每个核是一个点。

写下这个式子时，已经略去了几样。要紧的有三样，后面都这样算：

- 散射很弱，波在晶体里至多散射一次。小晶粒里这样算很好。大块完美的晶体，波来回散射许多次，强的斑点就算不准了。
- 原子钉在原位不动。真的原子在抖，斑点因此变暗，见这一节的末尾。
- 散射是弹性的，${|\vb k|=|\vb k_0|=\frac{2\pi}\lambda}$。有一部分 X 射线会改变波长，它们彼此不相干，只铺成一片底子。

晶体的$\rho$是一格一格重复的。把一格里的和、各格之间的和分开做，

$$
A(\vb q)=\Bigl(\sum_{\vb R}e^{-i\vb q\cdot\vb R}\Bigr)\iiint_{\text{一格}}\rho(\vb r)\,e^{-i\vb q\cdot\vb r}\,\dd^3r .
$$

前一个因子只管:term[点阵]{id="physics.condensed-matter.lattice"}，后一个因子只管一格里装了什么。这一节剩下的事，就是把这两个因子各看明白。

### 把全部格点加起来

::anchor{id="thm-lattice-sum"}
**定理（格点求和）**　设晶体有$N_1\times N_2\times N_3$格，格矢是${\vb R=n_1\vb a_1+n_2\vb a_2+n_3\vb a_3}$，每个$n_i$从 0 取到$N_i-1$，${N_i\ge2}$，总格数${N=N_1N_2N_3}$。记${\phi_i=\vb q\cdot\vb a_i}$。那么${\Bigl|\sum_{\vb R}e^{-i\vb q\cdot\vb R}\Bigr|=\prod_{i=1}^3\Bigl|\frac{\sin(N_i\phi_i/2)}{\sin(\phi_i/2)}\Bigr|}$，分母是 0 的因子取$N_i$。它至多是$N$，等于$N$当且仅当三个$\phi_i$都是$2\pi$的整数倍。

:::proof
**证明**：指数拆开，和就拆成三个等比数列之积：

$$
\sum_{\vb R}e^{-i\vb q\cdot\vb R}=\prod_{i=1}^3\Bigl(\sum_{n=0}^{N_i-1}e^{-in\phi_i}\Bigr) .
$$

每一个的模，和[多缝衍射](lesson:physics.optics.diffraction-gratings#thm-n-slit)里的一样，是$\Bigl|\frac{\sin(N_i\phi_i/2)}{\sin(\phi_i/2)}\Bigr|$。

它是$N_i$个长为 1 的复数之和，模至多是$N_i$。等于$N_i$时，这些复数必须全部同向。前两个是 1 和$e^{-i\phi_i}$，同向就要$\phi_i$是$2\pi$的整数倍。反过来，$\phi_i$是$2\pi$的整数倍时，每一项都是 1。

三个因子都到顶，积才是$N$。
:::

读法：每个方向都像一块光栅。三块光栅同时到了主极大，全部格点才齐心。

再看它有多尖。从这样的$\vb q$出发，只把一个$\phi_i$挪开$\frac{2\pi}{N_i}$，和就掉到 0。一微米大的晶粒，每边有几千格，相位差千分之一圈就看不见了。

峰的高度是$N$，光强是$N^2$。峰的宽度在三个方向上都是格数分之一，合起来是$\frac1N$。所以一个斑点收到的总能量正比于$N$，也就是晶体的大小。

### 倒格子

三个$\vb q\cdot\vb a_i$都是$2\pi$的整数倍时，每个$\vb q\cdot\vb R$也都是。这样的$\vb q$值得单独起名。

::anchor{id="def-reciprocal-lattice"}
设有一个点阵。矢量$\vb G$若对这个点阵的每个格矢$\vb R$，都使$\vb G\cdot\vb R$是$2\pi$的整数倍，就叫作一个倒格矢（reciprocal lattice vector）。全部倒格矢组成的集合，叫作这个点阵的:term[倒格子]{id="physics.condensed-matter.reciprocal-lattice"}（reciprocal lattice）。

读法：倒格矢是一种平面波$e^{i\vb G\cdot\vb r}$的波矢，这种波挪过每个格矢都和自己重合。它的单位是长度的倒数。

为什么这样定义：全部格点要同相，$\vb q$就得是这样的矢量，不多也不少。

边界情况：0 总是倒格矢，它对应没有偏开的光。倒格子只由点阵决定，和选哪三个$\vb a_i$、一格里装了什么都无关。蜂窝的倒格子，照实心点那个点阵来求。

怎样求出来？除去$2\pi$，点积要是整数，自然想到[对偶基](lesson:math.linear-algebra.dual-space#def-dual-basis)（dual basis）：三个函数，各在一个$\vb a_i$上取 1，在另两个上取 0。这里要矢量，用点积来写，再乘上$2\pi$。

::anchor{id="thm-reciprocal-basis"}
**定理（倒格子的基）**　设点阵由$\vb a_1$、$\vb a_2$、$\vb a_3$给出。满足${\vb a_i\cdot\vb b_i=2\pi}$、${\vb a_i\cdot\vb b_j=0}$（${i\ne j}$）的三个矢量存在而且唯一，是${\vb b_1=\frac{2\pi\,\vb a_2\times\vb a_3}{\vb a_1\cdot(\vb a_2\times\vb a_3)}}$，$\vb b_2$、$\vb b_3$把下标 1、2、3 依次轮换得到。倒格子就是${\vb G=h\vb b_1+k\vb b_2+l\vb b_3}$的全体，$h$、$k$、$l$取遍整数，所以它自己也是一个点阵。

:::proof
**证明**：叉积$\vb a_2\times\vb a_3$垂直于$\vb a_2$和$\vb a_3$。除以写出的分母，它和$\vb a_1$的点积就是$2\pi$。所以$\vb b_1$合格，另外两个一样。一个矢量和三个线性无关的矢量的点积都给定，它就定了，所以唯一。

这三个矢量也线性无关。设${c_1\vb b_1+c_2\vb b_2+c_3\vb b_3=0}$，和$\vb a_i$作点积，得${2\pi c_i=0}$。于是任何矢量都能写成${\vb q=h\vb b_1+k\vb b_2+l\vb b_3}$，系数先当作实数。

$\vb q$和三个$\vb a_i$作点积，依次得到${2\pi h,\ 2\pi k,\ 2\pi l}$。$\vb q$是倒格矢时，它们都是$2\pi$的整数倍，所以三个系数是整数。

反过来，设它们是整数，格矢是${\vb R=n_1\vb a_1+n_2\vb a_2+n_3\vb a_3}$。这时${\vb q\cdot\vb R=2\pi(hn_1+kn_2+ln_3)}$，是$2\pi$的整数倍。
:::

读法：$\vb b_1$垂直于另外两条棱$\vb a_2$和$\vb a_3$。整个点阵放大一倍，三个$\vb b_i$都缩短一半。

平面里的点阵照样求，只是$\vb b_1$、$\vb b_2$也留在这个平面里。沿垂直方向，单独一层对$\vb q$没有要求。

回头看扯斜的纱布，$\vb b_1$垂直于${\vb a_2=(0.10,0.20)}$。它和${\vb a_1=(0.20,0)}$的点积是$2\pi$，只能是${2\pi(5,-2.5)\,\mathrm{mm^{-1}}}$，正是甲。$\vb b_2$同样求，是乙。亮点往反方向斜，就是这个「垂直」。

最简单的例子是简单立方，${\vb a_i}$是边长$a$的立方体的三条棱。这时$\vb b_i$沿同一方向，长$\frac{2\pi}a$，

$$
\vb G=\frac{2\pi}a(h,k,l),\qquad |\vb G|=\frac{2\pi}a\sqrt{h^2+k^2+l^2} .
$$

倒格子一格有多大？

::anchor{id="thm-reciprocal-volume"}
**定理（倒格子一格的体积）**　设点阵的原胞体积是$V_{\mathrm c}$，$\vb b_1$、$\vb b_2$、$\vb b_3$是[倒格子的基](lesson:physics.condensed-matter.crystal-diffraction#thm-reciprocal-basis)。那么${|\vb b_1\cdot(\vb b_2\times\vb b_3)|=\frac{(2\pi)^3}{V_{\mathrm c}}}$。倒格子的倒格子，就是原来的点阵。

:::proof
**证明**：三个$\vb a_i$排成三行，得到矩阵$A$。三个$\vb b_j$排成三列，得到矩阵$B$。定义它们的式子就是${AB=2\pi I}$。取行列式，${\det A\det B=(2\pi)^3}$，两个行列式的绝对值正是两个体积。

条件${\vb a_i\cdot\vb b_i=2\pi}$、${\vb a_i\cdot\vb b_j=0}$里，两组矢量的地位相同。所以由$\vb b_j$再求一次，得到的就是$\vb a_i$。
:::

读法：格点排得越密，倒格子越疏。知道了倒格子，点阵也就全知道了。

### 斑点只在倒格子上

::anchor{id="thm-laue-condition"}
**定理（:term[劳厄条件]{id="physics.condensed-matter.laue-condition"}，Laue condition）**　设一块大晶体，每个方向上的格数都很多，原子固定不动，波至多散射一次，散射是弹性的。射来的波矢是$\vb k_0$，飞走的是$\vb k$。只有${\vb k-\vb k_0}$等于一个倒格矢$\vb G$时，各格散射的波才同相，这个方向上才可能有强的斑点。

这就是[格点求和](lesson:physics.condensed-matter.crystal-diffraction#thm-lattice-sum)那条定理的另一种说法。晶体总是有限大的，所以「等于」允许差一点，差的量级是:term[倒格子]{id="physics.condensed-matter.reciprocal-lattice"}的一格除以这个方向上的格数。1912 年，劳厄（Max von Laue）写出的是三个式子，${\vb q\cdot\vb a_i}$各等于$2\pi$乘一个整数。

读法：在这个模型里，晶体只交换这几种动量，别的一概不要。中子也是这样，弹性散射时，它的动量只能改变$\hbar\vb G$，晶体接住相反的一份。[量子力学里的对称性](lesson:physics.quantum-mechanics.symmetries)第 8 题里，慢中子穿过晶体，动量只能改变几个特定的值，指的就是它们。

这里比光栅挑剔得多。一块光栅只提一个要求，方向里总有合格的。晶体提三个要求，飞走的方向却只有两个数可以选。所以波长和格子差不多大时，随便摆一块晶体，往往一个斑点也没有。

办法有三种，都是再添一点自由：

- 波长不挑，各种都有。每个倒格矢各自从里面选出合用的一种。
- 波长只有一种，把晶体慢慢转，转到合用的角度，斑点就闪一下。
- 波长只有一种，把晶体磨成粉，各种朝向都有。火星车用的是这一种，后面细讲。

### 一层一层的原子面

同一件事，1912 年 11 月，22 岁的布拉格（William Lawrence Bragg）换了一种看法。他把斑点看成原子面的反射。

::anchor{id="def-lattice-planes"}
设$\vb G_0$是倒格矢，${\vb G_0\ne0}$，而且同方向的倒格矢里它最短。满足${\vb G_0\cdot\vb r=2\pi m}$（$m$是整数）的平面，合起来叫作点阵的一族:term[晶面]{id="physics.condensed-matter.lattice-planes"}（lattice planes）。它们垂直于$\vb G_0$，相邻两层隔${d=\frac{2\pi}{|\vb G_0|}}$。

读法：每个格点都落在这族平面的某一层上，因为$\vb G_0\cdot\vb R$总是$2\pi$的整数倍。每一层上也都有格点。所以$\vb G_0$最短时，没有哪一层是空的。

为什么这样定义：一支箭头，就把一族平面的朝向和疏密都说全了。$\vb G_0$越长，层排得越密。

边界情况：沿同一方向取$2\vb G_0$，平面密一倍，隔一层就空一层，不算晶面，它在衍射里仍有自己的位置。立方的晶体，体心、面心的也算在内，习惯当作照立方体重复的来编号。${\vb G=\frac{2\pi}a(h,k,l)}$对应的面写成$(hkl)$，间距是

$$
d_{hkl}=\frac a{\sqrt{h^2+k^2+l^2}} .
$$

体心、面心时，这样算的两层中间可能还夹着一层。三个数的来历，[对偶空间与对偶基](lesson:math.linear-algebra.dual-space)的第 7 题讲过。

::anchor{id="thm-bragg"}
**定理（:term[布拉格定律]{id="physics.condensed-matter.braggs-law"}，Bragg's law）**　设${|\vb k|=|\vb k_0|=\frac{2\pi}\lambda}$，一族晶面的间距是$d$，$\vb G_0$是垂直于它们的最短的倒格矢，$n$是正整数。那么${\vb k-\vb k_0=n\vb G_0}$或${-n\vb G_0}$，当且仅当$\vb k$是$\vb k_0$照着这族晶面反射的方向，而且${2d\sin\theta=n\lambda}$，$\theta$是$\vb k_0$和晶面的夹角。

:::proof
**证明**：$\vb k$和$\vb k_0$一样长，它们之差$\vb q$垂直于两者夹角的平分面。所以$\vb q$沿着$\vb G_0$的直线，就等于说这族晶面正好平分两支波矢的夹角，也就是反射。

反射时，$\vb k_0$垂直于晶面的分量反号，平行的分量不变。所以${|\vb q|=2|\vb k_0|\sin\theta=\frac{4\pi\sin\theta}\lambda}$。

它等于${n|\vb G_0|=\frac{2\pi n}d}$，约去$2\pi$，就是${2d\sin\theta=n\lambda}$。
:::

读法：相邻两层反射的光，路程差是$2d\sin\theta$，等于整数个波长时同相。这里从头到尾没有用到「镜子」，反射是由点阵推出来的。

真的镜子什么角度都反射。晶面只在几个角度上反射，而且挑波长。

这里有一个最容易弄错的 2。光偏开原来的方向，转过的角是$2\theta$，不是$\theta$。衍射仪上读的多半是$2\theta$，这一节的角度都写明是哪一个。

第$n$级反射，也可以说成倒格矢$n\vb G_0$的一级反射。以后就这样说：每个倒格矢管一级反射，${d=\frac{2\pi}{|\vb G|}}$，${2d\sin\theta=\lambda}$。波长各种都有时，一个斑点里可以叠着好几级，各用各的波长。

1913 年，布拉格用钯靶的 X 射线照氯化钾的三种面。它们是立方体的面$(100)$，切去棱的面$(110)$，切去角的面$(111)$。光和面的夹角依次是$5.22^\circ$、$7.30^\circ$、$9.05^\circ$。波长是同一个，所以$\sin\theta$之比就是$\frac1d$之比：

$$
\sin5.22^\circ:\sin7.30^\circ:\sin9.05^\circ\approx1:1.40:1.73 .
$$

简单立方该是${1:\sqrt2:\sqrt3}$，也就是${1:1.41:1.73}$。在 X 射线看来，氯化钾就是简单立方。它其实有两种离子，为什么看不出来，见第 2 题。

### 一格里装了什么

:term[点阵]{id="physics.condensed-matter.lattice"}说了哪里可以有斑点。那里到底亮不亮，要看另一个因子。

::anchor{id="def-structure-factor"}
设一格里有$p$个原子，第$j$个在$\vb r_j$处，从这一格的格点量起。$f_j$是第$j$个原子单独散射的振幅，叫作原子形状因子（atomic form factor）。对倒格矢$\vb G$，${S(\vb G)=\sum_{j=1}^pf_j\,e^{-i\vb G\cdot\vb r_j}}$叫作:term[结构因子]{id="physics.condensed-matter.structure-factor"}（structure factor）。这一级反射的强弱，由$|S(\vb G)|^2$决定。

读法：一格里的几个原子各发一份波，$S$是合起来的那一份。${S=0}$时，位置虽然合格，却没有这一级反射。

$f_j$是多少，要看拿什么去照。X 射线看电子，$f_j$是这个原子的电子数密度的傅里叶变换。${|\vb G|}$很小时它就是电子数，$|\vb G|$变大时慢慢变小，因为原子不是一个点。

中子看原子核。核比中子的波长小得多，$f_j$是一个不随方向变的数，叫作:term[散射长度]{id="physics.quantum-mechanics.scattering-length"}（scattering length）。各种核的散射长度大小不一，和电子数没有关系。有磁性的原子[还要另算](lesson:physics.condensed-matter.spin-waves#thm-magnetic-scattering)。

边界情况：换一个格点作起点，$S$只乘上一个长为 1 的复数，$|S|^2$不变。把一格取大一倍也可以，多出来的倒格矢上，$S$会自己变成 0。

最后一句值得算一遍。:term[体心立方]{id="physics.condensed-matter.body-centered-cubic"}可以照:term[原胞]{id="physics.condensed-matter.primitive-cell"}算，也可以照立方体算，立方体的一格里有两个格点。

::anchor{id="thm-bcc-extinction"}
**定理（体心的消光）**　设晶体照边长$a$的立方体重复，每个立方体里有两个原子，一个在顶点，一个在正中心，${\vb G=\frac{2\pi}a(h,k,l)}$。那么${S=f_1+(-1)^{h+k+l}f_2}$。两个原子相同时，${h+k+l}$是奇数的反射全部消失，偶数的${S=2f_1}$。

:::proof
**证明**：第一个原子在${(0,0,0)}$，相位是 0。第二个在${\frac a2(1,1,1)}$，${\vb G\cdot\vb r_2=\pi(h+k+l)}$，${e^{-i\pi(h+k+l)}=(-1)^{h+k+l}}$。相加就是要证的式子。
:::

读法：$(100)$的一级反射里，隔$a$的两层原子同相，正中间却还夹着一层，路程差正好是半个波长。那一层和它们一样强，就全部抵消了。

把一格取大，得到的倒格矢多了一倍。多出来的那一半，正好是消失的那一半。剩下的点，三个数全是偶数，或者两奇一偶。全偶的排成边长$\frac{4\pi}a$的立方体，两奇一偶的在各个面的中心，合起来是:term[面心立方]{id="physics.condensed-matter.face-centered-cubic"}。

晶体自己是面心立方时缺哪些，照样算，见第 8 题。

边界情况：$f_1$、$f_2$不相等时，这些反射还在，只是强弱变了。氯化铯就是这样，顶点是氯，中心是铯，X 射线下它们变弱。反过来，这些反射没有了，只说明两份散射一样强，不能断定是同一种原子。

由此看出两件事的分工。**斑点的位置看点阵，强弱看格子里装了什么。**

### 磨成粉，斑点变成环

火星土里的矿物是细碎的晶粒，朝向乱七八糟。乱反而省事。

::anchor{id="thm-powder-rings"}
**定理（粉末的圆环）**　设晶粒很多，各种朝向都有，X 射线只有一种波长$\lambda$，散射满足[劳厄条件](lesson:physics.condensed-matter.crystal-diffraction#thm-laue-condition)那条定理的假设。那么每一种长度的倒格矢$\vb G$，只要${\frac{\lambda|\vb G|}{4\pi}<1}$，而且${S(\vb G)\ne0}$，就给出一圈光。它和射来的方向都成同一个角$2\theta$，${\sin\theta=\frac{\lambda|\vb G|}{4\pi}}$。照边长$a$的立方体重复的晶体，${\sin^2\theta=\frac{\lambda^2}{4a^2}(h^2+k^2+l^2)}$。

:::proof
**证明**：晶粒转来转去，$\vb G$就指向各个方向，长度不变。${|\vb k_0+\vb G|=|\vb k_0|}$展开是${2\vb k_0\cdot\vb G=-|\vb G|^2}$。这就定下了两者的夹角。所以合格的$\vb G$绕着$\vb k_0$转成一圈，飞走的方向也跟着转成一圈。

${|\vb G|=2|\vb k_0|\sin\theta=\frac{4\pi}\lambda\sin\theta}$，就是${\sin\theta}$的式子。立方的，${|\vb G|=\frac{2\pi}a\sqrt{h^2+k^2+l^2}}$，代进去再平方。
:::

读法：不用管晶粒朝哪边，每个面间距自己画一圈。底片垂直于光束、离样品$L$远时，圈的半径是${L\tan2\theta}$（${2\theta<90^\circ}$）。

为什么好用：立方的晶体，各圈的$\sin^2\theta$之比是整数之比，不用先知道$\lambda$和$a$。排法不同，哪些整数在、哪些不在也不同。

丢掉了什么：方向全丢了，只剩长度。$(333)$和$(511)$的平方和都是 27，两圈就叠成一圈。一圈有多亮，除了$|S|^2$，还要乘上有几个倒格矢是这个长度，再乘一个只看角度的因子。立方晶体里，$(100)$这样的有 6 个，$(111)$这样的有 8 个。

1916 年，德拜（Peter Debye）和谢勒（Paul Scherrer）在德国发表了这个办法。赫尔（Albert Hull）在美国独立做了出来，打仗期间看不到德国的杂志，战后才知道有人早了几个月。

### 倒格子的一格

后面几节要让电子在晶体里走，常要问一件事：哪些波矢$\vb k_0$会被晶体衍射？

::anchor{id="def-brillouin-zone"}
倒格子所在的空间里，到原点的距离不大于到其余每个倒格点的距离，这样的点的全体叫作这个点阵的第一:term[布里渊区]{id="physics.condensed-matter.brillouin-zone"}（Brillouin zone），下面就叫布里渊区。

读法：谁离原点最近，谁就归原点管。为什么这样定义：平行六面体的一格有许多取法，歪歪斜斜。这样取出来的只有一种，点阵有什么对称，它就有什么对称。

它有多大：每个点都归离它最近的倒格点管。所以这一块挪过全部倒格矢，正好铺满整个空间，边界上的重合不计。于是它也是倒格子的一个:term[原胞]{id="physics.condensed-matter.primitive-cell"}，体积是$\frac{(2\pi)^3}{V_{\mathrm c}}$。

边界情况：一维的点阵每格长$a$，它就是从$-\frac\pi a$到$\frac\pi a$的一段。边界上的点到两个以上的倒格点一样远，相差一个倒格矢的两点都算在内，数数目时只留一个。

::anchor{id="thm-zone-boundary"}
**定理（衍射和垂直平分面）**　设$\vb G$是不为 0 的倒格矢。波矢$\vb k_0$加上$\vb G$以后长度不变，当且仅当$\vb k_0$的终点落在原点和$-\vb G$的垂直平分面上。

:::proof
**证明**：${|\vb k_0+\vb G|=|\vb k_0-(-\vb G)|}$，是$\vb k_0$的终点到倒格点$-\vb G$的距离。它等于$|\vb k_0|$，就是到原点和到$-\vb G$一样远。
:::

读法：布里渊区里面的波矢，离原点比离别的倒格点都近，一个衍射条件也不满足。所以波矢够短的波，什么也碰不到，直直穿过去。从里面往外长，第一次碰到边界，就至少满足一个。

电子在晶体里也是波，走到这些面上就被衍射回来。电子的:term[能隙]{id="physics.quantum-mechanics.band-gap"}（band gap）也开在这些面上，这是[周期势与能带](lesson:physics.quantum-mechanics.band-structure)里的事，那里讲的是一维的情形。

### 算得有多准

这一节的模型，哪里可靠，哪里不可靠，分开说：

- 斑点的位置最可靠。它只看波长和:term[点阵]{id="physics.condensed-matter.lattice"}，和$f$是多少无关。好的衍射仪量晶格常数，能准到十万分之几。
- 斑点的强弱差一些。原子在抖，$|\vb G|$越大的斑点被削弱得越多。抖动会不会把斑点抖糊，留给[晶格振动与声子](lesson:physics.condensed-matter.phonons)那一节。
- 相位量不到。底片只记下$|S|^2$，要由它倒推原子的位置，得猜，或者另想办法，见[玻恩近似](lesson:physics.quantum-mechanics.born-approximation)的第 8 题。

## 几何图像

![左右两幅。左幅是三层水平的原子面，相邻两层隔 d。两条平行的光从左上方射来，和晶面成 θ 角，一条在第一层反射，一条在第二层反射，都往右上方飞走。从上面的反射点往下面那条光作两条垂线，垂线和反射点之间的两段用粗线画出，每段长 d sin θ。右幅是三支箭头：k0 往右下方，k 往右上方，一样长，尾巴在同一点，夹角是 2θ；q 从 k0 的尖端竖直向上指到 k 的尖端](bragg.svg)

左边是:term[布拉格定律]{id="physics.condensed-matter.braggs-law"}，图上${\theta=30^\circ}$。下面一条光多走两段粗线，一共是$2d\sin\theta$。

右边是同一次反射的三支波矢。射来的和飞走的，夹角是$2\theta$。$\vb q$正好垂直于:term[晶面]{id="physics.condensed-matter.lattice-planes"}。它等于一个倒格矢时，左边的路程差就是一个波长。

![平面里的倒格子，斜的，和第一幅图里墙上的亮点同一个样子。原点周围有六个最近的倒格点，原点和它们连线的垂直平分线围出一个六边形，涂了阴影，这是布里渊区。箭头 k0 从原点指到六边形上面的一条边，箭头 k 从原点指到下面的一条边，两支一样长，差一个竖直向下的倒格矢 G](zone.svg)

这是平面上的:term[布里渊区]{id="physics.condensed-matter.brillouin-zone"}，照扯斜的纱布那张:term[倒格子]{id="physics.condensed-matter.reciprocal-lattice"}画的。$\vb k_0$的终点在上面的边上，加上往下的倒格矢$\vb G$，正好落在下面的边上，长度没有变。这支波会被衍射。

:::anim{component="function-plot"}
range: { x: [0.4, 5.6], y: [0, 1.1] }
functions:
  - expr: "sum(m, 1, 5, ((1 + r*cos(pi*m))/(1 + r))^2*exp(-((x - m)/0.06)^2))"
    label: |
      圆环的强弱
sliders:
  - name: r
    min: 0
    max: 1
    step: 0.05
    default: 0.5
    label: |
      $\frac{f_2}{f_1}$
:::

顶点上是一种原子，正中心是另一种。横轴（图上写作 x）是${h^2+k^2+l^2}$，正比于$\sin^2\theta$，这里只画前五圈。纵轴（图上写作 y）是${|S|^2}$，以${(f_1+f_2)^2}$为 1，没有乘上每圈有几个倒格矢。

把滑块从 0 推到 1，从中心是空的，变到两种原子散射得一样强。奇数的几圈一路变暗，到 1 时全部消失。

## 例题

### 例 1　拿食盐做一把尺子

1913 年，布拉格父子把钯靶的 X 射线照在岩盐劈开的面上。光和这个面的夹角是$5.9^\circ$、$11.85^\circ$、$18.15^\circ$时，反射特别强。这是三种波长，还是同一种波长的三级？

式子${2d\sin\theta=n\lambda}$里，$d$和$\lambda$当时都没有人知道。只有一个式子，怎么定下两个数？已知食盐的密度是$2.17\,\mathrm{g/cm^3}$，每摩尔$58.5\,\mathrm g$，钠和氯像立体的棋盘那样交错。

**为什么想到这么做**：角度只给得出$\frac\lambda d$。要拆开它，得有一个不靠 X 射线的长度。密度说一立方厘米里有多少克，摩尔质量和阿伏伽德罗常量说一克里有多少个原子。两样合起来，就是一个原子占多大地方。

**推导**：先看是不是三级。

$$
\sin5.9^\circ:\sin11.85^\circ:\sin18.15^\circ\approx0.1028:0.2054:0.3115\approx1:2.00:3.03 .
$$

正好是${1:2:3}$，所以是同一种波长的三级。

再求$d$。棋盘上每个离子占一个边长$d$的小立方体，劈开的面就是小立方体的面。每层里钠和氯一样多，相邻两层只是横着错开一格。横着错开，不改变垂直方向上的路程，所以每一层散射得一样强，层和层的间隔就是$d$。

$58.5\,\mathrm g$食盐里有$2N_{\mathrm A}$个离子，体积是$\frac{58.5}{2.17}\,\mathrm{cm^3}$，

$$
d^3=\frac{58.5}{2\times2.17\times6.022\times10^{23}}\,\mathrm{cm^3}\approx2.24\times10^{-23}\,\mathrm{cm^3},\qquad d\approx0.282\,\mathrm{nm} .
$$

最后由第一级得${\lambda=2\times0.282\times\sin5.9^\circ\,\mathrm{nm}\approx0.058\,\mathrm{nm}}$。

他们书里写的是$0.0576\,\mathrm{nm}$，今天的值约是$0.0587\,\mathrm{nm}$。第一级的角度只写到十分之一度，单是这一样，就能差出近$1\%$。

一只天平、一只量筒，再加上一个阿伏伽德罗常量，就量出了 X 射线的波长。有了波长，别的晶体就可以倒过来量。食盐成了一把尺子，刻度是$0.282\,\mathrm{nm}$。

### 例 2　火星土里有什么

好奇号用钴靶的 X 射线，波长$0.1790\,\mathrm{nm}$。照它 2012 年铲的一撮土，每份只有约$0.02\,\mathrm g$，要照好几夜。公布的曲线上，最高的几个峰里有三个，偏转角约是$32.4^\circ$、$34.7^\circ$、$41.5^\circ$。这是从印出来的图上读的，准到约$0.3^\circ$。

下表是几种矿物的面间距，都是比较强的圈。这三个峰各是谁的？

| 矿物 | $d$（$\mathrm{nm}$） |
| --- | --- |
| 斜长石 | 0.321、0.318 |
| 普通辉石 | 0.299 |
| 橄榄石（镁六铁四） | 0.253、0.247 |
| 石英 | 0.334 |
| 方解石 | 0.303、0.229、0.210 |
| 岩盐 | 0.282、0.199 |

**为什么想到这么做**：粉末只留下长度，每一圈给一个$d$。换算成$d$以后，结果和用什么波长、什么仪器无关，可以直接查表。这就是矿物的指纹。

**推导**：由${d=\frac\lambda{2\sin\theta}}$，注意先把偏转角除以 2，

$$
\begin{aligned}
2\theta=32.4^\circ:&\quad d=\frac{0.1790}{2\sin16.2^\circ}\approx0.321\,\mathrm{nm},\\
2\theta=34.7^\circ:&\quad d=\frac{0.1790}{2\sin17.35^\circ}\approx0.300\,\mathrm{nm},\\
2\theta=41.5^\circ:&\quad d=\frac{0.1790}{2\sin20.75^\circ}\approx0.253\,\mathrm{nm} .
\end{aligned}
$$

角度差$0.3^\circ$，合到$d$上约是 0.002 到 0.003 纳米。

第一个合斜长石，表里没有别的够得着。第三个合橄榄石，不过辉石在这附近也有些较弱的圈。

第二个有两家。普通辉石的 0.299 在误差以内，方解石的 0.303 也只差一点点，分不开。一圈环认不出矿物，要看一整套。方解石要是有这么多，0.229 和 0.210 也该露面，在$46^\circ$和$51^\circ$上下。

研究的人就是拿整条曲线去拟合的。结晶的那一部分里，斜长石约占四成，橄榄石约两成，两种辉石合起来近三成。方解石这样的碳酸盐没有认出来。

开头的问题有了答案。每种矿物有自己的:term[点阵]{id="physics.condensed-matter.lattice"}，点阵定下一串面间距，也就是一套半径。几圈环对上一套，就认出一种。

## 常见误区

- 「斑点就是原子的照片，一个斑点是一个原子。」斑点是:term[倒格子]{id="physics.condensed-matter.reciprocal-lattice"}的点。格子越小，斑点反而隔得越开。每个斑点里，都有晶体里全部原子的一份。
- 「蜂窝排得那么整齐，每个碳原子都是一个格点。」相邻两个碳原子的四周朝向相反，挪过去不重合。:term[点阵]{id="physics.condensed-matter.lattice"}的格点只有原子数的一半。
- 「衍射仪上读出$30^\circ$，代进${2d\sin\theta=\lambda}$就用$\sin30^\circ$。」读数是偏转角时，要用$\sin15^\circ$。偏转角是光和:term[晶面]{id="physics.condensed-matter.lattice-planes"}夹角的两倍。
- 「没有看到某个斑点，说明晶体里没有那一族晶面。」那族晶面可能在。一格里的几个原子互相抵消，:term[结构因子]{id="physics.condensed-matter.structure-factor"}是 0，它就不亮。
- 「晶体照了 X 射线总会有斑点。」食盐这样格子小的晶体，照单一的波长，又不去转它，多半一个也没有。要么换各种波长，要么转动晶体，要么磨成粉。
