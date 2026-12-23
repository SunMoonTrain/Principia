---
id: math.differential-geometry.covariant-derivative
title: |
  协变导数与平行移动
goal: |
  会计算曲面上的切向量场沿曲线的协变导数，并判断一个向量场是否沿曲线平行移动。
prerequisites: [math.differential-geometry.christoffel-symbols]
minutes: 28
summary: |
  沿曲线的协变导数是导数在切平面上的投影，恒为零即平行移动。
status: reviewed
---

## 这一节要回答的问题

设想你站在一个大球的北极，手里举着一支箭，箭贴着地面、指向前方。你沿经线走到赤道，再沿赤道往东走四分之一圈，最后沿另一条经线走回北极。

一路上，箭只跟着你挪动，你从没把它往左或往右拧过。回到北极，箭头却和出发时差了$90^\circ$。它是怎么转过去的？

## 讲解

### 箭在曲面上「不转」

平面上，箭「不转」就是这个向量不变。球面上的箭贴着地面，落在切平面（tangent plane）里，切平面却随处倾斜。

沿半径为$a$的球的赤道往东走，箭指向正东，是${\vb w=(-\sin\varphi,\ \cos\varphi,\ 0)}$，$\varphi$是经度。它对$\varphi$的导数指向球心，垂直于地面。箭在空间里一直在变，在地面上看却没有左右转。

### 协变导数

::anchor{id="def-covariant-derivative"}
设$\vb r(t)$是:term[正则曲面]{id="math.differential-geometry.regular-surface"}（regular surface）$S$上导数连续的曲线。每个$t$配一个$T_{\vb r(t)}S$里的向量$\vb w(t)$，导数连续，叫作沿曲线的切向量场（tangent vector field）。$\vb w'(t)$在$T_{\vb r(t)}S$上的投影记作$\frac{D\vb w}{\dd t}$，叫作$\vb w$沿曲线的:term[协变导数]{id="math.differential-geometry.covariant-derivative"}（covariant derivative）。

读法：$\vb w$的变化里，曲面上的人看得见的部分。记$\vb n$为单位法向量，${\frac{D\vb w}{\dd t}=\vb w'-(\vb w'\cdot\vb n)\,\vb n}$。

为什么这样定义：法向部分是曲面在空间里弯出来的，曲面上的人感觉不到。边界情况：平面上协变导数就是导数。

::anchor{id="thm-covariant-formula"}
**定理**　设$\vb r(u^1,u^2)$是:term[局部参数化]{id="math.differential-geometry.local-parametrization"}（local parametrization），曲线是$\vb r\bigl(u^1(t),u^2(t)\bigr)$，沿它的切向量场是${\vb w(t)=\sum_jw^j(t)\,\vb r_j}$。那么${\frac{D\vb w}{\dd t}=\sum_k\Bigl((w^k)'+\sum_{i,j}\Gamma^k_{ij}\,(u^i)'w^j\Bigr)\vb r_k}$，$\Gamma^k_{ij}$是:term[克里斯托费尔符号]{id="math.differential-geometry.christoffel-symbols"}（Christoffel symbols）。

读法：分量自己的变化，加上坐标方向转动带来的变化。由[克里斯托费尔符号的公式](lesson:math.differential-geometry.christoffel-symbols#thm-christoffel-formula)，$\Gamma^k_{ij}$只由:term[第一基本形式]{id="math.differential-geometry.first-fundamental-form"}（first fundamental form）算出，所以协变导数也是。

:::proof
**证明思路**：由乘积的求导法则和链式法则（chain rule），

$$
\vb w'=\sum_j(w^j)'\,\vb r_j+\sum_{i,j}(u^i)'w^j\,\vb r_{ij}.
$$

把$\vb r_{ij}$拆成切向、法向两部分，去掉法向部分就是右边。完整的推导见第 5 题。
:::

取$\vb w$为速度$\vb r'$，协变导数就是加速度$\vb r''$的切向部分。[曲面上的克里斯托费尔符号](lesson:math.differential-geometry.christoffel-symbols)例 1 里加速度多出的项，就是这里的$\Gamma$项。

### 平行移动

::anchor{id="def-parallel-transport"}
若沿曲线处处${\frac{D\vb w}{\dd t}=\vb 0}$，就说切向量场$\vb w$沿曲线平行，也叫平行向量场（parallel vector field）。由起点的$\vb w(t_0)$得到终点的$\vb w(t_1)$，叫作沿曲线的:term[平行移动]{id="math.differential-geometry.parallel-transport"}（parallel transport）。

读法：箭跟着曲线走，自己不转。

为什么这样定义：这就是开头说的「不转」。边界情况：平面上平行移动就是平移。

::anchor{id="thm-parallel-transport"}
**定理**　设$\vb r(t)$（${t_0\le t\le t_1}$）是:term[正则曲面]{id="math.differential-geometry.regular-surface"}$S$上导数连续的曲线。(1) 对$T_{\vb r(t_0)}S$里的任一向量$\vb w_0$，沿曲线恰有一个平行向量场$\vb w$满足${\vb w(t_0)=\vb w_0}$。(2) 沿这条曲线的两个平行向量场$\vb v$、$\vb w$，点积（dot product）$\vb v\cdot\vb w$不随$t$变。

读法：平行移动由起点唯一确定，箭的长短、两支箭的夹角都不变。

:::proof
**证明思路**：(1) 在一个:term[局部参数化]{id="math.differential-geometry.local-parametrization"}里，平行的条件是$w^1$、$w^2$的线性方程组，系数连续。由[一阶线性方程组](lesson:math.ode.first-order-systems#thm-linear-system-space)一节「解的结构」那条定理，解在整个区间上唯一存在。跨几块参数化时分段接上。

(2) 导数的法向部分和:term[切向量]{id="math.differential-geometry.tangent-vector"}（tangent vector）垂直，点乘时可以去掉，所以

$$
(\vb v\cdot\vb w)'=\frac{D\vb v}{\dd t}\cdot\vb w+\vb v\cdot\frac{D\vb w}{\dd t}=0.
$$
:::

### 回到开头的箭

大圆（great circle）写成${\vb r(t)=a(\vb e\cos t+\vb f\sin t)}$，$\vb e$、$\vb f$是互相垂直的单位向量。${\vb r''=-\vb r}$指向球心，所以${\frac{D\vb r'}{\dd t}=\vb 0}$。沿大圆匀速走，速度沿自己平行。

开头的三段路都是大圆。第一段上箭和速度同向，速度平行，:term[平行移动]{id="math.differential-geometry.parallel-transport"}又唯一，箭就一直朝南。第二段在赤道上，正南是常向量$(0,0,-1)$，箭一直指向它。第三段上箭和速度反向，到北极时指着身后。

出发时箭指向第一段的经线，回来时指向第三段的经线，差$90^\circ$。沿原路走回去，箭就不会变。所以平行移动的结果和走的路有关，平面上则无关。

:term[傅科摆]{id="physics.newtonian-mechanics.foucault-pendulum"}（Foucault pendulum）的摆动平面一天转过的角，和沿纬线平行移动一圈有关，见第 7 题。

### 能摊平的曲面

::anchor{id="thm-isometry-parallel"}
**定理**　两张:term[正则曲面]{id="math.differential-geometry.regular-surface"}的:term[局部参数化]{id="math.differential-geometry.local-parametrization"}$\vb r$、$\tilde{\vb r}$都定义在$U$上，:term[第一基本形式]{id="math.differential-geometry.first-fundamental-form"}的系数处处相同。沿$U$里同一条曲线，分量$w^j(t)$相同的切向量场${\sum_jw^j\vb r_j}$和${\sum_jw^j\tilde{\vb r}_j}$，一个平行，另一个也平行。

读法：:term[局部等距]{id="math.differential-geometry.local-isometry"}（local isometry）把一块曲面搬到另一块上，:term[平行移动]{id="math.differential-geometry.parallel-transport"}跟着搬过去。

:::proof
**证明思路**：两边的$\Gamma^k_{ij}$由同样的第一基本形式算出，坐标公式一样。
:::

圆柱面和平面局部等距，见[第一基本形式](lesson:math.differential-geometry.first-fundamental-form)一节。去掉一条母线（generatrix）的圆锥面和扇形也是，见那一节第 6 题。在它们上面，平行移动就是展开图上的平移。

## 几何图像

![三幅并排的图。左图是从斜上方看的一个球，顶上的圆点标着「北极」；一条经线从北极往左下走到赤道，赤道往右走四分之一圈，另一条经线从右边回到北极，三段围成一个三角形，赤道的背面画虚线。沿途五处画着强调色的箭头：第一段上的一支顺着路往下指，赤道上的三支都朝下指向正南，第三段上的一支也朝下，和往北走的方向相反。北极处另有两支箭头，一支指向第一段那条经线，标着「出发时」，一支指向第三段那条经线，标着「回来时」。中图是一顶尖朝上的派对帽，帽身上画着绕帽尖的一圈，背面画虚线，从帽尖到帽口的一条虚线是剪开的母线。这一圈正面画着四支强调色的箭头；在剪开处，标着「出发时」的一支指向右边，标着「回来时」的一支指向左边，正好相反。右图是把帽子沿那条母线剪开摊平得到的半圆，顶点标着「帽尖」，两条直边是剪开的母线；半圆里画着那一圈变成的半圆弧，弧上五支强调色的箭头方向全都一样，都朝下；弧的右端标着「出发」，左端标着「回来」。三幅图下方依次写着：球面三角形，派对帽，摊平的半圆。](parallel.svg)

左图是开头的路线。三段都是大圆，箭在曲面上从没转过，回到北极时却和出发时差$90^\circ$。

中图是半顶角$30^\circ$的派对帽，右图是把它剪开摊平的半圆。在半圆上箭一路平移，方向不变。卷回帽子后，终点和起点重合，箭却掉了个头，见例 1。

## 例题

### 例 1　派对帽

派对帽是圆锥面，设半顶角是$\alpha$。举着箭沿离帽尖一样远的一圈绕帽子走，回来时箭转了多少？

**为什么想到这么做**：圆锥面沿一条母线剪开，和圆心角${\beta=2\pi\sin\alpha}$的扇形:term[局部等距]{id="math.differential-geometry.local-isometry"}。这是[第一基本形式](lesson:math.differential-geometry.first-fundamental-form)第 6 题的结论。由讲解里局部等距那条定理，在扇形上:term[平行移动]{id="math.differential-geometry.parallel-transport"}就是平移。

**推导**：把帽子剪开摊平。绕一圈，在扇形上是从一条边沿圆弧走到另一条边，箭一路平移。

卷回去时，后一条边要绕顶点转过$\beta$才和前一条边重合，箭也跟着转$\beta$。从帽尖上方看，逆时针绕一圈，箭顺时针转了$\beta$，也就是逆时针转了${2\pi(1-\sin\alpha)}$。

半顶角$30^\circ$时${\beta=\pi}$，扇形是半圆。绕一圈回来，箭掉了个头。

### 例 2　沿北纬 60° 走一圈

把地球看成半径为$a$的球，用余纬（colatitude）$\theta$和经度$\varphi$作参数。设想你举着开头那支箭，沿纬线${\theta=\theta_0}$往东走，${\varphi=t}$。箭相对正南、正东怎样转？在北纬$60^\circ$呢？

**为什么想到这么做**：用:term[协变导数]{id="math.differential-geometry.covariant-derivative"}的坐标公式。$\Gamma^k_{ij}$在[曲面上的克里斯托费尔符号](lesson:math.differential-geometry.christoffel-symbols)例 2 里算过。

**推导**：不为零的只有${\Gamma^\theta_{\varphi\varphi}=-\sin\theta\cos\theta}$和${\Gamma^\varphi_{\theta\varphi}=\Gamma^\varphi_{\varphi\theta}=\cot\theta}$。沿纬线${\theta'=0}$、${\varphi'=1}$，所以${\vb w=w^\theta\vb r_\theta+w^\varphi\vb r_\varphi}$平行的条件是

$$
(w^\theta)'-\sin\theta_0\cos\theta_0\,w^\varphi=0,\qquad(w^\varphi)'+\cot\theta_0\,w^\theta=0.
$$

$\vb r_\theta$朝正南，长$a$。$\vb r_\varphi$朝正东，长$a\sin\theta_0$。换成沿正南、正东的分量${A=aw^\theta}$、${B=a\sin\theta_0\,w^\varphi}$，方程变成

$$
A'=\cos\theta_0\,B,\qquad B'=-\cos\theta_0\,A.
$$

所以$(A,B)$匀速转动，经度每增一弧度转$\cos\theta_0$弧度。从球外看，箭相对正南、正东顺时针转，一圈转$2\pi\cos\theta_0$。回来时差多少，见第 6 题。

北纬$60^\circ$处${\theta_0=30^\circ}$。往东每走$1^\circ$经度，箭相对正南顺时针转约$0.87^\circ$。赤道上${\cos\theta_0=0}$，箭相对正南不转。

## 常见误区

- 「:term[协变导数]{id="math.differential-geometry.covariant-derivative"}是$\vb 0$，向量在空间里就不变。」讲解开头赤道上指向正东的箭，在空间里一直在转，协变导数却是$\vb 0$。平面上两者是一回事，曲面上一般不是。
- 「分量$w^1$、$w^2$都不变，向量就平行。」坐标方向自己也在变。例 2 里取${w^\theta=1}$、${w^\varphi=0}$，赤道以外第二个方程不成立。所以沿纬线的$\vb r_\theta$不平行。
