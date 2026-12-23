---
id: physics.electromagnetism.fresnel-equations
title: |
  界面上的反射与折射：菲涅耳公式
goal: |
  会用电磁场的边界条件推出反射定律、折射定律和菲涅耳公式。
prerequisites: [physics.electromagnetism.waves-in-media, physics.oscillations-waves.reflection-transmission]
minutes: 60
summary: |
  边界条件定出反射、折射的方向和反射光、透射光的振幅。
status: reviewed
---

## 这一节要回答的问题

晴天在河边钓鱼，水面的反光晃得人看不清水下。戴上:term[偏振]{id="physics.electromagnetism.wave-polarization"}（polarization）太阳镜，反光一下子暗了，鱼就露了出来。把镜片转过$90^\circ$，反光又回来了。

这种镜片只让:term[电场]{id="physics.electromagnetism.electric-field"}（electric field）沿某个方向振动的光通过。阳光里各个方向的振动本来一样多，怎么从水面上反射一下，就偏向了一个方向？

## 讲解

### 随时间变化的场在界面上的条件

下面考虑两种均匀线性介质的平面交界面。界面不动，上面没有:term[自由电荷]{id="physics.electromagnetism.free-charge"}（free charge）和:term[自由电流]{id="physics.electromagnetism.free-current"}（free current）。

场不随时间变时，这样的界面上要满足什么条件，前面已经得到：

- :term[静电场]{id="physics.electromagnetism.electric-field"}（electrostatic field）的条件，见[电位移与线性电介质](lesson:physics.electromagnetism.electric-displacement#thm-boundary)。
- :term[磁场]{id="physics.electromagnetism.magnetic-field"}（magnetic field）的条件，见[磁场强度与线性磁介质](lesson:physics.electromagnetism.magnetic-intensity#thm-magnetic-boundary)。

光的场变化得极快，这些条件照样成立。

::anchor{id="thm-em-boundary"}
定理（界面上的边界条件）：两种线性介质的交界面上没有自由电荷和自由电流时，即使场随时间变化，$\vb D$和$\vb B$垂直于界面的分量在两侧也相等，$\vb E$和$\vb H$平行于界面的分量在两侧也相等。

读法：场变得再快，紧贴界面的两侧也要接得上，接法和静止时一样。

:::proof
**证明思路**：先看垂直的分量。取跨过界面的扁圆柱面，两个底面紧贴界面。由${\divg\vb D=0}$和${\divg\vb B=0}$，得到它们在两侧相等，和静止时一样。

再看平行的分量。取跨过界面的扁矩形回路，两条长边紧贴界面。比起静止时，:term[法拉第定律]{id="physics.electromagnetism.faraday-law"}（Faraday's law of induction）和:term[安培-麦克斯韦定律]{id="physics.electromagnetism.ampere-maxwell-law"}（Ampère–Maxwell law）的积分形式各多出一项：

$$
-\dv{}{t}\int\vb B\cdot\dd\vb a,\qquad \dv{}{t}\int\vb D\cdot\dd\vb a .
$$

让矩形越来越扁，围住的面积趋于零。场的变化率有限，这两项也就趋于零，于是

$$
\oint\vb E\cdot\dd\vb l=0,\qquad \oint\vb H\cdot\dd\vb l=0 .
$$

两条长边上的平行分量因此相等。
:::

### 反射定律和折射定律

取界面为${z=0}$平面，$z$轴从介质 1 指向介质 2。两种介质的:term[折射率]{id="physics.electromagnetism.refractive-index"}（refractive index）分别是$n_1$、$n_2$。它们都不显磁性，${\mu=\mu_0}$。

一列平面波（plane wave）从介质 1 射到界面上，分成两列。回到介质 1 的叫反射波（reflected wave），进入介质 2 的叫透射波（transmitted wave）。

::anchor{id="def-incidence"}
入射波的传播方向和界面的法线确定的平面，叫作入射面（plane of incidence）。入射波、反射波、透射波的传播方向和法线的夹角，分别叫作入射角（angle of incidence）$\theta_{\mathrm I}$、反射角（angle of reflection）$\theta_{\mathrm R}$和折射角（angle of refraction）$\theta_{\mathrm T}$。

读法：角都从法线量起，不从界面量起。光擦着水面射来，入射角接近$90^\circ$。

为什么这样定义：界面绕法线怎样转都一样。一列波的方向，说清它在哪个包含法线的平面里、和法线成多大的角，就够了。

边界情况：垂直入射时${\theta_{\mathrm I}=0}$，任何包含法线的平面都可以当作入射面。

下面取入射面为$xz$平面，入射波的波矢（wave vector）是

$$
\vb k_{\mathrm I}=k_1(\sin\theta_{\mathrm I},\,0,\,\cos\theta_{\mathrm I}),\qquad k_1=\frac{n_1\omega}{c} .
$$

::anchor{id="thm-reflection-refraction"}
定理（反射定律和折射定律）：平面波射到两种均匀线性介质的平面界面上时，反射波、透射波的频率和入射波相同，传播方向都在入射面内。反射角是${\theta_{\mathrm R}=\theta_{\mathrm I}}$。只要${n_1\sin\theta_{\mathrm I}<n_2}$，折射角就满足${n_1\sin\theta_{\mathrm I}=n_2\sin\theta_{\mathrm T}}$。

读法：反射光和入射光在法线两侧，倾斜得一样多。折射光在折射率大的一侧，离法线更近。

:::proof
**证明思路**：三列波的场都按$\cos(\vb k\cdot\vb r-\omega t+\xi)$变化，$\xi$是各自的初相。在界面上，它们只随$x$、$y$、$t$变。

边界条件要在界面上每一点、每一时刻都成立。三者的相位就只能以同样的方式随$x$、$y$、$t$变。所以三列波的$\omega$相同，波矢的$x$分量、$y$分量也相同。

入射波的$k_y$是零，另外两列波的$k_y$也是零，它们都在入射面内。

反射波和入射波在同一种介质里，波矢一样长。$x$分量又相等，所以${k_1\sin\theta_{\mathrm R}=k_1\sin\theta_{\mathrm I}}$。

透射波的波矢长${k_2=\frac{n_2\omega}{c}}$。$x$分量相等，就是${k_2\sin\theta_{\mathrm T}=k_1\sin\theta_{\mathrm I}}$，约去$\frac\omega c$就得到折射定律。
:::

边界情况：${n_1\sin\theta_{\mathrm I}>n_2}$时，没有哪个$\theta_{\mathrm T}$能满足折射定律。这只在光从折射率大的一侧射来时才会发生，本节最后再讲。

这个证明只用到，边界条件对界面上每一点、每一时刻都成立，没有用到条件的具体形式。所以声波、水波在平直的界面上，也遵守同样的反射定律和折射定律，只要把折射率换成波速的倒数。

目前知道的折射定律，最早见于伊本·萨赫勒（Ibn Sahl）984 年前后讨论透镜的著作。1621 年，斯涅耳（Willebrord Snell）又发现了它，常说的斯涅耳定律（Snell's law）就是它。1637 年，笛卡儿（René Descartes）把它发表在《屈光学》里。

1662 年，费马（Pierre de Fermat）假定光在介质里更慢，从「光走用时最短的路径」推出了它（见[费马原理](lesson:physics.optics.fermat-principle)）。

### 菲涅耳公式

反射、透射各有多少，要先把入射光按:term[电场]{id="physics.electromagnetism.electric-field"}的方向拆开。

::anchor{id="def-s-p"}
电场垂直于入射面的平面波叫作 :term[s 偏振]{id="physics.electromagnetism.wave-polarization"}（s polarization）的波，电场在入射面内的叫作 p 偏振（p polarization）的波。

读法：光斜着射到水面上时，s 偏振的电场平行于水面，p 偏振的电场在竖直的入射面里。

为什么这样定义：不管入射波怎样偏振，都可以拆成这两种，见[真空中的电磁波](lesson:physics.electromagnetism.em-waves#def-wave-polarization)。

s 偏振时，三列波的电场都沿$y$方向。p 偏振时，三列波的:term[磁场]{id="physics.electromagnetism.magnetic-field"}都沿$y$方向。边界条件不会把它们混起来，可以各算各的。

s 取自德文 senkrecht（垂直），p 取自 parallel（平行）。

边界情况：垂直入射时入射面不确定，两种偏振没有区别。

::anchor{id="thm-fresnel"}
定理（菲涅耳公式，Fresnel equations）：两种不显磁性、不吸收光的均匀线性介质，平面界面上没有:term[自由电荷]{id="physics.electromagnetism.free-charge"}和:term[自由电流]{id="physics.electromagnetism.free-current"}。s 偏振的反射波、透射波和入射波的电场振幅之比是$r_{\mathrm s}=\frac{n_1\cos\theta_{\mathrm I}-n_2\cos\theta_{\mathrm T}}{n_1\cos\theta_{\mathrm I}+n_2\cos\theta_{\mathrm T}}$，$t_{\mathrm s}=\frac{2n_1\cos\theta_{\mathrm I}}{n_1\cos\theta_{\mathrm I}+n_2\cos\theta_{\mathrm T}}$；p 偏振的是$r_{\mathrm p}=\frac{n_1\cos\theta_{\mathrm T}-n_2\cos\theta_{\mathrm I}}{n_1\cos\theta_{\mathrm T}+n_2\cos\theta_{\mathrm I}}$，$t_{\mathrm p}=\frac{2n_1\cos\theta_{\mathrm I}}{n_1\cos\theta_{\mathrm T}+n_2\cos\theta_{\mathrm I}}$。这里 s 偏振的三个电场都以$+y$方向为正，p 偏振的三个电场都以平行于界面的分量沿$+x$方向为正。

读法：知道两种介质的:term[折射率]{id="physics.electromagnetism.refractive-index"}和入射角，反射多强、透射多强就全定了，两种偏振各有各的账。

:::proof
**证明思路**：先看 s 偏振。电场都平行于界面，在两侧相等给出

$$
E_{\mathrm I}+E_{\mathrm R}=E_{\mathrm T} .
$$

磁场由${\vb B=\frac nc\uv k\times\vb E}$算出，$\uv k$是传播方向。入射波、反射波、透射波的$B_x$依次是

$$
-\frac{n_1}{c}E_{\mathrm I}\cos\theta_{\mathrm I},\qquad +\frac{n_1}{c}E_{\mathrm R}\cos\theta_{\mathrm I},\qquad -\frac{n_2}{c}E_{\mathrm T}\cos\theta_{\mathrm T} .
$$

反射波向$-z$走，所以它的符号和另外两列相反。两侧的$\mu$相同，$\vb H$的平行分量相等就是$B_x$相等：

$$
n_1\cos\theta_{\mathrm I}(E_{\mathrm I}-E_{\mathrm R})=n_2\cos\theta_{\mathrm T}E_{\mathrm T} .
$$

两式联立，解出$r_{\mathrm s}$、$t_{\mathrm s}$。

p 偏振时，三列波的磁场都垂直于入射面（见几何图像里的图）。$E_x$相等和$H_y$相等给出

$$
\cos\theta_{\mathrm I}(E_{\mathrm I}+E_{\mathrm R})=\cos\theta_{\mathrm T}E_{\mathrm T},\qquad n_1(E_{\mathrm I}-E_{\mathrm R})=n_2E_{\mathrm T} .
$$

联立解出$r_{\mathrm p}$、$t_{\mathrm p}$。
:::

边界情况：垂直入射时两种偏振的结果相同，

$$
r=\frac{n_1-n_2}{n_1+n_2},\qquad t=\frac{2n_1}{n_1+n_2} .
$$

${n_1=1}$时，这就是[介质中的电磁波](lesson:physics.electromagnetism.waves-in-media)的动画里，反射波和透射波的振幅。$r$可以是负的。它的正负号说的是什么，第 8 题来看。

1823 年，菲涅耳（Augustin-Jean Fresnel）把光看作以太的横振动，推出了这组公式。那时还没有人知道光是:term[电磁波]{id="physics.electromagnetism.em-wave"}（electromagnetic wave）。1875 年，洛伦兹（Hendrik Lorentz）在博士论文里改用麦克斯韦的电磁理论，从边界条件得到了同样的结果。

::anchor{id="def-reflectance"}
单位时间里，反射波、透射波从界面的单位面积上带走的能量，和入射波带来的能量之比，分别叫作反射率（reflectance）$R$和透射率（transmittance）$T$。

读法：射来一百份能量，反射回去几份，透过去几份。

为什么这样定义：$r$、$t$是电场振幅之比，实际测到的却是能量。换算的式子是

$$
R=r^2,\qquad T=\frac{n_2\cos\theta_{\mathrm T}}{n_1\cos\theta_{\mathrm I}}t^2 .
$$

反射波和入射波在同一种介质里，和法线的夹角又相同，能量之比就是振幅之比的平方。透射波换了介质，也换了方向，所以多出一个因子，推导见第 5 题。两种介质都不吸收光，能量守恒，${R+T=1}$。

边界情况：垂直入射时，${R=\Bigl(\frac{n_1-n_2}{n_1+n_2}\Bigr)^2}$。空气和玻璃（${n=1.50}$）之间是$4\%$，空气和水之间约为$2\%$。

斜着入射时，两种偏振的反射率不同，下面的动画画出了它们怎样随入射角变。光从空气射到玻璃上，p 偏振的反射率先降到零，再增大。在它为零的那个角度，反射光里只剩 s 偏振，见[反射偏振与布儒斯特角](lesson:physics.optics.brewster-angle)。

开头的问题就在这里：水面对两种偏振，反射得不一样多。例 2 来算差多少。

### 全反射时的菲涅耳公式

光从:term[折射率]{id="physics.electromagnetism.refractive-index"}大的介质射向折射率小的介质，${n_1>n_2}$。入射角大到${\sin\theta_{\mathrm I}>\frac{n_2}{n_1}}$时，折射定律要求${\sin\theta_{\mathrm T}>1}$。介质 2 里不再有向远处传播的透射波。

介质 2 不吸收光，又足够厚，光就全部反射回来。这叫全反射（total internal reflection），见[全反射与光纤](lesson:physics.optics.total-internal-reflection)。

菲涅耳公式这时照样能用，只是${\cos\theta_{\mathrm T}=\sqrt{1-\sin^2\theta_{\mathrm T}}}$成了虚数。它的正负号，按离开界面越远场越弱来选。算出来，两种:term[偏振]{id="physics.electromagnetism.wave-polarization"}的$|r|$都是 1。

介质 2 里仍然有场。它沿着界面传播，离开界面按指数衰减，平均下来不把能量带向远处，透射率是零（第 6 题）。

场伸进去多深，看入射角。比刚好全反射的角度大出不少时，深度和波长是同一个量级。越靠近那个角度，伸得越深。

## 几何图像

![p 偏振的入射波、反射波和透射波：三条光线都在入射面（纸面）内；电场在纸面内、垂直于各自的传播方向，平行于界面的分量都取向右为正；磁场垂直纸面，入射波和透射波的向外，反射波的向里](fresnel-p.svg)

图里纸面就是入射面。$x$轴沿界面向右，$z$轴从介质 1 指向介质 2，$y$轴垂直纸面向外。

按 :term[p 偏振]{id="physics.electromagnetism.wave-polarization"}的约定，三个:term[电场]{id="physics.electromagnetism.electric-field"}平行于界面的分量都向右时，振幅为正。由${\vb B=\frac nc\uv k\times\vb E}$，入射波和透射波的:term[磁场]{id="physics.electromagnetism.magnetic-field"}垂直纸面向外，反射波的向里。所以$H_y$相等的条件里，$E_{\mathrm R}$前面是减号。

:::anim{component="function-plot"}
range: { x: [0, 90], y: [0, 1.05] }
functions:
  - expr: "((cos(x*pi/180) - m*sqrt(max(0, 1 - (sin(x*pi/180)/m)^2)))/(cos(x*pi/180) + m*sqrt(max(0, 1 - (sin(x*pi/180)/m)^2))))^2"
    label: |
      s 偏振的反射率$R_{\mathrm s}$
  - expr: "((sqrt(max(0, 1 - (sin(x*pi/180)/m)^2)) - m*cos(x*pi/180))/(sqrt(max(0, 1 - (sin(x*pi/180)/m)^2)) + m*cos(x*pi/180)))^2"
    label: |
      p 偏振的反射率$R_{\mathrm p}$
points:
  - { x: "atan(m)*180/pi", y: "0" }
sliders:
  - name: m
    min: 0.53
    max: 2.43
    step: 0.1
    default: 1.33
    label: |
      两种介质的折射率之比$\frac{n_2}{n_1}$
:::

横轴是入射角$\theta_{\mathrm I}$，以度为单位，纵轴是反射率。开始时$\frac{n_2}{n_1}$是$1.33$，也就是光从空气射向水。

比值大于 1 时，两条曲线从垂直入射时的同一个值出发，然后分开。p 偏振的先降到零，再增大，圆点标出了降到零的角度。

比值小于 1 时，入射角超过${\sin\theta_{\mathrm I}=\frac{n_2}{n_1}}$对应的角度，就是全反射，两条曲线都停在 1。比值越小，开始全反射的角度越小。

## 例题

### 例 1　窗玻璃的反光

阳光垂直照在窗玻璃（${n=1.50}$）上。不计吸收和玻璃里的多次反射，每个表面反射多少？透过整块玻璃的光占多少？

**为什么想到这么做**：垂直入射时两种:term[偏振]{id="physics.electromagnetism.wave-polarization"}相同，反射率只有一个式子。把$n_1$和$n_2$交换，它不变，所以两个表面的反射率一样。

**推导**：每个表面的反射率是

$$
R=\Bigl(\frac{1-1.50}{1+1.50}\Bigr)^2=0.04 .
$$

第一个表面透过$96\%$，其中又有$96\%$透过第二个表面。整块玻璃透过${0.96^2\approx92\%}$。

照相机的镜头由好几片透镜组成，有十几个表面。每个都反射$4\%$，透过的光就少了三四成。来回反射的光还会在画面上留下杂散的光斑。所以镜片表面都镀了减少反射的膜，见[薄膜干涉](lesson:physics.optics.thin-film-interference)。

### 例 2　水面的反光

阳光以$50^\circ$的入射角照到平静的水面（${n=1.33}$）上。求 :term[s 偏振]{id="physics.electromagnetism.wave-polarization"}和 p 偏振的反射率。戴上只让 p 偏振通过的偏振太阳镜，反光还剩几成？

**为什么想到这么做**：先用折射定律求折射角，再代入菲涅耳公式，反射率是$r^2$。阳光里两种偏振各占一半，反光里各有多少，就看两个反射率之比。

**推导**：先求两个角的余弦。${\cos\theta_{\mathrm I}\approx0.6428}$，而

$$
\sin\theta_{\mathrm T}=\frac{\sin50^\circ}{1.33}\approx0.5760,\qquad \cos\theta_{\mathrm T}\approx0.8175 .
$$

代入菲涅耳公式：

$$
r_{\mathrm s}=\frac{0.6428-1.33\times0.8175}{0.6428+1.33\times0.8175}\approx-0.257,\qquad r_{\mathrm p}=\frac{0.8175-1.33\times0.6428}{0.8175+1.33\times0.6428}\approx-0.022 .
$$

所以${R_{\mathrm s}\approx6.6\%}$，${R_{\mathrm p}\approx0.05\%}$，相差一百多倍。反光里 s 偏振约占$99\%$，它的:term[电场]{id="physics.electromagnetism.electric-field"}平行于水面。

开头的镜片就只让竖直方向的振动通过，反光只剩百分之一。从水下透出来的光，两种偏振都有不少，大约能留下一半，鱼就看得见了。镜片转过$90^\circ$，放进来的正好是 s 偏振，反光又回来了。

这是入射角合适、镜片理想的情形。换一个角度，p 偏振也会反射一些，挡得就没有这么干净。

## 常见误区

- 「光的反射率和:term[偏振]{id="physics.electromagnetism.wave-polarization"}无关。」垂直入射时才对。斜着入射时，两种偏振的反射率一般不同，在某个角度 p 偏振完全不反射。
- 「透射波的:term[电场]{id="physics.electromagnetism.electric-field"}振幅不会比入射波的大。」光从玻璃（${n=1.5}$）垂直射向空气时，${t=\frac{2\times1.5}{1.5+1}=1.2}$。能量守恒管的是${R+T=1}$，不是$t$。这里$T$是$\frac{1}{1.5}\times1.2^2$，等于$0.96$，没有超过 1。
- 「全反射时介质 2 里没有场。」介质 2 里有沿界面传播、离开界面按指数衰减的场。只是它平均下来不把能量带向远处（第 6 题）。
