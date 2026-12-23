---
id: physics.oscillations-waves.normal-modes
title: |
  耦合振子与简正模
goal: |
  会求两个耦合振子的简正频率和简正模，并把一般的运动写成简正模的叠加。
prerequisites: [physics.oscillations-waves.simple-harmonic-motion, math.linear-algebra.diagonalization]
minutes: 34
summary: |
  简正频率由$K\vb a=m\omega^2\vb a$给出，一般的运动是各简正模的叠加。
status: reviewed
---

## 这一节要回答的问题

在两把椅背之间拉一根松松的细绳，绳上挂两个一样的摆。推动其中一个，另一个不碰。

过一会儿，被推的那个几乎停下，没人碰过的那个反倒荡得老高。再过一会儿，又倒回来。没有谁去碰它们，它们为什么不各分一半，就这样一直荡下去？

## 讲解

### 耦合振子

先换成容易算的样子。光滑水平面上，两个质量都是$m$的物块串在两面墙之间。左墙和物块 1 之间、物块 2 和右墙之间，各是劲度系数（spring constant）为$k$的轻弹簧。两个物块之间是劲度系数为$\kappa$的轻弹簧，它相当于那根细绳。

两个物块离开平衡位置的位移，记作$x_1$、$x_2$，向右为正。中间的弹簧伸长了$x_2-x_1$，所以

$$
m\ddot x_1=-kx_1+\kappa(x_2-x_1),\qquad m\ddot x_2=-\kappa(x_2-x_1)-kx_2.
$$

写成矩阵，就是${\ddot{\vb x}=-\frac1mK\vb x}$，其中

$$
\vb x=\begin{pmatrix}x_1\\x_2\end{pmatrix},\qquad K=\begin{pmatrix}k+\kappa&-\kappa\\-\kappa&k+\kappa\end{pmatrix} .
$$

::anchor{id="def-coupled-oscillators"}
几个振子之间用弹簧之类的东西连着，一个振子的位移会改变另一个振子受的力。这样的一组振子叫作:term[耦合振子]{id="physics.oscillations-waves.coupled-oscillators"}（coupled oscillators）。上面的两个物块，$\kappa$和$k$比起来越小，耦合越弱。

读法：动一个，另一个受的力就跟着变。

为什么这样定义：方程里的$\kappa x_2$，让物块 1 的加速度依赖物块 2 的位移，反过来也一样。两个方程得一起解，「耦合」说的就是这种互相牵连。在矩阵里，它就是$K$的非对角元。

边界情况：${\kappa=0}$时，两个方程互不相干。那是两个各自振动的振子，不算耦合。

### 简正模

::anchor{id="def-normal-mode"}
各振子的位移都是同一个$\cos(\omega t+\varphi)$乘一个常数，写成${\vb x=\vb a\cos(\omega t+\varphi)}$（${\omega>0}$，${\vb a\ne\vb0}$是常向量，分量可正可负，负的表示反向）。这样的运动叫作:term[简正模]{id="physics.oscillations-waves.normal-mode"}（normal mode），$\omega$叫作这个简正模的:term[简正频率]{id="physics.oscillations-waves.normal-frequency"}（normal frequency）。

读法：所有振子步调一致，同时到最远处，同时经过平衡位置。

为什么这样定义：简正模里，各振子的位移之比一直不变。整个系统像一个振子那样做:term[简谐运动]{id="physics.oscillations-waves.simple-harmonic-motion"}（simple harmonic motion），只是各部分振得大小不同，方向可能相反。

边界情况：只拉开物块 1，物块 2 不动，然后放手，这不是简正模。开始时${x_2=0}$，后来物块 2 动起来，位移之比在变（例 1）。

::anchor{id="thm-normal-modes"}
定理：对上面的两个物块，${\vb x=\vb a\cos(\omega t+\varphi)}$（${\omega>0}$，${\vb a\ne\vb0}$）是简正模，当且仅当${K\vb a=m\omega^2\vb a}$，即$\vb a$是$K$的特征向量（eigenvector），$m\omega^2$是对应的特征值（eigenvalue）。简正频率有两个：${\omega_1=\sqrt{k/m}}$，$\vb a$正比于$(1,1)$；${\omega_2=\sqrt{(k+2\kappa)/m}}$，$\vb a$正比于$(1,-1)$。

:::proof
**证明思路**：代入方程，

$$
-\omega^2\vb a\cos(\omega t+\varphi)=-\frac1mK\vb a\cos(\omega t+\varphi) .
$$

它对所有$t$成立，就是${K\vb a=m\omega^2\vb a}$（见[特征值与特征向量](lesson:math.linear-algebra.eigenvalues#def-eigen)）。再求特征值：

$$
\det(K-\lambda I)=(k+\kappa-\lambda)^2-\kappa^2=0,\qquad \lambda=k\ \text{或}\ k+2\kappa .
$$

代回去，求出两个特征向量。
:::

读法：两个物块只有两种整齐的振法。

- 同向的一种：两个物块一起往左、一起往右，中间的弹簧不伸不缩。各自只受旁边那根弹簧的力，所以:term[角频率]{id="physics.oscillations-waves.angular-frequency"}（angular frequency）就是$\sqrt{k/m}$。
- 反向的一种：一个往左，另一个就往右，中间的弹簧也被拉长、压短。:term[回复力]{id="physics.oscillations-waves.restoring-force"}（restoring force）更大，振得更快。

### 一般的运动是简正模的叠加

::anchor{id="thm-mode-superposition"}
定理：上面两个物块的每个运动，都可以写成$\vb x=C_1\begin{pmatrix}1\\1\end{pmatrix}\cos(\omega_1t+\varphi_1)+C_2\begin{pmatrix}1\\-1\end{pmatrix}\cos(\omega_2t+\varphi_2)$。常数$C_1$、$C_2$、$\varphi_1$、$\varphi_2$由两个物块的初位置和初速度定，$C_1$、$C_2$可以是零。

:::proof
**证明思路**：$K$有两个不同的特征值，能对角化（diagonalize，见[对角化](lesson:math.linear-algebra.diagonalization#thm-distinct-independent)）：

$$
K=PDP^{-1},\qquad P=\begin{pmatrix}1&1\\1&-1\end{pmatrix},\quad D=\begin{pmatrix}k&0\\0&k+2\kappa\end{pmatrix} .
$$

令${\vb y=P^{-1}\vb x}$，也就是

$$
y_1=\frac{x_1+x_2}2,\qquad y_2=\frac{x_1-x_2}2 .
$$

方程就变成互不相干的两个：

$$
\ddot y_1=-\omega_1^2y_1,\qquad \ddot y_2=-\omega_2^2y_2 .
$$

由[简谐运动](lesson:physics.oscillations-waves.simple-harmonic-motion#thm-shm-solution)，$y_1$、$y_2$各是一个:term[简谐运动]{id="physics.oscillations-waves.simple-harmonic-motion"}，或者恒为零。${\vb x=P\vb y}$就是要证的式子。

两个物块的初位置、初速度，给出$y_1$、$y_2$的初值。由此定出各自的:term[振幅]{id="physics.oscillations-waves.amplitude"}（amplitude）和:term[初相]{id="physics.oscillations-waves.initial-phase"}（initial phase）。
:::

读法：再乱的运动，也只是两种整齐的振法同时进行。它们各振各的，互不干扰。

## 几何图像

:::anim{component="oscillator"}
masses: [1, 1]
springs: [1, c, 1]
initial: [1, s]
dt: 0.01
sliders:
  - name: s
    min: -1
    max: 1
    step: 0.05
    default: 1
    label: |
      物块 2 的初始位移$s$
  - name: c
    min: 0.1
    max: 2
    step: 0.05
    default: 1
    label: |
      中间弹簧的劲度系数$\kappa$（以$k$为单位）
:::

两个物块从静止放开，物块 1 的初始位移是$1$。

- ${s=1}$是同向的:term[简正模]{id="physics.oscillations-waves.normal-mode"}，两条曲线重合。
- ${s=-1}$是反向的简正模，两条曲线一正一负，振得更快。
- $s$取别的值时，两个简正模叠在一起，每个物块的位移都不再是一条余弦曲线。

再把$\kappa$调到$0.2$左右，物块 2 的初始位移调到$0$。振动从物块 1 慢慢地几乎全部转到物块 2，再转回来（例 2）。

## 例题

### 例 1　只拉开一个物块

三根弹簧一样硬，即${\kappa=k}$。把物块 1 拉开$A$，物块 2 留在平衡位置，两个同时由静止放开，求$x_1(t)$、$x_2(t)$。

**为什么想到这么做**：初始位移$(A,0)$不是特征向量，却能拆成两个:term[简正模]{id="physics.oscillations-waves.normal-mode"}的形状：

$$
(A,0)=\frac A2(1,1)+\frac A2(1,-1) .
$$

两个简正模各自独立地振动，分别算出来，再加起来。

**推导**：${\kappa=k}$时，${\omega_1=\sqrt{k/m}}$，${\omega_2=\sqrt{3k/m}}$。初速度为零，两个简正模都从最大位移出发，:term[初相]{id="physics.oscillations-waves.initial-phase"}都是$0$。所以

$$
x_1=\frac A2(\cos\omega_1t+\cos\omega_2t),\qquad x_2=\frac A2(\cos\omega_1t-\cos\omega_2t) .
$$

开始时，两个简正模在物块 2 那里正好抵消，所以它在平衡位置。它们快慢不同，马上就错开，物块 2 也就动了起来。

${\frac{\omega_2}{\omega_1}=\sqrt3}$不是有理数，两个简正模不会再同时走完整数个来回。所以两个物块永远不会精确地回到开始的状态。看上去很乱的运动，拆开来却只是两个余弦。

### 例 2　弱耦合时振动来回转移

中间的弹簧很软（${\kappa\ll k}$），同样只拉开物块 1。多久以后，振动几乎全部转到物块 2 上？

**为什么想到这么做**：解的形式和例 1 一样，只是${\omega_2=\sqrt{(k+2\kappa)/m}}$和$\omega_1$很接近。两个:term[频率]{id="physics.oscillations-waves.frequency"}（frequency）相近的余弦相加减，用和差化积。

**推导**：记${\bar\omega=\frac{\omega_1+\omega_2}2}$，${\Delta\omega=\omega_2-\omega_1}$，和差化积得

$$
x_1=A\cos\frac{\Delta\omega\,t}2\cos\bar\omega t,\qquad x_2=A\sin\frac{\Delta\omega\,t}2\sin\bar\omega t .
$$

两个物块都以$\bar\omega$快速振动，:term[振幅]{id="physics.oscillations-waves.amplitude"}慢慢此消彼长：物块 1 的是$A\bigl|\cos\frac{\Delta\omega\,t}2\bigr|$，物块 2 的是$A\bigl|\sin\frac{\Delta\omega\,t}2\bigr|$。

${t=\frac\pi{\Delta\omega}}$时，物块 1 几乎停下，振动转到了物块 2 上。再过$\frac\pi{\Delta\omega}$，又转回来。

${\kappa\ll k}$时，${\Delta\omega\approx\omega_1\frac\kappa k}$。例如$\kappa$是$k$的百分之一，物块大约来回振动 50 次，才转过去一趟。耦合越弱，转得越慢，可是总会转过去。

开头的两个摆，摆角不大时也是这样。它们一模一样，也有同向、反向两种整齐的摆法，快慢只差一点点。开始时，两种摆法在没人碰的那个摆上正好抵消。后来它们慢慢错开，到了某个时候，改在被推的那个摆上抵消，它就几乎停下了。

两种摆法一直在错开，所以停不在各分一半的地方。空气阻力会让它们越摆越低，这里没有算。

## 常见误区

- 「一般的运动里，每个物块都在做:term[简谐运动]{id="physics.oscillations-waves.simple-harmonic-motion"}。」只有:term[简正模]{id="physics.oscillations-waves.normal-mode"}里才是。一般的运动里，每个物块的位移是两个:term[频率]{id="physics.oscillations-waves.frequency"}不同的余弦之和（例 1）。
- 「简正模里，各物块的:term[振幅]{id="physics.oscillations-waves.amplitude"}之比由初始条件决定。」这个比由$K$的特征向量定，是系统本身的性质。初始条件只决定每个简正模占多少，:term[初相]{id="physics.oscillations-waves.initial-phase"}是多少。
- 「耦合很弱，两个物块就几乎互不影响。」如果两个物块一样重，两边的弹簧一样硬，又没有阻力，再弱的耦合也能把振动几乎全部转过去。只是要等更久（例 2）。
