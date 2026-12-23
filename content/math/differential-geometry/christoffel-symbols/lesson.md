---
id: math.differential-geometry.christoffel-symbols
title: |
  曲面上的克里斯托费尔符号
goal: |
  会由第一基本形式算出克里斯托费尔符号，并知道它们描述切标架怎样随位置变化。
prerequisites: [math.differential-geometry.second-fundamental-form]
minutes: 24
summary: |
  $\vb r_{ij}$的切向部分系数$\Gamma^k_{ij}$描述切标架怎样变，只由第一基本形式算出。
status: reviewed
---

## 这一节要回答的问题

一颗卫星沿圆轨道匀速绕地球转。在轨道平面上用极坐标（polar coordinates）$(\rho,\psi)$描述它，$\rho$不变，$\psi$匀速增加。两个坐标的二阶导数都是$0$，卫星却有指向地心的向心加速度。这个加速度藏到哪里去了？

## 讲解

### 坐标方向自己在转

平面的极坐标是${\vb r(\rho,\psi)=(\rho\cos\psi,\ \rho\sin\psi,\ 0)}$。坐标方向$\vb r_\rho$、$\vb r_\psi$随点变化，再求一次导得

$$
\vb r_{\rho\rho}=\vb 0,\qquad\vb r_{\rho\psi}=\frac1\rho\,\vb r_\psi,\qquad\vb r_{\psi\psi}=-\rho\,\vb r_\rho.
$$

往外走，$\vb r_\psi$越来越长。绕着原点走，$\vb r_\psi$一路朝原点转。

卫星的位置是$\vb r\bigl(\rho(t),\psi(t)\bigr)$。由链式法则（chain rule）求两次导，和[第二基本形式与法曲率](lesson:math.differential-geometry.second-fundamental-form)里$\vb r''$的展开式一样：

$$
\vb r''=\rho''\vb r_\rho+\psi''\vb r_\psi+\rho'^2\vb r_{\rho\rho}+2\rho'\psi'\vb r_{\rho\psi}+\psi'^2\vb r_{\psi\psi}.
$$

匀速圆周运动只剩最后一项，${\vb r''=-\rho\psi'^2\vb r_\rho}$。它指向圆心，大小是$\rho\psi'^2$，正是向心加速度。加速度不在坐标的二阶导数里，藏在坐标方向的转动里。

### 指标写法

曲面上也一样，$\vb r_{uu}$、$\vb r_{uv}$、$\vb r_{vv}$说的是坐标方向怎样随点变。式子多了，用指标写省事。

记${u^1=u}$、${u^2=v}$，上标是编号，不是乘方，平方写成$(u^1)^2$。$\vb r_i$表示对$u^i$的偏导数（partial derivative）。再对$u^j$求一次，记作$\vb r_{ij}$。$\partial_i$表示对$u^i$求偏导数。

:term[第一基本形式]{id="math.differential-geometry.first-fundamental-form"}（first fundamental form）、:term[第二基本形式]{id="math.differential-geometry.second-fundamental-form"}（second fundamental form）的系数记成

$$
g_{ij}=\vb r_i\cdot\vb r_j,\qquad L_{ij}=\vb r_{ij}\cdot\vb n,
$$

也就是下面这张表。$\vb n$是:term[局部参数化]{id="math.differential-geometry.local-parametrization"}（local parametrization）自带的单位法向量。

| $g_{11}$ | ${g_{12}=g_{21}}$ | $g_{22}$ | $L_{11}$ | ${L_{12}=L_{21}}$ | $L_{22}$ |
| --- | --- | --- | --- | --- | --- |
| $E$ | $F$ | $G$ | $L$ | $M$ | $N$ |

为什么换记号：一条带指标的式子，能顶替好几条带$E$、$F$、$G$的式子。矩阵$(g_{ij})$正定（positive definite），所以可逆，它的逆矩阵（inverse matrix）记作$(g^{ij})$，上标也是编号。求和号都照写。

### 克里斯托费尔符号

$\vb r_1$、$\vb r_2$张成切平面（tangent plane），$\vb n$垂直于它。三者合起来是空间的一组基（basis），所以每个$\vb r_{ij}$都能唯一地拆成切向、法向两部分。法向部分的系数就是$L_{ij}$。

::anchor{id="def-christoffel-symbols"}
设$\vb r(u^1,u^2)$是:term[正则曲面]{id="math.differential-geometry.regular-surface"}（regular surface）的:term[局部参数化]{id="math.differential-geometry.local-parametrization"}，$\vb n$是它自带的单位法向量。把二阶偏导数写成${\vb r_{ij}=\Gamma^1_{ij}\vb r_1+\Gamma^2_{ij}\vb r_2+L_{ij}\vb n}$，切向部分的系数$\Gamma^k_{ij}$（$i$、$j$、$k$各取$1$或$2$）叫作:term[克里斯托费尔符号]{id="math.differential-geometry.christoffel-symbols"}（Christoffel symbols）。

读法：沿$u^j$方向走，$\vb r_i$在变。把它的变化率按上面那组基拆开，$\vb r_k$前面的系数就是$\Gamma^k_{ij}$。

为什么这样定义：法向部分已经是:term[第二基本形式]{id="math.differential-geometry.second-fundamental-form"}，量的是曲面在空间里怎样弯。切向部分说的是切标架$(\vb r_1,\vb r_2)$在切平面里怎样转、怎样伸缩。开头那颗卫星的加速度，就藏在这一部分里。二阶偏导数连续，求导的次序可以交换，所以${\Gamma^k_{ij}=\Gamma^k_{ji}}$。

边界情况：平面的直角坐标里$\vb r_{ij}$全是$\vb 0$，$\Gamma^k_{ij}$全为零。同一个平面换成极坐标，由讲解开头的三个式子，它们不全为零。所以$\Gamma^k_{ij}$不全为零，不说明曲面弯，它首先是坐标网的性质。

指标也常直接写坐标的名字。例如极坐标里取${u^1=\rho}$、${u^2=\psi}$。这时$\Gamma^1_{22}$就写成$\Gamma^\rho_{\psi\psi}$。这些数以克里斯托费尔（Elwin Bruno Christoffel）命名，他 1869 年的论文研究过它们。

### 只用第一基本形式就能算

::anchor{id="thm-christoffel-formula"}
**定理**　设$\vb r$是:term[正则曲面]{id="math.differential-geometry.regular-surface"}的:term[局部参数化]{id="math.differential-geometry.local-parametrization"}，:term[第一基本形式]{id="math.differential-geometry.first-fundamental-form"}的系数是$g_{ij}$，$(g^{ij})$是$(g_{ij})$的逆矩阵。那么:term[克里斯托费尔符号]{id="math.differential-geometry.christoffel-symbols"}是${\Gamma^k_{ij}=\frac12\sum_{l=1}^2g^{kl}\bigl(\partial_ig_{jl}+\partial_jg_{il}-\partial_lg_{ij}\bigr)}$。

读法：右边只有$E$、$F$、$G$和它们的一阶偏导数。住在曲面上、只会量长度的人，不用知道曲面在空间里怎样摆。他也算得出切标架在切平面里怎样转、怎样伸缩。[高斯绝妙定理](lesson:math.differential-geometry.theorema-egregium)一节就从这里出发。

:::proof
**证明思路**：$\vb n$垂直于$\vb r_l$。把$\vb r_{ij}$的分解式点乘$\vb r_l$，得

$$
\vb r_{ij}\cdot\vb r_l=\sum_{k=1}^2\Gamma^k_{ij}\,g_{kl}.
$$

左边能用$g$的导数拼出来。对${g_{jl}=\vb r_j\cdot\vb r_l}$求导，得${\partial_ig_{jl}=\vb r_{ij}\cdot\vb r_l+\vb r_j\cdot\vb r_{il}}$。把$i$、$j$、$l$换着位置再写两个，前两个相加、减去第三个，得

$$
\partial_ig_{jl}+\partial_jg_{il}-\partial_lg_{ij}=2\,\vb r_{ij}\cdot\vb r_l.
$$

$l$取两个值，得到两个方程，未知数是$\Gamma^1_{ij}$和$\Gamma^2_{ij}$。系数矩阵是$(g_{kl})$，乘上逆矩阵就解出来了。完整的推导见第 5 题。
:::

${F=0}$时，逆矩阵是对角矩阵（diagonal matrix），对角元是$\frac1E$和$\frac1G$。六个符号列成下表，$E_u$表示$E$对$u$的偏导数，其余同理。

| | ${k=1}$ | ${k=2}$ |
| --- | --- | --- |
| $\Gamma^k_{11}$ | $\frac{E_u}{2E}$ | ${-\frac{E_v}{2G}}$ |
| ${\Gamma^k_{12}=\Gamma^k_{21}}$ | $\frac{E_v}{2E}$ | $\frac{G_u}{2G}$ |
| $\Gamma^k_{22}$ | ${-\frac{G_u}{2E}}$ | $\frac{G_v}{2G}$ |

## 几何图像

![两幅并排的图。左图是平面，中间一个圆点标着 O，周围两个虚线圆，内圈半径是外圈的一半。内圈上取三个点，外圈上取一个点，每个点上画两支箭头：强调色的一支沿半径朝外，长短都一样，标着粗体 r 下标 ρ；另一支沿圆周的逆时针方向，标着粗体 r 下标 ψ，在外圈那一点上是内圈的两倍长。只在内圈最上面的点和外圈的点旁写了标注。左图下方写着：平面极坐标的坐标方向。右图是从斜上方看的一个球，北极处一个圆点，旁边标着「北极」；赤道和北纬 40° 的纬线都是正面画实线、背面画虚线，左边各有一条引线，标着「赤道」「北纬 40°」。纬线正面的五个点上各画一支强调色的箭头，沿纬线指向正东，中间那支下方标着粗体 r 下标 φ（正东）。右图下方写着：球面上一条纬线的正东方向。](frames.svg)

左图的箭头长短按同一比例画。同一个圆上，$\vb r_\psi$的方向随点转。外圈的$\vb r_\psi$是内圈的两倍长，$\vb r_\rho$处处一样长，只是方向在转。

右图的箭头都指向正东，在空间里却各指一个方向。沿纬线走一步，正东方向变了多少，切平面里的那一部分由例 2 的$\Gamma^\theta_{\varphi\varphi}$给出。

## 例题

### 例 1　回到卫星

平面极坐标下，只用:term[第一基本形式]{id="math.differential-geometry.first-fundamental-form"}求全部:term[克里斯托费尔符号]{id="math.differential-geometry.christoffel-symbols"}。再写出沿任意曲线运动时的加速度。

**为什么想到这么做**：极坐标下${F=0}$，查上面的表。平面上${L_{ij}=0}$，$\vb r_{ij}$只有切向部分。

**推导**：由[第一基本形式](lesson:math.differential-geometry.first-fundamental-form)一节，${\mathrm I=\dd\rho^2+\rho^2\,\dd\psi^2}$。所以${E=1}$、${F=0}$、${G=\rho^2}$。偏导数里只有${G_\rho=2\rho}$不为零，所以

$$
\Gamma^\rho_{\psi\psi}=-\frac{G_\rho}{2E}=-\rho,\qquad\Gamma^\psi_{\rho\psi}=\Gamma^\psi_{\psi\rho}=\frac{G_\rho}{2G}=\frac1\rho,
$$

其余四个都是$0$。这和讲解开头直接求导得的$\vb r_{\rho\psi}$、$\vb r_{\psi\psi}$对得上。

把${\vb r_{ij}=\sum_k\Gamma^k_{ij}\vb r_k}$代进$\vb r''$的展开式，得

$$
\vb r''=\bigl(\rho''-\rho\psi'^2\bigr)\vb r_\rho+\Bigl(\psi''+\frac2\rho\rho'\psi'\Bigr)\vb r_\psi.
$$

坐标的二阶导数后面，各多出一项来自$\Gamma$的项。卫星匀速绕圈时只剩$-\rho\psi'^2$，就是开头那个向心加速度。

### 例 2　沿纬线向东飞

飞机从北京沿北纬$40^\circ$的纬线一直向东飞。把地球看成半径为$a$的球，用余纬（colatitude）$\theta$和经度$\varphi$作参数。求:term[克里斯托费尔符号]{id="math.differential-geometry.christoffel-symbols"}，并说明正东方向一路怎样变。

**为什么想到这么做**：经纬坐标下也是${F=0}$，查表。正东是$\vb r_\varphi$的方向，沿纬线走时它的变化率是$\vb r_{\varphi\varphi}$。

**推导**：球面上${\mathrm I=a^2\,\dd\theta^2+a^2\sin^2\theta\,\dd\varphi^2}$。偏导数里只有${G_\theta=2a^2\sin\theta\cos\theta}$不为零，所以

$$
\Gamma^\theta_{\varphi\varphi}=-\frac{G_\theta}{2E}=-\sin\theta\cos\theta,\qquad\Gamma^\varphi_{\theta\varphi}=\Gamma^\varphi_{\varphi\theta}=\frac{G_\theta}{2G}=\cot\theta,
$$

其余四个都是$0$。

后一个说的是：北半球往南走，纬线圈变大，$\vb r_\varphi$跟着变长。前一个说的是：$\vb r_{\varphi\varphi}$的切向部分是$-\sin\theta\cos\theta\,\vb r_\theta$。北半球${\cos\theta>0}$，$\vb r_\theta$朝南，所以这一部分朝北。

北纬$40^\circ$处${\theta=50^\circ}$，$\Gamma^\theta_{\varphi\varphi}\approx-0.49$。飞机沿纬线向东，正东方向一路往北偏，飞行员得一直往左拐。这和[第二基本形式与法曲率](lesson:math.differential-geometry.second-fundamental-form)第 2 题的船一样。赤道上${\cos\theta=0}$，不用拐。

## 常见误区

- 「$g^{11}$就是$\frac1E$。」逆矩阵的元素一般不是原来元素的倒数。${g^{11}=\frac G{EG-F^2}}$，只在${F=0}$时才等于$\frac1E$。
- 「$\Gamma^k_{ij}$的三个指标可以随便交换。」只有两个下标能交换。例 2 里${\Gamma^\varphi_{\theta\varphi}=\cot\theta}$，把上标和第一个下标对调，得到的$\Gamma^\theta_{\varphi\varphi}$是$-\sin\theta\cos\theta$，赤道以外两者不相等。
