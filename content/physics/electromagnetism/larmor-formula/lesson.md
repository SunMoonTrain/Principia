---
id: physics.electromagnetism.larmor-formula
title: |
  拉莫尔公式
goal: |
  会用拉莫尔公式求加速运动的点电荷的辐射功率，并解释经典的原子模型为什么不稳定。
prerequisites: [physics.electromagnetism.lienard-wiechert]
minutes: 38
summary: |
  低速电荷的辐射功率正比于加速度的平方；经典原子因此不稳定。
status: reviewed
---

## 这一节要回答的问题

收音机天线里的电子来回振动，向外发射无线电波。X 光管里，高速电子打到金属靶上突然减速，发出 X 射线。加速运动的:term[电荷]{id="physics.electromagnetism.electric-charge"}（electric charge）会辐射，把能量带走。

原子里的电子呢？照行星绕太阳的样子想，电子绕着原子核转。转弯也是加速，它就该不停地辐射，丢掉能量，一点点往核上落。

你手边的一杯水，里面的原子都好端端的。照经典电磁学算，这样的一个原子能撑多久？一年，一秒，还是更短？

## 讲解

### 低速电荷的辐射场

运动:term[点电荷]{id="physics.electromagnetism.point-charge"}（point charge）的:term[电场]{id="physics.electromagnetism.electric-field"}（electric field）里，正比于加速度的一份是:term[辐射场]{id="physics.electromagnetism.radiation-field"}（radiation field）。它在远处按$\frac1R$减小，见[运动点电荷的场](lesson:physics.electromagnetism.lienard-wiechert#thm-lw-fields)。:term[电荷]{id="physics.electromagnetism.electric-charge"}的速度远小于光速时，它可以大大化简。

::anchor{id="thm-slow-radiation"}
定理（低速电荷的辐射场）：真空里，点电荷$q$的速度远小于$c$，加速度是$\vb a$。$\vb R$从电荷指向场点，$\vb a$、$\vb R$都取:term[推迟时间]{id="physics.electromagnetism.retarded-time"}（retarded time）的值。远处的辐射场近似是${\vb E_{\mathrm{rad}}=\frac{q}{4\pi\varepsilon_0c^2R}\uv R\times(\uv R\times\vb a)}$，${\vb B_{\mathrm{rad}}=\frac1c\uv R\times\vb E_{\mathrm{rad}}}$。电场垂直于$\uv R$，大小是$\frac{|q|a\sin\theta}{4\pi\varepsilon_0c^2R}$，$\theta$是$\vb a$和$\uv R$的夹角。

读法：从场点看过去，只有加速度横着的那一份起作用。电荷正对着你来回晃，你收不到辐射。它横着晃，你收到的最强。

:::proof
**证明思路**：在运动点电荷的场的定理里，令${\vb v\to\vb 0}$，得${\vb u=c\uv R}$，${\vb R\cdot\vb u=cR}$。含加速度的一项成为

$$
\frac{q}{4\pi\varepsilon_0}\cdot\frac{R}{c^3R^3}\,\vb R\times(c\uv R\times\vb a)=\frac{q}{4\pi\varepsilon_0c^2R}\uv R\times(\uv R\times\vb a) .
$$

又有

$$
\uv R\times(\uv R\times\vb a)=\uv R(\uv R\cdot\vb a)-\vb a .
$$

这正是$\vb a$垂直于$\uv R$的那部分反过来，大小是$a\sin\theta$。
:::

这个结果也可以直接从图上看出来，见几何图像里的图和第 6 题。

### 拉莫尔公式

::anchor{id="thm-larmor"}
定理（:term[拉莫尔公式]{id="physics.electromagnetism.larmor-formula"}，Larmor formula）：真空里，:term[点电荷]{id="physics.electromagnetism.point-charge"}$q$的速度远小于$c$，加速度的大小是$a$。它在单位:term[立体角]{id="physics.electromagnetism.solid-angle"}（solid angle）里辐射出的功率是$\frac{\mu_0q^2a^2}{16\pi^2c}\sin^2\theta$，$\theta$是辐射方向和加速度的夹角。总的辐射功率是${P=\frac{\mu_0q^2a^2}{6\pi c}=\frac{q^2a^2}{6\pi\varepsilon_0c^3}}$。

读法：低速时，辐射功率只看:term[电荷]{id="physics.electromagnetism.electric-charge"}和加速度，和速度无关。辐射沿加速度方向为零，垂直于加速度的方向最强。画成立体的图，像一个套在加速度方向上的环。

:::proof
**证明思路**：:term[辐射场]{id="physics.electromagnetism.radiation-field"}的:term[电场]{id="physics.electromagnetism.electric-field"}、:term[磁场]{id="physics.electromagnetism.magnetic-field"}（magnetic field）和$\uv R$两两垂直，${B_{\mathrm{rad}}=\frac{E_{\mathrm{rad}}}c}$。所以:term[坡印亭矢量]{id="physics.electromagnetism.poynting-vector"}（Poynting vector）是

$$
\vb S=\frac{1}{\mu_0}\vb E_{\mathrm{rad}}\times\vb B_{\mathrm{rad}}=\frac{E_{\mathrm{rad}}^2}{\mu_0c}\uv R=\frac{\mu_0q^2a^2\sin^2\theta}{16\pi^2cR^2}\uv R .
$$

乘以$R^2$，就是单位立体角的功率。在半径为$R$的大球面上积分，用${\int\sin^2\theta\,\dd\Omega=\frac{8\pi}3}$，得$P$。

:term[速度场]{id="physics.electromagnetism.velocity-field"}（velocity field）自己，还有它和辐射场的交叉项，能流按$\frac1{R^3}$或更快地减小。它们在大球面上的积分趋于零，不影响$P$。
:::

质量也有关系，它藏在加速度里。电子和质子受到同样大的力，谁辐射得多，第 4 题来算。拉莫尔（Joseph Larmor）在 1897 年得到了这个公式。

边界情况：速度接近光速时，拉莫尔公式不能用，要用运动点电荷的场的完整形式。加速度和速度在同一直线上时，例如高速电子打到靶上减速，单位立体角的功率正比于

$$
\frac{\sin^2\theta}{(1-\beta\cos\theta)^5},\qquad \beta=\frac vc .
$$

这里$\theta$是辐射方向和速度的夹角，功率按电荷自己发出辐射的时间来算。辐射集中到前方（下面的动画）。

速度接近光速的电子在磁场里转弯时也一样，辐射集中在前方一个很窄的锥里。1947 年，美国通用电气公司实验室的一台电子同步加速器上，人们第一次直接看到了这种光。现在的同步辐射（synchrotron radiation）光源，就是专门用来产生它的。

### 经典的原子为什么不稳定

按经典的图像，氢原子里的电子绕原子核做圆周运动，有向心加速度。它会不断辐射、损失能量，轨道越来越小，最后落到原子核上。用:term[拉莫尔公式]{id="physics.electromagnetism.larmor-formula"}可以估算，从:term[玻尔半径]{id="physics.quantum-mechanics.bohr-radius"}（Bohr radius）落到核上要多久（例 2）。

可真实的原子是稳定的。所以经典电磁学和牛顿力学，在原子里不再适用。怎样走出这个矛盾，见[原子光谱与玻尔模型](lesson:physics.quantum-mechanics.bohr-model)。

除了会塌缩，经典的图像还有别处和事实对不上。第 8 题从原子发的光来看。

## 几何图像

![一个一直向右运动的正电荷在 O 处突然停下以后的电场线：内圈以内的电场线从停下的位置出发，外圈以外的电场线从电荷没停下的话此刻该在的位置出发，两圈之间的薄层里电场线横着拐过去，这一层以光速向外扩张，就是辐射场](stopped-charge.svg)

一个以$0.5c$向右运动的:term[正电荷]{id="physics.electromagnetism.electric-charge"}，在 O 处用很短的时间停下。画的是停下以后，过了一段时间的:term[电场线]{id="physics.electromagnetism.field-line"}（electric field line）。速度取得大，是为了看得清。

- 内圈以内，已经收到「停下」的消息，电场线从停下的位置沿径向出发。
- 外圈以外，还没收到消息，仍是匀速运动电荷的场。电场线从电荷没停下的话此刻该在的位置出发。
- 两圈之间的薄层里，两部分的电场线拐弯连接。薄层越薄，那里的:term[电场]{id="physics.electromagnetism.electric-field"}越接近垂直于半径。这就是:term[辐射场]{id="physics.electromagnetism.radiation-field"}。

这一层随着消息以光速向外扩张。沿运动方向的电场线不拐弯，垂直于运动方向的拐得最厉害，和$\sin\theta$一致。

:::anim{component="function-plot"}
range: { x: [0, 180], y: [0, 1.1] }
functions:
  - expr: "sin(x*pi/180)^2/(1 - b*cos(x*pi/180))^5*(1 - (sqrt(1 + 15*b^2) - 1)/3)^5/(1 - ((sqrt(1 + 15*b^2) - 1)/(3*b))^2)"
    label: |
      速度为$\beta c$时的辐射
  - expr: "sin(x*pi/180)^2"
    label: |
      低速时的辐射$\sin^2\theta$
points:
  - { x: "acos((sqrt(1 + 15*b^2) - 1)/(3*b))*180/pi", y: "1" }
sliders:
  - name: b
    min: 0.05
    max: 0.9
    step: 0.05
    default: 0.5
    label: |
      电荷的速度和光速之比$\beta$
:::

横轴是辐射方向和速度方向的夹角$\theta$，以度为单位，加速度和速度在同一直线上。纵轴是单位:term[立体角]{id="physics.electromagnetism.solid-angle"}的辐射功率，两条曲线各以自己的最大值为单位。

低速时是$\sin^2\theta$，前后对称，垂直于运动方向最强。速度越大，辐射越往前集中，最强的方向（图上的点）越来越靠近运动方向。

## 例题

### 例 1　磁场里转圈的电子

电子在$1.0\,\mathrm T$的匀强:term[磁场]{id="physics.electromagnetism.magnetic-field"}里，以$1.0\times10^6\,\mathrm{m/s}$的速率做圆周运动。

（1）它的辐射功率是多少？

（2）假如一直按这个功率辐射，它的动能多久就用完？

取$e=1.602\times10^{-19}\,\mathrm C$，$m=9.109\times10^{-31}\,\mathrm{kg}$。再取$\varepsilon_0=8.854\times10^{-12}\,\mathrm{F/m}$，$c=3.00\times10^8\,\mathrm{m/s}$。

**为什么想到这么做**：速度远小于光速，用:term[拉莫尔公式]{id="physics.electromagnetism.larmor-formula"}。向心加速度由:term[洛伦兹力]{id="physics.electromagnetism.lorentz-force"}（Lorentz force）给出，${a=\frac{evB}{m}}$。

**推导**：（1）加速度是

$$
a=\frac{evB}{m}=\frac{1.602\times10^{-19}\times1.0\times10^6\times1.0}{9.109\times10^{-31}}\,\mathrm{m/s^2}\approx1.76\times10^{17}\,\mathrm{m/s^2} ,
$$

所以${P=\frac{e^2a^2}{6\pi\varepsilon_0c^3}\approx1.76\times10^{-19}\,\mathrm W}$。

（2）动能${\frac12mv^2\approx4.55\times10^{-19}\,\mathrm J}$，除以$P$，约为$2.6\,\mathrm s$。

其实功率不会一直不变。$P$正比于$v^2$，也就是正比于动能，两者之比和速率无关：

$$
\frac{\frac12mv^2}{P}=\frac{3\pi\varepsilon_0m^3c^3}{e^4B^2} .
$$

动能越小，丢得越慢，所以动能按指数减小。$2.6\,\mathrm s$是它降到原来的$\frac1e$（约$37\%$）所用的时间。

这个时间反比于$B^2$：磁场越强，电子损失能量越快。电子在磁场里转圈时的这种辐射，叫回旋辐射（cyclotron radiation）。

### 例 2　经典原子的寿命

按经典的图像，氢原子里的电子绕原子核做圆周运动，起初的半径是${r_0=5.29\times10^{-11}\,\mathrm m}$。设它每时每刻都近似在做圆周运动，只是半径因为辐射慢慢变小。估计它落到原子核上要用多久。

取$e=1.602\times10^{-19}\,\mathrm C$，$m=9.109\times10^{-31}\,\mathrm{kg}$。再取$\varepsilon_0=8.854\times10^{-12}\,\mathrm{F/m}$，$c=3.00\times10^8\,\mathrm{m/s}$。

**为什么想到这么做**：在半径为$r$的圆轨道上，电子的能量和加速度都由$r$定：

$$
E=-\frac{e^2}{8\pi\varepsilon_0r},\qquad a=\frac{e^2}{4\pi\varepsilon_0mr^2} .
$$

辐射使能量减小，${\dv Et=-P}$。由此就得到$r$怎样随时间变化。

**推导**：把$E$对时间求导，

$$
\frac{e^2}{8\pi\varepsilon_0r^2}\dv rt=-\frac{e^2a^2}{6\pi\varepsilon_0c^3} .
$$

代入$a$整理，得

$$
r^2\dv rt=-\frac{4}{3}r_{\mathrm e}^2c,\qquad r_{\mathrm e}=\frac{e^2}{4\pi\varepsilon_0mc^2}\approx2.81\times10^{-15}\,\mathrm m .
$$

两边积分，从$r_0$落到${r=0}$，用的时间是

$$
t=\frac{r_0^3}{4r_{\mathrm e}^2c}=\frac{(5.29\times10^{-11})^3}{4\times(2.81\times10^{-15})^2\times3.00\times10^8}\,\mathrm s\approx1.6\times10^{-11}\,\mathrm s .
$$

开头的问题有了答案：不到一纳秒，原子就塌缩了，和原子的稳定完全矛盾。

这个估计本身站得住。落下去以前，电子要转约二十万圈，几乎每一圈都很接近圆。

快落到核上时，它的速度接近光速，低速的公式不能用了。可是半径缩到一半时，时间已经过去八分之七，最后那一小段占不了多少。所以错的不是计算，是经典的图像。

## 常见误区

- 「:term[电荷]{id="physics.electromagnetism.electric-charge"}运动得越快，辐射越强。」低速时，辐射功率只看电荷和加速度，没有速度的份。一直匀速运动的电荷，再快也没有:term[辐射场]{id="physics.electromagnetism.radiation-field"}。
- 「:term[拉莫尔公式]{id="physics.electromagnetism.larmor-formula"}里没有速度，所以电子跑多快都能用它。」公式是在速度远小于光速时推出来的。速度接近光速时，同样的加速度，辐射要强得多，方向也往前集中。
- 「加速的电荷周围，变化的:term[电场]{id="physics.electromagnetism.electric-field"}都是辐射。」里面还有:term[速度场]{id="physics.electromagnetism.velocity-field"}的一份，在电荷近处，它往往更强。能把能量带到无穷远的，只有[辐射场](lesson:physics.electromagnetism.lienard-wiechert#def-radiation-field)。
