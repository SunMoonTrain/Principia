---
id: physics.quantum-mechanics.finite-well
title: |
  有限深方势阱
goal: |
  会用边界条件得到有限深方势阱的能级满足的方程，并用图解法求出束缚态。
prerequisites: [physics.quantum-mechanics.delta-potential, physics.quantum-mechanics.parity-and-nodes]
minutes: 99
summary: |
  两道墙一样高时，至少有一个束缚态，个数有限；波函数伸进墙里。
status: reviewed
---

## 这一节要回答的问题

把几纳米厚的砷化镓（gallium arsenide）夹在两层铝镓砷（aluminium gallium arsenide）中间，里面的电子就被关住了。在垂直于薄层的方向上，它只剩两三个分立的:term[能级]{id="physics.quantum-mechanics.energy-level"}（energy level）。有的红外探测器就是这样做的。

挡住电子的墙并不是无限高，它高零点几电子伏。能量不够翻墙的电子，会伸到墙里去吗？伸多深？墙矮了，能级又会变多少？

## 讲解

### 两道有限高的墙

电子从砷化镓走进铝镓砷，势能要升高一截，大约零点二、零点三电子伏。升高只在一两层原子里完成，比电子的:term[波函数]{id="physics.quantum-mechanics.wave-function"}（wave function）的尺度短得多，可以当成一个跳跃。

沿着薄层的两个方向，电子照样自由地跑。那两个方向可以分开来算，这里当已知。下面只看垂直于薄层的方向。

::anchor{id="def-effective-mass"}
晶体里能量不太高的电子，常常像一个换了质量的:term[自由粒子]{id="physics.quantum-mechanics.free-particle"}（free particle）那样运动。这个质量叫作:term[有效质量]{id="physics.quantum-mechanics.effective-mass"}（effective mass）。

砷化镓里的电子，有效质量约是$0.067m_{\mathrm e}$，$m_{\mathrm e}$是电子原来的质量。

为什么要它：晶体里每个原子都对电子有力，逐个算进去太繁。这些力的效果大多可以并进一个质量，为什么可以，这里当已知。

边界情况：换一种材料，有效质量一般也变。铝镓砷可以看成砷化镓里有一部分镓换成了铝。换掉两三成时，有效质量比砷化镓里大三成左右。

这一节把墙里、墙外当作一样，这是近似。不一样时衔接的办法要改，能量差多少见例 1。

::anchor{id="def-finite-well"}
设$a$、$V_0$是正的常数。质量为$m$的粒子沿直线运动，势能在${|x|<\frac a2}$里是 0，在别处是$V_0$。这样的势能叫作宽$a$、深$V_0$的:term[有限深方势阱]{id="physics.quantum-mechanics.finite-square-well"}（finite square well）。

读法：中间一段平地，两边各上一级台阶，台阶一直平铺到无穷远。

为什么这样定义：台阶的高度是有限的，:term[定态薛定谔方程]{id="physics.quantum-mechanics.time-independent-schrodinger-equation"}（time-independent Schrödinger equation）在台阶上照样成立。不必像:term[无限深方势阱]{id="physics.quantum-mechanics.infinite-square-well"}（infinite square well）那样，另外规定阱外${\psi=0}$。

能量从阱底量起，和无限深方势阱一样，好比较。:term[$\delta$势阱]{id="physics.quantum-mechanics.delta-potential-well"}（delta potential well）把阱外取作 0。两种取法只差一个常数：这里的$E$，照那里的取法是${E-V_0}$。

边界情况：两道墙不一样高时，它就不左右对称了，下面有的结论会变，见第 5 题。

### 阱里弯回来，墙里收下去

哪些能量可能有:term[束缚态]{id="physics.quantum-mechanics.bound-state"}（bound state）？处处${V\ge0}$，所以束缚态的[能量高于 0](lesson:physics.quantum-mechanics.bound-states#thm-energy-above-minimum)。两边远处$V$是常数$V_0$，中间没有无限高的墙，所以[能量要低于$V_0$](lesson:physics.quantum-mechanics.bound-states#thm-bound-below-far)。

合起来是${0<E<V_0}$，下面都在这个范围里看。${E>V_0}$的情形，见[散射态：反射与透射](lesson:physics.quantum-mechanics.scattering-states)。

记下面两个量：

$$
k=\frac{\sqrt{2mE}}\hbar,\qquad \kappa=\frac{\sqrt{2m(V_0-E)}}\hbar .
$$

阱里${\psi''=-k^2\psi}$，曲线弯向横轴，解是$\sin kx$和$\cos kx$的组合。

墙里${\psi''=\kappa^2\psi}$，曲线弯离横轴，解是$e^{\kappa x}$和$e^{-\kappa x}$的组合。右边的墙一直延伸到无穷远，$\psi$要能:term[归一化]{id="physics.quantum-mechanics.normalization"}（normalization），就只剩$e^{-\kappa x}$。左边只剩$e^{\kappa x}$。

所以开头的问题先有了一半的答案：$\psi$在墙里不是 0，它按指数变小。经典的粒子却到不了那里。

::anchor{id="def-forbidden-region"}
取定一个能量$E$。${V(x)>E}$的地方叫作:term[经典禁区]{id="physics.quantum-mechanics.classically-forbidden-region"}（classically forbidden region）。

读法：照经典力学，动能是${E-V}$，它不能是负数，所以粒子到不了这些地方。

为什么给它起个名字：经典力学和量子力学，在这里说的话正好相反。能量为$E$的:term[定态]{id="physics.quantum-mechanics.stationary-state"}（stationary state），:term[波函数]{id="physics.quantum-mechanics.wave-function"}在这里一般不是 0，在这里找得到粒子。

边界情况有三个：

- ${V=E}$的点是转折点（turning point），经典的粒子到得了，不算在里面。这一节的阱里，${0<E<V_0}$时没有这样的点。$V$在墙边直接跳过$E$，经典的粒子就在墙边掉头。
- 无限高的墙里也有${V>E}$，可是那里${\psi=0}$，真的找不到粒子。
- 几个能量不同的定态:term[叠加]{id="physics.quantum-mechanics.superposition"}（superposition）起来，没有一个确定的$E$，就说不上哪里是经典禁区。

::anchor{id="def-penetration-depth"}
设粒子的质量是$m$，能量是$E$，在经典禁区的一段里，$V$是常数$V_0$。这时${\frac1\kappa=\frac\hbar{\sqrt{2m(V_0-E)}}}$叫作:term[穿透深度]{id="physics.quantum-mechanics.penetration-depth"}（penetration depth）。

读法：设墙一直延伸到无穷远。往里每走一个穿透深度，$\psi$就变为原来的$\frac1e$，$|\psi|^2$只剩一成多。

为什么取它：$e^{-\kappa x}$没有一个到此为止的地方，只能说降得多快。$\kappa$的倒数是长度，正好拿来量。有的书按$|\psi|^2$来量，取的是$\frac1{2\kappa}$，这里不用。

边界情况：墙的厚度有限时，$e^{\kappa x}$那一份不一定是 0。$\psi$就不是单单一个指数函数，见[势垒与隧穿](lesson:physics.quantum-mechanics.tunneling)。

伸多深，只看两样东西。墙比能量高出得越少，伸得越深。质量越小，也伸得越深。

砷化镓里的电子，能量比墙顶低$0.10\,\mathrm{eV}$时，${\frac1\kappa\approx2.4\,\mathrm{nm}}$。薄层自己也不过几纳米厚，这不是一个可以略去的数。

这里还留下一个疑问。$V_0$比$E$大，照${E-V}$去算，粒子在墙里的动能就成了负数。这句话能不能这样说，留给第 8 题。

### 能级满足什么方程

阱里、墙里的解都有了，只差在${x=\pm\frac a2}$接起来。$V$左右对称，可以省一半的事。

[宇称的定理](lesson:physics.quantum-mechanics.parity-and-nodes#thm-parity)要求四件事。粒子能到的地方是一整段区间，$V$对${x=0}$左右对称、分段连续，远处不低于某个数。这里都满足。

所以每个:term[束缚态]{id="physics.quantum-mechanics.bound-state"}的:term[宇称]{id="physics.quantum-mechanics.parity"}（parity）或者是偶的，或者是奇的。偶的在阱里只有$\cos kx$，奇的只有$\sin kx$。右边接好了，左边自动也接好。

再把字母换成没有单位的数，式子会短得多：

$$
z=\frac{ka}2,\qquad z_0=\frac a2\cdot\frac{\sqrt{2mV_0}}\hbar .
$$

$z$随能量变，它是正弦或余弦从正中间走到墙边，一共走过的角度。$z_0$不随能量变，它把阱的宽、深和粒子的质量合成了一个数。由$k$、$\kappa$的定义，${\frac{\kappa a}2=\sqrt{z_0^2-z^2}}$。

::anchor{id="thm-finite-well"}
定理：设:term[有限深方势阱]{id="physics.quantum-mechanics.finite-square-well"}宽$a$、深$V_0$，粒子的质量$m$里外相同，能量从阱底量起，${z_0=\frac a2\cdot\frac{\sqrt{2mV_0}}\hbar}$。对${z>0}$，${E=\frac{2\hbar^2z^2}{ma^2}}$是束缚态的能量，当且仅当${z<z_0}$，而且下面两式有一个成立。一个是${z\tan z=\sqrt{z_0^2-z^2}}$，这时宇称是偶的。另一个是${-z\cot z=\sqrt{z_0^2-z^2}}$，这时宇称是奇的。

:::proof
**证明**：${0<E<V_0}$就是${0<z<z_0}$。$V$在${x=\frac a2}$的跳跃是有限的。由:term[衔接条件]{id="physics.quantum-mechanics.matching-condition"}（matching conditions）（1），$\psi$和$\psi'$在那里[都连续](lesson:physics.quantum-mechanics.bound-states#thm-matching)。

偶的：阱里是$A\cos kx$，右边墙里是$Be^{-\kappa(x-a/2)}$。两个条件是

$$
A\cos z=B,\qquad -kA\sin z=-\kappa B .
$$

$\cos z$不会是 0。不然${B=0}$，由后一式$A$也得是 0，$\psi$就处处是 0。所以可以把两式相除，得${k\tan z=\kappa}$。两边乘$\frac a2$，就是第一式。

奇的：阱里是$A\sin kx$，条件是${A\sin z=B}$，${kA\cos z=-\kappa B}$。同样的道理，$\sin z$不是 0，相除以后乘$\frac a2$，就是第二式。

反过来，$z$满足其中一式。取${A=1}$，由第一个条件定出$B$，第二个条件也就成立。左边照宇称补上，$\psi$满足方程和衔接条件，在两头都按指数变小，是束缚态。
:::

读法：曲线从阱里走到墙边，斜率和高度之比由能量定。要在墙里收下去，这个比也由能量定。两个比对得上，才是一个:term[能级]{id="physics.quantum-mechanics.energy-level"}。

边界情况：${E=V_0}$要排除。这时${\kappa=0}$，墙里${\psi''=0}$，$\psi$是一次函数。它只要不恒为零，$|\psi|^2$的积分就发散，不能:term[归一化]{id="physics.quantum-mechanics.normalization"}。

### 画一张图，数出有几级

这两个方程解不出现成的公式。可是把两边各画成曲线，交点就是答案。

左边是$z\tan z$和$-z\cot z$，它们对每个阱都一样。右边是半径为$z_0$的一段圆弧，阱的宽、深和质量只管圆弧有多大，见几何图像。

::anchor{id="thm-finite-well-levels"}
定理（一共有几个）：设:term[有限深方势阱]{id="physics.quantum-mechanics.finite-square-well"}宽$a$、深$V_0$，两边的墙一样高，粒子的质量$m$里外相同，能量$E$从阱底量起，${k=\frac{\sqrt{2mE}}\hbar}$，${z_0=\frac a2\cdot\frac{\sqrt{2mV_0}}\hbar}$。:term[束缚态]{id="physics.quantum-mechanics.bound-state"}的个数，是不小于$\frac{2z_0}\pi$的最小整数，所以至少有一个。从低到高的第$n$个，${z=\frac{ka}2}$在$\frac{(n-1)\pi}2$和$\frac{n\pi}2$之间，两头都不取。$n$是奇数时:term[宇称]{id="physics.quantum-mechanics.parity"}是偶的，$n$是偶数时是奇的。

:::proof
**证明**：把正半轴每隔$\frac\pi2$分一段，第$n$段是${\frac{(n-1)\pi}2<z<\frac{n\pi}2}$。

先看曲线。$n$是奇数时，$\tan z$在这一段里从 0 一直升到$+\infty$。$z$也在变大，所以$z\tan z$从 0 严格升到$+\infty$。这一段里$-z\cot z$是负数，等于不了右边的根号。

$n$是偶数时反过来。$-\cot z$从 0 一直升到无穷大，所以$-z\cot z$也这样升，而$z\tan z$是负数。总之每一段里，用得上的只有一条曲线，它从 0 严格上升。

段与段的分界点上，$\tan z$和$\cot z$有一个没有意义，另一个是 0。${z<z_0}$时根号是正数，所以分界点都不是解。

再看圆弧$\sqrt{z_0^2-z^2}$。从 0 到$z_0$，它严格下降，到$z_0$处降为 0。

设第$n$段的起点在$z_0$左边。起点处曲线是 0，圆弧是正数，曲线在下面。往右走，曲线升，圆弧降，两者之差严格变大。

这一段要是整个在$z_0$左边，曲线到段末升到无穷大，圆弧却有限。不然，圆弧在段内的$z_0$处降为 0，曲线在那里是正数。两种情形，曲线最后都到了上面。

由[零点定理](lesson:math.calculus.closed-interval-properties#thm-zero)，中间有一个交点。差是严格变大的，所以只有这一个，而且${z<z_0}$。

第$n$段的起点在$z_0$，或在它右边时，这一段里没有${z<z_0}$的点，也就没有交点。

所以束缚态的个数，就是满足${\frac{(n-1)\pi}2<z_0}$的正整数$n$有几个。也就是${n-1<\frac{2z_0}\pi}$，这样的$n$正好从 1 数到不小于$\frac{2z_0}\pi$的最小整数。${z_0>0}$，所以${n=1}$总在里面。$z$越大，$E$越高，段的次序就是能量的次序。
:::

读法：$z_0$每多出$\frac\pi2$，就多一个束缚态。

还有一种说法更好记。把同宽的:term[无限深方势阱]{id="physics.quantum-mechanics.infinite-square-well"}的最低能量记作$E_1^\infty$，代进去就知道${\frac{2z_0}\pi=\sqrt{\frac{V_0}{E_1^\infty}}}$。所以${n\ge2}$时，只要无限深的第$n-1$级低于墙顶，有限深的就有第$n$级。

$z_0$正好是$\frac\pi2$的整数倍时，要单独看。比如${z_0=\pi}$，式子给出 2。第 3 段的起点恰好就是$z_0$，曲线和圆弧在那里碰上，都是 0。

可是那里${E=V_0}$。墙里的$\psi$是一个不为 0 的常数，处处有界，却不能:term[归一化]{id="physics.quantum-mechanics.normalization"}，不算束缚态。所以还是 2 个，式子没有错。

墙再加高一点点，第 3 段里就有了交点。它的能量紧贴墙顶，:term[穿透深度]{id="physics.quantum-mechanics.penetration-depth"}极长，:term[波函数]{id="physics.quantum-mechanics.wave-function"}铺得很远。所以阱变深时，新的:term[能级]{id="physics.quantum-mechanics.energy-level"}是从阱口添进来的。

偶、奇、偶、奇的次序，和[宇称与节点](lesson:physics.quantum-mechanics.parity-and-nodes#thm-parity-alternation)那一节对得上。那里管的是能量低于远处势能的束缚态，这里就是全部。第$n$个有$n-1$个:term[节点]{id="physics.quantum-mechanics.node"}（node），也由那一节给出。

第$n$个的$z$小于$\frac{n\pi}2$，所以它的能量总低于同宽无限深方势阱的同一级。波函数能伸进墙里，在阱里就不必弯得那么急，动能就省下一些。

边界情况：「至少一个」靠的是两道墙一样高。换成一边高、一边低，或者一边无限高，阱太浅时可以一个也没有，见例 2 和第 5 题。

### 把墙升到无穷高

讲:term[无限深方势阱]{id="physics.quantum-mechanics.infinite-square-well"}时，规定了墙上和墙外${\psi=0}$，又允许$\psi'$在墙上跳。当时说，这是高墙的极限。现在可以算了。

::anchor{id="thm-high-wall"}
定理：设:term[有限深方势阱]{id="physics.quantum-mechanics.finite-square-well"}宽$a$、深$V_0$，正中间在${x=0}$，粒子的质量$m$里外相同，能量从阱底量起。$m$、$a$和编号$n$取定，让${V_0\to+\infty}$。$V_0$够大时，有第$n$个:term[束缚态]{id="physics.quantum-mechanics.bound-state"}，把它:term[归一化]{id="physics.quantum-mechanics.normalization"}。那么它的能量趋于$\frac{n^2\pi^2\hbar^2}{2ma^2}$，${\psi\bigl(\pm\frac a2\bigr)}$趋于 0，在墙里找到粒子的概率也趋于 0。

:::proof
**证明**：$n$是奇数时，把${z\tan z=\sqrt{z_0^2-z^2}}$两边平方，用${1+\tan^2z=\frac1{\cos^2z}}$整理。$n$是偶数时同样做。得到

$$
|\cos z|=\frac z{z_0}\ \ (n\text{ 是奇数}),\qquad |\sin z|=\frac z{z_0}\ \ (n\text{ 是偶数}) .
$$

$z$总小于$\frac{n\pi}2$，$z_0$趋于无穷大，所以右边趋于 0。在第$n$段里，左边只在趋近右端$\frac{n\pi}2$时才趋于 0，在左端是 1。所以${z\to\frac{n\pi}2}$，代进${E=\frac{2\hbar^2z^2}{ma^2}}$，得到能量的极限。

阱里$\psi$是$A\cos kx$或$A\sin kx$。$|\psi|^2$在阱里的积分是${\frac a2|A|^2\bigl(1\pm\frac{\sin2z}{2z}\bigr)}$。它不超过 1，括号又趋于 1，所以$|A|$有界。墙边的$|\psi|$是${|A|\frac z{z_0}}$，趋于 0。

墙里的概率，两边合起来是${2\bigl|\psi\bigl(\frac a2\bigr)\bigr|^2\int_0^\infty e^{-2\kappa s}\,\dd s=\frac1\kappa\bigl|\psi\bigl(\frac a2\bigr)\bigr|^2}$。$\kappa$趋于无穷大，它也趋于 0。
:::

读法：墙越高，:term[穿透深度]{id="physics.quantum-mechanics.penetration-depth"}越短，墙边的$\psi$也越小。到了极限，墙里什么也不剩。当初的规定，现在有了来历。

墙上的$\psi'$为什么可以跳？墙边内侧的斜率，大小是$k|A|$乘$|\sin z|$或$|\cos z|$。${z\to\frac{n\pi}2}$，后面这个因子趋于 1。$k$和$|A|$也趋于不是 0 的数，所以斜率不趋于 0。

$V_0$有限时，$\psi'$是连续的，墙里一侧也从这个斜率开始。再往里走几个$\frac1\kappa$，它就几乎降到 0。墙越高，这一段变化挤在越短的距离里。到了极限，它就成了墙上的一个跳跃。

:term[衔接条件]{id="physics.quantum-mechanics.matching-condition"}并没有被推翻。它说$\psi'$连续，是[有前提的](lesson:physics.quantum-mechanics.bound-states#thm-matching)：$|V|$不超过同一个数。$V_0$趋于无穷大时，没有这样的数。

![三栏，都是基态波函数的右半边，从正中间画到墙里，墙里涂成浅灰。三条曲线在正中间一样高。左栏标 z₀ = 3，曲线到墙边还有峰高的四成，在墙里慢慢变小，画到边上还没有降到 0。中栏标 z₀ = 9，曲线到墙边只剩峰高的一成多，进墙以后很快贴近横轴。右栏标墙无限高，曲线斜着降到墙边正好是 0，在那里折成一个尖角，墙里一直是 0](walls.svg)

三栏的阱一样宽，:term[基态]{id="physics.quantum-mechanics.ground-state"}（ground state）在正中间画成一样高。从左往右，墙越来越高，曲线在墙边转得越来越急，最后折成尖角。

边界情况：这个极限来得很慢。$z_0$是 20 时，最低的能量仍比极限低将近一成。所以拿无限深的式子去算真实的薄层，常常偏高不少，例 1 里低的一级就高估了八成。

### 又浅又窄

另一头是$z_0$很小。阱够窄时只看面积，这在[δ 势阱](lesson:physics.quantum-mechanics.delta-potential)那一节估过。那里还说，相对的误差约是$\frac23\kappa w$，$w$是阱宽，没有证。现在补上。

把强度$\alpha$取成阱的面积$V_0a$。那个:term[$\delta$势阱]{id="physics.quantum-mechanics.delta-potential-well"}的$\kappa$，换成这里的字母，记作$\kappa_\delta$。

::anchor{id="thm-shallow-well"}
定理：设:term[有限深方势阱]{id="physics.quantum-mechanics.finite-square-well"}宽$a$、深$V_0$，粒子的质量$m$里外相同，${\kappa_\delta=\frac{mV_0a}{\hbar^2}}$，${s=\kappa_\delta a}$。${s\le\frac{\pi^2}2}$时，恰有一个:term[束缚态]{id="physics.quantum-mechanics.bound-state"}。${s\to0}$时，它的能量从阱口往下量是${V_0-E=\frac{\hbar^2\kappa_\delta^2}{2m}\bigl(1-\frac23s+r\bigr)}$，其中${\frac rs\to0}$。

:::proof
**证明**：由$z_0$的定义，${z_0^2=\frac s2}$。${s\le\frac{\pi^2}2}$就是${z_0\le\frac\pi2}$，所以只有第 1 段里有一个束缚态。

再看${s\to0}$，这时${z_0\to0}$。记${q=\frac{\kappa a}2}$，两个条件是

$$
q=z\tan z,\qquad z^2=z_0^2-q^2=\frac s2-q^2 .
$$

${z<z_0}$，所以$z$也趋于 0。把前一式写成${q\cos z=z\sin z}$，代入[余弦和正弦的级数](lesson:math.calculus.taylor-series#thm-exp-sin-cos-series)：

$$
q\Bigl(1-\frac{z^2}2+\cdots\Bigr)=z^2-\frac{z^4}6+\cdots,\qquad
q=z^2+\frac{z^4}3+\cdots .
$$

主要的一项给出${q\approx z^2\approx\frac s2}$。把它放进次一级的两项里，

$$
q=\frac s2-q^2+\frac{z^4}3+\cdots=\frac s2-\frac{s^2}4+\frac{s^2}{12}+\cdots=\frac s2\Bigl(1-\frac s3+\cdots\Bigr) .
$$

略去的项都比$s^2$小得多。${q=\frac{\kappa a}2}$，${s=\kappa_\delta a}$，所以${\kappa=\kappa_\delta\bigl(1-\frac s3+\cdots\bigr)}$。平方，再乘$\frac{\hbar^2}{2m}$，就是要证的。
:::

读法：第一项只含面积，正是[$\delta$势阱的束缚能](lesson:physics.quantum-mechanics.delta-potential#thm-delta-bound)。第二项说，真的方阱束缚得松一点，相对少了$\frac23\kappa_\delta a$。$\kappa$和$\kappa_\delta$只差更高一级的小量，写成$\frac23\kappa a$也一样。

为什么是松一点：面积摊开以后，阱边上的$\psi$比正中间矮，吸引打了折扣。

边界情况：条件是${\kappa_\delta a\ll1}$，也就是阱宽远小于:term[穿透深度]{id="physics.quantum-mechanics.penetration-depth"}。单说「阱很窄」或「阱很浅」都不够，要看$V_0a^2$。

## 几何图像

:::anim{component="function-plot"}
range: { x: [0, 4.7], y: [0, 4.4] }
functions:
  - expr: "x*tan(x) + 0*sqrt(tan(x))"
    label: |
      $z\tan z$（偶）
  - expr: "-x/tan(x) + 0*sqrt(-tan(x))"
    label: |
      $-z\cot z$（奇）
  - expr: "sqrt(max(0, c^2 - x^2)) + 0*sqrt(1.002*c - x)"
    label: |
      $\sqrt{z_0^2-z^2}$
sliders:
  - name: c
    min: 0.5
    max: 4
    step: 0.7
    default: 2.6
    label: |
      $z_0$
:::

横轴是$z$（图上写作 x），纵轴（图上写作 y）是方程两边的值。前两条是方程的左边，只画了不小于 0 的部分。它们一段接一段，一偶一奇，每一段都从 0 升到无穷大。

第三条是右边的圆弧。两根轴的比例不同，圆弧看上去是扁的。

圆弧和前两条的每一个交点，是一个:term[束缚态]{id="physics.quantum-mechanics.bound-state"}。拖动$z_0$，看交点怎样一个一个多出来。滑块放在最左边，圆弧很小，仍旧碰得到第一段。新的交点总在圆弧的右脚那里出现，那里${E=V_0}$，正是阱口。

![中间是宽 10 纳米、深 0.20 电子伏的方阱，两边的墙里涂成浅灰，写着经典禁区。阱里有两条水平虚线，标着 0.031 的 E₁ 和 0.117 的 E₂，一直画进墙里。E₁ 上的曲线是一个拱，越过墙边以后贴回虚线。E₂ 上的曲线左边在虚线下方、右边在虚线上方，正中间穿过虚线一次，越过墙边以后贴回得慢一些。右边墙里各有一小段横线标着 1/κ，E₂ 旁边的比 E₁ 旁边的长](well.svg)

这是例 1 的薄层，能量和长度都按比例画。两条曲线各以自己的虚线为横轴，高低只表示$\psi$。

看墙边：曲线没有尖角，只是弯的方向换了。再看两小段$\frac1\kappa$：$E_2$离墙顶近，伸得更深。

## 例题

### 例 1　砷化镓薄层里的电子

砷化镓薄层厚$10\,\mathrm{nm}$，两边是铝镓砷，势能高出$0.20\,\mathrm{eV}$。这样的结构叫作量子阱（quantum well）。两种材料里，电子的:term[有效质量]{id="physics.quantum-mechanics.effective-mass"}都取$0.067m_{\mathrm e}$，${\frac{\hbar^2}{2m_{\mathrm e}}=0.0381\,\mathrm{eV\cdot nm^2}}$。

只看垂直于薄层的方向。有几个:term[束缚态]{id="physics.quantum-mechanics.bound-state"}，能量各是多少？电子在墙里的概率多大？从低的一级升到高的一级，要吸收波长多长的光？

**为什么想到这么做**：:term[能级]{id="physics.quantum-mechanics.energy-level"}的方程解不出公式，可是整个阱只剩一个数$z_0$。先算它，数出个数，再在图上找到交点的大概位置，最后代几次把它算准。

**推导**：换过质量以后，${\frac{\hbar^2}{2m}=\frac{0.0381}{0.067}\,\mathrm{eV\cdot nm^2}\approx0.5687\,\mathrm{eV\cdot nm^2}}$，

$$
z_0=\frac a2\sqrt{\frac{2mV_0}{\hbar^2}}=5.0\times\sqrt{\frac{0.20}{0.5687}}\approx2.965,\qquad \frac{2z_0}\pi\approx1.89 .
$$

所以有 2 个束缚态，低的偶，高的奇。

由高墙那条定理的证明，偶的满足${\cos z=\frac z{z_0}}$，奇的满足${\sin z=\frac z{z_0}}$。偶的在第 1 段，奇的在第 2 段。图上的滑块没有 2.965 这一档，它在 2.6 和 3.3 之间。看这两档，交点大约在 1.2 和 2.3。

低的写成${z=\arccos\frac z{2.965}}$，从 1.2 起反复代，依次得 1.154、1.171、1.165、1.167、1.166。高的写成${z=\pi-\arcsin\frac z{2.965}}$，从 2.3 起反复代，很快停在 2.270。

由${\frac E{V_0}=\frac{z^2}{z_0^2}}$，

$$
E_1\approx0.20\times\Bigl(\frac{1.166}{2.965}\Bigr)^2\,\mathrm{eV}\approx31\,\mathrm{meV},\qquad
E_2\approx0.20\times\Bigl(\frac{2.270}{2.965}\Bigr)^2\,\mathrm{eV}\approx117\,\mathrm{meV} .
$$

再看概率。${k=\frac{2z}a}$，${\kappa=\frac2a\sqrt{z_0^2-z^2}}$。前面共同的常数不管，低的一级，$\psi^2$在阱里和墙里的积分是

$$
\frac a2+\frac{\sin2z}{2k}\approx6.55\,\mathrm{nm},\qquad \frac{\cos^2z}\kappa\approx0.284\,\mathrm{nm} .
$$

墙里占${\frac{0.284}{6.55+0.284}\approx0.042}$，约 4%。高的一级，阱里是${\frac a2-\frac{\sin2z}{2k}\approx6.09\,\mathrm{nm}}$，墙里是${\frac{\sin^2z}\kappa\approx1.54\,\mathrm{nm}}$，墙里约占 20%。

两级相差约$86\,\mathrm{meV}$。由:term[频率条件]{id="physics.quantum-mechanics.frequency-condition"}（frequency condition），取${hc=1240\,\mathrm{eV\cdot nm}}$，波长约${\frac{1240}{0.086}\,\mathrm{nm}\approx14\,\mu\mathrm m}$，是红外线。

开头的问题都有了答案。电子伸进墙里两三纳米，高的一级有五分之一的机会在墙里。薄层做厚做薄，吸收的波长就跟着变，不必去找新的材料。

拿无限深的式子算，两级是 56 和 224 meV。低的高估了八成，高的已经超过了墙顶。

真实的样品对得上吗？1985 年，韦斯特（L. C. West）和埃格拉什（S. J. Eglash）做了实验。他们在砷化镓薄层里看到了两级之间的吸收。

其中一个样品厚$8.2\,\mathrm{nm}$，吸收在约$121\,\mathrm{meV}$处。墙高取$0.25\,\mathrm{eV}$，照这里的办法算，差是$120\,\mathrm{meV}$。

对得这么准，有运气的成分，墙高就只知道个大概。

墙里的有效质量其实也更大。这时$\psi$在墙边仍连续，$\psi'$却不连续，连续的是$\psi'$除以各自的有效质量。把墙里的取成$0.088m_{\mathrm e}$重算例 1，两级各降到 29 和 113 meV，低了百分之几。

### 例 2　氘核为什么没有激发态

氘核（deuteron）是一个质子和一个中子抓在一起，把它拆开要$2.22\,\mathrm{MeV}$。它们之间的吸引很强，可是只在很近时才有。

用一个模型：两者相距${r<R=2.1\,\mathrm{fm}}$时势能是 0，更远时是$V_0$。相对运动的质量是约化质量（reduced mass）$\mu$，${\frac{\hbar^2}{2\mu}\approx41.5\,\mathrm{MeV\cdot fm^2}}$。

氘核的状态，几乎和两者连线朝哪个方向无关。这样的状态用一个函数$u(r)$来说，$|u|^2$是相距$r$的概率密度。

在${r>0}$处，$u$满足质量为$\mu$的一维:term[定态薛定谔方程]{id="physics.quantum-mechanics.time-independent-schrodinger-equation"}。另外还有一条，${u(0)=0}$。这几条这里当已知，它们从三维来，见[中心势与径向方程](lesson:physics.quantum-mechanics.central-potentials)。

$V_0$有多大？两者相距超过$R$的概率是多少？为什么从没见过氘核的:term[激发态]{id="physics.quantum-mechanics.excited-state"}（excited state）？

**为什么想到这么做**：${u(0)=0}$像是在 0 处立了一堵无限高的墙。宽$2R$的:term[有限深方势阱]{id="physics.quantum-mechanics.finite-square-well"}里，奇的:term[束缚态]{id="physics.quantum-mechanics.bound-state"}在正中间本来就是 0。取它的右半边，正是这里的$u$。所以只要奇的那一族。

**推导**：拆开要$2.22\,\mathrm{MeV}$，就是${V_0-E=2.22\,\mathrm{MeV}}$。阱宽是$2R$，所以${z=kR}$，

$$
\kappa=\sqrt{\frac{2.22}{41.5}}\,\mathrm{fm^{-1}}\approx0.2313\,\mathrm{fm^{-1}},\qquad -z\cot z=\kappa R\approx0.4857 .
$$

能量最低的奇态，$z$在$\frac\pi2$和$\pi$之间。写成${z=\pi-\arctan\frac z{0.4857}}$，反复代，得${z\approx1.830}$。于是

$$
V_0=\frac{\hbar^2z^2}{2\mu R^2}+2.22\,\mathrm{MeV}\approx(31.5+2.22)\,\mathrm{MeV}\approx34\,\mathrm{MeV} .
$$

再看概率。$u^2$在里面的积分是${\frac R2-\frac{\sin2z}{4k}\approx1.19\,\mathrm{fm}}$，在外面是${\frac{\sin^2z}{2\kappa}\approx2.02\,\mathrm{fm}}$。所以相距超过$R$的概率约是${\frac{2.02}{1.19+2.02}\approx0.63}$。

照这个模型，有六成多的机会，两个核子之间根本没有力。${\frac1\kappa\approx4.3\,\mathrm{fm}}$，是$R$的两倍。氘核抓得很松，大半个它都在:term[经典禁区]{id="physics.quantum-mechanics.classically-forbidden-region"}（classically forbidden region）里。

最后看激发态。它也得是束缚态，不然质子和中子就散开了。先看和方向无关的一类，也就是用$u$来说的。

奇的只在第 2、第 4……段里有。第 2 段要${z_0>\frac\pi2}$，换成深度，是${V_0>\frac{\hbar^2}{2\mu}\bigl(\frac\pi{2R}\bigr)^2\approx23\,\mathrm{MeV}}$。$34\,\mathrm{MeV}$够了，所以有一个。

要有第二个，得够到第 4 段，${z_0>\frac{3\pi}2}$。深度要是上面的 9 倍，约$209\,\mathrm{MeV}$。$34\,\mathrm{MeV}$差得很远，所以这个阱里，这一类状态只有一个。

还剩两类。一类和方向有关。在同一个阱里，深度要超过约$93\,\mathrm{MeV}$，才有这样的束缚态（这里不证）。$34\,\mathrm{MeV}$也不够。

另一类，是两个核子的:term[自旋]{id="physics.quantum-mechanics.spin"}（spin）换一种配法。力和自旋的配法有关，$34\,\mathrm{MeV}$这个深度，只管氘核那一种配法。换了以后，吸引要弱一些。

实验说，这时一个束缚态也没有，虽然只差一点就束缚得住。这一条这里当已知。

三类里，束缚态只有氘核自己这一个。所以照这个模型，再加上自旋那条实验结果，氘核没有激发态。

这也说明，一头是墙时，「再浅也有一个束缚态」就不对了。照这个模型，阱不到$23\,\mathrm{MeV}$深，质子和中子就结不成氘核。

模型略去了什么？方阱和$2.1\,\mathrm{fm}$都是选定的，半径换成 1.9，深度就要约$40\,\mathrm{MeV}$。真的氘核里还掺着百分之几和方向有关的状态，这里没有算。

## 常见误区

- 「能量不够翻墙，电子就只在薄层里，薄层有多宽，:term[波函数]{id="physics.quantum-mechanics.wave-function"}就有多宽。」例 1 里高的一级，有两成机会在墙里。能量越靠近墙顶，这一份越大。只有墙无限高时，两个宽度才相等。
- 「墙里找得到电子，说明它正在往外漏，等得够久总会跑掉。」这是:term[束缚态]{id="physics.quantum-mechanics.bound-state"}，概率密度不随时间变，在墙里的那一份既不增加也不减少。这里墙一直延伸到无穷远，能量又低于墙顶，它跑不掉。墙外面若还有势能低的地方，情形就不同了，见[势垒与隧穿](lesson:physics.quantum-mechanics.tunneling)。
