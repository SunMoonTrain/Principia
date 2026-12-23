---
id: math.vector-calculus.cylindrical-spherical
title: |
  柱坐标与球坐标下的三重积分
goal: |
  会把三重积分换到柱坐标和球坐标下计算。
prerequisites: [math.vector-calculus.triple-integrals, math.vector-calculus.polar-double-integrals]
minutes: 23
summary: |
  柱坐标的体积元是$s\,\dd s\dd\varphi\dd z$，球坐标的是$r^2\sin\theta\,\dd r\dd\theta\dd\varphi$。
status: reviewed
---

## 这一节要回答的问题

把地球看成一个球。从赤道到北极，走到一半是北纬$45^\circ$。把北纬$45^\circ$以北的地面和地心连起来，得到一个尖顶在地心的立体，像冰淇淋筒。它占北半球体积的一半吗？

在直角坐标下算它的体积，积分限里到处是根号。平面上换成极坐标（polar coordinates），圆盘就变成了矩形。空间里有没有类似的坐标，把圆柱、球、冰淇淋筒变成长方体？换了坐标，:term[体积元]{id="math.vector-calculus.volume-element"}（volume element）$\dd V$又该乘上什么？

## 讲解

### 柱坐标

::anchor{id="def-cylindrical"}
空间的点$(x,y,z)$用$(s,\varphi,z)$表示：$x=s\cos\varphi$，$y=s\sin\varphi$，$z=z$，其中$s\ge0$是点到$z$轴的距离，$0\le\varphi<2\pi$是在$xy$平面上从$x$轴正方向往$y$轴正方向量起的方位角（azimuthal angle）。$(s,\varphi,z)$叫作:term[柱坐标]{id="math.vector-calculus.cylindrical-coordinates"}（cylindrical coordinates）。

读法：先在地面上用极坐标定出位置，再说高度。

为什么这样定义：它就是把$xy$平面换成极坐标，$z$不变。${s=a}$（${a>0}$）是一个圆柱面，所以叫柱坐标。极坐标的两个字母在这里改写成$s$、$\varphi$。原来的$r$、$\theta$要留给下面的:term[球坐标]{id="math.vector-calculus.spherical-coordinates"}（spherical coordinates）。

边界情况：$z$轴上${s=0}$，$\varphi$可以取任何值。

::anchor{id="thm-cylindrical"}
**柱坐标下的:term[三重积分]{id="math.vector-calculus.triple-integral"}（triple integral）**　设有界的立体$\Omega$由几张连续的曲面围成，在柱坐标下由$(s,\varphi,z)$的一个区域$E$描述，$f$在$\Omega$上:term[连续]{id="math.vector-calculus.continuous"}（continuous），则$\iiint_\Omega f\,\dd V=\iiint_Ef(s\cos\varphi,s\sin\varphi,z)\,s\,\dd s\dd\varphi\dd z$，右边按$E$的形状化成:term[累次积分]{id="math.vector-calculus.iterated-integral"}（iterated integral）。

读法：和平面上的极坐标一样，多乘一个到轴的距离$s$。

:::proof
**证明思路**：先沿竖线对$z$积，剩下$xy$平面上的:term[二重积分]{id="math.vector-calculus.double-integral"}（double integral）。再把它换成极坐标，就多出因子$s$。

从小块看也一样。三个坐标各增加一点点，围成一小段圆环柱。它的底是极坐标矩形，面积约是$s\,\Delta s\Delta\varphi$，高是$\Delta z$，所以体积约是

$$
s\,\Delta s\Delta\varphi\Delta z .
$$
:::

### 球坐标

::anchor{id="def-spherical"}
空间的点用$(r,\theta,\varphi)$表示：$x=r\sin\theta\cos\varphi$，$y=r\sin\theta\sin\varphi$，$z=r\cos\theta$，其中$r\ge0$是点到原点的距离，$0\le\theta\le\pi$是和$z$轴正方向的夹角，叫作极角（polar angle），${0\le\varphi<2\pi}$是和:term[柱坐标]{id="math.vector-calculus.cylindrical-coordinates"}一样的方位角。$(r,\theta,\varphi)$叫作:term[球坐标]{id="math.vector-calculus.spherical-coordinates"}（spherical coordinates）。

读法：先说离原点多远，再用两个角说朝哪个方向。把球形的地球放在原点，北极朝着$z$轴正方向。$\varphi$相当于经度，$\theta$是从北极量起的「余纬度」（colatitude）。北纬$45^\circ$就是${\theta=\frac\pi4}$，赤道是${\theta=\frac\pi2}$。

为什么这样定义：让一个坐标取定，得到的一般是简单的曲面。

- $r$取定一个正数，是球面。
- $\theta$取定，一般是以原点为顶点的圆锥面。${\theta=\frac\pi2}$时是$xy$平面。取$0$或$\pi$时，只剩半根$z$轴。
- $\varphi$取定，是以$z$轴为边的半平面。

点到$z$轴的距离是${s=r\sin\theta}$。代入${x=s\cos\varphi}$、${y=s\sin\varphi}$，就是上面的式子，和柱坐标接得上。

边界情况：$z$轴上$\varphi$可以取任何值，原点处$\theta$也可以取任何值。

各本书的记号不一样。物理书大多像这里这样，用$\theta$表示极角。数学书常把$\theta$、$\varphi$的意思对调，用到别的书时先看清定义。这个网站的电磁学里，$\varphi$要留给电势，方位角改写成$\psi$。

::anchor{id="thm-spherical"}
**球坐标下的:term[三重积分]{id="math.vector-calculus.triple-integral"}**　设有界的立体$\Omega$由几张连续的曲面围成，在球坐标下由$(r,\theta,\varphi)$的一个区域$E$描述，$f$在$\Omega$上:term[连续]{id="math.vector-calculus.continuous"}，则$\iiint_\Omega f\,\dd V=\iiint_Ef(r\sin\theta\cos\varphi,r\sin\theta\sin\varphi,r\cos\theta)\,r^2\sin\theta\,\dd r\dd\theta\dd\varphi$。

读法：先把被积函数写成三个球坐标的式子，再乘上因子$r^2\sin\theta$。

:::proof
**证明思路**：三个坐标各增加一点点，围成的小块近似一个长方体。它的三条棱是：

- 沿半径的，长$\Delta r$。
- 沿经线的，只有$\theta$变化。这是半径为$r$的一段圆弧，长$r\Delta\theta$。
- 沿纬线的，只有$\varphi$变化。这是半径为${s=r\sin\theta}$的一段圆弧，长$r\sin\theta\,\Delta\varphi$。

三条棱两两垂直，所以体积约是

$$
r^2\sin\theta\,\Delta r\Delta\theta\Delta\varphi .
$$

严格的说明见[重积分的换元与雅可比行列式](lesson:math.vector-calculus.change-of-variables)。
:::

为什么是$r^2\sin\theta$：离原点越远，同样的角度张开的小块越大，按$r^2$长。越靠近$z$轴，纬线圆越小，小块越窄，按$\sin\theta$变小。

验算：半径为$R$的球，三层积分各自独立，

$$
\int_0^{2\pi}\int_0^\pi\int_0^Rr^2\sin\theta\,\dd r\dd\theta\dd\varphi=2\pi\cdot2\cdot\frac{R^3}3=\frac43\pi R^3 .
$$

## 几何图像

![两幅斜视图。左图是柱坐标：画出半径为 s 的圆柱面，点 P 在它上面；原点到 P 在 xy 平面上的投影的线段标着 s，xy 平面上从 x 轴量起的角标着 φ，投影到 P 的竖直虚线标着 z。右图是球坐标：点 P 到原点的线段标着 r，它和 z 轴的夹角标着 θ，它在 xy 平面上的投影和 x 轴的夹角标着 φ；P 附近画了一个小盒子，三条棱分别标着 dr、r dθ、r sinθ dφ。下方两行字：左：柱坐标，s 是到 z 轴的距离，体积元 s ds dφ dz；右：球坐标，小盒子的三条棱是 dr、r dθ、r sinθ dφ，体积元 r² sinθ dr dθ dφ。](coordinates.svg)

左图：:term[柱坐标]{id="math.vector-calculus.cylindrical-coordinates"}就是$xy$平面的极坐标加上高度$z$。

右图：:term[球坐标]{id="math.vector-calculus.spherical-coordinates"}里的小盒子，沿经线的棱长是$r\,\dd\theta$，沿纬线的棱长是$r\sin\theta\,\dd\varphi$。纬线圆的半径是$r\sin\theta$，也就是$P$到$z$轴的距离。

## 例题

### 例 1　圆柱绕轴的转动惯量

一根实心圆柱占据${x^2+y^2\le a^2}$、${0\le z\le h}$，密度处处是$\rho$。它绕$z$轴的:term[转动惯量]{id="physics.newtonian-mechanics.moment-of-inertia"}（moment of inertia）是${I=\iiint\rho\,(x^2+y^2)\,\dd V}$。意思是把每一小块的质量乘上到轴的距离的平方，再加起来。用质量$M$表示$I$。

**为什么想到这么做**：在:term[柱坐标]{id="math.vector-calculus.cylindrical-coordinates"}下，这根圆柱是一个长方体，三个坐标的范围互不相干。被积函数${x^2+y^2=s^2}$又只和$s$有关，所以三层积分各自独立。

**推导**：:term[体积元]{id="math.vector-calculus.volume-element"}里还有一个$s$，所以

$$
I=\rho\int_0^h\int_0^{2\pi}\int_0^as^2\cdot s\,\dd s\dd\varphi\dd z=\rho\cdot h\cdot2\pi\cdot\frac{a^4}4=\frac12\pi\rho a^4h .
$$

质量是${M=\rho\pi a^2h}$，代进去得${I=\frac12Ma^2}$。

高度$h$不见了：质量和半径一样时，细长的和扁平的圆柱，转动惯量相同。要是质量全都贴在侧面上，转动惯量就是$Ma^2$。实心圆柱的质量铺到了轴边，只有它的一半。

### 例 2　球里的圆锥

求球${x^2+y^2+z^2\le a^2}$里、圆锥面${z=\sqrt{x^2+y^2}}$上方那一块的体积。这就是开头的冰淇淋筒。

**为什么想到这么做**：圆锥面上的点，到$z$轴的距离等于高度，所以和$z$轴的夹角都是$\frac\pi4$。在:term[球坐标]{id="math.vector-calculus.spherical-coordinates"}下，它就是${\theta=\frac\pi4}$。这一块写成${0\le r\le a}$、${0\le\theta\le\frac\pi4}$，$\varphi$转一圈，又是一个「长方体」。

**推导**：三层积分各自独立，

$$
V=\int_0^{2\pi}\int_0^{\pi/4}\int_0^ar^2\sin\theta\,\dd r\dd\theta\dd\varphi=2\pi\Bigl(1-\cos\frac\pi4\Bigr)\frac{a^3}3 ,
$$

也就是${V=\frac{2\pi a^3}3\Bigl(1-\frac{\sqrt2}2\Bigr)\approx0.613a^3}$。验算：$\theta$的上限换成$\pi$，就回到整个球的$\frac43\pi a^3$。

半球的体积是$\frac{2\pi a^3}3$，所以这一块占半球的${1-\frac{\sqrt2}2\approx0.293}$，不到三成。角度走了一半，体积却远不到一半。因子$\sin\theta$说明了原因：靠近北极，纬线圆很小，同样的$\Delta\theta$只切出很窄的一圈。

## 常见误区

- 「:term[球坐标]{id="math.vector-calculus.spherical-coordinates"}的:term[体积元]{id="math.vector-calculus.volume-element"}是$\dd r\dd\theta\dd\varphi$。」要乘$r^2\sin\theta$：沿经线、纬线的两条棱长是$r\,\dd\theta$和$r\sin\theta\,\dd\varphi$。
- 「$\theta$也从$0$积到$2\pi$。」极角$\theta$只积到$\pi$：从$z$轴正方向转到负方向，就走遍了。绕一圈的是方位角$\varphi$。
- 「:term[柱坐标]{id="math.vector-calculus.cylindrical-coordinates"}的$s$就是到原点的距离。」$s$是到$z$轴的距离。到原点的距离是${r=\sqrt{s^2+z^2}}$。
- 「各本书的$\theta$、$\varphi$意思都一样。」有的书用$\varphi$表示极角，体积元就写成$r^2\sin\varphi\,\dd r\dd\varphi\dd\theta$。正弦里的，是从$z$轴正方向量起的那个角。换书时先看定义。
