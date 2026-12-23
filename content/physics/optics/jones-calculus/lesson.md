---
id: physics.optics.jones-calculus
title: |
  琼斯矩阵
goal: |
  会用琼斯矢量和琼斯矩阵计算偏振光通过一串光学元件后的偏振态。
prerequisites: [physics.optics.birefringence]
minutes: 51
summary: |
  偏振态写成复数列向量，元件写成矩阵，一串元件就是矩阵的乘积。
status: reviewed
---

## 这一节要回答的问题

摄影师在镜头前装一片偏振镜，转到合适的角度，水面、玻璃的反光就压下去了。常见的一种偏振镜有两层：前面是一片:term[偏振片]{id="physics.optics.polarizer"}（polarizer），后面贴着一层透明的薄膜。

把它翻过来，让薄膜朝外，再举到镜头前。两层还是那两层，只是先后换了。可是现在怎么转，反光也压不下去。

那层透明的薄膜做了什么？先后换一下，为什么差这么多？

## 讲解

那层薄膜是一片:term[四分之一波片]{id="physics.optics.quarter-wave-plate"}（quarter-wave plate）。光每过一个元件，就要把电场沿新的方向分解一次，再记下两个分量的振幅和相位差。元件一多，很容易乱。

下面换一种记法：偏振态（state of polarization）写成一个列向量，每个元件写成一个矩阵。

### 琼斯矢量

按[偏振](lesson:physics.optics.polarization)里的写法，沿$z$方向传播的单色光，电场的两个分量是

$$
E_x=A_x\cos(\omega t-kz),\qquad E_y=A_y\cos(\omega t-kz-\delta) .
$$

改用复数表示（见[复数表示与旋转矢量](lesson:physics.oscillations-waves.phasors)）：

$$
E_x=\operatorname{Re}\bigl(\tilde E_xe^{i(\omega t-kz)}\bigr),\qquad E_y=\operatorname{Re}\bigl(\tilde E_ye^{i(\omega t-kz)}\bigr) .
$$

$\tilde E_x$、$\tilde E_y$叫作:term[复振幅]{id="physics.electromagnetism.complex-amplitude"}（complex amplitude）。两组式子一比，

$$
\tilde E_x=A_x,\qquad \tilde E_y=A_ye^{-i\delta} .
$$

复振幅的模是振幅，辐角（argument）是初相位。相位落后$\delta$，就乘$e^{-i\delta}$。

::anchor{id="def-jones-vector"}
把完全偏振的单色光的电场两个分量的复振幅，排成列向量${\vb J=\begin{pmatrix}\tilde E_x\\\tilde E_y\end{pmatrix}}$，它叫作这束光的:term[琼斯矢量]{id="physics.optics.jones-vector"}（Jones vector）。

读法：上面一个数管$x$方向，下面一个数管$y$方向。每个数既说振动有多大，又说步调早晚。

为什么这样定义：偏振态由$A_x$、$A_y$和相位差$\delta$决定。两个复数的模和辐角之差，正好记下了这三个数。光强也读得出来，它正比于${|\tilde E_x|^2+|\tilde E_y|^2}$。

边界情况：$\vb J$乘一个不为 0 的复数$c$，两个分量按同样的倍数变，相位挪动得也一样多。偏振态不变，只是光强变成$|c|^2$倍。所以$\begin{pmatrix}1\\-1\end{pmatrix}$和$\begin{pmatrix}i\\-i\end{pmatrix}$，都是沿$135^\circ$方向的线偏振（linear polarization）光。

常把琼斯矢量归一化，使${|\tilde E_x|^2+|\tilde E_y|^2=1}$。几种常见的偏振态，归一化以后是：

| 偏振态 | 琼斯矢量 |
| --- | --- |
| 沿$x$方向线偏振 | $\begin{pmatrix}1\\0\end{pmatrix}$ |
| 沿和$x$轴成$\theta$的方向线偏振 | $\begin{pmatrix}\cos\theta\\\sin\theta\end{pmatrix}$ |
| :term[右旋圆偏振]{id="physics.optics.circular-polarization"}（right circular polarization） | $\frac1{\sqrt2}\begin{pmatrix}1\\i\end{pmatrix}$ |
| 左旋圆偏振 | $\frac1{\sqrt2}\begin{pmatrix}1\\-i\end{pmatrix}$ |

拿右旋圆偏振核对一下。下面一个数除以上面一个数，得${i=e^{i\pi/2}}$。所以${\delta=-\frac\pi2}$，$E_y$超前四分之一周期。迎着光看，电场顺时针转，和[偏振](lesson:physics.optics.polarization#def-circular)里的叫法一致。

许多书把电场写成$\operatorname{Re}\bigl(\tilde Ee^{i(kz-\omega t)}\bigr)$，复振幅就要取共轭。右旋圆偏振在那里写成$\frac1{\sqrt2}\begin{pmatrix}1\\-i\end{pmatrix}$。对照别的书时，要先看清它用哪种写法。

### 琼斯矩阵

光穿过:term[偏振片]{id="physics.optics.polarizer"}、:term[波片]{id="physics.optics.wave-plate"}（wave plate）这类元件，两束光叠加起来射入，射出的就是各自射出光的叠加。所以射出光的两个分量，都是入射光两个分量的线性组合（linear combination）。这正好写成矩阵乘列向量。

::anchor{id="def-jones-matrix"}
光学元件把入射光的:term[琼斯矢量]{id="physics.optics.jones-vector"}变成射出光的琼斯矢量，${\vb J_{\text{出}}=M\vb J_{\text{入}}}$，这个$2\times2$复矩阵$M$叫作元件的:term[琼斯矩阵]{id="physics.optics.jones-matrix"}（Jones matrix）。

读法：射进来什么偏振态，乘上$M$，就知道射出去是什么。

为什么这样定义：矩阵的第一列，是沿$x$线偏振的光射出后的琼斯矢量。第二列是沿$y$线偏振的光射出后的（见[矩阵与矩阵乘法](lesson:math.linear-algebra.matrices)）。知道这两束光怎样变，任意偏振态怎样变就都知道了。

整个矩阵乘一个相位因子，偏振态和光强都不受影响，下面一律略去。光穿过玻璃，两个分量一起晚到的那一部分相位，就是这种因子。

边界情况：不是什么光、什么元件都能这样算。

- :term[自然光]{id="physics.optics.natural-light"}（natural light）的偏振态无规则地变，没有确定的琼斯矢量。要算它，得拆成两束互相垂直、步调不相关的线偏振光，各算各的，再把光强相加。
- 线偏振光穿过一杯牛奶，散射许多次，出来的光里混进了自然光。牛奶就没有琼斯矩阵。

::anchor{id="thm-jones-matrices"}
定理（两种元件的琼斯矩阵）：（1）:term[透振方向]{id="physics.optics.transmission-axis"}（transmission axis）和$x$轴成$\theta$的理想偏振片，琼斯矩阵是${P(\theta)=\begin{pmatrix}\cos^2\theta&\sin\theta\cos\theta\\\sin\theta\cos\theta&\sin^2\theta\end{pmatrix}}$。（2）:term[快轴]{id="physics.optics.fast-axis"}（fast axis）沿$x$轴、相位差为$\delta$的波片，琼斯矩阵是${W=\begin{pmatrix}1&0\\0&e^{-i\delta}\end{pmatrix}}$。:term[四分之一波片]{id="physics.optics.quarter-wave-plate"}是${\delta=\frac\pi2}$，:term[二分之一波片]{id="physics.optics.half-wave-plate"}（half-wave plate）是${\delta=\pi}$。

读法：偏振片只留下沿透振方向的一份，波片只让慢的一份晚到。

:::proof
**证明思路**：（1）透振方向的单位向量是${\vb u=(\cos\theta,\sin\theta)}$。偏振片只放过沿它的分量，射出的是

$$
(\tilde E_x\cos\theta+\tilde E_y\sin\theta)\begin{pmatrix}\cos\theta\\\sin\theta\end{pmatrix} ,
$$

展开就是$P(\theta)\vb J$。

（2）快轴沿$x$，:term[慢轴]{id="physics.optics.slow-axis"}（slow axis）就沿$y$。沿慢轴的分量多落后$\delta$，即$\tilde E_y$乘上$e^{-i\delta}$，另一个分量不变。
:::

::anchor{id="thm-jones-product"}
定理（转动和串联）：（1）把琼斯矩阵为$M$的元件绕光的传播方向转过$\theta$，从$x$轴转向$y$轴为正，琼斯矩阵变成$R(\theta)MR(-\theta)$，其中${R(\theta)=\begin{pmatrix}\cos\theta&-\sin\theta\\\sin\theta&\cos\theta\end{pmatrix}}$。（2）光依次通过琼斯矩阵为$M_1,M_2,\dots,M_n$的元件，总的琼斯矩阵是$M_n\cdots M_2M_1$。

读法：元件转了，就先换到它自己的坐标里去算，算完再换回来。几个元件串起来，就把矩阵乘起来，先遇到的写在右边。

:::proof
**证明思路**：（1）$R(-\theta)$把$\vb J$换成元件自己的坐标里的分量。在那里元件没有转，乘$M$就行。最后用$R(\theta)$换回原来的坐标。

（2）每过一个元件，就在左边乘一个矩阵：先是$M_1\vb J$，再是$M_2(M_1\vb J)$，依此类推。
:::

### 先后为什么不能换

矩阵乘法（matrix multiplication）一般不能交换，元件的先后也就不能随便调换。拿开头的偏振镜来算。

:term[偏振片]{id="physics.optics.polarizer"}的:term[透振方向]{id="physics.optics.transmission-axis"}沿$x$轴，薄膜是:term[四分之一波片]{id="physics.optics.quarter-wave-plate"}，:term[快轴]{id="physics.optics.fast-axis"}和$x$轴成$45^\circ$。由[转动的那条定理](lesson:physics.optics.jones-calculus#thm-jones-product)，

$$
P=\begin{pmatrix}1&0\\0&0\end{pmatrix},\qquad Q=R(45^\circ)\begin{pmatrix}1&0\\0&-i\end{pmatrix}R(-45^\circ)=\frac12\begin{pmatrix}1-i&1+i\\1+i&1-i\end{pmatrix} .
$$

正着装，光先过偏振片，总矩阵是$QP$。翻过来，光先过薄膜，总矩阵是$PQ$：

$$
QP=\frac12\begin{pmatrix}1-i&0\\1+i&0\end{pmatrix},\qquad PQ=\frac12\begin{pmatrix}1-i&1+i\\0&0\end{pmatrix} .
$$

设反光沿和$x$轴成$\varphi$的方向线偏振，光强是$I_0$。它的:term[琼斯矢量]{id="physics.optics.jones-vector"}正比于$\begin{pmatrix}\cos\varphi\\\sin\varphi\end{pmatrix}$。分别乘上两个矩阵，再算光强：

- 正着装，射出的光强是$I_0\cos^2\varphi$。转动滤镜，$\varphi$跟着变。转到${\varphi=90^\circ}$，反光就全挡住了。
- 翻过来，射出的是沿$x$方向的一个分量，大小正比于${\frac12\bigl|(1-i)\cos\varphi+(1+i)\sin\varphi\bigr|=\frac1{\sqrt2}}$。光强总是$\frac{I_0}2$，和$\varphi$无关。

所以翻过来以后，不管怎样转，反光都只减半，景物也减半，等于没有压。两个矩阵乘积不同，说的就是这件事。至于正着装时薄膜有什么用，例 1 来算。

有的偏振态通过元件，还是原来的样子。它们满足${M\vb J=\lambda\vb J}$，也就是说，$\vb J$是矩阵的特征向量（eigenvector），$\lambda$是特征值（eigenvalue）。见[特征值与特征向量](lesson:math.linear-algebra.eigenvalues)。例如：

- :term[波片]{id="physics.optics.wave-plate"}$W$的特征向量，是沿快轴和沿:term[慢轴]{id="physics.optics.slow-axis"}的线偏振。特征值是$1$和$e^{-i\delta}$，模都是 1，光原样通过。
- 偏振片$P$的特征值是$1$和$0$。沿透振方向线偏振的光全部透过。垂直的一份乘上 0，全被挡住，没有光射出。

## 几何图像

:::anim{component="linear-map-2d"}
steps:
  - matrix: [["cos(a*pi/180)^2", "sin(a*pi/180)*cos(a*pi/180)"], ["sin(a*pi/180)*cos(a*pi/180)", "sin(a*pi/180)^2"]]
    label: |
      偏振片，透振方向和$x$轴成$\alpha$
  - matrix: [["cos(2*b*pi/180)", "sin(2*b*pi/180)"], ["sin(2*b*pi/180)", "-cos(2*b*pi/180)"]]
    label: |
      二分之一波片，快轴和$x$轴成$\beta$
range: { x: [-1.6, 1.6], y: [-1.6, 1.6] }
show: [grid]
vectors:
  - x: 1
    y: 0
    label: |
      入射光的电场：沿$x$方向线偏振
sliders:
  - name: a
    min: 0
    max: 180
    step: 15
    default: 30
    label: |
      偏振片的透振方向$\alpha$（度）
  - name: b
    min: 0
    max: 180
    step: 7.5
    default: 60
    label: |
      二分之一波片的快轴$\beta$（度）
:::

沿$x$方向线偏振的光先过一片:term[偏振片]{id="physics.optics.polarizer"}，再过一片:term[二分之一波片]{id="physics.optics.half-wave-plate"}。图上的向量是它的:term[琼斯矢量]{id="physics.optics.jones-vector"}$\begin{pmatrix}1\\0\end{pmatrix}$。这两个元件的:term[琼斯矩阵]{id="physics.optics.jones-matrix"}都是实矩阵，可以直接画成平面上的线性变换（linear transformation）。

第 1 步，偏振片把整个平面压到:term[透振方向]{id="physics.optics.transmission-axis"}这条线上。电场只剩沿它的分量，长度乘$|\cos\alpha|$，光强乘$\cos^2\alpha$。这就是:term[马吕斯定律]{id="physics.optics.malus-law"}（Malus's law）。

第 2 步，二分之一波片的矩阵是关于:term[快轴]{id="physics.optics.fast-axis"}的镜面反射。电场翻到快轴的另一侧，长度不变。默认${\alpha=30^\circ}$、${\beta=60^\circ}$，射出的光沿竖直方向线偏振。

动画只是从单位矩阵（identity matrix）到这两个矩阵的过渡，中间的画面不代表光在元件里的变化。例如第 2 步中途，电场矢量会先变短再恢复，默认值时从约$0.87$缩到$0.75$。

## 例题

### 例 1　偏振镜后面的薄膜有什么用

单反相机里有一面半透半反的镜子，把光分给取景器和对焦的元件。它对不同方向的线偏振光，反射得不一样多。镜头前要是只装一片:term[偏振片]{id="physics.optics.polarizer"}，偏振片一转，分到对焦元件的光就跟着变，测光和对焦会出错。

现在后面加一片:term[四分之一波片]{id="physics.optics.quarter-wave-plate"}。取它的:term[快轴]{id="physics.optics.fast-axis"}为$x$轴，从偏振片射来的光沿和$x$轴成$45^\circ$的方向线偏振。波片射出的光是什么偏振态？

再看最极端的情形：把那面镜子换成一片理想偏振片，:term[透振方向]{id="physics.optics.transmission-axis"}和$x$轴成$\theta$。透过它的光强占多少？

**为什么想到这么做**：写出入射光的:term[琼斯矢量]{id="physics.optics.jones-vector"}，依次在左边乘两个元件的:term[琼斯矩阵]{id="physics.optics.jones-matrix"}，最后算模的平方。

**推导**：入射光归一化以后是$\frac1{\sqrt2}\begin{pmatrix}1\\1\end{pmatrix}$。过四分之一波片：

$$
\begin{pmatrix}1&0\\0&-i\end{pmatrix}\cdot\frac1{\sqrt2}\begin{pmatrix}1\\1\end{pmatrix}=\frac1{\sqrt2}\begin{pmatrix}1\\-i\end{pmatrix} .
$$

这是:term[左旋圆偏振]{id="physics.optics.circular-polarization"}光，和[双折射与波片](lesson:physics.optics.birefringence#thm-wave-plates)里的结论一致。再过透振方向成$\theta$的偏振片，射出的是

$$
P(\theta)\cdot\frac1{\sqrt2}\begin{pmatrix}1\\-i\end{pmatrix}=\frac{\cos\theta-i\sin\theta}{\sqrt2}\begin{pmatrix}\cos\theta\\\sin\theta\end{pmatrix} .
$$

它沿透振方向线偏振，光强占${\frac{|\cos\theta-i\sin\theta|^2}2=\frac12}$，和$\theta$无关。

所以有了这层薄膜，不管滤镜转到哪里，进相机的都是圆偏振光。镜子不管偏向哪个方向的线偏振光，分到的都一样多，对焦就不受影响。薄膜对压反光没有帮助，它照顾的是后面的相机。

### 例 2　转动的二分之一波片

激光器射出的光，偏振方向是固定的，机身又重，不便转动。实验室里常在光路上插一片:term[二分之一波片]{id="physics.optics.half-wave-plate"}，转动它来调偏振方向。

求:term[快轴]{id="physics.optics.fast-axis"}和$x$轴成$\theta$的二分之一波片的:term[琼斯矩阵]{id="physics.optics.jones-matrix"}，并说明它怎样改变线偏振光的偏振方向。

**为什么想到这么做**：快轴沿$x$轴时，矩阵是$\begin{pmatrix}1&0\\0&-1\end{pmatrix}$。转过$\theta$，就在两边乘上$R(\theta)$和$R(-\theta)$。

**推导**：先乘左边两个矩阵，再乘第三个：

$$
R(\theta)\begin{pmatrix}1&0\\0&-1\end{pmatrix}R(-\theta)=\begin{pmatrix}\cos\theta&\sin\theta\\\sin\theta&-\cos\theta\end{pmatrix}\begin{pmatrix}\cos\theta&\sin\theta\\-\sin\theta&\cos\theta\end{pmatrix}=\begin{pmatrix}\cos2\theta&\sin2\theta\\\sin2\theta&-\cos2\theta\end{pmatrix} .
$$

让它作用在沿$\varphi$方向的线偏振光上：

$$
\begin{pmatrix}\cos2\theta&\sin2\theta\\\sin2\theta&-\cos2\theta\end{pmatrix}\begin{pmatrix}\cos\varphi\\\sin\varphi\end{pmatrix}=\begin{pmatrix}\cos(2\theta-\varphi)\\\sin(2\theta-\varphi)\end{pmatrix} .
$$

射出光沿$2\theta-\varphi$的方向线偏振，和入射的方向关于快轴对称。

所以:term[波片]{id="physics.optics.wave-plate"}转过一个角度，射出光的偏振方向就转过两倍的角度。波片转$45^\circ$，偏振方向就转了$90^\circ$，激光器一动也不用动。

## 常见误区

- 「光先过$M_1$再过$M_2$，总的:term[琼斯矩阵]{id="physics.optics.jones-matrix"}是$M_1M_2$。」后过的元件乘在左边，是$M_2M_1$。两个矩阵一般不能交换，顺序写反了，结果多半就不同。
- 「:term[琼斯矢量]{id="physics.optics.jones-vector"}不同，偏振态就不同。」两个琼斯矢量只差一个不为 0 的复数因子时，偏振态相同，只有光强和整体的相位可能不同。
- 「:term[自然光]{id="physics.optics.natural-light"}的琼斯矢量是$\frac1{\sqrt2}\begin{pmatrix}1\\1\end{pmatrix}$，因为两个方向一样强。」它的两个分量步调一致，是沿$45^\circ$的线偏振光。自然光的偏振态无规则地变，没有琼斯矢量。
- 「:term[右旋圆偏振]{id="physics.optics.circular-polarization"}光的琼斯矢量一定是$\frac1{\sqrt2}\begin{pmatrix}1\\-i\end{pmatrix}$。」这取决于复数表示用$e^{i\omega t}$还是$e^{-i\omega t}$。按这里的写法，它是左旋圆偏振光。
