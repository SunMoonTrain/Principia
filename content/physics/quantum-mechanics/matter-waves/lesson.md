---
id: physics.quantum-mechanics.matter-waves
title: |
  物质波
goal: |
  会求粒子的德布罗意波长，并用电子衍射实验说明粒子的波动性。
prerequisites: [physics.quantum-mechanics.bohr-model, physics.optics.two-beam-interference, physics.oscillations-waves.standing-waves]
minutes: 34
summary: |
  实物粒子也有波动性，德布罗意波长$\lambda=\frac hp$；电子衍射证实了这一点。
status: reviewed
---

## 这一节要回答的问题

1897 年，J. J. 汤姆孙（J. J. Thomson）用实验说明，电子是一颗颗带负电的粒子。他后来得了诺贝尔物理学奖。1937 年，他的儿子 G. P. 汤姆孙（G. P. Thomson）也得了这个奖。儿子发现的是，电子会像波一样衍射（diffraction）。

父子两人说的是同一个电子，谁说得对？电子要是波，棒球也该是波，为什么从来没有人看出来？

## 讲解

### 德布罗意的假设

[光子与光电效应](lesson:physics.quantum-mechanics.photons)说，频率为$\nu$的光由一个个:term[光子]{id="physics.quantum-mechanics.photon"}（photon）组成，每个的能量是${E=h\nu}$。光子还带有动量（momentum），大小是${p=\frac h\lambda}$，见[康普顿散射](lesson:physics.quantum-mechanics.compton-scattering#thm-photon-momentum)。

频率、波长描述波，能量、动量描述粒子。把它们连在一起的，是:term[普朗克常量]{id="physics.quantum-mechanics.planck-constant"}（Planck constant）$h$。

::anchor{id="def-de-broglie"}
1924 年，德布罗意（Louis de Broglie）在博士论文里反过来设想：能量为$E$、动量为$p$（${p\ne0}$）的实物粒子（material particle）也伴随着一列波，频率是${\nu=\frac Eh}$，波长是${\lambda=\frac hp}$。这两个关系叫作:term[德布罗意关系]{id="physics.quantum-mechanics.de-broglie-relations"}（de Broglie relations）。这种波叫作:term[物质波]{id="physics.quantum-mechanics.matter-wave"}（matter wave），也叫德布罗意波（de Broglie wave），$\lambda$叫作:term[德布罗意波长]{id="physics.quantum-mechanics.de-broglie-wavelength"}（de Broglie wavelength）。

读法：动量越大，波长越短。

为什么这样定义：光子正好满足这两个关系，德布罗意让实物粒子和光一视同仁。

边界情况：宏观物体的波长短得测不出。质量$0.145\,\mathrm{kg}$的棒球以$40\,\mathrm{m/s}$飞行，${\lambda\approx1.1\times10^{-34}\,\mathrm m}$。原子核（nucleus）的大小约$10^{-15}\,\mathrm m$，棒球的波长比它还小十九个数量级。所以没有人看得出棒球是波。

电子轻得多，波长就有希望量出来。设电子从静止开始，经过电势差（potential difference）$\Delta\varphi$加速，课本把它写作$U$。电子的动能是${e\Delta\varphi=\frac{p^2}{2m_{\mathrm e}}}$，$m_{\mathrm e}$是电子的质量。不计相对论效应时，它的德布罗意波长是

$$
\lambda=\frac h{\sqrt{2m_{\mathrm e}e\Delta\varphi}}\approx\frac{1.23\,\mathrm{nm}}{\sqrt{\Delta\varphi/\mathrm V}}.
$$

用几十伏到几百伏加速的电子，波长在$0.1\,\mathrm{nm}$上下，和晶体里原子的间距差不多。[电势](lesson:physics.electromagnetism.electric-potential)例 2 里，经过$1.0\,\mathrm{kV}$加速的电子，波长约$3.9\times10^{-11}\,\mathrm m$。

电势差很高时，$p$要由:term[能量-动量关系]{id="physics.special-relativity.energy-momentum-relation"}（energy–momentum relation）求。$10\,\mathrm{kV}$以内，不计相对论效应的误差不到$0.5\%$（第 5 题）。

### 电子衍射

1927 年，戴维孙（Clinton Davisson）和革末（Lester Germer）让一束电子沿表面法线射到镍晶体上（下图左）。他们测的是，弹回的电子往各个方向去的有多少。加速电势差为$54\,\mathrm V$时，和表面法线成约$50^\circ$的方向上，电子特别多（例 1）。

同年，G. P. 汤姆孙让电子穿过金属薄膜，在底片上得到一圈圈的环。

![左：电子枪在镍晶体正上方，电子沿表面法线向下射到晶体上，被弹回来的电子由探测器在和法线成 θ 角的方向上接收。右：放大的晶体表面，每个圆点代表垂直于纸面的一排原子，相邻两排相距 D；电子沿法线射来，两排原子向 θ 方向散射的射线互相平行，从右边一排向左边那条射线作垂线，左边那条多走的一段是 D sin θ](davisson-germer.svg)

::anchor{id="def-electron-diffraction"}
电子被晶体散射（scattering）或穿过薄膜以后，在一些方向上特别多，另一些方向上特别少，和光的衍射一样，这叫作电子衍射（electron diffraction）。

读法：一颗颗电子，合起来却排成了波才有的图样。

为什么这样定义：这是电子有波动性最直接的证据。由图样量出的波长和$\frac hp$相符，例 1 里只差约$1\%$。

边界情况：障碍物比波长大得多时，衍射不明显，电子像小球一样沿直线飞。晶体里原子的间距和电子的波长相近，图样就张得开，看得清。

::anchor{id="thm-row-diffraction"}
定理：设电子沿法线射到晶体表面上，只看表面一层间距为$D$的$N$排原子，${N\ge2}$，各排散射出去的波一样强。在远处和表面法线成$\theta$角的方向上，${D\sin\theta=m\lambda}$（$m$是整数）时，各排散射的波同相，合振幅最大，是一排的$N$倍。这个方向上电子特别多，形成亮纹。$N$越大，亮纹越窄。

读法：相邻两排多走的路正好是整数个波长，各排的波就步调一致，互相加强。

:::proof
**证明思路**：电子沿法线射来，各排同相地被照到。相邻两排到远处的路程差是$D\sin\theta$（上图右），相位差（phase difference）是${\delta=\frac{2\pi D\sin\theta}\lambda}$。

这正是[复数表示与旋转矢量](lesson:physics.oscillations-waves.phasors)例 2 的情形。$N$个等长、依次多转$\delta$的旋转矢量（phasor）相加，合振幅是一排的

$$
\Bigl|\frac{\sin(N\delta/2)}{\sin(\delta/2)}\Bigr|
$$

倍。$\delta$是$2\pi$的整数倍时，上式没有意义，这时各个矢量同向，合振幅是$N$倍。$\delta$离开这些值$\frac{2\pi}N$，合振幅就降为零。所以$N$越大，亮纹越窄。
:::

这和:term[光栅方程]{id="physics.optics.grating-equation"}（grating equation）同形。晶体里更深的原子层也散射电子，这里不管。

和光一样，强度按合振幅的平方算。为什么能这样算，见[波函数与概率诠释](lesson:physics.quantum-mechanics.wavefunction)。

1961 年，约恩松（Claus Jönsson）让电子束穿过双缝，屏上也出现了等间距的条纹。这正是杨氏双缝干涉（Young's double-slit interference）。[双光束干涉](lesson:physics.optics.two-beam-interference#thm-young)里的条纹间距$\frac{L\lambda}d$照样成立，只是$\lambda$换成$\frac hp$。

他用约$50\,\mathrm{kV}$加速的电子。不计相对论效应，算出的波长是$5.485\,\mathrm{pm}$。计入以后是$5.355\,\mathrm{pm}$，相差$2.4\%$。

电子有确定的质量和电荷，又能像波一样衍射、干涉（interference）。所以实物粒子也有:term[波粒二象性]{id="physics.quantum-mechanics.wave-particle-duality"}（wave–particle duality）。开头的父子两人都没有说错，各说出了电子的一面。

电子显微镜（electron microscope）就用波长很短的电子束，代替光来成像，见[圆孔衍射与分辨本领](lesson:physics.optics.resolving-power)。

### 驻波与玻尔的量子化条件

德布罗意用:term[物质波]{id="physics.quantum-mechanics.matter-wave"}，给:term[玻尔量子化条件]{id="physics.quantum-mechanics.bohr-quantization-condition"}（Bohr quantization condition）找到了一个理由。这个条件见[原子光谱与玻尔模型](lesson:physics.quantum-mechanics.bohr-model#def-quantization-condition)。

电子以速率$v_n$在半径为$r_n$的圆轨道上运动。它的物质波绕一圈回来，要和自己接上（下图左）。这样才能稳定下来，像弦上的驻波（standing wave）一样。

所以轨道的周长是波长的整数倍，${2\pi r_n=n\lambda}$。代入${\lambda=\frac h{m_{\mathrm e}v_n}}$，得

$$
m_{\mathrm e}v_nr_n=n\frac h{2\pi}=n\hbar,
$$

正是玻尔量子化条件。绕一圈的波长数，就是:term[量子数]{id="physics.quantum-mechanics.quantum-number"}（quantum number）$n$。玻尔硬加的一条，在这里就是要首尾接得上。

![左：虚线圆是电子的圆轨道，绕着它起伏的实线是电子的物质波，绕一圈正好 4 个波长，首尾接上，n = 4。右：同样的轨道上，绕一圈是 3.5 个波长，回到起点时接不上。起伏的大小只是示意](standing-wave.svg)

这只是一幅图像，电子并不沿轨道走，见[氢原子的波函数](lesson:physics.quantum-mechanics.hydrogen-wavefunctions)。

## 几何图像

:::anim{component="function-plot"}
range: { x: [0, 90], y: [0, 1.05] }
functions:
  - expr: "(N + 2*sum(k, 1, N - 1, (N - k)*cos(k*2*pi*0.215*sin(x*pi/180)*sqrt(V)/1.22643)))/N^2"
    label: |
      相对强度
sliders:
  - name: N
    min: 1
    max: 20
    step: 1
    default: 6
    label: |
      原子的排数$N$
  - name: V
    min: 40
    max: 80
    step: 1
    default: 54
    label: |
      加速电势差$\Delta\varphi$（V）
:::

晶体取镍的${D=0.215\,\mathrm{nm}}$。横轴是和表面法线的夹角$\theta$，以度为单位，图上写作 x。纵轴（图上写作 y）是$N$排原子散射的强度，和一排单独散射时之比，再除以$N^2$。这样各条亮纹的顶都是 1。

${\theta=0}$处是沿法线弹回的零级亮纹。默认的$54\,\mathrm V$时，一级亮纹在约$51^\circ$。

把排数调大，亮纹变窄。排数为 1 时比值处处是 1，没有亮纹。

## 例题

### 例 1　戴维孙和革末的数据

经过$54\,\mathrm V$加速的电子沿法线射到镍晶体上，表面原子排的间距${D=0.215\,\mathrm{nm}}$。一级亮纹应在哪个方向上？戴维孙和革末实测，约在和法线成$50^\circ$的方向上。

**为什么想到这么做**：先由加速电势差求电子的:term[德布罗意波长]{id="physics.quantum-mechanics.de-broglie-wavelength"}，再由${D\sin\theta=\lambda}$求方向。

**推导**：波长是

$$
\lambda\approx\frac{1.226\,\mathrm{nm}}{\sqrt{54}}\approx0.1669\,\mathrm{nm} .
$$

所以${\sin\theta=\frac\lambda D\approx\frac{0.1669}{0.215}\approx0.776}$，${\theta\approx50.9^\circ}$，和实测相符。二级亮纹要${\sin\theta\approx1.55>1}$，不存在。

反过来，由实测的$50^\circ$也能算出波长：

$$
0.215\,\mathrm{nm}\times\sin50^\circ\approx0.165\,\mathrm{nm} .
$$

它和$\frac hp$只差约$1\%$。

一个波长由加速电势差算出，一个从图样里量出。两条路各走各的，得到的几乎是同一个数，可见电子的确有这么长的波长。

## 常见误区

- 「:term[物质波]{id="physics.quantum-mechanics.matter-wave"}是粒子在空间里走出的波浪形路线。」电子并不左右摆着前进。物质波描述的是什么，见[波函数与概率诠释](lesson:physics.quantum-mechanics.wavefunction)。
- 「只有电子这样带电的粒子才有物质波。」不带电的中子、原子乃至分子也能衍射（第 1 题）。
