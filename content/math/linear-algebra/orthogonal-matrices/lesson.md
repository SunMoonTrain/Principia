---
id: math.linear-algebra.orthogonal-matrices
title: |
  正交矩阵与正交变换
goal: |
  会判断正交矩阵，知道它保持长度和夹角、行列式为$\pm 1$，平面上对应旋转或反射。
prerequisites: [math.linear-algebra.gram-schmidt, math.linear-algebra.determinant-properties]
minutes: 28
summary: |
  $Q\T Q=I$的方阵保持长度和夹角，行列式是$\pm1$，平面上就是旋转或反射。
status: reviewed
---

## 这一节要回答的问题

拿一个矩阵去乘向量，:term[长度]{id="math.linear-algebra.length"}（length）一般会变。可是看这一个：

$$
Q=\frac13\begin{pmatrix}1&2&2\\2&1&-2\\2&-2&1\end{pmatrix}.
$$

它把$(3,0,0)$变成$(1,2,2)$，长度都是 3。它把$(1,1,1)$变成$\bigl(\frac53,\frac13,\frac13\bigr)$，长度都是$\sqrt3$。随便换哪个向量，长度都不变。

向量有无穷多个，不能一个个试。只看这九个数，怎样断定它对每个向量都这样？它在空间里做的是转动，还是照镜子？

[逆矩阵与转置](lesson:math.linear-algebra.matrix-inverse)第 7 题里，:term[旋转矩阵]{id="math.linear-algebra.rotation-matrix"}（rotation matrix）的逆恰好是它的:term[转置]{id="math.linear-algebra.transpose"}（transpose）。上面的$Q$也是这样。哪些:term[方阵]{id="math.linear-algebra.square-matrix"}（square matrix）有这个性质？

## 讲解

### 正交矩阵

::anchor{id="def-orthogonal-matrix"}
满足${Q\T Q=I}$的$n$阶:term[方阵]{id="math.linear-algebra.square-matrix"}$Q$叫作:term[正交矩阵]{id="math.linear-algebra.orthogonal-matrix"}（orthogonal matrix）。

读法：各列的:term[长度]{id="math.linear-algebra.length"}都是 1，不同的两列互相垂直。

为什么这样定义：$Q\T Q$里的每个数，都是$Q$的两列的:term[点积]{id="math.linear-algebra.dot-product"}（dot product）。主对角线（main diagonal）上的，是一列和它自己的点积。别处的，是不同的两列的点积。所以${Q\T Q=I}$正是说，$Q$的各列是$\R^n$的一组:term[正交规范基]{id="math.linear-algebra.orthonormal-basis"}（orthonormal basis）。

由[一边成立就够](lesson:math.linear-algebra.matrix-inverse#thm-one-sided)，${Q^{-1}=Q\T}$，于是也有${QQ\T=I}$。这又说明，$Q$的各行也是一组正交规范基。求正交矩阵的逆不用解方程组，把行写成列就行。

边界情况：

- $I$和$-I$都是正交矩阵。
- $\begin{pmatrix}2&0\\0&1\end{pmatrix}$的两列:term[正交]{id="math.linear-algebra.orthogonal"}（orthogonal），第一列的长度却是 2，不是正交矩阵。

正交矩阵的乘积仍是正交矩阵：

$$
(Q_1Q_2)\T Q_1Q_2=Q_2\T Q_1\T Q_1Q_2=Q_2\T Q_2=I .
$$

逆也是。${Q^{-1}=Q\T}$，而${(Q\T)\T Q\T=QQ\T=I}$。所以几次转动、反射（reflection）接连作用，合起来仍是正交矩阵的作用。

### 保持长度和夹角

::anchor{id="thm-preserve-dot"}
**:term[正交矩阵]{id="math.linear-algebra.orthogonal-matrix"}保持:term[点积]{id="math.linear-algebra.dot-product"}**　对$n$阶:term[方阵]{id="math.linear-algebra.square-matrix"}$Q$，下面三条等价：(1) $Q$是正交矩阵；(2) 对所有$\vb x$、$\vb y$，${Q\vb x\cdot Q\vb y=\vb x\cdot\vb y}$；(3) 对所有$\vb x$，$|Q\vb x|=|\vb x|$。

读法：正交矩阵不改变任何两个向量的点积，也不改变任何向量的:term[长度]{id="math.linear-algebra.length"}。反过来，一个方阵只要不改变任何向量的长度，它就是正交矩阵。

:::proof
**证明思路**：(1) 推 (2)：把点积写成转置相乘，

$$
Q\vb x\cdot Q\vb y=(Q\vb x)\T(Q\vb y)=\vb x\T Q\T Q\vb y=\vb x\T\vb y .
$$

(2) 推 (3)：取${\vb y=\vb x}$，长度的平方不变。

(3) 推 (1)：由[内积空间](lesson:math.linear-algebra.inner-product-spaces)第 5 题，点积可以用长度写出来，

$$
\vb x\cdot\vb y=\frac14\bigl(|\vb x+\vb y|^2-|\vb x-\vb y|^2\bigr).
$$

$Q$是线性的，不改变右边两个向量的长度，也就不改变左边的点积。取${\vb x=\vb e_i}$、${\vb y=\vb e_j}$。它们依次变成$Q$的第$i$列和第$j$列。这两列的点积就等于$\vb e_i\cdot\vb e_j$，${i=j}$时是 1，不然是 0，所以${Q\T Q=I}$。
:::

开头的第一个问题有了答案。不用试向量，只要看各列：长度都是 1，两两的点积都是 0，对每个向量长度就都不变。

::anchor{id="def-orthogonal-transformation"}
$Q$是正交矩阵时，:term[线性变换]{id="math.linear-algebra.linear-transformation"}（linear transformation）${\vb x\mapsto Q\vb x}$叫作:term[正交变换]{id="math.linear-algebra.orthogonal-transformation"}（orthogonal transformation）。

读法：正交变换就是不改变长度的线性变换。

为什么这样定义：长度不变，两点间的距离$|\vb x-\vb y|$也就不变。点积不变，:term[夹角]{id="math.linear-algebra.angle"}（angle）也不变。所以图形的形状、大小都不变，变的只是它的摆法，有的还像照镜子那样翻了过来。用坐标说，正交变换不改变平方和，$x_1^2+\dots+x_n^2$变换以后数值不变。

边界情况：有的变换保持两点间的距离，却把原点挪走，例如平移。它不是线性变换，不在这一类里。

### 行列式与平面上的正交矩阵

::anchor{id="thm-det-orthogonal"}
**:term[行列式]{id="math.linear-algebra.determinant"}（determinant）是$\pm1$**　:term[正交矩阵]{id="math.linear-algebra.orthogonal-matrix"}的行列式是$1$或$-1$。

:::proof
**证明思路**：由[行列式的乘法](lesson:math.linear-algebra.determinant-properties#thm-det-product)和[转置不改变行列式](lesson:math.linear-algebra.determinant-properties#thm-det-transpose)，

$$
1=\det(Q\T Q)=\det Q\T\det Q=(\det Q)^2 .
$$
:::

读法：绝对值是 1，说明面积、体积不变。符号说的是定向。${\det Q=1}$时右手仍是右手，${\det Q=-1}$时右手变成左手，像照镜子。

反过来不成立。$\begin{pmatrix}1&1\\0&1\end{pmatrix}$的行列式是 1，可它把$(0,1)$变成$(1,1)$，:term[长度]{id="math.linear-algebra.length"}变了，不是正交矩阵。

::anchor{id="thm-2d-orthogonal"}
**平面上的正交矩阵**　二阶正交矩阵只有两种：行列式为$1$的是:term[旋转矩阵]{id="math.linear-algebra.rotation-matrix"}$R_\theta=\begin{pmatrix}\cos\theta&-\sin\theta\\\sin\theta&\cos\theta\end{pmatrix}$；行列式为$-1$的是$S_\theta=\begin{pmatrix}\cos\theta&\sin\theta\\\sin\theta&-\cos\theta\end{pmatrix}$，它是关于一条过原点的直线的反射，这条直线由$x$轴逆时针转过$\frac\theta2$得到。

读法：平面上的:term[正交变换]{id="math.linear-algebra.orthogonal-transformation"}，不是绕原点转，就是关于过原点的直线翻。看行列式的符号，就知道是哪一种。

:::proof
**证明思路**：第一列是:term[单位向量]{id="math.linear-algebra.unit-vector"}（unit vector），写成$(\cos\theta,\sin\theta)$。第二列是和它:term[正交]{id="math.linear-algebra.orthogonal"}的单位向量，只有两种可能：

- $(-\sin\theta,\cos\theta)$，这时行列式是$1$，矩阵是$R_\theta$。
- $(\sin\theta,-\cos\theta)$，这时行列式是$-1$，矩阵是$S_\theta$。

再看$S_\theta$做了什么。记${\varphi=\frac\theta2}$。由两角差的公式，

$$
\begin{aligned}
S_\theta(\cos\varphi,\sin\varphi)&=\bigl(\cos(\theta-\varphi),\sin(\theta-\varphi)\bigr)=(\cos\varphi,\sin\varphi),\\
S_\theta(-\sin\varphi,\cos\varphi)&=\bigl(\sin(\theta-\varphi),-\cos(\theta-\varphi)\bigr)=-(-\sin\varphi,\cos\varphi).
\end{aligned}
$$

第一式说，沿这条直线的向量不动。第二式说，垂直于它的向量反向。这正是关于这条直线的反射。
:::

所以[逆矩阵与转置](lesson:math.linear-algebra.matrix-inverse)第 7 题里的${R_\theta^{-1}=R_\theta\T}$，正是因为旋转矩阵是正交矩阵。

空间里，转动也用行列式为$1$的三阶正交矩阵描述。:term[刚体]{id="physics.newtonian-mechanics.rigid-body"}（rigid body）的取向就是这样一个矩阵，见[刚体的角速度与欧拉角](lesson:physics.analytical-mechanics.rigid-body-kinematics)。

行列式为$-1$的情形，空间里比平面上多。例如三阶的$-I$把每个向量都反向。它不是关于某个平面的反射，因为反射让镜面里的向量都不动。

## 几何图像

:::anim{component="linear-map-2d"}
matrix: [[cos(d*pi/180), -sin(d*pi/180)], [sin(d*pi/180), cos(d*pi/180)]]
range: { x: [-2, 2], y: [-2, 2] }
show: [grid, circle, basis]
sliders:
  - name: d
    min: 0
    max: 180
    step: 15
    default: 60
    label: |
      转角$\theta$（度）
:::

第一个动画作用的是:term[旋转矩阵]{id="math.linear-algebra.rotation-matrix"}$R_\theta$，默认转$60^\circ$。比较开头和结尾：网格转了$\theta$，单位圆还是单位圆。两个基向量的:term[像]{id="math.linear-algebra.image"}（image）仍然一样长、互相垂直。

只要转角不是 0，图形中途就会先缩小，再变回原来的大小。这是因为途中的矩阵不是:term[正交矩阵]{id="math.linear-algebra.orthogonal-matrix"}，它们只是从$I$到$R_\theta$的过渡，不是旋转本身。缩小多少，留给第 7 题。

:::anim{component="linear-map-2d"}
matrix: [[cos(2*d*pi/180), sin(2*d*pi/180)], [sin(2*d*pi/180), -cos(2*d*pi/180)]]
range: { x: [-2, 2], y: [-2, 2] }
show: [grid, square, basis]
vectors:
  - x: cos(d*pi/180)
    y: sin(d*pi/180)
    label: |
      沿镜子的向量
  - x: -sin(d*pi/180)
    y: cos(d*pi/180)
    label: |
      垂直于镜子的向量
sliders:
  - name: d
    min: 0
    max: 165
    step: 15
    default: 30
    label: |
      镜子和$x$轴的夹角（度）
:::

第二个动画作用的是关于一条直线的反射$S_\theta$，默认镜子和$x$轴成$30^\circ$。放完时，沿镜子的向量不动，垂直于镜子的向量反了向。单位正方形换了颜色：:term[行列式]{id="math.linear-algebra.determinant"}是$-1$，图形被翻了过来。

动画中途，垂直于镜子的方向先缩短。放到一半，它缩成 0，整个平面被压成镜子所在的直线，之后才反向伸长。压扁是躲不开的。矩阵连续地变，行列式也连续地变，从$1$到$-1$必定经过$0$。

## 例题

### 例 1　空间里的一个正交矩阵

开头的矩阵是$Q=\frac13\begin{pmatrix}1&2&2\\2&1&-2\\2&-2&1\end{pmatrix}$。验证$Q$是:term[正交矩阵]{id="math.linear-algebra.orthogonal-matrix"}，求$Q^{-1}$和$\det Q$。再说明它把${\vb n=(1,-1,-1)}$变成什么，把与$\vb n$:term[正交]{id="math.linear-algebra.orthogonal"}的向量变成什么。

**为什么想到这么做**：验证各列正交规范即可。这时${Q^{-1}=Q\T}$，$Q$又是对称的，逆就是它自己。

**推导**：三列的:term[长度]{id="math.linear-algebra.length"}都是${\frac13\sqrt{1+4+4}=1}$。两两的:term[点积]{id="math.linear-algebra.dot-product"}依次是

$$
\frac{2+2-4}9=0,\qquad \frac{2-4+2}9=0,\qquad \frac{4-2-2}9=0 .
$$

所以$Q$是正交矩阵，${Q^{-1}=Q\T=Q}$。

再求:term[行列式]{id="math.linear-algebra.determinant"}。按第一行展开，

$$
\det\begin{pmatrix}1&2&2\\2&1&-2\\2&-2&1\end{pmatrix}=1\cdot(-3)-2\cdot6+2\cdot(-6)=-27 .
$$

$Q$的三列各带一个因子$\frac13$，所以${\det Q=\frac{-27}{27}=-1}$。

最后看两类向量。直接乘，

$$
Q\vb n=\frac13(1-2-2,\ 2-1+2,\ 2+2-1)=(-1,1,1)=-\vb n .
$$

设$\vb x$与$\vb n$正交，也就是${x_1=x_2+x_3}$。$Q\vb x$的三个:term[分量]{id="math.linear-algebra.component"}（component）是

$$
\begin{aligned}
\tfrac13(x_1+2x_2+2x_3)&=\tfrac13(x_1+2x_1)=x_1,\\
\tfrac13(2x_1+x_2-2x_3)&=\tfrac13(3x_2)=x_2,\\
\tfrac13(2x_1-2x_2+x_3)&=\tfrac13(3x_3)=x_3 .
\end{aligned}
$$

所以${Q\vb x=\vb x}$。

和$\vb n$垂直的平面上，每个向量都不动，垂直于它的$\vb n$反向。开头的第二个问题也有了答案：$Q$做的是照镜子，镜面就是这个平面。行列式是$-1$，和照镜子对得上。

### 例 2　旋转还是反射

$Q=\begin{pmatrix}\frac35&\frac45\\\frac45&-\frac35\end{pmatrix}$是:term[正交矩阵]{id="math.linear-algebra.orthogonal-matrix"}吗？它是旋转还是反射？是反射的话，镜子是哪条直线？

**为什么想到这么做**：先看两列是不是正交规范，再由:term[行列式]{id="math.linear-algebra.determinant"}的符号分辨。是反射时，找出不动的向量，就找到了镜子。

**推导**：两列的:term[长度]{id="math.linear-algebra.length"}都是 1，:term[点积]{id="math.linear-algebra.dot-product"}是${\frac{12}{25}-\frac{12}{25}=0}$，所以是正交矩阵。${\det Q=-\frac9{25}-\frac{16}{25}=-1}$，由[平面上正交矩阵的分类](lesson:math.linear-algebra.orthogonal-matrices#thm-2d-orthogonal)，它是反射。

不动的向量满足${Q\vb x=\vb x}$。第一行给出${\frac35x_1+\frac45x_2=x_1}$，即${x_1=2x_2}$，取$(2,1)$。验算：

$$
Q(2,1)=\Bigl(\frac{6+4}5,\frac{8-3}5\Bigr)=(2,1).
$$

镜子是过原点和$(2,1)$的直线${y=\frac x2}$。垂直方向上，${Q(-1,2)=(1,-2)}$，反了向。

只看$Q$的四个数，一眼看不出镜子在哪里。找出哪些向量不动，它就露出来了。

## 常见误区

- 「各列两两:term[正交]{id="math.linear-algebra.orthogonal"}的:term[方阵]{id="math.linear-algebra.square-matrix"}就是:term[正交矩阵]{id="math.linear-algebra.orthogonal-matrix"}。」还要每列的:term[长度]{id="math.linear-algebra.length"}都是 1。$\begin{pmatrix}2&0\\0&1\end{pmatrix}$的两列正交，可是$Q\T Q=\begin{pmatrix}4&0\\0&1\end{pmatrix}\ne I$。
- 「:term[行列式]{id="math.linear-algebra.determinant"}为$1$的矩阵都是旋转。」:term[剪切]{id="math.linear-algebra.shear"}（shear）矩阵$\begin{pmatrix}1&1\\0&1\end{pmatrix}$的行列式是 1，却会改变长度。
- 「正交矩阵把每个向量变成和它垂直的向量。」「正交」说的是各列两两正交，不是把向量转$90^\circ$。$I$就是正交矩阵，它让每个向量都不动。
- 「动画里图形中途变小了，说明旋转会改变长度。」那是过渡中的矩阵。要看的变换只有结尾那一个，结尾的单位圆和原来一样大。
