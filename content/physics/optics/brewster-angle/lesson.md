---
id: physics.optics.brewster-angle
title: |
  反射偏振与布儒斯特角
goal: |
  会用菲涅耳公式求布儒斯特角，并解释反射光为什么是偏振的。
prerequisites: [physics.optics.polarization, physics.electromagnetism.fresnel-equations, physics.electromagnetism.dipole-radiation]
minutes: 58
summary: |
  以布儒斯特角入射时 p 偏振不反射，自然光的反射光成为线偏振光。
status: reviewed
---

## 这一节要回答的问题

玻璃擦得再干净，也会反光。正对着它看，每个表面反射约 4% 的光。斜到贴着玻璃看，它几乎成了一面镜子。

现在换一束激光，让它的电场在入射面（plane of incidence）里振动，斜着射到玻璃上。慢慢加大入射角，反光却越来越弱。到了某个角度，反光完全没有了，光全部进了玻璃。再加大，反光又回来了。

玻璃上没有镀膜。反光为什么会消失，又为什么偏偏在这个角度？换成阳光照上去，会看到什么？

## 讲解

### 布儒斯特角

光从折射率（refractive index）为$n_1$的介质，射到折射率为$n_2$的介质上。入射角是$\theta_{\mathrm I}$，折射角是$\theta_{\mathrm T}$。反射多少，和电场的方向有关：

- 电场垂直于入射面的，是 s 偏振（s polarization）。
- 电场在入射面内的，是 p 偏振（p polarization），开头的激光就是。

两种偏振各按自己的菲涅耳公式（Fresnel equations）反射。p 偏振的振幅反射系数（amplitude reflection coefficient）是

$$
r_{\mathrm p}=\frac{n_1\cos\theta_{\mathrm T}-n_2\cos\theta_{\mathrm I}}{n_1\cos\theta_{\mathrm T}+n_2\cos\theta_{\mathrm I}} ,
$$

见[菲涅耳公式](lesson:physics.electromagnetism.fresnel-equations#thm-fresnel)。它的分子是两项之差，在某个入射角上正好抵消。

::anchor{id="thm-brewster"}
定理（:term[布儒斯特角]{id="physics.optics.brewster-angle"}，Brewster's angle）：两种均匀线性介质不显磁性、不吸收光，折射率$n_1$、$n_2$不相等，光从第一种射到它们的平面界面上。p 偏振的反射光为零的入射角只有一个，叫作布儒斯特角，记作$\theta_{\mathrm B}$，它满足${\tan\theta_{\mathrm B}=\frac{n_2}{n_1}}$。以这个角度入射时，反射方向和折射光互相垂直，${\theta_{\mathrm B}+\theta_{\mathrm T}=90^\circ}$。

读法：斜到反射方向和折射光恰好成直角，在入射面里振动的光就一点也不反射。

:::proof
**证明思路**：垂直入射时，${r_{\mathrm p}=\frac{n_1-n_2}{n_1+n_2}}$，不是零。下面设入射角不是 0。${r_{\mathrm p}=0}$和:term[折射定律]{id="physics.optics.law-of-refraction"}（law of refraction）分别要求

$$
n_1\cos\theta_{\mathrm T}=n_2\cos\theta_{\mathrm I},\qquad n_2\sin\theta_{\mathrm T}=n_1\sin\theta_{\mathrm I} .
$$

两式的左边相乘，右边相乘，约去$n_1n_2$，得

$$
\sin\theta_{\mathrm T}\cos\theta_{\mathrm T}=\sin\theta_{\mathrm I}\cos\theta_{\mathrm I},\qquad\text{即}\quad\sin2\theta_{\mathrm T}=\sin2\theta_{\mathrm I} .
$$

折射率不同，两个角就不相等。它们又都在 0 和$90^\circ$之间，所以只能是${2\theta_{\mathrm T}=180^\circ-2\theta_{\mathrm I}}$，也就是${\theta_{\mathrm I}+\theta_{\mathrm T}=90^\circ}$。

于是${\sin\theta_{\mathrm T}=\cos\theta_{\mathrm I}}$，代回折射定律，得${\tan\theta_{\mathrm I}=\frac{n_2}{n_1}}$。反过来，入射角满足它时，上面两个条件都成立，$r_{\mathrm p}$的确是零。

反射角等于$\theta_{\mathrm I}$，所以反射方向和折射光的夹角是${180^\circ-\theta_{\mathrm I}-\theta_{\mathrm T}=90^\circ}$。
:::

光从空气射到玻璃（${n=1.50}$）上，$\theta_{\mathrm B}$约是$56.3^\circ$。射到水（${n=1.33}$）上，约是$53.1^\circ$。开头那束激光的反光，就在$56.3^\circ$消失。玻璃不吸收光，反射的一份也没有，光就全部进了玻璃。

过了这个角度，反光为什么又回来？看$r_{\mathrm p}$的正负就清楚。照[菲涅耳公式](lesson:physics.electromagnetism.fresnel-equations#thm-fresnel)的约定，电场平行于界面的分量沿同一个方向时为正。${n_2>n_1}$时：

- 入射角小于$\theta_{\mathrm B}$，${r_{\mathrm p}<0}$，和垂直入射时一样。
- 入射角大于$\theta_{\mathrm B}$，${r_{\mathrm p}>0}$。

$r_{\mathrm p}$由负变正，中间只是经过零。所以反光只在这一个角度上消失，两边都有。

s 偏振在这个角度并不为零。这时

$$
r_{\mathrm s}=\frac{n_1^2-n_2^2}{n_1^2+n_2^2} ,
$$

证明见第 5 题。

光从玻璃射向空气时，也有布儒斯特角。${\tan\theta_{\mathrm B}=\frac1{1.50}}$，约是$33.7^\circ$，正好是从空气射进来时的折射角。它总比:term[全反射]{id="physics.optics.total-internal-reflection"}（total internal reflection）的:term[临界角]{id="physics.optics.critical-angle"}（critical angle）$\theta_{\mathrm c}$小，因为

$$
\tan\theta_{\mathrm B}=\frac{n_2}{n_1}=\sin\theta_{\mathrm c}<\tan\theta_{\mathrm c} .
$$

### 为什么 p 偏振不反射

公式说反光会消失，还没有说为什么。先看反射光是怎样产生的。光从空气射进玻璃，推着玻璃里的电子振动，每个分子都成了一个振荡的电偶极子（electric dipole）。

这些偶极子也辐射电磁波。往前的一份和入射波叠加，成了玻璃里的折射波。往回的一份，就是反射波。

电子顺着玻璃里的电场振动，而电场垂直于折射光的传播方向。对 p 偏振，电场还在入射面内。所以偶极子的轴线在入射面里，垂直于折射光。

以:term[布儒斯特角]{id="physics.optics.brewster-angle"}入射时，反射方向也垂直于折射光，正好就是偶极子的轴线方向。振荡的电偶极子[沿轴线不辐射](lesson:physics.electromagnetism.dipole-radiation#thm-dipole-power)，这个方向上就没有 p 偏振的反射光。

所以反光并没有躲到别处去。玻璃里的电子照样在振动，只是它们都不往这个方向发光。换成 s 偏振，同一幅图像会说什么，见第 8 题。

这是帮助理解的图像，不是严格的推导。严格的结果来自菲涅耳公式，两者给出的角度完全一致。图像的好处，是说明了反射为零为什么正发生在反射方向和折射光垂直的时候。

边界情况：这幅图像说的是光从空气射进玻璃。反过来，光从玻璃射向空气时，折射光那一侧几乎没有偶极子，不能照搬这个说法。这时的布儒斯特角，仍由上面的定理给出。

### 反射光和透射光的偏振

:term[自然光]{id="physics.optics.natural-light"}（natural light）里，s 偏振和 p 偏振各占一半。它以:term[布儒斯特角]{id="physics.optics.brewster-angle"}入射时：

- 反射光里只剩 s 偏振，是电场垂直于入射面的线偏振（linear polarization）光。
- 透射光里，p 偏振全部透过，s 偏振少了反射掉的那部分。它是:term[部分偏振光]{id="physics.optics.partially-polarized-light"}（partially polarized light）。

开头最后一问就有了答案。换成阳光，反光不会消失，剩下的却是整齐的线偏振光。

光从空气射来，换一个入射角，反射光里一般也是 s 偏振多、p 偏振少，是部分偏振光。例外只在两头：垂直入射，或者几乎贴着界面射来。

偏振得有多厉害，用一个数来说。

::anchor{id="def-degree"}
设一束光是自然光、线偏振光，或者由这两种光混合而成。用:term[偏振片]{id="physics.optics.polarizer"}（polarizer）检查它，转动偏振片时，透过的光强最大为$I_{\max}$，最小为$I_{\min}$。${P=\frac{I_{\max}-I_{\min}}{I_{\max}+I_{\min}}}$叫作这束光的:term[偏振度]{id="physics.optics.degree-of-polarization"}（degree of polarization）。

读法：这束光里，整齐的那一部分占总光强的几成。

为什么这样定义：偏振片转到哪里，自然光都透过一半。透过的光强有起伏，全是线偏振光的那一部分造成的。它对齐时全部透过，垂直时一点不透。所以：

- $I_{\max}-I_{\min}$正是线偏振光那部分的光强。
- $I_{\max}+I_{\min}$是总光强，自然光的两个一半都在里面。

两者相除，和光有多强无关，只说明偏振的程度。

边界情况：自然光${P=0}$，线偏振光${P=1}$。混进的若是:term[圆偏振]{id="physics.optics.circular-polarization"}（circular polarization）光，就不能照这个式子算。单独一束圆偏振光，转动偏振片时光强也不变。照式子算出来是 0，它却是完全偏振的。

再看反射光。自然光里 s 偏振和 p 偏振的步调互不相关，反射以后仍是这样。各取一样强的一份，合起来是自然光，多出来的 s 偏振是线偏振光。所以上面的定义用得上。

s 偏振、p 偏振的反射率（reflectance）是${R_{\mathrm s}=r_{\mathrm s}^2}$和${R_{\mathrm p}=r_{\mathrm p}^2}$。自然光入射时，两种偏振各占一半。偏振片对齐 s 偏振时透过的最多，对齐 p 偏振时最少，所以反射光的偏振度是

$$
P=\frac{R_{\mathrm s}-R_{\mathrm p}}{R_{\mathrm s}+R_{\mathrm p}} .
$$

在布儒斯特角，${R_{\mathrm p}=0}$，${P=1}$。

1808 年，马吕斯透过一块方解石，看卢森堡宫的窗玻璃反射的夕阳。转动方解石，两个像轮流变暗。他由此发现了反射光是偏振的，还量出了玻璃和水让反射光完全偏振的角度。

这些角度遵守什么规律，他却没有找到。1815 年，布儒斯特（David Brewster）量了许多种材料，得出${\tan\theta_{\mathrm B}=n}$。这个角也叫起偏角（polarizing angle）。

## 几何图像

![布儒斯特角：自然光以布儒斯特角 θB 从空气射到玻璃上（n2/n1 = 1.5），纸面是入射面。反射光和折射光互相垂直。入射光里电场垂直纸面的 s 偏振（点）和在纸面内的 p 偏振（短线）都有，折射光里两种都有；p 偏振的折射光推着玻璃里的电子沿垂直于折射光的方向振动，这个方向和反射光平行，振荡的偶极子沿轴线不辐射，所以反射光里没有 p 偏振，只剩 s 偏振](brewster.svg)

纸面就是入射面。点表示电场垂直于纸面，是 s 偏振。短线表示电场在纸面内、垂直于光线，是 p 偏振。

绿色的双箭头，是 p 偏振的折射光推动电子振动的方向，它和折射光垂直。以:term[布儒斯特角]{id="physics.optics.brewster-angle"}入射时，反射光也和折射光垂直，绿色的虚线因此和反射光平行。偶极子沿自己的轴线不辐射，反射光里只剩下点所代表的 s 偏振。

:::anim{component="function-plot"}
range: { x: [0, 90], y: [0, 1.05] }
functions:
  - expr: "((cos(x*pi/180) - m*sqrt(1 - (sin(x*pi/180)/m)^2))^2/(cos(x*pi/180) + m*sqrt(1 - (sin(x*pi/180)/m)^2))^2 - (sqrt(1 - (sin(x*pi/180)/m)^2) - m*cos(x*pi/180))^2/(sqrt(1 - (sin(x*pi/180)/m)^2) + m*cos(x*pi/180))^2)/((cos(x*pi/180) - m*sqrt(1 - (sin(x*pi/180)/m)^2))^2/(cos(x*pi/180) + m*sqrt(1 - (sin(x*pi/180)/m)^2))^2 + (sqrt(1 - (sin(x*pi/180)/m)^2) - m*cos(x*pi/180))^2/(sqrt(1 - (sin(x*pi/180)/m)^2) + m*cos(x*pi/180))^2)"
    label: |
      反射光的偏振度
  - expr: "(m^2 - 1)*(1 - (sin(x*pi/180)/m)^2 - cos(x*pi/180)^2)/((1 + m^2)*(1 - (sin(x*pi/180)/m)^2 + cos(x*pi/180)^2) + 4*m*cos(x*pi/180)*sqrt(1 - (sin(x*pi/180)/m)^2))"
    label: |
      透射光的偏振度
points:
  - { x: "atan(m)*180/pi", y: "1" }
sliders:
  - name: m
    min: 1.1
    max: 2.5
    step: 0.05
    default: 1.5
    label: |
      折射率之比$\frac{n_2}{n_1}$
:::

:term[自然光]{id="physics.optics.natural-light"}从空气射到一个表面上，不计多次反射。横轴是入射角$\theta_{\mathrm I}$（度，图上写作 x）。纵轴是反射光和透射光的:term[偏振度]{id="physics.optics.degree-of-polarization"}（图上写作 y）。

反射光的偏振度，在垂直入射和掠射（grazing incidence，光几乎贴着界面射来）时为零。在布儒斯特角，也就是图上的圆点处，它达到$1$。

透射光的偏振度，在大部分入射角下都比反射光的小得多。比值为$1.5$时，在布儒斯特角只有约$0.08$，因为透过去的光里两种偏振都很多。过了约$83^\circ$，它反而超过反射光的，可那时透过的光也很少了。

滑块调两边折射率之比。比值越大，布儒斯特角越大，同一入射角下透射光的偏振度也越大。

## 例题

### 例 1　什么时候湖面的反光完全偏振

戴着偏振太阳镜坐在湖边。一天里有的时候，太阳的反光几乎完全不见了，有的时候只淡了一点。平静的湖面，水的折射率取$1.33$。

太阳在地平线上多高时，湖面反射的阳光是线偏振光？这时它的电场沿什么方向，太阳镜的:term[透振方向]{id="physics.optics.transmission-axis"}（transmission axis）该沿什么方向？

**为什么想到这么做**：入射角等于:term[布儒斯特角]{id="physics.optics.brewster-angle"}时，反射光完全偏振。入射角从竖直的法线量起，太阳的高度角从水平面量起，两者互余。

**推导**：${\theta_{\mathrm B}=\arctan1.33\approx53.1^\circ}$，太阳的高度角约是${90^\circ-53.1^\circ=36.9^\circ}$。

反射光只剩 s 偏振，电场垂直于入射面。湖面水平，入射面是竖直的，所以电场沿水平方向，平行于湖面。透振方向沿竖直方向，就能把它完全挡住。

太阳升得高于$36.9^\circ$的日子，上午和下午各有一次这样的时刻。高度角在$25^\circ$到$49^\circ$之间时，反光也有九成左右或更多是 s 偏振，照样能挡掉大半。

太阳很低，或者接近头顶时，两种偏振反射得差不多，太阳镜对反光就没有特别的本事了。

### 例 2　以布儒斯特角穿过一块玻璃

在塑料偏振片发明以前，人们常用一摞玻璃板得到偏振光。先看一块玻璃能做到什么程度。

:term[自然光]{id="physics.optics.natural-light"}以:term[布儒斯特角]{id="physics.optics.brewster-angle"}射到空气中的一块平行玻璃板（${n=1.50}$）上，不计玻璃里的多次反射。透过玻璃板的光里，s 偏振和 p 偏振的光强各是入射光的多少？透射光的:term[偏振度]{id="physics.optics.degree-of-polarization"}是多少？

**为什么想到这么做**：关键是光在第二个表面上的入射角。两个表面平行，它等于第一个表面的折射角$\theta_{\mathrm T}$。${\tan\theta_{\mathrm T}=\frac1{1.50}}$，正好是玻璃射向空气的布儒斯特角。

所以 p 偏振在两个表面上都不反射。s 偏振每个表面反射$R_{\mathrm s}$，由${r_{\mathrm s}=\frac{n_1^2-n_2^2}{n_1^2+n_2^2}}$算出。两种介质对调，$r_{\mathrm s}$只差一个正负号，所以两个表面的$R_{\mathrm s}$相同。

**推导**：先求 s 偏振在一个表面上反射多少，

$$
r_{\mathrm s}=\frac{1-2.25}{1+2.25}\approx-0.385,\qquad R_{\mathrm s}\approx0.148 .
$$

它透过两个表面，剩下${(1-0.148)^2\approx0.726}$。入射的自然光里两种偏振各占一半，所以透过的 p 偏振是入射光的$0.500$，s 偏振是$0.363$。

转动:term[偏振片]{id="physics.optics.polarizer"}看透射光，这两个数就是$I_{\max}$和$I_{\min}$，

$$
P=\frac{0.500-0.363}{0.500+0.363}\approx0.16 .
$$

一块玻璃只让透射光稍微偏振，离偏振片还差得远。要叠许多块才行，见第 5 题。

## 常见误区

- 「以:term[布儒斯特角]{id="physics.optics.brewster-angle"}入射时，光不反射。」只有 p 偏振不反射，s 偏振照样反射。:term[自然光]{id="physics.optics.natural-light"}以布儒斯特角射到玻璃上，仍有约$7\%$被反射。
- 「以布儒斯特角入射时，透射光也是线偏振的。」透射光里 p 偏振全部透过，s 偏振也大部分透过。它只是:term[部分偏振光]{id="physics.optics.partially-polarized-light"}，从空气射进玻璃时，:term[偏振度]{id="physics.optics.degree-of-polarization"}还很小。
- 「反射光的电场在入射面内。」以布儒斯特角入射时，反射光恰恰只剩电场垂直于入射面的 s 偏振。湖面的反光，电场多半平行于湖面。
- 「布儒斯特角只在光从空气射进玻璃时才有。」光从玻璃射向空气时也有，约$33.7^\circ$，比:term[全反射]{id="physics.optics.total-internal-reflection"}的:term[临界角]{id="physics.optics.critical-angle"}小。在那个入射角上，p 偏振的反射同样消失。
