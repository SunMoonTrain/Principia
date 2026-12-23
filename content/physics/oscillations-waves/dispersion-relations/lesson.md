---
id: physics.oscillations-waves.dispersion-relations
title: |
  色散关系
goal: |
  会写出一维链等系统的色散关系$\omega(k)$，并判断波是否色散。
prerequisites: [physics.oscillations-waves.harmonic-waves]
minutes: 30
summary: |
  代入$e^{i(\omega t-kx)}$得到$\omega(k)$；$\omega$和$k$成正比时不色散。
status: reviewed
---

## 这一节要回答的问题

往冻住的湖面上扔一块石头。石头只敲了冰一下，站在远处的人听到的却是「啾」的一声，音调从高滑到低，像科幻片里的激光枪。一下敲击，怎么会变成一声音调在变的响？

弦上没有这样的事。不论长波短波，都以同一个速度前进，所以一个脉冲跑起来形状不变。换成一层冰，或者换成一串小球，长波和短波还跑得一样快吗？怎样用一个式子说清楚，一个系统里能传哪些波、各以多快的速度传？

## 讲解

### 色散关系与相速度

::anchor{id="def-dispersion-relation"}
线性、均匀、性质不随时间变的系统里，形如$\Re\bigl(\tilde Ae^{i(\omega t-kx)}\bigr)$的波能够存在时，$\omega$和$k$必须满足的关系，叫作这个系统的:term[色散关系]{id="physics.oscillations-waves.dispersion-relation"}（dispersion relation），常写成${\omega=\omega(k)}$。

读法：它是一张对照表，写着多长的波振得多快。

为什么这样定义：把$e^{i(\omega t-kx)}$代进线性的运动方程，对时间求导变成乘$i\omega$，对位置求导变成乘$-ik$（见[简谐波](lesson:physics.oscillations-waves.harmonic-waves#thm-complex-wave)）。含导数的方程，就化成$\omega$和$k$之间的一个代数关系。

例如:term[波动方程]{id="physics.oscillations-waves.wave-equation"}（wave equation）给出${-\omega^2=-v^2k^2}$，$k$取正的，就是${\omega=vk}$。$\omega$总取正的。$k$也可以是负的，这时波向左传播，:term[波长]{id="physics.oscillations-waves.wavelength"}（wavelength）是$\frac{2\pi}{|k|}$。

边界情况：系统不均匀时，没有这样的关系。比如弦的线密度（linear density）$\mu(x)$随位置变化，代进去得到${\mu(x)\omega^2=Tk^2}$。左边随$x$变，右边不变，没有哪个$k$能处处满足。

::anchor{id="def-phase-velocity"}
:term[简谐波]{id="physics.oscillations-waves.harmonic-wave"}（harmonic wave）的:term[相位]{id="physics.oscillations-waves.phase"}（phase）以${v_{\mathrm p}=\frac\omega k}$前进，$v_{\mathrm p}$叫作:term[相速度]{id="physics.oscillations-waves.phase-velocity"}（phase velocity）。相速度随:term[波数]{id="physics.oscillations-waves.wave-number"}（wave number）变化时，就说这个系统有:term[色散]{id="physics.oscillations-waves.dispersion"}（dispersion）。只看${k>0}$的波，$\omega$和$k$成正比时没有色散。

读法：相速度就是波峰的速度。有色散，就是长波和短波跑得不一样快。

为什么这样定义：跟着一个波峰走，相位不变，$\omega t-kx$是常数，所以${\dv xt=\frac\omega k}$。

没有色散时，向同一边走的简谐波，不论波长多少，都同速前进。它们叠加成的波形整体平移，形状不变。有色散时，各个成分跑得不一样快，叠加成的波形一般边走边变。色散这个名字来自光，见第 7 题。

边界情况：向一边走、只含一种波长的波，有色散时也不变形。几种波长叠在一起，才看得出色散。

### 冰湖上的一声响

冰层薄而硬，弯了会弹回来。只算冰自己的硬度，:term[色散关系]{id="physics.oscillations-waves.dispersion-relation"}近似是${\omega=\beta k^2}$，$\beta$是正的常数，这里当已知。于是${k=\sqrt{\omega/\beta}}$，:term[相速度]{id="physics.oscillations-waves.phase-velocity"}是

$$
v_{\mathrm p}=\frac\omega k=\sqrt{\beta\omega} .
$$

:term[频率]{id="physics.oscillations-waves.frequency"}（frequency）越高，跑得越快。石头敲的那一下里，高音、低音都有，它们同时出发。到了远处，高音先到，低音后到，听起来就从高滑到低。人站得越远，这一声拉得越长。

冰下面有水，式子要改，不过听得见的声音里，仍是频率高的跑得快。一群波到达的先后，严格说要看[波包与群速度](lesson:physics.oscillations-waves.group-velocity)，这里先后的次序一样。

### 一维链的色散关系

::anchor{id="thm-chain-dispersion"}
定理：质量为$m$的小球以间距$a$串在张力为$T$的绳上，组成无限长的:term[一维链]{id="physics.oscillations-waves.beaded-string"}（beaded string），做斜率很小的横向振动。它的:term[色散关系]{id="physics.oscillations-waves.dispersion-relation"}是${\omega=2\sqrt{\frac T{ma}}\,\bigl\lvert\sin\frac{ka}2\bigr\rvert}$。${|k|a\ll1}$时${\omega\approx v|k|}$，其中${v=\sqrt{\frac T\mu}}$，${\mu=\frac ma}$。

:::proof
**证明思路**：第$j$个小球在${x=ja}$处，代入${y_j=\Re\bigl(\tilde Ae^{i(\omega t-kja)}\bigr)}$。[一维链与连续极限](lesson:physics.oscillations-waves.beaded-string#thm-chain-equations)里的运动方程是

$$
m\ddot y_j=\frac Ta(y_{j+1}-2y_j+y_{j-1}) .
$$

往右挪一个小球，就多乘一个$e^{-ika}$。往左挪一个，多乘一个$e^{ika}$。所以方程变成

$$
-m\omega^2=\frac Ta\bigl(e^{-ika}-2+e^{ika}\bigr)=-\frac{4T}a\sin^2\frac{ka}2 ,
$$

开方即得。$|k|a$很小时，正弦可以换成它的自变量，${\omega\approx|k|\sqrt{\frac{Ta}m}=v|k|}$。
:::

读法：:term[波长]{id="physics.oscillations-waves.wavelength"}比小球的间距长得多时，链和弦几乎没有分别。波长短到只有几个间距，链就露出一粒一粒的样子。

链和弦的不同，都在这个式子里：

- 链有:term[色散]{id="physics.oscillations-waves.dispersion"}。${0<k\le\frac\pi a}$时，:term[相速度]{id="physics.oscillations-waves.phase-velocity"}是${v_{\mathrm p}=v\,\frac{\sin(ka/2)}{ka/2}}$，比$v$小。波长越短越慢，波长比间距大得多时，才回到弦的$v$。
- :term[频率]{id="physics.oscillations-waves.frequency"}有上限。$\omega$最大是$2\sqrt{\frac T{ma}}$，在${ka=\pi}$处，这时相邻小球反向。用更高的频率去推链的一端会怎样，见第 5 题。
- :term[波数]{id="physics.oscillations-waves.wave-number"}只要看${|k|\le\frac\pi a}$。$k$换成$k+\frac{2\pi}a$，每个小球的运动都不变，道理见第 8 题。所以比$2a$更短的波长，在链上没有新的意思。

## 几何图像

:::anim{component="function-plot"}
range: { x: [0, 8], y: [0, 5] }
functions:
  - expr: "2/a*abs(sin(a*x/2))"
    label: |
      一维链的$\omega(k)$
  - expr: "x"
    label: |
      弦的$\omega=vk$
points:
  - { x: "pi/a", y: "2/a" }
sliders:
  - name: a
    min: 0.45
    max: 1.5
    step: 0.01
    default: 1
    label: |
      小球的间距$a$
:::

横轴是:term[波数]{id="physics.oscillations-waves.wave-number"}$k$，纵轴是:term[角频率]{id="physics.oscillations-waves.angular-frequency"}（angular frequency）$\omega$。取${T=\mu=1}$，所以${v=1}$。蓝线是:term[一维链]{id="physics.oscillations-waves.beaded-string"}的:term[色散关系]{id="physics.oscillations-waves.dispersion-relation"}，橙线是弦的${\omega=vk}$。圆点在${k=\frac\pi a}$处，它的高度是链能传的最高角频率。

拖动间距：间距越小，蓝线贴着橙线的一段越长，圆点越高、越远。圆点右边的蓝线没有给出新的运动，见第 8 题。

## 例题

### 例 1　链上的短波跑得多慢

:term[一维链]{id="physics.oscillations-waves.beaded-string"}上:term[波长]{id="physics.oscillations-waves.wavelength"}为$4a$的:term[简谐波]{id="physics.oscillations-waves.harmonic-wave"}，:term[相速度]{id="physics.oscillations-waves.phase-velocity"}是长波极限$v$的多少倍？

**为什么想到这么做**：由:term[色散关系]{id="physics.oscillations-waves.dispersion-relation"}，两者之比是$\frac{\sin(ka/2)}{ka/2}$，只要算出$ka$。

**推导**：${k=\frac{2\pi}{4a}}$，所以${\frac{ka}2=\frac\pi4}$，

$$
\frac{v_{\mathrm p}}v=\frac{\sin(\pi/4)}{\pi/4}=\frac{2\sqrt2}\pi\approx0.900 .
$$

每个波长里只有四个小球时，波就慢了一成。

### 例 2　弹性基底上的弦

弦贴在一层弹性基底上，好比粘在一条海绵上。每单位长度还受:term[回复力]{id="physics.oscillations-waves.restoring-force"}（restoring force）$-\kappa y$，${\kappa>0}$，运动方程是${\mu y_{tt}=Ty_{xx}-\kappa y}$。求:term[色散关系]{id="physics.oscillations-waves.dispersion-relation"}和:term[相速度]{id="physics.oscillations-waves.phase-velocity"}。:term[频率]{id="physics.oscillations-waves.frequency"}很低时会怎样？

**为什么想到这么做**：方程线性、均匀，代入$e^{i(\omega t-kx)}$，求导换成乘$i\omega$、$-ik$。

**推导**：代进去得${-\mu\omega^2=-Tk^2-\kappa}$，也就是

$$
\omega^2=v^2k^2+\omega_{\mathrm c}^2,\qquad\omega_{\mathrm c}=\sqrt{\frac\kappa\mu} .
$$

${k>0}$时，相速度是

$$
v_{\mathrm p}=\frac\omega k=\sqrt{v^2+\frac{\omega_{\mathrm c}^2}{k^2}} .
$$

它比$v$大，又随$k$变化，所以有:term[色散]{id="physics.oscillations-waves.dispersion"}。${\omega<\omega_{\mathrm c}}$时${k^2<0}$，没有实数的$k$，这样的频率传不出去。

链的频率有上限，这根弦的频率却有下限。${k=0}$时，整根弦一起上下动，只有基底在拉它，:term[角频率]{id="physics.oscillations-waves.angular-frequency"}正好是$\omega_{\mathrm c}$。要传波，张力也得出一份力，只会振得更快。

## 常见误区

- 「:term[相速度]{id="physics.oscillations-waves.phase-velocity"}就是能量和信号传播的速度。」有:term[色散]{id="physics.oscillations-waves.dispersion"}时，一群波叫作:term[波包]{id="physics.oscillations-waves.wave-packet"}（wave packet），它前进的速度和波峰的速度一般不同。信号跟着波包走，见[波包与群速度](lesson:physics.oscillations-waves.group-velocity)。
- 「:term[一维链]{id="physics.oscillations-waves.beaded-string"}上，多短的波都能传。」:term[波长]{id="physics.oscillations-waves.wavelength"}比$2a$更短的，和某个较长的波是同一种运动。:term[角频率]{id="physics.oscillations-waves.angular-frequency"}也有上限$2\sqrt{\frac T{ma}}$。
- 「有色散，波就会越走越弱。」单一:term[频率]{id="physics.oscillations-waves.frequency"}的:term[简谐波]{id="physics.oscillations-waves.harmonic-wave"}不会变弱。脉冲里各个成分跑得不一样快，走远了就会摊开，峰值变低，可总能量不变。能量损失要靠阻尼，链和弹性基底上的弦都没有阻尼。
