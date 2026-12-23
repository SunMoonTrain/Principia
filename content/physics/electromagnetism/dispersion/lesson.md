---
id: physics.electromagnetism.dispersion
title: |
  介质的色散
goal: |
  会用束缚电子的受迫振动模型解释折射率随频率的变化和反常色散。
prerequisites: [physics.electromagnetism.skin-effect, physics.oscillations-waves.driven-oscillations]
minutes: 48
summary: |
  折射率随频率变：束缚电子受迫振动，共振附近有反常色散和吸收。
status: reviewed
---

## 这一节要回答的问题

白光穿过玻璃三棱镜，紫光偏折得最多，红光最少。1870 年，克里斯蒂安森（Christian Christiansen）把品红（fuchsine）的酒精溶液灌进空心的玻璃棱镜，再让白光穿过去。这一回紫光偏折得反而比红光少，中间的绿光几乎不见了。

品红只是一种染料。它怎么能把颜色的次序颠倒过来？

## 讲解

### 束缚电子的振子模型

介质里的电子，被原子核和别的电子留在平衡位置附近。:term[电场]{id="physics.electromagnetism.electric-field"}（electric field）让它偏开一点，它就像弹簧上的小球一样，受到往回的力。

:term[电磁波]{id="physics.electromagnetism.em-wave"}（electromagnetic wave）的电场来回变，电子就做受迫振动（driven oscillation，见[受迫振动与共振](lesson:physics.oscillations-waves.driven-oscillations)）。电子一偏开，就有了:term[电偶极矩]{id="physics.electromagnetism.dipole-moment"}（electric dipole moment）。

单位体积里的电偶极矩，就是:term[极化强度]{id="physics.electromagnetism.polarization"}（polarization density）。它和电场之比，决定了:term[介电常量]{id="physics.electromagnetism.permittivity"}（permittivity）。

各个量都写成$\operatorname{Re}\bigl(\tilde Xe^{i\omega t}\bigr)$的形式，对时间求导就是乘以$i\omega$。这个约定和[交流电路与阻抗](lesson:physics.electromagnetism.ac-circuits)一样。

::anchor{id="thm-oscillator-model"}
定理（振子模型，oscillator model of dispersion）：设介质里单位体积有$N$个电子，电子的质量是$m$，:term[电荷]{id="physics.electromagnetism.electric-charge"}（electric charge）是$-e$。每个电子受到恢复力（restoring force）$-m\omega_0^2x$和阻尼力（damping force）$-m\gamma\dot x$。介质足够稀薄，电子感受到的就是电磁波的电场，:term[磁场]{id="physics.electromagnetism.magnetic-field"}（magnetic field）的力可以不计。那么对角频率为$\omega$的电磁波，介质的:term[相对介电常量]{id="physics.electromagnetism.relative-permittivity"}（relative permittivity）是复数${\tilde\varepsilon_{\mathrm r}=1+\frac{Ne^2}{m\varepsilon_0}\cdot\frac{1}{\omega_0^2-\omega^2+i\gamma\omega}}$。

:::proof
**证明思路**：电场是$\operatorname{Re}\bigl(\tilde Ee^{i\omega t}\bigr)$，电子的运动方程是

$$
m\ddot x+m\gamma\dot x+m\omega_0^2x=-eE .
$$

稳态时${x=\operatorname{Re}\bigl(\tilde xe^{i\omega t}\bigr)}$。代进去，得

$$
\tilde x=-\frac{e\tilde E}{m(\omega_0^2-\omega^2+i\gamma\omega)} .
$$

每个电子的电偶极矩是$-e\tilde x$，极化强度是${\tilde P=-Ne\tilde x}$。由${\tilde\varepsilon_{\mathrm r}=1+\frac{\tilde P}{\varepsilon_0\tilde E}}$，就得到定理里的式子。
:::

读法：电子跟着电场摆得越厉害，介质的响应就越强。阻尼不大时，电场的频率接近电子自己的频率$\omega_0$，电子就摆得最厉害。

边界情况：液体、固体里分子挤在一起，电子还受到邻近分子的电场。这时照搬这个式子，只能看出大致的样子。

相对介电常量成了复数，[导体中的电磁波与趋肤效应](lesson:physics.electromagnetism.skin-effect#thm-conductor-wave)里的推导照样适用。设介质不显磁性。沿$z$方向的平面波按$e^{i(\omega t-\tilde kz)}$变，:term[复波数]{id="physics.electromagnetism.complex-wave-number"}（complex wave number）是

$$
\tilde k=\frac\omega c\sqrt{\tilde\varepsilon_{\mathrm r}}=k-i\kappa .
$$

- 实部$k$给出:term[折射率]{id="physics.electromagnetism.refractive-index"}（refractive index）${n=\frac{ck}{\omega}}$。
- 虚部$\kappa$给出衰减。场的振幅按$e^{-\kappa z}$变小，:term[强度]{id="physics.electromagnetism.intensity"}（intensity，单位面积上的平均功率）按$e^{-2\kappa z}$变小。

阻尼$\gamma$代表电子振动的能量被碰撞、辐射等带走。有阻尼时，减少的能量留在介质里，或者散到别处，这就是吸收。没有阻尼时，场也可能衰减，那时能量是被反射回去的，见下面的等离子体频率。

:term[导体]{id="physics.electromagnetism.conductor"}（conductor）也装得进这个模型。自由电子没有恢复力，${\omega_0=0}$。频率又远低于$\gamma$时，式子化成

$$
\tilde\varepsilon_{\mathrm r}\approx1-\frac{i\sigma}{\varepsilon_0\omega},\qquad \sigma=\frac{Ne^2}{m\gamma} ,
$$

$\sigma$就是自由电子的:term[电导率]{id="physics.electromagnetism.conductivity"}（electrical conductivity）。

真实的原子、分子里，电子有好几种束缚方式，各有各的$\omega_0$和$\gamma$。$\tilde\varepsilon_{\mathrm r}-1$是几项这样的式子之和。分子和晶格里离子的振动也是振子，共振（resonance）多在红外。玻璃、水的电子共振都在紫外。

### 正常色散和反常色散

::anchor{id="def-dispersion"}
介质的:term[折射率]{id="physics.electromagnetism.refractive-index"}随频率变化的现象叫作:term[色散]{id="physics.electromagnetism.dispersion"}（dispersion）。折射率随频率增大而增大叫作正常色散（normal dispersion），随频率增大而减小叫作反常色散（anomalous dispersion）。

读法：正常色散时，频率越高的光，波峰在介质里走得越慢。反常色散时倒过来。

为什么这样定义：各种频率的光在介质里速度不同，折射时偏折就不同。白光因此被分散开（见[棱镜与色散](lesson:physics.optics.prisms-dispersion)）。分「正常」和「反常」，是因为透明的物质对可见光都属于前一种。后一种要到吸收很强的地方才看得到。

振子模型说明了两种各在哪里。看稀薄的介质，只有一个$\omega_0$：

- 离共振频率远时，阻尼可以不计。频率升高，$\tilde\varepsilon_{\mathrm r}$跟着增大，是正常色散。
- 在共振频率附近、宽约$\gamma$的区间里，$n$随频率增大而减小，是反常色散。吸收也集中在这里。

边界情况：真空没有色散。可见光离玻璃、水的电子共振还远，所以是正常色散，紫光的折射率比红光的大。

现在看品红。它强烈吸收绿光，共振就落在可见光里。

- 红光的频率比共振低。电子跟得上，摆动的方向和受的力一致，把折射率抬高。
- 紫光的频率比共振高。电子跟不上，力推向一边时，它却在另一边（见[受迫振动](lesson:physics.oscillations-waves.driven-oscillations#thm-steady-state)的相位），把折射率压低。

所以品红溶液对红光的折射率，反而比对紫光的大，棱镜里的次序就倒了过来。中间的绿光不见了，是因为它正在共振处，被吸收了。

频率远低于共振时（${\omega\ll\omega_0}$），稀薄介质的折射率近似为

$$
n\approx A+\frac{B}{\lambda^2} ,
$$

$\lambda$是真空中的波长，$A$、$B$是和波长无关的常数（第 5 题）。波长越短，折射率越大，变得也越快。

柯西（Augustin-Louis Cauchy）在 1836 年前后提出过这个公式，叫作柯西公式（Cauchy's equation）。玻璃并不稀薄，它仍常用来拟合玻璃对可见光的折射率（例 1）。

### 等离子体频率

::anchor{id="def-plasma-frequency"}
自由电子没有恢复力，${\omega_0=0}$。阻尼不计时，${\tilde\varepsilon_{\mathrm r}=1-\frac{\omega_{\mathrm p}^2}{\omega^2}}$，其中${\omega_{\mathrm p}=\sqrt{\frac{Ne^2}{m\varepsilon_0}}}$叫作等离子体频率（plasma frequency）。

读法：自由电子越密，$\omega_{\mathrm p}$越高。

为什么这样定义：$\omega_{\mathrm p}$是一条分界，决定:term[电磁波]{id="physics.electromagnetism.em-wave"}能不能在自由电子气（free electron gas）里传播。

- ${\omega<\omega_{\mathrm p}}$时，$\tilde\varepsilon_{\mathrm r}$是负的，$\tilde k$是纯虚数。场离开表面按指数衰减。电子气够厚时，波全被反射回去（第 6 题）。
- ${\omega>\omega_{\mathrm p}}$时，波能传播，:term[折射率]{id="physics.electromagnetism.refractive-index"}${n=\sqrt{1-\frac{\omega_{\mathrm p}^2}{\omega^2}}}$比 1 小。

边界情况：${\omega\gg\omega_{\mathrm p}}$时${n\to1}$。电子来不及响应，波就像在真空里走。

地球高空的电离层（ionosphere）里，每立方米约有$10^{11}$到$10^{12}$个自由电子，等离子体频率是几兆赫兹。短波广播被它反射，能传到地平线以外很远的地方。调频广播、电视和卫星信号的频率高得多，直接穿过去（例 2）。

金属里，每立方米约有$10^{28}$到$10^{29}$个自由电子。等离子体频率大多在紫外，所以金属能反射可见光。1933 年，伍德（Robert W. Wood）发现，钠、钾这些碱金属的薄膜能让波长较短的紫外线透过（第 4 题）。

### 转不动的分子

水的:term[相对介电常量]{id="physics.electromagnetism.relative-permittivity"}，静电时约为 80。可见光照上去，只有约 1.8（见[介质中的电磁波](lesson:physics.electromagnetism.waves-in-media)）。这么大的差别，单靠束缚电子说不清。

静电时起主要作用的是取向极化（orientation polarization，见[电介质与极化](lesson:physics.electromagnetism.polarization)第 7 题）。整个水分子跟着:term[电场]{id="physics.electromagnetism.electric-field"}转。

液体里的分子整个转过来时，没有弹簧把它拽回某个固定的方向，只是一路受周围分子的牵制。所以取向极化没有共振，频率高到分子来不及转时，它就渐渐消失。

有一点和振子一样。极化渐渐跟不上时，总比电场落后一截，电场就不断对分子做功。所以在这一带频率，吸收也强。

把这些用到水上，从静电一直走到紫外，见第 7 题。

## 几何图像

:::anim{component="function-plot"}
range: { x: [0, 2], y: [-0.6, 1.1] }
functions:
  - expr: "g*(1 - x^2)/((1 - x^2)^2 + g^2*x^2)"
    label: |
      折射率减 1，即$n-1$
  - expr: "g^2*x/((1 - x^2)^2 + g^2*x^2)"
    label: |
      吸收，即$\frac{c\kappa}{\omega}$
sliders:
  - name: g
    min: 0.05
    max: 0.5
    step: 0.05
    default: 0.2
    label: |
      阻尼和共振角频率之比$\frac{\gamma}{\omega_0}$
:::

横轴是:term[电磁波]{id="physics.electromagnetism.em-wave"}的角频率和共振角频率之比$\frac{\omega}{\omega_0}$。介质很稀薄，$n-1$和吸收都很小。纵轴的单位取$\frac{Ne^2}{2m\varepsilon_0\gamma\omega_0}$，这样在共振处，吸收正好是 1。

离共振远的地方，$n$随频率增大，是:term[正常色散]{id="physics.electromagnetism.dispersion"}。共振附近、宽约$\gamma$的区间里，$n$随频率减小，是反常色散，吸收也集中在这里。阻尼越小，吸收峰越窄，$n-1$的起伏越陡。

品红的情形也在图上。红光在 1 的左边，曲线高。紫光在 1 的右边，曲线低。

## 例题

### 例 1　用柯西公式拟合玻璃的折射率

一种常用的光学玻璃，对波长$656.3\,\mathrm{nm}$的红光，:term[折射率]{id="physics.electromagnetism.refractive-index"}是$1.51432$。对$486.1\,\mathrm{nm}$的蓝光，折射率是$1.52238$。用柯西公式${n=A+\frac{B}{\lambda^2}}$求$A$、$B$。再估计它对$587.6\,\mathrm{nm}$的黄光的折射率。

**为什么想到这么做**：可见光离玻璃的电子共振很远，柯西公式够用。式子里有两个常数，两个数据正好定下来，再代入第三个波长。

**推导**：两式相减，$A$消掉，得

$$
B=\frac{1.52238-1.51432}{486.1^{-2}-656.3^{-2}}\,\mathrm{nm^2}\approx4.22\times10^3\,\mathrm{nm^2} .
$$

代回红光的一式，

$$
A=1.51432-\frac{B}{656.3^2}\approx1.5045 .
$$

所以$587.6\,\mathrm{nm}$的黄光，折射率是

$$
n\approx1.5045+\frac{4.22\times10^3}{587.6^2}\approx1.5167 .
$$

这种玻璃（BK7）手册上的值是$1.51680$，只差约$6\times10^{-5}$。红光和蓝光的折射率只差约$0.008$，这已经足够让棱镜把白光分开。

### 例 2　电离层能反射哪些无线电波

电离层里，电子密度最大的一层约为$1.0\times10^{12}\,\mathrm{m^{-3}}$。求它的等离子体频率${f_{\mathrm p}=\frac{\omega_{\mathrm p}}{2\pi}}$。垂直向上发射$5\,\mathrm{MHz}$的短波和$100\,\mathrm{MHz}$的调频广播，哪个会被反射回来？

取${e=1.602\times10^{-19}\,\mathrm C}$，${m=9.109\times10^{-31}\,\mathrm{kg}}$，${\varepsilon_0=8.854\times10^{-12}\,\mathrm{F/m}}$。

**为什么想到这么做**：电离层很稀薄，电子基本是自由的，碰撞也少。频率低于$f_{\mathrm p}$的波穿不过这一层，被反射回来。地球的:term[磁场]{id="physics.electromagnetism.magnetic-field"}也有影响，这里不计。

**推导**：

$$
\omega_{\mathrm p}=\sqrt{\frac{1.0\times10^{12}\times(1.602\times10^{-19})^2}{9.109\times10^{-31}\times8.854\times10^{-12}}}\,\mathrm{rad/s}\approx5.64\times10^7\,\mathrm{rad/s} ,
$$

所以${f_{\mathrm p}\approx9.0\,\mathrm{MHz}}$。

$5\,\mathrm{MHz}$低于它，被反射回地面。$100\,\mathrm{MHz}$远高于它，:term[折射率]{id="physics.electromagnetism.refractive-index"}是${\sqrt{1-0.09^2}\approx0.996}$，几乎不受影响地穿过去。

所以短波电台能传到很远的地方，调频广播却只能收到附近的。斜着射上去的波更容易被反射，实际能反射回来的最高频率，比$f_{\mathrm p}$高一些。

## 常见误区

- 「:term[折射率]{id="physics.electromagnetism.refractive-index"}小于 1，光就比真空中的光速快，违反相对论。」大于$c$的是:term[相速度]{id="physics.oscillations-waves.phase-velocity"}（phase velocity），也就是波峰移动的速度，它不传递信号。相对论限制的是信号的速度，在任何介质里，信号的前沿都不会超过$c$。能量在等离子体里走多快，见第 6 题。
- 「吸收最强的频率，折射率也最大。」稀薄的介质只有一个共振频率时，吸收峰处的$n-1$几乎是零。折射率最大和最小的地方，在吸收峰两侧。
- 「只有玻璃、水这样的物质才有:term[色散]{id="physics.electromagnetism.dispersion"}。」物质里都有会被:term[电场]{id="physics.electromagnetism.electric-field"}推动的:term[电荷]{id="physics.electromagnetism.electric-charge"}，所以都有色散，真空才没有。空气的折射率只比 1 大万分之三左右，色散很小，精密测量里照样要考虑。
