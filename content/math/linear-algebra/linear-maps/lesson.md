---
id: math.linear-algebra.linear-maps
title: |
  线性变换及其矩阵
goal: |
  会把旋转、投影、剪切等变换写成矩阵，并知道变换的复合对应矩阵的乘法。
prerequisites: [math.linear-algebra.matrices]
minutes: 29
summary: |
  线性变换由$\vb e_j$的像决定，排成标准矩阵；复合对应矩阵乘法。
status: reviewed
---

## 这一节要回答的问题

一张手机照片有上千万个像素（pixel）。把它绕中心转$30^\circ$，除了中心那一点，像素都要搬到新位置。可是要知道它们各搬到哪里，只要看两个点的去向就够了。

为什么两个点就定下了上千万个？转完再横向拉宽到两倍，要不要把所有的点再搬一遍？先拉宽、再转，得到的照片一样吗？

## 讲解

### 线性变换

把原点放在照片的中心，照片上的每个点就是一个向量。横向拉宽到两倍，是把$(x,y)$变成$(2x,y)$。

这个规则和加法合得来。两个点$(x_1,y_1)$、$(x_2,y_2)$先相加再拉宽，得到$(2x_1+2x_2,\ y_1+y_2)$。分别拉宽再相加，得到的也是它。先放大$c$倍再拉宽，和先拉宽再放大$c$倍，结果也一样，都是$(2cx,\ cy)$。

[矩阵与矩阵乘法](lesson:math.linear-algebra.matrices#thm-row-rule)里，$\vb x\mapsto A\vb x$也有这两条性质：

$$
A(\vb x+\vb y)=A\vb x+A\vb y,\qquad A(c\vb x)=cA\vb x .
$$

把它们单独拿出来，就是下面的定义。

::anchor{id="def-linear-transformation"}
设$T$把$\R^n$中的每个向量$\vb x$变成$\R^m$中的一个向量$T(\vb x)$，记作${T:\R^n\to\R^m}$，$T(\vb x)$叫作$\vb x$在$T$下的:term[像]{id="math.linear-algebra.image"}（image）。如果对任意向量$\vb u$、$\vb v$和数$c$都有${T(\vb u+\vb v)=T(\vb u)+T(\vb v)}$、${T(c\vb u)=cT(\vb u)}$，$T$就叫作:term[线性变换]{id="math.linear-algebra.linear-transformation"}（linear transformation），也叫:term[线性映射]{id="math.linear-algebra.linear-map"}（linear map）。

读法：先相加再变，和先变再相加，结果一样。先乘一个数再变，和先变再乘这个数，结果也一样。

为什么这样定义：两条合起来，说的是$T$保持:term[线性组合]{id="math.linear-algebra.linear-combination"}（linear combination）：

$$
T(c_1\vb v_1+\dots+c_k\vb v_k)=c_1T(\vb v_1)+\dots+c_kT(\vb v_k).
$$

知道了几个向量的像，它们的线性组合的像也就全知道了。两个点管得住上千万个点，靠的就是这一条。

线性变换不会移动原点：${T(\vb 0)=T(0\vb 0)=0\,T(\vb 0)=\vb 0}$。

边界情况：下面两个规则都不是线性变换。

- 平移${\vb x\mapsto\vb x+\vb b}$（${\vb b\ne\vb 0}$）把原点移走了。
- $(x_1,x_2)\mapsto(x_1^2,x_2)$没有移动原点，可是${T(2\vb e_1)=(4,0)}$，而${2T(\vb e_1)=(2,0)}$。

### 标准矩阵

把照片斜着推一下，$\vb e_1$不动，$\vb e_2$被推到$(0.5,1)$。设这个变换是:term[线性变换]{id="math.linear-algebra.linear-transformation"}，点$(3,2)$去了哪里？因为${(3,2)=3\vb e_1+2\vb e_2}$，它的:term[像]{id="math.linear-algebra.image"}只能是

$$
3(1,0)+2(0.5,1)=(4,2).
$$

别的点也这样算，系数就是它自己的坐标。

::anchor{id="thm-standard-matrix"}
**线性变换都是矩阵乘向量**　设${T:\R^n\to\R^m}$是线性变换，$A$是以$T(\vb e_1),\dots,T(\vb e_n)$为各列的$m\times n$矩阵。则对每个${\vb x\in\R^n}$都有${T(\vb x)=A\vb x}$，这个$A$叫作$T$的:term[标准矩阵]{id="math.linear-algebra.standard-matrix"}（standard matrix）。

读法：先看$T$把:term[标准基向量]{id="math.linear-algebra.standard-basis-vector"}（standard basis vectors）变到哪里。把这些像依次排成列，$T$的矩阵就写出来了。

:::proof
**证明思路**：${\vb x=x_1\vb e_1+\dots+x_n\vb e_n}$。由线性，

$$
T(\vb x)=x_1T(\vb e_1)+\dots+x_nT(\vb e_n).
$$

按矩阵乘向量的定义，右边正是$A\vb x$。

这样的矩阵只有一个。设矩阵$B$也对每个$\vb x$满足${T(\vb x)=B\vb x}$。把$\vb x$取成$\vb e_j$。左边是$T(\vb e_j)$，右边是$B$的第$j$列，所以两个矩阵的各列都一样。
:::

平面上只有$\vb e_1$、$\vb e_2$两个标准基向量，所以两个点的去向就定下了所有的点。前提是事先知道这个变换是线性的。

### 平面上的几种变换

::anchor{id="def-rotation-shear"}
绕原点逆时针转过角$\theta$的变换，把$\vb e_1$变成$(\cos\theta,\sin\theta)$，把$\vb e_2$变成$(-\sin\theta,\cos\theta)$。它的:term[标准矩阵]{id="math.linear-algebra.standard-matrix"}$R_\theta=\begin{pmatrix}\cos\theta&-\sin\theta\\\sin\theta&\cos\theta\end{pmatrix}$叫作:term[旋转矩阵]{id="math.linear-algebra.rotation-matrix"}（rotation matrix）。把$(x,y)$变成${(x+ky,\,y)}$的变换叫作水平方向的:term[剪切]{id="math.linear-algebra.shear"}（shear），标准矩阵是$\begin{pmatrix}1&k\\0&1\end{pmatrix}$。

读法：旋转把整个平面像唱片一样转过去。剪切像推一叠扑克牌的侧面，每张牌都只沿水平方向挪动，越高的牌挪得越远。

旋转为什么是:term[线性变换]{id="math.linear-algebra.linear-transformation"}：从原点先走$\vb u$、再走$\vb v$，终点是$\vb u+\vb v$。把这条折线整个转过去，终点也跟着转，所以加法保持。先伸缩再转，和先转再伸缩，结果也相同，所以:term[数乘]{id="math.linear-algebra.scalar-multiplication"}（scalar multiplication）也保持。

再看$\vb e_2$的:term[像]{id="math.linear-algebra.image"}。它原来在角$\frac\pi2$的方向上，转过$\theta$以后到了角$\theta+\frac\pi2$的方向。那里的点是$\bigl(\cos(\theta+\tfrac\pi2),\ \sin(\theta+\tfrac\pi2)\bigr)$，就是$(-\sin\theta,\cos\theta)$。

剪切让点$(x,y)$沿水平方向挪动$ky$，和纵坐标成正比。横线仍是横线，${k\ne0}$时竖线变成斜线。

边界情况：${\theta=0}$时$R_\theta$是$I$。${k=0}$时，剪切的矩阵也是$I$。它们都是什么也不动的恒等变换（identity transformation）。

其他几种常见变换，同样看$\vb e_1$、$\vb e_2$的像：

| 变换 | $\vb e_1$的像 | $\vb e_2$的像 | 标准矩阵 |
| --- | --- | --- | --- |
| 沿两个坐标轴分别伸缩$a$倍、$b$倍 | $(a,0)$ | $(0,b)$ | $\begin{pmatrix}a&0\\0&b\end{pmatrix}$ |
| 关于$x$轴反射（reflection） | $(1,0)$ | $(0,-1)$ | $\begin{pmatrix}1&0\\0&-1\end{pmatrix}$ |
| 垂直投到$x$轴上：${(x,y)\mapsto(x,0)}$ | $(1,0)$ | $(0,0)$ | $\begin{pmatrix}1&0\\0&0\end{pmatrix}$ |
| 垂直投到直线${y=x}$上 | $(\frac12,\frac12)$ | $(\frac12,\frac12)$ | $\begin{pmatrix}\frac12&\frac12\\\frac12&\frac12\end{pmatrix}$ |

最后一行里，从点$(x,y)$向直线${y=x}$作垂线，垂足是$\bigl(\frac{x+y}2,\frac{x+y}2\bigr)$。它的两个坐标都是$x$、$y$的一次式，没有常数项，所以这也是线性变换。$(1,0)$和$(0,1)$的垂足是同一点$(\frac12,\frac12)$。

### 变换的复合

::anchor{id="thm-composition"}
**先后做两个线性变换**　设${T:\R^n\to\R^m}$、${S:\R^m\to\R^p}$是:term[线性变换]{id="math.linear-algebra.linear-transformation"}，:term[标准矩阵]{id="math.linear-algebra.standard-matrix"}分别是$A$、$B$。先做$T$再做$S$的变换$\vb x\mapsto S(T(\vb x))$叫作它们的复合（composition），记作$S\circ T$。它也是线性变换，标准矩阵是$BA$。

读法：先后做两个变换，等于一次做它们的矩阵的乘积。先做的$T$，矩阵写在右边。这和$S(T(\vb x))$里先做的挨着$\vb x$一样。

:::proof
**证明思路**：$S(T(\vb x))=B(A\vb x)=(BA)\vb x$。第二个等号，正是:term[矩阵乘法]{id="math.linear-algebra.matrix-multiplication"}（matrix multiplication）的定义要保证的，见[矩阵与矩阵乘法](lesson:math.linear-algebra.matrices#def-matrix-product)。$\vb x\mapsto(BA)\vb x$是矩阵乘向量，所以是线性变换。
:::

现在回答开头的问题。设照片一开始摆正，四条边两横两竖。逆时针转$30^\circ$的矩阵记作$R$，横向拉宽到两倍的矩阵记作$D$：

$$
R=\begin{pmatrix}\frac{\sqrt3}2&-\frac12\\\frac12&\frac{\sqrt3}2\end{pmatrix},\qquad
D=\begin{pmatrix}2&0\\0&1\end{pmatrix}.
$$

先转、再拉宽，矩阵是$DR$。先拉宽、再转，矩阵是$RD$：

$$
DR=\begin{pmatrix}\sqrt3&-1\\\frac12&\frac{\sqrt3}2\end{pmatrix},\qquad
RD=\begin{pmatrix}\sqrt3&-\frac12\\1&\frac{\sqrt3}2\end{pmatrix}.
$$

不必把所有的点搬两遍。先把两个矩阵乘好，每个像素只要乘一次$2\times2$矩阵。

两种次序的结果不一样。先拉宽、再转，得到的还是一张长方形的照片。先转、再拉宽，斜着的长方形被横向拉开，四个角不再是直角。

变换的次序一般不能交换，矩阵乘法不满足交换律，说的是同一件事。反射和旋转一般也不能交换次序，第 3 题算的是先反射、再旋转。

## 几何图像

![两幅图。左：边长一格的网格，原点处的单位正方形涂了颜色，从原点出发的 e₁ 指向右、e₂ 指向上。中间一个箭头，上面写着 A。右：同样的网格经过 A 变换以后，变成平直、等距的斜网格，单位正方形变成涂色的平行四边形，两条邻边是 Ae₁ 和 Ae₂](grid-transform.svg)

这是$A=\begin{pmatrix}1.5&0.5\\0.5&1\end{pmatrix}$。$\vb e_1$、$\vb e_2$变成$A$的两列：

$$
A\vb e_1=(1.5,0.5),\qquad A\vb e_2=(0.5,1).
$$

整张网格跟着变，仍是平直、等距的。单位正方形变成以$A$的两列为邻边的平行四边形。知道了$\vb e_1$、$\vb e_2$去了哪里，整个平面去了哪里也就知道了。

:::anim{component="linear-map-2d"}
matrix: [[a, b], [c, d]]
range: { x: [-3.5, 3.5], y: [-3.5, 3.5] }
show: [grid, square, basis]
sliders:
  - name: a
    min: -1.5
    max: 1.5
    step: 0.25
    default: 1.5
    label: |
      $a$
  - name: b
    min: -1.5
    max: 1.5
    step: 0.25
    default: 0.5
    label: |
      $b$
  - name: c
    min: -1.5
    max: 1.5
    step: 0.25
    default: 0.5
    label: |
      $c$
  - name: d
    min: -1.5
    max: 1.5
    step: 0.25
    default: 1
    label: |
      $d$
:::

动画从:term[单位矩阵]{id="math.linear-algebra.identity-matrix"}（identity matrix）开始，一点点变到$A=\begin{pmatrix}a&b\\c&d\end{pmatrix}$。四个滑块一开始就是上图的矩阵。放完以后，图例里「$\vb e_1$的:term[像]{id="math.linear-algebra.image"}」那支箭头是第一列$(a,c)$。「$\vb e_2$的像」那支是第二列$(b,d)$，网格和单位正方形跟着这两支箭头走。

可以试几组：

- ${b=c=0}$：沿两条坐标轴分别伸缩。
- ${a=d=1}$、${c=0}$：:term[剪切]{id="math.linear-algebra.shear"}。
- ${a=d=0}$、${b=-1}$、${c=1}$：逆时针转过直角。
- 四个数都是$1$：两列:term[平行]{id="math.linear-algebra.parallel"}（parallel），整个平面被压到一条直线上，单位正方形压扁成一条线段。

动画的中途只是从$I$到$A$的过渡，中间的矩阵不一定是同一种变换。比较开头和结尾就行。

## 例题

### 例 1　旋转$45^\circ$

求绕原点逆时针旋转$\frac\pi4$的:term[标准矩阵]{id="math.linear-algebra.standard-matrix"}，以及点$(1,1)$转过去以后的位置。

**为什么想到这么做**：在:term[旋转矩阵]{id="math.linear-algebra.rotation-matrix"}里代入${\theta=\frac\pi4}$，再乘向量。

**推导**：$\cos\frac\pi4$和$\sin\frac\pi4$都是$\frac{\sqrt2}2$，所以

$$
R_{\pi/4}=\frac{\sqrt2}2\begin{pmatrix}1&-1\\1&1\end{pmatrix},\qquad
R_{\pi/4}(1,1)=\frac{\sqrt2}2(1-1,\ 1+1)=(0,\sqrt2).
$$

拿图形检查一下：$(1,1)$在$45^\circ$方向，离原点$\sqrt2$。再转$45^\circ$就到了正上方，离原点仍是$\sqrt2$。旋转只改方向，不改远近，算出来的正是这样。

### 例 2　两次旋转与和角公式

用${R_\alpha R_\beta=R_{\alpha+\beta}}$推出$\cos(\alpha+\beta)$、$\sin(\alpha+\beta)$的公式。

**为什么想到这么做**：先转$\beta$、再转$\alpha$，等于一次转$\alpha+\beta$。复合的矩阵是乘积，所以${R_\alpha R_\beta=R_{\alpha+\beta}}$。把左边乘出来，和右边比较第一列。

**推导**：$R_{\alpha+\beta}$的第一列是$(\cos(\alpha+\beta),\ \sin(\alpha+\beta))$。$R_\alpha R_\beta$的第一列，是$R_\alpha$乘向量$(\cos\beta,\sin\beta)$。两者相等，得到

$$
\begin{aligned}
\cos(\alpha+\beta)&=\cos\alpha\cos\beta-\sin\alpha\sin\beta,\\
\sin(\alpha+\beta)&=\sin\alpha\cos\beta+\cos\alpha\sin\beta .
\end{aligned}
$$

和角公式看着复杂，说的只是「转两次等于转一次」。忘了的时候，把两个旋转矩阵乘一下就能找回来。

## 常见误区

- 「平移$\vb x\mapsto\vb x+\vb b$也是:term[线性变换]{id="math.linear-algebra.linear-transformation"}。」线性变换必须把$\vb 0$变成$\vb 0$。${\vb b\ne\vb 0}$时平移做不到，所以它没有:term[标准矩阵]{id="math.linear-algebra.standard-matrix"}（第 7 题）。
- 「先做矩阵是$A$的变换，再做矩阵是$B$的，合起来的矩阵是$AB$。」合起来是$BA$，先做的写在右边。
- 「矩阵的第$j$行是$\vb e_j$的:term[像]{id="math.linear-algebra.image"}。」$\vb e_j$的像是第$j$列。按行排，一般就成了另一个矩阵。
- 「平面上的线性变换总把正方形变成真正的平行四边形。」它也可能把正方形压扁。例如把每个向量换成它在$x$轴方向上的:term[投影]{id="math.linear-algebra.projection"}（projection，见[点积、长度与夹角](lesson:math.linear-algebra.dot-product#def-projection)），也就是$(x,y)\mapsto(x,0)$。单位正方形变成从原点到$(1,0)$的线段。
