---
id: physics.quantum-field-theory.vacuum-polarization
title: |
  圈图、重整化和跑动的电荷
goal: |
  会由正负粒子对的产生率算出真空极化，用一次测量把无穷大换掉，并说明电荷为什么随距离变。
prerequisites: [physics.quantum-field-theory.qed-processes, physics.quantum-field-theory.lamb-shift, math.complex-analysis.cauchy-principal-value, physics.electromagnetism.dispersion]
minutes: 107
summary: |
  真空像介质，遮住一部分电荷。离得越近，看到的电荷越大。
status: reviewed
---

## 这一节要回答的问题

电子带多少电荷，手册上写得极准。折成没有单位的数，就是精细结构常数（fine-structure constant），${\alpha=\frac1{137.036}}$，后面还有好几位。它正比于电荷的平方。

可是正负电子在$91\,\mathrm{GeV}$上对撞时，用这个数去算，就和实验合不上。要用约$\frac1{129}$才行，像是电荷变大了一点。

常数怎么会变？想算它变多少，纸上先冒出来的又是无穷大。这一回，凭什么减？

## 讲解

### 光子线上鼓出一个圈

用:term[自然单位]{id="physics.quantum-field-theory.natural-units"}（natural units），${\varepsilon_0=1}$。两个电荷换一个光子，是最简单的:term[费曼图]{id="physics.quantum-field-theory.feynman-diagram"}（Feynman diagram），图上每条线的动量都定死了。

再往下算一阶，光子线可以在半路变成一对正负电子，再合回来。图上头一次有了圈。

![三张图。左边一条波浪线从左进来，标着 q，鼓成一个圆圈，圆圈上半边箭头朝右，标着 k，下半边箭头朝左，标着 k 减 q，再合成一条波浪线出去。中间一条带箭头的直线，上面跨着一段波浪线，两头都落在这条直线上。右边一条竖的波浪线落到一个点，点的两边各连一条带箭头的直线，下面又有一段波浪线横跨在两条直线之间](loops.svg)

先看左边一张。光子带来四维动量$q$，圈的上半边带走$k$，下半边就是${k-q}$。$k$是多少？守恒管不到它，[规则](lesson:physics.quantum-field-theory.qed-processes#thm-qed-rules)说全都要加：

$$
-\int\frac{\dd^4k}{(2\pi)^4}\,\tr\Bigl[ie_0\gamma^\mu\,\frac{i(\gamma\cdot k+m)}{k^2-m^2+i\varepsilon}\,ie_0\gamma^\nu\,\frac{i(\gamma\cdot(k-q)+m)}{(k-q)^2-m^2+i\varepsilon}\Bigr] .
$$

最前面的负号，是[闭合的费米子圈](lesson:physics.quantum-field-theory.qed-processes#thm-fermion-signs)都要乘的$-1$。

$e_0$是式子里原来写的电荷，叫作裸电荷（bare charge）。先把话说在前头：谁也没有量到过它。量到的电荷是$e$，两者差在哪里，正是下面要弄清的。

这个积分是无穷大。$k$很大时，每条电子线只按$\frac1k$变小，两条乘起来是$\frac1{k^2}$。$\dd^4k$里却有一个$k^3$，挡不住。电流守恒能抵消最凶的一层，剩下的仍照对数发散。

硬算可以，不过有一条近路。光子的能量够大时，圈上的一对会真的飞出来。真的飞出来有多容易，[已经算过了](lesson:physics.quantum-field-theory.qed-processes#thm-muon-pair)。就从那里倒推这个圈。

### 真空也像一块玻璃

电场加在玻璃上，正负电荷被拉开一点，玻璃里就有了[极化强度](lesson:physics.electromagnetism.polarization#def-polarization)（polarization density）。:term[真空]{id="physics.quantum-field-theory.vacuum"}（vacuum）里没有现成的电荷，可是有这个圈。外电场也能把一对拉开一点，再让它合上。

::anchor{id="def-vacuum-polarization"}
带电的场处在真空里，外加的电磁场使它有了平均的极化，叫作:term[真空极化]{id="physics.quantum-field-theory.vacuum-polarization"}（vacuum polarization）。场弱时，极化里按$e^{-iq\cdot x}$变的一份，正比于总电场里同样变法的一份：${\vb P=\chi(q^2)\,\boldsymbol{\mathcal E}}$。

读法：$\chi$说真空有多容易被拉开。它好比玻璃的极化率，${1+\chi}$好比介电常量。

为什么用总的电场：一对电荷感受到的，是外加的场连同别的对添上的场。玻璃的极化率也是这样定义的。

为什么$\chi$只看$q^2$：真空在哪个惯性系里看都一样。四维动量的四个分量换个参考系就变，不变的只有$q^2$。

边界情况：场强接近:term[临界电场]{id="physics.quantum-field-theory.schwinger-field"}（Schwinger critical field），每米约$10^{18}$伏时，就不再成正比。氢原子里，电子平时待的地方，场还不到它的百万分之一。

同一个$\chi$有两段，两段各管一件事：

- ${q^2=s>0}$。取处处一样、来回振的电场，角频率$\omega$，${s=\omega^2}$。频率够高，它就造出真的一对。
- ${q^2=-Q^2<0}$。两个静止的电荷，只交换动量，不交换能量，${Q=|\vb q|}$。力管在这一段。

要的是后一段，会算的是前一段。所以分两步走：先算前一段吃掉多少，再问它怎样定下后一段。

### 真空吃掉多少

::anchor{id="thm-vacuum-absorption"}
**定理（:term[真空]{id="physics.quantum-field-theory.vacuum"}的吸收）**　真空里有一种自旋$\frac12$的粒子，质量$m$，电荷$\pm e_0$，加上处处一样的弱电场$\mathcal E\cos\omega t$，只算最低一次，时间因子取$e^{-i\omega t}$。记${s=\omega^2}$，${\alpha_0=\frac{e_0^2}{4\pi}}$，${R(s)=\sqrt{1-\frac{4m^2}s}\,\bigl(1+\frac{2m^2}s\bigr)}$。${s>4m^2}$时，单位体积每秒造出$\frac{\alpha_0}6\mathcal E^2R(s)$对，${\Im\chi(s)=\frac{\alpha_0}3R(s)}$。${s<4m^2}$时，两样都是 0。

:::proof
**证明**：第一步，数造出多少对。矢势是$-\frac{\mathcal E}\omega\sin\omega t$，按$e^{-i\omega t}$变的一份，大小是$\frac{\mathcal E}{2\omega}$。设电场沿单位矢量$\vb n$。照[衰变率](lesson:physics.quantum-field-theory.decay-rates#thm-decay-rate)的数法，单位体积每秒的机会是

$$
\frac{e_0^2\mathcal E^2}{4\omega^2}\sum_{\text{自旋}}\int\bigl|\bar u(\vb k)\,\vb n\cdot\boldsymbol\gamma\,v(-\vb k)\bigr|^2\dd\Phi_2 .
$$

进来的是外加的场，不是粒子，所以没有$\frac1{2M}$那个因子。剩下的两样，算 μ 子对时都有了，照抄过来。

自旋的和是${4\bigl[k_{1\mu}k_{2\nu}+k_{2\mu}k_{1\nu}-g_{\mu\nu}(k_1\cdot k_2+m^2)\bigr]}$。这里${k_1\cdot k_2+m^2=\frac s2}$，沿$\vb n$取，是${4\bigl[\frac s2-2(\vb n\cdot\vb k)^2\bigr]}$。

对方向平均，$(\vb n\cdot\vb k)^2$换成${\frac13|\vb k|^2=\frac{s-4m^2}{12}}$，得$\frac{4s}3\bigl(1+\frac{2m^2}s\bigr)$。两体的末态总共有${\frac{|\vb k|}{4\pi\sqrt s}=\frac1{8\pi}\sqrt{1-\frac{4m^2}s}}$。乘起来，

$$
\frac{e_0^2\mathcal E^2}{4s}\cdot\frac{4s}3\cdot\frac1{8\pi}\,R(s)=\frac{\alpha_0}6\,\mathcal E^2R(s) .
$$

第二步，算能量。每对带走$\omega$，电场每秒在单位体积里丢掉${\frac{\alpha_0}6\omega\mathcal E^2R}$。

另一边，${P=\Re(\chi\mathcal Ee^{-i\omega t})}$，电场对它做功的功率，平均是${\overline{\mathcal E\cos\omega t\,\dot P}=\frac12\omega\mathcal E^2\Im\chi}$。两边相等，就得到结论。能量不够一对时，造不出来，两边都是 0。
:::

读法：$R(s)$正是[μ 子对截面](lesson:physics.quantum-field-theory.qed-processes#thm-muon-pair)里带质量的那个因子。造得出多少，真空就吃掉多少。

拿电子代几个数，门槛是$1.022\,\mathrm{MeV}$。频率到$1.1\,\mathrm{MeV}$，$R$已有$0.53$。到$1.5\,\mathrm{MeV}$是$0.90$，到$3\,\mathrm{MeV}$几乎就是 1。

再往上，$\Im\chi$停在$\frac{\alpha_0}3$，约$0.0024$。电场振一个来回，只丢掉约百分之一点五的能量。对这样处处一样、只随时间振的场，真空是一层极淡的灰。

虚部是正的，表示吸收。[介质的色散](lesson:physics.electromagnetism.dispersion#thm-oscillator-model)里时间因子写$e^{i\omega t}$，正负号正好相反，吸收时虚部是负的。

圈前面那个$-1$也在这里露了脸。漏掉它，直接算圈会得出负的虚部，真空就不吃能量，反倒往外给了。

### 吃掉一种频率，别的频率也得动

知道每种频率吃掉多少，凭什么就知道别的？先看一片薄薄的有色眼镜。

一道极短的闪光照过来。它是各种频率的波叠成的，每一种都早已在那里来回振。闪光没到的时候没有光，是因为它们正好全抵消。

现在设想一片镜片，只吃掉其中一种频率，别的一概不动。从一笔抵消得干干净净的账里抽走一份，账就不平了，剩下的是那一份的相反数。闪光还没到，镜片后面先亮了。

![三行，横轴都是时间，一条竖的虚线标着闪光到来。第一行只有虚线处一个尖峰。第二行尖峰两边都有起伏，中间高、两头低，左右对称，左边的一段用蓝色粗线画出。第三行尖峰左边是平的，右边的起伏是第二行的两倍](causal.svg)

中间一行不可能发生。怎样补救？再添一份波，把闪光以前多出来的正好抵掉。中间一行前后对称，所以这份波在闪光以后就把起伏正好加倍，成了最下面一行。

添的这一份，前后正好反号，由正弦拼成。它会不会又多吃掉一点能量？闪光到的那一刻，每种频率都正在峰上，都是余弦。添上一小份正弦，

$$
\cos\omega t+\epsilon\sin\omega t\approx\cos(\omega t-\epsilon) .
$$

峰的高矮几乎没有变，只差$\epsilon^2$那么大，变的是峰到来的时刻。光带多少能量，只看高矮。所以镜片很薄时，正弦的一份不吃能量，只把相位错开一点，这就是折射。

吃掉多少一定，错开多少也跟着定了，没有挑选的余地。

写成式子。$t$时刻的极化，只由$t$以前的电场决定，所以

$$
\chi(\omega)=\int_0^\infty\kappa(t)\,e^{i\omega t}\,\dd t ,
$$

$\kappa(t)$是电场闪一下以后，过了$t$还剩多少极化。$\omega$取成虚部为正的复数时，$e^{i\omega t}$多出一个衰减的因子，积分收敛得更好。所以$\chi$在上半平面全纯（holomorphic）。「没到就不许先亮」，说的就是全纯。

换成${s=\omega^2}$。上半平面铺满整个平面，只缺正的实轴。:term[真空]{id="physics.quantum-field-theory.vacuum"}在${0<s<4m^2}$这一段不吸收，$\chi$是实数，两边接得起来。真正的割线（branch cut）从$4m^2$才开始。

$\chi$作为$q^2$的函数，正是这样处处全纯，只差这一条割线。割线上下两沿的值互为共轭。这在场论里可以证明，这里当已知。

这一步跨得不小。闪光说的是随时间变的场，库仑力要的却是不随时间变、只随位置变的场。能跨过去，靠的是$\chi$只认$q^2$一个数。${q^2>0}$和${q^2=-Q^2}$是同一个函数在正、负实轴上的两段，右边割线上的虚部定了，左边的值也就定了，至多差一个常数。

::anchor{id="thm-subtracted-dispersion"}
**定理（由虚部定出整个函数）**　${s_0>0}$，$f$在复平面去掉实轴上${[s_0,\infty)}$以后全纯，${f(\bar z)=\overline{f(z)}}$，在割线上沿连续地延到边上，边上的虚部记作$\Im f(s)$，并且${|z|\to\infty}$时$\frac{f(z)}z$一致地趋于 0。那么对割线外的$z$，${f(z)-f(0)=\frac z\pi\int_{s_0}^\infty\frac{\Im f(s)}{s\,(s-z)}\,\dd s}$。

:::proof
**证明**：取$\frac{f(w)}{w(w-z)}$，沿这样的围道（contour）积分：很大的圆，走到割线处不穿过去，贴着下沿走回$s_0$，再贴着上沿走出去。

围道里只有${w=0}$和${w=z}$两个极点（pole）。由留数定理（residue theorem），积分除以$2\pi i$，等于${\frac{f(z)}z-\frac{f(0)}z}$。

大圆上，被积函数比$\frac1{|w|}$小得多，周长只有$2\pi|w|$，所以趋于 0。上下两沿方向相反，函数值互为共轭，相减剩${2i\,\Im f}$，除以$2\pi i$就是$\frac1\pi\Im f$。乘上$z$，得到结论。
:::

读法：知道每种频率吃掉多少，加起来就知道别处。减去$f(0)$，换来分母里多一个$s$，大圆上就不必为零，只要涨得慢。

拿镜片试一试。设它只在$s_1$处吃掉窄窄的一条，虚部的面积是$\pi A$。右边只剩一项：

$$
f(z)-f(0)=\frac{Az}{s_1(s_1-z)}=\frac A{s_1-z}-\frac A{s_1} .
$$

把$z$看成频率的平方$\omega^2$，$s_1$也一样。频率极高时，电子跟不上，介质没有响应，所以${f(0)=\frac A{s_1}}$，两边的常数正好对消。$s_1$写成$\omega_0^2$，剩下的$\frac A{\omega_0^2-\omega^2}$，正是阻尼很小的振子模型。

那里要先设想电子拴在弹簧上，再解运动方程。这里只问了吃掉哪一条，别处的响应就全出来了：低频时同号，越靠近$\omega_0$越大，过了$\omega_0$反号。

真空没有弹簧可以设想，可是它吃掉多少已经算好了。

边界情况：$z$落在割线上时，分母会经过 0。照[小半圆引理](lesson:math.complex-analysis.cauchy-principal-value#thm-small-arc)绕过去，$f$的实部就是右边取柯西主值（Cauchy principal value）。

### 减掉的是什么

先不减，试一试。把柯西积分公式直接用在$\chi$上，不管大圆，会得到${\chi(0)=\frac{\alpha_0}{3\pi}\int\frac{R(s)}s\,\dd s}$。能量高时${R\to1}$，积到$\Lambda^2$，它照$\ln\Lambda^2$涨，没有尽头。圈上的无穷大，就是它。

$\chi(0)$是什么？两个静止的电荷，在介质里互相作用要除以介电常量，在:term[真空]{id="physics.quantum-field-theory.vacuum"}里就除以${1+\chi}$。动量里，作用的强弱是

$$
\frac{e_0^2}{Q^2\,[1+\chi(-Q^2)]} .
$$

离得很远，就是$Q$很小。那时${\chi\to\chi(0)}$，剩下一个平常的库仑力（Coulomb force），电荷的平方是$\frac{e_0^2}{1+\chi(0)}$。每一只库仑扭秤，每一滴密立根的油，量到的都是它。

这个想法来得很早。1933 年，狄拉克（Paul Dirac）就在索尔维会议上说，真空里的电荷重新排布，会使电子的电荷看上去比真的小。

::anchor{id="def-charge-renormalization"}
式子里原来写的裸电荷是$e_0$。:term[真空极化]{id="physics.quantum-field-theory.vacuum-polarization"}把它遮住一部分，远处量到的是${e=\frac{e_0}{\sqrt{1+\chi(0)}}}$。把两样并成量到的$e$，以后的式子一律改用$e$写，叫作:term[电荷重整化]{id="physics.quantum-field-theory.charge-renormalization"}（charge renormalization）。

读法：这是第二次用[质量重整化](lesson:physics.quantum-field-theory.lamb-shift#def-mass-renormalization)那一招。不是把遮住的一份抹掉，是承认它早就在读数里。

为什么要这样做：$e_0$和$\chi(0)$从来不单独露面。没有人能把真空搬走，再量一次电荷。

边界情况：只计电子，$\Lambda$停在$1000\,\mathrm{GeV}$。$\chi(0)$才约$0.02$，什么也不发散。这时还要不要减，留给第 2 题。

被遮住的那些电荷到哪里去了？想一想很大一块玻璃，正中间放一个正电荷。它跟前聚起一层负的，把它遮住一部分。玻璃没有多出电荷，少掉的正电荷被推到了玻璃的外表面上。

真空没有外表面，那一份就推到了无穷远，怎样走也追不上它。

还是那张三行的表：

| 先问三句 | 这一次的回答 |
| --- | --- |
| 减掉的是什么 | 离得很远时也有的那一份遮挡，$\chi(0)$ |
| 谁量过它 | 没有人单独量过。每次量电荷，它都在里面 |
| 剩下的和什么比 | 离得近和离得远，两次量到的电荷之差 |

现在减。对$\chi$用上面的定理，取${z=-Q^2}$。

::anchor{id="thm-effective-charge"}
**定理（随距离变的电荷）**　真空里只有一种带电的粒子，自旋$\frac12$，质量$m$，远处量到的电荷是$\pm e$。两个静止的点电荷交换大小为$Q$的动量，只计光子线上的圈，可以一个接一个，圈里不再添光子。那么它们的作用就像$\alpha$换成了${\alpha(Q)=\frac\alpha{1-\Delta\alpha(Q)}}$，${\Delta\alpha(Q)=\frac{\alpha}{3\pi}\,Q^2\int_{4m^2}^\infty\frac{R(s)\,\dd s}{s\,(s+Q^2)}}$。有几种粒子，各自的$\Delta\alpha$相加，每种乘上电荷平方（以$e^2$为单位）和:term[颜色]{id="physics.quantum-field-theory.color-charge"}（color）的种数，:term[夸克]{id="physics.quantum-field-theory.quark"}（quark）这样算时要当作自由粒子。

:::proof
**证明**：真空的吸收代进减过一次的式子，

$$
\chi(-Q^2)=\chi(0)-\frac{\alpha_0}{3\pi}\,Q^2\int_{4m^2}^\infty\frac{R(s)\,\dd s}{s\,(s+Q^2)} .
$$

两边加 1，提出${1+\chi(0)}$，写成${1+\chi(-Q^2)=[1+\chi(0)]\,(1-\Delta)}$。$\Delta$前面的系数是${\frac1{3\pi}\cdot\frac{\alpha_0}{1+\chi(0)}}$。照量到的电荷的定义，它正好是$\frac\alpha{3\pi}$。所以$\Delta$就是定理里的$\Delta\alpha$。

作用的强弱于是成了

$$
\frac{e_0^2}{Q^2\,[1+\chi(-Q^2)]}=\frac{e_0^2}{1+\chi(0)}\cdot\frac1{Q^2(1-\Delta\alpha)}=\frac{e^2}{Q^2(1-\Delta\alpha)} .
$$

几种粒子的虚部相加，所以$\Delta\alpha$也相加。
:::

读法：$e_0$没有了，$\chi(0)$没有了，积分也收敛了。$\Delta\alpha$是正的，交换的动量越大，也就是钻得越近，看到的电荷越大。别忘了$\alpha$是电荷的平方，它大$1\%$，电荷只大约$0.5\%$。

整节只要反复问一句：这个式子里，哪些是量得到的？只剩量得到的，无穷大就没有了藏身的地方。

### 靠近一点：库仑定律多出一个尖

先看$Q$远小于$m$。分母里的$Q^2$可以丢掉，剩下$\int\frac{R}{s^2}\dd s$。令${x=\frac{4m^2}s}$，

$$
\int_{4m^2}^\infty\frac{R(s)}{s^2}\,\dd s=\frac1{4m^2}\int_0^1\sqrt{1-x}\,\Bigl(1+\frac x2\Bigr)\dd x=\frac1{4m^2}\Bigl(\frac23+\frac2{15}\Bigr)=\frac1{5m^2} .
$$

所以${\Delta\alpha\approx\frac{\alpha Q^2}{15\pi m^2}}$。1935 年，尤林（Edwin Uehling）照当时的正电子理论算出了它。

出力的是哪些能量？这个积分的一半，来自总能量$1.022$到$1.6\,\mathrm{MeV}$之间。无穷大本来全在高能的一头，减过一次以后，高能的那些几乎说不上话了。氢原子不必知道极高的能量上有什么，也算得准。

::anchor{id="thm-uehling"}
**定理（尤林的一份）**　电子在不动的点电荷$Ze$的库仑场里，${Z\alpha\ll1}$，速率远小于光速，只计电子的圈，只算到最低一次。势能多出${\delta V=-\frac{4Z\alpha^2}{15m^2}\,\delta^3(\vb r)}$，s 态的能级移动${\Delta E_n=-\frac{4\alpha(Z\alpha)^4m}{15\pi n^3}}$，别的态几乎不动。补回单位，最后的$m$换成$mc^2$。

:::proof
**证明**：动量里，势能是${-\frac{4\pi Z\alpha}{Q^2}\Bigl(1+\frac{\alpha Q^2}{15\pi m^2}\Bigr)}$。第二项里$Q^2$约掉，是常数$-\frac{4Z\alpha^2}{15m^2}$。常数变回位置空间，是它乘$\delta^3(\vb r)$。

一阶的能量是${-\frac{4Z\alpha^2}{15m^2}|\psi(0)|^2}$。s 态的[${|\psi(0)|^2=\frac{(Z\alpha m)^3}{\pi n^3}}$](lesson:physics.quantum-mechanics.fine-structure#thm-darwin-term)，${l\ge1}$的是 0。
:::

读法：离得远，遮挡早已算进$e$里，什么也看不出来。去得了原子核跟前的 s 态，才碰得见那个更强的电荷，被拉得更紧，能级往下掉。

$\delta$函数是远看的样子。真的多出来的吸引，铺在约$\frac1m$这么宽的地方，也就是[约化康普顿波长](lesson:physics.quantum-field-theory.klein-paradox#def-reduced-compton-wavelength)（reduced Compton wavelength），386 飞米。氢原子比它大一百多倍，看着就是一个尖。

这一份在[兰姆移位的账](lesson:physics.quantum-field-theory.lamb-shift)里有一行，负的。今天那个移动量得准到几千赫，少了这一行，理论早就对不上了。

### 再近：电荷跑起来

再看$Q$远大于$m$，先猜样子。$s$远小于$Q^2$时，被积的函数约是$\frac1s$，能量每升 10 倍，添的差不多一样多。过了$Q^2$，它很快就没有了。

所以从$4m^2$数到$Q^2$，约是$\ln\frac{Q^2}{4m^2}$，下面再定一个常数就行。

还是令${x=\frac{4m^2}s}$，再记${\delta=\frac{4m^2}{Q^2}}$，积分变成

$$
Q^2\int_{4m^2}^\infty\frac{R\,\dd s}{s(s+Q^2)}=\int_0^1\frac{\sqrt{1-x}\,(1+\frac x2)}{x+\delta}\,\dd x\approx\ln\frac1\delta+\int_0^1\frac{\sqrt{1-x}\,(1+\frac x2)-1}x\,\dd x .
$$

后一个积分，被积的函数在${x=0}$处不坏，分母里的$\delta$可以丢。拆成两块，令${u=\sqrt{1-x}}$：

$$
\int_0^1\frac{\sqrt{1-x}-1}x\,\dd x=-\int_0^1\frac{2u}{1+u}\,\dd u=2\ln2-2,\qquad \frac12\int_0^1\sqrt{1-x}\,\dd x=\frac13 .
$$

加起来是${2\ln2-\frac53}$。前面的${\ln\frac1\delta=\ln\frac{Q^2}{m^2}-2\ln2}$，$\ln2$抵消，剩${\ln\frac{Q^2}{m^2}-\frac53}$。

::anchor{id="thm-log-running"}
**定理（高能时的$\alpha$）**　条件同[随距离变的电荷](lesson:physics.quantum-field-theory.vacuum-polarization#thm-effective-charge)，第$f$种粒子的质量是$m_f$，电荷是$q_fe$，有$N_f$种:term[颜色]{id="physics.quantum-field-theory.color-charge"}，不带颜色的取 1。$Q$比各$m_f$都大得多时，${\frac1{\alpha(Q)}\approx\frac1\alpha-\frac1{3\pi}\sum_fN_fq_f^2\Bigl(\ln\frac{Q^2}{m_f^2}-\frac53\Bigr)}$，质量远大于$Q$的粒子几乎不出力，不必列进来。

读法：交换的动量每升 10 倍，一种电荷为$e$、没有颜色的粒子使$\frac1\alpha$减少约$0.49$。涨得极慢，可是一直在涨。

不妨照介质的样子去想。电子把周围的虚粒子对拉歪，异号的一头朝里，把它遮住一部分。站在外面，看到的是遮过的。钻进去，外面那几层不再挡着，看到的就更多。

为什么重的粒子不出力？${Q\ll m_f}$时，它的一份按$\frac{Q^2}{m_f^2}$变小，就是上面氢原子里的情形。所以$Q$每越过一种粒子的质量，和里才多添一项，像开了一道门。

对撞机上，正负电子并成一个光子，${q^2=+s}$，落在割线上。${s\gg m_f^2}$时，实部仍是这个式子，$Q^2$换成$s$就行。另外还有一个小小的虚部，就是真的造出粒子对的那一份。

钻得越近电荷越大，说的是${q^2<0}$的一边。${q^2>0}$、还不到门槛时，圈的一份正负号相反，$\frac1\alpha$反而比$137.036$高一点。

再看两个都很高的能量。式子相减，$m_f$和远处量到的$\alpha$全消掉了：

$$
\frac1{\alpha(Q_2)}=\frac1{\alpha(Q_1)}-\frac{\sum N_fq_f^2}{3\pi}\ln\frac{Q_2^2}{Q_1^2} .
$$

对$Q_2$求导，再把它写作$\mu$，就是${\mu\dv\alpha\mu=\frac{2\alpha^2}{3\pi}\sum N_fq_f^2}$。右边只有$\alpha$自己。不管从哪里起步，都走在同一条线上。

::anchor{id="def-running-coupling"}
一种作用有多强，用一个没有单位的数来说。这个数随测量它的能量$\mu$而变，变得多快只由它自己（和别的这样的数）决定，就叫作:term[跑动的耦合]{id="physics.quantum-field-theory.running-coupling"}（running coupling）。

读法：耦合不是一个数，是一条线。报一个值，要同时报出在哪里量的。

为什么这样看：裸电荷量不到，「离得很远」也只是量法里的一种。线上每一点都够格当起点，用哪一点减都行。

边界情况：$\mu$落到最轻的带电粒子的质量以下，式子就不能用，$\alpha$停住不动。平常能把它当常数，靠的是这一点。跑动说的是随能量变，不是随时间变。

凝聚态里，把看东西的尺度一步步放大，写出参数怎样变，叫:term[重整化群]{id="physics.condensed-matter.renormalization-group"}（renormalization group）。那和这里是同一种做法。[自发对称破缺](lesson:physics.quantum-field-theory.spontaneous-symmetry-breaking)第 8 题里希格斯场的$\lambda$随能量变，也是在跑。

真的有人在高处量过。日本的 TOPAZ 组比了两种造 μ 子对的过程，1997 年公布，总能量$57.77\,\mathrm{GeV}$处${\frac1\alpha=128.5\pm1.8\pm0.7}$。它不是 137。

### 另外两种圈

还有两笔旧账。[维克定理和费曼图](lesson:physics.quantum-field-theory.feynman-diagrams)那一节，把不稳定的$\phi$的线写成${\frac i{s-M^2+iM\Gamma}}$，说宽度$\Gamma$藏在线上鼓出的圈里。和光子一样，圈的虚部只数真的造得出来的一对。对停着的$\phi$，「造出一对」就是衰变。

停着的$\phi$，振幅按$e^{-iMt-\Gamma t/2}$变，好像能量是${M-\frac{i\Gamma}2}$。平方一下，丢掉$\Gamma^2$，${s\approx M^2-iM\Gamma}$。这正是分母的根，所以圈的虚部给出的就是$M\Gamma$。

另一笔是[规则](lesson:physics.quantum-field-theory.qed-processes#thm-qed-rules)里撇开不画的图，外线上挂着圈，像上面中间那张。它改质量，兰姆移位那里减过了。它还改归一化：「一个电子」的状态里，有一小份是电子加一个光子。只剩电子自己的机会就不到 1，外线要乘上这个修正。

右边那张图，光子跨过一个点，又改了点上的数。这一份和归一化的一份，对电荷的改动正好互相抵消。这是沃德（John Ward）1950 年的定理，这里不证。所以电荷的改动只来自光子线上的圈。

跨过点的圈还留下一点磁矩，见[反常磁矩](lesson:physics.quantum-field-theory.anomalous-moment)。

## 几何图像

![横轴是交换的动量，从 1 兆电子伏到 1000 吉电子伏，每格 10 倍。纵轴是 α 的倒数，标着 135 和 130。细的虚线只算电子，从约 137 缓缓直降到约 134。蓝色的实线算上全部轻子和夸克，左边和虚线重合，约从 0.1 吉电子伏起越降越陡，到右端约 125.5。右侧一个圆点带着误差线，在 58 吉电子伏、128.5 处，蓝线从误差线里穿过](running.svg)

$\frac1\alpha$随能量往下走。虚线是只有电子的:term[真空]{id="physics.quantum-field-theory.vacuum"}，过了起头的一小段就是一条直线。实线里，每过一道质量的门槛，就多钻进一种粒子的云里，线也更陡。

强子的一份是照量到的峰和台阶粗算的，再调到例 1 的总数。圆点是 TOPAZ 的测量，它比的是${q^2>0}$的一边。那一边离开门槛和窄峰以后，和${q^2<0}$的一边几乎一样。

## 例题

### 例 1　$91\,\mathrm{GeV}$处的$\alpha$

$Z$粒子的质量是$91.19\,\mathrm{GeV}$。求${s=(91.19\,\mathrm{GeV})^2}$处的$\frac1\alpha$。电子、μ 子、τ 子的质量是$0.511$、$105.7$、$1777\,\mathrm{MeV}$。

**为什么想到这么做**：轻子的一份，公式现成。:term[夸克]{id="physics.quantum-field-theory.quark"}不行，它们关在强子里，公式里的质量没处去量。

好在减过一次的式子不问质量，只问$R(s)$。它是造出这种粒子的截面和$\frac{4\pi\alpha^2}{3s}$之比，对强子，正好就是[数颜色](lesson:physics.quantum-field-theory.qed-processes#thm-r-ratio)时量的那个$R$。算不准的东西，换成量到的。

**推导**：轻子。这里${q^2=+s}$在割线上，取主值。照上面同样换元，$\delta$变成负的，实部仍是${\ln\frac s{m^2}-\frac53}$，差的只有$\frac{m^2}s$这么小。三种轻子加起来，

$$
22.52+11.85+6.21=40.58,\qquad 40.58\times\frac\alpha{3\pi}=40.58\times7.743\times10^{-4}=0.03142 .
$$

电子最轻，占了一多半。

强子。总能量$1.8\,\mathrm{GeV}$以下，2019 年的汇总把量到的数据积起来，约$0.0055$。再高，先拿$R$的三级台阶粗算。${\int\frac{s\,\dd s'}{s'(s-s')}}$的主值是一个对数：

| 总能量（GeV） | $R$ | 对数 | 相乘 |
| --- | --- | --- | --- |
| 1.8 到 3.7 | $2$ | 1.44 | 2.9 |
| 3.7 到 10.6 | $\frac{10}3$ | 2.12 | 7.1 |
| 10.6 以上 | $\frac{11}3$ | 4.29 | 15.7 |

合计$25.7$，乘$7.743\times10^{-4}$是$0.0199$。加上低处的，约$0.025$。

这个数偏小。台阶没有计:term[胶子]{id="physics.quantum-field-theory.gluon"}（gluon）添的近一成，也没有计几个窄峰，补上哪一样都会变大。所以不用台阶，老老实实把量到的$R$一段段积进去。

各家的汇总在$0.0275$到$0.0277$之间，这里取$0.0276$。于是

$$
\frac1{\alpha(s)}=137.036\times(1-0.03142-0.0276)\approx128.9 .
$$

**白话**：电荷的平方大了约百分之六，一半靠轻子，一半靠夸克。[弱作用和标准模型](lesson:physics.quantum-field-theory.electroweak-theory)那一节用的$\frac1{128.9}$，来历就在这里。

一个$91\,\mathrm{GeV}$处的数，要靠几吉电子伏、甚至不到一吉电子伏处的碰撞来定。吃掉多少，每种频率都有一份。这也是这个数至今最不准的地方。

### 例 2　μ 子氢里，谁高谁低

把氢的电子换成 μ 子，就是 μ 子氢（muonic hydrogen）。计入质子的反冲，μ 子折合成电子质量的 186 倍，2s 和 2p 的轨道也缩到$\frac1{186}$。普通的氢，2s 比$2p_{1/2}$高。μ 子氢里呢？

**为什么想到这么做**：两份效应，一份往上，一份往下。它们随粒子的质量变得不一样快，质量大了，胜负就可能倒过来。

**推导**：把 2s 往上推的一份，正比于粒子自己的质量。氢里是$4.4\times10^{-6}\,\mathrm{eV}$，乘 186，不到$0.001\,\mathrm{eV}$。

往下拉的一份，$|\psi(0)|^2$正比于质量的三次方，可是圈上跑的还是电子，$\frac1{m^2}$不变。照尤林的式子，它乘上$186^3$，约${-0.72\,\mathrm{eV}}$，是前一份的近千倍。

不过这个数不能信。玻尔半径（Bohr radius）缩到 285 飞米，比那层云的 386 飞米还小。μ 子整个泡在云里，$\delta$函数的样子用不得，2p 也跟着降了一点。

那就不要把$\Delta\alpha$只留头一项。一阶的能量，在动量里写是

$$
\Delta E=-4\pi\alpha\int\frac{\dd^3Q}{(2\pi)^3}\,\frac{\Delta\alpha(Q)}{Q^2}\,\rho(\vb Q),\qquad \rho(\vb Q)=\int|\psi(\vb r)|^2e^{-i\vb Q\cdot\vb r}\,\dd^3r .
$$

$\rho$说轨道摊得多开。轨道比云大得多时，$Q$还没有长到$m$，$\rho$就没有了，回到尤林的式子。这里两样差不多大，要老实积分。用计算机算，2s 比 2p 低$0.205\,\mathrm{eV}$。

**白话**：普通的氢里，:term[真空极化]{id="physics.quantum-field-theory.vacuum-polarization"}是个小配角。到了 μ 子氢，它一家就占了几乎全部，把 2s 按到了 2p 底下。[兰姆移位](lesson:physics.quantum-field-theory.lamb-shift)第 2 题说，真的 μ 子氢里还有一份大得多的效应，说的就是它，方向还正好相反。

一个国际小组在瑞士用激光把 2s 的 μ 子打上 2p，2010 年公布，那条线在$0.2063\,\mathrm{eV}$。自旋的分裂、质子的大小各改动千分之几电子伏，大头就是这一节的式子。:term[真空]{id="physics.quantum-field-theory.vacuum"}会被拉歪，在这里一眼就看得出来。

## 常见误区

- 「:term[真空]{id="physics.quantum-field-theory.vacuum"}里到处飞着正负电子对，是它们挡住了电荷。」静止的电荷给不出能量，一对也没有真的飞出来。算的是真空被拉歪多少。真的造出一对，那是$\Im\chi$，${s>4m^2}$才有。
- 「电荷会随能量变，那么电荷就不守恒了。」守恒说的是，一次碰撞前后，远处量到的总电荷不变。跑动说的是，同一个电荷，凑近了量和站远了量，读数不同。
- 「离得近，力本来就大，所以$\alpha$大。」库仑的$\frac1{r^2}$早已除掉了。$\alpha(Q)$说的是除掉以后，剩下的那个系数还在变。
