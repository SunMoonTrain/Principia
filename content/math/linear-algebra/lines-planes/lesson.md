---
id: math.linear-algebra.lines-planes
title: |
  空间中的直线与平面
goal: |
  会写出空间直线的参数方程和平面的点法式方程，并求点到平面的距离。
prerequisites: [math.linear-algebra.cross-product]
minutes: 26
summary: |
  直线是$\vb r_0+t\vb v$；平面由一点和法向量确定，点到平面的距离用投影求。
status: reviewed
---

## 这一节要回答的问题

房间的墙角里斜靠着一块三角形的木板。从墙角伸出三条互相垂直的棱，木板的三个角各顶在一条棱上，离墙角$1$米、$2$米、$3$米。

墙角离这块木板有多远？木板挡在前面，垂线没法拉，尺子也伸不进去。可是只凭这三个数就算得出来，而且答案比$1$米还小。怎样算？

## 讲解

### 直线

一架无人机从$(2,0,1)$出发，每秒的位移都是$(3,1,0.5)$，单位是米。$t$秒以后，它在

$$
(2,0,1)+t(3,1,0.5)=(2+3t,\ t,\ 1+0.5t).
$$

让$t$取遍所有实数，把这条路往前、往后一直延长，就得到一整条直线。

::anchor{id="def-line"}
设点$P_0$的:term[位置向量]{id="math.linear-algebra.position-vector"}（position vector）是$\vb r_0$，${\vb v\ne\vb 0}$。位置向量为${\vb r=\vb r_0+t\vb v}$（${t\in\R}$）的点组成一条直线，这个式子叫作直线的参数方程（parametric equation），$\vb v$叫作直线的:term[方向向量]{id="math.linear-algebra.direction-vector"}（direction vector）。写成:term[分量]{id="math.linear-algebra.component"}（component），就是${x=x_0+tv_1}$、${y=y_0+tv_2}$、${z=z_0+tv_3}$。

读法：从$P_0$出发，沿着$\vb v$走$t$倍。给一个$t$，就得到直线上的一个点。

为什么这样定义：一个点和一个方向，就定下了一条直线。过两点$P$、$Q$的直线，可以取$\overrightarrow{PQ}$作方向向量。

边界情况：同一条直线有许多个参数方程。$\vb v$可以换成它的任何非零倍数，起点也可以换成直线上任何一点。$\vb v$不能是$\vb 0$，否则式子只给出$P_0$这一个点。

立交桥上的两条路，一条从另一条上面跨过去。它们的方向不同，却碰不到一起。

::anchor{id="def-skew"}
两条直线的方向向量:term[平行]{id="math.linear-algebra.parallel"}（parallel）时，两条直线平行或重合。空间里两条不平行的直线未必相交，既不平行、也不相交的两条直线叫作异面直线（skew lines）。

平面上不平行的两条直线总会相交，所以异面直线是空间里才有的。

### 平面

一张平放的桌面，高$1$米。从桌面上的点$(0,0,1)$指向桌面上任何一点$(x,y,z)$的向量，都和竖直方向$(0,0,1)$垂直，:term[点积]{id="math.linear-algebra.dot-product"}（dot product）是零：

$$
(0,0,1)\cdot(x,\ y,\ z-1)=z-1=0 .
$$

这正是桌面所在平面的方程${z=1}$。斜放的木板也一样，只要知道一个点和一个垂直于它的方向。

::anchor{id="def-plane"}
设点$P_0$的:term[位置向量]{id="math.linear-algebra.position-vector"}是$\vb r_0$，${\vb n\ne\vb 0}$。满足${\vb n\cdot(\vb r-\vb r_0)=0}$的点$\vb r$组成过$P_0$、垂直于$\vb n$的平面，这个方程叫作平面的点法式方程（point-normal equation），$\vb n$叫作平面的:term[法向量]{id="math.linear-algebra.normal-vector"}（normal vector）。

读法：点$\vb r$在平面上，就是从$P_0$指向它的向量和$\vb n$:term[正交]{id="math.linear-algebra.orthogonal"}（orthogonal）。

为什么这样定义：平面朝哪边斜，用平面里的方向不好说清，那样的方向有无穷多个。垂直于平面的直线却都互相:term[平行]{id="math.linear-algebra.parallel"}，给出一个向量就说清了。

记${\vb n=(a,b,c)}$，把方程展开，得

$$
ax+by+cz=d,\qquad d=\vb n\cdot\vb r_0 .
$$

反过来，只要$(a,b,c)$不是零向量（zero vector），每个这样的方程都表示一个以它为法向量的平面。取$\vb r_0=\frac{d}{|\vb n|^2}\vb n$，它满足${\vb n\cdot\vb r_0=d}$，方程就写回了${\vb n\cdot(\vb r-\vb r_0)=0}$。

边界情况：

- 法向量可以换成它的任何非零倍数，平面还是同一个。例如${x+2y+3z=1}$和${2x+4y+6z=2}$。
- 左边相同、只有$d$不同的两个方程，表示两个互相平行的平面。

法向量常用:term[叉积]{id="math.linear-algebra.cross-product"}（cross product）来求，因为叉积和两个因子都垂直：

- 平面过三点$P$、$Q$、$R$，三点不在同一直线上。法向量可以取$\overrightarrow{PQ}\times\overrightarrow{PR}$（例 1）。
- 两个平面相交，交线同时在两个平面里，和两个法向量都垂直。交线的方向可以取$\vb n_1\times\vb n_2$（例 2）。

### 距离

::anchor{id="thm-distance-to-plane"}
**点到平面的距离**　设${\vb n\ne\vb 0}$。点$Q$（:term[位置向量]{id="math.linear-algebra.position-vector"}$\vb q$）到平面${\vb n\cdot(\vb r-\vb r_0)=0}$的距离是$\dfrac{|\vb n\cdot(\vb q-\vb r_0)|}{|\vb n|}$。平面写成${ax+by+cz=d}$、${Q=(x_1,y_1,z_1)}$时，距离是$\dfrac{|ax_1+by_1+cz_1-d|}{\sqrt{a^2+b^2+c^2}}$。

读法：在平面上随便取一点$P_0$，看$\overrightarrow{P_0Q}$沿法向量走了多远。写成第二个式子，就是把$Q$的坐标代进方程，看左右两边差多少，再除以法向量的:term[长度]{id="math.linear-algebra.length"}（length）。

:::proof
**证明思路**：从$Q$向平面作垂线，垂足是$F$，距离是$|\overrightarrow{FQ}|$。把从$P_0$到$Q$的路拆成两段：

$$
\vb q-\vb r_0=\overrightarrow{P_0F}+\overrightarrow{FQ}.
$$

第一段在平面里，和$\vb n$:term[正交]{id="math.linear-algebra.orthogonal"}。第二段和$\vb n$:term[平行]{id="math.linear-algebra.parallel"}。所以$\overrightarrow{FQ}$正是$\vb q-\vb r_0$在$\vb n$上的:term[投影]{id="math.linear-algebra.projection"}（projection）。它的长度是$\frac{|\vb n\cdot(\vb q-\vb r_0)|}{|\vb n|}$，就是第一个式子。

把${\vb n=(a,b,c)}$、${\vb n\cdot\vb r_0=d}$代进去，就是第二个式子。
:::

为什么拿垂线段的长度当距离：平面上的点里，垂足离$Q$最近（第 5 题）。

::anchor{id="thm-distance-to-line"}
**点到直线的距离**　设${\vb v\ne\vb 0}$。点$Q$（位置向量$\vb q$）到直线${\vb r=\vb r_0+t\vb v}$的距离是$\dfrac{|(\vb q-\vb r_0)\times\vb v|}{|\vb v|}$。

读法：距离是一个平行四边形的高，用面积除以底边来求。

:::proof
**证明思路**：以$\vb q-\vb r_0$和$\vb v$为邻边作平行四边形，它的面积是:term[叉积]{id="math.linear-algebra.cross-product"}的长度$|(\vb q-\vb r_0)\times\vb v|$。底边长$|\vb v|$，高正是$Q$到这条直线的距离。面积除以底，就得到高。$Q$在直线上时，平行四边形压扁了，式子给出$0$，也对。
:::

## 几何图像

![两幅斜着看的立体图。左：从原点 O 出发的虚线箭头 r₀ 指向直线上的一点，直线上依次标出 t = 0、1、2 三个点，第一段画成箭头 v。右：一块淡色的平面，平面上一点 P₀ 处竖起法向量 n；平面上方有一点 Q，从 P₀ 到 Q 画一条虚线箭头，从 Q 向平面作的垂线标着「距离」，垂足处有直角记号](line-plane.svg)

左图：直线${\vb r=\vb r_0+t\vb v}$上标了三个点，$t$依次增加$1$，它们等距地排开。相邻两点之间正好差一个:term[方向向量]{id="math.linear-algebra.direction-vector"}$\vb v$。

右图：平面过$P_0$，:term[法向量]{id="math.linear-algebra.normal-vector"}是$\vb n$。看从$P_0$到$Q$的虚线箭头。它在$\vb n$方向上的:term[投影]{id="math.linear-algebra.projection"}有多长，点$Q$离平面就有多远。

## 例题

### 例 1　过三点的平面

求过$A(1,0,0)$、$B(0,2,0)$、$C(0,0,3)$的平面的方程，以及原点到它的距离。这就是开头的木板：原点是墙角，三条坐标轴是三条棱，单位是米。

**为什么想到这么做**：:term[法向量]{id="math.linear-algebra.normal-vector"}要同时垂直于平面里的$\overrightarrow{AB}$、$\overrightarrow{AC}$，取它们的:term[叉积]{id="math.linear-algebra.cross-product"}。[叉积](lesson:math.linear-algebra.cross-product)的例 2 已经算过，${\overrightarrow{AB}\times\overrightarrow{AC}=(6,3,2)}$。

**推导**：取${\vb n=(6,3,2)}$、${P_0=A}$，点法式方程是

$$
6(x-1)+3y+2z=0,\qquad\text{即}\quad 6x+3y+2z=6 .
$$

验算：$B$、$C$代进左边，都等于$6$。原点到它的距离是

$$
\frac{|0-6|}{\sqrt{36+9+4}}=\frac67 .
$$

所以墙角离木板约$0.86$米，比离得最近的那个角还近。垂足是$\frac6{49}(6,3,2)$，三个坐标都是正数，落在三角形里面，确实在木板上。用不着拉垂线，三个角的位置就把答案定下来了。

### 例 2　两个平面的交线

求平面${x+y+z=1}$与${x-y+2z=0}$的交线的参数方程。

**为什么想到这么做**：交线的:term[方向向量]{id="math.linear-algebra.direction-vector"}和两个:term[法向量]{id="math.linear-algebra.normal-vector"}都垂直，取$\vb n_1\times\vb n_2$。再找交线上的一个点，比如令${z=0}$。

**推导**：两个法向量是${\vb n_1=(1,1,1)}$、${\vb n_2=(1,-1,2)}$，

$$
\begin{aligned}
\vb n_1\times\vb n_2&=\bigl(1\cdot2-1\cdot(-1),\ 1\cdot1-1\cdot2,\ 1\cdot(-1)-1\cdot1\bigr)\\
&=(3,-1,-2).
\end{aligned}
$$

令${z=0}$，两个方程成了${x+y=1}$、${x-y=0}$。解得${x=y=\frac12}$，所以交线是

$$
\vb r=\Bigl(\frac12,\frac12,0\Bigr)+t(3,-1,-2).
$$

验算：代入两个方程，$t$的系数是${3-1-2=0}$和${3+1-4=0}$。常数部分是$1$和$0$，也对。$t$的系数都是零，说明不管沿着这条线走多远，两个方程都成立。这条线始终没有离开那两个平面。

## 常见误区

- 「直线的参数方程只有一个。」换一个起点，或者把:term[方向向量]{id="math.linear-algebra.direction-vector"}乘一个非零数，写出的式子不同，表示的却是同一条直线。
- 「${ax+by=d}$在空间里也表示一条直线。」$a$、$b$不全为零时，它在平面坐标系里是直线。到了空间里，$z$可以随便取，它是一个平面，:term[法向量]{id="math.linear-algebra.normal-vector"}是$(a,b,0)$。空间里的直线，要用两个平面的方程合起来表示，它是这两个平面的交线。
- 「空间里两条不:term[平行]{id="math.linear-algebra.parallel"}的直线一定相交。」还可能是异面直线。例如$x$轴，和过$(0,0,1)$、沿$y$轴方向的直线。前一条的高度总是$0$，后一条总是$1$。
- 「点到平面的距离是$|ax_1+by_1+cz_1-d|$。」还要除以法向量的:term[长度]{id="math.linear-algebra.length"}$\sqrt{a^2+b^2+c^2}$。法向量是:term[单位向量]{id="math.linear-algebra.unit-vector"}（unit vector）时，这个长度是$1$，才可以省去。
